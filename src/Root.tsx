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

/** Voice-over driven: captions from the props' caption file, length = last word + 1 s. */
const calculateVoiceoverMetadata = async ({props}: {props: MainProps}) => {
  const captions = (await fetchJson<Caption[]>(props.captionsFile ?? 'captions.json')) ?? [];
  const fps = 30;
  const endMs = captions.length ? captions[captions.length - 1].endMs + 1000 : 10000;
  return {fps, durationInFrames: Math.ceil((endMs / 1000) * fps), props: {...props, captions}};
};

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
    {/* Velto product video: Style 2 + Rizq Khalid voice-over (ElevenLabs) */}
    <Composition
      id="VeltoStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1335}
      defaultProps={{
        ...defaultProps,
        planId: 'velto',
        audioSrc: 'vo/velto-rizq-take1.mp3',
        captionsFile: 'vo/velto-rizq-take1.captions.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* VTEAY Omega-3 video: Style 2 + Rizq Khalid voice-over take 1 (ElevenLabs) */}
    <Composition
      id="VteayStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1000}
      defaultProps={{
        ...defaultProps,
        planId: 'vteay',
        audioSrc: 'vo/vteay-rizq-take1.mp3',
        captionsFile: 'vo/vteay-rizq-take1.captions.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* K2 + D3 video: Style 2 + Rizq Khalid voice-over, take 1 at 1.2x (ElevenLabs) */}
    <Composition
      id="K2d3Style2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1450}
      defaultProps={{
        ...defaultProps,
        planId: 'k2d3',
        audioSrc: 'vo/k2d3-pendek-rizq-take1-hook1x.mp3',
        captionsFile: 'vo/k2d3-pendek-rizq-take1-hook1x.captions.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* Velto v2 "3 tempat bau": Style 2 + Rizq Khalid voice-over, take 1 at 1.2x (ElevenLabs) */}
    <Composition
      id="VeltoV2Style2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1350}
      defaultProps={{
        ...defaultProps,
        planId: 'velto2',
        audioSrc: 'vo/velto-v2-rizq-take1-1.2x.mp3',
        captionsFile: 'vo/velto-v2-rizq-take1-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* Sinocare M101: Style 2 + Rizq Khalid voice-over, take 1 at 1.2x (ElevenLabs) */}
    <Composition
      id="SinocareStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1300}
      defaultProps={{
        ...defaultProps,
        planId: 'sinocare',
        audioSrc: 'vo/sinocare-rizq-take1-1.2x.mp3',
        captionsFile: 'vo/sinocare-rizq-take1-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* VTEAY Magnesium "Abu! Kortisol tinggi": Style 2 + Aisyah voice-over, take 1 at 1.2x (ElevenLabs) */}
    <Composition
      id="MagnesiumStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1310}
      defaultProps={{
        ...defaultProps,
        planId: 'magnesium',
        audioSrc: 'vo/magnesium-aisyah-take1-1.2x.mp3',
        captionsFile: 'vo/magnesium-aisyah-take1-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* Careleaf Shilajit Gummies "Abang Hisyam": Style 2 + Aisyah voice-over, take 2 at 1.2x (ElevenLabs) */}
    <Composition
      id="ShilajitStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1105}
      defaultProps={{
        ...defaultProps,
        planId: 'shilajit',
        audioSrc: 'vo/shilajit-aisyah-take2-1.2x-loud.mp3',
        captionsFile: 'vo/shilajit-aisyah-take2-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* VTEAY Magnesium, women's version: Style 2 + Aisyah voice-over, take 1 at 1.2x (ElevenLabs) */}
    <Composition
      id="MagnesiumWanitaStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1396}
      defaultProps={{
        ...defaultProps,
        planId: 'magnesiumWanita',
        audioSrc: 'vo/mgw-aisyah-take1-1.2x.mp3',
        captionsFile: 'vo/mgw-aisyah-take1-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* VTEAY Magnesium "Haziq! Kortisol tinggi": Style 2 + Aisyah voice-over, take 1 at 1.2x (ElevenLabs) */}
    <Composition
      id="MagnesiumHaziqStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1320}
      defaultProps={{
        ...defaultProps,
        planId: 'magnesiumHaziq',
        audioSrc: 'vo/haziq-aisyah-take1-1.2x.mp3',
        captionsFile: 'vo/haziq-aisyah-take1-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* VTEAY Magnesium symptom version: Style 2 stickers + Aisyah voice-over, take 2 at 1.2x (ElevenLabs) */}
    <Composition
      id="MagnesiumSimptomStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1320}
      defaultProps={{
        ...defaultProps,
        planId: 'magnesiumSimptom',
        audioSrc: 'vo/mgs-aisyah-take2-1.2x.mp3',
        captionsFile: 'vo/mgs-aisyah-take2-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* Hillside Shilajit Gummies: Style 2 stickers + pictures, Aisyah voice-over take 2 at 1.2x (ElevenLabs) */}
    <Composition
      id="HillsideStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1600}
      defaultProps={{
        ...defaultProps,
        planId: 'hillside',
        audioSrc: 'vo/hillside-aisyah-take2-1.2x.mp3',
        captionsFile: 'vo/hillside-aisyah-take2-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* VTEAY Omega-3, hair angle: Style 2 stickers, Aisyah voice-over take 1 at 1.2x (ElevenLabs) */}
    <Composition
      id="OmegaRambutStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1560}
      defaultProps={{
        ...defaultProps,
        planId: 'omegaRambut',
        audioSrc: 'vo/omega-rambut-aisyah-take1-1.2x.mp3',
        captionsFile: 'vo/omega-rambut-aisyah-take1-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* VTEAY Magnesium softgels, punggung hook: Style 2 stickers, Aisyah voice-over at 1.2x (ElevenLabs) */}
    <Composition
      id="MagnesiumPunggungStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={930}
      defaultProps={{
        ...defaultProps,
        planId: 'magnesiumPunggung',
        audioSrc: 'vo/mgp-aisyah-1.2x.mp3',
        captionsFile: 'vo/mgp-aisyah-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* VTEAY Omega-3, common symptoms: Style 2 pictures + neon, Aisyah voice-over at 1.2x (ElevenLabs) */}
    <Composition
      id="OmegaSimptomStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={960}
      defaultProps={{
        ...defaultProps,
        planId: 'omegaSimptom',
        audioSrc: 'vo/omega-simptom-aisyah-1.2x.mp3',
        captionsFile: 'vo/omega-simptom-aisyah-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* Gentle Care Japanese balm: Style 2 photoreal pictures + neon, Aisyah voice-over at 1.2x (ElevenLabs) */}
    <Composition
      id="KrimGentleStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1100}
      defaultProps={{
        ...defaultProps,
        planId: 'krimGentle',
        audioSrc: 'vo/krim-aisyah-1.2x.mp3',
        captionsFile: 'vo/krim-aisyah-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* Gentle Care basuh pinggan: Style 2 photoreal pain/outcome pictures + product b-roll, Aisyah voice-over at 1.2x */}
    <Composition
      id="KrimPingganStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1070}
      defaultProps={{
        ...defaultProps,
        planId: 'krimPinggan',
        audioSrc: 'vo/kp-aisyah-1.2x.mp3',
        captionsFile: 'vo/kp-aisyah-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* Kitsui Belloss Fiber raya: Style 2 fruit comparisons + product b-roll, Aisyah voice-over at 1.2x (ElevenLabs) */}
    <Composition
      id="BellossFiberStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1760}
      defaultProps={{
        ...defaultProps,
        planId: 'bellossFiber',
        audioSrc: 'vo/belloss-aisyah-1.2x.mp3',
        captionsFile: 'vo/belloss-aisyah-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
    {/* Pentavite Collagen kendur: Style 2 symptom pictures + neon ingredient bottles, Aisyah voice-over at 1.2x (ElevenLabs) */}
    <Composition
      id="PentaviteKendurStyle2"
      component={Main2}
      width={WIDTH}
      height={HEIGHT}
      fps={30}
      durationInFrames={1100}
      defaultProps={{
        ...defaultProps,
        planId: 'pentaviteKendur',
        audioSrc: 'vo/pk-aisyah-1.2x.mp3',
        captionsFile: 'vo/pk-aisyah-1.2x.json',
      }}
      calculateMetadata={calculateVoiceoverMetadata}
    />
  </>
);
