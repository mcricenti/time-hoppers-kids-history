import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, BookOpen, CheckCircle, HelpCircle, Volume2 } from 'lucide-react';
import type { OrderItem, QuizQuestion } from '../types/history';
import { ReadAlong } from './ReadAlong';
import { speak, stopSpeaking } from '../utils/speech';
import { playCorrect, playTap, playTryAgain, unlockAudio } from '../utils/sound';
import { getThinkCues, getThinkLine, REVEAL_LINE } from '../utils/thinkFirst';

interface QuestionCardProps {
  question: QuizQuestion;
  isAge5: boolean;
  soundEnabled: boolean;
  autoNarrate: boolean;
  /** Small label over the question, like "Mastery Check 2 of 4". */
  tag: string;
  /** The world this question is about, shown and read aloud when worlds are mixed. */
  world?: string;
  /** After several misses: show the answer, and let the child say it and tap it. */
  together?: boolean;
  /** What to say after a miss. */
  missLine: string;
  /** `hadSlip` is true when a matching game was finished with a wrong tap along the way. */
  onAnswer?: (isCorrect: boolean, hadSlip: boolean) => void;
  onContinue: () => void;
  /** Offered after a miss, to go back to the story or simulation. */
  onLookAgain?: () => void;
  lookAgainLabel?: string;
  /** Extra line in the answer box, like the review stars. */
  answerNote?: ReactNode;
}

function shuffle<T extends { id: string }>(items: T[], avoidSameOrder: boolean): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (avoidSameOrder && copy.length > 1 && copy.every((item, i) => item.id === items[i].id)) {
    return copy.reverse();
  }
  return copy;
}

/**
 * One question. The child first answers from memory, out loud or typed, and only then sees the
 * choices. Give it a new `key` for each question so it starts fresh.
 */
export function QuestionCard({
  question,
  isAge5,
  soundEnabled,
  autoNarrate,
  tag,
  world,
  together = false,
  missLine,
  onAnswer,
  onContinue,
  onLookAgain,
  lookAgainLabel = 'Look again',
  answerNote,
}: QuestionCardProps) {
  const [showChoices, setShowChoices] = useState(together);
  const [idea, setIdea] = useState('');
  const [result, setResult] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);

  const [options] = useState(() => shuffle(question.options ?? [], false));
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [order, setOrder] = useState<OrderItem[]>(() => shuffle(question.orderItems ?? [], true));

  const [rightCards] = useState(() => shuffle(question.matchPairs ?? [], true));
  const [leftId, setLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [hadSlip, setHadSlip] = useState(false);
  // Little fingers double-tap. Ignore taps for a moment after new buttons appear under them.
  const freshSince = useRef(Date.now());
  const tooSoon = () => Date.now() - freshSince.current < 450;
  const choicesRef = useRef<HTMLDivElement | null>(null);

  const prompt = isAge5 ? question.promptAge5 : question.promptAge8;
  const hint = isAge5 ? question.hintAge5 : question.hintAge8;
  const explanation = isAge5 ? question.explanationAge5 : question.explanationAge8;
  const thinkLine = getThinkLine(question, isAge5);
  const thinkCues = getThinkCues(question, order, isAge5);
  const rightOption = question.options?.find((o) => o.id === question.correctOptionId);
  const togetherLine = `The answer is: ${
    (isAge5 ? rightOption?.labelAge5 : rightOption?.labelAge8) ?? ''
  }. Say it out loud, then tap it!`;
  // The cards are read out too, since a five-year-old can't read them yet.
  const askAloud = together
    ? `${prompt} ${togetherLine}`
    : [world && `${world}.`, prompt, ...thinkCues.map((cue) => `${cue.label}.`), thinkLine]
        .filter(Boolean)
        .join(' ');
  const revealLine = REVEAL_LINE[question.type];
  const typedIdea = idea.trim();
  const readsAloud = isAge5 || autoNarrate;

  // Read the question aloud, for both kids, so they can play on their own.
  useEffect(() => {
    if (autoNarrate) speak(askAloud);
    return stopSpeaking;
    // Only on arrival: reordering the cards later must not start the reading again.
  }, [prompt, thinkLine, autoNarrate]);

  // Keep the choices in view when the iPad keyboard closes.
  useEffect(() => {
    if (showChoices) choicesRef.current?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
  }, [showChoices]);

  const reveal = (withHint = false) => {
    if (tooSoon()) return;
    freshSince.current = Date.now();
    unlockAudio();
    playTap(soundEnabled);
    setShowChoices(true);
    if (withHint && hint) setShowHint(true);
    if (autoNarrate) speak(withHint && hint ? `${hint} ${revealLine}` : revealLine);
    else stopSpeaking();
  };

  const pick = (id: string, isCorrect: boolean) => {
    if (tooSoon()) return;
    setPickedId(id);
    finish(isCorrect);
  };

  const finish = (isCorrect: boolean, slipped = false) => {
    stopSpeaking();
    setResult(isCorrect);
    if (isCorrect) playCorrect(soundEnabled);
    else playTryAgain(soundEnabled);
    onAnswer?.(isCorrect, slipped);
  };

  const moveItem = (idx: number, by: -1 | 1) => {
    playTap(soundEnabled);
    setOrder((prev) => {
      const next = [...prev];
      [next[idx], next[idx + by]] = [next[idx + by], next[idx]];
      return next;
    });
  };

  const tapRight = (pairId: string) => {
    if (!leftId || result !== null || matchedIds.includes(pairId)) return;
    if (leftId !== pairId) {
      playTryAgain(soundEnabled);
      setHadSlip(true);
      setWrongFlash(pairId);
      window.setTimeout(() => setWrongFlash(null), 550);
      return;
    }
    const next = [...matchedIds, pairId];
    setMatchedIds(next);
    setLeftId(null);
    setWrongFlash(null);
    if (next.length === question.matchPairs?.length) finish(true, hadSlip);
    else playCorrect(soundEnabled);
  };

  const optionClass = (isPicked: boolean, isRight: boolean) => {
    if (result === null) return 'option-btn';
    if (isRight) return 'option-btn correct';
    return isPicked ? 'option-btn wrong' : 'option-btn';
  };

  return (
    <section className="quiz-box">
      <div className="question-head">
        <span className="due-pill question-tag">
          {tag}
          {world ? ` • ${world}` : ''}
        </span>
        <div className="question-tools">
          {hint && showChoices && !together && result === null && (
            <button
              type="button"
              className="kid-btn soft question-tool"
              onClick={() => {
                playTap(soundEnabled);
                setShowHint((v) => !v);
              }}
            >
              <HelpCircle size={17} />
              <span>{showHint ? 'Hide Clue' : 'Need a Clue?'}</span>
            </button>
          )}
          <button
            type="button"
            className="kid-btn soft question-tool"
            onClick={() => speak(showChoices && !together ? prompt : askAloud)}
          >
            <Volume2 size={18} />
            <span>Read Question</span>
          </button>
        </div>
      </div>

      <h2 className="quiz-prompt">
        <ReadAlong text={prompt} />
      </h2>

      {!showChoices && (
        <form
          className="think-first"
          onSubmit={(e) => {
            e.preventDefault();
            if (typedIdea) reveal();
          }}
        >
          <p className="think-line">
            <span aria-hidden="true">{isAge5 ? '🗣️' : '💭'}</span>
            <span>
              <ReadAlong text={thinkLine} />
            </span>
          </p>

          {thinkCues.length > 0 && (
            <ul className="think-cues">
              {thinkCues.map((cue) => (
                <li key={cue.id}>
                  <span aria-hidden="true">{cue.emoji}</span>
                  <span>
                    <ReadAlong text={cue.label} />
                  </span>
                  {readsAloud && (
                    <button
                      type="button"
                      className="think-cue-speak"
                      aria-label={`Read card: ${cue.label}`}
                      onClick={() => speak(cue.label)}
                    >
                      <Volume2 size={18} />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}

          {!isAge5 && (
            <div className="think-type">
              <input
                type="text"
                className="think-input"
                aria-label="Type your answer"
                placeholder="Type your answer"
                value={idea}
                maxLength={140}
                autoComplete="off"
                enterKeyHint="done"
                onChange={(e) => setIdea(e.target.value)}
              />
              <button type="submit" className="kid-btn" disabled={!typedIdea}>
                <span>That’s my answer</span>
              </button>
            </div>
          )}

          <div className="think-buttons">
            <button
              type="button"
              className={`kid-btn ${isAge5 ? 'green' : 'soft'}`}
              onClick={() => reveal()}
            >
              <span>{isAge5 ? '🗣️ I said it!' : '🗣️ I said it out loud'}</span>
            </button>
            <button type="button" className="kid-btn soft" onClick={() => reveal(true)}>
              <span>🤔 I’m not sure yet</span>
            </button>
          </div>
        </form>
      )}

      {showChoices && (
        <div ref={choicesRef}>
          {result === null && (
            <p className="reveal-line">
              {typedIdea && <span className="idea-chip">You wrote: {typedIdea}</span>}
              <span>
                <ReadAlong text={together ? togetherLine : revealLine} />
              </span>
            </p>
          )}

          {showHint && hint && result === null && (
            <div className="fun-fact-box" style={{ marginBottom: 14 }}>
              🕵️ Clue: <ReadAlong text={hint} />
            </div>
          )}

          {question.type === 'multiple-choice' && (
            <div className="options-stack">
              {options.map((opt) => {
                const label = isAge5 ? opt.labelAge5 : opt.labelAge8;
                return (
                  <div key={opt.id} style={{ display: 'flex', gap: 8, alignItems: 'stretch' }}>
                    <button
                      type="button"
                      className={optionClass(pickedId === opt.id, opt.id === question.correctOptionId)}
                      disabled={result !== null}
                      onClick={() => pick(opt.id, opt.id === question.correctOptionId)}
                    >
                      <span className="option-emoji">{opt.emoji}</span>
                      <span>
                        <ReadAlong text={label} />
                      </span>
                    </button>
                    {readsAloud && (
                      <button
                        type="button"
                        className="option-speak-btn"
                        aria-label={`Read choice: ${label}`}
                        onClick={() => speak(label)}
                      >
                        <Volume2 size={20} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {question.type === 'true-false' && (
            <div className="tf-grid">
              {[
                { id: 'fact', value: true, label: 'FACT! (True)', emoji: '✅' },
                { id: 'fib', value: false, label: 'FIB! (False)', emoji: '🙅' },
              ].map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  className={optionClass(pickedId === choice.id, choice.value === question.correctBool)}
                  style={{ justifyContent: 'center' }}
                  disabled={result !== null}
                  onClick={() => pick(choice.id, choice.value === question.correctBool)}
                >
                  <span className="option-emoji">{choice.emoji}</span>
                  <span>{choice.label}</span>
                </button>
              ))}
            </div>
          )}

          {question.type === 'order' && (
            <div className="options-stack">
              {order.map((item, idx) => (
                <div key={item.id} className="order-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span className="order-number">{idx + 1}</span>
                    <span style={{ fontSize: '1.5rem' }}>{item.emoji}</span>
                    <span style={{ fontWeight: 800, fontSize: '1.04rem' }}>
                      {isAge5 ? item.labelAge5 : item.labelAge8}
                    </span>
                  </div>
                  {result === null && (
                    <div className="order-arrows">
                      <button
                        type="button"
                        className="arrow-btn"
                        aria-label="Move earlier"
                        disabled={idx === 0}
                        onClick={() => moveItem(idx, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="arrow-btn"
                        aria-label="Move later"
                        disabled={idx === order.length - 1}
                        onClick={() => moveItem(idx, 1)}
                      >
                        ↓
                      </button>
                    </div>
                  )}
                </div>
              ))}
              {result === null && (
                <button
                  type="button"
                  className="kid-btn gold"
                  onClick={() => {
                    if (tooSoon()) return;
                    finish((question.orderItems ?? []).every((item, i) => order[i]?.id === item.id));
                  }}
                >
                  <CheckCircle size={20} />
                  <span>Check My Order!</span>
                </button>
              )}
            </div>
          )}

          {question.type === 'match' && (
            <div className="match-grid">
              <div className="match-col">
                {(question.matchPairs ?? []).map((pair) => (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={matchedIds.includes(pair.id)}
                    className={`match-card ${
                      matchedIds.includes(pair.id) ? 'matched' : leftId === pair.id ? 'selected' : ''
                    }`}
                    onClick={() => {
                      playTap(soundEnabled);
                      setLeftId(pair.id);
                    }}
                  >
                    <span style={{ fontSize: '1.45rem' }}>{pair.leftEmoji}</span>
                    <span>{isAge5 ? pair.leftAge5 : pair.leftAge8}</span>
                  </button>
                ))}
              </div>
              <div className="match-col">
                {rightCards.map((pair) => (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={matchedIds.includes(pair.id) || !leftId}
                    className={`match-card ${matchedIds.includes(pair.id) ? 'matched' : ''} ${
                      wrongFlash === pair.id ? 'wrong' : ''
                    }`}
                    onClick={() => tapRight(pair.id)}
                  >
                    <span>{isAge5 ? pair.rightAge5 : pair.rightAge8}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {result !== null && (
        <div className={`feedback-banner ${result ? 'ok' : 'retry'}`} aria-live="polite">
          <div className="answer-head">
            <div style={{ fontSize: '1.15rem' }}>{result ? together ? '🌟 You said it! We will practice it again tomorrow.' : '🌟 Awesome Memory!' : `💛 ${missLine}`}</div>
            {answerNote}
          </div>

          {typedIdea && <div className="idea-check">You wrote: {typedIdea}</div>}
          <div>
            <ReadAlong text={explanation} />
          </div>

          <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="kid-btn green" onClick={onContinue}>
              <span>Continue</span>
              <ArrowRight size={20} />
            </button>
            {!result && onLookAgain && (
              <button type="button" className="kid-btn gold" onClick={onLookAgain}>
                <BookOpen size={18} />
                <span>{lookAgainLabel}</span>
              </button>
            )}
            {readsAloud && (
              <button type="button" className="kid-btn soft" onClick={() => speak(explanation)}>
                <Volume2 size={18} />
                <span>Hear Why</span>
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
