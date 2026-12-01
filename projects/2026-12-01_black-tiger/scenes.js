// Similipal black tigers — recipe "camera-trap night vision": green-tint trap frames + own timestamp, white flash pops, 395-dot DNA grid,
// paper DNA helix with one flipped letter, live stripe-widening morph, isolated-forest island map. Characters: black (pseudo-melanistic) tiger,
// orange tigress + cubs (one dark), scientist, forest guard. Never a fully black silhouette: dark stripes keep orange gaps, face and rim visible.
const ASSETS=[];SETN='forest';
const RAAZ=P[18],OUTRO=P[36];const R=k=>P[k];
KEYW=['काले','बाघ','दूसरे','नहीं।','तीन','पचानवे','डीएनए','एक','निशान','ओडिशा','सिमलीपाल','क्यों?','धारियों','जीन!','टैकपेप','बदलाव','चौड़ा','जुड़','पूरे','फैल','कटे','परिवार','पीढ़ी','तीसरा','बाघ"','सब्सक्राइब'];
WAVECOLS=['#0f3a2e','#1f5a3e','#7fbf6a','#d8f0c0'];
let IMG={};const GB=1330;
function pp(g,path,fill,rim=5,rimCol='#fbf4e4'){g.save();g.lineJoin='round';path(g);g.lineWidth=rim*2;g.strokeStyle=rimCol;g.stroke();path(g);g.fillStyle=fill;g.fill();path(g);g.lineWidth=2;g.strokeStyle='rgba(30,20,10,.35)';g.stroke();g.restore()}
// side-view tiger, facing right, feet at y=0, ~700 wide at s=1. sw = stripe width (10 normal .. 44 pseudo-melanistic)
function tiger(g,cx,cy,s,sw,o={}){const ph=o.ph||0;g.save();g.translate(cx,cy);g.scale(s*(o.dir||1),s);
  const orange='#e8892e',dark='#2b1f1b';const legs=[[-190,0],[-120,1],[120,1],[190,0]];
  const leg=(lx,k)=>{const sw2=Math.sin(ph+k*3.14)*14;pp(g,gg=>{gg.beginPath();gg.moveTo(lx-26,-150);gg.lineTo(lx-22+sw2,-14);gg.quadraticCurveTo(lx+sw2,4,lx+30+sw2,-8);gg.lineTo(lx+26,-150);gg.closePath()},orange,4);
    g.save();g.beginPath();g.rect(lx-30,-150,64,150);g.clip();g.fillStyle=dark;for(let i=0;i<3;i++){g.fillRect(lx-30,-120+i*36,64,Math.min(26,sw*.45))}g.restore();g.fillStyle='#fbf4e4';g.beginPath();g.ellipse(lx+6+sw2,-6,26,9,0,0,6.28);g.fill()};
  leg(-120,1);leg(190,0);
  // tail
  g.save();g.lineCap='round';g.strokeStyle='#fbf4e4';g.lineWidth=34;g.beginPath();g.moveTo(-230,-200);g.quadraticCurveTo(-330,-200+Math.sin(ph*.5)*20,-320,-320);g.stroke();g.strokeStyle=orange;g.lineWidth=24;g.stroke();
  g.setLineDash([sw*.6+4,22]);g.strokeStyle=dark;g.stroke();g.setLineDash([]);g.restore();
  // body
  const body=gg=>{gg.beginPath();gg.ellipse(0,-200,250,92,0,0,6.28)};pp(g,body,orange,6);
  g.save();body(g);g.clip();g.fillStyle='#fbefdc';g.beginPath();g.ellipse(0,-130,220,40,0,0,6.28);g.fill();
  g.fillStyle=dark;for(let i=-9;i<=9;i++){const bx=i*30;g.beginPath();g.moveTo(bx-sw/2,-300);g.quadraticCurveTo(bx+12-sw/2,-220,bx-6-sw/4,-140);g.lineTo(bx-6+sw/4,-140);g.quadraticCurveTo(bx+12+sw/2,-220,bx+sw/2,-300);g.closePath();g.fill()}
  if(sw>30){g.globalAlpha=.85;g.fillRect(-260,-300,520,60*(sw-30)/14)}g.restore();
  leg(-190,0);leg(120,1);
  // head
  g.save();g.translate(250,-250);g.rotate(o.headRot||0);
  pp(g,gg=>{gg.beginPath();gg.arc(-30,-70,26,0,6.28);gg.arc(40,-72,26,0,6.28)},orange,4);g.fillStyle='#fbefdc';[[-30,-70],[40,-72]].forEach(([a,b])=>{g.beginPath();g.arc(a,b,12,0,6.28);g.fill()});
  pp(g,gg=>{gg.beginPath();gg.ellipse(0,0,92,82,0,0,6.28)},orange,6);
  g.save();g.beginPath();g.ellipse(0,0,92,82,0,0,6.28);g.clip();g.fillStyle=dark;[[-60,-40,-.4],[60,-40,.4],[-75,10,-.2],[75,10,.2],[0,-70,0]].forEach(([a,b,r])=>{g.save();g.translate(a,b);g.rotate(r);g.fillRect(-sw*.25-4,-28,sw*.5+8,56);g.restore()});
    if(sw>30){g.globalAlpha=.6;g.fillRect(-100,-90,200,40)}g.restore();
  g.fillStyle='#fbf4e4';g.beginPath();g.ellipse(26,30,56,40,0,0,6.28);g.fill();
  [[-6,-14],[46,-14]].forEach(([ex,ey])=>{g.fillStyle='#f5c542';g.beginPath();g.ellipse(ex,ey,15,12,0,0,6.28);g.fill();g.fillStyle='#1a1410';g.beginPath();g.ellipse(ex+3,ey,5,10,0,0,6.28);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(ex+5,ey-4,2.5,0,6.28);g.fill()});
  g.fillStyle='#d8707a';g.beginPath();g.moveTo(52,14);g.lineTo(76,14);g.lineTo(64,30);g.closePath();g.fill();g.strokeStyle='#3a2a20';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(64,30);g.lineTo(64,42);g.moveTo(64,42);g.quadraticCurveTo(52,54,40,46);g.moveTo(64,42);g.quadraticCurveTo(76,54,86,46);g.stroke();
  g.strokeStyle='rgba(60,40,30,.6)';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(84,30+i*7);g.lineTo(126,24+i*10);g.stroke()}
  g.restore();g.restore()}
function tigerHead(cx,cy,r,dark,p=1){if(p<=0)return;x.save();x.translate(cx,cy);x.scale(back(p)*r/90,back(p)*r/90);tigerFace(x,dark);x.restore()}
function tigerFace(g,dk){const orange='#e8892e',sw=dk?44:10,d='#2b1f1b';pp(g,gg=>{gg.beginPath();gg.arc(-56,-62,22,0,6.28);gg.arc(56,-62,22,0,6.28)},orange,4);
  pp(g,gg=>{gg.beginPath();gg.ellipse(0,0,84,76,0,0,6.28)},orange,5);g.save();g.beginPath();g.ellipse(0,0,84,76,0,0,6.28);g.clip();g.fillStyle=d;[[-56,-36,-.4],[56,-36,.4],[-70,8,-.2],[70,8,.2],[0,-64,0]].forEach(([a,b,r])=>{g.save();g.translate(a,b);g.rotate(r);g.fillRect(-sw*.25-4,-26,sw*.5+8,52);g.restore()});if(dk){g.globalAlpha=.6;g.fillRect(-90,-80,180,34)}g.restore();
  g.fillStyle='#fbf4e4';g.beginPath();g.ellipse(0,28,50,34,0,0,6.28);g.fill();[[-30,-12],[30,-12]].forEach(([ex,ey])=>{g.fillStyle='#f5c542';g.beginPath();g.ellipse(ex,ey,13,11,0,0,6.28);g.fill();g.fillStyle='#1a1410';g.beginPath();g.ellipse(ex,ey,4.5,9,0,0,6.28);g.fill()});
  g.fillStyle='#d8707a';g.beginPath();g.moveTo(-12,12);g.lineTo(12,12);g.lineTo(0,26);g.closePath();g.fill();g.strokeStyle='#3a2a20';g.lineWidth=4;g.beginPath();g.moveTo(0,26);g.lineTo(0,36);g.quadraticCurveTo(-12,46,-22,40);g.moveTo(0,36);g.quadraticCurveTo(12,46,22,40);g.stroke()}
function makeArt(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1150);sk.addColorStop(0,'#16324a');sk.addColorStop(.7,'#2a5a5a');sk.addColorStop(1,'#4f7f5a');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    for(let i=0;i<110;i++){g.globalAlpha=.3+.6*hash(i*3);g.fillStyle='#fff6d8';g.beginPath();g.arc(hash(i)*1080,hash(i+9)*800,1+hash(i+4)*2,0,6.28);g.fill()}g.globalAlpha=1;
    paper(g,gg=>{gg.beginPath();gg.arc(260,300,70,0,6.28)},'#fff3c4',{rim:6,rimCol:'#fffbe8'});
    const gd=g.createLinearGradient(0,1150,0,1920);gd.addColorStop(0,'#4a6a34');gd.addColorStop(1,'#33502a');g.fillStyle=gd;g.fillRect(0,1150,1080,770);speck(g,2200,['#6f9a48','#26401c','#a8b86a'],0,1150,1080,770,2.5,.45,6);fibre(g,1080,1920,1000,.05);IMG.bg=c}
  {const [c,g]=mk(1500,560);for(let i=0;i<22;i++){const tx=i*72+hash(i)*30,th=300+hash(i+3)*200;paper(g,gg=>{gg.beginPath();gg.rect(tx-10,560-th*.55,20,th*.55)},'#3e5a46',{rim:3,rimCol:'#7f9f8a'});
      paper(g,gg=>{gg.beginPath();gg.ellipse(tx,560-th*.6,60+hash(i)*30,th*.32,0,0,6.28)},['#2f5a46','#3a6a50','#2a4f3e'][i%3],{rim:3,rimCol:'#7f9f8a'})}IMG.far=c}
  IMG.sal=treeArt({w:460,h:980,bark:'#5e4630'});
  {const [c,g]=mk(760,520);tiger(g,380,500,.95,44,{});IMG.btiger=c}
  {const [c,g]=mk(760,520);tiger(g,380,500,.95,10,{});IMG.otiger=c}
  {const [c,g]=mk(300,520);pp(g,gg=>{gg.beginPath();gg.rect(136,140,28,380)},'#7a5a3a',4);pp(g,gg=>{gg.beginPath();rrG(gg,90,150,120,90,14)},'#5f7a4a',4);g.fillStyle='#22302a';g.beginPath();g.arc(150,196,24,0,6.28);g.fill();g.fillStyle='#9fd0ff';g.beginPath();g.arc(150,196,12,0,6.28);g.fill();g.fillStyle='#e23b3b';g.beginPath();g.arc(194,166,7,0,6.28);g.fill();IMG.trap=c}
  IMG.guard=person({skin:'#b9784a',top:'#5f6f3a',dhoti:'#5f6f3a',sash:'#3a2a1a',legs:'#4a5a2e',feet:'#3a2a1a',crown:'turban',crownCol:'#6f7f45',moustache:true,eyes:'open',armR:'down',anklet:false,earrings:false,
    front:g=>{g.save();g.strokeStyle='#7a2e2e';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(210,228,11,.4,2.74);g.stroke();g.restore()}});
  IMG.sci=person({skin:'#d9a074',top:'#f4f6f8',dhoti:'#3a4a6a',sash:'#f4f6f8',legs:'#3a4a6a',feet:'#2a2a3a',crown:'hair',hair:'#2a1d24',eyes:'happy',armR:'up',anklet:false,earrings:false,
    itemR:(g,x,y)=>{pp(g,gg=>{gg.beginPath();rrG(gg,x-10,y-60,20,70,8)},'#bfe6ff',3);g.fillStyle='#e23b3b';g.fillRect(x-10,y-20,20,30)},front:g=>{g.strokeStyle='#14223a';g.lineWidth=4;[[180,182],[240,182]].forEach(([a,b])=>{g.beginPath();g.arc(a,b,20,0,6.28);g.stroke()});g.beginPath();g.moveTo(200,182);g.lineTo(220,182);g.stroke()}});
  {const [c,g]=mk(1500,240);for(let i=0;i<40;i++){const px=i*38+hash(i)*20;pp(g,gg=>{gg.beginPath();gg.moveTo(px-20,240);gg.quadraticCurveTo(px-6,80+hash(i)*60,px+8,20+hash(i+5)*60);gg.quadraticCurveTo(px+4,140,px+20,240);gg.closePath()},['#3f6f3a','#4f8a45','#2f5a30'][i%3],3)}IMG.grass=c}
}
function setup(){makeArt();D3.addSet('forest',{bg:IMG.bg,floorY:1480,groundBy:GB,layers:[
  {k:'far',img:IMG.far,w:1500,x:540,by:1180,z:-2.6,cols:6,t0:0,snap:false},
  {k:'sal1',img:IMG.sal,mode:'card',w:470,x:170,by:GB,z:-1.0,t0:.2},
  {k:'sal2',img:IMG.sal,mode:'card',w:420,x:900,by:GB,z:-1.4,t0:.3},
  {k:'trap',img:IMG.trap,mode:'card',w:190,x:860,by:GB,z:.4,anim:'pop',t0:.6},
  {k:'tiger',img:IMG.btiger,mode:'card',w:720,x:480,by:GB,z:1.0,anim:'pop',t0:.8},
  {k:'guard',img:IMG.guard,mode:'card',w:250,x:880,by:GB,z:1.6,anim:'pop',t0:1.1},
  {k:'grass',img:IMG.grass,w:1400,x:540,by:GB+200,z:3.3,cols:6,t0:.5,snap:false}]});}
// ---------- helpers ----------
function trapFX(t,lt,cam='CAM 07'){x.save();x.globalCompositeOperation='multiply';x.fillStyle='rgba(140,230,150,.55)';x.fillRect(0,0,W,H);x.restore();
  x.save();x.globalAlpha=.08;for(let y=0;y<H;y+=6){x.fillStyle=y%12?'#000':'#fff';x.fillRect(0,y,W,2)}x.restore();
  x.save();x.strokeStyle='rgba(230,255,230,.85)';x.lineWidth=6;[[60,170,1,1],[1020,170,-1,1],[60,1300,1,-1],[1020,1300,-1,-1]].forEach(([a,b,sx,sy])=>{x.beginPath();x.moveTo(a,b+sy*60);x.lineTo(a,b);x.lineTo(a+sx*60,b);x.stroke()});
  x.font=F(800,34);x.fillStyle='rgba(230,255,230,.95)';x.textAlign='left';x.textBaseline='middle';const s=Math.floor(14*60+lt);x.fillText(cam+'  02:'+String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')+' AM',90,1260);
  if((t*2|0)%2){x.fillStyle='#ff4a3a';x.beginPath();x.arc(950,1260,12,0,6.28);x.fill()}x.fillStyle='rgba(230,255,230,.95)';x.textAlign='right';x.fillText('REC',930,1262);x.restore()}
function flash(l){if(l<0||l>.35)return;x.fillStyle=`rgba(255,255,255,${(1-l/.35)*.9})`;x.fillRect(0,0,W,H)}
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#10241a';x.fillText(txt,9,9);x.lineJoin='round';x.strokeStyle='#10241a';x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
function fig(im,cx,feet,w,l,o={}){if(l<=0)return;const p=back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet+(o.bob?Math.sin((o.t||0)*o.bob)*6:0));x.scale(p*(o.flip?-1:1),p);x.globalAlpha=cl(l/.1);
  x.fillStyle='rgba(10,20,10,.28)';x.beginPath();x.ellipse(0,0,w*.42,w*.06,0,0,6.28);x.fill();x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=16;x.shadowOffsetY=8;x.drawImage(im,-w/2,-h,w,h);x.restore()}
function labBG(){x.fillStyle='#e9f1ec';x.fillRect(0,0,W,H);x.strokeStyle='rgba(40,120,90,.12)';x.lineWidth=2;for(let i=0;i<W;i+=54){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let j=0;j<H;j+=54){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke()}}
// ---------- scenes ----------
function S1(lt,t){SETN='forest';const k=eio(lt/3.3);d3f(99,t,{el:.04,dist:.86-.1*k,az:-.1+.1*k,lx:-.2,ly:.2},{over:{guard:{hide:1},tiger:{dx:-.6+1.0*k}}});
  trapFX(t,lt);flash(lt-.05);flash(lt-R(1)+.05);
  tape('काले बाघ! 🐅',480,250,90,cl(lt/.25+.6),{seed:3,fill:'#c8ffcf'});
  if(lt>R(1))chip('🌙 रात का जंगल',480,400,44,(lt-R(1))/.3,'#10241a','#c8ffcf',.02);
}
function S2(lt,t){const T=k=>R(k)-R(2);x.fillStyle='#16324a';x.fillRect(0,0,W,H);dots('rgba(127,200,160,.25)','#16324a');
  const gp=back((lt+.2)/.4);if(gp>0){x.save();x.translate(540,820);x.scale(gp,gp);x.rotate(t*.05);x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=30;x.fillStyle='#3f8fb5';x.beginPath();x.arc(0,0,360,0,6.28);x.fill();x.shadowColor='transparent';
    x.fillStyle='#8fbf6a';[[-120,-140,150,90],[80,-60,170,120],[-60,120,120,80],[170,170,90,60],[-230,30,80,110]].forEach(([a,b,w,h])=>{x.beginPath();x.ellipse(a,b,w,h,.3,0,6.28);x.fill()});x.restore()}
  const pins=[[350,640],[700,600],[760,900],[420,1000],[600,1080]];
  pins.forEach(([px,py],i)=>{const l=lt-.3-i*.45;tigerHead(px,py,58,i===4&&lt>T(4)-.2,l/.3);if(i<4&&lt>T(3)+i*.2)chip('✗',px+52,py-52,44,(lt-T(3)-i*.2)/.25,'#E23B3B','#fff',0)});
  tape('दुनिया के दूसरे जंगल?',480,250,62,cl(lt/.25),{seed:7,fill:'#fff'});
  if(lt>T(4))slam('ऐसे बाघ नहीं!',540,1260,88,lt-T(4),'#ff8a7a');
}
function S3(lt,t){const T=k=>R(k)-R(5);labBG();
  fig(IMG.sci,200,1300,300,lt+.2,{bob:2,t});
  const n=Math.floor(395*eo(cl((lt-.5)/(T(7)-.3))));const x0=400,y0=420,c0=16;
  for(let i=0;i<395;i++){const cx2=x0+(i%c0)*36,cy2=y0+Math.floor(i/c0)*30;x.fillStyle=i<n?'#9aa6a0':'#e8892e';x.beginPath();x.arc(cx2,cy2,11,0,6.28);x.fill()}
  tape('395 बाघों का डीएनए 🧬',480,250,62,cl(lt/.25),{seed:9,fill:'#c8ffcf'});
  chip(n+' / 395 जाँचे',720,1200,46,(lt-.4)/.3,'#10241a','#c8ffcf',0);
  if(lt>T(8)-.1)slam('निशान: 0',540,1300,104,lt-T(8)+.1,'#ff8a7a');
}
function S4(lt,t){SETN='forest';const T=k=>R(k)-R(9);const bl=1.0+lt*1.3,k=eio(lt/3.2);
  d3f(bl,t,{el:.1-.05*k,dist:1.05-.1*k,az:.14-.2*k,lx:0,ly:.5});
  chip('📍 ओडिशा',480,410,50,(lt-.1)/.3,'#fff','#111',.03);
  tape('सिमलीपाल टाइगर रिज़र्व',480,250,70,cl((lt-T(10))/.3),{seed:11,fill:'#c8ffcf'});
  if(lt>T(10)+.3){const [gx,gy]=D3.project('forest','guard',1.0);chip('वन रक्षक',gx,gy-60,40,(lt-T(10)-.3)/.3,'#5f6f3a','#fff',.04)}
}
function S5(lt,t){const T=k=>R(k)-R(11);dots('#2a6a4a','#eef6ee');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#16324a');g.addColorStop(1,'#4a6a34');x.fillStyle=g;x.fillRect(x0,y0,w,h);
    x.save();x.translate(x0+w/2+Math.sin(lt*.6)*60,y0+h-40);x.scale(.62*(Math.cos(lt*.6)>0?1:-1),.62);tiger(x,0,0,1,44,{ph:lt*5});x.restore();for(let i=0;i<10;i++){const tw=.5+.5*Math.sin(t*4+i*1.7);x.fillStyle=`rgba(230,255,150,${tw})`;x.beginPath();x.arc(x0+hash(i)*w,y0+80+hash(i+4)*(h-300),4+3*tw,0,6.28);x.fill()}},330,880,54,560);
  tape('सिर्फ़ यहीं के बाघ काले क्यों? 🤔',480,215,54,cl(lt/.3),{seed:21});
  qmarks(lt,[[700,470,.2],[960,560,-.25],[975,800,.1]]);
  {const p=back((lt-.35)/.4);if(p>0){x.save();x.translate(830,1100+Math.sin(lt*3)*8);x.rotate(.08*Math.sin(lt*1.6));tigerFace(x,true);x.restore()}}
  tape('कमेंट में लिखो! ✍️',480,1300,54,cl((lt-T(12))/.3),{fill:'#fff',seed:23,rot:.03});
  const a=T(13)-.35,b=T(16);if(lt>a&&lt<b+.2)subCTA(lt-a,470,1180);
  chip('जवाब: धारियों के अंदर 🧬',480,1180,46,(lt-b-.3)/.3,'#FFD43B','#111',-.02);
}
function helix(cx,cy,w,t,p,flip){const n=22;for(let i=0;i<n;i++){const u=i/n,px=cx-w/2+u*w;if(u>p)break;const a=u*12+t*1.5,y1=cy+Math.sin(a)*90,y2=cy-Math.sin(a)*90;
  x.strokeStyle='#b8c4bc';x.lineWidth=6;x.beginPath();x.moveTo(px,y1);x.lineTo(px,y2);x.stroke();const hi=flip>0&&i===13;
  [[y1,Math.cos(a)>0],[y2,Math.cos(a)<=0]].forEach(([yy,front])=>{x.fillStyle=hi?'#E23B3B':(front?'#2e9b6a':'#4f8fb5');x.beginPath();x.arc(px,yy,front?16:11,0,6.28);x.fill()});
  if(hi){x.save();x.strokeStyle='#E23B3B';x.lineWidth=7;x.beginPath();x.arc(px,cy,120,0,6.28*eo(cl(flip/.5)));x.stroke();x.restore()}}}
function S6(lt,t){const T=k=>R(k)-R(18);labBG();
  slam('एक जीन!',540,380,110,lt-T(19)+.1,'#2e9b6a');
  helix(540,650,860,t,cl((lt-.1)/.9),lt-T(21));
  chip('🧬 Taqpep (टैकपेप)',540,820,52,(lt-T(20))/.3,'#10241a','#c8ffcf',.02);
  if(lt>T(21))chip('एक छोटा सा बदलाव',780,500,44,(lt-T(21))/.3,'#E23B3B','#fff',-.04);
  const m=cl((lt-T(22))/2.4);const sw=10+34*eo(m);if(lt>T(20)-.3){const p=back((lt-T(20)+.3)/.35);x.save();x.translate(540,1290);x.scale(p,p);tiger(x,-40,0,.62,sw,{ph:t*3});x.restore();
    chip('धारियाँ: '+(sw<20?'पतली':sw<34?'चौड़ी':'जुड़ गईं!'),760,940,44,(lt-T(20))/.3,'#FFD43B','#111',.03)}
}
function S7(lt,t){const T=k=>R(k)-R(24);labBG();
  fig(IMG.otiger,280,900,540,lt+.3);fig(IMG.btiger,800,900,540,lt+.1);
  chip('आम बाघ',280,970,44,(lt+.2)/.3,'#e8892e','#fff',-.03);chip('सिमलीपाल',800,970,44,lt/.3,'#2b1f1b','#fff',.03);
  crossChipT('पूरे काले',540,400,lt-.1);
  if(lt>T(25)){const p=back((lt-T(25))/.35);x.save();x.translate(800,640);x.scale(p,p);x.strokeStyle='#E23B3B';x.lineWidth=10;x.beginPath();x.arc(0,0,110,0,6.28);x.stroke();x.lineWidth=18;x.beginPath();x.moveTo(78,78);x.lineTo(150,150);x.stroke();x.restore();
    chip('✓ बीच में नारंगी रंग',700,1120,46,(lt-T(25)-.2)/.3,'#2e9b6a','#fff',-.02)}
  if(lt>T(26))slam('धारियाँ फैल गईं',540,1270,80,lt-T(26),'#FFD43B');
}
function crossChipT(txt,cx,cy,l){chip(txt,cx,cy,52,l/.25,'#fff','#111',-.03,cl((l-.3)/.3))}
function S8(lt,t){const T=k=>R(k)-R(27);x.fillStyle='#d9c48a';x.fillRect(0,0,W,H);speckC(0,0,W,H,900,['#b8a060','#f0e0a8'],4);
  for(let i=0;i<9;i++){x.fillStyle=i%2?'#c9b470':'#e0cc8a';x.fillRect(0,180+i*140,W,70)}
  x.strokeStyle='#8a7a5a';x.lineWidth=18;x.beginPath();x.moveTo(0,560);x.lineTo(W,640);x.moveTo(250,180);x.lineTo(330,1450);x.stroke();
  x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=24;x.fillStyle='#3f7f4a';x.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.28,r=250+30*Math.sin(a*5)+hash(i)*20;x.lineTo(620+Math.cos(a)*r,900+Math.sin(a)*r*.9)}x.closePath();x.fill();x.restore();
  for(let i=0;i<14;i++){x.fillStyle='#2f6a3a';x.beginPath();x.arc(560+hash(i)*140-30+Math.cos(i)*120,860+Math.sin(i*1.3)*160,30,0,6.28);x.fill()}
  chip('सिमलीपाल',620,660,46,(lt+.3)/.3,'#fff','#111',0);
  [[110,330],[1000,1320],[140,1380]].forEach(([fx,fy],i)=>{x.fillStyle='#4f8a45';x.beginPath();x.arc(fx,fy,70,0,6.28);x.fill();if(lt>T(28)-.3){arrowL(fx+(620-fx)*.25,fy+(900-fy)*.25,fx+(620-fx)*.6,fy+(900-fy)*.6,(lt-T(28)+.3)/.5,'#8a5a2b',10);chip('✗',fx+(620-fx)*.62,fy+(900-fy)*.62,40,(lt-T(28)-.1)/.25,'#E23B3B','#fff',0)}});
  tape('बाक़ी जंगलों से कटा हुआ',480,250,58,cl(lt/.25),{seed:31,fill:'#fff'});
  if(lt>T(29)-.2){const f=lt-T(29)+.2;fig(IMG.otiger,560,1000,300,f);[[680,1030,1],[760,1020,0]].forEach(([cx,cy,dk],i)=>{if(f-.3-i*.2>0){x.save();x.translate(cx,cy);x.scale(.32*back((f-.3-i*.2)/.3),.32*back((f-.3-i*.2)/.3));tiger(x,0,0,1,dk?44:10,{ph:t*4});x.restore()}});chip('परिवार 🐾',380,1090,44,(f-.5)/.3,'#FFD43B','#111',.03)}
  if(lt>T(30)-.1){const g=lt-T(30)+.1;for(let r=0;r<3;r++)for(let c2=0;c2<5;c2++){const dk=(c2+r*2)%3===0||(r===2&&c2%2===0);tigerHead(560+c2*92-180,1270,34,dk,(g-r*.6-c2*.08)/.25)}chip('पीढ़ी दर पीढ़ी →',760,1190,42,(g-.2)/.3,'#10241a','#c8ffcf',0)}
}
function S9(lt,t){SETN='forest';const T=k=>R(k)-R(33);x.fillStyle='#16324a';x.fillRect(0,0,W,H);dots('rgba(127,200,160,.25)','#16324a');
  for(let r=0;r<3;r++)for(let c2=0;c2<3;c2++){const dk=c2===((r+1)%3);tigerHead(260+c2*280,560+r*250,95,dk,(lt+.35-r*.2-c2*.06)/.3);if(dk&&lt>T(34)+.3)redCircle(260+c2*280,560+r*250,120,110,(lt-T(34)-.3-r*.2)/.4)}
  tape('आज यहाँ...',480,250,66,cl(lt/.25),{seed:41,fill:'#c8ffcf'});
  if(lt>T(35)-.1)slam('हर तीसरा काला!',540,1300,92,lt-T(35)+.1,'#FFD43B');
}
const OAT=P[36]-.1,OC={c:P[37]-OAT,n:P[38]-OAT,s:P[39]-OAT-.3,e:P[41]-OAT,cmt:'काला बाघ 🐅'};
function S10(lt,t){SETN='forest';outroCTA(lt,t,f=>{d3f(99,t,{el:.05,dist:.9,az:-.08+.05*Math.sin(lt*.3),ly:.3},{over:{guard:{hide:1},tiger:{hide:1}},fold:f});const p=back((lt-.2)/.5);if(p>0){x.save();x.translate(880,1335);x.scale(.55*p,.55*p);x.fillStyle='rgba(10,20,10,.3)';x.beginPath();x.ellipse(0,0,320,30,0,0,6.28);x.fill();tiger(x,0,0,1,44,{ph:lt*2,dir:-1});x.restore()}},OC)}
const SCN=[{at:0,f:S1},{at:P[2]-.1,f:S2,tr:'flash',d:.3},{at:P[5]-.1,f:S3,tr:'slide',d:.5},{at:P[9]-.1,f:S4,tr:'iris',d:.6},{at:P[11]-.1,f:S5,tr:'page',d:.5},
  {at:P[18]-.1,f:S6,tr:'blinds',d:.5},{at:P[24]-.1,f:S7,tr:'flash',d:.3},{at:P[27]-.1,f:S8,tr:'tear',d:.5},{at:P[33]-.1,f:S9,tr:'iris',d:.5},{at:P[36]-.1,f:S10,tr:'flash',d:.4}];
function events(){
  ev(.02,'boom',.3);ev(.05,'click');ev(.07,'tape');ev(P[1]-.05,'click');ev(P[1],'slap');
  ev(P[2]-.3,'whoosh',.5);ev(P[2],'tape');for(let i=0;i<5;i++)ev(P[2]+.3+i*.45,'pop',.5);for(let i=0;i<4;i++)ev(P[3]+i*.2,'stamp',.35);ev(P[4],'stamp',.6);
  ev(P[5]-.4,'whoosh',.5);ev(P[5],'tape');for(let i=0;i<16;i++)ev(P[5]+.5+i*.28,'tick',.4);ev(P[8]-.1,'stamp',.7);ev(P[8],'boom',.3);
  ev(P[9]-.5,'whoosh',.5);buildEv('forest',P[9]-.1-1.0/1.3,1/1.3);ev(P[9],'slap');ev(P[10],'tape');ev(P[10]+.3,'pop');
  ev(P[11]-.5,'page');ev(P[11],'tape');[.4,.6,.8].forEach(d=>ev(P[11]+d,'pop'));ev(P[12],'tape');ev(P[13]-.35,'click');ev(P[13],'bell');ev(P[16]-.9,'riser');ev(P[16]+.3,'slap');
  ev(P[18]-.4,'flip');ev(P[19],'stamp',.6);ev(P[19]+.1,'sparkle',.5);ev(P[20],'slap');ev(P[21],'scribble',.6);ev(P[21]+.05,'pop');ev(P[22],'pull',.4);ev(P[23],'stamp',.5);
  ev(P[24]-.3,'click');ev(P[24],'pop');ev(P[24]+.2,'pop');ev(P[24]+.3,'scribble',.5);ev(P[25],'pop');ev(P[26],'stamp',.6);
  ev(P[27]-.5,'rip');ev(P[27],'tape');ev(P[28],'stamp',.4);ev(P[28]+.2,'stamp',.4);ev(P[29],'pop');ev(P[29]+.3,'pop');for(let i=0;i<6;i++)ev(P[30]+i*.3,'pop',.4);
  ev(P[33]-.4,'whoosh',.5);ev(P[33],'tape');for(let i=0;i<9;i++)ev(P[33]+.1+i*.1,'pop',.35);ev(P[34]+.3,'scribble',.5);ev(P[35],'stamp',.7);
  outroEv(OAT,OC);
}
