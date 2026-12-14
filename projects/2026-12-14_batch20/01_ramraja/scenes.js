var BIGF=1,CAPY=1420;
// 01 Orchha Ram Raja — trend26 "documentary realism". PALETTE: Bundela sandstone ochre-pink + dusk violet + royal saffron. Signature: guard of honour salute bookends the story (hook + payoff + loop).
TONE={warm:'rgba(255,160,90,.12)',shadow:'rgba(60,30,60,.20)',k:1};CAPC=['#FFC94A','#FF9E7A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[22],OUTRO=P[35];
KEYW=['पुलिस','सलामी','राजा','मंदिर','ओरछा','रानी','अयोध्या','शर्त','महल','गार्ड','रोज़'];
const RAM=person({skin:'#4a6a9a',top:'bare',bottom:'dhoti',botCol:'#f0b020',border:'#b81e18',crown:mukut('#e0b020','#b0182a'),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4e3b0',u:95,prop:PROP.bow});
const RANI=person({female:1,skin:'#c8946a',top:'blouse',topCol:'#8a1a3a',bottom:'saree',botCol:'#c8402a',border:'#e0b020',pallu:'#e8a040',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),necklace:'#d4a017',bindi:1,crown:tiara()});
const GUARD=person({skin:'#9a6a46',top:'kurta',topCol:'#8a7a52',bottom:'pants',botCol:'#7a6a46',crown:railCap('#5a4a30'),mous:'#1a1410',hair:RH.short('#14100c'),shoe:'#1a1410'});
const SAL={rsh:2.1,rel:2.6,lsh:.08,lel:.05,head:-.02};
const LV={};
function setup(){LV.g=[0,1,2].map(i=>LIVE(GUARD,(lt,t)=>idle(smoothPose({},SAL,ss((lt-.25-i*.12)/.35)),t,i+1,.4)));
  LV.ram=LIVE(RAM,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.8)),t,4,.5));
  LV.rani=LIVE(RANI,(lt,t)=>idle({lsh:.45,lel:-1.7,rsh:.4,rel:-1.6,head:-.12},t,5,.6));
  LV.raniW=LIVE(RANI,(lt,t)=>idle({lsh:.45,lel:-1.7,rsh:.4,rel:-1.6,head:-.08,lhip:.12*Math.sin(t*4),rhip:-.12*Math.sin(t*4)},t,6,.6));
  LV.raniN=LIVE(RANI,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.8)),t,7,.6))}
// ---- world (drawn in code) ----
function sandSky(t,dusk){skyV(dusk?['#2a1a3a','#7a3a4a','#d8805a','#f0c08a']:['#4a6a9a','#a8a8c0','#f0c8a0','#f8e0c0']);glowAt(820,640,420,dusk?'rgba(255,170,90,.45)':'rgba(255,230,180,.5)');cloudBank(t,420,dusk?'rgba(255,190,160,.18)':'rgba(255,255,255,.22)',5,6)}
function chhatri(cx,by,s,col='#c89a6a'){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle=shd(col,-.15);x.fillRect(-60,-120,120,120);x.fillStyle=shd(col,-.35);for(let i=-1;i<=1;i++){x.beginPath();x.ellipse(i*36,-60,14,40,0,Math.PI,0);x.fill()}
  x.fillStyle=col;x.beginPath();x.moveTo(-80,-120);x.lineTo(80,-120);x.lineTo(60,-140);x.lineTo(-60,-140);x.closePath();x.fill();x.beginPath();x.ellipse(0,-140,62,70,0,Math.PI,0);x.fill();x.fillStyle='#c9a227';x.fillRect(-3,-232,6,24);x.restore()}
function spire(cx,by,h,w,col){const g=x.createLinearGradient(cx-w,0,cx+w,0);g.addColorStop(0,shd(col,.12));g.addColorStop(.5,col);g.addColorStop(1,shd(col,-.3));x.fillStyle=g;x.beginPath();x.moveTo(cx-w,by);for(let i=0;i<=10;i++){const k=i/10;x.lineTo(cx-w*(1-k*.85)-Math.sin(i)*3,by-h*k)}x.lineTo(cx,by-h-30);for(let i=10;i>=0;i--){const k=i/10;x.lineTo(cx+w*(1-k*.85)+Math.sin(i)*3,by-h*k)}x.closePath();x.fill();
  x.strokeStyle='rgba(60,30,20,.25)';x.lineWidth=2;for(let i=1;i<10;i++){const k=i/10;x.beginPath();x.moveTo(cx-w*(1-k*.85),by-h*k);x.lineTo(cx+w*(1-k*.85),by-h*k);x.stroke()}x.fillStyle='#c9a227';x.beginPath();x.arc(cx,by-h-36,9,0,6.28);x.fill()}
function chaturbhuj(cx,by,s,o={}){x.save();x.translate(cx,by);x.scale(s,s);const col='#c08a62';x.fillStyle=shd(col,-.2);x.fillRect(-300,-260,600,260);spire(-210,-260,260,70,col);spire(210,-260,260,70,col);spire(0,-260,520,150,col);
  x.fillStyle='#3a2216';x.beginPath();x.moveTo(-60,0);x.lineTo(-60,-150);x.quadraticCurveTo(0,-220,60,-150);x.lineTo(60,0);x.closePath();x.fill();if(o.scaff){x.strokeStyle='#7a5a32';x.lineWidth=6;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*120,0);x.lineTo(i*120,-600);x.stroke()}for(let j=1;j<6;j++){x.beginPath();x.moveTo(-260,-j*100);x.lineTo(260,-j*100);x.stroke()}}x.restore()}
function palace(cx,by,s,glowDoor=0,t=0){x.save();x.translate(cx,by);x.scale(s,s);const col='#d0a070';x.fillStyle=shd(col,-.1);x.fillRect(-380,-300,760,300);x.fillStyle=shd(col,-.3);for(let i=0;i<7;i++){x.beginPath();x.ellipse(-300+i*100,-190,26,52,0,Math.PI,0);x.fill();x.fillRect(-326+i*100,-190,52,40)}
  x.fillStyle=shd(col,.05);x.fillRect(-400,-320,800,26);chhatri(-300,-320,.8,col);chhatri(300,-320,.8,col);chhatri(0,-320,1.1,col);
  x.fillStyle='#2a1810';x.beginPath();x.moveTo(-70,0);x.lineTo(-70,-130);x.quadraticCurveTo(0,-190,70,-130);x.lineTo(70,0);x.closePath();x.fill();if(glowDoor){x.save();x.globalAlpha=glowDoor;glowAt(0,-70,240,'rgba(255,200,110,.75)');x.restore()}x.restore()}
function ground(col='#b08a62'){x.fillStyle=col;x.fillRect(-200,1380,W+400,700);x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<9;i++)x.fillRect(-200,1400+i*70,W+400,3)}
function betwa(t){for(let i=0;i<5;i++)chhatri(120+i*210,1130,.5+.1*(i%2),'#b08060');river(t,1130,'#6a8aa0','#2a4050',4);x.fillStyle='#a88460';x.fillRect(-200,1330,W+400,700);x.fillStyle='rgba(0,0,0,.15)';x.fillRect(-200,1330,W+400,10)}
function guardsAt(lt,t,cx,feet,h){[-1,0,1].forEach((k,i)=>putLive(LV.g[i],lt,t,cx+k*h*.42,feet+Math.abs(k)*8,h))}
// ---- scenes ----
function S1(lt,t){kb(lt,R(3),1.12,1.0,540,980,540,1000,()=>{sandSky(t,0);palace(540,1380,1.15,.4+.4*ss((lt-1.2)/.8),t);ground();guardsAt(lt,t,540,1500,540)});
  tape(lt<R(1)?'भगवान को…':(lt<R(2)?'रोज़…':'पुलिस की सलामी!'),540,250,72,cl(lt/.25))}
function S2(lt,t,bare){x.fillStyle='#1a0e10';x.fillRect(0,0,W,H);glowAt(540,820,620,'rgba(255,190,100,.45)');halo(540,640,200,t);
  x.fillStyle='#7a1a2a';rr(300,980,480,60,12);x.fill();x.fillStyle='#c9a227';x.fillRect(300,972,480,10);x.fillStyle='#5a1020';x.fillRect(330,1040,420,330);
  x.save();x.strokeStyle='#c9a227';x.lineWidth=6;x.beginPath();x.moveTo(540,330);x.lineTo(540,440);x.stroke();x.fillStyle='#e8b020';x.beginPath();x.ellipse(540,330,210,60,0,Math.PI,0);x.fill();x.restore();
  putLive(LV.ram,lt,t,540,1340,820,ss(lt/.4));if(bare)return;tape(lt<R(4)-R(3)?'राम जी यहाँ…':'भगवान नहीं… राजा!',540,250,72,cl(lt/.25));if(lt>R(5)-R(3))lab('ओरछा के राजा',540,420,48,(lt-(R(5)-R(3)))/.35)}
function S3(lt,t){kb(lt,R(8)-R(6),1.0,1.12,540,900,540,820,()=>{sandSky(t,1);chaturbhuj(540,1380,1.05);ground('#a07a58')});
  tape('विशाल मंदिर…',540,250,72,cl(lt/.25));if(lt>R(7)-R(6)){const p=(lt-(R(7)-R(6)))/.4;lab('वो कभी गए ही नहीं!',540,420,52,p,'#FFC94A');x.save();x.globalAlpha=ss(p);x.strokeStyle='#E23B3B';x.lineWidth=12;x.beginPath();x.moveTo(470,1180);x.lineTo(610,1320);x.moveTo(610,1180);x.lineTo(470,1320);x.stroke();x.restore()}}
function S4(lt,t){const T9=R(9)-R(8);sandSky(t,0);x.fillStyle='rgba(20,14,10,.35)';x.fillRect(0,0,W,H);
  if(lt<T9+.3){indiaMap(540,860,620,lt/1.0,[.47,.40],'ओरछा • मध्य प्रदेश');tape('ओरछा',540,250,80,cl(lt/.25))}
  else{const l=lt-T9;kb(l,4,1.0,1.08,540,1000,540,980,()=>{sandSky(t,1);palace(540,1300,.8,0,t);ground('#a07a58');putLive(LV.rani,l,t,540,1490,680,ss(l/.4))});tape('रानी गणेश कुँवरि',540,250,68,cl(l/.25))}}
function S5(lt,t){const k=ss(lt/(R(15)-R(11)));sandSky(t,1);x.save();x.translate(-k*260,0);ridge(1150,120,3,'#8a6a5a',0,t);ridge(1260,90,6,'#6a5040',0,t);x.fillStyle='#9a7a58';x.fillRect(-200,1350,W+800,700);
  x.setLineDash([16,18]);x.strokeStyle='rgba(255,220,160,.8)';x.lineWidth=6;x.beginPath();x.moveTo(-100,1420);x.quadraticCurveTo(600,1360,1500,1430);x.stroke();x.setLineDash([]);x.restore();
  putLive(LV.raniW,lt,t,520,1500,700,1);{const [hx,hy]=handPos(LV.raniW,520,1500,700,1);}
  lab('अयोध्या',180,520,44,lt/.4);lab('ओरछा',900,520,44,(lt-(R(14)-R(11)))/.4,'#FFC94A');x.save();x.globalAlpha=ss(lt/.6);x.strokeStyle='rgba(255,220,160,.9)';x.lineWidth=4;x.beginPath();x.moveTo(260,520);x.lineTo(260+560*k,520);x.stroke();x.restore();
  {const L=LV.raniW;const [hx,hy]=handPos(L,520,1500,700,1);putLive(LV.ram,lt,t,hx-30,hy+90,400,ss((lt-(R(13)-R(11)))/.5))}tape(lt<R(12)-R(11)?'कहते हैं…':'पैदल अयोध्या से',540,250,68,cl(lt/.25))}
function S6(lt,t){const kk=1+.06*ss(lt/4);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);sandSky(t,1);x.save();x.beginPath();x.rect(0,0,540,H);x.clip();x.translate(-270,0);chaturbhuj(540,1380,.9);x.restore();x.save();x.beginPath();x.rect(540,0,540,H);x.clip();x.translate(270,0);palace(540,1380,.75,.6,t);x.restore();ground('#a07a58');x.restore();
  x.fillStyle='rgba(255,255,255,.7)';x.fillRect(536,500,8,900);lab('मंदिर',270,1180,46,lt/.4);lab('महल',810,1180,46,(lt-.4)/.4,'#FFC94A');qmarks(lt,[[540,760,-.1]]);
  tape('महल में क्यों रहे?',540,250,72,cl(lt/.25));if(lt>R(17)-R(15))lab('जवाब: एक शर्त…',540,420,48,(lt-(R(17)-R(15)))/.35)}
function S7(lt,t){kb(lt,R(22)-R(19),1.05,1.0,540,980,540,1000,()=>{sandSky(t,1);betwa(t);putLive(LV.raniN,lt,t,400,1480,600,1);putLive(LV.ram,lt,t,700,1480,520,1)})}
function S8(lt,t){const kk=1+.05*ss(lt/5);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);x.fillStyle='#1a1014';x.fillRect(0,0,W,H);glowAt(700,820,560,'rgba(255,190,110,.4)');halo(760,620,170,t);putLive(LV.ram,lt,t,800,1380,900,1);x.restore();
  tape('राम जी की शर्त',540,250,72,cl(lt/.25));factCard('1','ओरछा के राजा बनकर रहेंगे',470,880,(lt-(R(23)-R(22)))/.4,40);factCard('2','जहाँ बैठेंगे, वहीं रहेंगे',470,1000,(lt-(R(25)-R(22)))/.4,40)}
function S9(lt,t){kb(lt,R(30)-R(27),1.0,1.1,600,1000,700,980,()=>{sandSky(t,1);chaturbhuj(250,1340,.55,{scaff:1});palace(760,1360,.62,.8*ss((lt-1.2)/.8),t);ground('#a07a58');putLive(LV.rani,lt,t,620,1500,640,1);putLive(LV.ram,lt,t,800,1470,380,1)});
  tape(lt<R(28)-R(27)?'मंदिर अधूरा था…':'रानी ने महल में बिठाया',540,250,66,cl(lt/.25));lab('बन रहा मंदिर',250,560,40,(lt-.4)/.4)}
function S10(lt,t){kb(lt,R(35)-R(30),1.0,1.1,540,1000,540,960,()=>{sandSky(t,0);palace(540,1380,1.15,.9,t);ground();guardsAt(lt+(lt>R(33)-R(30)?0:-9),t,540,1500,540)});
  tape(lt<R(31)-R(30)?'वही महल…':(lt<R(33)-R(30)?'आज राम राजा मंदिर':'राजा वाला गार्ड ऑफ़ ऑनर'),540,250,64,cl(lt/.25));if(lt>R(34)-R(30))lab('आज भी, हर रोज़',540,420,48,(lt-(R(34)-R(30)))/.35,'#FFC94A')}
function OUT(lt,t){outroHuman(lt,t,l=>{S2(9,t,1);putLive(LV.g[0],9,t,150,1500,520,1);putLive(LV.g[2],9,t,930,1500,520,1)},{cmt:'जय राम राजा',c:.5,s:2.2,loop:S1,end:TOTAL+.9-R(35)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'leak',d:.5},{at:R(6),f:S3,tr:'whip',d:.4},{at:R(8),f:S4,tr:'match',d:.5},{at:R(11),f:S5,tr:'push',d:.5},{at:R(15),f:S6,tr:'whip',d:.4},{at:R(19),f:S7,tr:'leak',d:.5},{at:R(22),f:S8,tr:'iris2',d:.6},{at:R(27),f:S9,tr:'push',d:.5},{at:R(30),f:S10,tr:'match',d:.5},{at:R(35),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'drone',.5);ev(.15,'hit',.6);ev(R(2),'hit',.7);ev(R(2)+.4,'trumpet',.35);ev(R(3)-.3,'whoosh',.4);ev(R(3),'shankh',.4);ev(R(5),'hit',.6);ev(R(6)-.2,'whoosh',.45);ev(R(7),'boom',.5);ev(R(8)-.3,'whoosh',.4);ev(R(10),'bell',.4);
  ev(R(11)-.3,'whoosh',.35);ev(R(11),'wind',.4);ev(R(15)-.2,'whoosh',.4);ev(R(16),'riser',.6);ev(R(17),'hit',.55);ev(R(19)-.3,'whoosh',.3);ev(R(19),'water',.35);ev(R(22),'bell',.45);ev(R(23),'tick',.4);ev(R(25),'tick',.4);ev(R(27)-.3,'whoosh',.4);ev(R(29),'hit',.6);ev(R(30)-.3,'whoosh',.4);ev(R(33),'hit',.7);ev(R(33)+.3,'trumpet',.35);outroHumanEv(R(35),{c:.5})}
