import { Emoji, Label } from './art';
import type { SimDef } from './types';

interface S {
  pan: number; // 0..2, which pan of dirt
  dirt: number; // how much is left, 3..0
  wet: boolean;
  swirls: number;
  bottle: number;
  last: 'start' | 'dip' | 'dry' | 'swirl' | 'scoop';
}

/** Flakes hiding in each pan. Plenty of real pans had none. */
const FLAKES = [2, 0, 3];
const LAST = FLAKES.length - 1;
const finished = (s: S) => s.pan === LAST && s.dirt === 0;

/** Specks of dirt, placed in a spiral so they fill the pan evenly. */
const SPECKS = Array.from({ length: 96 }, (_, i) => {
  const r = 12 + Math.sqrt(i / 96) * 104;
  const a = i * 2.39996;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r, size: 7 + ((i * 5) % 7), layer: i % 3, tone: i % 4 };
});
const TONES = ['#7c5a36', '#93703f', '#6a4a2b', '#a58352'];
const SPOTS = [[-26, 14], [22, 34], [4, -22]] as const;

/** Dip and swirl a pan. Light dirt washes out, and heavy gold stays behind. */
export const goldRushSim: SimDef<S> = {
  id: 'gold-pan-swirl',
  emoji: '🥘',
  title: 'Swirl for Gold!',
  goal: {
    age8: 'Dip your pan in the stream, then swirl. Why does the gold stay when the dirt washes away?',
    age5: 'Dip the pan. Swirl, swirl, swirl! Is there gold?',
  },
  initial: { pan: 0, dirt: 3, wet: false, swirls: 0, bottle: 0, last: 'start' },
  reduce: (s, a) => {
    if (a.id === 'dip' && !s.wet && s.dirt > 0) return { ...s, wet: true, last: 'dip' };
    if (a.id === 'swirl' && s.dirt > 0) {
      if (!s.wet) return { ...s, swirls: s.swirls + 1, last: 'dry' };
      const dirt = s.dirt - 1;
      return { ...s, dirt, swirls: s.swirls + 1, last: 'swirl', bottle: dirt === 0 ? s.bottle + FLAKES[s.pan] : s.bottle };
    }
    if (a.id === 'scoop' && s.dirt === 0 && s.pan < LAST) return { ...s, pan: s.pan + 1, dirt: 3, wet: false, last: 'scoop' };
    return s;
  },
  controls: (s) => {
    if (finished(s)) return [];
    if (s.dirt === 0) return [{ kind: 'button', id: 'scoop', emoji: '🥄', label: 'Scoop more dirt', tone: 'green' }];
    return [
      { kind: 'button', id: 'dip', emoji: '💧', label: 'Dip in the stream', disabled: s.wet },
      { kind: 'button', id: 'swirl', emoji: '🌀', label: 'Swirl!', tone: 'gold' },
    ];
  },
  say: (s) => {
    if (finished(s))
      return {
        age8: `${s.bottle} tiny flakes after 3 pans, and your hands are freezing! Most miners worked all day for only a little gold.`,
        age5: `You found ${s.bottle} little bits of gold! That was a lot of work!`,
      };
    if (s.dirt === 0)
      return FLAKES[s.pan] === 0
        ? { age8: 'No gold in this pan. That happened a lot! Miners just had to try again.', age5: 'Aww, no gold this time. Try again!' }
        : { age8: 'Gold! It is very heavy, so it sank to the bottom while the light dirt washed away.', age5: 'Shiny gold! It is heavy, so it stays in the pan!' };
    if (s.last === 'dry')
      return { age8: 'Dry dirt just slides around the pan. You need something to carry it away.', age5: 'It needs water! Dip the pan first.' };
    if (s.last === 'dip') return { age8: 'Brr, that mountain water is icy! Now swirl the pan.', age5: 'Brr, cold water! Now swirl!' };
    if (s.last === 'swirl')
      return s.dirt === 2
        ? { age8: 'Some dirt is washing over the edge. Keep swirling, not too fast.', age5: 'Bye-bye, dirt! Swirl again!' }
        : { age8: 'Only the heavy bits are left at the bottom. One more swirl!', age5: 'Almost there! One more swirl!' };
    if (s.last === 'scoop') return { age8: 'A fresh pan of dirt. Will this one be lucky?', age5: 'New dirt! Will there be gold?' };
    return { age8: 'Your pan is full of dirt and little stones from the stream. Is there any gold in it?', age5: 'Here is a pan of dirt. Is gold hiding in it?' };
  },
  isDone: finished,
  doneLabel: 'You are a gold miner!',
  Scene: ({ state: s }) => (
    <>
      <rect width="640" height="360" fill="#8fc37a" />
      <path d="M0 40 Q180 10 330 54 T640 36 V330 Q460 356 300 326 T0 336 Z" fill="#57b1e2" />
      <path d="M30 90 q22 -12 44 0 t44 0 M470 82 q22 -12 44 0 t44 0 M40 286 q22 -12 44 0 t44 0 M430 300 q22 -12 44 0 t44 0" stroke="#e0f2fe" strokeWidth="4" fill="none" className="sim-flow" />
      {[[60, 336], [586, 28], [180, 30], [470, 344]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="34" ry="17" fill="#94a3b8" stroke="#64748b" strokeWidth="3" />
      ))}
      {/* The pan, seen from above */}
      <g transform="translate(270 182)">
        <circle r="158" fill="#3f4753" />
        <circle r="146" fill="#6b7686" />
        <circle r="122" fill={s.wet ? '#5d8fae' : '#566070'} className="sim-color" />
        <path d="M-134 -58 A146 146 0 0 1 -40 -140" stroke="#cbd5e1" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.7" />
        {/* Gold sits under the dirt from the start */}
        {Array.from({ length: FLAKES[s.pan] }, (_, i) => (
          <g key={`${s.pan}-${i}`} transform={`translate(${SPOTS[i][0]} ${SPOTS[i][1]})`}>
            <path d="M-13 2 L-6 -11 L8 -9 L14 3 L3 12 L-9 10 Z" fill="#facc15" stroke="#a16207" strokeWidth="2.5" />
            <path d="M-4 -5 l6 1" stroke="#fffbeb" strokeWidth="3" strokeLinecap="round" />
            {s.dirt === 0 && <path className="sim-pulse" d="M14 -22 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z" fill="#fffbeb" />}
          </g>
        ))}
        <g key={s.swirls} className={s.swirls > 0 ? 'sim-swirl' : undefined}>
          {SPECKS.map((p, i) => {
            const on = p.layer < s.dirt;
            // Washed-out dirt slides over the rim as it fades.
            return (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={p.size}
                fill={TONES[p.tone]}
                className="sim-sand"
                style={{ opacity: on ? 1 : 0, transform: on ? 'scale(1)' : 'scale(1.35)' }}
              />
            );
          })}
        </g>
        {s.wet && s.dirt > 0 && <path d="M-60 -84 q18 -10 36 0 t36 0 M10 88 q18 -10 36 0 t36 0" stroke="#e0f2fe" strokeWidth="4" fill="none" opacity="0.8" />}
      </g>
      {/* The gold bottle */}
      <g transform="translate(544 196)">
        <rect x="-18" y="-86" width="36" height="22" rx="5" fill="#a16207" />
        <path d="M-15 -66 V-44 Q-44 -36 -44 -8 V70 Q-44 84 -30 84 H30 Q44 84 44 70 V-8 Q44 -36 15 -44 V-66 Z" fill="#f0f9ff" fillOpacity="0.85" stroke="#7dd3fc" strokeWidth="4" />
        {Array.from({ length: s.bottle }, (_, i) => (
          <path key={i} className="sim-pop" transform={`translate(${-24 + (i % 3) * 24} ${68 - Math.floor(i / 3) * 22})`} d="M-10 2 L-5 -8 L6 -7 L10 2 L2 9 L-7 8 Z" fill="#facc15" stroke="#a16207" strokeWidth="2" />
        ))}
        <Label x={0} y={116} size={20}>{s.bottle} {s.bottle === 1 ? 'flake' : 'flakes'}</Label>
      </g>
      <Emoji x={60} y={186} size={54}>🧔</Emoji>
      <Label x={62} y={238} size={18}>Pan {s.pan + 1} of {FLAKES.length}</Label>
    </>
  ),
};
