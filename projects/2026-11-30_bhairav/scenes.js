// Kaal Bhairav — Kotwal of Kashi. Recipe "Kashi night diya-glow": indigo night (never black), gold diya light, miniature-painting panel for the legend,
// map-scroll journey, transitions ink/flash/iris/page/burn. Characters: Kaal Bhairav (+dog), Brahma (5 heads, 5th = golden light, no gore), Shiva.
const ASSETS=[];SETN='kashi';
const RAAZ=P[16],OUTRO=P[36];
KEYW=['कोतवाल','इजाज़त','देवता','ब्रह्मा','पाँचवाँ','सिर','छूटता','काल','भैरव!','कटा','घमंड','अपमान','शिव','नाख़ून','चिपक','ब्रह्महत्या','तीर्थ','काशी','गिर','कपाल','मोचन।','कोतवाल।','भैरव"'];
WAVECOLS=['#1f2a5a','#2f3f7a','#f2c14e','#ffe7a8'];
let IMG={};
const BH=()=>person({skin:'#34508a',dhoti:'#c0392b',sash:'#f2c14e',trim:'#f2c14e',crown:'fire',eyes:'fierce',moustache:true,necklace:'flower',armR:'up',itemR:(g,x,y)=>trident(g,x,y-10,.55),itemL:(g,x,y)=>damru(g,x,y,.8)});
function makeArt(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1250);sk.addColorStop(0,'#1c2456');sk.addColorStop(.55,'#3b3577');sk.addColorStop(1,'#a8577a');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    for(let i=0;i<120;i++){g.globalAlpha=.3+.7*hash(i*3);g.fillStyle='#fff6d8';g.beginPath();g.arc(hash(i)*1080,hash(i+9)*900,1+hash(i+4)*2.4,0,6.28);g.fill()}g.globalAlpha=1;
    paper(g,gg=>{gg.beginPath();gg.arc(800,330,95,0,6.28)},'#fff3c4',{rim:8,rimCol:'#fffbe8',inner:g2=>{g2.fillStyle='rgba(200,180,120,.25)';[[770,310,18],[830,360,12],[810,300,8]].forEach(([a,b,r])=>{g2.beginPath();g2.arc(a,b,r,0,6.28);g2.fill()})}});
    const wv=g.createLinearGradient(0,1150,0,1300);wv.addColorStop(0,'#2d4f72');wv.addColorStop(1,'#20384f');g.fillStyle=wv;g.fillRect(0,1150,1080,150);
    g.fillStyle='rgba(255,210,120,.45)';for(let i=0;i<26;i++)g.fillRect(hash(i)*1040,1165+hash(i+2)*120,30+hash(i+6)*70,4);
    const sd=g.createLinearGradient(0,1290,0,1920);sd.addColorStop(0,'#9a7458');sd.addColorStop(1,'#6e503d');g.fillStyle=sd;g.fillRect(0,1290,1080,630);
    g.strokeStyle='rgba(40,25,15,.35)';g.lineWidth=4;for(let y=1330;y<1920;y+=60){g.beginPath();g.moveTo(0,y);g.lineTo(1080,y);g.stroke()}speck(g,2000,['#4a3424','#e8cfa8'],0,1290,1080,630,2,.35,7);fibre(g,1080,1920,1200,.05);IMG.bg=c}
  // far skyline: temple shikharas + houses
  {const [c,g]=mk(1500,520);const col='#4a3f78';
    const shik=(cx,w,h)=>paper(g,gg=>{gg.beginPath();gg.moveTo(cx-w/2,520);gg.lineTo(cx-w/2,520-h*.35);gg.quadraticCurveTo(cx-w*.45,520-h*.9,cx,520-h);gg.quadraticCurveTo(cx+w*.45,520-h*.9,cx+w/2,520-h*.35);gg.lineTo(cx+w/2,520);gg.closePath()},col,{rim:5,inner:g2=>{g2.strokeStyle='rgba(255,220,150,.25)';g2.lineWidth=3;for(let k=1;k<6;k++){g2.beginPath();g2.moveTo(cx-w*.42,520-h*k/7);g2.lineTo(cx+w*.42,520-h*k/7);g2.stroke()}g2.fillStyle='#f2c14e';g2.beginPath();g2.arc(cx,520-h-6,8,0,6.28);g2.fill()}});
    const house=(x0,w,h)=>paper(g,gg=>{gg.beginPath();gg.rect(x0,520-h,w,h)},'#5a4a86',{rim:4,inner:g2=>{g2.fillStyle='#ffcf6e';for(let i=0;i<3;i++)for(let j=0;j<Math.floor(h/70);j++)if(hash(x0+i*7+j)>.4)g2.fillRect(x0+14+i*(w/3),520-h+20+j*60,16,24)}});
    [[0,150,260],[160,120,330],[300,170,240],[620,140,300],[780,160,270],[1150,180,320],[1340,150,260]].forEach(p=>house(...p));
    shik(520,200,470);shik(980,240,500);shik(1300,140,330);IMG.far=c}
  // ghat steps band
  {const [c,g]=mk(1200,360);paper(g,gg=>{gg.beginPath();gg.moveTo(0,360);gg.lineTo(0,60);gg.lineTo(1200,60);gg.lineTo(1200,360);gg.closePath()},'#a07a5c',{rim:8,inner:g2=>{for(let i=0;i<6;i++){g2.fillStyle=i%2?'#8d6a50':'#b08868';g2.fillRect(0,60+i*50,1200,50);g2.fillStyle='rgba(0,0,0,.15)';g2.fillRect(0,60+i*50+44,1200,6)}speck(g2,1500,['#4a3424','#f0d8b0'],0,60,1200,300,2,.35,3)}});
    for(let i=0;i<14;i++){const dx=40+i*84,dy=58+(i%3)*50;g.fillStyle='#b5602f';g.beginPath();g.ellipse(dx,dy,14,7,0,0,6.28);g.fill()}IMG.ghat=c}
  // front: river edge with diyas
  {const [c,g]=mk(1400,220);for(let i=0;i<18;i++){const px=40+i*78+hash(i)*20,py=150+hash(i+3)*40;paper(g,gg=>{gg.beginPath();gg.ellipse(px,py,26,12,0,0,3.14);gg.closePath()},'#b5602f',{rim:3});flame(g,px,py-6,.45);
    g.fillStyle='rgba(255,200,90,.25)';g.beginPath();g.arc(px,py-20,40,0,6.28);g.fill()}
    for(let i=0;i<8;i++)paper(g,gg=>{gg.beginPath();gg.ellipse(hash(i*5)*1400,205,40,14,0,0,6.28)},'#ff9d2e',{rim:3,inner:g2=>{g2.fillStyle='#ffd23f';g2.fillRect(0,195,1400,6)}});IMG.front=c}
  IMG.bh=BH();IMG.dog=dogArt('#4a4048');
  IMG.shiva=person({skin:'#5a8fd6',dhoti:'#f4efe4',skinCape:'#e0a040',crown:'jata',moon:true,snake:true,tilak:'tripundra',thirdEye:true,eyes:'happy',necklace:'rudraksha',itemR:(g,x,y)=>trident(g,x,y-10,.55)});
  IMG.brahma=person({skin:'#e3a877',heads:'brahma',beard:'#f4f1ea',crown:'mukut',dhoti:'#d6402e',sash:'#f2c14e',necklace:'pearl',armL:'down',itemL:(g,x,y)=>lotus(g,x,y-30,1),armR:'down'});
  {const [c,g]=mk(200,200);const gr=g.createRadialGradient(100,100,10,100,100,96);gr.addColorStop(0,'#fff6c8');gr.addColorStop(.5,'#f2c14e');gr.addColorStop(1,'rgba(242,193,78,0)');g.fillStyle=gr;g.fillRect(0,0,200,200);
    g.fillStyle='#e3a877';g.beginPath();g.arc(100,100,46,0,6.28);g.fill();g.fillStyle='#f4f1ea';g.beginPath();g.ellipse(100,128,34,22,0,0,3.14);g.fill();g.strokeStyle='#14223a';g.lineWidth=4;[[84,96],[116,96]].forEach(([a,b])=>{g.beginPath();g.arc(a,b,7,3.4,6);g.stroke()});
    g.fillStyle='#f2c14e';g.beginPath();g.moveTo(66,70);g.lineTo(76,40);g.lineTo(100,60);g.lineTo(124,40);g.lineTo(134,70);g.closePath();g.fill();IMG.head5=c}
  const [t]=mk(4,4);IMG.dot=t;
}
const GB=1330,BX=420;
function setup(){makeArt();D3.addSet('kashi',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[
  {k:'far',img:IMG.far,w:1400,x:540,by:1180,z:-2.4,cols:6,t0:.1,snap:false},
  {k:'ghat',img:IMG.ghat,mode:'band',bands:3,w:1300,x:540,by:GB,z:-.6,cols:6,t0:.25,step:.2},
  {k:'bh',img:IMG.bh,mode:'band',bands:5,rise:.45,w:540,x:BX,by:GB,z:.4,cols:3,t0:.55,step:.18},
  {k:'hand',img:IMG.dot,mode:'card',w:4,x:BX+145,by:GB-578,z:.45,snap:false},
  {k:'dog',img:IMG.dog,mode:'card',w:250,x:720,by:GB,z:1.1,anim:'pop',t0:1.3},
  {k:'front',img:IMG.front,w:1300,x:540,by:GB+170,z:3.4,cols:6,t0:1.0,snap:false}]});}
function glowOrb(px,py,s,a=1,t=0){x.save();x.globalAlpha=a;const r=110*s;x.translate(px,py+Math.sin(t*3)*6);x.drawImage(IMG.head5,-r,-r,2*r,2*r);x.restore()}
function nightGlow(){const g=x.createRadialGradient(540,1250,100,540,1250,900);g.addColorStop(0,'rgba(255,170,80,.18)');g.addColorStop(1,'rgba(255,170,80,0)');x.fillStyle=g;x.fillRect(0,0,W,H)}
// S1 hook: Kashi ghat night, Bhairav already there
function S1(lt,t){const k=eio(lt/5.3);const pz=punch(lt,P[1])+punch(lt,P[2],.06);
  d3f(99,t,{el:.05,dist:.86-.1*k-pz,az:-.08+.08*k,lx:-.5,ly:.3-.2*k},{over:{dog:{hide:1}}});nightGlow();
  tape('काशी का कोतवाल! 🔱',470,250,78,cl(lt/.25+.6),{seed:3});
  chip('🛡️ इजाज़त ज़रूरी',540,400,50,(lt-P[1])/.3,'#111','#fff',-.03);
  chip('देवता भी पूछकर रहते हैं!',540,1560,50,(lt-P[2])/.3,'#F5B841','#111',.03);
  const [hx,hy]=D3.project('kashi','hand',.5);sparkles(hx-40,hy+60,220,lt,10);
}
// S2: the head that would not leave his hand
function S2(lt,t){const k=eio(lt/6.3);const sh=lt>P[5]-P[3]?.5:0;
  d3f(99,t,{el:.08,dist:.82-.22*k,az:.1,lx:-.2-.3*k,ly:.15-.5*k},{over:{dog:{hide:1}},shake:sh});nightGlow();
  const [hx,hy]=D3.project('kashi','hand',.5);const a=cl((lt-(P[4]-P[3])+.2)/.4);
  if(a>0){glowOrb(hx,hy-40,1.25+.15*k,a,t);x.save();x.globalAlpha=a*.7;x.strokeStyle='#ffe7a8';x.lineWidth=4;for(let i=0;i<5;i++){const an=i*1.25+t;x.beginPath();x.moveTo(hx,hy+30);x.lineTo(hx+Math.cos(an)*70,hy-40+Math.sin(an)*70);x.stroke()}x.restore()}
  tape('ब्रह्मा जी का 5वाँ सिर!',470,250,72,cl((lt-(P[4]-P[3]))/.3),{seed:7});
  if(lt>P[6]-P[3]){chip('❌ छूटता ही नहीं!',540,1560,60,(lt-(P[6]-P[3]))/.3,'#E23B3B','#fff',-.04);redCircle(hx,hy-30,170,170,(lt-(P[6]-P[3]))/.6)}
}
// S3: name reveal with pop-up rebuild, dog arrives
function S3(lt,t){const bl=1.0+lt*1.3;const k=eio(lt/5.3);
  d3f(bl,t,{el:.12-.06*k,dist:1.08-.08*k,az:.12-.18*k,lx:.2,ly:.6},{});nightGlow();
  chip('📍 वाराणसी (काशी)',470,400,46,(lt-.1)/.3,'#F5B841','#111',.03);
  tape('काल भैरव 🔱',470,250,96,cl((lt-(P[8]-P[7]))/.3),{seed:11});
  if(lt>P[8]-P[7]){const [dx,dy]=D3.project('kashi','dog',.9);chip('🐕 वाहन',dx+60,dy-150,40,(lt-(P[8]-P[7])-.5)/.3,'#fff','#111',.05)}
  const q=lt-(P[9]-P[7]);if(q>0){x.save();const p=back(q/.35);x.translate(860,760);x.scale(p,p);x.font=F(800,230);x.fillStyle='#FFD43B';x.strokeStyle='#111';x.lineWidth=12;x.textAlign='center';x.textBaseline='middle';x.strokeText('?',0,0);x.fillText('?',0,0);x.restore()}
}
// S4: question screen
function S4(lt,t){dots('#3b3577','#f3e7d3');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#2a2d66');g.addColorStop(1,'#a8577a');x.fillStyle=g;x.fillRect(x0,y0,w,h);
    const s=.95+.04*cl(lt/7);x.drawImage(IMG.brahma,x0+w/2-210*s,y0+h-640*s-10,420*s,640*s);glowOrb(x0+w/2,y0+120,.75,1,t)},330,880,54,560);
  tape('ब्रह्मा जी का सिर कटा क्यों?',470,215,62,cl(lt/.3),{seed:21});
  qmarks(lt,[[700,470,.2],[960,560,-.25],[975,800,.1]]);
  {const p=back((lt-.35)/.4);if(p>0){const kw=300*p,kh=kw*640/420,bob=Math.sin(lt*3.2)*10;x.save();x.translate(810,1180+bob);x.rotate(.06*Math.sin(lt*1.7));x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=18;x.shadowOffsetY=10;x.drawImage(IMG.bh,-kw/2,-kh,kw,kh);x.restore()}}
  tape('कमेंट में लिखो! ✍️',470,1300,54,cl((lt-(P[11]-P[10]))/.3),{fill:'#fff',seed:23,rot:.03});
  const a=P[13]-P[10]-.35,b=P[14]-P[10];if(lt>a&&lt<b+.2)subCTA(lt-a,470,1180);
  chip('जवाब: एक घमंड में 👇',600,1180,48,(lt-b-.3)/.3,'#FFD43B','#111',-.02);
}
// miniature-painting panel world
function mini(){x.fillStyle='#f6e9cc';x.fillRect(0,0,W,H);speckC(0,0,W,H,900,['#c9a46a','#fff8e6'],5);
  x.save();x.strokeStyle='#b22d2d';x.lineWidth=26;x.strokeRect(40,170,1000,1230);x.strokeStyle='#f2c14e';x.lineWidth=8;x.strokeRect(70,200,940,1170);
  x.fillStyle='#b22d2d';for(let i=0;i<24;i++){x.beginPath();x.arc(60+i*42,185,7,0,6.28);x.fill();x.beginPath();x.arc(60+i*42,1385,7,0,6.28);x.fill()}x.restore()}
function S5(lt,t){mini();const T=k=>P[k]-P[16];const zz=1+.12*eio(cl(lt/13));x.save();x.beginPath();x.rect(78,208,924,1154);x.clip();x.translate(420,900);x.scale(zz,zz);x.translate(-420,-900);
  // sky gradient inside panel
  const g=x.createLinearGradient(0,200,0,1370);g.addColorStop(0,'#f7d9a0');g.addColorStop(1,'#e9b57a');x.fillStyle=g;x.fillRect(78,208,924,1154);
  x.fillStyle='#7fae6a';x.fillRect(78,1200,924,162);
  const bs=back((lt-.1)/.4);if(bs>0){const s=1.0*bs,bb=Math.sin(lt*2.4)*8;x.drawImage(IMG.brahma,300-210*s,1250-640*s+bb,420*s,640*s)}
  // 5th head glows with ego
  const eg=lt-T(18);const hx=300,hy=650;
  if(lt<T(23)+.1){const a=cl((lt-T(17))/.4);if(a>0){glowOrb(hx,hy-40,.6+(eg>0?.12*Math.sin(lt*10):0),a,t);if(eg>0&&lt<T(21)){chip('😤 घमंड',hx+150,hy-150,50,eg/.3,'#E23B3B','#fff',-.04)}}}
  const sv=lt-T(19);if(sv>0&&lt<T(21)){chip('शिव जी का अपमान',540,330,50,sv/.3,'#111','#fff',.02)}
  const sa=lt-T(20)+.2;if(sa>0){const s=eio(sa/.5);x.save();x.globalAlpha=s;const gg=x.createRadialGradient(780,850,20,780,850,380);gg.addColorStop(0,'rgba(255,255,240,.95)');gg.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=gg;x.fillRect(400,400,760,900);x.drawImage(IMG.shiva,780-190,1250-580,380,580);x.restore()}
  const bb=lt-T(21);if(bb>0){const p=back(bb/.4);x.save();x.translate(560,1250);x.scale(p,p);flame(x,0,-40,2.2,t);x.drawImage(IMG.bh,-180,-550,360,550);x.restore();tape('प्रकट हुए काल भैरव!',540,350,60,cl(bb/.3),{seed:31})}
  const ct=lt-T(23)-.6;if(ct>0){const p=eio(ct/.8);glowOrb(hx+(560-60-hx)*p,hy-40+(780-hy)*p*-.2,.6,1,t);x.save();x.globalAlpha=1-p;x.strokeStyle='#fffbe0';x.lineWidth=10;x.beginPath();x.moveTo(hx-80,hy-60);x.lineTo(hx+80,hy-20);x.stroke();x.restore();
    chip('✨ नाख़ून से अलग',540,1230,48,ct/.3,'#FFD43B','#111',.02)}
  x.restore();
}
// journey map
function S6(lt,t){const T=k=>P[k]-P[24];x.fillStyle='#efe2c4';x.fillRect(0,0,W,H);speckC(0,0,W,H,800,['#b8955e','#fffaf0'],9);
  x.save();x.strokeStyle='#4f8fb5';x.lineWidth=40;x.lineCap='round';x.beginPath();x.moveTo(-40,1250);x.bezierCurveTo(300,1100,500,1300,760,1150);x.bezierCurveTo(900,1060,1000,1000,1120,980);x.stroke();x.restore();
  tape('ब्रह्महत्या का पाप पीछे!',470,215,62,cl(lt/.3),{seed:41});
  const pts=[[160,1000],[360,780],[620,900],[760,620],[880,1080]];const names=['तीर्थ','तीर्थ','तीर्थ','तीर्थ','काशी'];
  x.save();x.setLineDash([16,14]);x.strokeStyle='#8a5a2b';x.lineWidth=6;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();x.restore();
  pts.forEach((p,i)=>{if(i<4){x.fillStyle='#b5602f';x.beginPath();x.arc(p[0],p[1],22,0,6.28);x.fill();chip(names[i],p[0],p[1]+50,42,(lt-.3-i*.25)/.3,'#fff','#111',0);
    if(lt>T(28)+i*.15)chip('✗',p[0]+34,p[1]-34,40,(lt-T(28)-i*.15)/.25,'#E23B3B','#fff',0)}});
  // Kashi icon
  {const p=back((lt-T(29)+.3)/.4);if(p>0){x.save();x.translate(880,1080);x.scale(p,p);x.drawImage(IMG.far,600,0,600,520,-150,-260,300,260);x.restore();chip('काशी',880,1120,46,p,'#F5B841','#111',0)}}
  // walker
  const prog=cl((lt-.3)/(T(29)-.3));const seg=prog*(pts.length-1),i0=Math.min(pts.length-2,Math.floor(seg)),f=seg-i0;const wx=pts[i0][0]+(pts[i0+1][0]-pts[i0][0])*f,wy=pts[i0][1]+(pts[i0+1][1]-pts[i0][1])*f;
  // shadow of the sin following (abstract purple smoke)
  if(lt>T(25)-.2&&lt<T(30)){x.save();x.globalAlpha=.55;for(let i=0;i<6;i++){x.fillStyle='#5a3f78';x.beginPath();x.arc(wx-140+Math.sin(t*3+i)*12,wy-80-i*28,40-i*4,0,6.28);x.fill()}x.restore();chip('ब्रह्महत्या का पाप',wx-190,wy+60,44,(lt-T(25))/.3,'#5a3f78','#fff',-.04)}
  const bob=Math.abs(Math.sin(lt*7))*10;x.drawImage(IMG.bh,wx-140,wy-420-bob,280,426);
  const fall=lt-T(30);if(fall<0)glowOrb(wx+80,wy-330-bob,.45,1,t);else{const p=cl(fall/.6);glowOrb(wx+80,wy-330+p*340,.4*(1-p*.5),1-p*.6,t);if(fall>.5){x.save();x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=5;for(let r=0;r<3;r++){x.beginPath();x.ellipse(wx+60,wy+20,40+r*30+fall*40,10+r*8,0,0,6.28);x.stroke()}x.restore()}}
  if(lt>T(31))tape('कपाल मोचन 🙏',540,1330,66,cl((lt-T(32))/.3),{seed:45});
}
function S7(lt,t){const k=eio(lt/3.6);d3f(99,t,{el:.06,dist:.95-.06*k,az:.05,lx:-.1,ly:.45},{});nightGlow();
  const p=back((lt-.1)/.4);if(p>0){x.save();x.globalAlpha=cl(lt/.3);x.translate(240,1380);x.scale(1.1*p,1.1*p);x.drawImage(IMG.shiva,-210,-640);x.restore()}
  tape('शिव जी का आदेश',470,250,70,cl(lt/.3),{seed:51});
  const st=lt-(P[35]-P[33]);if(st>0){const s=back(st/.3);x.save();x.translate(800,560);x.rotate(-.1);x.scale(s*.8,s*.8);x.strokeStyle='#F2C14E';x.lineWidth=14;x.beginPath();x.arc(0,0,190,0,6.28);x.stroke();x.fillStyle='rgba(30,30,80,.85)';x.fill();
    x.fillStyle='#FFE7A8';x.font=F(800,60);x.textAlign='center';x.textBaseline='middle';x.fillText('काशी के',0,-34);x.fillText('कोतवाल',0,44);x.restore()}
}
const OAT=P[36]-.1,OC={c:P[37]-OAT,n:P[38]-OAT,s:P[39]-OAT-.3,e:P[41]-OAT,cmt:'जय काल भैरव'};
function S9(lt,t){outroCTA(lt,t,f=>{d3f(99,t,{el:.06,dist:1.0,az:-.06+.05*Math.sin(lt*.3),ly:.5},{over:{bh:{hide:true}}});nightGlow();const p=back((lt-.2)/.5);if(p>0){x.save();x.translate(780,1730+6*Math.sin(lt*2.2));x.scale(1.15*p,1.15*p);x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,0,170,26,0,0,6.28);x.fill();x.drawImage(IMG.bh,-210,-630);x.restore()}},OC)}
const SCN=[{at:0,f:S1},{at:P[3]-.1,f:S2,tr:'flash',d:.3},{at:P[7]-.1,f:S3,tr:'iris',d:.6},{at:P[11]-.1,f:S4,tr:'page'},
  {at:P[16]-.1,f:S5,tr:'tear',d:.6},{at:P[24]-.1,f:S6,tr:'blinds',d:.6},{at:P[33]-.1,f:S7,tr:'slide',d:.5},{at:P[36]-.1,f:S9,tr:'flash',d:.4}];
function events(){
  ev(.02,'boom',.35);ev(.05,'tape');ev(P[1],'slap');ev(P[2],'slap');ev(P[2]+.1,'sparkle',.6);
  ev(P[3]-.3,'whoosh',.5);ev(P[4],'sparkle');ev(P[4]+.05,'tape');ev(P[5],'rumble',.4);ev(P[6],'stamp',.6);ev(P[6]+.2,'scribble');
  ev(P[7]-.5,'whoosh',.6);buildEv('kashi',P[7]-.1-1.0/1.3,1/1.3);ev(P[7]+.1,'slap');ev(P[8],'tape');ev(P[8],'boom',.4);ev(P[8]+.5,'pop');ev(P[9],'pop',.6);
  ev(P[11]-.6,'page');ev(P[11],'tape');[.4,.6,.8].forEach(d=>ev(P[11]+d,'pop'));ev(P[11]+.35,'flap',.6);ev(P[13]-.35,'click');ev(P[13],'bell');ev(P[14]-.9,'riser');ev(P[14],'slap');
  ev(P[16]-.6,'rip');ev(P[16],'pop');ev(P[17],'sparkle',.6);ev(P[18],'rumble',.4);ev(P[19],'slap');ev(P[20]-.2,'riser');ev(P[21],'boom',.5);ev(P[21]+.05,'tape');ev(P[23]+.6,'whoosh',.5);ev(P[23]+.7,'sparkle');
  ev(P[24]-.6,'flip');ev(P[24],'tape');for(let i=0;i<4;i++)ev(P[24]+.3+i*.25,'pop',.5);ev(P[25],'rumble',.35);for(let i=0;i<4;i++)ev(P[28]+i*.15,'stamp',.35);ev(P[29]-.3,'pop');ev(P[30],'wave',.5);ev(P[30]+.1,'sparkle');ev(P[32],'tape');
  ev(P[33]-.5,'whoosh',.5);ev(P[33],'tape');ev(P[33]+.1,'pop');ev(P[35],'stamp',.7);ev(P[35]+.02,'boom',.3);
  outroEv(OAT,OC);
}
