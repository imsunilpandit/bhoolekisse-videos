var BIGF=1,CAPY=1420;
// 04 Rameswaram — 22 teerthams — LOOP edit. PALETTE: temple-dusk plum/amber + sacred-water cyan glow + sandstone. Signature: the courtyard of 22 stone wells that light up one by one; same courtyard at the start and the end (seamless loop).
TONE={warm:'rgba(255,170,90,.10)',shadow:'rgba(40,30,70,.22)',k:1};CAPC=['#7FE3FF','#FFC46B'];
useStyle("tr26",null);const R=k=>P[k];const RAAZ=P[15],OUTRO=P[34];
KEYW=['बाईस','कुएँ','कुंड...','कुंड','तीर्थ,','बाणों','गलियारों','रामेश्वरम','रामनाथस्वामी','समुद्र','रेत','शिवलिंग','तीर्थ','कैसे','मान्यता','तरकश','बाण','स्नान','शुद्धि','हनुमान','कैलाश','पूजा','पहले','कुआँ','पता','एक'];
const lingProp=(g,L,Rr,u)=>{const mx=(L.wx+Rr.wx)/2,my=(L.wy+Rr.wy)/2-u*.1;g.save();const gl=g.createRadialGradient(mx,my-u*.3,2,mx,my-u*.3,u*1.1);gl.addColorStop(0,'rgba(255,220,140,.7)');gl.addColorStop(1,'rgba(255,180,80,0)');g.fillStyle=gl;g.fillRect(mx-u*1.2,my-u*1.5,u*2.4,u*2.4);
  g.fillStyle='#5a4a3e';g.beginPath();g.ellipse(mx,my+u*.05,u*.55,u*.16,0,0,2*PI);g.fill();g.fillStyle='#8a7a6e';g.beginPath();g.moveTo(mx-u*.2,my);g.lineTo(mx-u*.2,my-u*.45);g.quadraticCurveTo(mx,my-u*.78,mx+u*.2,my-u*.45);g.lineTo(mx+u*.2,my);g.closePath();g.fill();g.restore()};
const spoutDrop=0;
const RAMB=person({skin:'#4a6a9a',top:'bare',bottom:'dhoti',botCol:'#f0b020',border:'#b81e18',crown:mukut('#e0b020','#b0182a'),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4e3b0',prop:PROP.bow});
const RAM0=person({skin:'#4a6a9a',top:'bare',bottom:'dhoti',botCol:'#f0b020',border:'#b81e18',crown:mukut('#e0b020','#b0182a'),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4e3b0'});
const HANS={skin:'#cf4e1c',build:1.28,top:'bare',bottom:'dhoti',botCol:'#b81e18',border:'#e0aa22',waist:'#e0aa22',vanar:1,muzzle:'#e3955e',crown:mukut(),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',janeu:1,tail:1,browCol:'#4a1606',tilak:'#f4e3b0'};
const HANL=person(Object.assign({},HANS,{gada:0,prop:lingProp}));
const PIM=person({skin:'#8a5a3a',top:'kurta',topCol:'#f4f0e4',bottom:'dhoti',botCol:'#f4f0e4',hair:RH.short('#14100c'),mous:'#14100c',tilak:'#e84a1a',shawl:'#c8401e',shoe:'#2a1a10'});
const PIF=person({female:1,skin:'#a87450',top:'blouse',topCol:'#2a8a5a',bottom:'saree',botCol:'#e8402a',border:'#f0c030',pallu:'#e8402a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',bangle:'#c8302a',shoe:'#2a1a10'});
const PRI=person({skin:'#8a5a3a',top:'bare',bottom:'dhoti',botCol:'#f0e8d4',border:'#c8401e',janeu:1,hair:RH.short('#14100c'),mous:'#14100c',tilak:'#f4f0e0',necklace:'#8a5a20',shawl:'#e8a020',prop:PROP.lamp,shoe:'#2a1a10'});
const LV={};
function setup(){const nam=s=>(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.2)/.6)),t,s,.5);
  LV.rs=LIVE(RAMB,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.12,lel:.1,head:.05},t,1,.4));
  LV.rb=LIVE(RAMB,(lt,t)=>idle({rsh:.2,rel:.1,lsh:.3,lel:-.3,head:.08},t,2,.5));
  LV.rn=LIVE(RAM0,nam(3));LV.pm=LIVE(PIM,nam(4));LV.pf=LIVE(PIF,nam(5));LV.pm2=LIVE(PIM,nam(6));
  LV.pmq=LIVE(PIM,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,7,.6));LV.pfq=LIVE(PIF,(lt,t)=>idle({head:.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,8,.6));
  LV.pms=LIVE(PIM,(lt,t)=>idle({rsh:.1,rel:.12,lsh:.1,lel:.12,head:.05},t,9,.4));LV.pfs=LIVE(PIF,(lt,t)=>idle({rsh:.1,rel:.12,lsh:.1,lel:.12,head:-.05},t,10,.4));
  LV.h=LIVE(HANL,(lt,t)=>idle(smoothPose({},{lsh:.38,lel:-1.95,rsh:.38,rel:-1.95},ss((lt-.2)/.6)),t,11,.5));
  LV.pr=LIVE(PRI,(lt,t)=>idle({rsh:.45,rel:-1.45,lsh:.1,lel:.05,head:.05},t,12,.5))}
// ---------- world ----------
function gopuram(cx,by,s,t,lit=0){x.save();x.translate(cx,by);x.scale(s,s);const cols=['#d09a6a','#c8643a','#e0b078','#b84a2a'];let w=380,y=0;
  x.fillStyle='#b88a60';x.fillRect(-w/2,-130,w,130);x.fillStyle='#1a0e0a';x.beginPath();x.moveTo(-50,0);x.lineTo(-50,-90);x.quadraticCurveTo(0,-140,50,-90);x.lineTo(50,0);x.closePath();x.fill();if(lit>0)glowAt(0,-60,120,'rgba(255,190,100,'+(.7*lit)+')');
  y=-130;for(let i=0;i<7;i++){const h=68-i*3,w2=w*(1-i*.11),w3=w*(1-(i+1)*.11);x.fillStyle=cols[i%4];x.beginPath();x.moveTo(-w2/2,y);x.lineTo(w2/2,y);x.lineTo(w3/2,y-h);x.lineTo(-w3/2,y-h);x.closePath();x.fill();x.fillStyle='rgba(60,20,10,.35)';x.fillRect(-w2/2,y-6,w2,6);
    x.fillStyle='#2a140c';const n=Math.max(2,6-i);for(let j=0;j<n;j++){const px=-w3/2+(j+.5)*w3/n;x.beginPath();x.moveTo(px-9,y-12);x.lineTo(px-9,y-h+22);x.quadraticCurveTo(px,y-h+8,px+9,y-h+22);x.lineTo(px+9,y-12);x.fill()}y-=h}
  x.fillStyle='#e8c870';x.beginPath();x.moveTo(-90,y);x.quadraticCurveTo(0,y-90,90,y);x.closePath();x.fill();for(let i=-1;i<=1;i++){x.fillRect(i*34-4,y-110,8,26);x.beginPath();x.arc(i*34,y-114,9,0,6.28);x.fill()}x.restore()}
function arcade(t){x.fillStyle='#2a1612';x.fillRect(-100,640,W+200,360);glowAt(540,860,640,'rgba(255,170,80,.45)');
  for(let i=0;i<11;i++){const px=i*108-10;const g=x.createLinearGradient(px-22,0,px+22,0);g.addColorStop(0,'#caa07a');g.addColorStop(.5,'#e8c496');g.addColorStop(1,'#8a6444');x.fillStyle=g;x.fillRect(px-20,690,40,300);x.fillStyle='#a07850';x.fillRect(px-30,676,60,22);x.fillRect(px-28,982,56,16);x.strokeStyle='rgba(70,40,20,.4)';x.lineWidth=3;for(let j=0;j<4;j++){x.beginPath();x.moveTo(px-20,730+j*60);x.lineTo(px+20,730+j*60);x.stroke()}}
  x.fillStyle='#a47c54';x.fillRect(-100,640,W+200,46);x.fillStyle='#7a5438';x.fillRect(-100,680,W+200,8);x.fillStyle='#d8b078';x.fillRect(-100,636,W+200,8)}
function wellsPos(){const a=[];for(let i=0;i<8;i++)a.push([190+i*100,1000,32]);for(let i=0;i<8;i++)a.push([190+i*100,1108,42]);for(let i=0;i<6;i++)a.push([240+i*120,1228,54]);return a}
const WP=wellsPos();
function wellDraw(cx,cy,r,L,t){x.save();if(L>.05)glowAt(cx,cy,r*(1.7+L*1.6),'rgba(110,220,255,'+(.2+.28*L)+')');
  x.fillStyle='#6a5844';x.beginPath();x.ellipse(cx,cy+r*.14,r,r*.46,0,0,6.28);x.fill();x.fillStyle='#a69078';x.beginPath();x.ellipse(cx,cy,r,r*.44,0,0,6.28);x.fill();
  const g=x.createLinearGradient(cx,cy-r*.3,cx,cy+r*.3);g.addColorStop(0,L>.5?'#9ff0ff':'#2a5a80');g.addColorStop(1,L>.5?'#3ab0e0':'#12304c');x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,r*.76,r*.31,0,0,6.28);x.fill();
  if(L>.5){x.strokeStyle='rgba(255,215,130,'+(.4+.6*ss((L-.5)*2))+')';x.lineWidth=Math.max(3,r*.1);x.beginPath();x.ellipse(cx,cy,r*1.04,r*.47,0,0,6.28);x.stroke();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(cx-r*.2,cy-r*.06,r*.22,r*.07,0,0,6.28);x.fill()}x.restore()}
function courtyard(t,lt,ramp){skyV(['#2a2f66','#9a5a8a','#f4a46a','#fbd8a0']);glowAt(540,640,620,'rgba(255,200,130,.5)');gopuram(300,700,.9,t,1);gopuram(790,700,.62,t,.8);arcade(t);
  const g=x.createLinearGradient(0,990,0,H);g.addColorStop(0,'#b89a78');g.addColorStop(1,'#7a5e46');x.fillStyle=g;x.fillRect(-100,980,W+200,H);x.strokeStyle='rgba(60,40,24,.35)';x.lineWidth=3;for(let i=-6;i<=16;i++){x.beginPath();x.moveTo(540+(i*100-540)*.15,990);x.lineTo(540+(i*100-540)*2.2,H);x.stroke()}for(let j=0;j<7;j++){const yy=990+Math.pow(j/6,1.7)*900;x.beginPath();x.moveTo(-100,yy);x.lineTo(W+100,yy);x.stroke()}
  WP.forEach(([cx,cy,r],i)=>{const base=.32+.09*Math.sin(t*2+i);const L=ramp>=0?Math.max(base,ss((ramp-i*.065)/.28)):base;wellDraw(cx,cy,r,L,t)})}
function tableau(t,lt,ramp=-1){courtyard(t,lt,ramp);glowAt(540,820,300,'rgba(255,210,130,.45)');putLive(LV.rs,9,t,540,975,330,1);putLive(LV.pm,9,t,90,1330,330,1);putLive(LV.pf,9,t,990,1330,320,1);motes(t,22,'rgba(255,220,170,')}
function lightArrow(x1,y1,x2,y2,p){if(p<=0)return;const k=eo(Math.min(1,p)),ex=x1+(x2-x1)*k,ey=y1+(y2-y1)*k,a=Math.atan2(y2-y1,x2-x1),fade=1-ss((p-1)/.4);if(fade<=0)return;x.save();x.globalAlpha=fade;x.lineCap='round';x.shadowColor='rgba(255,220,120,1)';x.shadowBlur=22;x.strokeStyle='#ffe8a0';x.lineWidth=7;x.beginPath();x.moveTo(ex-Math.cos(a)*90,ey-Math.sin(a)*90);x.lineTo(ex,ey);x.stroke();x.fillStyle='#fff6d0';x.beginPath();x.moveTo(ex+Math.cos(a)*22,ey+Math.sin(a)*22);x.lineTo(ex+Math.cos(a+2.5)*18,ey+Math.sin(a+2.5)*18);x.lineTo(ex+Math.cos(a-2.5)*18,ey+Math.sin(a-2.5)*18);x.closePath();x.fill();x.restore()}
function wellGrid(cx0,cy0,cols,dx,dy,r,litFn,t,n=22){const rows=Math.ceil(n/cols);const pos=[];for(let i=0;i<n;i++){const row=Math.floor(i/cols),inRow=Math.min(cols,n-row*cols);const col=i%cols;pos.push([cx0+(col-(inRow-1)/2)*dx,cy0+row*dy])}pos.forEach(([px,py],i)=>wellDraw(px,py,r,litFn(i),t));return pos}
function perspCorr(t,k){skyV(['#ffe9b0','#ffd890','#6a4a30']);const vx=540,vy=840;x.fillStyle='#fff3c8';x.fillRect(vx-70,vy-70,140,110);x.fillStyle='#4aa8d8';x.fillRect(vx-70,vy-4,140,44);glowAt(vx,vy,400,'rgba(255,240,190,.7)');
  const g=x.createLinearGradient(0,vy,0,H);g.addColorStop(0,'#8a6a4e');g.addColorStop(1,'#b8966c');x.fillStyle=g;x.fillRect(-100,vy+30,W+200,H);const g2=x.createLinearGradient(0,0,0,vy);g2.addColorStop(0,'#3a2418');g2.addColorStop(1,'#7a5436');x.fillStyle=g2;x.fillRect(-100,-100,W+200,vy-30+100);
  x.fillStyle='rgba(255,255,255,.1)';for(let i=-4;i<=4;i++){x.beginPath();x.moveTo(vx+i*14,vy+30);x.lineTo(vx+i*260,H);x.lineTo(vx+i*260+30,H);x.lineTo(vx+i*14+4,vy+30);x.fill()}
  const fr=k%1;for(let d=14;d>=0;d--){const z=d-fr+.5;if(z<.35)continue;const f=420/z;const px=[vx-f*1.05,vx+f*1.05];const yb=vy+f*.92,yt=vy-f*1.15,w=f*.2;
    x.fillStyle='rgba(30,16,8,'+Math.min(.7,z*.05)+')';x.fillRect(px[0]-w,yb-4,px[1]-px[0]+2*w,6);
    px.forEach(xx=>{const gg=x.createLinearGradient(xx-w/2,0,xx+w/2,0);gg.addColorStop(0,'#d8b088');gg.addColorStop(.5,'#f0d0a4');gg.addColorStop(1,'#9a7048');x.fillStyle=gg;x.fillRect(xx-w/2,yt,w,yb-yt);x.fillStyle='#b88c60';x.fillRect(xx-w*.7,yt-w*.3,w*1.4,w*.4);x.fillRect(xx-w*.65,yb-w*.35,w*1.3,w*.35);x.strokeStyle='rgba(80,44,20,.4)';x.lineWidth=Math.max(1,f*.012);for(let j=1;j<6;j++){x.beginPath();x.moveTo(xx-w/2,yt+(yb-yt)*j/6);x.lineTo(xx+w/2,yt+(yb-yt)*j/6);x.stroke()}});
    x.fillStyle='#8a6240';x.fillRect(px[0]-w,yt-w*.7,px[1]-px[0]+2*w,w*.5);if(z<5){diya(px[0]+w*.8,yb-w*.4,Math.max(5,f*.04),t,d)}}}
function seaTemple(t,o={}){skyV(['#6ab4e8','#a8d8f0','#f2ecd6']);x.fillStyle='#fff';cloudBank(t,300,'rgba(255,255,255,.55)',4,6);
  const g=x.createLinearGradient(0,880,0,1140);g.addColorStop(0,'#5aaedc');g.addColorStop(1,'#2a7ab0');x.fillStyle=g;x.fillRect(-100,880,W+200,260);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=4;for(let j=0;j<6;j++){const yy=910+j*40;x.beginPath();for(let i=-1;i<=14;i++){const px=i*90+((t*30*(j%2?1:-1))%90),py=yy+Math.sin(i+j+t*1.4)*6;i>-1?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
  const sg=x.createLinearGradient(0,1130,0,H);sg.addColorStop(0,'#eed9a8');sg.addColorStop(1,'#c8a870');x.fillStyle=sg;x.beginPath();x.moveTo(-100,1130);x.quadraticCurveTo(540,1090,1180,1140);x.lineTo(1180,H);x.lineTo(-100,H);x.closePath();x.fill();
  x.fillStyle='#d8b880';x.fillRect(-100,1126,W+200,12);gopuram(o.gx??420,1150,o.gs??1.0,t,.6);
  for(let i=0;i<3;i++){const px=860+i*110,py=1210+i*40;x.strokeStyle='#5a3a1a';x.lineWidth=14;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+24,py-170,px+10,py-330);x.stroke();x.fillStyle='#2a7a3a';for(let j=0;j<6;j++){x.save();x.translate(px+10,py-330);x.rotate(-1.3+j*.5+Math.sin(t*1.5+j)*.06);x.beginPath();x.ellipse(70,0,76,12,0,0,6.28);x.fill();x.restore()}}}
function sandLinga(cx,by,s,t,gl=1){x.save();x.translate(cx,by);x.scale(s,s);if(gl>0)glowAt(0,-120,320,'rgba(255,220,150,'+(.4*gl)+')');x.fillStyle='rgba(60,40,20,.25)';x.beginPath();x.ellipse(0,6,170,24,0,0,6.28);x.fill();
  x.fillStyle='#c8a468';x.beginPath();x.moveTo(-160,0);x.quadraticCurveTo(-170,-40,-120,-52);x.lineTo(120,-52);x.quadraticCurveTo(170,-40,160,0);x.closePath();x.fill();x.fillStyle='#b89458';x.beginPath();x.ellipse(0,-52,120,26,0,0,6.28);x.fill();
  const gg=x.createLinearGradient(-50,0,50,0);gg.addColorStop(0,'#e6c88a');gg.addColorStop(1,'#b89458');x.fillStyle=gg;x.beginPath();x.moveTo(-52,-52);x.lineTo(-52,-190);x.quadraticCurveTo(0,-260,52,-190);x.lineTo(52,-52);x.closePath();x.fill();
  x.fillStyle='rgba(255,246,220,.55)';for(let i=0;i<12;i++){x.fillRect(-100+hash(i)*200,-40-hash(i+5)*20,3,3)}
  x.strokeStyle='#f4f0e0';x.lineWidth=4;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-40,-170+i*12);x.quadraticCurveTo(0,-160+i*12,40,-170+i*12);x.stroke()}x.restore()}
function quiverArt(cx,by,s,t,nLit,fan){x.save();x.translate(cx,by);x.scale(s,s);
  for(let i=0;i<22;i++){const a=-.72+i*(1.44/21),len=330+(i%3)*16;x.save();x.rotate(a);x.strokeStyle='#8a6a3a';x.lineWidth=6;x.beginPath();x.moveTo(0,-40);x.lineTo(0,-len);x.stroke();const lit=i<nLit;if(lit){x.shadowColor='rgba(255,220,120,1)';x.shadowBlur=20}x.fillStyle=lit?'#ffe9a0':'#c8c8d0';x.beginPath();x.moveTo(0,-len-34);x.lineTo(-9,-len);x.lineTo(9,-len);x.closePath();x.fill();x.shadowBlur=0;x.fillStyle=i%2?'#e8402a':'#f4f0e0';x.beginPath();x.moveTo(0,-62);x.lineTo(-12,-84);x.lineTo(0,-96);x.lineTo(12,-84);x.closePath();x.fill();x.restore()}
  const g=x.createLinearGradient(-80,0,80,0);g.addColorStop(0,'#6a3a1a');g.addColorStop(.5,'#9a5a2a');g.addColorStop(1,'#5a2e14');x.fillStyle=g;x.beginPath();x.moveTo(-70,-60);x.lineTo(70,-60);x.lineTo(56,150);x.quadraticCurveTo(0,172,-56,150);x.closePath();x.fill();x.fillStyle='#e0b030';x.fillRect(-72,-64,144,18);x.fillRect(-60,20,120,10);x.fillRect(-56,100,112,10);x.restore()}
function spoutWall(t,xs){x.fillStyle='#7a6048';x.fillRect(-100,420,W+200,980);x.fillStyle='#8e7258';for(let j=0;j<9;j++){x.fillRect(-100,430+j*112,W+200,6)}for(let i=0;i<8;i++){for(let j=0;j<9;j+=1){x.fillRect(i*160+(j%2)*80,430+j*112,6,112)}}
  x.fillStyle='#a88a68';x.fillRect(-100,404,W+200,30);xs.forEach(px=>{x.fillStyle='#3a2a1e';x.beginPath();x.ellipse(px,610,52,46,0,0,6.28);x.fill();x.fillStyle='#b89a74';x.beginPath();x.ellipse(px,600,40,34,0,0,6.28);x.fill();x.fillStyle='#2a1a10';x.beginPath();x.ellipse(px,622,16,12,0,0,6.28);x.fill()})}
function stream(px,y0,y1,t){x.save();x.strokeStyle='rgba(150,225,255,.9)';x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(px,y0);x.lineTo(px+Math.sin(t*6)*2,y1);x.stroke();x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=4;x.beginPath();x.moveTo(px-3,y0);x.lineTo(px-3,y1);x.stroke();
  for(let i=0;i<14;i++){const k=((t*1.3+i/14)%1);x.fillStyle='rgba(170,235,255,'+(.8*(1-k))+')';x.beginPath();x.arc(px+(hash(i)-.5)*140*k,y1-20+k*160,4+hash(i+2)*4,0,6.28);x.fill()}x.restore()}
function kailasa(t){skyV(['#16224a','#5a7ab0','#c8dcf0']);for(let i=0;i<40;i++){x.fillStyle='rgba(255,255,255,.6)';x.fillRect(hash(i)*W,hash(i+3)*420,2,2)}
  x.fillStyle='#8a9ab6';x.beginPath();x.moveTo(-100,1200);x.lineTo(180,860);x.lineTo(380,1000);x.lineTo(540,520);x.lineTo(760,980);x.lineTo(900,840);x.lineTo(1180,1200);x.closePath();x.fill();
  x.fillStyle='#f6f9ff';x.beginPath();x.moveTo(540,520);x.lineTo(430,720);x.lineTo(490,690);x.lineTo(540,760);x.lineTo(590,690);x.lineTo(650,730);x.closePath();x.fill();glowAt(540,640,360,'rgba(255,230,170,.35)');
  x.fillStyle='#dfe8f4';x.fillRect(-100,1200,W+200,H);x.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<6;i++){x.beginPath();x.ellipse(120+i*170,1250+i%3*60,120,16,0,0,6.28);x.fill()}snowFall(t,60,.7)}
function templeNight(t){x.fillStyle='#2a1612';x.fillRect(-300,-300,W+600,H+600);glowAt(540,900,760,'rgba(255,170,80,.45)');x.fillStyle='#4a2a1c';x.fillRect(-300,1330,W+600,700);for(let i=0;i<2;i++){const px=30+i*1020;const g=x.createLinearGradient(px-30,0,px+30,0);g.addColorStop(0,'#caa07a');g.addColorStop(.5,'#e8c496');g.addColorStop(1,'#8a6444');x.fillStyle=g;x.fillRect(px-30,500,60,830)}x.fillStyle='#a07850';x.fillRect(-100,470,W+200,40);diya(160,1330,26,t,1);diya(920,1330,26,t,2)}
// ---------- scenes ----------
function S1(lt,t){const T=R(2);kb(lt,T,1.05,1.0,540,1000,540,1020,()=>tableau(t,lt,lt-.15));
  countTo(22,' कुएँ-कुंड',540,500,112,(lt-.1)/1.55);tape(lt<R(1)?'बाईस कुएँ और कुंड…':'एक ही मंदिर के अंदर!',540,250,68,cl(lt/.25))}
function S2(lt,t){const b3=R(3)-R(2),b4=R(4)-R(2),T=R(5)-R(2);const bow=[430,1010];
  kb(lt,T,1.0,1.05,540,960,540,960,()=>{templeNight(t);putLive(LV.rb,lt,t,300,1500,520,1);
    const pos=wellGrid(800,520,4,108,122,34,i=>lt>b4?Math.max(.18,ss((lt-b4-.25-i*.07)/.3)):.18,t);
    if(lt>b4)pos.forEach(([px,py],i)=>lightArrow(bow[0],bow[1],px-18,py-4,(lt-b4-i*.07)/.28))});
  chip('कहते हैं',540,420,54,lt/.3,'#FFC46B','#2a1606',-.03);if(lt>b3)countTo(22,' तीर्थ',800,430,64,(lt-b3)/1.0,'#7FE3FF');tape(lt<b4?'ये बाईस तीर्थ…':'राम के बाईस बाणों से!',540,250,66,cl(lt/.25))}
function S3(lt,t){const T=R(7)-R(5);kb(lt,T,1.0,1.08,540,880,540,860,()=>perspCorr(t,lt*.55));
  chip('सबसे लंबे गलियारों में से एक',540,520,50,(lt-.9)/.35,'#FFC46B','#2a1606',-.025);tape('मंदिर का गलियारा',540,250,72,cl(lt/.25))}
function S4(lt,t){const b8=R(8)-R(7),b9=R(9)-R(7),T=R(10)-R(7);
  if(lt<b8){skyV(['#1a2440','#2a3a60','#3a4a70']);indiaMap(540,900,700,lt/.9,[.46,.9],'रामेश्वरम');tape('तमिलनाडु',540,250,78,cl(lt/.25));return}
  if(lt<b9){const l=lt-b8;kb(l,b9-b8,1.0,1.12,420,900,430,860,()=>seaTemple(t,{gx:540,gs:1.15}));lab('रामनाथस्वामी मंदिर',540,430,54,(l-.15)/.35,'#FFC46B');tape('रामेश्वरम',540,250,78,cl(l/.25));return}
  const l=lt-b9;kb(l,T-b9,1.1,1.0,430,900,540,960,()=>seaTemple(t,{gx:330,gs:.85}));lab('समुद्र किनारे',700,620,56,(l-.1)/.35,'#7FE3FF');tape('समुद्र किनारे',540,250,78,cl(l/.25))}
function S5(lt,t){const T=R(13)-R(10),b11=R(11)-R(10),b12=R(12)-R(10);kb(lt,T,1.0,1.08,540,960,540,930,()=>{seaTemple(t,{gx:880,gs:.5});x.fillStyle='rgba(20,20,50,.12)';x.fillRect(0,0,W,H);sandLinga(720,1300,1.0,t,.9+.1*Math.sin(t*3));putLive(LV.rn,lt,t,290,1500,500,1)});
  chip('कहते हैं',540,420,54,lt/.3,'#FFC46B','#2a1606',-.03);if(lt>b12)factCard('★','रेत का शिवलिंग',540,520,(lt-b12)/.4,44);tape(lt<b12?'भगवान राम…':'रेत का शिवलिंग',540,250,72,cl(lt/.25))}
function S6(lt,t){const T=R(15)-R(13);kb(lt,T,1.0,1.06,540,980,540,960,()=>{courtyard(t,lt,-1);putLive(LV.pmq,lt,t,320,1500,600,1)});
  qmarks(lt,[[860,640,.15],[200,640,-.12]]);if(lt>R(14)-R(13))countTo(22,' तीर्थ?',780,1120,70,(lt-(R(14)-R(13)))/.8,'#7FE3FF');tape(lt<R(14)-R(13)?'एक ही मंदिर में…':'इतने तीर्थ कैसे बने?',540,250,66,cl(lt/.25))}
function S7(lt,t){const T=R(17)-R(15),b16=R(16)-R(15);x.fillStyle='#1a0e0a';x.fillRect(0,0,W,H);glowAt(540,900,700,'rgba(255,190,100,.4)');
  const k=ss((lt-.2)/1.2);x.save();x.translate(540,880);const sw=380,sh=1000*k;x.fillStyle='#d8c08a';rr(-sw,-sh/2,sw*2,sh,18);x.fill();x.fillStyle='#8a6a3a';rr(-sw-24,-sh/2-16,sw*2+48,36,16);x.fill();rr(-sw-24,sh/2-20,sw*2+48,36,16);x.fill();
  x.strokeStyle='rgba(90,50,20,.45)';x.lineWidth=7;x.lineCap='round';for(let i=0;i<11;i++){if(-sh/2+70+i*80>sh/2-60)break;x.beginPath();x.moveTo(-sw+60,-sh/2+70+i*80);x.lineTo(-sw+60+(i%3?520:640),-sh/2+70+i*80);x.stroke()}x.restore();
  diya(170,1200,30,t,1);diya(910,1200,30,t,2);if(lt>b16)stamp('मान्यता',540,900,120,(lt-b16)/1.0,'#c8401e',-.08);qmarks(lt,[[880,520,.15]]);tape(lt<b16?'जवाब…':'एक पुरानी मान्यता',540,250,74,cl(lt/.25))}
function S8(lt,t){const T=R(21)-R(17),b18=R(18)-R(17),b19=R(19)-R(17),b20=R(20)-R(17);const nl=Math.floor(22*ss((lt-b19)/(b20-b19)));
  kb(lt,T,1.0,1.05,540,960,540,960,()=>{templeNight(t);putLive(LV.rb,lt,t,300,1500,520,1);quiverArt(770,780,.78,t,Math.max(0,nl),1);
    wellGrid(760,960,6,76,76,25,i=>i<nl?1:.18,t)});
  chip('मान्यता है',540,420,52,lt/.3,'#FFC46B','#2a1606',-.03);if(lt>b18)countTo(22,' बाण',770,345,64,(lt-b18)/1.0,'#FFC46B');if(lt>b20)factCard('1','बाण = 1 तीर्थ',540,1245,(lt-b20)/.4,44);tape(lt<b19?'राम के तरकश में…':'हर बाण से एक तीर्थ',540,250,64,cl(lt/.25))}
function S9(lt,t){const T=R(24)-R(21),b22=R(22)-R(21),b23=R(23)-R(21);kb(lt,T,1.0,1.06,540,960,540,960,()=>{skyV(['#f0d8a8','#e8b878','#c8946a']);spoutWall(t,[300,780]);stream(300,640,830,t);stream(780,640,830,t);putLive(LV.pm2,lt,t,300,1375,580,1);putLive(LV.pf,lt,t,780,1375,560,1)});
  chip('सदियों से…',540,420,52,lt/.3,'#FFC46B','#2a1606',-.03);if(lt>b22)lab('पवित्र जल में स्नान',540,740,46,(lt-b22)/.35,'#7FE3FF');if(lt>b23)lab('शुद्धि की आस्था',540,520,52,(lt-b23)/.35,'#FFC46B');tape('श्रद्धालु और स्नान',540,250,68,cl(lt/.25))}
function S10(lt,t){const T=R(28)-R(24),b25=R(25)-R(24),b26=R(26)-R(24),b27=R(27)-R(24);kb(lt,T,1.0,1.06,540,960,540,930,()=>{kailasa(t);putLive(LV.h,lt,t,540,1500,540,1)});
  chip('एक और कथा',540,420,54,lt/.3,'#9FE3FF','#0a1c2a',-.03);if(lt>b25+.2)lab('कहते हैं',540,500,50,(lt-b25-.2)/.3,'#FFC46B');if(lt>b26)lab('कैलाश से',200,760,52,(lt-b26)/.35,'#7FE3FF');if(lt>b27)factCard('2','दूसरा शिवलिंग',540,1245,(lt-b27)/.4,44);tape('हनुमान जी कैलाश से',540,250,66,cl(lt/.25))}
function S11(lt,t){const T=R(31)-R(28),b29=R(29)-R(28),b30=R(30)-R(28);kb(lt,T,1.0,1.08,540,980,540,940,()=>{templeNight(t);shivling(740,1330,1.3,1.1+.2*Math.sin(t*3));diya(560,1340,22,t,4);putLive(LV.pr,lt,t,290,1500,520,1)});
  chip('परंपरा',540,420,54,lt/.3,'#FFC46B','#2a1606',-.03);if(lt>b30)factCard('1','पहली पूजा यहीं',540,1245,(lt-b30)/.4,44);tape(lt<b30?'पूजा पहले…':'उसी शिवलिंग की',540,250,72,cl(lt/.25))}
function S12(lt,t){const T=R(34)-R(31),b32=R(32)-R(31),b33=R(33)-R(31);kb(lt,T,1.0,1.06,540,980,540,960,()=>{courtyard(t,lt,-1+ (lt>b32?lt-b32+.3:-1)*0);WP.forEach(()=>{});putLive(LV.pfq,lt,t,720,1500,580,1)});
  countTo(22,' तीर्थ',300,640,84,(lt-.1)/.8,'#7FE3FF');if(lt>b33)qmarks(lt-b33+.4,[[170,900,-.12]]);tape(lt<b32?'एक मंदिर…':(lt<b33?'बाईस तीर्थ':'ये बात पता थी?'),540,250,74,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{tableau(t,lt,-1)},{cmt:'कुआँ',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(34)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(5),f:S3,tr:'leak',d:.5},{at:R(7),f:S4,tr:'push',d:.5},{at:R(10),f:S5,tr:'dip',d:.5},{at:R(13),f:S6,tr:'match',d:.5},{at:R(15),f:S7,tr:'fade',d:.6},{at:R(17),f:S8,tr:'iris2',d:.6},{at:R(21),f:S9,tr:'whip',d:.4},{at:R(24),f:S10,tr:'leak',d:.5},{at:R(28),f:S11,tr:'dip',d:.5},{at:R(31),f:S12,tr:'push',d:.5},{at:R(34),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'bell',.45);ev(.1,'hit',.55);ev(R(1),'boom',.5);ev(R(2)-.3,'whoosh',.4);ev(R(3),'tick',.4);ev(R(4),'sparkle',.5);ev(R(4)+.5,'tick',.3);ev(R(5)-.3,'whoosh',.35);ev(R(6),'hit',.55);
  ev(R(7)-.3,'whoosh',.35);ev(R(7)+.4,'pop',.4);ev(R(8),'hit',.5);ev(R(9),'water',.4);ev(R(10)-.3,'whoosh',.35);ev(R(11),'shankh',.4);ev(R(12),'sparkle',.45);ev(R(13)-.3,'whoosh',.35);ev(R(14),'riser',.5);
  ev(R(15),'hit',.5);ev(R(16),'stamp',.5);ev(R(17)-.2,'whoosh',.35);ev(R(18),'hit',.5);ev(R(19),'sparkle',.5);ev(R(20),'water',.45);ev(R(21)-.3,'whoosh',.35);ev(R(22),'water',.45);ev(R(23),'bell',.4);
  ev(R(24)-.3,'whoosh',.4);ev(R(26),'hit',.5);ev(R(27),'sparkle',.45);ev(R(28)-.3,'whoosh',.35);ev(R(30),'bell',.45);ev(R(31)-.3,'whoosh',.35);ev(R(32),'hit',.45);ev(R(33),'pop',.4);outroHumanEv(R(34),{c:.5})}
