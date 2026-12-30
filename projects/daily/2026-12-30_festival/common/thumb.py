# thumb.py [names] : 1080x1920 thumbnails -> thumb/<name>.jpg
import sys,base64,subprocess,json,os,glob
sys.path.insert(0,'common');from shot import serve,page
from playwright.sync_api import sync_playwright
# film: t, zoom, focal x, focal y, target y, pos, line1, line2, font, c1, c2, box, dark
F={
'lohri':(1.5,1.25,540,880,700,'b','लोहड़ी के गीत का','डाकू कौन था?','Rozha','#fff0c0','#3a0a2a','#ffc83a','#2a0a2a'),
'til':(3.4,1.1,540,900,760,'b','पिता ने बेटे का','घर जला दिया!','Rozha','#fff2d0','#fff2d0','#b3271e','#3a1408'),
'ganga':(3.6,1.2,540,880,700,'b','60,000 राजकुमार','एक नज़र में राख!','Tiro','#fff6e0','#fff6e0','#b3271e','#142c48'),
'baba':(2,1.2,540,850,700,'b','मरने के बाद भी','ड्यूटी पर!','Baloo','#ffffff','#1a2c14','#ffd23e','#0e1830'),
'palani':(4.2,1.08,540,800,740,'b','9 ज़हरों से','बनी मूर्ति?','Rozha','#ffe49a','#fff2d0','#a81e2e','#06241c'),
'netaji':(7,1.45,540,870,700,'b','रात 1:30 बजे','कार में कौन था?','Baloo','#ffffff','#14161e','#f0a828','#0a0b12'),
'sakat':(5.1,1.05,540,900,800,'b','1 वरदान में','सब माँग लिया!','Baloo','#fff6e6','#4a1a5a','#ffd07a','#24103c'),
'samvidhan':(3.6,1.0,540,960,960,'b','संविधान लिखने की','फ़ीस ₹0!','Baloo','#fff4d8','#fff4d8','#a3221c','#2c1a0c'),
'vat':(2,1.0,540,960,900,'b','पूरी दुनिया डूबी','ये पेड़ नहीं!','Baloo','#e8fffa','#062a30','#6affd8','#041a24'),
'morgaon':(3.0,1.1,560,800,720,'b','गणेश जी','मोर पर क्यों?','Rozha','#ffe9a8','#fff2d0','#c0392b','#063036'),
'saraswati':(1,1.0,540,960,960,'b','गरजती नदी','अचानक ग़ायब!','Baloo','#ffffff','#0c2a4a','#ffe066','#0a2036'),
'arasa':(4.6,1.0,540,960,960,'b','सूरज ख़ुद','मंदिर के अंदर!','Rozha','#fff0c0','#3a1408','#ffb02e','#2a0f08'),
'narmada':(8.8,1.1,540,860,760,'b','नर्मदा','उल्टी क्यों बहती है?','Baloo','#ffffff','#ffffff','#c8432e','#0a2c3a'),
'bhishma':(2.4,1.6,480,1180,820,'b','तीरों के बिस्तर पर','58 रातें!','Rozha','#fff0d0','#fff0d0','#9c1f1a','#1a0c0a'),
'hirkani':(2,1.0,540,960,960,'b','रात में चट्टान से','उतर गई माँ!','Baloo','#fff2d0','#1a1430','#ffcf3a','#100c24'),
'raman':(11.2,1.1,540,860,740,'b','समुद्र','नीला क्यों है?','Baloo','#ffffff','#0a2a5a','#8fe8ff','#061a3a'),
'gir':(.3,1.05,540,900,760,'b','सिर्फ़ 20 बचे थे','आज 891!','Baloo','#fff2d0','#3a1206','#ffc23a','#2a0c04'),
'kedar':(2.6,1.0,540,960,860,'b','400 साल','बर्फ़ के नीचे!','Rozha','#ffffff','#0a2a5e','#ffc070','#0a2452'),
'mahakal':(3.2,1.1,540,1100,800,'b','भगवान का शृंगार','राख से क्यों?','Rozha','#fff0e0','#fff4e4','#c8501a','#0a0909'),
'phalen':(1,1.1,540,900,740,'b','जलती होली से','नंगे पैर!','Rozha','#fff0c0','#2a0a0a','#ffc02e','#1a060a'),
'jakhu':(1,1.3,500,560,620,'b','हनुमान जी','यहीं उतरे थे?','Baloo','#fff3d0','#5a1030','#ffd23e','#3a0c22'),
'ekamb':(25,1.12,560,760,800,'b','1 पेड़ पर','4 स्वाद के आम!','Rozha','#fff4dc','#fff4dc','#b3262e','#3d1a12'),
'omkar':(3.9,1.08,540,560,700,'b','ॐ आकार का','टापू!','Rozha','#ffe9a8','#1a1650','#ffcf4a','#0a1240'),
'tungnath':(47.3,1.0,540,960,960,'t','सबसे ऊँचा','शिव मंदिर','Rozha','#fff3d8','#fff3d8','#b8322a','#14243c'),
'kotil':(39,1.35,580,800,720,'b','108 फ़ुट का','शिवलिंग!','Rozha','#ffe3b0','#4a140a','#ffb84a','#3a0f08'),
'uchchi':(1,1.12,520,760,760,'b','गणेश जी को','चोट किसने मारी?','Baloo','#fff6ea','#fff6ea','#c03a50','#4a2038'),
'plane':(6.3,1.0,540,960,960,'b','विमान पर','बिजली गिरी!','Baloo','#ffffff','#2a0a5a','#5ff0ff','#1a0640'),
'metro':(1.6,1.5,560,1260,930,'b','नदी के नीचे','मेट्रो!','Baloo','#fff6e2','#fff6e2','#f0592e','#12303c'),
'statue':(7,1.35,540,720,660,'b','180 की आँधी','गिरती क्यों नहीं?','Tiro','#fdf6dc','#fdf6dc','#8a5a1e','#143022'),
'atal':(9.6,1.0,540,960,960,'t','पहाड़ के अंदर','पानी फूटा!','Baloo','#fdfbe8','#12302a','#ffe066','#0c2420'),
'mumbai':(1,1.25,500,860,790,'b','1 दिन में','944 mm बारिश!','Baloo','#ffffff','#1c2440','#ffc53a','#141a30'),
'rajgir':(3.8,1.0,540,960,960,'t2','कांच का पुल','टूटता क्यों नहीं?','Baloo','#ffffff','#ffffff','#0f6b52','#0c4a3a'),
'frog':(27.5,1.45,620,1130,1230,'t','साल भर','ज़मीन में दफ़न!','Baloo','#fff0c8','#2c0a4a','#ffb347','#22083c'),
'gharial':(1.5,1.12,560,830,720,'b','1 पिता','100 बच्चे!','Rozha','#fff3d2','#fff3d2','#b8402a','#0c3638'),
'cat':(35.6,1.3,540,860,700,'b','गोता लगाने वाली','बिल्ली!','Baloo','#f4fbf4','#06222a','#ffd86a','#021418'),
'kailash':(36,1.1,560,900,820,'b','आज तक कोई','नहीं चढ़ा!','Baloo','#ffffff','#ffffff','#c8372a','#1c1438'),
'tirupati':(3.7,1.2,500,960,770,'b','12 लाख लोगों ने','बाल दिए, क्यों?','Rozha','#fff4d8','#5a1030','#ffc83c','#3a0a34'),
'kamrunag':(3.9,1.2,540,820,560,'b','झील के नीचे','ख़ज़ाना!','Rozha','#fff1cc','#4a1420','#ffc93a','#062c30')}
# shorts: t, art y0,y1, ...
S={
'01_padmanabha':(.6,40,1260,'800 किलो सोना','1 दरवाज़ा बंद!','Rozha','#ffe9a8','#fff4dc','#a81e22','#0a0f4a'),
'02_manikaran':(.6,70,1400,'बर्फ़ के बीच','खौलता पानी!','Rozha','#ffffff','#ffffff','#c8452e','#1e3440'),
'03_gue_mummy':(6.7,190,1400,'500 साल पुराना','शरीर सलामत!','Tiro','#fff3dc','#fff3dc','#9c2a24','#2a1018'),
'04_rameswaram':(38.7,270,1385,'1 मंदिर में','22 कुएँ!','Baloo','#fff6e0','#fff6e0','#e8505a','#0c4a48'),
'05_tehri_dam':(34.2,150,1370,'260 मीटर का बाँध','टूटता क्यों नहीं?','Tiro','#fbf6e4','#fbf6e4','#3a5a4a','#16261e'),
'06_gidh':(40.2,60,1250,'गिद्ध ग़ायब','5 लाख मौतें!','Rozha','#fff0d4','#fff0d4','#b02a22','#2a1430'),
'07_dwarka_jhanda':(41.2,60,1370,'52 गज का','झंडा!','Baloo','#fff3d8','#2a1450','#ffb52e','#1c1244'),
'08_ranakpur':(6.6,60,1390,'1444 खंभे','सब अलग!','Rozha','#fff2d6','#fff2d6','#a8243a','#1a1838'),
'09_nilgiri_rack':(20.8,310,1330,'दाँतों वाली','पटरी!','Baloo','#ffffff','#12264a','#ffd02e','#0c2a18'),
'10_saanp_katna':(.4,60,1330,'साँप का काटना','हर साल 58,000 मौतें','Baloo','#fff6e0','#1a2a20','#ffcc3a','#12201a')}
R='/home/claude/bhoolekisse-videos/videos/'
want=sys.argv[1:] or list(F)+list(S)
logo='data:image/png;base64,'+base64.b64encode(open('common/logo.png','rb').read()).decode()
def html(src,css,pos,a,b,f,c1,c2,box,dk,G=26):
    top={'b':'bottom:300px','t':'top:215px','t2':'top:300px'}[pos]
    gr=f'linear-gradient(to top,{dk} 0,{dk}{'f2' if G==26 else ''} {G}%,{dk}99 {G+12}%,{dk}00 {G+27}%)' if pos=='b' else f'linear-gradient(to bottom,{dk}d8 0,{dk}a0 22%,{dk}00 42%)'
    fonts=''.join(f"@font-face{{font-family:{n};src:url(/fonts/{u}.ttf);unicode-range:U+0900-097F,U+200C-200D,U+20B9}}@font-face{{font-family:{n};src:url(/fonts/{u}l.ttf);unicode-range:U+0000-00FF}}" for n,u in [('Baloo','baloo'),('Rozha','rozha'),('Tiro','tiro')])
    return f'''<meta charset=utf8><style>{fonts}body{{margin:0;width:1080px;height:1920px;overflow:hidden;background:{dk};position:relative}}
#i{{position:absolute;{css}}}#g{{position:absolute;inset:0;background:{gr}}}
#t{{position:absolute;left:0;right:0;{top};text-align:center;font-family:{f},Baloo;line-height:1.22}}
#t div{{white-space:nowrap;display:table;margin:0 auto}}#a{{color:{c1};-webkit-text-stroke:22px {dk};paint-order:stroke fill;filter:drop-shadow(0 8px 14px #0009)}}
#b{{color:{c2};background:{box};padding:10px 44px 0;border-radius:22px;transform:rotate(-2deg);box-shadow:0 14px 34px #000a;margin-top:6px!important}}
#l{{position:absolute;left:44px;top:100px;width:104px;height:104px;border-radius:50%;box-shadow:0 0 0 5px #fff3d6,0 6px 18px #000a}}</style>
<img id=i src="{src}"><div id=g></div><img id=l src="{logo}"><div id=t><div id=a>{a}</div><div id=b>{b}</div></div>
<script>document.fonts.ready.then(async()=>{{await Promise.all(['Baloo','Rozha','Tiro'].flatMap(n=>[document.fonts.load('80px '+n,'अ'),document.fonts.load('80px '+n,'A1')]));for(const [e,m,w] of [[a,190,960],[b,205,930]]){{let z=m;e.style.fontSize=z+'px';while(e.offsetWidth>w&&z>60){{z-=3;e.style.fontSize=z+'px'}}}};await i.decode();window.READY=1}})</script>'''
port=serve()
with sync_playwright() as pw:
    out=pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for n in want:
        G=26
        s=f'thumb/src/{n}.jpg'
        if n in F:
            t,z,fx,fy,ty,pos,*x=F[n]
            if not os.path.exists(s) or json.load(open(s+'.t'))!=t:
                b,p=page(pw,port,n+'/clean.html');d=p.evaluate("t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',.96)}",t);open(s,'wb').write(base64.b64decode(d.split(',')[1]));json.dump(t,open(s+'.t','w'));b.close()
            w=1080*z;h=1920*z;l=min(0,max(1080-w,540-fx*z));tp=min(0,max(1920-h,ty-fy*z));css=f'width:{w}px;left:{l}px;top:{tp}px'
        else:
            t,y0,y1,*x=S[n];pos='b';v=f'raw/2026-12-28_{n}_LEMO_SHORT_YT.mp4'
            if not os.path.exists(v): v=f'raw/{n}_nowm.mp4'
            subprocess.run(['ffmpeg','-y','-v','error','-ss',str(t),'-i',v,'-frames:v','1','-vf',f'crop=1080:{y1-y0}:0:{y0}','-q:v','1',s],check=True)
            h=y1-y0;z=max(1,1230/h);css=f'width:{1080*z}px;left:{-540*(z-1)}px;top:0';G=(1920-h*z)/19.2+1
        q=out.new_page(viewport={'width':1080,'height':1920});open('thumb/src/p.html','w').write(html(f'/{s}',css,pos,*x,G=G));q.goto(f'http://127.0.0.1:{port}/thumb/src/p.html');q.wait_for_function('window.READY');q.screenshot(path=f'thumb/{n}.jpg',type='jpeg',quality=92);q.close();print(n,os.path.getsize(f'thumb/{n}.jpg')//1024,'KB',flush=True)
