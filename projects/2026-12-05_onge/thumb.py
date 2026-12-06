import base64,threading,http.server,functools,pathlib
from playwright.sync_api import sync_playwright
root=pathlib.Path('.').resolve();h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(root));http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8860),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={"width":1080,"height":1920});pg.goto("http://127.0.0.1:8860/thumb.html")
  for n,src in [('A','fr/wave/0045.jpg'),('B','fr/hook/0150.jpg')]:
    open(f'thumb_{n}.jpg','wb').write(base64.b64decode(pg.evaluate("([s,v])=>make(s,v)",[src,n]).split(',')[1]))
  b.close()
srv.shutdown()
