import base64,threading,http.server,functools,pathlib
from playwright.sync_api import sync_playwright
root=pathlib.Path('.').resolve();h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(root));http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8861),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={"width":1080,"height":1920});pg.on("pageerror",lambda e:print("ERR",e));pg.goto("http://127.0.0.1:8861/thumb2.html");pg.evaluate("document.fonts.load('800 100px BL','अ')")
  for n in ['A','B','Cc']:
    open(f'th/new_{n}.jpg','wb').write(base64.b64decode(pg.evaluate(f"{n}()").split(',')[1]))
  b.close()
srv.shutdown()
