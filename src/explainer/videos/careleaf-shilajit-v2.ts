import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Careleaf Shilajit Gummies, second video ("dua minggu" timeline).
 * STYLE 1 (frame box + presenter), voice Sifupat, 1.3x. Script: the owner's, timeline part reworded into
 * everyday Malay at their request (meaning unchanged); "budak bawah 20 tahun" -> "lelaki bawah 30 tahun".
 * Risky lines flagged to the owner: muscle repair / growth, dopamine, oxygen to the brain, memory,
 * "tenaga mencanak". Not yet checked: "kemam sehari dua biji".
 * B-roll: the old Careleaf Shilajit footage (public/explainer/careleaf-shilajit/produk.mp4, 720x1280, 8 s,
 * front label throughout; about 3 s it turns slightly).
 *
 * Script shortened at the owner's request (~110 words).
 * VOICEOVER: Sifupat, 1.3x (public/explainer/shilajit-v2/voiceover.txt).
 */
const CLIP = 'explainer/careleaf-shilajit/produk.mp4';

export const CARELEAF_SHILAJIT_V2: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/shilajit-v2/voiceover.mp3',
  captions: 'explainer/shilajit-v2/captions.json',

  scenes: [
    {
      text: 'APA JADI KALAU|LELAKI BAWAH|TIGA PULUH TAHUN|AMALKAN SHILAJIT|DUA MINGGU?',
      colors: {SHILAJIT: 'orange', DUA: 'red', MINGGU: 'red'},
      visual: {type: 'image', src: 'explainer/shilajit-v2/hook.jpg', height: 870},
      glow: 'orange',
      sfx: 'whoosh',
    },
    {
      text: 'HARI PERTAMA|BADAN LEBIH BERTENAGA|SEBAB SERAP|MINERAL TINGGI|DALAM SHILAJIT',
      colors: {BERTENAGA: 'green', MINERAL: 'orange'},
      marker: ['HARI', 'PERTAMA'],
      visual: {type: 'illustration', name: 'energy-man'},
      label: 'HARI 1',
      glow: 'green',
    },
    {
      text: 'HARI KETIGA|OTAK LEBIH FOKUS|DAN INGATAN|MAKIN KUAT',
      colors: {FOKUS: 'orange', KUAT: 'green'},
      marker: ['HARI', 'KETIGA'],
      visual: {type: 'illustration', name: 'brain-focus'},
      label: 'HARI 3',
      glow: 'yellow',
    },
    {
      text: 'SEBAB SHILAJIT|BANTU SOKONG DOPAMIN|DAN ALIRAN OKSIGEN|KE OTAK',
      colors: {DOPAMIN: 'orange', OKSIGEN: 'blue'},
      visual: {type: 'illustration', name: 'brain-oxygen'},
      glow: 'blue',
    },
    {
      text: 'MINGGU PERTAMA|BADAN MULA BAIKI|SEL OTOT|YANG ROSAK',
      colors: {ROSAK: 'red'},
      marker: ['MINGGU', 'PERTAMA'],
      visual: {type: 'illustration', name: 'muscle-repair'},
      visualScale: 1.15,
      label: 'MINGGU 1',
      glow: 'red',
    },
    {
      text: 'OTOT BERTAMBAH|BADAN CEPAT PULIH',
      colors: {BERTAMBAH: 'green', PULIH: 'green'},
      visual: {type: 'illustration', name: 'muscle-grow'},
      visualScale: 1.15,
      glow: 'green',
    },
    {
      text: 'LEPAS DUA MINGGU|STAMINA MAKIN NAIK|SEBAB ASID FULVIK',
      colors: {STAMINA: 'green', NAIK: 'green', FULVIK: 'orange'},
      marker: ['DUA', 'MINGGU'],
      visual: {type: 'battery', from: 40, to: 100},
      label: 'MINGGU 2',
      glow: 'green',
    },
    {
      text: 'BRAIN FOG|MAKIN KURANG',
      colors: {FOG: 'gray'},
      visual: {type: 'illustration', name: 'brain-fog'},
      glow: 'blue',
    },
    {
      text: 'OTOT PUN NAMPAK|LEBIH TERBENTUK',
      colors: {TERBENTUK: 'green'},
      visual: {type: 'illustration', name: 'muscle-defined'},
      visualScale: 1.15,
      glow: 'orange',
    },
    {
      text: 'ATUK NENEK KITA|DULU AMBIL|SHILAJIT RESIN|BAU MACAM KAMBING|PAHIT TAK SEDAP',
      colors: {KAMBING: 'red', PAHIT: 'red'},
      visual: {type: 'emojiRow', items: ['👴', '🐐', '🤢']},
      glow: 'red',
    },
    {
      text: 'SEKARANG ADA|BENTUK GUMMIES|KEMAM SEHARI|DUA BIJI JE|INSYAALLAH ABANG RASA|LEBIH SHARP|TENAGA MENCANAK|BADAN LEBIH RINGAN',
      colors: {GUMMIES: 'orange', DUA: 'orange', SHARP: 'green', MENCANAK: 'green'},
      marker: ['GUMMIES'],
      visual: {type: 'clip', src: CLIP, startFrom: 0.0, fullscreen: true, shiftX: -60},
      label: 'CARELEAF SHILAJIT GUMMIES',
      sfx: 'ding',
    },
    {
      text: 'NAK BADAN|BERTENAGA?|BEG KUNING|ADA KAT BAWAH',
      colors: {BERTENAGA: 'green', KUNING: 'yellow'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 4.0, fullscreen: true, shiftX: -60},
      label: 'LINK KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
