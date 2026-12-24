import "dotenv/config";
import crypto from "crypto";
import express from "express";
import fs from "fs";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import {
  AGNI_NAME_BN,
  AGNI_VERSION,
  AgniShield,
  atomicWriteFile,
  dummyVerifyPassword,
  hashPassword,
  isHashedPassword,
  safeEqualStr,
  sanitizeImageDataUrl,
  sanitizePlainText,
  sanitizeProofDataUrl,
  validateAdminPassword,
  validateMemberPassword,
  verifyPassword,
  type AgniRequest,
} from "./agni-shield.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface Member {
  id: string;
  username?: string;
  name: string;
  phone: string;
  pin: string;
  role: "super_admin" | "admin" | "member";
  status: "active" | "pending" | "inactive";
  fatherName?: string;
  motherName?: string;
  dateOfBirth?: string;
  bloodGroup?: string;
  gender?: string;
  education?: string;
  email?: string;
  emergencyContact?: string;
  whatsapp?: string;
  occupation?: string;
  nidBirthCert?: string;
  cardType?: string;
  customDesignation?: string;
  committeeType?: "executive_11" | "special_council_5" | "general" | "advisor";
  committeePosition?: string;
  district?: string;
  permanentAddress?: string;
  avatarUrl?: string;
  joinedAt?: string;
  approvedBy?: string;
  approvedAt?: string;
  createdAt: string;
}

interface Payment {
  id: string;
  memberId: string;
  memberName?: string;
  year: number;
  month: string | number;
  amount: number;
  receiptNo?: string;
  paymentMethod?: string;
  senderPhone?: string;
  paymentDate?: string;
  proofImage?: string;
  proofMime?: string;
  proofName?: string;
  memoNote?: string;
  paymentType?: "monthly_fee" | "festival_donation" | "voluntary" | "welfare";
  status?: "approved" | "pending" | "rejected";
  approvedBy?: string;
  approvedById?: string;
  approvedByRole?: string;
  rejectedReason?: string;
  verifiedAt?: string;
  entrySource?: string;
  paidAt?: string;
  recordedBy?: string;
  updatedBy?: string;
  updatedById?: string;
  updatedAt?: string;
  revision?: number;
  createdAt: string;
}

interface AppNotification {
  id: string;
  userId: string;
  type: "payment_approved" | "payment_rejected" | "payment_pending" | "payment_updated" | "info";
  title: string;
  message: string;
  paymentId?: string;
  read: boolean;
  createdAt: string;
}

function isApprovedPayment(p: Payment): boolean {
  return p.status !== "pending" && p.status !== "rejected";
}

interface Expense {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  voucherNo?: string;
  spentBy?: string;
  recordedBy?: string;
  note?: string;
  createdAt: string;
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  category?: string;
  authorId?: string;
  isUrgent?: boolean;
  eventDate?: string;
  createdAt: string;
}

interface Meeting {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  agenda?: string[];
  attendees: string[];
  votes?: {
    topic: string;
    yes: string[];
    no: string[];
    abstain: string[];
  }[];
  createdBy: string;
  createdAt: string;
}

interface ActivityLog {
  id: string;
  action: string;
  performedBy: string;
  performedByName?: string;
  target?: string;
  details?: string;
  timestamp: string;
  severity?: "info" | "warn" | "critical";
  ipMasked?: string;
  prevHash?: string;
  hash?: string;
}

interface ClubData {
  members: Member[];
  payments: Payment[];
  expenses: Expense[];
  announcements: Announcement[];
  meetings: Meeting[];
  activityLogs: ActivityLog[];
  notifications?: AppNotification[];
  monthlyTarget?: number;
  targetPurpose?: string;
  adminPasscode?: string;
  adminPasscodeHash?: string;
  lastBackupAt?: string;
}

const DATA_DIR = path.resolve(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "club-data.json");

const agni = new AgniShield(DATA_DIR);

const SPECIAL_COUNCIL_ROLES = [
  "প্রধান নীতি নিয়ন্ত্রক",
  "প্রধান সমন্বয়ক",
  "ধর্ম ও ঐতিহ্য রক্ষক",
  "মহা নীতিনির্ধারক",
  "প্রধান অভিভাবক",
];

const EXECUTIVE_ROLES = [
  "সভাপতি",
  "সহ-সভাপতি",
  "সাধারণ সম্পাদক",
  "সহ-সাধারণ সম্পাদক",
  "সাংগঠনিক সম্পাদক",
  "সহ-সাংগঠনিক সম্পাদক",
  "অর্থ সম্পাদক",
  "সহ-অর্থ সম্পাদক",
  "দপ্তর সম্পাদক",
  "প্রচার সম্পাদক",
  "ধর্ম ও সাংস্কৃতিক সম্পাদক",
  "সমাজকল্যাণ সম্পাদক",
  "ক্রীড়া সম্পাদক",
  "তথ্য ও প্রযুক্তি সম্পাদক",
  "কার্যকরী সদস্য",
];

const MULTI_HOLDER_ROLES = new Set([
  "কার্যকরী সদস্য",
  "সাধারণ সদস্য",
  "সাধারণ সদস্য (General)",
  "ছাত্র সদস্য (Student)",
  "অগ্নিবীর সাধারণ সদস্য",
  "পরিচালনা আধিকারিক",
]);

const KNOWN_DIAL_CODES = [
  "+1868","+1869","+1876","+1758","+1784","+1767","+1684","+1671","+1670","+1664","+1649","+1473","+1441","+1345","+1340","+1284","+1268","+1264","+1246","+1242",
  "+998","+996","+995","+994","+993","+992","+977","+976","+975","+974","+973","+972","+971","+970","+968","+967","+966","+965","+964","+963","+962","+961","+960",
  "+886","+880","+856","+855","+853","+852","+850","+692","+691","+690","+689","+688","+687","+686","+685","+683","+682","+681","+680","+679","+678","+677","+676","+675","+674","+673","+672","+670",
  "+599","+598","+597","+596","+595","+594","+593","+592","+591","+590","+509","+508","+507","+506","+505","+504","+503","+502","+501","+500",
  "+423","+421","+420","+389","+387","+386","+385","+383","+382","+381","+380","+378","+377","+376","+375","+374","+373","+372","+371","+370",
  "+359","+358","+357","+356","+355","+354","+353","+352","+351","+350","+299","+298","+297","+291","+290",
  "+269","+268","+267","+266","+265","+264","+263","+262","+261","+260","+258","+257","+256","+255","+254","+253","+252","+251","+250",
  "+249","+248","+247","+246","+245","+244","+243","+242","+241","+240","+239","+238","+237","+236","+235","+234","+233","+232","+231","+230",
  "+229","+228","+227","+226","+225","+224","+223","+222","+221","+220","+218","+216","+213","+212","+211",
  "+98","+95","+94","+93","+92","+91","+90","+86","+84","+82","+81","+66","+65","+64","+63","+62","+61","+60",
  "+58","+57","+56","+55","+54","+53","+52","+51","+49","+48","+47","+46","+45","+44","+43","+41","+40","+39","+36","+34","+33","+32","+31","+30","+27","+20","+7","+1"
];

function canonicalPhone(raw: string): string {
  let s = String(raw || "").trim().replace(/[\s()-]/g, "");
  if (!s) return "";
  if (s.startsWith("00")) s = "+" + s.slice(2);
  if (s.startsWith("+")) {
    const code = KNOWN_DIAL_CODES.find((c) => s.startsWith(c));
    if (code) {
      const rest = s.slice(code.length).replace(/^0+/, "");
      return code + rest;
    }
    return s;
  }
  if (/^880\d{10}$/.test(s)) return "+" + s;
  if (/^01\d{9}$/.test(s)) return "+880" + s.slice(1);
  return s;
}

const BN_LATIN_MAP: Record<string, string> = {
  "অ": "a", "আ": "a", "ই": "i", "ঈ": "i", "উ": "u", "ঊ": "u", "ঋ": "ri",
  "এ": "e", "ঐ": "oi", "ও": "o", "ঔ": "ou",
  "ক": "k", "খ": "kh", "গ": "g", "ঘ": "gh", "ঙ": "ng",
  "চ": "c", "ছ": "ch", "জ": "j", "ঝ": "jh", "ঞ": "n",
  "ট": "t", "ঠ": "th", "ড": "d", "ঢ": "dh", "ণ": "n",
  "ত": "t", "থ": "th", "দ": "d", "ধ": "dh", "ন": "n",
  "প": "p", "ফ": "ph", "ব": "b", "ভ": "bh", "ম": "m",
  "য": "j", "র": "r", "ল": "l", "শ": "s", "ষ": "s", "স": "s", "হ": "h",
  "ড়": "r", "ঢ়": "r", "য়": "y", "ৎ": "t", "ং": "ng", "ঃ": "h", "ঁ": "",
  "া": "a", "ি": "i", "ী": "i", "ু": "u", "ূ": "u", "ৃ": "ri",
  "ে": "e", "ৈ": "oi", "ো": "o", "ৌ": "ou", "্": ""
};

function nameToPrefix(name: string): string {
  const trimmed = String(name || "").trim();
  let ascii = "";
  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (/[a-zA-Z]/.test(ch)) {
      ascii += ch.toLowerCase();
    } else if (ch in BN_LATIN_MAP) {
      ascii += BN_LATIN_MAP[ch];
    } else if (ch === " " && ascii.length >= 2) {
      break;
    }
  }
  const clean = ascii.replace(/[^a-z]/g, "");
  if (clean.length >= 3) return clean.slice(0, 3);
  if (clean.length >= 2) return clean;
  return "mbr";
}

function localPhoneDigits(rawPhone: string): string {
  const canon = canonicalPhone(rawPhone);
  if (canon.startsWith("+")) {
    const code = KNOWN_DIAL_CODES.find((c) => canon.startsWith(c));
    if (code) {
      const rest = canon.slice(code.length).replace(/\D/g, "");
      if (rest) return rest;
    }
  }
  return String(rawPhone || "").replace(/\D/g, "").replace(/^0+/, "") || "0000";
}

function generateUsername(name: string, phone: string, members: Member[], excludeId?: string): string {
  const prefix = nameToPrefix(name);
  const digits = localPhoneDigits(phone);
  const base = `${prefix}${digits}`.toLowerCase();
  let candidate = base;
  let suffix = 2;
  while (
    members.some(
      (m) => m.id !== excludeId && (m.username || "").toLowerCase() === candidate
    )
  ) {
    candidate = `${base}${suffix}`;
    suffix++;
  }
  return candidate;
}

function saveData(data: ClubData, snapshot = true) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const raw = JSON.stringify(data, null, 2);
  atomicWriteFile(DATA_FILE, raw);
  agni.sealDataFile(DATA_FILE, raw, snapshot);
}

function logAction(
  data: ClubData,
  action: string,
  performedBy: string,
  performedByName?: string,
  details?: string,
  target?: string,
  severity: "info" | "warn" | "critical" = "info",
  ipMasked?: string
) {
  if (!Array.isArray(data.activityLogs)) {
    data.activityLogs = [];
  }
  const id = `LOG-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const timestamp = new Date().toISOString();
  const sealed = agni.sealAuditEntry(data.activityLogs, {
    id,
    action,
    performedBy,
    target,
    details,
    timestamp,
    severity,
  });
  data.activityLogs.unshift({
    id,
    action,
    performedBy,
    performedByName: performedByName || performedBy,
    target,
    details,
    timestamp,
    severity: sealed.severity,
    ipMasked,
    prevHash: sealed.prevHash,
    hash: sealed.hash,
  });
  if (data.activityLogs.length > 500) {
    data.activityLogs = data.activityLogs.slice(0, 500);
  }
}

function migrateSecurity(data: ClubData): boolean {
  let changed = false;

  // Backfill usernames & upgrade any plaintext passwords to scrypt hashes
  let migratedPasswords = 0;
  for (const m of data.members || []) {
    if (!m.username) {
      m.username = generateUsername(m.name || "user", m.phone || "", data.members, m.id);
      changed = true;
    }
    if (m.pin && !isHashedPassword(m.pin)) {
      m.pin = hashPassword(m.pin);
      migratedPasswords++;
      changed = true;
    }
  }

  // Upgrade admin passcode to scrypt hash and erase plaintext
  if (data.adminPasscode && !data.adminPasscodeHash) {
    data.adminPasscodeHash = hashPassword(data.adminPasscode.trim().toUpperCase());
    delete data.adminPasscode;
    agni.setAdminPasscodeMeta(false);
    changed = true;
  } else if (!data.adminPasscodeHash) {
    const envCode = (process.env.AGNI_ADMIN_PASSCODE || "").trim().toUpperCase();
    const initialCode = envCode.length >= 8 ? envCode : `AGNI${crypto.randomBytes(5).toString("hex").toUpperCase()}`;
    data.adminPasscodeHash = hashPassword(initialCode);
    delete data.adminPasscode;
    agni.setAdminPasscodeMeta(false);
    if (envCode.length < 8) {
      console.warn(`[AGNI-v2.0] Generated one-time Admin Registration Passcode: ${initialCode}`);
    }
    changed = true;
  } else if (data.adminPasscode) {
    delete data.adminPasscode;
    changed = true;
  }

  if (migratedPasswords > 0) {
    logAction(
      data,
      "AGNI_PASSWORD_MIGRATION",
      "AGNI_SHIELD",
      AGNI_NAME_BN,
      `অগ্নি সুরক্ষা: ${migratedPasswords} জন সদস্যের পাসওয়ার্ড scrypt ক্রিপ্টোগ্রাফিক হ্যাশে রূপান্তর করা হয়েছে।`,
      undefined,
      "info"
    );
  }

  return changed;
}

function loadData(): ClubData {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf8");
      const parsed = JSON.parse(raw) as ClubData;
      if (!Array.isArray(parsed.members)) parsed.members = [];
      if (!Array.isArray(parsed.payments)) parsed.payments = [];
      if (!Array.isArray(parsed.expenses)) parsed.expenses = [];
      if (!Array.isArray(parsed.announcements)) parsed.announcements = [];
      if (!Array.isArray(parsed.meetings)) parsed.meetings = [];
      if (!Array.isArray(parsed.activityLogs)) parsed.activityLogs = [];
      const changed = migrateSecurity(parsed);
      if (changed) {
        saveData(parsed, true);
      }
      return parsed;
    }
  } catch (err) {
    console.error("Failed to load club-data.json:", err);
  }

  const envCode = (process.env.AGNI_ADMIN_PASSCODE || "").trim().toUpperCase();
  const initialAdminCode = envCode.length >= 8 ? envCode : `AGNI${crypto.randomBytes(5).toString("hex").toUpperCase()}`;
  const envFounderPw = (process.env.AGNI_FOUNDER_PASSWORD || "").trim();
  const initialFounderPw = envFounderPw.length >= 8 ? envFounderPw : `Agni@${crypto.randomBytes(5).toString("hex")}`;
  if (envCode.length < 8) console.warn(`[AGNI-v2.0] Generated Admin Passcode: ${initialAdminCode}`);
  if (envFounderPw.length < 8) console.warn(`[AGNI-v2.0] Generated Founder Password (SANS-001): ${initialFounderPw}`);
  const initial: ClubData = {
    members: [
      {
        id: "SANS-001",
        username: "sng1700000000",
        name: "সংঘ অ্যাডমিন",
        phone: "01700000000",
        pin: hashPassword(initialFounderPw),
        role: "super_admin",
        status: "active",
        fatherName: "Admin",
        whatsapp: "01700000000",
        occupation: "Administrator",
        cardType: "gold",
        customDesignation: "প্রধান পরিচালক (Super Admin)",
        committeeType: "special_council_5",
        committeePosition: "সভাপতি ও প্রধান পরিচালক",
        createdAt: new Date().toISOString(),
      },
    ],
    payments: [],
    expenses: [],
    announcements: [
      {
        id: "ANN-001",
        title: "স্বাগতম",
        content: "আমাদের সংঘের ডিজিটাল পোর্টালে সবাইকে স্বাগতম।",
        category: "General",
        authorId: "SANS-001",
        createdAt: new Date().toISOString(),
      },
    ],
    meetings: [],
    activityLogs: [],
    adminPasscodeHash: hashPassword(initialAdminCode),
  };
  agni.setAdminPasscodeMeta(false);
  logAction(
    initial,
    "AGNI_SYSTEM_INITIALIZE",
    "AGNI_SHIELD",
    AGNI_NAME_BN,
    "অগ্নি জিরো-ট্রাস্ট নিরাপত্তা ব্যবস্থা সফলভাবে সক্রিয় করা হয়েছে।",
    undefined,
    "info"
  );
  saveData(initial, true);
  return initial;
}

// Always remove password/hash from API responses
function sanitizeMember(m: Member, viewer?: Member) {
  const { pin: _pin, ...rest } = m;
  const isSelf = viewer && viewer.id === m.id;
  const isAdmin = viewer && (viewer.role === "admin" || viewer.role === "super_admin");
  if (!isSelf && !isAdmin) {
    // Mask sensitive PII for other regular members
    const { nidBirthCert: _nid, emergencyContact: _em, email: _email, ...publicFields } = rest;
    return publicFields;
  }
  return rest;
}

function isAdminRole(role: string | undefined): boolean {
  return role === "admin" || role === "super_admin";
}

function isSpecialCouncilMember(m: Member | undefined): boolean {
  if (!m || m.status !== "active") return false;
  return (
    m.committeeType === "special_council_5" ||
    SPECIAL_COUNCIL_ROLES.includes(String(m.committeePosition || "").trim())
  );
}

function isPaymentVerifier(m: Member | undefined): boolean {
  if (!m || m.status !== "active") return false;
  return m.role === "super_admin" || isSpecialCouncilMember(m);
}

function isValidIsoDate(val: unknown): string | null {
  if (typeof val !== "string") return null;
  const s = val.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const dt = new Date(`${s}T00:00:00Z`);
  if (Number.isNaN(dt.getTime()) || dt.toISOString().slice(0, 10) !== s) return null;
  return s;
}

function addNotification(
  data: ClubData,
  input: {
    userId: string;
    type: AppNotification["type"];
    title: string;
    message: string;
    paymentId?: string;
  }
): AppNotification {
  if (!Array.isArray(data.notifications)) data.notifications = [];
  const notif: AppNotification = {
    id: `NTF-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    userId: input.userId,
    type: input.type,
    title: sanitizePlainText(input.title, 120),
    message: sanitizePlainText(input.message, 400),
    paymentId: input.paymentId ? sanitizePlainText(input.paymentId, 64) : undefined,
    read: false,
    createdAt: new Date().toISOString(),
  };
  data.notifications.unshift(notif);
  if (data.notifications.length > 400) {
    data.notifications = data.notifications.slice(0, 400);
  }
  return notif;
}

function isValidAmount(val: unknown): number | null {
  const n = Number(val);
  if (!Number.isFinite(n) || n <= 0 || n > 100_000_000) return null;
  return Math.round(n * 100) / 100;
}

interface AuthedRequest extends AgniRequest {
  authUser?: Member;
  clubData?: ClubData;
}

function requireAuth(req: AuthedRequest, res: express.Response, next: express.NextFunction) {
  const { session, hijacked } = agni.resolveSession(req);
  if (!session) {
    res.status(401).json({
      error: hijacked
        ? "অগ্নি-v2 সুরক্ষা: অন্য ডিভাইস থেকে সেশন ব্যবহারের চেষ্টা সনাক্ত হওয়ায় সেশনটি বাতিল করা হয়েছে। অনুগ্রহ করে আবার লগইন করুন।"
        : "অগ্নি সুরক্ষা: অনুগ্রহ করে আবার লগইন করুন। আপনার সেশনের মেয়াদ শেষ হয়েছে।",
      code: hijacked ? "AGNI_SESSION_HIJACK" : "AGNI_SESSION_REQUIRED",
    });
    return;
  }
  if (!agni.verifyCsrfIfNeeded(req)) {
    agni.recordThreat(
      "CSRF_BLOCKED",
      "critical",
      req.agniIpMasked || "unknown",
      req.path,
      "সন্দেহজনক CSRF অনুরোধ ব্লক করা হয়েছে"
    );
    res.status(403).json({
      error: "অগ্নি সুরক্ষা: অবৈধ নিরাপত্তা টোকেন (CSRF ব্লক করা হয়েছে)।",
      code: "AGNI_CSRF_INVALID",
    });
    return;
  }
  const data = loadData();
  const member = data.members.find((m) => m.id === session.userId);
  if (!member || member.status === "inactive") {
    agni.revokeSession(session.tokenHash);
    agni.clearSessionCookie(req, res);
    res.status(401).json({
      error: "অগ্নি সুরক্ষা: আপনার অ্যাকাউন্টটি নিষ্ক্রিয় বা মুছে ফেলা হয়েছে।",
      code: "AGNI_SESSION_INVALID",
    });
    return;
  }
  req.authUser = member;
  req.clubData = data;
  next();
}

function requireAdmin(req: AuthedRequest, res: express.Response, next: express.NextFunction) {
  requireAuth(req, res, () => {
    const user = req.authUser!;
    if (!isAdminRole(user.role)) {
      agni.recordThreat(
        "PRIVILEGE_ESCALATION",
        "critical",
        req.agniIpMasked || "unknown",
        req.path,
        `${user.id} (${user.role}) অননুমোদিত অ্যাডমিন অ্যাক্সেসের চেষ্টা করেছেন`
      );
      res.status(403).json({
        error: "অগ্নি সুরক্ষা: শুধুমাত্র অ্যাডমিন বা সুপার অ্যাডমিন এই কাজটি করতে পারবেন।",
      });
      return;
    }
    next();
  });
}

function requirePaymentVerifier(req: AuthedRequest, res: express.Response, next: express.NextFunction) {
  requireAuth(req, res, () => {
    const user = req.authUser!;
    if (!isPaymentVerifier(user)) {
      agni.recordThreat(
        "PRIVILEGE_ESCALATION",
        "critical",
        req.agniIpMasked || "unknown",
        req.path,
        `${user.id} (${user.role}) অননুমোদিত পেমেন্ট যাচাই/রসিদ সম্পাদনার চেষ্টা করেছেন`
      );
      res.status(403).json({
        error: "অগ্নি সুরক্ষা: শুধুমাত্র ৫ সদস্যের বিশেষ পরিষদ অথবা সুপার অ্যাডমিন পেমেন্ট যাচাই ও রসিদ ইডিট করতে পারবেন।",
      });
      return;
    }
    next();
  });
}

function requireSuperAdmin(req: AuthedRequest, res: express.Response, next: express.NextFunction) {
  requireAuth(req, res, () => {
    const user = req.authUser!;
    if (user.role !== "super_admin") {
      agni.recordThreat(
        "SUPER_ADMIN_PROBE",
        "critical",
        req.agniIpMasked || "unknown",
        req.path,
        `${user.id} (${user.role}) অননুমোদিত সুপার অ্যাডমিন অ্যাক্সেসের চেষ্টা করেছেন`
      );
      res.status(403).json({
        error: "অগ্নি সুরক্ষা: শুধুমাত্র সুপার অ্যাডমিন এই নিরাপত্তা নিয়ন্ত্রণ ব্যবহার করতে পারবেন।",
      });
      return;
    }
    next();
  });
}

async function startServer() {
  // Boot-time AGNI initialization & integrity seal
  const bootData = loadData();
  const bootSeal = agni.verifyDataSeal(DATA_FILE);
  if (!bootSeal.valid) {
    saveData(bootData, true);
  }
  const founder = bootData.members.find((m) => m.id === "SANS-001");
  if (founder) {
    agni.setFounderPasswordMeta(verifyPassword("1234", founder.pin));
  }
  const bootChain = agni.verifyAuditChain(bootData.activityLogs || []);
  if (!bootChain.valid) {
    agni.recordThreat(
      "AUDIT_TAMPER_DETECTED",
      "critical",
      "SYSTEM",
      "BOOT",
      `অডিট লগ হ্যাশ-চেইন অসামঞ্জস্য সনাক্ত: ${bootChain.brokenAtId || "unknown"}`,
      false
    );
  }

  // AGNI-v2.0: Push rate-limited critical security alerts to active Super Admin notification bells
  agni.setCriticalAlertHandler((event) => {
    try {
      const liveData = loadData();
      const superAdmins = liveData.members.filter((m) => m.role === "super_admin" && m.status === "active");
      if (!superAdmins.length) return;
      for (const sa of superAdmins) {
        addNotification(liveData, {
          userId: sa.id,
          type: "info",
          title: `🛡️ অগ্নি-v2 নিরাপত্তা সতর্কতা (${event.type})`,
          message: `${event.detail} [উৎস: ${event.ipMasked}, পথ: ${event.path}]`,
        });
      }
      saveData(liveData, false);
    } catch {
      // non-fatal
    }
  });

  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  // AGNI Global Shield
  app.use(agni.securityMiddleware());
  app.use("/api/", agni.rateLimit("api_global", 240, 60 * 1000));
  app.use(express.json({ limit: "12mb" }));
  app.use(agni.bodySanitizerMiddleware());

  // Handle malformed JSON safely without leaking stack traces
  app.use((err: Error & { status?: number; type?: string }, req: AgniRequest, res: express.Response, next: express.NextFunction) => {
    if (err && (err.type === "entity.parse.failed" || err.type === "entity.too.large")) {
      agni.recordThreat(
        err.type === "entity.too.large" ? "PAYLOAD_TOO_LARGE" : "MALFORMED_JSON",
        "warn",
        req.agniIpMasked || "unknown",
        req.path,
        "অবৈধ বা অতিরিক্ত বড় JSON পেলোড ব্লক করা হয়েছে"
      );
      res.status(err.status || 400).json({ error: "অগ্নি সুরক্ষা: অবৈধ ডাটা ফরম্যাট।" });
      return;
    }
    next(err);
  });

  // Rate limiters (generous IP cap to avoid shared proxy lockouts; strict 5-attempt per-account lockout remains active)
  const authRateLimit = agni.rateLimit("auth", 60, 15 * 60 * 1000);
  const proxyRateLimit = agni.rateLimit("proxy", 80, 60 * 1000);
  const sensitiveRateLimit = agni.rateLimit("sensitive", 30, 10 * 60 * 1000);

  // Safe same-origin asset/font proxy (hardened against SSRF & oversized payloads)
  const ALLOWED_PROXY_HOSTS = new Set([
    "api.qrserver.com",
    "fonts.googleapis.com",
    "fonts.gstatic.com",
    "images.unsplash.com",
  ]);
  const ALLOWED_PROXY_CT = /^(image\/(png|jpeg|jpg|webp|gif)|text\/css|font\/|application\/font)/i;
  app.get("/api/proxy-asset", proxyRateLimit, async (req: AgniRequest, res) => {
    try {
      const rawUrl = typeof req.query.url === "string" ? req.query.url : "";
      if (!rawUrl || rawUrl.length > 2048) {
        res.status(400).send("Invalid url");
        return;
      }
      const parsed = new URL(rawUrl);
      if (parsed.protocol !== "https:" || !ALLOWED_PROXY_HOSTS.has(parsed.hostname) || parsed.port) {
        agni.recordThreat(
          "SSRF_BLOCKED",
          "critical",
          req.agniIpMasked || "unknown",
          req.path,
          `অননুমোদিত প্রক্সি হোস্ট ব্লক করা হয়েছে: ${parsed.hostname}`,
          true,
          req.agniClientIp
        );
        res.status(403).send("Host not allowed");
        return;
      }
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      try {
        const upstream = await fetch(parsed.toString(), {
          redirect: "manual",
          signal: controller.signal,
          headers: {
            "User-Agent":
              "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
          },
        });
        if (upstream.status >= 300 && upstream.status < 400) {
          res.status(403).send("Redirect not allowed");
          return;
        }
        if (!upstream.ok) {
          res.status(upstream.status).send("Upstream error");
          return;
        }
        const contentType = upstream.headers.get("content-type") || "application/octet-stream";
        if (!ALLOWED_PROXY_CT.test(contentType)) {
          res.status(403).send("Content type not allowed");
          return;
        }
        const lenHeader = Number(upstream.headers.get("content-length") || 0);
        if (lenHeader > 5 * 1024 * 1024) {
          res.status(413).send("Asset too large");
          return;
        }
        const arrayBuf = await upstream.arrayBuffer();
        if (arrayBuf.byteLength > 5 * 1024 * 1024) {
          res.status(413).send("Asset too large");
          return;
        }
        res.setHeader("Content-Type", contentType);
        res.setHeader("X-Content-Type-Options", "nosniff");
        res.setHeader("Cache-Control", "public, max-age=86400");
        res.send(Buffer.from(arrayBuf));
      } finally {
        clearTimeout(timeout);
      }
    } catch {
      res.status(502).send("Proxy fetch failed");
    }
  });

  // ---------------- Public aggregate stats ----------------
  app.get("/api/public-stats", (_req, res) => {
    const data = loadData();
    const activeMembersCount = data.members.filter((m) => m.status === "active").length;
    const approvedPayments = (data.payments || []).filter(isApprovedPayment);
    const pendingPaymentsCount = (data.payments || []).filter((p) => p.status === "pending").length;
    const totalFund = approvedPayments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthWise: Record<string, number> = {};
    for (const m of months) monthWise[m] = 0;
    for (const p of approvedPayments) {
      const mKey = String(p.month || "").slice(0, 3);
      if (mKey in monthWise) monthWise[mKey] += Number(p.amount) || 0;
    }
    res.json({
      activeMembersCount,
      totalMembersCount: data.members.length,
      totalFund,
      totalCollected: totalFund,
      pendingPaymentsCount,
      monthlyTarget: data.monthlyTarget ?? 5000,
      targetPurpose: data.targetPurpose ?? "পূজা ও সংঘ উন্নয়ন তহবিল",
      announcementsCount: data.announcements.length,
      monthWise,
      agniShield: {
        name: AGNI_NAME_BN,
        version: AGNI_VERSION,
        active: true,
        lockdown: agni.isLockdown(),
      },
    });
  });

  // ---------------- AGNI Security Control API ----------------
  app.get("/api/agni/status", requirePaymentVerifier, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const user = req.authUser!;
    const seal = agni.verifyDataSeal(DATA_FILE);
    const auditChain = agni.verifyAuditChain(data.activityLogs || []);
    const totalMembers = data.members.length;
    const hashedCount = data.members.filter((m) => isHashedPassword(m.pin)).length;
    const sessions = agni.getSessionStats(user.id);
    const meta = agni.getStateMeta();

    res.json({
      name: AGNI_NAME_BN,
      version: AGNI_VERSION,
      active: true,
      integritySeal: seal,
      auditChain,
      passwordProtection: {
        algorithm: "scrypt (N=16384, r=8, p=1) + timingSafeEqual",
        hashedCount,
        totalMembers,
        percent: totalMembers ? Math.round((hashedCount / totalMembers) * 100) : 100,
      },
      sessions,
      snapshotsCount: agni.getSnapshotCount(),
      encryptedSnapshotsCount: agni.getEncryptedSnapshotCount(),
      wafBlockedCount: meta.wafBlockedCount,
      activeJailsCount: meta.activeJailsCount,
      activeJails: user.role === "super_admin" ? meta.activeJails : [],
      layers: [
        { id: "scrypt", labelBn: "scrypt পাসওয়ার্ড হ্যাশিং", labelEn: "scrypt Password Hashing", active: true },
        { id: "hmac_seal", labelBn: "HMAC-SHA256 ডাটাবেজ সিল", labelEn: "HMAC-SHA256 DB Integrity Seal", active: seal.valid },
        { id: "hash_chain", labelBn: "SHA-256 হ্যাশ-চেইন অডিট লগ", labelEn: "Hash-Chained Audit Logs", active: auditChain.valid },
        { id: "csrf_origin", labelBn: "CSRF + Cross-Origin ঢাল", labelEn: "CSRF & Cross-Origin Guard", active: true },
        { id: "device_bind", labelBn: "ডিভাইস/UA সেশন বাইন্ডিং (v2)", labelEn: "Device/UA Session Binding (v2)", active: true },
        { id: "waf_firewall", labelBn: "সক্রিয় WAF ও স্ক্যানার ফায়ারওয়াল (v2)", labelEn: "Active WAF & Scanner Firewall (v2)", active: true },
        { id: "ip_jail", labelBn: "স্বয়ংক্রিয় IP জেল কুল-ডাউন (v2)", labelEn: "Auto IP Jail Cool-Down (v2)", active: true },
        { id: "aes_backup", labelBn: "AES-256-GCM এনক্রিপ্টেড স্ন্যাপশট (v2)", labelEn: "AES-256-GCM Encrypted Snapshots (v2)", active: true },
        { id: "magic_bytes", labelBn: "ছবি ও PDF ম্যাজিক-বাইট যাচাই (v2)", labelEn: "Image & PDF Magic-Byte Shield (v2)", active: true },
      ],
      lockdown: meta.lockdown,
      lockdownAt: meta.lockdownAt,
      lockdownBy: meta.lockdownBy,
      blockedCount: meta.blockedCount,
      lockedAccountsCount: meta.lockedAccountsCount,
      adminPasscodeIsDefault: meta.adminPasscodeIsDefault,
      adminPasscodeUpdatedAt: meta.adminPasscodeUpdatedAt,
      founderPasswordIsDefault: meta.founderPasswordIsDefault,
      founderPasswordUpdatedAt: meta.founderPasswordUpdatedAt,
      recentThreats: user.role === "super_admin" ? meta.recentThreats : meta.recentThreats.slice(0, 10),
    });
  });

  app.post("/api/agni/verify-integrity", sensitiveRateLimit, requirePaymentVerifier, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const user = req.authUser!;
    const seal = agni.verifyDataSeal(DATA_FILE);
    const auditChain = agni.verifyAuditChain(data.activityLogs || []);
    logAction(
      data,
      "AGNI_INTEGRITY_CHECK",
      user.id,
      user.name,
      `অগ্নি নিরাপত্তা যাচাই: ডাটাবেজ সিল (${seal.valid ? "অক্ষত" : "অসামঞ্জস্য"}), অডিট চেইন (${auditChain.valid ? "অক্ষত" : "অসামঞ্জস্য"})`,
      undefined,
      seal.valid && auditChain.valid ? "info" : "critical",
      req.agniIpMasked
    );
    saveData(data, false);
    res.json({
      success: true,
      checkedAt: new Date().toISOString(),
      integritySeal: seal,
      auditChain,
    });
  });

  app.post("/api/agni/lockdown", sensitiveRateLimit, requireSuperAdmin, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const user = req.authUser!;
    const enabled = Boolean(req.body?.enabled);
    agni.setLockdown(enabled, user.name);
    logAction(
      data,
      enabled ? "AGNI_LOCKDOWN_ON" : "AGNI_LOCKDOWN_OFF",
      user.id,
      user.name,
      enabled
        ? "জরুরি অগ্নি লকডাউন মোড চালু করা হয়েছে (নতুন রেজিস্ট্রেশন ও সাধারণ লগইন সাময়িকভাবে বন্ধ)।"
        : "অগ্নি লকডাউন মোড বন্ধ করা হয়েছে।",
      undefined,
      enabled ? "critical" : "warn",
      req.agniIpMasked
    );
    saveData(data, true);
    res.json({ success: true, lockdown: enabled });
  });

  app.post("/api/agni/revoke-sessions", sensitiveRateLimit, requireSuperAdmin, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const user = req.authUser!;
    const revokedCount = agni.revokeAllSessions(req.agniSession?.tokenHash);
    logAction(
      data,
      "AGNI_REVOKE_ALL_SESSIONS",
      user.id,
      user.name,
      `জরুরি নিরাপত্তা ব্যবস্থা: অন্য সকল ডিভাইসের ${revokedCount}টি সক্রিয় সেশন তাৎক্ষণিকভাবে বাতিল করা হয়েছে।`,
      undefined,
      "critical",
      req.agniIpMasked
    );
    saveData(data, false);
    res.json({ success: true, revokedCount });
  });

  app.post("/api/agni/clear-jails", sensitiveRateLimit, requireSuperAdmin, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const user = req.authUser!;
    const clearedCount = agni.clearAllJails();
    logAction(
      data,
      "AGNI_CLEAR_IP_JAILS",
      user.id,
      user.name,
      `সুপার অ্যাডমিন অগ্নি-v2 IP জেল তালিকা পরিষ্কার করেছেন (${clearedCount}টি ব্লক মুক্ত)।`,
      undefined,
      "warn",
      req.agniIpMasked
    );
    saveData(data, false);
    res.json({ success: true, clearedCount });
  });

  // ---------------- Settings ----------------
  app.post("/api/settings/target", requireAdmin, (req: AuthedRequest, res) => {
    const { monthlyTarget, targetPurpose } = req.body ?? {};
    const parsed = Number(monthlyTarget);
    if (!Number.isFinite(parsed) || parsed < 0 || parsed > 100_000_000) {
      res.status(400).json({ error: "Invalid monthly target amount." });
      return;
    }
    const data = req.clubData!;
    const user = req.authUser!;
    data.monthlyTarget = Math.round(parsed);
    if (typeof targetPurpose === "string" && targetPurpose.trim()) {
      data.targetPurpose = sanitizePlainText(targetPurpose, 120);
    }
    logAction(data, "UPDATE_TARGET", user.id, user.name, `মাসিক লক্ষ্য নির্ধারণ: ৳${data.monthlyTarget}`, undefined, "info", req.agniIpMasked);
    saveData(data);
    res.json({
      success: true,
      monthlyTarget: data.monthlyTarget,
      targetPurpose: data.targetPurpose,
    });
  });

  // Never leak plaintext admin passcode!
  app.get("/api/settings/admin-passcode", requireSuperAdmin, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const meta = agni.getStateMeta();
    res.json({
      configured: Boolean(data.adminPasscodeHash),
      isDefault: meta.adminPasscodeIsDefault,
      updatedAt: meta.adminPasscodeUpdatedAt || null,
      masked: "•••••••• (অগ্নি হ্যাশ সুরক্ষিত)",
    });
  });

  app.post("/api/settings/admin-passcode", sensitiveRateLimit, requireSuperAdmin, (req: AuthedRequest, res) => {
    const { newPasscode } = req.body ?? {};
    const trimmed = newPasscode ? sanitizePlainText(newPasscode, 64) : "";
    const check = validateAdminPassword(trimmed);
    if (!check.ok) {
      res.status(400).json({ error: check.error });
      return;
    }
    const data = req.clubData!;
    const user = req.authUser!;
    data.adminPasscodeHash = hashPassword(trimmed.toUpperCase());
    delete data.adminPasscode;
    agni.setAdminPasscodeMeta(false);
    logAction(
      data,
      "UPDATE_ADMIN_PASSCODE",
      user.id,
      user.name,
      "অ্যাডমিন রেজিস্ট্রেশন পাসকোড পরিবর্তন ও অগ্নি scrypt হ্যাশে সংরক্ষণ করা হয়েছে।",
      undefined,
      "warn",
      req.agniIpMasked
    );
    saveData(data);
    res.json({
      success: true,
      configured: true,
      isDefault: false,
      masked: "•••••••• (অগ্নি হ্যাশ সুরক্ষিত)",
    });
  });

  // ---------------- Announcements ----------------
  app.get("/api/announcements", requireAuth, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const enriched = (data.announcements || []).map((a) => {
      const author = a.authorId ? data.members.find((m) => m.id === a.authorId) : undefined;
      return {
        ...a,
        postedAt: (a as Announcement & { postedAt?: string }).postedAt || a.createdAt,
        postedBy: (a as Announcement & { postedBy?: string }).postedBy || author?.name || a.authorId || "সংঘ প্রশাসন",
      };
    });
    res.json(enriched);
  });

  app.post("/api/announcements/add", requireAdmin, (req: AuthedRequest, res) => {
    const { title, content, category = "general" } = req.body ?? {};
    const cleanTitle = sanitizePlainText(title, 200);
    const cleanContent = sanitizePlainText(content, 5000);
    if (!cleanTitle || !cleanContent) {
      res.status(400).json({ error: "Title and content are required." });
      return;
    }
    const data = req.clubData!;
    const user = req.authUser!;
    const nowIso = new Date().toISOString();
    const newAnnouncement: Announcement & { postedAt?: string; postedBy?: string } = {
      id: `ANN-${Date.now()}`,
      title: cleanTitle,
      content: cleanContent,
      category: sanitizePlainText(category, 40).toLowerCase() || "general",
      authorId: user.id,
      createdAt: nowIso,
      postedAt: nowIso,
      postedBy: user.name,
    };
    data.announcements.unshift(newAnnouncement);
    for (const m of data.members.filter((mm) => mm.status === "active" && mm.id !== user.id)) {
      addNotification(data, {
        userId: m.id,
        type: "info",
        title: "📢 নতুন নোটিশ প্রকাশিত হয়েছে",
        message: cleanTitle,
      });
    }
    logAction(data, "ADD_ANNOUNCEMENT", user.id, user.name, `নতুন নোটিশ প্রকাশ: ${newAnnouncement.title}`, newAnnouncement.id, "info", req.agniIpMasked);
    saveData(data);
    res.json({ success: true, announcement: newAnnouncement });
  });

  app.delete("/api/announcements/:id", requireAdmin, (req: AuthedRequest, res) => {
    const id = sanitizePlainText(req.params.id, 64);
    const data = req.clubData!;
    const user = req.authUser!;
    const idx = (data.announcements || []).findIndex((a) => a.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Announcement not found." });
      return;
    }
    const removed = data.announcements.splice(idx, 1)[0];
    logAction(data, "DELETE_ANNOUNCEMENT", user.id, user.name, `নোটিশ মুছে ফেলা হয়েছে: ${removed.title}`, id, "warn", req.agniIpMasked);
    saveData(data);
    res.json({ success: true });
  });

  // ---------------- Notifications ----------------
  app.get("/api/notifications", requireAuth, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const user = req.authUser!;
    const mine = (data.notifications || [])
      .filter((n) => n.userId === user.id)
      .slice(0, 60);
    const unreadCount = mine.filter((n) => !n.read).length;
    res.json({ notifications: mine, unreadCount });
  });

  app.post("/api/notifications/read", requireAuth, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const user = req.authUser!;
    const { id, all } = req.body ?? {};
    let changed = false;
    if (!Array.isArray(data.notifications)) data.notifications = [];
    for (const n of data.notifications) {
      if (n.userId !== user.id || n.read) continue;
      if (all === true || (id && n.id === id)) {
        n.read = true;
        changed = true;
      }
    }
    if (changed) saveData(data);
    const unreadCount = data.notifications.filter((n) => n.userId === user.id && !n.read).length;
    res.json({ success: true, unreadCount });
  });

  app.post("/api/notifications/clear", requireAuth, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const user = req.authUser!;
    const { id, all, readOnly } = req.body ?? {};
    if (!Array.isArray(data.notifications)) data.notifications = [];
    const targetId = typeof id === "string" ? sanitizePlainText(id, 64) : "";
    const before = data.notifications.length;
    if (all === true) {
      data.notifications = data.notifications.filter((n) => n.userId !== user.id);
    } else if (readOnly === true) {
      data.notifications = data.notifications.filter((n) => !(n.userId === user.id && n.read));
    } else if (targetId) {
      data.notifications = data.notifications.filter((n) => !(n.userId === user.id && n.id === targetId));
    } else {
      res.status(400).json({ error: "মুছে ফেলার জন্য সঠিক অপশন নির্বাচন করুন।" });
      return;
    }
    const removedCount = before - data.notifications.length;
    if (removedCount > 0) saveData(data, false);
    const unreadCount = data.notifications.filter((n) => n.userId === user.id && !n.read).length;
    res.json({ success: true, removedCount, unreadCount });
  });

  // ---------------- Payments ----------------
  app.get("/api/payments", requireAuth, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const requester = req.authUser!;
    const canInspectProof = isPaymentVerifier(requester) || isAdminRole(requester.role);
    const list = (data.payments || []).map((p) => {
      if (canInspectProof || p.memberId === requester.id) return p;
      const { proofImage: _img, proofName: _pn, senderPhone: _sp, receiptNo: _rn, ...safePay } = p;
      return safePay;
    });
    res.json(list);
  });

  app.get("/api/payments/:id/receipt", requireAuth, (req: AuthedRequest, res) => {
    const id = sanitizePlainText(req.params.id, 64);
    const data = req.clubData!;
    const requester = req.authUser!;
    const payment = (data.payments || []).find((p) => p.id === id);
    if (!payment) {
      res.status(404).json({ error: "রসিদ পাওয়া যায়নি।" });
      return;
    }
    const isOwner = payment.memberId === requester.id;
    const isPrivileged = isPaymentVerifier(requester) || isAdminRole(requester.role);
    if (!isOwner && !isPrivileged) {
      res.status(403).json({ error: "অগ্নি সুরক্ষা: অন্যের রসিদ দেখার অনুমতি নেই।" });
      return;
    }
    if (payment.status === "pending" || payment.status === "rejected") {
      res.status(403).json({
        error: "পেমেন্টটি ৫ সদস্যের বিশেষ পরিষদ কর্তৃক গৃহীত হওয়ার পরই কেবল অফিশিয়াল রসিদ/মেমো পাওয়া যাবে।",
      });
      return;
    }
    const member = data.members.find((m) => m.id === payment.memberId);
    const { proofImage: _p, ...paymentSummary } = payment;
    res.json({
      payment: paymentSummary,
      member: member
        ? {
            id: member.id,
            name: member.name,
            phone: member.phone,
            committeePosition: member.committeePosition || member.customDesignation || "",
          }
        : { id: payment.memberId, name: payment.memberName || payment.memberId, phone: "" },
    });
  });

  app.post("/api/payments/add", requireAuth, (req: AuthedRequest, res) => {
    const {
      memberId,
      year,
      month,
      amount,
      receiptNo,
      paymentMethod,
      senderPhone,
      paymentDate,
      proofImage,
      proofName,
      memoNote,
      paymentType,
      entrySource,
    } = req.body ?? {};

    const numAmount = isValidAmount(amount);
    if (!memberId || numAmount === null) {
      res.status(400).json({ error: "সঠিক সদস্য ও টাকার পরিমাণ (০ এর বেশি) দিন।" });
      return;
    }

    const data = req.clubData!;
    const requester = req.authUser!;
    const isAdminUser = isAdminRole(requester.role) || isPaymentVerifier(requester);
    const isSelfBkash = String(paymentMethod || "").toLowerCase() === "bkash" && entrySource !== "admin_ledger";

    if (!isSelfBkash && !isAdminUser) {
      res.status(403).json({ error: "শুধুমাত্র অ্যাডমিন বা বিশেষ পরিষদ সরাসরি নগদ চাঁদা এন্ট্রি করতে পারবেন।" });
      return;
    }

    // Non-admin can only submit bKash payment for their own account
    const targetId = isAdminUser ? sanitizePlainText(memberId, 40) : requester.id;
    const member = data.members.find((m) => m.id === targetId);
    if (!member) {
      res.status(404).json({ error: "Member not found." });
      return;
    }

    const rawReceipt = receiptNo ? sanitizePlainText(receiptNo, 32).toUpperCase() : "";
    let validPayDate = isValidIsoDate(paymentDate);
    let proofParsed: { dataUrl: string; mime: string } | undefined = undefined;

    if (proofImage) {
      proofParsed = sanitizeProofDataUrl(proofImage, 5 * 1024 * 1024);
      if (!proofParsed) {
        res.status(400).json({
          error: "অগ্নি সুরক্ষা: অবৈধ প্রমাণ ফাইল! শুধুমাত্র ছবি (JPG/PNG/WEBP/GIF) অথবা আসল PDF ফাইল (সর্বোচ্চ ৫MB) দিন।",
        });
        return;
      }
    }

    if (isSelfBkash) {
      if (!senderPhone || sanitizePlainText(senderPhone, 24).length < 10) {
        res.status(400).json({ error: "সঠিক বিকাশ প্রেরকের মোবাইল নম্বর দিন।" });
        return;
      }
      if (!/^[A-Z0-9]{6,25}$/.test(rawReceipt)) {
        res.status(400).json({
          error: "বিকাশ ট্রানজেকশন আইডি (TxnID) অবশ্যই ৬ থেকে ২৫ অক্ষরের ইংরেজি বর্ণ ও সংখ্যা হতে হবে (ফাঁকা বা চিহ্ন ছাড়া)।",
        });
        return;
      }
      if (!validPayDate) {
        res.status(400).json({ error: "টাকা দেওয়ার সঠিক তারিখ নির্বাচন করুন।" });
        return;
      }
      if (!proofParsed) {
        res.status(400).json({
          error: "টাকা পাঠানোর প্রমাণ হিসেবে স্ক্রিনশট ছবি অথবা PDF ফাইল সংযুক্ত করা বাধ্যতামূলক।",
        });
        return;
      }
    } else if (!validPayDate) {
      validPayDate = new Date().toISOString().slice(0, 10);
    }

    if (rawReceipt) {
      const dup = (data.payments || []).find(
        (p) =>
          p.status !== "rejected" &&
          String(p.receiptNo || "").trim().toUpperCase() === rawReceipt
      );
      if (dup) {
        res.status(400).json({
          error: `এই ট্রানজেকশন আইডি (${rawReceipt}) ইতিমধ্যেই ${dup.memberName || dup.memberId}-এর নামে ব্যবহার করা হয়েছে! একই TxnID দ্বিতীয়বার গ্রহণযোগ্য নয়।`,
        });
        return;
      }
    }

    const parsedYear = Number(year);
    const validYear = Number.isInteger(parsedYear) && parsedYear >= 2000 && parsedYear <= 2100 ? parsedYear : new Date().getFullYear();

    const nowIso = new Date().toISOString();
    const finalStatus: "approved" | "pending" = isSelfBkash ? "pending" : "approved";
    const allowedPayTypes = new Set(["monthly_fee", "festival_donation", "voluntary", "welfare"]);
    const safePayType = allowedPayTypes.has(String(paymentType)) ? paymentType : "monthly_fee";
    const safeProofName = proofParsed && proofName ? sanitizePlainText(proofName, 80) : undefined;
    const safeMemoNote = memoNote ? sanitizePlainText(memoNote, 300) : undefined;

    const newPayment: Payment = {
      id: `PAY-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      memberId: member.id,
      memberName: member.name,
      year: validYear,
      month: sanitizePlainText(month || "January", 20),
      amount: numAmount,
      receiptNo: rawReceipt || `REC-${Math.floor(1000 + Math.random() * 9000)}`,
      paymentMethod: sanitizePlainText(paymentMethod || "Admin Entry", 40),
      senderPhone: senderPhone ? sanitizePlainText(senderPhone, 24) : undefined,
      paymentDate: validPayDate,
      proofImage: proofParsed?.dataUrl,
      proofMime: proofParsed?.mime,
      proofName: safeProofName,
      memoNote: safeMemoNote,
      paymentType: safePayType,
      status: finalStatus,
      entrySource: isSelfBkash ? "bkash_portal" : "admin_ledger",
      approvedBy: finalStatus === "approved" ? requester.name : undefined,
      approvedById: finalStatus === "approved" ? requester.id : undefined,
      approvedByRole: finalStatus === "approved" ? (requester.committeePosition || requester.role) : undefined,
      verifiedAt: finalStatus === "approved" ? nowIso : undefined,
      paidAt: validPayDate ? `${validPayDate}T12:00:00.000Z` : nowIso,
      recordedBy: isSelfBkash ? `${member.name} (bKash Self)` : requester.name,
      revision: 1,
      createdAt: nowIso,
    };

    if (!Array.isArray(data.payments)) data.payments = [];
    data.payments.push(newPayment);

    if (finalStatus === "pending") {
      // Notify all active 5-member Special Council members + Super Admin
      const verifiers = data.members.filter((m) => isPaymentVerifier(m));
      for (const vf of verifiers) {
        addNotification(data, {
          userId: vf.id,
          type: "payment_pending",
          title: "নতুন বিকাশ পেমেন্ট যাচাইয়ের অপেক্ষায়",
          message: `${member.name} (${member.id}) ৳${numAmount} (${newPayment.month} ${newPayment.year}, TxnID: ${newPayment.receiptNo}) প্রমাণসহ জমা দিয়েছেন। অনুগ্রহ করে যাচাই করুন।`,
          paymentId: newPayment.id,
        });
      }
    } else {
      addNotification(data, {
        userId: member.id,
        type: "payment_approved",
        title: "চাঁদা গ্রহণ সম্পন্ন ও রসিদ প্রস্তুত",
        message: `আপনার ৳${numAmount} (${newPayment.month} ${newPayment.year}) চাঁদা গৃহীত হয়েছে। আপনার রসিদ/মেমো এখন ডাউনলোডের জন্য প্রস্তুত।`,
        paymentId: newPayment.id,
      });
    }

    logAction(
      data,
      finalStatus === "pending" ? "SUBMIT_BKASH_PAYMENT" : "ADD_PAYMENT",
      requester.id,
      requester.name,
      finalStatus === "pending"
        ? `${member.name} বিকাশে ৳${numAmount} (${newPayment.month} ${newPayment.year}, তারিখ: ${newPayment.paymentDate}) যাচাইয়ের জন্য জমা দিয়েছেন (TxnID: ${newPayment.receiptNo})`
        : `${member.name} (${newPayment.month} ${newPayment.year}) এর চাঁদা ৳${numAmount} জমা হয়েছে`,
      newPayment.id,
      "info",
      req.agniIpMasked
    );
    saveData(data);
    res.json({ success: true, payment: newPayment });
  });

  app.post("/api/payments/verify", requirePaymentVerifier, (req: AuthedRequest, res) => {
    const { paymentId, action, rejectedReason, memoNote } = req.body ?? {};
    if (!paymentId || (action !== "approve" && action !== "reject")) {
      res.status(400).json({ error: "paymentId and valid action (approve/reject) are required." });
      return;
    }
    const data = req.clubData!;
    const requester = req.authUser!;
    const payment = (data.payments || []).find((p) => p.id === paymentId);
    if (!payment) {
      res.status(404).json({ error: "Payment record not found." });
      return;
    }
    const nowIso = new Date().toISOString();
    if (action === "approve") {
      const txn = String(payment.receiptNo || "").trim().toUpperCase();
      if (txn) {
        const dup = (data.payments || []).find(
          (p) =>
            p.id !== payment.id &&
            isApprovedPayment(p) &&
            String(p.receiptNo || "").trim().toUpperCase() === txn
        );
        if (dup) {
          res.status(400).json({ error: `এই TxnID (${txn}) ইতিমধ্যে অনুমোদিত পেমেন্টে রয়েছে!` });
          return;
        }
      }
      payment.status = "approved";
      payment.approvedBy = requester.name;
      payment.approvedById = requester.id;
      payment.approvedByRole = requester.committeePosition || (requester.role === "super_admin" ? "প্রধান পরিচালক" : "বিশেষ পরিষদ সদস্য");
      payment.verifiedAt = nowIso;
      if (memoNote !== undefined && String(memoNote).trim()) {
        payment.memoNote = sanitizePlainText(memoNote, 300);
      }
      delete payment.rejectedReason;

      addNotification(data, {
        userId: payment.memberId,
        type: "payment_approved",
        title: "🎉 আপনার চাঁদা গৃহীত হয়েছে — রসিদ প্রস্তুত!",
        message: `আপনার ৳${payment.amount} (${payment.month} ${payment.year}, TxnID: ${payment.receiptNo || "-"}) পেমেন্ট ${requester.name} কর্তৃক যাচাই ও গ্রহণ করা হয়েছে। এখন আপনার অফিসিয়াল রসিদ/মেমো দেখুন ও ডাউনলোড করুন।`,
        paymentId: payment.id,
      });

      const isSelfApprove = payment.memberId === requester.id;
      logAction(
        data,
        isSelfApprove ? "SELF_APPROVE_PAYMENT" : "VERIFY_PAYMENT",
        requester.id,
        requester.name,
        `${isSelfApprove ? "[স্ব-অনুমোদন সতর্কতা] " : ""}বিকাশ পেমেন্ট অনুমোদিত: ${payment.memberName || payment.memberId} ৳${payment.amount} (TxnID: ${payment.receiptNo || "-"})`,
        payment.id,
        isSelfApprove ? "warn" : "info",
        req.agniIpMasked
      );
    } else {
      payment.status = "rejected";
      payment.approvedBy = requester.name;
      payment.approvedById = requester.id;
      payment.approvedByRole = requester.committeePosition || (requester.role === "super_admin" ? "প্রধান পরিচালক" : "বিশেষ পরিষদ সদস্য");
      payment.verifiedAt = nowIso;
      payment.rejectedReason = rejectedReason
        ? sanitizePlainText(rejectedReason, 240)
        : "বিকাশ SMS বা প্রমাণপত্রের সাথে তথ্য মেলেনি";

      addNotification(data, {
        userId: payment.memberId,
        type: "payment_rejected",
        title: "❌ পেমেন্টটি যাচাইয়ে বাতিল হয়েছে",
        message: `আপনার ৳${payment.amount} (${payment.month} ${payment.year}, TxnID: ${payment.receiptNo || "-"}) পেমেন্টটি গ্রহণ করা হয়নি। কারণ: ${payment.rejectedReason}`,
        paymentId: payment.id,
      });

      logAction(
        data,
        "REJECT_PAYMENT",
        requester.id,
        requester.name,
        `বিকাশ পেমেন্ট বাতিল: ${payment.memberName || payment.memberId} ৳${payment.amount} (${payment.rejectedReason})`,
        payment.id,
        "warn",
        req.agniIpMasked
      );
    }
    saveData(data);
    res.json({ success: true, payment });
  });

  app.post("/api/payments/update", requirePaymentVerifier, (req: AuthedRequest, res) => {
    const {
      paymentId,
      amount,
      paymentDate,
      month,
      year,
      paymentType,
      receiptNo,
      senderPhone,
      paymentMethod,
      memoNote,
      proofImage,
      proofName,
      notifyMember,
    } = req.body ?? {};

    if (!paymentId) {
      res.status(400).json({ error: "paymentId আবশ্যক।" });
      return;
    }
    const data = req.clubData!;
    const requester = req.authUser!;
    const payment = (data.payments || []).find((p) => p.id === paymentId);
    if (!payment) {
      res.status(404).json({ error: "পেমেন্ট রেকর্ড পাওয়া যায়নি।" });
      return;
    }

    const changes: string[] = [];

    if (amount !== undefined) {
      const validAmt = isValidAmount(amount);
      if (validAmt === null) {
        res.status(400).json({ error: "টাকার পরিমাণ সঠিক হতে হবে (০ এর বেশি)।" });
        return;
      }
      if (validAmt !== payment.amount) {
        changes.push(`টাকা: ৳${payment.amount}→৳${validAmt}`);
        payment.amount = validAmt;
      }
    }

    if (paymentDate !== undefined && String(paymentDate).trim()) {
      const validDate = isValidIsoDate(paymentDate);
      if (!validDate) {
        res.status(400).json({ error: "টাকা দেওয়ার সঠিক তারিখ দিন (YYYY-MM-DD)।" });
        return;
      }
      if (validDate !== payment.paymentDate) {
        changes.push(`তারিখ: ${payment.paymentDate || "-"}→${validDate}`);
        payment.paymentDate = validDate;
        payment.paidAt = `${validDate}T12:00:00.000Z`;
      }
    }

    if (month !== undefined && String(month).trim()) {
      const nextMonth = sanitizePlainText(month, 20);
      if (nextMonth !== payment.month) {
        changes.push(`মাস: ${payment.month}→${nextMonth}`);
        payment.month = nextMonth;
      }
    }

    if (year !== undefined) {
      const py = Number(year);
      if (!Number.isInteger(py) || py < 2000 || py > 2100) {
        res.status(400).json({ error: "সঠিক বছর নির্বাচন করুন।" });
        return;
      }
      if (py !== payment.year) {
        changes.push(`বছর: ${payment.year}→${py}`);
        payment.year = py;
      }
    }

    if (paymentType !== undefined) {
      const allowedPayTypes = new Set(["monthly_fee", "festival_donation", "voluntary", "welfare"]);
      if (allowedPayTypes.has(String(paymentType)) && paymentType !== payment.paymentType) {
        changes.push(`ধরন: ${payment.paymentType || "monthly_fee"}→${paymentType}`);
        payment.paymentType = paymentType;
      }
    }

    if (receiptNo !== undefined && String(receiptNo).trim()) {
      const nextReceipt = sanitizePlainText(receiptNo, 32).toUpperCase().replace(/\s+/g, "");
      if (nextReceipt.length < 4 || nextReceipt.length > 32) {
        res.status(400).json({ error: "রসিদ/TxnID কমপক্ষে ৪ অক্ষরের হতে হবে।" });
        return;
      }
      if (nextReceipt !== String(payment.receiptNo || "").toUpperCase()) {
        const dup = (data.payments || []).find(
          (p) =>
            p.id !== payment.id &&
            p.status !== "rejected" &&
            String(p.receiptNo || "").trim().toUpperCase() === nextReceipt
        );
        if (dup) {
          res.status(400).json({ error: `এই TxnID/রসিদ নং (${nextReceipt}) ইতিমধ্যেই ব্যবহৃত হয়েছে!` });
          return;
        }
        changes.push(`TxnID/রসিদ: ${payment.receiptNo || "-"}→${nextReceipt}`);
        payment.receiptNo = nextReceipt;
      }
    }

    if (senderPhone !== undefined) {
      const sp = sanitizePlainText(senderPhone, 24);
      if (sp !== (payment.senderPhone || "")) {
        payment.senderPhone = sp || undefined;
        changes.push("প্রেরক নম্বর আপডেট");
      }
    }

    if (paymentMethod !== undefined && String(paymentMethod).trim()) {
      const pm = sanitizePlainText(paymentMethod, 40);
      if (pm !== payment.paymentMethod) {
        payment.paymentMethod = pm;
        changes.push(`মাধ্যম: ${pm}`);
      }
    }

    if (memoNote !== undefined) {
      const mn = sanitizePlainText(memoNote, 300);
      if (mn !== (payment.memoNote || "")) {
        payment.memoNote = mn || undefined;
        changes.push("মেমো নোট আপডেট");
      }
    }

    if (proofImage) {
      const proofParsed = sanitizeProofDataUrl(proofImage, 5 * 1024 * 1024);
      if (!proofParsed) {
        res.status(400).json({
          error: "অগ্নি সুরক্ষা: অবৈধ প্রমাণ ফাইল! শুধুমাত্র ছবি বা আসল PDF (সর্বোচ্চ ৫MB) দিন।",
        });
        return;
      }
      payment.proofImage = proofParsed.dataUrl;
      payment.proofMime = proofParsed.mime;
      payment.proofName = proofName ? sanitizePlainText(proofName, 80) : undefined;
      changes.push("প্রমাণ ফাইল আপডেট");
    }

    payment.revision = (Number(payment.revision) || 1) + 1;
    payment.updatedBy = requester.name;
    payment.updatedById = requester.id;
    payment.updatedAt = new Date().toISOString();

    if (notifyMember !== false && isApprovedPayment(payment)) {
      addNotification(data, {
        userId: payment.memberId,
        type: "payment_updated",
        title: "✏️ আপনার পেমেন্ট রসিদ / মেমো সংশোধন করা হয়েছে",
        message: `${payment.memberName || payment.memberId}-এর ৳${payment.amount} (${payment.month} ${payment.year}) রসিদটি ${requester.name} কর্তৃক হালনাগাদ করা হয়েছে (সংস্করণ #${payment.revision})।`,
        paymentId: payment.id,
      });
    }

    logAction(
      data,
      "EDIT_PAYMENT_RECEIPT",
      requester.id,
      requester.name,
      `রসিদ/মেমো সম্পাদনা (${payment.memberName || payment.memberId}, v${payment.revision}): ${changes.join(", ") || "নোট/তথ্য পুনঃসংরক্ষণ"}`,
      payment.id,
      "warn",
      req.agniIpMasked
    );
    saveData(data);
    res.json({ success: true, payment });
  });

  app.delete("/api/payments/:id", requirePaymentVerifier, (req: AuthedRequest, res) => {
    const id = sanitizePlainText(req.params.id, 64);
    const data = req.clubData!;
    const requester = req.authUser!;
    const idx = (data.payments || []).findIndex((p) => p.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Payment record not found." });
      return;
    }
    const removed = data.payments.splice(idx, 1)[0];
    logAction(
      data,
      "DELETE_PAYMENT",
      requester.id,
      requester.name,
      `চাঁদা এন্ট্রি বাতিল করা হয়েছে: ${removed.memberName || removed.memberId} (৳${removed.amount})`,
      id,
      "warn",
      req.agniIpMasked
    );
    saveData(data);
    res.json({ success: true });
  });

  // ---------------- Members ----------------
  app.get("/api/members", requireAuth, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const viewer = req.authUser!;
    res.json(data.members.map((m) => sanitizeMember(m, viewer)));
  });

  app.post("/api/members/admin-reset-pin", sensitiveRateLimit, requireAdmin, (req: AuthedRequest, res) => {
    const { targetMemberId, newPin, newPassword } = req.body ?? {};
    const passVal = String(newPassword || newPin || "").trim();
    if (!targetMemberId || !passVal) {
      res.status(400).json({ error: "সদস্য ও নতুন পাসওয়ার্ড দিন।" });
      return;
    }
    const data = req.clubData!;
    const requester = req.authUser!;
    const member = data.members.find((m) => m.id === targetMemberId);
    if (!member) {
      res.status(404).json({ error: "Member not found." });
      return;
    }
    if (member.role === "super_admin" && requester.role !== "super_admin") {
      agni.recordThreat(
        "SUPER_ADMIN_RESET_BLOCKED",
        "critical",
        req.agniIpMasked || "unknown",
        req.path,
        `${requester.id} একজন সুপার অ্যাডমিনের পাসওয়ার্ড পরিবর্তনের চেষ্টা করেছেন`
      );
      res.status(403).json({ error: "অগ্নি সুরক্ষা: সুপার অ্যাডমিনের পাসওয়ার্ড পরিবর্তন করার অনুমতি আপনার নেই।" });
      return;
    }
    const pwCheck = isAdminRole(member.role) ? validateAdminPassword(passVal) : validateMemberPassword(passVal);
    if (!pwCheck.ok) {
      res.status(400).json({ error: pwCheck.error });
      return;
    }
    member.pin = hashPassword(passVal);
    if (member.id === "SANS-001") {
      agni.setFounderPasswordMeta(verifyPassword("1234", member.pin));
    }
    agni.revokeUserSessions(member.id);
    logAction(
      data,
      "ADMIN_RESET_PIN",
      requester.id,
      requester.name,
      `${member.name} (${member.id}) এর লগইন পাসওয়ার্ড অ্যাডমিন কর্তৃক পরিবর্তন ও পূর্ববর্তী সেশন বাতিল করা হয়েছে`,
      member.id,
      "warn",
      req.agniIpMasked
    );
    saveData(data);
    res.json({ success: true, member: sanitizeMember(member, requester) });
  });

  app.delete("/api/members/:id", sensitiveRateLimit, requireAdmin, (req: AuthedRequest, res) => {
    const id = sanitizePlainText(req.params.id, 64);
    const data = req.clubData!;
    const requester = req.authUser!;
    if (id === requester.id || id === "SANS-001") {
      res.status(400).json({ error: "নিজের অ্যাকাউন্ট বা প্রধান সুপার অ্যাডমিন অ্যাকাউন্ট মুছে ফেলা যাবে না।" });
      return;
    }
    const idx = data.members.findIndex((m) => m.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Member not found." });
      return;
    }
    const target = data.members[idx];
    if (target.role === "super_admin" && requester.role !== "super_admin") {
      res.status(403).json({ error: "অগ্নি সুরক্ষা: শুধুমাত্র সুপার অ্যাডমিন অন্য সুপার অ্যাডমিনকে বাতিল করতে পারবেন।" });
      return;
    }
    const removed = data.members.splice(idx, 1)[0];
    agni.revokeUserSessions(removed.id);
    logAction(
      data,
      "DELETE_MEMBER",
      requester.id,
      requester.name,
      `সদস্য মুছে ফেলা হয়েছে: ${removed.name} (${removed.id})`,
      id,
      "critical",
      req.agniIpMasked
    );
    saveData(data);
    res.json({ success: true });
  });

  app.post("/api/members/add", requireAdmin, (req: AuthedRequest, res) => {
    const {
      name,
      phone,
      pin,
      password,
      role = "member",
      fatherName,
      whatsapp,
      occupation,
      nidBirthCert,
    } = req.body ?? {};

    const rawPass = String(password || pin || "").trim();
    const cleanName = sanitizePlainText(name, 100);
    if (!cleanName || !phone || !rawPass) {
      res.status(400).json({ error: "Name, phone, and password are required." });
      return;
    }

    const data = req.clubData!;
    const requester = req.authUser!;
    const normalizedPhone = canonicalPhone(String(phone)) || sanitizePlainText(phone, 24);
    if (data.members.some((m) => canonicalPhone(m.phone) === normalizedPhone)) {
      res.status(400).json({ error: "A member with this phone already exists." });
      return;
    }

    let safeRole: "super_admin" | "admin" | "member" = "member";
    if (role === "super_admin" && requester.role === "super_admin") {
      safeRole = "super_admin";
    } else if (role === "admin" && requester.role === "super_admin") {
      safeRole = "admin";
    }
    const pwCheck = isAdminRole(safeRole) ? validateAdminPassword(rawPass) : validateMemberPassword(rawPass);
    if (!pwCheck.ok) {
      res.status(400).json({ error: pwCheck.error });
      return;
    }

    const maxNum = data.members.reduce((max, m) => {
      const match = /^SANS-(\d+)$/.exec(m.id || "");
      return match ? Math.max(max, Number(match[1])) : max;
    }, data.members.length);
    const nextNum = maxNum + 1;
    const newMember: Member = {
      id: `SANS-${String(nextNum).padStart(3, "0")}`,
      username: generateUsername(cleanName, normalizedPhone, data.members),
      name: cleanName,
      phone: normalizedPhone,
      pin: hashPassword(rawPass),
      role: safeRole,
      status: "active",
      fatherName: fatherName ? sanitizePlainText(fatherName, 100) : undefined,
      whatsapp: whatsapp ? sanitizePlainText(whatsapp, 24) : normalizedPhone,
      occupation: occupation ? sanitizePlainText(occupation, 80) : undefined,
      nidBirthCert: nidBirthCert ? sanitizePlainText(nidBirthCert, 40) : undefined,
      createdAt: new Date().toISOString(),
    };

    data.members.push(newMember);
    logAction(data, "ADD_MEMBER", requester.id, requester.name, `নতুন সদস্য যুক্ত: ${newMember.name}`, newMember.id, "info", req.agniIpMasked);
    saveData(data);
    res.json({ success: true, member: sanitizeMember(newMember, requester) });
  });

  app.post("/api/members/update", requireAuth, (req: AuthedRequest, res) => {
    const {
      targetMemberId,
      status,
      role,
      customDesignation,
      cardType,
      name,
      fatherName,
      motherName,
      dateOfBirth,
      bloodGroup,
      gender,
      education,
      email,
      emergencyContact,
      phone,
      whatsapp,
      occupation,
      nidBirthCert,
      district,
      permanentAddress,
      avatarUrl,
    } = req.body ?? {};
    const requester = req.authUser!;
    const targetId = sanitizePlainText(targetMemberId || requester.id, 40);
    const isSelfUpdate = targetId === requester.id;
    const isAdminUser = isAdminRole(requester.role);

    if (!isSelfUpdate && !isAdminUser) {
      agni.recordThreat(
        "IDOR_BLOCKED",
        "critical",
        req.agniIpMasked || "unknown",
        req.path,
        `${requester.id} অন্য সদস্যের (${targetId}) প্রোফাইল পরিবর্তনের চেষ্টা করেছেন`
      );
      res.status(403).json({ error: "অগ্নি সুরক্ষা: অন্য সদস্যের তথ্য পরিবর্তন করার অনুমতি আপনার নেই।" });
      return;
    }

    const data = req.clubData!;
    const member = data.members.find((m) => m.id === targetId);
    if (!member) {
      res.status(404).json({ error: "Member not found." });
      return;
    }

    // Strict self-role/designation/status protection
    const requestedDesig = typeof customDesignation === "string" ? sanitizePlainText(customDesignation, 80) : "";
    const requestedCard = typeof cardType === "string" ? sanitizePlainText(cardType, 20) : "";
    if (
      isSelfUpdate &&
      ((requestedDesig && requestedDesig !== (member.customDesignation || "")) ||
        (requestedCard && requestedCard !== (member.cardType || "normal")))
    ) {
      res.status(403).json({
        error:
          "পদ বা কার্ড পরিবর্তন অপশন বন্ধ করা হয়েছে। পদ পরিবর্তন করতে চাইলে সেটিংস থেকে অ্যাকাউন্ট ডিলিট করে নতুন করে রেজিস্ট্রেশন করুন।",
      });
      return;
    }

    if (typeof role === "string" && role !== member.role) {
      if (requester.role !== "super_admin") {
        agni.recordThreat(
          "ROLE_ESCALATION_BLOCKED",
          "critical",
          req.agniIpMasked || "unknown",
          req.path,
          `${requester.id} অননুমোদিত রোল পরিবর্তনের চেষ্টা করেছেন (${targetId} -> ${role})`
        );
        res.status(403).json({ error: "অগ্নি সুরক্ষা: শুধুমাত্র সুপার অ্যাডমিন সদস্যদের রোল পরিবর্তন করতে পারবেন।" });
        return;
      }
      if (member.id === "SANS-001" && role !== "super_admin") {
        res.status(400).json({ error: "প্রধান প্রতিষ্ঠাতা অ্যাকাউন্টের রোল কমানো যাবে না।" });
        return;
      }
      if (role === "super_admin" || role === "admin" || role === "member") {
        member.role = role;
        agni.revokeUserSessions(member.id);
        logAction(data, "ROLE_CHANGE", requester.id, requester.name, `${member.name} এর রোল '${role}' নির্ধারণ করা হয়েছে`, member.id, "warn", req.agniIpMasked);
      }
    }

    if (typeof status === "string" && status !== member.status) {
      if (!isAdminUser) {
        res.status(403).json({ error: "অগ্নি সুরক্ষা: নিজের অ্যাকাউন্টের স্ট্যাটাস পরিবর্তন করা যাবে না।" });
        return;
      }
      if (status === "active" || status === "pending" || status === "inactive") {
        if (member.id === "SANS-001" && status !== "active") {
          res.status(400).json({ error: "প্রধান প্রতিষ্ঠাতা অ্যাকাউন্ট নিষ্ক্রিয় করা যাবে না।" });
          return;
        }
        member.status = status;
        if (status === "inactive") agni.revokeUserSessions(member.id);
      }
    }

    let profileEdited = false;
    if (typeof phone === "string" && phone.trim()) {
      const normalizedPhone = canonicalPhone(phone) || sanitizePlainText(phone, 24);
      if (
        normalizedPhone !== canonicalPhone(member.phone) &&
        data.members.some((m) => m.id !== targetId && canonicalPhone(m.phone) === normalizedPhone)
      ) {
        res.status(400).json({
          error: "এই মোবাইল নম্বর দিয়ে ইতিমধ্যে অন্য একটি অ্যাকাউন্ট নিবন্ধিত আছে।",
        });
        return;
      }
      if (member.phone !== normalizedPhone) {
        member.phone = normalizedPhone;
        profileEdited = true;
      }
    }

    const textFields: Array<[keyof Member, unknown, number]> = [
      ["name", name, 100],
      ["fatherName", fatherName, 100],
      ["motherName", motherName, 100],
      ["dateOfBirth", dateOfBirth, 30],
      ["bloodGroup", bloodGroup, 10],
      ["gender", gender, 20],
      ["education", education, 120],
      ["email", email, 120],
      ["emergencyContact", emergencyContact, 30],
      ["whatsapp", whatsapp, 24],
      ["occupation", occupation, 80],
      ["nidBirthCert", nidBirthCert, 40],
      ["district", district, 80],
      ["permanentAddress", permanentAddress, 300],
    ];
    for (const [key, val, maxLen] of textFields) {
      if (typeof val === "string") {
        const cleaned = sanitizePlainText(val, maxLen);
        if (key === "name" && !cleaned) continue;
        if (cleaned !== String(member[key] || "")) {
          (member as unknown as Record<string, unknown>)[key] = cleaned || undefined;
          profileEdited = true;
        }
      }
    }

    if (typeof avatarUrl === "string" && avatarUrl.trim()) {
      const safeAvatar = sanitizeImageDataUrl(avatarUrl, 3 * 1024 * 1024);
      if (safeAvatar && safeAvatar !== member.avatarUrl) {
        member.avatarUrl = safeAvatar;
        profileEdited = true;
      }
    }

    if (profileEdited) {
      logAction(
        data,
        "EDIT_REGISTRATION",
        requester.id,
        requester.name,
        `${member.name} এর রেজিস্ট্রেশন ফরমের তথ্য সংশোধন করা হয়েছে`,
        member.id,
        "info",
        req.agniIpMasked
      );
    }

    if (isAdminUser && requestedDesig) {
      const isMultiHolder = MULTI_HOLDER_ROLES.has(requestedDesig);
      const isTaken =
        !isMultiHolder &&
        data.members.some(
          (m) => m.id !== targetId && m.customDesignation === requestedDesig
        );
      if (isTaken) {
        res.status(400).json({
          error: "এই পদটি ইতিমধ্যে পূরণ হয়ে গেছে! অনুগ্রহ করে একটি খালি পদ নির্বাচন করুন।",
        });
        return;
      }
      if (member.customDesignation !== requestedDesig) {
        member.customDesignation = requestedDesig;
        member.committeePosition = requestedDesig;
        if (SPECIAL_COUNCIL_ROLES.includes(requestedDesig)) {
          member.committeeType = "special_council_5";
          member.cardType = requestedCard || "gold";
        } else if (EXECUTIVE_ROLES.includes(requestedDesig)) {
          member.committeeType = "executive_11";
          member.cardType = requestedCard || "silver";
        } else if (isMultiHolder) {
          member.committeeType = "general";
          member.cardType = requestedCard || "normal";
        } else {
          member.cardType = requestedCard || member.cardType || "silver";
        }
        logAction(
          data,
          "DESIGNATION_CHANGE",
          requester.id,
          requester.name,
          `${member.name} এর পদবী '${requestedDesig}' নির্ধারণ করা হয়েছে`,
          member.id,
          "info",
          req.agniIpMasked
        );
      } else if (requestedCard) {
        member.cardType = requestedCard;
      }
    } else if (isAdminUser && requestedCard) {
      member.cardType = requestedCard;
    }

    saveData(data);
    res.json({ success: true, member: sanitizeMember(member, requester) });
  });

  // ---------------- Financial Reports ----------------
  app.get("/api/finance/report", requireAuth, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const approvedPayments = (data.payments || []).filter(isApprovedPayment);
    const totalIncome = approvedPayments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
    const totalExpenses = (data.expenses || []).reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
    const netBalance = totalIncome - totalExpenses;

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const incomeByMonth: Record<string, number> = {};
    const expenseByMonth: Record<string, number> = {};
    months.forEach((m) => {
      incomeByMonth[m] = 0;
      expenseByMonth[m] = 0;
    });

    approvedPayments.forEach((p) => {
      const m = String(p.month || "").slice(0, 3);
      if (m in incomeByMonth) incomeByMonth[m] += Number(p.amount) || 0;
    });

    (data.expenses || []).forEach((e) => {
      try {
        const d = new Date(e.date);
        const m = months[d.getMonth()];
        if (m in expenseByMonth) expenseByMonth[m] += Number(e.amount) || 0;
      } catch {
        // ignore invalid date
      }
    });

    const categoryExpenses: Record<string, number> = {};
    (data.expenses || []).forEach((e) => {
      const cat = e.category || "General";
      categoryExpenses[cat] = (categoryExpenses[cat] || 0) + Number(e.amount);
    });

    const viewer = req.authUser!;
    const canInspectProof = isPaymentVerifier(viewer) || isAdminRole(viewer.role);
    const maskedRecentPayments = (data.payments || []).slice(0, 10).map((p) => {
      if (canInspectProof || p.memberId === viewer.id) return p;
      const { proofImage: _img, proofName: _pn, senderPhone: _sp, receiptNo: _rn, ...safePay } = p;
      return safePay;
    });

    res.json({
      totalIncome,
      totalExpenses,
      netBalance,
      monthlyTarget: data.monthlyTarget ?? 5000,
      targetPurpose: data.targetPurpose ?? "পূজা ও সংঘ উন্নয়ন তহবিল",
      incomeByMonth,
      expenseByMonth,
      categoryExpenses,
      recentPayments: maskedRecentPayments,
      recentExpenses: (data.expenses || []).slice(0, 10),
    });
  });

  // ---------------- Expenses ----------------
  app.get("/api/expenses", requireAuth, (req: AuthedRequest, res) => {
    res.json(req.clubData!.expenses || []);
  });

  app.post("/api/expenses/add", requireAdmin, (req: AuthedRequest, res) => {
    const { title, category, amount, date, voucherNo, spentBy, note } = req.body ?? {};
    const cleanTitle = sanitizePlainText(title, 200);
    const cleanCategory = sanitizePlainText(category, 80);
    const numAmount = isValidAmount(amount);
    if (!cleanTitle || !cleanCategory || numAmount === null) {
      res.status(400).json({ error: "Title, category and valid positive amount are required." });
      return;
    }
    const data = req.clubData!;
    const requester = req.authUser!;
    const newExpense: Expense = {
      id: `EXP-${Date.now()}`,
      title: cleanTitle,
      category: cleanCategory,
      amount: numAmount,
      date: date ? sanitizePlainText(date, 30) : new Date().toISOString().slice(0, 10),
      voucherNo: voucherNo ? sanitizePlainText(voucherNo, 50) : undefined,
      spentBy: spentBy ? sanitizePlainText(spentBy, 100) : undefined,
      recordedBy: requester.name,
      note: note ? sanitizePlainText(note, 500) : undefined,
      createdAt: new Date().toISOString(),
    };
    if (!Array.isArray(data.expenses)) data.expenses = [];
    data.expenses.unshift(newExpense);
    logAction(data, "ADD_EXPENSE", requester.id, requester.name, `ব্যয় যোগ করা হয়েছে: ৳${newExpense.amount} (${newExpense.title})`, newExpense.id, "info", req.agniIpMasked);
    saveData(data);
    res.json({ success: true, expense: newExpense });
  });

  app.delete("/api/expenses/:id", requireAdmin, (req: AuthedRequest, res) => {
    const id = sanitizePlainText(req.params.id, 64);
    const data = req.clubData!;
    const requester = req.authUser!;
    const idx = (data.expenses || []).findIndex((e) => e.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Expense not found." });
      return;
    }
    const removed = data.expenses.splice(idx, 1)[0];
    logAction(data, "DELETE_EXPENSE", requester.id, requester.name, `ব্যয় মোছা হয়েছে: ৳${removed.amount} (${removed.title})`, id, "warn", req.agniIpMasked);
    saveData(data);
    res.json({ success: true });
  });

  // ---------------- Committees ----------------
  app.get("/api/committees", requireAuth, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const viewer = req.authUser!;
    const executive11 = data.members.filter(
      (m) =>
        m.committeeType === "executive_11" ||
        (m.customDesignation &&
          (m.customDesignation.includes("১১ দলীয়") ||
            EXECUTIVE_ROLES.includes(m.customDesignation)))
    );
    const specialCouncil5 = data.members.filter(
      (m) =>
        m.committeeType === "special_council_5" ||
        m.cardType === "gold" ||
        m.role === "super_admin" ||
        (m.customDesignation && SPECIAL_COUNCIL_ROLES.includes(m.customDesignation))
    );
    const advisors = data.members.filter(
      (m) =>
        m.committeeType === "advisor" ||
        (m.customDesignation && m.customDesignation.includes("উপদেষ্টা"))
    );

    res.json({
      executive11: executive11.map((m) => sanitizeMember(m, viewer)),
      specialCouncil5: specialCouncil5.map((m) => sanitizeMember(m, viewer)),
      advisors: advisors.map((m) => sanitizeMember(m, viewer)),
    });
  });

  app.post("/api/committees/assign", requireAdmin, (req: AuthedRequest, res) => {
    const { memberId, committeeType, committeePosition, cardType } = req.body ?? {};
    const validCommittees = new Set(["executive_11", "special_council_5", "general", "advisor"]);
    if (!memberId || !validCommittees.has(String(committeeType))) {
      res.status(400).json({ error: "Valid Member ID and committee type are required." });
      return;
    }
    const data = req.clubData!;
    const requester = req.authUser!;
    const member = data.members.find((m) => m.id === memberId);
    if (!member) {
      res.status(404).json({ error: "Member not found." });
      return;
    }

    if (committeeType === "special_council_5") {
      const count5 = data.members.filter(
        (m) =>
          m.id !== memberId &&
          (m.committeeType === "special_council_5" ||
            m.cardType === "gold" ||
            (m.customDesignation && SPECIAL_COUNCIL_ROLES.includes(m.customDesignation)))
      ).length;
      if (count5 >= 5) {
        res.status(400).json({
          error: "৫ সদস্যের বিশেষ পরিচালনা পর্ষদের সর্বোচ্চ আসন (৫ জন) পূর্ণ হয়ে গেছে!",
        });
        return;
      }
    }

    const trimmedPos = typeof committeePosition === "string" ? sanitizePlainText(committeePosition, 80) : "";
    if (trimmedPos && !MULTI_HOLDER_ROLES.has(trimmedPos)) {
      const isTaken = data.members.some(
        (m) =>
          m.id !== memberId &&
          (m.customDesignation === trimmedPos || m.committeePosition === trimmedPos)
      );
      if (isTaken) {
        res.status(400).json({
          error: `পদবী "${trimmedPos}" ইতিমধ্যে অন্য সদস্যের নামে রয়েছে!`,
        });
        return;
      }
    }

    member.committeeType = committeeType;
    if (committeeType === "general") {
      member.committeePosition = undefined;
      member.customDesignation = trimmedPos || "সাধারণ সদস্য (General)";
    } else if (trimmedPos) {
      member.committeePosition = trimmedPos;
      member.customDesignation = trimmedPos;
    }
    if (cardType) member.cardType = sanitizePlainText(cardType, 20);
    else if (committeeType === "special_council_5") member.cardType = "gold";
    else if (committeeType === "executive_11") member.cardType = "silver";
    else if (committeeType === "general") member.cardType = "normal";

    logAction(
      data,
      "COMMITTEE_ASSIGN",
      requester.id,
      requester.name,
      `${member.name} কে ${committeeType} এ পদায়ন করা হয়েছে (${trimmedPos || ""})`,
      member.id,
      "info",
      req.agniIpMasked
    );
    saveData(data);
    res.json({ success: true, member: sanitizeMember(member, requester) });
  });

  // ---------------- Meetings & Voting ----------------
  app.get("/api/meetings", requireAuth, (req: AuthedRequest, res) => {
    res.json(req.clubData!.meetings || []);
  });

  app.post("/api/meetings/add", requireAdmin, (req: AuthedRequest, res) => {
    const { title, description, date, time, location, agenda, voteTopic } = req.body ?? {};
    const cleanTitle = sanitizePlainText(title, 200);
    if (!cleanTitle || !date || !time) {
      res.status(400).json({ error: "Title, date, and time are required." });
      return;
    }
    const data = req.clubData!;
    const requester = req.authUser!;
    const cleanTopic = typeof voteTopic === "string" ? sanitizePlainText(voteTopic, 200) : "";
    const initialVotes = cleanTopic ? [{ topic: cleanTopic, yes: [], no: [], abstain: [] }] : [];
    const newMeeting: Meeting = {
      id: `MEET-${Date.now()}`,
      title: cleanTitle,
      description: sanitizePlainText(description, 1000),
      date: sanitizePlainText(date, 30),
      time: sanitizePlainText(time, 30),
      location: sanitizePlainText(location, 200) || "সংঘ কার্যালয় / শান্তিহাট",
      agenda: Array.isArray(agenda) ? agenda.slice(0, 30).map((a) => sanitizePlainText(a, 200)) : [],
      attendees: [],
      votes: initialVotes,
      createdBy: requester.name,
      createdAt: new Date().toISOString(),
    };
    if (!Array.isArray(data.meetings)) data.meetings = [];
    data.meetings.unshift(newMeeting);
    for (const m of data.members.filter((mm) => mm.status === "active" && mm.id !== requester.id)) {
      addNotification(data, {
        userId: m.id,
        type: "info",
        title: "🗓️ নতুন সভার নোটিশ জারি হয়েছে",
        message: `${newMeeting.title} (${newMeeting.date}, ${newMeeting.time})`,
      });
    }
    logAction(data, "CREATE_MEETING", requester.id, requester.name, `নতুন সভার নোটিশ জারি: ${newMeeting.title}`, newMeeting.id, "info", req.agniIpMasked);
    saveData(data);
    res.json({ success: true, meeting: newMeeting });
  });

  app.delete("/api/meetings/:id", requireAdmin, (req: AuthedRequest, res) => {
    const id = sanitizePlainText(req.params.id, 64);
    const data = req.clubData!;
    const requester = req.authUser!;
    const idx = (data.meetings || []).findIndex((m) => m.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Meeting not found." });
      return;
    }
    const removed = data.meetings.splice(idx, 1)[0];
    logAction(data, "DELETE_MEETING", requester.id, requester.name, `সভার নোটিশ মুছে ফেলা হয়েছে: ${removed.title}`, id, "warn", req.agniIpMasked);
    saveData(data);
    res.json({ success: true });
  });

  app.post("/api/meetings/attendance", requireAuth, (req: AuthedRequest, res) => {
    const { meetingId, memberId, present } = req.body ?? {};
    const requester = req.authUser!;
    const targetMemberId = isAdminRole(requester.role) && memberId ? sanitizePlainText(memberId, 40) : requester.id;
    if (!meetingId) {
      res.status(400).json({ error: "Meeting ID is required." });
      return;
    }
    const data = req.clubData!;
    const meeting = (data.meetings || []).find((m) => m.id === meetingId);
    if (!meeting) {
      res.status(404).json({ error: "Meeting not found." });
      return;
    }
    if (!Array.isArray(meeting.attendees)) meeting.attendees = [];
    const hasIdx = meeting.attendees.indexOf(targetMemberId);
    if (present && hasIdx === -1) {
      meeting.attendees.push(targetMemberId);
    } else if (!present && hasIdx !== -1) {
      meeting.attendees.splice(hasIdx, 1);
    }
    saveData(data);
    res.json({ success: true, attendees: meeting.attendees });
  });

  app.post("/api/meetings/vote", requireAuth, (req: AuthedRequest, res) => {
    const { meetingId, topicIndex, choice } = req.body ?? {};
    const requester = req.authUser!;
    const idx = Number(topicIndex);
    if (!meetingId || !Number.isInteger(idx) || idx < 0 || !["yes", "no", "abstain"].includes(String(choice))) {
      res.status(400).json({ error: "Invalid voting parameters." });
      return;
    }
    const data = req.clubData!;
    const meeting = (data.meetings || []).find((m) => m.id === meetingId);
    if (!meeting || !meeting.votes || !meeting.votes[idx]) {
      res.status(404).json({ error: "Vote topic not found." });
      return;
    }
    const voteObj = meeting.votes[idx];
    voteObj.yes = voteObj.yes.filter((id) => id !== requester.id);
    voteObj.no = voteObj.no.filter((id) => id !== requester.id);
    voteObj.abstain = voteObj.abstain.filter((id) => id !== requester.id);

    if (choice === "yes") voteObj.yes.push(requester.id);
    else if (choice === "no") voteObj.no.push(requester.id);
    else if (choice === "abstain") voteObj.abstain.push(requester.id);

    saveData(data);
    res.json({ success: true, vote: voteObj });
  });

  // ---------------- Audit Logs & Backup ----------------
  app.get("/api/audit-logs", requireAdmin, (req: AuthedRequest, res) => {
    res.json(req.clubData!.activityLogs || []);
  });

  app.get("/api/backup/download", sensitiveRateLimit, requireSuperAdmin, (req: AuthedRequest, res) => {
    const data = req.clubData!;
    const requester = req.authUser!;
    data.lastBackupAt = new Date().toISOString();
    logAction(data, "AGNI_BACKUP_DOWNLOAD", requester.id, requester.name, "সুপার অ্যাডমিন ডাটাবেজের নিরাপদ ব্যাকআপ ডাউনলোড করেছেন।", undefined, "warn", req.agniIpMasked);
    saveData(data, true);

    // Strip password hashes and admin passcode hash from exported backup so backups never expose credentials
    const safeBackup = {
      ...data,
      adminPasscode: undefined,
      adminPasscodeHash: undefined,
      members: data.members.map((m) => {
        const { pin: _pin, ...rest } = m;
        return rest;
      }),
    };

    const raw = JSON.stringify(safeBackup, null, 2);
    const signature = agni.computeHmac(raw);
    res.setHeader("X-Agni-Backup-HMAC", signature);
    res.setHeader("Content-Disposition", `attachment; filename=sadinagar-agni-backup-${new Date().toISOString().slice(0, 10)}.json`);
    res.setHeader("Content-Type", "application/json");
    res.send(raw);
  });

  app.post("/api/backup/restore", sensitiveRateLimit, requireSuperAdmin, (req: AuthedRequest, res) => {
    const { backupData } = req.body ?? {};
    if (!backupData || typeof backupData !== "object" || !Array.isArray(backupData.members)) {
      res.status(400).json({ error: "Invalid backup data structure." });
      return;
    }
    const current = req.clubData!;
    const requester = req.authUser!;

    // Write AES-256-GCM encrypted safety snapshot before restoring
    const safetyFile = path.join(DATA_DIR, `pre-restore-${Date.now()}.enc`);
    atomicWriteFile(safetyFile, agni.encryptAtRest(JSON.stringify(current, null, 2)));

    // Preserve existing password hashes for matching members if backup was sanitized
    const existingPinMap = new Map(current.members.map((m) => [m.id, m.pin]));
    const restoredMembers: Member[] = backupData.members
      .filter((m: unknown) => m && typeof m === "object" && (m as Member).id && (m as Member).name)
      .map((m: Member) => {
        const existingPin = existingPinMap.get(m.id);
        let nextPin = existingPin || hashPassword(`agni-${Date.now()}-${crypto.randomBytes(8).toString("hex")}`);
        if (typeof m.pin === "string" && m.pin.trim()) {
          nextPin = isHashedPassword(m.pin) ? m.pin : hashPassword(m.pin);
        }
        return {
          ...m,
          id: sanitizePlainText(m.id, 40),
          name: sanitizePlainText(m.name, 100),
          phone: canonicalPhone(m.phone) || sanitizePlainText(m.phone, 24),
          pin: nextPin,
          role: m.role === "super_admin" || m.role === "admin" ? m.role : "member",
          status: m.status === "pending" || m.status === "inactive" ? m.status : "active",
          avatarUrl: sanitizeImageDataUrl(m.avatarUrl, 3 * 1024 * 1024),
        };
      });

    // Ensure at least one founder/super_admin remains
    if (!restoredMembers.some((m) => m.role === "super_admin")) {
      res.status(400).json({ error: "অগ্নি সুরক্ষা: ব্যাকআপে কোনো সুপার অ্যাডমিন নেই, রিস্টোর বাতিল করা হয়েছে।" });
      return;
    }

    const restoredPayments: Payment[] = Array.isArray(backupData.payments)
      ? backupData.payments
          .filter((p: unknown) => p && typeof p === "object" && (p as Payment).id && (p as Payment).memberId)
          .slice(0, 5000)
          .map((p: Payment) => {
            const validAmt = isValidAmount(p.amount) ?? 0;
            const parsedProof = p.proofImage ? sanitizeProofDataUrl(p.proofImage, 5 * 1024 * 1024) : undefined;
            return {
              ...p,
              id: sanitizePlainText(p.id, 64),
              memberId: sanitizePlainText(p.memberId, 40),
              memberName: p.memberName ? sanitizePlainText(p.memberName, 100) : undefined,
              amount: validAmt,
              receiptNo: p.receiptNo ? sanitizePlainText(p.receiptNo, 32) : undefined,
              paymentMethod: p.paymentMethod ? sanitizePlainText(p.paymentMethod, 40) : undefined,
              senderPhone: p.senderPhone ? sanitizePlainText(p.senderPhone, 24) : undefined,
              memoNote: p.memoNote ? sanitizePlainText(p.memoNote, 300) : undefined,
              proofImage: parsedProof?.dataUrl,
              proofMime: parsedProof?.mime,
              proofName: parsedProof && p.proofName ? sanitizePlainText(p.proofName, 80) : undefined,
              status: p.status === "pending" || p.status === "rejected" ? p.status : "approved",
            };
          })
      : [];

    const restoredExpenses: Expense[] = Array.isArray(backupData.expenses)
      ? backupData.expenses
          .filter((e: unknown) => e && typeof e === "object" && (e as Expense).id && (e as Expense).title)
          .slice(0, 5000)
          .map((e: Expense) => ({
            ...e,
            id: sanitizePlainText(e.id, 64),
            title: sanitizePlainText(e.title, 200),
            category: sanitizePlainText(e.category || "General", 80),
            amount: isValidAmount(e.amount) ?? 0,
            note: e.note ? sanitizePlainText(e.note, 500) : undefined,
          }))
      : [];

    const restoredAnnouncements: Announcement[] = Array.isArray(backupData.announcements)
      ? backupData.announcements
          .filter((a: unknown) => a && typeof a === "object" && (a as Announcement).id && (a as Announcement).title)
          .slice(0, 1000)
          .map((a: Announcement) => ({
            ...a,
            id: sanitizePlainText(a.id, 64),
            title: sanitizePlainText(a.title, 200),
            content: sanitizePlainText(a.content || "", 5000),
          }))
      : [];

    const restoredMeetings: Meeting[] = Array.isArray(backupData.meetings)
      ? backupData.meetings
          .filter((mt: unknown) => mt && typeof mt === "object" && (mt as Meeting).id && (mt as Meeting).title)
          .slice(0, 1000)
          .map((mt: Meeting) => ({
            ...mt,
            id: sanitizePlainText(mt.id, 64),
            title: sanitizePlainText(mt.title, 200),
            description: sanitizePlainText(mt.description || "", 1000),
            attendees: Array.isArray(mt.attendees) ? mt.attendees.slice(0, 500).map((id) => sanitizePlainText(id, 40)) : [],
          }))
      : [];

    const restoredNotifications: AppNotification[] = Array.isArray(backupData.notifications)
      ? backupData.notifications
          .filter((n: unknown) => n && typeof n === "object" && (n as AppNotification).id && (n as AppNotification).userId)
          .slice(0, 400)
          .map((n: AppNotification) => ({
            ...n,
            id: sanitizePlainText(n.id, 64),
            userId: sanitizePlainText(n.userId, 40),
            title: sanitizePlainText(n.title, 120),
            message: sanitizePlainText(n.message, 400),
            read: Boolean(n.read),
          }))
      : [];

    const restored: ClubData = {
      members: restoredMembers,
      payments: restoredPayments,
      expenses: restoredExpenses,
      announcements: restoredAnnouncements,
      meetings: restoredMeetings,
      activityLogs: Array.isArray(backupData.activityLogs) ? backupData.activityLogs.slice(0, 500) : [],
      notifications: restoredNotifications,
      monthlyTarget: Number.isFinite(Number(backupData.monthlyTarget)) ? Number(backupData.monthlyTarget) : current.monthlyTarget,
      targetPurpose: backupData.targetPurpose ? sanitizePlainText(backupData.targetPurpose, 120) : current.targetPurpose,
      adminPasscodeHash: current.adminPasscodeHash,
      lastBackupAt: current.lastBackupAt,
    };

    logAction(restored, "SYSTEM_RESTORE", requester.id, requester.name, "ডাটাবেজ ব্যাকআপ থেকে সফলভাবে অগ্নি-v2 যাচাই ও এনক্রিপ্টেড প্রি-স্ন্যাপশটসহ রিস্টোর করা হয়েছে।", undefined, "critical", req.agniIpMasked);
    saveData(restored, true);
    agni.revokeAllSessions(req.agniSession?.tokenHash);
    res.json({ success: true, message: "Database restored successfully." });
  });

  // ---------------- Member Approval & Role Management ----------------
  app.post("/api/members/approve", requireAdmin, (req: AuthedRequest, res) => {
    const { targetMemberId, status } = req.body ?? {};
    if (!targetMemberId || !["active", "pending", "inactive"].includes(String(status))) {
      res.status(400).json({ error: "targetMemberId and valid status are required." });
      return;
    }
    const data = req.clubData!;
    const requester = req.authUser!;
    const member = data.members.find((m) => m.id === targetMemberId);
    if (!member) {
      res.status(404).json({ error: "Member not found." });
      return;
    }
    if (member.id === "SANS-001" && status !== "active") {
      res.status(400).json({ error: "প্রধান প্রতিষ্ঠাতা অ্যাকাউন্ট নিষ্ক্রিয় করা যাবে না।" });
      return;
    }
    member.status = status;
    if (status === "active") {
      member.approvedBy = requester.name;
      member.approvedAt = new Date().toISOString();
    } else if (status === "inactive") {
      agni.revokeUserSessions(member.id);
    }
    logAction(data, "MEMBER_STATUS_UPDATE", requester.id, requester.name, `${member.name} এর স্ট্যাটাস '${status}' করা হয়েছে`, member.id, "info", req.agniIpMasked);
    saveData(data);
    res.json({ success: true, member: sanitizeMember(member, requester) });
  });

  app.post("/api/members/set-role", sensitiveRateLimit, requireSuperAdmin, (req: AuthedRequest, res) => {
    const { targetMemberId, role } = req.body ?? {};
    if (!targetMemberId || !["super_admin", "admin", "member"].includes(String(role))) {
      res.status(400).json({ error: "targetMemberId and valid role are required." });
      return;
    }
    const data = req.clubData!;
    const requester = req.authUser!;
    const member = data.members.find((m) => m.id === targetMemberId);
    if (!member) {
      res.status(404).json({ error: "Member not found." });
      return;
    }
    if (member.id === "SANS-001" && role !== "super_admin") {
      res.status(400).json({ error: "প্রধান প্রতিষ্ঠাতা সুপার অ্যাডমিনের রোল পরিবর্তন করা যাবে না।" });
      return;
    }
    member.role = role;
    agni.revokeUserSessions(member.id);
    logAction(data, "ROLE_CHANGE", requester.id, requester.name, `${member.name} এর রোল '${role}' নির্ধারণ করা হয়েছে`, member.id, "warn", req.agniIpMasked);
    saveData(data);
    res.json({ success: true, member: sanitizeMember(member, requester) });
  });

  // ---------------- Auth ----------------
  app.get("/api/auth/me", (req: AuthedRequest, res) => {
    const { session } = agni.resolveSession(req);
    if (!session) {
      res.status(401).json({ error: "Not authenticated", code: "AGNI_SESSION_REQUIRED" });
      return;
    }
    const data = loadData();
    const member = data.members.find((m) => m.id === session.userId);
    if (!member || member.status === "inactive") {
      agni.revokeSession(session.tokenHash);
      agni.clearSessionCookie(req, res);
      res.status(401).json({ error: "Account inactive or removed", code: "AGNI_SESSION_INVALID" });
      return;
    }
    const meta = agni.getStateMeta();
    res.json({
      member: sanitizeMember(member, member),
      csrfToken: session.csrfToken,
      agniShield: {
        name: AGNI_NAME_BN,
        version: AGNI_VERSION,
        sessionActive: true,
        deviceBound: true,
        expiresAt: new Date(session.expiresAt).toISOString(),
        adminPasscodeIsDefault: member.role === "super_admin" ? meta.adminPasscodeIsDefault : false,
        founderPasswordIsDefault: member.id === "SANS-001" ? meta.founderPasswordIsDefault : false,
      },
    });
  });

  app.post("/api/auth/logout", (req: AuthedRequest, res) => {
    const { session } = agni.resolveSession(req);
    if (session) {
      agni.revokeSession(session.tokenHash);
    }
    agni.clearSessionCookie(req, res);
    res.json({ success: true });
  });

  app.post("/api/auth/logout-all", requireAuth, (req: AuthedRequest, res) => {
    const user = req.authUser!;
    const data = req.clubData!;
    const revokedCount = agni.revokeUserSessions(user.id);
    agni.clearSessionCookie(req, res);
    logAction(data, "AGNI_LOGOUT_ALL_DEVICES", user.id, user.name, `${user.name} সকল ডিভাইস থেকে লগআউট করেছেন (${revokedCount}টি সেশন বাতিল)।`, user.id, "info", req.agniIpMasked);
    saveData(data, false);
    res.json({ success: true, revokedCount });
  });

  app.post("/api/auth/login", authRateLimit, (req: AgniRequest, res) => {
    const { identifier, phone, password, pin } = req.body ?? {};
    const rawId = sanitizePlainText(identifier || phone || "", 80).replace(/^@+/, "");
    const rawPass = String(password || pin || "").trim();
    if (!rawId || !rawPass) {
      res.status(400).json({ error: "ইউজারনেম বা মোবাইল নম্বর এবং পাসওয়ার্ড দিন।" });
      return;
    }

    const lockKey = `login:${rawId.toLowerCase()}`;
    const lock = agni.checkAccountLock(lockKey);
    if (lock.locked) {
      const mins = Math.max(1, Math.ceil(lock.remainingSec / 60));
      res.status(429).json({
        error: `অগ্নি সুরক্ষা: পরপর ভুল পাসওয়ার্ডের কারণে এই অ্যাকাউন্টটি ${mins} মিনিটের জন্য সাময়িকভাবে লক করা হয়েছে।`,
      });
      return;
    }

    const data = loadData();
    const lowerId = rawId.toLowerCase();
    const inputPhone = canonicalPhone(rawId);
    const inputDigits = rawId.replace(/\D/g, "").replace(/^0+/, "");
    const member = data.members.find(
      (m) =>
        (m.username && m.username.toLowerCase() === lowerId) ||
        m.id.toLowerCase() === lowerId ||
        canonicalPhone(m.phone) === inputPhone ||
        m.phone === rawId ||
        (inputDigits.length >= 9 && localPhoneDigits(m.phone) === inputDigits)
    );

    if (!member) {
      dummyVerifyPassword(rawPass);
      const fail = agni.recordFailedAttempt(lockKey, req.agniIpMasked || "unknown", req.path);
      res.status(401).json({
        error: fail.locked
          ? "অগ্নি সুরক্ষা: অতিরিক্ত ভুল চেষ্টার কারণে ১৫ মিনিটের জন্য লক করা হয়েছে।"
          : "সঠিক ইউজারনেম / মোবাইল নম্বর অথবা পাসওয়ার্ড দিন।",
      });
      return;
    }

    const passOk = verifyPassword(rawPass, member.pin);
    if (!passOk) {
      const fail = agni.recordFailedAttempt(lockKey, req.agniIpMasked || "unknown", req.path);
      logAction(
        data,
        "AGNI_FAILED_LOGIN",
        member.id,
        member.name,
        `ভুল পাসওয়ার্ডে লগইনের চেষ্টা (বাকি চেষ্টা: ${fail.attemptsLeft})`,
        member.id,
        fail.locked ? "critical" : "warn",
        req.agniIpMasked
      );
      saveData(data, false);
      res.status(401).json({
        error: fail.locked
          ? "অগ্নি সুরক্ষা: পরপর ৫ বার ভুল পাসওয়ার্ড দেওয়ায় অ্যাকাউন্ট ১৫ মিনিটের জন্য লক করা হয়েছে।"
          : `সঠিক ইউজারনেম / মোবাইল নম্বর অথবা পাসওয়ার্ড দিন। (আর ${fail.attemptsLeft} বার চেষ্টা বাকি)`,
      });
      return;
    }

    if (agni.isLockdown() && !isAdminRole(member.role)) {
      res.status(403).json({
        error: "অগ্নি লকডাউন মোড চালু রয়েছে। শুধুমাত্র অ্যাডমিনরা এখন লগইন করতে পারবেন।",
      });
      return;
    }

    if (member.status === "inactive") {
      res.status(403).json({
        error: "আপনার অ্যাকাউন্টটি সাময়িকভাবে নিষ্ক্রিয় করা হয়েছে। অ্যাডমিনের সাথে যোগাযোগ করুন।",
      });
      return;
    }

    // Upgrade legacy plaintext hash immediately
    if (!isHashedPassword(member.pin)) {
      member.pin = hashPassword(rawPass);
      saveData(data, false);
    }

    agni.clearFailedAttempts(lockKey);
    const sess = agni.createSession(member.id, req, res);
    res.json({
      member: sanitizeMember(member, member),
      sessionToken: sess.sessionToken,
      csrfToken: sess.csrfToken,
      agniShield: { name: AGNI_NAME_BN, version: AGNI_VERSION, active: true },
    });
  });

  app.post("/api/auth/register", authRateLimit, (req: AgniRequest, res) => {
    if (agni.isLockdown()) {
      res.status(403).json({
        error: "অগ্নি লকডাউন মোড চালু রয়েছে। নতুন সদস্য রেজিস্ট্রেশন সাময়িকভাবে বন্ধ আছে।",
      });
      return;
    }

    const {
      name,
      phone,
      pin,
      password,
      adminKey,
      fatherName,
      motherName,
      dateOfBirth,
      bloodGroup,
      gender,
      education,
      email,
      emergencyContact,
      whatsapp,
      occupation,
      nidBirthCert,
      cardType,
      customDesignation,
      district,
      permanentAddress,
      avatarUrl,
    } = req.body ?? {};

    const cleanName = sanitizePlainText(name, 100);
    const rawPass = String(password || pin || "").trim();
    if (!cleanName || !phone || !rawPass) {
      res.status(400).json({ error: "Name, phone, and password are required." });
      return;
    }
    const memCheck = validateMemberPassword(rawPass);
    if (!memCheck.ok) {
      res.status(400).json({ error: memCheck.error });
      return;
    }

    const data = loadData();
    const normalizedPhone = canonicalPhone(String(phone)) || sanitizePlainText(phone, 24);
    if (data.members.some((m) => canonicalPhone(m.phone) === normalizedPhone)) {
      res.status(400).json({ error: "Phone number already registered." });
      return;
    }

    const trimmedAdminKey = adminKey ? sanitizePlainText(adminKey, 64) : "";
    let isAdminPass = false;
    if (trimmedAdminKey) {
      const passLockKey = `admin_passcode:${req.agniIpMasked || "unknown"}`;
      const passLock = agni.checkAccountLock(passLockKey);
      if (passLock.locked) {
        const mins = Math.max(1, Math.ceil(passLock.remainingSec / 60));
        res.status(429).json({
          error: `অগ্নি-v2 সুরক্ষা: বারবার ভুল অ্যাডমিন পাসকোড দেওয়ায় এই চেষ্টাটি ${mins} মিনিটের জন্য লক করা হয়েছে।`,
        });
        return;
      }
      const upperKey = trimmedAdminKey.toUpperCase();
      if (!data.adminPasscodeHash || !verifyPassword(upperKey, data.adminPasscodeHash)) {
        const fail = agni.recordFailedAttempt(passLockKey, req.agniIpMasked || "unknown", req.path);
        agni.recordThreat(
          "INVALID_ADMIN_PASSCODE",
          "warn",
          req.agniIpMasked || "unknown",
          req.path,
          `রেজিস্ট্রেশনে ভুল অ্যাডমিন পাসকোড দেওয়ার চেষ্টা ব্লক করা হয়েছে (বাকি: ${fail.attemptsLeft})`
        );
        res.status(400).json({
          error: fail.locked
            ? "অগ্নি-v2 সুরক্ষা: পরপর ভুল পাসকোড দেওয়ায় অ্যাডমিন রেজিস্ট্রেশন ১৫ মিনিটের জন্য লক করা হয়েছে।"
            : "ভুল অ্যাডমিন পাসকোড দিয়েছেন! সঠিক পাসকোডের জন্য সংঘের অ্যাডমিনের সাথে যোগাযোগ করুন।",
        });
        return;
      }
      agni.clearFailedAttempts(passLockKey);
      const adminCount = data.members.filter((m) => isAdminRole(m.role)).length;
      if (adminCount >= 5) {
        res.status(400).json({
          error: "অ্যাডমিন কোটা পূর্ণ হয়ে গেছে! শুধুমাত্র ৫ জন সদস্য অ্যাডমিন পাসকোড ব্যবহার করতে পারবেন।",
        });
        return;
      }
      isAdminPass = true;
    }

    // No hardcoded super_admin backdoor passcodes!
    const assignedRole: "admin" | "member" = isAdminPass ? "admin" : "member";
    if (assignedRole === "admin") {
      const admCheck = validateAdminPassword(rawPass);
      if (!admCheck.ok) {
        res.status(400).json({ error: admCheck.error });
        return;
      }
    }

    // Prevent claiming occupied single-holder designation during registration
    const requestedDesig = customDesignation ? sanitizePlainText(customDesignation, 80) : "";
    if (requestedDesig && !MULTI_HOLDER_ROLES.has(requestedDesig)) {
      const taken = data.members.some((m) => m.customDesignation === requestedDesig);
      if (taken) {
        res.status(400).json({
          error: "এই পদটি ইতিমধ্যে পূরণ হয়ে গেছে! অনুগ্রহ করে একটি খালি পদ নির্বাচন করুন।",
        });
        return;
      }
    }

    const maxNum = data.members.reduce((max, m) => {
      const match = /^SANS-(\d+)$/.exec(m.id || "");
      return match ? Math.max(max, Number(match[1])) : max;
    }, data.members.length);
    const nextNum = maxNum + 1;
    const autoUsername = generateUsername(cleanName, normalizedPhone, data.members);
    const newMember: Member = {
      id: `SANS-${String(nextNum).padStart(3, "0")}`,
      username: autoUsername,
      name: cleanName,
      phone: normalizedPhone,
      pin: hashPassword(rawPass),
      role: assignedRole,
      status: "active",
      fatherName: fatherName ? sanitizePlainText(fatherName, 100) : undefined,
      motherName: motherName ? sanitizePlainText(motherName, 100) : undefined,
      dateOfBirth: dateOfBirth ? sanitizePlainText(dateOfBirth, 30) : undefined,
      bloodGroup: bloodGroup ? sanitizePlainText(bloodGroup, 10) : undefined,
      gender: gender ? sanitizePlainText(gender, 20) : undefined,
      education: education ? sanitizePlainText(education, 120) : undefined,
      email: email ? sanitizePlainText(email, 120) : undefined,
      emergencyContact: emergencyContact ? sanitizePlainText(emergencyContact, 30) : undefined,
      whatsapp: whatsapp ? sanitizePlainText(whatsapp, 24) : normalizedPhone,
      occupation: occupation ? sanitizePlainText(occupation, 80) : undefined,
      nidBirthCert: nidBirthCert ? sanitizePlainText(nidBirthCert, 40) : undefined,
      cardType: isAdminPass ? sanitizePlainText(cardType || "gold", 20) : sanitizePlainText(cardType || "normal", 20),
      customDesignation: requestedDesig || undefined,
      committeeType: requestedDesig && SPECIAL_COUNCIL_ROLES.includes(requestedDesig)
        ? "special_council_5"
        : requestedDesig && EXECUTIVE_ROLES.includes(requestedDesig)
        ? "executive_11"
        : "general",
      district: district ? sanitizePlainText(district, 80) : undefined,
      permanentAddress: permanentAddress ? sanitizePlainText(permanentAddress, 300) : undefined,
      avatarUrl: sanitizeImageDataUrl(avatarUrl, 3 * 1024 * 1024),
      joinedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    data.members.push(newMember);
    logAction(
      data,
      isAdminPass ? "AGNI_ADMIN_REGISTERED" : "MEMBER_REGISTER",
      newMember.id,
      newMember.name,
      `নতুন সদস্য নিবন্ধন: ${newMember.name} (@${autoUsername})${isAdminPass ? " [অ্যাডমিন পাসকোড]" : ""}`,
      newMember.id,
      isAdminPass ? "warn" : "info",
      req.agniIpMasked
    );
    saveData(data);

    const sess = agni.createSession(newMember.id, req, res);
    res.json({
      member: sanitizeMember(newMember, newMember),
      sessionToken: sess.sessionToken,
      csrfToken: sess.csrfToken,
      agniShield: { name: AGNI_NAME_BN, version: AGNI_VERSION, active: true },
    });
  });

  app.post("/api/auth/change-pin", authRateLimit, requireAuth, (req: AuthedRequest, res) => {
    const { currentPin, newPin, newPassword } = req.body ?? {};
    const nextPass = String(newPassword || newPin || "").trim();
    const curPass = String(currentPin || "").trim();
    if (!curPass || !nextPass) {
      res.status(400).json({ error: "All password fields are required." });
      return;
    }
    const data = req.clubData!;
    const user = req.authUser!;
    const pwCheck = isAdminRole(user.role) ? validateAdminPassword(nextPass) : validateMemberPassword(nextPass);
    if (!pwCheck.ok) {
      res.status(400).json({ error: pwCheck.error });
      return;
    }
    const chgLockKey = `changepw:${user.id}`;
    const chgLock = agni.checkAccountLock(chgLockKey);
    if (chgLock.locked) {
      const mins = Math.max(1, Math.ceil(chgLock.remainingSec / 60));
      res.status(429).json({
        error: `অগ্নি-v2 সুরক্ষা: বারবার ভুল বর্তমান পাসওয়ার্ড দেওয়ায় পরিবর্তন সুবিধা ${mins} মিনিটের জন্য লক করা হয়েছে।`,
      });
      return;
    }
    if (!verifyPassword(curPass, user.pin)) {
      const fail = agni.recordFailedAttempt(chgLockKey, req.agniIpMasked || "unknown", req.path);
      res.status(400).json({
        error: fail.locked
          ? "অগ্নি-v2 সুরক্ষা: অতিরিক্ত ভুল চেষ্টার কারণে ১৫ মিনিটের জন্য লক করা হয়েছে।"
          : "বর্তমান পাসওয়ার্ডটি সঠিক নয়।",
      });
      return;
    }
    agni.clearFailedAttempts(chgLockKey);
    user.pin = hashPassword(nextPass);
    if (user.id === "SANS-001") {
      agni.setFounderPasswordMeta(verifyPassword("1234", user.pin));
    }
    // Revoke all other active sessions on password change
    agni.revokeUserSessions(user.id, req.agniSession?.tokenHash);
    logAction(data, "CHANGE_PASSWORD", user.id, user.name, "সদস্য নিজের পাসওয়ার্ড পরিবর্তন করেছেন ও অন্য ডিভাইসের সেশন বাতিল করা হয়েছে।", user.id, "info", req.agniIpMasked);
    saveData(data);
    res.json({ success: true, member: sanitizeMember(user, user) });
  });

  app.post("/api/auth/reset-pin", authRateLimit, (req: AgniRequest, res) => {
    const { identifier, phone, fatherName, nidBirthCert, newPin, newPassword } = req.body ?? {};
    const rawId = sanitizePlainText(identifier || phone || "", 80);
    const cleanFather = sanitizePlainText(fatherName || "", 100);
    const cleanNid = sanitizePlainText(nidBirthCert || "", 40);
    const nextPass = String(newPassword || newPin || "").trim();

    if (!rawId || !nextPass) {
      res.status(400).json({ error: "Username/Phone and new password are required." });
      return;
    }
    const baseCheck = validateMemberPassword(nextPass);
    if (!baseCheck.ok) {
      res.status(400).json({ error: baseCheck.error });
      return;
    }
    if (!cleanFather || !cleanNid) {
      res.status(400).json({
        error: "অগ্নি সুরক্ষা: পাসওয়ার্ড রিসেট করতে পিতার নাম এবং এনআইডি/জন্ম নিবন্ধন নম্বর — উভয়টি অবশ্যই দিতে হবে।",
      });
      return;
    }

    const lockKey = `reset:${rawId.toLowerCase()}`;
    const lock = agni.checkAccountLock(lockKey);
    if (lock.locked) {
      res.status(429).json({
        error: "অগ্নি সুরক্ষা: অতিরিক্ত ভুল চেষ্টার কারণে রিসেট সুবিধা ১৫ মিনিটের জন্য লক করা হয়েছে।",
      });
      return;
    }

    const data = loadData();
    const lowerId = rawId.toLowerCase();
    const inputPhone = canonicalPhone(rawId);
    const member = data.members.find(
      (m) =>
        (m.username && m.username.toLowerCase() === lowerId) ||
        m.id.toLowerCase() === lowerId ||
        canonicalPhone(m.phone) === inputPhone ||
        m.phone === rawId
    );
    if (!member || !member.fatherName || !member.nidBirthCert || member.nidBirthCert === "Pending") {
      dummyVerifyPassword(nextPass);
      agni.recordFailedAttempt(lockKey, req.agniIpMasked || "unknown", req.path);
      res.status(400).json({
        error: "অগ্নি সুরক্ষা: স্বয়ংক্রিয় রিসেটের জন্য অ্যাকাউন্টে পিতার নাম ও NID/জন্ম নিবন্ধন সংরক্ষিত থাকতে হবে। অন্যথায় অ্যাডমিনের মাধ্যমে রিসেট করুন।",
      });
      return;
    }

    const fatherOk = safeEqualStr(member.fatherName.trim().toLowerCase(), cleanFather.toLowerCase());
    const nidOk = safeEqualStr(member.nidBirthCert.trim().toLowerCase(), cleanNid.toLowerCase());
    if (!fatherOk || !nidOk) {
      agni.recordFailedAttempt(lockKey, req.agniIpMasked || "unknown", req.path);
      logAction(data, "AGNI_FAILED_RESET", member.id, member.name, "ভুল নিরাপত্তা তথ্যে পাসওয়ার্ড রিসেটের চেষ্টা ব্লক করা হয়েছে", member.id, "warn", req.agniIpMasked);
      saveData(data, false);
      res.status(400).json({ error: "প্রদত্ত নিরাপত্তা তথ্য (পিতার নাম / NID) মেলেনি।" });
      return;
    }

    if (isAdminRole(member.role)) {
      const admCheck = validateAdminPassword(nextPass);
      if (!admCheck.ok) {
        res.status(400).json({ error: admCheck.error });
        return;
      }
    }

    agni.clearFailedAttempts(lockKey);
    member.pin = hashPassword(nextPass);
    if (member.id === "SANS-001") {
      agni.setFounderPasswordMeta(verifyPassword("1234", member.pin));
    }
    agni.revokeUserSessions(member.id);
    logAction(data, "RESET_PASSWORD", member.id, member.name, "সফল নিরাপত্তা যাচাইয়ের পর পাসওয়ার্ড রিসেট ও পূর্ববর্তী সেশন বাতিল করা হয়েছে।", member.id, "warn", req.agniIpMasked);
    saveData(data);
    res.json({ success: true, username: member.username });
  });

  app.post("/api/auth/delete-account", authRateLimit, requireAuth, (req: AuthedRequest, res) => {
    const { password, pin, reason } = req.body ?? {};
    const passVal = String(password || pin || "").trim();
    if (!passVal) {
      res.status(400).json({ error: "অ্যাকাউন্ট ডিলিট করতে আপনার পাসওয়ার্ড দিন।" });
      return;
    }
    const data = req.clubData!;
    const member = req.authUser!;
    const delLockKey = `delacct:${member.id}`;
    const delLock = agni.checkAccountLock(delLockKey);
    if (delLock.locked) {
      const mins = Math.max(1, Math.ceil(delLock.remainingSec / 60));
      res.status(429).json({
        error: `অগ্নি-v2 সুরক্ষা: বারবার ভুল পাসওয়ার্ড দেওয়ায় অ্যাকাউন্ট ডিলিট সুবিধা ${mins} মিনিটের জন্য লক করা হয়েছে।`,
      });
      return;
    }
    if (!verifyPassword(passVal, member.pin)) {
      const fail = agni.recordFailedAttempt(delLockKey, req.agniIpMasked || "unknown", req.path);
      res.status(401).json({
        error: fail.locked
          ? "অগ্নি-v2 সুরক্ষা: অতিরিক্ত ভুল চেষ্টার কারণে ১৫ মিনিটের জন্য লক করা হয়েছে।"
          : "পাসওয়ার্ডটি সঠিক নয়! সঠিক পাসওয়ার্ড দিয়ে আবার চেষ্টা করুন।",
      });
      return;
    }
    agni.clearFailedAttempts(delLockKey);
    if (member.id === "SANS-001") {
      res.status(400).json({ error: "প্রধান প্রতিষ্ঠাতা সুপার অ্যাডমিন অ্যাকাউন্ট (SANS-001) ডিলিট করা যাবে না।" });
      return;
    }
    const idx = data.members.findIndex((m) => m.id === member.id);
    if (idx === -1) {
      res.status(404).json({ error: "সদস্যের অ্যাকাউন্ট পাওয়া যায়নি।" });
      return;
    }
    const removed = data.members.splice(idx, 1)[0];
    agni.revokeUserSessions(removed.id);
    agni.clearSessionCookie(req, res);
    const cleanReason = reason ? sanitizePlainText(reason, 240) : "";
    logAction(
      data,
      "SELF_DELETE_ACCOUNT",
      removed.id,
      removed.name,
      `${removed.name} (${removed.id}) নিজের অ্যাকাউন্ট ডিলিট করেছেন${cleanReason ? ` — কারণ: ${cleanReason}` : ""}`,
      removed.id,
      "warn",
      req.agniIpMasked
    );
    saveData(data);
    res.json({ success: true, deletedId: removed.id });
  });

  // Catch unknown /api routes with clean JSON 404
  app.all("/api/*", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found." });
  });

  const server = http.createServer(app);

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Global error handler (never leak internal stack traces)
  app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error("[AGNI] Unhandled server error:", err.message);
    if (!res.headersSent) {
      res.status(500).json({ error: "অভ্যন্তরীণ সার্ভার ত্রুটি। অনুগ্রহ করে পরে চেষ্টা করুন।" });
    }
  });

  const PORT = Number(process.env.PORT) || 3000;
  server.listen(PORT, "0.0.0.0", () => {
    console.log(`[${AGNI_VERSION}] অগ্নি নিরাপত্তা ঢাল সক্রিয় — Server running on http://localhost:${PORT}`);
  });
}

startServer();
