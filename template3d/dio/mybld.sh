# usage: bash mybld.sh <dir>
D=$1; E=/home/claude/bhoolekisse-videos/template3d/dio; cd /home/claude/v/$D && python3 - <<PY
import json
E='$E/'
tpl=open(E+'page_tpl.html').read()
sc='\n'.join(open(f).read() for f in ['../lib_art.js','../lib_chars.js','../chars2.js','../kit2d.js','../real.js','../cine.js','scenes.js'])
open('scene.html','w').write(tpl.replace('/*HELPERS*/',open(E+'helpers.js').read()).replace('/*CUES*/',json.dumps(json.load(open('cues.json')),ensure_ascii=False)).replace('/*SCENES*/',sc))
PY
cp -f $E/dio3d.js .; cp -f ../render2.py render.py; ln -sfn /home/claude/three3/package three; mkdir -p img fonts; cp -n /home/claude/kb/img/logo.png img/; [ -e fonts/baloo-2 ] || ln -s /home/claude/kb/fonts/baloo-2 fonts/baloo-2
