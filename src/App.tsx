import { useCallback, useEffect, useRef, useState } from "react";
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowRight,
  RotateCcw,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Radio,
  UserPlus,
} from "lucide-react";
import {
  GameState,
  GeminiVoice,
  GroundingSource,
  HostPersonality,
  TriviaQuestion,
} from "./types/trivia";
import { HOST_PERSONALITIES, SUGGESTED_TOPICS } from "./data/personalities";
import {
  playClickSound,
  playCorrectSound,
  playWrongSound,
} from "./utils/soundEffects";
import { useLiveVoice } from "./hooks/useLiveVoice";

const VOICES: GeminiVoice[] = ["Zephyr", "Kore", "Puck", "Charon", "Fenrir"];
const DIFFICULTIES = ["Easy", "Medium", "Hard"] as const;
const OPTION_LABELS = ["A", "B", "C", "D"];

export default function App() {
  const [gameState, setGameState] = useState<GameState>("TITLE_MENU");

  // Host Personality State
  const [selectedHostId, setSelectedHostId] = useState<string>(
    HOST_PERSONALITIES[0].id
  );
  const [isCustomHost, setIsCustomHost] = useState(false);
  const [customName, setCustomName] = useState("nova-7");
  const [customStyle, setCustomStyle] = useState(
    "Witty, sarcastic sci-fi shipboard AI with a fondness for human trivia"
  );
  const [customVoice, setCustomVoice] = useState<GeminiVoice>("Fenrir");

  // Topic & Difficulty
  const [topic, setTopic] = useState<string>(SUGGESTED_TOPICS[0]);
  const [difficulty, setDifficulty] =
    useState<(typeof DIFFICULTIES)[number]>("Medium");

  // Game Session State
  const [questions, setQuestions] = useState<TriviaQuestion[]>([]);
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [hostCommentary, setHostCommentary] = useState<string>("");
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);
  const [isLoadingReaction, setIsLoadingReaction] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // TTS Audio State
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [isSpeakingTts, setIsSpeakingTts] = useState(false);
  const ttsAudioRef = useRef<HTMLAudioElement | null>(null);

  // Live Voice Conversation Hook
  const liveVoice = useLiveVoice();

  const activePersonality: HostPersonality = isCustomHost
    ? {
        id: "custom",
        name: customName.trim() || "Custom Host",
        role: "Custom AI Host",
        tagline: customStyle,
        voiceName: customVoice,
        ttsStyle: customStyle,
        systemPrompt: `You are ${customName.trim() || "Custom Host"}. ${customStyle}`,
      }
    : HOST_PERSONALITIES.find((h) => h.id === selectedHostId) ??
      HOST_PERSONALITIES[0];

  const stopTts = useCallback(() => {
    if (ttsAudioRef.current) {
      ttsAudioRef.current.pause();
      ttsAudioRef.current.currentTime = 0;
      ttsAudioRef.current = null;
    }
    setIsSpeakingTts(false);
  }, []);

  const speakWithTts = useCallback(
    async (text: string) => {
      if (!text.trim()) return;
      stopTts();
      setIsSpeakingTts(true);
      try {
        const res = await fetch("/api/trivia/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text,
            voiceName: activePersonality.voiceName,
            style: activePersonality.ttsStyle,
          }),
        });
        if (!res.ok) {
          setIsSpeakingTts(false);
          return;
        }
        const data = await res.json();
        if (data.audioBase64) {
          const audio = new Audio(`data:audio/wav;base64,${data.audioBase64}`);
          ttsAudioRef.current = audio;
          audio.onended = () => setIsSpeakingTts(false);
          audio.onerror = () => setIsSpeakingTts(false);
          await audio.play();
        } else {
          setIsSpeakingTts(false);
        }
      } catch {
        setIsSpeakingTts(false);
      }
    },
    [activePersonality.ttsStyle, activePersonality.voiceName, stopTts]
  );

  const startGame = async () => {
    playClickSound();
    stopTts();
    setErrorMsg(null);
    setIsLoadingQuestions(true);

    try {
      const res = await fetch("/api/trivia/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic.trim() || "General Knowledge",
          difficulty,
          count: 5,
          personalityName: activePersonality.name,
          personalityPrompt: activePersonality.systemPrompt,
        }),
      });

      const data = await res.json();
      if (!res.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
        throw new Error(data.error || "Could not generate trivia questions.");
      }

      setQuestions(data.questions);
      setSources(data.sources ?? []);
      setCurrentIndex(0);
      setSelectedOption(null);
      setScore(0);
      setStreak(0);
      setBestStreak(0);
      setCorrectCount(0);

      const firstQ: TriviaQuestion = data.questions[0];
      setHostCommentary(firstQ.hostIntro);
      setGameState("PLAYING");

      if (autoSpeak && !liveVoice.isConnected) {
        speakWithTts(`${firstQ.hostIntro} ${firstQ.question}`);
      }
      if (liveVoice.isConnected) {
        liveVoice.sendContext(
          `New trivia question: "${firstQ.question}". Options: ${firstQ.options.join(", ")}.`
        );
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to start trivia round."
      );
    } finally {
      setIsLoadingQuestions(false);
    }
  };

  const handleSelectOption = async (idx: number) => {
    if (selectedOption !== null) return;
    const currentQ = questions[currentIndex];
    if (!currentQ) return;

    setSelectedOption(idx);
    const isCorrect = idx === currentQ.correctIndex;

    if (isCorrect) {
      playCorrectSound();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBestStreak((prev) => Math.max(prev, nextStreak));
      setCorrectCount((prev) => prev + 1);
      setScore((prev) => prev + 100 + (nextStreak - 1) * 25);
    } else {
      playWrongSound();
      setStreak(0);
    }

    setIsLoadingReaction(true);
    try {
      const res = await fetch("/api/trivia/react", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: currentQ.question,
          userAnswer: currentQ.options[idx],
          correctAnswer: currentQ.options[currentQ.correctIndex],
          isCorrect,
          personalityName: activePersonality.name,
          personalityPrompt: activePersonality.systemPrompt,
        }),
      });
      const data = await res.json();
      const reactionText = data.reaction || currentQ.explanation;
      setHostCommentary(reactionText);

      if (autoSpeak && !liveVoice.isConnected) {
        speakWithTts(reactionText);
      }
      if (liveVoice.isConnected) {
        liveVoice.sendContext(
          `The contestant just answered "${currentQ.options[idx]}" which is ${
            isCorrect ? "CORRECT" : "INCORRECT"
          }. The right answer is "${currentQ.options[currentQ.correctIndex]}".`
        );
      }
    } catch {
      setHostCommentary(currentQ.explanation);
    } finally {
      setIsLoadingReaction(false);
    }
  };

  const handleNextQuestion = () => {
    playClickSound();
    stopTts();
    const nextIdx = currentIndex + 1;
    if (nextIdx >= questions.length) {
      setGameState("ROUND_SUMMARY");
      if (autoSpeak && !liveVoice.isConnected) {
        speakWithTts(
          `That's a wrap! You finished with ${score} points and ${correctCount} out of ${questions.length} correct!`
        );
      }
      return;
    }

    const nextQ = questions[nextIdx];
    setCurrentIndex(nextIdx);
    setSelectedOption(null);
    setHostCommentary(nextQ.hostIntro);

    if (autoSpeak && !liveVoice.isConnected) {
      speakWithTts(`${nextQ.hostIntro} ${nextQ.question}`);
    }
    if (liveVoice.isConnected) {
      liveVoice.sendContext(
        `Next trivia question (${nextIdx + 1}/${questions.length}): "${
          nextQ.question
        }". Options: ${nextQ.options.join(", ")}.`
      );
    }
  };

  const handleToggleLiveVoice = () => {
    playClickSound();
    stopTts();
    if (liveVoice.isConnected || liveVoice.isConnecting) {
      liveVoice.disconnect();
    } else {
      liveVoice.connect(activePersonality, topic);
    }
  };

  // Keyboard shortcuts for A/B/C/D or 1/2/3/4
  useEffect(() => {
    if (gameState !== "PLAYING" || selectedOption !== null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }
      const key = e.key.toUpperCase();
      if (key === "A" || key === "1") handleSelectOption(0);
      if (key === "B" || key === "2") handleSelectOption(1);
      if (key === "C" || key === "3") handleSelectOption(2);
      if (key === "D" || key === "4") handleSelectOption(3);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const currentQuestion = questions[currentIndex];

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC] flex flex-col">
      {/* Top Broadcast Header */}
      <header className="border-b border-white/10 bg-[#0D1322]/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            onClick={() => {
              stopTts();
              liveVoice.disconnect();
              setGameState("TITLE_MENU");
            }}
            className="font-display text-xl font-bold tracking-tight text-amber-400 hover:text-amber-300 transition-colors whitespace-nowrap cursor-pointer"
          >
            StageLight Trivia
          </button>

          <nav className="hidden sm:flex items-center gap-6 text-sm text-slate-300">
            <span className="whitespace-nowrap">
              Host: <strong className="text-white">{activePersonality.name}</strong>
            </span>
            <span className="text-slate-600">·</span>
            <span className="whitespace-nowrap truncate max-w-[220px]">
              {topic}
            </span>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                playClickSound();
                if (autoSpeak) stopTts();
                setAutoSpeak((v) => !v);
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
              title="Toggle AI Host Text-to-Speech"
            >
              {autoSpeak ? (
                <Volume2 className="w-4 h-4 text-amber-400" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
              <span>{autoSpeak ? "Voice On" : "Muted"}</span>
            </button>

            <button
              onClick={handleToggleLiveVoice}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                liveVoice.isConnected
                  ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                  : liveVoice.isConnecting
                  ? "bg-amber-500/20 text-amber-300 border border-amber-400/40"
                  : "bg-amber-500 text-slate-950 hover:bg-amber-400"
              }`}
            >
              {liveVoice.isConnected ? (
                <>
                  <Mic className="w-3.5 h-3.5" />
                  <span>Live Mic On</span>
                </>
              ) : liveVoice.isConnecting ? (
                <>
                  <Radio className="w-3.5 h-3.5 animate-spin" />
                  <span>Connecting...</span>
                </>
              ) : (
                <>
                  <MicOff className="w-3.5 h-3.5" />
                  <span>Talk to Host</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Stage */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-8 flex flex-col justify-center">
        {liveVoice.error && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-sm flex items-center justify-between">
            <span>{liveVoice.error}</span>
          </div>
        )}

        {/* Live Voice Conversation Panel */}
        {liveVoice.isConnected && (
          <section className="mb-6 rounded-2xl bg-[#11192C] border border-emerald-500/30 p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <Radio className="w-4 h-4" />
                <span>
                  Live Voice Channel · {activePersonality.name}{" "}
                  {liveVoice.isHostSpeaking ? "(Speaking)" : "(Listening)"}
                </span>
              </div>
              <button
                onClick={handleToggleLiveVoice}
                className="text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                End Voice
              </button>
            </div>
            <div className="max-h-28 overflow-y-auto space-y-1.5 text-sm">
              {liveVoice.transcripts.length === 0 ? (
                <p className="text-slate-400 italic">
                  Speak into your microphone—ask {activePersonality.name} for a
                  hint, banter, or answer out loud.
                </p>
              ) : (
                liveVoice.transcripts.map((t) => (
                  <div
                    key={t.id}
                    className={
                      t.speaker === "you" ? "text-amber-300" : "text-slate-200"
                    }
                  >
                    <span className="font-semibold">
                      {t.speaker === "you" ? "You: " : `${activePersonality.name}: `}
                    </span>
                    <span>{t.text}</span>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {/* 1. TITLE MENU */}
        {gameState === "TITLE_MENU" && (
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
                Choose Your Host.{" "}
                <span className="text-amber-400">Take the Stage.</span>
              </h1>
              <p className="text-slate-300 text-base max-w-2xl">
                Every round is fact-checked in real time with Google Search,
                voiced by your chosen AI host, and open to live voice banter.
              </p>
            </div>

            {/* Host Personality Selection */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  1. Select AI Host Personality
                </h2>
                <button
                  onClick={() => {
                    playClickSound();
                    setIsCustomHost((v) => !v);
                  }}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                    isCustomHost
                      ? "bg-amber-500 text-slate-950 border-amber-400"
                      : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>{isCustomHost ? "Using Custom Host" : "Create Custom Host"}</span>
                </button>
              </div>

              {!isCustomHost ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {HOST_PERSONALITIES.map((host) => {
                    const active = host.id === selectedHostId;
                    return (
                      <button
                        key={host.id}
                        onClick={() => {
                          playClickSound();
                          setSelectedHostId(host.id);
                        }}
                        className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                          active
                            ? "bg-[#162038] border-amber-400 shadow-lg shadow-amber-500/10"
                            : "bg-[#101726] border-white/10 hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-lg font-bold text-white">
                            {host.name}
                          </span>
                          <span className="text-xs text-amber-400 font-medium">
                            {host.role}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                          {host.tagline}
                        </p>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-[#101726] border border-amber-400/40 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Host Name
                      </label>
                      <input
                        type="text"
                        value={customName}
                        onChange={(e) => setCustomName(e.target.value)}
                        placeholder="e.g., Captain Sterling"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Voice Timbre
                      </label>
                      <select
                        value={customVoice}
                        onChange={(e) =>
                          setCustomVoice(e.target.value as GeminiVoice)
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
                      >
                        {VOICES.map((v) => (
                          <option key={v} value={v}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Personality & Speaking Style
                    </label>
                    <input
                      type="text"
                      value={customStyle}
                      onChange={(e) => setCustomStyle(e.target.value)}
                      placeholder="Describe their attitude, humor, and speaking style..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              )}
            </section>

            {/* Topic & Difficulty */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-2">
                <label className="block text-sm font-semibold uppercase tracking-wider text-slate-400">
                  2. Trivia Topic (Search-Grounded)
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Enter any topic..."
                  className="w-full px-4 py-3 rounded-xl bg-[#101726] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
                />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {SUGGESTED_TOPICS.map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        playClickSound();
                        setTopic(t);
                      }}
                      className={`text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                        topic === t
                          ? "bg-amber-500/20 border-amber-400 text-amber-300"
                          : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold uppercase tracking-wider text-slate-400">
                  3. Difficulty
                </label>
                <div className="grid grid-cols-3 md:grid-cols-1 gap-2">
                  {DIFFICULTIES.map((d) => (
                    <button
                      key={d}
                      onClick={() => {
                        playClickSound();
                        setDifficulty(d);
                      }}
                      className={`py-2.5 px-4 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                        difficulty === d
                          ? "bg-amber-500 text-slate-950 border-amber-400"
                          : "bg-[#101726] text-slate-300 border-white/10 hover:border-white/25"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-sm">
                {errorMsg}
              </div>
            )}

            <div className="pt-2">
              <button
                onClick={startGame}
                disabled={isLoadingQuestions}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-bold text-base flex items-center justify-center gap-2.5 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                <span>
                  {isLoadingQuestions
                    ? "Fact-Checking & Preparing Stage..."
                    : "Start Show"}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* 2. ACTIVE PLAY VIEW */}
        {gameState === "PLAYING" && currentQuestion && (
          <div className="space-y-6">
            {/* Unobtrusive HUD */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-white/10 text-sm">
              <div className="flex items-center gap-4 font-mono-num">
                <span className="text-slate-300">
                  Q{" "}
                  <strong className="text-white">
                    {currentIndex + 1}/{questions.length}
                  </strong>
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-amber-400">
                  PTS <strong>{score}</strong>
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-emerald-400">
                  STREAK <strong>{streak}</strong>
                </span>
              </div>
              <span className="text-xs text-slate-400 uppercase tracking-wider">
                {difficulty}
              </span>
            </div>

            {/* AI Host Stage Card */}
            <div className="p-5 rounded-2xl bg-[#11192C] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                  <span>{activePersonality.name}</span>
                  <span className="text-slate-600">·</span>
                  <span className="text-slate-400">{activePersonality.role}</span>
                </div>
                <p className="text-slate-100 text-base leading-relaxed">
                  {isLoadingReaction
                    ? `${activePersonality.name} is checking the judges' table...`
                    : hostCommentary}
                </p>
              </div>
              <button
                onClick={() =>
                  speakWithTts(
                    selectedOption === null
                      ? `${currentQuestion.hostIntro} ${currentQuestion.question}`
                      : hostCommentary
                  )
                }
                disabled={isSpeakingTts}
                className="shrink-0 self-start sm:self-center flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
              >
                <Volume2
                  className={`w-4 h-4 ${
                    isSpeakingTts ? "text-amber-400 animate-pulse" : "text-slate-300"
                  }`}
                />
                <span>{isSpeakingTts ? "Speaking..." : "Replay Voice"}</span>
              </button>
            </div>

            {/* Question Card */}
            <div className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                {currentQuestion.question}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const showResult = selectedOption !== null;

                  let cardStyle =
                    "bg-[#101726] border-white/15 hover:border-amber-400/70 text-white";
                  if (showResult) {
                    if (isCorrect) {
                      cardStyle =
                        "bg-emerald-500/20 border-emerald-400 text-emerald-100";
                    } else if (isSelected) {
                      cardStyle = "bg-red-500/20 border-red-400 text-red-100";
                    } else {
                      cardStyle =
                        "bg-[#101726]/50 border-white/5 text-slate-500";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={selectedOption !== null}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 cursor-pointer disabled:cursor-default ${cardStyle}`}
                    >
                      <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded-lg bg-white/10 text-amber-300 shrink-0 mt-0.5">
                        {OPTION_LABELS[idx]}
                      </span>
                      <span className="text-base font-medium leading-snug flex-1">
                        {opt}
                      </span>
                      {showResult && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      )}
                      {showResult && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Explanation & Next Button */}
            {selectedOption !== null && (
              <div className="p-5 rounded-2xl bg-[#101726] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-slate-300 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
                <button
                  onClick={handleNextQuestion}
                  className="shrink-0 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>
                    {currentIndex + 1 >= questions.length
                      ? "See Final Score"
                      : "Next Question"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* 3. ROUND SUMMARY */}
        {gameState === "ROUND_SUMMARY" && (
          <div className="space-y-8">
            <div className="p-8 rounded-3xl bg-[#11192C] border border-white/10 text-center space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                Final Broadcast Results · {activePersonality.name}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
                {score} Points
              </h2>
              <div className="flex items-center justify-center gap-6 text-sm text-slate-300 font-mono-num">
                <span>
                  ACCURACY{" "}
                  <strong className="text-white">
                    {correctCount}/{questions.length}
                  </strong>
                </span>
                <span className="text-slate-600">·</span>
                <span>
                  BEST STREAK <strong className="text-emerald-400">{bestStreak}</strong>
                </span>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => {
                    playClickSound();
                    stopTts();
                    setGameState("TITLE_MENU");
                  }}
                  className="px-7 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-base inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>
              </div>
            </div>

            {/* Verified Google Search Sources */}
            {sources.length > 0 && (
              <div className="p-5 rounded-2xl bg-[#101726] border border-white/10 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Verified Google Search Sources
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {sources.map((src, i) => (
                    <a
                      key={i}
                      href={src.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 transition-colors"
                    >
                      <span className="truncate">{src.title}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
