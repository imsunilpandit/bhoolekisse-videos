var BIGF=1,CAPY=1420;
// 19 Zawar zinc — trend26. PALETTE: furnace orange + slag charcoal + zinc silver-blue. Signature: vapour that flows DOWN — reverse-distillation cut-away of the retort.
TONE={warm:'rgba(255,140,60,.12)',shadow:'rgba(20,20,40,.24)',k:1.1};CAPC=['#FF9E3A','#BFD8F0'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[23],OUTRO=P[39];
KEYW=['छह','भाप','धातु','उड़','ब्रिटेन','पेटेंट','ज़ावर','जस्ता।','जस्ता,','सौ','बावन','उल्टे','नौ','राख','पानी','शुद्ध','पहला'];
const SMITH=person({skin:'#8a5634',top:'bare',bottom:'dhoti',botCol:'#d8c8a8',border:'#8a3a1a',hair:RH.short('#14100c'),mous:'#14100c',crown:turban('#c8501e'),armband:'#6a4a2a'});
const SMITH2=person({skin:'#7a4a2c',top:'bare',bottom:'dhoti',botCol:'#c8b898',hair:RH.short('#14100c'),beard:'#2a2018',crown:turban('#d8a020')});
const LV={};
function setup(){LV.s=LIVE(SMITH,(lt,t)=>idle({rsh:.7,rel:-1.0,lsh:.5,lel:-.9,head:.12,lean:.04},t,1,.6));LV.s2=LIVE(SMITH2,(lt,t)=>idle({rsh:.3+.25*Math.sin(t*3),rel:-1.6,lsh:.3+.25*Math.sin(t*3+1),lel:-1.5,head:.1},t,2,.6));
  LV.sp=LIVE(SMITH,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.4)),t,3,.6))}
// ---- world ----
function night(t){skyV(['#0c0a14','#1e1424','#3a2018','#1a120c']);stars(t,40,600);ridge(1080,140,4,'#2a1e1a',0,t);x.fillStyle='#2a1c14';x.fillRect(-200,1380,W+400,700);x.fillStyle='rgba(255,120,40,.05)';x.fillRect(-200,1380,W+400,700)}
function furnace(cx,by,s,t,cols=6){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#5a3a28';rr(-320,-300,640,300,20);x.fill();x.fillStyle='#3a2418';x.fillRect(-300,-280,600,40);
  for(let r=0;r<3;r++)for(let c=0;c<cols;c++){const px=-250+c*(500/(cols-1)),py=-200+r*60;x.fillStyle='#8a5a3a';x.beginPath();x.ellipse(px,py,26,16,0,0,6.28);x.fill();x.fillStyle='rgba(255,'+(120+r*30)+',40,'+(.55+.35*Math.sin(t*5+r+c))+')';x.beginPath();x.ellipse(px,py+4,16,8,0,0,6.28);x.fill()}
  x.fillStyle='#1a0e08';rr(-120,-90,240,90,10);x.fill();glowAt(0,-40,180,'rgba(255,130,40,.7)');for(let i=0;i<14;i++){x.fillStyle=i%3?'#ff6a1a':'#ffd060';x.beginPath();x.arc(-90+hash(i)*180,-30+Math.sin(t*7+i)*8,10+hash(i+3)*10,0,6.28);x.fill()}x.restore()}
function vapor(cx,cy,t,p,dir=-1,col='200,210,225'){if(p<=0)return;for(let i=0;i<16;i++){const k=((t*.5+hash(i))%1),px=cx+(hash(i+2)-.5)*120+Math.sin(t*2+i)*20*k,py=cy+dir*k*420;x.fillStyle='rgba('+col+','+(.45*p*(1-k))+')';x.beginPath();x.arc(px,py,20+k*40,0,6.28);x.fill()}}
function crucible(cx,cy,s,t,heat=1){x.save();x.translate(cx,cy);x.scale(s,s);glowAt(0,60,260,'rgba(255,120,30,'+(.6*heat)+')');x.fillStyle='#6a4a3a';x.beginPath();x.moveTo(-110,-80);x.lineTo(110,-80);x.lineTo(80,80);x.lineTo(-80,80);x.closePath();x.fill();x.fillStyle='#9aa4b0';x.beginPath();x.ellipse(0,-78,100,22,0,0,6.28);x.fill();forgeGlow(0,130,t,.6);x.restore()}
function retortDiag(cx,cy,p,t,anim){if(p<=0)return;x.save();x.globalAlpha=ss(p);x.fillStyle='rgba(14,12,10,.78)';rr(cx-420,cy-470,840,900,26);x.fill();
  // upper inverted retort with charge
  x.fillStyle='#8a5a3a';x.beginPath();x.moveTo(cx-90,cy-380);x.quadraticCurveTo(cx,cy-460,cx+90,cy-380);x.lineTo(cx+90,cy-160);x.lineTo(cx+20,cy-100);x.lineTo(cx-20,cy-100);x.lineTo(cx-90,cy-160);x.closePath();x.fill();x.fillStyle='#5a5048';x.fillRect(cx-70,cy-360,140,170);
  x.fillStyle='#3a3a40';x.fillRect(cx-380,cy-110,760,40);x.font=F(700,42);x.textAlign='left';x.fillStyle='#F7EBD3';x.fillText('लोहे की जाली',cx-370,cy-120);
  // tube + lower water pot
  x.fillStyle='#7a5038';x.fillRect(cx-16,cy-100,32,230);x.fillStyle='#6a4a3a';x.beginPath();x.moveTo(cx-120,cy+130);x.lineTo(cx+120,cy+130);x.lineTo(cx+100,cy+360);x.lineTo(cx-100,cy+360);x.closePath();x.fill();x.fillStyle='#4a7a9a';x.fillRect(cx-96,cy+250,192,100);
  x.textAlign='right';x.fillText('कच्ची धातु',cx-110,cy-280);x.fillText('पानी',cx-130,cy+310);
  if(anim){const a=ss(anim);for(let i=0;i<14;i++){const k=((t*.7+hash(i))%1);x.fillStyle='rgba(200,210,225,'+(.7*a*(1-k*.6))+')';x.beginPath();x.arc(cx+(hash(i)-.5)*14,cy-150+k*370,7+k*6,0,6.28);x.fill()}
    const z=ss((anim-1)/1.2);x.fillStyle='rgba(200,220,240,'+(.9*z)+')';for(let i=0;i<9;i++){x.beginPath();x.arc(cx-70+i*18,cy+246-hash(i)*14*z,9,0,6.28);x.fill()}
    if(anim>.3){for(let k=0;k<6;k++){x.fillStyle=k%2?'#ff6a1a':'#ffd060';x.beginPath();x.arc(cx-80+k*32,cy-410+Math.sin(t*8+k)*6,16,0,6.28);x.fill()}}}
  x.restore()}
function zinc(cx,cy,p){if(p<=0)return;x.save();x.globalAlpha=ss(p);x.translate(cx,cy);x.scale(1.7,1.7);x.fillStyle='rgba(14,12,10,.78)';rr(-150,-150,300,300,24);x.fill();x.strokeStyle='#BFD8F0';x.lineWidth=5;rr(-130,-130,260,260,18);x.stroke();
  x.font=F(800,130);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#BFD8F0';x.fillText('Zn',0,-10);x.font=F(700,40);x.fillText('जस्ता',0,90);x.restore()}
// ---- scenes ----
function S1(lt,t){kb(lt,R(2),1.15,1.0,540,1000,540,1020,()=>{night(t);furnace(540,1380,1.2,t);vapor(540,980,t,1,-1);putLive(LV.s,lt,t,200,1500,640,1);putLive(LV.s2,lt,t,880,1500,620,1)});
  tape(lt<R(1)?'छह सौ साल पहले…':'भाप बनती धातु पकड़ी!',540,250,68,cl(lt/.25))}
function S2(lt,t){const T4=R(4)-R(2);night(t);crucible(540,1100,1.4,t);vapor(540,960,t,ss((lt-T4+.6)/.6),-1);putLive(LV.sp,lt,t,880,1500,600,1);tape(lt<T4?'वो धातु…':'हवा में उड़ जाती थी!',540,250,68,cl(lt/.25))}
function S3(lt,t){const T8=R(8)-R(5);skyV(['#3a4a6a','#8a9aaa','#d8d0c0']);x.fillStyle='#5a6a5a';x.fillRect(-200,1200,W+400,900);x.save();x.translate(540,860);x.rotate(-.04+.02*Math.sin(t));x.fillStyle='#f0e6cc';rr(-260,-340,520,640,12);x.fill();
  x.fillStyle='#3a3020';x.font=F(800,58);x.textAlign='center';x.fillText('PATENT',0,-240);x.fillStyle='rgba(60,50,30,.35)';for(let i=0;i<9;i++)x.fillRect(-200,-170+i*44,400-(i%3)*60,10);const sp=ss((lt-T8)/.3);if(sp>0){x.save();x.translate(120,200);x.rotate(-.2);x.scale(2-sp,2-sp);x.globalAlpha=sp;x.strokeStyle='#B03030';x.lineWidth=8;x.beginPath();x.arc(0,0,80,0,6.28);x.stroke();x.fillStyle='#B03030';x.font=F(800,40);x.fillText('SEAL',0,14);x.restore()}x.restore();
  tape(lt<R(6)-R(5)?'और सदियों बाद…':'ब्रिटेन में पेटेंट!',540,250,68,cl(lt/.25))}
function S4(lt,t){const T11=R(11)-R(9);night(t);x.fillStyle='rgba(20,14,10,.35)';x.fillRect(0,0,W,H);if(lt<T11+.2){indiaMap(540,860,620,lt/1.0,[.24,.42],'ज़ावर • उदयपुर, राजस्थान');tape('राजस्थान',540,250,76,cl(lt/.25))}
  else{zinc(540,820,(lt-T11)/.4);tape('ये धातु है… जस्ता',540,250,68,cl(lt/.25))}}
function S5(lt,t){const T15=R(15)-R(13),d=R(16)-R(15)-.3;kb(lt,R(16)-R(13),1.0,1.08,540,1100,540,1060,()=>{night(t);furnace(540,1380,1.3,t,7);putLive(LV.s2,lt,t,150,1500,560,1);putLive(LV.s,lt,t,930,1500,560,1)});
  x.fillStyle='rgba(14,12,10,.55)';x.fillRect(0,360,W,300);countTo(252,'',540,480,150,(lt-T15)/d);lab('बर्तन • एक साथ',540,600,44,(lt-T15)/.4,'#FF9E3A');tape('भट्टियाँ',540,250,72,cl(lt/.25))}
function S6(lt,t){const kk=1+.06*ss(lt/4);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);night(t);crucible(540,1100,1.3,t);vapor(540,960,t,1,-1);putLive(LV.sp,lt,t,860,1500,600,1);x.restore();qmarks(lt,[[540,600,0]]);
  tape('उड़ती भाप… पकड़ी कैसे?',540,250,62,cl(lt/.25));if(lt>R(18)-R(16))lab('जवाब: उल्टे बर्तन…',540,420,46,(lt-(R(18)-R(16)))/.35,'#FF9E3A')}
function S7(lt,t){kb(lt,R(23)-R(20),1.06,1.0,540,1000,540,1020,()=>{night(t);furnace(540,1380,1.2,t);putLive(LV.s,lt+3,t,250,1500,620,1);putLive(LV.s2,lt+3,t,840,1500,620,1)})}
function S8(lt,t){const T24=R(24)-R(23),T25=R(25)-R(23);night(t);crucible(540,1150,1.1,t);vapor(540,1000,t,ss((lt-T24)/.5),-1);x.fillStyle='rgba(14,12,10,.55)';x.fillRect(0,360,W,280);countTo(900,'°C',540,480,150,(lt-T24)/1.4);
  if(lt>T25){for(let i=0;i<20;i++){const k=ss((lt-T25-i*.04)/.8);x.fillStyle='rgba(235,235,235,'+(.8*k)+')';x.beginPath();x.arc(380+hash(i)*320,760+hash(i+4)*200+k*40,6+hash(i+1)*6,0,6.28);x.fill()}lab('हवा लगी → राख जैसा',540,600,42,(lt-T25)/.4,'#BFD8F0')}tape('जस्ता = भाप',540,250,72,cl(lt/.25))}
function S9(lt,t){const T29=R(29)-R(27);night(t);retortDiag(540,880,lt/.5,t,0);tape(lt<T29?'बर्तन उल्टा रखा…':'नीचे पानी भरा बर्तन',540,250,64,cl(lt/.25))}
function S10(lt,t){night(t);retortDiag(540,880,1,t,lt/1.2);tape(lt<R(32)-R(31)?'ऊपर आग…':(lt<R(34)-R(31)?'भाप नीचे उतरी, ठंडी हुई':'शुद्ध जस्ता!'),540,250,62,cl(lt/.25))}
function S11(lt,t){kb(lt,R(39)-R(35),1.0,1.08,540,1060,540,1040,()=>{night(t);furnace(540,1380,1.2,t);putLive(LV.s,lt,t,220,1500,620,1);putLive(LV.s2,lt,t,860,1500,620,1)});x.fillStyle='rgba(14,12,10,.5)';x.fillRect(0,360,W,240);
  factCard('1','दुनिया का पहला बड़ा कारख़ाना',540,470,(lt-(R(36)-R(35)))/.4,42);lab('भारत • ज़ावर',540,560,44,(lt-(R(37)-R(35)))/.4,'#FF9E3A');tape('भारत का विज्ञान',540,250,68,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{night(t);furnace(540,1380,1.2,t);vapor(540,980,t,.6,-1);putLive(LV.s,9,t,220,1500,640,1);putLive(LV.s2,9,t,860,1500,640,1)},{cmt:'ज़ावर',c:.4,s:1.8,loop:S1,end:TOTAL+.9-R(39)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'leak',d:.5},{at:R(5),f:S3,tr:'whip',d:.4},{at:R(9),f:S4,tr:'match',d:.5},{at:R(13),f:S5,tr:'push',d:.5},{at:R(16),f:S6,tr:'dip',d:.5},{at:R(20),f:S7,tr:'fade',d:.5},{at:R(23),f:S8,tr:'leak',d:.5},{at:R(27),f:S9,tr:'iris2',d:.6},{at:R(31),f:S10,tr:'match',d:.4},{at:R(35),f:S11,tr:'push',d:.5},{at:R(39),f:OUT,tr:'whip',d:.5}];
function events(){ev(0,'fire',.5);ev(0,'drone',.45);ev(R(1),'hit',.65);ev(R(2)-.3,'whoosh',.4);ev(R(4),'hit',.6);ev(R(5)-.2,'whoosh',.4);ev(R(8),'stamp',.6);ev(R(8),'hit',.5);ev(R(9)-.3,'whoosh',.4);ev(R(12),'hit',.55);ev(R(13)-.3,'whoosh',.35);ev(R(13),'fire',.45);ev(R(15),'tick',.4);
  ev(R(16)-.3,'whoosh',.4);ev(R(17),'riser',.6);ev(R(18),'hit',.55);ev(R(20),'fire',.35);ev(R(23)-.3,'whoosh',.4);ev(R(24),'tick',.4);ev(R(25),'fizz',.4);ev(R(27),'swell',.4);ev(R(31),'fire',.5);ev(R(32),'fizz',.4);ev(R(34),'sparkle',.6);ev(R(34),'hit',.6);ev(R(35)-.3,'whoosh',.4);ev(R(36),'boom',.45);outroHumanEv(R(39),{c:.4})}
