#!/bin/bash
# prep.sh <slug> : mp3 -> /home/claude/v/<slug>/{full,yt,ig}
S=$1;E=/home/claude/bhoolekisse-videos/template3d/dio;B=/home/claude/bhoolekisse-videos/projects/daily/2026-12-20_batch;A=/home/claude/bhoolekisse-videos/audio_vault/2026-12-20_batch
mkdir -p /home/claude/v/$S/full /home/claude/v/scripts; cp $B/$S/$S.tts.txt /home/claude/v/scripts/
python3 $E/prep_voice.py $S /home/claude/v/scripts/$S.tts.txt $A/$S.mp3 /home/claude/v/$S/full > /home/claude/v/$S/prep.log 2>&1 || { echo "$S prep FAIL"; exit 1; }
python3 $E/igsplit.py /home/claude/v/$S || exit 1
python3 $E/levellines.py /home/claude/v/$S/yt | tail -1; python3 $E/levellines.py /home/claude/v/$S/ig | tail -1
