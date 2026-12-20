var BIGF=1,CAPY=1420;
// 11 Chenab rail bridge (Reasi, J&K) — trend26 "engineering doc". PALETTE: Himalayan slate blue + steel silver + signal saffron. Signature: the giant arch that glows as a rainbow when the raaz lands; a Vande-Bharat-style train keeps crossing the deck.
TONE={warm:'rgba(255,190,120,.08)',shadow:'rgba(20,40,70,.24)',k:1};CAPC=['#FFB347','#8FD8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[39];
KEYW=['एफ़िल','ऊँचा','रेल','पुल!','खाई','उनसठ','मीटर','ट्रेन!','आँधी,','भूकंप,','धमाकों','सीना','चिनाब','सबसे','उद्घाटन','गिरता','इंद्रधनुष','आकार','उनहत्तर','स्टील','आर्च','पहाड़ों','साठ','आठ','भूकंप','धमाका','कंक्रीट','बीस','साल','पैंतीस','हाँ','ना?'];
function hardhat(col='#f4c430'){return (g,u,sp,rx,ry)=>{const y0=-ry*.45;g.beginPath();g.moveTo(-rx*1.1,y0);g.bezierCurveTo(-rx*1.08,y0-ry*1.0,rx*1.08,y0-ry*1.0,rx*1.1,y0);g.closePath();const gr=g.createLinearGradient(-rx,0,rx,0);gr.addColorStop(0,shd(col,.25));gr.addColorStop(1,shd(col,-.25));g.fillStyle=gr;g.fill();
  g.fillStyle=shd(col,-.3);g.beginPath();g.ellipse(0,y0,rx*1.3,u*.05,0,0,2*Math.PI);g.fill();g.fillStyle=shd(col,.35);g.fillRect(-u*.03,y0-ry*.74,u*.06,ry*.72)}}
const ENG=person({female:1,skin:'#b07a52',top:'kurta',topCol:'#e8762a',bottom:'pants',botCol:'#2a3a5a',crown:hardhat('#f4c430'),hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,shoe:'#2a2018'});
const LOCO=person({skin:'#9a6a46',top:'kurta',topCol:'#e8e4da',bottom:'pants',botCol:'#22304a',crown:railCap('#1c2a4a'),mous:'#14100c',hair:RH.short('#14100c'),shoe:'#1a1410'});
const KAKA=person({skin:'#d0a27a',top:'kurta',topCol:'#6a4a7a',bottom:'pants',botCol:'#4a4a42',hair:RH.short('#d8d0c4'),beard:'#e0d8cc',mous:'#e0d8cc',shoe:'#2a2018'});
const LV={};
function setup(){LV.e=LIVE(ENG,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,1,.5));
  LV.eq=LIVE(ENG,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,2,.6));
  LV.es=LIVE(ENG,(lt,t)=>idle({rsh:.06,rel:.15,lsh:.06,lel:.15,head:.05},t,3,.5));
  LV.l=LIVE(LOCO,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,4,.5));
  LV.ls=LIVE(LOCO,(lt,t)=>idle({rsh:.06,rel:.15,lsh:.06,lel:.1,head:-.05},t,5,.5));
  LV.k=LIVE(KAKA,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.4)/.6)),t,6,.5));
  LV.ks=LIVE(KAKA,(lt,t)=>idle({rsh:.06,rel:.12,lsh:.06,lel:.12,head:.08},t,7,.5))}
// ---- world ----
const DECK=690,AXL=130,AXR=950,ABY=1250,APX=730;
function csky(t,m){skyV([['#4f7fb4','#94bcdc','#d6e6ee','#eef0e6'],['#141a26','#262f3e','#3c4656','#4c5664'],['#33416e','#b8706a','#eea86a','#f6d6a0']][m]);
  if(m!=1){glowAt(m==2?820:800,m==2?520:360,380,m==2?'rgba(255,190,110,.55)':'rgba(255,250,220,.45)');x.fillStyle=m==2?'#ffd890':'#fffbe8';x.beginPath();x.arc(m==2?820:800,m==2?520:360,m==2?54:44,0,6.28);x.fill()}
  snowPeaks(820,m==1?'#3a4450':'#7a8ca4',m==1?'#8a96a6':'#f0f4f8',5);cloudBank(t,280,m==1?'rgba(30,36,48,.75)':'rgba(255,255,255,.35)',5,m==1?60:8)}
function cliffY(px){const L=[[-300,560],[40,680],[90,1000],[170,1360],[400,1740]];const q=px<=540?px:1080-px;for(let i=0;i<L.length-1;i++){const [a,b]=L[i],[c,d]=L[i+1];if(q>=a&&q<=c)return b+(d-b)*(q-a)/(c-a)}return 1800}
function cliffs(dk){for(const sd of [0,1]){x.save();if(sd){x.translate(W,0);x.scale(-1,1)}const g=x.createLinearGradient(0,600,400,1700);g.addColorStop(0,shd('#6a6450',dk));g.addColorStop(1,shd('#3e3a30',dk));x.fillStyle=g;
    x.beginPath();x.moveTo(-300,560);x.lineTo(40,680);x.lineTo(90,1000);x.lineTo(170,1360);x.lineTo(400,1740);x.lineTo(380,2000);x.lineTo(-300,2000);x.closePath();x.fill();
    x.strokeStyle=shd('#2e2a22',dk);x.lineWidth=4;for(let i=0;i<9;i++){const yy=720+i*110;x.beginPath();x.moveTo(-40,yy);x.lineTo(cliffY(0)>0?60+i*32:0,yy+40);x.stroke()}
    x.fillStyle=shd('#2e4a2e',dk);for(let i=0;i<12;i++){const px=-60+hash(i+sd*7)*300,py=760+hash(i+3+sd)*900;if(px>cliffY(0)*0+((py-560)/1180)*380-20)continue;x.beginPath();x.moveTo(px,py-46);x.lineTo(px-18,py);x.lineTo(px+18,py);x.closePath();x.fill()}x.restore()}}
function archY(px,off=0){const h=(AXR-AXL)/2,c=(AXL+AXR)/2,u=(px-c)/h;return ABY-(ABY-APX-off)*(1-u*u)+off}
function bridge(t,o={}){const st=o.blue?'#cfe8ff':'#9aa4b0',dk=o.blue?'#9cc4ec':'#5c6672';x.save();x.lineCap='round';
  // approach piers
  for(let px=-260;px<=1340;px+=74){const top=DECK+20;let bot;if(px>AXL+30&&px<AXR-30)bot=archY(px)-8;else bot=Math.min(cliffY(px),1700);if(bot<=top+10)continue;x.fillStyle=o.blue?'rgba(207,232,255,.9)':shd('#8a8e94',(px%148?0:-.08));const w=px>AXL&&px<AXR?10:26;x.fillRect(px-w/2,top,w,bot-top)}
  // arch: two chords + truss
  const N=36;const pts=(off)=>{const a=[];for(let i=0;i<=N;i++){const px=AXL+(AXR-AXL)*i/N;a.push([px,archY(px,off)])}return a};const A=pts(0),B=pts(46);
  x.strokeStyle=st;x.lineWidth=12;for(const C of [A,B]){x.beginPath();C.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()}
  x.lineWidth=5;x.strokeStyle=dk;x.beginPath();for(let i=0;i<N;i++){x.moveTo(A[i][0],A[i][1]);x.lineTo(B[i+1][0],B[i+1][1]);x.moveTo(B[i][0],B[i][1]);x.lineTo(A[i][0],A[i][1])}x.stroke();
  if(o.rb>0){const RB=['#e8403a','#f08a2a','#f4d03a','#5ac85a','#3a9ae8','#4a5ad8','#9a4ad8'];x.save();x.globalAlpha=.85*cl(o.rb);x.shadowColor='rgba(255,255,255,.8)';x.shadowBlur=24;RB.forEach((c,j)=>{x.strokeStyle=c;x.lineWidth=7;x.beginPath();const off=-6+j*9;for(let i=0;i<=N;i++){const px=AXL+(AXR-AXL)*i/N;if(i/N>cl(o.rb*1.3))break;const py=archY(px,off+8);i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()});x.restore()}
  // deck
  x.fillStyle=o.blue?'#e4f2ff':'#6a7480';x.fillRect(-300,DECK,W+600,22);x.fillStyle=o.blue?'#9cc4ec':'#3c444e';x.fillRect(-300,DECK+22,W+600,8);x.strokeStyle=o.blue?'#e4f2ff':'#c0c6cc';x.lineWidth=2;x.beginPath();x.moveTo(-300,DECK-16);x.lineTo(W+300,DECK-16);x.stroke();
  for(let px=-300;px<W+300;px+=30){x.beginPath();x.moveTo(px,DECK-16);x.lineTo(px,DECK);x.stroke()}
  if(o.flags){for(let i=0;i<14;i++){const px=60+i*70;x.fillStyle=['#ff9933','#ffffff','#138808'][i%3];x.beginPath();x.moveTo(px,DECK-60);x.lineTo(px+28,DECK-50+Math.sin(t*4+i)*4);x.lineTo(px,DECK-40);x.closePath();x.fill();x.fillStyle='#ddd';x.fillRect(px-2,DECK-62,3,46)}}
  x.restore()}
function train(x0,t,n=5){for(let i=0;i<n;i++){const cx=x0-i*196;x.save();x.fillStyle='rgba(0,0,0,.25)';x.fillRect(cx-190,DECK-6,188,6);
  x.fillStyle='#f4f4f0';if(i==0){x.beginPath();x.moveTo(cx-188,DECK-64);x.lineTo(cx-20,DECK-64);x.quadraticCurveTo(cx+18,DECK-56,cx+22,DECK-8);x.lineTo(cx-188,DECK-8);x.closePath();x.fill()}else{rr(cx-188,DECK-64,184,56,10);x.fill()}
  x.fillStyle='#1e4fa0';x.fillRect(cx-188,DECK-24,i?184:206,7);x.fillStyle='#ff8a1e';x.fillRect(cx-188,DECK-16,i?184:208,5);x.fillStyle='#22303e';for(let j=0;j<6;j++)x.fillRect(cx-178+j*28,DECK-54,20,16);if(i==0){x.fillStyle='#22303e';x.fillRect(cx-6,DECK-54,20,18)}x.restore()}}
function ledge(dk=0){x.fillStyle=shd('#5a5446',dk);x.beginPath();x.moveTo(-100,1720);x.quadraticCurveTo(540,1660,1180,1720);x.lineTo(1180,2000);x.lineTo(-100,2000);x.closePath();x.fill();x.fillStyle=shd('#7a7262',dk);x.fillRect(-100,1712,W+200,14);
  x.fillStyle=shd('#8a8272',dk);for(let i=0;i<12;i++){x.fillRect(i*96+10,1640,22,80)}x.fillRect(-100,1632,W+200,14)}
function world(t,o={}){const m=o.m||0,dk=m==1?-.3:(m==2?-.1:0);csky(t,m);ridge(900,90,4,m==1?'#2e3640':'#5c6e84',0,t);mist(t,1000,m==1?.1:.18);river(t,1720,m==1?'#304048':'#4a7a86',m==1?'#1a242a':'#22414a',5);cliffs(dk);bridge(t,o);if(o.tr!=null)train(o.tr,t,o.n||5);if(o.ledge)ledge(dk)}
function cam(s,cx,cy,draw){x.save();x.translate(540,960);x.scale(s,s);x.translate(-cx,-cy);draw();x.restore()}
function shake(k,t){if(k>0)x.translate(Math.sin(t*67)*14*k,Math.cos(t*53)*10*k)}
function eiffel(cx,by,h,col,dash){x.save();x.translate(cx,by);const s=h/1000;x.scale(s,s);x.beginPath();x.moveTo(-260,0);x.quadraticCurveTo(-120,-300,-60,-560);x.lineTo(-22,-880);x.lineTo(-6,-1000);x.lineTo(6,-1000);x.lineTo(22,-880);x.lineTo(60,-560);x.quadraticCurveTo(120,-300,260,0);x.lineTo(170,0);x.quadraticCurveTo(0,-250,-170,0);x.closePath();
  if(dash){x.setLineDash([22,14]);x.strokeStyle=col;x.lineWidth=7/s;x.stroke();x.setLineDash([]);x.fillStyle='rgba(255,255,255,.08)';x.fill()}else{x.fillStyle=col;x.fill()}
  x.fillStyle=col;x.fillRect(-150,-330,300,22);x.fillRect(-72,-600,144,16);x.restore()}
function windLines(t,n,a){x.save();x.strokeStyle=`rgba(220,230,240,${a})`;x.lineWidth=3;for(let i=0;i<n;i++){const yy=hash(i)*1300+200,xx=((hash(i+4)*W+t*1600*(1+hash(i)))%(W+600))-300;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+180+hash(i+2)*120,yy+10);x.stroke()}x.restore()}
function blast(cx,cy,k){if(k<=0||k>=1)return;x.save();const r=60+340*k;const g=x.createRadialGradient(cx,cy,4,cx,cy,r);g.addColorStop(0,`rgba(255,250,210,${1-k})`);g.addColorStop(.4,`rgba(255,150,40,${.9*(1-k)})`);g.addColorStop(1,'rgba(80,30,10,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();
  x.fillStyle=`rgba(60,50,40,${1-k})`;for(let i=0;i<14;i++){const a=hash(i)*6.28,d=r*(.6+hash(i+3)*.6);x.fillRect(cx+Math.cos(a)*d,cy+Math.sin(a)*d*.7,10,10)}x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(2);cam(1.0+.06*ss(lt/T),540,980,()=>{world(t,{tr:lt>R(1)?-300+(lt-R(1))*520:null});const a=ss((lt-.2)/.5);x.save();x.globalAlpha=a*.9;eiffel(540,1740,966,'#ffe0a0',1);x.restore()});
  if(lt>.3)lab('एफ़िल ~324 मी',540,840,42,(lt-.5)/.4,'#ffe0a0');tape(lt<R(1)?'एफ़िल टावर से भी ऊँचा!':'एक रेल पुल!',540,250,72,cl(lt/.25))}
function S2(lt,t){const b3=R(3)-R(2),b4=R(4)-R(2);let s,cy;if(lt<b3){const k=ss(lt/b3);s=1.5;cy=lerp(760,1520,k)}else if(lt<b4){const k=ss((lt-b3)/(b4-b3));s=lerp(1.5,1.0,k);cy=lerp(1520,1000,k)}else{s=1.0;cy=1000}
  cam(s,540,cy,()=>{world(t,{tr:lt>b4-.4?-200+(lt-b4+.4)*700:null});if(lt>b3){const yy=lerp(1730,DECK,eo((lt-b3)/1.2));x.save();x.strokeStyle='#FFB347';x.lineWidth=7;x.setLineDash([20,12]);x.beginPath();x.moveTo(1000,1730);x.lineTo(1000,yy);x.stroke();x.setLineDash([]);x.fillRect(970,1726,60,8);x.fillRect(970,yy-4,60,8);x.restore()}});
  if(lt>b3)countTo(359,' मीटर',540,440,120,(lt-b3)/1.4);tape(lt<b3?'नीचे गहरी खाई… चिनाब नदी':(lt<b4?'नदी से 359 मीटर ऊपर':'दौड़ती ट्रेन!'),540,250,64,cl(lt/.25))}
function S3(lt,t){const b6=R(6)-R(5),b7=R(7)-R(5),b8=R(8)-R(5),b9=R(9)-R(5);const calm=ss((lt-b8)/1.2);const sh=lt>b6&&lt<b6+.9?(1-(lt-b6)/.9):0;
  x.save();shake(sh,t);cam(1.0+.04*ss(lt/5),540,980,()=>{world(t,{m:calm>.5?0:1,tr:lt>b8?-250+(lt-b8)*420:null,ledge:lt>b9});if(calm<.6){rainFall(t,140,'rgba(200,210,230,'+(.35*(1-calm))+')');windLines(t,22,.5*(1-calm))}blast(300,1100,(lt-b7)/.9);
    if(lt>b9)putLive(LV.e,lt-b9,t,250,1500,600,1)});x.restore();
  if(lt>b6&&lt<b6+.12){x.fillStyle='rgba(255,255,255,.35)';x.fillRect(0,0,W,H)}if(lt<b6&&lt>.1&&lt<.3)boltPath(700,0,620,640,3,6,1);
  const so=lt>b8?(lt-b8)/.5:0;chip('आँधी',230,440,50,lt/.3,'#8FD8FF','#111',0,so);chip('भूकंप',540,440,50,(lt-b6)/.3,'#FFB347','#111',0,so);chip('धमाका',850,440,50,(lt-b7)/.3,'#ff7a5a','#111',0,so);
  tape(lt<b8?'ख़तरे ही ख़तरे…':'फिर भी सीना ताने खड़ा!',540,250,66,cl(lt/.25))}
function S4(lt,t){const b11=R(11)-R(10),b12=R(12)-R(10);if(lt<b12){csky(t,0);x.fillStyle='rgba(10,16,26,.62)';x.fillRect(0,0,W,H);indiaMap(540,900,700,lt/.9,[.33,.08],'जम्मू-कश्मीर • रियासी');tape('जम्मू-कश्मीर',540,250,76,cl(lt/.25));if(lt>b11)lab('चिनाब रेल पुल',540,1180,60,(lt-b11)/.35,'#FFB347');return}
  const l=lt-b12;cam(1.12-.1*ss(l/3),540,960,()=>world(t,{tr:-150+l*380}));tape('चिनाब रेल पुल',540,250,76,cl(l/.25));factCard('#1','दुनिया का सबसे ऊँचा रेलवे आर्च पुल',540,430,(l-.3)/.4,38)}
function S5(lt,t){const T=R(17)-R(14);cam(1.0+.05*ss(lt/T),540,960,()=>{world(t,{flags:1,ledge:1,tr:-120+lt*240});putLive(LV.l,lt,t,270,1500,560,1);putLive(LV.es,lt,t,820,1500,540,1)});
  tape(lt<R(16)-R(14)?'6 जून 2025':'उद्घाटन!',540,250,76,cl(lt/.25));factCard('6','जून 2025 — ट्रेनें शुरू',540,410,(lt-(R(16)-R(14)))/.4,42)}
function S6(lt,t){const T=R(19)-R(17);cam(1.0+.06*ss(lt/T),540,940,()=>{world(t,{m:2,ledge:1});putLive(LV.eq,lt,t,540,1500,620,1)});qmarks(lt,[[860,620,.15],[210,700,-.12]]);
  tape(lt<R(18)-R(17)?'इतनी ऊँचाई पर…':'गिरता क्यों नहीं?',540,250,72,cl(lt/.25))}
function S7(lt,t){const T=R(21)-R(19),b20=R(20)-R(19);cam(1.0+.04*ss(lt/T),540,960,()=>{world(t,{ledge:1,rb:(lt-b20+.2)/1.0,tr:-300+lt*200});putLive(LV.e,lt,t,230,1500,460,1)});
  tape(lt<b20?'जवाब…':'इंद्रधनुष जैसा आकार!',540,250,70,cl(lt/.25));if(lt>b20+.6)lab('आर्च = ताक़त',540,440,54,(lt-b20-.6)/.4,'#8FD8FF')}
function S8(lt,t){const T=R(24)-R(21);cam(1.0+.05*ss(lt/T),540,960,()=>{world(t,{m:0,ledge:1,tr:-200+lt*300});putLive(LV.k,lt,t,270,1500,540,1);putLive(LV.ls,lt,t,820,1500,580,1)});
  tape(lt<R(22)-R(21)?'आपका अंदाज़ा? कमेंट करें':'भारत का इंजीनियरिंग कमाल',540,250,62,cl(lt/.25))}
function blueBg(){x.fillStyle='#0e2a4a';x.fillRect(-300,-300,W+600,H+600);x.strokeStyle='rgba(140,190,240,.16)';x.lineWidth=2;for(let i=0;i<40;i++){x.beginPath();x.moveTo(i*60-300,-300);x.lineTo(i*60-300,H+300);x.moveTo(-300,i*60-300);x.lineTo(W+300,i*60-300);x.stroke()}}
function S9(lt,t){const b26=R(26)-R(24),b27=R(27)-R(24);blueBg();x.save();x.strokeStyle='rgba(207,232,255,.7)';x.lineWidth=4;x.beginPath();for(let px=-100;px<=1180;px+=20){const y=cliffY(px);px==-100?x.moveTo(px,y):x.lineTo(px,y)}x.stroke();x.restore();bridge(t,{blue:1});
  const d=ss((lt-.2)/.8);x.save();x.strokeStyle='#FFB347';x.lineWidth=5;x.beginPath();x.moveTo(540-410*d,600);x.lineTo(540+410*d,600);x.stroke();x.beginPath();x.moveTo(AXL,580);x.lineTo(AXL,620);x.moveTo(AXR,580);x.lineTo(AXR,620);x.stroke();x.restore();
  countTo(469,' मीटर आर्च',540,520,84,(lt-.2)/1.2);if(lt>b26-.6)train(-100+(lt-b26+.6)*260,t,3);
  if(lt>b26){for(let i=0;i<3;i++)arrowL(380+i*160,DECK-160,380+i*160,DECK-40,(lt-b26-i*.12)/.4,'#FFB347',10);lab('ट्रेन का वज़न',540,410,46,(lt-b26)/.4,'#FFB347')}
  if(lt>b27){arrowL(500,APX+60,AXL+30,ABY-30,(lt-b27)/.7,'#ff6a4a',14);arrowL(580,APX+60,AXR-30,ABY-30,(lt-b27)/.7,'#ff6a4a',14);x.save();x.globalAlpha=.5*ss((lt-b27-.6)/.4)*(.6+.4*Math.sin(t*6));x.fillStyle='#ff6a4a';x.beginPath();x.arc(AXL,ABY,60,0,6.28);x.arc(AXR,ABY,60,0,6.28);x.fill();x.restore()}
  tape(lt<b27?'स्टील आर्च':'वज़न → दोनों पहाड़ों में',540,250,66,cl(lt/.25))}
function S10(lt,t){const b29=R(29)-R(28),b30=R(30)-R(28),b31=R(31)-R(28);const qk=lt>b30&&lt<b31+.3?.7:0;x.save();shake(qk,t);cam(1.0+.04*ss(lt/7),540,980,()=>{world(t,{m:1,tr:-200+lt*160});windLines(t,lt>b29?40:16,lt>b29?.6:.3);rainFall(t,100)});x.restore();
  if(lt>b29)countTo(260,' किमी/घंटा',540,430,96,(lt-b29)/2.2,'#8FD8FF');if(lt>b30)factCard('8','तीव्रता का भूकंप',540,1180,(lt-b30)/.35,46);stamp('झेल लेगा!',540,980,90,(lt-b31)/1.0,'#FFB347');
  tape(lt<b29?'इसे बनाया गया है…':(lt<b30?'आँधी':'भूकंप'),540,250,72,cl(lt/.25))}
function S11(lt,t){const b33=R(33)-R(32),T=R(34)-R(32);cam(1.0+.06*ss(lt/T),540,1000,()=>{csky(t,0);ridge(1100,90,6,'#5c6e84',0,t);x.fillStyle='#4e4a3e';x.fillRect(-300,1540,W+600,600);
    const g=x.createLinearGradient(340,0,740,0);g.addColorStop(0,'#c8c4bc');g.addColorStop(.5,'#e8e4dc');g.addColorStop(1,'#9a968e');x.fillStyle=g;x.fillRect(360,560,360,990);x.fillStyle='#6a7480';x.fillRect(250,520,580,60);
    x.strokeStyle='#7a8a9a';x.lineWidth=8;for(let i=0;i<6;i++){x.beginPath();x.moveTo(380,640+i*150);x.lineTo(700,640+i*150);x.stroke()}x.fillStyle='#5a544a';x.fillRect(300,1520,480,40);blast(830,1420,(lt-b33)/1.0);blast(240,1440,(lt-b33-.12)/1.0)});
  if(lt>b33&&lt<b33+.1){x.fillStyle='rgba(255,240,210,.5)';x.fillRect(0,0,W,H)}lab('स्टील + कंक्रीट',540,390,56,(lt-.3)/.4,'#8FD8FF');stamp('ब्लास्ट-प्रूफ़',540,1040,80,(lt-b33-.5)/1.0,'#ff6a4a');tape('खंभे भी…',540,250,72,cl(lt/.25))}
function S12(lt,t){const T=R(36)-R(34),b35=R(35)-R(34);cam(1.08-.06*ss(lt/T),540,960,()=>world(t,{m:2,tr:-200+lt*300}));countTo(120,' साल',540,450,140,(lt-b35)/1.3);tape('उम्र',540,250,80,cl(lt/.25));if(lt>b35+1.2)lab('2025 → 2145',540,580,48,(lt-b35-1.2)/.4,'#FFB347')}
function S13(lt,t){const b37=R(37)-R(36),b38=R(38)-R(36);blueBg();x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,1200,W,10);const base=1200,pxm=2.2;const g1=ss((lt-.1)/.8),g2=ss((lt-.4)/.9);
  eiffel(300,base,324*pxm*g1,'#ffe0a0');x.fillStyle='#cfe8ff';x.fillRect(720,base-359*pxm*g2,160,359*pxm*g2);x.fillStyle='#9aa4b0';x.fillRect(660,base-359*pxm*g2-14,280,18);
  lab('एफ़िल ~324 मी',300,1250,40,(lt-.6)/.4,'#ffe0a0');lab('चिनाब 359 मी',800,1250,40,(lt-.9)/.4,'#cfe8ff');
  if(lt>b37){const y1=base-324*pxm,y2=base-359*pxm;x.save();x.strokeStyle='#FFB347';x.lineWidth=5;x.setLineDash([12,10]);x.beginPath();x.moveTo(300,y1);x.lineTo(960,y1);x.stroke();x.setLineDash([]);x.restore();countTo(35,'+ मी',560,y2-60,70,(lt-b37)/.8,'#FFB347')}
  if(lt>b38)putLive(LV.eq,lt-b38,t,540,1500,420,ss((lt-b38)/.3));tape(lt<b38?'एफ़िल से ~35 मीटर ऊँचा':'पता था?',540,250,68,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{world(t,{m:2,ledge:1,tr:-300+((lt*180)%1900)});{const g=x.createLinearGradient(0,0,0,760);g.addColorStop(0,'rgba(22,18,44,.55)');g.addColorStop(.55,'rgba(22,18,44,.4)');g.addColorStop(1,'rgba(22,18,44,0)');x.fillStyle=g;x.fillRect(-300,-300,W+600,1060)}putLive(LV.ks,9,t,200,1500,400,1);putLive(LV.es,9,t,540,1500,420,1);putLive(LV.ls,9,t,880,1500,410,1)},{cmt:'हाँ या ना',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(39)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(5),f:S3,tr:'dip',d:.5},{at:R(10),f:S4,tr:'leak',d:.5},{at:R(14),f:S5,tr:'push',d:.5},{at:R(17),f:S6,tr:'fade',d:.6},{at:R(19),f:S7,tr:'iris2',d:.6},{at:R(21),f:S8,tr:'whip',d:.4},{at:R(24),f:S9,tr:'match',d:.5},{at:R(28),f:S10,tr:'dip',d:.5},{at:R(32),f:S11,tr:'push',d:.5},{at:R(34),f:S12,tr:'leak',d:.5},{at:R(36),f:S13,tr:'match',d:.5},{at:R(39),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'wind',.4);ev(.05,'hit',.6);ev(R(1),'boom',.5);ev(R(1)+.2,'train',.4);ev(R(2)-.3,'whoosh',.4);ev(R(2)+.2,'water',.35);ev(R(3),'hit',.6);ev(R(3)+.2,'tick',.3);ev(R(4),'train',.5);
  ev(R(5)-.3,'whoosh',.35);ev(R(5),'thunder',.55);ev(R(6),'rumble',.6);ev(R(6),'boom',.5);ev(R(7),'boom',.6);ev(R(8),'swell',.4);ev(R(9),'hit',.6);ev(R(10)-.3,'whoosh',.4);ev(R(10)+.4,'pop',.4);ev(R(11),'hit',.55);ev(R(12),'sparkle',.4);
  ev(R(14)-.3,'whoosh',.35);ev(R(14),'tick',.4);ev(R(16),'clap',.4);ev(R(17),'drone',.45);ev(R(18),'riser',.5);ev(R(19),'hit',.55);ev(R(20),'sparkle',.55);ev(R(21)-.25,'whoosh',.4);ev(R(24)-.3,'whoosh',.35);ev(R(24)+.2,'tick',.35);ev(R(26),'train',.4);ev(R(27),'hit',.55);
  ev(R(28)-.3,'whoosh',.35);ev(R(29),'wind',.6);ev(R(29),'hit',.55);ev(R(30),'rumble',.6);ev(R(30),'boom',.5);ev(R(31),'stamp',.6);ev(R(32)-.3,'whoosh',.35);ev(R(33),'boom',.65);ev(R(33)+.6,'stamp',.55);ev(R(34)-.3,'whoosh',.35);ev(R(35),'tick',.4);ev(R(36)-.3,'whoosh',.35);ev(R(37),'hit',.55);ev(R(38),'pop',.4);outroHumanEv(R(39),{c:.5})}
