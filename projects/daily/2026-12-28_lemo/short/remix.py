import numpy as np,soundfile as sf,glob,subprocess,sys,json
from scipy.signal import stft,istft,butter,sosfiltfilt,sosfilt,fftconvolve
from scipy.ndimage import uniform_filter1d,maximum_filter1d
import pyloudnorm as pyln
from mixfix import shift
from plan import *
sr=44100;LAG=132.06
def env(x,ms):  # smoothed rms
    w=int(ms*sr/1000);return np.sqrt(uniform_filter1d((x**2),w)+1e-12)
def build(n):
    m,_=sf.read(n+'/mix.wav');v0=sf.read(n+'/voice_tight_pre.wav')[0][:,0];v1=sf.read(n+'/voice_tight.wav')[0][:,0]
    N=len(m);a=shift(v0,LAG,N);v=shift(v1,LAG,N)
    kw=dict(fs=sr,nperseg=2048,noverlap=1536)
    _,_,A=stft(a,**kw);bed=np.zeros_like(m)
    P=uniform_filter1d(np.abs(A)**2,60,axis=1);
    for c in(0,1):
        _,_,M=stft(m[:,c],**kw);X=M*np.conj(A)
        X=uniform_filter1d(X.real,60,axis=1)+1j*uniform_filter1d(X.imag,60,axis=1)
        H=X/(P+1e-4*P.max()*.01+1e-12);_,b=istft(M-H*A,**kw);bed[:,c]=b[:N] if len(b)>=N else np.pad(b,(0,N-len(b)))
    # --- voice: clean, forward
    v=sosfiltfilt(butter(2,85,'hp',fs=sr,output='sos'),v)
    pres=sosfiltfilt(butter(1,[2200,5200],'bp',fs=sr,output='sos'),v);v=v+.3*pres
    e=env(v,30);act=maximum_filter1d(e,int(.25*sr))>.12*np.percentile(e,95)
    th=np.percentile(e[act],60);g=np.minimum(1,(th/np.maximum(e,th))**(.5));g=uniform_filter1d(g,int(.01*sr));v=v*g
    vr=np.sqrt((v[e>.25*th]**2).mean())
    # --- bed: tame effects, then sit far below the voice
    bed=sosfiltfilt(butter(2,60,'hp',fs=sr,output='sos'),bed,axis=0)
    be=env(bed.mean(1),25);md=np.percentile(be,50)*1.25;bg=np.minimum(1,md/np.maximum(be,md)*1.0);bg=uniform_filter1d(bg,int(.02*sr));bed=bed*bg[:,None]
    br=np.sqrt((bed.mean(1)**2).mean())
    sp=uniform_filter1d(maximum_filter1d((e>.15*th).astype(float),int(.35*sr)),int(.25*sr))
    dB=lambda x:10**(x/20)
    duck=dB(-17)+(dB(-23)-dB(-17))*sp
    bed=bed*(vr/br)*duck[:,None]
    y=bed+v[:,None]
    ok=e>.25*th;R=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
    W=int(.3*sr);sn=[R(v[i:i+W])-R(bed.mean(1)[i:i+W]) for i in range(0,N-W,W) if ok[i:i+W].mean()>.8]
    return y,R(v[ok])-R(bed.mean(1)[ok]),np.percentile(sn,5)
def cut(n,m):
    L,C=cuts(n);segs=[];st=0;fps=30
    for o,i in C:segs.append((st,round((o+.17)*fps)));st=round((i-.15)*fps)
    segs.append((st,None));spf=sr/fps;X=int(.07*sr);out=None
    for j,(a,b) in enumerate(segs):
        s0=int(a*spf)-(X if j else 0);s1=len(m) if b is None else int(b*spf)+X;x=m[s0:s1].copy()
        if out is None:out=x
        else:
            t=np.linspace(0,np.pi/2,2*X)[:,None];out=np.vstack([out[:-2*X],out[-2*X:]*np.cos(t)+x[:2*X]*np.sin(t),x[2*X:]])
    return out
for n in (sys.argv[1:] or sorted(glob.glob('[01][0-9]_*'))):
    y,d,w=build(n);y=cut(n,y);y*=10**((-14-pyln.Meter(sr).integrated_loudness(y))/20)
    sf.write(n+'/new.wav',y,sr,subtype='FLOAT')
    for v in('YT','IG'):
        subprocess.run(['ffmpeg','-y','-v','error','-i',f'{n}/{v}.mp4','-i',n+'/new.wav','-map','0:v','-map','1:a','-c:v','copy','-af','aresample=176400,alimiter=limit=0.8:level=disabled:attack=2:release=50,aresample=44100','-c:a','aac','-b:a','192k','-movflags','+faststart',f'{n}/n.mp4'],check=True)
        subprocess.run(['mv',f'{n}/n.mp4',f'{n}/{v}.mp4'])
    print(n,'voice over music dB',round(d,1),'weakest moments',round(w,1),flush=True)
