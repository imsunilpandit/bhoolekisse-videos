# film2.sh name : render, sound, watermark, mux YT+IG -> final/<name>_{YT,IG}.mp4
cd /home/claude/n3; n=$1; python3 common/mk.py $n; K=$(python3 - <<P
import json,re
s=open('$n/tl.js').read();L=json.loads(re.search(r'L=(\[.*?\]);export',s)[1]);k=[i for i,l in enumerate(L)];print(int(L[-2][0]*30)-14)
P
)
bash common/rend.sh $n $K 2>&1 | grep -v -i "proxy\|sandbox\|google\|If a host\|Allowed\|Use the Read"; python3 common/snd.py $n
for v in y i; do V=$([ $v = y ] && echo YT || echo IG); ffmpeg -y -v error -i $n/out/v$v.mp4 -i $n/mix.wav -i common/wm.png -filter_complex "[0:v][2:v]overlay=36:100[v]" -map "[v]" -map 1:a -c:v libx264 -preset medium -crf 21 -maxrate 6.8M -bufsize 13M -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart -t $(ffprobe -v error -show_entries format=duration -of csv=p=0 $n/out/v$v.mp4) final/${n}_$V.mp4 2>&1 | grep -v sandbox; done
ffmpeg -y -v error -i final/${n}_YT.mp4 -vf "fps=1,scale=216:-2,tile=10x6" -frames:v 1 r_$n.jpg; echo FILM $n $(date +%H:%M) $(du -m final/${n}_YT.mp4 | cut -f1)MB; echo $n >> done2.txt
