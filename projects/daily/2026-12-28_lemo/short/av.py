# every kept line: where voice lands in the final file vs where its caption frame lands
import json,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import correlate
from plan import *
for n in sys.argv[1:]:
    L,C=cuts(n);subprocess.run(['ffmpeg','-y','-v','error','-i',n+'/IG.mp4','-ac','1','-ar','44100',n+'/t.wav'],check=True)
    m,sr=sf.read(n+'/t.wav');v=sf.read(n+'/voice_tight.wav')[0][:,0];rem=0;segs=[]
    cs=[(round((o+.17)*30)/30,round((i-.15)*30)/30) for o,i in C];w=0
    for k,(a,b) in enumerate(L):
        if k in DROP[n]:continue
        sh=sum(i-o for o,i in cs if i<=a+.1);s=v[int(a*sr):int(b*sr)];e=a-sh;i0=max(0,int((e-.3)*sr));x=np.abs(correlate(m[i0:int((e+b-a+.3)*sr)],s,'valid',method='fft'));w=max(w,abs((x.argmax()+i0)/sr-e))
    print(n,'max A/V drift ms',round(w*1000,1))
