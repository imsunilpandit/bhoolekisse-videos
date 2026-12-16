var BIGF=1,CAPY=1420;
// 32 Dhanu Jatra, Bargarh — trend26 "street-theatre night". PALETTE: torch orange + royal crimson + Krishna blue + marigold. Signature: Kans' crown/throne bookends; whole town turns into a stage.
TONE={warm:'rgba(255,140,60,.13)',shadow:'rgba(40,10,40,.22)',k:1};CAPC=['#FF7A3A','#6FC8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[35];
KEYW=['ग्यारह','कंस','हाथी','अफ़सरों','दरबार','मुख्यमंत्री','जुर्माना','बरगढ़','मथुरा!','यमुना','गोपपुर।','हुक्म','आज़ादी','धनु','जात्रा','मंच।','गुलामी','सोने','सिक्कों','कृष्ण','नाटक'];
const KANS=person({skin:'#8a5634',top:'kurta',topCol:'#5a0e1e',bottom:'dhoti',botCol:'#1a1418',border:'#d4a017',crown:mukut('#c89018','#1a8a3a'),mous:'#0e0a08',beard:'#0e0a08',hair:RH.short('#0e0a08'),necklace:'#d4a017',armband:'#d4a017',kundal:1,build:1.25,tilak:'#c0392b'});
const KRISH=person({skin:'#3a6ab0',top:'bare',bottom:'dhoti',botCol:'#f0c020',border:'#c0392b',crown:featherCrown(),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4e3b0',u:120,prop:PROP.flute});
const KRISHf=person({skin:'#3a6ab0',top:'bare',bottom:'dhoti',botCol:'#f0c020',border:'#c0392b',crown:featherCrown(),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4e3b0',u:120});
const OFF=person({skin:'#9a6a46',top:'kurta',topCol:'#f0f0e8',bottom:'pants',botCol:'#3a3a48',hair:RH.short('#1a1410'),mous:'#1a1410',shoe:'#1a1410'});
const OFF2=person({skin:'#b07a50',top:'kurta',topCol:'#c8d8e8',bottom:'pants',botCol:'#4a4a52',hair:RH.bald('#2a2420'),shoe:'#1a1410'});
const GOPI=person({female:1,skin:'#c8946a',top:'blouse',topCol:'#e0406a',bottom:'saree',botCol:'#f0a020',border:'#c0392b',pallu:'#f06a3a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,bangle:'#d4a017'});
const GOPA=person({skin:'#9a6a46',top:'bare',bottom:'dhoti',botCol:'#f4eee0',crown:turban('#f0c020'),hair:RH.short('#14100c'),u:120});
const LV={};
const PT={rsh:.6,rel:1.05,lsh:.12,lel:.1};function setup(){LV.k=LIVE(KANS,(lt,t)=>idle(smoothPose({},{rsh:.9,rel:-1.7,lsh:.9,lel:-1.7,head:-.08},ss((lt-.3)/.6)),t,1,.6));LV.kp=LIVE(KANS,(lt,t)=>idle(smoothPose({},PT,ss((lt-.2)/.5)),t,2,.6));
  LV.kw=LIVE(KANS,(lt,t)=>idle(smoothPose({},{rsh:2.0,rel:1.1,lsh:.15,lel:.1,head:.1},ss((lt-.3)/.5)),t,3,.6));LV.kf=LIVE(KANS,(lt,t)=>idle(smoothPose({},POSE.faint,ss((lt-.4)/.8)),t,4,.4));
  LV.kr=LIVE(KRISH,(lt,t)=>idle(POSE.flute,t,5,.5));LV.krs=LIVE(KRISHf,(lt,t)=>idle(smoothPose({},POSE.raise,ss((lt-.3)/.6)),t,6,.6));
  LV.o=LIVE(OFF,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,7,.6));LV.o2=LIVE(OFF2,(lt,t)=>idle({lsh:.3,lel:-1.6,rsh:.3,rel:-1.6,head:.08},t,8,.6));
  LV.gp=LIVE(GOPI,(lt,t)=>idle({lsh:.3,lel:-2.2,rsh:2.5,rel:.3,head:-.1},t,9,.7));LV.ga=LIVE(GOPA,(lt,t)=>idle(POSE.raise,t,10,.7))}
// ---- world ----
function nightSky(t){skyV(['#0e0818','#2a1030','#5a1a2a','#8a3a2a']);glowAt(540,1150,760,'rgba(255,140,60,.35)');motes(t,40,'rgba(255,190,110,')}
function street(col='#5a3a28'){x.fillStyle=col;x.fillRect(-300,1380,W+600,900);x.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<7;i++)x.fillRect(-300,1400+i*90,W+600,4)}
function torch(cx,by,t,s=1){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#4a2a14';x.fillRect(-7,-260,14,260);glowAt(0,-280,120,'rgba(255,170,60,.55)');const f=Math.sin(t*14+cx)*6;x.fillStyle='#ff9a2a';x.beginPath();x.moveTo(-22,-262);x.quadraticCurveTo(-10+f,-330,0,-350+f);x.quadraticCurveTo(10+f,-330,22,-262);x.closePath();x.fill();x.fillStyle='#ffe07a';x.beginPath();x.ellipse(0,-282,9,20,0,0,6.28);x.fill();x.restore()}
function buntings(y,t,n=10){x.strokeStyle='rgba(255,230,180,.6)';x.lineWidth=2;x.beginPath();x.moveTo(-50,y);x.quadraticCurveTo(540,y+60,1130,y);x.stroke();const cs=['#ff7a3a','#ffd24a','#e0406a','#6fc8ff'];for(let i=0;i<n;i++){const k=(i+.5)/n,px=-50+1180*k,py=y+60*4*k*(1-k)*.5*2;x.fillStyle=cs[i%4];x.beginPath();x.moveTo(px-18,py);x.lineTo(px+18,py);x.lineTo(px,py+40+Math.sin(t*3+i)*4);x.closePath();x.fill()}}
function throne(cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#8a1a2a';x.beginPath();x.moveTo(-200,0);x.lineTo(-200,-520);x.quadraticCurveTo(0,-680,200,-520);x.lineTo(200,0);x.closePath();x.fill();x.strokeStyle='#d4a017';x.lineWidth=14;x.stroke();x.fillStyle='#d4a017';x.beginPath();x.arc(0,-560,40,0,6.28);x.fill();x.fillStyle='#6a1020';x.fillRect(-260,-60,520,60);x.fillStyle='#d4a017';x.fillRect(-260,-66,520,10);x.restore()}
function stage(t,by=380){nightSky(t);buntings(by,t);torch(90,1400,t,1.1);torch(990,1400,t,1.1);throne(540,1380,1.05);street()}
function eleph(cx,by,s,t,o={}){const f=o.flip||1,wk=o.walk?Math.sin(t*3+(o.ph||0)):0;x.save();x.translate(cx,by);x.scale(s*f,s);const c='#6a6460',d=shd(c,-.18);
  x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,0,150,14,0,0,6.28);x.fill();
  [[-80,0],[-40,1],[60,0],[95,1]].forEach(([lx,far])=>{x.fillStyle=far?d:c;const sw=(far?-1:1)*wk*10;x.beginPath();x.moveTo(lx-22+sw,-150);x.lineTo(lx+22+sw,-150);x.lineTo(lx+20+sw*1.4,0);x.lineTo(lx-20+sw*1.4,0);x.closePath();x.fill();x.fillStyle='#d8d0c0';x.fillRect(lx-20+sw*1.4,-8,40,8)});
  x.fillStyle=c;x.beginPath();x.ellipse(0,-200,150,100,0,0,6.28);x.fill();x.beginPath();x.ellipse(140,-230,70,72,0,0,6.28);x.fill();
  x.fillStyle='#b8102a';x.beginPath();x.moveTo(-110,-270);x.lineTo(90,-270);x.lineTo(80,-150);x.lineTo(-100,-150);x.closePath();x.fill();x.strokeStyle='#d4a017';x.lineWidth=8;x.stroke();for(let i=0;i<6;i++){x.fillStyle='#ffd24a';x.beginPath();x.arc(-90+i*34,-150,7,0,6.28);x.fill()}
  x.fillStyle='#d4a017';x.beginPath();x.ellipse(160,-260,40,50,0,0,6.28);x.fill();x.fillStyle=d;x.beginPath();x.ellipse(110,-225,44,60,-.1,0,6.28);x.fill();
  x.strokeStyle=c;x.lineCap='round';x.lineWidth=34;x.beginPath();x.moveTo(190,-210);x.quadraticCurveTo(230,-120+Math.sin(t*2)*10,220,-60);x.stroke();x.fillStyle='#1a1410';x.beginPath();x.arc(168,-248,5,0,6.28);x.fill();x.restore()}
function howdah(cx,y,s){x.save();x.translate(cx,y);x.scale(s,s);x.fillStyle='#d4a017';x.fillRect(-110,-20,220,90);x.fillStyle='#b8102a';for(let i=0;i<5;i++)x.fillRect(-100+i*44,0,30,60);x.fillStyle='#d4a017';x.beginPath();x.moveTo(-130,-20);x.lineTo(130,-20);x.lineTo(110,-36);x.lineTo(-110,-36);x.closePath();x.fill();x.restore()}
function crowd(y,t,n=14,col='rgba(20,10,20,.85)'){x.fillStyle=col;for(let i=0;i<n;i++){const px=-30+i*(W+60)/(n-1),h=110+hash(i)*50,b=Math.sin(t*2+i)*4;x.beginPath();x.arc(px,y-h+b,26,0,6.28);x.fill();x.fillRect(px-34,y-h+20+b,68,h)}}
function coins(lt,t,n=14){for(let i=0;i<n;i++){const k=((lt*.7+hash(i))%1),px=180+hash(i+3)*720,py=420+k*900;x.save();x.translate(px,py);x.scale(Math.cos(t*4+i),1);x.fillStyle='#ffd24a';x.beginPath();x.arc(0,0,30,0,6.28);x.fill();x.strokeStyle='#b8860b';x.lineWidth=5;x.stroke();x.restore()}}
// ---- scenes ----
function S1(lt,t){kb(lt,R(2),1.15,1.0,540,1000,540,1000,()=>{stage(t);putLive(LV.k,lt,t,540,1500,640,1)});tape(lt<R(1)?'यहाँ ग्यारह दिन…':'राक्षस राजा कंस का राज!',540,250,62,cl(lt/.25))}
function S2(lt,t){const T=R(3)-R(2);nightSky(t);buntings(360,t,8);x.save();x.translate(-lt*70,0);crowd(1520,t,12);torch(200,1500,t,.9);torch(900,1500,t,.9);x.restore();street();
  x.save();x.translate(60+lt*40,0);eleph(500,1600,2.0,t,{walk:1});putLive(LV.kw,lt,t,470,1230,640,1);howdah(470,1010,1.9);x.restore();tape('हाथी पर सवारी!',540,250,68,cl(lt/.25))}
function S3(lt,t){const T=R(6)-R(3),b=R(4)-R(3);kb(lt,T,1.0,1.1,540,980,540,940,()=>{stage(t);putLive(LV.kp,lt,t,300,1500,600,1);putLive(LV.o,lt,t,910,1500,500,1)});
  tape(lt<b?'अफ़सर दरबार में तलब!':'मुख्यमंत्री पर भी!',540,250,62,cl(lt/.25));stamp('जुर्माना!',760,560,96,(lt-(R(5)-R(3)))/1.0,'#E23B3B')}
function S4(lt,t){const T=R(9)-R(6),b=R(8)-R(6);nightSky(t);x.fillStyle='rgba(10,6,12,.4)';x.fillRect(0,0,W,H);
  if(lt<b){indiaMap(540,860,620,lt/1.0,[.6,.52],'बरगढ़ • ओडिशा');tape('ओडिशा का बरगढ़',540,250,68,cl(lt/.25))}
  else{const l=lt-b;kb(l,3,1.1,1.0,540,960,540,1000,()=>{nightSky(t);buntings(420,t,12);for(let i=0;i<4;i++)hut(140+i*270,1380,.9,'#d8a070','#8a3a2a');torch(60,1400,t);torch(1020,1400,t);street();
    x.save();x.globalAlpha=ss(l/.5);x.fillStyle='#d4a017';x.fillRect(240,640,600,120);x.fillStyle='#5a0e1e';x.font=F(800,84);x.textAlign='center';x.textBaseline='middle';x.fillText('मथुरा',540,704);x.restore()});tape('…बन जाता है मथुरा!',540,250,66,cl(l/.25))}}
function S5(lt,t){const b=R(10)-R(9);kb(lt,R(12)-R(9),1.0,1.1,540,980,540,960,()=>{skyV(['#1a2a4a','#3a4a6a','#c87a4a','#f0b070']);glowAt(820,760,360,'rgba(255,200,120,.45)');river(t,1150,'#3a6a9a','#1a3050',5);x.fillStyle='#6a5a3a';x.fillRect(-300,1330,W+600,900);
    for(let i=0;i<3;i++)hut(820+i*170,1330,.6,'#c8a070','#6a4a2a');putLive(LV.kr,lt,t,330,1500,600,1)});
  chip('जीरा नदी',780,520,44,lt/.4,'#c8d8e8','#111',0,cl((lt-.8)/.5));lab('= यमुना',780,610,52,(lt-1.1)/.4,'#6FC8FF');chip('अंबापाली',780,760,44,(lt-b)/.4,'#e8d8b0','#111',0,cl((lt-b-.7)/.5));lab('= गोपपुर',780,850,52,(lt-b-1)/.4,'#FF7A3A')}
function S6(lt,t){const b=R(14)-R(12);kb(lt,R(16)-R(12),1.0,1.1,540,960,540,1000,()=>{stage(t);putLive(LV.k,lt,t,540,1500,600,1);crowd(1900,t,9,'rgba(10,6,10,.9)')});
  if(lt<b)qmarks(lt,[[220,800,-.15],[860,760,.15]]);tape(lt<b?'नाटक के राजा का हुक्म?':'जवाब: आज़ादी का साल',540,250,62,cl(lt/.25),lt<b?{}:{fill:'#6FC8FF'})}
function S7(lt,t){kb(lt,R(19)-R(16),1.2,1.05,540,820,540,900,()=>{stage(t);putLive(LV.k,lt,t,540,1500,700,1)});tape(lt<R(17)-R(16)?'आपके शहर में ऐसा राजा?':'कमेंट कीजिए 👇',540,250,62,cl(lt/.25))}
function S8(lt,t){const T=R(21)-R(19);kb(lt,T,1.4,1.0,540,960,540,960,()=>{nightSky(t);x.fillStyle='#3a2a20';x.fillRect(-300,900,W+600,1200);
    for(let r=0;r<4;r++)for(let q=0;q<6;q++){const px=-60+q*240+(r%2)*120,py=980+r*150;hut(px,py+120,.55,'#d8a070','#8a3a2a')}
    [[300,1100,'गोपपुर'],[780,1240,'मथुरा'],[520,1520,'यमुना']].forEach((s,i)=>{pinDrop(s[0],s[1],s[2],(lt-.3-i*.35)/.6)});buntings(560,t,12)});
  tape(lt<R(20)-R(19)?'ये है धनु जात्रा':'सबसे बड़ा खुला मंच!',540,250,64,cl(lt/.25))}
function S9(lt,t){const T=R(24)-R(21),b=R(23)-R(21);kb(lt,T,1.0,1.1,540,960,540,940,()=>{skyV(['#f0a040','#f8d090','#f4f0e0']);glowAt(540,700,500,'rgba(255,240,200,.6)');street('#8a6a48');
    x.save();x.translate(540,520);x.fillStyle='#5a3a20';x.fillRect(-6,0,12,520);const w=Math.sin(t*3)*8;['#FF9933','#ffffff','#138808'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.moveTo(6,i*60);x.quadraticCurveTo(100,i*60+w,200,i*60);x.lineTo(200,i*60+60);x.quadraticCurveTo(100,i*60+60+w,6,i*60+60);x.closePath();x.fill()});x.restore();
    if(lt>b)putLive(LV.kf,lt-b,t,420,1500,560,1);else putLive(LV.k,lt,t,300,1500,560,1);putLive(LV.krs,lt,t,800,1500,520,1)});
  tape(lt<R(22)-R(21)?'आज़ादी के वक़्त शुरू':'कंस का अंत = गुलामी का अंत',540,250,58,cl(lt/.25));if(lt>R(22)-R(21))lab('बुज़ुर्ग कहते हैं…',540,400,44,(lt-(R(22)-R(21)))/.4)}
function S10(lt,t){const b=R(25)-R(24);kb(lt,R(28)-R(24),1.0,1.08,540,960,540,1000,()=>{nightSky(t);buntings(380,t);street();putLive(LV.gp,lt,t,190,1500,500,1);putLive(LV.ga,lt,t,540,1500,480,1);putLive(LV.o2,lt,t,900,1500,500,1)});
  if(lt>b+.3)coins(lt-b,t,10);tape(lt<b?'पूरा शहर किरदार!':(lt<R(27)-R(24)?'जुर्माना? सोने के सिक्के':'सिर्फ़ नाम का!'),540,250,62,cl(lt/.25))}
function S11(lt,t){const b=R(30)-R(28);kb(lt,R(32)-R(28),1.0,1.12,540,980,540,940,()=>{stage(t);if(lt<b){putLive(LV.k,lt,t,540,1500,620,1)}else{putLive(LV.kf,lt-b,t,420,1500,560,1);putLive(LV.krs,lt-b,t,780,1500,560,1)}});
  if(lt<b)countTo(11,' दिन',540,520,150,lt/1.2);tape(lt<b?'हर साल, ग्यारह दिन':'कृष्ण के हाथों कंस का अंत!',540,250,60,cl(lt/.25))}
function S12(lt,t){kb(lt,R(35)-R(32),1.1,1.0,540,960,540,1000,()=>{stage(t);putLive(LV.kp,lt,t,290,1500,560,1);putLive(LV.o,lt,t,900,1500,480,1)});tape(lt<R(34)-R(32)?'नाटक का राजा… असली जुर्माना':'ये सुना था?',540,250,58,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{stage(t,640);putLive(LV.kr,9,t,540,1500,640,1);putLive(LV.gp,9,t,150,1500,440,1);putLive(LV.ga,9,t,930,1500,420,1)},{cmt:'जय श्री कृष्ण',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(35)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(3),f:S3,tr:'push',d:.5},{at:R(6),f:S4,tr:'leak',d:.5},{at:R(9),f:S5,tr:'match',d:.5},{at:R(12),f:S6,tr:'iris2',d:.6},{at:R(16),f:S7,tr:'whip',d:.4},{at:R(19),f:S8,tr:'push',d:.5},{at:R(21),f:S9,tr:'leak',d:.5},{at:R(24),f:S10,tr:'whip',d:.4},{at:R(28),f:S11,tr:'match',d:.5},{at:R(32),f:S12,tr:'push',d:.5},{at:R(35),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'drone',.5);ev(.1,'hit',.6);ev(R(1),'boom',.55);ev(R(1)+.3,'trumpet',.35);ev(R(2)-.25,'whoosh',.4);ev(R(2),'rumble',.45);ev(R(3)-.25,'whoosh',.4);ev(R(4),'hit',.55);ev(R(5),'stamp',.65);ev(R(6)-.3,'whoosh',.35);ev(R(6)+.3,'pop',.45);ev(R(8),'hit',.6);ev(R(8)+.2,'bell',.4);
  ev(R(9)-.3,'whoosh',.35);ev(R(9),'water',.4);ev(R(11),'pop',.4);ev(R(12)-.3,'whoosh',.35);ev(R(13),'riser',.55);ev(R(14),'hit',.55);ev(R(16)-.25,'whoosh',.4);ev(R(19)-.3,'whoosh',.4);ev(R(20),'pop',.4);ev(R(21)-.3,'whoosh',.4);ev(R(21)+.2,'swell',.4);ev(R(23),'boom',.55);
  ev(R(24)-.25,'whoosh',.4);ev(R(26),'sparkle',.5);ev(R(27),'hit',.5);ev(R(28)-.3,'whoosh',.4);ev(R(28)+.3,'tick',.4);ev(R(31),'boom',.6);ev(R(31)+.3,'shankh',.4);ev(R(32)-.25,'whoosh',.4);ev(R(34),'hit',.5);outroHumanEv(R(35),{c:.5})}
