// Birds on 25 kV — 3D papercraft rail yard. COLOUR: lemon-cream noon sky, saffron/ochre ballast, rust masts, black-yellow hazard (no blue).
// EDIT: kinetic captions + slam headlines. Unique moment: "X-ray current" — scene goes dark, electrons glow along the wire and skip the bird.
// Characters: pigeons (hero), loco pilot, trackman. Safety line kept. All art in code.
useStyle('kinetic');SETN='yard';const R=k=>P[k];const RAAZ=P[12],OUTRO=P[21];
KEYW=['पच्चीस','वोल्ट','मुश्किल।','कबूतर','आराम','ओवरहेड','सारी','करंट','क्यों','दोनों','पैरों','फ़र्क़','बराबर','वजह','खंभे','रास्ता','ज़मीन','दूर','"विज्ञान"','सब्सक्राइब'];
WAVECOLS=['#2a2010','#e8a020','#ffd23f','#fff8d8'];
const GB=1300,WIREY=560;
function pp(g,path,fill,rim=5,rimCol='#ffffff'){g.save();g.lineJoin='round';path(g);g.lineWidth=rim*2;g.strokeStyle=rimCol;g.stroke();path(g);g.fillStyle=fill;g.fill();path(g);g.lineWidth=2;g.strokeStyle='rgba(60,40,20,.35)';g.stroke();g.restore()}
function pigeonArt(o={}){const [c,g]=mk(260,240);const body=o.body||'#9a9aa6',dk='#6e6e7a';
  pp(g,gg=>{gg.beginPath();gg.moveTo(40,150);gg.quadraticCurveTo(30,110,90,96);gg.quadraticCurveTo(170,80,200,120);gg.quadraticCurveTo(210,170,150,186);gg.quadraticCurveTo(80,196,40,150);gg.closePath()},body,4);
  pp(g,gg=>{gg.beginPath();gg.moveTo(60,140);gg.quadraticCurveTo(110,108,170,132);gg.quadraticCurveTo(120,170,60,150);gg.closePath()},dk,3);g.fillStyle='#3a3a44';g.fillRect(96,136,40,7);g.fillRect(110,150,36,6);
  pp(g,gg=>{gg.beginPath();gg.moveTo(40,150);gg.lineTo(6,140);gg.lineTo(12,168);gg.closePath()},dk,3);
  pp(g,gg=>{gg.beginPath();gg.arc(196,96,30,0,6.28)},'#8a8a96',4);g.save();g.globalAlpha=.8;g.fillStyle='#6fae8a';g.beginPath();g.ellipse(186,124,22,12,0,0,6.28);g.fill();g.fillStyle='#9a5a9a';g.beginPath();g.ellipse(176,128,14,9,0,0,6.28);g.fill();g.restore();
  g.fillStyle='#f4a020';g.beginPath();g.arc(206,90,7,0,6.28);g.fill();g.fillStyle='#111';g.beginPath();g.arc(207,90,3.5,0,6.28);g.fill();pp(g,gg=>{gg.beginPath();gg.moveTo(222,96);gg.lineTo(248,104);gg.lineTo(222,108);gg.closePath()},'#3a3a44',2);
  g.strokeStyle='#d0607a';g.lineWidth=6;g.lineCap='round';[[120],[150]].forEach(([fx])=>{g.beginPath();g.moveTo(fx,186);g.lineTo(fx,226);g.moveTo(fx-12,226);g.lineTo(fx+12,226);g.stroke()});return c}
function mastArt(){const [c,g]=mk(1600,700);// 3 OHE masts + catenary + contact wire spanning, wire at y 120/200
  [[160],[800],[1440]].forEach(([mx])=>{pp(g,gg=>{gg.beginPath();gg.rect(mx-22,80,44,620)},'#b5502f',5);g.strokeStyle='rgba(60,30,10,.35)';g.lineWidth=3;for(let i=0;i<12;i++){g.beginPath();g.moveTo(mx-22,100+i*50);g.lineTo(mx+22,125+i*50);g.stroke()}
    pp(g,gg=>{gg.beginPath();gg.rect(mx-22,96,300,16)},'#8a3a22',3);for(let k=0;k<3;k++){g.fillStyle='#7a5a3a';g.beginPath();g.ellipse(mx+80+k*14,190,8,14,0,0,6.28);g.fill()}});
  g.save();g.lineCap='round';g.strokeStyle='#ffffff';g.lineWidth=14;g.beginPath();g.moveTo(0,130);for(let i=0;i<=40;i++){const px=i*40,s=(px%640)/640;g.lineTo(px,130+Math.sin(s*3.14)*40)}g.stroke();g.strokeStyle='#2a2010';g.lineWidth=6;g.stroke();
  g.strokeStyle='#ffffff';g.lineWidth=14;g.beginPath();g.moveTo(0,200);g.lineTo(1600,200);g.stroke();g.strokeStyle='#2a2010';g.lineWidth=7;g.stroke();g.lineWidth=3;for(let i=0;i<40;i++){const px=i*40,s=(px%640)/640;g.beginPath();g.moveTo(px,130+Math.sin(s*3.14)*40);g.lineTo(px,200);g.stroke()}g.restore();[[300,IMG.pig],[520,IMG.pig2],[1080,IMG.pig]].forEach(([px,im])=>g.drawImage(im,px,200-222+10,200,185));return c}
function trainArt(){const [c,g]=mk(1500,300);pp(g,gg=>{gg.beginPath();gg.moveTo(20,280);gg.lineTo(20,110);gg.quadraticCurveTo(30,60,120,56);gg.lineTo(1480,56);gg.lineTo(1480,280);gg.closePath()},'#c0392b',6);
  g.fillStyle='#f2c14e';g.fillRect(20,200,1460,18);for(let i=0;i<14;i++){g.fillStyle='#2a2010';g.fillRect(200+i*92,96,60,56)}g.fillStyle='#2a2010';g.beginPath();g.moveTo(40,120);g.quadraticCurveTo(50,80,110,80);g.lineTo(110,150);g.lineTo(40,150);g.closePath();g.fill();
  g.strokeStyle='#2a2010';g.lineWidth=6;g.beginPath();g.moveTo(300,56);g.lineTo(360,10);g.lineTo(420,56);g.moveTo(330,8);g.lineTo(400,8);g.stroke();for(let k=0;k<10;k++){g.fillStyle='#1d1a14';g.beginPath();g.arc(80+k*150,282,18,0,6.28);g.fill()}return c}
function setup(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1150);sk.addColorStop(0,'#ffe9a0');sk.addColorStop(.7,'#fff3cc');sk.addColorStop(1,'#fff8e6');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    paper(g,gg=>{gg.beginPath();gg.arc(860,260,80,0,6.28)},'#fff6c8',{rim:6,rimCol:'#ffffff'});for(let i=0;i<5;i++){g.globalAlpha=.7;paper(g,gg=>{gg.beginPath();gg.ellipse(hash(i*3)*1080,150+hash(i+5)*360,140,26,0,0,6.28)},'#fffbea',{rim:3,rimCol:'#ffffff'});g.globalAlpha=1}
    pp(g,gg=>{gg.beginPath();gg.moveTo(0,1150);gg.quadraticCurveTo(300,1060,560,1110);gg.quadraticCurveTo(820,1060,1080,1120);gg.lineTo(1080,1190);gg.lineTo(0,1190);gg.closePath()},'#e9c27a',3);
    g.fillStyle='#d9973f';g.fillRect(0,1190,1080,730);speck(g,2600,['#b5702a','#f2c070','#8a5a2a','#fff0c8'],0,1190,1080,730,3,.65,6);fibre(g,1080,1920,700,.05);IMG.bg=c}
  IMG.pig=pigeonArt();IMG.pig2=pigeonArt({body:'#b0aab0'});IMG.mast=mastArt();IMG.train=trainArt();
  {const [c,g]=mk(1600,240);[[300,IMG.pig],[520,IMG.pig2],[1080,IMG.pig]].forEach(([px,im])=>g.drawImage(im,px,0,240,222));IMG.pigs=c}
  {const [c,g]=mk(1500,140);g.fillStyle='#6a4a2a';for(let i=0;i<30;i++)g.fillRect(i*52,30,34,90);g.fillStyle='#d8dbe0';g.fillRect(0,46,1500,12);g.fillRect(0,96,1500,12);IMG.track=c}
  {const [c,g]=mk(300,420);pp(g,gg=>{gg.beginPath();gg.rect(140,140,16,280)},'#6a4a2a',3);pp(g,gg=>{gg.beginPath();gg.moveTo(150,10);gg.lineTo(290,250);gg.lineTo(10,250);gg.closePath()},'#ffd23f',6);g.fillStyle='#111';g.font='800 120px B';g.textAlign='center';g.fillText('⚡',150,220);IMG.sign=c}
  IMG.pilot=hero({bare:false,skin:'#9c6a44',top:'#f4efe4',bottom:'#3a3a40',expr:'calm',moustache:true,armR:'wave',hair:HAIR.short('#1d1a1c'),collar:(g,cx)=>{g.fillStyle='#e8742a';g.fillRect(cx-60,210,120,14)}});
  IMG.track2=hero({bare:false,skin:'#7a4a2a',top:'#e8742a',bottom:'#5a4a3a',expr:'smile',armR:'down',hair:HAIR.short('#1d1a1c')});
  D3.addSet('yard',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[
    {k:'mast',img:IMG.mast,w:1700,x:540,by:GB,z:-1.6,cols:8,t0:0},
    {k:'track',img:IMG.track,w:1600,x:540,by:GB,z:-.4,cols:6,t0:0},
    {k:'train',img:IMG.train,mode:'card',w:1100,x:620,by:GB,z:-.35,anim:'pop',t0:.2},
    {k:'sign',img:IMG.sign,mode:'card',w:150,x:880,by:GB,z:.9,anim:'pop',t0:.3},
    {k:'pilot',img:IMG.pilot,mode:'card',w:170,x:340,by:GB,z:1.1,anim:'pop',t0:99},
    {k:'track2',img:IMG.track2,mode:'card',w:165,x:820,by:GB,z:1.4,anim:'pop',t0:99}]});
}
// wire y on screen: project mast layer then compute top of image
function wireY(){const [mx,my]=D3.project('yard','mast',0);const [,my1]=D3.project('yard','mast',1);return my1+(my-my1)*(200/700)}
function sparks(cx,cy,t,n=10,a=1){x.save();x.globalAlpha=a;for(let i=0;i<n;i++){const ang=hash(i+Math.floor(t*14))*6.28,l=20+hash(i*3+Math.floor(t*14))*60;x.strokeStyle=i%2?'#fff6a0':'#ffd23f';x.lineWidth=4;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(ang)*l,cy+Math.sin(ang)*l);x.stroke()}x.restore()}
function glowWire(y,t,a=1){x.save();x.globalAlpha=a;x.shadowColor='#ffd23f';x.shadowBlur=30;x.strokeStyle='#ffe970';x.lineWidth=10;x.beginPath();x.moveTo(-20,y);x.lineTo(W+20,y);x.stroke();x.restore()}
function electrons(y,t,skip0,skip1,a=1){x.save();x.globalAlpha=a;for(let i=0;i<22;i++){const px=((t*320+i*60)%1260)-90;x.fillStyle='#fff6a0';x.shadowColor='#ffd23f';x.shadowBlur=16;x.beginPath();x.arc(px,y+(px>skip0&&px<skip1?0:0),9,0,6.28);x.fill()}x.restore()}
function macroWire(t,lt,o={}){// close-up: one big wire across, pigeons sitting
  sky('#ffe9a0','#fff3cc','#fff8e6',H);x.save();x.globalAlpha=.5;for(let i=0;i<3;i++){x.fillStyle='#b5502f';x.fillRect(120+i*420,0,40,H)}x.restore();
  const y=o.y||1000;x.save();shadowOn(14,8,.3);x.strokeStyle='#ffffff';x.lineWidth=40;x.beginPath();x.moveTo(-40,y);x.lineTo(W+40,y);x.stroke();x.strokeStyle='#2a2010';x.lineWidth=26;x.stroke();x.restore();if(o.glow)glowWire(y,t,o.glow);
  (o.birds||[[300,1],[640,1.1]]).forEach(([bx,sc],i)=>{const l=o.land?lt-.2-i*.25:1;if(l<=0)return;const fy=y-14+(1-eo(cl(l/.5)))*-500;x.save();x.translate(bx,fy+Math.sin(t*2+i)*3);x.scale(sc*1.4,sc*1.4);x.drawImage(IMG.pig,-150,-226,260,240);x.restore()})}
function S1(lt,t){SETN='yard';const k=eio(lt/6);d3f(99,t,{el:.08,dist:.82-.06*k,az:-.18+.12*k,ly:.25},{over:{train:{dx:1.6-lt*.35}}});
  const wy=wireY();glowWire(wy,t,.55+.45*Math.sin(t*9));sparks(380+lt*-30,wy,t,10,1);
  slam('25,000 वोल्ट!',540,300,110,lt+.6,'#FFE14D');
  if(lt>R(2)){const l=lt-R(2);x.save();x.translate(560,1500-260*eo(cl(l/.6)));shadowOn(12,6);x.fillStyle='#c68a5e';x.beginPath();rr(-40,-150,80,170,30);x.fill();for(let i=0;i<4;i++){rr(-40+i*21,-220,18,90,9);x.fill()}x.restore();stamp('⚠ जानलेवा',540,760,74,lt-R(3),'#E23B3B',-.06);redCircle(560,wy+10,140,60,(l-.3)/.4)}}
function S2(lt,t){macroWire(t,lt,{land:1,y:1020});slam('फिर भी आराम से!',540,420,92,lt-(R(5)-R(4)),'#FFE14D',.03);if(lt>R(5)-R(4)+.3)sparkles(470,840,240,t,8,'#fff6a0')}
function S3(lt,t){SETN='yard';const k=eio(lt/4.9);d3f(99,t,{el:.12-.06*k,dist:.92,az:.25-.4*k,ly:.15},{over:{train:{dx:-1.2+lt*.5},pigs:{l:2}}});const wy=wireY();sparks(540,wy,t,8,.9);
  slam('ओवरहेड तार',540,300,96,lt,'#FFE14D');if(lt>R(7)-R(6))chip('🚆 लगभग सारी ट्रेनें इसी से',540,520,50,(lt-(R(7)-R(6)))/.3,'#2a2010','#FFE14D',-.02)}
function S4(lt,t){SETN='yard';const T11=R(11)-R(8);d3f(99,t,{el:.1,dist:.66,az:-.25+.08*lt,ly:-.1},{over:{train:{hide:1},pigs:{l:2},pilot:{l:lt+.3},sign:{hide:1}}});
  const [px,py]=D3.project('yard','pilot',1.02);qmarks(lt,[[px-70,py-40,-.2],[px+80,py-70,.15],[860,520,.2]]);slam('करंट क्यों नहीं?',540,300,92,lt,'#FFE14D');
  if(lt>R(10)-R(8))chip('जवाब: इसके दोनों पैरों में…',540,520,48,(lt-(R(10)-R(8)))/.3,'#111','#FFE14D');if(lt>T11){const wy=wireY();redCircle(540,wy-20,200,80,(lt-T11)/.5)}}
function S5(lt,t){// UNIQUE X-ray current
  const T13=R(13)-R(12),T14=R(14)-R(12),T15=R(15)-R(12),T16=R(16)-R(12);x.fillStyle='#120e06';x.fillRect(0,0,W,H);x.save();x.globalAlpha=.25;for(let i=0;i<30;i++){x.strokeStyle='#ffd23f';x.lineWidth=1;x.beginPath();x.moveTo(0,i*66);x.lineTo(W,i*66);x.stroke()}x.restore();
  const y=1020;glowWire(y,t,1);electrons(y,t,300,560);
  x.save();x.translate(430,y-14);x.scale(1.5,1.5);x.globalAlpha=.9;x.filter='brightness(1.6) saturate(.4)';x.drawImage(IMG.pig,-150,-226,260,240);x.restore();
  slam('X-RAY: करंट का रास्ता',540,300,70,lt,'#FFE14D',-.02);
  if(lt<T14){chip('करंट = वोल्टेज का फ़र्क़',540,560,52,(lt-.3)/.3,'#FFE14D','#111')}
  else{chip('25,000 V',300,y+120,46,(lt-T14)/.3,'#FFE14D','#111');chip('25,000 V',620,y+120,46,(lt-T14-.25)/.3,'#FFE14D','#111');
    if(lt>T15)stamp('फ़र्क़ = 0 V',540,620,80,lt-T15,'#2fb36a',.05);if(lt>T16)chip('करंट बाहर से निकल गया ✓',540,1240,48,(lt-T16)/.3,'#2fb36a','#fff')}}
function S6(lt,t){const T18=R(18)-R(17),T19=R(19)-R(17),T20=R(20)-R(17);
  if(lt<T19){macroWire(t,lt,{y:1020,birds:[[640,1.1]]});x.save();x.fillStyle='#b5502f';shadowOn(12,6);x.fillRect(880,500,60,1300);x.restore();
    const wing=eo(cl(lt/.6));x.save();x.translate(760,880);x.rotate(-.5*wing);x.fillStyle='#8a8a96';x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.ellipse(70,0,110*wing+10,30,0,0,6.28);x.fill();x.stroke();x.restore();
    if(lt>T18){x.fillStyle=`rgba(226,59,59,${.25+.2*Math.sin(t*30)})`;x.fillRect(0,0,W,H);x.save();x.strokeStyle='#ff4a3a';x.lineWidth=12;x.shadowColor='#ff4a3a';x.shadowBlur=24;x.beginPath();x.moveTo(400,1006);x.lineTo(700,960);x.lineTo(880,900);x.lineTo(900,1800);x.stroke();x.restore();stamp('रास्ता बन गया!',540,560,76,lt-T18,'#E23B3B',-.05)}
    slam('खंभा छुआ तो?',540,300,92,lt,'#FFE14D')}
  else{const l=lt-T19;SETN='yard';d3f(99,t,{el:.06,dist:.72,az:.18,ly:.05},{over:{train:{hide:1},pigs:{l:2},track2:{l:l+.3},sign:{l:2}}});const [tx,ty]=D3.project('yard','track2',.5);
    arrowL(tx+120,ty-120,tx+120,ty+170,(l-.2)/.5,'#E23B3B',14);chip('इंसान → ज़मीन से जुड़ा',540,520,50,l/.3,'#E23B3B','#fff');if(lt>T20)stamp('⚠ रेलवे तार से दूर रहिए',540,700,58,lt-T20,'#E23B3B',-.04)}}
function OUT(lt,t){outroSimple(lt,t,l=>{SETN='yard';d3f(99,t,{el:.08,dist:.82,az:-.18,ly:.25},{over:{train:{dx:1.6},pigs:{l:2}}});glowWire(wireY(),t,.4)},{t1:'पता था?',cmt:'विज्ञान ⚡',c:.45,s:1.8,f1:'#FFE14D'})}
const SCN=[{at:0,f:S1},{at:R(4),f:S2,tr:'zoom',d:.4},{at:R(6),f:S3,tr:'whip',d:.4},{at:R(8),f:S4,tr:'flash',d:.35},{at:R(12),f:S5,tr:'iris',d:.45},{at:R(17),f:S6,tr:'flash',d:.35},{at:R(21),f:OUT,tr:'whip',d:.4}];
function events(){ev(0,'riser',.6);ev(.1,'boom',.5);ev(.4,'fire',.4);ev(R(2),'whoosh');ev(R(3),'stamp',.8);ev(R(4)-.2,'whoosh');for(let i=0;i<2;i++)ev(R(4)+.3+i*.25,'flap',.7);ev(R(5),'slap',.6);ev(R(6)-.2,'whoosh');ev(R(6)+.2,'fire',.35);ev(R(7),'pop');
  ev(R(8)-.2,'flip');ev(R(10),'riser');ev(R(11),'scribble');ev(R(12)-.3,'boom',.5);ev(R(12)+.1,'fire',.4);ev(R(14),'pop');ev(R(14)+.25,'pop');ev(R(15),'stamp',.7);ev(R(16),'sparkle');ev(R(17)-.2,'whoosh');ev(R(18),'boom',.6);ev(R(18)+.05,'fire',.5);ev(R(19),'whoosh');ev(R(20),'stamp',.8);outroSimpleEv(R(21),{c:.45,s:1.8})}
