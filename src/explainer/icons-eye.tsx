import React from 'react';
import {interpolate} from 'remotion';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/*
 * Eye icons (Oxyenergy Lutein video): a big cartoon eye that can squint, go red and dry, with
 * floaters drifting past, plus a "blurry centre" vision card.
 */

const IRIS = '#7A4A2A';
const RED = '#E5362F';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/**
 * Big almond eye. squint 0..1 closes it to a slit, red 0..1 draws veins, dry shows cracked
 * pink rims, look = pupil offset in px.
 */
export const Eye: React.FC<{size?: number; squint?: number; red?: number; dry?: boolean; look?: number; bloodshot?: number}> = ({
  size = 420,
  bloodshot = 0,
  squint = 0,
  red = 0,
  dry = false,
  look = 0,
}) => {
  const {frame} = useT();
  // occasional blink
  const blinkPhase = frame % 96;
  const blink = blinkPhase < 6 ? interpolate(blinkPhase, [0, 3, 6], [0, 1, 0]) : 0;
  const open = Math.max(0.06, (1 - 0.72 * squint) * (1 - 0.94 * blink));
  const top = 130 - 112 * open;
  const bot = 130 + 112 * open;
  const almond = `M20 130 Q200 ${top - 40} 380 130 Q200 ${bot + 40} 20 130 Z`;
  return (
    <svg width={size} height={size * 0.68} viewBox="0 0 400 272" style={{overflow: 'visible'}}>
      <defs>
        <clipPath id="eyeclip">
          <path d={almond} />
        </clipPath>
      </defs>
      {/* brow */}
      <path
        d={`M70 ${top - 52 + squint * 30} Q200 ${top - 100 + squint * 40} 330 ${top - 46 + squint * 22}`}
        stroke={INK}
        strokeWidth={18}
        strokeLinecap="round"
        fill="none"
      />
      <path d={almond} fill={dry ? '#FFE9E6' : 'white'} />
      <g clipPath="url(#eyeclip)">
        {/* veins */}
        <g stroke={RED} strokeWidth={4} fill="none" strokeLinecap="round" opacity={red}>
          <path d="M28 130 Q70 120 95 100 M60 128 Q85 140 110 150" />
          <path d="M372 130 Q330 118 305 96 M340 132 Q318 146 292 158" />
          <path d="M40 132 Q60 150 84 160 M360 128 Q338 108 318 112" />
        </g>
        {/* bloodshot: pink-red sclera + thick branching veins */}
        <g opacity={bloodshot}>
          <path d={almond} fill="#F7A9A0" />
          <g stroke="#C81E1E" strokeWidth={7} fill="none" strokeLinecap="round">
            <path d="M24 130 Q60 112 92 96 L110 80 M70 112 L78 90" />
            <path d="M30 136 Q70 150 112 168 L128 186 M84 156 L80 178" />
            <path d="M376 130 Q340 112 308 94 L292 78 M330 106 L322 86" />
            <path d="M370 136 Q330 152 290 170 L276 188 M318 160 L324 182" />
            <path d="M120 70 Q128 96 124 112 M280 68 Q272 94 278 112" />
            <path d="M126 196 Q132 176 128 160 M274 196 Q268 176 272 160" />
          </g>
        </g>
        <circle cx={200 + look} cy={130} r={78} fill={INK} />
        <circle cx={200 + look} cy={130} r={70} fill={IRIS} />
        <circle cx={200 + look} cy={130} r={70} fill="none" stroke="#5A3418" strokeWidth={10} opacity={0.5} />
        <circle cx={200 + look} cy={130} r={32} fill={INK} />
        <circle cx={222 + look} cy={106} r={14} fill="white" />
        <circle cx={182 + look} cy={152} r={6} fill="white" opacity={0.8} />
        {/* eyelid skin when squinting */}
        <rect x={0} y={0} width={400} height={top + 8} fill={SKIN} />
        <rect x={0} y={bot - 8} width={400} height={272} fill={SKIN} />
      </g>
      <path d={almond} fill="none" stroke={dry ? RED : INK} strokeWidth={dry ? 7 : 9} strokeLinejoin="round" opacity={dry ? 0.85 : 1} />
      <path d={almond} fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" opacity={dry ? 0.6 : 0} />
      {/* lashes */}
      {[80, 130, 200, 270, 320].map((x, i) => {
        const t = (x - 20) / 360;
        const y = (1 - t) ** 2 * 130 + 2 * t * (1 - t) * (top - 40) + t ** 2 * 130 - 2;
        const dx = (x - 200) * 0.12;
        return <path key={i} d={`M${x} ${y + 4} L${x + dx} ${y - 26}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />;
      })}
    </svg>
  );
};

/** Dark specks and squiggles drifting slowly across (floaters). o = overall opacity. */
export const Floaters: React.FC<{w: number; h: number; o: number}> = ({w, h, o}) => {
  const {frame} = useT();
  const items = [
    {x: 0.1, y: 0.18, k: 'dot', s: 22},
    {x: 0.82, y: 0.12, k: 'worm', s: 1},
    {x: 0.9, y: 0.7, k: 'dot', s: 16},
    {x: 0.05, y: 0.75, k: 'worm', s: 0.8},
    {x: 0.5, y: 0.02, k: 'dot', s: 13},
    {x: 0.62, y: 0.9, k: 'ring', s: 20},
    {x: 0.28, y: 0.92, k: 'dot', s: 11},
  ];
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} opacity={o}>
      {items.map((it, i) => {
        const dx = Math.sin(frame / 40 + i) * 18;
        const dy = Math.cos(frame / 55 + i * 2) * 12 + frame * 0.25 * (i % 2 ? 1 : -1) * 0.3;
        const x = it.x * w + dx;
        const y = it.y * h + dy;
        if (it.k === 'dot') return <circle key={i} cx={x} cy={y} r={it.s} fill="#4A4658" opacity={0.75} />;
        if (it.k === 'ring')
          return <circle key={i} cx={x} cy={y} r={it.s} fill="none" stroke="#4A4658" strokeWidth={6} opacity={0.6} />;
        return (
          <path
            key={i}
            transform={`translate(${x} ${y}) scale(${it.s}) rotate(${Math.sin(frame / 30 + i) * 20})`}
            d="M-40 0 Q-25 -18 -10 0 T20 0 T50 -4"
            stroke="#4A4658"
            strokeWidth={8}
            strokeLinecap="round"
            fill="none"
            opacity={0.65}
          />
        );
      })}
    </svg>
  );
};

/** Little stress/pain lines next to a squinting eye. */
export const PainLines: React.FC<{p: number}> = ({p}) => (
  <svg width={90} height={120} viewBox="0 0 90 120" style={{overflow: 'visible', opacity: p}}>
    {[0, 1, 2].map((i) => (
      <path
        key={i}
        d={`M10 ${20 + i * 38} L${10 + 60 * p} ${10 + i * 44}`}
        stroke={RED}
        strokeWidth={10}
        strokeLinecap="round"
      />
    ))}
  </svg>
);

/**
 * Vision card: a face and lines of text, with a grey blur spot growing over the centre
 * (blur 0..1).
 */
export const BlurCenter: React.FC<{blur: number; size?: number}> = ({blur, size = 470}) => (
  <svg width={size} height={size * 0.86} viewBox="0 0 470 404" style={{overflow: 'visible'}}>
    <defs>
      <filter id="bc-soft" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation={26} />
      </filter>
      <filter id="bc-blur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation={9 * blur} />
      </filter>
      <clipPath id="bc-clip">
        <rect x={14} y={14} width={442} height={376} rx={34} />
      </clipPath>
    </defs>
    <rect x={14} y={14} width={442} height={376} rx={34} fill="white" />
    <g clipPath="url(#bc-clip)">
      <g filter="url(#bc-blur)">
        {/* face */}
        <circle cx={235} cy={140} r={78} fill={SKIN} stroke={INK} strokeWidth={7} />
        <path d="M157 130 Q160 50 235 56 Q312 52 313 130 Q290 92 235 96 Q180 92 157 130 Z" fill="#3A2A22" />
        <circle cx={208} cy={146} r={9} fill={INK} />
        <circle cx={262} cy={146} r={9} fill={INK} />
        <path d="M210 180 Q235 198 260 180" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        {/* text lines */}
        {[262, 296, 330, 362].map((y, i) => (
          <rect key={i} x={60} y={y} width={i === 3 ? 220 : 350} height={14} rx={7} fill="#2C2A3A" opacity={0.75} />
        ))}
      </g>
      {/* grey smudge in the middle of the view */}
      <ellipse cx={235} cy={210} rx={170 * blur + 10} ry={150 * blur + 10} fill="#8E8A9C" opacity={0.85 * blur} filter="url(#bc-soft)" />
    </g>
    <rect x={14} y={14} width={442} height={376} rx={34} fill="none" stroke={INK} strokeWidth={9} />
    <text
      x={235}
      y={-12}
      textAnchor="middle"
      fontFamily={fontFamily}
      fontWeight={900}
      fontSize={34}
      fill={RED}
      opacity={interpolate(blur, [0.6, 1], [0, 1], clamp)}
    >
      ???
    </text>
  </svg>
);

/* ───────── retina cells: rods (tall) and cones (short, pointed); damaged ones crack and fade ───────── */

export const ConeRod: React.FC<{size?: number; damage?: number}> = ({size = 440, damage = 0}) => {
  const cells = Array.from({length: 9}, (_, i) => ({x: 40 + i * 40, cone: i % 2 === 1}));
  const broken = [1, 4, 6, 7];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <rect x={10} y={300} width={380} height={40} rx={14} fill="#F4A7A0" stroke={INK} strokeWidth={8} />
      {cells.map(({x, cone}, i) => {
        const hurt = broken.includes(i) ? damage : 0;
        const tilt = hurt * (i % 2 ? 14 : -12);
        const fill = cone ? '#F2A33A' : '#7B5BD6';
        return (
          <g key={i} transform={`rotate(${tilt} ${x} 300)`} opacity={1 - hurt * 0.55}>
            {cone ? (
              <path d={`M${x - 15} 300 L${x - 15} 200 Q${x} 150 ${x + 15} 200 L${x + 15} 300 Z`} fill={fill} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            ) : (
              <rect x={x - 13} y={110} width={26} height={190} rx={13} fill={fill} stroke={INK} strokeWidth={6} />
            )}
            <circle cx={x} cy={276} r={7} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
            {hurt > 0.05 ? (
              <path d={`M${x - 10} ${cone ? 215 : 150} L${x + 4} ${cone ? 235 : 175} L${x - 6} ${cone ? 250 : 200} L${x + 8} ${cone ? 268 : 230}`} stroke={INK} strokeWidth={4} fill="none" opacity={hurt} strokeLinecap="round" />
            ) : null}
          </g>
        );
      })}
      {/* labels */}
      <text x={60} y={80} fontFamily="sans-serif" fontWeight={900} fontSize={30} fill="#7B5BD6" stroke={INK} strokeWidth={1}>ROD</text>
      <text x={270} y={80} fontFamily="sans-serif" fontWeight={900} fontSize={30} fill="#F2A33A" stroke={INK} strokeWidth={1}>CONE</text>
    </svg>
  );
};

/**
 * Eye twitch: close-up eye whose lower lid flutters fast (twitch 0..1 = strength), with
 * zig-zag motion marks and a highlight circle under the eye.
 */
export const EyeTwitch: React.FC<{size?: number; twitch?: number}> = ({size = 600, twitch = 1}) => {
  const {frame} = useT();
  // bursts of fast flutter: on for ~14 frames, off for ~10
  const on = frame % 24 < 14 ? 1 : 0.15;
  const f = Math.sin(frame * 2.6) * 7 * twitch * on;
  const lidY = 196 + f;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* skin patch */}
      <rect x={10} y={40} width={380} height={320} rx={60} fill={SKIN} stroke={INK} strokeWidth={9} />
      {/* brow */}
      <path d="M90 72 Q200 40 310 76" stroke={INK} strokeWidth={16} strokeLinecap="round" fill="none" />
      {/* eye */}
      <path d={`M60 170 Q200 70 340 170 Q200 ${lidY + 34} 60 170 Z`} fill="white" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <clipPath id="twitchclip">
        <path d={`M60 170 Q200 70 340 170 Q200 ${lidY + 34} 60 170 Z`} />
      </clipPath>
      <g clipPath="url(#twitchclip)">
        <circle cx={200} cy={160} r={52} fill={INK} />
        <circle cx={200} cy={160} r={45} fill={IRIS} />
        <circle cx={200} cy={160} r={21} fill={INK} />
        <circle cx={216} cy={144} r={10} fill="white" />
      </g>
      {[100, 150, 200, 250, 300].map((x, i) => (
        <path key={i} d={`M${x} ${118 - (i === 2 ? 14 : i % 4 === 0 ? 0 : 10)} L${x + (x - 200) * 0.12} ${92 - (i === 2 ? 14 : i % 4 === 0 ? 0 : 10)}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      ))}
      {/* fluttering lower lid fold */}
      <path d={`M90 ${lidY + 22} Q200 ${lidY + 62} 310 ${lidY + 22}`} stroke="#C98F6A" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M120 ${lidY + 50} Q200 ${lidY + 80} 280 ${lidY + 50}`} stroke="#C98F6A" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
      {/* highlight circle under the eye */}
      <ellipse cx={200} cy={262} rx={120} ry={46} fill="none" stroke={RED} strokeWidth={7} strokeDasharray="16 12" opacity={twitch} />
      {/* zig-zag twitch marks */}
      <g stroke={RED} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={twitch * on}>
        <path d="M40 250 L58 238 L52 262 L72 250" />
        <path d="M360 250 L342 238 L348 262 L328 250" />
        <path d="M170 330 L184 316 L196 334 L210 318 L224 334" />
      </g>
    </svg>
  );
};
