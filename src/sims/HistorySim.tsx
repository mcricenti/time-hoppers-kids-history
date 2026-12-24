import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, RotateCcw, Volume2 } from 'lucide-react';
import type { AgeMode, SimId } from '../types/history';
import { playCorrect, playTap } from '../utils/sound';
import { speak } from '../utils/speech';
import { getSimQuestion } from '../utils/freshQuestions';
import { QuestionCard } from '../components/QuestionCard';
import { ReadAlong } from '../components/ReadAlong';
import { H, W } from './art';
import { SIMS } from './index';
import { clamp, type SimAction } from './types';

interface HistorySimProps {
  simId: SimId;
  ageMode: AgeMode;
  soundEnabled: boolean;
  /** Read each new line aloud as the child plays. */
  autoNarrate: boolean;
  /** Called before the sim makes noise, so a story being read can stop first. */
  onInteract?: () => void;
  /** End with one question from memory. Lessons ask it themselves once the scene is out of sight. */
  askAtEnd?: boolean;
}

/** Finds the tappable part of the picture under a finger or mouse. */
function partAt(e: PointerEvent): string | null {
  // iPad Safari keeps sending move events to the first square touched, so look up what is under the finger.
  const el = document.elementFromPoint(e.clientX, e.clientY) ?? (e.target as Element);
  return el.closest('[data-act]')?.getAttribute('data-act') ?? null;
}

export function HistorySim({
  simId,
  ageMode,
  soundEnabled,
  autoNarrate,
  onInteract,
  askAtEnd = false,
}: HistorySimProps) {
  const sim = SIMS[simId];
  const words = ageMode === 'age5' ? 'age5' : 'age8';
  const [state, setState] = useState(sim.initial);
  // Once finished, keep the badge even if the child keeps playing.
  const [finished, setFinished] = useState(false);
  const [asking, setAsking] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const wasAsking = useRef(false);
  // Several pointer events can land before React redraws, so play from the latest state.
  const latest = useRef(state);
  const dragging = useRef(false);

  const caption = sim.say(state)[words];

  const play = (action: SimAction, quiet = false) => {
    const before = latest.current;
    const next = sim.reduce(before, action);
    if (next === before) return;
    latest.current = next;
    setState(next);
    onInteract?.();

    const nowDone = sim.isDone(next) && !finished;
    if (nowDone) setFinished(true);
    if (nowDone) playCorrect(soundEnabled);
    else if (!quiet) playTap(soundEnabled);

    const line = sim.say(next)[words];
    if (autoNarrate && line !== sim.say(before)[words]) speak(line);
  };

  const restart = () => {
    playTap(soundEnabled);
    onInteract?.();
    latest.current = sim.initial;
    setState(sim.initial);
    setFinished(false);
    if (autoNarrate) speak(sim.goal[words]);
  };

  // The question is shorter than the picture, so without this it opens above the screen.
  useEffect(() => {
    if (asking === wasAsking.current) return;
    wasAsking.current = asking;
    boxRef.current?.scrollIntoView?.({ block: 'start', behavior: 'smooth' });
  }, [asking]);

  const { Scene } = sim;
  const memoryQuestion = askAtEnd ? getSimQuestion(simId) : null;

  if (asking && memoryQuestion) {
    return (
      <div ref={boxRef} className="sim-question">
        <QuestionCard
          question={memoryQuestion}
          isAge5={ageMode === 'age5'}
          soundEnabled={soundEnabled}
          autoNarrate={autoNarrate}
          tag={`🧠 One question from memory: ${sim.title}`}
          missLine="Good try! Here is the answer."
          onContinue={() => setAsking(false)}
          onLookAgain={() => {
            setAsking(false);
            restart();
          }}
          lookAgainLabel="Play it again"
        />
      </div>
    );
  }

  return (
    <section ref={boxRef} className="sim-box" aria-label={sim.title}>
      <div className="sim-head">
        <h3 className="sim-title">
          <span className="sim-tag">Play Lab</span> {sim.emoji} {sim.title}
        </h3>
        <button
          type="button"
          className="mini-speak-btn sim-round-btn"
          aria-label="Read what to do aloud"
          onClick={() => {
            onInteract?.();
            speak(`${sim.goal[words]} ${caption}`);
          }}
        >
          <Volume2 size={20} />
        </button>
        <button type="button" className="mini-speak-btn sim-round-btn" aria-label="Start over" onClick={restart}>
          <RotateCcw size={20} />
        </button>
      </div>
      <p className="sim-goal">
        <ReadAlong text={sim.goal[words]} />
      </p>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className={`sim-stage ${sim.dragPicture ? 'sim-stage-drag' : ''}`}
        role="img"
        aria-label={caption}
        onPointerDown={(e) => {
          if (!sim.dragPicture) return;
          dragging.current = true;
          const id = partAt(e);
          if (id) play({ id });
        }}
        onPointerMove={(e) => {
          if (!sim.dragPicture || !dragging.current) return;
          const id = partAt(e);
          if (id) play({ id }, true);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        onPointerLeave={() => {
          dragging.current = false;
        }}
        onPointerCancel={() => {
          dragging.current = false;
        }}
        onClick={(e) => {
          if (sim.dragPicture) return;
          const id = (e.target as Element).closest('[data-act]')?.getAttribute('data-act');
          if (id) play({ id });
        }}
      >
        <Scene state={state} />
      </svg>

      <div className="sim-caption" aria-live="polite">
        {finished && <strong className="sim-done">⭐ {sim.doneLabel}</strong>}
        <span>
          <ReadAlong text={caption} />
        </span>
      </div>

      <div className="sim-controls">
        {sim.controls(state).map((c) =>
          c.kind === 'slider' ? (
            <div key={c.id} className="sim-slider-row">
              <button
                type="button"
                className="sim-arrow"
                aria-label={`${c.label}: back`}
                disabled={c.value <= c.min}
                onClick={() => play({ id: c.id, value: clamp(c.value - c.jump, c.min, c.max) })}
              >
                <ChevronLeft size={26} />
              </button>
              <span className="sim-slider-emoji" aria-hidden="true">{c.startEmoji}</span>
              <input
                type="range"
                className="sim-slider"
                aria-label={c.label}
                aria-valuetext={caption}
                min={c.min}
                max={c.max}
                step={c.step}
                value={c.value}
                onChange={(e) => play({ id: c.id, value: Number(e.target.value) }, true)}
              />
              <span className="sim-slider-emoji" aria-hidden="true">{c.endEmoji}</span>
              <button
                type="button"
                className="sim-arrow"
                aria-label={`${c.label}: forward`}
                disabled={c.value >= c.max}
                onClick={() => play({ id: c.id, value: clamp(c.value + c.jump, c.min, c.max) })}
              >
                <ChevronRight size={26} />
              </button>
            </div>
          ) : (
            <button
              key={c.id}
              type="button"
              className={`kid-btn ${c.tone ?? ''}`}
              disabled={c.disabled}
              onClick={() => play({ id: c.id })}
            >
              <span aria-hidden="true">{c.emoji}</span>
              <span>{c.label}</span>
            </button>
          ),
        )}
        {finished && memoryQuestion && (
          <button
            type="button"
            className="kid-btn gold"
            onClick={() => {
              playTap(soundEnabled);
              onInteract?.();
              setAsking(true);
            }}
          >
            <span>🧠 One last question!</span>
            <ArrowRight size={20} />
          </button>
        )}
        {finished && (
          <button type="button" className="kid-btn soft" onClick={restart}>
            <RotateCcw size={18} />
            <span>Play again</span>
          </button>
        )}
      </div>
    </section>
  );
}
