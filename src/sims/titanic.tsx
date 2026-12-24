import { Backdrop, Emoji, H, Label, Move, Stars, W } from './art';
import { clamp, type SimDef } from './types';

interface S {
  depth: number; // 0 (at the surface) to 10 (bottom of the iceberg)
}

const PX = 50;

/** Steer a pretend sub down to see how much of an iceberg hides under the water. */
export const titanicSim: SimDef<S> = {
  id: 'titanic-iceberg-dive',
  emoji: '🧊',
  title: 'Dive Under the Iceberg!',
  goal: {
    age8: 'Slide to steer your pretend submarine down. How much ice is hiding?',
    age5: 'Slide to dive down, down, down! What is hiding?',
  },
  initial: { depth: 0 },
  reduce: (s, a) => (a.id === 'dive' ? { depth: clamp(a.value ?? s.depth, 0, 10) } : s),
  controls: (s) => [
    {
      kind: 'slider',
      id: 'dive',
      label: 'Dive down',
      min: 0,
      max: 10,
      step: 0.5,
      value: s.depth,
      jump: 2,
      startEmoji: '🌙',
      endEmoji: '🌊',
    },
  ],
  say: ({ depth }) => {
    if (depth < 1.5)
      return {
        age8: 'From the ship, the lookouts could only see the tip. It does not look so big, does it?',
        age5: 'Up here, we only see the tippy top!',
      };
    if (depth < 5)
      return {
        age8: 'Whoa! The ice keeps going under the waves, and it gets wider. A ship could hit it without touching the tip.',
        age5: 'Wow! There is more ice under the water!',
      };
    if (depth < 9.5)
      return {
        age8: 'Still more ice! All of this was hidden from the people on Titanic. Keep going to the bottom.',
        age5: 'It is still going! Keep diving!',
      };
    return {
      age8: 'You made it to the bottom! About 9 out of every 10 parts of an iceberg hide under the water.',
      age5: 'You found the bottom! Almost all of the ice was hiding!',
    };
  },
  isDone: (s) => s.depth >= 9.5,
  doneLabel: 'You found the hidden ice!',
  Scene: ({ state: { depth } }) => {
    const seen = 1 + Math.round((depth / 10) * 9);
    return (
      <>
        <Backdrop id="ti-sea" top="#0b2a4a" bottom="#02101f" />
        <Move x={0} y={-depth * PX}>
          <defs>
            <linearGradient id="ti-ice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d9f3ff" />
              <stop offset="1" stopColor="#4f9fc9" />
            </linearGradient>
            <linearGradient id="ti-deep" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1d6fa5" />
              <stop offset="1" stopColor="#04182c" />
            </linearGradient>
          </defs>
          <rect y="-10" width={W} height="170" fill="#0b1533" />
          <Stars />
          {/* Titanic, far away */}
          <g transform="translate(92 132)">
            <path d="M-62 6 H70 L58 26 H-54 Z" fill="#111827" />
            <rect x="-44" y="-4" width="94" height="10" fill="#f8fafc" />
            {[-32, -10, 12, 34].map((x) => (
              <g key={x}>
                <rect x={x} y="-24" width="9" height="20" fill="#d99a3a" />
                <rect x={x} y="-24" width="9" height="5" fill="#111827" />
              </g>
            ))}
            {Array.from({ length: 11 }, (_, i) => (
              <circle key={i} cx={-48 + i * 10} cy="12" r="1.7" fill="#fde68a" />
            ))}
          </g>
          <rect y="158" width={W} height={H + 10 * PX} fill="url(#ti-deep)" />
          {/* The hidden part */}
          <path
            d="M262 156 L216 214 L236 300 L190 384 L222 486 L262 590 L322 700 L372 772 L430 690 L488 590 L524 470 L506 372 L540 280 L494 206 L452 156 Z"
            fill="url(#ti-ice)"
          />
          <path
            d="M262 156 L300 262 L262 402 L322 556 L322 700 M452 156 L416 262 L470 402 L400 540 L430 690 M300 262 L416 262 M322 556 L400 540"
            stroke="#ffffff"
            strokeOpacity="0.45"
            strokeWidth="3"
            fill="none"
          />
          {/* The tip */}
          <path d="M280 158 L304 112 L334 122 L362 74 L398 116 L414 108 L436 158 Z" fill="#f8fdff" />
          <path d="M362 74 L350 126 L372 158 M304 112 L316 158" stroke="#b6e0f2" strokeWidth="3" fill="none" />
          <path d="M0 158 H640" stroke="#7dd3fc" strokeWidth="3" />
          {[290, 470, 640].map((y, i) => (
            <Emoji key={y} x={i % 2 ? 66 : 556} y={y} size={30}>🐟</Emoji>
          ))}
          {[330, 520, 700].map((y) => (
            <g key={y} fill="none" stroke="#bae6fd" strokeWidth="2.5" opacity="0.7">
              <circle cx="190" cy={y} r="8" />
              <circle cx="204" cy={y - 18} r="5" />
            </g>
          ))}
          {/* From the ship, the dark water hides everything below */}
          <rect y="160" width={W} height={H + 10 * PX} fill="#071a30" className="sim-sand" style={{ opacity: depth < 0.5 ? 0.96 : 0 }} />
        </Move>
        {/* The pretend sub stays on screen while the sea slides past */}
        <Move x={104} y={depth < 0.5 ? 226 : 206}>
          <path d="M38 -4 L176 -54 V58 L38 10 Z" fill="#fef08a" opacity={depth < 1 ? 0.12 : 0.24} />
          <ellipse rx="42" ry="22" fill="#facc15" stroke="#a16207" strokeWidth="3" />
          <rect x="-12" y="-36" width="22" height="18" rx="5" fill="#facc15" stroke="#a16207" strokeWidth="3" />
          <circle cx="14" r="10" fill="#bae6fd" stroke="#a16207" strokeWidth="3" />
          <circle cx="-14" r="7" fill="#bae6fd" stroke="#a16207" strokeWidth="3" />
          <path d="M-42 -12 L-56 -18 V18 L-42 12 Z" fill="#ca8a04" />
        </Move>
        {/* Ten ice cubes: how much of the iceberg has been seen */}
        <g transform="translate(588 24)">
          {Array.from({ length: 10 }, (_, i) => (
            <rect
              key={i}
              y={i * 28}
              width="30"
              height="24"
              rx="5"
              fill={i < seen ? '#e0f7ff' : '#0f2f4d'}
              stroke="#7dd3fc"
              strokeWidth="2"
            />
          ))}
        </g>
        <Label x={597} y={334} size={22} color="#ffffff" halo="#03111f">
          {seen}/10
        </Label>
      </>
    );
  },
};
