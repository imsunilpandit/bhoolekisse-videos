# audio_cine.py <cfgkey> : mature cinematic score + SFX for 18+ audience (no tabla bounce, no cartoon pops)
# writes music.wav + sfx.wav like audio2.py, reading events.json (T + ev list)
import json,numpy as np,wave,sys
from scipy.signal import lfilter,butter,sosfilt
SR=44100;E=json.load(open('events.json'));T=E['T'];DUR=T['end']
V=sys.argv[1] if len(sys.argv)>1 else 'x'
CFG={'lh':dict(root=50,seed=7,mode='devotional'),'nk':dict(root=48,seed=11,mode='devotional'),'bk':dict(root=45,seed=13,mode='mystery'),
     'dh':dict(root=43,seed=17,mode='tragic'),'bd':dict(root=47,seed=19,mode='science'),'km':dict(root=50,seed=23,mode='devotional'),'bm':dict(root=44,seed=29,mode='mystery'),'kt':dict(root=52,seed=31,mode='devotional'),'rt':dict(root=46,seed=37,mode='mystery'),'kc':dict(root=49,seed=41,mode='devotional'),'wz':dict(root=45,seed=43,mode='science'),'gj':dict(root=48,seed=47,mode='devotional'),'ck':dict(root=43,seed=53,mode='mystery'),'kn':dict(root=51,seed=59,mode='devotional'),'jw':dict(root=47,seed=61,mode='mystery')}.get(V,dict(root=48,seed=5,mode='mystery'))
import os
for _k in ('root','seed'):
    if os.environ.get(_k.upper()):CFG[_k]=int(os.environ[_k.upper()])
if os.environ.get('MODE'):CFG['mode']=os.environ['MODE']
N=int(SR*DUR);rng=np.random.default_rng(CFG['seed']);tt=np.arange(N)/SR
M=np.zeros((N,2));S=np.zeros((N,2))
midi=lambda m:440*2**((m-69)/12)
def lp(x,a):return lfilter([a],[1,a-1],x)
def bpf(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lpf(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hpf(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
noise=lambda n:rng.uniform(-1,1,n)
def add(buf,s,t,g=1.,pan=0.):
    i=int(t*SR)
    if i>=N or i<0:return
    n=min(len(s),N-i);buf[i:i+n,0]+=s[:n]*g*(1-pan*.5);buf[i:i+n,1]+=s[:n]*g*(1+pan*.5)
def saw(f,n,det=0.):
    t=np.arange(n)/SR;out=np.zeros(n)
    for k in range(1,14):out+=np.sin(2*np.pi*f*k*t*(1+det))/k
    return out
# ---------- music ----------
root=CFG['root'];mode=CFG['mode']
# 1) tanpura-like drone (Sa-Pa-Sa) with jawari buzz, slow pluck cycle
def tanpura(f,dur):
    n=int(dur*SR);t=np.arange(n)/SR;s=np.zeros(n)
    for k in range(1,18):s+=np.sin(2*np.pi*f*k*t+rng.uniform(0,6))*(1/k**.9)*(1+.4*np.sin(2*np.pi*(.13+k*.01)*t))
    return lpf(s,2600)*np.exp(-t/2.6)
cyc=3.2;t0=0
while t0<DUR:
    for j,(m,g) in enumerate([(root+7-12,.5),(root,.6),(root,.6),(root-12,.7)]):add(M,tanpura(midi(m),3.0)*.018*g,t0+j*cyc/4,pan=(j-1.5)*.3)
    t0+=cyc
# 2) low string pad (cello section feel): slow chord changes, swells
chords={'devotional':[[0,7,12,16],[-2,5,10,14],[-4,3,8,12],[-5,2,7,14]],'mystery':[[0,7,12,15],[-4,3,8,12],[-2,5,10,13],[-5,2,7,10]],
        'tragic':[[0,7,12,15],[-4,3,8,12],[-7,0,5,8],[-5,2,7,10]],'science':[[0,7,12,14],[-3,4,9,12],[-5,2,7,11],[-2,5,9,12]]}[mode]
bar=4.0;k=0;t0=0
while t0<DUR:
    ch=chords[k%4];L=min(bar+1.2,DUR-t0)
    n=int(L*SR);t=np.arange(n)/SR;e=np.clip(t/1.4,0,1)*np.clip((L-t)/1.2,0,1)
    s=sum(saw(midi(root-12+c),n,det=.002*(i-1.5)) for i,c in enumerate(ch));s=lpf(s,1100)*(0.75+0.25*np.sin(np.pi*np.clip(t/L,0,1)))
    add(M,s*e*.010,t0,pan=-.15);add(M,np.roll(s,int(.012*SR))*e*.010,t0,pan=.15)
    t0+=bar;k+=1
# 3) sparse deep drum (dhol/taiko-like) only in the reveal section, on bar starts
a,b=T['raaz'],T['outro']
t0=a
while t0<b-.2:
    n=int(1.2*SR);t=np.arange(n)/SR;hit=np.sin(2*np.pi*(55+40*np.exp(-t*18))*t)*np.exp(-t/.35)+lpf(noise(n),400)*np.exp(-t/.06)*.4
    add(M,hit*.16,t0);add(M,hit*.07,t0+bar/2+.0);t0+=bar
# 4) soft bansuri/sarangi-like long notes in the intro (mystery) — sparse, legato
scale=[0,2,3,7,8,12] if mode in('mystery','tragic') else [0,2,4,7,9,12]
t0=1.5
while t0<a-1:
    f=midi(root+12+scale[rng.integers(0,len(scale))]);L=2.2;n=int(L*SR);t=np.arange(n)/SR
    vib=1+.004*np.sin(2*np.pi*5.2*t)*np.clip((t-.5)/.6,0,1);s=np.sin(2*np.pi*f*np.cumsum(vib)/SR)+.25*np.sin(4*np.pi*f*np.cumsum(vib)/SR)+lpf(noise(n),3000)*.04
    e=np.clip(t/.5,0,1)*np.clip((L-t)/.7,0,1);add(M,s*e*.022,t0,pan=.25);t0+=L+rng.uniform(1.6,3.0)
# 5) low ambience bed (wind / room)
amb=lpf(noise(N),220)*1.2*(0.7+0.3*np.sin(2*np.pi*tt/9));M[:,0]+=amb*.03;M[:,1]+=np.roll(amb,500)*.03
fade=np.clip(tt/.6,0,1)*np.clip((DUR-tt)/1.4,0,1);M*=fade[:,None]
# ---------- cinematic SFX ----------
def env(n,a,d):t=np.arange(n)/SR;return np.clip(t/max(a,1e-4),0,1)*np.exp(-t/d)
def s_whoosh():n=int(.7*SR);t=np.arange(n)/SR;e=np.sin(np.pi*np.clip(t/.68,0,1))**2;x=bpf(noise(n),180,2400);return x*e*.9
def s_hit():n=int(1.8*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*(38+60*np.exp(-t*9))*t)*np.exp(-t/.7)*1.0+lpf(noise(n),900)*np.exp(-t/.08)*.5
def s_boom():n=int(2.4*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*(32+40*np.exp(-t*4))*t)*np.exp(-t/1.0)*1.0+lpf(noise(n),300)*np.exp(-t/.5)*1.2
def s_riser():n=int(1.6*SR);t=np.arange(n)/SR;p=(t/1.6)**2.2;return bpf(noise(n),200,4000)*p*.5+np.sin(2*np.pi*(110+220*t)*t)*p*.15
def s_rumble():n=int(3.0*SR);t=np.arange(n)/SR;e=np.sin(np.pi*np.clip(t/3,0,1));return lpf(noise(n),90)*e*6+np.sin(2*np.pi*36*t)*e*.3
def s_water():n=int(2.2*SR);t=np.arange(n)/SR;e=np.sin(np.pi*np.clip(t/2.2,0,1))**1.4;return bpf(noise(n),250,1600)*e*.7+lpf(noise(n),150)*e*1.5
def s_wave():n=int(2.4*SR);t=np.arange(n)/SR;e=np.sin(np.pi*np.clip(t/2.4,0,1))**1.6;return lpf(noise(n),700)*e*2.0
def s_bell():# temple bell, low and long, not a ding
    n=int(3.5*SR);t=np.arange(n)/SR;f=392;s=sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/d) for a,r,d in [(1,1,1.6),(.6,2.76,.9),(.35,5.4,.5),(.5,.5,2.2)]);return s*.22*np.clip(t/.004,0,1)
def s_shankh():n=int(2.4*SR);t=np.arange(n)/SR;f=196*(1+.005*np.sin(2*np.pi*4.5*t));e=np.clip(t/.5,0,1)*np.clip((2.4-t)/.8,0,1);s=sum((1/k**1.4)*np.sin(2*np.pi*f*k*t) for k in range(1,8));return lpf(s,1800)*e*.45
def s_wind():n=int(3*SR);t=np.arange(n)/SR;e=np.sin(np.pi*np.clip(t/3,0,1));return bpf(noise(n),300,1200)*e*.6
def s_thunder():n=int(3.2*SR);t=np.arange(n)/SR;return lpf(noise(n),400)*(np.exp(-t/.9)*2.2+np.exp(-((t-.15)**2)/.002)*1.5)
def s_zap():n=int(.9*SR);t=np.arange(n)/SR;return (bpf(noise(n),1500,6000)*.5+np.sign(np.sin(2*np.pi*120*t))*.08)*np.exp(-t/.25)
def s_train():n=int(3*SR);t=np.arange(n)/SR;cl=sum(np.exp(-((t-k*.36)%1.44)**2/.0004)*(1 if k%2 else .7) for k in range(4));return lpf(noise(n),900)*(.4+cl*.8)*np.sin(np.pi*np.clip(t/3,0,1))*.6
def s_drone():n=int(2.5*SR);t=np.arange(n)/SR;e=np.sin(np.pi*np.clip(t/2.5,0,1));return (saw(midi(root-12),n)*.04)*e
FX={'whoosh':(s_whoosh,.45),'hit':(s_hit,.6),'boom':(s_boom,.55),'riser':(s_riser,.45),'rumble':(s_rumble,.5),'water':(s_water,.45),'wave':(s_wave,.5),
    'bell':(s_bell,.4),'shankh':(s_shankh,.45),'wind':(s_wind,.35),'thunder':(s_thunder,.6),'zap':(s_zap,.35),'train':(s_train,.45),'drone':(s_drone,.5)}
# legacy cartoon names -> mature replacements (or dropped)
MAP={'stamp':'hit','stone':'hit','slap':'hit','splash':'water','swell':'drone','flip':'whoosh','fold':'whoosh','page':'whoosh','flap':'whoosh','pull':'whoosh','rewind':'whoosh',
     'pop':None,'tick':None,'tape':None,'click':None,'sparkle':None,'scribble':None,'rip':None,'clap':None,'bubble':None,'fizz':None,'trumpet':None,'strain':None,'book':None,'fire':'wind'}
for e in E['ev']:
    ty=e['type'];ty=MAP.get(ty,ty) if ty not in FX else ty
    if ty is None or ty not in FX:continue
    fn,g=FX[ty];add(S,fn(),e['t'],g*e.get('v',1)*(.9+.2*rng.uniform()),pan=(rng.uniform()-.5)*.4)
def wr(fn,a):
    a=a/(np.abs(a).max()+1e-9)*.9 if np.abs(a).max()>1 else a
    w=wave.open(fn,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(a,-1,1)*32767).astype(np.int16).tobytes());w.close()
wr('music.wav',M);wr('sfx.wav',S);print('ok',DUR,mode)
