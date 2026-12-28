import cv2,numpy as np,subprocess,sys,json,soundfile as sf
from PIL import Image,ImageDraw,ImageFont
from plan import *
R='/home/claude/bhoolekisse-videos/videos/2026-12-28_%s_LEMO.mp4'
# text rect inside label (x0,y0,x1,y1), font, angle
P={'01':((175,262,910,378),'tiro',0),'02':((160,212,920,306),'rozha',1.4),'03':((225,275,925,352),'rozha',0),'04':((130,262,955,344),'baloo',0),'05':((160,315,925,435),'tiro',0),'06':((135,252,950,338),'noto',0),'07':((122,250,955,332),'baloo',0),'08':((130,260,950,350),'rozha',0),'09':((135,340,950,465),'noto',0),'10':((165,388,920,484),'noto',2.2)}
TX=['ऐसी कहानी रोज़','रोज़ नया किस्सा','ऐसे और किस्से']
# per video: out clamp after voice end, settle after voice start, dissolve frames
O={'05':-.10,'08':.02,'04':.13};S={'01':.08,'02':.72,'03':.2,'04':.24,'05':.05,'06':.5,'07':.2,'08':.27,'09':.1,'10':.3};DF={'02':14,'06':9}
import os
TT=os.environ.get('TT')
def readvid(p):
    pr=subprocess.Popen(['ffmpeg','-v','error','-i',p,'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE,bufsize=10**8)
    while True:
        b=pr.stdout.read(1080*1920*3)
        if len(b)<1080*1920*3:break
        yield np.frombuffer(b,np.uint8).reshape(1920,1080,3)
def deltas(n,fr,cta,idx):
    (x0,y0,x1,y1),fn,ang=P[n[:2]]
    old=fr.astype(np.float32);w,h=x1-x0,y1-y0;cx,cy=(x0+x1)/2,(y0+y1)/2
    M=cv2.getRotationMatrix2D((cx,cy),-ang,1);Mi=cv2.getRotationMatrix2D((cx,cy),ang,1)
    flat=cv2.warpAffine(fr,M,(1080,1920),flags=cv2.INTER_CUBIC)
    roi=flat[y0:y1,x0:x1];med=np.median(roi.reshape(-1,3),0)
    d=np.abs(roi.astype(int)-med).sum(2);mask=(d>45).astype(np.uint8)
    tcol=np.median(roi[d>np.percentile(d[d>45],55)].reshape(-1,3),0)
    mask=cv2.dilate(mask,np.ones((9,9),np.uint8))
    blank=cv2.inpaint(roi,mask*255,5,cv2.INPAINT_TELEA)
    a,b=TX[idx%3],cta+' करें'
    for fs in range(66,30,-1):
        F=ImageFont.truetype(f'/home/claude/w/{fn}.ttf',fs);la,lb=F.getlength(a),F.getlength(b);dash=fs*.75;gap=fs*.32
        if la+lb+dash+2*gap<w-36:break
    im=Image.new('L',(w,h),0);dr=ImageDraw.Draw(im);X=(w-(la+lb+dash+2*gap))/2
    bb=dr.textbbox((0,0),a+b,font=F);yb=(h-(bb[1]+bb[3]))/2
    dr.text((X,yb),a,255,font=F);dr.text((X+la+dash+2*gap,yb),b,255,font=F)
    ym=h/2+fs*.02;dr.rectangle([X+la+gap,ym-fs*.035,X+la+gap+dash,ym+fs*.035],fill=255)
    al=np.asarray(im,np.float32)[...,None]/255
    new=blank*(1-al)+tcol*al
    def up(p):
        c=np.zeros((1920,1080,3),np.float32);c[y0:y1,x0:x1]=p
        return cv2.warpAffine(c,Mi,(1080,1920)) if ang else c
    T=up(roi.astype(np.float32)-blank);N=up(new-blank.astype(np.float32))
    return T,N,(cx,cy),fs
def warp(D,c,s,dy):
    if s==1 and dy==0:return D
    return cv2.warpAffine(D,np.float32([[s,0,c[0]*(1-s)],[0,s,c[1]*(1-s)+dy]]),(1080,1920))
def main(n,outs):
    k=n[:2];L,C=cuts(n);src=R%n;fps=30
    segs=[];st=0
    for o,i in C:
        a=round((o+.17)*fps);b=round((i-.15)*fps);segs.append([st,a,o,i]);st=b
    m,sr=sf.read(f'{n}/mix.wav');total=int(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',src]))
    segs.append([st,total,None,None])
    # audio
    spf=sr/fps;X=int(.07*sr);out=None
    for j,(a,b,_,_) in enumerate(segs):
        s0=int(a*spf)-(X if j else 0);s1=int(b*spf)+(X if j<len(segs)-1 else 0);x=m[s0:min(s1,len(m))].copy()
        if out is None:out=x
        else:
            t=np.linspace(0,np.pi/2,2*X)[:,None];out=np.vstack([out[:-2*X],out[-2*X:]*np.cos(t)+x[:2*X]*np.sin(t),x[2*X:]])
    # output frame -> (srcA, srcB, w)
    plan=[];joins=[]
    D=DF.get(k,6);prev=None
    for j,(a,b,o,i) in enumerate(segs):
        clamp=int((o+O.get(k,.1))*fps) if o else 10**9
        settle=int(np.ceil((prev+S[k])*fps)) if prev else 0
        for f in range(a,b):
            e=f-a
            B=max(f,settle)
            if prev and e<D-1:plan.append([lastclamp,B,(e+2)/(D+1)])
            else:plan.append([min(B,clamp),None,0])
        joins.append(len(plan));lastclamp=clamp;prev=i
        if o: pass
    need=sorted({x for p in plan for x in p[:2] if x is not None})
    c0=L[-2][0]+.003;cf=c0*fps;pre=round(cf+.55*fps)
    # label frames
    g=readvid(src);buf={};first={}
    last={}
    for q,p in enumerate(plan):
        for x in p[:2]:
            if x is not None:last[x]=q
    ref=None
    cap=cv2.VideoCapture(src);
    for fidx,fr in enumerate(readvid(src)):
        if fidx==pre:ref=fr.copy();break
    dl={ct:deltas(n,ref,ct,int(k)) for ct in ('सब्सक्राइब','फ़ॉलो')}
    T,_,c,_=dl['सब्सक्राइब'];(x0,y0,x1,y1)=P[k][0];ry0,ry1=max(0,y0-60),y1+60;Ts=T[ry0:ry1].mean(2)
    enc={}
    for ct,path in zip(('सब्सक्राइब','फ़ॉलो'),outs):
        enc[ct]=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-preset','medium','-crf','19','-maxrate','7M','-bufsize','14M','-pix_fmt','yuv420p','-colorspace','bt470bg','-color_range','tv',path+'.v.mp4'],stdin=subprocess.PIPE)
    log=[];pos=-1;ts0=cf+.35*fps
    hp=lambda z:z-cv2.blur(z,(61,61))
    def label(fr,f,ct):
        T,N,c,_=dl[ct];r=min(1,max(0,(f-ts0)/4))
        if r<=0 or f>cf+2.7*fps:return fr
        key=f
        if key not in fit:
            z=hp(fr[ry0:ry1].astype(np.float32).mean(2));best=(0,1,0,0)
            opts=[(1,0)] if f<cf+1.6*fps else [(1,d) for d in (0,)]+[(s/100,0) for s in range(20,100,4)]+[(1,d) for d in range(-60,0,6)]
            for s,dy in opts:
                t=hp(warp(T,c,s,dy)[ry0:ry1].mean(2));tt=(t*t).sum()+1e-6;a=(z*t).sum()/tt;cr=(z*t).sum()/np.sqrt(tt*(z*z).sum()+1e-6)
                if cr>best[0]+.02:best=(cr,s,dy,min(1,max(0,a)))
            if best[0]<.35:best=(best[0],1,0,0)
            if best[0]>.8 and best[3]>.93 and best[1]==1:best=(best[0],1,best[2],1)
            if f>cf+1.6*fps:
                hs=lambda q:q-cv2.blur(q,(25,25))
                best=(0,1,0,0);H,W=Ts.shape;cy0=c[1]-ry0;g0=fr[ry0:ry1].astype(np.float32).mean(2)
                op=[(s/100,0) for s in range(100,18,-1)] if k in('05','07') else [(1,d) for d in range(-56,57)]
                for s,dy in op:
                    ya=int(max(0,cy0+dy-(y1-y0)/2*s+4));yb=int(min(H,cy0+dy+(y1-y0)/2*s-4));xa=int(c[0]-(x1-x0)/2*s+6);xb=int(c[0]+(x1-x0)/2*s-6)
                    if yb-ya<8:continue
                    t=hs(cv2.warpAffine(Ts,np.float32([[s,0,c[0]*(1-s)],[0,s,cy0*(1-s)+dy]]),(W,H)))[ya:yb,xa:xb];zz=hs(g0)[ya:yb,xa:xb]
                    tt=(t*t).sum()+1e-6;cr=(zz*t).sum()/np.sqrt(tt*(zz*zz).sum()+1e-6)
                    if cr>best[0]+(.02 if best[1]==1 and best[2]==0 else 0):best=(cr,s,dy,min(1,max(0,(zz*t).sum()/tt)))
                pv=fit.get('pv',1);aa=best[3]
                if best[0]<.15 or aa<.03 or pv==0:aa=0
                elif aa>.93:aa=1
                fit['pv']=aa;best=(best[0],best[1],best[2],aa)
            fit[key]=best;log.append((round((f-cf)/fps,2),)+tuple(round(float(v),2) for v in best))
        cr,s,dy,a=fit[key]
        if a<=0:return fr
        Dl=warp(N,c,s,dy)-warp(T,c,s,dy)
        o=fr.copy();z=slice(ry0,ry1);o[z]=np.clip(o[z].astype(np.float32)+r*a*Dl[z],0,255).astype(np.uint8);return o
    fit={}
    for q,(A,B,w) in enumerate(plan):
        mx=max(A,B or 0)
        while pos<mx:
            fr=next(g);pos+=1
            if pos in last:buf[pos]=fr
        fr=buf[A] if B is None else cv2.addWeighted(buf[A],1-w,buf[B],w,0)
        if not TT or cf+1.5*fps<A<cf+2.6*fps:
         for ct in enc:enc[ct].stdin.write((label(fr,A,ct) if B is None else fr).tobytes())
        for z in [z for z in buf if last[z]<=q]:del buf[z]
    sf.write(f'{n}/cut.wav',out,sr)
    for ct,path in zip(('सब्सक्राइब','फ़ॉलो'),outs):
        enc[ct].stdin.close();enc[ct].wait()
        subprocess.run(['ffmpeg','-y','-v','error','-i',path+'.v.mp4','-i',f'{n}/cut.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',path],check=True)
        subprocess.run(['rm',path+'.v.mp4'])
    json.dump({'joins':joins[:-1],'c':(len(plan)-(total-cf))/fps,'frames':len(plan)},open(f'{n}/out.json','w'))
    print(n,'dur',round(len(plan)/30,2),'audio',round(len(out)/sr,2),'joins',[round(j/30,2) for j in joins[:-1]],'fontsize',dl['सब्सक्राइब'][3],'tail',[l for l in log if l[0]>1.9 or l[4]<1][:30],flush=True)
if __name__=='__main__':
    for n in sys.argv[1:]:
        main(n,[f'/home/claude/w/{n}/YT.mp4',f'/home/claude/w/{n}/IG.mp4'])
