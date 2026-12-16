var BIGF=1,CAPY=1420;
// 13 Gommateshwara Bahubali, Shravanabelagola — trend26. PALETTE: granite pearl-grey + Deccan noon blue + creeper green. Signature: vines draw themselves up the legs (in the statue and in the legend).
TONE={warm:'rgba(255,225,170,.08)',shadow:'rgba(30,40,70,.20)',k:.9};CAPC=['#9BE07A','#FFD27A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[21],OUTRO=P[33];
KEYW=['सत्तावन','पत्थर','हज़ार','बेलें','श्रवणबेलगोला','बाहुबली','सीढ़ियाँ','चावुंडराय','साँप','भाई','भरत','ध्यान','साल','बाँबी','तपस्या'];
const BAHU=person({skin:'#b07a50',top:'bare',bottom:'dhoti',botCol:'#e8d8b0',border:'#b0802a',crown:mukut('#d8b030','#1a6a8a'),kundal:1,necklace:'#d4a017',armband:'#d4a017',hair:RH.short('#14100c')});
const BAHUt=person({skin:'#b07a50',top:'bare',bottom:'dhoti',botCol:'#e8d8b0',border:'#b0802a',hair:RH.short('#14100c')});
const BHAR=person({skin:'#a8714a',top:'bare',bottom:'dhoti',botCol:'#c8402a',border:'#e0b020',shawl:'#6a1a3a',crown:mukut('#e0b020','#b0182a'),kundal:1,necklace:'#d4a017',armband:'#d4a017',hair:RH.short('#0e0c10'),mous:'#0e0c10'});
const CHAV=person({skin:'#9a6a46',top:'kurta',topCol:'#7a2a1a',bottom:'dhoti',botCol:'#e8e0cc',crown:turban('#d8901e'),mous:'#1a1410',hair:RH.short('#14100c'),necklace:'#d4a017'});
const PIL=person({female:1,skin:'#b8865e',top:'blouse',topCol:'#e8e0d0',bottom:'saree',botCol:'#f0ece0',border:'#c8a040',pallu:'#f0ece0',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c')});
const PIL2=person({skin:'#a07450',top:'kurta',topCol:'#f0ece0',bottom:'dhoti',botCol:'#f0ece0',hair:RH.short('#14100c'),mous:'#14100c'});
const KAYO={lsh:.04,lel:0,rsh:.04,rel:0,head:0};
const LV={};
function setup(){LV.b=LIVE(BAHU,(lt,t)=>idle({rsh:.35,rel:-2.0,lsh:.35,lel:-2.0,head:.1},t,1,.6));LV.h=LIVE(BHAR,(lt,t)=>idle({lsh:.35,lel:-2.0,rsh:.35,rel:-2.0,head:-.1},t,2,.6));
  LV.bm=LIVE(BAHUt,(lt,t)=>idle(KAYO,t,3,.25));LV.c=LIVE(CHAV,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.5)/.6)),t,4,.6));
  LV.p=LIVE(PIL,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.7)),t,5,.6));LV.p2=LIVE(PIL2,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.6)/.7)),t,6,.6));
  LV.pw=LIVE(PIL2,(lt,t)=>idle({lhip:.15*Math.sin(t*4),rhip:-.15*Math.sin(t*4),lkn:.1+.1*Math.sin(t*4),head:-.1},t,7,.6))}
// ---- world ----
function deccan(t,dusk){x.fillStyle='#6a8ab0';x.fillRect(-1200,-1200,W+2400,H+2400);skyV(dusk?['#2a2a48','#6a4a6a','#d0806a','#f0c090']:['#3a6a9a','#7aa0c8','#c8dcec','#f0ecd8']);glowAt(820,520,400,dusk?'rgba(255,170,110,.4)':'rgba(255,250,220,.5)');cloudBank(t,360,'rgba(255,255,255,.22)',5,7)}
function hill(cx,by,s,steps){x.save();x.translate(cx,by);x.scale(s,s);const g=x.createLinearGradient(0,-520,0,0);g.addColorStop(0,'#8a8478');g.addColorStop(1,'#5a564c');x.fillStyle=g;x.beginPath();x.moveTo(-900,0);x.quadraticCurveTo(-420,-80,-200,-470);x.lineTo(200,-470);x.quadraticCurveTo(420,-80,900,0);x.closePath();x.fill();x.fillStyle='#5a564c';x.fillRect(-1600,-2,3200,1200);
  x.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<18;i++){x.beginPath();x.ellipse(-500+hash(i)*1000,-60-hash(i+3)*300,40+hash(i+1)*60,16,0,0,6.28);x.fill()}
  if(steps){x.strokeStyle='rgba(240,230,210,.75)';x.lineWidth=3;for(let i=0;i<34;i++){const k=i/34,y=-k*460,w=40-k*10;const xx=-260+k*240+Math.sin(k*9)*40;x.beginPath();x.moveTo(xx-w,y);x.lineTo(xx+w,y);x.stroke()}}
  x.fillStyle='#c8bca8';x.fillRect(-170,-500,340,34);x.restore()}
// original respectful kayotsarga statue in granite (simple smooth form, no anatomical detail)
function statue(cx,by,h,t,o={}){const u=h/8.2;x.save();x.translate(cx,by);const g=x.createLinearGradient(-u*1.6,0,u*1.6,0);g.addColorStop(0,'#d8d2c4');g.addColorStop(.55,'#b8b0a0');g.addColorStop(1,'#8a8476');x.fillStyle=g;
  // legs
  x.beginPath();x.moveTo(-u*.75,0);x.lineTo(-u*.55,-u*3.6);x.lineTo(u*.55,-u*3.6);x.lineTo(u*.75,0);x.lineTo(u*.18,0);x.lineTo(0,-u*2.6);x.lineTo(-u*.18,0);x.closePath();x.fill();
  // torso + long arms
  x.beginPath();x.moveTo(-u*.62,-u*3.5);x.quadraticCurveTo(-u*.9,-u*5,-u*1.2,-u*6.2);x.lineTo(u*1.2,-u*6.2);x.quadraticCurveTo(u*.9,-u*5,u*.62,-u*3.5);x.closePath();x.fill();
  for(const sd of[-1,1]){x.beginPath();x.moveTo(sd*u*1.2,-u*6.15);x.quadraticCurveTo(sd*u*1.55,-u*4.6,sd*u*1.25,-u*3.1);x.lineTo(sd*u*1.0,-u*3.1);x.quadraticCurveTo(sd*u*1.25,-u*4.6,sd*u*.95,-u*6.0);x.closePath();x.fill();x.beginPath();x.ellipse(sd*u*1.12,-u*3.0,u*.18,u*.28,0,0,6.28);x.fill()}
  // neck, head, long ears, curls
  x.fillRect(-u*.28,-u*6.6,u*.56,u*.5);x.beginPath();x.ellipse(0,-u*7.1,u*.55,u*.68,0,0,6.28);x.fill();x.beginPath();x.ellipse(-u*.58,-u*6.95,u*.12,u*.42,0,0,6.28);x.ellipse(u*.58,-u*6.95,u*.12,u*.42,0,0,6.28);x.fill();
  x.fillStyle='#7a7466';for(let i=0;i<16;i++){const a=Math.PI+i/15*Math.PI;x.beginPath();x.arc(Math.cos(a)*u*.5,-u*7.15+Math.sin(a)*u*.62,u*.08,0,6.28);x.fill()}
  x.strokeStyle='#5a5448';x.lineWidth=Math.max(1.5,u*.03);x.beginPath();x.moveTo(-u*.24,-u*7.1);x.quadraticCurveTo(-u*.14,-u*7.16,-u*.06,-u*7.1);x.moveTo(u*.06,-u*7.1);x.quadraticCurveTo(u*.14,-u*7.16,u*.24,-u*7.1);x.stroke();x.beginPath();x.moveTo(-u*.1,-u*6.72);x.quadraticCurveTo(0,-u*6.66,u*.1,-u*6.72);x.stroke();
  // vines (draw-on)
  const vv=o.vines??1;if(vv>0)vineOn(u,vv,t);if(o.hill_ant)antHill(u*1.6,0,u*1.1,o.hill_ant);if(o.snake)snakeAt(-u*1.7,0,u*.9,o.snake,t);x.restore()}
function vineOn(u,p,t){x.save();x.strokeStyle='#3f7a3a';x.lineWidth=Math.max(2,u*.06);for(const sd of[-1,1]){x.beginPath();const n=Math.floor(60*p);for(let i=0;i<=n;i++){const k=i/60,y=-k*u*6,xx=sd*(u*.55+Math.sin(k*18+sd)*u*.25)*(k<.6?1:1.8);i?x.lineTo(xx,y):x.moveTo(xx,y)}x.stroke();
  for(let i=0;i<n;i+=5){const k=i/60,y=-k*u*6,xx=sd*(u*.55+Math.sin(k*18+sd)*u*.25)*(k<.6?1:1.8);x.fillStyle=i%10?'#4f9a44':'#6ab858';x.beginPath();x.ellipse(xx+sd*u*.1,y,u*.12,u*.06,sd*.6+Math.sin(t+i)*.1,0,6.28);x.fill()}}x.restore()}
function antHill(cx,by,w,p){x.save();x.globalAlpha=ss(p*2);x.fillStyle='#a8845a';x.beginPath();x.moveTo(cx-w/2,by);x.quadraticCurveTo(cx-w*.2,by-w*1.1*ss(p),cx,by-w*1.2*ss(p));x.quadraticCurveTo(cx+w*.2,by-w*1.1*ss(p),cx+w/2,by);x.closePath();x.fill();x.fillStyle='#5a4428';x.beginPath();x.ellipse(cx,by-w*.5*ss(p),w*.08,w*.05,0,0,6.28);x.fill();x.restore()}
function snakeAt(cx,by,w,p,t){x.save();x.globalAlpha=ss(p*2);x.strokeStyle='#4a5a2a';x.lineWidth=w*.12;x.lineCap='round';x.beginPath();for(let i=0;i<=30;i++){const k=i/30;x.lineTo(cx+k*w*.6+Math.sin(k*9+t*2)*w*.08,by-k*w*1.0)}x.stroke();x.fillStyle='#4a5a2a';x.beginPath();x.ellipse(cx+w*.62,by-w*1.02,w*.14,w*.1,0,0,6.28);x.fill();x.restore()}
function forest(t){x.fillStyle='#2a3a24';x.fillRect(-1200,-1200,W+2400,H+2400);skyV(['#1c2a22','#3a5a3a','#7a9a6a','#c8d0a0']);pineForest(1180,'#24402a',26,5,.9);pineForest(1300,'#1a3020',22,9,1.1);x.fillStyle='#4a5a34';x.fillRect(-1200,1380,W+2400,2000)}
function ground(col='#8a8070'){x.fillStyle=col;x.fillRect(-1200,1380,W+2400,2000);x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<9;i++)x.fillRect(-1200,1400+i*70,W+2400,3)}
// ---- scenes ----
function S1(lt,t){kb(lt,R(3),1.0,1.08,540,880,540,820,()=>{deccan(t);ground('#9a9282');statue(540,1380,1080,t,{vines:1});putLive(LV.p2,lt,t,880,1500,250,1)});
  countTo(57,' फ़ुट',540,420,110,lt/1.9);if(lt>R(2)-.1){const p=(lt-R(2)+.1)/.4;x.save();x.globalAlpha=ss(p);x.setLineDash([16,12]);x.strokeStyle=CAPC[1];x.lineWidth=5;x.strokeRect(330,250+90,420,1060);x.setLineDash([]);x.restore();lab('एक ही पत्थर!',540,1240,50,p,'#FFD27A')}
  tape(lt<R(2)?'एक मूर्ति…':'पूरी एक पत्थर की',540,250,70,cl(lt/.25))}
function S2(lt,t){kb(lt,R(5)-R(3),1.25,1.0,540,780,540,900,()=>{deccan(t,0);hill(540,1500,1.0,1);statue(540,1035,460,t,{vines:1})});countTo(1000,' साल',540,480,96,lt/1.2);tape('पहाड़ की चोटी पर',540,250,70,cl(lt/.25))}
function S3(lt,t){x.fillStyle='#1c1e22';x.fillRect(0,0,W,H);glowAt(540,900,700,'rgba(255,240,210,.25)');x.save();x.translate(0,-2050);statue(540,3500,3000,t,{vines:ss(lt/1.8)});x.restore();ground('#7a7466');tape('पैरों पर… बेलें!',540,250,72,cl(lt/.25))}
function S4(lt,t){const T8=R(8)-R(7);deccan(t,1);x.fillStyle='rgba(14,14,20,.35)';x.fillRect(0,0,W,H);
  if(lt<T8+.2){indiaMap(540,860,620,lt/1.0,[.36,.80],'श्रवणबेलगोला • कर्नाटक');tape('श्रवणबेलगोला',540,250,74,cl(lt/.25))}
  else{const l=lt-T8;kb(l,3,1.0,1.08,540,900,540,860,()=>{deccan(t,1);ground('#8a8070');statue(540,1380,1000,t,{vines:1});putLive(LV.p,l,t,180,1500,420,1)});tape(l<R(9)-R(8)?'भगवान बाहुबली':'गोम्मटेश्वर',540,250,72,cl(l/.25))}}
function S5(lt,t){const T=R(11)-R(10);kb(lt,R(12)-R(10),1.0,1.12,520,1000,560,900,()=>{deccan(t);hill(540,1560,1.0,1);statue(540,1095,440,t,{vines:1});const k=ss(lt/(R(12)-R(10)));putLive(LV.pw,lt,t,300+k*120,1480-k*240,300,1)});countTo(614,' सीढ़ियाँ',540,480,90,lt/T);tape('चढ़ाई',540,250,70,cl(lt/.25))}
function S6(lt,t){kb(lt,R(14)-R(12),1.0,1.06,540,1000,560,980,()=>{deccan(t,1);ground('#8a8070');statue(620,1380,980,t,{vines:0});x.strokeStyle='#7a5a32';x.lineWidth=7;for(let i=0;i<4;i++){x.beginPath();x.moveTo(420+i*130,1380);x.lineTo(420+i*130,450);x.stroke()}for(let j=1;j<7;j++){x.beginPath();x.moveTo(400,1380-j*140);x.lineTo(830,1380-j*140);x.stroke()}putLive(LV.c,lt,t,230,1500,640,1)});
  tape('लगभग 981 ई.',540,250,72,cl(lt/.25));lab('सेनापति चावुंडराय',540,420,46,(lt-(R(13)-R(12)))/.35,'#FFD27A')}
function S7(lt,t){kb(lt,R(18)-R(14),1.0,1.12,540,1100,540,1250,()=>{x.fillStyle='#1c1e22';x.fillRect(-500,-500,W+1000,H+1000);glowAt(540,1000,700,'rgba(255,240,210,.22)');x.save();x.translate(0,-1250);statue(540,2640,2200,t,{vines:1,snake:ss((lt-(R(15)-R(14)))/.6),hill_ant:.6});x.restore();ground('#7a7466')});
  qmarks(lt,[[540,600,-.1]]);tape('बेलें और साँप… क्यों?',540,250,66,cl(lt/.25));if(lt>R(16)-R(14))lab('जवाब: एक भाई से युद्ध…',540,420,46,(lt-(R(16)-R(14)))/.35)}
function S8(lt,t){kb(lt,R(21)-R(18),1.06,1.0,540,1000,540,1000,()=>{deccan(t,1);ground('#8a8070');statue(540,1300,760,t,{vines:1});putLive(LV.p,lt,t,300,1500,620,1);putLive(LV.p2,lt,t,780,1500,640,1)})}
function S9(lt,t){const T=R(23)-R(21);x.fillStyle='#3a2a20';x.fillRect(0,0,W,H);skyV(['#3a2a28','#8a5a3a','#d8a060','#e8c890']);x.fillStyle='#8a6a44';x.fillRect(-200,1360,W+400,700);motes(t,40,'rgba(220,180,120,');
  putLive(LV.b,lt,t,290,1500,720,1);putLive(LV.h,lt,t,800,1500,720,1);lab('बाहुबली',290,600,42,lt/.4);lab('भरत',800,600,42,(lt-.3)/.4,'#FFD27A');tape(lt<T?'भाई से युद्ध':'…और जीत गए',540,250,72,cl(lt/.25));if(lt>T)lab('विजय',330,700,46,(lt-T)/.35,'#9BE07A')}
function S10(lt,t){const T=R(26)-R(24);kb(lt,R(27)-R(24),1.0,1.1,540,1000,540,960,()=>{forest(t);putLive(lt<T*.6?LV.b:LV.bm,lt,t,540,1500,820,1)});
  if(lt<T*.8){const p=ss(lt/(T*.8));x.save();x.globalAlpha=1-p;x.translate(540+p*160,560+p*820);x.rotate(p*2);x.fillStyle='#e0b020';x.beginPath();x.moveTo(-40,0);x.lineTo(-30,-50);x.lineTo(0,-20);x.lineTo(30,-50);x.lineTo(40,0);x.closePath();x.fill();x.restore()}
  tape(lt<R(25)-R(24)?'मन बदला…':(lt<T?'राज्य छोड़ा':'खड़े-खड़े ध्यान'),540,250,70,cl(lt/.25))}
function S11(lt,t){const T=R(31)-R(27);const k=ss(lt/T);kb(lt,T,1.0,1.08,540,1000,540,1040,()=>{forest(t);putLive(LV.bm,lt,t,540,1500,820,1);const fh=820*1.7*.92;x.save();x.translate(540,1770);vineOn(fh/8.2*.75,k,t);x.restore();antHill(780,1770,180,ss((lt-(R(30)-R(27)))/.8))});
  countTo(365,' दिन',540,480,96,lt/(R(29)-R(27)));tape(lt<R(28)-R(27)?'पूरा एक साल…':'बिना हिले!',540,250,70,cl(lt/.25));if(lt>R(30)-R(27))lab('पैरों के पास बाँबी',540,620,42,(lt-(R(30)-R(27)))/.35,'#FFD27A')}
function S12(lt,t){kb(lt,R(33)-R(31),1.15,1.0,540,1000,540,960,()=>{deccan(t,1);ground('#8a8070');statue(540,1380,1060,t,{vines:1,hill_ant:1})});factCard('✓','तपस्या की निशानी',540,560,(lt-.3)/.4,42);tape('मूर्ति की बेलें',540,250,70,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{deccan(t,1);ground('#8a8070');statue(540,1380,780,t,{vines:1,hill_ant:1});putLive(LV.p,9,t,190,1500,560,1);putLive(LV.p2,9,t,890,1500,580,1)},{cmt:'जय जिनेंद्र',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(33)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'match',d:.5},{at:R(5),f:S3,tr:'push',d:.5},{at:R(7),f:S4,tr:'leak',d:.5},{at:R(10),f:S5,tr:'whip',d:.4},{at:R(12),f:S6,tr:'fade',d:.5},{at:R(14),f:S7,tr:'iris2',d:.6},{at:R(18),f:S8,tr:'dip',d:.6},{at:R(21),f:S9,tr:'leak',d:.5},{at:R(24),f:S10,tr:'push',d:.5},{at:R(27),f:S11,tr:'whip',d:.4},{at:R(31),f:S12,tr:'match',d:.5},{at:R(33),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'drone',.5);ev(.1,'hit',.6);ev(R(2),'hit',.7);ev(R(3)-.3,'whoosh',.4);ev(R(3),'wind',.4);ev(R(4),'boom',.45);ev(R(5)-.3,'whoosh',.4);ev(R(6),'hit',.6);ev(R(7)-.3,'whoosh',.35);ev(R(8),'bell',.45);ev(R(10)-.2,'whoosh',.4);ev(R(11),'tick',.4);
  ev(R(12),'stone',.4);ev(R(13),'hit',.5);ev(R(14),'riser',.5);ev(R(15),'hit',.6);ev(R(16),'boom',.4);ev(R(18),'bell',.35);ev(R(21)-.3,'whoosh',.4);ev(R(22),'rumble',.5);ev(R(23),'hit',.6);ev(R(24),'swell',.4);ev(R(26),'bell',.4);ev(R(27)-.2,'whoosh',.4);ev(R(28),'hit',.55);ev(R(30),'tick',.4);ev(R(31),'shankh',.35);outroHumanEv(R(33),{c:.5})}
