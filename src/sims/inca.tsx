import { Emoji, Label } from './art';
import type { SimDef } from './types';

interface S {
  round: number; // 0..3 (3 = finished)
  h: number;
  t: number;
  o: number;
}

const ORDERS = [
  { target: 3, emoji: '🦙', name: 'llamas' },
  { target: 12, emoji: '🌽', name: 'baskets of corn' },
  { target: 124, emoji: '🥔', name: 'sacks of potatoes' },
];
const DONE = ORDERS.length;
const total = (s: S) => s.h * 100 + s.t * 10 + s.o;
const CORDS = ['#b91c1c', '#ca8a04', '#15803d'];

function Knots({ x, y, count, color }: { x: number; y: number; count: number; color: string }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(${x} ${y + i * 9.5})`} className="sim-pop">
          <ellipse rx="13" ry="5.6" fill={color} stroke="#3f2411" strokeWidth="1.8" />
          <path d="M-7 -2 Q0 4 7 -2" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.6" fill="none" />
        </g>
      ))}
    </>
  );
}

/** Tie ones, tens, and hundreds knots to record a number on a quipu cord. */
export const incaSim: SimDef<S> = {
  id: 'inca-quipu-knots',
  emoji: '🪢',
  title: 'Be a Knot Keeper!',
  goal: {
    age8: 'Tie knots to write the number. Low knots are ones, middle knots are tens, and high knots are hundreds.',
    age5: 'Tie one knot for each llama!',
  },
  initial: { round: 0, h: 0, t: 0, o: 0 },
  reduce: (s, a) => {
    if (s.round === DONE) return s;
    if (a.id === 'untie') return { ...s, h: 0, t: 0, o: 0 };
    if (a.id === 'next' && total(s) === ORDERS[s.round].target) {
      return { ...s, round: s.round + 1, ...(s.round + 1 < DONE ? { h: 0, t: 0, o: 0 } : {}) };
    }
    if (total(s) === ORDERS[s.round].target) return s;
    if (a.id === 'one' && s.o < 9) return { ...s, o: s.o + 1 };
    if (a.id === 'ten' && s.t < 9) return { ...s, t: s.t + 1 };
    if (a.id === 'hundred' && s.h < 9) return { ...s, h: s.h + 1 };
    return s;
  },
  controls: (s) => {
    if (s.round === DONE) return [];
    if (total(s) === ORDERS[s.round].target)
      return [{ kind: 'button', id: 'next', emoji: '👉', label: s.round === DONE - 1 ? 'Send the quipu!' : 'Next cord', tone: 'green' }];
    return [
      { kind: 'button', id: 'one', emoji: '🪢', label: 'Low knot: 1', disabled: s.o === 9 },
      ...(s.round > 0
        ? [{ kind: 'button' as const, id: 'ten', emoji: '🪢', label: 'Middle knot: 10', tone: 'gold' as const, disabled: s.t === 9 }]
        : []),
      ...(s.round > 1
        ? [{ kind: 'button' as const, id: 'hundred', emoji: '🪢', label: 'High knot: 100', tone: 'green' as const, disabled: s.h === 9 }]
        : []),
      { kind: 'button', id: 'untie', emoji: '↩️', label: 'Untie', tone: 'soft', disabled: total(s) === 0 },
    ];
  },
  say: (s) => {
    if (s.round === DONE)
      return {
        age8: 'Your quipu is ready! It holds 3, 12, and 124, with no paper and no written numbers at all.',
        age5: 'Your knot string is done! You wrote numbers with knots!',
      };
    const { target, name } = ORDERS[s.round];
    const n = total(s);
    if (n === target)
      return { age8: `Yes! Your knots say ${target} ${name}. A knot keeper could read that with their fingers.`, age5: `Yes! That says ${target}!` };
    if (n > target)
      return { age8: `Oops, your knots say ${n}. That is more than ${target}. Untie them and try again.`, age5: `Oops, too many! We need ${target}. Untie and try again.` };
    if (n === 0)
      return {
        age8:
          s.round === 0
            ? `The village has ${target} ${name}. Tie ${target} low knots.`
            : s.round === 1
              ? `Now record ${target} ${name}. One middle knot counts as 10. That is quicker than 12 little knots!`
              : `Now a big one: ${target} ${name}. A high knot counts as 100.`,
        age5: s.round === 0 ? 'Count the llamas. Tie 3 knots!' : `Now make ${target}! ${s.round === 1 ? 'A middle knot is 10.' : 'A high knot is 100.'}`,
      };
    return { age8: `Your knots say ${n}. You need ${target}.`, age5: `That is ${n}. We need ${target}!` };
  },
  isDone: (s) => s.round === DONE,
  doneLabel: 'You are a knot keeper!',
  Scene: ({ state: s }) => {
    const finished = s.round === DONE;
    const order = ORDERS[Math.min(s.round, DONE - 1)];
    const shown = [0, 1, 2].map((i) => {
      if (i > s.round && !finished) return { h: 0, t: 0, o: 0 };
      if (i === s.round) return s;
      const n = ORDERS[i].target;
      return { h: Math.floor(n / 100), t: Math.floor(n / 10) % 10, o: n % 10 };
    });
    return (
      <>
        <rect width="640" height="360" fill="#fdf0d5" />
        <path d="M0 360 V250 L70 190 L130 244 L210 160 L300 250 L390 180 L470 246 L560 170 L640 236 V360 Z" fill="#e6d3a8" />
        {/* Main cord with three hanging strings */}
        <path d="M24 40 Q200 62 408 38" stroke="#7c4a1e" strokeWidth="13" fill="none" strokeLinecap="round" />
        <path d="M24 40 Q200 62 408 38" stroke="#c08a4f" strokeWidth="4" strokeDasharray="9 8" fill="none" />
        {['100s', '10s', '1s'].map((t, i) => (
          <g key={t}>
            <path d={`M14 ${72 + i * 94} H420`} stroke="#d6b98a" strokeWidth="2" strokeDasharray="5 7" />
            <Label x={14} y={94 + i * 94} size={17} anchor="start" color="#7c4a1e" halo="#fdf0d5">{t}</Label>
          </g>
        ))}
        {CORDS.map((color, i) => {
          const x = 110 + i * 116;
          const k = shown[i];
          const active = i === s.round;
          return (
            <g key={color} opacity={active || i < s.round || finished ? 1 : 0.35}>
              <path d={`M${x} 48 q6 70 0 140 t0 154`} stroke={color} strokeWidth="7" fill="none" strokeLinecap="round" />
              <Knots x={x + 2} y={78} count={k.h} color={color} />
              <Knots x={x} y={174} count={k.t} color={color} />
              <Knots x={x} y={264} count={k.o} color={color} />
              {active && <path d={`M${x - 12} 26 L${x} 40 L${x + 12} 26 Z`} fill="#f59e0b" />}
            </g>
          );
        })}
        {/* What to record */}
        <g transform="translate(528 0)">
          <rect x="-96" y="20" width="192" height="146" rx="18" fill="#ffffff" stroke="#e2c48f" strokeWidth="4" />
          {finished ? (
            <Emoji x={0} y={92} size={84}>🎉</Emoji>
          ) : order.target === 3 ? (
            [0, 1, 2].map((i) => <Emoji key={i} x={-56 + i * 56} y={74} size={48}>{order.emoji}</Emoji>)
          ) : (
            <Emoji x={0} y={72} size={58}>{order.emoji}</Emoji>
          )}
          {!finished && <Label x={0} y={148} size={34} color="#7c2d12">{order.target}</Label>}
          <rect x="-96" y="190" width="192" height="146" rx="18" fill="#7c2d12" />
          <text x="0" y="222" fontSize="19" fontWeight="800" fill="#fde68a" textAnchor="middle" className="sim-label">
            Your knots say
          </text>
          <text x="0" y="300" fontSize="68" fontWeight="800" fill="#ffffff" textAnchor="middle" className="sim-label">
            {finished ? 124 : total(s)}
          </text>
        </g>
      </>
    );
  },
};
