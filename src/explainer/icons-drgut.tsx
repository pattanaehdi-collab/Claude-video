import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/* Dr. Gut Probiotics Plus ("apa jadi kalau makan probiotik sebulan"). */

const RED = '#E5362F';
const BLUE = '#3D7BE0';
const GREEN = '#5DBB46';
const TEAL = '#2BB5B8';
const T = (x: number, y: number, s: number, t: string, fill = INK) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={s} fill={fill}>
    {t}
  </text>
);
const hair = (cx: number, cy: number, r: number) => (
  <path d={`M${cx - r} ${cy - 4} Q${cx - r + 4} ${cy - r - 4} ${cx} ${cy - r - 6} Q${cx + r} ${cy - r - 4} ${cx + r} ${cy - 4} Q${cx + r * 0.5} ${cy - r * 0.55} ${cx} ${cy - r * 0.55} Q${cx - r * 0.5} ${cy - r * 0.55} ${cx - r} ${cy - 4} Z`} fill={INK} />
);
const capsule = (x: number, y: number, r: number) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-44} y={-18} width={88} height={36} rx={18} fill="white" stroke={INK} strokeWidth={6} />
    <path d="M0 -18 L0 18" stroke={INK} strokeWidth={5} />
    <path d="M-44 0 Q-44 -18 -26 -18 L0 -18 L0 18 L-26 18 Q-44 18 -44 0 Z" fill={TEAL} stroke={INK} strokeWidth={6} />
  </g>
);

/** "HARI 3" calendar tag, sits on top of a scene icon. */
export const DayTag: React.FC<{day: string; size?: number}> = ({day, size = 230}) => {
  const {frame} = useT();
  const r = -8 + Math.sin(frame * 0.15) * 3;
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 200 160" style={{overflow: 'visible'}}>
      <g transform={`translate(100 84) rotate(${r})`}>
        <rect x={-80} y={-62} width={160} height={132} rx={14} fill="white" stroke={INK} strokeWidth={8} />
        <rect x={-80} y={-62} width={160} height={40} rx={12} fill={RED} stroke={INK} strokeWidth={8} />
        <circle cx={-44} cy={-66} r={9} fill={INK} />
        <circle cx={44} cy={-66} r={9} fill={INK} />
        {T(0, -32, 26, 'HARI', 'white')}
        {T(0, 50, 72, day)}
      </g>
    </svg>
  );
};

/** One month calendar with capsules: "makan probiotik sebulan". */
export const MonthCalendar: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const ticks = Math.min(30, Math.floor(frame / 1.5));
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <rect x={40} y={50} width={320} height={300} rx={20} fill="white" stroke={INK} strokeWidth={10} />
      <rect x={40} y={50} width={320} height={60} rx={18} fill={TEAL} stroke={INK} strokeWidth={10} />
      {T(200, 94, 36, '30 HARI', 'white')}
      {Array.from({length: 30}).map((_, i) => {
        const x = 70 + (i % 6) * 52;
        const y = 136 + Math.floor(i / 6) * 42;
        return (
          <g key={i}>
            <rect x={x - 18} y={y - 14} width={36} height={30} rx={6} fill={i < ticks ? '#DFF3D8' : '#F3F3F3'} stroke={INK} strokeWidth={3} />
            {i < ticks && <path d={`M${x - 9} ${y} L${x - 2} ${y + 8} L${x + 10} ${y - 8}`} stroke={GREEN} strokeWidth={5} fill="none" strokeLinecap="round" />}
          </g>
        );
      })}
      {capsule(330, 360, -25)}
      {T(200, 396, 30, 'SEBULAN?', RED)}
    </svg>
  );
};

/** Man breathing out minty fresh air. */
export const FreshBreath: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const puff = (i: number) => {
    const t = ((frame * 1.2 + i * 18) % 54) / 54;
    return <circle key={i} cx={240 + t * 120} cy={210 - t * 30 + i * 10} r={14 + t * 22} fill="#C9F1E6" stroke={TEAL} strokeWidth={4} opacity={1 - t} />;
  };
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M40 400 Q46 300 150 290 Q254 300 260 400 Z" fill="#6C8ED8" stroke={INK} strokeWidth={9} />
      <circle cx={150} cy={210} r={80} fill={SKIN} stroke={INK} strokeWidth={9} />
      {hair(150, 204, 80)}
      <path d="M112 206 Q124 196 136 206 M164 206 Q176 196 188 206" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={204} cy={244} rx={14} ry={10} fill="#7A1F2B" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map(puff)}
      {[[320, 110], [360, 260]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${1 + Math.sin(frame * 0.3 + i) * 0.2})`} d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z" fill="#FFD84D" stroke={INK} strokeWidth={3} />
      ))}
      {T(300, 60, 40, 'FRESH!', TEAL)}
    </svg>
  );
};

/** Flat, happy belly with a feather: "perut rasa ringan". */
export const LightBelly: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const fy = Math.sin(frame * 0.12) * 14;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M120 60 L280 60 L290 300 L110 300 Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <circle cx={200} cy={210} r={6} fill={INK} />
      <path d="M170 170 Q200 190 230 170" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <circle cx={176} cy={140} r={7} fill={INK} />
      <circle cx={224} cy={140} r={7} fill={INK} />
      <rect x={104} y={290} width={192} height={40} rx={6} fill="#3B4A6B" stroke={INK} strokeWidth={8} />
      <rect x={186} y={296} width={28} height={26} fill="#FFD84D" stroke={INK} strokeWidth={4} />
      <path d="M110 330 L120 400 L190 400 L196 330 M204 330 L210 400 L280 400 L290 330" fill="#3B4A6B" stroke={INK} strokeWidth={8} />
      <g transform={`translate(330 ${120 + fy}) rotate(30)`}>
        <path d="M0 -70 Q40 -20 0 70 Q-40 -20 0 -70 Z" fill="white" stroke={INK} strokeWidth={6} />
        <path d="M0 -60 L0 80" stroke={INK} strokeWidth={5} />
      </g>
      {T(250, 36, 36, 'RINGAN', GREEN)}
    </svg>
  );
};

/** Happy stomach giving a thumbs up. */
export const HappyGut: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const b = Math.sin(frame * 0.2) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`translate(0 ${b})`}>
        <path d="M150 60 Q150 120 120 150 Q60 220 110 300 Q170 370 260 330 Q330 290 300 210 Q280 160 220 170 Q200 120 200 60 Z" fill="#F4A3A8" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <circle cx={170} cy={240} r={9} fill={INK} />
        <circle cx={240} cy={240} r={9} fill={INK} />
        <path d="M170 276 Q205 306 240 276" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        <circle cx={150} cy={270} r={12} fill="#F07E8A" opacity={0.6} />
        <circle cx={262} cy={270} r={12} fill="#F07E8A" opacity={0.6} />
      </g>
      <g transform="translate(330 140) rotate(-10)">
        <rect x={-26} y={-10} width={52} height={60} rx={12} fill={SKIN} stroke={INK} strokeWidth={6} />
        <rect x={-14} y={-56} width={24} height={52} rx={12} fill={SKIN} stroke={INK} strokeWidth={6} />
      </g>
      {T(200, 390, 36, 'PERUT OK!', GREEN)}
    </svg>
  );
};

/** Tall stacks of yogurt cups and tempe: "takkan nak... hari-hari?" */
export const YogurtTempe: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const w = Math.sin(frame * 0.25) * 3;
  const cup = (x: number, y: number, k: number) => (
    <g key={k} transform={`translate(${x} ${y})`}>
      <path d="M-34 -24 L34 -24 L26 24 L-26 24 Z" fill="white" stroke={INK} strokeWidth={5} />
      <rect x={-38} y={-32} width={76} height={10} rx={4} fill="#F07EB0" stroke={INK} strokeWidth={4} />
    </g>
  );
  const tempe = (x: number, y: number, k: number) => (
    <g key={k} transform={`translate(${x} ${y})`}>
      <rect x={-48} y={-18} width={96} height={36} rx={6} fill="#E8D3A0" stroke={INK} strokeWidth={5} />
      {[-30, -10, 10, 30].map((d) => <circle key={d} cx={d} cy={0} r={5} fill="#C9A86B" />)}
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`rotate(${w} 120 360)`}>{[0, 1, 2, 3, 4, 5].map((i) => cup(120, 340 - i * 52, i))}</g>
      <g transform={`rotate(${-w} 290 360)`}>{[0, 1, 2, 3, 4, 5, 6].map((i) => tempe(290, 346 - i * 40, i))}</g>
      {T(120, 30, 28, 'YOGURT', '#C2477F')}
      {T(290, 50, 28, 'TEMPE', '#8B5A3C')}
      {T(205, 396, 34, 'HARI-HARI?', RED)}
    </svg>
  );
};

/** Man strolling after a meal, patting a flat belly. */
export const ComfyWalk: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const sw = Math.sin(frame * 0.35) * 20;
  const leg = (a: number, k: number) => (
    <path key={k} d="M0 0 L0 100" stroke="#3B4A6B" strokeWidth={26} strokeLinecap="round" transform={`translate(190 250) rotate(${a})`} />
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M20 380 L380 380" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {leg(sw, 1)}
      {leg(-sw, 2)}
      <path d="M150 140 Q190 128 230 140 L226 260 L154 260 Z" fill={TEAL} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M220 160 Q250 200 200 220" stroke={SKIN} strokeWidth={20} fill="none" strokeLinecap="round" />
      <circle cx={190} cy={92} r={46} fill={SKIN} stroke={INK} strokeWidth={8} />
      {hair(190, 88, 46)}
      <path d="M172 92 Q180 86 188 92 M198 92 Q206 86 214 92" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M176 112 Q192 126 208 112" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      <g transform="translate(320 120)">
        <ellipse rx={56} ry={20} fill="white" stroke={INK} strokeWidth={6} />
        <ellipse rx={34} ry={9} fill="#EEE" />
        {T(0, 54, 24, 'SIAP MAKAN', BLUE)}
      </g>
      {T(80, 60, 34, 'SELESA!', GREEN)}
    </svg>
  );
};
