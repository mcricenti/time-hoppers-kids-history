import { Backdrop, Emoji, Label, Move } from './art';
import type { SimDef } from './types';

interface S {
  west: number; // Central Pacific, 0..4
  east: number; // Union Pacific, 0..4
  spike: boolean;
  last: 'start' | 'west' | 'east' | 'spike';
}

const TEAM = 4;
const MEET = 250;
/** How far each team has built after each turn, and the miles so far. */
const CP = [
  { x: 48, miles: 0 },
  { x: 92, miles: 100 },
  { x: 118, miles: 140 },
  { x: 190, miles: 430 },
  { x: MEET, miles: 690 },
];
const UP = [
  { x: 596, miles: 0 },
  { x: 508, miles: 290 },
  { x: 420, miles: 580 },
  { x: 330, miles: 860 },
  { x: MEET, miles: 1086 },
];
const GROUND = 250;
/** The land from Sacramento (left) to Omaha (right). The track follows it. */
const LAND = [
  [0, 250], [48, 250], [92, 176], [118, 120], [146, 184], [190, 214], [MEET, 196], [330, 178], [420, 204], [508, 236], [596, 250], [640, 250],
] as const;

function heightAt(x: number): number {
  for (let i = 1; i < LAND.length; i += 1) {
    const [x0, y0] = LAND[i - 1];
    const [x1, y1] = LAND[i];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return GROUND;
}
function track(from: number, to: number): string {
  const lo = Math.min(from, to);
  const hi = Math.max(from, to);
  const mids = LAND.filter(([x]) => x > lo && x < hi).map(([x, y]) => `L${x} ${y}`);
  return `M${lo} ${heightAt(lo)} ${mids.join(' ')} L${hi} ${heightAt(hi)}`;
}

/** Two crews build toward each other until the rails meet at Promontory Summit. */
export const railroadSim: SimDef<S> = {
  id: 'rail-meet-in-the-middle',
  emoji: '🛤️',
  title: 'Meet in the Middle!',
  goal: {
    age8: 'You run both crews! Build from Sacramento and from Omaha until the two tracks meet.',
    age5: 'Build the train track from both sides until they touch!',
  },
  initial: { west: 0, east: 0, spike: false, last: 'start' },
  reduce: (s, a) => {
    if (a.id === 'west' && s.west < TEAM) return { ...s, west: s.west + 1, last: 'west' };
    if (a.id === 'east' && s.east < TEAM) return { ...s, east: s.east + 1, last: 'east' };
    if (a.id === 'spike' && s.west === TEAM && s.east === TEAM) return { ...s, spike: true, last: 'spike' };
    return s;
  },
  controls: (s) => {
    if (s.spike) return [];
    if (s.west === TEAM && s.east === TEAM) return [{ kind: 'button', id: 'spike', emoji: '🔨', label: 'Tap the golden spike!', tone: 'gold' }];
    return [
      { kind: 'button', id: 'west', emoji: '⛏️', label: 'Build from Sacramento', tone: 'green', disabled: s.west === TEAM },
      { kind: 'button', id: 'east', emoji: '🔨', label: 'Build from Omaha', disabled: s.east === TEAM },
    ];
  },
  say: (s) => {
    if (s.spike)
      return {
        age8: 'DONE! That one word went out by telegraph on May 10, 1869. A trip that took months now took about a week.',
        age5: 'Ding! The track is done! Now trains can go all the way across!',
      };
    if (s.west === TEAM && s.east === TEAM)
      return { age8: 'The tracks meet at Promontory Summit, in Utah! One last spike to go, and it is made of gold.', age5: 'They touch! Now tap the golden spike!' };
    if (s.last === 'west')
      return [
        { age8: '', age5: '' },
        { age8: 'Up into the Sierra Nevada. The mountains are steep, so the work is very slow.', age5: 'Up, up the big mountain!' },
        {
          age8: 'So little track for so much work! Thousands of Chinese workers cut tunnels through solid rock here.',
          age5: 'Hard rock! Chinese workers made tunnels right through it!',
        },
        { age8: 'Out of the mountains at last! The crew races across the flat Nevada desert.', age5: 'Flat land! Now we can go fast!' },
        { age8: 'The Central Pacific crew reaches Promontory Summit after 690 miles of track.', age5: 'This side made it! Now the other side!' },
      ][s.west];
    if (s.last === 'east')
      return [
        { age8: '', age5: '' },
        { age8: 'Zoom! The Great Plains are flat, so track goes down quickly here.', age5: 'So flat! Track goes down fast!' },
        { age8: 'Rail after rail across the plains. Many of these workers came from Ireland.', age5: 'Clang, clang! More track!' },
        { age8: 'Over the high land of Wyoming and on toward Utah.', age5: 'Look how far we came!' },
        { age8: 'The Union Pacific crew reaches Promontory Summit after 1,086 miles of track.', age5: 'This side made it! Now the other side!' },
      ][s.east];
    return {
      age8: 'One crew starts by tall mountains. The other starts on flat plains. Who do you think will build more track?',
      age5: 'Two teams! One has mountains. One has flat land. Ready, set, build!',
    };
  },
  isDone: (s) => s.spike,
  doneLabel: 'East and West are joined!',
  Scene: ({ state: s }) => {
    const wx = CP[s.west].x;
    const ex = UP[s.east].x;
    const met = s.west === TEAM && s.east === TEAM;
    return (
      <>
        <Backdrop id="rr-sky" top="#8fd2f7" bottom="#fdf4dc" />
        <path d="M60 230 L100 92 L122 60 L146 104 L176 200 Z" fill="#a3acb8" />
        <path d="M108 80 L122 60 L137 86 L126 82 L118 90 Z" fill="#ffffff" />
        <path d={`M${LAND.map(([x, y]) => `${x} ${y}`).join(' L')} V360 H0 Z`} fill="#b7cd84" />
        <path d="M48 250 L92 176 L118 120 L146 184 L190 214 L212 360 H40 Z" fill="#98a08f" />
        <path d="M190 214 L250 196 L330 178 V360 H212 Z" fill="#e4c88e" />
        <Emoji x={470} y={268} size={34}>🦬</Emoji>
        <Emoji x={540} y={286} size={34}>🦬</Emoji>
        <Emoji x={222} y={256} size={26}>🌵</Emoji>
        <Emoji x={160} y={262} size={30}>🌲</Emoji>
        <Emoji x={82} y={276} size={30}>🌲</Emoji>
        {/* The path still to build */}
        <path d={track(CP[0].x, UP[0].x)} stroke="#ffffff" strokeWidth="4" strokeDasharray="3 10" strokeLinecap="round" fill="none" />
        {s.west > 0 && (
          <>
            <path d={track(CP[0].x, wx)} stroke="#5b3716" strokeWidth="14" strokeDasharray="4 6" fill="none" />
            <path d={track(CP[0].x, wx)} stroke="#15803d" strokeWidth="6" fill="none" />
          </>
        )}
        {s.east > 0 && (
          <>
            <path d={track(ex, UP[0].x)} stroke="#5b3716" strokeWidth="14" strokeDasharray="4 6" fill="none" />
            <path d={track(ex, UP[0].x)} stroke="#1d4ed8" strokeWidth="6" fill="none" />
          </>
        )}
        {s.west >= 2 && (
          <g>
            <path d="M100 160 V146 a13 13 0 0 1 26 0 V152 Z" fill="#2b2520" />
          </g>
        )}
        <Move x={Math.max(34, wx - 26)} y={heightAt(Math.max(34, wx - 26)) - 20}>
          <g key={s.west} className="sim-bob"><Emoji x={0} y={0} size={42} flip>🚂</Emoji></g>
        </Move>
        <Move x={Math.min(606, ex + 26)} y={heightAt(Math.min(606, ex + 26)) - 20}>
          <g key={s.east} className="sim-bob"><Emoji x={0} y={0} size={42}>🚂</Emoji></g>
        </Move>
        {met && (
          <g transform={`translate(${MEET} ${heightAt(MEET)})`}>
            <g className={s.spike ? 'sim-pop' : 'sim-pulse'}>
              <path d={s.spike ? 'M-6 -10 H6 L3 4 L0 10 L-3 4 Z' : 'M-6 -40 H6 L3 -12 L0 -4 L-3 -12 Z'} fill="#facc15" stroke="#a16207" strokeWidth="2.5" />
              <rect x="-10" y={s.spike ? -15 : -45} width="20" height="7" rx="3" fill="#facc15" stroke="#a16207" strokeWidth="2.5" />
            </g>
          </g>
        )}
        {s.spike && (
          <g className="sim-pop">
            <rect x="196" y="22" width="208" height="68" rx="16" fill="#0f172a" />
            <text x="300" y="70" fontSize="42" fontWeight="800" letterSpacing="8" fill="#fde047" textAnchor="middle" className="sim-label">
              DONE
            </text>
          </g>
        )}
        <Label x={64} y={318} size={18} color="#14532d">Sacramento</Label>
        <Label x={64} y={342} size={20} color="#14532d">{CP[s.west].miles} mi</Label>
        <Label x={576} y={318} size={18} color="#1e3a8a">Omaha</Label>
        <Label x={576} y={342} size={20} color="#1e3a8a">{UP[s.east].miles.toLocaleString('en-US')} mi</Label>
        <Label x={MEET + 30} y={342} size={16} color="#7c2d12">Promontory Summit</Label>
      </>
    );
  },
};
