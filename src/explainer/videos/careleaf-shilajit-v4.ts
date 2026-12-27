import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Careleaf Shilajit Gummies, fourth video (the owner's own script, word for word
 * except "Gamis" -> "Gummies"; line 1 and "hamster" by the owner; CTA from shilajit3).
 * STYLE 1, voice Sifupat with emotion tags, take 1, 1.3x. Lines 1-3: problem icon first, then the
 * ingredient (owner's request); line 1 uses a balloon (owner's request).
 * Flags given to owner: "hamster" (porn-site code word), "yang tidur boleh bangun / sikit boleh banyak"
 * (sexual innuendo), "cepat jatuh sakit" (immune claim), sale price must be real. Label (footage) shows
 * 1000MG, with Ashwagandha, sugar free, 60 gummies; Habbatussauda is NOT visible on the front label.
 */
const CLIP = 'explainer/careleaf-shilajit/produk.mp4';

export const CARELEAF_SHILAJIT_V4: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/shilajit4/voiceover.mp3',
  captions: 'explainer/shilajit4/captions.json',

  scenes: [
    {
      text: 'TING|JADI CAMNI|AMBIL SHILAJIT',
      colors: {TING: 'orange', SHILAJIT: 'orange'},
      marker: ['SHILAJIT'],
      visual: {type: 'illustration', name: 'balloon-shilajit'},
      glow: 'orange',
      sfx: 'ding',
    },
    {
      text: 'KALAU KORANG|TAK BOLEH BERHENTI|TENGOK HAMSTER|AMBIL ASHWAGANDHA',
      colors: {HAMSTER: 'red', ASHWAGANDHA: 'green'},
      marker: ['ASHWAGANDHA'],
      visual: {type: 'illustration', name: 'hamster-ashwa'},
      glow: 'green',
    },
    {
      text: 'KALAU BADAN|KORANG CEPAT PENAT|CEPAT JATUH SAKIT|AMBIL HABBATUSSAUDA',
      colors: {PENAT: 'red', SAKIT: 'red', HABBATUSSAUDA: 'green'},
      marker: ['HABBATUSSAUDA'],
      visual: {type: 'illustration', name: 'tired-sick-habba'},
      glow: 'green',
    },
    {
      text: 'MASALAHNYA|SEMUA BENDA-BENDA NI|BUKAN SENANG|NAK CARI|DAN MAHAL GUYS',
      colors: {SENANG: 'red', CARI: 'red', MAHAL: 'red'},
      marker: ['MAHAL'],
      visual: {type: 'illustration', name: 'hunt-pricy'},
      glow: 'red',
      sfx: 'boing',
    },
    {
      text: 'CARA MUDAH|KORANG AMBIL JE|SHILAJIT GUMMIES NI|SEBAB KESEMUA|BAHAN TADI TU|DAH ADA DALAM NI',
      colors: {MUDAH: 'green', SHILAJIT: 'orange', GUMMIES: 'orange'},
      marker: ['SHILAJIT', 'GUMMIES'],
      visual: {type: 'clip', src: CLIP, startFrom: 0.0, fullscreen: true, shiftX: -60},
      label: 'CARELEAF SHILAJIT GUMMIES',
      sfx: 'ding',
    },
    {
      text: 'YANG BIASA AMBIL|SHILAJIT RESIN|BAU MACAM TANAH|HAMIS|RASA PUN|TAK SEDAP',
      colors: {RESIN: 'orange', HAMIS: 'red', TAK: 'red', SEDAP: 'red'},
      visual: {type: 'illustration', name: 'resin-yuck'},
      glow: 'red',
    },
    {
      text: 'TAPI YANG|GUMMIES NI|MEMANG SEDAP',
      colors: {GUMMIES: 'orange', SEDAP: 'green'},
      marker: ['SEDAP'],
      visual: {type: 'illustration', name: 'yummy-gummy'},
      glow: 'green',
      sfx: 'pop',
    },
    {
      text: 'SEHARI CUKUP|KORANG AMBIL|DUA BIJI JE|AND THEN|DALAM NI CUKUP|UNTUK TIGA|PULUH HARI',
      colors: {DUA: 'orange', BIJI: 'orange', TIGA: 'green', PULUH: 'green', HARI: 'green'},
      visual: {type: 'clip', src: CLIP, startFrom: 2.0, fullscreen: true, shiftX: -60},
      label: '2 BIJI SEHARI • 30 HARI',
    },
    {
      text: 'BILA KONSISTEN|JANGAN PELIK TAU|KENAPA YANG TIDUR|TU DIA|BOLEH BANGUN',
      colors: {KONSISTEN: 'green', TIDUR: 'blue', BANGUN: 'green'},
      visual: {type: 'illustration', name: 'sleep-wake'},
      glow: 'blue',
    },
    {
      text: 'YANG SIKIT TU|DIA BOLEH BANYAK|AND THEN|FOKUS KORANG TU|DIA AKAN|MAKIN CLEAR',
      colors: {SIKIT: 'red', BANYAK: 'green', FOKUS: 'blue', CLEAR: 'blue'},
      visual: {type: 'illustration', name: 'gauge-focus'},
      glow: 'green',
    },
    {
      text: 'TAPI SATU|MASALAH DIA|HARGA SALE NI|DIA TAKKAN LAMA',
      colors: {SALE: 'red', LAMA: 'red'},
      marker: ['SALE'],
      visual: {type: 'illustration', name: 'sale-timer'},
      glow: 'red',
      sfx: 'impact',
    },
    {
      text: 'CUBA SEBOTOL DULU|TEKAN BEG KUNING|KAT BAWAH!',
      colors: {KUNING: 'yellow'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 4.0, fullscreen: true, shiftX: -60},
      label: 'LINK KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
