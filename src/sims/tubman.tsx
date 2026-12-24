import { Label, Move, Pine, Stars } from './art';
import { clamp, type SimDef } from './types';

interface S {
  leg: number; // 0..3 stretches walked
  look: number; // 0..100, which way we face
  last: 'start' | 'looked' | 'walked' | 'lost';
}

/** Where the North Star is on each stretch, because the path bends. */
const NORTH = [74, 24, 58];
const LEGS = NORTH.length;
const NEAR = 7;
const PX = 9;

const facesNorth = (s: S) => s.leg < LEGS && Math.abs(s.look - NORTH[s.leg]) <= NEAR;

/** Drawn around the North Star at (0, 0). The two end stars of the bowl point right at it. */
const DIPPER = [
  [-95, 90], [-114, 108], [-141, 82], [-131, 58], [-152, 40], [-170, 30], [-196, 24],
] as const;

/** Look around the night sky, find the North Star, and walk toward freedom. */
export const tubmanSim: SimDef<S> = {
  id: 'tubman-north-star-walk',
  emoji: '🌟',
  title: 'Find the North Star',
  goal: {
    age8: 'Slide to look around the sky. Find the Big Dipper. Its two end stars point to the North Star. Then walk north.',
    age5: 'Slide to look at the sky. Find the big bright star! Then walk to it.',
  },
  initial: { leg: 0, look: 10, last: 'start' },
  reduce: (s, a) => {
    if (s.leg === LEGS) return s;
    if (a.id === 'look') return { ...s, look: clamp(a.value ?? s.look, 0, 100), last: 'looked' };
    if (a.id === 'walk') return facesNorth(s) ? { ...s, leg: s.leg + 1, last: 'walked' } : { ...s, last: 'lost' };
    return s;
  },
  controls: (s) =>
    s.leg === LEGS
      ? []
      : [
          {
            kind: 'slider',
            id: 'look',
            label: 'Look around the sky',
            min: 0,
            max: 100,
            step: 1,
            value: s.look,
            jump: 10,
            startEmoji: '👈',
            endEmoji: '👉',
          },
          { kind: 'button', id: 'walk', emoji: '👣', label: 'Walk this way', tone: 'gold' },
        ],
  say: (s) => {
    if (s.leg === LEGS)
      return {
        age8: 'The sun is coming up over Pennsylvania. Harriet is free! She walked about 90 miles, and then she went back to help others.',
        age5: 'The sun is up. Harriet is free! Soon she will go back to help more people.',
      };
    if (facesNorth(s))
      return {
        age8: 'There it is! The North Star always shows which way is north. Walk toward it, quietly.',
        age5: 'You found the North Star! Now walk, very quietly.',
      };
    if (s.last === 'lost')
      return {
        age8: 'Stop! This is not north. Without a map, Harriet had to be sure. Look for the North Star.',
        age5: 'Not this way! Look for the big bright star first.',
      };
    if (s.last === 'walked')
      return {
        age8: 'Good. But now the path bends around a stream, and the star is out of sight. Find it again.',
        age5: 'Good walking! The path turned. Find the star again!',
      };
    return {
      age8: 'It is a dark night in Maryland. Harriet has no map and no phone. The sky can help her.',
      age5: 'It is dark. Harriet has no map. The stars can help!',
    };
  },
  isDone: (s) => s.leg === LEGS,
  doneLabel: 'Free at last',
  Scene: ({ state: s }) => {
    const free = s.leg === LEGS;
    const target = free ? s.look : NORTH[s.leg];
    const starX = 320 + (target - s.look) * PX;
    const found = facesNorth(s);
    return (
      <>
        <defs>
          <linearGradient id="tb-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={free ? '#7ea6d9' : '#0a1030'} />
            <stop offset="1" stopColor={free ? '#fcd18b' : '#25345f'} />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#tb-sky)" />
        {!free && (
          <>
            <Move x={(50 - s.look) * 2} y={0}>
              <Stars opacity={0.75} />
              <g transform="translate(-620 0)"><Stars opacity={0.75} /></g>
              <g transform="translate(620 0)"><Stars opacity={0.75} /></g>
            </Move>
            <Move x={starX} y={62}>
              <path
                d={`M${DIPPER.map(([x, y]) => `${x} ${y}`).slice(0, 4).join(' L')} Z M${DIPPER.slice(3).map(([x, y]) => `${x} ${y}`).join(' L')}`}
                stroke="#93c5fd"
                strokeOpacity="0.7"
                strokeWidth="2"
                fill="none"
              />
              {DIPPER.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={i < 2 ? 6 : 4.5} fill={i < 2 ? '#fde68a' : '#f8fafc'} />
              ))}
              {found && <path d="M-114 108 L-10 9" stroke="#fde047" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" />}
              <g className={found ? 'sim-pulse' : undefined}>
                <path d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5 Z" fill="#fef08a" />
                <circle r="6" fill="#ffffff" />
              </g>
              {found && <Label x={0} y={46} size={19} color="#fef9c3" halo="#0a1030">North Star</Label>}
              <Label x={-168} y={4} size={16} color="#dbeafe" halo="#0a1030">Big Dipper</Label>
            </Move>
          </>
        )}
        {free && (
          <g>
            <circle cx="320" cy="214" r="54" fill="#fde047" />
            <circle cx="320" cy="214" r="82" fill="#fde047" opacity="0.25" />
          </g>
        )}
        <path d="M0 232 Q160 196 330 224 T640 214 V360 H0 Z" fill={free ? '#7aa35a' : '#12203a'} className="sim-color" />
        <Move x={(50 - s.look) * 5} y={0}>
          {Array.from({ length: 17 }, (_, i) => {
            const x = -230 + i * 70;
            // Leave a gap in the trees where the path goes.
            return Math.abs(x - 320 - (target - 50) * 5) < 60 ? null : (
              <Pine key={i} x={x} y={276 + (i % 3) * 8} s={1.35 + (i % 2) * 0.3} color={free ? '#3f7a3a' : '#0b1a2c'} />
            );
          })}
        </Move>
        <path d="M0 278 Q320 256 640 278 V360 H0 Z" fill={free ? '#5b8c45' : '#0d1a2e'} className="sim-color" />
        <path d="M270 360 Q300 304 316 270 H326 Q344 304 376 360 Z" fill={free ? '#d9bd86' : '#2c3b5c'} className="sim-color" />
        {/* Harriet, in a long dress, shawl, and head wrap */}
        <g transform="translate(322 344)">
          <g key={`${s.leg}-${s.last === 'walked'}`} className={s.last === 'walked' ? 'sim-bob' : undefined}>
            <path d="M-17 0 Q-13 -34 0 -50 Q13 -34 17 0 Z" fill="#7c4a5e" />
            <path d="M-13 -26 Q-14 -48 0 -52 Q14 -48 13 -26 Q0 -18 -13 -26 Z" fill="#a16207" />
            <circle cy="-60" r="10.5" fill="#6b4226" />
            <path d="M-11.5 -60 A11.5 12 0 0 1 11.5 -60 Q0 -68 -11.5 -60 Z" fill="#fef3c7" />
            <circle cx="9" cy="-68" r="4" fill="#fef3c7" />
          </g>
        </g>
        {s.last === 'lost' && <Label x={356} y={284} size={34} color="#fef08a" halo="#0a1030">?</Label>}
        {/* How far she has come */}
        <g transform="translate(24 336)">
          <path d="M0 0 H180" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="9" strokeLinecap="round" />
          {s.leg > 0 && <path d={`M0 0 H${s.leg * 60}`} stroke="#fde047" strokeWidth="9" strokeLinecap="round" />}
          <Label x={0} y={-16} size={16} anchor="start" color="#ffffff" halo="#0d1a2e">Maryland</Label>
        </g>
        <Label x={614} y={341} size={17} anchor="end" color="#ffffff" halo="#0d1a2e">
          {free ? 'Pennsylvania!' : s.leg === 0 ? '90 miles to go' : `About ${90 - s.leg * 30} miles to go`}
        </Label>
      </>
    );
  },
};
