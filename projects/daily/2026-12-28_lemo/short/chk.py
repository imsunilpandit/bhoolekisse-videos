import cv2,numpy as np,json,sys
for n in sys.argv[1:]:
    j=json.load(open(n+'/out.json'));cap=cv2.VideoCapture(n+'/YT.mp4');rows=[]
    def g(f,cap=cap,w=216):
        cap.set(1,f);x=cap.read()[1];x=cv2.resize(x,(w,w*16//9));cv2.putText(x,'%.2f'%(f/30),(4,18),0,.5,(0,0,255),2);return x
    for J in j['joins']:rows.append(np.hstack([g(J+d) for d in (-6,-2,0,1,2,3,5,8,12,20)]))
    c=round(j['c']*30);rows.append(np.hstack([g(c+d) for d in (0,8,12,18,40,57,61,63,65,68)]))
    N=j['frames'];rows.append(np.hstack([g(f) for f in (N-30,N-15,N-10,N-5,N-1,0,3,8,15,30)]))
    cv2.imwrite('chk_%s.jpg'%n[:2],np.vstack(rows))
    a=[]
    for v in('YT','IG'):
        cp=cv2.VideoCapture(f'{n}/{v}.mp4');cp.set(1,c+30);a.append(cp.read()[1][170:520])
    cv2.imwrite('lab_%s.jpg'%n[:2],np.hstack(a))
