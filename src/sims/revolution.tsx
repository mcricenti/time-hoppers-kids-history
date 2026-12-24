import { Emoji, Label, Move, Stars } from './art';
import type { SimDef } from './types';

interface S {
  round: 0 | 1; // 0 = practice, 1 = the real night
  hung: [boolean, boolean];
  sent: null | 'right' | 'wrong';
}

const count = (s: S) => s.hung.filter(Boolean).length;
/** Practice: by land (1). April 18, 1775: by sea (2). */
const ANSWER = [1, 2] as const;
const bySea = (s: S) => s.round === 1;

/** Watch which way the soldiers go, then hang the right number of lanterns. */
export const revolutionSim: SimDef<S> = {
  id: 'rev-lantern-code',
  emoji: '🏮',
  title: 'Send the Secret Signal!',
  goal: {
    age8: 'One lantern if by land, two if by sea. Watch the soldiers, hang the lanterns, then send the signal.',
    age5: 'One light for land. Two lights for water. Which way are they going?',
  },
  initial: { round: 0, hung: [false, false], sent: null },
  reduce: (s, a) => {
    if (a.id === 'next' && s.sent === 'right' && s.round === 0) return { round: 1, hung: [false, false], sent: null };
    if (s.sent === 'right') return s;
    if (a.id === 'hang') {
      if (!s.hung[0]) return { ...s, hung: [true, s.hung[1]], sent: null };
      if (!s.hung[1]) return { ...s, hung: [true, true], sent: null };
      return s;
    }
    if (a.id === 'down') {
      if (s.hung[1]) return { ...s, hung: [s.hung[0], false], sent: null };
      if (s.hung[0]) return { ...s, hung: [false, false], sent: null };
      return s;
    }
    if (a.id === 'w0') return { ...s, hung: [!s.hung[0], s.hung[1]], sent: null };
    if (a.id === 'w1') return { ...s, hung: [s.hung[0], !s.hung[1]], sent: null };
    if (a.id === 'send' && count(s) > 0) return { ...s, sent: count(s) === ANSWER[s.round] ? 'right' : 'wrong' };
    return s;
  },
  controls: (s) => {
    if (s.sent === 'right')
      return s.round === 0 ? [{ kind: 'button', id: 'next', emoji: '🌙', label: 'Now the real night!', tone: 'green' }] : [];
    return [
      { kind: 'button', id: 'hang', emoji: '🏮', label: 'Hang a lantern', disabled: count(s) === 2 },
      { kind: 'button', id: 'down', emoji: '↩️', label: 'Take one down', tone: 'soft', disabled: count(s) === 0 },
      { kind: 'button', id: 'send', emoji: '✨', label: 'Send the signal!', tone: 'gold', disabled: count(s) === 0 },
    ];
  },
  say: (s) => {
    if (s.sent === 'right')
      return s.round === 0
        ? { age8: 'Right! One lantern means they are going by land. That was practice. Are you ready for the real night?', age5: 'Yes! One light for land! Now the real night!' }
        : {
            age8: 'Two lanterns: by sea! The riders see it and gallop off to warn everyone. This really happened on April 18, 1775.',
            age5: 'Yes! Two lights! Go, riders, go! Wake everyone up!',
          };
    if (s.sent === 'wrong')
      return {
        age8: `Oh no, that signal says they are going by ${count(s) === 1 ? 'land' : 'sea'}. Look again! Where are the soldiers?`,
        age5: 'Oops! Look at the soldiers again. Are they on land or on water?',
      };
    if (count(s) > 0)
      return {
        age8: count(s) === 1 ? 'One lantern is glowing. That means by land. Is that right?' : 'Two lanterns are glowing. That means by sea. Is that right?',
        age5: count(s) === 1 ? 'One light. That means land!' : 'Two lights. That means water!',
      };
    return s.round === 0
      ? { age8: 'Practice time. The soldiers are marching down the road. Which signal do you need?', age5: 'The soldiers are walking on the road. How many lights?' }
      : { age8: 'It is the real night. The soldiers are climbing into boats! Which signal do you need?', age5: 'Look! The soldiers are in boats! How many lights?' };
  },
  isDone: (s) => s.round === 1 && s.sent === 'right',
  doneLabel: 'Everyone is warned!',
  Scene: ({ state: s }) => {
    const sea = bySea(s);
    const go = s.sent === 'right';
    return (
      <>
        <defs>
          <linearGradient id="rv-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0c1338" />
            <stop offset="1" stopColor="#3a4a86" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#rv-sky)" />
        <Stars />
        <circle cx="580" cy="54" r="26" fill="#fef9c3" />
        <path d="M0 226 H640 V360 H0 Z" fill="#2f5a45" />
        {/* River and road */}
        <path d="M0 254 H222 Q246 290 232 322 H0 Z" fill="#2f78b5" stroke="#1c4f7c" strokeWidth="3" />
        <path d="M14 276 q12 -8 24 0 t24 0 M130 302 q12 -8 24 0 t24 0" stroke="#bae6fd" strokeWidth="3" fill="none" />
        <path d="M0 340 H640" stroke="#b08a5b" strokeWidth="34" />
        {/* The soldiers */}
        <g key={`${s.round}`} className="sim-bob">
          {sea
            ? [54, 156].map((x) => (
                <g key={x} transform={`translate(${x} 280)`}>
                  {[-22, 0, 22].map((dx) => <Redcoat key={dx} x={dx} y={6} />)}
                  <path d="M-46 0 H46 Q38 22 24 22 H-24 Q-38 22 -46 0 Z" fill="#7c4a1e" stroke="#4a2a0f" strokeWidth="2.5" />
                </g>
              ))
            : [36, 78, 120, 162, 204].map((x) => <Redcoat key={x} x={x} y={342} />)}
        </g>
        {/* Old North Church */}
        <g transform="translate(330 0)">
          <path d="M-20 62 L0 6 L20 62 Z" fill="#475569" />
          <rect x="-26" y="62" width="52" height="16" fill="#f8fafc" />
          <rect x="-62" y="78" width="124" height="94" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="3" />
          <rect x="-72" y="170" width="144" height="152" fill="#a3532f" stroke="#6b3018" strokeWidth="3" />
          <path d="M-18 322 V276 a18 18 0 0 1 36 0 V322 Z" fill="#451a03" />
          <path d="M-52 214 V200 a9 9 0 0 1 18 0 V214 Z M34 214 V200 a9 9 0 0 1 18 0 V214 Z" fill="#fde68a" opacity="0.6" />
          {[0, 1].map((i) => {
            const on = s.hung[i];
            return (
              <g key={i} transform={`translate(${i ? 30 : -30} 126)`} data-act={`w${i}`}>
                {on && <circle r="58" fill="#fbbf24" opacity="0.32" className="sim-pulse" />}
                <path d="M-22 36 V-14 a22 22 0 0 1 44 0 V36 Z" fill={on ? '#7c2d12' : '#1e293b'} stroke="#94a3b8" strokeWidth="3" />
                {on && (
                  <g>
                    <path d="M0 -34 V-14" stroke="#e5e7eb" strokeWidth="2.5" />
                    <rect x="-12" y="-14" width="24" height="34" rx="5" fill="#fde047" stroke="#a16207" strokeWidth="3" />
                    <path d="M0 14 Q-8 4 0 -8 Q8 4 0 14 Z" fill="#f97316" />
                  </g>
                )}
              </g>
            );
          })}
        </g>
        {/* The rider waits for the signal */}
        <Move x={go ? 590 : 480} y={go ? 322 : 316}>
          <g key={String(go)} className={go ? 'sim-bob' : undefined}>
            <Emoji x={0} y={0} size={56} flip>🏇</Emoji>
          </g>
        </Move>
        {[440, 520, 596].map((x, i) => (
          <g key={x} transform={`translate(${x} ${254 - (i % 2) * 14})`}>
            <path d="M-24 0 L0 -22 L24 0 Z" fill="#334155" />
            <rect x="-19" y="0" width="38" height="28" fill="#64748b" />
            <rect x="-7" y="7" width="14" height="13" fill={go && sea ? '#fde047' : '#1e293b'} className="sim-color" />
          </g>
        ))}
        {s.sent === 'wrong' && <Emoji x={480} y={264} size={40}>❓</Emoji>}
        {go && <Label x={500} y={196} size={26} color="#fef08a" halo="#0c1338">{sea ? 'By sea!' : 'By land!'}</Label>}
      </>
    );
  },
};

function Redcoat({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-4 -12 L-5 0 M4 -12 L5 0" stroke="#f1f5f9" strokeWidth="5" strokeLinecap="round" />
      <path d="M-9 -10 Q-10 -32 0 -32 Q10 -32 9 -10 Z" fill="#dc2626" />
      <path d="M-6 -30 L6 -14 M6 -30 L-6 -14" stroke="#ffffff" strokeWidth="2.5" />
      <circle cy="-39" r="8" fill="#e7b98f" />
      <path d="M-13 -43 Q0 -58 13 -43 Z" fill="#111827" />
    </g>
  );
}
