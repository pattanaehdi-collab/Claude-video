import React from 'react';
import {Composition, staticFile} from 'remotion';
import type {Caption} from '@remotion/captions';
import {Main} from './Main';
import {HEIGHT, WIDTH} from './safe-zone';
import type {MainProps, VideoMeta} from './types';
import {makeExplainer, type ExplainerProps} from './explainer/Explainer';
import {EXPLAINER} from './explainer/script';
import {CARELEAF_BIOTIN} from './explainer/videos/careleaf-biotin';
import {PENTAVITE} from './explainer/videos/pentavite';
import {BOOMDEAHDAH} from './explainer/videos/boomdeahdah';
import {VITACENSE} from './explainer/videos/vitacense';
import {LUTEIN} from './explainer/videos/lutein';
import {CARELEAF_SHILAJIT} from './explainer/videos/careleaf-shilajit';
import {OXYENERGY_PROBIOTIK} from './explainer/videos/oxyenergy-probiotik';
import {NATURESKEY_BIOTIN} from './explainer/videos/natureskey-biotin';
import {HKKA_MILKTHISTLE} from './explainer/videos/hkka-milkthistle';
import {OXYENERGY_LUTEIN_V2} from './explainer/videos/oxyenergy-lutein-v2';
import {PENTAVITE_MEN} from './explainer/videos/pentavite-men';
import {CARELEAF_SHILAJIT_V2} from './explainer/videos/careleaf-shilajit-v2';
import {NHF_MAGNESIUM} from './explainer/videos/nhf-magnesium';
import {CARELEAF_SHILAJIT_V3} from './explainer/videos/careleaf-shilajit-v3';
import {OXYENERGY_LUTEIN_V3} from './explainer/videos/oxyenergy-lutein-v3';
import {NHF_MAGNESIUM_TESTO} from './explainer/videos/nhf-magnesium-testo';
import {NHF_D3K2} from './explainer/videos/nhf-d3k2';
import {GOSMELL} from './explainer/videos/gosmell';
import {GOSMELL_TAWAS} from './explainer/videos/gosmell-tawas';
import {CARELEAF_SHILAJIT_V4} from './explainer/videos/careleaf-shilajit-v4';
import {CARELEAF_SHILAJIT_V5} from './explainer/videos/careleaf-shilajit-v5';
import {NHF_KORTISOL} from './explainer/videos/nhf-kortisol';
import {DRGUT_PROBIOTIK} from './explainer/videos/drgut';
import {PENTAVITE_KENDUR} from './explainer/videos/pentavite-kendur';
import {PENTAVITE_WOMEN} from './explainer/videos/pentavite-women';
import {PENTAVITE_KENDUR_NURIN} from './explainer/videos/pentavite-kendur-nurin';
import {PENTAVITE_VITAMIN} from './explainer/videos/pentavite-vitamin';
import {PENTAVITE_ZINK} from './explainer/videos/pentavite-zink';
import {LUTEIN_FLOATERS} from './explainer/videos/lutein-floaters';
import {PENTAVITE_GERAM} from './explainer/videos/pentavite-geram';
import {LUTEIN_QURAN} from './explainer/videos/lutein-quran';
import {BUBBLY_SOLAT} from './explainer/videos/bubbly-solat';
import {HANA_FEMME} from './explainer/videos/hana-femme';
import type {ExplainerConfig} from './explainer/types';
import {buildTimeline} from './explainer/timing';

/** Explainer videos: the current one (`script.ts`) plus finished ones kept for re-rendering. */
const EXPLAINER_CONFIGS: {id: string; config: ExplainerConfig}[] = [
  {id: 'Explainer', config: EXPLAINER},
  {id: 'Explainer-Careleaf', config: CARELEAF_BIOTIN},
  {id: 'Explainer-Pentavite', config: PENTAVITE},
  {id: 'Explainer-BoomDeAhDah', config: BOOMDEAHDAH},
  {id: 'Explainer-VitaCense', config: VITACENSE},
  {id: 'Explainer-Lutein', config: LUTEIN},
  {id: 'Explainer-Shilajit', config: CARELEAF_SHILAJIT},
  {id: 'Explainer-Probiotik', config: OXYENERGY_PROBIOTIK},
  {id: 'Explainer-BiotinNK', config: NATURESKEY_BIOTIN},
  {id: 'Explainer-MilkThistle', config: HKKA_MILKTHISTLE},
  {id: 'Explainer-LuteinV2', config: OXYENERGY_LUTEIN_V2},
  {id: 'Explainer-PentaviteMen', config: PENTAVITE_MEN},
  {id: 'Explainer-ShilajitV2', config: CARELEAF_SHILAJIT_V2},
  {id: 'Explainer-NHFMagnesium', config: NHF_MAGNESIUM},
  {id: 'Explainer-ShilajitV3', config: CARELEAF_SHILAJIT_V3},
  {id: 'Explainer-LuteinV3', config: OXYENERGY_LUTEIN_V3},
  {id: 'Explainer-NHFTesto', config: NHF_MAGNESIUM_TESTO},
  {id: 'Explainer-NHFD3K2', config: NHF_D3K2},
  {id: 'Explainer-GoSmell', config: GOSMELL},
  {id: 'Explainer-GoSmellTawas', config: GOSMELL_TAWAS},
  {id: 'Explainer-ShilajitV4', config: CARELEAF_SHILAJIT_V4},
  {id: 'Explainer-ShilajitV5', config: CARELEAF_SHILAJIT_V5},
  {id: 'Explainer-NHFKortisol', config: NHF_KORTISOL},
  {id: 'Explainer-DrGut', config: DRGUT_PROBIOTIK},
  {id: 'Explainer-PentaviteKendur', config: PENTAVITE_KENDUR},
  {id: 'Explainer-PentaviteWomen', config: PENTAVITE_WOMEN},
  {id: 'Explainer-PentaviteKendurNurin', config: PENTAVITE_KENDUR_NURIN},
  {id: 'Explainer-PentaviteVitamin', config: PENTAVITE_VITAMIN},
  {id: 'Explainer-PentaviteZink', config: PENTAVITE_ZINK},
  {id: 'Explainer-LuteinFloaters', config: LUTEIN_FLOATERS},
  {id: 'Explainer-PentaviteGeram', config: PENTAVITE_GERAM},
  {id: 'Explainer-LuteinQuran', config: LUTEIN_QURAN},
  {id: 'Explainer-BubblySolat', config: BUBBLY_SOLAT},
  {id: 'Explainer-HanaFemme', config: HANA_FEMME},
];
const EXPLAINERS = EXPLAINER_CONFIGS.map((e) => ({...e, component: makeExplainer(e.config)}));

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
    {EXPLAINERS.map(({id, config, component}) => (
      <Composition
        key={id}
        id={id}
        component={component}
        width={WIDTH}
        height={HEIGHT}
        fps={30}
        durationInFrames={300}
        defaultProps={{showSafeZone: false, captions: null} satisfies ExplainerProps}
        calculateMetadata={async ({props}) => {
          const captions = config.captions ? await fetchJson<Caption[]>(config.captions) : null;
          const timeline = buildTimeline(config, captions);
          const endMs = timeline[timeline.length - 1]?.endMs ?? 10000;
          return {durationInFrames: Math.ceil((endMs / 1000) * 30), props: {...props, captions}};
        }}
      />
    ))}
  </>
);
