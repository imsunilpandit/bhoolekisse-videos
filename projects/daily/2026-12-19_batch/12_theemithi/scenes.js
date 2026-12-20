var BIGF=1,CAPY=1420;
// 12 Theemithi fire-walk (Tamil Nadu, Draupadi Amman) — trend26 "night-festival doc". PALETTE: ember orange + turmeric yellow + deep temple indigo. Signature: the glowing ember pit that turns into a cut-away diagram; ash spreads over it like a grey blanket.
TONE={warm:'rgba(255,150,60,.12)',shadow:'rgba(30,15,40,.26)',k:1};CAPC=['#FFB02E','#FFE27A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[17],OUTRO=P[38];
KEYW=['सैकड़ों','डिग्री','अंगारे','नंगे','पैर','जूते,','लेप','मटका।','बिना','जले','तमिलनाडु','तीमिथि','द्रौपदी','पवित्रता','अंगारों','जलते','राख','कोयला,','धीरे','लोहे','हज़ारों','कंबल','रुकते','आधा','सेकंड।','ख़तरनाक','घर','आस्था','विज्ञान?','विज्ञान'];
const BHAKT=person({skin:'#7a4a2e',top:'bare',bottom:'dhoti',botCol:'#f2c230',border:'#d8702a',hair:RH.short('#100c0a'),mous:'#100c0a',tilak:'#e84a1a',garland:1});
const BHAKT2=person({skin:'#8a5634',top:'bare',bottom:'dhoti',botCol:'#f0a020',border:'#c8401a',hair:RH.short('#14100c'),tilak:'#f4e3b0'});
const PUJARI=person({skin:'#9a6440',top:'bare',bottom:'dhoti',botCol:'#f4eee0',border:'#c8401a',waist:'#d8702a',janeu:1,tilak:'#f4e3b0',hair:RH.short('#3a3430'),beard:'#cfc8c0',mous:'#cfc8c0',necklace:'#8a3a1a'});
const AMMA=person({female:1,skin:'#8a5a3a',top:'blouse',topCol:'#c8302a',bottom:'saree',botCol:'#f2c230',border:'#c8302a',pallu:'#f2c230',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,necklace:'#d4a017',bangle:'#c8302a'});
const DRAUP=person({female:1,murti:1,skin:'#b8784e',top:'blouse',topCol:'#b8182a',bottom:'saree',botCol:'#c8202e',border:'#e0b020',pallu:'#e0b020',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),crown:mukut('#e0b020','#1a6a4a'),kundal:1,necklace:'#d4a017',garland:1,bindi:1,armband:'#d4a017'});
const THALI={rsh:.45,rel:-1.45,lsh:.12,lel:.1};
const WALK=(t,sp=4.2)=>{const s=Math.sin(t*sp);return {lhip:.24*s,rhip:-.24*s,lkn:.35*Math.max(0,-s),rkn:.35*Math.max(0,s)}};
const LV={};
function setup(){LV.b=LIVE(BHAKT,(lt,t)=>idle(THALI,t,1,.5));LV.bw=LIVE(BHAKT,(lt,t)=>Object.assign(idle(THALI,t,1,.4),WALK(t)));LV.bs=LIVE(BHAKT,(lt,t)=>idle({...THALI,head:.08},t,2,.5));
  LV.b2w=LIVE(BHAKT2,(lt,t)=>Object.assign(idle(THALI,t,3,.4),WALK(t+1.3)));LV.b2=LIVE(BHAKT2,(lt,t)=>idle({rsh:.1,rel:.15,lsh:.1,lel:.15},t,4,.5));
  LV.bq=LIVE(BHAKT,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,5,.6));LV.bn=LIVE(BHAKT,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.2)/.5)),t,6,.5));
  LV.p=LIVE(PUJARI,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,7,.5));LV.ps=LIVE(PUJARI,(lt,t)=>idle({rsh:.1,rel:.15,lsh:.1,lel:.15},t,8,.5));
  LV.a=LIVE(AMMA,(lt,t)=>idle(POSE.namaste,t,9,.5));LV.aw=LIVE(AMMA,(lt,t)=>Object.assign(idle(THALI,t,10,.4),WALK(t+2.1)));
  LV.d=LIVE(DRAUP,(lt,t)=>idle(POSE.namaste,t,11,.3));LV.db=LIVE(DRAUP,(lt,t)=>idle(POSE.bless,t,12,.3))}
// ---- world ----
function night(t){skyV(['#0c0a1e','#1e1434','#3a1e3a','#5a2a2a']);for(let i=0;i<50;i++){x.fillStyle=`rgba(255,240,220,${.3+.5*hash(i+Math.floor(t*2)%3)})`;x.fillRect(hash(i)*W,hash(i+7)*600,2,2)}}
function gopuram(cx,by,s,col='#2a1a26'){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle=col;for(let i=0;i<7;i++){const w=300-i*34,h=70;x.fillRect(-w/2,-i*h-h,w,h+2);x.fillStyle=shd(col,.08);for(let j=-3;j<=3;j++)x.fillRect(j*w/8-6,-i*h-h+12,12,24);x.fillStyle=col}
  x.beginPath();x.moveTo(-70,-490);x.quadraticCurveTo(0,-560,70,-490);x.closePath();x.fill();x.fillStyle='#e0a030';for(let j=-2;j<=2;j++){x.beginPath();x.arc(j*28,-560+Math.abs(j)*8,7,0,6.28);x.fill()}x.restore()}
function lamps(t,y){for(let i=0;i<9;i++){const px=60+i*120,f=.7+.3*Math.sin(t*9+i*2);glowAt(px,y,70*f,'rgba(255,170,60,.45)');x.fillStyle='#ffd070';x.beginPath();x.ellipse(px,y,6,12*f,0,0,6.28);x.fill()}}
function crowd(y,col='#1a1018'){x.fillStyle=col;for(let i=0;i<22;i++){const px=i*52+hash(i)*20-20,h=70+hash(i+3)*30;x.beginPath();x.arc(px,y-h,16,0,6.28);x.fill();x.fillRect(px-20,y-h+10,40,h)}}
function embers(x0,y0,w,h,t,ash=0){x.save();x.beginPath();x.rect(x0,y0,w,h);x.clip();x.fillStyle='#2a0e06';x.fillRect(x0,y0,w,h);
  for(let i=0;i<Math.floor(w*h/900);i++){const px=x0+hash(i)*w,py=y0+hash(i+11)*h,r=8+hash(i+5)*14,f=.65+.35*Math.sin(t*(2+hash(i)*3)+i);x.fillStyle=`rgb(${200+55*f|0},${60+90*f*hash(i+2)|0},${20})`;x.beginPath();x.ellipse(px,py,r,r*.7,hash(i)*3,0,6.28);x.fill()}
  if(ash>0){x.fillStyle=`rgba(150,140,135,${.55*ash})`;for(let i=0;i<Math.floor(w*h/1400);i++){const px=x0+hash(i+50)*w,py=y0+hash(i+61)*h;x.beginPath();x.ellipse(px,py,10,6,0,0,6.28);x.fill()}}x.restore();
  const g=x.createLinearGradient(0,y0-160,0,y0+h);g.addColorStop(0,'rgba(255,120,30,0)');g.addColorStop(1,'rgba(255,120,30,.18)');x.fillStyle=g;x.fillRect(x0,y0-160,w,h+160)}
function pitScene(t,o={}){night(t);gopuram(540,980,1.1);lamps(t,940);crowd(1060);x.fillStyle='#3a2018';x.fillRect(-300,1040,W+600,1000);
  x.save();x.beginPath();x.moveTo(-100,1150);x.lineTo(1180,1150);x.lineTo(1180,1330);x.lineTo(-100,1330);x.closePath();x.clip();embers(-100,1150,1280,180,t,o.ash||0);x.restore();glowAt(540,1240,560,'rgba(255,110,30,.35)');
  for(let i=0;i<24;i++){const px=(hash(i)*W+t*20)%W,py=1300-((t*90+hash(i+3)*600)%600);x.fillStyle=`rgba(255,${150+hash(i)*80|0},60,${.8*(py-700)/600})`;x.fillRect(px,py,4,4)}}
function matka(cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);const g=x.createRadialGradient(-10,-10,4,0,0,46);g.addColorStop(0,'#d07040');g.addColorStop(1,'#7a3418');x.fillStyle=g;x.beginPath();x.ellipse(0,0,44,38,0,0,6.28);x.fill();x.fillStyle='#6a2c12';x.fillRect(-18,-50,36,16);x.fillStyle='#f0e0c0';x.fillRect(-36,-6,72,5);x.fillStyle='#e8c040';x.beginPath();x.moveTo(-14,-50);x.lineTo(0,-68);x.lineTo(14,-50);x.fill();x.restore()}
function withMatka(L,lt,t,cx,feet,h){putLive(L,lt,t,cx,feet,h,1);const [hx,hy]=handPos(L,cx,feet,h,1);const k=bigT(cx,feet,h)[2]/1400;matka(hx,hy-30*k*2.2,k*2.4)}
function thermo(cx,top,bot,p,t){x.save();x.fillStyle='rgba(20,10,10,.7)';rr(cx-34,top-20,68,bot-top+90,34);x.fill();x.fillStyle='#f4eee0';rr(cx-16,top,32,bot-top,16);x.fill();const lv=bot-(bot-top)*ss(p);x.fillStyle='#ff3a1e';x.fillRect(cx-10,lv,20,bot-lv+10);x.beginPath();x.arc(cx,bot+30,30,0,6.28);x.fill();x.restore()}
function bareFoot(px,py,s,flip){x.save();x.translate(px,py);x.scale(s*(flip?-1:1),s);
 x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(30,4,110,16,0,0,6.28);x.fill();
 const sk='#8a5434',sd='#6a3c22';x.fillStyle=sk;x.beginPath();x.moveTo(-36,-380);x.bezierCurveTo(-52,-290,-44,-200,-30,-120);x.lineTo(-30,-60);x.bezierCurveTo(-56,-50,-58,-4,-30,0);x.lineTo(92,0);x.bezierCurveTo(124,0,128,-22,110,-32);x.bezierCurveTo(80,-44,52,-58,30,-84);x.lineTo(26,-130);x.bezierCurveTo(34,-220,38,-300,36,-380);x.closePath();x.fill();
 x.fillStyle=sd;x.beginPath();x.moveTo(-30,-120);x.bezierCurveTo(-44,-200,-50,-290,-36,-380);x.lineTo(-18,-380);x.bezierCurveTo(-28,-290,-24,-200,-16,-120);x.closePath();x.fill();
 x.beginPath();x.ellipse(24,-92,9,12,0,0,6.28);x.fill();
 x.fillStyle=sk;for(let i=0;i<5;i++){x.beginPath();x.arc(104-i*13,-14+i*1.5,11-i*1.3,0,6.28);x.fill()}
 x.fillStyle='#d9b08c';for(let i=0;i<5;i++){x.beginPath();x.ellipse(110-i*13,-18+i*1.5,4.5-i*.6,3,0,0,6.28);x.fill()}
 x.strokeStyle=sd;x.lineWidth=3;x.beginPath();x.moveTo(-26,-6);x.lineTo(90,-6);x.stroke();
 x.fillStyle='#f2c230';x.beginPath();x.moveTo(-70,-470);x.lineTo(70,-470);x.lineTo(78,-350);for(let k=0;k<=6;k++){x.lineTo(78-k*26,-350+(k%2?14:0))}x.closePath();x.fill();
 x.fillStyle='#c0392b';x.fillRect(-76,-366,154,12);x.strokeStyle='rgba(120,80,0,.4)';x.lineWidth=4;for(let k=-1;k<=1;k++){x.beginPath();x.moveTo(k*30,-468);x.lineTo(k*34,-360);x.stroke()}
 x.restore()}
function cut(t){x.fillStyle='#170c12';x.fillRect(-300,-300,W+600,H+600);x.strokeStyle='rgba(255,180,120,.08)';x.lineWidth=2;for(let i=0;i<30;i++){x.beginPath();x.moveTo(0,i*70);x.lineTo(W,i*70);x.stroke()}}
function heatDots(x0,y0,y1,speed,n,t,col){for(let i=0;i<n;i++){const k=((t*speed+i/n)%1);x.fillStyle=col;x.globalAlpha=1-k;x.beginPath();x.arc(x0+(hash(i)-.5)*120,lerp(y0,y1,k),7,0,6.28);x.fill()}x.globalAlpha=1}
// ---- scenes ----
function S1(lt,t){const b2=R(2);if(lt<b2){cam(1.12-.08*ss(lt/b2),540,1100,()=>{pitScene(t);putLive(LV.bw,lt,t,180+lt*120,1250,380,1);putLive(LV.aw,lt,t,-40+lt*120,1250,350,1)});thermo(930,480,980,lt/1.6,t);lab('सैकड़ों °C',780,1050,46,(lt-1)/.4,'#FFB02E');tape('दहकते अंगारे…',540,250,72,cl(lt/.25));return}
  const l=lt-b2;x.save();embers(-50,-50,W+100,H+100,t);glowAt(540,1200,700,'rgba(255,140,40,.4)');const st=Math.floor(l/.5),ph=(l%.5)/.5;
  bareFoot(300+st*0,1500-(st%2?0:Math.sin(ph*Math.PI)*140),1.3,0);bareFoot(760,1500-(st%2?Math.sin(ph*Math.PI)*140:0),1.3,1);x.restore();tape('नंगे पैर!',540,250,80,cl(l/.25))}
function S2(lt,t){const b4=R(4)-R(3),b5=R(5)-R(3);cam(1.0+.06*ss(lt/4),540,960,()=>{pitScene(t);withMatka(LV.b,lt,t,540,1500,600)});
  chip('जूते',260,440,52,lt/.3,'#FFE27A','#111',0,(lt-.4)/.4);chip('लेप',820,440,52,(lt-b4)/.3,'#FFE27A','#111',0,(lt-b4-.4)/.4);if(lt>b5)tape('बस पानी का मटका',540,250,66,cl((lt-b5)/.25));else tape('न…',540,250,72,cl(lt/.25))}
function S3(lt,t){const T=R(9)-R(7),b8=R(8)-R(7);cam(1.0,540,1050,()=>{pitScene(t);putLive(LV.bw,lt,t,60+lt*160,1250,400,1);putLive(LV.b2w,lt,t,-180+lt*160,1250,380,1);putLive(LV.aw,lt,t,-420+lt*160,1250,360,1)});
  stamp('बिना जले पार!',540,640,86,(lt-b8)/1.0,'#FFB02E');tape('ज़्यादातर भक्त…',540,250,66,cl(lt/.25))}
function S4(lt,t){const b10=R(10)-R(9),b11=R(11)-R(9);if(lt<b10){night(t);x.fillStyle='rgba(10,6,16,.5)';x.fillRect(0,0,W,H);indiaMap(540,900,700,lt/.9,[.44,.86],'तमिलनाडु');tape('तमिलनाडु',540,250,76,cl(lt/.25));return}
  const l=lt-b10;cam(1.08-.06*ss(l/3),540,960,()=>{night(t);gopuram(540,1180,1.45);lamps(t,1150);x.fillStyle='#3a2018';x.fillRect(-300,1200,W+600,900);if(lt>b11){const [mx,my]=mouthPos(540,1500,470);halo(mx,my-40,260,t);putLive(LV.d,lt-b11,t,540,1500,470,ss((lt-b11)/.5))}});
  tape('तीमिथि उत्सव',540,250,78,cl(l/.25));if(lt>b11)lab('देवी द्रौपदी',540,420,56,(lt-b11)/.4,'#FFE27A')}
function S5(lt,t){const T=R(15)-R(12),b13=R(13)-R(12),b14=R(14)-R(12);cam(1.0+.08*ss(lt/T),540,980,()=>{x.fillStyle='#2a1208';x.fillRect(-300,-300,W+600,H+600);glowAt(540,900,800,'rgba(255,120,40,.35)');
    embers(-200,1260,W+400,700,t);for(let i=0;i<12;i++){const px=40+i*92,fh=120+60*Math.sin(t*6+i*1.7);const g=x.createLinearGradient(0,1300-fh,0,1300);g.addColorStop(0,'rgba(255,200,80,0)');g.addColorStop(1,'rgba(255,90,20,.85)');x.fillStyle=g;x.beginPath();x.moveTo(px-40,1300);x.quadraticCurveTo(px-10,1300-fh*.6,px+Math.sin(t*5+i)*12,1300-fh);x.quadraticCurveTo(px+10,1300-fh*.6,px+40,1300);x.fill()}
    const [mx,my]=mouthPos(540+lt*10,1500,470);halo(mx,my-40,280,t);putLive(LV.d,lt,t,540+lt*10,1500,470,1)});
  x.save();x.globalAlpha=.35;x.globalCompositeOperation='multiply';x.fillStyle='#d8b070';x.fillRect(0,0,W,H);x.restore();tape(lt<b13?'कहते हैं…':(lt<b14?'पवित्रता की परीक्षा':'अंगारों पर चलकर दिखाया'),540,250,62,cl(lt/.25))}
function S6(lt,t){cam(1.0+.06*ss(lt/3),540,940,()=>{pitScene(t);putLive(LV.bq,lt,t,540,1500,620,1)});qmarks(lt,[[860,640,.15],[210,700,-.12]]);tape(lt<R(16)-R(15)?'इतनी आग पर…':'पैर जलते क्यों नहीं?',540,250,66,cl(lt/.25))}
function S7(lt,t){const b18=R(18)-R(17);cam(1.0+.05*ss(lt/3),540,980,()=>{pitScene(t,{ash:ss((lt-b18)/.8)});withMatka(LV.bs,lt,t,240,1500,440)});
  if(lt>b18){x.save();x.globalAlpha=ss((lt-b18)/.4);x.strokeStyle='#FFE27A';x.lineWidth=6;x.setLineDash([14,10]);x.beginPath();x.ellipse(700,1240,240,70,0,0,6.28);x.stroke();x.setLineDash([]);x.restore();lab('राख',760,1110,50,(lt-b18)/.4,'#FFE27A')}
  tape(lt<b18?'जवाब…':'लकड़ी की राख में!',540,250,70,cl(lt/.25))}
function S8(lt,t){cam(1.0+.05*ss(lt/4),540,960,()=>{pitScene(t);putLive(LV.p,lt,t,260,1500,560,1);withMatka(LV.bs,lt,t,800,1500,580)});tape(lt<R(20)-R(19)?'आपका जवाब? कमेंट करें':'आस्था + विज्ञान',540,250,62,cl(lt/.25))}
function S9(lt,t){const b23=R(23)-R(22),b25=R(25)-R(22);cut(t);x.fillStyle='rgba(255,255,255,.12)';x.fillRect(536,380,8,900);
  embers(80,1020,400,140,t);embers(600,1020,400,140,t);x.fillStyle='#1c1614';for(let i=0;i<6;i++){x.beginPath();x.ellipse(130+i*60,990,34,22,hash(i),0,6.28);x.fill()}x.fillStyle='#8a8e94';x.fillRect(600,960,400,50);x.fillStyle='#c0c4ca';x.fillRect(600,960,400,10);
  if(lt>b23-.3){heatDots(280,990,620,.35,6,t,'#ff8a3a');heatDots(800,960,620,1.8,14,t,'#ff4a2a')}
  lab('कोयला',280,1230,52,(lt-.2)/.4,'#FFE27A');lab('लोहा',800,1230,52,(lt-.4)/.4,'#c8d0da');if(lt>b23)lab('धीमा',280,520,58,(lt-b23)/.4,'#8FE3A0');if(lt>b23+.4)lab('तेज़!',800,520,58,(lt-b23-.4)/.4,'#ff6a4a');
  if(lt>b25)factCard('×','हज़ारों गुना धीरे',540,420,(lt-b25)/.4,48);tape(lt<b23?'लकड़ी का कोयला':'गर्मी बहुत धीरे',540,250,66,cl(lt/.25))}
function S10(lt,t){const b27=R(27)-R(26),b28=R(28)-R(26),T=R(30)-R(26);cut(t);embers(60,1040,960,180,t);const a=ss((lt-.3)/1.4);x.fillStyle='#8a8480';x.fillRect(60,990,960*a,52);x.fillStyle='#a8a29e';for(let i=0;i<Math.floor(24*a);i++){x.beginPath();x.ellipse(80+i*40,992,22,10,0,0,6.28);x.fill()}
  if(lt>b28){for(let i=0;i<5;i++){const px=160+i*190,k=ss((lt-b28-i*.1)/.5);arrowL(px,1160,px,1160-140*k,k,'#ff6a3a',10);if(k>.95){x.strokeStyle='#FFE27A';x.lineWidth=6;x.beginPath();x.moveTo(px-24,990);x.lineTo(px+24,1010);x.moveTo(px+24,990);x.lineTo(px-24,1010);x.stroke()}}}
  const fy=760+Math.sin(lt*3)*30;x.save();x.translate(540,fy);x.fillStyle='#7a4a2e';x.beginPath();x.ellipse(0,140,150,46,0,0,6.28);x.fill();x.fillRect(-40,-120,80,260);x.restore();
  lab('अंगारे',540,1280,44,(lt-.2)/.4,'#ffb070');if(lt>b27)factCard('1','राख = कंबल',540,430,(lt-b27)/.4,50);if(lt>b28+.6)factCard('2','आग पैर तक नहीं पहुँचती',540,560,(lt-b28-.6)/.4,42);tape('ऊपर जमी राख',540,250,70,cl(lt/.25))}
function stopwatch(cx,cy,r,p){x.save();x.fillStyle='rgba(16,10,12,.8)';x.beginPath();x.arc(cx,cy,r+14,0,6.28);x.fill();x.fillStyle='#f4eee0';x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();x.fillStyle='#FFB02E';x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,r*.9,-1.57,-1.57+6.28*p);x.closePath();x.fill();x.fillStyle='#222';x.fillRect(cx-12,cy-r-34,24,20);x.restore()}
function S11(lt,t){const b31=R(31)-R(30),b32=R(32)-R(30);cam(1.0,540,960,()=>{night(t);gopuram(780-((lt*120)%300),1200,1.0);lamps(t,1180);crowd(1260);x.fillStyle='#3a2018';x.fillRect(-300,1260,W+600,420);embers(-300-((lt*260)%200),1650,W+800,400,t);putLive(LV.bw,lt,t,420,1500,560,1)});
  const pp=(lt%.5)/.5;if(lt>b31)stopwatch(860,500,90,pp);if(lt>b32)lab('≈ 0.5 सेकंड / क़दम',540,1200,48,(lt-b32)/.4,'#FFE27A');tape(lt<b31?'भक्त रुकते नहीं…':'हर क़दम…',540,250,70,cl(lt/.25))}
function S12(lt,t){const b34=R(34)-R(33);cam(1.0+.04*ss(lt/5),540,960,()=>{pitScene(t);putLive(LV.bn,lt,t,330,1500,440,1);putLive(LV.p,lt,t,780,1500,430,1)});
  if(lt<b34)tape('आस्था छोटी नहीं होती',540,250,64,cl(lt/.25));else{x.save();const a=ss((lt-b34)/.35);x.globalAlpha=a;x.fillStyle='rgba(160,16,16,.9)';rr(110,330,860,250,26);x.fill();x.strokeStyle='#fff';x.lineWidth=6;rr(124,344,832,222,20);x.stroke();x.fillStyle='#fff';x.font=F(800,58);x.textAlign='center';x.textBaseline='middle';x.fillText('बेहद ख़तरनाक!',540,410);x.font=F(800,48);x.fillText('घर पर कभी न आज़माएँ',540,500);x.restore()}}
function S13(lt,t){cam(1.0+.05*ss(lt/3),540,960,()=>{pitScene(t,{ash:.5});putLive(LV.bs,lt,t,300,1500,440,1);putLive(LV.a,lt,t,780,1500,420,1)});factCard('?','अंगारों का विज्ञान',540,430,(lt-.2)/.4,48);tape(lt<R(37)-R(36)?'अंगारों का ये विज्ञान':'पता था?',540,250,70,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{pitScene(t);putLive(LV.bw,lt,t,-200+((lt*110)%1400),1170,250,1);putLive(LV.ps,9,t,210,1500,430,1);withMatka(LV.bs,9,t,540,1500,450);putLive(LV.a,9,t,870,1500,420,1)},{cmt:'आस्था या विज्ञान',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(38)})}
function cam(s,cx,cy,draw){x.save();x.translate(540,960);x.scale(s,s);x.translate(-cx,-cy);draw();x.restore()}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'whip',d:.4},{at:R(7),f:S3,tr:'push',d:.5},{at:R(9),f:S4,tr:'leak',d:.5},{at:R(12),f:S5,tr:'dip',d:.6},{at:R(15),f:S6,tr:'fade',d:.6},{at:R(17),f:S7,tr:'match',d:.5},{at:R(19),f:S8,tr:'whip',d:.4},{at:R(22),f:S9,tr:'iris2',d:.6},{at:R(26),f:S10,tr:'push',d:.5},{at:R(30),f:S11,tr:'whip',d:.4},{at:R(33),f:S12,tr:'dip',d:.5},{at:R(36),f:S13,tr:'leak',d:.5},{at:R(38),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'fire',.5);ev(.05,'hit',.6);ev(R(1),'drone',.4);ev(R(2),'boom',.5);ev(R(2)+.1,'fire',.4);ev(R(3)-.3,'whoosh',.4);ev(R(3)+.3,'tick',.35);ev(R(4),'tick',.35);ev(R(6),'water',.4);ev(R(7)-.3,'whoosh',.35);ev(R(8),'hit',.6);ev(R(8)+.3,'stamp',.55);
  ev(R(9)-.3,'whoosh',.35);ev(R(9)+.4,'pop',.4);ev(R(10),'bell',.5);ev(R(11),'shankh',.45);ev(R(12)-.3,'whoosh',.3);ev(R(12),'fire',.45);ev(R(13),'swell',.4);ev(R(14),'hit',.5);ev(R(15),'drone',.45);ev(R(16),'riser',.5);ev(R(17),'hit',.55);ev(R(18),'sparkle',.5);
  ev(R(19)-.25,'whoosh',.4);ev(R(22)-.3,'whoosh',.35);ev(R(22)+.3,'pop',.4);ev(R(23),'tick',.35);ev(R(25),'hit',.55);ev(R(26)-.3,'whoosh',.35);ev(R(27),'swell',.4);ev(R(28),'pop',.4);ev(R(29),'hit',.45);ev(R(30)-.25,'whoosh',.4);ev(R(30),'fire',.4);ev(R(31),'tick',.45);ev(R(32),'hit',.5);
  ev(R(33)-.3,'whoosh',.35);ev(R(33)+.2,'bell',.4);ev(R(34),'boom',.6);ev(R(35),'stamp',.45);ev(R(36)-.3,'whoosh',.35);ev(R(37),'pop',.4);outroHumanEv(R(38),{c:.5})}
