import { Label, Move } from './art';
import type { SimDef } from './types';

interface S {
  leg: number; // 0..4, how many hops are done
  last: 'start' | 'sailed' | 'rowed' | 'noWind' | 'tired';
}

const STOPS = [
  { name: 'Norway', x: 572, y: 134 },
  { name: 'Faroe Islands', x: 462, y: 176 },
  { name: 'Iceland', x: 352, y: 112 },
  { name: 'Greenland', x: 210, y: 128 },
  { name: 'Vinland', x: 124, y: 226 },
];
/** What the weather is like on each hop. */
const WINDY = [true, false, true, false];
const LAST = STOPS.length - 1;

const ARRIVED = [
  { age8: '', age5: '' },
  {
    age8: 'You reached the Faroe Islands, a safe stop with grass for sheep.',
    age5: 'You found little islands with sheep!',
  },
  { age8: 'Land! Families from Norway began to settle Iceland around the year 870.', age5: 'You found Iceland! Brr!' },
  { age8: 'You reached Greenland. Erik the Red led settlers here around 985.', age5: 'You found Greenland, where Erik the Red lived!' },
  {
    age8: 'You made it to Vinland, in North America! Leif Erikson did this about 1,000 years ago, long before Columbus.',
    age5: 'You sailed all the way to America, just like Leif!',
  },
];

/** Use the sail when it is windy, row when it is calm, and hop across the Atlantic. */
export const vikingsSim: SimDef<S> = {
  id: 'vikings-sail-west',
  emoji: '⛵',
  title: 'Sail West With Leif!',
  goal: {
    age8: 'Look at the sea. Is there wind for the sail, or do you need to row? Hop all the way to North America.',
    age5: 'Is it windy? Use the sail! No wind? Row, row, row!',
  },
  initial: { leg: 0, last: 'start' },
  reduce: (s, a) => {
    if (s.leg >= LAST || (a.id !== 'sail' && a.id !== 'row')) return s;
    const windy = WINDY[s.leg];
    if (a.id === 'sail') return windy ? { leg: s.leg + 1, last: 'sailed' } : { ...s, last: 'noWind' };
    return windy ? { ...s, last: 'tired' } : { leg: s.leg + 1, last: 'rowed' };
  },
  controls: (s) => [
    { kind: 'button', id: 'sail', emoji: '⛵', label: 'Put up the sail', disabled: s.leg === LAST },
    { kind: 'button', id: 'row', emoji: '🚣', label: 'Row the oars', tone: 'green', disabled: s.leg === LAST },
  ],
  say: ({ leg, last }) => {
    if (leg === LAST) return ARRIVED[LAST];
    if (last === 'noWind')
      return {
        age8: 'The sail just hangs there. There is no wind to push it! What else can move the ship?',
        age5: 'No wind! The sail is floppy. Try the oars!',
      };
    if (last === 'tired')
      return {
        age8: 'The waves are big, and rowing makes everyone tired. The wind could do this work for you!',
        age5: 'Phew, so tired! The wind can push us. Try the sail!',
      };
    const next = WINDY[leg]
      ? { age8: 'The wind is blowing hard. What will you use?', age5: 'Whoosh! It is windy! What now?' }
      : { age8: 'Now the sea is flat and still. What will you use?', age5: 'Shh. No wind now. What now?' };
    return {
      age8: `${ARRIVED[leg].age8} ${next.age8}`.trim(),
      age5: `${ARRIVED[leg].age5} ${next.age5}`.trim(),
    };
  },
  isDone: (s) => s.leg === LAST,
  doneLabel: 'You crossed the ocean!',
  Scene: ({ state: { leg, last } }) => {
    const windy = leg < LAST ? WINDY[leg] : false;
    const here = STOPS[leg];
    const sailUp = last === 'sailed' || last === 'noWind' || last === 'start' || leg === LAST;
    const full = last === 'sailed';
    return (
      <>
        <rect width="640" height="360" fill={windy ? '#3b82b8' : '#6fb7dd'} className="sim-color" />
        {/* Waves follow the weather */}
        {Array.from({ length: 6 }, (_, r) => (
          <path
            key={r}
            d={`M0 ${40 + r * 60} ${Array.from({ length: 16 }, () => `q10 ${windy ? -16 : -4} 20 0 t20 0`).join(' ')}`}
            stroke="#ffffff"
            strokeOpacity="0.35"
            strokeWidth="3"
            fill="none"
          />
        ))}
        {/* Land, drawn as a simple storybook map */}
        <g fill="#8cc47c" stroke="#4d7c3f" strokeWidth="3">
          <path d="M640 26 L606 52 L588 96 L560 120 L566 164 L604 182 L640 172 Z" />
          <path d="M640 206 L610 214 L596 250 L614 300 L640 310 Z" />
          <path d="M520 236 L540 232 L552 262 L546 300 L560 326 L520 334 L512 300 L528 276 Z" />
          <circle cx="462" cy="170" r="9" />
          <circle cx="476" cy="182" r="6" />
          <path d="M318 92 L346 76 L384 82 L392 102 L364 118 L326 112 Z" />
          <path d="M0 116 L50 130 L64 178 L40 214 L70 232 L98 262 L70 284 L92 316 L62 360 H0 Z" />
        </g>
        <path
          d="M128 0 H288 L274 48 L246 92 L222 132 L200 150 L176 118 L160 62 Z"
          fill="#f1f5f9"
          stroke="#94a3b8"
          strokeWidth="3"
        />
        <path d="M246 92 L222 132 L200 150 L184 128 Q210 122 246 92 Z" fill="#8cc47c" />
        {/* The trail so far */}
        {STOPS.slice(1).map((p, i) => (
          <path
            key={p.name}
            d={`M${STOPS[i].x} ${STOPS[i].y + 20} L${p.x} ${p.y + 20}`}
            stroke={i < leg ? '#fde047' : '#ffffff'}
            strokeOpacity={i < leg ? 1 : 0.35}
            strokeWidth={i < leg ? 6 : 3}
            strokeDasharray="4 12"
            strokeLinecap="round"
          />
        ))}
        {STOPS.map((p, i) => (
          <Label key={p.name} x={clampX(p.x)} y={i === 4 ? p.y + 92 : i === 1 ? p.y + 72 : p.y - 48} size={18}>
            {i <= leg ? p.name : '?'}
          </Label>
        ))}
        {/* A clear sign of the weather, for kids who can't read the waves yet */}
        {leg < LAST && (
          <g transform="translate(344 306)">
            <rect x="-104" y="-30" width="208" height="60" rx="18" fill="#ffffff" stroke="#1e3a8a" strokeWidth="3" />
            {windy ? (
              <g key={leg} className="sim-gust" stroke="#2563eb" strokeWidth="6" fill="none" strokeLinecap="round">
                <path d="M-36 -6 h-34 q-14 0 -14 -9 q2 -9 13 -6 M-32 8 h-44" />
              </g>
            ) : (
              <circle cx="-62" r="16" fill="#fde047" stroke="#f59e0b" strokeWidth="3" />
            )}
            <text x="28" y="9" fontSize="26" fontWeight="800" fill="#1e3a8a" textAnchor="middle" className="sim-label">
              {windy ? 'Windy' : 'No wind'}
            </text>
          </g>
        )}
        <Move x={here.x} y={here.y + 34} scale={1.25}>
          <g key={`${leg}-${last}`} className="sim-bob">
            {!sailUp &&
              [-22, -8, 6, 20].map((x) => (
                <path key={x} d={`M${x} 2 l-8 20`} stroke="#fcd9a5" strokeWidth="3.5" strokeLinecap="round" />
              ))}
            <path d="M-46 -20 Q-50 12 -26 14 H26 Q50 12 46 -20 Q38 0 24 0 H-24 Q-38 0 -46 -20 Z" fill="#7c4a1e" stroke="#4a2a0f" strokeWidth="2.5" />
            <circle cx="-47" cy="-22" r="5" fill="#7c4a1e" stroke="#4a2a0f" strokeWidth="2" />
            {[-18, -6, 6, 18].map((x, i) => (
              <circle key={x} cx={x} cy="5" r="5.5" fill={i % 2 ? '#facc15' : '#dc2626'} stroke="#4a2a0f" strokeWidth="1.5" />
            ))}
            <path d="M0 0 V-58" stroke="#4a2a0f" strokeWidth="4" />
            {sailUp && (
              <g transform={full ? 'translate(0 0)' : 'scale(0.86 1)'}>
                <path
                  d={full ? 'M22 -54 H-22 Q-40 -34 -22 -12 H22 Q8 -34 22 -54 Z' : 'M22 -54 H-22 V-12 H22 Z'}
                  fill="#fff7ed"
                  stroke="#991b1b"
                  strokeWidth="2"
                />
                <path d="M-10 -54 V-12 M8 -54 V-12" stroke="#dc2626" strokeWidth="7" opacity="0.85" />
              </g>
            )}
          </g>
        </Move>
      </>
    );
  },
};

function clampX(x: number): number {
  return Math.min(588, Math.max(60, x));
}
