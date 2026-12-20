var BIGF=1,CAPY=1420;
// 04 Bhojeshwar, Bhojpur — the unfinished temple, the giant linga and the earthen ramp — trend26. PALETTE: Malwa sandstone buff + basalt grey linga + blueprint cyan on rock. Signature: the ramp line that draws itself up to the sanctum; cyan plan lines on stone.
TONE={warm:'rgba(255,175,95,.11)',shadow:'rgba(30,40,60,.22)',k:1};CAPC=['#FFC94A','#7FD8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[16],OUTRO=P[33];
KEYW=['शिवलिंग,','चालीस','फ़ुट','हज़ार','अधूरा','ढलान,','ढलान','नक्शा','खुदा','भोजपुर','भोजेश्वर','अट्ठाईस','ग्यारहवीं','भोज','भारी','पत्थर,','पीछे','तीन','सौ','विशाल','खिसकाकर','नक्शे','ब्लूप्रिंट।','अचानक','पक्का'];
const BHOJ=person({skin:'#c08a5a',top:'kurta',topCol:'#7a1a3a',bottom:'dhoti',botCol:'#f0e0c0',border:'#e0b020',crown:mukut('#e0b020','#1a6a8a'),mous:'#1a1008',hair:RH.short('#1a1008'),necklace:'#d4a017',kundal:1,shawl:'#e0a020',tilak:'#c8201e'});
const hamProp=(g,L,R,u)=>{const x0=R.wx,y0=R.wy;g.save();g.strokeStyle='#6a4a2a';g.lineWidth=u*.07;g.lineCap='round';g.beginPath();g.moveTo(x0,y0+u*.1);g.lineTo(x0+u*.05,y0-u*.6);g.stroke();g.fillStyle='#5a5a62';g.fillRect(x0-u*.2,y0-u*.78,u*.5,u*.2);g.restore()};
const ARCH=person({skin:'#9a6a44',top:'kurta',topCol:'#e8dcc0',bottom:'dhoti',botCol:'#e8dcc0',crown:turban('#d8a020'),beard:'#e8e4dc',mous:'#e8e4dc',hair:RH.short('#e8e4dc'),tilak:'#c8201e',prop:hamProp});
const MAS=person({skin:'#7a4e30',top:'bare',bottom:'dhoti',botCol:'#d8ccb0',border:'#8a5a2a',crown:turban('#e8e0d0'),mous:'#120e0c',hair:RH.short('#120e0c'),waist:'#8a3a1a'});
const MAS2=person({skin:'#8a5a38',top:'bare',bottom:'dhoti',botCol:'#c8b898',border:'#6a4a2a',crown:turban('#c8501e'),hair:RH.short('#120e0c'),waist:'#2a5a8a'});
const VIS=person({female:1,skin:'#a87450',top:'blouse',topCol:'#1e7a6a',bottom:'saree',botCol:'#e8a020',border:'#c8201e',pallu:'#1e7a6a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',bangle:'#c8302a'});
const PULL=(t,s=0)=>({lsh:.45+.08*Math.sin(t*3+s),lel:-.95,rsh:.45+.08*Math.sin(t*3+s+1),rel:-.95,lean:.07,lhip:.12,rhip:-.06,lkn:.2,rkn:.05,head:.1});
const LV={};
function setup(){LV.r=LIVE(BHOJ,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,1,.5));LV.rs=LIVE(BHOJ,(lt,t)=>idle({rsh:.2,rel:.1,lsh:.2,lel:.1,head:.06},t,2,.5));LV.rn=LIVE(BHOJ,(lt,t)=>idle(POSE.namaste,t,13,.5));LV.rq=LIVE(BHOJ,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,3,.5));
  LV.a=LIVE(ARCH,(lt,t)=>idle({rsh:.9+.25*Math.max(0,Math.sin(t*5)),rel:-1.2,lsh:.15,lel:.1,head:.12},t,4,.5));LV.an=LIVE(ARCH,(lt,t)=>idle({rsh:.3,rel:-.4,lsh:.15,lel:.1},t,5,.5));
  LV.m=LIVE(MAS,(lt,t)=>idle(PULL(t),t,6,.5));LV.m2=LIVE(MAS2,(lt,t)=>idle(PULL(t,1.3),t,7,.5));LV.mq=LIVE(MAS,(lt,t)=>idle({head:-.18,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,8,.5));LV.mn=LIVE(MAS2,(lt,t)=>idle(POSE.namaste,t,9,.5));
  LV.v=LIVE(VIS,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,10,.6));LV.vp=LIVE(VIS,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,11,.6));LV.vq=LIVE(VIS,(lt,t)=>idle({head:-.15,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,12,.6))}
// ---- world ----
function malwaSky(t,k=0){skyV(k?['#2a2a4a','#7a4a5a','#e0805a','#f8c080']:['#5a90c8','#a0c8e0','#f0e0c0','#e8d0a0']);cloudBank(t,400,k?'rgba(255,180,150,.2)':'rgba(255,255,255,.3)',5,6)}
function ground(y=1380,col='#a08a62'){x.fillStyle=col;x.fillRect(-300,y,W+600,900);x.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<5;i++)x.fillRect(-300,y+30+i*70,W+600,4)}
function lingaBig(cx,by,s,t,glow=1){x.save();x.translate(cx,by);x.scale(s,s);if(glow)glowAt(0,-500,520,'rgba(255,200,120,'+(.3*glow)+')');
  const tier=(w,h,y,c)=>{const g=x.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,shd(c,.15));g.addColorStop(1,shd(c,-.3));x.fillStyle=g;x.fillRect(-w/2,y-h,w,h);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-w/2,y-6,w,6)};
  tier(760,110,0,'#b8a080');tier(620,110,-110,'#c0a888');tier(500,110,-220,'#c8b090');
  x.fillStyle='#4a4846';x.beginPath();x.moveTo(-250,-330);x.lineTo(250,-330);x.lineTo(230,-400);x.lineTo(-230,-400);x.closePath();x.fill();x.fillStyle='#5a5854';x.fillRect(250,-380,90,30);
  const g=x.createLinearGradient(-110,0,110,0);g.addColorStop(0,'#6a6866');g.addColorStop(.45,'#4a4846');g.addColorStop(1,'#2a2826');x.fillStyle=g;x.beginPath();x.moveTo(-110,-400);x.lineTo(-110,-720);x.quadraticCurveTo(-110,-830,0,-830);x.quadraticCurveTo(110,-830,110,-720);x.lineTo(110,-400);x.closePath();x.fill();
  x.strokeStyle='#f4f0e6';x.lineWidth=12;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-70,-690+i*30);x.lineTo(70,-690+i*30);x.stroke()}x.fillStyle='#c8201e';x.beginPath();x.arc(0,-660,10,0,6.28);x.fill();
  for(let i=0;i<9;i++){x.fillStyle=i%2?'#f0a020':'#f8f0e0';x.beginPath();x.arc(-200+i*50,-410,13,0,6.28);x.fill()}x.restore()}
function pillars(t,dark=0){x.fillStyle=dark?'#3a2e26':'#5a4a3a';x.fillRect(-300,-300,W+600,H+600);glowAt(540,300,700,'rgba(255,230,180,'+(dark?.15:.35)+')');
  [60,1020].forEach(px=>{const g=x.createLinearGradient(px-70,0,px+70,0);g.addColorStop(0,'#c8b090');g.addColorStop(1,'#8a7458');x.fillStyle=g;x.fillRect(px-70,-50,140,1600);x.fillStyle='rgba(60,40,20,.3)';for(let i=0;i<8;i++)x.fillRect(px-70,100+i*190,140,10)});
  x.fillStyle='#b8a080';x.fillRect(-300,-50,W+600,90)}
function bhojTemple(cx,by,s,t,o={}){x.save();x.translate(cx,by);x.scale(s,s);
  x.fillStyle='#a8906a';x.fillRect(-420,-90,840,90);x.fillStyle='#b8a07a';x.fillRect(-360,-160,720,70);for(let i=0;i<4;i++){x.fillStyle='#c0a882';x.fillRect(-110+i*0,-(i+1)*22,220,22)}
  const g=x.createLinearGradient(-300,0,300,0);g.addColorStop(0,'#e0cca4');g.addColorStop(1,'#a88c64');x.fillStyle=g;x.fillRect(-300,-640,600,480);
  x.fillStyle='rgba(90,60,30,.3)';for(let i=0;i<6;i++)x.fillRect(-300,-620+i*80,600,6);x.fillStyle='#2a1c12';x.fillRect(-90,-420,180,260);x.fillStyle='rgba(255,200,120,.35)';x.fillRect(-80,-410,160,250);
  x.fillStyle='#5a5856';x.beginPath();x.moveTo(-26,-160);x.lineTo(-26,-300);x.quadraticCurveTo(0,-330,26,-300);x.lineTo(26,-160);x.fill();
  // unfinished corbelled top: only a few rings
  for(let i=0;i<3;i++){x.fillStyle=shd('#c8b088',-i*.06);x.fillRect(-300+i*40,-680-i*40,600-i*80,40)}
  x.save();x.setLineDash([12,10]);x.strokeStyle='rgba(255,255,255,'+(o.ghost?.55:0)+')';x.lineWidth=4;x.beginPath();x.moveTo(-180,-760);x.quadraticCurveTo(-150,-1050,0,-1150);x.quadraticCurveTo(150,-1050,180,-760);x.stroke();x.restore();
  if(o.ramp){const p=o.ramp;x.fillStyle='#9a7a52';x.beginPath();x.moveTo(-300,-680);x.lineTo(-300-1500*p,0);x.lineTo(-300,0);x.closePath();x.fill();x.strokeStyle='#FFC94A';x.lineWidth=6;x.beginPath();x.moveTo(-300-1500*p,0);x.lineTo(-300,-680*Math.min(1,p*1.0));x.stroke()}
  x.restore()}
function block(cx,cy,s,ang=0){x.save();x.translate(cx,cy);x.rotate(ang);x.scale(s,s);const g=x.createLinearGradient(-90,-60,90,60);g.addColorStop(0,'#d8c0a0');g.addColorStop(1,'#8a7050');x.fillStyle=g;x.fillRect(-90,-60,180,120);x.strokeStyle='rgba(60,40,20,.4)';x.lineWidth=3;x.strokeRect(-90,-60,180,120);
  x.fillStyle='#6a4a2a';[-60,0,60].forEach(r=>{x.beginPath();x.arc(r,70,12,0,6.28);x.fill()});x.restore()}
function rockFace(t){x.fillStyle='#8a7458';x.fillRect(-300,-300,W+600,H+600);for(let i=0;i<20;i++){x.fillStyle=shd('#8a7458',(hash(i)-.5)*.35);x.beginPath();x.ellipse(hash(i+3)*W,hash(i+5)*1400,120+hash(i+7)*140,70+hash(i+9)*60,hash(i)*2,0,6.28);x.fill()}
  x.strokeStyle='rgba(40,30,20,.35)';x.lineWidth=3;for(let i=0;i<8;i++){x.beginPath();x.moveTo(hash(i+11)*W,0);x.lineTo(hash(i+13)*W,1400);x.stroke()}}
function planLines(cx,cy,s,p){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle='#7FD8FF';x.shadowColor='rgba(127,216,255,.8)';x.shadowBlur=14;x.lineWidth=6;x.lineCap='round';
  const segs=[[-200,200,200,200],[200,200,200,-120],[200,-120,-200,-120],[-200,-120,-200,200],[-140,-120,-140,-260],[140,-120,140,-260],[-140,-260,0,-380],[0,-380,140,-260],[-60,200,-60,60],[60,200,60,60],[-60,60,60,60],[-260,240,260,240]];
  const n=segs.length;segs.forEach(([a,b,c,d],i)=>{const k=cl(p*n-i);if(k<=0)return;x.beginPath();x.moveTo(a,b);x.lineTo(a+(c-a)*k,b+(d-b)*k);x.stroke()});x.restore()}
function rampDiagram(t,p,q){x.fillStyle='#14202a';x.fillRect(0,0,W,H);x.strokeStyle='rgba(127,216,255,.12)';x.lineWidth=2;for(let i=0;i<20;i++){x.beginPath();x.moveTo(i*60,0);x.lineTo(i*60,H);x.stroke();x.beginPath();x.moveTo(0,i*100);x.lineTo(W,i*100);x.stroke()}
  const x0=90,y0=1050,x1=860,y1=630;x.fillStyle='rgba(160,130,90,.85)';x.beginPath();x.moveTo(x0,y0);x.lineTo(x0+(x1-x0)*ss(p),y0+(y1-y0)*ss(p));x.lineTo(x0+(x1-x0)*ss(p),y0);x.closePath();x.fill();
  x.fillStyle='#c8b090';x.fillRect(860,470,170,580);x.fillStyle='#4a4846';x.fillRect(915,510,60,120);
  x.strokeStyle='#FFC94A';x.lineWidth=5;x.setLineDash([14,10]);x.beginPath();x.moveTo(x0,y0+40);x.lineTo(x0+(x1-x0)*ss(p),y0+40);x.stroke();if(q>0){x.beginPath();x.moveTo(x1+0,y0);x.lineTo(x1,y0-(y0-y1)*ss(q));x.stroke()}x.setLineDash([])}
// ---- scenes ----
function S1(lt,t){const T=R(3);kb(lt,T,1.12,1.0,540,820,540,900,()=>{pillars(t);lingaBig(540,1370,1.05,t);putLive(LV.v,lt,t,870,1370,240,1)});
  if(lt>R(2)-.2){const p=(lt-R(2)+.2)/1.0;x.save();x.strokeStyle='#FFC94A';x.lineWidth=5;const yb=1370,yt=1370-1.05*830*ss(p);x.beginPath();x.moveTo(140,yb);x.lineTo(140,yt);x.moveTo(120,yt);x.lineTo(160,yt);x.stroke();x.restore();countTo(40,' फ़ुट+',300,480,100,p)}
  tape(lt<R(1)?'एक शिवलिंग…':(lt<R(2)?'चबूतरे समेत…':'40 फ़ुट से भी ऊँचा!'),540,250,lt<R(2)?72:64,cl(lt/.25))}
function S2(lt,t){const T=R(6)-R(3),sw=R(4)-R(3);kb(lt,T,1.0,1.1,540,960,600,960,()=>{malwaSky(t);ground(1380);bhojTemple(lt<sw?540:700,1380,lt<sw?.95:.8,t,{ghost:lt<sw,ramp:lt<sw?0:ss((lt-sw)/1.2)*.75})});
  if(lt<sw)countTo(1000,' साल',540,480,100,lt/1.2);if(lt<sw)chip('अधूरा!',820,620,60,(lt-.6)/.3,'#FF7A5A','#111',.05);
  tape(lt<sw?'हज़ार साल से अधूरा':'ढलान… आज भी मौजूद!',540,250,68,cl(lt/.25))}
function S3(lt,t){const T=R(9)-R(6);kb(lt,T,1.0,1.08,540,960,540,920,()=>{rockFace(t);planLines(720,800,1.0,(lt-(R(7)-R(6))+.2)/2.0);putLive(LV.a,lt,t,250,1500,540,1)});
  tape(lt<R(7)-R(6)?'पास की चट्टानों पर…':'मंदिर का नक्शा खुदा है!',540,250,64,cl(lt/.25))}
function S4(lt,t){const sw=R(10)-R(9);if(lt<sw){malwaSky(t,1);x.fillStyle='rgba(14,12,20,.6)';x.fillRect(0,0,W,H);indiaMap(540,880,640,lt/1.0,[.40,.45],'भोजपुर');tape('मध्य प्रदेश • भोजपुर',540,250,66,cl(lt/.25));return}
  const l=lt-sw,T=R(12)-R(10);kb(l,T,1.0,1.08,540,960,540,920,()=>{malwaSky(t);ground(1380);bhojTemple(720,1380,.7,t);putLive(LV.vp,l,t,250,1500,500,1)});
  tape('भोजेश्वर मंदिर',540,250,76,cl(l/.25));if(lt>R(11)-R(9))factCard('~','भोपाल से 28 किमी',540,420,(lt-(R(11)-R(9)))/.35,42)}
function S5(lt,t){const T=R(14)-R(12);kb(lt,T,1.06,1.0,540,960,540,960,()=>{malwaSky(t,1);ground(1380);bhojTemple(780,1380,.6,t);putLive(LV.r,lt,t,330,1500,640,1)});
  factCard('11','वीं सदी',780,420,(lt-.2)/.35,50);tape(lt<R(13)-R(12)?'ग्यारहवीं सदी…':'परमार राजा भोज',540,250,70,cl(lt/.25))}
function S6(lt,t){const T=R(16)-R(14);const k=1+.08*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);malwaSky(t);ground(1380);block(300,1300,1.6);putLive(LV.mq,lt,t,760,1500,600,1);x.restore();
  qmarks(lt,[[260,560,-.12],[900,540,.15]]);tape(lt<R(15)-R(14)?'इतने भारी पत्थर…':'इतनी ऊँचाई तक कैसे?',540,250,64,cl(lt/.25))}
function S7(lt,t){const T=R(18)-R(16);kb(lt,T,1.0,1.06,540,960,520,960,()=>{malwaSky(t);ground(1380);bhojTemple(820,1380,.62,t,{ramp:.2+ss((lt-.3)/1.4)*.7});putLive(LV.vp,lt,t,250,1500,480,1)});
  tape(lt<R(17)-R(16)?'जवाब…':'मंदिर के पीछे की ढलान!',540,250,64,cl(lt/.25))}
function S8(lt,t){const T=R(21)-R(18);kb(lt,T,1.0,1.08,540,960,540,920,()=>{malwaSky(t,1);ground(1380);bhojTemple(540,1380,.5,t);putLive(LV.an,lt,t,230,1500,520,1);putLive(LV.mn,lt,t,850,1500,520,1)});
  tape(lt<R(19)-R(18)?'आपका जवाब?':'प्राचीन इंजीनियरिंग',540,250,70,cl(lt/.25))}
function S9(lt,t){const T=R(24)-R(21);rampDiagram(t,lt/1.6,(lt-(R(23)-R(21)))/1.0);
  countTo(300,' फ़ुट',450,1160,70,lt/1.6);if(lt>R(23)-R(21))countTo(40,' फ़ुट',640,560,70,(lt-(R(23)-R(21)))/1.0,'#7FD8FF');
  factCard('↗','धीरे-धीरे ऊपर',540,420,(lt-(R(22)-R(21)))/.35,42);tape('करीब 300 फ़ुट लंबी ढलान',540,250,62,cl(lt/.25))}
function S10(lt,t){const T=R(27)-R(24);const ry=px=>1500-(px+200)*.4615;kb(lt,T,1.0,1.05,540,960,540,940,()=>{malwaSky(t);ground(1380);x.fillStyle='#9a7a52';x.beginPath();x.moveTo(-300,ry(-300));x.lineTo(1200,ry(1200));x.lineTo(1200,2000);x.lineTo(-300,2000);x.closePath();x.fill();
    x.strokeStyle='rgba(60,40,20,.25)';x.lineWidth=3;for(let i=0;i<8;i++){const px=-100+i*170;x.beginPath();x.moveTo(px,ry(px)+20);x.lineTo(px+60,ry(px+60)+60);x.stroke()}
    const bx=120+((lt*.09)%1)*260,by=ry(bx);block(bx,by-70,1.0,-.43);
    const m1=640,m2=880;const [h1x,h1y]=handPos(LV.m,m1,ry(m1),430,1);x.strokeStyle='#c8a060';x.lineWidth=6;x.beginPath();x.moveTo(bx+85,by-95);x.lineTo(h1x,h1y);x.stroke();const [h2x,h2y]=handPos(LV.m2,m2,ry(m2),430,1);x.beginPath();x.moveTo(h1x,h1y);x.lineTo(h2x,h2y);x.stroke();
    putLive(LV.m,lt,t,m1,ry(m1),430,1);putLive(LV.m2,lt,t,m2,ry(m2),430,1)});
  tape(lt<R(25)-R(24)?'माना जाता है…':'विशाल पत्थर खिसकाकर…',540,250,64,cl(lt/.25));if(lt>R(26)-R(24))chip('ऊपर तक!',300,520,58,(lt-(R(26)-R(24)))/.3,'#FFC94A','#111',.04)}
function S11(lt,t){const T=R(30)-R(27);kb(lt,T,1.06,1.0,540,960,540,960,()=>{rockFace(t);planLines(730,840,.95,(lt-.3)/2.4);putLive(LV.a,lt,t,250,1500,560,1)});
  if(lt>R(29)-R(27))factCard('=','पत्थर पर ब्लूप्रिंट',540,420,(lt-(R(29)-R(27)))/.35,42);tape(lt<R(28)-R(27)?'पास की खदानों में…':'चट्टानों पर नक्शे',540,250,66,cl(lt/.25))}
function S12(lt,t){const T=R(33)-R(30);kb(lt,T,1.0,1.08,540,960,540,920,()=>{malwaSky(t,1);ground(1380);bhojTemple(560,1380,.6,t,{ghost:1});block(220,1330,1.0,.05);putLive(LV.rq,lt,t,840,1500,560,1)});
  if(lt>R(31)-R(30))qmarks(lt-(R(31)-R(30)),[[260,600,-.12]]);tape(lt<R(31)-R(30)?'काम अचानक रुक गया':'क्यों? कोई नहीं जानता',540,250,64,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{pillars(t,1);lingaBig(540,1330,.62,t);putLive(LV.v,9,t,220,1500,480,1);putLive(LV.rn,9,t,860,1500,520,1)},{cmt:'हर हर महादेव',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(33)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'push',d:.5},{at:R(6),f:S3,tr:'whip',d:.4},{at:R(9),f:S4,tr:'leak',d:.5},{at:R(12),f:S5,tr:'match',d:.5},{at:R(14),f:S6,tr:'dip',d:.5},{at:R(16),f:S7,tr:'iris2',d:.6},{at:R(18),f:S8,tr:'fade',d:.5},{at:R(21),f:S9,tr:'whip',d:.4},{at:R(24),f:S10,tr:'push',d:.5},{at:R(27),f:S11,tr:'leak',d:.6},{at:R(30),f:S12,tr:'match',d:.5},{at:R(33),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'bell',.45);ev(.1,'hit',.55);ev(R(1),'rumble',.4);ev(R(2),'boom',.55);ev(R(3)-.3,'whoosh',.4);ev(R(3)+.4,'hit',.5);ev(R(4),'rumble',.45);ev(R(5),'hit',.55);ev(R(6)-.3,'whoosh',.35);ev(R(7),'stone',.5);ev(R(8),'hit',.55);
  ev(R(9)-.3,'whoosh',.4);ev(R(10),'bell',.45);ev(R(11),'tick',.4);ev(R(12)-.3,'whoosh',.35);ev(R(13),'shankh',.4);ev(R(14)-.3,'whoosh',.35);ev(R(14),'stone',.5);ev(R(15),'riser',.5);ev(R(16),'hit',.55);ev(R(17),'rumble',.45);
  ev(R(18)-.3,'whoosh',.35);ev(R(21)-.3,'whoosh',.4);ev(R(21),'tick',.4);ev(R(23),'hit',.5);ev(R(24)-.3,'whoosh',.35);ev(R(25),'rumble',.5);ev(R(26),'hit',.55);ev(R(27)-.3,'whoosh',.4);ev(R(28),'stone',.45);ev(R(29),'hit',.5);
  ev(R(30)-.3,'whoosh',.35);ev(R(30),'boom',.45);ev(R(31),'riser',.45);outroHumanEv(R(33),{c:.5})}
