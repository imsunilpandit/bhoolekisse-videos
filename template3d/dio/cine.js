// ===== cine.js — mature cinematic look for 18+ audience: clean captions, no bounce, no confetti/cursor, film grade =====
window.SMOOTH=1;
const ss=v=>{v=cl(v);return v*v*(3-2*v)};
STY.cine={cap(t){const c=capCur(t);if(!c)return;const size=60;x.save();x.font=F(800,size);const ws=c.tk.map(o=>x.measureText(o.w).width);const tot=ws.reduce((a,b)=>a+b,0)+18*(ws.length-1);let xx=540-tot/2;const per=c.dur/Math.max(1,ws.length);
   const a=ss(c.lt/.18);x.globalAlpha=a;x.textBaseline='middle';x.textAlign='left';const y=(typeof CAPY!=="undefined"?CAPY:1430)+(1-a)*10;
   c.tk.forEach((o,i)=>{const act=c.lt>=i*per&&c.lt<(i+1)*per;x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=18;x.shadowOffsetY=3;x.fillStyle=act?'#FFB547':(o.k?'#FFD38A':'#FFFFFF');x.fillText(o.w,xx,y);xx+=ws[i]+18});x.restore()},
 head(text,cx,cy,size,p,o){if(p<=0)return;x.save();const a=ss(p*1.6);x.globalAlpha=a;x.font=F(800,size*.82);x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=20;x.fillStyle=o.fill||'#F6E7C8';x.fillText(text,cx,cy+(1-a)*14);
   x.shadowBlur=0;const tw=x.measureText(text).width;x.strokeStyle='rgba(255,181,71,.85)';x.lineWidth=3;const e=ss(p*1.3);x.beginPath();x.moveTo(cx-tw*.3*e,cy+size*.62);x.lineTo(cx+tw*.3*e,cy+size*.62);x.stroke();x.restore();return tw}};
// small label with hairline (replaces cartoon chips)
function lab(text,cx,cy,size,p,col='#F6E7C8'){if(p<=0)return;x.save();const a=ss(p);x.globalAlpha=a;x.font=F(700,size);x.textAlign='center';x.textBaseline='middle';const tw=x.measureText(text).width;
  x.fillStyle='rgba(10,8,6,.55)';rr(cx-tw/2-24,cy-size*.75,tw+48,size*1.5,size*.3);x.fill();x.strokeStyle='rgba(255,181,71,.55)';x.lineWidth=2;x.stroke();x.fillStyle=col;x.fillText(text,cx,cy+2);x.restore()}
// film grade: warm/teal split, vignette, letterbox bars, soft bloom feel
function grade(k=1,warm='rgba(255,150,60,.10)'){x.save();x.globalCompositeOperation='soft-light';x.fillStyle=warm;x.fillRect(0,0,W,H);x.restore();
  x.save();const g=x.createRadialGradient(540,900,300,540,960,1150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+(.55*k)+')');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()}
function bars(a=1){x.fillStyle='#000';x.fillRect(0,0,W,64*a);x.fillRect(0,H-64*a,W,64*a)}
// dust / embers floating (slow, subtle)
function motes(t,n=40,col='rgba(255,220,170,'){for(let i=0;i<n;i++){const px=(hash(i)*W+t*12*(hash(i+5)-.5)*4+W)%W,py=(hash(i+9)*H-t*(8+hash(i+2)*14)+H*4)%H,r=1+hash(i+4)*2.4,al=.15+.35*Math.abs(Math.sin(t*.7+i));x.fillStyle=col+al+')';x.beginPath();x.arc(px,py,r,0,6.28);x.fill()}}
// slow ken-burns on a 2D draw fn
function kb(lt,dur,s0,s1,cx0,cy0,cx1,cy1,draw){const k=ss(lt/dur);x.save();const s=lerp(s0,s1,k);x.translate(540,960);x.scale(s,s);x.translate(-lerp(cx0,cx1,k),-lerp(cy0,cy1,k));draw();x.restore()}
// mature outro: dim, question, comment line and subscribe pill — soft fades only
function outroCine(lt,t,draw,o){draw(lt);x.save();x.fillStyle='rgba(0,0,0,'+(.62*ss(lt/.6))+')';x.fillRect(0,0,W,H);x.restore();
  tape(o.t1,540,560,82,cl(lt/.5),{});
  const c=lt-o.c;if(c>0){x.save();const a=ss(c/.4);x.globalAlpha=a;x.font=F(700,46);x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(20,16,12,.75)';const s='कमेंट करें:  '+o.cmt,tw=x.measureText(s).width;rr(540-tw/2-34,700,tw+68,92,46);x.fill();x.strokeStyle='rgba(255,181,71,.6)';x.lineWidth=2;x.stroke();x.fillStyle='#FFE2B0';x.fillText(s,540,748);x.restore()}
  const sv=lt-o.s;if(sv>0&&!window.IGV){x.save();const a=ss(sv/.5),done=sv>1.4;x.globalAlpha=a;x.translate(540,900);x.fillStyle=done?'rgba(60,60,60,.9)':'#C4302B';rr(-230,-56,460,112,56);x.fill();x.font=F(800,48);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(done?'✓ सब्सक्राइब्ड':'सब्सक्राइब करें',0,4);x.restore()}
  if(sv>0&&window.IGV){x.save();x.globalAlpha=ss(sv/.5);x.font=F(800,48);x.textAlign='center';x.fillStyle='#fff';x.fillText('फ़ॉलो करें @bhoolekisse',540,910);x.restore()}}
function outroCineEv(at,o){ev(at,'whoosh',.5);ev(at+o.s,'boom',.35)}
// map cartoon SFX names to cinematic ones (used by audio_cine.py too, but keep scenes honest)
TRX.fade=(A,B,p)=>{A();x.save();x.globalAlpha=ss(p);B();x.restore()};
TRX.dip=(A,B,p)=>{if(p<.5){A();x.fillStyle='rgba(0,0,0,'+(.82*ss(p*2))+')';x.fillRect(0,0,W,H)}else{B();x.fillStyle='rgba(0,0,0,'+(.82*ss((1-p)*2))+')';x.fillRect(0,0,W,H)}};
// warm diya flame with glow
function diya(cx,cy,s,t,seed=0){x.save();const fl=1+.12*Math.sin(t*13+seed)+.06*Math.sin(t*29+seed*2);const g=x.createRadialGradient(cx,cy-s*.6,2,cx,cy-s*.6,s*4.5*fl);g.addColorStop(0,'rgba(255,190,90,.55)');g.addColorStop(1,'rgba(255,120,30,0)');x.fillStyle=g;x.fillRect(cx-s*5,cy-s*5,s*10,s*10);
  x.fillStyle='#6a3a1a';x.beginPath();x.ellipse(cx,cy,s*.9,s*.35,0,0,6.28);x.fill();x.fillStyle='#8a5028';x.beginPath();x.ellipse(cx,cy-s*.08,s*.8,s*.2,0,0,6.28);x.fill();
  x.beginPath();x.moveTo(cx-s*.18,cy-s*.15);x.quadraticCurveTo(cx-s*.2*fl,cy-s*.7,cx+Math.sin(t*7+seed)*s*.06,cy-s*1.15*fl);x.quadraticCurveTo(cx+s*.2*fl,cy-s*.7,cx+s*.18,cy-s*.15);x.closePath();const f=x.createLinearGradient(0,cy-s*1.1,0,cy);f.addColorStop(0,'#fff6d0');f.addColorStop(.5,'#ffc04a');f.addColorStop(1,'#e8601a');x.fillStyle=f;x.fill();x.restore()}
// draw a person canvas on the main ctx with soft contact shadow
function putFig(c,cx,feetY,h,a=1){if(a<=0)return;if(typeof FIGK!=='undefined'){h*=FIGK;feetY+=(typeof FIGDY!=='undefined'?FIGDY:0)}const s=h/1400,w=520*s;x.save();x.globalAlpha=a;x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(cx,feetY,w*.3,h*.018,0,0,6.28);x.fill();x.drawImage(c,cx-RFW*s/2,feetY-RFOOT*s,RFW*s,RFH*s);if(c._hands&&a>.5){const M=x.getTransform();c._hands.forEach(([hx,hy])=>{const px=cx-RFW*s/2+hx*s,py=feetY-RFOOT*s+hy*s;const q=M.transformPoint(new DOMPoint(px,py));if(q.x<25||q.x>1055||q.y<0||q.y>1900){(window.HANDW=window.HANDW||[]).push([Math.round(q.x),Math.round(q.y)])}})}x.restore()}
