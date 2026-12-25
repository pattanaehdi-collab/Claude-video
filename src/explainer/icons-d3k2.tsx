import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/* NHF D3 + K2 icons. Ink outline, flat colours. */

const RED = '#E5362F';
const BLUE = '#3D7BE0';
const GREEN = '#5DBB46';
const ORANGE = '#F2902B';
const YELLOW = '#FFD84D';
const SUN = '#FFC93C';
const PINK = '#E86AA0';
const T = (x: number, y: number, s: number, t: string, fill = INK, anchor: 'middle' | 'start' = 'middle') => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={900} fontSize={s} fill={fill}>
    {t}
  </text>
);

const SunShape: React.FC<{x: number; y: number; r: number; spin?: number}> = ({x, y, r, spin = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${spin})`}>
      {Array.from({length: 12}).map((_, i) => (
        <path key={i} d={`M0 ${-r - 8} L0 ${-r - 30}`} stroke={ORANGE} strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 30})`} />
      ))}
    </g>
    <circle r={r} fill={SUN} stroke={INK} strokeWidth={8} />
  </g>
);

/** Big vitamin D badge with an almost-empty level bar. */
export const VitDLow: React.FC<{size?: number; level?: number}> = ({size = 700, level = 0.15}) => {
  const {frame} = useT();
  const blink = 0.5 + 0.5 * Math.abs(Math.sin(frame * 0.2));
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <SunShape x={150} y={170} r={92} spin={frame * 0.5} />
      {T(150, 205, 110, 'D')}
      {/* level bar */}
      <g transform="translate(300 60)">
        <rect x={0} y={0} width={70} height={240} rx={16} fill="white" stroke={INK} strokeWidth={8} />
        <rect x={8} y={232 - 224 * level} width={54} height={224 * level} rx={10} fill={RED} opacity={0.6 + 0.4 * blink} />
        {T(35, 290, 26, 'LOW', RED)}
      </g>
      <path d="M150 300 L150 372 M128 350 L150 374 L172 350" stroke={RED} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/** Man in an office at night under a lamp; the window shows the sun he never gets. */
export const OfficeNoSun: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* window with sun outside, crossed */}
      <rect x={220} y={20} width={160} height={140} rx={8} fill="#BFE3FF" stroke={INK} strokeWidth={8} />
      <SunShape x={300} y={90} r={30} spin={frame} />
      <path d="M300 20 L300 160 M220 90 L380 90" stroke={INK} strokeWidth={6} opacity={0.5} />
      <path d="M232 32 L368 148" stroke={RED} strokeWidth={12} strokeLinecap="round" />
      {/* lamp */}
      <path d="M60 0 L60 70" stroke={INK} strokeWidth={6} />
      <path d="M30 70 L90 70 L76 100 L44 100 Z" fill={YELLOW} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* desk */}
      <rect x={10} y={320} width={380} height={20} rx={6} fill="#8B5A3C" stroke={INK} strokeWidth={8} />
      {/* monitor */}
      <rect x={200} y={200} width={150} height={100} rx={8} fill="#3B4A6B" stroke={INK} strokeWidth={8} />
      <rect x={212} y={212} width={126} height={76} rx={4} fill={BLUE} opacity={0.8} />
      <path d="M262 300 L262 320 M240 320 L290 320" stroke={INK} strokeWidth={8} />
      {/* man, pale */}
      <path d="M30 320 Q36 230 110 222 Q170 226 180 320 Z" fill="#E9E4F2" stroke={INK} strokeWidth={9} />
      <path d="M95 224 L110 260 L125 224 Z" fill={RED} stroke={INK} strokeWidth={5} />
      <circle cx={110} cy={160} r={56} fill="#EBD9C8" stroke={INK} strokeWidth={9} />
      <path d="M54 152 Q60 100 112 100 Q162 102 164 148 Q136 126 110 126 Q80 126 54 152 Z" fill={INK} />
      <path d="M120 164 L144 164" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M120 176 Q132 184 144 176" stroke="#8E6AA8" strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* moon on clock */}
      <g transform="translate(130 50)">
        <path d="M0 -24 A24 24 0 1 0 20 14 A18 18 0 1 1 0 -24 Z" fill="#F5E6A8" stroke={INK} strokeWidth={5} />
      </g>
    </svg>
  );
};

/** Clipboard "KAJIAN" with two bars (D and T) dropping together. */
export const StudyBars: React.FC<{size?: number; drop?: number}> = ({size = 700, drop = 1}) => {
  const hD = 200 - 140 * drop;
  const hT = 200 - 130 * drop;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <rect x={40} y={30} width={320} height={360} rx={20} fill="white" stroke={INK} strokeWidth={10} />
      <rect x={140} y={12} width={120} height={40} rx={10} fill="#8B95A5" stroke={INK} strokeWidth={8} />
      {T(200, 96, 34, 'KAJIAN')}
      <path d="M80 340 L320 340" stroke={INK} strokeWidth={6} />
      <rect x={100} y={340 - hD} width={80} height={hD} rx={8} fill={SUN} stroke={INK} strokeWidth={7} />
      <rect x={220} y={340 - hT} width={80} height={hT} rx={8} fill={BLUE} stroke={INK} strokeWidth={7} />
      {T(140, 330 - hD - 10, 40, 'D')}
      {T(260, 330 - hT - 10, 40, 'T')}
      <path d={`M90 ${140 + 40 * drop} Q200 ${150 + 90 * drop} 320 ${150 + 130 * drop}`} stroke={RED} strokeWidth={8} fill="none" strokeDasharray="14 10" opacity={drop} />
    </svg>
  );
};

/** Plate of fish, egg and mushroom with a magnifier showing a tiny "D". */
export const VitDFood: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const mx = 300 + Math.sin(frame * 0.08) * 10;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <ellipse cx={170} cy={260} rx={160} ry={60} fill="white" stroke={INK} strokeWidth={9} />
      <path d="M60 250 Q110 200 180 240 L210 220 L210 270 L180 254 Q110 290 60 250 Z" fill="#F29A7A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <circle cx={82} cy={246} r={5} fill={INK} />
      <ellipse cx={250} cy={258} rx={44} ry={30} fill="white" stroke={INK} strokeWidth={7} />
      <circle cx={250} cy={258} r={15} fill={ORANGE} stroke={INK} strokeWidth={4} />
      <path d="M150 290 Q170 266 190 290 Z" fill="#B48A64" stroke={INK} strokeWidth={6} />
      <rect x={164} y={288} width={12} height={16} fill="#E8D6BE" stroke={INK} strokeWidth={4} />
      {/* magnifier */}
      <g transform={`translate(${mx} 120)`}>
        <circle r={58} fill="#EAF6FF" stroke={INK} strokeWidth={10} />
        {T(0, 10, 26, 'D')}
        <path d="M40 42 L80 84" stroke={INK} strokeWidth={18} strokeLinecap="round" />
      </g>
      {T(mx - 70, 140, 30, 'SIKIT!', RED)}
    </svg>
  );
};

/** Man sweating under a huge scorching sun. */
export const Sunbathe: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const drip = (frame * 3) % 40;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <SunShape x={300} y={80} r={64} spin={frame * 1.2} />
      {/* heat waves */}
      {[120, 170, 220].map((x, i) => (
        <path key={i} d={`M${x} 40 q10 15 0 30 q-10 15 0 30`} stroke={ORANGE} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
      ))}
      {/* man */}
      <path d="M50 400 Q56 300 140 290 Q224 300 230 400 Z" fill={SKIN} stroke={INK} strokeWidth={9} />
      <circle cx={140} cy={220} r={66} fill="#E8875F" stroke={INK} strokeWidth={9} />
      <path d="M76 210 Q80 150 142 148 Q202 150 206 206 Q174 180 142 180 Q108 180 76 210 Z" fill={INK} />
      <path d="M108 222 L128 222 M154 222 L174 222" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M116 260 Q140 248 164 260" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
      {[[86, 230], [196, 236], [150, 170]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y + ((drip + i * 13) % 40)})`} d="M0 0 Q9 15 0 22 Q-9 15 0 0 Z" fill="#7CC6F2" stroke={INK} strokeWidth={4} />
      ))}
      {/* towel */}
      <rect x={20} y={380} width={360} height={20} rx={6} fill="#E86AA0" stroke={INK} strokeWidth={7} />
    </svg>
  );
};

/** Placeholder bottle labelled D3 + K2 (until the owner's footage arrives). */
export const D3K2Bottle: React.FC<{size?: number; tag?: string}> = ({size = 700, tag}) => {
  const {frame} = useT();
  const bob = Math.sin(frame * 0.12) * 4;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`translate(0 ${bob})`}>
        <rect x={140} y={40} width={120} height={50} rx={10} fill="white" stroke={INK} strokeWidth={8} />
        <rect x={110} y={86} width={180} height={280} rx={30} fill="white" stroke={INK} strokeWidth={9} />
        <rect x={110} y={150} width={180} height={150} fill={GREEN} stroke={INK} strokeWidth={7} />
        {T(200, 208, 50, 'D3', 'white')}
        {T(200, 268, 50, '+K2', 'white')}
      </g>
      {tag ? (
        <g transform="translate(320 110) rotate(10)">
          <circle r={56} fill={YELLOW} stroke={INK} strokeWidth={8} />
          {T(0, 14, tag.length > 3 ? 26 : 40, tag)}
        </g>
      ) : null}
    </svg>
  );
};

/** Calcium journey: D3 pulls Ca in from the gut, then K2 sends it to the bone. */
export const CalciumRoute: React.FC<{size?: number; p1?: number; p2?: number}> = ({size = 700, p1 = 1, p2 = 1}) => {
  const dots = [0, 1, 2, 3];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* gut */}
      <path d="M20 160 Q60 120 100 160 Q140 200 100 240 Q60 280 20 240" stroke="#F4A3A3" strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M20 160 Q60 120 100 160 Q140 200 100 240 Q60 280 20 240" stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />
      {/* bone */}
      <g transform="translate(320 200) rotate(-30)">
        <rect x={-14} y={-90} width={28} height={180} fill="#FFF8E7" stroke={INK} strokeWidth={8} />
        {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => (
          <circle key={i} cx={sx * 18} cy={sy * 92} r={22} fill="#FFF8E7" stroke={INK} strokeWidth={8} />
        ))}
        <rect x={-10} y={-80} width={20} height={160} fill="#FFF8E7" />
      </g>
      {/* calcium dots */}
      {dots.map((i) => {
        const sx = 70, sy = 200 + (i - 1.5) * 26;
        const mx = 190, my = 200 + (i - 1.5) * 18;
        const ex = 300 + i * 10, ey = 220 - i * 18;
        const x = p2 > 0 ? mx + (ex - mx) * p2 : sx + (mx - sx) * p1;
        const y = p2 > 0 ? my + (ey - my) * p2 : sy + (my - sy) * p1;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r={16} fill="white" stroke={INK} strokeWidth={5} />
            {T(0, 6, 14, 'Ca')}
          </g>
        );
      })}
      {/* D3 badge */}
      <g transform="translate(150 80)" opacity={0.4 + 0.6 * p1}>
        <circle r={40} fill={SUN} stroke={INK} strokeWidth={7} />
        {T(0, 12, 32, 'D3')}
      </g>
      {/* K2 badge + arrow */}
      <g opacity={p2}>
        <g transform="translate(250 330)">
          <circle r={40} fill={GREEN} stroke={INK} strokeWidth={7} />
          {T(0, 12, 32, 'K2', 'white')}
        </g>
        <path d="M200 260 Q250 240 286 214" stroke={GREEN} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M262 206 L290 210 L280 236" stroke={GREEN} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
};

/** D3 and K2 badges linked like a chain. */
export const D3K2Team: React.FC<{size?: number; link?: number}> = ({size = 700, link = 1}) => {
  const gap = 40 * (1 - link);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`translate(${-gap} 0)`}>
        <circle cx={104} cy={200} r={86} fill={SUN} stroke={INK} strokeWidth={10} />
        {T(104, 226, 70, 'D3')}
      </g>
      <g transform={`translate(${gap} 0)`}>
        <circle cx={296} cy={200} r={86} fill={GREEN} stroke={INK} strokeWidth={10} />
        {T(296, 226, 70, 'K2', 'white')}
      </g>
      <g transform="translate(200 200)" opacity={link}>
        <circle r={34} fill="white" stroke={INK} strokeWidth={8} />
        <path d="M-16 0 L16 0 M0 -16 L0 16" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** Husband and wife (hijab) on a café date, hearts, weekend calendar. */
export const DateNight: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const h = (i: number) => (frame * 1.5 + i * 25) % 80;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform="translate(330 50) rotate(8)">
        <rect x={-44} y={-34} width={88} height={74} rx={10} fill="white" stroke={INK} strokeWidth={7} />
        <rect x={-44} y={-34} width={88} height={22} rx={8} fill={RED} stroke={INK} strokeWidth={7} />
        {T(0, 26, 26, 'SAB')}
      </g>
      {/* table */}
      <rect x={90} y={300} width={220} height={18} rx={6} fill="#8B5A3C" stroke={INK} strokeWidth={8} />
      <path d="M200 318 L200 390 M160 390 L240 390" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      {/* cups */}
      <path d="M150 270 L178 270 L174 300 L154 300 Z" fill="white" stroke={INK} strokeWidth={6} />
      <path d="M222 270 L250 270 L246 300 L226 300 Z" fill="white" stroke={INK} strokeWidth={6} />
      {/* husband */}
      <path d="M20 400 Q26 300 90 290 Q150 296 150 340 L150 400 Z" fill="#1F1F28" stroke={INK} strokeWidth={8} />
      <circle cx={90} cy={226} r={52} fill={SKIN} stroke={INK} strokeWidth={8} />
      <path d="M40 220 Q44 168 92 166 Q140 168 142 214 Q116 194 92 194 Q66 194 40 220 Z" fill={INK} />
      <path d="M100 228 Q108 236 116 228" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M96 254 Q110 264 124 254" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* wife */}
      <path d="M250 400 L250 340 Q250 296 310 290 Q374 300 380 400 Z" fill={PINK} stroke={INK} strokeWidth={8} />
      <path d="M258 226 Q258 160 310 158 Q362 160 362 226 Q362 286 310 296 Q258 286 258 226 Z" fill={PINK} stroke={INK} strokeWidth={8} />
      <ellipse cx={308} cy={228} rx={36} ry={44} fill={SKIN} stroke={INK} strokeWidth={7} />
      <path d="M284 226 Q292 234 300 226" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M288 254 Q300 262 312 254" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* hearts */}
      {[0, 1, 2].map((i) => (
        <path key={i} transform={`translate(${170 + i * 30} ${220 - h(i)}) scale(${1 - h(i) / 120})`} d="M0 6 C-14 -8 -6 -20 0 -10 C6 -20 14 -8 0 6 Z" fill={RED} stroke={INK} strokeWidth={3} opacity={1 - h(i) / 90} />
      ))}
    </svg>
  );
};

/** Wife (hijab) proudly showing her phone with her husband's photo to two friends; thumbs-up and stars. */
export const WifeBrag: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const s = (i: number) => 0.6 + 0.4 * Math.abs(Math.sin(frame * 0.18 + i));
  const friend = (x: number, c: string) => (
    <g transform={`translate(${x} 0)`}>
      <path d="M-50 400 Q-46 320 0 312 Q46 320 50 400 Z" fill={c} stroke={INK} strokeWidth={7} />
      <path d="M-40 250 Q-40 196 0 194 Q40 196 40 250 Q40 300 0 308 Q-40 300 -40 250 Z" fill={c} stroke={INK} strokeWidth={7} />
      <ellipse cx={0} cy={252} rx={27} ry={33} fill={SKIN} stroke={INK} strokeWidth={6} />
      <circle cx={-9} cy={248} r={4} fill={INK} />
      <circle cx={9} cy={248} r={4} fill={INK} />
      <ellipse cx={0} cy={272} rx={7} ry={8} fill="#7A1F2B" />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {friend(300, '#7FB3E6')}
      {friend(370, '#9AD08A')}
      {/* wife */}
      <path d="M30 400 Q34 300 110 290 Q186 300 190 400 Z" fill={PINK} stroke={INK} strokeWidth={8} />
      <path d="M56 214 Q56 140 112 138 Q168 140 168 214 Q168 280 112 292 Q56 280 56 214 Z" fill={PINK} stroke={INK} strokeWidth={8} />
      <ellipse cx={112} cy={216} rx={40} ry={48} fill={SKIN} stroke={INK} strokeWidth={7} />
      <path d="M92 210 Q100 202 108 210 M118 210 Q126 202 134 210" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M94 238 Q114 256 134 238" stroke={INK} strokeWidth={6} fill="#7A1F2B" strokeLinecap="round" />
      {/* phone held up */}
      <g transform="translate(220 170) rotate(10)">
        <rect x={-34} y={-58} width={68} height={116} rx={12} fill="#1C1A2B" stroke={INK} strokeWidth={6} />
        <rect x={-26} y={-48} width={52} height={92} rx={6} fill="#BFE3FF" />
        <circle cx={0} cy={-12} r={16} fill={SKIN} stroke={INK} strokeWidth={4} />
        <path d="M-16 -18 Q-14 -32 0 -32 Q14 -32 16 -18 Z" fill={INK} />
        <path d="M-22 30 Q0 4 22 30 Z" fill="#1F1F28" stroke={INK} strokeWidth={4} />
      </g>
      <path d="M170 300 Q196 250 206 226" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d="M170 300 Q196 250 206 226" stroke={PINK} strokeWidth={12} strokeLinecap="round" />
      {/* stars */}
      {[[200, 70], [270, 110], [160, 90]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${s(i)})`} d="M0 -20 L6 -6 L20 -4 L9 6 L12 20 L0 12 L-12 20 L-9 6 L-20 -4 L-6 -6 Z" fill={YELLOW} stroke={INK} strokeWidth={4} />
      ))}
      {/* speech bubble */}
      <g transform="translate(330 120)">
        <path d="M-60 -40 L60 -40 Q70 -40 70 -30 L70 20 Q70 30 60 30 L-20 30 L-40 50 L-36 30 L-60 30 Q-70 30 -70 20 L-70 -30 Q-70 -40 -60 -40 Z" fill="white" stroke={INK} strokeWidth={6} />
        {T(0, 4, 28, 'WOW!', RED)}
      </g>
    </svg>
  );
};
