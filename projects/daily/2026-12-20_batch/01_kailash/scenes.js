var BIGF=1,CAPY=1420;
// 01 Kailash — the sacred peak no one has climbed; Messner declined; 52 km parikrama — trend26.
// PALETTE: glacier white + Tibetan-plateau ochre + Mansarovar turquoise + dawn gold. Signature: the dome-pyramid peak with its vertical "stairway" groove and a soft gold aura on the summit.
TONE={warm:'rgba(255,200,140,.08)',shadow:'rgba(30,40,80,.24)',k:1};CAPC=['#FFD36A','#7FE3F0'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[41];
KEYW=['एवरेस्ट','दो','हज़ार','मीटर','छोटा','चोटी','नहीं','महान','पर्वतारोही','मना','चार','धर्म,','पवित्र','हिमालय','कैलाश','मानसरोवर','शिव','पार्वती','क्यों','बर्फ़','आस्था','भगवान','घर','मेसनर','इजाज़त','विरोध','लौटना','बावन','परिक्रमा'];
const SHIV=person({skin:'#7f9cb8',top:'bare',bottom:'dhoti',botCol:'#b8864a',border:'#6a3a14',hair:RH.bun('#1a1410'),hairBack:RH.bunBack('#1a1410'),necklace:'#4a2e20',armband:'#7a5a3a',tilak:'#f4f0e6',kundal:1,garland:1,janeu:1});
const PARV=person({female:1,skin:'#e2aa7c',top:'blouse',topCol:'#d0182c',bottom:'saree',botCol:'#d8202a',border:'#f0c020',pallu:'#f0a020',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',crown:tiara('#d4a017'),bangle:'#d4a017'});
const CLB=person({skin:'#c8956c',top:'kurta',topCol:'#c8402a',bottom:'pants',botCol:'#2a3448',shoe:'#3a2a20',crown:railCap('#2a4a7a'),beard:'#5a4030',mous:'#5a4030',hair:RH.short('#5a4030'),shawl:'#e8b030'});
const PIL=person({female:1,skin:'#b98258',top:'blouse',topCol:'#2a5a8a',bottom:'saree',botCol:'#e8702a',border:'#f0c020',pallu:'#c83a2a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,shawl:'#7a2a5a'});
const OLD=person({skin:'#9a6a46',top:'kurta',topCol:'#f0e6d0',bottom:'dhoti',botCol:'#f0e6d0',hair:RH.bald('#e8e4dc'),beard:'#ecE8e0',mous:'#ece8e0',tilak:'#e84a1a',shawl:'#c8401a',shoe:'#4a3020'});
const CL2=person({skin:'#b88a64',top:'kurta',topCol:'#2a6a9a',bottom:'pants',botCol:'#3a3a40',shoe:'#2a2020',crown:railCap('#c8402a'),hair:RH.short('#2a2018'),u:140});
const CLIMB=(t,s=0)=>({lsh:2.3+.2*Math.sin(t*2.4+s),lel:.7,rsh:2.3-.2*Math.sin(t*2.4+s),rel:.7,lhip:.1+.2*Math.max(0,Math.sin(t*2.4+s)),lkn:.2+.3*Math.max(0,Math.sin(t*2.4+s)),rhip:.1+.2*Math.max(0,-Math.sin(t*2.4+s)),rkn:.2+.3*Math.max(0,-Math.sin(t*2.4+s)),head:-.1});
const LV={};
function setup(){LV.s=LIVE(SHIV,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,1,.4));LV.p=LIVE(PARV,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,2,.5));
  LV.c=LIVE(CLB,(lt,t)=>idle({rsh:.2,rel:.1,lsh:.2,lel:.1,head:-.18},t,3,.5));LV.cno=LIVE(CLB,(lt,t)=>idle(Object.assign(smoothPose({},{rsh:.62,rel:-2.0,lsh:.12,lel:.1},ss((lt-.2)/.4)),{head:.12*Math.sin(t*7)*ss((lt-.2)/.3)}),t,4,.5));
  LV.cp=LIVE(CLB,(lt,t)=>idle(smoothPose({},{rsh:.45,rel:-1.4,lsh:.12,lel:.1,head:-.05},ss((lt-.2)/.4)),t,5,.5));LV.cq=LIVE(CLB,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,6,.5));
  LV.w=LIVE(PIL,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,7,.6));LV.wq=LIVE(PIL,(lt,t)=>idle({rsh:.9,rel:-1.9,head:.18},t,8,.6));LV.wp=LIVE(PIL,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,9,.6));
  LV.o=LIVE(OLD,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,10,.5));LV.ob=LIVE(OLD,(lt,t)=>idle(POSE.pray1,t,11,.5));
  LV.k1=LIVE(CL2,(lt,t)=>idle(CLIMB(t),t,12,.3));LV.k2=LIVE(CL2,(lt,t)=>idle(CLIMB(t,1.5),t,13,.3));LV.kd=LIVE(CL2,(lt,t)=>idle({rsh:.2,rel:.1,lsh:.2,lel:.1,head:.2},t,14,.4))}
// ---- world ----
function plateauSky(t,k=0){skyV(k==1?['#2a1a3a','#7a4a6a','#e8946a','#f8d49a']:(k==2?['#0e1430','#22305a','#4a5a8a','#8a9ac0']:['#2e6ab4','#78acdc','#c8e2f4','#eef4f8']));if(k!=2)softClouds(t,380,k==1?'255,225,215':'255,255,255')}
function softClouds(t,y,rgb){for(let i=0;i<5;i++){const cx=((hash(i+9)*W+t*6*(1+hash(i)))%(W+800))-400,cy=y+hash(i+3)*120,rx=240+hash(i)*120;x.save();x.translate(cx,cy);x.scale(1,.26);const g=x.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,'rgba('+rgb+',.34)');g.addColorStop(.6,'rgba('+rgb+',.14)');g.addColorStop(1,'rgba('+rgb+',0)');x.fillStyle=g;x.beginPath();x.arc(0,0,rx,0,6.28);x.fill();x.restore()}}
function kailash(cx,by,s,t,o={}){x.save();x.translate(cx,by);x.scale(s,s);const gold=o.gold||0;
  x.fillStyle='#6a5a62';x.beginPath();x.moveTo(-520,0);x.lineTo(-330,-260);x.lineTo(-250,-470);x.quadraticCurveTo(-120,-700,0,-720);x.quadraticCurveTo(120,-700,250,-470);x.lineTo(330,-260);x.lineTo(520,0);x.closePath();x.fill();
  const g=x.createLinearGradient(-260,0,260,0);g.addColorStop(0,gold?'#ffe6b0':'#f4f8fc');g.addColorStop(.55,gold?'#f8c870':'#dfe8f2');g.addColorStop(1,gold?'#c88a50':'#9aaabf');x.fillStyle=g;
  x.beginPath();x.moveTo(-262,-430);x.quadraticCurveTo(-130,-690,0,-712);x.quadraticCurveTo(130,-690,262,-430);x.lineTo(240,-400);x.lineTo(200,-380);x.lineTo(150,-405);x.lineTo(90,-372);x.lineTo(30,-400);x.lineTo(-40,-368);x.lineTo(-110,-398);x.lineTo(-170,-372);x.lineTo(-230,-402);x.closePath();x.fill();
  x.strokeStyle='rgba(90,80,100,.35)';x.lineWidth=12;x.beginPath();x.moveTo(0,-640);x.quadraticCurveTo(-8,-500,-4,-380);x.stroke();x.lineWidth=4;x.strokeStyle='rgba(90,80,100,.18)';for(let i=0;i<4;i++){const yy=-600+i*52;x.beginPath();x.moveTo(-150+i*4,yy+20);x.quadraticCurveTo(0,yy,150-i*4,yy+20);x.stroke()}
  x.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<6;i++){const bx=-280+i*110+hash(i)*30;x.beginPath();x.moveTo(bx-20,-200-hash(i)*60);x.quadraticCurveTo(bx,-330-hash(i+3)*50,bx+14,-210);x.fill()}
  if(o.aura){glowAt(0,-740,260,'rgba(255,220,150,'+(.55*o.aura)+')')}x.restore()}
function everest(cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#8a90a8';x.beginPath();x.moveTo(-420,0);x.lineTo(-120,-700);x.lineTo(-40,-880);x.lineTo(60,-760);x.lineTo(380,0);x.fill();
  x.fillStyle='#eef2f8';x.beginPath();x.moveTo(-120,-700);x.lineTo(-40,-880);x.lineTo(60,-760);x.lineTo(20,-700);x.lineTo(-30,-740);x.lineTo(-80,-680);x.fill();x.restore()}
function plateau(y,col='#b8946a'){x.fillStyle=col;x.fillRect(-300,y,W+600,H);x.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<6;i++){x.beginPath();x.ellipse(hash(i)*W,y+40+hash(i+2)*220,140,12,0,0,6.28);x.fill()}}
function lake(cx,cy,w,t){const g=x.createLinearGradient(0,cy-40,0,cy+80);g.addColorStop(0,'#5ad0e0');g.addColorStop(1,'#1a6aa0');x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,w,w*.12,0,0,6.28);x.fill();
  x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=3;for(let i=0;i<4;i++){x.beginPath();x.ellipse(cx+Math.sin(t+i)*20,cy+i*10-10,w*(.7-i*.12),6,0,0,Math.PI);x.stroke()}}
function prayerFlags(x0,y0,x1,y1,t,n=12){x.strokeStyle='rgba(60,40,30,.7)';x.lineWidth=2;x.beginPath();x.moveTo(x0,y0);x.quadraticCurveTo((x0+x1)/2,Math.max(y0,y1)+50,x1,y1);x.stroke();
  for(let i=1;i<n;i++){const k=i/n,px=lerp(x0,x1,k),py=lerp(y0,y1,k)+Math.sin(k*Math.PI)*50*(1-.0);x.fillStyle=['#2a6ad8','#f4f4f0','#d8302a','#2a9a4a','#f0c020'][i%5];x.beginPath();x.moveTo(px-14,py);x.lineTo(px+14,py);x.lineTo(px+14+Math.sin(t*4+i)*3,py+34);x.lineTo(px-14+Math.sin(t*4+i)*3,py+34);x.fill()}}
function trishul(cx,by,len,a=1){x.save();x.globalAlpha=a;x.strokeStyle='#c8ccd4';x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(cx,by);x.lineTo(cx,by-len);x.stroke();x.lineWidth=8;x.beginPath();x.moveTo(cx-40,by-len+10);x.quadraticCurveTo(cx-40,by-len-50,cx-30,by-len-80);x.moveTo(cx+40,by-len+10);x.quadraticCurveTo(cx+40,by-len-50,cx+30,by-len-80);x.moveTo(cx-40,by-len+10);x.lineTo(cx+40,by-len+10);x.moveTo(cx,by-len);x.lineTo(cx,by-len-100);x.stroke();
  x.fillStyle='#8a5a2a';x.beginPath();x.ellipse(cx,by-len+60,16,22,0,0,6.28);x.fill();x.restore()}
// dedicated seated (dhyana) Shiva — drawn shape, no rig legs
function shivaDhyan(cx,by,s,t,glow=1){x.save();x.translate(cx,by);x.scale(s,s);if(glow>0){halo(0,-210,170,t);glowAt(0,-150,240,'rgba(255,230,170,'+(.4*glow)+')')}
  const sk='#7f9cb8',sd='#5e7c98';x.fillStyle='#b8864a';x.beginPath();x.ellipse(0,-30,150,46,0,0,6.28);x.fill();x.fillStyle='#d8b070';for(let i=0;i<5;i++){x.beginPath();x.ellipse(-100+i*50,-34,14,8,0,0,6.28);x.fill()}
  x.fillStyle=sk;x.beginPath();x.ellipse(-70,-28,60,22,.1,0,6.28);x.ellipse(70,-28,60,22,-.1,0,6.28);x.fill();
  x.beginPath();x.moveTo(-62,-60);x.quadraticCurveTo(-74,-160,-56,-200);x.lineTo(56,-200);x.quadraticCurveTo(74,-160,62,-60);x.closePath();x.fill();
  x.strokeStyle=sk;x.lineCap='round';x.lineWidth=24;x.beginPath();x.moveTo(-58,-190);x.quadraticCurveTo(-104,-130,-96,-50);x.moveTo(58,-190);x.quadraticCurveTo(104,-130,96,-50);x.stroke();x.fillStyle=sd;x.beginPath();x.arc(-96,-44,15,0,6.28);x.arc(96,-44,15,0,6.28);x.fill();
  x.strokeStyle='#3a8a4a';x.lineWidth=9;x.beginPath();x.arc(0,-200,40,.15,Math.PI-.15);x.stroke();x.fillStyle='#3a8a4a';x.beginPath();x.ellipse(38,-180,11,8,.5,0,6.28);x.fill();
  x.strokeStyle='#5a3a20';x.lineWidth=5;x.beginPath();x.arc(0,-196,52,.3,Math.PI-.3);x.stroke();
  x.fillStyle=sk;x.fillRect(-14,-232,28,26);x.beginPath();x.ellipse(0,-262,34,40,0,0,6.28);x.fill();
  x.fillStyle='#1a1410';x.beginPath();x.ellipse(0,-306,30,26,0,0,6.28);x.fill();x.beginPath();x.ellipse(0,-334,18,18,0,0,6.28);x.fill();x.fillRect(-34,-300,10,60);x.fillRect(24,-300,10,60);
  x.strokeStyle='#f8f4e0';x.lineWidth=5;x.beginPath();x.arc(10,-328,14,-.6,2.2);x.stroke();
  x.strokeStyle='#1a1410';x.lineWidth=3;x.beginPath();x.arc(-13,-260,7,.2,Math.PI-.2);x.moveTo(20,-258);x.arc(13,-260,7,.2,Math.PI-.2);x.stroke();x.beginPath();x.arc(0,-244,8,.3,Math.PI-.3);x.stroke();
  x.strokeStyle='#f4f0e6';x.lineWidth=2.5;for(let k=0;k<3;k++){x.beginPath();x.moveTo(-18,-286+k*5);x.lineTo(18,-286+k*5);x.stroke()}x.fillStyle='#c0181a';x.beginPath();x.ellipse(0,-279,2.5,4,0,0,6.28);x.fill();x.restore()}
function symbols(cx,cy,r,t,p){const L=[['ॐ','हिंदू'],['☸','बौद्ध'],['✋','जैन'],['☀','बॉन']];L.forEach(([sym,nm],i)=>{const k=ss((p-i*.18)/.3);if(k<=0)return;const a=-Math.PI/2+i*Math.PI/2+t*.25;const px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r*.55;
  x.save();x.globalAlpha=k;glowAt(px,py,90,'rgba(255,210,120,.45)');x.fillStyle='rgba(20,16,30,.65)';x.beginPath();x.arc(px,py,62,0,6.28);x.fill();x.strokeStyle=CAPC[0];x.lineWidth=4;x.stroke();
  x.font=F(800,64);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#FFE6A0';x.fillText(sym,px,py+4);x.font=F(800,34);x.fillStyle='#F7EBD3';x.shadowColor='#000';x.shadowBlur=10;x.fillText(nm,px,py+92);x.restore()})}
function footprints(x0,y0,x1,y1,n,p){for(let i=0;i<n;i++){const k=i/(n-1);if(k>p)break;const px=lerp(x0,x1,k)+(i%2?14:-14),py=lerp(y0,y1,k);x.fillStyle='rgba(70,70,95,.75)';x.beginPath();x.ellipse(px,py,15,24,0,0,6.28);x.fill()}}
function permit(cx,cy,s,ok){x.save();x.translate(cx,cy);x.rotate(-.08);x.fillStyle='#f4ecd8';x.fillRect(-70*s,-50*s,140*s,100*s);x.fillStyle='rgba(60,40,20,.5)';for(let i=0;i<4;i++)x.fillRect(-55*s,-32*s+i*16*s,110*s,5*s);
  x.strokeStyle=ok?'#2a9a4a':'#d0302a';x.lineWidth=5*s;x.beginPath();x.arc(30*s,20*s,22*s,0,6.28);x.stroke();x.restore()}
function crossMark(cx,cy,r,p){if(p<=0)return;x.save();x.strokeStyle='#ff5a4a';x.lineWidth=16;x.lineCap='round';const k=ss(p);x.beginPath();x.moveTo(cx-r,cy-r);x.lineTo(cx-r+2*r*Math.min(1,k*2),cy-r+2*r*Math.min(1,k*2));if(k>.5){const m=(k-.5)*2;x.moveTo(cx+r,cy-r);x.lineTo(cx+r-2*r*m,cy-r+2*r*m)}x.stroke();x.restore()}
function snowGround(y){x.fillStyle='#e6eef6';x.fillRect(-300,y,W+600,H);x.fillStyle='rgba(160,180,210,.35)';for(let i=0;i<7;i++){x.beginPath();x.ellipse(hash(i+4)*W,y+30+hash(i)*260,160,14,0,0,6.28);x.fill()}}
function climber(cx,fy,s,t,i,dir){x.save();x.translate(cx,fy);x.scale(s,s);const ph=t*3+i*1.7,st=Math.sin(ph)*(dir>0?1:.3),bob=Math.abs(Math.sin(ph))*-3;
  x.fillStyle='rgba(240,246,252,.97)';x.beginPath();x.moveTo(-70,10);x.quadraticCurveTo(-50,-6,0,-5);x.quadraticCurveTo(50,-6,72,10);x.quadraticCurveTo(0,20,-70,10);x.fill();
  const leg=(sg)=>{const kx=sg*10+sg*st*8,ax=sg*12+sg*st*16,lift=Math.max(0,sg*st)*10;x.strokeStyle='#1e2a44';x.lineCap='round';x.lineJoin='round';x.lineWidth=15;x.beginPath();x.moveTo(sg*7,-62+bob);x.lineTo(kx,-32-lift*.4);x.lineTo(ax,-8-lift);x.stroke();x.fillStyle='#2a1a14';x.beginPath();x.ellipse(ax+sg*3,-5-lift,13,7,0,0,6.28);x.fill()};leg(-1);leg(1);
  x.save();x.translate(0,bob);x.fillStyle='#8a3a22';x.beginPath();x.roundRect(-24,-112,18,58,6);x.fill();
  x.fillStyle='#2a6ab8';x.beginPath();x.roundRect(-19,-112,38,56,10);x.fill();x.fillStyle='#e8c040';x.fillRect(-19,-70,38,6);
  x.strokeStyle='#2a6ab8';x.lineWidth=11;x.lineCap='round';const ar=(sg,a)=>{x.beginPath();x.moveTo(sg*17,-102);x.lineTo(sg*28+a*6,-80);x.lineTo(sg*30+a*10,-62);x.stroke();x.fillStyle='#e8dcc8';x.beginPath();x.arc(sg*30+a*10,-58,6,0,6.28);x.fill()};ar(-1,st);ar(1,-st);
  x.fillStyle='#c8956c';x.beginPath();x.arc(0,-130,14,0,6.28);x.fill();x.fillStyle='#e8402a';x.beginPath();x.arc(0,-134,15,Math.PI,0);x.fill();x.fillRect(-15,-134,30,5);
  x.fillStyle='#222';x.beginPath();x.arc(dir*5,-129,1.8,0,6.28);x.fill();x.restore();x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(4),c=R(1),f=R(2);kb(lt,T,1.03,1,540,900,540,960,()=>{plateauSky(t);everest(300,1300,.95);kailash(680,1300,.9,t,{aura:lt>f?ss((lt-f)/.6):0});plateau(1290);
    if(lt>c){const k=ss((lt-c)/1.0);x.save();x.setLineDash([14,10]);x.strokeStyle='#FFD36A';x.lineWidth=5;x.beginPath();x.moveTo(140,1300-.95*880);x.lineTo(960,1300-.95*880);x.moveTo(480,1300-.9*720);x.lineTo(960,1300-.9*720);x.stroke();x.restore();
      x.fillStyle='rgba(255,211,106,'+(.9*k)+')';x.beginPath();x.moveTo(930,1300-.95*880+8);x.lineTo(930,1300-.9*720-8);x.lineTo(915,1300-.9*720-30);x.moveTo(930,1300-.9*720-8);x.lineTo(945,1300-.9*720-30);x.strokeStyle=x.fillStyle;x.lineWidth=6;x.stroke()}
    putLive(LV.c,lt,t,900,1500,420,1)});
  if(lt>c&&lt<f)countTo(2000,'+ मीटर छोटा',540,390,76,(lt-c)/1.2);if(lt>f)crossMark(680,1300-.9*740,40,(lt-R(3))/.4);
  lab('एवरेस्ट 8,849 मी',270,620,38,lt/.3,'#F7EBD3');lab('कैलाश 6,638 मी',690,800,38,(lt-.3)/.3,CAPC[0]);tape(lt<c?'एवरेस्ट से छोटा…':(lt<f?'2,000+ मीटर छोटा':(lt<R(3)?'फिर भी आज तक…':'कोई चोटी पर नहीं पहुँचा!')),540,250,lt<R(3)?72:62,cl(lt/.25))}
function S2(lt,t){const T=R(7)-R(4),n=R(5)-R(4);kb(lt,T,1,1.03,540,900,540,860,()=>{plateauSky(t);snowPeaks(1150,'#7a7484','#f0f4f8',3);kailash(820,1250,.5,t);snowGround(1250);putLive(lt<n?LV.cp:LV.cno,lt<n?lt:lt-n,t,440,1500,390,1);
    if(lt<n){const [hx,hy]=handPos(LV.cp,440,1500,460,1,0);permit(hx-50,hy-30,1.1,1)}});
  lab('महान पर्वतारोही',800,520,46,(lt-.2)/.3,CAPC[1]);if(lt>R(6)-R(4))chip('✕ मना!',820,640,64,(lt-(R(6)-R(4)))/.3,'#FF6A5A','#111',.05);
  tape(lt<n?'मौका मिला…':'और उन्होंने… मना कर दिया!',540,250,lt<n?74:64,cl(lt/.25))}
function S3(lt,t){const T=R(10)-R(7);kb(lt,T,1.03,1,540,880,540,940,()=>{plateauSky(t,1);kailash(540,1350,.85,t,{gold:1,aura:.6});plateau(1340,'#a8845a');putLive(LV.o,lt,t,880,1500,440,1)});
  symbols(540,820,330,t,(lt-.2)/1.4);countTo(4,' धर्म',540,420,96,(lt-.1)/.6);tape(lt<R(8)-R(7)?'और चार धर्म…':(lt<R(9)-R(7)?'इस एक पहाड़ को…':'पवित्र मानते हैं!'),540,250,72,cl(lt/.25))}
function S4(lt,t){const T=R(13)-R(10),m=R(11)-R(10)+.4;
  if(lt<m){plateauSky(t,2);x.fillStyle='rgba(8,12,24,.5)';x.fillRect(0,0,W,H);indiaMap(540,900,640,lt/.9,[.43,.04],'कैलाश • हिमालय');tape('हिमालय',540,250,78,cl(lt/.25));return}
  const l=lt-m;kb(l,T-m,1.03,1,540,980,540,1000,()=>{plateauSky(t);snowPeaks(1060,'#8a8090','#f0f4f8',7);kailash(560,1180,.75,t,{aura:.3});plateau(1170);lake(400,1270,420,t);prayerFlags(-20,1050,1100,1020,t);putLive(LV.w,l,t,800,1500,440,1)});
  countTo(6638,' मीटर',540,470,90,l/1.0);if(l>R(12)-R(10)-m)lab('मानसरोवर झील',330,1200,44,(l-(R(12)-R(10)-m))/.3,CAPC[1]);tape(l<R(12)-R(10)-m?'कैलाश पर्वत':'मानसरोवर के पास',540,250,72,cl(l/.25))}
function S5(lt,t){const T=R(17)-R(13),m=R(15)-R(13);
  if(lt<m){kb(lt,m+.4,1,1.03,540,860,540,700,()=>{plateauSky(t,1);kailash(540,1500,1.15,t,{gold:1});shivaDhyan(540,1500-1.15*712+8,.75,t,ss(lt/.6));plateau(1490,'#a8845a')});
    tape(lt<R(14)-R(13)?'कहते हैं…':'भगवान शिव का धाम',540,250,72,cl(lt/.25));return}
  const l=lt-m;kb(l,T-m,1.03,1,540,940,540,980,()=>{plateauSky(t,1);glowAt(540,800,620,'rgba(255,220,150,.35)');kailash(540,1150,.6,t,{gold:1,aura:.5});snowGround(1250);trishul(130,1740,1000);putLive(LV.s,l,t,270,1500,390,1);putLive(LV.p,l,t-.3,830,1500,390,1)});
  lab('शिव',270,440,52,(l-.2)/.3,CAPC[1]);lab('माता पार्वती',830,480,48,(l-(R(16)-R(15)))/.3,CAPC[0]);tape(l<R(16)-R(15)?'जहाँ वो…':'पार्वती के साथ विराजते हैं',540,250,64,cl(l/.25))}
function S6(lt,t){const T=R(19)-R(17);const k=1+.08*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);plateauSky(t,2);kailash(700,1250,.7,t,{aura:.4});snowGround(1240);putLive(LV.cq,lt,t,420,1500,390,1);x.restore();
  qmarks(lt,[[850,560,.15],[190,620,-.12]]);tape(lt<R(18)-R(17)?'इतने पर्वतारोहियों के बावजूद…':'चोटी तक क्यों नहीं?',540,250,lt<R(18)-R(17)?58:72,cl(lt/.25))}
function S7(lt,t){const T=R(22)-R(19),a=R(20)-R(19),b=R(21)-R(19);kb(lt,T,1,1,540,960,540,960,()=>{plateauSky(t,lt>b?1:0);kailash(540,1260,.7,t,{gold:lt>b?1:0,aura:lt>b?ss((lt-b)/.6):0});snowGround(1250);
    if(lt>b){for(let i=0;i<4;i++)diya(300+i*160,1300,1.3,t,i)}putLive(LV.w,lt,t,290,1500,390,1);putLive(LV.o,lt,t,800,1500,390,1)});
  if(lt>a){lab('❄ बर्फ़',540,480,58,(lt-a)/.3,'#DDEEFF');crossMark(540,480,60,(lt-a-.3)/.4)}if(lt>b)factCard('★','आस्था',540,620,(lt-b)/.35,56);
  tape(lt<a?'क्योंकि जवाब…':(lt<b?'बर्फ़ में नहीं…':'आस्था में छिपा है!'),540,250,72,cl(lt/.25))}
function S8(lt,t){const T=R(25)-R(22);kb(lt,T,1,1.03,540,900,540,860,()=>{plateauSky(t,1);kailash(540,1200,.62,t,{gold:1,aura:.5});plateau(1190,'#a8845a');prayerFlags(-20,1080,1100,1110,t);putLive(LV.wq,lt,t,300,1500,390,1);putLive(LV.c,lt,t,800,1500,390,1)});
  tape(lt<R(23)-R(22)?'आपका जवाब? कमेंट करें':'महादेव के रहस्य…',540,250,64,cl(lt/.25))}
function S9(lt,t){const T=R(28)-R(25),a=R(26)-R(25),b=R(27)-R(25);kb(lt,T,1,1.03,540,960,540,820,()=>{plateauSky(t);kailash(540,1350,1.0,t,{aura:lt>b?.9:.2});snowGround(1340);
    footprints(540,1330,560,1350-1.0*380,12,ss((lt-a)/1.2));if(lt>a+1.0){x.strokeStyle='#ff5a4a';x.lineWidth=8;x.setLineDash([20,12]);x.beginPath();x.moveTo(380,1350-400);x.lineTo(720,1350-400);x.stroke();x.setLineDash([])}
    putLive(LV.ob,lt,t,300,1500,390,1)});
  if(lt>b)factCard('🏠','भगवान का घर',600,560,(lt-b)/.35,48);tape(lt<a?'भक्तों के लिए…':(lt<b?'चोटी पर पैर रखना…':'भगवान के घर पर चढ़ना!'),540,250,66,cl(lt/.25))}
function S10(lt,t){const T=R(32)-R(28),a=R(29)-R(28),n=R(30)-R(28);kb(lt,T,1,1.03,540,940,540,900,()=>{plateauSky(t,2);snowPeaks(1100,'#5a5a6a','#dfe6ee',11);kailash(800,1260,.55,t,{aura:.3});snowGround(1250);
    if(lt<n){putLive(LV.cp,lt,t,400,1500,390,1);const [hx,hy]=handPos(LV.cp,400,1500,660,1);permit(hx-50,hy-30,1.2,1)}else putLive(LV.cno,lt-n,t,400,1500,390,1)});
  if(lt>a)lab('रेनहोल्ड मेसनर',800,480,48,(lt-a)/.3,CAPC[1]);if(lt>a+.6&&lt<n+.3)chip('✓ इजाज़त',800,600,52,(lt-a-.6)/.3,'#7FE38A','#111',-.04);if(lt>n)factCard('1','1980 का दशक: चढ़ने से मना',540,620,(lt-n)/.35,40);
  tape(lt<a?'इसीलिए…':(lt<n?'इजाज़त मिली…':'साफ़ मना कर दिया!'),540,250,72,cl(lt/.25))}
function S11(lt,t){const T=R(36)-R(32),a=R(33)-R(32),pr=R(34)-R(32),bk=R(35)-R(32);kb(lt,T,1.03,1,540,900,540,960,()=>{plateauSky(t);kailash(560,1500,1.25,t);
    const up=ss((lt-a)/1.6),dn=ss((lt-bk)/1.0),fr=Math.min(.52,.30+.22*up)-.22*dn;
    x.save();x.strokeStyle='#e8c040';x.lineWidth=3;x.beginPath();for(let i=0;i<3;i++){const yy=1500-(fr-i*.04)*1.25*720-105;i?x.lineTo(470+i*80,yy):x.moveTo(470,yy)}x.stroke();x.restore();
    for(let i=2;i>=0;i--){const yy=1500-(fr-i*.04)*1.25*720;climber(470+i*80,yy,1.5,t,i,lt<bk?1:-1)}
    snowGround(1500);if(lt>pr){putLive(LV.w,lt-pr,t,290,1500,380,ss((lt-pr)/.4));putLive(LV.o,lt-pr,t,800,1500,380,ss((lt-pr)/.4))}});
  if(lt>a)lab('एक दल',300,560,46,(lt-a)/.3,CAPC[1]);if(lt>pr)chip('विरोध',780,560,56,(lt-pr)/.3,'#FFD36A','#111',.05);if(lt>bk)factCard('↩','दल लौट गया',540,700,(lt-bk)/.35,44);
  tape(lt<a?'बाद में…':(lt<pr?'एक दल ने कोशिश की':(lt<bk?'पर विरोध के बाद…':'उसे लौटना पड़ा')),540,250,70,cl(lt/.25))}
function S12(lt,t){const T=R(39)-R(36),a=R(37)-R(36),n=R(38)-R(36);kb(lt,T,1,1.03,540,920,540,900,()=>{plateauSky(t,1);kailash(540,1100,.55,t,{gold:1,aura:.5});plateau(1090,'#a8845a');
    x.save();x.strokeStyle='rgba(255,215,120,.85)';x.lineWidth=10;x.setLineDash([24,16]);x.lineDashOffset=-t*60;x.beginPath();x.ellipse(540,1150,430,120,0,0,6.28);x.stroke();x.restore();
    for(let i=0;i<10;i++){const an=t*.4+i*.628,px=540+Math.cos(an)*430,py=1150+Math.sin(an)*120;x.fillStyle=['#c83a2a','#2a6ad8','#f0c020','#2a9a4a'][i%4];x.beginPath();x.ellipse(px,py-16,9,18,0,0,6.28);x.fill();x.fillStyle='#5a3a24';x.beginPath();x.arc(px,py-40,8,0,6.28);x.fill()}
    putLive(LV.o,lt,t,290,1500,390,1);putLive(LV.w,lt,t,800,1500,390,1)});
  chip('✕ चढ़ाई की इजाज़त नहीं',540,420,48,lt/.3,'#FF8A7A','#111',-.03);if(lt>n-.2)countTo(52,' किमी परिक्रमा',540,560,84,(lt-n+.2)/1.0);tape(lt<a?'आज चढ़ाई की इजाज़त नहीं':(lt<n?'भक्त बस…':'~52 किमी की परिक्रमा'),540,250,64,cl(lt/.25))}
function S13(lt,t){const T=R(41)-R(39);kb(lt,T,1,1.03,540,880,540,820,()=>{plateauSky(t,1);kailash(780,1200,.6,t,{gold:1,aura:.6});shivaDhyan(780,1200-.6*712+6,.42,t,1);plateau(1190,'#a8845a');putLive(LV.wq,lt,t,360,1500,390,1)});
  x.save();x.font=F(900,130);x.textAlign='center';x.fillStyle=CAPC[0];x.globalAlpha=ss((lt-.4)/.4);x.fillText('?',900+Math.sin(t*3)*6,1120);x.restore();tape(lt<R(40)-R(39)?'आज तक कोई नहीं चढ़ा…':'ये बात पता थी?',540,250,66,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{plateauSky(t,1);glowAt(540,700,700,'rgba(255,210,140,.3)');kailash(540,1180,.62,t,{gold:1,aura:.8});shivaDhyan(540,1180-.62*712+6,.44,t,1);plateau(1170,'#a8845a');lake(540,1260,460,t);
    putLive(LV.ob,9,t,290,1500,390,1);putLive(LV.w,9,t,800,1500,390,1)},{cmt:'हर हर महादेव',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(41)})}
const SCN=[{at:0,f:S1},{at:R(4),f:S2,tr:'whip',d:.4},{at:R(7),f:S3,tr:'leak',d:.5},{at:R(10),f:S4,tr:'dip',d:.5},{at:R(13),f:S5,tr:'push',d:.5},{at:R(17),f:S6,tr:'match',d:.5},{at:R(19),f:S7,tr:'iris2',d:.6},
  {at:R(22),f:S8,tr:'fade',d:.5},{at:R(25),f:S9,tr:'whip',d:.4},{at:R(28),f:S10,tr:'dip',d:.5},{at:R(32),f:S11,tr:'push',d:.5},{at:R(36),f:S12,tr:'leak',d:.6},{at:R(39),f:S13,tr:'match',d:.5},{at:R(41),f:OUT,tr:'iris2',d:.6}];
function events(){ev(0,'wind',.45);ev(.1,'hit',.55);ev(R(1),'riser',.4);ev(R(1)+1.1,'hit',.5);ev(R(2),'drone',.4);ev(R(3),'boom',.6);ev(R(4)-.3,'whoosh',.4);ev(R(4)+.4,'page',.4);ev(R(6),'hit',.6);
  ev(R(7)-.3,'whoosh',.35);ev(R(7)+.3,'sparkle',.4);ev(R(8),'bell',.4);ev(R(9),'hit',.55);ev(R(10)-.2,'whoosh',.4);ev(R(10)+.6,'tick',.4);ev(R(11),'wind',.45);ev(R(11)+.4,'hit',.5);ev(R(12),'water',.4);
  ev(R(13)-.3,'whoosh',.35);ev(R(13)+.2,'shankh',.45);ev(R(14),'swell',.45);ev(R(15),'bell',.4);ev(R(17)-.3,'whoosh',.35);ev(R(18),'riser',.5);ev(R(19),'hit',.55);ev(R(20),'stamp',.45);ev(R(21),'sparkle',.5);
  ev(R(22)-.3,'whoosh',.35);ev(R(23),'tick',.35);ev(R(25)-.2,'whoosh',.4);ev(R(26),'tick',.35);ev(R(27),'hit',.55);ev(R(28)-.3,'whoosh',.35);ev(R(29),'page',.4);ev(R(31),'boom',.55);
  ev(R(32)-.3,'whoosh',.35);ev(R(33),'pull',.4);ev(R(34),'hit',.5);ev(R(35),'thunder',.4);ev(R(36)-.3,'whoosh',.35);ev(R(36),'stamp',.45);ev(R(38),'hit',.55);ev(R(38)+.4,'bell',.4);ev(R(39)-.3,'whoosh',.35);ev(R(40),'tick',.4);outroHumanEv(R(41),{c:.5})}
