import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: VitaCense Vanilla Perfume Dry Shampoo (150ml). Audience: women in tudung.
 * House style: see CLAUDE.md. Finished videos live in src/explainer/videos/.
 * Do not name other perfume brands (the brand sheet mentions one): trademark risk on TikTok Shop.
 *
 * VOICEOVER (public/explainer/vitacense/voiceover.txt; brand spelled by sound there: "Vitasens"):
 *   Sis, rambut dah berminyak padahal baru semalam syampu?
 *   Kulit kepala memang hasilkan minyak semula jadi setiap hari, nama dia sebum.
 *   Bila pakai tudung seharian, rambut jadi lepek dan rasa kurang segar.
 *   Baru balik kerja, tiba-tiba kawan ajak keluar makan, tapi tak sempat nak syampu.
 *   Nak buka tudung depan suami pun segan, sebab rambut dah lepek.
 *   Tapi takkan nak basuh dan blow rambut setiap kali nak keluar?
 *   Cara senang: VitaCense Dry Shampoo.
 *   Seratus lima puluh mililiter, dengan wangian vanilla mewah macam perfume.
 *   Cepat serap, dan tak tinggal kesan putih.
 *   Goncang dulu, sembur kat akar rambut dari jarak tiga puluh sentimeter.
 *   Lepas tu urut perlahan dengan hujung jari, siap!
 *   Rambut segar walaupun tak sempat syampu.
 *   Tekan beg kuning sebelum habis stok!
 */
const PRODUCT = 'explainer/vitacense/produk.png';

export const VITACENSE: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,

  voiceover: 'explainer/vitacense/voiceover.mp3',
  captions: 'explainer/vitacense/captions.json',

  scenes: [
    {
      text: 'SIS RAMBUT DAH|BERMINYAK PADAHAL|BARU SEMALAM|SYAMPU?',
      colors: {BERMINYAK: 'orange'},
      marker: ['BERMINYAK'],
      visual: {type: 'illustration', name: 'oily-hair'},
      glow: 'orange',
      sfx: 'whoosh',
    },
    {
      text: 'KULIT KEPALA|MEMANG HASILKAN|MINYAK SEMULA JADI|SETIAP HARI|NAMA DIA SEBUM',
      colors: {MINYAK: 'orange', SEBUM: 'orange'},
      marker: ['SEBUM'],
      visual: {type: 'illustration', name: 'scalp-sebum'},
      label: 'SEBUM',
      glow: 'yellow',
    },
    {
      text: 'BILA PAKAI TUDUNG|SEHARIAN|RAMBUT JADI LEPEK|DAN RASA|KURANG SEGAR',
      colors: {TUDUNG: 'pink', LEPEK: 'red'},
      marker: ['LEPEK'],
      visual: {type: 'illustration', name: 'tudung-tired'},
      glow: 'pink',
    },
    {
      text: 'BARU BALIK KERJA|TIBA-TIBA KAWAN|AJAK KELUAR MAKAN|TAPI TAK SEMPAT|NAK SYAMPU',
      colors: {KAWAN: 'blue', MAKAN: 'orange', SEMPAT: 'red'},
      visual: {type: 'illustration', name: 'phone-invite'},
      glow: 'blue',
    },
    {
      text: 'NAK BUKA TUDUNG|DEPAN SUAMI|PUN SEGAN|SEBAB RAMBUT|DAH LEPEK',
      colors: {SUAMI: 'pink', SEGAN: 'red'},
      marker: ['SEGAN'],
      visual: {type: 'illustration', name: 'shy-face'},
      glow: 'pink',
    },
    {
      text: 'TAPI TAKKAN NAK|BASUH DAN BLOW|RAMBUT SETIAP KALI|NAK KELUAR?',
      colors: {BASUH: 'blue', BLOW: 'blue'},
      marker: ['SETIAP', 'KALI'],
      visual: {type: 'emojiRow', items: ['🚿', '💨', '⏰'], cross: true},
      stamp: 'SETIAP KALI?',
      glow: 'yellow',
    },
    {
      text: 'CARA SENANG:|VITACENSE|DRY SHAMPOO',
      colors: {VITACENSE: 'pink', DRY: 'pink', SHAMPOO: 'pink'},
      visual: {type: 'product', src: PRODUCT, caption: 'DRY SHAMPOO'},
      glow: 'pink',
      sfx: 'sparkle',
    },
    {
      text: '150 MILILITER|DENGAN WANGIAN|VANILLA MEWAH|MACAM PERFUME',
      colors: {'150': 'pink', VANILLA: 'yellow', PERFUME: 'pink'},
      visual: {type: 'counter', to: 150, suffix: 'ML', color: 'pink'},
      label: 'VANILLA PERFUME',
      glow: 'yellow',
    },
    {
      text: 'CEPAT SERAP|DAN TAK TINGGAL|KESAN PUTIH',
      colors: {SERAP: 'green', PUTIH: 'blue'},
      marker: ['PUTIH'],
      visual: {type: 'illustration', name: 'no-residue'},
      glow: 'green',
    },
    {
      text: 'GONCANG DULU|SEMBUR KAT|AKAR RAMBUT|DARI JARAK|30 SENTIMETER',
      colors: {GONCANG: 'pink', AKAR: 'orange', '30': 'pink'},
      visual: {type: 'illustration', name: 'spray-30cm'},
      glow: 'pink',
    },
    {
      text: 'LEPAS TU URUT|PERLAHAN DENGAN|HUJUNG JARI|SIAP!',
      colors: {URUT: 'purple', SIAP: 'green'},
      visual: {type: 'illustration', name: 'fingertip-massage'},
      glow: 'purple',
    },
    {
      text: 'RAMBUT SEGAR|WALAUPUN TAK|SEMPAT SYAMPU',
      colors: {SEGAR: 'green'},
      marker: ['SEGAR'],
      visual: {type: 'emojiRow', items: ['✨', '😊', '💖']},
      glow: 'pink',
    },
    {
      text: 'TEKAN BEG KUNING|SEBELUM HABIS STOK',
      colors: {KUNING: 'yellow'},
      marker: ['KUNING'],
      visual: {type: 'product', src: PRODUCT},
      label: 'BEG KUNING 👇',
      glow: 'yellow',
    },
  ],
};
