import { Backdrop, Emoji, Person } from './art';
import type { SimDef } from './types';

interface S {
  stones: number; // 0..7
  frame: boolean;
  fell: boolean;
}

const N = 7;
/** Stones go up from both sides at once. The keystone (index 3) goes in last. */
const ORDER = [0, 6, 1, 5, 2, 4, 3];
const CX = 320;
const CY = 262;
const INNER = 92;
const OUTER = 146;
/** Where each stone lands if the wood comes out too soon. */
const RUBBLE = [
  [214, 292, 24], [252, 306, -38], [296, 296, 70], [326, 310, 12], [356, 298, -62], [398, 306, 33], [432, 292, -20],
];

function wedge(i: number): { path: string; cx: number; cy: number } {
  const a0 = Math.PI - (i * Math.PI) / N;
  const a1 = Math.PI - ((i + 1) * Math.PI) / N;
  const mid = (a0 + a1) / 2;
  const cx = CX + Math.cos(mid) * ((INNER + OUTER) / 2);
  const cy = CY - Math.sin(mid) * ((INNER + OUTER) / 2);
  const p = (r: number, a: number) => `${(CX + Math.cos(a) * r - cx).toFixed(1)} ${(CY - Math.sin(a) * r - cy).toFixed(1)}`;
  return {
    path: `M${p(INNER, a0)} L${p(OUTER, a0)} A${OUTER} ${OUTER} 0 0 1 ${p(OUTER, a1)} L${p(INNER, a1)} A${INNER} ${INNER} 0 0 0 ${p(INNER, a0)} Z`,
    cx,
    cy,
  };
}
const WEDGES = Array.from({ length: N }, (_, i) => wedge(i));

/** Build a Roman arch on a wooden frame, then find out when it can stand by itself. */
export const romeSim: SimDef<S> = {
  id: 'rome-arch',
  emoji: '🧱',
  title: 'Build a Roman Arch!',
  goal: {
    age8: 'Add stones over the wooden frame. When is it safe to take the wood away? Test it!',
    age5: 'Stack the stones up and over! Then take away the wood.',
  },
  initial: { stones: 0, frame: true, fell: false },
  reduce: (s, a) => {
    if (a.id === 'stone' && s.frame && s.stones < N) return { ...s, stones: s.stones + 1, fell: false };
    if (a.id === 'frame' && s.frame && s.stones > 0) return { ...s, frame: false, fell: s.stones < N };
    if (a.id === 'retry') return { stones: 0, frame: true, fell: false };
    return s;
  },
  controls: (s) => {
    if (s.fell) return [{ kind: 'button', id: 'retry', emoji: '🔁', label: 'Put the wood back', tone: 'green' }];
    if (!s.frame) return [];
    return [
      { kind: 'button', id: 'stone', emoji: '🧱', label: s.stones === N - 1 ? 'Add the keystone' : 'Add a stone', disabled: s.stones === N },
      { kind: 'button', id: 'frame', emoji: '🪵', label: 'Take away the wood', tone: 'gold', disabled: s.stones === 0 },
    ];
  },
  say: ({ stones, frame, fell }) => {
    if (fell)
      return {
        age8: 'CRASH! With a gap at the top, the stones have nothing to lean on. Try again, and fill the gap first.',
        age5: 'Crash! It was not done yet. Try again!',
      };
    if (!frame)
      return {
        age8: 'It stands all by itself! The stones push on each other and hold tight. Now it can carry water across the valley.',
        age5: 'It stays up! Now water can go over the top!',
      };
    if (stones === 0)
      return { age8: 'Builders set up a frame made of wood first. It holds the stones while they work.', age5: 'The wood holds up the stones.' };
    if (stones === N)
      return {
        age8: 'The middle stone is the keystone. It locks the others in place. Now take away the wood!',
        age5: 'The top stone is in! Now take the wood away!',
      };
    if (stones === N - 1)
      return { age8: 'One gap is left, right at the top. The last stone is called the keystone.', age5: 'One more! It goes right at the top!' };
    return { age8: 'Up from both sides! Each stone is a wedge, wider on the outside than on the inside.', age5: 'Good! Add one more stone!' };
  },
  isDone: (s) => !s.frame && !s.fell,
  doneLabel: 'Your arch stands!',
  Scene: ({ state: { stones, frame, fell } }) => {
    const done = !frame && !fell;
    return (
      <>
        <Backdrop id="ro-sky" top="#8dd3f7" bottom="#fef3d7" />
        <path d="M0 240 Q120 196 250 232 T520 222 T640 232 V360 H0 Z" fill="#a7c97f" />
        <rect y="308" width="640" height="52" fill="#d8b878" />
        {/* Stone piers on each side */}
        {[CX - OUTER, CX + INNER].map((x) => (
          <g key={x}>
            <rect x={x} y={CY} width={OUTER - INNER} height="56" fill="#d6c6a4" stroke="#8a7650" strokeWidth="3" />
            <path d={`M${x} ${CY + 28} h${OUTER - INNER} M${x + 27} ${CY} v28`} stroke="#8a7650" strokeWidth="2.5" />
          </g>
        ))}
        {frame && (
          <g>
            <path d={`M${CX - INNER + 3} ${CY} A${INNER - 3} ${INNER - 3} 0 0 1 ${CX + INNER - 3} ${CY} Z`} fill="#c98b4b" stroke="#7c4a1e" strokeWidth="4" />
            <path
              d={`M${CX - 62} ${CY - 4} V${CY - 60} M${CX - 22} ${CY - 4} V${CY - 82} M${CX + 22} ${CY - 4} V${CY - 82} M${CX + 62} ${CY - 4} V${CY - 60}`}
              stroke="#7c4a1e"
              strokeWidth="4"
            />
            <path d={`M${CX - 70} ${CY} V318 M${CX + 70} ${CY} V318 M${CX} ${CY} V318`} stroke="#9a6431" strokeWidth="9" />
          </g>
        )}
        {ORDER.map((slot, i) => {
          const w = WEDGES[slot];
          const placed = i < stones;
          const [rx, ry, rot] = RUBBLE[slot];
          const next = i === stones && frame;
          if (!placed) {
            return next ? (
              <g key={slot} transform={`translate(${w.cx} ${w.cy})`} data-act="stone">
                <path d={w.path} fill="#ffffff" fillOpacity="0.45" stroke="#f59e0b" strokeWidth="4" strokeDasharray="7 6" className="sim-pulse" />
              </g>
            ) : null;
          }
          return (
            <g
              key={slot}
              className="sim-move"
              style={{ transform: fell ? `translate(${rx}px, ${ry}px) rotate(${rot}deg)` : `translate(${w.cx}px, ${w.cy}px)` }}
            >
              <path d={w.path} fill={slot === 3 ? '#f6c453' : slot % 2 ? '#e2d3b1' : '#eee2c6'} stroke="#8a7650" strokeWidth="3" />
            </g>
          );
        })}
        {done && (
          <g className="sim-pop">
            <path d="M0 116 H640 V92 H0 Z" fill="#d6c6a4" stroke="#8a7650" strokeWidth="3" />
            <path d="M0 92 H640 V80 H0 Z" fill="#38bdf8" />
            <path d="M10 86 h40 m30 0 h40 m30 0 h40 m30 0 h40 m30 0 h40 m30 0 h40 m30 0 h40 m30 0 h40 m30 0 h40" stroke="#ffffff" strokeWidth="3" className="sim-flow" />
            <Emoji x={320} y={286} size={44} flip>🐎</Emoji>
          </g>
        )}
        {fell && <Emoji x={320} y={186} size={70}>💥</Emoji>}
        <Person x={106} y={316} s={1.45} shirt="#dc2626" armsUp={done} />
        <Person x={534} y={316} s={1.45} shirt="#0d9488" skin="#a86f45" armsUp={done} />
      </>
    );
  },
};
