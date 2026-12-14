# remix.sh slug plat "idx:dB,..." : per-line voice gain then re-mix + compress + QA (no video re-render)
s=$1;p=$2;E=/home/claude/bhoolekisse-videos/template3d/dio;D=/home/claude/v/$s/$p
python3 /home/claude/v/linegain.py $D "$3" >/dev/null
cd $D && [ -f ../audio.env ] && set -a && . ../audio.env && set +a
MV=${MV:-1.6} VHS=-6 bash $E/mix_lin.sh $D final.mp4 > /dev/null
ffmpeg -y -v error -i final.mp4 -c:v libx264 -preset medium -crf 21 -maxrate 6M -bufsize 12M -pix_fmt yuv420p -c:a copy -movflags +faststart final_c.mp4 && mv final_c.mp4 final.mp4
bash $E/qa_full.sh $D > /dev/null; grep spread qa.txt
