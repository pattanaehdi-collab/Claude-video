import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Pentavite Men's Multi, "signal pagi" / zinc version (pentavite-zink).
 * Script: the owner's own, rephrased by Claude without changing the meaning; "bro" removed,
 * "Pantavite" corrected to Pentavite (label: Pentavite Men's Multi).
 * STYLE 1: voice Sifupat with emotion tags, single take at 1.3x; male presenter.
 * Flags given to owner: "adik tabik" / "signal pagi" sexual innuendo; taurine has no approved energy
 * claim (zinc -> normal testosterone and B12 -> less tiredness are fine); 11 nutrients, 9 fruit &
 * veg extracts and halal must match the label.
 */
const CLIP = 'explainer/pentavite-zink/produk.mp4';

export const PENTAVITE_ZINK: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/pentavite-zink/voiceover.mp3',
  captions: 'explainer/pentavite-zink/captions.json',

  scenes: [
    {
      text: 'WAKTU MUDA DULU|BELUM SEMPAT|JAM LOCENG|BERBUNYI|ADIK DAH|BANGUN TABIK|DULU KAN?',
      colors: {MUDA: 'green', TABIK: 'orange'},
      visual: {type: 'illustration', name: 'pm-young'},
      visualScale: 1.25,
      glow: 'orange',
      sfx: 'whoosh',
    },
    {
      text: 'SEKARANG NI|PAGI PUN|SELALU SENYAP JE|JANGAN BUAT-BUAT|TAK TAHU',
      colors: {SENYAP: 'red'},
      visual: {type: 'illustration', name: 'pm-quiet'},
      visualScale: 1.25,
      glow: 'red',
    },
    {
      text: 'IKUT SAINS|AWAL PAGI LA|MASA HORMON|LELAKI PALING|TINGGI',
      colors: {AWAL: 'orange', PAGI: 'orange', TINGGI: 'green'},
      marker: ['TINGGI'],
      visual: {type: 'illustration', name: 'pm-peak'},
      visualScale: 1.25,
      glow: 'blue',
      sfx: 'click',
    },
    {
      text: 'TAPI BILA|STRES TAK|CUKUP TIDUR|MAKAN PUN|MAIN HENTAM|ZINK CEPAT|HABIS',
      colors: {STRES: 'red', TIDUR: 'red', HENTAM: 'red', ZINK: 'blue', HABIS: 'red'},
      marker: ['HABIS'],
      visual: {type: 'illustration', name: 'pm-zinc-leak'},
      visualScale: 1.25,
      glow: 'red',
    },
    {
      text: 'DAGING MERAH|DENGAN TIRAM|MEMANG BANYAK|ZINK TAPI|TAKKAN NAK|MAKAN SETIAP|PAGI',
      colors: {DAGING: 'red', MERAH: 'red', TIRAM: 'blue', ZINK: 'blue'},
      visual: {type: 'illustration', name: 'pm-steak'},
      visualScale: 1.25,
      glow: 'orange',
      sfx: 'boing',
    },
    {
      text: "CARA SENANG|AMBIL PENTAVITE|MEN'S DARI|AUSTRALIA",
      colors: {PENTAVITE: 'blue', "MEN'S": 'blue', AUSTRALIA: 'orange'},
      marker: ['PENTAVITE'],
      visual: {type: 'clip', src: CLIP, startFrom: 19.0, fullscreen: true, shiftX: -60},
      label: "PENTAVITE MEN'S MULTI",
      sfx: 'ding',
    },
    {
      text: 'KUNYAH SEBIJI|LEPAS SARAPAN',
      colors: {KUNYAH: 'green', SEBIJI: 'orange', SARAPAN: 'orange'},
      visual: {type: 'clip', src: CLIP, startFrom: 9.5, fullscreen: true, shiftX: -60},
      label: 'KUNYAH 1 LEPAS SARAPAN',
    },
    {
      text: 'HALAL RASA|BUAH PUN SEDAP|SIAP ADA|SEBELAS NUTRIEN|PENTING DENGAN|SEMBILAN EKSTRAK|BUAH DAN SAYUR',
      colors: {HALAL: 'green', SEDAP: 'orange', SEBELAS: 'orange', SEMBILAN: 'green'},
      marker: ['SEBELAS'],
      visual: {type: 'illustration', name: 'pm-perks'},
      visualScale: 1.25,
      glow: 'green',
    },
    {
      text: 'DARI SEGI|SAINS ZINK|BANTU KEKALKAN|HORMON NORMAL|B DUA BELAS|DENGAN TAURINE|BANTU BAGI|TENAGA',
      colors: {ZINK: 'blue', HORMON: 'blue', NORMAL: 'green', TAURINE: 'orange', TENAGA: 'orange'},
      marker: ['ZINK'],
      visual: {type: 'illustration', name: 'pm-tiles'},
      visualScale: 1.25,
      glow: 'blue',
    },
    {
      text: 'JANGAN TUNGGU|SIGNAL PAGI|HILANG TERUS|BARU NAK KALUT|ISI BALIK|BAHAN MENTAH|BADAN KAU|HARI NI',
      colors: {SIGNAL: 'red', HILANG: 'red', ISI: 'green', BALIK: 'green'},
      marker: ['ISI', 'BALIK'],
      visual: {type: 'illustration', name: 'pm-signal'},
      visualScale: 1.25,
      glow: 'green',
      sfx: 'impact',
    },
    {
      text: 'TEKAN BUTANG|KUNING KAT|BAWAH NI|SEKARANG',
      colors: {KUNING: 'yellow', SEKARANG: 'red'},
      marker: ['BUTANG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 18.5, fullscreen: true, shiftX: -60},
      label: 'TEKAN BUTANG KUNING 👇',
      sfx: 'pop',
    },
  ],
};
