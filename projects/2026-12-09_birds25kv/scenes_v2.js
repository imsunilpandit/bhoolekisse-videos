// Birds on 25 kV — v2 MATURE CINEMATIC (18+). PALETTE: hazy noon ochre + gunmetal steel, high-voltage amber glow (unique vs other videos).
// Signature: macro shot of real-looking pigeons on the contact wire + X-ray voltage view; painted railway trackman (orange vest) as the human. No electrocution shown.
useStyle('cine',()=>{grade(1,'rgba(200,150,70,.10)');bars(1)});const R=k=>P[k];const RAAZ=P[12],OUTRO=P[21];
KEYW=['पच्चीस','हज़ार','वोल्ट','इंसान','मुश्किल।','कबूतर','आराम','ओवरहेड','सारी','करंट','क्यों','पैरों','फ़र्क़','एक','बराबर','खंभे','ज़मीन','दूर','"विज्ञान"'];
const TM=person({skin:'#7a4e32',top:'kurta',topCol:'#e8641a',bottom:'pants',botCol:'#2a2a2e',crown:railCap('#e8b020'),mous:'#14100c',shoe:'#1a1410'});
const PIL=person({skin:'#8a5a3a',top:'kurta',topCol:'#d8d8d0',bottom:'pants',botCol:'#1c2a3a',crown:railCap('#1c2a3a'),hair:RH.short('#14100c'),shoe:'#1a1410'});
const LV={};
function setup(){IMG.pig=pigeonArt(300);IMG.pigF=pigeonArt(300,true);IMG.loco=trainArt(2,'#9a3a1a',1300);
  LV.tm=liveFig(TM,(lt,t)=>idle(smoothPose(POSE.stand,POSE.warn,ss((lt-.6)/1.0)),t,1,.8));LV.tm2=liveFig(TM,(lt,t)=>idle(smoothPose(POSE.stand,{rsh:1.3,rel:.1},ss((lt-.4)/1.0)),t,2,.8));LV.pil=liveFig(PIL,(lt,t)=>idle(POSE.stand,t,3,.8))}
function haze(){const sk=x.createLinearGradient(0,0,0,1300);sk.addColorStop(0,'#8a7a60');sk.addColorStop(.6,'#d8b88a');sk.addColorStop(1,'#e8cfa0');x.fillStyle=sk;x.fillRect(-200,-200,W+400,1600);
  const sg=x.createRadialGradient(300,300,10,300,300,500);sg.addColorStop(0,'rgba(255,240,200,.6)');sg.addColorStop(1,'rgba(255,230,180,0)');x.fillStyle=sg;x.fillRect(-200,-200,1000,1000)}
function mast(xx,top,bot){const g=x.createLinearGradient(xx-14,0,xx+14,0);g.addColorStop(0,'#6a6a66');g.addColorStop(1,'#2e2e2c');x.fillStyle=g;x.fillRect(xx-14,top,28,bot-top);x.fillStyle='#3a3a38';x.fillRect(xx-14,top+20,200,14)}
function wire(y,col='#1c1c1c',lw=6,sag=0){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(-100,y);x.quadraticCurveTo(540,y+sag,W+100,y);x.stroke()}
function yard(t,o={}){haze();x.fillStyle='#8a7a5a';x.fillRect(-200,1180,W+400,800);speckC(0,1180,W,740,900,['#6a5a40','#a89878'],3);
  for(let i=0;i<24;i++){x.fillStyle='#4a3a2a';x.fillRect(i*50-40,1300,30,140)}x.fillStyle='#8a8a86';x.fillRect(-100,1320,W+200,12);x.fillRect(-100,1410,W+200,12);
  mast(180,560,1300);mast(900,560,1300);wire(600,'#2a2a28',4,40);wire(700,'#1c1c1c',7,10);for(let i=0;i<8;i++){x.strokeStyle='#2a2a28';x.lineWidth=2;x.beginPath();x.moveTo(i*150-30,605+Math.sin(i)*8);x.lineTo(i*150-30,700);x.stroke()}
  if(o.train!==undefined){x.drawImage(IMG.loco,o.train,1040,1300,300);x.strokeStyle='#1c1c1c';x.lineWidth=4;x.beginPath();x.moveTo(o.train+260,1040);x.lineTo(o.train+330,700);x.lineTo(o.train+400,1040);x.stroke()}
  if(o.figs)o.figs()}
function glowWire(y,t,k=1){x.save();x.globalCompositeOperation='screen';for(let i=0;i<3;i++){x.strokeStyle='rgba(255,180,60,'+(.18*k)+')';x.lineWidth=18+i*16;x.beginPath();x.moveTo(-100,y);x.lineTo(W+100,y);x.stroke()}
  for(let i=0;i<40;i++){const px=((i*37+t*600)%1300)-100;x.fillStyle='rgba(255,230,160,'+(.6*k)+')';x.beginPath();x.arc(px,y+Math.sin(i*3+t*20)*2,3,0,6.28);x.fill()}x.restore()}
function macro(t,o={}){// close-up: contact wire + pigeons, hazy bokeh
  const sk=x.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#a89070');sk.addColorStop(1,'#e8d0a0');x.fillStyle=sk;x.fillRect(-200,-200,W+400,H+400);
  for(let i=0;i<14;i++){x.fillStyle='rgba(255,240,210,'+(.08+.08*hash(i))+')';x.beginPath();x.arc(hash(i)*W,hash(i+3)*H,40+hash(i+5)*90,0,6.28);x.fill()}
  wire(980,'#141414',16,0);if(o.glow)glowWire(980,t,o.glow);
  const birds=o.birds??[[260,0],[560,1],[820,0]];birds.forEach(([bx,f],i)=>{const bob=Math.sin(t*2.2+i*1.7)*3,head=Math.max(0,Math.sin(t*1.3+i*2))*.06;x.save();x.translate(bx,980+bob);x.rotate(head*(f?-1:1));x.drawImage(f?IMG.pigF:IMG.pig,-150,-232,300,240);x.restore()})}
function S1(lt,t){const T2=R(2);// the wire is live; a worker warns
  if(lt<T2){x.save();camT(1.15-.08*ss(lt/T2),540,980);macro(t,{glow:.4+.6*ss(lt/1.2)});x.restore();tape('25,000 वोल्ट',540,250,84,cl(lt/.3));lab('ओवरहेड तार',540,1120,42,(lt-.6)/.4)}
  else{const l=lt-T2;yard(t,{figs:()=>{LV.tm.draw(l,t);putFig(LV.tm.img,640,1440,640,1)}});glowWire(700,t,.8);tape('इंसान छू ले तो…',540,250,74,cl(l/.3));if(l>R(3)-R(2))lab('बचना मुश्किल',540,420,46,(l-(R(3)-R(2)))/.4,'#FFB547')}}
function S2(lt,t){kb(lt,3.2,1.25,1.05,560,980,540,960,()=>macro(t,{}));tape('पर कबूतर… आराम से',540,250,70,cl(lt/.3))}
function S3(lt,t){const tx=lerp(1100,-1400,ss(lt/4.6));yard(t,{train:tx});glowWire(700,t,.35);tape('रेलवे का ओवरहेड तार',540,250,66,cl(lt/.3));if(lt>R(7)-R(6))lab('लगभग सारी ट्रेनें इसी से',540,420,44,(lt-(R(7)-R(6)))/.4)}
function S4(lt,t){x.save();camT(1.6+.1*ss(lt/3.6),560,940);macro(t,{birds:[[560,1]]});x.restore();tape('करंट क्यों नहीं लगता?',540,250,66,cl(lt/.3));
  if(lt>R(10)-R(8))lab('जवाब: इसके दोनों पैरों में…',540,420,46,(lt-(R(10)-R(8)))/.4)}
function S5(lt,t){// X-ray: two points, equal voltage
  const T13=R(13)-R(12),T14=R(14)-R(12),T15=R(15)-R(12),T16=R(16)-R(12);x.fillStyle='#0c0e10';x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,180,60,.06)';for(let i=0;i<30;i++){x.beginPath();x.moveTo(0,i*66);x.lineTo(W,i*66);x.stroke()}
  glowWire(980,t,1);x.save();x.globalAlpha=.55;x.filter='grayscale(1) brightness(1.6)';x.drawImage(IMG.pig,410,748,300,240);x.restore();
  tape('X-RAY: करंट का रास्ता',540,250,62,cl(lt/.3));
  if(lt<T14){const p=ss((lt-.4)/1.2);x.strokeStyle='rgba(255,181,71,.9)';x.lineWidth=4;x.beginPath();x.moveTo(200,1150);x.lineTo(200,1150-170*p);x.moveTo(880,1150);x.lineTo(880,1150-170*p);x.stroke();lab('0 V (ज़मीन)',200,1200,40,p);lab('25,000 V',880,1200,40,p);if(lt>T13)lab('फ़र्क़ हो तभी करंट',540,420,46,(lt-T13)/.4)}
  else{[505,575].forEach((fx,i)=>{x.fillStyle='#FFB547';x.beginPath();x.arc(fx,982,10,0,6.28);x.fill();lab('25,000 V',fx+(i?110:-110),1080,36,(lt-T14-.2*i)/.4)});
    if(lt>T15)lab('फ़र्क़ = 0',540,640,62,(lt-T15)/.4,'#9fe0a0');if(lt>T16)lab('करंट शरीर से नहीं गुज़रता',540,420,44,(lt-T16)/.4)}}
function S6(lt,t){const T18=R(18)-R(17),T19=R(19)-R(17);// wing touches the mast: a path forms (shown as a glowing line only)
  if(lt<T19){haze();x.fillStyle='#8a7a5a';x.fillRect(-200,1300,W+400,800);speckC(0,1300,W,620,500,['#6a5a40','#a89878'],3);mast(820,300,1500);wire(980,'#141414',16,0);const wing=ss((lt-.3)/.8);x.save();x.translate(600,980);x.drawImage(IMG.pig,-150,-232,300,240);x.restore();
    x.save();x.translate(700,860);x.rotate(-.5+.4*wing);x.fillStyle='#7a7e8a';x.beginPath();x.ellipse(60,0,90,26,0,0,6.28);x.fill();x.restore();
    if(lt>T18){const p=ss((lt-T18)/.6);x.save();x.strokeStyle='rgba(255,90,40,'+(.9*p)+')';x.lineWidth=8;x.shadowColor='rgba(255,90,40,.9)';x.shadowBlur=30;x.beginPath();x.moveTo(560,980);x.lineTo(700,880);x.lineTo(808,860);x.lineTo(808,860+600*p);x.stroke();x.restore();lab('रास्ता बन गया',540,420,46,p,'#ff9a70')}
    tape('पंख खंभे को छू जाए…',540,250,66,cl(lt/.3))}
  else{const l=lt-T19;yard(t,{figs:()=>{LV.tm2.draw(l,t);putFig(LV.tm2.img,600,1440,640,1);x.save();x.strokeStyle='rgba(255,90,40,.8)';x.lineWidth=6;x.setLineDash([16,10]);x.beginPath();x.moveTo(600,1440);x.lineTo(600,1600);x.stroke();x.restore()}});glowWire(700,t,.7);
    tape('इंसान ज़मीन से जुड़ा',540,250,70,cl(l/.3))}}
function S7(lt,t){yard(t,{figs:()=>{LV.tm.draw(lt+1,t);putFig(LV.tm.img,360,1440,600,1);LV.pil.draw(lt,t);putFig(LV.pil.img,760,1440,600,1)}});glowWire(700,t,.5);
  x.save();const a=ss(lt/.6);x.globalAlpha=a;x.translate(540,520);x.fillStyle='rgba(20,16,12,.85)';rr(-330,-80,660,160,20);x.fill();x.strokeStyle='#e8b020';x.lineWidth=5;x.stroke();x.font=F(800,52);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffd27a';x.fillText('रेलवे तार से दूर रहें',0,4);x.restore();tape('सावधान',540,250,74,cl(lt/.3))}
function OUT(lt,t){outroCine(lt,t,l=>{macro(t,{})},{t1:'पता था?',cmt:'विज्ञान',c:.7,s:2.6})}
const SCN=[{at:0,f:S1},{at:R(4),f:S2,tr:'fade',d:.5},{at:R(6),f:S3,tr:'dip',d:.6},{at:R(8),f:S4,tr:'fade',d:.5},{at:R(12),f:S5,tr:'dip',d:.6},{at:R(17),f:S6,tr:'dip',d:.6},{at:R(20),f:S7,tr:'fade',d:.6},{at:R(21),f:OUT,tr:'fade',d:.5}];
function events(){ev(0,'zap',.6);ev(0,'drone',.5);ev(R(1),'hit',.6);ev(R(2)-.2,'whoosh',.4);ev(R(3),'hit',.55);ev(R(4)-.2,'whoosh',.4);ev(R(4),'wind',.3);ev(R(6),'train',.7);ev(R(8)-.2,'whoosh',.4);ev(R(10),'riser',.7);ev(R(11),'hit',.55);
  ev(R(12)-.3,'whoosh',.5);ev(R(12),'zap',.4);ev(R(15),'hit',.5);ev(R(17)-.3,'whoosh',.4);ev(R(18),'zap',.7);ev(R(19),'boom',.4);ev(R(20),'hit',.5);outroCineEv(R(21),{c:.7,s:2.6})}
