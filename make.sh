#!/bin/bash
# ./make.sh ep01  ->  videos/ep01.mp4
set -e; cd "$(dirname "$0")"
B=https://github.com/k2-fsa/sherpa-onnx/releases/download; for v in tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11 asr-models/sherpa-onnx-nemo-ctc-giga-am-v2-russian-2025-04-19; do [ -d voices/$(basename $v) ] || { mkdir -p voices; curl -sL $B/$v.tar.bz2 | tar xj -C voices; }; done
python3 -c 'import sherpa_onnx' 2>/dev/null || pip install --break-system-packages -q sherpa-onnx
python3 engine/voice.py episodes/$1.json 2>/dev/null; python3 engine/check.py episodes/$1.json; python3 engine/sound.py; python3 engine/film.py full
ffmpeg -y -loglevel error -i build/silent.mp4 -i build/voice.wav -i build/music.wav -i build/fx.wav -filter_complex "[1:a]aresample=44100,highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.5,asplit[v][k];[2:a]volume=0.42[m];[m][k]sidechaincompress=threshold=0.04:ratio=5:attack=15:release=250[d];[v][d][3:a]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5,volume=2dB,alimiter=limit=0.86:level=0,aresample=44100[a]" -map 0:v -map "[a]" -c:v copy -ac 2 -c:a aac -b:a 192k -shortest -movflags +faststart videos/$1.mp4
ffprobe -v error -show_entries format=duration,size -of csv videos/$1.mp4
