var BIGF=1,CAPY=1420;
// 02 Puri Navkalevar — trend26. PALETTE: temple-lamp amber + neem-forest night green + pattachitra red/yellow. Signature: old wooden forms glow and are replaced by new ones; neem tree with conch-chakra mark.
TONE={warm:'rgba(255,150,70,.12)',shadow:'rgba(20,40,30,.22)',k:1.05};CAPC=['#FFD24A','#FF6B5A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[34];
KEYW=['भगवान','शरीर','समाधि','पेड़','निशान','पुरी','जगन्नाथ,','बलभद्र','सुभद्रा','"नवकलेवर"।','लकड़ी','नीम','आषाढ़','शंख','चक्र','"ब्रह्म','उन्नीस','पंद्रह'];
const SEV=person({skin:'#8a5a3a',top:'bare',bottom:'dhoti',botCol:'#e8dcc0',border:'#b81e18',shawl:'#d8a020',hair:RH.short('#14100c'),mous:'#1a1410',janeu:1,prop:PROP.lamp});
const SEV2=person({skin:'#7a5034',top:'bare',bottom:'dhoti',botCol:'#d8ccb0',border:'#8a1a1a',shawl:'#b8401e',hair:RH.bald('#14100c'),beard:'#2a2420'});
const LV={};
function setup(){LV.s=LIVE(SEV,(lt,t)=>idle({rsh:.35,rel:-1.5,lsh:.1,head:-.08,lhip:.08*Math.sin(t*3.2),rhip:-.08*Math.sin(t*3.2)},t,1,.6));
  LV.s2=LIVE(SEV2,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.8)),t,2,.6));LV.s3=LIVE(SEV,(lt,t)=>idle({rsh:.35,rel:-1.5,head:.05},t,3,.6))}
// ---- original respectful wooden forms (drawn in code) ----
function idol(cx,by,h,face,eye,o={}){const a=o.a??1;if(a<=0)return;x.save();x.globalAlpha=a;x.translate(cx,by);const s=h/600;x.scale(s,s);
  if(o.glow)glowAt(0,-330,420,'rgba(255,200,110,'+(.5*o.glow)+')');
  // cloth (lower body)
  x.fillStyle=o.cloth||'#e8b020';x.beginPath();x.moveTo(-120,0);x.lineTo(-100,-250);x.lineTo(100,-250);x.lineTo(120,0);x.closePath();x.fill();x.fillStyle=o.band||'#b81e18';for(let i=0;i<3;i++)x.fillRect(-112+i*4,-40-i*70,224-i*8,16);
  // arms (short, forward)
  x.fillStyle=face;rr(-200,-300,90,46,20);x.fill();rr(110,-300,90,46,20);x.fill();
  // head block
  x.fillStyle=face;rr(-150,-560,300,320,120);x.fill();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=4;rr(-150,-560,300,320,120);x.stroke();
  // eyes
  const ey=-440;if(eye==='round'){for(const sx of[-62,62]){x.fillStyle='#fff';x.beginPath();x.arc(sx,ey,46,0,6.28);x.fill();x.strokeStyle='#c0201a';x.lineWidth=8;x.stroke();x.fillStyle='#111';x.beginPath();x.arc(sx,ey,20,0,6.28);x.fill()}}
  else{for(const sx of[-58,58]){x.fillStyle='#fff';x.beginPath();x.ellipse(sx,ey,eye==='small'?30:40,22,0,0,6.28);x.fill();x.strokeStyle='#c0201a';x.lineWidth=6;x.stroke();x.fillStyle='#111';x.beginPath();x.arc(sx,ey,14,0,6.28);x.fill()}}
  x.strokeStyle='#c0201a';x.lineWidth=9;x.beginPath();x.arc(0,-360,60,.15*Math.PI,.85*Math.PI);x.stroke();x.fillStyle='#e8a020';x.beginPath();x.moveTo(0,-520);x.lineTo(-14,-480);x.lineTo(14,-480);x.closePath();x.fill();
  // crown
  x.fillStyle='#d4a017';x.beginPath();x.moveTo(-130,-560);for(let i=0;i<=6;i++)x.lineTo(-130+i*43.3,-560-(i%2?70:110));x.lineTo(130,-560);x.closePath();x.fill();x.fillStyle='#b0182a';x.beginPath();x.arc(0,-640,14,0,6.28);x.fill();
  x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(0,6,150,18,0,0,6.28);x.fill();x.restore()}
function trio(cx,by,h,o={}){const g=o.glow||0;idol(cx-h*.62,by,h*.92,'#f2eee4','almond',{cloth:'#2a6aa8',band:'#e8b020',glow:g,a:o.a1??o.a??1});idol(cx,by,h*.72,'#f0c030','small',{cloth:'#c0201a',band:'#e8b020',glow:g,a:o.a2??o.a??1});idol(cx+h*.62,by,h,'#262a36','round',{cloth:'#e8b020',band:'#c0201a',glow:g,a:o.a3??o.a??1})}
function sanctum(t){x.fillStyle='#160c08';x.fillRect(0,0,W,H);glowAt(540,900,700,'rgba(255,170,80,.32)');x.fillStyle='#5a2a14';x.fillRect(0,1380,W,600);x.fillStyle='#7a3a18';x.fillRect(140,1300,800,90);x.fillStyle='#c9a227';x.fillRect(140,1296,800,10);
  for(const lx of[120,960]){diya(lx,1370,26,t,lx)}motes(t,26)}
function deula(cx,by,s,t,flag=1){x.save();x.translate(cx,by);x.scale(s,s);const col='#e8dcc4';const g=x.createLinearGradient(-160,0,160,0);g.addColorStop(0,'#f6eedc');g.addColorStop(1,'#b8a888');x.fillStyle=g;x.beginPath();x.moveTo(-170,0);x.bezierCurveTo(-170,-300,-120,-560,-40,-640);x.lineTo(40,-640);x.bezierCurveTo(120,-560,170,-300,170,0);x.closePath();x.fill();
  x.strokeStyle='rgba(90,70,40,.35)';x.lineWidth=3;for(let i=1;i<12;i++){const y=-i*52;const w=170-i*i*.9;x.beginPath();x.moveTo(-w,y);x.lineTo(w,y);x.stroke()}x.fillStyle='#d8c8a8';x.beginPath();x.ellipse(0,-650,70,26,0,0,6.28);x.fill();x.fillStyle='#c9a227';x.fillRect(-4,-760,8,110);
  if(flag){x.fillStyle='#d83a1a';x.beginPath();x.moveTo(4,-760);for(let i=0;i<=8;i++)x.lineTo(4+i*14,-760+Math.sin(t*5+i*.8)*8+i*3);x.lineTo(116,-720);for(let i=8;i>=0;i--)x.lineTo(4+i*14,-728+Math.sin(t*5+i*.8)*8+i*2);x.closePath();x.fill()}
  x.fillStyle='#c8b894';x.fillRect(-280,-160,560,160);x.fillStyle='#3a2414';x.beginPath();x.moveTo(-50,0);x.lineTo(-50,-100);x.quadraticCurveTo(0,-140,50,-100);x.lineTo(50,0);x.closePath();x.fill();x.restore()}
function night(t){skyV(['#060a14','#0e1a2a','#1a2a30','#22302a']);stars(t,70,800);x.fillStyle='#e8e4d0';x.beginPath();x.arc(860,300,46,0,6.28);x.fill()}
function neem(cx,by,s,mark=0,t=0){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#3a2a1e';x.beginPath();x.moveTo(-34,0);x.lineTo(-24,-420);x.lineTo(24,-420);x.lineTo(34,0);x.closePath();x.fill();
  [[-24,-380,-150,-560],[-10,-420,-60,-640],[10,-420,70,-650],[24,-380,160,-560]].forEach(([a,b,c,d])=>{x.strokeStyle='#3a2a1e';x.lineWidth=20;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()});
  for(let i=0;i<26;i++){const px=(hash(i+3)-.5)*420,py=-560-hash(i+9)*240;x.fillStyle=i%3?'#2a5a2a':'#3a6a30';x.beginPath();x.ellipse(px,py,90,60,hash(i),0,6.28);x.fill()}
  if(mark>0){x.save();x.globalAlpha=mark;x.translate(-14,-240);x.scale(1.9,1.9);x.translate(14,240);glowAt(0,-240,140,'rgba(255,220,140,.7)');x.strokeStyle='#ffe6a8';x.lineWidth=7;x.beginPath();x.arc(-14,-260,26,0,6.28);x.stroke();for(let k=0;k<8;k++){const a=k*Math.PI/4;x.beginPath();x.moveTo(-14,-260);x.lineTo(-14+Math.cos(a)*26,-260+Math.sin(a)*26);x.stroke()}
    x.beginPath();x.moveTo(6,-190);x.bezierCurveTo(40,-230,10,-260,-10,-230);x.bezierCurveTo(-24,-200,0,-180,16,-190);x.stroke();x.restore()}x.restore()}
function forest(t){night(t);for(let i=0;i<7;i++)neem(80+i*160,1240+(i%2)*40,.55+.1*(i%3),0,t);mist(t,1150,.12,'200,230,210');x.fillStyle='#16241a';x.fillRect(-100,1300,W+200,800)}
// ---- scenes ----
function S1(lt,t){const T2=R(2);kb(lt,R(3),1.1,1.0,540,980,540,1000,()=>{sanctum(t);const sw=ss((lt-T2)/.7);trio(540,1300,560,{glow:.4+.6*sw})});
  if(lt>T2){x.save();x.globalCompositeOperation='screen';x.globalAlpha=Math.sin(Math.min(1,(lt-T2)/.7)*Math.PI)*.8;glowAt(540,900,800,'rgba(255,230,170,.9)');x.restore()}
  tape(lt<R(1)?'यहाँ भगवान…':(lt<T2?'हर 12 से 19 साल में':'नया शरीर!'),540,250,70,cl(lt/.25))}
function S2(lt,t){const k=ss(lt/(R(5)-R(3)));night(t);x.fillStyle='#3a2a1c';x.fillRect(-100,1200,W+200,900);x.fillStyle='#1a100a';x.beginPath();x.ellipse(540,1290,330,70,0,0,6.28);x.fill();
  x.save();x.beginPath();x.rect(0,0,W,1290);x.clip();idol(540,1290+380*k,460,'#262a36','round',{cloth:'#9a8a6a',band:'#6a5a4a',a:1-.3*k});x.restore();x.fillStyle='#4a3424';x.beginPath();x.ellipse(540,1300,330,40,0,0,Math.PI);x.fill();
  putLive(LV.s2,lt,t,180,1470,560,1);motes(t,20,'rgba(255,200,140,');tape('पुरानी मूर्तियाँ…',540,250,70,cl(lt/.25));if(lt>R(4)-R(3))lab('मंदिर में ही समाधि (कोइली वैकुंठ)',540,420,42,(lt-(R(4)-R(3)))/.35)}
function S3(lt,t){const T6=R(6)-R(5),T7=R(7)-R(5);kb(lt,R(8)-R(5),1.0,1.15,540,1000,620,940,()=>{forest(t);neem(760,1320,.95,ss((lt-T6)/.6),t);putLive(LV.s,lt,t,300,1480,620,1)});
  tape(lt<T6?'नई मूर्ति का पेड़…':(lt<T7?'ख़ास निशान देखकर':'जंगलों में खोज'),540,250,68,cl(lt/.25));if(lt>T6)lab('शंख-चक्र का निशान',760,560,42,(lt-T6)/.35,'#FFD24A')}
function S4(lt,t){const T9=R(9)-R(8);if(lt<T9+.2){night(t);x.fillStyle='rgba(30,30,40,.4)';x.fillRect(0,0,W,H);indiaMap(540,860,620,lt/.8,[.66,.52],'पुरी • ओडिशा');tape('पुरी',540,250,82,cl(lt/.25));return}
  const l=lt-T9;kb(l,R(12)-R(9),1.0,1.08,540,1000,540,960,()=>{skyV(['#1a1a3a','#5a3a5a','#d8805a','#f0b070']);glowAt(540,700,500,'rgba(255,180,100,.4)');deula(540,1180,1.0,t);x.fillStyle='#6a4a30';x.fillRect(-100,1180,W+200,900);
    trio(540,1520,520,{a1:ss((l-(R(10)-R(9)))/.4),a2:ss((l-(R(10)-R(9))-.8)/.4),a3:ss(l/.4)})});
  tape(l<R(11)-R(9)?'जगन्नाथ • बलभद्र • सुभद्रा':'"नवकलेवर"',540,250,64,cl(l/.25))}
function S5(lt,t){const kk=1+.06*ss(lt/5);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);sanctum(t);trio(540,1300,500,{glow:.3});x.restore();qmarks(lt,[[220,640,-.2],[860,620,.15]]);
  tape('शरीर क्यों बदलता है?',540,250,70,cl(lt/.25));if(lt>R(14)-R(12))lab('जवाब: लकड़ी में…',540,420,48,(lt-(R(14)-R(12)))/.35,'#FFD24A')}
function S6(lt,t){kb(lt,R(19)-R(16),1.05,1.0,540,980,540,1000,()=>{skyV(['#2a1a3a','#7a3a4a','#d8805a','#f0c08a']);deula(540,1200,.95,t);x.fillStyle='#7a5434';x.fillRect(-100,1200,W+200,900);putLive(LV.s2,lt+3,t,300,1490,560,1);putLive(LV.s3,lt,t,780,1490,580,1)})}
function S7(lt,t){x.fillStyle='#1c120c';x.fillRect(0,0,W,H);glowAt(540,800,600,'rgba(255,190,110,.3)');const T20=R(20)-R(19),T22=R(22)-R(19);
  x.save();x.translate(540,780);const sc=1+.05*ss(lt/5);x.scale(sc,sc);const cr=ss((lt-T22)/1.2);
  x.fillStyle='#b88a5a';x.beginPath();x.ellipse(0,0,250,250,0,0,6.28);x.fill();for(let r=1;r<10;r++){x.strokeStyle='rgba(90,50,20,.45)';x.lineWidth=4;x.beginPath();x.ellipse(0,0,250-r*24,250-r*24,0,0,6.28);x.stroke()}
  if(cr>0){x.strokeStyle='#2a160a';x.lineWidth=8;x.beginPath();x.moveTo(-20,-250*cr);x.lineTo(10,-120*cr);x.lineTo(-10,20*cr);x.stroke();x.beginPath();x.moveTo(180*cr,140*cr);x.lineTo(60,60);x.stroke()}x.restore();
  if(lt<T20){x.save();x.globalAlpha=ss(lt/.3);x.strokeStyle='#E23B3B';x.lineWidth=12;x.beginPath();x.moveTo(380,620);x.lineTo(700,940);x.stroke();x.restore()}
  tape(lt<T20?'पत्थर नहीं…':'नीम की लकड़ी!',540,250,72,cl(lt/.25));factCard('1','मूर्ति = नीम की लकड़ी',540,1130,(lt-T20)/.4,40);factCard('2','समय के साथ पुरानी',540,1250,(lt-T22)/.4,40)}
function S8(lt,t){x.fillStyle='#14100c';x.fillRect(0,0,W,H);glowAt(540,800,600,'rgba(255,200,120,.25)');const n=13,rot=lt*.12;const hl=ss((lt-.6)/.6);
  const names=['चैत्र','वैशाख','ज्येष्ठ','आषाढ़','आषाढ़*','श्रावण','भाद्रपद','आश्विन','कार्तिक','मार्गशीर्ष','पौष','माघ','फाल्गुन'];
  x.save();x.translate(540,820);x.rotate(rot);for(let i=0;i<n;i++){const a0=i/n*6.283,a1=(i+1)/n*6.283;const hot=(i===3||i===4);x.fillStyle=hot?(i===4?'rgba(255,170,60,'+(.4+.6*hl)+')':'#c8902a'):(i%2?'#3a2c20':'#4a382a');x.beginPath();x.moveTo(0,0);x.arc(0,0,360,a0,a1);x.closePath();x.fill();x.strokeStyle='#1a120c';x.lineWidth=4;x.stroke();
    x.save();x.rotate((a0+a1)/2);x.translate(255,0);x.rotate(-((a0+a1)/2+rot));x.font=F(800,28);x.fillStyle=hot?'#111':'#e8dcc0';x.textAlign='center';x.textBaseline='middle';x.fillText(names[i].replace('*',''),0,0);x.restore()}x.restore();
  x.fillStyle='#1c120c';x.beginPath();x.arc(540,820,120,0,6.28);x.fill();x.font=F(800,40);x.fillStyle='#FFD24A';x.textAlign='center';x.textBaseline='middle';x.fillText('13 महीने',540,820);
  tape('अधिक मास वाला आषाढ़',540,250,64,cl(lt/.25));if(lt>R(24)-R(23))lab('तभी नई मूर्तियाँ',540,1260,46,(lt-(R(24)-R(23)))/.35,'#FFD24A')}
function S9(lt,t){kb(lt,R(27)-R(25),1.25,1.05,540,700,540,900,()=>{forest(t);neem(540,1340,1.25,ss((lt-.4)/.6),t);putLive(LV.s,lt,t,880,1480,560,1)});tape('जगन्नाथ जी का नीम',540,250,66,cl(lt/.25));if(lt>R(26)-R(25))lab('शंख और चक्र जैसा निशान',540,420,44,(lt-(R(26)-R(25)))/.35,'#FFD24A')}
function S10(lt,t){kb(lt,R(31)-R(27),1.0,1.12,540,980,540,900,()=>{night(t);deula(540,1220,1.0,t);x.fillStyle='#1e1a14';x.fillRect(-100,1220,W+200,900);glowAt(540,1150,220,'rgba(255,190,90,'+(.35+.15*Math.sin(t*3))+')');
    for(const [px,i] of[[200,0],[880,1]])putLive(i?LV.s3:LV.s,lt+i,t,px,1490,560,1)});tape(lt<R(28)-R(27)?'कहते हैं…':(lt<R(30)-R(27)?'आधी रात, गुप्त रूप से':'"ब्रह्म पदार्थ"'),540,250,66,cl(lt/.25));if(lt>R(29)-R(27))lab('बंद दरवाज़ों के पीछे',540,420,44,(lt-(R(29)-R(27)))/.35)}
function S11(lt,t){x.fillStyle='#16100c';x.fillRect(0,0,W,H);glowAt(540,820,600,'rgba(255,190,110,.28)');const T32=R(32)-R(31),T33=R(33)-R(31);const p=ss((lt-T33)/1.2);
  x.strokeStyle='rgba(240,225,195,.6)';x.lineWidth=6;x.beginPath();x.moveTo(160,860);x.lineTo(920,860);x.stroke();x.strokeStyle=CAPC[0];x.lineWidth=10;x.beginPath();x.moveTo(200,860);x.lineTo(200+680*p,860);x.stroke();
  if(lt>T32){x.fillStyle='#F7EBD3';x.beginPath();x.arc(200,860,18,0,6.28);x.fill();x.font=F(800,70);x.textAlign='center';x.fillText('1996',200,780)}
  if(lt>T33){x.fillStyle=CAPC[0];x.beginPath();x.arc(880,860,18,0,6.28);x.fill();x.font=F(800,70);x.textAlign='center';x.fillStyle=CAPC[0];x.fillText('2015',880,780)}
  countTo(19,' साल',540,1000,96,(lt-T33)/1.2);trio(540,1330,300,{a:ss((lt-T33-.6)/.5)});tape('पिछला नवकलेवर',540,250,70,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{skyV(['#1a1a3a','#5a3a5a','#d8805a','#f0b070']);deula(540,1080,.6,t,0);x.fillStyle='#6a4a30';x.fillRect(-100,1080,W+200,900);trio(540,1400,600,{glow:.5})},{cmt:'जय जगन्नाथ',c:.4,s:1.8,loop:S1,end:TOTAL+.9-R(34)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'dip',d:.5},{at:R(5),f:S3,tr:'whip',d:.4},{at:R(8),f:S4,tr:'match',d:.5},{at:R(12),f:S5,tr:'leak',d:.5},{at:R(16),f:S6,tr:'push',d:.5},{at:R(19),f:S7,tr:'iris2',d:.6},{at:R(23),f:S8,tr:'whip',d:.4},{at:R(25),f:S9,tr:'fade',d:.5},{at:R(27),f:S10,tr:'dip',d:.6},{at:R(31),f:S11,tr:'match',d:.5},{at:R(34),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'drone',.5);ev(0,'bell',.45);ev(.1,'hit',.6);ev(R(1),'hit',.5);ev(R(2),'boom',.6);ev(R(2)+.1,'shankh',.4);ev(R(3)-.3,'whoosh',.4);ev(R(4),'rumble',.45);ev(R(5)-.2,'whoosh',.4);ev(R(5),'wind',.4);ev(R(6),'hit',.55);
  ev(R(8)-.3,'whoosh',.4);ev(R(9),'bell',.4);ev(R(11),'hit',.6);ev(R(12)-.3,'whoosh',.35);ev(R(13),'riser',.6);ev(R(14),'hit',.5);ev(R(16)-.3,'whoosh',.3);ev(R(19),'hit',.5);ev(R(20),'stone',.4);ev(R(22),'rumble',.3);ev(R(23)-.2,'whoosh',.4);ev(R(24),'tick',.4);
  ev(R(25),'wind',.35);ev(R(26),'hit',.45);ev(R(27)-.3,'whoosh',.3);ev(R(28),'drone',.5);ev(R(30),'bell',.35);ev(R(31)-.3,'whoosh',.4);ev(R(32),'tick',.4);ev(R(33),'boom',.55);outroHumanEv(R(34),{c:.4})}
