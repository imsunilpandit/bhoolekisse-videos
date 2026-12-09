# ig.sh <dir> <slug> : IG cut = final up to "और ऐसे" phrase start + 0.6s tail with fades
d=$1; cd /home/claude/v/$d
T=$(python3 -c "
import json;p=json.load(open('cues.json'))['phrases'];print([s for s in p if s[0].startswith('और ऐसे')][-1][1])")
E=$(python3 -c "print(round($T+0.5,2))"); F=$(python3 -c "print(round($T-0.1,2))")
ffmpeg -y -v error -i final.mp4 -t $E -vf "fade=t=out:st=$F:d=0.6" -af "afade=t=out:st=$(python3 -c "print(round($T-0.25,2))"):d=0.6" -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k final_IG.mp4
echo IG $d $E
