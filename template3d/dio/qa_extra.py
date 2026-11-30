import json,sys,subprocess,numpy as np,soundfile as sf,os,re
D=sys.argv[1];os.chdir(D)
c=json.load(open('cues.json'))['phrases']
# per-section loudness on vo_n.wav
im=next(i for i,p in enumerate(c) if p[0].startswith('कमेंट में अपना'));ia=next(i for i,p in enumerate(c) if p[0].startswith('क्योंकि जवाब'))
ik=next(i for i,p in enumerate(c) if p[0].startswith('क्या आपको'))
secs=[('body1',0,c[im][1]-.1),('midCTA',c[im][1],c[ia][1]-.1),('body2',c[ia][1],c[ik][1]-.1),('outro',c[ik][1],c[-1][2])]
out=[]
for n,a,b in secs:
    r=subprocess.run(['ffmpeg','-ss',str(a),'-to',str(b),'-i','vo_n.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    m=re.findall(r'I:\s+(-?[\d.]+) LUFS',r);out.append((n,float(m[-1])))
print('voice sections LUFS:',out,' spread %.1f LU'%(max(v for _,v in out)-min(v for _,v in out)))
a,sr=sf.read('voice_tight.wav');a=np.abs(a.mean(1) if a.ndim==2 else a);w=int(.01*sr);env=np.array([a[i:i+w].mean() for i in range(0,len(a),w)]);fl=np.percentile(env,20);offs=[]
for p in c:
  s=max(0,int((p[1]-.35)/.01));e=int((p[1]+.35)/.01);seg=env[s:e];pk=env[int(p[1]/.01):int(min(p[2],p[1]+1)/.01)].max()
  m=np.argmin(seg[:max(1,int(p[1]/.01)-s+5)]);th=fl+.15*(pk-fl);r=np.argmax(seg[m:]>th)+m;offs.append((s+r)*.01-p[1])
o=np.array(offs);print('caption onset: mean|off| %.3fs max %.3fs'%(np.abs(o).mean(),np.abs(o).max()))
subprocess.run(['ffmpeg','-y','-v','error','-i','final.mp4','-ac','1','-ar','44100','-f','f32le','/tmp/fa.raw'],check=True)
x=np.fromfile('/tmp/fa.raw',np.float32);d=np.abs(np.diff(x));thr=np.percentile(d,99.99)
print('splice jumps:',[round(float(d[int((c[i][1]-.25)*44100):int((c[i][1]+.05)*44100)].max()),3) for i in (im,ia,ik,ik+1,ik+2)],'file99.99pct %.3f'%thr)
