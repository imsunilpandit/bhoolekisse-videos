var BIGF=1,CAPY=1420;
// 08 Kiranotsav, Kolhapur Mahalakshmi (Ambabai) — setting sun's rays reach the goddess: feet, chest, whole murti — trend26.
// PALETTE: black basalt + molten sunset gold + kumkum red + saree green. Signature: a golden light band climbing the murti; doorways in a row with one straight beam.
TONE={warm:'rgba(255,170,80,.13)',shadow:'rgba(40,20,40,.22)',k:1};CAPC=['#FFC24A','#FF7A9A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[17],OUTRO=P[41];
KEYW=['दो','सूरज,','चरण','किरणें','दरवाज़े','छाती','पूरी','मूर्ति!','कोल्हापुर','महालक्ष्मी','किरणोत्सव।','सूर्य','दिशा','तेरह','पश्चिम','सीध','जनवरी','नवंबर','मिनट,','पत्थरों'];
const BHK=person({female:1,skin:'#a87048',top:'blouse',topCol:'#2a8a4a',bottom:'saree',botCol:'#c8183a',border:'#f0c020',pallu:'#c8183a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',bangle:'#2a8a4a'});
const BHK2=person({skin:'#8a5a3a',top:'kurta',topCol:'#f4ecd8',bottom:'dhoti',botCol:'#f4ecd8',border:'#c9a227',crown:turban('#e8a020'),mous:'#120e0c',tilak:'#e84a1a',shawl:'#c8302a'});
const SURYADEV=person({skin:'#f0b050',top:'bare',bottom:'dhoti',botCol:'#d83a1a',border:'#f0d040',crown:mukut('#f0c020','#d83a1a'),kundal:1,necklace:'#f0c020',garland:1,armband:'#f0c020',hair:RH.short('#3a1a08'),tilak:'#c8181a'});
const SHIL=person({skin:'#7a4e30',top:'bare',bottom:'dhoti',botCol:'#d8c8a8',border:'#6a3a1a',crown:turban('#c8501e'),mous:'#100c0a',build:1.1});
const SHIL2=person({skin:'#8a5a38',top:'kurta',topCol:'#b8a070',bottom:'dhoti',botCol:'#e8dcc4',hair:RH.short('#100c0a'),beard:'#3a3a3a',mous:'#3a3a3a'});
const LV={};
function setup(){LV.w=LIVE(BHK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,1,.6));LV.wq=LIVE(BHK,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,2,.6));LV.wp=LIVE(BHK,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,3,.6));
  LV.m=LIVE(BHK2,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,4,.6));LV.mq=LIVE(BHK2,(lt,t)=>idle({rsh:.9,rel:-1.9,head:.18},t,5,.6));
  LV.s=LIVE(SURYADEV,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,6,.5));
  LV.k1=LIVE(SHIL,(lt,t)=>idle({rsh:.7+.35*Math.sin(t*4),rel:-1.3,lsh:.5,lel:-1.3,head:.2},t,7,.5));LV.k2=LIVE(SHIL2,(lt,t)=>idle(smoothPose({},{lsh:.35,lel:-1.6,rsh:.25,rel:-.2,head:.1},ss((lt-.3)/.5)),t,8,.5))}
// ---- world ----
function devi(cx,by,s,t,lit=0,o={}){x.save();x.translate(cx,by);x.scale(s,s);
  // prabhavali arch
  x.strokeStyle='#c9a227';x.lineWidth=16;x.beginPath();x.moveTo(-200,-40);x.lineTo(-200,-470);x.arc(0,-470,200,Math.PI,0);x.lineTo(200,-40);x.stroke();x.lineWidth=5;x.strokeStyle='#f0d060';for(let i=0;i<14;i++){const a=Math.PI+i/13*Math.PI;x.beginPath();x.arc(Math.cos(a)*226,-470+Math.sin(a)*226,8,0,6.28);x.stroke()}
  const draw=(dark)=>{const st=dark?'#2a2624':'#e8b860',sh=(c,a)=>dark?shd(c,a):shd(c,a+.15);
    x.fillStyle=sh('#5a4a3a',0);rr(-130,-56,260,56,8);x.fill();
    // naga hood behind head
    x.fillStyle=dark?'#1e3a2a':'#c8a040';for(let i=-2;i<=2;i++){x.beginPath();x.ellipse(i*36,-610+Math.abs(i)*16,26,44,i*.2,0,6.28);x.fill()}
    // saree skirt
    x.fillStyle=dark?'#1a6a3a':'#f0c050';x.beginPath();x.moveTo(-80,-330);x.lineTo(-140,-56);x.lineTo(140,-56);x.lineTo(80,-330);x.closePath();x.fill();
    x.fillStyle=dark?'#c8182a':'#ffd070';x.fillRect(-140,-90,280,22);x.beginPath();x.moveTo(-80,-330);x.lineTo(-20,-330);x.lineTo(-70,-90);x.lineTo(-120,-90);x.closePath();x.fill();
    // upper arms
    x.lineCap='round';x.strokeStyle=st;x.lineWidth=26;x.beginPath();x.moveTo(-70,-420);x.quadraticCurveTo(-150,-420,-150,-500);x.moveTo(70,-420);x.quadraticCurveTo(150,-420,150,-500);x.stroke();
    x.fillStyle='#c9a227';x.fillRect(-156,-580,12,80);x.beginPath();x.arc(-150,-590,18,0,6.28);x.fill();x.beginPath();x.arc(150,-520,26,0,6.28);x.fill();
    // torso + blouse
    x.fillStyle=st;x.beginPath();x.ellipse(0,-400,78,70,0,0,6.28);x.fill();x.fillStyle=dark?'#a8182a':'#ffc060';x.beginPath();x.ellipse(0,-395,62,34,0,0,6.28);x.fill();
    // lower arms
    x.strokeStyle=st;x.lineWidth=28;x.beginPath();x.moveTo(-74,-410);x.quadraticCurveTo(-110,-340,-60,-310);x.moveTo(74,-410);x.quadraticCurveTo(110,-340,60,-310);x.stroke();
    x.fillStyle='#e0b020';x.beginPath();x.arc(-58,-306,16,0,6.28);x.fill();x.fillStyle='#e8d0a0';x.beginPath();x.ellipse(58,-300,18,14,0,0,6.28);x.fill();
    // garland + necklace
    for(let i=0;i<15;i++){const a=Math.PI*.12+i/14*Math.PI*.76;x.fillStyle=i%2?'#f08a20':'#f8d040';x.beginPath();x.arc(Math.cos(a)*72,-420+Math.sin(a)*120,9,0,6.28);x.fill()}
    // head
    x.fillStyle=st;x.fillRect(-18,-470,36,30);x.beginPath();x.ellipse(0,-505,48,56,0,0,6.28);x.fill();
    [-1,1].forEach(d=>{x.fillStyle='#f6f0e2';x.beginPath();x.ellipse(d*20,-512,13,8,0,0,6.28);x.fill();x.fillStyle='#111';x.beginPath();x.arc(d*20,-512,5,0,6.28);x.fill()});
    x.fillStyle='#d8182a';x.beginPath();x.arc(0,-535,7,0,6.28);x.fill();x.strokeStyle='#e0b020';x.lineWidth=3;x.beginPath();x.arc(12,-488,7,0,6.28);x.stroke();
    x.strokeStyle='#d8182a';x.lineWidth=4;x.beginPath();x.arc(0,-490,14,.3,Math.PI-.3);x.stroke();
    // crown
    x.fillStyle='#d4a017';x.beginPath();x.moveTo(-46,-548);x.lineTo(-36,-610);x.quadraticCurveTo(0,-680,36,-610);x.lineTo(46,-548);x.quadraticCurveTo(0,-560,-46,-548);x.fill();x.fillStyle='#b0182a';x.beginPath();x.arc(0,-590,8,0,6.28);x.fill()};
  draw(1);if(lit>0){x.save();x.beginPath();x.rect(-260,-56-640*lit,520,640*lit+60);x.clip();x.globalAlpha=.88;draw(0);x.restore();glowAt(0,-56-320*lit,260+120*lit,'rgba(255,200,90,.35)')}
  x.restore()}
function sanctum(t,warm=0){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1c1410');g.addColorStop(1,'#0c0806');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);
  x.fillStyle='#2e2420';for(let i=0;i<8;i++)x.fillRect(-300,200+i*150,W+600,6);x.fillStyle='#3a2e26';x.fillRect(-300,1380,W+600,800);
  [130,950].forEach(px=>{x.fillStyle='#4a3a2e';x.fillRect(px-50,300,100,1080);x.fillStyle='#c9a227';x.fillRect(px-58,300,116,18)});
  for(let i=0;i<5;i++)diya(260+i*140,1400,1.0,t,i);if(warm)glowAt(540,1000,700,'rgba(255,170,80,'+warm+')')}
function floorBeam(p,a=1){if(p<=0)return;x.save();x.globalAlpha=a;const y1=1920,y0=lerp(1920,1340,p);const g=x.createLinearGradient(0,y1,0,y0);g.addColorStop(0,'rgba(255,200,100,.2)');g.addColorStop(1,'rgba(255,220,130,.85)');x.fillStyle=g;
  x.beginPath();x.moveTo(300,y1);x.lineTo(470,y0);x.lineTo(610,y0);x.lineTo(780,y1);x.fill();x.globalCompositeOperation='screen';x.fillStyle='rgba(255,210,120,.12)';x.beginPath();x.moveTo(250,H);x.lineTo(470,y0-300);x.lineTo(610,y0-300);x.lineTo(830,H);x.fill();x.restore()}
function sunsetSky(t,k=0){skyV(['#2a2050','#7a3a6a','#e06a3a','#f8b860']);if(k)cloudBank(t,400,'rgba(255,190,150,.25)',5,5)}
function templeExt(cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#3a3432';x.fillRect(-320,-300,640,300);for(let i=0;i<5;i++){x.fillStyle=shd('#3a3432',.05*(i%2));x.fillRect(-300+i*20,-300-i*60,600-i*40,60)}
  x.fillStyle='#4a4240';x.beginPath();x.moveTo(-180,-600);x.quadraticCurveTo(0,-980,180,-600);x.closePath();x.fill();x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=4;for(let i=1;i<6;i++){x.beginPath();x.moveTo(-180+i*20,-600-i*60);x.lineTo(180-i*20,-600-i*60);x.stroke()}
  x.fillStyle='#e0a020';x.beginPath();x.arc(0,-800,16,0,6.28);x.fill();x.strokeStyle='#8a6a3a';x.lineWidth=5;x.beginPath();x.moveTo(0,-800);x.lineTo(0,-900);x.stroke();x.fillStyle='#d8402a';x.beginPath();x.moveTo(0,-900);x.lineTo(70,-882);x.lineTo(0,-860);x.fill();
  x.fillStyle='#120c08';x.beginPath();x.moveTo(-70,0);x.lineTo(-70,-200);x.quadraticCurveTo(0,-260,70,-200);x.lineTo(70,0);x.fill();x.restore()}
function sunDisc(cx,cy,r,a=1){x.save();x.globalAlpha=a;glowAt(cx,cy,r*4,'rgba(255,170,70,.6)');x.fillStyle='#ffe0a0';x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(3),p=ss((lt-.4)/(R(2)+.3)),lit=.12*ss((lt-R(2))/.8);kb(lt,T,1.1,1.0,600,900,600,960,()=>{sanctum(t,.1);floorBeam(p);devi(640,1380,1.15,t,lit);putLive(LV.w,lt,t,160,1500,500,1)});
  lab('साल में सिर्फ़ 2 बार',600,440,56,(lt-.2)/.35,CAPC[0]);tape(lt<R(1)?'साल में दो बार…':(lt<R(2)?'सूरज…':'देवी के चरण छूता है!'),540,250,70,cl(lt/.25))}
function S2(lt,t){const T=R(5)-R(3),u=ss((lt-.2)/(T*.8));kb(lt,T,1.0,1.06,540,960,560,960,()=>{sunsetSky(t);x.fillStyle='#2a1e18';x.fillRect(-300,1150,W+600,900);sunDisc(110,1060,60);
    for(let i=0;i<5;i++){const wx=300+i*130;x.fillStyle='#4a3a30';x.fillRect(wx,760,46,390);x.fillStyle='#120c08';x.fillRect(wx+4,980,38,110);x.fillStyle='#5a4a3a';x.fillRect(wx-6,740,58,24)}
    x.fillStyle='#4a3a30';x.fillRect(960,700,120,450);devi(995,1150,.28,t,u>.97?.5:0);
    const hx=lerp(170,980,u);x.save();x.strokeStyle='rgba(255,220,130,.95)';x.lineWidth=14;x.shadowColor='#ffb040';x.shadowBlur=30;x.beginPath();x.moveTo(170,1050);x.lineTo(hx,1035+ (hx-170)*.0);x.stroke();x.restore();
    for(let i=0;i<5;i++){const wx=300+i*130;if(hx>wx){x.fillStyle='rgba(255,220,130,.5)';x.beginPath();x.arc(wx+23,1035,26,0,6.28);x.fill()}}});
  countTo(Math.min(5,Math.floor(u*5.99)),' दरवाज़े पार',540,520,72,lt/.3);tape(lt<R(4)-R(3)?'डूबते सूरज की किरणें…':'कई दरवाज़े पार!',540,250,70,cl(lt/.25))}
function S3(lt,t){const T=R(9)-R(5);x.fillStyle='#120c0a';x.fillRect(0,0,W,H);const d=[0,R(6)-R(5),R(7)-R(5)],lv=[.14,.55,1],nm=['दिन 1 • चरण','दिन 2 • छाती','दिन 3 • पूरी'];
  for(let i=0;i<3;i++){const a=ss((lt-d[i])/.4);if(a<=0)continue;x.save();x.globalAlpha=a;x.beginPath();x.rect(i*360+6,560,348,1000);x.clip();sanctum(t);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(i*360,560,360,1000);
    devi(i*360+180,1330,.95,t,lv[i]*ss((lt-d[i]-.2)/.8));x.restore();lab(nm[i],i*360+180,620,36,(lt-d[i])/.3,i==2?CAPC[0]:'#F7EBD3')}
  tape(lt<d[1]?'पहले दिन चरण':(lt<d[2]?'दूसरे दिन छाती':'तीसरे दिन… पूरी मूर्ति!'),540,250,68,cl(lt/.25))}
function S4(lt,t){const T=R(12)-R(9);
  if(lt<1.7){x.fillStyle='#120c0a';x.fillRect(0,0,W,H);sunsetSky(t);x.fillStyle='rgba(10,6,10,.55)';x.fillRect(0,0,W,H);indiaMap(540,880,660,lt/.9,[.25,.62],'कोल्हापुर • महाराष्ट्र');tape('कोल्हापुर',540,250,78,cl(lt/.25));return}
  const l=lt-1.7;kb(l,T,1.12,1.0,540,980,540,1000,()=>{sunsetSky(t,1);sunDisc(150,1000,50);x.fillStyle='#4a3a2e';x.fillRect(-300,1300,W+600,800);templeExt(540,1300,.9);putLive(LV.w,l,t,200,1500,520,1);putLive(LV.m,l,t,880,1500,540,1)});
  tape(lt<R(10)-R(9)?'महालक्ष्मी मंदिर':(lt<R(11)-R(9)?'अंबाबाई का…':'किरणोत्सव'),540,250,76,cl(l/.25))}
function S5(lt,t){const T=R(15)-R(12),u=ss(lt/T);kb(lt,T,1.04,1.0,540,960,540,960,()=>{sunsetSky(t,1);sunDisc(860,520,70,.9);x.save();x.translate(-60*u,30*u);suryaRath(720,760,.75,t);putLive(LV.s,lt,t,735,745,330,1);x.restore();
    x.fillStyle='#3a2e26';x.fillRect(-300,1320,W+600,800);templeExt(220,1320,.45);putLive(LV.m,lt,t,860,1500,440,1)});
  lab('सूर्य देव',560,420,58,(lt-(R(13)-R(12)))/.35,CAPC[0]);tape(lt<R(14)-R(12)?'कहते हैं…':'देवी को प्रणाम करने',540,250,70,cl(lt/.25))}
function S6(lt,t){const T=R(17)-R(15);kb(lt,T,1.0,1.1,540,820,540,760,()=>{sunsetSky(t);sunDisc(860,1050,60);x.fillStyle='#3a2e26';x.fillRect(-300,1300,W+600,800);putLive(LV.mq,lt,t,400,1500,700,1)});
  x.save();x.font=F(900,150);x.textAlign='center';x.fillStyle=CAPC[0];x.globalAlpha=ss((lt-.3)/.4);x.fillText('?',860+Math.sin(t*3)*8,760);x.restore();tape(lt<R(16)-R(15)?'डूबता सूरज…':'ठीक देवी तक कैसे?',540,250,72,cl(lt/.25))}
function compass(cx,cy,r,t,hl){x.save();x.translate(cx,cy);x.fillStyle='rgba(14,10,8,.7)';x.beginPath();x.arc(0,0,r,0,6.28);x.fill();x.strokeStyle='#F7EBD3';x.lineWidth=4;x.stroke();
  [['उ',0,-1],['पू',1,0],['द',0,1],['प',-1,0]].forEach(([s,a,b])=>{x.font=F(800,r*.28);x.textAlign='center';x.textBaseline='middle';x.fillStyle=s=='प'&&hl?CAPC[0]:'#F7EBD3';x.fillText(s,a*r*.75,b*r*.75)});
  x.rotate(-Math.PI/2*ss(hl)-0.2*Math.sin(t*2)*(1-hl));x.fillStyle='#d8402a';x.beginPath();x.moveTo(0,-r*.55);x.lineTo(r*.12,0);x.lineTo(-r*.12,0);x.fill();x.fillStyle='#F7EBD3';x.beginPath();x.moveTo(0,r*.55);x.lineTo(r*.12,0);x.lineTo(-r*.12,0);x.fill();x.restore()}
function S7(lt,t){const T=R(22)-R(17);kb(lt,T,1.06,1.0,540,960,540,1000,()=>{sunsetSky(t,1);sunDisc(140,1080,55);x.fillStyle='#3a2e26';x.fillRect(-300,1300,W+600,800);templeExt(600,1300,.7);putLive(LV.wp,lt,t,230,1500,540,1)});
  compass(780,640,130,t,ss((lt-(R(18)-R(17)))/.8));tape(lt<R(18)-R(17)?'जवाब…':(lt<R(19)-R(17)?'मंदिर की दिशा में':'आपका जवाब? कमेंट करें'),540,250,lt<R(19)-R(17)?72:62,cl(lt/.25))}
function S8(lt,t){const T=R(26)-R(22),w=R(24)-R(22);kb(lt,T,1.0,1.08,540,980,540,960,()=>{sunsetSky(t,1);sunDisc(130,1100,60);x.fillStyle='#3a2e26';x.fillRect(-300,1300,W+600,800);templeExt(540,1300,.75);putLive(LV.m,lt,t,880,1500,470,1);
    if(lt>w){const p=ss((lt-w)/.8);x.save();x.strokeStyle=CAPC[0];x.lineWidth=10;x.setLineDash([22,14]);x.beginPath();x.moveTo(560,1260);x.lineTo(lerp(560,170,p),1260);x.stroke();x.setLineDash([]);x.beginPath();x.moveTo(lerp(560,170,p)+30,1236);x.lineTo(lerp(560,170,p),1260);x.lineTo(lerp(560,170,p)+30,1284);x.stroke();x.restore()}});
  countTo(1300,' साल',540,430,110,(lt-(R(23)-R(22)))/1.0);if(lt>w)lab('द्वार → पश्चिम',300,580,54,(lt-w)/.35,CAPC[0]);tape(lt<w?'करीब तेरह सौ साल पुराना':'द्वार पश्चिम की ओर',540,250,68,cl(lt/.25))}
function S9(lt,t){const T=R(30)-R(26),al=R(28)-R(26);const ph=lt<al?Math.sin(lt*1.6)*.9:0;const sx=540+380*ph,on=Math.max(0,1-Math.abs(sx-540)/60);
  kb(lt,T,1.0,1.05,540,960,540,960,()=>{sunsetSky(t);x.fillStyle='#2a1c16';x.fillRect(-300,1150,W+600,900);sunDisc(sx,1110,52);
    x.fillStyle='rgba(255,220,140,.5)';for(let i=0;i<7;i++){const px=540+380*Math.sin(-1.4+i*.47);x.beginPath();x.arc(px,1150,6,0,6.28);x.fill()}
    x.fillStyle='#0c0806';x.fillRect(-300,0,470,H);x.fillRect(910,0,W,H);x.fillRect(-300,0,W+600,480);x.fillRect(-300,1500,W+600,600);
    x.fillStyle='#3a2a20';x.fillRect(170,480,740,26);x.fillRect(150,460,780,20);if(lt>al){x.save();x.globalCompositeOperation='screen';x.fillStyle='rgba(255,200,110,'+(.35*ss((lt-al)/.5))+')';x.beginPath();x.moveTo(440,1110);x.lineTo(640,1110);x.lineTo(900,1920);x.lineTo(180,1920);x.fill();x.restore()}
    putLive(LV.w,lt,t,150,1500,480,1)});
  lab(lt<al?'हर दिन अलग जगह':'सीध में!',540,560,56,lt<al?lt/.3:(lt-al)/.3,lt<al?'#F7EBD3':CAPC[0]);tape(lt<R(27)-R(26)?'सूरज हर दिन…':(lt<al?'थोड़ी अलग जगह डूबता':'बस दो बार… सीध में'),540,250,66,cl(lt/.25))}
function S10(lt,t){const T=R(35)-R(30),b=R(32)-R(30),c=R(33)-R(30);
  if(lt<b){x.fillStyle='#160e0c';x.fillRect(0,0,W,H);sunsetSky(t);x.fillStyle='rgba(14,8,8,.6)';x.fillRect(0,0,W,H);factCard('1','जनवरी के आख़िर',540,700,lt/.4,56);factCard('2','नवंबर',540,880,(lt-(R(31)-R(30)))/.4,56);
    tape('साल में दो बार',540,250,72,cl(lt/.25));lab('उत्तरायण • दक्षिणायन',540,1080,44,(lt-.6)/.4,CAPC[1]);return}
  const l=lt-b,lit=ss((lt-c)/1.4);kb(l,T-b,1.08,1.0,600,900,600,960,()=>{sanctum(t,.15);floorBeam(1,.9);devi(540,1380,1.0,t,lit);putLive(LV.w,l,t,150,1500,430,1);putLive(LV.m,l,t,920,1500,430,1)});
  lab('बस कुछ मिनट',540,430,58,l/.35,CAPC[0]);tape(lt<c?'बस कुछ मिनट…':'किरणें देवी तक!',540,250,72,cl(l/.25))}
function S11(lt,t){const T=R(39)-R(35);kb(lt,T,1.08,1.0,540,960,540,1000,()=>{sunsetSky(t,1);sunDisc(120,1040,50);x.fillStyle='#4a3a2e';x.fillRect(-300,1300,W+600,800);
    for(let r=0;r<6;r++)for(let c=0;c<7;c++){if(r>3&&c>4)continue;x.fillStyle=shd('#3a3432',(hash(r*7+c)-.5)*.3);rr(260+c*100+(r%2)*40,1260-r*70,96,66,4);x.fill()}
    x.save();x.strokeStyle='rgba(255,210,120,.8)';x.lineWidth=6;x.setLineDash([20,12]);x.beginPath();x.moveTo(170,1040);x.lineTo(1060,1060);x.stroke();x.restore();
    putLive(LV.k1,lt,t,200,1500,500,1);hammerIn(LV.k1,200,1500,500,1);putLive(LV.k2,lt,t,800,1500,470,1)});
  tape(lt<R(36)-R(35)?'मान्यता है…':(lt<R(37)-R(35)?'बनाने वालों ने…':(lt<R(38)-R(35)?'सूरज की ये चाल':'पत्थरों में बाँध दी')),540,250,68,cl(lt/.25))}
function S12(lt,t){const T=R(41)-R(39);kb(lt,T,1.0,1.08,540,840,540,780,()=>{sanctum(t,.15);floorBeam(1,.8);devi(780,1300,.75,t,1);putLive(LV.wq,lt,t,360,1500,700,1)});
  tape(lt<R(40)-R(39)?'सूरज और देवी…':'आपको पता था?',540,250,72,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{sanctum(t,.2);floorBeam(1,.9);devi(540,1340,.95,t,1);putLive(LV.w,9,t,160,1500,430,1);putLive(LV.m,9,t,920,1500,430,1)},{cmt:'जय अंबाबाई',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(41)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'whip',d:.4},{at:R(5),f:S3,tr:'iris2',d:.6},{at:R(9),f:S4,tr:'leak',d:.5},{at:R(12),f:S5,tr:'dip',d:.5},{at:R(15),f:S6,tr:'push',d:.5},{at:R(17),f:S7,tr:'match',d:.5},
  {at:R(22),f:S8,tr:'fade',d:.6},{at:R(26),f:S9,tr:'whip',d:.4},{at:R(30),f:S10,tr:'leak',d:.5},{at:R(35),f:S11,tr:'push',d:.5},{at:R(39),f:S12,tr:'iris2',d:.6},{at:R(41),f:OUT,tr:'dip',d:.6}];
function events(){ev(0,'drone',.45);ev(.1,'hit',.55);ev(R(1),'swell',.45);ev(R(2),'bell',.55);ev(R(2)+.1,'hit',.6);ev(R(3)-.3,'whoosh',.4);for(let i=0;i<5;i++)ev(R(3)+.4+i*.5,'tick',.35);ev(R(4),'hit',.55);ev(R(5)-.3,'whoosh',.35);
  ev(R(5)+.1,'pop',.45);ev(R(6),'pop',.5);ev(R(7),'pop',.55);ev(R(8),'boom',.55);ev(R(9)-.3,'whoosh',.4);ev(R(9)+.5,'tick',.4);ev(R(11),'bell',.5);ev(R(12)-.2,'whoosh',.35);ev(R(13),'shankh',.5);ev(R(14),'sparkle',.45);
  ev(R(15)-.3,'whoosh',.35);ev(R(16),'riser',.5);ev(R(17),'hit',.55);ev(R(18),'tick',.45);ev(R(22),'drone',.4);ev(R(23),'hit',.5);ev(R(24),'whoosh',.35);ev(R(25),'hit',.55);ev(R(26)-.3,'whoosh',.4);ev(R(27),'tick',.35);ev(R(28),'boom',.5);ev(R(29),'sparkle',.45);
  ev(R(30)-.3,'whoosh',.35);ev(R(30)+.1,'page',.45);ev(R(31),'page',.45);ev(R(32),'tick',.4);ev(R(33),'swell',.5);ev(R(34),'bell',.55);ev(R(35)-.3,'whoosh',.35);for(let i=0;i<4;i++)ev(R(35)+.5+i*.9,'stone',.35);ev(R(38),'hit',.5);ev(R(39)-.3,'whoosh',.35);ev(R(40),'tick',.35);outroHumanEv(R(41),{c:.5})}
