import type {SfxCue} from '../../types';
import type {S2Item, S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: VTEAY Omega-3, hair angle (skrip/vteay-omega3-rambut.md).
 *
 * Timings match the Aisyah voice-over take 1 at 1.2x
 * (public/vo/omega-rambut-aisyah-take1-1.2x.mp3, captions in public/vo/omega-rambut-aisyah-take1-1.2x.json).
 * Render with: npm run render:omega-rambut  (composition "OmegaRambutStyle2").
 * Every visual is our own sticker drawing; the only words on screen are subtitles, watermark and disclaimers.
 */
/** 8s B-roll: bottle opened (0–3s), open bottle (3–5s), golden softgel taken out (5–8s). */
const CLIP = 'broll/omega3-product.mp4';
const CX = 540;
const CY = 740;
const ICON = 620;
const GOLD = '#FFD26A';
const YELLOW = '#FFD21E';

const st = (name: string, atMs: number, extra: Partial<S2Item> = {}): S2Item =>
  ({type: 'icon', sticker: true, name, x: CX, y: CY, size: ICON, atMs, ...extra}) as S2Item;

const scenes: S2Scene[] = [
  // 1. "Korang tahu tak, apa jadi kat rambut kalau makan Omega-3 tiap hari?"  (hair roots, then a man taking a golden softgel at "makan")
  {startMs: 0, endMs: 3933, theme: 'deepsea', video: 'none', items: [st('hair', 0, {endMs: 2233}), st('manOmega', 2233)]},
  // 2. "Hari pertama? Kosong. Tak nampak apa-apa."
  {startMs: 3933, endMs: 6800, theme: 'blue', video: 'none', items: [st('mirror', 3960)]},
  // 3. "Tapi dalam badan, EPA dengan DHA dah mula buat kerja."
  {startMs: 6800, endMs: 11133, theme: 'amber', video: 'none', items: [st('omegaCap', 6830, {endMs: 8167, shake: true}), st('omegaBurst', 8167)]},
  // 4. "Cukup sebulan, rambut baru tumbuh lebih kurang 1 senti je."
  {startMs: 11133, endMs: 15400, theme: 'teal', video: 'none', items: [st('ruler', 11160)]},
  // 5. "Sebab tu ramai berhenti awal. Baru sebulan, terus kata tak jalan."
  {startMs: 15400, endMs: 19733, theme: 'rust', video: 'none', items: [st('drawer', 15430)]},
  // 6. "Padahal rambut memang tumbuh perlahan. Kena tunggu berbulan-bulan."
  {startMs: 19733, endMs: 23867, theme: 'green', video: 'none', items: [st('snail', 19760)]},
  // 7. "Ada satu kajian 6 bulan pada wanita ... rambut nampak lebih lebat."  (study note shown as the disclaimer)
  {startMs: 23867, endMs: 30667, theme: 'purple', lab: true, video: 'none', items: [st('study', 23890)]},
  // 8. "Tapi cakap jujur, kalau rambut gugur sebab genetik atau hormon ... Pergi jumpa doktor."
  {startMs: 30667, endMs: 37200, theme: 'ocean', video: 'none', items: [st('doctor', 30690)]},
  // 9. "Kalau korang memang makan ikan tiap hari, mungkin tak perlu pun."
  {startMs: 37200, endMs: 40667, theme: 'teal', video: 'none', items: [st('fishPlate', 37230)]},
  // 10. "Tapi kalau seminggu sekali pun jarang jumpa ikan,"
  {startMs: 40667, endMs: 43633, theme: 'teal', video: 'none', items: [st('calendar', 40690, {shake: true})]},
  // 11. "cuba tengok VTEAY Omega-3 ni."  (full B-roll)
  {startMs: 43633, endMs: 45933, theme: 'ocean', video: 'full', src: CLIP, srcStartMs: 0},
  // 12. "Sehari 2 kapsul je, lepas makan."
  {
    startMs: 45933, endMs: 48133, theme: 'ocean', video: 'card',
    card: {x: 330, y: CY, w: 440, h: 700}, src: CLIP, srcStartMs: 5000,
    items: [{type: 'counter', x: 800, y: CY, from: 0, to: 2, atMs: 46333, durMs: 280, size: 340, color: GOLD}],
  },
  // 13. CTA: "Nak try, tekan beg kuning kat bawah."
  {
    startMs: 48133, endMs: 51300, theme: 'amber', video: 'card',
    card: {x: CX, y: 640, w: 560, h: 760}, src: CLIP, srcStartMs: 3000,
    items: [st('bag', 48500, {y: 1130, size: 210, color: YELLOW})],
  },
];

const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'icon') {
      sfx.push({sfx: it.name === 'omegaBurst' ? 'pop' : 'sparkle', atMs: it.atMs, volume: it.name === 'omegaBurst' ? 0.4 : 0.18});
      if (it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
    }
    if (it.type === 'counter') sfx.push({sfx: 'click', atMs: it.atMs, volume: 0.35});
  });
});

export const OMEGA_RAMBUT_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'rambut', 'omega-3', 'kosong.', 'epa', 'dha', 'sebulan,', '1', 'senti', 'berhenti', 'perlahan.',
    'berbulan-bulan.', 'kajian', '6', 'lebat.', 'genetik', 'hormon,', 'doktor.', 'ikan', 'ikan,', 'vteay', '2', 'beg', 'kuning',
  ],
  disclaimer:
    'Suplemen, bukan ubat. Kalau makan ubat (terutama ubat cair darah), mengandung atau alah ikan, tanya doktor dulu.',
  timedDisclaimers: [
    {text: 'Kajian guna campuran omega-3, omega-6 dan antioksidan, bukan produk ini.', startMs: 23867, endMs: 30667},
  ],
};
