# usage: python3 splice_auto.py <dir>   (expects cues.json + voice_tight.wav from prep_voice.py)
import json,sys,subprocess,numpy as np,soundfile as sf,os
D=sys.argv[1];os.chdir(D)
V='/home/claude/bhoolekisse-videos/audio_vault/cta/'
C=json.load(open('cues.json'));ph=C['phrases'];json.dump(C,open('cues_gen.json','w'),ensure_ascii=False)
v,sr=sf.read('voice_tight.wav');v=v if v.ndim==2 else np.stack([v,v],1);sf.write('voice_tight_gen.wav',v,sr)
def load(n):
    subprocess.run(['ffmpeg','-y','-v','error','-i',V+n,'-ar',str(sr),'-ac','2','/tmp/c_%s.wav'%n],check=True);a,_=sf.read('/tmp/c_%s.wav'%n);return a
def chunks(a):
    m=np.abs(a).mean(1);w=int(.02*sr);e=np.array([m[i:i+w].max() for i in range(0,len(m),w)]);on=e>0.02;segs=[];st=None
    for i,o in enumerate(on):
        if o and st is None:st=i
        if not o and st is not None and (i-st)>3 and not on[i:i+6].any():segs.append((st*.02,i*.02));st=None
    if st is not None:segs.append((st*.02,len(on)*.02))
    return segs
CL={'mid':('cta_mid_comment_subscribe.wav',['कमेंट में अपना जवाब लिखिए','और पहली बार आए हैं,','तो अभी सब्सक्राइब कर लीजिए']),
    'kya':('cta_kya_aapko_pata_tha.wav',['क्या आपको ये पता था?']),
    'end':('cta_end_next_raaz_subscribe.wav',['और अगला राज़ वाला वीडियो देखने के लिए,','अभी सब्सक्राइब कीजिए','क्योंकि अगला किस्सा,','इससे भी ज़्यादा हैरान करने वाला है!'])}
def clip(key,off):
    fn,txts=CL[key];a=load(fn);segs=chunks(a);d=len(a)/sr;L=[len(t) for t in txts];tot=sum(L);acc=0;b=[]
    for l in L[:-1]:acc+=l;b.append(d*acc/tot)
    gaps=[(segs[i][1]+segs[i+1][0])/2 for i in range(len(segs)-1)];bs=[min(gaps,key=lambda g:abs(g-x)) if gaps else x for x in b]
    st=[0]+bs;en=bs+[d];return a,[[t,round(off+s,3),round(off+e,3)] for t,s,e in zip(txts,st,en)]
i_mid=next(i for i,p in enumerate(ph) if p[0].startswith('क्योंकि जवाब'))
i_kya=max(i for i,p in enumerate(ph) if p[0].startswith('कमेंट में'))
G=.17;sil=lambda s:np.zeros((int(s*sr),2))
cut1=(ph[i_mid-1][2]+ph[i_mid][1])/2;cut2=(ph[i_kya-1][2]+ph[i_kya][1])/2
parts=[];newph=[];t=0;regions=[]
def addv(a,b,lastend=None):
    global t;bb=b if lastend is None else lastend;seg=v[int(a*sr):int(bb*sr)];parts.append(seg);sh=t-a
    for p in ph:
        if p[1]>=a-1e-6 and p[1]<b:newph.append([p[0],round(p[1]+sh,3),round(p[2]+sh,3)])
    regions.append(('gen',t,t+len(seg)/sr));t+=len(seg)/sr
def addc(key,pre=G,post=G):
    global t;parts.append(sil(pre));t+=pre;a,o=clip(key,t);parts.append(a);newph.extend(o);regions.append(('cta',t,t+len(a)/sr));t+=len(a)/sr
    if post:parts.append(sil(post));t+=post
addv(0,cut1);addc('mid');addv(cut1,cut2);addc('kya');addv(cut2,len(v)/sr,ph[-1][2]+.05);addc('end',pre=.34,post=0)
out=np.concatenate(parts)
# level: every voiced region to the body's active RMS
def arms(x):
    m=np.abs(x).mean(1);thr=np.percentile(m,60)*.5;sel=x[m>thr];return np.sqrt((sel**2).mean())+1e-9
body=np.concatenate([out[int(a*sr):int(b*sr)] for k,a,b in regions if k=='gen']);ref=arms(body);g=np.ones(len(out))
# split last gen region (excited jai line) separately too
for k,a,b in regions:
    s,e=int(a*sr),int(b*sr);r=arms(out[s:e]);gg=np.clip(ref/r,.4,1.6)
    if k=='gen' and abs(20*np.log10(gg))<1.0:continue
    g[s:e]=gg
from scipy.ndimage import uniform_filter1d
g=uniform_filter1d(g,int(.05*sr));out=out*g[:,None]
sf.write('voice_tight.wav',out,sr);newph.sort(key=lambda p:p[1])
json.dump({'phrases':newph,'total':round(len(out)/sr,3)},open('cues.json','w'),ensure_ascii=False,indent=0)
for i,p in enumerate(newph):print(i,p[1],p[2],p[0])
print('total',round(len(out)/sr,2),'regions',[(k,round(a,2),round(b,2)) for k,a,b in regions])
