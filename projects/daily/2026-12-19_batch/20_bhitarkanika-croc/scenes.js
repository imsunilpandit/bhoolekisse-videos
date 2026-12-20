var BIGF=1,CAPY=1420;
// 20 Bhitarkanika saltwater crocodiles, Odisha — trend26 "comeback-doc". PALETTE: mangrove green-brown + estuary silt + croc olive; past scenes in sepia. Signature: the count that climbs 95 -> 1,858.
TONE={warm:'rgba(240,200,120,.10)',shadow:'rgba(20,30,20,.24)',k:1};CAPC=['#FFC23A','#6FE0B0'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[18],OUTRO=P[33];
KEYW=['अठारह','सौ','मगरमच्छ','बीस','फ़ुट','पचास','पचानवे','भितरकनिका','ओडिशा','सत्तर','प्रतिशत','ख़त्म','अंडों','हिफ़ाज़त','शिकार','पचहत्तर','डांगमाल','बचाओ','अंडे','सुरक्षित','छब्बीस','अट्ठावन','वापसी','नाव'];
const STM=person({skin:'#8a5a3a',top:'kurta',topCol:'#6a7a4a',bottom:'pants',botCol:'#4a4a38',crown:railCap('#4a5a30'),mous:'#14100c',hair:RH.short('#14100c'),shoe:'#1a1410'});
const STW=person({female:1,skin:'#9a6a46',top:'kurta',topCol:'#3a6a6a',bottom:'pants',botCol:'#3a3a40',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),shoe:'#2a2018'});
const TOU=person({skin:'#b07a56',top:'kurta',topCol:'#d86a3a',bottom:'pants',botCol:'#3a3a48',hair:RH.short('#14100c'),mous:'#14100c'});
const TOW=person({female:1,skin:'#a87450',top:'blouse',topCol:'#e0a020',bottom:'saree',botCol:'#a02a4a',border:'#e0a020',pallu:'#a02a4a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1});
const LV={};
function setup(){LV.ms=LIVE(STM,(lt,t)=>idle({rsh:.2,rel:.1,lsh:.2,lel:.1,head:.04},t,1,.6));LV.mq=LIVE(STM,(lt,t)=>idle({rsh:.35,rel:-2.4,lsh:.15,lel:.1,head:.1},t,2,.6));LV.mp=LIVE(STM,(lt,t)=>idle(smoothPose({},{rsh:.45,rel:1.7,lsh:.12,lel:.1},ss((lt-.3)/.5)),t,3,.5));
  LV.ws=LIVE(STW,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.15,lel:.1,head:-.05},t,4,.6));LV.wh=LIVE(STW,(lt,t)=>idle({rsh:.35,rel:-2.3,lsh:.35,lel:-2.3},t,5,.5));LV.wp=LIVE(STW,(lt,t)=>idle(smoothPose({},{lsh:.45,lel:1.7,rsh:.12,rel:.1},ss((lt-.3)/.5)),t,6,.5));
  LV.tm=LIVE(TOU,(lt,t)=>idle({rsh:.35,rel:-2.4,lsh:.15,lel:.1,head:.08},t,7,.6));LV.tw=LIVE(TOW,(lt,t)=>idle(POSE.namaste,t,8,.5))}
// ---- world ----
function mangrove(t,sepia=0,dark=0){skyV(sepia?['#8a7458','#c8a878','#e8d4a8']:(dark?['#1a2a2a','#2a4038','#4a5a48']:['#7aa8b0','#b8d0c0','#e8e0c0']));glowAt(780,440,380,sepia?'rgba(255,230,180,.3)':'rgba(255,245,210,.35)');
  const tc=sepia?'#6a5a40':'#2e4a2a';for(let i=0;i<9;i++){const px=hash(i)*W;x.fillStyle=shd(tc,hash(i+1)*.2-.1);x.beginPath();x.ellipse(px,880+hash(i+2)*50,190,120,0,0,6.28);x.fill();x.strokeStyle=shd(tc,-.2);x.lineWidth=6;for(let j=-2;j<=2;j++){x.beginPath();x.moveTo(px+j*30,940);x.quadraticCurveTo(px+j*55,1000,px+j*70,1040);x.stroke()}}
  const g=x.createLinearGradient(0,1030,0,H);g.addColorStop(0,sepia?'#9a8a68':'#5a7a70');g.addColorStop(1,sepia?'#6a5a40':'#2a4a44');x.fillStyle=g;x.fillRect(-300,1030,W+600,H);
  x.strokeStyle=sepia?'rgba(255,240,210,.25)':'rgba(220,240,230,.3)';x.lineWidth=3;for(let i=0;i<16;i++){const yy=1060+hash(i)*800,xx=((hash(i+3)*W+t*30*(1+hash(i)))%(W+300))-150;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+80,yy);x.stroke()}}
function mudbank(y,sepia=0){x.fillStyle=sepia?'#7a6448':'#6a5a40';x.beginPath();x.moveTo(-300,H+300);x.lineTo(-300,y+40);x.quadraticCurveTo(540,y-60,W+300,y+40);x.lineTo(W+300,H+300);x.fill();x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<20;i++){x.beginPath();x.ellipse(hash(i)*W,y+60+hash(i+4)*500,50,8,0,0,6.28);x.fill()}}
// side-view crocodile, by = belly ground line. o.flip, o.jaw 0..1, o.mood, o.col
function croc(cx,by,s,t,o={}){x.save();x.translate(cx,by);x.scale(s*(o.flip?-1:1),s);const c=o.col||'#4a5a2e',d=shd(c,-.3),l=shd(c,.2);const br=Math.sin(t*1.4)*2;
  x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,6,420,22,0,0,6.28);x.fill();
  // tail
  x.fillStyle=c;x.beginPath();x.moveTo(-150,-80);x.quadraticCurveTo(-380,-60+Math.sin(t*1.2)*10,-560,-10+Math.sin(t*1.2)*16);x.quadraticCurveTo(-380,-10,-150,-10);x.fill();
  x.fillStyle=d;for(let i=0;i<9;i++){const u=i/9,px=-170-u*360,py=lerp(-82,-22,u)+Math.sin(t*1.2)*u*12;x.beginPath();x.moveTo(px-12,py);x.lineTo(px,py-20*(1-u*.6));x.lineTo(px+12,py);x.fill()}
  // legs
  x.fillStyle=d;[[-110,1],[130,-1]].forEach(([lx])=>{x.beginPath();x.moveTo(lx-26,-40);x.lineTo(lx-40,0);x.lineTo(lx+30,0);x.lineTo(lx+20,-40);x.fill()});
  // body
  const g=x.createLinearGradient(0,-150,0,-10);g.addColorStop(0,l);g.addColorStop(1,c);x.fillStyle=g;x.beginPath();x.ellipse(0,-70+br,220,72,0,0,6.28);x.fill();x.fillStyle='#c8c090';x.beginPath();x.ellipse(10,-22+br,190,18,0,0,Math.PI);x.fill();
  x.fillStyle=d;for(let r=0;r<2;r++)for(let i=0;i<9;i++){x.beginPath();x.ellipse(-170+i*42,-126+r*24+br,12,7,0,0,6.28);x.fill()}
  [[-110,1],[130,-1]].forEach(([lx])=>{x.fillStyle=c;x.beginPath();x.moveTo(lx-30,-40);x.lineTo(lx-20,0);x.lineTo(lx+40,0);x.lineTo(lx+26,-40);x.fill();x.fillStyle=d;for(let k=0;k<3;k++){x.beginPath();x.arc(lx-12+k*22,2,7,0,6.28);x.fill()}});
  // head
  const jaw=o.jaw||0;x.save();x.translate(200,-80+br);x.fillStyle=c;x.beginPath();x.moveTo(-20,-46);x.quadraticCurveTo(80,-66,150,-40);x.lineTo(300,-26);x.quadraticCurveTo(330,-14,300,0);x.lineTo(40,10);x.lineTo(-20,30);x.closePath();x.fill();
  x.save();x.rotate(jaw*.35);x.fillStyle=shd(c,-.1);x.beginPath();x.moveTo(-10,8);x.lineTo(290,4);x.quadraticCurveTo(310,14,290,22);x.lineTo(0,36);x.closePath();x.fill();if(jaw>0){x.fillStyle='#e0a0a0';x.beginPath();x.moveTo(10,10);x.lineTo(280,6);x.lineTo(270,14);x.lineTo(10,24);x.fill()}x.restore();
  x.fillStyle='#f4f0e0';for(let i=0;i<10;i++){x.beginPath();x.moveTo(60+i*24,0);x.lineTo(66+i*24,10);x.lineTo(72+i*24,0);x.fill()}
  x.fillStyle=d;x.beginPath();x.arc(296,-26,6,0,6.28);x.fill();
  const bl=((t*.29)%1)>.965?.15:1;x.fillStyle=l;x.beginPath();x.ellipse(70,-58,34,26,0,0,6.28);x.fill();x.fillStyle='#d8b030';x.beginPath();x.ellipse(74,-60,20,16*bl,0,0,6.28);x.fill();x.fillStyle='#111';x.fillRect(72,-74*bl+(1-bl)*-60,5,28*bl);x.fillStyle='#fff';x.beginPath();x.arc(68,-66,4,0,6.28);x.fill();
  x.strokeStyle=d;x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(42,-80+(o.mood>0?-4:4));x.lineTo(104,-84+(o.mood>0?8:-4));x.stroke();
  x.strokeStyle='rgba(20,20,10,.5)';x.lineWidth=3;x.beginPath();x.moveTo(30,6);x.quadraticCurveTo(160,(o.mood<0?14:-4),290,2);x.stroke();x.restore();x.restore()}
// croc eyes/snout floating at the waterline
function crocFloat(cx,cy,s,t,ph=0){x.save();x.translate(cx,cy+Math.sin(t*1.5+ph)*3);x.scale(s,s);x.fillStyle='#3a4a26';x.beginPath();x.ellipse(0,0,200,16,0,Math.PI,0);x.fill();x.beginPath();x.ellipse(-40,-10,28,22,0,Math.PI,0);x.ellipse(40,-10,28,22,0,Math.PI,0);x.fill();x.beginPath();x.ellipse(170,-4,18,12,0,Math.PI,0);x.fill();
  x.fillStyle='#d8b030';x.beginPath();x.ellipse(-40,-16,14,10,0,0,6.28);x.ellipse(40,-16,14,10,0,0,6.28);x.fill();x.fillStyle='#111';x.fillRect(-42,-24,4,16);x.fillRect(38,-24,4,16);
  x.strokeStyle='rgba(220,240,230,.4)';x.lineWidth=3;x.beginPath();x.ellipse(0,4,230,14,0,0,Math.PI);x.stroke();x.restore()}
function eggsNest(cx,cy,n,p,glow=0){x.fillStyle='#6a4a2a';x.beginPath();x.ellipse(cx,cy+30,220,70,0,Math.PI,0);x.fill();for(let i=0;i<30;i++){x.fillStyle=['#7a5a30','#5a7a30','#8a6a3a'][i%3];x.beginPath();x.ellipse(cx-200+hash(i)*400,cy+10-hash(i+3)*50,22,8,hash(i+5)*3,0,6.28);x.fill()}
  if(glow>0)glowAt(cx,cy-10,260,'rgba(255,194,58,'+(.45*glow)+')');for(let i=0;i<n;i++){const q=cl(p*n-i);if(q<=0)continue;const px=cx-110+(i%6)*44+(Math.floor(i/6)%2)*20,py=cy-6-Math.floor(i/6)*26;x.save();x.translate(px,py);x.scale(back(q),back(q));x.fillStyle='#f4eedc';x.beginPath();x.ellipse(0,0,22,15,0,0,6.28);x.fill();x.restore()}}
function babyCroc(cx,cy,s,t,ph=0,flip=0){croc(cx,cy,s,t+ph,{col:'#6a7a3a',flip})}
function calPage(cx,cy,s,p,yr,mon){if(p<=0)return;x.save();x.translate(cx,cy);x.rotate(-.04);const k=ss(p*1.5);x.scale(s*k,s*k);x.fillStyle='#f4efe4';rr(-200,-180,400,360,16);x.fill();x.fillStyle='#2a6a4a';rr(-200,-180,400,100,16);x.fill();x.fillRect(-200,-110,400,30);
  x.fillStyle='#fff';x.font=F(800,52);x.textAlign='center';x.textBaseline='middle';x.fillText(mon,0,-128);x.fillStyle='#222';x.font=F(800,130);x.fillText(yr,0,40);x.restore()}
function tank(cx,cy,w,h,t){x.fillStyle='#8a8a80';rr(cx-w/2-14,cy-h/2-14,w+28,h+28,14);x.fill();const g=x.createLinearGradient(0,cy-h/2,0,cy+h/2);g.addColorStop(0,'#5a9aa0');g.addColorStop(1,'#3a6a70');x.fillStyle=g;rr(cx-w/2,cy-h/2,w,h,10);x.fill()}
function boat(cx,wy,s,t){x.save();x.translate(cx,wy+Math.sin(t*1.3)*4);x.scale(s,s);x.fillStyle='#7a3a20';x.beginPath();x.moveTo(-380,-120);x.lineTo(380,-120);x.quadraticCurveTo(330,20,250,40);x.lineTo(-250,40);x.quadraticCurveTo(-330,20,-380,-120);x.fill();x.fillStyle='#c8642a';x.fillRect(-380,-130,760,22);x.fillStyle='#e8d8a8';x.fillRect(-330,-90,660,10);x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(2);kb(lt,T,1.12,1.0,540,1150,540,1000,()=>{mangrove(t);[[300,1200,.6,0],[760,1260,.75,1],[520,1420,.95,2],[180,1560,.8,3],[860,1640,.9,4]].forEach(([a,b,c,d],i)=>{if(lt>i*.25)crocFloat(a,b,c,t,d)})});
  countTo(1800,'+',540,560,140,(lt-R(1))/1.6);tape(lt<R(1)?'यहाँ की नदियों में…':'1,800+ मगरमच्छ!',540,250,64,cl(lt/.25))}
function S2(lt,t){const T=R(4)-R(2);kb(lt,T,1.0,1.06,540,960,540,990,()=>{mangrove(t);mudbank(1080);croc(555,1300,.95,t,{mood:1})});
  x.save();x.globalAlpha=ss((lt-.5)/.5);x.strokeStyle='#FFC23A';x.lineWidth=8;x.setLineDash([18,12]);x.beginPath();x.moveTo(60,1640);x.lineTo(60+960*ss((lt-.5)/1),1640);x.stroke();x.restore();chip('20 फ़ुट से भी लंबे!',540,1680,50,(lt-1)/.4,'#FFC23A');tape(lt<R(3)-R(2)?'इनमें से कुछ…':'बीस फ़ुट+',540,250,64,cl(lt/.25))}
function S3(lt,t){const T=R(6)-R(4),b=R(5)-R(4);kb(lt,T,1.06,1.0,540,960,540,960,()=>{mangrove(t,1);crocFloat(560,1300,.8,t)});x.fillStyle='rgba(60,40,20,.25)';x.fillRect(0,0,W,H);
  countTo(95,'',540,640,200,(lt-b)/1.4,'#FFC23A');lab('बस करीब…',540,500,52,(lt-b)/.4);tape(lt<b?'पचास साल पहले…':'सिर्फ़ ~95 बचे!',540,250,64,cl(lt/.25),lt<b?{}:{fill:'#ff8a6a'})}
function S4(lt,t){const c=R(7)-R(6),T=R(9)-R(6);if(lt<c){mangrove(t,0,1);x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,0,W,H);indiaMap(540,880,680,lt/.6,[.68,.47],'भितरकनिका • ओडिशा');tape('ये है ओडिशा का…',540,250,62,cl(lt/.25));return}
  const l=lt-c;kb(l,T-c,2.0,1.0,790,1180,540,990,()=>{mangrove(t);mudbank(1080);croc(555,1300,.95,t,{mood:1})});tape('भितरकनिका',540,250,74,cl(l/.25),{fill:'#FFC23A'});factCard('1','खारे पानी के मगरमच्छों का सबसे बड़ा घर',540,420,(l-(R(8)-R(7)))/.4,34)}
function S5(lt,t){const T=R(11)-R(9);mangrove(t,0,1);x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,W,H);const p=ss(lt/1.6);x.save();x.lineWidth=60;x.strokeStyle='rgba(255,255,255,.15)';x.beginPath();x.arc(540,880,260,0,6.28);x.stroke();x.strokeStyle='#6FE0B0';x.beginPath();x.arc(540,880,260,-Math.PI/2,-Math.PI/2+6.28*.7*p);x.stroke();x.restore();
  countTo(70,'%',540,880,140,lt/1.6,'#6FE0B0');lab('भारत के खारे पानी के मगरमच्छ',540,1220,44,(lt-.4)/.4);tape(lt<R(10)-R(9)?'भारत के करीब 70%…':'यहीं रहते हैं!',540,250,62,cl(lt/.25))}
function S6(lt,t){const T=R(13)-R(11),b=R(12)-R(11);kb(lt,T,1.9,2.1,780,1150,780,1170,()=>{mangrove(t,0,1);mudbank(1080);croc(555,1300,.95,t,{mood:-1})});qmarks(lt,[[880,620,.15],[200,680,-.12]]);
  chip('95 → 1,800+',540,420,60,lt/.4,'#FFC23A');tape(lt<b?'ख़त्म होने के कगार से…':'फिर इतने कैसे?',540,250,62,cl(lt/.25))}
function S7(lt,t){const T=R(15)-R(13);kb(lt,T,1.0,1.2,540,1100,540,1150,()=>{mangrove(t,0,1);mudbank(1150);eggsNest(540,1300,18,1,.6+.4*Math.sin(t*3))});tape(lt<R(14)-R(13)?'क्योंकि जवाब…':'अंडों की हिफ़ाज़त में!',540,250,62,cl(lt/.25),{fill:'#FFC23A'})}
function S8(lt,t){const T=R(18)-R(15);kb(lt,T,1.04,1.0,540,960,540,960,()=>{mangrove(t);mudbank(1230);crocFloat(560,1130,.6,t);putLive(LV.ms,lt,t,250,1500,600,1);putLive(LV.ws,lt,t,830,1500,590,1)});tape(lt<R(16)-R(15)?'अंदाज़ा कमेंट करें':'ख़तरनाक जीवों के किस्से',540,250,60,cl(lt/.25))}
function S9(lt,t){const T=R(21)-R(18),b=R(19)-R(18);kb(lt,T,1.0,1.06,540,960,540,990,()=>{mangrove(t,1);mudbank(1080,1);if(lt<b)croc(555,1300,.95,t,{col:'#6a6040'});else for(let i=0;i<6;i++){const a=1-ss((lt-b-.6-i*.15)/.5)*(i%3?1:0);x.save();x.globalAlpha=Math.max(.15,a);babyCroc(190+(i%3)*330,1200+Math.floor(i/3)*440,.3,t,i,i%2);x.restore()}});x.fillStyle='rgba(60,40,20,.25)';x.fillRect(0,0,W,H);
  if(lt<b)stamp('शिकार',540,620,90,(lt-.3)/1,'#b03020');tape(lt<b?'पहले इनका शिकार होता था':'ज़्यादातर बच्चे नहीं बचते थे',540,250,58,cl(lt/.25))}
function S10(lt,t){const T=R(25)-R(21),b=R(23)-R(21);if(lt<b){mangrove(t,0,1);x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,W,H);calPage(540,800,1,(lt-.1)/.5,'1975','अप्रैल');stamp('शिकार बंद!',540,1150,80,(lt-(R(22)-R(21)))/1,'#2a8a5a');tape('फिर 1975 में…',540,250,62,cl(lt/.25));return}
  const l=lt-b;kb(l,T-b,1.06,1.0,540,960,540,960,()=>{mangrove(t);mudbank(1230);x.fillStyle='#e8dcc0';rr(330,820,420,110,12);x.fill();x.fillStyle='#2a4a2a';x.font=F(800,44);x.textAlign='center';x.textBaseline='middle';x.fillText('डांगमाल',540,875);x.fillStyle='#5a4030';x.fillRect(370,930,18,300);x.fillRect(692,930,18,300);putLive(LV.mq,l,t,230,1500,600,1);putLive(LV.ws,l,t,850,1500,590,1)});
  factCard('2','मगरमच्छ बचाओ योजना',540,420,(l-.3)/.4,44)}
function S11(lt,t){const T=R(28)-R(25),b=R(26)-R(25),c=R(27)-R(25);kb(lt,T,1.0,1.05,540,960,540,990,()=>{mangrove(t);mudbank(1230);if(lt<b){eggsNest(560,1160,18,1,.3)}else if(lt<c){tank(560,1120,520,200,t);for(let i=0;i<3;i++)babyCroc(420+i*140,1160,.22,t,i,i%2)}else{const k=ss((lt-c)/1);babyCroc(lerp(420,620,k),lerp(1250,1120,k),.3,t,0);crocFloat(760,1100,.4,t)}putLive(LV.wp,lt,t,830,1500,590,1)});
  factCard('3',lt<b?'जंगल से अंडे लाए':(lt<c?'बच्चे सुरक्षित पाले':'फिर नदी में छोड़े'),400,420,(lt-.2)/.4,42);tape(lt<b?'अंडे लाकर…':(lt<c?'सुरक्षित पाले गए':'नदियों में छोड़े गए'),540,250,60,cl(lt/.25))}
function S12(lt,t){const T=R(31)-R(28),b=R(29)-R(28),c=R(30)-R(28);mangrove(t,0,1);x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,W,H);
  const h1=40,h2=600*ss((lt-c)/1.3);x.fillStyle='#ff8a6a';x.fillRect(260,1220-h1,180,h1);x.fillStyle='#6FE0B0';x.fillRect(640,1220-h2,180,h2);lab('1975: ~95',350,1270,40,(lt-b)/.4);lab('2026',730,1270,40,(lt-b)/.4);
  countTo(1858,'',730,1220-h2-70,90,(lt-c)/1.3,'#6FE0B0');calPage(330,620,.55,(lt-b)/.5,'2026','जनवरी');tape(lt<b?'नतीजा?':'2026 की गिनती',540,250,64,cl(lt/.25))}
function S13(lt,t){const T=R(33)-R(31);kb(lt,T,1.0,1.06,540,960,540,990,()=>{mangrove(t);mudbank(1230);crocFloat(560,1130,.6,t);putLive(LV.ms,lt,t,250,1500,600,1);putLive(LV.wh,lt,t,830,1500,590,1)});tape(lt<R(32)-R(31)?'मगरमच्छों की ये वापसी':'आपको पता थी?',540,250,62,cl(lt/.25))}
function OUTD(t){mangrove(t);mudbank(1560);croc(770,1640,.5,t,{mood:1,flip:1});const bob=Math.sin(t*1.3)*4;putLive(LV.tm,9,t,380,1320+bob,720,1);putLive(LV.tw,9,t,690,1320+bob,690,1);boat(535,1360,1.25,t)}
function OUT(lt,t){outroHuman(lt,t,l=>OUTD(t),{cmt:'हाँ या ना',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(33)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(4),f:S3,tr:'dip',d:.5},{at:R(6),f:S4,tr:'iris2',d:.6},{at:R(9),f:S5,tr:'push',d:.5},{at:R(11),f:S6,tr:'leak',d:.5},{at:R(13),f:S7,tr:'match',d:.5},
  {at:R(15),f:S8,tr:'fade',d:.5},{at:R(18),f:S9,tr:'dip',d:.5},{at:R(21),f:S10,tr:'whip',d:.4},{at:R(25),f:S11,tr:'push',d:.5},{at:R(28),f:S12,tr:'match',d:.5},{at:R(31),f:S13,tr:'leak',d:.5},{at:R(33),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'water',.45);ev(.05,'hit',.55);ev(R(1),'boom',.6);ev(R(2)-.25,'whoosh',.4);ev(R(3),'hit',.55);ev(R(4)-.3,'whoosh',.35);ev(R(5),'boom',.55);ev(R(6)-.3,'whoosh',.4);ev(R(6)+.4,'pop',.4);ev(R(7),'boom',.5);ev(R(8),'pop',.4);
  ev(R(9)-.3,'whoosh',.35);ev(R(9),'riser',.4);ev(R(10),'hit',.5);ev(R(11)-.3,'whoosh',.35);ev(R(11),'riser',.5);ev(R(12),'hit',.55);ev(R(13)-.3,'whoosh',.35);ev(R(14),'hit',.5);ev(R(15)-.3,'whoosh',.3);
  ev(R(18)-.3,'whoosh',.35);ev(R(18)+.3,'stamp',.6);ev(R(19),'drone',.4);ev(R(21)-.25,'whoosh',.4);ev(R(21)+.2,'pop',.4);ev(R(22),'stamp',.6);ev(R(23),'whoosh',.4);ev(R(24),'pop',.4);ev(R(25)-.3,'whoosh',.35);ev(R(26),'pop',.35);ev(R(27),'water',.4);
  ev(R(28)-.3,'whoosh',.35);ev(R(28),'hit',.5);ev(R(30),'boom',.6);ev(R(31)-.3,'whoosh',.35);ev(R(32),'hit',.4);outroHumanEv(R(33),{c:.5})}
