#!/bin/bash
# ./publish.sh epNN : кладёт videos/epNN.mp4 в ветку media (последние 8 видео, без истории) и печатает прямую ссылку
set -e; cd "$(dirname "$0")"; N=$1-$(date +%s).mp4; test -s videos/$1.mp4
export GIT_INDEX_FILE="$(pwd)/.git/media.idx"; rm -f "$GIT_INDEX_FILE"
if git fetch -q --depth 1 origin media 2>/dev/null; then git read-tree FETCH_HEAD; fi
B=$(git hash-object -w videos/$1.mp4); git update-index --add --cacheinfo 100644,$B,$N
git ls-files | awk -F'[-.]' '{print $(NF-1), $0}' | sort -n -r | cut -d' ' -f2- | tail -n +9 | xargs -r git update-index --force-remove
C=$(git commit-tree "$(git write-tree)" -m media); git push -q -f origin "$C:refs/heads/media"
echo "https://raw.githubusercontent.com/denismaniakhin-creator/ii-natvoril/media/$N"
# обложка стоит в последних 12 кадрах: метка времени для TikTok (в stderr, чтобы ссылку можно было взять в переменную)
if [ -f videos/$1-cover.jpg ]; then F=$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 videos/$1.mp4); echo "обложка TikTok: \"metadata\":{\"thumbnailOffset\":$(( (F-6)*1000/30 ))}" >&2; fi
