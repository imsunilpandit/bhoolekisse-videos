import json,numpy as np,wave,sys
SR=44100;E=json.load(open('events.json'));T=E['T'];DUR=T['end']
V=sys.argv[1] if len(sys.argv)>1 else '1'
CFG={'1':dict(roots=(57,60,62),bpm=(80,92,86),seed=3,bed=0,tab=1.0),
     '2':dict(roots=(52,55,57),bpm=(70,82,80),seed=5,bed=1,tab=.6),
     '3':dict(roots=(55,58,60),bpm=(88,98,92),seed=7,bed=0,tab=1.35),
     '4':dict(roots=(50,53,55),bpm=(78,90,86),seed=11,bed=.6,tab=1.1),
     'j':dict(roots=(53,56,58),bpm=(72,84,80),seed=13,bed=.8,tab=.7),
     'r':dict(roots=(49,52,54),bpm=(66,78,74),seed=17,bed=1,tab=.5),
     'l':dict(roots=(58,61,63),bpm=(86,96,90),seed=19,bed=.3,tab=1.25),'k':dict(roots=(51,54,56),bpm=(76,90,84),seed=23,bed=.5,tab=.9),'jj':dict(roots=(55,57,60),bpm=(90,100,96),seed=29,bed=0,tab=1.35,lead='shehnai'),'fa':dict(roots=(50,53,57),bpm=(74,86,82),seed=31,bed=.7,tab=.6,lead='flute'),'tg':dict(roots=(48,51,53),bpm=(68,80,78),seed=37,bed=.4,tab=.8,lead='pizz'),'ja':dict(roots=(47,50,52),bpm=(64,76,74),seed=41,bed=.9,tab=.5,lead='log'),'rn':dict(roots=(54,57,59),bpm=(80,92,88),seed=43,bed=.6,tab=.9,lead='bell'),'sl':dict(roots=(52,55,57),bpm=(84,96,92),seed=47,bed=0,tab=1.2,lead='harm'),'rr':dict(roots=(48,50,53),bpm=(70,82,78),seed=53,bed=1.1,tab=.6,lead='pizz'),'pb':dict(roots=(55,57,60),bpm=(88,100,96),seed=59,bed=.5,tab=.9),'or':dict(roots=(53,55,58),bpm=(76,88,84),seed=61,bed=.8,tab=.6,lead='santoor'),'dt':dict(roots=(50,52,55),bpm=(72,84,80),seed=67,bed=0,tab=.7,lead='flute'),'bb':dict(roots=(55,58,60),bpm=(78,90,86),seed=71,bed=0,tab=.85,lead='santoor'),'dk':dict(roots=(51,55,58),bpm=(74,88,84),seed=73,bed=.7,tab=.75,lead='bell'),'nk':dict(roots=(50,53,57),bpm=(72,86,82),seed=79,bed=.9,tab=.7,lead='flute'),'dh':dict(roots=(45,48,50),bpm=(62,72,70),seed=83,bed=1.1,tab=.45,lead='flute'),'bd':dict(roots=(52,55,59),bpm=(88,100,96),seed=89,bed=.2,tab=1.1,lead='pizz'),'lh':dict(roots=(55,57,60),bpm=(80,92,88),seed=97,bed=.4,tab=1.0,lead='shehnai'),'bk':dict(roots=(48,51,53),bpm=(70,82,78),seed=101,bed=.8,tab=.6,lead='santoor')}[V]
N=int(SR*DUR);rng=np.random.default_rng(CFG['seed'])
M=np.zeros((N,2));S=np.zeros((N,2))
def add(buf,s,t,g=1.,pan=0.):
    i=int(t*SR)
    if i>=N or i<0:return
    n=min(len(s),N-i);buf[i:i+n,0]+=s[:n]*g*(1-pan*.5);buf[i:i+n,1]+=s[:n]*g*(1+pan*.5)
def env(n,a,d):tt=np.arange(n)/SR;return np.clip(tt/max(a,1e-4),0,1)*np.exp(-tt/d)
def lp(x,a):
    from scipy.signal import lfilter
    return lfilter([a],[1,a-1],x)
def bp(x,lo,hi):
    from scipy.signal import butter,sosfilt
    return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
midi=lambda m:440*2**((m-69)/12)
# ---------------- music ----------------
def marimba(f,d=.6):
    n=int(d*SR);tt=np.arange(n)/SR
    return (np.sin(2*np.pi*f*tt)+.35*np.sin(2*np.pi*f*4*tt)*np.exp(-tt*30))*env(n,.002,.22)
def pizz(f,d=.4):
    n=int(d*SR);tt=np.arange(n)/SR;return sum(np.sin(2*np.pi*f*k*tt)/k**1.5 for k in range(1,6))*env(n,.003,.09)
def bass(f,d=.5):
    n=int(d*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*f*tt)*env(n,.01,.25)
def pad(fs,d):
    n=int(d*SR);tt=np.arange(n)/SR;s=sum(np.sin(2*np.pi*f*tt+np.sin(2*np.pi*.3*tt))*.5+np.sin(2*np.pi*f*1.003*tt)*.5 for f in fs)
    e=np.minimum(1,np.minimum(tt/.8,(d-tt)/.8));return lp(s,.06)*np.clip(e,0,1)
def shehnai(f,d=.42):
    n=int(d*SR);tt=np.arange(n)/SR;fv=f*(1+.012*np.sin(2*np.pi*5.5*tt)*np.clip(tt/.15,0,1));ph=2*np.pi*np.cumsum(fv)/SR
    s=sum((1/k)*np.sin(k*ph)*(1 if k%2 else .55) for k in range(1,8));e=np.clip(tt/.04,0,1)*np.clip((d-tt)/.12,0,1)
    return bp(s,350,3200)*e*.7
def flute(f,d=.5):
    n=int(d*SR);tt=np.arange(n)/SR;fv=f*(1+.008*np.sin(2*np.pi*5*tt));ph=2*np.pi*np.cumsum(fv)/SR
    s=np.sin(ph)+.25*np.sin(2*ph)+.08*np.sin(3*ph)+lp(rng.uniform(-1,1,n),.05)*.25;e=np.clip(tt/.06,0,1)*np.clip((d-tt)/.15,0,1);return s*e*.8
def logdrum(f,d=.45):
    n=int(d*SR);tt=np.arange(n)/SR;return (np.sin(2*np.pi*f*.5*tt)+.4*np.sin(2*np.pi*f*1.5*tt)*np.exp(-tt*20))*np.exp(-tt/.12)
def bellt(f,d=.9):
    n=int(d*SR);tt=np.arange(n)/SR;return (np.sin(2*np.pi*f*tt)+.4*np.sin(2*np.pi*f*2.76*tt)*np.exp(-tt*6)+.2*np.sin(2*np.pi*f*5.4*tt)*np.exp(-tt*12))*np.exp(-tt/.35)*.6
def harm(f,d=.45):
    n=int(d*SR);tt=np.arange(n)/SR;s=sum(np.sign(np.sin(2*np.pi*f*k*tt*(1+.002*j)))*(.5/k) for k in (1,2,3) for j in (0,1));e=np.clip(tt/.05,0,1)*np.clip((d-tt)/.12,0,1)
    return bp(s,250,2600)*e*.35
def santoor(f,d=.7):
    n=int(d*SR);tt=np.arange(n)/SR;s=sum(np.sin(2*np.pi*f*k*tt*(1+.0015*k))*np.exp(-tt*(4+k*3))/k for k in range(1,6))
    return (s+np.sin(2*np.pi*f*1.004*tt)*np.exp(-tt*4)*.5)*np.clip(tt/.002,0,1)*.7
LEADS={'harm':(harm,.08),'santoor':(santoor,.08),'shehnai':(shehnai,.075),'flute':(flute,.07),'pizz':(None,.09),'log':(logdrum,.10),'bell':(bellt,.06)}
def tabla_dha():
    n=int(.3*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*(80+70*np.exp(-tt*20))*tt)*np.exp(-tt/.1)
def tabla_na():
    n=int(.1*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*700*tt)*np.exp(-tt/.025)*.5+rng.uniform(-1,1,n)*np.exp(-tt/.008)*.12
secs=[(0,T['raaz'],'myst',CFG['bpm'][0]),(T['raaz'],T['outro'],'play',CFG['bpm'][1]),(T['outro'],DUR,'lift',CFG['bpm'][2])]
for a,b,mood,bpm in secs:
    beat=60/bpm;root={'myst':CFG['roots'][0],'play':CFG['roots'][1],'lift':CFG['roots'][2]}[mood]
    scale=[0,2,4,7,9,12,14,16] if mood!='myst' else [0,2,3,7,8,12,14,15]
    prog=[[0,4,7],[5,9,12],[-3,0,4],[7,11,14]] if mood!='myst' else [[0,3,7],[-4,0,3],[-2,2,5],[-5,-1,2]]
    bar=beat*4;k=0;t=a
    while t<b-.05:
        ch=prog[(k//1)%4];L=min(bar,b-t)
        add(M,pad([midi(root-12+i) for i in ch],L+.4)*.045,t)
        for j in range(4):
            tb=t+j*beat
            if tb>=b:break
            add(M,bass(midi(root-24+ch[0]),beat*.9)*.20,tb)
            if mood!='myst' or j%2==0:add(M,tabla_dha()*.13*CFG['tab'],tb)
            add(M,tabla_na()*.06*CFG['tab'],tb+beat/2,pan=.4)
        # melody
        mel=[0,2,4,2,5,4,2,1] if mood!='myst' else [4,3,1,0,1,3,2,0]
        for j,dg in enumerate(mel):
            tb=t+j*beat/2
            if tb>=b or (j+k)%4==3:continue
            f=midi(root+12+scale[(dg+(k%2))%len(scale)])
            ld=LEADS.get(CFG.get('lead'));fn=(ld[0] if ld and ld[0] else (pizz if CFG.get('lead')=='pizz' else marimba))
            add(M,(fn(f) if mood!='myst' else pizz(f,.5))*((ld[1] if ld else .09) if mood!='myst' else .08),tb,pan=(j%2-.5)*.5)
        t+=bar;k+=1
fade=np.ones(N);tt=np.arange(N)/SR;fade*=np.clip(tt/.4,0,1)*np.clip((DUR-tt)/1.2,0,1)
# dip music around section changes slightly (breath)
sea=lp(rng.uniform(-1,1,N),.012)*1.4;sea*= (0.6+0.4*np.sin(2*np.pi*tt/7.0))
M[:,0]+=sea*.05*CFG['bed'];M[:,1]+=np.roll(sea,400)*.05*CFG['bed']
M*=fade[:,None]
# ---------------- SFX ----------------
noise=lambda n:rng.uniform(-1,1,n)
def s_pop():
    n=int(.13*SR);tt=np.arange(n)/SR;f=bp(noise(n),900,3500)*np.exp(-tt/.025)
    th=np.sin(2*np.pi*(140+90*np.exp(-tt*40))*tt)*np.exp(-tt/.05)*.8;return (f*.7+th)*.9
def s_slap():
    n=int(.09*SR);tt=np.arange(n)/SR;return bp(noise(n),1200,5000)*np.exp(-tt/.012)*.9+np.sin(2*np.pi*220*tt)*np.exp(-tt/.02)*.4
def s_tick():
    n=int(.06*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*1500*tt)*np.exp(-tt/.012)*.35
def s_tape():
    n=int(.28*SR);tt=np.arange(n)/SR;return bp(noise(n),1500,6000)*np.exp(-tt/.06)*(1+.6*np.sin(2*np.pi*60*tt))*.6+np.sin(2*np.pi*120*tt)*np.exp(-tt/.04)*.5
def s_rip():
    n=int(.35*SR);tt=np.arange(n)/SR;g=(rng.uniform(0,1,n)>.6)*1.;return bp(noise(n)*g,1800,7000)*np.minimum(1,tt/.05)*np.exp(-tt/.15)*.7
def s_page():
    n=int(.55*SR);tt=np.arange(n)/SR;e=np.sin(np.pi*np.clip(tt/.5,0,1))**2;return bp(noise(n),400,4000)*e*.45
def s_whoosh():
    n=int(.5*SR);tt=np.arange(n)/SR;e=np.sin(np.pi*np.clip(tt/.48,0,1))**3;x=noise(n);return lp(x,.08)*e*1.6
def s_splash():
    n=int(.6*SR);tt=np.arange(n)/SR;s=bp(noise(n),300,2500)*np.exp(-tt/.15)*.7
    for k in range(5):s+=np.sin(2*np.pi*(600+k*230)*tt*(1+tt*2))*np.exp(-(tt-.05*k)**2/.0008)*.15
    return s
def s_scribble():
    n=int(.55*SR);tt=np.arange(n)/SR;return bp(noise(n),2000,6000)*(.5+.5*np.sin(2*np.pi*9*tt))*np.minimum(1,(.55-tt)/.1)*.3
def s_riser():
    n=int(1.2*SR);tt=np.arange(n)/SR;return bp(noise(n),300,5000)*(tt/1.2)**2*.45+np.sin(2*np.pi*(200+400*tt)*tt)*(tt/1.2)**2*.12
def s_rumble():
    n=int(2.8*SR);tt=np.arange(n)/SR;e=np.sin(np.pi*np.clip(tt/2.8,0,1));return lp(noise(n),.004)*e*9+np.sin(2*np.pi*42*tt)*e*.35
def s_stamp():
    n=int(.4*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*(90+60*np.exp(-tt*30))*tt)*np.exp(-tt/.12)+bp(noise(n),500,3000)*np.exp(-tt/.02)*.6
def s_fold():
    return np.concatenate([s_pop()*.6 for _ in range(1)])
def s_flip():
    n=int(.25*SR);tt=np.arange(n)/SR;return bp(noise(n),800,5000)*np.sin(np.pi*np.clip(tt/.25,0,1))**2*.5
def s_fire():
    n=int(2.6*SR);tt=np.arange(n)/SR;cr=(rng.uniform(0,1,n)>.9985)*rng.uniform(.3,1,n);s=lp(noise(n),.03)*.6+bp(cr,1000,6000)*3
    return s*np.minimum(1,np.minimum(tt/.3,(2.6-tt)/.5))*.6
def s_sparkle():
    n=int(1.*SR);tt=np.arange(n)/SR;s=np.zeros(n)
    for k in range(7):
        st=k*.09;f=midi(84+[0,4,7,12,16,19,24][k]);m=tt>=st;s[m]+=np.sin(2*np.pi*f*(tt[m]-st))*np.exp(-(tt[m]-st)/.18)*.18
    return s
def s_book():
    n=int(1.4*SR);tt=np.arange(n)/SR;cr=bp(noise(n),300,1200)*(.5+.5*np.sin(2*np.pi*14*tt))*np.exp(-tt/.4)*.4
    sw=pad([midi(60),midi(64),midi(67),midi(72)],1.4)*.25;return cr+sw
def s_bell():
    n=int(1.*SR);tt=np.arange(n)/SR;return (np.sin(2*np.pi*1046*tt)+.5*np.sin(2*np.pi*1568*tt))*np.exp(-tt/.25)*.25
def s_stone():
    n=int(.3*SR);tt=np.arange(n)/SR;k=np.sin(2*np.pi*(110+50*np.exp(-tt*35))*tt)*np.exp(-tt/.07)
    return k*.9+bp(noise(n),600,3000)*np.exp(-tt/.03)*.5+bp(noise(n),2500,7000)*np.exp(-tt/.012)*.25
def s_flap():
    n=int(.16*SR);tt=np.arange(n)/SR;e=np.sin(np.pi*np.clip(tt/.15,0,1))**2
    return bp(noise(n),700,4200)*e*.55+np.sin(2*np.pi*(180+60*np.exp(-tt*30))*tt)*np.exp(-tt/.04)*.35
def s_click():
    n=int(.08*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*2200*tt)*np.exp(-tt/.006)*.6+bp(noise(n),2000,6000)*np.exp(-tt/.004)*.4
def s_wave():
    n=int(1.8*SR);tt=np.arange(n)/SR;e=np.sin(np.pi*np.clip(tt/1.75,0,1))**1.5
    return lp(noise(n),.05)*e*2.2+bp(noise(n),300,1800)*e*.35
def s_rewind():
    n=int(1.4*SR);tt=np.arange(n)/SR;e=np.sin(np.pi*np.clip(tt/1.35,0,1))
    return (bp(noise(n),500,4000)*.5+np.sin(2*np.pi*(150+500*tt**2)*tt)*.18)*e
def s_shankh():
    n=int(2.0*SR);tt=np.arange(n)/SR;f=233*(1+.006*np.sin(2*np.pi*5*tt));e=np.clip(tt/.35,0,1)*np.clip((2.0-tt)/.6,0,1)
    s=sum((1/k**1.3)*np.sin(2*np.pi*f*k*tt) for k in range(1,7));return lp(s,.25)*e*.5
def s_boom():
    n=int(1.6*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*(42+50*np.exp(-tt*5))*tt)*np.exp(-tt/.55)*1.1+lp(noise(n),.02)*np.exp(-tt/.3)*1.5
def s_pull():
    n=int(1.3*SR);tt=np.arange(n)/SR;e=np.clip(tt/1.2,0,1)**2*np.clip((1.3-tt)/.1,0,1)
    return (np.sin(2*np.pi*(180+320*tt)*tt)*.3+bp(noise(n),400,2500)*.4)*e
def s_swell():
    n=int(2.2*SR);tt=np.arange(n)/SR;e=np.sin(np.pi*np.clip(tt/2.1,0,1))**2
    return pad([midi(57),midi(64),midi(69)],2.2)*e*.8
def s_trumpet():
    n=int(1.1*SR);tt=np.arange(n)/SR;f=420+260*np.sin(np.pi*np.clip(tt/1.0,0,1))+18*np.sin(2*np.pi*7*tt)
    ph=2*np.pi*np.cumsum(f)/SR;s=sum((1/k)*np.sign(np.sin(k*ph))*.3 for k in (1,2,3));e=np.clip(tt/.08,0,1)*np.clip((1.1-tt)/.35,0,1)
    return bp(s,300,3000)*e*.6+bp(noise(n),800,2500)*e*.08
def s_strain():
    n=int(1.6*SR);tt=np.arange(n)/SR;f=55+20*tt;cr=bp(noise(n),200,900)*(.5+.5*np.sin(2*np.pi*11*tt))*.5
    return (np.sin(2*np.pi*np.cumsum(f)/SR)*.4+cr)*np.clip(tt/.4,0,1)*np.clip((1.6-tt)/.3,0,1)
def s_clap():
    n=int(.22*SR);tt=np.arange(n)/SR;s=np.zeros(n)
    for k,d in enumerate((0,.006,.013)):
        m=tt>=d;s[m]+=bp(noise(m.sum()),900,5200)*np.exp(-(tt[m]-d)/.018)*(1-.2*k)
    return s*1.1+np.sin(2*np.pi*190*tt)*np.exp(-tt/.03)*.3
def s_bubble():
    n=int(.9*SR);tt=np.arange(n)/SR;s=np.zeros(n)
    for k in range(9):
        st=k*.085+rng.uniform(0,.04);f=320+rng.uniform(0,520);m=tt>=st;u=tt[m]-st;s[m]+=np.sin(2*np.pi*f*(1+u*14)*u)*np.exp(-u/.045)*.35
    return s+bp(noise(n),200,1200)*np.exp(-tt/.4)*.12
def s_fizz():
    n=int(1.6*SR);tt=np.arange(n)/SR;cr=(rng.uniform(0,1,n)>.992)*rng.uniform(.2,1,n);e=np.clip(tt/.08,0,1)*np.exp(-tt/.7)
    return (bp(noise(n),3000,9000)*.35+bp(cr,1500,7000)*2.2)*e
FX={'clap':(s_clap,.55),'bubble':(s_bubble,.5),'fizz':(s_fizz,.35),'trumpet':(s_trumpet,.4),'strain':(s_strain,.5),'wave':(s_wave,.5),'rewind':(s_rewind,.45),'shankh':(s_shankh,.5),'boom':(s_boom,.6),'pull':(s_pull,.45),'swell':(s_swell,.5),'click':(s_click,.45),'flap':(s_flap,.42),'stone':(s_stone,.5),'pop':(s_pop,.45),'slap':(s_slap,.38),'tick':(s_tick,.16),'tape':(s_tape,.4),'rip':(s_rip,.4),'page':(s_page,.5),'whoosh':(s_whoosh,.4),
 'splash':(s_splash,.5),'scribble':(s_scribble,.4),'riser':(s_riser,.4),'rumble':(s_rumble,.55),'stamp':(s_stamp,.55),'fold':(s_fold,.4),
 'flip':(s_flip,.45),'fire':(s_fire,.35),'sparkle':(s_sparkle,.45),'book':(s_book,.5),'bell':(s_bell,.25)}
for i,e in enumerate(E['ev']):
    fn,g=FX[e['type']];s=fn();gg=g*e['v']*(.85+.3*rng.uniform())
    add(S,s,e['t'],gg,pan=(rng.uniform()-.5)*.6)
def wr(fn,a):
    a=a/(np.abs(a).max()+1e-9)*.9 if np.abs(a).max()>1 else a
    w=wave.open(fn,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(a,-1,1)*32767).astype(np.int16).tobytes());w.close()
wr('music.wav',M);wr('sfx.wav',S);print('ok',DUR)
