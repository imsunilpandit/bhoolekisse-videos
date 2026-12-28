DROP={'01_padmanabha':[3,5],'02_manikaran':[4,6],'03_gue_mummy':[4,6,10],'04_rameswaram':[1,6,9,10],'05_tehri_dam':[2,4,6,9],'06_gidh':[3,4,6],'07_dwarka_jhanda':[4,6,10],'08_ranakpur':[2,6,7],'09_nilgiri_rack':[2,4,6,10],'10_saanp_katna':[3,6,10]}
import json
def cuts(n):
    L=json.load(open(f'/home/claude/w/{n}/lines.json'));D=sorted(DROP[n]);g=[]
    for k in D:
        if g and g[-1][1]==k-1:g[-1][1]=k
        else:g.append([k,k])
    return L,[(L[a-1][1]+.003,L[b+1][0]+.003) for a,b in g]
