import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/* Careleaf Shilajit Gummies, fourth video (owner's script). Ink outline, flat colours. */

const RED = '#E5362F';
const BLUE = '#3D7BE0';
const GREEN = '#5DBB46';
const YELLOW = '#FFD84D';
const ORANGE = '#F28C28';
const T = (x: number, y: number, s: number, t: string, fill = INK) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={s} fill={fill}>
    {t}
  </text>
);
const star = (x: number, y: number, s: number, k: number, fill = YELLOW) => (
  <path key={k} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z" fill={fill} stroke={INK} strokeWidth={3} />
);

/** Balloon: limp when `inflate` = 0, big and round at 1. "TING!" pops in. */
export const Balloon: React.FC<{size?: number; inflate?: number}> = ({size = 700, inflate = 1}) => {
  const {frame} = useT();
  const k = 0.35 + 0.65 * inflate;
  const bob = Math.sin(frame * 0.12) * 6 * inflate;
  const sag = (1 - inflate) * 40;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`translate(200 ${300 - 110 * k + bob})`}>
        <path d={`M0 ${110 * k} Q${-30 + sag} ${170 * k + 40} 0 ${400 - (300 - 110 * k) - 10}`} stroke={INK} strokeWidth={5} fill="none" />
        <ellipse cx={sag * 0.4} cy={0} rx={100 * k} ry={(118 - sag * 0.6) * k + sag * 0.2} fill={RED} stroke={INK} strokeWidth={9} />
        <path d={`M${-10} ${110 * k + 4} L10 ${110 * k + 4} L0 ${110 * k - 12} Z`} fill={RED} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <ellipse cx={-40 * k} cy={-50 * k} rx={16 * k} ry={30 * k} fill="white" opacity={0.7} transform={`rotate(-25 ${-40 * k} ${-50 * k})`} />
      </g>
      {inflate > 0.6 ? (
        <g opacity={(inflate - 0.6) / 0.4}>
          {star(70, 90, 1.4, 0)}
          {star(330, 110, 1.1, 1)}
          {star(320, 280, 1.2, 2)}
          {T(90, 340, 56, 'TING!', ORANGE)}
        </g>
      ) : null}
    </svg>
  );
};

/** Man in bed at night, glued to his phone; a hamster on the screen. */
export const HamsterPhone: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const glow = 0.6 + 0.4 * Math.abs(Math.sin(frame * 0.2));
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* moon */}
      <path d="M340 50 A34 34 0 1 0 370 98 A26 26 0 1 1 340 50 Z" fill={YELLOW} stroke={INK} strokeWidth={6} />
      {/* bed + blanket */}
      <rect x={20} y={300} width={360} height={70} rx={14} fill="#8B5A3C" stroke={INK} strokeWidth={8} />
      <path d="M30 300 Q30 250 120 246 L370 246 Q380 300 370 300 Z" fill="#6C8ED8" stroke={INK} strokeWidth={8} />
      {/* head on pillow */}
      <ellipse cx={86} cy={238} rx={60} ry={24} fill="white" stroke={INK} strokeWidth={7} />
      <circle cx={100} cy={200} r={46} fill={SKIN} stroke={INK} strokeWidth={8} />
      <path d="M56 196 Q60 152 102 150 Q142 152 146 190 Q122 172 100 172 Q78 172 56 196 Z" fill={INK} />
      {/* wide awake eyes with eye bags */}
      <circle cx={92} cy={204} r={9} fill="white" stroke={INK} strokeWidth={3} />
      <circle cx={118} cy={204} r={9} fill="white" stroke={INK} strokeWidth={3} />
      <circle cx={95} cy={204} r={4} fill={INK} />
      <circle cx={121} cy={204} r={4} fill={INK} />
      <path d="M84 216 Q92 222 100 216 M110 216 Q118 222 126 216" stroke="#7B5EA7" strokeWidth={3} fill="none" />
      {/* arm + phone */}
      <path d="M150 260 Q190 230 214 196" stroke={INK} strokeWidth={30} strokeLinecap="round" fill="none" />
      <path d="M150 260 Q190 230 214 196" stroke={SKIN} strokeWidth={18} strokeLinecap="round" fill="none" />
      <path d="M150 210 L232 150" stroke="#CFE8FF" strokeWidth={70} opacity={0.35 * glow} strokeLinecap="round" />
      <g transform="translate(250 140) rotate(-12)">
        <rect x={-54} y={-90} width={108} height={180} rx={16} fill={INK} />
        <rect x={-46} y={-78} width={92} height={150} rx={8} fill="#FFF4D6" />
        {/* hamster */}
        <ellipse cx={0} cy={10} rx={34} ry={28} fill="#E8A65C" stroke={INK} strokeWidth={4} />
        <circle cx={-22} cy={-14} r={10} fill="#E8A65C" stroke={INK} strokeWidth={4} />
        <circle cx={22} cy={-14} r={10} fill="#E8A65C" stroke={INK} strokeWidth={4} />
        <ellipse cx={0} cy={20} rx={18} ry={12} fill="#FBE3C0" />
        <circle cx={-10} cy={2} r={4} fill={INK} />
        <circle cx={10} cy={2} r={4} fill={INK} />
        <circle cx={0} cy={10} r={3} fill="#E57A9B" />
        <path d="M-20 56 L20 56" stroke={RED} strokeWidth={6} strokeLinecap="round" />
        <circle cx={-20} cy={56} r={5} fill={RED} />
      </g>
      {T(250, 290, 30, '3:00 PG', RED)}
    </svg>
  );
};

/** Sick man: blanket, thermometer, red cheeks. */
export const SickMan: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const shiver = Math.sin(frame * 1.4) * 2;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`translate(${shiver} 0)`}>
        <path d="M60 400 Q60 250 200 240 Q340 250 340 400 Z" fill="#9FC4E8" stroke={INK} strokeWidth={9} />
        <path d="M110 300 L290 300 M100 350 L300 350" stroke={INK} strokeWidth={4} opacity={0.35} />
        <circle cx={200} cy={170} r={76} fill={SKIN} stroke={INK} strokeWidth={9} />
        <path d="M124 160 Q128 92 202 90 Q272 92 276 156 Q238 128 200 128 Q160 128 124 160 Z" fill={INK} />
        <path d="M164 176 L184 180 M236 176 L216 180" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <ellipse cx={160} cy={204} rx={16} ry={9} fill={RED} opacity={0.5} />
        <ellipse cx={240} cy={204} rx={16} ry={9} fill={RED} opacity={0.5} />
        <path d="M178 226 Q200 214 222 226" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* thermometer */}
        <g transform="translate(232 222) rotate(-28)">
          <rect x={0} y={-8} width={110} height={16} rx={8} fill="white" stroke={INK} strokeWidth={5} />
          <rect x={6} y={-3} width={70} height={6} rx={3} fill={RED} />
          <circle cx={4} cy={0} r={12} fill={RED} stroke={INK} strokeWidth={5} />
        </g>
        {/* ice pack */}
        <rect x={150} y={92} width={100} height={32} rx={10} fill="#CFE8FF" stroke={INK} strokeWidth={6} />
      </g>
      {T(330, 80, 40, '38°C', RED)}
    </svg>
  );
};

/** Habbatussauda: a pile of black seeds and a little white flower. */
export const BlackSeeds: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const seeds: [number, number, number][] = [];
  for (let i = 0; i < 36; i++) {
    const a = i * 2.39996;
    const r = 12 * Math.sqrt(i);
    seeds.push([200 + Math.cos(a) * r * 1.6, 250 + Math.sin(a) * r * 0.7, (i * 47) % 180]);
  }
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <ellipse cx={200} cy={280} rx={150} ry={50} fill="#C9A26B" stroke={INK} strokeWidth={8} />
      <path d="M50 280 Q60 340 200 340 Q340 340 350 280" fill="#B08850" stroke={INK} strokeWidth={8} />
      {seeds.map(([x, y, r], i) => (
        <path key={i} transform={`translate(${x} ${y - 20}) rotate(${r})`} d="M-9 0 L0 -6 L9 0 L0 6 Z" fill="#1E1A1A" stroke={INK} strokeWidth={2} />
      ))}
      {/* nigella flower */}
      <g transform={`translate(300 120) rotate(${Math.sin(frame * 0.08) * 6})`}>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx={0} cy={-30} rx={16} ry={30} fill="#DDE8FA" stroke={INK} strokeWidth={5} transform={`rotate(${a})`} />
        ))}
        <circle r={14} fill={GREEN} stroke={INK} strokeWidth={5} />
      </g>
      <g transform="translate(160 100) rotate(-4)">
        <rect x={-130} y={-30} width={260} height={60} rx={14} fill={YELLOW} stroke={INK} strokeWidth={7} />
        {T(0, 11, 26, 'HABBATUSSAUDA')}
      </g>
    </svg>
  );
};

/** Three ingredients in a row with question marks: hard to find. */
export const IngredientsHunt: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const q = (x: number, y: number, i: number) => (
    <g key={i} transform={`translate(${x} ${y + Math.sin(frame * 0.2 + i) * 6})`}>{T(0, 0, 52, '?', RED)}</g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* shilajit lump */}
      <path d="M30 250 Q24 200 70 190 Q110 180 124 214 Q136 252 100 266 Q50 280 30 250 Z" fill="#2B1E16" stroke={INK} strokeWidth={7} />
      <path d="M58 212 Q70 204 82 210" stroke="#7A5A40" strokeWidth={5} fill="none" />
      {/* ashwagandha root + leaves */}
      <path d="M200 270 Q196 220 200 180" stroke="#8B5A3C" strokeWidth={14} strokeLinecap="round" />
      <path d="M200 270 Q186 290 176 300 M200 270 Q214 292 226 300" stroke="#8B5A3C" strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={176} cy={176} rx={26} ry={14} fill={GREEN} stroke={INK} strokeWidth={5} transform="rotate(-30 176 176)" />
      <ellipse cx={224} cy={170} rx={26} ry={14} fill={GREEN} stroke={INK} strokeWidth={5} transform="rotate(30 224 170)" />
      <circle cx={200} cy={156} r={12} fill={RED} stroke={INK} strokeWidth={4} />
      {/* black seeds bowl */}
      <ellipse cx={320} cy={250} rx={58} ry={20} fill="#C9A26B" stroke={INK} strokeWidth={6} />
      <path d="M262 250 Q268 290 320 290 Q372 290 378 250" fill="#B08850" stroke={INK} strokeWidth={6} />
      {[[300, 244], [316, 240], [332, 246], [348, 242], [310, 252], [326, 252], [342, 254]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y})`} d="M-7 0 L0 -5 L7 0 L0 5 Z" fill="#1E1A1A" />
      ))}
      {q(76, 150, 0)}
      {q(200, 110, 1)}
      {q(320, 170, 2)}
      {T(200, 370, 40, 'SUSAH CARI!')}
    </svg>
  );
};

/** Price tag with many RM, a sweating wallet. */
export const PricyTag: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const sw = Math.sin(frame * 0.15) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`translate(200 170) rotate(${-10 + sw})`}>
        <path d="M-140 -70 L80 -70 L150 0 L80 70 L-140 70 Z" fill={YELLOW} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <circle cx={96} cy={0} r={14} fill="white" stroke={INK} strokeWidth={6} />
        {T(-36, 20, 54, 'RM$$$', RED)}
      </g>
      {/* thin wallet */}
      <g transform="translate(200 320)">
        <rect x={-80} y={-36} width={160} height={72} rx={12} fill="#8B5A3C" stroke={INK} strokeWidth={8} />
        <path d="M-80 -6 L80 -6" stroke={INK} strokeWidth={5} />
        <path d="M-20 14 Q0 2 20 14" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M92 -40 Q102 -24 92 -16 Q82 -24 92 -40 Z" fill="#7CC6F2" stroke={INK} strokeWidth={4} />
      </g>
      {T(290, 56, 46, 'MAHAL!', RED)}
    </svg>
  );
};

/** Jar of black resin, stink lines, and a man pulling a disgusted face. */
export const ResinYuck: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* jar */}
      <rect x={40} y={170} width={150} height={40} rx={10} fill={INK} />
      <path d="M50 210 L50 350 Q50 370 70 370 L160 370 Q180 370 180 350 L180 210 Z" fill="#E6EEF5" stroke={INK} strokeWidth={8} opacity={0.95} />
      <path d="M58 250 Q115 236 172 250 L172 350 Q172 362 160 362 L70 362 Q58 362 58 350 Z" fill="#2B1E16" />
      {T(115, 310, 26, 'RESIN', '#C9A26B')}
      {/* stink */}
      {[70, 115, 160].map((x, i) => (
        <path key={i} d={`M${x} 160 q14 -18 0 -36 q-14 -18 0 -36`} stroke="#9BBF3B" strokeWidth={9} fill="none" strokeLinecap="round" transform={`translate(0 ${-((frame * 0.8 + i * 7) % 14)})`} />
      ))}
      {/* disgusted man */}
      <circle cx={290} cy={210} r={70} fill="#C9E0A0" stroke={INK} strokeWidth={9} />
      <path d="M220 200 Q224 136 292 134 Q356 136 360 196 Q324 170 290 170 Q254 170 220 200 Z" fill={INK} />
      <path d="M258 208 L278 200 M322 208 L302 200" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M262 252 Q276 240 290 252 Q304 264 318 252" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M282 262 Q290 280 298 262" fill="#E57A9B" stroke={INK} strokeWidth={4} />
      {T(300, 340, 44, 'HAMIS!', '#6B8E23')}
    </svg>
  );
};

/** Happy man with a gummy, hearts and "SEDAP!". */
export const YummyGummy: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const b = Math.sin(frame * 0.25) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={170} cy={210} r={86} fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M86 200 Q90 120 172 118 Q250 120 256 194 Q214 162 170 162 Q126 162 86 200 Z" fill={INK} />
      <path d="M134 210 Q144 198 154 210 M186 210 Q196 198 206 210" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M132 244 Q170 286 208 244 Z" fill="#7A1F2B" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={120} cy={236} rx={14} ry={8} fill="#F29A9A" />
      <ellipse cx={220} cy={236} rx={14} ry={8} fill="#F29A9A" />
      {/* gummy in hand */}
      <g transform={`translate(300 ${220 + b})`}>
        <circle cx={-20} cy={40} r={26} fill={SKIN} stroke={INK} strokeWidth={7} />
        <path d="M-30 -30 Q-34 -50 -10 -50 L30 -50 Q50 -50 46 -26 L40 14 Q36 30 18 30 L-14 30 Q-30 30 -30 14 Z" fill="#5A3420" stroke={INK} strokeWidth={7} />
        <path d="M-16 -36 Q-8 -42 4 -38" stroke="#A9734E" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
      {[[70, 90], [320, 90], [340, 330]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y + Math.sin(frame * 0.2 + i) * 6}) scale(1.2)`} d="M0 8 C-14 -6 -10 -18 0 -10 C10 -18 14 -6 0 8 Z" fill={RED} stroke={INK} strokeWidth={3} />
      ))}
      {T(170, 370, 52, 'SEDAP!', GREEN)}
    </svg>
  );
};

/** Man asleep in bed (ZZZ) or springing up awake (`awake`). */
export const SleepWake: React.FC<{size?: number; awake?: boolean}> = ({size = 700, awake}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <rect x={20} y={300} width={360} height={70} rx={14} fill="#8B5A3C" stroke={INK} strokeWidth={8} />
      {awake ? (
        <>
          <path d="M30 300 Q30 270 120 266 L370 266 Q380 300 370 300 Z" fill="#6C8ED8" stroke={INK} strokeWidth={8} />
          {/* sitting up, arms up */}
          <path d="M120 270 L132 170 Q200 150 268 170 L280 270 Z" fill={YELLOW} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d="M140 180 L80 80 M260 180 L320 80" stroke={INK} strokeWidth={36} strokeLinecap="round" />
          <path d="M140 180 L80 80 M260 180 L320 80" stroke={SKIN} strokeWidth={22} strokeLinecap="round" />
          <circle cx={200} cy={110} r={52} fill={SKIN} stroke={INK} strokeWidth={8} />
          <path d="M148 104 Q152 58 202 56 Q250 58 254 100 Q226 80 200 80 Q174 80 148 104 Z" fill={INK} />
          <circle cx={184} cy={112} r={6} fill={INK} />
          <circle cx={216} cy={112} r={6} fill={INK} />
          <path d="M180 132 Q200 152 220 132" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          {[0, 1, 2, 3].map((i) => star([50, 350, 60, 340][i], [190, 200, 280, 270][i], 0.9 + 0.3 * Math.abs(Math.sin(frame * 0.2 + i)), i))}
          <g transform="translate(200 390)">
            <rect x={-100} y={-28} width={200} height={50} rx={12} fill={GREEN} stroke={INK} strokeWidth={6} />
            {T(0, 8, 30, 'SEGAR!', 'white')}
          </g>
        </>
      ) : (
        <>
          <ellipse cx={96} cy={252} rx={64} ry={26} fill="white" stroke={INK} strokeWidth={7} />
          <circle cx={110} cy={216} r={44} fill={SKIN} stroke={INK} strokeWidth={8} />
          <path d="M66 212 Q70 170 112 168 Q150 170 154 206 Q130 190 110 190 Q88 190 66 212 Z" fill={INK} />
          <path d="M96 222 Q104 228 112 222 M120 222 Q128 228 136 222" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M30 300 Q30 240 140 236 L370 236 Q380 300 370 300 Z" fill="#6C8ED8" stroke={INK} strokeWidth={8} />
          {[0, 1, 2].map((i) => {
            const t = ((frame + i * 20) % 60) / 60;
            return <g key={i} opacity={1 - t} transform={`translate(${190 + i * 40 + t * 20} ${180 - i * 40 - t * 30})`}>{T(0, 0, 30 + i * 10, 'Z', BLUE)}</g>;
          })}
        </>
      )}
    </svg>
  );
};

/** Energy gauge from a little to a lot (`level` 0..1). */
export const EnergyGauge: React.FC<{size?: number; level?: number}> = ({size = 700, level = 1}) => {
  const bars = 6;
  const lit = Math.round(1 + level * (bars - 1));
  const col = (i: number) => (i < 2 ? RED : i < 4 ? ORANGE : GREEN);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <rect x={60} y={70} width={280} height={260} rx={24} fill="white" stroke={INK} strokeWidth={10} />
      {Array.from({length: bars}).map((_, i) => (
        <rect key={i} x={90 + i * 38} y={310 - (i + 1) * 28} width={28} height={(i + 1) * 28} rx={6} fill={i < lit ? col(i) : '#E3E3E3'} stroke={INK} strokeWidth={5} />
      ))}
      {T(200, 116, 40, level > 0.5 ? 'BANYAK!' : 'SIKIT...', level > 0.5 ? GREEN : RED)}
      <path d="M300 340 L240 380 L270 382 L250 410 L320 364 L290 362 Z" fill={YELLOW} stroke={INK} strokeWidth={5} strokeLinejoin="round" opacity={level} />
    </svg>
  );
};

/** Head with a clear lens over a bullseye: focus. */
export const ClearFocus: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const s = 0.92 + 0.08 * Math.abs(Math.sin(frame * 0.15));
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`translate(200 190) scale(${s})`}>
        {[140, 104, 68, 32].map((r, i) => (
          <circle key={r} r={r} fill={i % 2 ? 'white' : RED} stroke={INK} strokeWidth={8} />
        ))}
      </g>
      <path d="M200 190 L330 60" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M330 60 L350 40 M330 60 L312 46 M330 60 L346 76" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {star(70, 70, 1.3, 0)}
      {star(340, 300, 1.1, 1)}
      {T(200, 380, 50, 'CLEAR!', BLUE)}
    </svg>
  );
};

/** SALE tag with a ticking countdown clock. */
export const SaleTimer: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const a = (frame * 12) % 360;
  const shake = Math.sin(frame * 0.9) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`translate(150 170) rotate(${-12 + shake})`}>
        <path d="M-120 -66 L70 -66 L130 0 L70 66 L-120 66 Z" fill={RED} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <circle cx={86} cy={0} r={13} fill="white" stroke={INK} strokeWidth={6} />
        {T(-28, 24, 70, 'SALE', 'white')}
      </g>
      <g transform="translate(290 290)">
        <circle r={78} fill="white" stroke={INK} strokeWidth={10} />
        <rect x={-18} y={-104} width={36} height={22} rx={5} fill={INK} />
        <path d={`M0 0 L0 -66 A66 66 0 ${a > 180 ? 1 : 0} 1 ${66 * Math.sin((a * Math.PI) / 180)} ${-66 * Math.cos((a * Math.PI) / 180)} Z`} fill="#FFD6D6" />
        <path d="M0 0 L0 -58" stroke={RED} strokeWidth={8} strokeLinecap="round" transform={`rotate(${a})`} />
        <circle r={9} fill={INK} />
      </g>
      {T(110, 340, 40, 'TAK LAMA!', RED)}
    </svg>
  );
};
