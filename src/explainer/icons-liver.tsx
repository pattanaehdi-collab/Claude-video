import React from 'react';
import {interpolate} from 'remotion';
import {INK} from './theme';
import {useT} from './icons';

/*
 * Liver icons (Lemon Milk Thistle video): a cartoon liver with a face, drawn on a 400x400 box so it
 * can fill the Style 1 frame.
 *   work:  busy liver, sweat drops, little bits of "sisa" flowing in
 *   tired: drooping eyes, sweat, Zzz
 *   happy: smiling, sparkles
 */

const LIVER = '#C2504A';
const LIVER_DARK = '#A23E39';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Sparkle: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -30 Q5 -5 30 0 Q5 5 0 30 Q-5 5 -30 0 Q-5 -5 0 -30 Z" fill="#FFC83D" stroke={INK} strokeWidth={5} />
);

export const Liver: React.FC<{size?: number; mood?: 'work' | 'tired' | 'happy'}> = ({size = 440, mood = 'work'}) => {
  const {frame} = useT();
  const t = frame / 30;
  const bob = Math.sin(t * 3) * (mood === 'tired' ? 2 : 5);
  const droop = mood === 'tired' ? 1 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* bits of "sisa" flowing into the liver */}
      {mood === 'work'
        ? [0, 1, 2, 3, 4].map((i) => {
            const p = ((t * 0.6 + i / 5) % 1);
            const x = interpolate(p, [0, 1], [-10, 150]);
            const y = 330 + Math.sin(p * 6 + i) * 12;
            return <circle key={i} cx={x} cy={y} r={11} fill="#8B7A55" stroke={INK} strokeWidth={4} opacity={interpolate(p, [0, 0.1, 0.85, 1], [0, 1, 1, 0])} />;
          })
        : null}
      <g transform={`translate(0 ${bob})`}>
        {/* liver body: big right lobe, smaller left lobe */}
        <path
          d="M40 170 Q30 95 120 80 Q220 62 300 88 Q380 112 372 180 Q366 250 290 290 Q220 326 160 300 Q120 284 90 256 Q48 222 40 170 Z"
          fill={LIVER}
          stroke={INK}
          strokeWidth={9}
          strokeLinejoin="round"
        />
        <path d="M190 84 Q205 170 175 300" stroke={LIVER_DARK} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M95 120 Q130 104 165 108" stroke="#E98A84" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
        {/* gallbladder */}
        <path d="M220 290 Q232 330 214 342 Q196 350 192 326 Q190 306 204 292 Z" fill="#7FBF5A" stroke={INK} strokeWidth={6} />
        {/* face */}
        {mood === 'happy' ? (
          <>
            <path d="M220 175 Q235 158 250 175" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M290 175 Q305 158 320 175" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M232 205 Q270 245 308 205 Z" fill="#5A1E1E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          </>
        ) : (
          <>
            <circle cx={235} cy={178} r={13} fill="#FFF" stroke={INK} strokeWidth={5} />
            <circle cx={305} cy={178} r={13} fill="#FFF" stroke={INK} strokeWidth={5} />
            <circle cx={236} cy={181 + droop * 3} r={6} fill={INK} />
            <circle cx={306} cy={181 + droop * 3} r={6} fill={INK} />
            {droop ? (
              <>
                <path d="M220 172 L250 176" stroke={INK} strokeWidth={7} strokeLinecap="round" />
                <path d="M290 176 L320 172" stroke={INK} strokeWidth={7} strokeLinecap="round" />
                <path d="M245 228 Q270 214 295 228" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
              </>
            ) : (
              <path d="M248 218 Q270 228 292 218" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
            )}
          </>
        )}
        {/* sweat drops */}
        {mood !== 'happy'
          ? [0, 1].map((i) => {
              const p = (t * 0.8 + i * 0.5) % 1;
              return (
                <path
                  key={i}
                  transform={`translate(${i ? 352 : 92} ${120 + p * 50})`}
                  d="M0 -16 Q12 2 0 12 Q-12 2 0 -16 Z"
                  fill="#7CC6F2"
                  stroke={INK}
                  strokeWidth={4}
                  opacity={interpolate(p, [0, 0.2, 0.8, 1], [0, 1, 1, 0])}
                />
              );
            })
          : null}
      </g>
      {mood === 'tired'
        ? ['Z', 'Z', 'Z'].map((z, i) => {
            const p = (t * 0.5 + i / 3) % 1;
            return (
              <text key={i} x={330 + p * 40} y={80 - p * 60} fontFamily="sans-serif" fontWeight={900} fontSize={26 + i * 8} fill="#7B4BC4" stroke={INK} strokeWidth={1.5} opacity={interpolate(p, [0, 0.2, 0.8, 1], [0, 1, 1, 0], clamp)}>
                {z}
              </text>
            );
          })
        : null}
      {mood === 'happy' ? (
        <>
          <Sparkle x={40} y={70} s={0.9 + Math.sin(t * 4) * 0.1} />
          <Sparkle x={375} y={60} s={0.7 + Math.cos(t * 4) * 0.1} />
          <Sparkle x={380} y={300} s={0.8 + Math.sin(t * 5) * 0.1} />
        </>
      ) : null}
    </svg>
  );
};
