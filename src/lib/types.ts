export interface TypingResult {
  wpm: number;
  accuracy: number;
  time: number;
  errors: number;
  date: string;
  name: string;
}

export type TestDuration = 15 | 30 | 60;
export type TestMode = "words" | "quote" | "code";