import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';
import {EMOJI_FONT, INK, STICKER_FILTER} from './theme';
import type {VisualCtx} from './visuals';

/*
 * Small hand-drawn SVG icons (ink outline, flat colours) used inside the illustrations,
 * plus helpers to time them to a spoken word.
 */

export const SKIN = '#F2C49B';
export const SHADOW = 'drop-shadow(12px 14px 0 rgba(28,26,43,0.16))';
const PINK = '#F0609E';
const RED = '#E5362F';
const GREEN = '#22B45A';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const useT = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {frame, fps, ms: (frame / fps) * 1000};
};

export const popAt = (frame: number, fps: number, ms: number) =>
  spring({frame: frame - Math.round((ms / 1000) * fps), fps, config: {damping: 11, stiffness: 170}});

/** Time (scene-relative ms) a word is spoken, else a fraction of the spoken span. */
export const wordAt = (ctx: VisualCtx, word: string, frac: number) => {
  const [base, nth] = word.split('#');
  const hits = ctx.words.filter((x) => x.text.replace(/[^A-Z0-9]/gi, '').toUpperCase() === base);
  const w = hits[(nth ? parseInt(nth, 10) : 1) - 1];
  return w ? w.atMs : ctx.spokenStartMs + (ctx.spokenEndMs - ctx.spokenStartMs) * frac;
};

/** Shrinks a fixed-size child while keeping layout size in step. */
export const Scaled: React.FC<{w: number; h: number; s: number; children: React.ReactNode}> = ({w, h, s, children}) => (
  <div style={{width: w * s, height: h * s, position: 'relative'}}>
    <div style={{width: w, height: h, transform: `scale(${s})`, transformOrigin: '0 0', position: 'absolute', left: 0, top: 0}}>
      {children}
    </div>
  </div>
);

export const EmojiIcon: React.FC<{e: string; size: number; p: number}> = ({e, size, p}) => (
  <span style={{fontFamily: EMOJI_FONT, fontSize: size, lineHeight: 1, filter: STICKER_FILTER, display: 'inline-block', transform: `scale(${p})`}}>
    {e}
  </span>
);

/* ───────── collagen powder tub + scoop ───────── */

export const CollagenPowder: React.FC<{size?: number}> = ({size = 280}) => {
  const {frame} = useT();
  const tilt = -28 + Math.sin(frame / 9) * 6;
  return (
    <svg width={size} height={size * 1.15} viewBox="0 0 260 300" style={{overflow: 'visible'}}>
      {/* falling powder */}
      {Array.from({length: 9}).map((_, i) => {
        const y = 52 + ((frame * 3.2 + i * 13) % 74);
        const x = 158 + Math.sin(i * 2.1) * 9;
        return <circle key={i} cx={x} cy={y} r={4.5} fill="#FFF3DF" stroke={INK} strokeWidth={2} opacity={interpolate(y, [52, 64, 116, 126], [0, 1, 1, 0])} />;
      })}
      {/* tub */}
      <path d="M44 128 L60 282 Q62 292 74 292 L186 292 Q198 292 200 282 L216 128 Z" fill="white" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <rect x={52} y={176} width={156} height={66} fill={PINK} stroke={INK} strokeWidth={7} />
      <text x={130} y={210} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={30} fill="white" stroke={INK} strokeWidth={5} paintOrder="stroke fill">
        COLLAGEN
      </text>
      <text x={130} y={233} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={17} fill="white" letterSpacing={3}>
        POWDER
      </text>
      <ellipse cx={130} cy={128} rx={88} ry={20} fill="#F4F1EA" stroke={INK} strokeWidth={8} />
      <ellipse cx={130} cy={132} rx={70} ry={12} fill="#FFF3DF" />
      {/* scoop */}
      <g transform={`translate(150 46) rotate(${tilt})`}>
        <path d="M118 -6 L44 6" stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <path d="M118 -6 L44 6" stroke="white" strokeWidth={6} strokeLinecap="round" />
        <path d="M-12 0 Q16 46 48 0 Z" fill="white" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-8 0 Q18 -26 44 0 Z" fill="#FFF3DF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      </g>
    </svg>
  );
};

/* ───────── moist, glowing skin (happy face with droplets) ───────── */

const Drop: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -30 C14 -10 22 2 22 12 A22 22 0 0 1 -22 12 C-22 2 -14 -10 0 -30 Z" fill="#5BC0F8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-9 8 Q-10 -2 -3 -10" stroke="white" strokeWidth={5} strokeLinecap="round" fill="none" />
  </g>
);

const Sparkle: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 -20 Q3 -3 20 0 Q3 3 0 20 Q-3 3 -20 0 Q-3 -3 0 -20 Z"
    fill="#FFD23F"
    stroke={INK}
    strokeWidth={4}
    strokeLinejoin="round"
  />
);

export const MoistFace: React.FC<{size?: number}> = ({size = 280}) => {
  const {frame} = useT();
  const bob = (k: number) => Math.sin(frame / 7 + k) * 6;
  const tw = (k: number) => 0.7 + Math.abs(Math.sin(frame / 8 + k)) * 0.5;
  return (
    <svg width={size} height={size} viewBox="0 0 280 280" style={{overflow: 'visible'}}>
      <circle cx={140} cy={156} r={100} fill={SKIN} stroke={INK} strokeWidth={8} />
      {/* glossy shine */}
      <ellipse cx={104} cy={104} rx={34} ry={18} fill="white" opacity={0.65} transform="rotate(-30 104 104)" />
      <circle cx={88} cy={180} r={20} fill="#F79AA8" opacity={0.75} />
      <circle cx={192} cy={180} r={20} fill="#F79AA8" opacity={0.75} />
      <path d="M92 150 Q106 136 120 150" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none" />
      <path d="M160 150 Q174 136 188 150" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none" />
      <path d="M108 196 Q140 228 172 196" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="#C8434F" strokeLinejoin="round" />
      <Drop x={240} y={70 + bob(0)} s={1} />
      <Drop x={30} y={112 + bob(2)} s={0.8} />
      <Drop x={250} y={200 + bob(4)} s={0.7} />
      <Sparkle x={52} y={40} s={tw(1)} />
      <Sparkle x={200} y={22} s={tw(3) * 0.8} />
    </svg>
  );
};

/* ───────── clean floor: fallen hair disappears, green tick ───────── */

const FLOOR_HAIRS = [
  'M70 200 Q90 180 110 198 T150 196',
  'M150 150 Q170 136 186 152 T222 148',
  'M60 170 Q74 152 96 166',
  'M190 214 Q214 196 236 214 T262 208',
  'M110 222 Q128 206 150 222',
  'M210 170 Q228 160 246 174',
  'M96 140 Q112 128 130 142',
  'M150 182 Q166 170 182 184 T214 186',
];

export const CleanFloor: React.FC<{p: number; tickP: number; size?: number}> = ({p, tickP, size = 300}) => (
  <svg width={size} height={size * 0.9} viewBox="0 0 300 270" style={{overflow: 'visible'}}>
    <path d="M58 110 L242 110 L292 250 L8 250 Z" fill="#E9E4DA" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {[0.33, 0.66].map((k) => (
      <line key={k} x1={58 + 184 * k} y1={110} x2={8 + 284 * k} y2={250} stroke="#C9C1B3" strokeWidth={4} />
    ))}
    <line x1={40} y1={160} x2={260} y2={160} stroke="#C9C1B3" strokeWidth={4} />
    <line x1={22} y1={205} x2={278} y2={205} stroke="#C9C1B3" strokeWidth={4} />
    {FLOOR_HAIRS.map((d, i) => {
      // all hairs at first, then they disappear one by one, leaving one strand
      const keep = i === 0;
      const o = keep ? 1 : interpolate(p, [i / FLOOR_HAIRS.length, (i + 1) / FLOOR_HAIRS.length], [1, 0], clamp);
      return <path key={i} d={d} stroke="#2B211D" strokeWidth={5} strokeLinecap="round" fill="none" opacity={o} />;
    })}
    <g transform={`translate(246 66) scale(${tickP})`}>
      <circle r={44} fill={GREEN} stroke={INK} strokeWidth={8} />
      <path d="M-20 2 L-6 16 L22 -14" stroke="white" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  </svg>
);

/* ───────── skin cross-section getting thinner ───────── */

export const ThinSkin: React.FC<{p: number; size?: number}> = ({p, size = 300}) => {
  const th = interpolate(p, [0, 1], [46, 14]);
  const amp = p * 7;
  const top = 92;
  const surf = Array.from({length: 27})
    .map((_, i) => {
      const x = 24 + i * 10;
      return `${i ? 'L' : 'M'}${x} ${top + Math.sin(i * 1.3) * amp}`;
    })
    .join(' ');
  const base = top + th;
  const arrowO = interpolate(p, [0.05, 0.3], [0, 1], clamp);
  return (
    <svg width={size} height={size * 0.95} viewBox="0 0 300 285" style={{overflow: 'visible'}}>
      <defs>
        <clipPath id="skinclip">
          <rect x={24} y={60} width={256} height={196} rx={22} />
        </clipPath>
      </defs>
      <g clipPath="url(#skinclip)">
        <rect x={24} y={60} width={256} height={200} fill="#F4F1EA" />
        <rect x={24} y={226} width={256} height={40} fill="#FBE3A1" />
        <rect x={24} y={base} width={256} height={226 - base} fill="#F5B3B0" />
        {/* collagen fibres fade away */}
        {[0, 1, 2, 3].map((r) => (
          <path
            key={r}
            d={`M24 ${base + 22 + r * 24} q16 -12 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0`}
            stroke="#D9534F"
            strokeWidth={4}
            fill="none"
            opacity={interpolate(p, [r * 0.2, r * 0.2 + 0.35], [0.9, 0.12], clamp)}
          />
        ))}
        <path d={`${surf} L274 ${base} L24 ${base} Z`} fill={SKIN} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <rect x={24} y={60} width={256} height={196} rx={22} fill="none" stroke={INK} strokeWidth={8} />
      {/* squeeze arrows */}
      <g opacity={arrowO} stroke={RED} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={`M150 ${top - 64} L150 ${top - 18} M136 ${top - 32} L150 ${top - 16} L164 ${top - 32}`} />
        <path d={`M150 ${base + 64} L150 ${base + 18} M136 ${base + 32} L150 ${base + 16} L164 ${base + 32}`} />
      </g>
    </svg>
  );
};

/* ───────── fruit + fish ───────── */

export const BloodOrange: React.FC<{size?: number}> = ({size = 190}) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{overflow: 'visible'}}>
    <circle cx={100} cy={104} r={82} fill="#FF8A1F" stroke={INK} strokeWidth={8} />
    <circle cx={100} cy={104} r={68} fill="#FFE9D2" />
    <circle cx={100} cy={104} r={61} fill="#B8123A" />
    {Array.from({length: 8}).map((_, i) => {
      const a = (i * Math.PI) / 4;
      return <line key={i} x1={100} y1={104} x2={100 + Math.cos(a) * 61} y2={104 + Math.sin(a) * 61} stroke="#FFE9D2" strokeWidth={5} />;
    })}
    <circle cx={100} cy={104} r={9} fill="#FFE9D2" />
    <ellipse cx={74} cy={80} rx={14} ry={8} fill="white" opacity={0.5} transform="rotate(-35 74 80)" />
  </svg>
);

export const Pomegranate: React.FC<{size?: number}> = ({size = 190}) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{overflow: 'visible'}}>
    <path d="M78 44 L82 20 L92 34 L100 16 L108 34 L118 20 L122 44 Z" fill="#A3192E" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={100} cy={116} r={76} fill="#D7263D" stroke={INK} strokeWidth={8} />
    <ellipse cx={72} cy={88} rx={18} ry={10} fill="white" opacity={0.45} transform="rotate(-35 72 88)" />
    {/* cut window with seeds */}
    <path d="M100 118 L160 118 A60 60 0 0 1 100 178 Z" fill="#FBE3D8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[
      [114, 132],
      [132, 130],
      [148, 132],
      [116, 150],
      [134, 148],
      [120, 166],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={8} fill="#E0284A" stroke={INK} strokeWidth={3} />
    ))}
  </svg>
);

export const Raspberry: React.FC<{size?: number}> = ({size = 190}) => {
  const rows = [3, 4, 4, 3, 2];
  const dots: [number, number][] = [];
  rows.forEach((n, r) => {
    for (let i = 0; i < n; i++) dots.push([100 + (i - (n - 1) / 2) * 30, 70 + r * 27]);
  });
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{overflow: 'visible'}}>
      <path d="M100 56 L70 30 L94 44 L100 18 L106 44 L130 30 Z" fill="#3FA34D" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {dots.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={17} fill="#E8336E" stroke={INK} strokeWidth={5} />
          <circle cx={x - 5} cy={y - 6} r={4} fill="white" opacity={0.6} />
        </g>
      ))}
    </svg>
  );
};

export const Fish: React.FC<{size?: number; badge?: string}> = ({size = 190, badge}) => {
  const {frame} = useT();
  const wag = Math.sin(frame / 4) * 8;
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{overflow: 'visible'}}>
      <g transform={`rotate(${wag * 0.3} 100 100)`}>
        <path d={`M150 100 L194 ${66 + wag} L186 100 L194 ${134 + wag} Z`} fill="#2A86C7" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M90 58 Q110 30 132 62 Z" fill="#2A86C7" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M10 100 Q60 40 156 100 Q60 160 10 100 Z" fill="#45B4EA" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {[70, 92, 114].map((x) => (
          <path key={x} d={`M${x} 86 Q${x + 10} 100 ${x} 114`} stroke="#2A86C7" strokeWidth={5} fill="none" strokeLinecap="round" />
        ))}
        <circle cx={42} cy={92} r={10} fill="white" stroke={INK} strokeWidth={4} />
        <circle cx={44} cy={93} r={4} fill={INK} />
        <path d="M20 108 Q28 112 34 108" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
      {badge ? (
        <g transform="translate(100 170) rotate(-6)">
          <rect x={-70} y={-22} width={140} height={44} rx={22} fill={PINK} stroke={INK} strokeWidth={6} />
          <text y={11} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={27} fill="white">
            {badge}
          </text>
        </g>
      ) : null}
    </svg>
  );
};

/* ───────── tear-off month calendar ───────── */

export const TearCalendar: React.FC<{tears: number[]; size?: number}> = ({tears, size = 360}) => {
  const {ms} = useT();
  const pages = [1, 2, 3];
  const colors = ['#FF8A1F', GREEN, PINK];
  return (
    <svg width={size} height={size * 1.06} viewBox="0 0 360 380" style={{overflow: 'visible'}}>
      {/* back pages, last page at the bottom */}
      {[...pages].reverse().map((n) => {
        const i = n - 1;
        const tearAt = tears[i];
        const p = tearAt === undefined ? 0 : interpolate(ms, [tearAt, tearAt + 340], [0, 1], clamp);
        if (p >= 1) return null;
        return (
          <g
            key={n}
            transform={`translate(${-p * 150} ${p * 420}) rotate(${-p * 38} 40 110)`}
            opacity={1 - p * 0.6}
          >
            <rect x={30} y={100} width={300} height={260} rx={18} fill="white" stroke={INK} strokeWidth={8} />
            <text x={180} y={170} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={44} fill={INK} letterSpacing={6}>
              BULAN
            </text>
            <text x={180} y={322} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={170} fill={colors[i]} stroke={INK} strokeWidth={9} paintOrder="stroke fill">
              {n}
            </text>
          </g>
        );
      })}
      {/* header with rings */}
      <path d="M30 60 Q30 30 60 30 L300 30 Q330 30 330 60 L330 110 L30 110 Z" fill={RED} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {[110, 180, 250].map((x) => (
        <rect key={x} x={x - 11} y={6} width={22} height={54} rx={11} fill="#CFCFD8" stroke={INK} strokeWidth={7} />
      ))}
      <path d="M30 110 L330 110" stroke={INK} strokeWidth={8} />
      {/* torn paper stubs */}
      {tears.map((t, i) =>
        ms > t ? (
          <path key={i} d="M34 110 l14 12 l14 -10 l16 12 l14 -10 l16 12 l14 -10 l16 12 l14 -10 l16 12 l14 -10 l16 12 l14 -10 l16 12 l14 -10 l16 12 l14 -10 l16 12 l12 -8 L326 110 Z" fill="white" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        ) : null,
      )}
    </svg>
  );
};

/* ───────── man praying (qiyam, hands folded) on a prayer mat ───────── */

export const PrayingMan: React.FC<{size?: number}> = ({size = 300}) => {
  const {frame} = useT();
  const breathe = Math.sin(frame / 14) * 1.5;
  const SLEEVE = '#2E9E8F';
  const SLEEVE_DARK = '#227A6F';
  return (
    <svg width={size} height={size * 1.46} viewBox="0 0 260 380" style={{overflow: 'visible'}}>
      {/* sejadah */}
      <path d="M28 318 L232 318 L254 374 L6 374 Z" fill="#1F8A5B" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M44 326 L216 326 L232 366 L28 366 Z" fill="none" stroke="#F2C230" strokeWidth={4} strokeLinejoin="round" />
      <path d="M100 366 L100 344 Q130 322 160 344 L160 366" fill="none" stroke="#F2C230" strokeWidth={4} />
      {/* feet */}
      <ellipse cx={108} cy={340} rx={20} ry={10} fill={SKIN} stroke={INK} strokeWidth={5} />
      <ellipse cx={152} cy={340} rx={20} ry={10} fill={SKIN} stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 ${breathe})`}>
        {/* kain sarung with checks */}
        <path d="M74 214 L186 214 L198 334 L62 334 Z" fill="#6B4FA0" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {[96, 130, 164].map((x) => (
          <line key={x} x1={x} y1={216} x2={x + (x - 130) * 0.1} y2={332} stroke="#8E74C4" strokeWidth={6} />
        ))}
        {[252, 292].map((y) => (
          <line key={y} x1={70} y1={y} x2={190} y2={y} stroke="#8E74C4" strokeWidth={6} />
        ))}
        {/* baju melayu */}
        <path d="M70 128 Q130 104 190 128 L198 226 L62 226 Z" fill={SLEEVE} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M130 116 L130 170" stroke={SLEEVE_DARK} strokeWidth={5} />
        {/* upper arms */}
        <path d="M72 132 Q52 150 62 190" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <path d="M72 132 Q52 150 62 190" fill="none" stroke={SLEEVE} strokeWidth={18} strokeLinecap="round" />
        <path d="M188 132 Q208 150 198 190" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <path d="M188 132 Q208 150 198 190" fill="none" stroke={SLEEVE} strokeWidth={18} strokeLinecap="round" />
        {/* folded forearms: left arm under, right arm over */}
        <path d="M196 190 L118 176" stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <path d="M196 190 L118 176" stroke={SLEEVE_DARK} strokeWidth={18} strokeLinecap="round" />
        <circle cx={110} cy={175} r={13} fill={SKIN} stroke={INK} strokeWidth={5} />
        <path d="M64 190 L142 174" stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <path d="M64 190 L142 174" stroke={SLEEVE} strokeWidth={18} strokeLinecap="round" />
        <circle cx={150} cy={173} r={13} fill={SKIN} stroke={INK} strokeWidth={5} />
        {/* neck + head */}
        <rect x={116} y={100} width={28} height={22} fill="#E2A97C" stroke={INK} strokeWidth={6} />
        <circle cx={130} cy={72} r={40} fill={SKIN} stroke={INK} strokeWidth={7} />
        {/* short grey beard */}
        <path d="M98 82 Q102 116 130 118 Q158 116 162 82 Q150 100 130 100 Q110 100 98 82 Z" fill="#D9D6D0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {/* eyes closed, calm */}
        <path d="M108 72 Q116 78 124 72" stroke={INK} strokeWidth={5} strokeLinecap="round" fill="none" />
        <path d="M136 72 Q144 78 152 72" stroke={INK} strokeWidth={5} strokeLinecap="round" fill="none" />
        <path d="M122 96 Q130 100 138 96" stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none" />
        {/* songkok */}
        <path d="M92 58 L94 30 Q130 20 166 30 L168 58 Q130 50 92 58 Z" fill="#1C1A2B" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M100 36 Q130 30 160 36" stroke="#4A4660" strokeWidth={4} fill="none" />
      </g>
    </svg>
  );
};

/* ───────── woman in tudung: fine lines (crow's feet) and sagging cheeks ───────── */

const TUDUNG = '#C98BB9';
const TUDUNG_DARK = '#A86C98';

export const WomanFace: React.FC<{lines?: number; sag?: number; smile?: boolean; mood?: 'tired' | 'shy'; size?: number}> = ({
  lines = 0,
  sag = 0,
  smile = false,
  mood,
  size = 300,
}) => {
  const dash = (p: number) => ({pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p});
  const lp = (i: number) => interpolate(lines, [i * 0.2, i * 0.2 + 0.5], [0, 1], clamp);
  const s = sag;
  const face = `M80 150 Q80 70 150 68 Q220 70 220 150 C220 ${204 + s * 18} ${192 + s * 4} ${244 + s * 14} 150 ${248 + s * 12} C${108 - s * 4} ${244 + s * 14} 80 ${204 + s * 18} 80 150 Z`;
  return (
    <svg width={size} height={size * 1.13} viewBox="0 0 300 340" style={{overflow: 'visible'}}>
      {/* tudung behind head + shoulders */}
      <path d="M150 22 C64 22 42 100 44 168 C46 228 30 282 18 340 L282 340 C270 282 254 228 256 168 C258 100 236 22 150 22 Z" fill={TUDUNG} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M96 300 Q150 330 204 300" stroke={TUDUNG_DARK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* face */}
      <path d={face} fill={SKIN} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {/* tudung inner band over the forehead */}
      <path d="M74 156 Q70 62 150 58 Q230 62 226 156 L214 152 Q212 88 150 84 Q88 88 86 152 Z" fill={TUDUNG} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* brows */}
      <path d={smile ? 'M104 122 Q118 114 132 120' : 'M104 120 Q118 124 132 118'} stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" />
      <path d={smile ? 'M168 120 Q182 114 196 122' : 'M168 118 Q182 124 196 120'} stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" />
      {/* eyes */}
      {mood === 'shy' ? (
        <g stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M106 138 L128 148 L106 158" />
          <path d="M194 138 L172 148 L194 158" />
        </g>
      ) : mood === 'tired' ? (
        <g>
          <ellipse cx={118} cy={150} rx={10} ry={7} fill={INK} />
          <ellipse cx={182} cy={150} rx={10} ry={7} fill={INK} />
          <path d="M104 144 L132 144" stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <path d="M168 144 L196 144" stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <path d="M108 164 Q118 170 128 164 M172 164 Q182 170 192 164" stroke="#B98A9E" strokeWidth={4} strokeLinecap="round" fill="none" />
        </g>
      ) : smile ? (
        <>
          <path d="M106 148 Q118 136 130 148" stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none" />
          <path d="M170 148 Q182 136 194 148" stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <ellipse cx={118} cy={146} rx={9} ry={11} fill={INK} />
          <ellipse cx={182} cy={146} rx={9} ry={11} fill={INK} />
          <circle cx={121} cy={142} r={3} fill="white" />
          <circle cx={185} cy={142} r={3} fill="white" />
        </>
      )}
      {/* crow's feet */}
      {[0, 1, 2].map((i) => (
        <g key={i} stroke="#9C5B45" strokeWidth={4} strokeLinecap="round" fill="none">
          <path d={`M98 ${142 + (i - 1) * 9} L${84 - Math.abs(i - 1) * 2} ${138 + (i - 1) * 16}`} {...dash(lp(i))} />
          <path d={`M202 ${142 + (i - 1) * 9} L${216 + Math.abs(i - 1) * 2} ${138 + (i - 1) * 16}`} {...dash(lp(i))} />
        </g>
      ))}
      {/* nose */}
      <path d="M152 160 Q148 178 144 184 Q150 188 156 186" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* blush */}
      <ellipse cx={104} cy={190 + s * 10} rx={mood === 'shy' ? 24 : 16} ry={mood === 'shy' ? 14 : 10} fill={mood === 'shy' ? '#F2667E' : '#F79AA8'} opacity={mood === 'shy' ? 0.85 : 0.6} />
      <ellipse cx={196} cy={190 + s * 10} rx={mood === 'shy' ? 24 : 16} ry={mood === 'shy' ? 14 : 10} fill={mood === 'shy' ? '#F2667E' : '#F79AA8'} opacity={mood === 'shy' ? 0.85 : 0.6} />
      {/* smile lines + sag folds */}
      <path d={`M122 ${196 + s * 6} Q114 ${214 + s * 14} ${122 + s * 2} ${228 + s * 16}`} stroke="#9C5B45" strokeWidth={4} strokeLinecap="round" fill="none" opacity={Math.max(lines * 0.8, s)} />
      <path d={`M178 ${196 + s * 6} Q186 ${214 + s * 14} ${178 - s * 2} ${228 + s * 16}`} stroke="#9C5B45" strokeWidth={4} strokeLinecap="round" fill="none" opacity={Math.max(lines * 0.8, s)} />
      {/* mouth */}
      {mood === 'shy' ? (
        <path d="M134 220 Q142 214 150 220 Q158 226 166 220" stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" />
      ) : smile ? (
        <path d="M126 214 Q150 238 174 214 Z" fill="#C8434F" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      ) : (
        <path d={`M132 ${222 + s * 12} Q150 ${214 + s * 12} 168 ${222 + s * 12}`} stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" />
      )}
    </svg>
  );
};

/** Woman smiling into an oval mirror; fine lines draw in, red rings mark them. */
export const MirrorLines: React.FC<{lines: number; size?: number}> = ({lines, size = 380}) => {
  const {frame} = useT();
  const ring = interpolate(lines, [0.4, 0.8], [0, 1], clamp) * (0.85 + Math.sin(frame / 4) * 0.15);
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 380 456" style={{overflow: 'visible'}}>
      <rect x={176} y={410} width={28} height={40} fill="#D9A441" stroke={INK} strokeWidth={7} />
      <ellipse cx={190} cy={452} rx={80} ry={14} fill="#D9A441" stroke={INK} strokeWidth={7} />
      <ellipse cx={190} cy={210} rx={180} ry={206} fill="#F2C230" stroke={INK} strokeWidth={8} />
      <ellipse cx={190} cy={210} rx={156} ry={182} fill="#DDEFF7" stroke={INK} strokeWidth={6} />
      <g transform="translate(55 60) scale(0.9)">
        <WomanFace lines={lines} smile />
      </g>
      <path d="M86 110 Q100 70 140 56" stroke="white" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.8} />
      <g fill="none" stroke={RED} strokeWidth={6} opacity={ring}>
        <circle cx={55 + 84 * 0.9} cy={60 + 142 * 0.9} r={30} />
        <circle cx={55 + 216 * 0.9} cy={60 + 142 * 0.9} r={30} />
      </g>
    </svg>
  );
};

/* ───────── peptide: chain of amino-acid beads ───────── */

export const PeptideChain: React.FC<{p: number; size?: number}> = ({p, size = 700}) => {
  const {frame} = useT();
  const n = 8;
  const cols = ['#7B5CE5', '#3BA7E0', '#F0609E', '#22B45A', '#FF8A1F', '#7B5CE5', '#3BA7E0', '#F0609E'];
  const pts = Array.from({length: n}).map((_, i) => {
    const x = 50 + i * 86;
    const y = 120 + Math.sin(i * 1.1 + frame / 12) * 46;
    return [x, y] as const;
  });
  const vis = (i: number) => interpolate(p, [i / n, (i + 0.6) / n], [0, 1], clamp);
  return (
    <svg width={size} height={size * 0.36} viewBox="0 0 700 250" style={{overflow: 'visible'}}>
      {pts.slice(1).map(([x, y], i) => (
        <line key={i} x1={pts[i][0]} y1={pts[i][1]} x2={x} y2={y} stroke={INK} strokeWidth={12} strokeLinecap="round" opacity={vis(i + 1)} />
      ))}
      {pts.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${vis(i)})`}>
          <circle r={38} fill={cols[i]} stroke={INK} strokeWidth={7} />
          <circle cx={-12} cy={-12} r={9} fill="white" opacity={0.55} />
        </g>
      ))}
    </svg>
  );
};

/* ───────── ingredient badge: icon in a circle + name ───────── */

export const IngredientBadge: React.FC<{kind: 'retinol' | 'peptide' | 'bakuchiol'; size?: number}> = ({kind, size = 230}) => {
  const cfg = {
    retinol: {bg: '#7B5CE5', name: 'RETINOL'},
    peptide: {bg: '#3BA7E0', name: 'PEPTIDE'},
    bakuchiol: {bg: '#22B45A', name: 'BAKUCHIOL'},
  }[kind];
  return (
    <svg width={size} height={size * 1.15} viewBox="0 0 230 265" style={{overflow: 'visible'}}>
      <circle cx={115} cy={110} r={100} fill={cfg.bg} stroke={INK} strokeWidth={8} />
      <circle cx={115} cy={110} r={82} fill="none" stroke="white" strokeWidth={4} strokeDasharray="10 10" opacity={0.6} />
      {kind === 'retinol' ? (
        <g>
          <path d="M115 44 C140 80 156 102 156 124 A41 41 0 0 1 74 124 C74 102 90 80 115 44 Z" fill="#E7DEFF" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <text x={115} y={146} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={52} fill="#7B5CE5">
            A
          </text>
        </g>
      ) : kind === 'peptide' ? (
        <g>
          {[
            [68, 130],
            [100, 92],
            [132, 128],
            [164, 90],
          ].map(([x, y], i, arr) => (
            <g key={i}>
              {i ? <line x1={arr[i - 1][0]} y1={arr[i - 1][1]} x2={x} y2={y} stroke={INK} strokeWidth={8} /> : null}
            </g>
          ))}
          {[
            [68, 130],
            [100, 92],
            [132, 128],
            [164, 90],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={20} fill={['#E7F6FF', '#FFE0EE', '#E2F8E8', '#FFF1D6'][i]} stroke={INK} strokeWidth={6} />
          ))}
        </g>
      ) : (
        <g>
          <path d="M115 168 Q112 120 116 70" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M116 96 Q78 92 68 58 Q104 56 116 96 Z" fill="#B9F0C6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M116 124 Q154 120 164 86 Q128 84 116 124 Z" fill="#B9F0C6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M115 72 Q100 50 116 30 Q132 50 115 72 Z" fill="#B9F0C6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        </g>
      )}
      <g transform="translate(115 236) rotate(-3)">
        <rect x={-104} y={-24} width={208} height={48} rx={24} fill="white" stroke={INK} strokeWidth={6} />
        <text y={11} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={kind === 'bakuchiol' ? 28 : 32} fill={INK}>
          {cfg.name}
        </text>
      </g>
    </svg>
  );
};
