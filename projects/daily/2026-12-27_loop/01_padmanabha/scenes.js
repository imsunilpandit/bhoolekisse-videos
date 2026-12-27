var BIGF=1,CAPY=1420;
// 01 Padmanabhaswamy vault — LOOP batch 27 Dec 2026 (trend26). PALETTE: deep vault umber + molten gold + cold seam-light on the sealed door. Signature: the sealed Vault-B door with carved cobra reliefs; open last line returns to the same vault tableau (junction = vault, gold heap left, door centre, priest with lamp right).
TONE={warm:'rgba(255,180,90,.11)',shadow:'rgba(24,14,30,.30)',k:1.1};CAPC=['#FFC93C','#9FD8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[11],OUTRO=P[31];
KEYW=['आठ','सौ','किलो','सोने','सिक्के','दरवाज़ा','खुला!','नहीं','केरल','तिरुवनंतपुरम','पद्मनाभस्वामी','त्रावणकोर','आस्था','अदालत','ग्यारह','सुप्रीम','कोर्ट','तहख़ाने','"बी"','अठारह','अस्सी','साँपों','अपशकुन','बीस','इजाज़त','बंद','जबकि'];
const PRI=person({skin:'#a8714a',top:'bare',bottom:'dhoti',botCol:'#f2ead6',border:'#c8941a',janeu:1,tilak:'#efe2b0',hair:RH.bald('#1a1210'),mous:'#2a1c14',necklace:'#6a3a1a',shoe:'#2a1c10',prop:PROP.lamp});
const DEV=person({skin:'#9a6a46',top:'kurta',topCol:'#f2ecdc',bottom:'dhoti',botCol:'#f2ecdc',border:'#c8941a',hair:RH.short('#14100c'),tilak:'#efe2b0',mous:'#14100c',shoe:'#2a1c10'});
const ROY=person({skin:'#b07a52',top:'bare',bottom:'dhoti',botCol:'#f6f0e0',border:'#d4a017',shawl:'#f2ead2',necklace:'#d4a017',armband:'#d4a017',hair:RH.short('#1a1210'),mous:'#1a1210',tilak:'#efe2b0',shoe:'#2a1c10'});
const ROYF=person({female:1,skin:'#b88458',top:'blouse',topCol:'#f6efe0',bottom:'saree',botCol:'#f3ecd8',border:'#d4a017',pallu:'#f3ecd8',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,necklace:'#d4a017',bangle:'#d4a017',shoe:'#2a1c10'});
const LV={};
function setup(){
  LV.p=LIVE(PRI,(lt,t)=>idle(smoothPose({},POSE.thali,ss((lt-.1)/.6)),t,1,.4));
  LV.dq=LIVE(DEV,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,2,.5));
  LV.dp=LIVE(DEV,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,3,.5));
  LV.dn=LIVE(DEV,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.2)/.6)),t,4,.5));
  LV.ds=LIVE(DEV,(lt,t)=>idle({rsh:.1,rel:.12,lsh:.1,lel:.1,head:.08},t,5,.5));
  LV.r=LIVE(ROY,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,6,.5));
  LV.rf=LIVE(ROYF,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.5)/.6)),t,7,.5))}
// ---------- vault set ----------
let VC=null,HC=null;
function cobraRel(cx,by,s,flip){x.save();x.translate(cx,by);x.scale(flip*s,s);x.lineCap='round';x.lineJoin='round';
  const body=()=>{x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-130,-40,120,-110,-24,-170);x.bezierCurveTo(-120,-225,34,-255,0,-300)};
  x.save();x.translate(7,8);x.strokeStyle='rgba(8,5,3,.8)';x.lineWidth=40;body();x.stroke();x.restore();
  x.strokeStyle='#8e7a60';x.lineWidth=34;body();x.stroke();x.strokeStyle='#b8a47e';x.lineWidth=10;x.save();x.translate(-7,-4);body();x.stroke();x.restore();
  x.strokeStyle='rgba(60,44,28,.55)';x.lineWidth=3;for(let i=0;i<14;i++){const u=i/14;x.beginPath();x.moveTo(-14+u*8,-u*290);x.lineTo(14+u*8,-u*290-8);x.stroke()}
  // hood
  x.save();x.translate(7,8);x.fillStyle='rgba(8,5,3,.8)';x.beginPath();x.ellipse(0,-335,58,70,0,0,6.28);x.fill();x.restore();
  const g=x.createLinearGradient(-58,0,58,0);g.addColorStop(0,'#b8a47e');g.addColorStop(1,'#7a6850');x.fillStyle=g;x.beginPath();x.ellipse(0,-335,58,70,0,0,6.28);x.fill();x.strokeStyle='rgba(60,44,28,.7)';x.lineWidth=4;x.stroke();
  x.fillStyle='rgba(60,44,28,.65)';x.beginPath();x.ellipse(-19,-336,13,17,.2,0,6.28);x.ellipse(19,-336,13,17,-.2,0,6.28);x.fill();x.strokeStyle='rgba(60,44,28,.65)';x.lineWidth=5;x.beginPath();x.moveTo(-8,-322);x.quadraticCurveTo(0,-308,8,-322);x.stroke();
  x.fillStyle='#8e7a60';x.beginPath();x.ellipse(0,-398,24,20,0,0,6.28);x.fill();x.strokeStyle='rgba(60,44,28,.7)';x.lineWidth=3;x.stroke();x.fillStyle='#1a1008';x.beginPath();x.arc(-9,-402,3.2,0,6.28);x.arc(9,-402,3.2,0,6.28);x.fill();
  x.strokeStyle='#7a2a20';x.lineWidth=3;x.beginPath();x.moveTo(0,-381);x.lineTo(2,-366);x.lineTo(-5,-358);x.moveTo(2,-366);x.lineTo(9,-358);x.stroke();x.restore()}
function chain(x0,y0,x1,y1,sag,n){x.save();for(let i=0;i<=n;i++){const u=i/n,px=lerp(x0,x1,u),py=lerp(y0,y1,u)+Math.sin(u*Math.PI)*sag;x.save();x.translate(px,py);x.rotate(i%2?0:1.5);x.strokeStyle='#4a4238';x.lineWidth=9;x.beginPath();x.ellipse(0,0,15,9,0,0,6.28);x.stroke();x.strokeStyle='#8a8272';x.lineWidth=4;x.beginPath();x.ellipse(0,0,15,9,0,0,6.28);x.stroke();x.restore()}x.restore()}
function vaultStatic(){if(VC)return VC;const [c,g0]=mk(W,H);const g=g0;let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#120e0c');gr.addColorStop(.55,'#2a2016');gr.addColorStop(1,'#18110b');g.fillStyle=gr;g.fillRect(0,0,W,H);
  for(let r=0;r<18;r++){const y=r*100-20,off=(r%2)*95;for(let bx=-95+off;bx<W+95;bx+=190){g.fillStyle=shd('#3c3022',(hash(r*17+bx*.013)-.5)*.5);g.fillRect(bx+4,y+4,182,92);g.fillStyle='rgba(255,230,180,.045)';g.fillRect(bx+4,y+4,182,8);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(bx+4,y+84,182,12)}}
  // arch surround
  g.fillStyle='#4a3c2c';g.beginPath();g.moveTo(300,1520);g.lineTo(300,740);g.arc(540,740,240,Math.PI,0);g.lineTo(780,1520);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=6;for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI;g.beginPath();g.moveTo(540+Math.cos(a)*190,740+Math.sin(a)*190);g.lineTo(540+Math.cos(a)*240,740+Math.sin(a)*240);g.stroke()}
  g.fillStyle='#2a1e12';g.beginPath();g.moveTo(340,1520);g.lineTo(340,740);g.arc(540,740,200,Math.PI,0);g.lineTo(740,1520);g.closePath();g.fill();
  // door
  gr=g.createLinearGradient(350,0,730,0);gr.addColorStop(0,'#2c1a0e');gr.addColorStop(.5,'#4a2e18');gr.addColorStop(1,'#241408');g.fillStyle=gr;g.beginPath();g.moveTo(352,1520);g.lineTo(352,740);g.arc(540,740,188,Math.PI,0);g.lineTo(728,1520);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=4;for(let i=1;i<6;i++){g.beginPath();g.moveTo(352+i*62.7,560);g.lineTo(352+i*62.7,1520);g.stroke()}
  [880,1180,1440].forEach(yy=>{g.fillStyle='#6a5226';g.fillRect(352,yy,376,34);g.fillStyle='#a08040';g.fillRect(352,yy,376,8);g.fillStyle='#2a1c0a';for(let i=0;i<9;i++){g.beginPath();g.arc(374+i*41.5,yy+20,6,0,6.28);g.fill()}});
  // plaque बी
  g.fillStyle='#3a2a14';g.beginPath();g.arc(540,640,64,0,6.28);g.fill();gr=g.createRadialGradient(520,620,6,540,640,60);gr.addColorStop(0,'#f2d27a');gr.addColorStop(1,'#8a6420');g.fillStyle=gr;g.beginPath();g.arc(540,640,56,0,6.28);g.fill();g.fillStyle='#2a1a06';g.font=F(800,66);g.textAlign='center';g.textBaseline='middle';g.fillText('बी',540,652);
  // floor
  gr=g.createLinearGradient(0,1500,0,H);gr.addColorStop(0,'#3a2c1e');gr.addColorStop(1,'#120c08');g.fillStyle=gr;g.fillRect(0,1520,W,H-1520);g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=4;for(let i=0;i<9;i++){g.beginPath();g.moveTo(540+(i-4)*40,1520);g.lineTo(540+(i-4)*260,H);g.stroke()}for(let i=0;i<4;i++){g.beginPath();g.moveTo(0,1560+i*i*34+i*26);g.lineTo(W,1560+i*i*34+i*26);g.stroke()}
  // niches for lamps
  [150,930].forEach(nx=>{g.fillStyle='#0c0806';g.beginPath();g.moveTo(nx-46,940);g.lineTo(nx-46,800);g.arc(nx,800,46,Math.PI,0);g.lineTo(nx+46,940);g.closePath();g.fill();g.fillStyle='#5a4630';g.fillRect(nx-56,940,112,14)});
  // cobra reliefs + chain + lock
  VC=c;return c}
function heapCanvas(){if(HC)return HC;const w=900,h=560,[c,g]=mk(w,h);
  // wooden chest behind
  g.save();g.translate(250,250);g.fillStyle='#4a2a12';g.fillRect(0,40,300,220);g.fillStyle='#6a3e1a';g.fillRect(0,40,300,24);g.fillStyle='#2a1608';g.fillRect(0,110,300,16);g.fillStyle='#8a6a2a';g.fillRect(0,150,300,14);g.fillStyle='#5a3416';g.beginPath();g.moveTo(-6,40);g.lineTo(40,-30);g.lineTo(260,-30);g.lineTo(306,40);g.closePath();g.fill();g.restore();
  const N=1500,cs=[];for(let i=0;i<N;i++){const u=hash(i*3.1)*2-1,mh=Math.pow(Math.max(0,1-u*u),1.15)*340,v=Math.pow(hash(i*5.7+2),.7);cs.push([450+u*410,548-v*mh,i])}cs.sort((a,b)=>a[1]-b[1]);
  const cols=['#f6d054','#e4ac2c','#c88a1a','#ffe27a','#d9a02a'];
  cs.forEach(([px,py,i])=>{const r=11+hash(i+9)*8,col=cols[i%5];g.fillStyle='rgba(60,30,0,.6)';g.beginPath();g.ellipse(px+1,py+3,r,r*.58,0,0,6.28);g.fill();g.fillStyle=col;g.beginPath();g.ellipse(px,py,r,r*.56,0,0,6.28);g.fill();g.fillStyle='rgba(255,250,200,.55)';g.beginPath();g.ellipse(px-r*.25,py-r*.15,r*.45,r*.14,0,0,6.28);g.fill();g.strokeStyle='rgba(120,70,0,.5)';g.lineWidth=1.5;g.beginPath();g.ellipse(px,py,r*.62,r*.34,0,0,6.28);g.stroke()});
  HC=c;return c}
function doorDyn(t,o={}){const pu=.5+.5*Math.sin(t*1.7);
  // cold seam light around door edges
  x.save();x.globalCompositeOperation='screen';const a=(.5+.3*pu)*Math.min(1.6,(o.seam??1));x.shadowColor='rgba(120,190,255,'+a+')';x.shadowBlur=34;x.strokeStyle='rgba(170,220,255,'+a*.8+')';x.lineWidth=5;x.beginPath();x.moveTo(352,1518);x.lineTo(352,740);x.arc(540,740,188,Math.PI,0);x.lineTo(728,1518);x.stroke();x.shadowBlur=0;
  const g2=x.createRadialGradient(540,1000,10,540,1000,380);g2.addColorStop(0,'rgba(130,190,255,'+(.07+.05*pu)*(o.seam??1)+')');g2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g2;x.fillRect(160,640,760,900);x.restore();
  // chain + lock (sway a little)
  const sw=Math.sin(t*1.3)*3+(o.shake?Math.sin(t*70)*5*o.shake:0);chain(352,1088+sw*.2,728,1096-sw*.2,26+sw,14);
  x.save();x.translate(540,1150+sw*.5);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(-52,-8,112,100);x.strokeStyle='#7a6a4a';x.lineWidth=16;x.beginPath();x.arc(0,-6,36,Math.PI,0);x.stroke();
  const lg=x.createLinearGradient(-50,0,50,0);lg.addColorStop(0,'#caa54a');lg.addColorStop(.5,'#a0802c');lg.addColorStop(1,'#5a4414');x.fillStyle=lg;rr(-50,-8,100,92,14);x.fill();x.fillStyle='#2a1c06';x.beginPath();x.arc(0,30,10,0,6.28);x.fill();x.fillRect(-4,30,8,30);x.restore()}
function vault(t,o={}){x.drawImage(vaultStatic(),0,0);cobraRel(452,1088,.74,1);cobraRel(628,1088,.74,-1);
  diya(150,908,22,t,1);diya(930,908,22,t,2);
  glowAt(150,820,300,'rgba(255,160,70,.22)');glowAt(930,820,300,'rgba(255,160,70,.22)');
  doorDyn(t,o);
  const hs=o.heap??1;if(hs>0){const pu=.5+.5*Math.sin(t*2.1);glowAt(330,1330,720,'rgba(255,190,70,'+(.42+.1*pu)*hs+')');x.save();x.globalAlpha=Math.min(1,hs);x.drawImage(heapCanvas(),-120,985,900,560);x.restore();
    x.save();x.globalCompositeOperation='screen';glowAt(330,1250,420,'rgba(255,210,100,'+(.22*hs)+')');x.restore();sparkles(330,1230,300,t,14,'#fff3c4')}
  motes(t,26);
  const g=x.createLinearGradient(0,0,0,500);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,500)}
function cam(s,cx,cy,draw){x.save();x.translate(540,960);x.scale(s,s);x.translate(-cx,-cy);draw();x.restore()}
function yearTo(v0,v,cx,cy,size,p,suf=''){if(p<=0)return;const n=Math.round(lerp(v0,v,ss(p)));x.save();x.globalAlpha=ss(p*3);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=24;x.fillStyle=CAPC[0];x.fillText(String(n)+suf,cx,cy);x.restore()}
// ---------- other art ----------
function palm(cx,by,s,t,ph=0){x.save();x.translate(cx,by);x.scale(s,s);x.strokeStyle='#4a3a28';x.lineWidth=18;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(26,-190,-6,-380);x.stroke();x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=5;x.beginPath();x.moveTo(-5,0);x.quadraticCurveTo(21,-190,-11,-380);x.stroke();
  x.translate(-6,-380);for(const sd of [-1,1])for(let j=0;j<5;j++){const th=.1+j*.34,L=190-j*8,sw=Math.sin(t*1.4+ph+j+sd)*6;const tx=sd*L*Math.cos(th)*1.05,ty=-L*Math.sin(th)*.55+60+sw;const cxp=sd*L*.55*Math.cos(th),cyp=-L*.9*Math.sin(th)-12;
    x.strokeStyle='#2c5a30';x.lineWidth=9;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(cxp,cyp,tx,ty);x.stroke();x.strokeStyle='#3d8a44';x.lineWidth=4;
    for(let k=1;k<9;k++){const u=k/9,px=2*(1-u)*u*cxp+u*u*tx,py=2*(1-u)*u*cyp+u*u*ty;x.beginPath();x.moveTo(px,py);x.lineTo(px+sd*6,py+30*(1-u*.3));x.moveTo(px,py);x.lineTo(px+sd*3,py-14);x.stroke()}}
  x.fillStyle='#5a3a1a';x.beginPath();x.arc(-4,12,9,0,6.28);x.arc(12,18,9,0,6.28);x.fill();x.restore()}
function gopuram(cx,by,s,t,glow=1){x.save();x.translate(cx,by);x.scale(s,s);if(glow)glowAt(0,-420,620,'rgba(255,200,120,'+(.3*glow)+')');
  x.fillStyle='#b89a6c';x.fillRect(-400,-30,800,30);x.fillStyle='#8a7048';x.fillRect(-380,-8,760,8);
  // pillared mandapam wall
  const wg=x.createLinearGradient(-340,0,340,0);wg.addColorStop(0,'#e4cfa4');wg.addColorStop(1,'#b89a6c');x.fillStyle=wg;x.fillRect(-340,-170,680,140);for(let i=0;i<9;i++){x.fillStyle='rgba(90,60,30,.25)';x.fillRect(-320+i*80,-165,14,130)}
  const tiers=7;let w0=330,y=-170;for(let i=0;i<tiers;i++){const w=w0*(1-i*.115),h=84-i*5;const gr=x.createLinearGradient(-w,0,w,0);gr.addColorStop(0,'#f2e2bc');gr.addColorStop(.55,'#d9c08c');gr.addColorStop(1,'#a88a58');x.fillStyle=gr;x.beginPath();x.moveTo(-w,y);x.lineTo(w,y);x.lineTo(w*.97,y-h);x.lineTo(-w*.97,y-h);x.closePath();x.fill();
    x.fillStyle='#8a6a3c';x.fillRect(-w*1.02,y-6,w*2.04,10);x.fillStyle='#f6ecd0';x.fillRect(-w*1.02,y-h-2,w*2.04,8);
    const n=Math.max(2,Math.round(w/52));for(let k=0;k<n;k++){const px=-w*.8+(k+.5)*(w*1.6/n);x.fillStyle='#4a3018';x.beginPath();x.moveTo(px-9,y-12);x.lineTo(px-9,y-h*.55);x.arc(px,y-h*.55,9,Math.PI,0);x.lineTo(px+9,y-12);x.closePath();x.fill();x.fillStyle='rgba(255,200,110,'+(.55*glow)+')';x.fillRect(px-5,y-h*.5,10,h*.34)}
    y-=h}
  // barrel roof + kalasa
  const wt=w0*(1-tiers*.115);x.fillStyle='#c8a460';x.beginPath();x.moveTo(-wt*1.1,y);x.quadraticCurveTo(-wt*.9,y-90,0,y-110);x.quadraticCurveTo(wt*.9,y-90,wt*1.1,y);x.closePath();x.fill();x.strokeStyle='rgba(90,60,20,.4)';x.lineWidth=3;for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(k*wt*.3,y);x.lineTo(k*wt*.2,y-96+Math.abs(k)*16);x.stroke()}
  for(let k=-2;k<=2;k++){x.fillStyle='#e8bc3a';x.beginPath();x.ellipse(k*wt*.34,y-110+Math.abs(k)*14,10,16,0,0,6.28);x.fill();x.fillRect(k*wt*.34-2,y-96+Math.abs(k)*14,4,12)}
  // doorway
  x.fillStyle='#2a1608';x.beginPath();x.moveTo(-60,-30);x.lineTo(-60,-120);x.quadraticCurveTo(0,-170,60,-120);x.lineTo(60,-30);x.closePath();x.fill();const dg=x.createRadialGradient(0,-80,4,0,-80,80);dg.addColorStop(0,'rgba(255,210,130,'+(.9*glow)+')');dg.addColorStop(1,'rgba(255,130,40,'+(.2*glow)+')');x.fillStyle=dg;x.fill();x.restore()}
function tula(cx,cy,s,tilt,drawL,drawR){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#d4a017';x.beginPath();x.moveTo(-60,520);x.lineTo(60,520);x.lineTo(30,480);x.lineTo(-30,480);x.closePath();x.fill();x.fillRect(-12,-20,24,500);x.beginPath();x.arc(0,-34,30,0,6.28);x.fill();x.fillStyle='#8a6414';x.beginPath();x.arc(0,-34,13,0,6.28);x.fill();
  x.save();x.translate(0,-30);x.rotate(tilt);x.fillStyle='#e8bc3a';rr(-300,-9,600,18,9);x.fill();[[-300,0],[300,1]].forEach(([bx,side])=>{const py=bx*Math.sin(tilt)*0,ex=bx,ey=0;x.save();x.translate(bx,0);x.rotate(-tilt);x.strokeStyle='#d4a017';x.lineWidth=5;x.beginPath();x.moveTo(0,0);x.lineTo(-120,260);x.moveTo(0,0);x.lineTo(120,260);x.stroke();
    x.fillStyle='#e8bc3a';x.beginPath();x.moveTo(-170,260);x.quadraticCurveTo(0,330,170,260);x.closePath();x.fill();x.fillStyle='#b8901c';x.fillRect(-170,255,340,8);x.save();x.translate(0,258);(side?drawR:drawL)();x.restore();x.restore()});x.restore();x.restore()}
function gavel(cx,cy,s,ang){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#3a2210';x.beginPath();x.ellipse(0,200,170,36,0,0,6.28);x.fill();x.fillStyle='#5a3a1a';rr(-150,140,300,60,20);x.fill();
  x.translate(0,120);x.rotate(ang);x.fillStyle='#6a4a22';rr(-12,-260,24,270,10);x.fill();const g=x.createLinearGradient(-110,0,110,0);g.addColorStop(0,'#8a5a28');g.addColorStop(1,'#3a2210');x.fillStyle=g;rr(-110,-330,220,110,24);x.fill();x.fillStyle='#d4a017';x.fillRect(-110,-296,220,10);x.fillRect(-110,-246,220,10);x.restore()}
function chamber(cx,cy,w,h,open,letter,t,locked){x.save();x.translate(cx,cy);x.fillStyle='#14100c';x.beginPath();x.moveTo(-w/2,h);x.lineTo(-w/2,w/2);x.arc(0,w/2,w/2,Math.PI,0);x.lineTo(w/2,h);x.closePath();x.fill();
  if(open>0){x.save();x.beginPath();x.moveTo(-w/2,h);x.lineTo(-w/2,w/2);x.arc(0,w/2,w/2,Math.PI,0);x.lineTo(w/2,h);x.closePath();x.clip();const gr=x.createRadialGradient(0,h*.8,10,0,h*.8,w*.9);gr.addColorStop(0,'rgba(255,225,120,'+open+')');gr.addColorStop(1,'rgba(200,120,20,'+(.7*open)+')');x.fillStyle=gr;x.fillRect(-w,0,2*w,h);
    x.fillStyle='#f0c030';x.beginPath();x.moveTo(-w/2,h);x.quadraticCurveTo(0,h-w*.55*open,w/2,h);x.closePath();x.fill();x.restore()}
  // door leaf(s)
  const dw=(w/2)*(1-open);if(dw>2){x.fillStyle='#3a2414';x.fillRect(-w/2,w/2,dw,h-w/2);x.fillRect(w/2-dw,w/2,dw,h-w/2);x.beginPath();x.arc(0,w/2,w/2,Math.PI,0);x.save();x.clip();x.fillRect(-w/2,0,dw,w/2);x.fillRect(w/2-dw,0,dw,w/2);x.restore();x.fillStyle='#8a6a2a';x.fillRect(-w/2,h*.55,dw,10);x.fillRect(w/2-dw,h*.55,dw,10)}
  x.strokeStyle='#6a5a44';x.lineWidth=10;x.beginPath();x.moveTo(-w/2,h);x.lineTo(-w/2,w/2);x.arc(0,w/2,w/2,Math.PI,0);x.lineTo(w/2,h);x.stroke();
  x.fillStyle='#d4a017';x.beginPath();x.arc(0,-30,34,0,6.28);x.fill();x.fillStyle='#1a1006';x.font=F(800,40);x.textAlign='center';x.textBaseline='middle';x.fillText(letter,0,-26);
  if(locked){const pu=.5+.5*Math.sin(t*4);x.fillStyle='#caa54a';rr(-20,h*.55-6,40,34,6);x.fill();x.strokeStyle='#caa54a';x.lineWidth=6;x.beginPath();x.arc(0,h*.55-4,12,Math.PI,0);x.stroke();x.strokeStyle='rgba(130,200,255,'+(.35+.4*pu)+')';x.lineWidth=5;rr(-w/2-6,w/2-6,w+12,h-w/2+12,6);x.stroke()}x.restore()}
function night(t){skyV(['#0a0e2a','#1c2450','#3c3a6a','#c8784a']);for(let i=0;i<50;i++){x.fillStyle='rgba(255,250,230,'+(.3+.35*Math.sin(t*2+i))+')';x.fillRect(hash(i)*W,hash(i+9)*700,3,3)}}
function dusk2(t){skyV(['#2a2450','#7a4a6a','#e8885a','#f8c070']);glowAt(540,1000,640,'rgba(255,170,90,.4)')}
function groundTemple(dk=0){x.fillStyle=shd('#5a4a32',dk);x.fillRect(-300,1500,W+600,700);x.fillStyle=shd('#7a6648',dk);x.fillRect(-300,1496,W+600,10)}
// ---------- scenes ----------
// S1: junction scene — vault tableau (gold heap L, sealed door C, priest with lamp R)
function S1(lt,t){const T=R(2),b1=R(1);cam(1.0+.07*ss(lt/T),540,960,()=>{vault(t,{});putLive(LV.p,lt+9,t,820,1500,430,1)});
  if(lt>b1-.1)countTo(800,' किलो',540,470,120,(lt-b1+.1)/1.6);
  tape(lt<b1?'तहख़ाने में सोना?':'आठ सौ किलो सोना!',540,330,lt<b1?70:66,cl(lt/.25))}
function S2(lt,t){const T=R(4)-R(2),b3=R(3)-R(2);const z=1.0+.75*ss(lt/1.4);cam(z,540,lerp(960,1060,ss(lt/1.4)),()=>{vault(t,{heap:1-ss(lt/1.2)*.8,shake:lt>b3&&lt<b3+.6?1-(lt-b3)/.6:0});if(lt>b3-.2){x.save();x.globalAlpha=.9*ss((lt-b3+.2)/.5);x.strokeStyle='#ff6a4a';x.lineWidth=16;x.beginPath();x.arc(540,1150,150,0,6.28);x.stroke();x.restore()}});
  tape(lt<b3-.2?'और फिर भी…':'एक दरवाज़ा नहीं खुला!',540,410,lt<b3-.2?76:62,cl(lt/.25));if(lt>b3+.6)stamp('आज तक बंद',540,760,84,(lt-b3-.6)/.8,'#FF5A4A')}
function S3(lt,t){const T=R(5)-R(4);dusk2(t);x.fillStyle='rgba(10,8,20,.6)';x.fillRect(0,0,W,H);indiaMap(540,860,640,lt/.9,[.385,.88],'तिरुवनंतपुरम • केरल');tape('दक्षिण भारत',540,300,80,cl(lt/.25))}
function S4(lt,t){const T=R(8)-R(5),b6=R(6)-R(5),b7=R(7)-R(5);cam(1.0+.08*ss(lt/T),540,1000,()=>{dusk2(t);palm(100,1560,1.45,t,0);palm(985,1560,1.6,t,2);groundTemple();gopuram(540,1500,1.12,t,1);
    if(lt>b6){const a=ss((lt-b6)/.5);x.save();x.globalAlpha=a;putLive(LV.r,lt-b6,t,300,1500,440,a);putLive(LV.rf,lt-b6,t,780,1500,430,a);x.restore()}});
  tape(lt<b6?'पद्मनाभस्वामी मंदिर':'त्रावणकोर राजपरिवार',540,260,lt<b6?66:62,cl(lt/.25));if(lt>b6)lab('सदियों तक देखरेख',540,380,50,(lt-b6-.3)/.4,'#9FD8FF');else lab('तिरुवनंतपुरम • केरल',540,380,46,(lt-.3)/.4,'#FFC93C')}
function S5(lt,t){const T=R(11)-R(8),b9=R(9)-R(8),b10=R(10)-R(8);const z=lt<b9?1.0:1.25;cam(lerp(1.0,1.25,ss((lt-b9+.2)/.6)),540,lerp(960,1010,ss((lt-b9+.2)/.6)),()=>{vault(t,{seam:lt>b9?1.5:.6})});
  putLive(LV.dq,lt,t,300,1500,500,1);
  if(lt<b9)lab('इतना सोना निकला',640,450,54,(lt-.2)/.4,'#FFC93C');else if(lt<b10)lab('वो एक दरवाज़ा…',640,450,54,(lt-b9)/.4,'#9FD8FF');
  qmarks(lt-b10+.4,[[840,640,.15],[700,500,-.12],[920,880,.2]]);tape(lt<b10?'सोना तो निकला…':'क्यों नहीं खुला?',540,300,lt<b10?70:78,cl(lt/.25))}
function S6(lt,t){const T=R(14)-R(11),b12=R(12)-R(11),b13=R(13)-R(11);skyV(['#10142e','#1c2250','#3a2a50']);x.save();x.translate(540,720);for(let i=0;i<18;i++){x.rotate(Math.PI/9);x.fillStyle='rgba(255,200,100,.07)';x.beginPath();x.moveTo(0,0);x.lineTo(-60,-1300);x.lineTo(60,-1300);x.closePath();x.fill()}x.restore();
  const tl=lt<b12?0:(lt<b13?-.16*ss((lt-b12)/.5):-.16+.16*ss((lt-b13)/.8));
  tula(650,640,.85,tl,()=>{diya(0,-6,28,t,3)},()=>{x.fillStyle='#8a6414';rr(-60,-52,120,26,8);x.fill();x.fillStyle='#d4a017';rr(-50,-100,100,54,10);x.fill();x.strokeStyle='#1a1006';x.lineWidth=3;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-34,-86+i*12);x.lineTo(34,-86+i*12);x.stroke()}});
  putLive(LV.dn,lt,t,210,1500,400,1);
  if(lt>b12-.2)lab('आस्था',420,400,60,(lt-b12+.2)/.4,'#FFC93C');if(lt>b13-.2)lab('अदालत',860,400,60,(lt-b13+.2)/.4,'#9FD8FF');
  tape(lt<b12-.2?'जवाब…':'दोनों में छिपा है',540,260,lt<b12-.2?84:64,cl(lt/.25))}
function S7(lt,t){const b15=R(15)-R(14),b16=R(16)-R(14);x.fillStyle='#0c0a14';x.fillRect(-50,-50,W+100,H+100);skyV(['#0c0a14','#1a1424','#241a14']);
  x.fillStyle='#3a2e22';rr(70,470,940,720,14);x.fill();x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=4;for(let i=0;i<7;i++){x.beginPath();x.moveTo(70,520+i*100);x.lineTo(1010,520+i*100);x.stroke()}
  const D=[['ए',240,540],['बी',540,540],['सी',840,540],['डी',240,860],['ई',540,860],['एफ़',840,860]];
  D.forEach(([L,cx,cy],i)=>{const idx=[0,-1,1,2,3,4][i];const o=idx<0?0:ss((lt-b16-idx*.28)/.5);chamber(cx,cy+30,190,230,o,L,t,idx<0)});
  if(lt>b16)for(let i=0;i<5;i++){const cx=[240,840,240,540,840][i],cy=[570,570,890,890,890][i];if(lt>b16+i*.28)sparkles(cx,cy+130,100,t,5)}
  tape(lt<b15?'दो हज़ार ग्यारह':'सुप्रीम कोर्ट का आदेश',540,300,lt<b15?72:60,cl(lt/.25));yearTo(1990,2011,540,400,100,lt/1.1);
  if(lt>b16+.2)lab('कई तहख़ाने खुले',540,1330,52,(lt-b16-.2)/.4,'#FFC93C')}
function S8(lt,t){const T=R(20)-R(17),b18=R(18)-R(17),b19=R(19)-R(17);cam(1.35+.1*ss(lt/T),540,1060,()=>{vault(t,{heap:0,seam:1.4,shake:lt<.5?.0:0})});
  putLive(LV.dp,lt,t,230,1500,430,1);
  tape(lt<b18?'पर "बी" नहीं खुला…':'कहा जाता है',540,230,lt<b18?70:72,cl(lt/.25));
  if(lt>b19-.1){yearTo(1700,1880,540,500,110,(lt-b19+.1)/1.2,' के दशक');lab('से बंद है',540,610,54,(lt-b19)/.4,'#9FD8FF')}}
function S9(lt,t){const T=R(24)-R(20),b21=R(21)-R(20),b22=R(22)-R(20),b23=R(23)-R(20);cam(1.0+.85*ss((lt-b21+.3)/1.4),540,lerp(1000,840,ss((lt-b21+.3)/1.4)),()=>{vault(t,{heap:0,seam:1.2});if(lt>b21){x.save();x.globalAlpha=.5*ss((lt-b21)/.6)*(.6+.4*Math.sin(t*3));x.globalCompositeOperation='screen';glowAt(458,860,200,'rgba(255,200,100,.7)');glowAt(622,860,200,'rgba(255,200,100,.7)');x.restore()}});
  lab('कहते हैं',540,330,64,(lt-.1)/.4,'#FFC93C');tape(lt<b21?'दरवाज़े पर…':(lt<b22?'साँपों के चित्र':'खोलना = अपशकुन?'),540,480,lt<b22?68:62,cl(lt/.25),{fill:lt<b22?'#FFD43B':'#FF8A6A'});if(lt>b23-.2)stamp('मान्यता: अपशकुन',540,1170,66,(lt-b23+.2)/.8,'#FF5A4A')}
function S10(lt,t){const T=R(28)-R(24),b25=R(25)-R(24),b26=R(26)-R(24),b27=R(27)-R(24);skyV(['#0e1424','#1e2a44','#2a1e1a']);x.fillStyle='#2a1c10';x.fillRect(-50,1180,W+100,800);
  x.save();x.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<7;i++)x.fillRect(80+i*150,200,60,980);x.restore();
  const k=lt>b26-.35?Math.max(0,1-(lt-b26+.35)/.35):0,ga=-.7*(lt>b26-.5?Math.max(0,Math.sin(Math.min(1,(lt-b26+.5)/.5)*Math.PI/2)):0);gavel(540,720,1.35,(lt<b26-.35?-.8:(lt<b26?-.8+.8*((lt-b26+.35)/.35):0)));
  if(lt>b26&&lt<b26+.3){x.fillStyle='rgba(255,255,255,'+(.35*(1-(lt-b26)/.3))+')';x.fillRect(0,0,W,H)}
  tape(lt<b25?'दो हज़ार बीस':'सुप्रीम कोर्ट भी…',540,260,lt<b25?80:70,cl(lt/.25));yearTo(2000,2020,540,400,100,lt/1.0);
  if(lt>b26)stamp('इजाज़त नहीं',540,1050,96,(lt-b26)/.7,'#FF5A4A');
  if(lt>b27-.3){x.save();x.globalAlpha=ss((lt-b27+.3)/.5);putLive(LV.dn,lt-b27+.3,t,820,1500,420,1);x.restore();lab('धार्मिक भावना',300,1180,52,(lt-b27+.3)/.4,'#FFC93C')}}
function S11(lt,t){const T=R(31)-R(28),b29=R(29)-R(28),b30=R(30)-R(28);cam(1.0+.05*ss(lt/T),540,980,()=>{night(t);palm(90,1560,1.6,t,1);palm(1000,1560,1.8,t,3);groundTemple(.1);gopuram(540,1500,1.3,t,1.2)});
  putLive(LV.dq,lt,t,270,1500,500,1);putLive(LV.p,lt+9,t,830,1500,500,1);
  lab('सोने से भरा मंदिर',540,330,52,(lt-.1)/.4,'#FFC93C');if(lt>b29-.1)lab('एक बंद दरवाज़ा',540,420,52,(lt-b29+.1)/.4,'#9FD8FF');
  if(lt>b30-.2){qmarks(lt-b30+.2,[[540,700,.1]]);tape('ये बात पता थी?',540,250,76,cl((lt-b30+.2)/.25))}}
function OUT(lt,t){outroHuman(lt,t,l=>{vault(t,{});putLive(LV.p,lt+9,t,820,1500,430,1)},{cmt:'दरवाज़ा',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(31)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'match',d:.4},{at:R(4),f:S3,tr:'leak',d:.5},{at:R(5),f:S4,tr:'iris2',d:.5},{at:R(8),f:S5,tr:'whip',d:.4},{at:R(11),f:S6,tr:'dip',d:.5},{at:R(14),f:S7,tr:'push',d:.5},{at:R(17),f:S8,tr:'fade',d:.5},{at:R(20),f:S9,tr:'match',d:.5},{at:R(24),f:S10,tr:'whip',d:.4},{at:R(28),f:S11,tr:'leak',d:.5},{at:R(31),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'drone',.5);ev(.05,'hit',.6);ev(R(1),'boom',.55);ev(R(1)+.3,'sparkle',.4);ev(R(2)-.3,'whoosh',.4);ev(R(3),'hit',.6);ev(R(3)+.1,'rumble',.45);ev(R(4)-.3,'whoosh',.35);ev(R(4)+.3,'tick',.35);ev(R(5),'bell',.5);ev(R(6),'swell',.35);ev(R(8)-.3,'whoosh',.35);ev(R(9),'tick',.4);ev(R(10),'hit',.55);ev(R(11)-.2,'riser',.5);
  ev(R(12),'bell',.4);ev(R(13),'hit',.5);ev(R(14)-.3,'whoosh',.35);ev(R(14),'tick',.4);ev(R(15),'hit',.5);for(let i=0;i<5;i++)ev(R(16)+i*.28,'stone',.5);ev(R(17)-.3,'whoosh',.35);ev(R(17)+.2,'hit',.6);ev(R(19),'boom',.5);ev(R(20)-.3,'whoosh',.35);ev(R(21),'rumble',.5);ev(R(22),'hit',.55);ev(R(23),'stamp',.6);
  ev(R(24)-.3,'whoosh',.35);ev(R(25),'hit',.5);ev(R(26),'boom',.65);ev(R(26),'stamp',.55);ev(R(27),'swell',.4);ev(R(28)-.3,'whoosh',.35);ev(R(30),'hit',.5);outroHumanEv(R(31),{c:.5})}
