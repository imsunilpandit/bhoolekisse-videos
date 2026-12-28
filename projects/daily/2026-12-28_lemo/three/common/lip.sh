cd /home/claude/n3
for x in kailash:1340 tirupati:1275 kamrunag:1360; do n=${x%:*}; bash common/rend.sh $n ${x#*:}
for v in y:YT i:IG; do ffmpeg -y -v error -i $n/out/v${v%:*}.mp4 -i $n/mix.wav -i common/wm.png -filter_complex "[0][2]overlay=36:100,format=yuv420p[o]" -map "[o]" -map 1:a -c:v libx264 -preset medium -crf 20 -maxrate 6.5M -bufsize 13M -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart -t $(ffprobe -v error -show_entries format=duration -of csv=p=0 $n/out/v${v%:*}.mp4) final/2026-12-29_${n}_LEMO_${v#*:}.mp4; done; echo LIP $n $(date +%H:%M) >> lip.log; done
