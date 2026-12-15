#!/usr/bin/env python3
"""Turn an ElevenLabs take into the Explainer's voiceover.mp3 + captions.json.

Usage:
  python3 scripts/finish_voiceover.py take.mp3 words.json [--speed 1.2] [--out public/explainer/<video>]

words.json is the `words` list ElevenLabs returns for the take (or a transcript's
words.json, {"words": [...]}):
  [{"text": "Bro,", "start": 0, "end": 0.56}, ...]

The audio is sped up with ffmpeg atempo (house style: 1.2x) and loudness
normalised for TikTok (-14 LUFS, -1.5 dBTP); word timings are divided by the
same speed so the karaoke text stays in sync.
"""
import argparse
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

p = argparse.ArgumentParser()
p.add_argument('audio')
p.add_argument('words')
p.add_argument('--speed', type=float, default=1.2)
p.add_argument('--out', default=str(ROOT / 'public' / 'explainer'))
a = p.parse_args()

OUT = Path(a.out)
OUT.mkdir(parents=True, exist_ok=True)
raw = json.load(open(a.words))
if isinstance(raw, dict):
    raw = raw['words']
words = [w for w in raw if w.get('type', 'word') == 'word']
caps = []
for w in words:
    s = w['start'] / a.speed * 1000
    e = w['end'] / a.speed * 1000
    caps.append({'text': ' ' + w['text'], 'startMs': round(s), 'endMs': round(e),
                 'timestampMs': round((s + e) / 2), 'confidence': 1})
(OUT / 'captions.json').write_text(json.dumps(caps, indent=1))

subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', a.audio, '-af',
                f'atempo={a.speed},loudnorm=I=-14:TP=-1.5:LRA=11',
                '-ar', '44100', '-b:a', '192k', str(OUT / 'voiceover.mp3')], check=True)
print(f'{len(caps)} words, ends at {caps[-1]["endMs"] / 1000:.2f}s -> {OUT}')
