import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/* NHF Magnesium (kortisol & testosterone) icons. Ink outline, flat colours. */

const RED = '#E5362F';
const BLUE = '#3D7BE0';
const GREEN = '#5DBB46';
const ORANGE = '#F2902B';
const YELLOW = '#FFD84D';
const STEAM = '#9AA3AE';

/** Stressed man's head with a cortisol gauge whose needle swings into the red. */
export const CortisolGauge: React.FC<{size?: number; level?: number}> = ({size = 700, level = 1}) => {
  const {frame} = useT();
  const shake = Math.sin(frame * 1.3) * 2 * level;
  const ang = -80 + 160 * level + Math.sin(frame * 0.9) * 3 * level;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* head */}
      <g transform={`translate(${shake} 0)`}>
        <path d="M20 400 Q24 300 110 290 Q196 300 200 400 Z" fill="#3B4A6B" stroke={INK} strokeWidth={9} />
        <circle cx={110} cy={210} r={72} fill={SKIN} stroke={INK} strokeWidth={9} />
        <path d="M40 200 Q44 130 112 128 Q178 130 182 196 Q150 168 112 168 Q74 168 40 200 Z" fill={INK} />
        <path d="M76 196 L100 206 M146 196 L122 206" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <circle cx={92} cy={220} r={6} fill={INK} />
        <circle cx={130} cy={220} r={6} fill={INK} />
        <path d="M88 254 Q110 240 134 254" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M176 176 Q186 194 176 204 Q166 194 176 176 Z" fill="#7CC6F2" stroke={INK} strokeWidth={4} />
        {/* stress zigzags */}
        <path d="M30 130 l14 -10 l-4 16 l14 -10" stroke={RED} strokeWidth={6} fill="none" strokeLinejoin="round" opacity={level} />
        <path d="M170 110 l12 -14 l0 16 l12 -14" stroke={RED} strokeWidth={6} fill="none" strokeLinejoin="round" opacity={level} />
      </g>
      {/* gauge */}
      <g transform="translate(290 190)">
        <path d="M-96 0 A96 96 0 0 1 96 0 Z" fill="white" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M-78 0 A78 78 0 0 1 -39 -67.5" stroke={GREEN} strokeWidth={18} fill="none" />
        <path d="M-39 -67.5 A78 78 0 0 1 39 -67.5" stroke={YELLOW} strokeWidth={18} fill="none" />
        <path d="M39 -67.5 A78 78 0 0 1 78 0" stroke={RED} strokeWidth={18} fill="none" />
        <g transform={`rotate(${ang})`}>
          <path d="M0 0 L0 -70" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        </g>
        <circle r={12} fill={INK} />
        <rect x={-92} y={18} width={184} height={50} rx={12} fill={ORANGE} stroke={INK} strokeWidth={7} />
        <text x={0} y={54} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={30} fill={INK}>
          KORTISOL
        </text>
      </g>
    </svg>
  );
};

/** Seesaw: KORTISOL goes up, TESTOSTERONE goes down. */
export const HormoneSeesaw: React.FC<{size?: number; tilt?: number}> = ({size = 700, tilt = 1}) => {
  const a = 18 * tilt;
  const box = (x: number, label: string, fill: string, arrowUp: boolean) => (
    <g transform={`translate(${x} -40) rotate(${-a})`}>
      <rect x={-90} y={-44} width={180} height={80} rx={14} fill={fill} stroke={INK} strokeWidth={8} />
      <text x={0} y={label.length > 8 ? 8 : 12} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={label.length > 8 ? 21 : 30} fill="white" stroke={INK} strokeWidth={1}>
        {label}
      </text>
      <g opacity={tilt} transform={`translate(0 ${arrowUp ? -86 : 76})`}>
        <path d={arrowUp ? 'M0 26 L0 -18 M-16 -2 L0 -20 L16 -2' : 'M0 -26 L0 18 M-16 2 L0 20 L16 2'} stroke={arrowUp ? RED : BLUE} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M160 340 L200 250 L240 340 Z" fill="#8B5A3C" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <rect x={110} y={336} width={180} height={18} rx={6} fill="#8B5A3C" stroke={INK} strokeWidth={8} />
      <g transform={`translate(200 250) rotate(${a})`}>
        <rect x={-190} y={-12} width={380} height={24} rx={10} fill="#C9CDD6" stroke={INK} strokeWidth={8} />
        {box(-100, 'KORTISOL', RED, true)}
        {box(100, 'TESTOSTERONE', BLUE, false)}
      </g>
    </svg>
  );
};

/** A tall stack of plates piled with nuts and leafy greens. */
export const NutsGreensPlates: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const wob = Math.sin(frame * 0.12) * 2.5;
  const plate = (y: number, k: number) => (
    <g key={k} transform={`translate(0 ${y})`}>
      <ellipse cx={200} cy={0} rx={150} ry={26} fill="white" stroke={INK} strokeWidth={8} />
      {k % 2 === 0
        ? [140, 175, 210, 245, 270].map((x, i) => (
            <ellipse key={i} cx={x} cy={-14 - (i % 2) * 6} rx={18} ry={12} fill="#C98B4E" stroke={INK} strokeWidth={5} transform={`rotate(${i * 30} ${x} -14)`} />
          ))
        : [130, 170, 210, 250].map((x, i) => (
            <path key={i} d={`M${x} -6 Q${x + 18} -48 ${x + 40} -6 Z`} fill={i % 2 ? GREEN : '#3E8E34'} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          ))}
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`rotate(${wob} 200 370)`}>
        {[350, 280, 210, 140].map((y, i) => plate(y, i))}
      </g>
      <g transform="translate(340 60) rotate(10)">
        <rect x={-42} y={-38} width={84} height={76} rx={10} fill="white" stroke={INK} strokeWidth={7} />
        <rect x={-42} y={-38} width={84} height={22} rx={8} fill={RED} stroke={INK} strokeWidth={7} />
        <text x={0} y={28} textAnchor="middle" fontFamily={fontFamily} fontSize={32} fontWeight={900} fill={INK}>365</text>
      </g>
      <text x={20} y={90} fontFamily={fontFamily} fontSize={80} fontWeight={900} fill={RED} stroke={INK} strokeWidth={3}>?</text>
    </svg>
  );
};

/** Angry wife in hijab (steam, shouting lines) next to a calm, smiling husband. */
export const CalmHusband: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const shake = Math.sin(frame * 1.4) * 3;
  const puff = (i: number) => 0.7 + 0.3 * Math.abs(Math.sin(frame * 0.2 + i));
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* wife */}
      <g transform={`translate(${shake} 0)`}>
        <path d="M10 400 Q14 290 100 280 Q186 290 190 400 Z" fill="#B0457A" stroke={INK} strokeWidth={9} />
        <path d="M30 210 Q30 120 100 118 Q170 120 170 210 Q170 280 100 292 Q30 280 30 210 Z" fill="#B0457A" stroke={INK} strokeWidth={9} />
        <ellipse cx={100} cy={206} rx={50} ry={58} fill={SKIN} stroke={INK} strokeWidth={8} />
        <path d="M70 186 L92 196 M130 186 L108 196" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <circle cx={84} cy={208} r={6} fill={INK} />
        <circle cx={116} cy={208} r={6} fill={INK} />
        <ellipse cx={100} cy={240} rx={16} ry={12} fill="#7A1F2B" stroke={INK} strokeWidth={5} />
        {/* shout lines */}
        <path d="M156 220 L190 210 M158 240 L194 244 M154 200 L184 182" stroke={RED} strokeWidth={7} strokeLinecap="round" />
        {/* steam */}
        {[60, 100, 140].map((x, i) => (
          <circle key={i} cx={x} cy={96 - i % 2 * 10} r={18 * puff(i)} fill={STEAM} stroke={INK} strokeWidth={5} />
        ))}
      </g>
      {/* husband */}
      <g>
        <path d="M210 400 Q214 290 300 280 Q386 290 390 400 Z" fill="#1F1F28" stroke={INK} strokeWidth={9} />
        <path d="M280 284 L300 330 L320 284 Z" fill={YELLOW} stroke={INK} strokeWidth={5} />
        <circle cx={300} cy={208} r={64} fill={SKIN} stroke={INK} strokeWidth={9} />
        <path d="M236 200 Q240 138 302 136 Q362 138 366 196 Q336 170 302 170 Q268 170 236 200 Z" fill={INK} />
        {/* closed calm eyes */}
        <path d="M272 212 Q282 220 292 212 M308 212 Q318 220 328 212" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M280 240 Q300 258 320 240" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        {/* calm aura */}
        <circle cx={300} cy={208} r={92} fill="none" stroke={GREEN} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-frame * 1.5} />
        <g transform="translate(366 120)">
          <circle r={26} fill={GREEN} stroke={INK} strokeWidth={6} />
          <path d="M-11 0 L-3 9 L12 -9" stroke="white" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
};

/** Side-view man's head with a double chin, red dashed jawline and a red arrow pointing at the fold. */
export const DoubleChin: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const wob = Math.sin(frame * 0.25) * 2;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* neck + shirt */}
      <path d="M120 300 L120 400 L300 400 L300 330 Q250 320 230 300 Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M80 400 Q90 350 140 340 L300 350 Q340 360 350 400 Z" fill="#3D7BE0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {/* head (facing right) */}
      <path d="M110 150 Q110 60 200 56 Q290 56 300 140 L304 170 Q330 196 316 206 L304 210 Q306 232 296 240 Q300 256 286 262 Q272 272 248 270 L230 268 Q200 272 180 290 Q140 300 120 270 Q100 230 110 150 Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {/* double chin folds */}
      <g transform={`translate(0 ${wob})`}>
        <path d="M262 268 Q280 300 256 318 Q220 336 186 318 Q170 304 180 290" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M206 300 Q228 312 250 300" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
      </g>
      {/* hair */}
      <path d="M106 160 Q96 70 196 50 Q280 44 300 120 Q260 96 210 100 Q170 104 150 150 Q130 150 106 160 Z" fill={INK} />
      {/* ear */}
      <path d="M150 170 Q124 160 124 190 Q126 220 154 214" fill={SKIN} stroke={INK} strokeWidth={7} />
      {/* eye, brow, mouth */}
      <circle cx={262} cy={160} r={8} fill={INK} />
      <path d="M244 136 Q262 128 282 136" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M270 244 Q284 240 292 236" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* dashed ideal jawline */}
      <path d="M150 220 Q190 270 290 250" stroke={RED} strokeWidth={7} fill="none" strokeDasharray="14 10" strokeLinecap="round" strokeDashoffset={-frame * 1.5} />
      {/* arrow */}
      <g transform={`translate(${352 + wob} 318)`}>
        <path d="M0 0 L-62 -2" stroke={RED} strokeWidth={10} strokeLinecap="round" />
        <path d="M-44 -18 L-66 -2 L-44 14" stroke={RED} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* sweat */}
      <path d="M318 96 Q330 116 318 126 Q306 116 318 96 Z" fill="#7CC6F2" stroke={INK} strokeWidth={4} />
    </svg>
  );
};
