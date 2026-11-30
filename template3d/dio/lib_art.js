let SETN='main';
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
function rrG(g,a,b,w,h,r){g.moveTo(a+r,b);g.arcTo(a+w,b,a+w,b+h,r);g.arcTo(a+w,b+h,a,b+h,r);g.arcTo(a,b+h,a,b,r);g.arcTo(a,b,a+w,b,r);g.closePath()}
// ---------- helpers ----------
function d3f(lt,t,cam,o={},filt){const c2=Object.assign({},cam);c2.az=(c2.az||0)+.07*Math.sin(t*.45);c2.el=(c2.el||0)+.025*Math.sin(t*.31+1);const cv=D3.render(Object.assign({set:SETN,lt,t,cam:c2},o));x.save();if(filt)x.filter=filt;x.drawImage(cv,0,0);x.restore()}
function punch(lt,at,amt=.05){const d=lt-at;return d>0&&d<.5?amt*Math.sin(d/.5*3.14):0}
function dashV(x1,y1,y2,p,col='#111'){if(p<=0)return;x.save();x.strokeStyle=col;x.lineWidth=6;x.setLineDash([18,12]);x.beginPath();x.moveTo(x1,y1);x.lineTo(x1,y1+(y2-y1)*eo(p));x.stroke();x.setLineDash([]);
  [[y1,1],[y1+(y2-y1)*eo(p),-1]].forEach(([yy,s])=>{x.beginPath();x.moveTo(x1-22,yy);x.lineTo(x1+22,yy);x.stroke()});x.restore()}
function arrowL(x1,y1,x2,y2,p,col='#E23B3B',lw=12){if(p<=0)return;const ex=x1+(x2-x1)*eo(p),ey=y1+(y2-y1)*eo(p);x.save();x.strokeStyle=col;x.fillStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(x1,y1);x.lineTo(ex,ey);x.stroke();
  const a=Math.atan2(ey-y1,ex-x1);x.translate(ex,ey);x.rotate(a);x.beginPath();x.moveTo(lw*2,0);x.lineTo(-lw*1.6,-lw*1.6);x.lineTo(-lw*1.6,lw*1.6);x.closePath();x.fill();x.restore()}
function dust(cx,cy,lt,n=8){x.save();for(let i=0;i<n;i++){const ph=(lt*1.3+hash(i))%1;x.globalAlpha=(1-ph)*.45;x.fillStyle='#e8d2a8';x.beginPath();x.arc(cx+(hash(i+2)-.5)*120+ph*40,cy-ph*50,10+ph*26,0,6.28);x.fill()}x.restore()}
function vignette(a){const g=x.createRadialGradient(540,900,300,540,900,1200);g.addColorStop(0,'rgba(40,20,5,0)');g.addColorStop(1,`rgba(40,20,5,${a})`);x.fillStyle=g;x.fillRect(0,0,W,H)}
function scratches(t){x.save();x.strokeStyle='rgba(60,40,20,.25)';x.lineWidth=2;for(let i=0;i<3;i++){const px=hash(Math.floor(t*12)+i*7)*W;x.beginPath();x.moveTo(px,0);x.lineTo(px+8,H);x.stroke()}x.restore()}
function grid(){x.fillStyle='#fbf6ea';x.fillRect(0,0,W,H);x.strokeStyle='rgba(70,120,180,.18)';x.lineWidth=2;for(let i=0;i<W;i+=54){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let j=0;j<H;j+=54){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke()}
  x.strokeStyle='rgba(220,80,80,.35)';x.lineWidth=3;x.beginPath();x.moveTo(110,0);x.lineTo(110,H);x.stroke()}
function paperDraw(a,b,w,h,fill){x.save();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=14;x.shadowOffsetY=8;x.fillStyle=fill;x.fillRect(a,b,w,h);x.restore();x.strokeStyle='#fbf4e4';x.lineWidth=8;x.strokeRect(a,b,w,h)}
function speckC(a,b,w,h,n,cols,seed){for(let i=0;i<n;i++){x.globalAlpha=.5;x.fillStyle=cols[i%cols.length];x.beginPath();x.arc(a+hash(seed+i*.91)*w,b+hash(seed+i*2.1)*h,1+hash(i+seed)*2.2,0,6.28);x.fill()}x.globalAlpha=1}
