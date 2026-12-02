import subprocess,numpy as np,json,sys
V='/home/claude/bhoolekisse-videos/videos/'
S=[('banke',V+'2026-12-02_banke-bihari_FINAL.mp4',[(0,23.42),(28.3,44.45)]),
   ('sarangpur',V+'2026-11-24_sarangpur-hanuman-vox.mp4',[(0,27.5),(29.7,63.35)]),
   ('salasar',V+'2026-12-02_salasar_FINAL.mp4',[(0,19.98),(24.6,44.55)]),
   ('karni',V+'2026-11-27_karni-mata_FINAL.mp4',[(0,29.8),(36.4,69.25)]),
   ('shani',V+'2026-11-27_shani-shingnapur_FINAL.mp4',[(0,18.0),(24.95,60.95)]),
   ('datta',V+'2026-12-02_datta_FINAL.mp4',[(0,22.8),(27.55,47.1)])]
out=[]
for n,f,segs in S:
  a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(float)
  w=160;r=np.sqrt(np.convolve(a**2,np.ones(w)/w,'same'))
  def snap(t,rad=.3):
    if t==0:return 0
    i0,i1=int((t-rad)*16000),int((t+rad)*16000);i0=max(i0,0);i1=min(i1,len(r)-1)
    j=i0+np.argmin(r[i0:i1]);return round(j/16000,3)
  ss=[(snap(s),snap(e)) for s,e in segs]
  print(n,segs,'->',ss)
  out.append({'n':n,'f':f,'segs':ss})
json.dump(out,open('plan.json','w'),indent=1)
