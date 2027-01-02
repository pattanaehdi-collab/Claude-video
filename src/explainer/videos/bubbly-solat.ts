import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Pentavite Bubbly B Plus x lepas solat.
 * Script by Claude around the owner's "lepas solat" pain point and dream outcome (owner's lines word for
 * word, "kau" -> "korang" at the owner's request). Pins and needles drawn as TV static ("TV semut"),
 * after the owner's reference image. Owner's product footage (label + open bottle), muted.
 * STYLE 1: voice Sifupat with emotion tags, single take at 1.3x; male presenter.
 * No treatment claim (B vitamins "bantu jaga"); "berdaftar KKM", not "lulus KKM".
 */
const LABEL = 'explainer/bubbly-solat/produk-label.mp4';
const OPEN = 'explainer/bubbly-solat/produk-buka.mp4';

export const BUBBLY_SOLAT: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/bubbly-solat/voiceover.mp3',
  captions: 'explainer/bubbly-solat/captions.json',

  scenes: [
    {
      text: 'LEPAS SOLAT|ORANG LAIN|DAH BANGUN SALAM|KORANG MASIH DUDUK|TUNGGU SEMUT-SEMUT|DI KAKI HILANG',
      colors: {SOLAT: 'green', MASIH: 'red', DUDUK: 'red', 'SEMUT-SEMUT': 'orange'},
      marker: ['DUDUK'],
      visual: {type: 'illustration', name: 'bs-jemaah'},
      visualScale: 1.25,
      glow: 'green',
      sfx: 'whoosh',
    },
    {
      text: 'SELALU SANGAT|KAKI BERSEMUT?|BARU DUDUK KEJAP|DAH KEBAS',
      colors: {BERSEMUT: 'orange', KEBAS: 'red'},
      marker: ['KEBAS'],
      visual: {type: 'illustration', name: 'bs-tvsemut'},
      visualScale: 1.25,
      glow: 'orange',
      sfx: 'click',
    },
    {
      text: 'CUBA BAYANG|SARAF KORANG|MACAM WAYAR|ADA ARUS|ELEKTRIK ADA|LAPISAN PEMBALUT',
      colors: {WAYAR: 'orange', ARUS: 'orange', PEMBALUT: 'yellow'},
      marker: ['WAYAR'],
      visual: {type: 'illustration', name: 'bs-wire'},
      visualScale: 1.25,
      glow: 'orange',
    },
    {
      text: 'B SATU|B ENAM DAN|B DUA BELAS|NI YANG BANTU|JAGA ARUS DAN|PEMBALUT WAYAR|SARAF TU',
      colors: {SATU: 'orange', ENAM: 'green', DUA: 'red', BELAS: 'red', JAGA: 'green'},
      visual: {type: 'illustration', name: 'bs-btiles'},
      visualScale: 1.25,
      glow: 'orange',
      sfx: 'ding',
    },
    {
      text: 'MASALAHNYA VITAMIN B|LARUT DALAM AIR|BERPELUH KERJA OT|STOK DIA HABIS|SETIAP HARI',
      colors: {LARUT: 'blue', AIR: 'blue', BERPELUH: 'orange', HABIS: 'red'},
      marker: ['LARUT'],
      visual: {type: 'illustration', name: 'bs-drain'},
      visualScale: 1.25,
      glow: 'blue',
    },
    {
      text: 'BILA STOK KERING|KAKI PUN|MUDAH BERSEMUT',
      colors: {KERING: 'red', BERSEMUT: 'orange'},
      marker: ['BERSEMUT'],
      visual: {type: 'illustration', name: 'bs-dry'},
      visualScale: 1.25,
      glow: 'red',
    },
    {
      text: 'TAKKAN NAK|TELAN PIL B|BESAR YANG|BAU HAPAK TU|HARI-HARI?',
      colors: {BESAR: 'orange', HAPAK: 'green'},
      marker: ['HARI-HARI?'],
      visual: {type: 'illustration', name: 'bs-pill'},
      visualScale: 1.25,
      glow: 'green',
      sfx: 'boing',
    },
    {
      text: 'CARA SENANG|PENTAVITE BUBBLY|B PLUS|DARI AUSTRALIA',
      colors: {PENTAVITE: 'orange', BUBBLY: 'orange', PLUS: 'orange', AUSTRALIA: 'blue'},
      marker: ['PENTAVITE', 'BUBBLY'],
      visual: {type: 'clip', src: LABEL, startFrom: 4.2, fullscreen: true, shiftX: -60},
      label: 'PENTAVITE BUBBLY B PLUS',
      sfx: 'ding',
    },
    {
      text: 'ADA LAPAN|JENIS VITAMIN B|TERMASUK TIGA TADI|CAMPUR TAURINE|SATU TABLET|JE SEHARI',
      colors: {LAPAN: 'orange', TAURINE: 'green', SATU: 'orange'},
      marker: ['LAPAN'],
      visual: {type: 'clip', src: OPEN, startFrom: 2.0, fullscreen: true, shiftX: -60},
      label: '8 VITAMIN B + TAURINE',
    },
    {
      text: 'KUNYAH JE|RASA LEMON|KOSONG GULA|SUKROSA DAN|BERDAFTAR DENGAN|K K M',
      colors: {LEMON: 'yellow', KOSONG: 'red', SUKROSA: 'red', BERDAFTAR: 'green'},
      visual: {type: 'illustration', name: 'bs-lemon'},
      visualScale: 1.25,
      glow: 'yellow',
      sfx: 'pop',
    },
    {
      text: 'BAYANGKAN LEPAS|SOLAT BAGI SALAM|TERUS BANGUN|TAK PAYAH TUNGGU|SEMUT-SEMUT HILANG|TAK PAYAH|PEGANG DINDING',
      colors: {TERUS: 'green', BANGUN: 'green', DINDING: 'orange'},
      marker: ['BANGUN'],
      visual: {type: 'illustration', name: 'bs-bangun'},
      visualScale: 1.25,
      glow: 'green',
      sfx: 'sparkle',
    },
    {
      text: 'IMAM BARU|HABIS DOA|KORANG DAH BERDIRI|BERSALAM DENGAN|ORANG SEBELAH',
      colors: {BERDIRI: 'green', BERSALAM: 'green'},
      marker: ['BERSALAM'],
      visual: {type: 'illustration', name: 'bs-salam'},
      visualScale: 1.25,
      glow: 'green',
    },
    {
      text: 'SATU NI BAWAH|SEPULUH BAIK|BELI TIGA|LAGI BERBALOI|JAGA SARAF KORANG|MULAI HARI NI|TEKAN BEG KUNING|SEBELUM STOK HABIS!',
      colors: {SEPULUH: 'green', TIGA: 'orange', BERBALOI: 'green', SARAF: 'orange', KUNING: 'yellow', HABIS: 'red'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: LABEL, startFrom: 6.0, fullscreen: true, shiftX: -60},
      label: 'BELI 3 LAGI BERBALOI 👇',
      sfx: 'pop',
    },
  ],
};
