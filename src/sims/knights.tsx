import { Backdrop, Cloud, Emoji, Move, Person } from './art';
import type { SimDef } from './types';

const PARTS = ['hill', 'keep', 'wall', 'moat', 'bridge'] as const;
type Part = (typeof PARTS)[number];

interface S {
  built: Record<Part, boolean>;
  up: boolean;
  last: 'start' | Part | 'raised' | 'lowered';
}

const INFO: Record<Part, { emoji: string; label: string; age8: string; age5: string }> = {
  hill: { emoji: '⛰️', label: 'Hill', age8: 'A tall hill lets guards see far away, and it is tiring for enemies to climb.', age5: 'Up high, the guards can see far away!' },
  keep: { emoji: '🗼', label: 'Keep', age8: 'The keep is the strongest tower. The family can hide there if there is trouble.', age5: 'The keep is the biggest, strongest tower!' },
  wall: { emoji: '🧱', label: 'Walls', age8: 'Thick stone walls go all the way around. Guards hide behind the bumpy tops.', age5: 'Big stone walls keep everyone safe!' },
  moat: { emoji: '💧', label: 'Moat', age8: 'Splash! The moat is a deep ditch. Now nobody can walk right up to the walls.', age5: 'Splash! Water all around the castle!' },
  bridge: { emoji: '🚪', label: 'Drawbridge', age8: 'Friends need a way in. A drawbridge goes down for them and up for enemies.', age5: 'A bridge that goes up and down!' },
};

const builtCount = (s: S) => PARTS.filter((p) => s.built[p]).length;

/** Add each part of a castle in any order, then raise the drawbridge. */
export const knightsSim: SimDef<S> = {
  id: 'knight-castle-builder',
  emoji: '🏰',
  title: 'Build Your Own Castle!',
  goal: {
    age8: 'Add the 5 parts in any order you like. Then use the drawbridge to keep the enemy knights out.',
    age5: 'Tap to build your castle! Then pull up the bridge!',
  },
  initial: { built: { hill: false, keep: false, wall: false, moat: false, bridge: false }, up: false, last: 'start' },
  reduce: (s, a) => {
    if ((PARTS as readonly string[]).includes(a.id)) {
      const p = a.id as Part;
      return s.built[p] ? s : { ...s, built: { ...s.built, [p]: true }, last: p };
    }
    if (a.id === 'crank' && builtCount(s) === PARTS.length) return { ...s, up: !s.up, last: s.up ? 'lowered' : 'raised' };
    return s;
  },
  controls: (s) =>
    builtCount(s) === PARTS.length
      ? [{ kind: 'button', id: 'crank', emoji: '⛓️', label: s.up ? 'Lower the bridge' : 'Raise the bridge!', tone: 'gold' }]
      : PARTS.map((p) => ({ kind: 'button' as const, id: p, emoji: INFO[p].emoji, label: INFO[p].label, disabled: s.built[p] })),
  say: (s) => {
    if (s.last === 'start')
      return { age8: 'Here is an empty field. What does a castle need to keep people safe?', age5: 'Here is a big field. Let us build a castle!' };
    if (s.last === 'raised')
      return {
        age8: 'Clank, clank! The bridge is up and the enemy knights are stuck. A real stone castle could take years to build.',
        age5: 'Clank, clank! The bridge is up! They cannot get in!',
      };
    if (s.last === 'lowered') return { age8: 'The bridge is down again. Better hope they are friends!', age5: 'The bridge is down! Come in, friends!' };
    const { age8, age5 } = INFO[s.last];
    if (builtCount(s) === PARTS.length)
      return { age8: `${age8} Your castle is done, but look who is coming! Raise the bridge!`, age5: `${age5} Oh no, here they come! Pull it up!` };
    return { age8, age5 };
  },
  isDone: (s) => s.last === 'raised',
  doneLabel: 'Your castle is safe!',
  Scene: ({ state: { built, up } }) => {
    const all = PARTS.every((p) => built[p]);
    const lift = built.hill ? 0 : 26;
    const stone = '#b9b3a8';
    const line = '#6d675d';
    return (
      <>
        <Backdrop id="kn-sky" top="#8ccff5" bottom="#f4fbff" />
        <Cloud x={96} y={56} />
        <Cloud x={560} y={44} s={0.9} />
        <path d="M0 238 Q150 206 330 234 T640 226 V360 H0 Z" fill="#8fc67a" />
        <rect y="256" width="640" height="104" fill="#79b563" />
        {built.hill && <path d="M150 268 Q206 178 300 172 H350 Q444 178 500 268 Z" fill="#6aa455" className="sim-pop" />}
        {built.keep && (
          <Move x={325} y={lift}>
            <g className="sim-pop">
              <rect x="-46" y="58" width="92" height="142" fill={stone} stroke={line} strokeWidth="3" />
              <path d="M-52 60 V40 H-32 V50 H-12 V40 H12 V50 H32 V40 H52 V60 Z" fill={stone} stroke={line} strokeWidth="3" />
              <path d="M0 40 V8" stroke="#4b3621" strokeWidth="4" />
              <path d="M0 8 L34 18 L0 28 Z" fill="#7c3aed" />
              {[[-20, 84], [20, 84], [0, 122]].map(([x, y]) => (
                <path key={`${x}${y}`} d={`M${x - 6} ${y + 22} V${y + 6} a6 6 0 0 1 12 0 V${y + 22} Z`} fill="#3f3a33" />
              ))}
              <path d="M-46 96 h20 M10 108 h36 M-46 140 h26 M22 152 h24" stroke={line} strokeWidth="2" opacity="0.6" />
            </g>
          </Move>
        )}
        {built.wall && (
          <g className="sim-pop">
            {[182, 420].map((x) => (
              <g key={x}>
                <rect x={x} y="162" width="52" height="116" fill="#c9c3b7" stroke={line} strokeWidth="3" />
                <path d={`M${x - 5} 164 V146 H${x + 11} V154 H${x + 20} V146 H${x + 34} V154 H${x + 42} V146 H${x + 57} V164 Z`} fill="#c9c3b7" stroke={line} strokeWidth="3" />
                <path d={`M${x + 20} 206 V192 a6 6 0 0 1 12 0 V206 Z`} fill="#3f3a33" />
              </g>
            ))}
            <path
              d="M234 278 V200 H246 V210 H260 V200 H274 V210 H288 V200 H302 V210 H316 V200 H338 V210 H352 V200 H366 V210 H380 V200 H394 V210 H408 V200 H420 V278 Z"
              fill="#d6d0c4"
              stroke={line}
              strokeWidth="3"
            />
            <path d="M296 278 V244 a30 30 0 0 1 60 0 V278 Z" fill="#3f3a33" />
            <path d="M240 232 h30 M252 252 h34 M372 232 h34 M366 252 h36" stroke={line} strokeWidth="2" opacity="0.6" />
          </g>
        )}
        {built.moat && (
          <g className="sim-pop">
            <path d="M128 280 Q326 262 524 280 L546 310 Q326 326 106 310 Z" fill="#3b9bd8" stroke="#1d6fa5" strokeWidth="3" />
            <path d="M160 294 q10 -7 20 0 t20 0 M440 296 q10 -7 20 0 t20 0 M214 306 q10 -6 20 0" stroke="#e0f2fe" strokeWidth="3" fill="none" />
            <Emoji x={206} y={288} size={20}>🦆</Emoji>
          </g>
        )}
        {built.bridge && (
          <g className="sim-pop" data-act={all ? 'crank' : undefined}>
            <g className="sim-move" style={{ transform: up ? 'translate(326px, 278px) scale(1, -0.95)' : 'translate(326px, 278px) scale(1, 1)' }}>
              <path d={up ? 'M-29 0 H29 V60 H-29 Z' : 'M-29 0 H29 L38 44 H-38 Z'} fill="#a9713c" stroke="#5b3716" strokeWidth="3" />
              <path d="M-31 14 H31 M-34 29 H34" stroke="#5b3716" strokeWidth="2.5" />
            </g>
            <path d={up ? 'M298 214 V226 M354 214 V226' : 'M298 216 L290 316 M354 216 L362 316'} stroke="#334155" strokeWidth="3" strokeDasharray="5 3" />
          </g>
        )}
        {/* Trouble arrives once the castle is finished */}
        <Move x={all ? 0 : 260} y={0}>
          <Emoji x={500} y={330} size={44}>🏇</Emoji>
          <Emoji x={572} y={334} size={44}>🏇</Emoji>
          {up && <Emoji x={536} y={288} size={34}>💢</Emoji>}
        </Move>
        <Person x={64} y={342} s={1.5} shirt="#7c3aed" armsUp={up} />
      </>
    );
  },
};
