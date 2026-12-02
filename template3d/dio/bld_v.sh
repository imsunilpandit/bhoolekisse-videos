# usage: bash bld.sh <dir>
D=$1; E=/home/claude/bhoolekisse-videos/template3d/dio; cd /home/claude/v/$D && python3 - <<PY
import json
E='$E/'
tpl=open(E+'page_tpl.html').read()
sc=open('../lib_art.js').read()+'\n'+open('../lib_chars.js').read()+'\n'+open('../chars2.js').read()+'\n'+open('scenes.js').read()
open('scene.html','w').write(tpl.replace('/*HELPERS*/',open(E+'helpers.js').read()).replace('/*CUES*/',json.dumps(json.load(open('cues.json')),ensure_ascii=False)).replace('/*SCENES*/',sc))
PY
cp -f $E/dio3d.js .; cp -f ../render2.py render.py; ln -sfn /home/claude/three3/package three; mkdir -p img fonts; cp -n /home/claude/kb/img/logo.png img/; [ -e fonts/baloo-2 ] || ln -s /home/claude/kb/fonts/baloo-2 fonts/baloo-2
