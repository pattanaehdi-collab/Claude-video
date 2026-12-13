// Transcribe public/input.mp4 with whisper.cpp (runs locally, no API key).
// Writes public/captions.json (word-level) + public/video-meta.json.
// Usage: npm run transcribe -- [--model large-v3-turbo] [--lang ms]
// Voiceover for the Explainer: npm run transcribe:vo
//   (= --input public/explainer/voiceover.mp3 --out public/explainer/captions.json; audio-only is fine)
import {execSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {
  downloadWhisperModel,
  installWhisperCpp,
  transcribe,
  toCaptions,
} from '@remotion/install-whisper-cpp';

const arg = (name, def) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : def;
};
const MODEL = arg('model', 'large-v3-turbo');
const LANG = arg('lang', 'ms'); // Bahasa Melayu (handles rojak BM/English fine)
const INPUT = path.resolve(arg('input', 'public/input.mp4'));
const OUT = path.resolve(arg('out', 'public/captions.json'));
const WHISPER_DIR = path.resolve('.whisper');
const VERSION = '1.7.4';

if (!fs.existsSync(INPUT)) {
  console.error(`Input not found: ${INPUT}`);
  process.exit(1);
}

// Video metadata for the Main composition (size, fps, duration). Skipped for audio-only input.
const probe = JSON.parse(
  execSync(
    `ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,side_data_list:stream_tags=rotate:format=duration -of json "${INPUT}"`,
  ).toString(),
);
const s = probe.streams?.[0];
if (s && arg('out', null) === null) {
  const [n, d] = s.r_frame_rate.split('/').map(Number);
  let {width, height} = s;
  const rot = Math.abs(
    Number(s.tags?.rotate ?? s.side_data_list?.find((x) => x.rotation)?.rotation ?? 0),
  );
  if (rot === 90 || rot === 270) [width, height] = [height, width];
  const meta = {
    width,
    height,
    fps: Math.round((n / d) * 100) / 100,
    durationInSeconds: Number(probe.format.duration),
  };
  fs.writeFileSync('public/video-meta.json', JSON.stringify(meta, null, 2));
  console.log('Video meta:', meta);
}

await installWhisperCpp({to: WHISPER_DIR, version: VERSION});
await downloadWhisperModel({model: MODEL, folder: WHISPER_DIR});

const wav = path.join(WHISPER_DIR, 'audio16k.wav');
execSync(`ffmpeg -y -v error -i "${INPUT}" -ar 16000 -ac 1 -c:a pcm_s16le "${wav}"`);

const out = await transcribe({
  inputPath: wav,
  whisperPath: WHISPER_DIR,
  whisperCppVersion: VERSION,
  model: MODEL,
  tokenLevelTimestamps: true,
  splitOnWord: true,
  language: LANG,
  onProgress: (p) => process.stdout.write(`\rTranscribing ${(p * 100).toFixed(0)}%`),
});
const {captions} = toCaptions({whisperCppOutput: out});
fs.mkdirSync(path.dirname(OUT), {recursive: true});
fs.writeFileSync(OUT, JSON.stringify(captions, null, 2));
console.log(`\nWrote ${captions.length} words to ${path.relative(process.cwd(), OUT)}`);
console.log(captions.map((c) => c.text).join(''));
