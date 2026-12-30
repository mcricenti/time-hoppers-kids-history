import fs from 'node:fs';
import path from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SIM_QUESTIONS } from '../data/fresh/simQuestions';
import { SEGMENTS } from '../data/segments';
import type { SimId } from '../types/history';
import { fleschKincaidGrade } from '../utils/readability';
import { MOON_TIMES } from './apollo';
import { DEMOS } from './demos.fixture';
import { HistorySim } from './HistorySim';
import { SIMS, getWorldSim } from './index';
import type { AnySim, SimAction } from './types';

const IDS = Object.keys(SIMS) as SimId[];

/** Every state from the start to the end of the demo. */
function playThrough(sim: AnySim, actions: SimAction[]) {
  const states = [sim.initial];
  for (const a of actions) states.push(sim.reduce(states[states.length - 1], a));
  return states;
}

function draw(sim: AnySim, state: unknown): string {
  const { Scene } = sim;
  return renderToStaticMarkup(
    <svg>
      <Scene state={state} />
    </svg>,
  );
}

describe('Play Lab simulations', () => {
  it('has one memory question for every simulation', () => {
    expect(Object.keys(SIM_QUESTIONS).sort()).toEqual([...IDS].sort());
  });

  it('gives every world exactly one, on a story slide', () => {
    const placed = SEGMENTS.map((seg) => {
      const ids = seg.missions.flatMap((m) => m.slides.flatMap((s) => (s.simId ? [s.simId] : [])));
      expect(ids, seg.id).toHaveLength(1);
      expect(getWorldSim(seg)?.id, seg.id).toBe(ids[0]);
      return ids[0];
    });
    expect([...placed].sort()).toEqual([...IDS].sort());
  });

  for (const id of IDS) {
    const sim = SIMS[id];
    describe(id, () => {
      const states = playThrough(sim, DEMOS[id]);

      it('can be played from start to finish', () => {
        expect(sim.id).toBe(id);
        expect(sim.isDone(sim.initial)).toBe(false);
        expect(states.some((s) => sim.isDone(s))).toBe(true);
      });

      it('changes the picture on every move, with no broken numbers', () => {
        const pictures = states.map((s) => draw(sim, s));
        pictures.forEach((p, i) => {
          expect(p).not.toMatch(/NaN|undefined|Infinity/);
          const moved = i > 0 && JSON.stringify(states[i]) !== JSON.stringify(states[i - 1]);
          // Choosing how hard to push on the Moon only shows once you jump.
          if (moved && DEMOS[id][i - 1].id !== 'power') expect(p, `step ${i}`).not.toBe(pictures[i - 1]);
        });
      });

      it('does something for every button and every tappable part of the picture', () => {
        for (const s of states) {
          const parts = [...draw(sim, s).matchAll(/data-act="([^"]+)"/g)].map((m) => m[1]);
          const buttons = sim.controls(s).flatMap((c) => (c.kind === 'button' && !c.disabled ? [c.id] : []));
          for (const a of [...parts, ...buttons]) {
            // Counting twice or drilling past the end may change nothing, but it must never throw.
            expect(() => sim.reduce(s, { id: a })).not.toThrow();
          }
          const canMove =
            sim.controls(s).some((c) => c.kind === 'slider') || buttons.some((b) => sim.reduce(s, { id: b }) !== s);
          expect(canMove || sim.isDone(s), JSON.stringify(s)).toBe(true);
        }
      });

      it('keeps sliders inside their limits', () => {
        for (const s of states) {
          for (const c of sim.controls(s)) {
            if (c.kind !== 'slider') continue;
            expect(c.value).toBeGreaterThanOrEqual(c.min);
            expect(c.value).toBeLessThanOrEqual(c.max);
            for (const value of [c.min - 50, c.max + 50]) {
              const next = sim.controls(sim.reduce(s, { id: c.id, value })).find((x) => x.id === c.id);
              if (next?.kind === 'slider') {
                expect(next.value).toBeGreaterThanOrEqual(c.min);
                expect(next.value).toBeLessThanOrEqual(c.max);
              }
            }
          }
        }
      });

      it('uses words each child can follow', () => {
        const lines = [sim.goal, ...states.map((s) => sim.say(s))];
        for (const { age8, age5 } of lines) {
          expect(age8.length).toBeGreaterThan(15);
          expect(age5.length).toBeGreaterThan(8);
          expect(age5.split(/\s+/).length, age5).toBeLessThanOrEqual(20);
          expect(age8.split(/\s+/).length, age8).toBeLessThanOrEqual(40);
          // The app reads these aloud, so no dashes or symbols that sound odd.
          expect(`${age8} ${age5}`).not.toMatch(/[—–•*_]/);
        }
        const avg = (key: 'age8' | 'age5') =>
          lines.reduce((sum, l) => sum + fleschKincaidGrade(l[key]), 0) / lines.length;
        expect(avg('age8')).toBeLessThanOrEqual(5);
        expect(avg('age5')).toBeLessThanOrEqual(2.5);
      });

      it('shows its title, instructions, and controls for both ages', () => {
        for (const ageMode of ['age5', 'age8'] as const) {
          const html = renderToStaticMarkup(
            <HistorySim simId={id} ageMode={ageMode} soundEnabled={false} autoNarrate={false} />,
          );
          expect(html).toContain('Play Lab');
          expect(html).toContain('aria-label="Read what to do aloud"');
          expect(html).toMatch(/type="range"|kid-btn/);
        }
      });
    });
  }

  it('draws everything in code, so it works offline with no new downloads', () => {
    for (const file of fs.readdirSync(__dirname)) {
      if (!/\.tsx?$/.test(file) || file.includes('.test.')) continue;
      const src = fs.readFileSync(path.join(__dirname, file), 'utf8');
      expect(src, file).not.toMatch(/https?:\/\/|<image|<img|fetch\(/);
    }
  });
});

describe('what the simulations teach', () => {
  const run = (id: SimId, ...ids: string[]) => playThrough(SIMS[id], ids.map((a) => ({ id: a }))).at(-1);

  it('only damp sand lets the sled move', () => {
    expect(run('egypt-pyramid-pull', 'pull')).toMatchObject({ layers: 0, last: 'stuck' });
    expect(run('egypt-pyramid-pull', 'pour', 'pour', 'pull')).toMatchObject({ layers: 0, last: 'sunk' });
    expect(run('egypt-pyramid-pull', 'pour', 'pull')).toMatchObject({ layers: 1 });
  });

  it('an arch without its keystone falls down', () => {
    expect(run('rome-arch', ...Array<string>(6).fill('stone'), 'frame')).toMatchObject({ fell: true });
    expect(run('rome-arch', ...Array<string>(7).fill('stone'), 'frame')).toMatchObject({ fell: false, frame: false });
  });

  it('five of nine votes wins, four does not', () => {
    expect(run('greece-vote', 'more', 'more', 'more', 'more', 'count')).toMatchObject({ counted: 'no' });
    expect(run('greece-vote', 'more', 'more', 'more', 'more', 'more', 'count')).toMatchObject({ counted: 'yes' });
  });

  it('one lantern is wrong when the soldiers go by sea', () => {
    expect(run('rev-lantern-code', 'hang', 'send', 'next', 'hang', 'send')).toMatchObject({ sent: 'wrong' });
  });

  it('barley grows in damp soil, but not in dry soil or a flood', () => {
    const dig = Array<string>(4).fill('dig');
    expect(run('meso-water-the-barley', ...dig, 'wait', 'wait')).toMatchObject({ water: 0, grown: 0 });
    expect(run('meso-water-the-barley', ...dig, 'gate', 'wait', 'wait')).toMatchObject({ water: 2, grown: 2 });
    expect(run('meso-water-the-barley', ...dig, 'gate', 'wait', 'wait', 'wait', 'wait')).toMatchObject({ water: 3, grown: 2 });
    expect(run('meso-water-the-barley', ...dig, 'gate', 'wait', 'wait', 'gate', 'wait', 'gate', 'wait')).toMatchObject({ grown: 4 });
  });

  it('Moon jumps go six times higher', () => {
    expect(MOON_TIMES).toBe(6);
  });

  it('shows the right number of states, and free states, at each step of the Civil War', () => {
    const counts = [0, 1, 2, 3, 4, 5].map((step) => /(\d+)(?:<!-- -->)? of (?:<!-- -->)?(\d+)/.exec(draw(SIMS['cw-country-map'], { step }))!.slice(1).map(Number));
    expect(counts).toEqual([[18, 33], [19, 34], [19, 35], [26, 36], [34, 36], [36, 36]]);
  });
});
