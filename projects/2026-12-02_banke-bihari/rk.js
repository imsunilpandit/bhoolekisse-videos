// ---------- beautiful Radha + Krishna (original, drawn in code) ----------
// figures on canvas 560x1200, feet at bottom (~1185)
function pth(g,f){g.beginPath();f(g)}
function pp2(g,path,fill,o={}){g.save();g.lineJoin='round';g.lineCap='round';if(o.rim!==0){path(g);g.lineWidth=(o.rim??6)*2;g.strokeStyle=o.rimCol||'#fff8ec';g.stroke()}
  path(g);g.fillStyle=fill;g.fill();if(o.inner){g.save();path(g);g.clip();o.inner(g);g.restore()}path(g);g.lineWidth=o.lw??2;g.strokeStyle=o.line||'rgba(60,30,20,.4)';g.stroke();g.restore()}
function gradV(g,y0,y1,c0,c1){const s=g.createLinearGradient(0,y0,0,y1);s.addColorStop(0,c0);s.addColorStop(1,c1);return s}
function gradH(g,x0,x1,c0,c1){const s=g.createLinearGradient(x0,0,x1,0);s.addColorStop(0,c0);s.addColorStop(1,c1);return s}
const GOLD='#e8b830',GOLD2='#b8860b';
function jewelDots(g,pts,r=5,col='#d6402e'){pts.forEach(([x,y],i)=>{g.fillStyle=i%3===1?'#2f9a6a':col;g.beginPath();g.arc(x,y,r,0,6.28);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(x-r*.3,y-r*.3,r*.35,0,6.28);g.fill()})}
function peacock(g,x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);
  g.strokeStyle='#5a7a3a';g.lineWidth=4;g.beginPath();g.moveTo(0,40);g.quadraticCurveTo(4,-40,0,-120);g.stroke();
  for(let i=0;i<26;i++){const t=i/25,yy=30-t*150,w=10+Math.sin(t*3.14)*26;g.strokeStyle=`rgba(${80+i*3},${150+i*2},${90},.85)`;g.lineWidth=2;g.beginPath();g.moveTo(0,yy);g.lineTo(-w,yy-14);g.moveTo(0,yy);g.lineTo(w,yy-14);g.stroke()}
  [[34,'#2f7f4a'],[26,'#d9b45a'],[20,'#1f8fa0'],[13,'#1d3a8a'],[7,'#0d1a40']].forEach(([r,c])=>{g.fillStyle=c;g.beginPath();g.ellipse(0,-112,r*.8,r,0,0,6.28);g.fill()});g.restore()}
function divineFace(g,cx,cy,o){const sk=o.skin,sk2=o.skin2||sk,fem=!!o.female;
  // head
  pp2(g,gg=>{gg.beginPath();gg.ellipse(cx,cy,62,76,0,0,6.28)},gradH(g,cx-62,cx+62,sk,sk2),{rim:5,inner:g2=>{g2.fillStyle='rgba(255,120,140,.22)';g2.beginPath();g2.ellipse(cx-34,cy+26,14,9,0,0,6.28);g2.ellipse(cx+34,cy+26,14,9,0,0,6.28);g2.fill();g2.fillStyle='rgba(255,255,255,.14)';g2.beginPath();g2.ellipse(cx-18,cy-30,26,18,-.4,0,6.28);g2.fill()}});
  // eyes (lotus)
  [[-1],[1]].forEach(([d])=>{const ex=cx+d*27,ey=cy+2;g.save();
    g.beginPath();g.moveTo(ex-d*20,ey+2);g.quadraticCurveTo(ex,ey-15,ex+d*22,ey-4);g.quadraticCurveTo(ex+d*4,ey+11,ex-d*20,ey+2);g.closePath();g.fillStyle='#fffaf3';g.fill();g.save();g.clip();
    const lk=(o.look||0)*4;g.fillStyle='#3a2414';g.beginPath();g.arc(ex+lk,ey-2,9.5,0,6.28);g.fill();g.fillStyle='#0f0905';g.beginPath();g.arc(ex+lk,ey-2,4.5,0,6.28);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(ex+lk+3,ey-6,2.6,0,6.28);g.fill();g.restore();
    if(o.closed){g.fillStyle=sk;g.beginPath();g.moveTo(ex-d*21,ey+3);g.quadraticCurveTo(ex,ey-16,ex+d*23,ey-4);g.lineTo(ex+d*22,ey);g.quadraticCurveTo(ex,ey+6,ex-d*21,ey+3);g.fill()}
    g.strokeStyle='#1a0e08';g.lineWidth=3.2;g.beginPath();g.moveTo(ex-d*21,ey+2);g.quadraticCurveTo(ex,ey-16,ex+d*23,ey-4);g.lineTo(ex+d*31,ey-9);g.stroke();
    g.lineWidth=1.6;g.beginPath();g.moveTo(ex-d*16,ey+5);g.quadraticCurveTo(ex+d*4,ey+11,ex+d*21,ey-2);g.stroke();
    if(fem){g.lineWidth=1.8;for(let k=0;k<4;k++){const tx=ex-d*10+d*k*8,ty=ey-10+Math.abs(k-1.5)*1.2;g.beginPath();g.moveTo(tx,ty);g.lineTo(tx+d*3,ty-6);g.stroke()}}
    g.strokeStyle='#2a1810';g.lineWidth=fem?2.6:3.4;g.beginPath();g.moveTo(ex-d*20,ey-20);g.quadraticCurveTo(ex,ey-31,ex+d*24,ey-20);g.stroke();g.restore()});
  // nose
  g.save();g.strokeStyle='rgba(90,45,25,.45)';g.lineWidth=2.2;g.beginPath();g.moveTo(cx+2,cy+4);g.quadraticCurveTo(cx+7,cy+24,cx+3,cy+30);g.quadraticCurveTo(cx-2,cy+33,cx-6,cy+30);g.stroke();g.restore();
  // lips
  g.save();g.fillStyle=fem?'#d0505e':'#c25466';g.beginPath();g.moveTo(cx-15,cy+44);g.quadraticCurveTo(cx-6,cy+38,cx,cy+41);g.quadraticCurveTo(cx+6,cy+38,cx+15,cy+44);g.quadraticCurveTo(cx,cy+56,cx-15,cy+44);g.fill();g.strokeStyle='#7a2a30';g.lineWidth=1.6;g.beginPath();g.moveTo(cx-16,cy+44);g.quadraticCurveTo(cx,cy+49,cx+16,cy+44);g.stroke();g.restore();
  // tilak / bindi
  if(o.tilak==='U'){g.save();g.strokeStyle='#ffe9a0';g.lineWidth=4;g.beginPath();g.moveTo(cx-9,cy-62);g.quadraticCurveTo(cx-10,cy-34,cx,cy-30);g.quadraticCurveTo(cx+10,cy-34,cx+9,cy-62);g.stroke();g.fillStyle='#d62828';g.beginPath();g.ellipse(cx,cy-46,3,10,0,0,6.28);g.fill();g.restore()}
  else{g.fillStyle='#d62828';g.beginPath();g.arc(cx,cy-34,5,0,6.28);g.fill();g.fillStyle='#fff';[[-8],[8]].forEach(([d])=>{g.beginPath();g.arc(cx+d,cy-42,1.8,0,6.28);g.fill()})}
  if(o.nath){g.save();g.strokeStyle=GOLD;g.lineWidth=2.6;g.beginPath();g.arc(cx+12,cy+36,9,-1.2,3.6);g.stroke();g.strokeStyle='rgba(232,184,48,.8)';g.lineWidth=1.4;g.beginPath();g.moveTo(cx+18,cy+31);g.quadraticCurveTo(cx+52,cy+20,cx+62,cy-4);g.stroke();g.restore()}
}
function arm(g,pts,sk,w=26){g.save();g.lineCap='round';g.lineJoin='round';g.strokeStyle='#fff8ec';g.lineWidth=w+12;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.strokeStyle=sk;g.lineWidth=w;g.stroke();g.restore()}
function bangle(g,x,y,r=13,col=GOLD){g.save();g.strokeStyle=col;g.lineWidth=5;g.beginPath();g.ellipse(x,y,r,r*.45,0,0,6.28);g.stroke();g.restore()}
function krishnaArt(o={}){const [c,g]=mk(560,1280);g.translate(0,80);const cx=280,sk=o.skin||'#5b8fe0',sk2=o.skin2||'#3f6fc4',hy=272;
  // hair back
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-70,hy-30);gg.quadraticCurveTo(cx-110,hy+80,cx-84,hy+170);gg.quadraticCurveTo(cx-60,hy+120,cx-50,hy+60);gg.lineTo(cx+50,hy+60);gg.quadraticCurveTo(cx+60,hy+120,cx+84,hy+170);gg.quadraticCurveTo(cx+110,hy+80,cx+70,hy-30);gg.closePath()},'#14101c',{rim:4});
  // legs
  [[cx-34],[cx+30]].forEach(([lx])=>pp2(g,gg=>{gg.beginPath();gg.roundRect(lx-18,1060,36,90,16)},sk2,{rim:5}));
  [[cx-34],[cx+30]].forEach(([lx])=>{pp2(g,gg=>{gg.beginPath();gg.ellipse(lx,1160,34,16,0,0,6.28)},sk,{rim:4});g.fillStyle=GOLD;g.fillRect(lx-24,1128,48,9);jewelDots(g,[[lx-14,1132],[lx,1132],[lx+14,1132]],3,'#fff3c0')});
  // dhoti (pitambar)
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-96,620);gg.lineTo(cx+96,620);gg.quadraticCurveTo(cx+130,840,cx+98,1100);gg.quadraticCurveTo(cx,1116,cx-98,1100);gg.quadraticCurveTo(cx-130,840,cx-96,620);gg.closePath()},gradV(g,620,1090,'#ffd84a','#f0b020'),{rim:6,inner:g2=>{g2.fillStyle='rgba(255,240,180,.55)';g2.beginPath();g2.moveTo(cx-26,640);g2.lineTo(cx+26,640);g2.lineTo(cx+44,1100);g2.lineTo(cx-44,1100);g2.closePath();g2.fill();g2.strokeStyle='rgba(180,120,10,.4)';g2.lineWidth=3;for(let k=-3;k<=3;k++){g2.beginPath();g2.moveTo(cx+k*7,640);g2.lineTo(cx+k*14,1100);g2.stroke()}g2.strokeStyle='rgba(160,100,10,.35)';g2.lineWidth=4;for(let i=0;i<7;i++){g2.beginPath();g2.moveTo(cx-60+i*20,640);g2.quadraticCurveTo(cx-70+i*24,860,cx-80+i*26,1080);g2.stroke()}
    g2.fillStyle='#c0392b';g2.fillRect(cx-130,1050,260,40);g2.fillStyle=GOLD;for(let i=0;i<14;i++){g2.beginPath();g2.arc(cx-118+i*18,1070,5,0,6.28);g2.fill()}
    g2.fillStyle='rgba(255,255,255,.25)';for(let i=0;i<30;i++){g2.beginPath();g2.arc(cx-90+hash(i)*180,660+hash(i+4)*380,3,0,6.28);g2.fill()}}});
  // sash
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-100,610);gg.lineTo(cx+100,610);gg.lineTo(cx+104,650);gg.lineTo(cx-104,650);gg.closePath();gg.moveTo(cx+40,640);gg.quadraticCurveTo(cx+70,760,cx+44,880);gg.lineTo(cx+20,876);gg.quadraticCurveTo(cx+40,760,cx+20,640);gg.closePath()},'#d6402e',{rim:4,inner:g2=>{g2.fillStyle=GOLD;g2.fillRect(cx-104,622,208,8)}});
  // torso
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-96,392);gg.quadraticCurveTo(cx-104,410,cx-92,470);gg.quadraticCurveTo(cx-72,560,cx-74,620);gg.lineTo(cx+74,620);gg.quadraticCurveTo(cx+72,560,cx+92,470);gg.quadraticCurveTo(cx+104,410,cx+96,392);gg.quadraticCurveTo(cx,362,cx-96,392);gg.closePath()},gradH(g,cx-100,cx+100,sk,sk2),{rim:6,inner:g2=>{g2.strokeStyle='rgba(20,40,90,.25)';g2.lineWidth=3;g2.beginPath();g2.moveTo(cx-50,470);g2.quadraticCurveTo(cx-20,490,cx,474);g2.quadraticCurveTo(cx+20,490,cx+50,470);g2.stroke()}});
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-20,330);gg.lineTo(cx+20,330);gg.lineTo(cx+26,385);gg.lineTo(cx-26,385);gg.closePath()},sk,{rim:4});
  // necklaces
  g.save();g.strokeStyle=GOLD;g.lineWidth=10;g.beginPath();g.arc(cx,350,62,.35,2.79);g.stroke();jewelDots(g,[...Array(9)].map((_,i)=>{const a=.45+i*.28;return [cx+Math.cos(a)*62,350+Math.sin(a)*62]}),6);
  g.strokeStyle='#fff8f0';g.lineWidth=4;g.beginPath();g.arc(cx,360,88,.4,2.74);g.stroke();g.restore();
  // vaijayanti mala
  for(let i=0;i<34;i++){const t=i/33,a=Math.PI*(0.12+t*0.76);const px=cx+Math.cos(a)*120,py=360+Math.sin(a)*520*Math.sin(a);g.fillStyle=['#ff6f91','#ffd23f','#ffffff','#ff8c1a'][i%4];g.beginPath();g.arc(px,py,11,0,6.28);g.fill();g.fillStyle='#2f9a4a';if(i%3===0){g.beginPath();g.ellipse(px+10,py,8,4,.5,0,6.28);g.fill()}}
  // arms (flute held to the right, hands in front of face)
  const fy=hy+46;
  arm(g,[[cx-90,402],[cx-104,486],[cx-10,452],[cx+44,fy+20]],sk2,28);arm(g,[[cx+90,402],[cx+176,452],[cx+160,fy+18]],sk2,28);
  [[cx-100,440],[cx+132,428]].forEach(([x,y])=>{g.fillStyle=GOLD;g.beginPath();g.ellipse(x,y,20,11,.9,0,6.28);g.fill();jewelDots(g,[[x,y]],4)});
  // face
  divineFace(g,cx,hy,{skin:sk,skin2:sk2,tilak:'U',look:o.look||0,closed:o.closed});
  // flute + hands in front
  pp2(g,gg=>{gg.beginPath();gg.roundRect(cx-6,fy-6,236,17,8)},'#b97a3a',{rim:4,inner:g2=>{g2.fillStyle='#3a2210';for(let i=0;i<6;i++){g2.beginPath();g2.arc(cx+70+i*24,fy+2,3.4,0,6.28);g2.fill()}g2.fillStyle=GOLD;g2.fillRect(cx-6,fy-6,12,17);g2.fillRect(cx+218,fy-6,12,17)}});
  g.save();g.fillStyle='#d6402e';g.beginPath();g.moveTo(cx+222,fy+10);g.quadraticCurveTo(cx+240,fy+40,cx+226,fy+70);g.lineTo(cx+214,fy+66);g.quadraticCurveTo(cx+226,fy+40,cx+212,fy+12);g.fill();g.fillStyle=GOLD;g.beginPath();g.arc(cx+220,fy+72,7,0,6.28);g.fill();g.restore();
  [[cx+50,fy+6],[cx+160,fy+6]].forEach(([x,y])=>{pp2(g,gg=>{gg.beginPath();gg.ellipse(x,y+12,20,15,0,0,6.28)},sk,{rim:3});for(let k=-1;k<=1;k++)pp2(g,gg=>{gg.beginPath();gg.ellipse(x+k*11,y-2,6,9,0,0,6.28)},sk,{rim:2,lw:1.4});bangle(g,x+(x<cx+100?-8:8),y+30,14)});
  // earrings
  [[cx-64],[cx+64]].forEach(([x])=>{pp2(g,gg=>{gg.beginPath();gg.moveTo(x,hy+10);gg.quadraticCurveTo(x-16,hy+40,x,hy+60);gg.quadraticCurveTo(x+16,hy+40,x,hy+10);gg.closePath()},GOLD,{rim:2});jewelDots(g,[[x,hy+40]],4)});
  // hair front + curls
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-64,hy-10);gg.quadraticCurveTo(cx-60,hy-74,cx,hy-80);gg.quadraticCurveTo(cx+60,hy-74,cx+64,hy-10);gg.quadraticCurveTo(cx+40,hy-50,cx,hy-48);gg.quadraticCurveTo(cx-40,hy-50,cx-64,hy-10);gg.closePath()},'#14101c',{rim:3});
  // mukut + peacock feather
  peacock(g,cx+46,hy-120,1.05,.35);
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-62,hy-56);gg.lineTo(cx-56,hy-140);gg.lineTo(cx-30,hy-112);gg.lineTo(cx,hy-176);gg.lineTo(cx+30,hy-112);gg.lineTo(cx+56,hy-140);gg.lineTo(cx+62,hy-56);gg.quadraticCurveTo(cx,hy-76,cx-62,hy-56);gg.closePath()},gradV(g,hy-176,hy-56,'#ffe066',GOLD2),{rim:4,inner:g2=>{jewelDots(g2,[[cx,hy-120],[cx-36,hy-90],[cx+36,hy-90],[cx-18,hy-74],[cx+18,hy-74]],7);g2.strokeStyle='#fff3c0';g2.lineWidth=3;g2.beginPath();g2.moveTo(cx-60,hy-66);g2.quadraticCurveTo(cx,hy-84,cx+60,hy-66);g2.stroke()}});
  return c}
function radhaArt(o={}){const [c,g]=mk(560,1280);g.translate(0,80);const cx=280,sk=o.skin||'#f6d2ac',sk2=o.skin2||'#e8b88a',hy=280;
  // odhni back + hair braid
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-80,hy-50);gg.quadraticCurveTo(cx-170,hy+300,cx-150,hy+760);gg.lineTo(cx+150,hy+760);gg.quadraticCurveTo(cx+170,hy+300,cx+80,hy-50);gg.quadraticCurveTo(cx,hy-110,cx-80,hy-50);gg.closePath()},'rgba(242,90,140,.9)',{rim:5,inner:g2=>{g2.fillStyle=GOLD;for(let i=0;i<40;i++){g2.beginPath();g2.arc(cx-140+hash(i)*280,hy+hash(i+3)*740,3.4,0,6.28);g2.fill()}}});
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-60,hy-40);gg.quadraticCurveTo(cx-92,hy+60,cx-70,hy+150);gg.lineTo(cx+70,hy+150);gg.quadraticCurveTo(cx+92,hy+60,cx+60,hy-40);gg.closePath()},'#14101c',{rim:3});
  // lehenga
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-80,600);gg.lineTo(cx+80,600);gg.quadraticCurveTo(cx+200,900,cx+214,1150);gg.quadraticCurveTo(cx,1180,cx-214,1150);gg.quadraticCurveTo(cx-200,900,cx-80,600);gg.closePath()},gradV(g,600,1160,'#e8324a','#b01e3a'),{rim:6,inner:g2=>{g2.strokeStyle='rgba(255,220,150,.35)';g2.lineWidth=3;for(let i=0;i<9;i++){g2.beginPath();g2.moveTo(cx-60+i*15,610);g2.quadraticCurveTo(cx-120+i*30,880,cx-200+i*50,1150);g2.stroke()}
    g2.fillStyle=GOLD;for(let i=0;i<60;i++){const yy=640+hash(i)*440,ww=80+(yy-600)*.24;g2.beginPath();g2.arc(cx+(hash(i+7)-.5)*2*ww,yy,3.6,0,6.28);g2.fill()}
    g2.fillStyle=GOLD;g2.beginPath();g2.moveTo(cx-214,1110);g2.quadraticCurveTo(cx,1140,cx+214,1110);g2.lineTo(cx+214,1160);g2.lineTo(cx-214,1160);g2.closePath();g2.fill();g2.fillStyle='#2f9a6a';for(let i=0;i<16;i++){g2.beginPath();g2.arc(cx-190+i*25,1136,5,0,6.28);g2.fill()}}});
  // feet peeking
  [[cx-40],[cx+40]].forEach(([x])=>{pp2(g,gg=>{gg.beginPath();gg.ellipse(x,1170,30,13,0,0,6.28)},sk2,{rim:3});g.fillStyle='#d62828';g.beginPath();g.ellipse(x,1176,26,4,0,0,6.28);g.fill()});
  // waist + choli
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-66,520);gg.quadraticCurveTo(cx-70,570,cx-80,610);gg.lineTo(cx+80,610);gg.quadraticCurveTo(cx+70,570,cx+66,520);gg.closePath()},sk,{rim:4});
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-80,380);gg.quadraticCurveTo(cx-92,460,cx-70,530);gg.lineTo(cx+70,530);gg.quadraticCurveTo(cx+92,460,cx+80,380);gg.quadraticCurveTo(cx,354,cx-80,380);gg.closePath()},'#c81e3e',{rim:5,inner:g2=>{g2.fillStyle=GOLD;g2.fillRect(cx-90,516,180,10);for(let i=0;i<12;i++){g2.beginPath();g2.arc(cx-60+hash(i)*120,400+hash(i+2)*100,3,0,6.28);g2.fill()}}});
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-18,336);gg.lineTo(cx+18,336);gg.lineTo(cx+24,386);gg.lineTo(cx-24,386);gg.closePath()},sk,{rim:4});
  // odhni drape across
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-90,380);gg.quadraticCurveTo(cx,470,cx+110,640);gg.lineTo(cx+80,660);gg.quadraticCurveTo(cx-10,500,cx-96,420);gg.closePath()},'rgba(255,120,170,.85)',{rim:3,inner:g2=>{g2.fillStyle=GOLD;g2.fillRect(cx-100,640,220,6)}});
  // jewellery
  g.save();g.strokeStyle=GOLD;g.lineWidth=9;g.beginPath();g.arc(cx,350,56,.35,2.79);g.stroke();jewelDots(g,[...Array(7)].map((_,i)=>{const a=.5+i*.36;return [cx+Math.cos(a)*56,350+Math.sin(a)*56]}),5);
  g.strokeStyle='#fff8f0';g.lineWidth=4;g.beginPath();g.arc(cx,356,80,.45,2.69);g.stroke();g.restore();
  // arms: left holds lotus at chest, right down holding odhni
  arm(g,[[cx-80,404],[cx-118,500],[cx-40,520]],sk2,27);arm(g,[[cx+80,404],[cx+114,520],[cx+122,640]],sk2,27);[[-1],[1]].forEach(([d])=>pp2(g,gg=>{gg.beginPath();gg.ellipse(cx+d*84,414,26,30,d*.3,0,6.28)},'#c81e3e',{rim:3}));
  bangle(g,cx-56,524,13,'#d62828');bangle(g,cx-66,526,13,GOLD);bangle(g,cx+120,624,13,'#d62828');bangle(g,cx+118,612,13,GOLD);
  pp2(g,gg=>{gg.beginPath();gg.ellipse(cx-34,520,18,14,0,0,6.28)},sk,{rim:3});pp2(g,gg=>{gg.beginPath();gg.ellipse(cx+122,656,16,20,0,0,6.28)},sk,{rim:3});
  // lotus
  g.save();g.translate(cx-30,486);[-2,-1,0,1,2].forEach(i=>pp2(g,gg=>{gg.beginPath();gg.ellipse(i*12,-6-Math.abs(i)*-3,10,26,i*.4,0,6.28)},'#f7a8c4',{rim:2}));g.restore();
  // face
  divineFace(g,cx,hy,{skin:sk,skin2:sk2,female:true,nath:true,look:o.look||0,closed:o.closed});
  [[cx-62],[cx+62]].forEach(([x])=>{g.fillStyle=GOLD;g.beginPath();g.arc(x,hy+18,7,0,6.28);g.fill();pp2(g,gg=>{gg.beginPath();gg.moveTo(x-14,hy+50);gg.quadraticCurveTo(x,hy+22,x+14,hy+50);gg.closePath()},GOLD,{rim:2});jewelDots(g,[[x-8,hy+54],[x,hy+56],[x+8,hy+54]],3,'#fff3c0')});
  // hair front with parting + maang tikka
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-64,hy+10);gg.quadraticCurveTo(cx-66,hy-76,cx,hy-80);gg.quadraticCurveTo(cx+66,hy-76,cx+64,hy+10);gg.quadraticCurveTo(cx+54,hy-46,cx+4,hy-56);gg.lineTo(cx-4,hy-56);gg.quadraticCurveTo(cx-54,hy-46,cx-64,hy+10);gg.closePath()},'#14101c',{rim:3});
  g.save();g.strokeStyle=GOLD;g.lineWidth=3;g.beginPath();g.moveTo(cx,hy-80);g.lineTo(cx,hy-56);g.stroke();g.fillStyle=GOLD;g.beginPath();g.arc(cx,hy-50,8,0,6.28);g.fill();jewelDots(g,[[cx,hy-50]],4);g.restore();
  // odhni over head (front edge)
  pp2(g,gg=>{gg.beginPath();gg.moveTo(cx-86,hy+40);gg.quadraticCurveTo(cx-90,hy-104,cx,hy-108);gg.quadraticCurveTo(cx+90,hy-104,cx+86,hy+40);gg.quadraticCurveTo(cx+78,hy-80,cx,hy-86);gg.quadraticCurveTo(cx-78,hy-80,cx-86,hy+40);gg.closePath()},'#f25a8c',{rim:3,inner:g2=>{g2.strokeStyle=GOLD;g2.lineWidth=6;g2.beginPath();g2.moveTo(cx-84,hy+30);g2.quadraticCurveTo(cx-84,hy-96,cx,hy-98);g2.quadraticCurveTo(cx+84,hy-96,cx+84,hy+30);g2.stroke()}});
  // flowers in hair
  [[cx+66,hy-40],[cx+74,hy-20]].forEach(([x,y])=>{g.fillStyle='#fff';for(let k=0;k<5;k++){const a=k/5*6.28;g.beginPath();g.ellipse(x+Math.cos(a)*6,y+Math.sin(a)*6,5,3,a,0,6.28);g.fill()}g.fillStyle=GOLD;g.beginPath();g.arc(x,y,3,0,6.28);g.fill()});
  return c}
