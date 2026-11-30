// Hornbill — the mother who seals herself in. Recipe "rainforest papercraft": greens/teal daylight, tree cut-away explainer on kraft notebook,
// festival screen. Characters: mother + father hornbill, chick, snake (predator), Naga dancer with hornbill-feather headgear.
const ASSETS=[];SETN='forest';const RAAZ=P[21],OUTRO=P[35];
KEYW=['माँ','क़ैद','महीनों','चोंच','मिट्टी','दरार','पिता,','दर्जनों','धनेश','हॉर्नबिल!','नागालैंड','फ़ेस्टिवल।','क्यों','सुरक्षा!','अंडे','साँप','गूदे','बीट','ख़ुद','मजबूर','तोड़कर,','ताक़त','सतर्कता','"हॉर्नबिल"'];
WAVECOLS=['#2f6f40','#4f8f55','#f2c14e','#cfe8b0'];
let IMG={};
function makeArt(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1300);sk.addColorStop(0,'#9fd3d6');sk.addColorStop(.6,'#d8eed2');sk.addColorStop(1,'#f3f0d8');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    paper(g,gg=>{gg.beginPath();gg.arc(820,330,90,0,6.28)},'#fff1b0',{rim:8});
    [[0,1000,'#8fbf9a'],[0,1080,'#6fa47c'],[0,1160,'#4f8a5f']].forEach(([x0,y0,col],k)=>paper(g,gg=>{gg.beginPath();gg.moveTo(0,1300);for(let i=0;i<=12;i++)gg.lineTo(i*90,y0-60*Math.sin(i*.9+k*2)-40*hash(i+k));gg.lineTo(1080,1300);gg.closePath()},col,{rim:5}));
    const gr=g.createLinearGradient(0,1280,0,1920);gr.addColorStop(0,'#6f9a4f');gr.addColorStop(1,'#4c7a3a');g.fillStyle=gr;g.fillRect(0,1280,1080,640);speck(g,2400,['#3a5f2a','#a8d07a','#8a6a3a'],0,1280,1080,640,2.4,.4,3);fibre(g,1080,1920,1200,.05);IMG.bg=c}
  {const [c,g]=mk(1500,560);for(let i=0;i<10;i++){const tx=hash(i*3)*1500,h=300+hash(i)*240;paper(g,gg=>{gg.beginPath();gg.rect(tx-14,560-h,28,h)},'#6d5a42',{rim:3});
      for(let k=0;k<4;k++)paper(g,gg=>{gg.beginPath();gg.ellipse(tx+(k-1.5)*40,560-h+20-k*10,80,50,0,0,6.28)},['#3f7f4a','#2f6f40','#5a9a5a'][k%3],{rim:3})}IMG.far=c}
  // hero tree with sealed hole + branch
  IMG.tree=treeArt({w:620,h:1100,hole:true,holeDraw:(g,hx,hy)=>{paper(g,gg=>{gg.beginPath();gg.ellipse(hx,hy,52,70,0,0,6.28)},'#9a7448',{rim:3,inner:g2=>{speck(g2,200,['#6a4a2a','#c9a06a'],hx-60,hy-80,120,160,3,.6,4);g2.fillStyle='#1a120c';g2.fillRect(hx-5,hy-40,10,80)}});
    paper(g,gg=>{gg.beginPath();gg.moveTo(hx+40,hy+120);gg.lineTo(hx+250,hy+90);gg.lineTo(hx+250,hy+112);gg.lineTo(hx+40,hy+150);gg.closePath()},'#6d5238',{rim:4})}});
  IMG.mom=hornbillArt();IMG.dad=hornbillArt({head:'#f6edd2'});
  {const [c,g]=mk(220,200);paper(g,gg=>{gg.beginPath();gg.ellipse(110,120,70,60,0,0,6.28)},'#55535c',{rim:4});paper(g,gg=>{gg.beginPath();gg.ellipse(150,80,40,38,0,0,6.28)},'#efe3c4',{rim:4});paper(g,gg=>{gg.beginPath();gg.moveTo(176,74);gg.lineTo(216,96);gg.lineTo(176,96);gg.closePath()},'#f2c14e',{rim:3});g.fillStyle='#111';g.beginPath();g.arc(156,72,5,0,6.28);g.fill();IMG.chick=c}
  {const [c,g]=mk(140,110);paper(g,gg=>{gg.beginPath();gg.ellipse(70,55,52,42,0,0,6.28)},'#f6f2e6',{rim:4});IMG.egg=c}
  IMG.snake=snakeArt();
  IMG.naga=person({skin:'#c98a5a',top:'#1d1a24',topInner:g=>{g.fillStyle='#c0392b';for(let i=0;i<5;i++)g.fillRect(132,280+i*30,156,10)},dhoti:'#1d1a24',trim:'#c0392b',sash:'#c0392b',crown:'hornbill',eyes:'happy',sleeve:'#c98a5a',necklace:'pearl',itemR:(g,x,y)=>spear(g,x,y-20,.6),itemL:(g,x,y)=>shield(g,x,y-30,.8),armL:'down'});
  {const [c,g]=mk(1400,240);for(let i=0;i<22;i++){const px=hash(i*7)*1400,s=.6+hash(i)*.7;for(let k=0;k<5;k++)paper(g,gg=>{const a=-2.6+k*.5;gg.beginPath();gg.moveTo(px,240);gg.quadraticCurveTo(px+Math.cos(a)*60*s,240+Math.sin(a)*90*s,px+Math.cos(a)*120*s,240+Math.sin(a)*160*s);gg.quadraticCurveTo(px+Math.cos(a)*40*s,240+Math.sin(a)*60*s,px+8,240);gg.closePath()},['#3f7f4a','#5a9a5a','#2f6f40'][k%3],{rim:3})}IMG.front=c}
  const [t]=mk(4,4);IMG.dot=t;
}
const GB=1340,TX=430,TW=600,THOLE_Y=GB-(1100-1100*.52)*(TW/620);
function setup(){makeArt();D3.addSet('forest',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[
  {k:'far',img:IMG.far,w:1450,x:540,by:1240,z:-2.2,cols:6,t0:.1,snap:false},
  {k:'tree',img:IMG.tree,mode:'band',bands:6,rise:.5,w:TW,x:TX,by:GB,z:0,cols:4,t0:.3,step:.18},
  {k:'hole',img:IMG.dot,mode:'card',w:4,x:TX,by:THOLE_Y,z:.05,snap:false},
  {k:'dad',img:IMG.dad,mode:'card',w:300,x:TX+175,by:GB-(1100-668)*(TW/620),z:.25,snap:false,anim:'pop',t0:1.2},
  {k:'front',img:IMG.front,w:1300,x:540,by:GB+190,z:3.4,cols:6,t0:1.0,snap:false}]});}
// cut-away trunk with cavity (2D)
function cutaway(cx,cy,s,wallP,o={}){x.save();x.translate(cx,cy);x.scale(s,s);
  x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=18;x.shadowOffsetY=10;x.fillStyle='#7a5a3e';x.beginPath();x.moveTo(-230,620);x.lineTo(-200,-620);x.lineTo(200,-620);x.lineTo(230,620);x.closePath();x.fill();x.shadowColor='transparent';
  x.fillStyle='#c9a27a';x.beginPath();x.moveTo(-180,600);x.lineTo(-160,-600);x.lineTo(160,-600);x.lineTo(180,600);x.closePath();x.fill();
  x.strokeStyle='rgba(120,80,50,.35)';x.lineWidth=4;for(let i=0;i<7;i++){x.beginPath();x.moveTo(-150+i*50,-600);x.bezierCurveTo(-170+i*50,-200,-130+i*50,200,-160+i*50,600);x.stroke()}
  x.fillStyle='#3a2a1c';x.beginPath();x.ellipse(-10,0,130,230,0,0,6.28);x.fill();
  // entrance tunnel to the right
  x.fillStyle='#3a2a1c';x.fillRect(100,-60,78,120);
  if(o.inside)o.inside();
  // mud wall at entrance
  if(wallP>0){const h=120*cl(wallP);x.fillStyle='#9a7448';x.fillRect(150,60-h,30,h);speckC(150,60-h,30,h,40,['#6a4a2a','#c9a06a'],8);if(wallP>=1){x.fillStyle='#1a120c';x.fillRect(161,-36,8,72)}}
  x.restore()}
function S1(lt,t){const sk=x.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#bfe3d6');sk.addColorStop(1,'#e9f2d6');x.fillStyle=sk;x.fillRect(0,0,W,H);
  const k=eio(lt/4.6),s=1+.08*k;cutaway(470,880,s,.55+.45*cl(lt/4.4),{inside:()=>{x.drawImage(IMG.mom,-150,-110,280,194)}});
  tape('माँ ने ख़ुद को क़ैद किया! 🔒',470,250,66,cl(lt/.25+.6),{seed:3});
  chip('पेड़ के अंदर 🌳',300,420,46,(lt-P[1])/.3,'#111','#fff',-.03);chip('⏳ महीनों तक!',760,560,52,(lt-P[2])/.3,'#E23B3B','#fff',.04);
  arrowL(900,880,760,880,cl((lt-P[2])/.4),'#E23B3B',10);
}
function S2(lt,t){const sk=x.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#bfe3d6');sk.addColorStop(1,'#e9f2d6');x.fillStyle=sk;x.fillRect(0,0,W,H);
  const T=k=>P[k]-P[3];const wp=.55+.45*cl(lt/4.0);const s=1.9+.1*eio(lt/4.3);cutaway(330,880,s,wp,{inside:()=>{x.drawImage(IMG.mom,-120,-110,280,194)}});
  // pellets flying in
  for(let i=0;i<6;i++){const ph=lt*1.6-i*.35;if(ph>0&&ph<1){const px=980-ph*220,py=880+Math.sin(ph*3)*30-60+i*12;x.fillStyle='#9a7448';x.beginPath();x.arc(px,py,14,0,6.28);x.fill()}}
  tape('दरवाज़ा ख़ुद बंद करती है',470,250,62,cl(lt/.3),{seed:5});
  chip('🧱 अपनी चोंच से',760,480,48,(lt-T(4))/.3,'#fff','#111',.03);chip('🟫 मिट्टी से',760,1180,48,(lt-T(5))/.3,'#9a7448','#fff',-.03);
}
function S3(lt,t){const T=k=>P[k]-P[6];const k=eio(lt/4.4);const fly=cl((lt-T(7)+.3)/.8);
  d3f(99,t,{el:.06,dist:.8-.06*k,az:.1-.06*k,lx:-.1,ly:-.15},{over:{dad:{l:fly>0?2:-1,dx:(1-eo(fly))*.9,dy:(1-eo(fly))*.25+.02*Math.sin(t*12)*(lt>T(8)?1:0)}}});
  const [hx,hy]=D3.project('forest','hole',.5);
  tape('बस एक पतली दरार!',470,250,70,cl(lt/.3),{seed:7});redCircle(hx,hy,90,120,(lt-.2)/.5);
  if(lt>T(8)){const n=Math.min(40,Math.floor((lt-T(8))*14)+1);chip('🍒 '+n+' बार / दिन',760,560,54,(lt-T(8))/.3,'#FFD43B','#111',-.03);
    const ph=(lt*2)%1;x.fillStyle='#d6402e';x.beginPath();x.arc(hx+60-ph*50,hy-10,10,0,6.28);x.fill()}
  chip('👨 पिता खाना लाता है',300,420,44,(lt-T(7))/.3,'#111','#fff',.03);
}
function S4(lt,t){const T=k=>P[k]-P[9];
  if(lt<T(12)-.1){const bl=1.0+lt*1.3;const k=eio(lt/3.6);d3f(bl,t,{el:.12-.06*k,dist:1.05-.1*k,az:-.1+.15*k,lx:0,ly:.3},{});
    tape('धनेश = हॉर्नबिल 🐦',470,250,74,cl((lt-T(10))/.3),{seed:11});chip('चोंच पर "हेलमेट" जैसा उभार',470,400,42,(lt-T(10)-.5)/.3,'#fff','#111',.02);return}
  const l2=lt-T(12)+.1;const sk=x.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#f6c35b');sk.addColorStop(1,'#e7774a');x.fillStyle=sk;x.fillRect(0,0,W,H);
  for(let i=0;i<5;i++)paper(x,gg=>{gg.beginPath();gg.moveTo(i*240-80,1300);gg.lineTo(i*240+40,980-hash(i)*120);gg.lineTo(i*240+160,1300);gg.closePath()},'#7a4a2a',{rim:5});
  x.fillStyle='#5a3a22';x.fillRect(0,1290,W,640);
  const p=back(l2/.4);if(p>0){x.save();x.translate(540,1330);x.scale(1.25*p,1.25*p);x.drawImage(IMG.naga,-210,-640);x.restore()}
  sparkles(540,700,420,lt,14);
  tape('हॉर्नबिल फ़ेस्टिवल 🎉',470,250,72,cl((lt-T(13))/.3),{seed:13});chip('📍 नागालैंड • 1-10 दिसंबर',470,400,44,(l2-.1)/.3,'#111','#fff',-.02);
}
function S5(lt,t){dots('#2f6f40','#eef3df');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#9fd3d6');g.addColorStop(1,'#d8eed2');x.fillStyle=g;x.fillRect(x0,y0,w,h);const sc=.78+.04*cl(lt/8);x.drawImage(IMG.tree,x0+w/2-310*sc,y0+h-1100*sc+80,620*sc,1100*sc)},330,880,54,560);
  tape('ख़ुद को क़ैद क्यों?',470,215,70,cl(lt/.3),{seed:21});
  qmarks(lt,[[700,470,.2],[960,560,-.25],[975,800,.1]]);
  {const p=back((lt-.35)/.4);if(p>0){const kw=330*p,kh=kw*360/520,bob=Math.sin(lt*3.2)*8;x.save();x.translate(820,1090+bob);x.scale(-1,1);x.rotate(.06*Math.sin(lt*1.7));x.drawImage(IMG.dad,-kw/2,-kh,kw,kh);x.restore();if(lt>1.2)chip('🤔 पिता भी सोच में!',820,860,38,(lt-1.2)/.3,'#fff','#111',.04)}}
  tape('कमेंट में लिखो! ✍️',470,1300,54,cl((lt-(P[16]-P[14]))/.3),{fill:'#fff',seed:23,rot:.03});
  const a=P[18]-P[14]-.35,b=P[19]-P[14];if(lt>a&&lt<b+.2)subCTA(lt-a,470,1180);
  chip('जवाब: उस पतली दरार में 👇',600,1180,48,(lt-b-.3)/.3,'#FFD43B','#111',-.02);
}
function kraft(){x.fillStyle='#e6d3ad';x.fillRect(0,0,W,H);speckC(0,0,W,H,900,['#b89a6a','#fff6e0'],12);x.strokeStyle='rgba(120,90,50,.2)';x.lineWidth=2;for(let y=300;y<H;y+=60){x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()}}
function S6(lt,t){kraft();const T=k=>P[k]-P[21];
  cutaway(380,960,1.0,1,{inside:()=>{const e=cl((lt-T(23))/.4);if(e>0){x.globalAlpha=e;x.drawImage(IMG.egg,-90,100,100,80);x.drawImage(IMG.chick,0,60,140,128);x.globalAlpha=1}x.drawImage(IMG.mom,-150,-170,250,174)}});
  numSticker('1',880,330,(lt-.1)/.3);tape('राज़: सुरक्षा! 🛡️',470,215,70,cl((lt-T(22))/.3),{seed:31});
  if(lt>T(23))chip('🥚 अंडे + बच्चे',300,420,44,(lt-T(23))/.3,'#fff','#111',-.03);
  const sn=lt-T(25)+.4;if(sn>0){const p=eio(cl(sn/1.0));const sx=1100-p*330,bonk=sn>1.0?Math.sin((sn-1)*30)*6*Math.max(0,1-(sn-1)*2):0;x.drawImage(IMG.snake,sx+bonk,900,300,143);
    if(sn>1.0){chip('❌ अंदर नहीं घुस सकता',760,1100,44,(sn-1)/.3,'#E23B3B','#fff',.03);redCircle(380+165,960,50,80,(sn-1)/.5)}}
  chip('दरार = सिर्फ़ चोंच जितनी',470,1260,46,(lt-T(24))/.3,'#FFD43B','#111',-.02);
}
function S7(lt,t){kraft();const T=k=>P[k]-P[26];numSticker('2',880,330,(lt-.1)/.3);tape('दीवार की रेसिपी 🧱',470,215,66,cl(lt/.3),{seed:41});
  const items=[['🟫 मिट्टी','#9a7448',0],['🍒 फलों का गूदा','#d6402e',T(27)],['💩 बीट','#6b5a3a',T(27)+.6]];
  items.forEach(([lb,col,at],i)=>{const p=cl((lt-at)/.6);if(p<=0)return;const yy=430+i*150+eo(p)*0;chip(lb,300,yy+i*0,48,p/.5,col,'#fff',-.03+i*.03);if(p>=1&&p<3){const ph=((lt-at)*1.2)%1;x.save();x.globalAlpha=.8;x.fillStyle=col;x.beginPath();x.arc(560+ph*200,1000-ph*100,14,0,6.28);x.fill();x.restore()}});
  // bowl / wall forming
  // close-up of the nest hole in the trunk being sealed
  x.save();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=18;x.fillStyle='#7a5a3e';x.fillRect(560,500,420,1000);x.restore();x.strokeStyle='rgba(40,25,15,.35)';x.lineWidth=5;for(let i=0;i<7;i++){x.beginPath();x.moveTo(580+i*60,500);x.lineTo(570+i*62,1500);x.stroke()}
  x.fillStyle='#2a1c12';x.beginPath();x.ellipse(770,900,110,170,0,0,6.28);x.fill();
  const wl=cl((lt-T(26)+.2)/(T(28)-T(26)+.8));x.save();x.beginPath();x.ellipse(770,900,110,170,0,0,6.28);x.clip();x.fillStyle='#9a7448';x.fillRect(640,1080-wl*360,260,wl*360);speckC(640,700,260,380,300,['#6a4a2a','#c9a06a'],9);x.fillStyle='#e6d3ad';x.fillRect(640,0,260,1080-wl*360);x.restore();
  x.fillStyle='#2a1c12';x.beginPath();x.ellipse(770,900,110,170,0,0,6.28);x.lineWidth=6;x.strokeStyle='#5a4030';x.stroke();if(wl>=1){x.fillStyle='#1a120c';x.fillRect(764,820,12,160)}
  paper(x,gg=>{gg.beginPath();gg.moveTo(100,1120);gg.lineTo(580,1100);gg.lineTo(580,1150);gg.lineTo(100,1165);gg.closePath()},'#6d5238',{rim:5});
  x.drawImage(IMG.mom,190,880,380,263);
  chip('✓ माँ ख़ुद बनाती है',470,1550,50,(lt-T(28))/.3,'#7fe08a','#111',-.02);
  if(lt>T(29)){chip('कोई मजबूर नहीं करता',470,1640,50,(lt-T(29))/.3,'#111','#fff',.02)}
}
function S8(lt,t){kraft();
  const T=k=>P[k]-P[30];const br=lt-T(31);
  cutaway(380,960,1.0,br>0?1-cl(br/.4):1,{inside:()=>{const g2=cl(lt/1.2);x.drawImage(IMG.chick,-60,40,140+60*g2,128+55*g2)}});
  if(br>0){for(let i=0;i<10;i++){const a=hash(i)*6.28,d=br*400*(.5+hash(i+3));x.fillStyle='#9a7448';x.beginPath();x.arc(612+Math.cos(a)*d,960+Math.sin(a)*d+br*br*300,12,0,6.28);x.fill()}
    const p=eio(cl((br-.2)/.8));x.save();x.translate(630+p*260,940-p*300);x.rotate(-.2*p);x.drawImage(IMG.mom,-140,-97,280,194);x.restore();chip('💥 दीवार तोड़ी!',760,1150,50,br/.3,'#E23B3B','#fff',.03)}
  numSticker('3',880,330,(lt-.1)/.3);tape('और फिर… आज़ादी! 🎉',470,215,66,cl(lt/.3),{seed:51});
  chip('🐣 बच्चा बड़ा हुआ',300,420,44,(lt-.2)/.3,'#fff','#111',-.03);
}
function S9(lt,t){const sk=x.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#f6c35b');sk.addColorStop(1,'#e7774a');x.fillStyle=sk;x.fillRect(0,0,W,H);
  [[1000,'#8a5a3a'],[1120,'#6a4a2a']].forEach(([y0,col],k)=>paper(x,gg=>{gg.beginPath();gg.moveTo(0,1400);for(let i=0;i<=12;i++)gg.lineTo(i*90,y0-60*Math.sin(i*.8+k)-30*hash(i+k));gg.lineTo(1080,1400);gg.closePath()},col,{rim:5}));
  x.fillStyle='#5a3a22';x.fillRect(0,1290,W,640);
  const fx=-300+lt*360,fy=520+Math.sin(lt*2)*40;x.save();x.translate(fx,fy);x.rotate(Math.sin(lt*6)*.05);x.drawImage(IMG.dad,-170,-118,340,236);x.restore();
  const p=back((lt-.1)/.4);if(p>0){x.save();x.translate(540,1330);x.scale(1.2*p,1.2*p);x.drawImage(IMG.naga,-210,-640);x.restore()}
  tape('नागा परंपरा में सम्मान',470,250,64,cl(lt/.3),{seed:55});
  chip('💪 ताक़त',260,820,52,(lt-(P[34]-P[33]))/.3,'#FFD43B','#111',-.04);chip('👀 सतर्कता',820,820,52,(lt-(P[34]-P[33])-.5)/.3,'#fff','#111',.04);
}
const OAT=P[35]-.1,OC={c:P[36]-OAT,n:P[37]-OAT,s:P[38]-OAT-.3,e:P[40]-OAT,cmt:'हॉर्नबिल'};
function S10(lt,t){outroCTA(lt,t,f=>{d3f(99,t,{el:.06,dist:.92-.04*eo(lt/1.2),az:-.06+.07*Math.sin(lt*.3),ly:0},{});const p=back((lt-.3)/.5);if(p>0){x.save();x.translate(840,1612);x.scale(1.25*p,1.25*p);x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(-10,62,150,18,0,0,6.28);x.fill();x.rotate(.03*Math.sin(lt*2.5));x.drawImage(IMG.mom,-190,-180,380,263);x.restore()}},OC)}
const SCN=[{at:0,f:S1},{at:P[3]-.1,f:S2,tr:'slide',d:.4},{at:P[6]-.1,f:S3,tr:'iris',d:.5},{at:P[9]-.1,f:S4,tr:'flash',d:.3},{at:P[14]-.1,f:S5,tr:'page'},
  {at:P[21]-.1,f:S6,tr:'tear',d:.6},{at:P[26]-.1,f:S7,tr:'blinds',d:.6},{at:P[30]-.1,f:S8,tr:'slide',d:.4},{at:P[33]-.1,f:S9,tr:'iris',d:.5},{at:P[35]-.1,f:S10,tr:'flash',d:.4}];
function events(){
  ev(.02,'boom',.3);ev(.05,'tape');ev(P[1],'slap');ev(P[2],'stamp',.5);
  ev(P[3]-.3,'whoosh',.5);ev(P[3],'tape');for(let i=0;i<6;i++)ev(P[3]+.35+i*.6,'slap',.4);ev(P[4],'pop');ev(P[5],'pop');
  ev(P[6]-.5,'whoosh',.5);ev(P[6],'tape');ev(P[6]+.2,'scribble');ev(P[7]-.3,'flap',.8);ev(P[7]-.1,'flap',.7);for(let i=0;i<10;i++)ev(P[8]+i*.14,'tick',.4);ev(P[8],'slap');
  ev(P[9]-.4,'whoosh',.5);buildEv('forest',P[9]-.1-1.0/1.3,1/1.3);ev(P[10],'tape');ev(P[10]+.05,'sparkle');ev(P[12]-.15,'boom',.4);ev(P[12],'pop');ev(P[13],'tape');ev(P[13]+.1,'sparkle');
  ev(P[14]-.6,'page');ev(P[14],'tape');[.4,.6,.8].forEach(d=>ev(P[14]+d,'pop'));ev(P[14]+.35,'flap',.6);ev(P[18]-.35,'click');ev(P[18],'bell');ev(P[19]-.9,'riser');ev(P[19],'slap');
  ev(P[21]-.6,'rip');ev(P[22],'boom',.45);ev(P[22]+.05,'tape');ev(P[23],'pop');ev(P[25]-.4,'whoosh',.4);ev(P[25]+.6,'stone',.6);ev(P[25]+.6,'stamp',.5);ev(P[24],'slap');
  ev(P[26]-.6,'flip');ev(P[26],'tape');ev(P[26],'slap');ev(P[27],'slap');ev(P[27]+.6,'slap');ev(P[28]-.3,'rumble',.35);ev(P[28],'pop');ev(P[29],'slap');
  ev(P[30]-.4,'whoosh',.5);ev(P[30],'tape');ev(P[31],'boom',.5);ev(P[31]+.02,'stone',.7);ev(P[31]+.3,'flap',.8);ev(P[32],'sparkle');
  ev(P[33]-.5,'whoosh',.5);ev(P[33],'tape');ev(P[33]+.1,'pop');ev(P[34],'slap');ev(P[34]+.5,'slap');
  outroEv(OAT,OC);
}
