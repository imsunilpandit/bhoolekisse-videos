import cv2,numpy as np,subprocess,sys,os,re,soundfile as sf
for n in sys.argv[1:]:
  for V in('YT','IG'):
    f=f'/home/claude/n3/final/2026-12-29_{n}_LEMO_{V}.mp4';c=cv2.VideoCapture(f);N=0;p=None;run=best=0
    while 1:
        ok,x=c.read()
        if not ok:break
        s=cv2.resize(x,(270,480),interpolation=cv2.INTER_AREA)
        if N==0:F=s
        else:
            d=float(cv2.absdiff(s,p).mean());run=run+1 if d<.05 else 0;best=max(best,run)
        p=s;N+=1
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','44100','-f','f32le','-'],capture_output=True).stdout,np.float32)
    v=sf.read(f'/home/claude/n3/{n}/voice.wav')[0];v=v if v.ndim==1 else v.mean(1);m=min(len(a),len(v));X=np.fft.irfft(np.fft.rfft(a[:m],2*m)*np.conj(np.fft.rfft(v[:m],2*m)));l=int(np.argmax(X));l=l if l<m else l-2*m
    r=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    print(n,V,f'{int(c.get(3))}x{int(c.get(4))}',N,round(N/30,1),'s',round(os.path.getsize(f)/1e6,1),'MB loop',round(float(cv2.absdiff(p,F).mean()),2),'still',best,'lag',round(l/44.1,1),re.findall(r'I: +(-[\d.]+) LUFS',r)[-1],re.findall(r'Peak: +(-[\d.]+)',r)[-1])
