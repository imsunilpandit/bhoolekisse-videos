// Great Rann of Kutch — recipe "white salt + full moon": bright white / ice-blue minimal world, sea-flood time-lapse overlay,
// sun-dry evaporation cross-section with sparkles, macro salt crystal, ancient-sea map morph, full-moon finale. Tide-wipe + sparkle transitions.
// Characters: salt farmer (generic), camel + rider, folk musician, flamingo family. No border/political details.
const ASSETS=[];SETN='rann';
const RAAZ=P[19],OUTRO=P[37];const R=k=>P[k];
KEYW=['रेगिस्तान','समंदर','बारिश','खारा','सर्दी','बर्फ़','सफ़ेद','गुजरात','कच्छ','रण!','उत्सव','क्यों','रसोई','नमक!','मानसून','अरब','सागर','अक्टूबर','धूप','परत।','हज़ारों','उथला','हलचल','बंद','फ़्लेमिंगो,','घोंसले','रण"','सब्सक्राइब'];
WAVECOLS=['#2f6f9f','#5aa0c8','#a8d8ea','#ffffff'];
let IMG={};const GB=1330;
function pp(g,path,fill,rim=5,rimCol='#ffffff'){g.save();g.lineJoin='round';path(g);g.lineWidth=rim*2;g.strokeStyle=rimCol;g.stroke();path(g);g.fillStyle=fill;g.fill();path(g);g.lineWidth=2;g.strokeStyle='rgba(30,40,60,.3)';g.stroke();g.restore()}
function flamingo(g,cx,cy,s,o={}){g.save();g.translate(cx,cy);g.scale(s*(o.dir||1),s);const pk=o.chick?'#d9d4cc':'#f48fb1',dk=o.chick?'#b8b0a6':'#e0607e';
  pp(g,gg=>{gg.beginPath();gg.rect(-6,-170,8,170)},'#e0607e',2);if(!o.oneleg)pp(g,gg=>{gg.beginPath();gg.rect(14,-170,8,170)},'#e0607e',2);else pp(g,gg=>{gg.beginPath();gg.moveTo(14,-170);gg.lineTo(40,-120);gg.lineTo(14,-90);gg.lineTo(8,-96);gg.lineTo(30,-122);gg.lineTo(8,-164);gg.closePath()},'#e0607e',2);
  pp(g,gg=>{gg.beginPath();gg.ellipse(0,-200,70,40,-.15,0,6.28)},pk,4);pp(g,gg=>{gg.beginPath();gg.ellipse(-20,-205,46,22,-.2,0,6.28)},dk,3);
  if(!o.chick){g.save();g.lineCap='round';g.strokeStyle='#ffffff';g.lineWidth=26;const bend=o.neck||0;g.beginPath();g.moveTo(50,-220);g.bezierCurveTo(110,-260,20,-330+bend,70,-380+bend);g.stroke();g.strokeStyle=pk;g.lineWidth=16;g.stroke();g.restore();
    const hx=70,hy=-385+(o.neck||0);pp(g,gg=>{gg.beginPath();gg.arc(hx,hy,18,0,6.28)},pk,3);pp(g,gg=>{gg.beginPath();gg.moveTo(hx+12,hy-6);gg.quadraticCurveTo(hx+46,hy,hx+40,hy+26);gg.lineTo(hx+30,hy+20);gg.quadraticCurveTo(hx+30,hy+6,hx+10,hy+8);gg.closePath()},'#fbf4e4',2);g.fillStyle='#222';g.beginPath();g.moveTo(hx+34,hy+12);g.lineTo(hx+40,hy+26);g.lineTo(hx+30,hy+20);g.closePath();g.fill();
    g.fillStyle='#fff';g.beginPath();g.arc(hx+4,hy-4,5,0,6.28);g.fill();g.fillStyle='#14223a';g.beginPath();g.arc(hx+5,hy-4,2.6,0,6.28);g.fill()}
  else{pp(g,gg=>{gg.beginPath();gg.arc(56,-232,22,0,6.28)},pk,3);g.fillStyle='#14223a';g.beginPath();g.arc(62,-236,3,0,6.28);g.fill();g.fillStyle='#555';g.beginPath();g.moveTo(74,-234);g.lineTo(90,-228);g.lineTo(74,-224);g.closePath();g.fill()}
  g.restore()}
function camelArt(){const [c,g]=mk(620,700);const tan='#c9955a';
  [[180],[230],[400],[450]].forEach(([lx])=>pp(g,gg=>{gg.beginPath();rrG(gg,lx,430,30,250,12)},tan,4));
  pp(g,gg=>{gg.beginPath();gg.moveTo(140,440);gg.quadraticCurveTo(150,330,240,320);gg.quadraticCurveTo(300,230,360,320);gg.quadraticCurveTo(470,320,490,440);gg.quadraticCurveTo(330,480,140,440);gg.closePath()},tan,6);
  pp(g,gg=>{gg.beginPath();gg.moveTo(470,380);gg.quadraticCurveTo(540,330,530,230);gg.lineTo(560,200);gg.lineTo(610,220);gg.lineTo(600,250);gg.lineTo(565,250);gg.quadraticCurveTo(570,360,490,430);gg.closePath()},tan,5);
  g.fillStyle='#14223a';g.beginPath();g.arc(572,218,5,0,6.28);g.fill();g.strokeStyle='#7a5a3a';g.lineWidth=3;g.beginPath();g.moveTo(600,240);g.lineTo(590,244);g.stroke();
  pp(g,gg=>{gg.beginPath();gg.moveTo(200,330);gg.lineTo(420,330);gg.lineTo(440,420);gg.lineTo(190,420);gg.closePath()},'#c0392b',4,'#fffbea');g.fillStyle='#f2c14e';for(let i=0;i<8;i++){g.beginPath();g.arc(210+i*30,412,7,0,6.28);g.fill()}g.fillStyle='#2e7f9b';g.fillRect(200,350,230,14);
  const rider=person({skin:'#b9784a',top:'#fdf6e8',dhoti:'#fdf6e8',sash:'#d6402e',crown:'pagdi',crownCol:'#d6402e',moustache:true,eyes:'happy',armR:'up',anklet:false,
    front:gg=>{gg.save();gg.strokeStyle='#7a2e2e';gg.lineWidth=5;gg.lineCap='round';gg.beginPath();gg.arc(210,228,11,.4,2.74);gg.stroke();gg.restore()}});
  g.drawImage(rider,0,0,420,470,195,40,258,289);pp(g,gg=>{gg.beginPath();rrG(gg,330,300,26,110,10)},'#b9784a',3);
  return c}
function makeArt(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1150);sk.addColorStop(0,'#7fb8de');sk.addColorStop(.7,'#cfe6f2');sk.addColorStop(1,'#f4f9fc');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    paper(g,gg=>{gg.beginPath();gg.arc(800,330,74,0,6.28)},'#fffdf2',{rim:6,rimCol:'#ffffff'});
    for(let i=0;i<6;i++){g.globalAlpha=.7;paper(g,gg=>{const cx=hash(i*3)*1080,cy=160+hash(i+5)*420;gg.beginPath();gg.ellipse(cx,cy,120,26,0,0,6.28)},'#ffffff',{rim:3});g.globalAlpha=1}
    g.fillStyle='#f7fafc';g.fillRect(0,1150,1080,770);g.strokeStyle='rgba(150,175,195,.55)';g.lineWidth=3;
    for(let r=0;r<16;r++)for(let q=0;q<10;q++){const cx=q*120+(r%2)*60+(hash(r*10+q)-.5)*30,cy=1170+r*50*(1+r*.06);const sz=40+r*4;g.beginPath();for(let k=0;k<6;k++){const a=k/6*6.28+.5;g.lineTo(cx+Math.cos(a)*sz,cy+Math.sin(a)*sz*.35)}g.closePath();g.stroke()}
    speck(g,1500,['#dfe9f0','#ffffff','#c8d8e4'],0,1150,1080,770,2,.6,6);fibre(g,1080,1920,800,.05);IMG.bg=c}
  {const [c,g]=mk(1500,300);g.fillStyle='rgba(200,215,225,.6)';g.fillRect(0,250,1500,50);
    for(let i=0;i<9;i++){const hx=200+i*130+hash(i)*40;paper(g,gg=>{gg.beginPath();gg.rect(hx-30,200,60,60)},'#e8d6b8',{rim:3,inner:g2=>{g2.fillStyle='#b5602f';g2.fillRect(hx-30,232,60,6)}});paper(g,gg=>{gg.beginPath();gg.moveTo(hx-40,202);gg.lineTo(hx,150);gg.lineTo(hx+40,202);gg.closePath()},'#b8893e',{rim:3})}IMG.far=c}
  IMG.camel=camelArt();
  IMG.farmer=person({skin:'#a8704a',top:'#fdf6e8',dhoti:'#fdf6e8',sash:'#2e7f9b',crown:'turban',crownCol:'#f4efe4',moustache:true,eyes:'happy',armR:'up',anklet:false,
    itemR:(g,x,y)=>{pp(g,gg=>{gg.beginPath();gg.rect(x-5,y-20,10,330)},'#8a6a4a',2);pp(g,gg=>{gg.beginPath();gg.rect(x-60,y+300,120,16)},'#8a6a4a',2)},
    front:g=>{g.save();g.strokeStyle='#7a2e2e';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(210,228,11,.4,2.74);g.stroke();g.restore()}});
  IMG.music=person({skin:'#b9784a',top:'#d6402e',topInner:g2=>{g2.fillStyle='#f2c14e';for(let i=0;i<6;i++){g2.beginPath();g2.arc(150+i*24,330,6,0,6.28);g2.fill()}},dhoti:'#fdf6e8',sash:'#f2c14e',crown:'pagdi',crownCol:'#f2c14e',moustache:true,eyes:'happy',armR:'up',armL:'up',anklet:false,
    itemR:(g,x,y)=>{pp(g,gg=>{gg.beginPath();gg.ellipse(x-70,y+120,60,40,0,0,6.28)},'#8a5a2b',3);g.fillStyle='#e8d6b8';g.beginPath();g.ellipse(x-70,y+120,44,28,0,0,6.28);g.fill()},
    front:g=>{g.save();g.strokeStyle='#7a2e2e';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(210,228,11,.4,2.74);g.stroke();g.restore()}});
  {const [c,g]=mk(520,460);flamingo(g,180,440,1,{});flamingo(g,370,440,.95,{dir:-1,oneleg:1,neck:20});IMG.fl=c}
  {const [c,g]=mk(1500,180);for(let i=0;i<30;i++){g.globalAlpha=1;pp(g,gg=>{gg.beginPath();gg.ellipse(i*52+hash(i)*20,120+hash(i+3)*30,46,16,0,0,6.28)},'#ffffff',3,'#dfe9f0')}IMG.crust=c}
}
function setup(){makeArt();D3.addSet('rann',{bg:IMG.bg,floorY:1480,groundBy:GB,layers:[
  {k:'far',img:IMG.far,w:1500,x:540,by:1170,z:-2.6,cols:6,t0:0,snap:false},
  {k:'camel',img:IMG.camel,mode:'card',w:430,x:330,by:GB,z:-.4,anim:'pop',t0:.4},
  {k:'farmer',img:IMG.farmer,mode:'card',w:230,x:800,by:GB,z:.2,anim:'pop',t0:.6},
  {k:'music',img:IMG.music,mode:'card',w:240,x:620,by:GB,z:1.0,anim:'pop',t0:.8},
  {k:'fl',img:IMG.fl,mode:'card',w:330,x:820,by:GB,z:1.5,anim:'pop',t0:1.0},
  {k:'crust',img:IMG.crust,w:1400,x:540,by:GB+190,z:3.3,cols:6,t0:.5,snap:false}]});}
// ---------- helpers ----------
function water(level,t,a=.85){if(level<=0)return;const y0=H-level;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,y0,0,H);g.addColorStop(0,'#5aa0c8');g.addColorStop(1,'#2f6f9f');x.fillStyle=g;x.beginPath();x.moveTo(0,H);for(let i=0;i<=30;i++)x.lineTo(i/30*W,y0+Math.sin(i*.8+t*3)*14);x.lineTo(W,H);x.closePath();x.fill();
  x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=5;x.beginPath();for(let i=0;i<=30;i++)x.lineTo(i/30*W,y0+Math.sin(i*.8+t*3)*14);x.stroke();x.restore()}
function rain(t,a){if(a<=0)return;x.save();x.globalAlpha=a;x.strokeStyle='rgba(60,110,160,.6)';x.lineWidth=3;for(let i=0;i<70;i++){const px=(hash(i)*W+t*60)%W,py=(hash(i+3)*H+t*900)%H;x.beginPath();x.moveTo(px,py);x.lineTo(px-8,py+36);x.stroke()}x.restore()}
function glitter(t,a,y0=1150){if(a<=0)return;x.save();for(let i=0;i<40;i++){const tw=.5+.5*Math.sin(t*6+i*2.1);x.globalAlpha=a*tw;x.fillStyle='#ffffff';const px=hash(i)*W,py=y0+hash(i+7)*(H-y0-300),s=4+6*tw;x.beginPath();x.moveTo(px,py-s);x.lineTo(px+s*.3,py);x.lineTo(px,py+s);x.lineTo(px-s*.3,py);x.closePath();x.fill();x.beginPath();x.moveTo(px-s,py);x.lineTo(px,py+s*.3);x.lineTo(px+s,py);x.lineTo(px,py-s*.3);x.closePath();x.fill()}x.restore()}
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#1d3a5a';x.fillText(txt,9,9);x.lineJoin='round';x.strokeStyle='#1d3a5a';x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
function fig(im,cx,feet,w,l,o={}){if(l<=0)return;const p=back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet+(o.bob?Math.sin((o.t||0)*o.bob)*6:0));x.scale(p*(o.flip?-1:1),p);x.globalAlpha=cl(l/.1);
  x.fillStyle='rgba(60,80,100,.25)';x.beginPath();x.ellipse(0,0,w*.42,w*.07,0,0,6.28);x.fill();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=16;x.shadowOffsetY=8;x.drawImage(im,-w/2,-h,w,h);x.restore()}
function crystal(cx,cy,s,t){x.save();x.translate(cx,cy);x.scale(s,s);const a=t*.6;const P3=(px,py,pz)=>{const X=px*Math.cos(a)-pz*Math.sin(a),Z=px*Math.sin(a)+pz*Math.cos(a);const Y=py*Math.cos(.5)-Z*Math.sin(.5);return [X,Y,Z*Math.cos(.5)+py*Math.sin(.5)]};
  const v=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(p=>P3(...p.map(q=>q*100)));const faces=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];
  faces.map(f=>({f,z:f.reduce((s2,i)=>s2+v[i][2],0)})).sort((a2,b)=>a2.z-b.z).forEach(({f},i)=>{x.fillStyle=['#e6f2fa','#ffffff','#cfe3f0','#f2f8fc','#dbeaf4','#eef6fb'][i];x.strokeStyle='#8fb4cc';x.lineWidth=4;x.beginPath();f.forEach((k,j)=>j?x.lineTo(v[k][0],v[k][1]):x.moveTo(v[k][0],v[k][1]));x.closePath();x.fill();x.stroke()});x.restore()}
// ---------- scenes ----------
function S1(lt,t){SETN='rann';const k=eio(lt/4.4);const fl=eio(cl((lt-R(2)+.2)/1.2));d3f(99,t,{el:.06,dist:.92-.08*k,az:-.1+.12*k,ly:.25},{over:{music:{hide:1},fl:{hide:1},camel:{hide:fl>.2},farmer:{hide:fl>.2}}});
  glitter(t,1-fl);water(fl*820,t,.8);
  tape('सफ़ेद रेगिस्तान 🤍',480,250,80,cl(lt/.25+.6),{seed:3,fill:'#ffffff'});
  if(lt>R(2)-.1)slam('= समंदर! 🌊',540,560,104,lt-R(2)+.1,'#5aa0c8');
}
function S2(lt,t){SETN='rann';const T=k=>R(k)-R(3);const k=eio(lt/4.9);const dry=eio(cl((lt-T(5)+.2)/2.0));
  d3f(99,t,{el:.08,dist:.84-.06*k,az:.12-.15*k,ly:.15},{over:{music:{hide:1},fl:{hide:1},camel:{hide:dry<.8,l:(dry-.8)*8},farmer:{hide:dry<.85,l:(dry-.85)*8}}});
  water(820*(1-dry),t,.8);rain(t,(1-dry)*cl(lt/.3));glitter(t,dry);
  chip('🌧️ जून – सितंबर',300,420,48,(lt+.1)/.3,'#2f6f9f','#fff',-.04);chip('खारा पानी',760,520,46,(lt-T(4))/.3,'#fff','#2f6f9f',.03);
  if(lt>T(5)-.1)chip('❄️ सर्दी',780,420,50,(lt-T(5)+.1)/.3,'#ffffff','#1d3a5a',.04);
  tape(dry<.5?'बारिश में...':'सर्दी में...',480,250,72,cl(lt/.25),{seed:5,fill:dry<.5?'#a8d8ea':'#fff'});
  if(lt>T(7))slam('बर्फ़ जैसा सफ़ेद!',540,700,90,lt-T(7),'#ffffff');
}
function S3(lt,t){SETN='rann';const T=k=>R(k)-R(8);const bl=1.0+lt*1.3,k=eio(lt/5);d3f(bl,t,{el:.1-.05*k,dist:1.05-.1*k,az:.14-.2*k,ly:.4},{over:{fl:{hide:1},music:{l:lt-T(10)+.2}}});glitter(t,.8);
  chip('📍 गुजरात',480,410,50,(lt-.1)/.3,'#fff','#111',.03);
  tape('कच्छ का महान रण',480,250,84,cl((lt-T(9))/.3),{seed:11,fill:'#ffffff'});
  if(lt>T(11)-.1){chip('🎪 रण उत्सव: नवंबर – फ़रवरी',480,520,44,(lt-T(11)+.1)/.3,'#d6402e','#fff',-.03);const [mx,my]=D3.project('rann','music',1.0);for(let i=0;i<3;i++){const ph=((t*.8+i/3)%1);x.save();x.globalAlpha=1-ph;x.font=F(800,40);x.fillStyle='#d6402e';x.textAlign='center';x.fillText('♪',mx+40+ph*60,my-40-ph*90);x.restore()}}
}
function S4(lt,t){const T=k=>R(k)-R(12);dots('#7fb8de','#f4f9fc');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#cfe6f2');g.addColorStop(.55,'#f4f9fc');g.addColorStop(1,'#e6eef4');x.fillStyle=g;x.fillRect(x0,y0,w,h);x.drawImage(IMG.camel,x0+20,y0+h-500,w-40,(w-40)*700/620);glitter(t,1,y0+h*.6)},330,880,54,560);
  tape('ये रेगिस्तान सफ़ेद क्यों? 🤔',480,215,58,cl(lt/.3),{seed:21});
  qmarks(lt,[[700,470,.2],[960,560,-.25],[975,800,.1]]);
  fig(IMG.farmer,830,1210,230,lt-.35,{bob:2.6,t});
  tape('कमेंट में लिखो! ✍️',480,1300,54,cl((lt-T(13))/.3),{fill:'#fff',seed:23,rot:.03});
  const a=T(14)-.35,b=T(17);if(lt>a&&lt<b+.2)subCTA(lt-a,470,1180);
  chip('जवाब: आपकी रसोई में 🧂',480,1180,46,(lt-b-.3)/.3,'#FFD43B','#111',-.02);
}
function kutchMap(t,sea,white,tilt=0){x.fillStyle='#5aa0c8';x.fillRect(0,0,W,H);x.save();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=3;for(let j=0;j<12;j++){x.beginPath();for(let i=0;i<=20;i++)x.lineTo(i*60,200+j*110+Math.sin(i+j+t*2)*8);x.stroke()}x.restore();
  const land=(pts,col)=>{x.save();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=14;x.fillStyle=col;x.strokeStyle='#fbf4e4';x.lineWidth=7;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.stroke();x.fill();x.restore()};
  land([[300,180],[1080,180],[1080,1500],[760,1450],[700,1200],[560,1150],[420,1240],[300,1100],[380,900],[340,700]],'#d9c48a');
  // rann basin
  const rp=[[380,560],[880,500],[980,700],[900,860],[560,900],[420,820]];x.save();x.beginPath();rp.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fillStyle='#e8dcc0';x.fill();
  if(sea>0){x.globalAlpha=sea;x.fillStyle='#5aa0c8';x.fill()}x.globalAlpha=white;x.fillStyle='#ffffff';x.fill();x.restore();
  land([[420,960],[780,940],[820,1060],[600,1110],[440,1060]],'#cdb57a');chip('कच्छ',620,1020,38,1,'#fff','#111',0);
  chip('अरब सागर',200,1300,40,1,'#1d3a5a','#fff',0)}
function S5(lt,t){const T=k=>R(k)-R(19);
  if(lt<T(21)-.1){x.fillStyle='#eef6fb';x.fillRect(0,0,W,H);dots('rgba(90,160,200,.25)','#eef6fb');crystal(540,820,1.6*back((lt+.1)/.4),t);glitter(t,1,300);
    slam('नमक! 🧂',540,420,140,lt-T(20)+.15,'#ffffff');chip('NaCl',540,1180,52,(lt-T(20)-.3)/.3,'#1d3a5a','#fff',.03)}
  else{const s=lt-T(21)+.1;const flood=eio(cl((lt-T(22))/1.8));kutchMap(t,flood,0);
    tape('🌧️ मानसून में...',480,250,66,cl(s/.25),{seed:31,fill:'#fff'});
    if(lt>T(22)){arrowL(160,1180,470,800,(lt-T(22))/.6,'#ffffff',16);chip('अरब सागर का पानी →',540,1290,44,(lt-T(22)-.2)/.3,'#2f6f9f','#fff',-.03)}}
}
function S6(lt,t){const T=k=>R(k)-R(24);const k=cl(lt/4.6);x.fillStyle='#cfe6f2';x.fillRect(0,0,W,H);
  sunPaper(820,330,90,t);
  const wl=260*(1-eio(cl((lt-.3)/(T(26)))));const gy=1150;
  x.fillStyle='#b89a6a';x.fillRect(60,gy,960,180);x.fillStyle='#a8875a';x.fillRect(60,gy+120,960,60);
  const salt=Math.min(40,6+40*eio(cl((lt-T(25))/2.2)));x.fillStyle='#ffffff';x.fillRect(60,gy-salt,960,salt);glitter(t,cl((lt-T(26))/.5),gy-60);
  if(wl>2){x.save();x.globalAlpha=.85;x.fillStyle='#5aa0c8';x.fillRect(60,gy-salt-wl,960,wl);x.restore()}
  x.save();x.strokeStyle='#fbf4e4';x.lineWidth=8;x.strokeRect(60,gy-320,960,500);x.restore();
  if(lt>T(25)-.2){for(let i=0;i<6;i++){const ph=((t*.6+i/6)%1);x.save();x.globalAlpha=(1-ph)*.9;x.strokeStyle='#ffffff';x.lineWidth=6;x.setLineDash([12,10]);const ax=180+i*140;x.beginPath();x.moveTo(ax,gy-salt-wl-10);x.quadraticCurveTo(ax+20,gy-200-ph*200,ax,gy-260-ph*300);x.stroke();x.restore()}chip('💨 भाप बनकर उड़ा',300,700,44,(lt-T(25))/.3,'#fff','#2f6f9f',-.03)}
  chip('📅 अक्टूबर',300,470,50,(lt+.1)/.3,'#2f6f9f','#fff',-.04);
  if(lt>T(27)-.1){chip('नमक की सफ़ेद परत ✓',540,1000,52,(lt-T(27)+.1)/.3,'#ffffff','#1d3a5a',.03);fig(IMG.farmer,870,1300,200,lt-T(27)+.2,{bob:2.4,t})}
  tape('पानी गया, नमक रहा',480,250,66,cl(lt/.25),{seed:41,fill:'#fff'});
}
function sunPaper(cx,cy,r,t){x.save();x.translate(cx,cy);x.rotate(t*.3);for(let k=0;k<12;k++){x.rotate(6.28/12);x.fillStyle=k%2?'#ffb703':'#ffd23f';x.beginPath();x.moveTo(-r*.2,-r*.9);x.lineTo(0,-r*1.5);x.lineTo(r*.2,-r*.9);x.closePath();x.fill()}x.fillStyle='#fff3b0';x.beginPath();x.arc(0,0,r,0,6.28);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.arc(0,0,r*.8,0,6.28);x.fill();x.restore()}
function S7(lt,t){const T=k=>R(k)-R(28);const up=eio(cl((lt-T(31))/1.6));const sh=lt>T(31)&&lt<T(31)+1.2?(Math.sin(t*50)*8):0;x.save();x.translate(sh,0);
  kutchMap(t,1-up,up*.95);x.restore();
  tape('हज़ारों साल पहले...',480,250,66,cl(lt/.25),{seed:51,fill:'#fff'});
  if(lt>T(30)-.1&&up<.5)chip('समंदर का उथला हिस्सा',650,450,46,(lt-T(30)+.1)/.3,'#2f6f9f','#fff',.03);
  if(lt>T(31)){for(let i=0;i<3;i++)arrowL(480+i*180,1000,480+i*180,800,(lt-T(31)-i*.1)/.4,'#8a5a2b',14);chip('⚡ धरती में हलचल',540,1290,46,(lt-T(31))/.3,'#8a5a2b','#fff',-.03)}
  if(lt>T(33)-.1){chip('✗ रास्ता बंद',300,1130,46,(lt-T(33)+.1)/.3,'#E23B3B','#fff',0);glitter(t,up,500)}
}
function S8(lt,t){SETN='rann';const T=k=>R(k)-R(34);x.fillStyle='#f4f9fc';x.fillRect(0,0,W,H);const g=x.createLinearGradient(0,0,0,1000);g.addColorStop(0,'#ffc7b0');g.addColorStop(1,'#fff4ee');x.fillStyle=g;x.fillRect(0,0,W,1000);
  x.fillStyle='#e8eef2';x.fillRect(0,1000,W,600);
  const mounds=[[200,1250],[460,1180],[720,1260],[940,1170],[330,1120],[820,1080]];
  mounds.forEach(([mx,my],i)=>{const l=lt-.1-i*.12;if(l<=0)return;x.save();x.translate(mx,my);x.scale(back(l/.3),back(l/.3));x.fillStyle='#b8a07a';x.beginPath();x.moveTo(-60,0);x.quadraticCurveTo(0,-50,60,0);x.closePath();x.fill();x.restore();
    if(lt>T(35)-.2+i*.15){const fl=back((lt-T(35)+.2-i*.15)/.35);x.save();x.translate(mx,my-30);x.scale(fl*.8,fl*.8);flamingo(x,0,0,1,{dir:i%2?-1:1,oneleg:i===2,neck:Math.sin(t*2+i)*10});x.restore()}
    if(lt>T(36)&&i<3){const cp=back((lt-T(36)-i*.2)/.3);x.save();x.translate(mx+50,my+10);x.scale(cp*.45,cp*.45);flamingo(x,0,0,1,{chick:1});x.restore()}});
  tape('और इसी खारी ज़मीन पर...',480,250,60,cl(lt/.25),{seed:61,fill:'#fff'});
  if(lt>T(35))chip('🦩 फ़्लेमिंगो सिटी',480,410,54,(lt-T(35))/.3,'#f48fb1','#fff',-.03);
  if(lt>T(36))chip('घोंसले + बच्चे 🐣',760,560,46,(lt-T(36))/.3,'#fff','#111',.03);
}
const OAT=P[37]-.1,OC={c:P[38]-OAT,n:P[39]-OAT,s:P[40]-OAT-.3,e:P[42]-OAT,cmt:'सफ़ेद रण 🤍'};
function S9(lt,t){SETN='rann';outroCTA(lt,t,f=>{d3f(99,t,{el:.06,dist:.92,az:-.08+.05*Math.sin(lt*.3),ly:.3},{over:{music:{hide:1},fl:{hide:1},farmer:{hide:1},camel:{dx:4.3}},fold:f});glitter(t,.9);
    const p=back((lt-.2)/.5);if(p>0){x.save();x.translate(850,1760);x.scale(.8*p,.8*p);x.fillStyle='rgba(60,80,100,.25)';x.beginPath();x.ellipse(0,0,150,20,0,0,6.28);x.fill();flamingo(x,-60,0,1,{neck:Math.sin(lt*2)*10});flamingo(x,90,0,.95,{dir:-1,oneleg:1});x.restore()}},OC)}
const SCN=[{at:0,f:S1},{at:P[3]-.1,f:S2,tr:'cut',d:0},{at:P[8]-.1,f:S3,tr:'wave',d:.6},{at:P[12]-.1,f:S4,tr:'slide',d:.5},
  {at:P[19]-.1,f:S5,tr:'flash',d:.35},{at:P[24]-.1,f:S6,tr:'wave',d:.6},{at:P[28]-.1,f:S7,tr:'iris',d:.5},{at:P[34]-.1,f:S8,tr:'blinds',d:.5},{at:P[37]-.1,f:S9,tr:'wave',d:.6}];
function events(){
  ev(.02,'boom',.25);ev(.05,'tape');ev(.3,'sparkle',.4);ev(P[2]-.2,'wave',.6);ev(P[2]+.1,'splash',.5);ev(P[2]+.2,'stamp',.5);
  ev(P[3]-.1,'whoosh',.4);ev(P[3],'tape');ev(P[3]+.2,'rumble',.3);ev(P[4],'slap');ev(P[5],'slap');ev(P[5]+.4,'sparkle',.6);ev(P[7],'stamp',.6);ev(P[7]+.1,'sparkle',.5);
  ev(P[8]-.5,'wave',.5);buildEv('rann',P[8]-.1-1.0/1.3,1/1.3);ev(P[8],'slap');ev(P[9],'tape');ev(P[9],'boom',.3);ev(P[11],'slap');ev(P[11]+.2,'pop');
  ev(P[12]-.5,'whoosh',.4);ev(P[12],'tape');[.4,.6,.8].forEach(d=>ev(P[12]+d,'pop'));ev(P[13],'tape');ev(P[14]-.35,'click');ev(P[14],'bell');ev(P[17]-.9,'riser');ev(P[17]+.3,'slap');
  ev(P[19]-.3,'whoosh',.4);ev(P[20]-.15,'stamp',.7);ev(P[20],'sparkle',.6);ev(P[21],'page');ev(P[22],'wave',.6);ev(P[22]+.2,'slap');
  ev(P[24]-.5,'wave',.4);ev(P[24],'tape');ev(P[24]+.1,'slap');ev(P[25],'swell',.4);ev(P[25]+.1,'slap');ev(P[27],'sparkle',.6);ev(P[27]+.1,'slap');
  ev(P[28]-.4,'whoosh',.4);ev(P[28],'tape');ev(P[30],'slap');ev(P[31],'rumble',.5);ev(P[31]+.1,'slap');ev(P[33],'stamp',.6);ev(P[33]+.2,'sparkle',.5);
  ev(P[34]-.4,'flip');ev(P[34],'tape');for(let i=0;i<6;i++)ev(P[34]+.1+i*.12,'pop',.3);ev(P[35],'slap');ev(P[35]+.1,'flap',.5);ev(P[36],'pop');ev(P[36]+.2,'pop');
  outroEv(OAT,OC);
}
