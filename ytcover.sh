#!/bin/bash
# ./ytcover.sh videos/ep21.mp4 videos/ep21-cover.jpg videos/ep21-yt.mp4 [tt] : версия для YouTube с обложкой внутри ролика (попросил Денис 27.12.2026)
# Первые 3 кадра (0,1 с) и последняя секунда ролика это обложка. Свою картинку YouTube даёт загрузить только с подтверждённым номером, Buffer её тоже не ставит,
# а сам YouTube берёт кадры ролика раз в секунду и ставит лучший (research.google/blog/improving-youtube-video-thumbnails-with-deep-neural-nets, 2015).
# Четвёртое слово tt: в конце уже есть 0,4 с обложки для TikTok (серии с ep21), добавить только недостающее.
set -e; W=$(ffprobe -v error -select_streams v -show_entries stream=width -of csv=p=0 "$1"); H=$(ffprobe -v error -select_streams v -show_entries stream=height -of csv=p=0 "$1")
N=30; [ "$4" = tt ] && N=18
C="scale=$W:$H:flags=lanczos,eq=saturation=1.22:contrast=1.03,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1,fps=30"
ffmpeg -y -loglevel error -i "$1" -loop 1 -framerate 30 -t 2 -i "$2" -filter_complex "[1:v]$C,split[x][y];[x]trim=end_frame=3,setpts=PTS-STARTPTS[a];[y]trim=end_frame=$N,setpts=PTS-STARTPTS[z];[0:v]setsar=1,format=yuv420p,fps=30[v];[a][v][z]concat=n=3:v=1:a=0[o];[0:a]adelay=100:all=1,apad=pad_dur=1.2[s]" -map "[o]" -map "[s]" -c:v libx264 -preset veryfast -crf ${CRF:-19} -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 192k -shortest -movflags +faststart "$3"
ffprobe -v error -select_streams v -show_entries stream=nb_frames -show_entries format=duration,size -of csv "$3" | tr '\n' ' '; echo
