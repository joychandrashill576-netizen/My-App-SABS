import { useCallback, useEffect, useRef, useState } from "react";
import { HostPersonality, TranscriptEntry } from "../types/trivia";

function float32ToInt16Base64(float32: Float32Array): string {
  const int16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    int16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  const bytes = new Uint8Array(int16.buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64Int16ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const int16 = new Int16Array(bytes.buffer);
  const float32 = new Float32Array(int16.length);
  for (let i = 0; i < int16.length; i++) {
    float32[i] = int16[i] / 32768;
  }
  return float32;
}

export function useLiveVoice() {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isHostSpeaking, setIsHostSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<TranscriptEntry[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const clearAudioQueue = useCallback(() => {
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // ignore
      }
    });
    activeSourcesRef.current.clear();
    if (outputCtxRef.current) {
      nextStartTimeRef.current = outputCtxRef.current.currentTime;
    }
    setIsHostSpeaking(false);
  }, []);

  const disconnect = useCallback(() => {
    clearAudioQueue();
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (inputCtxRef.current) {
      inputCtxRef.current.close().catch(() => {});
      inputCtxRef.current = null;
    }
    if (outputCtxRef.current) {
      outputCtxRef.current.close().catch(() => {});
      outputCtxRef.current = null;
    }
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    setIsConnected(false);
    setIsConnecting(false);
    setIsHostSpeaking(false);
  }, [clearAudioQueue]);

  const connect = useCallback(
    async (personality: HostPersonality, topic: string) => {
      if (isConnected || isConnecting) return;
      setError(null);
      setIsConnecting(true);
      setTranscripts([]);

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        streamRef.current = stream;

        const inputCtx = new AudioContext({ sampleRate: 16000 });
        const outputCtx = new AudioContext({ sampleRate: 24000 });
        inputCtxRef.current = inputCtx;
        outputCtxRef.current = outputCtx;
        nextStartTimeRef.current = outputCtx.currentTime;

        const protocol =
          window.location.protocol === "https:" ? "wss:" : "ws:";
        const params = new URLSearchParams({
          voice: personality.voiceName,
          name: personality.name,
          style: personality.systemPrompt,
          topic,
        });
        const ws = new WebSocket(
          `${protocol}//${window.location.host}/live?${params.toString()}`
        );
        wsRef.current = ws;

        ws.onopen = () => {
          const source = inputCtx.createMediaStreamSource(stream);
          const processor = inputCtx.createScriptProcessor(4096, 1, 1);
          processorRef.current = processor;

          source.connect(processor);
          processor.connect(inputCtx.destination);

          processor.onaudioprocess = (e) => {
            if (ws.readyState !== WebSocket.OPEN) return;
            const base64 = float32ToInt16Base64(
              e.inputBuffer.getChannelData(0)
            );
            ws.send(JSON.stringify({ audio: base64 }));
          };
        };

        ws.onmessage = (event) => {
          const msg = JSON.parse(event.data);
          if (msg.ready) {
            setIsConnecting(false);
            setIsConnected(true);
          }
          if (msg.error) {
            setError(msg.error);
            disconnect();
            return;
          }
          if (msg.interrupted) {
            clearAudioQueue();
            return;
          }
          if (msg.inputTranscript) {
            setTranscripts((prev) => [
              ...prev.slice(-14),
              {
                id: `${Date.now()}-you-${Math.random()}`,
                speaker: "you",
                text: msg.inputTranscript,
              },
            ]);
          }
          if (msg.outputTranscript) {
            setTranscripts((prev) => [
              ...prev.slice(-14),
              {
                id: `${Date.now()}-host-${Math.random()}`,
                speaker: "host",
                text: msg.outputTranscript,
              },
            ]);
          }
          if (msg.audio && outputCtxRef.current) {
            const ctx = outputCtxRef.current;
            const float32 = base64Int16ToFloat32(msg.audio);
            const buffer = ctx.createBuffer(1, float32.length, 24000);
            const channelData = buffer.getChannelData(0);
            channelData.set(float32);

            const src = ctx.createBufferSource();
            src.buffer = buffer;
            src.connect(ctx.destination);

            const startTime = Math.max(
              ctx.currentTime,
              nextStartTimeRef.current
            );
            src.start(startTime);
            nextStartTimeRef.current = startTime + buffer.duration;

            activeSourcesRef.current.add(src);
            setIsHostSpeaking(true);
            src.onended = () => {
              activeSourcesRef.current.delete(src);
              if (activeSourcesRef.current.size === 0) {
                setIsHostSpeaking(false);
              }
            };
          }
        };

        ws.onerror = () => {
          setError("Voice connection interrupted.");
          disconnect();
        };

        ws.onclose = () => {
          disconnect();
        };
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Microphone access is required for Live Voice."
        );
        disconnect();
      }
    },
    [clearAudioQueue, disconnect, isConnected, isConnecting]
  );

  const sendContext = useCallback((text: string) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ text }));
    }
  }, []);

  useEffect(() => {
    return () => {
      disconnect();
    };
  }, [disconnect]);

  return {
    isConnected,
    isConnecting,
    isHostSpeaking,
    error,
    transcripts,
    connect,
    disconnect,
    sendContext,
  };
}
