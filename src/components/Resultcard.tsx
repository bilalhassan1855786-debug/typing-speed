"use client";

import { TypingResult } from "@/lib/types";

interface ResultCardProps {
  result: Omit<TypingResult, "date" | "name">;
  onSave: (name: string) => void;
  onRetry: () => void;
}

export default function ResultCard({ result, onSave, onRetry }: ResultCardProps) {
  const getWPMLabel = (wpm: number) => {
    if (wpm >= 100) return { label: "Legendary", color: "#f7c86a", icon: "👑" };
    if (wpm >= 70)  return { label: "Expert",    color: "#7c6af7", icon: "⚡" };
    if (wpm >= 50)  return { label: "Advanced",  color: "#6af7c8", icon: "🚀" };
    if (wpm >= 30)  return { label: "Average",   color: "#6aa0f7", icon: "👍" };
    return { label: "Beginner", color: "#f7706a", icon: "🌱" };
  };

  const rank = getWPMLabel(result.wpm);

  return (
    <div className="result-card glass rounded-3xl p-8 space-y-6">
      {/* Rank */}
      <div className="text-center">
        <div className="text-5xl mb-2">{rank.icon}</div>
        <div
          className="text-sm font-bold mb-1"
          style={{ fontFamily: "Syne, sans-serif", color: "var(--muted)", letterSpacing: "0.1em" }}
        >
          RANK
        </div>
        <div className="text-3xl font-black" style={{ fontFamily: "Syne, sans-serif", color: rank.color }}>
          {rank.label}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "WPM", value: result.wpm, color: "var(--accent)", suffix: "" },
          { label: "Accuracy", value: result.accuracy, color: "var(--accent3)", suffix: "%" },
          { label: "Time", value: result.time, color: "var(--gold)", suffix: "s" },
          { label: "Errors", value: result.errors, color: result.errors > 0 ? "var(--accent2)" : "var(--accent3)", suffix: "" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="text-center py-4 rounded-2xl"
            style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}
          >
            <div
              className="text-3xl font-black"
              style={{ fontFamily: "Syne, sans-serif", color: stat.color }}
            >
              {stat.value}{stat.suffix}
            </div>
            <div className="text-xs mt-1" style={{ color: "var(--muted)", fontFamily: "Syne, sans-serif", letterSpacing: "0.06em" }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Save + Retry */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onRetry}
          className="py-3 rounded-2xl font-bold text-sm transition-all duration-200"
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
          ↺ Try Again
        </button>
        <button
          onClick={() => {
            const name = prompt("Enter your name for the leaderboard:") || "Anonymous";
            onSave(name);
          }}
          className="py-3 rounded-2xl font-bold text-sm text-white transition-all duration-200"
          style={{
            fontFamily: "Syne, sans-serif",
            background: "linear-gradient(135deg, var(--accent), #9b8af9)",
            boxShadow: "0 6px 20px rgba(124,106,247,0.3)",
          }}
        >
          🏆 Save Score
        </button>
      </div>
    </div>
  );
}