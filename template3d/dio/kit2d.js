// ---------- kit2d: shared 2D papercraft helpers for the 9 Dec growth batch ----------
// (everything drawn in code; all figures grounded with contact shadows)
const ASSETS=[];let IMG={};
function camT(s,cx=540,cy=900,dx=0,dy=0){x.translate(cx+dx,cy+dy);x.scale(s,s);x.translate(-cx,-cy)}
function shadowOn(b=18,oy=10,a=.3){x.shadowColor=`rgba(30,15,5,${a})`;x.shadowBlur=b;x.shadowOffsetY=oy}
function shadowOff(){x.shadowColor='transparent';x.shadowBlur=0;x.shadowOffsetY=0}
// grounded figure: image with feet at (cx,feet); l = life (pops in), o.flip, o.bob, o.rot, o.a
function fig(im,cx,feet,w,l,o={}){if(!im||l<=0)return;const p=o.nopop?1:back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet+(o.bob?Math.sin((o.t||0)*o.bob)*5:0));
  x.fillStyle='rgba(30,15,5,.32)';x.beginPath();x.ellipse(0,0,w*.42*p,w*.07*p,0,0,6.28);x.fill();if(o.rot)x.rotate(o.rot);x.scale(p*(o.flip?-1:1),p);x.globalAlpha=cl(l/.1)*(o.a??1);
  shadowOn(16,8,.28);x.drawImage(im,-w/2,-h,w,h);x.restore()}
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03,sh='#2a1206'){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle=sh;x.fillText(txt,8,8);x.lineJoin='round';x.strokeStyle=sh;x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
function stamp(txt,cx,cy,size,l,col='#E23B3B',rot=-.12){if(l<=0)return;const s=l<.14?2.2-1.2*(l/.14):1;x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.08)*.95;
  x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';const w=x.measureText(txt).width+size*.8;x.fillStyle='#fff';rr(-w/2,-size*.75,w,size*1.5,16);x.fill();x.strokeStyle=col;x.lineWidth=10;x.stroke();x.fillStyle=col;x.fillText(txt,0,size*.06);x.restore()}
function counter(v,suffix,cx,cy,size,l,col='#FFD43B',ink='#111'){if(l<=0)return;const p=back(l/.3);x.save();x.translate(cx,cy);x.scale(p,p);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';
  const txt=Math.round(v).toLocaleString('en-IN')+suffix,w=x.measureText(txt).width+size*.7;shadowOn(14,8);x.fillStyle=col;rr(-w/2,-size*.72,w,size*1.44,size*.3);x.fill();shadowOff();x.fillStyle=ink;x.fillText(txt,0,size*.06);x.restore()}
function sky(c0,c1,c2,y1=1100){const g=x.createLinearGradient(0,0,0,y1);g.addColorStop(0,c0);g.addColorStop(.7,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(-300,-300,W+600,y1+300)}
function cloudP(cx,cy,s,t,col='#fbf4e4'){x.save();x.translate(cx+Math.sin(t*.2+cx)*14,cy);x.scale(s,s);shadowOn(10,6,.15);x.fillStyle=col;x.beginPath();x.ellipse(0,0,120,40,0,0,6.28);x.ellipse(-60,-16,60,36,0,0,6.28);x.ellipse(50,-24,70,44,0,0,6.28);x.fill();x.restore()}
function seaBand(y,amp,cols,t,sp=1){cols.forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.moveTo(-300,H+300);for(let k=0;k<=48;k++){const px=-300+k*(W+600)/48;x.lineTo(px,y+i*46+Math.sin(k*.7+t*1.6*sp+i)*amp)}x.lineTo(W+300,H+300);x.closePath();shadowOn(14,-4,.22);x.fill();shadowOff();
  x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=5;x.beginPath();for(let k=0;k<=48;k++){const px=-300+k*(W+600)/48,py=y+i*46+Math.sin(k*.7+t*1.6*sp+i)*amp;k?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()})}
function sun(cx,cy,r,col='#ffd36b'){x.save();x.fillStyle=col;shadowOn(40,0,.25);x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();x.restore()}
function moon(cx,cy,r,t){x.save();const g=x.createRadialGradient(cx,cy,r*.2,cx,cy,r*2.2);g.addColorStop(0,'rgba(255,250,220,.6)');g.addColorStop(1,'rgba(255,250,220,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r*2.2,0,6.28);x.fill();
  x.fillStyle='#fffbe6';x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();x.fillStyle='rgba(180,170,140,.35)';[[.3,-.2,.18],[-.25,.25,.14],[-.1,-.35,.1]].forEach(([a,b,c])=>{x.beginPath();x.arc(cx+a*r,cy+b*r,c*r,0,6.28);x.fill()});x.restore()}
function stars(t,n=60,ymax=900){x.save();for(let i=0;i<n;i++){const tw=.4+.6*Math.abs(Math.sin(t*2+i));x.globalAlpha=tw;x.fillStyle='#fff';x.beginPath();x.arc(hash(i)*W,hash(i+9)*ymax,1.5+hash(i+3)*2.5,0,6.28);x.fill()}x.restore()}
function rain(t,a=.5,ang=.25){x.save();x.strokeStyle=`rgba(200,220,255,${a})`;x.lineWidth=3;for(let i=0;i<140;i++){const px=(hash(i)*W*1.4+t*900*ang)%(W*1.4)-W*.2,py=(hash(i+7)*H+t*1900)%H;x.beginPath();x.moveTo(px,py);x.lineTo(px-38*ang,py-60);x.stroke()}x.restore()}
function lightning(t,on){if(!on)return;x.save();x.fillStyle='rgba(235,240,255,.55)';x.fillRect(0,0,W,H);x.strokeStyle='#fff';x.lineWidth=8;x.shadowColor='#bcd4ff';x.shadowBlur=30;x.beginPath();let px=300+hash(Math.floor(t*3))*500,py=0;x.moveTo(px,py);while(py<900){px+=(hash(py+t)-.5)*120;py+=80;x.lineTo(px,py)}x.stroke();x.restore()}
function ruler(cx,y0,y1,label,l,col='#fff'){if(l<=0)return;const yy=y0+(y1-y0)*eo(l/.6);x.save();x.strokeStyle=col;x.lineWidth=7;x.setLineDash([20,12]);x.beginPath();x.moveTo(cx,y0);x.lineTo(cx,yy);x.stroke();x.setLineDash([]);
  [[y0],[yy]].forEach(([q])=>{x.beginPath();x.moveTo(cx-26,q);x.lineTo(cx+26,q);x.stroke()});x.restore();if(l>.5)chip(label,cx+(cx>540?-150:150),(y0+yy)/2,46,(l-.5)/.3,'#111','#FFD43B')}
function vig(a=.45){const g=x.createRadialGradient(540,880,320,540,880,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(10,6,20,${a})`);x.fillStyle=g;x.fillRect(0,0,W,H)}
function pulse(lt,at,amt=.06){const d=lt-at;return d>0&&d<.45?amt*Math.sin(d/.45*3.14):0}
function swayLines(cx,cy,w,t,col='rgba(255,255,255,.7)'){x.save();x.strokeStyle=col;x.lineWidth=5;x.lineCap='round';for(let i=0;i<3;i++){const ph=(t*1.2+i/3)%1;x.globalAlpha=1-ph;x.beginPath();x.ellipse(cx,cy,w*(.5+ph),w*(.5+ph)*.22,0,0,6.28);x.stroke()}x.restore()}
function boatArt(col='#b5502f',sail='#fbf4e4'){const [c,g]=mk(420,320);paper(g,gg=>{gg.beginPath();gg.moveTo(20,220);gg.lineTo(400,220);gg.lineTo(340,300);gg.lineTo(80,300);gg.closePath()},col,{rim:5});
  paper(g,gg=>{gg.beginPath();gg.rect(204,40,10,182)},'#6a4a32',{rim:3});paper(g,gg=>{gg.beginPath();gg.moveTo(218,50);gg.lineTo(340,200);gg.lineTo(218,200);gg.closePath()},sail,{rim:4});return c}
function lingaArt(s=1){const [c,g]=mk(200,170);paper(g,gg=>{gg.beginPath();gg.ellipse(100,140,90,24,0,0,6.28)},'#6d6a66',{rim:4});paper(g,gg=>{gg.beginPath();gg.moveTo(56,140);gg.lineTo(60,60);gg.quadraticCurveTo(100,10,140,60);gg.lineTo(144,140);gg.closePath()},'#3c3a3a',{rim:4,inner:g2=>{g2.strokeStyle='#f4efe4';g2.lineWidth=5;for(let i=0;i<3;i++){g2.beginPath();g2.moveTo(68,74+i*12);g2.lineTo(132,74+i*12);g2.stroke()}g2.fillStyle='#d6402e';g2.beginPath();g2.arc(100,86,6,0,6.28);g2.fill()}});return c}
function nandiArt(){const [c,g]=mk(240,180);paper(g,gg=>{gg.beginPath();gg.ellipse(110,120,90,46,0,0,6.28)},'#e9e3d6',{rim:4});paper(g,gg=>{gg.beginPath();gg.ellipse(196,92,38,32,0,0,6.28)},'#e9e3d6',{rim:4});
  paper(g,gg=>{gg.beginPath();gg.moveTo(186,62);gg.lineTo(178,30);gg.lineTo(196,58);gg.moveTo(210,62);gg.lineTo(222,30);gg.lineTo(214,62);gg.closePath()},'#8a7a66',{rim:2});g.fillStyle='#d6402e';g.fillRect(60,90,100,12);g.fillStyle='#111';g.beginPath();g.arc(206,88,4,0,6.28);g.fill();return c}
function flagPole(cx,base,h,t,col='#d6402e'){x.save();x.fillStyle='#6a4a32';x.fillRect(cx-5,base-h,10,h);x.fillStyle=col;x.beginPath();x.moveTo(cx+5,base-h);for(let i=0;i<=10;i++)x.lineTo(cx+5+i*12,base-h+20+Math.sin(t*6+i*.7)*8*(i/10));x.lineTo(cx+5,base-h+80);x.closePath();shadowOn(8,4,.2);x.fill();x.restore()}
function railTrack(y,t,sp=0){x.save();x.fillStyle='#8a7d6c';x.fillRect(-100,y,W+200,90);for(let i=0;i<20;i++){const px=((i*80-t*sp*400)%1680+1680)%1680-200;x.fillStyle='#5a4a3a';x.fillRect(px,y+8,46,74)}x.fillStyle='#c9ccd6';x.fillRect(-100,y+18,W+200,10);x.fillRect(-100,y+62,W+200,10);x.restore()}
// transitions helpers registered once
function zoomT(A,B,p){const e=eio(p);x.save();camT(1+e*.6);x.globalAlpha=1;A();x.restore();x.save();x.globalAlpha=cl((p-.35)/.4);camT(1.4-.4*e);B();x.restore()}
function whipT(A,B,p){const e=eio(p);x.save();x.translate(-W*e,0);A();x.restore();x.save();x.translate(W*(1-e),0);B();x.restore();x.fillStyle=`rgba(255,255,255,${Math.sin(p*3.14)*.35})`;x.fillRect(0,0,W,H)}
const TRK=TR;TR=function(k,A,B,p,t){if(k==='zoom')return zoomT(A,B,p);if(k==='whip')return whipT(A,B,p);if(TRX[k])return TRX[k](A,B,p,t);return TRK(k,A,B,p,t)};
const TRX={};
function outroSimple(lt,t,draw,o){// short bright CTA for ~5 s end line: base scene stays bright, comment bubble + tap subscribe
  draw(lt);x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(540,1050,30,540,1050,700);g.addColorStop(0,'rgba(255,214,140,.30)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();
  topShade(.5*cl((lt-.2)/.5));tape(o.t1,470,250,72,cl((lt-.05)/.3),{seed:71,fill:o.f1||'#FFD43B'});cmtBubble(lt-o.c,o.cmt,470,420);if(window.IGV)followTap(lt-o.s,470,620);else{subTap(lt-o.s,440,620);if(lt>o.s+2.4)subArrow(lt-o.s-2.4)}}
function followTap(l,cx,cy){if(l<=0)return;const tap=.8,done=l>tap+.1;const p=back(l/.35);x.save();x.translate(cx,cy);x.scale(p,p);shadowOn(18,9,.35);x.fillStyle=done?'#efefef':'#3897f0';rr(-250,-68,500,136,30);x.fill();shadowOff();
  x.textAlign='center';x.textBaseline='middle';x.font=F(800,58);x.fillStyle=done?'#333':'#fff';x.fillText(done?'✓ फ़ॉलो किया':'फ़ॉलो करें',0,6);x.restore();
  if(l>tap&&l<tap+.7){const r=(l-tap)/.7;x.save();x.globalAlpha=1-r;x.strokeStyle='#fff';x.lineWidth=10;x.beginPath();x.ellipse(cx,cy,250+r*120,68+r*60,0,0,6.28);x.stroke();x.restore()}
  const hx=l<tap?cx+300-240*eio(l/tap):cx+60+200*eio(cl((l-tap-.1)/.4)),hy=l<tap?cy+400-340*eio(l/tap):cy+70;if(l<tap+1)handIcon(hx,hy+40,1,l>tap-.05&&l<tap+.12);confetti(l-tap,cx,cy)}
function outroSimpleEv(at,o){ev(at,'tape');ev(at+o.c,'pop');for(let i=0;i<7;i++)ev(at+o.c+.35+i*.11,'tick',.4);ev(at+o.c+1.5,'pop',.6);ev(at+o.s,'pop');ev(at+o.s+.9,'click');ev(at+o.s+.92,'pop',.8);ev(at+o.s+.95,'sparkle');ev(at+o.s+1.45,'click');ev(at+o.s+1.5,'bell')}
// ---------- per-video EDIT STYLE (captions + headline + frame overlay). call useStyle(name) at top of scenes.js ----------
let FRAMEFX=null;const _tape=tape,_cap=captions;
function capCur(t){let cur=-1;for(let i=0;i<CAP.length;i++)if(t>=CAP[i].t)cur=i;if(cur<0)return null;const C=CAP[cur],end=CAP[cur+1]?CAP[cur+1].t-.08:C.t+1;if(t>end||!C.s)return null;return {C,cur,lt:t-C.t,dur:end-C.t,tk:tok(C.s)}}
const STY={
 // breaking-news lower third: dark bar, white words, active word yellow, red tag strip
 news:{cap(t){const c=capCur(t);if(!c)return;const size=58;x.save();x.font=F(800,size);const ws=c.tk.map(o=>x.measureText(o.w).width);const tot=ws.reduce((a,b)=>a+b,0)+18*(ws.length-1);const w=Math.min(980,tot+70),y=1405,x0=540-w/2-40;
    const sl=eo(cl(c.lt/.15));x.globalAlpha=sl;x.fillStyle='rgba(12,14,22,.88)';x.fillRect(x0,y-50,w,100);x.fillStyle='#d62828';x.fillRect(x0,y-50,14,100);
    let xx=x0+40;const per=c.dur/Math.max(1,ws.length);x.textBaseline='middle';x.textAlign='left';c.tk.forEach((o,i)=>{const on=c.lt>=i*per;x.fillStyle=on?(o.k?'#FFD43B':'#fff'):'rgba(255,255,255,.35)';x.fillText(o.w,xx,y+4);xx+=ws[i]+18});x.restore()},
   head(text,cx,cy,size,p,o){if(p<=0)return;x.save();x.font=F(800,size*.92);const tw=x.measureText(text).width,w=tw+size*1.0,h=size*1.35;const e=eo(cl(p));x.translate(cx-w/2,cy-h/2);
    x.save();x.beginPath();x.rect(0,-20,w*e,h+40);x.clip();x.fillStyle=o&&o.fill==='#fff'?'#fff':'#d62828';x.fillRect(0,0,w,h);x.fillStyle=o&&o.fill==='#fff'?'#111':'#fff';x.textBaseline='middle';x.textAlign='left';x.fillText(text,size*.5,h/2+size*.06);x.restore();
    x.fillStyle='#111';x.fillRect(0,h,w*e,10);x.restore();return w}},
 // kinetic pop: 1-3 huge words, black stroke, active word yellow + scale, slight tilt per chunk
 kinetic:{cap(t){const c=capCur(t);if(!c)return;const size=78;x.save();x.font=F(800,size);x.lineJoin='round';const ws=c.tk.map(o=>x.measureText(o.w).width);const tot=ws.reduce((a,b)=>a+b,0)+22*(ws.length-1);
    const rot=(hash(c.cur*3.3)-.5)*.08;x.translate(500,1395);x.rotate(rot);let xx=-tot/2;const per=c.dur/Math.max(1,ws.length);
    c.tk.forEach((o,i)=>{const li=c.lt-i*per*.6,p=back(cl(li/.18));if(li<0){xx+=ws[i]+22;return}const act=c.lt>=i*per&&c.lt<(i+1)*per;x.save();x.translate(xx+ws[i]/2,0);x.scale(p*(act?1.12:1),p*(act?1.12:1));
      x.textAlign='center';x.textBaseline='middle';x.strokeStyle='#000';x.lineWidth=16;x.strokeText(o.w,0,0);x.fillStyle=act||o.k?'#FFE14D':'#fff';x.fillText(o.w,0,0);x.restore();xx+=ws[i]+22});x.restore()},
   head(text,cx,cy,size,p,o){slam(text,cx,cy,size*1.05,p*.6,'#FFE14D',-.035,'#000')}},
 // cinematic: centred word-grow karaoke, gold active word with glow, no boxes
 cinema:{cap(t){const c=capCur(t);if(!c)return;const size=62;x.save();x.font=F(800,size);const ws=c.tk.map(o=>x.measureText(o.w).width*1.08);const tot=ws.reduce((a,b)=>a+b,0)+16*(ws.length-1);let xx=540-tot/2;const per=c.dur/Math.max(1,ws.length);
    x.textBaseline='middle';x.textAlign='center';x.globalAlpha=cl(c.lt/.12);c.tk.forEach((o,i)=>{const act=c.lt>=i*per&&c.lt<(i+1)*per,past=c.lt>=(i+1)*per;x.save();x.translate(xx+ws[i]/2,1400);const s=act?1.13:1;x.scale(s,s);
      x.shadowColor=act?'rgba(255,190,80,.9)':'rgba(0,0,0,.8)';x.shadowBlur=act?24:10;x.lineJoin='round';x.strokeStyle='rgba(50,14,6,.92)';x.lineWidth=12;x.strokeText(o.w,0,0);x.fillStyle=act?'#FFC94A':(past?'#fff':'rgba(255,255,255,.8)');x.fillText(o.w,0,0);x.restore();xx+=ws[i]+16});x.restore()},
   head(text,cx,cy,size,p,o){if(p<=0)return;x.save();x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';const up=(1-eo(cl(p)))*40;x.globalAlpha=cl(p*2);
    const g=x.createLinearGradient(0,cy-size/2,0,cy+size/2);g.addColorStop(0,'#fff3c4');g.addColorStop(1,'#e8a530');x.lineJoin='round';x.strokeStyle='rgba(60,16,6,.9)';x.lineWidth=size*.2;x.strokeText(text,cx,cy+up);x.shadowColor='rgba(255,170,60,.85)';x.shadowBlur=28;x.fillStyle=g;x.fillText(text,cx,cy+up);
    x.shadowBlur=0;x.strokeStyle='rgba(255,220,150,.8)';x.lineWidth=3;const tw=x.measureText(text).width*eo(cl(p));x.beginPath();x.moveTo(cx-tw/2,cy+size*.72+up);x.lineTo(cx+tw/2,cy+size*.72+up);x.stroke();x.restore()}},
 // field notebook: captions in dark glass box left-aligned, headline on a taped notebook card
 notebook:{cap(t){const c=capCur(t);if(!c)return;const size=54;x.save();x.font=F(800,size);const ws=c.tk.map(o=>x.measureText(o.w).width);const tot=ws.reduce((a,b)=>a+b,0)+16*(ws.length-1);const w=Math.min(900,tot+60);const sl=eo(cl(c.lt/.18));
    x.translate(-40*(1-sl),0);x.globalAlpha=sl;x.fillStyle='rgba(8,24,34,.72)';rr(70,1350,w,98,22);x.fill();x.strokeStyle='rgba(120,230,255,.6)';x.lineWidth=3;x.stroke();let xx=100;const per=c.dur/Math.max(1,ws.length);
    x.textBaseline='middle';x.textAlign='left';c.tk.forEach((o,i)=>{const on=c.lt>=i*per;x.fillStyle=o.k?'#7fe6ff':'#fff';x.globalAlpha=sl*(on?1:.45);x.fillText(o.w,xx,1402);if(on&&c.lt<(i+1)*per){x.fillStyle='#7fe6ff';x.fillRect(xx,1436,ws[i],5)}xx+=ws[i]+16});x.restore()},
   head(text,cx,cy,size,p,o){if(p<=0)return;x.save();x.font=F(800,size*.9);const tw=x.measureText(text).width,w=tw+size*1.2,h=size*1.55;const s=back(cl(p));x.translate(cx,cy);x.rotate(-.03);x.scale(s,s);
    shadowOn(14,8,.3);x.fillStyle='#fbf7ec';x.fillRect(-w/2,-h/2,w,h);shadowOff();x.strokeStyle='rgba(60,120,200,.25)';x.lineWidth=2;for(let i=1;i<4;i++){x.beginPath();x.moveTo(-w/2,-h/2+i*h/4);x.lineTo(w/2,-h/2+i*h/4);x.stroke()}
    x.fillStyle='rgba(230,200,120,.8)';[[-w/2+10,-h/2-8],[w/2-70,-h/2-8]].forEach(([a,b])=>{x.save();x.translate(a+30,b+8);x.rotate(.2);x.fillRect(-34,-12,68,24);x.restore()});x.fillStyle='#14306a';x.textAlign='center';x.textBaseline='middle';x.fillText(text,0,size*.06);x.restore();return w}},
 paper:null};
function useStyle(n,frame){const S=STY[n];if(S){captions=S.cap;tape=function(text,cx,cy,size,p,o){return S.head(text,cx,cy,size,p,o||{})}}FRAMEFX=frame||null}
function letterbox(a=1){x.fillStyle='#000';x.fillRect(0,0,W,70*a);x.fillRect(0,H-70*a,W,70*a)}
const _wm=watermark;watermark=function(){if(FRAMEFX)FRAMEFX();_wm()};
// ---------- realistic-proportion mythic/Indian characters on top of chars2 adult() (head centre = (210,95), canvas 420x1000) ----------
function crownG(g,cx,y,col='#e8b030'){sp(g,gg=>{gg.beginPath();gg.moveTo(cx-50,y-40);gg.lineTo(cx-46,y-92);gg.lineTo(cx-24,y-74);gg.lineTo(cx,y-118);gg.lineTo(cx+24,y-74);gg.lineTo(cx+46,y-92);gg.lineTo(cx+50,y-40);gg.quadraticCurveTo(cx,y-56,cx-50,y-40);gg.closePath()},col,{rim:4,shade:g2=>{g2.fillStyle='#c0392b';g2.beginPath();g2.arc(cx,y-74,7,0,6.28);g2.fill();g2.fillStyle='#2f8f6a';[[cx-30,y-56],[cx+30,y-56]].forEach(([a,b])=>{g2.beginPath();g2.arc(a,b,5,0,6.28);g2.fill()});g2.fillStyle='rgba(255,255,255,.35)';g2.fillRect(cx-48,y-52,96,5)}})}
function mous(g,cx,y,col='#2a1c14'){g.save();g.fillStyle=col;g.beginPath();g.moveTo(cx,y+30);g.quadraticCurveTo(cx-24,y+24,cx-38,y+40);g.quadraticCurveTo(cx-22,y+34,cx,y+38);g.quadraticCurveTo(cx+22,y+34,cx+38,y+40);g.quadraticCurveTo(cx+24,y+24,cx,y+30);g.fill();g.restore()}
function hero(o){const sk=o.skin||'#b9784a';const bare=o.bare!==false;
  return adult({skin:sk,skinDark:o.skinDark,expr:o.expr||'calm',look:o.look||0,top:bare?sk:o.top,sleeve:bare?sk:(o.sleeve||o.top),shortSleeve:!bare&&o.short,bottom:o.bottom||'#f2c14e',shoe:o.shoe||sk,armL:o.armL||'down',armR:o.armR||'down',
    hair:o.hair||HAIR.short('#1d1a1c'),brow:o.brow,old:o.old,female:o.female,saree:o.saree,border:o.border,pallu:o.pallu,
    topDeco:(g2,cx)=>{if(o.uttariya){g2.fillStyle=o.uttariya;g2.beginPath();g2.moveTo(cx+80,200);g2.lineTo(cx-70,520);g2.lineTo(cx-40,530);g2.lineTo(cx+90,240);g2.closePath();g2.fill()}
      if(o.sash){g2.fillStyle=o.sash;g2.fillRect(cx-80,500,160,30)}if(bare&&o.chest!==false){g2.strokeStyle='rgba(90,50,30,.25)';g2.lineWidth=3;g2.beginPath();g2.moveTo(cx-40,300);g2.quadraticCurveTo(cx-20,320,cx,300);g2.quadraticCurveTo(cx+20,320,cx+40,300);g2.stroke()}},
    front:(g,cx,hL,hR)=>{const y=95;if(o.moustache)mous(g,cx,y,o.moustache===true?'#2a1c14':o.moustache);
      if(o.necklace){for(let i=0;i<15;i++){const a=.45+i*(2.24/14);g.fillStyle=o.necklace==='mala'?(i%2?'#ff8c1a':'#ffd23f'):(i%3?'#f2c14e':'#c0392b');g.beginPath();g.arc(cx+Math.cos(a)*62,206+Math.sin(a)*70,o.necklace==='mala'?8:6,0,6.28);g.fill()}}
      if(o.armlet){g.fillStyle='#e8b030';[[cx-74,300],[cx+74,300]].forEach(([a,b])=>g.fillRect(a-14,b,28,9))}
      if(o.crown)crownG(g,cx,y,o.crown===true?'#e8b030':o.crown);if(o.feather){sp(g,gg=>{gg.beginPath();gg.moveTo(cx+24,y-100);gg.quadraticCurveTo(cx+70,y-170,cx+40,y-190);gg.quadraticCurveTo(cx+20,y-150,cx+16,y-100);gg.closePath()},'#2f8f6a',{rim:3,shade:g2=>{g2.fillStyle='#24308a';g2.beginPath();g2.arc(cx+40,y-160,9,0,6.28);g2.fill();g2.fillStyle='#e8b030';g2.beginPath();g2.arc(cx+40,y-160,4,0,6.28);g2.fill()}})}
      if(o.tilak){g.fillStyle='#d6402e';g.beginPath();g.ellipse(cx,y-26,4,9,0,0,6.28);g.fill()}
      if(o.item)o.item(g,hL,hR,cx)}})}
const ITEM={gada:(g,hL,hR)=>{const [x0,y0]=hR;sp(g,gg=>{gg.beginPath();gg.rect(x0-6,y0-160,12,200)},'#8a5a2b',{rim:3});sp(g,gg=>{gg.beginPath();gg.ellipse(x0,y0-190,42,52,0,0,6.28)},'#d9a43a',{rim:4,shade:g2=>{g2.strokeStyle='rgba(120,70,20,.5)';g2.lineWidth=3;for(let i=0;i<4;i++){g2.beginPath();g2.ellipse(x0,y0-190,42-i*2,52,0,-1.2+i*.6,-.9+i*.6);g2.stroke()}}})},
  bow:(g,hL,hR)=>{const [x0,y0]=hL;g.save();g.strokeStyle='#7a5230';g.lineWidth=9;g.beginPath();g.arc(x0-10,y0,120,-1.2,1.2);g.stroke();g.strokeStyle='#eee';g.lineWidth=2;g.beginPath();g.moveTo(x0-10+Math.cos(-1.2)*120,y0+Math.sin(-1.2)*120);g.lineTo(x0-10+Math.cos(1.2)*120,y0+Math.sin(1.2)*120);g.stroke();g.restore()},
  flute:(g,hL,hR)=>{g.save();g.strokeStyle='#8a5a2b';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(hL[0],hL[1]);g.lineTo(hR[0]+30,hR[1]);g.stroke();g.restore()},
  lantern:(g,hL,hR)=>{const [x0,y0]=hR;g.fillStyle='#2b2a30';g.fillRect(x0-14,y0+4,28,6);g.fillStyle='#ffd36b';g.fillRect(x0-12,y0+10,24,34);g.strokeStyle='#2b2a30';g.lineWidth=3;g.strokeRect(x0-12,y0+10,24,34)}};
// Hanuman ji: realistic proportions, vanara muzzle, crown, gada, tail
function hanumanArt(o={}){return hero({skin:'#d9744a',skinDark:'#b85a34',bottom:'#e8442a',sash:'#f2c14e',crown:'#e8b030',necklace:'mala',armlet:1,armR:o.armR||'hold',armL:o.armL||'down',hair:(g,cx,y)=>{},
  item:(g,hL,hR,cx)=>{const y=95;sp(g,gg=>{gg.beginPath();gg.ellipse(cx,y+30,34,26,0,0,6.28)},'#f3c9a0',{rim:3});g.fillStyle='#3a1c10';g.beginPath();g.ellipse(cx,y+20,9,6,0,0,6.28);g.fill();g.strokeStyle='#3a1c10';g.lineWidth=3;g.beginPath();g.arc(cx,y+34,12,.3,2.8);g.stroke();
    g.save();g.strokeStyle='#d9744a';g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(cx+60,520);g.bezierCurveTo(cx+200,560,cx+190,300,cx+150,240);g.stroke();g.restore();if(o.gada!==false)ITEM.gada(g,hL,hR)}})}
