var BIGF=1,CAPY=1420;
// 14 Kanyakumari coloured sand — trend26. PALETTE: three-sea turquoise + garnet red + ilmenite black + dawn coral. Signature: the beach splits into red/black/white bands on the words; the legend's wedding food scatters into the sand.
TONE={warm:'rgba(255,150,120,.10)',shadow:'rgba(10,50,70,.20)',k:1};CAPC=['#FF7A6A','#7FE3E0'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[27],OUTRO=P[37];
KEYW=['लाल','काली','सफ़ेद','रेत','शादी','कन्याकुमारी','समुद्र','देवी','शिव','नारद','मुर्गा','खाना,','गार्नेट','इल्मेनाइट','चूने','लहरें,','परतों','पहाड़ों'];
const DEVI=person({female:1,skin:'#a8714a',top:'blouse',topCol:'#a81a2a',bottom:'saree',botCol:'#c81e2a',border:'#e0b020',pallu:'#e0402a',hair:RH.bun('#0e0c10'),hairBack:RH.bunBack('#0e0c10'),necklace:'#d4a017',garland:1,bindi:1,crown:tiara(),kundal:1});
const SHIVA=person({skin:'#7a94b0',top:'bare',bottom:'dhoti',botCol:'#c89a50',border:'#7a4a1a',hair:RH.bun('#1a1410'),hairBack:RH.bunBack('#1a1410'),necklace:'#5a3a2a',armband:'#8a6a4a',tilak:'#f4f0e6',kundal:1,garland:1});
const PIL=person({skin:'#9a6a46',top:'kurta',topCol:'#f0ece0',bottom:'dhoti',botCol:'#f0ece0',hair:RH.short('#14100c'),mous:'#14100c'});
const LV={};
function setup(){LV.d=LIVE(DEVI,(lt,t)=>idle({lsh:.3,lel:-1.6,rsh:.3,rel:-1.5,head:.12},t,1,.6));LV.dn=LIVE(DEVI,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.7)),t,2,.6));
  LV.ds=LIVE(DEVI,(lt,t)=>idle(smoothPose({lsh:.3,lel:-1.6,rsh:.3,rel:-1.5},{rsh:1.6,rel:.3,lsh:1.3,lel:.2,head:-.1},ss((lt-.4)/.5)),t,3,.6));
  LV.s=LIVE(SHIVA,(lt,t)=>idle({rsh:.35,rel:-1.4,lsh:.15,lhip:.12*Math.sin(t*3.5),rhip:-.12*Math.sin(t*3.5)},t,4,.6));LV.sb=LIVE(SHIVA,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,5,.6));
  LV.p=LIVE(PIL,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,6,.6))}
// ---- world ----
function dawnSky(t,d=0){x.fillStyle='#3a5a7a';x.fillRect(-1200,-1200,W+2400,H+2400);skyV(d?['#1a2440','#4a4a7a','#d0706a','#f8c08a']:['#2a6a9a','#7ab8d0','#f0d0b0','#f8e8c8']);glowAt(560,880,440,d?'rgba(255,170,110,.55)':'rgba(255,240,200,.45)');cloudBank(t,420,'rgba(255,230,220,.2)',5,6)}
function sea(t,top=1000){const g=x.createLinearGradient(0,top,0,top+400);g.addColorStop(0,'#2a8aa0');g.addColorStop(1,'#1a5a7a');x.fillStyle=g;x.fillRect(-1200,top,W+2400,420);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=3;for(let j=0;j<7;j++){x.beginPath();for(let i=0;i<=24;i++)x.lineTo(i*50-60,top+30+j*50+Math.sin(i*.8+t*1.6+j)*6);x.stroke()}}
// beach with coloured bands; p=[red,black,white] reveal 0..1
function beach(t,p=[1,1,1],top=1380){x.fillStyle='#d8c8a8';x.fillRect(-1200,top,W+2400,2000);const cols=['#b0342a','#2a2626','#f0ece4'];
  for(let k=0;k<3;k++){if(p[k]<=0)continue;x.save();x.globalAlpha=ss(p[k]);x.fillStyle=cols[k];x.beginPath();const y0=top+40+k*120;x.moveTo(-200,y0);for(let i=0;i<=24;i++)x.lineTo(i*50-60,y0+Math.sin(i*.6+k*2)*16);for(let i=24;i>=0;i--)x.lineTo(i*50-60,y0+90+Math.sin(i*.5+k)*14);x.closePath();x.fill();
    for(let s=0;s<90;s++){x.fillStyle=k===1?'rgba(90,90,90,.6)':'rgba(0,0,0,.15)';x.fillRect(hash(s+k*99)*W,y0+10+hash(s+k*7)*70,3,3)}x.restore()}
  x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.moveTo(-200,top);for(let i=0;i<=24;i++)x.lineTo(i*50-60,top+8+Math.sin(i*.7+t*1.8)*8);x.lineTo(W+200,top);x.closePath();x.fill()}
function rooster(cx,by,s,t,crow){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#c86a2a';x.beginPath();x.ellipse(0,-60,60,44,0,0,6.28);x.fill();x.fillStyle='#2a5a3a';for(let i=0;i<5;i++){x.beginPath();x.ellipse(-55-i*6,-80-i*12,14,40,-.6-i*.15,0,6.28);x.fill()}
  x.fillStyle='#d8843a';x.beginPath();x.ellipse(40,-110-(crow?8:0),22,26,0,0,6.28);x.fill();x.fillStyle='#d01e1e';x.beginPath();x.ellipse(40,-140-(crow?8:0),14,10,0,0,6.28);x.fill();x.beginPath();x.ellipse(52,-96,6,10,0,0,6.28);x.fill();
  x.fillStyle='#e8b020';x.beginPath();x.moveTo(60,-114-(crow?8:0));x.lineTo(82,-108-(crow?14:0));x.lineTo(60,-102);x.closePath();x.fill();x.fillStyle='#111';x.beginPath();x.arc(46,-116-(crow?8:0),3.5,0,6.28);x.fill();
  x.strokeStyle='#d8a020';x.lineWidth=5;x.beginPath();x.moveTo(-10,-20);x.lineTo(-14,0);x.moveTo(12,-20);x.lineTo(16,0);x.stroke();
  if(crow){x.strokeStyle='rgba(255,240,200,.8)';x.lineWidth=4;for(let i=0;i<3;i++){const r=40+((t*120+i*40)%120);x.beginPath();x.arc(80,-110,r,-.7,.5);x.stroke()}}x.restore()}
function leafPlate(cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#3a8a3a';x.beginPath();x.ellipse(0,0,130,46,0,0,6.28);x.fill();x.strokeStyle='#5ab05a';x.lineWidth=3;x.beginPath();x.moveTo(-120,0);x.lineTo(120,0);x.stroke();
  x.fillStyle='#f4f0e6';x.beginPath();x.ellipse(-40,-6,40,16,0,0,6.28);x.fill();x.fillStyle='#c8401e';x.beginPath();x.arc(30,-8,14,0,6.28);x.fill();x.fillStyle='#2a2420';x.beginPath();x.arc(70,0,10,0,6.28);x.fill();x.restore()}
function trishul(cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle='#c8ccd6';x.lineWidth=6;x.beginPath();x.moveTo(0,0);x.lineTo(0,-260);x.stroke();x.lineWidth=5;x.beginPath();x.moveTo(-34,-300);x.quadraticCurveTo(-34,-250,0,-250);x.quadraticCurveTo(34,-250,34,-300);x.moveTo(0,-250);x.lineTo(0,-310);x.stroke();x.restore()}
function mineral(cx,cy,r,col,name,p){if(p<=0)return;x.save();x.globalAlpha=ss(p*2);const k=back(cl(p/.5));x.translate(cx,cy);x.scale(k,k);x.fillStyle='rgba(10,14,20,.75)';x.beginPath();x.arc(0,0,r+14,0,6.28);x.fill();x.strokeStyle=CAPC[1];x.lineWidth=4;x.stroke();
  for(let i=0;i<14;i++){x.fillStyle=shd(col,(hash(i)-.5)*.3);x.beginPath();const a=hash(i+3)*6.28,d=hash(i+5)*r*.7;x.moveTo(Math.cos(a)*d,Math.sin(a)*d);for(let j=0;j<6;j++){const b=j/6*6.28;x.lineTo(Math.cos(a)*d+Math.cos(b)*(12+hash(i+j)*8),Math.sin(a)*d+Math.sin(b)*(12+hash(i+j+2)*8))}x.closePath();x.fill()}x.restore();lab(name,cx,cy+r+44,38,p,'#FFE2B0')}
// ---- scenes ----
function S1(lt,t){kb(lt,R(4),1.15,1.0,540,1300,540,1250,()=>{dawnSky(t,1);sea(t);beach(t,[(lt-R(1)+.2)/.3,(lt-R(2)+.1)/.3,(lt-R(3)+.1)/.3])});
  tape(lt<R(1)?'इस किनारे की रेत…':(lt<R(2)?'लाल!':(lt<R(3)?'काली!':'सफ़ेद भी!')),540,250,72,cl(lt/.25))}
function S2(lt,t){kb(lt,R(7)-R(4),1.0,1.1,540,1300,540,1350,()=>{dawnSky(t,1);sea(t);beach(t);for(let i=0;i<5;i++)leafPlate(160+i*190,1480+(i%2)*120,.7*ss((lt-.6-i*.15)/.4))});tape(lt<R(6)-R(4)?'कहते हैं…':'शादी का खाना!',540,250,72,cl(lt/.25))}
function S3(lt,t){x.fillStyle='#1a1018';x.fillRect(0,0,W,H);glowAt(540,900,620,'rgba(255,170,110,.35)');x.save();x.strokeStyle='#c9a227';x.lineWidth=12;for(const sx of[300,780]){x.beginPath();x.moveTo(sx,1380);x.lineTo(sx,620);x.stroke()}x.fillStyle='#a81a2a';x.beginPath();x.moveTo(240,620);x.lineTo(540,470);x.lineTo(840,620);x.closePath();x.fill();
  for(let i=0;i<9;i++){x.fillStyle=i%2?'#f0a020':'#e8e0d0';x.beginPath();x.arc(320+i*55,640+Math.sin(i)*10,12,0,6.28);x.fill()}x.restore();x.fillStyle='#4a2a20';x.fillRect(0,1380,W,600);
  x.save();x.translate(540,1340);x.rotate(.1);x.strokeStyle='#f0a020';x.lineWidth=10;x.beginPath();x.ellipse(0,0,90,26,0,0,6.28);x.stroke();x.restore();tape(lt<R(8)-R(7)?'वो शादी…':'जो कभी नहीं हुई!',540,250,72,cl(lt/.25))}
function S4(lt,t){const T10=R(10)-R(9);dawnSky(t,0);x.fillStyle='rgba(10,20,30,.35)';x.fillRect(0,0,W,H);
  if(lt<T10+.4)indiaMap(540,860,620,lt/1.0,[.40,.97],'कन्याकुमारी • तमिलनाडु');
  else{const l=lt-T10-.4;const a=ss(l/.5);x.save();x.globalAlpha=a;const c=[['#2a7a9a','बंगाल की खाड़ी',800,700],['#1a4a7a','हिंद महासागर',540,1250],['#3a9aa0','अरब सागर',280,700]];
    x.fillStyle='#d8c8a8';x.beginPath();x.moveTo(380,300);x.lineTo(700,300);x.lineTo(540,900);x.closePath();x.fill();c.forEach(([col,n,cx,cy],i)=>{x.fillStyle=col;x.globalAlpha=a*.85;x.beginPath();x.arc(cx,cy,260,0,6.28);x.fill();x.globalAlpha=a;lab(n,cx,cy,38,(l-.2-i*.25)/.4)});x.restore();pinDrop(540,900,'',1)}
  tape(lt<T10?'भारत का आख़िरी छोर':'जहाँ तीन समुद्र मिलते हैं',540,250,64,cl(lt/.25))}
function S5(lt,t){const T14=R(14)-R(12),k=ss(lt/(R(16)-R(12)));dawnSky(t,1);sea(t,1040);beach(t,[0,0,0],1380);
  putLive(LV.d,lt,t,240,1500,680,1);x.save();x.translate(-k*80,0);putLive(LV.s,lt,t,820,1500,700,ss(lt/.5));trishul(1000,1770,2.3);x.restore();
  if(lt>T14){rooster(560,1770,1.5,t,lt>R(15)-R(12));lab('नारद जी',560,1480,40,(lt-T14)/.35,'#FFE2B0')}
  tape(lt<R(13)-R(12)?'देवी का विवाह शिव जी से':(lt<T14?'बारात चली…':'मुर्गे ने बाँग दी!'),540,250,62,cl(lt/.25));lab('देवी',240,560,40,lt/.4);lab('शिव जी',820,560,40,(lt-.4)/.4)}
function S6(lt,t){const T=R(17)-R(16);dawnSky(t,1);sea(t,1040);beach(t,[ss((lt-T-.8)/.8),ss((lt-T-1.0)/.8),ss((lt-T-1.2)/.8)],1380);
  x.save();x.globalAlpha=1-ss(lt/T);putLive(LV.s,lt,t,900+lt*40,1500,640,1);x.restore();putLive(LV.ds,lt-T,t,380,1500,700,1);
  if(lt>T+.3){for(let i=0;i<40;i++){const u=cl((lt-T-.3)/1.4),a=hash(i)*1.6-.3;const px=520+Math.cos(a)*u*500+i,py=1050-Math.sin(a)*u*300+u*u*500;x.fillStyle=['#b0342a','#2a2626','#f0ece4'][i%3];x.fillRect(px,Math.min(py,1480),8,8)}}
  tape(lt<T?'शिव जी लौट गए…':'खाना किनारे पर बिखरा',540,250,64,cl(lt/.25))}
function S7(lt,t){kb(lt,R(24)-R(20),1.0,1.2,540,1500,540,1560,()=>{dawnSky(t,0);sea(t,1000);beach(t,[1,1,1],1300)});qmarks(lt,[[540,820,-.1]]);
  tape('असल में… रंग क्यों?',540,250,70,cl(lt/.25));if(lt>R(22)-R(20)){const p=(lt-(R(22)-R(20)))/.35;lab('जवाब: पहाड़ों से बहकर…',540,420,46,p);ridge(1000,140,4,'rgba(90,80,70,'+(.6*ss(p))+')',0,t)}}
function S8(lt,t){kb(lt,R(27)-R(24),1.05,1.0,540,1000,540,1000,()=>{dawnSky(t,1);sea(t,1040);beach(t,[1,1,1],1380);putLive(LV.dn,lt,t,360,1500,660,1);putLive(LV.p,lt,t,760,1500,600,1)})}
function S9(lt,t){x.fillStyle='#10161c';x.fillRect(0,0,W,H);glowAt(540,900,700,'rgba(120,220,220,.12)');tape('रेत में असली खनिज',540,250,66,cl(lt/.25));
  mineral(270,760,150,'#b0342a','गार्नेट — लाल',(lt-(R(28)-R(27)))/.5);mineral(810,760,150,'#2a2626','इल्मेनाइट — काला',(lt-(R(29)-R(27)))/.5);mineral(540,1150,150,'#f0ece4','चूना — सफ़ेद (सीपियाँ)',(lt-(R(30)-R(27)))/.5)}
function S10(lt,t){const T=R(34)-R(32),u=ss(lt/T);x.fillStyle='#1a2630';x.fillRect(0,0,W,H);skyV(['#2a4a6a','#6a8aa0','#c8d8d8']);ridge(700,220,2,'#5a5248',0,t);ridge(820,150,5,'#6a6458',0,t);
  x.strokeStyle='#4a8ab0';x.lineWidth=40;x.lineCap='round';x.beginPath();x.moveTo(200,800);x.quadraticCurveTo(420,980,540,1120);x.stroke();for(let i=0;i<12;i++){const k=((lt*.5+i/12)%1);x.fillStyle=['#b0342a','#2a2626','#f0ece4'][i%3];x.beginPath();x.arc(200+340*k,800+320*k*k,6,0,6.28);x.fill()}
  sea(t,1120);x.fillStyle='#d8c8a8';x.fillRect(-100,1380,W+200,700);const s2=ss((lt-T)/1.4);['#f0ece4','#b0342a','#2a2626'].forEach((c,k)=>{x.fillStyle=c;x.globalAlpha=.25+.75*s2;x.fillRect(-100,1390+k*(30+50*s2),W+200,30+50*s2)});x.globalAlpha=1;
  factCard('1','भारी दाने नीचे',540,500,(lt-T)/.4,40);factCard('2','हल्के दाने ऊपर',540,610,(lt-T-.8)/.4,40);tape(lt<T?'नदियाँ लाती हैं दाने':'लहरें छाँटती हैं',540,250,64,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{dawnSky(t,1);sea(t,1040);beach(t,[1,1,1],1380);putLive(LV.dn,9,t,540,1500,720,1)},{cmt:'जय माँ कन्याकुमारी',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(37)})}
const SCN=[{at:0,f:S1},{at:R(4),f:S2,tr:'leak',d:.5},{at:R(7),f:S3,tr:'dip',d:.6},{at:R(9),f:S4,tr:'whip',d:.4},{at:R(12),f:S5,tr:'push',d:.5},{at:R(16),f:S6,tr:'match',d:.5},{at:R(20),f:S7,tr:'iris2',d:.6},{at:R(24),f:S8,tr:'leak',d:.5},{at:R(27),f:S9,tr:'whip',d:.4},{at:R(32),f:S10,tr:'push',d:.5},{at:R(37),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'wave',.5);ev(R(1),'hit',.55);ev(R(2),'hit',.6);ev(R(3),'hit',.7);ev(R(4)-.3,'whoosh',.4);ev(R(6),'boom',.45);ev(R(7),'bell',.4);ev(R(8),'hit',.55);ev(R(9)-.2,'whoosh',.4);ev(R(11),'wave',.5);ev(R(12)-.3,'whoosh',.35);ev(R(12),'shankh',.4);
  ev(R(15),'hit',.65);ev(R(16),'wind',.4);ev(R(18),'pop',.3);ev(R(19),'hit',.5);ev(R(20),'riser',.55);ev(R(21),'hit',.55);ev(R(24),'wave',.35);ev(R(27)-.2,'whoosh',.4);ev(R(28),'tick',.45);ev(R(29),'tick',.45);ev(R(30),'tick',.45);ev(R(32)-.3,'whoosh',.4);ev(R(33),'water',.4);ev(R(34),'wave',.45);ev(R(36),'hit',.5);outroHumanEv(R(37),{c:.5})}
