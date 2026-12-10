import sys,threading,http.server,functools,pathlib,json
from playwright.sync_api import sync_playwright
d=pathlib.Path('/home/claude/v')/sys.argv[1];port=int(sys.argv[2])
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(d));http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
  b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-angle=swiftshader","--enable-unsafe-swiftshader"])
  pg=b.new_page(viewport={"width":1080,"height":1920});pg.goto(f"http://127.0.0.1:{port}/scene.html");pg.wait_for_function("window.ready!==undefined");pg.evaluate("window.ready")
  T=pg.evaluate("window.T.end");bad=[];t=0
  while t<T:
    w=pg.evaluate("t=>{window.HANDW=[];render(t);return window.HANDW}",t)
    if w:bad.append((round(t,1),w[:2]))
    t+=0.25
  b.close()
srv.shutdown()
# compress into ranges
out=[];prev=None
for t,w in bad:
  if prev and t-prev[1]<=0.3: prev[1]=t
  else:
    prev=[t,t,w];out.append(prev)
print(sys.argv[1],'HAND-OUT ranges:',[(a,b,w) for a,b,w in out] or 'none')
