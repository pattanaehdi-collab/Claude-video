import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Careleaf Shilajit Gummies, fifth video ("simptom -> low testosterone").
 * Script written with the owner: 2 sexual symptoms first (owner's wording), then 2 odd ones; resin
 * lines from older Shilajit scripts; CTA from shilajit4. STYLE 1, voice Sifupat, single take, 1.3x.
 * Pictures stay literal and non-explicit (couple in bed, alarm clock, no body parts).
 * Flags given to owner: line 2 ("adik tak bangun") is the likeliest TikTok rejection; the doctor line was
 * removed by the owner; no claim that the product raises testosterone. Label (footage): 1000MG,
 * with Ashwagandha, sugar free, 60 gummies, 2 a day.
 */
const CLIP = 'explainer/careleaf-shilajit/produk.mp4';

export const CARELEAF_SHILAJIT_V5: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/shilajit5/voiceover.mp3',
  captions: 'explainer/shilajit5/captions.json',

  scenes: [
    {
      text: 'BINI AJAK|NAFSU HILANG?|LOW TESTOSTERONE',
      colors: {HILANG: 'red', LOW: 'red', TESTOSTERONE: 'red'},
      marker: ['LOW', 'TESTOSTERONE'],
      visual: {type: 'illustration', name: 'lowt-couple'},
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'BANGUN PAGI|ADIK TAK BANGUN?|LOW TESTOSTERONE',
      colors: {TAK: 'red', LOW: 'red', TESTOSTERONE: 'red'},
      marker: ['LOW', 'TESTOSTERONE'],
      visual: {type: 'illustration', name: 'lowt-morning'},
      glow: 'red',
      sfx: 'click',
    },
    {
      text: 'BERPELUH MALAM|DALAM AIRCOND?|LOW TESTOSTERONE',
      colors: {BERPELUH: 'blue', AIRCOND: 'blue', LOW: 'red', TESTOSTERONE: 'red'},
      marker: ['LOW', 'TESTOSTERONE'],
      visual: {type: 'illustration', name: 'lowt-aircond'},
      glow: 'blue',
      sfx: 'click',
    },
    {
      text: 'JANGGUT|MAKIN NIPIS?|PUN LOW|TESTOSTERONE',
      colors: {NIPIS: 'red', LOW: 'red', TESTOSTERONE: 'red'},
      marker: ['LOW', 'TESTOSTERONE'],
      visual: {type: 'illustration', name: 'lowt-beard'},
      glow: 'red',
      sfx: 'impact',
    },
    {
      text: 'UNTUK JAGA|TENAGA HARIAN|RAMAI LELAKI|DAH LAMA|AMALKAN SHILAJIT',
      colors: {TENAGA: 'green', SHILAJIT: 'orange'},
      marker: ['SHILAJIT'],
      visual: {type: 'illustration', name: 'shilajit-rock'},
      glow: 'orange',
      sfx: 'sparkle',
    },
    {
      text: 'DULU ATUK NENEK|KITA AMBIL|SHILAJIT RESIN|BAU MACAM KAMBING|HAMIS|PAHIT PULAK TU',
      colors: {RESIN: 'orange', KAMBING: 'red', HAMIS: 'red', PAHIT: 'red'},
      visual: {type: 'illustration', name: 'grandpa-goat-resin'},
      glow: 'orange',
    },
    {
      text: 'SEKARANG DAH ADA|BENTUK GUMMIES|CARELEAF SHILAJIT|GUMMIES|SHILAJIT SERIBU|MILIGRAM|ADA ASHWAGANDHA|SEKALI',
      colors: {GUMMIES: 'orange', CARELEAF: 'green', SERIBU: 'orange', MILIGRAM: 'orange', ASHWAGANDHA: 'green'},
      marker: ['SERIBU', 'MILIGRAM'],
      visual: {type: 'clip', src: CLIP, startFrom: 0.0, fullscreen: true, shiftX: -60},
      label: 'SHILAJIT 1000MG + ASHWAGANDHA',
      sfx: 'ding',
    },
    {
      text: 'RASA SEDAP|TAK ADA GULA|KUNYAH DUA BIJI|SEHARI JE|SEBOTOL CUKUP|TIGA PULUH HARI',
      colors: {SEDAP: 'green', GULA: 'green', DUA: 'orange', TIGA: 'green', PULUH: 'green', HARI: 'green'},
      visual: {type: 'clip', src: CLIP, startFrom: 2.5, fullscreen: true, shiftX: -60},
      label: 'TANPA GULA • 2 SEHARI • 30 HARI',
    },
    {
      text: 'TAPI SATU|MASALAH DIA|HARGA SALE NI|DIA TAKKAN LAMA',
      colors: {SALE: 'red', LAMA: 'red'},
      marker: ['SALE'],
      visual: {type: 'illustration', name: 'sale-timer'},
      glow: 'red',
      sfx: 'impact',
    },
    {
      text: 'CUBA SEBOTOL DULU|TEKAN BEG KUNING|KAT BAWAH!',
      colors: {KUNING: 'yellow'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 4.5, fullscreen: true, shiftX: -60},
      label: 'LINK KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
