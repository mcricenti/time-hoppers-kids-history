import { Label } from './art';
import { clamp, type SimDef } from './types';

interface S {
  step: number; // 0..5
}

type Side = 'free' | 'border' | 'south';
/**
 * Each state as a tile, roughly where it sits on a map.
 * `freed` is the step when slavery had ended there (Arkansas, Louisiana, and Tennessee ended it
 * under pro-Union governments before the war was over). `from` is the step when it became a state.
 */
const STATES: Array<{ id: string; c: number; r: number; side: Side; freed: number; from?: number }> = [
  { id: 'VT', c: 9, r: 0, side: 'free', freed: 0 },
  { id: 'NH', c: 10, r: 0, side: 'free', freed: 0 },
  { id: 'ME', c: 11, r: 0, side: 'free', freed: 0 },
  { id: 'OR', c: 0, r: 1, side: 'free', freed: 0 },
  { id: 'MN', c: 4, r: 1, side: 'free', freed: 0 },
  { id: 'WI', c: 5, r: 1, side: 'free', freed: 0 },
  { id: 'MI', c: 6, r: 1, side: 'free', freed: 0 },
  { id: 'NY', c: 8, r: 1, side: 'free', freed: 0 },
  { id: 'MA', c: 9, r: 1, side: 'free', freed: 0 },
  { id: 'RI', c: 10, r: 1, side: 'free', freed: 0 },
  { id: 'NV', c: 1, r: 2, side: 'free', freed: 3, from: 3 },
  { id: 'IA', c: 4, r: 2, side: 'free', freed: 0 },
  { id: 'IL', c: 5, r: 2, side: 'free', freed: 0 },
  { id: 'IN', c: 6, r: 2, side: 'free', freed: 0 },
  { id: 'OH', c: 7, r: 2, side: 'free', freed: 0 },
  { id: 'PA', c: 8, r: 2, side: 'free', freed: 0 },
  { id: 'NJ', c: 9, r: 2, side: 'free', freed: 0 },
  { id: 'CT', c: 10, r: 2, side: 'free', freed: 0 },
  { id: 'CA', c: 0, r: 3, side: 'free', freed: 0 },
  { id: 'KS', c: 3, r: 3, side: 'free', freed: 1, from: 1 },
  { id: 'MO', c: 4, r: 3, side: 'border', freed: 3 },
  { id: 'KY', c: 5, r: 3, side: 'border', freed: 5 },
  { id: 'WV', c: 6, r: 3, side: 'border', freed: 3, from: 2 },
  { id: 'MD', c: 8, r: 3, side: 'border', freed: 3 },
  { id: 'DE', c: 9, r: 3, side: 'border', freed: 5 },
  { id: 'VA', c: 7, r: 4, side: 'south', freed: 4 },
  { id: 'AR', c: 4, r: 4, side: 'south', freed: 3 },
  { id: 'TN', c: 5, r: 4, side: 'south', freed: 3 },
  { id: 'NC', c: 6, r: 4, side: 'south', freed: 4 },
  { id: 'TX', c: 3, r: 5, side: 'south', freed: 4 },
  { id: 'LA', c: 4, r: 5, side: 'south', freed: 3 },
  { id: 'MS', c: 5, r: 5, side: 'south', freed: 4 },
  { id: 'AL', c: 6, r: 5, side: 'south', freed: 4 },
  { id: 'GA', c: 7, r: 5, side: 'south', freed: 4 },
  { id: 'SC', c: 8, r: 5, side: 'south', freed: 4 },
  { id: 'FL', c: 8, r: 6, side: 'south', freed: 4 },
];
const WHEN = ['1860', '1861', '1863', 'April 1865', 'June 1865', 'Dec. 1865'];
const LAST = WHEN.length - 1;

/** Slide through the war: the country splits, comes back together, and slavery ends. */
export const civilWarSim: SimDef<S> = {
  id: 'cw-country-map',
  emoji: '⭐',
  title: 'Watch the Map Change',
  goal: {
    age8: 'Each square is a state. A gold star means slavery is over there. Slide through the years and watch.',
    age5: 'A gold star means no more slavery there. Slide and watch the stars!',
  },
  initial: { step: 0 },
  reduce: (s, a) => (a.id === 'year' ? { step: clamp(Math.round(a.value ?? s.step), 0, LAST) } : s),
  controls: (s) => [
    { kind: 'slider', id: 'year', label: 'Move through the years', min: 0, max: LAST, step: 1, value: s.step, jump: 1, startEmoji: '🕰️', endEmoji: '🇺🇸' },
  ],
  say: ({ step }) =>
    [
      {
        age8: 'It is 1860. There is one country, but in 15 states, Black people are enslaved. That is terribly wrong.',
        age5: 'One big country. But in many states, people are not free. That is not fair!',
      },
      {
        age8: 'In 1861, 11 Southern states leave to keep slavery. The country splits in two, and the war begins.',
        age5: 'Oh no! The country breaks in two.',
      },
      {
        age8: 'In 1863, President Lincoln says enslaved people in the states at war are free. The empty stars show his promise. Now the army must win to keep it.',
        age5: 'President Lincoln says, "You are free!" But the war is not over yet.',
      },
      {
        age8: 'In April 1865, the Southern army gives up. The country starts to come back together, and more states have ended slavery.',
        age5: 'The fighting stops! The country comes back together.',
      },
      {
        age8: 'On June 19, 1865, the news of freedom reaches Texas. We call that day Juneteenth! But look, two squares still have no star.',
        age5: 'Juneteenth! The good news gets to Texas! Hooray!',
      },
      {
        age8: 'In December 1865, the 13th Amendment ends slavery in every state for good. Every square has a star.',
        age5: 'Stars on every state! No more slavery anywhere in the country!',
      },
    ][step],
  isDone: (s) => s.step === LAST,
  doneLabel: 'A star in every state',
  Scene: ({ state: { step } }) => {
    const split = step === 1 || step === 2;
    const shown = STATES.filter((t) => (t.from ?? 0) <= step);
    const stars = shown.filter((t) => t.freed <= step).length;
    return (
      <>
        <rect width="640" height="360" fill="#eaf3fb" />
        {split && <path d="M96 199 H196 L212 187 H484 L500 199 H560" stroke="#b91c1c" strokeWidth="4" strokeDasharray="9 8" fill="none" />}
        {shown.map((t) => {
          const south = t.side === 'south';
          const x = 58 + t.c * 48;
          const y = 14 + t.r * 45 + (split && south ? 20 : 0);
          // The 1863 proclamation did not cover Tennessee.
          const promised = step >= 2 && south && t.freed > step && t.id !== 'TN';
          return (
            <g key={t.id} className="sim-move" style={{ transform: `translate(${x}px, ${y}px)` }}>
              <rect
                width="44"
                height="41"
                rx="8"
                className="sim-color"
                fill={split && south ? '#8d939c' : t.side === 'border' && step < t.freed ? '#6f9bd6' : south && step < t.freed ? '#6f9bd6' : '#2563eb'}
                stroke="#ffffff"
                strokeWidth="2"
              />
              <text x="22" y="17" fontSize="14" fontWeight="800" fill="#ffffff" textAnchor="middle" className="sim-label">
                {t.id}
              </text>
              {t.freed <= step ? (
                <path key="s" className="sim-pop" transform="translate(22 28)" d={STAR} fill="#fde047" stroke="#a16207" strokeWidth="1" />
              ) : (
                promised && <path transform="translate(22 28)" d={STAR} fill="none" stroke="#fde68a" strokeWidth="1.8" />
              )}
            </g>
          );
        })}
        <Label x={196} y={48} size={38} color="#1e3a8a" halo="#eaf3fb">{WHEN[step]}</Label>
        <g transform="translate(20 284)">
          <rect width="164" height="62" rx="14" fill="#ffffff" stroke="#bfdbfe" strokeWidth="3" />
          <path transform="translate(30 32) scale(1.7)" d={STAR} fill="#fde047" stroke="#a16207" strokeWidth="1" />
          <text x="104" y="41" fontSize="23" fontWeight="800" fill="#0f172a" textAnchor="middle" className="sim-label">
            {stars} of {shown.length}
          </text>
        </g>
        {split && (
          <>
            <Label x={590} y={164} size={18} color="#1e3a8a">Union</Label>
            <Label x={548} y={294} size={18} color="#374151">Confederacy</Label>
          </>
        )}
      </>
    );
  },
};

const STAR = 'M0 -9 L2.6 -3 L9 -2.6 L4.1 1.6 L5.7 8 L0 4.5 L-5.7 8 L-4.1 1.6 L-9 -2.6 L-2.6 -3 Z';
