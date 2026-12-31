import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/* Pentavite Men's Multi video (voice Sifupat, male presenter). */

const RED = '#E5362F';
const BLUE = '#3D7BD9';
const T = (x: number, y: number, s: number, t: string, fill = INK) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={s} fill={fill}>
    {t}
  </text>
);
const Spark: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => {
  const {frame} = useT();
  return (
    <path transform={`translate(${x} ${y}) scale(${1 + Math.sin(frame * 0.3 + k) * 0.25})`} d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z" fill="#FFD84D" stroke={INK} strokeWidth={3} />
  );
};

/** Young man sitting up in bed, saluting, before the alarm clock even rings. */
export const YoungSalute: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const bounce = Math.abs(Math.sin(frame / 6)) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={175} fill="#FFF3D6" />
      <circle cx={70} cy={70} r={30} fill="#FFD23F" stroke={INK} strokeWidth={6} />
      {/* bed */}
      <rect x={30} y={270} width={340} height={70} rx={14} fill="#7FA8E0" stroke={INK} strokeWidth={7} />
      <rect x={30} y={330} width={20} height={50} fill="#8B5A2B" stroke={INK} strokeWidth={5} />
      <rect x={350} y={330} width={20} height={50} fill="#8B5A2B" stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 ${-bounce})`}>
        {/* torso */}
        <path d="M150 290 Q150 210 200 204 Q250 210 250 290 Z" fill="#FFD23F" stroke={INK} strokeWidth={7} />
        {/* saluting arm */}
        <path d="M240 222 Q290 200 262 142" stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
        <path d="M240 222 Q290 200 262 142" stroke={SKIN} strokeWidth={18} fill="none" strokeLinecap="round" />
        {/* head */}
        <circle cx={200} cy={156} r={48} fill={SKIN} stroke={INK} strokeWidth={7} />
        <path d="M154 150 Q156 102 202 104 Q248 104 248 146 Q236 124 204 126 Q176 126 154 150 Z" fill="#1B1716" stroke={INK} strokeWidth={5} />
        <circle cx={184} cy={158} r={6} fill={INK} />
        <circle cx={216} cy={158} r={6} fill={INK} />
        <path d="M180 178 Q200 196 220 178" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      <path d="M160 270 Q260 250 370 280 L370 300 L160 300 Z" fill="#E9F0FF" stroke={INK} strokeWidth={6} />
      {/* alarm clock, quiet */}
      <g transform="translate(320 140) rotate(8)">
        <circle cx={-26} cy={-50} r={14} fill="#C0C0C8" stroke={INK} strokeWidth={5} />
        <circle cx={26} cy={-50} r={14} fill="#C0C0C8" stroke={INK} strokeWidth={5} />
        <circle r={50} fill="white" stroke={INK} strokeWidth={7} />
        <path d="M0 0 L0 -30 M0 0 L22 -8" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        {T(0, 82, 22, '5:59')}
      </g>
      <Spark x={110} y={150} k={0} />
      <Spark x={290} y={240} k={1} />
    </svg>
  );
};

/** Hormone level over the day, peaking in the early morning. */
export const MorningPeak: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const draw = Math.min(1, frame / 30);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <rect x={20} y={30} width={360} height={340} rx={24} fill="white" stroke={INK} strokeWidth={8} />
      <path d="M60 300 L350 300 M60 300 L60 70" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path
        d="M70 110 Q110 80 140 120 Q200 210 260 240 Q310 262 345 250"
        stroke={BLUE}
        strokeWidth={14}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={600}
        strokeDashoffset={600 * (1 - draw)}
      />
      <g opacity={draw} transform="translate(104 96)">
        <circle r={14} fill={RED} stroke={INK} strokeWidth={5} />
      </g>
      <g opacity={draw} transform="translate(150 70) rotate(-4)">
        <rect x={-58} y={-22} width={116} height={40} rx={10} fill={RED} stroke={INK} strokeWidth={5} />
        {T(0, 8, 22, 'PUNCAK', 'white')}
      </g>
      <circle cx={100} cy={336} r={16} fill="#FFD23F" stroke={INK} strokeWidth={5} />
      {T(100, 360, 0, '')}
      {T(150, 342, 20, 'PAGI')}
      {T(300, 342, 20, 'MALAM')}
      <path d="M318 316 A12 12 0 1 0 330 330 A9 9 0 1 1 318 316 Z" fill="#8C6BA8" stroke={INK} strokeWidth={3} />
      {T(40, 60, 0, '')}
      <g transform="translate(46 180) rotate(-90)">{T(0, 0, 18, 'HORMON LELAKI')}</g>
    </svg>
  );
};

/** Steak and oysters with zinc tags. */
export const SteakOyster: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const b = (k: number) => 1 + Math.sin(frame / 7 + k) * 0.04;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={175} fill="#FDE8E0" />
      <g transform={`translate(120 200) scale(${b(0)}) rotate(-10)`}>
        <path d="M-80 -30 Q-70 -80 0 -70 Q80 -66 84 -10 Q88 50 20 60 Q-60 70 -80 30 Q-90 0 -80 -30 Z" fill="#B23A3A" stroke={INK} strokeWidth={8} />
        <path d="M-50 -20 Q0 -40 50 -10 M-40 20 Q10 0 50 30" stroke="#F2D0C0" strokeWidth={8} fill="none" strokeLinecap="round" />
        <circle cx={40} cy={-30} r={14} fill="#F2E6D8" stroke={INK} strokeWidth={5} />
      </g>
      <g transform={`translate(290 230) scale(${b(1)})`}>
        <path d="M-70 0 Q-60 -60 0 -62 Q60 -60 70 0 Q60 50 0 54 Q-60 50 -70 0 Z" fill="#9FA6B2" stroke={INK} strokeWidth={8} />
        <path d="M-50 0 Q-40 -36 0 -38 Q40 -36 50 0 Q40 30 0 32 Q-40 30 -50 0 Z" fill="#F2E6D8" stroke={INK} strokeWidth={5} />
        <circle cx={6} cy={-2} r={12} fill="white" stroke={INK} strokeWidth={4} />
      </g>
      {[[120, 100], [300, 140]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i ? 8 : -8})`}>
          <rect x={-34} y={-24} width={68} height={44} rx={10} fill="#5C6B80" stroke={INK} strokeWidth={5} />
          {T(0, 10, 28, 'Zn', 'white')}
        </g>
      ))}
      <g transform="translate(200 350) rotate(-3)">
        <rect x={-110} y={-24} width={220} height={44} rx={12} fill={RED} stroke={INK} strokeWidth={6} />
        {T(0, 10, 24, 'SETIAP PAGI?', 'white')}
      </g>
    </svg>
  );
};

/** Halal badge, fruit, "11 nutrien" and "9 buah & sayur" popping in one by one. */
export const MenPerks: React.FC<{size?: number; pop?: number[]}> = ({size = 720, pop = [1, 1, 1, 1]}) => {
  const g = (i: number, x: number, y: number, node: React.ReactNode) => (
    <g transform={`translate(${x} ${y}) scale(${pop[i]})`} opacity={pop[i] > 0.01 ? 1 : 0}>
      {node}
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {g(
        0,
        110,
        110,
        <g>
          <circle r={74} fill="#2E9E5B" stroke={INK} strokeWidth={8} />
          <circle r={56} fill="none" stroke="white" strokeWidth={4} strokeDasharray="8 6" />
          {T(0, 12, 30, 'HALAL', 'white')}
        </g>,
      )}
      {g(
        1,
        290,
        110,
        <g>
          <circle r={74} fill="#FFF3D6" stroke={INK} strokeWidth={8} />
          <circle cx={-18} cy={10} r={30} fill="#FF8A3D" stroke={INK} strokeWidth={5} />
          <path d="M22 -30 Q48 -26 44 6 Q38 34 20 36 Q0 30 2 4 Q4 -28 22 -30 Z" fill={RED} stroke={INK} strokeWidth={5} />
          <path d="M14 -34 L22 -46 L30 -34" stroke="#2E9E5B" strokeWidth={6} fill="none" strokeLinecap="round" />
          {T(0, 56, 13, 'RASA BUAH')}
        </g>,
      )}
      {g(
        2,
        110,
        290,
        <g>
          <circle r={74} fill="#FFD23F" stroke={INK} strokeWidth={8} />
          {T(0, 14, 66, '11')}
          {T(0, 44, 15, 'NUTRIEN')}
        </g>,
      )}
      {g(
        3,
        290,
        290,
        <g>
          <circle r={74} fill="#E8F5E1" stroke={INK} strokeWidth={8} />
          {T(0, 6, 60, '9', '#2E9E5B')}
          {T(0, 34, 12, 'BUAH & SAYUR')}
        </g>,
      )}
    </svg>
  );
};

/** Zn, B12 and taurine tiles popping one by one. */
export const MenTiles: React.FC<{size?: number; pop?: number[]}> = ({size = 720, pop = [1, 1, 1]}) => {
  const {frame} = useT();
  const tiles = [
    {t: 'Zn', c: '#5C6B80', sub: 'ZINK', x: 110, y: 120},
    {t: 'B12', c: '#E0569A', sub: 'VITAMIN', x: 290, y: 120},
    {t: 'TAURIN', c: '#FF8A3D', sub: 'TENAGA', x: 200, y: 300},
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {tiles.map((tl, i) => (
        <g key={tl.t} transform={`translate(${tl.x} ${tl.y}) scale(${pop[i]})`} opacity={pop[i] > 0.01 ? 1 : 0}>
          <rect x={-82} y={-82} width={164} height={164} rx={24} fill="white" stroke={INK} strokeWidth={8} />
          <rect x={-82} y={40} width={164} height={42} fill={tl.c} />
          <rect x={-82} y={-82} width={164} height={164} rx={24} fill="none" stroke={INK} strokeWidth={8} />
          {T(0, 18, tl.t.length > 3 ? 36 : tl.t.length > 2 ? 56 : 68, tl.t, tl.c)}
          {T(0, 70, 20, tl.sub, 'white')}
        </g>
      ))}
      {pop[2] > 0.5 ? (
        <path
          transform={`translate(330 300) scale(${1 + Math.sin(frame / 4) * 0.1})`}
          d="M0 -40 L-16 4 L0 4 L-10 40 L18 -8 L2 -8 L12 -40 Z"
          fill="#FFD23F"
          stroke={INK}
          strokeWidth={5}
          strokeLinejoin="round"
        />
      ) : null}
    </svg>
  );
};

/** Phone-style signal bars: level 0..1 of 4 bars; red when low. */
export const SignalBars: React.FC<{size?: number; level?: number}> = ({size = 720, level = 1}) => {
  const n = Math.round(level * 4);
  const low = n <= 1;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={175} fill={low ? '#FDE3E3' : '#E8F5E1'} />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={70 + i * 70}
          y={300 - (i + 1) * 50}
          width={50}
          height={(i + 1) * 50}
          rx={8}
          fill={i < n ? (low ? RED : '#2E9E5B') : '#E2DED6'}
          stroke={INK}
          strokeWidth={7}
        />
      ))}
      {T(200, 360, 34, low ? 'SIGNAL PAGI LEMAH' : 'PENUH BALIK!', low ? RED : '#2E9E5B')}
    </svg>
  );
};

/** Little cartoon soldier standing to attention and saluting ("adik bangun tabik"), non-explicit. */
export const TabikSoldier: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const rise = Math.min(1, frame / 10);
  const sal = Math.sin(frame / 5) * 4;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={220} r={175} fill="#FFF3D6" />
      {/* sunrise */}
      <path d="M90 330 A110 110 0 0 1 310 330 Z" fill="#FFD23F" stroke={INK} strokeWidth={6} opacity={0.9} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const a = Math.PI + (i * Math.PI) / 6;
        return <path key={i} d={`M${200 + Math.cos(a) * 125} ${330 + Math.sin(a) * 125} L${200 + Math.cos(a) * 150} ${330 + Math.sin(a) * 150}`} stroke="#FF8A3D" strokeWidth={8} strokeLinecap="round" />;
      })}
      <g transform={`translate(0 ${(1 - rise) * 120})`}>
        {/* body */}
        <rect x={160} y={220} width={80} height={110} rx={20} fill="#5A7A3A" stroke={INK} strokeWidth={7} />
        <path d="M200 222 L200 330" stroke={INK} strokeWidth={4} opacity={0.4} />
        <rect x={160} y={300} width={80} height={14} fill="#3E2A1A" stroke={INK} strokeWidth={4} />
        {/* legs */}
        <rect x={170} y={326} width={24} height={30} rx={6} fill="#3E4A2A" stroke={INK} strokeWidth={5} />
        <rect x={206} y={326} width={24} height={30} rx={6} fill="#3E4A2A" stroke={INK} strokeWidth={5} />
        {/* left arm straight down */}
        <path d="M164 236 L150 300" stroke={INK} strokeWidth={26} strokeLinecap="round" />
        <path d="M164 236 L150 300" stroke="#5A7A3A" strokeWidth={14} strokeLinecap="round" />
        {/* saluting arm */}
        <g transform={`rotate(${sal} 236 236)`}>
          <path d="M236 236 Q280 220 252 168" stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" />
          <path d="M236 236 Q280 220 252 168" stroke="#5A7A3A" strokeWidth={14} fill="none" strokeLinecap="round" />
          <circle cx={250} cy={164} r={13} fill={SKIN} stroke={INK} strokeWidth={5} />
        </g>
        {/* head */}
        <circle cx={200} cy={180} r={46} fill={SKIN} stroke={INK} strokeWidth={7} />
        <circle cx={184} cy={184} r={6} fill={INK} />
        <circle cx={216} cy={184} r={6} fill={INK} />
        <path d="M182 204 Q200 218 218 204" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* army cap */}
        <path d="M150 162 Q154 112 200 110 Q246 112 250 162 Z" fill="#4A6A2E" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M146 162 L262 162 Q262 176 236 174 L150 172 Z" fill="#3E5A26" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <circle cx={200} cy={136} r={9} fill="#FFD23F" stroke={INK} strokeWidth={4} />
      </g>
      <g transform={`translate(90 110) rotate(-8) scale(${rise})`}>
        <path d="M-70 -40 L70 -40 Q86 -40 86 -24 L86 22 Q86 38 70 38 L20 38 L36 66 L-4 38 L-70 38 Q-86 38 -86 22 L-86 -24 Q-86 -40 -70 -40 Z" fill="white" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {T(0, 14, 40, 'TABIK!', RED)}
      </g>
      <Spark x={320} y={120} k={0} />
      <Spark x={300} y={240} k={2} />
    </svg>
  );
};

/** Long yellow balloon: limp and drooping at up = 0, straight and standing at up = 1. */
export const LongBalloon: React.FC<{size?: number; up?: number}> = ({size = 720, up = 1}) => {
  const {frame} = useT();
  const l = (a: number, b: number) => a + (b - a) * up;
  const wob = (1 - up) * Math.sin(frame / 6) * 6 + up * Math.sin(frame / 3) * 2;
  // base at (200, 330); tip from drooping (limp) to straight up (erect)
  const c1 = `${l(200, 200)} ${l(180, 250)}`;
  const c2 = `${l(330, 200 + wob)} ${l(150, 160)}`;
  const tip = `${l(320 + wob, 200 + wob)} ${l(310, 70)}`;
  const d = `M200 330 C${c1} ${c2} ${tip}`;
  const w = l(52, 58);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={215} r={175} fill={up > 0.9 ? '#FFF3D6' : '#ECE8E0'} />
      <g transform="translate(0 -24)">
      <path d={d} stroke={INK} strokeWidth={w + 14} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#FFD23F" strokeWidth={w} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#FFF2A8" strokeWidth={w * 0.22} fill="none" strokeLinecap="round" transform="translate(-12 0)" opacity={0.8} />
      {/* knot and string */}
      <path d="M188 346 L200 330 L212 346 Z" fill="#E8B520" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M200 346 Q186 362 204 376 Q218 388 202 398" stroke={INK} strokeWidth={4} fill="none" />
      </g>
      {up < 0.3 ? (
        <g transform="translate(320 120)" opacity={1 - up / 0.3}>
          <path d="M-10 0 Q0 -16 10 0 Q0 22 -10 0 Z" fill="#7FB8E8" stroke={INK} strokeWidth={4} transform={`translate(0 ${(frame % 30) * 0.8})`} />
        </g>
      ) : null}
      {up > 0.92 ? (
        <g transform={`translate(300 110) rotate(10) scale(${Math.min(1, (up - 0.92) * 14)})`}>
          <path d="M-62 -34 L62 -34 Q78 -34 78 -18 L78 18 Q78 34 62 34 L-20 34 L-40 58 L-36 34 L-62 34 Q-78 34 -78 18 L-78 -18 Q-78 -34 -62 -34 Z" fill="white" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          {T(0, 12, 34, 'TABIK!', RED)}
        </g>
      ) : null}
      {up > 0.92 ? (
        <>
          <Spark x={110} y={110} k={0} />
          <Spark x={120} y={240} k={1.5} />
          <Spark x={300} y={240} k={3} />
        </>
      ) : null}
    </svg>
  );
};
