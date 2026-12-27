// ===== real.js — mature, realistic-proportion painted characters with a smooth joint rig (front view) =====
// person(spec) -> {draw(g,pose)} ; figure canvas 520x1400, feet at y=1370. Head height 150 => ~7.8 heads tall (adult).
// pose: {lsh,lel,rsh,rel (arm angles, 0 = hanging), lhip,rhip,lkn,rkn, lean, head, turn(-1..1), breath(0..1), blink(0..1), mouth(0..1)}
const RFW=1300,RFH=1900,RFOOT=1850;
function hx2rgb(h){h=h.replace('#','');if(h.length==3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255]}
function shd(h,a){const [r,g,b]=hx2rgb(h);const f=a<0?0:255,k=Math.abs(a);return 'rgb('+Math.round(r+(f-r)*k)+','+Math.round(g+(f-g)*k)+','+Math.round(b+(f-b)*k)+')'}
function rgba(h,al){const [r,g,b]=hx2rgb(h);return 'rgba('+r+','+g+','+b+','+al+')'}
const PI=Math.PI;
// shaded tapered tube between two joints (light from upper-left)
function tube(g,x1,y1,x2,y2,w1,w2,col,o={}){const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  g.beginPath();const a=Math.atan2(dy,dx);g.arc(x1,y1,w1,a+PI/2,a-PI/2,false);g.lineTo(x2+nx*-w2*-1*0+(-nx)*w2*0+x2*0,y2*0+0);g.closePath();g.beginPath();
  g.moveTo(x1+nx*w1,y1+ny*w1);g.quadraticCurveTo((x1+x2)/2+nx*(w1+w2)/2*(o.bulge||1.08),(y1+y2)/2+ny*(w1+w2)/2*(o.bulge||1.08),x2+nx*w2,y2+ny*w2);
  g.arc(x2,y2,w2,a+PI/2,a-PI/2,true);g.quadraticCurveTo((x1+x2)/2-nx*(w1+w2)/2*(o.bulge||1.08),(y1+y2)/2-ny*(w1+w2)/2*(o.bulge||1.08),x1-nx*w1,y1-ny*w1);g.arc(x1,y1,w1,a-PI/2,a+PI/2,true);g.closePath();
  const sx=(nx<0?1:-1);const gr=g.createLinearGradient(x1+nx*w1*sx*-1,y1+ny*w1*sx*-1,x1-nx*w1*sx*-1,y1-ny*w1*sx*-1);
  gr.addColorStop(0,shd(col,.14));gr.addColorStop(.45,col);gr.addColorStop(1,shd(col,-.32));g.fillStyle=gr;g.fill();
  if(o.line===true){g.strokeStyle=rgba('#1a0e08',.28);g.lineWidth=1.6;g.stroke()}}
function blob(g,x,y,rx,ry,col,rot=0){g.beginPath();g.ellipse(x,y,rx,ry,rot,0,2*PI);const gr=g.createRadialGradient(x-rx*.35,y-ry*.4,1,x,y,Math.max(rx,ry)*1.1);gr.addColorStop(0,shd(col,.16));gr.addColorStop(.6,col);gr.addColorStop(1,shd(col,-.3));g.fillStyle=gr;g.fill()}
function dirv(a,side){return [side*Math.sin(a),Math.cos(a)]}// side -1 = viewer-left limb swings left when a>0
function smoothPose(a,b,k){const o={};const kk=k<=0?0:k>=1?1:k*k*(3-2*k);for(const n in a)o[n]=a[n]+((b[n]??a[n])-a[n])*kk;for(const n in b)if(o[n]===undefined)o[n]=b[n];return o}
const P0={lsh:.1,lel:.08,rsh:.1,rel:.08,lhip:.04,rhip:.04,lkn:0,rkn:0,lean:0,head:0,turn:0,breath:0,blink:0,mouth:0};
// ---------- hands & feet ----------
function hand(g,x,y,a,side,s,col,form){g.save();g.translate(x,y);g.rotate(Math.atan2(a[1],a[0])-PI/2);
  if(form==='fist'){blob(g,0,s*.32,s*.3,s*.36,col)}
  else{g.beginPath();g.moveTo(-s*.26,0);g.quadraticCurveTo(-s*.32,s*.5,-s*.22,s*.82);g.quadraticCurveTo(0,s*1.0,s*.22,s*.82);g.quadraticCurveTo(s*.32,s*.5,s*.26,0);g.closePath();
    const gr=g.createLinearGradient(-s*.3,0,s*.3,0);gr.addColorStop(0,shd(col,.12));gr.addColorStop(1,shd(col,-.28));g.fillStyle=gr;g.fill();g.strokeStyle=rgba('#1a0e08',.3);g.lineWidth=1.4;g.stroke();
    g.strokeStyle=rgba('#1a0e08',.22);g.lineWidth=1.2;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*s*.09,s*.5);g.lineTo(i*s*.1,s*.86);g.stroke()}
    g.beginPath();g.ellipse(-side*s*.27,s*.32,s*.08,s*.22,side*.5,0,2*PI);g.fillStyle=shd(col,-.08);g.fill()}
  g.restore()}
function foot(g,x,y,side,s,col,shoe){g.beginPath();g.ellipse(x+side*s*.12,y-s*.06,s*.36,s*.13,side*.25,0,2*PI);const gr=g.createLinearGradient(0,y-s*.2,0,y+s*.05);gr.addColorStop(0,shd(shoe||col,.1));gr.addColorStop(1,shd(shoe||col,-.35));g.fillStyle=gr;g.fill();g.strokeStyle=rgba('#1a0e08',.3);g.lineWidth=1.4;g.stroke()}
// ---------- head ----------
function face(g,cx,cy,u,sp,ps){const rx=u*.38,ry=u*.5,sk=sp.skin,t=(ps.turn||0)*u*.06;g.save();g.translate(cx,cy);g.rotate(ps.head||0);
  if(sp.hairBack)sp.hairBack(g,u,sp);
  // ears
  [[-1],[1]].forEach(([s])=>{g.beginPath();g.ellipse(s*rx*.98,u*.02,u*.07,u*.12,0,0,2*PI);g.fillStyle=shd(sk,-.12);g.fill();g.strokeStyle=rgba('#1a0e08',.25);g.lineWidth=1.2;g.stroke()});
  if(sp.kundal){[[-1],[1]].forEach(([s])=>{g.beginPath();g.arc(s*rx*1.0,u*.17,u*.06,0,2*PI);g.strokeStyle='#d4a017';g.lineWidth=u*.025;g.stroke()})}
  // skull + jaw
  g.beginPath();g.moveTo(-rx,-ry*.15);g.bezierCurveTo(-rx,-ry*1.05,rx,-ry*1.05,rx,-ry*.15);g.bezierCurveTo(rx,ry*.45,rx*.55,ry*.95,0,ry*1.0);g.bezierCurveTo(-rx*.55,ry*.95,-rx,ry*.45,-rx,-ry*.15);g.closePath();
  let gr=g.createRadialGradient(-rx*.3+t,-ry*.25,u*.05,0,0,u*.6);gr.addColorStop(0,shd(sk,.14));gr.addColorStop(.55,sk);gr.addColorStop(1,shd(sk,-.3));g.fillStyle=gr;g.fill();g.strokeStyle=rgba('#1a0e08',.32);g.lineWidth=1.6;g.stroke();
  if(sp.vanar){// Hanuman ji: broad 'hanu' jaw + soft muzzle, blended into the face (no hard disc)
    g.beginPath();g.moveTo(-rx*.95,ry*.05);g.bezierCurveTo(-rx*1.18,ry*.75,-rx*.6,ry*1.18,t,ry*1.12);g.bezierCurveTo(rx*.6,ry*1.18,rx*1.18,ry*.75,rx*.95,ry*.05);g.bezierCurveTo(rx*.5,ry*.32,-rx*.5,ry*.32,-rx*.95,ry*.05);g.closePath();
    gr=g.createLinearGradient(0,ry*.05,0,ry*1.15);gr.addColorStop(0,rgba(sp.muzzle,0));gr.addColorStop(.35,sp.muzzle);gr.addColorStop(1,shd(sp.muzzle,-.22));g.fillStyle=gr;g.fill();
    g.beginPath();g.moveTo(-rx*.95,ry*.3);g.bezierCurveTo(-rx*1.15,ry*.8,-rx*.6,ry*1.16,t,ry*1.12);g.bezierCurveTo(rx*.6,ry*1.16,rx*1.15,ry*.8,rx*.95,ry*.3);g.strokeStyle=rgba('#3a1408',.35);g.lineWidth=1.6;g.stroke()
    // protruding snout
    g.beginPath();g.ellipse(t,ry*.6,rx*.56,ry*.4,0,0,2*PI);gr=g.createRadialGradient(t-rx*.15,ry*.45,2,t,ry*.62,rx*.62);gr.addColorStop(0,shd(sp.muzzle,.22));gr.addColorStop(.7,sp.muzzle);gr.addColorStop(1,shd(sp.muzzle,-.18));g.fillStyle=gr;g.fill();g.strokeStyle=rgba('#3a1408',.3);g.lineWidth=1.4;g.stroke();
    g.beginPath();g.moveTo(t-rx*.42,ry*.74);g.quadraticCurveTo(t,ry*.86,t+rx*.42,ry*.74);g.strokeStyle=rgba('#3a1006',.6);g.lineWidth=2.2;g.stroke();
    g.beginPath();g.ellipse(t,ry*.38,rx*.3,ry*.12,0,0,2*PI);g.fillStyle=shd(sp.muzzle,-.12);g.fill();g.fillStyle=rgba('#1a0604',.6);[[-1],[1]].forEach(([s2])=>{g.beginPath();g.ellipse(t+s2*rx*.13,ry*.42,rx*.06,ry*.035,s2*.3,0,2*PI);g.fill()})}
  // cheek / temple shadow
  g.fillStyle=rgba('#2a1206',.10);g.beginPath();g.ellipse(rx*.62,ry*.2,rx*.3,ry*.45,0,0,2*PI);g.fill();
  // eyes
  const XP=(window.EXOF&&!sp.murti?window.EXOF(sp):null)||{};const eo=XP.eye||1,lo=XP.low||0;const ey=-ry*.05,es=rx*.42;[[-1],[1]].forEach(([s])=>{const ex=s*es+t;g.save();
    g.beginPath();g.moveTo(ex-u*.075,ey);g.quadraticCurveTo(ex,ey-u*.05*eo,ex+u*.075,ey);g.quadraticCurveTo(ex,ey+u*.035*eo*(1-lo),ex-u*.075,ey);g.closePath();
    g.fillStyle=sp.murti?'#f4f0e6':'#f2ece2';g.fill();g.save();g.clip();
    const bl=ps.blink||0;g.beginPath();g.arc(ex+t*.5+(XP.look||0)*u*.015,ey,u*(sp.murti?.032:.03),0,2*PI);g.fillStyle=sp.murti?'#111':'#4a2a14';g.fill();g.strokeStyle='rgba(20,8,4,.6)';g.lineWidth=u*.006;g.stroke();g.beginPath();g.arc(ex+t*.5,ey,u*.014,0,2*PI);g.fillStyle='#0a0604';g.fill();
    g.beginPath();g.arc(ex+t*.5-u*.01,ey-u*.012,u*.007,0,2*PI);g.fillStyle='rgba(255,255,255,.85)';g.fill();
    if(bl>0){g.fillStyle=shd(sk,-.05);g.fillRect(ex-u*.09,ey-u*.06,u*.18,u*.1*bl)}g.restore();
    g.beginPath();g.moveTo(ex-u*.08,ey+u*.002);g.quadraticCurveTo(ex,ey-u*.056,ex+u*.08,ey-u*.004);g.strokeStyle='#1a0e08';g.lineWidth=u*.016;g.stroke();// upper lid
    g.beginPath();g.moveTo(ex-u*.06,ey+u*.03);g.quadraticCurveTo(ex,ey+u*.045,ex+u*.06,ey+u*.025);g.strokeStyle=rgba('#1a0e08',.25);g.lineWidth=1;g.stroke();if(sp.female){g.strokeStyle='#1a0e08';g.lineWidth=u*.008;g.beginPath();g.moveTo(ex+s*u*.075,ey-u*.002);g.lineTo(ex+s*u*.1,ey-u*.022);g.stroke()}
    // brow
    const br=(XP.brow||0)*u*.03,inn=(XP.inner||0)*u*.025*(s<0?1:-1);g.beginPath();g.moveTo(ex-u*.085,ey-u*.075-br-(s>0?inn:0)*0-(s<0?0:0)+(s>0?-inn:inn)*0);g.moveTo(ex-u*.085,ey-u*.075-br+(s>0?inn:0));g.quadraticCurveTo(ex,ey-u*(sp.vanar?.11:.105)-br*1.2,ex+u*.09,ey-u*.07-br+(s<0?-inn:0));g.strokeStyle=sp.browCol||'#1c120c';g.lineWidth=u*(sp.female?.014:sp.vanar?.03:.024);g.lineCap='round';g.stroke();g.restore()});
  if(sp.vanar){g.fillStyle=rgba('#3a1408',.25);g.beginPath();g.ellipse(t,ey-u*.085,rx*.8,u*.03,0,0,2*PI);g.fill()}
  if(!sp.vanar){// nose
  g.strokeStyle=rgba('#2a1206',.38);g.lineWidth=1.6;g.beginPath();g.moveTo(t-u*.02,ey+u*.02);g.quadraticCurveTo(t-u*.035,ry*.3,t-u*.045,ry*.36);g.stroke();
  g.fillStyle=rgba('#2a1206',.16);g.beginPath();g.ellipse(t+u*.03,ry*.28,u*.03,u*.07,0,0,2*PI);g.fill();
  g.beginPath();g.ellipse(t,ry*.38,u*(sp.vanar?.075:.06),u*.028,0,0,2*PI);g.fillStyle=shd(sp.vanar?sp.muzzle:sk,-.08);g.fill();
  g.fillStyle=rgba('#1a0806',.55);[[-1],[1]].forEach(([s])=>{g.beginPath();g.ellipse(t+s*u*.03,ry*.4,u*.014,u*.009,0,0,2*PI);g.fill()});
  }
  // moustache / beard
  if(sp.beard){g.fillStyle=sp.beard;g.beginPath();g.moveTo(-rx*.9,ry*.1);g.bezierCurveTo(-rx*.95,ry*1.15,rx*.95,ry*1.15,rx*.9,ry*.1);g.bezierCurveTo(rx*.6,ry*.75,-rx*.6,ry*.75,-rx*.9,ry*.1);g.fill()}
  if(sp.mous){g.fillStyle=sp.mous;g.beginPath();g.moveTo(t-u*.11,ry*.56);g.quadraticCurveTo(t-u*.06,ry*.45,t,ry*.5);g.quadraticCurveTo(t+u*.06,ry*.45,t+u*.11,ry*.56);g.quadraticCurveTo(t,ry*.53,t-u*.11,ry*.56);g.fill()}
  if(!sp.vanar){// lips
  const my=ry*(sp.vanar?.62:.6),m=Math.max(ps.mouth||0,XP.open||0),sm=(XP.smile||0)*u*.03;if(sm){g.strokeStyle=rgba('#2a1206',.35);g.lineWidth=1.4;[[-1],[1]].forEach(([s])=>{g.beginPath();g.moveTo(t+s*u*.085,my-u*.012-sm*.4);g.quadraticCurveTo(t+s*u*.1,my+u*.01,t+s*u*.075,my+u*.02);g.stroke()})}g.beginPath();g.moveTo(t-u*.07,my-sm);g.quadraticCurveTo(t,my-u*.02+(XP.frown||0)*u*.012,t+u*.07,my-sm);g.quadraticCurveTo(t,my+u*.012+m*u*.03+sm*.5,t-u*.07,my-sm);g.fillStyle=sp.female?'#9c3a32':shd(sp.vanar?sp.muzzle:sk,-.32);g.fill();
  g.beginPath();g.moveTo(t-u*.06,my+u*.004);g.quadraticCurveTo(t,my+u*.05+m*u*.02,t+u*.06,my+u*.004);g.fillStyle=sp.female?'#b4504a':shd(sp.vanar?sp.muzzle:sk,-.16);g.fill();
  if(m>.1){g.fillStyle='#3a0e0a';g.beginPath();g.ellipse(t,my+u*.012,u*.04,u*.012*m,0,0,2*PI);g.fill()}}
  if(!sp.vanar&&!sp.murti){g.strokeStyle=rgba('#2a1206',.16);g.lineWidth=1.2;[[-1],[1]].forEach(([s])=>{g.beginPath();g.moveTo(t+s*u*.07,ry*.4);g.quadraticCurveTo(t+s*u*.1,ry*.5,t+s*u*.09,ry*.58);g.stroke()});g.fillStyle=rgba('#2a1206',.08);g.beginPath();g.ellipse(t,ry*.86,rx*.3,ry*.08,0,0,2*PI);g.fill();if(sp.female){g.fillStyle='rgba(200,70,70,.10)';[[-1],[1]].forEach(([s])=>{g.beginPath();g.ellipse(t+s*rx*.55,ry*.32,rx*.2,ry*.1,0,0,2*PI);g.fill()})}}
  if(sp.tilak){g.fillStyle=sp.tilak;g.beginPath();g.moveTo(t-u*.014,ey-u*.1);g.lineTo(t+u*.014,ey-u*.1);g.lineTo(t+u*.008,ey-u*.22);g.lineTo(t-u*.008,ey-u*.22);g.fill();g.fillStyle='#c0181a';g.beginPath();g.arc(t,ey-u*.115,u*.012,0,2*PI);g.fill()}
  if(sp.bindi){g.fillStyle='#b01020';g.beginPath();g.arc(t,ey-u*.1,u*.016,0,2*PI);g.fill()}
  if(sp.hair)sp.hair(g,u,sp,rx,ry);
  if(sp.crown)sp.crown(g,u,sp,rx,ry);
  g.restore()}
// hair styles (drawn in head space)
const RH={
 short:(col)=>(g,u,sp,rx,ry)=>{g.beginPath();g.moveTo(-rx*1.02,-ry*.1);g.bezierCurveTo(-rx*1.15,-ry*1.25,rx*1.15,-ry*1.25,rx*1.02,-ry*.1);g.bezierCurveTo(rx*.85,-ry*.55,rx*.2,-ry*.72,-rx*.2,-ry*.6);g.bezierCurveTo(-rx*.6,-ry*.55,-rx*.9,-ry*.45,-rx*1.02,-ry*.1);
   const gr=g.createLinearGradient(0,-ry*1.1,0,-ry*.2);gr.addColorStop(0,shd(col,.18));gr.addColorStop(1,col);g.fillStyle=gr;g.fill()},
 bald:(col)=>(g,u,sp,rx,ry)=>{g.fillStyle=col;g.beginPath();g.ellipse(-rx*.98,-ry*.15,u*.05,u*.1,0,0,2*PI);g.ellipse(rx*.98,-ry*.15,u*.05,u*.1,0,0,2*PI);g.fill();g.beginPath();g.ellipse(0,-ry*.92,u*.04,u*.03,0,0,2*PI);g.fill()},
 bun:(col)=>(g,u,sp,rx,ry)=>{const gr=g.createLinearGradient(0,-ry*1.1,0,0);gr.addColorStop(0,shd(col,.2));gr.addColorStop(1,col);g.fillStyle=gr;
   g.beginPath();g.moveTo(-rx*1.05,ry*.05);g.bezierCurveTo(-rx*1.2,-ry*1.22,rx*1.2,-ry*1.22,rx*1.05,ry*.05);g.bezierCurveTo(rx*.9,-ry*.5,rx*.15,-ry*.72,0,-ry*.62);g.bezierCurveTo(-rx*.15,-ry*.72,-rx*.9,-ry*.5,-rx*1.05,ry*.05);g.fill();
   g.strokeStyle=rgba('#ffffff',.12);g.lineWidth=1.2;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-u*.01,-ry*.65);g.quadraticCurveTo(-rx*.5-i*6,-ry*.9,-rx*.95,-ry*(.1+i*.1));g.stroke();g.beginPath();g.moveTo(u*.01,-ry*.65);g.quadraticCurveTo(rx*.5+i*6,-ry*.9,rx*.95,-ry*(.1+i*.1));g.stroke()}
   g.fillStyle='#c0392b';g.fillRect(-u*.008,-ry*.98,u*.016,ry*.33)},
 bunBack:(col)=>(g,u)=>{blob(g,0,-u*.18,u*.24,u*.2,col);blob(g,u*.16,-u*.3,u*.12,u*.11,col)},
};
// Hanuman ji mukut (tall golden kirita) + Sita/king crowns
function mukut(gold='#d4a017',jewel='#b0182a'){return (g,u,sp,rx,ry)=>{const y0=-ry*.62;
  g.beginPath();g.moveTo(-rx*1.0,y0+u*.06);g.lineTo(-rx*.78,y0-u*.42);g.quadraticCurveTo(0,y0-u*.78,rx*.78,y0-u*.42);g.lineTo(rx*1.0,y0+u*.06);g.quadraticCurveTo(0,y0-u*.04,-rx*1.0,y0+u*.06);g.closePath();
  let gr=g.createLinearGradient(-rx,0,rx,0);gr.addColorStop(0,shd(gold,.35));gr.addColorStop(.4,gold);gr.addColorStop(1,shd(gold,-.4));g.fillStyle=gr;g.fill();g.strokeStyle=shd(gold,-.55);g.lineWidth=1.6;g.stroke();
  g.strokeStyle=shd(gold,-.4);g.lineWidth=1.4;for(let i=1;i<4;i++){g.beginPath();g.moveTo(-rx*(1-.06*i),y0+u*.04-i*u*.13);g.quadraticCurveTo(0,y0-u*.06-i*u*.15,rx*(1-.06*i),y0+u*.04-i*u*.13);g.stroke()}
  g.beginPath();g.moveTo(-u*.05,y0-u*.66);g.quadraticCurveTo(0,y0-u*.95,u*.05,y0-u*.66);g.fillStyle=gold;g.fill();
  [[0,y0-u*.12,u*.045],[-rx*.55,y0-u*.06,u*.025],[rx*.55,y0-u*.06,u*.025],[0,y0-u*.42,u*.03]].forEach(([a,b,r])=>{g.beginPath();g.arc(a,b,r,0,2*PI);g.fillStyle=jewel;g.fill();g.beginPath();g.arc(a-r*.3,b-r*.3,r*.3,0,2*PI);g.fillStyle='rgba(255,255,255,.6)';g.fill()});
  g.beginPath();g.moveTo(-rx*1.02,y0+u*.07);g.quadraticCurveTo(0,y0-u*.02,rx*1.02,y0+u*.07);g.strokeStyle=shd(gold,.3);g.lineWidth=u*.03;g.stroke()}}
function tiara(gold='#d4a017'){return (g,u,sp,rx,ry)=>{const y0=-ry*.7;g.strokeStyle=gold;g.lineWidth=u*.025;g.beginPath();g.moveTo(-rx*.9,y0+u*.1);g.quadraticCurveTo(0,y0-u*.04,rx*.9,y0+u*.1);g.stroke();
  g.beginPath();g.moveTo(-u*.05,y0+u*.02);g.lineTo(0,y0-u*.08);g.lineTo(u*.05,y0+u*.02);g.closePath();g.fillStyle=gold;g.fill();g.beginPath();g.arc(0,y0+u*.0,u*.02,0,2*PI);g.fillStyle='#b0182a';g.fill()}}
// ---------- full figure ----------
// spec: {skin, female, build(1 normal, 1.25 muscular), top:'bare'|'kurta'|'blouse', topCol, bottom:'dhoti'|'saree'|'pants'|'langot', botCol, border, pallu, shawl, janeu, necklace, armband, garland, hair, hairBack, beard, mous, tilak, bindi, crown, vanar, muzzle, tail, gada, kundal}
function person(sp){sp=Object.assign({skin:'#a8714a',build:1,top:'kurta',topCol:'#efe6d4',bottom:'dhoti',botCol:'#efe6d4',u:150},sp);
 return {sp,draw(g,ps){ps=Object.assign({},P0,ps);const u=sp.u,cx=RFW/2,F=RFOOT,b=sp.build,fem=!!sp.female,br=(ps.breath||0);
  const shY=F-u*6.72-br*3,shW=u*(fem?.66:.78)*b,waY=F-u*4.85,waW=u*(fem?.38:.46)*(b>1.1?1.05:1),hiY=F-u*4.15,hiW=u*(fem?.56:.5)*Math.min(b,1.1),knY=F-u*2.05,anY=F-u*.18;
  const lean=ps.lean||0;g.save();g.translate(cx,F);g.rotate(lean);g.translate(-cx,-F);
  const sh=[[cx-shW*.9,shY+u*.08],[cx+shW*.9,shY+u*.08]],hp=[[cx-hiW*.55,hiY],[cx+hiW*.55,hiY]];
  const arm=(side)=>{const i=side<0?0:1,a=side<0?ps.lsh:ps.rsh,e=side<0?ps.lel:ps.rel,[sx,sy]=sh[i];const d1=dirv(a,side),ua=u*1.5,fa=u*1.36;const ex=sx+d1[0]*ua,ey=sy+d1[1]*ua;let d2=dirv(a+e,side);if(d1[1]>.75&&d2[1]<.45&&d2[1]>-.35){const g=Math.sign(d2[0])||1;d2=[g*Math.sin(1.1),Math.cos(1.1)]}let wx=ex+d2[0]*fa,wy=ey+d2[1]*fa;{const lim=cx+side*u*.05;if(side*(wx-lim)<0&&Math.abs(wx-ex)>1e-3){const k=Math.max(.6,Math.min(1,(lim-ex)/(wx-ex)));wx=ex+(wx-ex)*k;wy=ey+(wy-ey)*k}}return {sx,sy,ex,ey,wx,wy,d2}};// 17 Dec: hands never cross the body centre (no X arms)
  const leg=(side)=>{const i=side<0?0:1,a=side<0?ps.lhip:ps.rhip,k=side<0?ps.lkn:ps.rkn,[hx,hy]=hp[i];const d1=dirv(a,side);const kx=hx+d1[0]*(knY-hiY),ky=hy+d1[1]*(knY-hiY);const d2=dirv(a-k,side);const ax=kx+d2[0]*(anY-knY),ay=ky+d2[1]*(anY-knY);return {hx,hy,kx,ky,ax,ay}};
  const L=arm(-1),R=arm(1),LL=leg(-1),RL=leg(1);sp._hands=[[L.wx,L.wy],[R.wx,R.wy]];sp._elb=[[L.ex,L.ey],[R.ex,R.ey]];const sk=sp.skin,sleeve=sp.top==='kurta'?sp.topCol:(sp.top==='blouse'?sp.topCol:null);
  // tail (behind)
  if(sp.tail){g.save();g.lineCap='round';const tx=cx+hiW*.3,ty=hiY;g.beginPath();g.moveTo(tx,ty);g.bezierCurveTo(tx+u*1.9,ty+u*.4,tx+u*2.2,ty-u*2.6,tx+u*1.2,ty-u*3.6);g.quadraticCurveTo(tx+u*.7,ty-u*4.1,tx+u*1.05,ty-u*4.35);
    g.strokeStyle=shd(sp.skin,-.25);g.lineWidth=u*.17;g.stroke();g.strokeStyle=sp.skin;g.lineWidth=u*.12;g.stroke();g.strokeStyle=rgba('#ffffff',.18);g.lineWidth=u*.03;g.stroke();g.restore()}
  // gada behind shoulder
  const gada=()=>{const hx=R.wx,hy=R.wy;g.save();g.translate(hx,hy);g.rotate(ps.gadaA??.42);g.fillStyle='#8a6414';g.fillRect(-u*.04,-u*1.1,u*.08,u*1.4);
    let gr=g.createLinearGradient(-u*.06,0,u*.06,0);gr.addColorStop(0,'#f6d77a');gr.addColorStop(1,'#8a6414');g.fillStyle=gr;g.fillRect(-u*.05,-u*1.1,u*.1,u*1.35);
    const cy=-u*1.55;g.beginPath();g.ellipse(0,cy,u*.42,u*.5,0,0,2*PI);gr=g.createRadialGradient(-u*.14,cy-u*.18,u*.04,0,cy,u*.55);gr.addColorStop(0,'#fff2b0');gr.addColorStop(.4,'#e0b030');gr.addColorStop(1,'#7a5410');g.fillStyle=gr;g.fill();
    g.strokeStyle='rgba(90,60,10,.55)';g.lineWidth=2;for(let k=-2;k<=2;k++){g.beginPath();g.ellipse(0,cy,u*.42*Math.cos(k*.5)*.98,u*.5,0,-PI/2,PI/2,k<0);g.stroke()}
    g.beginPath();g.ellipse(0,cy,u*.44,u*.08,0,0,2*PI);g.fillStyle='#c79a24';g.fill();g.beginPath();g.moveTo(-u*.06,cy-u*.48);g.lineTo(0,cy-u*.72);g.lineTo(u*.06,cy-u*.48);g.fillStyle='#e8c050';g.fill();g.restore()};
  if(sp.gada==='back')gada();
  // legs
  const legSkin=sp.bottom==='pants'?sp.botCol:sk;
  [LL,RL].forEach((l,i)=>{tube(g,l.hx,l.hy,l.kx,l.ky,u*.22*Math.min(b,1.15),u*.15,legSkin);tube(g,l.kx,l.ky,l.ax,l.ay,u*.15,u*.08,legSkin)});
  foot(g,LL.ax,F,-1,u,sk,sp.shoe);foot(g,RL.ax,F,1,u,sk,sp.shoe);
  // lower garment
  if(sp.bottom==='dhoti'||sp.bottom==='langot'){const c=sp.botCol,low=sp.bottom==='langot'?knY+u*.1:anY-u*.25;g.beginPath();g.moveTo(cx-hiW*1.05,waY+u*.05);g.lineTo(cx+hiW*1.05,waY+u*.05);
    g.quadraticCurveTo(RL.kx+u*.32,knY,RL.ax+u*.2,low);g.lineTo(cx+u*.06,low-u*.05);g.quadraticCurveTo(cx,knY+u*.3,cx-u*.06,low-u*.05);g.lineTo(LL.ax-u*.2,low);g.quadraticCurveTo(LL.kx-u*.32,knY,cx-hiW*1.05,waY+u*.05);g.closePath();
    let gr=g.createLinearGradient(cx-hiW*1.2,0,cx+hiW*1.2,0);gr.addColorStop(0,shd(c,.1));gr.addColorStop(.5,c);gr.addColorStop(1,shd(c,-.28));g.fillStyle=gr;g.fill();g.strokeStyle=rgba('#1a0e08',.3);g.lineWidth=1.5;g.stroke();
    g.strokeStyle=rgba('#2a1a0a',.18);g.lineWidth=2;for(let k=0;k<5;k++){g.beginPath();g.moveTo(cx-u*.1+k*u*.05,waY+u*.1);g.quadraticCurveTo(cx-u*.2+k*u*.08,knY,cx-u*.05+k*u*.04,low-u*.1);g.stroke()}
    if(sp.border){g.strokeStyle=sp.border;g.lineWidth=u*.05;g.beginPath();g.moveTo(cx+u*.02,waY+u*.12);g.quadraticCurveTo(cx-u*.06,knY,cx,low-u*.08);g.stroke()}}
  if(sp.bottom==='saree'){const c=sp.botCol;g.beginPath();g.moveTo(cx-hiW*1.0,waY+u*.12);g.lineTo(cx+hiW*1.0,waY+u*.12);g.quadraticCurveTo(cx+hiW*1.3,knY,cx+hiW*1.25,F-u*.08);g.lineTo(cx-hiW*1.25,F-u*.08);g.quadraticCurveTo(cx-hiW*1.3,knY,cx-hiW*1.0,waY+u*.12);g.closePath();
    let gr=g.createLinearGradient(cx-hiW*1.3,0,cx+hiW*1.3,0);gr.addColorStop(0,shd(c,.12));gr.addColorStop(.5,c);gr.addColorStop(1,shd(c,-.3));g.fillStyle=gr;g.fill();g.strokeStyle=rgba('#1a0e08',.3);g.lineWidth=1.5;g.stroke();
    g.strokeStyle=rgba('#1a0a06',.2);g.lineWidth=2;for(let k=-3;k<=3;k++){g.beginPath();g.moveTo(cx+k*u*.06,waY+u*.6);g.lineTo(cx+k*u*.13,F-u*.1);g.stroke()}
    if(sp.border){g.fillStyle=sp.border;g.fillRect(cx-hiW*1.25,F-u*.22,hiW*2.5,u*.14)}}
  // torso
  const tor=()=>{g.beginPath();g.moveTo(sh[0][0]+u*.05,shY-u*.06);g.quadraticCurveTo(cx,shY-u*.2,sh[1][0]-u*.05,shY-u*.06);g.quadraticCurveTo(sh[1][0]+u*.12,shY+u*.5,cx+waW,waY);g.quadraticCurveTo(cx+hiW*1.02,hiY-u*.3,cx+hiW,hiY);g.lineTo(cx-hiW,hiY);g.quadraticCurveTo(cx-hiW*1.02,hiY-u*.3,cx-waW,waY);g.quadraticCurveTo(sh[0][0]-u*.12,shY+u*.5,sh[0][0]+u*.05,shY-u*.06);g.closePath()};
  const topC=sp.top==='bare'?sk:(sp.top==='blouse'?sk:sp.topCol);tor();let gr=g.createLinearGradient(cx-shW,0,cx+shW,0);gr.addColorStop(0,shd(topC,.14));gr.addColorStop(.42,topC);gr.addColorStop(1,shd(topC,-.32));g.fillStyle=gr;g.fill();g.strokeStyle=rgba('#1a0e08',.3);g.lineWidth=1.6;g.stroke();
  if(sp.top==='bare'){g.save();tor();g.clip();g.strokeStyle=rgba('#3a1606',.22);g.lineWidth=u*.025;g.lineCap='round';// muscle definition
    g.beginPath();g.moveTo(cx-u*.6*b,shY+u*.62);g.quadraticCurveTo(cx-u*.3,shY+u*.95,cx-u*.02,shY+u*.78);g.moveTo(cx+u*.6*b,shY+u*.62);g.quadraticCurveTo(cx+u*.3,shY+u*.95,cx+u*.02,shY+u*.78);g.moveTo(cx,shY+u*.35);g.lineTo(cx,waY-u*.1);g.stroke();
    if(b>1.1){g.lineWidth=u*.018;for(let k=0;k<3;k++){g.beginPath();g.moveTo(cx-u*.22,shY+u*1.2+k*u*.28);g.quadraticCurveTo(cx-u*.11,shY+u*1.26+k*u*.28,cx-u*.02,shY+u*1.2+k*u*.28);g.moveTo(cx+u*.22,shY+u*1.2+k*u*.28);g.quadraticCurveTo(cx+u*.11,shY+u*1.26+k*u*.28,cx+u*.02,shY+u*1.2+k*u*.28);g.stroke()}}
    g.fillStyle=rgba('#ffffff',.09);g.beginPath();g.ellipse(cx-u*.32,shY+u*.6,u*.26,u*.18,-.2,0,2*PI);g.fill();g.restore()}
  if(sp.top==='blouse'){g.save();tor();g.clip();const c=sp.topCol;g.fillStyle=c;g.fillRect(0,shY-u*.3,RFW,u*1.25);g.fillStyle=shd(c,-.25);g.fillRect(cx+shW*.3,shY-u*.3,RFW,u*1.25);g.restore()}
  if(sp.top==='kurta'){g.strokeStyle=rgba('#2a1a0a',.25);g.lineWidth=2;g.beginPath();g.moveTo(cx,shY-u*.1);g.lineTo(cx,shY+u*.9);g.stroke();for(let k=0;k<4;k++){g.beginPath();g.arc(cx+u*.03,shY+u*.15+k*u*.2,u*.022,0,2*PI);g.fillStyle=shd(sp.topCol,-.35);g.fill()}
    g.beginPath();g.moveTo(cx-hiW*1.08,hiY-u*.1);g.lineTo(cx+hiW*1.08,hiY-u*.1);g.lineTo(cx+hiW*1.18,knY-u*.25);g.lineTo(cx-hiW*1.18,knY-u*.25);g.closePath();gr=g.createLinearGradient(cx-hiW*1.2,0,cx+hiW*1.2,0);gr.addColorStop(0,shd(sp.topCol,.12));gr.addColorStop(.45,sp.topCol);gr.addColorStop(1,shd(sp.topCol,-.3));g.fillStyle=gr;g.fill();g.strokeStyle=rgba('#1a0e08',.28);g.lineWidth=1.5;g.stroke();
    g.strokeStyle=rgba('#2a1a0a',.15);for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(cx+k*u*.12,hiY);g.lineTo(cx+k*u*.16,knY-u*.3);g.stroke()}}
  if(sp.waist){g.fillStyle=sp.waist;g.beginPath();g.moveTo(cx-waW*1.05,waY-u*.02);g.quadraticCurveTo(cx,waY+u*.1,cx+waW*1.05,waY-u*.02);g.lineTo(cx+waW*1.1,waY+u*.12);g.quadraticCurveTo(cx,waY+u*.24,cx-waW*1.1,waY+u*.12);g.closePath();g.fill()}
  if(sp.pallu){const c=sp.pallu;g.beginPath();g.moveTo(sh[0][0]-u*.02,shY-u*.1);g.lineTo(sh[0][0]+u*.42,shY-u*.14);g.quadraticCurveTo(cx+u*.2,waY-u*.3,cx+hiW*1.05,waY+u*.3);g.lineTo(cx+hiW*.7,waY+u*.55);g.quadraticCurveTo(cx-u*.2,waY-u*.1,sh[0][0]-u*.02,shY-u*.1);g.closePath();
    gr=g.createLinearGradient(sh[0][0],shY,cx+hiW,waY);gr.addColorStop(0,shd(c,.12));gr.addColorStop(1,shd(c,-.25));g.fillStyle=gr;g.fill();g.strokeStyle=rgba('#1a0e08',.28);g.lineWidth=1.4;g.stroke();
    g.fillStyle=c;g.beginPath();g.moveTo(sh[0][0]-u*.15,shY-u*.05);g.lineTo(sh[0][0]+u*.12,shY);g.lineTo(sh[0][0]+u*.05,hiY+u*.6);g.lineTo(sh[0][0]-u*.25,hiY+u*.5);g.closePath();g.fill();if(sp.border){g.strokeStyle=sp.border;g.lineWidth=u*.05;g.beginPath();g.moveTo(sh[0][0]+u*.42,shY-u*.12);g.quadraticCurveTo(cx+u*.25,waY-u*.32,cx+hiW*1.02,waY+u*.28);g.stroke()}}
  if(sp.shawl){const c=sp.shawl;g.beginPath();g.moveTo(sh[1][0]+u*.08,shY-u*.08);g.quadraticCurveTo(cx,shY+u*.5,sh[0][0]-u*.05,shY+u*.05);g.lineTo(sh[0][0]+u*.1,shY+u*.32);g.quadraticCurveTo(cx,shY+u*.95,sh[1][0]+u*.05,shY+u*.4);g.closePath();gr=g.createLinearGradient(0,shY,0,shY+u);gr.addColorStop(0,shd(c,.1));gr.addColorStop(1,shd(c,-.25));g.fillStyle=gr;g.fill()}
  if(sp.janeu){g.strokeStyle='#f3ead2';g.lineWidth=u*.018;g.beginPath();g.moveTo(sh[0][0]+u*.3,shY-u*.05);g.quadraticCurveTo(cx+u*.1,waY-u*.6,cx+waW*.95,waY);g.stroke()}
  if(sp.necklace){g.strokeStyle=sp.necklace;g.lineWidth=u*.03;g.beginPath();g.moveTo(cx-u*.32,shY-u*.06);g.quadraticCurveTo(cx,shY+u*.5,cx+u*.32,shY-u*.06);g.stroke();g.beginPath();g.arc(cx,shY+u*.3,u*.05,0,2*PI);g.fillStyle=sp.necklace==='#d4a017'?'#b0182a':sp.necklace;g.fill()}
  if(sp.garland){for(let k=0;k<=22;k++){const tt=k/22,px=cx+(tt-.5)*u*1.0,py=shY+u*.02+Math.sin(tt*PI)*u*1.15;g.beginPath();g.arc(px,py,u*.055,0,2*PI);g.fillStyle=k%2?'#f08a1c':'#ffb22c';g.fill();g.strokeStyle='rgba(120,40,0,.35)';g.lineWidth=1;g.stroke()}}
  // neck
  tube(g,cx,shY-u*.02,cx,shY-u*.4,u*(fem?.12:.16)*b,u*(fem?.11:.14)*b,sk,{line:false});g.fillStyle=rgba('#2a1206',.18);g.beginPath();g.ellipse(cx,shY-u*.38,u*.16,u*.05,0,0,2*PI);g.fill();
  // arms
  [L,R].forEach((A,i)=>{const side=i?1:-1,up=sleeve||sk,fo=sp.top==='kurta'?sleeve:sk;tube(g,A.sx,A.sy+u*.05,A.ex,A.ey,u*.17*b,u*.12*b,up);tube(g,A.ex,A.ey,A.wx,A.wy,u*.12*b,u*.085,fo);
    if(sp.top==='blouse'){tube(g,A.sx,A.sy+u*.05,A.sx+(A.ex-A.sx)*.4,A.sy+(A.ey-A.sy)*.4,u*.18,u*.16,sp.topCol)}
    if(sp.armband){const mx=A.sx+(A.ex-A.sx)*.55,my=A.sy+(A.ey-A.sy)*.55;g.save();g.translate(mx,my);g.rotate(Math.atan2(A.ey-A.sy,A.ex-A.sx));g.fillStyle=sp.armband;g.fillRect(-u*.04,-u*.15*b,u*.08,u*.3*b);g.restore()}
    if(sp.bangle||sp.armband){g.save();g.translate(A.wx-A.d2[0]*u*.12,A.wy-A.d2[1]*u*.12);g.rotate(Math.atan2(A.d2[1],A.d2[0]));g.fillStyle=sp.bangle||sp.armband;g.fillRect(-u*.03,-u*.1,u*.06,u*.2);g.restore()}
    hand(g,A.wx,A.wy,A.d2,side,u*.42,sk,(i&&sp.gada==='hand')?'fist':'open')});
  if(sp.gada==='hand')gada();
  // head
  face(g,cx,shY-u*.8,u,sp,ps);
  if(sp.prop)sp.prop(g,L,R,u);
  g.restore()}}}
// render a figure to its own canvas (for cards); returns canvas
function figCanvas(per,ps){const [c,g]=mk(RFW,RFH);per.draw(g,ps||{});c._hands=per.sp._hands&&per.sp._hands.map(p=>p.slice());return c}
// live figure: redraws into a persistent canvas each frame (for D3 'live' cards)
function liveFig(per,poseFn){const [c,g]=mk(RFW,RFH);return {img:c,draw:(lt,t)=>{g.clearRect(0,0,RFW,RFH);per.draw(g,poseFn(lt,t));c._hands=per.sp._hands&&per.sp._hands.map(p=>p.slice());c._elb=per.sp._elb&&per.sp._elb.map(p=>p.slice())}}}
// ---- ready-made poses ----
const POSE={
 stand:{},
 namaste:{lsh:.32,lel:-2.55,rsh:.32,rel:-2.55},
 point:{rsh:.6,rel:1.05},
 raise:{lsh:2.6,lel:.2,rsh:2.6,rel:.2},// both arms up (celebration)
 pray1:{lsh:.25,lel:-2.3,rsh:.15,rel:.05},
 holdGada:{rsh:.28,rel:-2.15,lsh:.12,lel:.1,gadaA:.42},
 bless:{rsh:.5,rel:-1.9,lsh:.12,lel:.1},
 thali:{rsh:.45,rel:-1.45,lsh:.1,lel:.05},
};
function idle(base,t,seed=0,amt=1){if(window.LIVELY&&window.GESTAT&&!(Math.abs((base.rsh||0)-.45)<.02&&Math.abs((base.rel||0)+1.45)<.02)){const gp=window.GESTAT(t,seed);base=Object.assign({},base,gp,{head:(base.head||0)+(gp.head||0)});amt=Math.max(amt,.9)}
 const s=Math.sin,b=(s(t*1.7+seed)+1)/2;const bl=((t*.33+seed*.17)%1)>.965?1:0;
  return Object.assign({},base,{breath:b*amt,blink:bl,head:(base.head||0)+s(t*.6+seed)*.025*amt,lsh:(base.lsh??.1)+s(t*.9+seed)*.02*amt,rsh:(base.rsh??.1)+s(t*.8+seed+1)*.02*amt,lean:(base.lean||0)+s(t*.5+seed)*.008*amt})}
// ---- extra headwear / props ----
function featherCrown(gold='#d4a017'){const base=mukut(gold,'#1a6a8a');return (g,u,sp,rx,ry)=>{base(g,u,sp,rx,ry);const y0=-ry*.62-u*.5;g.save();g.translate(rx*.35,y0);g.rotate(.35);
  g.strokeStyle='#2a5a2a';g.lineWidth=u*.015;g.beginPath();g.moveTo(0,u*.2);g.quadraticCurveTo(u*.02,-u*.2,0,-u*.5);g.stroke();
  for(let i=0;i<14;i++){const yy=u*.1-i*u*.04,w=u*(.03+.012*Math.sin(i/13*Math.PI)*8);g.strokeStyle=i%2?'#2f7a3a':'#3f8f4a';g.lineWidth=1.4;g.beginPath();g.moveTo(0,yy);g.lineTo(-w,yy-u*.03);g.moveTo(0,yy);g.lineTo(w,yy-u*.03);g.stroke()}
  g.beginPath();g.ellipse(0,-u*.42,u*.075,u*.1,0,0,2*PI);g.fillStyle='#1a8a6a';g.fill();g.beginPath();g.ellipse(0,-u*.42,u*.045,u*.06,0,0,2*PI);g.fillStyle='#d4a017';g.fill();g.beginPath();g.ellipse(0,-u*.42,u*.025,u*.035,0,0,2*PI);g.fillStyle='#16306a';g.fill();g.restore()}}
function railCap(col='#1c2a4a'){return (g,u,sp,rx,ry)=>{const y0=-ry*.62;g.beginPath();g.moveTo(-rx*1.05,y0+u*.05);g.quadraticCurveTo(0,y0-u*.35,rx*1.05,y0+u*.05);g.closePath();const gr=g.createLinearGradient(-rx,0,rx,0);gr.addColorStop(0,shd(col,.2));gr.addColorStop(1,shd(col,-.3));g.fillStyle=gr;g.fill();
  g.beginPath();g.ellipse(0,y0+u*.06,rx*1.15,u*.06,0,0,PI);g.fillStyle='#0c0c10';g.fill();g.beginPath();g.arc(0,y0-u*.08,u*.04,0,2*PI);g.fillStyle='#d4a017';g.fill()}}
function turban(col='#c8501e'){return (g,u,sp,rx,ry)=>{const y0=-ry*.55;for(let i=0;i<4;i++){g.beginPath();g.ellipse(0,y0-i*u*.07,rx*(1.12-i*.08),u*.12,(i%2?.08:-.08),0,2*PI);g.fillStyle=shd(col,i%2?-.15:.05);g.fill()}}}
const PROP={
 flute:(g,L,R,u)=>{const ax=L.wx,ay=L.wy,bx=R.wx,by=R.wy;g.save();g.lineCap='round';g.strokeStyle='#7a4a1a';g.lineWidth=u*.06;g.beginPath();g.moveTo(ax-u*.2,ay-u*.05);g.lineTo(bx+u*.25,by-u*.15);g.stroke();g.strokeStyle='#d4a017';g.lineWidth=u*.065;g.beginPath();g.moveTo(ax-u*.05,ay-u*.06);g.lineTo(ax+u*.0,ay-u*.065);g.stroke();g.restore()},
 bow:(g,L,R,u)=>{const x0=L.wx,y0=L.wy;g.save();g.strokeStyle='#5a3414';g.lineWidth=u*.06;g.beginPath();g.moveTo(x0-u*.1,y0-u*1.6);g.quadraticCurveTo(x0-u*.7,y0,x0-u*.1,y0+u*1.6);g.stroke();g.strokeStyle='rgba(240,230,200,.8)';g.lineWidth=1.5;g.beginPath();g.moveTo(x0-u*.1,y0-u*1.6);g.lineTo(x0-u*.1,y0+u*1.6);g.stroke();g.restore()},
 lamp:(g,L,R,u)=>{const x0=R.wx,y0=R.wy;g.save();const gl=g.createRadialGradient(x0,y0-u*.2,2,x0,y0-u*.2,u*.9);gl.addColorStop(0,'rgba(255,190,90,.6)');gl.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=gl;g.fillRect(x0-u,y0-u*1.2,u*2,u*2);g.fillStyle='#8a5028';g.beginPath();g.ellipse(x0,y0,u*.16,u*.06,0,0,2*PI);g.fill();g.fillStyle='#ffd27a';g.beginPath();g.ellipse(x0,y0-u*.12,u*.04,u*.1,0,0,2*PI);g.fill();g.restore()},
 net:(g,L,R,u)=>{g.save();g.strokeStyle='rgba(220,210,180,.7)';g.lineWidth=1.2;const x0=R.wx,y0=R.wy;for(let i=0;i<8;i++){g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+u*.2+i*u*.08,y0+u*1.2);g.stroke()}for(let j=1;j<5;j++){g.beginPath();g.moveTo(x0+u*.05*j,y0+u*.25*j);g.lineTo(x0+u*.2+u*.6+u*.05*j,y0+u*.25*j);g.stroke()}g.restore()},
};
// ---- animals / vehicles (painted, side view) ----
function cowArt(col='#1c1a1a',w=520){const [c,g]=mk(w,w*.72);const s=w/520;g.scale(s,s);const sh=(a)=>shd(col,a);
  const leg=(x,y)=>{tube(g,x,y,x+4,y+120,16,10,sh(-.1));g.fillStyle='#2a2420';g.fillRect(x-8,y+112,22,14)};leg(130,230);leg(170,236);leg(360,232);leg(400,228);
  g.beginPath();g.moveTo(90,170);g.bezierCurveTo(100,100,380,90,440,140);g.bezierCurveTo(470,180,450,250,410,262);g.lineTo(130,262);g.bezierCurveTo(90,250,80,210,90,170);g.closePath();
  let gr=g.createLinearGradient(0,100,0,270);gr.addColorStop(0,sh(.18));gr.addColorStop(1,sh(-.25));g.fillStyle=gr;g.fill();
  g.beginPath();g.moveTo(140,250);g.quadraticCurveTo(160,300,200,256);g.fillStyle=sh(-.05);g.fill();// dewlap/belly
  g.beginPath();g.moveTo(430,140);g.bezierCurveTo(470,110,500,120,505,160);g.bezierCurveTo(510,200,490,220,470,215);g.bezierCurveTo(450,205,440,180,430,140);gr=g.createLinearGradient(430,110,510,220);gr.addColorStop(0,sh(.12));gr.addColorStop(1,sh(-.2));g.fillStyle=gr;g.fill();
  g.beginPath();g.ellipse(495,200,16,12,0,0,2*PI);g.fillStyle=col==='#f2eee6'?'#d9a08a':'#3a3030';g.fill();g.beginPath();g.arc(472,150,5,0,2*PI);g.fillStyle='#0a0808';g.fill();
  g.strokeStyle='#d8cfb8';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(450,125);g.quadraticCurveTo(440,95,455,82);g.moveTo(470,122);g.quadraticCurveTo(480,92,500,86);g.stroke();
  g.beginPath();g.ellipse(445,138,22,9,-.5,0,2*PI);g.fillStyle=sh(-.1);g.fill();g.strokeStyle=sh(-.2);g.lineWidth=5;g.beginPath();g.moveTo(92,170);g.quadraticCurveTo(70,200,75,250);g.stroke();
  g.beginPath();g.moveTo(170,110);g.quadraticCurveTo(190,80,215,108);g.fillStyle=sh(.05);g.fill();// hump
  return c}
function pigeonArt(w=260,flip=false){const [c,g]=mk(w,w*.8);const s=w/260;if(flip){g.translate(w,0);g.scale(-1,1)}g.scale(s,s);
  g.strokeStyle='#c87a7a';g.lineWidth=4;g.beginPath();g.moveTo(118,160);g.lineTo(112,196);g.moveTo(140,160);g.lineTo(146,196);g.stroke();
  g.beginPath();g.moveTo(40,120);g.bezierCurveTo(60,80,160,70,190,95);g.bezierCurveTo(210,115,190,165,140,168);g.bezierCurveTo(100,170,60,150,40,120);g.closePath();let gr=g.createLinearGradient(0,80,0,170);gr.addColorStop(0,'#a8acb6');gr.addColorStop(1,'#6a6e7a');g.fillStyle=gr;g.fill();
  g.beginPath();g.moveTo(10,110);g.lineTo(60,118);g.lineTo(55,136);g.closePath();g.fillStyle='#5a5e6a';g.fill();
  g.beginPath();g.moveTo(70,112);g.bezierCurveTo(100,100,150,104,165,125);g.bezierCurveTo(140,140,100,140,70,112);g.fillStyle='#8c909c';g.fill();g.strokeStyle='#3a3e4a';g.lineWidth=3;g.beginPath();g.moveTo(100,124);g.lineTo(140,128);g.moveTo(110,134);g.lineTo(148,136);g.stroke();
  g.beginPath();g.ellipse(190,88,30,30,0,0,2*PI);gr=g.createLinearGradient(165,60,215,115);gr.addColorStop(0,'#7a8090');gr.addColorStop(.6,'#4a7a6a');gr.addColorStop(1,'#7a4a8a');g.fillStyle=gr;g.fill();
  g.beginPath();g.ellipse(205,72,20,18,0,0,2*PI);g.fillStyle='#8a8e9a';g.fill();g.beginPath();g.arc(210,68,4,0,2*PI);g.fillStyle='#e8701a';g.fill();g.beginPath();g.arc(210,68,2,0,2*PI);g.fillStyle='#000';g.fill();
  g.beginPath();g.moveTo(222,72);g.lineTo(240,78);g.lineTo(222,80);g.closePath();g.fillStyle='#3a3030';g.fill();g.beginPath();g.ellipse(222,72,4,3,0,0,2*PI);g.fillStyle='#e8e0d8';g.fill();return c}
function trainArt(n=3,col='#7a2a1a',w=1600){const [c,g]=mk(w,300);const cw=w/n;for(let i=0;i<n;i++){const x0=i*cw+8;let gr=g.createLinearGradient(0,40,0,240);gr.addColorStop(0,shd(col,.15));gr.addColorStop(1,shd(col,-.35));g.fillStyle=gr;rr2(g,x0,50,cw-16,190,18);g.fill();
    g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x0,200,cw-16,10);for(let k=0;k<6;k++){g.fillStyle='#1c1a18';g.fillRect(x0+30+k*(cw-60)/6,90,(cw-60)/6-18,56)}g.fillStyle='#d8b048';g.fillRect(x0,170,cw-16,8);
    [x0+50,x0+110,x0+cw-130,x0+cw-70].forEach(wx=>{g.beginPath();g.arc(wx,250,26,0,2*PI);g.fillStyle='#1a1816';g.fill();g.beginPath();g.arc(wx,250,10,0,2*PI);g.fillStyle='#5a5650';g.fill()})}return c}
function rr2(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
Object.assign(POSE,{flute:{lsh:.55,lel:-2.35,rsh:.2,rel:-2.0,head:-.12},strikeUp:{rsh:2.9,rel:.25,lsh:2.7,lel:.3,gadaA:-.15},strikeDown:{rsh:.18,rel:-.35,lsh:.35,lel:-.9,lean:.05,gadaA:2.75},faint:{lean:-.22,head:.35,lsh:.2,rsh:.05,lel:.1,rel:.1},warn:{rsh:1.9,rel:.9,lsh:.15,lel:.1},offer:{lsh:.7,lel:-1.3,rsh:.7,rel:-1.3}});
