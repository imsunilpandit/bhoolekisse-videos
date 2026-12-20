var BIGF=1,CAPY=1420;
// 16 Dras, Ladakh — trend26 "cold-doc". PALETTE: glacier blue-grey + stone-mud brown + bukhari-fire orange. Signature: the thermometer that keeps falling; warm windows against blue snow.
TONE={warm:'rgba(150,190,255,.10)',shadow:'rgba(10,30,60,.24)',k:1};CAPC=['#8FD3FF','#FFB04A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[20],OUTRO=P[37];
KEYW=['माइनस','साठ','डिग्री','जम','बर्फ़!','सदियों','द्रास','दूसरी','ठंडी','ज़ोजिला','कट','ज़िंदा','दीवारों','पत्थर','मिट्टी','गर्मी,','राशन','गरम','पचानवे','ख़ाली','सर्दी'];
function woolCap(col){return (g,u,sp,rx,ry)=>{const y0=-ry*.5;g.beginPath();g.moveTo(-rx*1.08,y0+u*.08);g.bezierCurveTo(-rx*1.1,y0-u*.55,rx*1.1,y0-u*.55,rx*1.08,y0+u*.08);g.closePath();const gr=g.createLinearGradient(-rx,0,rx,0);gr.addColorStop(0,shd(col,.18));gr.addColorStop(1,shd(col,-.3));g.fillStyle=gr;g.fill();
  g.strokeStyle=rgba('#ffffff',.14);g.lineWidth=2;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*rx*.28,y0+u*.06);g.quadraticCurveTo(i*rx*.2,y0-u*.2,i*rx*.08,y0-u*.36);g.stroke()}
  g.beginPath();g.ellipse(0,y0+u*.07,rx*1.14,u*.09,0,0,2*PI);g.fillStyle=shd(col,-.15);g.fill();g.fillStyle='#e8d8b8';g.beginPath();g.arc(0,y0-u*.4,u*.07,0,2*PI);g.fill()}}
const MAN=person({skin:'#a06a48',top:'kurta',topCol:'#7a2a24',bottom:'pants',botCol:'#3a3030',crown:woolCap('#5a4a3a'),mous:'#1a120c',hair:RH.short('#14100c'),shoe:'#2a1a10',shawl:'#c8a878'});
const WOM=person({female:1,skin:'#b07a56',top:'kurta',topCol:'#4a2a4a',bottom:'pants',botCol:'#2a2a30',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),shawl:'#b03a2a',crown:woolCap('#8a2a3a'),shoe:'#2a1a10'});
const LV={};const HUG={rsh:.35,rel:-2.3,lsh:.35,lel:-2.3};
function setup(){LV.mc=LIVE(MAN,(lt,t)=>idle(Object.assign({head:.04},HUG),t,1,.8));LV.wc=LIVE(WOM,(lt,t)=>idle(Object.assign({head:-.05},HUG),t,2,.8));
  LV.mp=LIVE(MAN,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,3,.5));LV.wp=LIVE(WOM,(lt,t)=>idle(smoothPose({},{lsh:.6,lel:1.05,rsh:.12,rel:.1},ss((lt-.4)/.5)),t,4,.5));
  LV.ms=LIVE(MAN,(lt,t)=>idle({rsh:.2,rel:.15,lsh:.2,lel:.15},t,5,.6));LV.ws=LIVE(WOM,(lt,t)=>idle(POSE.namaste,t,6,.5));
  LV.mq=LIVE(MAN,(lt,t)=>idle({rsh:.35,rel:-2.4,lsh:.15,lel:.1,head:.12},t,7,.6))}
// ---- world ----
function drasSky(night=0){skyV(night?['#0c1428','#1a2a48','#3a4a68']:['#8aa4c0','#b8cadc','#dfe8f0']);if(!night)glowAt(820,420,380,'rgba(255,250,235,.35)')}
function peaks(t=0){snowPeaks(980,'#6a7a8e','#f2f6fa',3);ridge(1080,70,2,'#9aaabb');mist(t,960,.18)}
function house(cx,by,s,t,warm=1,smoke=1){x.save();x.translate(cx,by);x.scale(s,s);
  x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-170,-6,340,14);
  const g=x.createLinearGradient(-160,0,160,0);g.addColorStop(0,'#9a7a5a');g.addColorStop(1,'#6a5038');x.fillStyle=g;x.fillRect(-160,-260,320,260);
  x.fillStyle='rgba(60,40,25,.35)';for(let r=0;r<7;r++)for(let c=0;c<6;c++){x.beginPath();x.ellipse(-140+c*56+(r%2)*26,-240+r*36,22,13,0,0,6.28);x.fill()}
  x.fillStyle='#e8e0d0';x.fillRect(-160,-150,320,8);
  x.fillStyle='#4a3020';x.fillRect(-178,-280,356,26);x.fillStyle='#f6f9fc';x.beginPath();x.moveTo(-186,-278);x.quadraticCurveTo(0,-318,186,-278);x.lineTo(186,-268);x.lineTo(-186,-268);x.closePath();x.fill();
  [[-90,-205],[90,-205]].forEach(([wx,wy])=>{x.fillStyle='#3a2414';x.fillRect(wx-34,wy-34,68,62);x.fillStyle=warm?'#ffb04a':'#2a3040';x.fillRect(wx-24,wy-24,48,42);if(warm){x.save();x.globalCompositeOperation='screen';glowAt(wx,wy,90,'rgba(255,170,70,.35)');x.restore()}x.strokeStyle='#3a2414';x.lineWidth=5;x.beginPath();x.moveTo(wx,wy-24);x.lineTo(wx,wy+18);x.stroke()});
  x.fillStyle='#4a2a18';x.fillRect(-30,-110,60,110);x.fillStyle='#7a5a3a';x.fillRect(110,-320,30,44);
  if(smoke)for(let i=0;i<6;i++){const k=((t*.25+i/6)%1);x.fillStyle='rgba(230,235,240,'+(.45*(1-k))+')';x.beginPath();x.arc(125+Math.sin(k*5+i)*20+k*40,-330-k*220,14+k*40,0,6.28);x.fill()}
  x.fillStyle='#f6f9fc';x.beginPath();x.ellipse(0,0,220,22,0,Math.PI,0);x.fill();x.restore()}
function snowGround(y=1380){const g=x.createLinearGradient(0,y,0,H);g.addColorStop(0,'#eef3f8');g.addColorStop(1,'#b8c8d8');x.fillStyle=g;x.fillRect(-300,y,W+600,H-y+300);x.fillStyle='rgba(120,150,180,.18)';for(let i=0;i<14;i++){x.beginPath();x.ellipse(hash(i)*W,y+40+hash(i+3)*460,90+hash(i+5)*80,10,0,0,6.28);x.fill()}}
function village(t,night=0){drasSky(night);peaks(t);snowGround(1300);house(200,1320,.9,t,1);house(880,1300,.75,t,1);house(560,1250,.55,t,1)}
function therm(cx,cy,h,v,p=1){if(p<=0)return;x.save();x.globalAlpha=ss(p*2);x.fillStyle='rgba(10,16,28,.6)';rr(cx-90,cy-h/2-40,180,h+150,30);x.fill();
  x.fillStyle='#e8eef4';rr(cx-26,cy-h/2,52,h,26);x.fill();x.beginPath();x.arc(cx,cy+h/2+20,48,0,6.28);x.fill();
  const lev=cy-h/2+20+(h-40)*(1-(v+60)/80);x.fillStyle=v<-30?'#3a8ad8':'#e2483a';rr(cx-14,lev,28,cy+h/2-lev+10,14);x.fill();x.beginPath();x.arc(cx,cy+h/2+20,36,0,6.28);x.fill();
  x.fillStyle='#F7EBD3';x.font=F(800,28);x.textAlign='left';x.textBaseline='middle';[20,0,-20,-40,-60].forEach(d=>{const yy=cy-h/2+20+(h-40)*(1-(d+60)/80);x.fillRect(cx+30,yy-2,22,4);x.fillText(d+'',cx+56,yy)});x.restore()}
function icicles(x0,x1,y,n,len,seed=1){x.fillStyle='rgba(220,240,255,.9)';for(let i=0;i<n;i++){const px=x0+(x1-x0)*i/(n-1),l=len*(.4+.6*hash(i+seed));x.beginPath();x.moveTo(px-8,y);x.lineTo(px+8,y);x.lineTo(px,y+l);x.closePath();x.fill()}}
function tap(cx,cy,frz,t){x.save();x.translate(cx,cy);x.fillStyle='#6a7078';x.fillRect(-420,-30,380,60);x.fillStyle='#8a9098';rr(-60,-50,120,100,18);x.fill();x.fillRect(-20,-110,40,70);x.fillRect(-60,-120,120,26);x.fillStyle='#5a6068';x.fillRect(20,-14,90,44);x.fillRect(80,-14,34,90);
  const L=380*frz;if(L>0){const g=x.createLinearGradient(0,70,0,70+L);g.addColorStop(0,'rgba(220,245,255,.95)');g.addColorStop(1,'rgba(170,220,250,.85)');x.fillStyle=g;x.beginPath();x.moveTo(82,76);x.lineTo(112,76);x.lineTo(104+Math.sin(L*.05)*4,76+L);x.lineTo(97,76+L+30);x.lineTo(88,76+L);x.closePath();x.fill();x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=3;x.beginPath();x.moveTo(90,90);x.lineTo(92,70+L);x.stroke()}
  x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.ellipse(-200,-30,200,14,0,Math.PI,0);x.fill();icicles(-400,-60,30,9,60*frz+10,3);x.restore()}
// cut-away of a Ladakhi house wall: cold outside | thick stone+mud wall | warm room
function wallCut(lt,t,p){x.fillStyle='#1e3050';x.fillRect(-300,-300,520,H+600);snowFall(t,40,.7);x.fillStyle='#eef3f8';x.fillRect(-300,1370,520,800);
  x.fillStyle='#4a2a18';x.fillRect(220,-300,W+300,H+600);const wg=x.createRadialGradient(780,1000,40,780,1000,700);wg.addColorStop(0,'rgba(255,170,70,'+(.55*p)+')');wg.addColorStop(1,'rgba(80,30,10,0)');x.fillStyle=wg;x.fillRect(220,0,W,H);
  x.fillStyle='#6a4a30';x.fillRect(220,1370,W,700);
  const g=x.createLinearGradient(220,0,420,0);g.addColorStop(0,'#8a7058');g.addColorStop(1,'#6a5040');x.fillStyle=g;x.fillRect(220,200,200,1170);x.fillStyle='rgba(50,34,22,.45)';for(let r=0;r<24;r++)for(let c=0;c<3;c++){x.beginPath();x.ellipse(250+c*64+(r%2)*24,230+r*50,28,18,hash(r*3+c)*.6,0,6.28);x.fill()}
  x.fillStyle='rgba(200,170,130,.35)';for(let i=0;i<60;i++)x.fillRect(225+hash(i)*190,210+hash(i+9)*1150,6,6);
  x.fillStyle='#3a2414';x.fillRect(200,170,1000,40);x.fillStyle='#f6f9fc';x.fillRect(-300,150,720,30);
  // bukhari stove
  x.fillStyle='#2a2a2e';rr(900,1180,150,190,14);x.fill();x.fillRect(955,880,40,300);const fl=.6+.4*Math.sin(t*9);x.fillStyle='rgba(255,'+(120+60*fl|0)+',40,.95)';rr(930,1250,90,60,10);x.fill();glowAt(975,1280,160*fl,'rgba(255,150,50,.5)')}
function arrowsCold(lt,p){for(let i=0;i<4;i++){const k=((lt*.7+i*.25)%1),y=420+i*200;x.save();x.globalAlpha=p*Math.sin(k*Math.PI);x.strokeStyle='#8FD3FF';x.lineWidth=12;x.lineCap='round';const xx=-40+k*230;x.beginPath();x.moveTo(xx-80,y);x.lineTo(Math.min(xx,205),y);x.stroke();x.restore()}}
function arrowsHeat(lt,p){for(let i=0;i<4;i++){const k=((lt*.6+i*.25)%1),y=480+i*190;x.save();x.globalAlpha=p*Math.sin(k*Math.PI);x.strokeStyle='#FFB04A';x.lineWidth=12;x.lineCap='round';const ph=k<.5?k*2:2-k*2;const xx=700-ph*260;x.beginPath();x.moveTo(xx+80,y);x.lineTo(xx,y);x.lineTo(xx+26,y-22);x.moveTo(xx,y);x.lineTo(xx+26,y+22);x.stroke();x.restore()}}
function sack(cx,by,s,c='#c8b48a'){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle=c;x.beginPath();x.moveTo(-60,0);x.quadraticCurveTo(-74,-80,-44,-130);x.lineTo(44,-130);x.quadraticCurveTo(74,-80,60,0);x.closePath();x.fill();x.fillStyle=shd(c,-.25);x.fillRect(-46,-136,92,14);x.strokeStyle='rgba(0,0,0,.15)';x.lineWidth=3;x.beginPath();x.moveTo(-30,-100);x.lineTo(-24,-20);x.stroke();x.restore()}
function store(lt,t,n){x.fillStyle='#3a2618';x.fillRect(-300,-300,W+600,H+600);glowAt(540,700,700,'rgba(255,170,90,.28)');x.fillStyle='#5a3a24';x.fillRect(-300,1300,W+600,700);
  x.fillStyle='#6a4a2e';[620,900].forEach(y=>x.fillRect(40,y,1000,24));
  const cols=['#c8b48a','#b8a070','#d8c8a0','#a89060'];for(let i=0;i<n;i++){const r=Math.floor(i/5),c=i%5;const yy=[1300,900,620][r]||620;sack(130+c*200,yy,r?.8:1.05,cols[i%4])}
  for(let i=0;i<6;i++){x.strokeStyle='#4a3020';x.lineWidth=3;x.beginPath();x.moveTo(160+i*150,240);x.lineTo(160+i*150,330);x.stroke();x.fillStyle='#e88a2a';for(let j=0;j<5;j++){x.beginPath();x.arc(160+i*150+(j%2?8:-8),340+j*26,13,0,6.28);x.fill()}}}
function potScene(t){x.fillStyle='#2e1c12';x.fillRect(-300,-300,W+600,H+600);glowAt(540,1000,700,'rgba(255,160,70,.35)');x.fillStyle='#5a3a24';x.fillRect(-300,1180,W+600,800)}
function pot(cx,cy,s,t){x.save();x.translate(cx,cy);x.scale(s,s);glowAt(0,60,220,'rgba(255,140,40,.5)');x.fillStyle='#2a2a2e';rr(-170,40,340,120,12);x.fill();x.fillStyle='#ff9a3a';x.fillRect(-120,70,240,30);
  x.fillStyle='#8a5a2a';x.beginPath();x.ellipse(0,0,150,40,0,0,6.28);x.fill();x.fillStyle='#6a4020';x.beginPath();x.moveTo(-150,0);x.quadraticCurveTo(-160,120,0,130);x.quadraticCurveTo(160,120,150,0);x.closePath();x.fill();x.fillStyle='#d8a050';x.beginPath();x.ellipse(0,0,130,30,0,0,6.28);x.fill();
  for(let i=0;i<6;i++){const k=((t*.4+i/6)%1);x.fillStyle='rgba(255,255,255,'+(.4*(1-k))+')';x.beginPath();x.arc(-60+i*24+Math.sin(k*6+i)*20,-30-k*260,16+k*40,0,6.28);x.fill()}x.restore()}
function calPage(cx,cy,s,p){if(p<=0)return;x.save();x.translate(cx,cy);x.rotate(-.04);x.scale(s*ss(p*1.5),s*ss(p*1.5));x.fillStyle='#f4efe4';rr(-220,-200,440,400,16);x.fill();x.fillStyle='#b83a2a';rr(-220,-200,440,110,16);x.fill();x.fillRect(-220,-120,440,30);
  x.fillStyle='#fff';x.font=F(800,60);x.textAlign='center';x.textBaseline='middle';x.fillText('जनवरी',0,-140);x.fillStyle='#222';x.font=F(800,140);x.fillText('1995',0,40);x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(2);kb(lt,T,1.12,1.0,540,980,540,960,()=>{village(t);snowFall(t,160,.9)});x.fillStyle='rgba(8,14,28,.35)';x.fillRect(0,0,W,H);
  const v=lt<R(1)?0:-60*ss((lt-R(1))/1.6);if(lt>R(1)-.2)putLive(LV.mc,lt,t,800,1500,590,ss((lt-R(1)+.2)/.4));therm(300,760,560,v,lt/.3);countTo(-60,'°C',540,320,120,(lt-R(1))/1.6,'#8FD3FF');tape(lt<R(1)?'यहाँ पारा…':'माइनस 60 डिग्री!',540,1200,66,cl(lt/.25))}
function S2(lt,t){const b=R(3)-R(2),T=R(5)-R(2);if(lt<b+.2){kb(lt,b,1.0,1.1,540,960,560,980,()=>{x.fillStyle='#5a5048';x.fillRect(-300,-300,W+600,H+600);x.fillStyle='rgba(0,0,0,.2)';for(let r=0;r<16;r++)for(let c=0;c<8;c++){x.beginPath();x.ellipse(c*150+(r%2)*70,r*130,60,40,0,0,6.28);x.fill()}tap(560,760,ss(lt/1.3),t);x.fillStyle='#e8f0f8';x.fillRect(-300,1260,W+600,700)});tape('नल का पानी = बर्फ़',540,260,62,cl(lt/.25));return}
  const l=lt-b;kb(l,T-b,1.25,1.0,540,1000,540,960,()=>{drasSky();peaks(t);snowGround(1150);snowFall(t,200,.9)});tape('चारों ओर सिर्फ़ बर्फ़',540,260,62,cl(l/.25),{fill:'#8FD3FF'})}
function S3(lt,t){const T=R(8)-R(5);kb(lt,T,1.0,1.06,540,960,540,990,()=>{village(t);snowFall(t,60,.6);putLive(LV.mc,lt,t,300,1500,600,1);putLive(LV.wc,lt,t,790,1500,610,1)});
  tape(lt<R(6)-R(5)?'फिर भी यहाँ के लोग…':'सदियों से यहीं!',540,260,62,cl(lt/.25));chip('यहीं घर, यहीं ज़िंदगी',540,380,50,(lt-(R(6)-R(5)))/.4,'#FFB04A')}
function S4(lt,t){const b=R(10)-R(8),T=R(11)-R(8);drasSky(1);peaks(t);x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,0,W,H);indiaMap(540,860,680,lt/.8,[.34,.09],'द्रास • लद्दाख');
  tape(lt<R(9)-R(8)?'ये है लद्दाख का…':'द्रास',540,250,70,cl(lt/.25));factCard('2','दुनिया की दूसरी सबसे ठंडी बस्ती',540,1230,(lt-b)/.4,40)}
function S5(lt,t){const T=R(13)-R(11),b=R(12)-R(11);kb(lt,T,1.0,1.1,540,960,540,990,()=>{drasSky();snowPeaks(1000,'#5a6a7e','#f2f6fa',7);
    x.strokeStyle='#6a6058';x.lineWidth=36;x.lineCap='round';x.beginPath();x.moveTo(120,1500);x.lineTo(860,1340);x.lineTo(260,1180);x.lineTo(760,1050);x.stroke();
    const k=ss(lt/1.8);x.fillStyle='#f2f6fa';x.beginPath();x.moveTo(-200,1600-k*500);for(let i=0;i<=12;i++)x.lineTo(i*110-100,1600-k*520-Math.sin(i*1.3)*40);x.lineTo(W+200,H+200);x.lineTo(-200,H+200);x.closePath();x.fill();snowFall(t,220,1)});
  stamp('रास्ता बंद',540,760,84,(lt-.9)/1,'#2a6ab8');tape(lt<b?'ज़ोजिला दर्रा बंद होते ही…':'द्रास दुनिया से कट जाता है',540,250,58,cl(lt/.25));factCard('!','सर्दियों में महीनों तक',540,1180,(lt-b)/.4,42)}
function S6(lt,t){const T=R(15)-R(13),b=R(14)-R(13);kb(lt,T,1.0,1.05,540,960,540,990,()=>{village(t,1);snowFall(t,120,.8);putLive(LV.mq,lt,t,560,1500,610,1)});
  qmarks(lt,[[880,620,.15],[200,700,-.12]]);tape(lt<b?'इतनी ठंड में…':'ज़िंदा कैसे रहते हैं?',540,250,64,cl(lt/.25))}
function S7(lt,t){const T=R(17)-R(15);kb(lt,T,1.0,1.35,540,960,560,1000,()=>{drasSky();peaks(t);snowGround(1300);house(540,1440,1.9,t,1)});
  x.save();x.globalAlpha=ss((lt-.6)/.5);x.strokeStyle='#FFB04A';x.lineWidth=10;x.setLineDash([22,14]);rr(140,620,800,520,24);x.stroke();x.restore();tape(lt<R(16)-R(15)?'जवाब…':'घरों की दीवारों में!',540,250,64,cl(lt/.25),{fill:'#FFB04A'})}
function S8(lt,t){const T=R(20)-R(17);kb(lt,T,1.04,1.0,540,960,540,960,()=>{village(t);snowFall(t,50,.5);putLive(LV.mc,lt,t,290,1500,600,1);putLive(LV.ws,lt,t,800,1500,600,1)});
  tape(lt<R(18)-R(17)?'अंदाज़ा कमेंट करें':'बर्फ़ में ज़िंदगी के किस्से',540,250,60,cl(lt/.25))}
function S9(lt,t){const T=R(24)-R(20),b=R(22)-R(20);kb(lt,T,1.08,1.0,540,960,540,960,()=>{wallCut(lt,t,ss(lt/1.2));arrowsCold(lt,1);arrowsHeat(lt,ss((lt-b)/.5));putLive(LV.ws,lt,t,680,1370,900,1)});
  lab('ठंड',110,300,52,lt/.4,'#8FD3FF');lab('गर्मी',760,300,52,(lt-b)/.4,'#FFB04A');factCard('1','मोटी पत्थर-मिट्टी की दीवारें',540,1650,(lt-.3)/.4,40);
  tape(lt<b?'पत्थर + मिट्टी':'गर्मी बाहर नहीं जाती',540,190,58,cl(lt/.25))}
function S10(lt,t){const T=R(27)-R(24);kb(lt,T,1.0,1.06,540,960,540,990,()=>{store(lt,t,Math.min(15,Math.floor(lt*5)));putLive(LV.wp,lt,t,760,1500,600,1)});
  factCard('2','पूरी सर्दी का राशन पहले से',540,470,(lt-.3)/.4,40);tape(lt<R(25)-R(24)?'बर्फ़ से पहले ही…':'राशन जमा!',540,250,62,cl(lt/.25))}
function S11(lt,t){const T=R(30)-R(27);kb(lt,T,1.0,1.08,540,960,540,990,()=>{potScene(t);pot(540,1014,1.1,t);putLive(LV.ms,lt,t,250,1500,600,1);putLive(LV.wc,lt,t,830,1500,580,1)});
  factCard('3','भारी और गरम खाना',540,470,(lt-.3)/.4,42);tape(lt<R(28)-R(27)?'खाना भारी और गरम':'ठंड से लड़ने की ताक़त',540,250,60,cl(lt/.25))}
function S12(lt,t){const b=R(33)-R(30),T=R(35)-R(30);if(lt<b){drasSky(1);peaks(t);snowFall(t,260,1);x.fillStyle='rgba(6,10,24,.5)';x.fillRect(0,0,W,H);calPage(330,700,1,(lt-.2)/.5);
    const v=lt<R(32)-R(30)?-20:-20-40*ss((lt-(R(32)-R(30)))/1.2);therm(820,700,500,v,(lt-.4)/.4);countTo(-60,'°C',540,1140,110,(lt-(R(32)-R(30)))/1.2,'#8FD3FF');tape(lt<R(31)-R(30)?'कहते हैं…':'1995: माइनस 60',540,250,64,cl(lt/.25));return}
  const l=lt-b;kb(l,T-b,1.12,1.0,540,960,540,960,()=>{village(t);snowFall(t,90,.7);putLive(LV.ms,l,t,300,1500,595,1);putLive(LV.ws,l,t,790,1500,590,1)});stamp('द्रास ख़ाली नहीं हुआ!',540,560,66,(l-.2)/1,'#2a6ab8')}
function S13(lt,t){kb(lt,R(37)-R(35),1.0,1.08,540,960,540,990,()=>{village(t);snowFall(t,60,.5);putLive(LV.ms,lt,t,300,1500,600,1);putLive(LV.wc,lt,t,790,1500,600,1)});tape(lt<R(36)-R(35)?'इस बर्फ़ीली बस्ती के बारे में…':'आपको पता था?',540,250,58,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{village(t);snowFall(t,50,.5);putLive(LV.ms,9,t,300,1500,595,1);putLive(LV.ws,9,t,790,1500,590,1)},{cmt:'हाँ या ना',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(37)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(5),f:S3,tr:'leak',d:.5},{at:R(8),f:S4,tr:'iris2',d:.6},{at:R(11),f:S5,tr:'push',d:.5},{at:R(13),f:S6,tr:'dip',d:.5},{at:R(15),f:S7,tr:'match',d:.5},{at:R(17),f:S8,tr:'fade',d:.5},
  {at:R(20),f:S9,tr:'whip',d:.4},{at:R(24),f:S10,tr:'push',d:.5},{at:R(27),f:S11,tr:'leak',d:.5},{at:R(30),f:S12,tr:'dip',d:.5},{at:R(35),f:S13,tr:'match',d:.5},{at:R(37),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'wind',.5);ev(.05,'hit',.6);ev(R(1),'boom',.6);ev(R(2)-.25,'whoosh',.4);ev(R(2)+.4,'wind',.4);ev(R(4),'hit',.5);ev(R(5)-.3,'whoosh',.35);ev(R(7),'hit',.45);
  ev(R(8)-.3,'whoosh',.4);ev(R(9),'boom',.5);ev(R(10),'pop',.4);ev(R(11)-.25,'whoosh',.4);ev(R(11)+.9,'stamp',.6);ev(R(12),'wind',.45);ev(R(13)-.3,'whoosh',.3);ev(R(13),'riser',.5);ev(R(14),'hit',.55);
  ev(R(15)-.3,'whoosh',.35);ev(R(16),'hit',.5);ev(R(17)-.3,'whoosh',.3);ev(R(20)-.25,'whoosh',.4);ev(R(21),'pop',.4);ev(R(22),'swell',.4);ev(R(24)-.25,'whoosh',.4);ev(R(25),'pop',.4);ev(R(27)-.3,'whoosh',.35);ev(R(27),'fire',.4);
  ev(R(30)-.3,'whoosh',.4);ev(R(31),'hit',.5);ev(R(32),'boom',.6);ev(R(33),'wind',.4);ev(R(34),'stamp',.6);ev(R(35)-.3,'whoosh',.35);ev(R(36),'hit',.4);outroHumanEv(R(37),{c:.5})}
