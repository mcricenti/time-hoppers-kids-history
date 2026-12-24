import { Fragment, useMemo, useSyncExternalStore } from 'react';
import {
  cleanTextForSpeech,
  findPhrase,
  getReading,
  splitWords,
  subscribeReading,
} from '../utils/readAlong';

/** Shows text and lights up each word while it is being read aloud. */
export function ReadAlong({ text }: { text: string }) {
  const reading = useSyncExternalStore(subscribeReading, getReading, getReading);

  // What is on screen, and which spoken word each piece starts at ("a—b" is spoken as two words).
  const pieces = useMemo(() => {
    let at = 0;
    return text.split(/(\s+)/).map((piece) => {
      const spoken = splitWords(cleanTextForSpeech(piece)).length;
      const from = at;
      at += spoken;
      return { piece, from, to: at };
    });
  }, [text]);

  const spokenWords = reading?.words;
  const start = useMemo(
    () => (spokenWords ? findPhrase(spokenWords, splitWords(cleanTextForSpeech(text))) : -1),
    [spokenWords, text],
  );
  const now = reading && start >= 0 ? reading.index - start : -1;

  return (
    <>
      {pieces.map(({ piece, from, to }, i) =>
        now >= from && now < to ? (
          <mark key={i} className="word-now">
            {piece}
          </mark>
        ) : (
          <Fragment key={i}>{piece}</Fragment>
        ),
      )}
    </>
  );
}
