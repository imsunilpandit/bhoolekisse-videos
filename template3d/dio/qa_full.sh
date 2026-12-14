#!/bin/bash
# qa_full.sh <dir> : audio + frame-by-frame QA on final.mp4 -> qa.txt + qa3/big_*.jpg
E=/home/claude/bhoolekisse-videos/template3d/dio; d=$1; cd $d
{ echo "== $d"; ffprobe -v error -show_entries stream=width,height,r_frame_rate -show_entries format=duration -of compact final.mp4 | head -2
  ffmpeg -i final.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -A15 Summary | grep -E "I:|Peak:"
  echo -n "music(ducked) "; ffmpeg -i duck_only.wav -af ebur128 -f null - 2>&1 | grep -A3 Summary | grep I:
  ffmpeg -i final.mp4 -af highpass=f=6000,volumedetect -f null - 2>&1 | grep -o "mean_volume.*"
  echo silences_gt1.2s $(ffmpeg -i final.mp4 -af silencedetect=noise=-45dB:d=1.2 -f null - 2>&1 | grep -c silence_start)
  python3 $E/qa_lines.py $d
  python3 $E/qa_frames.py final.mp4
} > qa.txt 2>&1
rm -rf qa3; mkdir -p qa3; ffmpeg -y -v error -i final.mp4 -vf "fps=1,scale=432:768,tile=5x2" qa3/big_%02d.jpg
echo FIN >> qa.txt; cat qa.txt
