import React from 'react';
import {interpolate} from 'remotion';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/*
 * Energy / zinc icons (Pentavite Men's Multi video): a man whose battery runs from flat to full,
 * a man flopped on the sofa after work, and a "ZINC" tank that drains to empty.
 */

const RED = '#E5362F';
const GREEN = '#3DBE5A';
const AMBER = '#F5A623';
const SWEAT = '#7CC6F2';
const SHIRT = '#3B8FD9';
const HAIR = '#2B2233';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const batteryColor = (lvl: number) => (lvl < 0.3 ? RED : lvl < 0.6 ? AMBER : GREEN);

/** Horizontal battery, fill 0..1. */
export const Battery: React.FC<{x: number; y: number; w: number; level: number}> = ({x, y, w, level}) => {
  const h = w * 0.48;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h * 0.22} fill="white" stroke={INK} strokeWidth={8} />
      <rect x={x + w} y={y + h * 0.3} width={w * 0.08} height={h * 0.4} rx={4} fill={INK} />
      <rect
        x={x + 10}
        y={y + 10}
        width={Math.max(0, (w - 20) * level)}
        height={h - 20}
        rx={h * 0.12}
        fill={batteryColor(level)}
      />
      {level < 0.2 ? (
        <text x={x + w / 2} y={y + h * 0.72} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={h * 0.6} fill={RED}>
          !
        </text>
      ) : null}
    </g>
  );
};

const Sweat: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 -16 C7 -5 11 2 11 7 A11 11 0 0 1 -11 7 C-11 2 -7 -5 0 -16 Z"
    fill={SWEAT}
    stroke={INK}
    strokeWidth={4}
  />
);

/**
 * Head-and-shoulders man with a battery over his head. energy 0 = slumped, droopy eyes, sweat,
 * flat red battery; energy 1 = upright, big grin, full green battery, lightning sparks.
 */
export const TiredMan: React.FC<{size?: number; energy?: number}> = ({size = 600, energy = 0}) => {
  const {frame} = useT();
  const e = Math.max(0, Math.min(1, energy));
  const tilt = (1 - e) * 14 + Math.sin(frame / 14) * (1 - e) * 2;
  const sag = (1 - e) * 26;
  const lid = 1 - e; // 1 = droopy
  const bob = e > 0.7 ? Math.sin(frame / 5) * 4 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <Battery x={130} y={8 + bob} w={130} level={0.08 + 0.92 * e} />
      {e > 0.7
        ? [
            [80, 70, -20],
            [318, 64, 20],
          ].map(([x, y, r], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y + bob}) rotate(${r})`}
              d="M6 -26 L-12 4 L2 4 L-6 28 L14 -4 L0 -4 Z"
              fill="#FFD43B"
              stroke={INK}
              strokeWidth={5}
              strokeLinejoin="round"
            />
          ))
        : null}
      <g transform={`translate(0 ${sag})`}>
        {/* shoulders + t-shirt */}
        <path
          d={`M40 400 Q40 ${300 + sag * 0.6} 200 ${290} Q360 ${300 + sag * 0.6} 360 400 Z`}
          fill={SHIRT}
          stroke={INK}
          strokeWidth={9}
          strokeLinejoin="round"
        />
        <path d="M165 292 Q200 326 235 292" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        {/* neck */}
        <rect x={176} y={250} width={48} height={50} fill={SKIN} stroke={INK} strokeWidth={8} />
        {/* head, tilts when tired */}
        <g transform={`rotate(${tilt} 200 250)`}>
          <ellipse cx={200} cy={180} rx={82} ry={92} fill={SKIN} stroke={INK} strokeWidth={9} />
          <path d="M118 170 Q112 92 200 86 Q290 88 284 170 Q262 124 200 122 Q140 124 118 170 Z" fill={HAIR} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          {/* ears */}
          <ellipse cx={116} cy={190} rx={12} ry={20} fill={SKIN} stroke={INK} strokeWidth={7} />
          <ellipse cx={284} cy={190} rx={12} ry={20} fill={SKIN} stroke={INK} strokeWidth={7} />
          {/* eyes */}
          {[168, 232].map((x, i) => (
            <g key={i}>
              <ellipse cx={x} cy={186} rx={14} ry={e > 0.7 ? 6 : 15} fill={e > 0.7 ? INK : 'white'} stroke={INK} strokeWidth={5} />
              {e <= 0.7 ? <circle cx={x} cy={192} r={7} fill={INK} /> : null}
              {/* droopy lid */}
              {e <= 0.7 ? (
                <path d={`M${x - 16} ${186 - 4 + lid * 8} L${x + 16} ${186 - 4 + lid * 8} L${x + 16} 170 L${x - 16} 170 Z`} fill={SKIN} stroke="none" />
              ) : null}
              {e <= 0.7 ? <path d={`M${x - 16} ${182 + lid * 8} L${x + 16} ${182 + lid * 8}`} stroke={INK} strokeWidth={5} strokeLinecap="round" /> : null}
              {/* eye bags */}
              <path d={`M${x - 12} ${208} Q${x} ${214} ${x + 12} ${208}`} stroke="#B98B6E" strokeWidth={4} fill="none" opacity={lid} />
            </g>
          ))}
          {/* brows */}
          <path d={`M150 ${160 - e * 8} L186 ${164 - e * 10 + lid * 6}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <path d={`M250 ${160 - e * 8} L214 ${164 - e * 10 + lid * 6}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          {/* mouth: frown -> grin */}
          {e > 0.7 ? (
            <path d="M160 222 Q200 268 240 222 Z" fill="#8C2B2B" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          ) : (
            <path d={`M172 ${238} Q200 ${238 - 18 * (0.5 - e)} 228 ${238}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
          )}
          {e < 0.5 ? <Sweat x={292} y={140} s={1.3} /> : null}
          {e < 0.3 ? <Sweat x={110} y={130} s={1} /> : null}
        </g>
      </g>
    </svg>
  );
};

/** Man flopped face-up on a sofa after work, Zzz floating up, flat battery. */
export const CouchMan: React.FC<{size?: number}> = ({size = 640}) => {
  const {frame} = useT();
  const breathe = Math.sin(frame / 18) * 3;
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 500 400" style={{overflow: 'visible'}}>
      {/* sofa */}
      <rect x={30} y={170} width={440} height={110} rx={30} fill="#C0533D" stroke={INK} strokeWidth={9} />
      <rect x={20} y={240} width={460} height={90} rx={24} fill="#D9694F" stroke={INK} strokeWidth={9} />
      <rect x={6} y={200} width={60} height={140} rx={24} fill="#C0533D" stroke={INK} strokeWidth={9} />
      <rect x={434} y={200} width={60} height={140} rx={24} fill="#C0533D" stroke={INK} strokeWidth={9} />
      <path d="M60 340 L50 372 M440 340 L450 372" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      {/* legs hanging over the right arm */}
      <path d="M300 226 L420 214 L470 268" stroke="#2F3A56" strokeWidth={36} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M300 226 L420 214 L470 268" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.4} />
      <ellipse cx={478} cy={286} rx={20} ry={12} fill={INK} />
      {/* body (work shirt) */}
      <path
        d={`M120 ${214 + breathe} Q210 ${178 + breathe} 310 ${206} L312 246 Q210 ${256} 122 250 Z`}
        fill="white"
        stroke={INK}
        strokeWidth={8}
        strokeLinejoin="round"
      />
      <path d="M180 200 L196 236 L212 200" stroke="#3B5BDB" strokeWidth={10} fill="none" strokeLinejoin="round" />
      {/* arm dangling to the floor */}
      <path d="M210 240 Q214 300 230 350" stroke="white" strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M210 240 Q214 300 230 350" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.35} />
      <circle cx={232} cy={360} r={14} fill={SKIN} stroke={INK} strokeWidth={6} />
      {/* head on the left arm rest */}
      <circle cx={88} cy={196} r={50} fill={SKIN} stroke={INK} strokeWidth={8} />
      <path d="M40 186 Q44 140 92 144 Q132 148 136 178 Q108 162 80 168 Q56 172 40 186 Z" fill={HAIR} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M70 202 L88 202 M100 200 L116 198" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={96} cy={226} rx={9} ry={7} fill="#8C2B2B" stroke={INK} strokeWidth={4} />
      {/* Zzz */}
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 20) % 60) / 60;
        return (
          <text
            key={i}
            x={130 + t * 60 + i * 6}
            y={130 - t * 90}
            fontFamily={fontFamily}
            fontWeight={900}
            fontSize={34 + i * 8}
            fill={INK}
            opacity={interpolate(t, [0, 0.2, 0.8, 1], [0, 1, 1, 0])}
          >
            Z
          </text>
        );
      })}
      <Battery x={300} y={40} w={120} level={0.06} />
    </svg>
  );
};

/** Glass tank labelled ZINC whose level drains from `from` to 0 (level 0..1), "Zn" bubbles inside. */
export const ZincTank: React.FC<{size?: number; level?: number; symbol?: string; label?: string}> = ({size = 560, level = 1, symbol = 'Zn', label = 'ZINC'}) => {
  const {frame} = useT();
  const l = Math.max(0, Math.min(1, level));
  const top = 80;
  const bottom = 360;
  const surf = bottom - (bottom - top) * l;
  const wave = Math.sin(frame / 6) * 5 * Math.min(1, l * 4);
  const empty = l < 0.08;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <defs>
        <clipPath id="zinctank">
          <rect x={92} y={top} width={216} height={bottom - top} rx={30} />
        </clipPath>
      </defs>
      {/* tank glass */}
      <rect x={92} y={top} width={216} height={bottom - top} rx={30} fill="#EEF4F8" />
      <g clipPath="url(#zinctank)">
        <path
          d={`M80 ${surf} Q140 ${surf - wave} 200 ${surf} Q260 ${surf + wave} 320 ${surf} L320 400 L80 400 Z`}
          fill="#9AA7B8"
        />
        <path d={`M80 ${surf} Q140 ${surf - wave} 200 ${surf} Q260 ${surf + wave} 320 ${surf}`} stroke="#C9D2DD" strokeWidth={8} fill="none" />
        {[
          [140, 0],
          [250, 25],
          [190, 45],
        ].map(([x, ph], i) => {
          const y = bottom - (((frame + ph) * 2.4) % (bottom - top));
          return y > surf + 18 ? (
            <g key={i}>
              <circle cx={x} cy={y} r={22} fill="white" stroke={INK} strokeWidth={4} opacity={0.9} />
              <text x={x} y={y + 8} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={20} fill={INK}>
                {symbol}
              </text>
            </g>
          ) : null;
        })}
      </g>
      <rect x={92} y={top} width={216} height={bottom - top} rx={30} fill="none" stroke={empty ? RED : INK} strokeWidth={10} />
      {/* gloss */}
      <path d={`M116 ${top + 30} L116 ${bottom - 40}`} stroke="white" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
      {/* lid */}
      <rect x={120} y={top - 34} width={160} height={36} rx={10} fill="#5F6B7A" stroke={INK} strokeWidth={8} />
      {/* label */}
      <rect x={128} y={186} width={144} height={58} rx={12} fill="white" stroke={INK} strokeWidth={6} />
      <text x={200} y={230} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={label.length > 5 ? 24 : 40} fill={INK}>
        {label}
      </text>
      {/* gauge ticks */}
      {[0.25, 0.5, 0.75].map((t) => (
        <path key={t} d={`M292 ${bottom - (bottom - top) * t} L308 ${bottom - (bottom - top) * t}`} stroke={INK} strokeWidth={5} />
      ))}
      {empty ? (
        <g>
          <rect x={250} y={top - 60} width={130} height={50} rx={12} fill={RED} stroke={INK} strokeWidth={6} transform="rotate(8 315 -35)" />
          <text x={315} y={top - 24} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={30} fill="white" transform="rotate(8 315 -35)">
            KOSONG
          </text>
        </g>
      ) : null}
    </svg>
  );
};

export const energyLevel = (ms: number, from: number, to: number, a: number, b: number) =>
  interpolate(ms, [from, to], [a, b], clamp);
