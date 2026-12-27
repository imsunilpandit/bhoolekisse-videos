// ===== trend.js — 2026 "documentary realism + video-essay" edit layer (Bhoole Kisse, 14 Dec 2026) =====
{const _arc=CanvasRenderingContext2D.prototype.arc;CanvasRenderingContext2D.prototype.arc=function(a,b,r,s,e,c){return _arc.call(this,a,b,Math.max(0,r),s,e,c)};const _el=CanvasRenderingContext2D.prototype.ellipse;CanvasRenderingContext2D.prototype.ellipse=function(a,b,rx,ry,ro,s,e,c){return _el.call(this,a,b,Math.max(0,rx),Math.max(0,ry),ro,s,e,c)}}
// What it adds on top of real.js/cine.js (loaded after them):
//  * GCAM: human-operated camera — slow handheld drift, motivated punch-ins on hits, tiny shake on booms, speed-ramp feel
//  * STY.tr26 captions: 1-3 word phrase chunks, active word on a highlight block, 2-colour keyword pop (per-video palette)
//  * TRX: whip (directional blur), leak (warm light-leak), match (zoom-through), push (vertical push with blur), iris2
//  * POSTFX: one consistent grade per video (TONE), moving film grain, soft halation, vignette
//  * outroHuman(): editorial ending — the story keeps playing, quiet lower-third CTA, then a seamless loop back to frame 0.
//    No dimmed screen, no tapping hand, no confetti, no bouncing pills (the "template/AI" tells).
// Per video set:  TONE={warm:'rgba(..)',shadow:'rgba(..)',k:1}; CAPC=['#hex','#hex']; HITS=[t,...] (auto from EV if empty)
var TONE=window.TONE||{warm:'rgba(255,170,90,.10)',shadow:'rgba(20,40,60,.18)',k:1};
var CAPC=['#FFD24A','#8FE3FF'];var CAPY2=1395;var HANDHELD=1;var HITS=null;
function _hits(){if(HITS)return HITS;HITS=EV.filter(e=>e.type==='hit'||e.type==='boom'||e.type==='impact').map(e=>[e.t,e.type==='boom'?1.6:1]);return HITS}
window.GCAM=function(t){let s=1,dx=0,dy=0,rot=0;
  if(HANDHELD){dx+=Math.sin(t*.53)*3.2+Math.sin(t*1.37+1)*1.6;dy+=Math.sin(t*.41+2)*2.6+Math.sin(t*1.11)*1.2;rot+=Math.sin(t*.29)*.0016}
  for(const [h,k] of _hits()){const u=t-h;if(u<0||u>.9)continue;const a=u<.08?u/.08:Math.exp(-(u-.08)*4.2);s+=.038*k*a;if(k>1&&u<.35){dx+=Math.sin(u*90)*7*(1-u/.35);dy+=Math.cos(u*77)*5*(1-u/.35)}}
  x.translate(540+dx,960+dy);x.rotate(rot);x.scale(s,s);x.translate(-540,-960)};
// ---- captions: highlight-block karaoke, keyword colour pop ----
STY.tr26={cap(t){const c=capCur(t);if(!c)return;const size=62;x.save();x.font=F(800,size);const gap=20;const ws=c.tk.map(o=>x.measureText(o.w).width);const tot=ws.reduce((a,b)=>a+b,0)+gap*(ws.length-1);
   let xx=540-tot/2;const per=c.dur/Math.max(1,ws.length);const a=ss(c.lt/.12);const y=(typeof CAPY!=='undefined'&&CAPY!==1660?CAPY:CAPY2);x.textBaseline='middle';x.textAlign='left';
   c.tk.forEach((o,i)=>{const act=c.lt>=i*per&&c.lt<(i+1)*per;const col=o.k?CAPC[(c.cur+i)%2]:'#FFFFFF';const sc=act?1+.07*ss((c.lt-i*per)/.08):1;
     x.save();x.globalAlpha=a;x.translate(xx+ws[i]/2,y+(1-a)*8);x.scale(sc,sc);
     if(act){x.fillStyle='rgba(12,10,8,.72)';rr(-ws[i]/2-14,-size*.62,ws[i]+28,size*1.24,14);x.fill()}
     x.shadowColor='rgba(0,0,0,.9)';x.shadowBlur=act?0:16;x.shadowOffsetY=act?0:3;x.lineJoin='round';x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=act?0:7;if(!act)x.strokeText(o.w,-ws[i]/2,2);
     x.fillStyle=act&&!o.k?'#FFFFFF':col;x.fillText(o.w,-ws[i]/2,2);x.restore();xx+=ws[i]+gap});x.restore()},
 head(text,cx,cy,size,p,o){if(p<=0)return;x.save();const a=ss(p*1.5);x.globalAlpha=a;x.font=F(800,size*.8);x.textAlign='center';x.textBaseline='middle';
   const tw=x.measureText(text).width;const k=ss(p*1.2);x.fillStyle='rgba(10,8,6,.55)';rr(cx-tw/2-30,cy-size*.62,(tw+60)*k,size*1.24,10);x.fill();
   x.fillStyle=o.fill||'#F7EBD3';x.fillText(text,cx,cy+(1-a)*10);x.fillStyle=CAPC[0];x.fillRect(cx-tw/2-30,cy-size*.62,6,size*1.24);x.restore();return tw}};
// small numbered "fact card" (video-essay lower third)
function factCard(n,text,cx,cy,p,size=44){if(p<=0)return;x.save();const a=ss(p);x.globalAlpha=a;x.font=F(800,size);x.textAlign='left';x.textBaseline='middle';const tw=x.measureText(text).width;const w=tw+size*2.4;
  x.translate(cx-w/2+(1-a)*-40,cy);x.fillStyle='rgba(14,12,10,.78)';rr(0,-size*.8,w,size*1.6,12);x.fill();x.fillStyle=CAPC[0];rr(0,-size*.8,size*1.5,size*1.6,12);x.fill();
  x.fillStyle='#111';x.textAlign='center';x.fillText(n,size*.75,2);x.fillStyle='#F7EBD3';x.textAlign='left';x.fillText(text,size*1.9,2);x.restore()}
// counter that lands exactly on value at p=1
function countTo(v,suf,cx,cy,size,p,col){if(p<=0)return;const k=ss(p);const n=Math.round(v*k);x.save();x.globalAlpha=ss(p*3);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';
  x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=24;x.fillStyle=col||CAPC[0];x.fillText(n.toLocaleString('en-IN')+suf,cx,cy);x.restore()}
// map pin + label for place reveal
function pinDrop(cx,cy,label,p){if(p<=0)return;const k=back?back(cl(p/.5)):ss(p);x.save();x.translate(cx,cy-(1-cl(p/.5))*120);x.fillStyle=CAPC[0];x.beginPath();x.arc(0,-46,30,Math.PI*.85,Math.PI*2.15);x.lineTo(0,0);x.closePath();x.fill();
  x.fillStyle='#111';x.beginPath();x.arc(0,-46,11,0,6.28);x.fill();x.restore();if(label)lab(label,cx,cy+50,42,(p-.3)/.4)}
// India outline (simplified, drawn in code) for place reveals; pos = [u,v] in 0..1 of the box
const INDIA=[[.30,.02],[.42,.0],[.50,.07],[.47,.14],[.56,.20],[.70,.22],[.80,.18],[.95,.22],[.98,.30],[.86,.34],[.80,.32],[.74,.38],[.66,.44],[.60,.52],[.56,.62],[.50,.74],[.45,.86],[.40,.98],[.34,.86],[.30,.72],[.26,.58],[.22,.50],[.10,.47],[.02,.40],[.10,.34],[.18,.34],[.16,.26],[.22,.18],[.27,.10]];
function indiaMap(cx,cy,w,p,pin,label,col='rgba(240,225,195,.92)'){if(p<=0)return;const h=w*1.1;x.save();x.globalAlpha=ss(p*2);x.translate(cx-w/2,cy-h/2);x.beginPath();INDIA.forEach(([u,v],i)=>{const px=u*w,py=v*h;i?x.lineTo(px,py):x.moveTo(px,py)});x.closePath();
  x.fillStyle='rgba(20,18,14,.55)';x.fill();x.strokeStyle=col;x.lineWidth=5;x.setLineDash([9000]);x.lineDashOffset=9000*(1-ss(p*1.4));x.stroke();x.setLineDash([]);x.restore();
  if(pin)pinDrop(cx-w/2+pin[0]*w,cy-h/2+pin[1]*h,label,(p-.35)/.65)}
// ---- transitions ----
TRX.whip=(A,B,p)=>{const e=p<.5?ss(p*2):ss((p-.5)*2);const dir=p<.5?-1:1;const off=(p<.5?e:1-e)*W*.9*dir;const f=p<.5?A:B;for(let i=0;i<6;i++){x.save();x.globalAlpha=i?.16:1;x.translate(off+(i*28*dir*(p<.5?e:1-e)),0);f();x.restore()}};
TRX.leak=(A,B,p)=>{if(p<.5)A();else B();const k=Math.sin(p*Math.PI);x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(W*.8,H*.25,30,W*.6,H*.4,1300);g.addColorStop(0,`rgba(255,200,140,${.95*k})`);g.addColorStop(.5,`rgba(255,120,60,${.55*k})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()};
TRX.match=(A,B,p)=>{if(p<.5){const s=1+.35*ss(p*2);x.save();x.translate(540,900);x.scale(s,s);x.translate(-540,-900);A();x.restore()}else{const s=.86+.14*ss((p-.5)*2);x.save();x.translate(540,900);x.scale(s,s);x.translate(-540,-900);B();x.restore()}x.fillStyle=`rgba(255,255,255,${.35*Math.max(0,1-Math.abs(p-.5)*6)})`;x.fillRect(0,0,W,H)};
TRX.push=(A,B,p)=>{const e=ss(p);for(let i=0;i<3;i++){x.save();x.globalAlpha=i?.25:1;x.translate(0,-e*H+(i*24*Math.sin(p*Math.PI)));A();x.restore()}x.save();x.translate(0,(1-e)*H);B();x.restore()};
TRX.iris2=(A,B,p)=>{A();const r=ss(p)*1300;x.save();x.beginPath();x.arc(540,900,r,0,6.28);x.clip();B();x.restore();x.save();x.globalAlpha=.5*(1-p);x.strokeStyle=CAPC[0];x.lineWidth=8;x.beginPath();x.arc(540,900,r,0,6.28);x.stroke();x.restore()};
// ---- post: grade, halation, grain, vignette ----
const GR2=(()=>{const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d');const d=g.createImageData(540,960);for(let i=0;i<d.data.length;i+=4){const v=128+(Math.random()-.5)*90;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);return c})();
window.PREFX=function(t){x.save();x.globalCompositeOperation='soft-light';x.fillStyle=TONE.warm;x.fillRect(0,0,W,H);x.globalCompositeOperation='multiply';const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,TONE.shadow);g.addColorStop(.45,'rgba(255,255,255,0)');g.addColorStop(1,TONE.shadow);x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();
  x.save();const v=x.createRadialGradient(540,900,420,540,960,1180);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,'+(.42*(TONE.k||1))+')');x.fillStyle=v;x.fillRect(0,0,W,H);x.restore()};
window.POSTFX=function(t){const f=Math.floor(t*24);x.save();x.globalAlpha=.035;x.globalCompositeOperation='overlay';const ox=(hash(f)*540)|0,oy=(hash(f+7)*960)|0;x.translate(-ox,-oy);x.drawImage(GR2,0,0,1080,1920);x.drawImage(GR2,1080,0,1080,1920);x.drawImage(GR2,0,1920,1080,1920);x.drawImage(GR2,1080,1920,1080,1920);x.restore()};
// ---- human editorial ending ----
// draw(lt) = the story's own final scene (characters visible). o={cmt:'जय …', c:.4 (comment card at), s:1.6 (cta line at), loop:firstSceneFn}
function outroHuman(lt,t,draw,o){x.save();const s=1+.05*ss(lt/6);x.translate(540,900);x.scale(s,s);x.translate(-540,-900);draw(lt);x.restore();
  x.save();if(window.LOOPV){const cc=lt-(o.c??.4);x.globalAlpha=Math.max(0,Math.min(1,ss(cc/.45)*(1-ss((cc-2.3)/.35))))}const g=x.createLinearGradient(0,180,0,640);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.33,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,180,W,460);x.restore();
  const c=lt-(o.c??.4);if(c>0){x.save();const a=ss(c/.45)*(window.LOOPV?1-ss((c-2.3)/.35):1);x.globalAlpha=a;x.font=F(800,50);x.textAlign='center';x.textBaseline='middle';const s1='कमेंट करें — "'+o.cmt+'"';x.fillStyle='#F7EBD3';x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=20;x.fillText(s1,540,430+(1-a)*14);
    const tw=x.measureText(s1).width;x.shadowBlur=0;x.fillStyle=CAPC[0];x.fillRect(540-tw/2*ss(c/.7),472,tw*ss(c/.7),4);x.restore()}
  const sv=lt-(o.s??1.6);if(sv>0&&!window.LOOPV){x.save();x.globalAlpha=ss(sv/.5);x.font=F(800,40);x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(247,235,211,.92)';x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=16;
    x.fillText(window.IGV?'फ़ॉलो करें  •  @bhoolekisse':'सब्सक्राइब करें  •  भूले किस्से',540,530);x.restore()}
  if(o.loop&&o.end&&window.LOOPV){const L=lt-(o.end-.5);if(L>0){const k=Math.min(1,L/.5);x.save();x.globalAlpha=ss(k);o.loop(0.0,t);x.restore()}}
  else if(o.loop&&o.end){const L=lt-(o.end-.55);if(L>0){const k=Math.min(1,L/.55);x.save();if(k<.5){x.globalAlpha=ss(k*2);x.fillStyle='#000';x.fillRect(-50,-50,W+100,H+100)}else{x.fillStyle='#000';x.fillRect(-50,-50,W+100,H+100);x.globalAlpha=ss((k-.5)*2);o.loop(0.0,t)}x.restore()}}}
function outroHumanEv(at,o){ev(at,'swell',.35);ev(at+(o.c??.4),'tick',.25)}
// ---- 14 Dec (user): bigger characters, faces clearly visible, zoom on faces, expressions ----
var BIGK=2.15,BIGCAP=1560;
function bigT(cx,feet,h){if(typeof BIGF!=='undefined'&&BIGF&&feet>=1380){const h2=Math.min(BIGCAP,h*BIGK);let f2;if(h2>1000){f2=545+h2*.985}else{f2=1770-(1500-feet)*.5}cx=Math.max(235,Math.min(845,540+(cx-540)*1.1));return [cx,f2,h2]}return [cx,feet,h]}
function putLive(L,lt,t,cx,feet,h,a=1){L.draw(lt,t);const [c2,f2,h2]=bigT(cx,feet,h);putFig(L.img,c2,f2,h2,a)}
// expression timeline from the narration tags (make.sh injects EXTL=[[t0,t1,'tag'],...])
var EXTL=window.EXTL||[];var CUREX='calm';
const EXMAP={dramatic:'surprise',tense:'worried',suspenseful:'curious',whispering:'secret',excited:'smile',curious:'curious',mysterious:'secret',calm:'calm'};
const EXP={calm:{},smile:{smile:1,low:.25,brow:.2},surprise:{eye:1.35,brow:1,open:.55},worried:{inner:1,frown:1,brow:.3},curious:{brow:.6,look:.6,eye:1.1},secret:{eye:.8,brow:-.4,look:-.6}};
// 27 Dec (user: characters stiff, no expression, all videos alike) -> LIVELY mode (file ../LIVELY): richer faces + per-line gestures
Object.assign(EXP,{awe:{eye:1.25,brow:.8,open:.2,smile:.45},sad:{inner:1.2,frown:1,brow:.2,low:.3},stern:{brow:-.5,low:.45,frown:.7},think:{brow:.5,look:.8,low:.15,eye:.95},laugh:{smile:1.5,low:.4,open:.4,brow:.4},surprise:{eye:1.45,brow:1.2,open:.7}});
['awe','sad','stern','think','laugh'].forEach(k=>EXMAP[k]=k);
var CURSEG=-1;
const GPOSE={explain:{rsh:.55,rel:-.9,lsh:.12,lel:.1,head:.04},shrug:{lsh:.75,lel:-.6,rsh:.75,rel:-.6,head:-.05},present:{lsh:.95,lel:-.25,rsh:.95,rel:-.25},pointUp:{rsh:2.2,rel:.15,lsh:.12,lel:.1,head:.03},chest:{rsh:.5,rel:-1.9,lsh:.12,lel:.1},openL:{lsh:.6,lel:-.8,rsh:.12,rel:.1,head:-.04},hips:{lsh:.55,lel:-1.3,rsh:.55,rel:-1.3},point:{rsh:.6,rel:1.05,lsh:.1,lel:.08},raise2:{lsh:1.9,lel:.2,rsh:1.9,rel:.2},namaste:{lsh:.32,lel:-2.55,rsh:.32,rel:-2.55}};
const GBY={surprise:['raise2','present','shrug'],worried:['chest','shrug','openL'],curious:['openL','pointUp','explain'],smile:['present','explain','openL'],awe:['namaste','chest'],calm:['explain','openL','hips','present'],stern:['point','hips','explain'],think:['point','explain','hips'],sad:['chest','shrug'],laugh:['present','raise2'],secret:['chest','explain'],suspenseful:['openL','hips']};
function segAt(t){for(let i=0;i<EXTL.length;i++){const [a,b]=EXTL[i];if(t>=a-.15&&t<b+.25)return i}return -1}
function gestOf(i,seed){if(i<0)return GPOSE.explain;const tag=EXMAP[EXTL[i][2]]||'calm',L=GBY[tag]||GBY.calm;return GPOSE[L[(i+seed)%L.length]]}
window.GESTAT=function(t,seed){const i=segAt(t);if(i<0)return GPOSE.explain;const cur=gestOf(i,seed),prv=gestOf(i-1,seed),k=ss((t-EXTL[i][0]+.1)/.45);const o={};for(const n in cur)o[n]=(prv[n]??.1)+((cur[n])-(prv[n]??.1))*k;return o};
window.EXOF=function(sp){return EXP[CUREX]||null};
function exAt(t){for(const [a,b,tag] of EXTL)if(t>=a-.15&&t<b+.25)return EXMAP[tag]||'calm';return 'calm'}
const _GC=window.GCAM;window.GCAM=function(t){CUREX=exAt(t);
  // slow push toward faces on whisper/mystery lines (face zoom)
  let z=0;for(const [a,b,tag] of EXTL){if(tag==='whispering'||tag==='mysterious'){const u=(t-a)/(b-a+.4);if(u>0&&u<1.2)z=Math.max(z,ss(Math.min(u,1))*(u>1?Math.max(0,1-(u-1)*5):1))}}
  if(window.LIVELY){let z2=0;for(const [a,b,tag] of EXTL){if(['surprise','awe','sad','stern','think'].includes(tag)){const u=(t-a)/(b-a+.3);if(u>0&&u<1)z2=Math.max(z2,Math.sin(Math.PI*u)**.7)}}
    if(z2>0){const s2=1+.12*z2;x.translate(540,560);x.scale(s2,s2);x.translate(-540,-560)}}
  if(z>0){const s=1+.14*z;x.translate(540,640);x.scale(s,s);x.translate(-540,-640)}
  _GC(t)};
