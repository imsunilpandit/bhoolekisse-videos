// Nishkalank Mahadev — v2 MATURE CINEMATIC (18+). PALETTE: moonlit teal-silver sea + pre-dawn rose (unique vs other videos).
// Signature: real tide time-lapse over the five lingas, painted Pandavas + Krishna (traditional: shyam varna, mor-pankh mukut, pitambar), black cow turning white.
useStyle('cine',()=>{grade(1,'rgba(120,170,190,.08)');bars(1)});const R=k=>P[k];const RAAZ=P[17],OUTRO=P[23];
KEYW=['समुद्र','शिव','मंदिर','पाँच','झंडा।','निष्कलंक','किलोमीटर,','पांडवों','सफ़ेद','शिवलिंग','क्यों','आसमान','चाँद','ज्वार-भाटा','गुरुत्व','पैदल','महादेव"'];
const KR=person({skin:'#3c5a86',top:'bare',bottom:'dhoti',botCol:'#e8b020',border:'#b81e18',waist:'#b81e18',crown:featherCrown(),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4e3b0',browCol:'#0e0c10'});
const PAND=[['#9a6642',1.3,'#7a2a1a','gada'],['#a8714a',1,'#e3e0d4','bow'],['#a06a46',1.05,'#d9a441',0],['#b07850',1,'#5a6e3a',0],['#a8744c',1,'#8a3a5a',0]].map(([sk,b,col,it])=>person({skin:sk,build:b,top:'bare',bottom:'dhoti',botCol:col,border:'#d4a017',shawl:it==='bow'?'#1a4a8a':null,crown:tiara(),necklace:'#d4a017',armband:'#d4a017',hair:RH.short('#14100c'),mous:'#14100c',gada:it==='gada'?'hand':0,prop:it==='bow'?PROP.bow:null}));
const DV=[person({skin:'#87573a',top:'kurta',topCol:'#e7dfcf',bottom:'pants',botCol:'#d6cdb8',hair:RH.short('#17120e'),mous:'#17120e'}),person({female:1,skin:'#a46e48',top:'blouse',topCol:'#6a1a2a',bottom:'saree',botCol:'#d8c8a0',border:'#8a1a2a',pallu:'#d8c8a0',hair:RH.bun('#16110e'),bindi:1,bangle:'#d4a017'}),
  person({skin:'#7a4e32',top:'bare',bottom:'dhoti',botCol:'#e3a038',shawl:'#b8481c',janeu:1,hair:RH.bald('#2a2420'),mous:'#2a2420',tilak:'#f0e0c0'})];
let IMGS={};
function setup(){IMGS.cowB=cowArt('#1c1a1a',520);IMGS.cowW=cowArt('#f2eee6',520);
  // shrine platform with 5 lingas + nandis, flag pole, stone pillar (painted, side-ish view)
  {const [c,g]=mk(1000,620);const pg=g.createLinearGradient(0,420,0,620);pg.addColorStop(0,'#8a8a84');pg.addColorStop(1,'#4a4a46');g.fillStyle=pg;g.beginPath();g.moveTo(40,440);g.lineTo(960,440);g.lineTo(990,600);g.lineTo(10,600);g.closePath();g.fill();
    g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;for(let i=1;i<9;i++){g.beginPath();g.moveTo(10+i*110,450);g.lineTo(i*120,600);g.stroke()}
    for(let i=0;i<5;i++){const lx=150+i*175;g.fillStyle='#2a2826';g.beginPath();g.ellipse(lx,440,60,16,0,0,6.28);g.fill();const lg=g.createLinearGradient(lx-30,0,lx+30,0);lg.addColorStop(0,'#4a4844');lg.addColorStop(.4,'#26241f');lg.addColorStop(1,'#0e0d0b');g.fillStyle=lg;g.beginPath();g.moveTo(lx-28,440);g.lineTo(lx-28,385);g.quadraticCurveTo(lx,340,lx+28,385);g.lineTo(lx+28,440);g.closePath();g.fill();
      g.strokeStyle='#e8e0d0';g.lineWidth=3;for(let k=0;k<3;k++){g.beginPath();g.moveTo(lx-20,392+k*9);g.lineTo(lx+20,392+k*9);g.stroke()}g.fillStyle='#c0181a';g.beginPath();g.arc(lx,398,4,0,6.28);g.fill();
      g.fillStyle='#6a6660';g.beginPath();g.ellipse(lx-58,432,22,12,0,0,6.28);g.fill();g.beginPath();g.ellipse(lx-72,420,9,11,0,0,6.28);g.fill()}
    g.fillStyle='#3a2a1c';g.fillRect(492,40,10,400);g.fillStyle='#b81e18';g.beginPath();g.moveTo(502,46);g.quadraticCurveTo(570,60,610,52);g.lineTo(580,96);g.lineTo(612,130);g.quadraticCurveTo(560,120,502,126);g.closePath();g.fill();
    const cg=g.createLinearGradient(820,0,880,0);cg.addColorStop(0,'#d8d4c8');cg.addColorStop(1,'#8a867c');g.fillStyle=cg;g.fillRect(820,150,56,290);g.fillStyle='#c8c4b8';g.fillRect(808,140,80,20);IMGS.shrine=c}
  LV.d0=liveFig(DV[0],(lt,t)=>idle(POSE.namaste,t,1,.8));LV.d1=liveFig(DV[1],(lt,t)=>idle(POSE.pray1,t,2,.8));LV.d2=liveFig(DV[2],(lt,t)=>idle(POSE.namaste,t,3,.8));
}
const LV={};
// sea + sky (time 0..1: dusk->night->dawn tint), water level wl (0 = low tide, 1 = high tide covering lingas)
function seaScene(t,wl,o={}){const n=o.night||0;const sk=x.createLinearGradient(0,0,0,1000);sk.addColorStop(0,lerpC('#2a2a44','#0a0e1c',n));sk.addColorStop(.6,lerpC('#8a5a6a','#1c2a3a',n));sk.addColorStop(1,lerpC('#e0a088','#3a4a5a',n));x.fillStyle=sk;x.fillRect(-200,-200,W+400,1300);
  if(n>.2){x.save();x.globalAlpha=n;for(let i=0;i<60;i++){x.fillStyle='rgba(255,255,255,'+(.3+.5*hash(i+40))+')';x.fillRect(hash(i)*W,hash(i+7)*700,2,2)}x.restore()}
  if(o.moon){const mx=o.moon[0],my=o.moon[1];const mg=x.createRadialGradient(mx,my,10,mx,my,180);mg.addColorStop(0,'rgba(230,240,255,.5)');mg.addColorStop(1,'rgba(200,220,255,0)');x.fillStyle=mg;x.fillRect(mx-200,my-200,400,400);x.fillStyle='#eef2f6';x.beginPath();x.arc(mx,my,46,0,6.28);x.fill();x.fillStyle='rgba(160,170,190,.35)';x.beginPath();x.arc(mx-12,my-8,10,0,6.28);x.arc(mx+14,my+12,7,0,6.28);x.fill()}
  x.fillStyle=lerpC('#5a6a6a','#1c2628',n);x.beginPath();x.moveTo(-200,1000);for(let i=0;i<=12;i++)x.lineTo(i*110-100,960+Math.sin(i*1.3)*16);x.lineTo(W+200,1000);x.closePath();x.fill();// far coast
  // wet sand floor
  const sd=x.createLinearGradient(0,1000,0,H);sd.addColorStop(0,lerpC('#7a705e','#2a2a26',n));sd.addColorStop(1,lerpC('#4a4436','#141410',n));x.fillStyle=sd;x.fillRect(-200,1000,W+400,H);
  x.drawImage(IMGS.shrine,40,800,1000,620);
  if(o.figs)o.figs();
  // water
  const top=lerp(1470,1170,wl)+Math.sin(t*.8)*6;const wg=x.createLinearGradient(0,top-40,0,H);wg.addColorStop(0,lerpC('#5a8a8a','#1c3a44',n));wg.addColorStop(1,lerpC('#1c4a4c','#0a1c22',n));x.save();x.globalAlpha=.94;x.fillStyle=wg;x.beginPath();x.moveTo(-200,H);x.lineTo(-200,top);for(let i=0;i<=26;i++)x.lineTo(i*48-100,top+Math.sin(i*.7+t*1.6)*7+Math.sin(i*1.9+t*.9)*4);x.lineTo(W+200,H);x.closePath();x.fill();x.restore();
  x.strokeStyle='rgba(230,240,240,.45)';x.lineWidth=3;x.beginPath();for(let i=0;i<=26;i++)x.lineTo(i*48-100,top+Math.sin(i*.7+t*1.6)*7+Math.sin(i*1.9+t*.9)*4);x.stroke();
  x.strokeStyle='rgba(220,235,240,.12)';x.lineWidth=2;for(let j=1;j<8;j++){x.beginPath();for(let i=0;i<=20;i++)x.lineTo(i*60-60,top+j*60+Math.sin(i+t*1.2+j)*6);x.stroke()}
  if(wl>.85){// high tide: only flag + pillar tip show, sea over the shrine top too
    const t2=lerp(1210,800,(wl-.85)/.15);x.save();x.globalAlpha=.9;x.fillStyle=wg;x.fillRect(-200,t2,W+400,1300-t2+400);x.restore()}
  motes(t,16,'rgba(220,235,255,')}
function lerpC(a,b,k){const A=hx2rgb(a),B=hx2rgb(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*cl(k))).join(',')+')'}
function S1(lt,t){const T2=R(2),T4=R(4)-R(0);const wl=lt<T2?ss(lt/T2):1-ss((lt-T2)/2.2);
  kb(lt,R(4),1.25,1.02,540,1150,540,1050,()=>seaScene(t,wl*1.0,{night:.15}));tape(lt<T2?'समुद्र निगल गया मंदिर':'फिर ख़ुद रास्ता छोड़ा',540,250,70,cl(lt/.3));if(lt>T2)lab('कुछ घंटे बाद',540,420,42,(lt-T2)/.4)}
function S2(lt,t){const T5=R(5)-R(4);kb(lt,3.4,1.0,1.15,540,1100,540,1050,()=>seaScene(t,lt<T5?0:ss((lt-T5)/1.3)*.95,{night:.2}));tape(lt<T5?'अंदर पाँच शिवलिंग':'ऊपर बस एक झंडा',540,250,66,cl(lt/.3));
  if(lt<T5)for(let i=0;i<5;i++)lab(String(i+1),190+i*175,1080,34,(lt-.2-i*.18)/.3)}
function S3(lt,t){// coast map, painted aerial
  x.fillStyle='#16303a';x.fillRect(0,0,W,H);const k=ss(lt/5.6);x.save();camT(1+.12*k,540,960);
  x.fillStyle='#6a6450';x.beginPath();x.moveTo(-50,0);x.lineTo(700,0);x.bezierCurveTo(640,300,760,520,620,760);x.bezierCurveTo(520,940,600,1200,430,1500);x.lineTo(-50,1700);x.closePath();x.fill();
  x.strokeStyle='rgba(220,230,220,.35)';x.lineWidth=3;x.stroke();speckC(0,0,600,1600,500,['#5a5444','#7a745e'],8);
  x.strokeStyle='rgba(200,220,230,.15)';for(let j=0;j<10;j++){x.beginPath();for(let i=0;i<=20;i++)x.lineTo(500+i*40,j*180+Math.sin(i+t+j)*8);x.stroke()}
  const px=820,py=980;x.save();x.setLineDash([12,10]);x.strokeStyle='rgba(246,231,200,.9)';x.lineWidth=4;x.beginPath();x.moveTo(600,py);x.lineTo(600+(px-600)*ss((lt-1.5)/1),py);x.stroke();x.restore();
  const pr=10+6*Math.sin(t*3);x.fillStyle='#FFB547';x.beginPath();x.arc(px,py,14,0,6.28);x.fill();x.strokeStyle='rgba(255,181,71,.6)';x.lineWidth=3;x.beginPath();x.arc(px,py,14+pr,0,6.28);x.stroke();x.restore();
  tape('निष्कलंक महादेव',540,250,74,cl(lt/.3));lab('भावनगर, गुजरात',300,640,42,(lt-.5)/.4);if(lt>R(7)-R(6))lab('तट से 1 किमी',720,1080,42,(lt-(R(7)-R(6)))/.4);if(lt>R(8)-R(6))lab('समुद्र के अंदर',800,880,42,(lt-(R(8)-R(6)))/.4,'#bfe6ea')}
function S4(lt,t){const T11=R(11)-R(9),T12=R(12)-R(9);// legend
  const sk=x.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#2a2238');sk.addColorStop(.55,'#9a5a5a');sk.addColorStop(.75,'#e8a07a');sk.addColorStop(1,'#3a2e24');x.fillStyle=sk;x.fillRect(0,0,W,H);
  x.fillStyle='#4a6a6c';x.fillRect(0,1080,W,90);x.fillStyle='#6a5e48';x.fillRect(0,1160,W,800);speckC(0,1160,W,760,300,['#5a4e3a','#7a6e58'],5);
  tape('कहते हैं…',540,250,74,cl(lt/.3));
  const white=ss((lt-1.8)/1.2),pan=ss(lt/T11);
  if(lt<T11+.5){x.save();x.globalAlpha=1-ss((lt-T11)/.5);// Krishna gives black cow + flag to the Pandavas
    putFig(figCanvas(KR,idle(smoothPose(POSE.stand,POSE.bless,ss(lt/1.0)),t,1,.7)),220,1480,640,1);
    const cw=IMGS.cowB;x.save();x.globalAlpha=1-white;x.drawImage(cw,560,1200,360,260);x.restore();x.save();x.globalAlpha=white;x.drawImage(IMGS.cowW,560,1200,360,260);x.restore();
    x.fillStyle='#3a2a1c';x.fillRect(960,820,8,640);x.fillStyle=lerpC('#141414','#f2eee6',white);x.beginPath();x.moveTo(968,826);x.quadraticCurveTo(1030,840,1060,830);x.lineTo(1040,880);x.lineTo(1062,920);x.quadraticCurveTo(1010,910,968,914);x.closePath();x.fill();x.restore();
    lab(white<.5?'काली गाय, काला झंडा':'सफ़ेद हुए',540,420,46,lt/.4)}
  if(lt>T11-.3){const a=ss((lt-T11+.3)/.6);for(let i=0;i<5;i++){const ps=idle(smoothPose(POSE.stand,POSE.namaste,ss((lt-T11-.3-i*.12)/1.0)),t,i+2,.7);putFig(figCanvas(PAND[i],ps),150+i*195,1500,560,a)}
    if(lt>T12){for(let i=0;i<5;i++){const lx=150+i*195,ly=1640,ga=ss((lt-T12-i*.1)/.6);x.save();x.globalAlpha=ga;const gl=x.createRadialGradient(lx,ly-30,4,lx,ly-30,110);gl.addColorStop(0,'rgba(255,220,150,.6)');gl.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=gl;x.fillRect(lx-120,ly-150,240,240);
      x.fillStyle='#1c1a18';x.beginPath();x.moveTo(lx-26,ly);x.lineTo(lx-26,ly-50);x.quadraticCurveTo(lx,ly-92,lx+26,ly-50);x.lineTo(lx+26,ly);x.closePath();x.fill();x.strokeStyle='#e8e0d0';x.lineWidth=3;for(let k=0;k<3;k++){x.beginPath();x.moveTo(lx-18,ly-56+k*8);x.lineTo(lx+18,ly-56+k*8);x.stroke()}x.restore()}lab('शिवलिंग प्रकट हुए',540,420,46,(lt-T12)/.4)}
    else lab('पाँचों भाइयों के सामने',540,420,46,(lt-T11)/.4)}
  motes(t,24)}
function S5(lt,t){const T14=R(14)-R(13);kb(lt,R(17)-R(13),1.0,1.12,540,1000,640,800,()=>seaScene(t,.9,{night:.85,moon:[820,560-lt*8]}));tape('समुद्र रोज़ रास्ता क्यों छोड़ता है?',540,250,58,cl(lt/.3));
  if(lt>T14)lab('जवाब: आसमान में…',540,420,48,(lt-T14)/.4)}
function S6(lt,t){// tide physics: earth + moon, water bulge, gauge at the shrine
  x.fillStyle='#070a12';x.fillRect(0,0,W,H);for(let i=0;i<120;i++){x.fillStyle='rgba(255,255,255,'+(.2+.6*hash(i))+')';x.fillRect(hash(i+3)*W,hash(i+9)*H,2,2)}
  const a=-.3+lt*.35,ex=420,ey=760,mx=ex+Math.cos(a)*420,my=ey+Math.sin(a)*420;
  x.save();x.translate(ex,ey);x.rotate(a);x.fillStyle='rgba(60,130,150,.55)';x.beginPath();x.ellipse(0,0,250,190,0,0,6.28);x.fill();x.restore();
  const eg=x.createRadialGradient(ex-60,ey-60,20,ex,ey,190);eg.addColorStop(0,'#3a7a8a');eg.addColorStop(1,'#0e2a34');x.fillStyle=eg;x.beginPath();x.arc(ex,ey,180,0,6.28);x.fill();x.fillStyle='rgba(120,110,80,.85)';x.beginPath();x.ellipse(ex-40,ey-30,70,50,.4,0,6.28);x.ellipse(ex+50,ey+40,40,60,-.3,0,6.28);x.fill();
  x.fillStyle='#d8dce4';x.beginPath();x.arc(mx,my,42,0,6.28);x.fill();arrowL(mx-Math.cos(a)*55,my-Math.sin(a)*55,ex+Math.cos(a)*200,ey+Math.sin(a)*200,1,'rgba(255,181,71,.9)',6);
  // gauge
  const lvl=.5+.45*Math.sin(lt*1.4);x.fillStyle='rgba(20,24,30,.8)';rr(160,1080,760,280,24);x.fill();x.strokeStyle='rgba(255,181,71,.5)';x.lineWidth=2;x.stroke();x.fillStyle='#4a4a46';x.fillRect(420,1250,240,30);for(let i=0;i<5;i++){x.fillStyle='#1c1a18';x.fillRect(440+i*44,1212,22,38)}
  const wy=1330-lvl*170;x.fillStyle='rgba(70,130,140,.85)';x.fillRect(180,wy,720,1340-wy);lab(lvl>.5?'ज्वार ↑':'भाटा ↓',540,1120,38,1);
  tape('ज्वार-भाटा',540,250,78,cl(lt/.3));if(lt>R(19)-R(17))lab('दिन में दो बार',540,1000,42,(lt-(R(19)-R(17)))/.4)}
function S7(lt,t){const T21=R(21)-R(20);const wl=lt<T21?0:ss((lt-T21)/2.4)*.7;
  kb(lt,4.6,1.05,1.0,540,1050,540,1100,()=>seaScene(t,wl,{night:.1,figs:()=>{const walk=ss(lt/3);[LV.d0,LV.d1,LV.d2].forEach((L,i)=>{L.draw(lt,t);putFig(L.img,lerp(-80+i*140,260+i*250,walk),1330+i*20,380,1)})}}));
  tape(lt<T21?'भाटे में पैदल दर्शन':'समुद्र फिर लौटा',540,250,66,cl(lt/.3))}
function OUT(lt,t){outroCine(lt,t,l=>{seaScene(t,.25,{night:.3})},{t1:'पता था?',cmt:'हर हर महादेव',c:.7,s:2.9})}
const SCN=[{at:0,f:S1},{at:R(4),f:S2,tr:'fade',d:.5},{at:R(6),f:S3,tr:'dip',d:.6},{at:R(9),f:S4,tr:'dip',d:.6},{at:R(13),f:S5,tr:'dip',d:.6},{at:R(17),f:S6,tr:'fade',d:.6},{at:R(20),f:S7,tr:'dip',d:.6},{at:R(23),f:OUT,tr:'fade',d:.5}];
function events(){ev(0,'wave',.7);ev(0,'drone',.5);ev(R(1),'hit',.5);ev(R(2),'water',.6);ev(R(4)-.2,'whoosh',.4);ev(R(4),'bell',.45);ev(R(5),'wave',.5);ev(R(6)-.3,'whoosh',.5);ev(R(6),'hit',.5);ev(R(8),'wave',.4);
  ev(R(9)-.3,'whoosh',.5);ev(R(9),'shankh',.5);ev(R(10)+1.5,'drone',.5);ev(R(12),'bell',.6);ev(R(13)-.3,'whoosh',.4);ev(R(13),'wind',.4);ev(R(14),'riser',.7);ev(R(16),'hit',.6);ev(R(17)-.2,'whoosh',.5);ev(R(17),'boom',.4);
  ev(R(19),'wave',.5);ev(R(20)-.3,'whoosh',.4);ev(R(21),'wave',.6);ev(R(22),'water',.5);outroCineEv(R(23),{c:.7,s:2.9})}
