# per-section voice leveling before mix: sections body1 | mid CTA | body2 | kya | comment | end CTA -> match body loudness
import json,sys,os,shutil,numpy as np,soundfile as sf,pyloudnorm as pyln
os.chdir(sys.argv[1])
if not os.path.exists('voice_tight_pre.wav'):shutil.copy('voice_tight.wav','voice_tight_pre.wav')
a,sr=sf.read('voice_tight_pre.wav');c=json.load(open('cues.json'))['phrases']
f=lambda pre:next(i for i,p in enumerate(c) if p[0].startswith(pre))
im,ia,ik=f('कमेंट में अपना'),f('क्योंकि जवाब'),f('क्या आपको');ic=ik+1;ie=f('और अगला राज़')
b=[0,c[im][1]-.15,c[ia][1]-.15,c[ik][1]-.15,c[ic][1]-.15,c[ie][1]-.15,len(a)/sr]
names=['body1','mid','body2','kya','comment','end'];m=pyln.Meter(sr,block_size=.2)
L=[m.integrated_loudness(a[int(b[i]*sr):int(b[i+1]*sr)]) for i in range(6)]
ref=(L[0]+L[2])/2 if not os.environ.get("ALL") else L[0];g=np.ones(len(a))
for i in range(6):
    if i in (0,2) and not os.environ.get("ALL"):continue
    d=max(-6,min(6,ref-L[i]));s,e=int(b[i]*sr),int(b[i+1]*sr);g[s:e]=10**(d/20)
k=np.ones(int(.05*sr))/int(.05*sr);g=np.convolve(g,k,'same')
out=a*g[:,None];sf.write('voice_tight.wav',out,sr)
L2=[m.integrated_loudness(out[int(b[i]*sr):int(b[i+1]*sr)]) for i in range(6)]
print('before',dict(zip(names,[round(v,1) for v in L])));print('after ',dict(zip(names,[round(v,1) for v in L2])),'spread %.1f'%(max(L2)-min(L2)))
