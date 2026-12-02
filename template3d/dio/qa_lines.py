# per-line voice loudness on vo_n.wav + caption onset (new CTA flow, no saved clips). usage: qa_lines.py <dir>
import json,subprocess,re,numpy as np,soundfile as sf,os,sys
os.chdir(sys.argv[1]);c=json.load(open('cues.json'));ph=c['phrases'];le=c['line_end_idx'];st=[0]+[i+1 for i in le[:-1]];v=[]
for s,e in zip(st,le):
  r=subprocess.run(['ffmpeg','-ss',str(ph[s][1]),'-to',str(ph[e][2]),'-i','vo_n.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
  v.append(float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1]))
q=[x for i,x in enumerate(v) if 'क्यों' not in ph[le[i]][0]]
print('line LUFS',v,'spread(excl question) %.1f'%(max(q)-min(q)))
a,sr=sf.read('vo_n.wav');a=np.abs(a.mean(1));w=int(.01*sr);env=np.array([a[i:i+w].mean() for i in range(0,len(a)-w,w)]);fl=np.percentile(env,20);offs=[]
for p in ph:
  s=max(0,int((p[1]-.35)/.01));e=int((p[1]+.35)/.01);seg=env[s:e];pk=env[int(p[1]/.01):int(min(p[2],p[1]+1)/.01)].max()
  m=np.argmin(seg[:max(1,int(p[1]/.01)-s+5)]);th=fl+.15*(pk-fl);r=np.argmax(seg[m:]>th)+m;offs.append((s+r)*.01-p[1])
o=np.array(offs);print('caption onset mean|off| %.3f max %.3f'%(np.abs(o).mean(),np.abs(o).max()))
