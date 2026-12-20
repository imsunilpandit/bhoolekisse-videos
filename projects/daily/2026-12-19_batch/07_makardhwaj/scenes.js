var BIGF=1,CAPY=1420;
// 07 Makardhwaj — Hanuman ji's son (born of a sweat drop swallowed by a makara), Hanuman Dandi temple, Bet Dwarka — trend26.
// PALETTE: sindoor orange + deep Arabian-sea teal + Patala violet/ember. Signature: one glowing golden sweat drop falling into the sea; the makara fish.
TONE={warm:'rgba(255,150,70,.12)',shadow:'rgba(15,35,60,.24)',k:1};CAPC=['#FF9A3A','#6FE0E8'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[17],OUTRO=P[39];
KEYW=['ब्रह्मचारी','बेटा','पसीने','बूँद','युद्ध','मकरध्वज','बेट','द्वारका','दांडी','लंका','समुद्र','मकर','मछली','अहिरावण','पाताल','द्वारपाल।','रोका!','बाँधा','छुड़ा'];
const HANS={skin:'#cf4e1c',build:1.28,top:'bare',bottom:'dhoti',botCol:'#b81e18',border:'#e0aa22',waist:'#e0aa22',vanar:1,muzzle:'#e3955e',crown:mukut(),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',janeu:1,tail:1,browCol:'#4a1606',tilak:'#f4e3b0'};
const HAN=person(Object.assign({},HANS,{gada:'hand'}));const HAN0=person(Object.assign({},HANS,{gada:0}));
const MKS={skin:'#c87a3a',build:1.15,top:'bare',bottom:'dhoti',botCol:'#14707a',border:'#d4a017',waist:'#d4a017',vanar:1,muzzle:'#ecb07a',crown:mukut('#c8ccd6','#1a8a8a'),kundal:1,necklace:'#c8ccd6',armband:'#c8ccd6',tail:1,browCol:'#4a2006',tilak:'#f4e3b0'};
const MAK=person(Object.assign({},MKS,{gada:'hand'}));const MAK0=person(Object.assign({},MKS,{gada:0}));
const AHI=person({skin:'#3a3048',top:'bare',bottom:'dhoti',botCol:'#4a1030',border:'#c9a227',crown:mukut('#8a6a20','#6a0a2a'),mous:'#0a0808',beard:'#0a0808',hair:RH.short('#0a0808'),armband:'#c9a227',necklace:'#c9a227',build:1.2});
const RAM=person({skin:'#4a6a9a',top:'bare',bottom:'dhoti',botCol:'#f0b020',border:'#b81e18',crown:mukut('#e0b020','#b0182a'),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4e3b0',prop:PROP.bow});
const LAK=person({skin:'#e0ac80',top:'bare',bottom:'dhoti',botCol:'#e8a020',border:'#2a6a3a',crown:mukut('#e0b020','#2a6a3a'),kundal:1,necklace:'#d4a017',armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4e3b0'});
const BHK=person({skin:'#9a6a46',top:'kurta',topCol:'#f0a030',bottom:'dhoti',botCol:'#f0e8d0',hair:RH.short('#14100c'),mous:'#14100c',tilak:'#e84a1a',shawl:'#d8402a'});
const LV={};
function setup(){LV.h=LIVE(HAN,(lt,t)=>idle(POSE.holdGada,t,1,.5));LV.hb=LIVE(HAN0,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,2,.5));LV.hn=LIVE(HAN0,(lt,t)=>idle(POSE.namaste,t,3,.5));
  LV.hs=LIVE(HAN,(lt,t)=>idle(smoothPose(POSE.holdGada,POSE.strikeUp,ss((lt-.2)/.4)),t,4,.6));
  LV.m=LIVE(MAK,(lt,t)=>idle(POSE.holdGada,t,5,.5));LV.mb=LIVE(MAK0,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,6,.5));LV.mn=LIVE(MAK0,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,7,.5));
  LV.ms=LIVE(MAK,(lt,t)=>idle(smoothPose(POSE.holdGada,POSE.strikeUp,ss((lt-.3)/.4)),t,8,.6));LV.mt=LIVE(MAK0,(lt,t)=>idle({rsh:.12,rel:.05,lsh:.12,lel:.05,head:.15},t,9,.4));
  LV.a=LIVE(AHI,(lt,t)=>idle(smoothPose({},{rsh:.45,rel:-1.3,lsh:.45,lel:-1.3,head:-.08},ss((lt-.3)/.5)),t,10,.6));
  LV.r=LIVE(RAM,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,11,.5));LV.l=LIVE(LAK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,12,.5));
  LV.rs=LIVE(RAM,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.15,lel:.1,head:.12},t,13,.4));LV.ls=LIVE(LAK,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.15,lel:.1,head:-.12},t,14,.4));
  LV.d=LIVE(BHK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,15,.6));LV.dq=LIVE(BHK,(lt,t)=>idle({rsh:.9,rel:-1.9,head:.18},t,16,.6))}
// ---- world ----
function seaSky(t,k=0){skyV(k==1?['#1a0606','#4a0e0a','#a02a10','#e0601a']:(k==2?['#2a3a6a','#5a7ab0','#e8a070','#f8d0a0']:['#4a8ac0','#8ac0e0','#d8ecf0','#f0e8d0']));if(k!=1)cloudBank(t,420,'rgba(255,255,255,.3)',5,5)}
function sea(t,top,col=['#2a8a9a','#0a3a50']){const g=x.createLinearGradient(0,top,0,H);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);x.fillStyle=g;x.fillRect(-300,top,W+600,H);
  x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=4;for(let i=0;i<9;i++){x.beginPath();for(let k=0;k<=12;k++)x.lineTo(k*100-50,top+30+i*i*14+i*30+Math.sin(k*.9+t*2+i)*8);x.stroke()}}
function lankaFar(t){for(let i=0;i<8;i++){const bx=60+i*130,bh=160+hash(i)*160;x.fillStyle='#2a0e08';x.fillRect(bx,1060-bh,96,bh);x.fillStyle='#c9a227';x.beginPath();x.ellipse(bx+48,1060-bh,48,32,0,Math.PI,0);x.fill();
    for(const [c,kk] of [['#ff4a1a',1],['#ffb02a',.6]]){x.fillStyle=c;x.beginPath();x.moveTo(bx+48-30*kk,1060-bh-10);x.quadraticCurveTo(bx+48+Math.sin(t*7+i)*10,1060-bh-140*kk-Math.sin(t*9+i)*16,bx+48+30*kk,1060-bh-10);x.fill()}}
  glowAt(540,900,700,'rgba(255,120,40,.35)')}
function rockShore(cx,top,w){x.fillStyle='#4a3a30';x.beginPath();x.moveTo(cx-w/2,H+50);x.lineTo(cx-w/2+30,top+30);x.quadraticCurveTo(cx,top-20,cx+w/2-30,top+20);x.lineTo(cx+w/2,H+50);x.fill();x.fillStyle='rgba(255,255,255,.12)';x.fillRect(cx-w/2+40,top+6,w-80,10)}
function makara(cx,cy,s,t,o={}){const mo=o.open||0,fl=o.flip||1;x.save();x.translate(cx,cy);x.scale(s*fl,s);const sw=Math.sin(t*3)*.08;
  const g=x.createLinearGradient(0,-120,0,120);g.addColorStop(0,'#2a8a7a');g.addColorStop(.5,'#1a6a6a');g.addColorStop(1,'#d8c890');
  x.save();x.translate(-260,0);x.rotate(sw);x.fillStyle='#1a5a5a';x.beginPath();x.moveTo(0,0);x.lineTo(-160,-130);x.quadraticCurveTo(-110,0,-160,130);x.closePath();x.fill();x.restore();
  x.fillStyle=g;x.beginPath();x.moveTo(-280,0);x.bezierCurveTo(-200,-150,120,-170,230,-60);x.lineTo(330,-40-mo*50);x.lineTo(240,-8);x.lineTo(240,8);x.lineTo(330,40+mo*40);x.lineTo(230,60);x.bezierCurveTo(120,170,-200,150,-280,0);x.fill();
  x.strokeStyle='rgba(10,40,40,.35)';x.lineWidth=3;for(let r=0;r<3;r++)for(let i=0;i<7;i++){x.beginPath();x.arc(-150+i*50+(r%2)*25,-60+r*45,20,.2,Math.PI-.2);x.stroke()}
  x.fillStyle='#e8b030';x.beginPath();x.moveTo(-60,-130);x.quadraticCurveTo(0,-250,80,-140);x.closePath();x.fill();x.beginPath();x.moveTo(0,110);x.quadraticCurveTo(40,190,90,110);x.fill();
  x.fillStyle='#f4ecd8';x.beginPath();x.arc(170,-60,20,0,6.28);x.fill();x.fillStyle='#111';x.beginPath();x.arc(176,-60,9,0,6.28);x.fill();
  x.strokeStyle='#e8b030';x.lineWidth=8;x.beginPath();x.moveTo(140,-100);x.quadraticCurveTo(170,-190,230,-170);x.stroke();
  if(mo>0){x.fillStyle='#4a1010';x.beginPath();x.moveTo(240,-8);x.lineTo(330,-40-mo*50);x.lineTo(330,40+mo*40);x.lineTo(240,8);x.fill()}x.restore()}
function drop(cx,cy,r,a=1){x.save();x.globalAlpha=a;glowAt(cx,cy,r*4,'rgba(255,220,120,.6)');x.fillStyle='#ffe9a0';x.beginPath();x.moveTo(cx,cy-r*1.8);x.quadraticCurveTo(cx+r*1.1,cy-r*.2,cx+r,cy+r*.2);x.arc(cx,cy+r*.2,r,0,Math.PI);x.quadraticCurveTo(cx-r*1.1,cy-r*.2,cx,cy-r*1.8);x.fill();x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.arc(cx-r*.35,cy-r*.1,r*.25,0,6.28);x.fill();x.restore()}
function patala(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#14081e');g.addColorStop(1,'#2a1028');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);glowAt(540,800,700,'rgba(150,40,120,.25)');
  for(let i=0;i<20;i++){x.fillStyle=shd('#2a1a2a',(hash(i)-.5)*.3);x.beginPath();x.ellipse(hash(i+2)*W,hash(i+3)*1200,90,60,0,0,6.28);x.fill()}x.fillStyle='#231420';x.fillRect(-300,1380,W+600,800)}
function gate(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#3a2a3a';x.fillRect(-260,-760,520,760);x.fillStyle='#0a0610';x.beginPath();x.moveTo(-170,0);x.lineTo(-170,-480);x.quadraticCurveTo(0,-640,170,-480);x.lineTo(170,0);x.fill();
  x.strokeStyle='#c9a227';x.lineWidth=10;x.stroke();x.fillStyle='#c9a227';for(let i=0;i<6;i++){x.beginPath();x.arc(-220+i*88,-730,12,0,6.28);x.fill()}
  [-1,1].forEach(d=>{x.fillStyle='#6a4a2a';x.fillRect(d*220-8,-560,16,80);for(const [c,k] of [['#ff6a1a',1],['#ffd04a',.55]]){x.fillStyle=c;x.beginPath();x.moveTo(d*220-18*k,-560);x.quadraticCurveTo(d*220+Math.sin(t*8+d)*6,-640*1-k*20,d*220+18*k,-560);x.fill()}glowAt(d*220,-600,120,'rgba(255,150,60,.35)')});x.restore()}
function templeIn(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#4a1a10');g.addColorStop(1,'#1a0a06');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);glowAt(540,800,620,'rgba(255,140,60,.3)');
  x.fillStyle='#c8501e';x.beginPath();x.moveTo(140,1380);x.lineTo(140,560);x.quadraticCurveTo(540,280,940,560);x.lineTo(940,1380);x.fill();x.fillStyle='#e0aa22';x.lineWidth=12;x.strokeStyle='#e0aa22';x.beginPath();x.moveTo(140,1380);x.lineTo(140,560);x.quadraticCurveTo(540,280,940,560);x.lineTo(940,1380);x.stroke();
  for(let i=0;i<12;i++){x.fillStyle=i%2?'#f08a20':'#f8d040';x.beginPath();x.arc(170+i*67,620-Math.sin(i/11*Math.PI)*120,13,0,6.28);x.fill()}x.fillStyle='#5a2e1a';x.fillRect(-300,1380,W+600,800);for(let i=0;i<6;i++)diya(150+i*156,1420,1.0,t,i)}
function rope(L,cx,feet,h){const [c2,f2,h2]=bigT(cx,feet,h);x.save();x.strokeStyle='#d8b060';x.lineWidth=h2*.018;for(let i=0;i<4;i++){const y=f2-h2*(.6-i*.05);x.beginPath();x.ellipse(c2,y,h2*.12,h2*.022,0,0,6.28);x.stroke()}x.restore()}
function clash(cx,cy,t,p){if(p<=0||p>1)return;x.save();x.globalAlpha=1-p;glowAt(cx,cy,260,'rgba(255,240,180,.9)');x.strokeStyle='#fff6c0';x.lineWidth=6;for(let i=0;i<12;i++){const a=i/12*6.28,r=40+p*220;x.beginPath();x.moveTo(cx+Math.cos(a)*30,cy+Math.sin(a)*30);x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);x.stroke()}x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(3),m=ss((lt-R(2)+.1)/.5);kb(lt,T,1.12,1.0,540,900,540,980,()=>{seaSky(t,2);sea(t,1180);rockShore(540,1330,1300);putLive(LV.h,lt,t,lerp(540,330,m),1500,700,1);if(m>0)putLive(LV.mb,lt-R(2),t,790,1500,560,m)});
  tape(lt<R(1)?'बाल ब्रह्मचारी…':(lt<R(2)?'फिर भी…':'एक बेटा!'),540,250,74,cl(lt/.25))}
function S2(lt,t){const T=R(6)-R(3),u=ss((lt-.8)/(T-1.2));kb(lt,T,1.0,1.08,540,900,540,940,()=>{seaSky(t,2);sea(t,1180);rockShore(260,1240,620);putLive(LV.hn,lt,t,230,1500,520,1);
    const dx=lerp(330,640,u),dy=lerp(700,1260,u*u);drop(dx,dy,22,1-ss((u-.95)/.05));if(u>.95){x.strokeStyle='rgba(255,240,180,.8)';x.lineWidth=4;const r=(lt-(.8+.95*(T-1.2)))*160;x.beginPath();x.ellipse(640,1270,r,r*.25,0,0,6.28);x.stroke()}});
  lab('सिर्फ़ 1 बूँद!',700,520,64,(lt-(R(5)-R(3)))/.3,'#FFE9A0');tape(lt<R(4)-R(3)?'वो बेटा…':'पसीने की एक बूँद',540,250,72,cl(lt/.25))}
function S3(lt,t){const T=R(9)-R(6),hit=R(8)-R(6);kb(lt,T,1.0,1.1,540,960,540,920,()=>{patala(t);gate(540,1380,.9,t);
    const sh=lt>hit?Math.sin(lt*60)*10*Math.max(0,1-(lt-hit)/.5):0;putLive(LV.h,lt,t,260+sh,1500,600,1);putLive(LV.m,lt,t,800-sh,1500,560,1)});clash(540,820,t,(lt-hit)/.6);
  lab('पिता',260,520,52,(lt-.4)/.3,CAPC[0]);lab('बेटा',830,560,52,(lt-.6)/.3,CAPC[1]);tape(lt<R(7)-R(6)?'पहली मुलाक़ात…':(lt<hit?'पिता vs बेटा':'युद्ध!'),540,250,74,cl(lt/.25))}
function S4(lt,t){const T=R(13)-R(9),m1=R(11)-R(9),m2=R(12)-R(9);
  if(lt<m1){kb(lt,m1+.5,1.12,1.0,540,820,540,900,()=>{seaSky(t,0);sea(t,1200);rockShore(540,1330,1300);putLive(LV.mb,lt,t,540,1500,700,1)});lab('मकरध्वज',540,440,78,(lt-.5)/.35,CAPC[1]);tape('ये हैं…',540,250,72,cl(lt/.25));return}
  if(lt<m2){const l=lt-m1;x.fillStyle='#0c1a24';x.fillRect(0,0,W,H);seaSky(t,0);x.fillStyle='rgba(8,20,30,.6)';x.fillRect(0,0,W,H);indiaMap(540,880,660,l/.9,[.05,.40],'बेट द्वारका • गुजरात');tape('गुजरात',540,250,78,cl(l/.25));return}
  const l=lt-m2;kb(l,T-m2,1.1,1.0,540,960,540,1000,()=>{seaSky(t,0);sea(t,1250);x.fillStyle='#d8c8a0';x.fillRect(-300,1330,W+600,700);
    x.save();x.translate(540,1330);x.fillStyle='#f0e4c8';x.fillRect(-220,-360,440,360);x.fillStyle='#c8501e';x.beginPath();x.moveTo(-240,-360);x.lineTo(0,-620);x.lineTo(240,-360);x.fill();x.fillStyle='#e0aa22';x.fillRect(-4,-760,8,150);x.fillStyle='#e8501a';x.beginPath();x.moveTo(4,-760);x.lineTo(90+Math.sin(t*4)*8,-730);x.lineTo(4,-700);x.fill();
    x.fillStyle='#3a2010';x.beginPath();x.moveTo(-70,0);x.lineTo(-70,-180);x.quadraticCurveTo(0,-250,70,-180);x.lineTo(70,0);x.fill();x.restore();putLive(LV.d,l,t,880,1500,520,1)});tape('हनुमान दांडी मंदिर',540,250,72,cl(l/.25))}
function S5(lt,t){const T=R(15)-R(13);kb(lt,T,1.0,1.08,540,940,540,900,()=>{templeIn(t);putLive(LV.hb,lt,t,330,1500,600,1);putLive(LV.mb,lt,t,760,1500,540,1)});
  factCard('1','पिता-पुत्र साथ पूजे जाते हैं',540,440,(lt-(R(14)-R(13))+.2)/.4,42);tape('यहाँ हनुमान जी…',540,250,72,cl(lt/.25))}
function S6(lt,t){const T=R(17)-R(15);kb(lt,T,1.0,1.1,540,820,540,760,()=>{templeIn(t);putLive(LV.dq,lt,t,420,1500,700,1)});
  x.save();x.font=F(900,150);x.textAlign='center';x.fillStyle=CAPC[0];x.globalAlpha=ss((lt-.3)/.4);x.fillText('?',870+Math.sin(t*3)*8,720);x.restore();tape(lt<R(16)-R(15)?'ब्रह्मचारी का बेटा…':'कैसे हुआ?',540,250,74,cl(lt/.25))}
function S7(lt,t){const T=R(22)-R(17);kb(lt,T,1.08,1.0,540,960,540,1000,()=>{seaSky(t,1);sea(t,1080,['#3a2a3a','#0a1020']);lankaFar(t);x.save();x.beginPath();x.rect(-300,1120,W+600,H);x.clip();makara(540+Math.sin(t*.5)*120,1500,1.3,t,{flip:Math.cos(t*.5)>0?1:-1});x.restore()});
  if(lt>R(18)-R(17))lab('लंका का समुद्र',540,460,58,(lt-(R(18)-R(17)))/.35,CAPC[1]);tape(lt<R(18)-R(17)?'जवाब…':(lt<R(19)-R(17)?'लंका के समुद्र में':'आपका जवाब? कमेंट करें'),540,250,lt<R(19)-R(17)?72:62,cl(lt/.25))}
function S8(lt,t){const T=R(27)-R(22),dr=R(25)-R(22),sw=R(26)-R(22),u=ss((lt-dr)/(sw-dr+.4));kb(lt,T,1.0,1.06,540,980,540,1000,()=>{seaSky(t,1);lankaFar(t);sea(t,1080,['#4a3a4a','#0a1a30']);rockShore(300,1250,620);
    putLive(LV.hb,lt,t,250,1500,560,1);x.save();x.beginPath();x.rect(-300,1110,W+600,H);x.clip();makara(lerp(1200,780,ss((lt-dr)/1.2)),1520,1.0,t,{flip:-1,open:lt>sw-.4&&lt<sw+.4?1:0});x.restore();
    if(lt>dr&&u<1){const dx=lerp(330,700,u),dy=lerp(820,1460,u*u);drop(dx,dy,20,1)}});
  if(lt>sw)factCard('2','पसीने की बूँद → मकर मछली',540,440,(lt-sw)/.4,42);tape(lt<R(24)-R(22)?'लंका जलाकर…':(lt<dr?'हनुमान जी समुद्र में नहाए':(lt<sw?'पसीने की एक बूँद…':'मकर ने निगल ली!')),540,250,66,cl(lt/.25))}
function S9(lt,t){const T=R(30)-R(27),g=R(28)-R(27);
  if(lt<g){kb(lt,g+.4,1.12,1.0,540,880,540,940,()=>{seaSky(t,0);sea(t,1200);rockShore(540,1330,1300);glowAt(540,900,500,'rgba(255,230,150,'+(.6*(1-ss(lt/g)))+')');putLive(LV.mn,lt,t,540,1500,700,ss(lt/.5))});tape('जन्मे मकरध्वज',540,250,74,cl(lt/.25));return}
  const l=lt-g;kb(l,T-g,1.08,1.0,540,960,540,1000,()=>{patala(t);gate(540,1380,1.0,t);putLive(LV.m,l,t,540,1500,640,1)});lab('पाताल का द्वारपाल',540,440,62,(l-(R(29)-R(28)))/.35,CAPC[1]);tape(l<R(29)-R(28)?'जो बने…':'अहिरावण का द्वारपाल',540,250,68,cl(l/.25))}
function S10(lt,t){const T=R(34)-R(30),h1=R(32)-R(30),h2=R(33)-R(30);
  if(lt<h1){kb(lt,h1+.4,1.0,1.08,540,960,540,920,()=>{patala(t);putLive(LV.rs,lt,t,560,1500,500,1);putLive(LV.ls,lt,t,880,1500,480,1);x.strokeStyle='#5a4a4a';x.lineWidth=12;for(let i=0;i<7;i++){x.beginPath();x.moveTo(430+i*90,560);x.lineTo(430+i*90,1700);x.stroke()}x.fillRect(400,540,640,20);
      putLive(LV.a,lt,t,200,1500,640,1)});lab('अहिरावण',230,420,56,(lt-.2)/.3,'#FF7A6A');tape(lt<R(31)-R(30)?'अहिरावण…':'राम-लक्ष्मण को पाताल ले गया',540,250,60,cl(lt/.25));return}
  const l=lt-h1;kb(l,T-h1,1.1,1.0,540,960,540,1000,()=>{patala(t);gate(540,1380,1.0,t);putLive(LV.h,l,t,240,1500,600,1);putLive(LV.m,l,t,800,1500,580,1)});
  if(lt>h2)lab('रास्ता रोका!',540,430,64,(lt-h2)/.3,'#FF7A6A');tape(lt<h2?'हनुमान जी पहुँचे…':'बेटे ने रोका!',540,250,72,cl(l/.25))}
function S11(lt,t){const T=R(37)-R(34),f=R(35)-R(34);
  if(lt<f){kb(lt,f+.4,1.0,1.08,540,960,540,920,()=>{patala(t);gate(540,1380,.9,t);putLive(LV.hb,lt,t,260,1500,600,1);putLive(LV.mt,lt,t,800,1500,560,1);rope(LV.mt,800,1500,560)});tape('हराकर… बाँधा',540,250,74,cl(lt/.25));return}
  const l=lt-f;kb(l,T-f,1.08,1.0,540,960,540,1000,()=>{seaSky(t,2);sea(t,1220);rockShore(540,1330,1300);glowAt(540,900,600,'rgba(255,220,150,.35)');putLive(LV.r,l,t,230,1500,560,1);putLive(LV.hn,l,t,540,1500,600,1);putLive(LV.l,l,t,860,1500,540,1)});
  factCard('3','राम-लक्ष्मण मुक्त',540,440,(l-.3)/.4,46);tape('राम-लक्ष्मण छुड़ा लाए',540,250,68,cl(l/.25))}
function S12(lt,t){const T=R(39)-R(37);kb(lt,T,1.0,1.08,540,880,540,820,()=>{templeIn(t);putLive(LV.hb,lt,t,300,1500,640,1);putLive(LV.mb,lt,t,780,1500,600,1)});
  x.save();x.font=F(900,120);x.textAlign='center';x.fillStyle=CAPC[0];x.globalAlpha=ss((lt-.4)/.4);x.fillText('?',540+Math.sin(t*3)*6,560);x.restore();tape(lt<R(38)-R(37)?'पिता और पुत्र…':'आपको पता थी?',540,250,72,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{templeIn(t);putLive(LV.hb,9,t,300,1500,600,1);putLive(LV.mb,9,t,770,1500,560,1)},{cmt:'जय बजरंगबली',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(39)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'leak',d:.5},{at:R(6),f:S3,tr:'whip',d:.4},{at:R(9),f:S4,tr:'iris2',d:.6},{at:R(13),f:S5,tr:'push',d:.5},{at:R(15),f:S6,tr:'match',d:.5},{at:R(17),f:S7,tr:'dip',d:.5},
  {at:R(22),f:S8,tr:'fade',d:.6},{at:R(27),f:S9,tr:'whip',d:.4},{at:R(30),f:S10,tr:'leak',d:.5},{at:R(34),f:S11,tr:'push',d:.5},{at:R(37),f:S12,tr:'iris2',d:.6},{at:R(39),f:OUT,tr:'match',d:.5}];
function events(){ev(0,'drone',.45);ev(.1,'hit',.6);ev(R(1),'riser',.4);ev(R(2),'boom',.6);ev(R(3)-.3,'whoosh',.4);ev(R(4)+.5,'sparkle',.4);ev(R(5),'hit',.6);ev(R(5)+1.2,'water',.5);ev(R(6)-.2,'whoosh',.4);ev(R(7),'drone',.4);ev(R(8),'boom',.7);ev(R(8)+.05,'clap',.5);
  ev(R(9)-.3,'whoosh',.4);ev(R(10),'hit',.55);ev(R(11),'tick',.4);ev(R(12),'bell',.5);ev(R(13)-.3,'whoosh',.35);ev(R(14),'shankh',.45);ev(R(15)-.2,'whoosh',.35);ev(R(16),'riser',.5);ev(R(17),'hit',.55);ev(R(18),'wave',.5);
  ev(R(22),'fire',.45);ev(R(24),'splash',.45);ev(R(25),'sparkle',.45);ev(R(26),'hit',.6);ev(R(26)+.1,'splash',.5);ev(R(27)-.3,'whoosh',.4);ev(R(27),'swell',.45);ev(R(29),'boom',.5);ev(R(30)-.3,'whoosh',.35);ev(R(30),'thunder',.45);
  ev(R(32),'stone',.45);ev(R(33),'hit',.65);ev(R(33)+.3,'clap',.45);ev(R(34)-.3,'whoosh',.4);ev(R(34)+.4,'pull',.45);ev(R(35),'shankh',.45);ev(R(36),'sparkle',.45);ev(R(37)-.3,'whoosh',.35);ev(R(38),'tick',.4);outroHumanEv(R(39),{c:.5})}
