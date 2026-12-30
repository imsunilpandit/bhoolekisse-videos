import sys,base64,cv2,numpy as np
sys.path.insert(0,'common');from shot import serve,page
from playwright.sync_api import sync_playwright
port=serve();R=[]
with sync_playwright() as pw:
    for n in sys.argv[2:]:
        b,p=page(pw,port,n+'/clean.html');D=p.evaluate('DUR');row=[]
        for k in range(16):
            t=1+k*(D-2)/16;d=p.evaluate("t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',.9)}",t)
            im=cv2.resize(cv2.imdecode(np.frombuffer(base64.b64decode(d.split(',')[1]),np.uint8),1),(160,284),interpolation=cv2.INTER_AREA);cv2.putText(im,f'{t:.1f}',(4,14),0,.45,(0,0,255),1);row.append(im)
        R.append(np.hstack(row));b.close()
cv2.imwrite(sys.argv[1],np.vstack(R))
