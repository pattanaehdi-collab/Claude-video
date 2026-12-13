import React from 'react';
import {Composition, staticFile} from 'remotion';
import type {Caption} from '@remotion/captions';
import {Main} from './Main';
import {HEIGHT, WIDTH} from './safe-zone';
import type {MainProps, VideoMeta} from './types';
import {makeExplainer, type ExplainerProps} from './explainer/Explainer';
import {EXPLAINER} from './explainer/script';
import {buildTimeline} from './explainer/timing';

const Explainer = makeExplainer(EXPLAINER);

const fetchJson = async <T,>(file: string): Promise<T | null> => {
  try {
    const res = await fetch(staticFile(file));
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
};

export const Root: React.FC = () => (
  <>
    <Composition
      id="Main"
      component={Main}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={300}
      defaultProps={{showSafeZone: false, captions: [], meta: null} satisfies MainProps}
      calculateMetadata={async ({props}) => {
        const meta = await fetchJson<VideoMeta>('video-meta.json');
        const captions = (await fetchJson<Caption[]>('captions.json')) ?? [];
        const fps = 30;
        return {
          fps,
          durationInFrames: meta ? Math.floor(meta.durationInSeconds * fps) : 300,
          props: {...props, meta, captions},
        };
      }}
    />
    <Composition
      id="Explainer"
      component={Explainer}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={300}
      defaultProps={{showSafeZone: false, captions: null} satisfies ExplainerProps}
      calculateMetadata={async ({props}) => {
        const captions = EXPLAINER.captions ? await fetchJson<Caption[]>(EXPLAINER.captions) : null;
        const timeline = buildTimeline(EXPLAINER, captions);
        const endMs = timeline[timeline.length - 1]?.endMs ?? 10000;
        return {durationInFrames: Math.ceil((endMs / 1000) * 30), props: {...props, captions}};
      }}
    />
  </>
);
