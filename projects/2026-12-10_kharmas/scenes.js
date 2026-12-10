var BIGF=1,CAPY=1660;
// Kharmas — mature cinematic. PALETTE: winter dawn gold + deep indigo. Signature: Surya dev's chariot — tired horses replaced by donkeys (khar), then the zodiac wheel with Sun entering Dhanu.
useStyle('cine',()=>{grade(1,'rgba(230,160,60,.10)');bars(1)});const R=k=>P[k];const RAAZ=P[16],OUTRO=P[21];
KEYW=['महीने','बंद!','सूर्य','गधे','खरमास','सोलह','चौदह','घोड़े','आराम','खर,','क्यों?','आसमान','धनु','गुरु','पूजा,','दान','देव"'];
const BRIDE=person({female:1,skin:'#c08860',top:'blouse',topCol:'#9c1020',bottom:'saree',botCol:'#b01828',border:'#e0b020',pallu:'#b01828',hair:RH.bun('#120e0c'),necklace:'#d4a017',bangle:'#d4a017',bindi:1});
const GROOM=person({skin:'#a8714a',top:'kurta',topCol:'#e8d8b0',bottom:'pants',botCol:'#e8e0d0',crown:turban('#d8a020'),mous:'#14100c'});
const PUND=person({skin:'#93603e',top:'bare',bottom:'dhoti',botCol:'#f0e6d0',shawl:'#c8501e',janeu:1,hair:RH.bald('#2a2420'),tilak:'#f0e0c0',necklace:'#5a321a'});
const LV={};
function setup(){LV.b=LIVE(BRIDE,(lt,t)=>idle(POSE.namaste,t,1,.7));LV.g=LIVE(GROOM,(lt,t)=>idle(POSE.namaste,t,2,.7));LV.p=LIVE(PUND,(lt,t)=>idle(smoothPose(POSE.stand,{rsh:.5,rel:-1.6,lsh:.5,lel:-1.6},ss((lt-.5)/1)),t,3,.7))}
function mandap(t,lt){skyV(['#1a1424','#4a2438','#a8503a','#2a1a10']);glowAt(540,1100,600,'rgba(255,170,90,.35)');x.fillStyle='#3a1e12';x.fillRect(-100,1380,W+200,700);
  for(let i=0;i<4;i++){x.fillStyle='#8a4a1a';x.fillRect(160+i*240,700,22,700)}x.fillStyle='#b01828';x.beginPath();x.moveTo(120,700);x.quadraticCurveTo(540,600,960,700);x.lineTo(960,740);x.quadraticCurveTo(540,640,120,740);x.closePath();x.fill();
  for(let i=0;i<30;i++){x.fillStyle=i%2?'#f6a417':'#e8780e';x.beginPath();x.arc(140+i*28,742+Math.sin(i*.4)*20,9,0,6.28);x.fill()}diya(540,1440,30,t,1)}
function S1(lt,t){const T2=R(2);if(lt<T2){const k=ss(lt/T2);x.save();camT(1.1-.08*k);mandap(t,lt);putLive(LV.b,lt,t,420,1400,560,1);putLive(LV.g,lt,t,660,1400,600,1);x.restore();
    x.save();x.fillStyle='rgba(0,0,0,'+(.6*ss((lt-1.6)/.6))+')';x.fillRect(0,0,W,H);x.restore();tape(lt<R(1)?'एक महीने…':'शादियाँ बंद!',540,250,80,cl(lt/.3))}
  else{const l=lt-T2;skyV(['#2a1a3a','#a85a3a','#f0b060','#3a2410']);const dk=l>=R(4)-R(2);const bob=Math.sin(t*1.4)*6;suryaRath(760,1300+bob,1.0,t,{donkey:dk});halo(760,700+bob,190,t);putFig(figCanvas(SURYA,idle(POSE.bless,t,4,.6)),760,1280+bob,700,1);tape(l<R(4)-R(2)?'सूर्य देव का रथ':'घोड़े नहीं… गधे!',540,250,70,cl(l/.3))}}
function S2(lt,t){skyV(['#0e1428','#2a3a6a','#c88a5a']);for(let i=0;i<60;i++){x.fillStyle='rgba(255,255,255,'+(.3+.5*hash(i))+')';x.fillRect(hash(i+2)*W,hash(i+5)*900,2,2)}
  const k=ss(lt/3.6);x.save();x.translate(540,980);x.rotate(-.2+.2*k);x.font=F(800,96);x.textAlign='center';x.fillStyle='#F6E7C8';x.shadowColor='rgba(255,180,80,.7)';x.shadowBlur=30;x.fillText('खरमास',0,0);x.restore();
  lab('16 दिसंबर → 14 जनवरी',540,1120,48,(lt-.6)/.4,'#FFB547');{const px=lerp(1300,700,ss(lt/4.5));x.save();x.globalAlpha=.9;suryaRath(px,1520,.55,t,{donkey:1,cloud:'rgba(200,170,150,.5)'});putFig(figCanvas(SURYA,idle(POSE.bless,t,4,.6)),px,1510,390,1);x.restore()}tape('एक महीना',540,250,70,cl(lt/.3));motes(t,30)}
function S3(lt,t){const T10=R(10)-R(8),T11=R(11)-R(8);dusk(['#2a1a10','#8a4a24','#e8a050','#3a2414']);x.fillStyle='#c8a070';x.fillRect(0,1380,W,600);
  const swap=ss((lt-T11)/1.2);for(let i=0;i<3;i++){x.save();x.globalAlpha=1-swap;horse(200+i*240,1460,.85,'#e8e0d0',t,i,lt<T10?1:0);x.restore();x.save();x.globalAlpha=swap;donkey(220+i*240,1460,1.15,t,i);x.restore()}
  if(lt<T10){const h=ss(lt/1.0);for(let i=0;i<14;i++){x.fillStyle='rgba(255,230,180,'+(.25*h)+')';x.beginPath();x.arc(100+hash(i)*880,1260+hash(i+2)*60-((t*40+hash(i)*100)%120),4,0,6.28);x.fill()}}
  putFig(figCanvas(SURYA,idle(smoothPose(POSE.stand,POSE.bless,ss((lt-T10+.3)/1)),t,5,.6)),860,1560,860,1);tape(lt<T10?'घोड़े थक गए':(lt<T11?'सूर्य देव ने आराम दिया':'रथ में खर (गधे)'),540,250,64,cl(lt/.3))}
function zodiac(t,lt,hl){x.fillStyle='#070a14';x.fillRect(0,0,W,H);for(let i=0;i<120;i++){x.fillStyle='rgba(255,255,255,'+(.2+.6*hash(i))+')';x.fillRect(hash(i+3)*W,hash(i+9)*H,2,2)}
  const cx=540,cy=900,r=360;x.strokeStyle='rgba(255,200,120,.5)';x.lineWidth=3;x.beginPath();x.arc(cx,cy,r,0,6.28);x.stroke();x.beginPath();x.arc(cx,cy,r*.7,0,6.28);x.stroke();
  const names=['मेष','वृषभ','मिथुन','कर्क','सिंह','कन्या','तुला','वृश्चिक','धनु','मकर','कुंभ','मीन'];names.forEach((n,i)=>{const a=-Math.PI/2+i/12*6.28,on=i===8&&hl;x.strokeStyle='rgba(255,200,120,.3)';x.beginPath();x.moveTo(cx+Math.cos(a-.26)*r*.7,cy+Math.sin(a-.26)*r*.7);x.lineTo(cx+Math.cos(a-.26)*r,cy+Math.sin(a-.26)*r);x.stroke();
    x.font=F(700,on?44:32);x.textAlign='center';x.textBaseline='middle';x.fillStyle=on?'#FFB547':'rgba(246,231,200,.75)';x.fillText(n,cx+Math.cos(a)*r*.85,cy+Math.sin(a)*r*.85)});
  halo(cx,cy-120,90,t);putFig(figCanvas(SURYA,idle(POSE.bless,t,4,.6)),cx,cy+150,360,1);const sa=-Math.PI/2+(7.2+ss(lt/3)*.8)/12*6.28;glowAt(cx+Math.cos(sa)*r*.85,cy+Math.sin(sa)*r*.85,120,'rgba(255,200,90,.7)');x.fillStyle='#ffd060';x.beginPath();x.arc(cx+Math.cos(sa)*r*.85,cy+Math.sin(sa)*r*.85,30,0,6.28);x.fill()}
function S4(lt,t){zodiac(t,lt,lt>R(15)-R(13));tape('ये महीना अशुभ क्यों?',540,250,66,cl(lt/.3));if(lt>R(14)-R(13))lab('जवाब: आसमान के नक्शे में…',540,420,46,(lt-(R(14)-R(13)))/.4)}
function S5(lt,t){const T17=R(17)-R(16),T18=R(18)-R(16);if(lt<T18){zodiac(t,3+lt,1);tape('सूर्य धनु राशि में',540,250,66,cl(lt/.3));if(lt>T17)lab('धनु = गुरु की राशि',540,1250,46,(lt-T17)/.4,'#FFB547')}
  else{const l=lt-T18;kb(l,6,1.05,1.0,540,1000,540,980,()=>{mandap(t,l);putLive(LV.p,l,t,540,1400,620,1);for(let i=0;i<5;i++)diya(260+i*140,1500,20,t,i)});tape('पूजा • दान • जप',540,250,66,cl(l/.3));if(l>R(20)-R(18))lab('शादी नहीं',540,420,46,(l-(R(20)-R(18)))/.4)}}
function OUT(lt,t){outroCine(lt,t,l=>{skyV(['#2a1a3a','#a85a3a','#f0b060','#3a2410']);halo(540,1080,170,t);putFig(figCanvas(SURYA,idle(POSE.bless,t,4,.6)),540,1560,700,1)},{t1:'पता था?',cmt:'जय सूर्य देव',c:.6,s:2.8})}
const SCN=[{at:0,f:S1},{at:R(6),f:S2,tr:'dip',d:.6},{at:R(8),f:S3,tr:'dip',d:.6},{at:R(13),f:S4,tr:'dip',d:.6},{at:R(16),f:S5,tr:'fade',d:.6},{at:R(21),f:OUT,tr:'fade',d:.5}];
function events(){ev(0,'hit',.6);ev(0,'drone',.5);ev(R(1),'boom',.4);ev(R(2)-.3,'whoosh',.4);ev(R(3),'shankh',.5);ev(R(5),'hit',.5);ev(R(6)-.3,'whoosh',.4);ev(R(6),'bell',.5);ev(R(8)-.3,'whoosh',.4);ev(R(8),'wind',.4);ev(R(11),'hit',.5);
  ev(R(13)-.3,'whoosh',.4);ev(R(14),'riser',.7);ev(R(15),'hit',.55);ev(R(18)-.2,'bell',.5);ev(R(19),'bell',.4);outroCineEv(R(21),{c:.6,s:2.8})}
