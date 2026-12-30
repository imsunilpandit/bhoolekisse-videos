// extra looks. mat({...}) keeps the same interface as rig.js material()
import {mix,dk,lt,hash,ell,TAU,clamp} from './rig.js';
const sh=(p,x,y)=>{const q=new Path2D();q.rect(-4000,-4000,8000,8000);q.addPath(p,new DOMMatrix([1,0,0,1,x,y]));return q};
const cv=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);return c};
const wrapDot=(g,n,x,y,r)=>{for(const a of[-n,0,n])for(const b of[-n,0,n]){g.beginPath();g.arc(x+a,y+b,r,0,TAU);g.fill()}};
export const TEX={
 grain:c=>cv(256,(g,n)=>{for(let i=0;i<9000;i++){g.fillStyle=c;g.globalAlpha=.35+hash(i)*.6;g.fillRect(hash(i*3)*n,hash(i*7)*n,1.7,1.7)}}),
 dots:(c,s=9,r=2.6)=>cv(s*2,(g,n)=>{g.fillStyle=c;[[0,0],[s,s]].forEach(q=>wrapDot(g,n,q[0],q[1],r))}),
 hatch:(c,s=9,w=2.4,k=1)=>cv(s*4,(g,n)=>{g.strokeStyle=c;g.lineWidth=w;for(let i=-n;i<n*2;i+=s){g.beginPath();g.moveTo(i,k>0?n:0);g.lineTo(i+n,k>0?0:n);g.stroke()}}),
 lines:(c,s=8,w=2)=>cv(s*8,(g,n)=>{g.strokeStyle=c;g.lineWidth=w;for(let y=s/2;y<n;y+=s){g.beginPath();for(let x=0;x<=n;x+=4)g.lineTo(x,y+Math.sin(x/n*TAU)*1.6);g.stroke()}}),
 stitch:(c,c2)=>cv(36,(g,n)=>{g.lineCap='round';g.lineWidth=3.4;for(let r=0;r<6;r++)for(let i=0;i<3;i++){const x=i*12+(r%2)*6,y=r*6+3;g.strokeStyle=(i+r)%3?c:c2;for(const a of[-n,0,n]){g.beginPath();g.moveTo(x+a,y);g.lineTo(x+a+7.4,y-1.6);g.stroke()}}}),
 brush:()=>cv(420,(g,n)=>{g.lineCap='round';for(let i=0;i<620;i++){const x=hash(i)*n,y=hash(i*3)*n,l=26+hash(i*5)*46,a=-.5+hash(i*7)*.8;g.strokeStyle=hash(i*9)>.5?`rgba(255,244,214,${.05+hash(i*2)*.13})`:`rgba(10,8,34,${.05+hash(i*2)*.15})`;g.lineWidth=5+hash(i*11)*9;for(const p of[-n,0,n])for(const q of[-n,0,n]){g.beginPath();g.moveTo(x+p,y+q);g.quadraticCurveTo(x+p+l*.5,y+q+Math.sin(a)*l*.5-5,x+p+Math.cos(a)*l,y+q+Math.sin(a)*l);g.stroke()}}}),
 wash:()=>cv(512,(g,n)=>{for(let i=0;i<150;i++){const x=hash(i)*n,y=hash(i*3)*n,r=24+hash(i*5)*80;for(const p of[-n,0,n])for(const q of[-n,0,n]){const G=g.createRadialGradient(x+p,y+q,r*.2,x+p,y+q,r);const w=hash(i*9)>.5?'255,255,255':'40,30,80';G.addColorStop(0,`rgba(${w},.10)`);G.addColorStop(.85,`rgba(${w},.05)`);G.addColorStop(1,`rgba(${w},0)`);g.fillStyle=G;g.fillRect(x+p-r,y+q-r,2*r,2*r)}}}),
 tiles:()=>cv(240,(g,n)=>{const s=20;for(let i=0;i<12;i++)for(let j=0;j<12;j++){const v=hash(i*3.3+j*17);g.fillStyle=v>.5?`rgba(255,248,225,${(v-.5)*.6})`:`rgba(20,10,40,${(.5-v)*.6})`;g.fillRect(i*s+1.4,j*s+1.4,s-2.8,s-2.8)}g.strokeStyle='rgba(30,18,30,.5)';g.lineWidth=2.4;for(let i=0;i<=12;i++){g.beginPath();g.moveTo(i*s,0);g.lineTo(i*s,n);g.moveTo(0,i*s);g.lineTo(n,i*s);g.stroke()}}),
 chalk:(c='rgba(255,255,255,.5)')=>cv(300,(g,n)=>{g.strokeStyle=c;for(let i=0;i<430;i++){const x=hash(i)*n,y=hash(i*3)*n;g.globalAlpha=.08+hash(i*5)*.34;g.lineWidth=1+hash(i*7)*2.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+26+hash(i)*30,y-18-hash(i*9)*20);g.stroke()}}),
 crackle:c=>cv(420,(g,n)=>{g.strokeStyle=c;for(let i=0;i<70;i++){let x=hash(i)*n,y=hash(i*3)*n,a=hash(i*5)*TAU;g.lineWidth=.8+hash(i*7)*1.6;g.beginPath();g.moveTo(x,y);for(let k=0;k<7;k++){a+=(hash(i*11+k)-.5)*1.5;x+=Math.cos(a)*15;y+=Math.sin(a)*15;g.lineTo(x,y)}g.stroke()}}),
 folk:c=>cv(44,(g,n)=>{g.fillStyle=c;[[0,0],[22,0],[11,11],[33,11],[0,22],[22,22],[11,33],[33,33]].forEach((q,i)=>wrapDot(g,n,q[0],q[1],i%2?2.1:3.2))})
};
// o: kind(cel|paper for outlines), lw, line(colour or fn), sh:{tex,col,a,off} shaded side, tex:{c,a,s} overall, fill(fn colour->colour or 'grad'), rim, alpha, shadow
export function mat(o){const lx=o.lx??-9,ly=o.ly??-7,L=o.line,line=typeof L==='function'?L:()=>L||'#1a1020';const pat=(g,c,q,s=1)=>{const p=g.createPattern(c,'repeat');p.setTransform(new DOMMatrix([s,0,0,s,q.ox||0,q.oy||0]));return p};
 return {mapc:o.maph||o.map,kind:o.kind||'cel',lw:o.lw??3.2,line,shape(g,p,c,q={}){const A=g.globalAlpha;if(o.shadow&&!q.noshadow){g.save();g.shadowColor=o.shadow;g.shadowBlur=q.sb??14;g.shadowOffsetX=4;g.shadowOffsetY=8;g.fillStyle=c;g.fill(p);g.restore()}
  const col=o.map?o.map(c):c;g.fillStyle=col;if(o.alpha)g.globalAlpha=A*o.alpha;g.fill(p);g.globalAlpha=A;
  if(!q.flat){g.save();g.clip(p);const k=q.k??1;if(o.sh){g.fillStyle=o.sh.tex?pat(g,o.sh.tex,q,o.sh.s||1):o.sh.col?o.sh.col(c):mix(dk(c,.34),'#40205a',.2);g.globalAlpha=A*(o.sh.a??1);const S=o.sh.off||1;g.fill(sh(p,lx*2.4*k*S,ly*1.7*k*S),'evenodd');if(o.sh.two){g.globalAlpha=A*o.sh.two;g.fill(sh(p,lx*4.6*k*S,ly*3*k*S),'evenodd')}g.globalAlpha=A}
   if(o.tex){g.fillStyle=pat(g,o.tex.c,q,o.tex.s||1);g.globalAlpha=A*(o.tex.a??1)*(q.fa?q.fa*.6:1);g.fill(p);g.globalAlpha=A}
   if(o.edge){g.strokeStyle=o.edge(c);g.lineWidth=q.ew??11;g.globalAlpha=A*.5;g.stroke(p);g.globalAlpha=A}
   if(o.rim&&!q.norim){g.fillStyle=o.rim;g.fill(sh(p,-lx*.5,-ly*.35),'evenodd')}
   if(o.inner)o.inner(g,p,c,q);g.restore()}
  if(!q.noline&&(o.lw??3.2)>0){g.strokeStyle=q.line||line(c);g.lineWidth=(q.lw||o.lw||3.2);g.lineJoin='round';if(o.dash){g.lineCap='round';g.setLineDash(o.dash)}g.stroke(p);if(o.dash)g.setLineDash([]);if(o.line2){g.strokeStyle=o.line2;g.lineWidth=(o.lw||3)*.32;g.stroke(p)}}}}}
