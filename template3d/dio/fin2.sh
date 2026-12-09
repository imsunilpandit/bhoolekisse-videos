# fin.sh <dir> : audio+mix+qa+big frames
E=/home/claude/bhoolekisse-videos/template3d/dio; d=$1; cd /home/claude/v/$d
[ -f music.wav ] || python3 $E/audio_cine.py $d >/dev/null
MV=${MV:-1.8} VHS=-7 bash $E/mix_lin.sh /home/claude/v/$d final.mp4 >/dev/null
{ echo "== $d"; ffprobe -v error -show_entries format=duration -of csv=p=0 final.mp4; ffmpeg -i final.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -A15 Summary | grep -E "I:|Peak:"; ffmpeg -i duck_only.wav -af ebur128 -f null - 2>&1 | grep -A3 Summary | grep I:; ffmpeg -i final.mp4 -af highpass=f=6000,volumedetect -f null - 2>&1 | grep -o "mean_volume.*"; echo silences $(ffmpeg -i final.mp4 -af silencedetect=noise=-45dB:d=1.2 -f null - 2>&1 | grep -c silence_start); python3 $E/qa_lines.py /home/claude/v/$d; } > qa.txt 2>&1
mkdir -p qa3; ffmpeg -y -v error -i final.mp4 -vf "fps=1,scale=432:768,tile=5x2" qa3/big_%02d.jpg; echo FIN >> qa.txt
