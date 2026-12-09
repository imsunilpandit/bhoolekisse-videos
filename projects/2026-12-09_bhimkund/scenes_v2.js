// Bhimkund (Bajna, Chhatarpur) — v2 MATURE CINEMATIC (18+). PALETTE: gerua/ochre rock in amber torchlight, only the pool is clear turquoise-jade.
// Signature: slow vertical dive into the pool with a depth readout; painted Bhim (gada, mukut) + Draupadi in the legend; karst cross-section.
useStyle('cine',()=>{grade(1,'rgba(220,140,60,.10)');bars(1)});const R=k=>P[k];const RAAZ=P[18],OUTRO=P[25];
KEYW=['तल','किसी','साफ़','मछलियाँ','भीम','गदा','भीमकुंड','गुफा','नीला','द्रौपदी','क्यों','गुफाओं','डोलोमाइट-चूना','घोलकर','छत','पैंतालीस','जाल','खोजा','"भीमकुंड"'];
const BHIM=person({skin:'#9a6642',build:1.3,top:'bare',bottom:'dhoti',botCol:'#7a2a1a',border:'#d4a017',waist:'#d4a017',crown:tiara(),necklace:'#d4a017',armband:'#d4a017',hair:RH.short('#14100c'),mous:'#14100c',gada:'hand'});
const DRAU=person({female:1,skin:'#b8805a',top:'blouse',topCol:'#1e3a4a',bottom:'saree',botCol:'#8a1a2a',border:'#d4a017',pallu:'#8a1a2a',hair:RH.bun('#120e0c'),crown:tiara(),necklace:'#d4a017',bangle:'#d4a017',bindi:1});
const PIL=person({skin:'#8a5a3a',top:'kurta',topCol:'#e0a040',bottom:'dhoti',botCol:'#ece4d2',hair:RH.short('#17120e'),beard:'#1a1410',tilak:'#e8501a',prop:PROP.lamp});
const LV={};
function setup(){LV.pil=liveFig(PIL,(lt,t)=>idle({rsh:.5,rel:-1.5,lsh:.12,lel:.1},t,1,.8))}
function cave(t,o={}){const bg=x.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#1a0e08');bg.addColorStop(.5,'#3a1e10');bg.addColorStop(1,'#140a06');x.fillStyle=bg;x.fillRect(-200,-200,W+400,H+400);
  // rock layers + roof opening light shaft
  for(let i=0;i<9;i++){x.fillStyle=['#4a2814','#5a3218','#3e2212'][i%3];x.beginPath();x.moveTo(-200,180+i*110);for(let k=0;k<=12;k++)x.lineTo(k*110-100,180+i*110+Math.sin(k*1.7+i)*26);x.lineTo(W+200,280+i*110);x.lineTo(-200,300+i*110);x.closePath();x.globalAlpha=.55;x.fill();x.globalAlpha=1}
  x.save();x.globalCompositeOperation='screen';const sh=x.createLinearGradient(480,0,560,1100);sh.addColorStop(0,'rgba(255,230,180,.35)');sh.addColorStop(1,'rgba(255,200,140,0)');x.fillStyle=sh;x.beginPath();x.moveTo(420,0);x.lineTo(640,0);x.lineTo(860,1150);x.lineTo(260,1150);x.closePath();x.fill();x.restore();
  // pool
  const py=1180;x.fillStyle='#2a1608';x.beginPath();x.ellipse(540,py,520,150,0,0,6.28);x.fill();const pg=x.createRadialGradient(560,py-20,20,540,py,500);pg.addColorStop(0,'#5ad0c0');pg.addColorStop(.5,'#1a8a86');pg.addColorStop(1,'#0a3a3e');x.fillStyle=pg;x.beginPath();x.ellipse(540,py,480,128,0,0,6.28);x.fill();
  x.strokeStyle='rgba(220,255,250,.25)';x.lineWidth=2;for(let i=0;i<5;i++){x.beginPath();x.ellipse(540+Math.sin(t*.6+i)*20,py,120+i*70+((t*30)%70),30+i*18,0,0,6.28);x.stroke()}
  x.fillStyle='#24120a';x.fillRect(-200,1300,W+400,800);x.fillStyle='#3a2010';for(let i=0;i<7;i++){x.fillRect(80+i*130,1300+i*30,180,24)}// steps
  if(o.figs)o.figs();motes(t,24,'rgba(255,210,150,')}
function dive(t,d,o={}){// underwater, d = depth 0..1
  const k=cl(d);const bg=x.createLinearGradient(0,0,0,H);bg.addColorStop(0,lerpC('#3ab8a8','#0a3a3e',k));bg.addColorStop(1,lerpC('#0e5a5a','#020c0e',k));x.fillStyle=bg;x.fillRect(-200,-200,W+400,H+400);
  x.save();x.globalCompositeOperation='screen';for(let i=0;i<6;i++){x.fillStyle='rgba(200,255,240,'+(.07*(1-k))+')';x.beginPath();x.moveTo(300+i*90+Math.sin(t+i)*30,-50);x.lineTo(380+i*90,-50);x.lineTo(500+i*120,H);x.lineTo(360+i*120,H);x.closePath();x.fill()}x.restore();
  x.fillStyle=lerpC('#5a3a20','#140a06',k);x.beginPath();x.moveTo(-200,0);for(let i=0;i<=20;i++)x.lineTo(80+Math.sin(i*1.3+d*8)*60,i*100);x.lineTo(-200,H);x.closePath();x.fill();x.beginPath();x.moveTo(W+200,0);for(let i=0;i<=20;i++)x.lineTo(W-80+Math.sin(i*1.1+d*9)*60,i*100);x.lineTo(W+200,H);x.closePath();x.fill();
  for(let i=0;i<50;i++){const by=(hash(i)*H-t*(40+hash(i+2)*60)+H*9)%H;x.fillStyle='rgba(220,255,250,'+(.25+.3*hash(i+5))+')';x.beginPath();x.arc(200+hash(i+3)*680,by,2+hash(i+1)*3,0,6.28);x.fill()}
  if(o.fish){for(let i=0;i<4;i++){const fx=((t*60*(1+i*.3)+i*300)%1300)-100,fy=500+i*190+Math.sin(t*2+i)*20;x.save();x.translate(fx,fy);x.fillStyle=lerpC('#c8a060','#5a4a30',k);x.beginPath();x.ellipse(0,0,42,14,0,0,6.28);x.fill();x.beginPath();x.moveTo(-38,0);x.lineTo(-62,-14);x.lineTo(-62,14);x.closePath();x.fill();x.restore()}}
  // depth readout
  x.save();x.fillStyle='rgba(6,14,16,.7)';rr(780,520,220,300,18);x.fill();x.strokeStyle='rgba(120,230,220,.5)';x.lineWidth=2;x.stroke();x.font=F(700,30);x.textAlign='center';x.fillStyle='#9fe8e0';x.fillText('गहराई',890,570);x.font=F(800,62);x.fillStyle='#e8fffb';x.fillText(o.read||Math.round(d*45)+' मी',890,660);x.fillStyle='rgba(120,230,220,.3)';x.fillRect(810,720,160,10);x.fillStyle='#9fe8e0';x.fillRect(810,720,160*k,10);x.restore()}
function lerpC(a,b,k){const A=hx2rgb(a),B=hx2rgb(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*cl(k))).join(',')+')'}
function S1(lt,t){const T2=R(2);const d=lt<T2?ss(lt/T2)*.75:.75+.05*Math.sin(lt);dive(t,d,{fish:lt>T2-.4,read:lt>1.8&&lt<T2+.2?'???':null});tape(lt<T2?'इस कुंड का तल…':'इतना साफ़ पानी',540,250,74,cl(lt/.3));if(lt>R(1)&&lt<T2+.3)lab('आज तक किसी ने नहीं देखा',540,420,44,(lt-R(1))/.4,'#FFB547')}
function S2(lt,t){// legend tease: Bhim with gada in torchlight silhouette
  cave(t,{});const p=idle(smoothPose(POSE.holdGada,POSE.strikeUp,ss((lt-.4)/1.0)),t,2,.7);putFig(figCanvas(BHIM,p),540,1520,900,ss(lt/.5));tape('कहते हैं… भीम ने बनाया',540,250,66,cl(lt/.3))}
function S3(lt,t){kb(lt,4.4,1.12,1.0,540,1100,540,1060,()=>cave(t,{figs:()=>{LV.pil.draw(lt,t);putFig(LV.pil.img,860,1310,520,1)}}));tape('भीमकुंड • छतरपुर (MP)',540,250,64,cl(lt/.3));if(lt>R(8)-R(7))lab('गुफा के अंदर',300,520,44,(lt-(R(8)-R(7)))/.4);if(lt>R(9)-R(7))lab('नीला पानी',540,1000,44,(lt-(R(9)-R(7)))/.4,'#bff0ea')}
function S4(lt,t){const T11=R(11)-R(10),T12=R(12)-R(10),T13=R(13)-R(10);// Draupadi faints, Bhim strikes, water bursts
  const bg=x.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#2a1810');bg.addColorStop(.6,'#8a4a24');bg.addColorStop(1,'#2a160a');x.fillStyle=bg;x.fillRect(0,0,W,H);
  const sg=x.createRadialGradient(540,900,40,540,900,700);sg.addColorStop(0,'rgba(255,190,110,.45)');sg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sg;x.fillRect(0,0,W,H);x.fillStyle='#3a2010';x.fillRect(0,1420,W,600);speckC(0,1420,W,500,300,['#2a160a','#5a3418'],5);
  tape('कथा है…',540,250,74,cl(lt/.3));
  const faint=ss((lt-T11+.2)/1.2);putFig(figCanvas(DRAU,idle(smoothPose(POSE.stand,POSE.faint,faint),t,3,.6)),280,1460,660,1);
  const up=ss((lt-T12+.9)/.7),down=ss((lt-T12)/.35);const bp=smoothPose(smoothPose(POSE.holdGada,POSE.strikeUp,up),POSE.strikeDown,down);putFig(figCanvas(BHIM,idle(bp,t,4,.5)),720,1460,820,1);
  if(lt>T12+.2){const s=ss((lt-T12-.2)/1.2);x.save();for(let i=0;i<60;i++){const a=-Math.PI/2+(hash(i)-.5)*1.4,r=s*(200+hash(i+3)*380);x.fillStyle='rgba(150,240,230,'+(.7*(1-s*.5))+')';x.beginPath();x.arc(820+Math.cos(a)*r,1460+Math.sin(a)*r+s*s*120,4+hash(i+1)*6,0,6.28);x.fill()}
    x.fillStyle='rgba(60,180,170,.85)';x.beginPath();x.ellipse(800,1480,240*s,40*s,0,0,6.28);x.fill();x.restore();if(lt>T13)lab('पानी फूट पड़ा',540,420,46,(lt-T13)/.4,'#bff0ea')}
  else if(lt>T11)lab('द्रौपदी प्यास से बेहोश',540,420,44,(lt-T11)/.4)}
function S5(lt,t){kb(lt,5.6,1.0,1.18,540,1150,540,1180,()=>cave(t,{}));tape('तल मिलता क्यों नहीं?',540,250,68,cl(lt/.3));if(lt>R(16)-R(14))lab('जवाब: नीचे छिपी गुफाओं में…',540,420,44,(lt-(R(16)-R(14)))/.4)}
function S6(lt,t){const T19=R(19)-R(18),T20=R(20)-R(18),T21=R(21)-R(18);// karst cross-section
  x.fillStyle='#24140a';x.fillRect(0,0,W,H);const top=520;const sk=x.createLinearGradient(0,0,0,top);sk.addColorStop(0,'#3a2a20');sk.addColorStop(1,'#a87a4a');x.fillStyle=sk;x.fillRect(0,0,W,top);
  for(let i=0;i<8;i++){x.fillStyle=['#c8a878','#b8946a','#d0b080','#a8845a'][i%4];x.fillRect(0,top+i*150,W,150);x.strokeStyle='rgba(60,40,20,.25)';x.lineWidth=2;for(let k=0;k<12;k++){x.beginPath();x.moveTo(k*100+(i%2)*50,top+i*150);x.lineTo(k*100+(i%2)*50,top+i*150+150);x.stroke()}}
  lab('डोलोमाइट-चूना पत्थर',540,top+70,38,1);
  const dis=ss((lt-T19)/2.2);x.fillStyle='rgba(30,120,120,.9)';[[220,1320,90],[400,1380,110],[580,1360,100],[760,1300,90],[900,1250,70]].forEach(([cx,cy,r],i)=>{x.beginPath();x.ellipse(cx,cy,r*dis,r*.55*dis,0,0,6.28);x.fill()});
  if(dis>0&&lt<T20)for(let i=0;i<20;i++){x.fillStyle='rgba(120,220,220,.6)';const yy=top+((t*120+i*60)%700);x.fillRect(300+hash(i)*500,yy,3,14)}
  if(lt>T20){const c=ss((lt-T20)/1.4);x.fillStyle='rgba(30,140,140,.95)';x.beginPath();x.moveTo(470,top);x.lineTo(650,top);x.lineTo(650-30*c,top+780*c);x.lineTo(470+30*c,top+780*c);x.closePath();x.fill();for(let i=0;i<10;i++){x.fillStyle='#6a4a2a';x.fillRect(480+hash(i)*150,top+780*c+hash(i+2)*30,18,12)}}
  if(lt>T21){x.save();x.strokeStyle='rgba(246,231,200,.9)';x.lineWidth=3;x.beginPath();x.moveTo(720,top);x.lineTo(720,top+780);x.stroke();x.restore();lab('~45 मीटर',840,top+400,44,(lt-T21)/.4,'#FFB547')}
  tape(lt<T20?'पानी पत्थर घोलता है':'छत गिरी → कुंड बना',540,250,66,cl(lt/.3))}
function S7(lt,t){const d=.8+.2*ss(lt/3);dive(t,d,{read:'???'});const R0=180+((t*80)%220);x.strokeStyle='rgba(140,240,230,.35)';x.lineWidth=3;for(let i=0;i<3;i++){x.beginPath();x.arc(420,1100,(R0+i*110)%440,0,6.28);x.stroke()}
  tape('नीचे: पानी भरी गुफाओं का जाल',540,250,58,cl(lt/.3));if(lt>R(24)-R(22))lab('आज तक किसी ने खोजा ही नहीं',540,420,44,(lt-(R(24)-R(22)))/.4,'#FFB547')}
function OUT(lt,t){outroCine(lt,t,l=>{cave(t,{})},{t1:'सुना था?',cmt:'भीमकुंड',c:.7,s:2.9})}
const SCN=[{at:0,f:S1},{at:R(4),f:S2,tr:'dip',d:.6},{at:R(7),f:S3,tr:'dip',d:.6},{at:R(10),f:S4,tr:'dip',d:.6},{at:R(14),f:S5,tr:'dip',d:.6},{at:R(18),f:S6,tr:'dip',d:.6},{at:R(22),f:S7,tr:'dip',d:.6},{at:R(25),f:OUT,tr:'fade',d:.5}];
function events(){ev(0,'water',.6);ev(0,'drone',.6);ev(R(1),'hit',.55);ev(R(4)-.3,'whoosh',.4);ev(R(5),'shankh',.45);ev(R(6),'hit',.6);ev(R(7)-.3,'whoosh',.4);ev(R(7),'wind',.4);ev(R(10)-.3,'whoosh',.4);ev(R(12),'boom',.6);ev(R(13),'water',.7);
  ev(R(14)-.3,'whoosh',.4);ev(R(16),'riser',.7);ev(R(17),'hit',.55);ev(R(18)-.3,'whoosh',.4);ev(R(19),'water',.4);ev(R(20),'rumble',.6);ev(R(21),'hit',.5);ev(R(22)-.3,'whoosh',.4);ev(R(22),'water',.5);ev(R(24),'boom',.4);outroCineEv(R(25),{c:.7,s:2.9})}
