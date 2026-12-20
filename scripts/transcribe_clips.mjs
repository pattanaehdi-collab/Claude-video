// Transcribe several clips with whisper.cpp (local) and write word timings per clip.
// Usage: node scripts/transcribe_clips.mjs <out.json> <clip1.mp4> <clip2.mp4> ...
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {transcribe, toCaptions} from '@remotion/install-whisper-cpp';

const [out, ...clips] = process.argv.slice(2);
const WHISPER_DIR = path.resolve('.whisper');
const result = {};
for (const clip of clips) {
  const wav = path.join(WHISPER_DIR, 'clip16k.wav');
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', clip, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav]);
  const res = await transcribe({
    inputPath: wav,
    whisperPath: WHISPER_DIR,
    whisperCppVersion: '1.7.4',
    model: 'large-v3-turbo',
    tokenLevelTimestamps: true,
    splitOnWord: true,
    language: 'ms',
  });
  const {captions} = toCaptions({whisperCppOutput: res});
  result[path.basename(clip)] = captions.map((c) => ({text: c.text.trim(), startMs: c.startMs, endMs: c.endMs, dtwMs: c.timestampMs}));
  console.log(path.basename(clip), '→', captions.map((c) => c.text).join(''));
}
fs.writeFileSync(out, JSON.stringify(result, null, 2));
