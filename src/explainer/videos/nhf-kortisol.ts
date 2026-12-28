import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: NHF Magnesium, third video ("kortisol & insulin").
 * Script: owner's transcript shortened and rephrased by Claude; product lines kept as the owner wrote them.
 * STYLE 1, voice Sifupat with emotion tags, single take at 1.3x (53.8 s). Words from eleven_scribe_v1;
 * "N. H. F." merged to NHF.
 * Flags given to owner: Dr. Sapolsky named (real scientist, implied endorsement), "stress lagi bahaya
 * dari gula", "barulah kortisol turun", 6x absorption and L-Theanine/B6/D3 must be on the label, promo real.
 */
const CLIP = 'explainer/nhf-magnesium/produk.mp4';
const KAPSUL = 'explainer/nhf-magnesium/kapsul.mp4';

export const NHF_KORTISOL: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/nhf-kortisol/voiceover.mp3',
  captions: 'explainer/nhf-kortisol/captions.json',

  scenes: [
    {
      text: 'DOKTOR SAPOLSKY|HABISKAN TIGA|PULUH TAHUN|KAJI SATU|HORMON',
      colors: {TIGA: 'orange', PULUH: 'orange', TAHUN: 'orange', HORMON: 'red'},
      marker: ['HORMON'],
      visual: {type: 'illustration', name: 'kt-scientist'},
      glow: 'blue',
      sfx: 'whoosh',
    },
    {
      text: 'KALAU TERLEBIH|DIA BOLEH|ROSAKKAN INSULIN|KORANG',
      colors: {TERLEBIH: 'red', ROSAKKAN: 'red', INSULIN: 'blue'},
      marker: ['ROSAKKAN', 'INSULIN'],
      visual: {type: 'illustration', name: 'kt-insulin-broken'},
      glow: 'red',
      sfx: 'impact',
    },
    {
      text: 'SEBAB TU|ADA ORANG|DAH CUT|GULA PUN|BERAT BADAN|TETAP TAK TURUN',
      colors: {GULA: 'blue', TAK: 'red', TURUN: 'red'},
      visual: {type: 'illustration', name: 'kt-sugar-scale'},
      glow: 'red',
    },
    {
      text: 'HORMON TU|NAMA DIA|KORTISOL',
      colors: {KORTISOL: 'red'},
      marker: ['KORTISOL'],
      visual: {type: 'illustration', name: 'cortisol-up'},
      visualScale: 1.15,
      glow: 'red',
      sfx: 'boing',
    },
    {
      text: 'DIA NAIK BILA|TIDUR TAK CUKUP|STRESS|OTAK SERABUT',
      colors: {NAIK: 'red', TIDUR: 'blue', STRESS: 'orange', SERABUT: 'orange'},
      visual: {type: 'illustration', name: 'kt-sleep-stress'},
      glow: 'orange',
    },
    {
      text: 'SELAGI KORTISOL|TINGGI BADAN|SUKA SIMPAN|LEMAK|JADI MACAM NI|MACAM NI|LEPAS TU|MACAM NI',
      colors: {KORTISOL: 'red', TINGGI: 'red', LEMAK: 'orange'},
      marker: ['LEMAK'],
      visual: {type: 'illustration', name: 'kt-fat-three'},
      glow: 'orange',
      sfx: 'click',
    },
    {
      text: 'PANKREAS PULAK|TERPAKSA KERJA|KERAS PAM|INSULIN|SAMPAI PENAT',
      colors: {PANKREAS: 'red', INSULIN: 'blue', PENAT: 'red'},
      visual: {type: 'illustration', name: 'kt-pancreas'},
      glow: 'red',
    },
    {
      text: 'TU PASAL|LEPAS MAKAN JE|MENGANTUK|NAK BENDA MANIS',
      colors: {MENGANTUK: 'blue', MANIS: 'red'},
      visual: {type: 'illustration', name: 'kt-sleepy-sweet'},
      glow: 'blue',
    },
    {
      text: 'KALAU|BERULANG-ULANG|JADILAH INSULIN|RESISTANCE',
      colors: {INSULIN: 'red', RESISTANCE: 'red'},
      marker: ['INSULIN', 'RESISTANCE'],
      visual: {type: 'illustration', name: 'kt-insulin-lock'},
      glow: 'red',
      sfx: 'impact',
    },
    {
      text: 'STRESS NI|RUPANYA LAGI|BAHAYA DARI GULA',
      colors: {STRESS: 'red', BAHAYA: 'red', GULA: 'blue'},
      visual: {type: 'illustration', name: 'kt-stress-sugar'},
      glow: 'red',
    },
    {
      text: 'SO KURANGKAN|STRESS DULU|TIDUR CUKUP|JALAN KAKI|DUA PULUH MINIT|BAGI OTAK REHAT',
      colors: {KURANGKAN: 'green', TIDUR: 'blue', JALAN: 'green', MINIT: 'green', REHAT: 'green'},
      visual: {type: 'illustration', name: 'kt-tips'},
      glow: 'green',
      sfx: 'sparkle',
    },
    {
      text: 'TAPI KALAU|MALAM OTAK|MASIH LIGAT|SUSAH NAK LELAP|BADAN KORANG|PERLUKAN MAGNESIUM|GLYCINATE',
      colors: {LIGAT: 'red', LELAP: 'blue', MAGNESIUM: 'green', GLYCINATE: 'green'},
      marker: ['MAGNESIUM'],
      visual: {type: 'illustration', name: 'kt-nosleep-mg'},
      glow: 'green',
    },
    {
      text: 'NHF MAGNESIUM NI|PENYERAPAN ENAM|KALI LEBIH TINGGI|DARI MAGNESIUM|BIASA',
      colors: {NHF: 'green', MAGNESIUM: 'green', ENAM: 'orange', KALI: 'orange'},
      marker: ['ENAM', 'KALI'],
      visual: {type: 'clip', src: CLIP, startFrom: 5.5, fullscreen: true, shiftX: -60},
      label: 'NHF MAGNESIUM',
      sfx: 'ding',
    },
    {
      text: 'SIAP ADA|L-THEANINE|VITAMIN B6|DAN D3',
      colors: {'L-THEANINE': 'green', B6: 'orange', D3: 'orange'},
      visual: {type: 'clip', src: KAPSUL, startFrom: 3.0, fullscreen: true, shiftX: -60},
      label: 'L-THEANINE • B6 • D3',
    },
    {
      text: 'BADAN RILEKS|TIDUR LENA|BARULAH KORTISOL|TURUN',
      colors: {RILEKS: 'green', LENA: 'blue', KORTISOL: 'green', TURUN: 'green'},
      visual: {type: 'illustration', name: 'kt-calm-cortisol'},
      glow: 'green',
    },
    {
      text: 'SEBIJI SEHARI|DUA JAM|SEBELUM TIDUR|SEBOTOL ENAM|PULUH BIJI|TAHAN DUA BULAN',
      colors: {SEBIJI: 'orange', DUA: 'orange', ENAM: 'green', PULUH: 'green', BULAN: 'green'},
      visual: {type: 'clip', src: CLIP, startFrom: 3.0, fullscreen: true, shiftX: -60},
      label: '1 SEHARI • 60 BIJI • 2 BULAN',
    },
    {
      text: 'HARGA KAT|LINK BAWAH|TENGAH TURUN|PROMO HUJUNG|TAHUN',
      colors: {TURUN: 'red', PROMO: 'yellow', HUJUNG: 'yellow', TAHUN: 'yellow'},
      marker: ['PROMO'],
      visual: {type: 'clip', src: CLIP, startFrom: 0.0, fullscreen: true, shiftX: -60},
      label: 'PROMO HUJUNG TAHUN 👇',
      sfx: 'pop',
    },
  ],
};
