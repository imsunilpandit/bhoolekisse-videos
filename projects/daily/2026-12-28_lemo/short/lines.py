import json,glob,os,numpy as np,soundfile as sf
from scipy.signal import correlate
for d in sorted(glob.glob('[01][0-9]_*')):
    c=json.load(open(d+'/cues.json'));ph=c['phrases'];le=c['line_end_idx'];st=[0]+[i+1 for i in le[:-1]]
    v,sr=sf.read(d+'/voice_tight.wav');m,_=sf.read(d+'/mix.wav');v=v[:,0];m=m.mean(1)
    out=[]
    for k,(a,b) in enumerate(zip(st,le)):
        t0,t1=ph[a][1],ph[b][2]
        s=v[int(t0*sr):int(t1*sr)];p=int(.6*sr);i0=max(0,int(t0*sr)-p);w=m[i0:int(t1*sr)+p]
        x=correlate(w,s,'valid',method='fft');off=(np.abs(x).argmax()+i0)/sr-t0;q=np.abs(x).max()/np.median(np.abs(x))
        out.append((round(t0,2),round(t1,2),round(off,3),round(q)))
    json.dump([[a,b] for a,b,_,_ in out],open(d+'/lines.json','w'))
    print('==',d,'total',c['total'],'mix',round(len(m)/sr,2))
    for k,o in enumerate(out):print(k,*o,' '.join(p[0] for p in ph[st[k]:le[k]+1])[:70])
