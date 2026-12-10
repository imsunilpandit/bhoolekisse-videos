var BIGF=1,CAPY=1660;
// Ratneshwar Mahadev (Kashi) — mature cinematic. PALETTE: hazy Ganga morning — pearl grey, sandstone ochre, river jade. Signature: protractor overlay comparing the 9° lean to Pisa (~4°), and a time-lapse of floods sinking the foundation.
useStyle('cine',()=>{grade(1,'rgba(220,180,120,.08)');bars(1)});const R=k=>P[k];const RAAZ=P[13],OUTRO=P[18];
KEYW=['पीसा','नौ','डिग्री','गंगा','रत्नेश्वर','मणिकर्णिका','माँ','"मातृ-ऋण','क्यों?','नींव','नरम','बाढ़','झुक'];
const BOAT=person({skin:'#7a4e32',top:'kurta',topCol:'#e8e0d0',bottom:'dhoti',botCol:'#d8d0c0',hair:RH.short('#17120e'),mous:'#17120e',crown:turban('#e8e0d0')});
const MOTHER=person({female:1,skin:'#b88060',top:'blouse',topCol:'#e8e0d0',bottom:'saree',botCol:'#f0ece4',pallu:'#f0ece4',hair:RH.bun('#5a5450'),hairBack:RH.bunBack('#5a5450')});
const SON=person({skin:'#a8714a',top:'kurta',topCol:'#d8a040',bottom:'dhoti',botCol:'#f0e6d0',hair:RH.short('#14100c'),mous:'#14100c'});
const LV={};
function setup(){LV.b=LIVE(BOAT,(lt,t)=>idle(smoothPose({rsh:.6,rel:-1.2,lsh:.5,lel:-1.3},{rsh:.6,rel:-1.2,lsh:1.45,lel:-.15,head:-.08},ss((lt-3.0)/.6)),t,1,.7));LV.m=LIVE(MOTHER,(lt,t)=>idle(smoothPose({head:.2,lsh:.15,rsh:.15},Object.assign({},POSE.bless,{head:.12}),ss((lt-1.6)/.9)),t,2,.6));LV.s=LIVE(SON,(lt,t)=>idle(smoothPose(POSE.namaste,Object.assign({},POSE.namaste,{head:.32,lean:-.05}),ss((lt-1.8)/.9)),t,3,.6))}
function shikhara(cx,by,s,lean){x.save();x.translate(cx,by);x.rotate(lean);x.scale(s,s);const st='#b89068',dk='#7a5a3a';x.fillStyle=dk;x.fillRect(-120,-160,240,160);x.fillStyle='#2a1a10';x.fillRect(-36,-130,72,130);
  for(let i=0;i<9;i++){const w=120-i*11,y=-160-i*52;x.fillStyle=i%2?st:shd(st,-.08);x.beginPath();x.moveTo(-w,y);x.lineTo(-w+8,y-52);x.lineTo(w-8,y-52);x.lineTo(w,y);x.closePath();x.fill();x.fillStyle='rgba(0,0,0,.15)';x.fillRect(-w,y-6,w*2,6)}
  x.fillStyle=st;x.beginPath();x.ellipse(0,-640,34,16,0,0,6.28);x.fill();x.fillStyle='#c9a227';x.fillRect(-4,-700,8,60);x.restore()}
function ghat(t,wl,o={}){skyV(['#a8a8a0','#d8d0c0','#e8dcc4']);glowAt(820,500,300,'rgba(255,240,210,.6)');
  for(let i=0;i<6;i++){x.fillStyle=['#a89070','#9a8060','#b8a080'][i%3];x.fillRect(i*190-40,560+hash(i)*80,170,500)}// riverside buildings
  ghatSteps(1000);shikhara(560,1340+(o.sink||0),o.s||1,o.lean??.157);river(t,lerp(1500,1180,wl),'#7a8a7a','#3a4a44',6);if(o.figs)o.figs();mist(t,1150,.18)}
function S1(lt,t){const T2=R(2),T3=R(3);kb(lt,R(5),1.2,1.0,560,1000,540,1050,()=>ghat(t,lt>T3?ss((lt-T3)/2):0,{}));putLive(LV.b,lt,t,870-180*ss((lt-T3)/1.4),1210,720,1-ss((lt-T3)/1.2));
  if(lt>T2-.3&&lt<T3+.4){const p=ss((lt-T2+.3)/.6);x.save();x.strokeStyle='rgba(255,181,71,.95)';x.lineWidth=4;x.beginPath();x.moveTo(560,1340);x.lineTo(560,640);x.stroke();x.beginPath();x.moveTo(560,1340);x.lineTo(560+Math.sin(.157)*700,1340-Math.cos(.157)*700);x.stroke();x.beginPath();x.arc(560,1340,300,-Math.PI/2,-Math.PI/2+.157*p);x.stroke();x.restore();lab('~9°',700,1000,56,p,'#FFB547');lab('पीसा ~4°',300,1000,40,p)}
  tape(lt<R(1)?'ये मंदिर…':(lt<T3?'पीसा से ज़्यादा झुका':'गंगा में डूबा'),540,250,70,cl(lt/.3))}
function S2(lt,t){kb(lt,4.6,1.0,1.08,540,1050,520,1000,()=>ghat(t,.2,{figs:()=>putLive(LV.b,lt,t,860,1240,720,1)}));tape('रत्नेश्वर महादेव • काशी',540,250,64,cl(lt/.3));if(lt>R(6)-R(5))lab('मणिकर्णिका घाट के पास',540,420,44,(lt-(R(6)-R(5)))/.4)}
function S3(lt,t){dusk(['#2a2024','#6a4a3a','#c89a6a','#2a1a10']);shikhara(540,1410,.6,0);putLive(LV.m,lt,t,360,1440,600,1);putLive(LV.s,lt,t,690,1440,660,1);motes(t,24);
  tape('कहते हैं…',540,250,74,cl(lt/.3));if(lt>R(9)-R(7))lab('"मातृ-ऋण मंदिर"',540,420,48,(lt-(R(9)-R(7)))/.4,'#FFE2B0');else lab('माँ का क़र्ज़',540,420,46,(lt-.4)/.4)}
function S4(lt,t){x.save();camT(1.05+.08*ss(lt/4));ghat(t,.25,{});x.restore();putLive(LV.s,lt,t,840,1230,740,1);tape('ये झुका क्यों?',540,250,74,cl(lt/.3));if(lt>R(11)-R(10))lab('जवाब: इसकी नींव में…',540,420,46,(lt-(R(11)-R(10)))/.4)}
function S5(lt,t){const T14=R(14)-R(13),T15=R(15)-R(13),T16=R(16)-R(13);// cut-away: soft soil, floods, gradual lean
  skyV(['#a8a8a0','#d8d0c0']);x.fillStyle='#6a5a44';x.fillRect(0,1100,W,900);for(let i=0;i<6;i++){x.fillStyle=['#7a6a50','#5a4a38','#8a7a5c'][i%3];x.fillRect(0,1100+i*140,W,140)}speckC(0,1100,W,800,600,['#4a3a28','#9a8a6a'],5);
  const cyc=lt>T15?((lt-T15)%1.6)/1.6:0,flood=lt>T15?Math.sin(cyc*Math.PI):0,lean=lt<T15?.02:lerp(.02,.157,ss((lt-T15)/3.2));
  x.fillStyle='rgba(90,110,100,.85)';x.fillRect(720,lerp(1110,1000,flood),W,lerp(40,260,flood));x.fillRect(720,1110,W,120);shikhara(560,1100,.8,lean);
  if(lt>T14){x.save();x.globalAlpha=.6;for(let i=0;i<40;i++){x.fillStyle='#4a3a28';x.beginPath();x.arc(420+hash(i)*300+(lt>T15?Math.sin(t*2+i)*20:0),1120+hash(i+2)*160,5,0,6.28);x.fill()}x.restore();lab('नदी किनारे की नरम मिट्टी',540,1260,42,(lt-T14)/.4)}
  if(lt>T15)lab('हर साल बाढ़',300,960,42,(lt-T15)/.4,'#bfe6ea');tape(lt<T16?'नींव का राज़':'धीरे-धीरे झुका',540,250,70,cl(lt/.3))}
function OUT(lt,t){outroCine(lt,t,l=>{ghat(t,.3,{})},{t1:'देखा है?',cmt:'हर हर महादेव',c:.8,s:2.8})}
const SCN=[{at:0,f:S1},{at:R(5),f:S2,tr:'fade',d:.5},{at:R(7),f:S3,tr:'dip',d:.6},{at:R(10),f:S4,tr:'dip',d:.6},{at:R(13),f:S5,tr:'dip',d:.6},{at:R(18),f:OUT,tr:'fade',d:.5}];
function events(){ev(0,'drone',.6);ev(0,'water',.4);ev(R(1),'hit',.6);ev(R(2),'hit',.4);ev(R(3),'water',.6);ev(R(5)-.3,'whoosh',.4);ev(R(5),'bell',.5);ev(R(7)-.3,'whoosh',.4);ev(R(10)-.3,'whoosh',.4);ev(R(11),'riser',.7);ev(R(12),'hit',.55);ev(R(13),'rumble',.5);ev(R(15),'wave',.6);ev(R(17),'boom',.4);outroCineEv(R(18),{c:.8,s:2.8})}
