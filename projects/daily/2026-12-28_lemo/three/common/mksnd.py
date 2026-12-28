import json,sys,re
# scene cut times from tl.js + page order
def tl(n):
    s=open(f'/home/claude/n3/{n}/tl.js').read();return json.loads(re.search(r'P=(\[.*?\]);export',s)[1]),json.loads(re.search(r'L=(\[.*?\]);export',s)[1])
def mk(n,music,fx,amb='room',steps=[],pops=[]):
    P,L=tl(n);w=lambda s:next(p[1] for p in P if s in p[0])
    e=[[round(w(a)+d,2) if isinstance(a,str) else a,*r] for (a,d,*r) in fx]
    json.dump({'music':music,'cuts':[round(l[0]-.2,2) for l in L[1:]],'fx':e,'amb':amb,'steps':steps,'pops':[[round(w(a),2),.5] if isinstance(a,str) else a for a in pops]},open(f'/home/claude/n3/{n}/snd.json','w'))
