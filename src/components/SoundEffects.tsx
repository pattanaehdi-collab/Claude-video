import React from 'react';
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import type {SfxCue} from '../types';

export const SoundEffects: React.FC<{cues: SfxCue[]}> = ({cues}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {cues.map((c, i) => (
        <Sequence key={i} from={Math.max(0, Math.round((c.atMs / 1000) * fps))} layout="none">
          <Audio src={staticFile(`sfx/${c.sfx}.wav`)} volume={c.volume ?? 0.5} />
        </Sequence>
      ))}
    </>
  );
};
