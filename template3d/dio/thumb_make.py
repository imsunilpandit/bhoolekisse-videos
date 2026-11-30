import sys,json,subprocess
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from fontTools.ttLib import TTFont
DEVA='/tmp/baloo800.ttf';LAT='/tmp/baloo800l.ttf'
dc=TTFont(DEVA).getBestCmap()
def runs(s):
    out=[];cur='';cf=None
    for ch in s:
        f=DEVA if (ord(ch) in dc and ch!=' ') or (ch==' ' and cf==DEVA) else LAT
        if ch==' ' and cf: f=cf
        if f!=cf and cur: out.append((cur,cf));cur=''
        cur+=ch;cf=f
    if cur: out.append((cur,cf))
    return out
def width(d,s,sz): return sum(d.textlength(t,font=ImageFont.truetype(f,sz,layout_engine=ImageFont.Layout.RAQM)) for t,f in runs(s))
def draw(d,s,cx,cy,sz,fill,stroke=10):
    x=cx-width(d,s,sz)/2
    for t,f in runs(s):
        fo=ImageFont.truetype(f,sz,layout_engine=ImageFont.Layout.RAQM)
        d.text((x,cy),t,font=fo,fill=fill,anchor='lm',stroke_width=stroke,stroke_fill='#111')
        x+=d.textlength(t,font=fo)
LOGO=Image.open('/home/claude/kb/img/logo.png').convert('RGBA')
def make(src,crop,l1,l2,out,tag=None):
    im=Image.open(src).convert('RGB');W,H=im.size
    bg=im.resize((1080,int(1080*H/W))) if W<H else im
    bg=im.resize((1080,1920)).filter(ImageFilter.GaussianBlur(28))
    bg=Image.blend(bg,Image.new('RGB',(1080,1920),'#140a1e'),.55)
    sub=im.crop(crop);sw=1000;sh=int(sub.height*sw/sub.width)
    if sh>1080: sh=1080;sw=int(sub.width*sh/sub.height)
    sub=sub.resize((sw,sh),Image.LANCZOS)
    card=Image.new('RGBA',(sw+28,sh+28),'white');card.paste(sub,(14,14))
    m=Image.new('L',card.size,0);ImageDraw.Draw(m).rounded_rectangle([0,0,card.width-1,card.height-1],28,fill=255);card.putalpha(m)
    card=card.rotate(-2,expand=True,resample=Image.BICUBIC)
    sh_=Image.new('RGBA',card.size,(0,0,0,0));sh_.putalpha(card.split()[3].point(lambda a:a*0.6))
    sh_=Image.composite(Image.new('RGBA',card.size,(0,0,0,170)),Image.new('RGBA',card.size,(0,0,0,0)),card.split()[3]).filter(ImageFilter.GaussianBlur(20))
    top=560;x0=(1080-card.width)//2
    bg=bg.convert('RGBA');bg.alpha_composite(sh_,(x0+12,top+22));bg.alpha_composite(card,(x0,top))
    d=ImageDraw.Draw(bg)
    for s,col,cy in [(l1,'#ffffff',250),(l2,'#FFD43B',420)]:
        sz=150
        while width(d,s,sz)>1010: sz-=6
        draw(d,s,540,cy,sz,col,stroke=max(8,sz//12))
    if tag:
        sz=60;w=width(d,tag,sz)
        y=min(top+card.height+40,1700)
        d.rounded_rectangle([540-w/2-34,y,540+w/2+34,y+100],50,fill='#E23B3B',outline='#111',width=6)
        draw(d,tag,540,y+50,sz,'#ffffff',stroke=0)
    lg=LOGO.resize((96,96));bg.alpha_composite(lg,(40,1784))
    draw(d,'भूले किस्से',260,1832,52,'#ffffff',stroke=6)
    bg.convert('RGB').save(out,quality=90)
if __name__=='__main__':
    for j in json.load(open(sys.argv[1])):
        make(*j)
