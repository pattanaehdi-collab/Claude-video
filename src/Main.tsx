import React, {useMemo} from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {VideoLayer} from './components/VideoLayer';
import {Captions} from './components/Captions';
import {Graphics} from './components/Graphics';
import {SoundEffects} from './components/SoundEffects';
import {SafeZoneOverlay} from './components/SafeZoneOverlay';
import {resolvePlan} from './plan';
import type {MainProps} from './types';

export const Main: React.FC<MainProps> = ({showSafeZone, captions}) => {
  const {fps, durationInFrames} = useVideoConfig();
  const plan = useMemo(
    () => resolvePlan(captions, (durationInFrames / fps) * 1000),
    [captions, durationInFrames, fps],
  );
  return (
    <AbsoluteFill>
      <VideoLayer src="input.mp4" zooms={plan.zooms} />
      <Graphics plan={plan} />
      <Captions captions={captions} keywords={plan.keywords} />
      <SoundEffects cues={plan.sfx} />
      {showSafeZone ? <SafeZoneOverlay /> : null}
    </AbsoluteFill>
  );
};
