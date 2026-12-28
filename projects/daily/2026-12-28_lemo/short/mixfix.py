import numpy as np,soundfile as sf,json,glob,sys
from scipy.signal import resample_poly,fftconvolve,butter,sosfiltfilt
import pyloudnorm as pyln
def align(m,v,sr):
    # sub-sample lag via FFT phase over whole file
    N=2**int(np.ceil(np.log2(len(m)+len(v))));X=np.fft.rfft(m,N)*np.conj(np.fft.rfft(v,N));c=np.fft.irfft(X,N);k=int(np.abs(c[:4000]).argmax())
    y0,y1,y2=c[k-1],c[k],c[k+1];return k+.5*(y0-y2)/(y0-2*y1+y2)
def shift(v,d,n):
    N=2**int(np.ceil(np.log2(max(n,len(v))+8000)));f=np.fft.rfftfreq(N);return np.fft.irfft(np.fft.rfft(v,N)*np.exp(-2j*np.pi*f*d),N)[:n]
def split(n):
    m,sr=sf.read(n+'/mix.wav');v=sf.read(n+'/voice_tight.wav')[0][:,0];mm=m.mean(1)
    d=align(mm,v,sr);vs=shift(v,d,len(m))
    # time-varying gain LSQ, 0.4 s windows
    w=int(.4*sr);k=np.hanning(w);k/=k.sum()
    num=fftconvolve(mm*vs,k,'same');den=fftconvolve(vs*vs,k,'same');g=num/(den+1e-5*den.max()+1e-12)
    vg=vs*g;bed=m-vg[:,None]
    return m,vg,vs,g,bed,sr,d
if __name__=='__main__':
    for n in sorted(glob.glob('[01][0-9]_*')):
        m,vg,vs,g,bed,sr,d=split(n);act=np.convolve(np.abs(vs)>.02,np.ones(2205),'same')>0;act=act[:len(vs)]
        r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);b=bed.mean(1)
        # windowed voice-vs-bed: worst 10% of 0.3s speech windows
        W=int(.3*sr);sn=[r(vg[i:i+W])-r(b[i:i+W]) for i in range(0,len(vg)-W,W) if act[i:i+W].mean()>.9]
        print(n,'lag',round(d,2),'speech dB',round(r(vg[act]),1),'bed under speech',round(r(b[act]),1),'diff',round(r(vg[act])-r(b[act]),1),'worst10%',round(np.percentile(sn,10),1),'bed in gaps',round(r(b[~act]),1),'g',round(np.median(g[act]),2),round(np.std(g[act]),2))
