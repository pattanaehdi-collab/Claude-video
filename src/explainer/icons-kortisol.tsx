import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/* NHF Magnesium, third video ("kortisol & insulin"). */

const RED = '#E5362F';
const BLUE = '#3D7BE0';
const GREEN = '#5DBB46';
const YELLOW = '#FFD84D';
const PINK = '#F4A3A8';
const T = (x: number, y: number, s: number, t: string, fill = INK) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={s} fill={fill}>
    {t}
  </text>
);
const hair = (cx: number, cy: number, r: number) => (
  <path d={`M${cx - r} ${cy - 4} Q${cx - r + 4} ${cy - r - 4} ${cx} ${cy - r - 6} Q${cx + r} ${cy - r - 4} ${cx + r} ${cy - 4} Q${cx + r * 0.5} ${cy - r * 0.55} ${cx} ${cy - r * 0.55} Q${cx - r * 0.5} ${cy - r * 0.55} ${cx - r} ${cy - 4} Z`} fill={INK} />
);
const cube = (x: number, y: number, k: number) => (
  <g key={k} transform={`translate(${x} ${y})`}>
    <path d="M0 -20 L26 -8 L26 22 L0 34 L-26 22 L-26 -8 Z" fill="white" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-26 -8 L0 4 L26 -8 M0 4 L0 34" stroke={INK} strokeWidth={5} fill="none" />
  </g>
);

/** Scientist in a lab coat at a microscope, "30 TAHUN" calendar. */
export const Scientist: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const peek = Math.sin(frame * 0.15) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform="translate(300 70) rotate(6)">
        <rect x={-62} y={-44} width={124} height={100} rx={10} fill="white" stroke={INK} strokeWidth={7} />
        <rect x={-62} y={-44} width={124} height={30} rx={8} fill={RED} stroke={INK} strokeWidth={7} />
        {T(0, 30, 44, '30')}
        {T(0, 50, 18, 'TAHUN', RED)}
      </g>
      {/* body */}
      <path d="M40 400 Q46 280 140 270 Q234 280 240 400 Z" fill="white" stroke={INK} strokeWidth={9} />
      <path d="M140 272 L120 330 L140 400 M140 272 L160 330 L140 400" stroke={INK} strokeWidth={6} fill="none" />
      <circle cx={140} cy={190} r={64} fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M76 186 Q80 120 142 118 Q204 120 206 184 Q190 150 160 152 Q120 150 76 186 Z" fill="#9A9A9A" stroke={INK} strokeWidth={5} />
      <circle cx={118} cy={196} r={18} fill="#EAF6FF" stroke={INK} strokeWidth={6} />
      <circle cx={166} cy={196} r={18} fill="#EAF6FF" stroke={INK} strokeWidth={6} />
      <path d="M136 196 L148 196" stroke={INK} strokeWidth={6} />
      <circle cx={118 + peek} cy={198} r={5} fill={INK} />
      <circle cx={166 + peek} cy={198} r={5} fill={INK} />
      <path d="M124 232 Q142 242 160 232" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* microscope */}
      <g transform="translate(300 250)">
        <rect x={-60} y={110} width={120} height={22} rx={8} fill={INK} />
        <path d="M30 110 Q60 40 10 -20" stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" />
        <g transform="rotate(-28)">
          <rect x={-20} y={-90} width={40} height={110} rx={8} fill={BLUE} stroke={INK} strokeWidth={7} />
          <rect x={-14} y={-112} width={28} height={26} rx={5} fill={INK} />
        </g>
        <rect x={-44} y={58} width={88} height={14} rx={4} fill="#C9D3DD" stroke={INK} strokeWidth={5} />
        <circle cx={-6} cy={52} r={10} fill={RED} stroke={INK} strokeWidth={4} />
      </g>
      {T(200, 392, 34, 'KAJI HORMON', BLUE)}
    </svg>
  );
};

/** Cracked insulin vial with a red X. */
export const BrokenInsulin: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const sh = Math.sin(frame * 1.4) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`translate(${200 + sh} 210)`}>
        <rect x={-46} y={-170} width={92} height={36} rx={8} fill="#9A9A9A" stroke={INK} strokeWidth={8} />
        <rect x={-34} y={-140} width={68} height={24} fill="#DADADA" stroke={INK} strokeWidth={7} />
        <path d="M-80 -110 L80 -110 L80 130 Q80 160 50 160 L-50 160 Q-80 160 -80 130 Z" fill="#EAF6FF" stroke={INK} strokeWidth={9} />
        <path d="M-72 -10 L72 -10 L72 128 Q72 152 48 152 L-48 152 Q-72 152 -72 128 Z" fill="#9FD3F7" />
        <rect x={-80} y={-70} width={160} height={50} fill="white" stroke={INK} strokeWidth={7} />
        {T(0, -34, 32, 'INSULIN', BLUE)}
        <path d="M-20 -110 L4 -60 L-24 -10 L10 40 L-10 100" stroke={INK} strokeWidth={7} fill="none" strokeLinejoin="round" />
      </g>
      <g transform="translate(320 90)">
        <circle r={46} fill={RED} stroke={INK} strokeWidth={7} />
        <path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="white" strokeWidth={12} strokeLinecap="round" />
      </g>
      {T(200, 398, 36, 'ROSAK!', RED)}
    </svg>
  );
};

/** Sugar cubes with a red no-sign: "cut gula". */
export const NoSugar: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const s = 1 + Math.sin(frame * 0.3) * 0.03;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`translate(200 200) scale(${s}) translate(-200 -200)`}>
        {cube(150, 230, 1)}
        {cube(250, 230, 2)}
        {cube(200, 170, 3)}
        <circle cx={200} cy={210} r={140} fill="none" stroke={RED} strokeWidth={24} />
        <path d="M100 110 L300 310" stroke={RED} strokeWidth={24} strokeLinecap="round" />
      </g>
      {T(200, 40, 40, 'CUT GULA', RED)}
    </svg>
  );
};

/** Bathroom scale whose needle won't move. */
export const StuckScale: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const jit = Math.sin(frame * 2.2) * 2;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <rect x={50} y={110} width={300} height={260} rx={40} fill="white" stroke={INK} strokeWidth={10} />
      <rect x={90} y={140} width={220} height={110} rx={18} fill="#F3EEDC" stroke={INK} strokeWidth={7} />
      <path d="M110 240 A90 90 0 0 1 290 240" fill="none" stroke={INK} strokeWidth={5} />
      {[-60, -30, 0, 30, 60].map((a) => (
        <path key={a} d="M0 -84 L0 -70" stroke={INK} strokeWidth={5} transform={`translate(200 240) rotate(${a})`} />
      ))}
      <g transform={`translate(200 240) rotate(${10 + jit})`}>
        <path d="M0 0 L0 -78" stroke={RED} strokeWidth={8} strokeLinecap="round" />
      </g>
      <circle cx={200} cy={240} r={10} fill={INK} />
      {T(200, 220, 26, '90 KG', INK)}
      <path d="M120 290 Q120 340 160 340 L180 340 L180 290 Z M280 290 Q280 340 240 340 L220 340 L220 290 Z" fill="#DADADA" stroke={INK} strokeWidth={6} />
      {T(320, 80, 56, '?!', RED)}
      {T(140, 70, 34, 'TAK TURUN', RED)}
    </svg>
  );
};

/** Tired pancreas pumping insulin drops. */
export const TiredPancreas: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const pump = Math.abs(Math.sin(frame * 0.35));
  const drop = (i: number) => {
    const t = ((frame * 2 + i * 20) % 60) / 60;
    return (
      <g key={i} transform={`translate(${300 + t * 60} ${200 - t * 80 + t * t * 160})`} opacity={1 - t}>
        <path d="M0 -12 Q12 6 0 14 Q-12 6 0 -12 Z" fill="#7CC6F2" stroke={INK} strokeWidth={4} />
      </g>
    );
  };
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`translate(0 ${pump * 6}) scale(1 ${1 - pump * 0.04})`}>
        <path d="M40 240 Q30 170 100 160 Q170 150 220 170 Q280 180 300 210 Q310 240 280 250 Q230 260 190 250 Q140 300 80 300 Q44 296 40 240 Z" fill={PINK} stroke={INK} strokeWidth={9} />
        <path d="M90 220 Q160 200 270 214" stroke="#D97A82" strokeWidth={6} fill="none" />
        {/* tired face */}
        <path d="M100 228 L126 232 M156 226 L180 228" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d="M118 266 Q140 254 162 266" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M76 196 Q84 210 76 218 Q68 210 76 196 Z" fill="#7CC6F2" stroke={INK} strokeWidth={4} />
        <path d="M206 186 Q214 200 206 208 Q198 200 206 186 Z" fill="#7CC6F2" stroke={INK} strokeWidth={4} />
      </g>
      {[0, 1, 2].map(drop)}
      {T(330, 120, 26, 'INSULIN', BLUE)}
      <g transform="translate(120 90)">
        <rect x={-80} y={-34} width={160} height={60} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
        {T(0, 10, 32, 'PENAT!', 'white')}
      </g>
      {T(170, 360, 34, 'PANKREAS', INK)}
    </svg>
  );
};

/** Man yawning beside an empty plate, dreaming of sweets. */
export const SleepyCraving: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const yawn = 10 + Math.abs(Math.sin(frame * 0.12)) * 14;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M30 400 Q36 300 130 290 Q224 300 230 400 Z" fill="#E9E4D0" stroke={INK} strokeWidth={9} />
      <circle cx={130} cy={220} r={66} fill={SKIN} stroke={INK} strokeWidth={9} />
      {hair(130, 214, 66)}
      <path d="M96 220 Q108 228 120 220 M140 220 Q152 228 164 220" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={130} cy={256} rx={14} ry={yawn / 2} fill="#7A1F2B" stroke={INK} strokeWidth={5} />
      {T(220, 200, 34, 'Zzz', BLUE)}
      {/* plate */}
      <ellipse cx={300} cy={370} rx={80} ry={20} fill="white" stroke={INK} strokeWidth={7} />
      <ellipse cx={300} cy={366} rx={50} ry={10} fill="#EEE" />
      {/* thought bubble with donut + cake */}
      <circle cx={210} cy={140} r={8} fill="white" stroke={INK} strokeWidth={4} />
      <circle cx={232} cy={118} r={12} fill="white" stroke={INK} strokeWidth={5} />
      <ellipse cx={300} cy={80} rx={90} ry={62} fill="white" stroke={INK} strokeWidth={7} />
      <circle cx={262} cy={80} r={30} fill="#F2B880" stroke={INK} strokeWidth={6} />
      <path d="M236 76 Q262 50 288 76 Q262 96 236 76 Z" fill="#F07EB0" />
      <circle cx={262} cy={80} r={9} fill="white" stroke={INK} strokeWidth={5} />
      <g transform="translate(336 82)">
        <path d="M-26 20 L-26 -6 L26 -6 L26 20 Z" fill="#F7E2B6" stroke={INK} strokeWidth={6} />
        <path d="M-26 -6 Q0 -30 26 -6" fill="#F07EB0" stroke={INK} strokeWidth={6} />
        <circle cx={0} cy={-24} r={7} fill={RED} stroke={INK} strokeWidth={4} />
      </g>
      {T(300, 172, 30, 'NAK MANIS!', RED)}
    </svg>
  );
};

/** Cell with a padlock; insulin keys bounce off. */
export const InsulinLock: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const key = (i: number) => {
    const t = ((frame * 1.6 + i * 30) % 60) / 60;
    const x = 40 + t * 120 - (t > 0.6 ? (t - 0.6) * 260 : 0);
    return (
      <g key={i} transform={`translate(${x} ${130 + i * 120}) rotate(${t > 0.6 ? -40 : 0})`}>
        <circle r={16} fill={YELLOW} stroke={INK} strokeWidth={5} />
        <path d="M16 0 L56 0 M44 0 L44 12 M54 0 L54 10" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      </g>
    );
  };
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={270} cy={200} r={120} fill="#FBD5B5" stroke={INK} strokeWidth={10} />
      <circle cx={300} cy={160} r={30} fill="#E8A27A" stroke={INK} strokeWidth={6} />
      <g transform="translate(240 230)">
        <path d="M-26 -10 L-26 -38 Q-26 -66 0 -66 Q26 -66 26 -38 L26 -10" stroke={INK} strokeWidth={12} fill="none" />
        <rect x={-42} y={-14} width={84} height={70} rx={12} fill={RED} stroke={INK} strokeWidth={8} />
        <circle cy={18} r={9} fill={INK} />
      </g>
      {[0, 1].map(key)}
      {T(200, 380, 30, 'INSULIN RESISTANCE', RED)}
    </svg>
  );
};

/** Balance: STRESS outweighs sugar. */
export const StressVsSugar: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const tilt = 14 + Math.sin(frame * 0.2) * 2;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M200 120 L200 350 M140 360 L260 360" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d="M170 360 L200 330 L230 360 Z" fill={INK} />
      <g transform={`translate(200 120) rotate(${-tilt})`}>
        <path d="M-160 0 L160 0" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <circle r={12} fill={INK} />
        <g transform={`translate(-150 0) rotate(${tilt})`}>
          <path d="M0 0 L-40 70 M0 0 L40 70" stroke={INK} strokeWidth={4} />
          <path d="M-56 70 L56 70 Q50 96 0 96 Q-50 96 -56 70 Z" fill="#C9D3DD" stroke={INK} strokeWidth={6} />
          {cube(0, 40, 1)}
          {T(0, 130, 28, 'GULA', BLUE)}
        </g>
        <g transform={`translate(150 0) rotate(${tilt})`}>
          <path d="M0 0 L-40 70 M0 0 L40 70" stroke={INK} strokeWidth={4} />
          <path d="M-56 70 L56 70 Q50 96 0 96 Q-50 96 -56 70 Z" fill="#C9D3DD" stroke={INK} strokeWidth={6} />
          <path d="M-46 64 Q-56 20 -20 22 Q-10 -6 18 6 Q50 -2 50 30 Q66 52 40 66 Z" fill="#5B5F6B" stroke={INK} strokeWidth={6} />
          <path d="M-8 20 L4 36 L-6 40 L8 58" stroke={YELLOW} strokeWidth={6} fill="none" strokeLinejoin="round" />
          {T(0, 130, 28, 'STRESS', RED)}
        </g>
      </g>
      {T(200, 50, 36, 'LAGI BAHAYA!', RED)}
    </svg>
  );
};

/** Relaxed head with eyes closed, leaves and a soft halo. */
export const RelaxHead: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const br = 1 + Math.sin(frame * 0.12) * 0.04;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={190} r={150 * br} fill="#DFF3D8" stroke={GREEN} strokeWidth={6} strokeDasharray="14 12" />
      <path d="M90 400 Q96 300 200 290 Q304 300 310 400 Z" fill="#6C8ED8" stroke={INK} strokeWidth={9} />
      <circle cx={200} cy={190} r={86} fill={SKIN} stroke={INK} strokeWidth={9} />
      {hair(200, 184, 86)}
      <path d="M158 196 Q172 206 186 196 M214 196 Q228 206 242 196" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M176 234 Q200 252 224 234" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {[[70, 110, -30], [330, 120, 30], [60, 260, -60]].map(([x, y, r], i) => (
        <path key={i} transform={`translate(${x} ${y}) rotate(${r})`} d="M0 -24 Q20 0 0 24 Q-20 0 0 -24 Z M0 -20 L0 20" fill={GREEN} stroke={INK} strokeWidth={5} />
      ))}
      {T(200, 60, 36, 'RELAKS...', GREEN)}
    </svg>
  );
};

/** Walking man with a "20 MINIT" timer. */
export const Walker: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const sw = Math.sin(frame * 0.4) * 24;
  const leg = (a: number, k: number) => (
    <path key={k} d="M0 0 L0 90" stroke={INK} strokeWidth={22} strokeLinecap="round" transform={`translate(170 250) rotate(${a})`} />
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M20 370 L380 370" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {leg(sw, 1)}
      {leg(-sw, 2)}
      <path d="M140 160 Q170 150 200 160 L196 260 L144 260 Z" fill={GREEN} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M0 0 L0 70" stroke={SKIN} strokeWidth={18} strokeLinecap="round" transform={`translate(160 170) rotate(${-sw})`} />
      <circle cx={170} cy={116} r={40} fill={SKIN} stroke={INK} strokeWidth={8} />
      {hair(170, 112, 40)}
      <circle cx={184} cy={118} r={5} fill={INK} />
      <path d="M176 136 Q186 142 196 134" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      <g transform="translate(310 130)">
        <circle r={62} fill="white" stroke={INK} strokeWidth={8} />
        <rect x={-12} y={-80} width={24} height={16} fill={INK} />
        <path d={`M0 0 L0 -44`} stroke={RED} strokeWidth={7} strokeLinecap="round" transform={`rotate(${(frame * 6) % 360})`} />
        {T(0, 30, 30, '20', INK)}
        {T(0, 92, 24, 'MINIT', RED)}
      </g>
    </svg>
  );
};

/** Big Mg element tile with a moon. */
export const MgTile: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const glow = 0.5 + Math.sin(frame * 0.2) * 0.3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={170} fill={GREEN} opacity={glow * 0.25} />
      <rect x={90} y={90} width={220} height={240} rx={24} fill="white" stroke={INK} strokeWidth={10} />
      {T(130, 134, 28, '12')}
      {T(200, 250, 120, 'Mg', GREEN)}
      {T(200, 306, 26, 'MAGNESIUM')}
      <path d="M330 60 A40 40 0 1 0 370 110 A32 32 0 1 1 330 60 Z" fill={YELLOW} stroke={INK} strokeWidth={6} />
      {T(200, 382, 30, 'GLYCINATE', BLUE)}
    </svg>
  );
};
