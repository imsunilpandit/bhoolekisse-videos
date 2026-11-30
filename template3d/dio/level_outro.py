import json,sys,numpy as np,soundfile as sf,os,shutil
D,db=sys.argv[1],float(sys.argv[2]);os.chdir(D)
if not os.path.exists('voice_tight_pre.wav'):shutil.copy('voice_tight.wav','voice_tight_pre.wav')
c=json.load(open('cues.json'))['phrases'];ik=next(i for i,p in enumerate(c) if p[0].startswith('क्या आपको'))
a,sr=sf.read('voice_tight_pre.wav');g=np.ones(len(a));s=int((c[ik][1]-.12)*sr);k=10**(db/20);r=int(.05*sr);g[s:]=k;g[s-r:s]=np.linspace(1,k,r)
sf.write('voice_tight.wav',a*(g[:,None] if a.ndim==2 else g),sr)
