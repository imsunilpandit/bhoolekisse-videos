# per-LINE voice leveling (new story-specific CTA, no saved clips): every script line -> median loudness
# whisper line (question) kept 2 LU under. usage: levellines.py <dir>
import json,sys,os,shutil,numpy as np,soundfile as sf,pyloudnorm as pyln
os.chdir(sys.argv[1])
if not os.path.exists('voice_tight_pre.wav'):shutil.copy('voice_tight.wav','voice_tight_pre.wav')
a,sr=sf.read('voice_tight_pre.wav');c=json.load(open('cues.json'));ph=c['phrases'];le=c['line_end_idx']
st=[0]+[i+1 for i in le[:-1]]
b=[0]+[(ph[s][1]+ph[s-1][2])/2 for s in st[1:]]+[len(a)/sr]
m=pyln.Meter(sr,block_size=.2)
L=[m.integrated_loudness(a[int(b[i]*sr):int(b[i+1]*sr)]) for i in range(len(st))]
ref=float(np.median(L));g=np.ones(len(a))
for i,l in enumerate(L):
    tgt=ref-2 if 'क्यों' in ph[le[i]][0] and i<6 else ref
    d=max(-6,min(8,tgt-l));g[int(b[i]*sr):int(b[i+1]*sr)]=10**(d/20)
k=np.ones(int(.06*sr))/int(.06*sr);g=np.convolve(g,k,'same')
out=a*g[:,None];pk=np.abs(out).max()
if pk>0.89:out*=0.89/pk
sf.write('voice_tight.wav',out,sr)
L2=[m.integrated_loudness(out[int(b[i]*sr):int(b[i+1]*sr)]) for i in range(len(st))]
print(os.path.basename(os.getcwd()),'before',[round(v,1) for v in L]);print('   after',[round(v,1) for v in L2],'spread(excl q) %.1f'%(max(L2)-min(v for i,v in enumerate(L2) if i!=4)))
