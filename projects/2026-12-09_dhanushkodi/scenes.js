// 3D papercraft diorama version (Rann-style engine), realistic-proportion characters.
// COLOUR: sepia 1964 archive storm, brown/olive sea, red accents (not blue)
// Dhanushkodi 1964 — recipe "storm-night red alert -> silent dawn ruins": navy storm, rain + lightning, lit paper train on the coast line,
// a red cyclone spiral on a drawn map, wind counter, side cross-section of the storm surge with a human-height ruler, narrow sand spit top view,
// calm pale dawn with church + station ruins. Respectful: no bodies, no gore. Characters: station master with lantern, fisherman family,
// radio operator. All art in code. Voice Viraj, tempo 1.07.
useStyle('news',()=>{x.save();x.globalCompositeOperation='color';x.fillStyle='rgba(120,80,40,.28)';x.fillRect(0,0,W,H);x.restore();letterbox(1);x.save();x.fillStyle='#d62828';x.fillRect(780,86,250,46);x.fillStyle='#fff';x.font=F(800,30);x.textAlign='center';x.textBaseline='middle';x.fillText('23 दिसंबर 1964',905,110);x.restore()});
const R=k=>P[k];const RAAZ=P[14],OUTRO=P[23];
KEYW=['ट्रेन','सौ','बचा।','"रहने','नहीं"','धनुषकोडी','चौंसठ।','क्यों','पच्चीस','दीवार','चालीस','धकेला','सात','पतली','ऊँची','आठ','बसा।','"ओम','शांति"','सब्सक्राइब'];
WAVECOLS=['#2e2a1a','#4e4630','#8a7a50','#e8d8b0'];
function trainArt(lit=1){const [c,g]=mk(1500,260);// engine + 3 coaches
  paper(g,gg=>{gg.beginPath();rrG(gg,20,60,300,150,18)},'#2b2a30',{rim:5,inner:g2=>{g2.fillStyle='#c0392b';g2.fillRect(20,170,300,14)}});paper(g,gg=>{gg.beginPath();gg.rect(230,10,46,60)},'#2b2a30',{rim:4});
  g.fillStyle=lit?'#ffe28a':'#4a4a50';g.beginPath();g.arc(40,120,20,0,6.28);g.fill();
  for(let k=0;k<3;k++){const x0=340+k*380;paper(g,gg=>{gg.beginPath();rrG(gg,x0,50,360,160,14)},'#7a2e2e',{rim:5,inner:g2=>{g2.fillStyle='#f2c14e';g2.fillRect(x0,180,360,10);for(let w=0;w<6;w++){g2.fillStyle=lit?'#ffe28a':'#3a3a40';g2.fillRect(x0+20+w*56,80,38,46)}}})}
  for(let k=0;k<12;k++){g.fillStyle='#1d1a24';g.beginPath();g.arc(60+k*120,222,26,0,6.28);g.fill();g.fillStyle='#8a8a90';g.beginPath();g.arc(60+k*120,222,8,0,6.28);g.fill()}return c}
function houseArt(col,roof){const [c,g]=mk(260,280);paper(g,gg=>{gg.beginPath();gg.rect(20,110,220,160)},col,{rim:5,inner:g2=>{g2.fillStyle='#4a3a2a';g2.fillRect(105,180,50,90);g2.fillStyle='#ffe9a8';g2.fillRect(40,140,40,36);g2.fillRect(180,140,40,36)}});
  paper(g,gg=>{gg.beginPath();gg.moveTo(0,120);gg.lineTo(130,20);gg.lineTo(260,120);gg.closePath()},roof,{rim:5});return c}
function churchArt(ruin){const [c,g]=mk(380,520);paper(g,gg=>{gg.beginPath();if(ruin){gg.moveTo(30,520);gg.lineTo(30,200);gg.lineTo(90,160);gg.lineTo(120,210);gg.lineTo(170,120);gg.lineTo(210,180);gg.lineTo(260,150);gg.lineTo(300,230);gg.lineTo(350,200);gg.lineTo(350,520)}else{gg.moveTo(30,520);gg.lineTo(30,200);gg.lineTo(190,90);gg.lineTo(350,200);gg.lineTo(350,520)}gg.closePath()},ruin?'#c9b89a':'#efe6d6',{rim:6,inner:g2=>{
    g2.fillStyle=ruin?'#7fa6c0':'#5a4a3a';g2.beginPath();g2.moveTo(150,520);g2.lineTo(150,380);g2.quadraticCurveTo(190,330,230,380);g2.lineTo(230,520);g2.fill();[[80,280],[270,280]].forEach(([a,b])=>{g2.beginPath();g2.moveTo(a,b+80);g2.lineTo(a,b);g2.quadraticCurveTo(a+20,b-30,a+40,b);g2.lineTo(a+40,b+80);g2.fill()});
    if(ruin){g2.strokeStyle='rgba(80,60,40,.4)';g2.lineWidth=3;for(let i=0;i<8;i++){g2.beginPath();g2.moveTo(40+hash(i)*300,220+hash(i+3)*280);g2.lineTo(60+hash(i+5)*300,240+hash(i+7)*280);g2.stroke()}}}});
  if(!ruin){paper(g,gg=>{gg.beginPath();gg.rect(184,20,12,70);gg.rect(166,40,48,12)},'#8a6a4a',{rim:3})}return c}
function setup(){
  IMG.train=trainArt(1);IMG.trainD=trainArt(0);IMG.h1=houseArt('#e9d8b8','#b5502f');IMG.h2=houseArt('#d8cdb8','#7a5a3e');IMG.h3=houseArt('#efe0c8','#8a3a22');IMG.church=churchArt(0);IMG.churchR=churchArt(1);
  IMG.master=hero({bare:false,skin:'#8a5a3a',top:'#f4efe4',bottom:'#2a3a5a',expr:'worried',moustache:true,armR:'hold',item:ITEM.lantern,hair:HAIR.short('#1d1a1c')});
  IMG.fisher=hero({skin:'#7a4a2a',bottom:'#e8e2d0',uttariya:'#2f6f5f',sash:'#2f6f5f',expr:'calm',moustache:true,hair:HAIR.short('#1d1a1c')});
  IMG.fisherW=adult({female:1,skin:'#7a4a2a',expr:'calm',saree:'#c0392b',border:'#f2c14e',pallu:1,top:'#c0392b',armR:'down',armL:'down',hair:HAIR.bun('#1d1a1c')});
  IMG.radio=hero({bare:false,skin:'#9c6a44',top:'#d9cfa8',bottom:'#5a5040',expr:'stern',armR:'phone',armL:'down',hair:HAIR.short('#1d1a1c')});
  const bgImg=(night)=>{const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1120);if(night){sk.addColorStop(0,'#1c120a');sk.addColorStop(.7,'#3a2818');sk.addColorStop(1,'#5c4428')}else{sk.addColorStop(0,'#e9c99a');sk.addColorStop(.7,'#f6e2c0');sk.addColorStop(1,'#fbeedd')}
    g.fillStyle=sk;g.fillRect(0,0,1080,1920);for(let i=0;i<6;i++){g.globalAlpha=night?.9:.6;paper(g,gg=>{gg.beginPath();gg.ellipse(hash(i*3)*1080,140+hash(i+5)*380,170,50,0,0,6.28)},night?'#4a3826':'#fff4e2',{rim:3,rimCol:night?'#5c4630':'#ffffff'});g.globalAlpha=1}
    g.fillStyle=night?'#4e4630':'#b8a678';g.fillRect(0,1050,1080,140);g.strokeStyle='rgba(255,240,210,.35)';g.lineWidth=3;for(let j=0;j<4;j++){g.beginPath();for(let i=0;i<=24;i++)g.lineTo(i*45,1070+j*28+Math.sin(i*.9+j)*6);g.stroke()}
    g.fillStyle=night?'#8a7656':'#ead6ae';g.fillRect(0,1190,1080,730);speck(g,1600,night?['#6a5a40','#a08a66']:['#d4bc8e','#fff2d6','#c4a878'],0,1190,1080,730,2.4,.6,6);fibre(g,1080,1920,700,.05);return c};
  IMG.bgN=bgImg(1);IMG.bgD=bgImg(0);
  {const [c,g]=mk(1400,380);g.drawImage(IMG.h2,40,120,200,215);g.drawImage(IMG.church,300,20,260,356);g.drawImage(IMG.h1,620,120,200,215);g.drawImage(IMG.h3,900,130,190,205);g.drawImage(IMG.h2,1160,140,180,195);IMG.townRow=c}
  {const [c,g]=mk(1400,380);g.fillStyle='#c9b89a';[[40,300,160,120],[620,300,170,90],[900,300,150,110],[1160,300,160,80]].forEach(([a,b,w,h],i)=>{paper(g,gg=>{gg.beginPath();gg.moveTo(a,b+60);gg.lineTo(a,b-h);gg.lineTo(a+w*.4,b-h+30);gg.lineTo(a+w*.6,b-h-20);gg.lineTo(a+w,b-h+20);gg.lineTo(a+w,b+60);gg.closePath()},'#c9b89a',{rim:4})});g.drawImage(IMG.churchR,300,20,260,356);IMG.ruinRow=c}
  {const [c,g]=mk(1500,520);paper(g,gg=>{gg.beginPath();gg.moveTo(0,520);gg.lineTo(0,260);gg.quadraticCurveTo(400,40,820,80);gg.quadraticCurveTo(1150,110,1260,300);gg.quadraticCurveTo(1150,230,1110,330);gg.lineTo(1500,520);gg.closePath()},'#4e4630',{rim:8,rimCol:'#e8dcc0'});
    for(let i=0;i<30;i++){g.fillStyle='#f4ead6';g.beginPath();g.arc(700+hash(i)*560,90+hash(i+3)*120,6+hash(i+5)*12,0,6.28);g.fill()}IMG.wall=c}
  {const [c,g]=mk(1500,120);g.fillStyle='#5a4a3a';for(let i=0;i<30;i++)g.fillRect(i*52,40,34,70);g.fillStyle='#c9ccd6';g.fillRect(0,50,1500,10);g.fillRect(0,90,1500,10);IMG.track=c}
  D3.addSet('storm',{bg:IMG.bgN,floorY:1500,groundBy:1300,layers:[
    {k:'wall',img:IMG.wall,w:1500,x:500,by:1180,z:-2.2,cols:6,t0:0,snap:false,fx:'bob'},
    {k:'track',img:IMG.track,w:1500,x:540,by:1300,z:-.3,cols:6,t0:0},
    {k:'train',img:IMG.train,mode:'card',w:1100,x:560,by:1290,z:-.25,anim:'pop',t0:0},
    {k:'master',img:IMG.master,mode:'card',w:170,x:300,by:1300,z:1.0,anim:'pop',t0:99}]});
  D3.addSet('town',{bg:IMG.bgD,floorY:1500,groundBy:1300,layers:[{k:'row',img:IMG.townRow,w:1500,x:540,by:1300,z:-.9,cols:7,t0:0},
    {k:'fisher',img:IMG.fisher,mode:'card',w:160,x:300,by:1300,z:.6,anim:'pop',t0:.2},{k:'fisherW',img:IMG.fisherW,mode:'card',w:150,x:420,by:1300,z:.7,anim:'pop',t0:.3}]});
  D3.addSet('ruins',{bg:IMG.bgD,floorY:1500,groundBy:1300,layers:[{k:'row',img:IMG.ruinRow,w:1500,x:540,by:1300,z:-.9,cols:7,t0:0},
    {k:'fisher',img:IMG.fisher,mode:'card',w:160,x:260,by:1300,z:.6,anim:'pop',t0:99},{k:'fisherW',img:IMG.fisherW,mode:'card',w:150,x:380,by:1300,z:.7,anim:'pop',t0:99},{k:'radio',img:IMG.radio,mode:'card',w:160,x:840,by:1300,z:.8,anim:'pop',t0:99}]});
}
function oliveRise(yTop,t,a=.88){if(yTop>=H)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,yTop,0,H);g.addColorStop(0,'#6a5e3c');g.addColorStop(1,'#2e2a1a');x.fillStyle=g;x.beginPath();x.moveTo(0,H);for(let i=0;i<=30;i++)x.lineTo(i/30*W,yTop+Math.sin(i*.8+t*4)*18);x.lineTo(W,H);x.closePath();x.fill();
  x.globalAlpha=1;x.strokeStyle='#efe2c4';x.lineWidth=7;x.beginPath();for(let i=0;i<=30;i++)x.lineTo(i/30*W,yTop+Math.sin(i*.8+t*4)*18);x.stroke();x.restore()}
function lantern(cx,cy,t){x.save();x.translate(cx,cy+Math.sin(t*3)*4);const g=x.createRadialGradient(0,0,4,0,0,120);g.addColorStop(0,'rgba(255,220,140,.7)');g.addColorStop(1,'rgba(255,220,140,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,120,0,6.28);x.fill();
  x.fillStyle='#2b2a30';x.fillRect(-18,-40,36,8);x.fillStyle='#ffd36b';rr(-16,-32,32,44,6);x.fill();x.strokeStyle='#2b2a30';x.lineWidth=4;x.stroke();x.restore()}
function stormSky(t,a=1){sky('#1c120a','#3a2818','#5c4428',1000);x.save();x.globalAlpha=.9;for(let i=0;i<6;i++){const cx=(i*240+t*40)%1500-200;x.fillStyle=i%2?'#4a3826':'#36281a';x.beginPath();x.ellipse(cx,160+hash(i)*220,260,90,0,0,6.28);x.fill()}x.restore()}
function stormSea(y,t,amp=26){seaBand(y,amp,['#4e4630','#3e3824','#2e2a1a'],t,1.8)}
// ---------- scenes ----------
function S1(lt,t){SETN='storm';const T2=R(2),T3=R(3),k=eio(cl((lt-.6)/2.0));const sh=lt<2.6?Math.sin(t*40)*.25*k:0;
  d3f(99,t,{el:.06,dist:.84-.06*eio(lt/6),az:-.1+.12*eio(lt/6),ly:.1},{shake:sh,over:{wall:{dy:-.6+1.2*eio(cl(lt/1.6)),dx:.5-lt*.2},train:{rz:-k*.28,dy:-k*1.2,dx:lt*.08}}});
  lightning(t,(lt>.15&&lt<.27)||(lt>1.9&&lt<2.0)||(lt>4.1&&lt<4.18));oliveRise(lerp(1500,1060,eio(cl((lt-1.0)/1.6))),t,.82);
  if(lt>1.6){x.save();for(let i=0;i<26;i++){const ph=((lt*.7+hash(i))%1);x.globalAlpha=.6*(1-ph);x.strokeStyle='#efe2c4';x.lineWidth=3;x.beginPath();x.arc(120+hash(i+2)*840,1600-ph*480,5+hash(i+4)*12,0,6.28);x.stroke()}x.restore()}
  rain(t,.45);tape('एक रात… पूरी ट्रेन समुद्र में!',500,250,60,cl(lt/.2+.8),{seed:3});
  if(lt>T2)counter(200*cl((lt-T2)/1.2),' यात्री',540,560,70,lt-T2);if(lt>T3)stamp('कोई नहीं बचा',540,760,72,lt-T3,'#E23B3B',-.06)}
function town(t,ruin,lt){}
function S2(lt,t){const T5=R(5)-R(4),ru=lt>T5+.9;SETN=ru?'ruins':'town';d3f(99,t,{el:.08,dist:.82-.03*lt,az:.15-.06*lt,ly:.15},{over:{fisher:{hide:ru},fisherW:{hide:ru}}});
  if(!ru){x.fillStyle=`rgba(255,250,235,${lt>T5+.7?cl((lt-T5-.7)/.2):0})`;x.fillRect(0,0,W,H)}
  card(lt-.3,(a0,b0,w0,h0)=>{x.fillStyle='#fbf6ea';x.fillRect(a0,b0,w0,h0);x.fillStyle='#14223a';x.font=F(800,40);x.textAlign='center';x.fillText('सरकारी आदेश',a0+w0/2,b0+70);x.fillStyle='rgba(20,34,58,.3)';for(let i=0;i<5;i++)x.fillRect(a0+40,b0+110+i*40,w0-80,12)},300,330,170,740);
  stamp('रहने लायक नहीं',540,560,66,lt-T5,'#E23B3B',-.08)}
function S3(lt,t){// 10.07..14.47 map + calendar
  x.fillStyle='#ecdcb8';x.fillRect(0,0,W,H);for(let j=0;j<18;j++){x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=3;x.beginPath();for(let i=0;i<=20;i++){const px=i*60,py=80+j*100+Math.sin(i*.8+t+j)*8;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
  const p=back(lt/.4);x.save();x.translate(540,760);x.scale(p,p);x.fillStyle='#ead9b6';x.strokeStyle='#14223a';x.lineWidth=5;
  x.beginPath();x.moveTo(-540,-420);x.lineTo(-300,-380);x.lineTo(-330,-200);x.lineTo(-520,-160);x.closePath();x.fill();x.stroke();// mainland TN
  x.beginPath();x.moveTo(-260,-130);x.quadraticCurveTo(-120,-170,0,-120);x.lineTo(140,-40);x.lineTo(260,30);x.lineTo(250,48);x.lineTo(120,-10);x.quadraticCurveTo(-100,-60,-260,-90);x.closePath();x.fill();x.stroke();// Pamban island + spit
  x.beginPath();x.moveTo(380,140);x.quadraticCurveTo(560,160,560,420);x.lineTo(300,420);x.quadraticCurveTo(280,240,380,140);x.closePath();x.fill();x.stroke();
  x.fillStyle='#14223a';x.font=F(800,34);x.textAlign='center';x.fillText('रामेश्वरम',-140,-160);x.fillText('श्रीलंका',440,300);x.fillStyle='#E23B3B';x.beginPath();x.arc(250,38,14,0,6.28);x.fill();x.restore();
  if(lt>.6){x.save();x.setLineDash([16,12]);x.strokeStyle='#E23B3B';x.lineWidth=6;const q=eo(cl((lt-.6)/.8));x.beginPath();x.moveTo(800,800);x.lineTo(800+(930-800)*q,800+(920-800)*q);x.stroke();x.restore();chip('24 किमी',960,830,44,(lt-1.1)/.3,'#fff','#111')}
  chip('धनुषकोडी',730,700,52,(lt-.3)/.3,'#E23B3B','#fff',-.03);tape('धनुषकोडी',500,250,90,cl((lt-.1)/.3),{seed:7,fill:'#FFD43B'});
  const T7=R(7)-R(6);if(lt>T7-.2){const l=lt-T7+.2,fl=cl(l/.5);x.save();x.translate(260,1080);x.scale(back(l/.3),back(l/.3));shadowOn(16,8);x.fillStyle='#fff';rr(-150,-140,300,280,18);x.fill();shadowOff();x.fillStyle='#E23B3B';rr(-150,-140,300,80,18);x.fill();x.fillRect(-150,-80,300,20);
    x.fillStyle='#fff';x.font=F(800,40);x.textAlign='center';x.fillText('दिसंबर',0,-88);x.fillStyle='#111';x.font=F(800,120);x.fillText('23',0,50);x.font=F(800,40);x.fillText(lt>R(8)-R(6)?'1964':'',0,115);x.restore()}}
function S4(lt,t){SETN='storm';const T11=R(11)-R(9),T12=R(12)-R(9);d3f(99,t,{el:.05,dist:.7,az:.2-.06*lt,ly:.1},{over:{train:{hide:1},master:{l:lt+.3},wall:{dy:-.8}}});lightning(t,lt>.4&&lt<.5);rain(t,.4);
  const [mx,my]=D3.project('storm','master',1.05);qmarks(lt,[[mx-70,my-30,-.2],[mx+80,my-60,.15]]);tape('पूरा शहर क्यों मिटा?',500,250,74,cl(lt/.3),{seed:15});
  if(lt>T11)chip('जवाब: एक दीवार…',540,560,52,(lt-T11)/.3,'#111','#FFD43B');
  if(lt>T12){const l=lt-T12,lev=lerp(1330,560,eo(cl(l/1.6)));x.save();x.globalAlpha=.95;const g=x.createLinearGradient(0,lev,0,H);g.addColorStop(0,'#7a6c44');g.addColorStop(1,'#2e2a1a');x.fillStyle=g;x.beginPath();x.moveTo(600,H);x.lineTo(600,lev+40);
    for(let i=0;i<=12;i++)x.lineTo(600+i*40,lev+Math.sin(i*.9+t*5)*14);x.lineTo(W,H);x.closePath();x.fill();x.strokeStyle='#efe2c4';x.lineWidth=8;x.beginPath();for(let i=0;i<=12;i++)x.lineTo(600+i*40,lev+Math.sin(i*.9+t*5)*14);x.stroke();x.restore();
    ruler(1030,1330,lev,'25 फ़ुट',l-.3,'#fff');if(lt>R(13)-R(9))stamp('पानी की!',780,700,70,lt-(R(13)-R(9)),'#8a5a2a',.06)}}
function cyclone(cx,cy,r,t,a=1){x.save();x.translate(cx,cy);x.rotate(-t*2.2);x.globalAlpha=a;for(let k=0;k<4;k++){x.rotate(1.57);x.strokeStyle='rgba(230,60,60,.85)';x.lineWidth=18-k*2;x.lineCap='round';x.beginPath();for(let i=0;i<40;i++){const th=i*.16,rr2=r*(1-i/44);i?x.lineTo(Math.cos(th)*rr2,Math.sin(th)*rr2):x.moveTo(Math.cos(th)*rr2,Math.sin(th)*rr2)}x.stroke()}x.fillStyle='#fff';x.beginPath();x.arc(0,0,16,0,6.28);x.fill();x.restore()}
function S5(lt,t){// 21.64..29.92 explainer: wind 240 -> pushes sea -> 7.5 m surge
  const T15=R(15)-R(14),T16=R(16)-R(14),T17=R(17)-R(14);
  x.fillStyle='#f3e6cc';x.fillRect(0,0,W,H);dots('rgba(120,70,30,.25)','#f3e6cc');
  if(lt<T15+.2){cyclone(560,720,300*back(lt/.5),t);counter(240*cl(lt/1.8),' किमी/घंटा',540,1180,64,lt);for(let i=0;i<5;i++)arrowL(120,440+i*130,120+330*cl((lt-.3-i*.1)/.6),470+i*130,(lt-.3-i*.1)/.6,'#5a3a1a',10);
    tape('चक्रवात',500,250,90,cl(lt/.3),{seed:17,fill:'#FFD43B'})}
  else{const l=lt-T15;// side cross-section
    x.fillStyle='#ead9b6';x.beginPath();x.moveTo(600,1240);x.lineTo(W,1180);x.lineTo(W,H);x.lineTo(600,H);x.closePath();x.fill();fig(IMG.h1,860,1200,200,1,{nopop:1});
    const pile=cl(l/1.4),surge=cl((lt-T16)/1.2);const yL=lerp(1150,1120,pile),yR=lerp(1150,860,pile)-surge*120;x.save();x.globalAlpha=.92;const g=x.createLinearGradient(0,800,0,H);g.addColorStop(0,'#7a6c44');g.addColorStop(1,'#2e2a1a');x.fillStyle=g;
    x.beginPath();x.moveTo(-10,H);x.lineTo(-10,yL);for(let i=0;i<=20;i++){const px=i*(600+surge*300)/20;x.lineTo(px,lerp(yL,yR,i/20)+Math.sin(i+t*4)*10)}x.lineTo(600+surge*300,H);x.closePath();x.fill();x.restore();
    for(let i=0;i<4;i++)arrowL(40,700+i*90,40+300*cl((l-.1*i)/.5),720+i*90,(l-.1*i)/.5,'#5a3a1a',10);
    ruler(1010,1180,lerp(1180,780,surge),'7.5 मीटर',lt-T16,'#14223a');chip('हवा → समुद्र किनारे पर',480,520,50,l/.3,'#5a3a1a','#fff');
    tape(lt<T17?'स्टॉर्म सर्ज':'शहर पर चढ़ा पानी',500,250,lt<T17?84:72,cl(l/.3),{seed:19,fill:'#FFD43B'})}}
function S6(lt,t){const T20=R(20)-R(18),T21=R(21)-R(18);
  if(lt<T20){x.fillStyle='#5e5436';x.fillRect(0,0,W,H);for(let j=0;j<16;j++){x.strokeStyle='rgba(255,240,210,.25)';x.lineWidth=4;x.beginPath();for(let i=0;i<=20;i++){const px=i*60,py=100+j*110+Math.sin(i*.8+t*2+j)*10;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
    x.save();x.translate(540,860);x.rotate(-.5);x.scale(1,back(lt/.4));x.fillStyle='#ead9b6';shadowOn(18,8);x.beginPath();x.moveTo(-700,-60);x.quadraticCurveTo(0,-90,520,-12);x.quadraticCurveTo(560,0,520,12);x.quadraticCurveTo(0,80,-700,60);x.closePath();x.fill();shadowOff();
    for(let i=0;i<7;i++){x.fillStyle='#b5502f';x.fillRect(-560+i*130,-24,40,32)}x.restore();
    arrowL(160,420,330,690,(lt-.5)/.5,'#fff');arrowL(920,1300,760,1010,(lt-.6)/.5,'#fff');chip('दोनों तरफ़ समुद्र',540,560,52,(lt-.4)/.3,'#fff','#111');if(lt>R(19)-R(18))stamp('कोई ऊँची जगह नहीं',540,1180,58,lt-(R(19)-R(18)),'#E23B3B',-.05)}
  else{const l=lt-T20;SETN='ruins';d3f(99,t,{el:.07,dist:.8-.02*l,az:-.1+.05*l,ly:.15},{over:{fisher:{l:lt-T21},fisherW:{l:lt-T21-.2},radio:{hide:1}}});
    if(lt<T21+.3)counter(800*cl(l/1.2),'+ लोग',540,560,74,l);else tape('फिर कभी नहीं बसा',500,560,70,cl((lt-T21-.3)/.3),{seed:21,fill:'#fff'})}}
function OUT(lt,t){outroSimple(lt,t,l=>{SETN='ruins';d3f(99,t,{el:.07,dist:.78,az:.05,ly:.15},{over:{fisher:{l:5},fisherW:{l:5},radio:{l:l}}})},{t1:'नाम सुना था?',cmt:'ओम शांति 🙏',c:.45,s:1.9,f1:'#fff'})}
const SCN=[{at:0,f:S1},{at:R(4),f:S2,tr:'flash',d:.4},{at:R(6),f:S3,tr:'page',d:.5},{at:R(9),f:S4,tr:'flash',d:.4},{at:R(14),f:S5,tr:'slide',d:.5},{at:R(18),f:S6,tr:'whip',d:.45},{at:R(23),f:OUT,tr:'iris',d:.5}];
function events(){ev(0,'rumble',.8);ev(.15,'boom',.6);ev(.6,'wave',.9);ev(1.9,'boom',.5);ev(R(2),'tick',.5);ev(R(3),'stamp',.7);ev(R(4)-.2,'flip');ev(R(4)+.3,'slap');ev(R(5),'stamp',.8);ev(R(6)-.3,'page');ev(R(6)+.2,'pop');ev(R(7),'flip');ev(R(8),'pop');
  ev(R(9)-.2,'boom',.4);ev(R(9)+.4,'rumble',.5);ev(R(11),'riser');ev(R(12),'wave',.9);ev(R(13),'stamp',.6);ev(R(14)-.3,'whoosh');ev(R(14)+.1,'rumble',.5);ev(R(15),'wave',.7);ev(R(16),'wave',.8);ev(R(18)-.3,'whoosh');ev(R(19),'stamp',.7);
  ev(R(20),'tick',.5);ev(R(21)+.3,'swell',.5);outroSimpleEv(R(23),{c:.45,s:1.9})}
