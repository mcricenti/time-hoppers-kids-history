import type { CSSProperties, ReactNode } from 'react';

/** Every sim picture is drawn on a 640 x 360 board. */
export const W = 640;
export const H = 360;

/** Position for a moving part. Used with the `sim-move` class so changes glide instead of jump. */
export function at(x: number, y: number, rotate = 0, scale = 1): CSSProperties {
  return { transform: `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})` };
}

export function Move({
  x,
  y,
  rotate = 0,
  scale = 1,
  opacity = 1,
  children,
}: {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  opacity?: number;
  children: ReactNode;
}) {
  return (
    <g className="sim-move" style={{ ...at(x, y, rotate, scale), opacity }}>
      {children}
    </g>
  );
}

export function Emoji({
  x,
  y,
  size = 30,
  flip = false,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  flip?: boolean;
  children: string;
}) {
  return (
    <text
      x={flip ? -x : x}
      y={y}
      dy="0.35em"
      fontSize={size}
      textAnchor="middle"
      transform={flip ? 'scale(-1 1)' : undefined}
    >
      {children}
    </text>
  );
}

/** Words on the picture, with an outline so they read on any background. */
export function Label({
  x,
  y,
  size = 20,
  color = '#0f172a',
  halo = '#ffffff',
  anchor = 'middle',
  children,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
  halo?: string;
  anchor?: 'start' | 'middle' | 'end';
  children: ReactNode;
}) {
  return (
    <text
      className="sim-label"
      x={x}
      y={y}
      fontSize={size}
      fontWeight={800}
      textAnchor={anchor}
      fill={color}
      stroke={halo}
      strokeWidth={size / 5}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {children}
    </text>
  );
}

export function Backdrop({ top, bottom, id }: { top: string; bottom: string; id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
    </>
  );
}

export function Cloud({ x, y, s = 1, color = '#ffffff' }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color} opacity={0.9}>
      <ellipse cx="0" cy="0" rx="34" ry="14" />
      <circle cx="-12" cy="-9" r="14" />
      <circle cx="10" cy="-12" r="17" />
    </g>
  );
}

const STAR_SPOTS = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 137.5) % W,
  y: (i * 61.8) % 200,
  r: 0.8 + ((i * 7) % 5) * 0.28,
}));

export function Stars({ opacity = 1 }: { opacity?: number }) {
  return (
    <g fill="#fef9c3" opacity={opacity}>
      {STAR_SPOTS.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} />
      ))}
    </g>
  );
}

/** A small storybook person standing with their feet at (x, y). */
export function Person({
  x,
  y,
  s = 1,
  shirt = '#2563eb',
  skin = '#c68a5e',
  hair = '#3b2314',
  hat,
  armsUp = false,
  lean = 0,
}: {
  x: number;
  y: number;
  s?: number;
  shirt?: string;
  skin?: string;
  hair?: string;
  hat?: string;
  armsUp?: boolean;
  lean?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${s})`}>
      <path d="M-5 -14 L-6 0 M5 -14 L6 0" stroke="#4b3621" strokeWidth="5" strokeLinecap="round" />
      <path
        d={armsUp ? 'M-8 -30 L-15 -48 M8 -30 L15 -48' : 'M-8 -30 L-14 -17 M8 -30 L14 -17'}
        stroke={skin}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path d="M-10 -12 Q-11 -35 0 -35 Q11 -35 10 -12 Z" fill={shirt} />
      <circle cx="0" cy="-43" r="9.5" fill={skin} />
      <path d="M-9.8 -43 A9.8 9.8 0 0 1 9.8 -43 Q0 -49 -9.8 -43 Z" fill={hat ?? hair} />
      {hat && <rect x="-14" y="-46" width="28" height="4" rx="2" fill={hat} />}
      <circle cx="-3.2" cy="-41" r="1.3" fill="#1e1b16" />
      <circle cx="3.2" cy="-41" r="1.3" fill="#1e1b16" />
      <path d="M-3.4 -37.4 Q0 -35 3.4 -37.4" stroke="#1e1b16" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Pine({ x, y, s = 1, color = '#166534' }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="-10" width="6" height="10" fill="#713f12" />
      <path d="M0 -62 L16 -34 H8 L20 -10 H-20 L-8 -34 H-16 Z" fill={color} />
    </g>
  );
}
