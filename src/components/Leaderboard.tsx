"use client";

import { TypingResult } from "@/lib/types";

interface LeaderboardProps {
  scores: TypingResult[];
  onClear: () => void;
}

const medals = ["🥇", "🥈", "🥉"];

export default function Leaderboard({ scores, onClear }: LeaderboardProps) {
  const sorted = [...scores].sort((a, b) => b.wpm - a.wpm).slice(0, 10);

  if (scores.length === 0) {
    return (
      <div className="glass rounded-3xl p-6 text-center">
        <div className="text-4xl mb-3">🏆</div>
        <p className="text-sm font-semibold" style={{ fontFamily: "Syne, sans-serif", color: "var(--muted)" }}>
          No scores yet. Complete a test to appear here!
        </p>
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-black text-base" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>
          🏆 Leaderboard
        </h3>
        <button
          onClick={onClear}
          className="text-xs px-3 py-1 rounded-lg transition-all duration-200"
          style={{ color: "var(--muted)", background: "var(--surface2)", border: "1px solid var(--border)" }}
        >
          Clear
        </button>
      </div>

      <div className="space-y-2">
        {sorted.map((score, i) => (
          <div
            key={i}
            className="leaderboard-row flex items-center gap-3 py-2.5 px-3 rounded-xl"
            style={{
              background: i === 0 ? "rgba(247,200,106,0.08)" : "var(--surface2)",
              border: `1px solid ${i === 0 ? "rgba(247,200,106,0.2)" : "var(--border)"}`,
              animationDelay: `${i * 0.05}s`,
              opacity: 0,
            }}
          >
            <span className="text-lg w-6 text-center flex-shrink-0">
              {i < 3 ? medals[i] : `${i + 1}`}
            </span>
            <span className="flex-1 text-sm font-semibold truncate" style={{ color: "var(--text)" }}>
              {score.name}
            </span>
            <span className="text-base font-black" style={{ fontFamily: "Syne, sans-serif", color: "var(--accent)" }}>
              {score.wpm}
            </span>
            <span className="text-xs" style={{ color: "var(--muted)" }}>WPM</span>
            <span className="text-xs ml-1" style={{ color: "var(--accent3)" }}>{score.accuracy}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}