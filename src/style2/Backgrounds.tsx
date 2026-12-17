import React, {useMemo} from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import type {Theme} from './theme';
import {NeonBackground} from './NeonBackground';

const W = 1080;
const H = 1920;

/** Big soft colour blobs that drift and breathe (an "aurora" / mesh gradient). */
const Blobs: React.FC<{colors: string[]; seed: string; speed?: number; opacity?: number}> = ({
  colors,
  seed,
  speed = 1,
  opacity = 0.55,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{filter: 'blur(90px)', opacity}}>
      {colors.map((c, i) => {
        const ph = random(`${seed}b${i}`) * Math.PI * 2;
        const t = (frame / 60) * speed;
        const x = 540 + Math.sin(t + ph) * 300 + (random(`${seed}bx${i}`) - 0.5) * 300;
        const y = 300 + i * (1300 / Math.max(1, colors.length - 1)) + Math.cos(t * 0.8 + ph) * 160;
        const r = 380 + 80 * Math.sin(t * 1.3 + ph);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x - r,
              top: y - r,
              width: r * 2,
              height: r * 2,
              borderRadius: '50%',
              background: c,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Animated film grain (SVG noise, new seed every 2 frames). */
const Grain: React.FC<{opacity: number}> = ({opacity}) => {
  const frame = useCurrentFrame();
  return (
    <svg width={W} height={H} style={{position: 'absolute', opacity, mixBlendMode: 'overlay'}}>
      <filter id={`grain${Math.floor(frame / 2)}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(frame / 2)} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width={W} height={H} filter={`url(#grain${Math.floor(frame / 2)})`} />
    </svg>
  );
};

/**
 * PROBLEM mood: warm dusty gradient, slow haze, film grain and tiny bacteria
 * drifting around. Feels a bit uncomfortable on purpose.
 */
export const ProblemBackground: React.FC<{theme: Theme; seed: string}> = ({theme, seed}) => {
  const frame = useCurrentFrame();
  const microbes = useMemo(
    () =>
      new Array(26).fill(0).map((_, i) => ({
        x: random(`${seed}mx${i}`) * W,
        y: random(`${seed}my${i}`) * H,
        r: 6 + random(`${seed}mr${i}`) * 14,
        ph: random(`${seed}mp${i}`) * Math.PI * 2,
        vx: (random(`${seed}mvx${i}`) - 0.5) * 0.6,
        vy: (random(`${seed}mvy${i}`) - 0.5) * 0.6,
      })),
    [seed],
  );
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 110% 75% at 50% 40%, ${theme.mid} 0%, ${theme.edge} 92%)`}}>
      <Blobs colors={[`${theme.glow}55`, '#3a1208', `${theme.glow}33`]} seed={`${seed}h`} speed={0.6} opacity={0.6} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {microbes.map((m, i) => {
          const x = (m.x + frame * m.vx + Math.sin(frame / 20 + m.ph) * 12 + W) % W;
          const y = (m.y + frame * m.vy + Math.cos(frame / 24 + m.ph) * 12 + H) % H;
          const rot = (frame * 1.5 + m.ph * 60) % 360;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`} opacity={0.28}>
              <ellipse rx={m.r} ry={m.r * 0.62} fill="none" stroke={theme.glow} strokeWidth={2} />
              <path d={`M${m.r} 0 q${m.r * 0.6} ${m.r * 0.4} ${m.r * 1.2} 0`} fill="none" stroke={theme.glow} strokeWidth={1.5} />
              <circle r={m.r * 0.18} cx={-m.r * 0.3} fill={theme.glow} />
            </g>
          );
        })}
      </svg>
      <Grain opacity={0.16} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 260px 90px rgba(0,0,0,0.7)'}} />
    </AbsoluteFill>
  );
};

/**
 * FRESH mood: brand green / mint aurora, rising bubbles, a few mint leaves and
 * soft light rays from the top. Clean and bright.
 */
export const FreshBackground: React.FC<{theme: Theme; seed: string}> = ({theme, seed}) => {
  const frame = useCurrentFrame();
  const bubbles = useMemo(
    () =>
      new Array(30).fill(0).map((_, i) => ({
        x: random(`${seed}x${i}`) * W,
        y: random(`${seed}y${i}`) * H,
        r: 5 + random(`${seed}r${i}`) * 20,
        speed: 0.8 + random(`${seed}s${i}`) * 2.2,
        ph: random(`${seed}p${i}`) * Math.PI * 2,
      })),
    [seed],
  );
  const leaves = useMemo(
    () =>
      new Array(7).fill(0).map((_, i) => ({
        x: random(`${seed}lx${i}`) * W,
        y: random(`${seed}ly${i}`) * H,
        s: 18 + random(`${seed}ls${i}`) * 18,
        ph: random(`${seed}lp${i}`) * Math.PI * 2,
      })),
    [seed],
  );
  const sway = Math.sin(frame / 50) * 6;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 120% 80% at 50% 35%, ${theme.mid} 0%, ${theme.edge} 95%)`}}>
      <Blobs colors={theme.blobs ?? [`${theme.glow}66`, '#0b3d2b', '#1fbf8f55', `${theme.glow}44`]} seed={`${seed}a`} speed={1} opacity={0.5} />
      {/* light rays from the top */}
      <AbsoluteFill
        style={{
          background: `repeating-conic-gradient(from ${200 + sway}deg at 50% -10%, rgba(255,255,255,0.07) 0deg 4deg, rgba(255,255,255,0) 4deg 13deg)`,
          maskImage: 'linear-gradient(180deg, black 0%, transparent 65%)',
          WebkitMaskImage: 'linear-gradient(180deg, black 0%, transparent 65%)',
        }}
      />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {bubbles.map((b, i) => {
          const y = (((b.y - frame * b.speed) % H) + H) % H;
          const x = b.x + Math.sin(frame / 18 + b.ph) * 14;
          return (
            <g key={i} opacity={0.55}>
              <circle cx={x} cy={y} r={b.r} fill="rgba(255,255,255,0.04)" stroke="rgba(200,255,240,0.55)" strokeWidth={1.6} />
              <circle cx={x - b.r * 0.35} cy={y - b.r * 0.35} r={b.r * 0.22} fill="rgba(255,255,255,0.7)" />
            </g>
          );
        })}
        {leaves.map((l, i) => {
          const y = (((l.y - frame * 0.7) % H) + H) % H;
          const x = l.x + Math.sin(frame / 30 + l.ph) * 30;
          const rot = Math.sin(frame / 25 + l.ph) * 40;
          return (
            theme.floaters === 'softgels' ? (
              <g key={`l${i}`} transform={`translate(${x} ${y}) rotate(${rot * 2}) scale(${l.s / 40})`} opacity={0.6}>
                <ellipse rx={30} ry={17} fill="rgba(255,196,64,0.22)" stroke="rgba(255,214,110,0.75)" strokeWidth={2} />
                <ellipse cx={-10} cy={-6} rx={9} ry={4} fill="rgba(255,255,230,0.6)" />
              </g>
            ) : (
              <path
                key={`l${i}`}
                transform={`translate(${x} ${y}) rotate(${rot}) scale(${l.s / 40})`}
                d="M-20 20 C-20 -4 -4 -18 20 -20 C20 4 4 20 -20 20 Z M-20 20 L8 -8"
                fill="rgba(93,255,184,0.12)"
                stroke="rgba(150,255,210,0.5)"
                strokeWidth={2}
              />
            )
          );
        })}
      </svg>
      <AbsoluteFill style={{boxShadow: 'inset 0 0 220px 50px rgba(0,0,0,0.5)'}} />
    </AbsoluteFill>
  );
};

/** Picks the background for a theme's mood. */
export const SceneBackground: React.FC<{theme: Theme; seed: string}> = ({theme, seed}) => {
  if (theme.mood === 'problem') return <ProblemBackground theme={theme} seed={seed} />;
  if (theme.mood === 'fresh') return <FreshBackground theme={theme} seed={seed} />;
  return <NeonBackground theme={theme} seed={seed} />;
};

/** Lab-screen overlay: fine grid, HUD corner brackets and a scan line sweeping down. */
export const LabGrid: React.FC<{color: string}> = ({color}) => {
  const frame = useCurrentFrame();
  const scanY = ((frame * 14) % (H + 400)) - 200;
  const corner = (x: number, y: number, dx: number, dy: number) => (
    <path d={`M${x} ${y + dy * 60} L${x} ${y} L${x + dx * 60} ${y}`} fill="none" stroke={color} strokeWidth={4} opacity={0.6} />
  );
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${color}1f 1px, transparent 1px), linear-gradient(90deg, ${color}1f 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          backgroundPosition: `0 ${(frame * 0.5) % 60}px`,
          maskImage: 'radial-gradient(ellipse 75% 60% at 50% 40%, black 30%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 60% at 50% 40%, black 30%, transparent 85%)',
        }}
      />
      {/* thin scan line with a faint trail */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          width: W,
          top: scanY - 90,
          height: 90,
          background: `linear-gradient(180deg, transparent, ${color}14)`,
          borderBottom: `1.5px solid ${color}77`,
          boxShadow: `0 2px 10px ${color}55`,
          maskImage: 'linear-gradient(90deg, transparent, black 15%, black 85%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, black 15%, black 85%, transparent)',
        }}
      />
      <svg width={W} height={H} style={{position: 'absolute', filter: `drop-shadow(0 0 6px ${color})`}}>
        {corner(80, 290, 1, 1)}
        {corner(1000, 290, -1, 1)}
        {corner(80, 1160, 1, -1)}
        {corner(1000, 1160, -1, -1)}
      </svg>
    </AbsoluteFill>
  );
};

/** Microscope lens: dark outside a glowing circle, with tick marks around the rim. */
export const Microscope: React.FC<{color: string; cx?: number; cy?: number; r?: number}> = ({
  color,
  cx = 540,
  cy = 690,
  r = 460,
}) => {
  const frame = useCurrentFrame();
  const ticks = new Array(48).fill(0).map((_, i) => (i / 48) * Math.PI * 2 + frame / 400);
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle ${r}px at ${cx}px ${cy}px, transparent 0%, transparent 92%, rgba(0,0,0,0.82) 100%)`,
        }}
      />
      <svg width={W} height={H} style={{position: 'absolute', filter: `drop-shadow(0 0 10px ${color})`}}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={5} opacity={0.8} />
        {ticks.map((a, i) => {
          const l = i % 4 === 0 ? 26 : 12;
          return (
            <line
              key={i}
              x1={cx + Math.cos(a) * (r - 6)}
              y1={cy + Math.sin(a) * (r - 6)}
              x2={cx + Math.cos(a) * (r - 6 - l)}
              y2={cy + Math.sin(a) * (r - 6 - l)}
              stroke={color}
              strokeWidth={2}
              opacity={0.6}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
