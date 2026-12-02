# story.sh name file a0 a1 b0 b1
n=$1;f=$2
FC="[0:v]split[s1][s2];[s1]scale=1920:-2,crop=1920:1080,boxblur=24:2,eq=brightness=-0.12:saturation=0.9[bg];[s2]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0[c];[c][1:v]overlay=0:0,format=yuv420p,fps=30[v]"
seg(){ ffmpeg -v error -y -ss $1 -to $2 -i $f -i panel_$n.png -filter_complex "$FC" -map "[v]" -map 0:a -c:v libx264 -preset veryfast -crf 18 -c:a pcm_s16le -ar 48000 -ac 2 $3; }
seg $3 $4 ${n}_a.mov; seg $5 $6 ${n}_b.mov
DA=$(ffprobe -v error -show_entries format=duration -of csv=p=0 ${n}_a.mov)
O=$(python3 -c "print($DA-0.3)")
ffmpeg -v error -y -i ${n}_a.mov -i ${n}_b.mov -filter_complex "[0:v][1:v]xfade=transition=fade:duration=0.3:offset=$O[v];[0:a][1:a]acrossfade=d=0.3[a]" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 18 -c:a pcm_s16le ${n}_j.mov
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 ${n}_j.mov)
ffmpeg -v error -y -i ${n}_j.mov -vf "fade=in:st=0:d=0.3,fade=out:st=$(python3 -c "print($D-0.35)"):d=0.35" -af "afade=in:st=0:d=0.15,afade=out:st=$(python3 -c "print($D-0.35)"):d=0.35" -c:v libx264 -preset veryfast -crf 18 -c:a pcm_s16le story_$n.mov
echo $n $D
