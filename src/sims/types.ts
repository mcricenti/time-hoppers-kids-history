import type { ReactNode } from 'react';
import type { SimId } from '../types/history';

/** What the child just did: tapped a button (or part of the picture), or moved a slider to `value`. */
export interface SimAction {
  id: string;
  value?: number;
}

export type SimControl =
  | {
      kind: 'button';
      id: string;
      emoji: string;
      label: string;
      tone?: 'gold' | 'green' | 'soft';
      disabled?: boolean;
    }
  | {
      kind: 'slider';
      id: string;
      label: string;
      min: number;
      max: number;
      step: number;
      value: number;
      /** How far the big arrow buttons move the slider. */
      jump: number;
      startEmoji: string;
      endEmoji: string;
    };

export interface SimWords {
  age8: string;
  age5: string;
}

/**
 * One playable simulation. Everything is a pure function of `state`, so the picture,
 * the words, and the controls can never disagree, and each sim can be tested without a browser.
 *
 * Any SVG element in `Scene` with a `data-act="x"` attribute acts like a button with id "x".
 */
export interface SimDef<S> {
  id: SimId;
  emoji: string;
  title: string;
  /** One line that says what to do. Read aloud after the story. */
  goal: SimWords;
  initial: S;
  reduce: (state: S, action: SimAction) => S;
  controls: (state: S) => SimControl[];
  say: (state: S) => SimWords;
  isDone: (state: S) => boolean;
  /** Shown once the child reaches the end. */
  doneLabel: string;
  Scene: (props: { state: S }) => ReactNode;
  /** True when a finger can be dragged across the picture (like brushing away sand). */
  dragPicture?: boolean;
}

// The registry holds sims with different state shapes.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnySim = SimDef<any>;

/** Keeps a number between two limits. */
export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}
