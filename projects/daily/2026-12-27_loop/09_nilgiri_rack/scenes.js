var BIGF=1,CAPY=1420;
// 09 Nilgiri rack railway — LOOP edit (27 Dec). PALETTE: Nilgiri mist blue + tea green + steel/gold glow of the rack teeth. Signature: the glowing toothed rack bar between the rails; S1 and OUT are the same tableau (train climbing on the rack) so the video loops.
TONE={warm:'rgba(255,205,140,.09)',shadow:'rgba(14,44,62,.22)',k:1};CAPC=['#FFC94A','#8FE0D0'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[16],OUTRO=P[31];
KEYW=['दाँतेदार','उन्नीस','तेरह','तीस','ऊपर','फिसल','एक','नीलगिरि','यूनेस्को','आठ','धरोहर','घर्षण','रगड़','बीचोंबीच','दो','चौवालीस','गियर','दाँतों','फँसता','खींचता','बारह','इकलौती','"दाँत"','लोहे','पट्टियाँ','ढलान','तीखी'];
const wrapN=(v,p)=>((v%p)+p)%p;
let NMA=.2;
// ---- people ----
const NGUARD=person({skin:'#9a6a46',top:'kurta',topCol:'#e8e4da',bottom:'pants',botCol:'#22304a',crown:railCap('#1c2a4a'),mous:'#14100c',hair:RH.short('#14100c'),shoe:'#1a1410'});
const NMOM=person({female:1,skin:'#b07a52',top:'kurta',topCol:'#e8762a',bottom:'pants',botCol:'#2a3a5a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,shoe:'#2a2018'});
const NDAD=person({skin:'#9a6a46',top:'kurta',topCol:'#4a6a8a',bottom:'pants',botCol:'#3a3a38',hair:RH.short('#1a1410'),mous:'#1a1410',shoe:'#1a1410'});
const LV={};
function setup(){
  LV.g=LIVE(NGUARD,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,1,.6));
  LV.gs=LIVE(NGUARD,(lt,t)=>idle({rsh:.12,rel:.1,lsh:.12,lel:.1,head:.04},t,2,.6));
  LV.mq=LIVE(NMOM,(lt,t)=>idle({head:-.14,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,3,.6));
  LV.ms=LIVE(NMOM,(lt,t)=>idle({rsh:.12,rel:.1,lsh:.12,lel:.1,head:.05},t,4,.6));
  LV.dq=LIVE(NDAD,(lt,t)=>idle({head:.12,rsh:.3,rel:-1.6,lsh:.25,lel:-.2},t,5,.6));
  LV.ds=LIVE(NDAD,(lt,t)=>idle({rsh:.12,rel:.1,lsh:.12,lel:.1,head:-.05},t,6,.6));
}
// ---- world: hillside with a rack railway (local frame: x along the slope, y=0 is rail-head top) ----
function nmSky(t,m){skyV(m==1?['#27506a','#3f7088','#7fa4a0']:['#6f9ab8','#a8cad2','#e6e2c4']);glowAt(800,520,420,'rgba(255,240,200,.45)');x.fillStyle='rgba(255,250,225,.88)';x.beginPath();x.arc(800,520,44,0,6.28);x.fill();
  ridge(720,120,2,m==1?'#4a7288':'#8fb0c4',3,t);ridge(860,110,5,m==1?'#3a6070':'#74a0ae',6,t);cloudBank(t,400,'rgba(255,255,255,.3)',4,8);mist(t,860,.2)}
function nmGround(off,o){const A=NMA;
  let g=x.createLinearGradient(0,-520,0,0);g.addColorStop(0,'#5e8f4e');g.addColorStop(1,'#3a683a');x.fillStyle=g;
  x.beginPath();x.moveTo(-1500,30);for(let u=-1500;u<=1500;u+=50)x.lineTo(u,-430-30*Math.sin(u*.012+1)-18*Math.sin(u*.031));x.lineTo(1500,30);x.closePath();x.fill();
  for(let i=0;i<5;i++){const y=-60-i*74,sp=1-.1*i;x.strokeStyle='rgba(20,60,30,.35)';x.lineWidth=5;x.beginPath();x.moveTo(-1500,y);x.lineTo(1500,y);x.stroke();
    for(let k=0;k<40;k++){const u=wrapN(k*84-off*sp+i*37+1680,3360)-1680;if(u<-800||u>800)continue;x.fillStyle=shd('#4b8a3e',(hash(k+i*9)-.5)*.3);x.beginPath();x.ellipse(u,y-12,40,22,0,Math.PI,0);x.fill()}}
  for(let k=0;k<14;k++){const u=wrapN(k*230-off*.5+1610,3220)-1610;if(u<-800||u>800)continue;const by=-400+hash(k)*50;x.save();x.translate(u,by);x.rotate(A);const h=170+hash(k+3)*110;x.fillStyle=shd('#2a5a38',(hash(k+8)-.5)*.3);x.beginPath();x.moveTo(0,-h);x.lineTo(-h*.22,0);x.lineTo(h*.22,0);x.closePath();x.fill();x.fillStyle='#4a3a28';x.fillRect(-5,0,10,18);x.restore()}
  // ballast + foreground grass
  g=x.createLinearGradient(0,22,0,900);g.addColorStop(0,'#4f8c3e');g.addColorStop(1,'#2a5a2c');x.fillStyle=g;x.fillRect(-1500,40,3000,1800);
  x.fillStyle='#8f8c80';x.fillRect(-1500,20,3000,30);x.fillStyle='#74726a';x.fillRect(-1500,44,3000,8);
  for(let k=0;k<48;k++){const u=wrapN(k*64-off+1536,3072)-1536;if(u<-800||u>800)continue;x.fillStyle='#5a3d28';x.fillRect(u-11,22,22,20)}
  for(let i=0;i<4;i++){const y=130+i*120,sp=1.3+.25*i;x.strokeStyle='rgba(15,50,25,.4)';x.lineWidth=6;x.beginPath();x.moveTo(-1500,y);x.lineTo(1500,y);x.stroke();
    for(let k=0;k<36;k++){const u=wrapN(k*96-off*sp+i*41+1728,3456)-1728;if(u<-800||u>800)continue;x.fillStyle=shd('#5a9a44',(hash(k+i*5)-.5)*.35);x.beginPath();x.ellipse(u,y-10,52,30,0,Math.PI,0);x.fill()}}}
// rack bar between the rails (Abt toothed bar) — gold glow wave travelling along it
function nmRack(off,t,glow=1,y0=8){if(glow<=0)return;const pitch=50;
  x.save();x.fillStyle='rgba(255,190,70,'+(.16*glow)+')';x.fillRect(-800,y0-40,1600,70);x.fillStyle=shd('#9aa2ac',-.25);x.fillRect(-800,y0,1600,16);
  for(let k=0;k<62;k++){const u=wrapN(k*pitch-off+1550,3100)-1550;if(u<-760||u>760)continue;const w=.5+.5*Math.sin(t*5-k*.55);const c=w>.5?'#ffd36a':'#c9ced6';
    if(glow>0&&w>.35){x.shadowColor='#ffb23a';x.shadowBlur=22*glow*w}else x.shadowBlur=0;x.fillStyle=c;x.beginPath();x.moveTo(u-17,y0);x.lineTo(u-9,y0-44);x.lineTo(u+9,y0-44);x.lineTo(u+17,y0);x.closePath();x.fill()}
  x.shadowBlur=0;x.restore()}
function nmRails(){x.fillStyle='#d6dbe0';x.fillRect(-1500,0,3000,9);x.fillStyle='#9aa2aa';x.fillRect(-1500,9,3000,10);x.fillStyle='#6a7078';x.fillRect(-1500,17,3000,5)}
function nmWheel(cx,cy,r,ang){x.save();x.translate(cx,cy);x.fillStyle='#1c2128';x.beginPath();x.arc(0,0,r,0,6.28);x.fill();x.fillStyle='#8a929c';x.beginPath();x.arc(0,0,r*.78,0,6.28);x.fill();x.rotate(ang);x.strokeStyle='#3a424c';x.lineWidth=r*.13;for(let i=0;i<6;i++){x.beginPath();x.moveTo(0,0);x.lineTo(r*.74,0);x.stroke();x.rotate(Math.PI/3)}x.fillStyle='#c0c6cc';x.beginPath();x.arc(0,0,r*.2,0,6.28);x.fill();x.restore()}
function nmPax(cx,cy,r,k,mood){x.save();x.fillStyle=['#a8714a','#c08a62','#8a5a3a','#d0a27a'][k%4];x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();x.fillStyle=['#1a1410','#3a2a1c','#14100c','#5a4a3a'][(k+1)%4];x.beginPath();x.arc(cx,cy-r*.25,r*1.02,Math.PI,0);x.fill();
  x.fillStyle='#111';x.beginPath();x.arc(cx-r*.34,cy-r*.05,r*.11,0,6.28);x.arc(cx+r*.34,cy-r*.05,r*.11,0,6.28);x.fill();x.strokeStyle='#5a2a1a';x.lineWidth=r*.1;x.lineCap='round';x.beginPath();
  if(mood){x.moveTo(cx-r*.3,cy+r*.5);x.quadraticCurveTo(cx,cy+r*.28,cx+r*.3,cy+r*.5);x.stroke();x.strokeStyle='#111';x.beginPath();x.moveTo(cx-r*.55,cy-r*.3);x.lineTo(cx-r*.2,cy-r*.2);x.moveTo(cx+r*.55,cy-r*.3);x.lineTo(cx+r*.2,cy-r*.2);x.stroke()}
  else{x.moveTo(cx-r*.3,cy+r*.3);x.quadraticCurveTo(cx,cy+r*.62,cx+r*.3,cy+r*.3);x.stroke()}x.restore()}
function nmCoach(cx,wa,o){x.save();x.translate(cx,0);x.fillStyle='#20262e';x.fillRect(-100,-56,200,14);
  x.fillStyle='#2b5aa6';rr(-100,-192,200,142,14);x.fill();x.fillStyle='#f1e6c2';rr(-100,-192,200,86,14);x.fill();x.fillRect(-100,-140,200,34);
  x.fillStyle='#ffc94a';x.fillRect(-100,-104,200,6);x.fillStyle='#3a4a60';rr(-104,-204,208,15,7);x.fill();
  for(let i=0;i<4;i++){const wx=-86+i*45;x.fillStyle='#27415c';rr(wx,-178,36,48,6);x.fill();x.fillStyle='rgba(255,226,150,.25)';rr(wx,-178,36,48,6);x.fill();nmPax(wx+18,-146,12,i+((cx/50)|0),o.mood)}
  x.fillStyle='#1c2128';x.fillRect(-108,-66,12,8);x.fillRect(96,-66,12,8);
  for(const wx of[-80,-44,44,80])nmWheel(wx,-22,22,wa);x.restore()}
function nmLoco(cx,wa,t,o){x.save();x.translate(cx,0);x.fillStyle='#20262e';x.fillRect(-125,-58,250,16);
  x.fillStyle='#2b5aa6';rr(-18,-172,143,118,22);x.fill();x.fillStyle='#f1e6c2';x.fillRect(-18,-128,143,10);x.fillStyle='#ffc94a';x.fillRect(-18,-114,143,5);
  x.fillStyle='#1d3f7a';rr(-125,-222,112,170,10);x.fill();x.fillStyle='#f1e6c2';x.fillRect(-125,-120,112,12);
  x.fillStyle='#27415c';rr(-108,-200,76,58,8);x.fill();x.fillStyle='rgba(255,226,150,.3)';rr(-108,-200,76,58,8);x.fill();
  // pilot in the cab window
  x.save();rr(-108,-200,76,58,8);x.clip();x.fillStyle='#9a6a46';x.beginPath();x.arc(-70,-160,17,0,6.28);x.fill();x.fillStyle='#1c2a4a';x.beginPath();x.moveTo(-90,-168);x.quadraticCurveTo(-70,-196,-50,-168);x.closePath();x.fill();
  x.fillStyle='#111';x.beginPath();x.arc(-76,-158,2.6,0,6.28);x.arc(-64,-158,2.6,0,6.28);x.fill();x.strokeStyle='#5a2a1a';x.lineWidth=2.6;x.beginPath();if(o.mood){x.moveTo(-77,-148);x.quadraticCurveTo(-70,-152,-63,-148)}else{x.moveTo(-77,-150);x.quadraticCurveTo(-70,-143,-63,-150)}x.stroke();x.restore();
  x.fillStyle='#2a303a';rr(-132,-232,126,14,7);x.fill();
  x.fillStyle='#20262e';x.beginPath();x.moveTo(72,-172);x.lineTo(78,-212);x.lineTo(70,-222);x.lineTo(104,-222);x.lineTo(96,-212);x.lineTo(102,-172);x.closePath();x.fill();
  x.fillStyle='#fff3b0';x.beginPath();x.arc(126,-118,12,0,6.28);x.fill();glowAt(150,-118,70,'rgba(255,240,170,.5)');x.fillStyle='#1c2128';x.fillRect(120,-66,16,8);
  nmWheel(-80,-28,28,wa);nmWheel(-6,-28,28,wa);nmWheel(70,-28,28,wa);nmWheel(104,-22,22,wa);x.restore()}
function nmSmoke(x0,y0,t,s=1){x.save();for(let i=0;i<7;i++){const a=((t*.5+i/7)%1);x.fillStyle='rgba(245,245,240,'+(.5*(1-a))+')';x.beginPath();x.arc(x0-a*190*s,y0-a*170*s,(14+a*40)*s,0,6.28);x.fill()}x.restore()}
function nmTrain(tx,sc,t,wa,o){x.save();x.translate(tx,0);x.scale(sc,sc);nmCoach(-441,wa,o);nmCoach(-233,wa,o);nmLoco(0,wa,t,o);nmSmoke(88,-222,t,1);x.restore()}
// full tableau. o: ang, px, py, off, tx, sc, rack(0/1), wa, mood, mid(fn in screen space), m
function nmTab(t,o={}){const A=o.ang??.2;NMA=A;const px=o.px??540,py=o.py??1190,off=o.off!==undefined?o.off:t*150,sc=o.sc??1.2;
  nmSky(t,o.m||0);x.save();x.translate(px,py);x.rotate(-A);nmGround(off,o);
  if(o.mid){x.save();x.rotate(A);x.translate(-px,-py);o.mid();x.restore()}
  const rk=o.rack??1;nmRails();if(rk>0)nmRack(off,t,rk);
  const wa=o.wa!==undefined?o.wa:off/(24*sc);nmTrain(o.tx??190,sc,t,wa,o);x.restore()}
function nmGlowPulse(lt,k=1){return .6+.4*Math.sin(lt*5)*k}
// ---- diagrams ----
function nmDark(m=0){skyV(m?['#0d1c2c','#12283c','#17344a']:['#101e30','#152a40','#1a3550']);x.strokeStyle='rgba(143,224,208,.07)';x.lineWidth=2;for(let i=0;i<24;i++){x.beginPath();x.moveTo(i*50,0);x.lineTo(i*50,H);x.stroke()}}
const NST=[['मेट्टुपालयम',326,0],['कल्लार',405,8],['कुन्नूर',1712,27],['ऊटी',2203,46]];
const nmPX=d=>130+d/46*820,nmPY=e=>1190-(e-326)*580/1877;
function nmProfPts(){return NST.map(s=>[nmPX(s[2]),nmPY(s[1])])}
function nmProfile(p,hi,t,lab2){const pts=nmProfPts();const L=[];let tot=0;for(let i=0;i<pts.length-1;i++){const d=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);L.push(d);tot+=d}
  x.save();x.strokeStyle='rgba(143,224,208,.15)';x.lineWidth=2;for(let e=500;e<=2000;e+=500){const y=nmPY(e);x.beginPath();x.moveTo(110,y);x.lineTo(970,y);x.stroke();x.fillStyle='rgba(200,230,230,.5)';x.font=F(700,28);x.textAlign='left';x.fillText(e+' मी',116,y-8)}
  // area
  const cut=p*tot;let acc=0;const path=[];for(let i=0;i<pts.length-1;i++){if(cut>=acc+L[i]){path.push(pts[i]);acc+=L[i];if(i==pts.length-2)path.push(pts[i+1])}else{const k=Math.max(0,(cut-acc)/L[i]);path.push(pts[i]);path.push([lerp(pts[i][0],pts[i+1][0],k),lerp(pts[i][1],pts[i+1][1],k)]);break}}
  if(path.length>1){x.beginPath();path.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.lineTo(path[path.length-1][0],1260);x.lineTo(path[0][0],1260);x.closePath();const g=x.createLinearGradient(0,600,0,1260);g.addColorStop(0,'rgba(80,170,150,.55)');g.addColorStop(1,'rgba(30,70,80,.35)');x.fillStyle=g;x.fill();
    x.lineJoin='round';x.lineCap='round';x.strokeStyle='#e8f4ee';x.lineWidth=8;x.beginPath();path.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()}
  if(hi>0){const [a,b]=[pts[1],pts[2]];x.save();x.shadowColor='#ffb23a';x.shadowBlur=26*hi;x.strokeStyle='#ffc94a';x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(lerp(a[0],b[0],hi),lerp(a[1],b[1],hi));x.stroke();x.restore();
    x.strokeStyle='#fff3b0';x.lineWidth=4;for(let i=1;i<14*hi;i++){const k=i/14,qx=lerp(a[0],b[0],k),qy=lerp(a[1],b[1],k);x.beginPath();x.moveTo(qx-8,qy-12);x.lineTo(qx+8,qy+10);x.stroke()}}
  // stations
  NST.forEach((s,i)=>{const [a,b]=pts[i];const dd=NST[i][2]/46;if(p<dd-.001&&i)return;const k=back(cl((p-dd+.02)/.12+(i?0:1)));x.save();x.translate(a,b);x.scale(k,k);x.fillStyle='#ffc94a';x.beginPath();x.arc(0,0,16,0,6.28);x.fill();x.strokeStyle='#111';x.lineWidth=5;x.stroke();x.restore()});
  // mini train riding the line
  if(p>0&&p<1.001){const q=path[path.length-1],r=path[path.length-2]||q;const ang=Math.atan2(q[1]-r[1],q[0]-r[0]);x.save();x.translate(q[0],q[1]);x.rotate(ang);x.fillStyle='#2b5aa6';rr(-60,-34,60,28,6);x.fill();x.fillStyle='#f1e6c2';x.fillRect(-56,-30,52,8);x.fillStyle='#1d3f7a';rr(-6,-44,28,38,6);x.fill();x.restore()}
  x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(3);kb(lt,T,1.05,1.0,540,957,540,960,()=>{nmTab(t,{rack:1})});
  tape(lt<R(1)?'दाँतेदार पट्टियाँ…':(lt<R(2)?'सिर्फ़ 19 किलोमीटर में':'पहाड़ पर चढ़ाई!'),540,250,66,cl(lt/.25));
  chip('19 किमी',250,640,60,(lt-R(1)+.1)/.35,'#8FE0D0','#111',-.04);if(lt<R(1))lab('दाँतेदार पट्टी',620,1300-40,44,(lt-.4)/.3,'#ffc94a');countTo(1330,' मीटर ऊपर',540,520,100,(lt-R(2)+.1)/1.5)}
function S2(lt,t){const T=R(6)-R(3),b4=R(4)-R(3),b5=R(5)-R(3);const slide=ss((lt-b5)/1.4);const A=.2+.12*ss(lt/.9);
  const off=300+lt*60*(1-slide)-slide*520;const wa=lt*(lt>b5?16:6);
  kb(lt,T,1.0,1.1,540,960,540,1000,()=>{nmTab(t,{ang:A,rack:0,off,wa,mood:1,m:1});
    if(lt>b5&&lt<b5+2.2){x.save();x.translate(540+150,1230-A*200);for(let i=0;i<16;i++){const a=hash(i)*3.1+lt*7,r=30+((lt*140+i*23)%140);x.fillStyle='rgba(255,'+(150+hash(i+2)*90|0)+',60,'+(1-((lt*140+i*23)%140)/140)+')';x.fillRect(Math.cos(a)*r*.6-60,-Math.abs(Math.sin(a))*r*.8,6,6)}x.restore()}});
  if(lt>b4&&lt<b5+.1)chip('आम पटरी — दाँते नहीं',540,640,50,(lt-b4)/.35,'#fff','#111',-.03);
  tape(lt<b4?'इतनी तीखी ढलान!':(lt<b5?'सादी पटरी पर…':'ट्रेन फिसल जाती!'),540,250,66,cl(lt/.25),lt>b5?{fill:'#FF6A5A'}:undefined);
  if(lt>b5+.1)stamp('फिसल!',560,520,120,(lt-b5-.1)/1,'#E23B3B',-.1)}
function S3(lt,t){const T=R(8)-R(6),b7=R(7)-R(6);nmDark(0);const k=1+.04*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);
  indiaMap(540,900,760,lt/.9,[.41,.8],'नीलगिरि');
  if(lt>b7){const q=(lt-b7);for(let i=0;i<3;i++){const r=((q*.9+i/3)%1);x.strokeStyle='rgba(255,201,74,'+(.8*(1-r))+')';x.lineWidth=5;x.beginPath();x.arc(540-380+.41*760,900-418+.8*836,20+r*110,0,6.28);x.stroke()}}
  x.restore();
  if(lt>b7){const k=back((lt-b7)/.5);x.save();x.translate(800,640);x.scale(k,k);x.font=F(800,380);x.textAlign='center';x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=30;x.fillStyle=CAPC[0];x.fillText('1',0,0);x.restore();chip('रैक रेल',800,860,54,(lt-b7-.3)/.35,'#fff','#111',-.03)}
  tape(lt<b7?'पूरे भारत में…':'ऐसी पटरी सिर्फ़ एक!',540,250,66,cl(lt/.25))}
function S4(lt,t){const T=R(11)-R(8),b9=R(9)-R(8),b10=R(10)-R(8);const fa=ss((lt-b9+.35)/.4);const p=ss((lt-b9)/(T-b9-.35));
  if(fa<1){nmSky(t,0);ridge(1000,150,9,'#5f8a9a',2,t);ridge(1150,120,4,'#3f6e5a',3,t);}x.save();x.globalAlpha=fa;nmDark(1);nmProfile(p,0,t);x.restore();
  if(lt>=b9+.3)lab('मेट्टुपालयम • 326 मी',nmPX(0)+170,1190+60,36,(lt-b9-.3)/.3,'#ffc94a');if(p>.93)lab('ऊटी • 2203 मी',nmPX(46)-120,548,40,(p-.93)/.07,'#ffc94a');
  tape(lt<b9?'तमिलनाडु':(lt<b10?'नीलगिरि माउंटेन रेलवे':'मेट्टुपालयम  →  ऊटी'),540,250,lt<b9?72:60,cl(lt/.25))}
function S5(lt,t){const T=R(13)-R(11),b12=R(12)-R(11);
  kb(lt,T,1.0,1.06,540,960,560,980,()=>{nmTab(t,{ang:.03,py:1240,off:0,rack:0,tx:-67,sc:.8,m:0,mid:()=>{x.fillStyle='#ece0c0';rr(120,830,420,330,10);x.fill();x.fillStyle='#2b5aa6';x.beginPath();x.moveTo(90,840);x.lineTo(330,690);x.lineTo(570,840);x.closePath();x.fill();x.fillStyle='#3a2a1c';x.fillRect(295,980,70,180);x.fillStyle='#8fb0c4';x.fillRect(150,900,80,70);x.fillRect(430,900,80,70);
      x.fillStyle='#1d5a3a';rr(220,770,220,56,8);x.fill();x.fillStyle='#fff';x.font=F(800,44);x.textAlign='center';x.textBaseline='middle';x.fillText('ऊटी',330,800)}});
    putLive(LV.g,lt,t,830,1500,480,1)});
  nmYear(1880,1908,430,520,150,(lt)/1.4);
  if(lt>b12){x.save();const k=back((lt-b12)/.5);x.translate(900,430);x.scale(k,k);x.fillStyle='#ffc94a';x.beginPath();x.arc(0,0,110,0,6.28);x.fill();x.fillStyle='#1d5a3a';x.beginPath();x.arc(0,0,92,0,6.28);x.fill();x.fillStyle='#fff3b0';x.font=F(800,34);x.textAlign='center';x.textBaseline='middle';x.fillText('यूनेस्को',0,-20);x.fillText('धरोहर',0,24);x.restore()}
  tape(lt<b12?'ऊटी तक पहुँची रेल':'आज विश्व धरोहर',540,250,64,cl(lt/.25))}
function nmYear(v0,v,cx,cy,size,p){if(p<=0)return;const n=Math.round(lerp(v0,v,ss(p)));x.save();x.globalAlpha=ss(p*3);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=26;x.fillStyle=CAPC[0];x.fillText(String(n),cx,cy);x.restore()}
function S6(lt,t){const T=R(15)-R(13);const k=1+.06*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);
  nmTab(t,{ang:.32,py:1000,rack:0,sc:.95,tx:150,m:1,mood:1,off:t*60});x.restore();
  x.fillStyle='rgba(10,24,34,.28)';x.fillRect(0,0,W,H);putLive(LV.mq,lt,t,270,1500,430,1);putLive(LV.dq,lt,t,830,1500,430,1);qmarks(lt,[[540,470,-.1],[900,430,.12]]);
  tape(lt<R(14)-R(13)?'इतनी सीधी चढ़ाई!':'फिर भी फिसलती नहीं?',540,250,64,cl(lt/.25))}
// top-down perspective track (S7)
function nmPersp(lt,t,reveal){const vy=560;skyV(['#0c1a28','#142a3c','#1c3a4e']);glowAt(540,vy,520,'rgba(143,224,208,.18)');
  x.fillStyle='#2a3a40';x.beginPath();x.moveTo(540-24,vy);x.lineTo(540+24,vy);x.lineTo(1080,1920);x.lineTo(0,1920);x.closePath();x.fill();
  const ba=(y)=>(y-vy)*.34;
  for(let n=0;n<40;n++){const z=wrapN(n*.5-t*1.6,20)+.55;const y=vy+900/z;if(y>1900)continue;const hw=ba(y)+60*(y-vy)/1000,th=4+(y-vy)*.045;x.fillStyle=shd('#6a4a30',-.1+Math.min(.3,(y-vy)/3000));x.fillRect(540-hw*1.18,y,hw*2.36,th)}
  x.strokeStyle='#cfd6dc';x.lineWidth=10;for(const sd of[-1,1]){x.beginPath();x.moveTo(540+sd*8,vy);x.lineTo(540+sd*ba(1920),1920);x.stroke()}
  x.lineWidth=3;x.strokeStyle='rgba(255,255,255,.4)';for(const sd of[-1,1]){x.beginPath();x.moveTo(540+sd*8,vy);x.lineTo(540+sd*(ba(1920)-6),1920);x.stroke()}
  // centre strip
  const hw2=y=>(y-vy)*.06;x.save();x.beginPath();x.moveTo(540-2,vy);x.lineTo(540+2,vy);x.lineTo(540+hw2(1920)+2,1920);x.lineTo(540-hw2(1920)-2,1920);x.closePath();x.clip();
  if(reveal>0){x.globalAlpha=reveal;x.shadowColor='#ffb23a';x.shadowBlur=30;x.fillStyle='#ffc94a';x.fillRect(0,0,W,H);x.shadowBlur=0;x.fillStyle='rgba(60,40,10,.7)';for(let n=0;n<60;n++){const z=wrapN(n*.18-t*1.6,10.8)+.55;const y=vy+900/z;x.fillRect(0,y,W,2+(y-vy)*.012)}}
  else{x.fillStyle='rgba(20,30,36,.9)';x.fillRect(0,0,W,H)}x.restore();
  x.fillStyle='rgba(8,14,22,'+(.55*(1-reveal))+')';x.fillRect(0,0,W,H)}
function S7(lt,t){const T=R(17)-R(15),b16=R(16)-R(15);const rev=ss((lt-b16)/.7);nmPersp(lt,t,rev);
  if(rev<1){x.save();x.globalAlpha=1-rev;x.font=F(800,230);x.textAlign='center';x.textBaseline='middle';x.fillStyle=CAPC[0];x.shadowColor='#000';x.shadowBlur=30;x.fillText('?',540,1150+Math.sin(lt*2)*10);x.restore()}
  tape(lt<b16?'क्योंकि जवाब…':'ज़रा बीच में देखिए',540,250,66,cl(lt/.25),{fill:'#FFC94A'})}
// friction close-up (S8): wheel on a steep rail
function nmFric(lt,t,fr){const slipT=ss(fr);skyV(['#142638','#1b3448','#22425a']);x.save();x.translate(540,1010);x.rotate(-.36);
  const off=lt*(slipT>0?-380*slipT:60);
  x.fillStyle='#2a3238';x.fillRect(-1200,0,2400,700);x.fillStyle='#cfd6dc';x.fillRect(-1200,-6,2400,26);x.fillStyle='#8a929a';x.fillRect(-1200,20,2400,12);
  x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=3;x.beginPath();for(let u=-1200;u<1200;u+=18){const q=u+wrapN(off,18);x.moveTo(q,0);x.lineTo(q+6,-9)}x.stroke();
  const r=150,wa=off/(-r)*0+lt*(slipT>0?-14:-1.2);x.translate(0,-r-6);nmWheel(0,0,r,wa);
  x.restore();
  // arrows (screen space-ish, drawn in rotated frame)
  x.save();x.translate(540,1010);x.rotate(-.36);
  const fk=1-slipT;if(fk>.02){x.save();x.globalAlpha=fk;x.strokeStyle='#8FE0D0';x.fillStyle='#8FE0D0';x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(-60,34);x.lineTo(160*fk+40,34);x.stroke();x.beginPath();x.moveTo(170*fk+70,34);x.lineTo(130*fk+30,6);x.lineTo(130*fk+30,62);x.closePath();x.fill();x.restore()}
  x.restore();
  // gravity arrow pulling down the slope
  x.save();x.translate(250,1050);x.rotate(-.36);x.strokeStyle='#FF6A5A';x.fillStyle='#FF6A5A';x.lineWidth=16;x.lineCap='round';const gk=.5+.5*slipT;x.beginPath();x.moveTo(60,90);x.lineTo(60-190*gk,90);x.stroke();x.beginPath();x.moveTo(60-190*gk-34,90);x.lineTo(60-190*gk+6,62);x.lineTo(60-190*gk+6,118);x.closePath();x.fill();x.restore()}
function S8(lt,t){const T=R(20)-R(17),b18=R(18)-R(17),b19=R(19)-R(17);nmFric(lt,t,(lt-b19)/.8);
  if(lt>b18-.2)lab('घर्षण = रगड़',540,520,58,(lt-b18+.2)/.3,'#8FE0D0');if(lt>.3&&lt<b19)lab('पटरी को पकड़ती रगड़',700,1160,40,(lt-.3)/.3,'#8FE0D0');lab('नीचे खींचता वज़न',330,1290-60,38,(lt-.9)/.3,'#FF8A7A');
  if(lt>b19+.4)chip('रगड़ साथ छोड़ गई!',540,660,56,(lt-b19-.4)/.35,'#FF6A5A','#111',-.03);
  tape(lt<b18?'पहिये पटरी को पकड़ते हैं':(lt<b19?'यानी घर्षण':'तीखी चढ़ाई पर…'),540,250,60,cl(lt/.25))}
// two toothed bars, top view (S9)
function nmBars(t,p,dim){nmDark(1);const rl=620,rr2=1240,mid=930;x.fillStyle='#4a3a2a';for(let k=0;k<12;k++){x.fillRect(80+k*84,rl-26,40,rr2-rl+52)}
  x.fillStyle='#cfd6dc';x.fillRect(0,rl-12,W,24);x.fillRect(0,rr2-12,W,24);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(0,rl-12,W,5);x.fillRect(0,rr2-12,W,5);
  for(const [yy,ph,k0] of[[mid-34,0,0],[mid+34,.5,.4]]){const q=ss((p-k0)/.45);if(q<=0)continue;x.save();x.globalAlpha=q;x.translate(0,(1-q)*-30);x.fillStyle='#8a929c';x.fillRect(0,yy-18,W,36);
    for(let i=-1;i<18;i++){const u=(i+ph)*64+wrapN(t*60,64);const w=.5+.5*Math.sin(t*5-i*.6);x.shadowColor='#ffb23a';x.shadowBlur=w>.5?18:0;x.fillStyle=w>.5?'#ffd36a':'#cfd6dc';x.fillRect(u-14,yy-18,28,36)}x.shadowBlur=0;x.restore()}
  if(dim>0){x.save();x.globalAlpha=ss(dim);x.strokeStyle='#fff';x.fillStyle='#fff';x.lineWidth=5;const dx=880;x.beginPath();x.moveTo(dx,mid-34);x.lineTo(dx,mid+34);x.stroke();for(const s of[-1,1]){x.beginPath();x.moveTo(dx-18,mid+s*34);x.lineTo(dx+18,mid+s*34);x.stroke()}
    x.beginPath();x.moveTo(dx,mid-34);x.lineTo(dx-10,mid-12);x.lineTo(dx+10,mid-12);x.closePath();x.fill();x.beginPath();x.moveTo(dx,mid+34);x.lineTo(dx-10,mid+12);x.lineTo(dx+10,mid+12);x.closePath();x.fill();x.restore()}}
function S9(lt,t){const T=R(23)-R(20),b21=R(21)-R(20),b22=R(22)-R(20);const k=1+.05*ss(lt/T);x.save();x.translate(540,930);x.scale(k,k);x.translate(-540,-930);nmBars(t,(lt-b21+.1)/1.6,ss((lt-b22)/.5));x.restore();
  lab('पटरी',120,586,34,lt/.3,'#cfd6dc');lab('पटरी',120,1276,34,lt/.3,'#cfd6dc');
  if(lt>b22)countTo(44,' मिमी',730,1080,96,(lt-b22)/1.2,'#fff');if(lt>b21+.2)chip('दो दाँतेदार पट्टियाँ',540,780,54,(lt-b21-.2)/.35,'#ffc94a','#111',-.02);
  tape(lt<b21?'इसलिए बीच में…':(lt<b22?'इस्पात की दो पट्टियाँ':'सिर्फ़ 44 मिमी दूर'),540,250,62,cl(lt/.25))}
// gear meshing with the rack (S10)
function nmGear(cx,cy,Rp,N,phi,glow){x.save();x.translate(cx,cy);x.rotate(phi);const Ro=Rp+16,Rr=Rp-22,w=2*Math.PI/N;x.beginPath();for(let j=0;j<N;j++){const a=j*w+Math.PI/2*0;
    for(const [r,da] of[[Rr,-.5],[Ro,-.27],[Ro,.27],[Rr,.5]]){const aa=a+da*w;x.lineTo(Math.cos(aa)*r,Math.sin(aa)*r)}}x.closePath();
  const g=x.createRadialGradient(0,0,20,0,0,Ro);g.addColorStop(0,'#aab2bc');g.addColorStop(1,'#6a727c');x.fillStyle=g;x.shadowColor='#ffb23a';x.shadowBlur=glow*24;x.fill();x.shadowBlur=0;x.strokeStyle='#2a3038';x.lineWidth=6;x.stroke();
  x.fillStyle='#3a424c';x.beginPath();x.arc(0,0,Rp*.62,0,6.28);x.fill();x.fillStyle='#8a929c';x.beginPath();x.arc(0,0,Rp*.2,0,6.28);x.fill();x.strokeStyle='#5a626c';x.lineWidth=14;for(let i=0;i<5;i++){x.beginPath();x.moveTo(0,0);x.lineTo(Rp*.55,0);x.stroke();x.rotate(2*Math.PI/5)}x.restore()}
function nmMesh(lt,t,sp,glow){const Rp=170,N=14,pitch=2*Math.PI*Rp/N,off=lt*sp;x.save();x.translate(540,860);x.rotate(-.1);
  skyV(['#0d1c2c','#12283c','#17344a']);x.fillStyle='#0f1c28';x.fillRect(-900,-900,1800,2400);
  // loco frame + big wheels
  x.fillStyle='#2b5aa6';rr(-620,-330,1240,120,14);x.fill();x.fillStyle='#f1e6c2';x.fillRect(-620,-262,1240,12);x.fillStyle='#1c2128';x.fillRect(-620,-214,1240,40);
  // rails
  x.fillStyle='#d6dbe0';x.fillRect(-900,Rp+114,1800,16);x.fillStyle='#8a929a';x.fillRect(-900,Rp+130,1800,14);
  // rack
  x.fillStyle='#8a929c';x.fillRect(-900,Rp+22,1800,50);
  for(let k=-12;k<14;k++){const u=(k+.5)*pitch-wrapN(off,pitch);const hot=Math.abs(u)<pitch*1.1;x.shadowColor='#ffb23a';x.shadowBlur=hot?glow*26:0;x.fillStyle=hot?'#ffd36a':'#c9ced6';x.beginPath();x.moveTo(u-pitch*.26,Rp+22);x.lineTo(u-pitch*.14,Rp-16);x.lineTo(u+pitch*.14,Rp-16);x.lineTo(u+pitch*.26,Rp+22);x.closePath();x.fill()}x.shadowBlur=0;
  for(const wx of[-400,400])nmWheel(wx,Rp-14,128,off/128);
  nmGear(0,0,Rp,N,off/Rp,glow);
  x.restore()}
function S10(lt,t){const T=R(26)-R(23),b24=R(24)-R(23),b25=R(25)-R(23);const sp=lt<b25?70:70+300*ss((lt-b25)/.9);const off=lt<b25?lt*70:b25*70+(lt-b25)*70+300*(Math.max(0,(lt-b25))*.5);
  kb(lt,T,1.0,1.08,540,880,540,900,()=>{nmMesh(off/1,t,1,ss((lt-b24+.3)/.5)*.9+.1)});
  lab('इंजन के नीचे गियर',540,640,48,(lt-.1)/.3,'#8FE0D0');if(lt>b24)lab('दाँतों में फँसता है',540,1275,46,(lt-b24)/.3,'#ffc94a');
  if(lt>b25){x.save();x.globalAlpha=ss((lt-b25)/.4);x.strokeStyle='#fff';x.fillStyle='#fff';x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(240,540);x.lineTo(760,440);x.stroke();x.beginPath();x.moveTo(810,430);x.lineTo(740,404);x.lineTo(752,474);x.closePath();x.fill();x.restore();lab('ट्रेन ऊपर खिंचती है',540,360,44,(lt-b25)/.3,'#fff')}
  tape(lt<b24?'इंजन के नीचे गियर':(lt<b25?'दाँतों में फँस जाता है':'और ट्रेन ऊपर!'),540,250,62,cl(lt/.25))}
function S11(lt,t){const T=R(29)-R(26),b27=R(27)-R(26),b28=R(28)-R(26);nmDark(1);const hi=ss((lt-.2)/1.2);nmProfile(1,hi,t);
  if(lt>.5)lab('कल्लार • 405 मी',nmPX(8)+60,1190+60,36,(lt-.5)/.3,'#ffc94a');if(lt>.9)lab('कुन्नूर • 1712 मी',nmPX(27)-70,700,36,(lt-.9)/.3,'#ffc94a');
  if(lt>b27)factCard('↗','हर 12 मी आगे, 1 मी ऊपर',540,420,(lt-b27)/.4,40);
  if(lt>b28)chip('ढलान 1 में 12',540,560,76,(lt-b28)/.35,'#ffc94a','#111',-.03);
  tape(lt<b27?'कल्लार  →  कुन्नूर':'सबसे तीखी ढलान',540,250,64,cl(lt/.25))}
function S12(lt,t){const T=R(31)-R(29);const k=1+.06*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);
  nmTab(t,{ang:.2,py:880,rack:1,sc:.85,tx:150,m:0});x.restore();putLive(LV.ms,lt,t,270,1500,430,1);putLive(LV.dq,lt,t,830,1500,430,1);
  chip('भारत की इकलौती!',540,640,60,(lt-.2)/.35,'#ffc94a','#111',-.03);if(lt>R(30)-R(29))qmarks(lt-(R(30)-R(29)),[[540,470,-.1]]);
  tape(lt<R(30)-R(29)?'ऐसी इकलौती रेल':'ये बात पता थी?',540,250,64,cl(lt/.25))}
function OUT(lt,t){const E=TOTAL+.9-R(31);outroHuman(lt,t,l=>{nmTab(t,{rack:1})},{cmt:'दाँत',c:.5,s:2.0,loop:S1,end:E})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'match',d:.5},{at:R(6),f:S3,tr:'whip',d:.4},{at:R(8),f:S4,tr:'push',d:.5},{at:R(11),f:S5,tr:'leak',d:.5},{at:R(13),f:S6,tr:'dip',d:.5},{at:R(15),f:S7,tr:'iris2',d:.6},{at:R(17),f:S8,tr:'fade',d:.5},{at:R(20),f:S9,tr:'whip',d:.4},{at:R(23),f:S10,tr:'push',d:.5},{at:R(26),f:S11,tr:'leak',d:.5},{at:R(29),f:S12,tr:'dip',d:.5},{at:R(31),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'train',.45);ev(.1,'hit',.5);ev(R(2),'boom',.5);ev(R(3)-.3,'whoosh',.35);ev(R(5),'boom',.55);ev(R(6)-.25,'whoosh',.4);ev(R(7),'hit',.55);ev(R(8)-.3,'whoosh',.35);ev(R(9),'hit',.4);ev(R(10),'train',.35);
  ev(R(11)-.3,'whoosh',.35);ev(R(12),'bell',.4);ev(R(13)-.3,'whoosh',.35);ev(R(14),'riser',.5);ev(R(15)-.3,'whoosh',.3);ev(R(16),'hit',.55);ev(R(17)-.3,'whoosh',.3);ev(R(18),'hit',.45);ev(R(19),'rumble',.45);
  ev(R(20)-.3,'whoosh',.4);ev(R(21),'zap',.35);ev(R(22),'hit',.55);ev(R(23)-.3,'whoosh',.35);ev(R(24),'boom',.5);ev(R(25),'train',.5);ev(R(26)-.3,'whoosh',.35);ev(R(27),'hit',.45);ev(R(28),'hit',.55);
  ev(R(29)-.3,'whoosh',.3);ev(R(30),'hit',.4);outroHumanEv(R(31),{c:.5})}
