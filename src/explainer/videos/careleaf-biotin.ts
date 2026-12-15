import type {ExplainerConfig} from '../types';

/**
 * ✏️  EDIT THIS FILE FOR EACH NEW VIDEO.
 *
 * One scene = one sentence of the voiceover. Write `text` exactly as it is spoken; it is shown
 * max 3 words at a time. Pick one picture (`visual`) that shows what the sentence means.
 *
 * Video: Careleaf Biotin 10000 mcg Gummies (keratin 25 mg + horsetail extract), for men.
 * Claims kept to the label (hair, skin & nail health, sugar free, halal, 60 gummies) plus
 * general nutrition facts. No "cure / stop hair loss / regrow" claims (TikTok Shop rejects them).
 *
 * VOICEOVER (public/explainer/careleaf/voiceover.txt, same words):
 *   Bro, perasan tak rambut gugur penuh sikat?
 *   Normal gugur lima puluh hingga seratus helai sehari.
 *   Tapi kalau lebih dari tu, rambut atas kepala makin nipis.
 *   Rambut kau sebenarnya dibina dari protein keratin.
 *   Dan biotin, vitamin B7, antara vitamin yang badan guna untuk rambut.
 *   Kalau tak cukup biotin, rambut boleh jadi rapuh.
 *   Tapi takkan nak makan kuning telur hari-hari?
 *   Cara senang: Careleaf Biotin Gummies.
 *   Sepuluh ribu mikrogram biotin, tambah keratin dua puluh lima miligram.
 *   Plus ekstrak horsetail, sumber silika semula jadi.
 *   Rasa oren, bebas gula, dan halal.
 *   Mula jaga rambut kau dari sekarang.
 *   Tekan beg kuning sebelum habis stok!
 */
export const CARELEAF_BIOTIN: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8, // preview speed without voiceover (~1.2x)

  voiceover: 'explainer/careleaf/voiceover.mp3',
  captions: 'explainer/careleaf/captions.json',

  // music: 'explainer/music.mp3',
  // musicVolume: 0.1,

  scenes: [
    // ── HOOK ─────────────────────────────────────────────
    {
      text: 'BRO PERASAN TAK|RAMBUT GUGUR|PENUH SIKAT?',
      colors: {GUGUR: 'red'},
      marker: ['GUGUR'],
      visual: {type: 'illustration', name: 'comb-shock'},
      glow: 'red',
    },
    // ── FACT ─────────────────────────────────────────────
    {
      text: 'NORMAL GUGUR|50 HINGGA 100|HELAI SEHARI',
      colors: {'50': 'green', '100': 'green'},
      visual: {type: 'counter', from: 0, to: 100, color: 'green'},
      label: 'HELAI SEHARI',
      glow: 'green',
    },
    // ── PROBLEM ──────────────────────────────────────────
    {
      text: 'TAPI KALAU LEBIH|DARI TU|RAMBUT ATAS KEPALA|MAKIN NIPIS',
      colors: {NIPIS: 'red'},
      marker: ['NIPIS'],
      visual: {type: 'illustration', name: 'thinning-head'},
      glow: 'orange',
    },
    // ── SCIENCE ──────────────────────────────────────────
    {
      text: 'RAMBUT KAU SEBENARNYA|DIBINA DARI|PROTEIN KERATIN',
      colors: {KERATIN: 'purple'},
      marker: ['KERATIN'],
      visual: {type: 'emoji', emoji: '🧬', anim: 'float'},
      label: 'KERATIN',
      glow: 'purple',
    },
    {
      text: 'DAN BIOTIN|VITAMIN B7|ANTARA VITAMIN|YANG BADAN GUNA|UNTUK RAMBUT',
      colors: {BIOTIN: 'green', B7: 'green'},
      visual: {type: 'element', symbol: 'B7', number: 7, name: 'BIOTIN', badge: 'VITAMIN B', sideEmoji: '💇‍♂️'},
      glow: 'green',
    },
    {
      text: 'KALAU TAK CUKUP|BIOTIN|RAMBUT BOLEH|JADI RAPUH',
      colors: {RAPUH: 'red', BIOTIN: 'green'},
      visual: {type: 'illustration', name: 'brittle-hair'},
      label: 'RAPUH',
      glow: 'red',
    },
    // ── "TAKKAN NAK..." ──────────────────────────────────
    {
      text: 'TAPI TAKKAN NAK|MAKAN KUNING TELUR|HARI-HARI?',
      colors: {KUNING: 'yellow', TELUR: 'yellow'},
      marker: ['HARI-HARI?'],
      visual: {type: 'emojiRow', items: ['🥚', '🍳', '🥚'], cross: true},
      stamp: 'HARI-HARI?',
      glow: 'yellow',
    },
    // ── PRODUCT ──────────────────────────────────────────
    {
      text: 'CARA SENANG:|CARELEAF|BIOTIN GUMMIES',
      colors: {CARELEAF: 'green', BIOTIN: 'green', GUMMIES: 'orange'},
      visual: {type: 'product', src: 'explainer/careleaf/careleaf-biotin.png', caption: 'GUMMIES'},
      glow: 'green',
      sfx: 'sparkle',
    },
    {
      text: '10000 MCG BIOTIN|TAMBAH KERATIN 25MG',
      colors: {'10000': 'orange', MCG: 'orange', KERATIN: 'purple', '25MG': 'purple'},
      visual: {type: 'counter', to: 10000, color: 'orange'},
      label: 'MCG BIOTIN + KERATIN',
      glow: 'orange',
    },
    {
      text: 'PLUS EKSTRAK HORSETAIL|SUMBER SILIKA|SEMULA JADI',
      colors: {HORSETAIL: 'green', SILIKA: 'teal'},
      marker: ['SILIKA'],
      visual: {type: 'emoji', emoji: '🌿', anim: 'float'},
      label: 'HORSETAIL',
      glow: 'teal',
    },
    {
      text: 'RASA OREN|BEBAS GULA|DAN HALAL',
      colors: {OREN: 'orange', GULA: 'green', HALAL: 'green'},
      visual: {type: 'emojiRow', items: ['🍊', '🚫🍬', '✅']},
      label: '60 GUMMIES SEBOTOL',
      glow: 'orange',
    },
    // ── PAYOFF + CTA ─────────────────────────────────────
    {
      text: 'MULA JAGA|RAMBUT KAU|DARI SEKARANG',
      colors: {RAMBUT: 'purple', SEKARANG: 'red'},
      marker: ['SEKARANG'],
      visual: {type: 'emojiRow', items: ['💇‍♂️', '💪', '✨']},
      glow: 'blue',
    },
    {
      text: 'TEKAN BEG KUNING|SEBELUM HABIS STOK',
      colors: {KUNING: 'yellow'},
      marker: ['KUNING'],
      visual: {type: 'product', src: 'explainer/careleaf/careleaf-biotin.png'},
      label: 'BEG KUNING 👇',
      glow: 'yellow',
    },
  ],
};
