var BIGF=1,CAPY=1420;
// 08 Tungnath — world's highest Shiva temple (~3,680 m), third of the Panch Kedar; Shiva as a bull hid from the Pandavas, his arms appeared here — trend26.
// PALETTE: glacier white + slate stone + rhododendron red + dusk violet. Signature: an altitude counter racing up a snowy ridge to a small stone temple.
TONE={warm:'rgba(255,180,120,.08)',shadow:'rgba(20,40,80,.26)',k:1};CAPC=['#FFB84A','#9FD8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[16],OUTRO=P[40];
KEYW=['बारह','हज़ार','सबसे','ऊँचा','छह','बर्फ़','डोली,','भुजाएँ','उत्तराखंड','तुंगनाथ','मीटर','पंच','केदार','तीसरा','महाभारत','पीछा','पांडव,','प्रायश्चित','बैल','भीम','धरती','कूबड़','केदारनाथ','रुद्रनाथ,','मध्यमहेश्वर','कल्पेश्वर','पाँचों'];
// ---- characters ----
function jata(col='#1a1410'){return (g,u,sp,rx,ry)=>{RH.short(col)(g,u,sp,rx,ry);
  let gr=g.createLinearGradient(0,-ry*1.7,0,-ry*.8);gr.addColorStop(0,shd(col,.22));gr.addColorStop(1,col);g.fillStyle=gr;g.beginPath();g.ellipse(0,-ry*1.2,rx*.55,ry*.46,0,0,2*PI);g.fill();
  g.strokeStyle=rgba('#ffffff',.14);g.lineWidth=u*.014;for(let i=0;i<4;i++){g.beginPath();g.ellipse(0,-ry*1.2,rx*(.5-i*.1),ry*(.4-i*.08),0,PI*1.1,PI*1.9);g.stroke()}
  g.fillStyle='#c9a227';g.fillRect(-rx*.5,-ry*.86,rx,u*.035);
  const mx=rx*.42,my=-ry*1.42,r=u*.075;g.fillStyle='#f6f2dc';g.beginPath();g.arc(mx,my,r,PI*.3,PI*1.7,false);g.arc(mx+r*.5,my,r*.82,PI*1.62,PI*.38,true);g.closePath();g.fill();
  const ey=-ry*.05;g.strokeStyle='#f4f0e6';g.lineWidth=u*.016;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-rx*.5,ey-u*.13-i*u*.028);g.quadraticCurveTo(0,ey-u*.145-i*u*.028,rx*.5,ey-u*.13-i*u*.028);g.stroke()}
  g.fillStyle='#c0181a';g.beginPath();g.ellipse(0,ey-u*.16,u*.012,u*.02,0,0,2*PI);g.fill()}}
const SHIVA=person({skin:'#7892b4',top:'bare',bottom:'dhoti',botCol:'#b8905a',border:'#6a3a1a',waist:'#8a5a2a',crown:jata(),kundal:1,necklace:'#5a3020',armband:'#8a6a4a',garland:1,browCol:'#14100c'});
const BHIMA=person({skin:'#8a5a36',top:'bare',bottom:'dhoti',botCol:'#a8301e',border:'#e0b020',waist:'#e0b020',crown:mukut('#c9a227','#2a6a3a'),kundal:1,necklace:'#d4a017',armband:'#d4a017',hair:RH.short('#100c0a'),mous:'#100c0a',build:1.3,gada:'hand'});
const YUDH=person({skin:'#b07a50',top:'bare',bottom:'dhoti',botCol:'#f0e0b0',border:'#c0302a',crown:mukut('#d4a017','#c0182a'),kundal:1,necklace:'#d4a017',hair:RH.short('#100c0a'),beard:'#1a1410',mous:'#1a1410',shawl:'#e8a030'});
const ARJ=person({skin:'#9a6a46',top:'bare',bottom:'dhoti',botCol:'#2a5a9a',border:'#e0b020',crown:mukut('#d4a017','#2a5a9a'),kundal:1,necklace:'#d4a017',armband:'#d4a017',hair:RH.short('#100c0a'),prop:PROP.bow});
const NAK=person({skin:'#b0805a',top:'bare',bottom:'dhoti',botCol:'#2a7a5a',border:'#e0b020',crown:mukut('#c9a227','#2a7a5a'),kundal:1,necklace:'#c9a227',hair:RH.short('#100c0a'),mous:'#100c0a'});
const SAH=person({skin:'#a8744e',top:'bare',bottom:'dhoti',botCol:'#7a3a8a',border:'#e0b020',crown:mukut('#c9a227','#7a3a8a'),kundal:1,necklace:'#c9a227',hair:RH.short('#100c0a')});
const BEAR1=person({skin:'#8a5a3a',top:'kurta',topCol:'#6a4a3a',bottom:'pants',botCol:'#3a3a44',crown:turban('#d8d0c0'),mous:'#1a1410',shoe:'#2a2020',shawl:'#a83a2a'});
const BEAR2=person({skin:'#9a6a44',top:'kurta',topCol:'#3a4a5a',bottom:'pants',botCol:'#2a2a30',crown:turban('#c84a2a'),mous:'#1a1410',shoe:'#2a2020',shawl:'#d8c8a0'});
const PIL=person({skin:'#b07a50',top:'kurta',topCol:'#8a2a2a',bottom:'pants',botCol:'#3a3a48',crown:railCap('#3a5a3a'),shoe:'#2a2020',shawl:'#e8d8b8'});
const LV={};const NAM={lsh:.3,lel:-2.75,rsh:.3,rel:-2.75};POSE.namaste=NAM;
function setup(){LV.sb=LIVE(SHIVA,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,1,.4));LV.sa=LIVE(SHIVA,(lt,t)=>idle(smoothPose({},{lsh:.55,lel:.55,rsh:.55,rel:.55,head:.04},ss((lt-.2)/.6)),t,2,.4));
  LV.sx=LIVE(SHIVA,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.15,lel:.1,head:-.1},t,3,.4));
  LV.bh=LIVE(BHIMA,(lt,t)=>idle(POSE.holdGada,t,4,.5));LV.bp=LIVE(BHIMA,(lt,t)=>idle(smoothPose(POSE.holdGada,{rsh:.28,rel:-2.15,lsh:.7,lel:.9,head:-.08,gadaA:.42},ss((lt-.2)/.4)),t,5,.5));LV.bn=LIVE(BHIMA,(lt,t)=>idle(smoothPose({},{rsh:.28,rel:-2.15,lsh:.3,lel:-1.6,gadaA:.42},ss((lt-.3)/.6)),t,6,.5));
  LV.y=LIVE(YUDH,(lt,t)=>idle({head:.12},t,7,.5));LV.a=LIVE(ARJ,(lt,t)=>idle({lsh:.3,lel:.2,head:-.1},t,8,.5));LV.n=LIVE(NAK,(lt,t)=>idle({rsh:.9,rel:-1.9,head:.15},t,9,.5));LV.s=LIVE(SAH,(lt,t)=>idle({head:-.14},t,10,.5));
  LV.yn=LIVE(YUDH,(lt,t)=>idle(smoothPose({},NAM,ss((lt-.4)/.6)),t,11,.5));LV.an=LIVE(ARJ,(lt,t)=>idle(smoothPose({},NAM,ss((lt-.5)/.6)),t,12,.5));
  LV.b1=LIVE(BEAR1,(lt,t)=>idle({rsh:.12,rel:.1,lsh:.12,lel:.1,head:.06},t,13,.5));LV.b2=LIVE(BEAR2,(lt,t)=>idle({rsh:.12,rel:.1,lsh:.12,lel:.1,head:-.06},t,14,.5));
  LV.p=LIVE(PIL,(lt,t)=>idle({lsh:.3,lel:-1.6,rsh:.9,rel:-1.9,head:.15},t,15,.6));LV.pn=LIVE(PIL,(lt,t)=>idle(smoothPose({},NAM,ss((lt-.4)/.6)),t,16,.6))}
// ---- world ----
function hSky(t,k=0){skyV(k==1?['#141a3a','#3a3a6a','#a0607a','#f0a890']:(k==2?['#050a1a','#0e1a34','#1a2a4a','#2a3a5a']:['#3a78c0','#7ab0e0','#cfe4f4','#eef4fa']));
  if(k==2){for(let i=0;i<70;i++){x.fillStyle='rgba(255,255,245,'+(.35+.5*hash(i+2)*(.6+.4*Math.sin(t*2+i)))+')';x.beginPath();x.arc(hash(i)*W,hash(i+5)*900,1.2+hash(i+1)*2.2,0,6.28);x.fill()}}
  else glowAt(k?540:820,k?1000:300,420,k?'rgba(255,170,120,.45)':'rgba(255,255,230,.5)')}
function himBack(t,k=0){hSky(t,k);snowPeaks(980,k==2?'#2a3450':(k==1?'#6a6a8a':'#8a9ab4'),k==2?'#aab4c8':'#f6f8fc',3);if(k!=2)mist(t,900,.18);snowPeaks(1160,k==2?'#1a2238':(k==1?'#4a4a68':'#5a6a84'),k==2?'#8a94a8':'#eef2f8',7)}
function snowGround(top,k=0){const g=x.createLinearGradient(0,top,0,H);g.addColorStop(0,k==2?'#8a94a8':'#f4f8fc');g.addColorStop(1,k==2?'#5a6478':'#c8d4e4');x.fillStyle=g;x.beginPath();x.moveTo(-300,H+50);x.lineTo(-300,top+30);x.quadraticCurveTo(540,top-40,W+300,top+20);x.lineTo(W+300,H+50);x.closePath();x.fill()}
function stoneTemple(cx,by,s,snow=1,k=0){x.save();x.translate(cx,by);x.scale(s,s);const st=k==2?'#5a5e6a':'#8a8a8e',dk=k==2?'#3a3e48':'#5a5a60';
  x.fillStyle=dk;x.fillRect(-170,-40,340,40);x.fillStyle=st;x.fillRect(-140,-200,280,160);x.fillStyle='#2a2018';x.beginPath();x.moveTo(-40,-40);x.lineTo(-40,-140);x.quadraticCurveTo(0,-180,40,-140);x.lineTo(40,-40);x.closePath();x.fill();
  if(k==2){glowAt(0,-90,120,'rgba(255,190,100,.5)')}
  const g=x.createLinearGradient(-110,0,110,0);g.addColorStop(0,shd(st,.18));g.addColorStop(.5,st);g.addColorStop(1,shd(st,-.3));x.fillStyle=g;x.beginPath();x.moveTo(-110,-200);x.bezierCurveTo(-110,-380,-50,-500,0,-540);x.bezierCurveTo(50,-500,110,-380,110,-200);x.closePath();x.fill();
  x.strokeStyle='rgba(30,30,36,.35)';x.lineWidth=3;for(let i=1;i<9;i++){const y=-200-i*36,w=110*Math.sqrt(1-Math.pow(i/9.6,2));x.beginPath();x.moveTo(-w,y);x.lineTo(w,y);x.stroke()}
  x.fillStyle='#6a4a2a';x.beginPath();x.moveTo(-90,-520);x.lineTo(0,-600);x.lineTo(90,-520);x.closePath();x.fill();x.fillStyle='#c9a227';x.fillRect(-4,-660,8,60);x.beginPath();x.arc(0,-664,9,0,6.28);x.fill();
  if(snow){x.fillStyle='#f6f8fc';x.beginPath();x.moveTo(-100,-520);x.quadraticCurveTo(0,-620,100,-520);x.quadraticCurveTo(0,-560,-100,-520);x.fill();x.fillRect(-150,-206,300,12)}
  x.restore()}
function doli(cx,cy,s,t){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#7a4a24';x.fillRect(-330,-10,660,18);
  x.fillStyle='#a01a2a';x.beginPath();x.moveTo(-110,10);x.lineTo(110,10);x.lineTo(95,200);x.lineTo(-95,200);x.closePath();x.fill();x.fillStyle='#e0b020';x.fillRect(-110,8,220,12);x.fillRect(-98,188,196,12);
  x.fillStyle='#d8dce4';x.beginPath();x.ellipse(0,90,42,52,0,0,6.28);x.fill();x.fillStyle='#2a2a30';[-1,1].forEach(d=>{x.beginPath();x.ellipse(d*15,82,7,4,0,0,6.28);x.fill()});x.fillStyle='#c0181a';x.fillRect(-2,60,4,14);
  x.fillStyle='#e0b020';x.beginPath();x.moveTo(-130,-10);x.quadraticCurveTo(0,-120,130,-10);x.closePath();x.fill();x.fillStyle='#c8302a';for(let i=0;i<7;i++){x.beginPath();x.moveTo(-120+i*40,-10);x.lineTo(-100+i*40,30+Math.sin(t*4+i)*4);x.lineTo(-80+i*40,-10);x.fill()}
  x.fillStyle='#e0b020';x.fillRect(-3,-150,6,50);x.beginPath();x.arc(0,-154,9,0,6.28);x.fill();x.restore()}
function heightBars(cx,by,p,t){if(p<=0)return;const n=['केदारनाथ','मध्यमहेश्वर','तुंगनाथ','रुद्रनाथ','कल्पेश्वर'],h=[.97,.94,1,.96,.6];
  n.forEach((w,i)=>{const q=ss((p-i*.1)/.4);if(q<=0)return;const bx=cx-400+i*200,hh=520*h[i]*q,hi=i==2;x.save();x.fillStyle=hi?CAPC[0]:'rgba(220,230,245,.85)';x.fillRect(bx-55,by-hh,110,hh);
    x.fillStyle=hi?'#7a4a10':'rgba(40,50,70,.8)';x.font=F(800,40);x.textAlign='center';x.fillText(i+1,bx,by-hh+48);x.font=F(800,28);x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=10;x.fillText(w,bx,by+40);x.restore()});
  if(p>.8){x.save();x.globalAlpha=ss((p-.8)/.2);x.fillStyle='#fff';x.font=F(800,46);x.textAlign='center';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=14;x.fillText('▲ सबसे ऊँचा',cx,by-560);x.restore()}}
const KP=[['केदारनाथ','कूबड़',300,720],['मध्यमहेश्वर','नाभि',560,640],['तुंगनाथ','भुजाएँ',520,930],['रुद्रनाथ','मुख',740,1060],['कल्पेश्वर','जटा',820,800]];
function kedarMap(t,lit,tem){x.fillStyle='#14203a';x.fillRect(-300,-300,W+600,H+600);x.save();x.globalAlpha=.9;
  for(let i=0;i<26;i++){const px=120+hash(i)*840,py=560+hash(i+5)*620,s=40+hash(i+3)*50;x.fillStyle='#3a4a6a';x.beginPath();x.moveTo(px-s,py+s*.6);x.lineTo(px,py-s);x.lineTo(px+s,py+s*.6);x.closePath();x.fill();x.fillStyle='#dfe6f2';x.beginPath();x.moveTo(px-s*.32,py-s*.36);x.lineTo(px,py-s);x.lineTo(px+s*.32,py-s*.36);x.closePath();x.fill()}x.restore();
  x.strokeStyle='rgba(120,190,230,.5)';x.lineWidth=6;x.beginPath();x.moveTo(200,1250);x.bezierCurveTo(400,1150,600,1200,900,1180);x.stroke();
  KP.forEach(([n,part,px,py],i)=>{const L=lit[i]||0,T=tem?tem[i]||0:0;if(L<=0)return;x.save();x.globalAlpha=ss(L);glowAt(px,py,110,'rgba(255,190,90,.6)');
    if(T>0){x.save();x.translate(px,py);x.scale(.22*T,.22*T);x.restore();stoneTemple(px,py+10,.16*ss(T),0)}else{x.fillStyle=i==2?CAPC[0]:'#ffd890';x.beginPath();x.arc(px,py,18,0,6.28);x.fill()}
    x.font=F(800,42);x.textAlign='center';x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.9)';x.shadowBlur=10;x.fillText(n,px,py+60);x.font=F(800,36);x.fillStyle=i==2?CAPC[0]:'#9FD8FF';x.fillText(part,px,py+100);x.restore()})}
function bull(cx,by,s,t,o={}){const c=bull._c||(bull._c=cowArt('#f2eee6',520));const fl=o.flip?-1:1;x.save();x.translate(cx,by);x.scale(s*fl,s);if(o.glow){glowAt(0,-200,300,'rgba(255,220,140,'+(.5*o.glow)+')')}x.drawImage(c,-260,-374+(o.sink||0));x.restore()}
function cattle(cx,by,s,t,col){const k='_c'+col;const c=cattle[k]||(cattle[k]=cowArt(col,520));x.save();x.translate(cx,by);x.scale(s,s);x.drawImage(c,-260,-374);x.restore()}
function qMark(cx,cy,lt,size=150){x.save();x.font=F(900,size);x.textAlign='center';x.fillStyle=CAPC[0];x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=18;x.globalAlpha=ss((lt-.3)/.4);x.fillText('?',cx+Math.sin(lt*3)*8,cy);x.restore()}
function armGlow(L,cx,feet,h,a,t){if(a<=0)return;x.save();x.globalCompositeOperation='screen';[0,1].forEach(i=>{const [hx,hy]=handPos(L,cx,feet,h,i),[ex,ey]=elbowPos(L,cx,feet,h,i);glowAt((hx+ex)/2,(hy+ey)/2,170,'rgba(255,200,110,'+(.55*a*(.8+.2*Math.sin(t*5)))+')')});x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(2),u=ss(lt/(R(1)+.3));kb(lt,T,1.12,1.0,540,1000,540,960,()=>{hSky(t,0);snowPeaks(1100,'#8a9ab4','#f6f8fc',3);mist(t,1000,.2);
    x.fillStyle='#eef3f9';x.beginPath();x.moveTo(-300,H+40);x.lineTo(-300,1500);x.quadraticCurveTo(300,1350,540,1000);x.quadraticCurveTo(780,1350,W+300,1450);x.lineTo(W+300,H+40);x.closePath();x.fill();
    x.strokeStyle='rgba(120,140,170,.4)';x.lineWidth=5;x.setLineDash([16,14]);x.beginPath();x.moveTo(380,1900);x.quadraticCurveTo(300,1500,470,1250);x.quadraticCurveTo(600,1150,540,1010);x.stroke();x.setLineDash([]);
    stoneTemple(540,1010,.55,1);snowFall(t,70,.7)});
  countTo(12000,' फ़ुट',540,470,120,u);tape(lt<R(1)?'12,000 फ़ुट ऊपर…':'सबसे ऊँचा शिव मंदिर!',540,250,70,cl(.4+lt/.25))}
function S2(lt,t){const T=R(5)-R(2),d=R(3)-R(2);
  if(lt<d){kb(lt,d+.4,1.0,1.08,540,900,540,860,()=>{himBack(t,0);snowGround(1250);stoneTemple(540,1300,.95,1);const sn=ss(lt/1.6);x.fillStyle='#f8fbff';x.fillRect(-300,1300-120*sn,W+600,200);snowFall(t,160,.9)});
    countTo(6,' महीने',540,520,130,lt/1.2);lab('बर्फ़ में ढका',540,660,52,(lt-.8)/.3,'#E8F2FF');tape('छह महीने बर्फ़!',540,250,74,cl(lt/.25));return}
  const l=lt-d,dx=-20*l;kb(l,T-d,1.06,1.0,540,960,540,1000,()=>{himBack(t,1);snowGround(1300,1);hut(160,1330,.8,'#a08060','#4a4a52');hut(940,1310,.7,'#a08060','#4a4a52');
    const bob=Math.sin(t*5)*4;doli(550+dx,866+bob*.3,1.15,t);putLive(LV.b1,l,t,250+dx,1500,560,1);putLive(LV.b2,l,t,830+dx,1500,560,1);snowFall(t,60,.6)});
  lab('भगवान की डोली',540,500,56,(l-.2)/.3,CAPC[0]);tape(lt<R(4)-R(2)?'और भगवान की डोली…':'नीचे गाँव उतर आती है!',540,250,68,cl(l/.25))}
function S3(lt,t){const T=R(8)-R(5),b=R(7)-R(5);kb(lt,T,1.1,1.0,540,860,540,900,()=>{himBack(t,1);snowGround(1360,1);const a=ss((lt-b+.2)/.6);putLive(LV.sa,lt,t,540,1500,660,1);armGlow(LV.sa,540,1500,660,a,t)});
  if(lt>b)lab('भुजाएँ!',540,470,64,(lt-b)/.3,CAPC[0]);tape(lt<R(6)-R(5)?'और कहते हैं…':(lt<b?'यहाँ शिव की…':'भुजाएँ पूजी जाती हैं!'),540,250,70,cl(lt/.25))}
function S4(lt,t){const T=R(11)-R(8),m=R(9)-R(8)+.2;
  if(lt<m){hSky(t,0);x.fillStyle='rgba(10,20,40,.55)';x.fillRect(0,0,W,H);indiaMap(540,860,640,lt/.9,[.40,.17],'रुद्रप्रयाग • उत्तराखंड');tape('उत्तराखंड',540,250,78,cl(lt/.25));return}
  const l=lt-m,c=R(10)-R(8)-m;kb(l,T-m,1.14,1.0,540,900,540,960,()=>{himBack(t,0);snowGround(1250);stoneTemple(540,1290,1.05,1);putLive(LV.pn,l,t,880,1500,460,1)});
  countTo(3680,' मीटर',540,470,110,(l-c+.1)/(R(11)-R(10)-.3));tape('तुंगनाथ मंदिर',540,250,78,cl(l/.25))}
function S5(lt,t){const T=R(14)-R(11);kb(lt,T,1.0,1.06,540,900,540,880,()=>{himBack(t,0);x.fillStyle='rgba(10,20,40,.5)';x.fillRect(0,0,W,H)});heightBars(540,1180,(lt-.1)/1.4,t);
  factCard('3','तीसरा केदार',540,420,(lt-(R(12)-R(11)))/.4,48);tape(lt<R(13)-R(11)?'पंच केदार':'पाँचों में सबसे ऊँचा',540,250,72,cl(lt/.25))}
function S6(lt,t){const T=R(16)-R(14);kb(lt,T,1.0,1.1,540,820,540,760,()=>{himBack(t,0);snowGround(1250);stoneTemple(780,1220,.6,1);putLive(LV.p,lt,t,370,1500,700,1)});
  qMark(860,520,lt);tape(lt<R(15)-R(14)?'शिव की भुजाएँ…':'यहाँ क्यों पूजी जाती हैं?',540,250,66,cl(lt/.25))}
function S7(lt,t){const T=R(22)-R(16),m=R(17)-R(16),c=R(19)-R(16);const walk=lt*40;kb(lt,T,1.06,1.0,540,900,540,940,()=>{himBack(t,1);snowGround(1320,1);
    if(lt>R(18)-R(16))bull(860+Math.sin(lt*.7)*30,1330,.55,t,{glow:.5});
    [[LV.y,150],[LV.bh,300],[LV.a,450],[LV.n,600],[LV.s,750]].forEach(([L,px],i)=>putLive(L,lt,t,px-60+walk*.0+Math.min(walk,60)*0,1360,430,ss((lt-m+.3-i*.08)/.4)))});
  lab('महाभारत के बाद',540,470,52,(lt-m)/.3,CAPC[0]);tape(lt<m?'क्योंकि जवाब…':(lt<c?'एक पीछा करने वाली कहानी':(lt<R(20)-R(16)?'जवाब? कमेंट करें':'हिमालय के शिव किस्से')),540,250,64,cl(lt/.25))}
function S8(lt,t){const T=R(26)-R(22),p=R(23)-R(22),k=R(24)-R(22),s=R(25)-R(22);kb(lt,T,1.1,1.0,540,940,540,980,()=>{himBack(t,1);snowGround(1300,1);
    [[LV.y,140],[LV.bh,330],[LV.a,540],[LV.n,750],[LV.s,940]].forEach(([L,px],i)=>putLive(L,lt,t,px,1370,i==1?560:500,ss((lt-.1-i*.12)/.4)));
    if(lt>s){x.save();x.globalAlpha=ss((lt-s)/.5);glowAt(540,600,300,'rgba(255,220,150,.35)');x.restore()}});
  lab('पांच पांडव',540,470,56,(lt-p)/.3,CAPC[0]);if(lt>k)factCard('1','प्रायश्चित — शिव की खोज',540,600,(lt-k)/.4,42);tape(lt<p?'कहते हैं…':(lt<s?'युद्ध के बाद पांडव':'शिव को ढूँढने निकले'),540,250,66,cl(lt/.25))}
function S9(lt,t){const T=R(29)-R(26),b=R(27)-R(26),h=R(28)-R(26);
  if(lt<b){kb(lt,b+.4,1.12,1.0,540,800,540,840,()=>{himBack(t,1);snowGround(1360,1);putLive(LV.sx,lt,t,540,1500,680,1)});lab('नाराज़ शिव',540,470,58,(lt-.2)/.3,'#FF8A6A');tape('नाराज़ शिव…',540,250,72,cl(lt/.25));return}
  const l=lt-b;kb(l,T-b,1.0,1.06,540,960,540,940,()=>{himBack(t,0);snowGround(1250);cattle(200,1330,.6,t,'#5a4030');cattle(880,1320,.55,t,'#3a3030');bull(560,1360,.75,t,{glow:lt>h?ss((lt-h)/.5):0});cattle(380,1420,.6,t,'#8a6a4a');
    if(lt>h)putLive(LV.bp,lt-h,t,860,1500,620,1)});
  if(lt>h)lab('भीम ने पहचाना!',540,470,58,(lt-h)/.3,CAPC[0]);else lab('बैल बनकर छिपे',540,470,56,(l-.1)/.3,'#F7EBD3');tape(lt<h?'बैल बनकर हिमालय में':'पर भीम ने पहचान लिया!',540,250,66,cl(l/.25))}
function S10(lt,t){const T=R(33)-R(29),k=R(30)-R(29),a=R(31)-R(29);
  if(lt<k){const sk=ss((lt-.2)/(k-.3));kb(lt,k+.4,1.0,1.1,540,1000,540,1100,()=>{himBack(t,0);snowGround(1250);x.save();x.beginPath();x.rect(-300,-300,W+600,1300+300);x.clip();bull(540,1300,.85,t,{sink:sk*360,glow:.4});x.restore();
      if(sk>.05){x.fillStyle='rgba(230,236,245,'+(.8*(1-sk*.5))+')';for(let i=0;i<22;i++){const u=(lt*1.3+hash(i))%1;x.beginPath();x.arc(540+(hash(i+2)-.5)*500*u,1300-u*160*hash(i+4),20+30*u,0,6.28);x.fill()}}});
    lab('धरती में समा गया',540,520,58,(lt-.3)/.3,'#FF9A6A');tape('बैल धरती में समा गया',540,250,70,cl(lt/.25));return}
  const l=lt-k;kedarMap(t,[ss(l/.4),0,lt>a?ss((lt-a)/.4):0,0,0]);tape(lt<a?'कूबड़ — केदारनाथ':'भुजाएँ — तुंगनाथ!',540,250,72,cl(l/.25))}
function S11(lt,t){const T=R(38)-R(33),r=R(34)-R(33),m=R(35)-R(33),b=R(36)-R(33);const L=[1,lt>m?ss((lt-m)/.4):0,1,lt>r?ss((lt-r)/.4):0,lt>m+1?ss((lt-m-1)/.4):0];
  const tm=[0,1,2,3,4].map(i=>lt>b?ss((lt-b-i*.25)/.4):0);kedarMap(t,L,tm);factCard(lt<b?'4':'5',lt<b?'बाकी अंग':'पांडवों ने बनाए 5 मंदिर',540,420,(lt-.2)/.4,44);tape(lt<b?'बाकी अंग…':'पंच केदार',540,250,72,cl(lt/.25))}
function S12(lt,t){const T=R(40)-R(38);kb(lt,T,1.0,1.08,540,860,540,800,()=>{himBack(t,1);snowGround(1300,1);stoneTemple(540,1240,.55,1,0);putLive(LV.sb,lt,t,270,1500,600,1);putLive(LV.bn,lt,t,820,1500,600,1)});
  qMark(540,520,lt,120);tape(lt<R(39)-R(38)?'शिव के पाँच केदार…':'ये बात पता थी?',540,250,72,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{himBack(t,2);snowGround(1300,2);stoneTemple(540,1330,.62,1,2);snowFall(t,50,.5);putLive(LV.sb,9,t,270,1500,600,1);putLive(LV.bn,9,t,820,1500,600,1)},{cmt:'जय तुंगनाथ',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(40)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'push',d:.5},{at:R(5),f:S3,tr:'leak',d:.5},{at:R(8),f:S4,tr:'iris2',d:.6},{at:R(11),f:S5,tr:'whip',d:.4},{at:R(14),f:S6,tr:'match',d:.5},{at:R(16),f:S7,tr:'dip',d:.5},
  {at:R(22),f:S8,tr:'fade',d:.6},{at:R(26),f:S9,tr:'whip',d:.4},{at:R(29),f:S10,tr:'push',d:.5},{at:R(33),f:S11,tr:'leak',d:.5},{at:R(38),f:S12,tr:'iris2',d:.6},{at:R(40),f:OUT,tr:'match',d:.5}];
function events(){ev(0,'wind',.45);ev(.1,'riser',.45);ev(R(1),'boom',.6);ev(R(2)-.3,'whoosh',.4);ev(R(2)+.3,'wind',.4);ev(R(2)+1.0,'hit',.5);ev(R(3)-.2,'whoosh',.35);ev(R(3)+.2,'bell',.45);ev(R(4),'shankh',.4);
  ev(R(5)-.2,'whoosh',.35);ev(R(6),'drone',.45);ev(R(7),'boom',.6);ev(R(7)+.05,'sparkle',.45);ev(R(8)-.3,'whoosh',.4);ev(R(8)+.5,'tick',.4);ev(R(9),'bell',.5);ev(R(10),'riser',.4);ev(R(11)-.3,'hit',.55);
  ev(R(11)-.2,'whoosh',.35);ev(R(11)+.3,'pop',.4);ev(R(12),'stamp',.45);ev(R(13),'hit',.5);ev(R(14)-.3,'whoosh',.35);ev(R(15),'hit',.55);ev(R(16),'drone',.45);ev(R(17),'swell',.4);ev(R(18),'rumble',.45);ev(R(19),'tick',.4);
  ev(R(22)-.3,'whoosh',.35);ev(R(23),'hit',.5);ev(R(24),'stamp',.4);ev(R(26)-.2,'whoosh',.35);ev(R(26),'thunder',.5);ev(R(27)-.2,'whoosh',.35);ev(R(27),'wind',.4);ev(R(28),'hit',.6);ev(R(28)+.1,'sparkle',.4);
  ev(R(29)-.3,'whoosh',.35);ev(R(29)+.2,'rumble',.6);ev(R(29)+.3,'boom',.6);ev(R(30),'pop',.45);ev(R(31),'hit',.6);ev(R(32),'sparkle',.45);ev(R(33)-.3,'whoosh',.35);ev(R(34),'pop',.4);ev(R(35),'pop',.4);ev(R(35)+1,'pop',.4);
  ev(R(36),'stone',.45);ev(R(37),'shankh',.45);ev(R(38)-.3,'whoosh',.35);ev(R(39),'tick',.4);outroHumanEv(R(40),{c:.5})}
