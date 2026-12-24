import { Label } from './art';
import type { SimDef } from './types';

const COLS = 8;
const ROWS = 4;
export const DINO_TILES = COLS * ROWS;

interface S {
  clear: boolean[];
}

const cleared = (s: S) => s.clear.filter(Boolean).length;

/** Brush the sand away, square by square, to find a long-necked dinosaur. */
export const dinoSim: SimDef<S> = {
  id: 'dino-dig',
  emoji: '🖌️',
  title: 'Dig Up a Dinosaur!',
  goal: {
    age8: 'Rub or tap the sand to brush it away. What kind of dinosaur is hiding in the rock?',
    age5: 'Rub the sand with your finger! Who is hiding?',
  },
  initial: { clear: Array(DINO_TILES).fill(false) as boolean[] },
  reduce: (s, a) => {
    if (a.id === 'brush') {
      let left = 3;
      return { clear: s.clear.map((c) => (!c && left > 0 ? ((left -= 1), true) : c)) };
    }
    const m = /^t(\d+)$/.exec(a.id);
    const i = m ? Number(m[1]) : -1;
    if (i < 0 || i >= DINO_TILES || s.clear[i]) return s;
    return { clear: s.clear.map((c, k) => (k === i ? true : c)) };
  },
  controls: (s) => [
    { kind: 'button', id: 'brush', emoji: '🖌️', label: 'Brush some sand', tone: 'gold', disabled: cleared(s) === DINO_TILES },
  ],
  say: (s) => {
    const n = cleared(s);
    if (n === 0)
      return { age8: 'Fossil hunters use soft brushes so they do not break the old bones.', age5: 'Brush softly. Old bones can break!' };
    if (n < 12)
      return { age8: 'You found something! Is it a bone or just a rock? Keep brushing.', age5: 'Ooh! I see something! Keep brushing!' };
    if (n < 24)
      return { age8: 'Look, ribs and big leg bones! This was a giant.', age5: 'Big, big bones! Keep going!' };
    if (n < DINO_TILES) return { age8: 'Almost there. Can you guess what it is?', age5: 'Almost done! Who can it be?' };
    return {
      age8: 'It is a sauropod, a long-necked plant eater! These bones turned to rock over millions of years.',
      age5: 'It is a long-neck dinosaur! It ate leaves way up high!',
    };
  },
  isDone: (s) => cleared(s) === DINO_TILES,
  doneLabel: 'You found a dinosaur!',
  dragPicture: true,
  Scene: ({ state: s }) => {
    const done = cleared(s) === DINO_TILES;
    return (
      <>
        <rect width="640" height="360" fill="#b98a5b" />
        <path d="M0 70 Q200 40 400 76 T640 60 M0 180 Q220 150 420 190 T640 176 M0 300 Q200 270 420 306 T640 290" stroke="#a47747" strokeWidth="10" fill="none" />
        {/* The skeleton */}
        <g stroke="#fff8e7" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M120 70 Q150 78 172 116 Q200 170 250 176 Q330 160 400 186 Q470 214 612 268" stroke="#5f4122" strokeWidth="19" opacity="0.4" transform="translate(3 5)" />
          <path d="M120 70 Q150 78 172 116 Q200 170 250 176 Q330 160 400 186 Q470 214 612 268" strokeWidth="13" strokeDasharray="9 7" />
          {[258, 280, 302, 324, 346, 368].map((x, i) => (
            <path key={x} d={`M${x} ${176 - (i > 1 && i < 5 ? 5 : 0)} q-14 34 4 ${[50, 60, 64, 62, 56, 46][i]}`} strokeWidth="7" />
          ))}
          <path d="M252 190 L238 240 M238 240 L250 300 M396 194 L418 246 M418 246 L404 304" strokeWidth="15" />
          <path d="M276 200 L286 246 L276 300 M378 202 L370 250 L382 304" strokeWidth="11" opacity="0.75" />
          <path d="M238 306 h28 M264 306 h24 M392 310 h28 M372 310 h22" strokeWidth="10" />
        </g>
        <path d="M128 62 Q112 40 84 48 Q52 56 48 74 Q62 84 90 82 L122 80 Z" fill="#fff8e7" stroke="#8a6a3f" strokeWidth="2.5" />
        <circle cx="96" cy="62" r="7" fill="#6b4a26" />
        <path d="M52 76 h8 v5 h7 v-5 h8 v5 h7 v-5" stroke="#8a6a3f" strokeWidth="2" fill="none" />
        {/* Sand on top */}
        {s.clear.map((gone, i) => {
          const x = (i % COLS) * 80;
          const y = Math.floor(i / COLS) * 90;
          return (
            <g key={i} className="sim-sand" style={{ opacity: gone ? 0 : 1, pointerEvents: gone ? 'none' : 'auto' }} data-act={gone ? undefined : `t${i}`}>
              <rect x={x} y={y} width="81" height="91" fill={(i + Math.floor(i / COLS)) % 2 ? '#e9c98f' : '#e2bf80'} />
              <circle cx={x + 18 + ((i * 13) % 40)} cy={y + 24 + ((i * 29) % 44)} r={3 + (i % 3)} fill="#c69a5c" />
              <circle cx={x + 56 - ((i * 7) % 30)} cy={y + 66 - ((i * 11) % 36)} r="3" fill="#cfa768" />
            </g>
          );
        })}
        {done && <Label x={480} y={76} size={32} color="#7c2d12">Long-neck!</Label>}
      </>
    );
  },
};
