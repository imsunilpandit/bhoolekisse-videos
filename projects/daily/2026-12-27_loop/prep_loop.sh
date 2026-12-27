#!/bin/bash
S=$1;E=/home/claude/bhoolekisse-videos/template3d/dio;B=/home/claude/bhoolekisse-videos/projects/daily/2026-12-27_loop;A=/home/claude/bhoolekisse-videos/audio_vault/2026-12-27_loop
mkdir -p /home/claude/v/$S/full /home/claude/v/scripts; cp $B/$S/$S.tts.txt /home/claude/v/scripts/
python3 $E/prep_voice.py $S /home/claude/v/scripts/$S.tts.txt $A/$S.mp3 /home/claude/v/$S/full > /home/claude/v/$S/prep.log 2>&1 || { echo "$S prep FAIL"; tail -5 /home/claude/v/$S/prep.log; exit 1; }
rm -rf /home/claude/v/$S/yt /home/claude/v/$S/ig; cp -r /home/claude/v/$S/full /home/claude/v/$S/yt; cp -r /home/claude/v/$S/full /home/claude/v/$S/ig
python3 $E/levellines.py /home/claude/v/$S/yt | tail -1; python3 $E/levellines.py /home/claude/v/$S/ig | tail -1
python3 -c "
import json;c=json.load(open('/home/claude/v/$S/yt/cues.json'));print('$S phrases',len(c['phrases']),'lines',len(c['line_end_idx']),'end',c['phrases'][-1][2])"
