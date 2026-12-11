import React, {useMemo} from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {VideoLayer} from './components/VideoLayer';
import {Captions} from './components/Captions';
import {Graphics} from './components/Graphics';
import {SoundEffects} from './components/SoundEffects';
import {SafeZoneOverlay} from './components/SafeZoneOverlay';
import {EmojiBursts} from './components/EmojiBurst';
import {MANUAL_PLAN, cleanWord, resolvePlan} from './plan';
import type {MainProps} from './types';

export const Main: React.FC<MainProps> = ({showSafeZone, captions: raw}) => {
  const {fps, durationInFrames} = useVideoConfig();
  const captions = useMemo(() => {
    const fixes = MANUAL_PLAN.wordFixes ?? {};
    return raw.map((c) => {
      const fix = fixes[cleanWord(c.text)];
      if (!fix) return c;
      const lead = c.text.match(/^\s*/)?.[0] ?? '';
      const trail = c.text.trim().match(/[.,!?]+$/)?.[0] ?? '';
      return {...c, text: lead + fix + trail};
    });
  }, [raw]);
  const plan = useMemo(
    () => resolvePlan(captions, (durationInFrames / fps) * 1000),
    [captions, durationInFrames, fps],
  );
  return (
    <AbsoluteFill>
      <VideoLayer src="input.mp4" zooms={plan.zooms} />
      <Graphics plan={plan} />
      <EmojiBursts bursts={plan.bursts ?? []} />
      <Captions captions={captions} keywords={plan.keywords} />
      <SoundEffects cues={plan.sfx} />
      {showSafeZone ? <SafeZoneOverlay /> : null}
    </AbsoluteFill>
  );
};
