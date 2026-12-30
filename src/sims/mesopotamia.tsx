import { Backdrop, Cloud, Label, Move, Person } from './art';
import { clamp, type SimDef } from './types';

interface S {
  dug: number; // pieces of canal, 0 to 4
  open: boolean; // the gate
  water: number; // 0 dry, 1 and 2 damp, 3 flooded
  grown: number; // 0 seeds to 4 ripe
  month: number;
}

const DIGS = 4;
const RIPE = 4;
const isDamp = (water: number) => water === 1 || water === 2;
const isRipe = (s: S) => s.grown === RIPE;

const ROWS = [0, 1, 2];
const COLS = [0, 1, 2, 3, 4, 5, 6];

/** One barley plant with its roots at (0, 0). */
function Barley({ grown, sad }: { grown: number; sad: boolean }) {
  if (grown === 0) return <ellipse cx="0" cy="-2" rx="4.5" ry="3" fill="#f3d69a" stroke="#7a5230" strokeWidth="1.2" />;
  const h = [0, 14, 26, 40, 46][grown];
  const color = grown === RIPE ? '#d99a1c' : sad ? '#a9a24a' : '#3f9a3f';
  return (
    <g transform={sad ? 'rotate(24)' : undefined} className="sim-color">
      <path
        d={`M0 0 V${-h} M0 ${-h * 0.35} Q8 ${-h * 0.5} 10 ${-h * 0.8} M0 ${-h * 0.25} Q-8 ${-h * 0.4} -10 ${-h * 0.7}`}
        stroke={color}
        strokeWidth="3.4"
        strokeLinecap="round"
        fill="none"
      />
      {grown >= 3 && (
        <>
          <path d={`M-4 ${-h - 2} L-8 ${-h - 22} M0 ${-h - 4} V${-h - 26} M4 ${-h - 2} L8 ${-h - 22}`} stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="0" cy={-h - 5} rx="5.5" ry="11" fill={grown === RIPE ? '#f2bd3d' : '#7dbb55'} stroke={grown === RIPE ? '#a86f10' : '#2f7a35'} strokeWidth="1.6" />
        </>
      )}
    </g>
  );
}

/** Dig a canal, then use its gate to keep the soil damp until the barley is ripe. */
export const mesopotamiaSim: SimDef<S> = {
  id: 'meso-water-the-barley',
  emoji: '🌾',
  title: 'Water the Barley!',
  goal: {
    age8: 'It hardly ever rains here. Dig a canal from the river to the field. Then use the gate to give the barley just enough water.',
    age5: 'The plants need water. Dig, dig, dig!',
  },
  initial: { dug: 0, open: false, water: 0, grown: 0, month: 0 },
  reduce: (s, a) => {
    if (isRipe(s)) return s;
    if (s.dug < DIGS) return a.id === 'dig' ? { ...s, dug: s.dug + 1 } : s;
    if (a.id === 'gate') return { ...s, open: !s.open };
    if (a.id !== 'wait') return s;
    const water = clamp(s.water + (s.open ? 1 : -1), 0, 3);
    return { ...s, water, month: s.month + 1, grown: isDamp(water) ? s.grown + 1 : s.grown };
  },
  controls: (s) => {
    if (s.dug < DIGS) return [{ kind: 'button', id: 'dig', emoji: '⛏️', label: 'Dig', tone: 'gold' }];
    const over = isRipe(s);
    return [
      { kind: 'button', id: 'gate', emoji: '🚪', label: s.open ? 'Close the gate' : 'Open the gate', tone: 'gold', disabled: over },
      { kind: 'button', id: 'wait', emoji: '☀️', label: 'Wait a month', tone: 'green', disabled: over },
    ];
  },
  say: (s) => {
    if (s.dug === 0) return { age8: 'The river is far from the field. The soil is dry and hard. Tap Dig to start the canal.', age5: 'The dirt is so dry. Tap Dig!' };
    if (s.dug < DIGS) return { age8: 'River water runs into your canal. Keep digging. You are not at the field yet.', age5: 'Here comes the water! Dig some more!' };
    if (isRipe(s))
      return {
        age8: 'The barley is gold and ripe! It got enough water, but not too much. Now there is grain for bread.',
        age5: 'The barley is gold! Now we can make bread!',
      };
    if (s.water === 3)
      return s.open
        ? { age8: 'Oh no, a flood! The roots are under water, so the barley cannot grow. Close the gate and wait for the sun to dry the soil.', age5: 'Too much water! Close the gate!' }
        : { age8: 'The gate is closed, but the field is still too wet. Wait a month. The sun will dry the soil.', age5: 'The gate is shut. Now let the sun dry the mud.' };
    if (s.water === 0) {
      if (s.open) return { age8: 'The gate is open. Water can run to the field now. Wait a month and see.', age5: 'The gate is open! Now wait.' };
      return s.month === 0
        ? { age8: 'The canal is done! A wooden gate holds the water back. Open the gate to let some in.', age5: 'You made it! Now open the gate.' }
        : { age8: 'The soil is too dry, so the barley cannot grow. Open the gate to let in some water.', age5: 'Too dry! Open the gate!' };
    }
    if (s.month === 0) return { age8: 'The gate is open. Water can run to the field now. Wait a month and see.', age5: 'The gate is open! Now wait.' };
    if (s.water === 2 && s.open)
      return { age8: 'The barley is growing! But the soil is getting very wet, and the gate is still open. What should you do?', age5: 'It is growing! But it is so wet. Should you close the gate?' };
    if (s.water === 1 && !s.open)
      return { age8: 'The barley is growing! But the soil is getting dry, and the gate is closed. What should you do?', age5: 'It is growing! But it is a bit dry. Should you open the gate?' };
    return s.open
      ? { age8: 'The soil is damp, and that is just right. More water is coming in.', age5: 'The dirt is just right! More water is coming.' }
      : { age8: 'The soil is damp, and that is just right. The gate keeps more water out.', age5: 'The dirt is just right! No more water for now.' };
  },
  isDone: isRipe,
  doneLabel: 'You grew the barley!',
  Scene: ({ state: s }) => {
    const ready = s.dug === DIGS;
    const canalEnd = 128 + s.dug * 48;
    const flowing = ready && s.open;
    const soil = ['#dcbf8e', '#a9764a', '#7f5433', '#6b5a4a'][s.water];
    const tag = isRipe(s)
      ? { text: 'Ripe!', color: '#92400e' }
      : s.water === 0
        ? { text: 'Too dry', color: '#b45309' }
        : s.water === 3
          ? { text: 'Too wet!', color: '#1d4ed8' }
          : s.water === 2 && s.open
            ? { text: 'Very wet', color: '#0369a1' }
            : { text: 'Just right', color: '#15803d' };
    return (
      <>
        <Backdrop id="mw-sky" top="#7fcdf2" bottom="#fdeec3" />
        <circle cx="560" cy="48" r="40" fill="#fde68a" opacity="0.5" />
        <circle cx="560" cy="48" r="26" fill="#fcd34d" />
        <Cloud x={250} y={44} s={0.7} />
        {/* A far-off town of mud brick */}
        <path d="M300 100 V82 H322 V70 H350 V82 H372 V100 Z M392 100 V86 H420 V100 Z" fill="#cf9f6b" />
        <path d="M0 98 H640 V360 H0 Z" fill="#e8cd98" />
        <path d="M0 98 H640 V106 Q470 114 330 106 Q180 98 0 110 Z" fill="#b7bf74" />
        {/* The river */}
        <path d="M0 104 H70 Q104 160 104 220 Q104 300 132 360 H0 Z" fill="#2f8fcb" />
        <path d="M70 104 Q104 160 104 220 Q104 300 132 360" stroke="#7a9c4a" strokeWidth="10" fill="none" />
        <path d="M14 150 q12 -8 24 0 t24 0 M22 222 q12 -8 24 0 t24 0 M12 300 q12 -8 24 0 t24 0" stroke="#a8dcf5" strokeWidth="4" fill="none" strokeLinecap="round" />
        <Label x={50} y={190} size={18}>River</Label>
        {/* Reeds and a date palm on the bank */}
        <path d="M112 132 V104 M120 136 V100 M128 134 V108" stroke="#5f8b3a" strokeWidth="4" strokeLinecap="round" />
        <path d="M112 102 v-9 M120 98 v-9 M128 106 v-9" stroke="#8a5a2b" strokeWidth="6" strokeLinecap="round" />
        <path d="M196 176 Q190 140 198 112" stroke="#8a5a2b" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M198 110 Q172 94 156 112 M198 110 Q224 94 240 112 M198 110 Q178 78 162 84 M198 110 Q218 78 234 84 M198 110 V76" stroke="#3f8a4c" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M190 116 v9 M205 116 v9" stroke="#b45309" strokeWidth="7" strokeLinecap="round" />
        {/* Where the canal will go */}
        <path d="M128 236 H322" stroke="#b48a55" strokeWidth="3" strokeDasharray="7 8" />
        {/* The canal */}
        {s.dug > 0 && (
          <g className="sim-pop">
            <path d={`M100 236 H${canalEnd}`} stroke="#9a6b3c" strokeWidth="38" strokeLinecap={ready ? 'butt' : 'round'} />
            <path d={`M96 236 H${canalEnd}`} stroke="#3b9ad3" strokeWidth="24" strokeLinecap={ready ? 'butt' : 'round'} />
            <path d={`M116 232 q8 -6 16 0 t16 0${s.dug > 1 ? ' M176 240 q8 -6 16 0 t16 0' : ''}${s.dug > 2 ? ' M232 232 q8 -6 16 0 t16 0' : ''}`} stroke="#c3e8f8" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        )}
        {/* The field */}
        <rect x="334" y="136" width="292" height="200" rx="12" fill={soil} stroke="#8a5a2b" strokeWidth="6" className="sim-color" />
        {s.water === 0 && (
          <path d="M352 178 l16 9 l-7 14 M452 160 l13 11 l15 -5 M560 178 l-11 14 l9 10 M392 262 l15 8 l13 -9 M520 274 l9 -13 l16 4 M598 238 l-13 9" stroke="#a27f4d" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {s.water === 2 && (
          <g fill="#5fa9cf" opacity="0.85">
            <ellipse cx="368" cy="222" rx="20" ry="5" />
            <ellipse cx="482" cy="284" rx="22" ry="5" />
            <ellipse cx="582" cy="216" rx="18" ry="5" />
          </g>
        )}
        {flowing && <path d="M322 236 H340" stroke="#3b9ad3" strokeWidth="22" strokeLinecap="round" />}
        {ROWS.map((r) =>
          COLS.map((c) => (
            <Move key={`${r}-${c}`} x={362 + c * 40} y={202 + r * 56}>
              <Barley grown={s.grown} sad={s.grown > 0 && !isRipe(s) && !isDamp(s.water)} />
            </Move>
          )),
        )}
        {s.water === 3 && (
          <g className="sim-pop">
            <rect x="337" y="139" width="286" height="194" rx="10" fill="#3b9ad3" opacity="0.62" />
            <path d="M356 172 q10 -8 20 0 t20 0 M470 232 q10 -8 20 0 t20 0 M560 170 q10 -8 20 0 t20 0 M372 300 q10 -8 20 0 t20 0 M540 306 q10 -8 20 0 t20 0" stroke="#dff3fc" strokeWidth="4" fill="none" strokeLinecap="round" />
          </g>
        )}
        {/* The wooden gate */}
        {ready && (
          <g>
            <path d="M314 212 V266 M334 212 V266" stroke="#5b3a1c" strokeWidth="7" strokeLinecap="round" />
            <Move x={324} y={s.open ? 192 : 236}>
              <rect x="-9" y="-22" width="18" height="44" rx="2" fill="#a8703a" stroke="#5b3a1c" strokeWidth="3" />
              <path d="M-9 -7 H9 M-9 8 H9" stroke="#5b3a1c" strokeWidth="2.5" />
            </Move>
            <Label x={278} y={290} size={17}>{s.open ? 'Gate open' : 'Gate closed'}</Label>
          </g>
        )}
        {/* The farmer */}
        <Move x={ready ? 262 : canalEnd + 30} y={ready ? 214 : 262}>
          <Person x={0} y={0} s={1.15} shirt="#f1e3c6" skin="#b57a4c" hair="#241812" armsUp={isRipe(s)} />
          {!ready && (
            <g transform={`rotate(${s.dug % 2 ? 26 : -8} -18 -26)`}>
              <path d="M-18 -46 V2" stroke="#6b4423" strokeWidth="5" strokeLinecap="round" />
              <path d="M-28 0 H-8 L-11 15 H-25 Z" fill="#a8733a" stroke="#5b3a1c" strokeWidth="2" />
            </g>
          )}
        </Move>
        {ready && (
          <>
            <Label x={338} y={125} size={23} anchor="start" color={tag.color}>{tag.text}</Label>
            <Label x={624} y={125} size={17} anchor="end">{`Month ${s.month}`}</Label>
          </>
        )}
      </>
    );
  },
};
