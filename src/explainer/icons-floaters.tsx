import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {useT} from './icons';

/* Floaters x Oxyenergy Lutein video. */

const RED = '#E5362F';
const T = (x: number, y: number, s: number, t: string, fill = INK) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={s} fill={fill}>
    {t}
  </text>
);

/** A wiggly translucent floater "worm". */
const Worm: React.FC<{x: number; y: number; s?: number; k?: number; dark?: number}> = ({x, y, s = 1, k = 0, dark = 0.35}) => {
  const {frame} = useT();
  const w = Math.sin(frame / 8 + k) * 6;
  const d = `M0 0 C20 ${-18 + w} 40 ${18 - w} 60 0 S100 ${-16 + w} 120 ${4}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${k * 20})`}>
      <path d={d} stroke={`rgba(40,40,60,${dark})`} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={d} stroke="rgba(255,255,255,0.35)" strokeWidth={3} fill="none" strokeLinecap="round" />
      <circle cx={-6} cy={2} r={7} fill="none" stroke={`rgba(40,40,60,${dark})`} strokeWidth={4} />
    </g>
  );
};

/** Bright blue sky with floaters drifting across. */
export const FloaterSky: React.FC<{size?: number; dark?: number}> = ({size = 720, dark = 0.35}) => {
  const {frame} = useT();
  const drift = (frame * 0.6) % 60;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <defs>
        <clipPath id="fsky">
          <rect x={20} y={20} width={360} height={360} rx={30} />
        </clipPath>
      </defs>
      <g clipPath="url(#fsky)">
        <rect x={20} y={20} width={360} height={360} fill="#5FB3F0" />
        <circle cx={320} cy={80} r={36} fill="#FFE66B" />
        <path d="M60 300 Q80 270 110 285 Q130 255 165 280 Q195 275 195 300 Z" fill="white" />
        <path d="M230 160 Q248 136 272 150 Q290 128 318 148 Q342 146 340 168 Z" fill="white" opacity={0.9} />
        <g transform={`translate(${drift} ${drift * 0.3})`}>
          <Worm x={70} y={110} k={0} dark={dark} />
          <Worm x={170} y={210} s={0.8} k={1} dark={dark} />
          <Worm x={60} y={230} s={0.6} k={2} dark={dark} />
          <Worm x={230} y={90} s={0.7} k={3} dark={dark} />
        </g>
      </g>
      <rect x={20} y={20} width={360} height={360} rx={30} fill="none" stroke={INK} strokeWidth={8} />
    </svg>
  );
};

/**
 * Side cross-section of the eye, light enters from the left.
 * threads: jelly fibres (0..1); knot: fibres clumping (0..1); light: rays (0..1); shadow: shadow on retina (0..1);
 * age: jelly turning watery with more knots (0..1); worms: floaters inside.
 */
export const EyeSection: React.FC<{
  size?: number;
  threads?: number;
  knot?: number;
  light?: number;
  shadow?: number;
  age?: number;
  worms?: boolean;
}> = ({size = 720, threads = 0, knot = 0, light = 0, shadow = 0, age = 0, worms = false}) => {
  const {frame} = useT();
  const cx = 210;
  const cy = 200;
  const R = 150;
  const kx = 215 + Math.sin(frame / 14) * 6;
  const ky = 190 + Math.cos(frame / 17) * 5;
  const extra = [
    [170, 260],
    [260, 130],
    [280, 250],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <defs>
        <clipPath id="eyein">
          <circle cx={cx} cy={cy} r={R - 10} />
        </clipPath>
        <radialGradient id="jelly" cx="40%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={age > 0.5 ? '#CFE7FA' : '#E3F1FB'} />
        </radialGradient>
      </defs>
      {/* sclera */}
      <circle cx={cx} cy={cy} r={R} fill="white" stroke={INK} strokeWidth={8} />
      <circle cx={cx} cy={cy} r={R - 10} fill="url(#jelly)" />
      {/* retina at the back */}
      <path d={`M${cx + 40} ${cy - R + 14} A${R - 12} ${R - 12} 0 0 1 ${cx + 40} ${cy + R - 14}`} stroke="#F08A8A" strokeWidth={14} fill="none" strokeLinecap="round" />
      <g clipPath="url(#eyein)">
        {/* jelly fibres */}
        {Array.from({length: 9}).map((_, i) => {
          const y = 90 + i * 28;
          const pull = knot * (ky - y) * 0.85;
          const w = Math.sin(frame / 10 + i) * 4;
          return (
            <path
              key={i}
              d={`M60 ${y} Q${kx - 40} ${y + pull + w} ${kx} ${y + pull} T360 ${y + w}`}
              stroke="#8EB8D8"
              strokeWidth={2.5}
              fill="none"
              opacity={threads * (1 - age * 0.5)}
            />
          );
        })}
        {/* light rays */}
        {light > 0
          ? [-40, -14, 14, 40].map((dy, i) => (
              <path key={i} d={`M40 ${cy + dy} L${60 + 300 * light} ${cy + dy * 0.6}`} stroke="#FFD23F" strokeWidth={10} strokeLinecap="round" opacity={0.75} />
            ))
          : null}
        {/* watery pockets when older */}
        {age > 0 ? (
          <g opacity={age}>
            <ellipse cx={180} cy={150} rx={40} ry={24} fill="#A9D4F5" opacity={0.6} />
            <ellipse cx={250} cy={260} rx={34} ry={20} fill="#A9D4F5" opacity={0.6} />
          </g>
        ) : null}
        {worms ? (
          <>
            <Worm x={150} y={170} s={0.7} k={0} dark={0.55} />
            <Worm x={200} y={240} s={0.55} k={2} dark={0.55} />
          </>
        ) : null}
      </g>
      {/* knot */}
      {knot > 0.05 ? (
        <g transform={`translate(${kx} ${ky}) scale(${knot})`}>
          <path d="M-14 -6 C-4 -22 16 -12 10 2 C4 16 -18 10 -10 -2 C-2 -12 14 -2 6 8" stroke="#3B5670" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
      {age > 0
        ? extra.map(([x, y], i) => (
            <g key={i} transform={`translate(${x + Math.sin(frame / 12 + i) * 5} ${y}) scale(${Math.min(1, age * 1.5) * 0.8})`}>
              <path d="M-14 -6 C-4 -22 16 -12 10 2 C4 16 -18 10 -10 -2 C-2 -12 14 -2 6 8" stroke="#3B5670" strokeWidth={6} fill="none" strokeLinecap="round" />
            </g>
          ))
        : null}
      {/* shadow on retina */}
      {shadow > 0 ? (
        <g opacity={shadow}>
          <ellipse cx={cx + R - 16} cy={ky} rx={10} ry={22} fill="#2B2B3A" />
          <path d={`M${kx + 14} ${ky} L${cx + R - 30} ${ky}`} stroke="#2B2B3A" strokeWidth={4} strokeDasharray="8 7" />
          <g transform={`translate(${cx + R + 10} ${ky - 58}) rotate(6)`}>
            <rect x={-52} y={-20} width={104} height={36} rx={10} fill={RED} stroke={INK} strokeWidth={5} />
            {T(0, 8, 20, 'BAYANG', 'white')}
          </g>
        </g>
      ) : null}
      {/* cornea and lens */}
      <path d={`M${cx - R + 20} ${cy - 60} Q${cx - R - 40} ${cy} ${cx - R + 20} ${cy + 60}`} fill="#E3F1FB" stroke={INK} strokeWidth={7} />
      <ellipse cx={cx - R + 40} cy={cy} rx={16} ry={44} fill="#F6E7B8" stroke={INK} strokeWidth={6} />
      <rect x={cx - R + 22} y={cy - 72} width={14} height={30} rx={5} fill="#5B8BD1" stroke={INK} strokeWidth={4} />
      <rect x={cx - R + 22} y={cy + 42} width={14} height={30} rx={5} fill="#5B8BD1" stroke={INK} strokeWidth={4} />
      {/* optic nerve */}
      <path d={`M${cx + R - 4} ${cy + 20} Q${cx + R + 30} ${cy + 40} ${cx + R + 40} ${cy + 90}`} stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d={`M${cx + R - 4} ${cy + 20} Q${cx + R + 30} ${cy + 40} ${cx + R + 40} ${cy + 90}`} stroke="#F2C2A2" strokeWidth={14} fill="none" strokeLinecap="round" />
      {age > 0.6 ? (
        <g transform={`translate(${70} ${70}) rotate(-8) scale(${Math.min(1, (age - 0.6) * 4)})`}>
          <circle r={44} fill="#FFD23F" stroke={INK} strokeWidth={6} />
          {T(0, 12, 34, '40+')}
        </g>
      ) : null}
    </svg>
  );
};

/** Eyeball as a wobbling water balloon full of clear jelly. */
export const JellyEyeBalloon: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const sx = 1 + Math.sin(frame / 5) * 0.04;
  const sy = 1 - Math.sin(frame / 5) * 0.04;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`translate(200 200) scale(${sx} ${sy})`}>
        {/* balloon tie */}
        <path d="M118 60 L150 50 L142 82 Z" fill="#CFE7FA" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <circle r={150} fill="#EAF6FF" stroke={INK} strokeWidth={8} opacity={0.95} />
        {/* jelly cubes inside */}
        {[
          [-70, 50, 0],
          [40, 80, 1],
          [70, -20, 2],
          [-30, -80, 3],
        ].map(([x, y, i]) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 20 + Math.sin(frame / 9 + i) * 8})`}>
            <rect x={-24} y={-24} width={48} height={48} rx={10} fill="rgba(160,210,245,0.55)" stroke="#7FB3DA" strokeWidth={4} />
            <path d="M-14 -14 L2 -14" stroke="white" strokeWidth={5} strokeLinecap="round" />
          </g>
        ))}
        {/* iris and pupil at front */}
        <circle cx={-40} cy={-10} r={58} fill="#6B9E5E" stroke={INK} strokeWidth={7} />
        <circle cx={-40} cy={-10} r={26} fill={INK} />
        <circle cx={-52} cy={-24} r={9} fill="white" />
        <path d="M-110 -100 Q-80 -130 -40 -132" stroke="white" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.9} />
      </g>
      {[
        [60, 340],
        [340, 330],
        [80, 80],
      ].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y + Math.sin(frame / 6 + i) * 4})`} d="M0 -16 Q12 0 0 10 Q-12 0 0 -16 Z" fill="#7FB8E8" stroke={INK} strokeWidth={4} />
      ))}
      <g transform="translate(200 378) rotate(-2)">
        <rect x={-96} y={-22} width={192} height={40} rx={12} fill="#3D7BD9" stroke={INK} strokeWidth={5} />
        {T(0, 8, 22, 'JELI JERNIH', 'white')}
      </g>
    </svg>
  );
};

/** Hourglass: age can't be stopped. */
export const Hourglass: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const t = (frame % 90) / 90;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={170} fill="#FFF3D6" />
      <rect x={110} y={50} width={180} height={24} rx={8} fill="#8B5A2B" stroke={INK} strokeWidth={6} />
      <rect x={110} y={326} width={180} height={24} rx={8} fill="#8B5A2B" stroke={INK} strokeWidth={6} />
      <path d="M130 74 L270 74 Q270 160 208 200 Q270 240 270 326 L130 326 Q130 240 192 200 Q130 160 130 74 Z" fill="#EAF6FF" stroke={INK} strokeWidth={7} />
      <path d={`M${150 + t * 30} ${110 + t * 60} L${250 - t * 30} ${110 + t * 60} Q228 170 200 196 Q172 170 ${150 + t * 30} ${110 + t * 60} Z`} fill="#F2B84B" />
      <path d="M200 198 L200 320" stroke="#F2B84B" strokeWidth={4} strokeDasharray="4 6" strokeDashoffset={-frame * 2} />
      <path d={`M140 322 Q200 ${322 - 40 - t * 50} 260 322 Z`} fill="#F2B84B" />
      <g transform="translate(320 110) rotate(8)">
        <rect x={-46} y={-22} width={92} height={40} rx={10} fill={RED} stroke={INK} strokeWidth={5} />
        {T(0, 8, 22, 'UMUR', 'white')}
      </g>
    </svg>
  );
};

/** Supplement bottle: nutrition yes, removing floaters no. */
export const NutriNotCure: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const tilt = Math.sin(frame / 12) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={175} fill="#F1ECFA" />
      <g transform={`translate(120 210) rotate(${tilt})`}>
        <rect x={-30} y={-120} width={60} height={30} rx={8} fill="white" stroke={INK} strokeWidth={6} />
        <rect x={-55} y={-92} width={110} height={190} rx={22} fill="white" stroke={INK} strokeWidth={7} />
        <rect x={-55} y={-40} width={110} height={90} fill="#5B3FA8" />
        <rect x={-55} y={-92} width={110} height={190} rx={22} fill="none" stroke={INK} strokeWidth={7} />
        {T(0, 0, 24, 'LUTEIN', 'white')}
        {T(0, 30, 14, 'NUTRISI MATA', '#FFD23F')}
      </g>
      {/* floater crossed out */}
      <g transform="translate(290 150)">
        <circle r={62} fill="white" stroke={INK} strokeWidth={6} />
        <path d="M-40 0 C-26 -18 -12 18 0 0 S26 -16 40 2" stroke="#3B5670" strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d="M-44 -44 L44 44" stroke={RED} strokeWidth={12} strokeLinecap="round" />
      </g>
      {/* nutrition tick */}
      <g transform="translate(290 290)">
        <circle r={50} fill="#2E9E5B" stroke={INK} strokeWidth={6} />
        <path d="M-22 0 L-6 16 L24 -16" stroke="white" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
};

/** Friendly doctor with stethoscope and an eye chart. */
export const EyeDoctor: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const nod = Math.sin(frame / 8) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={175} fill="#E5F3FB" />
      {/* eye chart */}
      <g transform="translate(320 150)">
        <rect x={-50} y={-80} width={100} height={150} rx={8} fill="white" stroke={INK} strokeWidth={6} />
        {T(0, -40, 36, 'E')}
        {T(0, -6, 22, 'F P')}
        {T(0, 20, 16, 'T O Z')}
        {T(0, 42, 12, 'L P E D')}
      </g>
      {/* body / coat */}
      <path d="M90 380 Q90 270 170 260 L230 260 Q270 270 270 380 Z" fill="white" stroke={INK} strokeWidth={7} />
      <path d="M180 262 L200 310 L220 262" fill="#7FB8E8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M150 280 Q140 330 170 340 Q190 344 194 320" stroke={INK} strokeWidth={6} fill="none" />
      <circle cx={194} cy={318} r={10} fill="#C0C0C8" stroke={INK} strokeWidth={5} />
      <rect x={226} y={300} width={30} height={20} rx={4} fill="#E5362F" />
      <path d="M241 304 L241 316 M235 310 L247 310" stroke="white" strokeWidth={4} />
      <g transform={`rotate(${nod} 180 190)`}>
        <circle cx={180} cy={190} r={58} fill="#F2C29B" stroke={INK} strokeWidth={7} />
        <path d="M122 184 Q124 124 182 124 Q238 126 238 180 Q222 150 182 150 Q148 152 122 184 Z" fill="#2B2220" stroke={INK} strokeWidth={5} />
        <circle cx={160} cy={194} r={14} fill="none" stroke={INK} strokeWidth={4} />
        <circle cx={200} cy={194} r={14} fill="none" stroke={INK} strokeWidth={4} />
        <path d="M174 194 L186 194" stroke={INK} strokeWidth={4} />
        <circle cx={160} cy={194} r={4} fill={INK} />
        <circle cx={200} cy={194} r={4} fill={INK} />
        <path d="M164 222 Q180 234 196 222" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(80 110) rotate(-8)">
        <rect x={-58} y={-22} width={116} height={40} rx={10} fill="#3D7BD9" stroke={INK} strokeWidth={5} />
        {T(0, 8, 20, 'JUMPA DOKTOR', 'white')}
      </g>
    </svg>
  );
};
