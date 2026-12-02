// ---------- editorial papercraft adults (proper proportions, detailed faces; not chibi) ----------
// every figure: canvas 420x1000, feet at bottom (y≈985), head ~1/7.5 of height
function sp(g,path,fill,o={}){g.save();g.lineJoin='round';g.lineCap='round';if(o.rim!==0){path(g);g.lineWidth=(o.rim??5)*2;g.strokeStyle=o.rimCol||'#f6f1e7';g.stroke()}
  path(g);g.fillStyle=fill;g.fill();if(o.shade){g.save();path(g);g.clip();o.shade(g);g.restore()}path(g);g.lineWidth=o.lw??1.8;g.strokeStyle=o.line||'rgba(40,25,20,.45)';g.stroke();g.restore()}
function shadeLR(g,x0,x1,y0,y1,a=.18){const s=g.createLinearGradient(x0,0,x1,0);s.addColorStop(0,`rgba(255,255,255,${a*.6})`);s.addColorStop(.55,'rgba(0,0,0,0)');s.addColorStop(1,`rgba(0,0,0,${a})`);g.fillStyle=s;g.fillRect(x0,y0,x1-x0,y1-y0)}
function folds(g,lines,col='rgba(0,0,0,.14)',w=3){g.save();g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';lines.forEach(([a,b,c,d,e,f])=>{g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(c,d,e,f);g.stroke()});g.restore()}
// detailed face. cx,cy = centre of head; o: skin, age, expr ('calm','worried','smile','stern'), glasses, female
function face(g,cx,cy,o={}){const sk=o.skin||'#c68a5e',dk=o.skinDark||'#a8704a',fem=!!o.female,old=!!o.old;
  // ears
  [[-1],[1]].forEach(([d])=>sp(g,gg=>{gg.beginPath();gg.ellipse(cx+d*52,cy+6,10,17,0,0,6.28)},dk,{rim:3}));
  // head + jaw
  sp(g,gg=>{gg.beginPath();gg.moveTo(cx-50,cy-20);gg.bezierCurveTo(cx-52,cy-80,cx+52,cy-80,cx+50,cy-20);gg.bezierCurveTo(cx+52,cy+22,cx+36,cy+58,cx,cy+66);gg.bezierCurveTo(cx-36,cy+58,cx-52,cy+22,cx-50,cy-20);gg.closePath()},sk,{rim:5,shade:g2=>{shadeLR(g2,cx-55,cx+55,cy-80,cy+70,.2);g2.fillStyle='rgba(120,60,40,.10)';g2.beginPath();g2.ellipse(cx-26,cy+22,12,8,0,0,6.28);g2.ellipse(cx+26,cy+22,12,8,0,0,6.28);g2.fill()}});
  if(old){g.save();g.strokeStyle='rgba(90,50,30,.35)';g.lineWidth=1.6;[[cx-30,cy+36,cx-22,cy+46],[cx+30,cy+36,cx+22,cy+46],[cx-20,cy-38,cx+20,cy-38]].forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c)/2,(b+d)/2-4,c,d);g.stroke()});g.restore()}
  // eyes
  const ex=21,ey=cy-2,ew=o.expr==='worried'?12:13;
  [[-1],[1]].forEach(([d])=>{const x0=cx+d*ex;g.save();g.beginPath();g.moveTo(x0-ew,ey);g.quadraticCurveTo(x0,ey-9,x0+ew,ey);g.quadraticCurveTo(x0,ey+6,x0-ew,ey);g.closePath();g.fillStyle='#fbf8f2';g.fill();g.clip();
    const lk=(o.look||0)*3;g.fillStyle=o.eyeCol||'#4a2e1e';g.beginPath();g.arc(x0+lk,ey-1,5.6,0,6.28);g.fill();g.fillStyle='#120b08';g.beginPath();g.arc(x0+lk,ey-1,2.6,0,6.28);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x0+lk+1.8,ey-3,1.4,0,6.28);g.fill();g.restore();
    g.save();g.strokeStyle='#2a1810';g.lineWidth=2.6;g.beginPath();g.moveTo(x0-ew-1,ey+1);g.quadraticCurveTo(x0,ey-10,x0+ew+1,ey);g.stroke();if(fem){g.lineWidth=2;g.beginPath();g.moveTo(x0+d*ew,ey-1);g.lineTo(x0+d*(ew+4),ey-4);g.stroke()}
    g.strokeStyle='rgba(60,30,20,.3)';g.lineWidth=1.3;g.beginPath();g.moveTo(x0-ew+2,ey+5);g.quadraticCurveTo(x0,ey+9,x0+ew-2,ey+5);g.stroke();g.restore();
    // brows
    const bt=o.expr==='worried'?(d<0?6:-6)*-1:o.expr==='stern'?(d<0?-5:5)*-1:0;g.save();g.fillStyle=o.brow||'#2a1810';g.beginPath();const by=ey-16;g.moveTo(x0-14,by+2+(d<0?bt*.5:-bt*.5));g.quadraticCurveTo(x0,by-5,x0+14,by+2+(d<0?-bt*.5:bt*.5));g.lineTo(x0+14,by+5+(d<0?-bt*.5:bt*.5));g.quadraticCurveTo(x0,by-1,x0-14,by+5+(d<0?bt*.5:-bt*.5));g.closePath();g.fill();g.restore()});
  // nose
  g.save();g.strokeStyle='rgba(90,45,25,.55)';g.lineWidth=2;g.beginPath();g.moveTo(cx+3,ey+4);g.quadraticCurveTo(cx+8,ey+20,cx+5,ey+26);g.quadraticCurveTo(cx,ey+29,cx-6,ey+26);g.stroke();
  g.fillStyle='rgba(90,45,25,.35)';g.beginPath();g.ellipse(cx-5,ey+26,3,1.6,0,0,6.28);g.ellipse(cx+5,ey+26,3,1.6,0,0,6.28);g.fill();g.restore();
  // mouth
  const my=cy+40,lip=fem?(o.lip||'#b5525a'):'#9a5a48';g.save();
  if(o.expr==='smile'){g.fillStyle=lip;g.beginPath();g.moveTo(cx-16,my-2);g.quadraticCurveTo(cx,my+12,cx+16,my-2);g.quadraticCurveTo(cx,my+4,cx-16,my-2);g.fill();g.strokeStyle='#5a2a20';g.lineWidth=2;g.beginPath();g.moveTo(cx-16,my-2);g.quadraticCurveTo(cx,my+6,cx+16,my-2);g.stroke()}
  else if(o.expr==='worried'){g.fillStyle=lip;g.beginPath();g.moveTo(cx-12,my+2);g.quadraticCurveTo(cx,my-5,cx+12,my+2);g.quadraticCurveTo(cx,my+5,cx-12,my+2);g.fill();g.strokeStyle='#5a2a20';g.lineWidth=2;g.beginPath();g.moveTo(cx-12,my+2);g.quadraticCurveTo(cx,my-3,cx+12,my+2);g.stroke()}
  else{g.fillStyle=lip;g.beginPath();g.moveTo(cx-14,my);g.quadraticCurveTo(cx-5,my-5,cx,my-3);g.quadraticCurveTo(cx+5,my-5,cx+14,my);g.quadraticCurveTo(cx,my+7,cx-14,my);g.fill();g.strokeStyle='#5a2a20';g.lineWidth=1.8;g.beginPath();g.moveTo(cx-14,my);g.lineTo(cx+14,my);g.stroke()}
  g.restore();
  if(o.glasses){g.save();g.strokeStyle=o.glassCol||'#3a2a22';g.lineWidth=3;[[-1],[1]].forEach(([d])=>{g.beginPath();g.ellipse(cx+d*ex,ey,17,13,0,0,6.28);g.stroke()});g.beginPath();g.moveTo(cx-4,ey-2);g.quadraticCurveTo(cx,ey-5,cx+4,ey-2);g.stroke();
    g.beginPath();g.moveTo(cx-38,ey-2);g.lineTo(cx-52,ey-6);g.moveTo(cx+38,ey-2);g.lineTo(cx+52,ey-6);g.stroke();if(o.glare!==false){g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2.5;[[-1],[1]].forEach(([d])=>{g.beginPath();g.moveTo(cx+d*ex-8,ey-6);g.lineTo(cx+d*ex-2,ey-10);g.stroke()})}g.restore()}
}
function hand(g,x,y,s,ang,sk,o={}){g.save();g.translate(x,y);g.rotate(ang);g.scale(s,s);sp(g,gg=>{gg.beginPath();gg.moveTo(-9,-4);gg.quadraticCurveTo(-13,14,-8,26);gg.quadraticCurveTo(0,32,9,26);gg.quadraticCurveTo(13,14,9,-4);gg.closePath()},sk,{rim:3});
  sp(g,gg=>{gg.beginPath();gg.ellipse(-11,10,4,9,-.5,0,6.28)},sk,{rim:2});g.restore()}
// generic adult builder
function adult(o){const [c,g]=mk(420,1000);const cx=210,sk=o.skin||'#c68a5e',dk=o.skinDark||'#a8704a';
  const top=o.top||'#3a5f8a',bot=o.bottom||'#2e3440',shoe=o.shoe||'#3a2a22';
  if(o.back)o.back(g,cx,sk);
  // legs / lower garment
  if(o.saree){sp(g,gg=>{gg.beginPath();gg.moveTo(cx-78,520);gg.quadraticCurveTo(cx-100,760,cx-92,960);gg.lineTo(cx+92,960);gg.quadraticCurveTo(cx+100,760,cx+78,520);gg.closePath()},o.saree,{rim:6,shade:g2=>{shadeLR(g2,cx-100,cx+100,520,960,.22);folds(g2,[[cx-30,560,cx-40,760,cx-34,950],[cx,580,cx+6,760,cx-4,955],[cx+34,560,cx+44,760,cx+40,950],[cx-60,600,cx-70,780,cx-64,950]]);g2.fillStyle=o.border||'#e0b040';g2.fillRect(cx-100,925,200,24);g2.fillStyle='rgba(0,0,0,.15)';g2.fillRect(cx-100,947,200,4)}})}
  else{[[-1],[1]].forEach(([d])=>sp(g,gg=>{gg.beginPath();gg.moveTo(cx+d*6,520);gg.lineTo(cx+d*70,520);gg.quadraticCurveTo(cx+d*66,740,cx+d*58,955);gg.lineTo(cx+d*14,955);gg.quadraticCurveTo(cx+d*10,740,cx+d*6,520);gg.closePath()},bot,{rim:5,shade:g2=>{shadeLR(g2,cx-80,cx+80,520,960,.22);folds(g2,[[cx+d*40,620,cx+d*36,700,cx+d*42,780]])}}))}
  [[-1],[1]].forEach(([d])=>sp(g,gg=>{gg.beginPath();gg.moveTo(cx+d*14,948);gg.lineTo(cx+d*58,948);gg.quadraticCurveTo(cx+d*80,960,cx+d*80,980);gg.lineTo(cx+d*12,982);gg.closePath()},shoe,{rim:4}));
  // torso
  const sw=o.female?74:84;
  sp(g,gg=>{gg.beginPath();gg.moveTo(cx-24,198);gg.quadraticCurveTo(cx-sw-6,206,cx-sw,240);gg.quadraticCurveTo(cx-sw+4,400,cx-(o.female?62:66),540);gg.lineTo(cx+(o.female?62:66),540);gg.quadraticCurveTo(cx+sw-4,400,cx+sw,240);gg.quadraticCurveTo(cx+sw+6,206,cx+24,198);gg.closePath()},top,{rim:6,shade:g2=>{shadeLR(g2,cx-90,cx+90,190,560,.25);if(o.topDeco)o.topDeco(g2,cx);folds(g2,[[cx-30,300,cx-24,400,cx-34,520],[cx+28,320,cx+22,420,cx+30,520]])}});
  // neck
  sp(g,gg=>{gg.beginPath();gg.moveTo(cx-17,150);gg.lineTo(cx-19,205);gg.quadraticCurveTo(cx,218,cx+19,205);gg.lineTo(cx+17,150);gg.closePath()},sk,{rim:3,shade:g2=>{g2.fillStyle='rgba(80,40,20,.25)';g2.fillRect(cx-20,150,40,22)}});
  if(o.collar)o.collar(g,cx);
  if(o.pallu)sp(g,gg=>{gg.beginPath();gg.moveTo(cx+sw-4,210);gg.quadraticCurveTo(cx+10,250,cx-sw+10,470);gg.lineTo(cx-sw+40,500);gg.quadraticCurveTo(cx+30,300,cx+sw+6,250);gg.closePath()},o.saree,{rim:4,shade:g2=>{g2.fillStyle=o.border||'#e0b040';g2.beginPath();g2.moveTo(cx+sw-4,214);g2.quadraticCurveTo(cx+10,254,cx-sw+12,474);g2.lineTo(cx-sw+20,480);g2.quadraticCurveTo(cx+16,262,cx+sw,222);g2.closePath();g2.fill()}});
  // arms (pose: 'down','phone','up','hold')
  const sleeve=o.sleeve||top,arm=(d,pose)=>{const sx=cx+d*(sw-18),sy=232;let ex,ey,hx,hy;
    if(pose==='down'){ex=sx+d*16;ey=sy+150;hx=sx+d*12;hy=sy+280}else if(pose==='phone'){ex=sx+d*12;ey=sy+160;hx=cx+d*26;hy=sy+112}else if(pose==='up'){ex=sx+d*44;ey=sy+90;hx=sx+d*34;hy=sy-30}else if(pose==='wave'){ex=sx+d*50;ey=sy+110;hx=sx+d*70;hy=sy-10}else{ex=sx+d*12;ey=sy+150;hx=cx+d*44;hy=sy+190}
    const stroke=(pts,w,col)=>{g.save();g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.strokeStyle='#f6f1e7';g.lineWidth=w+10;g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke();g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=w*.35;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0]+d*w*.25,p[1]):g.moveTo(p[0]+d*w*.25,p[1]));g.stroke();g.restore()};
    const fx=ex+(hx-ex)*.82,fy=ey+(hy-ey)*.82;
    if(o.shortSleeve){stroke([[sx,sy],[sx+(ex-sx)*.5,sy+(ey-sy)*.5]],40,sleeve);stroke([[sx+(ex-sx)*.5,sy+(ey-sy)*.5],[ex,ey],[fx,fy]],26,sk)}else{stroke([[sx,sy],[ex,ey],[fx,fy]],36,sleeve);if(o.cuff){g.save();g.lineCap='butt';g.strokeStyle=o.cuff;g.lineWidth=36;g.beginPath();g.moveTo(fx-(hx-ex)*.06,fy-(hy-ey)*.06);g.lineTo(fx,fy);g.stroke();g.restore()}}
    hand(g,hx,hy,1.05,Math.atan2(hy-ey,hx-ex)-1.5708,sk);return [hx,hy]};
  const hL=arm(-1,o.armL||'down');
  if(o.mid)o.mid(g,cx);
  const hR=arm(1,o.armR||'down');
  // head
  const hy0=95;if(o.hairBack)o.hairBack(g,cx,hy0);
  face(g,cx,hy0,o);
  if(o.hair)o.hair(g,cx,hy0);
  if(o.front)o.front(g,cx,hL,hR);
  g.save();g.globalCompositeOperation='source-atop';fibre(g,420,1000,700,.05);g.restore();
  return c}
// hair styles
const HAIR={
  bun:(col)=>(g,cx,y)=>{sp(g,gg=>{gg.beginPath();gg.ellipse(cx,y-62,30,24,0,0,6.28)},col,{rim:4});sp(g,gg=>{gg.beginPath();gg.moveTo(cx-52,y-14);gg.bezierCurveTo(cx-58,y-86,cx+58,y-86,cx+52,y-14);gg.quadraticCurveTo(cx+40,y-50,cx,y-52);gg.quadraticCurveTo(cx-40,y-50,cx-52,y-14);gg.closePath()},col,{rim:4,shade:g2=>{g2.strokeStyle='rgba(255,255,255,.35)';g2.lineWidth=1.5;for(let i=0;i<7;i++){g2.beginPath();g2.moveTo(cx-40+i*13,y-30);g2.quadraticCurveTo(cx-30+i*10,y-66,cx,y-70);g2.stroke()}}});g.fillStyle='#b5303a';g.beginPath();g.arc(cx,y-30,3.5,0,6.28);g.fill()},
  short:(col)=>(g,cx,y)=>sp(g,gg=>{gg.beginPath();gg.moveTo(cx-52,y-6);gg.bezierCurveTo(cx-62,y-92,cx+58,y-100,cx+53,y-8);gg.quadraticCurveTo(cx+44,y-46,cx+10,y-50);gg.quadraticCurveTo(cx-20,y-36,cx-40,y-44);gg.quadraticCurveTo(cx-48,y-30,cx-52,y-6);gg.closePath()},col,{rim:4,shade:g2=>{g2.strokeStyle='rgba(255,255,255,.22)';g2.lineWidth=2;for(let i=0;i<6;i++){g2.beginPath();g2.moveTo(cx-36+i*14,y-48);g2.quadraticCurveTo(cx-20+i*12,y-80,cx+10,y-86);g2.stroke()}}}),
  tied:(col)=>(g,cx,y)=>{sp(g,gg=>{gg.beginPath();gg.moveTo(cx-52,y-4);gg.bezierCurveTo(cx-60,y-90,cx+60,y-90,cx+52,y-4);gg.quadraticCurveTo(cx+44,y-50,cx,y-56);gg.quadraticCurveTo(cx-44,y-50,cx-52,y-4);gg.closePath()},col,{rim:4})},
};
// android (adult proportions, not cute): panels + visor face
function android(o){const [c,g]=mk(420,1000);const cx=210,b=o.body||'#e9eef2',p=o.panel||'#2a9d8f',vis=o.visor||'#5ef0d8';
  [[-1],[1]].forEach(([d])=>{sp(g,gg=>{gg.beginPath();gg.moveTo(cx+d*8,520);gg.lineTo(cx+d*66,520);gg.lineTo(cx+d*58,950);gg.lineTo(cx+d*16,950);gg.closePath()},b,{rim:5,shade:g2=>{shadeLR(g2,cx-80,cx+80,520,960,.25);g2.fillStyle=p;g2.fillRect(cx+d*20-(d<0?20:0),700,24,8)}});sp(g,gg=>{gg.beginPath();gg.moveTo(cx+d*14,945);gg.lineTo(cx+d*64,945);gg.lineTo(cx+d*76,982);gg.lineTo(cx+d*10,982);gg.closePath()},'#59646e',{rim:4})});
  sp(g,gg=>{gg.beginPath();gg.moveTo(cx-30,196);gg.lineTo(cx-84,226);gg.lineTo(cx-70,540);gg.lineTo(cx+70,540);gg.lineTo(cx+84,226);gg.lineTo(cx+30,196);gg.closePath()},b,{rim:6,shade:g2=>{shadeLR(g2,cx-90,cx+90,190,560,.28);g2.strokeStyle='rgba(40,60,70,.35)';g2.lineWidth=2.5;g2.beginPath();g2.moveTo(cx,230);g2.lineTo(cx,530);g2.moveTo(cx-60,360);g2.lineTo(cx+60,360);g2.stroke();g2.fillStyle=p;g2.beginPath();g2.arc(cx,290,20,0,6.28);g2.fill();g2.fillStyle=vis;g2.beginPath();g2.arc(cx,290,9,0,6.28);g2.fill()}});
  sp(g,gg=>{gg.beginPath();gg.rect(cx-14,150,28,52)},'#7a8792',{rim:3});
  const lim=(x1,y1,x2,y2,w,col)=>sp(g,gg=>{const a=Math.atan2(y2-y1,x2-x1)+1.5708;gg.beginPath();gg.moveTo(x1+Math.cos(a)*w,y1+Math.sin(a)*w);gg.lineTo(x2+Math.cos(a)*w,y2+Math.sin(a)*w);gg.lineTo(x2-Math.cos(a)*w,y2-Math.sin(a)*w);gg.lineTo(x1-Math.cos(a)*w,y1-Math.sin(a)*w);gg.closePath()},col,{rim:4});
  const arm=(d,pose)=>{const sx=cx+d*70,sy=240;const ex=sx+d*(pose==='up'?44:16),ey=sy+(pose==='up'?80:150),hx=pose==='up'?sx+d*34:pose==='hold'?cx+d*70:sx+d*12,hy=pose==='up'?sy-30:pose==='hold'?sy+180:sy+280;
    g.save();g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.lineTo(hx,hy);g.strokeStyle='#f6f1e7';g.lineWidth=44;g.stroke();g.strokeStyle=b;g.lineWidth=34;g.stroke();g.strokeStyle='rgba(0,0,0,.15)';g.lineWidth=10;g.beginPath();g.moveTo(sx+d*9,sy);g.lineTo(ex+d*9,ey);g.lineTo(hx+d*9,hy);g.stroke();g.restore();
    g.fillStyle='#59646e';g.beginPath();g.arc(ex,ey,9,0,6.28);g.fill();sp(g,gg=>{gg.beginPath();gg.arc(hx,hy,17,0,6.28)},'#59646e',{rim:3});return [hx,hy]};
  const hL=arm(-1,o.armL||'down'),hR=arm(1,o.armR||'down');
  // head: elongated, visor band (no cute big eyes)
  sp(g,gg=>{gg.beginPath();gg.moveTo(cx-46,40);gg.quadraticCurveTo(cx,0,cx+46,40);gg.lineTo(cx+44,130);gg.quadraticCurveTo(cx,166,cx-44,130);gg.closePath()},b,{rim:6,shade:g2=>{shadeLR(g2,cx-50,cx+50,0,170,.28);g2.fillStyle='#1d2a33';g2.beginPath();g2.moveTo(cx-44,70);g2.lineTo(cx+44,70);g2.lineTo(cx+42,98);g2.lineTo(cx-42,98);g2.closePath();g2.fill();
    const gl=g2.createLinearGradient(cx-40,0,cx+40,0);gl.addColorStop(0,'rgba(0,0,0,0)');gl.addColorStop(.5,vis);gl.addColorStop(1,'rgba(0,0,0,0)');g2.fillStyle=gl;g2.fillRect(cx-40,78,80,10);
    g2.strokeStyle='rgba(40,60,70,.4)';g2.lineWidth=2;g2.beginPath();g2.moveTo(cx-20,126);g2.lineTo(cx+20,126);g2.moveTo(cx,30);g2.lineTo(cx,64);g2.stroke()}});
  sp(g,gg=>{gg.beginPath();gg.rect(cx-52,74,8,22);gg.rect(cx+44,74,8,22)},p,{rim:2});
  if(o.front)o.front(g,cx,hL,hR);
  return c}
