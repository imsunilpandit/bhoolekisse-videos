var BIGF=1,CAPY=1660;
// Konark Sun Temple — mature cinematic. PALETTE: laterite rust + khondalite grey + sea-dawn peach. Signature: a real-time sundial — the axle's shadow sweeps across the 8 spokes with a clock readout.
useStyle('cine',()=>{grade(1,'rgba(240,150,90,.10)');bars(1)});const R=k=>P[k];const RAAZ=P[13],OUTRO=P[17];
KEYW=['पहिया','समय','आठ','परछाई','घड़ी','कोणार्क','सूर्य','चौबीस','सात','घोड़े,','कैसे','सूरज','तीन','धुरी','गाइड','देव"'];
const GUIDE=person({skin:'#8a5a3a',top:'kurta',topCol:'#e8e0d0',bottom:'pants',botCol:'#4a4a50',hair:RH.short('#2a2420'),mous:'#2a2420',shawl:'#c8501e'});
const TOUR=person({female:1,skin:'#c08860',top:'kurta',topCol:'#2a5a6a',bottom:'pants',botCol:'#d8d0c0',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1});
const LV={};
function setup(){LV.g=LIVE(GUIDE,(lt,t)=>idle(smoothPose(POSE.stand,{rsh:1.1,rel:-.3},ss((lt-.5)/1)),t,1,.7));LV.t=LIVE(TOUR,(lt,t)=>idle({head:-.1,lsh:.15,rsh:.15},t,2,.7))}
function templeWall(t,o={}){skyV(['#5a4a5a','#d8906a','#f0c8a0']);glowAt(820,640,320,'rgba(255,230,180,.7)');
  x.fillStyle='#6a4a3a';x.fillRect(-100,500,W+200,1000);for(let r=0;r<10;r++)for(let q=0;q<8;q++){x.fillStyle=(r+q)%2?'#7a5a46':'#6a4a3a';x.fillRect(q*150-40+(r%2)*75,500+r*100,146,96)}
  for(let i=0;i<12;i++){x.fillStyle='rgba(40,24,16,.35)';x.fillRect(i*95,520,60,40)}x.fillStyle='#4a3428';x.fillRect(-100,1460,W+200,600);if(o.figs)o.figs()}
function shadowAng(lt,sp=.25){return -Math.PI*.9+lt*sp}
function S1(lt,t){const T2=R(2),T3=R(3);templeWall(t,{});const r=lerp(380,330,ss(lt/R(5)));stoneWheel(540,1060,r,0,lt>T3?shadowAng(lt,.35):null);if(lt>T2)putLive(LV.t,lt,t,880,1480,520,ss((lt-T2)/.6));
  if(lt>T2&&lt<T3+.4){for(let k=0;k<8;k++){const a=k/8*6.28+(-Math.PI/2);const px=540+Math.cos(a)*r*.72,py=1060+Math.sin(a)*r*.72;lab(String(k+1),px,py,30,(lt-T2-k*.1)/.3,'#FFB547')}}
  if(lt>T3){const hrs=6+((shadowAng(lt,.35)+Math.PI*.9)/(Math.PI*2))*24;lab((Math.floor(hrs)%24)+':'+String(Math.floor((hrs%1)*60)).padStart(2,'0'),540,1530,46,(lt-T3)/.4,'#FFE2B0')}
  tape(lt<R(1)?'ये पत्थर का पहिया…':(lt<T2?'आज भी समय बताता है':(lt<T3?'आठ बड़ी तीलियाँ':'परछाई = घड़ी')),540,250,62,cl(lt/.3))}
function S2(lt,t){skyV(['#4a4a6a','#d88a6a','#f4d0a8']);glowAt(760,700,360,'rgba(255,230,180,.7)');x.fillStyle='#a8a090';x.fillRect(-100,1350,W+200,700);const k=ss(lt/5);x.save();x.translate(540,1350);x.scale(1.05-.1*k,1.05-.1*k);
  x.fillStyle='#6a4a3a';x.beginPath();x.moveTo(-380,0);x.lineTo(-300,-260);x.lineTo(300,-260);x.lineTo(380,0);x.closePath();x.fill();for(let i=0;i<7;i++){x.fillStyle=shd('#7a5a46',-i*.03);x.beginPath();x.moveTo(-280+i*14,-260-i*70);x.lineTo(-250+i*20,-330-i*70);x.lineTo(250-i*20,-330-i*70);x.lineTo(280-i*14,-260-i*70);x.closePath();x.fill()}
  for(let i=0;i<6;i++)stoneWheel(-330+i*130,-40,48,0);x.restore();for(let i=0;i<3;i++)horse(150+i*90,1500,.45,'#9a7a5a',t,i,0);tape('कोणार्क सूर्य मंदिर',540,250,68,cl(lt/.3));if(lt>R(6)-R(5))lab('पत्थर का सूर्य-रथ',540,420,46,(lt-(R(6)-R(5)))/.4,'#FFB547')}
function S3(lt,t){const T8=R(8)-R(7),T9=R(9)-R(7);skyV(['#2a1a3a','#a85a3a','#f0b060','#3a2410']);halo(540,560,220,t);putFig(figCanvas(SURYA,idle(POSE.bless,t,4,.6)),540,1000,640,1);
  for(let i=0;i<7;i++)horse(80+i*140,1400,.62,i%2?'#f0ece4':'#e8e0d0',t,i,1);for(let i=0;i<4;i++)stoneWheel(170+i*250,1520,70,t*2);
  if(lt<T8)lab('24 पहिए',540,1100,46,(lt-.3)/.4,'#FFB547');else lab('7 घोड़े',540,1100,46,(lt-T8)/.4,'#FFB547');tape('सूर्य देव का रथ',540,250,70,cl(lt/.3))}
function S4(lt,t){templeWall(t,{figs:()=>{putLive(LV.t,lt,t,860,1480,520,1)}});stoneWheel(420,1060,330,0,shadowAng(lt,.2));tape('पहिया घड़ी कैसे बना?',540,250,64,cl(lt/.3));if(lt>R(11)-R(10))lab('जवाब: सूरज की चाल में…',540,420,46,(lt-(R(11)-R(10)))/.4)}
function S5(lt,t){const T14=R(14)-R(13),T15=R(15)-R(13),T16=R(16)-R(13);templeWall(t,{figs:()=>{putLive(LV.g,lt>T16-.6?lt-T16+.6:0,t,900,1480,540,1)}});const ang=shadowAng(lt+2,.32);stoneWheel(480,1040,360,0,lt>T15-.2?ang:null);
  if(lt<T15){for(let k=0;k<8;k++){const a0=-Math.PI/2+k/8*6.28;x.save();x.globalAlpha=.22*ss((lt-k*.12)/.4);x.fillStyle=k%2?'#FFB547':'#FFE2B0';x.beginPath();x.moveTo(480,1040);x.arc(480,1040,330,a0,a0+6.28/8);x.closePath();x.fill();x.restore()}lab(lt<T14?'8 हिस्से':'हर हिस्सा ≈ 3 घंटे',540,420,46,lt/.4,'#FFB547')}
  else{const hrs=6+((ang+Math.PI*.9)/(Math.PI*2))*24;lab('समय ≈ '+(Math.floor(hrs)%24)+':'+String(Math.floor((hrs%1)*60)).padStart(2,'0'),540,420,48,(lt-T15)/.4,'#FFE2B0')}tape('धुरी की परछाई',540,250,70,cl(lt/.3))}
function OUT(lt,t){outroCine(lt,t,l=>{templeWall(t,{});stoneWheel(540,1060,330,0,shadowAng(t,.2))},{t1:'गए हैं?',cmt:'जय सूर्य देव',c:.7,s:2.7})}
const SCN=[{at:0,f:S1},{at:R(5),f:S2,tr:'dip',d:.6},{at:R(7),f:S3,tr:'dip',d:.6},{at:R(10),f:S4,tr:'dip',d:.6},{at:R(13),f:S5,tr:'fade',d:.5},{at:R(17),f:OUT,tr:'fade',d:.5}];
function events(){ev(0,'drone',.6);ev(0,'wind',.3);ev(R(1),'hit',.6);ev(R(2),'hit',.4);ev(R(3),'riser',.4);ev(R(5)-.3,'whoosh',.4);ev(R(5),'shankh',.5);ev(R(7)-.3,'whoosh',.4);ev(R(7),'bell',.5);ev(R(10)-.3,'whoosh',.4);ev(R(11),'riser',.7);ev(R(12),'hit',.55);ev(R(14),'hit',.4);ev(R(16),'bell',.4);outroCineEv(R(17),{c:.7,s:2.7})}
