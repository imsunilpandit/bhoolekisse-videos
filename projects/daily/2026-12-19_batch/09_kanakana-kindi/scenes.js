var BIGF=1,CAPY=1420;
// 09 Kanakana Kindi, Udupi Sri Krishna Matha — the murti that turned west for the poet-saint Kanakadasa; darshan through the 9-hole Navagraha window — trend26.
// PALETTE: Udupi laterite red + silver window + Krishna peacock blue/gold + dusk indigo. Signature: the 3x3 silver window; the dark stone Bala-Krishna turning.
TONE={warm:'rgba(255,170,100,.11)',shadow:'rgba(20,30,70,.22)',k:1};CAPC=['#FFD04A','#6FC8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[15],OUTRO=P[38];
KEYW=['मूर्ति','घूम','दरार','नौ','छेदों','खिड़की','उडुपी','कृष्ण','कनकन','किंडी।','सोलहवीं','कनकदास','मुँह','भक्त','अंदर','भजन','धरती','घूमकर,','कनक','चाँदी','नवग्रह'];
const KANAKA=person({skin:'#7a4e30',top:'bare',bottom:'dhoti',botCol:'#f0e4c8',border:'#c8501e',hair:RH.short('#e0dcd4'),beard:'#e8e4dc',mous:'#e8e4dc',tilak:'#f4f0e0',shawl:'#e8a030',necklace:'#8a5a2a',janeu:1});
const PUJ=person({skin:'#c08a5a',top:'bare',bottom:'dhoti',botCol:'#f4ecd8',border:'#c9a227',hair:RH.bald('#2a1a10'),tilak:'#f4f0e0',janeu:1,shawl:'#f0d8a0'});
const BHK=person({female:1,skin:'#9a6a44',top:'blouse',topCol:'#2a4a9a',bottom:'saree',botCol:'#e8a020',border:'#c0182a',pallu:'#e8a020',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017'});
const BHK2=person({skin:'#8a5a3a',top:'kurta',topCol:'#f0e0c0',bottom:'dhoti',botCol:'#f4ecd8',hair:RH.short('#120e0c'),mous:'#120e0c',tilak:'#e84a1a',shawl:'#2a6a9a'});
const LV={};const SING=(t)=>({lsh:.55,lel:-1.7+.1*Math.sin(t*3),rsh:.35,rel:-1.3+.25*Math.sin(t*6),head:.18+.05*Math.sin(t*1.5)});
function setup(){LV.k=LIVE(KANAKA,(lt,t)=>idle(SING(t),t,1,.5));LV.kn=LIVE(KANAKA,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,2,.5));LV.ks=LIVE(KANAKA,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.15,lel:.1,head:.3},t,3,.4));
  LV.kj=LIVE(KANAKA,(lt,t)=>idle(smoothPose(SING(t),POSE.raise,ss((lt-.2)/.5)),t,4,.5));
  LV.p=LIVE(PUJ,(lt,t)=>idle(smoothPose({},{lsh:1.3,lel:1.0,rsh:.15,rel:.1,head:-.08},ss((lt-.2)/.4)),t,5,.5));
  LV.w=LIVE(BHK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,6,.6));LV.wq=LIVE(BHK,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,7,.6));
  LV.m=LIVE(BHK2,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,8,.6));LV.mq=LIVE(BHK2,(lt,t)=>idle({rsh:.9,rel:-1.9,head:.18},t,9,.6))}
// ---- world ----
function krishna(cx,by,s,t,face=1,glow=0){x.save();x.translate(cx,by);x.scale(s,s);if(glow>0){x.save();x.globalAlpha=glow;glowAt(0,-300,360,'rgba(255,220,140,.5)');x.restore()}
  x.fillStyle='#5a4a3a';rr(-110,-50,220,50,8);x.fill();x.fillStyle='#c9a227';x.fillRect(-110,-54,220,8);
  const k=face;x.scale(Math.max(.06,Math.abs(k)),1);const front=k>0,st='#2a2a34',hi='#4a4a5a';
  // legs + dhoti
  x.fillStyle=st;x.fillRect(-44,-150,32,100);x.fillRect(12,-150,32,100);x.fillStyle='#e8b020';x.beginPath();x.moveTo(-70,-300);x.lineTo(-80,-140);x.lineTo(80,-140);x.lineTo(70,-300);x.fill();x.fillStyle='#c0182a';x.fillRect(-80,-160,160,18);
  // torso
  const g=x.createLinearGradient(-70,0,70,0);g.addColorStop(0,hi);g.addColorStop(1,st);x.fillStyle=g;x.beginPath();x.ellipse(0,-350,70,72,0,0,6.28);x.fill();
  // arms: right holds churning rod, left holds rope
  x.lineCap='round';x.strokeStyle=st;x.lineWidth=24;x.beginPath();x.moveTo(62,-390);x.quadraticCurveTo(110,-330,92,-270);x.moveTo(-62,-390);x.quadraticCurveTo(-110,-330,-90,-270);x.stroke();
  x.strokeStyle='#8a6a3a';x.lineWidth=10;x.beginPath();x.moveTo(96,-480);x.lineTo(90,-120);x.stroke();x.fillStyle='#8a6a3a';x.beginPath();x.ellipse(90,-120,20,12,0,0,6.28);x.fill();
  x.strokeStyle='#d8c090';x.lineWidth=6;x.beginPath();x.moveTo(-92,-270);x.bezierCurveTo(-140,-220,-60,-200,-110,-150);x.stroke();
  // ornaments
  if(front){for(let i=0;i<11;i++){const a=Math.PI*.15+i/10*Math.PI*.7;x.fillStyle=i%2?'#f08a20':'#f8d040';x.beginPath();x.arc(Math.cos(a)*62,-390+Math.sin(a)*80,8,0,6.28);x.fill()}x.strokeStyle='#e0b020';x.lineWidth=5;x.beginPath();x.arc(0,-400,40,.3,Math.PI-.3);x.stroke()}
  // head
  x.fillStyle=st;x.fillRect(-14,-430,28,22);x.beginPath();x.ellipse(0,-468,46,52,0,0,6.28);x.fill();
  if(front){[-1,1].forEach(d=>{x.fillStyle='#f6f0e2';x.beginPath();x.ellipse(d*18,-474,12,7,0,0,6.28);x.fill();x.fillStyle='#111';x.beginPath();x.arc(d*18,-474,4.5,0,6.28);x.fill()});
    x.fillStyle='#f4f0e0';x.fillRect(-3,-512,6,26);x.fillStyle='#d8182a';x.fillRect(-1.5,-508,3,18);x.strokeStyle='#d8182a';x.lineWidth=3;x.beginPath();x.arc(0,-452,12,.4,Math.PI-.4);x.stroke();x.fillStyle='#e0b020';[-1,1].forEach(d=>{x.beginPath();x.arc(d*46,-462,8,0,6.28);x.fill()})}
  else{x.fillStyle='#1a1a22';x.beginPath();x.ellipse(0,-470,42,46,0,0,6.28);x.fill()}
  // crown + feather
  x.fillStyle='#d4a017';x.beginPath();x.moveTo(-44,-506);x.lineTo(-34,-570);x.quadraticCurveTo(0,-630,34,-570);x.lineTo(44,-506);x.quadraticCurveTo(0,-518,-44,-506);x.fill();x.fillStyle='#b0182a';x.beginPath();x.arc(0,-552,7,0,6.28);x.fill();
  x.save();x.translate(22,-600);x.rotate(.35);x.fillStyle='#1a8a6a';x.beginPath();x.ellipse(0,-30,16,34,0,0,6.28);x.fill();x.fillStyle='#d4a017';x.beginPath();x.ellipse(0,-30,9,18,0,0,6.28);x.fill();x.fillStyle='#16306a';x.beginPath();x.ellipse(0,-30,5,9,0,0,6.28);x.fill();x.restore();
  x.restore()}
function kindi(cx,cy,w,t,o={}){// silver 3x3 window; o.reveal draws content behind
  const h=w*1.1,c=w/3;x.save();x.fillStyle='#6a3a20';rr(cx-w/2-40,cy-h/2-40,w+80,h+80,14);x.fill();
  x.save();x.beginPath();for(let i=0;i<3;i++)for(let j=0;j<3;j++){x.rect(cx-w/2+i*c+c*.18,cy-h/2+j*h/3+h/3*.16,c*.64,h/3*.68)}x.clip();x.fillStyle='#120a08';x.fillRect(cx-w/2,cy-h/2,w,h);if(o.inside)o.inside();x.restore();
  const sg=x.createLinearGradient(cx-w/2,cy-h/2,cx+w/2,cy+h/2);sg.addColorStop(0,'#f4f6fa');sg.addColorStop(.5,'#9aa2ae');sg.addColorStop(1,'#e8ecf2');x.strokeStyle=sg;x.lineWidth=w*.05;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){rr(cx-w/2+i*c+c*.18,cy-h/2+j*h/3+h/3*.16,c*.64,h/3*.68,10);x.stroke()}
  x.lineWidth=w*.03;x.strokeStyle='#c9a227';rr(cx-w/2-20,cy-h/2-20,w+40,h+40,10);x.stroke();x.restore()}
function lateriteWall(t,crack=0,y0=0){x.fillStyle='#8a3a24';x.fillRect(-300,y0-300,W+600,H+300);for(let r=0;r<30;r++)for(let c=0;c<9;c++){x.fillStyle=shd('#9a4a2e',(hash(r*9+c)-.5)*.25);rr(-40+c*140+(r%2)*70,y0+r*64,132,58,4);x.fill()}
  if(crack>0){x.save();x.strokeStyle='#120806';x.lineWidth=12;x.lineCap='round';x.beginPath();const pts=[[560,520],[520,640],[590,760],[530,880],[600,1000],[540,1120],[580,1240]];const n=Math.max(1,Math.floor(crack*pts.length));pts.slice(0,n+1).forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.restore()}}
function templeRoof(cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#e8dcc4';x.fillRect(-300,-260,600,260);x.fillStyle='#8a3a24';x.beginPath();x.moveTo(-360,-250);x.lineTo(-200,-420);x.lineTo(200,-420);x.lineTo(360,-250);x.fill();
  x.fillStyle='#6a2a18';x.beginPath();x.moveTo(-240,-410);x.lineTo(-120,-540);x.lineTo(120,-540);x.lineTo(240,-410);x.fill();x.fillStyle='#d4a017';x.beginPath();x.arc(0,-560,20,0,6.28);x.fill();
  for(let i=0;i<6;i++){x.fillStyle='#5a4432';x.fillRect(-270+i*104,-240,24,240)}x.fillStyle='#2a1810';x.fillRect(-50,-170,100,170);x.restore()}
function duskSky(t,k=0){skyV(k?['#0e1030','#2a2a5a','#6a4a7a','#c8806a']:['#3a6aa8','#7aa8d0','#d8e4e8','#f0e0c0']);if(!k)cloudBank(t,420,'rgba(255,255,255,.3)',5,6)}
function palms(t){for(let i=0;i<4;i++){const px=[60,260,820,1020][i],py=1300;x.strokeStyle='#5a4a32';x.lineWidth=14;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+20,py-200,px+10,py-420);x.stroke();
  x.fillStyle='#2a6a3a';for(let k=0;k<6;k++){x.save();x.translate(px+10,py-420);x.rotate(k*1.05+Math.sin(t+i)*.05);x.beginPath();x.ellipse(70,0,80,16,0,0,6.28);x.fill();x.restore()}}}
function notes(cx,cy,t,a=1){x.save();x.globalAlpha=a;x.font=F(800,54);x.fillStyle='#FFE9A0';for(let i=0;i<5;i++){const u=(t*.4+i/5)%1;x.globalAlpha=a*(1-u);x.fillText(i%2?'♪':'♫',cx+Math.sin(u*6+i)*40+i*20,cy-u*360)}x.restore()}
function tambura(L,cx,feet,h){const [hx,hy]=handPos(L,cx,feet,h,0);const [,,h2]=bigT(cx,feet,h);const k=h2/1000;x.save();x.translate(hx,hy);x.rotate(-.35);x.fillStyle='#8a5020';x.beginPath();x.ellipse(0,110*k,46*k,56*k,0,0,6.28);x.fill();x.fillStyle='#6a3a14';x.fillRect(-8*k,-200*k,16*k,260*k);x.strokeStyle='#e8dcc0';x.lineWidth=1.5;for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(i*4*k,-190*k);x.lineTo(i*4*k,150*k);x.stroke()}x.restore()}
function shakeAt(lt,a,d=.9){if(lt<a||lt>a+d)return;const u=(lt-a)/d;x.translate(Math.sin(lt*70)*14*(1-u),Math.cos(lt*53)*8*(1-u))}
// ---- scenes ----
function S1(lt,t){const T=R(2),f=lt<R(1)?-1:Math.cos(Math.PI*(1-ss((lt-R(1))/1.0)));kb(lt,T,1.12,1.0,560,880,560,940,()=>{x.fillStyle='#1a0e0a';x.fillRect(-300,-300,W+600,H+600);glowAt(640,900,520,'rgba(255,200,120,.25)');x.fillStyle='#3a2418';x.fillRect(-300,1380,W+600,800);
    krishna(660,1380,1.2,t,f,f>0?.6:0);putLive(LV.kn,lt,t,170,1500,520,1)});
  tape(lt<R(1)?'भगवान की मूर्ति…':'एक भक्त के लिए घूम गई!',540,250,68,cl(lt/.25))}
function S2(lt,t){const T=R(4)-R(2),c=R(3)-R(2);x.save();shakeAt(lt,c-.1,.8);kb(lt,T,1.0,1.08,540,940,560,900,()=>{lateriteWall(t,ss((lt-c+.2)/.6),160);x.fillStyle='#3a2a1e';x.fillRect(-300,1380,W+600,800);putLive(LV.ks,lt,t,190,1500,500,1)});x.restore();
  tape(lt<c?'मंदिर की पिछली दीवार…':'दरार पड़ गई!',540,250,72,cl(lt/.25))}
function S3(lt,t){const T=R(6)-R(4);kb(lt,T,1.08,1.0,540,900,540,940,()=>{lateriteWall(t,0,0);kindi(470,860,420,t,{inside:()=>{glowAt(470,860,360,'rgba(255,200,110,.4)');krishna(470,1120,.62,t,1,.4)}});x.fillStyle='#3a2a1e';x.fillRect(-300,1380,W+600,800);putLive(LV.w,lt,t,900,1500,440,1)});
  countTo(9,' छेद',470,440,100,(lt-(R(5)-R(4)))/.9);tape(lt<R(5)-R(4)?'और आज भी दर्शन…':'नौ छेदों वाली खिड़की!',540,250,68,cl(lt/.25))}
function S4(lt,t){const T=R(10)-R(6);
  if(lt<1.8){x.fillStyle='#0c1424';x.fillRect(0,0,W,H);duskSky(t);x.fillStyle='rgba(8,12,24,.6)';x.fillRect(0,0,W,H);indiaMap(540,880,660,lt/.9,[.28,.75],'उडुपी • कर्नाटक');tape('कर्नाटक',540,250,78,cl(lt/.25));return}
  const l=lt-1.8,k2=R(8)-R(6);kb(l,T,1.1,1.0,540,980,540,1000,()=>{duskSky(t);palms(t);x.fillStyle='#b0a080';x.fillRect(-300,1300,W+600,800);templeRoof(540,1300,.95);putLive(LV.m,l,t,200,1500,500,1);putLive(LV.w,l,t,880,1500,480,1)});
  if(lt>k2)lab('कनकन किंडी',540,440,72,(lt-k2)/.35,CAPC[0]);tape(lt<k2?'उडुपी का श्री कृष्ण मठ':'और ये है…',540,250,68,cl(l/.25))}
function S5(lt,t){const T=R(13)-R(10);kb(lt,T,1.12,1.0,540,860,540,940,()=>{duskSky(t);palms(t);x.fillStyle='#b0a080';x.fillRect(-300,1300,W+600,800);putLive(LV.k,lt,t,540,1500,700,1);tambura(LV.k,540,1500,700)});
  lab('सोलहवीं सदी',540,440,58,(lt-(R(11)-R(10)))/.35,CAPC[1]);tape(lt<R(12)-R(10)?'कहते हैं…':'भक्त कवि कनकदास',540,250,72,cl(lt/.25))}
function S6(lt,t){const T=R(15)-R(13);kb(lt,T,1.0,1.1,540,820,540,760,()=>{x.fillStyle='#1a0e0a';x.fillRect(-300,-300,W+600,H+600);glowAt(800,900,420,'rgba(255,200,120,.2)');x.fillStyle='#3a2418';x.fillRect(-300,1380,W+600,800);krishna(820,1300,.8,t,-1);putLive(LV.mq,lt,t,380,1500,700,1)});
  x.save();x.font=F(900,140);x.textAlign='center';x.fillStyle=CAPC[0];x.globalAlpha=ss((lt-.3)/.4);x.fillText('?',840+Math.sin(t*3)*8,560);x.restore();tape(lt<R(14)-R(13)?'तो कृष्ण ने…':'मुँह क्यों फेर लिया?',540,250,70,cl(lt/.25))}
function S7(lt,t){const T=R(21)-R(15);kb(lt,T,1.08,1.0,540,960,540,1000,()=>{duskSky(t,1);x.fillStyle='#6a2a1a';x.fillRect(-300,560,W+600,800);for(let r=0;r<12;r++)for(let c=0;c<9;c++){x.fillStyle=shd('#7a3420',(hash(r*9+c)-.5)*.25);rr(-40+c*140+(r%2)*70,580+r*66,132,60,4);x.fill()}
    x.fillStyle='#4a3a2a';x.fillRect(-300,1360,W+600,800);putLive(LV.k,lt,t,520,1500,620,1);tambura(LV.k,520,1500,620);notes(760,800,t)});
  if(lt>R(17)-R(15))lab('एक भक्त — कनकदास',540,440,54,(lt-(R(17)-R(15)))/.35,CAPC[0]);if(lt>R(19)-R(15)){x.save();x.font=F(900,120);x.textAlign='center';x.fillStyle=CAPC[1];x.globalAlpha=ss((lt-(R(19)-R(15)))/.4);x.fillText('?',880+Math.sin(t*3)*8,640);x.restore()}
  tape(lt<R(16)-R(15)?'जवाब…':(lt<R(18)-R(15)?'मंदिर के पीछे… एक भक्त':'आपका जवाब? कमेंट करें'),540,250,lt<R(18)-R(15)?66:62,cl(lt/.25))}
function S8(lt,t){const T=R(25)-R(21),b=R(23)-R(21);
  if(lt<b){kb(lt,b+.4,1.0,1.08,540,940,540,900,()=>{duskSky(t);x.fillStyle='#b0a080';x.fillRect(-300,1300,W+600,800);templeRoof(540,1300,.9);putLive(LV.p,lt,t,780,1500,540,1);putLive(LV.ks,lt,t,240,1500,520,1)});
    lab('अंदर नहीं!',760,430,60,(lt-.3)/.3,'#FF7A6A');tape('कनकदास को रोका',540,250,72,cl(lt/.25));return}
  const l=lt-b;kb(l,T-b,1.08,1.0,540,960,540,1000,()=>{duskSky(t,1);x.fillStyle='#6a2a1a';x.fillRect(-300,560,W+600,800);for(let r=0;r<12;r++)for(let c=0;c<9;c++){x.fillStyle=shd('#7a3420',(hash(r*9+c)-.5)*.25);rr(-40+c*140+(r%2)*70,580+r*66,132,60,4);x.fill()}
    x.fillStyle='#4a3a2a';x.fillRect(-300,1360,W+600,800);putLive(LV.k,l,t,400,1500,600,1);tambura(LV.k,400,1500,600);notes(700,820,t,ss(l/.5))});
  factCard('1','पीछे बैठकर भजन',540,440,(l-.3)/.4,46);tape(lt<R(24)-R(21)?'तो वो पीछे बैठकर…':'भजन गाने लगे',540,250,70,cl(l/.25))}
function S9(lt,t){const T=R(29)-R(25),c=R(26)-R(25),tu=R(27)-R(25);const f=lt<tu?-1:Math.cos(Math.PI*(1-ss((lt-tu)/1.2)));x.save();shakeAt(lt,0,1.2);shakeAt(lt,c,.7);
  kb(lt,T,1.04,1.0,540,960,540,960,()=>{x.fillStyle='#160c08';x.fillRect(-300,-300,W+600,H+600);x.fillStyle='#3a2418';x.fillRect(-300,1380,W+600,800);glowAt(300,1000,420,'rgba(255,200,120,'+(f>0?.4:.15)+')');krishna(300,1380,.95,t,f,f>0?.7:0);
    x.fillStyle='#8a3a24';x.fillRect(560,300,90,1080);x.fillStyle='#120806';const cr=ss((lt-c)/.5);if(cr>0){x.beginPath();x.moveTo(605,700-200*cr);x.lineTo(585,800);x.lineTo(620,900);x.lineTo(590,1000+200*cr);x.lineTo(612,1000+200*cr);x.lineTo(640,900);x.lineTo(605,800);x.lineTo(625,700-200*cr);x.fill();
      x.save();x.globalCompositeOperation='screen';x.fillStyle='rgba(255,210,130,'+(.4*cr)+')';x.beginPath();x.moveTo(610,700);x.lineTo(1080,560);x.lineTo(1080,1300);x.lineTo(610,1100);x.fill();x.restore()}
    putLive(f>0?LV.kn:LV.k,f>0?lt-tu-.8:lt,t,860,1500,500,1)});x.restore();
  lab('अंदर',300,440,48,(lt-.2)/.3,'#F7EBD3');lab('बाहर',860,440,48,(lt-.4)/.3,'#F7EBD3');
  tape(lt<c?'तभी धरती हिली!':(lt<tu?'दीवार में दरार!':(lt<R(28)-R(25)?'मूर्ति घूमकर…':'कनकदास की ओर!')),540,250,70,cl(lt/.25))}
function S10(lt,t){const T=R(33)-R(29),m=ss((lt-.4)/1.4);kb(lt,T,1.08,1.0,540,880,540,920,()=>{lateriteWall(t,1-m,0);x.save();x.globalAlpha=m;kindi(540,860,480,t,{inside:()=>{glowAt(540,860,400,'rgba(255,200,110,.45)');krishna(540,1160,.7,t,1,.5)}});x.restore();
    x.fillStyle='#3a2a1e';x.fillRect(-300,1380,W+600,800);putLive(LV.kn,lt,t,180,1500,460,1)});
  factCard('2','कनकन किंडी = कनक की खिड़की',540,440,(lt-(R(31)-R(29)))/.4,42);tape(lt<R(30)-R(29)?'वो दरार…':'खिड़की बन गई',540,250,72,cl(lt/.25))}
function S11(lt,t){const T=R(36)-R(33);kb(lt,T,1.0,1.08,540,940,540,900,()=>{lateriteWall(t,0,0);kindi(540,820,460,t,{inside:()=>{glowAt(540,820,400,'rgba(255,200,110,.45)');krishna(540,1110,.66,t,1,.5)}});x.fillStyle='#3a2a1e';x.fillRect(-300,1380,W+600,800);
    putLive(LV.w,lt,t,190,1500,470,1);putLive(LV.m,lt,t,880,1500,480,1)});
  factCard('3','चाँदी की नवग्रह खिड़की',540,440,(lt-(R(35)-R(33)))/.4,44);tape(lt<R(34)-R(33)?'आज भी हर भक्त…':'इसी खिड़की से दर्शन',540,250,68,cl(lt/.25))}
function S12(lt,t){const T=R(38)-R(36);kb(lt,T,1.0,1.08,540,840,540,780,()=>{lateriteWall(t,0,0);kindi(800,760,300,t,{inside:()=>{glowAt(800,760,260,'rgba(255,200,110,.45)');krishna(800,960,.45,t,1,.5)}});x.fillStyle='#3a2a1e';x.fillRect(-300,1380,W+600,800);putLive(LV.kn,lt,t,360,1500,680,1)});
  tape(lt<R(37)-R(36)?'कृष्ण की उलटी दिशा…':'आपको पता थी?',540,250,70,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{lateriteWall(t,0,0);kindi(540,900,420,t,{inside:()=>{glowAt(540,900,380,'rgba(255,200,110,.5)');krishna(540,1170,.62,t,1,.6)}});x.fillStyle='#3a2a1e';x.fillRect(-300,1380,W+600,800);
  putLive(LV.kn,9,t,170,1500,450,1);putLive(LV.w,9,t,910,1500,440,1)},{cmt:'जय श्री कृष्ण',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(38)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(4),f:S3,tr:'iris2',d:.6},{at:R(6),f:S4,tr:'leak',d:.5},{at:R(10),f:S5,tr:'push',d:.5},{at:R(13),f:S6,tr:'match',d:.5},{at:R(15),f:S7,tr:'dip',d:.5},
  {at:R(21),f:S8,tr:'fade',d:.6},{at:R(25),f:S9,tr:'whip',d:.4},{at:R(29),f:S10,tr:'leak',d:.5},{at:R(33),f:S11,tr:'push',d:.5},{at:R(36),f:S12,tr:'iris2',d:.6},{at:R(38),f:OUT,tr:'match',d:.5}];
function events(){ev(0,'drone',.45);ev(.1,'hit',.55);ev(R(1),'whoosh',.45);ev(R(1)+.5,'boom',.6);ev(R(2)-.3,'whoosh',.4);ev(R(3)-.1,'rumble',.55);ev(R(3),'hit',.6);ev(R(4)-.3,'whoosh',.35);ev(R(5),'tick',.4);ev(R(5)+.9,'bell',.5);
  ev(R(6)-.3,'whoosh',.4);ev(R(7),'bell',.45);ev(R(9),'hit',.55);ev(R(10)-.3,'whoosh',.35);ev(R(11),'tick',.4);ev(R(12),'swell',.45);ev(R(13)-.2,'whoosh',.35);ev(R(14),'riser',.5);ev(R(15),'hit',.55);ev(R(16),'bell',.4);
  ev(R(21),'drone',.4);ev(R(22),'stamp',.5);ev(R(23)-.3,'whoosh',.35);ev(R(24),'sparkle',.4);ev(R(25)-.3,'whoosh',.4);ev(R(25),'rumble',.6);ev(R(25)+.1,'boom',.55);ev(R(26),'stone',.55);ev(R(26)+.05,'hit',.6);ev(R(27),'whoosh',.45);ev(R(28),'shankh',.5);ev(R(28)+.2,'sparkle',.45);
  ev(R(29)-.3,'whoosh',.35);ev(R(30),'bell',.45);ev(R(31),'tick',.4);ev(R(33)-.3,'whoosh',.35);ev(R(35),'hit',.5);ev(R(36)-.3,'whoosh',.35);ev(R(37),'tick',.35);outroHumanEv(R(38),{c:.5})}
