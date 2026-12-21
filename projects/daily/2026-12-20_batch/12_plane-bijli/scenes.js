var BIGF=1,CAPY=1420;
// 12 Lightning hits a plane, passengers stay safe — Faraday cage. trend26 "science doc".
// PALETTE: storm indigo + electric cyan + aluminium silver + warm cabin amber. Signature: the current racing along the skin from nose to tail; the x-ray cage ring.
TONE={warm:'rgba(255,190,120,.08)',shadow:'rgba(16,20,44,.26)',k:1};CAPC=['#FFD23C','#8FE8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[15],OUTRO=P[34];
KEYW=['विमान','एक','बार','बिजली','गिरती','नाक','पूँछ','सुरक्षित','एल्युमिनियम','चमकती','हज़ार','घंटे','ताक़तवर','क्यों','बाहरी','चमड़ी','धातु','पिंजरे','फ़ैराडे','केज','करंट','अंदर','कंपोज़िट','जाली','उन्नीस','तिरसठ','ईंधन','सख़्त','डरने'];
const PM=person({skin:'#b07a52',top:'kurta',topCol:'#3a5a8a',bottom:'pants',botCol:'#2a2a34',hair:RH.short('#14100c'),mous:'#14100c',shoe:'#1a1410'});
const PW=person({female:1,skin:'#d4a07a',top:'blouse',topCol:'#e07a2a',bottom:'saree',botCol:'#2a8a8a',border:'#f0c030',pallu:'#2a8a8a',hair:RH.bun('#120e0c'),necklace:'#e8c040',bangle:'#e8c040'});
const PIL=person({skin:'#9a6844',top:'kurta',topCol:'#f2f2f4',bottom:'pants',botCol:'#1c2a4a',crown:railCap('#1c2a4a'),hair:RH.short('#100c0a'),mous:'#100c0a',shoe:'#111'});
const PIL2=person({skin:'#c08a60',top:'kurta',topCol:'#f2f2f4',bottom:'pants',botCol:'#1c2a4a',crown:railCap('#1c2a4a'),hair:RH.short('#1a120c'),shoe:'#111'});
const LV={};
function setup(){LV.m=LIVE(PM,(lt,t)=>idle({rsh:.1,rel:.2,lsh:.1,lel:.2},t,1,.5));LV.mq=LIVE(PM,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,2,.6));LV.mp=LIVE(PM,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,3,.5));
  LV.w=LIVE(PW,(lt,t)=>idle({rsh:.1,rel:.15,lsh:.1,lel:.15,head:.08},t,4,.5));LV.ws=LIVE(PW,(lt,t)=>idle({rsh:.35,rel:-1.5,lsh:.1,lel:.15,head:-.05},t,5,.5));LV.wn=LIVE(PW,(lt,t)=>idle(POSE.namaste,t,6,.5));
  LV.p=LIVE(PIL,(lt,t)=>idle({rsh:.3,rel:-1.0,lsh:.3,lel:-1.0},t,7,.4));LV.p2=LIVE(PIL2,(lt,t)=>idle({rsh:.3,rel:-1.0,lsh:.3,lel:-1.0,head:.06},t,8,.4));LV.ps=LIVE(PIL,(lt,t)=>idle({rsh:.1,rel:.15,lsh:.1,lel:.15},t,9,.4))}
// ---- world ----
function storm(t,fl=0){skyV(['#070a1a','#141a36','#262c52','#3a3a5a']);cloudBank(t,1300,'rgba(40,44,70,.9)',6,14);cloudBank(t,500,'rgba(30,34,58,.9)',5,10);cloudBank(t,1500,'rgba(54,58,86,.95)',7,18);rainFall(t,120,'rgba(170,190,230,.3)');if(fl>0){x.fillStyle='rgba(200,220,255,'+(.4*fl)+')';x.fillRect(0,0,W,H)}}
function daySky(t){skyV(['#2a6ab0','#5a9ad8','#a8cce8','#e8eef2']);cloudBank(t,1250,'rgba(255,255,255,.85)',6,10);cloudBank(t,1500,'rgba(255,255,255,.95)',7,14)}
// generic airliner, side view, nose to the right. local units: length ~900
function plane(cx,cy,s,t,o={}){x.save();x.translate(cx,cy);x.scale(s,s);x.rotate(o.rot||0);const sk=o.skin||'#e8ecf0';
  // far wing
  x.fillStyle=shd(sk,-.35);x.beginPath();x.moveTo(60,-20);x.lineTo(-90,-150);x.lineTo(-140,-150);x.lineTo(-40,-20);x.fill();
  // tail fin + stabiliser
  x.fillStyle=shd(sk,-.1);x.beginPath();x.moveTo(-330,-40);x.lineTo(-450,-210);x.lineTo(-500,-210);x.lineTo(-470,-30);x.fill();x.fillStyle=o.fin||'#2a5aa8';x.beginPath();x.moveTo(-370,-90);x.lineTo(-450,-210);x.lineTo(-500,-210);x.lineTo(-480,-90);x.fill();
  // fuselage
  const g=x.createLinearGradient(0,-50,0,50);g.addColorStop(0,'#ffffff');g.addColorStop(.35,sk);g.addColorStop(1,shd(sk,-.35));x.fillStyle=g;x.beginPath();x.moveTo(-480,-34);x.lineTo(330,-48);x.bezierCurveTo(420,-46,460,-10,460,8);x.bezierCurveTo(450,36,400,46,330,46);x.lineTo(-300,46);x.quadraticCurveTo(-420,40,-490,-14);x.closePath();x.fill();
  if(o.mesh){x.save();x.clip();x.strokeStyle='rgba(220,140,60,'+(.8*o.mesh)+')';x.lineWidth=3;for(let i=-30;i<40;i++){x.beginPath();x.moveTo(i*28,-60);x.lineTo(i*28+120,60);x.moveTo(i*28,60);x.lineTo(i*28+120,-60);x.stroke()}x.restore()}
  x.fillStyle='#ffffff';x.globalAlpha=.6;x.fillRect(-420,-34,760,6);x.globalAlpha=1;
  if(o.shine!=null){const sx=-520+o.shine*1100;const gg=x.createLinearGradient(sx-80,0,sx+80,0);gg.addColorStop(0,'rgba(255,255,255,0)');gg.addColorStop(.5,'rgba(255,255,255,.85)');gg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gg;x.beginPath();x.moveTo(-480,-34);x.lineTo(330,-48);x.bezierCurveTo(420,-46,460,-10,460,8);x.bezierCurveTo(450,36,400,46,330,46);x.lineTo(-300,46);x.quadraticCurveTo(-420,40,-490,-14);x.closePath();x.fill()}
  x.fillStyle=o.win||'#2a3448';for(let i=0;i<22;i++){x.beginPath();x.ellipse(-300+i*28,-12,7,10,0,0,6.28);x.fill()}x.fillStyle='#1a2030';x.beginPath();x.moveTo(380,-30);x.lineTo(430,-26);x.lineTo(440,-12);x.lineTo(388,-14);x.fill();
  x.fillStyle=o.fin||'#2a5aa8';x.fillRect(-300,18,640,6);
  // near wing + engine
  x.fillStyle=shd(sk,-.15);x.beginPath();x.moveTo(90,20);x.lineTo(-120,170);x.lineTo(-190,170);x.lineTo(-30,20);x.fill();x.fillStyle='#c8ccd2';rr(-20,50,150,52,24);x.fill();x.fillStyle='#3a3e46';x.beginPath();x.ellipse(130,76,10,26,0,0,6.28);x.fill();
  if(o.tank){x.save();x.globalAlpha=o.tank;x.fillStyle='#ff9a3a';x.beginPath();x.moveTo(60,32);x.lineTo(-80,138);x.lineTo(-130,138);x.lineTo(-10,32);x.fill();x.restore()}
  if(o.gear){x.fillStyle='#3a3e46';x.fillRect(296,40,10,70);x.fillRect(-36,40,12,80);x.fillStyle='#111';x.beginPath();x.arc(301,114,16,0,6.28);x.arc(-30,124,22,0,6.28);x.arc(-2,124,22,0,6.28);x.fill()}
  if(o.wicks){for(let i=0;i<4;i++){const wx=-130-i*22+i*0,wy=150-i*0;x.strokeStyle='#333';x.lineWidth=3;x.beginPath();x.moveTo(-60-i*40,60+i*30);x.lineTo(-80-i*40,70+i*30);x.stroke();if(Math.sin(t*20+i*2)>.3){x.fillStyle='#bff4ff';x.beginPath();x.arc(-82-i*40,71+i*30,6,0,6.28);x.fill()}}}
  if(o.lights){x.fillStyle=Math.sin(t*6)>0?'#ff3030':'#401010';x.beginPath();x.arc(-150,-150,6,0,6.28);x.fill();x.fillStyle='#fff';x.globalAlpha=Math.sin(t*9)>.7?1:.2;x.beginPath();x.arc(-498,-200,6,0,6.28);x.fill();x.globalAlpha=1}
  x.restore()}
// skin path (local plane coords) nose -> belly/top -> tail tip
const SKIN=[[460,8],[420,-38],[330,-48],[100,-45],[-150,-42],[-330,-40],[-420,-110],[-475,-205]];
function current(cx,cy,s,k,t){if(k<=0)return;x.save();x.translate(cx,cy);x.scale(s,s);x.lineCap='round';x.lineJoin='round';const n=SKIN.length-1,kk=Math.min(1,k)*n;
  for(const [lw,col] of [[22,'rgba(120,220,255,.35)'],[9,'rgba(190,245,255,.9)'],[3,'#ffffff']]){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(SKIN[0][0],SKIN[0][1]);for(let i=1;i<=Math.ceil(kk);i++){const f=Math.min(1,kk-(i-1));x.lineTo(lerp(SKIN[i-1][0],SKIN[i][0],f)+(hash(i+Math.floor(t*20))-.5)*4,lerp(SKIN[i-1][1],SKIN[i][1],f))}x.stroke()}
  const i=Math.min(n-1,Math.floor(kk)),f=kk-i;const hx=lerp(SKIN[i][0],SKIN[i+1][0],Math.min(1,f)),hy=lerp(SKIN[i][1],SKIN[i+1][1],Math.min(1,f));x.restore();const [px,py]=[cx+hx*s,cy+hy*s];glowAt(px,py,90,'rgba(190,240,255,.8)');return [px,py]}
function cabin(t,fl=0,o={}){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#e8dcc4');g.addColorStop(1,'#b8a88c');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);x.fillStyle='#d4c6aa';x.beginPath();x.moveTo(-300,0);x.quadraticCurveTo(540,-120,1380,0);x.lineTo(1380,260);x.quadraticCurveTo(540,160,-300,260);x.fill();
  x.fillStyle='rgba(255,236,200,.6)';for(let i=0;i<5;i++){x.beginPath();x.arc(140+i*200,200,10,0,6.28);x.fill()}
  for(const wx of (o.wins||[120,960])){x.fillStyle='#c8bca0';rr(wx-90,330,180,250,80);x.fill();x.save();rr(wx-70,350,140,210,64);x.clip();x.fillStyle=fl>0?'#c8d8ff':'#141a36';x.fillRect(wx-80,340,160,230);if(fl>0)boltPath(wx-20,340,wx+30,570,wx,4,fl);x.fillStyle='rgba(60,64,90,.8)';x.beginPath();x.ellipse(wx,560,90,40,0,0,6.28);x.fill();x.restore()}
  if(fl>0){x.fillStyle='rgba(200,220,255,'+(.25*fl)+')';x.fillRect(0,0,W,H)}}
function seatFor(cx,h){const [c2,f2,h2]=bigT(cx,1500,h);seatBack(c2,f2-.85*h2-80)}
function seatBack(cx,top){x.fillStyle='#2a3a6a';rr(cx-190,top,380,1400,70);x.fill();x.fillStyle='#e8e4dc';rr(cx-150,top+16,300,120,40);x.fill();x.fillStyle='rgba(255,255,255,.1)';x.fillRect(cx-170,top+160,20,900)}
function frontRow(y){x.fillStyle='#22305a';for(const sx of [80,540,1000]){rr(sx-230,y,460,900,60);x.fill();x.fillStyle='#2e3e6c';rr(sx-210,y+14,420,40,20);x.fill();x.fillStyle='#22305a'}}
function cockpit(t,fl=0){x.fillStyle='#14161c';x.fillRect(-300,-300,W+600,H+600);x.save();x.beginPath();x.moveTo(-40,560);x.lineTo(120,150);x.lineTo(960,150);x.lineTo(1120,560);x.closePath();x.clip();storm(t,fl);if(fl>0)boltPath(500,150,580,560,11,6,fl);x.restore();
  x.strokeStyle='#2a2e38';x.lineWidth=26;x.beginPath();x.moveTo(540,150);x.lineTo(540,560);x.moveTo(-40,560);x.lineTo(120,150);x.lineTo(960,150);x.lineTo(1120,560);x.stroke();
  }
function console2(){x.fillStyle='#22262e';x.fillRect(-300,1240,W+600,800);x.fillStyle='#2e333d';x.fillRect(-300,1240,W+600,30);for(let i=0;i<10;i++){x.fillStyle=i%3?'#2a8a5a':'#e8a030';x.fillRect(80+i*95,1300,60,40)}x.fillStyle='#111';for(const cx2 of [250,830]){x.fillRect(cx2-12,1180,24,90);rr(cx2-60,1160,120,30,12);x.fill()}}
function xrayBg(){x.fillStyle='#061226';x.fillRect(-300,-300,W+600,H+600);x.strokeStyle='rgba(143,232,255,.08)';x.lineWidth=2;for(let i=0;i<34;i++){x.beginPath();x.moveTo(i*60-300,-300);x.lineTo(i*60-300,H+300);x.moveTo(-300,i*60-300);x.lineTo(W+300,i*60-300);x.stroke()}}
function tiny(px,py,s,col){x.fillStyle=col;x.beginPath();x.arc(px,py-48*s,14*s,0,6.28);x.fill();rr(px-16*s,py-32*s,32*s,40*s,10*s);x.fill()}
function cageRing(cx,cy,r,t,k,cur){x.save();x.strokeStyle='#8a96a8';x.lineWidth=26;x.beginPath();x.arc(cx,cy,r,0,6.28);x.stroke();x.strokeStyle='#c8d0dc';x.lineWidth=6;for(let i=0;i<24*k;i++){const a=i/24*6.28;x.beginPath();x.moveTo(cx+Math.cos(a)*(r-40),cy+Math.sin(a)*(r-40));x.lineTo(cx+Math.cos(a)*(r+16),cy+Math.sin(a)*(r+16));x.stroke()}
  x.fillStyle='rgba(80,150,220,.18)';x.beginPath();x.arc(cx,cy,r-30,0,6.28);x.fill();x.fillStyle='#2a3a5a';x.fillRect(cx-r+40,cy+r*.35,2*r-80,14);for(let i=0;i<4;i++)tiny(cx-r*.55+i*r*.37,cy+r*.35,1.2,['#e07a2a','#3a5a8a','#2a8a8a','#c8503a'][i]);
  if(cur){for(let i=0;i<8;i++){const a=t*3+i/8*6.28;x.fillStyle='#bff4ff';glowAt(cx+Math.cos(a)*r,cy+Math.sin(a)*r,40,'rgba(150,230,255,.7)');x.beginPath();x.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,10,0,6.28);x.fill()}}x.restore()}
function calCard(cx,cy,yr,p){if(p<=0)return;const k=back(cl(p));x.save();x.translate(cx,cy);x.scale(k,k);x.rotate(-.04);x.fillStyle='#f6efe0';x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=20;rr(-150,-130,300,260,18);x.fill();x.shadowBlur=0;x.fillStyle='#c8302a';rr(-150,-130,300,70,18);x.fill();x.fillRect(-150,-80,300,20);
  x.fillStyle='#fff';x.font=F(800,40);x.textAlign='center';x.textBaseline='middle';x.fillText('हादसा',0,-96);x.fillStyle='#222';x.font=F(800,96);x.fillText(yr,0,40);x.restore()}
function pass(cx,cy,p,t){if(p<=0)return;const k=back(cl(p));x.save();x.translate(cx,cy);x.scale(k,k);x.rotate(.05);x.fillStyle='#fdfbf4';x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=18;rr(-230,-110,460,220,20);x.fill();x.shadowBlur=0;x.fillStyle='#2a5aa8';rr(-230,-110,460,60,20);x.fill();x.fillRect(-230,-70,460,20);
  x.fillStyle='#fff';x.font=F(800,34);x.textAlign='left';x.textBaseline='middle';x.fillText('BOARDING PASS',-200,-80);x.fillStyle='#222';x.font=F(800,40);x.fillText('डरने की बात नहीं',-200,0);x.fillStyle='#2aa85a';x.font=F(800,60);x.fillText('✓',150,50);x.fillStyle='#FFD23C';x.font=F(800,60);x.fillText('⚡',-200,60);x.restore()}
function apron(t){skyV(['#2a3a5a','#5a6a8a','#c89a7a','#f0c090']);cloudBank(t,500,'rgba(90,100,130,.6)',5,8);x.fillStyle='#3a3e46';x.fillRect(-300,1100,W+600,900);x.strokeStyle='#e8d040';x.lineWidth=8;x.setLineDash([60,40]);x.beginPath();x.moveTo(-300,1300);x.lineTo(1380,1260);x.stroke();x.setLineDash([]);
  x.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<8;i++)x.fillRect(hash(i)*1080,1150+hash(i+2)*600,140,6)}
// ---- scenes ----
function S1(lt,t){const hit=R(2),fl=lt>hit?Math.max(0,1-(lt-hit)/.35):0;storm(t,fl);const px=lerp(490,600,lt/R(3));plane(px,1000,.95,t,{lights:1,win:'#ffd88a'});
  if(lt>hit-.05&&lt<hit+.5)boltPath(780,-20,px+430,1005,3,10,Math.max(0,1-(lt-hit)/.5));if(lt>hit)current(px,1000,.95,(lt-hit)/1.2,t);
  if(lt>R(1))chip('हर विमान • साल में ~1 बार',540,470,50,(lt-R(1))/.3,'#FFD23C');tape(lt<hit?'हर यात्री विमान पर…':'बिजली गिरती है!',540,250,70,cl(lt/.25))}
function S2(lt,t){const b4=R(4)-R(3);storm(t,lt<.3?1-lt/.3:0);kb(lt,R(5)-R(3),1.35,1.15,620,960,480,980,()=>{plane(540,1000,1.0,t,{lights:1,win:'#ffd88a'});const hp=current(540,1000,1.0,lt<b4?lt/b4*.45:.45+(lt-b4)/1.0*.55,t);
    if(lt<.5)boltPath(1180,200,1000,1008,5,9,1-lt/.5);if(lt>b4+.9)boltPath(540-475,1000-205,-120,560,8,8,Math.max(0,1-(lt-b4-.9)/.6))});
  lab('नाक से अंदर',760,600,56,(lt-.2)/.35,CAPC[1]);if(lt>b4)lab('पूँछ से बाहर',380,470,56,(lt-b4)/.35,CAPC[0]);tape(lt<b4?'नाक से घुसती है…':'पूँछ से निकल जाती है!',540,250,64,cl(lt/.25))}
function S3(lt,t){const b6=R(6)-R(5),fl=Math.max(0,1-((lt-.2)%2.4)/.3)*(lt>.2?1:0);cam(1.0+.05*ss(lt/3),540,960,()=>{cabin(t,fl,{wins:[90,990]});seatFor(290,660);seatFor(800,660);putLive(LV.ws,lt,t,290,1500,660,1);putLive(LV.m,lt,t,800,1500,660,1);frontRow(1260)});
  if(lt>b6)stamp('सुरक्षित!',540,470,96,(lt-b6)/1.0,'#2ac46a');tape(lt<b6?'फिर भी अंदर यात्री…':'बिल्कुल सुरक्षित!',540,250,68,cl(lt/.25))}
function S4(lt,t){const b9=R(9)-R(7),b10=R(10)-R(7);kb(lt,R(11)-R(7),1.0,1.1,540,980,560,980,()=>{daySky(t);plane(560,1000,1.05,t,{shine:lt>b9?cl((lt-b9)/1.4):null})});
  if(lt>b9)lab('एल्युमिनियम की परत',540,640,58,(lt-b9)/.4,CAPC[1]);if(lt>b10)chip('चमकती धातु',540,770,50,(lt-b10)/.3,'#e8ecf0');tape(lt<b9?'ये है आपका यात्री विमान':'ऊपर से धातु की चमड़ी',540,250,64,cl(lt/.25))}
function S5(lt,t){const b12=R(12)-R(11);xrayBg();countTo(1000,' घंटे',540,640,130,lt/1.8,CAPC[0]);lab('उड़ान',540,780,56,(lt-.3)/.4,'#F6E7C8');
  x.save();x.strokeStyle='rgba(143,232,255,.5)';x.lineWidth=6;x.setLineDash([24,18]);x.beginPath();x.moveTo(100,1050);x.lineTo(100+880*cl(lt/1.8),1050);x.stroke();x.setLineDash([]);x.restore();plane(100+880*cl(lt/1.8),1050,.22,t,{});
  if(lt>b12){chip('= ⚡ 1 बार',540,1180,70,(lt-b12)/.3,'#FFD23C')}tape('यानी…',540,250,72,cl(lt/.25))}
function S6(lt,t){const fl=lt>.8&&lt<1.1?1-(lt-.8)/.3:0;cam(1.0+.06*ss(lt/3),540,900,()=>{cabin(t,fl,{wins:[960]});seatFor(470,700);putLive(LV.mq,lt,t,470,1500,700,1);frontRow(1300)});qmarks(lt,[[880,760,.15],[160,700,-.12]]);
  tape(lt<R(14)-R(13)?'इतनी ताक़तवर बिजली…':'यात्रियों तक क्यों नहीं?',540,250,62,cl(lt/.25))}
function S7(lt,t){const b16=R(16)-R(15),fl=lt>.5&&lt<.8?1-(lt-.5)/.3:0;cam(1.0+.04*ss(lt/3),540,960,()=>{cockpit(t,fl);putLive(LV.p,lt,t,250,1500,580,1);putLive(LV.p2,lt,t,830,1500,560,1);console2()});
  if(lt>b16)chip('बाहरी चमड़ी',540,640,60,(lt-b16)/.3,'#8FE8FF');tape(lt<b16?'क्योंकि जवाब…':'विमान की बाहरी चमड़ी में',540,250,62,cl(lt/.25))}
function S8(lt,t){const b18=R(18)-R(17);cam(1.0,540,960,()=>{cabin(t,0,{wins:[540]});seatFor(250,640);seatFor(830,640);putLive(LV.w,lt,t,250,1500,640,1);putLive(LV.m,lt,t,830,1500,640,1);frontRow(1300)});
  if(lt<b18)chip('आपका जवाब?',540,470,58,(lt-.3)/.3,'#FFD23C');else chip('उड़ान के राज़',540,470,56,(lt-b18)/.3,'#8FE8FF');tape(lt<b18?'जवाब कमेंट करें':'सब्सक्राइब करें',540,250,70,cl(lt/.25))}
function S9(lt,t){const b21=R(21)-R(20),b22=R(22)-R(20);xrayBg();cageRing(540,980,330,t,cl(lt/1.2),lt>b22);if(lt>b21)lab('पिंजरे जैसा',540,560,60,(lt-b21)/.35,CAPC[1]);
  if(lt>b22)factCard('⚡','फ़ैराडे केज',540,450,(lt-b22)/.4,52);tape(lt<b21?'धातु का ढाँचा…':'एक पिंजरा!',540,250,70,cl(lt/.25))}
function S10(lt,t){const b24=R(24)-R(23),b25=R(25)-R(23);xrayBg();x.save();x.globalAlpha=.9;plane(560,1000,1.05,t,{skin:'#7a8a9e',win:'#ffd88a'});x.restore();
  x.save();x.fillStyle='rgba(90,200,255,.45)';rr(560-300*1.05,1000-24*1.05,620*1.05,40*1.05,20);x.fill();x.restore();current(560,1000,1.05,cl(lt/(b24+.8)),t);
  if(lt>b25){chip('अंदर: 0',560,1160,60,(lt-b25)/.3,'#2ac46a','#fff')}lab('करंट सिर्फ़ बाहर',540,640,58,(lt-.2)/.35,CAPC[1]);tape(lt<b24?'करंट बाहर की परत पर':(lt<b25?'दूसरे सिरे से बाहर':'अंदर नहीं आता!'),540,250,64,cl(lt/.25))}
function S11(lt,t){const b27=R(27)-R(26);kb(lt,R(28)-R(26),1.0,1.12,540,980,570,990,()=>{daySky(t);plane(560,1000,1.05,t,{skin:'#4a4e58',fin:'#2a8a6a',mesh:lt>b27?cl((lt-b27)/1.0):0})});
  lab('कंपोज़िट विमान',540,640,58,(lt-.2)/.35,CAPC[1]);if(lt>b27)factCard('2','धातु की जाली बिछाई',540,450,(lt-b27)/.4,46);tape('नए कंपोज़िट विमान',540,250,68,cl(lt/.25))}
function S12(lt,t){const b29=R(29)-R(28),b30=R(30)-R(28);if(lt<b29){xrayBg();calCard(540,820,'1963',(lt-.1)/.5);tape('1963 का एक हादसा',540,250,70,cl(lt/.25));return}
  const l=lt-b29;kb(l,R(31)-R(29),1.0,1.08,540,1000,520,1020,()=>{storm(t,0);plane(560,1000,.92,t,{wicks:1,lights:1,tank:.6+.3*Math.sin(t*5)})});
  lab('ईंधन टंकी',540,600,58,(l-.1)/.35,CAPC[0]);if(lt>b30)factCard('🛡','बिजली से सुरक्षा • नियम सख़्त',540,450,(lt-b30)/.4,42);tape('ईंधन टंकियों की सुरक्षा',540,250,64,cl(l/.25))}
function S13(lt,t){const b32=R(32)-R(31),b33=R(33)-R(31);cam(1.0+.05*ss(lt/4),540,960,()=>{cabin(t,lt<.3?1-lt/.3:0,{wins:[960]});seatFor(330,680);putLive(LV.w,lt,t,330,1500,680,1);frontRow(1300)});
  if(lt>b32)pass(700,620,(lt-b32)/.4,t);tape(lt<b32?'अगली उड़ान पर भी…':(lt<b33?'डरने की बात नहीं':'पता था?'),540,250,68,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{apron(t);plane(560,1010,1.0,t,{lights:1,gear:1});putLive(LV.ps,9,t,200,1500,420,1);putLive(LV.wn,9,t,540,1500,400,1);putLive(LV.m,9,t,880,1500,420,1)},{cmt:'सुरक्षित',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(34)})}
function cam(s,cx,cy,draw){x.save();x.translate(540,960);x.scale(s,s);x.translate(-cx,-cy);draw();x.restore()}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'push',d:.5},{at:R(5),f:S3,tr:'whip',d:.4},{at:R(7),f:S4,tr:'leak',d:.5},{at:R(11),f:S5,tr:'match',d:.5},{at:R(13),f:S6,tr:'dip',d:.5},{at:R(15),f:S7,tr:'iris2',d:.6},{at:R(17),f:S8,tr:'whip',d:.4},
  {at:R(20),f:S9,tr:'fade',d:.6},{at:R(23),f:S10,tr:'match',d:.5},{at:R(26),f:S11,tr:'leak',d:.5},{at:R(28),f:S12,tr:'push',d:.5},{at:R(31),f:S13,tr:'whip',d:.4},{at:R(34),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'thunder',.45);ev(.05,'wind',.4);ev(R(1),'riser',.4);ev(R(2),'zap',.6);ev(R(2),'boom',.65);ev(R(3)-.3,'whoosh',.4);ev(R(3),'zap',.5);ev(R(4),'hit',.55);ev(R(4)+.9,'zap',.45);ev(R(5)-.25,'whoosh',.4);ev(R(5)+.2,'thunder',.4);ev(R(6),'hit',.55);ev(R(6)+.1,'stamp',.5);
  ev(R(7)-.3,'whoosh',.35);ev(R(8),'drone',.4);ev(R(9),'swell',.4);ev(R(10),'hit',.45);ev(R(11)-.3,'whoosh',.35);ev(R(11)+1.8,'hit',.5);ev(R(12),'zap',.45);ev(R(13)-.3,'whoosh',.35);ev(R(13)+.8,'thunder',.45);ev(R(14),'riser',.45);ev(R(15),'hit',.55);ev(R(15)+.5,'zap',.4);ev(R(16),'pop',.4);
  ev(R(17)-.25,'whoosh',.4);ev(R(18),'pop',.4);ev(R(20)-.3,'whoosh',.35);ev(R(20),'drone',.45);ev(R(21),'hit',.5);ev(R(22),'zap',.5);ev(R(22),'boom',.55);ev(R(23)-.3,'whoosh',.35);ev(R(23),'zap',.5);ev(R(24),'hit',.5);ev(R(25),'hit',.6);ev(R(26)-.3,'whoosh',.35);ev(R(27),'swell',.45);
  ev(R(28)-.3,'whoosh',.35);ev(R(28)+.1,'hit',.5);ev(R(29),'wind',.4);ev(R(30),'boom',.5);ev(R(31)-.25,'whoosh',.4);ev(R(31),'thunder',.35);ev(R(32),'pop',.4);ev(R(33),'hit',.45);outroHumanEv(R(34),{c:.5})}
