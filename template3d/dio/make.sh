#!/bin/bash
# make.sh <slug> <yt|ig> [stills t1 t2 ...]  — Bhoole Kisse trend26 pipeline (one TTS -> YT + IG versions)
# needs: /home/claude/v/<slug>/scenes.js, /home/claude/v/<slug>/<plat>/{cues.json,voice_tight.wav}, optional /home/claude/v/<slug>/audio.env (ROOT SEED MODE MV)
S=$1;P=$2;E=/home/claude/bhoolekisse-videos/template3d/dio;V=/home/claude/v;D=$V/$S/$P;cd $D || exit 1
python3 - "$E" "$P" <<'PY'
import json,sys
E,P=sys.argv[1]+'/',sys.argv[2]
tpl=open(E+'page_tpl2.html').read()
libs=['lib_art.js','lib_chars.js','chars2.js','kit2d.js','real.js','cine.js','b10kit.js','trend.js']
import re,os
slug=os.path.basename(os.path.dirname(os.getcwd()))
tl=[]
try:
  L=[l for l in open('/home/claude/v/scripts/'+slug+'.tts.txt').read().split('\n') if l.strip()]
  c=json.load(open('cues.json'));ph=c['phrases'];le=c['line_end_idx'];st=[0]+[i+1 for i in le[:-1]]
  for i,(s,e) in enumerate(zip(st,le)):
    m=re.match(r'\[([a-z ]+)\]',L[i]);tag=m.group(1) if m else 'calm'
    if os.path.exists('../LIVELY') and tag in ('calm','excited','curious'):
      tx=re.sub(r'\[[a-z ]+\]','',L[i]);n=len(L)
      if '?' in tx: tag='think'
      elif re.search(r'[0-9०-९]|हज़ार|लाख|करोड़|सिर्फ़|सबसे',tx) and '!' in tx: tag='surprise'
      elif re.search(r'फिर भी|लेकिन|मगर|जबकि',tx): tag='stern'
      elif re.search(r'मौत|मरे|मर |ख़तरा|भूकंप|ज़हर|फ़ेल|ग़ायब|घट',tx): tag='sad'
      elif re.search(r'कहते हैं|सपना|सपने|मान्यता|देव|भगवान',tx): tag='awe'
      elif i>=n-3: tag='smile'
      else: tag=['calm','curious','smile','calm','think'][i%5]
    tl.append([ph[s][1],ph[e][2],tag])
except Exception as ex: print('EXTL fail',ex)
sc=('window.EXTL='+json.dumps(tl)+';\n')+('window.IGV=1;\n' if P=='ig' else '')+('window.LOOPV=1;\n' if os.path.exists('../LOOP') else '')+('window.LIVELY=1;\n' if os.path.exists('../LIVELY') else '')+'\n'.join(open(E+f).read() for f in libs)+'\n'+open('../scenes.js').read()
open('scene.html','w').write(tpl.replace('/*HELPERS*/',open(E+'helpers.js').read()).replace('/*CUES*/',json.dumps(json.load(open('cues.json')),ensure_ascii=False)).replace('/*SCENES*/',sc))
PY
cp -f $E/dio3d.js .; cp -f $E/render2.py render.py; ln -sfn /home/claude/three3/package three; mkdir -p img fonts; cp -n /home/claude/kb/img/logo.png img/ 2>/dev/null; [ -e fonts/baloo-2 ] || ln -s /home/claude/kb/fonts/baloo-2 fonts/baloo-2
if [ "$3" = "stills" ]; then shift 3; rm -rf stills; timeout 600 python3 render.py stills "$@" 2>&1 | grep -E "ERR|MISSING" ; exit 0; fi
N=$(python3 -c "import json;print(int(round(json.load(open('events.json'))['T']['end']*30)))" 2>/dev/null)
if [ -z "$N" ]; then timeout 300 python3 render.py stills 0 >/dev/null 2>&1; N=$(python3 -c "import json;print(int(round(json.load(open('events.json'))['T']['end']*30)))"); fi
H=$((N/2)); PA=$((8700+RANDOM%200)); PB=$((PA+300))
PORT=$PA F0=0 F1=$H OUT=segA.mp4 python3 render.py video > rA.log 2>&1 &
PORT=$PB F0=$H OUT=segB.mp4 python3 render.py video > rB.log 2>&1 &
wait
grep -h "^ERR" rA.log rB.log | head -3
printf "file 'segA.mp4'\nfile 'segB.mp4'\n" > segs.txt; ffmpeg -y -v error -f concat -safe 0 -i segs.txt -c copy video_noaudio.mp4
[ -f ../audio.env ] && set -a && . ../audio.env && set +a
python3 $E/audio_cine.py $S > /dev/null
MV=${MV:-1.6} VHS=-6 bash $E/mix_lin.sh $D final.mp4 > /dev/null
ffmpeg -y -v error -i final.mp4 -c:v libx264 -preset medium -crf 21 -maxrate 6M -bufsize 12M -pix_fmt yuv420p -c:a copy -movflags +faststart final_c.mp4 && mv final_c.mp4 final.mp4
bash $E/qa_full.sh $D
