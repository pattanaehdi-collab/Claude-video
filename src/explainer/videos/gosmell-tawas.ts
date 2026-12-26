import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: GoSmell "tawas" (the owner's own script, lightly reworded at their request;
 * CTA borrowed from the first GoSmell video). STYLE 1, voice Sifupat with emotion tags, take 2, 1.2x.
 * Flags given to owner: line 3 (dark armpit -> tawas) and line 4 (sweat -> tawas) are not on the
 * label; price "bawah RM15" and promo "beli 2 free 1" unverified. Roll-on drawn with no brand.
 */
const CLIP = 'explainer/gosmell/produk.mp4';

export const GOSMELL_TAWAS: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/gosmell-tawas/voiceover.mp3',
  captions: 'explainer/gosmell-tawas/captions.json',

  scenes: [
    {
      text: 'WEH JANGAN GUNA|DEODORANT ROLL|MACAM NI|KALAU KETIAK|KORANG DAH HITAM|ATAU BAU BADAN|KORANG KUAT',
      colors: {JANGAN: 'red', ROLL: 'red', HITAM: 'red', BAU: 'red'},
      marker: ['JANGAN'],
      visual: {type: 'illustration', name: 'rollon-dark-stink'},
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'SEBAB KALAU|BAU BADAN KUAT|PAKAI TAWAS',
      colors: {BAU: 'red', PAKAI: 'blue', TAWAS: 'blue'},
      marker: ['TAWAS'],
      visual: {type: 'illustration', name: 'stink-tawas'},
      glow: 'blue',
    },
    {
      text: 'KALAU KETIAK|HITAM BERKERAK|MACAM NI|PAKAI TAWAS',
      colors: {HITAM: 'red', BERKERAK: 'red', PAKAI: 'blue', TAWAS: 'blue'},
      marker: ['TAWAS'],
      visual: {type: 'illustration', name: 'dark-tawas'},
      glow: 'blue',
    },
    {
      text: 'KALAU KORANG|JENIS KUAT|BERPELUH PUN|PAKAI TAWAS',
      colors: {BERPELUH: 'blue', PAKAI: 'blue', TAWAS: 'blue'},
      marker: ['TAWAS'],
      visual: {type: 'illustration', name: 'sweat-tawas'},
      glow: 'blue',
    },
    {
      text: 'DULU SUSAH TAU|ORANG DULU-DULU|GUNA BATU TAWAS|BUAT DEODORANT|TU PUN|SUSAH NAK CARI',
      colors: {SUSAH: 'red', BATU: 'blue', TAWAS: 'blue', CARI: 'red'},
      visual: {type: 'illustration', name: 'old-rock-hard'},
      glow: 'orange',
    },
    {
      text: 'TAPI SEKARANG|SENANG DAH|TAWAS DAH ADA|DALAM BENTUK|SPRAY MACAM NI',
      colors: {SENANG: 'green', TAWAS: 'blue', SPRAY: 'orange'},
      marker: ['SPRAY'],
      visual: {type: 'clip', src: CLIP, startFrom: 5.5, fullscreen: true, shiftX: -60},
      label: 'GOSMELL SPRAY TAWAS',
      sfx: 'ding',
    },
    {
      text: 'BOTOL BESAR|MACAM NI|TAK SAMPAI|LIMA BELAS|RINGGIT PUN',
      colors: {BESAR: 'orange', LIMA: 'green', BELAS: 'green', RINGGIT: 'green'},
      visual: {type: 'clip', src: CLIP, startFrom: 16.0, fullscreen: true, shiftX: -60},
      label: 'BAWAH RM15',
      sfx: 'pop',
    },
    {
      text: 'ADA PROMO|LAGI NI|AMBIK DUA BOTOL|SELLER BAGI|SATU LAGI FREE',
      colors: {PROMO: 'orange', DUA: 'orange', SATU: 'green', FREE: 'green'},
      marker: ['FREE'],
      visual: {type: 'illustration', name: 'gs-promo'},
      glow: 'green',
      sfx: 'ding',
    },
    {
      text: 'BEG KUNING|ADA KAT|BAWAH NI|KALAU KORANG|TAK KLIK|KETIAK KORANG|BAU IKAN MASIN',
      colors: {KUNING: 'yellow', IKAN: 'red', MASIN: 'red'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 13.5, fullscreen: true, shiftX: -60},
      label: 'LINK KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
