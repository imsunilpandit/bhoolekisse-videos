var BIGF=1,CAPY=1420;
// 03 Puri Jagannath Rasoi (Rosaghara) — seven stacked clay pots, the TOP one cooks first; faith + steam — trend26.
// PALETTE: terracotta red + wood-fire orange + rice white + kitchen smoke grey-blue. Signature: the 7-pot tower whose top pot glows first while the fire burns below.
TONE={warm:'rgba(255,150,70,.13)',shadow:'rgba(40,24,20,.24)',k:1};CAPC=['#FFB04A','#FFF0C8'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[42];
KEYW=['सात','बर्तन,','ऊपर','पहले','आग','नीचे','तैयार!','प्रसाद','हज़ारों','ओडिशा','पुरी','जगन्नाथ','रसोई,','रोषघर।','लक्ष्मी','दूर','आस्था','भाप','सैकड़ों','लकड़ी','मिट्टी','महाप्रसाद','कृपा','विज्ञान','गर्म','हवा','जमा','हुनर','आशीर्वाद।','उल्टा'];
const SUA=person({skin:'#8a5a38',top:'bare',bottom:'dhoti',botCol:'#f4eedc',border:'#e8e0c8',hair:RH.short('#120e0c'),mous:'#120e0c',tilak:'#f4f0e0',janeu:1,waist:'#e8e0c8'});
const SUA2=person({skin:'#7a4e30',top:'bare',bottom:'dhoti',botCol:'#f4eedc',border:'#d8401a',hair:RH.bald('#1a1410'),tilak:'#f4f0e0',janeu:1,shawl:'#f4eedc',build:1.1});
const LAK=person({female:1,skin:'#efbe8c',top:'blouse',topCol:'#c8182a',bottom:'saree',botCol:'#e0305a',border:'#f0c020',pallu:'#f0c020',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',crown:mukut('#e0b020','#2a8a4a'),kundal:1,garland:1,bangle:'#d4a017',armband:'#d4a017'});
const BHK=person({female:1,skin:'#a06e48',top:'blouse',topCol:'#d8a020',bottom:'saree',botCol:'#2a6a9a',border:'#f0d040',pallu:'#c8302a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',bangle:'#c8302a'});
const BHM=person({skin:'#9a6a46',top:'kurta',topCol:'#f0e8d4',bottom:'dhoti',botCol:'#f0e8d4',shawl:'#d8401e',hair:RH.short('#14100c'),mous:'#14100c',tilak:'#e84a1a'});
const LV={};
function setup(){LV.c=LIVE(SUA,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,1,.5));LV.cn=LIVE(SUA,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,2,.5));LV.cq=LIVE(SUA,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,3,.5));
  LV.cw=LIVE(SUA2,(lt,t)=>idle(POSE.offer,t,4,.5));LV.c2=LIVE(SUA2,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,5,.5));
  LV.l=LIVE(LAK,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.7)),t,6,.4));
  LV.b=LIVE(BHK,(lt,t)=>idle(POSE.thali,t,7,.6));LV.bn=LIVE(BHK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,8,.6));LV.bq=LIVE(BHK,(lt,t)=>idle({rsh:.9,rel:-1.9,head:.18},t,9,.6));
  LV.m=LIVE(BHM,(lt,t)=>idle(POSE.thali,t,10,.6));LV.mn=LIVE(BHM,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,11,.6))}
function wbw(y){return 230*(1-.55*Math.pow(y,2.2))}// tower half-width at height fraction y
function pflag(px,py,t,s=1,col='#d8201e',col2='#f0c020',sw=1){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle=col;x.beginPath();x.moveTo(0,0);
  for(let i=0;i<=10;i++)x.lineTo(i*16*sw,i*2.5+Math.sin(t*6+i*.7)*7*(i/10));x.lineTo(160*sw,40+Math.sin(t*6+7)*7);for(let i=10;i>=0;i--)x.lineTo(i*16*sw,70-i*3+Math.sin(t*6+i*.7)*7*(i/10));x.closePath();x.fill();
  x.fillStyle=col2;x.fillRect(0,30,150*sw,8);x.beginPath();x.arc(60*sw,20,9,0,6.28);x.fill();x.beginPath();x.arc(60*sw,52,9,Math.PI*.2,Math.PI*1.4);x.fill();x.restore()}
function nilaChakra(cx,cy,r,t){x.save();x.translate(cx,cy);x.strokeStyle='#7a8a9a';x.lineWidth=r*.12;x.beginPath();x.arc(0,0,r,0,6.28);x.stroke();x.strokeStyle='#9aaaba';x.lineWidth=r*.06;for(let i=0;i<8;i++){const a=i/8*6.28;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*r,Math.sin(a)*r);x.stroke()}
  x.fillStyle='#5a6a7a';x.beginPath();x.arc(0,0,r*.18,0,6.28);x.fill();x.restore()}
function deula(cx,by,s,t,o={}){x.save();x.translate(cx,by);x.scale(s,s);const Ht=1000;
  // jagamohana (porch)
  x.fillStyle='#b08a5a';x.beginPath();x.moveTo(-430,0);x.lineTo(-430,-180);for(let i=0;i<5;i++){x.lineTo(-420+i*25,-200-i*55);x.lineTo(-180-i*20,-200-i*55)}x.lineTo(-180,0);x.closePath();x.fill();
  // main tower
  const g=x.createLinearGradient(-240,0,240,0);g.addColorStop(0,'#d8b47a');g.addColorStop(.5,'#c49a62');g.addColorStop(1,'#8a6a42');x.fillStyle=g;x.beginPath();x.moveTo(-240,0);
  for(let i=0;i<=20;i++){const y=i/20;x.lineTo(-wbw(y),-y*Ht)}for(let i=20;i>=0;i--){const y=i/20;x.lineTo(wbw(y),-y*Ht)}x.closePath();x.fill();
  x.strokeStyle='rgba(90,60,30,.45)';x.lineWidth=4;for(const f of[-.66,-.33,0,.33,.66]){x.beginPath();for(let i=0;i<=20;i++){const y=i/20;i?x.lineTo(f*wbw(y),-y*Ht):x.moveTo(f*wbw(y),0)}x.stroke()}
  x.strokeStyle='rgba(70,45,20,.35)';x.lineWidth=3;for(let i=1;i<24;i++){const y=i/24;x.beginPath();x.moveTo(-wbw(y),-y*Ht);x.lineTo(wbw(y),-y*Ht);x.stroke()}
  x.fillStyle='#3a2010';x.fillRect(-60,-150,120,150);x.fillStyle='rgba(255,190,90,.5)';x.fillRect(-48,-138,96,138);
  // amalaka, kalasha, chakra, flags
  x.fillStyle='#b8925a';x.beginPath();x.ellipse(0,-Ht-20,140,34,0,0,6.28);x.fill();x.fillStyle='#d8b47a';x.beginPath();x.ellipse(0,-Ht-40,70,26,0,0,6.28);x.fill();x.fillStyle='#d4a017';x.beginPath();x.ellipse(0,-Ht-72,26,30,0,0,6.28);x.fill();
  nilaChakra(0,-Ht-160,72,t);x.strokeStyle='#5a3a22';x.lineWidth=8;x.beginPath();x.moveTo(0,-Ht-90);x.lineTo(0,-Ht-380);x.stroke();
  if(o.flag!==false){pflag(4,-Ht-380,t,1.1);pflag(4,-Ht-300,t+.5,.8,'#f0c020','#d8201e')}x.restore()}
function jagannath(cx,cy,s,t,kind=0){x.save();x.translate(cx,cy);x.scale(s,s);const face=['#141414','#f4f0e6','#f0c020'][kind];
  glowAt(0,-20,260,'rgba(255,200,110,.35)');
  // garment body
  x.fillStyle='#c8201e';x.beginPath();x.moveTo(-120,60);x.lineTo(-100,240);x.lineTo(100,240);x.lineTo(120,60);x.closePath();x.fill();x.fillStyle='#f0c020';x.fillRect(-104,120,208,18);x.fillStyle='#2a7a3a';x.fillRect(-102,170,204,14);
  // stub arms
  if(kind<2){x.fillStyle=face;x.beginPath();x.ellipse(-150,40,50,22,-.1,0,6.28);x.fill();x.beginPath();x.ellipse(150,40,50,22,.1,0,6.28);x.fill()}
  // head
  x.fillStyle=face;x.beginPath();x.moveTo(-120,-150);x.quadraticCurveTo(0,-175,120,-150);x.quadraticCurveTo(140,-20,110,70);x.quadraticCurveTo(0,95,-110,70);x.quadraticCurveTo(-140,-20,-120,-150);x.fill();
  // crown
  x.fillStyle='#e0b020';x.beginPath();x.moveTo(-125,-150);x.lineTo(-100,-230);x.lineTo(-50,-190);x.lineTo(0,-260);x.lineTo(50,-190);x.lineTo(100,-230);x.lineTo(125,-150);x.quadraticCurveTo(0,-175,-125,-150);x.fill();x.fillStyle='#c0181a';x.beginPath();x.arc(0,-195,12,0,6.28);x.fill();
  // eyes
  const ey=-60,blink=((t*.3+kind*.2)%1)>.97?.15:1;[-55,55].forEach(ex=>{x.fillStyle='#c81e1e';x.beginPath();x.ellipse(ex,ey,46,46*blink,0,0,6.28);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(ex,ey,38,38*blink,0,0,6.28);x.fill();x.fillStyle='#111';x.beginPath();x.ellipse(ex,ey,17,17*blink,0,0,6.28);x.fill()});
  // tilak + smile
  x.fillStyle=kind==1?'#c8201e':'#f4f0e6';x.beginPath();x.moveTo(-14,-150);x.lineTo(14,-150);x.lineTo(8,-100);x.lineTo(-8,-100);x.closePath();x.fill();x.fillStyle='#c81e1e';x.beginPath();x.arc(0,-118,6,0,6.28);x.fill();
  x.strokeStyle='#d0201e';x.lineWidth=16;x.lineCap='round';x.beginPath();x.arc(0,-10,62,.25*Math.PI,.75*Math.PI);x.stroke();
  // garland
  for(let i=0;i<14;i++){const a=.15*Math.PI+i/13*.7*Math.PI;x.fillStyle=i%2?'#f0a020':'#fff6e0';x.beginPath();x.arc(Math.cos(a)*120,70+Math.sin(a)*90,10,0,6.28);x.fill()}x.restore()}
// ---- world ----
function kitchen(t,o={}){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2a1a14');g.addColorStop(.6,'#4a2a1a');g.addColorStop(1,'#1a0e0a');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);
  x.fillStyle='rgba(255,200,140,.05)';for(let i=0;i<9;i++)x.fillRect(i*130-20,0,8,1340);glowAt(540,1000,700,'rgba(255,140,60,.25)');
  if(o.rows){for(let r=0;r<3;r++){const y=820+r*150,s=.35+r*.12;for(let i=0;i<6;i++){const cx=90+i*180+(r%2)*90;potStack(cx,y,s,t,{n:4,fire:1,steam:.5})}}}
  x.fillStyle='#3a2216';x.fillRect(-300,1340,W+600,800);x.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<6;i++)x.fillRect(-300,1360+i*80,W+600,5);
  for(let i=0;i<6;i++){const u=((t*.06+hash(i))%1);x.fillStyle='rgba(200,190,180,'+(.12*(1-u))+')';x.beginPath();x.ellipse(hash(i+3)*W,1200-u*1100,200,80,0,0,6.28);x.fill()}}
function pot(cx,cy,w,col='#b0502a',glow=0){x.save();if(glow>0)glowAt(cx,cy,w*1.6,'rgba(255,230,150,'+(.7*glow)+')');const g=x.createRadialGradient(cx-w*.3,cy-w*.25,w*.1,cx,cy,w);g.addColorStop(0,shd(col,.2));g.addColorStop(1,shd(col,-.35));x.fillStyle=g;
  x.beginPath();x.ellipse(cx,cy,w,w*.62,0,0,6.28);x.fill();x.fillStyle=shd(col,-.15);x.fillRect(cx-w*.42,cy-w*.78,w*.84,w*.22);x.fillStyle=shd(col,.1);x.beginPath();x.ellipse(cx,cy-w*.78,w*.48,w*.1,0,0,6.28);x.fill();
  x.strokeStyle='rgba(60,20,10,.4)';x.lineWidth=3;x.beginPath();x.ellipse(cx,cy-w*.15,w*.9,w*.2,0,.1,Math.PI-.1);x.stroke();x.restore()}
function fire(cx,cy,s,t){for(const [c,k] of[['#ff4a1a',1],['#ff9a2a',.7],['#ffe06a',.4]]){for(let i=-1;i<=1;i++){x.fillStyle=c;x.beginPath();const fx=cx+i*40*s;x.moveTo(fx-30*k*s,cy);x.quadraticCurveTo(fx-36*k*s,cy-60*k*s,fx+Math.sin(t*8+i*2)*10*s,cy-(110+20*Math.sin(t*9+i))*k*s);x.quadraticCurveTo(fx+36*k*s,cy-60*k*s,fx+30*k*s,cy);x.fill()}}glowAt(cx,cy-40*s,200*s,'rgba(255,140,50,.45)')}
// tower of n clay pots on a mud hearth; o.done=k glow on top pot (0..1), o.order show numbers, o.steam amount
function potStack(cx,by,s,t,o={}){const n=o.n||7;x.save();x.translate(cx,by);x.scale(s,s);
  x.fillStyle='#7a4a2a';x.beginPath();x.moveTo(-190,0);x.lineTo(-170,-200);x.lineTo(170,-200);x.lineTo(190,0);x.fill();x.fillStyle='#5a3220';x.beginPath();x.moveTo(-90,0);x.lineTo(-90,-110);x.quadraticCurveTo(0,-170,90,-110);x.lineTo(90,0);x.fill();
  if(o.fire)fire(0,-6,1.1,t);x.restore();const tops=[];let y=by-200*s;for(let i=0;i<n;i++){const w=(130-i*5)*s;const cy=y-w*.55;const isTop=i==n-1;pot(cx,cy,w,i%2?'#a8482a':'#b8582e',isTop?(o.done||0):0);tops.push([cx,cy]);y=cy-w*.62}
  if(o.steam){for(let i=0;i<5;i++){const u=((t*.5+i/5)%1);x.fillStyle='rgba(255,255,255,'+(.45*o.steam*(1-u))+')';x.beginPath();x.arc(cx+Math.sin(t*2+i)*20*s,y-u*220*s,(18+u*40)*s,0,6.28);x.fill()}}
  if(o.order){x.save();x.font=F(800,40*s/.9);x.textAlign='center';x.textBaseline='middle';tops.forEach(([px,py],i)=>{const a=ss((o.order-i*.12)/.2);if(a<=0)return;x.globalAlpha=a;x.fillStyle='rgba(14,12,10,.75)';x.beginPath();x.arc(px+170*s,py,30*s/.9,0,6.28);x.fill();x.fillStyle=CAPC[0];x.fillText(String(i+1),px+170*s,py+2)});x.restore()}
  return {top:[cx,y],tops}}
function leafPlate(cx,cy,s){x.save();x.fillStyle='#3a8a3a';x.beginPath();x.ellipse(cx,cy,70*s,24*s,0,0,6.28);x.fill();x.fillStyle='#f4f0e0';x.beginPath();x.ellipse(cx-10*s,cy-8*s,32*s,14*s,0,0,6.28);x.fill();x.fillStyle='#e8a030';x.beginPath();x.ellipse(cx+28*s,cy-6*s,16*s,8*s,0,0,6.28);x.fill();x.restore()}
function plateL(L,cx,feet,h){const [px,py]=handPos(L,cx,feet,h,1);leafPlate(px,py-10,h/600*1.3)}
function arrowUp(x0,y0,y1,p,col,lw=10){if(p<=0)return;const yy=lerp(y0,y1,ss(p));x.save();x.strokeStyle=col;x.fillStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(x0,y0);x.lineTo(x0,yy);x.stroke();x.beginPath();x.moveTo(x0-lw*2,yy+lw*1.5);x.lineTo(x0,yy-lw*1.5);x.lineTo(x0+lw*2,yy+lw*1.5);x.fill();x.restore()}
function seaDusk(t){skyV(['#2a2a5a','#6a3a6a','#e0785a','#f8c078']);glowAt(540,1150,700,'rgba(255,170,90,.35)');cloudBank(t,420,'rgba(255,190,170,.18)',5,5)}
function altar(cx,by,s,t){x.save();x.fillStyle='#8a5a2a';x.fillRect(cx-170*s,by-120*s,340*s,120*s);x.fillStyle='#d4a017';x.fillRect(cx-190*s,by-130*s,380*s,20*s);x.restore();jagannath(cx,by-370*s,.85*s,t,0)}
// ---- scenes ----
function S1(lt,t){const T=R(4),d=R(2);let st;kb(lt,T,1.06,1.0,540,900,540,940,()=>{kitchen(t);st=potStack(540,1420,.72,t,{fire:1,order:lt/1.4,done:ss((lt-d)/.6),steam:lt>d?1:.3})});
  countTo(7,' बर्तन',540,420,96,lt/.8);if(lt>R(3))chip('पका!',780,st.top[1]+60,70,(lt-R(3))/.3,'#FFF0C8','#111',.06);
  tape(lt<R(1)?'मिट्टी के सात बर्तन':(lt<d?'एक के ऊपर एक':(lt<R(3)?'सबसे ऊपर वाला…':'पहले पकता है!')),540,250,72,cl(lt/.25))}
function S2(lt,t){const T=R(8)-R(4),a=R(5)-R(4),b=R(6)-R(4);let st;kb(lt,T,1.0,1.06,540,940,540,920,()=>{kitchen(t);st=potStack(720,1420,.7,t,{fire:1,done:lt>b?1:.2,steam:lt>b?1:.3});putLive(LV.c,lt,t,260,1500,620,1)});
  if(lt>a)chip('🔥 आग नीचे',720,1150,48,(lt-a)/.3,'#FF8A4A','#111',-.04);if(lt>b)chip('✓ ऊपर पहले तैयार',700,st.top[1]-40,52,(lt-b)/.3,'#FFF0C8','#111',.04);
  tape(lt<a?'कहते हैं…':(lt<b?'आग नीचे जलती है':(lt<R(7)-R(4)?'फिर भी ऊपर का चावल…':'पहले तैयार!')),540,250,70,cl(lt/.25))}
function S3(lt,t){const T=R(10)-R(8);kb(lt,T,1.06,1.0,540,960,540,980,()=>{seaDusk(t);deula(540,1200,.5,t);x.fillStyle='#4a3424';x.fillRect(-300,1200,W+600,800);
    for(let i=0;i<9;i++){const px=40+i*125,s=.7;x.fillStyle=['#c0392b','#e0a020','#2a7a4a','#f0ece0','#7a2a6a'][i%5];x.beginPath();x.ellipse(px,1290+Math.sin(t*2+i)*3,36*s,62*s,0,0,6.28);x.fill();x.fillStyle='#5a3a24';x.beginPath();x.arc(px,1230+Math.sin(t*2+i)*3,18,0,6.28);x.fill()}
    putLive(LV.b,lt,t,280,1500,560,1);plateL(LV.b,280,1500,560);putLive(LV.m,lt,t,800,1500,580,1);plateL(LV.m,800,1500,580)});
  lab('महाप्रसाद',540,470,58,(lt-.3)/.3,CAPC[0]);tape(lt<R(9)-R(8)?'इस रसोई का प्रसाद…':'रोज़ हज़ारों भक्त!',540,250,70,cl(lt/.25))}
function S4(lt,t){const T=R(14)-R(10),m=R(11)-R(10)+.3,k=R(12)-R(10);
  if(lt<m){seaDusk(t);x.fillStyle='rgba(16,10,20,.6)';x.fillRect(0,0,W,H);indiaMap(540,880,640,lt/.9,[.62,.5],'पुरी • ओडिशा');tape('ओडिशा • पुरी',540,250,72,cl(lt/.25));return}
  if(lt<k){const l=lt-m;kb(l,k-m+.3,1.08,1.0,540,960,540,1000,()=>{seaDusk(t);x.fillStyle='#3a2a2a';x.fillRect(-300,1540,W+600,600);deula(560,1560,.85,t)});tape('जगन्नाथ मंदिर',540,250,74,cl(l/.25));return}
  const l=lt-k;kb(l,T-k,1.1,1.0,540,960,540,1000,()=>{kitchen(t,{rows:1});putLive(LV.cw,l,t,860,1500,460,1)});
  lab('रोषघर — विशाल रसोई',540,470,54,(l-.2)/.3,CAPC[0]);tape(l<R(13)-R(12)?'और उसकी विशाल रसोई':'रोषघर',540,250,72,cl(l/.25))}
function S5(lt,t){const T=R(17)-R(14),a=R(16)-R(14);kb(lt,T,1.06,1.0,540,940,540,980,()=>{kitchen(t);glowAt(380,800,560,'rgba(255,220,150,.45)');halo(380,700,200,t);potStack(860,1380,.55,t,{fire:1,steam:.8,done:.6});putLive(LV.l,lt,t,360,1500,650,1);putLive(LV.c2,lt,t,860,1520,420,1)});
  lab('माँ लक्ष्मी',380,440,58,(lt-a+.3)/.3,CAPC[0]);tape(lt<R(15)-R(14)?'कहते हैं…':(lt<a?'इस रसोई की देखरेख…':'ख़ुद माँ लक्ष्मी करती हैं'),540,250,66,cl(lt/.25))}
function S6(lt,t){const T=R(19)-R(17);const k=1+.08*ss(lt/T);let st;x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);kitchen(t);st=potStack(780,1420,.62,t,{fire:1,steam:.5,done:.5});putLive(LV.cq,lt,t,320,1500,660,1);x.restore();
  x.save();x.setLineDash([16,12]);x.strokeStyle=CAPC[1];x.lineWidth=5;x.beginPath();x.moveTo(980,1300);x.lineTo(980,st.top[1]+40);x.stroke();x.restore();lab('सबसे दूर',780,st.top[1]-60,44,(lt-.4)/.3,CAPC[1]);
  qmarks(lt,[[600,640,.15]]);tape(lt<R(18)-R(17)?'आग से सबसे दूर वाला…':'पहले कैसे पकता है?',540,250,68,cl(lt/.25))}
function S7(lt,t){const T=R(22)-R(19),a=R(20)-R(19);kb(lt,T,1.08,1.0,540,900,540,960,()=>{kitchen(t);glowAt(540,900,600,'rgba(255,200,120,.3)');altar(540,1340,1.0,t)});
  if(lt>a){factCard('★','आस्था',300,500,(lt-a)/.35,56);factCard('♨','भाप',780,500,(lt-a-.35)/.35,56)}tape(lt<a?'क्योंकि जवाब…':'आस्था और भाप — दोनों में',540,250,64,cl(lt/.25))}
function S8(lt,t){const T=R(25)-R(22);kb(lt,T,1.0,1.08,540,900,540,860,()=>{kitchen(t);altar(540,1250,.62,t);putLive(LV.bn,lt,t,220,1500,560,1);putLive(LV.mn,lt,t,860,1500,560,1)});
  tape(lt<R(23)-R(22)?'आपका जवाब? कमेंट करें':'प्रभु जगन्नाथ के किस्से',540,250,64,cl(lt/.25))}
function S9(lt,t){const T=R(29)-R(25),a=R(26)-R(25),b=R(27)-R(25),c=R(28)-R(25);kb(lt,T,1.08,1.0,540,960,540,1000,()=>{kitchen(t,{rows:1});putLive(LV.cw,lt,t,250,1500,600,1);putLive(LV.c,lt,t,830,1500,600,1)});
  if(lt>a)factCard('1','लकड़ी के चूल्हे',540,470,(lt-a)/.35,44);if(lt>b)factCard('2','सिर्फ़ मिट्टी के बर्तन',540,580,(lt-b)/.35,44);
  tape(lt<a?'यहाँ सैकड़ों रसोइये':(lt<c?'मिट्टी के बर्तनों में…':'महाप्रसाद पकाते हैं'),540,250,70,cl(lt/.25))}
function S10(lt,t){const T=R(32)-R(29),a=R(30)-R(29);kb(lt,T,1.0,1.06,540,940,540,920,()=>{kitchen(t);glowAt(540,800,620,'rgba(255,210,140,.3)');altar(540,1180,.6,t);if(lt>a)glowAt(540,900,300,'rgba(255,230,160,.4)');putLive(LV.bn,lt,t,230,1500,560,1);putLive(LV.mn,lt,t,860,1500,560,1)});
  lab('भक्तों की मान्यता',540,470,52,(lt-.2)/.3,'#F7EBD3');if(lt>R(31)-R(29))factCard('✦','प्रभु की कृपा',540,590,(lt-(R(31)-R(29)))/.35,48);tape(lt<a?'भक्तों की मान्यता है…':'ऊपर का बर्तन पहले पकना…',540,250,66,cl(lt/.25))}
function S11(lt,t){const T=R(36)-R(32),a=R(33)-R(32),b=R(34)-R(32),c=R(35)-R(32);let st;kb(lt,T,1.0,1.04,540,940,540,920,()=>{kitchen(t);x.fillStyle='rgba(20,16,30,.35)';x.fillRect(0,0,W,H);st=potStack(640,1440,.72,t,{fire:1,steam:.6,done:ss((lt-c)/.8)});putLive(LV.c,lt,t,200,1500,560,1)});
  const yb=1440-200*.9,yt=st.top[1]+60;arrowUp(560,yb,yt,(lt-a)/1.4,'rgba(255,110,70,.9)');arrowUp(720,yb,yt,(lt-a-.3)/1.4,'rgba(240,250,255,.95)');
  if(lt>a){lab('गर्म हवा',880,1100,40,(lt-a)/.3,'#FF9A7A');lab('भाप',880,1000,40,(lt-a-.3)/.3,'#FFFFFF')}if(lt>c)factCard('↑','ऊपर के बर्तन में जमा',600,500,(lt-c)/.35,44);
  tape(lt<a?'विज्ञान बताता है…':(lt<b?'भाप और गर्म हवा…':(lt<c?'ऊपर उठकर…':'ऊपर जमा होती है')),540,250,70,cl(lt/.25))}
function S12(lt,t){const T=R(40)-R(36),b=R(38)-R(36);
  if(lt<b){kb(lt,b+.4,1.06,1.0,540,960,540,980,()=>{kitchen(t);potStack(540,1420,.66,t,{fire:1,steam:1,done:1})});const w=['मिट्टी','भाप','सदियों का हुनर'];w.forEach((s2,i)=>{if(lt>[0,R(37)-R(36),R(37)-R(36)+.5][i])factCard(String(i+1),s2,540,430+i*110,(lt-[0,R(37)-R(36),R(37)-R(36)+.5][i])/.35,46)});tape('यानी…',540,250,72,cl(lt/.25));return}
  const l=lt-b;kb(l,T-b,1.08,1.0,540,940,540,980,()=>{kitchen(t);glowAt(540,800,700,'rgba(255,220,150,.4)');altar(540,1300,.9,t);putLive(LV.bn,l,t,200,1500,460,1);putLive(LV.c2,l,t,900,1500,460,1)});
  tape(l<R(39)-R(38)?'और भक्तों के लिए…':'प्रभु का आशीर्वाद',540,250,72,cl(l/.25))}
function S13(lt,t){const T=R(42)-R(40);kb(lt,T,1.0,1.08,540,880,540,820,()=>{kitchen(t);potStack(860,1420,.6,t,{fire:1,steam:1,done:1});putLive(LV.bq,lt,t,340,1500,690,1)});
  x.save();x.font=F(900,130);x.textAlign='center';x.fillStyle=CAPC[0];x.globalAlpha=ss((lt-.4)/.4);x.fillText('?',620+Math.sin(t*3)*6,760);x.restore();tape(lt<R(41)-R(40)?'उल्टा पकने वाली रसोई':'ये बात पता थी?',540,250,70,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{kitchen(t);glowAt(540,900,700,'rgba(255,210,140,.35)');for(const px of[330,750])potStack(px,1180,.26,t,{fire:1,steam:1,done:1});altar(540,1240,.8,t);
    putLive(LV.b,9,t,200,1500,450,1);plateL(LV.b,200,1500,450);putLive(LV.mn,9,t,890,1500,440,1)},{cmt:'जय जगन्नाथ',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(42)})}
const SCN=[{at:0,f:S1},{at:R(4),f:S2,tr:'push',d:.5},{at:R(8),f:S3,tr:'leak',d:.5},{at:R(10),f:S4,tr:'whip',d:.4},{at:R(14),f:S5,tr:'iris2',d:.6},{at:R(17),f:S6,tr:'match',d:.5},{at:R(19),f:S7,tr:'dip',d:.5},
  {at:R(22),f:S8,tr:'fade',d:.5},{at:R(25),f:S9,tr:'whip',d:.4},{at:R(29),f:S10,tr:'leak',d:.5},{at:R(32),f:S11,tr:'push',d:.5},{at:R(36),f:S12,tr:'match',d:.5},{at:R(40),f:S13,tr:'iris2',d:.6},{at:R(42),f:OUT,tr:'dip',d:.6}];
function events(){ev(0,'fire',.45);ev(.1,'hit',.55);ev(R(1),'tick',.4);ev(R(2),'riser',.45);ev(R(3),'boom',.6);ev(R(3)+.05,'fizz',.4);ev(R(4)-.3,'whoosh',.4);ev(R(5),'fire',.45);ev(R(6),'hit',.5);ev(R(7),'hit',.55);
  ev(R(8)-.3,'whoosh',.35);ev(R(9),'bell',.45);ev(R(10)-.2,'whoosh',.4);ev(R(10)+.6,'tick',.4);ev(R(11),'shankh',.45);ev(R(12),'whoosh',.35);ev(R(13),'hit',.55);ev(R(14)-.3,'whoosh',.35);ev(R(15),'swell',.45);ev(R(16),'sparkle',.5);
  ev(R(17)-.3,'whoosh',.35);ev(R(18),'riser',.5);ev(R(19),'hit',.55);ev(R(20),'stamp',.45);ev(R(20)+.35,'bubble',.4);ev(R(22)-.3,'whoosh',.35);ev(R(23),'tick',.35);ev(R(25)-.2,'whoosh',.4);ev(R(26),'fire',.45);ev(R(26)+.3,'pop',.4);ev(R(27),'pop',.4);
  ev(R(29)-.3,'whoosh',.35);ev(R(30),'bell',.4);ev(R(31),'sparkle',.5);ev(R(32)-.3,'whoosh',.35);ev(R(33),'bubble',.45);ev(R(34),'riser',.4);ev(R(35),'hit',.55);ev(R(36)-.3,'whoosh',.35);ev(R(36),'pop',.4);ev(R(37),'pop',.4);ev(R(37)+.5,'pop',.4);
  ev(R(38),'swell',.45);ev(R(39),'boom',.5);ev(R(40)-.3,'whoosh',.35);ev(R(41),'tick',.4);outroHumanEv(R(42),{c:.5})}
