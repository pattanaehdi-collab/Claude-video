"""AI voiceover for the Explainer, with exact word timings (no whisper needed).

Reads public/explainer/voiceover.txt (one sentence per line), speaks each line with a
Microsoft Edge neural voice and writes:
  public/explainer/voiceover.mp3   - the joined voiceover
  public/explainer/captions.json   - word timings for the karaoke text

Usage: npm run voiceover -- [--voice ms-MY-YasminNeural|ms-MY-OsmanNeural] [--rate +22%]
Needs: pip install edge-tts, ffmpeg. Write words the way they should SOUND
(e.g. "Kerlif" for Careleaf, "B tujuh" for B7); the on-screen text stays in script.ts.
"""
import argparse, asyncio, json, os, ssl, subprocess, tempfile

import edge_tts
import edge_tts.communicate as communicate

ap = argparse.ArgumentParser()
ap.add_argument('--voice', default='ms-MY-YasminNeural')
ap.add_argument('--rate', default='+22%')
ap.add_argument('--input', default='public/explainer/voiceover.txt')
ap.add_argument('--out', default='public/explainer/voiceover.mp3')
ap.add_argument('--captions', default='public/explainer/captions.json')
ap.add_argument('--gap', type=float, default=0.22, help='seconds of silence between lines')
args = ap.parse_args()

# Honour a custom CA bundle (e.g. behind a corporate / sandbox proxy)
if os.environ.get('SSL_CERT_FILE'):
    communicate.SSL_CTX = ssl.create_default_context(cafile=os.environ['SSL_CERT_FILE'])


def ff(*a):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)


async def speak(lines, d):
    out = []
    for i, line in enumerate(lines):
        words = []
        with open(f'{d}/{i}.mp3', 'wb') as f:
            stream = edge_tts.Communicate(line, args.voice, rate=args.rate, boundary='WordBoundary').stream()
            async for ch in stream:
                if ch['type'] == 'audio':
                    f.write(ch['data'])
                elif ch['type'] == 'WordBoundary':
                    words.append((ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7))
        print(f'{i + 1}/{len(lines)} {line}')
        out.append(words)
    return out


lines = [l.strip() for l in open(args.input, encoding='utf-8') if l.strip()]
with tempfile.TemporaryDirectory() as d:
    all_words = asyncio.run(speak(lines, d))
    ff('-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(args.gap), f'{d}/gap.wav')
    caps, t, listing = [], 0.0, []
    for i, words in enumerate(all_words):
        a = max(0.0, words[0][1] - 0.04)  # cut the silence around each line
        b = words[-1][2] + 0.12
        ff('-i', f'{d}/{i}.mp3', '-af', f'atrim={a}:{b},asetpts=PTS-STARTPTS', '-ar', '24000', '-ac', '1', f'{d}/c{i}.wav')
        for text, s, e in words:
            ms = round((t + s - a) * 1000)
            caps.append({'text': ' ' + text, 'startMs': ms, 'endMs': round((t + e - a) * 1000), 'timestampMs': ms, 'confidence': 1})
        listing += [f"file '{d}/c{i}.wav'", f"file '{d}/gap.wav'"]
        t += (b - a) + args.gap
    open(f'{d}/list.txt', 'w').write('\n'.join(listing) + '\n')
    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    ff('-f', 'concat', '-safe', '0', '-i', f'{d}/list.txt', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '44100', '-b:a', '192k', args.out)
json.dump(caps, open(args.captions, 'w'), ensure_ascii=False, indent=2)
print(f'Wrote {args.out} ({t:.1f}s) and {args.captions} ({len(caps)} words)')
