import React, {useMemo} from 'react';
import type {Caption} from '@remotion/captions';
import {useAudioData} from '@remotion/media-utils';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';
import {HEIGHT, SAFE, WIDTH} from '../safe-zone';
import {SoundEffects} from '../components/SoundEffects';
import {SafeZoneOverlay} from '../components/SafeZoneOverlay';
import type {SfxCue} from '../types';
import {KaraokeTitle} from './KaraokeTitle';
import {Newsprint} from './Newsprint';
import {Presenter} from './icons-men';
import {PresenterWoman} from './icons-women';
import {Badge, VisualView, type VisualCtx} from './visuals';
import {BLUE, CREAM, HARD_SHADOW, INK, MONO_FONT, color} from './theme';
import {buildTimeline} from './timing';
import type {ExplainerConfig, TimedScene} from './types';

export type ExplainerProps = {
  showSafeZone: boolean;
  /** word timings of the voiceover; null = no voiceover, auto timing */
  captions: Caption[] | null;
};

// Layout (1080x1920). Title and picture stay inside the TikTok/IG safe box.
/** Subtitle chunks sit on this line (their bottom edge), just above the picture. */
const TITLE_BOTTOM = 760;
/** Tall visuals (product image, footage, meter) reach higher, so their subtitle sits a little higher. */
const TITLE_BOTTOM_TALL = 700;
const VISUAL_CENTER_Y = 1020;
const LABEL_TOP = 1310;
/** frameBox layout: black square around the picture; subtitles sit above it. */
const BOX = 760;
const BOX_TOP = VISUAL_CENTER_Y - BOX / 2;
const TITLE_BOTTOM_BOXED = BOX_TOP - 30;

const Glow: React.FC<{c: string}> = ({c}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <div
      style={{
        position: 'absolute',
        left: WIDTH / 2 - 380,
        top: VISUAL_CENTER_Y - 420,
        width: 760,
        height: 760,
        borderRadius: '50%',
        background: c,
        opacity: 0.2 * o,
        filter: 'blur(120px)',
      }}
    />
  );
};

/** Full-screen B-roll: muted footage filling the frame, slow push-in, cream fade at the top for the subtitles. */
const FullClip: React.FC<{src: string; startFrom: number; shiftX: number; shiftY?: number; plain?: boolean}> = ({src, startFrom, shiftX, shiftY = 0, plain = false}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  // enough zoom that the sideways shift never shows an edge
  const base = 1.04 + Math.max((2 * Math.abs(shiftX)) / WIDTH, (2 * Math.abs(shiftY)) / HEIGHT);
  const zoom = interpolate(frame, [0, durationInFrames], [base, base + 0.06]);
  const fade = interpolate(frame, [0, 6], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{opacity: fade}}>
      <AbsoluteFill style={{transform: `translate(${shiftX}px, ${shiftY}px) scale(${zoom})`}}>
        <OffthreadVideo src={staticFile(src)} muted startFrom={Math.round(startFrom * fps)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
      {plain ? null : <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: 760,
          background: `linear-gradient(to bottom, ${CREAM} 0%, ${CREAM}E6 45%, ${CREAM}00 100%)`,
        }}
      />}
    </AbsoluteFill>
  );
};

const SceneView: React.FC<{ts: TimedScene; maxWords: number; boxed: boolean}> = ({ts, maxWords, boxed}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {scene} = ts;
  const durMs = ts.endMs - ts.startMs;
  const numberWord = ts.lines.flat().find((w) => /\d/.test(w.text));
  const ctx: VisualCtx = {
    durMs,
    spokenStartMs: ts.spokenStartMs,
    spokenEndMs: ts.spokenEndMs,
    numberAtMs: numberWord?.atMs ?? ts.spokenStartMs,
    words: ts.lines.flat(),
  };
  const span = ts.spokenEndMs - ts.spokenStartMs;
  const at = (ms: number) => Math.round((ms / 1000) * fps);
  const labelP = spring({frame: frame - at(ts.spokenStartMs + span * 0.45), fps, config: {damping: 11, stiffness: 190}});
  const stampP = spring({frame: frame - at(ts.spokenStartMs + span * 0.65), fps, config: {damping: 9, stiffness: 220}});
  const footer =
    scene.footer ?? `RAJAH ${String(ts.index + 1).padStart(2, '0')} · ${(scene.visual?.type ?? 'TEKS').toUpperCase()}`;

  const full = scene.visual?.type === 'clip' && scene.visual.fullscreen ? scene.visual : null;

  return (
    <AbsoluteFill>
      {full ? (
        <FullClip src={full.src} startFrom={full.startFrom ?? 0} shiftX={full.shiftX ?? 0} shiftY={full.shiftY ?? 0} plain={full.plain} />
      ) : (
        <Glow c={color(scene.glow, '#9AA3B5')} />
      )}
      {boxed && !full ? (
        <div
          style={{
            position: 'absolute',
            left: (WIDTH - BOX) / 2,
            top: BOX_TOP,
            width: BOX,
            height: BOX,
            border: `8px solid ${INK}`,
            boxSizing: 'border-box',
          }}
        />
      ) : null}
      <div
        style={{position: 'absolute', bottom: full?.plain ? 520 : HEIGHT - (boxed ? TITLE_BOTTOM_BOXED : scene.visual?.type === 'product' || scene.visual?.type === 'clip' || scene.visual?.type === 'meter' ? TITLE_BOTTOM_TALL : TITLE_BOTTOM), left: SAFE.left, right: SAFE.left, display: 'flex', justifyContent: 'center', alignItems: 'flex-end'}}
      >
        {full?.plain ? (
          <div style={{background: `${CREAM}EE`, border: `6px solid ${INK}`, borderRadius: 34, padding: '14px 30px 10px', boxShadow: '0 10px 0 rgba(0,0,0,0.25)'}}>
            <KaraokeTitle lines={ts.lines} colors={scene.colors} marker={scene.marker} maxWords={maxWords} />
          </div>
        ) : (
          <KaraokeTitle lines={ts.lines} colors={scene.colors} marker={scene.marker} maxWords={maxWords} />
        )}
      </div>
      {scene.visual && !full ? (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: VISUAL_CENTER_Y - 300,
            height: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{transform: boxed || scene.visualScale ? `scale(${(boxed ? 0.84 : 1) * (scene.visualScale ?? 1)})` : undefined}}>
            <VisualView v={scene.visual} ctx={ctx} />
          </div>
        </div>
      ) : null}
      {scene.label ? (
        <div style={{position: 'absolute', top: LABEL_TOP, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Badge text={scene.label} p={labelP} />
        </div>
      ) : null}
      {scene.stamp ? (
        <div style={{position: 'absolute', top: LABEL_TOP - 10, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div
            style={{
              fontFamily,
              fontWeight: 900,
              fontSize: 50,
              color: '#E5362F',
              background: 'white',
              border: '7px solid #E5362F',
              borderRadius: 14,
              padding: '8px 26px',
              boxShadow: HARD_SHADOW,
              transform: `rotate(-8deg) scale(${interpolate(stampP, [0, 1], [2.2, 1])})`,
              opacity: Math.min(1, stampP * 2),
              textTransform: 'uppercase',
            }}
          >
            {scene.stamp}
          </div>
        </div>
      ) : null}
      <div
        style={{
          position: 'absolute',
          bottom: 60,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: MONO_FONT,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: '0.12em',
          color: BLUE,
          opacity: 0.8,
        }}
      >
        {footer}
      </div>
    </AbsoluteFill>
  );
};

const Chrome: React.FC<{brand: string; disclaimer?: string}> = ({brand, disclaimer}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 12, background: 'rgba(59,91,219,0.15)'}}>
        <div style={{width: `${(frame / Math.max(1, durationInFrames - 1)) * 100}%`, height: '100%', background: BLUE}} />
      </div>
      <div
        style={{
          position: 'absolute',
          top: SAFE.top - 80,
          left: SAFE.left,
          fontFamily,
          fontWeight: 900,
          fontSize: 30,
          color: INK,
          background: 'white',
          border: `5px solid ${INK}`,
          borderRadius: 14,
          padding: '8px 18px',
          boxShadow: '6px 7px 0 rgba(28,26,43,0.9)',
          transform: 'rotate(-3deg)',
        }}
      >
        {brand}
      </div>
      {disclaimer ? (
        <div
          style={{
            position: 'absolute',
            top: HEIGHT - SAFE.bottom + 22,
            left: SAFE.left,
            right: SAFE.right,
            textAlign: 'center',
            fontFamily,
            fontWeight: 600,
            fontStyle: 'italic',
            fontSize: 28,
            color: 'rgba(28,26,43,0.7)',
          }}
        >
          {disclaimer}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Loudness (0..1) of the voiceover around the current frame, read from the audio samples. */
const useVoiceLevel = (src: string) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const audio = useAudioData(staticFile(src));
  return useMemo(() => {
    if (!audio) return 0;
    const wave = audio.channelWaveforms[0];
    const win = Math.round(audio.sampleRate / fps);
    const start = Math.round((frame / fps) * audio.sampleRate);
    let sum = 0;
    let n = 0;
    for (let i = Math.max(0, start - win / 2); i < Math.min(wave.length, start + win); i++) {
      sum += wave[i] * wave[i];
      n++;
    }
    const rms = n ? Math.sqrt(sum / n) : 0;
    // speech after loudnorm sits around 0.05-0.25 RMS; below ~0.02 is silence between words
    return interpolate(rms, [0.02, 0.16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  }, [audio, frame, fps]);
};

/** Which side the presenter stands on right now (scene.presenter), or null to hide him. */
const usePresenterSide = (timeline: TimedScene[]) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const ts = timeline.find((t) => ms >= t.startMs && ms < t.endMs) ?? timeline[timeline.length - 1];
  const side = ts?.scene.presenter ?? 'right';
  const v = ts?.scene.visual;
  const full = v?.type === 'clip' && !!v.fullscreen;
  return side === 'hide' ? null : {side, full};
};

const PresenterBox: React.FC<{talk: number; timeline: TimedScene[]; woman?: boolean}> = ({talk, timeline, woman}) => {
  const where = usePresenterSide(timeline);
  if (!where) return null;
  return (
    <div style={{position: 'absolute', bottom: -20, ...(where.side === 'left' ? {left: 0, transform: 'scaleX(-1)'} : {right: 0})}}>
      {/* smaller over full-screen B-roll so the product stays clear */}
      {woman ? <PresenterWoman size={where.full ? 340 : 450} talk={talk} /> : <Presenter size={where.full ? 340 : 450} talk={talk} />}
    </div>
  );
};

/** Presenter whose mouth follows the loudness of the voiceover (lip sync). */
const PresenterVoice: React.FC<{src: string; timeline: TimedScene[]; woman?: boolean}> = ({src, timeline, woman}) => (
  <PresenterBox talk={useVoiceLevel(src)} timeline={timeline} woman={woman} />
);

/** Presenter for drafts without a voiceover: mouth flaps while a line would be spoken. */
const PresenterDraft: React.FC<{timeline: TimedScene[]; woman?: boolean}> = ({timeline, woman}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const speaking = timeline.some((t) => ms >= t.startMs + t.spokenStartMs && ms <= t.startMs + t.spokenEndMs + 200);
  return <PresenterBox talk={speaking ? 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.9)) : 0} timeline={timeline} woman={woman} />;
};

/** Sound cues derived from the scenes: pop on every cut, click on stamps, ding when a counter lands. */
const buildSfx = (timeline: TimedScene[]): SfxCue[] => {
  const cues: SfxCue[] = [];
  timeline.forEach((ts) => {
    const s = ts.scene;
    const span = ts.spokenEndMs - ts.spokenStartMs;
    if (s.sfx !== null) cues.push({sfx: s.sfx ?? (ts.index === 0 ? 'whoosh' : 'pop'), atMs: ts.startMs, volume: 0.35});
    if (s.stamp) cues.push({sfx: 'impact', atMs: ts.startMs + ts.spokenStartMs + span * 0.65, volume: 0.4});
    if (s.visual?.type === 'emojiRow' && s.visual.cross) cues.push({sfx: 'boing', atMs: ts.startMs + ts.spokenEndMs - 100, volume: 0.4});
    if (s.visual?.type === 'counter') {
      const n = ts.lines.flat().find((w) => /\d/.test(w.text));
      cues.push({sfx: 'ding', atMs: ts.startMs + (n?.atMs ?? ts.spokenStartMs) + 700, volume: 0.4});
    }
    if (s.visual?.type === 'illustration' && s.visual.name === 'brittle-hair')
      cues.push({sfx: 'click', atMs: ts.startMs + ts.spokenStartMs + span * 0.55, volume: 0.5});
    if (s.visual?.type === 'battery' && s.visual.to > s.visual.from) cues.push({sfx: 'riser', atMs: ts.startMs + ts.spokenStartMs, volume: 0.25});
  });
  return cues;
};

export const makeExplainer = (config: ExplainerConfig) => {
  const Explainer: React.FC<ExplainerProps> = ({showSafeZone, captions}) => {
    const {fps} = useVideoConfig();
    const timeline = useMemo(() => buildTimeline(config, captions), [captions]);
    const sfx = useMemo(() => buildSfx(timeline), [timeline]);
    const f = (ms: number) => Math.round((ms / 1000) * fps);
    return (
      <AbsoluteFill style={{background: CREAM}}>
        <Newsprint />
        {timeline.map((ts) => (
          <Sequence key={ts.index} from={f(ts.startMs)} durationInFrames={Math.max(1, f(ts.endMs) - f(ts.startMs))} name={`Rajah ${ts.index + 1}`}>
            <SceneView ts={ts} maxWords={config.maxWordsPerChunk ?? 3} boxed={!!config.frameBox} />
          </Sequence>
        ))}
        <Chrome brand={config.brand} disclaimer={config.disclaimer} />
        {config.presenter ? (
          config.voiceover && captions ? <PresenterVoice src={config.voiceover} timeline={timeline} woman={config.presenterStyle === 'woman'} /> : <PresenterDraft timeline={timeline} woman={config.presenterStyle === 'woman'} />
        ) : null}
        {config.voiceover && captions ? <Audio src={staticFile(config.voiceover)} /> : null}
        {config.music ? <Audio src={staticFile(config.music)} volume={config.musicVolume ?? 0.12} loop /> : null}
        <SoundEffects cues={sfx} />
        {showSafeZone ? <SafeZoneOverlay /> : null}
      </AbsoluteFill>
    );
  };
  return Explainer;
};
