#!/bin/bash
# One-time setup for a fresh session (cloud container): engine deps for template3d/dio/make.sh
set -e
mkdir -p /home/claude/three3 /home/claude/kb/fonts /home/claude/kb/img /home/claude/v/scripts /home/claude/v/raw
cd /home/claude/three3; [ -d package ] || { npm pack three@0.170.0 >/dev/null && tar xzf three-0.170.0.tgz; }
cd /home/claude/kb/fonts; [ -d baloo-2 ] || { npm pack @fontsource/baloo-2@5.3.1 >/dev/null && tar xzf fontsource-baloo-2-5.3.1.tgz && mv package baloo-2; }
cp -n /home/claude/bhoolekisse-videos/template/common/logo.png /home/claude/kb/img/logo.png
E=/home/claude/bhoolekisse-videos/template3d/dio
for f in runq.sh sheet.sh linegain.py remix.sh; do [ -f $E/$f ] && cp -n $E/$f /home/claude/v/ ; done
cp -n $E/render2.py /home/claude/v/render2.py
which ffmpeg ffprobe >/dev/null && python3 -c "import playwright" && echo "setup ok"
