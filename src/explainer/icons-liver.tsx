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
            const x = interpolate(p, [0, 1], [380, 230]);
            const y = 300 + Math.sin(p * 6 + i) * 12;
            return <circle key={i} cx={x} cy={y} r={11} fill="#8B7A55" stroke={INK} strokeWidth={4} opacity={interpolate(p, [0, 0.1, 0.85, 1], [0, 1, 1, 0])} />;
          })
        : null}
      <g transform={`translate(0 ${bob})`}>
        {/* vessels behind: inferior vena cava on top, portal vein / artery / bile duct below */}
        <path d="M150 40 L150 92" stroke="#4A78C8" strokeWidth={26} strokeLinecap="round" />
        <path d="M150 40 L150 92" stroke={INK} strokeWidth={34} strokeLinecap="round" opacity={0} />
        <rect x={137} y={28} width={26} height={66} rx={13} fill="#4A78C8" stroke={INK} strokeWidth={6} />
        <path d="M186 250 Q182 300 196 352" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d="M186 250 Q182 300 196 352" stroke="#4A78C8" strokeWidth={12} fill="none" strokeLinecap="round" />
        <path d="M206 244 Q212 296 230 348" stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d="M206 244 Q212 296 230 348" stroke="#E5362F" strokeWidth={9} fill="none" strokeLinecap="round" />
        {/* liver: big right lobe (viewer's left) tapering to the thin left lobe */}
        <path
          d="M26 160 Q30 82 128 66 Q250 50 352 96 Q392 114 374 138 Q336 178 272 204 Q226 224 198 262 Q174 300 128 302 Q56 296 34 236 Q22 200 26 160 Z"
          fill={LIVER}
          stroke={INK}
          strokeWidth={9}
          strokeLinejoin="round"
        />
        {/* darker underside */}
        <path d="M40 232 Q70 288 130 290 Q172 288 192 254 Q150 262 112 252 Q70 240 40 232 Z" fill={LIVER_DARK} opacity={0.75} />
        {/* falciform ligament between the lobes */}
        <path d="M232 62 Q226 140 206 236" stroke={LIVER_DARK} strokeWidth={7} fill="none" strokeLinecap="round" />
        {/* shine on the dome */}
        <path d="M70 120 Q110 86 170 82" stroke="#E98A84" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.85} />
        <path d="M262 84 Q300 90 330 106" stroke="#E98A84" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
        {/* gallbladder peeking under the edge */}
        <path d="M160 262 Q150 312 172 326 Q194 336 196 304 Q198 280 184 264 Z" fill="#7FBF5A" stroke={INK} strokeWidth={6} />
        {/* face */}
        {mood === 'happy' ? (
          <>
            <path d="M80 168 Q95 151 110 168" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M145 168 Q160 151 175 168" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M96 196 Q128 232 160 196 Z" fill="#5A1E1E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          </>
        ) : (
          <>
            <circle cx={95} cy={168} r={13} fill="#FFF" stroke={INK} strokeWidth={5} />
            <circle cx={160} cy={168} r={13} fill="#FFF" stroke={INK} strokeWidth={5} />
            <circle cx={96} cy={171 + droop * 3} r={6} fill={INK} />
            <circle cx={161} cy={171 + droop * 3} r={6} fill={INK} />
            {droop ? (
              <>
                <path d="M80 162 L110 166" stroke={INK} strokeWidth={7} strokeLinecap="round" />
                <path d="M145 166 L175 162" stroke={INK} strokeWidth={7} strokeLinecap="round" />
                <path d="M106 216 Q128 202 150 216" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
              </>
            ) : (
              <path d="M106 206 Q128 218 150 206" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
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
                  transform={`translate(${i ? 300 : 40} ${120 + p * 50})`}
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
