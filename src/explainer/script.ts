import type {ExplainerConfig} from './types';

/**
 * ✏️  EDIT THIS FILE FOR EACH NEW VIDEO.
 *
 * One scene = one sentence of the voiceover. Write `text` exactly as it is spoken
 * (use | for line breaks), then pick one picture (`visual`) that shows what the sentence means.
 *
 * Example below: "why does your phone battery die so fast" -> powerbank soft-sell.
 * Swap in your own topic, product and brand.
 */
export const EXPLAINER: ExplainerConfig = {
  brand: 'BRAND KAU ✏️',

  // 1) Put your voiceover at public/explainer/voiceover.mp3
  // 2) npm run transcribe:vo   (writes public/explainer/captions.json)
  // 3) Uncomment these two lines. Without them the video renders silent with automatic timing.
  // voiceover: 'explainer/voiceover.mp3',
  // captions: 'explainer/captions.json',

  // music: 'explainer/music.mp3',
  // musicVolume: 0.1,

  scenes: [
    // HOOK
    {
      text: 'BRO PERNAH TAK|PHONE KAU MATI|TENGAH JALAN?',
      colors: {MATI: 'red'},
      visual: {type: 'emoji', emoji: '📱', anim: 'wiggle'},
      glow: 'red',
    },
    {
      text: 'PAGI BATERI PENUH|TENGAH HARI DAH|TINGGAL 20%',
      colors: {'20%': 'red'},
      visual: {type: 'battery', from: 100, to: 20},
      glow: 'orange',
    },
    // WHY (science bit)
    {
      text: 'BATERI PHONE GUNA|LITIUM',
      colors: {LITIUM: 'teal'},
      marker: ['LITIUM'],
      visual: {type: 'element', symbol: 'Li', number: 3, name: 'LITIUM', badge: 'SENSITIF', sideEmoji: '🔋'},
      glow: 'teal',
    },
    {
      text: 'DAN LITIUM|TAK SUKA|PANAS',
      colors: {PANAS: 'red'},
      visual: {type: 'emoji', emoji: '🔥', anim: 'bounce'},
      label: 'CEPAT ROSAK',
      glow: 'red',
    },
    {
      text: 'APPS YANG BUKA|DI BELAKANG|SEDUT BATERI|SENYAP-SENYAP',
      colors: {APPS: 'purple'},
      visual: {type: 'swarm', emoji: ['📷', '🎵', '💬', '🎮', '🗺️']},
      glow: 'purple',
    },
    {
      text: 'MAKIN BANYAK APP|MAKIN LAJU|TENAGA KELUAR',
      colors: {TENAGA: 'yellow'},
      visual: {type: 'meter', label: '⚡', from: 80, to: 25, drops: true},
      glow: 'blue',
    },
    // PROBLEM WITH THE OBVIOUS FIX
    {
      text: 'TAPI TAKKAN NAK|BAWA CHARGER|KE MANA-MANA?',
      colors: {CHARGER: 'blue'},
      marker: ['CHARGER'],
      visual: {type: 'emojiRow', items: ['🔌', '🎒', '🔌'], cross: true},
      stamp: 'SETIAP HARI?',
      glow: 'gray',
    },
    // PRODUCT
    {
      text: 'CARA MUDAH:|POWERBANK POKET',
      colors: {POWERBANK: 'green', POKET: 'green'},
      visual: {type: 'product', name: 'POWERBANK', caption: 'SAIZ POKET'},
      glow: 'yellow',
      sfx: 'sparkle',
    },
    {
      text: 'SEKALI CAS|BOLEH ISI PENUH|3 KALI',
      colors: {'3': 'red', KALI: 'red'},
      visual: {type: 'counter', to: 3, suffix: 'X'},
      label: 'CAS PENUH',
      glow: 'pink',
    },
    // PAYOFF + CTA
    {
      text: 'ISI BALIK|BATERI KAU',
      colors: {BATERI: 'green'},
      marker: ['BATERI'],
      visual: {type: 'battery', from: 17, to: 96},
      glow: 'green',
    },
    {
      text: 'TEKAN BEG KUNING|SEBELUM HABIS STOK',
      colors: {KUNING: 'yellow'},
      visual: {type: 'emoji', emoji: '🛒', anim: 'bounce'},
      label: 'BEG KUNING 👇',
      glow: 'orange',
    },
  ],
};
