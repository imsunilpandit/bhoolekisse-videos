var BIGF=1,CAPY=1420;
// 10 Barren Island volcano + goats — trend26. PALETTE: ocean cobalt + ash grey + lava orange. Signature: plate-subduction cutaway with magma rising into the island.
TONE={warm:'rgba(255,140,80,.10)',shadow:'rgba(10,20,50,.24)',k:1};CAPC=['#FF8A3D','#7FC8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[28];
KEYW=['ज्वालामुखी','धुआँ','राख','दस','हज़ार','बकरियाँ','बैरन','अड़तीस','आग','प्लेटों','बर्मा','मैग्मा','अठारह','मीठे','झरने'];
const GEO=person({female:1,skin:'#b88a62',top:'kurta',topCol:'#d86a2a',bottom:'pants',botCol:'#3a4a5a',hair:RH.bun('#14100c'),hairBack:RH.bunBack('#14100c'),shoe:'#2a2a2a'});
const SAIL=person({skin:'#8a5a3a',top:'kurta',topCol:'#e8e4da',bottom:'pants',botCol:'#1a2a4a',crown:railCap('#1a2a4a'),hair:RH.short('#14100c'),mous:'#14100c'});
const LV={};
function setup(){LV.g=LIVE(GEO,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.4)/.7)),t,1,.6));LV.gs=LIVE(GEO,(lt,t)=>idle({lsh:.2,rsh:.25,head:-.05},t,2,.6));LV.s=LIVE(SAIL,(lt,t)=>idle({lsh:.2,rsh:.3,head:.05},t,3,.6))}
function seaSky(t,night){skyV(night?['#141a2a','#3a2a3a','#8a4a3a']:['#5a7aa0','#9ab4c8','#e0d8c8']);}
function sea(t,top=1180){river(t,top,'#2a5a8a','#0e2a4a',6)}
function volcano(cx,by,s,t,ash=1,o={}){x.save();x.translate(cx,by);x.scale(s,s);
  for(let i=0;i<14;i++){const u=((t*.12+i/14)%1),r=60+u*260*ash,px=Math.sin(i*2.3+t*.3)*40*u+u*120,py=-520-u*900*ash;x.fillStyle=`rgba(${110-u*30},${105-u*30},${100-u*30},${.55*(1-u)})`;x.beginPath();x.arc(px,py,r,0,6.28);x.fill()}
  x.fillStyle='#4a3e38';x.beginPath();x.moveTo(-520,0);x.quadraticCurveTo(-200,-380,-90,-520);x.lineTo(90,-520);x.quadraticCurveTo(200,-380,520,0);x.closePath();x.fill();
  x.fillStyle='#5a7a42';x.beginPath();x.moveTo(-520,0);x.quadraticCurveTo(-380,-140,-260,-200);x.lineTo(-200,-120);x.quadraticCurveTo(-120,-40,-40,0);x.closePath();x.fill();
  const gl=.6+.4*Math.sin(t*3);x.fillStyle=`rgba(255,${110+60*gl},40,${.9})`;x.beginPath();x.ellipse(0,-520,90,18,0,0,6.28);x.fill();glowAt(0,-540,180,`rgba(255,120,40,${.35*gl})`);
  if(o.lava){x.strokeStyle='rgba(255,110,40,.85)';x.lineWidth=10;x.beginPath();x.moveTo(30,-515);x.quadraticCurveTo(140,-300,220,-60);x.stroke()}x.restore()}
function goat(cx,by,s,t,ph=0,flip=1,col='#e8e0d0'){x.save();x.translate(cx,by);x.scale(s*flip,s);const b=Math.sin(t*2+ph)*3;x.strokeStyle='#3a3028';x.lineWidth=7;[-34,-20,22,36].forEach((lx,i)=>{x.beginPath();x.moveTo(lx,-36);x.lineTo(lx+(i%2?3:-3),0);x.stroke()});
  x.fillStyle=col;x.beginPath();x.ellipse(0,-52,52,26,0,0,6.28);x.fill();x.save();x.translate(46,-70+b);x.rotate(-.3+Math.max(0,Math.sin(t*1.1+ph))*.9);x.fillStyle=col;x.beginPath();x.ellipse(18,0,22,14,.3,0,6.28);x.fill();x.strokeStyle='#5a4a3a';x.lineWidth=4;x.beginPath();x.moveTo(10,-10);x.quadraticCurveTo(0,-34,-14,-30);x.stroke();x.fillStyle='#222';x.beginPath();x.arc(24,-3,2.5,0,6.28);x.fill();x.restore();x.restore()}
function boat(cx,by,s,t){x.save();x.translate(cx,by+Math.sin(t*1.5)*6);x.scale(s,s);x.fillStyle='#e8e4da';x.beginPath();x.moveTo(-260,-60);x.lineTo(260,-60);x.lineTo(200,20);x.lineTo(-220,20);x.closePath();x.fill();x.fillStyle='#c83a2a';x.fillRect(-260,-70,520,14);x.fillStyle='#d8d4ca';x.fillRect(-80,-150,180,90);x.restore()}
function shore(){x.fillStyle='#8a7a5a';x.beginPath();x.moveTo(-200,H+200);x.lineTo(-200,1610);for(let i=0;i<=22;i++)x.lineTo(i*55-100,1600+Math.sin(i*1.3)*10);x.lineTo(W+200,H+200);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<=22;i++){x.fillRect(i*55-100,1596+Math.sin(i*1.3)*10,40,4)}}
function hull(cx,by,s,t){x.save();x.translate(cx,by+Math.sin(t*1.5)*6);x.scale(s,s);x.fillStyle='#e8e4da';x.beginPath();x.moveTo(-260,-60);x.lineTo(260,-60);x.lineTo(200,20);x.lineTo(-220,20);x.closePath();x.fill();x.fillStyle='#c83a2a';x.fillRect(-260,-70,520,14);x.restore()}
function S1(lt,t){kb(lt,R(2),1.15,1.0,540,900,540,960,()=>{seaSky(t,0);volcano(540,1200,1.05,t,1,{lava:1});sea(t)});tape('भारत का इकलौता…',540,250,72,cl(lt/.25));if(lt>R(1)-.3)lab('ज़िंदा ज्वालामुखी!',540,420,56,(lt-R(1)+.3)/.35,'#FF8A3D')}
function S2(lt,t){const T3=R(3)-R(2);seaSky(t,1);const a=1+.7*ss((lt-T3)/1.2);volcano(540,1250,.8,t,a);sea(t,1240);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=4;x.setLineDash([12,10]);x.beginPath();x.moveTo(140,820);x.lineTo(140,820-500*ss((lt-T3)/1.2));x.stroke();x.setLineDash([]);
  tape('पिछले साल इसकी राख…',540,250,66,cl(lt/.25));countTo(10000,' फ़ुट ऊपर',540,430,90,(lt-T3)/.8,'#FF8A3D')}
function S3(lt,t){const T5=R(5)-R(4),T6=R(6)-R(4);kb(lt,R(7)-R(4),1.0,1.1,540,1100,560,1060,()=>{seaSky(t,0);volcano(700,1250,.7,t,.7);x.fillStyle='#5e5a48';x.beginPath();x.moveTo(-200,1240);x.quadraticCurveTo(400,1180,1280,1300);x.lineTo(1280,H+400);x.lineTo(-200,H+400);x.closePath();x.fill();
  [[200,1500,1],[420,1540,-1],[640,1520,1],[860,1560,-1]].forEach(([gx,gy,f],i)=>{const a=ss((lt-T6+.4-i*.15)/.4);if(a>0){x.save();x.globalAlpha=a;goat(gx,gy+130,2.0,t,i,f,i%2?'#c8b8a0':'#e8e0d0');x.restore()}})});
  tape(lt<T6?'आग के टापू पर…':'बकरियाँ रहती हैं!',540,250,70,cl(lt/.25));if(lt>T5)lab('100+ साल से',540,420,52,(lt-T5)/.35,'#FF8A3D')}
function S4(lt,t){const T8=R(8)-R(7);x.fillStyle='#0e1a2a';x.fillRect(0,0,W,H);indiaMap(470,860,640,lt/.9,null);const ax=470-320+.99*640,ay=860-352+.78*704;
  for(let i=0;i<5;i++){x.fillStyle='#e8dcc0';x.beginPath();x.ellipse(ax+10+(i%2)*8,ay-60+i*34,6,13,0,0,6.28);x.fill()}const pb=[ax+12,ay+30],bi=[ax+120,ay-10];
  pinDrop(bi[0],bi[1],'बैरन आइलैंड',(lt-.3)/.6);if(lt>T8){const p=(lt-T8)/.6;pinDrop(pb[0],pb[1]+40,'',p);x.save();x.globalAlpha=ss(p);x.strokeStyle='#FF8A3D';x.lineWidth=4;x.setLineDash([10,8]);x.beginPath();x.moveTo(pb[0],pb[1]);x.lineTo(bi[0],bi[1]);x.stroke();x.restore();lab('पोर्ट ब्लेयर',pb[0]-60,pb[1]+110,36,p);countTo(138,' किलोमीटर',540,1260,70,(lt-T8)/.7,'#FF8A3D')}
  tape('अंडमान',540,250,80,cl(lt/.25))}
function S5(lt,t){const kk=1+.05*ss(lt/4);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);seaSky(t,1);volcano(540,1220,.9,t,1.1,{lava:1});sea(t,1210);shore();x.restore();qmarks(lt,[[820,800,.1]]);putLive(LV.gs,lt,t,180,1500,560,1);
  tape('समंदर के बीच… आग क्यों?',540,250,64,cl(lt/.25));if(lt>R(13)-R(9))lab('जवाब: दो प्लेटों की टक्कर',540,420,48,(lt-(R(13)-R(9)))/.35,'#FF8A3D')}
function S6(lt,t){kb(lt,R(19)-R(15),1.06,1.0,540,1000,540,1020,()=>{seaSky(t,0);volcano(760,1180,.55,t,.8);sea(t,1170);boat(500,1700,2.2,t);putLive(LV.g,lt,t,380,1430,520,1);putLive(LV.s,lt,t,620,1430,500,1);hull(500,1700,2.2,t)})}
function S7(lt,t){x.fillStyle='#0c1420';x.fillRect(0,0,W,H);const k=ss(lt/1.2);x.fillStyle='#2a5a8a';x.fillRect(-100,520,W+200,120);
  x.save();x.fillStyle='#6a5a4a';x.beginPath();x.moveTo(-100,640);x.lineTo(560,640);x.lineTo(900,1300);x.lineTo(820,1340);x.lineTo(480,700);x.lineTo(-100,700);x.closePath();x.fill();x.restore();
  x.fillStyle='#4a4e5a';x.beginPath();x.moveTo(560,640);x.lineTo(1180,640);x.lineTo(1180,1500);x.lineTo(900,1300);x.closePath();x.fill();volcano(800,640,.3,t,.6);
  const off=((t*30)%80);x.save();x.globalAlpha=k;for(let i=0;i<3;i++)arrowL(60+i*140+off,670,160+i*140+off,670,1,'#7FC8FF',8);arrowL(620+off*.5,760+off,700+off*.5,920+off,1,'#7FC8FF',8);x.restore();
  lab('भारत की प्लेट',230,780,40,lt/.4,'#7FC8FF');lab('बर्मा प्लेट',980,900,40,(lt-(R(20)-R(19)))/.4);
  const mp=(lt-(R(21)-R(19)))/.6;if(mp>0){for(let i=0;i<8;i++){const u=((t*.35+i/8)%1);const px=lerp(860,800,u)+Math.sin(i+t)*10,py=lerp(1260,660,u);x.fillStyle=`rgba(255,${120+80*u},40,${.85*ss(mp)})`;x.beginPath();x.arc(px,py,18-10*u,0,6.28);x.fill()}glowAt(860,1260,140,`rgba(255,110,30,${.6*ss(mp)})`);lab('मैग्मा',990,1240,40,mp,'#FF8A3D')}
  tape('समंदर के नीचे',540,250,72,cl(lt/.25))}
function S8(lt,t){const T24=R(24)-R(23),T26=R(26)-R(23);kb(lt,R(28)-R(23),1.0,1.08,540,1100,560,1080,()=>{seaSky(t,0);volcano(760,1230,.6,t,.7);x.fillStyle='#5e5a48';x.beginPath();x.moveTo(-200,1260);x.quadraticCurveTo(400,1200,1280,1320);x.lineTo(1280,H);x.lineTo(-200,H);x.closePath();x.fill();
  if(lt<T26){boat(240,1290,.6,t);for(let i=0;i<3;i++)goat(420+i*170,1560+i*14,1.4,t,i,i%2?-1:1,i%2?'#c8b8a0':'#e8e0d0')}else{x.fillStyle='rgba(120,200,255,.85)';for(let i=0;i<10;i++){const u=((t*.8+i/10)%1);x.beginPath();x.arc(300+Math.sin(i)*12,1300+u*220,7,0,6.28);x.fill()}x.fillStyle='#5a9ad8';x.beginPath();x.ellipse(300,1520,90,20,0,0,6.28);x.fill();goat(470,1560,1.5,t,2,-1);putLive(LV.g,lt,t,800,1500,560,1)}});
  tape(lt<T26?'और बकरियाँ?':'वैज्ञानिकों को मिले…',540,250,70,cl(lt/.25));factCard('1','1891 • जहाज़ से छोड़ी गईं',540,430,(lt-T24)/.35,40);if(lt>T26)factCard('2','मीठे पानी के 2 झरने',540,540,(lt-T26)/.35,40)}
function S9(lt,t){kb(lt,R(30)-R(28),1.0,1.06,540,1000,540,980,()=>{seaSky(t,0);volcano(540,1220,.95,t,1);sea(t,1210);boat(820,1440,.9,t);shore();putLive(LV.gs,lt,t,300,1430,500,1)});tape('भारत में ज़िंदा ज्वालामुखी!',540,250,64,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{seaSky(t,1);volcano(620,1220,.95,t,1,{lava:1});x.fillStyle='#5e5a48';x.fillRect(-100,1300,W+200,700);goat(840,1560,1.5,t,1,-1);goat(660,1590,1.3,t,3,1,'#c8b8a0');putLive(LV.gs,9,t,260,1500,600,1)},{cmt:'आग का टापू',c:.4,s:2.0,loop:S1,end:TOTAL+.9-R(30)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'match',d:.5},{at:R(4),f:S3,tr:'whip',d:.4},{at:R(7),f:S4,tr:'dip',d:.5},{at:R(9),f:S5,tr:'leak',d:.5},{at:R(15),f:S6,tr:'push',d:.5},{at:R(19),f:S7,tr:'iris2',d:.6},{at:R(23),f:S8,tr:'whip',d:.4},{at:R(28),f:S9,tr:'fade',d:.5},{at:R(30),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'rumble',.7);ev(.1,'boom',.6);ev(R(1),'fire',.5);ev(R(1),'hit',.6);ev(R(2)-.3,'whoosh',.4);ev(R(3),'boom',.6);ev(R(4)-.2,'whoosh',.4);ev(R(5),'hit',.5);ev(R(6),'hit',.6);ev(R(7)-.3,'whoosh',.4);ev(R(8),'tick',.4);
  ev(R(9)-.3,'whoosh',.4);ev(R(11),'riser',.6);ev(R(13),'hit',.6);ev(R(15),'wave',.4);ev(R(19),'drone',.5);ev(R(20),'rumble',.5);ev(R(21),'fire',.5);ev(R(22),'boom',.6);ev(R(23)-.2,'whoosh',.4);ev(R(24),'hit',.45);ev(R(26),'water',.5);ev(R(28)-.3,'whoosh',.3);outroHumanEv(R(30),{c:.4})}
