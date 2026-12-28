import numpy as np,soundfile as sf,subprocess,glob
from scipy.signal import stft,istft
from scipy.ndimage import uniform_filter1d
from mixfix import align,shift
from plan import *
sr=44100
def ratio(path,v):
    subprocess.run(['ffmpeg','-y','-v','error','-i',path,'-ac','1','-ar','44100','/tmp/z.wav'],check=True);m=sf.read('/tmp/z.wav')[0];d=align(m,v,sr);a=shift(v,d,len(m))
    kw=dict(fs=sr,nperseg=2048,noverlap=1536);_,_,A=stft(a,**kw);_,_,M=stft(m,**kw);X=M*np.conj(A);X=uniform_filter1d(X.real,20,axis=1)+1j*uniform_filter1d(X.imag,20,axis=1);P=uniform_filter1d(np.abs(A)**2,20,axis=1)
    Vv=X/(P+1e-9)*A;e=np.abs(A).sum(0);k=e>.25*np.percentile(e,90)
    f=lambda Z:10*np.log10((np.abs(Z[:,k])**2).sum());return f(Vv)-f(M-Vv),d/sr
def cutv(n):
    v=sf.read(n+'/voice_tight.wav')[0][:,0];L,C=cuts(n);out=[];st=0
    for o,i in C:out.append(v[st:int(round((o+.17)*30)/30*sr)]);st=int(round((i-.15)*30)/30*sr)
    out.append(v[st:]);return np.concatenate(out)
B='/home/claude/bhoolekisse-videos/videos/'
for n in sorted(glob.glob('[01][0-9]_*')):
    full=sf.read(n+'/voice_tight.wav')[0][:,0];r=[ratio(n+'/YT.mp4',cutv(n))[0],ratio(n+'/IG.mp4',cutv(n))[0],ratio(B+f'2026-12-28_{n}_LEMO.mp4',full)[0]]
    p=glob.glob(B+f'2026-12-27_{n}_YT.mp4');old=ratio(p[0],full) if p else None
    print(n,'new YT/IG',round(r[0],1),round(r[1],1),'| old LEMO',round(r[2],1),'| old style',old and round(old[0],1),flush=True)
