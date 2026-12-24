import { Emoji, Label } from './art';
import { clamp, type SimDef } from './types';

interface S {
  trip: number; // 0..100 percent of the way to the ocean
}

/** Real map positions (longitude, latitude) turned into picture points. */
const pt = (lon: number, lat: number) => ({ x: 56 + ((lon + 124) / 34) * 508, y: 300 - (lat - 38) * 22 });
const ROUTE = [
  { ...pt(-90.2, 38.7), at: 0 },
  { ...pt(-94.8, 39.3), at: 9 },
  { ...pt(-96.1, 41.6), at: 18 },
  { ...pt(-99.4, 43.6), at: 28 },
  { ...pt(-100.6, 45.6), at: 36 },
  { ...pt(-101.4, 47.3), at: 42 },
  { ...pt(-104.2, 48.0), at: 50 },
  { ...pt(-108.5, 47.7), at: 58 },
  { ...pt(-111.3, 47.4), at: 64 },
  { ...pt(-113.4, 45.0), at: 72 },
  { ...pt(-116.0, 46.4), at: 82 },
  { ...pt(-119.0, 46.0), at: 89 },
  { ...pt(-121.5, 45.6), at: 95 },
  { ...pt(-123.8, 46.2), at: 100 },
];

function place(trip: number): { x: number; y: number } {
  for (let i = 1; i < ROUTE.length; i += 1) {
    const a = ROUTE[i - 1];
    const b = ROUTE[i];
    if (trip <= b.at) {
      const k = (trip - a.at) / (b.at - a.at);
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
    }
  }
  return ROUTE[ROUTE.length - 1];
}
const line = `M${ROUTE.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L')}`;

const FINDS = [
  { at: 28, x: 424, y: 200, emoji: '🐿️', name: 'Prairie dogs' },
  { at: 42, x: 398, y: 52, emoji: '🛖', name: 'Mandan villages' },
  { at: 64, x: 262, y: 52, emoji: '💦', name: 'Great Falls' },
  { at: 74, x: 212, y: 196, emoji: '🐎', name: 'Shoshone horses' },
  { at: 100, x: 74, y: 170, emoji: '🌊', name: 'Pacific Ocean' },
];

/** Travel west and fill in a blank map, the way Clark did. */
export const lewisClarkSim: SimDef<S> = {
  id: 'lc-map-maker',
  emoji: '🗺️',
  title: 'Draw the Map to the Pacific!',
  goal: {
    age8: 'The map is blank! Slide to travel west with the Corps of Discovery, and fill it in as you go.',
    age5: 'The map is empty! Slide to go exploring and fill it in!',
  },
  initial: { trip: 0 },
  reduce: (s, a) => (a.id === 'go' ? { trip: clamp(a.value ?? s.trip, 0, 100) } : s),
  controls: (s) => [
    { kind: 'slider', id: 'go', label: 'Travel west', min: 0, max: 100, step: 2, value: s.trip, jump: 14, startEmoji: '🏠', endEmoji: '🌊' },
  ],
  say: ({ trip }) => {
    if (trip < 6)
      return {
        age8: 'It is May 1804, near St. Louis. The boats are packed. People in the East have no good map of the West.',
        age5: 'The boats are ready! What is out there?',
      };
    if (trip < 28)
      return { age8: 'Up the Missouri River you go, rowing and pulling the boats against the water.', age5: 'Row, row, row up the big river!' };
    if (trip < 41)
      return { age8: 'The Great Plains! Look, prairie dogs. Lewis writes about them in his journal.', age5: 'Pop! Look at the prairie dogs!' };
    if (trip < 50)
      return {
        age8: 'You spend a cold winter by the Mandan villages. Sacagawea joins the trip here.',
        age5: 'Brr, winter! Meet Sacagawea. She will help!',
      };
    if (trip < 70)
      return { age8: 'The Great Falls of the Missouri! The boats must be dragged around them on land. It takes weeks.', age5: 'Big waterfalls! We have to walk around!' };
    if (trip < 82)
      return {
        age8: 'The Rocky Mountains. The Shoshone trade horses, and Sacagawea finds her brother!',
        age5: 'Tall mountains! Now we ride horses!',
      };
    if (trip < 99)
      return { age8: 'The Nez Perce share food and help make canoes. Now the rivers run west, down to the sea.', age5: 'New friends give us food. Paddle, paddle!' };
    return {
      age8: 'Ocean in view! It is November 1805. It took about a year and a half, and now there is a map.',
      age5: 'You made it to the ocean! And you made a map!',
    };
  },
  isDone: (s) => s.trip >= 99,
  doneLabel: 'You mapped the way west!',
  Scene: ({ state: { trip } }) => {
    const here = place(trip);
    const edge = trip >= 99 ? 0 : here.x - 34;
    const vehicle = trip > 64 && trip < 82 ? '🐎' : '🛶';
    return (
      <>
        <defs>
          <clipPath id="lc-seen">
            <rect x={edge} width={640 - edge} height="360" />
          </clipPath>
        </defs>
        {/* Blank paper */}
        <rect width="640" height="360" fill="#f3e3bd" />
        {[90, 190, 290, 390, 490].map((x, i) => (
          <text key={x} x={x} y={i % 2 ? 130 : 250} fontSize="50" fontWeight="800" fill="#d6c08c" textAnchor="middle" className="sim-label">
            ?
          </text>
        ))}
        {/* The part that has been explored */}
        <g clipPath="url(#lc-seen)">
          <rect width="640" height="360" fill="#cfe3a4" />
          <rect x="300" width="190" height="360" fill="#e6dc96" />
          <path d="M60 0 L50 80 L62 130 L48 200 L66 280 L58 360 H0 V0 Z" fill="#4aa3df" stroke="#2b7bb3" strokeWidth="3" />
          {[
            [226, 100], [196, 150], [236, 162], [208, 236], [250, 240], [226, 300], [270, 130], [282, 300], [184, 88],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M-26 20 L0 -24 L26 20 Z" fill="#8f97a3" stroke="#5b6472" strokeWidth="2" />
              <path d="M-9 -9 L0 -24 L9 -9 L3 -5 L-3 -9 Z" fill="#ffffff" />
            </g>
          ))}
          <path d={line} stroke="#3b9bd8" strokeWidth="13" fill="none" strokeLinejoin="round" strokeLinecap="round" opacity="0.75" />
          {[[520, 170], [560, 210], [540, 120], [600, 160], [590, 90], [500, 300]].map(([x, y], i) => (
            <Emoji key={i} x={x} y={y} size={26}>🌳</Emoji>
          ))}
          <Emoji x={436} y={272} size={32}>🦬</Emoji>
          <Emoji x={360} y={236} size={32}>🦬</Emoji>
          <path d={line} stroke="#b91c1c" strokeWidth="4" strokeDasharray="3 10" strokeLinecap="round" fill="none" />
        </g>
        <circle cx={ROUTE[0].x} cy={ROUTE[0].y} r="8" fill="#b91c1c" stroke="#ffffff" strokeWidth="3" />
        <Label x={552} y={324} size={18}>St. Louis</Label>
        {FINDS.map(
          (f) =>
            trip >= f.at - 1 && (
              <g key={f.name} className="sim-pop">
                <Emoji x={f.x} y={f.y - 18} size={34}>{f.emoji}</Emoji>
                <Label x={f.x} y={f.y + 14} size={15}>{f.name}</Label>
              </g>
            ),
        )}
        <g transform={`translate(${here.x} ${here.y})`}>
          <circle r="23" fill="#ffffff" stroke="#b91c1c" strokeWidth="4" />
          <Emoji x={0} y={0} size={28}>{vehicle}</Emoji>
        </g>
      </>
    );
  },
};
