# igsplit.py <videodir>  : from <dir>/full (voice_tight.wav + cues.json of YT script + 2 IG CTA lines at the end)
# builds <dir>/yt and <dir>/ig, each with voice_tight.wav + cues.json (same phrase count/order, so scenes.js R(k) works for both).
# YT = everything before the 2 IG lines. IG = YT with the mid + end CTA lines (the 2 lines containing सब्सक्राइब) swapped
# for the IG "फ़ॉलो" lines. One TTS generation serves both platforms.
import json,sys,os,numpy as np,soundfile as sf
D=sys.argv[1];F=D+'/full';c=json.load(open(F+'/cues.json'));ph=c['phrases'];le=c['line_end_idx']
a,sr=sf.read(F+'/voice_tight.wav')
st=[0]+[i+1 for i in le[:-1]]                      # first phrase idx of each line
lines=[(s,e) for s,e in zip(st,le)]
nY=len(lines)-2                                     # YT lines
sub=[i for i in range(nY) if any('सब्सक्राइब' in ph[k][0] for k in range(lines[i][0],lines[i][1]+1))]
assert len(sub)==2,sub
def span(li):                                       # audio span of a line incl. half of the gaps around it
    s,e=lines[li];t0=ph[s][1];t1=ph[e][2]
    p=ph[s-1][2] if s>0 else 0;n=ph[e+1][1] if e+1<len(ph) else t1+.34
    return max(0,(t0+p)/2 if s>0 else 0),(t1+n)/2
def seg(t0,t1):return a[int(t0*sr):int(t1*sr)]
def write(out,pieces):
    os.makedirs(out,exist_ok=True);cues=[];audio=[];T=0
    for (t0,t1,src_lines) in pieces:
        x=seg(t0,t1);audio.append(x)
        for li,dst_li in src_lines:
            s,e=lines[li]
            for k in range(s,e+1):cues.append([ph[k][0],round(ph[k][1]-t0+T,3),round(ph[k][2]-t0+T,3)])
        T+=len(x)/sr
    tail=np.zeros((int(.25*sr),a.shape[1]));audio.append(tail);T+=.25
    sf.write(out+'/voice_tight.wav',np.concatenate(audio),sr)
    # line_end_idx: recompute from line lengths in order
    le2=[];n=0
    for (t0,t1,src_lines) in pieces:
        for li,_ in src_lines:n+=lines[li][1]-lines[li][0]+1;le2.append(n-1)
    json.dump({'phrases':cues,'line_end_idx':le2,'total':round(T,3)},open(out+'/cues.json','w'),ensure_ascii=False,indent=0)
    return T
yEnd=span(nY-1)[1]
T1=write(D+'/yt',[(0,yEnd,[(i,i) for i in range(nY)])])
m,e=sub;igm,ige=nY,nY+1
ms,me=span(m);es,ee=span(e);ims,ime=span(igm);ies,iee=span(ige)
T2=write(D+'/ig',[(0,ms,[(i,i) for i in range(m)]),(ims,ime,[(igm,m)]),(me,es,[(i,i) for i in range(m+1,e)]),(ies,iee,[(ige,e)])]+([(ee,yEnd,[(i,i) for i in range(e+1,nY)])] if e+1<nY else []))
print(os.path.basename(D),'yt %.2f ig %.2f'%(T1,T2),'cta lines',sub)
