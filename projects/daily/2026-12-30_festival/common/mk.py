# mk.py name : assemble index.html from <name>/f.js
import sys
H='''<!doctype html><meta charset=utf-8><body style="margin:0;background:#000"><canvas id=c width=1080 height=1920></canvas><script type=module>
import {kit,play,caption,T,IG} from "../common/run.js";import * as tl from "./tl.js";import {TEX} from "../common/mats.js";import * as G from "../common/gods.js";import * as C from "../common/cast.js";import {mix,dk,lt,hash,TAU} from "../common/rig.js";import {LOOK,setup} from "../common/looks.js";import {props} from "../common/props.js";
const LK=LOOK['%s'](),S=LK.S;const K=await kit(S,tl);const {F,ges,seg,ss,eo,lerp,clamp,P,ell,smooth,stroke,w,L,talk,back,vn,text,limb,hand}=K;const X=props(K),pp=G.people;K.tagStyle=LK.tag;
const R0=(k,x,d)=>k?(Array.isArray(k[0])?ges(k,x*.013+1)(K._t):k):ges([d],x*.013+1)(K._t);
const A=(g,q,x,y,s,t,e={},l,r,o={})=>F(g,q,x,y,s,{t,e,L:R0(l,x,[-9,-195,-60,'relax',0]),R:R0(r,x+300,[-9,195,-60,'relax',0]),...o});
const nm=(t0,i)=>{const n=K.nam(t0,i);return [n.L(K._t),n.R(K._t)]};
const fade=(g,a,f)=>{if(a<=0)return;g.save();g.globalAlpha=Math.min(1,a);f();g.restore()};
const sky=(g,c,y=1500)=>K.fill(g,K.lin(g,0,y,c));
const zoom=(g,z,x,y,f)=>{g.save();g.translate(x,y);g.scale(z,z);g.translate(-x,-y);f();g.restore()};
const cta=(g,t,a,b,word,o={})=>{const c=w('कमेंट'),n=nm(c-.05,1),m=nm(c+.08,6);if(a)A(g,a,o.ax??275,o.ay??1860,o.s??1.06,t,{turn:.12,smile:.6,brow:.3,open:talk(t)},n[0],n[1]);if(b)A(g,b,o.bx??810,o.by??1870,o.s??1.06,t,{turn:-.12,smile:.75,open:talk(t,.8)},m[0],m[1],{tilt:.03});tg(g,word,[c+.35],o.sz||104,o.y||300);K.sub(g,(o.y||300)+(o.dy||140),seg(t,c+.15,c+.5),{stroke:null,bd:null,...o.sub})};
const ask=(g,t,a,b,q,o={})=>{A(g,a,285,1860,1.08,t,{turn:.28,look:[.4,-.4],brow:.6,sur:.35*seg(t,q-.4,q),open:talk(t,.7)},null,[[-9,200,-60,'relax',0],[q-.6,100,-548,'relax',.1,.9]],{tilt:.05});A(g,b,805,1870,1.06,t,{turn:-.28,look:[-.4,-.5],brow:.5,sur:.35*seg(t,q-.2,q+.2)},null,[[-9,190,-60,'relax',0],[q,255,-430,'open',0]],{tilt:-.05});K.q(g,t,q-.3,[[200,520,190],[545,370,270],[890,540,200]],{f:'Rozha',...o})};
const tg=(g,s,a,sz=100,y=310,o={})=>K.tag(g,s,540,y,typeof a==='number'?a:seg(K._t,a[0],a[0]+.35)*(a[1]?1-seg(K._t,a[1]-.15,a[1]):1),{sz,...o});
'''
for n in sys.argv[1:]:
    b=open(f'/home/claude/n3/{n}/f.js').read()
    open(f'/home/claude/n3/{n}/index.html','w').write(H%n+b+'''
play(K,{scenes:scenes.map(q=>[q[0],(g,t,a,b)=>{K._t=t;q[1](g,t,a,b)},q[2]]),trans:LK.trans,TD:LK.TD||.44,cap:caption(K,LK.cap),finish:LK.finish||undefined});
</script>''')
