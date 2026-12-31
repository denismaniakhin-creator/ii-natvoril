#!/bin/bash
# ./build_mini.sh ep33 : полная сборка мини-серии (озвучка, проверка, звук, рендер, сведение)
set -e; cd "$(dirname "$0")"
python3 engine/voice.py episodes/$1.json 2>/dev/null; python3 engine/check.py episodes/$1.json; python3 engine/sound.py; python3 engine/film.py full
CMD=$(grep '^ffmpeg' make.sh | sed "s/\$1/$1/g"); bash -c "$CMD"
ffprobe -v error -show_entries format=duration,size -of csv videos/$1.mp4
