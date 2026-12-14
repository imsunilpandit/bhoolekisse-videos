# qa_frames.py <video.mp4> : frame-by-frame machine check of EVERY frame (30 fps), complements the 1 fps big-frame sheets.
# Reports: static spans (> 2.5 s with almost no pixel change), flash/glitch frames (single-frame spikes),
# black/blank frames, hard jumps that are not at a planned transition, and luma clipping.
import sys,subprocess,numpy as np
f=sys.argv[1];W,H=135,240
raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',f'scale={W}:{H},format=gray','-f','rawvideo','-'],capture_output=True).stdout
fr=np.frombuffer(raw,np.uint8).reshape(-1,H,W).astype(np.float32);n=len(fr);fps=30
d=np.abs(np.diff(fr,axis=0)).mean(axis=(1,2))            # mean abs change per frame
mean=fr.mean(axis=(1,2))
issues=[]
# static spans (ignore the caption band y 1340-1460 -> rows 167-183 in 240-row scale, captions change but art may be frozen)
art=np.concatenate([fr[:,:165],fr[:,186:]],axis=1);da=np.abs(np.diff(art,axis=0)).mean(axis=(1,2))
run=0;start=0
for i,v in enumerate(da):
    if v<0.12:
        if run==0:start=i
        run+=1
    else:
        if run/fps>2.5:issues.append(f'STATIC art {start/fps:.1f}-{(start+run)/fps:.1f}s ({run/fps:.1f}s)')
        run=0
if run/fps>2.5:issues.append(f'STATIC art {start/fps:.1f}-{(start+run)/fps:.1f}s ({run/fps:.1f}s)')
# single-frame spikes: frame differs a lot from both neighbours while neighbours are similar (glitch / flash frame)
for i in range(1,n-1):
    a=np.abs(fr[i]-fr[i-1]).mean();b=np.abs(fr[i+1]-fr[i]).mean();c=np.abs(fr[i+1]-fr[i-1]).mean()
    if a>18 and b>18 and c<a*.35:issues.append(f'GLITCH frame {i} ({i/fps:.2f}s) a={a:.0f} b={b:.0f} c={c:.0f}')
# black / blank frames
for i in np.where(mean<6)[0][:10]:issues.append(f'BLACK frame {i} ({i/fps:.2f}s)')
blank=np.where(fr.std(axis=(1,2))<3)[0]
if len(blank):issues.append(f'BLANK frames {len(blank)} first at {blank[0]/fps:.2f}s')
# hard cuts (big jump in one frame) — listed for manual check against planned transitions
cuts=[i for i in range(len(d)) if d[i]>28]
# clipping
clip=(fr>=254).mean(axis=(1,2));hc=np.where(clip>.25)[0]
if len(hc):issues.append(f'CLIPPED (>25% white) frames {len(hc)} first at {hc[0]/fps:.2f}s')
print(f'frames {n} ({n/fps:.2f}s)  mean change/frame {d.mean():.2f}  max {d.max():.1f}')
print('hard cuts at:',', '.join(f'{c/fps:.2f}s' for c in cuts[:30]) or 'none')
print('FRAME ISSUES:' if issues else 'FRAME ISSUES: none');[print('  ',s) for s in issues[:40]]
