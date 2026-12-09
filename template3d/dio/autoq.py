import sys,re,subprocess,statistics
d=sys.argv[1];q=open(f'/home/claude/v/{d}/qa.txt').read();m=re.search(r'line LUFS \[([^\]]+)\]',q)
v=[float(a) for a in m.group(1).split(',')];med=statistics.median(v)
g=[f'{i}:{round(med-x,1)}' for i,x in enumerate(v) if abs(x-med)>0.9]
print(d,'boost',g)
if g:subprocess.run(['python3','/home/claude/v/linegain.py',f'/home/claude/v/{d}',','.join(g)])
