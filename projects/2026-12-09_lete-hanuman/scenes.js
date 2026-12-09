// Lete Hanuman ji (Bade Hanuman, Prayagraj) — COLOUR: sindoor red + saffron + marigold + muddy ochre Ganga / green Yamuna, warm dusk gold (no blue).
// EDIT: cinematic — thin letterbox, gold glowing headlines, centred gold karaoke captions. Unique moment: EARTH CUT-AWAY — the ground slices open,
// showing the murti 6-7 ft below ground and the river rising until it spills into the lowest point (the sanctum).
// Characters: Hanuman ji (realistic-proportion papercraft, reclining murti + flying), Mata Sita, pujari, devotees. All art in code.
useStyle('cinema',()=>letterbox(1));SETN='mandir';const R=k=>P[k];const RAAZ=P[16],OUTRO=P[26];
KEYW=['हनुमान','लेटे','बीस','नीचे!','गंगा','प्रयागराज','संगम','लंका','सीता','क्यों','जगह','किनारे','गड्ढे','उफ़ान','नीची','गर्भगृह!','स्नान','उत्सव','"जय','बजरंगबली"','सब्सक्राइब'];
WAVECOLS=['#5a1a10','#b5301f','#e8742a','#ffd27a'];
const GB=1300,OCHRE='#b98a4a',OCHRE2='#8a6630',YAM='#6f8f4a';
function pp(g,path,fill,rim=5,rimCol='#fff4dc'){g.save();g.lineJoin='round';path(g);g.lineWidth=rim*2;g.strokeStyle=rimCol;g.stroke();path(g);g.fillStyle=fill;g.fill();path(g);g.lineWidth=2;g.strokeStyle='rgba(70,30,10,.35)';g.stroke();g.restore()}
function marigold(g,cx,cy,r){for(let i=0;i<8;i++){g.fillStyle=i%2?'#ff8c1a':'#ffb627';g.beginPath();g.arc(cx+Math.cos(i*.8)*r*.5,cy+Math.sin(i*.8)*r*.5,r*.55,0,6.28);g.fill()}g.fillStyle='#e8601a';g.beginPath();g.arc(cx,cy,r*.4,0,6.28);g.fill()}
function setup(){
  IMG.hanStand=hanumanArt({armR:'hold'});IMG.hanFly=hanumanArt({armR:'up',armL:'down',gada:true});
  {const [c,g]=mk(1000,440);g.save();g.translate(0,430);g.rotate(-Math.PI/2);g.drawImage(IMG.hanStand,0,0,420,1000);g.restore();// lying, head to the right
    for(let i=0;i<14;i++)marigold(g,300+i*40,200+Math.sin(i*.6)*30,16);IMG.hanLie=c}
  IMG.sita=hero({female:1,bare:false,skin:'#d9a074',saree:'#e8b030',border:'#c0392b',pallu:1,top:'#c0392b',expr:'smile',armR:'wave',hair:HAIR.bun('#1d1a1c'),necklace:'gold',tilak:1});
  IMG.pujari=hero({skin:'#b9784a',bottom:'#f2c14e',uttariya:'#e8742a',sash:'#e8742a',expr:'calm',armR:'hold',armL:'down',necklace:'mala',tilak:1,hair:HAIR.short('#1d1a1c'),
    item:(g,hL,hR)=>{const [x0,y0]=hR;g.fillStyle='#c9a227';g.beginPath();g.ellipse(x0,y0+10,34,10,0,0,6.28);g.fill();for(let i=0;i<5;i++){g.fillStyle='#ffb627';g.beginPath();g.moveTo(x0-24+i*12,y0+4);g.quadraticCurveTo(x0-30+i*12,y0-24,x0-24+i*12,y0-34);g.quadraticCurveTo(x0-18+i*12,y0-20,x0-24+i*12,y0+4);g.fill()}}});
  IMG.dev1=adult({female:1,skin:'#a8704a',expr:'smile',saree:'#c0392b',border:'#f2c14e',pallu:1,top:'#c0392b',armR:'phone',armL:'phone',hair:HAIR.bun('#1d1a1c')});
  IMG.dev2=adult({skin:'#9c6a44',expr:'smile',top:'#f4efe4',bottom:'#f2c14e',hair:HAIR.short('#1d1a1c'),armR:'up',armL:'up'});
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1120);sk.addColorStop(0,'#e8742a');sk.addColorStop(.6,'#ffb36b');sk.addColorStop(1,'#ffe0a8');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    paper(g,gg=>{gg.beginPath();gg.arc(250,420,90,0,6.28)},'#fff0c0',{rim:6,rimCol:'#fff8e0'});g.fillStyle=OCHRE;g.fillRect(0,1040,560,150);g.fillStyle=YAM;g.fillRect(560,1040,520,150);g.strokeStyle='rgba(255,240,210,.45)';g.lineWidth=3;for(let j=0;j<4;j++){g.beginPath();for(let i=0;i<=24;i++)g.lineTo(i*45,1060+j*30+Math.sin(i*.9+j)*6);g.stroke()}
    g.fillStyle='#c9905a';g.fillRect(0,1190,1080,730);g.strokeStyle='rgba(120,60,30,.3)';g.lineWidth=3;for(let r=0;r<16;r++)for(let q=0;q<9;q++)g.strokeRect(q*130+(r%2)*65-40,1200+r*50*(1+r*.05),130,50*(1+r*.05));speck(g,1500,['#a8703a','#e8b88a'],0,1190,1080,730,2,.5,6);fibre(g,1080,1920,700,.05);IMG.bg=c}
  {const [c,g]=mk(1500,280);for(let i=0;i<5;i++){const bx=150+i*300+hash(i)*60;pp(g,gg=>{gg.beginPath();gg.moveTo(bx-70,230);gg.lineTo(bx+70,230);gg.lineTo(bx+50,260);gg.lineTo(bx-50,260);gg.closePath()},'#8a3a22',3);pp(g,gg=>{gg.beginPath();gg.rect(bx-4,150,8,82)},'#6a4a32',2);pp(g,gg=>{gg.moveTo(bx+4,154);gg.beginPath();gg.moveTo(bx+4,154);gg.lineTo(bx+50,170);gg.lineTo(bx+4,190);gg.closePath()},'#e8742a',2)}IMG.boats=c}
  {const [c,g]=mk(1100,900);pp(g,gg=>{gg.beginPath();gg.rect(100,420,900,480)},'#b5301f',7);for(let i=0;i<5;i++){pp(g,gg=>{gg.beginPath();gg.moveTo(150+i*180,900);gg.lineTo(150+i*180,620);gg.quadraticCurveTo(220+i*180,540,290+i*180,620);gg.lineTo(290+i*180,900);gg.closePath()},'#5a1a10',4)}
    pp(g,gg=>{gg.beginPath();gg.moveTo(60,430);gg.lineTo(1040,430);gg.lineTo(980,360);gg.lineTo(120,360);gg.closePath()},'#d9502a',5);pp(g,gg=>{gg.beginPath();gg.moveTo(420,370);gg.quadraticCurveTo(550,40,680,370);gg.closePath()},'#e8742a',6);
    pp(g,gg=>{gg.beginPath();gg.rect(546,10,8,80)},'#6a4a32',2);pp(g,gg=>{gg.beginPath();gg.moveTo(554,14);gg.lineTo(640,40);gg.lineTo(554,70);gg.closePath()},'#ffb627',3);for(let i=0;i<22;i++)marigold(g,120+i*40,440+Math.sin(i*.5)*14,13);IMG.temple=c}
  D3.addSet('mandir',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[{k:'boats',img:IMG.boats,w:1500,x:540,by:1120,z:-2.8,cols:6,t0:0,snap:false,fx:'bob'},
    {k:'temple',img:IMG.temple,mode:'band',bands:4,w:880,x:560,by:GB,z:-1.3,cols:7,t0:.1,step:.18},
    {k:'pujari',img:IMG.pujari,mode:'card',w:160,x:280,by:GB,z:.6,anim:'pop',t0:.4},{k:'dev1',img:IMG.dev1,mode:'card',w:150,x:760,by:GB,z:.8,anim:'pop',t0:.5},{k:'dev2',img:IMG.dev2,mode:'card',w:160,x:880,by:GB,z:1.2,anim:'pop',t0:.6}]});
}
// ---- the pit (2D, 3/4 top view): ground stone, pit with red railing, murti lying ----
function pitView(t,lt,o={}){const s=o.s||1,cx=o.cx||540,cy=o.cy||900,wl=o.water||0;x.save();camT(s,cx,cy);
  x.fillStyle='#c9905a';x.fillRect(-400,-400,W+800,H+800);x.strokeStyle='rgba(120,60,30,.3)';x.lineWidth=3;for(let r=-2;r<24;r++)for(let q=-2;q<10;q++)x.strokeRect(q*130+(r%2)*65,r*90,130,90);
  x.save();shadowOn(30,0,.5);x.fillStyle='#5a2a14';rr(70,560,940,700,40);x.fill();x.restore();x.fillStyle='#7a3a1c';rr(100,600,880,630,30);x.fill();// pit walls
  const g=x.createLinearGradient(0,600,0,1230);g.addColorStop(0,'#8a4a24');g.addColorStop(1,'#a8602e');x.fillStyle=g;rr(130,660,820,540,24);x.fill();
  x.save();shadowOn(18,10,.4);x.drawImage(IMG.hanLie,150,720,780,343);x.restore();
  if(wl>0){x.save();x.globalAlpha=.78;const wg=x.createLinearGradient(0,660,0,1200);wg.addColorStop(0,'#c99a5a');wg.addColorStop(1,OCHRE2);x.fillStyle=wg;const top=1200-540*wl;x.beginPath();x.moveTo(130,1200);for(let i=0;i<=20;i++)x.lineTo(130+i*41,top+Math.sin(i+t*3)*6);x.lineTo(950,1200);x.closePath();x.fill();x.restore();
    for(let i=0;i<10;i++){const fx=160+((hash(i)*800+t*20)%780);x.save();x.translate(fx,1200-540*wl+Math.sin(t*2+i)*6);const g2=x;for(let k=0;k<8;k++){g2.fillStyle=k%2?'#ff8c1a':'#ffb627';g2.beginPath();g2.arc(Math.cos(k*.8)*8,Math.sin(k*.8)*8,9,0,6.28);g2.fill()}x.restore()}}
  x.strokeStyle='#d6402e';x.lineWidth=10;x.strokeRect(80,570,920,680);for(let i=0;i<=18;i++){x.beginPath();x.moveTo(80+i*51,570);x.lineTo(80+i*51,520);x.stroke()}x.beginPath();x.moveTo(80,520);x.lineTo(1000,520);x.stroke();
  if(o.devs){fig(IMG.dev1,170,540,115,1,{nopop:1});fig(IMG.dev2,910,540,118,1,{nopop:1})}x.restore()}
function crossSection(t,rise,fill,lt){// UNIQUE: earth cut-away; rise 0..1 river level, fill 0..1 pit water
  const gy=900;sky('#e8742a','#ffb36b','#ffe0a8',gy);x.fillStyle='#8a5a30';x.fillRect(0,gy,W,H-gy);for(let i=0;i<6;i++){x.fillStyle=['#7a4a26','#946234','#6a3e1e','#a0703c','#7e5028','#5e361a'][i];x.fillRect(0,gy+80+i*150,W,150)}
  speckC(0,gy,W,H-gy,500,['#5a3418','#b88a5a'],3);
  // river channel left
  x.fillStyle='#4a2a14';x.beginPath();x.moveTo(-10,gy);x.lineTo(380,gy);x.lineTo(300,gy+260);x.lineTo(-10,gy+300);x.closePath();x.fill();
  const rl=lerp(gy+200,gy-30,rise);x.save();x.globalAlpha=.9;x.fillStyle=OCHRE;x.beginPath();x.moveTo(-10,gy+300);x.lineTo(-10,rl);for(let i=0;i<=10;i++)x.lineTo(i*38+(rise>.85?(rise-.85)*2000:0)*0,rl+Math.sin(i+t*3)*8);x.lineTo(380+Math.max(0,rise-.8)*900,rl);x.lineTo(380,gy);x.lineTo(300,gy+260);x.closePath();x.fill();x.restore();
  if(rise>.85){x.save();x.globalAlpha=.85;x.fillStyle=OCHRE;x.beginPath();x.moveTo(380,gy-30);x.lineTo(380+(rise-.85)*2400,gy-10);x.lineTo(380+(rise-.85)*2400,gy);x.lineTo(380,gy);x.closePath();x.fill();x.restore()}
  // pit right (below ground) with murti
  x.fillStyle='#3a1e0e';x.fillRect(470,gy,590,300);x.drawImage(IMG.hanLie,485,gy+50,560,246);
  if(fill>0){x.save();x.globalAlpha=.8;x.fillStyle=OCHRE;const top=gy+300-300*fill;x.fillRect(470,top,590,gy+300-top);x.restore();x.save();x.globalAlpha=.9;x.strokeStyle=OCHRE;x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(470,gy-4);x.quadraticCurveTo(510,gy+40,530,top);x.stroke();x.restore()}
  x.fillStyle='#b5301f';x.fillRect(520,gy-200,520,200);x.fillStyle='#e8742a';x.beginPath();x.moveTo(500,gy-200);x.lineTo(780,gy-330);x.lineTo(1060,gy-200);x.closePath();x.fill();
  x.strokeStyle='#fff4dc';x.lineWidth=6;x.setLineDash([16,10]);x.beginPath();x.moveTo(0,gy);x.lineTo(W,gy);x.stroke();x.setLineDash([]);chip('ज़मीन',140,gy-40,40,1,'#fff4dc','#5a1a10')}
// ---------- scenes ----------
function S1(lt,t){const T3=R(3),T4=R(4);
  if(lt<T4){const k=eio(lt/T4);pitView(t,lt,{s:1.35-.25*k,cx:lerp(420,540,k),cy:900,devs:1});tape(lt<R(1)?'हनुमान जी…':'खड़े नहीं, लेटे हैं!',540,260,lt<R(1)?78:74,cl(lt/.2+.8));
    if(lt>T3){const l=lt-T3;x.save();x.strokeStyle='#ffe082';x.lineWidth=8;x.setLineDash([20,10]);x.beginPath();x.moveTo(190,760);x.lineTo(190+700*eo(cl(l/.8)),760);x.stroke();x.restore();chip('20 फ़ुट',540,700,56,(l-.4)/.3,'#ffb627','#111')}}
  else{const l=lt-T4;crossSection(t,.2,0,l);ruler(440,900,1200,'',l-.1,'#fff4dc');chip('6-7 फ़ुट नीचे',250,1060,44,(l-.5)/.3,'#111','#ffb627');tape('ज़मीन से नीचे!',540,260,78,cl(l/.3))}}
function S2(lt,t){const T6=R(6)-R(5);pitView(t,lt,{s:1.1,cy:950,water:cl((lt-T6)/2.6)*.45,devs:1});fig(IMG.pujari,880,560,180,lt,{});tape('मान्यता है…',540,260,78,cl(lt/.3));
  if(lt>T6)chip('गंगा ख़ुद नहलाने आती है 🌊',540,450,48,(lt-T6)/.3,'#b98a4a','#fff')}
function S3(lt,t){SETN='mandir';const k=eio(lt/3.8);d3f(lt+.3,t,{el:.08,dist:.86-.06*k,az:-.2+.18*k,ly:.15},{});tape('प्रयागराज • संगम',540,260,74,cl(lt/.3));
  if(lt>.6){chip('गंगा',300,520,44,(lt-.6)/.3,OCHRE,'#fff');chip('यमुना',780,520,44,(lt-.8)/.3,YAM,'#fff')}if(lt>R(8)-R(7))tape('लेटे हनुमान जी 🙏',540,380,64,cl((lt-(R(8)-R(7)))/.3),{})}
function S4(lt,t){const T11=R(11)-R(9);sky('#7a3a5a','#e8742a','#ffd27a',H);sun(820,520,80,'#fff0c0');x.fillStyle='#8a4a2a';x.beginPath();x.moveTo(0,1300);x.quadraticCurveTo(540,1200,W,1300);x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.fill();
  x.fillStyle='rgba(255,120,40,.5)';x.beginPath();x.ellipse(880,880,160,40,0,0,6.28);x.fill();chip('लंका',880,860,36,1,'#5a1a10','#fff');tape('कहते हैं…',540,260,78,cl(lt/.3));
  if(lt<T11){const f=eio(cl(lt/2.2));x.save();x.translate(lerp(900,480,f),lerp(820,1000,f)+Math.sin(t*3)*10);x.rotate(-.5*(1-f));x.drawImage(IMG.hanFly,-105,-250,210,500);x.restore();chip('लंका से वापसी',540,520,48,(lt-.3)/.3,'#fff4dc','#5a1a10')}
  else{const l=lt-T11;fig(IMG.sita,300,1380,200,l+.2,{});if(l<.8)fig(IMG.hanStand,700,1380,210,1,{nopop:1});else{x.save();x.globalAlpha=cl((l-.8)/.4);x.drawImage(IMG.hanLie,420,1200,560,246);x.restore()}chip('माता सीता: “यहीं आराम करो”',540,520,46,l/.3,'#fff4dc','#5a1a10')}}
function S5(lt,t){const T14=R(14)-R(12);pitView(t,lt,{s:1.0+.04*lt,cy:900,water:.1+.08*Math.sin(lt*1.5),devs:1});qmarks(lt,[[220,430,-.2],[860,420,.15],[540,380,.1]]);tape('पानी यहीं क्यों पहुँचता है?',540,260,62,cl(lt/.3));
  if(lt>T14){chip('जवाब: इस जगह में…',540,520,52,(lt-T14)/.3,'#111','#ffb627');redCircle(540,900,470,360,(lt-T14-.3)/.6)}}
function S6(lt,t){const T17=R(17)-R(16),T19=R(19)-R(16),T20=R(20)-R(16),T21=R(21)-R(16),T22=R(22)-R(16);
  const rise=lt<T19?.2:cl((lt-T19)/2.2),fill=cl((lt-T20)/2.6);crossSection(t,rise,fill,lt);
  tape(lt<T19?'मंदिर नदी किनारे • मूर्ति नीचे':'बरसात: गंगा उफ़ान पर',540,260,lt<T19?56:62,cl(lt/.3));
  if(lt>T17&&lt<T19)arrowL(780,700,780,980,(lt-T17)/.5,'#fff4dc',12);
  if(lt>T20)arrowL(420,820,600,960,(lt-T20)/.5,'#fff4dc',14);if(lt>T21)chip('सबसे नीची जगह',780,1300,50,(lt-T21)/.3,'#ffb627','#111');if(lt>T22)stamp('गर्भगृह!',780,720,74,lt-T22,'#b5301f',.06)}
function S7(lt,t){SETN='mandir';d3f(99,t,{el:.1,dist:.72,az:.15-.05*lt,ly:.1},{over:{dev2:{dy:Math.abs(Math.sin(t*5))*.15},dev1:{dy:Math.abs(Math.sin(t*5+1))*.12}}});
  sparkles(540,800,420,t,16,'#ffe082');for(let i=0;i<20;i++){const ph=((t*.4+hash(i))%1);x.save();x.translate(hash(i+3)*W,ph*H);x.rotate(t+i);for(let k=0;k<6;k++){x.fillStyle=k%2?'#ff8c1a':'#ffb627';x.beginPath();x.arc(Math.cos(k)*8,Math.sin(k)*8,8,0,6.28);x.fill()}x.restore()}
  tape(lt<R(24)-R(23)?'भक्तों के लिए: गंगा स्नान':'उत्सव! 🎉',540,260,64,cl(lt/.3))}
function OUT(lt,t){outroSimple(lt,t,l=>{pitView(t,l,{s:1.05,cy:980,water:.25,devs:1})},{t1:'दर्शन किए हैं?',cmt:'जय बजरंगबली 🙏',c:.5,s:1.9,f1:'#ffb627'})}
const SCN=[{at:0,f:S1},{at:R(5),f:S2,tr:'flash',d:.4},{at:R(7),f:S3,tr:'zoom',d:.45},{at:R(9),f:S4,tr:'iris',d:.5},{at:R(12),f:S5,tr:'flash',d:.4},{at:R(16),f:S6,tr:'slide',d:.5},{at:R(23),f:S7,tr:'iris',d:.45},{at:R(26),f:OUT,tr:'flash',d:.4}];
function events(){ev(0,'shankh',.6);ev(R(2),'stamp',.5);ev(R(3),'scribble');ev(R(4)-.3,'whoosh');ev(R(4),'stone',.6);ev(R(5)-.2,'flip');ev(R(6),'splash',.6);ev(R(7)-.3,'whoosh');ev(R(7)+.2,'flap');ev(R(8),'bell',.5);ev(R(9)-.3,'whoosh');ev(R(10),'swell',.5);ev(R(11),'sparkle');
  ev(R(12)-.2,'flip');ev(R(14),'riser');ev(R(15),'scribble');ev(R(16)-.3,'whoosh');ev(R(16)+.2,'rumble',.4);ev(R(19),'wave',.7);ev(R(20),'splash',.6);ev(R(22),'stamp',.7);ev(R(23)-.2,'shankh',.6);ev(R(24),'sparkle');outroSimpleEv(R(26),{c:.5,s:1.9})}
