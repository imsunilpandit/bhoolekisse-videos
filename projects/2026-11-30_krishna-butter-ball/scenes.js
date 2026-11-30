// Krishna's Butter Ball — recipe "sunset granite": all art drawn in code (no images). Hook-first edit (30 Nov retention rules):
// frame 0 fully built + moving, 3 shocks before place name, sepia 1908 flashback, notebook-graph explainer, erosion time-lapse.
const ASSETS=[];
KEYW=['ढाई','टन','ढलान','बारह','इंच','उन्नीस','आठ','सात','हाथी','हिला','महाबलीपुरम','माखन','गेंद!','छह','चार','फ़ुट','लुढ़कता','सब्सक्राइब','वज़न','राज़','गुरुत्व','केंद्र!','घर्षण','ब्रेक','लाखों','यहीं','कृष्ण"'];
const RAAZ=P[21],OUTRO=P[31];
WAVECOLS=['#7a5a44','#9c7d63','#c9ab8c','#efd9b8'];
// ---------- procedural paper art ----------
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')]}
function speck(g,n,cols,x0,y0,w,h,rmax,a=.55,seed=1){for(let i=0;i<n;i++){g.globalAlpha=a*(.4+.6*hash(seed+i*3.3));g.fillStyle=cols[i%cols.length];const r=.6+hash(seed+i*1.7)*rmax;g.beginPath();g.arc(x0+hash(seed+i*.91)*w,y0+hash(seed+i*2.13)*h,r,0,6.28);g.fill()}g.globalAlpha=1}
function fibre(g,w,h,n,a=.08,seed=9){g.save();g.globalAlpha=a;g.strokeStyle='#fff';g.lineWidth=1;for(let i=0;i<n;i++){const px=hash(seed+i)*w,py=hash(seed+i*1.3)*h,an=hash(seed+i*2.7)*6.28,l=6+hash(i)*16;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(an)*l,py+Math.sin(an)*l);g.stroke()}g.restore()}
function paper(g,path,fill,o={}){const rim=o.rim??9;g.save();g.lineJoin='round';
  if(rim){path(g);g.lineWidth=rim*2;g.strokeStyle=o.rimCol||'#fbf4e4';g.stroke()}
  path(g);g.fillStyle=fill;g.fill();g.save();path(g);g.clip();if(o.inner)o.inner(g);g.restore();
  path(g);g.lineWidth=2.5;g.strokeStyle='rgba(60,40,25,.35)';g.stroke();g.restore()}
function ballPath(cx,cy,rx,ry){return g=>{g.beginPath();for(let i=0;i<=72;i++){const a=i/72*6.283;let r=1+.03*Math.sin(a*3+1)+.02*Math.sin(a*5);let yy=Math.sin(a)*ry*r;if(yy>ry*.86)yy=ry*.86+(yy-ry*.86)*.25;const px=cx+Math.cos(a)*rx*r,py=cy+yy;i?g.lineTo(px,py):g.moveTo(px,py)}g.closePath()}}
function drawBall(g,cx,cy,rx,ry){paper(g,ballPath(cx,cy,rx,ry),'#9c7d63',{rim:10,inner:g2=>{
    const gr=g2.createRadialGradient(cx-rx*.4,cy-ry*.45,rx*.1,cx,cy,rx*1.15);gr.addColorStop(0,'#d8bb98');gr.addColorStop(.55,'#9c7d63');gr.addColorStop(1,'#5a4232');g2.fillStyle=gr;g2.fillRect(cx-rx*1.2,cy-ry*1.2,rx*2.4,ry*2.4);
    speck(g2,1400,['#3b2c22','#efe0cc','#b98a72','#2a2018'],cx-rx,cy-ry,rx*2,ry*2,2.6,.5,11);
    g2.strokeStyle='rgba(60,40,28,.16)';g2.lineWidth=4;for(let i=0;i<3;i++){const sx=cx-rx*.45+i*rx*.42;g2.beginPath();g2.moveTo(sx,cy-ry*.2+hash(i)*40);g2.bezierCurveTo(sx+10,cy+ry*.2,sx-8,cy+ry*.5,sx+6,cy+ry*.9);g2.stroke()}
    g2.strokeStyle='rgba(255,240,215,.35)';g2.lineWidth=10;g2.beginPath();g2.arc(cx,cy,rx*.82,3.6,4.6);g2.stroke();fibre(g2,cx+rx*2,cy+ry*2,300,.07)}})}
const SLOPE=x0=>430+330*Math.pow(x0/1000,1.08); // rock canvas slope top
let IMG={};
function makeArt(){
  // ---- background: sunset sky, paper sun, sea, sand ----
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1300);sk.addColorStop(0,'#f58f5a');sk.addColorStop(.45,'#ffc27a');sk.addColorStop(1,'#ffe7bf');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    paper(g,gg=>{gg.beginPath();gg.arc(760,520,120,0,6.28)},'#ffe18a',{rim:8,rimCol:'#fff3cf'});
    [[200,330,1],[640,250,.8],[880,420,.7]].forEach(([cx,cy,s],i)=>paper(g,gg=>{gg.beginPath();gg.ellipse(cx,cy,110*s,40*s,0,0,6.28);gg.ellipse(cx-60*s,cy+8*s,70*s,30*s,0,0,6.28);gg.ellipse(cx+70*s,cy+6*s,80*s,32*s,0,0,6.28)},'#fff4e2',{rim:5}));
    g.fillStyle='#3f9aa6';g.fillRect(0,1150,1080,140);g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<14;i++){g.fillRect(hash(i)*1000,1170+hash(i+3)*100,60+hash(i+5)*90,5)}
    const sd=g.createLinearGradient(0,1280,0,1920);sd.addColorStop(0,'#e3c79c');sd.addColorStop(1,'#c9a676');g.fillStyle=sd;g.fillRect(0,1280,1080,640);speck(g,2600,['#9c7d55','#fff3dc','#b48c5c'],0,1280,1080,640,2.2,.45,5);fibre(g,1080,1920,1500,.06);IMG.bg=c}
  // ---- far strip: palms + shore-temple-like towers ----
  {const [c,g]=mk(1400,420);const col='#6f8f86';
    const tower=(cx,base,w,h)=>paper(g,gg=>{gg.beginPath();gg.moveTo(cx-w/2,base);for(let k=0;k<5;k++){const y1=base-h*(k+1)/5,w1=w*(1-(k+1)*.16);gg.lineTo(cx-w1/2-6,y1+8);gg.lineTo(cx-w1/2,y1)}gg.lineTo(cx,base-h-30);for(let k=4;k>=0;k--){const y1=base-h*(k+1)/5,w1=w*(1-(k+1)*.16);gg.lineTo(cx+w1/2,y1);gg.lineTo(cx+w1/2+6,y1+8)}gg.lineTo(cx+w/2,base);gg.closePath()},col,{rim:6});
    tower(1050,420,190,250);tower(1210,420,130,170);
    const palm=(px,h,lean)=>{paper(g,gg=>{gg.beginPath();gg.moveTo(px-7,420);gg.quadraticCurveTo(px+lean*.5,420-h*.5,px+lean,420-h);gg.lineTo(px+lean+8,420-h);gg.quadraticCurveTo(px+lean*.5+10,420-h*.5,px+7,420);gg.closePath()},'#7b6a4f',{rim:4});
      for(let k=0;k<6;k++){const a=-2.9+k*.55;paper(g,gg=>{gg.beginPath();const tx=px+lean+4,ty=420-h;gg.moveTo(tx,ty);gg.quadraticCurveTo(tx+Math.cos(a)*60,ty+Math.sin(a)*60-25,tx+Math.cos(a)*110,ty+Math.sin(a)*110+20);gg.quadraticCurveTo(tx+Math.cos(a)*50,ty+Math.sin(a)*50,tx,ty+4);gg.closePath()},'#4f8a5c',{rim:3})}};
    [[60,260,20],[180,200,-15],[320,300,25],[470,230,-10],[620,280,18],[820,210,-20],[1340,240,15]].forEach(p=>palm(...p));IMG.far=c}
  // ---- ball alone ----
  {const [c,g]=mk(560,540);drawBall(g,280,265,245,235);IMG.ball=c}
  // ---- hero: granite slope + ball ----
  {const [c,g]=mk(1000,1000);const sp=gg=>{gg.beginPath();gg.moveTo(0,1000);gg.lineTo(0,SLOPE(0));for(let i=0;i<=40;i++){const xx=i*25;gg.lineTo(xx,SLOPE(xx)+Math.sin(i*1.7)*4)}gg.lineTo(1000,1000);gg.closePath()};
    paper(g,sp,'#b3a18a',{rim:10,inner:g2=>{const gr=g2.createLinearGradient(0,400,0,1000);gr.addColorStop(0,'#cbb9a0');gr.addColorStop(1,'#8f7d68');g2.fillStyle=gr;g2.fillRect(0,0,1000,1000);
      speck(g2,3000,['#5a4a3c','#efe4d2','#a08070'],0,380,1000,620,2.4,.45,21);g2.strokeStyle='rgba(70,55,40,.35)';g2.lineWidth=4;
      for(let k=0;k<5;k++){g2.beginPath();for(let i=0;i<=20;i++){const xx=i*50;const yy=SLOPE(xx)+70+k*95+Math.sin(i*.9+k)*10;i?g2.lineTo(xx,yy):g2.moveTo(xx,yy)}g2.stroke()}
      g2.lineWidth=3;for(let k=0;k<8;k++){const sx=80+hash(k)*840,sy=SLOPE(sx)+40+hash(k+1)*300;g2.beginPath();g2.moveTo(sx,sy);g2.lineTo(sx+20,sy+40);g2.lineTo(sx+5,sy+80);g2.stroke()}fibre(g2,1000,1000,800,.06)}});
    // contact shadow on slope
    const cy0=SLOPE(460);g.save();g.translate(460,cy0+6);g.rotate(Math.atan2(SLOPE(560)-SLOPE(360),200));const sh=g.createRadialGradient(0,0,4,0,0,190);sh.addColorStop(0,'rgba(30,20,10,.55)');sh.addColorStop(1,'rgba(30,20,10,0)');g.fillStyle=sh;g.scale(1,.22);g.beginPath();g.arc(0,0,190,0,6.28);g.fill();g.restore();
    g.save();g.translate(460,cy0-196);g.rotate(Math.atan2(SLOPE(560)-SLOPE(360),200)*.6);g.drawImage(IMG.ball,-280,-265);g.restore();IMG.rock=c}
  // ---- elephant (side view, facing right) ----
  {const [c,g]=mk(440,340);const gr='#76717d';
    const leg=(lx)=>paper(g,gg=>{gg.beginPath();rrG(gg,lx,200,46,120,14)},'#7c7880',{rim:5});
    leg(70);leg(150);
    paper(g,gg=>{gg.beginPath();gg.moveTo(40,140);gg.lineTo(20,230);gg.lineTo(28,232);gg.lineTo(52,150);gg.closePath()},'#7c7880',{rim:3});// tail
    paper(g,gg=>{gg.beginPath();gg.ellipse(170,170,150,95,0,0,6.28)},gr,{rim:7,inner:g2=>{speck(g2,500,['#6c6870','#b8b4bc'],20,70,320,200,2,.4,31);const s=g2.createLinearGradient(0,80,0,260);s.addColorStop(0,'rgba(255,255,255,.18)');s.addColorStop(1,'rgba(0,0,0,.18)');g2.fillStyle=s;g2.fillRect(0,0,440,340)}});
    paper(g,gg=>{gg.beginPath();gg.moveTo(90,92);gg.lineTo(250,92);gg.lineTo(240,190);gg.lineTo(100,190);gg.closePath()},'#c0392b',{rim:5,inner:g2=>{g2.fillStyle='#f2c14e';g2.fillRect(90,178,170,14);for(let i=0;i<6;i++){g2.beginPath();g2.arc(110+i*26,200,6,0,6.28);g2.fill()}}});
    leg(210);leg(270);
    paper(g,gg=>{gg.beginPath();gg.ellipse(320,130,72,70,0,0,6.28)},gr,{rim:7});
    paper(g,gg=>{gg.beginPath();gg.moveTo(370,140);gg.quadraticCurveTo(420,190,400,270);gg.quadraticCurveTo(396,300,420,300);gg.lineTo(422,315);gg.quadraticCurveTo(380,318,382,268);gg.quadraticCurveTo(392,200,350,165);gg.closePath()},gr,{rim:6});
    paper(g,gg=>{gg.beginPath();gg.moveTo(300,85);gg.quadraticCurveTo(230,90,240,170);gg.quadraticCurveTo(270,215,305,180);gg.closePath()},'#a7a2ab',{rim:5,inner:g2=>{g2.fillStyle='rgba(240,150,150,.35)';g2.beginPath();g2.ellipse(275,140,22,40,0,0,6.28);g2.fill()}});
    paper(g,gg=>{gg.beginPath();gg.moveTo(372,170);gg.quadraticCurveTo(400,178,410,165);gg.lineTo(412,172);gg.quadraticCurveTo(398,190,370,182);gg.closePath()},'#f6efe0',{rim:2});
    g.fillStyle='#222';g.beginPath();g.arc(348,118,6,0,6.28);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(350,116,2,0,6.28);g.fill();IMG.ele=c}
  // ---- tiny faceless visitor for scale ----
  {const [c,g]=mk(90,230);paper(g,gg=>{gg.beginPath();gg.arc(45,32,22,0,6.28)},'#6b4a3a',{rim:4});paper(g,gg=>{gg.beginPath();gg.moveTo(20,62);gg.lineTo(70,62);gg.lineTo(76,140);gg.lineTo(62,140);gg.lineTo(60,225);gg.lineTo(47,225);gg.lineTo(45,150);gg.lineTo(43,225);gg.lineTo(30,225);gg.lineTo(28,140);gg.lineTo(14,140);gg.closePath()},'#2f6f9f',{rim:4});IMG.man=c}
  // ---- front strip: shrubs + pebbles ----
  {const [c,g]=mk(1400,200);for(let i=0;i<16;i++){const px=hash(i*5)*1400,s=.6+hash(i*7)*.8;paper(g,gg=>{gg.beginPath();for(let k=0;k<7;k++){const a=3.14+k*.52;gg.moveTo(px,200);gg.quadraticCurveTo(px+Math.cos(a)*40*s,200+Math.sin(a)*60*s,px+Math.cos(a)*70*s,200+Math.sin(a)*120*s)}gg.lineTo(px,200)},'#5f8f4e',{rim:3})}
    for(let i=0;i<10;i++){const px=hash(i*3+1)*1400;paper(g,gg=>{gg.beginPath();gg.ellipse(px,190,30+hash(i)*30,18+hash(i+2)*10,0,0,6.28)},'#a89680',{rim:4})}IMG.front=c}
  // ---- Bal Krishna (original papercraft figure) ----
  {const [c,g]=mk(400,620);const blue='#3f78c8',gold='#f2c14e';
    // peacock feather (behind head)
    paper(g,gg=>{gg.beginPath();gg.ellipse(235,58,30,62,.35,0,6.28)},'#3f9a5a',{rim:5,inner:g2=>{g2.fillStyle='#1f6fae';g2.beginPath();g2.ellipse(240,48,16,24,.35,0,6.28);g2.fill();g2.fillStyle='#14365e';g2.beginPath();g2.ellipse(241,46,8,12,.35,0,6.28);g2.fill();g2.strokeStyle='rgba(220,240,160,.7)';g2.lineWidth=2;for(let i=0;i<10;i++){g2.beginPath();g2.moveTo(225,110);g2.lineTo(205+i*7,10+Math.abs(i-5)*6);g2.stroke()}}});
    // legs
    [[150,'l'],[214,'r']].forEach(([lx])=>{paper(g,gg=>{gg.beginPath();rrG(gg,lx,440,40,130,18)},blue,{rim:5});paper(g,gg=>{gg.beginPath();gg.ellipse(lx+20,578,30,14,0,0,6.28)},blue,{rim:4});g.fillStyle=gold;g.fillRect(lx-2,548,44,9)});
    // torso
    paper(g,gg=>{gg.beginPath();rrG(gg,128,250,144,170,60)},blue,{rim:7,inner:g2=>{const s=g2.createLinearGradient(128,0,272,0);s.addColorStop(0,'rgba(255,255,255,.18)');s.addColorStop(1,'rgba(0,0,0,.15)');g2.fillStyle=s;g2.fillRect(0,0,400,620)}});
    // dhoti (pitambar) + red sash
    paper(g,gg=>{gg.beginPath();gg.moveTo(122,372);gg.lineTo(278,372);gg.lineTo(292,470);gg.quadraticCurveTo(200,492,108,470);gg.closePath()},'#f7c331',{rim:6,inner:g2=>{g2.strokeStyle='rgba(180,110,10,.5)';g2.lineWidth=3;for(let i=0;i<5;i++){g2.beginPath();g2.moveTo(150+i*26,385);g2.lineTo(140+i*30,480);g2.stroke()}g2.fillStyle='#d6402e';g2.fillRect(110,368,180,22)}});
    // flute tucked in sash
    paper(g,gg=>{gg.beginPath();gg.moveTo(240,330);gg.lineTo(330,420);gg.lineTo(321,429);gg.lineTo(231,339);gg.closePath()},'#8a5a2b',{rim:3,inner:g2=>{g2.fillStyle=gold;[[255,352],[300,397]].forEach(([a,b])=>{g2.beginPath();g2.arc(a,b,6,0,6.28);g2.fill()})}});
    // necklace
    g.save();for(let i=0;i<13;i++){const a=.35+i*(2.44/12);g.fillStyle=i%2?'#ffffff':'#e8536e';g.beginPath();g.arc(200+Math.cos(a)*62,262+Math.sin(a)*58,7,0,6.28);g.fill()}g.restore();
    // left arm holding matki
    paper(g,gg=>{gg.beginPath();rrG(gg,92,280,40,120,20)},blue,{rim:5});
    paper(g,gg=>{gg.beginPath();gg.ellipse(92,410,58,52,0,0,6.28)},'#b5602f',{rim:6,inner:g2=>{g2.fillStyle='#d9884f';g2.fillRect(34,392,120,12);g2.fillStyle='rgba(255,255,255,.25)';g2.beginPath();g2.ellipse(72,395,14,26,0,0,6.28);g2.fill()}});
    paper(g,gg=>{gg.beginPath();gg.ellipse(92,362,46,16,0,0,6.28);gg.ellipse(80,352,22,16,0,0,6.28);gg.ellipse(104,350,18,14,0,0,6.28)},'#fffbea',{rim:4});
    // right arm raised with butter lump
    paper(g,gg=>{gg.beginPath();gg.moveTo(262,280);gg.quadraticCurveTo(330,250,322,190);gg.lineTo(298,188);gg.quadraticCurveTo(300,240,258,256);gg.closePath()},blue,{rim:5});
    paper(g,gg=>{gg.beginPath();gg.ellipse(310,176,26,22,0,0,6.28)},'#fffbea',{rim:4});
    // head
    paper(g,gg=>{gg.beginPath();gg.arc(200,175,78,0,6.28)},blue,{rim:7,inner:g2=>{const s=g2.createRadialGradient(175,150,10,200,175,90);s.addColorStop(0,'#6a9be0');s.addColorStop(1,blue);g2.fillStyle=s;g2.fillRect(100,80,200,200)}});
    // hair cap with curls + gold crown band
    paper(g,gg=>{gg.beginPath();gg.arc(200,168,80,3.3,6.12);gg.quadraticCurveTo(200,118,124,150);gg.closePath()},'#1d1a24',{rim:4,inner:g2=>{g2.strokeStyle='rgba(255,255,255,.15)';g2.lineWidth=3;for(let i=0;i<7;i++){g2.beginPath();g2.arc(140+i*20,128+Math.abs(i-3)*5,8,0,3.14);g2.stroke()}}});
    paper(g,gg=>{gg.beginPath();gg.moveTo(130,128);gg.quadraticCurveTo(200,96,270,128);gg.lineTo(266,142);gg.quadraticCurveTo(200,112,134,142);gg.closePath()},gold,{rim:3,inner:g2=>{g2.fillStyle='#d6402e';g2.beginPath();g2.arc(200,114,7,0,6.28);g2.fill()}});
    // face: happy closed eyes, smile, cheeks, tilak
    g.strokeStyle='#14223a';g.lineWidth=5;g.lineCap='round';[[172,182],[228,182]].forEach(([ex,ey])=>{g.beginPath();g.arc(ex,ey,13,3.5,5.9);g.stroke()});
    g.beginPath();g.arc(200,205,22,.35,2.8);g.stroke();
    g.fillStyle='rgba(240,120,150,.45)';[[160,210],[240,210]].forEach(([a,b])=>{g.beginPath();g.ellipse(a,b,13,8,0,0,6.28);g.fill()});
    g.strokeStyle='#f7c331';g.lineWidth=5;g.beginPath();g.moveTo(192,140);g.lineTo(196,160);g.moveTo(208,140);g.lineTo(204,160);g.stroke();g.fillStyle='#d6402e';g.beginPath();g.ellipse(200,156,3,7,0,0,6.28);g.fill();
    // earrings
    g.fillStyle=gold;[[124,200],[276,200]].forEach(([a,b])=>{g.beginPath();g.arc(a,b,9,0,6.28);g.fill()});
    IMG.kr=c}
  const [t,tg]=mk(4,4);IMG.dot=t;
}
function rrG(g,a,b,w,h,r){g.moveTo(a+r,b);g.arcTo(a+w,b,a+w,b+h,r);g.arcTo(a+w,b+h,a,b+h,r);g.arcTo(a,b+h,a,b,r);g.arcTo(a,b,a+w,b,r);g.closePath()}
const GB=1330,RW=860,RX=420,RS=RW/1000;const BCX=RX-RW/2+460*RS,BCY=GB-(1000-(SLOPE(460)-196))*RS,BTOP=GB-(1000-(SLOPE(460)-196-235))*RS,BBOT=GB-(1000-SLOPE(460))*RS;
const ELS=[[720,1.4,360],[930,1.2,340],[1110,1.0,320],[600,2.6,420],[860,2.4,400],[1080,2.2,390],[820,3.3,460]];
function setup(){makeArt();const L=[
    {k:'far',img:IMG.far,w:1300,x:560,by:GB-10,z:-2.2,cols:6,t0:.1,snap:false},
    {k:'rock',img:IMG.rock,mode:'band',bands:6,rise:.5,w:RW,x:RX,by:GB,z:0,cols:7,t0:.35,step:.22},
    {k:'anc',img:IMG.dot,mode:'card',w:4,x:BCX,by:BCY,z:0.05,snap:false},
    {k:'ancT',img:IMG.dot,mode:'card',w:4,x:BCX,by:BTOP,z:0.05,snap:false},
    {k:'ancB',img:IMG.dot,mode:'card',w:4,x:BCX,by:BBOT,z:0.05,snap:false},
    {k:'man',img:IMG.man,mode:'card',w:62,x:690,by:GB,z:1.6,anim:'pop',t0:1.6},
    {k:'kr',img:IMG.kr,mode:'card',w:320,x:160,by:GB,z:2.0,anim:'pop',t0:0},
    {k:'front',img:IMG.front,w:1300,x:540,by:GB+170,z:3.6,cols:6,t0:1.4,snap:false}];
  ELS.forEach(([ex,ez,ew],i)=>L.push({k:'e'+i,img:IMG.ele,mode:'card',w:ew,x:ex,by:GB,z:ez,anim:'pop',t0:9}));
  D3.addSet('kb',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:L});
}
// ---------- helpers ----------
function d3f(lt,t,cam,o={},filt){const c2=Object.assign({},cam);c2.az=(c2.az||0)+.07*Math.sin(t*.45);c2.el=(c2.el||0)+.025*Math.sin(t*.31+1);const cv=D3.render(Object.assign({set:'kb',lt,t,cam:c2},o));x.save();if(filt)x.filter=filt;x.drawImage(cv,0,0);x.restore()}
const HIDE_E=(kr)=>{const o={};ELS.forEach((_,i)=>o['e'+i]={hide:1});o.kr=kr===undefined?{hide:1}:{l:kr,dy:.04*Math.sin(kr*3)};return o};
function punch(lt,at,amt=.05){const d=lt-at;return d>0&&d<.5?amt*Math.sin(d/.5*3.14):0}
function dashV(x1,y1,y2,p,col='#111'){if(p<=0)return;x.save();x.strokeStyle=col;x.lineWidth=6;x.setLineDash([18,12]);x.beginPath();x.moveTo(x1,y1);x.lineTo(x1,y1+(y2-y1)*eo(p));x.stroke();x.setLineDash([]);
  [[y1,1],[y1+(y2-y1)*eo(p),-1]].forEach(([yy,s])=>{x.beginPath();x.moveTo(x1-22,yy);x.lineTo(x1+22,yy);x.stroke()});x.restore()}
function arrowL(x1,y1,x2,y2,p,col='#E23B3B',lw=12){if(p<=0)return;const ex=x1+(x2-x1)*eo(p),ey=y1+(y2-y1)*eo(p);x.save();x.strokeStyle=col;x.fillStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(x1,y1);x.lineTo(ex,ey);x.stroke();
  const a=Math.atan2(ey-y1,ex-x1);x.translate(ex,ey);x.rotate(a);x.beginPath();x.moveTo(lw*2,0);x.lineTo(-lw*1.6,-lw*1.6);x.lineTo(-lw*1.6,lw*1.6);x.closePath();x.fill();x.restore()}
function dust(cx,cy,lt,n=8){x.save();for(let i=0;i<n;i++){const ph=(lt*1.3+hash(i))%1;x.globalAlpha=(1-ph)*.45;x.fillStyle='#e8d2a8';x.beginPath();x.arc(cx+(hash(i+2)-.5)*120+ph*40,cy-ph*50,10+ph*26,0,6.28);x.fill()}x.restore()}
function vignette(a){const g=x.createRadialGradient(540,900,300,540,900,1200);g.addColorStop(0,'rgba(40,20,5,0)');g.addColorStop(1,`rgba(40,20,5,${a})`);x.fillStyle=g;x.fillRect(0,0,W,H)}
function scratches(t){x.save();x.strokeStyle='rgba(60,40,20,.25)';x.lineWidth=2;for(let i=0;i<3;i++){const px=hash(Math.floor(t*12)+i*7)*W;x.beginPath();x.moveTo(px,0);x.lineTo(px+8,H);x.stroke()}x.restore()}
function ropes(lt,strain,n){const [ax,ay]=D3.project('kb','anc',.5);x.save();x.lineCap='round';
  for(let i=0;i<n;i++){const [px,py]=D3.project('kb','e'+i,.55);const ew=ELS[i][2];const ex=px-ew*.36,ey=py;const sag=40*(1-strain)+Math.sin(lt*30+i)*3*strain;const mx=(ax+ex)/2,my=(ay+ey)/2+sag;
    x.strokeStyle='#5a3d1e';x.lineWidth=11;x.beginPath();x.moveTo(ax+40,ay+30);x.quadraticCurveTo(mx,my,ex,ey);x.stroke();x.strokeStyle='#d9b36a';x.lineWidth=6;x.stroke()}x.restore()}
// ---------- scenes ----------
function S1(lt,t){const k=eio(lt/6.2);const pz=punch(lt,P[1])+punch(lt,P[2])+punch(lt,P[3],.07);
  d3f(99,t,{el:.06,dist:.9-.1*k-pz,az:-.12+.1*k,lx:-1.3-.3*k,ly:.7-.2*k},{over:Object.assign(HIDE_E(),{man:{l:lt-P[1]+.5}})});
  tape('250 टन का पत्थर!',470,250,84,cl(lt/.25+.6),{seed:5});
  const [bx,by]=D3.project('kb','anc',.5);
  if(lt>P[1]-.1){const p=cl((lt-P[1]+.1)/.5);arrowL(560,BBOT+60,1000,BBOT+200,p,'#FFD43B',12);chip('⬊ ढलान पर',800,BBOT+290,50,(lt-P[1])/.3,'#fff','#111',.03)}
  chip('⏳ 1200 साल',470,390,54,(lt-P[2])/.3,'#111','#fff',-.03);
  if(lt>P[3]){chip('↔ 0 इंच',780,560,62,(lt-P[3])/.3,'#E23B3B','#fff',.04);redCircle(bx,by+20,250,250,(lt-P[3])/.6)}
}
function S2(lt,t){const k=eio(lt/4.8);const el0=P[6]-P[4];
  d3f(99,t,{el:.12,dist:1.12-.06*k,az:.18-.08*k,lx:.9,ly:.25},{over:{man:{hide:1},kr:{hide:1},...Object.fromEntries(ELS.map((_,i)=>['e'+i,{l:lt-el0-i*.12}]))}},'sepia(.5) contrast(1.12) brightness(.98)');
  vignette(.55);scratches(t);
  tape('📜 सन 1908',470,250,80,cl(lt/.25),{seed:9,fill:'#f3e3c0'});
  chip('अंग्रेज़ों का हुक्म: हटाओ!',470,390,50,(lt-(P[5]-P[4]))/.3,'#111','#fff',.02);
  if(lt>el0-.1){const n=Math.min(7,Math.floor((lt-el0)/.12)+1);chip('🐘 × '+n,780,560,70,(lt-el0)/.25,'#FFD43B','#111',-.04)}
}
function S3(lt,t){const s=eio(lt/.6),sh=lt>(P[8]-P[7])&&lt<(P[9]-P[7]+.6)?.6:.25;const ov={man:{hide:1},kr:{hide:1}};ELS.forEach((_,i)=>ov['e'+i]={l:9,rz:-.06*s-.02*Math.sin(t*14+i),dx:.03*Math.sin(t*9+i)});
  const pz=punch(lt,P[9]-P[7],.08);
  d3f(99,t,{el:.08,dist:1.06-pz,az:.15,lx:.8,ly:.15},{over:ov,shake:sh},'sepia(.5) contrast(1.12) brightness(.98)');
  ropes(lt,s,7);ELS.forEach((_,i)=>{const [px,py]=D3.project('kb','e'+i,0);if(i%2==0)dust(px-40,py,lt+i)});
  vignette(.55);scratches(t);
  tape('पूरा ज़ोर! 💪',470,250,80,cl(lt/.25),{seed:13,fill:'#f3e3c0'});
  const st=lt-(P[9]-P[7]);if(st>0){const p=back(st/.25);x.save();x.translate(540,700);x.rotate(-.12);x.scale(p*1.1,p*1.1);x.strokeStyle='#E23B3B';x.lineWidth=14;rr(-300,-95,600,190,20);x.stroke();x.fillStyle='rgba(255,255,255,.85)';x.fill();
    x.fillStyle='#E23B3B';x.font=F(800,104);x.textAlign='center';x.textBaseline='middle';x.fillText('हिला भी नहीं!',0,10);x.restore()}
}
function S4(lt,t){const bl=1.0+lt*1.3;const k=eio(lt/7.6);const r14=lt-(P[13]-P[10]);
  let cam={el:.16-.08*k,dist:1.12-.1*k,az:-.1+.15*k,lx:-.6*k,ly:.8-.2*k};if(r14>0){const z=eio(r14/1.2);cam={el:.08,dist:1.02-.42*z,az:.05,lx:-.6-1.0*z,ly:.6-2.6*z}}
  const kl=lt-(P[11]-P[10])+.15;d3f(bl,t,cam,{over:Object.assign(HIDE_E(kl>0?kl:-1),{man:{l:bl-1.6}})});
  if(kl>0&&lt<P[12]-P[10]+.1){const [kx,ky]=D3.project('kb','kr',.75),[ax,ay]=D3.project('kb','anc',.5);sparkles(kx,ky,170,lt,10);x.save();x.globalAlpha=cl((kl-.4)/.3);x.strokeStyle='#fff';x.lineWidth=6;x.setLineDash([14,12]);x.beginPath();x.moveTo(kx+60,ky-60);x.quadraticCurveTo((kx+ax)/2,ky-260,ax-120,ay-60);x.stroke();x.setLineDash([]);x.restore();chip('🧈 कान्हा का माखन!',kx+120,ky-330,48,(kl-.5)/.3,'#fff','#111',-.04)}
  if(r14<.4)chip('📍 महाबलीपुरम, तमिलनाडु',470,390,46,(lt-.15)/.3,'#F5B841','#111',.03);
  tape('कृष्ण की माखन गेंद 🧈',470,250,74,cl((lt-(P[11]-P[10]))/.3),{seed:17});
  const hm=lt-(P[12]-P[10]);if(hm>0&&r14<.2){const [tx,ty]=D3.project('kb','ancT',.5),[,byb]=D3.project('kb','ancB',.5);dashV(tx-280,ty,byb,hm/.6);chip('6 मीटर',tx-280,(ty+byb)/2,54,(hm-.3)/.3,'#fff','#111',-.05)}
  if(r14>0){const [cx,cy]=D3.project('kb','ancB',.5);redCircle(cx,cy,190,70,(r14-.9)/.6);chip('सिर्फ़ 4 फ़ुट!',cx,cy-230,66,(lt-(P[14]-P[10]))/.3,'#E23B3B','#fff',-.04)}
}
function S5(lt,t){dots('#c26a3a','#f7ead2');
  card(lt,(x0,y0,w,h)=>{x.drawImage(IMG.bg,-260,y0-420,1080*1.05,1920*1.05);const sc=.62+.04*cl(lt/8);x.drawImage(IMG.rock,x0-40,y0+h-1000*sc+40,1000*sc,1000*sc)},330,900,54,560);
  tape('ये लुढ़कता क्यों नहीं?',470,215,70,cl(lt/.3),{seed:21});
  qmarks(lt,[[700,470,.2],[960,560,-.25],[975,790,.1]]);
  {const p=back((lt-.35)/.4);if(p>0){const kw=300*p,kh=kw*620/400,bob=Math.sin(lt*3.2)*10,tl=.08*Math.sin(lt*1.7);x.save();x.translate(800,1180+bob);x.rotate(tl);
    x.shadowColor='rgba(0,0,0,.28)';x.shadowBlur=18;x.shadowOffsetY=10;x.drawImage(IMG.kr,-kw/2,-kh,kw,kh);x.restore();
    if(lt>1.2)chip('🤔 कान्हा भी सोच में!',800,660,40,(lt-1.2)/.3,'#fff','#111',.04)}}
  tape('कमेंट में लिखो! ✍️',470,1300,54,cl((lt-(P[16]-P[15]))/.3),{fill:'#fff',seed:23,rot:.03});
  const a=P[18]-P[15]-.25,b=P[19]-P[15];if(lt>a&&lt<b+.2)subCTA(lt-a,470,1180);
  chip('जवाब: वज़न में छिपा 👇',600,1180,46,(lt-b)/.3,'#FFD43B','#111',-.02);
}
function grid(){x.fillStyle='#fbf6ea';x.fillRect(0,0,W,H);x.strokeStyle='rgba(70,120,180,.18)';x.lineWidth=2;for(let i=0;i<W;i+=54){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let j=0;j<H;j+=54){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke()}
  x.strokeStyle='rgba(220,80,80,.35)';x.lineWidth=3;x.beginPath();x.moveTo(110,0);x.lineTo(110,H);x.stroke()}
const SA=-.2,SC=[560,1150]; // slope angle + contact point for diagrams
function slopeLine(fill='#b3a18a'){x.save();x.translate(SC[0],SC[1]);x.rotate(SA);paperDraw(-900,0,1800,500,fill);x.restore()}
function paperDraw(a,b,w,h,fill){x.save();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=14;x.shadowOffsetY=8;x.fillStyle=fill;x.fillRect(a,b,w,h);x.restore();x.strokeStyle='#fbf4e4';x.lineWidth=8;x.strokeRect(a,b,w,h)}
function ballOn(ang,alpha=1,cgP=1){x.save();x.globalAlpha=alpha;x.translate(SC[0],SC[1]);x.rotate(SA+ang);x.drawImage(IMG.ball,-280,-470,560,540);x.restore()}
function S6(lt,t){grid();numSticker('1',860,330,(lt-.1)/.3);tape('राज़: गुरुत्व केंद्र!',470,215,70,cl((lt-.1)/.3),{seed:31});
  slopeLine();ballOn(0);
  const cg=[SC[0]+Math.sin(-SA)*-0+ -0,SC[1]-215];const cx0=SC[0]+215*Math.sin(SA),cy0=SC[1]-215*Math.cos(SA);
  const pc=lt-(P[22]-P[21]);if(pc>0){const r=16+4*Math.sin(lt*8);x.save();x.fillStyle='#E23B3B';x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.arc(cx0,cy0,r*back(pc/.3),0,6.28);x.fill();x.stroke();x.restore();chip('गुरुत्व केंद्र',cx0+10,cy0-120,46,pc/.3,'#111','#fff',-.03)}
  const pw=lt-(P[23]-P[21]);if(pw>0){arrowL(cx0,cy0+20,cx0,SC[1]+60,pw/.6,'#E23B3B',12);chip('⬇ सारा वज़न',cx0+250,cy0+120,44,pw/.3,'#fff','#111',.03)}
  const pb=lt-(P[24]-P[21]);if(pb>0){x.save();x.translate(SC[0],SC[1]);x.rotate(SA);x.globalAlpha=cl(pb/.3);x.fillStyle='rgba(60,200,90,.55)';x.fillRect(-110,-6,220,22);x.restore();
    chip('✓ ठीक आधार के ऊपर',470,1240,50,pb/.3,'#7fe08a','#111',-.02)}
  const pg=lt-(P[24]-P[21])-1.2;if(pg>0){ballOn(.55,.35*cl(pg/.4));chip('झुकता तो… लुढ़क जाता ❌',470,500,46,pg/.3,'#E23B3B','#fff',.02)}
}
function S7(lt,t){grid();numSticker('2',860,330,(lt-.1)/.3);tape('खुरदुरा घर्षण = ब्रेक 🛑',470,215,64,cl((lt-.1)/.3),{seed:41});
  const sl=Math.min(18,lt*60)-(lt>.4?Math.sin((lt-.4)*20)*4*Math.max(0,1-(lt-.4)*2):0);
  x.save();x.translate(540,860);x.rotate(SA*.6);
  // slope teeth (bottom)
  x.save();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=14;x.shadowOffsetY=8;x.fillStyle='#b3a18a';x.beginPath();x.moveTo(-520,400);for(let i=0;i<=26;i++)x.lineTo(-520+i*40,(i%2?-26:20)+hash(i)*12);x.lineTo(520,400);x.closePath();x.fill();x.restore();
  speckC(-520,-30,1040,430,500,['#5a4a3c','#efe4d2'],51);
  // ball teeth (top), slides slightly then locks
  x.save();x.translate(-sl,0);x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=14;x.fillStyle='#9c7d63';x.beginPath();x.moveTo(-520,-420);for(let i=0;i<=26;i++)x.lineTo(-520+i*40,(i%2?-36:10)+hash(i)*12-8);x.lineTo(520,-420);x.closePath();x.fill();speckC(-520,-420,1040,420,600,['#3b2c22','#efe0cc','#b98a72'],61);x.restore();
  x.restore();
  chip('ऊपर: पत्थर',300,560,44,(lt-.3)/.3,'#9c7d63','#fff',-.03);chip('नीचे: चट्टान',760,1200,44,(lt-.5)/.3,'#b3a18a','#111',.03);
  if(lt>.5){arrowL(760,760,480,860,(lt-.5)/.4,'#111',10);const p=back((lt-.9)/.3);if(p>0){x.save();x.translate(560,820);x.scale(p,p);x.font=F(800,120);x.textAlign='center';x.textBaseline='middle';x.fillText('🛑',0,0);x.restore()}}
  chip('फिसल ही नहीं पाता!',470,1360-40,52,(lt-(P[26]-P[25]))/.3,'#FFD43B','#111',-.02);
}
function speckC(a,b,w,h,n,cols,seed){for(let i=0;i<n;i++){x.globalAlpha=.5;x.fillStyle=cols[i%cols.length];x.beginPath();x.arc(a+hash(seed+i*.91)*w,b+hash(seed+i*2.1)*h,1+hash(i+seed)*2.2,0,6.28);x.fill()}x.globalAlpha=1}
function S8(lt,t){const sk=x.createLinearGradient(0,0,0,1300);sk.addColorStop(0,'#7aa7c9');sk.addColorStop(1,'#e8d9bf');x.fillStyle=sk;x.fillRect(0,0,W,H);x.fillStyle='#d9bd92';x.fillRect(0,1240,W,700);
  numSticker('3',860,330,(lt-.1)/.3);tape('लाखों साल का खेल ⏳',470,215,66,cl((lt-.1)/.3),{seed:51});
  const er=cl((lt-(P[28]-P[27])+.3)/3.6);
  // ball on slope (always) then eroding hill layers over it
  x.save();x.translate(0,0);x.drawImage(IMG.rock,40,1240-1000*.95,1000*.95,1000*.95);x.restore();
  const layers=['#a39079','#b3a18a','#c2b29b','#cdbda5'];
  layers.forEach((col,i)=>{const s=cl(er*4-i);if(s>=1)return;x.save();x.globalAlpha=1-s;x.translate(-s*60*(i%2?1:-1),s*120);x.fillStyle=col;x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=12;
    x.beginPath();const top=330+i*-0+ (3-i)*-40;x.moveTo(40+i*30,1240);x.lineTo(60+i*30,top+120);x.quadraticCurveTo(540,top-60-i*20,1000-i*30,top+200);x.lineTo(1040-i*30,1240);x.closePath();x.fill();x.shadowColor='transparent';
    speckC(60,top,980,900,250,['#6a5a4a','#efe4d2'],70+i);x.restore()});
  // rain + wind
  if(er<1){x.save();x.strokeStyle='rgba(60,110,170,.6)';x.lineWidth=4;for(let i=0;i<40;i++){const px=(hash(i)*1200+t*300)%1200-60,py=(hash(i+7)*1500+t*1400)%1400+200;x.beginPath();x.moveTo(px,py);x.lineTo(px-18,py+50);x.stroke()}
    x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=5;for(let i=0;i<5;i++){const py=500+i*150,px=((t*600+i*300)%1500)-300;x.beginPath();x.moveTo(px,py);x.bezierCurveTo(px+100,py-20,px+180,py+20,px+260,py);x.stroke()}x.restore()}
  chip('🌧️ बारिश',260,420,46,(lt-(P[28]-P[27])-.3)/.3,'#fff','#111',-.03);chip('💨 हवा',760,420,46,(lt-(P[28]-P[27])-.8)/.3,'#fff','#111',.03);
  const yrs=Math.round(100*eio(er))*10000;if(lt>P[28]-P[27])chip(yrs.toLocaleString('en-IN')+'+ साल',470,560,56,(lt-(P[28]-P[27]))/.3,'#111','#fff',-.02);
  const rem=lt-(P[29]-P[27]);if(rem>0){sparkles(BCX+20,820,260,lt,12);tape('और ये गेंद… यहीं रह गई!',470,1320-30,56,cl((lt-(P[30]-P[27]))/.3),{seed:57})}
}
const OAT=P[31]-.1,OC={c:P[32]-OAT,n:P[33]-OAT,s:P[34]-OAT-.3,e:P[36]-OAT,cmt:'जय श्री कृष्ण'};
function S9(lt,t){outroCTA(lt,t,f=>d3f(99,t,{el:.06,dist:1.0-.04*eo(lt/1.2),az:-.12+.08*Math.sin(lt*.3),ly:.9},{over:HIDE_E(9+lt)}),OC);const [kx,ky]=D3.project('kb','kr',.8);sparkles(kx,ky,150,lt,8)}
const SCN=[{at:0,f:S1},{at:P[4]-.1,f:S2,tr:'flash',d:.35},{at:P[7]-.1,f:S3,tr:'cut',d:0},{at:P[10]-.1,f:S4,tr:'iris',d:.6},{at:P[15]-.1,f:S5,tr:'page'},
  {at:P[21]-.1,f:S6,tr:'tear',d:.6},{at:P[25]-.1,f:S7,tr:'slide',d:.5},{at:P[27]-.1,f:S8,tr:'blinds',d:.6},{at:P[31]-.1,f:S9,tr:'flash',d:.4}];
function events(){
  ev(.02,'boom',.35);ev(.05,'tape');ev(P[1]-.05,'whoosh',.4);ev(P[1]+.1,'slap');ev(P[1]+.6,'pop',.5);ev(P[2],'slap');ev(P[2],'stone',.4);ev(P[3],'stamp',.6);ev(P[3]+.2,'scribble');
  ev(P[4]-.35,'whoosh',.6);ev(P[4],'rewind',.4);ev(P[4]+.05,'tape');ev(P[5],'slap');for(let i=0;i<7;i++){ev(P[6]+i*.12,'flap',.6);ev(P[6]+i*.12,'tick',.4)}ev(P[6]+.2,'trumpet',.5);
  ev(P[7]-.1,'strain',.6);ev(P[7]+.1,'tape');ev(P[7]+.4,'rumble',.5);ev(P[8]+.3,'trumpet',.45);ev(P[9],'stamp',.8);ev(P[9]+.02,'boom',.35);
  ev(P[10]-.55,'whoosh',.6);buildEv('kb',P[10]-.1-1.0/1.3,1/1.3);ev(P[10]+.1,'slap');ev(P[11],'tape');ev(P[11]-.1,'pop');ev(P[11]+.05,'sparkle');ev(P[11]+.6,'sparkle',.6);ev(P[12],'scribble');ev(P[12]+.3,'pop');ev(P[13]-.1,'whoosh',.4);ev(P[13]+.8,'scribble');ev(P[14],'slap');
  ev(P[15]-.6,'page');ev(P[15],'tape');[.4,.6,.8].forEach(d=>ev(P[15]+d,'pop'));ev(P[15]+.25,'flap',.6);ev(P[15]+1.15,'slap');ev(P[16],'tape');ev(P[18]-.25,'click');ev(P[18],'bell');ev(P[19]-.9,'riser');ev(P[19],'slap');
  ev(P[21]-.6,'rip');ev(P[21]-.05,'boom',.45);ev(P[21],'tape');ev(P[21]+.1,'pop');ev(P[22],'pop');ev(P[22]+.05,'sparkle');ev(P[23],'whoosh',.35);ev(P[23]+.5,'stone',.5);ev(P[24],'slap');ev(P[24]+1.2,'flip');ev(P[24]+1.25,'slap');
  ev(P[25]-.5,'whoosh',.5);ev(P[25],'tape');ev(P[25]+.1,'pop');ev(P[25]+.4,'stone',.6);ev(P[25]+.9,'pop');ev(P[26],'slap');
  ev(P[27]-.6,'flip');ev(P[27],'tape');ev(P[28]-.2,'wave',.45);ev(P[28]+.2,'slap');ev(P[28]+.7,'slap');for(let i=0;i<10;i++)ev(P[28]+i*.15,'tick',.4);ev(P[28]+1.2,'rumble',.4);ev(P[29],'sparkle');ev(P[30],'tape');
  outroEv(OAT,OC);
}
