export const WORD_BANK = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "it",
  "for", "not", "on", "with", "he", "as", "you", "do", "at", "this",
  "but", "his", "by", "from", "they", "we", "say", "her", "she", "or",
  "an", "will", "my", "one", "all", "would", "there", "their", "what",
  "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
  "when", "make", "can", "like", "time", "no", "just", "him", "know",
  "take", "people", "into", "year", "your", "good", "some", "could",
  "them", "see", "other", "than", "then", "now", "look", "only", "come",
  "its", "over", "think", "also", "back", "after", "use", "two", "how",
  "our", "work", "first", "well", "way", "even", "new", "want", "because",
  "any", "these", "give", "day", "most", "us", "great", "between", "need",
  "large", "often", "hand", "high", "place", "hold", "open", "seem", "together",
  "next", "white", "children", "begin", "got", "walk", "example", "ease",
  "paper", "group", "always", "music", "those", "both", "mark", "book",
  "letter", "until", "mile", "river", "car", "feet", "care", "second",
  "enough", "plain", "girl", "usual", "young", "ready", "above", "ever",
  "red", "list", "though", "feel", "talk", "bird", "soon", "body", "dog",
  "family", "direct", "pose", "leave", "song", "measure", "door", "product",
  "black", "short", "numeral", "class", "wind", "question", "happen", "complete",
];

export const QUOTES = [
  "The only way to do great work is to love what you do.",
  "In the middle of every difficulty lies opportunity.",
  "It does not matter how slowly you go as long as you do not stop.",
  "Life is what happens when you are busy making other plans.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "The best time to plant a tree was twenty years ago. The second best time is now.",
  "An unexamined life is not worth living.",
  "Spread love everywhere you go. Let no one ever come to you without leaving happier.",
];

export const CODE_SNIPPETS = [
  "const sum = (a, b) => a + b; console.log(sum(2, 3));",
  "function fibonacci(n) { return n <= 1 ? n : fibonacci(n-1) + fibonacci(n-2); }",
  "const arr = [1,2,3,4,5]; const doubled = arr.map(x => x * 2);",
  "async function fetchData(url) { const res = await fetch(url); return res.json(); }",
  "const obj = { name: 'Alice', age: 25 }; const { name, age } = obj;",
];

export function generateText(mode: string, count: number = 40): string {
  if (mode === "quote") {
    return QUOTES[Math.floor(Math.random() * QUOTES.length)];
  }
  if (mode === "code") {
    return CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)];
  }
  // words mode
  const shuffled = [...WORD_BANK].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).join(" ");
}