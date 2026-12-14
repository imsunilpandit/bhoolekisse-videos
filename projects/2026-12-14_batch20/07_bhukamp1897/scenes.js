var BIGF=1,CAPY=1420;
// 07 Great Assam/Shillong earthquake 1897 — trend26. PALETTE: monsoon-green Khasi hills + slate grey + molten-red fault glow. Signature: plateau cross-section that pops up "like a lid".
TONE={warm:'rgba(150,190,170,.10)',shadow:'rgba(20,30,40,.22)',k:1};CAPC=['#FFB347','#9BE7C4'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[17],OUTRO=P[25];
KEYW=['भूकंप','पत्थर,','हवा','ग्यारह','दिल्ली','शिलांग','पैंतालीस','दरार','ढक्कन','गुरुत्व','उछला!','उछला?'];
const MAN=person({skin:'#b88a62',top:'kurta',topCol:'#e8e0d0',bottom:'dhoti',botCol:'#d8d0c0',shawl:'#8a2a24',hair:RH.short('#14100c'),u:150});
const WOM=person({female:1,skin:'#c49470',top:'blouse',topCol:'#6a1a2a',bottom:'saree',botCol:'#7a2a3a',border:'#d8b060',pallu:'#a04050',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),necklace:'#c8a040'});
const LV={};
function setup(){LV.m=LIVE(MAN,(lt,t)=>idle({rsh:.22,rel:.1,lsh:.18,lel:.05,head:-.1},t,1,.6));LV.w=LIVE(WOM,(lt,t)=>idle({lsh:.4,lel:-1.6,rsh:.4,rel:-1.6,head:-.12},t,2,.6));
  LV.mq=LIVE(MAN,(lt,t)=>idle({lsh:.3,lel:-1.9,rsh:.6,rel:-2.4,head:.1},t,3,.6))}
const SH=(t,a)=>a*(Math.sin(t*37)*.6+Math.sin(t*53)*.4);
function hills(t,k=0){skyV(['#5a6a72','#8a9aa0','#c8d0c8']);mist(t,520,.22);ridge(820,160,2,'#5a7a68',2,t);mist(t,820,.25);ridge(1040,150,4,'#3e604c',4,t);pineForest(1100,'#244232',22,5,.7)}
function village(t,shake){x.save();x.translate(SH(t,shake),SH(t+1,shake*.6));for(let i=0;i<4;i++)hut(170+i*250,1300,.85,'#b89a74','#5a4a3a');x.restore();x.fillStyle='#4a6a3e';x.fillRect(-200,1300,W+400,800);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(-200,1300,W+400,8)}
function rocks(lt,n,cx,cy,spread,seed=1){for(let i=0;i<n;i++){const u=lt-hash(i+seed)*.4;if(u<0)continue;const vx=(hash(i+seed*3)-.5)*spread,vy=-(520+hash(i+seed*5)*420),g=900;const px=cx+vx*u,py=cy+vy*u+.5*g*u*u;if(py>cy+30)continue;const r=8+hash(i+seed*7)*18;
  x.save();x.translate(px,py);x.rotate(u*6+i);x.fillStyle=i%3?'#6a6258':'#8a8070';x.beginPath();x.moveTo(-r,-r*.4);x.lineTo(-r*.2,-r);x.lineTo(r,-r*.5);x.lineTo(r*.7,r*.7);x.lineTo(-r*.6,r*.8);x.closePath();x.fill();x.restore()}}
function plateau(cx,by,w,lift,tilt=0){x.save();x.translate(cx,by-lift);x.rotate(tilt);const h=260;x.fillStyle='#7a6248';x.fillRect(-w/2,-h,w,h);x.fillStyle='#8e7656';for(let i=0;i<5;i++)x.fillRect(-w/2,-h+i*52,w,4);x.fillStyle='#4e7a3e';x.fillRect(-w/2,-h-26,w,30);
  for(let i=0;i<6;i++){x.fillStyle='#2e5a32';x.beginPath();x.moveTo(-w/2+40+i*w/6,-h-26);x.lineTo(-w/2+60+i*w/6,-h-90);x.lineTo(-w/2+80+i*w/6,-h-26);x.closePath();x.fill()}x.restore()}
function strata(y0){const c=['#6a5440','#5a4634','#4a3828','#3a2a1e','#2a1e16'];c.forEach((col,i)=>{x.fillStyle=col;x.fillRect(-200,y0+i*140,W+400,140)})}
// ---- scenes ----
function S1(lt,t){const sh=8*ss(lt/.3);kb(lt,R(3),1.1,1.0,540,1000,540,1020,()=>{x.save();x.translate(SH(t,sh),SH(t+2,sh*.7));hills(t);x.restore();village(t,sh*1.4);if(lt>R(1)-.2)rocks(lt-R(1)+.2,26,540,1300,900,3);if(lt>R(2))rocks(lt-R(2),18,700,1300,700,9);putLive(LV.mq,lt,t,230,1500,620,1);putLive(LV.w,lt,t,860,1500,580,1)});
  tape(lt<R(1)?'एक भूकंप…':'पत्थर हवा में उछले!',540,250,74,cl(lt/.25))}
function S2(lt,t){const T4=R(4)-R(3);const lift=220*ss((lt-T4)/1.2);skyV(['#6a7a82','#9aa8a8']);strata(1500);x.fillStyle='#4e7a3e';x.fillRect(-200,1470,W+400,30);
  plateau(560,1500,700,lift);x.save();x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=4;x.setLineDash([12,10]);x.beginPath();x.moveTo(140,1240);x.lineTo(140,1240-lift);x.stroke();x.setLineDash([]);x.restore();
  if(lift>2){x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.moveTo(140,1240-lift-14);x.lineTo(126,1240-lift+8);x.lineTo(154,1240-lift+8);x.closePath();x.fill()}
  countTo(11,' मीटर ऊपर',540,520,96,(lt-T4)/.9);tape('पूरा पठार…',540,250,74,cl(lt/.25))}
function S3(lt,t){x.fillStyle='#141a1c';x.fillRect(0,0,W,H);const cx=540,cy=880,w=760,h=w*1.1;indiaMap(cx,cy,w,1,null);const sx=cx-w/2+.80*w,sy=cy-h/2+.31*h,dx=cx-w/2+.38*w,dy=cy-h/2+.22*h;
  for(let i=0;i<4;i++){const r=((Math.max(0,lt)*420+i*170)%900);x.strokeStyle=`rgba(255,120,60,${.7*(1-r/900)})`;x.lineWidth=6;x.beginPath();x.arc(sx,sy,r,0,6.28);x.stroke()}
  pinDrop(sx,sy,'शिलांग',lt/.5);const dp=(lt-(R(6)-R(5)))/.4;if(dp>0){pinDrop(dx,dy,'दिल्ली',dp);x.save();x.globalAlpha=ss(dp);x.strokeStyle='#FFB347';x.lineWidth=5;x.setLineDash([14,10]);x.beginPath();x.moveTo(sx,sy-40);x.quadraticCurveTo((sx+dx)/2,sy-260,dx,dy-40);x.stroke();x.restore()}
  tape('झटके… दिल्ली तक!',540,250,72,cl(lt/.25))}
function S4(lt,t){const T8=R(8)-R(7);if(lt<T8+.2){x.fillStyle='#1a2226';x.fillRect(0,0,W,H);indiaMap(540,880,700,lt/1.0,[.80,.31],'शिलांग पठार • मेघालय');tape('मेघालय',540,250,80,cl(lt/.25))}
  else{const l=lt-T8;kb(l,4,1.0,1.08,540,1000,540,960,()=>{hills(t);village(t,0);putLive(LV.m,l,t,320,1500,620,1);putLive(LV.w,l,t,760,1500,580,1)});tape('शिलांग पठार',540,250,72,cl(l/.25));factCard('1','12 जून 1897',540,440,(l-(R(8)-R(7)-T8))/.35,48)}}
function S5(lt,t){const kk=1+.06*ss(lt/3.5);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);skyV(['#5a6a72','#9aa8a8']);strata(1500);x.fillStyle='#4e7a3e';x.fillRect(-200,1470,W+400,30);plateau(560,1500,700,220+8*Math.sin(t*3));x.restore();
  putLive(LV.mq,lt,t,800,1500,560,1);qmarks(lt,[[560,900,-.1]]);tape('एक पल में… क्यों?',540,250,72,cl(lt/.25));if(lt>R(12)-R(10))lab('जवाब: 45 किलोमीटर नीचे…',540,420,46,(lt-(R(12)-R(10)))/.35,'#FFB347')}
function S6(lt,t){kb(lt,R(17)-R(14),1.06,1.0,540,980,540,1000,()=>{hills(t);x.fillStyle='#4a6a3e';x.fillRect(-200,1300,W+400,800);putLive(LV.m,lt,t,380,1500,640,1);putLive(LV.w,lt,t,720,1500,600,1)})}
function S7(lt,t){x.fillStyle='#1c2428';x.fillRect(0,0,W,H);const y0=700;skyV(['#2a3438','#3a484c'],0,y0);strata(y0);x.fillStyle='#4e7a3e';x.fillRect(-200,y0-24,W+400,28);
  x.fillStyle='#8a7050';x.fillRect(320,y0-200,500,200);x.fillStyle='#4e7a3e';x.fillRect(320,y0-220,500,24);lab('पठार',570,y0-280,40,lt/.4);
  const pa=ss(lt/1);for(let i=0;i<3;i++){const ax=80+i*60+((t*60)%60);x.save();x.globalAlpha=pa;arrowL(ax-40,1200+i*60,ax+180,1150+i*60,1,'#FFB347',10);x.restore()}lab('भारत की प्लेट →',260,1100,40,(lt-.3)/.4,'#FFB347');
  const sq=(lt-(R(18)-R(17)))/.5;if(sq>0){x.save();x.globalAlpha=ss(sq);arrowL(150,y0-100,300,y0-100,1,'#ff6a4a',10);arrowL(990,y0-100,840,y0-100,1,'#ff6a4a',10);x.restore();lab('दबाव',570,y0-360,40,sq,'#ff8a6a')}
  const fp=(lt-(R(19)-R(17)))/.6;if(fp>0){x.save();x.globalAlpha=ss(fp)*(.7+.3*Math.sin(t*6));x.strokeStyle='#ff4a2a';x.shadowColor='#ff4a2a';x.shadowBlur=24;x.lineWidth=8;x.setLineDash([22,12]);x.beginPath();x.moveTo(300,y0+40);x.lineTo(420,1240);x.stroke();x.restore();lab('छिपी दरार • ~45 km नीचे',560,1240,40,fp,'#ff8a6a')}
  tape('ज़मीन के नीचे',540,250,72,cl(lt/.25))}
function S8(lt,t){const T22=R(22)-R(20),T23=R(23)-R(20);const pop=ss((lt-T22+.4)/.5),lift=200*pop,tilt=-.08*pop;skyV(['#5a6a72','#9aa8a8']);strata(1500);x.fillStyle='#4e7a3e';x.fillRect(-200,1470,W+400,30);
  const sh=lt>T22-.5&&lt<T22+1.5?10:2;x.save();x.translate(SH(t,sh),SH(t+3,sh));plateau(600,1500,640,lift,tilt);x.restore();
  x.save();x.globalAlpha=.8;x.strokeStyle='#ff4a2a';x.lineWidth=7;x.beginPath();x.moveTo(280,1500);x.lineTo(240,1900);x.stroke();x.restore();if(lt>T22-.3)rocks(lt-T22+.3,30,600,1240-lift,1000,11);
  tape(lt<T22?'दरार खिसकी…':'ढक्कन की तरह उछला!',540,250,70,cl(lt/.25));if(lt>T23){factCard('!','नीचे का धक्का > गुरुत्व (1g)',540,440,(lt-T23)/.35,40);lab('इसलिए पत्थर हवा में उड़े',540,560,40,(lt-(R(24)-R(20)))/.35,'#FFB347')}}
function S9(lt,t){kb(lt,R(25+1)-R(25),1.0,1.06,540,1000,540,980,()=>{hills(t);village(t,0);putLive(LV.m,lt,t,320,1500,620,1);putLive(LV.w,lt,t,760,1500,580,1)});tape('भारत के सबसे बड़े भूकंपों में से एक',540,250,56,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{hills(t);village(t,0);putLive(LV.m,9,t,320,1500,620,1);putLive(LV.w,9,t,760,1500,580,1)},{cmt:'धरती माँ',c:.4,s:2.0,loop:S1,end:TOTAL+.9-R(27)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'match',d:.5},{at:R(5),f:S3,tr:'whip',d:.4},{at:R(7),f:S4,tr:'dip',d:.5},{at:R(10),f:S5,tr:'push',d:.5},{at:R(14),f:S6,tr:'leak',d:.5},{at:R(17),f:S7,tr:'iris2',d:.6},{at:R(20),f:S8,tr:'whip',d:.4},{at:R(25),f:S9,tr:'fade',d:.5},{at:R(27),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'rumble',.8);ev(.1,'boom',.7);ev(R(1),'hit',.6);ev(R(2),'boom',.6);ev(R(3)-.3,'whoosh',.4);ev(R(4),'rumble',.6);ev(R(4)+.2,'hit',.6);ev(R(5)-.2,'whoosh',.4);ev(R(5),'thunder',.4);ev(R(6),'hit',.6);ev(R(7)-.3,'whoosh',.35);ev(R(8),'tick',.4);
  ev(R(10)-.3,'whoosh',.4);ev(R(11),'riser',.6);ev(R(12),'hit',.55);ev(R(14),'wind',.35);ev(R(17),'drone',.5);ev(R(18),'rumble',.4);ev(R(19),'zap',.35);ev(R(20)-.2,'whoosh',.4);ev(R(21),'riser',.6);ev(R(22),'boom',.8);ev(R(23),'hit',.5);ev(R(24),'rumble',.5);ev(R(25)-.3,'whoosh',.3);outroHumanEv(R(27),{c:.4})}
