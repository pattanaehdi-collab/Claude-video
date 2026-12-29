import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {fontFamily} from '../fonts';
import {
  BagCta, Burst, Capsule, Captions, Card, Check, Flash, GREEN, Gummy, INK, Label, Pill, Pop, PunchZoom, RED, Rays, Ring, Sfx, Shake, Stamp, Warning, Word, YELLOW, useMs,
} from '../ads/kit';
import {WIDTH, HEIGHT} from '../safe-zone';
import edit from '../../public/biotin/edit.json';

// Biotin Gummies talking-head ad: 8 AI clips (silences cut, 1.3x) with
// scene-matched stickers, yellow/white captions, watermark and disclaimer.

export type BiotinProps = {watermark: string; disclaimer: string};

const WORDS = edit.words as Word[];
export const BIOTIN_DURATION_MS = edit.durationMs;



const t = (text: string, clip: number, nth = 0) => {
  const hits = WORDS.filter((w) => w.clip === clip && w.text.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, '') === text);
  const w = hits[nth] ?? hits[0];
  if (!w) throw new Error(`word not found: ${text} (clip ${clip})`);
  return w.startMs;
};
const clipEnd = (c: number) => edit.clips[c].endMs;



const ElementTile: React.FC<{sym: string; num: string; name: string; color: string}> = ({sym, num, name, color}) => (
  <svg width={170} height={170} viewBox="0 0 170 170">
    <rect x="6" y="6" width="158" height="158" rx="22" fill={color} stroke={INK} strokeWidth="8" />
    <text x="20" y="40" fontFamily={fontFamily} fontWeight={800} fontSize="26" fill={INK}>{num}</text>
    <text x="85" y="112" textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize="72" fill={INK}>{sym}</text>
    <text x="85" y="148" textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize="20" fill={INK}>{name}</text>
  </svg>
);

const Leaf: React.FC = () => (
  <svg width={70} height={70} viewBox="0 0 100 100">
    <path d="M15 85 C15 35 50 10 90 10 C90 55 65 88 15 85z" fill={GREEN} stroke={INK} strokeWidth="7" />
    <path d="M20 80 L70 30" stroke={INK} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/** Magnifier over hair strands; the strands thin out to show "kurang nutrien". */
const HairLens: React.FC = () => {
  const ms = useMs();
  const t0 = t('nutrien', 3);
  const fade = interpolate(ms, [t0, t0 + 600], [1, 0.25], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <svg width={230} height={230} viewBox="0 0 230 230">
      <line x1="150" y1="150" x2="215" y2="215" stroke={INK} strokeWidth="22" strokeLinecap="round" />
      <circle cx="100" cy="100" r="82" fill="#FFF7ED" stroke={INK} strokeWidth="10" />
      {[50, 72, 94, 116, 138].map((x, i) => (
        <path
          key={x}
          d={`M${x} 40 C${x + 14} 75 ${x - 14} 115 ${x} 160`}
          stroke="#3B2314"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
          opacity={i % 2 ? fade : 1}
        />
      ))}
      <circle cx="122" cy="122" r="7" fill={RED} opacity={1 - fade + 0.2} />
    </svg>
  );
};

/** RM counter that runs up to 100+. */
const PriceCounter: React.FC<{from: number}> = ({from}) => {
  const ms = useMs();
  const v = Math.round(interpolate(ms, [from, from + 550], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return (
    <div style={{fontFamily, fontWeight: 900, fontSize: 120, lineHeight: 1, color: RED, WebkitTextStroke: `6px ${INK}`, paintOrder: 'stroke fill'}}>
      RM{v}
      {v >= 100 ? '+' : ''}
    </div>
  );
};

/** Capsules falling: "kena telan banyak". */
const PillRain: React.FC<{from: number; to: number}> = ({from, to}) => {
  const ms = useMs();
  if (ms < from || ms > to + 300) return null;
  const items = Array.from({length: 14}, (_, i) => i);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {items.map((i) => {
        const delay = (i * 97) % 700;
        const p = (ms - from - delay) / 1300;
        if (p < 0 || p > 1) return null;
        const x = 90 + ((i * 173) % 820);
        const y = interpolate(p, [0, 1], [380, 1250]);
        const colors = [
          ['#F97316', '#FDE68A'],
          ['#3B82F6', '#BFDBFE'],
          ['#EC4899', '#FBCFE8'],
        ][i % 3];
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, transform: `rotate(${p * 360 + i * 40}deg)`, opacity: p > 0.85 ? (1 - p) / 0.15 : 1}}>
            <Capsule size={110} a={colors[0]} b={colors[1]} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};


/* ---------- the edit ---------- */

export const Biotin: React.FC<BiotinProps> = ({watermark, disclaimer}) => {
  const {fps} = useVideoConfig();
  const f = (ms: number) => Math.round((ms / 1000) * fps);

  // beats (ms in the edited video)
  const bBiotin = t('biotin', 0);
  const bZinc = t('zinc', 1);
  const bFolic = t('folic', 2);
  const bNutrien = t('nutrien', 3);
  const b100 = t('100', 4);
  const bTelan = t('telan', 4);
  const bGummies = t('biotin', 5);
  const bKunyah = t('kunyah', 5);
  const bDua = t('dua', 5);
  const bTujuh = t('tujuh', 6);
  const bSihat = t('sihat', 6);
  const bTebal = t('tebal', 6);
  const bKuat = t('kuat', 6);
  const bStok = t('stok', 7);
  const bBeg = t('beg', 7);
  const brollIn = bKunyah - 80;
  const brollOut = Math.min(t('sehari', 5) + 450, clipEnd(5));

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <PunchZoom beats={[bBiotin, bZinc, bFolic, bNutrien, b100, bGummies, bTujuh, bStok, bBeg]} shakeAt={b100 + 450}>
        <OffthreadVideo src={staticFile('biotin/edited.mp4')} />
      </PunchZoom>

      {/* b-roll: hand takes a gummy, while she says "kunyah je macam gula-gula" */}
      <Sequence from={f(brollIn)} durationInFrames={f(brollOut) - f(brollIn)}>
        <OffthreadVideo src={staticFile('biotin/raw/c9.mp4')} muted playbackRate={1.3} startFrom={Math.round(0.8 * fps)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>

      <Flash at={brollIn} />
      <Flash at={brollOut} />

      {/* 1 · bertompok → biotin */}
      <Ring from={250} to={bBiotin - 100} cx={0.25 * WIDTH} cy={0.53 * HEIGHT} r={150} />
      <Pop from={bBiotin - 120} to={clipEnd(0) - 60} x={60} y={330} rotate={-4}>
        <Card>
          <Capsule size={190} />
          <Label size={64}>Biotin</Label>
          <Pill bg={GREEN}>Vitamin B7</Pill>
        </Card>
      </Pop>

      {/* 2 · gugur → zinc */}
      <Pop from={bZinc - 120} to={clipEnd(1) - 60} x={60} y={330} rotate={3}>
        <Card>
          <ElementTile sym="Zn" num="30" name="ZINC" color="#BAE6FD" />
          <Label size={56}>Zinc</Label>
        </Card>
      </Pop>

      {/* 3 · sihat → folic acid */}
      <Pop from={bFolic - 120} to={clipEnd(2) - 60} x={60} y={330} rotate={-3}>
        <Card>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <ElementTile sym="B9" num="" name="FOLATE" color="#BBF7D0" />
            <Leaf />
          </div>
          <Label size={52}>Folic Acid</Label>
        </Card>
      </Pop>

      {/* 4 · nutrien dari dalam */}
      <Pop from={bNutrien - 200} to={clipEnd(3) - 60} x={600} y={800} rotate={3}>
        <Card pad={18}>
          <HairLens />
          <Label size={40}>Kurang nutrien</Label>
          <Pill bg={RED}>Dari dalam</Pill>
        </Card>
      </Pop>

      {/* 5 · RM100+ sebulan, telan banyak */}
      <Pop from={b100 - 150} to={bTelan - 100} x={250} y={700} rotate={-3} burst={RED}>
        <Shake at={b100 + 450}>
          <Card>
            <PriceCounter from={b100 - 100} />
            <Pill>Sebulan</Pill>
          </Card>
        </Shake>
        <Stamp at={b100 + 450} text="Mahal!" />
      </Pop>
      <PillRain from={bTelan - 100} to={clipEnd(4)} />
      <Pop from={bTelan} to={clipEnd(4) - 60} x={300} y={900} rotate={2}>
        <Card>
          <Label size={50}>Telan banyak</Label>
          <Pill bg={RED}>Tiap-tiap hari</Pill>
        </Card>
      </Pop>

      {/* 6 · product: senang & jimat, kunyah, 2 biji sehari */}
      <Pop from={bGummies - 150} to={brollIn - 40} x={60} y={620} rotate={-3} burst={GREEN}>
        <Rays size={620} color="#FDE047" />
        <Card>
          <Label size={36}>Nature&apos;s Key</Label>
          <Label size={52} color="#16A34A">Biotin Gummies</Label>
          <Pill bg={GREEN}>Senang &amp; jimat</Pill>
        </Card>
      </Pop>
      <Pop from={bKunyah} to={bDua - 60} x={220} y={330} rotate={-2}>
        <Card bg={YELLOW}>
          <Label size={64}>Kunyah je 🍬</Label>
        </Card>
      </Pop>
      <Pop from={bDua - 60} to={clipEnd(5) - 60} x={240} y={330} rotate={2}>
        <Card>
          <div style={{display: 'flex', gap: 14}}>
            <Gummy />
            <Gummy />
          </div>
          <Label size={56}>2 biji sehari</Label>
        </Card>
      </Pop>

      {/* 7 · +7 nutrien, benefits */}
      <Pop from={bTujuh - 150} to={bSihat - 200} x={60} y={640} rotate={-4} burst={GREEN}>
        <Rays size={520} color="#86EFAC" />
        <Card>
          <div style={{fontFamily, fontWeight: 900, fontSize: 130, lineHeight: 1, color: GREEN, WebkitTextStroke: `6px ${INK}`, paintOrder: 'stroke fill'}}>+7</div>
          <Label size={44}>Nutrien lain</Label>
        </Card>
      </Pop>
      <Pop from={bSihat - 200} to={clipEnd(6) - 60} x={500} y={880} rotate={2}>
        <Card pad={24}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start'}}>
            <Check label="Lebih sihat" at={bSihat - 120} />
            <Check label="Lebih tebal" at={bTebal - 120} />
            <Check label="Lebih kuat" at={bKuat - 120} />
          </div>
          <div style={{fontSize: 22, fontWeight: 700, color: '#555'}}>*Hasil berbeza ikut individu</div>
        </Card>
      </Pop>

      {/* 8 · stok, beg kuning */}
      <Pop from={bStok - 150} to={bBeg - 120} x={60} y={330} rotate={-3} burst={RED}>
        <Card>
          <Warning />
          <Label size={48}>Stok tak banyak</Label>
        </Card>
      </Pop>
      <Pop from={bBeg - 120} to={BIOTIN_DURATION_MS + 500} x={70} y={760} rotate={-3}>
        <Rays size={560} />
        <BagCta />
      </Pop>

      <Captions words={WORDS} />

      {/* watermark + disclaimer */}
      <div
        style={{
          position: 'absolute',
          top: 1392,
          left: 80,
          right: 170,
          textAlign: 'center',
          color: 'rgba(255,255,255,0.8)',
          fontFamily,
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: 1,
          textShadow: '0 2px 6px rgba(0,0,0,0.8)',
        }}
      >
        {watermark}
      </div>
      <div style={{position: 'absolute', bottom: 70, width: '100%', textAlign: 'center', fontFamily, fontWeight: 600, fontSize: 22, color: 'white', textShadow: '0 1px 4px rgba(0,0,0,0.9)'}}>
        {disclaimer}
      </div>

      {/* sound effects */}
      <Sfx at={250} name="whoosh" volume={0.25} />
      {[bBiotin, bZinc, bFolic, bNutrien, bGummies, bTujuh, bStok].map((at, i) => (
        <Sfx key={i} at={at - 120} name="pop" volume={0.4} />
      ))}
      <Sfx at={b100 - 100} name="impact" volume={0.35} />
      <Sfx at={b100 + 450} name="impact" volume={0.3} />
      <Sfx at={bTelan - 100} name="boing" volume={0.25} />
      <Sfx at={brollOut} name="whoosh" volume={0.25} />
      <Sfx at={brollIn} name="whoosh" volume={0.3} />
      <Sfx at={bDua - 60} name="pop" volume={0.4} />
      {[bSihat, bTebal, bKuat].map((at, i) => (
        <Sfx key={`d${i}`} at={at - 120} name="ding" volume={0.3} />
      ))}
      <Sfx at={bBeg - 120} name="sparkle" volume={0.35} />
    </AbsoluteFill>
  );
};

