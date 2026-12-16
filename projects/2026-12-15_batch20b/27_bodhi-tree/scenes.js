var BIGF=1,CAPY=1420;
// 27 Sanchi Bodhi tree (Salamatpur) — trend26. PALETTE: peepal leaf green + monk saffron/maroon + Sanchi sandstone, soft dawn mist. Signature: heart-shaped peepal leaves drifting; a golden "lineage line" joins the three trees.
TONE={warm:'rgba(255,200,120,.10)',shadow:'rgba(20,50,40,.22)',k:1};CAPC=['#F5C542','#9BE37A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[17],OUTRO=P[33];
KEYW=['पेड़','पहरेदारी,','चौबीस','गार्ड,','जाली','बारह','लाख','पीपल।','पहरा','टहनी','बुद्ध','संघमित्रा','श्रीलंका','सबसे','साँची','वंशज','दोस्ती','हिफ़ाज़त।'];
const GUARD=person({skin:'#9a6a46',top:'kurta',topCol:'#b8a070',bottom:'pants',botCol:'#a08a5a',crown:railCap('#6a5a38'),mous:'#1a1410',hair:RH.short('#14100c'),shoe:'#1a1410'});
const GUARD2=person({skin:'#8a5a38',top:'kurta',topCol:'#b8a070',bottom:'pants',botCol:'#a08a5a',crown:railCap('#6a5a38'),hair:RH.short('#14100c'),shoe:'#1a1410'});
const BUDDHA=person({skin:'#d8a868',top:'bare',shawl:'#e0801a',bottom:'dhoti',botCol:'#e0801a',hair:RH.bun('#1a140e'),hairBack:RH.bunBack('#1a140e'),kundal:1});
const MONK=person({skin:'#a8714a',top:'bare',shawl:'#8a1a22',bottom:'dhoti',botCol:'#8a1a22',hair:RH.bald('#2a2018')});
const NUN=person({female:1,skin:'#c8946a',top:'blouse',topCol:'#d8701a',shawl:'#d8701a',bottom:'saree',botCol:'#e08a2a',border:'#a04010',hair:RH.bald('#2a2018')});
const ASHOK=person({skin:'#b07a50',top:'kurta',topCol:'#f0e0b0',bottom:'dhoti',botCol:'#e8c060',border:'#8a1a2a',crown:mukut('#d4a017','#1a6a8a'),mous:'#14100c',hair:RH.short('#14100c'),necklace:'#d4a017',shawl:'#6a1a4a'});
const LV={};
function setup(){LV.g=LIVE(GUARD,(lt,t)=>idle({rsh:.15,rel:-.2,lsh:.15,lel:-.2,head:.1*Math.sin(t*.7)},t,1,.6));LV.g2=LIVE(GUARD2,(lt,t)=>idle({rsh:.2,rel:-.3,head:-.1*Math.sin(t*.6)},t,2,.6));
  LV.gp=LIVE(GUARD,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.4)/.5)),t,3,.6));
  LV.bud=LIVE(BUDDHA,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.8)),t,4,.4));
  LV.monk=LIVE(MONK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.7)),t,5,.5));LV.monkP=LIVE(MONK,(lt,t)=>idle({rsh:.45,rel:-1.5,lsh:.45,lel:-1.5,lean:.08,head:.25},t,6,.5));
  LV.nun=LIVE(NUN,(lt,t)=>idle({lsh:.4,lel:-2.25,rsh:.4,rel:-2.25,head:-.05},t,7,.5));
  LV.ashok=LIVE(ASHOK,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.5)/.7)),t,8,.5))}
// ---- world ----
function dawn(t,o={}){skyV(o.gold?['#3a5a6a','#a8b090','#f0d090','#f8e0a8']:['#5a8a9a','#a8c8b8','#e8e8c8','#f0e0b0']);glowAt(800,560,360,'rgba(255,230,160,.5)');cloudBank(t,420,'rgba(255,255,255,.22)',5,6);mist(t,1100,.18)}
function hill(t,col='#6a8a4a'){ridge(1180,70,7,'#4a6a4a',0,t);x.fillStyle=col;x.beginPath();x.moveTo(-200,1500);x.quadraticCurveTo(540,1180,1280,1500);x.lineTo(1280,2100);x.lineTo(-200,2100);x.fill();x.fillStyle='#8aa060';x.fillRect(-200,1380,W+400,800);x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<8;i++)x.fillRect(-200,1400+i*70,W+400,3)}
function leaf(cx,cy,s,rot,col='#4a9a3a'){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.fillStyle=col;x.beginPath();x.moveTo(0,-34);x.bezierCurveTo(30,-36,34,-6,0,30);x.lineTo(0,44);x.lineTo(0,30);x.bezierCurveTo(-34,-6,-30,-36,0,-34);x.fill();x.strokeStyle='rgba(255,255,200,.35)';x.lineWidth=2;x.beginPath();x.moveTo(0,-30);x.lineTo(0,40);x.stroke();x.restore()}
function peepal(cx,by,s,t,o={}){x.save();x.translate(cx,by);x.scale(s,s);const sw=Math.sin(t*.9)*5;const g=x.createLinearGradient(-60,0,60,0);g.addColorStop(0,'#8a7a62');g.addColorStop(.5,'#6a5a46');g.addColorStop(1,'#4a3e30');x.fillStyle=g;
  x.beginPath();x.moveTo(-70,0);x.bezierCurveTo(-50,-120,-40,-260,-30,-380);x.lineTo(30,-380);x.bezierCurveTo(40,-260,50,-120,70,0);x.fill();x.strokeStyle='#5a4a38';x.lineCap='round';for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.38;x.lineWidth=22-Math.abs(i-3)*4;x.beginPath();x.moveTo(0,-360);x.quadraticCurveTo(Math.cos(a)*160,-420+Math.sin(a)*60,Math.cos(a)*(o.small?200:320)+sw,-470-Math.abs(Math.sin(a))*120);x.stroke()}
  const n=o.small?40:110,R0=o.small?220:360;for(let i=0;i<n;i++){const a=hash(i+3)*6.28,r=Math.sqrt(hash(i+9))*R0;leaf(Math.cos(a)*r*1.1+sw*(1+hash(i)),-560+Math.sin(a)*r*.62,1.2+hash(i+5)*.6,Math.sin(t*2+i)*.25+(hash(i+2)-.5),shd('#4a9a3a',(hash(i+4)-.5)*.5))}
  if(o.glow){x.save();x.globalAlpha=o.glow;glowAt(0,-560,R0*1.2,'rgba(255,220,120,.45)');x.restore()}x.restore()}
function grille(cx,by,w,h,p=1){if(p<=0)return;x.save();x.globalAlpha=ss(p);x.strokeStyle='#2a2e34';x.lineWidth=7;for(let i=0;i<=Math.round(w/40);i++){const px=cx-w/2+i*40;x.beginPath();x.moveTo(px,by);x.lineTo(px,by-h);x.stroke();x.fillStyle='#2a2e34';x.beginPath();x.moveTo(px-8,by-h);x.lineTo(px,by-h-18);x.lineTo(px+8,by-h);x.fill()}
  x.lineWidth=10;for(const yy of[by-12,by-h*.5,by-h+10]){x.beginPath();x.moveTo(cx-w/2,yy);x.lineTo(cx+w/2,yy);x.stroke()}x.restore()}
function stupa(cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#c8a478';x.fillRect(-260,-60,520,60);x.fillStyle='#d8b488';x.beginPath();x.ellipse(0,-60,230,200,0,Math.PI,0);x.fill();x.fillStyle='rgba(0,0,0,.1)';x.beginPath();x.ellipse(60,-60,170,190,0,Math.PI,0);x.fill();
  x.fillStyle='#b8946a';x.fillRect(-40,-290,80,30);x.fillRect(-5,-352,10,64);x.beginPath();x.ellipse(0,-300,40,9,0,0,6.28);x.ellipse(0,-322,30,8,0,0,6.28);x.ellipse(0,-342,20,7,0,0,6.28);x.fill();x.restore()}
function sea(t,top){river(t,top,'#3a7a9a','#1a3a5a',6);for(let i=0;i<8;i++){x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=3;const px=((i*160+t*40)%(W+200))-100;x.beginPath();x.moveTo(px,top+40+i*30);x.lineTo(px+60,top+40+i*30);x.stroke()}}
function goldPot(cx,cy,s,t){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#d4a017';x.beginPath();x.ellipse(0,0,46,40,0,0,6.28);x.fill();x.fillStyle='#e8c040';x.fillRect(-40,-44,80,14);x.strokeStyle='#5a7a2a';x.lineWidth=5;x.beginPath();x.moveTo(0,-44);x.lineTo(0,-120);x.stroke();for(let i=0;i<5;i++)leaf(Math.sin(i*1.7)*26,-80-i*12,.7,(i%2?.7:-.7)+Math.sin(t*2+i)*.1);glowAt(0,-40,140,'rgba(255,220,120,.4)');x.restore()}
function driftLeaves(t,n=8){for(let i=0;i<n;i++){const px=(hash(i)*W+t*30*(1+hash(i+3)))%(W+100)-50,py=(hash(i+5)*H+t*60)%H;leaf(px,py,1.3,t*1.5+i,'rgba(120,190,80,.75)')}}
// ---- scenes ----
function S1(lt,t){kb(lt,R(3),1.15,1.0,540,900,540,1000,()=>{dawn(t);hill(t);peepal(540,1360,1.0,t);grille(540,1380,700,330,1);putLive(LV.g,lt,t,260,1500,560,1)});driftLeaves(t,6);
  tape(lt<R(1)?'एक पेड़…':'चौबीस घंटे पहरा!',540,250,74,cl(lt/.25));if(lt>R(2)){countTo(24,' घंटे',540,440,110,(lt-R(2))/.6,'#F5C542')}}
function S2(lt,t){const T=R(7)-R(3);kb(lt,T,1.0,1.12,540,1000,540,960,()=>{dawn(t);hill(t);peepal(540,1360,.85,t);grille(540,1420,1100,520,1);putLive(LV.g,lt,t,290,1500,490,1);putLive(LV.g2,lt,t,800,1500,475,1)});
  factCard('1','चार गार्ड',380,370,lt/.35,44);factCard('2','पंद्रह फ़ुट ऊँची जाली',380,470,(lt-(R(4)-R(3)))/.35,44);if(lt>R(5)-R(3)){factCard('3','हर साल',380,570,(lt-(R(5)-R(3)))/.35,44);countTo(12,' लाख ₹',540,690,104,(lt-(R(6)-R(3)))/.7,'#F5C542')}}
function S3(lt,t){const T=R(8)-R(7);dawn(t);x.fillStyle='rgba(20,30,20,.35)';x.fillRect(0,0,W,H);
  if(lt<T+.2){indiaMap(540,860,620,lt/1.0,[.41,.47],'सलामतपुर • मध्य प्रदेश');tape('सलामतपुर की पहाड़ी',540,250,66,cl(lt/.25))}
  else{const l=lt-T;kb(l,3,1.25,1.05,540,820,540,900,()=>{dawn(t,{gold:1});hill(t);peepal(540,1360,1.05,t,{glow:.4});grille(540,1380,720,330,1)});tape('एक पीपल',540,250,80,cl(l/.25))}}
function S4(lt,t){kb(lt,R(11)-R(9),1.0,1.08,540,1000,540,940,()=>{dawn(t);hill(t);peepal(700,1360,.9,t);grille(700,1380,620,300,1);putLive(LV.gp,lt,t,300,1500,600,1)});qmarks(lt,[[700,560,-.1],[860,640,.2]]);
  tape(lt<R(10)-R(9)?'एक पेड़ पर…':'इतना पहरा क्यों?',540,250,74,cl(lt/.25))}
function S5(lt,t){const kk=1+.08*ss(lt/3);x.save();x.translate(540,900);x.scale(kk,kk);x.translate(-540,-900);x.fillStyle='#10180e';x.fillRect(0,0,W,H);glowAt(540,820,620,'rgba(255,210,120,.35)');
  x.strokeStyle='#7a5a3a';x.lineWidth=20;x.lineCap='round';x.beginPath();x.moveTo(100,1200);x.quadraticCurveTo(500,1000,980,700);x.stroke();for(let i=0;i<9;i++){const u=i/8;leaf(100+880*u,1200-500*u-20,2.6,-.6+Math.sin(t*1.5+i)*.15+(i%2?.8:-.8),shd('#5aaa3a',(i%3)*.08))}x.restore();
  tape('जवाब…',540,250,74,cl(lt/.25));if(lt>R(12)-R(11)){countTo(2300,' साल',540,440,110,(lt-(R(12)-R(11)))/.8,'#F5C542');lab('पुरानी एक टहनी',540,560,48,(lt-(R(12)-R(11))-.4)/.4)}}
function S6(lt,t){kb(lt,R(17)-R(13),1.0,1.1,540,1000,540,960,()=>{dawn(t);hill(t);peepal(540,1360,.95,t);grille(540,1380,700,330,1);putLive(LV.monk,lt,t,330,1500,600,1);putLive(LV.g2,lt,t,780,1500,560,1)});driftLeaves(t,5);
  tape(lt<R(14)-R(13)?'आपका अंदाज़ा?':(lt<R(16)-R(13)?'कमेंट में लिखिए':'जवाब आ रहा है!'),540,250,70,cl(lt/.25))}
function S7(lt,t){kb(lt,R(19)-R(17),1.1,1.0,540,900,540,980,()=>{dawn(t,{gold:1});hill(t,'#7a8a4a');peepal(540,1300,1.05,t,{glow:.6});halo(540,700,200,t);putLive(LV.bud,lt,t,540,1500,600,1)});
  tape(lt<R(18)-R(17)?'कहते हैं…':'बोधगया • बुद्ध का ज्ञान',540,250,66,cl(lt/.25))}
function S8(lt,t){kb(lt,R(21)-R(19),1.0,1.1,540,1000,500,960,()=>{dawn(t);sea(t,1150);x.fillStyle='#c8b080';x.fillRect(-200,1380,W+400,800);putLive(LV.ashok,lt,t,300,1500,580,1);putLive(LV.nun,lt,t,740,1500,560,1);
    {const [cx,f,h]=bigT(740,1500,560);goldPot(cx,f-h*.52,1.4,t)}});
  tape(lt<R(20)-R(19)?'उसकी एक टहनी…':'संघमित्रा ले गईं श्रीलंका',540,250,62,cl(lt/.25));lab('अशोक की बेटी',740,440,46,(lt-(R(20)-R(19)))/.4,'#F5C542')}
function S9(lt,t){kb(lt,R(24)-R(21),1.0,1.12,540,960,540,880,()=>{dawn(t,{gold:1});x.fillStyle='#e8e0d0';x.fillRect(-200,1330,W+400,800);peepal(540,1330,1.1,t,{glow:.5});
    x.fillStyle='#d4a017';x.fillRect(180,1240,720,18);for(let i=0;i<19;i++)x.fillRect(180+i*40,1240,8,100);putLive(LV.monk,lt,t,820,1500,540,1)});
  tape('अनुराधापुर • आज भी ज़िंदा',540,250,62,cl(lt/.25));if(lt>R(22)-R(21))lab('दुनिया का सबसे पुराना',540,430,50,(lt-(R(22)-R(21)))/.35,'#F5C542');if(lt>R(23)-R(21))lab('इंसान का लगाया पेड़!',540,530,50,(lt-(R(23)-R(21)))/.35)}
function S10(lt,t){const T=R(27)-R(24);kb(lt,T,1.0,1.1,540,1000,540,940,()=>{dawn(t);hill(t);stupa(840,1300,.7);peepal(300,1380,.55,t,{small:1});grille(300,1390,420,200,ss((lt-2)/.6));putLive(LV.monkP,lt,t,560,1500,540,1)});
  tape(lt<R(25)-R(24)?'दो हज़ार बारह…':(lt<R(26)-R(24)?'उसी का पौधा':'साँची के पास लगा!'),540,250,66,cl(lt/.25));lab('साँची स्तूप',850,1000,42,(lt-.6)/.4)}
function S11(lt,t){const T=R(30)-R(27);dawn(t,{gold:1});x.fillStyle='rgba(10,20,10,.45)';x.fillRect(0,0,W,H);hill(t);
  const pts=[[230,1150,'बोधगया'],[540,1500,'अनुराधापुर'],[850,1150,'साँची']];pts.forEach(([px,py,l],i)=>{const p=ss((lt-i*.6)/.6);if(p<=0)return;x.save();x.globalAlpha=p;peepal(px,py,.7,t,{small:1,glow:.6});x.restore();lab(l,px,py+70,38,(lt-i*.6)/.4,'#F5C542')});
  x.save();x.strokeStyle='#F5C542';x.lineWidth=7;x.setLineDash([18,12]);x.lineDashOffset=-t*40;const k=ss(lt/(T*.7));x.beginPath();x.moveTo(230,900);x.quadraticCurveTo(380,1250,540,1250);x.quadraticCurveTo(700,1250,230+620*k,900);x.stroke();x.restore();
  tape(lt<R(28)-R(27)?'यानी ये पीपल…':(lt<R(29)-R(27)?'बुद्ध वाले पेड़ का वंशज':'दो देशों की दोस्ती'),540,250,64,cl(lt/.25))}
function S12(lt,t){kb(lt,R(33)-R(30),1.12,1.0,540,880,540,1000,()=>{dawn(t);hill(t);peepal(540,1360,1.0,t);grille(540,1380,700,330,1);putLive(LV.g,lt,t,280,1500,580,1);putLive(LV.g2,lt,t,800,1500,560,1)});driftLeaves(t,6);
  tape(lt<R(31)-R(30)?'इसीलिए इतनी हिफ़ाज़त':(lt<R(32)-R(30)?'पेड़ के लिए पुलिस का पहरा':'ये पहले सुना था?'),540,250,64,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{dawn(t,{gold:1});hill(t);peepal(540,1340,1.0,t,{glow:.5});putLive(LV.bud,9,t,360,1500,600,1);putLive(LV.monk,9,t,760,1500,560,1);driftLeaves(t,6)},{cmt:'नमो बुद्धाय',c:.5,s:2.1,loop:S1,end:TOTAL+.9-R(33)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'push',d:.5},{at:R(7),f:S3,tr:'whip',d:.4},{at:R(9),f:S4,tr:'match',d:.5},{at:R(11),f:S5,tr:'iris2',d:.6},{at:R(13),f:S6,tr:'leak',d:.5},{at:R(17),f:S7,tr:'dip',d:.6},{at:R(19),f:S8,tr:'whip',d:.4},{at:R(21),f:S9,tr:'leak',d:.5},{at:R(24),f:S10,tr:'push',d:.5},{at:R(27),f:S11,tr:'match',d:.5},{at:R(30),f:S12,tr:'whip',d:.4},{at:R(33),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'wind',.4);ev(.12,'hit',.6);ev(R(2),'hit',.7);ev(R(2)+.3,'boom',.4);ev(R(3)-.3,'whoosh',.4);ev(R(3),'hit',.4);ev(R(4),'hit',.45);ev(R(6),'boom',.5);ev(R(7)-.3,'whoosh',.4);ev(R(8),'bell',.4);ev(R(9)-.3,'whoosh',.4);ev(R(10),'riser',.5);ev(R(11),'hit',.6);ev(R(12),'drone',.45);
  ev(R(13)-.3,'whoosh',.35);ev(R(17)-.3,'whoosh',.4);ev(R(17),'bell',.45);ev(R(19)-.2,'whoosh',.4);ev(R(19),'wave',.45);ev(R(21)-.3,'whoosh',.4);ev(R(22),'hit',.5);ev(R(24)-.3,'whoosh',.4);ev(R(26),'hit',.5);ev(R(27)-.3,'whoosh',.4);ev(R(29),'bell',.4);ev(R(30)-.3,'whoosh',.4);ev(R(30),'hit',.55);ev(R(31),'wind',.35);outroHumanEv(R(33),{c:.5})}
