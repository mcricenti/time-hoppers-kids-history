import { Label } from './art';
import { clamp, type SimDef } from './types';

interface S {
  sun: number; // 0 (midday) to 100 (sunset)
}

const STEPS = 7;
/** Triangles of light on the stairway wall, from the top down. */
function triangles(sun: number): number {
  if (sun >= 94) return 0;
  return clamp(Math.floor((sun - 14) / 8), 0, STEPS);
}
const isSnake = (s: S) => triangles(s.sun) === STEPS;

/** Move the afternoon sun until light and shadow make a snake on El Castillo. */
export const mayaSim: SimDef<S> = {
  id: 'maya-snake-shadow',
  emoji: '🐍',
  title: 'Make the Snake Appear!',
  goal: {
    age8: 'It is a special day at Chichén Itzá. Slide the sun down the sky and watch the wall beside the stairs.',
    age5: 'Slide the sun down, down, down. Can you find the snake?',
  },
  initial: { sun: 0 },
  reduce: (s, a) => (a.id === 'sun' ? { sun: clamp(a.value ?? s.sun, 0, 100) } : s),
  controls: (s) => [
    { kind: 'slider', id: 'sun', label: 'Move the sun', min: 0, max: 100, step: 1, value: s.sun, jump: 10, startEmoji: '☀️', endEmoji: '🌅' },
  ],
  say: (s) => {
    const n = triangles(s.sun);
    if (s.sun >= 94)
      return { age8: 'The sun has set, and the snake is gone. It will be back. Slide the sun up a little to see it again.', age5: 'Bye-bye, sun! Bye-bye, snake!' };
    if (n === 0)
      return {
        age8: 'The sun is high. The stairs look plain. A stone snake head waits at the bottom.',
        age5: 'The sun is up high. See the stone snake head at the bottom?',
      };
    if (n < STEPS)
      return { age8: 'Look! The corners of the pyramid make shadows. Triangles of light are creeping down the wall.', age5: 'Ooh, bright triangles! Keep going!' };
    return {
      age8: 'There it is! Light and shadow make a snake that slides down to its stone head. It happens in March and September, when day and night are about equal.',
      age5: 'A snake made of light! It slides down to its head!',
    };
  },
  isDone: isSnake,
  doneLabel: 'You found the snake!',
  Scene: ({ state: s }) => {
    const n = triangles(s.sun);
    const night = s.sun >= 94;
    const k = s.sun / 100;
    const sunX = 470 + k * 130;
    const sunY = 40 + k * k * 210;
    const low = s.sun > 60;
    return (
      <>
        <defs>
          <linearGradient id="my-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={night ? '#312e6b' : low ? '#7d9be0' : '#6cc3f5'} />
            <stop offset="1" stopColor={night ? '#c9704f' : low ? '#fdc27d' : '#e4f6ff'} />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#my-sky)" />
        <circle cx={sunX} cy={sunY} r="46" fill="#fde047" opacity="0.3" />
        <circle cx={sunX} cy={sunY} r="30" fill={low ? '#fb923c' : '#fde047'} className="sim-color" />
        <path d="M0 268 Q40 226 86 256 Q120 220 170 254 Q220 232 260 262 H420 Q470 228 520 256 Q570 222 640 258 V360 H0 Z" fill={night ? '#1f4030' : '#3f8a4c'} className="sim-color" />
        <rect y="306" width="640" height="54" fill={night ? '#3f5a35' : '#a5c86e'} className="sim-color" />
        {/* El Castillo: nine wide steps, a stairway, and a temple on top */}
        <g transform="translate(290 0)">
          {Array.from({ length: 9 }, (_, i) => {
            const half = 230 - i * 19;
            const y = 306 - (i + 1) * 24;
            return (
              <g key={i}>
                <path d={`M${-half} ${y + 24} L${-half + 9} ${y} H${half - 9} L${half} ${y + 24} Z`} fill={night ? '#6d6a78' : i % 2 ? '#d8cfb8' : '#cbc1a8'} stroke="#8d8268" strokeWidth="2" className="sim-color" />
              </g>
            );
          })}
          <rect x="-46" y="44" width="92" height="46" fill={night ? '#6d6a78' : '#e2dac5'} stroke="#8d8268" strokeWidth="2.5" />
          <rect x="-54" y="36" width="108" height="11" fill={night ? '#7b7887' : '#efe8d6'} stroke="#8d8268" strokeWidth="2.5" />
          <path d="M-10 90 V60 H10 V90 Z" fill="#4b4334" />
          {/* Stairs */}
          <path d="M-32 90 H32 L44 306 H-44 Z" fill={night ? '#5e5b69' : '#efe8d6'} stroke="#8d8268" strokeWidth="2.5" />
          <path
            d={Array.from({ length: 23 }, (_, i) => {
              const y = 98 + i * 9;
              const h = 32 + ((y - 90) / 216) * 12;
              return `M${-h} ${y} H${h}`;
            }).join(' ')}
            stroke="#a89c80"
            strokeWidth="2"
          />
          {/* The side wall where the light falls */}
          <path d="M32 90 H56 L76 306 H44 Z" fill={night ? '#4a4757' : n > 0 ? '#5a4d3a' : '#d3c8ac'} stroke="#6f6550" strokeWidth="2.5" className="sim-color" />
          {Array.from({ length: STEPS }, (_, i) => {
            const y0 = 92 + i * 28;
            const x0 = 32 + ((y0 - 90) / 216) * 12;
            const wide = 23 + (i / STEPS) * 7;
            return (
              <path
                key={i}
                d={`M${x0 + 1} ${y0} L${x0 + wide} ${y0 + 15} L${x0 + 2.4} ${y0 + 28} Z`}
                fill="#fff3b0"
                stroke="#fde047"
                strokeWidth="1.5"
                className="sim-sand"
                style={{ opacity: i < n ? 1 : 0 }}
              />
            );
          })}
          {/* The stone snake head */}
          <g transform="translate(66 306)">
            <path d="M-24 0 V-18 Q-22 -34 2 -34 Q38 -34 48 -16 L50 -6 L18 -8 L20 0 Z" fill={n === STEPS ? '#fff3b0' : '#c2b797'} stroke="#6f6550" strokeWidth="3" className="sim-color" />
            <circle cx="6" cy="-22" r="4.5" fill="#3b3324" />
            <path d="M24 -8 l4 6 l4 -7 l4 6 l4 -7" stroke="#6f6550" strokeWidth="2" fill="none" />
          </g>
        </g>
        {n === STEPS && (
          <g className="sim-pop">
            <Label x={496} y={200} size={26} color="#7c2d12">Snake!</Label>
            <path d="M456 206 Q410 226 388 214" stroke="#7c2d12" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M398 204 L386 213 L399 222" stroke="#7c2d12" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </>
    );
  },
};
