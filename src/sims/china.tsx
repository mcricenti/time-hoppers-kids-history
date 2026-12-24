import { Emoji, Label, Move, Stars } from './art';
import type { SimDef } from './types';

interface S {
  lit: number; // towers signaling, 0..6
  night: boolean;
  last: 'start' | 'lit' | 'switched';
}

const TOWERS = [
  { x: 52, y: 214 },
  { x: 152, y: 150 },
  { x: 258, y: 186 },
  { x: 364, y: 122 },
  { x: 470, y: 164 },
  { x: 578, y: 104 },
];
const LAST = TOWERS.length;

/** Pass a smoke or fire signal from tower to tower, faster than a horse can run. */
export const chinaSim: SimDef<S> = {
  id: 'china-beacon-fires',
  emoji: '🔥',
  title: 'Race the Horse With Smoke!',
  goal: {
    age8: 'Riders are coming! Light each tower in turn. Can your signal beat the horse?',
    age5: 'Light the towers, one by one! Can you beat the horse?',
  },
  initial: { lit: 0, night: false, last: 'start' },
  reduce: (s, a) => {
    if (a.id === 'sky') return { lit: 0, night: !s.night, last: 'switched' };
    if (a.id === 'light' && s.lit < LAST) return { ...s, lit: s.lit + 1, last: 'lit' };
    return s;
  },
  controls: (s) => [
    { kind: 'button', id: 'light', emoji: s.night ? '🔥' : '💨', label: 'Light the next tower', tone: 'gold', disabled: s.lit === LAST },
    { kind: 'button', id: 'sky', emoji: s.night ? '☀️' : '🌙', label: s.night ? 'Try it by day' : 'Try it at night', tone: 'soft' },
  ],
  say: ({ lit, night, last }) => {
    if (lit === LAST)
      return {
        age8: 'The message got there, and the horse is still far behind! Light travels much faster than a horse.',
        age5: 'You did it! You beat the horse!',
      };
    if (lit === 0)
      return night
        ? {
            age8: 'It is dark now. Nobody can see smoke at night, so the guards use bright fire.',
            age5: 'Night time! Now we use bright fire!',
          }
        : {
            age8: last === 'switched' ? 'Back to day. Guards use tall smoke that is easy to see in the light.' : 'You are the guard on the first tower. You see riders! Make smoke to warn the others.',
            age5: 'You see riders! Quick, make smoke!',
          };
    return lit % 2
      ? {
          age8: `The guards on the next tower see your ${night ? 'fire' : 'smoke'}. Now it is their turn.`,
          age5: `The next tower sees your ${night ? 'fire' : 'smoke'}!`,
        }
      : { age8: 'Tower to tower, the message races along the wall. Look how far back the horse is!', age5: 'Go, go, go! Light the next one!' };
  },
  isDone: (s) => s.lit === LAST,
  doneLabel: 'Message sent!',
  Scene: ({ state: { lit, night } }) => (
    <>
      <rect width="640" height="360" fill={night ? '#101a3f' : '#a9dcf5'} className="sim-color" />
      {night && <Stars />}
      {night ? <circle cx="40" cy="44" r="20" fill="#fef9c3" /> : <circle cx="40" cy="44" r="24" fill="#fde047" />}
      <path d="M0 200 L90 120 L190 190 L300 90 L400 180 L520 80 L640 170 V360 H0 Z" fill={night ? '#1e3a4f' : '#9cc7a2'} className="sim-color" />
      <path d="M0 262 Q52 214 100 212 Q152 152 206 208 Q258 190 310 180 Q364 122 416 178 Q470 164 524 150 Q578 104 640 140 V360 H0 Z" fill={night ? '#1f4d3a' : '#5fa463'} className="sim-color" />
      {/* The wall runs up and down the hills between towers */}
      <path
        d={`M-20 250 ${TOWERS.map((t) => `L${t.x} ${t.y + 22}`).join(' ')} L660 128`}
        stroke={night ? '#8b7d6b' : '#c9b18b'}
        strokeWidth="22"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d={`M-20 240 ${TOWERS.map((t) => `L${t.x} ${t.y + 12}`).join(' ')} L660 118`}
        stroke={night ? '#6b5f50' : '#a78d65'}
        strokeWidth="6"
        strokeDasharray="10 7"
        fill="none"
      />
      {TOWERS.map((t, i) => {
        const on = i < lit;
        const next = i === lit;
        return (
          <g key={i} transform={`translate(${t.x} ${t.y})`} data-act={next ? 'light' : undefined}>
            {on && !night && (
              <g className="sim-rise" fill="#64748b">
                <circle cx="0" cy="-54" r="11" opacity="0.9" />
                <circle cx="7" cy="-72" r="14" opacity="0.75" />
                <circle cx="-2" cy="-93" r="17" opacity="0.55" />
              </g>
            )}
            {on && night && (
              <g className="sim-rise">
                <circle cy="-52" r="36" fill="#fbbf24" opacity="0.28" />
                <path d="M-14 -38 Q-20 -58 -4 -72 Q-2 -60 6 -80 Q22 -58 14 -38 Z" fill="#f97316" />
                <path d="M-7 -38 Q-9 -50 0 -58 Q9 -50 7 -38 Z" fill="#fde047" />
              </g>
            )}
            <path d="M-21 34 L-18 -26 H18 L21 34 Z" fill={night ? '#a29079' : '#dcc49b'} stroke="#7a6240" strokeWidth="2.5" />
            <path d="M-23 -26 V-38 H-13 V-31 H-5 V-38 H5 V-31 H13 V-38 H23 V-26 Z" fill={night ? '#a29079' : '#dcc49b'} stroke="#7a6240" strokeWidth="2.5" />
            <rect x="-6" y="-14" width="12" height="16" rx="6" fill={night ? '#fde68a' : '#5b4327'} />
            {next && <circle cy="-4" r="38" fill="transparent" stroke="#facc15" strokeWidth="5" className="sim-pulse" />}
          </g>
        );
      })}
      <path d="M0 322 H640" stroke={night ? '#5b4a35' : '#d9b980'} strokeWidth="34" />
      <path d="M600 306 V338" stroke="#dc2626" strokeWidth="6" />
      <path d="M600 304 h26 l-8 8 l8 8 h-26 Z" fill="#dc2626" />
      <Move x={44 + lit * 17} y={312}>
        <g key={lit} className="sim-bob">
          <Emoji x={0} y={0} size={42} flip>🏇</Emoji>
        </g>
      </Move>
      <Label x={320} y={352} size={17}>{lit === LAST ? 'The horse still has a long way to go!' : 'Horse and rider'}</Label>
    </>
  ),
};
