export type GameState = "TITLE_MENU" | "PLAYING" | "ROUND_SUMMARY";

export type GeminiVoice = "Puck" | "Charon" | "Kore" | "Fenrir" | "Zephyr";

export interface HostPersonality {
  id: string;
  name: string;
  role: string;
  tagline: string;
  voiceName: GeminiVoice;
  ttsStyle: string;
  systemPrompt: string;
}

export interface TriviaQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hostIntro: string;
}

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface TranscriptEntry {
  id: string;
  speaker: "you" | "host";
  text: string;
}
