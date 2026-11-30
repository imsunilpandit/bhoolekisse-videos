// Living root bridges of Meghalaya. Recipe "monsoon misty valley": deep greens, rain + mist, growth time-lapse, wood-vs-roots split screen.
// Characters: Khasi grandfather (plants the roots) and grandson (crosses decades later), the Ficus tree itself.
const ASSETS=[];SETN='valley';const RAAZ=P[19],OUTRO=P[33];
KEYW=['पुल','उगाया','पंद्रह','तीस','मज़बूत','मेघालय','ज़िंदा','पाँच','सौ','कैसे','खोखले','हवाई','खासी','जयंतिया','सुपारी','बाँस','मोटी','जुड़','जाल','गीली','सड़','बढ़ते','नोंगरियाट','मंज़िला','"मेघालय"'];
WAVECOLS=['#2f6f40','#4f8f55','#9fd3c0','#e0f0e0'];
let IMG={};
function bridgePath(ctx,x0,x1,yd,sag,th){ctx.beginPath();ctx.moveTo(x0,yd);ctx.quadraticCurveTo((x0+x1)/2,yd+sag,x1,yd);ctx.lineTo(x1,yd+th);ctx.quadraticCurveTo((x0+x1)/2,yd+sag+th,x0,yd+th);ctx.closePath()}
function roots(ctx,x0,x1,yd,sag,p,thick,seed=1,col='#7a5a3e'){ctx.save();ctx.strokeStyle=col;ctx.lineCap='round';
  for(let i=0;i<9;i++){const off=(i-4)*7,w=(3+thick*7)*(.6+.6*hash(seed+i));ctx.lineWidth=w;ctx.beginPath();const steps=30,n=Math.floor(steps*cl(p));for(let k=0;k<=n;k++){const f=k/steps,xx=x0+(x1-x0)*f,yy=yd+sag*4*f*(1-f)+off+Math.sin(f*12+i)*6;k?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke()}
  // railings
  if(p>=1&&thick>.4){ctx.lineWidth=4+thick*4;for(let r=0;r<2;r++){ctx.beginPath();for(let k=0;k<=30;k++){const f=k/30,xx=x0+(x1-x0)*f,yy=yd-110+r*20+sag*4*f*(1-f)*.7+Math.sin(f*9+r)*8;k?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke()}
    for(let k=1;k<12;k++){const f=k/12,xx=x0+(x1-x0)*f,yy=yd+sag*4*f*(1-f);ctx.lineWidth=3+thick*3;ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx+6,yy-100+sag*4*f*(1-f)*-.3);ctx.stroke()}}
  ctx.restore()}
function trunk(ctx,cx,base,h,w){paper(ctx,gg=>{gg.beginPath();gg.moveTo(cx-w,base);gg.quadraticCurveTo(cx-w*.6,base-h*.5,cx-w*.45,base-h);gg.lineTo(cx+w*.45,base-h);gg.quadraticCurveTo(cx+w*.6,base-h*.5,cx+w,base);gg.closePath()},'#6d5238',{rim:5,inner:g2=>{g2.strokeStyle='rgba(30,20,10,.35)';g2.lineWidth=5;for(let i=0;i<8;i++){g2.beginPath();g2.moveTo(cx-w*.5+i*w*.14,base-h);g2.bezierCurveTo(cx-w*.6+i*w*.16,base-h*.5,cx-w*.7+i*w*.2,base-h*.2,cx-w+i*w*.28,base);g2.stroke()}}});
  for(let i=0;i<6;i++){const a=i/6*6.28;paper(ctx,gg=>{gg.beginPath();gg.ellipse(cx+Math.cos(a)*w*1.3,base-h-40+Math.sin(a)*w*.6,w*1.1,w*.75,0,0,6.28)},['#2f6f40','#3f7f4a','#4f8f55'][i%3],{rim:4})}}
function makeArt(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1250);sk.addColorStop(0,'#a9c9c4');sk.addColorStop(.6,'#d4e6dc');sk.addColorStop(1,'#eef4ea');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    [[820,'#7fae94'],[920,'#5f9a7a'],[1020,'#3f7f5f']].forEach(([y0,col],k)=>paper(g,gg=>{gg.beginPath();gg.moveTo(0,1300);for(let i=0;i<=12;i++)gg.lineTo(i*90,y0-110*Math.abs(Math.sin(i*.6+k*1.3))-30*hash(i+k));gg.lineTo(1080,1300);gg.closePath()},col,{rim:5}));
    for(let k=0;k<3;k++){g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,880+k*120,1080,40)}
    const rv=g.createLinearGradient(0,1240,0,1420);rv.addColorStop(0,'#5fa0b5');rv.addColorStop(1,'#3f7f95');g.fillStyle=rv;g.fillRect(0,1240,1080,180);g.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<30;i++)g.fillRect(hash(i)*1040,1250+hash(i+2)*160,40+hash(i+6)*80,5);
    const gr=g.createLinearGradient(0,1410,0,1920);gr.addColorStop(0,'#5f8a4a');gr.addColorStop(1,'#3f6a3a');g.fillStyle=gr;g.fillRect(0,1410,1080,510);speck(g,2000,['#2f4f2a','#a8d07a','#8a7a5a'],0,1410,1080,510,2.4,.4,4);fibre(g,1080,1920,1200,.05);IMG.bg=c}
  // hero: bridge between two trees over river
  {const [c,g]=mk(1200,1000);trunk(g,130,1000,820,90);trunk(g,1070,1000,760,85);
    paper(g,gg=>bridgePath(gg,180,1020,640,110,40),'#6d5238',{rim:5,inner:g2=>{g2.fillStyle='rgba(120,90,60,.5)';for(let i=0;i<40;i++){g2.fillRect(180+i*21,620,6,170)}}});
    roots(g,180,1020,640,110,1,1,3,'#5a4330');
    // hanging aerial roots
    g.save();g.strokeStyle='#7a5a3e';g.lineWidth=4;for(let i=0;i<14;i++){const sx=i<7?60+i*30:960+(i-7)*30;g.beginPath();g.moveTo(sx,380+hash(i)*80);g.quadraticCurveTo(sx+10,600,sx-4,800+hash(i+3)*150);g.stroke()}g.restore();
    for(let i=0;i<30;i++){g.fillStyle=['#3f8f4a','#6fae5a'][i%2];g.beginPath();g.ellipse(200+i*28,640+110*4*(i/30)*(1-i/30)-6,10,5,hash(i),0,6.28);g.fill()}IMG.bridge=c}
  {const [c,g]=mk(1400,240);for(let i=0;i<22;i++){const px=hash(i*7)*1400,s=.6+hash(i)*.7;for(let k=0;k<5;k++)paper(g,gg=>{const a=-2.6+k*.5;gg.beginPath();gg.moveTo(px,240);gg.quadraticCurveTo(px+Math.cos(a)*60*s,240+Math.sin(a)*90*s,px+Math.cos(a)*120*s,240+Math.sin(a)*160*s);gg.quadraticCurveTo(px+Math.cos(a)*40*s,240+Math.sin(a)*60*s,px+8,240);gg.closePath()},['#2f6f40','#4f8f55','#3f7f4a'][k%3],{rim:3})}
    for(let i=0;i<10;i++)paper(g,gg=>{gg.beginPath();gg.ellipse(hash(i*3+1)*1400,224,34+hash(i)*30,18,0,0,6.28)},'#8a8a80',{rim:3});IMG.front=c}
  IMG.dada=person({skin:'#c9905e',top:'#f2f0e8',topInner:g=>{g.fillStyle='#b22d2d';for(let i=0;i<6;i++)g.fillRect(132+i*28,262,12,176)},dhoti:'#3f5a8a',sash:'#b22d2d',crown:'turban',crownCol:'#f2f0e8',beard:'#f4f1ea',eyes:'happy',sleeve:'#c9905e',anklet:false,armR:'down',itemR:(g,x,y)=>{g.save();g.strokeStyle='#8a6a3a';g.lineWidth=10;g.beginPath();g.moveTo(x,y-160);g.lineTo(x,y+150);g.stroke();g.restore()}});
  {const kid=person({skin:'#c9905e',top:'#2f6f9f',dhoti:'#3f3f4a',sash:'#f2c14e',crown:'hair',eyes:'happy',sleeve:'#2f6f9f',anklet:false,armR:'up',earrings:false});IMG.kid=kid}
  const [t]=mk(4,4);IMG.dot=t;
}
const GB=1420,BW=1150,BS=BW/1200,DECK_Y=GB-(1000-640-110)*BS;
function setup(){makeArt();D3.addSet('valley',{bg:IMG.bg,floorY:1250,groundBy:GB,layers:[
  {k:'bridge',img:IMG.bridge,mode:'band',bands:5,rise:.45,w:BW,x:540,by:GB,z:0,cols:6,t0:.3,step:.2},
  {k:'dada',img:IMG.dada,mode:'card',w:200,x:430,by:DECK_Y+6,z:.1,snap:false,anim:'pop',t0:1.4},
  {k:'kid',img:IMG.kid,mode:'card',w:150,x:610,by:DECK_Y+8,z:.12,snap:false,anim:'pop',t0:1.6},
  ]});}
function rain(t,n=60,a=.55){x.save();x.strokeStyle=`rgba(230,245,255,${a})`;x.lineWidth=3;for(let i=0;i<n;i++){const px=(hash(i)*1200+t*120)%1200-60,py=(hash(i+7)*2000+t*1500)%2000-80;x.beginPath();x.moveTo(px,py);x.lineTo(px-10,py+46);x.stroke()}x.restore()}
function mist(t){x.save();for(let i=0;i<4;i++){x.globalAlpha=.18;x.fillStyle='#fff';x.beginPath();x.ellipse(((t*30+i*400)%1600)-300,1050+i*90,420,60,0,0,6.28);x.fill()}x.restore()}
function S1(lt,t){const k=eio(lt/3.9);d3f(99,t,{el:.06,dist:.92-.1*k-punch(lt,P[2],.06),az:-.12+.12*k,lx:0,ly:.2},{over:{dada:{hide:1},kid:{hide:1}}});mist(t);rain(t,50,.4);
  tape('ये पुल उगाया गया है! 🌱',470,250,70,cl(lt/.25+.6),{seed:3});
  chip('❌ ईंट  ❌ सीमेंट',540,420,50,(lt-P[1])/.3,'#111','#fff',-.03);
}
function valley2D(){const sk=x.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#a9c9c4');sk.addColorStop(1,'#eef4ea');x.fillStyle=sk;x.fillRect(0,0,W,H);
  x.fillStyle='#4f8fa5';x.fillRect(0,1150,W,200);x.fillStyle='rgba(255,255,255,.4)';for(let i=0;i<20;i++)x.fillRect(hash(i)*1000,1170+hash(i+3)*160,60,5);x.fillStyle='#4f7a3f';x.fillRect(0,1340,W,600)}
function S2(lt,t){valley2D();const T=k=>P[k]-P[3];const p=eio(cl((lt-.2)/(T(5)-.4)));
  trunk(x,90,1360,700,70);trunk(x,990,1360,660,66);
  roots(x,140,940,800,90,p,.15+.85*cl((lt-T(5))/2.6),5);
  const yrs=Math.round(30*p);chip('📅 '+yrs+' साल',540,520,64,(lt-.1)/.3,'#111','#fff',-.03);
  tape('15 से 30 साल में तैयार',470,250,62,cl((lt-T(4))/.3),{seed:5});
  if(lt>T(6)){const s=cl((lt-T(6))/2);x.fillStyle='rgba(0,0,0,.15)';rr(240,1450,600,50,25);x.fill();x.fillStyle='#4f8f55';rr(240,1450,600*s,50,25);x.fill();chip('💪 हर साल ज़्यादा मज़बूत',540,1400,46,(lt-T(6))/.3,'#7fe08a','#111',.02)}
  rain(t,30,.35);
}
function S3(lt,t){const T=k=>P[k]-P[8];const bl=1.0+lt*1.3,k=eio(lt/5.2);
  d3f(bl,t,{el:.1-.05*k,dist:1.0-.1*k,az:.12-.18*k,lx:0,ly:.25},{});mist(t);
  chip('📍 मेघालय',470,400,48,(lt-.1)/.3,'#F5B841','#111',.03);tape('ज़िंदा जड़ों वाले पुल 🌳',470,250,70,cl((lt-T(9))/.3),{seed:11});
  if(lt>T(11))chip('कुछ तो 500 साल पुराने!',540,560,52,(lt-T(11))/.3,'#E23B3B','#fff',-.03);
}
function S4(lt,t){dots('#2f6f40','#eef3e6');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#a9c9c4');g.addColorStop(1,'#eef4ea');x.fillStyle=g;x.fillRect(x0,y0,w,h);x.fillStyle='#4f8fa5';x.fillRect(x0,y0+h-200,w,200);const sc=.46+.03*cl(lt/8);x.drawImage(IMG.bridge,x0+w/2-600*sc,y0+h-1000*sc-60,1200*sc,1000*sc)},330,880,54,560);
  tape('जड़ें पुल कैसे बनीं?',470,215,68,cl(lt/.3),{seed:21});
  qmarks(lt,[[700,470,.2],[960,560,-.25],[975,800,.1]]);
  {const p=back((lt-.35)/.4);if(p>0){const kw=300*p,kh=kw*640/420,bob=Math.sin(lt*3.2)*10;x.save();x.translate(810,1180+bob);x.rotate(.06*Math.sin(lt*1.7));x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=18;x.shadowOffsetY=10;x.drawImage(IMG.kid,-kw/2,-kh,kw,kh);x.restore();if(lt>1.2)chip('🤔 सोचो!',810,700,40,(lt-1.2)/.3,'#fff','#111',.04)}}
  tape('कमेंट में लिखो! ✍️',470,1300,54,cl((lt-(P[14]-P[12]))/.3),{fill:'#fff',seed:23,rot:.03});
  const a=P[16]-P[12]-.35,b=P[17]-P[12];if(lt>a&&lt<b+.2)subCTA(lt-a,470,1180);
  chip('जवाब: एक खोखले तने में 👇',600,1180,44,(lt-b)/.3,'#FFD43B','#111',-.02);
}
function S5(lt,t){valley2D();const T=k=>P[k]-P[19];numSticker('1',880,330,(lt-.1)/.3);
  trunk(x,110,1360,760,78);
  // aerial roots hanging
  x.save();x.strokeStyle='#7a5a3e';x.lineWidth=6;for(let i=0;i<6;i++){const sx=150+i*22,len=200+i*30+Math.sin(t*2+i)*8;x.beginPath();x.moveTo(sx,640);x.quadraticCurveTo(sx+20,640+len/2,sx+10,640+len);x.stroke()}x.restore();
  if(lt>T(20))chip('🌿 रबर के पेड़ की हवाई जड़ें',560,520,42,(lt-T(20))/.3,'#fff','#111',-.02);
  // areca hollow trunk + bamboo scaffold across river
  const ap=eio(cl((lt-T(22))/.8));if(ap>0){x.save();x.translate(170,1000);x.fillStyle='#b89a6a';x.fillRect(0,-30,800*ap,60);x.fillStyle='#5a4330';x.fillRect(0,-12,800*ap,24);x.restore();
    x.save();x.strokeStyle='#c9b25a';x.lineWidth=12;for(let i=0;i<5;i++){const bx=260+i*160;if(bx-170<800*ap){x.beginPath();x.moveTo(bx,1000);x.lineTo(bx-40,1250);x.moveTo(bx,1000);x.lineTo(bx+40,1250);x.stroke()}}x.restore();
    chip('🪵 सुपारी का खोखला तना',560,1290,42,(lt-T(22))/.3,'#b89a6a','#fff',.02);chip('🎋 बाँस का सहारा',780,880,40,(lt-T(22)-.6)/.3,'#c9b25a','#111',-.03)}
  // root growing through the tube
  const gp=eio(cl((lt-T(23)+.6)/1.4));if(gp>0){x.save();x.strokeStyle='#7a5a3e';x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(170,1000);x.lineTo(170+800*gp,1000+Math.sin(gp*8)*3);x.stroke();x.restore();if(gp>.95)chip('➡️ नदी के पार!',800,1100,46,(lt-T(23)-.6)/.3,'#7fe08a','#111',.03)}
  const dp=back((lt-T(21))/.4);if(dp>0){x.save();x.translate(330,1340);x.scale(.62*dp,.62*dp);x.drawImage(IMG.dada,-210,-640);x.restore();chip('खासी + जयंतिया लोग',330,860,40,(lt-T(21))/.3,'#111','#fff',.03)}
  tape('राज़: हवाई जड़ें!',470,215,70,cl(lt/.3),{seed:31});
}
function S6(lt,t){valley2D();const T=k=>P[k]-P[24];numSticker('2',880,330,(lt-.1)/.3);tape('जड़ें आपस में जुड़ती हैं',470,215,62,cl(lt/.3),{seed:41});
  trunk(x,90,1360,700,70);trunk(x,990,1360,660,66);const th=.2+.8*eio(cl(lt/3.5));roots(x,140,940,800,90,1,th,7);
  // fusion points
  if(lt>T(25)){for(let i=0;i<7;i++){const f=(i+1)/8,xx=140+800*f,yy=800+90*4*f*(1-f);const p=back((lt-T(25)-i*.12)/.3);if(p>0){x.save();x.translate(xx,yy);x.scale(p,p);x.strokeStyle='#E23B3B';x.lineWidth=5;x.beginPath();x.arc(0,0,22,0,6.28);x.stroke();x.restore()}}}
  chip('🔗 जड़ें मोटी होकर जुड़ीं',540,520,46,(lt-.4)/.3,'#fff','#111',-.02);if(lt>T(26))chip('🕸️ मज़बूत जाल!',540,1290,58,(lt-T(26))/.3,'#FFD43B','#111',.03);
}
function S7(lt,t){const T=k=>P[k]-P[27];numSticker('3',880,330,(lt-.1)/.3);
  x.fillStyle='#8aa9a8';x.fillRect(0,0,W,H);rain(t,90,.6);
  x.fillStyle='#4f8fa5';x.fillRect(0,1150,W,200);x.fillStyle='#4f7a3f';x.fillRect(0,1340,W,600);x.fillStyle='#fff';x.fillRect(536,500,8,1400);
  // left: wooden plank rotting
  const rot=cl((lt-T(28)+.2)/1.2);x.save();x.translate(270,1000);x.rotate(rot*.25);x.fillStyle=`rgb(${160-90*rot},${120-80*rot},${80-50*rot})`;x.fillRect(-220,-20,440*(1-rot*.15),40);if(rot>.6){x.fillRect(240-220,10,120,40)}x.restore();
  for(let i=0;i<3;i++){x.fillStyle='#6d5238';x.fillRect(80+i*190,1020,16,200)}
  chip('🪵 लकड़ी सड़ जाती है',270,880,40,(lt-T(28))/.3,'#6b4a2a','#fff',-.03);
  // right: living roots growing thicker
  roots(x,600,1040,980,60,1,.2+.8*eio(cl((lt-T(29))/2)),9);
  chip('🌳 ज़िंदा पुल बढ़ता है',810,880,40,(lt-T(29))/.3,'#4f8f55','#fff',.03);
  tape('दुनिया की सबसे गीली जगहों में 🌧️',470,215,54,cl(lt/.3),{seed:51});
}
function S8(lt,t){valley2D();const k=eio(lt/2.8);x.save();x.translate(540,900);x.scale(1+.05*k,1+.05*k);x.translate(-540,-900);
  trunk(x,90,1360,760,74);trunk(x,990,1360,700,70);roots(x,140,940,900,70,1,1,11);const up=eio(cl((lt-.3)/.8));roots(x,140,940,620,80,up,1,13);x.restore();
  tape('नोंगरियाट: दो मंज़िला पुल!',470,250,62,cl((lt-(P[32]-P[31]))/.3),{seed:55});chip('1️⃣',1000,900,44,(lt-.2)/.3,'#fff','#111',0);chip('2️⃣',1000,620,44,(lt-.9)/.3,'#FFD43B','#111',0);rain(t,30,.3);
}
const OAT=P[33]-.1,OC={c:P[34]-OAT,n:P[35]-OAT,s:P[36]-OAT-.3,e:P[38]-OAT,cmt:'मेघालय'};
function S9(lt,t){outroCTA(lt,t,f=>{d3f(99,t,{el:.06,dist:.92-.04*eo(lt/1.2),az:-.08+.07*Math.sin(lt*.3),ly:.2},{});mist(t)},OC)}
const SCN=[{at:0,f:S1},{at:P[3]-.1,f:S2,tr:'slide',d:.4},{at:P[8]-.1,f:S3,tr:'iris',d:.6},{at:P[12]-.1,f:S4,tr:'page'},
  {at:P[19]-.1,f:S5,tr:'tear',d:.6},{at:P[24]-.1,f:S6,tr:'blinds',d:.6},{at:P[27]-.1,f:S7,tr:'flash',d:.3},{at:P[31]-.1,f:S8,tr:'slide',d:.4},{at:P[33]-.1,f:S9,tr:'flash',d:.4}];
function events(){
  ev(.02,'boom',.3);ev(.05,'tape');ev(.1,'wave',.25);ev(P[1],'stamp',.5);ev(P[2],'sparkle');
  ev(P[3]-.3,'whoosh',.5);for(let i=0;i<12;i++)ev(P[3]+.3+i*.25,'tick',.35);ev(P[4],'tape');ev(P[6],'slap');ev(P[7],'pop');
  ev(P[8]-.5,'whoosh',.6);buildEv('valley',P[8]-.1-1.0/1.3,1/1.3);ev(P[8]+.1,'slap');ev(P[9],'tape');ev(P[9]+.05,'sparkle');ev(P[11],'stamp',.5);
  ev(P[12]-.6,'page');ev(P[12],'tape');[.4,.6,.8].forEach(d=>ev(P[12]+d,'pop'));ev(P[12]+.35,'flap',.6);ev(P[16]-.35,'click');ev(P[16],'bell');ev(P[17]-.9,'riser');ev(P[17],'slap');
  ev(P[19]-.6,'rip');ev(P[19],'tape');ev(P[19],'boom',.4);ev(P[20],'slap');ev(P[21],'pop');ev(P[22],'slap');ev(P[22]+.6,'slap');ev(P[23]-.6,'riser');ev(P[23]+.8,'sparkle');
  ev(P[24]-.6,'flip');ev(P[24],'tape');ev(P[24]+.4,'slap');for(let i=0;i<7;i++)ev(P[25]+i*.12,'pop',.4);ev(P[26],'slap');
  ev(P[27]-.3,'whoosh',.5);ev(P[27],'tape');ev(P[27]+.1,'wave',.4);ev(P[28],'stone',.5);ev(P[29],'slap');
  ev(P[31]-.4,'whoosh',.5);ev(P[31]+.3,'pop');ev(P[31]+1,'pop');ev(P[32],'tape');ev(P[32]+.1,'sparkle');
  outroEv(OAT,OC);
}
