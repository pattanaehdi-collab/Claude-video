import React, {useMemo} from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import type {Theme} from './theme';

/** Dark radial gradient + drifting, twinkling star dust + vignette. */
export const NeonBackground: React.FC<{theme: Theme; seed: string}> = ({theme, seed}) => {
  const frame = useCurrentFrame();
  const stars = useMemo(
    () =>
      new Array(110).fill(0).map((_, i) => ({
        x: random(`${seed}x${i}`) * 1080,
        y: random(`${seed}y${i}`) * 1920,
        r: 0.8 + random(`${seed}r${i}`) * 2.4,
        speed: 0.05 + random(`${seed}s${i}`) * 0.25,
        phase: random(`${seed}p${i}`) * Math.PI * 2,
      })),
    [seed],
  );
  const drift = Math.sin(frame / 90) * 40;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 120% 80% at ${50 + drift / 20}% 42%, ${theme.mid} 0%, ${theme.edge} 95%)`,
      }}
    >
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {stars.map((s, i) => {
          const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame / 8 + s.phase));
          return (
            <circle
              key={i}
              cx={s.x}
              cy={(s.y - frame * s.speed + 1920) % 1920}
              r={s.r}
              fill="white"
              opacity={tw * (s.r > 2.4 ? 0.9 : 0.55)}
            />
          );
        })}
      </svg>
      {/* soft colour haze */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${30 + drift / 4}% 70%, ${theme.glow}22 0%, transparent 45%)`,
        }}
      />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 220px 40px rgba(0,0,0,0.55)'}} />
    </AbsoluteFill>
  );
};
