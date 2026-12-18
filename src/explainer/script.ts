import type {ExplainerConfig} from './types';

/*
 * CURRENT EXPLAINER: Careleaf Shilajit Gummies (1000mg, with Ashwagandha, sugar free, 60 gummies).
 * Audience: men. Owner's script, shortened to ~55 s at the owner's request; line 9 product name
 * fixed by the owner. Layout asked by the owner: black square frame + 2D presenter bottom-right.
 * Not yet checked against the back label: "80 mineral",
 * "Habbatussauda", "2 biji sehari".
 *
 * VOICEOVER (public/explainer/careleaf-shilajit/voiceover.txt):
 *   Ini low testosterone. Ini low testosterone. Dan ini pun low testosterone.
 *   Ramai lelaki tak perasan testosterone jatuh ni berkait rapat dengan stress harian dan badan kurang mineral penting.
 *   Buat dua tiga kerja, tidur tak cukup, makan banyak processed food.
 *   Badan cepat penat, mood swing, otot makin lembik.
 *   Ada satu mineral semula jadi yang ramai lelaki patut tahu, iaitu Shilajit.
 *   Shilajit ni kaya dengan asid fulvik dan lebih lapan puluh mineral.
 *   Mudah faham, dia bantu cas balik tenaga dalam sel badan korang.
 *   Ada kajian tunjuk Shilajit bantu sokong paras testosterone lelaki, bukan sekadar tenaga instant je.
 *   Paling senang, amalkan Careleaf Shilajit Gummies.
 *   Dalam ni ada sekali Ashwagandha dan Habbatussauda yang bantu kawal kortisol dan imun badan.
 *   Dulu orang makan Shilajit resin, tapi pahit, ramai tak boleh telan. Yang ni sedap.
 *   Kunyah dua biji sehari je. Sebotol enam puluh biji, tahan sebulan, dan halal.
 *   Nak jaga hormon dan tenaga jangka panjang, tengok link dekat bawah. Harga tengah turun sebab sale!
 */
const CLIP = 'explainer/careleaf-shilajit/produk.mp4';

export const EXPLAINER: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/careleaf-shilajit/voiceover.mp3',
  captions: 'explainer/careleaf-shilajit/captions.json',

  scenes: [
    {
      text: 'INI LOW|TESTOSTERONE',
      colors: {LOW: 'red', TESTOSTERONE: 'red'},
      visual: {type: 'illustration', name: 'man-boobs'},
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'INI LOW|TESTOSTERONE',
      colors: {LOW: 'red', TESTOSTERONE: 'red'},
      visual: {type: 'illustration', name: 'belly-fat'},
      glow: 'orange',
    },
    {
      text: 'DAN INI PUN|LOW TESTOSTERONE',
      colors: {LOW: 'red', TESTOSTERONE: 'red'},
      visual: {type: 'illustration', name: 'saggy-arm'},
      glow: 'red',
    },
    {
      text: 'RAMAI LELAKI|TAK PERASAN|TESTOSTERONE JATUH NI|BERKAIT RAPAT|DENGAN STRESS HARIAN|DAN BADAN KURANG|MINERAL PENTING',
      colors: {JATUH: 'red', STRESS: 'orange', MINERAL: 'green'},
      marker: ['STRESS', 'HARIAN'],
      visual: {type: 'emojiRow', items: ['🤯', '📉']},
      glow: 'orange',
    },
    {
      text: 'BUAT DUA TIGA KERJA|TIDUR TAK CUKUP|MAKAN BANYAK|PROCESSED FOOD',
      colors: {KERJA: 'blue', TIDUR: 'purple', PROCESSED: 'orange', FOOD: 'orange'},
      visual: {type: 'emojiRow', items: ['💼', '😴', '🍔']},
      glow: 'blue',
    },
    {
      text: 'BADAN CEPAT PENAT|MOOD SWING|OTOT MAKIN LEMBIK',
      colors: {PENAT: 'red', SWING: 'purple', LEMBIK: 'red'},
      marker: ['LEMBIK'],
      visual: {type: 'battery', from: 80, to: 10},
      label: 'TENAGA',
      glow: 'red',
    },
    {
      text: 'ADA SATU MINERAL|SEMULA JADI|YANG RAMAI LELAKI|PATUT TAHU|IAITU SHILAJIT',
      colors: {MINERAL: 'green', SHILAJIT: 'orange'},
      marker: ['SHILAJIT'],
      visual: {type: 'emoji', emoji: '🏔️', anim: 'float'},
      label: 'SHILAJIT',
      glow: 'orange',
    },
    {
      text: 'SHILAJIT NI KAYA|DENGAN ASID FULVIK|DAN LEBIH|80 MINERAL',
      colors: {FULVIK: 'orange', '80': 'green', MINERAL: 'green'},
      visual: {type: 'counter', to: 80, suffix: '+', color: 'green'},
      label: 'MINERAL + ASID FULVIK',
      glow: 'green',
    },
    {
      text: 'MUDAH FAHAM DIA|BANTU CAS BALIK|TENAGA DALAM SEL|BADAN KORANG',
      colors: {CAS: 'green', TENAGA: 'green'},
      marker: ['CAS', 'BALIK'],
      visual: {type: 'battery', from: 15, to: 95},
      label: 'TENAGA SEL',
      glow: 'green',
    },
    {
      text: 'ADA KAJIAN TUNJUK|SHILAJIT BANTU SOKONG|PARAS TESTOSTERONE|LELAKI BUKAN SEKADAR|TENAGA INSTANT JE',
      colors: {KAJIAN: 'blue', TESTOSTERONE: 'orange'},
      marker: ['KAJIAN'],
      visual: {type: 'emojiRow', items: ['📄', '🔬', '💪']},
      glow: 'blue',
    },
    {
      text: 'PALING SENANG|AMALKAN CARELEAF|SHILAJIT GUMMIES',
      colors: {CARELEAF: 'orange', SHILAJIT: 'orange', GUMMIES: 'orange'},
      visual: {type: 'clip', src: CLIP, width: 500, height: 600, startFrom: 1.0},
      glow: 'orange',
      sfx: 'sparkle',
    },
    {
      text: 'DALAM NI ADA|SEKALI ASHWAGANDHA|DAN HABBATUSSAUDA|YANG BANTU KAWAL|KORTISOL DAN|IMUN BADAN',
      colors: {ASHWAGANDHA: 'green', HABBATUSSAUDA: 'purple', IMUN: 'blue'},
      visual: {type: 'emojiRow', items: ['🌿', '⚫', '🛡️']},
      label: 'ASHWAGANDHA + HABBATUSSAUDA',
      glow: 'green',
    },
    {
      text: 'DULU ORANG MAKAN|SHILAJIT RESIN|TAPI PAHIT|RAMAI TAK|BOLEH TELAN|YANG NI SEDAP',
      colors: {PAHIT: 'red', SEDAP: 'green'},
      marker: ['SEDAP'],
      visual: {type: 'emojiRow', items: ['🤢', '➡️', '😋']},
      glow: 'yellow',
    },
    {
      text: 'KUNYAH 2 BIJI|SEHARI JE|SEBOTOL 60 BIJI|TAHAN SEBULAN|DAN HALAL',
      colors: {'2': 'orange', '60': 'orange', HALAL: 'green'},
      visual: {type: 'counter', to: 60, color: 'orange'},
      label: '2 BIJI SEHARI • HALAL',
      glow: 'orange',
    },
    {
      text: 'NAK JAGA HORMON|DAN TENAGA|JANGKA PANJANG|TENGOK LINK|DEKAT BAWAH|HARGA TENGAH TURUN|SEBAB SALE',
      colors: {LINK: 'yellow', TURUN: 'green', SALE: 'red'},
      marker: ['LINK'],
      visual: {type: 'clip', src: CLIP, width: 500, height: 600, startFrom: 4.0},
      label: 'LINK DEKAT BAWAH 👇',
      glow: 'yellow',
    },
  ],
};
