import { Backdrop, Cloud, Label, Move } from './art';
import { clamp, type SimDef } from './types';

interface S {
  gust: number; // which gust of wind, 0..2
  twist: number; // -3..3
  beaten: number; // gusts leveled out
}

/** How far each gust tips the Flyer. The matching twist is the opposite number. */
const GUSTS = [2, -3, 1];
const tiltOf = (s: S) => GUSTS[s.gust] + s.twist;

/** Twist the wings to keep the Flyer level when the wind tips it. */
export const wrightSim: SimDef<S> = {
  id: 'wright-balance',
  emoji: '🛩️',
  title: 'Keep the Flyer Level!',
  goal: {
    age8: 'A gust of wind has tipped the Flyer. Slide to twist the wings until it flies level.',
    age5: 'The plane is tipping! Slide to make it flat.',
  },
  initial: { gust: 0, twist: 0, beaten: 0 },
  reduce: (s, a) => {
    if (a.id === 'twist') {
      const next = { ...s, twist: clamp(Math.round(a.value ?? 0), -3, 3) };
      const lastGust = GUSTS.length - 1;
      return tiltOf(next) === 0 && s.gust === lastGust ? { ...next, beaten: GUSTS.length } : next;
    }
    if (a.id === 'gust' && tiltOf(s) === 0 && s.gust < GUSTS.length - 1)
      return { gust: s.gust + 1, twist: 0, beaten: s.beaten + 1 };
    return s;
  },
  controls: (s) => [
    {
      kind: 'slider',
      id: 'twist',
      label: 'Twist the wings',
      min: -3,
      max: 3,
      step: 1,
      value: s.twist,
      jump: 1,
      startEmoji: '↩️',
      endEmoji: '↪️',
    },
    ...(tiltOf(s) === 0 && s.gust < GUSTS.length - 1
      ? [{ kind: 'button' as const, id: 'gust', emoji: '💨', label: 'Here comes more wind!', tone: 'gold' as const }]
      : []),
  ],
  say: (s) => {
    const tilt = tiltOf(s);
    if (s.beaten === GUSTS.length && tilt === 0)
      return {
        age8: 'Smooth flying! Wilbur and Orville learned to balance first. That is why their Flyer worked when others crashed.',
        age5: 'You did it! You can fly the plane!',
      };
    if (tilt === 0)
      return {
        age8: 'Level! The twisted wing tips push the air in opposite ways, and that turns the plane back.',
        age5: 'Nice and flat! Ready for more wind?',
      };
    const side = tilt > 0 ? 'right' : 'left';
    if (Math.abs(tilt) >= 4)
      return { age8: `Whoa, that made it worse! It is tipping far to the ${side}. Twist the other way.`, age5: 'Whoa! Too tippy! Slide the other way!' };
    return {
      age8: `The Flyer is tipping to the ${side}. Twist the wings the other way, a little at a time.`,
      age5: 'Uh oh, tipping! Slide to make it flat.',
    };
  },
  isDone: (s) => s.beaten === GUSTS.length,
  doneLabel: 'Smooth flying!',
  Scene: ({ state: s }) => {
    const tilt = tiltOf(s);
    const level = tilt === 0;
    const t = s.twist * 5;
    const wing = (y: number) =>
      `M-196 ${y + t} Q-98 ${y + t * 0.25} 0 ${y} Q98 ${y - t * 0.25} 196 ${y - t}`;
    return (
      <>
        <Backdrop id="wr-sky" top="#86cdf6" bottom="#e9f6ff" />
        <Cloud x={92} y={60} />
        <Cloud x={556} y={90} s={1.2} />
        <path d="M0 306 Q100 276 210 304 T430 300 T640 296 V360 H0 Z" fill="#f2d9a0" />
        <path d="M0 330 Q160 306 330 330 T640 322 V360 H0 Z" fill="#e6c581" />
        {/* The level line to aim for */}
        <path d="M60 172 H580" stroke={level ? '#16a34a' : '#64748b'} strokeWidth="4" strokeDasharray="12 10" opacity="0.7" />
        {!level && (
          <g key={s.gust} className="sim-gust" stroke="#ffffff" strokeWidth="7" fill="none" strokeLinecap="round">
            {GUSTS[s.gust] > 0 ? (
              <path d="M20 236 h74 q22 0 22 -18 q-4 -16 -20 -10 M34 256 h46" />
            ) : (
              <path d="M620 236 h-74 q-22 0 -22 -18 q4 -16 20 -10 M606 256 h-46" />
            )}
          </g>
        )}
        <Move x={320} y={172} rotate={tilt * 7}>
          <g stroke="#6b4a26" strokeWidth="4" strokeLinecap="round">
            {[-168, -112, -56, 56, 112, 168].map((x) => {
              const bend = -(x / 196) * t * Math.abs(x / 196);
              return <path key={x} d={`M${x} ${-46 + bend} V${34 + bend}`} />;
            })}
          </g>
          <path d="M-168 -46 L-112 34 M-112 -46 L-168 34 M168 -46 L112 34 M112 -46 L168 34" stroke="#94a3b8" strokeWidth="1.5" />
          <path d={wing(-46)} stroke="#fffaf0" strokeWidth="15" fill="none" strokeLinecap="round" />
          <path d={wing(-46)} stroke="#c9ad7f" strokeWidth="3" fill="none" />
          <path d={wing(34)} stroke="#fffaf0" strokeWidth="15" fill="none" strokeLinecap="round" />
          <path d={wing(34)} stroke="#c9ad7f" strokeWidth="3" fill="none" />
          {[-84, 84].map((x) => (
            <g key={x} transform={`translate(${x} -6)`}>
              <g className="sim-spin">
                <path d="M0 -38 Q9 -20 0 0 Q-9 -20 0 -38 M0 38 Q-9 20 0 0 Q9 20 0 38" fill="#a16207" />
              </g>
              <circle r="5" fill="#451a03" />
            </g>
          ))}
          {/* Orville lies on the lower wing */}
          <rect x="-24" y="8" width="48" height="20" rx="10" fill="#334155" />
          <circle cy="10" r="14" fill="#d9a066" />
          <path d="M-15 6 A15 15 0 0 1 15 6 Z" fill="#57534e" />
          <circle cx="-5" cy="12" r="1.8" fill="#1e1b16" />
          <circle cx="5" cy="12" r="1.8" fill="#1e1b16" />
          <path d={level ? 'M-5 17 Q0 22 5 17' : 'M-4 20 Q0 16 4 20'} stroke="#1e1b16" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M-60 62 H60 M-40 42 L-48 62 M40 42 L48 62" stroke="#6b4a26" strokeWidth="5" strokeLinecap="round" />
        </Move>
        {level && <Label x={320} y={56} size={30} color="#15803d">Level!</Label>}
        <g transform="translate(320 338)">
          {GUSTS.map((_, i) => (
            <text key={i} x={-44 + i * 44} y="8" fontSize="28" textAnchor="middle" opacity={i < s.beaten || (i === s.gust && level) ? 1 : 0.3}>
              ⭐
            </text>
          ))}
        </g>
      </>
    );
  },
};
