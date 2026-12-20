var BIGF=1,CAPY=1420;
// 02 Puri Jagannath — Patitapavana bana changed every evening by the Chunara sevak — trend26. PALETTE: Odisha sandstone ochre + sea-dusk violet + flag red/yellow. Signature: the tiny climber on the giant rekha-deula, and the flag that swaps on the Nila Chakra.
TONE={warm:'rgba(255,160,80,.12)',shadow:'rgba(40,20,70,.22)',k:1};CAPC=['#FFD24A','#FF6A5A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[18],OUTRO=P[39];
KEYW=['सेवक','बीस','मंज़िल','चढ़ता','बेल्ट','हाथों-पैरों','चूक','अठारह','बंद!','ओडिशा','पुरी','जगन्नाथ','पैंसठ','मीटर','"पतितपावन','बाना"','जानलेवा','परंपरा','चुनरा','पीढ़ी','सदियों','झंडे','नक्काशी','नील','चक्र','तूफ़ान।','झंडा,'];
const SEV=person({skin:'#8a5a3a',top:'bare',bottom:'dhoti',botCol:'#f0e6cc',border:'#c8401a',hair:RH.short('#120e0c'),mous:'#120e0c',tilak:'#f4f0e0',janeu:1,waist:'#c8401a'});
const OLD=person({skin:'#7a4e32',top:'bare',bottom:'dhoti',botCol:'#ece2c8',border:'#c8401a',hair:RH.bald('#e8e4dc'),beard:'#e8e4dc',mous:'#e8e4dc',tilak:'#f4f0e0',janeu:1,shawl:'#c8401a'});
const BOY=person({skin:'#946440',top:'bare',bottom:'dhoti',botCol:'#f0e6cc',border:'#e0a020',hair:RH.short('#0e0a08'),tilak:'#f4f0e0',u:135});
const BHK=person({female:1,skin:'#a06e48',top:'blouse',topCol:'#d8a020',bottom:'saree',botCol:'#b81e2a',border:'#f0d040',pallu:'#b81e2a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',bangle:'#c8302a'});
const BHM=person({skin:'#9a6a46',top:'kurta',topCol:'#f0e8d4',bottom:'dhoti',botCol:'#f0e8d4',shawl:'#d8401e',hair:RH.short('#14100c'),mous:'#14100c',tilak:'#e84a1a'});
const CLIMB=(t,s=0)=>({lsh:2.45+.22*Math.sin(t*2.4+s),lel:.65,rsh:2.45-.22*Math.sin(t*2.4+s),rel:.65,lhip:.12+.18*Math.max(0,Math.sin(t*2.4+s)),lkn:.25+.3*Math.max(0,Math.sin(t*2.4+s)),rhip:.12+.18*Math.max(0,-Math.sin(t*2.4+s)),rkn:.25+.3*Math.max(0,-Math.sin(t*2.4+s)),head:-.1});
const LV={};
function setup(){LV.c=LIVE(SEV,(lt,t)=>idle(CLIMB(t),t,1,.3));LV.cs=LIVE(SEV,(lt,t)=>idle(CLIMB(t*.15),t,1,.3));
  LV.s=LIVE(SEV,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,2,.5));LV.sq=LIVE(SEV,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,3,.5));
  LV.sf=LIVE(SEV,(lt,t)=>idle({rsh:.35,rel:-1.5,lsh:.12,lel:.1,head:.05},t,4,.5));LV.su=LIVE(SEV,(lt,t)=>idle(smoothPose({},{rsh:2.5,rel:.6,lsh:.2,lel:.1,head:-.15},ss((lt-.2)/.6)),t,5,.5));
  LV.o=LIVE(OLD,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,6,.5));LV.on=LIVE(OLD,(lt,t)=>idle(POSE.namaste,t,12,.5));LV.y=LIVE(BOY,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.5)/.6)),t,7,.6));
  LV.b=LIVE(BHK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,8,.6));LV.bq=LIVE(BHK,(lt,t)=>idle({head:-.15,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,9,.6));
  LV.m=LIVE(BHM,(lt,t)=>idle(smoothPose({},{rsh:.6,rel:1.05,lsh:.12,lel:.1,head:-.18},ss((lt-.3)/.5)),t,10,.6));LV.mn=LIVE(BHM,(lt,t)=>idle(POSE.namaste,t,11,.6))}
// ---- world ----
function seaDusk(t,k=0){skyV(k?['#1a1a3a','#3a2a5a','#8a4a6a','#e08a5a']:['#2a2a5a','#6a3a6a','#e0785a','#f8c078']);glowAt(540,1150,700,'rgba(255,170,90,.35)');cloudBank(t,420,'rgba(255,190,170,.18)',5,5)}
function stormSky(t){skyV(['#10141e','#222a3a','#3a4454','#4a5262']);cloudBank(t,300,'rgba(30,36,50,.8)',7,20);cloudBank(t,520,'rgba(40,46,60,.7)',6,26)}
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
function deulaTop(cx,by,s){return [cx,by-s*1000]}
function climberSmall(lt,t,L,cx,by,s,frac){// small figure on the tower front surface at height fraction frac (feet on carvings)
  const fy=by-frac*1000*s;putLive(L,lt,t,cx+wbw(frac)*s*.15,fy,170*s,1)}
function carvedWall(t,k=0){x.fillStyle='#a8824e';x.fillRect(-300,-300,W+600,H+600);for(let r=0;r<12;r++){const y=r*170-((t*k*30)%170);x.fillStyle=r%2?'#b8925a':'#9a764a';x.fillRect(-300,y,W+600,150);x.fillStyle='rgba(60,40,20,.35)';x.fillRect(-300,y+150,W+600,20);
   for(let c=0;c<7;c++){const px=c*170+(r%2)*85;x.fillStyle='rgba(70,45,20,.35)';x.beginPath();x.ellipse(px,y+75,48,56,0,0,6.28);x.fill();x.fillStyle='rgba(230,200,140,.25)';x.beginPath();x.ellipse(px-8,y+62,30,36,0,0,6.28);x.fill()}}}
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
function trio(cx,cy,s,t){jagannath(cx-280*s,cy,s*.9,t,1);jagannath(cx+280*s,cy,s*.95,t,0);jagannath(cx,cy+30*s,s*.72,t,2)}
function doors(cx,by,s,cl){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#3a2010';x.fillRect(-260,-560,520,560);x.fillStyle='rgba(255,190,90,.7)';x.fillRect(-240,-540,480,540);
  [-1,1].forEach(sd=>{x.save();const w=240*cl;x.fillStyle='#6a3a1a';x.fillRect(sd<0?-240:240-w,-540,w,540);x.fillStyle='#d4a017';for(let r=0;r<7;r++)for(let k=0;k<2;k++){const px=sd<0?-240+w-40-k*80:240-w+40+k*80;if(Math.abs(px)<=240)x.beginPath(),x.arc(px,-500+r*75,9,0,6.28),x.fill()}x.restore()});
  x.fillStyle='#c49a62';x.fillRect(-300,-600,600,60);x.restore()}
function ruler(x0,ytop,ybot,p,lbl){if(p<=0)return;x.save();x.globalAlpha=ss(p*2);x.strokeStyle='#FFD24A';x.lineWidth=5;const yb=ybot,yt=ybot-(ybot-ytop)*ss(p);x.beginPath();x.moveTo(x0,yb);x.lineTo(x0,yt);x.stroke();x.beginPath();x.moveTo(x0-18,yt);x.lineTo(x0+18,yt);x.moveTo(x0-18,yb);x.lineTo(x0+18,yb);x.stroke();x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(3);const u=ss(lt/T);kb(lt,T,1.0,1.1,540,1000,540,920,()=>{seaDusk(t);x.fillStyle='#3a2a2a';x.fillRect(-300,1600,W+600,600);deula(700,1600,.9,t);climberSmall(lt,t,LV.c,700,1600,.9,.35+.18*u)});
  countTo(20,' मंज़िल',290,760,96,(lt-R(2)+.1)/1.2);tape(lt<R(2)?'रोज़ शाम… एक सेवक':'20 मंज़िल ऊँचे शिखर पर!',540,250,lt<R(2)?72:64,cl(lt/.25))}
function S2(lt,t){const T=R(5)-R(3);kb(lt,T,1.04,1.0,540,960,540,960,()=>{carvedWall(t,1);putLive(LV.c,lt,t,540,1500,600,1)});
  chip('✕ सुरक्षा बेल्ट',300,560,56,lt/.3,'#FF6A5A','#111',-.05);if(lt>R(4)-R(3))chip('सिर्फ़ हाथ-पैर!',780,660,56,(lt-(R(4)-R(3)))/.3,'#FFD24A','#111',.04);tape('बिना सुरक्षा बेल्ट…',540,250,70,cl(lt/.25))}
function S3(lt,t){const T=R(8)-R(5);const c=ss((lt-(R(7)-R(5)))/1.0);kb(lt,T,1.0,1.08,540,1000,540,960,()=>{seaDusk(t,1);x.fillStyle='#4a3020';x.fillRect(-300,1300,W+600,800);doors(540,1300,1.2,c);putLive(LV.bq,lt,t,820,1500,520,1)});
  if(lt>R(7)-R(5))countTo(18,' साल बंद!',540,480,100,(lt-(R(7)-R(5)))/1.0,'#FF6A5A');tape(lt<R(6)-R(5)?'और कहते हैं…':'एक दिन भी चूक गए…',540,250,70,cl(lt/.25))}
function S4(lt,t){const sw=R(9)-R(8);if(lt<sw){seaDusk(t);x.fillStyle='rgba(16,10,20,.6)';x.fillRect(0,0,W,H);indiaMap(540,880,640,lt/1.0,[.62,.5],'पुरी');tape('ओडिशा • पुरी',540,250,72,cl(lt/.25));return}
  const l=lt-sw,T=R(11)-R(9),s2=R(10)-R(9);if(l<s2){kb(l,s2,1.06,1.0,540,900,540,960,()=>{x.fillStyle='#2a140c';x.fillRect(-300,-300,W+600,H+600);glowAt(540,900,700,'rgba(255,170,80,.4)');trio(540,860,1.0,t);x.fillStyle='#3a2414';x.fillRect(-300,1200,W+600,800)});tape('श्री जगन्नाथ मंदिर',540,250,72,cl(l/.25));return}
  const m=l-s2;kb(m,T-s2,1.0,1.05,540,960,540,960,()=>{seaDusk(t);x.fillStyle='#3a2a2a';x.fillRect(-300,1540,W+600,600);deula(600,1560,.85,t,{flag:true});ruler(190,1560-850,1560,m/1.0)});
  countTo(65,' मीटर',300,420,96,m/1.0);tape('~65 मीटर ऊँचा शिखर',540,250,68,cl(m/.25))}
function S5(lt,t){const T=R(15)-R(11);kb(lt,T,1.0,1.08,540,820,540,860,()=>{seaDusk(t);x.fillStyle='#5a3a22';x.fillRect(138,380,16,1300);x.fillStyle='#d4a017';x.beginPath();x.arc(146,376,14,0,6.28);x.fill();pflag(150,420,t,3.2);putLive(LV.b,lt,t,280,1500,500,1);putLive(LV.mn,lt,t,820,1500,520,1)});
  if(lt>R(12)-R(11))lab('"पतितपावन बाना"',540,760,58,(lt-(R(12)-R(11)))/.3,'#FFD24A');if(lt>R(14)-R(11))factCard('=','गिरे हुओं को उठाने वाला',540,880,(lt-(R(14)-R(11)))/.35,40);tape('शिखर का झंडा',540,250,72,cl(lt/.25))}
function S6(lt,t){const T=R(18)-R(15);const k=1+.08*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);carvedWall(t,.3);putLive(LV.sq,lt,t,560,1500,620,1);x.restore();
  qmarks(lt,[[200,560,-.12],[880,600,.15]]);tape(lt<R(16)-R(15)?'हर दिन…':'जानलेवा चढ़ाई… कैसे?',540,250,66,cl(lt/.25))}
function S7(lt,t){const T=R(20)-R(18);kb(lt,T,1.08,1.0,540,960,540,960,()=>{seaDusk(t);deula(540,1300,.55,t);x.fillStyle='#4a3424';x.fillRect(-300,1300,W+600,800);putLive(LV.o,lt,t,300,1500,580,1);putLive(LV.y,lt,t,800,1500,480,1)});
  factCard('★','एक सेवक परिवार की परंपरा',540,470,(lt-(R(19)-R(18)))/.35,40);tape('जवाब…',540,250,74,cl(lt/.25))}
function S8(lt,t){const T=R(23)-R(20);kb(lt,T,1.0,1.08,540,1000,540,940,()=>{seaDusk(t,1);deula(540,1360,.62,t);x.fillStyle='#3a2a2a';x.fillRect(-300,1360,W+600,800);putLive(LV.m,lt,t,250,1500,520,1);putLive(LV.b,lt,t,840,1500,500,1)});
  tape(lt<R(21)-R(20)?'सोचकर कमेंट करें':'अनोखी परंपराएँ',540,250,70,cl(lt/.25))}
function S9(lt,t){const T=R(27)-R(23);kb(lt,T,1.0,1.06,540,960,540,960,()=>{seaDusk(t);deula(540,1260,.5,t);x.fillStyle='#4a3424';x.fillRect(-300,1260,W+600,800);
    putLive(LV.on,lt,t,200,1500,520,1);if(lt>R(25)-R(23)-.2)putLive(LV.s,lt,t,560,1500,560,ss((lt-(R(25)-R(23))+.2)/.4));putLive(LV.y,lt,t,880,1500,440,1)});
  lab('चुनरा सेवक',540,400,56,(lt-(R(24)-R(23)))/.3,'#FFD24A');factCard('↓','पीढ़ी दर पीढ़ी… सदियों से',540,520,(lt-(R(25)-R(23)))/.35,40);tape('ये सेवा करते हैं…',540,250,68,cl(lt/.25))}
function S10(lt,t){const T=R(31)-R(27),sw=R(29)-R(27);if(lt<sw){kb(lt,sw,1.0,1.08,540,960,540,960,()=>{seaDusk(t);deula(540,1300,.5,t);x.fillStyle='#3a2a2a';x.fillRect(-300,1300,W+600,800);putLive(LV.sf,lt,t,540,1500,600,1);pflag(...handPos(LV.sf,540,1500,600,1),t,.9)});
    tape(lt<R(28)-R(27)?'शाम को…':'नए झंडे लेकर',540,250,72,cl(lt/.25));return}
  const l=lt-sw;kb(l,T-sw,1.0,1.04,540,960,540,960,()=>{carvedWall(t,1.4);putLive(LV.c,l,t,540,1500,600,1)});tape(l<R(30)-R(29)?'नक्काशी पकड़ते हुए…':'ऊपर चढ़ता है',540,250,68,cl(l/.25))}
function S11(lt,t){const T=R(35)-R(31);const sw=R(33)-R(31);x.fillStyle='#1a1430';x.fillRect(0,0,W,H);kb(lt,T,1.06,1.0,540,960,540,960,()=>{seaDusk(t,1);
    x.fillStyle='#b8925a';x.beginPath();x.ellipse(540,1560,520,110,0,0,6.28);x.fill();x.fillStyle='#d8b47a';x.beginPath();x.ellipse(540,1500,300,70,0,0,6.28);x.fill();nilaChakra(540,1100,300,t);
    x.strokeStyle='#5a3a22';x.lineWidth=16;x.beginPath();x.moveTo(540,1420);x.lineTo(540,260);x.stroke();
    const dn=ss((lt-sw)/1.0),up=ss((lt-(R(34)-R(31)))/1.0);if(dn<1)pflag(548,300+dn*700,t,1.4,'#8a5a4a','#b89a6a');if(lt>R(34)-R(31)-.2)pflag(548,1000-up*700,t,1.6);
    putLive(LV.su,lt,t,760,1500,540,1)});
  lab('नील चक्र',300,500,56,(lt-(R(32)-R(31)))/.3,'#8FD0FF');if(lt>sw)factCard('↓','पुराना झंडा उतरा',300,640,(lt-sw)/.35,36);if(lt>R(34)-R(31))factCard('↑','नया लहराया',300,740,(lt-(R(34)-R(31)))/.35,36);tape('सबसे ऊपर…',540,250,72,cl(lt/.25))}
function S12(lt,t){const T=R(39)-R(35);const f=(lt>R(37)-R(35)&&lt<R(37)-R(35)+.18)||(lt>R(38)-R(35)&&lt<R(38)-R(35)+.14);kb(lt,T,1.08,1.0,540,900,540,960,()=>{stormSky(t);deula(540,1560,.95,t);rain(t,.55,.22);climberSmall(lt,t,LV.c,540,1560,.95,.62+.1*ss(lt/T))});
  if(f){boltPath(860,120,760,900,7,7,1);x.fillStyle='rgba(230,240,255,.35)';x.fillRect(0,0,W,H)}
  factCard('✓','सिलसिला कभी नहीं टूटा',540,470,(lt-(R(36)-R(35)))/.35,40);tape(lt<R(37)-R(35)?'कहते हैं…':'बारिश हो या तूफ़ान!',540,250,70,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{seaDusk(t);x.fillStyle='#3a2a2a';x.fillRect(-300,1300,W+600,800);x.fillStyle='#8a5a2a';x.fillRect(420,1090,240,210);x.fillStyle='#d4a017';x.fillRect(400,1080,280,24);x.fillRect(400,1290,280,14);jagannath(540,900,.7,t,0);putLive(LV.s,9,t,240,1500,500,1);putLive(LV.b,9,t,850,1500,480,1)},{cmt:'जय जगन्नाथ',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(39)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'whip',d:.4},{at:R(5),f:S3,tr:'dip',d:.5},{at:R(8),f:S4,tr:'leak',d:.5},{at:R(11),f:S5,tr:'push',d:.5},{at:R(15),f:S6,tr:'match',d:.5},{at:R(18),f:S7,tr:'iris2',d:.6},{at:R(20),f:S8,tr:'fade',d:.5},{at:R(23),f:S9,tr:'whip',d:.4},{at:R(27),f:S10,tr:'push',d:.5},{at:R(31),f:S11,tr:'leak',d:.6},{at:R(35),f:S12,tr:'match',d:.5},{at:R(39),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'wind',.45);ev(.1,'hit',.55);ev(R(2),'riser',.45);ev(R(2)+1.2,'hit',.6);ev(R(3)-.3,'whoosh',.4);ev(R(3),'stone',.45);ev(R(4),'hit',.55);ev(R(5)-.3,'whoosh',.35);ev(R(6),'riser',.45);ev(R(7),'boom',.6);
  ev(R(8)-.3,'whoosh',.4);ev(R(9),'bell',.45);ev(R(9)+.3,'shankh',.4);ev(R(10),'tick',.4);ev(R(11)-.3,'whoosh',.35);ev(R(11),'wind',.4);ev(R(12),'hit',.5);ev(R(15)-.3,'whoosh',.35);ev(R(16),'riser',.5);ev(R(17),'hit',.55);
  ev(R(18)-.3,'whoosh',.4);ev(R(19),'bell',.4);ev(R(20)-.3,'whoosh',.35);ev(R(23)-.3,'whoosh',.4);ev(R(24),'hit',.5);ev(R(27)-.3,'whoosh',.35);ev(R(28),'tick',.4);ev(R(29),'stone',.45);ev(R(30),'hit',.5);
  ev(R(31)-.3,'whoosh',.4);ev(R(31),'wind',.5);ev(R(33),'whoosh',.4);ev(R(34),'hit',.55);ev(R(34)+.2,'bell',.4);ev(R(35)-.3,'whoosh',.35);ev(R(37),'thunder',.6);ev(R(38),'thunder',.5);ev(R(36),'wind',.4);outroHumanEv(R(39),{c:.5})}
