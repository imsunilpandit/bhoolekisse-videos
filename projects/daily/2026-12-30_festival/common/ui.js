import {P,clamp,lerp,seg,ss,eo,back,mix,dk,lt,hash,ell} from './rig.js';
export const W=1080,H=1920;
export async function fonts(){for(const [n,u] of [['Baloo','baloo'],['Noto','noto'],['Tiro','tiro'],['Rozha','rozha']])for(const [s,r] of [['','U+0900-097F,U+200C-200D,U+25CC,U+20B9,U+A8E0-A8FF,U+1CD0-1CFF'],['l','U+0000-00FF,U+2000-200B,U+2010-206F,U+2212']]){const f=new FontFace(n,`url(../fonts/${u}${s}.ttf)`,{unicodeRange:r});await f.load();document.fonts.add(f)}}
export const layer=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
export const cam=(g,x,y,z,r=0)=>{g.translate(W/2,H/2);g.scale(z,z);g.rotate(r);g.translate(-x,-y)};
export function wrap(g,s,mw){const w=s.split(' ');const L=[''];w.forEach(q=>{const k=L[L.length-1];if(g.measureText((k+' '+q).trim()).width>mw&&k)L.push(q);else L[L.length-1]=(k+' '+q).trim()});if(L.length===2){let best=null;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),m=Math.max(g.measureText(a).width,g.measureText(b).width);if(m<=mw&&(!best||m<best[0]))best=[m,[a,b]]}if(best)return best[1]}return L}
export function text(g,s,x,y,sz,font,col,o={}){g.save();g.font=`${sz}px ${font}`;g.textAlign=o.al||'center';g.textBaseline='middle';if(o.stroke){g.lineJoin='round';g.strokeStyle=o.stroke;g.lineWidth=o.sw||10;g.strokeText(s,x,y)}g.fillStyle=col;g.fillText(s,x,y);g.restore()}
export const cur=(PH,t)=>{let k=-1;for(let i=0;i<PH.length;i++)if(t>=PH[i][1]-.04)k=i;return k};
export const DEV=n=>String(n).replace(/[0-9]/g,d=>'०१२३४५६७८९'[d]);
export const comma=n=>{n=String(Math.round(n));if(n.length<=3)return n;let a=n.slice(-3),b=n.slice(0,-3);const p=[];while(b.length>2){p.unshift(b.slice(-2));b=b.slice(0,-2)}if(b)p.unshift(b);return p.join(',')+','+a};
