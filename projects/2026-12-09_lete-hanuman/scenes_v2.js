// Lete Hanuman ji (Bade Hanuman, Prayagraj) — v2 MATURE CINEMATIC (18+): dusk + diya light, painted realistic-proportion characters with smooth joint motion,
// Hanuman ji in traditional iconography (vanar mukh, sone ka mukut, gada, sindoori varna; murti = sindoor-coated reclining form with silver eyes + mukut).
// No bounce/pop, no emoji, no cartoon cursor/confetti. Captions: clean white, active word saffron. SFX via audio_cine.py.
useStyle('cine',()=>{grade(1);bars(1)});SETN='mandir';const R=k=>P[k];const RAAZ=P[16],OUTRO=P[26];
KEYW=['हनुमान','लेटे','बीस','नीचे!','गंगा','प्रयागराज','संगम','लंका','सीता','क्यों','जगह','किनारे','गड्ढे','उफ़ान','नीची','गर्भगृह!','स्नान','उत्सव','बजरंगबली'];
const GB=1330,EARTH=['#3a2414','#4a2e18','#2e1c10','#56361c','#3e2614'];
// ---- characters ----
const HANS={skin:'#cf4e1c',build:1.28,top:'bare',bottom:'dhoti',botCol:'#b81e18',border:'#e0aa22',waist:'#e0aa22',vanar:1,muzzle:'#e3955e',crown:mukut(),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',janeu:1,tail:1,browCol:'#4a1606',tilak:'#f4e3b0'};
const HAN=person(Object.assign({},HANS,{gada:'hand'}));
const MURTI=person(Object.assign({},HANS,{skin:'#d8461a',muzzle:'#e0582a',murti:1,crown:mukut('#c9ccd2','#8a1010'),gada:0,garland:1,tail:0,browCol:'#3a0a04',tilak:'#f4f0e6'}));
const SITA=person({female:1,skin:'#c98e62',top:'blouse',topCol:'#8c1a20',bottom:'saree',botCol:'#cf921c',border:'#8c1a20',pallu:'#cf921c',hair:RH.bun('#16110e'),hairBack:RH.bunBack('#16110e'),necklace:'#d4a017',bangle:'#d4a017',bindi:1,crown:tiara()});
const PUJ=person({skin:'#93603e',top:'bare',bottom:'dhoti',botCol:'#e3a038',shawl:'#b8481c',janeu:1,hair:RH.bald('#2a2420'),mous:'#2a2420',tilak:'#f0e0c0',necklace:'#5a321a'});
const DEV=person({skin:'#87573a',top:'kurta',topCol:'#e7dfcf',bottom:'pants',botCol:'#d6cdb8',hair:RH.short('#17120e'),mous:'#17120e',shoe:'#3a2a1e'});
const DEVF=person({female:1,skin:'#a46e48',top:'blouse',topCol:'#244e34',bottom:'saree',botCol:'#6e1a34',border:'#d4a017',pallu:'#6e1a34',hair:RH.bun('#16110e'),bindi:1,bangle:'#d4a017'});
const DEV2=person({skin:'#7a4e32',top:'kurta',topCol:'#d9a441',bottom:'dhoti',botCol:'#ece4d2',hair:RH.short('#17120e'),beard:'#1a1410',tilak:'#e8501a'});
const LV={};let RS7=0;
function setup(){
  // murti lying (head to the left), seen from above; garlands over the body
  {const fc=figCanvas(MURTI,{lsh:.16,lel:.06,rsh:.16,rel:.06});const [c,g]=mk(1400,600);g.save();g.translate(40,560);g.rotate(-Math.PI/2);g.drawImage(fc,0,0,520,1400);g.restore();
    for(let r=0;r<2;r++)for(let i=0;i<14;i++){const px=470+i*30,py=250+r*90+Math.sin(i*.45+r)*30;g.beginPath();g.arc(px,py,13,0,6.28);g.fillStyle=(i+r)%2?'#e8780e':'#f6a417';g.fill();g.strokeStyle='rgba(90,30,0,.4)';g.lineWidth=1.5;g.stroke()}
    IMG.murti=c}
  LV.puj=liveFig(PUJ,(lt,t)=>idle(POSE.namaste,t,1,.8));LV.dev=liveFig(DEV,(lt,t)=>idle(POSE.namaste,t,2,.8));LV.devf=liveFig(DEVF,(lt,t)=>idle(POSE.pray1,t,3,.8));
  LV.dev2=liveFig(DEV2,(lt,t)=>idle(POSE.stand,t,4,.8));
  LV.devR=liveFig(DEV,(lt,t)=>idle(smoothPose(POSE.namaste,POSE.raise,ss((lt-RS7)/1.2)),t,2,1));LV.devfR=liveFig(DEVF,(lt,t)=>idle(smoothPose(POSE.pray1,POSE.raise,ss((lt-RS7-.3)/1.2)),t,3,1));LV.dev2R=liveFig(DEV2,(lt,t)=>idle(smoothPose(POSE.stand,POSE.namaste,ss((lt-RS7-.15)/1.0)),t,4,1));
  // 3D set: Sangam ghat at dusk
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1150);sk.addColorStop(0,'#1c1830');sk.addColorStop(.45,'#7a3a3a');sk.addColorStop(.8,'#e0763a');sk.addColorStop(1,'#f2b26a');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    const sg=g.createRadialGradient(760,1040,10,760,1040,360);sg.addColorStop(0,'rgba(255,220,150,.9)');sg.addColorStop(1,'rgba(255,160,80,0)');g.fillStyle=sg;g.fillRect(0,600,1080,700);
    g.fillStyle='#8a6a48';g.fillRect(0,1060,560,140);g.fillStyle='#4e5e3a';g.fillRect(560,1060,520,140);g.strokeStyle='rgba(255,200,140,.35)';g.lineWidth=2;for(let j=0;j<5;j++){g.beginPath();for(let i=0;i<=30;i++)g.lineTo(i*37,1075+j*26+Math.sin(i*.8+j)*4);g.stroke()}
    g.fillStyle='#5a4030';g.fillRect(0,1195,1080,725);g.strokeStyle='rgba(20,10,4,.35)';g.lineWidth=2;for(let r=0;r<16;r++)for(let q=0;q<9;q++)g.strokeRect(q*130+(r%2)*65-40,1205+r*48*(1+r*.05),130,48*(1+r*.05));speck(g,1800,['#3a2618','#7a5a40'],0,1195,1080,725,2,.5,6);
    for(let i=0;i<7;i++){g.strokeStyle='rgba(20,14,20,.7)';g.lineWidth=2.5;const bx=200+i*90,by=300+hash(i)*160;g.beginPath();g.moveTo(bx-14,by);g.quadraticCurveTo(bx-6,by-8,bx,by);g.quadraticCurveTo(bx+6,by-8,bx+14,by);g.stroke()}
    IMG.bg=c}
  {const [c,g]=mk(1500,300);for(let i=0;i<5;i++){const bx=150+i*300+hash(i)*60;g.fillStyle='#2a1a12';g.beginPath();g.moveTo(bx-80,230);g.lineTo(bx+80,230);g.lineTo(bx+55,262);g.lineTo(bx-55,262);g.closePath();g.fill();g.fillStyle='#1c120c';g.fillRect(bx-3,140,6,92);g.fillStyle='#c8641e';g.beginPath();g.moveTo(bx+3,146);g.lineTo(bx+52,166);g.lineTo(bx+3,186);g.closePath();g.fill()}IMG.boats=c}
  {const [c,g]=mk(1100,920);const wall=g.createLinearGradient(0,420,0,920);wall.addColorStop(0,'#8a2a1a');wall.addColorStop(1,'#4a140c');g.fillStyle=wall;g.fillRect(100,430,900,490);
    for(let i=0;i<5;i++){g.fillStyle='#1a0804';g.beginPath();g.moveTo(150+i*180,920);g.lineTo(150+i*180,630);g.quadraticCurveTo(220+i*180,550,290+i*180,630);g.lineTo(290+i*180,920);g.closePath();g.fill();const lg=g.createRadialGradient(220+i*180,820,4,220+i*180,820,120);lg.addColorStop(0,'rgba(255,170,70,.55)');lg.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=lg;g.fillRect(150+i*180,620,140,300)}
    g.fillStyle='#b04a22';g.beginPath();g.moveTo(60,440);g.lineTo(1040,440);g.lineTo(980,370);g.lineTo(120,370);g.closePath();g.fill();const dm=g.createLinearGradient(420,60,680,380);dm.addColorStop(0,'#e88a3a');dm.addColorStop(1,'#8a3014');g.fillStyle=dm;g.beginPath();g.moveTo(420,380);g.quadraticCurveTo(550,40,680,380);g.closePath();g.fill();
    g.fillStyle='#2a1a10';g.fillRect(547,10,6,84);g.fillStyle='#e8641a';g.beginPath();g.moveTo(553,14);g.lineTo(640,40);g.lineTo(553,70);g.closePath();g.fill();for(let i=0;i<24;i++){g.beginPath();g.arc(120+i*37,452+Math.sin(i*.5)*12,10,0,6.28);g.fillStyle=i%2?'#e8780e':'#f6a417';g.fill()}IMG.temple=c}
  D3.addSet('mandir',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[{k:'boats',img:IMG.boats,w:1500,x:540,by:1140,z:-2.8,cols:6,t0:0,snap:false,fx:'bob'},
    {k:'temple',img:IMG.temple,mode:'band',bands:4,w:900,x:560,by:GB,z:-1.3,cols:7,t0:.1,step:.18},
    {k:'dev2',img:LV.dev2.img,live:LV.dev2.draw,mode:'live',w:150,x:250,by:GB,z:.6,t0:.4},{k:'dev',img:LV.dev.img,live:LV.dev.draw,mode:'live',w:150,x:760,by:GB,z:.9,t0:.55},{k:'devf',img:LV.devf.img,live:LV.devf.draw,mode:'live',w:140,x:900,by:GB,z:1.3,t0:.7}]});
  D3.addSet('utsav',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[{k:'boats',img:IMG.boats,w:1500,x:540,by:1140,z:-2.8,cols:6,t0:0,snap:false,fx:'bob'},
    {k:'temple',img:IMG.temple,mode:'band',bands:4,w:900,x:560,by:GB,z:-1.3,cols:7,t0:-9,step:.0},
    {k:'dev2',img:LV.dev2R.img,live:LV.dev2R.draw,mode:'live',w:150,x:260,by:GB,z:.7,t0:-9},{k:'dev',img:LV.devR.img,live:LV.devR.draw,mode:'live',w:150,x:560,by:GB,z:1.1,t0:-9},{k:'devf',img:LV.devfR.img,live:LV.devfR.draw,mode:'live',w:140,x:840,by:GB,z:1.0,t0:-9}]});
}
// ---- sanctum: looking down into the pit (painted, lamp-lit) ----
function sanctum(t,o={}){const wl=o.water||0;
  const st=x.createLinearGradient(0,0,0,H);st.addColorStop(0,'#2a1a10');st.addColorStop(1,'#1a0f08');x.fillStyle=st;x.fillRect(-300,-300,W+600,H+600);
  x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=2;for(let r=-2;r<24;r++)for(let q=-2;q<10;q++)x.strokeRect(q*140+(r%2)*70-60,r*92,140,92);
  x.save();x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=60;x.fillStyle='#1c0e06';rr(60,520,960,760,30);x.fill();x.restore();
  const pg=x.createLinearGradient(0,560,0,1260);pg.addColorStop(0,'#3a1e0e');pg.addColorStop(1,'#5a2e14');x.fillStyle=pg;rr(100,560,880,690,22);x.fill();
  x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=24;x.drawImage(IMG.murti,95,640,890,381);x.restore();
  x.save();x.globalCompositeOperation='screen';const lg=x.createRadialGradient(360,800,20,360,800,520);lg.addColorStop(0,'rgba(255,170,80,.35)');lg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=lg;x.fillRect(0,400,W,1000);x.restore();
  if(wl>0){x.save();const top=1250-690*wl;const wg=x.createLinearGradient(0,top,0,1250);wg.addColorStop(0,'rgba(160,120,70,.78)');wg.addColorStop(1,'rgba(90,60,30,.92)');x.fillStyle=wg;x.beginPath();x.moveTo(100,1250);for(let i=0;i<=22;i++)x.lineTo(100+i*40,top+Math.sin(i*.9+t*2.2)*5);x.lineTo(980,1250);x.closePath();x.fill();
    x.strokeStyle='rgba(255,220,170,.35)';x.lineWidth=2;x.beginPath();for(let i=0;i<=22;i++)x.lineTo(100+i*40,top+Math.sin(i*.9+t*2.2)*5);x.stroke();
    for(let i=0;i<12;i++){const fx=130+((hash(i)*820+t*14)%820),fy=top+Math.sin(t*1.6+i)*5;x.beginPath();x.arc(fx,fy,9,0,6.28);x.fillStyle=i%2?'#e8780e':'#f6a417';x.fill()}x.restore()}
  x.strokeStyle='#6a4a22';x.lineWidth=9;x.strokeRect(70,530,940,740);for(let i=0;i<=18;i++){x.beginPath();x.moveTo(70+i*52,530);x.lineTo(70+i*52,480);x.stroke()}x.beginPath();x.moveTo(70,480);x.lineTo(1010,480);x.stroke();
  diya(150,1330,26,t,1);diya(930,1330,26,t,2);diya(540,1340,22,t,3);
  if(o.puj){LV.puj.draw(t,t);putFig(LV.puj.img,o.pujX||880,500,o.pujH||330,1)}
  motes(t,26)}
function cutaway(t,rise,fill,o={}){// painted earth cross-section; rise: river level 0..1, fill: pit water 0..1
  const gy=880;const sk=x.createLinearGradient(0,0,0,gy);sk.addColorStop(0,o.rain?'#1a1c24':'#2a1c28');sk.addColorStop(1,o.rain?'#4a4a50':'#b0603a');x.fillStyle=sk;x.fillRect(-100,-100,W+200,gy+100);
  for(let i=0;i<5;i++){x.fillStyle=EARTH[i];x.fillRect(-100,gy+i*210,W+200,210)}speckC(0,gy,W,H-gy,700,['#1e1208','#6a4a30'],4);
  x.fillStyle='#120a04';x.beginPath();x.moveTo(-10,gy);x.lineTo(400,gy);x.lineTo(320,gy+280);x.lineTo(-10,gy+320);x.closePath();x.fill();
  const rl=lerp(gy+210,gy-34,rise);x.save();const rg=x.createLinearGradient(0,rl,0,gy+320);rg.addColorStop(0,'#9a7a4a');rg.addColorStop(1,'#4a3418');x.fillStyle=rg;x.beginPath();x.moveTo(-10,gy+320);x.lineTo(-10,rl);for(let i=0;i<=10;i++)x.lineTo(i*40,rl+Math.sin(i+t*2.4)*6);x.lineTo(400+Math.max(0,rise-.85)*900,rl);x.lineTo(400,gy);x.lineTo(320,gy+280);x.closePath();x.fill();x.restore();
  if(rise>.85){x.fillStyle='rgba(150,115,70,.9)';x.fillRect(400,gy-28,(rise-.85)*2300,28)}
  x.fillStyle='#0e0804';x.fillRect(480,gy,580,310);x.drawImage(IMG.murti,490,gy+70,580,248);
  if(fill>0){const top=gy+310-310*fill;x.fillStyle='rgba(140,105,60,.85)';x.fillRect(480,top,580,gy+310-top);x.strokeStyle='rgba(150,115,70,.95)';x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(480,gy-6);x.quadraticCurveTo(515,gy+40,535,top);x.stroke()}
  const tw=x.createLinearGradient(0,gy-210,0,gy);tw.addColorStop(0,'#8a2a1a');tw.addColorStop(1,'#5a160c');x.fillStyle=tw;x.fillRect(530,gy-210,520,210);x.fillStyle='#a8441c';x.beginPath();x.moveTo(505,gy-210);x.lineTo(790,gy-340);x.lineTo(1075,gy-210);x.closePath();x.fill();
  x.strokeStyle='rgba(246,231,200,.7)';x.lineWidth=3;x.setLineDash([14,10]);x.beginPath();x.moveTo(0,gy);x.lineTo(W,gy);x.stroke();x.setLineDash([]);lab('ज़मीन',120,gy-44,36,1);
  if(o.rain){x.strokeStyle='rgba(200,210,230,.35)';x.lineWidth=2;for(let i=0;i<90;i++){const rx=(hash(i)*W+t*60)%W,ry=(hash(i+3)*gy+t*900)%gy;x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-6,ry+34);x.stroke()}}}
// ---------- scenes ----------
function S1(lt,t){const T3=R(3),T4=R(4);
  if(lt<T4){kb(lt,T4,1.55,1.05,330,840,540,900,()=>sanctum(t,{}));tape(lt<R(1)?'हनुमान जी…':'खड़े नहीं… लेटे हैं',540,250,74,cl(lt/.3));
    if(lt>T3){const l=lt-T3;x.save();x.strokeStyle='rgba(255,200,120,.9)';x.lineWidth=4;x.setLineDash([18,10]);x.beginPath();x.moveTo(170,1120);x.lineTo(170+740*ss(l/.9),1120);x.stroke();x.restore();lab('बीस फ़ुट',540,1180,46,(l-.4)/.4)}}
  else{const l=lt-T4;cutaway(t,.2,0);ruler(450,880,1190,'',l-.1,'#f6e7c8');lab('छह-सात फ़ुट नीचे',260,1050,42,(l-.5)/.4);tape('ज़मीन से नीचे',540,250,74,cl(l/.3))}}
function S2(lt,t){const T6=R(6)-R(5);kb(lt,3.4,1.0,1.12,540,900,540,880,()=>sanctum(t,{water:ss((lt-T6+.3)/2.4)*.42,puj:1,pujX:880,pujH:340}));tape('मान्यता है…',540,250,74,cl(lt/.3));
  if(lt>T6)lab('गंगा ख़ुद नहलाने आती है',540,420,46,(lt-T6)/.4)}
function S3(lt,t){SETN='mandir';const k=ss(lt/3.8);d3f(lt+.3,t,{el:.06,dist:.88-.06*k,az:-.18+.16*k,ly:.15},{});tape('प्रयागराज • संगम',540,250,70,cl(lt/.3));
  if(lt>.7){lab('गंगा',300,560,40,(lt-.7)/.4);lab('यमुना',780,560,40,(lt-.9)/.4,'#d6e8c0')}if(lt>R(8)-R(7))lab('लेटे हनुमान जी',540,420,52,(lt-(R(8)-R(7)))/.4)}
function S4(lt,t){const T11=R(11)-R(9);// legend: Hanuman ji returns, Mata Sita blesses, he rests
  const sk=x.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#1c1426');sk.addColorStop(.5,'#6a2e2a');sk.addColorStop(.75,'#c8642a');sk.addColorStop(1,'#2a160c');x.fillStyle=sk;x.fillRect(0,0,W,H);
  const sg=x.createRadialGradient(540,900,40,540,900,700);sg.addColorStop(0,'rgba(255,200,130,.45)');sg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sg;x.fillRect(0,0,W,H);
  x.fillStyle='#24140a';x.beginPath();x.moveTo(0,1380);x.quadraticCurveTo(540,1320,W,1380);x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.fill();
  for(let i=0;i<4;i++){x.fillStyle='rgba(255,220,180,'+(.05+.03*i)+')';x.fillRect(0,1150+i*40+Math.sin(t*.4+i)*8,W,26)}
  tape('कहते हैं…',540,250,74,cl(lt/.3));
  const walkIn=ss(lt/1.6),bow=ss((lt-T11+.2)/1.0),rest=ss((lt-T11-1.3)/1.0);
  const hp=idle(smoothPose(POSE.holdGada,{rsh:.28,rel:-2.15,lsh:.32,lel:-2.55,head:.16},bow),t,5,.7);
  putFig(figCanvas(HAN,hp),lerp(980,700,walkIn),1400,820,1-rest);
  if(lt>T11-.6){const sp=idle(smoothPose(POSE.stand,POSE.bless,ss((lt-T11+.4)/1.0)),t,6,.7);putFig(figCanvas(SITA,sp),330,1400,700,ss((lt-T11+.6)/.6))}
  if(rest>0){x.save();x.globalAlpha=rest;x.drawImage(IMG.murti,400,1150,620,265);x.restore()}
  motes(t,30);
  if(lt<T11)lab('लंका से वापसी',540,420,46,(lt-.3)/.4);else lab('माता सीता: "यहीं विश्राम करो"',540,420,44,(lt-T11)/.4)}
function S5(lt,t){const T14=R(14)-R(12);kb(lt,5.4,1.0,1.18,540,880,540,860,()=>sanctum(t,{water:.12+.04*Math.sin(lt*1.2),puj:1,pujX:900,pujH:320}));tape('पानी यहीं क्यों पहुँचता है?',540,250,62,cl(lt/.3));
  if(lt>T14)lab('जवाब: इस जगह में…',540,420,50,(lt-T14)/.4)}
function S6(lt,t){const T17=R(17)-R(16),T19=R(19)-R(16),T20=R(20)-R(16),T21=R(21)-R(16),T22=R(22)-R(16);
  const rise=lt<T19?.2:ss((lt-T19)/2.4),fill=ss((lt-T20)/2.8);x.save();camT(1+.03*Math.sin(lt*.3));cutaway(t,rise,fill,{rain:lt>T19-.2});x.restore();
  tape(lt<T19?'मंदिर नदी किनारे • मूर्ति नीचे':'बरसात: गंगा उफ़ान पर',540,250,lt<T19?56:62,cl(lt/.3));
  if(lt>T17&&lt<T19)arrowL(790,700,790,960,(lt-T17)/.6,'rgba(246,231,200,.9)',8);
  if(lt>T20)arrowL(430,800,600,950,(lt-T20)/.6,'rgba(246,231,200,.9)',8);if(lt>T21)lab('सबसे नीची जगह',790,1300,46,(lt-T21)/.4);if(lt>T22)lab('गर्भगृह',790,700,58,(lt-T22)/.4,'#FFB547')}
function S7(lt,t){SETN='utsav';RS7=R(24)-R(23);d3f(99,t,{el:.08,dist:.74,az:.14-.04*lt,ly:.1},{lt:lt});
  for(let i=0;i<26;i++){const ph=((t*.12+hash(i))%1);x.save();x.translate(hash(i+3)*W+Math.sin(t*.8+i)*30,ph*H);x.rotate(t*.6+i);x.fillStyle=i%2?'#e8780e':'#f6a417';x.beginPath();x.ellipse(0,0,9,5,0,0,6.28);x.fill();x.restore()}
  motes(t,20);tape(lt<RS7?'भक्तों के लिए: गंगा स्नान':'उत्सव',540,250,64,cl(lt/.3))}
function OUT(lt,t){outroCine(lt,t,l=>{sanctum(t,{water:.25,puj:1,pujX:900,pujH:320})},{t1:'दर्शन किए हैं?',cmt:'जय बजरंगबली',c:.9,s:2.9})}
const SCN=[{at:0,f:S1},{at:R(5),f:S2,tr:'fade',d:.5},{at:R(7),f:S3,tr:'dip',d:.6},{at:R(9),f:S4,tr:'dip',d:.6},{at:R(12),f:S5,tr:'fade',d:.5},{at:R(16),f:S6,tr:'dip',d:.6},{at:R(23),f:S7,tr:'fade',d:.6},{at:R(26),f:OUT,tr:'fade',d:.5}];
function events(){ev(0,'hit',.6);ev(0,'drone',.6);ev(R(2),'bell',.5);ev(R(4)-.3,'whoosh',.6);ev(R(4),'hit',.5);ev(R(6),'water',.6);ev(R(7)-.3,'whoosh',.5);ev(R(7),'wind',.4);ev(R(8),'bell',.5);
  ev(R(9)-.3,'whoosh',.5);ev(R(9),'shankh',.5);ev(R(11),'drone',.6);ev(R(12)-.2,'whoosh',.4);ev(R(14),'riser',.7);ev(R(15),'hit',.55);ev(R(16)-.3,'whoosh',.5);ev(R(16),'boom',.45);
  ev(R(19)-.3,'thunder',.6);ev(R(19),'wave',.7);ev(R(20),'water',.7);ev(R(22),'hit',.7);ev(R(23)-.2,'shankh',.55);ev(R(24),'bell',.6);ev(R(25),'bell',.45);outroCineEv(R(26),{c:.9,s:2.9})}
