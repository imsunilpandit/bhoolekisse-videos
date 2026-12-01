# usage: bash prender.sh <name>  -> renders in 2 parallel halves then concats to video_noaudio.mp4
cd /home/claude/v/$1;cp ../render2.py render.py
N=$(python3 -c "import json;print(int(round(json.load(open('events.json'))['T']['end']*30)))" 2>/dev/null)
if [ -z "$N" ]; then timeout 300 python3 render.py stills 0 >/dev/null 2>&1; N=$(python3 -c "import json;print(int(round(json.load(open('events.json'))['T']['end']*30)))"); fi
H=$((N/2))
PORT=8791 F0=0 F1=$H OUT=segA.mp4 python3 render.py video > rA.log 2>&1 &
PORT=8792 F0=$H OUT=segB.mp4 python3 render.py video > rB.log 2>&1 &
wait
printf "file 'segA.mp4'\nfile 'segB.mp4'\n" > segs.txt;ffmpeg -y -v error -f concat -safe 0 -i segs.txt -c copy video_noaudio.mp4;echo DONE $N
