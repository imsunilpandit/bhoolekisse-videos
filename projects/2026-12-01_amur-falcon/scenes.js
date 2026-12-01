// Amur falcon "Apapang" — recipe "satellite tracker night ocean": deep-teal night sea + moon, glowing GPS trail on a radar map, km/day counters,
// misty Manipur hills at dusk, winged-termite swarm, fat-fuel gauge. Characters: Apapang (tagged male), Alang & Ahu, winged termites, village kid + elder.
const ASSETS=[];SETN='sea';
const RAAZ=P[25],OUTRO=P[44];
KEYW=['बाज़','रुके,','तीन','हज़ार','पेड़,','ज़मीन','दाना','पाँच','साढ़े','अमूर','फ़ॉल्कन','आपापांग!','मणिपुर','सैटेलाइट','टैग','क्यों','कीड़ों','दीमक!','दीमक,','नागालैंड','झुंड','चर्बी','ईंधन','पानी','नामुमकिन।','शिकार','रखवाले','आपापांग"','सब्सक्राइब'];
WAVECOLS=['#0f3d4f','#1f6a7a','#3f9aa3','#7fb8b0'];
let IMG={};const GB=1330;
// ---------- falcon drawing (original papercraft bird) ----------
function pp(g,path,fill,rim=5,rimCol='#fbf4e4'){g.save();g.lineJoin='round';path(g);g.lineWidth=rim*2;g.strokeStyle=rimCol;g.stroke();path(g);g.fillStyle=fill;g.fill();path(g);g.lineWidth=2;g.strokeStyle='rgba(30,30,40,.35)';g.stroke();g.restore()}
function falcon(g,cx,cy,s,ph,o={}){const fem=!!o.fem,body=fem?'#b8a68c':'#5d6573',dark=fem?'#8a7356':'#454b57',wingN=fem?'#a8916f':'#6a7282';
  g.save();g.translate(cx,cy);g.scale(s*(o.dir||1),s);if(o.rot)g.rotate(o.rot);
  const a=o.perch?-.15:Math.sin(ph)*.95;
  const wing=(col,off,k)=>{g.save();g.translate(4+off,-10);g.rotate(-a*k);g.scale(1,o.perch?.35:Math.max(.25,Math.abs(Math.cos(a*.9))));pp(g,gg=>{gg.beginPath();gg.moveTo(18,0);gg.quadraticCurveTo(10,-60,-30,-130);gg.quadraticCurveTo(-40,-120,-46,-100);gg.quadraticCurveTo(-34,-50,-26,0);gg.closePath()},col,4);
    g.strokeStyle='rgba(20,20,30,.25)';g.lineWidth=2;for(let i=1;i<5;i++){g.beginPath();g.moveTo(-24+i*8,-4);g.lineTo(-40+i*4,-100+i*12);g.stroke()}g.restore()};
  if(!o.perch)wing(dark,-6,.8);
  pp(g,gg=>{gg.beginPath();gg.moveTo(-40,-4);gg.lineTo(-118,-18);gg.lineTo(-122,14);gg.lineTo(-40,10);gg.closePath()},dark,4);
  g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-60-i*18,-8);g.lineTo(-60-i*18,10);g.stroke()}
  pp(g,gg=>{gg.beginPath();gg.ellipse(0,0,62,25,0,0,6.28)},body,5);
  if(fem){g.save();g.beginPath();g.ellipse(0,0,62,25,0,0,6.28);g.clip();g.fillStyle='#f4ecdc';g.beginPath();g.ellipse(6,12,50,14,0,0,6.28);g.fill();g.strokeStyle='#6a5236';g.lineWidth=3;for(let i=0;i<8;i++){g.beginPath();g.moveTo(-36+i*10,4);g.lineTo(-40+i*10,20);g.stroke()}g.restore()}
  pp(g,gg=>{gg.beginPath();gg.ellipse(-18,18,18,10,0,0,6.28)},'#d0662e',3);
  if(o.perch){pp(g,gg=>{gg.beginPath();gg.rect(-8,20,7,34);gg.rect(8,20,7,34)},'#f08a2e',2);pp(g,gg=>{gg.beginPath();gg.ellipse(-4,56,12,5,0,0,6.28);gg.ellipse(12,56,12,5,0,0,6.28)},'#f08a2e',2)}
  pp(g,gg=>{gg.beginPath();gg.arc(58,-12,24,0,6.28)},o.perch?dark:dark,5);
  if(fem){g.fillStyle='#f4ecdc';g.beginPath();g.ellipse(62,0,14,9,0,0,6.28);g.fill()}
  pp(g,gg=>{gg.beginPath();gg.moveTo(76,-14);gg.quadraticCurveTo(96,-12,94,0);gg.lineTo(86,-2);gg.quadraticCurveTo(84,2,76,0);gg.closePath()},'#f2a33a',3);
  g.fillStyle='#f08a2e';g.beginPath();g.arc(64,-16,9,0,6.28);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(64,-16,6.5,0,6.28);g.fill();g.fillStyle='#14223a';g.beginPath();g.arc(66,-16,3.6,0,6.28);g.fill();
  g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(67,-17.5,1.3,0,6.28);g.fill();
  if(o.tag){pp(g,gg=>{gg.beginPath();rrG(gg,-14,-36,26,13,4)},'#7d8f9c',2);g.strokeStyle='#c9d3da';g.lineWidth=2.5;g.beginPath();g.moveTo(-10,-34);g.quadraticCurveTo(-40,-50,-64,-44);g.stroke();
    if(((o.t||0)*2|0)%2===0){g.fillStyle='#7fe08a';g.beginPath();g.arc(6,-30,3,0,6.28);g.fill()}}
  if(!o.perch)wing(wingN,4,1);else{pp(g,gg=>{gg.beginPath();gg.moveTo(26,-8);gg.quadraticCurveTo(-10,-22,-70,-8);gg.quadraticCurveTo(-20,10,26,8);gg.closePath()},wingN,4)}
  g.restore()}
function termite(g,cx,cy,s,t,i=0){g.save();g.translate(cx,cy);g.scale(s,s);g.rotate(Math.sin(t*3+i)*.3);
  const wf=.5+.5*Math.sin(t*40+i);g.globalAlpha*=.85;[[-1,0],[1,0]].forEach(([d])=>{g.save();g.scale(d,1);g.rotate(-.4-.25*wf);g.fillStyle='rgba(230,240,250,.75)';g.strokeStyle='rgba(120,130,150,.6)';g.lineWidth=1.5;g.beginPath();g.ellipse(22,-4,26,7,0,0,6.28);g.fill();g.stroke();g.rotate(.5);g.beginPath();g.ellipse(22,4,24,6,0,0,6.28);g.fill();g.stroke();g.restore()});
  g.globalAlpha/=.85;g.fillStyle='#8a5a2b';g.beginPath();g.ellipse(0,10,6,12,0,0,6.28);g.fill();g.fillStyle='#5e3a1a';g.beginPath();g.arc(0,-6,6,0,6.28);g.fill();g.restore()}
// ---------- art ----------
function makeArt(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1120);sk.addColorStop(0,'#0f3346');sk.addColorStop(.7,'#1f5f72');sk.addColorStop(1,'#3f8a90');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    for(let i=0;i<150;i++){g.globalAlpha=.3+.7*hash(i*3);g.fillStyle='#fff6d8';g.beginPath();g.arc(hash(i)*1080,hash(i+9)*1000,1+hash(i+4)*2.2,0,6.28);g.fill()}g.globalAlpha=1;
    const mg=g.createRadialGradient(790,320,40,790,320,260);mg.addColorStop(0,'rgba(255,248,210,.6)');mg.addColorStop(1,'rgba(255,248,210,0)');g.fillStyle=mg;g.fillRect(500,60,580,520);
    paper(g,gg=>{gg.beginPath();gg.arc(790,320,80,0,6.28)},'#fff3c4',{rim:7,rimCol:'#fffbe8',inner:g2=>{g2.fillStyle='rgba(200,180,120,.25)';[[760,300,16],[815,350,11]].forEach(([a,b,r])=>{g2.beginPath();g2.arc(a,b,r,0,6.28);g2.fill()})}});
    const se=g.createLinearGradient(0,1120,0,1920);se.addColorStop(0,'#1d6a78');se.addColorStop(1,'#0e3e4c');g.fillStyle=se;g.fillRect(0,1120,1080,800);
    g.fillStyle='rgba(255,246,200,.35)';for(let i=0;i<30;i++)g.fillRect(700+(hash(i)-.5)*260,1140+i*22,40+hash(i+3)*90,4);fibre(g,1080,1920,1000,.05);IMG.seabg=c}
  const waves=(col,foam,seed,h=260)=>{const [c,g]=mk(1500,h);paper(g,gg=>{gg.beginPath();gg.moveTo(0,h);for(let i=0;i<=30;i++){const px=i*50;gg.lineTo(px,60+Math.sin(i*.9+seed)*26+hash(i+seed)*20)}gg.lineTo(1500,h);gg.closePath()},col,{rim:6,rimCol:foam,inner:g2=>{g2.strokeStyle='rgba(255,255,255,.25)';g2.lineWidth=4;for(let k=0;k<8;k++){const yy=100+k*20;g2.beginPath();for(let i=0;i<=30;i++)g2.lineTo(i*50,yy+Math.sin(i*1.3+k+seed)*8);g2.stroke()}}});return c};
  IMG.w1=waves('#2a7d88','#bfe6e0',1);IMG.w2=waves('#1f6a78','#d8f2ec',3);IMG.w3=waves('#175866','#eafaf6',5,300);
  // Manipur dusk set
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1150);sk.addColorStop(0,'#5f7fb0');sk.addColorStop(.55,'#f2a77a');sk.addColorStop(1,'#ffd9a8');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    paper(g,gg=>{gg.beginPath();gg.arc(300,760,70,0,6.28)},'#ffcf7a',{rim:6,rimCol:'#fff2cf'});
    for(let i=0;i<7;i++){g.globalAlpha=.6;paper(g,gg=>{const cx=hash(i*5)*1080,cy=200+hash(i+2)*450;gg.beginPath();gg.ellipse(cx,cy,110,24,0,0,6.28)},'#ffe6c8',{rim:3});g.globalAlpha=1}
    const gd=g.createLinearGradient(0,1150,0,1920);gd.addColorStop(0,'#6f9a48');gd.addColorStop(1,'#4c7432');g.fillStyle=gd;g.fillRect(0,1150,1080,770);speck(g,2200,['#8fbf5a','#3b5e28','#c9b46a'],0,1150,1080,770,2.5,.45,4);fibre(g,1080,1920,1000,.05);IMG.mbg=c}
  {const [c,g]=mk(1500,520);const ridge=(col,off,amp,seed)=>paper(g,gg=>{gg.beginPath();gg.moveTo(0,520);for(let i=0;i<=30;i++)gg.lineTo(i*50,off-amp*(.5+.5*Math.sin(i*.55+seed))-hash(i+seed)*30);gg.lineTo(1500,520);gg.closePath()},col,{rim:5,rimCol:'#e8eef0'});
    ridge('#8fa7b0',260,160,1);ridge('#6f8f88',340,120,3);ridge('#557a5a',420,80,6);
    g.fillStyle='rgba(255,240,230,.35)';g.fillRect(0,330,1500,40);IMG.mfar=c}
  // roost tree with perched falcons
  {const tc=treeArt({w:620,h:1000,bark:'#6b4a32'});const g=tc.getContext('2d');[[150,170],[300,110],[460,180],[220,290],[400,300],[520,260],[90,260]].forEach(([px,py],i)=>falcon(g,px,py,.55,0,{perch:1,fem:i%3===1,dir:i%2?1:-1}));IMG.tree=tc}
  {const tc=treeArt({w:420,h:760,bark:'#5e4430'});const g=tc.getContext('2d');[[120,120],[290,150],[200,220]].forEach(([px,py],i)=>falcon(g,px,py,.45,0,{perch:1,fem:i===1,dir:i?-1:1}));IMG.tree2=tc}
  // bamboo hut
  {const [c,g]=mk(520,460);paper(g,gg=>{gg.beginPath();gg.rect(70,200,380,240)},'#c9a46a',{rim:6,inner:g2=>{g2.strokeStyle='rgba(90,60,30,.4)';g2.lineWidth=4;for(let i=0;i<16;i++){g2.beginPath();g2.moveTo(80+i*24,200);g2.lineTo(80+i*24,440);g2.stroke()}g2.fillStyle='#5a3a1e';g2.fillRect(220,300,80,140)}});
    paper(g,gg=>{gg.beginPath();gg.moveTo(20,220);gg.lineTo(260,40);gg.lineTo(500,220);gg.closePath()},'#b8893e',{rim:6,inner:g2=>{g2.strokeStyle='rgba(90,60,20,.45)';g2.lineWidth=3;for(let i=0;i<20;i++){g2.beginPath();g2.moveTo(30+i*24,222);g2.lineTo(260,46);g2.stroke()}}});
    paper(g,gg=>{gg.beginPath();gg.rect(60,436,400,16)},'#7a5a32',{rim:3});IMG.hut=c}
  // termite mound
  {const [c,g]=mk(360,380);paper(g,gg=>{gg.beginPath();gg.moveTo(20,380);gg.quadraticCurveTo(60,200,120,140);gg.quadraticCurveTo(150,20,190,40);gg.quadraticCurveTo(230,90,250,170);gg.quadraticCurveTo(320,250,340,380);gg.closePath()},'#b5734a',{rim:6,inner:g2=>{speck(g2,600,['#8a5032','#d9a074'],0,0,360,380,3,.5,8);g2.fillStyle='#4a2a18';[[150,180],[210,250],[110,300],[260,320]].forEach(([a,b])=>{g2.beginPath();g2.ellipse(a,b,12,8,0,0,6.28);g2.fill()})}});IMG.mound=c}
  // perch post with Apapang
  {const [c,g]=mk(360,560);paper(g,gg=>{gg.beginPath();gg.rect(150,230,40,330)},'#8a6a3e',{rim:5,inner:g2=>{g2.strokeStyle='rgba(60,40,20,.4)';g2.lineWidth=3;for(let i=0;i<5;i++){g2.beginPath();g2.moveTo(150,260+i*60);g2.lineTo(190,262+i*60);g2.stroke()}}});
    falcon(g,170,150,1.0,0,{perch:1,tag:1,rot:-.12,t:0});IMG.perch=c}
  IMG.kid=person({skin:'#d9a074',top:'#2e7f9b',dhoti:'#3a4a6a',sash:'#2e7f9b',crown:'hair',hair:'#1d1a24',eyes:'happy',armR:'up',anklet:false,earrings:false,legs:'#3a4a6a',feet:'#5a3a1e'});
  IMG.elder=person({skin:'#c98e62',top:'#b22d2d',topInner:g2=>{g2.fillStyle='#1d2b3a';for(let i=0;i<5;i++)g2.fillRect(132,282+i*32,156,10);g2.fillStyle='#f2c14e';for(let i=0;i<5;i++)g2.fillRect(132,294+i*32,156,4)},dhoti:'#f4efe4',sash:'#b22d2d',crown:'hair',hair:'#d9d4cc',moustache:true,moustacheCol:'#d9d4cc',eyes:'happy',armR:'up',anklet:false,earrings:false,
    front:g=>{g.save();g.strokeStyle='#7a2e2e';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(210,228,11,.4,2.74);g.stroke();g.restore()}});
  {const [c,g]=mk(1500,240);for(let i=0;i<34;i++){const px=i*46+hash(i)*20;paper(g,gg=>{gg.beginPath();gg.moveTo(px-30,240);gg.quadraticCurveTo(px-10+hash(i+3)*20,40+hash(i)*60,px+14,10+hash(i+5)*50);gg.quadraticCurveTo(px+6,120,px+30,240);gg.closePath()},['#3f7f4a','#4f9a55','#2f6f40'][i%3],{rim:3})}IMG.ferns=c}
}
function setup(){makeArt();
  D3.addSet('sea',{bg:IMG.seabg,floorY:1480,groundBy:GB,layers:[
    {k:'w1',img:IMG.w1,w:1500,x:540,by:1240,z:-1.6,cols:6,t0:0,snap:false,fx:'bob'},
    {k:'w2',img:IMG.w2,w:1500,x:540,by:1420,z:.6,cols:6,t0:.1,snap:false,fx:'flow'},
    {k:'w3',img:IMG.w3,w:1500,x:540,by:1660,z:2.6,cols:6,t0:.2,snap:false,fx:'bob'}]});
  D3.addSet('mani',{bg:IMG.mbg,floorY:1500,groundBy:GB,layers:[
    {k:'far',img:IMG.mfar,w:1500,x:540,by:1160,z:-2.6,cols:6,t0:0,snap:false},
    {k:'tree2',img:IMG.tree2,mode:'card',w:430,x:840,by:GB,z:-1.4,t0:.3},
    {k:'tree',img:IMG.tree,mode:'card',w:640,x:300,by:GB,z:-.6,t0:.2},
    {k:'hut',img:IMG.hut,mode:'card',w:420,x:760,by:GB,z:-.2,t0:.45},
    {k:'mound',img:IMG.mound,mode:'card',w:250,x:520,by:GB,z:.6,anim:'pop',t0:.7},
    {k:'perch',img:IMG.perch,mode:'card',w:440,x:620,by:GB,z:1.5,anim:'pop',t0:.9},
    {k:'kid',img:IMG.kid,mode:'card',w:230,x:240,by:GB,z:1.9,anim:'pop',t0:1.1},
    {k:'elder',img:IMG.elder,mode:'card',w:270,x:880,by:GB,z:1.7,anim:'pop',t0:1.2},
    {k:'ferns',img:IMG.ferns,w:1400,x:540,by:GB+200,z:3.3,cols:6,t0:.6,snap:false}]});}
// ---------- helpers ----------
function fly(cx,cy,s,t,o={}){const by=cy+Math.sin(t*2.4)*12;if(o.refl!==false){x.save();x.globalAlpha=.25;x.fillStyle='#062a33';x.beginPath();x.ellipse(cx,o.sea??1500,140*s,16*s,0,0,6.28);x.fill();x.restore()}falcon(x,cx,by,s,t*(o.flap??9),Object.assign({tag:1,t},o))}
function trail(pts,p,col='#7fe0d0',lw=8){if(p<=0)return;x.save();x.strokeStyle=col;x.lineWidth=lw;x.setLineDash([18,14]);x.lineDashOffset=-performance.now()*0+0;x.shadowColor=col;x.shadowBlur=14;x.beginPath();const n=Math.max(2,Math.floor(pts.length*cl(p)));for(let i=0;i<n;i++){i?x.lineTo(...pts[i]):x.moveTo(...pts[i])}x.stroke();x.restore()}
function bez(a,b,c2,d,n=60){const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c2[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c2[1]+t*t*t*d[1]])}return o}
function radarBG(t){x.fillStyle='#0d3340';x.fillRect(0,0,W,H);x.strokeStyle='rgba(127,224,208,.12)';x.lineWidth=2;for(let i=0;i<W;i+=60){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let j=0;j<H;j+=60){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke()}
  x.save();x.translate(540,900);x.rotate(t*1.4);const g=x.createLinearGradient(0,0,700,0);g.addColorStop(0,'rgba(127,224,208,.28)');g.addColorStop(1,'rgba(127,224,208,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.arc(0,0,900,-.35,0);x.closePath();x.fill();x.restore();
  x.strokeStyle='rgba(127,224,208,.2)';x.lineWidth=3;[200,400,600].forEach(r=>{x.beginPath();x.arc(540,900,r,0,6.28);x.stroke()})}
function land(path,col='#e9d8b0'){x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=18;x.shadowOffsetY=10;x.fillStyle=col;x.strokeStyle='#fbf4e4';x.lineWidth=8;x.lineJoin='round';x.beginPath();path.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.stroke();x.fill();x.restore()}
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#062a33';x.fillText(txt,9,9);x.lineJoin='round';x.strokeStyle='#062a33';x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
function crossChip(txt,cx,cy,l){chip(txt,cx,cy,50,l/.25,'#fff','#111',(hash(cx)-.5)*.1,cl((l-.25)/.3))}
function fig(im,cx,feet,w,l,o={}){if(l<=0)return;const p=back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet+(o.bob?Math.sin((o.t||0)*o.bob)*6:0));x.scale(p*(o.flip?-1:1),p);x.globalAlpha=cl(l/.1);
  x.fillStyle='rgba(20,30,10,.28)';x.beginPath();x.ellipse(0,0,w*.42,w*.07,0,0,6.28);x.fill();x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=16;x.shadowOffsetY=8;x.drawImage(im,-w/2,-h,w,h);x.restore()}
const inr=n=>n.toLocaleString("en-IN");const R=k=>P[k];
// ---------- scenes ----------
function S1(lt,t){SETN='sea';const k=eio(lt/5.4);d3f(99,t,{el:.08,dist:.95-.1*k,az:-.08+.1*k,ly:.2});
  const fx=200+520*eo(cl(lt/4.6)),fy=760-40*k;const tp=bez([-200,880],[100,700],[300,820],[fx-80,fy+10]);trail(tp,1,'#bff5ea',7);
  fly(fx,fy,1.55,t,{sea:1460});
  tape('बिना रुके! 🦅',480,250,80,cl(lt/.25+.6),{seed:3,fill:'#7fe0d0'});
  const kp=lt-R(2);slam(inr(Math.round(3000*eo(cl(kp/.9))))+' km',540,1100,110,kp,'#FFD43B');if(kp>0)chip('🌊 समंदर के ऊपर',540,1240,46,(kp-.3)/.3,'#fff','#111',.03);
}
function S2(lt,t){SETN='sea';const T=k=>R(k)-R(3);const k=eio(lt/4.8);d3f(99,t,{el:.02,dist:.82-.08*k,az:.15-.1*k,ly:.05});
  fly(560+60*Math.sin(lt*.6),820,1.25,t,{sea:1480,flap:7});
  tape('नीचे सिर्फ़ पानी...',480,250,66,cl(lt/.25),{seed:5,fill:'#fff'});
  crossChip('🌳 पेड़',260,430,lt-T(3)+.1);crossChip('🏝️ ज़मीन',800,470,lt-T(4)+.1);crossChip('खाना',300,560,lt-T(6)+.1);
  if(lt>T(6)+.4)slam('0 स्टॉप',540,1130,96,lt-T(6)-.4,'#ff8a7a');
}
const MAN=[810,560],SOM=[190,1150];
function S3(lt,t){const T=k=>R(k)-R(7);radarBG(t);
  land([[560,420],[700,380],[860,430],[900,520],[800,600],[760,700],[700,820],[650,930],[610,880],[560,760],[520,640],[470,560],[520,470]],'#e9d8b0');
  land([[160,500],[330,470],[420,560],[440,700],[380,790],[260,820],[180,700],[130,600]],'#e2cfa4');
  land([[40,880],[200,900],[290,960],[260,1100],[200,1240],[120,1320],[40,1330]],'#d9c38f');
  chip('भारत',660,640,40,(lt-.1)/.3,'#0d3340','#bff5ea',0);chip('अरब सागर',360,950,40,(lt-.2)/.3,'#0d3340','#bff5ea',0);chip('सोमालिया',150,1270,40,(lt-T(9))/.3,'#0d3340','#bff5ea',0);
  const pts=bez(MAN,[640,700],[500,1000],SOM,80);const p=cl((lt-.2)/(T(9)+1.2));trail(pts,p,'#7fe0d0',9);
  const pi=pts[Math.min(pts.length-1,Math.floor(p*(pts.length-1)))];falcon(x,pi[0],pi[1]-10,.6,t*9,{tag:1,t,dir:-1});
  x.save();x.fillStyle='#ff6b5a';x.beginPath();x.arc(MAN[0],MAN[1],14+4*Math.sin(t*6),0,6.28);x.fill();x.restore();
  tape('पिछले साल 📡',480,250,64,cl(lt/.25),{seed:9,fill:'#7fe0d0'});
  slam('≈ '+inr(Math.round(5400*eo(cl((lt-T(8))/1.4))))+' km',540,1290,104,lt-T(8)+.2,'#FFD43B');
  const d=lt-T(9);if(d>0){chip('⏱️ सिर्फ़ 5½ दिन!',700,1150,56,d/.3,'#FFD43B','#111',-.04)}
}
function S4(lt,t){SETN='mani';const T=k=>R(k)-R(10);const bl=1.0+lt*1.3,k=eio(lt/7.3);
  const zoom=eio(cl((lt-T(14)+.3)/.8));
  d3f(bl,t,{el:.1-.04*k,dist:1.05-.12*k-.28*zoom,az:.12-.2*k,lx:.9*zoom,ly:.6-.2*zoom},{over:{kid:{hide:1},elder:{hide:1}}});
  tape('अमूर फ़ॉल्कन 🦅',480,250,90,cl((lt-.1)/.3),{seed:11,fill:'#ffd9a8'});
  const [px,py]=D3.project('mani','perch',.85);
  if(lt<T(14))chip('नाम: आपापांग',px,py-130,54,(lt-T(12))/.3,'#d6402e','#fff',-.04);
  chip('📍 मणिपुर (तामेंगलोंग)',480,410,46,(lt-T(13))/.3,'#fff','#111',.03);
  const tg=lt-T(14);if(tg>0){const p=back(tg/.4);x.save();x.translate(820,700);x.scale(p,p);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=20;x.fillStyle='#fffaf0';x.beginPath();x.arc(0,0,190,0,6.28);x.fill();x.shadowColor='transparent';x.beginPath();x.arc(0,0,176,0,6.28);x.clip();
    x.fillStyle='#cfe7e0';x.fillRect(-200,-200,400,400);falcon(x,-10,30,1.75,0,{perch:1,tag:1,t,rot:-.1});x.restore();
    x.save();x.strokeStyle='#E23B3B';x.lineWidth=8;x.beginPath();x.arc(820,700,190*p,0,6.28);x.stroke();x.restore();
    for(let r=0;r<3;r++){const ph=((t*1.2+r/3)%1);x.save();x.globalAlpha=1-ph;x.strokeStyle='#7fe08a';x.lineWidth=6;x.beginPath();x.arc(760,590,30+ph*120,-2.4,-1.0);x.stroke();x.restore()}
    chip('📡 सैटेलाइट टैग',820,940,48,(lt-T(15))/.3,'#0d3340','#7fe0d0',.03)}
}
function S5(lt,t){const T=k=>R(k)-R(16);dots('#2a7d88','#eaf6f2');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#1f5f72');g.addColorStop(1,'#0e3e4c');x.fillStyle=g;x.fillRect(x0,y0,w,h);
    x.drawImage(IMG.w2,0,0,1500,260,x0-100,y0+h-300,w+200,300*(w+200)/1500*3.5);falcon(x,x0+w/2,y0+h*.42+Math.sin(t*2)*10,1.0,t*6,{tag:1,t});
    chip('खाना?',x0+w/2,y0+120,46,(lt-T(18))/.3,'#fff','#111',0)},330,880,54,560);
  tape('भूखा क्यों नहीं गिरता? 🤔',480,215,60,cl(lt/.3),{seed:21});
  qmarks(lt,[[700,470,.2],[960,560,-.25],[975,800,.1]]);
  {const p=back((lt-.35)/.4);if(p>0){x.save();x.translate(830,1110+Math.sin(lt*3)*6);x.scale(p,p);x.fillStyle='#8a6a3e';rr(-20,30,40,150,8);x.fill();falcon(x,0,0,1.2,0,{perch:1,tag:1,t,dir:-1,rot:.08*Math.sin(lt*2)});x.restore()}}
  tape('कमेंट में लिखो! ✍️',480,1300,54,cl((lt-T(18))/.3),{fill:'#fff',seed:23,rot:.03});
  const a=T(19)-.35,b=T(22);if(lt>a&&lt<b+.2)subCTA(lt-a,470,1180);
  chip('जवाब: नन्हे कीड़े 🐜',480,1180,48,(lt-b-.3)/.3,'#FFD43B','#111',-.02);
  if(lt>T(23)){const n=Math.floor(14*cl((lt-T(23))/1.2));for(let i=0;i<n;i++){const ph=((lt*.4+hash(i))%1);termite(x,120+hash(i+3)*820+Math.sin(t*2+i)*30,1250-ph*900,1.0,t,i)}}
}
function S6(lt,t){SETN='mani';const T=k=>R(k)-R(25);const k=eio(lt/5.8);
  d3f(99,t,{el:.03,dist:.8-.1*k,az:-.1+.12*k,lx:.1,ly:.1},{over:{kid:{hide:1},elder:{hide:1},perch:{hide:1}}});
  const [mx,my]=D3.project('mani','mound',.6);const dens=cl((lt-.2)/.8)*(1+cl((lt-T(29))/.6));const n=Math.floor(40*dens);
  for(let i=0;i<n;i++){const ph=((lt*.35+hash(i))%1);const px=mx+(hash(i+3)-.5)*160+Math.sin(t*2+i)*40*ph+(hash(i+7)-.5)*700*ph,py=my-ph*1100;termite(x,px,py,1.1+hash(i)*.6,t,i)}
  slam('दीमक!',540,650,150,lt-T(26)+.1,'#FFD43B');
  chip('📍 मणिपुर + नागालैंड',480,410,46,(lt-T(27))/.3,'#fff','#111',.03);
  if(lt>T(28)-.1){const p=back((lt-T(28)+.1)/.35);x.save();x.translate(780,860);x.scale(p,p);x.fillStyle='rgba(255,255,255,.92)';x.beginPath();x.arc(0,0,150,0,6.28);x.fill();termite(x,0,10,4.2,t,1);x.restore();chip('पंखों वाली दीमक',780,1050,46,(lt-T(28))/.3,'#d6402e','#fff',.04)}
  for(let j=0;j<3;j++){const ph=((lt*.25+j/3)%1);fly(-150+ph*1400,520+j*150+Math.sin(ph*6)*40,.7,t+j,{refl:false,flap:11,dir:1,tag:j===0})}
  if(lt>T(29))chip('झुंड! 🐜🐜🐜',300,1180,50,(lt-T(29))/.3,'#FFD43B','#111',-.03);
}
function S7(lt,t){const T=k=>R(k)-R(30);x.fillStyle='#103c48';x.fillRect(0,0,W,H);dots('rgba(127,224,208,.25)','#103c48');
  tape('दो-तीन हफ़्ते की दावत',480,250,62,cl(lt/.25),{seed:31,fill:'#7fe0d0'});
  // weeks chips
  ['हफ़्ता 1','हफ़्ता 2','हफ़्ता 3'].forEach((s,i)=>chip(s,250+i*290,400,44,(lt-.2-i*.35)/.25,'#fff','#111',(i-1)*.04));
  // big falcon with fat-tank inside
  const fill=eo(cl((lt-T(31))/2.6));const cx=420,cy=820;
  x.save();x.translate(cx,cy);x.scale(2.6,2.6);x.beginPath();x.ellipse(0,0,62,25,0,0,6.28);x.restore();
  falcon(x,cx,cy,2.6,t*2,{tag:1,t,perch:false});
  x.save();x.translate(cx,cy);x.beginPath();x.ellipse(0,0,140,52,0,0,6.28);x.clip();x.fillStyle='rgba(255,200,60,.8)';x.fillRect(-170,60-130*fill,340,140);x.restore();
  for(let i=0;i<10;i++){const ph=((lt*.9+i/10)%1);if(lt<T(31))break;termite(x,900-ph*420,300+i*60+ph*400,1,t,i)}
  if(lt>T(32)-.1)chip('चर्बी ⬆️',cx,1010,52,(lt-T(32)+.1)/.3,'#FFD43B','#111',-.03);
  // fuel gauge
  const gp=lt-T(33)+.2;if(gp>0){const p=back(gp/.35);x.save();x.translate(800,1180);x.scale(p,p);x.fillStyle='#fffaf0';x.beginPath();x.arc(0,0,150,3.14,6.28);x.closePath();x.fill();
    [['#E23B3B',3.14,3.9],['#F5B841',3.9,4.9],['#2e9b6a',4.9,6.28]].forEach(([c2,a0,a1])=>{x.strokeStyle=c2;x.lineWidth=22;x.beginPath();x.arc(0,0,120,a0,a1);x.stroke()});
    const ang=3.3+2.8*eo(cl(gp/1.4));x.strokeStyle='#111';x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(ang)*100,Math.sin(ang)*100);x.stroke();x.fillStyle='#111';x.beginPath();x.arc(0,0,14,0,6.28);x.fill();
    x.font=F(800,40);x.textAlign='center';x.fillStyle='#111';x.fillText('⛽ FULL',0,60);x.restore()}
  if(lt>T(35)-.1)slam('= ईंधन!',540,640,104,lt-T(35)+.1,'#7fe0d0');
}
function S8(lt,t){SETN='sea';const T=k=>R(k)-R(36);const k=eio(lt/5.8);d3f(99,t,{el:.12,dist:.85-.08*k,az:-.1,ly:-.1});
  const dip=lt>T(37)-.2&&lt<T(37)+1.2?Math.sin(cl((lt-T(37)+.2)/1.4)*3.14):0;
  fly(560,880+dip*320,1.4,t,{sea:1460,flap:dip>0?14:8});
  if(dip>.6){x.save();x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=6;for(let r=0;r<3;r++){x.beginPath();x.ellipse(560,1300,80+r*50,16+r*8,0,0,6.28);x.stroke()}x.restore()}
  tape('ज़मीन का पक्षी 🦅',480,250,66,cl(lt/.25),{seed:41,fill:'#fff'});
  crossChip('पानी पर बैठ नहीं सकते',540,430,lt-T(37)+.1);
  if(lt>T(39)-.15){const s=back((lt-T(39)+.15)/.3);x.save();x.translate(540,1120);x.rotate(-.12);x.scale(s,s);x.strokeStyle='#E23B3B';x.lineWidth=12;rr(-300,-80,600,160,20);x.stroke();x.fillStyle='rgba(255,255,255,.85)';x.fill();x.font=F(800,88);x.fillStyle='#E23B3B';x.textAlign='center';x.textBaseline='middle';x.fillText('नामुमकिन!',0,8);x.restore()}
}
function S9(lt,t){SETN='mani';const T=k=>R(k)-R(40);const now=lt>T(42)-.1;const k=eio(lt/4.4);
  d3f(99,t,{el:.07,dist:.98-.08*k,az:.1-.15*k,ly:.5},{over:{kid:{l:now?lt-T(42)+.4:-1},elder:{l:now?lt-T(42)+.2:-1}}},now?'':'sepia(.8) saturate(.6)');
  if(!now){tape('पहले...',480,250,70,cl(lt/.25),{seed:51,fill:'#e8d8b8'});crossChip('🎯 शिकार',540,500,lt-T(41));x.save();x.globalAlpha=.25;scratches(t);x.restore()}
  else{tape('आज 💚',480,250,80,cl((lt-T(42)+.1)/.25),{seed:53,fill:'#7fe08a'});chip('गाँव = रखवाले 🛡️',480,420,52,(lt-T(43))/.3,'#2e9b6a','#fff',-.03);
    for(let j=0;j<2;j++){const ph=((lt*.2+j/2)%1);fly(-120+ph*1300,560+j*120,.6,t+j*3,{refl:false,flap:10,tag:j===0,fem:j===1})}}
}
const OAT=P[44]-.1,OC={c:P[45]-OAT,n:P[46]-OAT,s:P[47]-OAT-.3,e:P[49]-OAT,cmt:'आपापांग 🦅'};
function S10(lt,t){SETN='mani';outroCTA(lt,t,f=>{d3f(99,t,{el:.07,dist:.95,az:-.08+.05*Math.sin(lt*.3),ly:.5},{over:{kid:{hide:1},elder:{hide:1}},fold:f});
    const p=back((lt-.2)/.5);fig(IMG.kid,790,1760,250,lt-.2,{bob:2.5,t});fig(IMG.elder,960,1770,280,lt-.35,{bob:2.2,t});
    const ph=(lt*.18)%1;fly(-150+ph*1400,1040+Math.sin(ph*6)*30,.75,t,{refl:false,flap:10})},OC)}
const SCN=[{at:0,f:S1},{at:P[3]-.1,f:S2,tr:'flash',d:.3},{at:P[7]-.1,f:S3,tr:'iris',d:.5},{at:P[10]-.1,f:S4,tr:'wave',d:.6},{at:P[16]-.1,f:S5,tr:'slide',d:.5},
  {at:P[25]-.1,f:S6,tr:'iris',d:.5},{at:P[30]-.1,f:S7,tr:'blinds',d:.5},{at:P[36]-.1,f:S8,tr:'wave',d:.6},{at:P[40]-.1,f:S9,tr:'page',d:.5},{at:P[44]-.1,f:S10,tr:'flash',d:.4}];
// SETN is switched inside scenes; make sure the transitions render the right set
function events(){
  ev(.02,'boom',.3);ev(.05,'tape');ev(.2,'whoosh',.5);ev(.6,'flap',.5);ev(1.4,'flap',.5);ev(P[2]-.4,'riser',.5);ev(P[2]+.85,'stamp',.6);ev(P[2]+1.1,'slap');
  ev(P[3]-.3,'whoosh',.5);ev(P[3],'tape');[3,4,6].forEach(k=>{ev(P[k],'slap');ev(P[k]+.3,'scribble',.6)});ev(P[6]+.4,'stamp',.6);ev(P[6]+.1,'wave',.4);
  ev(P[7]-.4,'whoosh',.5);ev(P[7],'tape');for(let i=0;i<14;i++)ev(P[7]+.4+i*.35,'tick',.5);ev(P[8]+1.3,'stamp',.6);ev(P[9],'slap');ev(P[9],'sparkle',.6);
  ev(P[10]-.5,'wave',.5);buildEv('mani',P[10]-.1-1.0/1.3,1/1.3);ev(P[10],'tape');ev(P[12],'slap');ev(P[12]+.1,'flap',.6);ev(P[13],'pop');ev(P[14],'pop');ev(P[14]+.2,'zipT'.length?'click':'click');ev(P[15],'slap');ev(P[15]+.3,'sparkle',.5);
  ev(P[16]-.5,'page');ev(P[16],'tape');[.4,.6,.8].forEach(d=>ev(P[16]+d,'pop'));ev(P[18],'tape');ev(P[19]-.35,'click');ev(P[19],'bell');ev(P[22]-.9,'riser');ev(P[22]+.3,'slap');
  ev(P[25]-.4,'whoosh',.5);ev(P[26],'stamp',.7);ev(P[26]+.05,'boom',.4);ev(P[27],'slap');ev(P[28],'pop');ev(P[29],'riser',.4);ev(P[29]+.2,'slap');
  ev(P[30]-.4,'flip');ev(P[30],'tape');[0,1,2].forEach(i=>ev(P[30]+.2+i*.35,'pop',.6));ev(P[31],'pull',.4);ev(P[32],'slap');ev(P[33]-.2,'pop');ev(P[33]+.3,'strain',.4);ev(P[35],'stamp',.6);
  ev(P[36]-.5,'wave',.5);ev(P[36],'tape');ev(P[37],'splash',.6);ev(P[37]+.3,'scribble',.6);ev(P[39]-.15,'stamp',.8);ev(P[39]-.1,'boom',.3);
  ev(P[40]-.4,'page');ev(P[40],'tape');ev(P[41]+.3,'scribble',.6);ev(P[42]-.2,'sparkle',.6);ev(P[42],'tape');ev(P[42]+.2,'pop');ev(P[43],'slap');
  outroEv(OAT,OC);
}
