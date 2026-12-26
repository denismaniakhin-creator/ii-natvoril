#!/bin/bash
# ./film.sh film02 : длинное видео 16:9 для YouTube -> videos/film02.mp4 (сначала engine/voice.py и просмотр engine/wide.py test)
# рендер 4 минут идёт около 10 минут: запускать в фоне. Папка со звуком и картинкой: build
set -e; cd "$(dirname "$0")"; D=${2:-build}
if [ -z "$2" ]; then python3 engine/voice.py films/$1.json 2>/dev/null; python3 engine/sound.py; python3 engine/wide.py full; fi
ffmpeg -y -loglevel error -i $D/silent.mp4 -i $D/voice.wav -i $D/music.wav -i $D/fx.wav -filter_complex "[1:a]aresample=44100,highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.5,asplit[v][k];[2:a]volume=0.42[m];[m][k]sidechaincompress=threshold=0.04:ratio=5:attack=15:release=250[d];[v][d][3:a]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5,volume=2dB,alimiter=limit=0.86:level=0,aresample=44100[a]" -map 0:v -map "[a]" ${3:--c:v copy} -ac 2 -c:a aac -b:a 192k -shortest -movflags +faststart videos/$1.mp4
ffprobe -v error -show_entries format=duration,size -of csv videos/$1.mp4
