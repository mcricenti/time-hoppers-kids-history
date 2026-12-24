import { afterEach, describe, expect, it } from 'vitest';
import {
  cleanTextForSpeech,
  endReading,
  estimateWordIndex,
  findPhrase,
  getReading,
  setReadingWord,
  splitWords,
  startReading,
  wordIndexAtChar,
} from './readAlong';

describe('reading along', () => {
  afterEach(() => endReading());

  it('turns voice positions into words', () => {
    const text = cleanTextForSpeech('The big ship sailed.');
    expect(wordIndexAtChar(text, 0)).toBe(0);
    expect(wordIndexAtChar(text, 4)).toBe(1);
    expect(wordIndexAtChar(text, 6)).toBe(1);
    expect(wordIndexAtChar(text, 8)).toBe(2);
    expect(wordIndexAtChar(text, 13)).toBe(3);
  });

  it('finds the story inside "title. story", and only whole phrases', () => {
    const spoken = splitWords(cleanTextForSpeech('Splash!. The wind spins them. They turn!'));
    expect(findPhrase(spoken, splitWords('Splash!'))).toBe(0);
    expect(findPhrase(spoken, splitWords('The wind spins them. They turn!'))).toBe(1);
    // The answer choice "The wind" must not light up while the explanation is read.
    expect(findPhrase(spoken, splitWords('The wind'))).toBe(-1);
  });

  it('moves forward from the first word to the last when a voice reports only time', () => {
    const words = splitWords('Titanic was almost three football fields long. Wow!');
    let last = 0;
    for (let f = 0; f <= 1; f += 0.02) {
      const index = estimateWordIndex(words, f);
      expect(index).toBeGreaterThanOrEqual(last);
      last = index;
    }
    expect(estimateWordIndex(words, 0)).toBe(0);
    expect(estimateWordIndex(words, 1)).toBe(words.length - 1);
  });

  it('ignores an old voice after a new one starts', () => {
    const first = startReading('one two three');
    const second = startReading('four five six');
    setReadingWord(first, 2);
    expect(getReading()?.index).toBe(-1);
    endReading(first);
    setReadingWord(second, 1);
    expect(getReading()).toEqual({ words: ['four', 'five', 'six'], index: 1 });
  });
});
