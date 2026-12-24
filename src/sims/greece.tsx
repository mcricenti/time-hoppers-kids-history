import { Backdrop, Cloud, Label, Person } from './art';
import type { SimDef } from './types';

interface S {
  hands: boolean[];
  counted: null | 'yes' | 'no';
}

const PEOPLE = 9;
const NEED = 5;
const SHIRTS = ['#fef3c7', '#bfdbfe', '#fecaca', '#d9f99d', '#e9d5ff'];
const SKINS = ['#d9a066', '#b97a4b', '#c68a5e', '#e0ac7a'];
const yesCount = (s: S) => s.hands.filter(Boolean).length;

/** Raise hands on the Pnyx hill, count them, and see what the vote does. */
export const greeceSim: SimDef<S> = {
  id: 'greece-vote',
  emoji: '🙋',
  title: 'You Run the Vote!',
  goal: {
    age8: 'The question is: should Athens build a new temple? Tap people to raise their hands, then count.',
    age5: 'Do we build a temple? Tap people to put hands up. Then count!',
  },
  initial: { hands: Array(PEOPLE).fill(false) as boolean[], counted: null },
  reduce: (s, a) => {
    if (a.id === 'count') return { ...s, counted: yesCount(s) >= NEED ? 'yes' : 'no' };
    const flip = (i: number): S => ({ hands: s.hands.map((h, k) => (k === i ? !h : h)), counted: null });
    if (a.id === 'more') {
      const i = s.hands.indexOf(false);
      return i < 0 ? s : flip(i);
    }
    const m = /^p([0-8])$/.exec(a.id);
    return m ? flip(Number(m[1])) : s;
  },
  controls: (s) => [
    { kind: 'button', id: 'more', emoji: '✋', label: 'One more hand up', disabled: yesCount(s) === PEOPLE },
    { kind: 'button', id: 'count', emoji: '🔢', label: 'Count the votes', tone: 'gold' },
  ],
  say: (s) => {
    const yes = yesCount(s);
    if (s.counted === 'yes')
      return {
        age8: `${yes} say yes and ${PEOPLE - yes} say no. More than half said yes, so Athens builds the temple!`,
        age5: `${yes} said yes! That is more than half. We build it!`,
      };
    if (s.counted === 'no')
      return {
        age8: `${yes === 0 ? 'Nobody' : `Only ${yes}`} said yes, and ${PEOPLE - yes} said no. The bigger side wins, so there is no temple. Change some votes and count again.`,
        age5: `${yes === 0 ? 'Nobody' : `Only ${yes}`} said yes. More said no, so no temple. Try again!`,
      };
    if (yes === 0)
      return {
        age8: 'In Athens, citizens met on a hill and voted with their hands. But only free men could be citizens.',
        age5: 'People in Athens voted by putting up their hands!',
      };
    if (yes < NEED) return { age8: 'Some hands are up. Is that more than half of the 9 people?', age5: 'Hands are going up! Are there enough?' };
    return { age8: 'That looks like more than half. Count the votes to make it official!', age5: 'So many hands! Now count!' };
  },
  isDone: (s) => s.counted === 'yes',
  doneLabel: 'The people have voted!',
  Scene: ({ state: s }) => {
    const yes = yesCount(s);
    const built = s.counted === 'yes';
    return (
      <>
        <Backdrop id="gr-sky" top="#79c4f2" bottom="#fdf3d6" />
        <Cloud x={90} y={50} />
        <path d="M150 176 Q210 116 320 112 Q440 116 500 176 Z" fill="#c9b48a" />
        <path d="M0 200 Q160 150 330 168 T640 180 V360 H0 Z" fill="#b8cf8e" />
        {/* The temple goes up when more than half say yes */}
        {built ? (
          <g transform="translate(320 116)" className="sim-pop">
            <rect x="-92" y="-10" width="184" height="10" fill="#e8e2d0" stroke="#a8a08a" strokeWidth="2" />
            {Array.from({ length: 8 }, (_, i) => (
              <rect key={i} x={-84 + i * 22.4} y="-58" width="11" height="48" fill="#fffdf5" stroke="#a8a08a" strokeWidth="2" />
            ))}
            <rect x="-90" y="-68" width="180" height="11" fill="#fffdf5" stroke="#a8a08a" strokeWidth="2" />
            <path d="M-94 -68 L0 -102 L94 -68 Z" fill="#fff7dc" stroke="#a8a08a" strokeWidth="2" />
          </g>
        ) : (
          <g transform="translate(320 116)" opacity="0.6">
            <path d="M-92 0 V-58 H92 V0 M-94 -66 L0 -102 L94 -66 Z" stroke="#7c6f52" strokeWidth="3" strokeDasharray="7 7" fill="none" />
            {s.counted === null && <Label x={0} y={-22} size={34} color="#7c6f52">?</Label>}
          </g>
        )}
        {s.counted === 'no' && <Label x={320} y={92} size={28} color="#991b1b">No wins!</Label>}
        {s.hands.map((up, i) => {
          const x = 72 + i * 62;
          const y = i % 2 ? 292 : 270;
          return (
            <g key={i} data-act={`p${i}`}>
              <rect x={x - 30} y={y - 84} width="60" height="92" fill="transparent" />
              <Person x={x} y={y} s={1.35} shirt={SHIRTS[i % SHIRTS.length]} skin={SKINS[i % SKINS.length]} armsUp={up} />
            </g>
          );
        })}
        {/* The vote bar. The line marks more than half. */}
        <rect x="86" y="314" width="468" height="30" rx="15" fill="#fecaca" stroke="#7f1d1d" strokeWidth="2.5" />
        <rect x="86" y="314" width={yes * 52} height="30" rx="15" fill="#22c55e" className="sim-grow" />
        <path d="M320 306 V352" stroke="#0f172a" strokeWidth="4" strokeDasharray="5 4" />
        <Label x={48} y={337} size={22} color="#166534">{yes} yes</Label>
        <Label x={594} y={337} size={22} color="#991b1b">{PEOPLE - yes} no</Label>
      </>
    );
  },
};
