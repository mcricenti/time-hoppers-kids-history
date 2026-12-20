/**
 * Small Flesch–Kincaid grade-level estimator used by tests to keep story text
 * readable for an 8-year-old. It is an estimate, good for spotting text that is
 * far too hard, not a precise score.
 */

function countSyllables(rawWord: string): number {
  const word = rawWord.toLowerCase().replace(/[^a-z]/g, '');
  if (!word) return 0;
  if (word.length <= 3) return 1;
  const trimmed = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  const groups = trimmed.match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

export interface TextStats {
  words: number;
  sentences: number;
  syllables: number;
}

export function textStats(text: string): TextStats {
  // Treat numbers like "1,139" or "24,200" as one short word.
  const cleaned = text.replace(/(\d),(\d)/g, '$1$2');
  const words = cleaned.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w));
  const sentenceMarks = cleaned.match(/[.!?]+(?=\s|$|["'”’)])/g);
  const sentences = Math.max(1, sentenceMarks ? sentenceMarks.length : 1);
  const syllables = words.reduce((sum, w) => sum + (/^\d/.test(w) ? 2 : countSyllables(w)), 0);
  return { words: words.length, sentences, syllables };
}

export function fleschKincaidGrade(text: string): number {
  const { words, sentences, syllables } = textStats(text);
  if (words === 0) return 0;
  return 0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59;
}
