#!/bin/bash
# analyze_reel.sh <video.mp4> <outdir> : measures a reference reel (pacing, loudness, hook) and writes contact sheets to LOOK at.
# Use on viral Shorts/Reels the user sends. Never describe a reference from titles/blogs — run this and read the sheets.
V=$1; O=${2:-ref_out}; mkdir -p "$O"
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
echo "duration_s $DUR" > $O/report.txt
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$V" >> $O/report.txt
# cuts (scene score > $SCENE_T, default 0.12) -> shot lengths
ffmpeg -v info -i "$V" -vf "select='gt(scene,${SCENE_T:-0.12})',showinfo" -f null - 2>&1 | grep -o "pts_time:[0-9.]*" | cut -d: -f2 > $O/cuts.txt
python3 - "$DUR" "$O" <<'PY'
import sys
d=float(sys.argv[1]);o=sys.argv[2]
c=[0.0]+[float(l) for l in open(o+'/cuts.txt') if l.strip()]+[d]
sl=[b-a for a,b in zip(c,c[1:]) if b-a>0.15]
n=len(sl);avg=sum(sl)/n if n else d
first=[x for x in c if x>0][:1]
with open(o+'/report.txt','a') as f:
    f.write(f"hard_cuts {n-1}\navg_shot_s {avg:.2f}\nmin_shot_s {min(sl):.2f}\nmax_shot_s {max(sl):.2f}\nfirst_cut_at_s {first[0] if first else 'none'}\ncuts_per_10s {(n-1)/d*10:.1f}\n")
PY
ffmpeg -y -v error -i "$V" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" >> $O/report.txt
# 1st 3 s at 6 fps (the hook), then whole video 1 frame / 1.5 s
ffmpeg -y -v error -t 3 -i "$V" -vf "fps=6,scale=240:-1,tile=6x3" $O/hook_3s.jpg
ffmpeg -y -v error -i "$V" -vf "fps=1/1.5,scale=270:-1,tile=8x4" $O/overview_%02d.jpg
cat $O/report.txt
