var BIGF=1,CAPY=1420;
// 03 Jharia underground fire — trend26. PALETTE: charcoal grey + ember orange + cold oxygen blue. Signature: split-ground cross-section (town above, burning seam below) + blue air arrows feeding the fire.
TONE={warm:'rgba(255,120,50,.12)',shadow:'rgba(20,24,36,.26)',k:1.1};CAPC=['#FF9A3C','#7FD0FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[20],OUTRO=P[30];
KEYW=['आग','सौ','धुआँ','गरम','बुझा','झरिया','सोलह','करोड़ों','कोयला,','हवा','दरारों','ईंधन','धँसती','दरारें','साँस'];
const WORK=person({skin:'#7a5034',top:'kurta',topCol:'#4a4a52',bottom:'pants',botCol:'#2a2a30',crown:railCap('#d8a820'),hair:RH.short('#14100c'),mous:'#1a1410',shoe:'#1a1410'});
const WOM=person({female:1,skin:'#8a5a3a',top:'blouse',topCol:'#2a6a5a',bottom:'saree',botCol:'#c8601e',border:'#e0b020',pallu:'#d87a2a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1});
const BOY=person({skin:'#8a5a3a',top:'kurta',topCol:'#d8c060',bottom:'pants',botCol:'#3a3a44',hair:RH.short('#14100c'),u:110});
const ENG=person({skin:'#9a6a46',top:'kurta',topCol:'#e8e0d0',bottom:'pants',botCol:'#2a3a5a',crown:railCap('#f0c020'),hair:RH.short('#14100c'),shoe:'#1a1410'});
const LV={};
function setup(){LV.w=LIVE(WORK,(lt,t)=>idle({rsh:.3,rel:-1.2,head:.12,lsh:.1},t,1,.6));LV.wom=LIVE(WOM,(lt,t)=>idle({rsh:2.69,rel:1.52,lsh:.15,lhip:.1*Math.sin(t*3.4),rhip:-.1*Math.sin(t*3.4)},t,2,.6));LV.womN=LIVE(WOM,(lt,t)=>idle(Object.assign({},POSE.namaste),t,2,.6));
  LV.boy=LIVE(BOY,(lt,t)=>idle(smoothPose({head:.1},{lsh:.6,lel:-.6,rsh:.5,rel:-.5,head:-.1,lean:-.06},ss((lt-.5)/.4)),t,3,.7));LV.eng=LIVE(ENG,(lt,t)=>idle(Object.assign({},POSE.thali,{head:.15}),t,4,.6))}
function hazeSky(t){skyV(['#2a2630','#5a4a48','#a8704a','#d8905a']);glowAt(760,700,500,'rgba(255,150,80,.3)')}
function town(t,y=1180){for(let i=0;i<6;i++){const hx=60+i*190,hh=120+hash(i)*90;x.fillStyle=i%2?'#6a5a52':'#7a6a5e';x.fillRect(hx,y-hh,150,hh);x.fillStyle='#4a3a34';x.fillRect(hx-10,y-hh-14,170,16);x.fillStyle='rgba(255,200,120,.55)';x.fillRect(hx+30,y-hh+40,26,30);x.fillRect(hx+90,y-hh+40,26,30)}
  x.strokeStyle='#3a3434';x.lineWidth=14;x.beginPath();x.moveTo(980,y);x.lineTo(1000,y-380);x.stroke();x.fillStyle='#4a4040';x.fillRect(940,y-420,120,50)}
function smoke(t,cx,cy,n=8,a=.35,w=1){for(let i=0;i<n;i++){const u=((t*.22+i/n)%1);x.fillStyle='rgba(120,110,105,'+(a*(1-u))+')';x.beginPath();x.ellipse(cx+Math.sin(t+i*2)*30*u*w,cy-u*520,(40+u*130)*w,(30+u*90)*w,0,0,6.28);x.fill()}}
function crack(cx,cy,len,seed,glow=1,t=0){x.save();x.lineCap='round';x.lineJoin='round';const pts=[];for(let i=0;i<=8;i++)pts.push([cx-len/2+i*len/8,cy+(hash(i+seed)-.5)*40]);
  x.strokeStyle='rgba(255,120,30,'+(.6*glow*(.8+.2*Math.sin(t*4+seed)))+')';x.lineWidth=22;x.shadowColor='rgba(255,140,40,.9)';x.shadowBlur=30*glow;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.shadowBlur=0;x.strokeStyle='#1a1210';x.lineWidth=8;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.restore()}
function groundTop(y=1180,col='#5a4a40'){x.fillStyle=col;x.fillRect(-100,y,W+200,900);x.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<8;i++)x.fillRect(-100,y+20+i*60,W+200,3)}
function section(t,y0,fire=1,sink=0,cracks=0,air=0){// surface strip, then layers, then burning seam
  x.fillStyle='#6a5648';x.fillRect(-100,y0,W+200,120);x.fillStyle='#4a3a30';x.fillRect(-100,y0+120,W+200,180);x.fillStyle='#1c1614';x.fillRect(-100,y0+300,W+200,260);x.fillStyle='#3a2c24';x.fillRect(-100,y0+560,W+200,1400);
  if(sink>0){x.fillStyle='#120c0a';x.beginPath();x.moveTo(300,y0+300);x.quadraticCurveTo(540,y0+300+120*sink,780,y0+300);x.lineTo(780,y0+120);x.quadraticCurveTo(540,y0+120+150*sink,300,y0+120);x.closePath();x.fill()}
  for(let i=0;i<22;i++){const px=(hash(i)*W*1.1+t*12)%(W+100)-50,py=y0+330+hash(i+4)*200;const fl=.6+.4*Math.sin(t*6+i*1.7);x.fillStyle='rgba(255,'+(90+60*fl|0)+',30,'+(.55*fire*fl)+')';x.beginPath();x.ellipse(px,py,30+20*fl,14+8*fl,0,0,6.28);x.fill()}
  x.save();x.globalCompositeOperation='screen';glowAt(540,y0+430,520,'rgba(255,110,30,'+(.35*fire)+')');x.restore();
  for(let c=0;c<cracks;c++){const cx=[420,660,250,840][c];x.strokeStyle='#120c0a';x.lineWidth=12;x.beginPath();x.moveTo(cx,y0);for(let k=1;k<=6;k++)x.lineTo(cx+(hash(k+c*9)-.5)*50,y0+k*50);x.stroke();if(air>0){for(let k=0;k<3;k++){const u=((t*.6+k/3)%1);const yy=y0-120+u*420;x.save();x.globalAlpha=air*(1-Math.abs(u-.5)*1.6);x.fillStyle='#7FD0FF';x.beginPath();x.moveTo(cx-18,yy);x.lineTo(cx+18,yy);x.lineTo(cx,yy+34);x.closePath();x.fill();x.restore()}}}}
// ---- scenes ----
function S1(lt,t){kb(lt,R(2),1.12,1.0,540,960,540,1000,()=>{hazeSky(t);town(t,900);section(t,900,1,0,2,0);smoke(t,420,900,7,.35);smoke(t,660,900,7,.3);putLive(LV.w,lt,t,830,905,560,1)});
  countTo(100,' साल',540,560,110,(lt-R(1))/1.0);tape(lt<R(1)?'ज़मीन के नीचे…':'आग जल रही है!',540,250,72,cl(lt/.25))}
function S2(lt,t){const T3=R(3)-R(2);kb(lt,R(5)-R(2),1.0,1.1,540,1000,540,1060,()=>{hazeSky(t);town(t,1120);groundTop(1120);crack(540,1260,520,3,1,t);crack(300,1360,300,7,.8,t);smoke(t,540,1260,9,.4);smoke(t,300,1360,6,.3,.7);
    putLive(LV.wom,lt,t,780,1480,600,1);x.save();const [hx,hy]=handPos(LV.wom,780,1480,600,1);x.fillStyle='#4a3020';x.beginPath();x.ellipse(hx,hy-10,80,30,0,0,6.28);x.fill();x.fillStyle='#1a1414';x.beginPath();x.ellipse(hx,hy-26,64,22,0,Math.PI,0);x.fill();x.restore();
    if(lt>T3)putLive(LV.boy,lt-T3,t,250,1490,440,1)});
  x.save();x.globalAlpha=.18*(.5+.5*Math.sin(t*9));x.fillStyle='#ff8a3a';x.fillRect(0,1180,W,300);x.restore();tape(lt<T3?'दरारों से धुआँ':'पैरों के नीचे गरम ज़मीन!',540,250,66,cl(lt/.25))}
function S3(lt,t){kb(lt,R(7)-R(5),1.0,1.12,540,1000,600,1040,()=>{hazeSky(t);town(t,1120);groundTop(1120);crack(600,1290,560,11,1,t);smoke(t,600,1290,10,.42);
    putLive(LV.eng,lt,t,360,1480,620,1);const [hx,hy]=handPos(LV.eng,360,1480,620,1);for(let i=0;i<14;i++){const u=((t*1.4+i/14)%1);x.fillStyle='rgba(200,180,140,.8)';x.beginPath();x.arc(hx+40+u*160,hy+u*u*260,5,0,6.28);x.fill()}});
  tape('आज तक कोई बुझा नहीं पाया!',540,250,64,cl(lt/.25))}
function S4(lt,t){const T8=R(8)-R(7);if(lt<T8+.3){hazeSky(t);x.fillStyle='rgba(20,18,20,.45)';x.fillRect(0,0,W,H);indiaMap(540,860,620,lt/.8,[.62,.42],'झरिया • झारखंड');tape('झरिया',540,250,82,cl(lt/.25));return}
  const l=lt-T8;kb(l,4,1.0,1.08,540,1000,540,980,()=>{hazeSky(t);town(t,1150);groundTop(1150);crack(540,1300,600,21,1,t);smoke(t,540,1300,8,.35);putLive(LV.w,l,t,820,1480,600,1)});tape('पहली बार दर्ज: 1916',540,250,66,cl(l/.25));factCard('1','आग • 1916 से',420,520,(l-(R(9)-R(8)))/.4,44)}
function S5(lt,t){kb(lt,R(12)-R(10),1.0,1.1,540,1000,540,1060,()=>{x.fillStyle='#0e0a08';x.fillRect(0,0,W,H);section(t,700,1,0,0,0);for(let i=0;i<40;i++){const px=200+hash(i)*680,py=1260-hash(i+3)*180*(1-Math.abs(hash(i)-.5));x.fillStyle=i%3?'#18120e':'#241a14';x.beginPath();x.ellipse(px,py,34,22,hash(i+1),0,6.28);x.fill()}glowAt(540,1220,320,'rgba(255,120,40,.45)')});
  {const p=(lt-.2)/1.2;if(p>0){x.save();x.globalAlpha=ss(p*3);x.font=F(800,84);x.textAlign='center';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=24;x.fillStyle=CAPC[0];x.fillText((3.7*ss(p)).toFixed(1)+' करोड़ टन',540,520);x.restore()}}tape('करोड़ों टन कोयला जल चुका',540,250,62,cl(lt/.25))}
function S6(lt,t){const kk=1+.05*ss(lt/5);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);hazeSky(t);town(t,760);section(t,760,1,0,0,0);putLive(LV.w,lt+2,t,830,765,420,1);x.restore();qmarks(lt,[[300,1180,-.2],[800,1220,.15]]);
  tape('बिना हवा के… आग कैसे?',540,250,64,cl(lt/.25));if(lt>R(15)-R(12))lab('जवाब: उन्हीं दरारों में…',540,420,46,(lt-(R(15)-R(12)))/.35,'#FF9A3C')}
function S7(lt,t){kb(lt,R(20)-R(17),1.05,1.0,540,980,540,1000,()=>{hazeSky(t);town(t,1120);groundTop(1120);crack(540,1250,700,31,.9,t);smoke(t,540,1250,8,.3);putLive(LV.w,lt,t,280,1480,560,1);putLive(LV.eng,lt,t,800,1480,560,1)})}
function S8(lt,t){x.fillStyle='#120e0c';x.fillRect(0,0,W,H);glowAt(540,820,560,'rgba(255,130,50,.3)');const p1=ss((lt-.1)/.5),p2=ss((lt-(R(21)-R(20)))/.5),p3=ss((lt-(R(22)-R(20)))/.5);
  x.save();x.translate(540,830);x.lineWidth=10;x.strokeStyle='rgba(255,154,60,'+p1+')';x.beginPath();x.moveTo(0,-260);x.lineTo(240,160);x.lineTo(-240,160);x.closePath();x.stroke();
  x.font=F(800,48);x.textAlign='center';x.fillStyle='rgba(247,235,211,'+p1+')';x.fillText('आग',0,30);x.fillStyle='rgba(127,208,255,'+p1+')';x.fillText('हवा',-210,-120);x.fillStyle='rgba(255,154,60,'+Math.max(p1*.4,p2)+')';x.fillText('ईंधन',230,-120);x.fillStyle='rgba(255,220,160,'+p1+')';x.fillText('गर्मी',0,230);x.restore();
  for(let i=0;i<8;i++){const u=((t*.4+i/8)%1);x.fillStyle='rgba(255,150,40,'+(.6*(1-u))+')';x.beginPath();x.arc(540+Math.sin(i*2+t)*40,860-u*140,10,0,6.28);x.fill()}
  tape('आग को चाहिए ईंधन + हवा',540,250,62,cl(lt/.25));factCard('1','ईंधन: ज़मीन के नीचे कोयले की परतें',540,1220,(lt-(R(22)-R(20)))/.4,38)}
function S9(lt,t){const T24=R(24)-R(23),T25=R(25)-R(23);x.fillStyle='#0e0a08';x.fillRect(0,0,W,H);hazeSky(t);town(t,700);section(t,700,1,ss((lt-T24)/1.2),lt>T25?Math.min(4,1+Math.floor((lt-T25)*3)):0,0);
  tape(lt<T24?'कोयला जलता है…':(lt<T25?'ज़मीन धँसती है':'नई दरारें!'),540,250,68,cl(lt/.25));factCard('2','जलना → धँसना → दरार',540,560,(lt-T25)/.4,38)}
function S10(lt,t){const T27=R(27)-R(26),T29=R(29)-R(26);const fr=1+.5*ss((lt-T29)/.8);x.fillStyle='#0e0a08';x.fillRect(0,0,W,H);const kk=1+.06*ss(lt/5);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);hazeSky(t);town(t,700);section(t,700,fr,.8,4,ss((lt-T27+.6)/.6));x.restore();
  tape(lt<T29?'दरारों से ताज़ी हवा':'आग की साँस!',540,250,70,cl(lt/.25));factCard('3','दरार = आग की साँस',540,560,(lt-T29)/.4,40)}
function OUT(lt,t){outroHuman(lt,t,l=>{hazeSky(t);town(t,1120);groundTop(1120);crack(540,1250,700,41,1,t);smoke(t,540,1250,8,.3);putLive(LV.w,9,t,220,1480,540,1);putLive(LV.womN,9,t,560,1480,560,1);putLive(LV.eng,9,t,860,1480,540,1)},{cmt:'झरिया',c:.4,s:1.8,loop:S1,end:TOTAL+.9-R(30)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(5),f:S3,tr:'push',d:.5},{at:R(7),f:S4,tr:'match',d:.5},{at:R(10),f:S5,tr:'dip',d:.5},{at:R(12),f:S6,tr:'leak',d:.5},{at:R(17),f:S7,tr:'fade',d:.5},{at:R(20),f:S8,tr:'iris2',d:.6},{at:R(23),f:S9,tr:'whip',d:.4},{at:R(26),f:S10,tr:'push',d:.5},{at:R(30),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'rumble',.6);ev(0,'fire',.5);ev(.1,'hit',.6);ev(R(1),'boom',.6);ev(R(2)-.3,'whoosh',.4);ev(R(2),'fizz',.4);ev(R(4),'hit',.55);ev(R(5)-.3,'whoosh',.35);ev(R(6),'boom',.5);ev(R(7)-.3,'whoosh',.4);ev(R(9),'hit',.5);
  ev(R(10),'fire',.45);ev(R(11),'hit',.5);ev(R(12)-.3,'whoosh',.35);ev(R(13),'riser',.6);ev(R(15),'hit',.55);ev(R(17)-.2,'wind',.3);ev(R(20),'hit',.5);ev(R(22),'fire',.4);ev(R(23)-.2,'whoosh',.4);ev(R(24),'rumble',.5);ev(R(25),'stone',.5);
  ev(R(26)-.3,'whoosh',.35);ev(R(27),'wind',.5);ev(R(29),'boom',.6);ev(R(29)+.1,'fire',.5);outroHumanEv(R(30),{c:.4})}
