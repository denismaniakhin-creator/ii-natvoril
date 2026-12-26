#!/bin/bash
# ./tall.sh film02 : вертикальная версия длинной серии для TikTok -> videos/film02-tall.mp4, обложка (поле "cover9") в последних кадрах
# Сначала посмотреть кадры: TEST=1 ./tall.sh film02 -> build/sheet.jpg. Рендер 3 минут идёт около 8 минут: запускать в фоне.
set -e; cd "$(dirname "$0")"; mkdir -p build videos
# лишние 6 секунд выбора в конце нужны только заставке YouTube, в TikTok их нет
python3 -c "
import json,sys
d=json.load(open('films/$1.json'))
while isinstance(d['lines'][-1],dict) and d['lines'][-1].get('ins')=='vote': d['lines'].pop()
json.dump(d,open('build/$1.json','w'),ensure_ascii=False)"
python3 engine/voice.py build/$1.json 2>/dev/null
if [ -n "$TEST" ]; then python3 engine/film.py test; exit; fi
python3 engine/sound.py; python3 engine/film.py full
./film.sh $1-tall build
