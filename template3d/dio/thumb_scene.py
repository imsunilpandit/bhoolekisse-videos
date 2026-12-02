import sys,base64,threading,http.server,functools,os
from playwright.sync_api import sync_playwright
J=[('s1_salasar',2.6,'दाढ़ी-मूँछ वाले','हनुमान जी!','salasar'),('s2_red-rain',1.6,'आसमान से','लाल बारिश!','red-rain'),('s3_pamban',4.9,'समंदर में','उठता पुल!','pamban'),('s4_olive-ridley',2.0,'6.82 लाख कछुए','एक ही तट!','olive-ridley'),('s5_datta',2.2,'त्रिदेव बने','बच्चे!','datta')]
for d,t,l1,l2,n in J:
  root=f'/home/claude/v/{d}';h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root);http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
  srv=http.server.ThreadingHTTPServer(('127.0.0.1',8790),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1080,"height":1920});pg.goto("http://127.0.0.1:8790/scene.html");pg.wait_for_function("window.ready!==undefined");pg.evaluate("window.ready")
    js="""([t,l1,l2])=>{CAP.length=0;render(t);x.save();const g=x.createLinearGradient(0,380,0,1000);g.addColorStop(0,'rgba(20,10,30,0)');g.addColorStop(.35,'rgba(20,10,30,.55)');g.addColorStop(1,'rgba(20,10,30,0)');x.fillStyle=g;x.fillRect(0,380,W,620);
    [[l1,'#ffffff',600],[l2,'#FFD43B',780]].forEach(([s,c,y])=>{let sz=150;x.font=F(800,sz);while(x.measureText(s).width>960){sz-=6;x.font=F(800,sz)}x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.fillStyle='#111';x.fillText(s,548,y+10);x.strokeStyle='#111';x.lineWidth=sz*.16;x.strokeText(s,540,y);x.fillStyle=c;x.fillText(s,540,y)});x.restore();
    return c.toDataURL('image/jpeg',0.88)}"""
    open(f'/home/claude/v/thumbs/2026-12-02_{n}.jpg','wb').write(base64.b64decode(pg.evaluate(js,[t,l1,l2]).split(',')[1]));b.close()
  srv.shutdown();srv.server_close()
print('ok')
