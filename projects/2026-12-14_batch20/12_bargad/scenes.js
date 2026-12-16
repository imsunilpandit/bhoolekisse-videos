var BIGF=1,CAPY=1420;
// 12 Great Banyan, Howrah — trend26. PALETTE: deep banyan green + monsoon slate + morning gold. Signature: the missing trunk as a glowing outline; hanging roots grow down and become trunks.
TONE={warm:'rgba(200,220,140,.10)',shadow:'rgba(20,50,30,.22)',k:1};CAPC=['#C8F06A','#FFD24A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[21],OUTRO=P[33];
KEYW=['तना','काट','ज़िंदा','जंगल','फ़ुटबॉल','हावड़ा','बरगद।','तूफ़ानों','फफूँद','उन्नीस','डालियों','जड़ें','तने','पेड़!','तनों'];
const BOT=person({female:1,skin:'#b8865e',top:'kurta',topCol:'#2a6a5a',bottom:'pants',botCol:'#3a3a40',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,shoe:'#2a2018'});
const MAN=person({skin:'#a07450',top:'kurta',topCol:'#e8dcc0',bottom:'pants',botCol:'#4a4a52',hair:RH.short('#14100c'),mous:'#14100c',shoe:'#2a2018'});
const BOY=person({skin:'#b8865e',top:'kurta',topCol:'#d8a040',bottom:'pants',botCol:'#3a3a40',hair:RH.short('#14100c'),u:105,shoe:'#2a2018'});
const LV={};
function setup(){LV.b=LIVE(BOT,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.6)/.6)),t,1,.6));LV.b0=LIVE(BOT,(lt,t)=>idle({head:-.15,lsh:.2,rsh:.25,rel:-.6},t,2,.6));
  LV.m=LIVE(MAN,(lt,t)=>idle({head:-.25,rsh:.3,lsh:.2},t,3,.6));LV.k=LIVE(BOY,(lt,t)=>idle(smoothPose({},{rsh:2.0,rel:.85,head:-.3},ss((lt-.8)/.8)),t,4,.6))}
// ---- world ----
function morning(t,storm){x.fillStyle='#5a8aa0';x.fillRect(-1200,-1200,W+2400,H+2400);skyV(storm?['#1a2228','#3a4a50','#5a6a6a','#7a8478']:['#5a8aa0','#a8c8b8','#e8e0b0','#f0d898']);glowAt(820,560,420,storm?'rgba(160,180,200,.15)':'rgba(255,230,160,.5)');cloudBank(t,380,storm?'rgba(30,40,46,.6)':'rgba(255,255,255,.2)',6,storm?28:5)}
function lawn(col='#5a7a3a'){x.fillStyle=col;x.fillRect(-1200,1370,W+2400,2000);x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<40;i++){x.fillRect(hash(i)*W,1380+hash(i+3)*500,26,3)}}
// banyan: o.trunk (0..1 central trunk), o.roots (0..1 how many prop roots reached the ground), o.grow (a single root growing anim 0..1), o.gap (glowing outline where trunk was)
function banyan(cx,by,s,t,o={}){x.save();x.translate(cx,by);x.scale(s,s);const sw=Math.sin(t*.8)*4;
  const nR=Math.round(46*(o.roots??1));for(let i=0;i<46;i++){const px=-470+hash(i+11)*940,top=-560+Math.abs(px)*.18+hash(i)*40;if(Math.abs(px)<70)continue;const reached=i<nR;const w=reached?8+hash(i+5)*20:3;
    x.strokeStyle=reached?shd('#5a4632',hash(i)*.2-.1):'rgba(110,90,60,.8)';x.lineWidth=w;x.beginPath();x.moveTo(px+sw*.3,top);x.quadraticCurveTo(px+6+sw*.5,top/2,px+(reached?0:sw),reached?0:top*.45);x.stroke()}
  if(o.grow!=null){const g=o.grow,px=150,top=-470,yb=top+(-top)*Math.min(1,g/0.55);const th=4+22*Math.max(0,(g-.55)/.45);x.strokeStyle='#c8a070';x.lineWidth=th+6;x.beginPath();x.moveTo(px,top);x.lineTo(px+sw*.4*(1-g),yb);x.stroke();
    if(g>.5){x.fillStyle='rgba(120,90,50,.5)';x.beginPath();x.ellipse(px,0,10+th,6,0,0,6.28);x.fill()}}
  // branches
  x.strokeStyle='#4a3a28';x.lineCap='round';for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.33;x.lineWidth=30-Math.abs(i-4)*3;x.beginPath();x.moveTo(0,-420);x.quadraticCurveTo(Math.cos(a)*260,-470+Math.sin(a)*60,Math.cos(a)*520,-560+Math.abs(i-4)*20);x.stroke()}
  if((o.trunk??1)>0){x.save();x.globalAlpha=o.trunk??1;const g=x.createLinearGradient(-90,0,90,0);g.addColorStop(0,'#6a5036');g.addColorStop(.5,'#4a3624');g.addColorStop(1,'#2a1e14');x.fillStyle=g;x.beginPath();x.moveTo(-95,0);x.quadraticCurveTo(-60,-250,-70,-440);x.lineTo(70,-440);x.quadraticCurveTo(60,-250,95,0);x.closePath();x.fill();
    if(o.fungus){x.fillStyle='rgba(200,190,140,'+(.7*o.fungus)+')';for(let i=0;i<14;i++){x.beginPath();x.ellipse(-60+hash(i+2)*120,-60-hash(i+7)*340,10+hash(i)*14,7,0,0,6.28);x.fill()}}x.restore()}
  if(o.gap){x.save();x.globalAlpha=o.gap;x.setLineDash([14,12]);x.strokeStyle='#FFD24A';x.lineWidth=5;x.beginPath();x.moveTo(-95,0);x.quadraticCurveTo(-60,-250,-70,-440);x.lineTo(70,-440);x.quadraticCurveTo(60,-250,95,0);x.stroke();x.setLineDash([]);x.restore()}
  // canopy
  for(let i=0;i<26;i++){const px=-560+hash(i+40)*1120,py=-560-hash(i+41)*260+Math.abs(px)*.12;x.fillStyle=shd('#2f5a2a',(hash(i+42)-.5)*.3);x.beginPath();x.ellipse(px+sw*(1+hash(i)),py,150+hash(i+43)*90,90+hash(i+44)*50,0,0,6.28);x.fill()}
  for(let i=0;i<30;i++){const px=-520+hash(i+70)*1040,py=-640-hash(i+71)*220+Math.abs(px)*.1;x.fillStyle='rgba(150,200,90,.18)';x.beginPath();x.ellipse(px+sw*1.5,py,70,40,0,0,6.28);x.fill()}
  x.restore()}
function sawCut(cx,cy,p){if(p<=0)return;x.save();x.globalAlpha=ss(p*3);x.strokeStyle='#E23B3B';x.lineWidth=8;x.setLineDash([20,12]);x.beginPath();x.moveTo(cx-130,cy);x.lineTo(cx-130+260*ss(p),cy);x.stroke();x.setLineDash([]);x.restore()}
function field(cx,cy,w,h,p){if(p<=0)return;x.save();x.globalAlpha=ss(p);x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=4;x.strokeRect(cx-w/2,cy-h/2,w,h);x.beginPath();x.moveTo(cx,cy-h/2);x.lineTo(cx,cy+h/2);x.stroke();x.beginPath();x.arc(cx,cy,h*.18,0,6.28);x.stroke();x.restore()}
// ---- scenes ----
function S1(lt,t){const T1=R(1);kb(lt,R(2),1.15,1.0,540,1000,540,1020,()=>{morning(t);lawn();banyan(540,1380,1.0,t,{trunk:lt<T1+.4?1:1-ss((lt-T1-.4)/.8),gap:lt>T1+.6?ss((lt-T1-.6)/.5):0})});sawCut(540,1180,(lt-T1+.2)/.5);
  tape(lt<T1?'इस पेड़ का तना…':'100 साल पहले कटा!',540,250,72,cl(lt/.25))}
function S2(lt,t){kb(lt,R(4)-R(2),1.0,.62,540,1100,540,1000,()=>{morning(t);lawn();for(let i=-2;i<=2;i++)if(i)banyan(540+i*560,1380,.85,t+i,{trunk:0});banyan(540,1380,1.0,t,{trunk:0,gap:.6})});
  tape(lt<R(3)-R(2)?'फिर भी ज़िंदा!':'पूरा जंगल… एक पेड़',540,250,70,cl(lt/.25))}
function S3(lt,t){x.fillStyle='#2a4a24';x.fillRect(0,0,W,H);for(let i=0;i<70;i++){x.fillStyle=shd('#3a6a30',(hash(i)-.5)*.3);x.beginPath();x.arc(140+hash(i+1)*800,560+hash(i+2)*760,70+hash(i+3)*60,0,6.28);x.fill()}
  const T5=R(5)-R(4);field(540,760,520,300,(lt-T5)/.4);field(540,1100,520,300,(lt-T5-.35)/.4);x.save();x.beginPath();x.rect(280,1250,260,300);x.clip();field(540,1400,520,300,(lt-T5-.7)/.4);x.restore();
  tape('ऊपर से देखिए…',540,250,70,cl(lt/.25));if(lt>T5)lab('ढाई फ़ुटबॉल मैदान!',540,420,52,(lt-T5)/.35,'#C8F06A')}
function S4(lt,t){const T7=R(7)-R(6);morning(t);x.fillStyle='rgba(14,20,12,.35)';x.fillRect(0,0,W,H);
  if(lt<T7+.2){indiaMap(540,860,620,lt/1.0,[.80,.40],'हावड़ा • पश्चिम बंगाल');tape('द ग्रेट बनियन',540,250,76,cl(lt/.25))}
  else{const l=lt-T7;kb(l,3,1.0,1.06,540,1000,540,980,()=>{morning(t);lawn();banyan(540,1380,.9,t,{trunk:0});putLive(LV.b0,l,t,300,1500,620,ss(l/.4))});tape('250+ साल पुराना',540,250,70,cl(l/.25));lab('आचार्य जगदीश चंद्र बोस बॉटनिकल गार्डन',540,420,36,(l-.3)/.4)}}
function S5(lt,t){const fl=(Math.sin(lt*9)>.92&&lt>1)?1:0;kb(lt,R(11)-R(8),1.0,1.1,540,1000,540,960,()=>{morning(t,1);lawn('#3a5a2a');banyan(540+Math.sin(lt*6)*6,1380,1.0,t*4,{trunk:1,fungus:ss((lt-(R(10)-R(8)))/.8)});rainFall(t,140)});
  if(fl){x.fillStyle='rgba(220,230,255,.35)';x.fillRect(0,0,W,H);boltPath(800,0,700,700,(lt*3)|0,6,.9)}
  tape(lt<R(9)-R(8)?'1860 का दशक':(lt<R(10)-R(8)?'दो तूफ़ान!':'तने में फफूँद'),540,250,72,cl(lt/.25))}
function S6(lt,t){kb(lt,R(14)-R(11),1.05,1.0,540,1000,540,1000,()=>{morning(t);lawn();banyan(540,1380,1.0,t,{trunk:lt<R(12)-R(11)?1:1-ss((lt-(R(13)-R(11)))/.6),fungus:1,gap:lt>R(13)-R(11)?ss((lt-(R(13)-R(11)))/.5):0});putLive(LV.b0,lt,t,180,1500,560,1)});
  {const p=lt/.6;if(p>0){x.save();x.globalAlpha=ss(p);x.font=F(800,140);x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=24;x.fillStyle=CAPC[1];x.fillText('1925',540,560);x.restore()}}tape('बीच का तना हटा',540,250,70,cl(lt/.25))}
function S7(lt,t){kb(lt,R(18)-R(14),1.0,1.15,540,900,620,820,()=>{morning(t);lawn();banyan(540,1380,1.0,t,{trunk:0,gap:1})});qmarks(lt,[[540,1060,-.1]]);
  tape('बिना तने के… कैसे?',540,250,70,cl(lt/.25));if(lt>R(16)-R(14)){const p=(lt-(R(16)-R(14)))/.4;lab('जवाब: डालियों से लटक रहा…',540,420,46,p);arrowL(760,500,820,760,ss(p),'#C8F06A',10)}}
function S8(lt,t){kb(lt,R(21)-R(18),1.0,1.06,540,1000,540,980,()=>{morning(t);lawn();banyan(540,1450,1.35,t,{trunk:0});putLive(LV.m,lt,t,330,1520,640,1);putLive(LV.k,lt,t,650,1520,470,1)})}
function S9(lt,t){const g=ss(lt/(R(24)-R(21)-.3));x.fillStyle='#1c2a18';x.fillRect(0,0,W,H);glowAt(540,900,620,'rgba(200,240,140,.18)');x.save();x.translate(-120,0);banyan(540,1380,1.0,t,{trunk:0,roots:.25,grow:g});x.restore();
  lawn('#3a5228');tape('जड़ें… नीचे की ओर',540,250,70,cl(lt/.25));factCard('1','डाल से जड़ लटकी',540,520,(lt-.3)/.4,38);factCard('2','ज़मीन छुई → नया तना',540,640,(lt-(R(23)-R(21)))/.4,38)}
function S10(lt,t){const T=R(26)-R(24);kb(lt,R(28)-R(24),1.0,.9,540,1000,540,1000,()=>{morning(t);lawn();banyan(540,1380,1.0,t,{trunk:0,roots:.2+.8*ss(lt/T)})});countTo(3772,'',540,560,150,lt/T);lab('जड़ें ज़मीन में',540,680,46,(lt-.4)/.4,'#C8F06A');
  tape('यानी हज़ारों तने!',540,250,70,cl((lt-(R(27)-R(24)))/.25))}
function S11(lt,t){const z=ss(lt/(R(33)-R(28)));kb(lt,R(33)-R(28),.55,.95,540,1120,540,1000,()=>{morning(t);lawn();for(let i=-2;i<=2;i++)if(i)banyan(540+i*560,1380,.85,t+i,{trunk:0});banyan(540,1380,1.0,t,{trunk:0})});
  if(lt>R(31)-R(28)){x.save();x.globalAlpha=.6*ss((lt-(R(31)-R(28)))/.5);x.strokeStyle='#FFD24A';x.lineWidth=6;x.setLineDash([18,14]);x.beginPath();x.ellipse(540,900,470,420,0,0,6.28);x.stroke();x.restore()}
  tape(lt<R(30)-R(28)?'एक तना गया…':(lt<R(31)-R(28)?'दूर से जंगल…':'…एक ही पेड़!'),540,250,70,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{morning(t);lawn();banyan(540,1450,1.3,t,{trunk:0,gap:.5});putLive(LV.b0,9,t,240,1520,600,1);putLive(LV.m,9,t,580,1520,600,1);putLive(LV.k,9,t,820,1520,440,1)},{cmt:'जय वट वृक्ष',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(33)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'match',d:.5},{at:R(4),f:S3,tr:'push',d:.5},{at:R(6),f:S4,tr:'leak',d:.5},{at:R(8),f:S5,tr:'dip',d:.6},{at:R(11),f:S6,tr:'whip',d:.4},{at:R(14),f:S7,tr:'fade',d:.5},{at:R(18),f:S8,tr:'iris2',d:.6},{at:R(21),f:S9,tr:'push',d:.5},{at:R(24),f:S10,tr:'whip',d:.4},{at:R(28),f:S11,tr:'match',d:.5},{at:R(33),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'wind',.4);ev(.1,'hit',.6);ev(R(1),'hit',.7);ev(R(1)+.4,'rumble',.4);ev(R(2)-.3,'whoosh',.4);ev(R(3),'boom',.5);ev(R(4)-.3,'whoosh',.4);ev(R(5),'tick',.4);ev(R(5)+.35,'tick',.4);ev(R(5)+.7,'tick',.4);ev(R(6)-.3,'whoosh',.35);
  ev(R(8),'thunder',.5);ev(R(9),'thunder',.45);ev(R(8),'wind',.5);ev(R(11)-.2,'whoosh',.4);ev(R(13),'hit',.6);ev(R(14),'drone',.4);ev(R(15),'riser',.6);ev(R(16),'hit',.55);ev(R(18),'wind',.3);ev(R(21)-.3,'whoosh',.4);ev(R(23),'hit',.5);ev(R(24)-.2,'whoosh',.4);ev(R(26),'boom',.55);ev(R(28)-.3,'whoosh',.4);ev(R(32),'hit',.65);outroHumanEv(R(33),{c:.5})}
