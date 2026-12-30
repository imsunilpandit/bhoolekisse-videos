import re
s=open('/home/claude/n3/common/voice.py').read()
A=[0,1,2,3,5,8,9,10,11,12,13];d=lambda *x:[i for i in A if i not in x]
K={'jakhu':('05_jakhu-hanuman',A),'ekamb':('06_ekambareswarar',A),'omkar':('07_omkareshwar',d(2)),'tungnath':('08_tungnath',A),'kotil':('09_kotilingeshwara',A),'uchchi':('10_uchchi-pillayar',d(2)),'plane':('12_plane-bijli',d(11)),'metro':('13_kolkata-metro',d(8)),'statue':('14_statue-unity',d(12)),'atal':('15_atal-tunnel',d(10)),'mumbai':('16_mumbai-2005',d(11)),'rajgir':('17_rajgir-glass',d(11)),'frog':('18_purple-frog',d(12)),'gharial':('19_gharial',d(12)),'cat':('20_fishing-cat',d(9))}
import os
for k in K:os.makedirs('/home/claude/n3/'+k,exist_ok=True)
s=re.sub(r"\nK=\{.*?\)\}\n","\nK=K_\n",s,flags=re.S)
exec(compile(s,'v','exec'),{'K_':K,'__name__':'x'})
