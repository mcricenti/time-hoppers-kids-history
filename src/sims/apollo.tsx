import type { CSSProperties } from 'react';
import { Label, Stars } from './art';
import { clamp, type SimDef } from './types';

interface S {
  power: 1 | 2 | 3;
  jumps: number;
  /** Power of the most recent jump, so the height marks stay put when the slider moves. */
  jumped: 0 | 1 | 2 | 3;
}

// The same push lifts you six times as high, and keeps you up six times as long, on the Moon.
const EARTH_RISE = 12;
const EARTH_SECONDS = [0, 0.35, 0.5, 0.62];
export const MOON_TIMES = 6;
const HEIGHTS = [
  { earth: '', moon: '' },
  { earth: '6 inches', moon: '3 feet' },
  { earth: '1 foot', moon: '6 feet' },
  { earth: '1.5 feet', moon: '9 feet' },
];

function Astronaut({ rise, seconds, jumpKey }: { rise: number; seconds: number; jumpKey: number }) {
  return (
    <g
      key={jumpKey}
      className={jumpKey > 0 ? 'sim-jump' : undefined}
      style={{ '--sim-rise': `${-rise}px`, '--sim-air': `${seconds}s` } as CSSProperties}
    >
      <rect x="-24" y="-60" width="48" height="38" rx="9" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
      <path d="M-9 -20 V-3 M9 -20 V-3" stroke="#e2e8f0" strokeWidth="13" strokeLinecap="round" />
      <path d="M-16 -2 H-2 M2 -2 H16" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
      <path d="M-16 -50 L-28 -32 M16 -50 L28 -32" stroke="#f1f5f9" strokeWidth="10" strokeLinecap="round" />
      <rect x="-17" y="-58" width="34" height="42" rx="12" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
      <rect x="-9" y="-46" width="18" height="11" rx="3" fill="#60a5fa" />
      <circle cy="-72" r="18" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
      <rect x="-12" y="-81" width="24" height="17" rx="8" fill="#d97706" />
      <path d="M-7 -77 h8" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** Same push, two worlds: jump on the Earth and the Moon at the same time. */
export const apolloSim: SimDef<S> = {
  id: 'apollo-moon-jump',
  emoji: '👨‍🚀',
  title: 'Moon Jump Lab!',
  goal: {
    age8: 'Pick how hard to push, then jump on the Earth and the Moon at the same time. Who goes higher?',
    age5: 'Press jump! Who goes higher, Earth or Moon?',
  },
  initial: { power: 1, jumps: 0, jumped: 0 },
  reduce: (s, a) => {
    if (a.id === 'power') return { ...s, power: clamp(Math.round(a.value ?? 1), 1, 3) as S['power'] };
    if (a.id === 'jump') return { ...s, jumps: s.jumps + 1, jumped: s.power };
    return s;
  },
  controls: (s) => [
    {
      kind: 'slider',
      id: 'power',
      label: 'How hard to push',
      min: 1,
      max: 3,
      step: 1,
      value: s.power,
      jump: 1,
      startEmoji: '🐣',
      endEmoji: '🦘',
    },
    { kind: 'button', id: 'jump', emoji: '⬆️', label: 'JUMP!', tone: 'gold' },
  ],
  say: ({ jumps, jumped }) => {
    if (jumps === 0)
      return {
        age8: 'Two astronauts are ready. They will push off just as hard as each other.',
        age5: 'Two astronauts are ready to jump!',
      };
    const h = HEIGHTS[jumped];
    if (jumps < 3)
      return {
        age8: `Same push! On Earth you rise ${h.earth}. On the Moon you float up ${h.moon}. Try a harder push.`,
        age5: `The Moon jump goes ${jumps === 1 ? 'way' : 'so, so'} higher! Jump again!`,
      };
    return {
      age8: `Earth: ${h.earth}. Moon: ${h.moon}. Moon gravity is 6 times weaker, so you go 6 times higher and come down slowly.`,
      age5: 'The Moon pulls just a little. So you go up high and float down slow!',
    };
  },
  isDone: (s) => s.jumps >= 3,
  doneLabel: 'You are a Moon jumper!',
  Scene: ({ state: { jumps, jumped } }) => {
    const earthRise = EARTH_RISE * jumped;
    const moonRise = earthRise * MOON_TIMES;
    const seconds = EARTH_SECONDS[jumped];
    return (
      <>
        <rect width="320" height="360" fill="#9bd8fb" />
        <circle cx="54" cy="50" r="24" fill="#fde047" />
        <path d="M0 300 Q90 262 180 292 T320 280 V360 H0 Z" fill="#86c98a" />
        <rect y="312" width="320" height="48" fill="#4f9d54" />
        <rect x="320" width="320" height="360" fill="#0b1026" />
        <g transform="translate(320 0) scale(0.5 1)">
          <Stars />
        </g>
        <g transform="translate(590 48)">
          <circle r="24" fill="#3b82f6" />
          <path d="M-14 -12 q12 -10 18 2 q-2 12 -12 10 q-10 0 -6 -12 M4 8 q12 -4 14 4 q-6 10 -12 8 Z" fill="#4ade80" />
        </g>
        <path d="M320 304 Q420 290 500 304 T640 298 V360 H320 Z" fill="#a8a9b4" />
        <ellipse cx="392" cy="334" rx="30" ry="8" fill="#8b8c99" />
        <ellipse cx="582" cy="326" rx="36" ry="9" fill="#8b8c99" />
        <path d="M320 0 V360" stroke="#ffffff" strokeWidth="4" />
        <Label x={160} y={350} size={24} color="#ffffff" halo="#14532d">Earth</Label>
        <Label x={480} y={352} size={24} color="#ffffff" halo="#1f2937">Moon</Label>
        {/* Marks where each jump topped out */}
        {jumped > 0 && (
          <>
            {[
              { x: 160, rise: earthRise, text: HEIGHTS[jumped].earth },
              { x: 480, rise: moonRise, text: HEIGHTS[jumped].moon },
            ].map((m) => (
              <g key={m.x}>
                <path d={`M${m.x - 118} 312 V${312 - m.rise}`} stroke="#f59e0b" strokeWidth="6" />
                <path d={`M${m.x - 130} ${312 - m.rise} H${m.x + 60}`} stroke="#f59e0b" strokeWidth="4" strokeDasharray="8 7" />
                <Label x={m.x + 98} y={318 - m.rise} size={18} color="#7c2d12" halo="#fff7ed">
                  {m.text}
                </Label>
              </g>
            ))}
          </>
        )}
        <g transform="translate(160 312)" data-act="jump">
          <Astronaut rise={earthRise} seconds={seconds} jumpKey={jumps} />
        </g>
        <g transform="translate(480 312)" data-act="jump">
          <Astronaut rise={moonRise} seconds={seconds * MOON_TIMES} jumpKey={jumps} />
        </g>
      </>
    );
  },
};
