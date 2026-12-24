import sys,base64,subprocess,json,time,threading,http.server,socketserver,functools,os
from playwright.sync_api import sync_playwright
os.chdir('/home/claude/hawa')
caps=open('caps.json').read()
open('scene_built.html','w').write(open('scene.html').read().replace('__CAPS__',caps))
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
H=functools.partial(Q,directory='/home/claude')
socketserver.ThreadingTCPServer.allow_reuse_address=True
srv=socketserver.ThreadingTCPServer(('127.0.0.1',0),H);PORT=srv.server_address[1]
threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=["--allow-file-access-from-files","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]
mode=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=ARGS)
    pg=b.new_page(viewport={"width":720,"height":1280})
    pg.on("console",lambda m:print("console:",m.text) if m.type in("error","log") else None)
    pg.on("pageerror",lambda e:print("PAGE ERROR:",e))
    pg.goto(f"http://127.0.0.1:{PORT}/hawa/scene_built.html");pg.wait_for_function("window.ready===true",timeout=120000)
    g="t=>window.render(t)"
    if mode=="stills":
        for t in [float(v) for v in sys.argv[2:]]:
            t0=time.time();open(f"still_{t:05.1f}.jpg","wb").write(base64.b64decode(pg.evaluate(g,t).split(",")[1]));print(t,round(time.time()-t0,1),"s")
    else:
        a,bb=int(sys.argv[2]),int(sys.argv[3]);os.makedirs("frames",exist_ok=True)
        for i in range(a,bb):
            open(f"frames/f{i:05d}.jpg","wb").write(base64.b64decode(pg.evaluate(g,i/24).split(",")[1]))
            if i%50==0:print(i,flush=True)
    b.close()
