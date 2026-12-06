// Dalahi Kund, Bokaro — recipe "red-earth sal forest + visible sound ripples + soda fizz":
// laterite-red ground, sal-tree line, teal kund, white Dalahi Gosai shrine with saffron flag; clap shock-rings,
// boiling-spot bubbles, ripple-iris + bubble-rise transitions, sepia legend panel, night meteor, ground cut-away,
// soda-bottle inset. Characters: boy visitor (clapping), woman visitor, Sant Dalahi Gosai (legend), geologist.
// All art drawn in code. Voice: Viraj (K24eC7JpUgk8zMtQYrpV), tempo 1.12.
const ASSETS=[];SETN='kund';
const RAAZ=P[20],OUTRO=P[34];const R=k=>P[k];
KEYW=['ताली','उबलने','आग,','चूल्हा','खलबली!','सिर्फ़','ख़ास','झारखंड','बोकारो','दलाही','कुंड।','क्यों','बुलबुलों','कहानी,','विज्ञान','तुक्का','गोसाईं','उल्कापिंड','गैस','धमक,','बुलबुले','सोडा','साबित','सुना','सब्सक्राइब'];
WAVECOLS=['#8a3a22','#b5502f','#d98a5a','#f2d0a8'];
let IMG={};const GB=1340;const TEAL='#2f8f8a',TEAL2='#5fc0b4',RED='#b5502f',SAF='#e8742a';
function salTree(g,x,y,h,s=1){g.save();g.translate(x,y);g.scale(s,s);paper(g,gg=>{gg.beginPath();gg.moveTo(-12,0);gg.lineTo(-7,-h*.62);gg.lineTo(7,-h*.62);gg.lineTo(12,0);gg.closePath()},'#6a4a32',{rim:3});
  [[0,-h*.78,h*.32],[-h*.17,-h*.62,h*.22],[h*.17,-h*.64,h*.22],[0,-h*.98,h*.2]].forEach(([a,b,r],i)=>paper(g,gg=>{gg.beginPath();gg.ellipse(a,b,r,r*.8,0,0,6.28)},i%2?'#3f7f3a':'#4f9a45',{rim:3}));g.restore()}
function makeArt(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1150);sk.addColorStop(0,'#7fb3d8');sk.addColorStop(.75,'#f3d9b0');sk.addColorStop(1,'#f6c995');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    for(let i=0;i<5;i++)paper(g,gg=>{const cx=120+i*230+hash(i)*60,cy=160+hash(i+5)*260;gg.beginPath();gg.ellipse(cx,cy,150,46,0,0,6.28)},'#fbf4e4',{rim:3,rimCol:'#fff'});
    paper(g,gg=>{gg.beginPath();gg.moveTo(0,1000);for(let i=0;i<=12;i++)gg.lineTo(i*90,900+Math.sin(i*1.3)*60+hash(i)*40);gg.lineTo(1080,1150);gg.lineTo(0,1150);gg.closePath()},'#8fa070',{rim:4});
    g.fillStyle='#b5502f';g.fillRect(0,1130,1080,790);speck(g,2200,['#8a3a22','#d98a5a','#6a2a1a','#e8b08a'],0,1130,1080,790,2.6,.55,4);fibre(g,1080,1920,800,.05);IMG.bg=c}
  {const [c,g]=mk(1600,460);for(let i=0;i<11;i++)salTree(g,70+i*145+hash(i)*40,460,300+hash(i+2)*130,.95);IMG.far=c}
  {const [c,g]=mk(460,560);// Dalahi Gosai shrine
    paper(g,gg=>{gg.beginPath();gg.rect(60,330,340,40)},'#d8cfc0',{rim:5});
    paper(g,gg=>{gg.beginPath();gg.rect(100,200,260,140)},'#fbf7ee',{rim:6,inner:g2=>{g2.fillStyle='#e8742a';g2.fillRect(100,200,260,14)}});
    paper(g,gg=>{gg.beginPath();gg.moveTo(190,340);gg.lineTo(190,260);gg.quadraticCurveTo(230,226,270,260);gg.lineTo(270,340);gg.closePath()},'#5a3424',{rim:4});
    paper(g,gg=>{gg.beginPath();gg.moveTo(90,205);gg.quadraticCurveTo(230,40,370,205);gg.closePath()},'#fbf7ee',{rim:6,inner:g2=>{g2.strokeStyle='rgba(120,90,60,.25)';g2.lineWidth=4;for(let i=0;i<5;i++){g2.beginPath();g2.moveTo(110+i*10,200-i*24);g2.lineTo(350-i*10,200-i*24);g2.stroke()}}});
    paper(g,gg=>{gg.beginPath();gg.rect(226,10,8,110)},'#6a4a32',{rim:2});paper(g,gg=>{gg.beginPath();gg.moveTo(234,14);gg.lineTo(330,44);gg.lineTo(234,74);gg.closePath()},SAF,{rim:3});IMG.shrine=c}
  {const [c,g]=mk(1100,300);// kund water strip (stone rim + teal water)
    paper(g,gg=>{gg.beginPath();gg.moveTo(20,300);gg.lineTo(60,120);gg.quadraticCurveTo(550,70,1040,120);gg.lineTo(1080,300);gg.closePath()},'#9a8f80',{rim:5,inner:g2=>{for(let i=0;i<14;i++){g2.strokeStyle='rgba(60,50,40,.35)';g2.lineWidth=3;g2.strokeRect(40+i*76,180+(i%2)*40,70,42)}}});
    paper(g,gg=>{gg.beginPath();gg.moveTo(80,150);gg.quadraticCurveTo(550,100,1020,150);gg.lineTo(1000,240);gg.quadraticCurveTo(550,270,100,240);gg.closePath()},TEAL,{rim:4,inner:g2=>{g2.strokeStyle='rgba(255,255,255,.35)';g2.lineWidth=4;for(let i=0;i<6;i++){g2.beginPath();g2.moveTo(140+i*20,160+i*14);g2.quadraticCurveTo(550,140+i*16,960-i*20,160+i*14);g2.stroke()}}});IMG.kund=c}
  {const [c,g]=mk(1400,200);for(let i=0;i<16;i++){const sx=40+i*86+hash(i)*30;if(i%3===0)paper(g,gg=>{gg.beginPath();gg.ellipse(sx,170,46,28,0,3.14,6.28);gg.closePath()},'#9a8f80',{rim:4});
    else for(let j=0;j<5;j++)paper(g,gg=>{gg.beginPath();gg.moveTo(sx+j*8-16,200);gg.quadraticCurveTo(sx+j*10-20,120,sx+j*14-30,80+hash(i+j)*40);gg.quadraticCurveTo(sx+j*9-10,140,sx+j*8-8,200);gg.closePath()},j%2?'#5f8f3a':'#7fae45',{rim:2})}IMG.front=c}
  IMG.boy=person({skin:'#8a5a3a',top:'#f2c14e',dhoti:'#2e4f8a',sash:'#2e4f8a',crown:'hair',hair:'#1d1a24',eyes:'open',armL:'up',armR:'up',anklet:false,earrings:false});
  IMG.boyNA=person({skin:'#8a5a3a',top:'#f2c14e',dhoti:'#2e4f8a',sash:'#2e4f8a',crown:'hair',hair:'#1d1a24',eyes:'open',armL:'none',armR:'none',anklet:false,earrings:false});
  IMG.gosaiNA=person({skin:'#a8704a',top:SAF,dhoti:'#d6541c',sash:'#f2c14e',crown:'jata',beard:'#ece6da',eyes:'open',necklace:'rudraksha',armL:'none',armR:'none',anklet:false});
  IMG.boyQ=person({skin:'#8a5a3a',top:'#f2c14e',dhoti:'#2e4f8a',sash:'#2e4f8a',crown:'hair',hair:'#1d1a24',eyes:'open',armL:'down',armR:'up',anklet:false,earrings:false});
  IMG.woman=person({skin:'#9c6a44',top:'#7a2e6e',dhoti:'#e8742a',sash:'#f2c14e',trim:'#f2c14e',crown:'hair',hair:'#1d1a24',eyes:'open',armL:'up',armR:'up',necklace:'flower',
    back:g=>{paper(g,gg=>{gg.beginPath();gg.arc(210,100,40,0,6.28)},'#1d1a24',{rim:4})}});
  IMG.gosai=person({skin:'#a8704a',top:SAF,dhoti:'#d6541c',sash:'#f2c14e',crown:'jata',beard:'#ece6da',eyes:'open',necklace:'rudraksha',armL:'up',armR:'up',tilak:'U',anklet:false});
  IMG.sci=person({skin:'#b27a52',top:'#fbfbfb',dhoti:'#3a4a5a',sash:'#fbfbfb',crown:'hair',hair:'#2a2230',eyes:'open',armL:'down',armR:'up',anklet:false,earrings:false,
    front:g=>{g.save();g.strokeStyle='#14223a';g.lineWidth=5;[[180],[240]].forEach(([ex])=>{g.beginPath();g.arc(ex,182,22,0,6.28);g.stroke()});g.beginPath();g.moveTo(202,182);g.lineTo(218,182);g.stroke();g.restore()},
    itemR:(g,x,y)=>{g.save();g.strokeStyle='#5a3a22';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+40,y-70);g.stroke();g.strokeStyle='#2a3240';g.lineWidth=10;g.beginPath();g.arc(x+58,y-104,38,0,6.28);g.stroke();g.fillStyle='rgba(190,230,255,.6)';g.fill();g.restore()}});
}
function setup(){makeArt();D3.addSet('kund',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[
  {k:'far',img:IMG.far,w:1600,x:540,by:1120,z:-2.8,cols:7,t0:0,snap:false},
  {k:'shrine',img:IMG.shrine,mode:'band',bands:4,w:420,x:300,by:GB,z:-1.6,cols:5,t0:.3,step:.2},
  {k:'kund',img:IMG.kund,w:1000,x:560,by:GB,z:-.2,cols:7,t0:.85},
  {k:'woman',img:IMG.woman,mode:'card',w:230,x:800,by:GB,z:.9,anim:'pop',t0:1.3},
  {k:'boy',img:IMG.boy,mode:'card',w:210,x:290,by:GB,z:1.2,anim:'pop',t0:1.5}]});}
// ---------- helpers ----------
function fig(im,cx,feet,w,l,o={}){if(l<=0)return;const p=back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet+(o.bob?Math.sin((o.t||0)*o.bob)*5:0));x.scale(p*(o.flip?-1:1),p);x.globalAlpha=cl(l/.1)*(o.a??1);
  x.fillStyle='rgba(40,20,10,.3)';x.beginPath();x.ellipse(0,0,w*.42,w*.07,0,0,6.28);x.fill();x.shadowColor='rgba(0,0,0,.28)';x.shadowBlur=16;x.shadowOffsetY=8;x.drawImage(im,-w/2,-h,w,h);x.restore()}
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03,sh='#4a1a0e'){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle=sh;x.fillText(txt,9,9);x.lineJoin='round';x.strokeStyle=sh;x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
// boiling spot: water hump + bubbles rising and popping (2D overlay). a = strength 0..1
function boil(cx,cy,w,a,t,seed=0){if(a<=0)return;x.save();
  const hump=a*(18+8*Math.sin(t*14+seed));x.fillStyle='rgba(200,245,238,.85)';x.beginPath();x.ellipse(cx,cy-hump*.4,w*.5,hump*.6+4,0,0,6.28);x.fill();
  x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=4;for(let r=0;r<3;r++){const ph=((t*1.6+r/3+seed*.1)%1);x.globalAlpha=a*(1-ph);x.beginPath();x.ellipse(cx,cy,w*.4+ph*w*.7,(w*.4+ph*w*.7)*.22,0,0,6.28);x.stroke()}
  x.globalAlpha=1;const n=Math.round(14*a);for(let i=0;i<n;i++){const ph=((t*2.2+hash(i+seed*13))%1),bx=cx+(hash(i*3+seed)-.5)*w*.8+Math.sin(t*6+i)*4,by=cy-ph*90*a-6,r=3+hash(i+seed*7)*9*(1-ph*.4);
    x.globalAlpha=a*(ph<.85?1:(1-ph)/.15);x.fillStyle='rgba(235,255,252,.75)';x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.arc(bx,by,r,0,6.28);x.fill();x.stroke()}
  x.globalAlpha=a*.8;x.fillStyle='#fff';for(let i=0;i<5;i++){const ph=((t*3+hash(i+40+seed))%1);x.beginPath();x.arc(cx+(hash(i+60+seed)-.5)*w,cy-ph*40-hump,2.5,0,6.28);x.fill()}x.restore()}
// clap burst at hands: star + sound rings
function clapFx(cx,cy,l,col='#fff',sc=1){if(l<0||l>1.1)return;x.save();x.translate(cx,cy);x.scale(sc,sc);x.translate(-cx,-cy);const p=eo(l/.5);x.globalAlpha=1-cl(l/1.1);x.strokeStyle=col;x.lineCap='round';
  x.lineWidth=7;for(let i=0;i<8;i++){const a=i/8*6.28;x.beginPath();x.moveTo(cx+Math.cos(a)*(20+p*30),cy+Math.sin(a)*(20+p*30));x.lineTo(cx+Math.cos(a)*(40+p*60),cy+Math.sin(a)*(40+p*60));x.stroke()}
  x.lineWidth=5;for(let r=0;r<3;r++){const q=cl(l*1.4-r*.18);if(q<=0)continue;x.globalAlpha=(1-q)*.45;x.beginPath();x.arc(cx,cy,30+q*260,0,6.28);x.stroke()}x.restore()}
function handsClap(cx,cy,l,s=1){// two paper hands (palm + 4 fingers + thumb) meeting
  const k=l<0?1:Math.abs(Math.sin(cl(l/.5)*3.14));const gap=8+k*50;x.save();x.translate(cx,cy);x.scale(s,s);
  [[-1],[1]].forEach(([d])=>{x.save();x.translate(d*gap,0);x.rotate(d*(.18+k*.25));x.scale(d,1);x.lineJoin='round';
    const path=()=>{x.beginPath();rrPath(-26,-20,44,62,14);for(let i=0;i<4;i++)rrPath(-26+i*11,-62+Math.abs(i-1.5)*5,10,48,5);x.save();x.translate(14,6);x.rotate(-.7);rrPath(-5,-34,12,38,6);x.restore()};
    path();x.strokeStyle='#fbf4e4';x.lineWidth=10;x.stroke();path();x.fillStyle='#c68a5e';x.fill();x.strokeStyle='rgba(70,40,20,.45)';x.lineWidth=2.5;x.stroke();x.restore()});x.restore()}
// animated clapper: body image without arms + two paper arms that swing together exactly on each clap time
function gapAt(t,claps){let g=1;claps.forEach(c=>{const d=Math.abs(t-c);if(d<.22)g=Math.min(g,d/.22)});return eio(g)}
function clapper(im,cx,feet,w,t,claps,skin,o={}){const h=w*im.height/im.width,s=w/420;x.save();x.translate(cx,feet);
  x.fillStyle='rgba(40,20,10,.3)';x.beginPath();x.ellipse(0,0,w*.42,w*.07,0,0,6.28);x.fill();
  x.save();x.shadowColor='rgba(0,0,0,.28)';x.shadowBlur=16;x.shadowOffsetY=8;x.drawImage(im,-w/2,-h,w,h);x.restore();
  x.translate(-w/2,-h);x.scale(s,s);const g=gapAt(t,claps),hy=o.high?40:300;// hands meet at (210,hy)
  [[150,-1],[270,1]].forEach(([sx,d])=>{const hx=210+d*(16+g*(o.high?118:96)),hyy=hy-(o.high?0:10)+g*(o.high?40:-20),ex=sx+d*(o.high?78:62),ey=o.high?190:360;
    x.save();x.lineCap='round';x.lineJoin='round';x.strokeStyle='#fbf4e4';x.lineWidth=52;x.beginPath();x.moveTo(sx,292);x.quadraticCurveTo(ex,ey,hx,hyy);x.stroke();
    x.strokeStyle=skin;x.lineWidth=38;x.stroke();x.strokeStyle='rgba(60,30,15,.25)';x.lineWidth=3;x.restore();
    x.save();x.translate(hx,hyy);x.rotate(d*(o.high?-.1:-.25)+(1-g)*d*.15);x.scale(-d,1);x.fillStyle=skin;x.strokeStyle='#fbf4e4';x.lineWidth=6;
    x.beginPath();x.ellipse(0,0,26,38,0,0,6.28);x.stroke();x.fill();x.beginPath();x.ellipse(10,-8,8,18,-.6,0,6.28);x.stroke();x.fill();x.restore()});
  x.restore();const near=claps.find(c=>t-c>=0&&t-c<1.1);return near}
function rrPath(a,b,w,h,r){x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function rippleT(A,B,p,cx=540,cy=1050){A();const r=eio(p)*1600;x.save();x.beginPath();x.arc(cx,cy,r,0,6.28);x.clip();B();x.restore();
  x.save();for(let i=0;i<3;i++){x.strokeStyle=`rgba(255,255,255,${.8-i*.25})`;x.lineWidth=14-i*4;x.beginPath();x.arc(cx,cy,Math.max(1,r-i*40),0,6.28);x.stroke()}x.restore()}
function bubbleT(A,B,p){const e=eio(p);if(p<.5)A();else B();x.save();for(let i=0;i<46;i++){const bx=hash(i)*W,r=40+hash(i+3)*110,by=H+r-(H+2*r+400)*cl(e*1.3-hash(i+7)*.3);
  x.globalAlpha=.92;x.fillStyle=i%3?TEAL2:'#e8fffb';x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.arc(bx,by,r,0,6.28);x.fill();x.stroke()}x.restore()}
const TR0=TR;TR=function(k,A,B,p,t){if(k==='ripple')return rippleT(A,B,p);if(k==='bubble')return bubbleT(A,B,p);return TR0(k,A,B,p,t)};
function crossOut(cx,cy,w,p){if(p<=0)return;x.save();x.strokeStyle='#E23B3B';x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(cx-w,cy-w*.6);x.lineTo(cx-w+2*w*eo(p),cy-w*.6+1.2*w*eo(p));x.stroke();if(p>.5){const q=eo((p-.5)*2);x.beginPath();x.moveTo(cx+w,cy-w*.6);x.lineTo(cx+w-2*w*q,cy-w*.6+1.2*w*q);x.stroke()}x.restore()}
function fg(t,a=1){if(a<=0)return;x.save();x.globalAlpha=a;x.shadowColor='rgba(40,10,0,.35)';x.shadowBlur=14;x.shadowOffsetY=8;x.drawImage(IMG.front,-120+Math.sin(t*.4)*6,1600,1320,190);x.drawImage(IMG.front,-300+Math.sin(t*.4+1)*8,1730,1700,240);x.restore()}
function kundPos(){const [px,py]=D3.project('kund','kund',.62);return [px,py]}
function spots(cx,cy,sc,a,t){[[-.32,0],[.05,.04],[.36,-.02]].forEach(([dx,dy],i)=>boil(cx+dx*700*sc,cy+dy*300*sc,120*sc,a*(i===1?1:.85),t,i*5))}
function redEarth(){x.fillStyle='#f3e3cc';x.fillRect(0,0,W,H);dots('rgba(181,80,47,.28)','#f6ead8')}
// ---------- scenes ----------
const HC=[.1,.45,R(2)-.25];const CL1=HC[0],CL2=HC[2];// claps in the hook
function boilAmt(t,claps,hold=1.6){let a=0;claps.forEach(c=>{const d=t-c;if(d>0)a=Math.max(a,cl(d/.15)*Math.exp(-Math.max(0,d-.3)/hold))});return a}
function S1(lt,t){const k=eio(lt/4);d3f(99,t,{el:.1,dist:.64-.05*k,az:-.01,ly:-2.0},{over:{boy:{hide:1}}});const [kx,ky]=kundPos();const [bx,by0]=D3.project('kund','boy',0),[,byT]=D3.project('kund','boy',1);const bh=by0-byT;
  const a=lt<HC[2]?boilAmt(lt,HC.slice(0,2),1.2):boilAmt(lt,[HC[2]],3);spots(kx,ky,.9,a,t);
  clapper(IMG.boyNA,bx,by0,bh*420/640,lt,HC,'#8a5a3a',{high:true});HC.forEach(c=>clapFx(bx,by0-bh*.98,lt-c));
  fg(t);tape('एक ताली... और पानी उबला!',500,260,70,cl(lt/.25+.7),{seed:3,fill:'#FFD43B'})}
function stove(cx,cy,s,t){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#8a5a3a';x.strokeStyle='#fbf4e4';x.lineWidth=8;x.beginPath();x.moveTo(-120,0);x.lineTo(-90,-140);x.lineTo(90,-140);x.lineTo(120,0);x.closePath();x.stroke();x.fill();
  x.fillStyle='#2a1a12';x.beginPath();x.ellipse(0,-60,40,44,0,0,6.28);x.fill();x.fillStyle='#ff9d2e';x.beginPath();x.moveTo(0,-110-8*Math.sin(t*9));x.quadraticCurveTo(34,-60,0,-30);x.quadraticCurveTo(-34,-60,0,-110);x.fill();x.restore()}
function thermo(cx,cy,s,lvl){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#fff';x.strokeStyle='#14223a';x.lineWidth=6;rr(-26,-240,52,250,26);x.fill();x.stroke();x.beginPath();x.arc(0,30,46,0,6.28);x.fill();x.stroke();
  x.fillStyle='#4fa3e0';x.beginPath();x.arc(0,30,34,0,6.28);x.fill();x.fillRect(-12,-200*lvl,24,200*lvl+30);x.restore()}
function S2(lt,t){const T=k=>R(k)-R(3);x.fillStyle='#e9f4f1';x.fillRect(0,0,W,H);dots('rgba(47,143,138,.25)','#eef7f4');
  card(lt,(x0,y0,w,h)=>{x.fillStyle='#b5502f';x.fillRect(x0,y0,w,h);x.fillStyle=TEAL;x.beginPath();x.ellipse(x0+w/2,y0+h*.55,w*.46,h*.22,0,0,6.28);x.fill();x.strokeStyle='#9a8f80';x.lineWidth=18;x.stroke();
    spots(x0+w/2,y0+h*.55,.55,1,t)},330,700,300,700);
  stove(270,700,1.1,t);crossOut(270,620,120,(lt-.05)/.35);
  thermo(270,1210,.9,.35+.02*Math.sin(t*2));if(lt>T(5)-.6)chip('भाप नहीं, गर्मी नहीं',270,1290,40,(lt-T(5)+.6)/.3,'#fff','#111',-.03);
  tape('न आग 🔥 न चूल्हा',520,250,70,cl(lt/.25),{seed:5,fill:'#fff'});
  if(lt>T(5)-.1)slam('फिर भी खलबली!',640,1080,78,lt-T(5)+.1,'#fff',-.04)}
function S3(lt,t){const T=k=>R(k)-R(6);x.fillStyle='#fbf3e6';x.fillRect(0,0,W,H);dots('rgba(181,80,47,.22)','#fbf3e6');
  // top-down kund
  x.save();x.translate(560,820);x.fillStyle='#9a8f80';x.beginPath();x.ellipse(0,0,400,300,0,0,6.28);x.fill();x.fillStyle=TEAL;x.beginPath();x.ellipse(0,0,360,262,0,0,6.28);x.fill();
  x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=4;for(let i=1;i<6;i++){x.beginPath();x.ellipse(0,0,60*i,44*i,0,0,6.28);x.stroke()}x.restore();
  const sounds=[['📢 चीख़',190,340,T(6)],['🥁 ढोल',470,340,T(6)+.35],['👏 ताली',740,340,T(7)-.1]];
  sounds.forEach(([s,sx,sy,at],i)=>{if(lt<at)return;chip(s,sx,sy,46,(lt-at)/.3,i<2?'#fff':'#FFD43B','#111',(i-1)*.04);if(i<2){if(lt>at+.5)crossOut(sx,sy,70,(lt-at-.5)/.3)}else if(lt>at+.3)chip('✓',sx+125,sy-50,46,(lt-at-.3)/.3,'#2f8f4a','#fff',0)});
  const ca=cl((lt-T(7))/.3);if(ca>0){[[-180,-60],[60,80],[220,-90]].forEach(([dx,dy],i)=>boil(560+dx,820+dy,110,ca,t,i*3))}
  if(lt>T(8)){[[-180,-60],[60,80],[220,-90]].forEach(([dx,dy],i)=>redCircle(560+dx,820+dy-20,95,70,(lt-T(8)-i*.25)/.4))}
  tape('सिर्फ़ ताली पर!',500,190,70,cl(lt/.25),{seed:7,fill:'#fff'});
  if(lt>T(8)+.3)chip('कुछ ख़ास जगहें 📍',560,1240,52,(lt-T(8)-.3)/.3,RED,'#fff',-.02)}
function jhMap(cx,cy,s,l){if(l<=0)return;x.save();x.translate(cx,cy);x.scale(s*back(l/.4),s*back(l/.4));x.fillStyle='#fbf7ee';x.strokeStyle='#14223a';x.lineWidth=5;
  const pts=[[-120,-150],[-20,-170],[60,-140],[150,-150],[170,-40],[120,40],[160,120],[60,170],[-40,140],[-150,150],[-170,40],[-110,-40]];x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fill();x.stroke();
  x.fillStyle='#E23B3B';x.beginPath();x.arc(70,40,16,0,6.28);x.fill();x.fillStyle='#14223a';x.font=F(800,34);x.textAlign='center';x.fillText('झारखंड',-10,-40);x.restore()}
function S4(lt,t){const T=k=>R(k)-R(9);const k=eio(lt/2.6);d3f(lt*.95,t,{el:.12-.05*k,dist:.95-.18*k,az:-.25+.25*k,ly:-.6},{});
  fg(t,cl((lt-1.6)/.3));jhMap(860,520,.85,lt-.2);if(lt>.6)chip('बोकारो',900,680,44,(lt-.6)/.3,'#E23B3B','#fff',.03);
  if(lt>T(10)-.1)tape('दलाही कुंड',500,260,96,cl((lt-T(10)+.1)/.3),{seed:9,fill:'#FFD43B'});
  if(lt>1.8){const [kx,ky]=kundPos();spots(kx,ky,.8,cl((lt-1.8)/.4)*.6,t)}}
function S5(lt,t){const T=k=>R(k)-R(11);dots('rgba(47,143,138,.32)','#eef7f4');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#7fb3d8');g.addColorStop(.5,'#f3d9b0');g.addColorStop(.5,'#b5502f');g.addColorStop(1,'#8a3a22');x.fillStyle=g;x.fillRect(x0,y0,w,h);
    x.fillStyle=TEAL;x.beginPath();x.ellipse(x0+w/2,y0+h*.6,w*.44,h*.1,0,0,6.28);x.fill();boil(x0+w/2,y0+h*.6,110,.8,t,2);
    const sc=1+.03*Math.sin(lt*3);x.drawImage(IMG.boyQ,x0+w*.5-130*sc,y0+h-470*sc,260*sc,396*sc)},330,860,54,560);
  tape('ये पानी क्यों उछला? 🤔',480,215,64,cl(lt/.3),{seed:21});
  if(lt<T(17)-.1)qmarks(lt,[[730,470,.2],[960,560,-.25],[975,800,.1]]);
  if(lt>T(13)-.1)chip('जवाब: नन्हे बुलबुले 🫧',480,1290,46,(lt-T(13)+.1)/.3,'#FFD43B','#111',-.02);
  if(lt>T(16)-.1)tape('कहीं जाइएगा नहीं ⏳',780,1000,46,cl((lt-T(16)+.1)/.3),{fill:'#fff',seed:23,rot:.04});
  if(lt>T(17)-.1){numSticker('1',700,640,(lt-T(17)+.1)/.3);chip('कहानी 📜',860,640,44,(lt-T(17)+.1)/.3,'#fff','#111',0)}
  if(lt>T(18)-.1){numSticker('2',700,820,(lt-T(18)+.1)/.3);chip('विज्ञान 🔬',860,820,44,(lt-T(18)+.1)/.3,'#fff','#111',0)}
  if(lt>T(19)-.1)chip('अपना तुक्का कमेंट करो ✍️',540,1580,48,(lt-T(19)+.1)/.3,'#fff','#111',.02)}
function sepia(){x.fillStyle='#efe0bf';x.fillRect(0,0,W,H);x.strokeStyle='#8a5a2b';x.lineWidth=16;x.strokeRect(40,170,1000,1160);x.strokeStyle='#c9a227';x.lineWidth=5;x.strokeRect(64,194,952,1112);
  for(let i=0;i<30;i++){x.fillStyle=i%2?'#e8742a':'#c9a227';x.beginPath();x.arc(80+i*32,180,6,0,6.28);x.fill();x.beginPath();x.arc(80+i*32,1320,6,0,6.28);x.fill()}}
function S6(lt,t){const T=k=>R(k)-R(20);sepia();
  x.save();x.beginPath();x.rect(64,194,952,1112);x.clip();const g=x.createLinearGradient(0,194,0,1306);g.addColorStop(0,'#f6d9a8');g.addColorStop(.62,'#e8c18a');g.addColorStop(.62,'#9a6a3a');g.addColorStop(1,'#7a4a2a');x.fillStyle=g;x.fillRect(64,194,952,1112);
  for(let i=0;i<6;i++){x.save();x.globalAlpha=.85;x.translate(110+i*170,880);x.fillStyle='#5f7f45';x.beginPath();x.ellipse(0,-120,70,90,0,0,6.28);x.fill();x.fillStyle='#5a3a22';x.fillRect(-8,-40,16,60);x.restore()}
  x.fillStyle='#3f8f8a';x.beginPath();x.ellipse(640,1080,300,70,0,0,6.28);x.fill();x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=4;x.beginPath();x.ellipse(640,1080,220,40,0,0,6.28);x.stroke();
  const up=cl((lt-T(21)-2.25)/.5);if(up>0){x.save();x.globalAlpha=.85;x.fillStyle='#bfeee6';x.beginPath();x.moveTo(560,1080);x.quadraticCurveTo(640,1080-260*up,720,1080);x.closePath();x.fill();x.restore();boil(640,1070,180,up,t,4)}
  x.restore();
  const GC=[T(21)+1.8,T(21)+2.15];if(lt<.35)fig(IMG.gosai,330,1250,330,lt+.2,{t});else{clapper(IMG.gosaiNA,330,1250,330,lt,GC,'#a8704a');GC.forEach(c=>clapFx(330,990,lt-c,'#fff8e0',.55))}
  tape('कहते हैं... 📜',500,250,66,cl(lt/.25),{seed:31,fill:'#fff'});
  if(lt>T(21)+.2)chip('शिवभक्त दलाही गोसाईं',540,1240,46,(lt-T(21)-.2)/.3,SAF,'#fff',-.02);
  if(lt>T(22)-.1)slam('पानी उठ खड़ा हुआ!',640,640,70,lt-T(22),'#fff',-.03)}
function S7(lt,t){const T=k=>R(k)-R(23);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#141a3a');g.addColorStop(.6,'#3a3060');g.addColorStop(.6,'#5a3a2a');g.addColorStop(1,'#3a2418');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<60;i++){const tw=.5+.5*Math.sin(t*3+i);x.globalAlpha=tw;x.fillStyle='#fff';x.beginPath();x.arc(hash(i)*W,hash(i+2)*H*.55,1.5+tw*2,0,6.28);x.fill()}x.globalAlpha=1;
  const hit=T(25)-.1,p=cl(lt/Math.max(.5,hit));if(lt<hit){const mx=960-420*p,my=200+920*p;x.save();for(let i=0;i<14;i++){x.globalAlpha=(1-i/14)*.8;x.fillStyle=i<4?'#fff3c4':'#ff8c1a';x.beginPath();x.arc(mx+i*24,my-i*36,30-i*1.6,0,6.28);x.fill()}
    x.globalAlpha=1;x.fillStyle='#6a5a4a';x.strokeStyle='#fbf4e4';x.lineWidth=6;x.beginPath();x.arc(mx,my,34,0,6.28);x.fill();x.stroke();x.restore()}
  else{const q=lt-hit;x.save();x.fillStyle='#2a1a12';x.beginPath();x.ellipse(540,1160,360*eo(q/.4),80*eo(q/.4),0,0,6.28);x.fill();x.strokeStyle='#8a5a3a';x.lineWidth=16;x.stroke();
    if(q>.6){x.fillStyle=TEAL;x.beginPath();x.ellipse(540,1166,320*cl((q-.6)/.6),64*cl((q-.6)/.6),0,0,6.28);x.fill()}x.restore();
    if(q<.5){x.fillStyle=`rgba(255,240,200,${(1-q/.5)*.85})`;x.fillRect(0,0,W,H)}dust(540,1120,q,12)}
  tape('एक और कहानी...',500,250,66,cl(lt/.25),{seed:33,fill:'#fff'});
  if(lt>T(25)-.1)chip('☄️ उल्कापिंड से बना गड्ढा?',540,1560,48,(lt-T(25)+.1)/.3,'#ff8c1a','#111',-.02)}
function S8(lt,t){const T=k=>R(k)-R(26);const sky=x.createLinearGradient(0,0,0,600);sky.addColorStop(0,'#7fb3d8');sky.addColorStop(1,'#f3d9b0');x.fillStyle=sky;x.fillRect(0,0,W,600);
  const L=[['#b5502f',600,820],['#8a3a22',820,1060],['#6a4a3a',1060,1500],['#4a3a32',1500,1920]];L.forEach(([c,a,b])=>{x.fillStyle=c;x.fillRect(0,a,W,b-a)});speckC(0,600,W,1320,700,['#e8b08a','#2a1a12','#9a8f80'],5);
  // kund at top + crack channel down to aquifer
  x.fillStyle=TEAL;x.beginPath();x.ellipse(560,610,260,40,0,0,6.28);x.fill();x.strokeStyle='#9a8f80';x.lineWidth=12;x.stroke();
  const fl=cl((lt-T(27)+.2)/1.2);x.save();x.strokeStyle=TEAL2;x.lineCap='round';x.lineWidth=46;x.beginPath();x.moveTo(300,1640);x.bezierCurveTo(420,1400,700,1200,560,650);x.stroke();
  x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=6;x.setLineDash([22,26]);x.lineDashOffset=-t*120;x.beginPath();x.moveTo(300,1640);x.bezierCurveTo(420,1400,700,1200,560,650);x.stroke();x.restore();
  x.fillStyle='#3f7fb0';x.beginPath();x.ellipse(260,1700,330,90,0,0,6.28);x.fill();
  // dissolved gas dots travelling up
  const ga=cl((lt-T(28)+.1)/.4);if(ga>0)for(let i=0;i<26;i++){const ph=(t*.25+hash(i))%1,b=1-ph;const bx=(1-b)**3*560+3*(1-b)**2*b*700+3*(1-b)*b*b*420+b**3*300,by=(1-b)**3*650+3*(1-b)**2*b*1200+3*(1-b)*b*b*1400+b**3*1640;
    x.globalAlpha=ga;x.fillStyle='#e8fffb';x.beginPath();x.arc(bx+(hash(i+9)-.5)*20,by,5,0,6.28);x.fill()}x.globalAlpha=1;
  fig(IMG.sci,880,600,200,lt+.3,{t});
  tape('विज्ञान का अंदाज़ा 🔬',500,240,64,cl(lt/.25),{seed:41,fill:'#fff'});
  if(lt>T(27)-.1)chip('ज़मीन के नीचे का पानी 💧',330,1270,46,(lt-T(27)+.1)/.3,'#fff','#111',0);
  if(lt>T(28)-.1)chip('घुली हुई गैस ●●●',800,1040,46,(lt-T(28)+.1)/.3,'#e8fffb','#111',.03)}
function bottle(cx,cy,s,shake,fz,t){x.save();x.translate(cx+Math.sin(t*40)*10*shake,cy);x.rotate(Math.sin(t*30)*.12*shake);x.scale(s,s);
  x.fillStyle='rgba(120,200,160,.85)';x.strokeStyle='#fbf4e4';x.lineWidth=8;x.beginPath();x.moveTo(-60,160);x.lineTo(-60,-40);x.quadraticCurveTo(-60,-90,-22,-120);x.lineTo(-22,-180);x.lineTo(22,-180);x.lineTo(22,-120);x.quadraticCurveTo(60,-90,60,-40);x.lineTo(60,160);x.closePath();x.stroke();x.fill();
  x.fillStyle='#E23B3B';x.fillRect(-26,-200,52,24);x.fillStyle='#fff';x.font=F(800,40);x.textAlign='center';x.fillText('सोडा',0,40);
  const n=Math.round(30*fz);for(let i=0;i<n;i++){const ph=(t*1.5+hash(i))%1;x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc((hash(i+4)-.5)*90,150-ph*300,3+hash(i)*5,0,6.28);x.fill()}x.restore()}
function S9(lt,t){const T=k=>R(k)-R(29);x.fillStyle='#e9f4f1';x.fillRect(0,0,W,H);dots('rgba(47,143,138,.25)','#eef7f4');
  // water tank cross-section
  x.save();x.fillStyle='#9a8f80';rr(60,560,560,700,30);x.fill();x.fillStyle=TEAL;rr(90,620,500,610,20);x.fill();x.restore();
  const cs=T(29)+.45;clapper(IMG.boyNA,800,1250,270,lt,[cs],'#8a5a3a');clapFx(800,1036,lt-cs,'#fff',.55);
  // shock rings entering water
  const sw=lt-cs;if(sw>0)for(let r=0;r<3;r++){const q=cl(sw*.9-r*.2);if(q<=0||q>=1)continue;x.save();x.beginPath();rr(90,620,500,610,20);x.clip();x.strokeStyle=`rgba(255,255,255,${1-q})`;x.lineWidth=8;x.beginPath();x.arc(620,900,60+q*700,0,6.28);x.stroke();x.restore()}
  // dissolved dots -> bubbles
  const g2=cl((lt-cs-.15)/1.0);x.save();x.beginPath();rr(90,620,500,610,20);x.clip();for(let i=0;i<40;i++){const bx=110+hash(i)*460,by0=640+hash(i+3)*570,r=2.5+g2*(6+hash(i+5)*12),rise=g2*((t*120+hash(i+8)*600)%600);
    let by=by0-rise;if(by<630)by+=590;x.fillStyle='rgba(235,255,252,.85)';x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.arc(bx,by,r,0,6.28);x.fill();if(g2>.3)x.stroke()}x.restore();
  boil(340,640,200,g2,t,6);
  tape('ताली की धमक 👏 → बुलबुले 🫧',540,230,54,cl(lt/.25),{seed:51,fill:'#fff'});
  if(lt>T(31)-.2){bottle(880,560,.72,cl((lt-T(31)+.2)/.3)*cl((T(32)-lt)/.3+1),cl((lt-T(31))/.6),t);chip('हिलाओ = झाग',880,760,42,(lt-T(31))/.3,'#FFD43B','#111',.03)}
  if(lt>T(33)-.1){x.save();x.globalAlpha=cl((lt-T(33)+.1)/.2);slam('थ्योरी ⚠️ अभी साबित नहीं',540,1560,58,lt-T(33)+.1,'#fff',-.03,'#5a1010');x.restore()}}
const OAT=P[34]-.1,OC={c:P[36]-OAT,n:P[37]-OAT,s:P[40]-OAT-.6,e:99,cmt:'जय दलाही गोसाईं 🙏',t1:'ताली वाला कुंड, सुना था?',f1:'#fff',t2:'अगला वीडियो 🔜 🔒',f2:TEAL2,ch:''};
function S10(lt,t){SETN='kund';outroCTA(lt,t,f=>{d3f(99,t,{el:.06,dist:.86,az:-.05+.05*Math.sin(lt*.3),ly:-.4},{over:{woman:{hide:1},boy:{hide:1}},fold:f});
    if(f<=0){const [kx,ky]=kundPos();spots(kx,ky,.75,.6+.4*Math.max(0,Math.sin(lt*2)),t)}
    fg(t,f>0?0:1);fig(IMG.gosai,820,1780,250,lt-.2,{t});fig(IMG.boy,990,1785,170,lt-.35,{t})},OC)}
const SCN=[{at:0,f:S1},{at:P[3]-.1,f:S2,tr:'ripple',d:.4},{at:P[6]-.1,f:S3,tr:'flash',d:.3},{at:P[9]-.15,f:S4,tr:'bubble',d:.5},{at:P[11]-.1,f:S5,tr:'slide',d:.4},
  {at:P[20]-.1,f:S6,tr:'page',d:.5},{at:P[23]-.1,f:S7,tr:'flash',d:.35},{at:P[26]-.1,f:S8,tr:'ripple',d:.45},{at:P[29]-.1,f:S9,tr:'bubble',d:.5},{at:P[34]-.1,f:S10,tr:'ripple',d:.5}];
function events(){
  ev(.02,'boom',.2);HC.forEach(c=>{ev(c,'clap',.5);ev(c+.12,'bubble',.6)});ev(.05,'tape');
  ev(R(3)-.3,'splash',.3);ev(R(3)+.1,'scribble');ev(R(3),'tape');ev(R(5),'stamp',.5);
  ev(R(6)-.2,'pop');ev(R(6),'tape');ev(R(6)+.05,'slap');ev(R(6)+.4,'slap');ev(R(6)+.6,'scribble');ev(R(7)-.1,'clap',.8);ev(R(7)+.1,'bubble',.7);ev(R(8),'scribble');ev(R(8)+.3,'slap');
  ev(R(9)-.5,'bubble',.6);buildEv('kund',R(9)-.15,.95);ev(R(9)+.2,'pop');ev(R(10),'tape');
  ev(R(11)-.4,'whoosh',.4);ev(R(11),'tape');[.4,.6,.8].forEach(d=>ev(R(11)+d,'pop'));ev(R(13),'slap');ev(R(16),'tape');ev(R(17),'pop');ev(R(18),'pop');ev(R(19),'scribble');
  ev(R(20)-.4,'page');ev(R(20),'tape');ev(R(21)+.2,'slap');ev(R(21)+1.8,'clap',.8);ev(R(21)+2.15,'clap',.8);ev(R(21)+2.3,'bubble',.8);ev(R(22)+.1,'stamp',.4);
  ev(R(23)-.3,'flip');ev(R(23),'tape');ev(R(23)+.2,'riser',.5);ev(R(25)-.1,'boom',.6);ev(R(25),'slap');
  ev(R(26)-.4,'splash',.3);ev(R(26),'tape');ev(R(27),'wave',.35);ev(R(27)+.1,'slap');ev(R(28),'fizz',.4);ev(R(28)+.1,'slap');
  ev(R(29)-.6,'bubble',.5);ev(R(29)+.45,'clap',.55);ev(R(29)+.6,'bubble',.9);ev(R(31)-.2,'whoosh',.3);ev(R(31),'fizz',.7);ev(R(31)+.1,'slap');ev(R(33),'stamp',.6);
  outroEv(OAT,OC);
}
