var BIGF=1,CAPY=1420;
// 05 Ganesh milk miracle, 21 Sep 1995 — trend26. PALETTE: sindoor orange murti + milk white + lab cyan; morning-temple warm vs. science cool. Signature: the steel spoon whose milk level drops; later the same spoon with pink milk that runs down the stone.
TONE={warm:'rgba(255,175,95,.11)',shadow:'rgba(20,40,70,.2)',k:1};CAPC=['#FFD24A','#8FE3FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[16],OUTRO=P[34];
KEYW=['सुबह,','देश','ख़बर','गणेश','दूध','पी','चम्मच','गायब','घंटों','विदेशों','इक्कीस','सितंबर,','पचानवे','चमत्कार"।','दिल्ली','कतारें','बूँद','ताक़त','वैज्ञानिकों','रंग','रंगीन','केशिका','सतह','तनाव','चिपककर,','सच','विज्ञान'];
let SPOON=1,PINK=0;
const spoonProp=(g,L,R,u)=>{const x0=R.wx,y0=R.wy;g.save();g.strokeStyle='#b8c0c8';g.lineWidth=u*.05;g.lineCap='round';g.beginPath();g.moveTo(x0-u*.05,y0);g.lineTo(x0+u*.55,y0-u*.08);g.stroke();
  g.fillStyle='#d8dde2';g.beginPath();g.ellipse(x0+u*.72,y0-u*.1,u*.2,u*.1,0,0,2*PI);g.fill();if(SPOON>0){g.fillStyle=PINK?'#f08ac0':'#fbfaf4';g.beginPath();g.ellipse(x0+u*.72,y0-u*.11,u*.16*SPOON+.5,u*.07*SPOON+.5,0,0,2*PI);g.fill()}g.restore()};
const beakerProp=(g,L,R,u)=>{const x0=R.wx,y0=R.wy;g.save();g.fillStyle='rgba(220,240,255,.45)';g.strokeStyle='rgba(240,250,255,.9)';g.lineWidth=2;g.beginPath();g.moveTo(x0-u*.2,y0-u*.55);g.lineTo(x0-u*.2,y0+u*.15);g.lineTo(x0+u*.2,y0+u*.15);g.lineTo(x0+u*.2,y0-u*.55);g.fill();g.stroke();
  g.fillStyle='#f08ac0';g.fillRect(x0-u*.19,y0-u*.25,u*.38,u*.39);g.restore()};
const BHK=person({female:1,skin:'#a87450',top:'blouse',topCol:'#2a8a5a',bottom:'saree',botCol:'#e8402a',border:'#f0c030',pallu:'#e8402a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',bangle:'#c8302a',prop:spoonProp});
const BHK0=person({female:1,skin:'#a87450',top:'blouse',topCol:'#2a8a5a',bottom:'saree',botCol:'#e8402a',border:'#f0c030',pallu:'#e8402a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',bangle:'#c8302a'});
const SCI=person({skin:'#9a6a46',top:'kurta',topCol:'#f2f2ee',bottom:'pants',botCol:'#3a4a5a',hair:RH.short('#2a2420'),mous:'#2a2420',shoe:'#1a1410',prop:beakerProp});
const SCI0=person({skin:'#9a6a46',top:'kurta',topCol:'#f2f2ee',bottom:'pants',botCol:'#3a4a5a',hair:RH.short('#2a2420'),mous:'#2a2420',shoe:'#1a1410'});
const BHM=person({skin:'#8a5a3a',top:'kurta',topCol:'#f0d070',bottom:'dhoti',botCol:'#f0e8d4',hair:RH.short('#14100c'),mous:'#14100c',tilak:'#e84a1a',shawl:'#c8401a'});
const FEED={rsh:1.15,rel:.55,lsh:.15,lel:.1,head:.1};
const LV={};
function setup(){LV.b=LIVE(BHK,(lt,t)=>idle(FEED,t,1,.3));LV.bq=LIVE(BHK0,(lt,t)=>idle({head:-.14,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,2,.6));LV.bn=LIVE(BHK0,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,3,.6));
  LV.s=LIVE(SCI,(lt,t)=>idle({rsh:.45,rel:-1.45,lsh:.12,lel:.1,head:.05},t,4,.5));LV.sp=LIVE(SCI0,(lt,t)=>idle(smoothPose({},{lsh:.6,lel:1.05,rsh:.12,rel:.1},ss((lt-.3)/.5)),t,5,.5));LV.ss=LIVE(SCI0,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.15,lel:.1,head:.06},t,6,.5));
  LV.m=LIVE(BHM,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,7,.6));LV.mq=LIVE(BHM,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,8,.6))}
// ---- world ----
function templeIn(t,k=0){x.fillStyle=k?'#3a2a2a':'#5a3220';x.fillRect(-300,-300,W+600,H+600);glowAt(760,800,700,'rgba(255,180,90,.4)');x.fillStyle='#7a4a2a';x.fillRect(-300,1400,W+600,700);
  if(k===2){diya(400,1395,26,t,1);diya(680,1395,26,t,2);return}x.strokeStyle='#c9a227';x.lineWidth=18;x.beginPath();x.moveTo(470,1400);x.lineTo(470,560);x.quadraticCurveTo(780,300,1090,560);x.lineTo(1090,1400);x.stroke();
  for(let i=0;i<10;i++){x.fillStyle=['#e8401e','#f0c030','#2a8a3a'][i%3];x.beginPath();x.arc(500+i*62,520-Math.sin(i/9*Math.PI)*110,11,0,6.28);x.fill()}diya(560,1395,26,t,1)}
function ganesh(cx,by,s,t,o={}){x.save();x.translate(cx,by);x.scale(s,s);const C='#e07a38',sh=(a)=>shd(C,a);glowAt(0,-420,380,'rgba(255,200,110,.35)');
  x.fillStyle='#d8c8a8';x.fillRect(-190,-120,380,120);x.fillStyle='#c8b490';x.fillRect(-210,-130,420,22);for(let i=0;i<9;i++){x.fillStyle=i%2?'#f08aa0':'#f4d0d8';x.beginPath();x.ellipse(-170+i*42,-140,26,14,0,Math.PI,0);x.fill()}
  // legs + dhoti
  x.fillStyle='#c8201e';x.beginPath();x.ellipse(0,-185,175,55,0,0,6.28);x.fill();x.fillStyle=sh(-.1);x.beginPath();x.ellipse(-110,-170,48,26,0,0,6.28);x.ellipse(110,-170,48,26,0,0,6.28);x.fill();
  // belly
  let g=x.createRadialGradient(-40,-330,10,0,-300,150);g.addColorStop(0,sh(.25));g.addColorStop(1,sh(-.25));x.fillStyle=g;x.beginPath();x.ellipse(0,-300,130,120,0,0,6.28);x.fill();x.strokeStyle='#e0b020';x.lineWidth=8;x.beginPath();x.arc(0,-230,100,.2*Math.PI,.8*Math.PI);x.stroke();
  // arms (4): lower right abhaya, lower left modak, upper pair with ankush/pasha
  const arm=(x1,y1,x2,y2,w)=>{x.strokeStyle=sh(-.08);x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(x1,y1);x.quadraticCurveTo((x1+x2)/2+(x2>0?20:-20),(y1+y2)/2+20,x2,y2);x.stroke();x.fillStyle=sh(.05);x.beginPath();x.arc(x2,y2,w*.6,0,6.28);x.fill()};
  arm(-110,-390,-215,-470,36);arm(110,-390,215,-470,36);arm(-105,-380,-150,-250,40);arm(105,-380,165,-300,40);
  x.strokeStyle='#8a8a92';x.lineWidth=8;x.beginPath();x.moveTo(-215,-470);x.lineTo(-215,-560);x.quadraticCurveTo(-190,-570,-195,-540);x.stroke();x.strokeStyle='#e0b020';x.lineWidth=6;x.beginPath();x.arc(215,-500,26,0,6.28);x.stroke();
  x.fillStyle='#e0b020';x.beginPath();x.ellipse(-150,-232,40,14,0,0,6.28);x.fill();for(let i=0;i<3;i++){x.fillStyle='#f8e8c0';x.beginPath();x.arc(-170+i*20,-248,13,Math.PI,0);x.fill()}
  // ears
  [-1,1].forEach(sd=>{const fl=Math.sin(t*1.6+sd)*.04;x.save();x.translate(sd*95,-520);x.rotate(sd*(.15+fl));g=x.createLinearGradient(0,-90,0,90);g.addColorStop(0,sh(.15));g.addColorStop(1,sh(-.2));x.fillStyle=g;x.beginPath();x.ellipse(sd*55,0,80,100,0,0,6.28);x.fill();x.fillStyle=sh(-.3);x.beginPath();x.ellipse(sd*50,6,50,68,0,0,6.28);x.fill();x.restore()});
  // head
  g=x.createRadialGradient(-30,-560,10,0,-520,120);g.addColorStop(0,sh(.25));g.addColorStop(1,sh(-.15));x.fillStyle=g;x.beginPath();x.ellipse(0,-525,96,105,0,0,6.28);x.fill();
  // trunk curling to viewer-left
  x.strokeStyle=sh(-.02);x.lineCap='round';x.lineWidth=46;x.beginPath();x.moveTo(0,-480);x.bezierCurveTo(10,-400,-30,-350,-70,-345);x.stroke();x.lineWidth=30;x.beginPath();x.moveTo(-60,-345);x.quadraticCurveTo(-100,-345,-95,-375);x.stroke();
  x.strokeStyle='rgba(120,50,20,.35)';x.lineWidth=3;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-18+i*2,-460+i*22);x.lineTo(18+i*2,-458+i*22);x.stroke()}
  x.fillStyle='#f8f4ea';x.beginPath();x.moveTo(30,-470);x.quadraticCurveTo(70,-440,62,-410);x.lineTo(48,-430);x.closePath();x.fill();x.beginPath();x.moveTo(-32,-470);x.lineTo(-50,-452);x.lineTo(-40,-445);x.closePath();x.fill();
  // eyes, tilak
  [-40,40].forEach(ex=>{x.fillStyle='#fff';x.beginPath();x.ellipse(ex,-545,15,10,0,0,6.28);x.fill();x.fillStyle='#1a1008';x.beginPath();x.arc(ex+2,-544,7,0,6.28);x.fill()});x.fillStyle='#c8201e';x.beginPath();x.moveTo(-10,-600);x.lineTo(10,-600);x.lineTo(0,-565);x.closePath();x.fill();x.fillStyle='#f8f4ea';x.fillRect(-26,-612,52,7);
  // crown
  g=x.createLinearGradient(-80,0,80,0);g.addColorStop(0,'#f8dc70');g.addColorStop(.5,'#e0b020');g.addColorStop(1,'#9a7010');x.fillStyle=g;x.beginPath();x.moveTo(-82,-605);x.lineTo(-60,-720);x.quadraticCurveTo(0,-780,60,-720);x.lineTo(82,-605);x.quadraticCurveTo(0,-625,-82,-605);x.fill();x.fillStyle='#c0181a';x.beginPath();x.arc(0,-660,12,0,6.28);x.fill();
  // garland
  for(let i=0;i<15;i++){const a=.1*Math.PI+i/14*.8*Math.PI;x.fillStyle=i%2?'#f0a020':'#f8f0e0';x.beginPath();x.arc(Math.cos(a)*120,-420+Math.sin(a)*120,11,0,6.28);x.fill()}
  if(o.flow){const f=o.flow;x.strokeStyle='#f08ac0';x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(-95,-372);x.quadraticCurveTo(-110,-300,-100,-300+(-300+300)*0);x.lineTo(-100,-372+260*f);x.stroke();if(f>.9){x.fillStyle='rgba(240,138,192,.85)';x.beginPath();x.ellipse(-100,-118,70*Math.min(1,(f-.9)*6),12,0,0,6.28);x.fill()}}
  x.restore()}
function trunkTip(cx,by,s){return [cx-95*s,by-375*s]}
function newsWaves(cx,cy,t,a=1){x.save();for(let i=0;i<4;i++){const r=((t*.6+i/4)%1);x.strokeStyle='rgba(255,210,120,'+(a*.7*(1-r))+')';x.lineWidth=6;x.beginPath();x.arc(cx,cy,60+r*520,0,6.28);x.stroke()}x.restore()}
function globe(cx,cy,r,t,p){x.save();x.translate(cx,cy);const g=x.createRadialGradient(-r*.3,-r*.3,10,0,0,r);g.addColorStop(0,'#3a7ab0');g.addColorStop(1,'#123050');x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,6.28);x.fill();x.save();x.clip();
  const rot=t*.15;x.fillStyle='#5a9a5a';[[.1,-.3,.35,.22],[.55,-.1,.18,.3],[-.5,-.35,.3,.2],[-.45,.25,.2,.32],[.75,.45,.2,.12]].forEach(([u,v,a,b])=>{const px=((u+rot)%2+2)%2-1;x.beginPath();x.ellipse(px*r,v*r,a*r,b*r,0,0,6.28);x.fill()});
  x.strokeStyle='rgba(255,255,255,.15)';x.lineWidth=2;for(let i=-2;i<=2;i++){x.beginPath();x.ellipse(0,0,r,r*.35*Math.abs(i)/2+1,0,0,6.28);x.stroke()}x.restore();
  const pts=[[.25,-.05],[-.55,-.4],[-.35,.1],[.7,.35],[-.2,-.55]];pts.forEach(([u,v],i)=>{const k=ss((p-i*.18)/.3);if(k<=0)return;x.strokeStyle='rgba(255,210,120,'+(.6*k)+')';x.lineWidth=4;x.setLineDash([10,8]);x.beginPath();x.moveTo(.25*r,-.05*r);x.quadraticCurveTo((u*r+.25*r)/2,(v*r-.05*r)/2-120,.25*r+(u-.25)*r*k,-.05*r+(v+.05)*r*k);x.stroke();x.setLineDash([]);
    x.fillStyle=CAPC[0];x.beginPath();x.arc(u*r,v*r,12*k,0,6.28);x.fill()});x.restore()}
function queueScene(t,lt){skyV(['#7aa8d0','#b8d8e8','#f4e8c8','#f0d8a8']);x.fillStyle='#e8dcc0';x.fillRect(560,620,560,630);x.fillStyle='#c8401e';x.beginPath();x.moveTo(540,640);x.lineTo(840,420);x.lineTo(1140,640);x.fill();x.fillStyle='#3a2414';x.fillRect(720,930,180,320);x.fillStyle='rgba(255,190,90,.5)';x.fillRect(735,945,150,305);
  x.fillStyle='#b8a888';x.fillRect(-300,1250,W+600,900)}
function dropZoom(t,p,q){x.fillStyle='#0e1a24';x.fillRect(0,0,W,H);x.strokeStyle='rgba(143,227,255,.1)';x.lineWidth=2;for(let i=0;i<20;i++){x.beginPath();x.moveTo(i*60,0);x.lineTo(i*60,H);x.stroke()}
  // stone surface (curved, like the trunk) at right
  const g=x.createLinearGradient(560,0,1080,0);g.addColorStop(0,'#d88a50');g.addColorStop(1,'#a85a2a');x.fillStyle=g;x.beginPath();x.moveTo(620,300);x.quadraticCurveTo(560,800,640,1300);x.lineTo(1100,1300);x.lineTo(1100,300);x.closePath();x.fill();
  x.fillStyle='rgba(80,30,10,.25)';for(let i=0;i<40;i++){x.beginPath();x.arc(640+hash(i)*420,320+hash(i+4)*960,3+hash(i+2)*5,0,6.28);x.fill()}
  // spoon edge + drop
  x.fillStyle='#c8d0d8';x.fillRect(120,700,420,26);const dk=1-ss(q);x.fillStyle=PINK?'#f08ac0':'#fbfaf4';x.beginPath();x.ellipse(470,690,150*dk+8,50*dk+6,0,Math.PI,0);x.fill();
  // film creeping onto stone and down
  const f=ss(p);x.strokeStyle=PINK?'rgba(240,138,192,.95)':'rgba(251,250,244,.95)';x.lineWidth=18;x.lineCap='round';x.beginPath();x.moveTo(590,700);x.quadraticCurveTo(600,710,605,720+f*520);x.stroke();
  if(f>.2){for(let i=0;i<3;i++){const k=((t*.8+i/3)%1);x.fillStyle='rgba(143,227,255,'+(.8*(1-k))+')';x.beginPath();x.moveTo(560,720+k*420);x.lineTo(540,700+k*420);x.lineTo(580,700+k*420);x.fill()}}}
// ---- scenes ----
function feedScene(lt,t,spoon,o={}){SPOON=spoon;const gx=770,gb=1490,gs=1.15;templeIn(t);ganesh(gx,gb,gs,t,o);putLive(LV.b,lt,t,302,1500,560,1)}
function S1(lt,t){const T=R(3);kb(lt,T,1.08,1.0,560,900,560,960,()=>{feedScene(lt,t,lt<R(2)?1:Math.max(0,1-(lt-R(2))/1.4));if(lt>R(1)-.2&&lt<R(2)+.4)newsWaves(540,860,t,ss((lt-R(1)+.2)/.3))});
  tape(lt<R(1)?'एक सुबह…':(lt<R(2)?'पूरे देश में ख़बर फैली':'गणेश जी दूध पी रहे हैं!'),540,250,lt<R(2)?70:64,cl(lt/.25))}
function S2(lt,t){const T=R(5)-R(3);const k=1.0+.4*ss(lt/T);const [tx,ty]=trunkTip(770,1490,1.15);x.save();x.translate(tx,ty);x.scale(k,k);x.translate(-tx,-ty);feedScene(lt,t,Math.max(0,1-lt/(T*.85)));x.restore();
  if(lt>R(4)-R(3))chip('दूध गायब!',500,440,64,(lt-(R(4)-R(3)))/.3,'#FF6A5A','#111',-.04);tape('चम्मच मूर्ति से लगाते ही…',540,250,62,cl(lt/.25))}
function S3(lt,t){const T=R(8)-R(5);x.fillStyle='#0a1420';x.fillRect(0,0,W,H);kb(lt,T,1.0,1.06,540,860,540,860,()=>{for(let i=0;i<60;i++){x.fillStyle='rgba(255,255,255,.5)';x.fillRect(hash(i)*W,hash(i+3)*H,2,2)}globe(540,820,380,t,(lt-(R(7)-R(5))+.4)/1.6);putLive(LV.m,lt,t,860,1500,480,1)});
  const h=Math.min(5,Math.floor(lt*2.2));lab(lt<R(7)-R(5)?'कुछ ही घंटों में…':'विदेशों के मंदिरों तक!',540,420,52,lt/.3,'#FFD24A');tape('ख़बर फैली',540,250,72,cl(lt/.25))}
function S4(lt,t){const T=R(11)-R(8),sw=R(10)-R(8);if(lt<sw){x.fillStyle='#1a1410';x.fillRect(0,0,W,H);glowAt(540,800,600,'rgba(255,200,120,.25)');
    x.save();x.fillStyle='#f4efe4';rr(290,470,500,560,26);x.fill();x.fillStyle='#c8301e';rr(290,470,500,130,26);x.fill();x.fillRect(290,560,500,40);x.font=F(800,64);x.textAlign='center';x.fillStyle='#fff';x.fillText('सितंबर',540,560);x.restore();
    countTo(21,'',540,770,220,lt/.6,'#2a1a10');yearTo(1980,1995,540,940,96,(lt-(R(9)-R(8)))/1.0);tape('21 सितंबर 1995',540,250,72,cl(lt/.25));return}
  const l=lt-sw;kb(l,T-sw,1.06,1.0,640,900,600,960,()=>{templeIn(t);ganesh(740,1490,1.15,t);putLive(LV.bn,l,t,290,1500,520,1)});tape('"दूध वाला चमत्कार"',540,250,72,cl(l/.25))}
function yearTo(v0,v,cx,cy,size,p){if(p<=0)return;const n=Math.round(lerp(v0,v,ss(p)));x.save();x.globalAlpha=ss(p*3);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#2a1a10';x.fillText(String(n),cx,cy);x.restore()}
function S5(lt,t){const T=R(14)-R(11),sw=R(12)-R(11);if(lt<sw){skyV(['#7aa8d0','#b8d8e8','#f4e8c8','#f0d8a8']);x.fillStyle='rgba(16,14,20,.55)';x.fillRect(0,0,W,H);indiaMap(540,880,640,lt/.9,[.37,.27],'दिल्ली');tape('दिल्ली से शुरू…',540,250,70,cl(lt/.25));return}
  const l=lt-sw;kb(l,T-sw,1.0,1.08,540,1000,600,960,()=>{queueScene(t,l);for(let i=0;i<7;i++){const px=120+i*95,fy=1330-i*14;putLive(i%2?LV.m:LV.bn,l,t+i,px,fy,330-i*12,1)}});
  if(lt>R(13)-R(11))factCard('↗','लंबी कतारें',540,440,(lt-(R(13)-R(11)))/.35,44);tape('मंदिरों के बाहर…',540,250,70,cl(l/.25))}
function S6(lt,t){const T=R(16)-R(14);const k=1+.08*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);templeIn(t,1);ganesh(760,1490,1.0,t);putLive(LV.bq,lt,t,330,1500,600,1);x.restore();
  qmarks(lt,[[200,560,-.12]]);tape(lt<R(15)-R(14)?'चम्मच से दूध…':'आख़िर कैसे गायब?',540,250,68,cl(lt/.25))}
function S7(lt,t){const T=R(18)-R(16);x.fillStyle='#0e1a24';x.fillRect(0,0,W,H);const s=1+.15*ss(lt/T);x.save();x.translate(540,860);x.scale(s,s);glowAt(0,0,420,'rgba(143,227,255,.3)');
  x.fillStyle='#fbfaf4';x.beginPath();x.moveTo(0,-230);x.bezierCurveTo(60,-120,170,0,170,90);x.arc(0,90,170,0,Math.PI);x.bezierCurveTo(-170,0,-60,-120,0,-230);x.fill();x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.ellipse(-60,60,30,50,-.3,0,6.28);x.fill();x.restore();
  factCard('!','एक बूँद की ताक़त',540,1245,(lt-(R(17)-R(16)))/.35,44);tape('जवाब…',540,250,74,cl(lt/.25))}
function S8(lt,t){const T=R(21)-R(18);kb(lt,T,1.0,1.08,540,960,540,920,()=>{templeIn(t);ganesh(540,1420,.8,t);putLive(LV.bn,lt,t,220,1500,500,1);putLive(LV.ss,lt,t,870,1500,520,1)});
  tape(lt<R(19)-R(18)?'आपका अंदाज़ा?':'आस्था और विज्ञान',540,250,72,cl(lt/.25))}
function S9(lt,t){const T=R(23)-R(21);kb(lt,T,1.06,1.0,540,960,540,960,()=>{templeIn(t,1);ganesh(780,1490,1.0,t);putLive(LV.s,lt,t,330,1500,600,1)});
  lab('वैज्ञानिकों की टीम',540,420,50,lt/.3,'#8FE3FF');if(lt>R(22)-R(21))factCard('+','दूध में रंग मिलाया',540,530,(lt-(R(22)-R(21)))/.35,42)}
function S10(lt,t){const T=R(26)-R(23);PINK=1;const f=ss((lt-(R(24)-R(23))+.2)/1.4);kb(lt,T,1.0,1.1,560,1000,600,1060,()=>{feedScene(lt,t,Math.max(0,1-lt/1.0),{flow:f})});PINK=0;
  if(lt>R(25)-R(23))chip('मूर्ति के आगे बहता दिखा!',540,400,52,(lt-(R(25)-R(23)))/.3,'#f08ac0','#111',-.03);tape(lt<R(24)-R(23)?'चम्मच खाली होता गया…':'रंगीन दूध…',540,250,66,cl(lt/.25))}
function S11(lt,t){const T=R(30)-R(26);PINK=1;dropZoom(t,(lt-(R(28)-R(26))+.3)/1.8,(lt-(R(28)-R(26)))/2.2);PINK=0;
  factCard('1','केशिका क्रिया',300,420,(lt-(R(27)-R(26)))/.35,42);factCard('2','सतह तनाव',300,530,(lt-(R(27)-R(26))-.7)/.35,42);
  if(lt>R(29)-R(26))chip('नीचे बह जाता है',330,1060,52,(lt-(R(29)-R(26)))/.3,'#8FE3FF','#111',.03);tape(lt<R(28)-R(26)?'इसे कहते हैं…':'पत्थर से चिपककर…',540,250,66,cl(lt/.25))}
function S12(lt,t){const T=R(34)-R(30);kb(lt,T,1.06,1.0,540,960,540,960,()=>{templeIn(t);ganesh(540,1420,.85,t);putLive(LV.bn,lt,t,210,1500,520,1);putLive(LV.ss,lt,t,880,1500,520,1)});
  factCard('✓','जो देखा, सच था',540,430,(lt-(R(31)-R(30)))/.35,42);if(lt>R(32)-R(30))factCard('=','पीछे छिपा विज्ञान',540,540,(lt-(R(33)-R(30)))/.35,42);tape('लोगों ने जो देखा…',540,250,66,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{templeIn(t,2);ganesh(540,1440,.72,t);putLive(LV.bn,9,t,210,1500,500,1);putLive(LV.ss,9,t,880,1500,500,1)},{cmt:'हाँ या ना',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(34)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'match',d:.5},{at:R(5),f:S3,tr:'whip',d:.4},{at:R(8),f:S4,tr:'leak',d:.5},{at:R(11),f:S5,tr:'push',d:.5},{at:R(14),f:S6,tr:'dip',d:.5},{at:R(16),f:S7,tr:'iris2',d:.6},{at:R(18),f:S8,tr:'fade',d:.5},{at:R(21),f:S9,tr:'whip',d:.4},{at:R(23),f:S10,tr:'match',d:.5},{at:R(26),f:S11,tr:'push',d:.5},{at:R(30),f:S12,tr:'leak',d:.6},{at:R(34),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'bell',.45);ev(.1,'hit',.5);ev(R(1),'swell',.4);ev(R(2),'hit',.6);ev(R(2)+.3,'shankh',.4);ev(R(3)-.3,'whoosh',.35);ev(R(4),'boom',.5);ev(R(5)-.2,'whoosh',.4);ev(R(6),'riser',.4);ev(R(7),'hit',.55);
  ev(R(8)-.3,'whoosh',.4);ev(R(8),'tick',.4);ev(R(9),'hit',.5);ev(R(10),'bell',.45);ev(R(11)-.3,'whoosh',.35);ev(R(13),'hit',.45);ev(R(14)-.3,'whoosh',.35);ev(R(15),'riser',.5);ev(R(16),'hit',.55);ev(R(17),'water',.45);
  ev(R(18)-.3,'whoosh',.35);ev(R(21)-.3,'whoosh',.4);ev(R(22),'water',.4);ev(R(23)-.3,'whoosh',.35);ev(R(24),'hit',.5);ev(R(25),'water',.45);ev(R(26)-.3,'whoosh',.35);ev(R(27),'hit',.5);ev(R(28),'water',.4);ev(R(29),'hit',.45);
  ev(R(30)-.3,'whoosh',.4);ev(R(31),'bell',.4);ev(R(33),'swell',.4);outroHumanEv(R(34),{c:.5})}
