var BIGF=1,CAPY=1420;
// 37 Yeti — Army footprints, Makalu 2019, DNA test — trend26. PALETTE: glacier blue-white + storm slate + signal orange (army/expedition). Signature: a giant footprint that shrinks back to a bear's paw as the sun melts it.
TONE={warm:'rgba(255,190,120,.06)',shadow:'rgba(20,40,70,.25)',k:1};CAPC=['#7FE3FF','#FF8A3D'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[18],OUTRO=P[33];
KEYW=['बत्तीस','इंच','सेना','यति!','हिममानव,','मठ','खाल','मकालू','डीएनए','नौ','आठ','भालू','कुत्ते','काले','पिघलकर,'];
const ARMY=person({skin:'#a07450',top:'kurta',topCol:'#5a6a3e',bottom:'pants',botCol:'#3e4a32',crown:railCap('#4a5a32'),mous:'#14100c',hair:RH.short('#14100c'),shoe:'#2a2018'});
const ARMY2=person({skin:'#8a6040',top:'kurta',topCol:'#d8641e',bottom:'pants',botCol:'#2a3440',crown:turban('#3e4a32'),beard:'#14100c',mous:'#14100c',hair:RH.short('#14100c'),shoe:'#2a2018'});
const MONK=person({skin:'#b88a60',top:'kurta',topCol:'#8a1a1a',bottom:'dhoti',botCol:'#7a1418',hair:RH.bald('#2a2018'),shawl:'#d8a020'});
const SCI=person({female:1,skin:'#c8946a',top:'kurta',topCol:'#f2f2ee',bottom:'pants',botCol:'#33405a',hair:RH.bun('#14100c'),hairBack:RH.bunBack('#14100c'),bindi:1,shoe:'#2a2018'});
const LV={};
function setup(){LV.a=LIVE(ARMY,(lt,t)=>idle(smoothPose({},{rsh:1.1,rel:-1.9,lsh:.9,lel:-1.9,head:.05},ss((lt-.2)/.5)),t,1,.6));// camera to face
  LV.ap=LIVE(ARMY,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,2,.6));LV.aq=LIVE(ARMY,(lt,t)=>idle({head:-.1,rsh:.3,rel:-.3,lsh:.25},t,3,.6));
  LV.b=LIVE(ARMY2,(lt,t)=>idle({rsh:.25,lsh:.3,lel:-.4,head:-.08},t,4,.6));LV.m=LIVE(MONK,(lt,t)=>idle(smoothPose({},{rsh:.8,rel:-1.2,lsh:.8,lel:-1.2},ss((lt-.3)/.5)),t,5,.5));
  LV.mn=LIVE(MONK,(lt,t)=>idle(POSE.namaste,t,6,.5));LV.s=LIVE(SCI,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.4)/.5)),t,7,.6));LV.s0=LIVE(SCI,(lt,t)=>idle({rsh:.6,rel:-1.5,lsh:.2,head:.08},t,8,.6))}
// ---- world ----
function snowSky(t,storm){skyV(storm?['#1a2230','#3a4658','#6a7a8a','#a8b4c0']:['#3a6aa8','#7aa8d8','#c8e0f0','#eef4f8']);if(!storm)glowAt(820,420,380,'rgba(255,250,230,.55)');
  snowPeaks(980,'#8a9ab0','#f4f8fc',3);snowPeaks(1120,'#6a7a90','#e8f0f8',7);cloudBank(t,480,storm?'rgba(60,70,90,.5)':'rgba(255,255,255,.35)',6,storm?24:6)}
function snowField(col='#eef3f8'){x.fillStyle=col;x.fillRect(-300,1300,W+600,900);x.fillStyle='rgba(120,150,190,.18)';for(let i=0;i<14;i++){x.beginPath();x.ellipse(hash(i)*W,1340+hash(i+5)*560,160,14,0,0,6.28);x.fill()}}
function footprint(cx,cy,s,a=1,rot=0){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha*=a;x.fillStyle='rgba(70,100,140,.55)';x.beginPath();x.ellipse(0,0,34,70,0,0,6.28);x.fill();
  for(let i=0;i<5;i++){x.beginPath();x.ellipse(-26+i*13,-84+Math.abs(i-2)*6,9,11,0,0,6.28);x.fill()}x.fillStyle='rgba(30,50,80,.25)';x.beginPath();x.ellipse(4,8,22,46,0,0,6.28);x.fill();x.restore()}
function bear(cx,by,s,t,stand=0,col='#1e1a18'){x.save();x.translate(cx,by);x.scale(s,s);const b=Math.sin(t*2)*4;x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,0,170,22,0,0,6.28);x.fill();
  const c2=shd(col,.12);if(stand){blob(x,0,-260+b,110,190,col);blob(x,0,-470+b,70,64,col);x.fillStyle=c2;x.beginPath();x.ellipse(0,-440+b,34,26,0,0,6.28);x.fill();
    x.fillStyle=col;x.beginPath();x.arc(-52,-520+b,22,0,6.28);x.arc(52,-520+b,22,0,6.28);x.fill();x.fillStyle='#f0ece0';x.beginPath();x.moveTo(-60,-330+b);x.lineTo(0,-290+b);x.lineTo(60,-330+b);x.lineTo(0,-310+b);x.closePath();x.fill();
    x.fillStyle='#0a0a0a';x.beginPath();x.arc(-26,-484+b,7,0,6.28);x.arc(26,-484+b,7,0,6.28);x.arc(0,-446+b,12,0,6.28);x.fill();
    x.strokeStyle=col;x.lineCap='round';x.lineWidth=46;x.beginPath();x.moveTo(-90,-340+b);x.lineTo(-150,-260+Math.sin(t*3)*20);x.moveTo(90,-340+b);x.lineTo(150,-260-Math.sin(t*3)*20);x.stroke();
    x.lineWidth=56;x.beginPath();x.moveTo(-50,-110);x.lineTo(-60,-10);x.moveTo(50,-110);x.lineTo(60,-10);x.stroke()}
  else{blob(x,0,-150+b,200,110,col);blob(x,190,-170+b,70,62,col);x.fillStyle=c2;x.beginPath();x.ellipse(250,-150+b,34,24,0,0,6.28);x.fill();x.fillStyle=col;x.beginPath();x.arc(170,-225+b,20,0,6.28);x.fill();
    x.fillStyle='#0a0a0a';x.beginPath();x.arc(212,-185+b,6,0,6.28);x.arc(280,-155+b,10,0,6.28);x.fill();x.strokeStyle=col;x.lineCap='round';x.lineWidth=50;const sw=Math.sin(t*4)*14;
    x.beginPath();x.moveTo(-120,-110);x.lineTo(-120-sw,-10);x.moveTo(-40,-110);x.lineTo(-40+sw,-10);x.moveTo(80,-110);x.lineTo(80+sw,-10);x.moveTo(150,-110);x.lineTo(150-sw,-10);x.stroke()}x.restore()}
function yetiShadow(cx,by,s,a,t){x.save();x.globalAlpha=a;x.translate(cx,by);x.scale(s,s);x.fillStyle='#2a3040';blob(x,0,-300,120,230,'#2a3040');blob(x,0,-560,74,70,'#2a3040');x.strokeStyle='#2a3040';x.lineWidth=50;x.lineCap='round';
  x.beginPath();x.moveTo(-100,-430);x.lineTo(-170,-200+Math.sin(t*2)*10);x.moveTo(100,-430);x.lineTo(170,-200);x.moveTo(-50,-100);x.lineTo(-60,0);x.moveTo(50,-100);x.lineTo(60,0);x.stroke();
  x.fillStyle='rgba(255,80,60,.8)';x.beginPath();x.arc(-24,-570,7,0,6.28);x.arc(24,-570,7,0,6.28);x.fill();x.restore()}
function gompa(t){x.fillStyle='#2a1612';x.fillRect(0,0,W,H);glowAt(540,700,620,'rgba(255,170,80,.35)');x.fillStyle='#5a1a14';for(let i=0;i<6;i++)x.fillRect(60+i*190,300,30,1100);
  x.fillStyle='#d8a020';x.fillRect(0,300,W,22);for(let i=0;i<5;i++){x.fillStyle=['#2a5aa8','#f4f4f0','#c0392b','#2a8a4a','#e8c020'][i];x.fillRect(120+i*190,330,90,200+Math.sin(t*2+i)*8)}
  x.fillStyle='#3a2418';x.fillRect(0,1320,W,800);for(let i=0;i<4;i++)diya(180+i*240,1300,.8,t,i)}
function skinCase(cx,cy,s,a=1){x.save();x.globalAlpha=a;x.translate(cx,cy);x.scale(s,s);x.fillStyle='#4a2a18';x.fillRect(-150,80,300,40);x.fillStyle='rgba(200,230,255,.18)';x.fillRect(-140,-150,280,230);x.strokeStyle='rgba(230,240,255,.6)';x.lineWidth=4;x.strokeRect(-140,-150,280,230);
  x.fillStyle='#6a3a24';x.beginPath();x.moveTo(-80,60);x.quadraticCurveTo(-90,-110,0,-130);x.quadraticCurveTo(90,-110,80,60);x.closePath();x.fill();x.strokeStyle='rgba(30,14,8,.5)';x.lineWidth=3;for(let i=0;i<20;i++){const px=-70+hash(i)*140;x.beginPath();x.moveTo(px,50);x.lineTo(px+(hash(i+3)-.5)*20,-60-hash(i+7)*50);x.stroke()}x.restore()}
function tent(cx,by,s,col){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle=col;x.beginPath();x.moveTo(-120,0);x.lineTo(0,-150);x.lineTo(120,0);x.closePath();x.fill();x.fillStyle=shd(col,-.35);x.beginPath();x.moveTo(-30,0);x.lineTo(0,-110);x.lineTo(30,0);x.closePath();x.fill();x.restore()}
function helix(cx,cy,h,t,a=1){x.save();x.globalAlpha=a;for(let i=0;i<34;i++){const y=cy-h/2+i*h/34,ph=t*2+i*.45,x1=cx+Math.sin(ph)*110,x2=cx-Math.sin(ph)*110,z=Math.cos(ph);
  x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=4;x.beginPath();x.moveTo(x1,y);x.lineTo(x2,y);x.stroke();x.fillStyle=z>0?'#7FE3FF':'#FF8A3D';x.beginPath();x.arc(x1,y,11,0,6.28);x.fill();x.fillStyle=z>0?'#FF8A3D':'#7FE3FF';x.beginPath();x.arc(x2,y,11,0,6.28);x.fill()}x.restore()}
function jar(cx,cy,lbl,p,icon){if(p<=0)return;const a=ss(p),s=.6+.4*a;x.save();x.globalAlpha=a;x.translate(cx,cy);x.scale(s,s);x.fillStyle='rgba(220,240,255,.25)';rr(-60,-80,120,150,18);x.fill();x.strokeStyle='#cfe8ff';x.lineWidth=4;rr(-60,-80,120,150,18);x.stroke();x.fillStyle='#3a4a5a';x.fillRect(-64,-96,128,22);
  x.fillStyle='#e8dcc8';x.strokeStyle='#e8dcc8';if(icon==0){x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(-30,30);x.lineTo(30,-30);x.stroke();x.beginPath();x.arc(-34,34,12,0,6.28);x.arc(34,-34,12,0,6.28);x.fill()}
  else if(icon==1){x.beginPath();x.moveTo(-22,-30);x.lineTo(22,-30);x.lineTo(14,30);x.lineTo(0,10);x.lineTo(-14,30);x.closePath();x.fill()}else if(icon==2){x.fillStyle='#6a3a24';x.beginPath();x.ellipse(0,0,40,30,.3,0,6.28);x.fill()}
  else{x.strokeStyle='#5a3a24';x.lineWidth=3;for(let i=0;i<9;i++){x.beginPath();x.moveTo(-30+i*7,40);x.quadraticCurveTo(-20+i*7,0,-30+i*8,-40);x.stroke()}}
  x.font=F(800,34);x.textAlign='center';x.fillStyle='#fff';x.fillText(lbl,0,120);x.restore()}
function snowClose(t){snowSky(t,0);const g=x.createLinearGradient(0,980,0,H);g.addColorStop(0,'#dfe8f2');g.addColorStop(1,'#f6f9fc');x.fillStyle=g;x.beginPath();x.moveTo(-300,1040);x.quadraticCurveTo(540,960,W+300,1020);x.lineTo(W+300,H+300);x.lineTo(-300,H+300);x.closePath();x.fill();
  x.fillStyle='rgba(120,150,190,.16)';for(let i=0;i<10;i++){x.beginPath();x.ellipse(hash(i+20)*W,1080+hash(i+25)*700,180,16,0,0,6.28);x.fill()}}
// ---- scenes ----
function S1(lt,t){const T=R(3);kb(lt,T,1.1,1.0,540,1000,540,1000,()=>{snowClose(t);for(let i=0;i<5;i++){const p=ss((lt-.15-i*.35)/.3);footprint(200+i*120,1320-i*60,1.7-i*.22,p,-.25+(i%2)*.5)}
  putLive(LV.a,lt,t,820,1500,600,ss((lt-R(1)+.3)/.4))});x.save();x.globalAlpha=ss((lt-.6)/.4);x.strokeStyle='#FF8A3D';x.lineWidth=6;x.beginPath();x.moveTo(90,1150);x.lineTo(90,1450);x.stroke();x.restore();
  lab('32 इंच',200,1080,58,(lt-.6)/.4,'#FF8A3D');if(lt>R(1)&&lt<R(1)+.15){x.fillStyle='rgba(255,255,255,.8)';x.fillRect(0,0,W,H)}
  tape(lt<R(1)?'32 इंच के पैर!':(lt<R(2)?'फ़ोटो डाली…':'भारतीय सेना ने!'),540,250,72,cl(lt/.25))}
function S2(lt,t){const T=R(6)-R(3);kb(lt,T,1.0,1.1,540,900,540,820,()=>{snowSky(t,1);snowField('#dfe7f0');yetiShadow(700,1250,.75+.1*ss(lt/T),.25+.5*ss((lt-(R(5)-R(3))+.6)/.6),t);snowFall(t,140,.8);putLive(LV.aq,lt,t,300,1500,620,1)});
  x.save();x.globalAlpha=ss(lt/.35);x.fillStyle='rgba(10,16,24,.82)';rr(150,380,780,150,22);x.fill();x.font=F(800,40);x.textAlign='left';x.fillStyle='#7FE3FF';x.fillText('ADGPI • भारतीय सेना',190,440);x.fillStyle='#fff';x.font=F(700,36);x.fillText('"रहस्यमयी हिममानव \'यति\'…"',190,495);x.restore();
  if(lt>R(5)-R(3))tape('यति!',540,250,90,cl((lt-(R(5)-R(3)))/.2));else tape('सेना ने लिखा…',540,250,70,cl(lt/.25))}
function S3(lt,t){const T=R(8)-R(6);kb(lt,T+.4,1.12,1.0,540,900,540,960,()=>{gompa(t);skinCase(760,950,1.1,ss(lt/.5));putLive(LV.m,lt,t,330,1500,640,1)});
  tape(lt<R(7)-R(6)?'हिमालय का एक मठ…':'यति की खाल?!',540,250,70,cl(lt/.25))}
function S4(lt,t){const T=R(10)-R(8);kb(lt,T,1.0,1.08,540,1000,600,980,()=>{snowSky(t,0);snowField();tent(220,1330,1.1,'#e8641e');tent(470,1310,.8,'#e8c020');tent(900,1330,1.0,'#2a6aa8');
  for(let i=0;i<5;i++){x.strokeStyle='#888';x.lineWidth=2;x.beginPath();x.moveTo(560+i*60,1180);x.lineTo(590+i*60,1200);x.stroke();x.fillStyle=['#2a5aa8','#f4f4f0','#c0392b','#2a8a4a','#e8c020'][i];x.fillRect(560+i*60,1180+Math.sin(t*3+i)*4,40,26)}
  putLive(LV.b,lt,t,330,1500,620,1);putLive(LV.ap,lt,t,780,1500,620,1)});
  x.save();x.globalAlpha=ss(lt/.3);x.fillStyle='#FF8A3D';rr(330,380,420,110,16);x.fill();x.font=F(900,56);x.textAlign='center';x.fillStyle='#111';x.fillText('अप्रैल 2019',540,455);x.restore();lab('मकालू बेस कैंप, नेपाल',540,560,48,(lt-(R(9)-R(8)))/.35,'#7FE3FF');tape('मकालू',540,250,76,cl(lt/.25))}
function S5(lt,t){const T=R(12)-R(10);kb(lt,T,1.0,1.1,540,800,540,700,()=>{snowSky(t,1);snowField('#d8e2ec');mist(t,1100,.4,'220,230,240');yetiShadow(800,1300,.7,.55+.2*Math.sin(t*2),t);putLive(LV.aq,lt,t,380,1500,680,1);snowFall(t,100,.7)});
  tape(lt<R(11)-R(10)?'तो क्या यति…':'सच में है?',540,250,76,cl(lt/.25))}
function S6(lt,t){const T=R(18)-R(12);x.fillStyle='#0c1420';x.fillRect(0,0,W,H);glowAt(540,700,620,'rgba(127,227,255,.22)');x.save();x.strokeStyle='rgba(127,227,255,.08)';x.lineWidth=2;for(let i=0;i<20;i++){x.beginPath();x.moveTo(0,i*100+((t*40)%100));x.lineTo(W,i*100+((t*40)%100));x.stroke()}x.restore();
  helix(780,760,620,t,ss(lt/.5));putLive(LV.s,lt,t,330,1500,660,1);
  tape(lt<R(14)-R(12)?'जवाब… डीएनए टेस्ट!':'यति है या नहीं?',540,250,70,cl(lt/.25));if(lt>R(14)-R(12)){lab('कमेंट कीजिए 👇',780,1120,50,(lt-(R(14)-R(12)))/.3,'#FF8A3D')}}
function S7(lt,t){const T=R(23)-R(18);kb(lt,T,1.05,1.0,540,960,540,1000,()=>{x.fillStyle='#e8eef4';x.fillRect(-200,-200,W+400,H+400);x.fillStyle='#c8d4e0';x.fillRect(-200,1250,W+400,900);x.fillStyle='#8aa0b8';x.fillRect(-200,1250,W+400,16);putLive(LV.s0,lt,t,850,1500,560,1)});
  countTo(9,' नमूने',400,430,90,lt/.6,'#1a2a3a');const L=['हड्डी','दाँत','खाल','बाल'];for(let i=0;i<4;i++)jar(170+i*170,760+(i%2)*40,L[i],(lt-(R(19+i)-R(18)))/.3,i);
  x.fillStyle='#5a6a7a';x.fillRect(60,880,720,24);x.fillRect(90,904,18,300);x.fillRect(730,904,18,300);tape('वैज्ञानिकों ने जाँचा',540,250,66,cl(lt/.25))}
function S8(lt,t){const T=R(27)-R(23);snowClose(t);x.fillStyle='rgba(10,20,30,.3)';x.fillRect(0,0,W,H);
  for(let i=0;i<8;i++){const p=ss((lt-(R(24)-R(23))-i*.08)/.3);if(p>0){x.save();x.globalAlpha=p;bear(110+(i%4)*250+Math.floor(i/4)*60,1120+Math.floor(i/4)*200,.4+Math.floor(i/4)*.06,t+i,0,'#2a2018');x.restore()}}
  if(lt>R(26)-R(23)-.2){const p=ss((lt-(R(26)-R(23))+.2)/.3);x.save();x.globalAlpha=p;x.translate(470,1650);x.scale(1.4,1.4);x.fillStyle='#c8a070';blob(x,0,-40,90,50,'#c8a070');blob(x,90,-60,40,34,'#c8a070');x.fillStyle='#8a6040';x.beginPath();x.ellipse(70,-100,14,22,-.4,0,6.28);x.fill();x.fillStyle='#111';x.beginPath();x.arc(126,-56,7,0,6.28);x.fill();x.restore();lab('1 कुत्ता',760,1600,60,p,'#FF8A3D')}
  lab('8 भालू',540,470,70,(lt-(R(24)-R(23)))/.3,'#7FE3FF');tape(lt<R(24)-R(23)?'नतीजा…':(lt<R(25)-R(23)?'8 भालू!':'…और 1 कुत्ता!'),540,250,74,cl(lt/.25))}
function S9(lt,t){const T=R(29)-R(27);kb(lt,T,1.0,1.08,540,1000,600,960,()=>{snowSky(t,0);snowField();pineForest(1260,'#2a4a3a',9,3,1);bear(700,1480,1.15,t,1);putLive(LV.mn,lt,t,250,1500,560,1)});
  skinCase(250,520,.55,1);x.save();x.strokeStyle='#FF8A3D';x.lineWidth=6;x.setLineDash([12,10]);x.beginPath();x.moveTo(330,560);x.quadraticCurveTo(520,520,640,760);x.stroke();x.setLineDash([]);x.restore();
  tape(lt<R(28)-R(27)?'मठ वाली खाल…':'काला भालू!',540,250,72,cl(lt/.25))}
function S10(lt,t){const T=R(33)-R(29),u=ss((lt-(R(31)-R(29)))/1.6);kb(lt,T,1.08,1.0,540,1100,540,1000,()=>{snowClose(t);glowAt(820,420,400,'rgba(255,240,190,'+(.3+.4*u)+')');
  footprint(680,1250,1.2+1.3*u,1,0);footprint(680,1250,1.2,1-u*.6,0);putLive(LV.ap,lt,t,230,1500,600,1)});
  if(u>.05){x.save();x.globalAlpha=.6*u;for(let i=0;i<8;i++){const a=i/8*6.28;x.strokeStyle='#FFD24A';x.lineWidth=4;x.beginPath();x.moveTo(820+Math.cos(a)*90,420+Math.sin(a)*90);x.lineTo(820+Math.cos(a)*150,420+Math.sin(a)*150);x.stroke()}x.restore()}
  tape(lt<R(30)-R(29)?'और बड़े पैर?':(lt<R(31)-R(29)?'जानकार कहते हैं…':'धूप में बर्फ़ पिघली…'),540,250,66,cl(lt/.25));if(u>.6)lab('निशान फैल गया!',680,880,54,(u-.6)/.3,'#FF8A3D')}
function OUT(lt,t){outroHuman(lt,t,l=>{snowSky(t,0);snowField();bear(820,1430,.6,t,0);putLive(LV.b,9,t,240,1500,560,1);putLive(LV.a,9,t,520,1500,580,1)},{cmt:'हिम भालू',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(33)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'whip',d:.4},{at:R(6),f:S3,tr:'leak',d:.5},{at:R(8),f:S4,tr:'push',d:.5},{at:R(10),f:S5,tr:'dip',d:.5},{at:R(12),f:S6,tr:'iris2',d:.6},{at:R(18),f:S7,tr:'whip',d:.4},{at:R(23),f:S8,tr:'match',d:.5},{at:R(27),f:S9,tr:'push',d:.5},{at:R(29),f:S10,tr:'fade',d:.5},{at:R(33),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'wind',.5);ev(.15,'stone',.5);ev(.5,'stone',.45);ev(.85,'stone',.45);ev(R(1),'click',.6);ev(R(2),'hit',.7);ev(R(3)-.3,'whoosh',.4);ev(R(3),'wind',.5);ev(R(5),'boom',.7);ev(R(6)-.3,'whoosh',.4);ev(R(6),'bell',.4);ev(R(7),'hit',.6);
  ev(R(8)-.3,'whoosh',.4);ev(R(8),'wind',.35);ev(R(10),'drone',.5);ev(R(11),'riser',.55);ev(R(12),'hit',.6);ev(R(13),'zap',.4);ev(R(18)-.3,'whoosh',.4);for(let i=0;i<4;i++)ev(R(19+i),'pop',.4);ev(R(24),'hit',.65);ev(R(26),'boom',.5);ev(R(27)-.3,'whoosh',.4);ev(R(28),'hit',.55);ev(R(29)-.3,'whoosh',.35);ev(R(31),'sparkle',.45);outroHumanEv(R(33),{c:.5})}
