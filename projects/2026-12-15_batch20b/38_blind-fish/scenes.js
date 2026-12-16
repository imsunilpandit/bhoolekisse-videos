var BIGF=1,CAPY=1420;
// 38 Blind fish in an Assam village well (Garo name "gichak nakana") — trend26. PALETTE: abyss teal-black + bioluminescent cyan + Garo red/yellow. Signature: the ghost-pink fish swims through every scene; light dies as we go down.
TONE={warm:'rgba(255,170,150,.06)',shadow:'rgba(0,40,50,.28)',k:1};CAPC=['#5CF2E0','#FF7A9A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[17],OUTRO=P[26];
KEYW=['आँखें,','रंग','खोपड़ी','कुएँ','करोड़ों','गिचक','नकाना','अंधी','अँधेरे','दो','सेंटीमीटर','रोशनी','मूँछों','स्वाद','एक'];
const GARO=person({female:1,skin:'#a87a52',top:'blouse',topCol:'#2a3a7a',bottom:'saree',botCol:'#a01a2a',border:'#f0c020',pallu:'#a01a2a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),necklace:'#e04030'});
const DOC=person({skin:'#b08458',top:'kurta',topCol:'#e8eef0',bottom:'pants',botCol:'#33384a',hair:RH.short('#120e0c'),shoe:'#2a2018'});
const BOY=person({skin:'#a87a52',top:'kurta',topCol:'#e0a020',bottom:'pants',botCol:'#2a3a4a',hair:RH.short('#0e0a08'),u:105,shoe:'#2a2018'});
const LV={};const PT={rsh:.6,rel:1.05,lsh:.12,lel:.1};
function setup(){LV.g=LIVE(GARO,(lt,t)=>idle({rsh:1.7+.35*Math.sin(t*2.4),rel:-.6,lsh:1.6+.35*Math.sin(t*2.4+3),lel:-.6,head:.15},t,1,.6));// pulling rope
  LV.gs=LIVE(GARO,(lt,t)=>idle(smoothPose({},PT,ss((lt-.3)/.5)),t,2,.6));LV.d=LIVE(DOC,(lt,t)=>idle(smoothPose({},{rsh:.9,rel:-1.7,lsh:.15,head:.12},ss((lt-.2)/.5)),t,3,.6));
  LV.dp=LIVE(DOC,(lt,t)=>idle(smoothPose({},PT,ss((lt-.3)/.5)),t,4,.6));LV.dq=LIVE(DOC,(lt,t)=>idle({head:-.1,lsh:.3,lel:-1.6,rsh:.2},t,5,.6));
  LV.k=LIVE(BOY,(lt,t)=>idle(smoothPose({},{rsh:.6,rel:-1.8,lsh:.6,lel:-1.8,head:.2},ss((lt-.3)/.5)),t,6,.6))}
// ---- world ----
function fish(cx,cy,s,t,o={}){x.save();x.translate(cx,cy);x.scale(s*(o.flip?-1:1),s);const w=Math.sin(t*6)*.12;x.rotate(Math.sin(t*1.3)*.05);
  const body=x.createLinearGradient(0,-40,0,40);body.addColorStop(0,'rgba(255,200,205,.95)');body.addColorStop(.5,'rgba(250,170,180,.92)');body.addColorStop(1,'rgba(235,140,160,.9)');
  // tail
  x.fillStyle='rgba(255,190,200,.7)';x.beginPath();x.moveTo(-220,0);x.quadraticCurveTo(-300,-60+w*200,-330,-70+w*260);x.quadraticCurveTo(-300,0,-330,70+w*260);x.quadraticCurveTo(-300,60+w*200,-220,0);x.fill();
  x.fillStyle=body;x.beginPath();x.moveTo(170,0);x.bezierCurveTo(160,-50,40,-62,-60,-48);x.bezierCurveTo(-160,-34,-210,-14,-230,0);x.bezierCurveTo(-210,14,-160,34,-60,46);x.bezierCurveTo(40,58,160,46,170,0);x.fill();
  // translucent insides
  x.fillStyle='rgba(200,60,90,.28)';x.beginPath();x.ellipse(20,6,70,22,0,0,6.28);x.fill();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;for(let i=0;i<14;i++){x.beginPath();x.moveTo(110-i*22,-36+Math.abs(i-7));x.quadraticCurveTo(104-i*22,0,110-i*22,34);x.stroke()}
  // fins
  x.fillStyle='rgba(255,200,210,.6)';x.beginPath();x.moveTo(-20,-50);x.quadraticCurveTo(-60,-100+w*80,-120,-44);x.fill();x.beginPath();x.moveTo(40,36);x.quadraticCurveTo(10,90-w*80,-30,40);x.fill();
  // skull roof missing: glowing gap on head
  if(o.skull){x.save();x.globalAlpha=o.skull;x.strokeStyle='#5CF2E0';x.lineWidth=4;x.setLineDash([8,7]);x.beginPath();x.ellipse(110,-26,40,14,0,0,6.28);x.stroke();x.setLineDash([]);x.restore()}
  // barbels (whiskers)
  x.strokeStyle='rgba(255,220,225,.9)';x.lineCap='round';x.lineWidth=3;for(let i=0;i<4;i++){const a=(i-1.5)*.5;x.beginPath();x.moveTo(165,8);x.quadraticCurveTo(220,8+a*40+Math.sin(t*3+i)*10,280+Math.abs(a)*20,a*90+Math.sin(t*2+i)*16);x.stroke();
    if(o.buds){x.fillStyle='rgba(92,242,224,'+(.6+.4*Math.sin(t*6+i))+')';for(let k=1;k<5;k++){const u=k/5;x.beginPath();x.arc(165+(115+Math.abs(a)*20)*u,8+(a*90-8)*u,4,0,6.28);x.fill()}}}
  if(o.eyeX){x.strokeStyle='#FF4A5A';x.lineWidth=6;x.beginPath();x.arc(120,-6,16,0,6.28);x.stroke();x.beginPath();x.moveTo(104,-22);x.lineTo(136,10);x.stroke()}
  x.restore()}
function water(t,dark=0){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,dark?'#02090c':'#0a3a44');g.addColorStop(1,dark?'#000304':'#021418');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);
  x.save();x.globalAlpha=dark?.12:.3;for(let i=0;i<30;i++){const px=hash(i)*W,py=(hash(i+4)*H-t*30*(1+hash(i+2)))%H;x.fillStyle='#bff';x.beginPath();x.arc(px,(py+H)%H,2+hash(i+6)*3,0,6.28);x.fill()}x.restore()}
function garoSky(t){skyV(['#5a9ab0','#a8d0c8','#e8e8c8','#f0dcb0']);glowAt(820,520,380,'rgba(255,240,200,.5)');ridge(1060,110,5,'#4a7a5a',0,t);ridge(1160,80,9,'#3a6a44',0,t);
  for(let i=0;i<7;i++){const px=40+i*170,py=1180;x.strokeStyle='#4a6a2a';x.lineWidth=6;for(let k=0;k<5;k++){x.beginPath();x.moveTo(px+k*6,py);x.quadraticCurveTo(px+k*10+Math.sin(t+i)*6,py-120,px+k*16-20,py-200);x.stroke()}}
  x.fillStyle='#7a6a3a';x.fillRect(-300,1280,W+600,900);x.fillStyle='rgba(0,0,0,.1)';for(let i=0;i<8;i++)x.fillRect(-300,1300+i*80,W+600,4)}
function well(cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#6a5a4a';x.beginPath();x.ellipse(0,-120,170,46,0,0,6.28);x.fill();x.fillStyle='#8a7a68';x.fillRect(-170,-120,340,120);
  x.fillStyle='#5a4a3a';for(let r=0;r<3;r++)for(let i=0;i<6;i++){x.fillRect(-170+i*58+(r%2)*29,-110+r*40,52,34)}x.fillStyle='#020c10';x.beginPath();x.ellipse(0,-122,140,34,0,0,6.28);x.fill();
  x.strokeStyle='#4a3a28';x.lineWidth=14;x.beginPath();x.moveTo(-150,-120);x.lineTo(-150,-360);x.moveTo(150,-120);x.lineTo(150,-360);x.moveTo(-170,-360);x.lineTo(170,-360);x.stroke();x.restore()}
function bucket(cx,cy,s,t,fishIn){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle='#ccc';x.lineWidth=3;x.beginPath();x.moveTo(0,-400);x.lineTo(0,-70);x.stroke();x.beginPath();x.arc(0,-40,40,Math.PI,0);x.stroke();
  x.fillStyle='#7a8a94';x.beginPath();x.moveTo(-52,-40);x.lineTo(52,-40);x.lineTo(40,40);x.lineTo(-40,40);x.closePath();x.fill();x.fillStyle='#2a6a7a';x.beginPath();x.ellipse(0,-40,52,12,0,0,6.28);x.fill();if(fishIn)fish(0,-44,.14,t);x.restore()}
function strata(t,p){const L=[['#6a5a3a',1260],['#5a4630',1380],['#4a3a2a',1520],['#3a2e22',1680],['#2a2018',1860]];for(const [c,y] of L){x.fillStyle=c;x.beginPath();x.moveTo(-300,y);for(let i=0;i<=12;i++)x.lineTo(i*100,y+Math.sin(i*1.7+y)*14);x.lineTo(W+300,H+300);x.lineTo(-300,H+300);x.closePath();x.fill()}}
function crossSection(t,o={}){skyV(['#5a9ab0','#a8d0c8','#e8e8c8','#f0dcb0'],0,560);x.fillStyle='#5a7a3a';x.fillRect(-300,520,W+600,40);
  const L=[['#7a6a44',560],['#6a5838',760],['#584830',980],['#463a28',1200],['#352c20',1420]];for(const [c,y] of L){x.fillStyle=c;x.beginPath();x.moveTo(-300,y);for(let i=0;i<=12;i++)x.lineTo(i*100,y+Math.sin(i*1.3+y)*16);x.lineTo(W+300,H+300);x.lineTo(-300,H+300);x.closePath();x.fill()}
  // aquifer
  const ag=x.createLinearGradient(0,1150,0,1550);ag.addColorStop(0,'rgba(20,90,110,.0)');ag.addColorStop(.3,'rgba(20,110,130,.85)');ag.addColorStop(1,'rgba(4,30,40,.95)');x.fillStyle=ag;x.beginPath();x.moveTo(-300,1180);for(let i=0;i<=12;i++)x.lineTo(i*100,1200+Math.sin(i+t)*10);x.lineTo(W+300,1560);x.lineTo(-300,1560);x.closePath();x.fill();
  x.fillStyle='#020c10';x.fillRect(470,540,140,700);x.strokeStyle='#8a7a68';x.lineWidth=10;x.strokeRect(470,540,140,700);// well shaft
  well(540,560,.42);if(o.light!=null){const g=x.createLinearGradient(0,560,0,1400);g.addColorStop(0,'rgba(255,240,180,'+(.6*o.light)+')');g.addColorStop(1,'rgba(255,240,180,0)');x.fillStyle=g;x.beginPath();x.moveTo(480,560);x.lineTo(600,560);x.lineTo(700,1400);x.lineTo(380,1400);x.closePath();x.fill()}}
// ---- scenes ----
function S1(lt,t){const T=R(3);water(t);glowAt(540,820,520,'rgba(92,242,224,.18)');fish(560+Math.sin(t*.8)*30,820,2.1+.15*ss(lt/T),t,{skull:ss((lt-R(2))/.4),eyeX:lt<R(1)?ss(lt/.3):0});
  if(lt<R(1)+.2)lab('आँखें ✗',800,560,56,lt/.3,'#FF7A9A');if(lt>R(1)-.1)lab('रंग ✗',300,1100,56,(lt-R(1)+.1)/.3,'#FF7A9A');if(lt>R(2))lab('खोपड़ी की छत ✗',780,560,52,(lt-R(2))/.3,'#5CF2E0');
  tape(lt<R(1)?'न आँखें…':(lt<R(2)?'न रंग…':'खोपड़ी की छत नहीं!'),540,250,68,cl(lt/.25))}
function S2(lt,t){const T=R(5)-R(3),u=ss(lt/T);kb(lt,T,1.0,1.08,540,1000,600,960,()=>{garoSky(t);well(700,1500,1.1);bucket(700,1400-260*u,1.0,t,1);putLive(LV.g,lt,t,300,1500,620,1)});
  tape(lt<R(4)-R(3)?'ये मछली मिली…':'गाँव के कुएँ में!',540,250,70,cl(lt/.25))}
function S3(lt,t){const T=R(7)-R(5);kb(lt,T,1.05,1.0,540,960,540,1000,()=>{garoSky(t);strata(t);x.save();x.fillStyle='rgba(50,120,160,.9)';x.beginPath();x.ellipse(480,1660,430,140,0,0,6.28);x.fill();x.strokeStyle='rgba(150,210,230,.5)';x.lineWidth=4;x.stroke();x.clip();for(let i=0;i<4;i++){fish(250+i*160+Math.sin(t+i)*20,1630+(i%2)*60,.38,0,{})}x.restore();putLive(LV.dp,lt,t,800,1262,520,1)});
  lab('करोड़ों साल पुराना वंश',540,520,60,lt/.5,'#FFD24A');tape(lt<R(6)-R(5)?'इसका ख़ानदान…':'करोड़ों साल पुराना!',540,250,68,cl(lt/.25))}
function S4(lt,t){const T=R(10)-R(7);kb(lt,T,1.08,1.0,540,900,540,960,()=>{x.fillStyle='#e8ecea';x.fillRect(-300,-300,W+600,H+600);x.fillStyle='#c8d0cc';x.fillRect(-300,1280,W+600,900);x.fillStyle='#8a9a94';x.fillRect(-300,1280,W+600,14);
  putLive(LV.d,lt,t,380,1500,640,1);x.fillStyle='rgba(180,230,240,.35)';rr(640,760,260,300,30);x.fill();x.strokeStyle='#cfe8f0';x.lineWidth=5;rr(640,760,260,300,30);x.stroke();x.fillStyle='rgba(40,120,140,.35)';x.fillRect(650,860,240,190);fish(770,950,.45,t,{flip:Math.floor(t*.5)%2})});
  x.save();x.globalAlpha=ss(lt/.3);x.fillStyle='#a01a2a';rr(200,380,680,120,18);x.fill();x.fillStyle='#f0c020';x.fillRect(200,488,680,12);x.font=F(900,62);x.textAlign='center';x.fillStyle='#fff';x.fillText('गिचक नकाना',540,462);x.restore();
  if(lt>R(8)-R(7))lab('गारो भाषा में — "अंधी मछली"',540,580,44,(lt-(R(8)-R(7)))/.35,'#5CF2E0');tape('नाम…',540,250,66,cl(lt/.25))}
function S5(lt,t){const T=R(12)-R(10);water(t,1);glowAt(540,700,420,'rgba(92,242,224,.14)');fish(560,450,1.05,t,{eyeX:1});putLive(LV.dq,lt,t,540,1500,640,1);
  x.save();x.font=F(900,140);x.textAlign='center';x.fillStyle='#FF7A9A';x.globalAlpha=ss((lt-.3)/.4);x.fillText('?',920+Math.sin(t*3)*10,700);x.restore();tape(lt<R(11)-R(10)?'तो इसकी आँखें…':'गईं कहाँ?',540,250,74,cl(lt/.25))}
function S6(lt,t){const T=R(17)-R(12);kb(lt,T,1.0,1.12,540,960,540,1150,()=>{crossSection(t,{light:1-ss(lt/3)});fish(300+((t*60)%700),1360,.35,t,{});fish(800-((t*40)%500),1450,.28,t+1,{flip:1})});
  lab('ज़मीन के नीचे का पानी',540,1620,44,(lt-.6)/.4,'#5CF2E0');tape(lt<R(14)-R(12)?'जवाब… अँधेरे में!':'आपका अंदाज़ा? 👇',540,250,68,cl(lt/.25))}
function S7(lt,t){const T=R(19)-R(17);water(t);fish(520,800,1.6,t,{});x.save();x.globalAlpha=ss(lt/.4);x.strokeStyle='#FFD24A';x.lineWidth=6;x.beginPath();x.moveTo(170,1010);x.lineTo(900,1010);x.stroke();for(let i=0;i<=10;i++){x.beginPath();x.moveTo(170+i*73,1010);x.lineTo(170+i*73,i%5?1035:1055);x.stroke()}x.restore();
  lab('सिर्फ़ 2 सेंटीमीटर!',540,1120,60,(lt-.2)/.35,'#FFD24A');if(lt>R(18)-R(17))tape('ज़मीन के अंदर का पानी',540,250,64,cl((lt-(R(18)-R(17)))/.25));else tape('छोटी सी मछली…',540,250,68,cl(lt/.25))}
function S8(lt,t){const T=R(22)-R(19),u=ss(lt/(T*.7));crossSection(t,{light:1-u});x.fillStyle='rgba(0,0,0,'+(.75*u)+')';x.fillRect(0,0,W,H);fish(560,1340,.6,t,{eyeX:ss((lt-(R(20)-R(19)))/.4)});
  tape(lt<R(20)-R(19)?'वहाँ रोशनी नहीं…':'आँख-रंग… बेकार!',540,250,68,cl(lt/.25))}
function S9(lt,t){const T=R(24)-R(22);water(t,1);glowAt(700,800,500,'rgba(92,242,224,.2)');x.save();x.translate(-260*ss(lt/T),0);fish(420,820,2.4,t,{buds:1});x.restore();
  if(lt>R(23)-R(22))factCard('✓','मूँछों पर स्वाद-कलियाँ',540,1150,(lt-(R(23)-R(22)))/.35,42);tape('लंबी मूँछों से रास्ता',540,250,64,cl(lt/.25))}
function S10(lt,t){const T=R(26)-R(24);kb(lt,T,1.06,1.0,540,1000,540,1000,()=>{garoSky(t);well(200,1350,.6);well(880,1350,.6);well(540,1420,.8);putLive(LV.gs,lt,t,300,1500,560,1);putLive(LV.k,lt,t,780,1500,440,1)});
  const p=(lt-(R(25)-R(24)))/.3;lab('0',200,980,110,p,'#FF7A9A');lab('0',880,980,110,p-.15,'#FF7A9A');tape(lt<R(25)-R(24)?'पड़ोस के कुओं में?':'एक भी नहीं!',540,250,72,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{garoSky(t);well(540,1420,.9);putLive(LV.gs,9,t,240,1500,560,1);putLive(LV.d,9,t,820,1500,580,1)},{cmt:'वाह असम',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(26)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'leak',d:.5},{at:R(5),f:S3,tr:'push',d:.5},{at:R(7),f:S4,tr:'whip',d:.4},{at:R(10),f:S5,tr:'fade',d:.5},{at:R(12),f:S6,tr:'iris2',d:.6},{at:R(17),f:S7,tr:'match',d:.5},{at:R(19),f:S8,tr:'fade',d:.5},{at:R(22),f:S9,tr:'push',d:.5},{at:R(24),f:S10,tr:'whip',d:.4},{at:R(26),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'bubble',.5);ev(.1,'hit',.6);ev(R(1),'hit',.55);ev(R(2),'boom',.6);ev(R(3)-.3,'whoosh',.4);ev(R(3),'water',.5);ev(R(4),'splash',.5);ev(R(5)-.3,'whoosh',.4);ev(R(6),'rumble',.45);ev(R(7)-.2,'whoosh',.4);ev(R(7),'hit',.6);ev(R(9),'tick',.4);
  ev(R(10),'drone',.5);ev(R(11),'riser',.5);ev(R(12),'hit',.55);ev(R(12)+.3,'water',.4);ev(R(17)-.3,'whoosh',.35);ev(R(17),'tick',.4);ev(R(19),'drone',.45);ev(R(20),'hit',.5);ev(R(22)-.3,'whoosh',.35);ev(R(23),'sparkle',.5);ev(R(24)-.2,'whoosh',.4);ev(R(25),'boom',.55);ev(R(25)+.15,'stamp',.4);outroHumanEv(R(26),{c:.5})}
