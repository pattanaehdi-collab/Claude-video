import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';
import {HEIGHT, WIDTH} from '../safe-zone';

// A dialogue scene built from one still image: every line cuts to a zoomed
// shot of the character speaking, with word-by-word captions.

export type Word = {text: string; startMs: number; endMs: number};

export type Line = {
  speaker: string;
  audio: string;
  /** when the line starts in the scene, ms */
  atMs: number;
  /** ms cut from the start of the audio file (silence or tags) */
  trimMs?: number;
  /** face to frame, as a fraction of the image (0-1) */
  focus: {x: number; y: number};
  /** zoom on the face, 1 = whole image */
  scale: number;
  /** word timings relative to the audio file */
  words: Word[];
  /** words per caption page */
  pages: number[];
  /** optional animated clip (image-to-video) used in place of the still, played muted from the line's start */
  video?: {src: string; width: number; height: number};
};

export type StillSceneProps = {
  image: string;
  imageSize: {width: number; height: number};
  lines: Line[];
  endMs: number;
  disclaimer?: string;
};

const YELLOW = '#FFE600';
/** where the face sits in the frame, vertically */
const FACE_Y = 0.34;

const Shot: React.FC<{image: string; imageSize: StillSceneProps['imageSize']; line: Line; durationMs: number}> = ({
  image,
  imageSize,
  line,
  durationMs,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // the image is laid out to cover the frame, then zoomed on the speaker
  const size = line.video ?? imageSize;
  const cover = Math.max(WIDTH / size.width, HEIGHT / size.height);
  const w = size.width * cover;
  const h = size.height * cover;
  const punch = spring({frame, fps, config: {damping: 16, stiffness: 160}, durationInFrames: 10});
  const drift = interpolate(frame, [0, (durationMs / 1000) * fps], [0, 0.06], {extrapolateRight: 'clamp'});
  const s = line.scale * (0.94 + 0.06 * punch + drift);
  const sw = w * s;
  const sh = h * s;
  const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
  const x = clamp(WIDTH / 2 - line.focus.x * sw, WIDTH - sw, 0);
  const y = clamp(HEIGHT * FACE_Y - line.focus.y * sh, HEIGHT - sh, 0);
  return (
    <AbsoluteFill style={{backgroundColor: 'black', overflow: 'hidden'}}>
      {line.video ? (
        <OffthreadVideo
          src={staticFile(line.video.src)}
          muted
          startFrom={Math.round(((line.trimMs ?? 0) / 1000) * fps)}
          style={{position: 'absolute', left: x, top: y, width: sw, height: sh}}
        />
      ) : (
        <Img src={staticFile(image)} style={{position: 'absolute', left: x, top: y, width: sw, height: sh}} />
      )}
    </AbsoluteFill>
  );
};

const CaptionPage: React.FC<{words: Word[]; startMs: number}> = ({words, startMs}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = startMs + (frame / fps) * 1000;
  const enter = spring({frame, fps, config: {damping: 12, stiffness: 240}, durationInFrames: 6});
  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          top: HEIGHT * 0.62,
          left: 90,
          right: 170,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '0 16px',
          fontFamily,
          fontWeight: 900,
          fontSize: 66,
          lineHeight: 1.1,
          textTransform: 'uppercase',
          transform: `scale(${interpolate(enter, [0, 1], [0.8, 1])})`,
        }}
      >
        {words.map((wd, i) => {
          const until = words[i + 1]?.startMs ?? wd.endMs + 250;
          const active = ms >= wd.startMs && ms < until;
          return (
            <span
              key={i}
              style={{
                color: active ? YELLOW : 'white',
                WebkitTextStroke: '9px black',
                paintOrder: 'stroke fill',
                textShadow: '0 4px 10px rgba(0,0,0,0.6)',
              }}
            >
              {wd.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const StillScene: React.FC<StillSceneProps> = ({image, imageSize, lines, endMs, disclaimer}) => {
  const {fps} = useVideoConfig();
  const f = (ms: number) => Math.round((ms / 1000) * fps);
  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      {lines.map((line, i) => {
        const shotEnd = lines[i + 1]?.atMs ?? endMs;
        const trim = line.trimMs ?? 0;
        // words in scene time
        const words = line.words.map((wd) => ({...wd, startMs: line.atMs + wd.startMs - trim, endMs: line.atMs + wd.endMs - trim}));
        const pages: Word[][] = [];
        let k = 0;
        for (const n of line.pages) {
          pages.push(words.slice(k, k + n));
          k += n;
        }
        return (
          <React.Fragment key={i}>
            <Sequence from={f(line.atMs)} durationInFrames={f(shotEnd) - f(line.atMs)}>
              <Shot image={image} imageSize={imageSize} line={line} durationMs={shotEnd - line.atMs} />
              <Audio src={staticFile(line.audio)} startFrom={f(trim)} />
            </Sequence>
            {pages.map((p, j) => {
              const start = p[0].startMs;
              const end = j + 1 < pages.length ? pages[j + 1][0].startMs : Math.min(shotEnd, p[p.length - 1].endMs + 300);
              return (
                <Sequence key={`${i}-${j}`} from={f(start)} durationInFrames={Math.max(1, f(end) - f(start))}>
                  <CaptionPage words={p} startMs={start} />
                </Sequence>
              );
            })}
          </React.Fragment>
        );
      })}
      {disclaimer ? (
        <div
          style={{
            position: 'absolute',
            bottom: 70,
            width: '100%',
            textAlign: 'center',
            fontFamily,
            fontWeight: 600,
            fontSize: 22,
            color: 'white',
            textShadow: '0 1px 4px rgba(0,0,0,0.9)',
          }}
        >
          {disclaimer}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
