import numpy as np,wave
from scipy.signal import butter,sosfilt
SR=44100;DUR=45.6;N=int(SR*DUR);rng=np.random.default_rng(42)
M=np.zeros((N,2));S=np.zeros((N,2))
def add(buf,s,t,g=1.,pan=0.):
    i=int(t*SR);
    if i>=N:return
    n=min(len(s),N-i);buf[i:i+n,0]+=s[:n]*g*(1-pan*.6);buf[i:i+n,1]+=s[:n]*g*(1+pan*.6)
def filt(x,lo=None,hi=None,o=2):
    if lo and hi:sos=butter(o,[lo,hi],'band',fs=SR,output='sos')
    elif lo:sos=butter(o,lo,'high',fs=SR,output='sos')
    else:sos=butter(o,hi,'low',fs=SR,output='sos')
    return sosfilt(sos,x)
midi=lambda m:440*2**((m-69)/12)
tt=np.arange(N)/SR
def seg(a,b,fi=.5,fo=.5):return np.clip((tt-a)/fi,0,1)*np.clip((b-tt)/fo,0,1)
# --- drone (D) ---
dr=sum(np.sin(2*np.pi*midi(38)*k*tt+k)*(.5/k) for k in (1,2,3))+.4*np.sin(2*np.pi*midi(45)*tt)
dr=filt(dr,hi=400)*(.22*seg(0,37.2,.3,1.5)+.12*seg(37.0,45.6,1.5,1.5))
M[:,0]+=dr;M[:,1]+=dr
# --- string pads (detuned saws, lowpassed) ---
def saw(f,n):ph=np.cumsum(np.full(n,f/SR));return 2*(ph%1)-1
def pad(notes,a,b,g=.06,cut=1400):
    n=int((b-a)*SR);t=np.arange(n)/SR;s=np.zeros(n)
    for m in notes:
        for d in (-.08,.08):s+=saw(midi(m)*2**(d/12),n)
    e=np.clip(t/1.2,0,1)*np.clip(((b-a)-t)/1.2,0,1);s=filt(s,hi=cut)*e*g;add(M,s,a,1,0)
prog=[(0,6.1,[50,53,57]),(6.1,13.4,[46,50,53]),(13.4,18.4,[48,52,55]),(18.4,21.1,[50,53,57,62]),(21.0,24.5,[45,48,52]),(24.4,30.4,[46,50,53]),(30.3,37.3,[43,47,50]),(37.1,42.2,[50,54,57,62]),(42.0,45.6,[43,47,50,55])]
for a,b,nt in prog:pad(nt,a,b,.05 if a<37 else .06,1200 if a<37 else 1800)
# --- heartbeat pulse (hook + map) ---
def thump(f=55,d=.35):
    n=int(d*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*(f+60*np.exp(-t*25))*t)*np.exp(-t/.09)
bt=60/72
for k,st in enumerate(np.arange(0.4,18.2,bt)):add(M,thump(),st,.42 if st>1.5 else .2);add(M,thump(50,.3),st+.22,.25 if st>1.5 else .1)
for k,st in enumerate(np.arange(30.4,36.9,bt*.5)):add(M,thump(60,.25),st,.18)
# --- warm bell/piano motif (story + ending) ---
def bell(f,d=1.6):
    n=int(d*SR);t=np.arange(n)/SR;return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*f*2*t)*np.exp(-t*3)+.12*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*6))*np.exp(-t/.55)*np.clip(t/.004,0,1)
mot=[62,65,69,67,65,64,62,60]
for i,st in enumerate(np.arange(21.2,24.3,.42)):add(M,bell(midi(mot[i%8])),st,.05,(-1)**i*.3)
mot2=[66,69,74,73,71,69,66,64]
for i,st in enumerate(np.arange(37.4,45.0,.5)):add(M,bell(midi(mot2[i%8])),st,.05,(-1)**i*.3)
# ---------- SFX ----------
noise=rng.uniform(-1,1,N)
def nseg(a,d):return noise[int(a*SR):int(a*SR)+int(d*SR)].copy()
# ocean bed
for a,b in [(0,6.35),(6.0,9.95),(17.8,21.2),(24.2,30.5),(39.3,45.6)]:
    n=int((b-a)*SR);x=filt(nseg(a,b-a),200,1800);t=np.arange(n)/SR;am=.5+.5*np.sin(2*np.pi*t/3.2+a)**2
    e=np.clip(t/.4,0,1)*np.clip(((b-a)-t)/.4,0,1);add(S,x*am*e*.10,a,1,0)
# distant tsunami rumble in hook (low)
x=filt(nseg(0,6.2),30,160);add(S,x*np.clip(np.arange(len(x))/SR/2.5,0,1)*.35,0)
def whoosh(a,d=.6,lo=300,hi=3000,g=.35):
    n=int(d*SR);t=np.arange(n)/SR;x=filt(nseg(a,d),lo,hi);e=np.sin(np.pi*t/d)**2;add(S,x*e*g,a-d/2,1,0)
def boom(a,g=.6,f=40):
    n=int(2.0*SR);t=np.arange(n)/SR;x=np.sin(2*np.pi*(f+30*np.exp(-t*4))*t)*np.exp(-t/.6)+filt(nseg(a,2.0),20,180)*np.exp(-t/.5)*.8;add(S,x*g,a)
whoosh(6.1,.7,200,2500,.45);whoosh(30.32,.7,200,2500,.4);whoosh(9.8,.6,400,4000,.25);whoosh(39.5,.4,600,4000,.12);whoosh(42.03,.6,400,3000,.15)
boom(9.87,.55);x=filt(nseg(9.9,1.4),25,140);add(S,x*np.exp(-np.arange(len(x))/SR/.6)*.6,9.9)
# sonar pings on map
for a in (10.4,12.0,14.2,16.5):
    n=int(.8*SR);t=np.arange(n)/SR;add(S,np.sin(2*np.pi*1180*t)*np.exp(-t/.18)*.06,a,1,.3)
# riser + shimmer into 18.4 flash
n=int(1.6*SR);t=np.arange(n)/SR;x=filt(nseg(16.2,1.6),800,6000)*(t/1.6)**2*.18;add(S,x,16.3)
for i in range(8):add(S,bell(midi(86+[0,3,7,10,12,15,19,22][i]),.8)*.025,17.88+i*.04,1,(-1)**i*.5)
# fire crackle 21-24.4
for i in range(230):
    a=(21.0+rng.uniform(0,3.4)) if i<140 else (37.17+rng.uniform(0,2.3));n=int(.03*SR);x=filt(rng.uniform(-1,1,n),1500,7000)*np.exp(-np.arange(n)/SR/.006);add(S,x*rng.uniform(.05,.14),a,1,rng.uniform(-.5,.5))
x=filt(nseg(21,3.4),100,600);add(S,x*.06*np.clip(np.arange(len(x))/SR/.4,0,1)*np.clip((3.4-np.arange(len(x))/SR)/.4,0,1),21.0)
# legend quake + wall roar
x=filt(nseg(24.5,1.9),25,200);add(S,x*np.sin(np.pi*np.arange(len(x))/len(x))*.55,24.5)
n=int(3.4*SR);t=np.arange(n)/SR;x=filt(nseg(26.9,3.4),60,1600)*(np.clip(t/.08,0,1)*.6+np.clip(t/1.2,0,1)*.4)*np.exp(-np.clip(t-2.2,0,9)/.6)*.34;add(S,x,26.9);boom(26.9,.3,45)
for i in range(40):
    a=24.4+rng.uniform(0,1.4);n=int(.07*SR);x=filt(rng.uniform(-1,1,n),300,2500)*np.sin(np.pi*np.arange(n)/n);add(S,x*.08,a,1,rng.uniform(-.7,.7))
# plate slip thud
boom(32.85,.4,50)
# leak shimmer + dhal swell
whoosh(37.17,.5,1500,7000,.12)
n=int(2.5*SR);t=np.arange(n)/SR;add(S,filt(nseg(40.0,2.5),300,3000)*(np.clip(t/1.2,0,1)*np.exp(-np.clip(t-1.2,0,9)/.5))*.12,40.0)
add(S,thump(45,.6)*.35,40.9)
# birds at dawn
def chirp(a,g=.03):
    n=int(.12*SR);t=np.arange(n)/SR;f=3200+1600*np.sin(np.pi*t/.12);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/.12);add(S,x*g,a,1,rng.uniform(-.6,.6))
for a in (18.6,18.85,20.3,24.5,24.62,24.8,25.1,39.7,39.95,41.8,43.0,43.2,44.5):chirp(a)
def wr(fn,b):
    b=b/(np.abs(b).max()+1e-9)*.8;w=wave.open(fn,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((b*32767).astype(np.int16).tobytes());w.close()
f=np.clip(tt/.25,0,1)*np.clip((DUR-tt)/1.2,0,1);wr('music.wav',M*f[:,None]);wr('sfx.wav',S*f[:,None])
print('ok')
