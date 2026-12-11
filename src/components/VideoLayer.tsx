import React from 'react';
import {AbsoluteFill, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Zoom} from '../types';

export const VideoLayer: React.FC<{zooms: Zoom[]; src: string}> = ({zooms, src}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;

  let scale = 1;
  let origin = '50% 40%';
  for (const z of zooms) {
    if (ms < z.startMs - 50 || ms > z.endMs + 400) continue;
    const startF = (z.startMs / 1000) * fps;
    const endF = (z.endMs / 1000) * fps;
    const inP = spring({frame: frame - startF, fps, config: {damping: 14, stiffness: 180}});
    const outP = interpolate(frame, [endF, endF + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    scale = 1 + (z.scale - 1) * inP * (1 - outP);
    origin = `${z.originX ?? 50}% ${z.originY ?? 40}%`;
  }

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <AbsoluteFill style={{transform: `scale(${scale})`, transformOrigin: origin}}>
        <OffthreadVideo src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
