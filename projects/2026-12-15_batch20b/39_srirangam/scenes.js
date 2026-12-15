var BIGF=1,CAPY=1420;
// 39 Srirangam — Paramapada Vasal (door to Vaikuntha) opens only on Vaikuntha Ekadashi — trend26. PALETTE: temple gold + Vishnu sky-blue + vermilion/kolam white on night indigo. Signature: the golden door that opens with a flood of light; it bookends hook, payoff and loop.
TONE={warm:'rgba(255,190,90,.12)',shadow:'rgba(20,20,70,.22)',k:1};CAPC=['#FFD54A','#7FC8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[16],OUTRO=P[27];
KEYW=['दरवाज़ा,','एक','दिन','स्वर्ग','द्वार।','सवारी','श्रीरंगम','इक्कीस','गोपुरम','असुरों','मधु','कैटभ','वेद','विष्णु','उत्तर','वैकुंठ','एकादशी।'];
const VISH=person({skin:'#3f6ab0',top:'bare',bottom:'dhoti',botCol:'#f0b820',border:'#b81e18',crown:mukut('#e0b020','#1a6a8a'),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4f0e0',u:95});
const BRAHMA=person({skin:'#d8a070',top:'bare',bottom:'dhoti',botCol:'#c8381e',border:'#e0b020',crown:mukut('#e0b020','#c0392b'),beard:'#f0ece4',mous:'#f0ece4',hair:RH.short('#e8e4dc'),necklace:'#d4a017',janeu:1,tilak:'#f4f0e0'});
const ASU1=person({skin:'#3a3440',top:'bare',bottom:'dhoti',botCol:'#5a1a2a',border:'#c9a227',crown:turban('#7a1a1a'),mous:'#0a0808',beard:'#0a0808',hair:RH.short('#0a0808'),armband:'#c9a227',build:1.15});
const ASU2=person({skin:'#5a3a30',top:'bare',bottom:'dhoti',botCol:'#2a2a5a',border:'#c9a227',crown:turban('#2a1a40'),mous:'#0a0808',hair:RH.short('#0a0808'),armband:'#c9a227',build:1.1});
const BHAK=person({female:1,skin:'#9a6a44',top:'blouse',topCol:'#2a7a3a',bottom:'saree',botCol:'#d8382a',border:'#f0c020',pallu:'#d8382a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',garland:1});
const BHAK2=person({skin:'#8a5e3c',top:'bare',bottom:'dhoti',botCol:'#f4ecd8',border:'#c9a227',hair:RH.short('#0e0a08'),tilak:'#f4f0e0',janeu:1,shawl:'#d8a020'});
const LV={};
function setup(){LV.v=LIVE(VISH,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.7)),t,1,.5));LV.vg=LIVE(VISH,(lt,t)=>idle(smoothPose({},{rsh:2.3,rel:.3,lsh:.3,lel:-1.4,head:-.05},ss((lt-.2)/.4)),t,2,.5));
  LV.br=LIVE(BRAHMA,(lt,t)=>idle({lsh:.5,lel:-1.6,rsh:.5,rel:-1.6,head:.05},t,3,.5));LV.a1=LIVE(ASU1,(lt,t)=>idle(smoothPose({},{rsh:1.4,rel:-.3,lsh:.6,lel:-1.2,head:-.1},ss((lt-.2)/.4)),t,4,.6));
  LV.a2=LIVE(ASU2,(lt,t)=>idle(smoothPose({},{rsh:.4,rel:-1.8,lsh:1.2,lel:.2,head:.1},ss((lt-.3)/.4)),t,5,.6));
  LV.a1n=LIVE(ASU1,(lt,t)=>idle(POSE.namaste,t,6,.5));LV.a2n=LIVE(ASU2,(lt,t)=>idle(POSE.namaste,t,7,.5));
  LV.b=LIVE(BHAK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,8,.6));LV.bq=LIVE(BHAK,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,9,.6));
  LV.m=LIVE(BHAK2,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.5)/.6)),t,10,.6));LV.mc=LIVE(BHAK2,(lt,t)=>idle({rsh:2.3,rel:.4,lsh:.2,head:-.05},t,11,.6))}
// ---- world ----
function nightSky(t,dawn){skyV(dawn?['#1a1a4a','#5a3a7a','#d8785a','#f8c880']:['#0a0a2a','#1a1a4a','#3a2a5a','#5a3a5a']);if(!dawn)stars&&0;for(let i=0;i<40;i++){x.fillStyle='rgba(255,255,230,'+(.3+.4*Math.sin(t*2+i))+')';x.fillRect(hash(i)*W,hash(i+9)*700,3,3)}}
function gopuram(cx,by,s,col='#d8b878',t=0){x.save();x.translate(cx,by);x.scale(s,s);const tiers=9;for(let i=0;i<tiers;i++){const w=300-i*26,h=58,y=-140-i*h;x.fillStyle=shd(col,-.05*(i%2));x.fillRect(-w/2,y-h,w,h);
    x.fillStyle=shd(col,-.3);for(let k=0;k<6;k++){x.fillRect(-w/2+12+k*(w-24)/6,y-h+10,(w-24)/6-12,h-20)}x.fillStyle=['#c0392b','#2a7a4a','#2a5aa8','#e0b020'][i%4];for(let k=0;k<5;k++){x.beginPath();x.arc(-w/2+30+k*(w-60)/4,y-h+30,6,0,6.28);x.fill()}}
  const top=-140-tiers*58;x.fillStyle=shd(col,.1);x.beginPath();x.ellipse(0,top,90,38,0,Math.PI,0);x.fill();x.fillStyle='#e0b020';for(let k=-2;k<=2;k++){x.fillRect(k*34-4,top-70,8,40);x.beginPath();x.arc(k*34,top-74,9,0,6.28);x.fill()}
  x.fillStyle=shd(col,-.15);x.fillRect(-170,-140,340,140);x.fillStyle='#2a1810';x.beginPath();x.moveTo(-60,0);x.lineTo(-60,-100);x.quadraticCurveTo(0,-150,60,-100);x.lineTo(60,0);x.closePath();x.fill();x.restore()}
function door(cx,by,s,open,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#8a6a3a';x.fillRect(-300,-760,600,760);x.fillStyle='#c9a227';x.fillRect(-310,-780,620,30);
  for(let i=0;i<5;i++){x.fillStyle=['#c0392b','#2a7a4a','#e0b020','#2a5aa8','#c0392b'][i];x.beginPath();x.arc(-240+i*120,-800,18,0,6.28);x.fill()}
  const aw=220,ah=620;x.save();x.beginPath();x.moveTo(-aw,0);x.lineTo(-aw,-ah+160);x.quadraticCurveTo(0,-ah-60,aw,-ah+160);x.lineTo(aw,0);x.closePath();x.clip();
  const g=x.createRadialGradient(0,-260,10,0,-260,520);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(1,'rgba(255,190,80,.9)');x.fillStyle=g;x.fillRect(-aw,-ah-80,aw*2,ah+80);
  for(let i=0;i<12;i++){x.save();x.globalAlpha=.25*open;x.rotate((i-6)*.12+Math.sin(t+i)*.02);x.fillStyle='#fff';x.fillRect(-6,-700,12,700);x.restore()}
  const o=open*aw*.95;[-1,1].forEach(sd=>{x.save();x.translate(sd*aw,0);x.scale(1-open*.85,1);x.fillStyle='#6a3a1a';x.fillRect(sd>0?-aw:0,-ah-40,aw,ah+40);x.fillStyle='#e0b020';for(let r=0;r<9;r++)for(let k=0;k<3;k++){x.beginPath();x.arc((sd>0?-aw:0)+40+k*70,-ah+120+r*60,9,0,6.28);x.fill()}x.restore()});x.restore();
  x.strokeStyle='#c9a227';x.lineWidth=16;x.beginPath();x.moveTo(-aw,0);x.lineTo(-aw,-ah+160);x.quadraticCurveTo(0,-ah-60,aw,-ah+160);x.lineTo(aw,0);x.stroke();x.restore();
  if(open>.1){x.save();x.globalAlpha=open;glowAt(cx,by-260*s,520*s,'rgba(255,230,160,.6)');x.restore()}}
function templeFloor(col='#6a4a30'){x.fillStyle=col;x.fillRect(-300,1360,W+600,900);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=3;for(let i=0;i<9;i++){x.beginPath();x.arc(80+i*120,1480,26,0,6.28);x.stroke();x.beginPath();x.moveTo(80+i*120-40,1480);x.lineTo(80+i*120+40,1480);x.stroke()}}
function palki(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#c9a227';x.fillRect(-260,-40,520,40);x.fillStyle='#8a1a2a';x.fillRect(-220,-60,440,24);x.strokeStyle='#c9a227';x.lineWidth=10;x.beginPath();x.moveTo(-210,-60);x.lineTo(-210,-520);x.moveTo(210,-60);x.lineTo(210,-520);x.stroke();
  x.fillStyle='#c0392b';x.beginPath();x.moveTo(-250,-520);x.quadraticCurveTo(0,-640,250,-520);x.closePath();x.fill();for(let i=0;i<9;i++){x.fillStyle=i%2?'#f0f0e0':'#e8a020';x.beginPath();x.arc(-200+i*50,-510+Math.sin(t*3+i)*4,10,0,6.28);x.fill()}x.restore()}
function shesh(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#3a6a5a';for(let i=0;i<3;i++){x.beginPath();x.ellipse(0,-30-i*50,260-i*40,46,0,0,6.28);x.fill()}x.fillStyle='#4a8a70';for(let i=0;i<5;i++){const a=(i-2)*.35;x.save();x.rotate(a);x.beginPath();x.ellipse(0,-640,58,90,0,0,6.28);x.fill();x.fillStyle='#e0d080';x.beginPath();x.arc(-14,-670,5,0,6.28);x.arc(14,-670,5,0,6.28);x.fill();x.fillStyle='#4a8a70';x.restore()}
  x.fillStyle='#3a6a5a';x.fillRect(-40,-620,80,460);x.restore()}
function veda(cx,cy,s,a=1){x.save();x.globalAlpha=a;x.translate(cx,cy);x.scale(s,s);x.fillStyle='#e8c870';x.fillRect(-70,-30,140,60);x.fillStyle='#a8742a';x.fillRect(-74,-34,148,10);x.fillRect(-74,24,148,10);x.strokeStyle='#7a5418';x.lineWidth=2;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-60,-14+i*10);x.lineTo(60,-14+i*10);x.stroke()}glowAt(0,0,120,'rgba(255,230,140,.4)');x.restore()}
function chakra(cx,cy,r,t,a=1){x.save();x.globalAlpha=a;x.translate(cx,cy);x.rotate(t*6);glowAt(0,0,r*2,'rgba(255,220,120,.5)');x.strokeStyle='#ffd54a';x.lineWidth=8;x.beginPath();x.arc(0,0,r,0,6.28);x.stroke();for(let i=0;i<12;i++){x.rotate(6.28/12);x.beginPath();x.moveTo(0,0);x.lineTo(r,0);x.stroke();x.beginPath();x.moveTo(r,0);x.lineTo(r+16,-8);x.lineTo(r+16,8);x.closePath();x.fillStyle='#ffd54a';x.fill()}x.restore()}
function crowd(t,y=1300,n=14){for(let i=0;i<n;i++){const px=hash(i+3)*W,s=.8+hash(i)*.4;x.fillStyle=['#c0392b','#e0a020','#2a7a4a','#f0ece0','#7a2a6a'][i%5];x.beginPath();x.ellipse(px,y+Math.sin(t*2+i)*3,40*s,70*s,0,0,6.28);x.fill();x.fillStyle='#5a3a24';x.beginPath();x.arc(px,y-80*s+Math.sin(t*2+i)*3,22*s,0,6.28);x.fill()}}
// ---- scenes ----
function S1(lt,t){const T=R(2),o=ss((lt-R(1)-.3)/1.2)*.6;kb(lt,T,1.12,1.0,540,900,540,960,()=>{nightSky(t,0);door(540,1380,1.0,o,t);templeFloor();putLive(LV.bq,lt,t,230,1500,560,1)});
  lab('साल में सिर्फ़ 1 दिन',540,420,56,(lt-R(1))/.35,'#FFD54A');tape(lt<R(1)?'ये दरवाज़ा…':'सिर्फ़ एक दिन!',540,250,72,cl(lt/.25))}
function S2(lt,t){const T=R(4)-R(2);kb(lt,T,1.0,1.1,540,900,540,820,()=>{nightSky(t,1);door(540,1380,1.0,.6+.4*ss(lt/T),t);templeFloor();putLive(LV.b,lt,t,240,1500,560,1);putLive(LV.m,lt,t,840,1500,580,1)});
  tape(lt<R(3)-R(2)?'लोग कहते हैं…':'स्वर्ग का द्वार!',540,250,74,cl(lt/.25))}
function S3(lt,t){const T=R(7)-R(4),u=ss(lt/T);kb(lt,T,1.04,1.0,540,980,540,1000,()=>{nightSky(t,1);door(540,1380,.95,1,t);templeFloor();crowd(t,1330,10);
  x.save();x.translate(0,(1-u)*-30);palki(540,1360,1.25,t);putLive(LV.v,lt,t,540,1310,600,1);x.restore();putLive(LV.m,lt,t,180,1500,560,1);putLive(LV.mc,lt,t,900,1500,560,1)});
  tape(lt<R(5)-R(4)?'उस सुबह…':(lt<R(6)-R(4)?'भगवान की सवारी':'इसी द्वार से!'),540,250,70,cl(lt/.25))}
function S4(lt,t){const T=R(9)-R(7);x.fillStyle='#0a0a20';x.fillRect(0,0,W,H);
  if(lt<1.4){nightSky(t,1);x.fillStyle='rgba(10,10,30,.5)';x.fillRect(0,0,W,H);indiaMap(540,860,620,lt/.8,[.42,.86],'श्रीरंगम • तमिलनाडु');tape('श्रीरंगम',540,250,80,cl(lt/.25))}
  else{const l=lt-1.4;kb(l,T,1.15,1.0,540,1000,540,1000,()=>{nightSky(t,1);for(let i=0;i<7;i++)gopuram(120+i*140,1300-(i%2)*20,.32+(i==3?.18:0)+(i%2)*.05,'#d8b878',t);templeFloor('#7a5a3a');putLive(LV.b,l,t,780,1500,520,1)});
    countTo(21,' गोपुरम',540,470,96,l/.8,'#FFD54A');tape('इक्कीस गोपुरम!',540,250,72,cl(l/.25))}}
function S5(lt,t){const T=R(11)-R(9);kb(lt,T,1.0,1.1,540,820,540,740,()=>{nightSky(t,0);door(540,1380,1.0,0,t);templeFloor();putLive(LV.bq,lt,t,560,1500,700,1)});
  x.save();x.font=F(900,140);x.textAlign='center';x.fillStyle='#FFD54A';x.globalAlpha=ss((lt-.3)/.4);x.fillText('?',880+Math.sin(t*3)*8,640);x.restore();tape(lt<R(10)-R(9)?'ये दरवाज़ा…':'उसी दिन क्यों?',540,250,72,cl(lt/.25))}
function S6(lt,t){const T=R(16)-R(11);kb(lt,T,1.0,1.06,540,960,540,1000,()=>{x.fillStyle='#14081a';x.fillRect(-300,-300,W+600,H+600);glowAt(540,700,600,'rgba(200,40,60,.25)');x.fillStyle='#2a1420';x.fillRect(-300,1360,W+600,900);putLive(LV.a1,lt,t,300,1500,640,1);putLive(LV.a2,lt,t,780,1500,620,1)});
  tape(lt<R(13)-R(11)?'दो असुरों की माँग…':'कथा पता है? 👇',540,250,68,cl(lt/.25));if(lt>R(12)-R(11))lab('मधु • कैटभ',540,430,58,(lt-(R(12)-R(11)))/.35,'#FF7A6A')}
function S7(lt,t){const T=R(18)-R(16),u=ss((lt-(R(17)-R(16))-.6)/1.0);kb(lt,T,1.06,1.0,540,1000,540,1000,()=>{skyV(['#2a3a7a','#6a6aa8','#d8b8c8','#f0d8b0']);cloudBank(t,1100,'rgba(255,255,255,.4)',7,4);
  x.fillStyle='#d86a8a';for(let i=0;i<8;i++){x.save();x.translate(300,1380);x.rotate((i-3.5)*.3);x.beginPath();x.ellipse(0,-70,40,90,0,0,6.28);x.fill();x.restore()}putLive(LV.br,lt,t,300,1360,600,1);
  putLive(LV.a1,lt,t,800,1500,640,1);veda(380+420*u,900-120*Math.sin(u*3.14),1.2,1)});tape(lt<R(17)-R(16)?'कहते हैं…':'ब्रह्मा जी से वेद छीन लिए!',540,250,62,cl(lt/.25))}
function S8(lt,t){const T=R(22)-R(18),d=R(19)-R(18);kb(lt,T,1.0,1.08,540,980,540,960,()=>{skyV(['#0a1a4a','#1a3a8a','#4a7ac8','#a8c8f0']);{const g=x.createLinearGradient(0,1250,0,H);g.addColorStop(0,'#bfe0f0');g.addColorStop(1,'#5a8ac0');x.fillStyle=g;x.fillRect(-300,1250,W+600,H);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=4;for(let i=0;i<8;i++){x.beginPath();for(let k=0;k<=12;k++)x.lineTo(k*100-50,1320+i*80+Math.sin(k+t*2+i)*8);x.stroke()}}shesh(540,1380,1.8,t);glowAt(540,700,500,'rgba(127,200,255,.4)');
  if(lt<d+.4){putLive(LV.a1,lt,t,170,1360,520,1-ss((lt-d)/.4));putLive(LV.a2,lt,t,920,1360,500,1-ss((lt-d)/.4));putLive(LV.vg,lt,t,540,1379,1150,1);chakra(820,520,70,t,ss(lt/.4))}
  else{const l=lt-d;putLive(LV.a1n,l,t,150,1360,520,ss(l/.4));putLive(LV.a2n,l,t,930,1360,500,ss(l/.4));putLive(LV.v,l,t,540,1379,1150,1)}});
  if(lt>R(20)-R(18))lab('उत्तर का द्वार ⬆',540,430,52,(lt-(R(20)-R(18)))/.35,'#FFD54A');tape(lt<d?'विष्णु जी ने हराया':(lt<R(21)-R(18)?'फिर भी…':'अपना धाम दे दिया!'),540,250,66,cl(lt/.25))}
function S9(lt,t){const T=R(25)-R(22);kb(lt,T,1.08,1.0,540,960,540,1000,()=>{nightSky(t,1);door(540,1380,.9,1,t);templeFloor();putLive(LV.a1n,lt,t,190,1500,560,1);putLive(LV.b,lt,t,600,1500,520,1);putLive(LV.m,lt,t,880,1500,540,1)});
  tape(lt<R(23)-R(22)?'असुरों ने माँगा…':'इस द्वार से दर्शन = कृपा',540,250,62,cl(lt/.25))}
function S10(lt,t){const T=R(27)-R(25);kb(lt,T,1.0,1.06,540,1000,540,960,()=>{nightSky(t,1);gopuram(540,1300,.62,'#d8b878',t);templeFloor();for(let i=0;i<7;i++)diya(120+i*140,1400,1.0,t,i);crowd(t,1330,12);putLive(LV.b,lt,t,280,1500,540,1);putLive(LV.mc,lt,t,820,1500,540,1)});
  x.save();x.globalAlpha=ss((lt-(R(26)-R(25)))/.3);x.fillStyle='#FFD54A';rr(220,380,640,120,18);x.fill();x.font=F(900,64);x.textAlign='center';x.fillStyle='#1a1030';x.fillText('वैकुंठ एकादशी',540,462);x.restore();tape('वो दिन है…',540,250,66,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{nightSky(t,1);door(540,1380,1.0,1,t);templeFloor();putLive(LV.b,9,t,220,1500,540,1);putLive(LV.v,9,t,540,1360,480,1);putLive(LV.m,9,t,860,1500,560,1)},{cmt:'जय श्री रंगनाथ',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(27)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'leak',d:.5},{at:R(4),f:S3,tr:'push',d:.5},{at:R(7),f:S4,tr:'whip',d:.4},{at:R(9),f:S5,tr:'dip',d:.5},{at:R(11),f:S6,tr:'iris2',d:.6},{at:R(16),f:S7,tr:'fade',d:.5},{at:R(18),f:S8,tr:'whip',d:.4},{at:R(22),f:S9,tr:'match',d:.5},{at:R(25),f:S10,tr:'push',d:.5},{at:R(27),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'drone',.45);ev(.1,'hit',.6);ev(R(1),'bell',.5);ev(R(1)+.4,'stone',.4);ev(R(2)-.3,'whoosh',.4);ev(R(3),'swell',.5);ev(R(3),'shankh',.45);ev(R(4)-.3,'whoosh',.4);ev(R(5),'bell',.45);ev(R(6),'hit',.6);ev(R(7)-.2,'whoosh',.4);ev(R(8),'tick',.4);
  ev(R(9),'drone',.5);ev(R(10),'riser',.5);ev(R(11),'hit',.55);ev(R(12),'boom',.5);ev(R(16)-.3,'whoosh',.4);ev(R(17),'thunder',.4);ev(R(18)-.2,'whoosh',.45);ev(R(18),'zap',.5);ev(R(18)+.4,'boom',.55);ev(R(20),'sparkle',.45);ev(R(21),'shankh',.45);ev(R(22)-.3,'whoosh',.35);ev(R(24),'bell',.45);ev(R(25)-.3,'whoosh',.4);ev(R(26),'hit',.65);ev(R(26)+.2,'bell',.5);outroHumanEv(R(27),{c:.5})}
