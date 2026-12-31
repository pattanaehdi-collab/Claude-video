import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Pentavite Women's Multi, "simptom -> vitamin" version.
 * Line 1 kept from the first Pentavite Women video (owner's hook); each symptom is answered with a
 * vitamin in the product (iron, folic acid, B6, B12). Lines 10-11 are the owner's own words.
 * STYLE 1 with voice Nurin (female) and the female presenter; emotion tags, single take at 1.3x.
 * Flags given to owner: "bumper"/"gunung" innuendo; symptom lines are health claims (kept soft with
 * "mungkin"); the four vitamins, 14 nutrients and 9 fruit & veg must match the back label.
 */
const LABEL = 'explainer/pentavite-vitamin/produk-label.mp4';
const OPEN = 'explainer/pentavite-vitamin/produk-buka.mp4';

export const PENTAVITE_VITAMIN: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,
  presenterStyle: 'woman',

  voiceover: 'explainer/pentavite-vitamin/voiceover.mp3',
  captions: 'explainer/pentavite-vitamin/captions.json',

  scenes: [
    {
      text: 'BUMPER KORANG|DAH JATUH|MACAM NI?|GUNUNG PUN|DAH MELENDUT|MACAM NI?',
      colors: {JATUH: 'red', MELENDUT: 'red'},
      visual: {type: 'illustration', name: 'pw-bumper-gunung'},
      visualScale: 1.25,
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'BANGUN PAGI|DAH PENAT?|KORANG MUNGKIN|KURANG ZAT BESI',
      colors: {PENAT: 'red', ZAT: 'red', BESI: 'red'},
      marker: ['ZAT', 'BESI'],
      visual: {type: 'illustration', name: 'pv-fe'},
      visualScale: 1.25,
      glow: 'red',
      sfx: 'click',
    },
    {
      text: 'PERIOD TIAP|BULAN MUKA|PUCAT?|KORANG MUNGKIN|KURANG ASID FOLIK',
      colors: {PUCAT: 'red', ASID: 'green', FOLIK: 'green'},
      marker: ['ASID', 'FOLIK'],
      visual: {type: 'illustration', name: 'pv-folik'},
      visualScale: 1.25,
      glow: 'green',
      sfx: 'click',
    },
    {
      text: 'MOOD NAIK|TURUN?|KORANG MUNGKIN|KURANG VITAMIN|B ENAM',
      colors: {NAIK: 'green', 'TURUN?': 'red', B: 'orange', ENAM: 'orange'},
      marker: ['B', 'ENAM'],
      visual: {type: 'illustration', name: 'pv-b6'},
      visualScale: 1.25,
      glow: 'orange',
      sfx: 'click',
    },
    {
      text: 'TIDUR CUKUP|TAPI MASIH|LETIH?|KORANG MUNGKIN|KURANG VITAMIN|B DUA BELAS',
      colors: {'LETIH?': 'red', B: 'pink', DUA: 'pink', BELAS: 'pink'},
      marker: ['DUA', 'BELAS'],
      visual: {type: 'illustration', name: 'pv-b12'},
      visualScale: 1.25,
      glow: 'pink',
      sfx: 'click',
    },
    {
      text: 'TAPI TAKKAN NAK|TELAN PIL|ASING-ASING|HARI-HARI KAN?',
      colors: {'ASING-ASING': 'red', 'HARI-HARI': 'red'},
      visual: {type: 'illustration', name: 'pv-pills'},
      visualScale: 1.25,
      glow: 'orange',
      sfx: 'boing',
    },
    {
      text: "CARA SENANG|PENTAVITE WOMEN'S|MULTI",
      colors: {PENTAVITE: 'orange', "WOMEN'S": 'orange', MULTI: 'orange'},
      marker: ['PENTAVITE'],
      visual: {type: 'clip', src: LABEL, startFrom: 5.0, fullscreen: true, shiftX: -60},
      label: "PENTAVITE WOMEN'S MULTI",
      sfx: 'ding',
    },
    {
      text: 'ADA EMPAT|BELAS NUTRIEN|TERMASUK ZAT|BESI B ENAM|B DUA BELAS|DAN ASID FOLIK|SIAP DENGAN|SEMBILAN JENIS|BUAH DAN SAYUR',
      colors: {EMPAT: 'orange', BELAS: 'orange', NUTRIEN: 'orange', SEMBILAN: 'green', SAYUR: 'green'},
      marker: ['EMPAT', 'BELAS'],
      visual: {type: 'illustration', name: 'pv-14-veg'},
      visualScale: 1.25,
      glow: 'green',
    },
    {
      text: 'KUNYAH JE|SEHARI SEBIJI',
      colors: {KUNYAH: 'green', SEHARI: 'orange', SEBIJI: 'orange'},
      visual: {type: 'clip', src: OPEN, startFrom: 2.0, fullscreen: true, shiftX: -60},
      label: 'KUNYAH • 1 SEHARI',
    },
    {
      text: 'BAYANGKAN UMUR|DAH LIMA|PULUHAN TAPI|RAMAI PANGGIL|KORANG KAK|BUKAN MAK|CIK ATAU|NENEK|MESTI HAPPY|KAN?',
      colors: {LIMA: 'orange', PULUHAN: 'orange', KAK: 'green', NENEK: 'red', HAPPY: 'green'},
      marker: ['KAK'],
      visual: {type: 'illustration', name: 'pw-kak'},
      visualScale: 1.25,
      glow: 'green',
    },
    {
      text: 'BOLEH CUBA|MULTIVITAMIN WANITA NI|BEG KUNING|ADA KAT BAWAH',
      colors: {MULTIVITAMIN: 'orange', WANITA: 'orange', KUNING: 'yellow'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: LABEL, startFrom: 3.7, fullscreen: true, shiftX: -60},
      label: 'BEG KUNING KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
