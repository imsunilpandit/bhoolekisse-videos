var BIGF=1,CAPY=1420;
// 05 Sundarbans back-of-head mask — trend26. PALETTE: mangrove teal-green + mud brown + tiger amber. Signature: the "second face" on the back of the head, the tiger's watching eyes in the roots (no attack, no injury).
TONE={warm:'rgba(255,190,110,.08)',shadow:'rgba(10,40,36,.26)',k:1.05};CAPC=['#FFB23E','#8FF0D0'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[20],OUTRO=P[32];
KEYW=['पीछे','नक़ली','चेहरा','आँखें!','बाघ','सुंदरबन','तैरकर','बनबीबी','घात','रुक','मुखौटा','समझ'];
const FISH=person({skin:'#7a5034',top:'kurta',topCol:'#d8d0b8',bottom:'dhoti',botCol:'#3a6a7a',border:'#1a3a4a',hair:RH.short('#14100c'),mous:'#1a1410'});
const FISH2=person({skin:'#6a4630',top:'bare',bottom:'dhoti',botCol:'#a8502a',border:'#6a2a1a',shawl:'#d8a040',hair:RH.short('#14100c'),beard:'#2a2420'});
const BONBIBI=person({female:1,skin:'#c8946a',top:'blouse',topCol:'#1e6a3a',bottom:'saree',botCol:'#2a8a4a',border:'#e0b020',pallu:'#e8c040',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),crown:tiara(),necklace:'#d4a017',bindi:1,garland:1});
const LV={};
function setup(){LV.f=LIVE(FISH,(lt,t)=>idle({rsh:.2,rel:-.4,head:.05},t,1,.6));LV.f2=LIVE(FISH2,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.7)),t,2,.6));LV.fn=LIVE(FISH,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.5)/.7)),t,3,.6));
  LV.b=LIVE(BONBIBI,(lt,t)=>idle(POSE.bless,t,4,.5));LV.fs=LIVE(FISH,(lt,t)=>idle({rsh:.15,rel:-.2,head:-.1,lean:.02},t,5,.5))}
// ---- world ----
function dusk2(t){skyV(['#1e3a3a','#4a6a5a','#c8905a','#e8b878']);glowAt(760,760,420,'rgba(255,190,110,.45)')}
function mangrove(t,y=1180,n=9,dark=0){for(let i=0;i<n;i++){const cx=hash(i+2)*W,h=260+hash(i+5)*220,c=dark?'#1a2e26':'#2a4a3a';x.strokeStyle=c;x.lineWidth=12;for(let r=0;r<5;r++){x.beginPath();x.moveTo(cx,y-h*.35);x.quadraticCurveTo(cx-90+r*45,y-60,cx-110+r*55,y+10);x.stroke()}
  x.fillStyle=c;x.fillRect(cx-10,y-h,20,h*.7);for(let k=0;k<6;k++){x.fillStyle=k%2?'#2f5a40':'#3a6a48';if(dark)x.fillStyle=k%2?'#1a3428':'#223e30';x.beginPath();x.ellipse(cx+(hash(i*7+k)-.5)*200,y-h-hash(k+i)*80,110,60,0,0,6.28);x.fill()}}}
function mud(y=1180,col='#5a4a34'){x.fillStyle=col;x.fillRect(-100,y,W+200,900);x.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<6;i++)x.fillRect(-100,y+40+i*70,W+200,3)}
function riverM(t,top){river(t,top,'#4a6a64','#1e3432',4)}
function tiger(cx,by,s,t,o={}){x.save();x.translate(cx,by);x.scale(s*(o.flip?-1:1),s);const br=Math.sin(t*1.6)*3;const hd=o.head||0;
  x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(0,6,230,22,0,0,6.28);x.fill();
  if(!o.swim){x.fillStyle='#d8822a';for(const lx of[-150,-90,90,150]){x.fillRect(lx-18,-110,36,110)}x.fillStyle='#f4e6d0';for(const lx of[-150,-90,90,150])x.fillRect(lx-18,-14,36,14)}
  const g=x.createLinearGradient(0,-260,0,-80);g.addColorStop(0,'#e8902e');g.addColorStop(1,'#c8681e');x.fillStyle=g;x.beginPath();x.ellipse(0,-170+br,210,90,0,0,6.28);x.fill();x.fillStyle='#f4e6d0';x.beginPath();x.ellipse(0,-110+br,170,34,0,0,Math.PI);x.fill();
  x.strokeStyle='#1e1410';x.lineWidth=12;x.lineCap='round';for(let i=0;i<7;i++){const px=-150+i*48;x.beginPath();x.moveTo(px,-250+br);x.quadraticCurveTo(px+16,-200,px-4,-160+br);x.stroke()}
  x.strokeStyle='#d8822a';x.lineWidth=18;x.beginPath();x.moveTo(-200,-190);x.quadraticCurveTo(-300,-200+Math.sin(t*2)*20,-290,-280);x.stroke();
  x.save();x.translate(220,-220+br);x.rotate(hd);x.fillStyle='#e8902e';x.beginPath();x.ellipse(0,0,95,85,0,0,6.28);x.fill();x.fillStyle='#f4e6d0';x.beginPath();x.ellipse(40,30,55,40,0,0,6.28);x.fill();
  x.fillStyle='#e8902e';x.beginPath();x.arc(-50,-70,26,0,6.28);x.arc(40,-78,26,0,6.28);x.fill();x.fillStyle='#1e1410';x.beginPath();x.arc(-50,-70,12,0,6.28);x.arc(40,-78,12,0,6.28);x.fill();
  x.fillStyle='#ffd23a';x.beginPath();x.ellipse(-10,-14,15,11,0,0,6.28);x.ellipse(52,-18,15,11,0,0,6.28);x.fill();x.fillStyle='#111';x.fillRect(-12,-24,4,20);x.fillRect(50,-28,4,20);
  x.fillStyle='#c0605a';x.beginPath();x.moveTo(70,18);x.lineTo(90,14);x.lineTo(80,30);x.closePath();x.fill();x.strokeStyle='#1e1410';x.lineWidth=8;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-60+i*30,-60);x.lineTo(-50+i*30,-30);x.stroke()}x.restore();x.restore()}
function tigerEyes(cx,cy,s,t){const bl=((t*.4)%1)>.95?.1:1;x.save();x.translate(cx,cy);x.scale(s,s);glowAt(0,0,120,'rgba(255,210,60,.25)');x.fillStyle='#ffd23a';x.beginPath();x.ellipse(-40,0,20,14*bl,0,0,6.28);x.ellipse(40,0,20,14*bl,0,0,6.28);x.fill();x.fillStyle='#111';x.fillRect(-42,-12*bl,4,24*bl);x.fillRect(38,-12*bl,4,24*bl);x.restore()}
function maskFace(cx,cy,r,a=1){x.save();x.globalAlpha*=a;x.fillStyle='#f0c070';x.beginPath();x.ellipse(cx,cy,r*.82,r,0,0,6.28);x.fill();x.fillStyle='rgba(220,60,40,.35)';x.beginPath();x.arc(cx-r*.45,cy+r*.15,r*.14,0,6.28);x.arc(cx+r*.45,cy+r*.15,r*.14,0,6.28);x.fill();x.strokeStyle='#8a5a2a';x.lineWidth=r*.06;x.stroke();
  x.fillStyle='#fff';for(const s of[-1,1]){x.beginPath();x.ellipse(cx+s*r*.32,cy-r*.15,r*.18,r*.12,0,0,6.28);x.fill()}x.fillStyle='#111';for(const s of[-1,1]){x.beginPath();x.arc(cx+s*r*.32,cy-r*.15,r*.08,0,6.28);x.fill()}
  x.strokeStyle='#3a2414';x.lineWidth=r*.07;x.beginPath();x.moveTo(cx-r*.5,cy-r*.42);x.lineTo(cx-r*.15,cy-r*.36);x.moveTo(cx+r*.15,cy-r*.36);x.lineTo(cx+r*.5,cy-r*.42);x.stroke();x.beginPath();x.moveTo(cx,cy-r*.05);x.lineTo(cx-r*.08,cy+r*.25);x.lineTo(cx+r*.06,cy+r*.25);x.stroke();
  x.strokeStyle='#8a2a1a';x.beginPath();x.arc(cx,cy+r*.35,r*.25,.15*Math.PI,.85*Math.PI);x.stroke();x.restore()}
// back view of a fisherman wearing the mask on the back of his head
function backMan(cx,by,h,t,mask=1,walk=1){const u=h/7.6,sw=walk*Math.sin(t*3.4);x.save();x.translate(cx,by);x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(0,4,u*1.3,u*.18,0,0,6.28);x.fill();
  x.fillStyle='#5a3a26';x.save();x.translate(-u*.35,-u*3);x.rotate(sw*.12);x.fillRect(-u*.22,0,u*.42,u*3);x.restore();x.save();x.translate(u*.35,-u*3);x.rotate(-sw*.12);x.fillRect(-u*.2,0,u*.42,u*3);x.restore();
  x.fillStyle='#3a6a7a';x.beginPath();x.moveTo(-u*.9,-u*4.3);x.lineTo(u*.9,-u*4.3);x.lineTo(u*1.0,-u*2.2);x.lineTo(-u*1.0,-u*2.2);x.closePath();x.fill();
  x.fillStyle='#d8d0b8';x.beginPath();x.moveTo(-u*1.05,-u*6.5);x.lineTo(u*1.05,-u*6.5);x.lineTo(u*.95,-u*4.2);x.lineTo(-u*.95,-u*4.2);x.closePath();x.fill();
  x.fillStyle='#6a4630';x.save();x.translate(-u*1.05,-u*6.3);x.rotate(.12+sw*.1);x.fillRect(-u*.3,0,u*.36,u*2.4);x.restore();x.save();x.translate(u*1.05,-u*6.3);x.rotate(-.12-sw*.1);x.fillRect(-u*.06,0,u*.36,u*2.4);x.restore();
  x.fillStyle='#6a4630';x.fillRect(-u*.25,-u*6.9,u*.5,u*.5);x.fillStyle='#14100c';x.beginPath();x.ellipse(0,-u*7.5,u*.62,u*.7,0,0,6.28);x.fill();
  if(mask>0){x.save();x.globalAlpha=mask;x.strokeStyle='#c8a060';x.lineWidth=u*.07;x.beginPath();x.moveTo(-u*.62,-u*7.6);x.lineTo(u*.62,-u*7.6);x.stroke();x.restore();maskFace(0,-u*7.4,u*.5,mask)}x.restore()}
function boat(cx,by,s,t){x.save();x.translate(cx,by+Math.sin(t*1.4)*5);x.scale(s,s);x.fillStyle='#6a4024';x.beginPath();x.moveTo(-300,-60);x.quadraticCurveTo(0,60,300,-60);x.lineTo(260,-20);x.quadraticCurveTo(0,80,-260,-20);x.closePath();x.fill();x.fillStyle='#8a5a32';x.fillRect(-240,-70,480,16);x.fillStyle='#c8a46a';x.beginPath();x.ellipse(0,-120,140,60,0,Math.PI,0);x.fill();x.restore()}
function shrine(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#c84a2a';x.beginPath();x.moveTo(-160,-360);x.lineTo(0,-470);x.lineTo(160,-360);x.closePath();x.fill();x.fillStyle='#e8dcc0';x.fillRect(-140,-360,280,360);x.fillStyle='#5a2a1a';x.fillRect(-110,-330,220,330);x.restore();diya(cx-90*s,by-10,14,t,1);diya(cx+90*s,by-10,14,t,2)}
// ---- scenes ----
function S1(lt,t){kb(lt,R(3),1.15,1.0,540,1000,540,1040,()=>{dusk2(t);mangrove(t,1240,8);mud(1240);backMan(560,1640-ss(lt/3)*40,880-ss(lt/3)*60,t,ss((lt-R(1)+.2)/.4),1);if(lt>R(2))tigerEyes(200,1080,1,t)});
  tape(lt<R(1)?'सिर के पीछे…':'नक़ली चेहरा!',540,250,74,cl(lt/.25));lab('मुखौटा',800,560,44,(lt-R(1)-.3)/.35,'#FFB23E')}
function S2(lt,t){const T4=R(4)-R(3);dusk2(t);mangrove(t,1240,6,1);mud(1240);x.save();x.beginPath();x.rect(0,0,540,H);x.clip();putLive(LV.f,lt,t,300,1480,660,1);x.restore();x.save();x.beginPath();x.rect(540,0,540,H);x.clip();backMan(800,1640,860,t,1,0);x.restore();
  x.fillStyle='rgba(255,255,255,.7)';x.fillRect(536,400,8,1000);lab('आगे भी आँखें',270,560,42,lt/.3,'#FFB23E');lab('पीछे भी आँखें!',810,560,42,(lt-T4)/.3,'#8FF0D0')}
function S3(lt,t){kb(lt,R(7)-R(5),1.0,1.15,540,1100,380,1120,()=>{x.fillStyle='#10201a';x.fillRect(0,0,W,H);mangrove(t,1300,10,1);mud(1300,'#3a3024');tiger(420,1520,.9,t,{head:-.05+.05*Math.sin(t*.8)});mangrove(t,1600,4,1)});tape('एक बाघ को धोखा!',540,250,70,cl(lt/.25))}
function S4(lt,t){const T8=R(8)-R(7);if(lt<1.4){dusk2(t);x.fillStyle='rgba(10,30,30,.45)';x.fillRect(0,0,W,H);indiaMap(540,860,620,lt/.8,[.70,.46],'सुंदरबन • पश्चिम बंगाल');tape('सुंदरबन',540,250,80,cl(lt/.25));return}
  const l=lt-1.4;kb(l,R(10)-R(7)-1.4,1.0,1.08,540,1000,540,980,()=>{dusk2(t);mangrove(t,1000,7);riverM(t,1000);x.save();x.translate(-200+l*90,0);tiger(400,1260,.7,t,{swim:1});x.restore();for(let i=0;i<5;i++){const u=((t*.5+i/5)%1);x.strokeStyle='rgba(220,240,230,'+(.5*(1-u))+')';x.lineWidth=3;x.beginPath();x.ellipse(-200+l*90+560-u*200,1180,60+u*80,12,0,0,6.28);x.stroke()}});
  tape('बाघ तैरकर भी आता है!',540,250,64,cl(l/.25))}
function S5(lt,t){kb(lt,R(13)-R(10),1.0,1.08,540,1000,600,1000,()=>{dusk2(t);mangrove(t,1240,6);mud(1240);shrine(820,1460,.9,t);putLive(LV.b,lt,t,820,1310,300,1);tiger(940,1450,.22,t,{});putLive(LV.f2,lt,t,260,1480,620,1);putLive(LV.fn,lt,t,520,1490,560,1)});
  tape('बनबीबी की प्रार्थना',540,250,68,cl(lt/.25));lab('वन की देवी',820,560,42,(lt-(R(12)-R(10)))/.35,'#8FF0D0')}
function S6(lt,t){const kk=1+.06*ss(lt/5);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);x.fillStyle='#10201a';x.fillRect(0,0,W,H);mangrove(t,1300,8,1);mud(1300,'#3a3024');backMan(700,1660,900,t,1,0);tigerEyes(220,1000,1.2,t);x.restore();qmarks(lt,[[420,700,-.15]]);
  tape('बाघ रुकता कैसे था?',540,250,70,cl(lt/.25));if(lt>R(15)-R(13))lab('जवाब: शिकार के तरीक़े में…',540,420,44,(lt-(R(15)-R(13)))/.35,'#FFB23E')}
function S7(lt,t){kb(lt,R(20)-R(17),1.05,1.0,540,1000,540,1020,()=>{dusk2(t);mangrove(t,1000,7);riverM(t,1000);boat(540,1300,1.2,t);putLive(LV.fs,lt,t,420,1230,420,1);putLive(LV.f2,lt+3,t,660,1230,420,1)})}
function S8(lt,t){const T21=R(21)-R(20),T22=R(22)-R(20);x.fillStyle='#10201a';x.fillRect(0,0,W,H);mangrove(t,1300,6,1);mud(1300,'#3a3024');putLive(LV.fs,lt,t,700,1480,640,1);
  const p=ss((lt-.3)/2.2);x.save();x.translate(-300+400*p,0);tiger(200,1560,.5,t,{});x.restore();x.save();x.setLineDash([18,16]);x.strokeStyle='rgba(255,178,62,.9)';x.lineWidth=7;x.beginPath();x.moveTo(120,1400);x.quadraticCurveTo(380,1300,560,1360);x.stroke();x.setLineDash([]);x.restore();
  tape('घात लगाकर…',540,250,72,cl(lt/.25));factCard('1','हमला लगभग हमेशा पीछे से',540,560,(lt-T22)/.4,40)}
function S9(lt,t){const T24=R(24)-R(23);x.fillStyle='#10201a';x.fillRect(0,0,W,H);mangrove(t,1300,6,1);mud(1300,'#3a3024');putLive(LV.f,lt,t,760,1480,640,1);tiger(230,1600,.55,t,{head:lt>T24?-.25*ss((lt-T24)/.5):0});
  tape('शिकार उसे देख रहा है?',540,250,64,cl(lt/.25));factCard('2','तो बाघ अक्सर रुक जाता है',540,560,(lt-T24)/.4,40)}
function S10(lt,t){kb(lt,R(29)-R(25),1.0,1.1,540,1000,540,960,()=>{dusk2(t);mangrove(t,1240,6);mud(1240);backMan(260,1640,820,t,ss((lt-.6)/.5),0);backMan(560,1660,860,t,ss((lt-1.2)/.5),0);backMan(860,1640,820,t,ss((lt-1.8)/.5),0)});
  tape('सिर के पीछे मुखौटा',540,250,68,cl(lt/.25));factCard('3','हर तरफ़ चेहरा',540,560,(lt-(R(27)-R(25)))/.4,42)}
function S11(lt,t){const T31=R(31)-R(29);kb(lt,R(32)-R(29),1.0,1.1,540,1080,420,1100,()=>{x.fillStyle='#10201a';x.fillRect(0,0,W,H);mangrove(t,1300,9,1);mud(1300,'#3a3024');tiger(380,1560,.8,t,{head:lt>T31?.18*Math.sin((lt-T31)*2):0});backMan(900,1680,700,t,1,0)});
  tape(lt<T31?'कुछ समय चाल चली…':'कहते हैं, बाघ भी समझ गए!',540,250,62,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{dusk2(t);mangrove(t,1240,6);mud(1240);shrine(860,1460,.8,t);putLive(LV.b,9,t,860,1330,270,1);putLive(LV.f2,9,t,300,1480,600,1);backMan(580,1650,820,t,1,0)},{cmt:'जय बनबीबी',c:.4,s:1.8,loop:S1,end:TOTAL+.9-R(32)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'whip',d:.4},{at:R(5),f:S3,tr:'dip',d:.5},{at:R(7),f:S4,tr:'match',d:.5},{at:R(10),f:S5,tr:'leak',d:.5},{at:R(13),f:S6,tr:'dip',d:.5},{at:R(17),f:S7,tr:'push',d:.5},{at:R(20),f:S8,tr:'iris2',d:.6},{at:R(23),f:S9,tr:'whip',d:.4},{at:R(25),f:S10,tr:'fade',d:.5},{at:R(29),f:S11,tr:'push',d:.5},{at:R(32),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'wind',.5);ev(0,'drone',.5);ev(.1,'hit',.6);ev(R(2),'hit',.65);ev(R(3)-.3,'whoosh',.4);ev(R(4),'hit',.55);ev(R(5)-.2,'whoosh',.35);ev(R(6),'boom',.6);ev(R(7)-.3,'whoosh',.4);ev(R(9),'water',.5);ev(R(9),'hit',.45);
  ev(R(10)-.3,'whoosh',.35);ev(R(11),'bell',.4);ev(R(12),'shankh',.35);ev(R(13)-.2,'whoosh',.3);ev(R(14),'riser',.6);ev(R(15),'hit',.5);ev(R(17),'water',.35);ev(R(20),'hit',.45);ev(R(22),'boom',.45);ev(R(23)-.3,'whoosh',.4);ev(R(24),'hit',.5);
  ev(R(25)-.3,'whoosh',.35);ev(R(27),'tick',.4);ev(R(28),'hit',.5);ev(R(29)-.3,'whoosh',.35);ev(R(31),'boom',.5);outroHumanEv(R(32),{c:.4})}
