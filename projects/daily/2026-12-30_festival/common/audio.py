import numpy as np,soundfile as sf,sys,json,re,pyloudnorm as pyln
from scipy.signal import butter,sosfilt,sosfiltfilt,fftconvolve,resample_poly
from numba import njit
SR=48000;n=sys.argv[1];rng=np.random.default_rng({'kailash':3,'tirupati':5,'kamrunag':8}[n])
v,sr=sf.read(f'{n}/voice.wav');v=v if v.ndim==1 else v.mean(1)
if sr!=SR:v=resample_poly(v,SR//np.gcd(SR,sr),sr//np.gcd(SR,sr))
DUR=float(re.search(r'DUR=([\d.]+)',open(f'{n}/tl.js').read())[1]);N=int(round(DUR*SR));v=np.pad(v,(0,max(0,N-len(v))))[:N]
mus=np.zeros((N,2));fx=np.zeros((N,2))
def add(b,s,t,g=1,p=0):
    i=int(t*SR);idx=(np.arange(len(s))+i)%N  # wraps so that the loop joint rings on
    np.add.at(b[:,0],idx,s*g*np.cos((p+1)*np.pi/4)*1.2);np.add.at(b[:,1],idx,s*g*np.sin((p+1)*np.pi/4)*1.2)
T=lambda d:np.arange(int(d*SR))/SR
bp=lambda x,a,b,o=2:sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
lp=lambda x,a,o=2:sosfilt(butter(o,a,'low',fs=SR,output='sos'),x)
hp=lambda x,a,o=2:sosfilt(butter(o,a,'high',fs=SR,output='sos'),x)
nz=lambda d:rng.standard_normal(int(d*SR));env=lambda d,a,r:np.minimum(1,T(d)/a)*np.minimum(1,(d-T(d))/r).clip(0)
@njit
def ks(b,m,br):
    p=len(b);o=np.zeros(m);l=0.
    for i in range(m):
        x=b[i%p];o[i]=x;y=br*x+(1-br)*l;l=x;b[i%p]=y*.9965
    return o
def pluck(f,d=1.8,br=.5):
    p=int(SR/f);return ks(lp(rng.uniform(-1,1,p*3),5000)[p:2*p].copy(),int(d*SR),br)*np.minimum(1,(d-T(d))/.3)
def bell(f,d=3,k=(1,2.0,2.74,3.9,5.3)):return sum(np.sin(2*np.pi*f*q*T(d))*np.exp(-T(d)*(1.2+i*1.5))/(i+1.3) for i,q in enumerate(k))
def flute(f,d):t=T(d);vib=1+.004*np.sin(2*np.pi*5*t)*np.minimum(1,t/.4);ph=2*np.pi*np.cumsum(f*vib)/SR;return (np.sin(ph)+.22*np.sin(2*ph)+.07*np.sin(3*ph)+.03*bp(nz(d),f*.9,f*2.2))*env(d,.09,.16)
def pad(f,d):t=T(d);return lp(sum(np.sin(2*np.pi*f*r*(1+q)*t+q*900)*a for r,a in((1,1),(2,.35),(3,.16),(1.5,.4)) for q in(-.0016,.0017)),1400)*env(d,d*.35,d*.4)*.4
def drum(f=78,d=.6):t=T(d);return np.sin(2*np.pi*np.cumsum(f*(1+.7*np.exp(-t*34)))/SR)*np.exp(-t*8)+.10*lp(nz(d),900)*np.exp(-t*50)
def whoosh(d=.7,a=300,b=2200):x=nz(d);t=T(d)/d;e=np.sin(np.pi*t)**2;return (bp(x,a,a*2.4)*(1-t)+bp(x,b*.45,b)*t)*e*.55
def thud():t=T(.5);return np.sin(2*np.pi*np.cumsum(95*np.exp(-t*7)+38)/SR)*np.exp(-t*9)+.25*lp(nz(.5),700)*np.exp(-t*45)
def drip(f=900):t=T(.28);return np.sin(2*np.pi*np.cumsum(f*(1+1.3*t/.28))/SR)*np.exp(-t*17)
def splash():t=T(.8);return bp(nz(.8),350,3200)*np.exp(-t*7)*.6*np.minimum(1,t/.02)
def chime(k=4,f=1500):o=np.zeros(int(1.2*SR));[o.__setitem__(slice(int(i*.05*SR),None),o[int(i*.05*SR):]+(np.sin(2*np.pi*f*r*T(1.2))*np.exp(-T(1.2)*6)*.3)[:len(o)-int(i*.05*SR)]) for i,r in enumerate((1,1.335,1.5,1.78,2)[:k])];return o
def paper(d=.45):x=hp(nz(d),1200);m=np.interp(T(d),np.linspace(0,d,26),rng.uniform(.05,1,26));return lp(x*m*np.sin(np.pi*T(d)/d),5200)*.45
def snip():t=T(.22);return bp(nz(.22),2200,5200)*(np.exp(-t*70)+.8*np.exp(-np.abs(t-.09)*130))*.6
def shave(d=.38):return bp(nz(d),1700,4200)*np.sin(np.pi*T(d)/d)**1.4*.3
def jing(k=7):
    o=np.zeros(int(.6*SR))
    for i in range(k):
        j=int(rng.uniform(0,.28)*SR);s=np.sin(2*np.pi*rng.uniform(2300,3900)*T(.3))*np.exp(-T(.3)*rng.uniform(14,26))*.2;o[j:j+len(s)]+=s[:len(o)-j]
    return o
def steps(t0,t1,gap,g,q=500):
    t=t0
    while t<t1:add(fx,lp(nz(.12),q)*np.exp(-T(.12)*38),t,g,rng.uniform(-.3,.3));add(fx,bp(nz(.14),900,2600)*np.exp(-T(.14)*30)*.3,t+.02,g);t+=gap
def bedloop(x,g):  # continuous ambience that loops: crossfade head into tail
    k=SR;w=np.linspace(0,1,k);y=x[:N].copy();y[:k]=y[:k]*np.sqrt(w)+x[N:N+k]*np.sqrt(1-w);fx[:,0]+=y*g;fx[:,1]+=np.roll(y,777)*g
M=lambda m:440*2**((m-69)/12)
def sc(*a):return a
if n=='kailash':   # low drone, bamboo flute, frame drum, singing bowl
    B=DUR/20
    for i in range(20):add(mus,pad(M(sc(38,38,41,36)[i//2%4]),B*2.1),i*B,.5 if i%2==0 else 0);add(mus,drum(66),i*B,.35);add(mus,drum(88),i*B+B*.62,.16)
    mel=[(62,1.5),(65,.5),(67,1),(69,2),(67,1),(65,1),(62,2),(None,1),(69,1.5),(72,.5),(74,2),(72,1),(69,1),(67,1.5),(65,.5),(62,2)];t=.4;h=B/2;i=0
    while t<DUR-2.6:
        m,b=mel[i%16];
        if m:add(mus,flute(M(m),b*h*1.02),t,.17,-.2)
        t+=b*h;i+=1
    for t in(0,10.85,23.7,41.1):add(mus,bell(M(50),5),t,.2,.3)
    w=nz(DUR+1.1);bedloop(bp(w,180,700)*(.6+.4*np.sin(2*np.pi*np.arange(len(w))/SR/(DUR/6))),.035)
    tr=[6.15,10.85,14.75,19.1,23.72,29.05,35.65,41.1];pops=[(.2,.5),(.8,.6),(2,.7),(4.6,.8),(9.95,.8),(11.2,.5),(11.75,.5),(12.4,.5),(13.05,.5),(16.4,.7),(17.5,.6),(20,.4),(21.75,.6),(31.9,.5),(34.4,.7),(36.4,.7),(38.6,.6)]
    for t in(4.6,9.95,34.4,36.4):add(fx,thud(),t,.5)
    add(fx,paper(.5),6.8,.5,-.4);add(fx,paper(.5),9.85,.5,-.5);add(fx,thud(),8.05,.35);add(fx,bell(M(74),2.5),24.9,.25);steps(37.9,40.8,.5,.35)
elif n=='tirupati':  # veena-like plucks, warm pad, mridangam pulse, temple bell
    B=60/88;nb=round(DUR/B);B=DUR/nb;ch=[(45,57,61,64),(50,57,62,66),(47,59,62,66),(52,56,59,64)]
    for i in range(0,nb,4):
        for q in ch[i//4%4][:3]:add(mus,pad(M(q),B*4.4),i*B,.24)
    for i in range(nb*2):
        c=ch[i//8%4];q=(c[1],c[2],c[3],c[2]+12 if i%16>11 else c[2],c[3],c[1]+12,c[3],c[2])[i%8]
        if i%8 not in(6,):add(mus,pluck(M(q),1.5,.52),i*B/2,.22,.35*(-1)**i)
    for i in range(nb):add(mus,drum(82 if i%4==0 else 118,.4),i*B,.24 if i%2==0 else .12);
    for i in range(nb):
        if i%4 in(1,3):add(mus,drum(165,.2),i*B+B/2,.09,.2)
    tr=[5.17,10.18,14.45,19.02,22.24,28.08,32.55,34.36,40.07];pops=[(1.5,.6),(16.4,.7),(17.2,.6),(20.75,.6),(21,.5),(21.25,.5),(30.2,.6),(42.75,.5),(43.75,.6)]
    for t in np.arange(.55,3.8,.42):add(fx,shave(),t,.5,.2)
    for t in(6.42,23.95):add(fx,thud(),t,.95);add(fx,whoosh(.35,500,2600),t-.3,.4)
    for t in(12.75,31.95):add(fx,snip(),t,.6);add(fx,chime(3),t+.35,.35)
    add(fx,chime(5,1200),33.45,.55);add(fx,bell(M(69),3.5),34.7,.32);add(fx,bell(M(69),3.5),36.3,.2);add(fx,bell(M(62),4),16.4,.25);add(fx,chime(5),38.4,.35)
    w=nz(DUR+1.1);bedloop(bp(w,300,1100),.006)
else:   # santoor-like high plucks, low pad, water, soft bowl
    B=60/72;nb=round(DUR/B);B=DUR/nb;ch=[(43,55,58,62),(39,55,58,63),(41,53,57,60),(43,55,58,62)]
    for i in range(0,nb,4):
        for q in ch[i//4%4][:3]:add(mus,pad(M(q),B*4.5),i*B,.28)
    pat=[0,2,1,3,2,None,3,1,0,2,3,None,2,1,None,None]
    for i in range(nb*2):
        p=pat[i%16]
        if p is not None:
            f=M(ch[i//8%4][p]+12);add(mus,pluck(f,2.2,.62),i*B/2,.17,-.35+.7*(i%3)/2);add(mus,pluck(f*1.003,2.2,.62),i*B/2+.012,.09,.2)
    for i in range(0,nb,2):add(mus,drum(62,.7),i*B,.26)
    tr=[4.85,9.0,12.98,18.9,22.15,28.73,33.82,40.5,45.72];pops=[(10.9,.5),(13.7,.5),(15.2,.6),(16.3,.5),(20.6,.5),(20.85,.5),(21.1,.5),(25,.6),(27,.6),(38,.7),(40.8,.5),(46.3,.6)]
    w=nz(DUR+1.1);a=np.arange(len(w))/SR;bedloop(lp(bp(w,220,900),900)*(.6+.4*np.sin(2*np.pi*a/(DUR/9))),.03)
    for t in np.concatenate([np.arange(.3,4.6,.6),np.arange(34.2,40,.7)]):add(fx,drip(rng.uniform(420,900)),t,.16,rng.uniform(-.6,.6))
    add(fx,jing(),2.35,.4);add(fx,jing(),6.3,.35)
    for t in(8.42,8.5,32.85,32.95):add(fx,splash(),t,.45,rng.uniform(-.4,.4));add(fx,drip(600),t+.1,.4)
    add(fx,jing(),32.35,.5);add(fx,whoosh(.4,900,2400),24.45,.4);add(fx,chime(4),24.8,.35);add(fx,bell(M(67),4),35.0,.3);add(fx,lp(nz(1.0),2600)*np.sin(np.pi*T(1.0))**2*.3,37.4,.45);steps(40.9,43.7,.87/2,.35);add(fx,chime(5,1100),44.0,.5)
for t in tr:add(fx,whoosh(.6) if n!='kamrunag' else paper(.6),t-.3,.4 if n!='kamrunag' else .7,rng.uniform(-.2,.2))
for t,g in pops:add(fx,drip(520)*.6+thud()[:int(.28*SR)]*.4,t,g*.35)
ir=rng.standard_normal((int(1.6*SR),2))*np.exp(-T(1.6)*4)[:,None];ir=np.stack([lp(ir[:,i],4200) for i in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
def rev(x,w):y=np.concatenate([x[-2*SR:],x]);return x+w*np.stack([fftconvolve(y[:,i],ir[:,i])[2*SR:2*SR+N] for i in(0,1)],1)
mus=rev(mus,.35);fx=rev(fx,.2)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
mt=pyln.Meter(SR);v=v*10**((-15.2-mt.integrated_loudness(v))/20)
act=sosfiltfilt(butter(1,4,'low',fs=SR,output='sos'),(np.abs(v)>.02).astype(float))>.12
vr=rms(v[np.abs(v)>.02*1]) ;vact=rms(v[act])
duck=1-.45*np.clip(sosfiltfilt(butter(1,1.6,'low',fs=SR,output='sos'),act.astype(float)),0,1)
mus*=duck[:,None];mus*=10**((vact-23-rms(mus[act]))/20)
# sfx: keep each moment at least 21 dB below the voice while speech runs
win=int(.25*SR);e=np.sqrt(np.convolve((fx**2).mean(1),np.ones(win)/win,'same')+1e-12);cap=10**((vact-21)/20)*np.where(act,1,1.9)
fx*=10**((vact-23)/20)/np.percentile(e,92);e*=10**((vact-23)/20)/np.percentile(e,92);g=np.minimum(1,cap/e);g=sosfiltfilt(butter(1,6,'low',fs=SR,output='sos'),g).clip(0,1);fx*=g[:,None]
bed=mus+fx;m=v[:,None]+bed;L=mt.integrated_loudness(m);k=10**((-14-L)/20)
def limit(x,th=.84):
    p=np.abs(resample_poly(x,4,1,axis=0)).max(1)[:N*4].reshape(-1,4).max(1);g=np.minimum(1,th/np.maximum(p,1e-9));from scipy.ndimage import minimum_filter1d,uniform_filter1d;w=int(.006*SR);return uniform_filter1d(minimum_filter1d(g,w*2+1),w)
g=limit(m*k);o=m*k*g[:,None];o*=10**((-14-mt.integrated_loudness(o))/20);sf.write(f'{n}/mix.wav',o,SR,subtype='PCM_16')
vv=v*k*g;bb=bed*k*g[:,None];W=int(.3*SR);b1=bb.mean(1)
sn=[rms(vv[i:i+W])-rms(b1[i:i+W]) for i in range(0,N-W,W) if act[i:i+W].mean()>.9]
print(n,'LUFS',round(mt.integrated_loudness(o),2),'TP',round(20*np.log10(np.abs(resample_poly(o,4,1,axis=0)).max()),2),'voice-bed speech',round(rms(vv[act])-rms(b1[act]),1),'worst10%',round(np.percentile(sn,10),1),'min',round(min(sn),1),'gap bed',round(rms(b1[~act]),1),'maxGR',round(20*np.log10(g.min()),1))
sf.write(f'{n}/bed.wav',bb,SR)
