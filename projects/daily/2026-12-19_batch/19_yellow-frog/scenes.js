var BIGF=1,CAPY=1420;
// 19 Yellow bullfrogs, Narsinghpur MP — trend26 "monsoon viral-doc". PALETTE: monsoon slate + pond teal + frog lemon-yellow and vocal-sac blue. Signature: the colour slider olive -> yellow -> olive.
TONE={warm:'rgba(255,220,120,.10)',shadow:'rgba(10,30,40,.22)',k:1};CAPC=['#FFE03A','#4AB8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[20],OUTRO=P[36];
KEYW=['बारिश','पीले','नीले','गुब्बारे!','नर','नरसिंहपुर','वायरल','बुलफ़्रॉग।','दो','हज़ार','बीस','अचानक','मानसून','हरे-भूरे','प्रजनन','चटक','थैलियाँ','टर्राते','मादा','चमकीला','आकर्षक','पुराना!'];
const VM=person({skin:'#8a5a3a',top:'kurta',topCol:'#e8e0c8',bottom:'dhoti',botCol:'#f0ece0',crown:turban('#e8e8e0'),mous:'#14100c',hair:RH.short('#14100c')});
const VW=person({female:1,skin:'#9a6a46',top:'blouse',topCol:'#8a2a4a',bottom:'saree',botCol:'#2a8a7a',border:'#e0a020',pallu:'#2a8a7a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1});
const OFF=person({skin:'#a06a48',top:'kurta',topCol:'#8a7a4a',bottom:'pants',botCol:'#6a5a38',crown:railCap('#5a5030'),mous:'#14100c',hair:RH.short('#14100c'),shoe:'#2a1a10'});
const LV={};
function setup(){LV.ms=LIVE(VM,(lt,t)=>idle({rsh:.2,rel:.1,lsh:.2,lel:.1,head:.05},t,1,.6));LV.mq=LIVE(VM,(lt,t)=>idle({rsh:.35,rel:-2.4,lsh:.15,lel:.1,head:.1},t,2,.6));LV.mp=LIVE(VM,(lt,t)=>idle(smoothPose({},{lsh:.45,lel:1.7,rsh:.12,rel:.1},ss((lt-.3)/.5)),t,3,.5));
  LV.ws=LIVE(VW,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.15,lel:.1,head:-.05},t,4,.6));LV.wn=LIVE(VW,(lt,t)=>idle(POSE.namaste,t,5,.5));
  LV.op=LIVE(OFF,(lt,t)=>idle(smoothPose({},{rsh:.45,rel:1.7,lsh:.12,lel:.1},ss((lt-.3)/.5)),t,6,.5))}
function mixc(a,b,k){const A=hx2rgb(a),B=hx2rgb(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*cl(k))).join(',')+')'}
// ---- world ----
function monsoon(t,rain=1,bright=0){skyV(bright?['#6a8aa0','#a8c0c8','#d8e0d0']:['#3a4a5a','#5a6a74','#8a9690']);if(bright)glowAt(800,400,380,'rgba(255,250,220,.35)');
  for(let i=0;i<6;i++){x.fillStyle='rgba(60,70,80,.55)';x.beginPath();x.ellipse(((i*260+t*12)%1500)-200,220+hash(i)*160,260,80,0,0,6.28);x.fill()}
  ridge(1000,60,3,'#4a6a4a');x.fillStyle='#5a6a3a';x.fillRect(-300,1060,W+600,900);
  for(let i=0;i<10;i++){x.strokeStyle='rgba(40,70,30,.6)';x.lineWidth=4;const px=hash(i+3)*W;x.beginPath();x.moveTo(px,1090);x.lineTo(px-10,1040);x.moveTo(px,1090);x.lineTo(px+12,1036);x.stroke()}
  if(rain)rainFall(t,160,'rgba(210,225,235,.4)')}
function pond(cx,cy,rx,ry,t){x.fillStyle='#4a3a24';x.beginPath();x.ellipse(cx,cy,rx+30,ry+16,0,0,6.28);x.fill();const g=x.createLinearGradient(0,cy-ry,0,cy+ry);g.addColorStop(0,'#3a7a80');g.addColorStop(1,'#2a5a60');x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,6.28);x.fill();
  x.strokeStyle='rgba(220,240,240,.35)';x.lineWidth=3;for(let i=0;i<10;i++){const k=((t*.6+hash(i))%1);x.globalAlpha=1-k;x.beginPath();x.ellipse(cx-rx*.7+hash(i+1)*rx*1.4,cy-ry*.5+hash(i+2)*ry,10+k*50,(10+k*50)*.3,0,0,6.28);x.stroke()}x.globalAlpha=1}
// seated bullfrog, front view. o.k = yellow amount (0 olive -> 1 yellow), o.sac = vocal-sac inflate 0..1, o.mood
function frog(cx,cy,s,t,o={}){const k=o.k??1,sac=o.sac||0,br=1+.04*Math.sin(t*4+(o.ph||0));x.save();x.translate(cx,cy);x.scale(s*(o.flip?-1:1),s);
  const body=mixc('#6a7a3a','#ffd820',k),dark=mixc('#3a4a20','#c8a010',k),spot=mixc('#2a3418','#a8a040',k);
  x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,74,190,26,0,0,6.28);x.fill();
  x.fillStyle=dark;for(const sx of[-1,1]){x.beginPath();x.ellipse(sx*120,40,80,40,sx*.3,0,6.28);x.fill();x.beginPath();x.ellipse(sx*176,68,50,14,0,0,6.28);x.fill()}
  const g=x.createRadialGradient(-30,-40,10,0,0,170);g.addColorStop(0,mixc('#8a9a4a','#fff070',k));g.addColorStop(1,body);x.fillStyle=g;x.beginPath();x.ellipse(0,0,150*br,96,0,0,6.28);x.fill();
  x.fillStyle=spot;for(let i=0;i<9;i++){x.beginPath();x.ellipse(-90+hash(i)*180,-46+hash(i+2)*70,7+hash(i+4)*12,5+hash(i+5)*7,hash(i),0,6.28);x.fill()}
  x.fillStyle=mixc('#9aa860','#fff4a0',k);x.beginPath();x.ellipse(0,40,86,30,0,0,Math.PI);x.fill();
  if(sac>0){for(const sx of[-1,1]){const r=20+56*sac;const gg=x.createRadialGradient(sx*(92+r*.3)-r*.3,10-r*.3,4,sx*(92+r*.3),10,r);gg.addColorStop(0,'#bfe8ff');gg.addColorStop(1,'#2a8ae0');x.fillStyle=gg;x.beginPath();x.arc(sx*(92+r*.3),10,r,0,6.28);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(sx*(92+r*.3)-r*.3,10-r*.4,r*.25,r*.15,0,0,6.28);x.fill()}}
  x.fillStyle=dark;for(const sx of[-1,1]){x.beginPath();x.ellipse(sx*86,64,20,40,sx*.3,0,6.28);x.fill();x.beginPath();x.ellipse(sx*100,100,32,11,0,0,6.28);x.fill()}
  const bl=((t*.37+(o.ph||0))%1)>.965?.15:1;for(const sx of[-1,1]){x.fillStyle=body;x.beginPath();x.arc(sx*58,-92,38,0,6.28);x.fill();x.fillStyle='#e8b830';x.beginPath();x.ellipse(sx*58,-94,27,27*bl,0,0,6.28);x.fill();x.fillStyle='#111';x.beginPath();x.ellipse(sx*58+(o.look||0)*6,-94,17,11*bl,0,0,6.28);x.fill();x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(sx*58-9,-104,6,0,6.28);x.fill()
    if(o.mood){x.strokeStyle='#2a2a10';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(sx*34,-138+(o.mood>0?0:6));x.lineTo(sx*80,-132-(o.mood>0?8:-4));x.stroke()}}
  x.strokeStyle='rgba(30,30,10,.8)';x.lineWidth=5;x.beginPath();x.moveTo(-96,-34);x.quadraticCurveTo(0,(o.mood<0?-36:-8),96,-34);x.stroke();x.fillStyle='#222';x.beginPath();x.arc(-14,-56,4,0,6.28);x.arc(14,-56,4,0,6.28);x.fill();x.restore()}
function croak(cx,cy,lt,a){if(a<=0)return;x.save();x.strokeStyle='rgba(74,184,255,'+(.7*a)+')';x.lineWidth=6;for(let i=0;i<3;i++){const k=((lt*1.3+i/3)%1);x.globalAlpha=a*(1-k);for(const sx of[-1,1]){x.beginPath();x.arc(cx,cy,60+k*220,sx<0?Math.PI*.8:-Math.PI*.2,sx<0?Math.PI*1.2:Math.PI*.2);x.stroke()}}x.restore()}
function phone(cx,cy,s,lt,t){x.save();x.translate(cx,cy);x.scale(s,s);x.rotate(.05);x.fillStyle='#14161a';rr(-170,-320,340,640,40);x.fill();x.save();rr(-150,-290,300,560,20);x.clip();x.fillStyle='#3a7a80';x.fillRect(-150,-290,300,560);
  for(let i=0;i<5;i++)frog(-80+(i%2)*150,-180+i*90,.42,t,{k:1,sac:i%2?(.5+.5*Math.sin(t*3+i)):.2,ph:i});x.restore();
  x.fillStyle='#fff';x.font=F(800,30);x.textAlign='left';x.fillText('▶ वायरल',-140,240);x.fillStyle='#ff4a6a';x.beginPath();x.arc(120,230,16,0,6.28);x.fill();x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(3),b=R(1);kb(lt,T,1.1,1.0,540,1150,540,1050,()=>{monsoon(t,1);pond(540,1380,470,250,t);const n=Math.floor(cl((lt-b)/1.8)*9);
    for(let i=0;i<9;i++){if(i>=n)continue;const a=i*2.4,r=Math.sqrt(i+1)*120;const q=back(cl((lt-b-i*.2)/.3));frog(540+Math.cos(a)*r*1.05,1380+Math.sin(a)*r*.45,.55*q,t,{k:1,ph:i,sac:.2+.3*Math.sin(t*3+i)})}});
  tape(lt<b?'बारिश आई…':'तालाब पीले मेंढकों से भरा!',540,250,58,cl(lt/.25))}
function S2(lt,t){const T=R(5)-R(3),b=R(4)-R(3);kb(lt,T,1.0,1.06,540,960,540,960,()=>{monsoon(t,1);frog(540,1000,1.95,t,{k:1,sac:lt<b?.1:ss((lt-b)/.6)*(.85+.15*Math.sin(t*6)),mood:1})});
  tape(lt<b?'हर एक के गले में…':'दो नीले गुब्बारे!',540,250,62,cl(lt/.25),lt<b?{}:{fill:'#4AB8FF'})}
function S3(lt,t){const T=R(7)-R(5),b=R(6)-R(5);kb(lt,T,1.0,1.05,540,960,540,960,()=>{monsoon(t,1);pond(540,1500,520,200,t);frog(310,1180,1.0,t,{k:1,sac:.3,mood:1});frog(780,1190,1.0,t,{k:0,ph:2,look:-1})});
  lab('नर',310,900,60,(lt-b)/.4,'#FFE03A');lab('मादा',780,900,60,(lt-b-.3)/.4,'#C8D8A0');tape(lt<b?'पर ये रंग…':'सिर्फ़ नर पर!',540,250,64,cl(lt/.25))}
function S4(lt,t){const b=R(8)-R(7),c=R(9)-R(7),T=R(10)-R(7);if(lt<c){monsoon(t,0);x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,0,W,H);indiaMap(540,880,680,lt/.6,[.44,.46],'नरसिंहपुर • म.प्र.');tape(lt<b?'मध्य प्रदेश का नरसिंहपुर':'वायरल नज़ारा',540,250,60,cl(lt/.25));return}
  const l=lt-c;kb(l,T-c,1.15,1.0,540,900,540,960,()=>{monsoon(t,1,1);frog(540,1080,1.9,t,{k:1,sac:.4+.4*Math.sin(t*3),mood:1})});tape('इंडियन बुलफ़्रॉग',540,250,70,cl(l/.25),{fill:'#FFE03A'})}
function S5(lt,t){const T=R(13)-R(10),b=R(11)-R(10),c=R(12)-R(10);kb(lt,T,1.0,1.05,540,960,540,990,()=>{monsoon(t,0,1);putLive(LV.op,lt,t,270,1500,600,1);phone(780,780,1.0,lt,t)});
  tape(lt<b?'जुलाई 2020':(lt<c?'वन अधिकारी ने शेयर किया':'ख़ूब वायरल!'),540,250,62,cl(lt/.25));factCard('1','जुलाई 2020 • वीडियो',780,1180,(lt-.2)/.4,38)}
function S6(lt,t){const T=R(15)-R(13),b=R(14)-R(13);kb(lt,T,1.0,1.06,540,960,540,990,()=>{monsoon(t,1);putLive(LV.mq,lt,t,280,1500,600,1);frog(760,1130,1.0,t,{k:lt<b?0:.5+.5*Math.sin(t*2),mood:-1,look:-1})});
  qmarks(lt,[[880,640,.15],[560,560,-.12]]);tape(lt<b?'हरे-भूरे मेंढक…':'अचानक पीले कैसे?',540,250,64,cl(lt/.25))}
function S7(lt,t){const T=R(17)-R(15);kb(lt,T,1.0,1.08,540,960,540,900,()=>{monsoon(t,1);for(let i=0;i<4;i++){x.fillStyle='rgba(40,50,60,.8)';x.beginPath();x.ellipse(200+i*230,420+Math.sin(t+i)*10,240,110,0,0,6.28);x.fill()}if(Math.sin(t*3)>.9){x.fillStyle='rgba(255,255,255,.2)';x.fillRect(-300,-300,W+600,H+600)}frog(540,1100,1.1,t,{k:ss((lt-.6)/1),sac:.2})});
  tape(lt<R(16)-R(15)?'क्योंकि जवाब…':'मानसून में छिपा है!',540,250,64,cl(lt/.25),{fill:'#4AB8FF'})}
function S8(lt,t){const T=R(20)-R(17);kb(lt,T,1.04,1.0,540,960,540,960,()=>{monsoon(t,1,1);pond(540,1290,420,120,t);for(let i=0;i<4;i++)frog(380+i*110,1270+(i%2)*30,.38,t,{k:1,ph:i,sac:.3});putLive(LV.ms,lt,t,250,1500,600,1);putLive(LV.wn,lt,t,830,1500,580,1)});
  tape(lt<R(18)-R(17)?'अंदाज़ा कमेंट करें':'बारिश के रंगीन किस्से',540,250,62,cl(lt/.25))}
function S9(lt,t){const T=R(22)-R(20);kb(lt,T,1.0,1.06,540,960,540,960,()=>{monsoon(t,0,1);frog(540,1100,1.9,t,{k:0,mood:0})});
  const M=['जन','फ़र','मार्च','अप्रै','मई','जून','जुला','अग','सित','अक्टू','नव','दिस'];for(let i=0;i<12;i++){const p=cl((lt-.2-i*.06)/.3);if(p<=0)continue;x.save();x.globalAlpha=p;x.fillStyle=(i>=5&&i<=8)?'rgba(255,224,58,.25)':'rgba(106,122,58,.85)';rr(70+i*79,1640,72,64,10);x.fill();x.fillStyle='#F7EBD3';x.font=F(800,22);x.textAlign='center';x.fillText(M[i],106+i*79,1680);x.restore()}
  factCard('1','साल भर: मटमैला हरा-भूरा',540,420,(lt-.3)/.4,42);tape('साल भर ये मेंढक…',540,250,62,cl(lt/.25))}
function S10(lt,t){const T=R(26)-R(22),c=R(24)-R(22);kb(lt,T,1.0,1.08,540,960,540,990,()=>{monsoon(t,1);frog(540,1100,1.9,t,{k:ss((lt-c)/1.0),mood:lt>c?1:0})});
  const kk=ss((lt-c)/1.0);x.save();x.fillStyle='rgba(10,10,10,.6)';rr(190,1650,700,40,20);x.fill();const g=x.createLinearGradient(190,0,890,0);g.addColorStop(0,'#6a7a3a');g.addColorStop(1,'#ffd820');x.fillStyle=g;rr(200,1658,680,24,12);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(200+680*kk,1670,22,0,6.28);x.fill();x.restore();
  factCard('2','मानसून + प्रजनन = पीला नर',540,420,(lt-.3)/.4,40);tape(lt<R(23)-R(22)?'पर मानसून में…':(lt<c?'प्रजनन के समय':'नर चटक पीले!'),540,250,62,cl(lt/.25))}
function S11(lt,t){const T=R(29)-R(26),c=R(28)-R(26);kb(lt,T,1.0,1.05,540,960,540,990,()=>{monsoon(t,1);pond(540,1450,520,180,t);const sac=ss(lt/.6)*(.8+.2*Math.sin(t*7));croak(330,1110,lt,ss(lt/.5));frog(330,1150,1.15,t,{k:1,sac,mood:1});
    const k=ss((lt-c+.3)/1.4);frog(lerp(1000,780,k),1190,.85,t,{k:0,ph:3,look:-1})});
  factCard('3','नीली थैलियाँ = बुलावा',540,420,(lt-.3)/.4,44);tape(lt<R(27)-R(26)?'थैलियाँ फुलाकर…':(lt<c?'ज़ोर से टर्राते हैं':'मादा को बुलाने!'),540,250,62,cl(lt/.25))}
function S12(lt,t){const T=R(32)-R(29);kb(lt,T,1.0,1.06,540,960,540,990,()=>{monsoon(t,0,1);[.35,.7,1].forEach((k,i)=>frog(200+i*340,1150-i*0,.78,t,{k,ph:i,sac:i==2?.5:.1,mood:i==2?1:0}));const p=ss((lt-(R(31)-R(29)))/.5);if(p>0){x.save();x.globalAlpha=p;x.fillStyle='#ff5a7a';x.translate(880,880);x.scale(p,p);x.beginPath();x.moveTo(0,30);x.bezierCurveTo(-60,-10,-40,-60,0,-30);x.bezierCurveTo(40,-60,60,-10,0,30);x.fill();x.restore()}});
  chip('कम',200,1000,44,(lt-.3)/.3,'#6a7a3a','#fff');chip('ज़्यादा चमक',880,1000,44,(lt-.6)/.3,'#FFE03A');tape(lt<R(30)-R(29)?'माना जाता है…':(lt<R(31)-R(29)?'जितना चमकीला रंग…':'उतना आकर्षक नर'),540,250,62,cl(lt/.25))}
function S13(lt,t){const T=R(34)-R(32),b=R(33)-R(32);kb(lt,T,1.0,1.06,540,960,540,960,()=>{monsoon(t,0,1);frog(540,1100,1.9,t,{k:1-ss((lt-b+.2)/.9),mood:0})});
  stamp('रंग फिर पुराना!',540,560,70,(lt-b)/1,'#5a7a3a');tape('मौसम ख़त्म होते ही…',540,250,62,cl(lt/.25))}
function S14(lt,t){const T=R(36)-R(34);kb(lt,T,1.0,1.06,540,960,540,990,()=>{monsoon(t,1,1);pond(540,1290,420,120,t);for(let i=0;i<4;i++)frog(380+i*110,1270+(i%2)*30,.38,t,{k:1,ph:i,sac:.3});putLive(LV.ms,lt,t,250,1500,600,1);putLive(LV.ws,lt,t,830,1500,580,1)});
  tape(lt<R(35)-R(34)?'मेंढक का मानसूनी रूप':'आपको पता था?',540,250,62,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{monsoon(t,1,1);pond(540,1290,420,120,t);for(let i=0;i<4;i++)frog(380+i*110,1270+(i%2)*30,.38,t,{k:1,ph:i,sac:.3});putLive(LV.ms,9,t,250,1500,600,1);putLive(LV.wn,9,t,830,1500,580,1)},{cmt:'हाँ या ना',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(36)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'match',d:.5},{at:R(5),f:S3,tr:'whip',d:.4},{at:R(7),f:S4,tr:'iris2',d:.6},{at:R(10),f:S5,tr:'leak',d:.5},{at:R(13),f:S6,tr:'push',d:.5},{at:R(15),f:S7,tr:'dip',d:.5},
  {at:R(17),f:S8,tr:'fade',d:.5},{at:R(20),f:S9,tr:'whip',d:.4},{at:R(22),f:S10,tr:'match',d:.5},{at:R(26),f:S11,tr:'push',d:.5},{at:R(29),f:S12,tr:'leak',d:.5},{at:R(32),f:S13,tr:'dip',d:.5},{at:R(34),f:S14,tr:'iris2',d:.6},{at:R(36),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'thunder',.5);ev(.1,'water',.4);ev(R(1),'splash',.5);ev(R(2),'hit',.55);ev(R(3)-.3,'whoosh',.35);ev(R(4),'boom',.5);ev(R(5)-.25,'whoosh',.4);ev(R(6),'hit',.55);
  ev(R(7)-.3,'whoosh',.4);ev(R(7)+.4,'pop',.4);ev(R(8),'hit',.45);ev(R(9),'boom',.5);ev(R(10)-.3,'whoosh',.35);ev(R(11),'click',.5);ev(R(12),'hit',.5);ev(R(13)-.3,'whoosh',.35);ev(R(13),'riser',.5);ev(R(14),'hit',.55);
  ev(R(15)-.3,'whoosh',.35);ev(R(16),'thunder',.5);ev(R(17)-.3,'whoosh',.3);ev(R(20)-.25,'whoosh',.4);ev(R(20)+.3,'pop',.4);ev(R(22)-.3,'whoosh',.35);ev(R(22),'water',.35);ev(R(25),'boom',.5);
  ev(R(26)-.3,'whoosh',.35);ev(R(27),'drone',.45);ev(R(28),'pop',.4);ev(R(29)-.3,'whoosh',.35);ev(R(31),'sparkle',.45);ev(R(32)-.3,'whoosh',.35);ev(R(33),'stamp',.6);ev(R(34)-.3,'whoosh',.35);ev(R(35),'hit',.4);outroHumanEv(R(36),{c:.5})}
