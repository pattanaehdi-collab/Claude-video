import React from 'react';
import {Composition, staticFile} from 'remotion';
import type {Caption} from '@remotion/captions';
import {Main} from './Main';
import {HEIGHT, WIDTH} from './safe-zone';
import type {MainProps, VideoMeta} from './types';
import {StillScene} from './scenes/StillScene';
import {scene01} from './scenes/scene01';
import {Biotin, BIOTIN_DURATION_MS} from './biotin/Biotin';
import {Lumgenic, LUMGENIC_DURATION_MS} from './lumgenic/Lumgenic';
import {Nenek, NENEK_DURATION_MS} from './nenek/Nenek';
import {Acne, ACNE_DURATION_MS} from './acne/Acne';
import {Janda, JANDA_DURATION_MS} from './janda/Janda';
import {Jaseu, JASEU_DURATION_MS} from './jaseu/Jaseu';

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
    id="Janda"
    component={Janda}
    width={WIDTH}
    height={HEIGHT}
    fps={30}
    durationInFrames={Math.ceil((JANDA_DURATION_MS / 1000) * 30)}
    defaultProps={{
      watermark: '@sifupat',
      disclaimer: 'Disclaimer ⚠️ dramatized for creative purpose. Individual result may vary.',
    }}
  />
  <Composition
    id="Acne"
    component={Acne}
    width={WIDTH}
    height={HEIGHT}
    fps={30}
    durationInFrames={Math.ceil((ACNE_DURATION_MS / 1000) * 30)}
    defaultProps={{
      watermark: '@sifupat',
      disclaimer: 'Disclaimer ⚠️ dramatized for creative purpose. Individual result may vary.',
    }}
  />
  <Composition
    id="Jaseu"
    component={Jaseu}
    width={WIDTH}
    height={HEIGHT}
    fps={30}
    durationInFrames={Math.ceil((JASEU_DURATION_MS / 1000) * 30)}
    defaultProps={{
      watermark: '@sifupat',
      disclaimer: 'Disclaimer ⚠️ dramatized for creative purpose. Individual result may vary.',
    }}
  />
  <Composition
    id="Nenek"
    component={Nenek}
    width={WIDTH}
    height={HEIGHT}
    fps={30}
    durationInFrames={Math.ceil((NENEK_DURATION_MS / 1000) * 30)}
    defaultProps={{
      watermark: '@sifupat',
      disclaimer: 'Disclaimer ⚠️ dramatized for creative purpose. Individual result may vary.',
    }}
  />
  <Composition
    id="Lumgenic"
    component={Lumgenic}
    width={WIDTH}
    height={HEIGHT}
    fps={30}
    durationInFrames={Math.ceil((LUMGENIC_DURATION_MS / 1000) * 30)}
    defaultProps={{
      watermark: '@sifupat',
      disclaimer: 'Disclaimer ⚠️ dramatized for creative purpose. Individual result may vary.',
    }}
  />
  <Composition
    id="Biotin"
    component={Biotin}
    width={WIDTH}
    height={HEIGHT}
    fps={30}
    durationInFrames={Math.ceil((BIOTIN_DURATION_MS / 1000) * 30)}
    defaultProps={{
      watermark: '@sifupat',
      disclaimer: 'Disclaimer ⚠️ dramatized for creative purpose. Individual result may vary.',
    }}
  />
  <Composition
    id="Scene01"
    component={StillScene}
    width={WIDTH}
    height={HEIGHT}
    fps={30}
    durationInFrames={Math.round((scene01.endMs / 1000) * 30)}
    defaultProps={scene01}
  />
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
  </>
);
