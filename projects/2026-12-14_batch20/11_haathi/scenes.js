var BIGF=1,CAPY=1420;
// 11 Elephants bury calves (North Bengal tea gardens, 2022-23) — trend26. PALETTE: tea-green rows + red laterite earth + soft dusk mauve. Respectful: no bodies shown — only the herd around a covered earth mound in the drain.
TONE={warm:'rgba(200,160,180,.10)',shadow:'rgba(30,30,40,.22)',k:1};CAPC=['#FFD27A','#B8F0A0'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[32];
KEYW=['हाथियों','दफ़ना','पैर','सिर,','मिट्टी','पाँच','बंगाल','चाय','झुंड','चिंघाड़','कब्र','बीमारी','नाली','शोक','गजराज'];
const WORK=person({female:1,skin:'#9a6a46',top:'blouse',topCol:'#2a6a4a',bottom:'saree',botCol:'#c84a2a',border:'#e0b020',pallu:'#d8a030',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),necklace:'#c8a040'});
const RES=person({skin:'#a8714a',top:'kurta',topCol:'#5a6a3a',bottom:'pants',botCol:'#3a3a32',hair:RH.short('#14100c'),mous:'#14100c',shoe:'#2a2a2a'});
const LV={};
function setup(){LV.w=LIVE(WORK,(lt,t)=>idle({rsh:.6,rel:-1.9,lsh:.3,lel:-.6,head:-.15},t,1,.5));LV.r=LIVE(RES,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.5)/.7)),t,2,.5))}
// elephant side view (painted, code-drawn). trunk: 0=down .. 1=raised trumpet
function eleph(cx,by,s,t,o={}){const f=o.flip||1,tr=o.trunk||0,wk=o.walk?Math.sin(t*3+(o.ph||0)):0;x.save();x.translate(cx,by);x.scale(s*f,s);const c=o.col||'#7a7470',d=shd(c,-.18);
  x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,0,150,14,0,0,6.28);x.fill();
  [[-80,0],[-40,1],[60,0],[95,1]].forEach(([lx,far])=>{x.fillStyle=far?d:c;const sw=(far?-1:1)*wk*10;x.beginPath();x.moveTo(lx-22+sw,-150);x.lineTo(lx+22+sw,-150);x.lineTo(lx+20+sw*1.4,0);x.lineTo(lx-20+sw*1.4,0);x.closePath();x.fill();x.fillStyle='#d8d0c0';x.fillRect(lx-20+sw*1.4,-8,40,8)});
  x.fillStyle=c;x.beginPath();x.ellipse(0,-200,150,100,0,0,6.28);x.fill();x.beginPath();x.ellipse(140,-230,70,72,0,0,6.28);x.fill();
  x.fillStyle=d;x.beginPath();x.ellipse(110,-225,44,60,-.1,0,6.28);x.fill();
  x.strokeStyle=c;x.lineCap='round';x.lineWidth=34;x.beginPath();x.moveTo(190,-210);const ex=210+lerp(30,90,tr),ey=lerp(-60,-380,tr);x.quadraticCurveTo(230,lerp(-120,-260,tr),ex,ey);x.stroke();x.lineWidth=20;x.beginPath();x.moveTo(ex,ey);x.lineTo(ex+lerp(4,30,tr),ey+lerp(30,-26,tr));x.stroke();
  x.fillStyle='#1a1410';x.beginPath();x.arc(168,-248,5,0,6.28);x.fill();x.strokeStyle=d;x.lineWidth=6;x.beginPath();x.moveTo(-150,-210);x.quadraticCurveTo(-176,-160,-170,-110);x.stroke();
  if(tr>.7&&o.ring!==false){for(let i=0;i<3;i++){const r=((t*160+i*60)%180);x.strokeStyle=`rgba(255,240,210,${.5*(1-r/180)})`;x.lineWidth=4;x.beginPath();x.arc(ex+30,ey-20,20+r,-1.4,.6);x.stroke()}}x.restore()}
function teaSky(t,dusk){skyV(dusk?['#2a2438','#6a4a5a','#c88a7a','#e8c0a0']:['#7a9ab8','#b8ccd8','#e8e4d0']);glowAt(820,600,380,dusk?'rgba(255,170,130,.4)':'rgba(255,240,200,.4)')}
function teaRows(y0,dark=0){for(let r=0;r<7;r++){const y=y0+r*70,col=shd('#4a7a3a',-.06*r-dark);x.fillStyle=col;for(let i=-1;i<9;i++){x.beginPath();x.ellipse(i*150+(r%2)*75,y,90,32,0,Math.PI,0);x.fill()}}
  for(let i=0;i<4;i++){const tx=120+i*280;x.fillStyle='#5a4a3a';x.fillRect(tx-6,y0-260,12,260);x.fillStyle=shd('#3e6a3a',-dark);x.beginPath();x.ellipse(tx,y0-280,120,50,0,0,6.28);x.fill()}}
function drain(cy,mound=0,t=0){x.fillStyle='#8a4a2a';x.fillRect(-200,cy-30,W+400,80);x.fillStyle='#6a3a20';x.fillRect(-200,cy+40,W+400,12);
  if(mound>0){x.fillStyle='#9a5430';x.beginPath();x.ellipse(540,cy+10,200*mound,70*mound,0,Math.PI,0);x.fill();x.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<20;i++){x.beginPath();x.arc(400+hash(i)*280,cy-10-hash(i+3)*50*mound,4,0,6.28);x.fill()}
    for(let i=0;i<4;i++){x.fillStyle='#c84a6a';x.beginPath();x.arc(470+i*45,cy-40*mound,7,0,6.28);x.fill()}}}
function scene(t,dusk,o={}){teaSky(t,dusk);ridge(900,120,3,dusk?'#4a4a52':'#6a8a7a',2,t);teaRows(1020,dusk?.12:0);x.fillStyle=dusk?'#5a5a3a':'#6a7a3a';x.fillRect(-200,1400,W+400,700);drain(1660,o.mound??1,t)}
function herd(t,o={}){const tr=o.trunk||0;eleph(560,1500,.8,t,{trunk:tr*.6,col:'#6a6460',walk:o.walk,ph:3});eleph(80,1720,1.3,t,{trunk:tr*.8,walk:o.walk,ph:1});eleph(1000,1740,1.35,t,{trunk:tr,flip:-1,walk:o.walk,ph:2});if(o.calf)eleph(700,1780,.8,t,{col:'#8a8480',walk:o.walk,ph:4,flip:-1})}
function S1(lt,t){kb(lt,R(2),1.12,1.0,540,1250,540,1200,()=>{scene(t,0,{mound:ss(lt/1.2)});herd(t,{trunk:.15+.1*Math.sin(t*2)})});tape(lt<R(1)?'हाथियों ने अपने बच्चे को…':'ज़मीन में दफ़ना दिया!',540,250,62,cl(lt/.25))}
function S2(lt,t){const kk=1+.06*ss(lt/3);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-1200);scene(t,0);x.restore();x.fillStyle='rgba(10,10,10,.35)';x.fillRect(0,0,W,H);
  tape('कैसे?',540,250,72,cl(lt/.25));factCard('1','पैर ऊपर',540,520,lt/.35,48);factCard('2','सिर मिट्टी के नीचे',540,660,(lt-(R(3)-R(2)))/.35,48)}
function S3(lt,t){x.fillStyle='#181a14';x.fillRect(0,0,W,H);const T6=R(6)-R(5);for(let i=0;i<5;i++){const p=ss((lt-T6+.3-i*.15)/.3);if(p<=0)continue;x.save();x.globalAlpha=p;x.translate(170+i*185,1060);x.fillStyle='#9a5430';x.beginPath();x.ellipse(0,0,80,32,0,Math.PI,0);x.fill();x.fillStyle='#8a4a2a';x.fillRect(-90,0,180,20);x.restore()}
  countTo(5,' बार!',540,720,120,(lt-T6)/.8,'#FFD27A');tape('एक बार नहीं…',540,250,72,cl(lt/.25))}
function S4(lt,t){const T8=R(8)-R(7);if(lt<1.4){x.fillStyle='#12160f';x.fillRect(0,0,W,H);indiaMap(540,880,700,lt/.9,[.62,.30],'उत्तर बंगाल');tape('उत्तर बंगाल',540,250,76,cl(lt/.25))}
  else{const l=lt-1.4;kb(l,3,1.0,1.08,540,1100,540,1060,()=>{scene(t,0,{mound:0});putLive(LV.w,l,t,780,1500,600,1)});tape('चाय बागान',540,250,80,cl(l/.25));if(lt>T8)lab('2022 और 2023',540,420,52,(lt-T8)/.35,'#FFD27A')}}
function S5(lt,t){const T10=R(10)-R(9),T11=R(11)-R(9);const tr=ss((lt-T11+.2)/.4);kb(lt,R(12)-R(9),1.0,1.1,540,1400,540,1360,()=>{scene(t,1,{mound:0});x.save();x.translate(lerp(-300,0,ss(lt/1.6)),0);herd(t,{walk:lt<1.6,trunk:tr,calf:1});x.restore()});
  tape(lt<T11?'पूरा झुंड आया…':'ज़ोर-ज़ोर से चिंघाड़!',540,250,66,cl(lt/.25));if(lt>T10)lab('30+ मिनट',540,420,56,(lt-T10)/.35,'#FFD27A')}
function S6(lt,t){const kk=1+.05*ss(lt/4);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);scene(t,1,{mound:1});herd(t,{trunk:.1});x.restore();qmarks(lt,[[540,820,-.1]]);
  tape('कब्र क्यों?',540,250,76,cl(lt/.25));if(lt>R(14)-R(12))lab('जवाब: उसी चिंघाड़ में…',540,420,48,(lt-(R(14)-R(12)))/.35,'#FFD27A')}
function S7(lt,t){kb(lt,R(19)-R(16),1.06,1.0,540,1150,540,1180,()=>{scene(t,1,{mound:1});x.save();x.translate(lt*40,0);eleph(220,1730,1.45,t,{walk:1,flip:-1});eleph(-180,1700,1.1,t,{walk:1,flip:-1,col:'#6a6460',ph:2});x.restore()})}
function S8(lt,t){const T21=R(21)-R(19);kb(lt,R(22)-R(19),1.0,1.08,540,1150,540,1120,()=>{scene(t,0,{mound:0});herd(t,{walk:1})});
  tape(lt<R(20)-R(19)?'बच्चे बीमारी से मरे थे':'झुंड उन्हें नाली तक लाया',540,250,62,cl(lt/.25));if(lt>T21){x.save();x.globalAlpha=.8*ss((lt-T21)/.4)*(0.6+.4*Math.sin(t*5));x.strokeStyle='#FFD27A';x.lineWidth=6;x.strokeRect(20,1620,W-40,100);x.restore();lab('सिंचाई वाली नाली',540,1560,42,(lt-T21)/.35,'#FFD27A')}}
function S9(lt,t){const T25=R(25)-R(22);scene(t,0,{mound:ss(lt/2)});for(let i=0;i<3;i++){const px=[260,540,820][i];x.save();x.globalAlpha=.85;arrowL(px,1180,px+(540-px)*.5,1600,ss((lt-.3-i*.2)/.5),'#FFD27A',9);x.restore()}
  herd(t,{trunk:0});factCard('1','कई हाथी मिलकर मिट्टी डालें',540,430,(lt-(R(23)-R(22)))/.35,40);if(lt>T25)factCard('2','सिर पहले ढका — शायद बचाने को',540,540,(lt-T25)/.35,40);tape('पैर ऊपर क्यों?',540,250,70,cl(lt/.25))}
function S10(lt,t){const tr=.4+.6*ss((lt-.4)/.8);kb(lt,R(32)-R(27),1.0,1.1,540,1150,540,1100,()=>{scene(t,1,{mound:1});herd(t,{trunk:tr,calf:1});putLive(LV.w,lt,t,980,1500,520,1)});
  tape('और वो चिंघाड़…',540,250,70,cl(lt/.25));if(lt>R(29)-R(27))lab('शोक हो सकता है',540,420,54,(lt-(R(29)-R(27)))/.35,'#FFD27A');if(lt>R(30)-R(27))lab('जैसे हम रोते हैं',540,520,44,(lt-(R(30)-R(27)))/.35)}
function S11(lt,t){kb(lt,R(34)-R(32),1.0,1.06,540,1150,540,1120,()=>{scene(t,1,{mound:1});herd(t,{trunk:.15})});tape('हाथी भी अपनों को विदा करते हैं',540,250,58,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{scene(t,1,{mound:1});herd(t,{trunk:.2,calf:1});putLive(LV.w,9,t,980,1500,520,1)},{cmt:'गजराज',c:.4,s:2.0,loop:S1,end:TOTAL+.9-R(34)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'dip',d:.5},{at:R(5),f:S3,tr:'whip',d:.4},{at:R(7),f:S4,tr:'match',d:.5},{at:R(9),f:S5,tr:'push',d:.5},{at:R(12),f:S6,tr:'leak',d:.5},{at:R(16),f:S7,tr:'fade',d:.6},{at:R(19),f:S8,tr:'iris2',d:.6},{at:R(22),f:S9,tr:'whip',d:.4},{at:R(27),f:S10,tr:'dip',d:.6},{at:R(32),f:S11,tr:'fade',d:.5},{at:R(34),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'drone',.5);ev(.1,'hit',.5);ev(R(1),'boom',.55);ev(R(2)-.3,'whoosh',.4);ev(R(2),'tick',.4);ev(R(3),'tick',.4);ev(R(5)-.2,'whoosh',.4);ev(R(6),'hit',.6);ev(R(7)-.3,'whoosh',.35);ev(R(8),'wind',.35);
  ev(R(9)-.3,'whoosh',.35);ev(R(9)+.3,'rumble',.4);ev(R(11),'trumpet',.55);ev(R(12)-.3,'whoosh',.35);ev(R(13),'riser',.55);ev(R(14),'hit',.5);ev(R(16),'wind',.35);ev(R(19),'drone',.45);ev(R(22)-.2,'whoosh',.4);ev(R(23),'tick',.35);ev(R(25),'tick',.35);ev(R(27),'trumpet',.45);ev(R(29),'swell',.4);ev(R(32),'wind',.3);outroHumanEv(R(34),{c:.4})}
