# keep chosen lines, join with short gaps -> voice.wav + tl.js
import json,sys,os,subprocess,numpy as np,soundfile as sf
sys.path.insert(0,'/home/claude/w')
K={'kailash':('01_kailash',[0,1,2,3,5,8,9,11,12,13]),'tirupati':('04_tirupati-baal',[0,1,2,3,5,8,9,10,12,13]),'kamrunag':('11_kamrunag',[0,1,2,3,5,8,9,10,12,13])}
for n,(s,keep) in K.items():
    d='/home/claude/w/n/'+s
    if not os.path.exists(d+'/voice_tight_pre.wav'):subprocess.run(['python3','/home/claude/w/levellines.py',d],check=True,stdout=subprocess.DEVNULL)
    c=json.load(open(d+'/cues.json'));ph=c['phrases'];le=c['line_end_idx'];st=[0]+[i+1 for i in le[:-1]];v,sr=sf.read(d+'/voice_tight.wav')
    out=[];t=0;P=[];Ls=[]
    for j,k in enumerate(keep):
        a,b=ph[st[k]][1],ph[le[k]][2];lo=a-min(.06,(a-ph[st[k]-1][2])/2 if k else 0);hi=b+min(.10,(ph[le[k]+1][1]-b)/2);x=v[max(0,int(lo*sr)):int(hi*sr)].copy()
        f=int(.012*sr);x[:f]*=np.linspace(0,1,f)[:,None];x[-f:]*=np.linspace(1,0,f)[:,None]
        off=t-max(0,lo);Ls.append([round(a+off,3),round(b+off,3)])
        for i in range(st[k],le[k]+1):P.append([ph[i][0],round(ph[i][1]+off,3),round(ph[i][2]+off,3),j])
        g=np.zeros((int(.24*sr),2));out+=[x,g];t+=len(x)/sr+len(g)/sr
    out.append(np.zeros((int(.35*sr),2)));y=np.vstack(out);D=round(len(y)/sr*30)/30
    sf.write(f'/home/claude/n3/{n}/voice.wav',y,sr)
    e=np.sqrt(np.convolve(y[:,0]**2,np.ones(1470)/1470,'same'))[::1470];e=(e/np.percentile(e,97)).clip(0,1)
    open(f'/home/claude/n3/{n}/tl.js','w').write('export const DUR=%s;export const P=%s;export const L=%s;export const ENV=%s;'%(D,json.dumps(P,ensure_ascii=False),json.dumps(Ls),json.dumps([round(float(q),2) for q in e])))
    print(n,D);[print('  ',j,Ls[j],' | '.join(f'{p[0]}@{p[1]}' for p in P if p[3]==j)) for j in range(len(keep))]
