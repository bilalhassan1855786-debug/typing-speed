"use client";

import { useState } from "react";
import TypingTest from "../components/TypingTest";
import ResultCard from "@/components/ResultCard";
import Leaderboard from "@/components/Leaderboard";
import { TypingResult } from "@/lib/types";

export default function Home() {
  const [result, setResult] = useState<Omit<TypingResult, "date" | "name"> | null>(null);
  const [leaderboard, setLeaderboard] = useState<TypingResult[]>([]);
  const [showResult, setShowResult] = useState(false);

  const handleComplete = (r: Omit<TypingResult, "date" | "name">) => {
    setResult(r);
    setShowResult(true);
  };

  const handleSave = (name: string) => {
    if (!result) return;
    const newEntry: TypingResult = {
      ...result,
      name,
      date: new Date().toLocaleDateString(),
    };
    setLeaderboard((prev) => [...prev, newEntry]);
    setShowResult(false);
    setResult(null);
  };

  const handleRetry = () => {
    setShowResult(false);
    setResult(null);
  };

  return (
    <>
      {/* Background */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at 15% 20%, rgba(124,106,247,0.1) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 85% 80%, rgba(106,247,200,0.06) 0%, transparent 60%)
          `,
        }}
      />

      <div className="relative z-10 min-h-screen py-10 px-4">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-2">
            <span className="shimmer-text">TypeRacer</span>
          </h1>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            Test your speed. Beat your record. Climb the leaderboard. ⌨️
          </p>
        </header>

        <main className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Typing Area */}
            <div className="lg:col-span-2">
              {showResult && result ? (
                <ResultCard result={result} onSave={handleSave} onRetry={handleRetry} />
              ) : (
                <div className="glass rounded-3xl p-6">
                  <TypingTest onComplete={handleComplete} />
                </div>
              )}
            </div>

            {/* Leaderboard */}
            <div className="lg:col-span-1">
              <Leaderboard
                scores={leaderboard}
                onClear={() => setLeaderboard([])}
              />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}