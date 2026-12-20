var BIGF=1,CAPY=1420;
// 17 King cobra nest, Agumbe — trend26 "rainforest field-doc". PALETTE: monsoon green + dry-leaf rust + cobra olive with cream bands. Signature: the leaf mound that grows under the coils.
TONE={warm:'rgba(220,190,110,.10)',shadow:'rgba(10,30,15,.24)',k:1};CAPC=['#E8C24A','#9BE07A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[22],OUTRO=P[37];
KEYW=['साँप,','घोंसला','माँ,','तीन','महीने','पहरा','खाना?','कोबरा','करैत','आगुंबे','किंग','लंबा','ज़हरीला','रिसर्च','हाथ-पैर','कुंडली','फंदे','पत्ते,','गड्ढा','बीस','चालीस','अंडे','छोड़कर'];
const SCI=person({female:1,skin:'#a87450',top:'kurta',topCol:'#4a6a4a',bottom:'pants',botCol:'#3a3a32',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),shoe:'#2a2018'});
const SCM=person({skin:'#8a5a3a',top:'kurta',topCol:'#b8a878',bottom:'pants',botCol:'#4a4a38',crown:railCap('#3a5030'),mous:'#14100c',hair:RH.short('#14100c'),shoe:'#1a1410'});
const LV={};
function setup(){LV.wp=LIVE(SCI,(lt,t)=>idle(smoothPose({},{rsh:.3,rel:1.9,lsh:.12,lel:.1},ss((lt-.3)/.5)),t,1,.5));LV.ws=LIVE(SCI,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.15,lel:.1,head:-.06},t,2,.6));
  LV.ms=LIVE(SCM,(lt,t)=>idle({rsh:.35,rel:-2.3,lsh:.35,lel:-2.3,head:.05},t,3,.6));LV.mp=LIVE(SCM,(lt,t)=>idle(smoothPose({},{lsh:.45,lel:1.7,rsh:.12,rel:.1},ss((lt-.3)/.5)),t,4,.5));LV.mq=LIVE(SCM,(lt,t)=>idle({rsh:.35,rel:-2.4,lsh:.15,lel:.1,head:.12},t,5,.6))}
// ---- world ----
function rainforest(t,rain=0,dark=0){skyV(dark?['#0c1e14','#163024','#1e3a2a']:['#5a7a5a','#8aa878','#b8c898']);glowAt(700,500,500,dark?'rgba(120,200,140,.12)':'rgba(255,250,210,.35)');
  for(let i=0;i<8;i++){const px=40+i*150+hash(i)*40;x.fillStyle=shd(dark?'#14241a':'#3a4a2a',hash(i)*.2);x.fillRect(px-16,500,32,900);}
  for(let i=0;i<14;i++){x.fillStyle=shd(dark?'#163222':'#3e6a34',hash(i+2)*.3-.15);x.beginPath();x.ellipse(hash(i)*W,520+hash(i+4)*260,160,110,0,0,6.28);x.fill()}
  x.fillStyle=dark?'#2a2014':'#6a4a2a';x.fillRect(-300,1320,W+600,900);for(let i=0;i<70;i++){x.fillStyle=['#8a5a2a','#a86a30','#6a4020','#b8843a'][i%4];x.beginPath();x.ellipse(hash(i)*W,1340+hash(i+7)*580,26,10,hash(i+3)*3,0,6.28);x.fill()}
  if(rain)rainFall(t,140,'rgba(200,230,220,.35)');motes(t,14,'rgba(230,255,200,')}
// snake body along points (pts from tail to head), width w0 (tail) -> w1 (neck)
function snakeBody(pts,w0,w1,col='#4a4a26',band='#e0d08a'){x.save();x.lineCap='round';x.lineJoin='round';const n=pts.length;
  for(let i=0;i<n-1;i++){const w=lerp(w0,w1,i/(n-1));x.strokeStyle=shd(col,-.25);x.lineWidth=w+6;x.beginPath();x.moveTo(pts[i][0],pts[i][1]+3);x.lineTo(pts[i+1][0],pts[i+1][1]+3);x.stroke()}
  for(let i=0;i<n-1;i++){const w=lerp(w0,w1,i/(n-1));x.strokeStyle=(i%7==3)?band:col;x.lineWidth=w;x.beginPath();x.moveTo(pts[i][0],pts[i][1]);x.lineTo(pts[i+1][0],pts[i+1][1]);x.stroke()}
  for(let i=0;i<n-1;i+=1){const w=lerp(w0,w1,i/(n-1));x.strokeStyle='rgba(255,255,230,.18)';x.lineWidth=w*.22;x.beginPath();x.moveTo(pts[i][0]-w*.15,pts[i][1]-w*.25);x.lineTo(pts[i+1][0]-w*.15,pts[i+1][1]-w*.25);x.stroke()}x.restore()}
// cobra head with hood. mood: 0 calm, 1 alert
function cobraHead(hx,hy,s,t,o={}){const hood=o.hood??1,mood=o.mood||0;x.save();x.translate(hx,hy);x.scale(s*(o.flip?-1:1),s);x.rotate(o.rot||0);
  if(hood>0){const g0=x.createLinearGradient(-150,0,150,0);g0.addColorStop(0,'#4a4a24');g0.addColorStop(.5,'#6a6a34');g0.addColorStop(1,'#3e3e1e');x.fillStyle=g0;x.beginPath();x.moveTo(0,-100);x.bezierCurveTo(-160*hood,-70,-150*hood,120,-34,240);x.lineTo(34,240);x.bezierCurveTo(150*hood,120,160*hood,-70,0,-100);x.fill();
    x.fillStyle='rgba(232,220,150,.9)';x.beginPath();x.moveTo(0,-20);x.bezierCurveTo(-70*hood,0,-60*hood,150,-22,236);x.lineTo(22,236);x.bezierCurveTo(60*hood,150,70*hood,0,0,-20);x.fill();x.strokeStyle='rgba(60,60,30,.6)';x.lineWidth=4;for(let i=0;i<6;i++){const yy=20+i*34,w=(60-i*6)*hood;x.beginPath();x.moveTo(-w,yy);x.quadraticCurveTo(0,yy+8,w,yy);x.stroke()}}
  // head: broad crown tapering to snout
  const g=x.createRadialGradient(-14,-110,6,0,-80,90);g.addColorStop(0,'#82823e');g.addColorStop(1,'#4a4a22');x.fillStyle=g;x.beginPath();x.moveTo(0,-150);x.bezierCurveTo(-62,-150,-66,-90,-44,-52);x.quadraticCurveTo(-26,-24,0,-20);x.quadraticCurveTo(26,-24,44,-52);x.bezierCurveTo(66,-90,62,-150,0,-150);x.fill();
  x.strokeStyle='rgba(30,30,10,.45)';x.lineWidth=3;x.beginPath();x.moveTo(-30,-140);x.quadraticCurveTo(0,-120,30,-140);x.moveTo(-40,-112);x.lineTo(40,-112);x.stroke();
  const bl=((t*.31)%1)>.965?.15:1;for(const sx of[-1,1]){x.fillStyle='#e8d070';x.beginPath();x.ellipse(sx*34,-84,13,12*bl,0,0,6.28);x.fill();x.fillStyle='#120c06';x.beginPath();x.ellipse(sx*34+(o.look||0)*4,-84,7,10*bl,0,0,6.28);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(sx*34-3,-89,3,0,6.28);x.fill();
    x.strokeStyle='#26260e';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(sx*20,-98-(mood?-3:3));x.lineTo(sx*50,-102+(mood?6:-2));x.stroke()}
  x.fillStyle='#120c06';x.beginPath();x.arc(-8,-34,2.5,0,6.28);x.arc(8,-34,2.5,0,6.28);x.fill();x.strokeStyle='#26260e';x.lineWidth=3;x.beginPath();x.moveTo(-26,-40);x.quadraticCurveTo(0,mood?-30:-24,26,-40);x.stroke();
  const tf=Math.sin(t*7)>.4?1:0;if(tf){x.strokeStyle='#c0303a';x.lineWidth=4;x.beginPath();x.moveTo(0,-22);x.lineTo(0,4);x.lineTo(-8,14);x.moveTo(0,4);x.lineTo(8,14);x.stroke()}x.restore()}
// raised cobra: coils on ground at (cx,by), neck rising to hood. h = rise height
function cobraUp(cx,by,s,t,o={}){const h=(o.h??520)*s,sw=Math.sin(t*1.3)*14*s,pts=[];
  for(let i=0;i<=60;i++){const a=i/60*Math.PI*3.4,r=(200-i*1.8)*s;pts.push([cx+Math.cos(a)*r,by-30*s+Math.sin(a)*r*.32])}
  const [ax,ay]=pts[pts.length-1];for(let i=1;i<=24;i++){const k=i/24;pts.push([lerp(ax,cx,k)+Math.sin(k*3.1)*50*s+sw*k,ay-h*k])}
  snakeBody(pts,16*s,58*s);cobraHead(cx+sw,by-30*s-h-40*s,s,t,{hood:o.hood??1,mood:o.mood,look:o.look,flip:o.flip})}
// leaf mound
function mound(cx,by,r,p,t,hole=0){if(p<=0)return;const k=ss(p);x.save();x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(cx,by+6,r*1.1,r*.18,0,0,6.28);x.fill();
  x.fillStyle='#5a3a1e';x.beginPath();x.ellipse(cx,by,r*k,r*.55*k,0,Math.PI,0);x.fill();
  for(let i=0;i<Math.floor(90*k);i++){const a=hash(i)*Math.PI,rr2=hash(i+5)*r*k,px=cx+Math.cos(a)*rr2,py=by-Math.sin(a)*rr2*.55;x.fillStyle=['#8a5a2a','#a86a30','#6a4020','#c08a40','#7a5a28'][i%5];x.beginPath();x.ellipse(px,py,22*s1(i),9,hash(i+3)*3,0,6.28);x.fill()}
  if(hole>0){x.fillStyle='rgba(30,18,8,.85)';x.beginPath();x.ellipse(cx,by-r*.42*k,r*.38*hole,r*.1*hole,0,0,6.28);x.fill()}x.restore()}
function s1(i){return .7+.6*hash(i+11)}
function eggs(cx,cy,n,p,crack=0){for(let i=0;i<n;i++){const q=cl(p*n-i);if(q<=0)continue;const a=i*2.39,r=Math.sqrt(i)*22;const px=cx+Math.cos(a)*r*1.6,py=cy+Math.sin(a)*r*.45;x.save();x.translate(px,py);x.scale(back(q),back(q));x.fillStyle='#f4eedc';x.beginPath();x.ellipse(0,0,26,19,a,0,6.28);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(-8,-6,8,5,a,0,6.28);x.fill();
  if(crack>0&&i%3==0){x.strokeStyle='#4a3a20';x.lineWidth=2.5;x.beginPath();x.moveTo(-14,-4);x.lineTo(-4,4);x.lineTo(4,-6);x.lineTo(14,2);x.stroke()}x.restore()}}
function smallSnake(x0,y0,len,s,t,col,band){const pts=[];for(let i=0;i<=40;i++){const k=i/40;pts.push([x0+k*len,y0+Math.sin(k*9+t*3)*24*s])}snakeBody(pts,8*s,26*s,col,band);const [hx,hy]=pts[40];x.fillStyle=col;x.beginPath();x.ellipse(hx+14*s,hy,26*s,17*s,0,0,6.28);x.fill();x.fillStyle='#111';x.beginPath();x.arc(hx+22*s,hy-6*s,4*s,0,6.28);x.fill()}
function station(cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#c8b898';x.fillRect(-260,-220,520,220);x.fillStyle='#8a3a2a';x.beginPath();x.moveTo(-300,-210);x.lineTo(0,-340);x.lineTo(300,-210);x.closePath();x.fill();
  x.fillStyle='#3a2a1a';x.fillRect(-40,-130,80,130);x.fillStyle='#4a6a7a';x.fillRect(-200,-170,90,70);x.fillRect(110,-170,90,70);x.fillStyle='#f4ecd8';rr(-170,-280,340,50,8);x.fill();x.fillStyle='#2a3a2a';x.font=F(800,30);x.textAlign='center';x.textBaseline='middle';x.fillText('रिसर्च स्टेशन',0,-254);x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(3);kb(lt,T,1.12,1.0,540,1150,540,1000,()=>{rainforest(t);mound(540,1560,380,lt/2.2,t);cobraUp(560,1530,1.15,t,{h:380,hood:ss((lt-.6)/.6),mood:1})});
  tape(lt<R(2)?'ये साँप…':'घोंसला बनाता है!',540,250,70,cl(lt/.25))}
function S2(lt,t){const T=R(6)-R(3);kb(lt,T,1.0,1.08,540,1000,540,980,()=>{rainforest(t,1);mound(540,1500,320,1,t);cobraUp(540,1420,1.05,t,{h:420,hood:1,mood:1,look:Math.sin(t*.8)})});
  countTo(3,' महीने',540,420,100,(lt-(R(4)-R(3)))/1.2);tape(lt<R(4)-R(3)?'और माँ…':'घोंसले पर पहरा',540,250,62,cl(lt/.25))}
function S3(lt,t){const T=R(9)-R(6),b=R(7)-R(6),c=R(8)-R(6);kb(lt,T,1.0,1.06,540,1000,520,1000,()=>{rainforest(t,0,1);cobraUp(300,1520,1.0,t,{h:460,hood:1,mood:1,look:1});const k=ss((lt-b+.2)/.6);if(k>0){smallSnake(1120-480*k,1420,360,1,t,'#2a2a2a','#e8e8e0')}});
  tape(lt<b?'इसका खाना?':'दूसरे साँप!',540,250,64,cl(lt/.25));chip('कोबरा',700,560,54,(lt-c)/.4,'#E8C24A');chip('करैत',860,680,54,(lt-c-.35)/.4,'#9BE07A')}
function S4(lt,t){const b=R(10)-R(9),T=R(12)-R(9);if(lt<b){rainforest(t,1,1);x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,0,W,H);indiaMap(540,880,680,lt/.8,[.31,.74],'आगुंबे • कर्नाटक');tape('कर्नाटक का आगुंबे जंगल',540,250,60,cl(lt/.25));return}
  const l=lt-b;kb(l,T-b,1.15,1.0,540,820,540,960,()=>{rainforest(t,1);cobraUp(540,1560,1.35,t,{h:420,hood:1,mood:1})});tape('किंग कोबरा',540,250,76,cl(l/.25),{fill:'#E8C24A'});factCard('1','दुनिया का सबसे लंबा ज़हरीला साँप',540,1680,(l-(R(11)-R(10)))/.4,38)}
function S5(lt,t){const T=R(15)-R(12);kb(lt,T,1.0,1.06,540,960,540,990,()=>{rainforest(t,1);station(540,1330,1.1);putLive(LV.ws,lt,t,800,1500,590,1);putLive(LV.ms,lt,t,270,1500,600,1)});
  tape(lt<R(13)-R(12)?'आगुंबे में…':'पूरा रिसर्च स्टेशन',540,250,62,cl(lt/.25));factCard('2','इन पर शोध',540,420,(lt-(R(13)-R(12)))/.4,42)}
function S6(lt,t){const T=R(17)-R(15),b=R(16)-R(15);kb(lt,T,1.0,1.12,540,960,540,900,()=>{rainforest(t,0,1);cobraUp(540,1560,1.3,t,{h:440,hood:1,mood:0,look:Math.sin(t)})});
  qmarks(lt,[[860,620,.15],[220,700,-.12]]);chip('हाथ ✗  पैर ✗',540,420,54,lt/.4,'#fff','#111',0,ss((lt-.5)/.4));tape(lt<b?'बिना हाथ-पैर के…':'घोंसला कैसे?',540,250,64,cl(lt/.25))}
function S7(lt,t){const T=R(19)-R(17);kb(lt,T,1.0,1.25,540,1100,540,1250,()=>{rainforest(t,0,1);cobraUp(540,1500,1.0,t,{h:400,hood:1,mood:1});x.save();x.globalAlpha=.5+.4*Math.sin(t*5);x.strokeStyle='#E8C24A';x.lineWidth=10;x.setLineDash([20,14]);x.beginPath();x.ellipse(540,1470,260,110,0,0,6.28);x.stroke();x.restore()});
  tape(lt<R(18)-R(17)?'क्योंकि जवाब…':'शरीर की कुंडली में!',540,250,64,cl(lt/.25),{fill:'#E8C24A'})}
function S8(lt,t){const T=R(22)-R(19);kb(lt,T,1.04,1.0,540,960,540,960,()=>{rainforest(t,1);mound(540,1360,200,1,t);cobraUp(540,1330,.6,t,{h:300,hood:1});putLive(LV.mq,lt,t,260,1500,600,1);putLive(LV.ws,lt,t,820,1500,590,1)});
  tape(lt<R(20)-R(19)?'अंदाज़ा कमेंट करें':'जंगल के अजूबे',540,250,62,cl(lt/.25))}
function S9(lt,t){const T=R(26)-R(22),b=R(24)-R(22);kb(lt,T,1.35,1.42,540,1380,540,1360,()=>{rainforest(t);const sweep=ss((lt-b)/1.8);
    // loop of body sweeping leaves to centre
    const pts=[];for(let i=0;i<=90;i++){const a=i/90*Math.PI*2.1-.4,r=lerp(360,200,sweep)*(1-.25*Math.sin(i/90*Math.PI));pts.push([540+Math.cos(a)*r,1480+Math.sin(a)*r*.36])}
    for(let i=0;i<24;i++){const a=hash(i)*6.28,r0=380+hash(i+2)*120,r=lerp(r0,120+hash(i+4)*80,sweep);x.fillStyle=['#a86a30','#8a5a2a','#c08a40'][i%3];x.beginPath();x.ellipse(540+Math.cos(a)*r,1480+Math.sin(a)*r*.36,26,10,a,0,6.28);x.fill()}
    mound(540,1500,200,sweep,t);snakeBody(pts,18,52);const [hx,hy]=pts[90];cobraHead(hx+10,hy-40,.75,t,{hood:0,mood:1,rot:-.3})});
  factCard('1','शरीर = फंदा',540,420,(lt-.3)/.4,46);tape(lt<b?'शरीर को फंदे जैसा मोड़ा':'सूखे पत्ते खींच लाई',540,250,58,cl(lt/.25))}
function S10(lt,t){const T=R(30)-R(26),b=R(28)-R(26);kb(lt,T,1.3,1.38,540,1420,540,1400,()=>{rainforest(t);mound(540,1520,330,1,t,ss((lt-b)/1));
    const k=(lt*.35)%1;const pts=[];for(let i=0;i<=64;i++){const u=i/64;pts.push([280+u*480,1440-Math.sin(u*Math.PI)*120+Math.sin(u*10+t*4)*14])}{const [ex,ey]=pts[64];for(let j=1;j<=10;j++){const u=j/10;pts.push([ex+Math.sin(u*1.57)*34,ey-u*110])}}if(lt<b+.4){x.save();x.globalAlpha=1-ss((lt-b)/.4);snakeBody(pts,16,50);{const [hx,hy]=pts[pts.length-1];cobraHead(hx,hy+30,.62,t,{hood:.42,mood:1})}x.restore()}
    if(lt<b){x.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<4;i++){const px=320+i*130;x.beginPath();x.moveTo(px-20,1300);x.lineTo(px+20,1300);x.lineTo(px,1340);x.closePath();x.fill()}}});
  factCard('2','ढेर दबाया, बीच में गड्ढा',540,420,(lt-.3)/.4,42);tape(lt<b?'रेंगकर ढेर दबाया':'अंडों के लिए गड्ढा',540,250,60,cl(lt/.25))}
function S11(lt,t){const T=R(32)-R(30);kb(lt,T,1.25,1.4,540,1300,540,1320,()=>{rainforest(t);mound(540,1520,330,1,t,1);eggs(540,1385,30,(lt-.2)/1.6)});
  tape('20 से 40 अंडे',540,250,66,cl(lt/.25),{fill:'#E8C24A'});chip('पत्तों में सूखे',540,400,52,(lt-(R(31)-R(30)))/.4,'#9BE07A')}
function S12(lt,t){const T=R(35)-R(32),b=R(34)-R(32);kb(lt,T,1.0,1.05,540,1000,540,1000,()=>{rainforest(t,0,1);mound(540,1520,330,1,t,1);eggs(540,1385,30,1,lt>b?1:0);
    const go=ss((lt-b)/2.2);x.save();x.globalAlpha=1-go*.6;cobraUp(540+go*700,1450,.9,t,{h:lerp(380,120,go),hood:1-go,mood:1,look:-1});x.restore()});
  tape(lt<b?'बच्चे निकलने से पहले…':'माँ चली जाती है!',540,250,62,cl(lt/.25));stamp('हैरानी!',540,560,80,(lt-(R(33)-R(32))-.1)/1,'#c0303a')}
function S13(lt,t){const T=R(37)-R(35);kb(lt,T,1.0,1.06,540,960,540,990,()=>{rainforest(t,1);mound(540,1360,220,1,t);cobraUp(540,1330,.62,t,{h:300,hood:1});putLive(LV.mp,lt,t,260,1500,600,1);putLive(LV.ws,lt,t,820,1500,590,1)});
  tape(lt<R(36)-R(35)?'साँप भी घोंसला बनाता है':'ये आपने सुना था?',540,250,60,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{rainforest(t,1);mound(540,1360,220,1,t);cobraUp(540,1330,.62,t,{h:300,hood:1});putLive(LV.ms,9,t,260,1500,600,1);putLive(LV.ws,9,t,820,1500,590,1)},{cmt:'हाँ या ना',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(37)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'match',d:.5},{at:R(6),f:S3,tr:'whip',d:.4},{at:R(9),f:S4,tr:'iris2',d:.6},{at:R(12),f:S5,tr:'leak',d:.5},{at:R(15),f:S6,tr:'dip',d:.5},{at:R(17),f:S7,tr:'push',d:.5},
  {at:R(19),f:S8,tr:'fade',d:.5},{at:R(22),f:S9,tr:'whip',d:.4},{at:R(26),f:S10,tr:'match',d:.5},{at:R(30),f:S11,tr:'push',d:.5},{at:R(32),f:S12,tr:'leak',d:.5},{at:R(35),f:S13,tr:'dip',d:.5},{at:R(37),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'hit',.6);ev(.3,'wind',.3);ev(R(2),'boom',.55);ev(R(3)-.3,'whoosh',.35);ev(R(4),'drone',.4);ev(R(5),'hit',.5);ev(R(6)-.25,'whoosh',.4);ev(R(7),'hit',.55);ev(R(8),'pop',.4);
  ev(R(9)-.3,'whoosh',.4);ev(R(9)+.4,'pop',.4);ev(R(10),'boom',.6);ev(R(11),'pop',.4);ev(R(12)-.3,'whoosh',.35);ev(R(12),'water',.35);ev(R(13),'pop',.4);ev(R(15)-.3,'whoosh',.3);ev(R(15),'riser',.5);ev(R(16),'hit',.55);
  ev(R(17)-.3,'whoosh',.35);ev(R(18),'hit',.5);ev(R(19)-.3,'whoosh',.3);ev(R(22)-.25,'whoosh',.4);ev(R(22)+.3,'pop',.4);ev(R(24),'rumble',.35);ev(R(26)-.3,'whoosh',.35);ev(R(28),'pop',.4);
  ev(R(30)-.3,'whoosh',.35);ev(R(30),'sparkle',.4);ev(R(32)-.3,'whoosh',.35);ev(R(33),'stamp',.6);ev(R(34),'boom',.5);ev(R(35)-.3,'whoosh',.35);ev(R(36),'hit',.4);outroHumanEv(R(37),{c:.5})}
