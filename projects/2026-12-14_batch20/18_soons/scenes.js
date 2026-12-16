var BIGF=1,CAPY=1420;
// 18 Soons (Ganges river dolphin) — trend26. PALETTE: silt-brown river + teal depth + sonar cyan. Signature: sound becomes visible — sonar rings draw the fish out of the murk.
TONE={warm:'rgba(220,170,110,.10)',shadow:'rgba(10,40,50,.24)',k:1.1};CAPC=['#7FE3FF','#FFD24A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[32];
KEYW=['डॉल्फ़िन','अंधी!','करवट','पंख,','तली','गंगा','राष्ट्रीय','आवाज़','लेंस','क्लिक','तस्वीर','कीचड़','"सूँस"','"सू-सू"!'];
const BOAT=person({skin:'#8a5a36',top:'kurta',topCol:'#e8dcc0',bottom:'dhoti',botCol:'#d8ccb0',hair:RH.short('#14100c'),mous:'#14100c',shawl:'#3a6a8a'});
const LV={};
function setup(){LV.b=LIVE(BOAT,(lt,t)=>idle({rsh:.9,rel:-.6,lsh:.6,lel:-.5,head:.15},t,1,.6));LV.bp=LIVE(BOAT,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.4)),t,2,.6))}
// ---- world ----
function murk(t,depth=1,bed=1500){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5a6a5a');g.addColorStop(.4,'#3a4a40');g.addColorStop(1,'#1a2420');x.fillStyle=g;x.fillRect(-200,-200,W+400,H+400);
  for(let i=0;i<90;i++){const px=(hash(i)*W+t*20*(hash(i+3)-.3)+W)%W,py=(hash(i+5)*H+t*6)%H;x.fillStyle='rgba(200,180,140,'+(.08+.12*hash(i+7))+')';x.beginPath();x.arc(px,py,2+hash(i+1)*4,0,6.28);x.fill()}
  x.fillStyle='#4a3a2a';x.beginPath();x.moveTo(-200,H);for(let i=0;i<=24;i++)x.lineTo(i*50-100,bed+Math.sin(i*.8)*30);x.lineTo(W+200,H);x.fill();x.fillStyle='rgba(30,40,35,'+(.25*depth)+')';x.fillRect(0,0,W,H)}
function dolphin(cx,cy,s,t,o={}){const roll=o.roll||0,sw=Math.sin(t*3+(o.ph||0));x.save();x.translate(cx,cy);x.rotate((o.rot||0)+sw*.03);x.scale(s*(o.flip?-1:1),s);const sq=1-roll*.35;
  x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(0,90,260,20,0,0,6.28);x.fill();
  // tail
  x.save();x.translate(-250,0);x.rotate(sw*.25);x.fillStyle='#8a8478';x.beginPath();x.moveTo(0,-14);x.lineTo(-90,-60);x.quadraticCurveTo(-70,0,-90,60);x.lineTo(0,14);x.closePath();x.fill();x.restore();
  const g=x.createLinearGradient(0,-70*sq,0,70*sq);g.addColorStop(0,'#7a7a74');g.addColorStop(.6,'#a8a094');g.addColorStop(1,'#d8b8a8');x.fillStyle=g;x.beginPath();x.moveTo(-260,0);x.bezierCurveTo(-200,-80*sq,120,-90*sq,190,-30*sq);x.bezierCurveTo(220,-10*sq,220,20*sq,190,30*sq);x.bezierCurveTo(120,85*sq,-200,70*sq,-260,0);x.fill();
  // long beak
  x.fillStyle='#a09888';x.beginPath();x.moveTo(190,-14*sq);x.lineTo(400,-4);x.lineTo(402,6);x.lineTo(190,22*sq);x.closePath();x.fill();x.strokeStyle='rgba(60,50,40,.5)';x.lineWidth=2;x.beginPath();x.moveTo(200,4);x.lineTo(398,2);x.stroke();
  // tiny eye
  x.fillStyle='#a8a094';x.beginPath();x.ellipse(150,-26*sq,70,50*sq,0,0,6.28);x.fill();x.fillStyle='#2a2420';x.beginPath();x.arc(170,-12*sq,4,0,6.28);x.fill();if(o.eyeX){x.strokeStyle='#E23B3B';x.lineWidth=4;x.beginPath();x.arc(170,-12*sq,18,0,6.28);x.stroke()}
  // flipper(s)
  x.fillStyle='#8a8276';x.save();x.translate(60,30*sq);x.rotate(.6+(o.drag?.5:0)+sw*.1);x.beginPath();x.ellipse(0,40,26,60,0,0,6.28);x.fill();x.restore();if(roll>.5){x.save();x.translate(60,-40*sq);x.rotate(-.6);x.beginPath();x.ellipse(0,-40,22,50,0,0,6.28);x.fill();x.restore()}
  x.fillStyle='#8a8276';x.beginPath();x.moveTo(-60,-60*sq);x.lineTo(-30,-80*sq);x.lineTo(0,-62*sq);x.fill();x.restore()}
function fish(cx,cy,s,t,glow){x.save();x.translate(cx+Math.sin(t*2)*10,cy);x.scale(s,s);x.fillStyle=glow?'rgba(127,227,255,'+glow+')':'#8a9a7a';x.beginPath();x.ellipse(0,0,60,22,0,0,6.28);x.fill();x.beginPath();x.moveTo(-50,0);x.lineTo(-90,-26);x.lineTo(-90,26);x.closePath();x.fill();x.restore()}
function rings(cx,cy,t,p,col='127,227,255',dir=1){for(let i=0;i<5;i++){const r=((t*260+i*70)%350);x.save();x.globalAlpha=p*(1-r/350);x.strokeStyle='rgba('+col+',.9)';x.lineWidth=5;x.beginPath();x.arc(cx,cy,r,dir>0?-.7:Math.PI-.7,dir>0?.7:Math.PI+.7);x.stroke();x.restore()}}
function riverTop(t,dusk){skyV(dusk?['#2a2a4a','#8a4a5a','#e0906a','#f0c890']:['#6a8aa8','#b8c8d0','#e8dcc0']);if(dusk)glowAt(800,880,300,'rgba(255,170,90,.5)');ridge(980,40,3,dusk?'#3a3a3a':'#6a7a5a',0,t);
  x.fillStyle=dusk?'#5a4a4a':'#7a7a64';x.fillRect(-200,1000,W+400,1000);for(let i=0;i<10;i++){x.fillStyle='rgba(255,230,200,.18)';x.fillRect(((i*170+t*30)%(W+300))-150,1040+i*40,140,4)}}
function boat(cx,cy,s,t){x.save();x.translate(cx,cy+Math.sin(t*1.6)*6);x.rotate(Math.sin(t*1.2)*.015);x.scale(s,s);x.fillStyle='#5a3420';x.beginPath();x.moveTo(-260,-30);x.lineTo(260,-30);x.quadraticCurveTo(240,40,180,50);x.lineTo(-180,50);x.quadraticCurveTo(-240,40,-260,-30);x.fill();x.fillStyle='#7a4a2a';x.fillRect(-260,-40,520,14);x.restore()}
function surfacing(cx,cy,t,p){if(p<=0)return;x.save();x.beginPath();x.rect(0,0,W,cy);x.clip();dolphin(cx,cy+110-90*Math.sin(Math.PI*cl(p)),.75,t,{rot:-.25});x.restore();for(let i=0;i<12;i++){const a=-Math.PI/2+(hash(i)-.5)*1.2,r=40+p*160*hash(i+3);x.fillStyle='rgba(240,248,255,'+(.8*(1-p))+')';x.beginPath();x.arc(cx+90+Math.cos(a)*r,cy-10+Math.sin(a)*r,4+hash(i)*5,0,6.28);x.fill()}}
// ---- scenes ----
function S1(lt,t){const kk=1.14-.14*ss(lt/R(2));x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);murk(t);dolphin(480+Math.sin(t*.5)*40,950,1.25,t,{eyeX:lt>R(1)});x.restore();
  tape(lt<R(1)?'आँखें हैं…':'पर लगभग अंधी!',540,250,72,cl(lt/.25))}
function S2(lt,t){const r=ss((lt-.3)/1.0);murk(t);x.save();x.translate(540,960);x.rotate(-r*.18);x.translate(-540,-960);dolphin(500,960,1.15,t,{roll:r});x.restore();if(r>.5){x.save();x.globalAlpha=ss((lt-.8)/.4);x.strokeStyle='#7FE3FF';x.lineWidth=6;x.beginPath();x.arc(540,960,300,-2.4,-1.2);x.stroke();x.restore()}tape(lt<R(3)-R(2)?'ये सीधी नहीं…':'करवट लेकर तैरती है!',540,250,68,cl(lt/.25))}
function S3(lt,t){const T5=R(5)-R(4);murk(t,.6,1300);const px=860-lt*90;dolphin(px,1200,.9,t,{drag:1,roll:.6});x.strokeStyle='rgba(120,90,60,.8)';x.lineWidth=14;x.beginPath();x.moveTo(px+80,1300);x.lineTo(px+80+lt*90+200,1300+Math.sin(lt)*4);x.stroke();dust(px+60,1300,lt*2%1.5,10);
  tape(lt<T5?'और अपना एक पंख…':'तली पर घसीटती चलती है!',540,250,64,cl(lt/.25))}
function S4(lt,t){const T7=R(7)-R(6);murk(t,1.4);indiaMap(540,860,620,lt/1.0,[.56,.30],'गंगा');tape('गंगा की डॉल्फ़िन',540,250,70,cl(lt/.25));if(lt>T7)factCard('★','भारत का राष्ट्रीय जलीय जीव',540,1260,(lt-T7)/.4,40)}
function S5(lt,t){const T9=R(9)-R(8),d=R(10)-R(9)-.3;riverTop(t,0);boat(380,1240,.8,t);putLive(LV.bp,lt,t,380,1215,430,1);surfacing(800,1230,t,((lt*.5)%1.6)/1.2);x.fillStyle='rgba(14,12,10,.5)';x.fillRect(0,350,W,300);
  countTo(6327,'',540,470,150,(lt-T9)/d);lab(lt<T9?'पहली गिनती में…':'बस इतनी मिलीं',540,590,44,(lt-.2)/.4,'#7FE3FF');tape('गंगा की सूँस',540,250,70,cl(lt/.25))}
function S6(lt,t){const kk=1+.07*ss(lt/4);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);murk(t,1.6);dolphin(470,980,1.0,t,{roll:.6,eyeX:1});fish(880,760,1,t);x.restore();qmarks(lt,[[880,600,.1]]);
  tape('बिना देखे शिकार कैसे?',540,250,64,cl(lt/.25));if(lt>R(12)-R(10))lab(lt<R(14)-R(10)?'जवाब: आँखों में नहीं…':'जवाब: आवाज़ में!',540,420,46,(lt-(R(12)-R(10)))/.35,'#7FE3FF')}
function S7(lt,t){kb(lt,R(19)-R(15),1.06,1.0,540,980,540,1000,()=>{riverTop(t,1);boat(480,1220,1.0,t);putLive(LV.b,lt,t,460,1195,600,1);surfacing(850,1220,t,((lt*.45)%1.8)/1.3)})}
function S8(lt,t){x.fillStyle='#0e1614';x.fillRect(0,0,W,H);glowAt(540,820,560,'rgba(127,227,255,.18)');x.save();x.translate(540,820);x.fillStyle='#e8e0d4';x.beginPath();x.ellipse(0,0,300,190,0,0,6.28);x.fill();x.fillStyle='#3a3a34';x.beginPath();x.arc(0,0,120,0,6.28);x.fill();
  const lp=ss((lt-.4)/.5);x.strokeStyle='#E23B3B';x.lineWidth=10;x.globalAlpha=lp;x.setLineDash([18,14]);x.beginPath();x.arc(0,0,60,0,6.28);x.stroke();x.setLineDash([]);x.globalAlpha=1;x.restore();
  lab('लेंस: नहीं',540,1090,46,(lt-.5)/.4,'#FF9E7A');const T20=R(20)-R(19);if(lt>T20){const k=.5+.5*Math.sin(lt*3);x.save();x.globalAlpha=ss((lt-T20)/.4);x.fillStyle='rgba(255,250,220,'+k+')';x.beginPath();x.arc(230,1185,46,0,6.28);x.fill();x.fillStyle='#111';x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=3;x.beginPath();x.arc(850,1185,46,0,6.28);x.stroke();x.fill();x.restore();lab('सिर्फ़ रोशनी / अँधेरा',540,1185,42,(lt-T20)/.4,'#7FE3FF')}
  tape('आँख का राज़',540,250,72,cl(lt/.25))}
function S9(lt,t){const T22=R(22)-R(21),T24=R(24)-R(21);murk(t,1.5);dolphin(300,1000,.75,t,{roll:.6});rings(600,980,t,ss(lt/.4),'127,227,255',1);if(lt>T22)rings(820,820,t*1.1,ss((lt-T22)/.4),'255,210,74',-1);
  fish(860,820,1.2,t,lt>T24?.9*ss((lt-T24)/.6):0);if(lt<=T24)fish(860,820,1.2,t,0);x.save();x.globalAlpha=lt>T24?.0:.6;x.fillStyle='#1a2420';x.fillRect(700,700,320,240);x.restore();
  tape(lt<T22?'क्लिक… क्लिक…':(lt<T24?'आवाज़ लौटती है':'आवाज़ की तस्वीर!'),540,250,66,cl(lt/.25));factCard('1','क्लिक भेजो',300,1150,(lt-.3)/.4,38);factCard('2','गूँज सुनो',300,1250,(lt-T22)/.4,38)}
function S10(lt,t){murk(t,.6,1300);dolphin(560-lt*40,1200,.9,t,{drag:1,roll:.6});for(let i=0;i<8;i++){const p=ss((lt-.6-i*.12)/.5);if(p<=0)continue;x.fillStyle='rgba(240,200,170,'+p+')';x.beginPath();x.ellipse(700+i*30+Math.sin(t*3+i)*6,1290-p*120-i*8,10,6,i,0,6.28);x.fill()}dust(700,1300,lt%1.2,12);
  tape('कीचड़ से खाना बाहर',540,250,68,cl(lt/.25))}
function S11(lt,t){const T30=R(30)-R(27);riverTop(t,0);boat(300,1220,.9,t);putLive(LV.bp,lt+2,t,300,1195,560,1);surfacing(760,1220,t,lt>T30-.6?cl((lt-T30+.6)/1.4):((lt*.5)%1.8)/1.4);
  tape('नाम "सूँस" क्यों?',540,250,70,cl(lt/.25));if(lt>T30){x.save();x.globalAlpha=ss((lt-T30)/.3);x.font=F(800,110);x.textAlign='center';x.fillStyle='#F7EBD3';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=20;x.fillText('सू-सू!',800,760);x.restore()}}
function OUT(lt,t){outroHuman(lt,t,l=>{riverTop(t,1);boat(380,1220,1.0,t);putLive(LV.b,9,t,370,1195,600,1);surfacing(800,1220,t,((t*.45)%1.8)/1.3)},{cmt:'सूँस',c:.4,s:1.8,loop:S1,end:TOTAL+.9-R(32)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'push',d:.5},{at:R(4),f:S3,tr:'whip',d:.4},{at:R(6),f:S4,tr:'match',d:.5},{at:R(8),f:S5,tr:'leak',d:.5},{at:R(10),f:S6,tr:'dip',d:.5},{at:R(15),f:S7,tr:'iris2',d:.5},{at:R(19),f:S8,tr:'whip',d:.4},{at:R(21),f:S9,tr:'match',d:.5},{at:R(25),f:S10,tr:'push',d:.5},{at:R(27),f:S11,tr:'leak',d:.5},{at:R(32),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'water',.5);ev(0,'drone',.4);ev(R(1),'hit',.65);ev(R(2)-.3,'whoosh',.4);ev(R(3),'hit',.55);ev(R(4)-.2,'whoosh',.4);ev(R(5),'boom',.45);ev(R(6)-.3,'whoosh',.4);ev(R(8)-.3,'whoosh',.35);ev(R(8),'water',.45);ev(R(9),'tick',.4);ev(R(10)-.3,'whoosh',.4);ev(R(11),'riser',.6);ev(R(14),'hit',.6);
  ev(R(15)-.3,'whoosh',.3);ev(R(15),'water',.35);ev(R(19)-.2,'whoosh',.4);ev(R(19),'hit',.45);for(let i=0;i<8;i++)ev(R(21)+i*.3,'click',.35);ev(R(22),'swell',.4);ev(R(24),'sparkle',.5);ev(R(25)-.3,'whoosh',.35);ev(R(25),'rumble',.3);ev(R(27)-.3,'whoosh',.4);ev(R(30),'splash',.6);outroHumanEv(R(32),{c:.4})}
