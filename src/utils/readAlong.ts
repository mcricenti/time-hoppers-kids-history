/**
 * Keeps track of which word is being read aloud, so the words on screen can light up in time.
 * speech.ts reports the words; <ReadAlong> shows them.
 */

export interface Reading {
  /** The words being spoken, in order. */
  words: string[];
  /** The word being said right now, or -1 before the voice starts. */
  index: number;
}

let current: Reading | null = null;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

export function subscribeReading(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getReading(): Reading | null {
  return current;
}

/** Strips markdown/symbol clutter so TTS reads sentences naturally for kids. */
export function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/[`*_~]/g, '')
    .replace(/•/g, ' dot ')
    .replace(/—/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function splitWords(cleaned: string): string[] {
  return cleaned.split(/\s+/).filter(Boolean);
}

/** Starts a new reading. The returned object is that reading's ticket for the calls below. */
export function startReading(cleaned: string): string[] {
  const words = splitWords(cleaned);
  current = { words, index: -1 };
  emit();
  return words;
}

export function setReadingWord(ticket: string[], index: number): void {
  if (current?.words !== ticket || current.index === index) return;
  current = { words: ticket, index };
  emit();
}

/** Ends one reading (or whichever is going on, with no ticket). */
export function endReading(ticket?: string[]): void {
  if (!current || (ticket && current.words !== ticket)) return;
  current = null;
  emit();
}

/** Turns the character position a speech voice reports into a word number. */
export function wordIndexAtChar(cleaned: string, charIndex: number): number {
  const before = cleaned.slice(0, Math.max(0, charIndex));
  const count = splitWords(before).length;
  // Mid-word positions belong to the word they are in.
  return before.length > 0 && !/\s$/.test(before) ? Math.max(0, count - 1) : count;
}

/** About how long each word takes to say: longer words take longer, and sentence ends pause. */
function wordWeight(word: string): number {
  const pause = /[.!?]["”’)]*$/.test(word) ? 7 : /[,:;]["”’)]*$/.test(word) ? 3 : 0;
  return word.length + 2 + pause;
}

/** Best guess at the word being said when a voice only tells us how far along it is (0 to 1). */
export function estimateWordIndex(words: string[], fraction: number): number {
  const total = words.reduce((sum, w) => sum + wordWeight(w), 0);
  const target = Math.min(1, Math.max(0, fraction)) * total;
  let sum = 0;
  for (let i = 0; i < words.length; i += 1) {
    sum += wordWeight(words[i]);
    if (target < sum) return i;
  }
  return words.length - 1;
}

/** Best guess at how long a voice will take to read these words, in milliseconds. */
export function estimateReadingMs(words: string[], rate: number): number {
  return (words.reduce((sum, w) => sum + wordWeight(w), 0) * 58) / rate;
}

const bare = (word: string): string => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const endsPhrase = (word: string | undefined): boolean =>
  word === undefined || /[.!?:,]["”’)]*$/.test(word);

/**
 * Where a piece of on-screen text sits inside the words being spoken, or -1.
 * It must be a whole phrase, so the answer "The wind" doesn't light up while
 * "The wind spins them" is being read.
 */
export function findPhrase(spoken: string[], phrase: string[]): number {
  if (phrase.length === 0 || phrase.length > spoken.length) return -1;
  const want = phrase.map(bare);
  for (let start = 0; start + want.length <= spoken.length; start += 1) {
    if (!want.every((w, i) => w === bare(spoken[start + i]))) continue;
    const end = start + want.length - 1;
    if (endsPhrase(spoken[start - 1]) && (end === spoken.length - 1 || endsPhrase(spoken[end]))) {
      return start;
    }
  }
  return -1;
}
