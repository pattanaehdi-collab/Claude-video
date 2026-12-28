import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/* Careleaf Shilajit Gummies, fifth video (low-T symptoms). Literal, non-explicit pictures only. */

const RED = '#E5362F';
const BLUE = '#3D7BE0';
const GREEN = '#5DBB46';
const YELLOW = '#FFD84D';
const T = (x: number, y: number, s: number, t: string, fill = INK) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={s} fill={fill}>
    {t}
  </text>
);
const hair = (cx: number, cy: number, r: number) => (
  <path d={`M${cx - r} ${cy - 6} Q${cx - r + 4} ${cy - r - 4} ${cx + 2} ${cy - r - 6} Q${cx + r} ${cy - r - 4} ${cx + r + 2} ${cy - 10} Q${cx + r * 0.4} ${cy - r * 0.6} ${cx} ${cy - r * 0.6} Q${cx - r * 0.4} ${cy - r * 0.6} ${cx - r} ${cy - 6} Z`} fill={INK} />
);

/** Testosterone gauge with the needle in the red, "LOW T". */
export const TestoLow: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const ang = -60 + Math.max(0, 60 - frame * 4) - 0 + Math.sin(frame * 0.5) * 3 - 50 * Math.min(1, frame / 15);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform="translate(200 270)">
        <path d="M-160 0 A160 160 0 0 1 160 0" fill="white" stroke={INK} strokeWidth={10} />
        <path d="M-140 0 A140 140 0 0 1 -70 -121" stroke={RED} strokeWidth={26} fill="none" />
        <path d="M-70 -121 A140 140 0 0 1 70 -121" stroke={YELLOW} strokeWidth={26} fill="none" />
        <path d="M70 -121 A140 140 0 0 1 140 0" stroke={GREEN} strokeWidth={26} fill="none" />
        <g transform={`rotate(${ang})`}>
          <path d="M0 0 L0 -120" stroke={INK} strokeWidth={12} strokeLinecap="round" />
        </g>
        <circle r={18} fill={INK} />
        {T(0, 70, 34, 'TESTOSTERONE')}
      </g>
      <g transform="translate(220 50) rotate(-4)">
        <rect x={-100} y={-34} width={200} height={66} rx={14} fill={RED} stroke={INK} strokeWidth={7} />
        {T(0, 16, 46, 'LOW T', 'white')}
      </g>
      <path d="M60 130 L60 210 M40 188 L60 212 L80 188" stroke={RED} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/** Couple in bed: wife with a heart bubble, husband turned away, bored. */
export const CoupleBored: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const bob = Math.sin(frame * 0.2) * 5;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <rect x={10} y={300} width={380} height={70} rx={14} fill="#8B5A3C" stroke={INK} strokeWidth={8} />
      <ellipse cx={110} cy={250} rx={70} ry={24} fill="white" stroke={INK} strokeWidth={7} />
      <ellipse cx={290} cy={250} rx={70} ry={24} fill="white" stroke={INK} strokeWidth={7} />
      {/* wife (tudung) facing him */}
      <circle cx={120} cy={206} r={44} fill={SKIN} stroke={INK} strokeWidth={8} />
      <path d="M74 214 Q70 156 120 152 Q170 156 166 214 Q160 180 120 178 Q80 180 74 214 Z" fill="#C97BB7" stroke={INK} strokeWidth={6} />
      <path d="M130 206 Q138 200 146 206" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M128 228 Q140 238 152 228" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* husband, back of head, turned away */}
      <circle cx={290} cy={206} r={46} fill={SKIN} stroke={INK} strokeWidth={8} />
      <path d="M244 210 Q240 156 292 154 Q340 156 336 210 Q334 186 312 178 Q290 170 268 180 Q248 190 244 210 Z" fill={INK} />
      <path d="M330 208 Q346 214 334 226" stroke={INK} strokeWidth={6} fill={SKIN} />
      {/* blanket */}
      <path d="M20 300 Q20 250 100 252 L310 252 Q380 254 380 300 Z" fill="#6C8ED8" stroke={INK} strokeWidth={8} />
      {/* bubbles */}
      <g transform={`translate(90 ${100 + bob})`}>
        <ellipse rx={50} ry={38} fill="white" stroke={INK} strokeWidth={6} />
        <path d="M0 16 C-24 -6 -16 -26 0 -12 C16 -26 24 -6 0 16 Z" fill={RED} stroke={INK} strokeWidth={4} />
      </g>
      <g transform="translate(320 104)">
        <ellipse rx={58} ry={38} fill="white" stroke={INK} strokeWidth={6} />
        {T(0, 14, 40, 'Zzz..', BLUE)}
      </g>
      {T(320, 40, 30, 'MALAS...', RED)}
    </svg>
  );
};

/** Morning alarm; man sitting on the bed edge, disappointed. */
export const MorningSad: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const ring = Math.sin(frame * 2) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* window with sunrise */}
      <rect x={250} y={30} width={130} height={110} rx={8} fill="#FFE8B0" stroke={INK} strokeWidth={7} />
      <circle cx={315} cy={130} r={40} fill={YELLOW} stroke={INK} strokeWidth={5} />
      <rect x={250} y={30} width={130} height={110} rx={8} fill="none" stroke={INK} strokeWidth={7} />
      <path d="M315 30 L315 140 M250 85 L380 85" stroke={INK} strokeWidth={5} />
      {/* alarm clock */}
      <g transform={`translate(80 110) rotate(${ring})`}>
        <circle cx={-26} cy={-44} r={14} fill={RED} stroke={INK} strokeWidth={5} />
        <circle cx={26} cy={-44} r={14} fill={RED} stroke={INK} strokeWidth={5} />
        <circle r={52} fill="white" stroke={INK} strokeWidth={8} />
        <path d="M0 0 L0 -34 M0 0 L22 10" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        {T(0, 82, 26, '6:00 PG', RED)}
      </g>
      {/* bed */}
      <rect x={20} y={300} width={360} height={60} rx={12} fill="#8B5A3C" stroke={INK} strokeWidth={8} />
      <path d="M30 300 Q30 270 120 270 L370 270 Q380 300 370 300 Z" fill="#6C8ED8" stroke={INK} strokeWidth={8} />
      {/* man sitting, slumped */}
      <path d="M150 290 L156 200 Q200 184 244 200 L250 290 Z" fill="#E9E4D0" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <circle cx={200} cy={156} r={48} fill={SKIN} stroke={INK} strokeWidth={8} />
      {hair(200, 150, 48)}
      <path d="M180 168 Q188 162 196 168 M206 168 Q214 162 222 168" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M186 190 Q200 180 214 190" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M236 130 Q246 144 236 152 Q226 144 236 130 Z" fill="#7CC6F2" stroke={INK} strokeWidth={4} />
      {T(200, 390, 34, 'HMMM...', RED)}
    </svg>
  );
};

/** Aircond blowing cold air, man in bed still sweating. */
export const AircondSweat: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const drop = (x: number, y: number, i: number) => {
    const t = ((frame * 1.5 + i * 13) % 40) / 40;
    return <path key={i} transform={`translate(${x} ${y + t * 30})`} d="M0 0 Q10 15 0 23 Q-10 15 0 0 Z" fill="#7CC6F2" stroke={INK} strokeWidth={4} opacity={1 - t * 0.6} />;
  };
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* aircond */}
      <rect x={180} y={20} width={200} height={70} rx={14} fill="white" stroke={INK} strokeWidth={8} />
      <path d="M196 70 L364 70" stroke={INK} strokeWidth={5} />
      <circle cx={360} cy={40} r={6} fill={GREEN} />
      {T(240, 52, 24, '16°C', BLUE)}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${210 + i * 50} 100 q-10 20 0 40 q10 20 0 40`} stroke="#9CD3F5" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} transform={`translate(0 ${(frame * 2 + i * 8) % 16})`} />
      ))}
      {[[110, 130], [330, 160]].map(([x, y], i) => (
        <path key={`s${i}`} transform={`translate(${x} ${y})`} d="M0 -14 L0 14 M-12 -7 L12 7 M-12 7 L12 -7" stroke="#9CD3F5" strokeWidth={5} strokeLinecap="round" />
      ))}
      {/* bed + man */}
      <rect x={20} y={310} width={360} height={60} rx={12} fill="#8B5A3C" stroke={INK} strokeWidth={8} />
      <ellipse cx={100} cy={270} rx={66} ry={24} fill="white" stroke={INK} strokeWidth={7} />
      <circle cx={110} cy={232} r={46} fill="#F2B48A" stroke={INK} strokeWidth={8} />
      {hair(110, 226, 46)}
      <path d="M92 238 L104 242 M130 238 L118 242" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={112} cy={262} rx={10} ry={7} fill="#7A1F2B" stroke={INK} strokeWidth={3} />
      <path d="M30 310 Q30 270 150 268 L370 268 Q380 310 370 310 Z" fill="#E9E4D0" stroke={INK} strokeWidth={8} />
      <ellipse cx={220} cy={290} rx={30} ry={10} fill="#9BB6C9" opacity={0.7} />
      {[[60, 200], [160, 196], [70, 250], [160, 250]].map(([x, y], i) => drop(x, y, i))}
      {T(290, 230, 40, 'PANAS!?', RED)}
    </svg>
  );
};

/** Face close-up with a thin, patchy beard and a magnifier. */
export const ThinBeard: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const mx = Math.sin(frame * 0.1) * 20;
  const dots: [number, number][] = [];
  for (let i = 0; i < 22; i++) dots.push([140 + ((i * 53) % 130), 250 + ((i * 37) % 60)]);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M100 170 Q100 330 205 340 Q310 330 310 170 Q310 70 205 70 Q100 70 100 170 Z" fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M100 160 Q104 64 206 62 Q306 64 310 156 Q262 110 206 110 Q148 110 100 160 Z" fill={INK} />
      <circle cx={170} cy={190} r={8} fill={INK} />
      <circle cx={240} cy={190} r={8} fill={INK} />
      <path d="M150 168 L190 164 M220 164 L260 168" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M186 270 Q205 262 224 270" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* sparse beard stubble */}
      {dots.map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} l2 7`} stroke="#3B2A20" strokeWidth={4} strokeLinecap="round" />
      ))}
      {/* magnifier */}
      <g transform={`translate(${290 + mx} 280)`}>
        <circle r={56} fill="#EAF6FF" stroke={INK} strokeWidth={10} opacity={0.85} />
        <path d="M40 40 L90 90" stroke={INK} strokeWidth={26} strokeLinecap="round" />
        <path d="M40 40 L90 90" stroke="#8B5A3C" strokeWidth={14} strokeLinecap="round" />
        {T(0, 12, 36, '?', RED)}
      </g>
      {T(205, 390, 38, 'NIPIS!', RED)}
    </svg>
  );
};

/** Grandpa with a jar of shilajit resin. */
export const GrandpaResin: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const tilt = Math.sin(frame * 0.1) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M60 400 Q66 280 170 268 Q274 280 280 400 Z" fill="#E9E4D0" stroke={INK} strokeWidth={9} />
      <circle cx={170} cy={180} r={70} fill={SKIN} stroke={INK} strokeWidth={9} />
      {/* songkok */}
      <path d="M112 150 L118 106 Q170 92 222 106 L228 150 Q170 136 112 150 Z" fill={INK} />
      {/* white hair sides + beard */}
      <path d="M102 170 Q98 196 108 214 M238 170 Q242 196 232 214" stroke="white" strokeWidth={12} strokeLinecap="round" />
      <path d="M128 222 Q170 290 212 222 Q190 238 170 236 Q150 238 128 222 Z" fill="white" stroke={INK} strokeWidth={5} />
      <path d="M140 178 Q150 172 160 178 M180 178 Q190 172 200 178" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M134 162 L160 160 M180 160 L206 162" stroke="white" strokeWidth={6} strokeLinecap="round" />
      {/* jar */}
      <g transform={`translate(310 250) rotate(${tilt})`}>
        <rect x={-46} y={-80} width={92} height={22} rx={6} fill={INK} />
        <path d="M-40 -58 L-40 50 Q-40 64 -26 64 L26 64 Q40 64 40 50 L40 -58 Z" fill="#E6EEF5" stroke={INK} strokeWidth={7} />
        <path d="M-34 -24 Q0 -34 34 -24 L34 50 Q34 58 26 58 L-26 58 Q-34 58 -34 50 Z" fill="#2B1E16" />
        {T(0, 26, 17, 'RESIN', '#C9A26B')}
      </g>
      <path d="M232 300 Q262 300 268 280" stroke={INK} strokeWidth={30} strokeLinecap="round" fill="none" />
      <path d="M232 300 Q262 300 268 280" stroke={SKIN} strokeWidth={18} strokeLinecap="round" fill="none" />
      {T(90, 60, 34, 'DULU...', '#8B5A3C')}
    </svg>
  );
};

/** Goat with stink lines: "bau macam kambing". */
export const StinkGoat: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const chew = Math.sin(frame * 0.6) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* body */}
      <ellipse cx={210} cy={250} rx={120} ry={70} fill="white" stroke={INK} strokeWidth={9} />
      {[120, 170, 250, 300].map((x) => (
        <rect key={x} x={x - 10} y={300} width={20} height={70} rx={8} fill="white" stroke={INK} strokeWidth={7} />
      ))}
      <path d="M326 226 Q350 210 344 196" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* head */}
      <g transform="translate(96 170)">
        <path d="M-30 -50 Q-60 -90 -36 -100 M30 -50 Q60 -90 36 -100" stroke="#8B5A3C" strokeWidth={12} fill="none" strokeLinecap="round" />
        <ellipse cx={-50} cy={-20} rx={24} ry={10} fill="white" stroke={INK} strokeWidth={6} transform="rotate(-20 -50 -20)" />
        <ellipse cx={50} cy={-20} rx={24} ry={10} fill="white" stroke={INK} strokeWidth={6} transform="rotate(20 50 -20)" />
        <path d="M-40 -40 Q-44 40 0 60 Q44 40 40 -40 Q0 -64 -40 -40 Z" fill="white" stroke={INK} strokeWidth={8} />
        <circle cx={-16} cy={-10} r={6} fill={INK} />
        <circle cx={16} cy={-10} r={6} fill={INK} />
        <path d={`M-10 ${36 + chew} Q0 ${42 + chew} 10 ${36 + chew}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-10 60 Q0 96 10 60" fill="#D9D2C0" stroke={INK} strokeWidth={5} />
      </g>
      {/* stink */}
      {[180, 230, 280].map((x, i) => (
        <path key={i} d={`M${x} 170 q14 -18 0 -36 q-14 -18 0 -36`} stroke="#9BBF3B" strokeWidth={9} fill="none" strokeLinecap="round" transform={`translate(0 ${-((frame * 0.8 + i * 7) % 14)})`} />
      ))}
      {T(300, 60, 40, 'BEEE!', '#6B8E23')}
    </svg>
  );
};
