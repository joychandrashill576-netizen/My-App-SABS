import crypto from "crypto";
import fs from "fs";
import path from "path";
import type { NextFunction, Request, Response } from "express";

export const AGNI_VERSION = "AGNI-v2.0";
export const AGNI_NAME_BN = "অগ্নি";

export interface AgniSession {
  tokenHash: string;
  userId: string;
  csrfToken: string;
  ipHash: string;
  uaHash: string;
  createdAt: string;
  lastSeenAt: string;
  expiresAt: number;
  absoluteExpiresAt: number;
}

export interface AgniThreatEvent {
  id: string;
  type: string;
  severity: "info" | "warn" | "critical";
  ipMasked: string;
  path: string;
  detail: string;
  timestamp: string;
}

export interface AgniIpJail {
  ipHash: string;
  ipMasked: string;
  strikes: number;
  firstStrikeAt: number;
  jailedUntil: number;
  lastReason: string;
}

export interface AgniState {
  lockdown: boolean;
  lockdownAt?: string;
  lockdownBy?: string;
  blockedCount: number;
  wafBlockedCount: number;
  failedLogins: Record<
    string,
    {
      count: number;
      firstAttemptAt: number;
      lockedUntil: number;
    }
  >;
  ipJails: Record<string, AgniIpJail>;
  threats: AgniThreatEvent[];
  adminPasscodeUpdatedAt?: string;
  adminPasscodeIsDefault?: boolean;
  founderPasswordUpdatedAt?: string;
  founderPasswordIsDefault?: boolean;
}

export interface AgniRequest extends Request {
  agniSession?: AgniSession;
  agniClientIp?: string;
  agniIpMasked?: string;
  agniAuthVia?: "header" | "cookie";
}

const MAX_SESSIONS_PER_USER = 8;
const SESSION_IDLE_MS = 24 * 60 * 60 * 1000; // 24 hours sliding
const SESSION_ABSOLUTE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days absolute
const LOCKOUT_MAX_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes
const BACKUP_KEEP_COUNT = 10;
const IP_JAIL_STRIKE_LIMIT = 5;
const IP_JAIL_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const IP_JAIL_DURATION_MS = 15 * 60 * 1000; // 15 minutes

const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const SAFE_PDF_DATA_URL_RE = /^data:application\/pdf;base64,[A-Za-z0-9+/=]+$/;

const WAF_SKIP_BODY_KEYS = new Set([
  "proofImage",
  "avatarUrl",
  "pin",
  "password",
  "newPassword",
  "currentPin",
  "newPin",
  "adminKey",
  "newPasscode",
  "backupData",
]);

const WAF_PAYLOAD_PATTERNS: Array<{ name: string; re: RegExp }> = [
  { name: "XSS_SCRIPT_TAG", re: /<\s*\/?\s*(script|iframe|object|embed|applet|meta|base)\b/i },
  { name: "XSS_SVG_EVENT", re: /<\s*svg\b[^>]*\bon[a-z]+\s*=/i },
  { name: "XSS_URI_SCHEME", re: /\b(javascript|vbscript)\s*:/i },
  { name: "XSS_EVENT_ATTR", re: /\bon(error|load|mouseover|click|focus|blur|animationstart)\s*=/i },
  { name: "XSS_SRCDOC", re: /\bsrcdoc\s*=/i },
  { name: "JNDI_INJECTION", re: /\$\{\s*(jndi|env|sys|lower|upper|base64)\s*:/i },
  { name: "SQLI_UNION", re: /\bunion\s+(all\s+)?select\b/i },
  { name: "SQLI_DDL", re: /;\s*(drop|truncate|alter|delete)\s+table\b/i },
  { name: "SQLI_TAUTOLOGY", re: /'\s*or\s+['"]?1['"]?\s*=\s*['"]?1/i },
  { name: "PATH_TRAVERSAL", re: /(\.\.\/|\.\.\\|%2e%2e%2f|%2e%2e%5c)/i },
];

const WAF_SCANNER_PATH_RE =
  /^\/(wp-admin|wp-login|wp-content|xmlrpc\.php|phpmyadmin|pma|adminer|server-status|actuator|cgi-bin|etc\/passwd|\.htaccess|\.htpasswd|\.aws|\.ssh|\.svn|\.hg|\.DS_Store)(\/|$)|\.(php|asp|aspx|jsp|cgi|bak|sql|env|ini|sh)$/i;

const IP_JAIL_THREAT_TYPES = new Set([
  "WAF_BLOCKED",
  "PATH_PROBE",
  "PROTO_POLLUTION",
  "SSRF_BLOCKED",
  "SESSION_HIJACK_BLOCKED",
]);

function hasValidImageMagicBytes(mime: string, b64: string): boolean {
  try {
    const head = Buffer.from(b64.slice(0, 32), "base64");
    if (head.length < 4) return false;
    const m = mime.toLowerCase();
    if (m === "image/png") {
      return (
        head.length >= 8 &&
        head[0] === 0x89 &&
        head[1] === 0x50 &&
        head[2] === 0x4e &&
        head[3] === 0x47 &&
        head[4] === 0x0d &&
        head[5] === 0x0a &&
        head[6] === 0x1a &&
        head[7] === 0x0a
      );
    }
    if (m === "image/jpeg" || m === "image/jpg") {
      return head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
    }
    if (m === "image/gif") {
      const ascii = head.slice(0, 6).toString("latin1");
      return ascii === "GIF87a" || ascii === "GIF89a";
    }
    if (m === "image/webp") {
      return (
        head.length >= 12 &&
        head.slice(0, 4).toString("latin1") === "RIFF" &&
        head.slice(8, 12).toString("latin1") === "WEBP"
      );
    }
    return false;
  } catch {
    return false;
  }
}

export function scanForWafThreat(input: string): string | null {
  if (!input || input.length < 3) return null;
  for (const rule of WAF_PAYLOAD_PATTERNS) {
    if (rule.re.test(input)) return rule.name;
  }
  return null;
}

export function scanBodyForWafThreat(raw: unknown, depth = 0): string | null {
  if (depth > 8 || raw === null || raw === undefined) return null;
  if (typeof raw === "string") {
    return scanForWafThreat(raw.slice(0, 4000));
  }
  if (Array.isArray(raw)) {
    for (let i = 0; i < Math.min(raw.length, 100); i++) {
      const hit = scanBodyForWafThreat(raw[i], depth + 1);
      if (hit) return hit;
    }
    return null;
  }
  if (typeof raw === "object") {
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (WAF_SKIP_BODY_KEYS.has(k)) continue;
      const keyHit = scanForWafThreat(k);
      if (keyHit) return keyHit;
      const valHit = scanBodyForWafThreat(v, depth + 1);
      if (valHit) return valHit;
    }
  }
  return null;
}

export function sha256Hex(input: string): string {
  return crypto.createHash("sha256").update(input, "utf8").digest("hex");
}

export function safeEqualStr(a: string, b: string): boolean {
  const bufA = Buffer.from(String(a), "utf8");
  const bufB = Buffer.from(String(b), "utf8");
  if (bufA.length !== bufB.length) {
    // Still burn equal-ish comparison work
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export function maskIp(rawIp: string): string {
  const ip = String(rawIp || "").replace(/^::ffff:/, "").trim();
  if (!ip) return "unknown";
  if (ip === "::1" || ip === "127.0.0.1") return "local";
  if (ip.includes(".")) {
    const parts = ip.split(".");
    if (parts.length === 4) return `${parts[0]}.${parts[1]}.x.x`;
  }
  if (ip.includes(":")) {
    const parts = ip.split(":");
    return `${parts.slice(0, 2).join(":")}:x:x`;
  }
  return "masked";
}

export function extractClientIp(req: Request): string {
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.trim()) {
    return xff.split(",")[0].trim().slice(0, 64);
  }
  return String(req.socket?.remoteAddress || req.ip || "unknown").slice(0, 64);
}

export function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key && !FORBIDDEN_KEYS.has(key)) {
      try {
        out[key] = decodeURIComponent(val);
      } catch {
        out[key] = val;
      }
    }
  }
  return out;
}

export function isHttpsRequest(req: Request): boolean {
  const xfProto = req.headers["x-forwarded-proto"];
  if (typeof xfProto === "string") {
    return xfProto.split(",")[0].trim().toLowerCase() === "https";
  }
  return Boolean(req.secure);
}

export function isHashedPassword(val: string | undefined): boolean {
  return typeof val === "string" && val.startsWith("agni$scrypt$v1$");
}

export function hashPassword(plain: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(String(plain), salt, 64, {
    N: 16384,
    r: 8,
    p: 1,
  });
  return `agni$scrypt$v1$${salt}$${derived.toString("hex")}`;
}

export function verifyPassword(plain: string, stored: string | undefined): boolean {
  if (!stored || typeof plain !== "string" || !plain) return false;
  if (isHashedPassword(stored)) {
    const parts = stored.split("$");
    if (parts.length !== 5) return false;
    const salt = parts[3];
    const hashHex = parts[4];
    if (!salt || !hashHex) return false;
    try {
      const derived = crypto.scryptSync(plain, salt, 64, {
        N: 16384,
        r: 8,
        p: 1,
      });
      const expected = Buffer.from(hashHex, "hex");
      if (derived.length !== expected.length) return false;
      return crypto.timingSafeEqual(derived, expected);
    } catch {
      return false;
    }
  }
  // Legacy plaintext migration support (only compared timing-safely, then immediately upgraded on success)
  return safeEqualStr(plain, stored);
}

const DUMMY_SALT = crypto.randomBytes(16).toString("hex");
const DUMMY_HASH = crypto
  .scryptSync("agni-dummy-secret-check", DUMMY_SALT, 64, {
    N: 16384,
    r: 8,
    p: 1,
  })
  .toString("hex");

export function dummyVerifyPassword(plain: string): void {
  try {
    const derived = crypto.scryptSync(String(plain || "x"), DUMMY_SALT, 64, {
      N: 16384,
      r: 8,
      p: 1,
    });
    const expected = Buffer.from(DUMMY_HASH, "hex");
    crypto.timingSafeEqual(derived, expected);
  } catch {
    // ignore
  }
}

export function validateMemberPassword(pw: string): { ok: boolean; error?: string } {
  if (!pw || typeof pw !== "string" || /\s/.test(pw)) {
    return { ok: false, error: "অগ্নি সুরক্ষা: পাসওয়ার্ডে কোনো স্পেস বা ফাঁকা জায়গা রাখা যাবে না।" };
  }
  if (pw.length < 6 || pw.length > 64) {
    return { ok: false, error: "অগ্নি সুরক্ষা: নতুন পাসওয়ার্ড কমপক্ষে ৬ থেকে ৬৪ অক্ষরের হতে হবে।" };
  }
  return { ok: true };
}

export function validateAdminPassword(pw: string): { ok: boolean; error?: string } {
  if (!pw || typeof pw !== "string" || /\s/.test(pw)) {
    return { ok: false, error: "অগ্নি সুরক্ষা: পাসওয়ার্ড বা পাসকোডে কোনো স্পেস রাখা যাবে না।" };
  }
  if (pw.length < 8 || pw.length > 64) {
    return {
      ok: false,
      error: "অগ্নি সুরক্ষা: অ্যাডমিন পাসওয়ার্ড ও পাসকোড কমপক্ষে ৮ অক্ষরের হতে হবে।",
    };
  }
  if (!/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) {
    return {
      ok: false,
      error: "অগ্নি সুরক্ষা: অ্যাডমিন পাসওয়ার্ড ও পাসকোডে ইংরেজি বর্ণ (A-Z) এবং সংখ্যা (0-9) উভয়ই থাকতে হবে।",
    };
  }
  const commonWeak = new Set(["12345678", "password", "password1", "sans2300", "admin123", "qwerty12"]);
  if (commonWeak.has(pw.toLowerCase())) {
    return {
      ok: false,
      error: "অগ্নি সুরক্ষা: এটি খুব সাধারণ/ডিফল্ট পাসওয়ার্ড। দয়া করে আরও শক্তিশালী পাসওয়ার্ড দিন।",
    };
  }
  return { ok: true };
}

export function sanitizeImageDataUrl(raw: unknown, maxBytes = 4 * 1024 * 1024): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (trimmed.length > maxBytes) return undefined;
  const match = /^data:(image\/(?:png|jpeg|jpg|webp|gif));base64,([A-Za-z0-9+/=]+)$/.exec(trimmed);
  if (!match) return undefined;
  if (!hasValidImageMagicBytes(match[1], match[2])) return undefined;
  return trimmed;
}

export function sanitizeProofDataUrl(
  raw: unknown,
  maxBytes = 5 * 1024 * 1024
): { dataUrl: string; mime: string } | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > maxBytes) return undefined;
  const imgMatch = /^data:(image\/(?:png|jpeg|jpg|webp|gif));base64,([A-Za-z0-9+/=]+)$/.exec(trimmed);
  if (imgMatch) {
    if (!hasValidImageMagicBytes(imgMatch[1], imgMatch[2])) return undefined;
    return { dataUrl: trimmed, mime: imgMatch[1].toLowerCase() };
  }
  if (SAFE_PDF_DATA_URL_RE.test(trimmed)) {
    const b64 = trimmed.slice("data:application/pdf;base64,".length);
    try {
      const head = Buffer.from(b64.slice(0, 16), "base64").toString("latin1");
      if (!head.startsWith("%PDF-")) return undefined;
      return { dataUrl: trimmed, mime: "application/pdf" };
    } catch {
      return undefined;
    }
  }
  return undefined;
}

export function sanitizePlainText(raw: unknown, maxLen = 500): string {
  if (raw === null || raw === undefined) return "";
  return String(raw)
    .replace(/\u0000/g, "")
    .replace(/[\u0001-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

export function deepSanitizeObject<T>(input: T, depth = 0): T {
  if (depth > 12) return input;
  if (input === null || input === undefined) return input;
  if (typeof input === "string") {
    return input.replace(/\u0000/g, "") as unknown as T;
  }
  if (typeof input !== "object") return input;
  if (Array.isArray(input)) {
    return input.slice(0, 2000).map((item) => deepSanitizeObject(item, depth + 1)) as unknown as T;
  }
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
    if (FORBIDDEN_KEYS.has(k)) continue;
    clean[k] = deepSanitizeObject(v, depth + 1);
  }
  return clean as T;
}

export function containsPrototypePollutionKey(raw: unknown, depth = 0): boolean {
  if (depth > 12 || !raw || typeof raw !== "object") return false;
  if (Array.isArray(raw)) {
    return raw.some((item) => containsPrototypePollutionKey(item, depth + 1));
  }
  for (const key of Object.getOwnPropertyNames(raw)) {
    if (FORBIDDEN_KEYS.has(key)) return true;
    if (containsPrototypePollutionKey((raw as Record<string, unknown>)[key], depth + 1)) {
      return true;
    }
  }
  return false;
}

export function atomicWriteFile(filePath: string, content: string): void {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, content, { encoding: "utf8", mode: 0o600 });
  fs.renameSync(tmpPath, filePath);
  try {
    fs.chmodSync(filePath, 0o600);
  } catch {
    // ignore on filesystems without chmod support
  }
}

export class AgniShield {
  private readonly dataDir: string;
  private readonly secretFile: string;
  private readonly sessionsFile: string;
  private readonly stateFile: string;
  private readonly sealFile: string;
  private readonly backupsDir: string;
  private readonly masterKey: Buffer;
  private readonly backupEncKey: Buffer;
  private sessions: Map<string, AgniSession> = new Map();
  private state: AgniState;
  private rateBuckets: Map<string, number[]> = new Map();
  private threatAlertLastSent: Map<string, number> = new Map();
  private criticalAlertHandler?: (event: AgniThreatEvent) => void;

  constructor(dataDir: string) {
    this.dataDir = dataDir;
    this.secretFile = path.join(dataDir, ".agni-secret");
    this.sessionsFile = path.join(dataDir, ".agni-sessions.json");
    this.stateFile = path.join(dataDir, ".agni-state.json");
    this.sealFile = path.join(dataDir, ".agni-seal.json");
    this.backupsDir = path.join(dataDir, ".agni-backups");

    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(this.backupsDir)) {
      fs.mkdirSync(this.backupsDir, { recursive: true });
    }

    this.masterKey = this.loadOrCreateMasterKey();
    this.backupEncKey = crypto
      .createHash("sha256")
      .update("agni-v2-aes256gcm-backup-key|")
      .update(this.masterKey)
      .digest();
    this.state = this.loadState();
    this.loadSessions();

    // Periodic cleanup of expired sessions & rate limit buckets
    const timer = setInterval(() => {
      this.cleanupExpired();
    }, 5 * 60 * 1000);
    if (typeof timer.unref === "function") timer.unref();
  }

  private loadOrCreateMasterKey(): Buffer {
    const envKey = process.env.AGNI_MASTER_KEY;
    if (envKey && envKey.length >= 32) {
      return crypto.createHash("sha256").update(envKey, "utf8").digest();
    }
    try {
      if (fs.existsSync(this.secretFile)) {
        const hex = fs.readFileSync(this.secretFile, "utf8").trim();
        if (/^[a-f0-9]{64,128}$/i.test(hex)) {
          return Buffer.from(hex, "hex");
        }
      }
    } catch {
      // recreate below
    }
    const fresh = crypto.randomBytes(64);
    atomicWriteFile(this.secretFile, fresh.toString("hex"));
    return fresh;
  }

  private loadState(): AgniState {
    try {
      if (fs.existsSync(this.stateFile)) {
        const parsed = JSON.parse(fs.readFileSync(this.stateFile, "utf8")) as AgniState;
        return {
          lockdown: Boolean(parsed.lockdown),
          lockdownAt: parsed.lockdownAt,
          lockdownBy: parsed.lockdownBy,
          blockedCount: Number(parsed.blockedCount) || 0,
          wafBlockedCount: Number(parsed.wafBlockedCount) || 0,
          failedLogins: parsed.failedLogins && typeof parsed.failedLogins === "object" ? parsed.failedLogins : {},
          ipJails: parsed.ipJails && typeof parsed.ipJails === "object" ? parsed.ipJails : {},
          threats: Array.isArray(parsed.threats) ? parsed.threats.slice(0, 150) : [],
          adminPasscodeUpdatedAt: parsed.adminPasscodeUpdatedAt,
          adminPasscodeIsDefault: Boolean(parsed.adminPasscodeIsDefault),
          founderPasswordUpdatedAt: parsed.founderPasswordUpdatedAt,
          founderPasswordIsDefault: Boolean(parsed.founderPasswordIsDefault),
        };
      }
    } catch {
      // fallback to clean state
    }
    return {
      lockdown: false,
      blockedCount: 0,
      wafBlockedCount: 0,
      failedLogins: {},
      ipJails: {},
      threats: [],
      adminPasscodeIsDefault: false,
    };
  }

  private saveState(): void {
    try {
      atomicWriteFile(this.stateFile, JSON.stringify(this.state, null, 2));
    } catch (err) {
      console.error("[AGNI] Failed to persist state:", err);
    }
  }

  private loadSessions(): void {
    try {
      if (fs.existsSync(this.sessionsFile)) {
        const list = JSON.parse(fs.readFileSync(this.sessionsFile, "utf8")) as AgniSession[];
        const now = Date.now();
        for (const s of list || []) {
          if (s && s.tokenHash && s.userId && s.expiresAt > now && s.absoluteExpiresAt > now) {
            this.sessions.set(s.tokenHash, s);
          }
        }
      }
    } catch {
      this.sessions.clear();
    }
  }

  private saveSessions(): void {
    try {
      const list = Array.from(this.sessions.values());
      atomicWriteFile(this.sessionsFile, JSON.stringify(list, null, 2));
    } catch (err) {
      console.error("[AGNI] Failed to persist sessions:", err);
    }
  }

  public cleanupExpired(): void {
    const now = Date.now();
    let changed = false;
    for (const [key, s] of this.sessions.entries()) {
      if (s.expiresAt <= now || s.absoluteExpiresAt <= now) {
        this.sessions.delete(key);
        changed = true;
      }
    }
    if (changed) this.saveSessions();

    let stateChanged = false;
    for (const [k, rec] of Object.entries(this.state.failedLogins)) {
      if (rec.lockedUntil <= now && now - rec.firstAttemptAt > LOCKOUT_WINDOW_MS) {
        delete this.state.failedLogins[k];
        stateChanged = true;
      }
    }
    for (const [k, jail] of Object.entries(this.state.ipJails || {})) {
      if (jail.jailedUntil <= now && now - jail.firstStrikeAt > IP_JAIL_WINDOW_MS) {
        delete this.state.ipJails[k];
        stateChanged = true;
      }
    }
    if (stateChanged) this.saveState();

    // Trim old rate buckets
    for (const [k, arr] of this.rateBuckets.entries()) {
      const recent = arr.filter((t) => now - t < 15 * 60 * 1000);
      if (recent.length === 0) {
        this.rateBuckets.delete(k);
      } else if (recent.length !== arr.length) {
        this.rateBuckets.set(k, recent);
      }
    }
  }

  public setCriticalAlertHandler(handler: (event: AgniThreatEvent) => void): void {
    this.criticalAlertHandler = handler;
  }

  public recordThreat(
    type: string,
    severity: "info" | "warn" | "critical",
    ipMasked: string,
    reqPath: string,
    detail: string,
    incrementBlocked = true,
    rawIpForJail?: string
  ): void {
    if (incrementBlocked) {
      this.state.blockedCount = (this.state.blockedCount || 0) + 1;
    }
    if (type === "WAF_BLOCKED") {
      this.state.wafBlockedCount = (this.state.wafBlockedCount || 0) + 1;
    }
    const event: AgniThreatEvent = {
      id: `AGNI-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`,
      type: sanitizePlainText(type, 64),
      severity,
      ipMasked: sanitizePlainText(ipMasked, 32),
      path: sanitizePlainText(reqPath, 120),
      detail: sanitizePlainText(detail, 220),
      timestamp: new Date().toISOString(),
    };
    this.state.threats.unshift(event);
    if (this.state.threats.length > 150) {
      this.state.threats = this.state.threats.slice(0, 150);
    }
    if (rawIpForJail && IP_JAIL_THREAT_TYPES.has(event.type)) {
      this.recordIpStrike(rawIpForJail, ipMasked, event.type);
    }
    this.saveState();

    // Notify Super Admin handler (rate-limited per threat type: max 1 every 5 minutes)
    if (severity === "critical" && this.criticalAlertHandler) {
      const now = Date.now();
      const last = this.threatAlertLastSent.get(event.type) || 0;
      if (now - last > 5 * 60 * 1000) {
        this.threatAlertLastSent.set(event.type, now);
        try {
          this.criticalAlertHandler(event);
        } catch {
          // ignore alert handler error so request handling never crashes
        }
      }
    }
  }

  // ---- Automated IP Jail Firewall (AGNI-v2.0) ----
  private hashIpKey(rawIp: string): string {
    return crypto.createHmac("sha256", this.masterKey).update(`ip:${rawIp}`).digest("hex").slice(0, 24);
  }

  public isIpJailed(rawIp: string): { jailed: boolean; remainingSec: number; ipMasked?: string } {
    const clean = String(rawIp || "").trim();
    if (!clean || clean === "unknown") return { jailed: false, remainingSec: 0 };
    const key = this.hashIpKey(clean);
    const rec = this.state.ipJails?.[key];
    if (!rec) return { jailed: false, remainingSec: 0 };
    const now = Date.now();
    if (rec.jailedUntil > now) {
      return { jailed: true, remainingSec: Math.ceil((rec.jailedUntil - now) / 1000), ipMasked: rec.ipMasked };
    }
    return { jailed: false, remainingSec: 0 };
  }

  private recordIpStrike(rawIp: string, ipMasked: string, reason: string): void {
    const clean = String(rawIp || "").trim();
    if (!clean || clean === "unknown") return;
    if (!this.state.ipJails) this.state.ipJails = {};
    const key = this.hashIpKey(clean);
    const now = Date.now();
    let rec = this.state.ipJails[key];
    if (!rec || now - rec.firstStrikeAt > IP_JAIL_WINDOW_MS) {
      rec = {
        ipHash: key,
        ipMasked: sanitizePlainText(ipMasked, 32),
        strikes: 0,
        firstStrikeAt: now,
        jailedUntil: 0,
        lastReason: reason,
      };
    }
    rec.strikes += 1;
    rec.lastReason = sanitizePlainText(reason, 48);
    if (rec.strikes >= IP_JAIL_STRIKE_LIMIT && rec.jailedUntil <= now) {
      rec.jailedUntil = now + IP_JAIL_DURATION_MS;
      const jailEvt: AgniThreatEvent = {
        id: `AGNI-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`,
        type: "IP_JAILED",
        severity: "critical",
        ipMasked: rec.ipMasked,
        path: "AGNI-WAF",
        detail: `বারবার আক্রমণের চেষ্টায় (${rec.strikes} বার: ${reason}) একটি IP ১৫ মিনিটের জন্য স্বয়ংক্রিয়ভাবে জেল/ব্লক করা হয়েছে`,
        timestamp: new Date().toISOString(),
      };
      this.state.threats.unshift(jailEvt);
      if (this.state.threats.length > 150) this.state.threats = this.state.threats.slice(0, 150);
    }
    this.state.ipJails[key] = rec;
  }

  public getActiveJails(): Array<{ ipMasked: string; strikes: number; remainingSec: number; lastReason: string }> {
    const now = Date.now();
    return Object.values(this.state.ipJails || {})
      .filter((j) => j.jailedUntil > now)
      .map((j) => ({
        ipMasked: j.ipMasked,
        strikes: j.strikes,
        remainingSec: Math.ceil((j.jailedUntil - now) / 1000),
        lastReason: j.lastReason,
      }));
  }

  public clearAllJails(): number {
    const count = this.getActiveJails().length;
    this.state.ipJails = {};
    this.saveState();
    return count;
  }

  // ---- AES-256-GCM Authenticated Encryption for Snapshots (AGNI-v2.0) ----
  public encryptAtRest(plaintext: string): string {
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv("aes-256-gcm", this.backupEncKey, iv);
    const encrypted = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
    const tag = cipher.getAuthTag();
    return `AGNI2:${iv.toString("base64")}:${tag.toString("base64")}:${encrypted.toString("base64")}`;
  }

  public decryptAtRest(payload: string): string {
    if (!payload.startsWith("AGNI2:")) {
      throw new Error("Unsupported encryption header");
    }
    const parts = payload.split(":");
    if (parts.length !== 4) {
      throw new Error("Invalid encrypted envelope");
    }
    const iv = Buffer.from(parts[1], "base64");
    const tag = Buffer.from(parts[2], "base64");
    const ciphertext = Buffer.from(parts[3], "base64");
    const decipher = crypto.createDecipheriv("aes-256-gcm", this.backupEncKey, iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8");
  }

  // ---- Database Integrity Seal (HMAC-SHA256) ----
  public computeHmac(payload: string): string {
    return crypto.createHmac("sha256", this.masterKey).update(payload, "utf8").digest("hex");
  }

  public sealDataFile(dataFilePath: string, rawJson: string, snapshot = false): void {
    const hmac = this.computeHmac(rawJson);
    const sha256 = sha256Hex(rawJson);
    const seal = {
      version: AGNI_VERSION,
      algorithm: "HMAC-SHA256",
      hmac,
      sha256,
      sizeBytes: Buffer.byteLength(rawJson, "utf8"),
      sealedAt: new Date().toISOString(),
    };
    atomicWriteFile(this.sealFile, JSON.stringify(seal, null, 2));

    if (snapshot) {
      this.createRotatingSnapshot(rawJson);
    }
  }

  private createRotatingSnapshot(rawJson: string): void {
    try {
      const files = fs
        .readdirSync(this.backupsDir)
        .filter((f) => f.startsWith("agni-snap-") && (f.endsWith(".enc") || f.endsWith(".json")))
        .sort();
      const latest = files[files.length - 1];
      if (latest) {
        const match = /^agni-snap-(\d+)\.(enc|json)$/.exec(latest);
        if (match && Date.now() - Number(match[1]) < 60 * 1000) {
          return; // Max 1 automatic snapshot per minute
        }
      }
      const name = `agni-snap-${Date.now()}.enc`;
      atomicWriteFile(path.join(this.backupsDir, name), this.encryptAtRest(rawJson));

      const updated = fs
        .readdirSync(this.backupsDir)
        .filter((f) => f.startsWith("agni-snap-") && (f.endsWith(".enc") || f.endsWith(".json")))
        .sort();
      while (updated.length > BACKUP_KEEP_COUNT) {
        const oldest = updated.shift();
        if (oldest) fs.unlinkSync(path.join(this.backupsDir, oldest));
      }
    } catch {
      // non-fatal
    }
  }

  public verifyDataSeal(dataFilePath: string): {
    valid: boolean;
    reason: string;
    sealedAt?: string;
    algorithm: string;
  } {
    try {
      if (!fs.existsSync(dataFilePath)) {
        return { valid: false, reason: "Data file missing", algorithm: "HMAC-SHA256" };
      }
      if (!fs.existsSync(this.sealFile)) {
        return { valid: false, reason: "Integrity seal missing", algorithm: "HMAC-SHA256" };
      }
      const rawJson = fs.readFileSync(dataFilePath, "utf8");
      const seal = JSON.parse(fs.readFileSync(this.sealFile, "utf8")) as {
        hmac?: string;
        sealedAt?: string;
      };
      if (!seal.hmac) {
        return { valid: false, reason: "Seal signature empty", algorithm: "HMAC-SHA256" };
      }
      const expected = this.computeHmac(rawJson);
      const valid = safeEqualStr(expected, seal.hmac);
      return {
        valid,
        reason: valid
          ? "ডাটাবেজের HMAC-SHA256 সিল সম্পূর্ণ অক্ষত রয়েছে"
          : "সতর্কতা! ডাটাবেজ ফাইলে অননুমোদিত পরিবর্তন সনাক্ত হয়েছে!",
        sealedAt: seal.sealedAt,
        algorithm: "HMAC-SHA256",
      };
    } catch {
      return { valid: false, reason: "Seal verification error", algorithm: "HMAC-SHA256" };
    }
  }

  public getSnapshotCount(): number {
    try {
      return fs
        .readdirSync(this.backupsDir)
        .filter((f) => f.startsWith("agni-snap-") && (f.endsWith(".enc") || f.endsWith(".json"))).length;
    } catch {
      return 0;
    }
  }

  public getEncryptedSnapshotCount(): number {
    try {
      return fs
        .readdirSync(this.backupsDir)
        .filter((f) => f.startsWith("agni-snap-") && f.endsWith(".enc")).length;
    } catch {
      return 0;
    }
  }

  // ---- Hash-Chained Audit Log ----
  public computeLogHash(
    prevHash: string,
    entry: {
      id: string;
      action: string;
      performedBy: string;
      target?: string;
      details?: string;
      timestamp: string;
      severity?: string;
    }
  ): string {
    const payload = [
      prevHash,
      entry.id,
      entry.action,
      entry.performedBy,
      entry.target || "",
      entry.details || "",
      entry.timestamp,
      entry.severity || "info",
    ].join("|");
    return sha256Hex(payload);
  }

  public sealAuditEntry(
    existingLogs: Array<{ hash?: string; prevHash?: string }>,
    entry: {
      id: string;
      action: string;
      performedBy: string;
      target?: string;
      details?: string;
      timestamp: string;
      severity?: "info" | "warn" | "critical";
    }
  ): { prevHash: string; hash: string; severity: "info" | "warn" | "critical" } {
    const prevHash = existingLogs.length > 0 && existingLogs[0].hash ? existingLogs[0].hash : "GENESIS_AGNI";
    const severity = entry.severity || "info";
    const hash = this.computeLogHash(prevHash, { ...entry, severity });
    return { prevHash, hash, severity };
  }

  public verifyAuditChain(
    logs: Array<{
      id: string;
      action: string;
      performedBy: string;
      target?: string;
      details?: string;
      timestamp: string;
      severity?: string;
      prevHash?: string;
      hash?: string;
    }>
  ): { valid: boolean; checkedCount: number; legacyCount: number; brokenAtId?: string } {
    // logs are stored newest-first
    let checkedCount = 0;
    let legacyCount = 0;
    for (let i = 0; i < logs.length; i++) {
      const entry = logs[i];
      if (!entry.hash || !entry.prevHash) {
        legacyCount++;
        continue;
      }
      checkedCount++;
      const expected = this.computeLogHash(entry.prevHash, entry);
      if (!safeEqualStr(expected, entry.hash)) {
        return { valid: false, checkedCount, legacyCount, brokenAtId: entry.id };
      }
      // Link check with next older entry if it also has a hash
      const older = logs[i + 1];
      if (older && older.hash && !safeEqualStr(entry.prevHash, older.hash)) {
        return { valid: false, checkedCount, legacyCount, brokenAtId: entry.id };
      }
    }
    return { valid: true, checkedCount, legacyCount };
  }

  // ---- Sessions ----
  public createSession(
    userId: string,
    req: Request,
    res: Response
  ): { sessionToken: string; csrfToken: string; expiresAt: string } {
    const now = Date.now();
    const sessionToken = crypto.randomBytes(32).toString("base64url");
    const csrfToken = crypto.randomBytes(24).toString("base64url");
    const tokenHash = sha256Hex(sessionToken);
    const clientIp = extractClientIp(req);
    const ua = String(req.headers["user-agent"] || "").slice(0, 120);

    const session: AgniSession = {
      tokenHash,
      userId,
      csrfToken,
      ipHash: sha256Hex(maskIp(clientIp)),
      uaHash: sha256Hex(ua),
      createdAt: new Date(now).toISOString(),
      lastSeenAt: new Date(now).toISOString(),
      expiresAt: now + SESSION_IDLE_MS,
      absoluteExpiresAt: now + SESSION_ABSOLUTE_MS,
    };

    // Enforce max concurrent sessions per user
    const userSessions = Array.from(this.sessions.values())
      .filter((s) => s.userId === userId)
      .sort((a, b) => a.expiresAt - b.expiresAt);
    while (userSessions.length >= MAX_SESSIONS_PER_USER) {
      const oldest = userSessions.shift();
      if (oldest) this.sessions.delete(oldest.tokenHash);
    }

    this.sessions.set(tokenHash, session);
    this.saveSessions();
    this.setSessionCookie(req, res, sessionToken);

    return {
      sessionToken,
      csrfToken,
      expiresAt: new Date(session.expiresAt).toISOString(),
    };
  }

  public setSessionCookie(req: Request, res: Response, token: string): void {
    const isHttps = isHttpsRequest(req);
    const attrs = [
      `agni_sid=${encodeURIComponent(token)}`,
      "Path=/",
      "HttpOnly",
      `Max-Age=${Math.floor(SESSION_IDLE_MS / 1000)}`,
      isHttps ? "SameSite=None" : "SameSite=Lax",
    ];
    if (isHttps) attrs.push("Secure");
    res.setHeader("Set-Cookie", attrs.join("; "));
  }

  public clearSessionCookie(req: Request, res: Response): void {
    const isHttps = isHttpsRequest(req);
    const attrs = [
      "agni_sid=",
      "Path=/",
      "HttpOnly",
      "Max-Age=0",
      isHttps ? "SameSite=None" : "SameSite=Lax",
    ];
    if (isHttps) attrs.push("Secure");
    res.setHeader("Set-Cookie", attrs.join("; "));
  }

  public resolveSession(req: AgniRequest): { session: AgniSession | null; via?: "header" | "cookie"; hijacked?: boolean } {
    const headerToken = req.headers["x-agni-session"];
    const cookies = parseCookies(req.headers.cookie);
    const cookieToken = cookies["agni_sid"];
    const reqUa = String(req.headers["user-agent"] || "").slice(0, 120);
    const reqUaHash = sha256Hex(reqUa);

    const tryToken = (raw: string | undefined, via: "header" | "cookie"): { sess: AgniSession | null; hijacked?: boolean } => {
      if (!raw || raw.length < 32 || raw.length > 200) return { sess: null };
      const hash = sha256Hex(raw);
      const sess = this.sessions.get(hash);
      if (!sess) return { sess: null };
      const now = Date.now();
      if (sess.expiresAt <= now || sess.absoluteExpiresAt <= now) {
        this.sessions.delete(hash);
        this.saveSessions();
        return { sess: null };
      }
      // AGNI-v2.0 Device / User-Agent binding check (prevents stolen token replay from another device/script)
      if (sess.uaHash && !safeEqualStr(sess.uaHash, reqUaHash)) {
        this.sessions.delete(hash);
        this.saveSessions();
        this.recordThreat(
          "SESSION_HIJACK_BLOCKED",
          "critical",
          req.agniIpMasked || maskIp(extractClientIp(req)),
          req.path,
          `অন্য ডিভাইস/ব্রাউজার থেকে চুরি হওয়া সেশন টোকেন ব্যবহারের চেষ্টা ব্লক ও বাতিল করা হয়েছে (${sess.userId})`,
          true,
          req.agniClientIp || extractClientIp(req)
        );
        return { sess: null, hijacked: true };
      }
      // Sliding renewal
      if (now - new Date(sess.lastSeenAt).getTime() > 60 * 1000) {
        sess.lastSeenAt = new Date(now).toISOString();
        sess.expiresAt = Math.min(now + SESSION_IDLE_MS, sess.absoluteExpiresAt);
        this.saveSessions();
      }
      req.agniSession = sess;
      req.agniAuthVia = via;
      return { sess };
    };

    if (typeof headerToken === "string" && headerToken.trim()) {
      const r = tryToken(headerToken.trim(), "header");
      if (r.hijacked) return { session: null, hijacked: true };
      if (r.sess) return { session: r.sess, via: "header" };
    }
    if (cookieToken) {
      const r = tryToken(cookieToken, "cookie");
      if (r.hijacked) return { session: null, hijacked: true };
      if (r.sess) return { session: r.sess, via: "cookie" };
    }
    return { session: null };
  }

  public verifyCsrfIfNeeded(req: AgniRequest): boolean {
    const method = req.method.toUpperCase();
    if (method === "GET" || method === "HEAD" || method === "OPTIONS") return true;
    // Custom X-Agni-Session header is immune to cross-origin form/CSRF submissions
    if (req.agniAuthVia === "header") return true;
    const sess = req.agniSession;
    if (!sess) return false;
    const csrfHeader = req.headers["x-agni-csrf"];
    if (typeof csrfHeader === "string" && safeEqualStr(csrfHeader.trim(), sess.csrfToken)) {
      return true;
    }
    return false;
  }

  public revokeSession(tokenHash: string): void {
    if (this.sessions.delete(tokenHash)) {
      this.saveSessions();
    }
  }

  public revokeUserSessions(userId: string, exceptTokenHash?: string): number {
    let count = 0;
    for (const [key, s] of this.sessions.entries()) {
      if (s.userId === userId && key !== exceptTokenHash) {
        this.sessions.delete(key);
        count++;
      }
    }
    if (count > 0) this.saveSessions();
    return count;
  }

  public revokeAllSessions(exceptTokenHash?: string): number {
    let count = 0;
    for (const [key] of this.sessions.entries()) {
      if (key !== exceptTokenHash) {
        this.sessions.delete(key);
        count++;
      }
    }
    if (count > 0) this.saveSessions();
    return count;
  }

  public getSessionStats(userId?: string): { totalActive: number; uniqueUsers: number; userSessions: number } {
    const now = Date.now();
    const active = Array.from(this.sessions.values()).filter(
      (s) => s.expiresAt > now && s.absoluteExpiresAt > now
    );
    const uniqueUsers = new Set(active.map((s) => s.userId)).size;
    const userSessions = userId ? active.filter((s) => s.userId === userId).length : 0;
    return { totalActive: active.length, uniqueUsers, userSessions };
  }

  // ---- Account Lockout (Brute-Force Defense) ----
  public checkAccountLock(key: string): { locked: boolean; remainingSec: number } {
    const norm = key.trim().toLowerCase();
    if (!norm) return { locked: false, remainingSec: 0 };
    const rec = this.state.failedLogins[norm];
    if (!rec) return { locked: false, remainingSec: 0 };
    const now = Date.now();
    if (rec.lockedUntil > now) {
      return { locked: true, remainingSec: Math.ceil((rec.lockedUntil - now) / 1000) };
    }
    if (now - rec.firstAttemptAt > LOCKOUT_WINDOW_MS) {
      delete this.state.failedLogins[norm];
      this.saveState();
    }
    return { locked: false, remainingSec: 0 };
  }

  public recordFailedAttempt(key: string, ipMasked: string, reqPath: string): { locked: boolean; attemptsLeft: number } {
    const norm = key.trim().toLowerCase();
    if (!norm) return { locked: false, attemptsLeft: LOCKOUT_MAX_ATTEMPTS };
    const now = Date.now();
    let rec = this.state.failedLogins[norm];
    if (!rec || now - rec.firstAttemptAt > LOCKOUT_WINDOW_MS) {
      rec = { count: 0, firstAttemptAt: now, lockedUntil: 0 };
    }
    rec.count++;
    if (rec.count >= LOCKOUT_MAX_ATTEMPTS) {
      rec.lockedUntil = now + LOCKOUT_DURATION_MS;
      this.state.failedLogins[norm] = rec;
      this.recordThreat(
        "ACCOUNT_LOCKED",
        "critical",
        ipMasked,
        reqPath,
        `ব্রুট-ফোর্স আক্রমণ প্রতিরোধে ১৫ মিনিটের জন্য অ্যাকাউন্ট লক করা হয়েছে (${norm.slice(0, 12)}***)`
      );
      return { locked: true, attemptsLeft: 0 };
    }
    this.state.failedLogins[norm] = rec;
    this.saveState();
    return { locked: false, attemptsLeft: LOCKOUT_MAX_ATTEMPTS - rec.count };
  }

  public clearFailedAttempts(key: string): void {
    const norm = key.trim().toLowerCase();
    if (norm && this.state.failedLogins[norm]) {
      delete this.state.failedLogins[norm];
      this.saveState();
    }
  }

  public getActiveLockCount(): number {
    const now = Date.now();
    return Object.values(this.state.failedLogins).filter((r) => r.lockedUntil > now).length;
  }

  // ---- Lockdown & Passcode metadata ----
  public isLockdown(): boolean {
    return Boolean(this.state.lockdown);
  }

  public setLockdown(enabled: boolean, byUser: string): void {
    this.state.lockdown = enabled;
    this.state.lockdownAt = new Date().toISOString();
    this.state.lockdownBy = byUser;
    this.saveState();
  }

  public getStateMeta() {
    const activeJails = this.getActiveJails();
    return {
      lockdown: this.state.lockdown,
      lockdownAt: this.state.lockdownAt,
      lockdownBy: this.state.lockdownBy,
      blockedCount: this.state.blockedCount || 0,
      wafBlockedCount: this.state.wafBlockedCount || 0,
      activeJailsCount: activeJails.length,
      activeJails,
      lockedAccountsCount: this.getActiveLockCount(),
      recentThreats: this.state.threats.slice(0, 30),
      adminPasscodeUpdatedAt: this.state.adminPasscodeUpdatedAt,
      adminPasscodeIsDefault: Boolean(this.state.adminPasscodeIsDefault),
      founderPasswordUpdatedAt: this.state.founderPasswordUpdatedAt,
      founderPasswordIsDefault: Boolean(this.state.founderPasswordIsDefault),
    };
  }

  public setAdminPasscodeMeta(isDefault: boolean): void {
    this.state.adminPasscodeIsDefault = isDefault;
    this.state.adminPasscodeUpdatedAt = new Date().toISOString();
    this.saveState();
  }

  public setFounderPasswordMeta(isDefault: boolean): void {
    this.state.founderPasswordIsDefault = isDefault;
    if (!isDefault) {
      this.state.founderPasswordUpdatedAt = new Date().toISOString();
    }
    this.saveState();
  }

  // ---- Rate Limiter Middleware ----
  public rateLimit(bucketName: string, maxRequests: number, windowMs: number) {
    return (req: AgniRequest, res: Response, next: NextFunction): void => {
      const ip = req.agniClientIp || extractClientIp(req);
      const key = `${bucketName}:${ip}`;
      const now = Date.now();
      const existing = this.rateBuckets.get(key) || [];
      const recent = existing.filter((t) => now - t < windowMs);
      if (recent.length >= maxRequests) {
        this.recordThreat(
          "RATE_LIMIT",
          "warn",
          req.agniIpMasked || maskIp(ip),
          req.path,
          `অতিরিক্ত অনুরোধ ব্লক করা হয়েছে (${bucketName}: ${maxRequests}/${Math.round(windowMs / 1000)}s)`
        );
        res.status(429).json({
          error: "অগ্নি সুরক্ষা: অতিরিক্ত অনুরোধ পাঠানো হয়েছে। অনুগ্রহ করে কিছুক্ষণ অপেক্ষা করে আবার চেষ্টা করুন।",
        });
        return;
      }
      recent.push(now);
      this.rateBuckets.set(key, recent);
      next();
    };
  }

  // ---- Global Security Headers, IP Jail, Origin Guard & WAF Shield (AGNI-v2.0) ----
  public securityMiddleware() {
    return (req: AgniRequest, res: Response, next: NextFunction): void => {
      req.agniClientIp = extractClientIp(req);
      req.agniIpMasked = maskIp(req.agniClientIp);

      // Security headers (AGNI-v2.0 hardened)
      res.setHeader("X-Agni-Shield", `ACTIVE; ${AGNI_VERSION}`);
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
      res.setHeader("X-DNS-Prefetch-Control", "off");
      res.setHeader("X-Permitted-Cross-Domain-Policies", "none");
      res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
      res.setHeader("Permissions-Policy", "camera=(), geolocation=(), microphone=(self), payment=()");
      res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
      if (isHttpsRequest(req)) {
        res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
      }
      res.setHeader(
        "Content-Security-Policy",
        [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' data: https://fonts.gstatic.com",
          "img-src 'self' data: blob: https:",
          "connect-src 'self' https://api.qrserver.com https://fonts.googleapis.com https://fonts.gstatic.com https://images.unsplash.com https://cdn.jsdelivr.net",
          "frame-src 'self' blob: data:",
          "worker-src 'self' blob:",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self'",
        ].join("; ")
      );

      // AGNI-v2.0 Automated IP Jail check
      const jail = this.isIpJailed(req.agniClientIp);
      if (jail.jailed) {
        const mins = Math.max(1, Math.ceil(jail.remainingSec / 60));
        res.status(403).json({
          error: `অগ্নি-v2 ফায়ারওয়াল: বারবার সন্দেহজনক আক্রমণের চেষ্টায় এই সংযোগটি ${mins} মিনিটের জন্য ব্লক করা হয়েছে।`,
          code: "AGNI_IP_JAILED",
        });
        return;
      }

      if (req.path.startsWith("/api/") && req.path !== "/api/proxy-asset") {
        res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, private");
        res.setHeader("Pragma", "no-cache");
      }

      // Block access to sensitive project files / data / hidden dotfiles / scanner paths
      const lowerPath = req.path.toLowerCase();
      let decodedPath = lowerPath;
      try {
        decodedPath = decodeURIComponent(lowerPath);
      } catch {
        this.recordThreat("BAD_URL_ENCODING", "warn", req.agniIpMasked, req.path, "অবৈধ URL এনকোডিং ব্লক করা হয়েছে");
        res.status(400).json({ error: "অবৈধ অনুরোধ।" });
        return;
      }

      if (
        decodedPath.includes("..") ||
        decodedPath.includes("\0") ||
        /^\/(data|\.agni|\.env|\.git|server\.ts|agni-shield\.ts|package\.json|package-lock\.json|bun\.lock|tsconfig\.json)(\/|$)/.test(
          decodedPath
        ) ||
        WAF_SCANNER_PATH_RE.test(decodedPath)
      ) {
        this.recordThreat(
          "PATH_PROBE",
          "critical",
          req.agniIpMasked,
          req.path,
          `গোপন ফাইল বা স্ক্যানার পাথ অ্যাক্সেসের চেষ্টা ব্লক করা হয়েছে (${decodedPath.slice(0, 60)})`,
          true,
          req.agniClientIp
        );
        res.status(403).json({ error: "অগ্নি সুরক্ষা: এই রিসোর্সে প্রবেশ সম্পূর্ণ নিষিদ্ধ।" });
        return;
      }

      // AGNI-v2.0 WAF check on URL query string (skip proxy-asset which strictly validates host allowlist)
      if (req.path.startsWith("/api/") && req.path !== "/api/proxy-asset") {
        const rawUrl = req.originalUrl || req.url || "";
        let decodedUrl = rawUrl;
        try {
          decodedUrl = decodeURIComponent(rawUrl);
        } catch {
          // keep rawUrl
        }
        const urlHit = scanForWafThreat(decodedUrl.replace(/\+/g, " "));
        if (urlHit) {
          this.recordThreat(
            "WAF_BLOCKED",
            "critical",
            req.agniIpMasked,
            req.path,
            `সক্রিয় WAF ফায়ারওয়াল সন্দেহজনক URL পেলোড ব্লক করেছে (${urlHit})`,
            true,
            req.agniClientIp
          );
          res.status(403).json({
            error: "অগ্নি-v2 ফায়ারওয়াল: সন্দেহজনক ইনপুট সনাক্ত ও ব্লক করা হয়েছে।",
            code: "AGNI_WAF_BLOCKED",
          });
          return;
        }
      }

      // AGNI-v2.0 Cross-Origin & Sec-Fetch-Site guard on state-changing API routes
      const method = req.method.toUpperCase();
      if (
        req.path.startsWith("/api/") &&
        (method === "POST" || method === "PUT" || method === "PATCH" || method === "DELETE")
      ) {
        const origin = typeof req.headers.origin === "string" ? req.headers.origin.trim() : "";
        const fetchSite =
          typeof req.headers["sec-fetch-site"] === "string"
            ? req.headers["sec-fetch-site"].trim().toLowerCase()
            : "";
        if (origin) {
          try {
            const originHost = new URL(origin).host.toLowerCase();
            const rawHostHeader = String(req.headers["x-forwarded-host"] || req.headers.host || "")
              .split(",")[0]
              .trim()
              .toLowerCase();
            if (rawHostHeader && originHost !== rawHostHeader) {
              this.recordThreat(
                "ORIGIN_BLOCKED",
                "critical",
                req.agniIpMasked,
                req.path,
                `অন্য ডোমেইন থেকে অননুমোদিত অনুরোধ ব্লক করা হয়েছে (${originHost})`,
                true,
                req.agniClientIp
              );
              res.status(403).json({
                error: "অগ্নি-v2 সুরক্ষা: অন্য ওয়েবসাইট থেকে এই অনুরোধ পাঠানোর অনুমতি নেই।",
                code: "AGNI_ORIGIN_BLOCKED",
              });
              return;
            }
          } catch {
            res.status(403).json({ error: "অবৈধ Origin হেডার।" });
            return;
          }
        }
        if (fetchSite === "cross-site") {
          this.recordThreat(
            "CROSS_SITE_BLOCKED",
            "critical",
            req.agniIpMasked,
            req.path,
            "Cross-Site অনুরোধ (Sec-Fetch-Site) ব্লক করা হয়েছে",
            true,
            req.agniClientIp
          );
          res.status(403).json({
            error: "অগ্নি-v2 সুরক্ষা: ক্রস-সাইট অনুরোধ ব্লক করা হয়েছে।",
            code: "AGNI_CROSS_SITE_BLOCKED",
          });
          return;
        }
      }

      next();
    };
  }

  // ---- Body Prototype Pollution, Null Byte & Active WAF Payload Guard (AGNI-v2.0) ----
  public bodySanitizerMiddleware() {
    return (req: AgniRequest, res: Response, next: NextFunction): void => {
      if (req.body && typeof req.body === "object") {
        if (containsPrototypePollutionKey(req.body)) {
          this.recordThreat(
            "PROTO_POLLUTION",
            "critical",
            req.agniIpMasked || "unknown",
            req.path,
            "Prototype Pollution আক্রমণের চেষ্টা ব্লক করা হয়েছে",
            true,
            req.agniClientIp
          );
          res.status(400).json({ error: "অগ্নি সুরক্ষা: অবৈধ ডাটা পেলোড সনাক্ত ও ব্লক করা হয়েছে।" });
          return;
        }
        if (req.path.startsWith("/api/") && req.path !== "/api/backup/restore") {
          const wafHit = scanBodyForWafThreat(req.body);
          if (wafHit) {
            this.recordThreat(
              "WAF_BLOCKED",
              "critical",
              req.agniIpMasked || "unknown",
              req.path,
              `সক্রিয় WAF ফায়ারওয়াল ক্ষতিকর পেলোড ব্লক করেছে (${wafHit})`,
              true,
              req.agniClientIp
            );
            res.status(403).json({
              error: "অগ্নি-v2 ফায়ারওয়াল: ক্ষতিকর কোড বা স্ক্রিপ্ট ইনপুট ব্লক করা হয়েছে।",
              code: "AGNI_WAF_BLOCKED",
            });
            return;
          }
        }
        req.body = deepSanitizeObject(req.body);
      }
      next();
    };
  }
}
