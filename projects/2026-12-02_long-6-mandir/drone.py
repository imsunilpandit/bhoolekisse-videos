import numpy as np,sys,wave
def drone(dur,fn,bell=True,sr=48000):
  t=np.arange(int(dur*sr))/sr;y=np.zeros_like(t)
  for f0,a in [(138.6,1),(207.9,.6),(277.2,.5),(69.3,.5)]:
    for h in range(1,7): y+=a/(h**1.3)*np.sin(2*np.pi*f0*h*t+h)*(1+.25*np.sin(2*np.pi*(.3+.07*h)*t))
  y/=np.max(np.abs(y))
  if bell:
    for k,(tb,fb) in enumerate([(0.05,1108.7),(0.05,1663),(0.05,2217)]):
      e=np.where(t>tb,np.exp(-(t-tb)*2.2),0);y+=0.5/(k+1)*e*np.sin(2*np.pi*fb*(t-tb))
  fade=np.minimum(1,np.minimum(t/0.3,(dur-t)/0.4));y*=fade*0.25
  s=(np.clip(np.stack([y,y],1),-1,1)*32767).astype(np.int16)
  w=wave.open(fn,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes(s.tobytes());w.close()
drone(float(sys.argv[1]),sys.argv[2],sys.argv[3]=='1')
