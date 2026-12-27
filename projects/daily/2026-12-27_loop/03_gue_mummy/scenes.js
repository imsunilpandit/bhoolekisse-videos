var BIGF=1,CAPY=1420;
// 03 Gue mummy (Sangha Tenzin, Spiti) — LOOP edit. PALETTE: icy Spiti blue + high-altitude sand + maroon/saffron robe + soft butter-lamp gold. Signature: the seated monk in the snow, the same tableau at the start and at the end (seamless loop).
TONE={warm:'rgba(255,205,150,.07)',shadow:'rgba(30,50,90,.26)',k:1};CAPC=['#9FE3FF','#FFC46B'];
useStyle("tr26",null);const R=k=>P[k];const RAAZ=P[16],OUTRO=P[34];
KEYW=['पाँच','सौ','साल','सलामत','लेप,','केमिकल','त्वचा','बाल','साधु,','बैठे','स्पीति','संघा','तेनज़िन।','तिब्बत','सोलहवीं','कैसे','मौसम','साधना','ठंडी','सूखी','सड़ता।','उपवास','दो','हज़ार','चार','समाधि','काँच','श्रद्धा','ममी','गुज़रे','ममी"'];
function hhat(col='#f4c430'){return (g,u,sp,rx,ry)=>{const y0=-ry*.45;g.beginPath();g.moveTo(-rx*1.1,y0);g.bezierCurveTo(-rx*1.08,y0-ry*1.0,rx*1.08,y0-ry*1.0,rx*1.1,y0);g.closePath();const gr=g.createLinearGradient(-rx,0,rx,0);gr.addColorStop(0,shd(col,.25));gr.addColorStop(1,shd(col,-.25));g.fillStyle=gr;g.fill();g.fillStyle=shd(col,-.3);g.beginPath();g.ellipse(0,y0,rx*1.3,u*.05,0,0,2*Math.PI);g.fill()}}
const DEVM=person({skin:'#b98258',top:'kurta',topCol:'#7a2a2a',bottom:'pants',botCol:'#2e2a30',hair:RH.short('#1a1410'),shawl:'#2a6a9a',shoe:'#1a1410'});
const DEVF=person({female:1,skin:'#c08a62',top:'blouse',topCol:'#8a2a4a',bottom:'saree',botCol:'#2a5a8a',border:'#e8b030',pallu:'#2a5a8a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,shoe:'#2a2018'});
const WRK=person({skin:'#a87450',top:'kurta',topCol:'#e8762a',bottom:'pants',botCol:'#2a3a5a',crown:hhat('#f4c430'),hair:RH.short('#120e0c'),shoe:'#2a2018'});
const WRK2=person({skin:'#9a6a46',top:'kurta',topCol:'#3a8ad0',bottom:'pants',botCol:'#3a3a42',crown:hhat('#f0e8e0'),mous:'#14100c',hair:RH.short('#14100c'),shoe:'#1a1410'});
const LV={};
function setup(){const nam=(P_,s)=>(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.2)/.6)),t,s,.5);
  LV.dm=LIVE(DEVM,nam(0,1));LV.df=LIVE(DEVF,nam(0,2));LV.dmq=LIVE(DEVM,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,3,.6));
  LV.w=LIVE(WRK,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.4)/.5)),t,4,.5));LV.w2=LIVE(WRK2,(lt,t)=>idle({rsh:.12,rel:.12,lsh:.5,lel:-1.3,head:.1},t,5,.5))}
// ---------- world ----------
function spBG(t,m=0){skyV(m==1?['#26365e','#7a7aa6','#e8a880','#f4d6a8']:(m==2?['#3a5a86','#7a9ac0','#b8cfe0','#d8e4ea']:['#5a9ad4','#9ccae8','#dcecf0','#f4eede']));
  if(m==0){glowAt(800,330,420,'rgba(255,250,225,.5)');x.fillStyle='#fffbe6';x.beginPath();x.arc(800,330,42,0,6.28);x.fill()}
  snowPeaks(880,m==1?'#4a4a70':(m==2?'#5a6e8a':'#8a9cb6'),m==1?'#f0d8d8':'#f6f9fc',7);ridge(1010,70,3,m==1?'#6a5660':(m==2?'#8a8a90':'#b0987a'),0,t);ridge(1110,52,9,m==1?'#5a4850':(m==2?'#a4a098':'#c4ad8c'),0,t);
  const g=x.createLinearGradient(0,1120,0,H);g.addColorStop(0,m==1?'#8a7a80':(m==2?'#dfe4e8':'#e4dccb'));g.addColorStop(1,m==1?'#5a4e58':(m==2?'#c0c8d0':'#cfc4ae'));x.fillStyle=g;x.fillRect(-300,1120,W+600,H);
  x.fillStyle=m==1?'rgba(200,180,200,.35)':'rgba(255,255,255,.7)';for(let i=0;i<7;i++){x.beginPath();x.ellipse(60+i*165+hash(i)*40,1250+hash(i+3)*500,110+hash(i+1)*70,14+hash(i+2)*8,0,0,6.28);x.fill()}
  // prayer-flag string
  x.strokeStyle='#5a4a3a';x.lineWidth=7;x.beginPath();x.moveTo(52,1130);x.lineTo(52,610);x.moveTo(1028,1130);x.lineTo(1028,650);x.stroke();
  const fy=u=>610+(1-Math.pow(2*u-1,2))*0+Math.pow(2*u-1,2)*-0+ (1-(2*u-1)*(2*u-1))*70+(650-610)*u;
  x.lineWidth=3;x.beginPath();for(let i=0;i<=20;i++){const u=i/20;i?x.lineTo(52+u*976,fy(u)):x.moveTo(52,fy(0))}x.stroke();
  const FC=['#2a6ad0','#f4f4f0','#d83a2a','#2a9a4a','#f0c030'];for(let i=0;i<15;i++){const u=(i+.5)/15,px=52+u*976,py=fy(u),w=Math.sin(t*3+i*1.3)*5;x.fillStyle=FC[i%5];x.beginPath();x.moveTo(px-24,py);x.lineTo(px+24,py);x.lineTo(px+24+w,py+54);x.lineTo(px-24+w,py+54);x.closePath();x.fill()}
  mist(t,1090,m==1?.1:.16)}
function monkArt(cx,by,s,t,o={}){x.save();x.translate(cx,by);x.scale(s,s);const br=Math.sin(t*1.3)*2.5,gl=o.glow??1,hy=-420+br;
  if(gl>0)glowAt(0,-330,460,'rgba(255,218,140,'+(.36*gl)+')');
  x.fillStyle='rgba(20,30,50,.3)';x.beginPath();x.ellipse(0,8,275,24,0,0,6.28);x.fill();
  x.fillStyle='#a8301c';rr(-262,-30,524,38,12);x.fill();x.fillStyle='#e8b030';x.fillRect(-262,-6,524,5);
  const rg=x.createLinearGradient(-240,0,240,0);rg.addColorStop(0,'#6a121c');rg.addColorStop(.5,'#9a2230');rg.addColorStop(1,'#5a0e18');
  x.fillStyle=rg;x.beginPath();x.moveTo(-245,-34);x.bezierCurveTo(-262,-118,-160,-158,0,-158);x.bezierCurveTo(160,-158,262,-118,245,-34);x.quadraticCurveTo(0,-8,-245,-34);x.closePath();x.fill();
  x.strokeStyle='rgba(30,0,6,.35)';x.lineWidth=3;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(i*60,-150+Math.abs(i)*6);x.quadraticCurveTo(i*72,-90,i*86,-30);x.stroke()}
  x.fillStyle=rg;x.beginPath();x.moveTo(-135,-130);x.bezierCurveTo(-165,-210,-140,-300,-100,-352+br);x.lineTo(100,-352+br);x.bezierCurveTo(140,-300,165,-210,135,-130);x.closePath();x.fill();
  x.fillStyle='#e6a526';x.beginPath();x.moveTo(-100,-352+br);x.lineTo(-38,-352+br);x.bezierCurveTo(30,-300,105,-235,142,-170);x.lineTo(135,-130);x.lineTo(70,-128);x.bezierCurveTo(30,-215,-30,-262,-100,-300);x.closePath();x.fill();x.strokeStyle='rgba(120,70,0,.35)';x.lineWidth=3;x.stroke();
  x.strokeStyle='#8a1a28';x.lineCap='round';x.lineWidth=58;x.beginPath();x.moveTo(-118,-322+br);x.quadraticCurveTo(-178,-220,-88,-152);x.stroke();x.beginPath();x.moveTo(118,-322+br);x.quadraticCurveTo(178,-220,88,-152);x.stroke();
  x.fillStyle='#c48658';x.beginPath();x.ellipse(0,-148,72,24,0,0,6.28);x.fill();x.fillStyle='#d49a6a';x.beginPath();x.ellipse(-8,-158,52,17,0,0,6.28);x.fill();x.beginPath();x.ellipse(0,-168,24,9,0,0,6.28);x.fill();
  x.fillStyle='#b47a50';x.fillRect(-27,hy+40,54,40);
  [-1,1].forEach(sd=>{x.fillStyle='#c08258';x.beginPath();x.ellipse(sd*69,hy+8,15,28,0,0,6.28);x.fill()});
  let g=x.createRadialGradient(-20,hy-30,10,0,hy,95);g.addColorStop(0,'#e0a678');g.addColorStop(1,'#bc8056');x.fillStyle=g;x.beginPath();x.ellipse(0,hy,68,78,0,0,6.28);x.fill();
  x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.ellipse(-18,hy-48,26,14,-.4,0,6.28);x.fill();
  x.strokeStyle='#2a1208';x.lineWidth=4.5;x.lineCap='round';[-27,27].forEach(sx=>{x.beginPath();x.moveTo(sx-14,hy-4);x.quadraticCurveTo(sx,hy+9,sx+14,hy-4);x.stroke()});
  x.lineWidth=3.5;x.strokeStyle='#3a1c10';[-27,27].forEach(sx=>{x.beginPath();x.moveTo(sx-17,hy-22);x.quadraticCurveTo(sx,hy-31,sx+17,hy-21);x.stroke()});
  x.strokeStyle='rgba(110,60,36,.55)';x.lineWidth=3;x.beginPath();x.moveTo(-4,hy+2);x.quadraticCurveTo(-9,hy+18,0,hy+21);x.stroke();
  x.strokeStyle='#7a3a2a';x.lineWidth=4;x.beginPath();x.moveTo(-17,hy+40);x.quadraticCurveTo(0,hy+52,17,hy+40);x.stroke();
  x.fillStyle='rgba(220,120,100,.22)';[-42,42].forEach(sx=>{x.beginPath();x.ellipse(sx,hy+28,14,9,0,0,6.28);x.fill()});
  x.restore()}
function villageArt(t){spBG(t,0);const H0=[[110,1130,230,190],[330,1105,200,160],[600,1135,260,210],[980,1108,220,170]];H0.forEach(([cx,by,w,h],i)=>{x.fillStyle='#f2ece0';x.fillRect(cx-w/2,by-h,w,h);x.fillStyle='#d8cfbc';x.fillRect(cx-w/2,by-h,w,14);x.fillStyle='#c4b8a0';x.fillRect(cx-w/2-8,by-h-12,w+16,14);x.fillStyle='#4a3a30';x.fillRect(cx-w*.18,by-h*.62,w*.22,h*.3);x.fillRect(cx+w*.12,by-h*.62,w*.18,h*.28);
    x.fillStyle='#6a4a30';x.fillRect(cx-w*.25,by-h*.34,w*.2,h*.34)});
  // chorten
  x.save();x.translate(830,1160);x.fillStyle='#f6f2ea';x.fillRect(-60,-40,120,40);x.fillRect(-48,-90,96,50);x.beginPath();x.moveTo(-40,-90);x.quadraticCurveTo(-46,-190,0,-196);x.quadraticCurveTo(46,-190,40,-90);x.closePath();x.fill();x.fillStyle='#e8b030';x.fillRect(-14,-230,28,40);x.beginPath();x.moveTo(-18,-230);x.lineTo(0,-262);x.lineTo(18,-230);x.closePath();x.fill();x.fillStyle='#c83a2a';x.fillRect(-48,-92,96,6);x.restore()}
function glassCase(cx,by,w,h,t){x.save();x.translate(cx,by);x.fillStyle='#5a3a22';rr(-w/2-18,-6,w+36,46,8);x.fill();x.fillStyle='#8a5a30';x.fillRect(-w/2-18,-6,w+36,8);
  x.fillStyle='rgba(190,225,255,.14)';x.fillRect(-w/2,-h,w,h-4);x.strokeStyle='rgba(235,248,255,.75)';x.lineWidth=5;x.strokeRect(-w/2,-h,w,h-4);
  x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=14;x.beginPath();x.moveTo(-w/2+50,-h+40);x.lineTo(-w/2+150,-h+220);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(-w/2+90,-h+30);x.lineTo(-w/2+160,-h+160);x.stroke();
  x.fillStyle='rgba(235,248,255,.55)';x.fillRect(-w/2-8,-h-12,w+16,14);x.restore()}
function crossOut(cx,cy,r,p){if(p<=0)return;x.save();x.strokeStyle='#E23B3B';x.lineWidth=16;x.lineCap='round';const k=ss(p);x.beginPath();x.arc(cx,cy,r,-2.2,-2.2+6.28*Math.min(1,k*1.4));x.stroke();if(k>.5){const q=ss((k-.5)*2);x.beginPath();x.moveTo(cx-r*.7,cy-r*.7);x.lineTo(cx-r*.7+r*1.4*q,cy-r*.7+r*1.4*q);x.stroke()}x.restore()}
function lepJar(cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#b88a52';rr(-70,-10,140,110,26);x.fill();x.fillStyle='#8a5a30';rr(-80,-40,160,44,12);x.fill();x.fillStyle='#e8d890';x.beginPath();x.ellipse(0,-12,52,12,0,0,6.28);x.fill();x.fillStyle='rgba(255,255,255,.18)';x.fillRect(-52,10,16,70);x.restore()}
function flaskIc(cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='rgba(210,240,230,.35)';x.strokeStyle='#dff6ee';x.lineWidth=6;x.beginPath();x.moveTo(-26,-70);x.lineTo(-26,-14);x.lineTo(-76,84);x.quadraticCurveTo(-82,102,-60,102);x.lineTo(60,102);x.quadraticCurveTo(82,102,76,84);x.lineTo(26,-14);x.lineTo(26,-70);x.closePath();x.fill();x.stroke();
  x.fillStyle='#4adc8a';x.beginPath();x.moveTo(-50,40);x.lineTo(50,40);x.lineTo(74,86);x.quadraticCurveTo(80,98,60,98);x.lineTo(-60,98);x.quadraticCurveTo(-80,98,-74,86);x.closePath();x.fill();x.fillStyle='#dff6ee';x.fillRect(-34,-76,68,10);x.restore()}
function dropIc(cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#6ab8f0';x.beginPath();x.moveTo(0,-90);x.bezierCurveTo(50,-20,90,20,90,60);x.arc(0,60,90,0,Math.PI);x.bezierCurveTo(-90,20,-50,-20,0,-90);x.fill();x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-34,50,12,28,-.3,0,6.28);x.fill();x.restore()}
function thermo(cx,cy,h,p){x.save();x.translate(cx,cy);x.fillStyle='rgba(240,248,255,.9)';rr(-26,-h,52,h,26);x.fill();x.beginPath();x.arc(0,34,50,0,6.28);x.fill();x.fillStyle='#3a9ae8';x.beginPath();x.arc(0,34,38,0,6.28);x.fill();const lv=h*(.86-.62*ss(p));x.fillRect(-11,-lv,22,lv);
  x.strokeStyle='#4a6a8a';x.lineWidth=4;for(let i=1;i<6;i++){x.beginPath();x.moveTo(26,-h*i/6);x.lineTo(44,-h*i/6);x.stroke()}x.restore()}
function snowFlake(cx,cy,r,rot){x.save();x.translate(cx,cy);x.rotate(rot);x.strokeStyle='#e8f6ff';x.lineWidth=9;x.lineCap='round';for(let i=0;i<6;i++){x.rotate(Math.PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(0,-r);x.moveTo(0,-r*.55);x.lineTo(r*.22,-r*.78);x.moveTo(0,-r*.55);x.lineTo(-r*.22,-r*.78);x.stroke()}x.restore()}
function lotus(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);for(let i=-3;i<=3;i++){x.save();x.rotate(i*.3);x.fillStyle=i%2?'#f08ab0':'#f8b0cc';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-46,-70,0,-150);x.quadraticCurveTo(46,-70,0,0);x.fill();x.restore()}x.restore()}
function windL(t,n,a){x.save();x.strokeStyle='rgba(235,245,255,'+a+')';x.lineWidth=4;x.lineCap='round';for(let i=0;i<n;i++){const yy=hash(i)*1300+260,xx=((hash(i+4)*W+t*1500*(1+hash(i)))%(W+700))-350;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+200+hash(i+2)*140,yy+8);x.stroke()}x.restore()}
function yrTo(v0,v,cx,cy,size,p,col){if(p<=0)return;const n=Math.round(lerp(v0,v,ss(p)));x.save();x.globalAlpha=ss(p*3);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=24;x.fillStyle=col||CAPC[1];x.fillText(String(n),cx,cy);x.restore()}
function digger(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#2a2a2e';rr(-140,-50,280,50,20);x.fill();for(let i=-2;i<=2;i++){x.fillStyle='#3a3a40';x.beginPath();x.arc(i*52,-24,16,0,6.28);x.fill()}
  x.fillStyle='#f0b020';rr(-110,-120,220,76,12);x.fill();x.fillStyle='#d89a10';x.fillRect(-110,-60,220,16);x.fillStyle='#f0b020';rr(-50,-196,110,80,10);x.fill();x.fillStyle='rgba(180,220,245,.8)';x.fillRect(-38,-186,86,56);
  const a=Math.sin(t*1.2)*.08;x.strokeStyle='#e8a818';x.lineWidth=22;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(100,-110);x.lineTo(210,-210+a*200);x.lineTo(290,-90+a*200);x.stroke();x.fillStyle='#b88a10';x.beginPath();x.moveTo(280,-90+a*200);x.lineTo(340,-70+a*200);x.lineTo(320,-20+a*200);x.lineTo(268,-34+a*200);x.closePath();x.fill();x.restore()}
function hillCut(t){skyV(['#7ab0dc','#b4d6ea','#e8eef0']);snowPeaks(820,'#8a9cb6','#f6f9fc',4);x.fillStyle='#c8b090';x.beginPath();x.moveTo(-100,820);x.quadraticCurveTo(300,720,700,860);x.lineTo(1180,780);x.lineTo(1180,1500);x.lineTo(-100,1500);x.closePath();x.fill();
  x.fillStyle='#b09874';x.beginPath();x.moveTo(520,900);x.lineTo(1180,860);x.lineTo(1180,1300);x.lineTo(460,1300);x.closePath();x.fill();x.strokeStyle='rgba(90,60,30,.3)';x.lineWidth=4;for(let i=0;i<6;i++){x.beginPath();x.moveTo(500,940+i*60);x.lineTo(1180,900+i*60);x.stroke()}
  x.fillStyle='#6a6660';x.fillRect(-100,1300,W+200,640);x.fillStyle='#8a867e';x.fillRect(-100,1296,W+200,12);x.fillStyle='#f2f2ec';for(let i=0;i<10;i++)x.fillRect(i*130-20,1500,70,10)}
function cone(cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#f06a1a';x.beginPath();x.moveTo(-26,0);x.lineTo(-10,-90);x.lineTo(10,-90);x.lineTo(26,0);x.closePath();x.fill();x.fillStyle='#fff';x.fillRect(-17,-62,34,14);x.fillStyle='#2a2a2a';x.fillRect(-34,0,68,10);x.restore()}
function chamber(cx,by,s,gl,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#8a7a68';x.beginPath();x.moveTo(-120,0);x.lineTo(-120,-150);x.quadraticCurveTo(0,-290,120,-150);x.lineTo(120,0);x.closePath();x.fill();x.strokeStyle='#6a5a48';x.lineWidth=6;x.stroke();
  x.fillStyle='#1c1410';x.beginPath();x.moveTo(-72,0);x.lineTo(-72,-130);x.quadraticCurveTo(0,-230,72,-130);x.lineTo(72,0);x.closePath();x.fill();
  if(gl>0){const g=x.createRadialGradient(0,-80,6,0,-80,150);g.addColorStop(0,'rgba(255,220,140,'+(.9*gl)+')');g.addColorStop(1,'rgba(255,180,80,0)');x.fillStyle=g;x.fillRect(-160,-240,320,260)}x.restore()}
function dust3(cx,cy,t,a){x.save();for(let i=0;i<10;i++){const k=((t*.5+i/10)%1);x.fillStyle='rgba(200,180,150,'+(a*.5*(1-k))+')';x.beginPath();x.arc(cx+(hash(i)-.5)*220,cy-k*160,18+k*30,0,6.28);x.fill()}x.restore()}
function shrineRoom(t){x.fillStyle='#3a1e16';x.fillRect(-300,-300,W+600,H+600);glowAt(540,860,760,'rgba(255,170,80,.42)');x.fillStyle='#5a2a1c';x.fillRect(-300,1300,W+600,700);x.fillStyle='#2a1410';x.fillRect(-300,1296,W+600,10);
  // thangka-style hangings
  [[110,600],[970,600]].forEach(([cx,y0])=>{x.fillStyle='#c8321e';x.fillRect(cx-80,y0,160,520);x.fillStyle='#e8b030';x.fillRect(cx-80,y0,160,16);x.fillRect(cx-80,y0+504,160,16);x.fillStyle='#f4d070';x.beginPath();x.arc(cx,y0+240,46,0,6.28);x.fill();x.fillStyle='#c8321e';x.beginPath();x.arc(cx,y0+240,24,0,6.28);x.fill()});
  diya(220,1296,24,t,1);diya(860,1296,24,t,2);diya(540,1560,18,t,3)}
// ---------- scenes ----------
function tableau(t,lt){spBG(t,0);putLive(LV.dm,9,t,165,1236,330,1);putLive(LV.df,9,t,915,1236,320,1);monkArt(540,1290,1.15,t);snowFall(t,34,.55)}
function S1(lt,t){const T=R(2);kb(lt,T,1.05,1.0,540,990,540,1000,()=>tableau(t,lt));
  countTo(500,' साल',540,500,128,(lt-.15)/1.6);if(lt>R(1)-.05)chip('शरीर सलामत!',540,625,56,(lt-R(1)+.05)/.3,'#7ee0a8','#10281a',-.03);
  tape(lt<R(1)?'सदियों पुराना शरीर…':'फिर भी… सलामत!',540,250,70,cl(lt/.25))}
function S2(lt,t){const b3=R(3)-R(2),b4=R(4)-R(2);kb(lt,R(5)-R(2),1.0,1.08,540,1000,540,960,()=>{spBG(t,2);monkArt(540,1290,1.1,t,{glow:.8});snowFall(t,40,.6)});
  {const gg=x.createLinearGradient(0,0,0,820);gg.addColorStop(0,'rgba(8,16,30,.45)');gg.addColorStop(.8,'rgba(8,16,30,.3)');gg.addColorStop(1,'rgba(8,16,30,0)');x.fillStyle=gg;x.fillRect(0,0,W,820)}
  lepJar(300,600,1.1);crossOut(300,640,150,(lt-.5)/.5);lab('लेप',300,820,48,(lt-.2)/.3,'#FFC46B');
  if(lt>b3){flaskIc(780,600,1.1);crossOut(780,640,150,(lt-b3-.4)/.5);lab('केमिकल',780,820,48,(lt-b3)/.3,'#9FE3FF')}
  if(lt>b4){chip('त्वचा',270,1000,54,(lt-b4)/.3,'#7ee0a8','#10281a',-.04);chip('बाल',810,1000,54,(lt-b4-.25)/.3,'#7ee0a8','#10281a',.04)}
  tape(lt<b4?'न लेप, न केमिकल':'फिर भी बचे हैं!',540,250,72,cl(lt/.25))}
function S3(lt,t){const T=R(7)-R(5);kb(lt,T,1.05,1.3,540,1000,540,860,()=>{spBG(t,1);glowAt(540,900,700,'rgba(255,200,120,.35)');monkArt(540,1330,1.35,t,{glow:1.4});snowFall(t,30,.4)});
  chip('आज भी बैठे हैं!',540,520,64,(lt-.5)/.3,'#FFC46B','#2a1606',-.03);tape('वो साधु…',540,250,76,cl(lt/.25))}
function S4(lt,t){const b8=R(8)-R(7),b9=R(9)-R(7);
  if(lt<b8){spBG(t,0);x.fillStyle='rgba(10,18,32,.7)';x.fillRect(0,0,W,H);indiaMap(540,900,700,lt/.9,[.4,.14],'स्पीति • हिमाचल');tape('हिमाचल प्रदेश',540,250,76,cl(lt/.25));return}
  if(lt<b9){const l=lt-b8;kb(l,b9-b8,1.02,1.12,540,960,560,980,()=>villageArt(t));lab('गुए गाँव',540,560,60,(l-.2)/.35,'#FFC46B');tape('स्पीति घाटी',540,250,76,cl(l/.25));return}
  const l=lt-b9;kb(l,R(10)-R(9),1.0,1.1,540,980,540,900,()=>{villageArt(t);monkArt(540,1420,1.0,t,{glow:1.1})});factCard('★','संघा तेनज़िन',540,520,l/.35,50);tape('गुए की ममी',540,250,76,cl(l/.25))}
function S5(lt,t){const T=R(14)-R(10),b11=R(11)-R(10),b12=R(12)-R(10),b13=R(13)-R(10);
  kb(lt,T,1.0,1.06,540,960,540,960,()=>{spBG(t,2);x.fillStyle='rgba(10,20,40,.35)';x.fillRect(-100,-100,W+200,H+200);
    x.strokeStyle='#FFC46B';x.lineWidth=8;x.setLineDash([22,16]);x.lineDashOffset=-t*30;x.beginPath();x.moveTo(100,1060);x.bezierCurveTo(340,900,540,1210,780,1080);x.stroke();x.setLineDash([]);
    const k=ss((lt-.5)/(b13-.5));const px=lerp(100,780,k),py=lerp(1060,1080,k)+Math.sin(k*6)*20;x.fillStyle='#fff';x.beginPath();x.arc(px,py,16,0,6.28);x.fill();glowAt(px,py,70,'rgba(255,230,160,.6)');
    if(lt>b12)monkArt(800,1250,.5,t,{glow:1.2})});
  lab('तिब्बत',160,960,50,(lt-.2)/.3,'#9FE3FF');if(lt>b11)lab('स्पीति',800,930,50,(lt-b11)/.3,'#FFC46B');
  chip('कहते हैं',540,420,56,(lt)/.3,'#FFC46B','#2a1606',-.03);if(lt>b13)factCard('16','वीं सदी के आसपास',540,1240,(lt-b13)/.4,44);tape(lt<b12?'तिब्बत से आए बौद्ध साधु':'देहांत: सोलहवीं सदी',540,250,64,cl(lt/.25))}
function S6(lt,t){const T=R(16)-R(14);kb(lt,T,1.0,1.06,540,960,540,930,()=>{spBG(t,1);glowAt(540,820,700,'rgba(255,200,120,.3)');monkArt(540,1500,1.7,t,{glow:1.3})});
  qmarks(lt,[[880,600,.15],[200,640,-.12]]);tape(lt<R(15)-R(14)?'बिना किसी लेप के…':'इतने साल कैसे बचा?',540,250,70,cl(lt/.25))}
function S7(lt,t){const T=R(19)-R(16),b17=R(17)-R(16),b18=R(18)-R(16);x.fillStyle='#0e1a2c';x.fillRect(0,0,W,H);
  x.save();x.beginPath();x.moveTo(0,0);x.lineTo(560,0);x.lineTo(460,H);x.lineTo(0,H);x.closePath();x.clip();skyV(['#2a4a7a','#6a9aca','#bcd6ea']);snowFall(t,50,.7);windL(t,12,.45);snowFlake(250,760,150,t*.3);x.restore();
  x.save();x.beginPath();x.moveTo(560,0);x.lineTo(W,0);x.lineTo(W,H);x.lineTo(460,H);x.closePath();x.clip();skyV(['#5a2a1c','#a8502a','#f0b060']);glowAt(790,800,500,'rgba(255,220,140,.5)');lotus(800,1060,1.5,t);monkArt(800,1010,.62,t,{glow:1.2});x.restore();
  x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=6;x.beginPath();x.moveTo(560,0);x.lineTo(460,H);x.stroke();
  const a=ss((lt-b17)/.4);if(a>0){lab('मौसम',250,1010,60,a,'#9FE3FF')}const b=ss((lt-b17-.7)/.4);if(b>0)lab('साधना',800,1180,60,b,'#FFC46B');
  if(lt>b18){x.save();x.globalAlpha=ss((lt-b18)/.4);x.fillStyle='#FFC46B';x.font=F(800,150);x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=30;x.fillText('+',510,820);x.restore();chip('दोनों में छिपा जवाब',540,560,52,(lt-b18)/.3,'#FFC46B','#2a1606',-.03)}
  tape(lt<b17?'जवाब…':'मौसम + साधना',540,250,76,cl(lt/.25))}
function S8(lt,t){const T=R(23)-R(19),b20=R(20)-R(19),b21=R(21)-R(19),b22=R(22)-R(19);kb(lt,T,1.0,1.06,540,980,540,960,()=>{spBG(t,2);monkArt(540,1300,.85,t,{glow:.6});snowFall(t,90,.8)});windL(t,26,.5);
  thermo(160,1090,330,(lt-.3)/2.4);lab('ठंडी',160,1200,46,(lt-.2)/.3,'#9FE3FF');if(lt>b20){dropIc(930,930,.7);crossOut(930,950,100,(lt-b20-.2)/.5);lab('सूखी',930,1090,46,(lt-b20)/.3,'#FFC46B')}
  factCard('1','ठंडी हवा',540,430,(lt-.3)/.35,42);if(lt>b20)factCard('2','सूखी हवा',540,540,(lt-b20)/.35,42);if(lt>b22)stamp('आसानी से नहीं सड़ता',540,760,62,(lt-b22)/1.0,'#4adc8a',-.05);
  tape(lt<b21?'यहाँ की हवा…':'ऐसे में शरीर…',540,250,72,cl(lt/.25))}
function S9(lt,t){const T=R(26)-R(23),b24=R(24)-R(23),b25=R(25)-R(23);kb(lt,T,1.04,1.0,540,960,540,960,()=>{x.fillStyle='#1a1410';x.fillRect(-300,-300,W+600,H+600);
    x.fillStyle='#4a3a2e';x.beginPath();x.moveTo(-100,1400);x.lineTo(-100,700);x.quadraticCurveTo(540,240,1180,700);x.lineTo(1180,1400);x.closePath();x.fill();x.fillStyle='#241a14';x.beginPath();x.moveTo(60,1400);x.lineTo(60,780);x.quadraticCurveTo(540,380,1020,780);x.lineTo(1020,1400);x.closePath();x.fill();
    glowAt(540,980,620,'rgba(255,190,100,.38)');x.fillStyle='#3a2c22';x.fillRect(-100,1300,W+200,700);monkArt(540,1340,1.05,t,{glow:1.2});diya(240,1330,22,t,1);diya(850,1330,22,t,2)});
  const ph=(lt*.7)%1,ang=Math.PI*(1-ph*2);x.save();x.globalAlpha=.9;const orbx=540+Math.cos(ang)*300,orby=620-Math.sin(ang)*130;x.fillStyle=ph<.5?'#ffe28a':'#dfe8f6';x.beginPath();x.arc(orbx,orby,36,0,6.28);x.fill();x.restore();
  chip('माना जाता है',540,420,54,lt/.3,'#FFC46B','#2a1606',-.03);if(lt>b24)factCard('1','लंबा उपवास',540,540,(lt-b24)/.35,46);if(lt>b25)factCard('2','शरीर पहले से तैयार',540,650,(lt-b25)/.35,42);tape('साधना + उपवास',540,250,72,cl(lt/.25))}
function S10(lt,t){const T=R(29)-R(26),b27=R(27)-R(26),b28=R(28)-R(26);kb(lt,T,1.0,1.08,540,980,600,960,()=>{hillCut(t);digger(210,1320,.85,t);cone(470,1320,.9);cone(600,1330,.9);chamber(780,1130,1.05,ss((lt-b28)/.6),t);if(lt>b28-.3&&lt<b28+1.2)dust3(780,1100,t,1-(lt-b28+.3)/1.5);
    putLive(LV.w,lt,t,420,1350,400,1);putLive(LV.w2,lt,t,950,1350,390,1)});
  yrTo(1990,2004,540,520,150,(lt-.1)/1.3);if(lt>b27)chip('सड़क बनाते समय',540,690,54,(lt-b27)/.3,'#FFC46B','#2a1606',-.03);if(lt>b28)chip('समाधि सामने आई',540,780,54,(lt-b28)/.3,'#9FE3FF','#0a1c2a',.03);tape('दो हज़ार चार',540,250,76,cl(lt/.25))}
function S11(lt,t){const T=R(32)-R(29);kb(lt,T,1.0,1.08,540,1000,540,960,()=>{shrineRoom(t);glassCase(540,1300,480,560,t);monkArt(540,1260,.82,t,{glow:1.3});x.fillStyle='rgba(190,225,255,.12)';x.fillRect(300,740,480,556);putLive(LV.dm,lt,t,170,1366,420,1);putLive(LV.df,lt,t,910,1366,410,1)});
  lab('गुए गाँव',540,430,52,lt/.3,'#FFC46B');if(lt>R(30)-R(29))factCard('▢','काँच के डिब्बे में',540,540,(lt-(R(30)-R(29)))/.35,42);if(lt>R(31)-R(29))chip('श्रद्धा से दर्शन',540,1190,0+50,(lt-(R(31)-R(29)))/.3,'#FFC46B','#2a1606',-.03);tape('आज, गाँव में',540,250,72,cl(lt/.25))}
function S12(lt,t){const T=R(34)-R(32);kb(lt,T,1.0,1.06,540,960,540,940,()=>{shrineRoom(t);glassCase(790,1250,360,430,t);monkArt(790,1215,.6,t,{glow:1.1});putLive(LV.dmq,lt,t,300,1500,600,1)});
  qmarks(lt,[[880,640,.15],[160,620,-.12]]);tape(lt<R(33)-R(32)?'बिना लेप वाली ममी…':'ये बात पता थी?',540,250,70,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{tableau(t,lt)},{cmt:'ममी',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(34)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(5),f:S3,tr:'dip',d:.5},{at:R(7),f:S4,tr:'leak',d:.5},{at:R(10),f:S5,tr:'push',d:.5},{at:R(14),f:S6,tr:'fade',d:.6},{at:R(16),f:S7,tr:'iris2',d:.6},{at:R(19),f:S8,tr:'whip',d:.4},{at:R(23),f:S9,tr:'match',d:.5},{at:R(26),f:S10,tr:'dip',d:.5},{at:R(29),f:S11,tr:'leak',d:.5},{at:R(32),f:S12,tr:'push',d:.5},{at:R(34),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'wind',.4);ev(.1,'hit',.55);ev(R(1),'boom',.5);ev(R(2)-.3,'whoosh',.4);ev(R(2)+.1,'tick',.35);ev(R(3),'tick',.4);ev(R(4),'hit',.5);ev(R(5)-.2,'whoosh',.35);ev(R(5),'swell',.5);ev(R(6),'hit',.6);
  ev(R(7)-.3,'whoosh',.35);ev(R(7)+.4,'pop',.4);ev(R(8),'tick',.35);ev(R(9),'hit',.5);ev(R(10)-.3,'whoosh',.35);ev(R(11),'tick',.35);ev(R(13),'hit',.5);ev(R(14)-.2,'whoosh',.35);ev(R(15),'riser',.5);ev(R(16),'hit',.5);
  ev(R(17),'sparkle',.45);ev(R(18),'hit',.5);ev(R(19)-.3,'whoosh',.4);ev(R(19)+.1,'wind',.5);ev(R(20),'tick',.4);ev(R(22),'stamp',.5);ev(R(23)-.2,'whoosh',.35);ev(R(23)+.2,'bell',.4);ev(R(25),'tick',.4);
  ev(R(26)-.2,'whoosh',.35);ev(R(26)+.2,'rumble',.45);ev(R(28),'boom',.5);ev(R(29)-.3,'whoosh',.35);ev(R(29)+.2,'bell',.5);ev(R(31),'swell',.4);ev(R(32)-.3,'whoosh',.35);ev(R(33),'hit',.45);outroHumanEv(R(34),{c:.5})}
