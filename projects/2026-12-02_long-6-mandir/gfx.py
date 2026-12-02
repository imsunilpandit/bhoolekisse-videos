from playwright.sync_api import sync_playwright
import os,http.server,threading,functools
D=[('banke','बाँके बिहारी','वृंदावन, उत्तर प्रदेश','भगवान के सामने पर्दा क्यों?'),
   ('sarangpur','कष्टभंजन हनुमान','सारंगपुर, गुजरात','शनिदेव स्त्री रूप में क्यों?'),
   ('salasar','सालासर बालाजी','चूरू, राजस्थान','हनुमान जी के दाढ़ी-मूँछ क्यों?'),
   ('karni','करणी माता','देशनोक, राजस्थान','चूहे इतने पवित्र क्यों?'),
   ('shani','शनि शिंगणापुर','महाराष्ट्र','घरों में दरवाज़े क्यों नहीं?'),
   ('datta','दत्तात्रेय जन्म','माता अनसूया की कथा','त्रिदेव बच्चे क्यों बने?')]
CSS="""@font-face{font-family:B;font-weight:800;src:url(fonts/baloo-2/files/baloo-2-devanagari-800-normal.woff2)}
@font-face{font-family:B;font-weight:800;src:url(fonts/baloo-2/files/baloo-2-latin-800-normal.woff2)}
@font-face{font-family:B;font-weight:600;src:url(fonts/baloo-2/files/baloo-2-devanagari-600-normal.woff2)}
@font-face{font-family:B;font-weight:600;src:url(fonts/baloo-2/files/baloo-2-latin-600-normal.woff2)}
*{margin:0;padding:0;box-sizing:border-box}body{width:1920px;height:1080px;font-family:B;overflow:hidden;background:transparent;color:#fff}
.col{position:absolute;top:0;height:1080px;width:656px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:26px;padding:0 50px}
.pill{background:#FFD43B;color:#2a1030;font-weight:800;font-size:40px;padding:6px 30px;border-radius:40px}
.t{font-weight:800;font-size:92px;line-height:1.05;text-shadow:0 6px 18px rgba(0,0,0,.6)}
.pl{font-weight:600;font-size:40px;color:#ffe9b0;text-shadow:0 3px 10px rgba(0,0,0,.6)}
.q{background:#fff6d8;color:#3a1020;font-weight:800;font-size:46px;padding:14px 28px;transform:rotate(-2deg);box-shadow:0 8px 20px rgba(0,0,0,.4);line-height:1.15}
.logo{width:150px;height:150px;border-radius:50%;background:#2a1030;border:6px solid #FFD43B;overflow:hidden;display:flex;align-items:center;justify-content:center}.logo img{width:130px}
.bn{font-weight:800;font-size:70px;text-shadow:0 5px 14px rgba(0,0,0,.6)}.bs{font-weight:600;font-size:36px;color:#ffe9b0}
.sub{background:#E62117;font-weight:800;font-size:40px;padding:10px 34px;border-radius:16px}
.shade{position:absolute;top:0;height:1080px;width:656px}"""
def page(body,bg=''):
  return f"<html><head><meta charset=utf-8><style>{CSS}</style></head><body>{bg}{body}</body></html>"
right="""<div class=col style="right:0"><div class=logo><img src=logo.png></div><div class=bn>भूले किस्से</div><div class=bs>भारत के अनसुने किस्से</div><div class=sub>🔔 सब्सक्राइब</div></div>"""
shades="""<div class=shade style="left:0;background:linear-gradient(90deg,rgba(15,5,20,.55),rgba(15,5,20,.25))"></div><div class=shade style="right:0;background:linear-gradient(270deg,rgba(15,5,20,.55),rgba(15,5,20,.25))"></div>"""
pages={}
for i,(n,t,pl,q) in enumerate(D):
  pages[f'panel_{n}']=(page(shades+f"""<div class=col style="left:0"><div class=pill>किस्सा {i+1} / 6</div><div class=t>{t}</div><div class=pl>📍 {pl}</div><div class=q>{q}</div></div>"""+right),True)
  bg=f"<div style='position:absolute;inset:-40px;background:url(bg_{n}.jpg) center/cover;filter:blur(28px) brightness(.45)'></div>"
  pages[f'card_{n}']=(page(bg+f"""<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px;text-align:center"><div class=pill style="font-size:56px">किस्सा {i+1}</div><div class=t style="font-size:150px">{t}</div><div class=q style="font-size:64px">{q}</div></div>"""),False)
names=' · '.join(x[1] for x in D)
bgi="<div style='position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#6b1f3a,#22081a 70%)'></div>"
pages['card_intro']=(page(bgi+f"""<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;text-align:center;padding:0 120px"><div class=logo style="width:130px;height:130px"><img src=logo.png style="width:112px"></div><div class=t style="font-size:150px;color:#FFD43B">6 मंदिर, 6 अनोखे राज़ 🙏</div><div class=pl style="font-size:52px">भगवान के अनोखे रूप और उनकी कथाएँ</div><div class=bs style="font-size:38px;color:#fff;opacity:.9">{names}</div></div>"""),False)
pages['card_outro']=(page(bgi+"""<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:36px;text-align:center;padding:0 140px"><div class=t style="font-size:120px;color:#FFD43B">कौन सा किस्सा सबसे अच्छा लगा? 🙏</div><div class=pl style="font-size:56px;color:#fff">कमेंट में बताइए, अगला किस्सा किस मंदिर पर हो</div><div style="display:flex;gap:30px;margin-top:10px"><div class=q style="font-size:54px;transform:none">👍 लाइक</div><div class=sub style="font-size:54px">🔔 सब्सक्राइब</div></div><div class=bs style="font-size:40px">भूले किस्से · हर दिन एक नया किस्सा</div></div>"""),False)
for k,(h,tr) in pages.items(): open(k+'.html','w').write(h)
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd());http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8797),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as pw:
  b=pw.chromium.launch();pg=b.new_page(viewport={'width':1920,'height':1080})
  for k,(h,tr) in pages.items():
    pg.goto(f'http://127.0.0.1:8797/{k}.html');pg.wait_for_timeout(400);pg.evaluate("document.fonts.ready")
    pg.screenshot(path=k+'.png',omit_background=tr)
  b.close()
srv.shutdown();print('ok',len(pages))
