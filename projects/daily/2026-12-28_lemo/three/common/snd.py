# snd.py <film> : quiet music + effects from <film>/snd.json, voice >= 18 dB above
import json,sys
s=open('/home/claude/n3/common/audio.py').read()
a=s.index("def sc(*a)");b=s.index("for t in tr:add(fx,whoosh")
gen='''
J=json.load(open(f'{n}/snd.json'));X=J['music'];tr=J['cuts'];pops=J.get('pops',[])
B=60/X['bpm'];nb=max(4,round(DUR/B/4)*4);B=DUR/nb;R0=X.get('root',50);ch=X['chords'];rng2=np.random.default_rng(X.get('seed',1))
def mallet(f,d=1.1):t=T(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*14))*np.exp(-t*5.5)*np.minimum(1,t/.004)
def bow(f,d):t=T(d);vib=1+.005*np.sin(2*np.pi*5.4*t)*np.minimum(1,t/.5);ph=2*np.pi*np.cumsum(f*vib)/SR;return lp(sum(np.sin(ph*h)/h for h in range(1,9)),1900)*env(d,.16,.25)*.55
def key(f,d=1.6):t=T(d);return sum(np.sin(2*np.pi*f*h*(1+.0004*h*h)*t)*np.exp(-t*(2.2+h*1.1))/h**1.3 for h in range(1,7))*np.minimum(1,t/.003)
def low(f,d):t=T(d);return lp(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t),500)*env(d,.03,.2)
INS={'pluck':lambda f,d:pluck(f,max(1.0,d),X.get('br',.5)),'flute':flute,'mallet':lambda f,d:mallet(f),'bell':lambda f,d:bell(f,2.2),'bow':bow,'key':lambda f,d:key(f,max(1.,d))}
for i in range(0,nb,4):
    c=ch[i//4%len(ch)]
    for q in c[:3]:add(mus,pad(M(R0+q),B*4.4),i*B,X.get('pad',.24))
    if X.get('bass'):add(mus,low(M(R0+c[0]-12),B*1.8),i*B,X['bass']);add(mus,low(M(R0+c[0]-12),B*1.2),(i+2.5)*B,X['bass']*.7)
st=X.get('step',2);pt=X['pat'];ins=INS[X['lead']]
for i in range(nb*st):
    p=pt[i%len(pt)]
    if p is None:continue
    c=ch[int(i/st)//4%len(ch)];q=c[p%len(c)]+12*(p//len(c));k=1
    while k<4 and pt[(i+k)%len(pt)] is None:k+=1
    add(mus,ins(M(R0+12+q),B/st*k*1.04),i*B/st+rng2.uniform(-.008,.008),X.get('lg',.2)*rng2.uniform(.8,1.05),.35*(-1)**i)
for i in range(nb*2):
    d=X.get('drum','x...').replace(' ','');h=d[i%len(d)]
    if h=='x':add(mus,drum(X.get('df',76),.45),i*B/2,.26)
    elif h=='o':add(mus,drum(X.get('df',76)*1.9,.25),i*B/2,.12,.2)
    elif h=='s':add(mus,hp(nz(.09),3500)*np.exp(-T(.09)*55),i*B/2,.05,-.2)
w=nz(DUR+1.1);A0=np.arange(len(w))/SR;am=J.get('amb');sl=lambda k:.6+.4*np.sin(2*np.pi*A0*k/DUR)
if am=='wind':bedloop(bp(w,180,700)*sl(5),.035)
elif am=='water':bedloop(lp(bp(w,220,900),900)*sl(8),.03)
elif am=='rain':bedloop(bp(w,900,4200),.022);bedloop(lp(nz(DUR+1.1),300),.02)
elif am=='night':
    cr=np.zeros(len(w));[cr.__setitem__(slice(int(x*SR),int(x*SR)+int(.16*SR)),np.sin(2*np.pi*3400*T(.16))*(np.sin(2*np.pi*34*T(.16))>0)*np.hanning(int(.16*SR))) for x in np.arange(.2,DUR,.93)];bedloop(cr*.5+bp(w,200,600)*.6,.012)
elif am=='hum':bedloop(lp(bp(w,60,260),260)*sl(4),.05)
elif am=='room':bedloop(bp(w,300,1100),.006)
def thunder():t=T(2.2);return lp(nz(2.2),240)*np.exp(-t*2.1)*np.minimum(1,t/.02)*2.2+lp(nz(2.2),1600)*np.exp(-t*16)*.5
def croak():t=T(.5);return sum(np.sin(2*np.pi*q*t) for q in(420,640))*(.5+.5*np.sign(np.sin(2*np.pi*22*t)))*np.sin(np.pi*t/.5)*.3
def buzz():t=T(.7);return lp(np.sign(np.sin(2*np.pi*70*t)),700)*np.sin(np.pi*t/.7)*.4
def roar():t=T(.9);return lp(nz(.9),500)*np.sin(np.pi*t/.9)**2*.9
def train():t=T(1.8);return (bp(nz(1.8),90,700)+.3*np.sin(2*np.pi*110*t))*np.sin(np.pi*t/1.8)**1.5*.8
def rock():o=np.zeros(int(1.1*SR));[o.__setitem__(slice(j,j+int(.2*SR)),o[j:j+int(.2*SR)]+lp(nz(.2),rng.uniform(300,1200))*np.exp(-T(.2)*rng.uniform(14,34))*rng.uniform(.3,1)) for j in (rng.uniform(0,.85,14)*SR).astype(int)];return o
FX={'thud':thud,'whoosh':whoosh,'chime':chime,'jing':jing,'splash':splash,'drip':drip,'bell':lambda:bell(M(R0+19),3),'paper':paper,'thunder':thunder,'croak':croak,'buzz':buzz,'roar':roar,'train':train,'rock':rock,'pop':lambda:drip(520)*.8,'tick':lambda:hp(nz(.05),2500)*np.exp(-T(.05)*90),'snip':snip,'stamp':lambda:np.r_[thud()[:int(.2*SR)],paper(.2)*.5],'riser':lambda:bp(nz(1.2),300,1600)*(T(1.2)/1.2)**2*.6,'spark':lambda:hp(nz(.3),2600)*np.exp(-T(.3)*12)*.5}
for e in J.get('fx',[]):add(fx,FX[e[1]](),e[0],e[2] if len(e)>2 else .5,e[3] if len(e)>3 else 0)
for a_,b_,g_ in J.get('steps',[]):steps(a_,b_,g_,.35)
'''
s=s[:a]+gen+s[b:]
s=s.replace("rng=np.random.default_rng({'kailash':3,'tirupati':5,'kamrunag':8}[n])","rng=np.random.default_rng(sum(map(ord,n)))")
exec(compile(s,'snd','exec'),{'__name__':'__main__'})
