import React from 'react';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/* Oxyenergy Lutein v3 icons. Ink outline, flat colours. */

const RED = '#E5362F';
const BLUE = '#3D7BE0';
const PURPLE = '#5B3FA8';
const GREEN = '#5DBB46';
const ORANGE = '#F2902B';
const YELLOW = '#FFD84D';

/** Glasses whose lenses get thicker (more rings) as `thick` goes 0 -> 1, with a year counter. */
export const ThickGlasses: React.FC<{size?: number; thick?: number}> = ({size = 700, thick = 1}) => {
  const rings = 1 + Math.round(thick * 5);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {[110, 290].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={200} r={78} fill="#DDEFFF" stroke={INK} strokeWidth={14 + thick * 10} />
          {Array.from({length: rings}).map((_, i) => (
            <circle key={i} cx={cx} cy={200} r={64 - i * 10} fill="none" stroke="#9CC3EA" strokeWidth={4} />
          ))}
          <path d={`M${cx - 44} 160 Q${cx - 30} 146 ${cx - 14} 150`} stroke="white" strokeWidth={9} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <path d="M188 192 Q200 176 212 192" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M32 186 L-6 160" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d="M368 186 L406 160" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      {/* thickness arrows */}
      <g stroke={RED} strokeWidth={7} strokeLinecap="round" fill="none" opacity={thick}>
        <path d="M110 300 L110 340 M96 326 L110 340 L124 326" />
        <path d="M290 300 L290 340 M276 326 L290 340 L304 326" />
      </g>
    </svg>
  );
};

/** Man hunched at a laptop with a phone in hand, glowing screens, clock showing hours passing. */
export const ScreenTime: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const hand = (frame * 6) % 360;
  const glow = 0.5 + 0.3 * Math.sin(frame * 0.2);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* clock */}
      <g transform="translate(330 70)">
        <circle r={46} fill="white" stroke={INK} strokeWidth={8} />
        <path d="M0 0 L0 -30" stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${hand})`} />
        <path d="M0 0 L20 0" stroke={RED} strokeWidth={7} strokeLinecap="round" transform={`rotate(${hand / 12})`} />
        <circle r={5} fill={INK} />
      </g>
      {/* desk */}
      <rect x={10} y={330} width={380} height={20} rx={6} fill="#8B5A3C" stroke={INK} strokeWidth={8} />
      {/* laptop */}
      <path d="M170 220 L340 220 L330 330 L180 330 Z" fill="#3B4A6B" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <rect x={188} y={236} width={134} height={78} rx={6} fill={BLUE} opacity={glow + 0.3} />
      <path d="M150 330 L360 330" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      {/* screen glow onto face */}
      <path d="M190 236 L120 150 L120 260 Z" fill={BLUE} opacity={glow * 0.35} />
      {/* man */}
      <path d="M20 330 Q30 230 110 222 Q160 222 170 270 L170 330 Z" fill="#E5362F" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <circle cx={100} cy={160} r={58} fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M42 150 Q48 96 104 96 Q156 98 158 146 Q130 124 100 124 Q70 124 42 150 Z" fill={INK} />
      {/* tired eyes */}
      <path d="M108 160 L134 160" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M108 172 Q121 180 134 172" stroke="#8E6AA8" strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* phone in hand */}
      <rect x={140} y={250} width={40} height={66} rx={8} fill="#1C1A2B" stroke={INK} strokeWidth={6} />
      <rect x={146} y={258} width={28} height={48} rx={4} fill={BLUE} opacity={glow + 0.3} />
      <circle cx={140} cy={290} r={16} fill={SKIN} stroke={INK} strokeWidth={6} />
    </svg>
  );
};

/** Eye chart whose small rows get blurrier. */
export const BlurChart: React.FC<{size?: number; blur?: number}> = ({size = 600, blur = 1}) => {
  const rows = [
    {t: 'E', s: 96, y: 120},
    {t: 'F P', s: 60, y: 200},
    {t: 'T O Z', s: 44, y: 262},
    {t: 'L P E D', s: 32, y: 312},
    {t: 'P E C F D', s: 24, y: 352},
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <defs>
        {rows.map((_, i) => (
          <filter key={i} id={`bc${i}`} x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation={Math.max(0, i - 1) * 2.4 * blur} />
          </filter>
        ))}
      </defs>
      <rect x={60} y={20} width={280} height={360} rx={18} fill="white" stroke={INK} strokeWidth={10} />
      {rows.map((r, i) => (
        <text key={i} x={200} y={r.y} textAnchor="middle" fontSize={r.s} fontWeight={900} fill={INK} filter={`url(#bc${i})`} fontFamily="Arial Black, sans-serif">
          {r.t}
        </text>
      ))}
    </svg>
  );
};

/** Eye cross-section with the macula highlighted and a light ray landing on it. */
export const MaculaEye: React.FC<{size?: number; glow?: number}> = ({size = 700, glow = 1}) => {
  const {frame} = useT();
  const pulse = 0.6 + 0.4 * Math.sin(frame * 0.2);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* eyeball */}
      <circle cx={210} cy={200} r={150} fill="white" stroke={INK} strokeWidth={10} />
      {/* retina layer */}
      <path d="M210 50 A150 150 0 0 1 210 350" fill="none" stroke="#F4A3A3" strokeWidth={16} />
      {/* lens + cornea */}
      <path d="M60 140 Q30 200 60 260" fill="none" stroke={INK} strokeWidth={8} />
      <ellipse cx={92} cy={200} rx={22} ry={52} fill="#BFE3FF" stroke={INK} strokeWidth={7} />
      {/* iris */}
      <path d="M72 120 L72 160 M72 240 L72 280" stroke={BLUE} strokeWidth={12} strokeLinecap="round" />
      {/* light ray */}
      <path d="M-20 200 L92 200 L346 200" stroke={YELLOW} strokeWidth={10} strokeDasharray="20 12" strokeDashoffset={-frame * 3} />
      {/* macula */}
      <circle cx={352} cy={200} r={26 + pulse * 6 * glow} fill={YELLOW} opacity={0.5 * glow} />
      <circle cx={352} cy={200} r={20} fill={ORANGE} stroke={INK} strokeWidth={6} />
      {/* optic nerve */}
      <path d="M340 260 Q380 290 400 340" stroke="#F2C49B" strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M340 260 Q380 290 400 340" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* pointer */}
      <path d="M352 170 L352 110" stroke={RED} strokeWidth={7} strokeLinecap="round" opacity={glow} />
      <path d="M340 122 L352 108 L364 122" stroke={RED} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={glow} />
    </svg>
  );
};

/** Phone shooting blue light rays at an eye, blocked by a golden lutein shield. */
export const BlueLightShield: React.FC<{size?: number; shield?: number}> = ({size = 700, shield = 1}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* phone */}
      <rect x={10} y={110} width={90} height={170} rx={16} fill="#1C1A2B" stroke={INK} strokeWidth={8} />
      <rect x={22} y={126} width={66} height={132} rx={8} fill={BLUE} />
      {/* rays */}
      {[150, 195, 240].map((y, i) => {
        const off = (frame * 6 + i * 20) % 60;
        return (
          <path key={i} d={`M100 ${y} L${shield > 0.5 ? 220 : 300} ${200 + (y - 195) * 0.4}`} stroke={BLUE} strokeWidth={10} strokeDasharray="22 14" strokeDashoffset={-off} strokeLinecap="round" />
        );
      })}
      {/* shield */}
      <g transform={`translate(240 200) scale(${shield})`} opacity={shield}>
        <path d="M0 -90 L56 -66 Q60 30 0 90 Q-60 30 -56 -66 Z" fill={YELLOW} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M0 -60 L34 -44 Q36 16 0 58 Q-36 16 -34 -44 Z" fill={ORANGE} opacity={0.6} />
        <text x={0} y={14} textAnchor="middle" fontSize={34} fontWeight={900} fill={INK} fontFamily="Arial Black, sans-serif">L</text>
      </g>
      {/* eye */}
      <g transform="translate(345 200)">
        <path d="M-50 0 Q0 -50 50 0 Q0 50 -50 0 Z" fill="white" stroke={INK} strokeWidth={8} />
        <circle r={20} fill={BLUE} stroke={INK} strokeWidth={5} />
        <circle r={9} fill={INK} />
        <circle cx={6} cy={-6} r={4} fill="white" />
      </g>
      {/* sparkles where rays hit */}
      {shield > 0.5 &&
        [[200, 160], [205, 205], [200, 245]].map(([x, y], i) => (
          <path key={i} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * Math.abs(Math.sin(frame * 0.3 + i))})`} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" fill="white" stroke={INK} strokeWidth={3} />
        ))}
    </svg>
  );
};

/** Body outline with a crossed-out factory gear (can't make lutein) and arrow from a plate of greens/corn/egg. */
export const LuteinFromFood: React.FC<{size?: number; food?: number}> = ({size = 700, food = 1}) => {
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* body */}
      <circle cx={110} cy={90} r={46} fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M40 360 Q40 160 110 150 Q180 160 180 360 Z" fill="#9CC3EA" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {/* gear with X */}
      <g transform="translate(110 250)">
        <circle r={34} fill="#C9CDD6" stroke={INK} strokeWidth={7} />
        {Array.from({length: 8}).map((_, i) => (
          <rect key={i} x={-7} y={-46} width={14} height={16} fill="#C9CDD6" stroke={INK} strokeWidth={5} transform={`rotate(${i * 45})`} />
        ))}
        <circle r={12} fill="white" stroke={INK} strokeWidth={5} />
        <path d="M-40 -40 L40 40 M40 -40 L-40 40" stroke={RED} strokeWidth={10} strokeLinecap="round" />
      </g>
      {/* plate of food */}
      <g opacity={food} transform={`translate(0 ${(1 - food) * 30})`}>
        <ellipse cx={310} cy={300} rx={84} ry={34} fill="white" stroke={INK} strokeWidth={8} />
        <path d="M250 290 Q262 240 286 284 Q296 230 318 282 Q336 236 352 288 Z" fill={GREEN} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <ellipse cx={360} cy={292} rx={14} ry={26} fill={YELLOW} stroke={INK} strokeWidth={5} transform="rotate(40 360 292)" />
        <ellipse cx={262} cy={300} rx={20} ry={14} fill="white" stroke={INK} strokeWidth={5} />
        <circle cx={262} cy={300} r={8} fill={ORANGE} />
        {/* arrow to body */}
        <path d="M240 240 Q210 200 196 214" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d="M190 196 L194 218 L214 212" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
};

/** A huge bowl of greens and blueberries, with a sweating man staring at it. */
export const VegBowl: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const bob = Math.sin(frame * 0.15) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* greens heap */}
      <g transform={`translate(0 ${bob})`}>
        {[[110, 170], [160, 140], [210, 130], [260, 145], [300, 175], [140, 200], [240, 190]].map(([x, y], i) => (
          <path key={i} transform={`translate(${x} ${y}) rotate(${i * 40})`} d="M0 0 Q30 -30 60 0 Q30 30 0 0 Z" fill={i % 2 ? GREEN : '#3E8E34'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        ))}
        {[[150, 170], [190, 160], [230, 170], [270, 180], [205, 195], [170, 195], [250, 205], [120, 190], [300, 200]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={15} fill={PURPLE} stroke={INK} strokeWidth={5} />
            <circle cx={x - 4} cy={y - 5} r={3} fill="white" opacity={0.7} />
          </g>
        ))}
      </g>
      {/* bowl */}
      <path d="M60 210 L340 210 Q330 330 200 340 Q70 330 60 210 Z" fill="#F5F0E6" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M80 230 Q200 250 320 230" stroke="#D9CBB0" strokeWidth={6} fill="none" />
      <rect x={160} y={336} width={80} height={20} rx={6} fill="#F5F0E6" stroke={INK} strokeWidth={8} />
      {/* "every day" calendar tag */}
      <g transform="translate(330 60) rotate(10)">
        <rect x={-42} y={-38} width={84} height={76} rx={10} fill="white" stroke={INK} strokeWidth={7} />
        <rect x={-42} y={-38} width={84} height={22} rx={8} fill={RED} stroke={INK} strokeWidth={7} />
        <text x={0} y={28} textAnchor="middle" fontSize={34} fontWeight={900} fill={INK} fontFamily="Arial Black, sans-serif">365</text>
      </g>
      {/* question marks */}
      <text x={40} y={110} fontSize={70} fontWeight={900} fill={RED} stroke={INK} strokeWidth={3} fontFamily="Arial Black, sans-serif" transform={`rotate(${-12 + bob} 60 90)`}>?</text>
    </svg>
  );
};

/** Marigold flower (natural lutein source) with a "5mg" tag. */
export const Marigold: React.FC<{size?: number}> = ({size = 360}) => {
  const {frame} = useT();
  const spin = Math.sin(frame * 0.05) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M200 230 Q196 320 200 390" stroke="#3E8E34" strokeWidth={12} strokeLinecap="round" />
      <path d="M200 320 Q150 290 130 320 Q160 340 200 330 Z" fill={GREEN} stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${spin} 200 170)`}>
        {Array.from({length: 14}).map((_, i) => (
          <ellipse key={i} cx={200} cy={90} rx={26} ry={52} fill={i % 2 ? ORANGE : YELLOW} stroke={INK} strokeWidth={6} transform={`rotate(${i * (360 / 14)} 200 170)`} />
        ))}
        <circle cx={200} cy={170} r={44} fill="#C0601A" stroke={INK} strokeWidth={8} />
      </g>
      <g transform="translate(300 300) rotate(-8)">
        <rect x={-62} y={-30} width={124} height={60} rx={14} fill="white" stroke={INK} strokeWidth={7} />
        <text x={0} y={14} textAnchor="middle" fontSize={36} fontWeight={900} fill={INK} fontFamily="Arial Black, sans-serif">5mg</text>
      </g>
    </svg>
  );
};

/** Cluster of blueberries with a leaf. */
export const Blueberries: React.FC<{size?: number}> = ({size = 360}) => (
  <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
    <path d="M230 90 Q300 40 340 90 Q290 130 230 90 Z" fill={GREEN} stroke={INK} strokeWidth={7} />
    {[[150, 200, 70], [260, 190, 64], [200, 290, 74], [100, 300, 52], [300, 290, 50]].map(([x, y, r], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={r} fill={i % 2 ? '#3F3A8C' : PURPLE} stroke={INK} strokeWidth={8} />
        <path d={`M${x - 12} ${y - r + 12} l12 10 l12 -10`} stroke={INK} strokeWidth={5} fill="none" strokeLinejoin="round" />
        <circle cx={x - r * 0.4} cy={y - r * 0.2} r={r * 0.16} fill="white" opacity={0.6} />
      </g>
    ))}
  </svg>
);

/** Goji berries: small red elongated berries. */
export const Goji: React.FC<{size?: number}> = ({size = 360}) => (
  <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
    <path d="M60 330 Q200 380 340 330 L330 360 Q200 400 70 360 Z" fill="#F5F0E6" stroke={INK} strokeWidth={8} />
    {[[120, 260, -30], [190, 230, 10], [260, 250, 40], [150, 310, 20], [230, 300, -20], [300, 300, 60], [200, 160, -10], [130, 190, 50], [270, 180, -40]].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
        <ellipse rx={22} ry={44} fill={RED} stroke={INK} strokeWidth={6} />
        <path d="M-6 -40 L0 -54 L6 -40" stroke="#3E8E34" strokeWidth={6} fill="none" strokeLinecap="round" />
        <ellipse cx={-7} cy={-12} rx={5} ry={12} fill="white" opacity={0.6} />
      </g>
    ))}
  </svg>
);

/** Orange slice with a big vitamin C badge. */
export const VitaminC: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const rot = Math.sin(frame * 0.08) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`rotate(${rot} 170 210)`}>
        <circle cx={170} cy={210} r={140} fill={ORANGE} stroke={INK} strokeWidth={10} />
        <circle cx={170} cy={210} r={112} fill="#FFC46B" stroke={INK} strokeWidth={5} />
        {Array.from({length: 10}).map((_, i) => (
          <path key={i} d="M170 210 L170 104" stroke="white" strokeWidth={8} transform={`rotate(${i * 36} 170 210)`} />
        ))}
        <circle cx={170} cy={210} r={14} fill="white" stroke={INK} strokeWidth={4} />
      </g>
      <g transform="translate(310 110)">
        <circle r={70} fill={YELLOW} stroke={INK} strokeWidth={9} />
        <text x={0} y={30} textAnchor="middle" fontSize={92} fontWeight={900} fill={INK} fontFamily="Arial Black, sans-serif">C</text>
      </g>
    </svg>
  );
};

/** Healthy bright eye with sparkles and a check badge. */
export const HappyEye: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const s = (i: number) => 0.5 + 0.5 * Math.abs(Math.sin(frame * 0.15 + i));
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M30 200 Q200 40 370 200 Q200 360 30 200 Z" fill="white" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
      <circle cx={200} cy={200} r={78} fill={BLUE} stroke={INK} strokeWidth={8} />
      <circle cx={200} cy={200} r={36} fill={INK} />
      <circle cx={226} cy={174} r={16} fill="white" />
      {[80, 120, 160, 200, 240, 280, 320].map((x, i) => (
        <path key={i} d={`M${x} ${118 - Math.sin((i / 6) * Math.PI) * 44} l${(x - 200) * 0.1} -28`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      ))}
      {[[50, 90], [350, 90], [60, 330], [345, 320]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${s(i)})`} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" fill={YELLOW} stroke={INK} strokeWidth={4} />
      ))}
      <g transform="translate(320 300)">
        <circle r={40} fill={GREEN} stroke={INK} strokeWidth={8} />
        <path d="M-18 0 L-4 14 L20 -14" stroke="white" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
};

/** Promo: four purple bottles plus a free vitamin C gift. */
export const PromoBottles: React.FC<{size?: number; gift?: number}> = ({size = 700, gift = 1}) => {
  const {frame} = useT();
  const bottle = (x: number, k: number) => (
    <g key={k} transform={`translate(${x} 0)`}>
      <rect x={-26} y={150} width={52} height={22} rx={5} fill="white" stroke={INK} strokeWidth={6} />
      <rect x={-34} y={170} width={68} height={130} rx={12} fill="white" stroke={INK} strokeWidth={7} />
      <rect x={-34} y={220} width={68} height={60} fill={PURPLE} stroke={INK} strokeWidth={5} />
      <text x={0} y={258} textAnchor="middle" fontSize={22} fontWeight={900} fill="white" fontFamily="Arial Black, sans-serif">L</text>
    </g>
  );
  const bounce = Math.abs(Math.sin(frame * 0.15)) * 10 * gift;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {[40, 110, 180, 250].map((x, i) => bottle(x, i))}
      <text x={145} y={120} textAnchor="middle" fontSize={56} fontWeight={900} fill={INK} fontFamily="Arial Black, sans-serif">x4</text>
      <text x={312} y={250} textAnchor="middle" fontSize={50} fontWeight={900} fill={INK} fontFamily="Arial Black, sans-serif" opacity={gift}>+</text>
      <g transform={`translate(350 ${250 - bounce}) scale(${gift})`} opacity={gift}>
        <rect x={-36} y={-20} width={72} height={60} rx={8} fill={RED} stroke={INK} strokeWidth={6} />
        <rect x={-42} y={-36} width={84} height={20} rx={6} fill={RED} stroke={INK} strokeWidth={6} />
        <path d="M0 -36 L0 40" stroke={YELLOW} strokeWidth={10} />
        <path d="M0 -36 Q-26 -66 -30 -40 Q-20 -32 0 -36 Q20 -32 30 -40 Q26 -66 0 -36" fill={YELLOW} stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={10} r={20} fill={ORANGE} stroke={INK} strokeWidth={5} />
        <text x={0} y={19} textAnchor="middle" fontSize={24} fontWeight={900} fill={INK} fontFamily="Arial Black, sans-serif">C</text>
      </g>
      <g transform="translate(330 340) rotate(-6)" opacity={gift}>
        <rect x={-50} y={-22} width={100} height={44} rx={12} fill={YELLOW} stroke={INK} strokeWidth={6} />
        <text x={0} y={12} textAnchor="middle" fontSize={28} fontWeight={900} fill={INK} fontFamily="Arial Black, sans-serif">FREE</text>
      </g>
    </svg>
  );
};
