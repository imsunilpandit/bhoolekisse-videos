// Nishkalank Mahadev — 3D papercraft diorama (Rann-style engine). COLOUR: golden-morning peach sky + jade-green sea + warm sand (no blue).
// Unique edit moment: "tide time-lapse" — sun & moon race across the sky (day->night->day) while the sea swallows and frees the temple.
// Characters (realistic-proportion papercraft): 5 Pandavas, Krishna, black->white cow, devotees. All 3D paper cards standing on the ground.
SETN='sea';const R=k=>P[k];const RAAZ=P[17],OUTRO=P[23];
KEYW=['निगल','रास्ता','पाँच','झंडा।','निष्कलंक','किलोमीटर,','पांडवों','सफ़ेद','शिवलिंग','क्यों','चाँद','ज्वार-भाटा','गुरुत्व','लौट','"हर','महादेव"','सब्सक्राइब'];
WAVECOLS=['#2f7f6a','#4fa58a','#9fd8c0','#fff6e6'];
const GB=1300,JADE='#4fa58a',JADE2='#2f7f6a',SAND='#ecd5a6';
function pp(g,path,fill,rim=5,rimCol='#ffffff'){g.save();g.lineJoin='round';path(g);g.lineWidth=rim*2;g.strokeStyle=rimCol;g.stroke();path(g);g.fillStyle=fill;g.fill();path(g);g.lineWidth=2;g.strokeStyle='rgba(60,40,30,.3)';g.stroke();g.restore()}
function cowArt(col){const [c,g]=mk(380,280);const dk=col==='#2b2a30'?'#1d1c22':'#d8d2c4';[[80],[120],[240],[280]].forEach(([lx])=>pp(g,gg=>{gg.beginPath();rrG(gg,lx,150,26,116,10)},dk,4));
  pp(g,gg=>{gg.beginPath();gg.moveTo(60,110);gg.quadraticCurveTo(70,70,180,74);gg.quadraticCurveTo(290,70,300,110);gg.quadraticCurveTo(310,190,190,200);gg.quadraticCurveTo(60,196,60,110);gg.closePath()},col,6);
  pp(g,gg=>{gg.beginPath();gg.moveTo(286,96);gg.quadraticCurveTo(300,50,330,56);gg.quadraticCurveTo(372,70,368,120);gg.quadraticCurveTo(360,146,334,140);gg.quadraticCurveTo(300,130,286,120);gg.closePath()},col,6);
  pp(g,gg=>{gg.beginPath();gg.moveTo(316,58);gg.quadraticCurveTo(302,22,316,10);gg.lineTo(324,56);gg.closePath();gg.moveTo(340,58);gg.quadraticCurveTo(356,20,372,22);gg.lineTo(348,62);gg.closePath()},'#d9c9a8',2);
  pp(g,gg=>{gg.beginPath();gg.moveTo(170,196);gg.quadraticCurveTo(190,240,210,196);gg.closePath()},col,2);pp(g,gg=>{gg.beginPath();gg.moveTo(62,100);gg.quadraticCurveTo(30,150,40,210);gg.lineTo(50,208);gg.quadraticCurveTo(44,160,70,112);gg.closePath()},col,2);
  g.fillStyle='#fff';g.beginPath();g.arc(342,88,8,0,6.28);g.fill();g.fillStyle='#111';g.beginPath();g.arc(344,88,4,0,6.28);g.fill();g.fillStyle='#e2412e';g.fillRect(286,118,40,9);return c}
function templeArt(){const [c,g]=mk(1000,760);
  pp(g,gg=>{gg.beginPath();gg.rect(60,620,880,140)},'#a49c8c',6);g.strokeStyle='rgba(60,50,40,.3)';g.lineWidth=3;for(let i=0;i<11;i++)g.strokeRect(60+i*80,650,80,110);pp(g,gg=>{gg.beginPath();gg.rect(40,600,920,30)},'#c2baa8',5);
  pp(g,gg=>{gg.beginPath();gg.rect(780,170,56,430)},'#efe8da',5);pp(g,gg=>{gg.beginPath();gg.rect(764,146,88,34)},'#d8cfbd',4);
  pp(g,gg=>{gg.beginPath();gg.rect(492,40,14,560)},'#7a5232',3);pp(g,gg=>{gg.beginPath();gg.moveTo(506,46);gg.quadraticCurveTo(600,70,660,60);gg.lineTo(620,110);gg.lineTo(660,160);gg.quadraticCurveTo(590,150,506,170);gg.closePath()},'#e2412e',4);
  const L=lingaArt(),N=nandiArt();for(let i=0;i<5;i++){const lx=150+i*150;g.drawImage(N,lx-80,520,110,82);g.drawImage(L,lx-10,494,120,104)}return c}
function row(ims,gap=230){const [c,g]=mk(420+gap*(ims.length-1),1000);ims.forEach((im,i)=>g.drawImage(im,i*gap,0));return c}
function setup(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1120);sk.addColorStop(0,'#ffcf9a');sk.addColorStop(.65,'#ffe6c4');sk.addColorStop(1,'#fff4e2');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    for(let i=0;i<6;i++){g.globalAlpha=.75;paper(g,gg=>{gg.beginPath();gg.ellipse(hash(i*3)*1080,150+hash(i+5)*380,130,28,0,0,6.28)},'#fff8ee',{rim:3,rimCol:'#ffffff'});g.globalAlpha=1}
    const sg=g.createLinearGradient(0,1060,0,1180);sg.addColorStop(0,'#7cc4aa');sg.addColorStop(1,JADE);g.fillStyle=sg;g.fillRect(0,1060,1080,130);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=3;for(let j=0;j<4;j++){g.beginPath();for(let i=0;i<=24;i++)g.lineTo(i*45,1080+j*28+Math.sin(i*.9+j)*5);g.stroke()}
    g.fillStyle=SAND;g.fillRect(0,1190,1080,730);g.strokeStyle='rgba(180,140,90,.35)';g.lineWidth=3;for(let r=0;r<22;r++){g.beginPath();for(let i=0;i<=24;i++)g.lineTo(i*45,1210+r*32*(1+r*.05)+Math.sin(i*.7+r)*6);g.stroke()}
    speck(g,1800,['#d9bd8a','#fff2d6','#c9a978'],0,1190,1080,730,2.4,.6,6);fibre(g,1080,1920,800,.05);IMG.bg=c}
  {const [c,g]=mk(1500,240);for(let i=0;i<5;i++){const bx=150+i*300+hash(i)*60;pp(g,gg=>{gg.beginPath();gg.moveTo(bx-60,200);gg.lineTo(bx+60,200);gg.lineTo(bx+40,226);gg.lineTo(bx-40,226);gg.closePath()},'#c0603a',3);pp(g,gg=>{gg.beginPath();gg.moveTo(bx,120);gg.lineTo(bx+50,196);gg.lineTo(bx,196);gg.closePath()},'#fff8ee',3)}
    pp(g,gg=>{gg.beginPath();gg.moveTo(0,240);gg.quadraticCurveTo(200,150,420,200);gg.quadraticCurveTo(700,140,1000,210);gg.quadraticCurveTo(1300,160,1500,220);gg.lineTo(1500,240);gg.closePath()},'#b9c9a0',3);IMG.far=c}
  IMG.temple=templeArt();
  const PC=[['#f2c14e','#fbfbfb',0,0],['#8a2b1f','#c0392b',1,'gada'],['#f7c331','#2f8f6a',1,'bow'],['#fbe3b0','#e8742a',1,0],['#f2c14e','#7a2e6e',1,0]];
  IMG.pand=PC.map(([bot,ut,m,it])=>hero({skin:'#c68a5e',bottom:bot,uttariya:ut,sash:'#d6402e',crown:true,moustache:m?true:false,necklace:'gold',armlet:1,armR:it==='gada'?'hold':'down',armL:it==='bow'?'hold':'down',item:it?ITEM[it]:null,expr:'calm'}));
  IMG.pandPray=PC.map(([bot,ut,m])=>hero({skin:'#c68a5e',bottom:bot,uttariya:ut,sash:'#d6402e',crown:true,moustache:m?true:false,necklace:'gold',armlet:1,armR:'phone',armL:'phone',expr:'smile'}));
  IMG.five=row(IMG.pand,200);IMG.fivePray=row(IMG.pandPray,200);
  IMG.krishna=hero({skin:'#4a78c8',skinDark:'#3a62a8',bottom:'#f7c331',uttariya:'#f2c14e',sash:'#d6402e',crown:true,feather:1,necklace:'mala',armlet:1,armL:'phone',armR:'phone',item:ITEM.flute,expr:'smile',tilak:1});
  IMG.dev=adult({female:1,skin:'#a8704a',expr:'smile',saree:'#d6541c',border:'#f2c14e',pallu:1,top:'#d6541c',armR:'down',armL:'down',hair:HAIR.bun('#1d1a1c')});
  IMG.dev2=adult({skin:'#9c6a44',expr:'smile',top:'#fbfbfb',bottom:'#e8742a',hair:HAIR.short('#1d1a1c'),armR:'wave',armL:'down'});
  IMG.linga=lingaArt();IMG.cowB=cowArt('#2b2a30');IMG.cowW=cowArt('#f4f1ea');
  {const [c,g]=mk(1500,200);for(let i=0;i<26;i++)pp(g,gg=>{gg.beginPath();gg.ellipse(i*60+hash(i)*20,130+hash(i+3)*30,52,18,0,0,6.28)},i%3?'#9fd8c0':'#ffffff',3);IMG.foam=c}
  D3.addSet('sea',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[
    {k:'far',img:IMG.far,w:1500,x:540,by:1110,z:-2.8,cols:6,t0:0,snap:false},
    {k:'temple',img:IMG.temple,mode:'band',bands:4,w:820,x:540,by:GB,z:-1.2,cols:7,t0:.2,step:.2},
    {k:'dev',img:IMG.dev,mode:'card',w:150,x:280,by:GB,z:.9,anim:'pop',t0:.6},
    {k:'dev2',img:IMG.dev2,mode:'card',w:155,x:820,by:GB,z:1.3,anim:'pop',t0:.8},
    {k:'foam',img:IMG.foam,w:1500,x:540,by:GB+230,z:3.2,cols:6,t0:.3,snap:false,fx:'bob'}]});
  D3.addSet('beach',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[
    {k:'far',img:IMG.far,w:1500,x:540,by:1110,z:-2.8,cols:6,t0:0,snap:false},
    {k:'five',img:IMG.five,mode:'card',w:560,x:640,by:GB,z:-1.2,anim:'pop',t0:.5},
    {k:'krishna',img:IMG.krishna,mode:'card',w:170,x:220,by:GB,z:.6,anim:'pop',t0:.1},
    {k:'cowB',img:IMG.cowB,mode:'card',w:270,x:560,by:GB,z:.2,anim:'pop',t0:.3},
    {k:'cowW',img:IMG.cowW,mode:'card',w:270,x:560,by:GB,z:.21,anim:'pop',t0:99},
    {k:'fivePray',img:IMG.fivePray,mode:'card',w:600,x:540,by:GB,z:-.6,anim:'pop',t0:99},
    ...[0,1,2,3].concat([4]).map(i=>({k:'lg'+i,img:IMG.linga,mode:'card',w:95,x:300+i*120,by:GB,z:.35,anim:'pop',t0:99}))]});
}
function seaRise(yTop,t,a=.88){if(yTop>=H)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,yTop,0,H);g.addColorStop(0,'#6cbf9f');g.addColorStop(1,JADE2);x.fillStyle=g;x.beginPath();x.moveTo(0,H);for(let i=0;i<=30;i++)x.lineTo(i/30*W,yTop+Math.sin(i*.8+t*3)*14);x.lineTo(W,H);x.closePath();x.fill();
  x.globalAlpha=1;x.strokeStyle='#ffffff';x.lineWidth=7;x.beginPath();for(let i=0;i<=30;i++)x.lineTo(i/30*W,yTop+Math.sin(i*.8+t*3)*14);x.stroke();for(let i=0;i<18;i++){x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc((hash(i)*W+t*40)%W,yTop+Math.sin(i+t*3)*10,5+hash(i+2)*8,0,6.28);x.fill()}x.restore()}
function skyCycle(k){const night=Math.sin(k*3.14);x.save();x.fillStyle=`rgba(40,30,80,${night*.55})`;x.fillRect(0,0,W,1150);const a=3.14*(1-k);
  x.globalAlpha=1-night;sun(540+Math.cos(a)*440,700-Math.sin(a)*520,60,'#fff0b0');x.globalAlpha=night;moon(540-Math.cos(a)*440,700-Math.sin(a)*520,46,0);x.restore()}
function S1(lt,t){SETN='sea';const T2=R(2),T4=R(4);const k=eio(lt/T4);
  const lev=lt<T2?lerp(1290,930,eio(lt/T2)):lerp(930,1500,eio((lt-T2)/(T4-T2)));const flooded=lev<1260;
  d3f(99,t,{el:.07,dist:.86-.05*k,az:-.12+.2*k,ly:.15},{over:{dev:{hide:flooded},dev2:{hide:flooded}}});
  if(lt>T2-.2&&lt<T4)skyCycle(cl((lt-T2+.2)/(T4-T2-.2)));seaRise(lev,t);
  tape(lt<T2?'समुद्र निगल गया मंदिर!':'फिर ख़ुद रास्ता छोड़ा!',480,250,lt<T2?70:68,lt<T2?cl(lt/.2+.8):cl((lt-T2)/.25),{seed:lt<T2?3:5,fill:'#ffffff'});
  if(lt>T2)chip('⏳ कुछ घंटे बाद',820,420,46,(lt-T2)/.3,'#2f7f6a','#fff',.03)}
function S2(lt,t){SETN='sea';const T5=R(5)-R(4);const lev=lt<T5?1500:lerp(1500,820,eio((lt-T5)/1.2));
  d3f(99,t,{el:.16,dist:.62,az:.18-.1*cl(lt/3),ly:-.2},{over:{dev:{hide:1},dev2:{hide:1}}});seaRise(lev,t);
  if(lt<T5+.4)for(let i=0;i<5;i++)numSticker(i+1,160+i*190,560,lt-.15-i*.22);
  if(lt>T5)chip('ऊपर बस एक झंडा 🚩',540,520,52,(lt-T5)/.3,'#e2412e','#fff',-.03)}
function S3(lt,t){const T7=R(7)-R(6);
  if(lt<T7){dots('rgba(79,165,138,.35)','#fff6e6');card(lt,(a0,b0,w0,h0)=>{x.fillStyle='#e7f4ec';x.fillRect(a0,b0,w0,h0);x.save();x.translate(a0+w0/2,b0+h0/2);x.scale(1.4+lt*.04,1.4+lt*.04);x.fillStyle='#f6e8c8';x.strokeStyle='#5a4a3a';x.lineWidth=4;
      const pts=[[-200,-160],[-60,-200],[90,-180],[180,-80],[150,40],[60,60],[20,150],[-60,190],[-150,120],[-120,40],[-230,20],[-260,-60]];x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0]*.6,p[1]*.6):x.moveTo(p[0]*.6,p[1]*.6));x.closePath();x.fill();x.stroke();
      x.fillStyle='#E23B3B';x.beginPath();x.arc(42,42,11,0,6.28);x.fill();x.font=F(800,26);x.fillStyle='#5a4a3a';x.textAlign='center';x.fillText('गुजरात',-30,-40);x.restore()},330,700,190,700);
    chip('📍 भावनगर, गुजरात',540,1120,48,(lt-.4)/.3,'#fff','#111',.02);{const ph=(t*1.2)%1;x.save();x.globalAlpha=1-ph;x.strokeStyle='#E23B3B';x.lineWidth=6;x.beginPath();x.arc(540+42*1.4,700+42*1.4,20+ph*70,0,6.28);x.stroke();x.restore()}tape('निष्कलंक महादेव',500,250,84,cl((lt-.2)/.3),{seed:9,fill:'#ffffff'})}
  else{const l=lt-T7;SETN='sea';d3f(99,t,{el:.5-.1*cl(l/3),dist:.95,az:0,ly:-.6},{over:{dev:{hide:1},dev2:{hide:1}}});
    const [tx,ty]=D3.project('sea','temple',.2);ruler(150,1700,ty,'1 किमी',l-.1,'#2f7f6a');
    x.save();x.setLineDash([16,14]);x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.moveTo(540,1760);x.lineTo(540,1760-(1760-ty-40)*eo(cl((l-.3)/1.2)));x.stroke();x.restore();
    chip('समुद्र के अंदर',760,560,50,(l-(R(8)-R(7)))/.3,'#2f7f6a','#fff');tape('निष्कलंक महादेव',500,250,72,1,{seed:9,fill:'#ffffff'})}}
function S4(lt,t){SETN='beach';const T10=R(10)-R(9),T11=R(11)-R(9);const white=cl((lt-(T10+1.6))/1.0);const k=eio(lt/7);
  if(lt<T11){d3f(lt+.2,t,{el:.08,dist:.74-.04*k,az:-.15+.15*k,ly:0},{over:{cowB:{dx:-.5+lt*.1,hide:white>.5},cowW:{l:white>.5?1:0,dx:-.5+lt*.1},fivePray:{hide:1}}});
    {const fc=white>0?`rgb(${lerp(40,246,white)|0},${lerp(40,242,white)|0},${lerp(48,235,white)|0})`:'#2b2a30';flagPole(900,1250,330,t,fc)}
    if(white>0){const [cx,cy]=D3.project('beach','cowW',.6);sparkles(cx,cy,180,t,14);chip('काली गाय → सफ़ेद ✨',540,520,52,white,'#fff','#111')}
    else chip('काली गाय + काला झंडा',540,520,50,(lt-.8)/.3,'#2b2a30','#fff');tape('कहते हैं…',480,250,74,cl(lt/.3),{seed:11,fill:'#ffffff'})}
  else{const l=lt-T11;const ap=l-(R(12)-R(11))+.2;const ov={five:{hide:1},krishna:{hide:1},cowB:{hide:1},cowW:{hide:1},fivePray:{l:l+.4}};for(let i=0;i<5;i++)ov['lg'+i]={l:ap-i*.12};d3f(99,t,{el:.12,dist:.74,az:.12-.08*cl(l/3),ly:-1.0},{over:ov});
    for(let i=0;i<5;i++){const lp=ap-i*.12;if(lp<=0)continue;const [px,py]=D3.project('beach','lg'+i,.6);x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(px,py,4,px,py,110);g.addColorStop(0,`rgba(255,230,150,${.8*cl(lp/.4)})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(px-120,py-120,240,240);x.restore()}
    tape('पाँच भाई, पाँच शिवलिंग',480,250,64,cl(l/.3),{seed:13,fill:'#ffffff'})}}
function S5(lt,t){SETN='sea';const T15=R(15)-R(13),T16=R(16)-R(13);d3f(99,t,{el:.05,dist:.8,az:-.2+.1*Math.sin(lt*.5),ly:.1},{over:{dev:{hide:1},dev2:{hide:1}}});seaRise(lerp(1450,1150,.5+.5*Math.sin(lt*1.6)),t,.7);
  qmarks(lt,[[180,820,-.2],[900,760,.15],[960,980,.2]]);tape('समुद्र रोज़ रास्ता क्यों छोड़ता है?',500,250,54,cl(lt/.3),{seed:15,fill:'#ffffff'});
  if(lt>T15){x.save();x.fillStyle=`rgba(40,30,80,${.4*cl((lt-T15)/.6)})`;x.fillRect(0,0,W,1150);x.restore();moon(820,420-60*eo(cl((lt-T15)/1)),66,t);chip('जवाब: आसमान में…',500,560,52,(lt-T15)/.3,'#111','#FFD43B')}
  if(lt>T16)stamp('चाँद!',820,640,76,lt-T16,'#7a3c9a',.08)}
function S6(lt,t){dots('rgba(122,60,154,.3)','#f6efff');const a=-.6+lt*.28,ex=540,ey=700,mx=ex+Math.cos(a)*360,my=ey+Math.sin(a)*210;
  x.save();x.translate(ex,ey);x.rotate(a);x.fillStyle='rgba(108,191,159,.85)';x.beginPath();x.ellipse(0,0,190+30*cl(lt),150,0,0,6.28);x.fill();x.restore();
  x.save();shadowOn(18,8,.3);x.fillStyle='#3f9a86';x.beginPath();x.arc(ex,ey,140,0,6.28);x.fill();shadowOff();x.strokeStyle='#fff';x.lineWidth=8;x.stroke();x.fillStyle='#e8c88a';x.beginPath();x.ellipse(ex-30,ey-30,60,40,.4,0,6.28);x.ellipse(ex+50,ey+40,40,30,-.3,0,6.28);x.fill();x.restore();
  moon(mx,my,46,t);if(lt>R(18)-R(17))arrowL(mx-Math.cos(a)*60,my-Math.sin(a)*60,ex+Math.cos(a)*230,ey+Math.sin(a)*170,(lt-(R(18)-R(17)))/.6,'#e2412e',10);
  tape('ज्वार-भाटा',480,250,90,cl(lt/.3),{seed:17,fill:'#ffffff'});
  card(lt-.6,(a0,b0,w0,h0)=>{x.fillStyle='#fff4e2';x.fillRect(a0,b0,w0,h0);const lev=b0+h0*.55+Math.sin(lt*2.2)*h0*.22;x.fillStyle='#a49c8c';x.fillRect(a0+w0*.2,b0+h0*.62,w0*.6,30);x.fillStyle='#e2412e';x.fillRect(a0+w0*.5-3,b0+h0*.3,6,h0*.32);
    x.globalAlpha=.85;x.fillStyle=JADE;x.fillRect(a0,lev,w0,h0);x.globalAlpha=1;x.fillStyle='#111';x.font=F(800,40);x.textAlign='center';x.fillText(Math.sin(lt*2.2)<0?'ज्वार ↑':'भाटा ↓',a0+w0/2,b0+60)},960,330,240,640);
  if(lt>R(19)-R(17))chip('दिन में दो बार',540,1310,46,(lt-(R(19)-R(17)))/.3,'#FFD43B','#111')}
function S7(lt,t){SETN='sea';const T21=R(21)-R(20);const lev=lt<T21?1600:lerp(1600,1180,eio((lt-T21)/(R(23)-R(21))));const wk=cl(lt/T21),out=eio(cl((lt-T21)/1.2));
  d3f(99,t,{el:.06,dist:.8,az:.15-.25*cl(lt/5),ly:.1},{over:{dev:{dx:lerp(-1.4,0,wk)-out*3,dz:-lerp(0,1.0,wk)},dev2:{dx:lerp(1.4,0,wk)+out*3,dz:-lerp(0,1.2,wk)}}});seaRise(lev,t);
  chip(lt<T21?'👣 नंगे पैर दर्शन':'🌊 समुद्र फिर लौटा',520,520,52,lt<T21?lt/.3:(lt-T21)/.3,'#fff','#111',-.02)}
function OUT(lt,t){outroSimple(lt,t,l=>{SETN='sea';d3f(99,t,{el:.07,dist:.86,az:-.12,ly:.15},{over:{dev:{hide:1},dev2:{hide:1}}});seaRise(lerp(1180,1290,cl(l/3)),t)},{t1:'पता था?',cmt:'हर हर महादेव 🔱',c:.5,s:1.9,f1:'#ffffff'})}
const SCN=[{at:0,f:S1},{at:R(4),f:S2,tr:'wave',d:.5},{at:R(6),f:S3,tr:'zoom',d:.45},{at:R(9),f:S4,tr:'page',d:.5},{at:R(13),f:S5,tr:'wave',d:.5},
  {at:R(17),f:S6,tr:'iris',d:.5},{at:R(20),f:S7,tr:'flash',d:.4},{at:R(23),f:OUT,tr:'wave',d:.45}];
function events(){ev(0,'wave',.8);ev(R(2),'rewind',.7);ev(R(3),'wave',.6);for(let i=0;i<5;i++)ev(R(4)+.15+i*.22,'pop',.7);ev(R(5),'wave',.6);ev(R(6)-.3,'whoosh');ev(R(6)+.2,'stamp',.6);
  ev(R(7)+.2,'scribble');ev(R(8),'pop');ev(R(9)-.3,'page');ev(R(9)+.3,'flap');ev(R(9)+.7,'flap');ev(R(10)+1.6,'sparkle');ev(R(11)-.2,'shankh',.7);for(let i=0;i<5;i++)ev(R(12)-.2+i*.12,'pop',.6);ev(R(13)-.2,'wave',.5);ev(R(15),'riser');ev(R(16),'stamp',.7);
  ev(R(17)-.3,'whoosh');ev(R(18),'swell',.6);ev(R(19),'pop');ev(R(20)-.2,'flip');ev(R(21),'wave',.7);outroSimpleEv(R(23),{c:.5,s:1.9})}
