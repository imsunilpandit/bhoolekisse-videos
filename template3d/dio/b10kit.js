// ===== b10kit.js — painted environments + props shared by the 10-video batch (mature cinematic) =====
function skyV(stops,y0=0,y1=H){const g=x.createLinearGradient(0,y0,0,y1);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600)}
function glowAt(cx,cy,r,col){const g=x.createRadialGradient(cx,cy,2,cx,cy,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2)}
function ridge(y,amp,seed,col,par=0,t=0){x.fillStyle=col;x.beginPath();x.moveTo(-300,H+300);for(let i=-3;i<=26;i++){const xx=i*55-((t*par)%55);x.lineTo(xx,y-amp*(.5+.5*Math.sin(i*.9+seed))-amp*.4*Math.sin(i*.37+seed*2))}x.lineTo(W+300,H+300);x.closePath();x.fill()}
function snowPeaks(y,col,snow,seed){x.fillStyle=col;x.beginPath();x.moveTo(-200,H);let pts=[];for(let i=-2;i<=8;i++){const px=i*170+hash(i+seed)*60,py=y-160-hash(i+seed*3)*240;pts.push([px,py]);x.lineTo(px-85,y);x.lineTo(px,py);x.lineTo(px+85,y)}x.lineTo(W+200,H);x.closePath();x.fill();
  x.fillStyle=snow;pts.forEach(([px,py])=>{x.beginPath();x.moveTo(px,py);x.lineTo(px-34,py+60);x.lineTo(px-12,py+48);x.lineTo(px+4,py+66);x.lineTo(px+34,py+56);x.closePath();x.fill()})}
function cloudBank(t,y,col,n=6,sp=10){for(let i=0;i<n;i++){const cx=((hash(i+9)*W+t*sp*(1+hash(i)))%(W+600))-300,cy=y+hash(i+3)*120;x.fillStyle=col;x.beginPath();x.ellipse(cx,cy,220+hash(i)*120,46+hash(i+1)*30,0,0,6.28);x.ellipse(cx+120,cy-24,140,40,0,0,6.28);x.fill()}}
function snowFall(t,n=120,a=.8){for(let i=0;i<n;i++){const px=(hash(i)*W+Math.sin(t*.8+i)*30+W)%W,py=(hash(i+4)*H+t*(60+hash(i+2)*80))%H;x.fillStyle='rgba(255,255,255,'+(a*(.4+.6*hash(i+7)))+')';x.beginPath();x.arc(px,py,1.5+hash(i+1)*3,0,6.28);x.fill()}}
function rainFall(t,n=120,col='rgba(200,210,230,.35)'){x.strokeStyle=col;x.lineWidth=2;for(let i=0;i<n;i++){const rx=(hash(i)*W*1.2+t*-120)%(W*1.2),ry=(hash(i+5)*H+t*1300)%H;x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-14,ry+40);x.stroke()}}
function boltPath(x0,y0,x1,y1,seed,w=6,a=1){x.save();x.globalAlpha=a;x.shadowColor='rgba(200,220,255,1)';x.shadowBlur=40;x.strokeStyle='#f4f8ff';x.lineWidth=w;x.lineJoin='round';x.beginPath();x.moveTo(x0,y0);const n=9;for(let i=1;i<=n;i++){const k=i/n;x.lineTo(lerp(x0,x1,k)+(i<n?(hash(i+seed)-.5)*120:0),lerp(y0,y1,k))}x.stroke();
  x.lineWidth=w*.4;x.beginPath();x.moveTo(lerp(x0,x1,.4),lerp(y0,y1,.4));x.lineTo(lerp(x0,x1,.4)+90,lerp(y0,y1,.6));x.stroke();x.restore()}
// Himachali kath-kuni temple (stone+wood bands, slate pagoda roof)
function himTemple(cx,by,s,col='#6a4a32'){x.save();x.translate(cx,by);x.scale(s,s);for(let i=0;i<6;i++){x.fillStyle=i%2?'#8a8478':'#5a3a24';x.fillRect(-150,-40-i*40,300,40)}
  x.fillStyle='#2a2420';x.fillRect(-36,-150,72,150);for(let r=0;r<2;r++){x.fillStyle=r?'#4a4a50':'#5a5a62';x.beginPath();x.moveTo(-210+r*50,-240-r*90);x.lineTo(0,-330-r*110);x.lineTo(210-r*50,-240-r*90);x.closePath();x.fill();x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-210+r*50,-244-r*90,420-r*100,10)}
  x.fillStyle='#c9a227';x.beginPath();x.moveTo(-8,-440);x.lineTo(0,-490);x.lineTo(8,-440);x.closePath();x.fill();x.restore()}
function shivling(cx,by,s,glow=0){x.save();x.translate(cx,by);x.scale(s,s);if(glow)glowAt(0,-60,220,'rgba(255,200,120,'+(.5*glow)+')');x.fillStyle='#2a2826';x.beginPath();x.ellipse(0,0,120,30,0,0,6.28);x.fill();x.fillStyle='#3a3834';x.beginPath();x.moveTo(-120,0);x.lineTo(-120,-24);x.quadraticCurveTo(0,-50,120,-24);x.lineTo(120,0);x.closePath();x.fill();x.fillRect(110,-24,60,18);
  const g=x.createLinearGradient(-55,0,55,0);g.addColorStop(0,'#4a4844');g.addColorStop(.4,'#26241f');g.addColorStop(1,'#0e0d0b');x.fillStyle=g;x.beginPath();x.moveTo(-55,-30);x.lineTo(-55,-130);x.quadraticCurveTo(0,-200,55,-130);x.lineTo(55,-30);x.closePath();x.fill();
  x.strokeStyle='#ece4d2';x.lineWidth=6;for(let k=0;k<3;k++){x.beginPath();x.moveTo(-40,-120+k*16);x.lineTo(40,-120+k*16);x.stroke()}x.fillStyle='#c0181a';x.beginPath();x.arc(0,-108,8,0,6.28);x.fill();x.restore()}
function ghatSteps(y0,col1='#a89070',col2='#7a6450'){for(let i=0;i<12;i++){x.fillStyle=i%2?col1:col2;x.fillRect(-100,y0+i*44,W+200,44);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-100,y0+i*44+38,W+200,6)}}
function river(t,top,c1='#5a6e6a',c2='#2a3a3a',amp=5){const g=x.createLinearGradient(0,top,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.moveTo(-200,H+200);x.lineTo(-200,top);for(let i=0;i<=26;i++)x.lineTo(i*48-100,top+Math.sin(i*.7+t*1.4)*amp);x.lineTo(W+200,H+200);x.closePath();x.fill();
  x.strokeStyle='rgba(255,240,220,.18)';x.lineWidth=2;for(let j=1;j<7;j++){x.beginPath();for(let i=0;i<=20;i++)x.lineTo(i*60-40,top+j*50+Math.sin(i+t+j)*5);x.stroke()}}
function dunes(y,t,c=['#d8a868','#c08850','#a87040']){c.forEach((col,i)=>{x.fillStyle=col;x.beginPath();x.moveTo(-200,H+200);for(let k=-2;k<=14;k++)x.lineTo(k*100-((t*4*(i+1))%100),y+i*110-40*Math.sin(k*.6+i*2));x.lineTo(W+200,H+200);x.closePath();x.fill()})}
function hut(cx,by,s,wall='#c8a070',roof='#6a5030'){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle=wall;x.beginPath();x.ellipse(0,-60,90,60,0,Math.PI,0);x.lineTo(90,0);x.lineTo(-90,0);x.closePath();x.fill();x.fillStyle=wall;x.fillRect(-90,-60,180,60);
  x.fillStyle=roof;x.beginPath();x.moveTo(-110,-60);x.lineTo(0,-170);x.lineTo(110,-60);x.closePath();x.fill();x.fillStyle='#2a1a10';x.fillRect(-20,-50,40,50);x.restore()}
function pineForest(y,col,n,seed,s=1){x.fillStyle=col;for(let i=0;i<n;i++){const px=hash(i+seed)*(W+200)-100,h=(180+hash(i+seed*2)*160)*s,py=y+hash(i+seed*3)*60;x.beginPath();x.moveTo(px,py-h);x.lineTo(px-h*.28,py);x.lineTo(px+h*.28,py);x.closePath();x.fill()}}
function mist(t,y,a=.25,col='255,255,255'){for(let i=0;i<5;i++){x.fillStyle='rgba('+col+','+(a*(.5+.5*Math.sin(i+t*.3)))+')';x.beginPath();x.ellipse(((i*300+t*14)%(W+600))-300,y+i*26,420,50,0,0,6.28);x.fill()}}
// demoiselle crane (side) + flying silhouette
function crane(cx,cy,s,t,ph=0,flip=1){x.save();x.translate(cx,cy);x.scale(s*flip,s);const peck=Math.max(0,Math.sin(t*1.3+ph))*.5;
  x.strokeStyle='#3a3836';x.lineWidth=5;x.beginPath();x.moveTo(-10,40);x.lineTo(-14,150);x.moveTo(14,40);x.lineTo(18,150);x.stroke();
  x.fillStyle='#9aa0a8';x.beginPath();x.ellipse(0,20,70,36,-.1,0,6.28);x.fill();x.fillStyle='#7a8088';x.beginPath();x.moveTo(-60,10);x.quadraticCurveTo(-110,40,-96,70);x.quadraticCurveTo(-60,50,-30,40);x.closePath();x.fill();
  x.save();x.translate(50,0);x.rotate(-.9+peck*1.6);x.fillStyle='#1c1c1e';x.beginPath();x.moveTo(-10,0);x.quadraticCurveTo(10,-60,0,-110);x.lineTo(16,-110);x.quadraticCurveTo(26,-60,14,0);x.closePath();x.fill();
  x.beginPath();x.ellipse(8,-118,16,13,0,0,6.28);x.fill();x.strokeStyle='#f0f0f0';x.lineWidth=4;x.beginPath();x.moveTo(12,-118);x.quadraticCurveTo(-10,-112,-26,-96);x.stroke();x.fillStyle='#c8a050';x.beginPath();x.moveTo(22,-120);x.lineTo(44,-114);x.lineTo(22,-112);x.closePath();x.fill();x.fillStyle='#c0201a';x.beginPath();x.arc(12,-121,2.5,0,6.28);x.fill();x.restore();x.restore()}
function craneFly(cx,cy,s,t,ph=0){const f=Math.sin(t*6+ph);x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle='#2a2a30';x.fillStyle='#2a2a30';x.lineWidth=4;x.beginPath();x.moveTo(-50,0);x.lineTo(50,0);x.stroke();x.beginPath();x.moveTo(-10,0);x.quadraticCurveTo(-30,-40*f,-70,-30*f);x.lineTo(-20,4);x.closePath();x.fill();x.beginPath();x.moveTo(10,0);x.quadraticCurveTo(30,-40*f,70,-30*f);x.lineTo(20,4);x.closePath();x.fill();x.restore()}
// horse (side, painted) and donkey
function horse(cx,by,s,col='#e8e0d0',t=0,ph=0,gallop=0){x.save();x.translate(cx,by);x.scale(s,s);const g=gallop?Math.sin(t*9+ph):Math.sin(t*1.2+ph)*.08;const sh=a=>shd(col,a);const dark=shd(col,-.45);
  const leg=(lx,ly,a,len1,len2,back)=>{x.save();x.translate(lx,ly);x.rotate(a);x.lineCap='round';x.strokeStyle=sh(-.12);x.lineWidth=22;x.beginPath();x.moveTo(0,0);x.lineTo(back?-6:4,len1);x.stroke();x.translate(back?-6:4,len1);x.rotate(back?a*.8:-a*.6);x.lineWidth=13;x.beginPath();x.moveTo(0,0);x.lineTo(0,len2);x.stroke();x.fillStyle='#2a2018';x.fillRect(-9,len2-4,19,13);x.restore()};
  // far legs (darker)
  x.save();x.globalAlpha=.85;leg(62,-150,-.25*g,70,74,0);leg(-108,-150,.25*g,64,80,1);x.restore();
  // tail
  x.strokeStyle=dark;x.lineCap='round';x.lineWidth=16;x.beginPath();x.moveTo(-132,-212);x.bezierCurveTo(-170,-200,-176,-150,-160-10*g,-100);x.stroke();x.lineWidth=7;x.beginPath();x.moveTo(-138,-205);x.bezierCurveTo(-182,-185,-186,-140,-178-8*g,-96);x.stroke();
  // body
  const gr=x.createLinearGradient(0,-245,0,-125);gr.addColorStop(0,sh(.12));gr.addColorStop(1,sh(-.22));x.fillStyle=gr;
  x.beginPath();x.moveTo(108,-205);x.bezierCurveTo(70,-240,-20,-238,-70,-232);x.bezierCurveTo(-120,-236,-145,-205,-136,-168);x.bezierCurveTo(-130,-140,-100,-128,-70,-132);x.bezierCurveTo(-20,-122,40,-122,72,-132);x.bezierCurveTo(105,-140,124,-170,108,-205);x.closePath();x.fill();
  // neck + head
  x.beginPath();x.moveTo(62,-222);x.bezierCurveTo(84,-268,112,-306,148,-326);x.bezierCurveTo(160,-332,172,-326,178,-316);x.bezierCurveTo(196,-298,214,-280,222,-266);x.bezierCurveTo(226,-256,214,-248,202,-252);x.bezierCurveTo(190,-256,176,-262,166,-270);x.bezierCurveTo(150,-250,128,-212,116,-178);x.closePath();x.fill();
  // mane
  x.fillStyle=dark;x.beginPath();x.moveTo(60,-226);x.bezierCurveTo(84,-272,112,-310,150,-330);x.lineTo(158,-322);x.bezierCurveTo(122,-298,96,-262,78,-214);x.closePath();x.fill();
  // ear, eye, nostril
  x.fillStyle=sh(-.1);x.beginPath();x.moveTo(152,-326);x.lineTo(150,-350);x.lineTo(163,-328);x.closePath();x.fill();
  x.fillStyle='#120c08';x.beginPath();x.ellipse(176,-304,5,4,.4,0,6.28);x.fill();x.beginPath();x.ellipse(214,-262,3.5,2.5,.6,0,6.28);x.fill();
  // near legs
  leg(84,-150,.3*g,70,74,0);leg(-90,-150,-.3*g,64,80,1);
  x.restore()}
function donkey(cx,by,s,t=0,ph=0){x.save();x.translate(cx,by);x.scale(s,s);const col='#7a7068',sh=a=>shd(col,a),g=Math.sin(t*5+ph)*.2;
  [[-60,g],[50,-g],[-40,-g],[70,g]].forEach(([lx,a])=>{x.save();x.translate(lx,-90);x.rotate(a);x.fillStyle=sh(-.2);x.fillRect(-7,0,14,90);x.restore()});
  x.beginPath();x.ellipse(0,-110,85,38,0,0,6.28);x.fillStyle=sh(0);x.fill();x.beginPath();x.moveTo(60,-130);x.quadraticCurveTo(95,-180,120,-185);x.lineTo(150,-150);x.quadraticCurveTo(120,-130,100,-110);x.closePath();x.fill();
  x.fillStyle=sh(.2);x.beginPath();x.ellipse(140,-160,18,12,.5,0,6.28);x.fill();x.fillStyle=sh(-.2);x.beginPath();x.ellipse(108,-205,8,28,-.3,0,6.28);x.ellipse(122,-202,8,28,.1,0,6.28);x.fill();x.restore()}
// Surya dev: golden halo, crown, lotus in both hands (traditional)
const SURYA=person({skin:'#d9a25a',top:'bare',bottom:'dhoti',botCol:'#d4401c',border:'#e0b020',waist:'#e0b020',crown:mukut('#e8b828','#c0181a'),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#1a1410'),tilak:'#f4e3b0',
  prop:(g,L,R,u)=>{[L,R].forEach(A=>{g.save();g.translate(A.wx,A.wy-u*.25);for(let k=0;k<8;k++){g.rotate(Math.PI/4);g.fillStyle=k%2?'#f4a0b0':'#e8708a';g.beginPath();g.ellipse(0,-u*.1,u*.06,u*.14,0,0,6.28);g.fill()}g.fillStyle='#e8c040';g.beginPath();g.arc(0,0,u*.05,0,6.28);g.fill();g.restore()})}});
function halo(cx,cy,r,t){x.save();x.translate(cx,cy);x.rotate(t*.1);for(let i=0;i<24;i++){x.rotate(Math.PI/12);x.fillStyle='rgba(255,200,80,.35)';x.beginPath();x.moveTo(-10,-r*.6);x.lineTo(0,-r);x.lineTo(10,-r*.6);x.closePath();x.fill()}x.restore();glowAt(cx,cy,r*.9,'rgba(255,210,120,.55)')}
// Konark-style stone wheel
function stoneWheel(cx,cy,r,rot=0,shadowAng=null){x.save();x.translate(cx,cy);const st='#9a6a4a',dk='#5a3a26',lt='#c8946a';x.fillStyle=dk;x.beginPath();x.arc(0,0,r*1.04,0,6.28);x.fill();
  x.lineWidth=r*.12;x.strokeStyle=st;x.beginPath();x.arc(0,0,r*.92,0,6.28);x.stroke();x.strokeStyle=lt;x.lineWidth=3;for(let k=0;k<48;k++){const a=k/48*6.28;x.beginPath();x.moveTo(Math.cos(a)*r*.86,Math.sin(a)*r*.86);x.lineTo(Math.cos(a)*r*.98,Math.sin(a)*r*.98);x.stroke()}
  x.rotate(rot);for(let k=0;k<16;k++){const a=k/16*6.28,thick=k%2===0;x.save();x.rotate(a);x.fillStyle=thick?st:shd(st,-.15);x.fillRect(-(thick?r*.05:r*.025),r*.14,thick?r*.1:r*.05,r*.72);if(thick){x.fillStyle=lt;x.beginPath();x.arc(0,r*.5,r*.07,0,6.28);x.fill();x.fillStyle=dk;x.beginPath();x.arc(0,r*.5,r*.035,0,6.28);x.fill()}x.restore()}
  x.fillStyle=st;x.beginPath();x.arc(0,0,r*.17,0,6.28);x.fill();x.fillStyle=dk;x.beginPath();x.arc(0,0,r*.07,0,6.28);x.fill();x.restore();
  if(shadowAng!==null){x.save();x.translate(cx,cy);x.rotate(shadowAng);x.fillStyle='rgba(20,10,4,.55)';x.beginPath();x.moveTo(-6,0);x.lineTo(-14,r*.85);x.lineTo(14,r*.85);x.lineTo(6,0);x.closePath();x.fill();x.restore()}}
// Kashmir: houses with steep roofs, chinar silhouettes
function kashHouse(cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#6a4a3a';x.fillRect(-120,-180,240,180);x.fillStyle='#3a2a20';for(let i=0;i<3;i++)x.fillRect(-90+i*70,-140,40,50);x.fillStyle='#4a4a52';x.beginPath();x.moveTo(-150,-180);x.lineTo(0,-300);x.lineTo(150,-180);x.closePath();x.fill();x.fillStyle='#f4f6f8';x.beginPath();x.moveTo(-150,-180);x.lineTo(0,-300);x.lineTo(150,-180);x.lineTo(130,-190);x.lineTo(0,-286);x.lineTo(-130,-190);x.closePath();x.fill();
  x.fillStyle='rgba(255,190,110,.7)';x.fillRect(-90,-140,40,50);x.restore()}
function kangri(cx,cy,s,t,glow=1){x.save();x.translate(cx,cy);x.scale(s,s);if(glow)glowAt(0,-20,140,'rgba(255,140,40,'+(.35*glow)+')');x.strokeStyle='#a8844a';x.lineWidth=6;for(let i=-4;i<=4;i++){x.beginPath();x.moveTo(i*14,40);x.quadraticCurveTo(i*18,0,i*12,-30);x.stroke()}
  x.beginPath();x.ellipse(0,40,62,16,0,0,6.28);x.strokeStyle='#8a6a3a';x.stroke();x.beginPath();x.moveTo(-50,-30);x.quadraticCurveTo(0,-110,50,-30);x.lineWidth=7;x.stroke();x.fillStyle='#8a4a2a';x.beginPath();x.ellipse(0,-28,52,16,0,0,6.28);x.fill();
  for(let i=0;i<9;i++){x.fillStyle=i%3?'#ff7a2a':'#ffc040';x.beginPath();x.arc(-30+hash(i)*60,-30+Math.sin(t*4+i)*2,6+hash(i+2)*5,0,6.28);x.fill()}x.restore()}
// forge + sword
function forgeGlow(cx,cy,t,s=1){x.save();x.translate(cx,cy);x.scale(s,s);glowAt(0,0,320,'rgba(255,120,30,.55)');x.fillStyle='#3a2a20';x.beginPath();x.ellipse(0,40,200,60,0,0,6.28);x.fill();for(let i=0;i<30;i++){x.fillStyle=i%3?'#ff6a1a':'#ffd060';x.beginPath();x.arc(-150+hash(i)*300,20+hash(i+1)*20+Math.sin(t*6+i)*4,8+hash(i+2)*10,0,6.28);x.fill()}
  for(let i=0;i<20;i++){const p=((t*.8+hash(i))%1);x.fillStyle='rgba(255,200,90,'+(1-p)+')';x.beginPath();x.arc(-80+hash(i+3)*160+Math.sin(t*3+i)*20,-p*400,3,0,6.28);x.fill()}x.restore()}
function sword(cx,cy,len,ang,glint=0){x.save();x.translate(cx,cy);x.rotate(ang);const g=x.createLinearGradient(0,-20,0,20);g.addColorStop(0,'#d8dce4');g.addColorStop(.5,'#8a909a');g.addColorStop(1,'#4a4e58');x.fillStyle=g;x.beginPath();x.moveTo(0,-14);x.quadraticCurveTo(len*.6,-26,len,0);x.quadraticCurveTo(len*.6,6,0,14);x.closePath();x.fill();
  x.save();x.clip();x.strokeStyle='rgba(40,44,52,.35)';x.lineWidth=2;for(let i=0;i<40;i++){x.beginPath();for(let k=0;k<=20;k++)x.lineTo(k*len/20,-16+i*1.2+Math.sin(k*.9+i*.7)*4);x.stroke()}if(glint>0){const gx=len*glint;const gg=x.createLinearGradient(gx-60,0,gx+60,0);gg.addColorStop(0,'rgba(255,255,255,0)');gg.addColorStop(.5,'rgba(255,255,255,.8)');gg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gg;x.fillRect(gx-60,-30,120,60)}x.restore();
  x.fillStyle='#c9a227';x.fillRect(-14,-34,14,68);x.fillStyle='#3a2414';x.fillRect(-110,-10,96,20);x.fillStyle='#c9a227';x.beginPath();x.arc(-114,0,14,0,6.28);x.fill();x.restore()}
// generic two-figure stage backdrop (warm dusk)
function dusk(c=['#1c1426','#6a2e2a','#c8642a','#2a160c']){skyV(c);glowAt(540,900,700,'rgba(255,200,130,.35)');x.fillStyle='#24140a';x.beginPath();x.moveTo(0,1420);x.quadraticCurveTo(540,1360,W,1420);x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.fill()}
function LIVE(per,poseFn){const L=liveFig(per,poseFn);return L}
function putLive(L,lt,t,cx,feet,h,a=1){L.draw(lt,t);if(typeof BIGF!=='undefined'&&BIGF&&feet>=1380){const k=typeof BIGK!=='undefined'?BIGK:1.7;feet=1770-(1500-feet)*.5;h=Math.min(1120,h*k);cx=Math.max(170,Math.min(910,540+(cx-540)*1.12))}putFig(L.img,cx,feet,h,a)}
// ---- realistic demoiselle crane (side view, painted). by = feet y. s=1 -> ~420 px tall ----
function crane2(cx,by,s,t,ph=0,flip=1,mode='stand'){x.save();x.translate(cx,by);x.scale(s*flip,s);
  const peck=mode==='peck'?Math.max(0,Math.sin(t*1.1+ph))**2:0, bob=Math.sin(t*1.6+ph)*3, step=mode==='walk'?Math.sin(t*3+ph):0;
  // shadow
  x.fillStyle='rgba(40,25,10,.28)';x.beginPath();x.ellipse(0,0,95,12,0,0,6.28);x.fill();
  // legs (thigh hidden under body, visible tibia + tarsus with backward knee)
  x.strokeStyle='#2a2826';x.lineCap='round';
  const leg=(hx,a)=>{x.lineWidth=7;x.beginPath();x.moveTo(hx,-205);x.lineTo(hx+6+a*14,-110);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(hx+6+a*14,-110);x.lineTo(hx+a*30,-4);x.stroke();x.lineWidth=4;x.beginPath();x.moveTo(hx+a*30-14,0);x.lineTo(hx+a*30+18,0);x.stroke()};
  leg(-14,-step);leg(12,step);
  x.translate(0,bob);
  // drooping tertial plumes (tail)
  const pl=x.createLinearGradient(-150,-230,-60,-150);pl.addColorStop(0,'#4a4c52');pl.addColorStop(1,'#7c818a');x.fillStyle=pl;
  x.beginPath();x.moveTo(-40,-250);x.bezierCurveTo(-120,-250,-170,-215,-185,-160);x.bezierCurveTo(-150,-185,-110,-190,-70,-195);x.closePath();x.fill();
  x.strokeStyle='rgba(40,42,48,.6)';x.lineWidth=2;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-60,-235+i*8);x.quadraticCurveTo(-130,-225+i*6,-175+i*6,-170+i*3);x.stroke()}
  // body
  const bg=x.createLinearGradient(0,-300,0,-190);bg.addColorStop(0,'#b8bec6');bg.addColorStop(1,'#8a9098');x.fillStyle=bg;
  x.beginPath();x.moveTo(70,-270);x.bezierCurveTo(40,-305,-60,-300,-95,-255);x.bezierCurveTo(-110,-225,-70,-195,-10,-195);x.bezierCurveTo(40,-195,80,-225,70,-270);x.closePath();x.fill();
  // wing feather lines
  x.strokeStyle='rgba(90,96,104,.7)';x.lineWidth=2.5;for(let i=0;i<5;i++){x.beginPath();x.moveTo(40-i*22,-275+i*3);x.quadraticCurveTo(0-i*20,-245,-60-i*8,-225+i*4);x.stroke()}
  // neck (black, S-curve) with breast plume
  x.save();x.translate(60,-262);x.rotate(peck*1.15);
  x.fillStyle='#17171a';x.beginPath();x.moveTo(-14,10);x.bezierCurveTo(10,-40,30,-90,18,-150);x.lineTo(36,-152);x.bezierCurveTo(50,-90,30,-30,22,14);x.closePath();x.fill();
  // breast plumes hanging
  x.beginPath();x.moveTo(-6,-20);x.bezierCurveTo(30,-10,40,50,26,110);x.bezierCurveTo(14,60,0,30,-14,10);x.closePath();x.fill();
  x.strokeStyle='rgba(60,60,66,.8)';x.lineWidth=1.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(6+i*5,-5);x.quadraticCurveTo(28+i*3,40,22+i*2,100-i*10);x.stroke()}
  // head
  x.translate(28,-160);x.fillStyle='#202024';x.beginPath();x.ellipse(0,0,20,16,-.2,0,6.28);x.fill();x.fillStyle='#8c9098';x.beginPath();x.ellipse(-2,-10,10,6,-.2,0,6.28);x.fill();
  // white ear tuft
  x.fillStyle='#f4f4f2';x.beginPath();x.moveTo(6,-2);x.bezierCurveTo(-14,-6,-40,4,-62,22);x.bezierCurveTo(-36,14,-14,12,4,6);x.closePath();x.fill();
  // beak + eye
  x.fillStyle='#b8a46a';x.beginPath();x.moveTo(16,-4);x.lineTo(50,4);x.lineTo(16,6);x.closePath();x.fill();
  x.fillStyle='#d02a1c';x.beginPath();x.arc(8,-3,3.6,0,6.28);x.fill();x.fillStyle='#000';x.beginPath();x.arc(8,-3,1.6,0,6.28);x.fill();
  x.restore();x.restore()}
// flying demoiselle crane silhouette with neck and trailing legs
function craneFly2(cx,cy,s,t,ph=0,flip=1){const f=Math.sin(t*5+ph);x.save();x.translate(cx,cy);x.scale(s*flip,s);
  x.strokeStyle='#2a2a30';x.lineCap='round';x.lineWidth=5;x.beginPath();x.moveTo(-40,2);x.lineTo(-120,10);x.stroke();
  x.fillStyle='#8a9098';x.beginPath();x.ellipse(0,0,48,15,0,0,6.28);x.fill();
  x.fillStyle='#17171a';x.beginPath();x.moveTo(30,-6);x.lineTo(110,-10);x.lineTo(110,0);x.lineTo(30,8);x.closePath();x.fill();x.beginPath();x.ellipse(116,-5,10,8,0,0,6.28);x.fill();
  x.fillStyle='#f4f4f2';x.beginPath();x.moveTo(116,-6);x.lineTo(96,-12);x.lineTo(100,-4);x.closePath();x.fill();
  x.fillStyle='#6a7078';const wy=-70*f;
  x.beginPath();x.moveTo(-14,-4);x.quadraticCurveTo(-10,wy*.6,-40,wy);x.lineTo(-10,wy*1.05);x.quadraticCurveTo(20,wy*.5,22,-4);x.closePath();x.fill();
  x.fillStyle='#2a2c30';x.beginPath();x.moveTo(-40,wy);x.lineTo(-10,wy*1.05);x.lineTo(-34,wy*1.25);x.closePath();x.fill();
  x.restore()}
// chugga ghar: walled feeding enclosure seen from slight top, with scattered grain
function chugga(cx,cy,rw,rh,t){x.save();
  x.fillStyle='#c79a5c';x.beginPath();x.ellipse(cx,cy,rw,rh,0,0,6.28);x.fill();
  for(let i=0;i<500;i++){const a=hash(i)*6.28,r=Math.sqrt(hash(i+9));x.fillStyle=i%3?'#e8d39a':'#f4e6b8';x.fillRect(cx+Math.cos(a)*rw*.92*r,cy+Math.sin(a)*rh*.9*r,4,3)}
  // back wall
  const wall=(a0,a1,col)=>{x.fillStyle=col;x.beginPath();for(let a=a0;a<=a1+1e-6;a+=.05)x.lineTo(cx+Math.cos(a)*rw,cy+Math.sin(a)*rh-34);for(let a=a1;a>=a0-1e-6;a-=.05)x.lineTo(cx+Math.cos(a)*rw,cy+Math.sin(a)*rh);x.closePath();x.fill()};
  wall(Math.PI,2*Math.PI,'#a87a48');x.strokeStyle='rgba(80,50,25,.45)';x.lineWidth=2;for(let a=Math.PI;a<2*Math.PI;a+=.18){x.beginPath();x.moveTo(cx+Math.cos(a)*rw,cy+Math.sin(a)*rh-34);x.lineTo(cx+Math.cos(a)*rw,cy+Math.sin(a)*rh);x.stroke()}
  x.restore()}
function chuggaFront(cx,cy,rw,rh){x.save();x.fillStyle='#b88a54';x.beginPath();for(let a=0;a<=Math.PI+1e-6;a+=.05)x.lineTo(cx+Math.cos(a)*rw,cy+Math.sin(a)*rh-30);for(let a=Math.PI;a>=-1e-6;a-=.05)x.lineTo(cx+Math.cos(a)*rw,cy+Math.sin(a)*rh);x.closePath();x.fill();
  x.fillStyle='#d4aa70';x.beginPath();for(let a=0;a<=Math.PI+1e-6;a+=.05)x.lineTo(cx+Math.cos(a)*rw,cy+Math.sin(a)*rh-30);for(let a=Math.PI;a>=-1e-6;a-=.05)x.lineTo(cx+Math.cos(a)*(rw-10),cy+Math.sin(a)*(rh-6)-30);x.closePath();x.fill();
  x.strokeStyle='rgba(80,50,25,.4)';x.lineWidth=2;for(let a=.1;a<Math.PI;a+=.16){x.beginPath();x.moveTo(cx+Math.cos(a)*rw,cy+Math.sin(a)*rh-30);x.lineTo(cx+Math.cos(a)*rw,cy+Math.sin(a)*rh);x.stroke()}x.restore()}
function bigT(cx,feet,h){if(typeof BIGF!=='undefined'&&BIGF&&feet>=1380){const k=typeof BIGK!=='undefined'?BIGK:1.7;feet=1770-(1500-feet)*.5;h=Math.min(1120,h*k);cx=Math.max(170,Math.min(910,540+(cx-540)*1.12))}return [cx,feet,h]}
function handPos(L,cx,feet,h,i=1){const [c2,f2,h2]=bigT(cx,feet,h);const s=h2/1400,hd=L.img._hands;if(!hd)return [c2,f2-h2*.5];const [hx,hy]=hd[i];return [c2-RFW*s/2+hx*s,f2-RFOOT*s+hy*s]}
// golden chariot of Surya riding on clouds; (cx,floorY) = chariot floor centre; s = scale; draws horses/donkeys in front (to the left)
function suryaRath(cx,fy,s,t,o={}){x.save();x.translate(cx,fy);x.scale(s,s);
  cloudPuffs(t,-560,120,1000,o.cloud||'rgba(255,236,210,.85)');
  const n=o.n||3;for(let i=0;i<n;i++){const hx=-260-i*170,hy=95+ (i%2)*18;
    x.strokeStyle='#8a6420';x.lineWidth=5;x.beginPath();x.moveTo(-150,10);x.quadraticCurveTo(-200,-20,hx-50,hy-150);x.stroke();
    x.save();x.translate(hx,hy);x.scale(-1,1);if(o.donkey)donkey(0,0,1.0,t,i);else horse(0,0,.8,'#f0e8d8',t,i,1);x.restore()}
  // chariot body
  const g=x.createLinearGradient(0,-120,0,40);g.addColorStop(0,'#f0c860');g.addColorStop(1,'#9a6a18');x.fillStyle=g;
  x.beginPath();x.moveTo(-170,-110);x.quadraticCurveTo(-190,30,-120,40);x.lineTo(170,40);x.quadraticCurveTo(200,-60,160,-110);x.closePath();x.fill();
  x.strokeStyle='#6a4410';x.lineWidth=4;x.stroke();for(let i=-2;i<=2;i++){x.fillStyle='#ffe8a0';x.beginPath();x.arc(i*55,-40,9,0,6.28);x.fill()}
  // wheel
  const ang=t*1.2;x.save();x.translate(40,70);x.rotate(ang);x.strokeStyle='#7a4a10';x.lineWidth=12;x.beginPath();x.arc(0,0,105,0,6.28);x.stroke();x.lineWidth=6;for(let i=0;i<8;i++){const a=i/8*6.28;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*100,Math.sin(a)*100);x.stroke()}x.fillStyle='#f0c860';x.beginPath();x.arc(0,0,18,0,6.28);x.fill();x.restore();
  x.restore()}
function cloudPuffs(t,x0,y0,w,col){x.fillStyle=col;for(let i=0;i<9;i++){const px=x0+i*w/8+Math.sin(t*.5+i)*10,py=y0+(i%3)*20;x.beginPath();x.ellipse(px,py,90,46,0,0,6.28);x.fill()}}
function mouthPos(cx,feet,h){const [c2,f2,h2]=bigT(cx,feet,h);return [c2,f2-h2*.745]}

function elbowPos(L,cx,feet,h,i=1){const [c2,f2,h2]=bigT(cx,feet,h);const s=h2/1400,e=L.img._elb;return [c2-RFW*s/2+e[i][0]*s,f2-RFOOT*s+e[i][1]*s]}
function hammerIn(L,cx,feet,h,i){const [hx,hy]=handPos(L,cx,feet,h,i),[ex,ey]=elbowPos(L,cx,feet,h,i);let dx=hx-ex,dy=hy-ey;const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;const k=h/600;
  const tx=hx+dx*95*k,ty=hy+dy*95*k;x.save();x.lineCap='round';x.strokeStyle='#5a3a1c';x.lineWidth=11*k;x.beginPath();x.moveTo(hx-dx*12*k,hy-dy*12*k);x.lineTo(tx,ty);x.stroke();
  x.translate(tx,ty);x.rotate(Math.atan2(dy,dx));x.fillStyle='#4a4e56';x.fillRect(-14*k,-34*k,30*k,68*k);x.fillStyle='#7a808a';x.fillRect(-14*k,-34*k,30*k,10*k);x.restore()}
