import type {StillSceneProps} from './StillScene';

// Scene 1: Farhan brings his wife back to Mak Senah.
// Voices (ElevenLabs eleven_v4): Farhan = Rizq Khalid, Mak Senah = Aisyah (Village Aunty), isteri = Nurin.
// Word timings come from the ElevenLabs generation, relative to each audio file.
export const scene01: StillSceneProps = {
  image: 'scene01/scene.png',
  imageSize: {width: 941, height: 1672},
  endMs: 11900,
  disclaimer: 'Disclaimer ⚠️ dramatized for creative purpose. Individual result may vary.',
  lines: [
    {
      speaker: 'Farhan',
      audio: 'scene01/l1.mp3',
      atMs: 0,
      trimMs: 100,
      // Seedance 2.5 Flash 720p clip, lip-synced to l1.mp3 (played muted; l1.mp3 is the audio)
      video: {src: 'scene01/v1.mp4', width: 720, height: 1280},
      focus: {x: 0.27, y: 0.17},
      scale: 1.6,
      pages: [2, 3, 2, 2],
      words: [
        {text: 'Mak', startMs: 160, endMs: 320},
        {text: 'Senah!', startMs: 440, endMs: 960},
        {text: 'Mak', startMs: 1200, endMs: 1360},
        {text: 'ambil', startMs: 1520, endMs: 1680},
        {text: 'balik', startMs: 1760, endMs: 1960},
        {text: 'anak', startMs: 2000, endMs: 2160},
        {text: 'bongsu', startMs: 2200, endMs: 2480},
        {text: 'mak', startMs: 2560, endMs: 2640},
        {text: 'ni!', startMs: 2720, endMs: 3200},
      ],
    },
    {
      speaker: 'Mak Senah',
      audio: 'scene01/l2.mp3',
      atMs: 3300,
      focus: {x: 0.89, y: 0.32},
      scale: 2.2,
      pages: [3, 2],
      words: [
        {text: 'Eh,', startMs: 80, endMs: 400},
        {text: 'kenapa', startMs: 560, endMs: 960},
        {text: 'datang', startMs: 1040, endMs: 1280},
        {text: 'tiba-tiba', startMs: 1360, endMs: 2000},
        {text: 'ni?', startMs: 2080, endMs: 2640},
      ],
    },
    {
      speaker: 'Isteri',
      audio: 'scene01/l3.mp3',
      atMs: 6100,
      trimMs: 500,
      focus: {x: 0.52, y: 0.32},
      scale: 2.1,
      pages: [2, 3, 1, 2, 1],
      words: [
        {text: 'Abang', startMs: 1560, endMs: 1840},
        {text: 'Farhan', startMs: 1920, endMs: 2160},
        {text: 'kata', startMs: 2200, endMs: 2560},
        {text: 'saya', startMs: 2640, endMs: 2880},
        {text: 'ni', startMs: 2960, endMs: 3040},
        {text: 'hodoh…', startMs: 3120, endMs: 4240},
        {text: 'muka', startMs: 4280, endMs: 4560},
        {text: 'penuh', startMs: 4600, endMs: 4960},
        {text: 'jerawat!', startMs: 5040, endMs: 6000},
      ],
    },
  ],
};
