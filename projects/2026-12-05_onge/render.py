import os,sys,base64,subprocess,pathlib,threading,http.server,functools
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).parent.resolve();FPS=30;PORT=int(os.environ.get('PORT','8801'))
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(root))
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',PORT),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
  b=p.chromium.launch(args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
  pg=b.new_page(viewport={"width":1080,"height":1920});pg.on("pageerror",lambda e:print("ERR",e));pg.on("console",lambda m:print("LOG",m.text) if m.type in("error","warning") and 'deprecated' not in m.text else None)
  pg.goto(f"http://127.0.0.1:{PORT}/scene.html"+os.environ.get("Q",""));pg.wait_for_function("window.ready!==undefined");pg.evaluate("window.ready")
  grab="async t=>{await render(t);return document.getElementById('c').toDataURL('image/jpeg',0.92)}"
  if sys.argv[1]=="stills":
    SD=root/os.environ.get('SD','stills');SD.mkdir(exist_ok=True)
    import time
    for t in map(float,sys.argv[2:]):
      t0=time.time();(SD/f"s_{t:05.2f}.jpg").write_bytes(base64.b64decode(pg.evaluate(grab,t).split(",")[1]));print(t,round(time.time()-t0,2),'s',flush=True)
  else:
    F0,F1=int(sys.argv[2]),int(sys.argv[3]);OUT=root/f"seg_{F0:05d}.mp4";tmp=root/f"seg_{F0:05d}.tmp.mp4"
    ff=subprocess.Popen(["ffmpeg","-y","-v","error","-f","image2pipe","-c:v","mjpeg","-framerate","30","-i","-","-c:v","libx264","-preset","veryfast","-crf","18","-pix_fmt","yuv420p","-r","30",str(tmp)],stdin=subprocess.PIPE)
    for i in range(F0,F1):
      ff.stdin.write(base64.b64decode(pg.evaluate(grab,i/FPS).split(",")[1]))
      if i%150==0:print(F0,i,'/',F1,flush=True)
    ff.stdin.close()
    if ff.wait()==0:tmp.rename(OUT)
  b.close()
srv.shutdown()
