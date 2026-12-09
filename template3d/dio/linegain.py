# usage: linegain.py <dir> "idx:dB,idx:dB"  -> extra per-line gain on voice_tight.wav (lines = script lines)
import sys,os,json,numpy as np,soundfile as sf
os.chdir(sys.argv[1]);a,sr=sf.read('voice_tight.wav');c=json.load(open('cues.json'));ph=c['phrases'];le=c['line_end_idx'];st=[0]+[i+1 for i in le[:-1]]
b=[0]+[(ph[s][1]+ph[s-1][2])/2 for s in st[1:]]+[len(a)/sr];g=np.ones(len(a))
for kv in sys.argv[2].split(','):
    i,d=kv.split(':');i=int(i);g[int(b[i]*sr):int(b[i+1]*sr)]=10**(float(d)/20)
k=np.ones(int(.05*sr))/int(.05*sr);g=np.convolve(g,k,'same');out=a*g[:,None];pk=np.abs(out).max()
if pk>.95:out*=.95/pk
sf.write('voice_tight.wav',out,sr);print('ok')
