// Sonyachi Jejuri — recipe "turmeric kinetic pop": bright saffron/yellow kinetic world, haldi-burst wipes, Maharashtra folk-line legend panel (original),
// six-day battle calendar, sun-to-gold morph. Characters: Khandoba (Martand Bhairav) on white horse with Mhalsa + dog, Mani & Malla (no gore), sages, devotees, Shiva.
const ASSETS=[];SETN='jejuri';
const RAAZ=P[20],OUTRO=P[38];
KEYW=['पीला','सोने','सीढ़ियाँ,','दीवारें,','चेहरे','छह','लाख','जेजुरी!','खंडोबा','क्यों?','युद्ध','जीत','भंडारा','हल्दी!','मणि','मल्ल','असुरों','शिव','मार्तंड','भैरव','चंपा','षष्ठी','हार','सूरज','सुनहरा','हल्दी','पंद्रह','दिसंबर','मल्हार"','सब्सक्राइब'];
WAVECOLS=['#d6402e','#ff9f1c','#ffd23f','#ffb347'];
let IMG={};
const GB=1330;
function yellowDust(g,w,h,n=500,seed=3){g.save();g.globalCompositeOperation='source-atop';speck(g,n,['#ffd23f','#f7b500','#ffe37a'],0,0,w,h,4,.75,seed);g.restore()}
function makeArt(){
  // bg: golden sky + turmeric ground
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1180);sk.addColorStop(0,'#ffb347');sk.addColorStop(.6,'#ffd36b');sk.addColorStop(1,'#fff0b0');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    const sg=g.createRadialGradient(820,330,20,820,330,420);sg.addColorStop(0,'rgba(255,255,230,.95)');sg.addColorStop(.25,'rgba(255,240,170,.6)');sg.addColorStop(1,'rgba(255,220,120,0)');g.fillStyle=sg;g.fillRect(0,0,1080,1100);
    paper(g,gg=>{gg.beginPath();gg.arc(820,330,80,0,6.28)},'#fff6c8',{rim:7,rimCol:'#fffbe8'});
    for(let i=0;i<9;i++){g.globalAlpha=.55;paper(g,gg=>{gg.beginPath();const cx=hash(i*3)*1080,cy=180+hash(i+5)*520;gg.ellipse(cx,cy,90+hash(i)*70,26,0,0,6.28);gg.ellipse(cx+60,cy-14,60,22,0,0,6.28)},'#fff8e0',{rim:4});g.globalAlpha=1}
    const sd=g.createLinearGradient(0,1150,0,1920);sd.addColorStop(0,'#e6b23e');sd.addColorStop(1,'#c98a2a');g.fillStyle=sd;g.fillRect(0,1150,1080,770);
    speck(g,2600,['#ffd23f','#9a6420','#fff0a0'],0,1150,1080,770,3,.45,7);fibre(g,1080,1920,1200,.05);IMG.bg=c}
  // far Sahyadri ridge
  {const [c,g]=mk(1500,500);const ridge=(col,off,amp,seed)=>paper(g,gg=>{gg.beginPath();gg.moveTo(0,500);for(let i=0;i<=30;i++){gg.lineTo(i*50,off-amp*(.5+.5*Math.sin(i*.7+seed))-hash(i+seed)*40)}gg.lineTo(1500,500);gg.closePath()},col,{rim:5});
    ridge('#d99a52',300,140,1);ridge('#c9843e',380,90,4);
    for(let i=0;i<22;i++){const tx=hash(i*7)*1500,ty=420+hash(i+2)*60;paper(g,gg=>{gg.beginPath();gg.arc(tx,ty,18+hash(i)*12,0,6.28)},'#7f9a3e',{rim:3})}IMG.far=c}
  // hill with steps, deepmals and the fort-temple on top (all yellow with bhandara)
  {const [c,g]=mk(1100,1000);
    paper(g,gg=>{gg.beginPath();gg.moveTo(0,1000);gg.quadraticCurveTo(140,700,300,420);gg.lineTo(800,420);gg.quadraticCurveTo(960,700,1100,1000);gg.closePath()},'#b9853f',{rim:9,inner:g2=>{
      speck(g2,2500,['#ffd23f','#7a4f20','#f7c64a'],0,400,1100,600,3,.5,5);
      g2.fillStyle='rgba(255,214,60,.35)';g2.beginPath();g2.moveTo(470,1000);g2.lineTo(500,420);g2.lineTo(600,420);g2.lineTo(630,1000);g2.closePath();g2.fill()}});
    // zig-zag steps
    const st=[[550,1000],[420,860],[640,720],[470,590],[560,440]];
    for(let k=0;k<st.length-1;k++){const [a,b]=st[k],[c2,d]=st[k+1];const n=10;for(let i=0;i<n;i++){const px=a+(c2-a)*i/n,py=b+(d-b)*i/n;paper(g,gg=>{gg.beginPath();gg.rect(px-46,py-10,92,16)},i%2?'#f2c14e':'#e8b23a',{rim:2})}}
    // deepmal lamp pillars along the path
    [[360,900],[720,780],[400,650],[690,520],[470,980],[640,980]].forEach(([px,py],i)=>{paper(g,gg=>{gg.beginPath();gg.rect(px-13,py-120,26,120)},'#8f6a40',{rim:3,inner:g2=>{g2.fillStyle='#5e4026';for(let j=0;j<5;j++){g2.fillRect(px-20,py-112+j*22,40,6)}}});
      paper(g,gg=>{gg.beginPath();gg.moveTo(px-16,py-120);gg.lineTo(px,py-146);gg.lineTo(px+16,py-120);gg.closePath()},'#e0a83a',{rim:2});flame(g,px,py-150,.32)});
    // fort wall with arches
    paper(g,gg=>{gg.beginPath();gg.moveTo(270,440);gg.lineTo(270,300);for(let i=0;i<=14;i++){const cx=270+i*40;gg.lineTo(cx,300);gg.lineTo(cx,282);gg.lineTo(cx+20,282);gg.lineTo(cx+20,300)}gg.lineTo(830,300);gg.lineTo(830,440);gg.closePath()},'#e6b347',{rim:6,inner:g2=>{
      g2.fillStyle='#8a5a22';for(let i=0;i<7;i++){const ax=300+i*76;g2.beginPath();g2.moveTo(ax,440);g2.lineTo(ax,372);g2.arc(ax+22,372,22,3.14,0);g2.lineTo(ax+44,440);g2.closePath();g2.fill()}
      speck(g2,700,['#ffd23f','#a8701e'],270,280,560,160,2.5,.5,9)}});
    // shikhara + mandap
    paper(g,gg=>{gg.beginPath();gg.rect(430,210,240,92)},'#f0bf4a',{rim:5,inner:g2=>{g2.fillStyle='#8a5a22';for(let i=0;i<4;i++)g2.fillRect(450+i*58,240,22,62)}});
    paper(g,gg=>{gg.beginPath();gg.moveTo(470,212);gg.quadraticCurveTo(480,90,550,40);gg.quadraticCurveTo(620,90,630,212);gg.closePath()},'#f7c84a',{rim:6,inner:g2=>{g2.strokeStyle='rgba(140,90,30,.4)';g2.lineWidth=4;for(let k=1;k<7;k++){g2.beginPath();g2.moveTo(470+k*6,212-k*24);g2.lineTo(630-k*6,212-k*24);g2.stroke()}}});
    paper(g,gg=>{gg.beginPath();gg.arc(550,34,14,0,6.28)},'#ffdf6b',{rim:3});
    paper(g,gg=>{gg.beginPath();gg.rect(548,-40+44,5,0)},'#000',{rim:0});
    g.fillStyle='#7a4a1e';g.fillRect(549,-4+0,4,26);
    paper(g,gg=>{gg.beginPath();gg.moveTo(553,0);gg.lineTo(600,12);gg.lineTo(553,24);gg.closePath()},'#ff7a1a',{rim:2});
    IMG.hill=c}
  // front: haldi heaps + marigold strip
  {const [c,g]=mk(1400,240);for(let i=0;i<7;i++){const px=80+i*205+hash(i)*30;paper(g,gg=>{gg.beginPath();gg.moveTo(px-80,200);gg.quadraticCurveTo(px,60+hash(i+2)*30,px+80,200);gg.closePath()},'#ffc93c',{rim:4,inner:g2=>speck(g2,300,['#f7a800','#fff1a0'],px-80,60,160,140,3,.6,i)});
      paper(g,gg=>{gg.beginPath();gg.ellipse(px,206,96,22,0,0,6.28)},'#c0392b',{rim:3})}
    for(let i=0;i<26;i++)paper(g,gg=>{gg.beginPath();gg.arc(20+i*54,226,16,0,6.28)},i%2?'#ff8c1a':'#ffd23f',{rim:2});IMG.front=c}
  // characters
  const kh=person({skin:'#f0b878',top:'#c0392b',dhoti:'#f7c331',sash:'#f2c14e',trim:'#c0392b',crown:'mukut',moustache:true,necklace:'pearl',eyes:'open',armR:'up',
    itemR:(g,x,y)=>sword(g,x,y,.75,-.25),front:g=>{g.save();g.strokeStyle='#7a2e2e';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(210,226,12,.4,2.74);g.stroke();g.fillStyle='#ffd23f';g.beginPath();g.ellipse(210,150,8,12,0,0,6.28);g.fill();g.restore()}});
  const mh=person({skin:'#e8a878',top:'#d6402e',dhoti:'#2e9b6a',sash:'#f2c14e',trim:'#f2c14e',crown:'hair',hair:'#1d1a24',necklace:'pearl',eyes:'happy',armR:'down',armL:'down',
    front:g=>{g.fillStyle='#d6402e';g.beginPath();g.arc(210,150,7,0,6.28);g.fill();g.fillStyle='#1d1a24';g.beginPath();g.ellipse(210,250,40,18,0,0,3.14);g.fill();paper(g,gg=>{gg.beginPath();gg.arc(150,120,16,0,6.28)},'#ff8c1a',{rim:2})}});
  IMG.kh=kh;IMG.mh=mh;
  {const [c,g]=mk(660,740);const hs=horseArt('#f4f1ea','#c0392b');
    // rider leg behind
    g.drawImage(hs,40,260,561,463);
    g.drawImage(kh,0,0,420,470,180,128,302,338);
    paper(g,gg=>{gg.beginPath();rrG(gg,300,440,30,120,12)},'#f0b878',{rim:4});paper(g,gg=>{gg.beginPath();gg.ellipse(318,566,26,12,0,0,6.28)},'#8a4a20',{rim:3});
    g.drawImage(mh,0,0,420,470,330,226,231,258);
    IMG.rider=c}
  IMG.dog=dogArt('#a87a4e');
  const horns=g=>{[[158,108,-1],[262,108,1]].forEach(([hx,hy,d])=>paper(g,gg=>{gg.beginPath();gg.moveTo(hx-12,hy+14);gg.quadraticCurveTo(hx+d*6,hy-30,hx+d*26,hy-44);gg.quadraticCurveTo(hx+d*10,hy-6,hx+12,hy+14);gg.closePath()},'#f4f1ea',{rim:3}))};
  IMG.mani=person({skin:'#5d9a4a',top:'#5d9a4a',dhoti:'#6b3fa0',sash:'#2a1d14',crown:'hair',hair:'#2a1d14',eyes:'fierce',necklace:'rudraksha',armR:'up',itemR:(g,x,y)=>spear(g,x,y,.55),front:horns});
  IMG.malla=person({skin:'#8a6ac0',top:'#8a6ac0',dhoti:'#2f7f6a',sash:'#2a1d14',crown:'hair',hair:'#3a1d24',eyes:'fierce',necklace:'rudraksha',armR:'up',itemR:(g,x,y)=>shield(g,x+10,y+30,.7),front:horns});
  IMG.sage=person({skin:'#d9a074',dhoti:'#ff9d2e',sash:'#d6402e',crown:'jata',beard:'#f4f1ea',necklace:'rudraksha',tilak:'tripundra',armR:'down',armL:'down',anklet:false,earrings:false});
  IMG.shiva=person({skin:'#5a8fd6',dhoti:'#f4efe4',skinCape:'#e0a040',crown:'jata',moon:true,snake:true,tilak:'tripundra',thirdEye:true,eyes:'happy',necklace:'rudraksha',itemR:(g,x,y)=>trident(g,x,y-10,.55)});
  const pouch=(g,x,y)=>{paper(g,gg=>{gg.beginPath();gg.arc(x,y,24,0,6.28)},'#ffd23f',{rim:3})};
  IMG.dev1=person({skin:'#c98a5a',top:'#fdf6e8',dhoti:'#fdf6e8',sash:'#ff8c1a',crown:'pagdi',crownCol:'#ff8c1a',eyes:'happy',armR:'up',itemR:pouch,anklet:false});
  IMG.dev2=person({skin:'#b9784a',top:'#d6402e',dhoti:'#2e7f9b',sash:'#f2c14e',trim:'#f2c14e',crown:'hair',eyes:'happy',armR:'up',itemR:pouch,front:g=>{g.fillStyle='#d6402e';g.beginPath();g.arc(210,150,7,0,6.28);g.fill()}});
  [IMG.dev1,IMG.dev2].forEach((cv,i)=>yellowDust(cv.getContext('2d'),420,640,700,i+11));
  // bowl of bhandara
  {const [c,g]=mk(600,420);paper(g,gg=>{gg.beginPath();gg.moveTo(90,200);gg.quadraticCurveTo(300,40,510,200);gg.closePath()},'#ffc72c',{rim:6,inner:g2=>speck(g2,900,['#f7a800','#fff1a0','#ffde59'],90,40,420,170,3,.7,4)});
    paper(g,gg=>{gg.beginPath();gg.moveTo(60,196);gg.lineTo(540,196);gg.quadraticCurveTo(520,400,300,400);gg.quadraticCurveTo(80,400,60,196);gg.closePath()},'#b87333',{rim:7,inner:g2=>{g2.fillStyle='#d9954a';g2.fillRect(60,226,480,20);g2.fillStyle='#8f5424';for(let i=0;i<8;i++){g2.beginPath();g2.arc(110+i*55,300,8,0,6.28);g2.fill()}}});IMG.bowl=c}
  {const [c,g]=mk(320,180);for(let i=0;i<3;i++)paper(g,gg=>{gg.beginPath();gg.ellipse(90+i*70,90+(i%2)*20,70,24,.3*(i-1),0,6.28)},'#c98a3a',{rim:4,inner:g2=>{g2.fillStyle='#f7a800';g2.beginPath();g2.ellipse(150,90,40,12,0,0,6.28);g2.fill();g2.strokeStyle='rgba(80,40,10,.4)';g2.lineWidth=3;for(let k=0;k<6;k++){g2.beginPath();g2.moveTo(40+k*45,60);g2.lineTo(46+k*45,120);g2.stroke()}}});IMG.root=c}
}
function setup(){makeArt();D3.addSet('jejuri',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[
  {k:'far',img:IMG.far,w:1500,x:540,by:1140,z:-2.6,cols:6,t0:0,snap:false},
  {k:'hill',img:IMG.hill,mode:'band',bands:5,rise:.45,w:1080,x:540,by:GB,z:-.6,cols:6,t0:.2,step:.2},
  {k:'dev1',img:IMG.dev1,mode:'card',w:250,x:190,by:GB,z:1.2,anim:'pop',t0:1.0},
  {k:'dev2',img:IMG.dev2,mode:'card',w:240,x:950,by:GB,z:1.0,anim:'pop',t0:1.1},
  {k:'rider',img:IMG.rider,mode:'card',w:600,x:600,by:GB,z:1.7,anim:'pop',t0:1.3},
  {k:'dog',img:IMG.dog,mode:'card',w:210,x:860,by:GB,z:2.2,anim:'pop',t0:1.4},
  {k:'front',img:IMG.front,w:1300,x:540,by:GB+200,z:3.4,cols:6,t0:.9,snap:false}]});}
// ---------- style helpers ----------
const HCOL=['#ffd23f','#f7b500','#ffe37a','#ffb703','#fff1a0'];
function haldi(cx,cy,l,n=26,sp=1,dur=2.2){if(l<=0||l>dur)return;x.save();for(let i=0;i<n;i++){const a=-1.57+(hash(i*1.7+cx)-.5)*2.4,v=(220+hash(i+3)*520)*sp;const px=cx+Math.cos(a)*v*l*.8,py=cy+Math.sin(a)*v*l+260*l*l;
  x.globalAlpha=cl(1-l/dur)*.85;x.fillStyle=HCOL[i%5];x.beginPath();x.arc(px,py,8+l*34*hash(i+7),0,6.28);x.fill()}x.restore()}
function haze(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createRadialGradient(540,900,100,540,900,1100);g.addColorStop(0,'rgba(255,225,90,.0)');g.addColorStop(1,'rgba(255,200,40,.55)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()}
function floatDust(t,n=40,a=.6){x.save();for(let i=0;i<n;i++){const px=(hash(i)*W+t*30*(hash(i+1)-.3))%W,py=(hash(i+4)*H-t*40*(.5+hash(i+2)))%H;x.globalAlpha=a*(.4+.6*hash(i+9));x.fillStyle=HCOL[i%5];x.beginPath();x.arc((px+W)%W,(py+H)%H,3+hash(i+6)*6,0,6.28);x.fill()}x.restore()}
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';
  x.fillStyle='#111';x.fillText(txt,10,10);x.lineJoin='round';x.strokeStyle='#111';x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
function kinetic(t,c1,c2,c3='rgba(0,0,0,.08)'){x.fillStyle=c1;x.fillRect(0,0,W,H);x.save();x.fillStyle=c2;x.translate(((t*90)%160),0);for(let i=-14;i<14;i++){x.beginPath();x.moveTo(i*160,0);x.lineTo(i*160+80,0);x.lineTo(i*160+80-700,H);x.lineTo(i*160-700,H);x.closePath();x.fill()}x.restore();
  x.fillStyle=c3;for(let yy=0;yy<H;yy+=30)for(let xx=(yy/30%2)*15;xx<W;xx+=30){const d=Math.min(xx,W-xx,yy*.5,(H-yy)*.5);const r=Math.max(0,6-d/30);if(r>.5){x.beginPath();x.arc(xx,yy,r,0,6.28);x.fill()}}}
function folk(t){x.fillStyle='#c8743a';x.fillRect(0,0,W,H);speckC(0,0,W,H,900,['#a85a28','#e8a060'],3);
  x.save();x.strokeStyle='#fdf3e0';x.lineWidth=7;x.strokeRect(46,168,988,1250);x.lineWidth=3;x.strokeRect(70,192,940,1202);
  x.fillStyle='#fdf3e0';for(let i=0;i<23;i++){const px=78+i*41;x.beginPath();x.moveTo(px,178);x.lineTo(px+14,190);x.lineTo(px+28,178);x.closePath();x.fill();x.beginPath();x.moveTo(px,1408);x.lineTo(px+14,1396);x.lineTo(px+28,1408);x.closePath();x.fill()}
  for(let j=0;j<28;j++){x.beginPath();x.arc(58,210+j*42,4,0,6.28);x.fill();x.beginPath();x.arc(1022,210+j*42,4,0,6.28);x.fill()}
  // little folk-line sun and hills (original white line art)
  x.lineWidth=4;x.beginPath();x.arc(860,330,44,0,6.28);x.stroke();for(let k=0;k<12;k++){const a=k/12*6.28+t*.3;x.beginPath();x.moveTo(860+Math.cos(a)*56,330+Math.sin(a)*56);x.lineTo(860+Math.cos(a)*76,330+Math.sin(a)*76);x.stroke()}
  x.beginPath();x.moveTo(78,1180);x.lineTo(240,1010);x.lineTo(400,1180);x.lineTo(560,1040);x.lineTo(720,1180);x.lineTo(880,1020);x.lineTo(1002,1140);x.stroke();
  x.fillStyle='#9b5226';x.fillRect(74,1180,932,210);x.fillStyle='rgba(253,243,224,.5)';for(let i=0;i<30;i++){x.beginPath();x.arc(100+i*31,1210+(i%3)*40,3,0,6.28);x.fill()}x.restore()}
function fig(im,cx,feet,w,l,o={}){if(l<=0)return;const p=back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet+(o.bob?Math.sin((o.t||0)*o.bob)*6:0));if(o.rot)x.rotate(o.rot);x.scale(p*(o.flip?-1:1),p);x.globalAlpha=(o.a??1)*cl(l/.1);
  x.fillStyle='rgba(60,25,0,.25)';x.beginPath();x.ellipse(0,0,w*.42,w*.07,0,0,6.28);x.fill();x.shadowColor='rgba(60,25,0,.3)';x.shadowBlur=16;x.shadowOffsetY=8;x.drawImage(im,-w/2,-h,w,h);x.restore()}
function halo(cx,cy,r,t,a=1){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createRadialGradient(cx,cy,10,cx,cy,r);g.addColorStop(0,'rgba(255,250,210,.95)');g.addColorStop(.5,'rgba(255,214,90,.55)');g.addColorStop(1,'rgba(255,190,40,0)');x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r);
  x.strokeStyle='rgba(255,240,170,.8)';x.lineWidth=6;for(let k=0;k<16;k++){const an=k/16*6.28+t*.4;x.beginPath();x.moveTo(cx+Math.cos(an)*r*.45,cy+Math.sin(an)*r*.45);x.lineTo(cx+Math.cos(an)*r*.78,cy+Math.sin(an)*r*.78);x.stroke()}x.restore()}
function sunPaper(cx,cy,r,t,p=1){if(p<=0)return;x.save();x.translate(cx,cy);x.scale(back(p),back(p));x.rotate(t*.35);for(let k=0;k<14;k++){x.rotate(6.28/14);x.fillStyle=k%2?'#ffb703':'#ffd23f';x.beginPath();x.moveTo(-r*.2,-r*.9);x.lineTo(0,-r*1.5);x.lineTo(r*.2,-r*.9);x.closePath();x.fill()}
  x.shadowColor='rgba(120,60,0,.3)';x.shadowBlur=18;x.fillStyle='#fff3b0';x.beginPath();x.arc(0,0,r,0,6.28);x.fill();x.shadowColor='transparent';x.fillStyle='#ffd23f';x.beginPath();x.arc(0,0,r*.8,0,6.28);x.fill();x.restore()}
const R=k=>P[k];
// ---------- scenes ----------
// S1 hook: golden Jejuri hill already built, devotees throwing haldi
function S1(lt,t){const k=eio(lt/8);const pz=punch(lt,R(2))+punch(lt,R(3))+punch(lt,R(4))+punch(lt,R(5),.07);
  d3f(99,t,{el:.06,dist:.92-.12*k-pz,az:-.1+.12*k,lx:0,ly:.6-.3*k},{over:{rider:{hide:1},dog:{hide:1}}});
  const [ax,ay]=D3.project('jejuri','dev1',1.0),[bx,by]=D3.project('jejuri','dev2',1.0);
  for(let j=0;j<5;j++){haldi(ax+30,ay-60,((lt-.2-j*1.6)%3.2+3.2)%3.2,22,1);haldi(bx-30,by-60,((lt-1.0-j*1.6)%3.2+3.2)%3.2,22,1)}
  floatDust(t,50,.7);haze(.25+.35*cl((lt-R(5))/.5));
  tape('पूरा शहर सोने जैसा पीला! 💛',480,250,64,cl(lt/.25+.6),{seed:3});
  [['सीढ़ियाँ 💛',2,250,420],['दीवारें 💛',3,820,470],['चेहरे 💛',4,300,560]].forEach(([s,k2,cx,cy],i)=>chip(s,cx,cy,50,(lt-R(k2))/.25,'#FFD43B','#111',(i-1)*.05));
  if(lt>R(5)){haldi(540,1150,lt-R(5),40,1.4,2.4);slam('सब कुछ पीला!',540,760,96,lt-R(5),'#FFD43B')}
}
// S2 kinetic: 6 lakh people + one thing in the air
function inr(n){return n.toLocaleString('en-IN')}
function S2(lt,t){const T=k=>R(k)-R(6);kinetic(t,'#ff9f1c','#ffb547');
  tape('एक ही मेले में',480,250,60,cl(lt/.25),{seed:9,fill:'#fff'});
  const cp=eo(cl((lt-T(7)+.3)/1.3));slam('लगभग '+inr(Math.round(600000*cp/1000)*1000),540,470,104,lt-T(7)+.3,'#fff');
  chip('👥 भक्त',540,610,48,(lt-T(7))/.3,'#111','#fff',.03);
  const cols=['#ff8c1a','#d6402e','#fdf6e8','#2e9b6a','#6b3fa0'];
  for(let r=0;r<5;r++)for(let c2=0;c2<9;c2++){const i=r*9+c2,d=i*.025;const p=back((lt-.15-d)/.25);if(p<=0)continue;const px=140+c2*100+(r%2)*50,py=860+r*90+Math.abs(Math.sin(t*6+i))*-8;
    x.save();x.translate(px,py);x.scale(p,p);x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(0,46,30,8,0,0,6.28);x.fill();x.fillStyle=cols[i%5];rr(-24,0,48,46,14);x.fill();x.fillStyle=['#c98a5a','#b9784a','#e3a877'][i%3];x.beginPath();x.arc(0,-14,22,0,6.28);x.fill();
    x.fillStyle=cols[(i+2)%5];x.beginPath();x.ellipse(0,-30,24,10,0,3.14,6.28);x.fill();x.fillStyle='#14223a';x.beginPath();x.arc(-7,-14,3,0,6.28);x.arc(7,-14,3,0,6.28);x.fill();x.restore()}
  const ha=lt-T(8);if(ha>0){for(let i=0;i<5;i++)arrowL(180+i*180,1300,180+i*180,1300-260*eo(cl(ha/.5)),cl(ha/.4),'#111',12)}
  const q=lt-T(9);if(q>0){x.save();const s=back(q/.4);x.translate(540,820);x.scale(s,s);x.globalAlpha=.92;for(let i=0;i<9;i++){x.fillStyle=HCOL[i%5];x.beginPath();x.arc(Math.cos(i*.7)*140,Math.sin(i*1.3)*70,120,0,6.28);x.fill()}
    x.font=F(800,240);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.strokeStyle='#111';x.lineWidth=14;x.strokeText('?',0,10);x.fillText('?',0,10);x.restore();
    chip('एक ही चीज़!',540,1060,58,(q-.3)/.3,'#111','#FFD43B',-.03)}
}
// S3 name: diorama re-pops, Khandoba arrives
function S3(lt,t){const T=k=>R(k)-R(10);const bl=1.0+lt*1.3,k=eio(lt/4.3);
  d3f(bl,t,{el:.1-.05*k,dist:1.06-.1*k,az:.14-.2*k,lx:.1,ly:.6},{over:{rider:{l:lt-T(11)+.2},dog:{l:lt-T(11)-.1}}});floatDust(t,30,.6);
  chip('📍 पुणे के पास, महाराष्ट्र',480,410,46,(lt-.1)/.3,'#fff','#111',.03);
  tape('सोन्याची जेजुरी 💛',480,250,92,cl((lt-T(11))/.3),{seed:11});
  if(lt>T(11))haldi(540,700,lt-T(11),30,1.2);
  if(lt>T(12)){const [rx,ry]=D3.project('jejuri','rider',1.0);chip('खंडोबा 🐎',rx-20,ry-90,52,(lt-T(12)-.2)/.3,'#d6402e','#fff',-.04)}
}
// S4 question
function S4(lt,t){const T=k=>R(k)-R(13);dots('#e09a2a','#fff3d6');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#ffcf5a');g.addColorStop(1,'#e8a23a');x.fillStyle=g;x.fillRect(x0,y0,w,h);
    x.drawImage(IMG.hill,0,0,1100,1000,x0-60,y0+h-560,w+120,560*1.0);const s=.85;x.drawImage(IMG.dev1,x0+w/2-210*s-60,y0+h-640*s+20,420*s,640*s);haldi(x0+w/2-20,y0+h-420,(lt%2.4),20,.7)},330,880,54,560);
  tape('ये पीला रंग क्यों? 🤔',480,215,64,cl(lt/.3),{seed:21});
  qmarks(lt,[[700,470,.2],[960,560,-.25],[975,800,.1]]);
  {const p=back((lt-.35)/.4);if(p>0){const kw=280*p,kh=kw*740/660,bob=Math.sin(lt*3.2)*8;x.save();x.translate(830,1170+bob);x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=18;x.shadowOffsetY=10;x.drawImage(IMG.rider,-kw/2,-kh,kw,kh);x.restore()}}
  tape('कमेंट में लिखो! ✍️',480,1300,54,cl((lt-T(14))/.3),{fill:'#fff',seed:23,rot:.03});
  const a=T(15)-.35,b=T(18);if(lt>a&&lt<b+.2)subCTA(lt-a,470,1180);
  chip('जवाब: एक युद्ध की जीत 👇',480,1180,46,(lt-b-.3)/.3,'#FFD43B','#111',-.02);
}
// S5 reveal: bhandara = turmeric
function S5(lt,t){const T=k=>R(k)-R(20);kinetic(t,'#ffd23f','#ffe27a','rgba(160,90,0,.12)');
  const bp=back((lt-.05)/.4);if(bp>0){x.save();x.translate(540,1120);x.scale(bp,bp);x.fillStyle='rgba(90,40,0,.25)';x.beginPath();x.ellipse(0,10,300,40,0,0,6.28);x.fill();x.drawImage(IMG.bowl,-300,-410);x.restore()}
  haldi(540,760,(lt%1.6),26,.9,1.6);
  slam('भंडारा',540,420,130,lt-.05,'#fff');
  if(lt>T(21)-.1){slam('= हल्दी! 💛',540,580,104,lt-T(21)+.1,'#ffffff');const rp=back((lt-T(21))/.35);if(rp>0){x.save();x.translate(250,1200);x.rotate(-.2);x.scale(rp,rp);x.drawImage(IMG.root,-160,-90);x.restore();x.save();x.translate(840,1220);x.rotate(.25);x.scale(rp*.8,rp*.8);x.drawImage(IMG.root,-160,-90);x.restore()}}
}
// S6 legend: Mani & Malla trouble the sages (folk panel)
function S6(lt,t){const T=k=>R(k)-R(22);folk(t);
  tape('कहते हैं...',480,250,62,cl(lt/.3),{seed:31,fill:'#fff'});
  fig(IMG.mani,320,1180,390,lt-T(23)+.7,{bob:3,t});fig(IMG.malla,760,1180,390,lt-T(23)+.45,{bob:3.4,t,flip:1});
  chip('मणि',330,500,52,(lt-T(23)+.6)/.3,'#5d9a4a','#fff',-.04);chip('मल्ल',740,500,52,(lt-T(23)+.35)/.3,'#8a6ac0','#fff',.04);
  const s=lt-T(24);if(s>0){fig(IMG.sage,170,1360,200,s,{rot:-.05});fig(IMG.sage,900,1360,190,s-.15,{rot:.05,flip:1});chip('ऋषि परेशान 😟',540,1290,46,(s-.2)/.3,'#fff','#111',.02);
    x.save();x.strokeStyle='#fdf3e0';x.lineWidth=5;for(let i=0;i<3;i++){const sx=170+Math.sin(t*20+i)*4;x.beginPath();x.moveTo(sx-60,1100-i*20);x.lineTo(sx-80,1090-i*20);x.stroke()}x.restore()}
}
// S7 Shiva -> Martand Bhairav (Khandoba), six-day battle, victory on Champa Shashti
function S7(lt,t){const T=k=>R(k)-R(25);folk(t);
  const tr=T(26)+.3;const sa=cl(lt/.3)*(1-cl((lt-tr)/.4));
  if(sa>0){halo(540,800,420,t,sa);x.save();x.globalAlpha=sa;fig(IMG.shiva,540,1180,380,lt+.4);x.restore();chip('शिव जी 🔱',540,420,50,lt/.3*(sa>.5?1:0),'#2f5aa8','#fff',.03)}
  const kp=lt-tr;const fight=T(28)-.1;
  if(kp>0){const mv=eio(cl((lt-fight)/.6));const rx=540-190*mv,rw=560-120*mv;halo(rx,880,460-80*mv,t,cl(kp/.4));
    if(kp<.5){x.save();x.fillStyle=`rgba(255,250,220,${(1-kp/.5)*.9})`;x.fillRect(0,0,W,H);x.restore()}
    fig(IMG.rider,rx,1200,rw,kp,{bob:2.2,t});fig(IMG.dog,rx+rw*.32,1250,150,kp-.3);
    if(lt<fight)tape('मार्तंड भैरव = खंडोबा',480,250,62,cl((lt-T(27))/.3),{seed:41});else tape('छह दिन युद्ध ⚔️',480,250,66,cl((lt-fight)/.3),{seed:43})}
  if(lt>fight){const df=T(30);const kneel=eio(cl((lt-df)/.5));
    fig(IMG.mani,720,1190+40*kneel,250*(1-.15*kneel),lt-fight,{rot:.25*kneel,flip:1});fig(IMG.malla,900,1200+40*kneel,240*(1-.15*kneel),lt-fight-.15,{rot:.3*kneel,flip:1});
    if(lt<df){for(let i=0;i<3;i++){const ph=((lt*3+i*.33)%1);if(ph<.35)sparkles(640,820+i*40,60+ph*120,t,6,'#fff6c8')}}
    // six day boxes
    for(let d=0;d<6;d++){const dl=lt-fight-.15-d*((T(29)-fight)/6);const isS=d===5&&lt>T(29)-.1;chip('दिन '+(d+1),180+d*126,440,40,dl/.25,isS?'#d6402e':'#fff',isS?'#fff':'#111',(d%2-.5)*.08)}
    chip('चंपा षष्ठी 🚩',810,530,50,(lt-T(29)+.1)/.3,'#d6402e','#fff',.04);
    if(lt>df){chip('✓ असुर हार गए!',540,1300,54,(lt-df-.1)/.3,'#2e9b6a','#fff',-.03);sparkles(540,800,320,t,10)}}
}
// S8 sun = gold = haldi
function S8(lt,t){const T=k=>R(k)-R(31);kinetic(t,'#ffb703','#ffc93c','rgba(140,70,0,.12)');
  sunPaper(540,480,120,t,(lt+.3)/.4);halo(540,1000,520,t,cl((lt+.2)/.4));
  fig(IMG.rider,540,1260,500,lt+.3,{bob:2,t});
  chip('☀️ सूरज जैसा सुनहरा',480,700,52,(lt-T(32)+.3)/.3,'#fff','#111',-.03);
  const dv=lt-T(33);if(dv>0){fig(IMG.dev1,150,1380,230,dv,{bob:3,t});fig(IMG.dev2,920,1380,220,dv-.15,{bob:3.3,t,flip:1});
    for(let j=0;j<3;j++){haldi(190,1090,((dv-j*.8)%2.4+2.4)%2.4*(dv>j*.8?1:0)+.001,24,1.1);haldi(880,1100,((dv-.4-j*.8)%2.4+2.4)%2.4*(dv>.4+j*.8?1:0)+.001,24,1.1)}}
  if(lt>T(35)-.1){x.save();x.translate(540,1560);tape('☀️ = 💛 हल्दी = ✨ सोना',0,0,54,cl((lt-T(35)+.1)/.3),{seed:51,fill:'#fff'});x.restore()}
  floatDust(t,40,.6);
}
// S9 calendar: Champa Shashti 15 December
function S9(lt,t){const T=k=>R(k)-R(36);kinetic(t,'#d6402e','#e2553f','rgba(0,0,0,.1)');
  const p=back((lt+.35)/.4);if(p>0){x.save();x.translate(420,800);x.rotate(-.04);x.scale(p,p);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=26;x.shadowOffsetY=14;x.fillStyle='#fffaf0';rr(-280,-330,560,640,30);x.fill();x.shadowColor='transparent';
    x.fillStyle='#b22d2d';rr(-280,-330,560,150,30);x.fill();x.fillRect(-280,-230,560,50);x.fillStyle='#fff';x.font=F(800,64);x.textAlign='center';x.textBaseline='middle';x.fillText('दिसंबर 2026',0,-250);
    x.fillStyle='#555';[-160,0,160].forEach(dx=>{x.beginPath();x.arc(dx,-330,16,0,6.28);x.fill()});
    const n=lt<T(37)?Math.min(15,Math.floor(1+lt*14/Math.max(.3,T(37)))):15;x.fillStyle='#111';x.font=F(800,300);x.fillText(String(n),0,40);x.font=F(800,48);x.fillStyle='#b22d2d';x.fillText('मंगलवार',0,230);x.restore()}
  tape('इस साल चंपा षष्ठी',480,250,62,cl((lt+.3)/.3),{seed:61,fill:'#FFD43B'});
  const s=lt-T(37);if(s>0){const sp=back(s/.3);x.save();x.translate(250,1130);x.rotate(-.18);x.scale(sp*.85,sp*.85);x.strokeStyle='#ffd23f';x.lineWidth=12;x.beginPath();x.arc(0,0,130,0,6.28);x.stroke();x.fillStyle='rgba(214,64,46,.9)';x.fill();x.fillStyle='#fff';x.font=F(800,46);x.textAlign='center';x.textBaseline='middle';x.fillText('चंपा',0,-24);x.fillText('षष्ठी',0,32);x.restore()}
  fig(IMG.rider,860,1290,300,lt-.3,{bob:2,t,flip:1});
}
const OAT=P[38]-.1,OC={c:P[39]-OAT,n:P[40]-OAT,s:P[41]-OAT-.3,e:P[43]-OAT,cmt:'येळकोट येळकोट जय मल्हार'};
function S10(lt,t){outroCTA(lt,t,f=>{d3f(99,t,{el:.06,dist:.92,az:-.1+.05*Math.sin(lt*.3),ly:.6},{over:{rider:{hide:true},dog:{hide:true}},fold:f});
    floatDust(t,40,.6);const [ax,ay]=D3.project('jejuri','dev1',1.0);haldi(ax+30,ay-60,(lt%2.6),20,1);
    const p=back((lt-.2)/.5);if(p>0){x.save();x.translate(870,1745+5*Math.sin(lt*2.2));x.scale(.8*p,.8*p);x.fillStyle='rgba(60,25,0,.25)';x.beginPath();x.ellipse(0,0,240,30,0,0,6.28);x.fill();x.drawImage(IMG.rider,-330,-740);x.restore();
      }},OC)}
const SCN=[{at:0,f:S1},{at:P[6]-.1,f:S2,tr:'flash',d:.3},{at:P[10]-.1,f:S3,tr:'wave',d:.6},{at:P[13]-.1,f:S4,tr:'slide',d:.5},
  {at:P[20]-.1,f:S5,tr:'wave',d:.6},{at:P[22]-.1,f:S6,tr:'tear',d:.5},{at:P[25]-.1,f:S7,tr:'flash',d:.35},{at:P[31]-.05,f:S8,tr:'iris',d:.45},{at:P[36]-.1,f:S9,tr:'blinds',d:.5},{at:P[38]-.1,f:S10,tr:'wave',d:.6}];
function events(){
  ev(.02,'boom',.3);ev(.05,'tape');ev(.3,'whoosh',.4);[2,3,4].forEach(k=>ev(P[k],'slap'));ev(P[5],'stamp',.6);ev(P[5]+.05,'whoosh',.5);ev(P[5]+.1,'sparkle',.6);
  ev(P[6]-.3,'whoosh',.5);ev(P[6],'tape');for(let i=0;i<10;i++)ev(P[6]+.15+i*.1,'pop',.3);ev(P[7]-.3,'riser',.5);ev(P[7]+.9,'stamp',.6);ev(P[8],'whoosh',.5);ev(P[9],'boom',.4);ev(P[9]+.3,'slap');
  ev(P[10]-.5,'wave',.5);buildEv('jejuri',P[10]-.1-1.0/1.3,1/1.3);ev(P[10]+.1,'slap');ev(P[11],'tape');ev(P[11],'sparkle',.6);ev(P[12],'trumpet',.4);ev(P[12]+.2,'pop');
  ev(P[13]-.5,'page');ev(P[13],'tape');[.4,.6,.8].forEach(d=>ev(P[13]+d,'pop'));ev(P[14],'tape');ev(P[15]-.35,'click');ev(P[15],'bell');ev(P[18]-.9,'riser');ev(P[18]+.3,'slap');
  ev(P[20]-.5,'wave',.5);ev(P[20],'stamp',.7);ev(P[20]+.1,'whoosh',.5);ev(P[21],'stamp',.6);ev(P[21]+.05,'sparkle',.6);
  ev(P[22]-.5,'rip');ev(P[22],'tape');ev(P[23],'pop');ev(P[23]+.3,'pop');ev(P[23],'rumble',.35);ev(P[24],'slap');
  ev(P[25]-.3,'flip');ev(P[25],'shankh',.5);ev(P[26]+.3,'boom',.5);ev(P[26]+.3,'sparkle');ev(P[27],'tape');ev(P[28],'trumpet',.4);for(let i=0;i<6;i++)ev(P[28]+.05+i*((P[29]-P[28])/6),'stamp',.35);ev(P[29],'stamp',.6);ev(P[30],'boom',.4);ev(P[30]+.1,'sparkle');
  ev(P[31]-.5,'whoosh',.5);ev(P[31],'swell',.5);ev(P[32],'slap');ev(P[33],'pop');ev(P[33]+.15,'pop');ev(P[33]+.2,'whoosh',.4);ev(P[35],'tape');ev(P[35]+.1,'sparkle',.6);
  ev(P[36]-.4,'flip');ev(P[36],'tape');for(let i=0;i<10;i++)ev(P[36]+.1+i*.13,'tick',.5);ev(P[37],'stamp',.7);
  outroEv(OAT,OC);
}

// override: comment bubble with auto-fit text (long comment)
function cmtBubble(l,txt,cx,cy){if(l<=0)return;const p=back(l/.35);const n=Math.floor(cl((l-.3)/1.0)*[...txt].length);const shown=[...txt].slice(0,n).join('');
  x.save();x.translate(cx,cy);x.scale(p,p);x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=18;x.shadowOffsetY=8;x.fillStyle='#fff';rr(-330,-70,660,140,28);x.fill();x.shadowColor='transparent';
  x.save();x.beginPath();x.arc(-260,0,44,0,6.28);x.clip();x.fillStyle='#2a1030';x.fillRect(-304,-44,88,88);x.drawImage(IM.logo,-300,-40,80,80);x.restore();
  x.textAlign='left';x.textBaseline='middle';x.fillStyle='#777';x.font=F(800,26);x.fillText('@आप  •  अभी',-195,-30);
  x.font=F(800,44);const fw=x.measureText(txt).width,fs=Math.min(44,44*400/fw);x.fillStyle='#111';x.font=F(800,fs);x.fillText(shown+((l*2|0)%2&&n<[...txt].length?'|':''),-195,18);
  const hp=l-1.5;if(hp>0){const s=back(hp/.3);x.save();x.translate(275,20);x.scale(s,s);x.font=F(800,44);x.textAlign='center';x.fillText('❤️',0,0);x.restore()}
  x.restore()}
