import React from 'react';
import {Composition, staticFile} from 'remotion';
import type {Caption} from '@remotion/captions';
import {Main} from './Main';
import {Main2} from './style2/Main2';
import {HEIGHT, WIDTH} from './safe-zone';
import type {MainProps, VideoMeta} from './types';

const fetchJson = async <T,>(file: string): Promise<T | null> => {
  try {
    const res = await fetch(staticFile(file));
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
};

const calculateMetadata = async ({props}: {props: MainProps}) => {
  const meta = await fetchJson<VideoMeta>('video-meta.json');
  const captions = (await fetchJson<Caption[]>('captions.json')) ?? [];
  const fps = 30;
  return {
    fps,
    durationInFrames: meta ? Math.floor(meta.durationInSeconds * fps) : 300,
    props: {...props, meta, captions},
  };
};

const defaultProps = {showSafeZone: false, captions: [], meta: null} satisfies MainProps;

export const Root: React.FC = () => (
  <>
    {/* Style 1: bold TikTok captions at the bottom, stickers, punch-in zooms */}
    <Composition
      id="Main"
      component={Main}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={300}
      defaultProps={defaultProps}
      calculateMetadata={calculateMetadata}
    />
    {/* Style 2: neon infographic (top karaoke captions, neon icons/pills, colour scenes) */}
    <Composition
      id="Style2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={300}
      defaultProps={defaultProps}
      calculateMetadata={calculateMetadata}
    />
  </>
);
