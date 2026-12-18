#!/usr/bin/env bash
# Download sherpa-onnx Whisper small + Silero VAD from the k2-fsa/sherpa-onnx GitHub release (asr-models).
set -euo pipefail
cd "$(dirname "$0")/.." && mkdir -p .whisper && cd .whisper
B=https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models
[ -f silero_vad.onnx ] || curl -fL -o silero_vad.onnx "$B/silero_vad.onnx"
if [ ! -f sherpa-onnx-whisper-small/small-encoder.int8.onnx ]; then
  curl -fL -o whisper-small.tar.bz2 "$B/sherpa-onnx-whisper-small.tar.bz2"
  tar xjf whisper-small.tar.bz2 && rm whisper-small.tar.bz2
fi
ls -la . sherpa-onnx-whisper-small
