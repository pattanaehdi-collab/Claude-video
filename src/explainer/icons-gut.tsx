import React from 'react';
import {interpolate} from 'remotion';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/*
 * Gut icons (Oxyenergy probiotic video): tight shirt over a bloated belly, belly full of wind,
 * slow intestine with stuck food, good vs bad bacteria, acne face, stomach acid level.
 * All drawn on a 400x400 box so they can be shown big enough to fill the Style 1 frame.
 */

const SKIN_DARK = '#D9A47A';
const RED = '#E5362F';
const GREEN = '#22B45A';
const GUT = '#F4A7A0';
const GUT_DARK = '#D9756E';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Little "whoosh" of wind. */
const Wind: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number}> = ({x, y, s = 1, rot = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-40 -10 L20 -10 Q40 -10 40 -26 Q40 -40 26 -40 Q14 -40 14 -28" stroke="#7CC6F2" strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M-50 10 L36 10 Q56 10 56 28 Q56 44 40 44 Q28 44 28 32" stroke="#7CC6F2" strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);

/* ───────── tight shirt over a round belly, button about to pop ───────── */

export const TightShirt: React.FC<{size?: number}> = ({size = 440}) => {
  const {frame} = useT();
  const pop = interpolate(frame % 50, [30, 36, 50], [0, 1, 1], clamp);
  const SHIRT = '#7FB8E6';
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* trousers */}
      <path d="M110 340 L290 340 L300 400 L100 400 Z" fill="#3B4A6B" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {/* sleeves */}
      <path d="M110 40 L30 90 L60 160 L120 130 Z" fill={SHIRT} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M290 40 L370 90 L340 160 L280 130 Z" fill={SHIRT} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {/* shirt body with belly bulge */}
      <path
        d="M110 30 L290 30 L300 140 Q390 240 310 340 Q200 372 90 340 Q10 240 100 140 Z"
        fill={SHIRT}
        stroke={INK}
        strokeWidth={9}
        strokeLinejoin="round"
      />
      {/* neck + collar */}
      <path d="M160 30 Q200 70 240 30" fill={SKIN} stroke={INK} strokeWidth={7} />
      <path d="M160 30 L200 74 L176 92 L146 40 Z M240 30 L200 74 L224 92 L254 40 Z" fill="white" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* placket */}
      <path d="M200 74 L200 345" stroke={INK} strokeWidth={5} opacity={0.4} />
      {/* skin peeking through the gap between straining buttons */}
      <path d="M200 238 Q236 262 200 288 Q164 262 200 238 Z" fill={SKIN} stroke={INK} strokeWidth={5} />
      {/* strain wrinkles pulling at the buttons */}
      <g stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.4} fill="none">
        <path d="M120 230 Q160 250 190 256 M120 290 Q160 280 190 272 M280 230 Q240 250 210 256 M280 290 Q240 280 210 272" />
      </g>
      {[120, 180, 230].map((y, i) => (
        <circle key={i} cx={200} cy={y} r={11} fill="white" stroke={INK} strokeWidth={5} />
      ))}
      {/* bottom button flying off */}
      <circle cx={200 + pop * 140} cy={300 - pop * 170 + pop * pop * 70} r={11} fill="white" stroke={INK} strokeWidth={5} />
      <g stroke={RED} strokeWidth={8} strokeLinecap="round">
        <path d="M26 250 L-4 240 M30 282 L-2 290 M374 250 L404 240 M370 282 L402 290" />
      </g>
    </svg>
  );
};

/* ───────── belly full of wind ───────── */

export const BloatedBelly: React.FC<{size?: number}> = ({size = 440}) => {
  const {frame} = useT();
  const breathe = 1 + Math.sin(frame / 8) * 0.025;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M95 10 Q200 -6 305 10 L310 110 L90 110 Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <g transform={`translate(200 220) scale(${breathe}) translate(-200 -220)`}>
        <path d="M90 90 Q0 220 80 330 Q200 400 320 330 Q400 220 310 90 Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        {/* wind trapped inside */}
        <circle cx={200} cy={225} r={105} fill="#DDF2FF" stroke={INK} strokeWidth={6} strokeDasharray="14 12" />
        {[0, 1, 2].map((i) => {
          const t = (frame / 22 + i / 3) % 1;
          const a = t * Math.PI * 2;
          return <Wind key={i} x={200 + Math.cos(a) * 50} y={225 + Math.sin(a) * 44} s={0.9} rot={(a * 180) / Math.PI + 90} />;
        })}
        <ellipse cx={200} cy={340} rx={8} ry={12} fill={INK} />
      </g>
    </svg>
  );
};

/* ───────── slow intestine with food stuck in it ───────── */

const GUT_PATH =
  'M60 70 L340 70 Q380 70 380 110 Q380 150 340 150 L60 150 Q20 150 20 190 Q20 230 60 230 L340 230 Q380 230 380 270 Q380 310 340 310 L60 310';

export const SlowGut: React.FC<{size?: number; stuck?: number}> = ({size = 440, stuck = 1}) => {
  const {frame} = useT();
  // food blobs creep along slowly and stop at the "jam"
  const blobs = [0.1, 0.22, 0.34, 0.5, 0.55, 0.6];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d={GUT_PATH} stroke={INK} strokeWidth={74} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={GUT_PATH} stroke={GUT} strokeWidth={58} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={GUT_PATH} stroke={GUT_DARK} strokeWidth={4} fill="none" strokeDasharray="6 22" opacity={0.6} />
      {blobs.map((b, i) => {
        const p = Math.min(0.6, b + (frame / 900) * (1 - stuck * 0.95));
        // approximate point along the gut path by segments
        const segs = [
          [60, 70, 340, 70],
          [340, 150, 60, 150],
          [60, 230, 340, 230],
          [340, 310, 60, 310],
        ];
        const f = p * 4;
        const k = Math.min(3, Math.floor(f));
        const t = f - k;
        const [x1, y1, x2, y2] = segs[k];
        const x = x1 + (x2 - x1) * t;
        const y = y1 + (y2 - y1) * t;
        return <ellipse key={i} cx={x} cy={y} rx={22} ry={17} fill={i % 2 ? '#8A5A2B' : '#A8773F'} stroke={INK} strokeWidth={5} />;
      })}
      {/* traffic-jam sign */}
      <g transform={`translate(330 230) scale(${1 + Math.sin(frame / 6) * 0.04})`}>
        <circle r={38} fill={RED} stroke={INK} strokeWidth={7} />
        <rect x={-22} y={-7} width={44} height={14} rx={4} fill="white" />
      </g>
      {/* snail = slow */}
      <text x={70} y={384} fontSize={58}>
        🐌
      </text>
    </svg>
  );
};

/* ───────── good vs bad bacteria ───────── */

const Bug: React.FC<{x: number; y: number; good: boolean; s?: number; t: number}> = ({x, y, good, s = 1, t}) => (
  <g transform={`translate(${x + Math.sin(t + x) * 6} ${y + Math.cos(t + y) * 6}) scale(${s}) rotate(${Math.sin(t / 2 + x) * 10})`}>
    {good ? (
      <>
        <rect x={-34} y={-20} width={68} height={40} rx={20} fill="#7EE2A1" stroke={INK} strokeWidth={6} />
        <circle cx={-10} cy={-4} r={4} fill={INK} />
        <circle cx={10} cy={-4} r={4} fill={INK} />
        <path d="M-10 6 Q0 14 10 6" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      </>
    ) : (
      <>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <path key={a} d="M0 0 L0 -36" transform={`rotate(${a})`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        ))}
        <circle r={26} fill="#9B6BD6" stroke={INK} strokeWidth={6} />
        <path d="M-14 -10 L-4 -4 M14 -10 L4 -4" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <circle cx={-8} cy={0} r={3.5} fill={INK} />
        <circle cx={8} cy={0} r={3.5} fill={INK} />
        <path d="M-9 13 Q0 6 9 13" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      </>
    )}
  </g>
);

/** goodLeft (0..1): share of good bugs still there; the rest shrink away one by one. */
export const GutBacteria: React.FC<{size?: number; goodOnly?: boolean; badP?: number; goodLeft?: number}> = ({size = 440, goodOnly = false, badP = 1, goodLeft = 1}) => {
  const {frame} = useT();
  const t = frame / 12;
  const good = [
    [80, 120],
    [150, 220],
    [90, 300],
    [170, 110],
    [60, 210],
  ];
  const bad = [
    [270, 120],
    [330, 220],
    [250, 290],
    [320, 320],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <rect x={10} y={40} width={380} height={330} rx={60} fill="#FCE3E0" stroke={INK} strokeWidth={9} />
      {!goodOnly ? <path d="M200 60 L200 350" stroke={INK} strokeWidth={5} strokeDasharray="14 12" opacity={0.4} /> : null}
      {(goodOnly ? [...good, [270, 120], [330, 220], [250, 290], [320, 320]] : good).map(([x, y], i) => (
        <Bug key={`g${i}`} x={x} y={y} good t={t + i} s={(goodOnly ? 1.1 : 1) * interpolate(goodLeft * 5, [i, i + 1], [0, 1], clamp)} />
      ))}
      {!goodOnly ? bad.map(([x, y], i) => <Bug key={`b${i}`} x={x} y={y} good={false} t={t + i * 2} s={badP} />) : null}
      {!goodOnly ? (
        <>
          <text x={105} y={28} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={34} fill={GREEN}>
            BAIK
          </text>
          <text x={295} y={28} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={34} fill="#7B4BC4">
            JAHAT
          </text>
        </>
      ) : null}
    </svg>
  );
};

/* ───────── face with acne spots popping up ───────── */

export const AcneFace: React.FC<{size?: number; p?: number}> = ({size = 440, p = 1}) => {
  const spots = [
    [140, 230, 0.0],
    [262, 240, 0.15],
    [200, 120, 0.3],
    [120, 180, 0.45],
    [286, 190, 0.6],
    [230, 300, 0.75],
    [168, 290, 0.85],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={72} cy={210} r={28} fill={SKIN} stroke={INK} strokeWidth={7} />
      <circle cx={328} cy={210} r={28} fill={SKIN} stroke={INK} strokeWidth={7} />
      <ellipse cx={200} cy={210} rx={132} ry={160} fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M72 190 Q60 40 200 44 Q340 40 328 190 Q310 110 250 98 Q200 120 140 100 Q90 112 72 190 Z" fill="#1B1716" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {/* worried brows + eyes */}
      <path d="M132 170 Q152 158 176 168 M224 168 Q248 158 268 170" stroke="#1B1716" strokeWidth={9} strokeLinecap="round" fill="none" />
      <ellipse cx={156} cy={200} rx={11} ry={14} fill={INK} />
      <ellipse cx={244} cy={200} rx={11} ry={14} fill={INK} />
      <path d="M200 214 Q190 246 208 250" stroke={SKIN_DARK} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M168 300 Q200 284 232 300" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      {spots.map(([x, y, at], i) => {
        const s = interpolate(p, [at, at + 0.12], [0, 1], clamp);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <circle r={17} fill="#F08A80" opacity={0.6} />
            <circle r={10} fill={RED} stroke={INK} strokeWidth={4} />
            <circle cx={-3} cy={-3} r={3} fill="white" opacity={0.8} />
          </g>
        );
      })}
    </svg>
  );
};

/* ───────── stomach with acid level going down ───────── */

export const StomachAcid: React.FC<{size?: number; level?: number}> = ({size = 440, level = 1}) => {
  const {frame} = useT();
  const y = interpolate(level, [0, 1], [330, 150]);
  const wave = Math.sin(frame / 6) * 6;
  const STOMACH = 'M150 20 L190 20 L190 90 Q330 60 360 180 Q380 320 240 360 Q120 390 70 320 Q40 260 120 220 Q160 200 150 140 Z';
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <defs>
        <clipPath id="stomach-clip">
          <path d={STOMACH} />
        </clipPath>
      </defs>
      <path d={STOMACH} fill="#FCE3E0" />
      <g clipPath="url(#stomach-clip)">
        <path d={`M0 ${y + wave} Q100 ${y - 14 - wave} 200 ${y + wave} T400 ${y + wave} L400 400 L0 400 Z`} fill="#C9E86B" />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={130 + i * 60} cy={y + 40 + ((frame * 2 + i * 30) % 120)} r={7} fill="white" opacity={0.6} />
        ))}
      </g>
      <path d={STOMACH} fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {/* level arrow */}
      <g transform={`translate(388 ${y})`}>
        <path d="M0 0 L22 -14 L22 14 Z" fill={GREEN} stroke={INK} strokeWidth={5} />
      </g>
      <text x={330} y={52} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={34} fill="#6E8F12">
        ASID
      </text>
      <path d="M330 66 L330 112" stroke={GREEN} strokeWidth={10} strokeLinecap="round" opacity={interpolate(level, [0.2, 1], [1, 0], clamp)} />
      <path d="M314 96 L330 116 L346 96" stroke={GREEN} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={interpolate(level, [0.2, 1], [1, 0], clamp)} />
    </svg>
  );
};
