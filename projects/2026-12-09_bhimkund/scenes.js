// Bhimkund (Bajna, Chhatarpur) — 3D papercraft cave. COLOUR: gerua/ochre-red rock, warm amber torch light; only the small pool is turquoise (no blue world).
// EDIT: field-notebook — dark glass captions, taped notebook headlines. Unique moment: VERTICAL DIVE — the camera sinks through the pool with a depth meter,
// past fish, into the unexplored flooded cave maze with sonar pings.
// Characters (realistic-proportion papercraft): Bhim with gada, Draupadi, cave explorer with torch. All art in code.
useStyle('notebook',()=>{const g=x.createRadialGradient(540,800,300,540,800,1150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(30,12,4,.45)');x.fillStyle=g;x.fillRect(0,0,W,H)});SETN='cave';const R=k=>P[k];const RAAZ=P[18],OUTRO=P[25];
KEYW=['तल','साफ़','मछलियाँ','भीम','गदा','भीमकुंड','गुफा','नीला','द्रौपदी','फूट','क्यों','गुफाओं','डोलोमाइट-चूना','घोलकर','छत','पैंतालीस','जाल','खोजा','"भीमकुंड"','सब्सक्राइब'];
WAVECOLS=['#2a1206','#7a3a1a','#c87a3a','#ffe0a0'];
const GB=1300,TQ='#3fb8a8',TQ2='#1f7f78',ROCK='#8a4a26',ROCK2='#5e2e14';
function pp(g,path,fill,rim=5,rimCol='#ffe8c8'){g.save();g.lineJoin='round';path(g);g.lineWidth=rim*2;g.strokeStyle=rimCol;g.stroke();path(g);g.fillStyle=fill;g.fill();path(g);g.lineWidth=2;g.strokeStyle='rgba(40,15,5,.4)';g.stroke();g.restore()}
function fishArt(col){const [c,g]=mk(160,80);pp(g,gg=>{gg.beginPath();gg.ellipse(70,40,52,22,0,0,6.28)},col,3);pp(g,gg=>{gg.beginPath();gg.moveTo(20,40);gg.lineTo(0,18);gg.lineTo(0,62);gg.closePath()},col,3);g.fillStyle='#111';g.beginPath();g.arc(100,34,4,0,6.28);g.fill();return c}
function setup(){
  IMG.bhim=hero({skin:'#b9784a',bottom:'#8a2b1f',uttariya:'#e8b030',sash:'#f2c14e',crown:true,moustache:true,necklace:'gold',armlet:1,armR:'hold',item:ITEM.gada,expr:'stern'});
  IMG.bhimUp=hero({skin:'#b9784a',bottom:'#8a2b1f',uttariya:'#e8b030',sash:'#f2c14e',crown:true,moustache:true,necklace:'gold',armlet:1,armR:'up',item:ITEM.gada,expr:'stern'});
  IMG.drau=hero({female:1,bare:false,skin:'#c68a5e',saree:'#c0392b',border:'#f2c14e',pallu:1,top:'#c0392b',expr:'worried',hair:HAIR.bun('#1d1a1c'),necklace:'gold',tilak:1});
  IMG.expl=hero({bare:false,skin:'#9c6a44',top:'#d9a050',bottom:'#5a4a3a',expr:'calm',armR:'hold',item:ITEM.lantern,hair:HAIR.short('#1d1a1c'),collar:(g,cx)=>{}});
  IMG.fish=fishArt('#e8a050');IMG.fish2=fishArt('#d9d0c0');
  {const [c,g]=mk(1080,1920);const sk=g.createRadialGradient(560,180,40,560,300,900);sk.addColorStop(0,'#ffe9b8');sk.addColorStop(.25,'#c87a3a');sk.addColorStop(1,'#3a1a0a');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    for(let i=0;i<14;i++){pp(g,gg=>{const sx=hash(i)*1080,sl=120+hash(i+3)*260;gg.beginPath();gg.moveTo(sx-30,0);gg.lineTo(sx+30,0);gg.lineTo(sx+4,sl);gg.closePath()},i%2?'#7a3a1a':'#6a3216',3,'#a8602e')}
    g.fillStyle='#7a4422';g.fillRect(0,1150,1080,770);g.strokeStyle='rgba(40,15,5,.35)';g.lineWidth=4;for(let r=0;r<18;r++){g.beginPath();for(let i=0;i<=20;i++)g.lineTo(i*56,1170+r*40*(1+r*.06)+Math.sin(i*1.3+r)*12);g.stroke()}speck(g,2200,['#5e2e14','#b8703a','#3a1a0a'],0,1150,1080,770,3,.6,6);fibre(g,1080,1920,700,.05);IMG.bg=c}
  {const [c,g]=mk(1500,520);pp(g,gg=>{gg.beginPath();gg.moveTo(0,520);gg.lineTo(0,120);gg.quadraticCurveTo(200,40,380,140);gg.quadraticCurveTo(560,20,760,150);gg.quadraticCurveTo(980,30,1180,140);gg.quadraticCurveTo(1350,60,1500,130);gg.lineTo(1500,520);gg.closePath()},ROCK,6,'#c8803e');
    g.strokeStyle='rgba(40,15,5,.35)';g.lineWidth=5;for(let i=0;i<10;i++){g.beginPath();g.moveTo(hash(i)*1500,200+hash(i+2)*200);g.lineTo(hash(i)*1500+80,240+hash(i+4)*200);g.stroke()}IMG.wall=c}
  {const [c,g]=mk(1300,300);pp(g,gg=>{gg.beginPath();gg.ellipse(650,150,620,140,0,0,6.28)},ROCK2,8,'#c8803e');const pg=g.createRadialGradient(650,150,40,650,150,560);pg.addColorStop(0,'#7fe0d0');pg.addColorStop(.6,TQ);pg.addColorStop(1,TQ2);
    g.fillStyle=pg;g.beginPath();g.ellipse(650,150,570,115,0,0,6.28);g.fill();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=4;for(let i=0;i<4;i++){g.beginPath();g.ellipse(650,150,200+i*90,40+i*18,0,3.6,5.8);g.stroke()}IMG.pool=c}
  {const [c,g]=mk(200,200);g.drawImage(lingaArt(),0,20,200,170);IMG.linga=c}
  D3.addSet('cave',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[{k:'wall',img:IMG.wall,w:1500,x:540,by:GB-40,z:-2.4,cols:6,t0:0,snap:false},
    {k:'linga',img:IMG.linga,mode:'card',w:120,x:200,by:GB,z:-.8,anim:'pop',t0:.2},
    {k:'pool',img:IMG.pool,w:1100,x:560,by:GB+160,z:.4,cols:6,t0:.1,snap:false},
    {k:'bhim',img:IMG.bhim,mode:'card',w:200,x:300,by:GB,z:-.2,anim:'pop',t0:99},{k:'bhimUp',img:IMG.bhimUp,mode:'card',w:200,x:300,by:GB,z:-.19,anim:'pop',t0:99},
    {k:'drau',img:IMG.drau,mode:'card',w:170,x:680,by:GB,z:-.3,anim:'pop',t0:99},{k:'expl',img:IMG.expl,mode:'card',w:170,x:820,by:GB,z:-.1,anim:'pop',t0:99}]});
}
// UNIQUE vertical dive (2D): depth d metres, shows water column, rays, fish, depth meter
function dive(t,d,o={}){const k=cl(d/60);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgb(${lerp(120,24,k)|0},${lerp(196,52,k)|0},${lerp(150,36,k)|0})`);g.addColorStop(1,`rgb(${lerp(28,10,k)|0},${lerp(96,26,k)|0},${lerp(70,18,k)|0})`);x.fillStyle=g;x.fillRect(0,0,W,H);
  {x.save();x.globalCompositeOperation='screen';const bg=x.createRadialGradient(560,-100,40,560,200,900);bg.addColorStop(0,`rgba(255,200,110,${.55*(1-k*.7)})`);bg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=bg;x.fillRect(0,0,W,H);x.restore()}
  x.save();x.globalAlpha=.25*(1-k);x.fillStyle='#fff';for(let i=0;i<6;i++){x.beginPath();x.moveTo(200+i*150,0);x.lineTo(260+i*150,0);x.lineTo(120+i*170,H);x.lineTo(60+i*170,H);x.closePath();x.fill()}x.restore();
  for(let i=0;i<40;i++){const py=((hash(i)*H*2-d*60)%H+H)%H;x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(hash(i+5)*W,py,3+hash(i)*4,0,6.28);x.fill()}
  // rock walls scrolling
  x.fillStyle=ROCK2;for(let s=0;s<2;s++){x.beginPath();x.moveTo(s?W:0,0);for(let j=0;j<=20;j++){const py=j*100,wx=90+Math.sin((py+d*80)*.01+s*2)*50+(o.maze?Math.sin((py+d*80)*.004)*80:0);x.lineTo(s?W-wx:wx,py)}x.lineTo(s?W:0,H);x.closePath();x.fill()}
  if(o.fish){[[IMG.fish,1],[IMG.fish2,-1],[IMG.fish,1]].forEach(([im,dr],i)=>{const fx=((t*120*dr+i*400)%1400+1400)%1400-160;x.save();x.translate(fx,600+i*320+Math.sin(t*2+i)*20);x.scale(dr*1.6,1.6);x.drawImage(im,-80,-40,160,80);x.restore()})}
  // depth meter
  x.save();x.fillStyle='rgba(8,24,34,.75)';rr(820,520,200,520,24);x.fill();x.strokeStyle='#7fe6ff';x.lineWidth=4;x.stroke();x.fillStyle='#7fe6ff';x.font=F(800,34);x.textAlign='center';x.fillText('गहराई',920,575);
  x.font=F(800,64);x.fillStyle='#fff';x.fillText(o.q?'???':Math.round(d)+' मी',920,680);x.fillStyle='#7fe6ff';x.fillRect(850,740,140*cl(d/60),16);x.strokeRect(850,740,140,16);x.restore()}
function sonar(cx,cy,t){x.save();for(let i=0;i<3;i++){const ph=(t*.8+i/3)%1;x.globalAlpha=1-ph;x.strokeStyle='#7fe6ff';x.lineWidth=5;x.beginPath();x.arc(cx,cy,40+ph*360,0,6.28);x.stroke()}x.restore()}
function burst(cx,cy,l){if(l<0||l>1.4)return;x.save();for(let i=0;i<40;i++){const a=-1.57+(hash(i)-.5)*1.4,v=300+hash(i+3)*500,tt=l;const px=cx+Math.cos(a)*v*tt*.6,py=cy+Math.sin(a)*v*tt+600*tt*tt;x.globalAlpha=cl(1.3-tt);x.fillStyle=i%3?'#9fe8dc':'#ffffff';x.beginPath();x.arc(px,py,8+hash(i)*10,0,6.28);x.fill()}x.restore()}
function S1(lt,t){const T2=R(2);if(lt<T2){dive(t,lt*14,{q:lt>2.4});tape('इस कुंड का तल…',540,260,72,cl(lt/.2+.8));if(lt>R(1))stamp('किसी ने नहीं देखा!',540,1180,64,lt-R(1),'#c0392b',-.05)}
  else{dive(t,4,{fish:1});tape('इतना साफ़ पानी!',540,260,72,cl((lt-T2)/.25));if(lt>R(3))chip('🐟 नीचे मछलियाँ दिखती हैं',540,1180,48,(lt-R(3))/.3,'#fff','#5e2e14')}}
function S2(lt,t){SETN='cave';const T6=R(6)-R(4);const up=lt<T6;d3f(99,t,{el:.06,dist:.66,az:-.25+.06*lt,ly:.05},{shake:lt>T6&&lt<T6+.5?.5:0,over:{bhim:{l:up?0:5,hide:up},bhimUp:{l:up?lt+.3:0,hide:!up},drau:{hide:1},expl:{hide:1}}});
  tape('कहते हैं… भीम ने बनाया!',540,260,64,cl(lt/.3));if(lt>T6){const [bx,by]=D3.project('cave','bhim',0);burst(bx+120,by,lt-T6);x.save();x.globalAlpha=cl(1-(lt-T6)*1.5);x.strokeStyle='#ffe8c8';x.lineWidth=10;x.beginPath();x.ellipse(bx+120,by,60+(lt-T6)*500,20+(lt-T6)*120,0,0,6.28);x.stroke();x.restore()}}
function S3(lt,t){SETN='cave';const k=eio(lt/4.4);d3f(lt+.3,t,{el:.12-.06*k,dist:.92-.1*k,az:.2-.3*k,ly:.15},{over:{bhim:{hide:1},bhimUp:{hide:1},drau:{hide:1},expl:{l:lt-.5}}});
  tape('भीमकुंड • छतरपुर (MP)',540,260,66,cl(lt/.3));if(lt>R(8)-R(7))chip('🕯️ गुफा के अंदर',300,520,46,(lt-(R(8)-R(7)))/.3,'#fff','#5e2e14');if(lt>R(9)-R(7))chip('💧 नीला पानी',780,560,46,(lt-(R(9)-R(7)))/.3,TQ,'#fff')}
function S4(lt,t){SETN='cave';const T12=R(12)-R(10),T13=R(13)-R(10);const faint=eio(cl((lt-.5)/1.2)),strike=lt>T12;
  d3f(99,t,{el:.06,dist:.7,az:.1-.05*lt,ly:.05},{shake:strike&&lt<T12+.5?.5:0,over:{pool:{hide:lt<T13},bhim:{hide:!strike,l:5},bhimUp:{hide:strike,l:lt+.3},drau:{l:lt+.3,rz:-faint*.22,dx:faint*.1},expl:{hide:1},linga:{hide:1}}});
  tape('कथा है…',540,260,74,cl(lt/.3));chip(lt<T12?'द्रौपदी प्यास से बेहोश':'भीम ने गदा मारी!',540,520,50,lt<T12?(lt-.3)/.3:(lt-T12)/.3,'#fff','#5e2e14');
  if(lt>T13){const [px,py]=D3.project('cave','pool',.5);burst(px,py,(lt-T13)%1.4);sparkles(px,py-100,260,t,12,'#bff4ea')}}
function S5(lt,t){SETN='cave';const T16=R(16)-R(14);d3f(99,t,{el:.18,dist:.62,az:-.1+.05*lt,ly:-.1},{over:{bhim:{hide:1},bhimUp:{hide:1},drau:{hide:1},expl:{l:5}}});const [ex,ey]=D3.project('cave','expl',1.05);
  qmarks(lt,[[ex-80,ey-40,-.2],[ex+60,ey-80,.15],[300,700,.1]]);tape('तल मिलता क्यों नहीं?',540,260,70,cl(lt/.3));if(lt>T16)chip('जवाब: नीचे छिपी गुफाओं में…',540,520,48,(lt-T16)/.3,'#111','#7fe6ff')}
function S6(lt,t){// cross-section: dolomite dissolving -> caves -> roof collapse -> 45 m doline
  const T19=R(19)-R(18),T20=R(20)-R(18),T21=R(21)-R(18);x.fillStyle='#f3e2c4';x.fillRect(0,0,W,H);dots('rgba(138,74,38,.25)','#f3e2c4');
  card(lt,(a0,b0,w0,h0)=>{for(let i=0;i<7;i++){x.fillStyle=['#e8d8c0','#d9c4a4','#cdb594','#e2cfb2','#d4bc9a','#c8ae8a','#dcc6a6'][i];x.fillRect(a0,b0+i*h0/7,w0,h0/7)}chip('डोलोमाइट-चूना पत्थर',a0+w0/2,b0+60,38,1,'#5e2e14','#fff');
    const grow=cl((lt-T19)/2.4);for(let i=0;i<5;i++){x.fillStyle=TQ2;x.beginPath();x.ellipse(a0+120+i*150,b0+h0*.62+Math.sin(i)*60,30+70*grow,16+30*grow,0,0,6.28);x.fill()}
    for(let i=0;i<8;i++){const ph=((t*.7+hash(i))%1);x.fillStyle='#7fe0d0';x.beginPath();x.arc(a0+80+hash(i+2)*(w0-160),b0+ph*h0*.6,6,0,6.28);x.fill()}
    if(lt>T20){const c=eio(cl((lt-T20)/1));x.fillStyle=TQ;x.beginPath();x.moveTo(a0+w0*.3,b0);x.lineTo(a0+w0*.7,b0);x.lineTo(a0+w0*.62,b0+h0*.55*c);x.lineTo(a0+w0*.38,b0+h0*.55*c);x.closePath();x.fill();
      for(let i=0;i<6;i++){x.fillStyle='#8a6a4a';x.fillRect(a0+w0*.35+hash(i)*w0*.3,b0+h0*.55*c+hash(i+3)*30,22,16)}}},330,1000,40,1000);
  if(lt>T21){ruler(980,330,880,'',lt-T21,'#5e2e14');chip('~45 मीटर',880,610,52,(lt-T21-.3)/.3,'#111','#7fe6ff')}
  tape(lt<T20?'पानी पत्थर घोलता है':'छत गिरी → कुंड बना',540,220,lt<T20?64:66,cl(lt/.3))}
function S7(lt,t){dive(t,40+lt*6,{maze:1,q:lt>1.2});sonar(400,1000,t);qmarks(lt,[[300,800,.1],[640,1200,-.1]]);tape('नीचे: गुफाओं का जाल',540,260,66,cl(lt/.3));if(lt>R(24)-R(22))stamp('आज तक किसी ने नहीं खोजा',500,1180,52,lt-(R(24)-R(22)),'#c0392b',-.04)}
function OUT(lt,t){outroSimple(lt,t,l=>{SETN='cave';d3f(99,t,{el:.08,dist:.8,az:-.1,ly:.15},{over:{bhim:{l:5},bhimUp:{hide:1},drau:{hide:1},expl:{hide:1}}})},{t1:'सुना था?',cmt:'भीमकुंड 💧',c:.45,s:1.8,f1:'#fbf7ec'})}
const SCN=[{at:0,f:S1},{at:R(4),f:S2,tr:'flash',d:.4},{at:R(7),f:S3,tr:'zoom',d:.45},{at:R(10),f:S4,tr:'page',d:.5},{at:R(14),f:S5,tr:'flash',d:.35},{at:R(18),f:S6,tr:'slide',d:.5},{at:R(22),f:S7,tr:'zoom',d:.45},{at:R(25),f:OUT,tr:'flash',d:.4}];
function events(){ev(0,'splash',.5);ev(.2,'riser',.5);ev(R(1),'stamp',.7);ev(R(2),'bubble',.6);ev(R(3),'pop');ev(R(4)-.2,'whoosh');ev(R(6),'stone',.9);ev(R(6),'splash',.7);ev(R(7)-.3,'whoosh');ev(R(8),'pop');ev(R(9),'pop');ev(R(10)-.3,'page');ev(R(12),'stone',.9);ev(R(13),'splash',.8);ev(R(13)+.1,'sparkle');
  ev(R(14)-.2,'flip');ev(R(16),'riser');ev(R(18)-.3,'whoosh');ev(R(19),'bubble',.5);ev(R(20),'rumble',.6);ev(R(21),'stamp',.5);ev(R(22)-.3,'whoosh');ev(R(22)+.2,'bubble',.6);ev(R(24),'stamp',.7);outroSimpleEv(R(25),{c:.45,s:1.8})}
