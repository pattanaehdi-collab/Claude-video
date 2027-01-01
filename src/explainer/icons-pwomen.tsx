import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/* Pentavite Women's Multi video (voice Nurin, female presenter). */

const RED = '#E5362F';
const PINK = '#F07EB0';
const MAUVE = '#9C6B86';
const MAUVE_D = '#7E5169';
const SKIN_D = '#D9A47A';
const T = (x: number, y: number, s: number, t: string, fill = INK) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={s} fill={fill}>
    {t}
  </text>
);
const Arrow: React.FC<{x: number; y1: number; y2: number; a?: number}> = ({x, y1, y2, a = 1}) => (
  <g opacity={a} transform={`translate(0 ${(1 - a) * -30})`}>
    <path d={`M${x} ${y1} Q${x + 24} ${(y1 + y2) / 2} ${x} ${y2}`} stroke={RED} strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d={`M${x - 22} ${y2 - 26} L${x} ${y2 + 4} L${x + 24} ${y2 - 24}`} stroke={RED} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** Head in a tudung. mood changes eyes and mouth. */
export const TudungHead: React.FC<{x: number; y: number; s?: number; mood?: 'tired' | 'pain' | 'happy' | 'sad' | 'angry'; color?: string; skin?: string}> = ({
  x,
  y,
  s = 1,
  mood = 'sad',
  color = MAUVE,
  skin = SKIN,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 10 Q-80 90 -50 120 Q0 146 50 120 Q80 90 70 10 Q64 -80 0 -84 Q-64 -80 -70 10 Z" fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-48 0 Q-48 -56 0 -58 Q48 -56 48 0 Q46 58 0 72 Q-46 58 -48 0 Z" fill={skin} stroke={INK} strokeWidth={6} />
    {mood === 'happy' ? (
      <path d="M-30 -4 Q-20 -14 -10 -4 M10 -4 Q20 -14 30 -4" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
    ) : mood === 'tired' ? (
      <g>
        <path d="M-32 -2 L-10 -2 M10 -2 L32 -2" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d="M-30 8 Q-20 14 -10 8 M10 8 Q20 14 30 8" stroke="#8C6BA8" strokeWidth={4} fill="none" opacity={0.7} />
      </g>
    ) : (
      <g fill={INK}>
        <ellipse cx={-20} cy={-2} rx={6} ry={8} />
        <ellipse cx={20} cy={-2} rx={6} ry={8} />
      </g>
    )}
    {mood === 'angry' ? <path d="M-34 -24 L-8 -12 M34 -24 L8 -12" stroke={INK} strokeWidth={6} strokeLinecap="round" /> : null}
    {mood === 'pain' || mood === 'sad' ? <path d="M-32 -20 L-10 -14 M32 -20 L10 -14" stroke={INK} strokeWidth={5} strokeLinecap="round" /> : null}
    {mood === 'happy' ? (
      <g>
        <path d="M-18 28 Q0 46 18 28 Z" fill="#8E2E3E" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <ellipse cx={-32} cy={18} rx={10} ry={6} fill={PINK} opacity={0.6} />
        <ellipse cx={32} cy={18} rx={10} ry={6} fill={PINK} opacity={0.6} />
      </g>
    ) : (
      <path d={mood === 'tired' ? 'M-12 34 Q0 30 12 34' : 'M-16 38 Q0 26 16 38'} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
    )}
  </g>
);

/** Side view of hips in trousers, bottom drooping, dashed old outline and red arrow. */
export const BumperDrop: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const a = Math.min(1, frame / 14);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={175} fill="#FDE3EE" />
      <path d="M160 40 L270 40 Q284 150 274 240 L266 390 L182 390 Q176 320 166 296 Q98 292 100 226 Q104 166 160 126 Z" fill={MAUVE} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M160 40 L270 40 L270 64 L160 64 Z" fill={MAUVE_D} stroke={INK} strokeWidth={6} />
      <path d="M118 270 Q140 290 168 292" stroke={MAUVE_D} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M160 120 Q108 150 114 196 Q120 226 160 232" stroke="#7A2E4A" strokeWidth={6} strokeDasharray="14 10" fill="none" opacity={a} />
      <Arrow x={58} y1={150} y2={290} a={a} />
    </svg>
  );
};

/** Clothed side view of a torso, bust sagging low, dashed old outline and red arrow. */
export const BustDrop: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const a = Math.min(1, frame / 14);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={175} fill="#FDE3EE" />
      <path d="M168 20 L216 20 L220 62 Q248 74 252 104 Q258 170 284 228 Q296 270 258 280 Q246 300 252 390 L146 390 Q134 250 146 118 Q148 76 168 64 Z" fill={MAUVE} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M192 92 Q170 200 186 330" stroke={INK} strokeWidth={40} fill="none" strokeLinecap="round" />
      <path d="M192 92 Q170 200 186 330" stroke={MAUVE_D} strokeWidth={28} fill="none" strokeLinecap="round" />
      <path d="M252 106 Q296 136 286 172 Q278 192 252 194" stroke="#7A2E4A" strokeWidth={6} strokeDasharray="14 10" fill="none" opacity={a} />
      <Arrow x={338} y1={140} y2={290} a={a} />
    </svg>
  );
};

/** Popia roll = wrinkly skin patch. */
export const PopiaSkin: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const w = Math.sin(frame / 8) * 2;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`rotate(${-24 + w} 110 210)`}>
        <rect x={40} y={170} width={150} height={80} rx={40} fill="#F2C46B" stroke={INK} strokeWidth={8} />
        {[70, 100, 130, 160].map((x) => (
          <path key={x} d={`M${x} 176 Q${x + 8} 210 ${x} 244`} stroke="#C9962E" strokeWidth={5} fill="none" />
        ))}
        <ellipse cx={190} cy={210} rx={16} ry={38} fill="#E9A84A" stroke={INK} strokeWidth={6} />
      </g>
      {T(110, 320, 34, 'POPIA')}
      {T(212, 222, 60, '=', RED)}
      <circle cx={308} cy={200} r={82} fill={SKIN} stroke={INK} strokeWidth={8} />
      <g stroke={SKIN_D} strokeWidth={5} fill="none" strokeLinecap="round">
        <path d="M250 170 Q270 160 290 172 Q310 184 336 170" />
        <path d="M248 200 Q276 190 300 204 Q326 216 360 200" />
        <path d="M254 232 Q280 222 304 236 Q330 246 356 232" />
        <path d="M290 172 L282 150 M320 214 L332 196 M296 236 L290 258" />
      </g>
      {T(308, 320, 34, 'KULIT')}
    </svg>
  );
};

/** Female symbol shaking with lightning around: hormones all over the place. */
export const HormoneStorm: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const r = Math.sin(frame * 0.9) * 8;
  const bolt = (x: number, y: number, rot: number, k: number) => (
    <path
      key={k}
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.9 + 0.2 * Math.abs(Math.sin(frame * 0.5 + k))})`}
      d="M0 -40 L-16 4 L0 4 L-10 40 L18 -8 L2 -8 L12 -40 Z"
      fill="#FFD23F"
      stroke={INK}
      strokeWidth={5}
      strokeLinejoin="round"
    />
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={190} r={170} fill="#FDE3EE" />
      <g transform={`rotate(${r} 200 180)`}>
        <circle cx={200} cy={150} r={78} fill="none" stroke={INK} strokeWidth={44} />
        <circle cx={200} cy={150} r={78} fill="none" stroke={PINK} strokeWidth={30} />
        <path d="M200 228 L200 340 M150 290 L250 290" stroke={INK} strokeWidth={44} strokeLinecap="round" />
        <path d="M200 228 L200 340 M150 290 L250 290" stroke={PINK} strokeWidth={30} strokeLinecap="round" />
      </g>
      {bolt(60, 90, -20, 0)}
      {bolt(340, 100, 20, 1)}
      {bolt(50, 290, 15, 2)}
      {bolt(350, 280, -15, 3)}
      <g stroke={RED} strokeWidth={8} fill="none" strokeLinecap="round">
        <path d="M100 190 Q80 160 100 140" />
        <path d="M300 190 Q320 160 300 140" />
      </g>
    </svg>
  );
};

/** Morning sun and evening sun, tired woman in the middle with a low battery. */
export const TiredDay: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const droop = Math.sin(frame / 16) * 4;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={70} cy={70} r={36} fill="#FFD23F" stroke={INK} strokeWidth={6} />
      {T(70, 140, 24, 'PAGI')}
      <path d="M296 90 A40 40 0 0 1 376 90 Z" fill="#FF8A3D" stroke={INK} strokeWidth={6} />
      <path d="M284 90 L388 90" stroke={INK} strokeWidth={6} />
      {T(336, 140, 24, 'PETANG')}
      <g transform={`rotate(${8 + droop} 200 260)`}>
        <path d="M110 400 Q120 300 200 290 Q280 300 290 400 Z" fill={MAUVE} stroke={INK} strokeWidth={7} />
        <TudungHead x={200} y={220} s={1.15} mood="tired" />
      </g>
      {T(300, 210, 30, 'Z', '#8C6BA8')}
      {T(326, 180, 24, 'z', '#8C6BA8')}
      <g transform="translate(40 250)">
        <rect x={0} y={0} width={70} height={110} rx={10} fill="white" stroke={INK} strokeWidth={6} />
        <rect x={22} y={-12} width={26} height={12} rx={3} fill={INK} />
        <rect x={8} y={84} width={54} height={18} rx={4} fill={RED} opacity={0.6 + 0.4 * Math.abs(Math.sin(frame / 6))} />
      </g>
    </svg>
  );
};

/** Young woman hunched over a walking stick, back aching: feels like an old lady. */
export const NenekFeel: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const sh = Math.sin(frame * 0.6) * 2;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={175} fill="#EFE7F5" />
      <g transform={`translate(${sh} 0)`}>
        <path d="M150 390 L160 300 Q120 250 150 190 Q190 150 250 170 Q270 200 252 240 L246 390 Z" fill={MAUVE} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d="M250 200 Q290 240 300 290" stroke={INK} strokeWidth={30} strokeLinecap="round" fill="none" />
        <path d="M250 200 Q290 240 300 290" stroke={MAUVE_D} strokeWidth={18} strokeLinecap="round" fill="none" />
        <circle cx={302} cy={294} r={14} fill={SKIN} stroke={INK} strokeWidth={5} />
        <path d="M304 270 L310 395" stroke="#8B5A2B" strokeWidth={10} strokeLinecap="round" />
        <path d="M296 272 Q304 256 318 266" stroke="#8B5A2B" strokeWidth={10} fill="none" strokeLinecap="round" />
        <TudungHead x={268} y={142} s={0.85} mood="pain" />
      </g>
      <g stroke={RED} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M110 200 L126 214 L110 228 L126 242" />
        <path d="M90 220 L104 232" />
      </g>
      <g transform="translate(70 90) rotate(-8)">
        <rect x={-52} y={-26} width={104} height={50} rx={12} fill="#FFD23F" stroke={INK} strokeWidth={6} />
        {T(0, 12, 30, 'MUDA')}
      </g>
    </svg>
  );
};

const Capsule: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = -30}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-90 -40 L0 -40 L0 40 L-90 40 A40 40 0 0 1 -90 -40 Z" fill="#FFD23F" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M0 -40 L90 -40 A40 40 0 0 1 90 40 L0 40 Z" fill="#FF8A3D" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-100 -20 Q-80 -30 -50 -28" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

/** A vitamin pill with "everything goes up" arrows; x 0..1 stamps a big red cross (SILAP). */
export const PillMagic: React.FC<{size?: number; x?: number}> = ({size = 720, x = 0}) => {
  const {frame} = useT();
  const up = (frame * 2) % 60;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={170} fill="#FFF3D6" />
      <Capsule x={200} y={220} />
      {[80, 200, 320].map((ax, i) => (
        <g key={ax} transform={`translate(${ax} ${110 - ((up + i * 20) % 60)})`} opacity={1 - x * 0.6}>
          <path d="M0 30 L0 -20 M-18 -2 L0 -22 L18 -2" stroke="#2E9E5B" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      {x > 0 ? (
        <g transform={`translate(200 200) scale(${0.6 + 0.4 * x})`} opacity={x}>
          <path d="M-130 -130 L130 130 M130 -130 L-130 130" stroke={INK} strokeWidth={56} strokeLinecap="round" />
          <path d="M-130 -130 L130 130 M130 -130 L-130 130" stroke={RED} strokeWidth={38} strokeLinecap="round" />
        </g>
      ) : null}
    </svg>
  );
};

/** Pill straining under a heavy kettlebell, with a red no-sign: vitamins can't lift that. */
export const PillNoLift: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const shake = Math.sin(frame * 1.2) * 3;
  const a = Math.min(1, Math.max(0, (frame - 15) / 10));
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`translate(${shake} 0)`}>
        <path d="M120 140 Q200 60 280 140" stroke={INK} strokeWidth={16} fill="none" />
        <path d="M110 140 L290 140 L320 250 Q200 280 80 250 Z" fill="#3B3B46" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {T(200, 222, 40, '100KG', 'white')}
        <path d="M150 260 L130 300 M250 260 L270 300" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <Capsule x={200} y={320} s={0.7} rot={0} />
        <circle cx={150} cy={286} r={6} fill="#5BB8F0" />
        <circle cx={260} cy={290} r={6} fill="#5BB8F0" />
      </g>
      <g opacity={a}>
        <circle cx={200} cy={220} r={170} fill="none" stroke={INK} strokeWidth={34} />
        <circle cx={200} cy={220} r={170} fill="none" stroke={RED} strokeWidth={22} />
        <path d="M80 100 L320 340" stroke={INK} strokeWidth={34} strokeLinecap="round" />
        <path d="M80 100 L320 340" stroke={RED} strokeWidth={22} strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** Four nutrient tiles (Fe, B6, B12, Folik), each half empty; n of them shown so far. */
export const NutrientTiles: React.FC<{size?: number; n?: number; full?: boolean; pop?: number[]}> = ({size = 720, n = 4, full = false, pop}) => {
  const {frame} = useT();
  const tiles = [
    {t: 'Fe', c: '#E5362F', sub: 'ZAT BESI'},
    {t: 'B6', c: '#FF8A3D', sub: 'VITAMIN'},
    {t: 'B12', c: PINK, sub: 'VITAMIN'},
    {t: 'B9', c: '#2E9E5B', sub: 'FOLIK'},
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {tiles.map((tl, i) => {
        const x = i % 2 ? 300 : 100;
        const y = i < 2 ? 110 : 290;
        const on = i < n;
        const lvl = full ? 0.92 : 0.28 + 0.05 * Math.sin(frame / 8 + i);
        return (
          <g key={tl.t} transform={`translate(${x} ${y}) scale(${pop ? pop[i] : on ? 1 : 0.9})`} opacity={pop ? (pop[i] > 0.01 ? 1 : 0) : on ? 1 : 0.25}>
            <rect x={-80} y={-80} width={160} height={160} rx={22} fill="white" stroke={INK} strokeWidth={8} />
            <clipPath id={`nt${i}`}>
              <rect x={-76} y={-76} width={152} height={152} rx={18} />
            </clipPath>
            <rect x={-80} y={80 - 160 * lvl} width={160} height={160} fill={tl.c} opacity={0.35} clipPath={`url(#nt${i})`} />
            {T(0, 10, tl.t.length > 2 ? 56 : 66, tl.t, tl.c)}
            {T(0, 56, 20, tl.sub)}
            {on && !full ? <path d="M60 -60 L60 -30 M48 -42 L60 -28 L72 -42" stroke={RED} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
          </g>
        );
      })}
    </svg>
  );
};

/** Red blood cells flowing out of an iron tile. */
export const BloodCells: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const cell = (k: number) => {
    const t = ((frame * 2.4 + k * 55) % 330) / 330;
    const x = 130 + t * 250;
    const y = 200 + Math.sin(t * 6 + k) * 70;
    return (
      <g key={k} transform={`translate(${x} ${y}) rotate(${k * 40 + frame * 2})`} opacity={Math.min(1, t * 5)}>
        <ellipse rx={36} ry={26} fill="#D9302A" stroke={INK} strokeWidth={6} />
        <ellipse rx={16} ry={10} fill="#A51E1A" />
      </g>
    );
  };
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={210} cy={200} r={175} fill="#FDE3E3" />
      {[0, 1, 2, 3, 4, 5].map(cell)}
      <g transform="translate(70 200)">
        <rect x={-60} y={-60} width={120} height={120} rx={18} fill="white" stroke={INK} strokeWidth={8} />
        {T(0, 20, 60, 'Fe', RED)}
      </g>
      {T(250, 370, 28, 'SEL DARAH MERAH')}
    </svg>
  );
};

/** Calendar page with a blood drop; iron tiles drip away. */
export const PeriodIron: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const fall = (frame * 2.2) % 120;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <rect x={50} y={60} width={220} height={240} rx={18} fill="white" stroke={INK} strokeWidth={8} />
      <rect x={50} y={60} width={220} height={60} rx={18} fill={PINK} stroke={INK} strokeWidth={8} />
      {T(160, 104, 30, 'BULAN', 'white')}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
        <rect key={i} x={74 + (i % 4) * 46} y={138 + Math.floor(i / 4) * 50} width={34} height={34} rx={6} fill="#F2EEF4" stroke={INK} strokeWidth={3} />
      ))}
      <path d="M171 186 Q156 210 171 222 Q186 210 171 186 Z" transform="translate(-10 -4) scale(1.3) translate(-40 -50)" fill={RED} stroke={INK} strokeWidth={3} />
      <g transform={`translate(330 ${150 + fall})`} opacity={1 - fall / 120}>
        <rect x={-40} y={-40} width={80} height={80} rx={14} fill="white" stroke={INK} strokeWidth={6} />
        {T(0, 14, 40, 'Fe', RED)}
      </g>
      <path d="M330 90 L330 130 M314 116 L330 134 L346 116" stroke={RED} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/** Broccoli, beetroot and blueberries around a "14 nutrien" badge. */
export const VeggieNine: React.FC<{size?: number; pop?: number[]}> = ({size = 720, pop}) => {
  const {frame} = useT();
  const b = (k: number) => (pop ? pop[k] : 1) * (1 + Math.sin(frame / 7 + k) * 0.04);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={175} fill="#E8F5E1" />
      <g transform={`translate(100 150) scale(${b(0)})`}>
        <path d="M-10 20 L-14 90 L14 90 L10 20 Z" fill="#8BC34A" stroke={INK} strokeWidth={6} />
        {[[-34, 0], [0, -24], [34, 0], [-18, 18], [18, 18]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={30} fill="#3C9A3C" stroke={INK} strokeWidth={6} />
        ))}
      </g>
      <g transform={`translate(300 160) scale(${b(1)})`}>
        <path d="M-6 -46 Q-30 -90 -20 -100 M6 -46 Q30 -90 20 -100" stroke="#3C9A3C" strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M0 -50 Q52 -46 50 10 Q44 60 0 80 Q-44 60 -50 10 Q-52 -46 0 -50 Z" fill="#8E1F4F" stroke={INK} strokeWidth={6} />
      </g>
      <g transform={`translate(200 300) scale(${b(2)})`}>
        {[[-44, 0], [0, -14], [44, 0], [-22, 30], [22, 30]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={24} fill="#3F51B5" stroke={INK} strokeWidth={5} />
            <path d={`M${x - 6} ${y - 14} L${x} ${y - 8} L${x + 6} ${y - 14}`} stroke={INK} strokeWidth={3} fill="none" />
          </g>
        ))}
      </g>
      <g transform="translate(200 150) rotate(-6)">
        <circle r={56} fill="#FFD23F" stroke={INK} strokeWidth={7} />
        {T(0, 10, 46, '14')}
        {T(0, 36, 16, 'NUTRIEN')}
      </g>
      <g transform="translate(200 382) rotate(-3)">
        <rect x={-110} y={-24} width={220} height={44} rx={12} fill="#2E9E5B" stroke={INK} strokeWidth={6} />
        {T(0, 10, 24, '9 BUAH & SAYUR', 'white')}
      </g>
    </svg>
  );
};

/** Mature woman, 50+ badge, someone calls her "KAK!": happy. */
export const CalledKak: React.FC<{size?: number; happy?: number}> = ({size = 720, happy = 0}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={220} cy={220} r={170} fill="#FDE3EE" />
      <path d="M140 400 Q150 300 240 290 Q330 300 340 400 Z" fill="#C2477F" stroke={INK} strokeWidth={7} />
      <TudungHead x={240} y={220} s={1.15} mood="happy" color="#C2477F" />
      <g transform="translate(330 110) rotate(10)">
        <circle r={38} fill="white" stroke={INK} strokeWidth={6} />
        {T(0, 12, 30, '50+', '#C2477F')}
      </g>
      <g transform={`translate(90 110) rotate(-8) scale(${1 + Math.sin(frame / 6) * 0.04})`}>
        <path d="M-74 -46 L74 -46 Q90 -46 90 -30 L90 26 Q90 42 74 42 L10 42 L-10 74 L-14 42 L-74 42 Q-90 42 -90 26 L-90 -30 Q-90 -46 -74 -46 Z" fill="white" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {T(0, 16, 50, 'KAK!', RED)}
      </g>
      {happy > 0
        ? [[140, 220], [350, 230], [320, 340]].map(([x, y], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y}) scale(${happy * (1 + Math.sin(frame / 5 + i) * 0.15)})`}
              d="M0 10 C-30 -14 -14 -36 0 -20 C14 -36 30 -14 0 10 Z"
              fill={RED}
              stroke={INK}
              strokeWidth={4}
            />
          ))
        : null}
    </svg>
  );
};

/** One big vitamin tile, the "solution" picture after each symptom. */
export const VitTile: React.FC<{size?: number; t: string; c: string; sub: string}> = ({size = 720, t, c, sub}) => {
  const {frame} = useT();
  const glow = 0.5 + 0.5 * Math.sin(frame / 6);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={170} fill={c} opacity={0.15 + 0.1 * glow} />
      {[[70, 80], [330, 90], [320, 320], [80, 310]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${1 + Math.sin(frame * 0.3 + i) * 0.25})`} d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z" fill="#FFD84D" stroke={INK} strokeWidth={3} />
      ))}
      <g transform="translate(200 190) rotate(-4)">
        <rect x={-120} y={-120} width={240} height={240} rx={34} fill="white" stroke={INK} strokeWidth={10} />
        <rect x={-120} y={70} width={240} height={50} rx={0} fill={c} />
        <rect x={-120} y={-120} width={240} height={240} rx={34} fill="none" stroke={INK} strokeWidth={10} />
        {T(0, 30, t.length > 2 ? 96 : 116, t, c)}
        {T(0, 106, 30, sub, 'white')}
      </g>
      {T(200, 372, 30, 'KURANG?', RED)}
    </svg>
  );
};

/** Pale tired face next to a period calendar. */
export const PalePeriod: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={170} fill="#EEF1F4" />
      <g transform="translate(56 40) scale(0.55)">
        <rect x={0} y={0} width={220} height={240} rx={18} fill="white" stroke={INK} strokeWidth={10} />
        <rect x={0} y={0} width={220} height={60} rx={18} fill={PINK} stroke={INK} strokeWidth={10} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={i} x={24 + (i % 4) * 46} y={82 + Math.floor(i / 4) * 56} width={34} height={38} rx={6} fill={i === 5 ? RED : '#F2EEF4'} stroke={INK} strokeWidth={4} />
        ))}
      </g>
      <path d="M140 400 Q150 300 240 290 Q330 300 340 400 Z" fill={MAUVE} stroke={INK} strokeWidth={7} />
      <TudungHead x={240} y={220} s={1.2} mood="tired" skin="#EFE3D3" />
      <g opacity={0.6 + 0.4 * Math.sin(frame / 5)}>
        <path d="M300 130 Q320 110 340 130 Q360 150 340 170" stroke="#8C9BB0" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M150 130 Q130 110 110 130" stroke="#8C9BB0" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      {T(320, 80, 30, 'PUCAT', '#6B7A90')}
    </svg>
  );
};

/** Happy face and angry face swapping with up/down arrows: mood swings. */
export const MoodUpDown: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const up = Math.floor(frame / 12) % 2 === 0;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={170} fill={up ? '#E8F5E1' : '#FDE3E3'} />
      <path d="M140 400 Q150 300 200 296 Q250 300 260 400 Z" fill={MAUVE} stroke={INK} strokeWidth={7} />
      <TudungHead x={200} y={220} s={1.25} mood={up ? 'happy' : 'angry'} />
      <g transform="translate(60 200)">
        <path d="M0 50 L0 -50 M-22 -26 L0 -52 L22 -26" stroke="#2E9E5B" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={up ? 1 : 0.3} />
      </g>
      <g transform="translate(340 200)">
        <path d="M0 -50 L0 50 M-22 26 L0 52 L22 26" stroke={RED} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={up ? 0.3 : 1} />
      </g>
      {!up ? (
        <path d="M290 100 L310 84 L300 110 L326 96" stroke={RED} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ) : null}
    </svg>
  );
};

/** Woman in bed, clock says 8 hours, still exhausted. */
export const SleptStillTired: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={170} fill="#E9E6F7" />
      <rect x={40} y={250} width={320} height={90} rx={14} fill="#B9A7D9" stroke={INK} strokeWidth={7} />
      <rect x={40} y={330} width={20} height={50} fill="#8B5A2B" stroke={INK} strokeWidth={5} />
      <rect x={340} y={330} width={20} height={50} fill="#8B5A2B" stroke={INK} strokeWidth={5} />
      <rect x={60} y={220} width={110} height={50} rx={20} fill="white" stroke={INK} strokeWidth={6} />
      <path d="M150 250 Q250 200 350 250 L350 300 L150 300 Z" fill="#E9F0FF" stroke={INK} strokeWidth={6} />
      <TudungHead x={118} y={196} s={0.75} mood="tired" />
      <g transform="translate(300 110)">
        <circle r={56} fill="white" stroke={INK} strokeWidth={7} />
        <path d="M0 0 L0 -34 M0 0 L24 10" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        {T(0, 92, 28, '8 JAM')}
      </g>
      {T(190, 120 - (frame % 30), 30, 'Z', '#8C6BA8')}
      {T(214, 96 - (frame % 30), 22, 'z', '#8C6BA8')}
    </svg>
  );
};

/** Four separate supplement bottles: "telan pil asing-asing hari-hari?" */
export const PillBottles: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const b = [
    {t: 'Fe', c: RED},
    {t: 'B6', c: '#FF8A3D'},
    {t: 'B12', c: PINK},
    {t: 'B9', c: '#2E9E5B'},
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={170} fill="#FFF3D6" />
      {b.map((x, i) => {
        const cx = 70 + i * 87;
        const hop = Math.max(0, Math.sin(frame / 6 - i * 0.8)) * 14;
        return (
          <g key={x.t} transform={`translate(${cx} ${250 - hop})`}>
            <rect x={-34} y={-90} width={68} height={22} rx={6} fill="white" stroke={INK} strokeWidth={5} />
            <rect x={-38} y={-70} width={76} height={130} rx={14} fill="white" stroke={INK} strokeWidth={6} />
            <rect x={-38} y={-40} width={76} height={60} fill={x.c} stroke={INK} strokeWidth={5} />
            {T(0, -1, x.t.length > 2 ? 26 : 32, x.t, 'white')}
          </g>
        );
      })}
      <g transform="translate(200 90) rotate(-4)">
        <rect x={-120} y={-30} width={240} height={56} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
        {T(0, 12, 34, 'HARI-HARI?', 'white')}
      </g>
    </svg>
  );
};

/** Supplement bottle with the vitamin on its label: the "solution" after each symptom. */
export const VitBottle: React.FC<{size?: number; t: string; c: string; sub: string}> = ({size = 720, t, c, sub}) => {
  const {frame} = useT();
  const glow = 0.5 + 0.5 * Math.sin(frame / 6);
  const tilt = Math.sin(frame / 12) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={170} fill={c} opacity={0.15 + 0.1 * glow} />
      {[[70, 90], [334, 100], [330, 330], [70, 320]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${1 + Math.sin(frame * 0.3 + i) * 0.25})`} d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z" fill="#FFD84D" stroke={INK} strokeWidth={3} />
      ))}
      <g transform={`rotate(${tilt} 200 380)`}>
        {/* cap */}
        <rect x={140} y={34} width={120} height={50} rx={12} fill={c} stroke={INK} strokeWidth={8} />
        {[156, 176, 196, 216, 236].map((x) => (
          <path key={x} d={`M${x + 4} 42 L${x + 4} 76`} stroke={INK} strokeWidth={4} opacity={0.35} />
        ))}
        <rect x={150} y={82} width={100} height={18} fill="white" stroke={INK} strokeWidth={6} />
        {/* body */}
        <path d="M118 120 Q118 98 150 98 L250 98 Q282 98 282 120 L282 360 Q282 384 256 384 L144 384 Q118 384 118 360 Z" fill="white" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        {/* label */}
        <rect x={118} y={168} width={164} height={150} fill={c} stroke={INK} strokeWidth={7} />
        {T(200, 262, t.length > 2 ? 70 : 84, t, 'white')}
        <rect x={130} y={282} width={140} height={28} rx={8} fill="white" />
        {T(200, 304, 20, sub, c)}
        <path d="M134 120 L134 340" stroke="white" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
      </g>
    </svg>
  );
};

/** Big "14 NUTRIEN" badge with orbiting sparkles. */
export const Nutrien14: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={170} fill="#FFF3D6" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = frame / 20 + (i * Math.PI) / 3;
        return (
          <path key={i} transform={`translate(${200 + Math.cos(a) * 150} ${200 + Math.sin(a) * 150})`} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" fill="#FFD84D" stroke={INK} strokeWidth={3} />
        );
      })}
      <g transform={`translate(200 200) rotate(-6) scale(${1 + Math.sin(frame / 6) * 0.03})`}>
        <circle r={110} fill="#FFD23F" stroke={INK} strokeWidth={10} />
        {T(0, 26, 110, '14')}
        {T(0, 72, 30, 'NUTRIEN')}
      </g>
    </svg>
  );
};
