import type {ExplainerConfig} from './types';

/*
 * CURRENT EXPLAINER: GoSmell Natural Based Deodorant Spray 90ml ("batu tawas -> spray").
 * Brief from the owner's Kalodata session (top GoSmell video angle), script rewritten in casual
 * Malay with the owner; hook = original; CTA "bau ikan masin" is the owner's.
 * STYLE 1 (frame box + presenter), voice Sifupat with emotion tags, take emo1, pacing 1.2x
 * (owner asked 1.2x for this one).
 * Label (owner's footage): Water, Potassium Alum, Fragrance, Emulsifier & Preservative; directions:
 * spray on clean dry underarms, let dry before dressing; do not use after shave or broken skin.
 * 6 scents (owner's screenshot). NOT on label: "badan, kaki pun boleh" (owner kept it);
 * price "bawah RM15" unverified.
 */
const CLIP = 'explainer/gosmell/produk.mp4';

export const EXPLAINER: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/gosmell/voiceover.mp3',
  captions: 'explainer/gosmell/captions.json',

  scenes: [
    {
      text: 'WEH KORANG|TAU TAK|ORANG DULU-DULU|KALAU KETIAK BAU|DORANG PAKAI|BATU JE?',
      colors: {BAU: 'red', 'JE?': 'orange', BATU: 'blue'},
      marker: ['BATU', 'JE?'],
      visual: {type: 'illustration', name: 'stink-to-rock'},
      glow: 'blue',
      sfx: 'whoosh',
    },
    {
      text: 'SERIUS AKU|TAK TIPU|BATU TAWAS|NAMANYA',
      colors: {BATU: 'blue', TAWAS: 'blue'},
      marker: ['BATU', 'TAWAS'],
      visual: {type: 'illustration', name: 'alum-crystal'},
      glow: 'blue',
      sfx: 'boing',
    },
    {
      text: 'BASAHKAN SIKIT|GOSOK KAT KETIAK|SETTLE',
      colors: {BASAHKAN: 'blue', GOSOK: 'orange', SETTLE: 'green'},
      visual: {type: 'illustration', name: 'wet-rub-settle'},
      glow: 'green',
    },
    {
      text: 'YANG RAMAI|TAK TAU|PELUH TU|SEBENARNYA|TAK BAU PUN|BAKTERIA KAT KULIT|TU LA YANG|BUAT HAL',
      colors: {PELUH: 'blue', BAKTERIA: 'green', HAL: 'red'},
      marker: ['BAKTERIA'],
      visual: {type: 'illustration', name: 'sweat-bacteria'},
      glow: 'green',
    },
    {
      text: 'TU PASAL PAGI|MANDI DAH WANGI|SAMPAI TENGAH HARI|BAU BALIK',
      colors: {WANGI: 'green', BAU: 'red', BALIK: 'red'},
      visual: {type: 'illustration', name: 'fresh-to-stink'},
      glow: 'red',
    },
    {
      text: 'TAPI TAKKAN LA|NAK BAWAK BATU|MASUK OFIS KAN?|MALU WOI',
      colors: {BATU: 'blue', MALU: 'red', WOI: 'red'},
      visual: {type: 'illustration', name: 'office-rock'},
      glow: 'orange',
      sfx: 'boing',
    },
    {
      text: 'HAA SEKARANG|DAH ADA SPRAY|NI GOSMELL|BOTOL DIA|SEMBILAN PULUH MIL',
      colors: {SPRAY: 'orange', GOSMELL: 'orange'},
      marker: ['GOSMELL'],
      visual: {type: 'clip', src: CLIP, startFrom: 14.0, fullscreen: true, shiftX: -60},
      label: 'GOSMELL 90ML',
      sfx: 'ding',
    },
    {
      text: 'SEMBUR JE|KAT KETIAK|BADAN|KAKI PUN BOLEH',
      colors: {KETIAK: 'orange', BADAN: 'orange', KAKI: 'orange'},
      visual: {type: 'illustration', name: 'spray-zones'},
      glow: 'blue',
    },
    {
      text: 'TUNGGU KERING KEJAP|LEPAS TU|BARU SARUNG BAJU',
      colors: {KERING: 'blue', BAJU: 'green'},
      visual: {type: 'illustration', name: 'dry-then-tee'},
      glow: 'blue',
    },
    {
      text: 'BAU DIA|ADA ENAM JENIS|HARGA PUN|TAK SAMPAI|LIMA BELAS RINGGIT',
      colors: {ENAM: 'orange', LIMA: 'green', BELAS: 'green', RINGGIT: 'green'},
      visual: {type: 'image', src: 'explainer/gosmell/6-bau.jpg', height: 560, anim: 'pop'},
      visualScale: 1.08,
      label: '6 BAU • BAWAH RM15',
      glow: 'orange',
      sfx: 'pop',
    },
    {
      text: 'KALAU KORANG TAK|KLIK BEG KUNING|KETIAK KORANG|BAU IKAN MASIN',
      colors: {KUNING: 'yellow', IKAN: 'red', MASIN: 'red'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 5.0, fullscreen: true, shiftX: -60},
      label: 'LINK KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
