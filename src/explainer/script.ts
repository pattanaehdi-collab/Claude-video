import type {ExplainerConfig} from './types';

/**
 * ✏️  EDIT THIS FILE FOR EACH NEW VIDEO.
 *
 * One scene = one sentence of the voiceover. Write `text` exactly as it is spoken
 * (use | for line breaks), then pick one picture (`visual`) that shows what the sentence means.
 *
 * Video: Careleaf Biotin 10000 mcg Gummies (keratin 25 mg + horsetail extract).
 * Structure: hook -> fact -> problem -> science -> "takkan nak..." -> product -> features -> CTA.
 * Claims kept to what is on the label (hair, skin & nail health, sugar free, halal, 60 gummies)
 * plus general nutrition facts. No "cure / treat / stop hair loss" claims (TikTok Shop rejects them).
 *
 * VOICEOVER (read it like this, ~38s):
 *   Sis perasan tak, rambut gugur penuh sikat?
 *   Normal gugur 50 hingga 100 helai sehari.
 *   Tapi kalau lebih dari tu, rambut makin nipis.
 *   Rambut kau sebenarnya dibina dari protein keratin.
 *   Dan biotin, vitamin B7, antara vitamin yang badan guna untuk rambut.
 *   Kalau tak cukup biotin, rambut boleh jadi rapuh.
 *   Tapi takkan nak makan kuning telur hari-hari?
 *   Cara senang: Careleaf Biotin Gummies.
 *   Sepuluh ribu mikrogram biotin, tambah keratin 25 miligram.
 *   Plus ekstrak horsetail, sumber silika semula jadi.
 *   Rasa oren, bebas gula, dan halal.
 *   Jaga rambut, kulit dan kuku. Tekan beg kuning sebelum habis stok.
 */
export const EXPLAINER: ExplainerConfig = {
  brand: 'CARELEAF 🌿',
  wordsPerSecond: 3.2, // preview speed without voiceover

  // 1) Rakam voiceover di atas -> public/explainer/voiceover.mp3
  // 2) npm run transcribe:vo   (writes public/explainer/captions.json)
  // 3) Buang // pada dua baris ni:
  // voiceover: 'explainer/voiceover.mp3',
  // captions: 'explainer/captions.json',

  // music: 'explainer/music.mp3',
  // musicVolume: 0.1,

  scenes: [
    // ── HOOK ─────────────────────────────────────────────
    {
      text: 'SIS PERASAN TAK|RAMBUT GUGUR|PENUH SIKAT?',
      colors: {GUGUR: 'red'},
      marker: ['GUGUR'],
      visual: {type: 'emoji', emoji: '😩', anim: 'wiggle'},
      glow: 'red',
    },
    // ── FACT ─────────────────────────────────────────────
    {
      text: 'NORMAL GUGUR|50 HINGGA 100 HELAI|SEHARI',
      colors: {'50': 'green', '100': 'green'},
      visual: {type: 'counter', from: 0, to: 100, color: 'green'},
      label: 'HELAI SEHARI',
      glow: 'green',
    },
    // ── PROBLEM ──────────────────────────────────────────
    {
      text: 'TAPI KALAU LEBIH|DARI TU|RAMBUT MAKIN NIPIS',
      colors: {NIPIS: 'red'},
      visual: {type: 'meter', label: 'RAMBUT', from: 90, to: 30, drops: true},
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
      text: 'DAN BIOTIN VITAMIN B7|ANTARA VITAMIN|YANG BADAN GUNA|UNTUK RAMBUT',
      colors: {BIOTIN: 'green', B7: 'green'},
      visual: {type: 'element', symbol: 'B7', number: 7, name: 'BIOTIN', badge: 'VITAMIN B', sideEmoji: '💇‍♀️'},
      glow: 'green',
    },
    {
      text: 'KALAU TAK CUKUP BIOTIN|RAMBUT BOLEH JADI|RAPUH',
      colors: {RAPUH: 'red', BIOTIN: 'green'},
      visual: {type: 'meter', label: 'B7', from: 75, to: 20, drops: true},
      glow: 'red',
    },
    // ── "TAKKAN NAK..." ──────────────────────────────────
    {
      text: 'TAPI TAKKAN NAK MAKAN|KUNING TELUR|HARI-HARI?',
      colors: {KUNING: 'yellow', TELUR: 'yellow'},
      marker: ['HARI-HARI?'],
      visual: {type: 'emojiRow', items: ['🥚', '🍳', '🥚'], cross: true},
      stamp: 'HARI-HARI?',
      glow: 'yellow',
    },
    // ── PRODUCT ──────────────────────────────────────────
    {
      text: 'CARA SENANG:|CARELEAF BIOTIN|GUMMIES',
      colors: {CARELEAF: 'green', BIOTIN: 'green', GUMMIES: 'orange'},
      visual: {type: 'product', src: 'explainer/careleaf-biotin.png', caption: 'GUMMIES'},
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
      text: 'JAGA RAMBUT|KULIT DAN KUKU',
      colors: {RAMBUT: 'purple', KULIT: 'pink', KUKU: 'pink'},
      visual: {type: 'emojiRow', items: ['💇‍♀️', '✨', '💅']},
      glow: 'pink',
    },
    {
      text: 'TEKAN BEG KUNING|SEBELUM HABIS STOK',
      colors: {KUNING: 'yellow'},
      marker: ['KUNING'],
      visual: {type: 'product', src: 'explainer/careleaf-biotin.png'},
      label: 'BEG KUNING 👇',
      glow: 'yellow',
    },
  ],
};
