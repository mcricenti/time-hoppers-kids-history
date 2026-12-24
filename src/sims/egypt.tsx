import { Backdrop, Label, Person } from './art';
import { clamp, type SimDef } from './types';

interface S {
  water: 0 | 1 | 2; // dry, just right, soaked
  layers: number;
  last: 'start' | 'pour' | 'dry' | 'stuck' | 'sunk' | 'pulled' | 'sunny';
}

const TOP = 6;
const SAND = ['#f0cf8a', '#c89a55', '#8a6a3f'] as const;

/** Find the right amount of water, then pull stones up to build the pyramid. */
export const egyptSim: SimDef<S> = {
  id: 'egypt-pyramid-pull',
  emoji: '🔺',
  title: 'Pull the Stones, Build a Pyramid!',
  goal: {
    age8: 'Test the sand. Is it better dry, damp, or soaked? Then pull stones to build all 6 layers.',
    age5: 'Pour water on the sand. Then pull the big stones!',
  },
  initial: { water: 0, layers: 0, last: 'start' },
  reduce: (s, a) => {
    if (a.id === 'pour') return { ...s, water: clamp(s.water + 1, 0, 2) as S['water'], last: 'pour' };
    if (a.id === 'dry') return { ...s, water: clamp(s.water - 1, 0, 2) as S['water'], last: 'dry' };
    if (a.id === 'pull' && s.layers < TOP) {
      if (s.water === 0) return { ...s, last: 'stuck' };
      if (s.water === 2) return { ...s, last: 'sunk' };
      const layers = s.layers + 1;
      // Halfway up, the hot sun dries the sand, so the child gets to work it out once more.
      return layers === 3 ? { water: 0, layers, last: 'sunny' } : { ...s, layers, last: 'pulled' };
    }
    return s;
  },
  controls: (s) => [
    { kind: 'button', id: 'pour', emoji: '💧', label: 'Pour water', disabled: s.water === 2 || s.layers === TOP },
    { kind: 'button', id: 'dry', emoji: '☀️', label: 'Let it dry', tone: 'soft', disabled: s.water === 0 || s.layers === TOP },
    { kind: 'button', id: 'pull', emoji: '💪', label: 'Pull!', tone: 'gold', disabled: s.layers === TOP },
  ],
  say: ({ water, layers, last }) => {
    if (layers === TOP)
      return {
        age8: 'You built it! The real Great Pyramid used about 2.3 million blocks and took about 20 years.',
        age5: 'Hooray! You built a pyramid! The real one took about 20 years!',
      };
    if (last === 'stuck')
      return {
        age8: 'Stuck! Dry sand piles up in front of the sled. What could make the sand firm?',
        age5: 'Uh oh, stuck! The sand is too dry. Pour some water!',
      };
    if (last === 'sunk')
      return {
        age8: 'Squish! Too much water turns the sand to mush, and the sled sinks. Let it dry a little.',
        age5: 'Squish! Too wet! Let the sun dry it a little.',
      };
    if (last === 'sunny')
      return {
        age8: 'Three layers! But the hot sun has dried the sand again. What will you do?',
        age5: 'Three layers! Oh no, the sun dried the sand. Pour more water!',
      };
    if (last === 'pulled')
      return {
        age8: 'Whoosh! Damp sand is firm, so the sled slides with about half the pull. Another layer is up!',
        age5: 'Whoosh! The stone slides up! Pull again!',
      };
    if (last === 'start')
      return {
        age8: 'The sand is dry and the stone is heavy. Try a pull and see what happens.',
        age5: 'That stone is so heavy! Can you pull it?',
      };
    if (water === 1)
      return {
        age8: 'Now the sand is damp and firm, like sand for a sandcastle. Try a pull.',
        age5: 'The sand is just a little wet. Now pull!',
      };
    if (water === 2)
      return {
        age8: 'Splash! Now there are puddles. Will the sled still slide?',
        age5: 'Splash! Puddles! Try to pull.',
      };
    return { age8: 'The sand is dry again.', age5: 'The sand is dry again.' };
  },
  isDone: (s) => s.layers === TOP,
  doneLabel: 'Pyramid built!',
  Scene: ({ state: { water, layers, last } }) => {
    const stuck = last === 'stuck';
    const sunk = last === 'sunk';
    return (
      <>
        <Backdrop id="eg-sky" top="#7cc8f5" bottom="#fdf1cf" />
        <circle cx="70" cy="58" r="30" fill="#fde047" />
        <path d="M0 236 Q160 208 330 234 T640 226 V360 H0 Z" fill="#f3d795" />
        <rect y="252" width="640" height="108" fill="#f0cf8a" />
        {/* The pyramid, one layer at a time */}
        <g transform="translate(494 256)">
          {Array.from({ length: TOP }, (_, i) => {
            const w = 256 - i * 42;
            const y = -(i + 1) * 32;
            const next = 256 - (i + 1) * 42;
            const on = i < layers;
            const finished = layers === TOP;
            return (
              <g key={i} opacity={on ? 1 : 0.35}>
                <path
                  d={`M${-w / 2} ${y + 32} L${-next / 2} ${y} H${next / 2} L${w / 2} ${y + 32} Z`}
                  fill={on ? (finished ? '#fff7df' : i % 2 ? '#e5b968' : '#eec67a') : 'none'}
                  stroke={on ? '#a97b32' : '#8a6a3f'}
                  strokeWidth="2.5"
                  strokeDasharray={on ? undefined : '6 6'}
                />
                {on &&
                  !finished &&
                  [-1, 0, 1].map((k) => (
                    <path key={k} d={`M${k * (w / 5)} ${y} V${y + 32}`} stroke="#a97b32" strokeWidth="1.6" />
                  ))}
              </g>
            );
          })}
          {layers === TOP && <path d="M-6 -194 L0 -206 L6 -194 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />}
        </g>
        {/* The sled track shows how wet the sand is */}
        <rect x="14" y="292" width="430" height="34" rx="17" fill={SAND[water]} className="sim-color" />
        {water === 2 &&
          [70, 190, 300, 400].map((x) => (
            <ellipse key={x} cx={x} cy="309" rx="30" ry="8" fill="#60a5fa" opacity="0.85" />
          ))}
        {/* A stone gliding to the pyramid after a good pull */}
        {(last === 'pulled' || last === 'sunny') && (
          <g key={layers} className="sim-haul">
            <rect x="80" y="252" width="62" height="42" rx="4" fill="#e5b968" stroke="#a97b32" strokeWidth="3" />
          </g>
        )}
        <g transform={`translate(0 ${sunk ? 14 : 0}) rotate(${stuck ? 4 : 0} 110 300)`}>
          <rect x="80" y="252" width="62" height="42" rx="4" fill="#eec67a" stroke="#a97b32" strokeWidth="3" />
          <path d="M64 296 H154 Q166 296 168 286" stroke="#7c4a1e" strokeWidth="9" fill="none" strokeLinecap="round" />
        </g>
        {stuck && <path d="M150 304 Q176 262 204 304 Z" fill="#e2bb6c" stroke="#b98c3f" strokeWidth="2" />}
        <path d="M166 284 L330 272" stroke="#8b5a2b" strokeWidth="3" />
        {[224, 262, 300, 338].map((x, i) => (
          <Person
            key={x}
            x={x}
            y={306}
            s={1.05}
            lean={layers === TOP ? 0 : 12}
            armsUp={layers === TOP}
            shirt={i % 2 ? '#fff7ed' : '#fef3c7'}
            skin={['#8d5a34', '#a86f45', '#7a4a29', '#9b643c'][i]}
            hair="#1c1410"
          />
        ))}
        {/* The water pourer */}
        <Person x={40} y={300} s={1.05} shirt="#38bdf8" skin="#8d5a34" hair="#1c1410" />
        <path d="M46 262 h18 l-3 18 h-12 Z" fill="#b45309" />
        <Label x={214} y={348} size={18} color="#5b3a12" halo="#fff3d2">
          {['Dry sand', 'Damp sand', 'Soaked sand'][water]}
        </Label>
      </>
    );
  },
};
