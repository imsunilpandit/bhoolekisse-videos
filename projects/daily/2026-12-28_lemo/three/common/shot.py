# usage: shot.py still <urlpath> out.jpg t1,t2,.. [cols scale] | shot.py video <proj> out.mp4 [q] [f0 f1]
import sys,base64,subprocess,threading,time,functools,http.server,socketserver
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.js':'text/javascript'}
class TS(socketserver.ThreadingMixIn,http.server.HTTPServer):daemon_threads=True
def serve():
    s=TS(('127.0.0.1',0),functools.partial(H,directory='/home/claude/n3'));threading.Thread(target=s.serve_forever,daemon=True).start();return s.server_address[1]
def page(pw,port,path,w=1080,h=1920):
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--disable-gpu-vsync','--force-color-profile=srgb']);p=b.new_page(viewport={'width':w,'height':h});p.on('pageerror',lambda e:print('PAGEERR',e,flush=True));p.on('console',lambda m:print('LOG',m.text,flush=True) if m.type in('error','log') else None);p.goto(f'http://127.0.0.1:{port}/{path}');p.wait_for_function('window.READY',timeout=60000);return b,p
if __name__=='__main__':
    port=serve()
    with sync_playwright() as pw:
        if sys.argv[1]=='sheet':
            b,p=page(pw,port,sys.argv[2],1920,1080);p.screenshot(path=sys.argv[3],type='jpeg',quality=88);b.close()
        elif sys.argv[1]=='still':
            import cv2,numpy as np
            b,p=page(pw,port,sys.argv[2]);ts=[float(x) for x in sys.argv[4].split(',')];cols=int(sys.argv[5]) if len(sys.argv)>5 else 5;sc=float(sys.argv[6]) if len(sys.argv)>6 else .4;I=[]
            for t in ts:
                a=time.time();d=p.evaluate("t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',.9)}",t);im=cv2.imdecode(np.frombuffer(base64.b64decode(d.split(',')[1]),np.uint8),1);el=time.time()-a
                im=cv2.resize(im,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA);cv2.putText(im,f'{t:.1f} {el*1000:.0f}ms',(6,18),0,.5,(0,0,255),1);I.append(im)
            while len(I)%cols:I.append(np.zeros_like(I[0]))
            cv2.imwrite(sys.argv[3],np.vstack([np.hstack(I[i:i+cols]) for i in range(0,len(I),cols)]),[1,88]);b.close()
        else:
            b,p=page(pw,port,sys.argv[2]);dur=p.evaluate('DUR');N=round(dur*30);f0=int(sys.argv[4]) if len(sys.argv)>4 else 0;f1=int(sys.argv[5]) if len(sys.argv)>5 else N
            ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','16','-pix_fmt','yuv420p',sys.argv[3]],stdin=subprocess.PIPE);a=time.time()
            for f in range(f0,min(f1,N)):
                d=p.evaluate("t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',.94)}",f/30);ff.stdin.write(base64.b64decode(d.split(',')[1]))
                if f%150==0:print(f,round(time.time()-a),'s',flush=True)
            ff.stdin.close();ff.wait();b.close();print('done')
