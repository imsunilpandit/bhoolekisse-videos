// expressive human rig (front / three-quarter), three material looks
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,seg=(t,a,b)=>clamp((t-a)/(b-a)),ss=t=>{t=clamp(t);return t*t*(3-2*t)};
export const eo=t=>1-Math.pow(1-clamp(t),3),back=(t,s=1.5)=>{t=clamp(t)-1;return 1+t*t*((s+1)*t+s)};
export const hash=n=>{n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n)};
export const vn=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(hash(i),hash(i+1),u)};
export const TAU=Math.PI*2;
const h2=x=>{x=x.replace('#','');return [0,2,4].map(i=>parseInt(x.substr(i,2),16))};
export const mix=(a,b,t)=>{const A=h2(a),B=h2(b);return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],t)).toString(16).padStart(2,'0')).join('')};
export const dk=(c,t)=>mix(c,'#1a0f1e',t),lt=(c,t)=>mix(c,'#fff6e0',t);
export const P=(...a)=>{const p=new Path2D();let i=0;while(i<a.length){const o=a[i++];if(o==='M')p.moveTo(a[i++],a[i++]);else if(o==='L')p.lineTo(a[i++],a[i++]);else if(o==='Q')p.quadraticCurveTo(a[i++],a[i++],a[i++],a[i++]);else if(o==='C')p.bezierCurveTo(a[i++],a[i++],a[i++],a[i++],a[i++],a[i++]);else if(o==='Z')p.closePath();}return p};
export const ell=(x,y,rx,ry=rx,r=0)=>{const p=new Path2D();p.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),r,0,TAU);return p};
export const smooth=(pts,close=true)=>{const p=new Path2D(),n=pts.length;const g=i=>close?pts[(i+n)%n]:pts[clamp(i,0,n-1)];p.moveTo(...pts[0]);for(let i=0;i<(close?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);p.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}if(close)p.closePath();return p};
const shifted=(p,x,y)=>{const q=new Path2D();q.rect(-4000,-4000,8000,8000);q.addPath(p,new DOMMatrix([1,0,0,1,x,y]));return q};
// ---- materials
let facet=null,fibre=null;
function mkFacet(){const c=document.createElement('canvas');c.width=c.height=480;const g=c.getContext('2d');const n=10,s=480/n,pt=(i,j)=>{const a=((i%n)+n)%n,b=((j%n)+n)%n;return [i*s+(hash(a*7+b*31)-.5)*s*.75,j*s+(hash(a*13+b*17+5)-.5)*s*.75]};
 for(let i=-1;i<=n;i++)for(let j=-1;j<=n;j++){const q=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)];[[0,1,2],[0,2,3]].forEach((T,k)=>{const v=hash(((i+n)%n)*3+((j+n)%n)*57+k*11);g.fillStyle=v>.5?`rgba(255,250,235,${(v-.5)*.5})`:`rgba(20,20,60,${(.5-v)*.42})`;g.beginPath();T.forEach((m,l)=>l?g.lineTo(...q[m]):g.moveTo(...q[m]));g.fill()})}return c}
function mkFibre(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');for(let i=0;i<2600;i++){const x=hash(i)*512,y=hash(i+.3)*512,a=hash(i+.7)*TAU,l=5+hash(i+.9)*16;g.strokeStyle=hash(i*3)>.5?'rgba(255,240,210,.07)':'rgba(10,0,20,.08)';g.lineWidth=.6+hash(i*5);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
 for(let i=0;i<90;i++){const x=hash(i*9)*512,y=hash(i*9+4)*512,r=20+hash(i)*70,G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,hash(i*2)>.5?'rgba(255,230,190,.07)':'rgba(0,0,30,.07)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}return c}
export function material(kind,o={}){const lx=o.lx??-9,ly=o.ly??-7;
 if(kind==='cel')return {kind,rim:o.rim,lw:o.lw??3.2,line:c=>mix(dk(c,.62),'#3a1030',.25),shape(g,p,c,q={}){g.fillStyle=c;g.fill(p);if(!q.flat){g.save();g.clip(p);const k=q.k??1;g.fillStyle=q.sh||mix(dk(c,.32),o.shTint||'#5a2a70',.22);g.fill(shifted(p,lx*2.2*k,ly*1.6*k),'evenodd');if(o.rim&&!q.norim){g.fillStyle=o.rim;g.fill(shifted(p,-lx*.45,-ly*.1),'evenodd')}g.restore()}if(!q.noline){g.strokeStyle=q.line||this.line(c);g.lineWidth=q.lw||this.lw;g.lineJoin='round';g.stroke(p)}}};
 if(kind==='facet')return {kind,lw:2.4,line:c=>dk(c,.55),shape(g,p,c,q={}){g.fillStyle=c;g.fill(p);if(q.flat)return;facet??=mkFacet();g.save();g.clip(p);const k=q.k??1;g.fillStyle=mix(dk(c,.3),'#2a3a80',.3);g.globalAlpha*=.75;g.fill(shifted(p,lx*2.4*k,ly*1.4*k),'evenodd');g.globalAlpha/=.75;if(!q.nofacet){const pt=g.createPattern(facet,'repeat');pt.setTransform(new DOMMatrix([q.fs||.62,0,0,q.fs||.62,q.ox||0,q.oy||0]));g.fillStyle=pt;g.globalAlpha*=q.fa??.85;g.fill(p);g.globalAlpha/=(q.fa??.85)}g.fillStyle=o.rim||'rgba(255,240,205,.5)';g.fill(shifted(p,-lx*.35,-ly*.35),'evenodd');g.restore()}};
 return {kind:'paper',lw:2.4,line:c=>dk(c,.6),shape(g,p,c,q={}){fibre??=mkFibre();g.save();if(!q.noshadow){g.shadowColor='rgba(4,2,20,.55)';g.shadowBlur=(q.sb??16)*(o.dpr||1);g.shadowOffsetX=5;g.shadowOffsetY=9}g.fillStyle=c;g.fill(p);g.restore();if(q.flat)return;g.save();g.clip(p);const pt=g.createPattern(fibre,'repeat');g.fillStyle=pt;g.fill(p);g.fillStyle='rgba(255,214,140,.55)';g.fill(shifted(p,0,3.2),'evenodd');g.fillStyle='rgba(10,4,30,.34)';g.fill(shifted(p,0,-5),'evenodd');g.restore()}}}
// ---- limbs
export function limb(pts,ws,cap=1){const n=pts.length,S=[];for(let i=0;i<n-1;i++)for(let k=0;k<8;k++){const u=k/8,a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(n-1,i+2)];const f=j=>.5*((2*b[j])+(-a[j]+c[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(-a[j]+3*b[j]-3*c[j]+d[j])*u*u*u);S.push([f(0),f(1),lerp(ws[i],ws[i+1],ss(u))])}S.push([...pts[n-1],ws[n-1]]);
 const ok=(x,y,i)=>S.every((q,k)=>Math.abs(k-i)<2||Math.hypot(q[0]-x,q[1]-y)>q[2]*.97);const L=[],R=[];
 for(let i=0;i<S.length;i++){const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)];const dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1,w=S[i][2];const p=[S[i][0]-dy/m*w,S[i][1]+dx/m*w],q=[S[i][0]+dy/m*w,S[i][1]-dx/m*w];if(ok(...p,i))L.push(p);if(ok(...q,i))R.unshift(q)}
 const p=new Path2D();[...L,...R].forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));if(cap){const A=Math.atan2(S[1][1]-S[0][1],S[1][0]-S[0][0]);p.arc(S[0][0],S[0][1],S[0][2],A-Math.PI/2,A+Math.PI/2,true)}p.closePath();return p}
const armPts=(a,e,w)=>{const q=(u,A,B)=>[lerp(A[0],B[0],u),lerp(A[1],B[1],u)];const m1=q(.62,a,e),m2=q(.38,e,w);const b=u=>{const x=q(u,m1,e),y=q(u,e,m2);return q(u,x,y)};return [a,q(.35,a,e),b(.12),b(.5),b(.88),q(.72,e,w),w]};
export function ik(s,t,a,b,bend){let dx=t[0]-s[0],dy=t[1]-s[1],d=Math.hypot(dx,dy);const m=a+b-2;if(d>m){t=[s[0]+dx/d*m,s[1]+dy/d*m];dx=t[0]-s[0];dy=t[1]-s[1];d=m}d=Math.max(d,Math.abs(a-b)+4);const A=Math.acos(clamp((a*a+d*d-b*b)/(2*a*d),-1,1)),B=Math.atan2(dy,dx);return [[s[0]+Math.cos(B+bend*A)*a,s[1]+Math.sin(B+bend*A)*a],t]}
const FING={open:[[-.62,.86],[-.2,1.0],[.1,1.02],[.4,.9]],relax:[[-.22,.8],[-.06,.86],[.1,.84],[.26,.72]],flat:[[-.13,.94],[-.03,1],[.07,.98],[.17,.88]],point:[[-.05,1.05],[.5,.3],[.6,.28],[.7,.26]],fist:[[.0,.34],[.1,.34],[.2,.33],[.3,.3]],hold:[[.55,.5],[.6,.52],[.66,.5],[.72,.45]]};
// hand: origin wrist, pointing +y before rotation; side=1 thumb on +x
const THB={open:[[24,16],[52,34],[70,62]],fist:[[24,18],[40,44],[18,66]],hold:[[24,18],[40,44],[18,66]],point:[[24,18],[46,40],[40,68]],flat:[[24,14],[38,40],[40,70]],relax:[[24,14],[44,38],[50,66]]};
const CURL={fist:1,hold:1};
export function hand(g,S,skin,x,y,ang,side=1,sh='relax',s=1,nx=1){const A=typeof sh==='string'?[sh,sh,0]:sh,U=A[2];g.save();g.translate(x,y);g.rotate(ang-Math.PI/2);g.scale(side*s*nx,s);
 const F=FING[A[0]].map((q,i)=>[lerp(q[0],FING[A[1]][i][0],U),lerp(q[1],FING[A[1]][i][1],U)]),kc=lerp(CURL[A[0]]||.5,CURL[A[1]]||.5,U),caps=[],bx=[-23,-8,7,21],ln=[56,64,61,50];
 F.forEach((f,i)=>{const a=f[0],l=ln[i]*f[1],y0=58-Math.abs(i-1.4)*3,cx=bx[i],k=kc;caps.push([[cx,y0-14],[cx+Math.sin(a*.4)*l*.5,y0+l*.5],[cx+Math.sin(a*.4)*l*.5+Math.sin(a*(1+k*.2))*l*.5,y0+l*.5+Math.cos(a)*l*.5],11.5-(i===3?1.6:0)])});
 const th=THB[A[0]].map((q,i)=>[lerp(q[0],THB[A[1]][i][0],U),lerp(q[1],THB[A[1]][i][1],U)]);caps.push([...th,12.5]);
 const palm=P('M',-24,-8,'C',-34,20,-36,40,-33,58,'Q',-4,72,30,56,'C',36,36,34,12,22,-8,'Z');
 const ln2=S.line(skin);
 if(S.kind==='paper'){g.save();g.shadowColor='rgba(4,2,20,.5)';g.shadowBlur=12;g.shadowOffsetY=6;g.fillStyle=skin;g.fill(palm);g.restore()}
 const stroke=(c,w)=>{g.strokeStyle=c;g.lineCap='round';g.lineJoin='round';caps.forEach(q=>{g.lineWidth=q[3]*2+w;g.beginPath();g.moveTo(...q[0]);g.quadraticCurveTo(...q[1],...q[2]);g.stroke()})};
 const ol=S.kind==='cel'?S.lw*2:3;stroke(S.kind==='cel'?ln2:dk(skin,.42),ol);g.strokeStyle=S.kind==='cel'?ln2:dk(skin,.42);g.lineWidth=ol;g.stroke(palm);
 g.fillStyle=skin;g.fill(palm);caps.forEach(q=>{g.strokeStyle=S.kind==='cel'?ln2:dk(skin,.35);g.lineWidth=q[3]*2+2;g.beginPath();g.moveTo(...q[0]);g.quadraticCurveTo(...q[1],...q[2]);g.stroke();g.strokeStyle=skin;g.lineWidth=q[3]*2-1;g.beginPath();g.moveTo(q[0][0],q[0][1]-6);g.quadraticCurveTo(...q[1],...q[2]);g.stroke()});
 g.fillStyle=skin;g.fill(ell(-2,24,26,28));g.fillStyle=dk(skin,.22);g.globalAlpha*=.4;g.fill(P('M',-26,-6,'C',-36,20,-36,40,-33,58,'L',-18,60,'C',-24,36,-22,10,-14,-8,'Z'));g.restore()}
// ---- face
const stroke=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(p)};
export function head(g,S,c,e){const T=clamp(e.turn||0,-1,1),fx=T*24,f=c.f,sk=c.skin,ln=S.line(sk),W=c.w||(f?76:82),jaw=f?48:58,chin=f?108:114;const near=T>=0?-1:1;
 // ears
 [-1,1].forEach(s=>{const vis=1-clamp(s*T*1.6);if(vis<=.08||c.noEar)return;S.shape(g,ell(s*(W-1)-T*14,16,13*vis+3,25,s*-.12),dk(sk,.05),{k:.4});stroke(g,ln,1.8,P('M',s*(W+3)-T*14,2,'Q',s*(W-6)-T*14,14,s*(W+1)-T*14,28));if(c.ear&&vis>.3){const y=44+Math.sin((e.t||0)*2.3+s)*1.5;g.fillStyle=c.ear;g.fill(ell(s*(W+2)-T*14,y+4,8,11));g.fillStyle=lt(c.ear,.5);g.fill(ell(s*(W+2)-T*14-2,y+1,3,4))}});
 const L=-W-(T<0?-T*-4:0),R=W;const face=P('M',L+T*3,-26,'C',L+T*2,24,L*.96+T*5,54,-jaw+T*8,84,'C',-jaw*.62+T*12,104,-20+T*15,chin,T*15,chin,'C',20+T*15,chin,jaw*.62+T*12,104,jaw+T*8,84,'C',R*.96+T*5,54,R+T*2,24,R+T*3,-26,'C',R,-92,46,-118,0,-118,'C',-46,-118,L,-92,L+T*3,-26,'Z');
 S.shape(g,face,sk,{k:1.15,fs:.42,fa:.6});
 g.save();g.clip(face);
 // soft planes: cheek warmth, brow shadow, under-nose
 g.fillStyle=c.blush||mix(sk,'#d2452f',.35);g.globalAlpha=f?.28:.16;[-1,1].forEach(s=>g.fill(ell(s*44+fx,44,20,13)));g.globalAlpha=1;
 if(c.namam){}// drawn after
 g.restore();
 const eyY=4,sp=37;const open=e.open||0,smile=e.smile||0,sad=e.sad||0,ang=e.ang||0,sur=e.sur||0;const lk=e.look||[0,0];
 // brows + eyes
 [-1,1].forEach(s=>{const far=s*T>0,fs=1-(far?Math.abs(T)*.26:0)+(far?0:Math.abs(T)*.03);const ex=s*sp*(1-(far?Math.abs(T)*.12:0))+fx;const bl=clamp(e.blink||0);const hU=(f?13.5:11.5)*(1+sur*.42-smile*.12)*(1-bl),hD=(6.5+sur*2)*(1-bl)+smile*-1.5;const w=(f?22:20.5)*fs;g.save();g.translate(ex,eyY);
  g.fillStyle=dk(sk,.3);g.globalAlpha=.3;g.fill(ell(0,-3,w*1.16,14));g.globalAlpha=1;
  const up=-hU,dn=Math.max(hD,0);const inX=-s*w,outX=s*w;const oy=f?-3:-1.5;const eye=P('M',inX,3,'C',inX*.55,up*1.05,outX*.45,up*1.25,outX,oy,'C',outX*.55,dn*1.15,inX*.4,dn*1.2,inX,3,'Z');
  if(bl<.82){g.fillStyle='#f7efe2';g.fill(eye);g.save();g.clip(eye);const ix=lk[0]*8+T*3,iy=lk[1]*5-2,r=f?11.2:10.2;g.fillStyle=dk(c.iris||'#5a3216',.35);g.fill(ell(ix,iy,r*Math.max(.8,fs),r));g.fillStyle=c.iris||'#6b3d1c';g.fill(ell(ix,iy+1.5,(r-2.4)*Math.max(.8,fs),r-2.8));g.fillStyle='#140a0c';g.fill(ell(ix,iy,4.6,5.2));g.fillStyle='#fff';g.fill(ell(ix-3.4,iy-4,2.9,3.2));g.fill(ell(ix+3.6,iy+3.6,1.4,1.4));g.fillStyle='rgba(40,16,30,.32)';g.fillRect(-40,up*1.3-6,80,8.5);g.restore()}
  const lash=f?'#1c0d12':'#26140f';stroke(g,lash,f?5:4,bl>.82?P('M',inX,2,'Q',0,9,outX,1):P('M',inX,3,'C',inX*.55,up*1.05,outX*.45,up*1.25,outX,oy));if(f)stroke(g,lash,3.4,P('M',outX*.86,oy-1,'L',outX*1.22,oy-6-(bl>.82?-5:0)));
  if(bl<.82)stroke(g,mix(ln,sk,.25),1.6,P('M',outX*.92,oy+2,'C',outX*.5,dn*1.2,inX*.4,dn*1.25,inX*.8,4));
  stroke(g,mix(ln,sk,.45),1.7,P('M',inX*.75,up-5,'Q',outX*.2,up*1.2-8,outX*.95,oy-8));
  if(c.old){[0,1,2].forEach(k=>stroke(g,mix(ln,sk,.35),1.5,P('M',outX*1.12,oy+k*5-2,'L',outX*1.5,oy+k*9-8)));stroke(g,mix(ln,sk,.35),1.7,P('M',inX*.7,13,'Q',0,20,outX*.8,13))}
  // brow
  const by=-27-sur*9-(e.brow||0)*7+ang*5+smile*-1,bi=by+ang*8-sad*9,bo=by+4-ang*3+sad*5;const B=c.brow||c.hair||'#1b1012',bw=(c.bw||(f?4.6:7.2));const x0=inX*.9,x1=outX*1.3;const br=limb([[x0,bi],[lerp(x0,x1,.4),by-5],[lerp(x0,x1,.72),by-5],[x1,bo+1]],[bw*.62,bw*.62,bw*.5,.8]);g.fillStyle=B;g.fill(br);g.restore()});
 // nose
 const nx=fx*1.25,ns=T>=0?1:-1;g.fillStyle=dk(sk,.26);g.globalAlpha=.55;g.fill(P('M',nx-ns*4+0,2,'L',nx+ns*-9,40,'Q',nx-ns*15,50,nx-ns*4,52,'L',nx+ns*2,48,'Z'));g.globalAlpha=1;const nw=f?14:17.5;stroke(g,ln,2.6,P('M',nx-nw,46,'Q',nx-nw-2,37,nx-nw+3,36));stroke(g,ln,2.6,P('M',nx+nw,46,'Q',nx+nw+2,37,nx+nw-3,36));stroke(g,ln,2.8,P('M',nx-nw+5,48,'Q',nx,55,nx+nw-5,48));g.fillStyle=lt(sk,.5);g.globalAlpha=.5;g.fill(ell(nx-3,34,4.5,7));g.globalAlpha=1;
 if(c.nath){g.strokeStyle='#ffd873';g.lineWidth=3.4;g.beginPath();g.arc(nx+15,53,11,0,TAU);g.stroke();g.fillStyle='#d6313d';g.fill(ell(nx+15,64,4))}
 // mouth
 const mx=fx*1.12,my=74+(f?-1:0),mw=(f?21:24)*(1+smile*.32-open*.1-sur*.18),op=open*21+sur*9,cy=my-smile*8+sad*6;const lip=c.lip||(f?mix(sk,'#b3202f',.62):mix(sk,'#8c2f2a',.4));
 if(op>2.5){const mo=P('M',mx-mw,cy,'Q',mx,my-5,mx+mw,cy,'Q',mx+mw*.62,my+op+4,mx,my+op+6,'Q',mx-mw*.62,my+op+4,mx-mw,cy,'Z');g.fillStyle='#4a0f18';g.fill(mo);g.save();g.clip(mo);g.fillStyle='#fdf6ea';g.fillRect(mx-40,my-9,80,Math.min(12,op*.55)+4);g.fillStyle='#b8434a';g.fill(ell(mx,my+op+7,mw*.6,op*.45));g.restore();stroke(g,lip,f?5.4:3.8,P('M',mx-mw,cy,'Q',mx-mw*.4,my-8,mx,my-4,'Q',mx+mw*.4,my-8,mx+mw,cy));stroke(g,lip,f?6.6:4.6,P('M',mx-mw*.86,cy+op*.4+3,'Q',mx,my+op*1.25+6,mx+mw*.86,cy+op*.4+3))}
 else{g.fillStyle=lip;g.fill(P('M',mx-mw,cy,'Q',mx-mw*.35,my-9,mx,my-4.5,'Q',mx+mw*.35,my-9,mx+mw,cy,'Q',mx+mw*.5,my+13,mx,my+13.5,'Q',mx-mw*.5,my+13,mx-mw,cy,'Z'));stroke(g,dk(lip,.55),2.6,P('M',mx-mw-2,cy-smile*2,'Q',mx,my+4+smile*6-sad*6,mx+mw+2,cy-smile*2))}
 stroke(g,mix(ln,sk,.3),1.7,P('M',mx-10,my+op+21,'Q',mx,my+op+25,mx+10,my+op+21));if(smile>.35||c.old){[-1,1].forEach(s=>stroke(g,mix(ln,sk,.3),2,P('M',nx+s*22,46,'Q',mx+s*(mw+15),58,mx+s*(mw+9),76)))}
 if(c.old)[0,1].forEach(k=>stroke(g,mix(ln,sk,.45),1.8,P('M',-38+fx,-52-k*13,'Q',fx,-58-k*13,38+fx,-52-k*13)));
 // facial hair
 if(c.mous){const m=c.mous,d=c.mc||c.hair;g.fillStyle=d;const w2=mw*(m===2?1.75:1.28),y=my-9;const q=P('M',mx,y-8,'C',mx+w2*.35,y-13,mx+w2*.8,y-4,mx+w2,y+(m===2?-12:7),'C',mx+w2*.75,y+9,mx+w2*.3,y+4,mx,y+2,'C',mx-w2*.3,y+4,mx-w2*.75,y+9,mx-w2,y+(m===2?-12:7),'C',mx-w2*.8,y-4,mx-w2*.35,y-13,mx,y-8,'Z');g.fill(q);stroke(g,dk(d,.3),1.5,q)}
 if(c.beard){const d=c.mc||c.hair,l=c.beard;const bp=P('M',-W+6+T*3,22,'C',-W+8,58,-jaw+T*8-3,86,-jaw+T*8+4,96,'C',-jaw*.6+T*12,112+l*.5,-20+T*14,120+l,T*15,122+l,'C',20+T*14,120+l,jaw*.6+T*12,112+l*.5,jaw+T*8-4,96,'C',jaw+T*8+3,86,W-8,58,W-6+T*3,22,'C',W-18,48,mx+48,56,mx+34,62,'Q',mx+34,92,mx,my+op+21,'Q',mx-34,92,mx-34,62,'C',mx-48,56,-W+18,48,-W+6+T*3,22,'Z');S.shape(g,bp,d,{k:.7});g.save();g.clip(bp);for(let i=0;i<13;i++){const x=-60+i*10+T*10;stroke(g,i%2?lt(d,.18):dk(d,.25),2,P('M',x,66,'Q',x*.95,100,x*.55+T*10,120+l))}g.restore()}
 // forehead marks
 const ty=-44;if(c.tilak==='tripund'){[0,1,2].forEach(k=>stroke(g,'#f6f0e2',4.6,P('M',fx-27,ty-13+k*10,'Q',fx,ty-10+k*10,fx+27,ty-13+k*10)));g.fillStyle='#d92f2f';g.fill(ell(fx,ty-2,5.5))}
 if(c.tilak==='eye3'){[0,1,2].forEach(k=>stroke(g,'#f6f0e2',4,P('M',fx-32,ty-14+k*11,'Q',fx,ty-11+k*11,fx+32,ty-14+k*11)));g.fillStyle='#f6f0e2';g.fill(ell(fx,ty-2,7,15));stroke(g,'#7a2b1a',2.5,ell(fx,ty-2,7,15))}
 if(c.tilak==='bindi'){g.fillStyle='#cf1f2e';g.fill(ell(fx,ty+12,6.4))}if(c.tilak==='red'){g.fillStyle='#d8362a';g.fill(P('M',fx-4.5,ty+16,'L',fx-3,ty-18,'L',fx+3,ty-18,'L',fx+4.5,ty+16,'Z'))}
 if(c.tilak==='namam'){stroke(g,'#fbf7ec',9,P('M',fx-17,ty-34,'L',fx-12,ty+8,'Q',fx,ty+24,fx+12,ty+8,'L',fx+17,ty-34));stroke(g,'#d92a2a',6,P('M',fx,ty-34,'L',fx,ty+8))}
}
export function hairBack(g,S,c,e){const T=e.turn||0,h=c.hair||'#1b1012',t=e.t||0,W=c.w||(c.f?76:82);if(c.hs==='long'||c.hs==='open'){const n=c.hl||330,sw=k=>Math.sin(t*1.6+k)*9*(1);S.shape(g,smooth([[-W-12-T*8,-60],[-30,-128],[30,-128],[W+12-T*8,-60],[W+26-T*14,40],[W+34-T*18+sw(1),n*.55],[W+4-T*16+sw(1.7),n],[20-T*10+sw(2),n*.96],[-24-T*10+sw(2.4),n*1.0],[-W-10-T*16+sw(2.2),n*.96],[-W-32-T*18+sw(1.4),n*.5],[-W-24-T*14,40]]),dk(h,.15),{k:1});for(let i=0;i<9;i++)stroke(g,lt(h,.16),2.4,P('M',-70+i*17,-20,'Q',-92+i*23-T*10,n*.4,-78+i*20-T*14+sw(i*.3),n*.9))}
 if(c.hs==='jata'){S.shape(g,smooth([[-W-8,-70],[0,-130],[W+8,-70],[W+20,30],[W+44,150+Math.sin(t*1.3)*6],[W+62,300],[W+18,270],[W-10,120],[-W+10,120],[-W-18,270],[-W-62,300],[-W-44,150+Math.sin(t*1.3+1)*6],[-W-20,30]]),dk(h,.05))}
 if(c.hs==='bun')S.shape(g,ell(-T*34,-122,40,34),h);}
export function hairFront(g,S,c,e){const T=e.turn||0,h=c.hair||'#1b1012',W=(c.w||(c.f?76:82)),fx=T*24,t=e.t||0;const s=c.hs;
 const cap=(y=-62,part=0,low=-6)=>smooth([[-W-7+T*2,low],[-W-11,-52],[-W+14,-106],[-10,-131],[W-14,-108],[W+11,-52],[W+7+T*2,low],[W-6+T*6,-34],[34+fx*.6,y-10],[part*10+fx*.7,y-16],[-34+fx*.6,y-8],[-W+6+T*6,-34]]);
 if(s==='short'||s==='jata'||s==='short2')S.shape(g,cap(-66,1),h,{k:.8});
 if(s==='long'||s==='bun'||s==='open'){S.shape(g,smooth([[-W-8,34],[-W-14,-40],[-W+12,-104],[0,-130],[W-12,-104],[W+14,-40],[W+8,34],[W-4+T*4,-10],[44+fx*.6,-60],[fx*.7,-92],[-44+fx*.6,-60],[-W+4+T*4,-10]]),h,{k:.8});stroke(g,dk(h,.5),2.6,P('M',fx*.7,-92,'Q',fx*.5,-112,fx*.2,-129));[-1,1].forEach(q=>[0,1,2].forEach(k=>stroke(g,lt(h,.22),2.2,P('M',fx*.65+q*3,-96-k*9,'Q',q*(44+k*5)+fx*.4,-92+k*2,q*(W+2-k*2),-28+k*10))));if(c.tika){stroke(g,'#ffd35e',3.4,P('M',fx*.5,-122,'L',fx*.8,-72));g.fillStyle='#ffd35e';g.fill(ell(fx*.8,-64,9));g.fillStyle='#d6243a';g.fill(ell(fx*.8,-64,4.5))}}
 if(s==='shaved'){g.save();g.globalAlpha=.32;g.fillStyle='#2c2030';g.fill(cap(-70,0,-20));g.restore()}
 if(s==='jata'){[-1,1].forEach(q=>S.shape(g,smooth([[q*(W+4),-40],[q*(W+20),40],[q*(W+30),130+Math.sin(t*1.4+q)*5],[q*(W+10),150],[q*(W-2),60],[q*(W-6),-20]]),h,{k:.6}));S.shape(g,smooth([[-46,-112],[-56,-160],[-30,-196],[4,-206],[36,-192],[56,-158],[46,-112],[0,-124]]),h);[0,1,2,3].forEach(k=>stroke(g,lt(h,.24),3,P('M',-46,-122-k*18,'Q',0,-140-k*20,46,-122-k*18)));stroke(g,'#c98b2f',9,P('M',-46,-118,'Q',0,-132,46,-118));g.save();g.translate(50,-168);g.rotate(.5);const m=new Path2D();m.arc(0,0,27,-1.9,1.9);m.arc(11,0,22,1.75,-1.75,true);g.fillStyle='#fff7d6';g.shadowColor='#ffeeb0';g.shadowBlur=22;g.fill(m);g.restore()}
 if(s==='turban'){const q=c.tc||'#d8432e';S.shape(g,smooth([[-W-10,-30],[-W-24,-78],[-60,-138],[0,-156],[62,-138],[W+24,-78],[W+10,-30],[40+fx*.5,-56],[-40+fx*.5,-56]]),q);[0,1,2,3].forEach(k=>stroke(g,dk(q,.3),3,P('M',-W-14+k*8,-44-k*20,'Q',10+fx*.3,-100-k*12,W+16-k*12,-52-k*22)))}
 if(s==='topi'){const q=c.tc||'#8a8f9c';S.shape(g,smooth([[-W-9,-40],[-W-4,-98],[-W+22,-128],[0,-134],[W-22,-128],[W+4,-98],[W+9,-40],[fx*.4,-52]]),q);S.shape(g,P('M',-W-10,-40,'L',-W-7,-84,'Q',fx*.4,-100,W+7,-84,'L',W+10,-40,'Q',fx*.4,-56,-W-10,-40,'Z'),c.tb||'#b3202e');for(let k=-4;k<=4;k++){const x=k*17+fx*.35,y=-70-(16-k*k)*.55+4;g.fillStyle=k%2?'#ffcf5a':'#3aa57a';g.fill(P('M',x-8,y,'L',x,y-11,'L',x+8,y,'L',x,y+11,'Z'))}}
 if(s==='beanie'){const q=c.tc||'#e2542c';S.shape(g,smooth([[-W-9,-34],[-W-10,-92],[-46,-138],[0,-148],[46,-138],[W+10,-92],[W+9,-34],[fx*.4,-44]]),q);S.shape(g,P('M',-W-13,-30,'L',-W-11,-68,'Q',fx*.3,-84,W+11,-68,'L',W+13,-30,'Q',fx*.3,-46,-W-13,-30,'Z'),dk(q,.22));if(c.gog){S.shape(g,smooth([[-W-6+T*4,-92],[-40+fx*.4,-112],[40+fx*.4,-112],[W+6+T*4,-92],[W+2+T*4,-60],[40+fx*.4,-52],[-40+fx*.4,-52],[-W-2+T*4,-60]]),'#23314f');const G=g.createLinearGradient(-70,-110,70,-55);G.addColorStop(0,'#ffb14a');G.addColorStop(.5,'#e8517a');G.addColorStop(1,'#5a4bd0');g.fillStyle=G;g.fill(smooth([[-W+6+T*4,-90],[-38+fx*.4,-104],[38+fx*.4,-104],[W-6+T*4,-90],[W-10+T*4,-66],[36+fx*.4,-60],[-36+fx*.4,-60],[-W+10+T*4,-66]]));stroke(g,'rgba(255,255,255,.75)',5,P('M',-44+fx*.4,-94,'L',-58+fx*.4,-72))}}
 if(s==='veil'){const q=c.tc||'#c62f55';S.shape(g,cap(-78,0),h);S.shape(g,smooth([[-W-20,60],[-W-26,-40],[-W+2,-122],[0,-150],[W-2,-122],[W+26,-40],[W+20,60],[W+4+T*4,-6],[50+fx*.5,-82],[fx*.6,-104],[-50+fx*.5,-82],[-W-4+T*4,-6]]),q);stroke(g,c.vb||'#ffd05c',6,smooth([[-W-3+T*4,-2],[-50+fx*.5,-80],[fx*.6,-102],[50+fx*.5,-80],[W+3+T*4,-2]],false))}
 if(s==='crown'||s==='mukut'){const q='#f2b632';S.shape(g,cap(-62,0,16),h);const H=c.ch||150;S.shape(g,smooth([[-W-10,-52],[-W-2,-96],[-W*.72,-120-H*.45],[-30,-120-H*.85],[0,-128-H],[30,-120-H*.85],[W*.72,-120-H*.45],[W+2,-96],[W+10,-52],[fx*.4,-72]]),q);[0,1,2,3].forEach(k=>{const y=-92-k*H*.22,w=W*(1-k*.2);stroke(g,dk(q,.42),4,P('M',-w,y,'Q',fx*.4,y-18,w,y));for(let m=-2;m<=2;m++){g.fillStyle=['#d61f3d','#18a07a','#2b6be0'][(m+k+6)%3];g.fill(ell(m*w*.36+fx*.3,y-24+Math.abs(m)*2,5.5,7.5))}});g.fillStyle='#e02245';g.fill(ell(fx*.4,-104,12,16));stroke(g,'#fff1b8',3,ell(fx*.4,-104,12,16));g.fillStyle='#ffe28a';g.fill(ell(0,-134-H,9,14))}
}
// ---- whole figure, origin = hip centre; head height ~230, total ~1650
export function fig(g,S,c,p){const t=p.t||0,f=c.f,br=Math.sin(t*1.9+(c.seed||0))*4,SW=f?158:192,WW=f?100:128,HW=f?142:134,shY=-560;const sk=c.skin;const lean=(p.lean||0),sx=y=>-y*lean*.35;
 const hy=-722-br*.6,hx=sx(-722)+(p.hx||0);const bl=((t+(c.seed||0)*1.7)%3.7);const e={t,...p.e,blink:p.e?.blink??(bl<.16?1-Math.abs(bl-.08)/.08:0)};const nod=(p.nod||0)+Math.sin(t*1.1+(c.seed||0)*2)*.018;const tilt=(p.tilt||0)+nod;
 g.save();g.scale(p.flip?-1:1,1);
 const H=fn=>{g.save();g.translate(hx,hy);g.translate(0,112);g.rotate(tilt);g.translate(0,-112);fn();g.restore()};
 H(()=>hairBack(g,S,c,e));if(c.cape)c.cape(g,S,{t,shY});
 const arm=(s,tg,o={})=>{if(!tg)return;const sh=[s*(SW-22)+sx(shY),shY+26-br+(o.shrug||0)];const kk=clamp(Math.hypot(tg[0]-sh[0],tg[1]-sh[1])/500,.56,1),a=290*kk,b=262*kk;const [e1,w]=ik(sh,[tg[0],tg[1]],a,b,1),[e2]=ik(sh,[tg[0],tg[1]],a,b,-1);const sc=q=>q[1]*1+q[0]*s*.5;const bu=tg[6]!=null?tg[6]:tg[4]!=null?(tg[4]*s>0?1:0):ss(.5+(sc(e2)-sc(e1))/170);const el=[lerp(e1[0],e2[0],bu),lerp(e1[1],e2[1],bu)];const sh0=tg[2],fl=Array.isArray(sh0)?(sh0[0]==='flat'?1-sh0[2]:0)+(sh0[1]==='flat'?sh0[2]:0):sh0==='flat'?1:0;let ang=Math.atan2(w[1]-el[1],w[0]-el[0])+(tg[3]||0);if(fl>0){let up=-Math.PI/2-s*.10+(tg[3]||0)*.4;let d=up-ang;d=Math.atan2(Math.sin(d),Math.cos(d));ang+=d*fl}const u=f?33:42,m=f?26:33,wr=f?17:22;const pts=armPts(sh,el,w);const ws=[u,u*.98,m*1.1,m*1.06,m*1.06,m*.86,wr];
  const bare=()=>S.shape(g,limb(pts,ws),sk,{k:.8});const sl=c.sleeve??0;if(sl<1)bare();if(p.under)p.under(s,w,ang);hand(g,S,c.glove||sk,w[0],w[1],ang,(tg[5]??1)*-s,tg[2]||'relax',(f?.86:1)*(c.hs2||1),1-fl*.42);
  if(sl>0){const q=c.sc||c.cloth;const wq=[lerp(el[0],w[0],.93),lerp(el[1],w[1],.93)];const k=sl>=1?armPts(sh,el,wq):[sh,[lerp(sh[0],el[0],sl*.8),lerp(sh[1],el[1],sl*.8)],[lerp(sh[0],el[0],Math.min(1,sl*1.6)),lerp(sh[1],el[1],Math.min(1,sl*1.6))]];const kw=sl>=1?[u+10,u+9,m+13,m+12,m+11,m+7,wr+12]:[u+8,u+7,u+6];S.shape(g,limb(k,kw),q);const z=k[k.length-1],z0=k[k.length-2],an=Math.atan2(z[1]-z0[1],z[0]-z0[0]);if(c.cuff){g.save();g.translate(...z);g.rotate(an);S.shape(g,P('M',-14,-kw[kw.length-1],'L',4,-kw[kw.length-1],'L',4,kw[kw.length-1],'L',-14,kw[kw.length-1],'Z'),c.cuff,{k:.3});g.restore()}}
  if(c.bangle){g.save();g.translate(lerp(el[0],w[0],.9),lerp(el[1],w[1],.9));g.rotate(Math.atan2(w[1]-el[1],w[0]-el[0]));(Array.isArray(c.bangle)?c.bangle:[c.bangle]).forEach((q,i)=>{stroke(g,dk(q,.4),9,P('M',-i*10,-wr-3,'Q',5-i*10,0,-i*10,wr+3));stroke(g,q,6,P('M',-i*10,-wr-3,'Q',5-i*10,0,-i*10,wr+3))});g.restore()}if(p.held)p.held(g,s,w,ang)};
 if(p.L&&p.Lb)arm(-1,p.L);if(p.R&&p.Rb)arm(1,p.R);
 if(p.legs!==0&&c.lower)c.lower(g,S,{t,HW,p});
 // neck
 const nk=f?33:46;const N=P('M',-nk+hx*.92,-650,'C',-nk+hx*.9,-610,-nk-8,shY-24,-nk-58+hx*.7,shY+4,'Q',hx*.7,shY+34,nk+58+hx*.7,shY+4,'C',nk+8+hx*.7,shY-24,nk+hx*.9,-610,nk+hx*.92,-650,'Z');
 // torso
 const o=sx(shY);const tor=smooth([[-nk-30+o,shY-6-br],[-SW+34+o,shY+4-br],[-SW+o,shY+44],[-SW+18+o*.8,shY+150],[-WW-6+o*.45,-250],[-HW+4,-60],[-HW,20],[0,40],[HW,20],[HW-4,-60],[WW+6+o*.45,-250],[SW-18+o*.8,shY+150],[SW+o,shY+44],[SW-34+o,shY+4-br],[nk+30+o,shY-6-br],[o,shY+20]]);
 S.shape(g,tor,c.bare?sk:c.cloth,{k:1.6});if(c.bare){const l=mix(S.line(sk),sk,.35);stroke(g,l,3,P('M',-104+o,shY+176,'Q',-52+o,shY+214,-4+o,shY+184,'Q',52+o,shY+214,104+o,shY+176));stroke(g,l,2.6,P('M',o*.6,shY+190,'L',o*.3,-190));stroke(g,l,3,P('M',-90+o,shY+36,'Q',-40+o,shY+56,-12+o,shY+48));stroke(g,l,3,P('M',90+o,shY+36,'Q',40+o,shY+56,12+o,shY+48))}
 S.shape(g,N,dk(sk,.12),{noline:S.kind==='cel',k:.6,noshadow:true});if(c.wear)c.wear(g,S,{t,SW,WW,HW,shY,o,tor,nk,br,sk});
 H(()=>{head(g,S,c,e);hairFront(g,S,c,e);if(c.top)c.top(g,S,e)});
 if(p.L&&!p.Lb)arm(-1,p.L);if(p.R&&!p.Rb)arm(1,p.R);g.restore()}
export {stroke};

// natural gesture track. keys: [time, x, y, shape, wristRot, dur]. Minimum-jerk travel on a curved path, wrist and fingers follow late, soft settle, small living hold
const mj=u=>{u=clamp(u);return u*u*u*(10-15*u+6*u*u)};
export function ges(keys,seed=1){const at=t=>{let i=0;while(i<keys.length-1&&t>=keys[i+1][0])i++;const k=keys[i],pr=keys[Math.max(0,i-1)];if(i===0)return [k[1],k[2],k[3],k[3],1,k[4]||0,k[4]||0,1];const dist=Math.hypot(k[1]-pr[1],k[2]-pr[2]),D=k[5]||clamp(.42+dist/1300,.45,.95),u=mj((t-k[0])/D);const dx=k[1]-pr[1],dy=k[2]-pr[2];const arc=Math.sin(Math.PI*u)*Math.min(70,dist*.16)*(dx>=0?1:-1);const m=dist||1;const v=(t-k[0])/D;const over=v>1?Math.exp(-(v-1)*5)*Math.sin((v-1)*7)*Math.min(9,dist*.025):0;
  return [lerp(pr[1],k[1],u)+dy/m*arc+dx/m*over,lerp(pr[2],k[2],u)-Math.abs(dx)/m*Math.abs(arc)*.9+dy/m*over,pr[3],k[3],mj((t-k[0]-.1)/(D*.95)),pr[4]||0,k[4]||0,mj((t-k[0]-.08)/(D*1.05))]};
 return t=>{const q=at(t),b=at(t-.09);const vx=q[0]-b[0],vy=q[1]-b[1];const lag=clamp(vx*-.0045+vy*.0012,-.42,.42);const n=(k)=>(vn(t*.55+seed*7.3+k)-.5);return [q[0]+n(0)*9,q[1]+n(40)*10,[q[2],q[3],q[4]],lerp(q[5],q[6],q[7])+lag+n(80)*.07]}}
