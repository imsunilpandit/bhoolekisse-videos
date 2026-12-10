var BIGF=1,CAPY=1660;
// Chillai Kalan + Kangri — mature cinematic. PALETTE: snow blue-white night + ember orange glow inside the pheran (warm/cold contrast). Signature: thermal "X-ray" through the pheran showing the kangri heat bubble.
useStyle('cine',()=>{grade(1,'rgba(150,180,230,.08)');bars(1)});const R=k=>P[k];const RAAZ=P[14],OUTRO=P[19];
KEYW=['आग','कोयले','चालीस','कश्मीर','चिल्लई','इक्कीस','काँगड़ी','मिट्टी','विलो','फिरन','क्यों','टोकरी','धीरे-धीरे','ढीला','सावधानी','"कश्मीर"'];
const PHER=(col,fem)=>person({female:fem,skin:fem?'#e0b090':'#d8a880',top:'kurta',topCol:col,bottom:'pants',botCol:shd(col,-.2),hair:fem?RH.bun('#2a1a14'):RH.short('#2a1a14'),hairBack:fem?RH.bunBack('#2a1a14'):null,mous:fem?null:'#3a2a20',beard:fem?null:'#3a2a20',crown:fem?(g,u,sp,rx,ry)=>{g.fillStyle='#8a2a3a';g.beginPath();g.ellipse(0,-ry*.5,rx*1.15,ry*.75,0,Math.PI,0);g.fill()}:(g,u,sp,rx,ry)=>{g.fillStyle='#5a4a3a';g.beginPath();g.ellipse(0,-ry*.62,rx*1.0,u*.2,0,Math.PI,0);g.fill()}});
const MAN=PHER('#7a6a5a',0),WOM=PHER('#5a3a5a',1);
const LV={};
function setup(){LV.m=LIVE(MAN,(lt,t)=>idle({lsh:.05,lel:.05,rsh:.05,rel:.05,breath:1},t,1,.8));LV.w=LIVE(WOM,(lt,t)=>idle({lsh:.05,lel:.05,rsh:.05,rel:.05},t,2,.8))}
function town(t,o={}){skyV(['#0a1020','#1c2a44','#3a4a68']);for(let i=0;i<50;i++){x.fillStyle='rgba(255,255,255,'+(.3+.4*hash(i))+')';x.fillRect(hash(i+2)*W,hash(i+5)*700,2,2)}snowPeaks(1000,'#2a3448','#e8eef6',5);
  x.fillStyle='#7c8aa0';x.fillRect(-100,1250,W+200,800);for(let i=0;i<3;i++)kashHouse(180+i*360,1260,.75);for(let i=0;i<4;i++){x.strokeStyle='#2a2420';x.lineWidth=8;x.beginPath();x.moveTo(90+i*300,1250);x.lineTo(90+i*300,980);x.stroke();for(let k=0;k<6;k++){x.lineWidth=3;x.beginPath();x.moveTo(90+i*300,1000+k*40);x.lineTo(90+i*300+(k%2?50:-50),970+k*40);x.stroke()}}
  if(o.figs)o.figs();snowFall(t,140,.85)}
function pheranGlow(cx,feet,h,p,t){if(BIGF&&feet>=1380){feet=1770-(1500-feet)*.5;h=Math.min(1120,h*1.7);cx=Math.max(170,Math.min(910,540+(cx-540)*1.12))}const s=h/1400;glowAt(cx,feet-h*.48,h*.28,'rgba(255,140,40,'+(.45*p)+')')}
function S1(lt,t){const T2=R(2),T3=R(3);if(lt<T2){kb(lt,T2,1.2,1.05,540,1100,540,1060,()=>town(t,{figs:()=>{putLive(LV.m,lt,t,380,1440,620,1);putLive(LV.w,lt,t,720,1440,580,1);pheranGlow(380,1440,620,.6+.2*Math.sin(t*3),t);pheranGlow(720,1440,580,.6+.2*Math.sin(t*3+1),t)}}));tape(lt<R(1)?'कपड़ों के अंदर…':'आग!',540,250,78,cl(lt/.3))}
  else{const l=lt-T2;x.fillStyle='#120a08';x.fillRect(0,0,W,H);kangri(540,1000,2.2,t,1);tape(lt<T3?'जलते कोयले':'पूरे 40 दिन!',540,250,78,cl(l/.3))}}
function S2(lt,t){kb(lt,4.6,1.0,1.1,540,1100,540,1050,()=>town(t,{}));putLive(LV.m,lt,t,300,1440,620,1);pheranGlow(300,1440,620,.5,t);tape('चिल्लई कलां • कश्मीर',540,250,64,cl(lt/.3));if(lt>R(6)-R(5))lab('21 दिसंबर → 31 जनवरी',540,420,46,(lt-(R(6)-R(5)))/.4,'#bfe6ff')}
function S3b(lt,t){const T8=R(8)-R(7),T9=R(9)-R(7),T10=R(10)-R(7);x.fillStyle='#120c0a';x.fillRect(0,0,W,H);glowAt(540,1000,600,'rgba(255,140,50,.3)');
  if(lt<T10){kangri(540,1000,2.4,t,1);if(lt>T8)lab('मिट्टी का बर्तन',300,780,40,(lt-T8)/.4,'#FFB547');if(lt>T9)lab('विलो की टोकरी',780,1240,40,(lt-T9)/.4,'#FFE2B0');tape('काँगड़ी',540,250,82,cl(lt/.3))}
  else{const l=lt-T10;putLive(LV.m,l,t,540,1500,820,1);pheranGlow(540,1500,820,ss(l/.6),t);tape('फिरन के अंदर',540,250,74,cl(l/.3))}}
function S4(lt,t){kb(lt,R(14)-R(11),1.0,1.12,540,1100,540,1060,()=>town(t,{figs:()=>{putLive(LV.w,lt,t,540,1440,620,1);pheranGlow(540,1440,620,.7,t)}}));tape('कपड़े जलते क्यों नहीं?',540,250,66,cl(lt/.3));if(lt>R(12)-R(11))lab('जवाब: मिट्टी और टोकरी में…',540,420,46,(lt-(R(12)-R(11)))/.4)}
function S5b(lt,t){const T15=R(15)-R(14),T16=R(16)-R(14),T17=R(17)-R(14);x.fillStyle='#06080e';x.fillRect(0,0,W,H);
  // thermal cross-section of a person in pheran
  const h=900,feet=1520,cx=540;x.save();x.globalAlpha=.35;putLive(LV.m,lt,t,cx,feet,h,1);x.restore();
  const g=x.createRadialGradient(cx,feet-h*.45,10,cx,feet-h*.45,h*.42);g.addColorStop(0,'rgba(255,90,20,.95)');g.addColorStop(.35,'rgba(255,180,40,.6)');g.addColorStop(.7,'rgba(80,200,120,.25)');g.addColorStop(1,'rgba(40,80,200,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.translate(cx,feet-h*.42);x.scale(.9,.9);kangri(0,0,1,t,0);x.restore();
  if(lt<T15)lab('मिट्टी: गर्मी धीरे-धीरे',540,420,44,(lt-.2)/.4,'#FFB547');else if(lt<T16){lab('टोकरी: शरीर से दूरी',540,420,44,(lt-T15)/.4);x.strokeStyle='rgba(191,230,255,.8)';x.lineWidth=3;x.setLineDash([10,8]);x.strokeRect(cx-110,feet-h*.42-120,220,220);x.setLineDash([])}
  else if(lt<T17)lab('ढीला फिरन: गर्म हवा अंदर',540,420,42,(lt-T16)/.4,'#bfe6ff');else lab('⚠ सावधानी ज़रूरी',540,420,46,(lt-T17)/.4,'#ff9a70');tape('गरमाहट का राज़',540,250,70,cl(lt/.3))}
function OUT(lt,t){outroCine(lt,t,l=>{town(t,{figs:()=>{putLive(LV.m,9,t,380,1440,620,1);putLive(LV.w,9,t,720,1440,580,1)}})},{t1:'पता था?',cmt:'कश्मीर',c:.7,s:2.6})}
function S5(lt,t){x.save();camT(1+.1*ss(lt/9),540,1050);S5b(lt,t);x.restore()}
function S3(lt,t){x.save();camT(1+.12*ss(lt/4)-.0,540,1000);S3b(lt,t);x.restore()}
const SCN=[{at:0,f:S1},{at:R(5),f:S2,tr:'dip',d:.6},{at:R(7),f:S3,tr:'dip',d:.6},{at:R(11),f:S4,tr:'dip',d:.6},{at:R(14),f:S5,tr:'dip',d:.6},{at:R(19),f:OUT,tr:'fade',d:.5}];
function events(){ev(0,'wind',.7);ev(0,'drone',.4);ev(R(1),'hit',.55);ev(R(2),'fire',1);ev(R(4),'hit',.5);ev(R(5)-.3,'whoosh',.4);ev(R(5),'wind',.6);ev(R(7)-.3,'whoosh',.4);ev(R(7),'fire',1);ev(R(11)-.3,'whoosh',.4);ev(R(12),'riser',.7);ev(R(13),'hit',.55);ev(R(14),'drone',.5);ev(R(17),'hit',.4);outroCineEv(R(19),{c:.7,s:2.6})}
