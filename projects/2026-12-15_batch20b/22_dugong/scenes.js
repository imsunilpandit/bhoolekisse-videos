var BIGF=1,CAPY=1420;
// 22 Dugong, Palk Bay — trend26. PALETTE: lagoon turquoise + seagrass green + sand gold, warning red for trawler. Signature: mother+calf glide over a seagrass meadow that is scraped away and grows back.
TONE={warm:'rgba(120,220,200,.10)',shadow:'rgba(10,40,60,.22)',k:1};CAPC=['#5FF0D8','#FFD24A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[18],OUTRO=P[31];
KEYW=['गाय','दो-ढाई','घास','स्तनधारी,','माँ,','बच्चे','डुगोंग!','थाली','चालीस','ट्रॉलर,','जालों','पहला','अच्छी','पाक','समुद्री'];
const FISH=person({skin:'#7a4a2a',top:'bare',bottom:'dhoti',botCol:'#2a5a8a',border:'#e0c040',hair:RH.short('#14100c'),mous:'#14100c',shawl:'#d84a2a'});
const FISH2=person({skin:'#8a5a36',top:'kurta',topCol:'#e8dcc0',bottom:'dhoti',botCol:'#c8402a',hair:RH.short('#14100c'),mous:'#14100c'});
const GIRL=person({female:1,skin:'#9a6a46',top:'blouse',topCol:'#1a7a7a',bottom:'saree',botCol:'#e8a020',border:'#b81e18',pallu:'#d8402a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1});
const LV={};
function setup(){LV.f=LIVE(FISH,(lt,t)=>idle(smoothPose({},{rsh:.6,rel:-1.2,lsh:.5,lel:-1.0,head:.1},ss((lt-.2)/.5)),t,1,.6));LV.f2=LIVE(FISH2,(lt,t)=>idle(smoothPose({},{rsh:.9,rel:-1.0},ss((lt-.4)/.5)),t,2,.6));
  LV.f0=LIVE(FISH,(lt,t)=>idle({rsh:.3,rel:-.5,lsh:.25,head:-.1},t,3,.6));LV.g=LIVE(GIRL,(lt,t)=>idle(smoothPose({},POSE.raise,ss((lt-.4)/.6)),t,4,.6));LV.g0=LIVE(GIRL,(lt,t)=>idle({lsh:.2,rsh:.3,head:-.1},t,5,.6))}
// ---- world ----
function sea(t,bed=1500,dark=0){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3ac8c0');g.addColorStop(.45,'#1a8a9a');g.addColorStop(1,'#0a4a5a');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);
  for(let i=0;i<7;i++){x.save();x.globalAlpha=.10+.06*Math.sin(t+i);x.fillStyle='#e8fff8';x.beginPath();const px=i*170-60+Math.sin(t*.4+i)*30;x.moveTo(px,-100);x.lineTo(px+60,-100);x.lineTo(px+260,H);x.lineTo(px+160,H);x.fill();x.restore()}
  x.fillStyle='#d8c08a';x.beginPath();x.moveTo(-300,H+300);for(let i=0;i<=26;i++)x.lineTo(i*50-150,bed+Math.sin(i*.7)*22);x.lineTo(W+300,H+300);x.fill();x.fillStyle='rgba(120,90,40,.25)';for(let i=0;i<40;i++)x.fillRect(hash(i)*W,bed+30+hash(i+2)*300,14,3);
  for(let i=0;i<30;i++){const px=(hash(i+11)*W+t*12)%W,py=(hash(i+13)*H-t*40%H+H)%H;x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(px,py,2+hash(i)*3,0,6.28);x.fill()}
  if(dark){x.fillStyle='rgba(10,20,30,'+dark+')';x.fillRect(-300,-300,W+600,H+600)}}
function grass(bed,t,dens=1,cut=0){const n=Math.round(70*dens);for(let i=0;i<n;i++){const px=-60+hash(i+3)*(W+120),h=(90+hash(i+5)*150)*(1-cut*(hash(i+9)>.15?1:0)),sw=Math.sin(t*1.5+i)*14;if(h<4)continue;x.strokeStyle=shd('#3a9a4a',(hash(i+7)-.5)*.5);x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(px,bed+20);x.quadraticCurveTo(px+sw*.4,bed+20-h*.5,px+sw,bed+20-h);x.stroke()}}
function dugong(cx,cy,s,t,o={}){const sw=Math.sin(t*2.2+(o.ph||0));x.save();x.translate(cx,cy);x.rotate((o.rot||0)+sw*.025);x.scale(s*(o.flip?-1:1),s);
  x.fillStyle='rgba(0,0,0,.15)';x.beginPath();x.ellipse(0,140,280,24,0,0,6.28);x.fill();
  x.save();x.translate(-300,10);x.rotate(sw*.22);x.fillStyle='#7a7470';x.beginPath();x.moveTo(20,-18);x.quadraticCurveTo(-60,-30,-120,-80);x.quadraticCurveTo(-90,0,-120,80);x.quadraticCurveTo(-60,30,20,18);x.fill();x.restore();
  const g=x.createLinearGradient(0,-90,0,100);g.addColorStop(0,'#8a8480');g.addColorStop(.6,'#a8a098');g.addColorStop(1,'#c8b8a8');x.fillStyle=g;x.beginPath();x.moveTo(-300,0);x.bezierCurveTo(-240,-100,140,-120,220,-40);x.bezierCurveTo(260,-10,270,40,250,70);x.bezierCurveTo(200,110,-220,90,-300,0);x.fill();
  x.fillStyle='#9a928a';x.beginPath();x.ellipse(250,50,52,46,.5,0,6.28);x.fill();x.fillStyle='#b8aaa0';x.beginPath();x.ellipse(268,84,40,22,.3,0,6.28);x.fill();x.fillStyle='rgba(60,50,40,.6)';for(let i=0;i<9;i++){x.beginPath();x.arc(250+hash(i)*44,78+hash(i+2)*20,2,0,6.28);x.fill()}
  x.fillStyle='#1a1614';x.beginPath();x.arc(212,-6,7,0,6.28);x.fill();x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.arc(210,-8,2.4,0,6.28);x.fill();if(o.smile){x.strokeStyle='rgba(40,30,30,.6)';x.lineWidth=3;x.beginPath();x.arc(244,70,16,.2,1.4);x.stroke()}
  x.save();x.translate(110,50);x.rotate(.5+sw*.25);x.fillStyle='#7a7470';x.beginPath();x.ellipse(0,40,24,62,0,0,6.28);x.fill();x.restore();
  if(o.eat){for(let i=0;i<5;i++){x.strokeStyle='#4aa84a';x.lineWidth=5;x.beginPath();x.moveTo(262,96);x.lineTo(262+Math.cos(i)*40,110+i*10);x.stroke()}}x.restore()}
function surfaceTop(t,dusk=0){skyV(dusk?['#2a3a5a','#c87a6a','#f0b080']:['#4a9ad0','#9ad0e8','#e8f4f0']);glowAt(820,700,300,'rgba(255,240,200,.45)');cloudBank(t,420,'rgba(255,255,255,.3)',5,5);
  x.fillStyle='#2aa0b0';x.fillRect(-300,1000,W+600,1200);for(let i=0;i<16;i++){x.fillStyle='rgba(255,255,255,.25)';x.fillRect(((i*150+t*40)%(W+300))-150,1030+i*36,120,4)}}
function vallam(cx,cy,s,t,col='#2a6a8a'){x.save();x.translate(cx,cy+Math.sin(t*1.5)*6);x.rotate(Math.sin(t*1.1)*.015);x.scale(s,s*1.6);x.fillStyle=col;x.beginPath();x.moveTo(-380,-40);x.lineTo(380,-60);x.quadraticCurveTo(350,50,260,70);x.lineTo(-260,70);x.quadraticCurveTo(-350,50,-380,-40);x.fill();x.fillStyle='#e8c040';x.fillRect(-370,-46,750,14);x.fillStyle='#f0e8d8';x.fillRect(-120,-10,90,30);x.restore();const wy=cy+Math.sin(t*1.5)*6+50*s;x.fillStyle='#2aa0b0';x.fillRect(-300,wy,W+600,1600);x.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<10;i++)x.fillRect(((i*170+t*50)%(W+300))-150,wy+8+i*40,130,4)}
function trawler(cx,cy,s,t){x.save();x.translate(cx,cy+Math.sin(t*1.2)*5);x.scale(s,s);x.fillStyle='#6a2a20';x.beginPath();x.moveTo(-300,-60);x.lineTo(300,-60);x.lineTo(240,60);x.lineTo(-260,60);x.closePath();x.fill();x.fillStyle='#e8e0d0';x.fillRect(-120,-170,180,110);x.fillStyle='#3a3a40';x.fillRect(-90,-140,40,30);x.fillRect(-20,-140,40,30);
  x.strokeStyle='#3a3a3a';x.lineWidth=8;x.beginPath();x.moveTo(200,-60);x.lineTo(260,-260);x.stroke();x.restore()}
function net(cx,cy,w,h,t,a=1){x.save();x.globalAlpha=a;x.strokeStyle='rgba(230,230,210,.7)';x.lineWidth=2;for(let i=0;i<=12;i++){x.beginPath();x.moveTo(cx-w/2+i*w/12,cy-h/2+Math.sin(t+i)*6);x.lineTo(cx-w/2+i*w/12+20,cy+h/2);x.stroke()}for(let j=0;j<=8;j++){x.beginPath();x.moveTo(cx-w/2,cy-h/2+j*h/8);x.quadraticCurveTo(cx,cy-h/2+j*h/8+20*Math.sin(t*.8+j),cx+w/2,cy-h/2+j*h/8);x.stroke()}x.restore()}
function phoneFrame(cx,cy,w,h,p){if(p<=0)return;x.save();x.globalAlpha=ss(p);x.strokeStyle='#fff';x.lineWidth=6;const c=40;[[cx-w/2,cy-h/2,1,1],[cx+w/2,cy-h/2,-1,1],[cx-w/2,cy+h/2,1,-1],[cx+w/2,cy+h/2,-1,-1]].forEach(([a,b,sx,sy])=>{x.beginPath();x.moveTo(a,b+sy*c);x.lineTo(a,b);x.lineTo(a+sx*c,b);x.stroke()});
  x.fillStyle='#E23B3B';x.beginPath();x.arc(cx-w/2+40,cy-h/2+40,10,0,6.28);x.fill();x.font=F(700,30);x.fillStyle='#fff';x.textAlign='left';x.fillText('REC',cx-w/2+60,cy-h/2+50);x.restore()}
// ---- scenes ----
function S1(lt,t){kb(lt,R(3),1.18,1.0,560,1000,540,1000,()=>{sea(t,1500);grass(1500,t);dugong(500+lt*25,1130,1.4,t,{eat:1})});
  tape(lt<R(1)?'समुद्र में घास चरने वाली गाय!':'भारत में बस…',540,250,62,cl(lt/.25));if(lt>R(1))countTo(250,'',540,560,150,(lt-R(1))/.9,CAPC[0])}
function S2(lt,t){const T=R(5)-R(3);kb(lt,T,1.0,1.1,540,960,540,1000,()=>{sea(t,1550);grass(1550,t);dugong(560,1080,1.3,t,{rot:-.08,eat:lt>T*.5})});
  tape(lt<R(4)-R(3)?'अकेला समुद्री स्तनधारी…':'…जो सिर्फ़ घास खाता है!',540,250,60,cl(lt/.25))}
function S3(lt,t){const T=R(7)-R(5);kb(lt,T,1.05,1.0,540,980,540,980,()=>{surfaceTop(t);const [c2,f2,h2]=bigT(380,1500,560);putLive(LV.f,lt,t,380,1500,560,1);putLive(LV.f2,lt,t,760,1500,520,1);vallam(540,f2-h2*.34,1.55,t)});
  tape('मछुआरों का कैमरा…',540,250,66,cl(lt/.25))}
function S4(lt,t){const T=R(9)-R(7);kb(lt,T,1.12,1.0,560,1000,540,980,()=>{sea(t,1520);grass(1520,t);dugong(520,1020,1.15,t,{smile:1});dugong(640,1260,.55,t,{ph:1.5,smile:1})});phoneFrame(540,1000,900,760,lt/.3);
  tape(lt<R(8)-R(7)?'एक माँ…':'…अपने बच्चे के साथ!',540,250,66,cl(lt/.25))}
function S5(lt,t){const T=R(11)-R(9);if(lt<1.3){sea(t,1600,.4);indiaMap(540,900,620,lt/1.0,[.5,.84],'पाक खाड़ी • तमिलनाडु');tape('पाक खाड़ी',540,250,72,cl(lt/.25));return}
  const l=lt-1.3;kb(l,T,1.15,1.0,540,960,540,1000,()=>{sea(t,1500);grass(1500,t);dugong(520,1060,1.45,t,{flip:0})});tape('डुगोंग!',540,250,84,cl(l/.25))}
function S6(lt,t){const T=R(15)-R(11);kb(lt,T,1.0,1.12,540,1000,560,980,()=>{sea(t,1500,.25);grass(1500,t,.6);dugong(540,1060,1.2,t)});qmarks(lt,[[220,640,-.1],[880,600,.15]]);
  tape(lt<R(13)-R(11)?'ख़त्म क्यों हो रहा है?':'जवाब: इसकी थाली',540,250,62,cl(lt/.25))}
function S7(lt,t){const T=R(18)-R(15);kb(lt,T,1.05,1.0,540,960,540,980,()=>{surfaceTop(t,1);const [c2,f2,h2]=bigT(320,1500,560);putLive(LV.f0,lt,t,320,1500,560,1);putLive(LV.g,lt,t,770,1500,520,1);vallam(540,f2-h2*.34,1.55,t,'#8a3a2a')});
  tape('आपका जवाब?',540,250,70,cl(lt/.25))}
function S8(lt,t){const T=R(20)-R(18);kb(lt,T,1.2,1.0,600,1150,540,1050,()=>{sea(t,1500);grass(1500,t,1.3);dugong(520,1250,1.3,t,{eat:1,rot:.12})});
  countTo(40,' किलो',540,560,140,lt/1.2,CAPC[1]);tape('रोज़ घास',540,250,70,cl(lt/.25))}
function S9(lt,t){const T=R(22)-R(20);kb(lt,T,1.0,1.1,540,1000,540,1100,()=>{sea(t,1450);grass(1450,t,1.4);dugong(600,1200,.9,t,{eat:1})});
  x.save();x.globalAlpha=ss(lt/.5);x.setLineDash([12,10]);x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.moveTo(140,700);x.lineTo(140,1440);x.stroke();x.setLineDash([]);x.restore();lab('उथला पानी',300,680,42,lt/.4,CAPC[0]);
  tape('घास उगती है तली में',540,250,64,cl(lt/.25))}
function S10(lt,t){const T=R(24)-R(22),c=ss((lt-.6)/1.6);kb(lt,T,1.0,1.08,540,1000,540,1040,()=>{sea(t,1480,.15);grass(1480,t,1.2,c);const px=1300-lt*320;x.strokeStyle='#3a3a3a';x.lineWidth=5;x.beginPath();x.moveTo(px+200,-100);x.lineTo(px,1450);x.stroke();
    x.fillStyle='#5a5a60';x.fillRect(px-160,1420,320,50);dust(px,1470,lt%1,14)});tape('तली खुरचते ट्रॉलर…',540,250,64,cl(lt/.25));if(lt>R(23)-R(22))lab('घास के मैदान उजड़े',540,420,48,(lt-(R(23)-R(22)))/.35,'#FF7A6A')}
function S11(lt,t){const T=R(26)-R(24);kb(lt,T,1.12,1.0,540,980,540,980,()=>{sea(t,1500,.2);grass(1500,t,.5);dugong(520,1060,1.2,t,{rot:.06});net(540,1000,900,700,t,ss(lt/.6))});
  tape(lt<R(25)-R(24)?'और कई डुगोंग…':'जालों में फँस जाते हैं',540,250,62,cl(lt/.25))}
function S12(lt,t){const T=R(29)-R(26);kb(lt,T,1.0,1.1,540,980,540,980,()=>{sea(t,1500);grass(1500,t,.4+.8*ss(lt/T));dugong(540,1060,1.25,t,{smile:1})});
  x.save();x.globalAlpha=ss((lt-.4)/.5);x.setLineDash([18,14]);x.strokeStyle=CAPC[1];x.lineWidth=6;rr(90,560,900,1000,40);x.stroke();x.setLineDash([]);x.restore();
  tape('भारत का पहला डुगोंग रिज़र्व',540,250,58,cl(lt/.25));factCard('★','पाक खाड़ी, तमिलनाडु',540,1620,(lt-(R(27)-R(26)))/.4,40)}
function S13(lt,t){const T=R(31)-R(29);kb(lt,T,1.1,1.0,560,1000,540,1000,()=>{sea(t,1520);grass(1520,t,1.2);dugong(500,1000,1.15,t,{smile:1});dugong(660,1250,.6,t,{ph:1.2,smile:1})});
  tape('बहुत अच्छी ख़बर!',540,250,68,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{surfaceTop(t);const [c2,f2,h2]=bigT(300,1500,520);putLive(LV.g0,9,t,300,1500,520,1);putLive(LV.f0,9,t,780,1500,540,1);vallam(540,f2-h2*.34,1.55,t);x.save();x.beginPath();x.rect(0,0,W,1060);x.clip();x.restore()},{cmt:'डुगोंग बचाओ',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(31)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'push',d:.5},{at:R(5),f:S3,tr:'whip',d:.4},{at:R(7),f:S4,tr:'match',d:.5},{at:R(9),f:S5,tr:'leak',d:.5},{at:R(11),f:S6,tr:'iris2',d:.6},{at:R(15),f:S7,tr:'whip',d:.4},{at:R(18),f:S8,tr:'push',d:.5},{at:R(20),f:S9,tr:'match',d:.5},{at:R(22),f:S10,tr:'whip',d:.4},{at:R(24),f:S11,tr:'dip',d:.5},{at:R(26),f:S12,tr:'leak',d:.6},{at:R(29),f:S13,tr:'iris2',d:.6},{at:R(31),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'water',.5);ev(.15,'hit',.6);ev(R(1),'bubble',.4);ev(R(2),'hit',.7);ev(R(3)-.3,'whoosh',.4);ev(R(4),'hit',.55);ev(R(5)-.2,'whoosh',.45);ev(R(5),'wave',.4);ev(R(7),'click',.6);ev(R(8),'sparkle',.5);ev(R(9)-.3,'whoosh',.4);ev(R(10),'hit',.6);
  ev(R(11)-.3,'whoosh',.4);ev(R(12),'hit',.5);ev(R(13),'riser',.55);ev(R(14),'hit',.55);ev(R(15)-.2,'whoosh',.4);ev(R(18)-.3,'whoosh',.4);ev(R(18),'bubble',.45);ev(R(20)-.3,'whoosh',.35);ev(R(22)-.2,'whoosh',.45);ev(R(22)+.4,'rumble',.6);ev(R(23),'hit',.55);
  ev(R(24)-.3,'whoosh',.35);ev(R(25),'strain',.4);ev(R(26)-.3,'whoosh',.4);ev(R(27),'stamp',.55);ev(R(29)-.3,'whoosh',.4);ev(R(30),'sparkle',.55);outroHumanEv(R(31),{c:.5})}
