import { Backdrop, Cloud, Emoji, Label, Move, Person } from './art';
import type { SimDef } from './types';

interface S {
  turns: number; // 0..6
}

const DEPTHS = [0, 160, 400, 600, 880, 1020, 1139];
const LAST = DEPTHS.length - 1;
const LAYERS = [
  { from: 0, to: 160, color: '#c98f4e', name: 'Clay' },
  { from: 160, to: 400, color: '#e3bd74', name: 'Sand' },
  { from: 400, to: 700, color: '#b08a5b', name: 'Gravel and sand' },
  { from: 700, to: 1050, color: '#8f8577', name: 'Hard rock' },
];
const toY = (feet: number) => 150 + feet * 0.168;

/** Drill deeper and deeper at Spindletop until the oil bursts out. */
export const texasSim: SimDef<S> = {
  id: 'texas-gusher',
  emoji: '🛢️',
  title: 'Drill at Spindletop!',
  goal: {
    age8: 'It is January 1901. Keep drilling down through the layers. What is under the hill?',
    age5: 'Drill down, down, down! What is under there?',
  },
  initial: { turns: 0 },
  reduce: (s, a) => (a.id === 'drill' && s.turns < LAST ? { turns: s.turns + 1 } : s),
  controls: (s) => [
    { kind: 'button', id: 'drill', emoji: '🔩', label: 'Drill deeper!', tone: 'gold', disabled: s.turns === LAST },
  ],
  say: ({ turns }) =>
    [
      {
        age8: 'Many experts said there was no oil here. The drill crew tried anyway.',
        age5: 'People said there was nothing here. Let us look!',
      },
      { age8: '160 feet. The drill turns around and around, like a giant screw.', age5: 'Round and round goes the drill!' },
      {
        age8: '400 feet. Loose sand keeps falling into the hole! The crew pumps in mud to hold the sides up.',
        age5: 'The sand keeps falling in! They use mud to hold it up.',
      },
      { age8: '600 feet. That is taller than a 40-story building, but going down!', age5: 'We are so deep now! Keep going!' },
      { age8: '880 feet. Now it is hard rock. The work is slow and tough.', age5: 'Hard rock! Push, drill, push!' },
      { age8: '1,020 feet. The ground starts to rumble. Get ready!', age5: 'Rumble, rumble! What is that sound?' },
      {
        age8: 'WHOOSH! At 1,139 feet, oil shot about 150 feet into the sky! Texas would never be the same.',
        age5: 'WHOOSH! Oil shot way up in the sky!',
      },
    ][turns],
  isDone: (s) => s.turns === LAST,
  doneLabel: 'It is a gusher!',
  Scene: ({ state: { turns } }) => {
    const gush = turns === LAST;
    const tip = toY(DEPTHS[turns]);
    return (
      <>
        <Backdrop id="tx-sky" top="#8fd0f7" bottom="#fff0c9" />
        <Cloud x={110} y={52} />
        <Cloud x={560} y={36} s={0.8} />
        {LAYERS.map((l) => (
          <g key={l.name}>
            <rect y={toY(l.from)} width="640" height={toY(l.to) - toY(l.from) + 1} fill={l.color} />
            <Label x={16} y={(toY(l.from) + toY(l.to)) / 2 + 6} size={16} anchor="start" color="#ffffff" halo="#4a3416">
              {l.name}
            </Label>
          </g>
        ))}
        <rect y={toY(1050)} width="640" height="60" fill="#5b5149" />
        {/* The hidden oil shows itself only when the drill gets there */}
        <path
          d="M150 360 Q190 332 320 330 Q450 332 500 360 Z"
          className="sim-color"
          fill={gush ? '#0c0a09' : '#5b5149'}
        />
        {!gush && <Label x={420} y={350} size={22} color="#ffffff" halo="#2b2520">?</Label>}
        <rect y="142" width="640" height="10" fill="#6b9a3a" />
        {/* Drill pipe */}
        <rect x="314" y="140" width="12" height={tip - 140} fill={gush ? '#0c0a09' : '#94a3b8'} stroke="#334155" strokeWidth="2" />
        {!gush && (
          <Move x={320} y={tip}>
            <g key={turns} className="sim-wiggle">
              <path d="M-12 -4 H12 L0 18 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="2.5" />
            </g>
          </Move>
        )}
        {gush && (
          <g className="sim-pop">
            <path
              d="M312 150 Q306 60 272 18 Q292 22 300 8 Q312 14 320 2 Q330 14 342 6 Q350 22 368 18 Q334 60 328 150 Z"
              fill="#1c1917"
            />
            {[
              [250, 46], [388, 44], [232, 84], [406, 88], [262, 104], [380, 116], [222, 122], [420, 126],
            ].map(([x, y]) => (
              <path key={`${x}`} d={`M${x} ${y} q7 12 0 16 q-7 -4 0 -16`} fill="#1c1917" />
            ))}
          </g>
        )}
        {/* The derrick */}
        <g data-act="drill" stroke="#7c4a1e" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M280 148 L310 30 H330 L360 148" />
          <path d="M287 120 H353 M296 86 H344 M303 56 H337 M287 120 L344 86 M353 120 L296 86 M296 86 L337 56 M344 86 L303 56" strokeWidth="3" />
          <rect x="276" y="26" width="88" height="124" fill="transparent" stroke="none" />
        </g>
        <Person x={228} y={148} shirt="#b91c1c" skin="#d9a066" hat="#78350f" armsUp={gush} />
        <Person x={412} y={148} shirt="#1d4ed8" skin="#c68a5e" hat="#a16207" armsUp={gush} />
        <Emoji x={560} y={126} size={40}>🐂</Emoji>
        <g transform="translate(560 200)">
          <rect x="-62" y="-26" width="124" height="44" rx="10" fill="#0f172a" />
          <text x="0" y="6" fontSize="26" fontWeight="800" fill="#fde047" textAnchor="middle" className="sim-label">
            {DEPTHS[turns].toLocaleString('en-US')} ft
          </text>
        </g>
      </>
    );
  },
};
