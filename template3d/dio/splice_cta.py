import json,subprocess,re,numpy as np,soundfile as sf
V='/home/claude/bhoolekisse-videos/audio_vault/cta/'
C=json.load(open('cues_gen.json'));ph=C['phrases']
v,sr=sf.read('voice_tight.wav');v=v if v.ndim==2 else np.stack([v,v],1)
def load(n):
    a,s=sf.read(V+n);a=a if a.ndim==2 else np.stack([a,a],1)
    if s!=sr:
        subprocess.run(['ffmpeg','-y','-v','error','-i',V+n,'-ar',str(sr),'-ac','2','/tmp/claude-0/c.wav'],check=True);a,s=sf.read('/tmp/c.wav')
    return a
def chunks(a):
    m=np.abs(a).mean(1);w=int(.02*sr);e=np.array([m[i:i+w].max() for i in range(0,len(m),w)]);on=e>0.02
    segs=[];st=None
    for i,o in enumerate(on):
        if o and st is None:st=i
        if not o and st is not None and (i-st)>3:
            # require 0.12s silence
            if not on[i:i+6].any():segs.append((st*.02,i*.02));st=None
    if st is not None:segs.append((st*.02,len(on)*.02))
    return segs
CL={'mid':('cta_mid_comment_subscribe.wav',['कमेंट में अपना जवाब लिखिए','और पहली बार आए हैं,','तो अभी सब्सक्राइब कर लीजिए']),
    'kya':('cta_kya_aapko_pata_tha.wav',['क्या आपको ये पता था?']),
    'end':('cta_end_next_raaz_subscribe.wav',['और अगला राज़ वाला वीडियो देखने के लिए,','अभी सब्सक्राइब कीजिए','क्योंकि अगला किस्सा,','इससे भी ज़्यादा हैरान करने वाला है!'])}
def clip_phr(key,off):
    fn,txts=CL[key];a=load(fn);segs=chunks(a);d=len(a)/sr
    # merge segs into len(txts) groups proportional to chars
    L=[len(t) for t in txts];tot=sum(L);bounds=[];acc=0
    for l in L[:-1]:acc+=l;bounds.append(d*acc/tot)
    # snap bounds to nearest seg gap
    gaps=[(segs[i][1]+segs[i+1][0])/2 for i in range(len(segs)-1)]
    bs=[min(gaps,key=lambda g:abs(g-b)) if gaps else b for b in bounds]
    st=[0]+bs;en=bs+[d];out=[[t,round(off+s,3),round(off+e,3)] for t,s,e in zip(txts,st,en)]
    return a,out
G=0.34;sil=lambda s:np.zeros((int(s*sr),2))
import sys;Q,K=int(sys.argv[1]),int(sys.argv[2]);cut1=(ph[Q][2]+ph[Q+1][1])/2;cut2=(ph[K][2]+ph[K+1][1])/2
parts=[];newph=[];t=0
def addv(a,b):
    global t;seg=v[int(a*sr):int(b*sr)];parts.append(seg);sh=t-a
    for p in ph:
        if p[1]>=a-1e-6 and p[1]<b:newph.append([p[0],round(p[1]+sh,3),round(p[2]+sh,3)])
    t+=len(seg)/sr
def addc(key):
    global t;parts.append(sil(G));t+=G;a,o=clip_phr(key,t);parts.append(a);newph.extend(o);t+=len(a)/sr;parts.append(sil(G));t+=G
addv(0,cut1);addc('mid');addv(cut1,cut2);addc('kya');addv(cut2,len(v)/sr);
# end clip after last phrase end
endl=ph[K+1][2]-cut2;tt=sum(len(p) for p in parts)/sr
# trim tail after last phrase + gap
parts[-1]=parts[-1][:int((ph[K+1][2]-cut2+.05)*sr)];t=sum(len(p) for p in parts)/sr
parts.append(sil(.34));t+=.34;a,o=clip_phr('end',t);parts.append(a);newph.extend(o);t+=len(a)/sr
out=np.concatenate(parts);sf.write('voice_tight.wav',out,sr)
newph.sort(key=lambda p:p[1])
json.dump({'phrases':newph,'total':round(t,3)},open('cues.json','w'),ensure_ascii=False,indent=0)
for i,p in enumerate(newph):print(i,p[1],p[2],p[0])
print('total',round(t,2))
