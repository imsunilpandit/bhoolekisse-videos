// Kerala red rain 2001 — recipe "monsoon microscope": green Kerala backwaters + palms under a grey sky, red paper rain,
// calendar flip, night-sky "alien?" claim (crossed out later), lens-iris zoom into spores, orange crust time-lapse,
// spore cloud -> rain cycle, 50-tonne scale. Drip/lens transitions. Characters: village woman with umbrella, schoolboy
// with steel bowl, scientist with microscope, orange spore buddies, UFO cut-out (claim only). All drawn in code.
const ASSETS=[];SETN='ker';
const RAAZ=P[18],OUTRO=P[32];const R=k=>P[k];
KEYW=['लाल','बारिश!','दो','महीने,','दुनिया','दो','हज़ार','एक','केरल','क्यों','पेड़ों','छाल','सब्सक्राइब','जाँच','शैवाल','बीजाणु!','ट्रेंटेपोलिया।','चट्टानों','खंभों','नारंगी','करोड़ों','हवा','बूँदों','पचास','टन','सुना'];
WAVECOLS=['#1f5f4a','#2f7f5a','#7fbf8a','#d8efe0'];
let IMG={};const GB=1340;const RED='#c0262d';
function umbrella(g,x,y,s,col='#1d2a44'){g.save();g.translate(x,y);g.scale(s,s);paper(g,gg=>{gg.beginPath();gg.rect(-4,-10,8,190)},'#3a2a22',{rim:2});
  paper(g,gg=>{gg.beginPath();gg.moveTo(-150,-10);gg.quadraticCurveTo(0,-170,150,-10);for(let i=6;i>=0;i--){const xx=-150+i*50;gg.quadraticCurveTo(xx+25,-30,xx,-10)}gg.closePath()},col,{rim:4,inner:g2=>{g2.strokeStyle='rgba(255,255,255,.25)';g2.lineWidth=3;for(let i=-2;i<=2;i++){g2.beginPath();g2.moveTo(0,-110);g2.lineTo(i*55,-14);g2.stroke()}}});g.restore()}
function palm(g,x,y,h,s=1){g.save();g.translate(x,y);g.scale(s,s);paper(g,gg=>{gg.beginPath();gg.moveTo(-14,0);gg.quadraticCurveTo(-30,-h*.5,10,-h);gg.lineTo(26,-h);gg.quadraticCurveTo(-8,-h*.5,14,0);gg.closePath()},'#8a6a4a',{rim:3});
  for(let i=0;i<7;i++){const a=-2.9+i*.45;paper(g,gg=>{gg.beginPath();gg.moveTo(18,-h);gg.quadraticCurveTo(18+Math.cos(a)*90,-h+Math.sin(a)*90-30,18+Math.cos(a)*170,-h+Math.sin(a)*120+40);gg.quadraticCurveTo(18+Math.cos(a)*80,-h+Math.sin(a)*60,18,-h+8);gg.closePath()},i%2?'#2f7f4a':'#3f9a5a',{rim:3})}g.restore()}
function makeArt(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1150);sk.addColorStop(0,'#5a5f6e');sk.addColorStop(.7,'#9aa3ae');sk.addColorStop(1,'#c9cfd4');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    for(let i=0;i<7;i++)paper(g,gg=>{const cx=hash(i*3)*1080,cy=120+hash(i+5)*420;gg.beginPath();gg.ellipse(cx,cy,190,56,0,0,6.28)},'#7a8090',{rim:4,rimCol:'#b8bec8'});
    g.fillStyle='#4f8f9a';g.fillRect(0,1060,1080,120);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=3;for(let i=0;i<6;i++){g.beginPath();g.moveTo(0,1080+i*16);g.lineTo(1080,1076+i*16);g.stroke()}
    g.fillStyle='#4f9a5a';g.fillRect(0,1170,1080,750);speck(g,1500,['#2f7f4a','#7fbf8a','#3a6f3a'],0,1170,1080,750,2.4,.5,4);fibre(g,1080,1920,700,.05);IMG.bg=c}
  {const [c,g]=mk(1500,420);for(let i=0;i<9;i++)palm(g,80+i*170+hash(i)*40,420,240+hash(i+2)*120,.9);IMG.far=c}
  {const [c,g]=mk(620,520);// Kerala house
    paper(g,gg=>{gg.beginPath();gg.rect(80,260,460,250)},'#f4ead6',{rim:6,inner:g2=>{g2.fillStyle='#7a4a2a';g2.fillRect(80,480,460,30)}});
    paper(g,gg=>{gg.beginPath();gg.rect(260,330,100,180)},'#4a2c1c',{rim:4});[[130],[420]].forEach(([wx])=>paper(g,gg=>{gg.beginPath();gg.rect(wx,320,70,70)},'#3a2a20',{rim:4}));
    paper(g,gg=>{gg.beginPath();gg.moveTo(20,280);gg.lineTo(180,120);gg.lineTo(440,120);gg.lineTo(600,280);gg.closePath()},'#b5502f',{rim:6,inner:g2=>{g2.strokeStyle='rgba(60,20,10,.3)';g2.lineWidth=4;for(let i=0;i<8;i++){g2.beginPath();g2.moveTo(20+i*20,280-i*20);g2.lineTo(600-i*20,280-i*20);g2.stroke()}}});
    paper(g,gg=>{gg.beginPath();gg.moveTo(240,120);gg.lineTo(310,40);gg.lineTo(380,120);gg.closePath()},'#9a4428',{rim:4});IMG.house=c}
  IMG.woman=person({skin:'#9c6a44',top:'#2f7f4a',dhoti:'#f7f1e3',sash:'#d9b45a',trim:'#d9b45a',crown:'hair',hair:'#1d1a24',eyes:'open',armL:'down',armR:'up',necklace:false,
    back:g=>{paper(g,gg=>{gg.beginPath();gg.arc(210,100,40,0,6.28)},'#1d1a24',{rim:4})},itemR:(g,x,y)=>umbrella(g,x+6,y+4,1.05)});
  IMG.boy=person({skin:'#a8704a',top:'#f4f6fa',dhoti:'#2e4f8a',sash:'#2e4f8a',crown:'hair',hair:'#1d1a24',eyes:'open',armL:'up',armR:'up',anklet:false,earrings:false,
    itemL:(g,x,y)=>{paper(g,gg=>{gg.beginPath();gg.ellipse(x+110,y-6,70,22,0,0,3.14);gg.closePath()},'#c9ccd6',{rim:3,inner:g2=>{g2.fillStyle=RED;g2.beginPath();g2.ellipse(x+110,y-2,58,10,0,0,6.28);g2.fill()}})}});
  IMG.sci=person({skin:'#b27a52',top:'#fbfbfb',dhoti:'#3a4a5a',sash:'#fbfbfb',crown:'hair',hair:'#2a2230',eyes:'open',armL:'down',armR:'down',anklet:false,earrings:false,
    front:g=>{g.save();g.strokeStyle='#14223a';g.lineWidth=5;[[180],[240]].forEach(([ex])=>{g.beginPath();g.arc(ex,182,22,0,6.28);g.stroke()});g.beginPath();g.moveTo(202,182);g.lineTo(218,182);g.stroke();g.restore()}});
  {const [c,g]=mk(260,180);paper(g,gg=>{gg.beginPath();gg.ellipse(130,110,120,34,0,0,6.28)},'#9aa3ae',{rim:4,inner:g2=>{g2.fillStyle='#ffe066';for(let i=0;i<5;i++){g2.beginPath();g2.arc(40+i*45,112,8,0,6.28);g2.fill()}}});
    paper(g,gg=>{gg.beginPath();gg.ellipse(130,80,60,46,0,3.14,6.28);gg.closePath()},'#bfe3ef',{rim:4});IMG.ufo=c}
}
function setup(){makeArt();D3.addSet('ker',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[
  {k:'far',img:IMG.far,w:1500,x:540,by:1090,z:-2.8,cols:6,t0:0,snap:false},
  {k:'house',img:IMG.house,mode:'band',bands:4,w:560,x:560,by:GB,z:-1.4,cols:6,t0:.25,step:.22},
  {k:'woman',img:IMG.woman,mode:'card',w:300,x:360,by:GB,z:.8,anim:'pop',t0:1.0},
  {k:'boy',img:IMG.boy,mode:'card',w:220,x:700,by:GB,z:1.1,anim:'pop',t0:1.2}]});}
// ---------- helpers ----------
function fig(im,cx,feet,w,l,o={}){if(l<=0)return;const p=back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet+(o.bob?Math.sin((o.t||0)*o.bob)*5:0));x.scale(p*(o.flip?-1:1),p);x.globalAlpha=cl(l/.1)*(o.a??1);
  x.fillStyle='rgba(20,40,30,.28)';x.beginPath();x.ellipse(0,0,w*.42,w*.07,0,0,6.28);x.fill();x.shadowColor='rgba(0,0,0,.28)';x.shadowBlur=16;x.shadowOffsetY=8;x.drawImage(im,-w/2,-h,w,h);x.restore()}
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03,sh='#5a0f12'){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle=sh;x.fillText(txt,9,9);x.lineJoin='round';x.strokeStyle=sh;x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
function rain(t,a,col=RED,n=80,y0=0,y1=H){if(a<=0)return;x.save();x.globalAlpha=a;for(let i=0;i<n;i++){const px=(hash(i)*W+t*80)%W,py=y0+(hash(i+3)*(y1-y0)+t*1000)%(y1-y0);x.fillStyle=col;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+7,py+18,px,py+24);x.quadraticCurveTo(px-7,py+18,px,py);x.fill();
  x.strokeStyle=col;x.lineWidth=3;x.globalAlpha=a*.5;x.beginPath();x.moveTo(px+4,py-40);x.lineTo(px,py-4);x.stroke();x.globalAlpha=a}x.restore()}
function puddles(a){if(a<=0)return;x.save();x.globalAlpha=a*.75;x.fillStyle=RED;[[220,1560,140],[640,1620,180],[900,1520,110]].forEach(([px,py,r])=>{x.beginPath();x.ellipse(px,py,r,r*.22,0,0,6.28);x.fill()});x.restore()}
function lensT(A,B,p){A();const r=eio(p)*1400;x.save();x.beginPath();x.arc(540,900,r,0,6.28);x.clip();B();x.restore();x.save();x.strokeStyle='#1d2a44';x.lineWidth=40;x.beginPath();x.arc(540,900,r,0,6.28);x.stroke();x.strokeStyle='#9aa3ae';x.lineWidth=12;x.stroke();x.restore()}
function dripT(A,B,p){A();const e=eio(p);x.save();x.beginPath();x.moveTo(0,0);for(let i=0;i<=24;i++){const px=i/24*W;x.lineTo(px,(H+300)*e*(0.75+.35*hash(i*7))-120)}x.lineTo(W,0);x.closePath();x.clip();B();x.restore()}
const TR0=TR;TR=function(k,A,B,p,t){if(k==='lens')return lensT(A,B,p);if(k==='drip')return dripT(A,B,p);return TR0(k,A,B,p,t)};
function spore(cx,cy,r,t,i=0,face=true){x.save();x.translate(cx,cy+Math.sin(t*3+i)*4);x.fillStyle='#e0632e';x.strokeStyle='#fbe7c3';x.lineWidth=r*.18;x.beginPath();x.arc(0,0,r,0,6.28);x.fill();x.stroke();
  x.fillStyle='#c0262d';x.beginPath();x.arc(-r*.3,-r*.25,r*.35,0,6.28);x.fill();if(face&&r>18){x.fillStyle='#fff';[[-.35],[.35]].forEach(([d])=>{x.beginPath();x.arc(d*r,-r*.05,r*.17,0,6.28);x.fill()});x.fillStyle='#14223a';[[-.35],[.35]].forEach(([d])=>{x.beginPath();x.arc(d*r,-r*.02,r*.08,0,6.28);x.fill()});
    x.strokeStyle='#14223a';x.lineWidth=r*.07;x.beginPath();x.arc(0,r*.2,r*.25,.4,2.7);x.stroke()}x.restore()}
function crossOut(cx,cy,w,p){if(p<=0)return;x.save();x.strokeStyle='#E23B3B';x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(cx-w,cy-w*.6);x.lineTo(cx-w+2*w*eo(p),cy-w*.6+1.2*w*eo(p));x.stroke();if(p>.5){const q=eo((p-.5)*2);x.beginPath();x.moveTo(cx+w,cy-w*.6);x.lineTo(cx+w-2*w*q,cy-w*.6+1.2*w*q);x.stroke()}x.restore()}
// ---------- scenes ----------
function S1(lt,t){SETN='ker';const k=eio(lt/3);d3f(99,t,{el:.07,dist:.82-.06*k,az:-.08+.08*k,ly:.5},{});rain(t,1);puddles(1);
  tape('खून जैसी लाल बारिश!',490,250,74,cl(lt/.25+.6),{seed:3,fill:'#fff',ink:RED})}
function S2(lt,t){const T=k=>R(k)-R(2);x.fillStyle='#e9e2d4';x.fillRect(0,0,W,H);dots('rgba(192,38,45,.22)','#f4efe6');rain(t,.5,RED,40);
  const pages=['25 जुलाई','5 अगस्त','20 अगस्त','5 सितंबर','23 सितंबर'];const k=Math.min(4,Math.floor(cl((lt-T(3)+.2)/1.8)*5));
  x.save();x.translate(540,860);x.rotate(-.03);x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=24;x.shadowOffsetY=12;x.fillStyle='#fff';rr(-300,-300,600,600,30);x.fill();x.shadowColor='transparent';x.fillStyle=RED;rr(-300,-300,600,150,30);x.fill();x.fillRect(-300,-190,600,40);
  x.fillStyle='#fff';x.font=F(800,64);x.textAlign='center';x.textBaseline='middle';x.fillText('2001',0,-225);x.fillStyle='#111';x.font=F(800,96);x.fillText(pages[k],0,40);x.font=F(800,40);x.fillStyle='#777';x.fillText('🌧️ लाल बारिश',0,170);x.restore();
  tape('एक दिन नहीं...',480,250,70,cl(lt/.25),{seed:5,fill:'#fff'});
  if(lt>T(3)-.1)chip('पूरे 2 महीने!',540,1280,60,(lt-T(3)+.1)/.3,RED,'#fff',-.03);
  if(lt>T(4)-.1)chip('रुक-रुक कर ⏸️',760,470,46,(lt-T(4)+.1)/.3,'#fff','#111',.04)}
function stars(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#141a3a');g.addColorStop(1,'#3a3f6a');x.fillStyle=g;x.fillRect(0,0,W,H);for(let i=0;i<60;i++){const tw=.5+.5*Math.sin(t*3+i);x.globalAlpha=tw;x.fillStyle='#fff';x.beginPath();x.arc(hash(i)*W,hash(i+2)*H*.8,1.5+tw*2,0,6.28);x.fill()}x.globalAlpha=1}
function S3(lt,t){const T=k=>R(k)-R(5);stars(t);const ux=540+Math.sin(lt*1.5)*120,uy=700+Math.sin(lt*2.3)*30;
  if(lt>.2){x.save();x.globalAlpha=.25;x.fillStyle='#bfe3ef';x.beginPath();x.moveTo(ux-60,uy+40);x.lineTo(ux+60,uy+40);x.lineTo(ux+200,1300);x.lineTo(ux-200,1300);x.closePath();x.fill();x.restore();img(IMG.ufo,ux,uy,320*back((lt-.2)/.4))}
  for(let i=0;i<8;i++){const ph=((lt*.5+i/8)%1);spore(ux-150+hash(i)*300,uy+80+ph*500,10,t,i,false)}
  x.fillStyle='#2f5f3a';x.fillRect(0,1300,W,H-1300);fig(IMG.boy,800,1500,220,lt+.3,{});
  tape('कुछ लोगों का दावा...',480,250,66,cl(lt/.25),{seed:7,fill:'#fff'});
  if(lt>T(7)-.1)chip('👽 दूसरी दुनिया से?!',480,430,56,(lt-T(7)+.1)/.3,'#7fe08a','#111',-.03)}
function keralaMap(lt){x.fillStyle='#bfe3ef';x.fillRect(0,0,W,H);x.save();x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=3;for(let j=0;j<14;j++){x.beginPath();for(let i=0;i<=20;i++)x.lineTo(i*60,180+j*110+Math.sin(i+j)*8);x.stroke()}x.restore();
  const pts=[[420,330],[520,300],[640,600],[760,1000],[830,1360],[760,1620],[690,1600],[600,1250],[480,850],[400,520]];x.save();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=16;x.fillStyle='#7fbf8a';x.strokeStyle='#fbf4e4';x.lineWidth=8;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.stroke();x.fill();x.restore();
  x.fillStyle='#e8dcc0';x.beginPath();x.moveTo(520,300);x.lineTo(1080,250);x.lineTo(1080,1700);x.lineTo(830,1360);x.lineTo(760,1000);x.lineTo(640,600);x.closePath();x.fill();
  chip('अरब सागर',230,1150,40,1,'#1d3a5a','#fff',0);chip('केरल',600,820,46,1,'#fff','#2f7f4a',0)}
function pin(px,py,l,label,lx){if(l<=0)return;const p=back(l/.35);x.save();x.translate(px,py);x.scale(p,p);x.fillStyle=RED;x.beginPath();x.arc(0,-50,26,0,6.28);x.fill();x.beginPath();x.moveTo(-20,-36);x.lineTo(0,0);x.lineTo(20,-36);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(0,-50,10,0,6.28);x.fill();x.restore();chip(label,lx,py-50,42,l/.3,'#fff','#111',0)}
function S4(lt,t){const T=k=>R(k)-R(8);keralaMap(lt);rain(t,.6,RED,50);
  slam('सन 2001',540,280,104,lt-T(9)+.1,'#fff',-.03);
  pin(700,1200,lt-T(10)+.1,'कोट्टयम',880);pin(760,1080,lt-T(10)-.3,'इडुक्की',930);
  if(lt>T(10)+.6)chip('25 जुलाई – 23 सितंबर',480,1500,46,(lt-T(10)-.6)/.3,RED,'#fff',-.02)}
function S5(lt,t){const T=k=>R(k)-R(11);dots('rgba(192,38,45,.35)','#fbf3ef');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#9aa3ae');g.addColorStop(1,'#4f9a5a');x.fillStyle=g;x.fillRect(x0,y0,w,h);rain(t,1,RED,30,y0,y0+h);x.drawImage(IMG.boy,x0+60,y0+h-560,w-120,(w-120)*640/420)},330,880,54,560);
  tape('बारिश लाल क्यों? 🤔',480,215,66,cl(lt/.3),{seed:21});
  qmarks(lt,[[720,470,.2],[960,560,-.25],[975,800,.1]]);
  if(lt>T(13)-.1)chip('जवाब: पेड़ों की छाल पर 🌳',480,1290,44,(lt-T(13)+.1)/.3,'#FFD43B','#111',-.02);
  const a=T(15)-.3,b=T(18)+.1;if(lt>a&&lt<b){x.save();x.globalAlpha=cl((b-lt)/.2);subCTA(lt-a,470,1180);x.restore()}
  if(lt>T(15)-.1&&lt<T(16))tape('अंदाज़ा कमेंट करो ✍️',700,1060,44,cl((lt-T(15)+.1)/.3),{fill:'#fff',seed:23,rot:.03})}
function scope(cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#2a3240';rr(-120,-20,240,40,10);x.fill();x.fillRect(-20,-300,40,290);x.save();x.translate(0,-300);x.rotate(-.35);x.fillStyle='#3a4458';rr(-30,-200,60,220,14);x.fill();x.fillStyle='#9aa3ae';rr(-36,-220,72,30,8);x.fill();x.restore();
  x.fillStyle='#4a5468';rr(-90,-140,180,24,6);x.fill();x.restore()}
function S6(lt,t){const T=k=>R(k)-R(18);x.fillStyle='#eef3f6';x.fillRect(0,0,W,H);dots('rgba(31,95,74,.2)','#eef3f6');
  scope(260,1330,1.3);fig(IMG.sci,860,1340,250,lt+.3,{});
  const z=lt-T(20)+.2;if(z>0){const r=eo(z/.6)*290;x.save();x.beginPath();x.arc(600,620,r,0,6.28);x.clip();x.fillStyle='#fde8d8';x.fillRect(0,0,W,H);for(let i=0;i<26;i++){const a=hash(i)*6.28,d=hash(i+4)*280;spore(600+Math.cos(a)*d*.85,620+Math.sin(a)*d*.85,14+hash(i+9)*26,t,i,i%5===0)}x.restore();
    x.save();x.strokeStyle='#1d2a44';x.lineWidth=26;x.beginPath();x.arc(600,620,r,0,6.28);x.stroke();x.restore()}
  tape('सरकारी जाँच 🔬',480,250,70,cl(lt/.25),{seed:31,fill:'#fff'});
  if(lt>T(20))chip('शैवाल के बीजाणु (spores)',540,1540,46,(lt-T(20))/.3,'#e0632e','#fff',-.02);
  if(lt>T(22)-.1)slam('ट्रेंटेपोलिया',540,1030,90,lt-T(22)+.1,'#ffb36b')}
function crust(cx,cy,w,h,p,t){if(p<=0)return;x.save();for(let i=0;i<Math.floor(40*p);i++){x.fillStyle=i%3?'#e0632e':'#f2a03d';x.globalAlpha=.85;x.beginPath();x.arc(cx+(hash(i)-.5)*w,cy+(hash(i+5)-.5)*h,6+hash(i+2)*12,0,6.28);x.fill()}x.restore()}
function S7(lt,t){const T=k=>R(k)-R(23);x.fillStyle='#d8efe0';x.fillRect(0,0,W,H);x.fillStyle='#4f9a5a';x.fillRect(0,1300,W,H-1300);
  // tree
  x.fillStyle='#7a5a3e';x.fillRect(150,600,140,700);x.fillStyle='#3f8f5a';x.beginPath();x.arc(220,560,190,0,6.28);x.fill();crust(220,950,120,600,cl((lt-T(24)+.1)/1.6),t);
  // rock
  x.fillStyle='#9a958e';x.beginPath();x.ellipse(560,1260,150,90,0,3.14,6.28);x.closePath();x.fill();crust(560,1220,240,70,cl((lt-T(25)+.1)/1.4),t);
  // lamp post
  x.fillStyle='#5a6270';x.fillRect(850,520,34,780);x.fillRect(850,520,120,24);x.fillStyle='#ffe9a0';x.beginPath();x.arc(960,560,26,0,6.28);x.fill();crust(866,1000,30,500,cl((lt-T(25)-.5)/1.4),t);
  tape('ये शैवाल उगता है...',480,250,66,cl(lt/.25),{seed:41,fill:'#fff'});
  if(lt>T(24)-.1)chip('🌳 पेड़',220,1400,46,(lt-T(24)+.1)/.3,'#fff','#111',0);
  if(lt>T(25)-.1)chip('🪨 चट्टान',560,1520,46,(lt-T(25)+.1)/.3,'#fff','#111',0);
  if(lt>T(25)+.4)chip('💡 खंभा',870,1400,46,(lt-T(25)-.4)/.3,'#fff','#111',0);
  if(lt>T(26)-.1)chip('नारंगी परत 🟠',540,430,54,(lt-T(26)+.1)/.3,'#e0632e','#fff',-.03);
  for(let i=0;i<3;i++)if(lt>T(24)+i*.4)spore(220+i*30,800+i*120,26,t,i)}
function S8(lt,t){const T=k=>R(k)-R(27);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7a8090');g.addColorStop(1,'#d8efe0');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#4f9a5a';x.fillRect(0,1420,W,H-1420);
  for(let i=0;i<5;i++){x.fillStyle='#5a3e2a';x.fillRect(80+i*220,1100,40,320);x.fillStyle='#3f8f5a';x.beginPath();x.arc(100+i*220,1080,90,0,6.28);x.fill();crust(100+i*220,1260,40,200,1,t)}
  const up=cl(lt/2.0);for(let i=0;i<36;i++){const ph=(lt*.45+hash(i))%1;spore(hash(i+1)*W,1250-ph*1000*up,6+hash(i)*6,t,i,false)}
  const cl2=cl((lt-1.2)/.8);if(cl2>0){x.save();x.globalAlpha=cl2;for(let i=0;i<5;i++){x.fillStyle=i%2?'#8a5a5a':'#9a6a6a';x.beginPath();x.ellipse(140+i*200,260,190,80,0,0,6.28);x.fill()}x.restore()}
  rain(t,cl((lt-T(28)+.2)/.4),RED,70,320,1420);
  tape('करोड़ों बीजाणु हवा में ⬆️',480,560,58,cl(lt/.25),{seed:51,fill:'#fff'});
  if(lt>T(28)-.1)chip('☁️ + 🌧️ = लाल बूँदें',540,1560,50,(lt-T(28)+.1)/.3,RED,'#fff',.03)}
function S9(lt,t){const T=k=>R(k)-R(30);dots('rgba(192,38,45,.3)','#fbf3ef');const n=Math.round(50*eo(cl((lt-T(31)+.1)/1.4)));
  x.save();x.translate(540,1100);x.fillStyle='#5a6270';x.fillRect(-20,-300,40,300);x.fillRect(-260,-10,520,40);x.fillStyle='#9aa3ae';rr(-300,-320,600,40,12);x.fill();
  x.fillStyle=RED;for(let i=0;i<Math.min(60,n*1.2);i++){x.beginPath();x.arc(-230+(i%12)*42,-340-Math.floor(i/12)*36,16,0,6.28);x.fill()}x.restore();
  slam(n+' टन',540,520,150,lt-T(31)+.2,'#fff');
  tape('अंदाज़ा है...',480,250,66,cl(lt/.25),{seed:61,fill:'#fff'});
  chip('👽 दूसरी दुनिया',420,1290,48,(lt-T(31)-.6)/.3,'#7fe08a','#111',-.02,cl((lt-T(31)-1.0)/.4));if(lt>T(31)+1.3)slam('✗ नहीं!',820,1290,70,lt-T(31)-1.3,'#fff')}
const OAT=P[32]-.1,OC={c:P[34]-OAT,n:P[35]-OAT,s:P[37]-OAT-.5,e:99,cmt:'लाल बारिश 🌧️',t1:'ये किस्सा सुना था?',f1:'#fff',t2:'अगला रहस्य 🔒',f2:'#e0632e',ch:''};
function S10(lt,t){SETN='ker';outroCTA(lt,t,f=>{d3f(99,t,{el:.06,dist:.88,az:-.06+.05*Math.sin(lt*.3),ly:.45},{over:{woman:{hide:1},boy:{hide:1}},fold:f});rain(t,.45,RED,40);
    fig(IMG.woman,790,1770,250,lt-.2,{t});fig(IMG.boy,960,1775,170,lt-.35,{t})},OC)}
const SCN=[{at:0,f:S1},{at:P[2]-.1,f:S2,tr:'drip',d:.45},{at:P[5]-.1,f:S3,tr:'flash',d:.35},{at:P[8]-.1,f:S4,tr:'drip',d:.5},{at:P[11]-.1,f:S5,tr:'slide',d:.45},
  {at:P[18]-.1,f:S6,tr:'lens',d:.55},{at:P[23]-.1,f:S7,tr:'drip',d:.5},{at:P[27]-.1,f:S8,tr:'blinds',d:.45},{at:P[30]-.1,f:S9,tr:'lens',d:.45},{at:P[32]-.1,f:S10,tr:'drip',d:.55}];
function events(){
  ev(.02,'boom',.25);ev(.05,'tape');ev(.2,'rumble',.3);ev(R(1),'splash',.4);
  ev(R(2)-.3,'page');ev(R(2),'tape');for(let i=0;i<5;i++)ev(R(3)-.2+i*.36,'flip',.5);ev(R(3),'slap');ev(R(4),'slap');
  ev(R(5)-.3,'whoosh',.4);ev(R(5),'tape');ev(R(5)+.3,'riser',.4);ev(R(7),'stamp',.6);
  ev(R(8)-.4,'page');ev(R(9),'stamp',.6);ev(R(10),'pop');ev(R(10)+.4,'pop');ev(R(10)+.6,'slap');
  ev(R(11)-.4,'whoosh',.4);ev(R(11),'tape');[.4,.6,.8].forEach(d=>ev(R(11)+d,'pop'));ev(R(13),'slap');ev(R(15)-.3,'pop');ev(R(15)+.2,'click');ev(R(17),'bell',.6);
  ev(R(18)-.4,'whoosh',.4);ev(R(18),'tape');ev(R(20)-.2,'click');ev(R(20),'sparkle',.5);ev(R(20)+.1,'slap');ev(R(22),'stamp',.6);
  ev(R(23)-.4,'splash',.3);ev(R(23),'tape');ev(R(24),'pop');ev(R(25),'pop');ev(R(25)+.4,'pop');ev(R(26),'slap');ev(R(26)+.2,'scribble');
  ev(R(27)-.3,'flip');ev(R(27),'tape');ev(R(27)+.3,'riser',.4);ev(R(28),'rumble',.4);ev(R(28)+.1,'slap');
  ev(R(30)-.4,'whoosh',.4);ev(R(30),'tape');for(let i=0;i<8;i++)ev(R(31)+i*.15,'tick',.4);ev(R(31)+1.3,'stamp',.6);ev(R(31)+1.0,'scribble');
  outroEv(OAT,OC);
}
