// Salasar Balaji — recipe "Thar dawn sand-kraft": peach dawn sky, stacked kraft sand dunes, rangoli-dot borders,
// sand-blow wipe + diya-flare transitions, plough-furrow reveal, churma steam. Characters: Hanuman ji (Salasar form,
// beard + moustache), Sant Mohandas ji, Asota farmer + 2 bullocks, farmer's wife with churma thali. All drawn in code.
const ASSETS=[];SETN='sal';
const RAAZ=P[17],OUTRO=P[31];const R=k=>P[k];
KEYW=['हनुमान','दाढ़ी-मूँछ','रूप,','मूर्ति','हल','ज़मीन','राजस्थान','सालासर','क्यों?','भक्त','विनती','सब्सक्राइब','मोहनदास','दर्शन','प्रकट','सत्रह','आसोटा','किसान','पत्थर','वही','रूप!','चूरमा','भोग','पता'];
WAVECOLS=['#b5602f','#d98a4a','#e8b36a','#f6dca4'];
let IMG={};const GB=1340;
const SAF='#e8742a',SAF2='#c9541c',SILV='#f4efe6';
function gada(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);paper(g,gg=>{gg.beginPath();gg.rect(-7,-10,14,170)},'#8a5a2b',{rim:3});
  paper(g,gg=>{gg.beginPath();gg.ellipse(0,-58,46,56,0,0,6.28)},'#e0b23a',{rim:4,inner:g2=>{g2.strokeStyle='#a87a1a';g2.lineWidth=5;for(let i=-1;i<=1;i++){g2.beginPath();g2.ellipse(0,-58+i*22,46,8,0,0,6.28);g2.stroke()}g2.fillStyle='rgba(255,255,255,.35)';g2.beginPath();g2.ellipse(-14,-76,10,16,0,0,6.28);g2.fill()}});
  paper(g,gg=>{gg.beginPath();gg.moveTo(-8,-112);gg.lineTo(0,-136);gg.lineTo(8,-112);gg.closePath()},'#e0b23a',{rim:2});g.restore()}
function hanuman(o={}){return person({skin:SAF,top:SAF,dhoti:'#d6402e',sash:'#f2c14e',trim:'#f2c14e',crown:'mukut',hair:'#3a2418',crownCol:'#f2c14e',
  moustache:true,moustacheCol:SILV,beard:SILV,eyes:'open',necklace:'flower',armL:'down',armR:'up',tilak:'U',
  back:g=>{g.save();g.lineCap='round';g.strokeStyle='#fbf4e4';g.lineWidth=34;g.beginPath();g.moveTo(290,440);g.bezierCurveTo(400,420,410,260,360,200);g.quadraticCurveTo(330,170,350,140);g.stroke();g.strokeStyle=SAF2;g.lineWidth=22;g.stroke();g.restore()},
  itemR:(g,x,y)=>gada(g,x+4,y+10,1.0),
  itemL:(g,x,y)=>{if(o.bless){paper(g,gg=>{gg.beginPath();gg.ellipse(x,y-8,22,30,0,0,6.28)},SAF,{rim:3})}}})}
function ox(dir=1){const [c,g]=mk(420,320);const col='#e9e2d4';g.save();if(dir<0){g.translate(420,0);g.scale(-1,1)}
  [[90],[130],[260],[300]].forEach(([lx])=>paper(g,gg=>{gg.beginPath();rrG(gg,lx,190,30,120,12)},col,{rim:4}));
  paper(g,gg=>{gg.beginPath();gg.ellipse(200,180,140,66,0,0,6.28)},col,{rim:6,inner:g2=>{g2.fillStyle='rgba(120,100,80,.18)';g2.fillRect(60,200,280,60)}});
  paper(g,gg=>{gg.beginPath();gg.moveTo(130,118);gg.quadraticCurveTo(160,70,200,110);gg.closePath()},col,{rim:4});
  paper(g,gg=>{gg.beginPath();gg.ellipse(345,150,46,56,.2,0,6.28)},col,{rim:5});
  paper(g,gg=>{gg.beginPath();gg.moveTo(330,104);gg.quadraticCurveTo(300,60,320,40);gg.lineTo(330,46);gg.quadraticCurveTo(320,70,344,100);gg.closePath();gg.moveTo(362,104);gg.quadraticCurveTo(392,60,372,40);gg.lineTo(362,46);gg.quadraticCurveTo(372,70,350,100);gg.closePath()},'#b5602f',{rim:3});
  g.fillStyle='#14223a';g.beginPath();g.arc(360,140,6,0,6.28);g.fill();g.fillStyle='#d6402e';g.fillRect(310,170,70,12);g.fillStyle='#f2c14e';g.beginPath();g.arc(345,188,9,0,6.28);g.fill();
  paper(g,gg=>{gg.beginPath();gg.moveTo(62,170);gg.quadraticCurveTo(30,220,46,280);gg.lineTo(56,278);gg.quadraticCurveTo(46,226,74,180);gg.closePath()},col,{rim:2});g.restore();return c}
function makeArt(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1200);sk.addColorStop(0,'#f6a96b');sk.addColorStop(.55,'#fbd3a0');sk.addColorStop(1,'#fdeccb');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    paper(g,gg=>{gg.beginPath();gg.arc(250,520,92,0,6.28)},'#ffd56b',{rim:8,rimCol:'#fff3d6'});
    for(let i=0;i<5;i++)paper(g,gg=>{const cx=hash(i*3)*1080,cy=180+hash(i+5)*320;gg.beginPath();gg.ellipse(cx,cy,140,30,0,0,6.28)},'#fff1dc',{rim:3});
    const dune=(y,col,amp,ph)=>paper(g,gg=>{gg.beginPath();gg.moveTo(0,1920);for(let i=0;i<=24;i++)gg.lineTo(i*45,y+Math.sin(i*.45+ph)*amp);gg.lineTo(1080,1920);gg.closePath()},col,{rim:5,rimCol:'#fbe7c3'});
    dune(1080,'#e6b072',40,1);dune(1160,'#d99a58',34,2.4);dune(1250,'#e9b97e',28,4);
    speck(g,1400,['#b5783e','#f6dcb0','#c98d4f'],0,1080,1080,840,2.2,.5,7);fibre(g,1080,1920,700,.05);IMG.bg=c}
  {const [c,g]=mk(1500,260);paper(g,gg=>{gg.beginPath();gg.moveTo(0,260);for(let i=0;i<=30;i++)gg.lineTo(i*50,150+Math.sin(i*.6)*40+hash(i)*20);gg.lineTo(1500,260);gg.closePath()},'#d7a066',{rim:4,rimCol:'#fbe7c3'});
    for(let i=0;i<5;i++){const tx=150+i*300;paper(g,gg=>{gg.beginPath();gg.rect(tx-6,60,12,90)},'#7a5a3e',{rim:2});paper(g,gg=>{gg.beginPath();gg.ellipse(tx,60,46,26,0,0,6.28)},'#7f9a4a',{rim:3})}IMG.far=c}
  {const [c,g]=mk(760,980);// temple
    paper(g,gg=>{gg.beginPath();gg.rect(30,860,700,110)},'#f1e6d2',{rim:6,inner:g2=>{g2.fillStyle='#d6402e';for(let i=0;i<14;i++){g2.beginPath();g2.arc(60+i*50,915,10,0,6.28);g2.fill()}}});
    paper(g,gg=>{gg.beginPath();gg.rect(110,520,540,340)},'#fbf6ee',{rim:6,inner:g2=>{g2.fillStyle='#f2c14e';g2.fillRect(110,520,540,26);for(let i=0;i<5;i++){g2.fillStyle='#ead9bd';g2.fillRect(140+i*110,560,30,300)}}});
    paper(g,gg=>{gg.beginPath();gg.moveTo(300,860);gg.lineTo(300,660);gg.quadraticCurveTo(380,590,460,660);gg.lineTo(460,860);gg.closePath()},'#3a1e14',{rim:5});
    paper(g,gg=>{gg.beginPath();gg.moveTo(170,520);gg.quadraticCurveTo(200,240,380,110);gg.quadraticCurveTo(560,240,590,520);gg.closePath()},'#fff8ee',{rim:7,inner:g2=>{g2.strokeStyle='rgba(180,140,90,.35)';g2.lineWidth=5;for(let i=0;i<8;i++){g2.beginPath();g2.moveTo(170+i*8,520-i*48);g2.lineTo(590-i*8,520-i*48);g2.stroke()}g2.fillStyle='#e8742a';g2.fillRect(176,496,408,18)}});
    paper(g,gg=>{gg.beginPath();gg.ellipse(380,104,34,22,0,0,6.28)},'#f2c14e',{rim:4});paper(g,gg=>{gg.beginPath();gg.rect(376,10,6,90)},'#7a5a3e',{rim:2});
    paper(g,gg=>{gg.beginPath();gg.moveTo(382,14);gg.lineTo(470,36);gg.lineTo(382,64);gg.closePath()},'#e8742a',{rim:3});
    [[90,600],[670,600]].forEach(([a,b])=>paper(g,gg=>{gg.beginPath();gg.moveTo(a-50,b+260);gg.quadraticCurveTo(a-40,b+30,a,b-40);gg.quadraticCurveTo(a+40,b+30,a+50,b+260);gg.closePath()},'#fbf2e2',{rim:5,inner:g2=>{g2.fillStyle='#e8742a';g2.fillRect(a-50,b+40,100,10)}}));
    IMG.temple=c}
  IMG.han=hanuman();IMG.hanB=hanuman({bless:1});
  IMG.saint=person({skin:'#c68a5e',top:'#f7f1e3',dhoti:'#f7f1e3',sash:'#e8742a',beard:'#eeeae2',crown:'hair',hair:'#e8e4dc',necklace:'rudraksha',tilak:'U',eyes:'happy',armL:'up',armR:'up',anklet:false,earrings:false});
  IMG.farmer=person({skin:'#9c6a44',top:'#fdf6e8',dhoti:'#fdf6e8',sash:'#2e7f9b',crown:'pagdi',crownCol:'#e0632e',moustache:true,eyes:'open',armL:'up',armR:'up',anklet:false,earrings:false,
    front:g=>{g.save();g.strokeStyle='#7a2e2e';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(210,228,11,.4,2.74);g.stroke();g.restore()}});
  IMG.wife=person({skin:'#b27a52',top:'#c0392b',dhoti:'#e85d75',sash:'#f2c14e',crown:'hair',hair:'#1d1a24',eyes:'happy',armL:'up',armR:'up',necklace:'flower',
    back:g=>{paper(g,gg=>{gg.beginPath();gg.moveTo(110,190);gg.quadraticCurveTo(100,60,210,70);gg.quadraticCurveTo(320,60,310,190);gg.lineTo(330,470);gg.lineTo(90,470);gg.closePath()},'#f2a03d',{rim:5,inner:g2=>{g2.fillStyle='#d6402e';g2.fillRect(80,450,260,20)}})},
    front:g=>{g.save();g.strokeStyle='#f2c14e';g.lineWidth=8;g.beginPath();g.arc(210,180,92,3.5,5.9);g.stroke();g.restore()}});
  IMG.oxL=ox(1);
  {const [c,g]=mk(380,200);// plough
    paper(g,gg=>{gg.beginPath();gg.moveTo(20,40);gg.lineTo(300,120);gg.lineTo(296,134);gg.lineTo(16,54);gg.closePath()},'#8a5a2b',{rim:3});
    paper(g,gg=>{gg.beginPath();gg.moveTo(280,110);gg.lineTo(340,190);gg.lineTo(300,190);gg.lineTo(268,124);gg.closePath()},'#9aa0aa',{rim:3});
    paper(g,gg=>{gg.beginPath();gg.rect(10,10,14,70)},'#8a5a2b',{rim:3});IMG.plough=c}
}
function setup(){makeArt();D3.addSet('sal',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[
  {k:'far',img:IMG.far,w:1500,x:540,by:1110,z:-2.8,cols:6,t0:0,snap:false},
  {k:'temple',img:IMG.temple,mode:'band',bands:5,w:640,x:540,by:GB,z:-1.2,cols:7,t0:.25,step:.22},
  {k:'han',img:IMG.han,mode:'card',w:300,x:540,by:GB,z:.9,anim:'pop',t0:1.2},
  {k:'saint',img:IMG.saint,mode:'card',w:220,x:250,by:GB,z:.4,anim:'pop',t0:1.4},
  {k:'oxen',img:IMG.oxL,mode:'card',w:300,x:850,by:GB,z:.2,anim:'pop',t0:1.5}]});}
// ---------- helpers ----------
function fig(im,cx,feet,w,l,o={}){if(l<=0)return;const p=back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet+(o.bob?Math.sin((o.t||0)*o.bob)*5:0));x.scale(p*(o.flip?-1:1),p);x.rotate(o.rot||0);x.globalAlpha=cl(l/.1)*(o.a??1);
  x.fillStyle='rgba(90,50,20,.25)';x.beginPath();x.ellipse(0,0,w*.42,w*.07,0,0,6.28);x.fill();x.shadowColor='rgba(60,30,0,.28)';x.shadowBlur=16;x.shadowOffsetY=8;if(o.filt)x.filter=o.filt;x.drawImage(im,-w/2,-h,w,h);x.restore()}
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03,sh='#7a2e10'){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle=sh;x.fillText(txt,9,9);x.lineJoin='round';x.strokeStyle=sh;x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
function rangoli(a){if(a<=0)return;x.save();x.globalAlpha=a;const cols=['#d6402e','#f2c14e','#2e7f9b','#e8742a'];for(let i=0;i<22;i++){x.fillStyle=cols[i%4];[[30+i*48,40],[30+i*48,1880]].forEach(([px,py])=>{x.beginPath();x.arc(px,py,9,0,6.28);x.fill()})}
  for(let j=0;j<38;j++){x.fillStyle=cols[j%4];[[22,40+j*48],[1058,40+j*48]].forEach(([px,py])=>{x.beginPath();x.arc(px,py,8,0,6.28);x.fill()})}x.restore()}
function sandBg(top='#fbd3a0',bot='#e6b072',hz=1150){const g=x.createLinearGradient(0,0,0,hz);g.addColorStop(0,top);g.addColorStop(1,'#fdeccb');x.fillStyle=g;x.fillRect(0,0,W,hz);x.fillStyle=bot;x.fillRect(0,hz,W,H-hz);
  x.save();x.strokeStyle='rgba(120,70,30,.28)';x.lineWidth=6;for(let i=0;i<9;i++){const yy=hz+40+i*i*9+i*30;x.beginPath();x.moveTo(0,yy);x.quadraticCurveTo(540,yy-20,W,yy);x.stroke()}x.restore();speckC(0,hz,W,H-hz,400,['#b5783e','#f6dcb0'],3)}
function sandT(A,B,p,t){A();const e=eio(p);x.save();x.beginPath();x.moveTo(-200,H);x.lineTo(-200+(W+800)*e,H);x.lineTo(-200+(W+800)*e-600,0);x.lineTo(-200,0);x.closePath();x.clip();B();x.restore();
  x.save();for(let i=0;i<160;i++){const yy=hash(i)*H,xx=-200+(W+800)*e-600*(1-yy/H)+(hash(i+3)-.5)*120;x.globalAlpha=.7*Math.sin(p*3.14);x.fillStyle=['#e6b072','#c98d4f','#fbe7c3'][i%3];x.beginPath();x.arc(xx,yy,4+hash(i+9)*9,0,6.28);x.fill()}x.restore()}
const TR0=TR;TR=function(k,A,B,p,t){if(k==='sand')return sandT(A,B,p,t);if(k==='diya')return flashT(A,B,p,'255,190,90');return TR0(k,A,B,p,t)};
function glow(cx,cy,r,a,col='255,210,120'){if(a<=0)return;x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(cx,cy,10,cx,cy,r);g.addColorStop(0,`rgba(${col},${.8*a})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2);x.restore()}
function diya(cx,cy,s,t){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#b5602f';x.beginPath();x.ellipse(0,0,36,14,0,0,3.14);x.fill();x.fillStyle='#8a4a22';x.beginPath();x.ellipse(0,0,36,8,0,0,6.28);x.fill();x.restore();flame(x,cx,cy-6*s,.5*s,t);glow(cx,cy-20*s,70*s,.8)}
function thali(cx,cy,s,t,steam=1){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#d9b45a';x.beginPath();x.ellipse(0,0,110,34,0,0,6.28);x.fill();x.fillStyle='#f2d27a';x.beginPath();x.ellipse(0,-4,96,26,0,0,6.28);x.fill();
  x.fillStyle='#c98d3a';x.beginPath();x.ellipse(0,-22,60,30,0,3.14,6.28);x.fill();x.fillStyle='#e0a84e';for(let i=0;i<12;i++){x.beginPath();x.arc(-40+hash(i)*80,-30+hash(i+4)*-20,7,0,6.28);x.fill()}
  if(steam){x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=6;x.lineCap='round';for(let i=0;i<3;i++){const ph=(t*.7+i/3)%1;x.globalAlpha=1-ph;x.beginPath();x.moveTo(-30+i*30,-50-ph*60);x.bezierCurveTo(-45+i*30,-80-ph*60,-15+i*30,-100-ph*60,-30+i*30,-130-ph*60);x.stroke()}}x.restore()}
function field(t,sun='#ffd56b',top='#fbc58a',ground='#d99a58'){sandBg(top,ground,1080);x.save();x.fillStyle=sun;x.beginPath();x.arc(820,420,80,0,6.28);x.fill();x.restore();
  x.save();x.strokeStyle='rgba(110,60,25,.4)';x.lineWidth=10;for(let i=0;i<7;i++){x.beginPath();x.moveTo(0,1180+i*95);x.lineTo(W,1150+i*100);x.stroke()}x.restore()}
function ploughTeam(px,feet,l,t,stop){const bob=stop?0:Math.sin(t*8)*5;fig(IMG.oxL,px+330,feet-14+bob,430,l);fig(IMG.plough,px+60,feet+40,320,l,{rot:.08});fig(IMG.farmer,px-80,feet+bob*.5,300,l)}
function murtiRise(cx,gy,l,t){if(l<=0)return;const r=eo(l/1.1);glow(cx,gy-150,420,cl(l/.4));x.save();x.beginPath();x.rect(0,0,W,gy);x.clip();fig(IMG.hanB,cx,gy+380*(1-r),260,1,{});x.restore();
  x.fillStyle='#8a5a2b';x.beginPath();x.ellipse(cx,gy,170,26,0,0,6.28);x.fill();for(let i=0;i<8;i++){const a=i/8*6.28;x.fillStyle='#b5783e';x.beginPath();x.arc(cx+Math.cos(a)*(150+r*30),gy+Math.sin(a)*20-r*20,12,0,6.28);x.fill()}
  if(l>.6)sparkles(cx,gy-260,240,t,10)}
// ---------- scenes ----------
function S1(lt,t){SETN='sal';const k=eio(lt/6);d3f(99,t,{el:.07,dist:.78-.06*k,az:-.06+.1*k,ly:.55},{over:{saint:{hide:1},oxen:{hide:1}}});rangoli(1);
  diya(330,1360,1,t);diya(750,1360,1,t);
  tape('हनुमान जी... दाढ़ी-मूँछ के साथ!',490,250,60,cl(lt/.25+.6),{seed:3});
  const [hx,hy]=D3.project('sal','han',.62);if(lt>R(1)-.2)redCircle(hx,hy+38,80,52,(lt-R(1)+.2)/.5);
  if(lt>R(2)-.1)chip('✨ ऐसा रूप — बहुत कम दिखता है',490,430,44,(lt-R(2)+.1)/.3,'#fff','#7a2e10',.03)}
function S2(lt,t){const T=k=>R(k)-R(4);field(t);const stop=lt>T(7)-.1;const px=120+Math.min(lt,T(7))*60;ploughTeam(px,1320,lt+.3,t,stop);
  tape('कहते हैं...',300,250,64,cl(lt/.25),{seed:5,fill:'#fff'});
  if(lt>T(6)-.1)chip('🌾 खेत में हल चल रहा था',540,430,46,(lt-T(6)+.1)/.3,'#2e7f9b','#fff',-.03);
  if(stop){const l=lt-T(7)+.1;murtiRise(560,1350,l-.15,t);slam('ज़मीन से निकली!',540,640,88,l-.3,'#fff')}}
function S3(lt,t){SETN='sal';const T=k=>R(k)-R(8);const bl=lt*1.25,k=eio(lt/3.4);d3f(bl,t,{el:.09-.03*k,dist:.98-.16*k,az:.12-.16*k,ly:.5},{over:{saint:{hide:1},oxen:{hide:1}}});rangoli(cl(lt/.5));
  chip('📍 चूरू, राजस्थान',490,420,48,(lt-.1)/.3,'#fff','#111',.03);
  if(lt>T(9)-.1)tape('सालासर बालाजी धाम',490,250,84,cl((lt-T(9)+.1)/.3),{seed:11});
  if(lt>2.0){diya(330,1360,1,t);diya(750,1360,1,t)}}
function hFace(cx,cy,s,t){x.save();x.translate(cx,cy);x.scale(s,s);x.drawImage(IMG.han,0,0,420,330,-210,-200,420,330);x.restore()}
function S4(lt,t){const T=k=>R(k)-R(10);dots('#e8a15a','#fdf3e1');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#fbd3a0');g.addColorStop(1,'#e6b072');x.fillStyle=g;x.fillRect(x0,y0,w,h);x.drawImage(IMG.han,x0+40,y0+80,w-80,(w-80)*640/420)},330,880,54,560);
  tape('दाढ़ी-मूँछ क्यों? 🤔',480,215,64,cl(lt/.3),{seed:21});
  redCircle(334,690,100,62,(lt-T(11)+.2)/.5);
  qmarks(lt,[[720,470,.2],[960,560,-.25],[975,800,.1]]);
  fig(IMG.saint,850,1250,220,lt-T(12)+.1,{bob:2.2,t});
  if(lt>T(12)-.1)chip('जवाब: एक भक्त की विनती 🙏',480,1290,44,(lt-T(12)+.1)/.3,'#FFD43B','#111',-.02);
  const a=T(14)-.3,b=T(17)+.1;if(lt>a&&lt<b){x.save();x.globalAlpha=cl((b-lt)/.2);subCTA(lt-a,470,1180);x.restore()}
  if(lt>T(14)-.1&&lt<T(15))tape('कमेंट में जवाब ✍️',700,1060,46,cl((lt-T(14)+.1)/.3),{fill:'#fff',seed:23,rot:.03})}
function nightSky(t,a=1){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3b2a6b');g.addColorStop(.6,'#c4628a');g.addColorStop(1,'#f6a96b');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<40;i++){const tw=.5+.5*Math.sin(t*3+i);x.globalAlpha=tw*.8;x.fillStyle='#fff';x.beginPath();x.arc(hash(i)*W,hash(i+2)*900,2+tw*2,0,6.28);x.fill()}x.globalAlpha=1;
  x.fillStyle='#d99a58';x.beginPath();x.moveTo(0,H);for(let i=0;i<=20;i++)x.lineTo(i*54,1420+Math.sin(i*.5)*30);x.lineTo(W,H);x.fill()}
function S5(lt,t){const T=k=>R(k)-R(17);nightSky(t);
  fig(IMG.saint,300,1500,300,lt+.2,{t});
  const v=lt-T(19)+.2;if(v>0){const r=eo(v/.8);glow(700,780,520*r,1);x.save();x.globalAlpha=cl(v/.4);x.fillStyle='rgba(255,240,210,.85)';x.beginPath();x.arc(700,780,250*r,0,6.28);x.fill();x.restore();
    if(r>.3){x.save();x.beginPath();x.arc(700,780,245*r,0,6.28);x.clip();x.drawImage(IMG.han,700-170,780-200,340,518);x.restore()}sparkles(700,780,300,t,12)}
  tape('संत मोहनदास जी',480,250,70,cl(lt/.25+.2),{seed:31,fill:'#fff'});
  if(lt>T(19))chip('दर्शन — इसी रूप में ✨',700,1120,44,(lt-T(19))/.3,'#FFD43B','#111',.03);
  if(lt>T(20)-.1){const p=back((lt-T(20)+.1)/.35);x.save();x.translate(330,980);x.scale(p,p);x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=16;rr(-250,-80,500,160,30);x.fill();x.beginPath();x.moveTo(-40,78);x.lineTo(-10,130);x.lineTo(20,78);x.fill();x.shadowColor='transparent';
    x.fillStyle='#7a2e10';x.font=F(800,40);x.textAlign='center';x.textBaseline='middle';x.fillText('"प्रभु, इसी रूप में',0,-24);x.fillText('प्रकट होना 🙏"',0,28);x.restore()}}
function S6(lt,t){const T=k=>R(k)-R(23);field(t,'#fff3b0','#ffd9a0','#e0a868');const stop=lt>T(25)-.1;const px=110+Math.min(lt,T(25))*55;ploughTeam(px,1320,lt+.3,t,stop);
  slam('सन 1754',300,300,96,lt+.05,'#fff',-.04);chip('संवत 1811',300,420,40,(lt-.3)/.3,'#fff','#111',.03);
  if(lt>T(24)-.1)chip('📍 आसोटा गाँव',760,330,46,(lt-T(24)+.1)/.3,'#2e7f9b','#fff',.03);
  if(stop){const l=lt-T(25)+.1;dust(560,1340,l,8);chip('ठक! 🪨',800,560,52,l/.3,'#fff','#7a2e10',-.05);murtiRise(560,1350,lt-T(26)+.1,t)}
  if(lt>T(27)-.1)slam('वही रूप!',540,700,110,lt-T(27)+.1,'#ffd56b')}
function S7(lt,t){const T=k=>R(k)-R(28);sandBg('#fbe2b8','#e6b072',1180);rangoli(1);
  glow(620,950,520,.7);fig(IMG.hanB,690,1290,380,1,{});
  fig(IMG.wife,290,1310,330,lt+.25,{});thali(380,1060,1.0,t);
  tape('बाजरे का चूरमा 🍯',480,250,70,cl(lt/.25),{seed:41});
  if(lt>T(29)-.1){chip('आज भी यहाँ 🙏',780,420,48,(lt-T(29)+.1)/.3,'#d6402e','#fff',.03);for(let i=0;i<4;i++){const l=lt-T(30)-i*.15;if(l>0){x.save();x.globalAlpha=cl(l/.2);thali(560+i*130,1560,.55*back(l/.3),t,i%2);x.restore()}}}
  if(lt>T(30))chip('चूरमे का भोग ✓',480,540,52,(lt-T(30))/.3,'#FFD43B','#111',-.02)}
const OAT=P[31]-.1,OC={c:P[33]-OAT,n:P[34]-OAT,s:P[35]-OAT-.6,e:99,cmt:'जय सालासर बालाजी 🙏',t1:'चूरमे वाली बात पता थी?',t2:'अगला धाम 🔒',f2:'#f2a03d',ch:''};
function S8(lt,t){SETN='sal';outroCTA(lt,t,f=>{d3f(99,t,{el:.06,dist:.86,az:-.06+.05*Math.sin(lt*.3),ly:.5},{over:{saint:{hide:1},oxen:{hide:1},han:{hide:1}},fold:f});rangoli(1);
    fig(IMG.han,850,1770,250,lt-.2,{bob:2,t});thali(640,1745,.6,t)},OC)}
const SCN=[{at:0,f:S1},{at:P[4]-.1,f:S2,tr:'sand',d:.5},{at:P[8]-.1,f:S3,tr:'diya',d:.4},{at:P[10]-.1,f:S4,tr:'slide',d:.45},
  {at:P[17]-.1,f:S5,tr:'sand',d:.55},{at:P[23]-.1,f:S6,tr:'diya',d:.4},{at:P[28]-.1,f:S7,tr:'iris',d:.5},{at:P[31]-.1,f:S8,tr:'sand',d:.55}];
function events(){
  ev(.02,'boom',.25);ev(.05,'tape');ev(.4,'bell',.5);ev(R(1)-.2,'scribble');ev(R(2),'slap');
  ev(R(4)-.4,'whoosh',.4);ev(R(4),'tape');ev(R(4)+.3,'stone',.3);ev(R(6),'slap');ev(R(7)-.1,'stone');ev(R(7)+.1,'rumble',.5);ev(R(7)+.25,'sparkle',.6);ev(R(7)+.3,'stamp',.6);
  ev(R(8)-.3,'whoosh',.4);buildEv('sal',R(8)-.1,1/1.25);ev(R(8),'slap');ev(R(9),'tape');ev(R(9),'bell',.5);
  ev(R(10)-.4,'whoosh',.4);ev(R(10),'tape');ev(R(11),'scribble');[.4,.6,.8].forEach(d=>ev(R(10)+d,'pop'));ev(R(12),'slap');ev(R(14)-.3,'pop');ev(R(14)+.2,'click');ev(R(16),'bell',.6);
  ev(R(17)-.4,'whoosh',.4);ev(R(17),'tape');ev(R(19)-.2,'swell',.6);ev(R(19),'sparkle',.6);ev(R(19)+.1,'slap');ev(R(20),'pop');
  ev(R(23)-.3,'boom',.3);ev(R(23),'stamp',.6);ev(R(24),'slap');ev(R(25)-.1,'stone');ev(R(25),'slap');ev(R(26),'rumble',.5);ev(R(26)+.2,'sparkle',.6);ev(R(27),'stamp',.7);
  ev(R(28)-.4,'whoosh',.4);ev(R(28),'tape');ev(R(28)+.3,'pop');ev(R(29),'slap');for(let i=0;i<4;i++)ev(R(30)+i*.15,'pop',.4);ev(R(30)+.1,'slap');
  outroEv(OAT,OC);
}
