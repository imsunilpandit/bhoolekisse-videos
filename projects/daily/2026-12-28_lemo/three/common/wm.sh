# wm.sh in out name : channel watermark, audio copied
y=100; [ "$3" = statue ] && y=78
ffmpeg -y -v error -i "$1" -i /home/claude/n3/common/wm.png -filter_complex "overlay=36:$y,format=yuv420p" -c:v libx264 -preset veryfast -crf ${CRF:-17} -c:a copy -movflags +faststart "$2"
