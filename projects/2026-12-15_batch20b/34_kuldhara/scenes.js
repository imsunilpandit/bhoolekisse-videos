var BIGF=1,CAPY=1420;
// 34 Kuldhara, Jaisalmer — trend26 "myth vs record". PALETTE: moonlit indigo for the legend, sun-bleached sandstone + record-paper cream for the truth. Signature: the same lane of houses — lit at night (legend), empty roofless by day (truth).
TONE={warm:'rgba(255,180,100,.10)',shadow:'rgba(20,20,60,.24)',k:1};CAPC=['#FFC46A','#A9C8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[23],OUTRO=P[37];
KEYW=['रात','ग़ायब','चार','सौ','घर','इंसान','श्राप','बसेगा!','कुलधरा','जैसलमेर','वीरान।','तिरासी','रिकॉर्ड','कुओं','भूत,','असल','पंद्रह','आठ','सैंतीस!','कुएँ','भूकंप।','धीरे-धीरे','सौ','सच'];
const ELD=person({skin:'#9a6a46',top:'kurta',topCol:'#f0e8d8',bottom:'dhoti',botCol:'#f4eee0',crown:turban('#d8402a'),mous:'#e8e0d0',beard:'#e8e0d0',hair:RH.short('#e0d8c8'),shawl:'#8a5a2a'});
const WOM=person({female:1,skin:'#b07a50',top:'blouse',topCol:'#b8302a',bottom:'saree',botCol:'#d8602a',border:'#f0c020',pallu:'#e8902a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,bangle:'#e8e0d0'});
const MAN=person({skin:'#8a5a38',top:'kurta',topCol:'#e8dcc0',bottom:'dhoti',botCol:'#f0ece0',crown:turban('#e8a020'),mous:'#14100c',hair:RH.short('#14100c')});
const HIS=person({female:1,skin:'#c08e64',top:'kurta',topCol:'#3a5a8a',bottom:'pants',botCol:'#3a3a48',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),shoe:'#2a2018'});
const LV={};const PT={rsh:.6,rel:1.05,lsh:.12,lel:.1};
function setup(){LV.e=LIVE(ELD,(lt,t)=>idle(smoothPose({},{rsh:2.0,rel:1.1,lsh:.15,lel:.1,head:.1},ss((lt-.4)/.6)),t,1,.5));LV.w=LIVE(WOM,(lt,t)=>idle({lsh:.4,lel:-1.7,rsh:.2,rel:-.3,head:-.15},t,2,.6));LV.m=LIVE(MAN,(lt,t)=>idle({rsh:.6,rel:-1.4,lsh:.2,head:-.1},t,3,.6));
  LV.h=LIVE(HIS,(lt,t)=>idle(smoothPose({},PT,ss((lt-.3)/.5)),t,4,.5));LV.h0=LIVE(HIS,(lt,t)=>idle({rsh:.35,rel:-1.9,lsh:.3,lel:-.4,head:.05},t,5,.5))}
// ---- world ----
function moonSky(t){skyV(['#060a1e','#10183a','#24305a','#3a3a5a']);stars(t,70,900);moon(820,420,70,t);glowAt(820,420,260,'rgba(200,210,255,.25)')}
function daySky(t,dusk){skyV(dusk?['#2a2040','#8a4a4a','#e08a4a','#f0c080']:['#7ab0d8','#bcd4e0','#f0e2c0','#f6e8c8']);glowAt(760,560,400,dusk?'rgba(255,170,100,.45)':'rgba(255,245,210,.5)')}
function sand(col='#d8b078'){x.fillStyle=col;x.fillRect(-400,1360,W+800,900);x.fillStyle='rgba(120,80,40,.12)';for(let i=0;i<24;i++)x.fillRect(-300+hash(i)*(W+600),1380+hash(i+5)*520,60,4)}
// house: o.lit window glow, o.ruin 0..1 (roof gone, wall broken)
function house(cx,by,s,o={}){x.save();x.translate(cx,by);x.scale(s,s);const c=o.night?'#5a5470':'#d0a670',ru=o.ruin||0;x.fillStyle=shd(c,-.08);x.beginPath();x.moveTo(-110,0);x.lineTo(-110,-170+ru*30);for(let i=0;i<=8;i++){x.lineTo(-110+i*27.5,-170-(ru?hash(i+cx)*60*ru*(i%2?1:-.3):0))}x.lineTo(110,-170);x.lineTo(110,0);x.closePath();x.fill();
  if(ru<.5){x.fillStyle=shd(c,-.25);x.fillRect(-124,-186,248,18)}x.fillStyle=o.night?'#1a1828':'#3a2818';x.fillRect(-30,-100,60,100);x.fillStyle=o.lit?'rgba(255,200,110,'+o.lit+')':(o.night?'#14121e':'#4a3020');x.fillRect(55,-130,34,40);x.fillRect(-90,-130,34,40);
  if(o.lit){x.save();x.globalAlpha=o.lit;glowAt(72,-110,60,'rgba(255,190,90,.5)');glowAt(-72,-110,60,'rgba(255,190,90,.5)');x.restore()}
  if(ru>0){x.fillStyle='rgba(120,90,60,.6)';for(let i=0;i<5;i++){x.beginPath();x.ellipse(-90+hash(i+cx)*180,-6,14+hash(i)*16,8,0,0,6.28);x.fill()}}x.restore()}
function lane(t,o={}){for(let r=0;r<2;r++)for(let i=0;i<6;i++){const px=-60+i*230+r*115,by=1180+r*180;house(px,by,.75+r*.25,{night:o.night,lit:o.lit?cl(o.lit(i+r*6)):0,ruin:o.ruin})}}
function lantern(cx,cy,t){x.save();x.translate(cx,cy+Math.sin(t*3)*4);x.strokeStyle='#3a2a1a';x.lineWidth=3;x.beginPath();x.moveTo(0,-40);x.lineTo(0,-20);x.stroke();glowAt(0,0,90,'rgba(255,190,90,.5)');x.fillStyle='#ffcf6a';rr(-16,-20,32,40,6);x.fill();x.restore()}
function cart(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#6a4a2a';x.fillRect(-160,-150,260,60);x.fillStyle='#d8c8a8';x.beginPath();x.ellipse(-30,-160,110,60,0,Math.PI,0);x.fill();for(const wx of[-110,60]){x.save();x.translate(wx,-60);x.rotate(t*2);x.strokeStyle='#3a2a1a';x.lineWidth=10;x.beginPath();x.arc(0,0,60,0,6.28);x.stroke();for(let i=0;i<6;i++){x.rotate(1.05);x.beginPath();x.moveTo(0,0);x.lineTo(60,0);x.stroke()}x.restore()}
  x.fillStyle='#d8d0c0';x.beginPath();x.ellipse(230,-120,90,50,0,0,6.28);x.fill();x.beginPath();x.ellipse(310,-150,34,30,0,0,6.28);x.fill();x.fillStyle='#c8c0b0';[190,260].forEach((lx,i)=>x.fillRect(lx+Math.sin(t*4+i*3)*8,-90,18,90));x.restore()}
function ledger(cx,cy,w,h,p){x.save();x.globalAlpha=ss(p*2);x.translate(cx,cy);x.rotate(-.03);x.fillStyle='#f2e6c8';x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=24;x.fillRect(-w/2,-h/2,w,h);x.shadowBlur=0;x.strokeStyle='rgba(120,90,50,.3)';x.lineWidth=2;for(let i=1;i<10;i++){x.beginPath();x.moveTo(-w/2+30,-h/2+i*h/10);x.lineTo(w/2-30,-h/2+i*h/10);x.stroke()}x.restore()}
function stepwell(cx,by,s,dry){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#b08a5a';x.fillRect(-300,-40,600,40);for(let i=0;i<5;i++){x.fillStyle=shd('#a07a4a',-i*.06);x.fillRect(-260+i*40,i*40,520-i*80,40)}x.fillStyle=dry?'#7a5a3a':'#3a6a8a';x.fillRect(-60,200,120,30);if(dry){x.strokeStyle='#4a3420';x.lineWidth=3;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-50+i*25,202);x.lineTo(-40+i*25+hash(i)*10,228);x.stroke()}}x.restore()}
function cracks(y,p){x.save();x.globalAlpha=ss(p);x.strokeStyle='rgba(70,45,20,.7)';x.lineWidth=4;for(let i=0;i<9;i++){let px=60+i*120,py=y+hash(i)*200;x.beginPath();x.moveTo(px,py);for(let j=0;j<4;j++){px+=(hash(i*7+j)-.5)*90;py+=40;x.lineTo(px,py)}x.stroke()}x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(3);kb(lt,T,1.15,1.0,540,1080,540,1060,()=>{moonSky(t);sand('#3a3448');lane(t,{night:1,lit:i=>1-(lt-1.2-i*.12)/.3})});
  tape(lt<R(1)?'कहते हैं…':(lt<R(2)?'एक ही रात में…':'पूरा गाँव ग़ायब!'),540,250,66,cl(lt/.25))}
function S2(lt,t){const T=R(6)-R(3),b=R(4)-R(3);kb(lt,T,1.0,1.12,540,1080,540,1100,()=>{if(lt<b){moonSky(t);sand('#3a3448');lane(t,{night:1})}else{daySky(t,0);sand();lane(t,{})}if(lt>b){x.save();x.globalAlpha=.25;x.fillStyle='#e8d0a0';x.fillRect(0,1150,W,300);x.restore()}});
  countTo(400,'+ घर',540,560,130,lt/1.2);tape(lt<b?'चार सौ से ज़्यादा घर':(lt<R(5)-R(3)?'और सुबह…':'एक भी इंसान नहीं!'),540,250,62,cl(lt/.25))}
function S3(lt,t){const T=R(9)-R(6);kb(lt,T,1.0,1.08,540,1000,540,980,()=>{moonSky(t);sand('#3a3448');for(let i=0;i<4;i++)house(820+i*180,1330,.6,{night:1});x.save();x.translate(-lt*50,0);cart(300,1420,.9,t);lantern(560,1160,t);x.restore();putLive(LV.e,lt,t,640,1500,620,1);putLive(LV.w,lt,t,260,1500,520,1)});
  tape(lt<R(7)-R(6)?'और जाते-जाते…':'श्राप दे गए!',540,250,66,cl(lt/.25));if(lt>R(8)-R(6))lab('"यहाँ कोई नहीं बसेगा"',540,410,46,(lt-(R(8)-R(6)))/.4,'#A9C8FF')}
function S4(lt,t){const b=R(10)-R(9);if(lt<b){daySky(t,0);x.fillStyle='rgba(30,20,10,.45)';x.fillRect(0,0,W,H);indiaMap(540,880,640,lt/1.0,[.15,.33],'कुलधरा • जैसलमेर');tape('जैसलमेर के पास',540,250,66,cl(lt/.25));return}
  const l=lt-b;kb(l,3,1.15,1.0,540,1060,540,1080,()=>{daySky(t,0);dunes(1250,t);sand();lane(t,{ruin:1})});tape('कुलधरा — आज भी वीरान',540,250,62,cl(l/.25))}
function S5(lt,t){kb(lt,R(14)-R(12),1.0,1.06,540,900,540,900,()=>{daySky(t,1);x.fillStyle='rgba(20,14,10,.55)';x.fillRect(0,0,W,H);sand('#8a6a48');for(let i=0;i<84;i++){const px=120+(i%12)*76,py=580+Math.floor(i/12)*88,a=i?cl(1-(lt-.5-i*.012)/.4):1;x.fillStyle=i?`rgba(255,196,106,${.25+.75*a})`:'#E23B3B';x.beginPath();x.arc(px,py,i?14:22,0,6.28);x.fill()}});
  countTo(83,' और गाँव',540,440,90,(lt-.3)/1.4);tape('कहानी: उसी रात…',540,250,64,cl(lt/.25))}
function S6(lt,t){const b=R(16)-R(14);kb(lt,R(18)-R(14),1.0,1.12,540,1040,540,1000,()=>{daySky(t,1);sand('#c89a68');lane(t,{ruin:1})});
  if(lt<b)qmarks(lt,[[300,760,-.12],[780,700,.12]]);tape(lt<b?'रातों-रात ख़ाली क्यों?':'जवाब: रिकॉर्ड और कुएँ',540,250,62,cl(lt/.25),lt<b?{}:{fill:'#A9C8FF'})}
function S7(lt,t){kb(lt,R(23)-R(18),1.06,1.0,540,1000,540,1000,()=>{daySky(t,1);sand('#c89a68');for(let i=0;i<4;i++)house(140+i*270,1330,.7,{ruin:1});putLive(LV.h0,lt,t,540,1500,640,1)});
  tape(lt<R(19)-R(18)?'भूत…':(lt<R(20)-R(18)?'…या कुछ और?':'कमेंट में लिखिए 👇'),540,250,66,cl(lt/.25))}
function S8(lt,t){kb(lt,R(25)-R(23),1.1,1.0,540,1000,540,1000,()=>{moonSky(t);sand('#3a3448');lane(t,{night:1,lit:i=>.8})});x.save();x.globalAlpha=.4*ss(lt/.4);x.fillStyle='#f4e8d0';x.fillRect(0,0,W,H);x.restore();
  tape('रातों-रात?',540,250,72,cl(lt/.25),{strike:(lt-.8)/.4});stamp('हुआ ही नहीं!',540,800,96,(lt-(R(24)-R(23)))/1.0,'#E23B3B')}
function S9(lt,t){const T=R(29)-R(25);kb(lt,T,1.0,1.04,540,960,540,960,()=>{daySky(t,0);sand();ledger(420,780,680,760,lt/.5);
    const B=[['पहले',1500,R(25)],['1815',800,R(26)],['1890',37,R(27)]];B.forEach((b,i)=>{const p=ss((lt-(b[2]-R(25))-.2)/.7);const hh=520*b[1]/1500*p;const px=210+i*210;x.fillStyle=i==2?'#E23B3B':'#a07a4a';x.fillRect(px-60,1080-hh,120,hh);x.fillStyle='#3a2a1a';x.font=F(800,40);x.textAlign='center';x.fillText(b[0],px,1130);if(p>.05)x.fillText(Math.round(b[1]*p)+(i?'':'+'),px,1060-hh)});
    putLive(LV.h0,lt,t,900,1500,460,1)});tape(lt<R(26)-R(25)?'कभी 1500+ लोग':(lt<R(28)-R(25)?'धीरे-धीरे घटे…':'सिर्फ़ सैंतीस!'),540,250,62,cl(lt/.25))}
function S10(lt,t){const b=R(30)-R(29);kb(lt,R(33)-R(29),1.0,1.1,540,1060,540,1000,()=>{daySky(t,0);sand('#d0a470');if(lt<b){stepwell(540,1290,1.2,1);cracks(1560,lt/.8)}else{lane(t,{ruin:1});cracks(1390,1);if(lt>R(32)-R(29)){x.save();x.translate(Math.sin(t*40)*4*ss(1-(lt-(R(32)-R(29)))/.8),0);x.restore()}}});
  tape(lt<b?'कुएँ सूख चुके थे':(lt<R(32)-R(29)?'गिरी छतें, टूटे खंभे':'शायद भूकंप'),540,250,62,cl(lt/.25),lt<b?{}:{fill:'#A9C8FF'})}
function S11(lt,t){const T=R(35)-R(33);kb(lt,T,1.0,1.06,540,1000,540,1000,()=>{daySky(t,1);sand('#c89a68');const k=ss(lt/T);for(let i=0;i<6;i++){house(110+i*172,1330,.62,{ruin:cl(k*1.4-i*.12)})}});
  x.save();x.fillStyle='rgba(0,0,0,.5)';x.fillRect(140,560,800,16);x.fillStyle='#FFC46A';x.fillRect(140,560,800*ss(lt/T),16);x.restore();lab('1800',160,620,40,1);lab('1900',920,620,40,1);
  tape(lt<R(34)-R(33)?'गाँव धीरे-धीरे…':'करीब सौ साल में ख़ाली',540,250,62,cl(lt/.25))}
function S12(lt,t){kb(lt,R(37)-R(35),1.1,1.0,540,1000,540,1000,()=>{daySky(t,1);sand('#c89a68');lane(t,{ruin:1});putLive(LV.h0,lt,t,330,1500,560,1);putLive(LV.m,lt,t,800,1500,520,1)});tape(lt<R(36)-R(35)?'भूतिया कुलधरा का सच':'पता था?',540,250,66,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{daySky(t,1);sand('#c89a68');lane(t,{ruin:1});putLive(LV.h0,9,t,540,1500,620,1)},{cmt:'रहस्य खुला',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(37)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'dip',d:.6},{at:R(6),f:S3,tr:'whip',d:.4},{at:R(9),f:S4,tr:'leak',d:.5},{at:R(12),f:S5,tr:'push',d:.5},{at:R(14),f:S6,tr:'iris2',d:.6},{at:R(18),f:S7,tr:'whip',d:.4},{at:R(23),f:S8,tr:'match',d:.5},{at:R(25),f:S9,tr:'push',d:.5},{at:R(29),f:S10,tr:'whip',d:.4},{at:R(33),f:S11,tr:'leak',d:.5},{at:R(35),f:S12,tr:'match',d:.5},{at:R(37),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'wind',.45);ev(.1,'drone',.5);ev(R(2),'boom',.55);ev(R(3)-.3,'whoosh',.35);ev(R(3)+.2,'tick',.4);ev(R(4),'wind',.4);ev(R(5),'hit',.6);ev(R(6)-.25,'whoosh',.4);ev(R(7),'drone',.45);ev(R(7)+.3,'thunder',.35);ev(R(9)-.3,'whoosh',.35);ev(R(9)+.4,'pop',.45);ev(R(10),'hit',.55);
  ev(R(12)-.3,'whoosh',.35);ev(R(13),'tick',.4);ev(R(14)-.3,'whoosh',.4);ev(R(15),'riser',.55);ev(R(16),'hit',.55);ev(R(18)-.25,'whoosh',.4);ev(R(23)-.25,'whoosh',.4);ev(R(23)+.8,'scribble',.45);ev(R(24),'stamp',.65);
  ev(R(25)-.25,'whoosh',.35);ev(R(25),'page',.45);ev(R(26),'pop',.4);ev(R(27),'pop',.4);ev(R(28),'hit',.6);ev(R(29)-.25,'whoosh',.4);ev(R(30),'stone',.5);ev(R(32),'rumble',.55);ev(R(33)-.3,'whoosh',.35);ev(R(35)-.25,'whoosh',.4);ev(R(36),'hit',.5);outroHumanEv(R(37),{c:.5})}
