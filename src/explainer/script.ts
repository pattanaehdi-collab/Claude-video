import type {ExplainerConfig} from './types';

/*
 * CURRENT EXPLAINER: Boom De Ah Dah Retinol Peptide Lifting Pad (12 pads). Audience: women 30+.
 * House style: see CLAUDE.md. Finished videos live in src/explainer/videos/.
 * DRAFT: voiceover + captions are done; visuals are first-pass placeholders, to be replaced with
 * custom illustrations and the product cut-out when the video is made.
 *
 * VOICEOVER (public/explainer/boomdeahdah/voiceover.txt; brand and bakuchiol spelled by sound
 * there: "Bum Di A Da", "bakuciol"):
 *   Sis, perasan tak garis halus makin jelas bila senyum?
 *   Lepas umur dua puluh lima, kolagen kulit berkurang sikit demi sikit setiap tahun.
 *   Sebab tu kulit mula nampak kendur dan kurang anjal.
 *   Dalam skincare, retinol ialah sejenis vitamin A yang memang terkenal untuk garis halus.
 *   Peptide pula rantaian asid amino yang bantu kulit nampak lebih tegang.
 *   Bakuchiol pula bahan dari tumbuhan, sering digelar alternatif retinol yang lebih lembut.
 *   Tapi takkan nak pergi facial kat klinik setiap minggu?
 *   Cara senang: Boom De Ah Dah Retinol Peptide Lifting Pad.
 *   Tiga bahan ni ada dalam satu pad: retinol, peptide dan bakuchiol.
 *   Dua belas keping pad dalam satu pek.
 *   Pek zip, senang bawa dalam beg masa travel.
 *   Mula jaga kulit sis dari sekarang.
 *   Tekan beg kuning sebelum habis stok!
 */
const PRODUCT = 'explainer/boomdeahdah/produk-asal.webp';

export const EXPLAINER: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,

  voiceover: 'explainer/boomdeahdah/voiceover.mp3',
  captions: 'explainer/boomdeahdah/captions.json',

  scenes: [
    {
      text: 'SIS PERASAN TAK|GARIS HALUS|MAKIN JELAS|BILA SENYUM?',
      colors: {HALUS: 'purple'},
      marker: ['GARIS', 'HALUS'],
      visual: {type: 'emoji', emoji: '🪞', anim: 'wiggle'},
      glow: 'purple',
      sfx: 'whoosh',
    },
    {
      text: 'LEPAS UMUR 25|KOLAGEN KULIT|BERKURANG SIKIT|DEMI SIKIT|SETIAP TAHUN',
      colors: {'25': 'red', KOLAGEN: 'pink', BERKURANG: 'red'},
      visual: {type: 'battery', from: 90, to: 30},
      label: 'KOLAGEN',
      glow: 'red',
    },
    {
      text: 'SEBAB TU KULIT|MULA NAMPAK KENDUR|DAN KURANG ANJAL',
      colors: {KENDUR: 'red', ANJAL: 'red'},
      marker: ['KENDUR'],
      visual: {type: 'emoji', emoji: '😟', anim: 'droop'},
      glow: 'orange',
    },
    {
      text: 'DALAM SKINCARE|RETINOL IALAH|SEJENIS VITAMIN A|YANG MEMANG TERKENAL|UNTUK GARIS HALUS',
      colors: {RETINOL: 'purple', A: 'purple'},
      visual: {type: 'element', symbol: 'A', number: 1, name: 'RETINOL', badge: 'VITAMIN A'},
      glow: 'purple',
    },
    {
      text: 'PEPTIDE PULA|RANTAIAN ASID AMINO|YANG BANTU KULIT|NAMPAK LEBIH TEGANG',
      colors: {PEPTIDE: 'blue', TEGANG: 'green'},
      visual: {type: 'emoji', emoji: '🔗', anim: 'float'},
      label: 'PEPTIDE',
      glow: 'blue',
    },
    {
      text: 'BAKUCHIOL PULA|BAHAN DARI TUMBUHAN|SERING DIGELAR|ALTERNATIF RETINOL|YANG LEBIH LEMBUT',
      colors: {BAKUCHIOL: 'green', TUMBUHAN: 'green', LEMBUT: 'teal'},
      visual: {type: 'emoji', emoji: '🌿', anim: 'float'},
      label: 'BAKUCHIOL',
      glow: 'green',
    },
    {
      text: 'TAPI TAKKAN NAK|PERGI FACIAL|KAT KLINIK|SETIAP MINGGU?',
      colors: {FACIAL: 'pink', KLINIK: 'pink'},
      marker: ['SETIAP', 'MINGGU?'],
      visual: {type: 'emojiRow', items: ['🏥', '💸'], cross: true},
      stamp: 'SETIAP MINGGU?',
      glow: 'yellow',
    },
    {
      text: 'CARA SENANG:|BOOM DE AH DAH|RETINOL PEPTIDE|LIFTING PAD',
      colors: {RETINOL: 'purple', PEPTIDE: 'purple', LIFTING: 'purple'},
      visual: {type: 'image', src: PRODUCT, height: 520, anim: 'pop'},
      glow: 'purple',
      sfx: 'sparkle',
    },
    {
      text: 'TIGA BAHAN NI|ADA DALAM SATU PAD|RETINOL PEPTIDE|DAN BAKUCHIOL',
      colors: {RETINOL: 'purple', PEPTIDE: 'blue', BAKUCHIOL: 'green'},
      visual: {type: 'emojiRow', items: ['🟣', '🔗', '🌿']},
      label: '3 IN 1',
      glow: 'purple',
    },
    {
      text: '12 KEPING PAD|DALAM SATU PEK',
      colors: {'12': 'purple'},
      visual: {type: 'counter', to: 12, color: 'purple'},
      label: 'PAD SEPEK',
      glow: 'purple',
    },
    {
      text: 'PEK ZIP|SENANG BAWA|DALAM BEG|MASA TRAVEL',
      colors: {ZIP: 'purple', TRAVEL: 'teal'},
      visual: {type: 'emojiRow', items: ['👜', '✈️']},
      glow: 'teal',
    },
    {
      text: 'MULA JAGA|KULIT SIS|DARI SEKARANG',
      colors: {KULIT: 'purple', SEKARANG: 'red'},
      marker: ['SEKARANG'],
      visual: {type: 'emojiRow', items: ['✨', '😊', '💜']},
      glow: 'pink',
    },
    {
      text: 'TEKAN BEG KUNING|SEBELUM HABIS STOK',
      colors: {KUNING: 'yellow'},
      marker: ['KUNING'],
      visual: {type: 'image', src: PRODUCT, height: 520, anim: 'pop'},
      label: 'BEG KUNING 👇',
      glow: 'yellow',
    },
  ],
};
