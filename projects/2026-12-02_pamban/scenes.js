// New Pamban bridge — recipe "turquoise sea engineering cutaway": bright turquoise Palk Strait in layered paper waves,
// 2.5D parallax bridge drawn in code with a live vertical-lift span, ruler 0->17 m, sepia 1914 flashback (two-leaf
// Scherzer span), cut-away towers with pulleys + counterweights, lift-cabin analogy. Whip/lift-wipe transitions.
// Characters: Rameswaram fisherman in his boat, lift-span operator (helmet), a train, a ship. All drawn in code.
const ASSETS=[];SETN='none';
const RAAZ=P[20],OUTRO=P[34];const R=k=>P[k];
KEYW=['समंदर','पुल','ऊपर','बहत्तर','सत्रह','पहला','समुद्री','रामेश्वरम','पम्बन','क्यों','भारी','लिफ़्ट','सब्सक्राइब','जहाज़','काउंटरवेट!','तीन','सौ','पंद्रह','नीचे','मोटरों','बोझ','पुराना','दो','हिस्सों','पता'];
WAVECOLS=['#0f6f7a','#1aa0a8','#6fd3d0','#e6fbf8'];
let IMG={};
function makeArt(){
  IMG.fisher=person({skin:'#8a5a3a',top:'#8a5a3a',dhoti:'#2e7f9b',sash:'#f2c14e',crown:'turban',crownCol:'#f4efe4',moustache:true,eyes:'happy',armL:'down',armR:'up',anklet:false,earrings:false,necklace:false,
    front:g=>{g.save();g.strokeStyle='#7a2e2e';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(210,228,11,.4,2.74);g.stroke();g.restore()},itemR:(g,x,y)=>{paper(g,gg=>{gg.beginPath();gg.rect(x-5,y-30,10,360)},'#8a6a4a',{rim:2})}});
  IMG.op=person({skin:'#a8704a',top:'#e8742a',topInner:g2=>{g2.fillStyle='#f4f6fa';g2.fillRect(132,330,156,12);g2.fillRect(132,370,156,12)},dhoti:'#2e3a50',sash:'#2e3a50',crown:'hair',hair:'#1d1a24',eyes:'open',armL:'down',armR:'up',anklet:false,earrings:false,moustache:true,
    front:g=>{paper(g,gg=>{gg.beginPath();gg.arc(210,150,86,3.14,6.28);gg.lineTo(310,150);gg.lineTo(110,150);gg.closePath()},'#ffd23f',{rim:4});g.save();g.strokeStyle='#7a2e2e';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(210,228,11,.4,2.74);g.stroke();g.restore()}});
}
function setup(){makeArt()}
// ---------- drawing ----------
const SEA='#1aa0a8';
function sky(top='#7fd3f0',bot='#e6fbf8'){const g=x.createLinearGradient(0,0,0,1100);g.addColorStop(0,top);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='#fff6c8';x.beginPath();x.arc(860,300,70,0,6.28);x.fill();for(let i=0;i<4;i++){x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.ellipse(hash(i*3)*W,180+hash(i)*260,150,32,0,0,6.28);x.fill()}}
function seaL(y,t,cols=['#6fd3d0','#1aa0a8','#0f6f7a']){cols.forEach((c,i)=>{const yy=y+i*120;x.fillStyle=c;x.beginPath();x.moveTo(0,H);for(let k=0;k<=30;k++)x.lineTo(k/30*W,yy+Math.sin(k*.7+t*(1.5+i*.4)+i)*12);x.lineTo(W,H);x.closePath();x.shadowColor='rgba(0,0,0,.18)';x.shadowBlur=14;x.shadowOffsetY=-4;x.fill();x.shadowColor='transparent';
  x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=4;x.beginPath();for(let k=0;k<=30;k++)x.lineTo(k/30*W,yy+Math.sin(k*.7+t*(1.5+i*.4)+i)*12);x.stroke()})}
function coast(y){x.fillStyle='#e9d9a6';x.beginPath();x.moveTo(0,y);for(let i=0;i<=20;i++)x.lineTo(i*54,y-20-Math.sin(i*.8)*14);x.lineTo(W,y+30);x.lineTo(0,y+30);x.fill();for(let i=0;i<7;i++){const px=60+i*150;x.fillStyle='#7a5a3e';x.fillRect(px,y-80,8,60);x.fillStyle='#3f9a5a';x.beginPath();x.ellipse(px+4,y-84,34,14,0,0,6.28);x.fill()}}
// bridge in screen space: deck at dy, span between sx0..sx1, lift 0..1 (17 m = 200 px * s)
function bridge(t,o){const s=o.s||1,dy=o.dy||1040,cx=o.cx||540,lift=o.lift||0,ox=o.ox||0;const L=200*s*lift;x.save();x.translate(ox,0);
  const sx0=cx-190*s,sx1=cx+190*s,pierB=dy+170*s;
  // approach deck + piers
  for(let i=-8;i<=8;i++){const px=cx+i*120*s;if(px>sx0-10&&px<sx1+10)continue;x.fillStyle='#c9ccd6';x.fillRect(px-12*s,dy,24*s,pierB-dy);}
  x.fillStyle='#9aa0aa';x.fillRect(-200,dy-14*s,sx0+200,30*s);x.fillRect(sx1,dy-14*s,W+200,30*s);x.fillStyle='#e8742a';x.fillRect(-200,dy-14*s,sx0+200,6*s);x.fillRect(sx1,dy-14*s,W+200,6*s);
  // towers
  const tH=520*s;[sx0-34*s,sx1+34*s].forEach(tx=>{x.save();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=14;x.fillStyle=o.cut?'rgba(200,205,215,.35)':'#d9dde6';x.fillRect(tx-34*s,dy-tH,68*s,tH+170*s);x.restore();
    x.strokeStyle='#8a909c';x.lineWidth=4*s;x.strokeRect(tx-34*s,dy-tH,68*s,tH+170*s);x.fillStyle='#e8742a';x.fillRect(tx-40*s,dy-tH-20*s,80*s,24*s);
    if(o.cut){// pulley + cable + counterweight
      const py=dy-tH+30*s;x.fillStyle='#4a5468';x.beginPath();x.arc(tx,py,26*s,0,6.28);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.arc(tx,py,8*s,0,6.28);x.fill();
      const cwy=dy-150*s+L;x.strokeStyle='#2a3240';x.lineWidth=5*s;x.beginPath();x.moveTo(tx-20*s,py);x.lineTo(tx-20*s,cwy);x.moveTo(tx+20*s*(tx<cx?1:-1)*-1,py);x.stroke();
      x.beginPath();x.moveTo(tx+(tx<cx?26:-26)*s,py);x.lineTo(tx+(tx<cx?26:-26)*s,py+10*s);x.lineTo(tx<cx?sx0+10*s:sx1-10*s,dy-14*s-L);x.stroke();
      x.fillStyle='#7a4a2a';x.fillRect(tx-30*s,cwy,40*s,120*s);x.fillStyle='#ffd23f';x.font=F(800,24*s);x.textAlign='center';x.fillText('315t',tx-10*s,cwy+68*s)}
    else{x.strokeStyle='rgba(60,70,90,.5)';x.lineWidth=3*s;x.beginPath();x.moveTo(tx,dy-tH+20*s);x.lineTo(tx<cx?sx0+10*s:sx1-10*s,dy-14*s-L);x.stroke()}});
  // lift span
  x.save();x.translate(0,-L);x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=18;x.shadowOffsetY=10;x.fillStyle='#b9bec8';x.fillRect(sx0,dy-14*s,sx1-sx0,30*s);x.shadowColor='transparent';
  x.strokeStyle='#6a707c';x.lineWidth=5*s;x.beginPath();for(let i=0;i<=6;i++){const px=sx0+i*(sx1-sx0)/6;x.moveTo(px,dy-14*s);x.lineTo(px+(i%2?-1:1)*30*s,dy-70*s)}x.moveTo(sx0,dy-70*s);x.lineTo(sx1,dy-70*s);x.stroke();x.fillStyle='#e8742a';x.fillRect(sx0,dy-14*s,sx1-sx0,6*s);x.restore();
  if(o.trainX!==undefined)train(o.trainX,dy-14*s,s*.9);
  x.restore();return {sx0:sx0+ox,sx1:sx1+ox,dy,L}}
function train(tx,dy,s){for(let i=0;i<5;i++){const px=tx-i*150*s;x.save();x.fillStyle=i?'#2e4f8a':'#1d3a6a';rr(px-70*s,dy-80*s,140*s,72*s,12*s);x.fill();x.fillStyle='#ffd23f';x.fillRect(px-70*s,dy-30*s,140*s,6*s);x.fillStyle='#cfe8ff';for(let k=0;k<4;k++)x.fillRect(px-60*s+k*32*s,dy-68*s,22*s,20*s);x.fillStyle='#222';[[-40],[40]].forEach(([d])=>{x.beginPath();x.arc(px+d*s,dy-6*s,10*s,0,6.28);x.fill()});x.restore()}}
function ship(px,wy,s,t){x.save();x.translate(px,wy+Math.sin(t*2)*5);x.scale(s,s);x.fillStyle='#c0392b';x.beginPath();x.moveTo(-220,0);x.lineTo(220,0);x.lineTo(180,70);x.lineTo(-190,70);x.closePath();x.fill();x.fillStyle='#fbf4e4';x.fillRect(-150,-90,220,90);x.fillStyle='#2e4f8a';for(let i=0;i<5;i++)x.fillRect(-135+i*42,-70,26,22);
  x.fillStyle='#e8742a';x.fillRect(20,-160,40,70);x.fillStyle='#fff';x.fillRect(-220,-6,440,10);x.restore()}
function boat(px,wy,s,t,who=true){x.save();x.translate(px,wy+Math.sin(t*2.4)*6);x.rotate(Math.sin(t*1.7)*.03);x.scale(s,s);if(who)x.drawImage(IMG.fisher,-60,-300,200,305);
  x.fillStyle='#8a5a2b';x.beginPath();x.moveTo(-200,-20);x.quadraticCurveTo(0,40,220,-40);x.lineTo(180,30);x.quadraticCurveTo(0,80,-170,30);x.closePath();x.fill();x.strokeStyle='#fbf4e4';x.lineWidth=6;x.stroke();x.fillStyle='#2e7f9b';x.fillRect(-150,0,300,10);x.restore()}
function fig(im,cx,feet,w,l,o={}){if(l<=0)return;const p=back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet);x.scale(p,p);x.globalAlpha=cl(l/.1);x.fillStyle='rgba(20,40,50,.25)';x.beginPath();x.ellipse(0,0,w*.42,w*.07,0,0,6.28);x.fill();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=14;x.shadowOffsetY=8;x.drawImage(im,-w/2,-h,w,h);x.restore()}
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03,sh='#0f4f5a'){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle=sh;x.fillText(txt,9,9);x.lineJoin='round';x.strokeStyle=sh;x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
function sepia(a){if(a<=0)return;x.save();x.globalCompositeOperation='multiply';x.fillStyle=`rgba(200,160,110,${a})`;x.fillRect(0,0,W,H);x.restore();vignette(.5*a)}
function liftT(A,B,p){A();const e=eio(p);x.save();x.beginPath();x.rect(0,H*(1-e),W,H*e);x.clip();x.translate(0,H*(1-e)*.3);B();x.restore();x.fillStyle='#e8742a';x.fillRect(0,H*(1-e)-10,W,20)}
function whipT(A,B,p){x.save();x.filter=`blur(${Math.sin(p*3.14)*18}px)`;x.translate((p<.5?-1:1)*Math.sin(p*3.14)*200,0);if(p<.5)A();else B();x.restore();x.fillStyle=`rgba(255,255,255,${Math.sin(p*3.14)*.4})`;x.fillRect(0,0,W,H)}
const TR0=TR;TR=function(k,A,B,p,t){if(k==='lift')return liftT(A,B,p);if(k==='whip')return whipT(A,B,p);return TR0(k,A,B,p,t)};
const liftCyc=(lt,a,dur=2.2)=>eio(cl((lt-a)/dur));
// ---------- scenes ----------
function S1(lt,t){sky();coast(980);const lift=.35+.65*liftCyc(lt,0,R(3)+.4);bridge(t,{lift,s:1.15,dy:1060});seaL(1180,t);boat(840,1600,.8,t);
  tape('समंदर में उठता पुल! 🌉',490,250,70,cl(lt/.25+.6),{seed:3});
  if(lt>R(3)-.1)slam('⬆️ सीधा ऊपर!',540,560,96,lt-R(3)+.1,'#fff')}
function S2(lt,t){const T=k=>R(k)-R(4);sky('#9fe0f5');const lift=liftCyc(lt,T(5)-.4,2.2);const b=bridge(t,{lift,s:1.6,dy:1150,cx:540});seaL(1330,t);
  const p1=cl(lt/.5);if(p1>0){x.save();x.strokeStyle='#111';x.lineWidth=6;x.setLineDash([18,12]);const yy=b.dy+80-b.L;x.beginPath();x.moveTo(b.sx0,yy);x.lineTo(b.sx0+(b.sx1-b.sx0)*eo(p1),yy);x.stroke();x.restore();chip('72.5 मीटर स्टील',540,b.dy+150-b.L,48,p1,'#fff','#111',0)}
  if(lt>T(5)-.4){const m=Math.round(17*lift);dashV(930,b.dy-14,b.dy-14-b.L,1,'#E23B3B');chip(m+' मीटर ⬆️',900,b.dy-60-b.L,56,cl((lt-T(5)+.4)/.3),'#E23B3B','#fff',.03)}
  tape('बहत्तर मीटर लंबा स्टील...',480,250,62,cl(lt/.25),{seed:5});
  if(lt>T(6)-.1)slam('17 मीटर ऊपर!',480,470,100,lt-T(6)+.1,'#ffd23f')}
function oldBridge(t,open,s=1,dy=1060){const cx=540;for(let i=-8;i<=8;i++){const px=cx+i*110*s;if(Math.abs(px-cx)<100*s)continue;x.fillStyle='#b8a68a';x.fillRect(px-14*s,dy,28*s,160*s)}
  x.fillStyle='#8a7a62';x.fillRect(-100,dy-12*s,cx-100*s+100,26*s);x.fillRect(cx+100*s,dy-12*s,W,26*s);
  [[-1],[1]].forEach(([d])=>{x.save();x.translate(cx+d*100*s,dy);x.rotate(-d*open*1.1);x.fillStyle='#6a5a48';x.fillRect(d<0?0:-100*s,-12*s,100*s,26*s);x.strokeStyle='#4a3e30';x.lineWidth=4*s;x.beginPath();for(let i=0;i<4;i++){const px=(d<0?0:-100*s)+i*25*s;x.moveTo(px,-12*s);x.lineTo(px+12*s,-50*s)}x.stroke();x.restore()})}
function S3(lt,t){const T=k=>R(k)-R(7);sky('#e8d8b8','#f6eedc');coast(980);oldBridge(t,.5+.5*Math.sin(lt*1.2)*.6+.2,1.2);seaL(1180,t,['#b8c8b0','#8aa894','#6a8a7a']);boat(840,1600,.75,t,true);sepia(.55);
  tape('1914',300,250,90,cl(lt/.25),{seed:7,fill:'#f2e2c0'});
  if(lt>T(8)-.1){const n=Math.round(112*eo(cl((lt-T(8)+.1)/1.2)));chip(n+' साल पहले',720,260,54,(lt-T(8)+.1)/.3,'#fff','#4a3e30',.03)}
  if(lt>T(9)-.1)chip('भारत का पहला समुद्री पुल 🏆',490,470,48,(lt-T(9)+.1)/.3,'#e8742a','#fff',-.02)}
function S4(lt,t){const T=k=>R(k)-R(10);sky();coast(940);const tx=-200+lt*260;bridge(t,{lift:0,s:.85,dy:1000,trainX:tx});seaL(1120,t);boat(860,1610,.7,t);
  chip('📍 रामेश्वरम, तमिलनाडु',490,430,48,(lt-.1)/.3,'#fff','#111',.03);
  if(lt>T(11)-.1)tape('नया पम्बन ब्रिज',490,250,86,cl((lt-T(11)+.1)/.3),{seed:11});
  if(lt>T(11)+.3)chip('2.07 किमी • समंदर के ऊपर',490,560,44,(lt-T(11)-.3)/.3,'#0f6f7a','#fff',-.02)}
function S5(lt,t){const T=k=>R(k)-R(12);dots('#1aa0a8','#effafa');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#9fe0f5');g.addColorStop(1,'#1aa0a8');x.fillStyle=g;x.fillRect(x0,y0,w,h);x.save();x.translate(x0+w/2-540,0);bridge(t,{lift:.5+.5*Math.sin(lt*1.4),s:.95,dy:y0+h*.55});x.restore()},330,880,54,560);
  tape('इतना भारी... कैसे उठता है? 🤔',480,215,56,cl(lt/.3),{seed:21});
  qmarks(lt,[[720,470,.2],[960,560,-.25],[975,800,.1]]);fig(IMG.op,850,1250,220,lt-T(13)+.2,{});
  if(lt>T(15)-.1)chip('जवाब: लिफ़्ट जैसी तरकीब 🛗',480,1290,44,(lt-T(15)+.1)/.3,'#FFD43B','#111',-.02);
  const a=T(17)-.3,b=T(20)+.1;if(lt>a&&lt<b){x.save();x.globalAlpha=cl((b-lt)/.2);subCTA(lt-a,470,1180);x.restore()}
  if(lt>T(17)-.1&&lt<T(18))tape('जवाब कमेंट में ✍️',700,1060,46,cl((lt-T(17)+.1)/.3),{fill:'#fff',seed:23,rot:.03})}
function S6(lt,t){const T=k=>R(k)-R(20);sky();const lift=liftCyc(lt,-.3,1.4);seaL(1180,t);const sx=1300-lt*240;ship(sx,1170,1.15,t);bridge(t,{lift,s:1.1,dy:1020});seaL(1300,t,['#1aa0a8','#0f6f7a']);
  tape('बड़े जहाज़ नीचे से 🚢',490,250,66,cl(lt/.25),{seed:31});
  if(lt>T(21)-.1)chip('इसलिए रास्ता खोलना पड़ता है',490,420,46,(lt-T(21)+.1)/.3,'#fff','#0f6f7a',.02)}
function S7(lt,t){const T=k=>R(k)-R(22);dots('rgba(15,111,122,.25)','#effafa');const cyc=.5-.5*Math.cos(Math.max(0,lt-T(26)+.3)*1.3);const lift=lt<T(26)-.3?0:cyc;
  const b=bridge(t,{lift,s:1.25,dy:1180,cut:true});x.fillStyle=SEA;x.fillRect(0,1300,W,H-1300);
  if(lt>T(23)-.1&&lt<T(28)-.1)slam('काउंटरवेट!',490,300,110,lt-T(23)+.1,'#ffd23f');
  if(lt>T(25)-.1&&lt<T(28)-.1)chip('315 टन — हर टावर में',490,470,48,(lt-T(25)+.1)/.3,'#7a4a2a','#fff',-.02);
  if(lt>T(26)-.1){arrowL(540,820,540,700,(lt-T(26)+.1)/.4,'#2e7f9b',14);chip('पुल ⬆️',540,640,44,(lt-T(26)+.1)/.3,'#2e7f9b','#fff',0)}
  if(lt>T(27)-.1){[b.sx0-42,b.sx1+42].forEach((tx,i)=>arrowL(tx+(i?90:-90),760,tx+(i?90:-90),900,(lt-T(27)+.1)/.4,'#7a4a2a',14));chip('वज़न ⬇️',190,1000,44,(lt-T(27)+.1)/.3,'#7a4a2a','#fff',0)}
  if(lt>T(28)-.1){const l=lt-T(28)+.1;x.save();x.globalAlpha=cl(l/.3);x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=14;rr(640,560,360,330,24);x.fill();x.shadowColor='transparent';
    const cy=800-110*(.5-.5*Math.cos(l*2.2));x.fillStyle='#2e4f8a';x.fillRect(700,cy-70,110,90);x.fillStyle='#7a4a2a';x.fillRect(880,560+(800-cy)+40,70,70);x.strokeStyle='#2a3240';x.lineWidth=4;x.beginPath();x.moveTo(755,cy-70);x.lineTo(755,590);x.lineTo(915,590);x.lineTo(915,560+(800-cy)+40);x.stroke();
    x.fillStyle='#111';x.font=F(800,34);x.textAlign='center';x.fillText('🛗 लिफ़्ट भी ऐसे ही!',820,870);x.restore()}
  if(lt>T(29)-.1)chip('⚙️ मोटर: बस थोड़ा ज़ोर',300,1290,44,(lt-T(29)+.1)/.3,'#FFD43B','#111',-.03);
  tape('राज़',300,250,0,0)}
function S8(lt,t){const T=k=>R(k)-R(31);sky('#e8d8b8','#f6eedc');const open=.5-.5*Math.cos(Math.max(0,lt-T(32))*2);oldBridge(t,open,1.4,1000);seaL(1140,t,['#b8c8b0','#8aa894','#6a8a7a']);sepia(.5);
  tape('और पुराना पुल? 🤔',490,250,70,cl(lt/.25),{seed:41,fill:'#f2e2c0'});
  if(lt>T(33)-.1)chip('बीच से 2 हिस्सों में खुलता था',490,430,46,(lt-T(33)+.1)/.3,'#4a3e30','#fff',.02)}
const OAT=P[34]-.1,OC={c:P[36]-OAT,n:P[37]-OAT,s:P[39]-OAT-.5,e:99,cmt:'पम्बन 🌉',t1:'लिफ़्ट वाली तरकीब पता थी?',t2:'रामेश्वरम जाएँ तो देखिए 👀',f2:'#6fd3d0',ch:''};
function S9(lt,t){outroCTA(lt,t,f=>{sky();coast(980);const lift=.5-.5*Math.cos(lt*.9);bridge(t,{lift:lift*(1-f),s:1.05,dy:1060,trainX:lift<.05?-300+lt*200:undefined});seaL(1180,t);boat(800,1700,.9,t)},OC)}
const SCN=[{at:0,f:S1},{at:P[4]-.1,f:S2,tr:'whip',d:.4},{at:P[7]-.1,f:S3,tr:'flash',d:.4},{at:P[10]-.1,f:S4,tr:'lift',d:.5},{at:P[12]-.1,f:S5,tr:'slide',d:.45},
  {at:P[20]-.1,f:S6,tr:'whip',d:.4},{at:P[22]-.1,f:S7,tr:'lift',d:.5},{at:P[31]-.1,f:S8,tr:'flash',d:.4},{at:P[34]-.1,f:S9,tr:'lift',d:.55}];
function events(){
  ev(.02,'boom',.25);ev(.05,'tape');ev(.1,'strain',.4);ev(R(3),'stamp',.6);ev(R(3)-.3,'riser',.3);
  ev(R(4)-.3,'whoosh',.4);ev(R(4),'tape');ev(R(4)+.2,'scribble');ev(R(5)-.4,'strain',.5);for(let i=0;i<8;i++)ev(R(5)-.3+i*.25,'tick',.35);ev(R(6),'stamp',.6);
  ev(R(7)-.3,'rewind',.5);ev(R(7),'tape');for(let i=0;i<6;i++)ev(R(8)+i*.18,'tick',.35);ev(R(9),'slap');ev(R(9)+.1,'sparkle',.4);
  ev(R(10)-.4,'whoosh',.4);ev(R(10),'slap');ev(R(10)+.3,'trumpet',.3);ev(R(11),'tape');ev(R(11)+.3,'slap');
  ev(R(12)-.4,'whoosh',.4);ev(R(12),'tape');[.4,.6,.8].forEach(d=>ev(R(12)+d,'pop'));ev(R(13),'pop');ev(R(15),'slap');ev(R(17)-.3,'pop');ev(R(17)+.2,'click');ev(R(19),'bell',.6);
  ev(R(20)-.3,'whoosh',.4);ev(R(20),'tape');ev(R(20)+.3,'trumpet',.45);ev(R(21),'slap');
  ev(R(22)-.3,'page');ev(R(23),'stamp',.7);ev(R(25),'slap');ev(R(26)-.2,'strain',.5);ev(R(26),'pop');ev(R(27),'pop');ev(R(28),'pop');ev(R(29),'slap');
  ev(R(31)-.3,'rewind',.4);ev(R(31),'tape');ev(R(32),'strain',.4);ev(R(33),'slap');
  outroEv(OAT,OC);
}
