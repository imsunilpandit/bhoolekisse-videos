// Deepfake explainer — recipe "paper phone-screen + glitch": papercraft phone UI world, RGB-split slice glitches, magnifier zooms,
// home diorama. Characters (editorial adult figures, not chibi): Dadi (grandmother on a video call), the "grandson" face on screen (generic, fictional),
// generator android (artist) vs detective android, cyber police officer with 1930 placard. No real person / celebrity.
const ASSETS=[];SETN='home';
const RAAZ=P[16],OUTRO=P[31];const R=k=>P[k];
KEYW=['चेहरा,','आवाज़','असली','चार','नकली','पाँच','फ़्रॉड','डीपफ़ेक।','मशीन,','कंप्यूटरों','लड़ाई','दो','एआई!','पकड़ने','लाखों','धोखा','गलती','पलकें,','होंठ','चश्मे','चमक','पैसे','फ़ोन','उन्नीस','तीस','सावधान"','सब्सक्राइब'];
WAVECOLS=['#14232e','#1f3a4a','#2a9d8f','#5ef0d8'];
let IMG={};const GB=1330;
const SK='#c68a5e';
function makeArt(){
  IMG.dadi=adult({female:1,old:1,skin:SK,expr:'worried',glasses:1,saree:'#8a2b3a',border:'#e0b040',pallu:1,top:'#8a2b3a',armR:'phone',armL:'phone',hair:HAIR.bun('#cfcac2'),brow:'#8a8580',
    front:(g,cx)=>{sp(g,gg=>{gg.beginPath();rrG(gg,cx-30,290,60,104,10)},'#22262c',{rim:3});g.fillStyle='#6fb7ff';g.fillRect(cx-24,298,48,86);hand(g,cx-30,350,1,-.3,SK);hand(g,cx+30,350,1,.3,SK)}});
  IMG.dadiCalm=adult({female:1,old:1,skin:SK,expr:'smile',glasses:1,saree:'#8a2b3a',border:'#e0b040',pallu:1,top:'#8a2b3a',armR:'wave',armL:'down',hair:HAIR.bun('#cfcac2'),brow:'#8a8580'});
  IMG.boy=adult({skin:'#b9784a',expr:'smile',top:'#2f6f8f',bottom:'#34495e',hair:HAIR.short('#1d1a1c'),look:0,
    collar:(g,cx)=>sp(g,gg=>{gg.beginPath();gg.moveTo(cx-26,198);gg.lineTo(cx,240);gg.lineTo(cx+26,198);gg.lineTo(cx+12,196);gg.lineTo(cx,222);gg.lineTo(cx-12,196);gg.closePath()},'#f4efe6',{rim:2})});
  {const [c,g]=mk(420,440);g.drawImage(IMG.boy,0,0,420,440,0,0,420,440);IMG.bust=c}
  IMG.cop=adult({female:1,skin:'#a8704a',expr:'stern',top:'#b59a6a',bottom:'#8a7550',sleeve:'#b59a6a',hair:HAIR.tied('#1d1a1c'),armR:'hold',armL:'down',
    topDeco:(g2,cx)=>{g2.fillStyle='#5a4a2a';g2.fillRect(cx-90,500,180,18);g2.fillStyle='#d9b45a';g2.fillRect(cx-12,500,24,18);g2.beginPath();g2.arc(cx-40,280,9,0,6.28);g2.fill();g2.fillStyle='#2a3a5a';g2.fillRect(cx+20,270,40,10)},
    front:(g,cx,hL,hR)=>{sp(g,gg=>{gg.beginPath();gg.ellipse(cx,30,62,22,0,0,6.28)},'#8a7550',{rim:3});sp(g,gg=>{gg.beginPath();gg.moveTo(cx-56,32);gg.quadraticCurveTo(cx,4,cx+56,32);gg.lineTo(cx+50,48);gg.quadraticCurveTo(cx,40,cx-50,48);gg.closePath()},'#6b5a3a',{rim:3});sp(g,gg=>{gg.beginPath();gg.moveTo(cx-44,46);gg.quadraticCurveTo(cx,62,cx+44,46);gg.quadraticCurveTo(cx,52,cx-44,46);gg.closePath()},'#2a2218',{rim:2});g.fillStyle='#d9b45a';g.beginPath();g.arc(cx,28,8,0,6.28);g.fill();
      sp(g,gg=>{gg.beginPath();rrG(gg,hR[0]-70,hR[1]-50,160,84,8)},'#fff',{rim:3});g.fillStyle='#c0392b';g.font='800 50px B';g.textAlign='center';g.fillText('1930',hR[0]+10,hR[1]+8)}});
  IMG.gen=android({body:'#eef2f4',panel:'#2a9d8f',visor:'#5ef0d8',armR:'up',armL:'down',front:(g,cx,hL,hR)=>{sp(g,gg=>{gg.beginPath();gg.rect(hR[0]-4,hR[1]-80,8,80)},'#8a6a4a',{rim:2});g.fillStyle='#e76f51';g.beginPath();g.ellipse(hR[0],hR[1]-84,7,12,0,0,6.28);g.fill()}});
  IMG.det=android({body:'#3a4a63',panel:'#c0392b',visor:'#ff5a4a',armR:'hold',armL:'down',front:(g,cx,hL,hR)=>{g.save();g.strokeStyle='#d9b45a';g.lineWidth=10;g.beginPath();g.arc(hR[0]+26,hR[1]-34,36,0,6.28);g.stroke();g.fillStyle='rgba(200,230,255,.35)';g.fill();g.restore()}});
  // home diorama
  {const [c,g]=mk(1080,1920);const wl=g.createLinearGradient(0,0,0,1200);wl.addColorStop(0,'#e9dcc6');wl.addColorStop(1,'#d8c6a8');g.fillStyle=wl;g.fillRect(0,0,1080,1920);
    g.strokeStyle='rgba(150,120,80,.18)';g.lineWidth=3;for(let i=0;i<1080;i+=60){g.beginPath();g.moveTo(i,0);g.lineTo(i,1160);g.stroke()}
    paper(g,gg=>{gg.beginPath();gg.rect(140,300,360,440)},'#9fc4d8',{rim:12,rimCol:'#f4ead8',inner:g2=>{const s=g2.createLinearGradient(0,300,0,740);s.addColorStop(0,'#f2b880');s.addColorStop(1,'#9fc4d8');g2.fillStyle=s;g2.fillRect(140,300,360,440);g2.fillStyle='#f4ead8';g2.fillRect(312,300,16,440);g2.fillRect(140,512,360,14)}});
    paper(g,gg=>{gg.beginPath();gg.rect(640,260,240,180)},'#c9a46a',{rim:8,inner:g2=>{g2.fillStyle='#7f9a6a';g2.fillRect(650,270,220,160);g2.fillStyle='#f2c14e';g2.beginPath();g2.arc(800,320,24,0,6.28);g2.fill()}});
    const fl=g.createLinearGradient(0,1150,0,1920);fl.addColorStop(0,'#a8805a');fl.addColorStop(1,'#7a5a3e');g.fillStyle=fl;g.fillRect(0,1150,1080,770);g.strokeStyle='rgba(50,30,15,.25)';g.lineWidth=3;for(let y=1180;y<1920;y+=70){g.beginPath();g.moveTo(0,y);g.lineTo(1080,y);g.stroke()}
    speck(g,1500,['#5a3e28','#c9a07a'],0,1150,1080,770,2,.35,4);fibre(g,1080,1920,900,.05);IMG.room=c}
  {const [c,g]=mk(760,420);paper(g,gg=>{gg.beginPath();rrG(gg,20,120,720,200,40)},'#4f6f8a',{rim:8,inner:g2=>{g2.fillStyle='rgba(0,0,0,.12)';g2.fillRect(20,250,720,70)}});paper(g,gg=>{gg.beginPath();rrG(gg,0,180,90,190,30);rrG(gg,670,180,90,190,30)},'#3f5f7a',{rim:6});
    paper(g,gg=>{gg.beginPath();rrG(gg,90,40,280,140,30);rrG(gg,390,40,280,140,30)},'#5f7f9a',{rim:6});paper(g,gg=>{gg.beginPath();gg.rect(60,370,20,50);gg.rect(680,370,20,50)},'#3a2a1e',{rim:3});IMG.sofa=c}
  {const [c,g]=mk(240,620);paper(g,gg=>{gg.beginPath();gg.rect(110,180,20,420)},'#3a3a3a',{rim:4});paper(g,gg=>{gg.beginPath();gg.ellipse(120,600,70,16,0,0,6.28)},'#3a3a3a',{rim:4});paper(g,gg=>{gg.beginPath();gg.moveTo(40,180);gg.lineTo(200,180);gg.lineTo(160,40);gg.lineTo(80,40);gg.closePath()},'#f2d49a',{rim:6});IMG.lamp=c}
  {const [c,g]=mk(300,460);paper(g,gg=>{gg.beginPath();gg.moveTo(80,300);gg.lineTo(220,300);gg.lineTo(200,450);gg.lineTo(100,450);gg.closePath()},'#b5603a',{rim:5});for(let i=0;i<9;i++){const a=-2.6+i*.32;paper(g,gg=>{gg.beginPath();gg.ellipse(150+Math.cos(a)*90,300+Math.sin(a)*150,26,70,a+1.57,0,6.28)},['#3f7f4a','#4f9a55'][i%2],{rim:3})}IMG.plant=c}
}
function setup(){makeArt();D3.addSet('home',{bg:IMG.room,floorY:1480,groundBy:GB,layers:[
  {k:'lamp',img:IMG.lamp,mode:'card',w:200,x:120,by:GB,z:-1.2,t0:.2},
  {k:'sofa',img:IMG.sofa,mode:'card',w:620,x:560,by:GB,z:-1.0,t0:.3},
  {k:'plant',img:IMG.plant,mode:'card',w:230,x:960,by:GB,z:-.4,t0:.45},
  {k:'dadi',img:IMG.dadi,mode:'card',w:290,x:420,by:GB,z:.8,anim:'pop',t0:.7},
  {k:'cop',img:IMG.cop,mode:'card',w:290,x:780,by:GB,z:.6,anim:'pop',t0:.9}]});}
// ---------- helpers ----------
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#0b151c';x.fillText(txt,9,9);x.lineJoin='round';x.strokeStyle='#0b151c';x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
function glitch(im,dx,dy,dw,dh,amt,t,sx=0,sy=0,sw,sh){sw=sw||im.width;sh=sh||im.height;if(amt<=0.01){x.drawImage(im,sx,sy,sw,sh,dx,dy,dw,dh);return}
  const n=14,k=Math.floor(t*14);for(let i=0;i<n;i++){const y0=i/n,off=(hash(i*7+k)-.5)*2*amt*60*(hash(i+k*3)>.55?1:.15);x.drawImage(im,sx,sy+sh*y0,sw,sh/n+1,dx+off,dy+dh*y0,dw,dh/n+1)}
  x.save();x.globalCompositeOperation='screen';x.globalAlpha=.5*cl(amt);x.filter='hue-rotate(160deg) saturate(3)';x.drawImage(im,sx,sy,sw,sh,dx+amt*14,dy,dw,dh);x.restore();
  x.save();x.globalAlpha=.6*cl(amt);for(let i=0;i<5;i++){x.fillStyle=['#ff2d6f','#2df0ff','#ffffff'][i%3];x.fillRect(dx+hash(i+k)*dw*.8,dy+hash(i*3+k)*dh,dw*.2+hash(i)*dw*.3,4)}x.restore()}
function phone(cx,cy,w,h,fn,o={}){x.save();x.translate(cx,cy);if(o.rot)x.rotate(o.rot);x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=40;x.shadowOffsetY=20;x.fillStyle='#1b2026';rr(-w/2,-h/2,w,h,w*.12);x.fill();x.shadowColor='transparent';
  x.strokeStyle='#f6f1e7';x.lineWidth=8;rr(-w/2,-h/2,w,h,w*.12);x.stroke();x.save();rr(-w/2+18,-h/2+18,w-36,h-36,w*.08);x.clip();fn(-w/2+18,-h/2+18,w-36,h-36);x.restore();
  x.fillStyle='#0b0e11';rr(-50,-h/2+28,100,22,11);x.fill();x.restore()}
function callUI(x0,y0,w,h,lt,name){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(x0,y0,w,90);x.fillStyle='#fff';x.font=F(800,40);x.textAlign='left';x.textBaseline='middle';x.fillText(name,x0+30,y0+48);
  x.fillStyle='#7fe08a';x.font=F(800,28);x.textAlign='right';x.fillText('● वीडियो कॉल  0:'+String(Math.floor(lt)%60).padStart(2,'0'),x0+w-24,y0+50);
  [[-120,'#E23B3B'],[0,'#3a4a63'],[120,'#3a4a63']].forEach(([dx,c2])=>{x.fillStyle=c2;x.beginPath();x.arc(x0+w/2+dx,y0+h-80,44,0,6.28);x.fill()});x.fillStyle='#fff';x.font=F(800,40);x.textAlign='center';x.fillText('✆',x0+w/2-120,y0+h-76)}
function fig(im,cx,feet,w,l,o={}){if(l<=0)return;const p=back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet+(o.bob?Math.sin((o.t||0)*o.bob)*5:0));x.scale(p*(o.flip?-1:1),p);x.globalAlpha=cl(l/.1);
  x.fillStyle='rgba(10,15,20,.28)';x.beginPath();x.ellipse(0,0,w*.42,w*.07,0,0,6.28);x.fill();x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=16;x.shadowOffsetY=8;x.drawImage(im,-w/2,-h,w,h);x.restore()}
function cyberBG(t,a='#0f1d26',b='rgba(94,240,216,.10)'){x.fillStyle=a;x.fillRect(0,0,W,H);x.strokeStyle=b;x.lineWidth=2;for(let i=0;i<W;i+=54){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let j=(t*30)%54;j<H;j+=54){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke()}
  x.save();x.globalAlpha=.5;for(let i=0;i<30;i++){x.fillStyle=i%2?'#5ef0d8':'#ff5a8a';x.font=F(800,22);x.fillText(hash(i+Math.floor(t*3))>.5?'1':'0',hash(i)*W,(hash(i*3)*H+t*80*(1+hash(i)))%H)}x.restore()}
function stamp(txt,cx,cy,l,col='#E23B3B',rot=-.15,size=80){if(l<=0)return;const s=back(l/.25);x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';const w2=x.measureText(txt).width+60;x.strokeStyle=col;x.lineWidth=10;rr(-w2/2,-size*.75,w2,size*1.5,16);x.stroke();x.fillStyle='rgba(255,255,255,.85)';x.fill();x.fillStyle=col;x.fillText(txt,0,6);x.restore()}
// ---------- scenes ----------
function S1(lt,t){cyberBG(t);const gl=lt>R(2)-.15?.6+.4*Math.sin(t*20):0.06*Math.max(0,Math.sin(t*3));
  phone(540,860,680,1180,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#3a5a6a');g.addColorStop(1,'#1d2e38');x.fillStyle=g;x.fillRect(x0,y0,w,h);
    const bw=w*1.05,bh=bw*440/420,talk=lt<R(2)?Math.abs(Math.sin(t*9))*.6:0;glitch(IMG.bust,x0+(w-bw)/2,y0+130,bw,bh,gl,t);
    callUI(x0,y0,w,h,lt+42,'पोता 💙')});
  // dadi's hands holding the phone (POV)
  tape('ये चेहरा असली नहीं! ⚠️',480,200,62,cl(lt/.25+.6),{seed:3,fill:'#5ef0d8'});
  if(lt>R(2)-.1)stamp('नकली',760,560,lt-R(2)+.1);
}
function S2(lt,t){const T=k=>R(k)-R(3);cyberBG(t,'#13232e');
  chip('📊 McAfee सर्वे (2026)',480,230,44,(lt+.2)/.3,'#5ef0d8','#0b151c',.02);
  for(let i=0;i<4;i++){const l=lt-.25-i*.3;if(l<=0)continue;const p=back(l/.3);x.save();x.translate(210+i*220,620);x.rotate((i-1.5)*.08);x.scale(p,p);x.fillStyle='#1b2026';rr(-85,-150,170,300,22);x.fill();x.strokeStyle='#f6f1e7';x.lineWidth=5;rr(-85,-150,170,300,22);x.stroke();
    x.save();rr(-74,-138,148,276,14);x.clip();x.fillStyle='#2a4050';x.fillRect(-74,-138,148,276);glitch(IMG.bust,-74,-110,148,155,.5,t+i);x.restore();x.restore()}
  if(lt<T(4)+.9)chip('🇮🇳 भारतीय रोज़ औसतन देखते हैं…',540,880,46,(lt-.9)/.3,'#0b151c','#fff',0);slam('रोज़ 4 नकली!',540,880,96,lt-T(4)-.9,'#ff5a8a');
  const p5=lt-T(5);if(p5>0){for(let i=0;i<5;i++){const l=p5-i*.12;if(l<=0)continue;const s=back(l/.3),cx=200+i*170,cy=1180;x.save();x.translate(cx,cy);x.scale(s,s);const hit=i===2&&p5>1.1;
      x.fillStyle=hit?'#E23B3B':'#5f7f9a';x.beginPath();x.arc(0,-60,34,0,6.28);x.fill();rr(-44,-22,88,90,30);x.fill();
      if(hit){x.strokeStyle='#ff5a8a';x.lineWidth=5;for(let r=0;r<3;r++){x.beginPath();x.arc(54,-60,16+r*14+Math.sin(t*8)*3,-.8,.8);x.stroke()}}x.restore()}
    slam('5 में से 1',540,1300,84,p5-1.1,'#FFD43B');}
}
function S3(lt,t){SETN='home';const T=k=>R(k)-R(7);const bl=1.0+lt*1.3,k=eio(lt/2.3);
  d3f(bl,t,{el:.08-.04*k,dist:1.02-.1*k,az:.14-.18*k,ly:.4},{over:{cop:{hide:1}}});
  x.save();x.globalAlpha=.25;cyberBG(t,'rgba(0,0,0,0)','rgba(94,240,216,.25)');x.restore();
  const p=lt-T(8)+.1;if(p>0){glitchText('डीपफ़ेक',540,420,150,p,t)}
  chip('Deepfake = Deep learning + Fake',480,600,40,(p-.4)/.3,'#0b151c','#5ef0d8',.02);
}
function glitchText(txt,cx,cy,size,l,t){const s=l<.16?1.9-.9*(l/.16):1;const j=l<.6||Math.sin(t*7)>.85?1:0;x.save();x.translate(cx,cy);x.scale(s,s);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';
  x.fillStyle='#ff2d6f';x.fillText(txt,-6*j-3,2);x.fillStyle='#2df0ff';x.fillText(txt,6*j+3,-2);x.lineJoin='round';x.strokeStyle='#0b151c';x.lineWidth=size*.12;x.strokeText(txt,0,0);x.fillStyle='#fff';x.fillText(txt,0,0);x.restore()}
function S4(lt,t){const T=k=>R(k)-R(9);dots('#2a9d8f','#eef6f5');
  card(lt,(x0,y0,w,h)=>{x.fillStyle='#1d2e38';x.fillRect(x0,y0,w,h);const bw=w*.95;glitch(IMG.bust,x0+(w-bw)/2,y0+60,bw,bw*440/420,.25+.25*Math.sin(t*2),t);if(lt<T(11)-.4)chip('असली?',x0+w/2,y0+h-80,46,(lt-.3)/.3,'#FFD43B','#111',0)},330,880,54,560);
  tape('मशीन इतना असली चेहरा कैसे बनाती है? 🤔',480,215,48,cl(lt/.3),{seed:21});
  qmarks(lt,[[700,470,.2],[960,560,-.25],[975,800,.1]]);
  fig(IMG.det,830,1240,230,lt-.35,{bob:2.4,t});
  tape('कमेंट में लिखो! ✍️',480,1300,54,cl((lt-T(10))/.3),{fill:'#fff',seed:23,rot:.03});
  const a=T(11)-.35,b=T(14);if(lt>a&&lt<b+.2)subCTA(lt-a,470,1180);
  chip('जवाब: दो कंप्यूटरों की लड़ाई ⚔️',480,1180,44,(lt-b-.3)/.3,'#FFD43B','#111',-.02);
}
function easelFace(cx,cy,w,q,t){x.save();x.translate(cx,cy);x.fillStyle='#8a6a4a';x.fillRect(-8,0,16,w*1.2);x.fillRect(-w*.5,w*1.15,w,12);x.fillStyle='#fbf6ea';x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=14;x.fillRect(-w/2,-w*.1,w,w*1.1);x.shadowColor='transparent';
  x.save();x.beginPath();x.rect(-w/2+10,-w*.1+10,w-20,w*1.1-20);x.clip();x.filter=`blur(${(1-q)*10}px)`;x.globalAlpha=.35+.65*q;x.drawImage(IMG.bust,-w/2+10,-w*.1+10,w-20,(w-20)*440/420);x.filter='none';
  if(q<.95){x.globalAlpha=(1-q)*.8;for(let i=0;i<60;i++){x.fillStyle=['#ff2d6f','#2df0ff','#888'][i%3];x.fillRect(-w/2+hash(i+Math.floor(t*8))*w,-w*.1+hash(i*3)*w*1.1,10,10)}}x.restore();x.restore()}
function S5(lt,t){const T=k=>R(k)-R(16);cyberBG(t,'#101e28','rgba(94,240,216,.08)');
  x.fillStyle='#1d3340';x.fillRect(0,1190,W,400);x.fillStyle='rgba(94,240,216,.3)';x.fillRect(0,1190,W,6);
  slam('2 एआई!',540,300,110,lt-T(17)+.1,'#5ef0d8');
  fig(IMG.gen,200,1300,250,lt-T(18)+.3,{bob:2,t});fig(IMG.det,880,1300,250,lt-T(19)+.3,{bob:2.3,t,flip:1});
  if(lt>T(18)-.2)chip('बनाने वाला',200,1340,40,(lt-T(18)+.2)/.3,'#2a9d8f','#fff',-.03);if(lt>T(19)-.2)chip('पकड़ने वाला',880,1340,40,(lt-T(19)+.2)/.3,'#c0392b','#fff',.03);
  const prog=cl((lt-T(18))/(T(22)-T(18)));const q=eo(prog);if(lt>T(18)-.2)easelFace(540,640,300,q,t);
  if(lt>T(20)-.2){const n=Math.floor(Math.pow(10,1+5*cl((lt-T(20)+.2)/2.4)));chip('राउंड: '+n.toLocaleString('en-IN'),540,520,46,(lt-T(20)+.2)/.3,'#0b151c','#5ef0d8',0)}
  if(lt>T(18)&&lt<T(22)){const ph=((lt-T(18))*1.6)%1;if(ph<.5)stamp('✗ नकली',540,1080,ph*2,'#E23B3B',.12,54)}
  if(lt>T(22))stamp('✓ असली?!',540,1080,lt-T(22),'#2e9b6a',.12,58);
  if(lt>T(22)+.2){qmarks(lt-T(22)-.2,[[760,640,.2],[330,700,-.2]])}
}
function S6(lt,t){const T=k=>R(k)-R(23);dots('rgba(42,157,143,.5)','#eef6f5');
  tape('पर गलती अब भी होती है!',480,215,58,cl(lt/.25),{seed:31});
  const bw=520,bx=540-bw/2,by=360;x.save();x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=20;x.fillStyle='#1d2e38';rr(bx-20,by-20,bw+40,bw*440/420+40,24);x.fill();x.restore();glitch(IMG.bust,bx,by,bw,bw*440/420,.08,t);
  const spots=[[T(24),540-46,by+bw*95/420*1.05,'1 पलकें'],[T(25),540,by+bw*135/420*1.05,'2 होंठ'],[T(25)+.8,540+44,by+bw*90/420*1.05,'3 चमक']];
  spots.forEach(([tt,sx,sy,lbl],i)=>{const l=lt-tt;if(l<=0)return;const p=back(l/.35);x.save();x.translate(sx,sy);x.scale(p,p);x.strokeStyle='#E23B3B';x.lineWidth=7;x.beginPath();x.arc(0,0,48,0,6.28);x.stroke();x.restore();
    numSticker(String(i+1),180+i*360,1010,l/.3);chip(lbl.slice(2),180+i*360,1120,44,(l-.1)/.3,'#0b151c','#fff',0)});
  if(lt>T(26)-.1)slam('अटपटा लगे = शक करो',540,1260,64,lt-T(26)+.1,'#FFD43B');
}
function S7(lt,t){const T=k=>R(k)-R(27);cyberBG(t,'#13232e');
  phone(330,700,420,760,(x0,y0,w,h)=>{x.fillStyle='#e9eef2';x.fillRect(x0,y0,w,h);x.fillStyle='#2f6f8f';x.fillRect(x0,y0,w,80);x.fillStyle='#fff';x.font=F(800,32);x.textAlign='left';x.textBaseline='middle';x.fillText('पोता 💙',x0+20,y0+42);
    const b1=lt+.1;if(b1>0){x.fillStyle='#fff';rr(x0+16,y0+110,w-80,120,18);x.fill();x.fillStyle='#E23B3B';x.font=F(800,34);x.fillText('दादी, जल्दी',x0+34,y0+150);x.fillText('₹50,000 भेजो! 🙏',x0+34,y0+196)}},{rot:-.05});
  if(lt>.4)stamp('रुको!',330,520,lt-.4,'#E23B3B',-.12,62);
  fig(IMG.dadi,800,1330,300,lt+.2,{bob:2,t});
  if(lt>T(28)-.1&&lt<T(29)-.1){chip('📞 ख़ुद कॉल करके पक्का करो',540,1150,44,(lt-T(28)+.1)/.3,'#2e9b6a','#fff',-.02)}
  if(lt>T(29)-.2){x.save();x.globalAlpha=cl((lt-T(29)+.2)/.3);x.fillStyle='rgba(15,29,38,.6)';x.fillRect(0,0,W,H);x.restore();fig(IMG.cop,540,1300,330,lt-T(29)+.2,{bob:1.8,t});chip('cybercrime.gov.in',540,1340,40,(lt-T(30))/.3,'#fff','#111',0);
    if(lt>T(30))glitchText('1930',540,330,140,lt-T(30),t)}
}
const OAT=P[31]-.1,OC={c:P[32]-OAT,n:P[33]-OAT,s:P[34]-OAT-.3,e:P[36]-OAT,cmt:'सावधान ⚠️'};
function S8(lt,t){SETN='home';outroCTA(lt,t,f=>{d3f(99,t,{el:.06,dist:.95,az:-.06+.05*Math.sin(lt*.3),ly:.4},{over:{dadi:{hide:1},cop:{hide:1}},fold:f});
    fig(IMG.dadiCalm,790,1800,270,lt-.2,{bob:2.2,t});fig(IMG.cop,960,1810,260,lt-.35,{bob:1.9,t})},OC)}
const SCN=[{at:0,f:S1},{at:P[3]-.1,f:S2,tr:'flash',d:.3},{at:P[7]-.1,f:S3,tr:'blinds',d:.5},{at:P[9]-.1,f:S4,tr:'slide',d:.5},
  {at:P[16]-.1,f:S5,tr:'iris',d:.5},{at:P[23]-.1,f:S6,tr:'flash',d:.3},{at:P[27]-.1,f:S7,tr:'page',d:.5},{at:P[31]-.1,f:S8,tr:'iris',d:.5}];
function events(){
  ev(.02,'boom',.3);ev(.05,'tape');ev(.3,'click');ev(P[2]-.15,'rewind',.5);ev(P[2]+.05,'stamp',.7);
  ev(P[3]-.3,'whoosh',.4);ev(P[3],'slap');for(let i=0;i<4;i++)ev(P[4]+.2+i*.35,'pop',.5);ev(P[4]+1.2,'stamp',.6);for(let i=0;i<5;i++)ev(P[5]+i*.12,'pop',.35);ev(P[5]+1.1,'stamp',.6);
  ev(P[7]-.5,'whoosh',.5);buildEv('home',P[7]-.1-1.0/1.3,1/1.3);ev(P[8]-.1,'rewind',.4);ev(P[8],'boom',.4);ev(P[8]+.5,'slap');
  ev(P[9]-.5,'page');ev(P[9],'tape');[.4,.6,.8].forEach(d=>ev(P[9]+d,'pop'));ev(P[10],'tape');ev(P[11]-.35,'click');ev(P[11],'bell');ev(P[14]-.9,'riser');ev(P[14]+.3,'slap');
  ev(P[16]-.4,'whoosh',.5);ev(P[17],'stamp',.6);ev(P[18],'pop');ev(P[19],'pop');for(let i=0;i<8;i++)ev(P[18]+.3+i*((P[22]-P[18])/8),'stamp',.3);ev(P[20],'riser',.4);ev(P[22],'boom',.4);ev(P[22]+.05,'stamp',.6);
  ev(P[23]-.3,'click');ev(P[23],'tape');ev(P[24],'pop');ev(P[25],'pop');ev(P[25]+.8,'pop');ev(P[26],'stamp',.6);
  ev(P[27]-.5,'page');ev(P[27],'pop');ev(P[27]+.4,'stamp',.6);ev(P[28],'slap');ev(P[29]-.2,'whoosh',.4);ev(P[29],'pop');ev(P[30],'boom',.35);ev(P[30]+.05,'stamp',.5);
  outroEv(OAT,OC);
}
