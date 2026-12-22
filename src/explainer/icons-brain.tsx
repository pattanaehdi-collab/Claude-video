import React from 'react';
import {interpolate} from 'remotion';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/*
 * Brain + muscle icons (Careleaf Shilajit v2, "dua minggu" timeline): a cartoon brain that can
 * focus (glow + target rays), take in O2 bubbles and clear a grey fog, and a flexing arm whose
 * muscle fibres repair and grow.
 */

const PINK = '#F4A7B9';
const PINK_DARK = '#D97A93';
const SHIRT = '#3B8FD9';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/**
 * Cartoon brain. focus 0..1 = glow + rays + smile, o2 0..1 = O2 bubbles flowing in,
 * fog 0..1 = grey cloud over it (1 = foggy), memory 0..1 = little lightbulb.
 */
export const Brain: React.FC<{size?: number; focus?: number; o2?: number; fog?: number; dopamine?: number}> = ({
  size = 600,
  focus = 0,
  o2 = 0,
  fog = 0,
  dopamine = 0,
}) => {
  const {frame} = useT();
  const pulse = 1 + Math.sin(frame / 6) * 0.015 * focus;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* focus rays */}
      <g opacity={focus} stroke="#FFC933" strokeWidth={10} strokeLinecap="round">
        {Array.from({length: 10}).map((_, i) => {
          const a = (i / 10) * Math.PI * 2 + frame / 60;
          const r1 = 170;
          const r2 = 196 + Math.sin(frame / 5 + i) * 6;
          return <line key={i} x1={200 + Math.cos(a) * r1} y1={195 + Math.sin(a) * r1} x2={200 + Math.cos(a) * r2} y2={195 + Math.sin(a) * r2} />;
        })}
      </g>
      <circle cx={200} cy={195} r={160} fill="#FFE68A" opacity={0.35 * focus} />
      <g transform={`translate(200 195) scale(${pulse}) translate(-200 -195)`}>
        {/* stem */}
        <path d="M200 280 Q206 320 196 350" stroke={PINK_DARK} strokeWidth={30} strokeLinecap="round" fill="none" />
        <path d="M200 280 Q206 320 196 350" stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.5} />
        {/* brain lobes */}
        <path
          d="M200 70 C150 50 100 70 92 116 C56 124 44 170 64 200 C44 232 66 278 110 282 C130 310 176 310 200 290
             C224 310 270 310 290 282 C334 278 356 232 336 200 C356 170 344 124 308 116 C300 70 250 50 200 70 Z"
          fill={PINK}
          stroke={INK}
          strokeWidth={9}
          strokeLinejoin="round"
        />
        {/* folds */}
        <g stroke={PINK_DARK} strokeWidth={7} fill="none" strokeLinecap="round">
          <path d="M200 74 L200 286" stroke={INK} strokeWidth={6} />
          <path d="M120 120 Q150 130 146 160 Q142 190 112 196" />
          <path d="M96 236 Q130 226 150 250" />
          <path d="M160 96 Q170 120 186 120" />
          <path d="M280 120 Q250 130 254 160 Q258 190 288 196" />
          <path d="M304 236 Q270 226 250 250" />
          <path d="M240 96 Q230 120 214 120" />
          <path d="M150 210 Q170 200 180 222" />
          <path d="M250 210 Q230 200 220 222" />
        </g>
        {/* face */}
        <ellipse cx={168} cy={186} rx={10} ry={focus > 0.5 ? 12 : 8} fill={INK} />
        <ellipse cx={232} cy={186} rx={10} ry={focus > 0.5 ? 12 : 8} fill={INK} />
        <circle cx={172} cy={182} r={3.5} fill="white" />
        <circle cx={236} cy={182} r={3.5} fill="white" />
        <path
          d={`M178 ${220} Q200 ${220 + 18 * (focus - fog * 0.8)} 222 ${220}`}
          stroke={INK}
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
        />
      </g>
      {/* O2 bubbles flowing in from the bottom left */}
      {o2 > 0
        ? Array.from({length: 5}).map((_, i) => {
            const t = ((frame + i * 14) % 70) / 70;
            const x = interpolate(t, [0, 1], [20 + i * 8, 150 + i * 22]);
            const y = interpolate(t, [0, 1], [380, 210 - i * 14]);
            return (
              <g key={i} opacity={o2 * interpolate(t, [0, 0.15, 0.8, 1], [0, 1, 1, 0])}>
                <circle cx={x} cy={y} r={22} fill="#CFEFFF" stroke={INK} strokeWidth={4} />
                <text x={x} y={y + 7} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={18} fill="#1F6FB2">
                  O₂
                </text>
              </g>
            );
          })
        : null}
      {/* dopamine sparkles */}
      {dopamine > 0
        ? [
            [330, 90],
            [70, 80],
            [350, 300],
          ].map(([x, y], i) => {
            const s = dopamine * (0.8 + 0.25 * Math.sin(frame / 4 + i * 2));
            return (
              <path
                key={i}
                transform={`translate(${x} ${y}) scale(${s})`}
                d="M0 -24 L6 -6 L24 0 L6 6 L0 24 L-6 6 L-24 0 L-6 -6 Z"
                fill="#FFD43B"
                stroke={INK}
                strokeWidth={4}
                strokeLinejoin="round"
              />
            );
          })
        : null}
      {/* fog */}
      {fog > 0.02 ? (
        <g opacity={fog}>
          {[
            [130, 150, 70],
            [220, 130, 80],
            [290, 180, 66],
            [170, 230, 76],
            [260, 250, 70],
            [100, 220, 56],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x + Math.sin(frame / 20 + i) * 8} cy={y} r={r} fill="#B9BEC8" opacity={0.85} />
          ))}
          <text x={200} y={208} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={34} fill="#6B7280">
            FOG
          </text>
        </g>
      ) : null}
    </svg>
  );
};

/**
 * Flexing arm (t-shirt sleeve). grow 0..1 = bicep size, repair 0..1 = cracked fibres heal into
 * fresh red fibres, defined = shine + definition lines.
 */
export const FlexArm: React.FC<{size?: number; grow?: number; repair?: number; defined?: number}> = ({
  size = 620,
  grow = 0,
  repair = 1,
  defined = 0,
}) => {
  const {frame} = useT();
  const g = 1 + 0.35 * grow;
  const bump = 70 * g;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* forearm up */}
      <path d="M268 250 L300 96" stroke={INK} strokeWidth={70} strokeLinecap="round" />
      <path d="M268 250 L300 96" stroke={SKIN} strokeWidth={56} strokeLinecap="round" />
      {/* fist */}
      <ellipse cx={304} cy={76} rx={44} ry={40} fill={SKIN} stroke={INK} strokeWidth={8} />
      <path d="M280 62 Q300 56 322 64 M276 82 Q298 76 324 84" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* upper arm with bicep */}
      <path
        d={`M70 300 Q60 ${250} 90 ${236} Q${170} ${236 - bump} ${250} ${214} Q290 232 290 264 Q280 300 230 304 Z`}
        fill={SKIN}
        stroke={INK}
        strokeWidth={9}
        strokeLinejoin="round"
      />
      {/* muscle fibres inside the bicep */}
      <g opacity={0.9}>
        {[0, 1, 2].map((i) => {
          const y = 250 - i * 14 * g;
          const broken = repair < 1 && i !== 1;
          const gap = broken ? (1 - repair) * 26 : 0;
          return (
            <g key={i} stroke={repair < 0.5 && broken ? '#C77B7B' : '#E5574B'} strokeWidth={8} strokeLinecap="round" fill="none">
              <path d={`M110 ${y + 10} Q150 ${y - 14 * g} ${170 - gap / 2} ${y - 18 * g}`} />
              <path d={`M${190 + gap / 2} ${y - 18 * g} Q220 ${y - 12 * g} 250 ${y + 4}`} />
            </g>
          );
        })}
      </g>
      {/* repair sparkles */}
      {repair > 0.05 && repair < 0.99
        ? [
            [180, 200],
            [150, 238],
          ].map(([x, y], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y - (g - 1) * 40}) scale(${0.6 + 0.3 * Math.sin(frame / 4 + i)})`}
              d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z"
              fill="#FFD43B"
              stroke={INK}
              strokeWidth={3}
            />
          ))
        : null}
      {/* definition + shine */}
      <g opacity={defined}>
        <path d={`M150 ${250 - 40 * g} Q170 ${236 - 60 * g} 200 ${236 - 56 * g}`} stroke="white" strokeWidth={10} strokeLinecap="round" fill="none" />
        <path d="M200 262 Q216 280 236 282" stroke="#C98F6A" strokeWidth={6} strokeLinecap="round" fill="none" />
        {[
          [120, 150],
          [240, 140],
        ].map(([x, y], i) => (
          <path
            key={i}
            transform={`translate(${x} ${y - (g - 1) * 50}) scale(${0.8 + 0.3 * Math.sin(frame / 5 + i)})`}
            d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z"
            fill="#FFD43B"
            stroke={INK}
            strokeWidth={4}
          />
        ))}
      </g>
      {/* t-shirt sleeve */}
      <path d="M30 230 Q60 222 92 232 L104 330 Q66 344 30 336 Z" fill={SHIRT} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {/* "otot +" growth arrow */}
      <g opacity={interpolate(grow, [0.3, 0.6], [0, 1], clamp)}>
        <path d="M60 170 L60 110 M44 128 L60 108 L76 128" stroke="#3DBE5A" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  );
};
