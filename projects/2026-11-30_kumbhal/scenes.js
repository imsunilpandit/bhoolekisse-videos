// Kumbhalgarh — India's Great Wall. Recipe "Rajasthan golden-hour": sandstone + Aravalli sunset, parchment map explainer, bar chart.
// Characters: Rana Kumbha (builder), Maharana Pratap, generic neutral soldiers (no community shown as villain), 8 horses.
const ASSETS=[];SETN='fort';const RAAZ=P[19],OUTRO=P[31];
KEYW=['"ग्रेट','वॉल"','छत्तीस','किलोमीटर','आठ','घोड़े,','सेना,','कुंभलगढ़','महाराणा','प्रताप!','गिरा','पानी','कुंभा','तेरह','सात','दरवाज़ों','कमी','यूनेस्को','दूसरी','प्रताप"'];
WAVECOLS=['#a0522d','#d2884a','#f2c14e','#ffe0a0'];
let IMG={};
const PRATAP=()=>person({skin:'#d9a074',top:'#9a6a3a',topInner:g=>{g.fillStyle='#c9a227';for(let i=0;i<4;i++)for(let j=0;j<5;j++){g.beginPath();g.arc(150+j*30,290+i*34,6,0,6.28);g.fill()}},dhoti:'#f2f0e8',sash:'#c0392b',crown:'pagdi',crownCol:'#e3762e',moustache:true,beard:'#3a2a22',eyes:'open',sleeve:'#9a6a3a',itemR:(g,x,y)=>spear(g,x,y-20,.62),itemL:(g,x,y)=>shield(g,x,y-30,.8)});
function makeArt(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1250);sk.addColorStop(0,'#f2a25a');sk.addColorStop(.55,'#f8cf8a');sk.addColorStop(1,'#fde8c0');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    paper(g,gg=>{gg.beginPath();gg.arc(300,520,110,0,6.28)},'#fff0b0',{rim:8});
    [[960,'#d9a273'],[1060,'#c48a5c'],[1160,'#a8734a']].forEach(([y0,col],k)=>paper(g,gg=>{gg.beginPath();gg.moveTo(0,1320);for(let i=0;i<=12;i++)gg.lineTo(i*90,y0-90*Math.abs(Math.sin(i*.7+k*1.7))-30*hash(i+k));gg.lineTo(1080,1320);gg.closePath()},col,{rim:5}));
    const sd=g.createLinearGradient(0,1300,0,1920);sd.addColorStop(0,'#d8b07a');sd.addColorStop(1,'#b88c58');g.fillStyle=sd;g.fillRect(0,1300,1080,620);speck(g,2400,['#8a6a3a','#f6e0b8'],0,1300,1080,620,2.2,.4,5);fibre(g,1080,1920,1200,.05);IMG.bg=c}
  // snaking wall over hills (wide band)
  {const [c,g]=mk(1600,700);const Y=xx=>420-160*Math.sin(xx/1600*Math.PI*2.2)-60*Math.sin(xx/300);
    paper(g,gg=>{gg.beginPath();gg.moveTo(0,700);for(let i=0;i<=80;i++){const xx=i*20;gg.lineTo(xx,Y(xx)+90)}gg.lineTo(1600,700);gg.closePath()},'#b98a5a',{rim:5,inner:g2=>speck(g2,1500,['#7a5a3a','#f0d8b0'],0,200,1600,500,2,.35,2)});
    paper(g,gg=>{gg.beginPath();for(let i=0;i<=80;i++){const xx=i*20;i?gg.lineTo(xx,Y(xx)):gg.moveTo(xx,Y(xx))}for(let i=80;i>=0;i--){const xx=i*20;gg.lineTo(xx,Y(xx)+70)}gg.closePath()},'#e2c290',{rim:6,inner:g2=>{g2.strokeStyle='rgba(120,80,40,.35)';g2.lineWidth=2;for(let i=0;i<80;i++){const xx=i*20;g2.beginPath();g2.moveTo(xx,Y(xx)+20);g2.lineTo(xx,Y(xx)+70);g2.stroke()}}});
    for(let i=0;i<=40;i++){const xx=i*40;paper(g,gg=>{gg.beginPath();gg.rect(xx-10,Y(xx)-22,20,24)},'#e2c290',{rim:2})}
    for(let i=1;i<6;i++){const xx=i*280;paper(g,gg=>{gg.beginPath();gg.ellipse(xx,Y(xx)+30,46,60,0,0,6.28)},'#d4af7c',{rim:4})}IMG.wall=c}
  // fort palace on hill
  {const [c,g]=mk(700,700);paper(g,gg=>{gg.beginPath();gg.moveTo(0,700);gg.lineTo(120,360);gg.lineTo(580,330);gg.lineTo(700,700);gg.closePath()},'#a8734a',{rim:6,inner:g2=>speck(g2,900,['#6a4a2a','#e8c89a'],0,300,700,400,2,.4,6)});
    paper(g,gg=>{gg.beginPath();gg.rect(160,180,380,180)},'#f0dcb4',{rim:6,inner:g2=>{g2.fillStyle='#7a4a2a';for(let i=0;i<7;i++){g2.beginPath();g2.rect(184+i*50,240,26,40);g2.fill()}g2.fillStyle='#c0392b';g2.fillRect(160,330,380,8)}});
    paper(g,gg=>{gg.beginPath();gg.rect(240,90,220,100)},'#f6e6c4',{rim:5});[250,350,450].forEach(dx=>paper(g,gg=>{gg.beginPath();gg.arc(dx,90,34,3.14,6.28);gg.closePath()},'#f6e6c4',{rim:4}));
    paper(g,gg=>{gg.beginPath();gg.moveTo(350,20);gg.lineTo(350,-10);gg.lineTo(400,4);gg.lineTo(350,18);gg.closePath()},'#e3762e',{rim:2});IMG.palace=c}
  {const [c,g]=mk(1400,200);for(let i=0;i<20;i++){const px=hash(i*7)*1400;paper(g,gg=>{gg.beginPath();gg.ellipse(px,190,40+hash(i)*40,26,0,0,6.28)},['#a89068','#c2a878'][i%2],{rim:3})}
    for(let i=0;i<10;i++){const px=hash(i*3+1)*1400;for(let k=0;k<4;k++)paper(g,gg=>{const a=-2.5+k*.6;gg.beginPath();gg.moveTo(px,200);gg.quadraticCurveTo(px+Math.cos(a)*30,200+Math.sin(a)*60,px+Math.cos(a)*60,200+Math.sin(a)*110);gg.lineTo(px+4,200)},'#7a8a4a',{rim:2})}IMG.front=c}
  IMG.pratap=PRATAP();
  IMG.kumbha=person({skin:'#d9a074',top:'#f2f0e8',topInner:g=>{g.fillStyle='#c9a227';g.fillRect(132,270,156,10)},dhoti:'#f2f0e8',sash:'#7a2e2e',crown:'pagdi',crownCol:'#b22d2d',moustache:true,eyes:'happy',sleeve:'#f2f0e8',necklace:'pearl',armR:'up',itemR:(g,x,y)=>{g.save();g.fillStyle='#f6e6c4';g.translate(x,y);g.rotate(-.3);g.fillRect(-10,-80,110,80);g.strokeStyle='#7a4a2a';g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.moveTo(0,-64+i*16);g.lineTo(90,-64+i*16);g.stroke()}g.restore()}});
  IMG.horse=horseArt();IMG.horse2=horseArt('#5a3a26','#2f6f9f');
  IMG.soldier=person({skin:'#b8a690',top:'#8a8f9a',dhoti:'#6a6f7a',sash:'#4a4f5a',crown:'turban',crownCol:'#6a6f7a',eyes:'open',moustache:true,sleeve:'#8a8f9a',itemR:(g,x,y)=>spear(g,x,y-20,.6),anklet:false,earrings:false});
  const [t]=mk(4,4);IMG.dot=t;
}
const GB=1330;
function setup(){makeArt();D3.addSet('fort',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[
  {k:'wall',img:IMG.wall,mode:'band',bands:4,w:1700,x:540,by:GB+40,z:.9,cols:8,t0:.2,step:.2,snap:false},
  {k:'palace',img:IMG.palace,mode:'band',bands:5,rise:.5,w:600,x:600,by:GB-120,z:-1.4,snap:false,cols:4,t0:.5,step:.18},
  {k:'pratap',img:IMG.pratap,mode:'card',w:380,x:250,by:GB,z:2.0,anim:'pop',t0:1.8},
  {k:'front',img:IMG.front,w:1300,x:540,by:GB+170,z:3.4,cols:6,t0:1.0,snap:false}]});}
function sandSky(){const sk=x.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#f2a25a');sk.addColorStop(1,'#fde8c0');x.fillStyle=sk;x.fillRect(0,0,W,H)}
function S1(lt,t){const k=eio(lt/3.5);d3f(99,t,{el:.1,dist:1.0-.12*k-punch(lt,P[1],.06),az:-.25+.35*k,lx:.2-.4*k,ly:.6},{over:{pratap:{hide:1}}});
  tape('भारत की "ग्रेट वॉल" 🧱',470,250,74,cl(lt/.25+.6),{seed:3});
  if(lt>P[1]-.1){const n=Math.min(36,Math.round(36*eo(cl((lt-P[1]+.1)/.7))));chip(n+' किलोमीटर!',540,560,72,(lt-P[1]+.1)/.3,'#E23B3B','#fff',-.03)}
}
function S2(lt,t){sandSky();const T=k=>P[k]-P[2];
  // wall top seen at an angle
  x.save();x.fillStyle='#b98a5a';x.beginPath();x.moveTo(-50,1500);x.lineTo(1130,1500);x.lineTo(1130,1900);x.lineTo(-50,1900);x.fill();
  x.fillStyle='#e2c290';x.beginPath();x.moveTo(-60,1000);x.lineTo(1140,1000);x.lineTo(1140,1500);x.lineTo(-60,1500);x.fill();speckC(-60,1000,1200,500,500,['#8a6a3a','#f6e0b8'],4);
  for(let i=0;i<14;i++){paperDraw(-40+i*84,940,50,60,'#e2c290')}x.restore();
  const n=lt>T(3)-.1?Math.min(8,Math.floor((lt-T(3)+.1)/.18)+1):0;
  for(let i=n-1;i>=0;i--){const row=i<4?1:0,col=i%4;const hx=20+col*260+row*60,hy=1260+row*200;const bob=Math.abs(Math.sin(lt*9+i))*14;x.drawImage(i%2?IMG.horse2:IMG.horse,hx,hy-260-bob,300,248)}
  tape('इतनी चौड़ी दीवार!',470,250,72,cl(lt/.3),{seed:5});
  if(n>0)chip('🐎 × '+n+' एक साथ',540,560,66,(lt-T(3))/.3,'#FFD43B','#111',.03);
  dashV(1020,1000,1500,cl((lt-.3)/.6),'#111');chip('चौड़ाई ~15 फ़ीट',860,880,46,(lt-.6)/.3,'#fff','#111',-.05);
}
function S3(lt,t){sandSky();const T=k=>P[k]-P[5];
  x.save();x.fillStyle='#d8b07a';x.fillRect(0,1300,W,620);x.restore();
  // big wall face
  x.save();x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=20;x.fillStyle='#e2c290';x.fillRect(560,500,560,820);x.restore();speckC(560,500,560,820,600,['#8a6a3a','#f6e0b8'],6);
  x.strokeStyle='rgba(120,80,40,.35)';x.lineWidth=3;for(let y=540;y<1320;y+=50){x.beginPath();x.moveTo(560,y);x.lineTo(1120,y);x.stroke()}for(let i=0;i<7;i++)paperDraw(570+i*80,440,50,64,'#e2c290');
  // soldiers advance and bounce
  const adv=lt-T(6)+.3;for(let i=0;i<5;i++){const p=adv>0?Math.min(1,adv/.9):0;let sx=-200+i*70+p*420;if(adv>1)sx-=Math.sin((adv-1)*14)*20*Math.max(0,1-(adv-1));x.drawImage(IMG.soldier,sx,1330-330+i*6,215,328)}
  tape('कोई सेना नहीं जीत पाई!',470,250,66,cl(lt/.3),{seed:9});
  if(lt>T(7)){const s=back((lt-T(7))/.3);x.save();x.translate(820,860);x.rotate(-.12);x.scale(s,s);x.strokeStyle='#E23B3B';x.lineWidth=12;rr(-210,-80,420,160,20);x.stroke();x.fillStyle='rgba(255,255,255,.88)';x.fill();x.fillStyle='#E23B3B';x.font=F(800,96);x.textAlign='center';x.textBaseline='middle';x.fillText('अजेय!',0,8);x.restore()}
}
function S4(lt,t){const T=k=>P[k]-P[8];const bl=1.0+lt*1.3;const k=eio(lt/4.7);
  d3f(bl,t,{el:.12-.05*k,dist:1.05-.12*k,az:.15-.2*k,lx:-.2*k,ly:.5},{over:{pratap:{l:lt-T(10)+.2}}});
  chip('📍 राजसमंद, राजस्थान',470,400,44,(lt-.1)/.3,'#F5B841','#111',.03);tape('कुंभलगढ़ क़िला 🏰',470,250,80,cl((lt-.4)/.3),{seed:11});
  if(lt>T(9)){const [px,py]=D3.project('kashi'==='x'?'':'fort','pratap',1.02);chip('👶 यहीं जन्मे',px+20,py-40,40,(lt-T(9))/.3,'#fff','#111',.04)}
  if(lt>T(10))tape('महाराणा प्रताप 🚩',540,560,66,cl((lt-T(10))/.3),{seed:13,fill:'#fff'});
}
function S5(lt,t){dots('#a0522d','#fbefd9');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#f2a25a');g.addColorStop(1,'#fde8c0');x.fillStyle=g;x.fillRect(x0,y0,w,h);const sc=.78+.04*cl(lt/8);x.drawImage(IMG.palace,x0+w/2-350*sc,y0+h-700*sc+20,700*sc,700*sc)},330,880,54,560);
  tape('तो एक बार गिरा कैसे?',470,215,66,cl(lt/.3),{seed:21});
  qmarks(lt,[[700,470,.2],[960,560,-.25],[975,800,.1]]);
  {const p=back((lt-.35)/.4);if(p>0){const kw=300*p,kh=kw*640/420,bob=Math.sin(lt*3.2)*10;x.save();x.translate(810,1180+bob);x.rotate(.06*Math.sin(lt*1.7));x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=18;x.shadowOffsetY=10;x.drawImage(IMG.pratap,-kw/2,-kh,kw,kh);x.restore()}}
  tape('कमेंट में लिखो! ✍️',470,1300,54,cl((lt-(P[13]-P[11]))/.3),{fill:'#fff',seed:23,rot:.03});
  const a=P[15]-P[11]-.35,b=P[16]-P[11];if(lt>a&&lt<b+.2)subCTA(lt-a,470,1180);
  chip('जवाब: तलवार नहीं… पानी 💧',600,1180,48,(lt-b-.3)/.3,'#FFD43B','#111',-.02);
}
function parchment(){x.fillStyle='#f1e2bf';x.fillRect(0,0,W,H);speckC(0,0,W,H,900,['#c4a46a','#fffaf0'],14);const g=x.createRadialGradient(540,900,400,540,900,1100);g.addColorStop(0,'rgba(120,80,30,0)');g.addColorStop(1,'rgba(120,80,30,.35)');x.fillStyle=g;x.fillRect(0,0,W,H)}
function S6(lt,t){parchment();const T=k=>P[k]-P[19];numSticker('1',880,330,(lt-.1)/.3);
  const kp=back((lt-.1)/.4);if(kp>0){x.save();x.translate(220,1330);x.scale(.8*kp,.8*kp);x.drawImage(IMG.kumbha,-210,-640);x.restore()}
  tape('15वीं सदी • राणा कुंभा',470,215,62,cl(lt/.3),{seed:31});
  // 13 peaks
  const np=lt>T(20)-.1?Math.min(13,Math.floor((lt-T(20)+.1)/.14)+1):0;const pk=[];for(let i=0;i<13;i++){const a=i/13*6.28;pk.push([640+Math.cos(a)*300,860+Math.sin(a)*330])}
  pk.forEach((p,i)=>{if(i>=np)return;x.fillStyle='#8a6a3a';x.beginPath();x.moveTo(p[0],p[1]-50);x.lineTo(p[0]+36,p[1]+18);x.lineTo(p[0]-36,p[1]+18);x.closePath();x.fill()});
  if(np)chip('⛰️ '+np+' चोटियाँ',330,470,52,(lt-T(20))/.3,'#fff','#111',-.03);
  // wall ring + 7 gates
  const wr=cl((lt-T(20))/1.6);if(wr>0){x.save();x.strokeStyle='#b5602f';x.lineWidth=14;x.setLineDash([]);x.beginPath();x.ellipse(640,860,240,270,0,-1.57,-1.57+6.28*wr);x.stroke();x.restore()}
  const ng=lt>T(21)-.1?Math.min(7,Math.floor((lt-T(21)+.1)/.2)+1):0;for(let i=0;i<ng;i++){const a=-1.2+i*.9;const gx=640+Math.cos(a)*240,gy=860+Math.sin(a)*270;x.fillStyle='#7a2e2e';x.beginPath();x.arc(gx,gy,22,0,6.28);x.fill();x.fillStyle='#f2c14e';x.font=F(800,26);x.textAlign='center';x.textBaseline='middle';x.fillText(String(i+1),gx,gy)}
  if(ng)chip('🚪 '+ng+' दरवाज़े',640,1200,50,(lt-T(21))/.3,'#7a2e2e','#fff',.03);
  const st=lt-T(22);if(st>0){for(let i=0;i<3;i++){const a=[-1.57,-.2,.8][i],r0=520,r1=330;const p=cl(st/.6);arrowL(640+Math.cos(a)*r0,860+Math.sin(a)*r0,640+Math.cos(a)*(r0-(r0-r1)*p),860+Math.sin(a)*(r0-(r0-r1)*p),1,'#E23B3B',8)}
    if(lt>T(23))chip('🛑 दुश्मन बाहर ही रुका',640,1330,46,(lt-T(23))/.3,'#E23B3B','#fff',-.02)}
}
function S7(lt,t){parchment();const T=k=>P[k]-P[24];numSticker('2',880,330,(lt-.1)/.3);tape('राज़: पानी 💧',470,215,72,cl(lt/.3),{seed:41});
  // reservoir tank cutaway
  x.save();x.fillStyle='#c9a46a';x.fillRect(240,640,600,560);x.fillStyle='#8a6a3a';x.fillRect(260,660,560,520);
  const lv=1-.85*eio(cl((lt-T(25)+.2)/1.6));x.fillStyle='#4f8fb5';x.fillRect(260,660+520*(1-lv),560,520*lv);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(260,660+520*(1-lv),560,10);x.restore();
  for(let i=0;i<5;i++)paperDraw(240+i*130,600,70,50,'#c9a46a');
  if(lt>T(25))chip('💧 पीने का पानी कम!',540,1280,52,(lt-T(25))/.3,'#E23B3B','#fff',-.02);
  const ar=lt-T(26);if(ar>0){x.save();x.globalAlpha=cl(ar/.3);x.fillStyle='rgba(60,60,80,.25)';x.fillRect(0,0,W,H);x.restore();
    for(let i=0;i<4;i++){const p=cl(ar/.8);x.drawImage(IMG.soldier,-240+i*60+p*260,1330-300+i*6,195,298)}
    chip('मुग़ल + आमेर की मिली-जुली सेना',540,520,42,ar/.3,'#111','#fff',.02)}
  if(lt>T(27))chip('सिर्फ़ एक बार!',760,880,56,(lt-T(27))/.3,'#FFD43B','#111',.04);
}
function S8(lt,t){parchment();const T=k=>P[k]-P[28];numSticker('3',880,330,(lt-.1)/.3);
  const up=back((lt-.1)/.4);if(up>0){x.save();x.translate(540,520);x.scale(up,up);x.fillStyle='#2f6f9f';rr(-250,-70,500,140,30);x.fill();x.fillStyle='#fff';x.font=F(800,64);x.textAlign='center';x.textBaseline='middle';x.fillText('🏛️ UNESCO 2013',0,4);x.restore()}
  tape('दुनिया की सबसे लंबी दीवारें',470,215,58,cl((lt-T(29))/.3),{seed:51});
  const bp=eio(cl((lt-.5)/1.8));const bars=[['🇨🇳 चीन की दीवार','#c0392b',1.0],['कुंभलगढ़ (#2)','#d2884a',.42]];
  bars.forEach(([lb,col,v],i)=>{if(bp<=0)return;const by=800+i*230;x.fillStyle='rgba(0,0,0,'+(.12*cl(bp*4))+')';x.fillRect(150,by,780,110);x.fillStyle=col;x.fillRect(150,by,780*v*bp,110);chip(lb,150+200,by-40,40,bp*2,'#fff','#111',0)});
  chip('भारत की "ग्रेट वॉल" 🧱',540,1300,52,(lt-T(30)-.4)/.3,'#FFD43B','#111',-.02);
}
const OAT=P[31]-.1,OC={c:P[32]-OAT,n:P[33]-OAT,s:P[34]-OAT-.3,e:P[36]-OAT,cmt:'जय महाराणा प्रताप'};
function S9(lt,t){outroCTA(lt,t,f=>d3f(99,t,{el:.08,dist:1.0-.04*eo(lt/1.2),az:-.1+.07*Math.sin(lt*.3),ly:.5},{over:{pratap:{l:9}}}),OC)}
const SCN=[{at:0,f:S1},{at:P[2]-.1,f:S2,tr:'slide',d:.4},{at:P[5]-.1,f:S3,tr:'flash',d:.3},{at:P[8]-.1,f:S4,tr:'iris',d:.6},{at:P[11]-.1,f:S5,tr:'page'},
  {at:P[19]-.1,f:S6,tr:'tear',d:.6},{at:P[24]-.1,f:S7,tr:'blinds',d:.6},{at:P[28]-.1,f:S8,tr:'slide',d:.4},{at:P[31]-.1,f:S9,tr:'flash',d:.4}];
function events(){
  ev(.02,'boom',.3);ev(.05,'tape');ev(P[1],'slap');for(let i=0;i<8;i++)ev(P[1]+i*.14,'tick',.4);
  ev(P[2]-.3,'whoosh',.5);ev(P[2],'tape');for(let i=0;i<8;i++)ev(P[3]+i*.18,'pop',.5);ev(P[3]+.2,'rumble',.4);ev(P[3],'slap');
  ev(P[5]-.4,'whoosh',.5);ev(P[5],'tape');ev(P[6]+.5,'rumble',.5);ev(P[6]+.7,'stone',.6);ev(P[7],'stamp',.8);ev(P[7]+.02,'boom',.35);
  ev(P[8]-.6,'whoosh',.6);buildEv('fort',P[8]-.1-1.0/1.3,1/1.3);ev(P[8],'tape');ev(P[8]+.1,'slap');ev(P[9],'pop');ev(P[10],'tape');ev(P[10],'boom',.4);ev(P[10]+.1,'sparkle');
  ev(P[11]-.6,'page');ev(P[11],'tape');[.4,.6,.8].forEach(d=>ev(P[11]+d,'pop'));ev(P[11]+.35,'flap',.6);ev(P[15]-.35,'click');ev(P[15],'bell');ev(P[16]-.9,'riser');ev(P[16],'slap');
  ev(P[19]-.6,'rip');ev(P[19],'tape');ev(P[19]+.1,'pop');for(let i=0;i<13;i++)ev(P[20]+i*.14,'tick',.4);ev(P[20],'slap');for(let i=0;i<7;i++)ev(P[21]+i*.2,'pop',.4);ev(P[21],'slap');ev(P[22],'whoosh',.4);ev(P[22]+.6,'stone',.6);ev(P[23],'slap');
  ev(P[24]-.6,'flip');ev(P[24],'tape');ev(P[25],'wave',.4);ev(P[25],'slap');ev(P[26],'rumble',.5);ev(P[26]+.1,'slap');ev(P[27],'stamp',.6);
  ev(P[28]-.4,'whoosh',.5);ev(P[28],'pop');ev(P[28]+.1,'sparkle');ev(P[29],'tape');ev(P[30]-.3,'riser');ev(P[30]+.4,'slap');
  outroEv(OAT,OC);
}
