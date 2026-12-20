var BIGF=1,CAPY=1420;
// 18 Ornate flying snake, Western Ghats — trend26 "nature-physics doc". PALETTE: canopy green + tile terracotta + sky cyan, snake lime with black bars and orange spots. Signature: the S-wave glide line.
TONE={warm:'rgba(255,210,130,.10)',shadow:'rgba(10,40,40,.22)',k:1};CAPC=['#B8F04A','#FF9A3A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[21],OUTRO=P[37];
KEYW=['साँप,','छलाँग','उड़ता','पंख,','तीस','मीटर','दिशा','पश्चिमी','उड़ने','ऑर्नेट','एक','खपरैल','पसलियों','पसलियाँ','पेट','चपटे','रिबन','तश्तरी!','दाएँ-बाएँ','संतुलन','लुढ़ककर','भारत'];
const VM=person({skin:'#8a5a3a',top:'kurta',topCol:'#e8e0c8',bottom:'dhoti',botCol:'#f0ece0',mous:'#14100c',hair:RH.short('#14100c'),shawl:'#c8402a'});
const VW=person({female:1,skin:'#9a6a46',top:'blouse',topCol:'#2a6a4a',bottom:'saree',botCol:'#e0a020',border:'#a02a2a',pallu:'#e0a020',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1});
const SCI=person({female:1,skin:'#b88a62',top:'kurta',topCol:'#f0f0ea',bottom:'pants',botCol:'#3a4250',hair:RH.bun('#2a1a10'),hairBack:RH.bunBack('#2a1a10'),shoe:'#2a2a30'});
const LV={};
function setup(){LV.ms=LIVE(VM,(lt,t)=>idle({rsh:.2,rel:.1,lsh:.2,lel:.1,head:.04},t,1,.6));LV.mq=LIVE(VM,(lt,t)=>idle({rsh:.35,rel:-2.4,lsh:.15,lel:.1,head:.1},t,2,.6));LV.mu=LIVE(VM,(lt,t)=>idle(smoothPose({},{lsh:.45,lel:1.7,rsh:.12,rel:.1,head:-.08},ss((lt-.3)/.5)),t,3,.5));
  LV.ws=LIVE(VW,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.15,lel:.1,head:-.05},t,4,.6));LV.wn=LIVE(VW,(lt,t)=>idle(POSE.namaste,t,5,.5));LV.wu=LIVE(VW,(lt,t)=>idle(smoothPose({},{rsh:.45,rel:1.7,lsh:.12,lel:.1,head:.08},ss((lt-.3)/.5)),t,6,.5));
  LV.sp=LIVE(SCI,(lt,t)=>idle(smoothPose({},{lsh:.45,lel:1.7,rsh:.12,rel:.1},ss((lt-.3)/.5)),t,7,.5));LV.ss=LIVE(SCI,(lt,t)=>idle({rsh:.35,rel:-2.3,lsh:.35,lel:-2.3},t,8,.5))}
// ---- world ----
function ghats(t,dusk=0){skyV(dusk?['#2a3a5a','#c87a4a','#f0c070']:['#5ab0d8','#a8d8e8','#e8f0d8']);glowAt(800,420,380,'rgba(255,250,220,.4)');
  ridge(1000,90,4,'#6a9a7a');ridge(1100,70,7,'#4a7a5a');for(let i=0;i<10;i++){x.fillStyle=shd('#2e5a34',hash(i)*.2-.1);x.beginPath();x.ellipse(hash(i+1)*W,1120+hash(i+3)*60,150,90,0,0,6.28);x.fill()}
  x.fillStyle='#5a7a3a';x.fillRect(-300,1260,W+600,900);for(let i=0;i<40;i++){x.fillStyle='rgba(30,60,20,.35)';x.fillRect(hash(i)*W,1280+hash(i+5)*600,6,24)}motes(t,12,'rgba(255,255,220,')}
function tree(cx,by,s,flip=1){x.save();x.translate(cx,by);x.scale(s*flip,s);x.fillStyle='#4a3424';x.beginPath();x.moveTo(-40,0);x.lineTo(-26,-900);x.lineTo(26,-900);x.lineTo(40,0);x.fill();
  x.strokeStyle='#4a3424';x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(0,-640);x.quadraticCurveTo(120,-700,260,-690);x.stroke();
  for(let i=0;i<7;i++){x.fillStyle=shd('#2e6a30',hash(i)*.25-.1);x.beginPath();x.ellipse(-60+hash(i+1)*180,-900-hash(i+2)*160,150,100,0,0,6.28);x.fill()}x.restore()}
// snake body along pts (tail->head). w = max width, flat 0..1 widens and shows ribbon
function sBody(pts,w,flat=0){x.save();x.lineCap='round';x.lineJoin='round';const n=pts.length;const W2=w*(1+.7*flat);
  for(let i=0;i<n-1;i++){const k=i/(n-1),ww=W2*(.25+.75*Math.min(1,k*2.2))*(k>.95?.85:1);x.strokeStyle='#1a2a10';x.lineWidth=ww+5;x.beginPath();x.moveTo(pts[i][0],pts[i][1]);x.lineTo(pts[i+1][0],pts[i+1][1]);x.stroke()}
  for(let i=0;i<n-1;i++){const k=i/(n-1),ww=W2*(.25+.75*Math.min(1,k*2.2))*(k>.95?.85:1);x.strokeStyle=(i%5==2)?'#1e2a12':'#9ad83a';x.lineWidth=ww;x.beginPath();x.moveTo(pts[i][0],pts[i][1]);x.lineTo(pts[i+1][0],pts[i+1][1]);x.stroke();
    if(i%5==0){x.fillStyle='#ff8a2a';x.beginPath();x.arc(pts[i][0],pts[i][1],ww*.22,0,6.28);x.fill()}}
  if(flat>0){x.strokeStyle='rgba(255,255,200,'+(.35*flat)+')';x.lineWidth=W2*.18;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]-W2*.25):x.moveTo(p[0],p[1]-W2*.25));x.stroke()}x.restore()}
function sHead(hx,hy,ang,s,t,mood=0){x.save();x.translate(hx,hy);x.rotate(ang);x.scale(s,s);x.fillStyle='#8ac832';x.beginPath();x.ellipse(14,0,40,26,0,0,6.28);x.fill();x.fillStyle='#1e2a12';x.beginPath();x.ellipse(0,0,10,24,0,0,6.28);x.fill();
  const bl=((t*.33)%1)>.965?.15:1;for(const sy of[-1,1]){x.fillStyle='#fff8d0';x.beginPath();x.ellipse(24,sy*14,11,9*bl,0,0,6.28);x.fill();x.fillStyle='#111';x.beginPath();x.arc(27,sy*14,5*bl,0,6.28);x.fill()}
  x.strokeStyle='#1e2a12';x.lineWidth=3;x.beginPath();x.moveTo(36,-6);x.quadraticCurveTo(50,0,36,6);x.stroke();if(Math.sin(t*8)>.5){x.strokeStyle='#d0303a';x.lineWidth=3;x.beginPath();x.moveTo(52,0);x.lineTo(72,0);x.lineTo(80,-6);x.moveTo(72,0);x.lineTo(80,6);x.stroke()}x.restore()}
// gliding snake: head at (hx,hy) moving along ang; body trails with lateral S-wave
function glide(hx,hy,ang,len,amp,t,w=30,flat=1,ph=0){const pts=[];const ca=Math.cos(ang),sa=Math.sin(ang),N=60;for(let i=N;i>=0;i--){const u=i/N,d=u*len,lat=Math.sin(u*Math.PI*2.2-t*6+ph)*amp*Math.min(1,u*3);pts.push([hx-ca*d-sa*lat,hy-sa*d+ca*lat])}
  sBody(pts,w,flat);const [ax,ay]=pts[N-1],[bx,by]=pts[N];sHead(bx,by,Math.atan2(by-ay,bx-ax),w/30*1.1,t)}
// close-up portrait (front 3/4) with a clear face
function portrait(cx,cy,s,t,mood=0){x.save();x.translate(cx,cy);x.scale(s,s);const pts=[];for(let i=0;i<=50;i++){const u=i/50;pts.push([-420+u*400+Math.sin(u*8+t*1.5)*30,320-u*260+Math.sin(u*6)*40])}sBody(pts,70,0);
  const g=x.createRadialGradient(-20,-40,10,0,0,150);g.addColorStop(0,'#b8f04a');g.addColorStop(1,'#6aa82a');x.fillStyle=g;x.beginPath();x.moveTo(0,-120);x.bezierCurveTo(100,-120,118,-30,84,40);x.quadraticCurveTo(52,110,0,118);x.quadraticCurveTo(-52,110,-84,40);x.bezierCurveTo(-118,-30,-100,-120,0,-120);x.fill();x.fillStyle='rgba(30,42,18,.85)';x.beginPath();x.moveTo(-70,-100);x.quadraticCurveTo(0,-60,70,-100);x.quadraticCurveTo(0,-80,-70,-100);x.fill();
  x.strokeStyle='#1e2a12';x.lineWidth=10;x.beginPath();x.moveTo(-80,-70);x.quadraticCurveTo(0,-95,80,-70);x.stroke();x.fillStyle='#ff8a2a';x.beginPath();x.arc(0,-70,10,0,6.28);x.fill();
  const bl=((t*.33)%1)>.965?.15:1;for(const sx of[-1,1]){x.fillStyle='#fff8d0';x.beginPath();x.ellipse(sx*48,-10,26,24*bl,0,0,6.28);x.fill();x.fillStyle='#d8a020';x.beginPath();x.arc(sx*48+4,-8,16*bl,0,6.28);x.fill();x.fillStyle='#111';x.beginPath();x.arc(sx*48+5,-8,9*bl,0,6.28);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(sx*48,-15,5,0,6.28);x.fill();
    x.strokeStyle='#1e2a12';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(sx*24,-44+(mood?-6:0));x.lineTo(sx*72,-40-(mood?10:0));x.stroke()}
  x.fillStyle='#1e2a12';x.beginPath();x.arc(-12,52,4,0,6.28);x.arc(12,52,4,0,6.28);x.fill();x.strokeStyle='#1e2a12';x.lineWidth=4;x.beginPath();x.moveTo(-40,74);x.quadraticCurveTo(0,mood?70:90,40,74);x.stroke();
  if(Math.sin(t*6)>.6){x.strokeStyle='#d0303a';x.lineWidth=5;x.beginPath();x.moveTo(0,90);x.lineTo(0,130);x.lineTo(-10,142);x.moveTo(0,130);x.lineTo(10,142);x.stroke()}x.restore()}
function tileHouse(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(-300,-4,600,14);x.fillStyle='#e8d8b0';x.fillRect(-260,-300,520,300);x.fillStyle='#5a3a24';x.fillRect(-50,-200,100,200);x.fillStyle='#4a6a7a';x.fillRect(-210,-220,90,80);x.fillRect(120,-220,90,80);
  x.fillStyle='#b8502a';x.beginPath();x.moveTo(-330,-290);x.lineTo(0,-470);x.lineTo(330,-290);x.closePath();x.fill();x.strokeStyle='#8a3418';x.lineWidth=4;for(let r=0;r<6;r++){const y=-450+r*30,w=40+r*52;x.beginPath();x.moveTo(-w,y+20);x.lineTo(w,y+20);x.stroke();for(let c=-w;c<w;c+=26){x.beginPath();x.arc(c+13,y+20,13,Math.PI,0);x.stroke()}}x.restore()}
function crossSec(cx,cy,s,f,t){x.save();x.translate(cx,cy);x.scale(s,s);const w=lerp(100,230,f),h=lerp(100,72,f),bot=lerp(h*1.33,14,f);
  x.fillStyle='#9ad83a';x.beginPath();x.ellipse(0,0,w,h,0,Math.PI,0);x.quadraticCurveTo(0,bot,-w,0);x.closePath();x.fill();x.strokeStyle='#1e2a12';x.lineWidth=6;x.stroke();
  x.fillStyle='rgba(255,255,220,.25)';x.beginPath();x.ellipse(-w*.3,-h*.55,w*.35,h*.18,0,0,6.28);x.fill();
  x.strokeStyle='#f4ecd0';x.lineWidth=10;x.lineCap='round';for(const sx of[-1,1]){x.beginPath();x.moveTo(0,-h*.72);x.quadraticCurveTo(sx*w*.7,-h*.8,sx*w*.9,-h*.05);x.stroke()}x.fillStyle='#f4ecd0';x.beginPath();x.arc(0,-h*.72,15,0,6.28);x.fill();
  if(f>.15){x.globalAlpha=ss((f-.15)/.3);x.strokeStyle='#FF9A3A';x.lineWidth=7;for(const sx of[-1,1]){const ax=sx*(w+20);x.beginPath();x.moveTo(ax,-h*.3);x.lineTo(ax+sx*60,-h*.3);x.lineTo(ax+sx*40,-h*.3-16);x.moveTo(ax+sx*60,-h*.3);x.lineTo(ax+sx*40,-h*.3+16);x.stroke()}}
  if(f>.6){x.globalAlpha=ss((f-.6)/.3);x.strokeStyle='#FF9A3A';x.lineWidth=7;x.beginPath();x.moveTo(0,130);x.lineTo(0,40);x.lineTo(-14,58);x.moveTo(0,40);x.lineTo(14,58);x.stroke()}x.restore()}
function saucer(cx,cy,s,a){if(a<=0)return;x.save();x.globalAlpha=a;x.translate(cx,cy);x.scale(s,s);x.fillStyle='#c8d0d8';x.beginPath();x.ellipse(0,0,200,40,0,0,6.28);x.fill();x.fillStyle='#8ab0d0';x.beginPath();x.ellipse(0,-30,80,50,0,Math.PI,0);x.fill();x.fillStyle='#ffd04a';for(let i=-2;i<=2;i++){x.beginPath();x.arc(i*70,8,9,0,6.28);x.fill()}x.restore()}
function screen(cx,cy,w,h,lt,t){x.save();x.fillStyle='#1a2028';rr(cx-w/2,cy-h/2,w,h,16);x.fill();x.fillStyle='#0e1a22';rr(cx-w/2+16,cy-h/2+16,w-32,h-32,10);x.fill();x.strokeStyle='rgba(120,200,255,.25)';x.lineWidth=1;for(let i=1;i<8;i++){x.beginPath();x.moveTo(cx-w/2+16,cy-h/2+i*h/8);x.lineTo(cx+w/2-16,cy-h/2+i*h/8);x.stroke()}
  const pts=[];for(let i=0;i<=40;i++){const u=i/40;pts.push([cx-w/2+40+u*(w-80),cy+Math.sin(u*Math.PI*3-t*5)*h*.25])}x.strokeStyle='#B8F04A';x.lineWidth=6;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.fillStyle='#FF9A3A';pts.forEach((p,i)=>{if(i%5==0){x.beginPath();x.arc(p[0],p[1],7,0,6.28);x.fill()}});x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(3),j=R(1)-.1;kb(lt,T,1.1,1.0,540,1000,540,960,()=>{ghats(t);tree(170,1400,1.05,1);const k=cl((lt-j)/2.2);
    if(lt<j)glide(430,700,0,320,8,t,32,0);else glide(430+k*520,700+k*600,.75+Math.sin(t*2)*.05,360,46,t,32,ss(k*3))});
  tape(lt<R(1)?'ये साँप…':(lt<R(2)?'पेड़ से छलाँग!':'हवा में उड़ता है!'),540,250,66,cl(lt/.25))}
function S2(lt,t){const T=R(7)-R(3),c=R(6)-R(3);kb(lt,T,1.0,1.06,540,960,540,960,()=>{ghats(t);tree(110,1400,.9,1);tree(980,1400,.8,-1);const k=ss(lt/T);glide(260+k*560,620+k*520,.6,300,40,t,26,1)});
  chip('पंख ✗',330,420,56,lt/.3,'#fff','#111',-.04,ss((lt-.3)/.3));chip('पर ✗',730,420,56,(lt-(R(4)-R(3)))/.3,'#fff','#111',.04,ss((lt-(R(4)-R(3))-.3)/.3));
  x.save();x.globalAlpha=ss((lt-c)/.4);x.strokeStyle='#FF9A3A';x.lineWidth=8;x.setLineDash([18,12]);x.beginPath();x.moveTo(140,1210);x.lineTo(940,1210);x.stroke();x.setLineDash([]);x.restore();countTo(30,' मीटर तक',540,1160,90,(lt-c)/1.2,'#FF9A3A');tape('फिर भी…',540,250,62,cl((lt-(R(5)-R(3)))/.25))}
function S3(lt,t){const T=R(9)-R(7);kb(lt,T,1.0,1.08,540,900,560,880,()=>{ghats(t,1);const k=ss(lt/T);const ang=lerp(.5,-.35,ss((lt-.6)/1.2));const hx=200+k*600,hy=500+k*300-Math.max(0,k-.4)*300;glide(hx,hy,ang,300,40,t,28,1);
    x.save();x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=6;x.setLineDash([14,12]);x.beginPath();x.moveTo(120,420);x.quadraticCurveTo(560,900,960,560);x.stroke();x.restore()});
  tape('हवा में दिशा भी बदल लेता है!',540,250,56,cl(lt/.25),{fill:'#B8F04A'})}
function S4(lt,t){const b=R(10)-R(9),T=R(12)-R(9);if(lt<b){ghats(t,1);x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,0,W,H);indiaMap(540,880,680,lt/.6,[.3,.68],'पश्चिमी घाट');tape('ये है पश्चिमी घाट का…',540,250,60,cl(lt/.25));return}
  const l=lt-b;kb(l,T-b,1.12,1.0,540,900,540,960,()=>{ghats(t);portrait(620,860,1.5,t,1)});tape(l<R(11)-R(10)?'उड़ने वाला साँप':'ऑर्नेट फ़्लाइंग स्नेक',540,250,66,cl(l/.25),{fill:'#B8F04A'})}
function S5(lt,t){const T=R(14)-R(12);kb(lt,T,1.0,1.05,540,960,540,990,()=>{ghats(t);tileHouse(540,1320,1.3,t);const pts=[];for(let i=0;i<=40;i++){const u=i/40;pts.push([380+u*260,820-u*60+Math.sin(u*9+t*2)*12])}sBody(pts,22,0);sHead(650,756,-.25,.8,t);
    if(lt>R(13)-R(12)-.3){putLive(LV.mq,lt,t,260,1500,600,1);putLive(LV.wn,lt,t,820,1500,580,1)}});
  factCard('1','करीब 1 मीटर लंबा',540,420,lt/.4,44);tape(lt<R(13)-R(12)?'करीब एक मीटर':'खपरैल की छतों में!',540,250,62,cl(lt/.25))}
function S6(lt,t){const T=R(16)-R(14),b=R(15)-R(14);kb(lt,T,1.0,1.1,540,960,540,900,()=>{ghats(t,1);portrait(560,900,1.45,t,0)});qmarks(lt,[[880,600,.15],[180,640,-.12]]);
  tape(lt<b?'बिना पंख के…':'हवा में कैसे तैरता है?',540,250,62,cl(lt/.25))}
function S7(lt,t){const T=R(18)-R(16);kb(lt,T,1.0,1.15,540,960,540,960,()=>{x.fillStyle='#0c1a20';x.fillRect(-300,-300,W+600,H+600);glowAt(540,900,600,'rgba(120,220,255,.15)');const pts=[];for(let i=0;i<=50;i++){const u=i/50;pts.push([90+u*780,900+Math.sin(u*Math.PI*2+t*1.5)*120])}
    x.save();x.globalAlpha=.35;sBody(pts,60,0);x.restore();const a=ss((lt-.4)/.6);x.strokeStyle='rgba(240,236,208,'+a+')';x.lineWidth=6;x.lineCap='round';for(let i=4;i<48;i+=2){const [px,py]=pts[i],[qx,qy]=pts[i+1],an=Math.atan2(qy-py,qx-px),nx=-Math.sin(an),ny=Math.cos(an);x.beginPath();x.moveTo(px-nx*34,py-ny*34);x.quadraticCurveTo(px+8,py+2,px+nx*34,py+ny*34);x.stroke()}
    sHead(pts[50][0],pts[50][1],0,1.6,t)});tape(lt<R(17)-R(16)?'क्योंकि जवाब…':'पसलियों में!',540,250,66,cl(lt/.25),{fill:'#B8F04A'})}
function S8(lt,t){const T=R(21)-R(18);kb(lt,T,1.04,1.0,540,960,540,960,()=>{ghats(t);tileHouse(540,1320,1.3,t);const pts=[];for(let i=0;i<=40;i++){const u=i/40;pts.push([400+u*240,830-u*60+Math.sin(u*9+t*2)*12])}sBody(pts,22,0);sHead(650,766,-.25,.8,t);
    putLive(LV.ms,lt,t,260,1500,600,1);putLive(LV.wn,lt,t,820,1500,580,1)});tape(lt<R(19)-R(18)?'अंदाज़ा कमेंट करें':'कुदरत के उड़ते राज़',540,250,62,cl(lt/.25))}
function S9(lt,t){const T=R(24)-R(21),b=R(23)-R(21);x.fillStyle='#10202a';x.fillRect(-300,-300,W+600,H+600);glowAt(540,900,600,'rgba(184,240,74,.12)');
  const f=ss((lt-.6)/2.6);crossSec(540,900,1.6,f,t);lab('गोल',220,620,52,lt/.4,'#F7EBD3');lab('चपटा',860,620,52,(lt-1.2)/.4,'#B8F04A');
  factCard('1','पसलियाँ फैलाईं, पेट अंदर',540,1200,(lt-.3)/.4,40);tape(lt<b?'पसलियाँ फैलती हैं':'पेट अंदर खिंचता है',540,250,62,cl(lt/.25))}
function S10(lt,t){const T=R(27)-R(24),b=R(26)-R(24);kb(lt,T,1.0,1.06,540,960,540,990,()=>{ghats(t,1);glide(540+Math.sin(t*.8)*60,820,0,520,30,t,34,1);saucer(540,1120,1.2,ss((lt-b)/.5))});
  factCard('2','गोल → चपटा रिबन',540,420,(lt-.2)/.4,46);tape(lt<b?'चपटा रिबन!':'जैसे उड़न तश्तरी!',540,250,64,cl(lt/.25))}
function S11(lt,t){const T=R(30)-R(27);kb(lt,T,1.0,1.08,540,960,540,990,()=>{ghats(t);const k=ss(lt/T);glide(260+k*520,560+k*520,.75,460,lerp(50,95,ss(lt/1.2)),t,40,1);
    x.save();x.strokeStyle='rgba(255,154,58,.7)';x.lineWidth=7;x.lineCap='round';for(const sd of[-1,1]){x.beginPath();x.arc(540,1000,330,sd<0?Math.PI*.9:-Math.PI*.1,sd<0?Math.PI*1.1:Math.PI*.1);x.stroke()}x.restore()});
  chip('← दाएँ-बाएँ →',540,420,56,lt/.4,'#FF9A3A');tape(lt<R(28)-R(27)?'हवा में…':'जैसे ज़मीन पर रेंग रहा हो',540,250,58,cl(lt/.25))}
function S12(lt,t){const T=R(34)-R(30),b=R(32)-R(30);kb(lt,T,1.0,1.05,540,960,540,990,()=>{x.fillStyle='#1a2430';x.fillRect(-300,-300,W+600,H+600);x.fillStyle='#2a3440';x.fillRect(-300,1300,W+600,800);screen(560,640,700,420,lt,t);
    if(lt>b){const k=cl((lt-b)/1.6);x.save();x.globalAlpha=.85;x.translate(560,640);x.rotate(k*6);x.scale(.7,.7);const pts=[];for(let i=0;i<=30;i++)pts.push([-150+i*10,Math.sin(i*.4)*20]);sBody(pts,22,1);x.restore()}
    putLive(LV.sp,lt,t,800,1500,590,1)});
  factCard('3','लहराना = संतुलन',330,1200,(lt-.4)/.4,44);tape(lt<R(31)-R(30)?'वैज्ञानिकों ने पाया':(lt<b?'यही लहराना = संतुलन':'वरना लुढ़ककर गिरता'),540,250,60,cl(lt/.25),lt<b?{}:{fill:'#FF9A3A'})}
function S13(lt,t){const T=R(37)-R(34);kb(lt,T,1.0,1.06,540,960,540,990,()=>{ghats(t);tree(540,1330,1.05,1);glide(790+Math.sin(t*.7)*6,600,-.2,260,4,t,22,0);putLive(LV.mq,lt,t,250,1500,600,1);putLive(LV.ws,lt,t,830,1500,580,1)});
  tape(lt<R(36)-R(34)?'उड़ने वाला साँप भारत में भी!':'ये आपको पता था?',540,250,58,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{ghats(t);tree(540,1330,1.05,1);glide(790+Math.sin(t*.7)*6,600,-.2,260,4,t,22,0);putLive(LV.ms,9,t,250,1500,600,1);putLive(LV.wn,9,t,830,1500,580,1)},{cmt:'उड़ता या कूदता',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(37)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'whip',d:.4},{at:R(7),f:S3,tr:'match',d:.5},{at:R(9),f:S4,tr:'iris2',d:.6},{at:R(12),f:S5,tr:'leak',d:.5},{at:R(14),f:S6,tr:'push',d:.5},{at:R(16),f:S7,tr:'dip',d:.5},
  {at:R(18),f:S8,tr:'fade',d:.5},{at:R(21),f:S9,tr:'whip',d:.4},{at:R(24),f:S10,tr:'match',d:.5},{at:R(27),f:S11,tr:'push',d:.5},{at:R(30),f:S12,tr:'leak',d:.5},{at:R(34),f:S13,tr:'iris2',d:.6},{at:R(37),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'wind',.4);ev(.05,'hit',.55);ev(R(1),'whoosh',.5);ev(R(2),'boom',.55);ev(R(3)-.25,'whoosh',.4);ev(R(3),'pop',.4);ev(R(4),'pop',.4);ev(R(6),'hit',.6);ev(R(7)-.3,'whoosh',.35);ev(R(8),'whoosh',.5);
  ev(R(9)-.3,'whoosh',.4);ev(R(9)+.4,'pop',.4);ev(R(10),'boom',.5);ev(R(12)-.3,'whoosh',.35);ev(R(12),'pop',.4);ev(R(13),'hit',.45);ev(R(14)-.3,'whoosh',.35);ev(R(14),'riser',.5);ev(R(15),'hit',.55);ev(R(16)-.3,'whoosh',.35);ev(R(17),'zap',.4);
  ev(R(18)-.3,'whoosh',.3);ev(R(21)-.25,'whoosh',.4);ev(R(22),'pop',.4);ev(R(24)-.3,'whoosh',.35);ev(R(25),'whoosh',.4);ev(R(26),'hit',.5);ev(R(27)-.3,'whoosh',.35);ev(R(28),'wind',.4);
  ev(R(30)-.3,'whoosh',.35);ev(R(31),'pop',.4);ev(R(32),'boom',.5);ev(R(33),'hit',.5);ev(R(34)-.3,'whoosh',.35);ev(R(35),'hit',.45);outroHumanEv(R(37),{c:.5})}
