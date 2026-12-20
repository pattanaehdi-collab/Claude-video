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

/* ───────── man gulping from a water bottle; green bad-breath wisps can still come out ───────── */

const SKIN_M = '#F2C49B';

export const DrinkingMan: React.FC<{size?: number; drain?: number; stink?: number}> = ({size = 440, drain = 0, stink = 0}) => {
  const {frame} = useT();
  const t = frame / 30;
  const gulp = Math.sin(t * 9) * 2;
  const level = 1 - drain * 0.8; // water left in the bottle
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* shoulders + t-shirt */}
      <path d="M70 400 Q76 300 200 292 Q324 300 330 400 Z" fill="#3D7BE0" stroke={INK} strokeWidth={8} />
      <path d="M170 296 Q200 318 230 296" stroke={INK} strokeWidth={6} fill="none" />
      {/* neck */}
      <rect x={176} y={240} width={48} height={60} fill={SKIN_M} stroke={INK} strokeWidth={7} />
      {/* head, tilted back while drinking */}
      <g transform={`rotate(-14 200 170) translate(0 ${gulp})`}>
        <ellipse cx={200} cy={168} rx={78} ry={88} fill={SKIN_M} stroke={INK} strokeWidth={8} />
        <path d="M122 150 Q118 76 200 70 Q282 76 278 150 Q250 112 200 116 Q150 112 122 150 Z" fill="#2A211C" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <ellipse cx={122} cy={176} rx={12} ry={18} fill={SKIN_M} stroke={INK} strokeWidth={6} />
        {/* eyes squeezed shut */}
        <path d="M160 160 Q172 152 184 160" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M218 160 Q230 152 242 160" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M150 140 L180 146 M220 146 L250 140" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        {/* mouth around the bottle */}
        <ellipse cx={214} cy={214} rx={16} ry={12} fill="#7A2E2E" stroke={INK} strokeWidth={6} />
      </g>
      {/* bottle tipped into the mouth */}
      <g transform="translate(230 208) rotate(-128) scale(1.35)">
        <rect x={-6} y={-18} width={22} height={18} rx={3} fill="#3D7BE0" stroke={INK} strokeWidth={5} />
        <path d="M-2 0 L12 0 L22 26 L22 150 Q22 166 6 166 L4 166 Q-12 166 -12 150 L-12 26 Z" fill="#E8F6FF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <clipPath id="bottleWater">
          <path d="M-2 0 L12 0 L22 26 L22 150 Q22 166 6 166 L4 166 Q-12 166 -12 150 L-12 26 Z" />
        </clipPath>
        <rect x={-14} y={166 - 140 * level} width={40} height={140 * level} fill="#7CC6F2" clipPath="url(#bottleWater)" opacity={0.85} />
        <rect x={-12} y={70} width={34} height={36} fill="#FFFFFF" stroke={INK} strokeWidth={4} opacity={0.9} />
        <path d="M-4 40 L-4 140" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      </g>
      {/* arm: short sleeve, then bare forearm up to the hand on the bottle */}
      <path d="M300 330 Q326 270 296 206" stroke={INK} strokeWidth={36} fill="none" strokeLinecap="round" />
      <path d="M300 330 Q326 270 296 206" stroke={SKIN_M} strokeWidth={24} fill="none" strokeLinecap="round" />
      <path d="M262 318 Q300 300 336 330 L340 400 L270 400 Z" fill="#3D7BE0" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <circle cx={290} cy={196} r={24} fill={SKIN_M} stroke={INK} strokeWidth={6} />
      <path d="M276 186 Q290 180 304 188 M274 198 Q290 192 306 200" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* splash drops */}
      {[0, 1, 2].map((i) => {
        const p = (t * 1.6 + i / 3) % 1;
        return <circle key={i} cx={196 - p * 30 - i * 8} cy={232 + p * 50} r={6} fill="#7CC6F2" stroke={INK} strokeWidth={3} opacity={interpolate(p, [0, 0.2, 0.8, 1], [0, 1, 1, 0])} />;
      })}
      {/* bad-breath wisps still coming out */}
      {[0, 1, 2].map((i) => {
        const p = (t * 0.5 + i / 3) % 1;
        const x = 120 - i * 26 - p * 30;
        const y = 220 - p * 120;
        return (
          <path
            key={`s${i}`}
            d={`M${x} ${y} q-16 -18 0 -36 q16 -18 0 -36`}
            stroke="#7FB33D"
            strokeWidth={12}
            fill="none"
            strokeLinecap="round"
            opacity={stink * interpolate(p, [0, 0.2, 0.8, 1], [0, 0.9, 0.9, 0])}
          />
        );
      })}
    </svg>
  );
};
