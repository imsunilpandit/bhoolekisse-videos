var BIGF=1,CAPY=1420;
// 03 Kuber's loan to Srinivasa (Tirumala) — trend26. PALETTE: temple gold + Vishnu deep blue + Kubera emerald; night-indigo Tirumala hills. Signature: the gold coin that falls through every scene into the hundi.
TONE={warm:'rgba(255,190,90,.12)',shadow:'rgba(20,24,70,.22)',k:1};CAPC=['#FFD54A','#7FE0B0'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[16],OUTRO=P[33];
KEYW=['कर्ज़','कर्ज़!','चुका','कुबेर!','कुबेर','चढ़ावे','तिरुमला','वेंकटेश्वर','बालाजी।','विष्णु,','श्रीनिवास','सात','पहाड़ियों','पालनहार','शाही','शादी','पद्मावती','धन','ब्रह्मा','शिव','भारी','वचन','कलियुग','ब्याज','हुंडी','सिक्का'];
const SRI=person({skin:'#34508a',top:'bare',bottom:'dhoti',botCol:'#f0b820',border:'#b81e18',waist:'#b81e18',crown:mukut('#e8b828','#b0182a'),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f8f4ea',janeu:1});
const PAD=person({female:1,skin:'#d8a070',top:'blouse',topCol:'#c81e5a',bottom:'saree',botCol:'#e0386a',border:'#f0c030',pallu:'#f0a020',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),crown:tiara('#e8b828'),necklace:'#d4a017',bindi:1,garland:1,kundal:1,bangle:'#e8b828'});
const potProp=(g,L,R,u)=>{const x0=R.wx,y0=R.wy;g.save();const gl=g.createRadialGradient(x0,y0-u*.6,2,x0,y0-u*.6,u*1.1);gl.addColorStop(0,'rgba(255,220,120,.6)');gl.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=gl;g.fillRect(x0-u*1.2,y0-u*1.8,u*2.4,u*2.4);
  g.fillStyle='#c89a20';g.beginPath();g.ellipse(x0,y0-u*.3,u*.55,u*.5,0,0,2*PI);g.fill();g.fillStyle='#e8c040';g.beginPath();g.ellipse(x0-u*.12,y0-u*.42,u*.3,u*.22,0,0,2*PI);g.fill();g.fillStyle='#a87a10';g.fillRect(x0-u*.32,y0-u*.85,u*.64,u*.16);
  for(let i=0;i<6;i++){g.fillStyle=i%2?'#f8d860':'#e0b030';g.beginPath();g.ellipse(x0-u*.25+i*u*.1,y0-u*.92-(i%3)*u*.06,u*.1,u*.05,0,0,2*PI);g.fill()}g.restore()};
const KUB=person({skin:'#e0aa70',build:1.42,top:'bare',bottom:'dhoti',botCol:'#1e7a4a',border:'#e0b020',waist:'#e0b020',crown:mukut('#e8b828','#1a8a5a'),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#1a1008'),mous:'#1a1008',tilak:'#c8201e',prop:potProp});
const BRA=person({skin:'#d8a070',top:'bare',bottom:'dhoti',botCol:'#c8381e',border:'#e0b020',crown:mukut('#e0b020','#c0392b'),beard:'#f0ece4',mous:'#f0ece4',hair:RH.short('#e8e4dc'),necklace:'#d4a017',janeu:1,tilak:'#f4f0e0'});
const SHI=person({skin:'#7a98b8',top:'bare',bottom:'dhoti',botCol:'#a8885a',border:'#6a4a2a',hair:RH.bun('#2a2020'),hairBack:RH.bunBack('#2a2020'),necklace:'#3a5a3a',tilak:'#f4f0e0',armband:'#8a6a3a',janeu:1});
const BHK=person({female:1,skin:'#9a6a44',top:'blouse',topCol:'#2a6a9a',bottom:'saree',botCol:'#e0a020',border:'#c8201e',pallu:'#e0a020',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',bangle:'#c8302a'});
const BHM=person({skin:'#8a5a3a',top:'kurta',topCol:'#f0e8d4',bottom:'dhoti',botCol:'#f0e8d4',shawl:'#c8a020',hair:RH.bald('#14100c'),tilak:'#f8f4ea'});
const LV={};
function setup(){LV.s=LIVE(SRI,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.2)/.6)),t,1,.4));LV.sq=LIVE(SRI,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,2,.4));
  LV.sv=LIVE(SRI,(lt,t)=>idle(smoothPose({},{rsh:2.2,rel:.7,lsh:.12,lel:.1,head:-.05},ss((lt-.3)/.5)),t,3,.4));LV.sn=LIVE(SRI,(lt,t)=>idle(POSE.namaste,t,4,.4));LV.sr=LIVE(SRI,(lt,t)=>idle(POSE.offer,t,5,.4));
  LV.k=LIVE(KUB,(lt,t)=>idle({rsh:.45,rel:-1.45,lsh:.25,lel:-.3},t,6,.5));LV.kg=LIVE(KUB,(lt,t)=>idle(smoothPose({rsh:.45,rel:-1.45,lsh:.25,lel:-.3},{rsh:.9,rel:-1.0,lsh:.25,lel:-.3},ss((lt-.4)/.8)),t,7,.5));
  LV.p=LIVE(PAD,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,8,.5));LV.ps=LIVE(PAD,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.15,lel:.1,head:.06},t,9,.5));
  LV.br=LIVE(BRA,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,10,.5));LV.sh=LIVE(SHI,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.5)/.6)),t,11,.5));
  LV.b=LIVE(BHK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,12,.6));LV.bq=LIVE(BHK,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,13,.6));
  LV.m=LIVE(BHM,(lt,t)=>idle({rsh:.55+.15*Math.sin(t*2.5),rel:-1.3,lsh:.12,lel:.1,head:.1},t,14,.6));LV.mn=LIVE(BHM,(lt,t)=>idle(POSE.namaste,t,15,.6))}
// ---- world ----
function nightHills(t,k=0){skyV(k?['#2a3a7a','#6a6aa0','#e0a070','#f8d090']:['#0c0c2a','#1e1e4a','#3a2e5a','#6a4a6a']);if(!k)for(let i=0;i<40;i++){x.fillStyle='rgba(255,250,230,'+(.3+.3*Math.sin(t*2+i))+')';x.fillRect(hash(i)*W,hash(i+9)*700,3,3)}
  ridge(1120,120,4,k?'#4a5a6a':'#1e2440',0,t);ridge(1220,90,9,k?'#3a4a4a':'#161c30',0,t)}
function hills7(t,p){skyV(['#3a5a9a','#8aa0c8','#f0d0a0','#f8e0b0']);for(let i=0;i<7;i++){const cx=80+i*155,h=280+hash(i+2)*180,k=ss((p-i*.1)/.25);x.fillStyle=shd('#3a6a4a',-.1+i*.03);x.beginPath();x.moveTo(cx-260,1320);x.quadraticCurveTo(cx,1320-h*2*k,cx+260,1320);x.fill();
    if(k>.5){x.save();x.globalAlpha=ss((k-.5)*2);x.font=F(800,52);x.textAlign='center';x.fillStyle='#FFD54A';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=12;x.fillText(String(i+1),cx,1320-h*k-20);x.restore()}}
  x.fillStyle='#2a3a2a';x.fillRect(-300,1300,W+600,800)}
function goldVimana(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);glowAt(0,-300,500,'rgba(255,210,110,.45)');const g=x.createLinearGradient(-260,0,260,0);g.addColorStop(0,'#f8dc70');g.addColorStop(.5,'#e0b030');g.addColorStop(1,'#9a7010');
  x.fillStyle='#e8dcc0';x.fillRect(-320,-180,640,180);x.fillStyle='#3a2414';x.beginPath();x.moveTo(-60,0);x.lineTo(-60,-110);x.quadraticCurveTo(0,-160,60,-110);x.lineTo(60,0);x.fill();x.fillStyle='rgba(255,200,100,.6)';x.fill();
  x.fillStyle=g;for(let i=0;i<3;i++){const w=260-i*60,y=-180-i*90;x.fillRect(-w,y-90,w*2,90);x.fillStyle='rgba(120,80,10,.35)';for(let k=0;k<6;k++)x.fillRect(-w+20+k*(w*2-40)/6,y-75,(w*2-40)/6-14,60);x.fillStyle=g}
  x.beginPath();x.ellipse(0,-450,130,110,0,Math.PI,0);x.fill();x.fillStyle='#f8e080';x.fillRect(-8,-600,16,50);x.beginPath();x.ellipse(0,-610,22,26,0,0,6.28);x.fill();
  for(let i=0;i<10;i++){const a=t*1.5+i;x.fillStyle='rgba(255,250,210,'+(.5+.5*Math.sin(a*3))*.7+')';x.beginPath();x.arc(Math.sin(i*2.1)*220,-300-hash(i)*260,3,0,6.28);x.fill()}x.restore()}
function coin(cx,cy,r,rot=0){x.save();x.translate(cx,cy);x.scale(Math.max(.15,Math.abs(Math.cos(rot))),1);x.fillStyle='#b8860b';x.beginPath();x.arc(0,0,r,0,6.28);x.fill();x.fillStyle='#f0c840';x.beginPath();x.arc(0,0,r*.84,0,6.28);x.fill();x.fillStyle='#d4a017';x.font=F(800,r*1.1);x.textAlign='center';x.textBaseline='middle';x.fillText('₹',0,2);x.restore()}
function coinRain(t,n=16,y0=-60,y1=1400,a=1){for(let i=0;i<n;i++){const k=((t*.45+hash(i))%1);x.save();x.globalAlpha=a*Math.min(1,(1-k)*4);coin(60+hash(i+3)*960,y0+(y1-y0)*k,16+hash(i+5)*10,t*4+i);x.restore()}}
function hundi(cx,by,s,t,fill=1){x.save();x.translate(cx,by);x.scale(s,s);glowAt(0,-180,320,'rgba(255,210,110,'+(.35*fill)+')');const g=x.createLinearGradient(-200,0,200,0);g.addColorStop(0,'#d88a4a');g.addColorStop(.5,'#b8642a');g.addColorStop(1,'#7a3a14');x.fillStyle=g;
  x.beginPath();x.moveTo(-150,0);x.quadraticCurveTo(-230,-120,-140,-250);x.lineTo(140,-250);x.quadraticCurveTo(230,-120,150,0);x.closePath();x.fill();x.fillStyle='#f4f0e6';x.beginPath();x.moveTo(-170,-250);x.quadraticCurveTo(0,-330,170,-250);x.lineTo(150,-215);x.quadraticCurveTo(0,-260,-150,-215);x.closePath();x.fill();
  x.fillStyle='#c8201e';x.fillRect(-150,-240,300,12);x.fillStyle='#2a1a10';x.fillRect(-60,-300,120,16);x.restore()}
function scroll(cx,cy,w,p,lines){if(p<=0)return;const k=ss(p);x.save();x.translate(cx,cy);x.fillStyle='#f0e0b8';const h=(80+lines.length*70)*k;x.fillRect(-w/2,-h/2,w,h);x.fillStyle='#a8784a';x.beginPath();x.ellipse(-w/2-6,0,18,h/2+20,0,0,6.28);x.fill();x.beginPath();x.ellipse(w/2+6,0,18,h/2+20,0,0,6.28);x.fill();
  if(k>.8){x.globalAlpha=ss((k-.8)*5);x.font=F(800,44);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#5a2a10';lines.forEach((l,i)=>x.fillText(l,0,-h/2+60+i*70))}x.restore()}
function mandap(t){x.fillStyle='#3a1a1a';x.fillRect(-300,-300,W+600,H+600);glowAt(540,900,700,'rgba(255,170,80,.4)');x.fillStyle='#e0b030';[90,990].forEach(px=>{x.fillRect(px-20,380,40,1100)});x.fillStyle='#c8201e';x.beginPath();x.moveTo(40,400);x.quadraticCurveTo(540,240,1040,400);x.lineTo(1040,440);x.quadraticCurveTo(540,290,40,440);x.fill();
  for(let i=0;i<16;i++){const px=80+i*62;x.strokeStyle=i%2?'#f0a020':'#f8f0e0';x.lineWidth=8;x.beginPath();x.moveTo(px,410-Math.sin(i/15*Math.PI)*120);x.lineTo(px,520-Math.sin(i/15*Math.PI)*120+Math.sin(t*2+i)*6);x.stroke()}
  x.fillStyle='#6a2a1a';x.fillRect(-300,1500,W+600,600);x.fillStyle='#8a3a1a';x.fillRect(440,1460,200,50);diya(540,1450,40,t,2)}
// ---- scenes ----
function S1(lt,t){const T=R(2);kb(lt,T,1.1,1.0,540,880,540,960,()=>{nightHills(t);goldVimana(540,1260,.7,t);coinRain(t,12,-60,1300,.8);putLive(LV.s,lt,t,540,1500,640,1)});
  if(lt>R(1)-.2)scroll(820,640,300,(lt-R(1)+.2)/.5,['ऋण पत्र','आज तक जारी…']);tape(lt<R(1)?'भगवान ने लिया था कर्ज़!':'आज तक चुका रहे हैं!',540,250,66,cl(lt/.25))}
function S2(lt,t){const T=R(4)-R(2);kb(lt,T,1.0,1.1,540,960,540,880,()=>{skyV(['#0a2a1a','#1a4a3a','#3a6a4a','#c8a040']);glowAt(540,800,700,'rgba(255,210,110,.35)');for(let i=0;i<8;i++)coin(100+i*125,1380+Math.sin(i)*20,34,0);putLive(LV.k,lt,t,540,1500,600,1)});
  if(lt>R(3)-R(2))lab('धन के देवता',540,420,52,(lt-(R(3)-R(2)))/.3,'#7FE0B0');tape(lt<R(3)-R(2)?'कर्ज़ देने वाले…':'कुबेर!',540,250,lt<R(3)-R(2)?70:84,cl(lt/.25))}
function S3(lt,t){const T=R(7)-R(4);kb(lt,T,1.06,1.0,540,960,540,960,()=>{x.fillStyle='#2a1810';x.fillRect(-300,-300,W+600,H+600);glowAt(540,900,700,'rgba(255,190,90,.3)');x.fillStyle='#4a2a18';x.fillRect(-300,1380,W+600,700);
    hundi(540,1400,1.1,t);for(let i=0;i<5;i++){const k=((lt*.9+i/5)%1);coin(470+i*35,1000+k*120,18,t*5+i)}putLive(LV.m,lt,t,230,1500,520,1);putLive(LV.b,lt,t,860,1500,500,1)});
  tape(lt<R(5)-R(4)?'कहते हैं…':'भक्तों के चढ़ावे से!',540,250,70,cl(lt/.25))}
function S4(lt,t){const sw=R(8)-R(7);if(lt<sw){nightHills(t);x.fillStyle='rgba(10,10,30,.55)';x.fillRect(0,0,W,H);indiaMap(540,880,640,lt/1.0,[.49,.72],'तिरुमला');tape('आंध्र प्रदेश • तिरुमला',540,250,64,cl(lt/.25));return}
  const l=lt-sw,T=R(10)-R(8);kb(l,T,1.0,1.08,540,960,540,900,()=>{nightHills(t,1);goldVimana(300,1300,.55,t);putLive(LV.sn,l,t,700,1500,620,1)});
  tape(lt<R(9)-R(7)?'श्री वेंकटेश्वर मंदिर':'तिरुपति बालाजी',540,250,70,cl(l/.25))}
function S5(lt,t){const T=R(14)-R(10),sw=R(11)-R(10);kb(lt,T,1.0,1.06,540,960,540,960,()=>{hills7(t,(lt-(R(13)-R(10)))/1.2);putLive(lt<R(12)-R(10)?LV.s:LV.sn,lt,t,540,1500,600,1)});
  if(lt>R(13)-R(10))countTo(7,' पहाड़ियाँ',540,470,90,(lt-(R(13)-R(10)))/.8);tape(lt<R(12)-R(10)?'भगवान विष्णु…':'…बने श्रीनिवास',540,250,72,cl(lt/.25))}
function S6(lt,t){const T=R(16)-R(14);const k=1+.08*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);nightHills(t);putLive(LV.sq,lt,t,560,1500,640,1);x.restore();
  qmarks(lt,[[210,560,-.12],[880,600,.15]]);tape(lt<R(15)-R(14)?'सृष्टि के पालनहार को…':'कर्ज़ क्यों लेना पड़ा?',540,250,64,cl(lt/.25))}
function S7(lt,t){const T=R(18)-R(16);kb(lt,T,1.08,1.0,540,960,540,960,()=>{mandap(t);putLive(LV.sn,lt,t,320,1500,620,1);putLive(LV.p,lt,t,780,1500,560,1)});
  factCard('★','एक शाही शादी',540,560,(lt-(R(17)-R(16)))/.35,44);tape('जवाब…',540,250,74,cl(lt/.25))}
function S8(lt,t){const T=R(21)-R(18);kb(lt,T,1.0,1.08,540,960,540,920,()=>{nightHills(t,1);goldVimana(540,1300,.5,t);putLive(LV.bq,lt,t,250,1500,520,1);putLive(LV.mn,lt,t,840,1500,520,1)});
  tape(lt<R(19)-R(18)?'आपका अंदाज़ा?':'भगवान के अनोखे किस्से',540,250,lt<R(19)-R(18)?74:62,cl(lt/.25))}
function S9(lt,t){const T=R(24)-R(21),sw=R(23)-R(21);kb(lt,T,1.0,1.06,540,960,540,960,()=>{skyV(['#4a2a5a','#a85a7a','#f0b080','#f8d8a0']);x.fillStyle='#e8dcc0';x.fillRect(-300,1000,W+600,400);for(let i=0;i<6;i++){x.fillStyle='#d8c8a0';x.fillRect(40+i*190,700,40,700)}x.fillStyle='#8a4a2a';x.fillRect(-300,1380,W+600,700);
    putLive(lt<sw?LV.s:LV.sq,lt,t,300,1500,600,1);putLive(LV.ps,lt,t,790,1500,560,1)});
  lab('राजकुमारी पद्मावती',790,420,48,(lt-.5)/.35,'#FF9AC0');if(lt>sw)chip('धन नहीं था!',300,430,58,(lt-sw)/.3,'#FF6A5A','#111',-.04);tape('विवाह…',540,250,74,cl(lt/.25))}
function S10(lt,t){const T=R(26)-R(24),sw=R(25)-R(24);if(lt<sw){kb(lt,sw,1.05,1.0,540,960,540,960,()=>{skyV(['#1a1a4a','#4a4a8a','#a8a0c8','#e0d0c0']);cloudBank(t,1100,'rgba(255,255,255,.4)',6,6);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(-300,1380,W+600,700);putLive(LV.br,lt,t,280,1500,580,1);putLive(LV.sh,lt,t,800,1500,580,1)});
    tape('ब्रह्मा और शिव की सलाह',540,250,62,cl(lt/.25));return}
  const l=lt-sw;kb(l,T-sw,1.0,1.08,540,960,540,920,()=>{skyV(['#0a2a1a','#1a4a3a','#3a6a4a','#c8a040']);glowAt(540,800,700,'rgba(255,210,110,.35)');coinRain(t,14,-60,1350,.9);putLive(LV.kg,l,t,280,1500,580,1);putLive(LV.sr,l,t,800,1500,580,1)});
  factCard('₹','कुबेर से भारी कर्ज़',540,470,(l-.2)/.35,42);tape('कर्ज़ लिया गया',540,250,70,cl(l/.25))}
function S11(lt,t){const T=R(29)-R(26);kb(lt,T,1.06,1.0,540,960,540,960,()=>{nightHills(t);goldVimana(540,1260,.45,t);putLive(LV.sv,lt,t,300,1500,620,1);putLive(LV.k,lt,t,830,1500,540,1)});
  scroll(540,470,560,(lt-.3)/.5,['वचन',lt>R(27)-R(26)?'कलियुग के अंत तक':'',lt>R(28)-R(26)?'ब्याज समेत!':'']);tape('श्रीनिवास ने वचन दिया',540,250,62,cl(lt/.25))}
function S12(lt,t){const T=R(33)-R(29);kb(lt,T,1.0,1.08,540,1000,540,960,()=>{x.fillStyle='#2a1810';x.fillRect(-300,-300,W+600,H+600);glowAt(540,900,700,'rgba(255,190,90,.35)');x.fillStyle='#4a2a18';x.fillRect(-300,1380,W+600,700);
    hundi(540,1400,1.15,t);for(let i=0;i<7;i++){const k=((lt*1.1+i/7)%1);coin(440+i*32,980+k*140,18,t*5+i)}putLive(LV.mn,lt,t,220,1500,520,1);putLive(LV.b,lt,t,860,1500,500,1)});
  factCard('1','हुंडी का हर सिक्का',540,470,(lt-(R(30)-R(29)))/.35,42);factCard('2','कर्ज़ चुकाने में हाथ बँटाता',540,580,(lt-(R(31)-R(29)))/.35,40);tape('मान्यता है…',540,250,72,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{nightHills(t,1);goldVimana(540,1290,.42,t);putLive(LV.sn,9,t,300,1500,580,1);putLive(LV.p,9,t,770,1500,540,1)},{cmt:'गोविंदा',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(33)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'leak',d:.5},{at:R(4),f:S3,tr:'whip',d:.4},{at:R(7),f:S4,tr:'push',d:.5},{at:R(10),f:S5,tr:'iris2',d:.6},{at:R(14),f:S6,tr:'dip',d:.5},{at:R(16),f:S7,tr:'match',d:.5},{at:R(18),f:S8,tr:'fade',d:.5},{at:R(21),f:S9,tr:'whip',d:.4},{at:R(24),f:S10,tr:'leak',d:.6},{at:R(26),f:S11,tr:'push',d:.5},{at:R(29),f:S12,tr:'match',d:.5},{at:R(33),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'bell',.45);ev(.1,'hit',.55);ev(R(1),'boom',.5);ev(R(2)-.3,'whoosh',.4);ev(R(3),'hit',.6);ev(R(3)+.2,'shankh',.4);ev(R(4)-.3,'whoosh',.35);ev(R(6),'hit',.5);ev(R(7)-.3,'whoosh',.4);ev(R(8),'bell',.45);ev(R(9),'hit',.5);
  ev(R(10)-.3,'whoosh',.35);ev(R(11),'swell',.4);ev(R(13),'tick',.4);ev(R(14)-.3,'whoosh',.35);ev(R(15),'riser',.5);ev(R(16),'hit',.55);ev(R(17),'shankh',.45);ev(R(18)-.3,'whoosh',.35);ev(R(21)-.3,'whoosh',.4);ev(R(22),'bell',.4);ev(R(23),'hit',.55);
  ev(R(24)-.3,'whoosh',.4);ev(R(24),'swell',.4);ev(R(25),'boom',.5);ev(R(26)-.3,'whoosh',.35);ev(R(27),'hit',.5);ev(R(28),'bell',.45);ev(R(29)-.3,'whoosh',.35);ev(R(30),'tick',.4);ev(R(31),'hit',.5);outroHumanEv(R(33),{c:.5})}
