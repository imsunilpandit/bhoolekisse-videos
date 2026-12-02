#!/bin/bash
# static-gain mix (avoids dynamic loudnorm ramp at start). usage: mix_lin.sh <dir> <out>
set -e;cd "$1";D=$(python3 -c "import json;print(json.load(open('events.json'))['T']['end'])")
lufs(){ ffmpeg -i "$1" -af ebur128 -f null - 2>&1 | grep -A1 Integrated | grep "I:" | tail -1 | awk '{print $2}'; }
VL=$(lufs voice_tight.wav); G=$(python3 -c "print(-15-($VL))")
ffmpeg -y -v error -i voice_tight.wav -af "apad,atrim=0:$D,volume=${G}dB,highshelf=f=6500:g=${VHS:-0},alimiter=limit=0.85:level=0,aresample=44100" -ac 2 vo_n.wav
ffmpeg -y -v error -i music.wav -i vo_n.wav -filter_complex "[0:a]volume=${MV:-1.0}[m];[m][1:a]sidechaincompress=threshold=0.015:ratio=12:attack=15:release=400[d]" -map "[d]" duck_only.wav
ffmpeg -y -v error -i sfx.wav -af "volume=0.6,highshelf=f=6000:g=-5" sfx_g.wav
ffmpeg -y -v error -i vo_n.wav -i duck_only.wav -i sfx_g.wav -filter_complex "[0:a][1:a][2:a]amix=inputs=3:normalize=0,highshelf=f=7000:g=-3" -ac 2 _pre.wav
ML=$(lufs _pre.wav); G2=$(python3 -c "print(-14.2-($ML))")
ffmpeg -y -v error -i _pre.wav -af "volume=${G2}dB,alimiter=limit=0.82:level=0:attack=2:release=60,aresample=44100" -ac 2 mix.wav
ffmpeg -y -v error -i video_noaudio.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$2"
echo done "$2" VL=$VL G2=$G2
