import type {ExplainerConfig} from './types';

/*
 * CURRENT EXPLAINER: Oxyenergy Lutein (Blueberry Lutein Complex, 60 chewable tablets).
 * Owner's own script, filler words removed and "itu tanda" taken out at the owner's request.
 * Label actives: lutein 5mg, blueberry extract, goji extract, vitamin C. Zeaxanthin is NOT on the
 * label; the owner chose to keep it in the script. Dosage on label: chew 2 tablets once daily.
 * House style: see CLAUDE.md. Finished videos live in src/explainer/videos/.
 *
 * VOICEOVER (public/explainer/lutein/voiceover.txt; spelled by sound there: "Oksienerji", "Zeaksantin")
 */
const CLIP = 'explainer/lutein/produk.mp4';

export const EXPLAINER: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,

  voiceover: 'explainer/lutein/voiceover.mp3',
  captions: 'explainer/lutein/captions.json',

  scenes: [
    {
      text: 'KALAU KORANG NAMPAK|FLOATERS ATAU|BINTIK-BINTIK|DALAM PENGLIHATAN|WALAUPUN MATA|RASA OKEY|KORANG PERLUKAN|LUTEIN',
      colors: {FLOATERS: 'purple', LUTEIN: 'orange'},
      marker: ['LUTEIN'],
      visual: {type: 'illustration', name: 'eye-floaters'},
      label: 'LUTEIN',
      glow: 'purple',
      sfx: 'whoosh',
    },
    {
      text: 'KALAU MATA|RASA KERING|LETIH ATAU MERAH|LEPAS GUNA|PHONE ATAU LAPTOP|KORANG PERLUKAN|ZEAXANTHIN',
      colors: {KERING: 'orange', MERAH: 'red', ZEAXANTHIN: 'orange'},
      marker: ['ZEAXANTHIN'],
      visual: {type: 'illustration', name: 'eye-screen'},
      label: 'ZEAXANTHIN',
      glow: 'red',
    },
    {
      text: 'KALAU MATA|RASA PEDIH|BILA KENA|CAHAYA TERANG|DAN PENGLIHATAN|MAKIN CEPAT|MEROSOT|KORANG PERLUKAN|VITAMIN C',
      colors: {PEDIH: 'red', TERANG: 'yellow', VITAMIN: 'orange', C: 'orange'},
      marker: ['VITAMIN', 'C'],
      visual: {type: 'illustration', name: 'eye-glare'},
      label: 'VITAMIN C',
      glow: 'yellow',
    },
    {
      text: 'KALAU BAHAGIAN|TENGAH PENGLIHATAN|KORANG KABUR|SAMPAI SUSAH|NAK BACA|ATAUPUN KENAL|MUKA ORANG|KORANG PERLUKAN|LUTEIN DAN|ZEAXANTHIN',
      colors: {KABUR: 'purple', LUTEIN: 'orange', ZEAXANTHIN: 'orange'},
      marker: ['KABUR'],
      visual: {type: 'illustration', name: 'blur-center'},
      label: 'LUTEIN + ZEAXANTHIN',
      glow: 'purple',
    },
    {
      text: 'RAMAI ORANG INGAT|SEMUA NI SEBAB|MATA PENAT|ATAUPUN|FAKTOR UMUR',
      colors: {PENAT: 'blue', UMUR: 'blue'},
      visual: {type: 'emojiRow', items: ['🥱', '👴', '🤔']},
      glow: 'blue',
    },
    {
      text: 'TAPI SEBENARNYA|SELALUNYA SEBAB|MATA KEKURANGAN|NUTRISI PENTING',
      colors: {KEKURANGAN: 'red', NUTRISI: 'green'},
      marker: ['NUTRISI', 'PENTING'],
      visual: {type: 'battery', from: 85, to: 12},
      label: 'NUTRISI MATA',
      glow: 'green',
    },
    {
      text: 'RAMAI JUGA|SANGGUP HABISKAN|BERIBU BELI|SUPPLEMENT|ASING-ASING',
      colors: {BERIBU: 'red'},
      marker: ['BERIBU'],
      visual: {type: 'emojiRow', items: ['💊', '🧴', '💊', '💸']},
      stamp: 'BERIBU?',
      glow: 'orange',
    },
    {
      text: 'PADAHAL SEBENARNYA|ADA SATU FORMULA|YANG BOLEH|COVER SEMUA|SEKALI',
      colors: {SATU: 'purple', FORMULA: 'purple'},
      marker: ['SATU', 'FORMULA'],
      visual: {type: 'clip', src: CLIP, width: 500, height: 600, startFrom: 7.0},
      glow: 'purple',
      sfx: 'sparkle',
    },
    {
      text: 'OXYENERGY LUTEIN',
      colors: {OXYENERGY: 'purple', LUTEIN: 'purple'},
      visual: {type: 'clip', src: CLIP, width: 500, height: 600, startFrom: 11.5},
      label: 'BLUEBERRY LUTEIN COMPLEX',
      glow: 'purple',
    },
    {
      text: 'SEMUA NI DAH|DIGABUNGKAN DALAM|SATU SUPPLEMENT|HARIAN YANG MUDAH',
      colors: {DIGABUNGKAN: 'purple', MUDAH: 'green'},
      visual: {type: 'clip', src: CLIP, width: 500, height: 600, startFrom: 3.0},
      label: 'LUTEIN • BLUEBERRY • GOJI • VIT C',
      glow: 'blue',
    },
    {
      text: 'BAHAN SEMULA JADI|NI MEMANG BANTU|SUPPORT KESIHATAN|MATA DENGAN|EFEKTIF',
      colors: {SEMULA: 'green', JADI: 'green', MATA: 'purple'},
      visual: {type: 'emojiRow', items: ['🫐', '🌿', '👁️']},
      glow: 'green',
    },
    {
      text: 'CARA AMBIL|PUN SENANG JE|DUA TABLET|SEHARI',
      colors: {DUA: 'purple', TABLET: 'purple'},
      marker: ['DUA', 'TABLET'],
      visual: {type: 'counter', to: 2, color: 'purple'},
      label: 'TABLET SEHARI',
      glow: 'purple',
    },
    {
      text: 'TAPI ADA|SATU MASALAH|OXYENERGY LUTEIN NI|SELALU HABIS STOK|SEBAB ADA PROMOSI|EMPAT BOTOL|FREE SATU|VITAMIN C',
      colors: {MASALAH: 'red', HABIS: 'red', STOK: 'red', EMPAT: 'purple', FREE: 'green'},
      marker: ['HABIS', 'STOK'],
      visual: {type: 'clip', src: CLIP, width: 500, height: 600, startFrom: 17.0},
      label: '4 BOTOL FREE 1 VITAMIN C',
      glow: 'red',
    },
    {
      text: 'JADI KALAU KORANG|MASIH ADA REZEKI|BEG KUNING|DEKAT BAWAH TU|BOLEH TOLONG|KORANG',
      colors: {KUNING: 'yellow', REZEKI: 'green'},
      marker: ['KUNING'],
      visual: {type: 'clip', src: CLIP, width: 500, height: 600, startFrom: 20.5},
      label: 'BEG KUNING 👇',
      glow: 'yellow',
    },
  ],
};
