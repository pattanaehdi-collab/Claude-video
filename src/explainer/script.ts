import type {ExplainerConfig} from './types';

/*
 * CURRENT EXPLAINER: Hana Femme hair removal cream.
 * Original script by Claude from the product facts only (the owner's first draft followed another
 * creator's video, so it was rewritten); owner added the slang lines and line 10.
 * STYLE 1: voice Sifupat with emotion tags, single take at 1.3x ("Hana Femme" spoken "Hana Fem");
 * male presenter. Intimate areas drawn only as symbols (curry puff, original grumpy chick, eggs).
 * No product footage yet: drawn tube as a placeholder.
 */
export const EXPLAINER: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/hana-femme/voiceover.mp3',
  captions: 'explainer/hana-femme/captions.json',

  scenes: [
    {
      text: 'BARU TIGA HARI|CUKUR KARIPAP|DAN ANGRY BIRD|DAH RASA|MACAM KAKTUS?',
      colors: {KARIPAP: 'orange', ANGRY: 'purple', BIRD: 'purple', KAKTUS: 'green'},
      marker: ['KAKTUS?'],
      visual: {type: 'illustration', name: 'hf-cactus'},
      visualScale: 1.25,
      glow: 'green',
      sfx: 'whoosh',
    },
    {
      text: 'SHAVER MEMANG|POTONG BULU|KAT PERMUKAAN JE|SEBAB TU DIA|CEPAT TIMBUL BALIK',
      colors: {PERMUKAAN: 'orange', CEPAT: 'red', TIMBUL: 'red'},
      marker: ['PERMUKAAN'],
      visual: {type: 'illustration', name: 'hf-surface'},
      visualScale: 1.25,
      glow: 'orange',
    },
    {
      text: 'DAHLAH KENA|ULANG CUKUR|KULIT PULA|JADI PEDIH|MERAH DAN|LAMA-LAMA|NAMPAK GELAP',
      colors: {PEDIH: 'red', MERAH: 'red', GELAP: 'purple'},
      marker: ['GELAP'],
      visual: {type: 'illustration', name: 'hf-irritate'},
      visualScale: 1.25,
      glow: 'red',
      sfx: 'click',
    },
    {
      text: 'CARA SENANG|KRIM BUANG BULU|HANA FEMME',
      colors: {HANA: 'pink', FEMME: 'pink'},
      marker: ['HANA', 'FEMME'],
      visual: {type: 'illustration', name: 'hf-tube'},
      visualScale: 1.25,
      glow: 'pink',
      sfx: 'ding',
    },
    {
      text: 'SAPU RASA SEJUK|TUNGGU LIMA MINIT|LEPAS TU LAP JE|BULU TANGGAL|SEKALI LALU',
      colors: {SEJUK: 'blue', LIMA: 'orange', MINIT: 'orange', TANGGAL: 'green'},
      marker: ['LIMA', 'MINIT'],
      visual: {type: 'illustration', name: 'hf-steps'},
      visualScale: 1.25,
      glow: 'pink',
      sfx: 'pop',
    },
    {
      text: 'DIA BANTU|LAMBATKAN BULU|TUMBUH JADI|LICIN TU TAHAN|LEBIH LAMA',
      colors: {LAMBATKAN: 'green', LICIN: 'green'},
      marker: ['LAMBATKAN'],
      visual: {type: 'illustration', name: 'hf-slow'},
      visualScale: 1.25,
      glow: 'green',
    },
    {
      text: 'ADA CENTELLA|ASIATICA YANG|LEMBUT UNTUK|KULIT SENSITIF|CAMPUR NIACINAMIDE|DAN GLYCERIN|KULIT RASA LEMBAP|TAK TEGANG',
      colors: {CENTELLA: 'green', ASIATICA: 'green', NIACINAMIDE: 'blue', GLYCERIN: 'purple', LEMBAP: 'blue'},
      visual: {type: 'illustration', name: 'hf-ingredients'},
      visualScale: 1.25,
      glow: 'green',
      sfx: 'sparkle',
    },
    {
      text: 'BAU ROSE PULA|WANGI SAMPAI|ORANG SEBELAH|PUN PERASAN',
      colors: {ROSE: 'pink', WANGI: 'pink'},
      marker: ['ROSE'],
      visual: {type: 'illustration', name: 'hf-rose'},
      visualScale: 1.25,
      glow: 'pink',
    },
    {
      text: 'KALAU GUNA SHAVER|NI SILAP HARIBULAN|BOLEH TERLUKA|KULIT TELUR|PUN TERKEPIT|SAKIT WEY',
      colors: {TERLUKA: 'red', TERKEPIT: 'red', SAKIT: 'red'},
      marker: ['SAKIT'],
      visual: {type: 'illustration', name: 'hf-ouch'},
      visualScale: 1.25,
      glow: 'red',
      sfx: 'boing',
    },
    {
      text: 'SATU BOTOL BAWAH|DUA PULUH|BAIK BELI TIGA|LAGI BERBALOI',
      colors: {DUA: 'green', PULUH: 'green', TIGA: 'orange', BERBALOI: 'green'},
      marker: ['TIGA'],
      visual: {type: 'illustration', name: 'hf-price'},
      visualScale: 1.25,
      glow: 'yellow',
      sfx: 'ding',
    },
    {
      text: 'MULA LICINKAN|KARIPAP DAN|ANGRY BIRD|KORANG DARI|SEKARANG',
      colors: {LICINKAN: 'green', KARIPAP: 'orange', ANGRY: 'purple', BIRD: 'purple'},
      marker: ['LICINKAN'],
      visual: {type: 'illustration', name: 'hf-smooth'},
      visualScale: 1.25,
      glow: 'green',
      sfx: 'sparkle',
    },
    {
      text: 'BEG KUNING ADA|KAT BAWAH TEKAN|SEBELUM HABIS STOK!',
      colors: {KUNING: 'yellow', HABIS: 'red'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'illustration', name: 'hf-cta'},
      visualScale: 1.25,
      label: 'BEG KUNING KAT BAWAH 👇',
      glow: 'yellow',
      sfx: 'pop',
    },
  ],
};
