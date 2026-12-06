// ---------- reusable papercraft characters (original, drawn in code) ----------
function trident(g,x,y,s,col='#c9ccd6'){g.save();g.translate(x,y);g.scale(s,s);paper(g,gg=>{gg.beginPath();gg.rect(-5,-10,10,330)},'#8a5a2b',{rim:3});
  paper(g,gg=>{gg.beginPath();gg.moveTo(-50,-60);gg.quadraticCurveTo(-48,-10,0,-4);gg.quadraticCurveTo(48,-10,50,-60);gg.lineTo(40,-58);gg.quadraticCurveTo(36,-22,8,-20);gg.lineTo(8,-95);gg.lineTo(0,-110);gg.lineTo(-8,-95);gg.lineTo(-8,-20);gg.quadraticCurveTo(-36,-22,-40,-58);gg.closePath()},col,{rim:4});g.restore()}
function damru(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);paper(g,gg=>{gg.beginPath();gg.moveTo(-26,-30);gg.lineTo(26,-30);gg.lineTo(0,0);gg.lineTo(26,30);gg.lineTo(-26,30);gg.lineTo(0,0);gg.closePath()},'#b5602f',{rim:3});g.fillStyle='#f2c14e';g.fillRect(-6,-4,12,8);g.restore()}
function lotus(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);for(let i=-2;i<=2;i++)paper(g,gg=>{gg.beginPath();gg.ellipse(i*13,-8-Math.abs(i)*-3,11,26,i*.35,0,6.28)},'#f39bb6',{rim:3});g.restore()}
function sword(g,x,y,s,ang=-.5){g.save();g.translate(x,y);g.rotate(ang);g.scale(s,s);paper(g,gg=>{gg.beginPath();gg.moveTo(-6,0);gg.quadraticCurveTo(-14,-140,10,-250);gg.quadraticCurveTo(8,-140,8,0);gg.closePath()},'#d9dde6',{rim:3});paper(g,gg=>{gg.beginPath();gg.rect(-26,0,52,10);gg.rect(-5,10,10,40)},'#c9a227',{rim:3});g.restore()}
function spear(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);paper(g,gg=>{gg.beginPath();gg.rect(-4,-60,8,380)},'#7a5230',{rim:3});paper(g,gg=>{gg.beginPath();gg.moveTo(0,-130);gg.lineTo(16,-60);gg.lineTo(-16,-60);gg.closePath()},'#d9dde6',{rim:3});g.restore()}
function flame(g,x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);paper(g,gg=>{gg.beginPath();gg.moveTo(0,-60-6*Math.sin(t*9));gg.quadraticCurveTo(30,-20,18,10);gg.quadraticCurveTo(0,26,-18,10);gg.quadraticCurveTo(-30,-20,0,-60);gg.closePath()},'#ff9d2e',{rim:3,inner:g2=>{g2.fillStyle='#ffe066';g2.beginPath();g2.ellipse(0,0,9,18,0,0,6.28);g2.fill()}});g.restore()}
function shield(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);paper(g,gg=>{gg.beginPath();gg.arc(0,0,60,0,6.28)},'#7a4a2a',{rim:4,inner:g2=>{g2.fillStyle='#d9b45a';[[0,0],[-24,-18],[24,-18],[0,28]].forEach(([a,b])=>{g2.beginPath();g2.arc(a,b,8,0,6.28);g2.fill()})}});g.restore()}
// person(o) -> canvas 420x640, feet at bottom
function person(o={}){const [c,g]=mk(420,640);const sk=o.skin||'#d9a074',gold='#f2c14e',cx=210;
  const legs=o.legs||sk;
  if(o.back)o.back(g);
  [[160],[218]].forEach(([lx])=>{paper(g,gg=>{gg.beginPath();rrG(gg,lx,450,42,140,18)},legs,{rim:5});paper(g,gg=>{gg.beginPath();gg.ellipse(lx+21,598,32,14,0,0,6.28)},o.feet||sk,{rim:4});if(o.anklet!==false){g.fillStyle=gold;g.fillRect(lx-2,566,46,8)}});
  // torso
  paper(g,gg=>{gg.beginPath();rrG(gg,132,262,156,176,56)},o.top||sk,{rim:7,inner:g2=>{const s=g2.createLinearGradient(132,0,288,0);s.addColorStop(0,'rgba(255,255,255,.16)');s.addColorStop(1,'rgba(0,0,0,.16)');g2.fillStyle=s;g2.fillRect(0,0,420,640);if(o.topInner)o.topInner(g2)}});
  if(o.skinCape)paper(g,gg=>{gg.beginPath();gg.moveTo(132,300);gg.lineTo(288,300);gg.lineTo(300,420);gg.lineTo(120,420);gg.closePath()},o.skinCape,{rim:5,inner:g2=>{g2.fillStyle='rgba(60,30,10,.55)';for(let i=0;i<9;i++){g2.beginPath();g2.ellipse(140+i*18,320+(i%3)*30,6,14,.4,0,6.28);g2.fill()}}});
  // dhoti
  paper(g,gg=>{gg.beginPath();gg.moveTo(124,380);gg.lineTo(296,380);gg.lineTo(310,482);gg.quadraticCurveTo(210,506,110,482);gg.closePath()},o.dhoti||'#f7c331',{rim:6,inner:g2=>{g2.strokeStyle='rgba(0,0,0,.18)';g2.lineWidth=3;for(let i=0;i<5;i++){g2.beginPath();g2.moveTo(150+i*28,392);g2.lineTo(140+i*32,490);g2.stroke()}g2.fillStyle=o.sash||'#d6402e';g2.fillRect(112,374,196,22);if(o.trim){g2.fillStyle=o.trim;g2.fillRect(110,470,200,12)}}});
  // necklace
  if(o.necklace){g.save();for(let i=0;i<13;i++){const a=.35+i*(2.44/12);g.fillStyle=o.necklace==='rudraksha'?'#6b3a1e':o.necklace==='flower'?(i%2?'#ff8c1a':'#ffd23f'):(i%2?'#fff':'#e8536e');g.beginPath();g.arc(cx+Math.cos(a)*66,272+Math.sin(a)*60,o.necklace==='flower'?9:7,0,6.28);g.fill()}g.restore()}
  if(o.snake){g.save();g.strokeStyle='#3f8f5a';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(150,250);g.quadraticCurveTo(210,300,270,250);g.stroke();g.fillStyle='#3f8f5a';g.beginPath();g.ellipse(276,242,14,10,-.5,0,6.28);g.fill();g.restore()}
  // arms
  const armL=o.armL||'down',armR=o.armR||'up';
  if(armL==='down')paper(g,gg=>{gg.beginPath();rrG(gg,92,288,40,136,20)},o.sleeve||sk,{rim:5});
  else if(armL!=='none')paper(g,gg=>{gg.beginPath();gg.moveTo(158,290);gg.quadraticCurveTo(80,260,90,190);gg.lineTo(114,188);gg.quadraticCurveTo(112,240,162,262);gg.closePath()},o.sleeve||sk,{rim:5});
  if(armR==='up')paper(g,gg=>{gg.beginPath();gg.moveTo(262,290);gg.quadraticCurveTo(340,260,330,190);gg.lineTo(306,188);gg.quadraticCurveTo(308,240,258,262);gg.closePath()},o.sleeve||sk,{rim:5});
  else if(armR!=='none')paper(g,gg=>{gg.beginPath();rrG(gg,288,288,40,136,20)},o.sleeve||sk,{rim:5});
  if(o.itemL)o.itemL(g,armL==='down'?112:100,armL==='down'?430:186);
  if(o.itemR)o.itemR(g,armR==='up'?318:308,armR==='up'?186:430);
  // side heads (Brahma)
  if(o.heads==='brahma'){[[112,196,-1],[308,196,1]].forEach(([hx,hy,d])=>{paper(g,gg=>{gg.beginPath();gg.ellipse(hx,hy,58,64,0,0,6.28)},sk,{rim:5});
    paper(g,gg=>{gg.beginPath();gg.moveTo(hx-46,hy+10);gg.quadraticCurveTo(hx+d*10,hy+120,hx+46,hy+10);gg.quadraticCurveTo(hx+d*6,hy+44,hx-46,hy+10);gg.closePath()},'#f4f1ea',{rim:3});
    g.fillStyle='#fff';g.beginPath();g.ellipse(hx+d*16,hy-6,11,11,0,0,6.28);g.fill();g.fillStyle='#14223a';g.beginPath();g.arc(hx+d*20,hy-5,5.5,0,6.28);g.fill();
    g.strokeStyle='#14223a';g.lineWidth=4;g.beginPath();g.moveTo(hx+d*30,hy+2);g.lineTo(hx+d*40,hy+16);g.lineTo(hx+d*30,hy+20);g.stroke();
    paper(g,gg=>{gg.beginPath();gg.moveTo(hx-40,hy-44);gg.lineTo(hx-30,hy-92);gg.lineTo(hx,hy-66);gg.lineTo(hx+30,hy-92);gg.lineTo(hx+40,hy-44);gg.quadraticCurveTo(hx,hy-58,hx-40,hy-44);gg.closePath()},'#f2c14e',{rim:3})})}
  // head
  paper(g,gg=>{gg.beginPath();gg.arc(cx,180,80,0,6.28)},sk,{rim:7,inner:g2=>{const s=g2.createRadialGradient(cx-25,150,10,cx,180,95);s.addColorStop(0,'rgba(255,255,255,.22)');s.addColorStop(1,'rgba(0,0,0,0)');g2.fillStyle=s;g2.fillRect(100,80,220,220)}});
  // beard / moustache
  if(o.beard){paper(g,gg=>{gg.beginPath();gg.moveTo(146,214);gg.quadraticCurveTo(cx,320,274,214);gg.quadraticCurveTo(cx,262,146,214);gg.closePath()},o.beard,{rim:4});g.save();g.strokeStyle='#7a2e2e';g.lineWidth=6;g.lineCap='round';g.beginPath();g.arc(cx,214,16,.5,2.64);g.stroke();g.restore()}
  if(o.moustache){g.save();g.fillStyle=o.moustacheCol||'#1d1a24';g.beginPath();g.moveTo(cx,212);g.quadraticCurveTo(cx-40,200,cx-62,222);g.quadraticCurveTo(cx-40,214,cx,222);g.quadraticCurveTo(cx+40,214,cx+62,222);g.quadraticCurveTo(cx+40,200,cx,212);g.fill();g.restore()}
  // hair / crown
  const cr=o.crown||'none';
  if(cr==='jata'){paper(g,gg=>{gg.beginPath();gg.ellipse(cx,92,48,62,0,0,6.28)},'#2a2230',{rim:5,inner:g2=>{g2.strokeStyle='rgba(255,255,255,.18)';g2.lineWidth=3;for(let i=0;i<6;i++){g2.beginPath();g2.arc(cx,60+i*14,30-i,0,3.14);g2.stroke()}}});
    if(o.moon)paper(g,gg=>{gg.beginPath();gg.arc(cx+30,60,20,1.2,5.2);gg.arc(cx+38,60,16,5.2,1.2,true);gg.closePath()},'#fffbe6',{rim:3});
    paper(g,gg=>{gg.beginPath();gg.arc(cx,172,82,3.4,6.0);gg.quadraticCurveTo(cx,124,128,152);gg.closePath()},'#2a2230',{rim:4})}
  if(cr==='mukut'||cr==='fire'){paper(g,gg=>{gg.beginPath();gg.arc(cx,172,82,3.4,6.0);gg.quadraticCurveTo(cx,124,128,152);gg.closePath()},o.hair||'#1d1a24',{rim:4});
    paper(g,gg=>{gg.beginPath();gg.moveTo(140,132);gg.lineTo(150,60);gg.lineTo(180,96);gg.lineTo(cx,40);gg.lineTo(240,96);gg.lineTo(270,60);gg.lineTo(280,132);gg.quadraticCurveTo(cx,108,140,132);gg.closePath()},o.crownCol||gold,{rim:4,inner:g2=>{g2.fillStyle='#d6402e';g2.beginPath();g2.arc(cx,100,9,0,6.28);g2.fill();g2.fillStyle='#3f9a5a';[[166,112],[254,112]].forEach(([a,b])=>{g2.beginPath();g2.arc(a,b,6,0,6.28);g2.fill()})}});
    if(cr==='fire')for(let i=0;i<5;i++)paper(g,gg=>{const fx=150+i*30,fy=58-Math.abs(i-2)*-6;gg.beginPath();gg.moveTo(fx,fy+40);gg.quadraticCurveTo(fx-16,fy+10,fx,fy-26-(i%2)*14);gg.quadraticCurveTo(fx+16,fy+10,fx,fy+40);gg.closePath()},'#ff8c1a',{rim:2})}
  if(cr==='turban'||cr==='pagdi'){paper(g,gg=>{gg.beginPath();gg.ellipse(cx,118,92,52,0,3.14,6.28);gg.lineTo(298,130);gg.quadraticCurveTo(cx,150,122,130);gg.closePath()},o.crownCol||'#e0632e',{rim:5,inner:g2=>{g2.strokeStyle='rgba(0,0,0,.18)';g2.lineWidth=4;for(let i=0;i<4;i++){g2.beginPath();g2.ellipse(cx,128-i*14,88-i*8,30,0,3.3,6.1);g2.stroke()}}});
    if(cr==='pagdi'){g.fillStyle=gold;g.beginPath();g.arc(cx+30,92,10,0,6.28);g.fill();paper(g,gg=>{gg.beginPath();gg.moveTo(cx+30,90);gg.quadraticCurveTo(cx+60,30,cx+44,10);gg.quadraticCurveTo(cx+30,40,cx+26,88);gg.closePath()},'#fffbea',{rim:2})}}
  if(cr==='hornbill'){paper(g,gg=>{gg.beginPath();gg.ellipse(cx,124,90,26,0,3.14,6.28);gg.closePath()},'#b22d2d',{rim:4,inner:g2=>{g2.fillStyle='#f2c14e';for(let i=0;i<8;i++){g2.beginPath();g2.arc(130+i*22,118,5,0,6.28);g2.fill()}}});
    for(let i=0;i<3;i++)paper(g,gg=>{const fx=cx-30+i*30;gg.beginPath();gg.moveTo(fx,112);gg.quadraticCurveTo(fx-14+i*7,40,fx-6+i*6,-10);gg.lineTo(fx+10+i*4,-6);gg.quadraticCurveTo(fx+10,50,fx+10,112);gg.closePath()},'#f4f1ea',{rim:3,inner:g2=>{g2.fillStyle='#111';g2.fillRect(cx-60,0,140,30)}})}
  if(cr==='hair'){paper(g,gg=>{gg.beginPath();gg.arc(cx,172,82,3.3,6.1);gg.quadraticCurveTo(cx,120,126,150);gg.closePath()},o.hair||'#1d1a24',{rim:4})}
  // face
  const ey=o.eyes||'open';g.save();g.strokeStyle='#14223a';g.fillStyle='#14223a';g.lineWidth=5;g.lineCap='round';
  [[cx-30,182],[cx+30,182]].forEach(([ex,eyy])=>{if(ey==='happy'){g.beginPath();g.arc(ex,eyy,13,3.5,5.9);g.stroke()}else{g.fillStyle='#fff';g.beginPath();g.ellipse(ex,eyy,ey==='fierce'?17:14,ey==='fierce'?12:14,0,0,6.28);g.fill();g.fillStyle='#14223a';g.beginPath();g.arc(ex,eyy+1,7,0,6.28);g.fill();
    if(ey==='fierce'){g.beginPath();g.moveTo(ex-22,eyy-26+(ex<cx?-6:6));g.lineTo(ex+22,eyy-26+(ex<cx?6:-6));g.stroke()}}});
  if(!o.moustache&&!o.beard){g.beginPath();g.arc(cx,206,ey==='fierce'?14:20,.4,2.75);g.stroke()}
  else if(o.beard){g.beginPath();g.arc(cx,222,12,.3,2.8);g.stroke()}
  g.fillStyle='rgba(240,120,150,.35)';if(ey!=='fierce')[[cx-48,212],[cx+48,212]].forEach(([a,b])=>{g.beginPath();g.ellipse(a,b,12,8,0,0,6.28);g.fill()});
  if(o.tilak==='U'){g.strokeStyle='#f7c331';g.beginPath();g.moveTo(cx-8,140);g.lineTo(cx-4,160);g.moveTo(cx+8,140);g.lineTo(cx+4,160);g.stroke();g.fillStyle='#d6402e';g.beginPath();g.ellipse(cx,156,3,7,0,0,6.28);g.fill()}
  if(o.tilak==='tripundra'){g.strokeStyle='#f4efe4';g.lineWidth=4;for(let i=0;i<3;i++){g.beginPath();g.moveTo(cx-30,138+i*8);g.lineTo(cx+30,138+i*8);g.stroke()}g.fillStyle='#d6402e';g.beginPath();g.arc(cx,147,5,0,6.28);g.fill()}
  if(o.thirdEye){g.fillStyle='#d6402e';g.beginPath();g.ellipse(cx,152,5,10,0,0,6.28);g.fill()}
  g.restore();
  if(o.earrings!==false){g.fillStyle=gold;[[128,206],[292,206]].forEach(([a,b])=>{g.beginPath();g.arc(a,b,9,0,6.28);g.fill()})}
  if(o.front)o.front(g);
  return c}
// animals
function dogArt(col='#4a4048'){const [c,g]=mk(360,300);
  [[90],[130],[220],[260]].forEach(([lx])=>paper(g,gg=>{gg.beginPath();rrG(gg,lx,170,28,110,12)},col,{rim:4}));
  paper(g,gg=>{gg.beginPath();gg.ellipse(170,160,120,56,0,0,6.28)},col,{rim:6});
  paper(g,gg=>{gg.beginPath();gg.moveTo(56,140);gg.quadraticCurveTo(20,90,30,60);gg.lineTo(42,64);gg.quadraticCurveTo(40,100,70,132);gg.closePath()},col,{rim:3});
  paper(g,gg=>{gg.beginPath();gg.ellipse(290,110,48,42,0,0,6.28);gg.ellipse(330,124,30,20,0,0,6.28)},col,{rim:6});
  paper(g,gg=>{gg.beginPath();gg.moveTo(270,80);gg.lineTo(282,30);gg.lineTo(300,78);gg.closePath()},col,{rim:3});
  g.fillStyle='#fff';g.beginPath();g.arc(300,100,8,0,6.28);g.fill();g.fillStyle='#111';g.beginPath();g.arc(302,100,4,0,6.28);g.fill();g.beginPath();g.arc(356,120,6,0,6.28);g.fill();
  g.fillStyle='#d6402e';g.fillRect(230,128,60,10);return c}
function horseArt(col='#8a5a3b',saddle='#c0392b'){const [c,g]=mk(460,380);
  [[120],[160],[300],[340]].forEach(([lx])=>paper(g,gg=>{gg.beginPath();rrG(gg,lx,200,30,160,12)},col,{rim:4}));
  paper(g,gg=>{gg.beginPath();gg.ellipse(230,190,150,64,0,0,6.28)},col,{rim:6});
  paper(g,gg=>{gg.beginPath();gg.moveTo(340,170);gg.quadraticCurveTo(380,90,400,60);gg.lineTo(450,96);gg.lineTo(440,120);gg.lineTo(404,110);gg.quadraticCurveTo(390,170,370,200);gg.closePath()},col,{rim:5});
  paper(g,gg=>{gg.beginPath();gg.moveTo(380,70);gg.quadraticCurveTo(350,110,340,170);gg.lineTo(330,160);gg.quadraticCurveTo(340,100,372,62);gg.closePath()},'#2a1d14',{rim:3});
  paper(g,gg=>{gg.beginPath();gg.moveTo(84,170);gg.quadraticCurveTo(40,220,60,300);gg.lineTo(76,296);gg.quadraticCurveTo(66,230,100,186);gg.closePath()},'#2a1d14',{rim:3});
  paper(g,gg=>{gg.beginPath();rrG(gg,170,120,120,70,20)},saddle,{rim:4,inner:g2=>{g2.fillStyle='#f2c14e';g2.fillRect(170,176,120,10)}});
  g.fillStyle='#111';g.beginPath();g.arc(418,86,5,0,6.28);g.fill();return c}
function hornbillArt(o={}){const [c,g]=mk(520,360);const body=o.body||'#2b2a30',wing=o.wing||'#1d1c22';
  paper(g,gg=>{gg.beginPath();gg.moveTo(60,200);gg.lineTo(0,330);gg.lineTo(40,336);gg.lineTo(110,220);gg.closePath()},'#f4f1ea',{rim:4,inner:g2=>{g2.fillStyle='#111';g2.fillRect(0,250,200,26)}});
  paper(g,gg=>{gg.beginPath();gg.ellipse(200,190,130,72,-.1,0,6.28)},body,{rim:6});
  paper(g,gg=>{gg.beginPath();gg.ellipse(190,186,104,50,-.15,0,6.28)},wing,{rim:4,inner:g2=>{g2.fillStyle='#f4f1ea';g2.fillRect(90,200,220,16)}});
  paper(g,gg=>{gg.beginPath();gg.ellipse(320,140,60,56,0,0,6.28)},o.head||'#f1e6c8',{rim:5});
  paper(g,gg=>{gg.beginPath();gg.moveTo(356,120);gg.quadraticCurveTo(470,120,510,200);gg.quadraticCurveTo(440,160,360,164);gg.closePath()},'#f2c14e',{rim:4});
  paper(g,gg=>{gg.beginPath();gg.moveTo(330,96);gg.quadraticCurveTo(420,70,460,120);gg.quadraticCurveTo(400,104,350,118);gg.closePath()},'#f39a2a',{rim:3});
  g.fillStyle='#c0392b';g.beginPath();g.arc(334,132,11,0,6.28);g.fill();g.fillStyle='#111';g.beginPath();g.arc(336,132,5,0,6.28);g.fill();
  paper(g,gg=>{gg.beginPath();rrG(gg,170,250,16,70,6);rrG(gg,214,250,16,70,6)},'#5a5a60',{rim:3});return c}
function snakeArt(){const [c,g]=mk(420,200);g.save();g.lineCap='round';g.strokeStyle='#f4f1ea';g.lineWidth=40;g.beginPath();g.moveTo(20,150);g.bezierCurveTo(120,60,200,200,300,110);g.quadraticCurveTo(340,80,370,90);g.stroke();g.strokeStyle='#3f8f5a';g.lineWidth=28;g.stroke();
  g.strokeStyle='#2c6b40';g.lineWidth=6;g.setLineDash([10,14]);g.stroke();g.restore();g.fillStyle='#3f8f5a';g.beginPath();g.ellipse(380,88,30,20,-.2,0,6.28);g.fill();g.fillStyle='#111';g.beginPath();g.arc(388,80,4,0,6.28);g.fill();
  g.strokeStyle='#d6402e';g.lineWidth=3;g.beginPath();g.moveTo(408,92);g.lineTo(424,96);g.stroke();return c}
function treeArt(o={}){const [c,g]=mk(o.w||500,o.h||900);const W2=o.w||500,H2=o.h||900;
  paper(g,gg=>{gg.beginPath();gg.moveTo(W2/2-60,H2);gg.quadraticCurveTo(W2/2-40,H2*.55,W2/2-30,H2*.32);gg.lineTo(W2/2+30,H2*.32);gg.quadraticCurveTo(W2/2+40,H2*.55,W2/2+60,H2);gg.closePath()},o.bark||'#7a5a3e',{rim:6,inner:g2=>{g2.strokeStyle='rgba(40,25,15,.35)';g2.lineWidth=4;for(let i=0;i<9;i++){g2.beginPath();g2.moveTo(W2/2-40+i*10,H2*.35);g2.lineTo(W2/2-50+i*12,H2);g2.stroke()}}});
  for(let i=0;i<9;i++){const a=i/9*6.28,r=W2*.33;paper(g,gg=>{gg.beginPath();gg.ellipse(W2/2+Math.cos(a)*r*.8,H2*.22+Math.sin(a)*r*.45,W2*.22,W2*.16,0,0,6.28)},['#3f7f4a','#4f8f55','#2f6f40'][i%3],{rim:4})}
  if(o.hole){const hx=W2/2,hy=H2*.52;paper(g,gg=>{gg.beginPath();gg.ellipse(hx,hy,52,70,0,0,6.28)},'#3a2a1c',{rim:0});o.holeDraw&&o.holeDraw(g,hx,hy)}
  return c}
