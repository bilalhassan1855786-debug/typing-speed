"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { TestDuration, TestMode, TypingResult } from "@/lib/types";
import { generateText } from "@/lib/words";

interface TypingTestProps {
  onComplete: (result: Omit<TypingResult, "date" | "name">) => void;
}

export default function TypingTest({ onComplete }: TypingTestProps) {
  const [mode, setMode] = useState<TestMode>("words");
  const [duration, setDuration] = useState<TestDuration>(30);
  const [text, setText] = useState(() => generateText("words"));
  const [typed, setTyped] = useState("");
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [errors, setErrors] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const reset = useCallback(() => {
    setTyped("");
    setStarted(false);
    setFinished(false);
    setTimeLeft(duration);
    setErrors(0);
    setText(generateText(mode));
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, [duration, mode]);

  useEffect(() => { reset(); }, [mode, duration, reset]);

  const finish = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setFinished(true);
    setStarted(false);

    const elapsed = duration - timeLeft || duration;
    const words = typed.trim().split(/\s+/).filter(Boolean).length;
    const wpm = Math.round((words / elapsed) * 60);
    const accuracy = typed.length > 0
      ? Math.round(((typed.length - errors) / typed.length) * 100)
      : 0;

    onComplete({ wpm, accuracy, time: elapsed, errors });
  }, [duration, timeLeft, typed, errors, onComplete]);

  useEffect(() => {
    if (started && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) { finish(); return 0; }
          return t - 1;
        });
      }, 1000);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [started, finish]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (finished) return;

    if (!started && val.length > 0) setStarted(true);

    // Count errors
    let errCount = 0;
    for (let i = 0; i < val.length; i++) {
      if (val[i] !== text[i]) errCount++;
    }
    setErrors(errCount);
    setTyped(val);

    // Auto-finish when text complete
    if (val === text) finish();
  };

  const progress = ((duration - timeLeft) / duration) * 100;
  const currentWPM = started
    ? Math.round((typed.trim().split(/\s+/).filter(Boolean).length / Math.max(duration - timeLeft, 1)) * 60)
    : 0;

  const modes: { value: TestMode; label: string; icon: string }[] = [
    { value: "words", label: "Words", icon: "Aa" },
    { value: "quote", label: "Quote", icon: "❝" },
    { value: "code", label: "Code", icon: "</>" },
  ];

  const durations: TestDuration[] = [15, 30, 60];

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Mode */}
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}>
          {modes.map((m) => (
            <button
              key={m.value}
              onClick={() => setMode(m.value)}
              className="px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200"
              style={{
                fontFamily: "Syne, sans-serif",
                background: mode === m.value ? "var(--accent)" : "transparent",
                color: mode === m.value ? "white" : "var(--muted)",
              }}
            >
              {m.icon} {m.label}
            </button>
          ))}
        </div>

        {/* Duration */}
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}>
          {durations.map((d) => (
            <button
              key={d}
              onClick={() => setDuration(d)}
              className="px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200"
              style={{
                fontFamily: "Syne, sans-serif",
                background: duration === d ? "var(--accent)" : "transparent",
                color: duration === d ? "white" : "var(--muted)",
              }}
            >
              {d}s
            </button>
          ))}
        </div>
      </div>

      {/* Timer + Live WPM */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="text-4xl font-black tabular-nums"
            style={{
              fontFamily: "Syne, sans-serif",
              color: timeLeft <= 5 && started ? "var(--accent2)" : "var(--accent)",
              animation: timeLeft <= 5 && started ? "countDown 1s ease infinite" : "none",
            }}
          >
            {timeLeft}
          </div>
          <div className="text-sm" style={{ color: "var(--muted)" }}>seconds</div>
        </div>
        {started && (
          <div className="text-right">
            <div className="text-2xl font-black" style={{ fontFamily: "Syne, sans-serif", color: "var(--accent3)" }}>
              {currentWPM}
            </div>
            <div className="text-xs" style={{ color: "var(--muted)" }}>WPM live</div>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="h-1 rounded-full overflow-hidden" style={{ background: "var(--surface2)" }}>
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${progress}%`,
            background: timeLeft <= 5 ? "var(--accent2)" : "linear-gradient(90deg, var(--accent), var(--accent3))",
          }}
        />
      </div>

      {/* Text Display */}
      <div
        className="glass rounded-2xl p-6 cursor-text relative"
        onClick={() => inputRef.current?.focus()}
        style={{ minHeight: 140 }}
      >
        <div className="typing-area flex flex-wrap gap-x-1 gap-y-1">
          {text.split("").map((char, i) => {
            let cls = "char-default";
            if (i < typed.length) {
              cls = typed[i] === char ? "char-correct" : "char-wrong";
            } else if (i === typed.length) {
              cls = "char-current";
            }
            return (
              <span key={i} className={cls}>
                {char === " " ? "\u00A0" : char}
              </span>
            );
          })}
        </div>

        {/* Click to start hint */}
        {!started && !finished && (
          <div
            className="absolute inset-0 flex items-center justify-center rounded-2xl"
            style={{ background: "rgba(9,9,15,0.6)", backdropFilter: "blur(4px)" }}
          >
            <p className="text-sm font-semibold" style={{ color: "var(--muted)", fontFamily: "Syne, sans-serif" }}>
              Click here and start typing...
            </p>
          </div>
        )}
      </div>

      {/* Hidden input */}
      <input
        ref={inputRef}
        value={typed}
        onChange={handleInput}
        disabled={finished}
        className="sr-only"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
      />

      {/* Bottom Controls */}
      <div className="flex items-center justify-between">
        <div className="flex gap-4 text-sm" style={{ color: "var(--muted)" }}>
          <span>Errors: <span style={{ color: errors > 0 ? "var(--accent2)" : "var(--accent3)", fontWeight: 600 }}>{errors}</span></span>
          <span>Chars: <span style={{ color: "var(--text)", fontWeight: 600 }}>{typed.length}</span></span>
        </div>
        <button
          onClick={reset}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200"
          style={{
            fontFamily: "Syne, sans-serif",
            background: "var(--surface2)",
            border: "1px solid var(--border)",
            color: "var(--muted)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
            (e.currentTarget as HTMLElement).style.color = "var(--accent)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
            (e.currentTarget as HTMLElement).style.color = "var(--muted)";
          }}
        >
          ↺ Restart
        </button>
      </div>
    </div>
  );
}