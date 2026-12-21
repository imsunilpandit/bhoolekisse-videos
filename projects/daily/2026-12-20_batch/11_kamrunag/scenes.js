var BIGF=1,CAPY=1420;
// 11 Kamrunag lake (Mandi, Himachal) — gold offered to a mountain lake, never counted. trend26 "devotional doc".
// PALETTE: deep lake teal + offering gold + deodar green + pahadi mist blue. Signature: the glittering lake bed seen through the water; the naga hoods behind Kamrunag Dev.
TONE={warm:'rgba(255,200,120,.10)',shadow:'rgba(14,34,44,.24)',k:1};CAPC=['#FFC93C','#7FE3D0'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[18],OUTRO=P[41];
KEYW=['झील','सोने-चाँदी','अनगिनत','ख़ज़ाना!','गहने','सिक्के','डाल','अंदाज़ा','हिमाचल','मंडी','कमरुनाग','चौंतीस','बारिश','देवता','सोना,','सौंप','महाभारत','बर्बरीक','पांडवों','मन्नत','अर्पित','नाग','रखवाली','जून','मेला','छह','चढ़ाई'];
// Kullu cap (round pahadi topi with coloured band)
function kulluCap(col='#2e4a3a',band='#d8302a'){return (g,u,sp,rx,ry)=>{const y0=-ry*.5;g.beginPath();g.moveTo(-rx*1.08,y0+u*.04);g.lineTo(-rx*1.0,y0-u*.26);g.quadraticCurveTo(0,y0-u*.36,rx*1.0,y0-u*.26);g.lineTo(rx*1.08,y0+u*.04);g.quadraticCurveTo(0,y0-u*.04,-rx*1.08,y0+u*.04);g.closePath();
  const gr=g.createLinearGradient(-rx,0,rx,0);gr.addColorStop(0,shd(col,.2));gr.addColorStop(1,shd(col,-.3));g.fillStyle=gr;g.fill();
  g.fillStyle=band;g.beginPath();g.moveTo(-rx*1.07,y0+u*.0);g.quadraticCurveTo(0,y0-u*.09,rx*1.07,y0+u*.0);g.lineTo(rx*1.04,y0-u*.1);g.quadraticCurveTo(0,y0-u*.19,-rx*1.04,y0-u*.1);g.closePath();g.fill();
  g.fillStyle='#f0c030';for(let i=-3;i<=3;i++){g.beginPath();g.arc(i*rx*.28,y0-u*.06-Math.abs(i)*-.004*u,u*.018,0,6.28);g.fill()}}}
// pahadi head-scarf (dhatu)
function dhatu(col='#c8203a'){return (g,u,sp,rx,ry)=>{const y0=-ry*.35;g.beginPath();g.moveTo(-rx*1.12,y0+u*.1);g.bezierCurveTo(-rx*1.25,-ry*1.35,rx*1.25,-ry*1.35,rx*1.12,y0+u*.1);g.quadraticCurveTo(rx*.6,y0-u*.12,0,y0-u*.14);g.quadraticCurveTo(-rx*.6,y0-u*.12,-rx*1.12,y0+u*.1);g.closePath();
  const gr=g.createLinearGradient(0,-ry*1.2,0,y0);gr.addColorStop(0,shd(col,.2));gr.addColorStop(1,shd(col,-.2));g.fillStyle=gr;g.fill();g.strokeStyle='#f0c030';g.lineWidth=u*.018;g.beginPath();g.moveTo(-rx*1.08,y0+u*.06);g.quadraticCurveTo(0,y0-u*.2,rx*1.08,y0+u*.06);g.stroke()}}
const PAH=person({skin:'#c08a5e',top:'kurta',topCol:'#f0ebe0',bottom:'pants',botCol:'#e8e2d4',crown:kulluCap('#2e4a3a','#d8302a'),hair:RH.short('#16100c'),mous:'#16100c',shawl:'#7a4a2a',shoe:'#2a1c12'});
const PAHW=person({female:1,skin:'#d49a6e',top:'blouse',topCol:'#2a5a8a',bottom:'saree',botCol:'#6a2a4a',border:'#f0c030',pallu:'#8a3a5a',hair:RH.bun('#120e0c'),crown:dhatu('#c8203a'),necklace:'#e8c040',bangle:'#e8c040'});
const DEVS={skin:'#7aa0b8',build:1.12,top:'bare',bottom:'dhoti',botCol:'#e8a820',border:'#b81e2a',waist:'#d4a017',crown:mukut('#e0b020','#1a8a7a'),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4e3b0'};
const DEV=person(DEVS);
const BARB=person({skin:'#a8724a',build:1.15,top:'bare',bottom:'dhoti',botCol:'#8a1e1e',border:'#e0aa22',crown:mukut('#c8ccd6','#b0182a'),kundal:1,necklace:'#c9a227',armband:'#c9a227',hair:RH.short('#0e0a08'),mous:'#0e0a08',prop:PROP.bow});
const PAND=person({skin:'#9a6a46',top:'bare',bottom:'dhoti',botCol:'#e8d8b0',crown:mukut('#c9a227','#8a1e1e'),hair:RH.short('#0e0a08'),necklace:'#c9a227'});
const LV={};
function setup(){LV.p=LIVE(PAH,(lt,t)=>idle({rsh:.1,rel:.15,lsh:.1,lel:.15},t,1,.5));LV.po=LIVE(PAH,(lt,t)=>idle(smoothPose({},POSE.thali,ss((lt-.2)/.5)),t,2,.5));
  LV.pq=LIVE(PAH,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,3,.6));LV.pn=LIVE(PAH,(lt,t)=>idle(POSE.namaste,t,4,.5));
  LV.w=LIVE(PAHW,(lt,t)=>idle({rsh:.1,rel:.12,lsh:.1,lel:.12,head:.05},t,5,.5));LV.wn=LIVE(PAHW,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.2)/.6)),t,6,.5));
  LV.wo=LIVE(PAHW,(lt,t)=>idle(smoothPose(POSE.namaste,POSE.thali,ss((lt-.3)/.6)),t,7,.5));
  LV.d=LIVE(DEV,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.7)),t,8,.35));LV.ds=LIVE(DEV,(lt,t)=>idle(POSE.bless,t,9,.3));
  LV.b=LIVE(BARB,(lt,t)=>idle({rsh:.2,rel:.3,lsh:.35,lel:-.6,head:.06},t,10,.5));LV.pd=LIVE(PAND,(lt,t)=>idle(POSE.namaste,t,11,.4))}
// ---- world ----
function psky(m){skyV([['#1a2236','#2e3e5a','#5a6a84','#8a90a0'],['#5a7894','#8aa6bc','#c8d4dc','#e8e4d8'],['#2a3038','#4a525e','#6a727c','#8a9096'],['#3a5a8a','#7aa0c8','#d0dce8','#f4e8d0']][m])}
function hills(t,m=1,y=880){const dk=m==0||m==2?-.25:0;snowPeaks(y-120,shd('#7a8aa0',dk),'#eef2f6',3);ridge(y-40,90,2,shd('#3e5a52',dk),0,0);pineForest(y+10,shd('#1e3a2e',dk),26,4,.9);ridge(y+40,40,5,shd('#2a4a38',dk),0,0)}
function cloudsRain(t,a=1){cloudBank(t,300,'rgba(70,80,96,.85)',6,6);cloudBank(t,380,'rgba(96,106,122,.7)',5,9);if(a>0)rainFall(t,140,'rgba(200,215,235,'+(.35*a)+')')}
function lakeTop(t,top=960,m=1){const g=x.createLinearGradient(0,top,0,top+260);g.addColorStop(0,m==0?'#1e3a44':'#3a7a80');g.addColorStop(1,m==0?'#0e2028':'#1e4a54');x.fillStyle=g;x.beginPath();x.ellipse(540,top+130,820,150,0,0,6.28);x.fill();
  x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=3;for(let i=0;i<6;i++){const yy=top+40+i*32;x.beginPath();x.moveTo(120+i*30+Math.sin(t+i)*20,yy);x.lineTo(420+i*20,yy);x.moveTo(600-i*10,yy+10);x.lineTo(900-i*40+Math.sin(t*1.3+i)*20,yy+10);x.stroke()}
  x.save();x.globalAlpha=.5;sparkles(540,top+130,360,t,12,'#ffe7a0');x.restore()}
function shore(top=1160,col='#5a6a3a'){x.fillStyle=col;x.beginPath();x.moveTo(-300,H+300);x.lineTo(-300,top+60);x.quadraticCurveTo(540,top-30,1380,top+60);x.lineTo(1380,H+300);x.closePath();x.fill();
  x.fillStyle='rgba(0,0,0,.15)';for(let i=0;i<14;i++){x.beginPath();x.ellipse(hash(i)*1080,top+80+hash(i+3)*300,30+hash(i+1)*30,10,0,0,6.28);x.fill()}x.fillStyle='#8a8478';for(let i=0;i<10;i++){x.beginPath();x.ellipse(hash(i+9)*1080,top+40+hash(i+4)*30,24,12,0,0,6.28);x.fill()}}
function coin(cx,cy,r,t,i,col='#f0c030'){const sq=Math.abs(Math.cos(t*3+i));x.fillStyle=shd(col,-.25);x.beginPath();x.ellipse(cx,cy+2,r,r*Math.max(.25,sq),0,0,6.28);x.fill();x.fillStyle=col;x.beginPath();x.ellipse(cx,cy,r,r*Math.max(.25,sq),0,0,6.28);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.fillRect(cx-r*.4,cy-1,r*.5,2)}
function necklace(cx,cy,s,col='#e8b830'){x.strokeStyle=col;x.lineWidth=6*s;x.beginPath();x.arc(cx,cy,40*s,.2,Math.PI-.2);x.stroke();x.fillStyle='#c0182a';x.beginPath();x.arc(cx,cy+40*s,9*s,0,6.28);x.fill();x.fillStyle=col;for(let i=0;i<7;i++){const a=.3+i*.42;x.beginPath();x.arc(cx+Math.cos(a)*40*s,cy+Math.sin(a)*40*s,4.5*s,0,6.28);x.fill()}}
function bangle(cx,cy,s,col='#d8d8e0'){x.strokeStyle=col;x.lineWidth=7*s;x.beginPath();x.ellipse(cx,cy,30*s,12*s,0,0,6.28);x.stroke()}
function underwater(t,top=900,glow=0){const g=x.createLinearGradient(0,top,0,top+1400);g.addColorStop(0,'#2a6a72');g.addColorStop(.5,'#123a44');g.addColorStop(1,'#061a22');x.fillStyle=g;x.fillRect(-300,top,W+600,1600);
  x.save();x.globalCompositeOperation='screen';for(let i=0;i<6;i++){const px=100+i*180+Math.sin(t*.6+i)*30;const gg=x.createLinearGradient(px,top,px+120,top+900);gg.addColorStop(0,'rgba(180,240,230,.16)');gg.addColorStop(1,'rgba(180,240,230,0)');x.fillStyle=gg;x.beginPath();x.moveTo(px,top);x.lineTo(px+70,top);x.lineTo(px+200,top+900);x.lineTo(px+60,top+900);x.fill()}x.restore();
  x.strokeStyle='rgba(220,255,250,.5)';x.lineWidth=4;x.beginPath();for(let i=0;i<=24;i++)x.lineTo(i*50-60,top+Math.sin(i*.8+t*2)*6);x.stroke();
  if(glow>0)glowAt(540,top+700,520,'rgba(255,220,130,'+(.45*glow)+')')}
function bed(t,y=1500,rich=1){x.fillStyle='#1a2a24';x.beginPath();x.moveTo(-300,H+500);x.lineTo(-300,y);for(let i=0;i<=20;i++)x.lineTo(i*60-60,y-Math.sin(i*.9)*24-hash(i)*20);x.lineTo(1380,H+500);x.fill();
  const n=Math.floor(90*rich);for(let i=0;i<n;i++){const px=hash(i)*1100-10,py=y+10+hash(i+7)*hash(i+3)*260;coin(px,py,9+hash(i+2)*7,0,i,hash(i+5)>.7?'#d8dce4':'#f0c030')}
  for(let i=0;i<Math.floor(10*rich);i++){necklace(80+hash(i+40)*920,y+40+hash(i+41)*200,.8+hash(i+42)*.5,hash(i+43)>.5?'#e8b830':'#d8d8e0')}for(let i=0;i<Math.floor(12*rich);i++)bangle(60+hash(i+60)*960,y+30+hash(i+61)*220,.8,hash(i+62)>.5?'#e8b830':'#d8dce4');
  sparkles(540,y+120,520,t,18,'#fff3c4')}
function snakeBody(pts,w0,w1,col='#2e5a3a',band='#e0c060'){x.save();x.lineCap='round';x.lineJoin='round';const n=pts.length;
  for(let i=0;i<n-1;i++){const w=lerp(w0,w1,i/(n-1));x.strokeStyle=shd(col,-.25);x.lineWidth=w+6;x.beginPath();x.moveTo(pts[i][0],pts[i][1]+3);x.lineTo(pts[i+1][0],pts[i+1][1]+3);x.stroke()}
  for(let i=0;i<n-1;i++){const w=lerp(w0,w1,i/(n-1));x.strokeStyle=(i%7==3)?band:col;x.lineWidth=w;x.beginPath();x.moveTo(pts[i][0],pts[i][1]);x.lineTo(pts[i+1][0],pts[i+1][1]);x.stroke()}x.restore()}
function hood(hx,hy,s,t,col='#2e5a3a'){x.save();x.translate(hx,hy);x.scale(s,s);const g0=x.createLinearGradient(-150,0,150,0);g0.addColorStop(0,shd(col,-.2));g0.addColorStop(.5,shd(col,.15));g0.addColorStop(1,shd(col,-.3));x.fillStyle=g0;x.beginPath();x.moveTo(0,-100);x.bezierCurveTo(-160,-70,-150,120,-34,240);x.lineTo(34,240);x.bezierCurveTo(150,120,160,-70,0,-100);x.fill();
  x.fillStyle='rgba(240,220,150,.85)';x.beginPath();x.moveTo(0,-20);x.bezierCurveTo(-70,0,-60,150,-22,236);x.lineTo(22,236);x.bezierCurveTo(60,150,70,0,0,-20);x.fill();
  x.fillStyle=shd(col,.1);x.beginPath();x.moveTo(0,-150);x.bezierCurveTo(-62,-150,-66,-90,-44,-52);x.quadraticCurveTo(-26,-24,0,-20);x.quadraticCurveTo(26,-24,44,-52);x.bezierCurveTo(66,-90,62,-150,0,-150);x.fill();
  for(const sx of[-1,1]){x.fillStyle='#f0d870';x.beginPath();x.ellipse(sx*34,-84,12,11,0,0,6.28);x.fill();x.fillStyle='#120c06';x.beginPath();x.ellipse(sx*34,-84,6,9,0,0,6.28);x.fill()}x.restore()}
function nagaUp(cx,by,s,t,ph=0,flip=1){const h=420*s,sw=Math.sin(t*1.3+ph)*14*s,pts=[];for(let i=0;i<=50;i++){const a=i/50*Math.PI*3,r=(170-i*1.8)*s;pts.push([cx+Math.cos(a)*r*flip,by-26*s+Math.sin(a)*r*.32])}
  const [ax,ay]=pts[pts.length-1];for(let i=1;i<=22;i++){const k=i/22;pts.push([lerp(ax,cx,k)+Math.sin(k*3.1)*44*s*flip+sw*k,ay-h*k])}snakeBody(pts,14*s,50*s);hood(cx+sw,by-26*s-h-36*s,s*.8,t)}
// Kamrunag Dev: glow + five-hood naga canopy behind, then the figure
function devFig(L,lt,t,cx,feet,h,a=1){const [c2,f2,h2]=bigT(cx,feet,h);const hy=f2-h2*.83;x.save();x.globalAlpha=a;glowAt(c2,hy,h2*.55,'rgba(255,225,140,.55)');x.strokeStyle='rgba(255,230,160,.8)';x.lineWidth=h2*.008;x.beginPath();x.arc(c2,hy,h2*.17,0,6.28);x.stroke();
  for(const i of [0,4,1,3,2]){const a2=-Math.PI/2+(i-2)*.5;hood(c2+Math.cos(a2)*h2*.2,hy+Math.sin(a2)*h2*.2+h2*.1,h2*.00062*(i==2?1.12:1),t,'#1e4a3a')}x.restore();putLive(L,lt,t,cx,feet,h,a)}
function devFigSmall(L,lt,t,cx,feet,h,a=1){const hy=feet-h*.83;x.save();x.globalAlpha=a;glowAt(cx,hy,h*.6,'rgba(255,225,140,.55)');for(const i of [0,4,1,3,2]){const a2=-Math.PI/2+(i-2)*.5;hood(cx+Math.cos(a2)*h*.2,hy+Math.sin(a2)*h*.2+h*.1,h*.00062*(i==2?1.12:1),t,'#1e4a3a')}x.restore();putLive(L,lt,t,cx,feet,h,a)}
function stonePlinth(cx,by,w){x.fillStyle='#6a665e';rr(cx-w/2,by-40,w,60,10);x.fill();x.fillStyle='#8a867c';x.fillRect(cx-w/2+10,by-40,w-20,10)}
function spinNum(cx,cy,size,lt){const f=Math.floor(lt*14);let s='';for(let i=0;i<7;i++)s+=Math.floor(hash(f*7+i)*10);x.save();x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(10,20,26,.7)';const tw=x.measureText('₹ '+s).width;rr(cx-tw/2-30,cy-size*.75,tw+60,size*1.5,size*.3);x.fill();x.fillStyle=CAPC[0];x.fillText('₹ '+s,cx,cy+size*.06);x.restore()}
function scroll(cx,cy,w,h,p,fn){if(p<=0)return;const k=ss(p);x.save();x.translate(cx,cy);const ww=w*k;x.fillStyle='#efe0bc';x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=20;x.fillRect(-ww/2,-h/2,ww,h);x.shadowBlur=0;x.strokeStyle='#a0703a';x.lineWidth=5;x.strokeRect(-ww/2+14,-h/2+14,ww-28,h-28);
  x.fillStyle='#7a4a1e';for(const sx of[-1,1]){rr(sx*ww/2-16,-h/2-24,32,h+48,14);x.fill()}x.beginPath();x.rect(-ww/2+16,-h/2+16,ww-32,h-32);x.clip();if(k>.6)fn(k);x.restore()}
function drum(cx,cy,s,t){x.save();x.translate(cx,cy+Math.abs(Math.sin(t*8))*-6);x.scale(s,s);x.fillStyle='#a0502a';x.beginPath();x.ellipse(0,0,50,26,0,0,6.28);x.fill();x.fillRect(-50,0,100,60);x.fillStyle='#f0e0c0';x.beginPath();x.ellipse(0,0,46,22,0,0,6.28);x.fill();x.restore()}
function flags(t,y){const cols=['#d8302a','#f0c030','#2a8a4a','#2a5aa8','#f0f0f0'];x.strokeStyle='rgba(60,40,30,.8)';x.lineWidth=3;x.beginPath();x.moveTo(-20,y);x.quadraticCurveTo(540,y+80,1100,y);x.stroke();for(let i=0;i<16;i++){const k=i/15,px=-20+k*1120,py=y+80*4*k*(1-k)*.5*2;x.fillStyle=cols[i%5];x.beginPath();x.moveTo(px-18,py);x.lineTo(px+18,py);x.lineTo(px+Math.sin(t*3+i)*4,py+44);x.fill()}}
function crowd(t,y,n=26){for(let i=0;i<n;i++){const px=40+hash(i)*1000,py=y+hash(i+3)*60,sc=.8+hash(i+5)*.4;x.fillStyle=['#f0ebe0','#2a5a8a','#6a2a4a','#7a4a2a'][i%4];x.fillRect(px-10*sc,py-44*sc,20*sc,44*sc);x.fillStyle='#c08a5e';x.beginPath();x.arc(px,py-52*sc,8*sc,0,6.28);x.fill();x.fillStyle=i%2?'#2e4a3a':'#c8203a';x.beginPath();x.arc(px,py-56*sc,8.5*sc,Math.PI,0);x.fill()}}
function lakeWorld(t,m=1,o={}){psky(m);if(o.rain)cloudsRain(t,o.rain);hills(t,m,880);lakeTop(t,940,m);if(o.temple!==0)himTemple(o.tx??860,1010,o.ts??.55);shore(1160,m==0?'#3a4a2a':'#5a6a3a')}
// ---- scenes ----
function S1(lt,t){const T=R(3),dv=ss((lt-R(1)+.3)/1.4);x.save();const s=lerp(1.0,1.1,dv),cy=lerp(820,1520,dv);x.translate(540,960);x.scale(s,s);x.translate(-540,-cy);
  psky(0);hills(t,0,880);underwater(t,1000,dv*.4);bed(t,1640,1);x.fillStyle='rgba(20,40,48,.6)';x.fillRect(-300,1000,W+600,8);
  for(let i=0;i<6;i++){const k=((lt*.35+hash(i))%1),px=200+hash(i+2)*680+Math.sin(lt*2+i)*30,py=1000+k*640;i%3==0?necklace(px,py,.7):coin(px,py,14,t,i)}x.restore();
  if(lt>R(2)-.1){spinNum(540,470,74,lt);stamp('अनगिनत!',540,640,92,(lt-R(2)-.3)/.8,'#E23B3B')}tape(lt<R(1)?'एक झील…':(lt<R(2)?'तलहटी में…':'सोने-चाँदी का ख़ज़ाना!'),540,250,lt<R(2)?72:64,cl(lt/.25))}
function S2(lt,t){const T=R(6)-R(3),b4=R(4)-R(3),b5=R(5)-R(3);kb(lt,T,1.0,1.06,540,960,540,930,()=>{lakeWorld(t,1,{temple:0});putLive(LV.po,lt,t,330,1500,460,1);putLive(LV.wn,lt,t,820,1500,430,1);
    const [hx,hy]=handPos(LV.po,330,1500,460,1);for(let i=0;i<4;i++){const k=((lt-b4)*.9-i*.25);if(k>0&&k<1){const px=lerp(hx,620+i*40,k),py=lerp(hy,1060,k)-Math.sin(k*Math.PI)*160;i%2?coin(px,py,16,t,i):bangle(px,py,1)}if(k>=1&&k<1.6){x.strokeStyle='rgba(255,255,255,'+(1.6-k)+')';x.lineWidth=4;x.beginPath();x.ellipse(620+i*40,1060,(k-1)*120,(k-1)*28,0,0,6.28);x.stroke()}}});
  if(lt>b4){chip('गहने',360,460,54,(lt-b4)/.3,'#FFC93C');chip('सिक्के',700,460,54,(lt-b4-.3)/.3,'#d8dce4')}tape(lt<b5?'भक्त ख़ुद…':'पानी में डाल देते हैं!',540,250,66,cl(lt/.25))}
function S3(lt,t){const b7=R(7)-R(6);kb(lt,R(8)-R(6),1.12,1.0,540,1500,540,1400,()=>{underwater(t,700,.5);bed(t,1380,1.2)});spinNum(540,520,80,lt);qmarks(lt,[[880,720,.15],[200,780,-.12]]);
  if(lt>b7)lab('आज तक कोई गिनती नहीं',540,660,52,(lt-b7)/.4,CAPC[1]);tape(lt<b7?'कितना ख़ज़ाना?':'कोई अंदाज़ा नहीं!',540,250,72,cl(lt/.25))}
function S4(lt,t){const b9=R(9)-R(8),b10=R(10)-R(8);if(lt<b9){psky(3);x.fillStyle='rgba(8,20,30,.6)';x.fillRect(0,0,W,H);indiaMap(540,880,700,lt/.9,[.37,.18],'मंडी • हिमाचल');tape('हिमाचल • मंडी',540,250,74,cl(lt/.25));return}
  const l=lt-b9;kb(l,R(11)-R(9),1.2,1.0,700,960,540,980,()=>lakeWorld(t,1,{tx:820,ts:.7}));tape('कमरुनाग झील',540,250,76,cl(l/.25));if(lt>b10){countTo(3334,' मीटर',540,460,104,(lt-b10)/1.6,CAPC[0]);lab('ऊँचाई',540,580,48,(lt-b10)/.4,'#F6E7C8')}}
function S5(lt,t){const b12=R(12)-R(11),b13=R(13)-R(11),b14=R(14)-R(11);kb(lt,R(16)-R(11),1.0,1.06,540,960,540,920,()=>{psky(2);cloudsRain(t,lt>b13?1:.3);hills(t,2,880);lakeTop(t,940,0);shore(1160,'#3a4a2a');stonePlinth(540,bigT(540,1500,480)[1]+20,560);devFig(LV.d,lt,t,540,1500,480,ss(lt/.6))});
  if(lt>b13&&lt<b13+.12){x.fillStyle='rgba(230,240,255,.35)';x.fillRect(0,0,W,H)}if(lt>b13)boltPath(160,120,240,560,7,5,Math.max(0,1-(lt-b13)/.4));
  if(lt>b12)lab('कमरुनाग देव',540,440,66,(lt-b12)/.35,CAPC[0]);if(lt>b13)factCard('☁','बारिश के देवता',540,560,(lt-b13)/.4,44);tape(lt<b14?'कहते हैं…':'ये झील उन्हीं की है',540,250,68,cl(lt/.25))}
function S6(lt,t){cam(1.0+.06*ss(lt/3),540,940,()=>{lakeWorld(t,1,{tx:880,ts:.5});putLive(LV.pq,lt,t,460,1500,560,1)});qmarks(lt,[[860,620,.15],[170,680,-.12]]);tape(lt<R(17)-R(16)?'तो लोग अपना सोना…':'झील को क्यों सौंपते हैं?',540,250,62,cl(lt/.25))}
function S7(lt,t){const b19=R(19)-R(18);cam(1.0+.04*ss(lt/3),540,960,()=>{lakeWorld(t,0,{tx:860,ts:.5});putLive(LV.wn,lt,t,780,1500,440,1)});
  scroll(400,560,560,330,(lt-b19+.2)/.6,k=>{x.font=F(800,64);x.textAlign='center';x.fillStyle='#7a2a10';x.fillText('महाभारत',0,-80);x.strokeStyle='#5a3414';x.lineWidth=9;x.beginPath();x.arc(-150,20,62,-1.25,1.25);x.stroke();x.strokeStyle='#7a5a3a';x.lineWidth=3;x.beginPath();x.moveTo(-150+62*Math.cos(-1.25),20+62*Math.sin(-1.25));x.lineTo(-150+62*Math.cos(1.25),20+62*Math.sin(1.25));x.stroke();
    x.strokeStyle='#3a2010';x.lineWidth=5;x.beginPath();x.moveTo(-140,20);x.lineTo(150,20);x.stroke();x.fillStyle='#3a2010';x.beginPath();x.moveTo(168,20);x.lineTo(146,8);x.lineTo(146,32);x.fill();x.font=F(800,42);x.fillStyle='#5a2a10';x.fillText('बर्बरीक • पांडव',0,115)});
  tape(lt<b19?'क्योंकि जवाब…':'महाभारत की कहानी में',540,250,66,cl(lt/.25))}
function S8(lt,t){const b21=R(21)-R(20);kb(lt,R(23)-R(20),1.08,1.0,540,960,540,1000,()=>{lakeWorld(t,1,{tx:540,ts:.6});putLive(LV.p,lt,t,230,1500,430,1);putLive(LV.wn,lt,t,860,1500,410,1)});
  if(lt>.3&&lt<b21)chip('आपका जवाब?',540,470,58,(lt-.3)/.3,'#FFC93C');if(lt>b21)chip('पहाड़ी देव किस्से',540,470,54,(lt-b21)/.3,'#7FE3D0');tape(lt<b21?'जवाब कमेंट करें':'सब्सक्राइब करें',540,250,70,cl(lt/.25))}
function S9(lt,t){const b25=R(25)-R(23),b26=R(26)-R(23),b27=R(27)-R(23);
  if(lt<b26){cam(1.0+.05*ss(lt/3),540,960,()=>{psky(3);hills(t,1,900);x.fillStyle='#7a6a4a';x.fillRect(-300,1180,W+600,900);putLive(LV.b,lt,t,540,1500,560,1)});x.save();x.globalAlpha=.25;x.fillStyle='#e8d8b0';x.fillRect(0,0,W,H);x.restore();
    if(lt>b25-.2)lab('वीर बर्बरीक',540,460,70,(lt-b25+.2)/.35,CAPC[0]);tape(lt<b25?'कमरुनाग का नाता…':'महाभारत के बर्बरीक से',540,250,64,cl(lt/.25));return}
  const l=lt-b26;cam(1.0+.04*ss(l/2),540,980,()=>{psky(1);hills(t,1,880);lakeTop(t,940,1);shore(1160);stonePlinth(540,1180,260);devFigSmall(LV.ds,l,t,540,1170,420,1);x.save();x.filter='brightness(.32) sepia(.6)';for(let i=0;i<5;i++){const px=[95,215,335,750,875][i];putLive(LV.pd,l,t,px,1340,300,ss((l-i*.12)/.4))}x.restore()});
  if(lt>b27)factCard('1','पांडवों ने भी पूजा की',540,440,(lt-b27)/.4,46);tape('पांडवों ने भी…',540,250,72,cl(l/.25))}
function S10(lt,t){const b29=R(29)-R(28),b30=R(30)-R(28),T=R(32)-R(28);kb(lt,T,1.0,1.06,540,960,540,940,()=>{lakeWorld(t,1,{tx:880,ts:.5});const gl=lt>b29?ss((lt-b29)/.6):0;if(gl>0)glowAt(400,900,420*gl,'rgba(255,225,140,.5)');putLive(lt<b30?LV.wn:LV.wo,lt<b30?lt:lt-b30,t,380,1500,480,1);
    if(lt>b30){const [hx,hy]=handPos(LV.wo,380,1500,480,1);const k=cl((lt-b30-.6)/1.0);if(k<1){necklace(lerp(hx,720,k),lerp(hy,1050,k)-Math.sin(k*Math.PI)*180,1)}else{x.strokeStyle='rgba(255,255,255,'+Math.max(0,1-(lt-b30-1.6))+')';x.lineWidth=4;x.beginPath();x.ellipse(720,1060,(lt-b30-1.6)*140,(lt-b30-1.6)*30,0,0,6.28);x.stroke()}}});
  if(lt>b29)chip('मन्नत पूरी ✓',540,460,56,(lt-b29)/.3,'#7FE3D0');if(lt>b30)factCard('2','सोना-चाँदी झील को अर्पित',540,580,(lt-b30)/.4,42);tape(lt<b29?'मान्यता है…':'मन्नत पूरी होने पर',540,250,70,cl(lt/.25))}
function S11(lt,t){const b33=R(33)-R(32),b34=R(34)-R(32),T=R(36)-R(32);const gl=lt>b33?ss((lt-b33)/1.0):0;kb(lt,T,1.0,1.05,540,1100,540,1160,()=>{underwater(t,500,gl);bed(t,1400,1);
    const k=cl(lt/2.2);necklace(540+Math.sin(lt*3)*30,lerp(560,1350,k),1.2);if(lt>b34){const a=ss((lt-b34)/.8);x.save();x.globalAlpha=a;nagaUp(230,1560,.85,t,0,1);nagaUp(860,1560,.85,t,2,-1);x.restore()}});
  if(lt>b33)lab('सीधे देवता तक',540,460,56,(lt-b33)/.4,CAPC[0]);if(lt>b34)factCard('3','नाग देवता रखवाली करते हैं',540,580,(lt-b34)/.4,40);tape(lt<b34?'कहते हैं ये चढ़ावा…':'नाग देवता • रखवाले',540,250,64,cl(lt/.25))}
function S12(lt,t){kb(lt,R(38)-R(36),1.0,1.05,540,960,540,940,()=>{psky(3);hills(t,1,880);lakeTop(t,940,1);himTemple(540,1010,.5);shore(1160);flags(t,620);crowd(t,1220,30);drum(140,1240,1,t);drum(940,1250,1,t);putLive(LV.pn,lt,t,280,1500,420,1);putLive(LV.wn,lt,t,820,1500,400,1)});
  factCard('14','जून • हर साल मेला',540,450,(lt-.2)/.4,46);tape('बड़ा मेला',540,250,76,cl(lt/.25))}
function S13(lt,t){const b39=R(39)-R(38),b40=R(40)-R(38);if(lt<b39){psky(3);snowPeaks(900,'#6a7a90','#eef2f6',3);x.fillStyle='#4a6a3a';x.beginPath();x.moveTo(-100,1920);x.lineTo(-100,1500);x.lineTo(540,560);x.lineTo(1180,1500);x.lineTo(1180,1920);x.fill();pineForest(1500,'#1e3a2e',20,7,.8);
    const pts=[[200,1450],[760,1300],[340,1150],[700,1000],[440,860],[600,720]],k=cl(lt/(b39-.2));x.strokeStyle='#e8d8a8';x.lineWidth=12;x.setLineDash([22,16]);x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.setLineDash([]);
    const seg=k*5,si=Math.min(4,Math.floor(seg)),sf=seg-si;const px=lerp(pts[si][0],pts[si+1][0],sf),py=lerp(pts[si][1],pts[si+1][1],sf);x.fillStyle='#d8302a';x.beginPath();x.arc(px,py,16,0,6.28);x.fill();x.strokeStyle='#fff';x.lineWidth=4;x.stroke();
    countTo(6,' किमी',540,470,110,lt/1.4,CAPC[0]);tape('खड़ी चढ़ाई',540,250,76,cl(lt/.25));return}
  const l=lt-b39;kb(l,2.6,1.15,1.0,540,900,540,960,()=>{lakeWorld(t,1,{tx:880,ts:.5});putLive(LV.p,l,t,300,1500,440,1)});tape(lt<b40?'ये झील दिखती है':'पता था?',540,250,72,cl(l/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{lakeWorld(t,1,{temple:0});stonePlinth(540,1180,240);devFigSmall(LV.ds,9,t,540,1170,380,1);putLive(LV.pn,9,t,220,1500,410,1);putLive(LV.wn,9,t,860,1500,400,1)},{cmt:'जय कमरुनाग',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(41)})}
function cam(s,cx,cy,draw){x.save();x.translate(540,960);x.scale(s,s);x.translate(-cx,-cy);draw();x.restore()}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'whip',d:.4},{at:R(6),f:S3,tr:'match',d:.5},{at:R(8),f:S4,tr:'leak',d:.5},{at:R(11),f:S5,tr:'dip',d:.5},{at:R(16),f:S6,tr:'push',d:.5},{at:R(18),f:S7,tr:'iris2',d:.6},{at:R(20),f:S8,tr:'whip',d:.4},
  {at:R(23),f:S9,tr:'fade',d:.6},{at:R(28),f:S10,tr:'leak',d:.5},{at:R(32),f:S11,tr:'match',d:.5},{at:R(36),f:S12,tr:'whip',d:.4},{at:R(38),f:S13,tr:'push',d:.5},{at:R(41),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'drone',.45);ev(.05,'water',.45);ev(R(1),'riser',.4);ev(R(2),'boom',.6);ev(R(2)+.1,'sparkle',.5);ev(R(2)+.3,'stamp',.5);ev(R(3)-.3,'whoosh',.4);ev(R(4),'pop',.4);ev(R(4)+.6,'splash',.45);ev(R(5),'hit',.55);
  ev(R(6)-.2,'whoosh',.35);ev(R(6),'tick',.4);ev(R(7),'hit',.55);ev(R(8)-.3,'whoosh',.35);ev(R(8)+.4,'pop',.4);ev(R(9),'wind',.35);ev(R(10),'riser',.4);ev(R(10)+1.6,'hit',.5);ev(R(11)-.3,'whoosh',.3);ev(R(12),'bell',.45);ev(R(13),'thunder',.55);ev(R(13),'boom',.5);
  ev(R(15),'shankh',.4);ev(R(16)-.3,'whoosh',.35);ev(R(17),'riser',.45);ev(R(18),'hit',.55);ev(R(19),'scribble',.4);ev(R(20)-.25,'whoosh',.4);ev(R(21),'pop',.4);ev(R(23)-.3,'whoosh',.3);ev(R(23),'swell',.45);ev(R(25),'boom',.6);ev(R(26),'bell',.45);ev(R(27),'pop',.4);
  ev(R(28)-.3,'whoosh',.35);ev(R(29),'sparkle',.45);ev(R(30),'hit',.5);ev(R(31),'splash',.45);ev(R(32)-.2,'whoosh',.35);ev(R(32),'water',.4);ev(R(33),'swell',.45);ev(R(34),'hit',.6);ev(R(35),'boom',.5);ev(R(36)-.25,'whoosh',.4);ev(R(36)+.2,'drum',.5);ev(R(37),'bell',.4);
  ev(R(38)-.3,'whoosh',.35);ev(R(38)+.2,'tick',.4);ev(R(39),'hit',.5);ev(R(40),'pop',.4);outroHumanEv(R(41),{c:.5})}
