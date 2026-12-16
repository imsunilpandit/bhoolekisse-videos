var BIGF=1,CAPY=1420;
// 29 Mangalajodi, Chilika — trend26. PALETTE: wetland teal + reed gold + dawn pink, white egrets. Signature: the same man transforms — net in hand → binoculars; sky fills with counted flocks.
TONE={warm:'rgba(255,180,160,.10)',shadow:'rgba(20,50,60,.22)',k:1};CAPC=['#FFE066','#FF9AA2'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[33];
KEYW=['शिकार','शिकारी,','पहरेदार','पाँच','लाख','चिल्का','मंगलाजोड़ी।','रखवाले','देवी','कसम','कालीजाई','गाइड','नाविक।','कमाई','सर्दी,','पक्षी'];
const HUNT=person({skin:'#7a4e30',top:'kurta',topCol:'#6a6a5a',bottom:'dhoti',botCol:'#d8ccb0',mous:'#14100c',hair:RH.short('#14100c'),prop:PROP.net});
const GUIDE=person({skin:'#7a4e30',top:'kurta',topCol:'#2a7a6a',bottom:'pants',botCol:'#3a3a40',mous:'#14100c',hair:RH.short('#14100c'),crown:railCap('#e8e0c8'),shoe:'#2a2018'});
const FRIEND=person({skin:'#8a5a38',top:'kurta',topCol:'#c8a040',bottom:'dhoti',botCol:'#e8e0c8',mous:'#14100c',hair:RH.short('#14100c')});
const TOUR=person({female:1,skin:'#d8a878',top:'kurta',topCol:'#e86a5a',bottom:'pants',botCol:'#2a3a5a',hair:RH.bun('#2a1a10'),hairBack:RH.bunBack('#2a1a10'),shoe:'#1a1a1a'});
const LV={};
function setup(){LV.h=LIVE(HUNT,(lt,t)=>idle({rsh:1.2+.2*Math.sin(t*2),rel:-.4,lsh:.4,lel:-.6,head:-.2},t,1,.6));
  LV.hDrop=LIVE(HUNT,(lt,t)=>idle(smoothPose({rsh:1.0,rel:-.4},{rsh:.1,rel:-.1,head:.15},ss((lt-.4)/.8)),t,2,.6));
  LV.g=LIVE(GUIDE,(lt,t)=>idle({rsh:.8,rel:-2.3,lsh:.8,lel:-2.3,head:-.15},t,3,.5));LV.gp=LIVE(GUIDE,(lt,t)=>idle(smoothPose({},{rsh:.15,rel:.3,lsh:.15,lel:.3,head:.1},ss((lt-.4)/.5)),t,4,.6));
  LV.gn=LIVE(GUIDE,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,5,.5));
  LV.f=[0,1,2].map(i=>LIVE(FRIEND,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3-i*.15)/.6)),t,6+i,.5)));LV.fl=LIVE(FRIEND,(lt,t)=>idle({rsh:.3,lsh:.3,head:.2},t,9,.6));
  LV.tour=LIVE(TOUR,(lt,t)=>idle({rsh:.7,rel:-2.0,lsh:.7,lel:-2.0,head:-.1},t,10,.5))}
// ---- world ----
function dawn(t,o={}){skyV(o.win?['#4a6a8a','#a8b8c8','#f0d0c0','#f8e0c8']:['#3a5a7a','#9a9ab8','#f0b8a8','#f8d8b0']);glowAt(760,700,360,'rgba(255,210,170,.55)');cloudBank(t,400,'rgba(255,240,240,.25)',5,4)}
function lake(t,top=1100){river(t,top,'#7ab0b8','#2a5a6a',4);for(let i=0;i<10;i++){x.strokeStyle='rgba(255,230,220,.35)';x.lineWidth=3;const px=((i*140+t*20)%(W+200))-100;x.beginPath();x.moveTo(px,top+30+i*26);x.lineTo(px+70,top+30+i*26);x.stroke()}}
function reeds(y,t,n=40,col='#b8a050'){for(let i=0;i<n;i++){const px=hash(i+20)*(W+200)-100,h=120+hash(i+21)*160,sw=Math.sin(t*1.4+i)*10;x.strokeStyle=shd(col,(hash(i)-.5)*.3);x.lineWidth=5;x.beginPath();x.moveTo(px,y);x.quadraticCurveTo(px+sw*.5,y-h*.5,px+sw,y-h);x.stroke();if(i%3==0){x.fillStyle='#8a6a3a';x.beginPath();x.ellipse(px+sw,y-h,6,18,0,0,6.28);x.fill()}}}
function bank(col='#6a7a4a'){x.fillStyle=col;x.fillRect(-300,1380,W+600,900);x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<9;i++)x.fillRect(-300,1400+i*70,W+600,3)}
function duck(cx,cy,s,t,ph=0,fly=0,col='#7a6a5a'){x.save();x.translate(cx,cy);x.scale(s,s);if(fly){const f=Math.sin(t*9+ph);x.fillStyle=col;x.beginPath();x.ellipse(0,0,30,11,0,0,6.28);x.fill();x.beginPath();x.moveTo(-10,0);x.lineTo(4,-34*f);x.lineTo(16,0);x.fill();x.fillStyle='#2a5a3a';x.beginPath();x.arc(32,-4,8,0,6.28);x.fill()}
  else{const b=Math.sin(t*2+ph)*3;x.fillStyle=col;x.beginPath();x.ellipse(0,b,34,16,0,0,6.28);x.fill();x.fillStyle='#2a5a3a';x.beginPath();x.arc(26,-16+b,11,0,6.28);x.fill();x.fillStyle='#e8a020';x.beginPath();x.moveTo(35,-16+b);x.lineTo(48,-13+b);x.lineTo(35,-10+b);x.fill()}x.restore()}
function flock(t,n,y0,y1,fly=1,sp=60,s=1){for(let i=0;i<n;i++){const px=((hash(i)*(W+300)+t*sp*(.7+hash(i+2)*.6))%(W+300))-150,py=y0+hash(i+5)*(y1-y0)+Math.sin(t*1.5+i)*6;duck(px,py,s*(.6+hash(i+7)*.6),t,i,fly,['#7a6a5a','#8a7a6a','#5a4a3a','#e8e4d8'][i%4])}}
function boat(cx,cy,s,t){x.save();x.translate(cx,cy+Math.sin(t*1.6)*5);x.scale(s,s);x.fillStyle='#5a3a22';x.beginPath();x.moveTo(-260,-40);x.quadraticCurveTo(0,40,260,-40);x.lineTo(220,10);x.quadraticCurveTo(0,60,-220,10);x.closePath();x.fill();x.fillStyle='#7a5232';x.fillRect(-240,-46,480,12);x.restore()}
function kalijai(cx,by,s,t,glow=0){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#6a6a5a';x.beginPath();x.ellipse(0,0,320,70,0,0,6.28);x.fill();x.fillStyle='#4a6a3a';for(let i=0;i<5;i++){x.beginPath();x.arc(-220+i*110,-40,60,0,6.28);x.fill()}
  x.fillStyle='#f4eee0';x.fillRect(-90,-200,180,160);x.beginPath();x.moveTo(-70,-200);x.quadraticCurveTo(0,-380,70,-200);x.fill();x.fillStyle='#d8202a';x.beginPath();x.moveTo(0,-370);x.lineTo(50,-350);x.lineTo(0,-330);x.fill();x.fillStyle='#3a2a1a';x.fillRect(-28,-110,56,70);
  if(glow){x.save();x.globalAlpha=glow;glowAt(0,-200,300,'rgba(255,200,120,.6)');x.restore()}x.restore()}
function binoc(L,cx,feet,h){const [c2,f2,h2]=bigT(cx,feet,h);x.fillStyle='#1a1a1a';rr(c2-h2*.07,f2-h2*.87,h2*.14,h2*.05,8);x.fill()}
// ---- scenes ----
function boatFront(t){const [c,f,h]=bigT(540,1500,600);const bob=Math.sin(t*1.6)*5;const top=f-h*.3+bob,bot=f+40+bob;x.fillStyle='#5a3a22';x.beginPath();x.moveTo(-60,top-30);x.lineTo(W+60,top-30);x.lineTo(W-60,bot);x.lineTo(60,bot);x.closePath();x.fill();x.fillStyle='#7a5232';x.fillRect(-60,top-42,W+120,22);x.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<4;i++)x.fillRect(40,top+i*(bot-top)/4,W-80,4);const wy=bot-25;const g=x.createLinearGradient(0,wy,0,H);g.addColorStop(0,'#4a8a98');g.addColorStop(1,'#2a5a6a');x.fillStyle=g;x.fillRect(-300,wy,W+600,H+400);for(let i=0;i<8;i++){x.strokeStyle='rgba(255,230,220,.3)';x.lineWidth=3;const px=((i*150+t*25)%(W+200))-100;x.beginPath();x.moveTo(px,wy+20+i*30);x.lineTo(px+70,wy+20+i*30);x.stroke()}}
function S1(lt,t){kb(lt,R(2),1.1,1.0,540,960,540,1000,()=>{dawn(t);lake(t,1050);reeds(1380,t,26);bank('#5a6a3a');putLive(LV.h,lt,t,420,1500,620,1)});flock(t,10,420,820,1,180,1.2);
  tape(lt<R(1)?'जिस गाँव में कभी…':'पक्षियों का शिकार!',540,250,70,cl(lt/.25))}
function S2(lt,t){kb(lt,R(4)-R(2),1.0,1.1,540,1000,540,950,()=>{dawn(t);lake(t,1050);flock(t,8,1120,1300,0,10,1.1);reeds(1380,t,22);bank('#5a6a3a');putLive(LV.g,lt,t,560,1500,620,1)});
  tape(lt<R(3)-R(2)?'आज वहीं के शिकारी…':'पक्षियों के पहरेदार!',540,250,66,cl(lt/.25))}
function S3(lt,t){const T=R(7)-R(4),k=ss((lt-(R(5)-R(4)))/2.2);dawn(t);lake(t,1250);reeds(1400,t,30);flock(t,Math.round(6+80*k),300,1150,1,70,.9);
  tape('और पक्षी?',540,250,74,cl(lt/.25));if(lt>R(5)-R(4))countTo(5000,'',540,440,100,(lt-(R(5)-R(4)))/.6,'#FFE066');if(lt>R(6)-R(4))lab('→ पाँच लाख से ज़्यादा!',540,560,58,(lt-(R(6)-R(4)))/.35,'#FF9AA2')}
function S4(lt,t){const T=R(8)-R(7);dawn(t);x.fillStyle='rgba(20,30,40,.35)';x.fillRect(0,0,W,H);
  if(lt<T+.6){indiaMap(540,860,620,lt/1.0,[.6,.55],'चिल्का • ओडिशा');tape('ओडिशा',540,250,80,cl(lt/.25))}
  else{const l=lt-T;kb(l,3,1.0,1.1,540,1000,540,950,()=>{dawn(t);lake(t,1000);boat(300,1250,.9,t);boat(800,1180,.7,t+1);flock(t,14,1060,1300,0,8,1);reeds(1400,t,30);bank('#5a6a3a')});tape(l<R(9)-R(8)?'चिल्का झील के किनारे':'मंगलाजोड़ी',540,250,74,cl(l/.25))}}
function S5(lt,t){const kk=1+.05*ss(lt/3);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);dawn(t);lake(t,1100);bank('#5a6a3a');
  x.save();x.beginPath();x.rect(0,0,540,H);x.clip();putLive(LV.h,lt,t,300,1500,600,1);x.restore();x.save();x.beginPath();x.rect(540,0,540,H);x.clip();putLive(LV.g,lt,t,800,1500,600,1);x.restore();x.restore();
  x.fillStyle='rgba(255,255,255,.7)';x.fillRect(536,500,8,900);lab('शिकारी',270,520,46,lt/.4);lab('रखवाले',810,520,46,(lt-.4)/.4,'#FFE066');qmarks(lt,[[540,760,-.1]]);tape('ये बदलाव कैसे?',540,250,72,cl(lt/.25))}
function S6(lt,t){kb(lt,R(14)-R(12),1.2,1.0,540,900,540,960,()=>{dawn(t);lake(t,1000);kalijai(540,1280,1.3,t,.4+.4*ss(lt/1));flock(t,8,1350,1500,0,6,1)});
  tape('जवाब…',540,250,74,cl(lt/.25));if(lt>R(13)-R(12))lab('एक देवी की कसम',540,420,54,(lt-(R(13)-R(12)))/.35,'#FFE066')}
function S7(lt,t){kb(lt,R(19)-R(14),1.0,1.1,540,1000,540,950,()=>{dawn(t);lake(t,1000);flock(t,10,330,520,1,60,.9);putLive(LV.gp,lt,t,330,1500,600,1);putLive(LV.tour,lt,t,760,1500,560,1);boatFront(t)});
  tape(lt<R(15)-R(14)?'आपको क्या लगता है?':(lt<R(17)-R(14)?'कमेंट में बताइए':'सब्सक्राइब ज़रूर!'),540,250,66,cl(lt/.25))}
function S8(lt,t){const T=R(22)-R(19);kb(lt,T,1.0,1.1,540,1000,540,950,()=>{dawn(t);lake(t,1050);reeds(1380,t,20);bank('#5a6a3a');
    if(lt<R(21)-R(19)){putLive(LV.hDrop,lt,t,540,1500,620,1);if(lt>1){x.save();x.globalAlpha=ss((lt-1)/.5);x.strokeStyle='rgba(220,210,180,.8)';x.lineWidth=3;for(let i=0;i<10;i++){x.beginPath();x.moveTo(700+i*20,1700);x.lineTo(760+i*12,1800);x.stroke()}x.restore()}}
    else{putLive(LV.gp,lt,t,330,1500,600,1);putLive(LV.fl,lt,t,760,1500,580,1)}});
  lab('१९९६ • 1996',540,440,80,lt/.5,'#FFE066');tape(lt<R(20)-R(19)?'उन्नीस सौ छियानवे…':(lt<R(21)-R(19)?'एक शिकारी ने शिकार छोड़ा':'साथियों को समझाया'),540,250,62,cl(lt/.25))}
function S9(lt,t){kb(lt,R(25)-R(22),1.0,1.08,540,980,540,940,()=>{dawn(t);lake(t,1000);kalijai(540,1150,.85,t,.6);bank('#6a7a4a');[0,1,2].forEach(i=>putLive(LV.f[i],lt,t,230+i*310,1500,560,1))});
  lab('२००२ • 2002',540,430,70,lt/.4,'#FFE066');countTo(11,' शिकारी',540,560,80,(lt-(R(23)-R(22)))/.5,'#FF9AA2');tape(lt<R(24)-R(22)?'माँ कालीजाई की कसम':'अब कभी शिकार नहीं!',540,250,66,cl(lt/.25))}
function S10(lt,t){const T=R(29)-R(25);kb(lt,T,1.0,1.1,540,1000,600,960,()=>{dawn(t);lake(t,980);flock(t,16,1040,1260,0,8,1);putLive(LV.g,lt,t,360,1500,600,1);putLive(LV.tour,lt,t,760,1500,560,1);boatFront(t)});
  tape(lt<R(26)-R(25)?'फिर पर्यटक आए…':(lt<R(27)-R(25)?'शिकारी बने गाइड और नाविक':'हर आदत की जानकारी'),540,250,62,cl(lt/.25));if(lt>R(28)-R(25))lab('= अब कमाई!',540,430,56,(lt-(R(28)-R(25)))/.35,'#FFE066')}
function S11(lt,t){const k=ss(lt/2);dawn(t,{win:1});lake(t,1300);reeds(1450,t,30);
  for(let i=0;i<9;i++){const row=Math.abs(i-4);craneFly2(200+t*60%300+i*70,560+row*50,.55,t,i,1)}flock(t,Math.round(10+30*k),700,1200,1,80,.8);
  tape(lt<R(30)-R(29)?'और हर सर्दी…':'दूर देशों से पक्षी लौट आते हैं',540,250,60,cl(lt/.25))}
function S12(lt,t){kb(lt,R(33)-R(31),1.1,1.0,540,920,540,1000,()=>{dawn(t);lake(t,1050);flock(t,12,1110,1300,0,8,1);reeds(1380,t,18);bank('#5a6a3a');putLive(LV.gn,lt,t,360,1500,600,1);putLive(LV.tour,lt,t,760,1500,560,1)});flock(t,8,330,560,1,60,1);
  tape(lt<R(32)-R(31)?'शिकारी से रखवाले…':'ये कहानी सुनी थी?',540,250,66,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{dawn(t);lake(t,1000);kalijai(540,1150,.75,t,.5);bank('#5a6a3a');putLive(LV.gn,9,t,360,1500,600,1);putLive(LV.tour,9,t,760,1500,560,1);flock(t,8,330,520,1,50,.9)},{cmt:'जय माँ कालीजाई',c:.5,s:2.1,loop:S1,end:TOTAL+.9-R(33)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'match',d:.5},{at:R(4),f:S3,tr:'whip',d:.4},{at:R(7),f:S4,tr:'push',d:.5},{at:R(10),f:S5,tr:'whip',d:.4},{at:R(12),f:S6,tr:'iris2',d:.6},{at:R(14),f:S7,tr:'leak',d:.5},{at:R(19),f:S8,tr:'dip',d:.6},{at:R(22),f:S9,tr:'push',d:.5},{at:R(25),f:S10,tr:'leak',d:.5},{at:R(29),f:S11,tr:'whip',d:.4},{at:R(31),f:S12,tr:'match',d:.5},{at:R(33),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'water',.4);ev(.12,'hit',.6);ev(R(1),'hit',.65);ev(R(1)+.2,'whoosh',.35);ev(R(2)-.3,'whoosh',.4);ev(R(3),'hit',.6);ev(R(4)-.3,'whoosh',.4);ev(R(5),'wind',.4);ev(R(6),'boom',.55);ev(R(7)-.3,'whoosh',.4);ev(R(9),'water',.4);ev(R(10)-.3,'whoosh',.4);ev(R(11),'riser',.5);ev(R(12),'hit',.6);ev(R(13),'bell',.45);
  ev(R(14)-.3,'whoosh',.35);ev(R(14),'water',.3);ev(R(19)-.3,'whoosh',.4);ev(R(20),'hit',.45);ev(R(22)-.3,'whoosh',.4);ev(R(23),'bell',.45);ev(R(24),'hit',.6);ev(R(25)-.3,'whoosh',.4);ev(R(25),'water',.4);ev(R(28),'hit',.45);ev(R(29)-.3,'whoosh',.4);ev(R(29),'wind',.45);ev(R(31)-.3,'whoosh',.4);ev(R(32),'water',.3);outroHumanEv(R(33),{c:.5})}
