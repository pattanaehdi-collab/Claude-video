import React from 'react';
import {AbsoluteFill, Sequence, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {SAFE, SAFE_RECT, HEIGHT} from '../safe-zone';
import type {EmojiBurst as Burst} from '../types';

const Particles: React.FC<{b: Burst; durationInFrames: number; seed: number}> = ({b, durationInFrames, seed}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const count = b.count ?? 10;
  const baseY = HEIGHT - SAFE.bottom - 220; // start just above the captions
  return (
    <AbsoluteFill>
      {Array.from({length: count}).map((_, i) => {
        const delay = Math.floor(random(`d${seed}-${i}`) * fps * 0.8);
        const f = frame - delay;
        if (f < 0) return null;
        const life = Math.min(durationInFrames - delay, fps * 1.6);
        const p = Math.min(1, f / life);
        // keep to the left / right edges so the centre (faces) stays clear
        const side = i % 2 === 0 ? 0 : 1;
        const x = SAFE_RECT.x + side * (SAFE_RECT.width - 200) + random(`x${seed}-${i}`) * 110;
        const rise = 200 + random(`r${seed}-${i}`) * 260;
        const y = baseY - rise * p;
        const sway = Math.sin((f / fps) * 6 + i) * 22;
        const size = 70 + random(`s${seed}-${i}`) * 50;
        const opacity = interpolate(p, [0, 0.1, 0.75, 1], [0, 1, 1, 0]);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x + sway,
              top: y,
              fontSize: size,
              opacity,
              transform: `scale(${interpolate(p, [0, 0.15], [0.3, 1], {extrapolateRight: 'clamp'})}) rotate(${sway / 2}deg)`,
            }}
          >
            {b.emoji}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const EmojiBursts: React.FC<{bursts: Burst[]}> = ({bursts}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {bursts.map((b, i) => {
        const from = Math.round((b.startMs / 1000) * fps);
        const d = Math.max(1, Math.round(((b.endMs - b.startMs) / 1000) * fps));
        return (
          <Sequence key={i} from={from} durationInFrames={d} layout="none">
            <Particles b={b} durationInFrames={d} seed={i} />
          </Sequence>
        );
      })}
    </>
  );
};
