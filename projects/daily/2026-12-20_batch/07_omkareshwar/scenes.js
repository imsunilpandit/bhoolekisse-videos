var BIGF=1,CAPY=1420;
// 07 Omkareshwar — Mandhata island in the Narmada said to look like ॐ from above; shayan aarti: swing, bed and chaupar laid out every night — trend26.
// PALETTE: Narmada jade-blue + basalt + night-sanctum silver/lamp gold. Signature: a top-down river where the island glows into the ॐ shape.
TONE={warm:'rgba(255,170,100,.10)',shadow:'rgba(10,40,60,.24)',k:1};CAPC=['#FFD25A','#6FD8E8'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[17],OUTRO=P[43];
KEYW=['टापू','ॐ','महादेव','सोने','पलंग','चौपड़','मध्य','नर्मदा','ओंकारेश्वर','बारह','मांधाता','धारा','तपस्या','कावेरी','घेरती','इक्ष्वाकु','कठोर','शयन','चांदी','झूला,','पासे','बिखरे','पार्वती'];
// ---- characters ----
function jata(col='#1a1410'){return (g,u,sp,rx,ry)=>{RH.short(col)(g,u,sp,rx,ry);
  let gr=g.createLinearGradient(0,-ry*1.7,0,-ry*.8);gr.addColorStop(0,shd(col,.22));gr.addColorStop(1,col);g.fillStyle=gr;g.beginPath();g.ellipse(0,-ry*1.2,rx*.55,ry*.46,0,0,2*PI);g.fill();
  g.strokeStyle=rgba('#ffffff',.14);g.lineWidth=u*.014;for(let i=0;i<4;i++){g.beginPath();g.ellipse(0,-ry*1.2,rx*(.5-i*.1),ry*(.4-i*.08),0,PI*1.1,PI*1.9);g.stroke()}
  g.fillStyle='#c9a227';g.fillRect(-rx*.5,-ry*.86,rx,u*.035);
  const mx=rx*.42,my=-ry*1.42,r=u*.075;g.fillStyle='#f6f2dc';g.beginPath();g.arc(mx,my,r,PI*.3,PI*1.7,false);g.arc(mx+r*.5,my,r*.82,PI*1.62,PI*.38,true);g.closePath();g.fill();
  const ey=-ry*.05;g.strokeStyle='#f4f0e6';g.lineWidth=u*.016;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-rx*.5,ey-u*.13-i*u*.028);g.quadraticCurveTo(0,ey-u*.145-i*u*.028,rx*.5,ey-u*.13-i*u*.028);g.stroke()}
  g.fillStyle='#c0181a';g.beginPath();g.ellipse(0,ey-u*.16,u*.012,u*.02,0,0,2*PI);g.fill()}}
const SHIVA=person({skin:'#7690b2',top:'bare',bottom:'dhoti',botCol:'#d0a058',border:'#7a4a1a',waist:'#8a5a2a',crown:jata(),kundal:1,necklace:'#5a3020',armband:'#8a6a4a',garland:1,browCol:'#14100c'});
const PARV=person({female:1,skin:'#dba274',top:'blouse',topCol:'#1f6a8a',bottom:'saree',botCol:'#c81e3a',border:'#f0c020',pallu:'#e0402a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',crown:tiara('#d4a017'),bangle:'#d4a017',kundal:1});
const KING=person({skin:'#b9825a',top:'bare',bottom:'dhoti',botCol:'#e8c040',border:'#a01a2a',waist:'#a01a2a',crown:mukut('#d8b030','#1a6a9a'),kundal:1,necklace:'#d4a017',armband:'#d4a017',hair:RH.short('#14100c'),mous:'#14100c',beard:'#1a1410',build:1.12});
const PUJ=person({skin:'#8a5a3a',top:'bare',bottom:'dhoti',botCol:'#f4ecd8',border:'#c9a227',hair:RH.bald('#1a1410'),janeu:1,tilak:'#f4f0e6',shawl:'#c8502a',prop:PROP.lamp});
const PUJ2=person({skin:'#7a4c2e',top:'bare',bottom:'dhoti',botCol:'#f0e4c8',border:'#a01a2a',hair:RH.short('#120e0c'),mous:'#120e0c',janeu:1,tilak:'#f4f0e6'});
const BHK=person({female:1,skin:'#9a6a44',top:'blouse',topCol:'#2a7a6a',bottom:'saree',botCol:'#e0802a',border:'#f0c020',pallu:'#e0602a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017'});
const LV={};const NAM={lsh:.3,lel:-2.75,rsh:.3,rel:-2.75};POSE.namaste=NAM;
function setup(){LV.sb=LIVE(SHIVA,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,1,.4));LV.ss=LIVE(SHIVA,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.12,lel:.1,head:-.05},t,2,.4));
  LV.sp=LIVE(SHIVA,(lt,t)=>idle({rsh:.42,rel:-1.35,lsh:.12,lel:.1,head:.06},t,3,.4));LV.pp=LIVE(PARV,(lt,t)=>idle({lsh:.42,lel:-1.35,rsh:.12,rel:.1,head:-.08},t,4,.4));
  LV.pn=LIVE(PARV,(lt,t)=>idle(smoothPose({},NAM,ss((lt-.3)/.6)),t,5,.5));LV.pb=LIVE(PARV,(lt,t)=>idle(smoothPose({},{lsh:.12,lel:.1,rsh:.5,rel:-1.9},ss((lt-.3)/.6)),t,6,.4));
  LV.k=LIVE(KING,(lt,t)=>Object.assign(idle(NAM,t,7,.35),{blink:.85}));LV.kb=LIVE(KING,(lt,t)=>idle(smoothPose(NAM,{lsh:.1,lel:.1,rsh:.1,rel:.1,head:-.1},ss((lt-.2)/.6)),t,8,.4));
  LV.a=LIVE(PUJ,(lt,t)=>{const c=lt*2.2;return idle({rsh:.55+.18*Math.sin(c),rel:-1.5+.2*Math.cos(c),lsh:.25,lel:-1.3,head:.05},t,9,.4)});
  LV.pj=LIVE(PUJ2,(lt,t)=>idle({rsh:.5,rel:-1.1+.15*Math.sin(t*2),lsh:.45,lel:-1.1,head:.15},t,10,.5));LV.pjn=LIVE(PUJ2,(lt,t)=>idle(smoothPose({},NAM,ss((lt-.3)/.6)),t,11,.5));
  LV.d=LIVE(BHK,(lt,t)=>idle(smoothPose({},NAM,ss((lt-.4)/.6)),t,12,.6));LV.dq=LIVE(BHK,(lt,t)=>idle({lsh:.3,lel:-1.6,rsh:.9,rel:-1.9,head:.15},t,13,.6))}
// ---- world ----
function riverTop(t,o={}){const night=o.night||0;const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,night?'#1a3040':'#2e7a8a');g.addColorStop(1,night?'#0e1e2a':'#1e5a6a');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);
  x.strokeStyle=night?'rgba(200,230,255,.18)':'rgba(230,250,255,.35)';x.lineWidth=4;x.lineCap='round';for(let i=0;i<46;i++){const yy=hash(i)*1700+120,xx=((hash(i+3)*1400+t*(70+hash(i+5)*40))%1500)-200;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+60+hash(i+1)*60,yy+Math.sin(t+i)*3);x.stroke()}
  [[-300,0,300],[1230,0,300]].forEach(()=>{});
  const bank=(y0,dir)=>{x.fillStyle=night?'#22301e':'#5a7a3a';x.beginPath();x.moveTo(-300,dir<0?-300:H+300);for(let i=0;i<=24;i++)x.lineTo(i*60-150,y0+Math.sin(i*.8+(dir<0?1:4))*36+Math.sin(i*.31)*40);x.lineTo(W+300,dir<0?-300:H+300);x.closePath();x.fill();
    x.fillStyle=night?'#30402a':'#7a9a4a';for(let i=0;i<18;i++){const px=hash(i+(dir<0?11:33))*W,py=y0+dir*(40+hash(i+5)*150);x.beginPath();x.arc(px,py,22+hash(i)*18,0,6.28);x.fill()}};
  bank(330,-1);bank(1440,1)}
const _OMC={};function omCanvas(size,night){const k=size+'_'+night;if(_OMC[k])return _OMC[k];const [c,g]=mk(size*1.3,size*1.3);const cx=size*.65,cy=size*.65;g.font=F(800,size);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  g.fillStyle=night?'#2e4a24':'#557a34';g.fillText('ॐ',cx,cy);g.globalCompositeOperation='source-atop';for(let i=0;i<60;i++){g.fillStyle=i%2?'rgba(40,70,30,.55)':'rgba(120,150,70,.4)';g.beginPath();g.arc(cx-size*.45+hash(i)*size*.9,cy-size*.45+hash(i+7)*size*.9,size*.028,0,6.28);g.fill()}
  g.globalCompositeOperation='destination-over';g.strokeStyle='#d8c48e';g.lineWidth=size*.05;g.strokeText('ॐ',cx,cy);_OMC[k]=c;return c}
function omIsland(cx,cy,size,t,o={}){const gl=o.glow||0;const c=omCanvas(size,o.night?1:0);x.drawImage(c,cx-size*.65,cy-size*.65);x.save();x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
  if(gl>0){x.save();x.globalAlpha=gl;x.shadowColor='rgba(255,210,100,1)';x.shadowBlur=40;x.strokeStyle='#ffd25a';x.lineWidth=size*.018;x.strokeText('ॐ',cx,cy);x.restore()}
  if(o.temple!==false){x.fillStyle='#f4ecd8';x.beginPath();x.moveTo(cx+size*.06,cy-size*.08);x.lineTo(cx+size*.09,cy-size*.16);x.lineTo(cx+size*.12,cy-size*.08);x.closePath();x.fill();x.fillRect(cx+size*.06,cy-size*.08,size*.06,size*.04)}
  x.restore()}
function flowArrow(pts,p,col,t){if(p<=0)return;x.save();x.strokeStyle=col;x.lineWidth=14;x.lineCap='round';x.setLineDash([40,26]);x.lineDashOffset=-t*80;x.globalAlpha=ss(p*2);x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.setLineDash([]);
  const [ax,ay]=pts[pts.length-1],[bx,by]=pts[pts.length-2],an=Math.atan2(ay-by,ax-bx);x.fillStyle=col;x.translate(ax,ay);x.rotate(an);x.beginPath();x.moveTo(24,0);x.lineTo(-20,-24);x.lineTo(-20,24);x.closePath();x.fill();x.restore()}
function sanctum(t,k=0){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,k?'#2a2236':'#2a1810');g.addColorStop(1,k?'#120e1a':'#100a06');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);glowAt(540,1000,700,k?'rgba(170,180,255,.18)':'rgba(255,160,70,.28)');
  for(let i=0;i<2;i++){const px=i?930:150;x.fillStyle=k?'#3a3446':'#4a3626';x.fillRect(px-55,240,110,1160);x.fillStyle='#c9a227';x.fillRect(px-62,240,124,20);x.fillRect(px-62,1380,124,20);for(let j=0;j<5;j++){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(px-55,320+j*210,110,8)}}
  x.fillStyle=k?'#2a2632':'#3a2a1e';x.fillRect(-300,1380,W+600,800);x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=3;for(let i=0;i<7;i++){x.beginPath();x.moveTo(-300,1420+i*i*10+i*30);x.lineTo(W+300,1420+i*i*10+i*30);x.stroke()}
  for(let i=0;i<14;i++){x.fillStyle=i%2?'#f08a20':'#f8d040';x.beginPath();x.arc(150+i*60,250+Math.sin(i*.45)*40,12,0,6.28);x.fill()}}
function bed(cx,by,s,p=1){if(p<=0)return;x.save();x.globalAlpha=ss(p);x.translate(cx,by);x.scale(s,s);const sv='#c8ccd6',dk='#7a7e8a';
  [-200,200].forEach(d=>{x.fillStyle=dk;x.fillRect(d-12,-120,24,120);x.fillStyle=sv;x.beginPath();x.arc(d,-130,16,0,6.28);x.fill()});
  x.fillStyle=sv;x.fillRect(-220,-150,440,30);x.fillStyle='#b02a3a';rr(-210,-200,420,56,18);x.fill();x.fillStyle='#e8c040';x.fillRect(-210,-160,420,8);
  x.fillStyle='#f4ecd8';rr(-190,-236,110,44,18);x.fill();x.fillStyle=sv;x.fillRect(-232,-300,22,300);x.beginPath();x.arc(-221,-306,18,0,6.28);x.fill();
  for(let i=0;i<9;i++){x.fillStyle=i%2?'#f08a20':'#ffd040';x.beginPath();x.arc(-150+i*40,-208+Math.sin(i)*4,9,0,6.28);x.fill()}x.restore()}
function chowki(cx,cy,w){x.fillStyle='#5a3418';x.fillRect(cx-w/2+20,cy,24,90);x.fillRect(cx+w/2-44,cy,24,90);x.fillStyle='#7a4a24';rr(cx-w/2,cy-20,w,40,8);x.fill();x.fillStyle='rgba(255,220,160,.2)';x.fillRect(cx-w/2+10,cy-18,w-20,6)}
function chaupar(cx,cy,s,p=1,sc=0,t=0){if(p<=0)return;x.save();x.globalAlpha=ss(p);x.translate(cx,cy);x.scale(s,s*.5);const C=['#c0302a','#2a6aa8','#e0a020','#2a8a4a'];
  x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-190,-50,380,120);
  [[-60,-200,120,140],[-60,60,120,140],[-200,-60,140,120],[60,-60,140,120]].forEach(([a,b,w,h],i)=>{x.fillStyle=C[i];x.fillRect(a,b,w,h);x.strokeStyle='rgba(255,240,200,.7)';x.lineWidth=3;for(let k=1;k<3;k++){if(w<h){x.beginPath();x.moveTo(a+w*k/3,b);x.lineTo(a+w*k/3,b+h);x.stroke()}else{x.beginPath();x.moveTo(a,b+h*k/3);x.lineTo(a+w,b+h*k/3);x.stroke()}}});
  x.fillStyle='#f0d890';x.fillRect(-60,-60,120,120);x.restore();
  const dice=sc>0?[[-150-sc*40,-10+sc*40,.6],[120+sc*60,30-sc*10,-.4],[-30+sc*10,80+sc*30,1.1]]:[[-24,-8,.1],[0,6,-.1],[24,-6,.2]];
  dice.forEach(([a,b,r],i)=>{x.save();x.globalAlpha=ss(p);x.translate(cx+a*s,cy+b*s*.6);x.rotate(r);x.fillStyle='#f4ecd8';rr(-26*s,-10*s,52*s,20*s,5*s);x.fill();x.strokeStyle='#5a4a3a';x.lineWidth=2;x.stroke();x.fillStyle='#2a1a10';for(let k=0;k<3;k++){x.beginPath();x.arc((-14+k*14)*s,0,3*s,0,6.28);x.fill()}x.restore()})}
function swing(cx,top,s,t,p=1){if(p<=0)return;const a=Math.sin(t*1.2)*.04;x.save();x.globalAlpha=ss(p);x.translate(cx,top);x.rotate(a);x.scale(s,s);x.strokeStyle='#d8dce4';x.lineWidth=6;
  [-170,170].forEach(d=>{x.beginPath();x.moveTo(d,0);x.lineTo(d,520);x.stroke();for(let k=0;k<12;k++){x.beginPath();x.ellipse(d,20+k*42,6,12,0,0,6.28);x.stroke()}});
  const g=x.createLinearGradient(0,500,0,580);g.addColorStop(0,'#f4f6fa');g.addColorStop(1,'#8a909c');x.fillStyle=g;rr(-210,510,420,60,14);x.fill();x.fillStyle='#b02a3a';rr(-190,478,380,40,14);x.fill();
  for(let i=0;i<8;i++){x.fillStyle='#d8dce4';x.beginPath();x.arc(-180+i*51,575,8,0,6.28);x.fill()}x.restore()}
function islandSide(t,k=0){skyV(k==1?['#1e1a3a','#6a3a5a','#e0784a','#f4b878']:(k==2?['#0e1428','#1a2a4a','#2a3a5a','#3a4a6a']:['#5a9ac8','#9ac8e0','#e0eee8','#f0e8d0']));
  if(k==2){for(let i=0;i<40;i++){x.fillStyle='rgba(255,255,240,'+(.4+.4*hash(i+2))+')';x.beginPath();x.arc(hash(i)*W,hash(i+5)*700,1.5+hash(i+1)*2,0,6.28);x.fill()}x.fillStyle='#fff8e0';x.beginPath();x.arc(820,330,48,0,6.28);x.fill()}
  else glowAt(k?540:830,k?980:340,420,k?'rgba(255,150,80,.55)':'rgba(255,250,210,.5)');
  x.fillStyle=k==2?'#1a2218':'#4a5a3a';x.beginPath();x.moveTo(-100,1180);x.quadraticCurveTo(200,820,520,780);x.quadraticCurveTo(820,800,1180,1180);x.closePath();x.fill();
  x.save();x.translate(560,800);x.fillStyle=k==2?'#cfc8b8':'#f0e8d8';x.fillRect(-90,-40,180,60);x.beginPath();x.moveTo(-60,-40);x.quadraticCurveTo(-40,-200,0,-250);x.quadraticCurveTo(40,-200,60,-40);x.closePath();x.fill();x.fillStyle='#e0a020';x.fillRect(-3,-300,6,55);x.fillStyle='#e8501a';x.beginPath();x.moveTo(3,-300);x.lineTo(56+Math.sin(t*4)*6,-284);x.lineTo(3,-268);x.fill();x.restore();
  for(let i=0;i<10;i++){x.fillStyle=k==2?'#cabfa8':'#d8ccb0';x.fillRect(200+i*30,1080-i*14,40,10)}
  river(t,1180,k==2?'#2a3a5a':'#3a8a9a',k==2?'#0e1a2a':'#1a4a5a',5);
  ghatSteps(1500,k==2?'#6a6050':'#b8a080',k==2?'#4a4438':'#8a7458')}
function boat(cx,cy,s,t){x.save();x.translate(cx,cy+Math.sin(t*2+cx)*4);x.scale(s,s);x.fillStyle='#6a3a1a';x.beginPath();x.moveTo(-120,0);x.quadraticCurveTo(0,50,120,0);x.lineTo(100,-18);x.lineTo(-100,-18);x.closePath();x.fill();x.fillStyle='#8a5028';x.fillRect(-100,-22,200,8);x.restore()}
function qMark(cx,cy,lt,size=150){x.save();x.font=F(900,size);x.textAlign='center';x.fillStyle=CAPC[0];x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=18;x.globalAlpha=ss((lt-.3)/.4);x.fillText('?',cx+Math.sin(lt*3)*8,cy);x.restore()}
function floatDiya(t,n=9){for(let i=0;i<n;i++){const px=((hash(i)*W+t*18)%(W+200))-100,py=1260+hash(i+3)*180;diya(px,py,.9,t,i)}}
// ---- scenes ----
function S1(lt,t){const T=R(3),g1=ss((lt-R(1))/.8),g2=ss((lt-R(2))/.5);kb(lt,T,1.18,1.0,540,900,540,900,()=>{riverTop(t);omIsland(540,900,720,t,{glow:g1*.5+g2*.5})});
  if(g2>0)lab('ऊपर से — ॐ',540,1230,52,g2,CAPC[0]);
  tape(lt<R(1)?'नदी के बीच एक टापू…':(lt<R(2)?'जिसका आकार…':'ॐ जैसा!'),540,250,72,cl(.4+lt/.25))}
function S2(lt,t){const T=R(6)-R(3),s=R(4)-R(3);kb(lt,T,1.0,1.08,540,920,540,880,()=>{sanctum(t,1);bed(760,1380,1.0,ss((lt-.2)/.5));const a=ss((lt-s+.3)/.7);if(a>0){x.save();x.globalAlpha=a;glowAt(360,850,520,'rgba(190,200,255,.45)');x.restore();putLive(LV.sb,lt-s,t,330,1500,620,a)}});
  if(lt>s)lab('महादेव',330,470,56,(lt-s)/.35,CAPC[1]);tape(lt<s?'और कहते हैं…':'हर रात सोने आते हैं!',540,250,70,cl(lt/.25))}
function S3(lt,t){const T=R(9)-R(6),b=R(7)-R(6),c=R(8)-R(6);kb(lt,T,1.06,1.0,540,940,540,980,()=>{sanctum(t,0);bed(330,1400,1.0,ss((lt-b+.3)/.5));putLive(LV.pj,lt,t,880,1500,500,1);chaupar(600,1520,1.0,ss((lt-c+.3)/.5),0,t)});
  if(lt>b)lab('पलंग',330,600,52,(lt-b)/.3,'#F7EBD3');if(lt>c)lab('चौपड़',620,600,52,(lt-c)/.3,'#F7EBD3');tape(lt<b?'रोज़ रात…':(lt<c?'पलंग सजता है':'चौपड़ बिछती है!'),540,250,70,cl(lt/.25))}
function S4(lt,t){const T=R(12)-R(9),m=R(10)-R(9)+.2;
  if(lt<m){skyV(['#1a2a3a','#2a4a5a']);x.fillStyle='rgba(10,20,30,.4)';x.fillRect(0,0,W,H);indiaMap(540,860,640,lt/.9,[.34,.45],'खंडवा • मध्य प्रदेश');tape('मध्य प्रदेश',540,250,78,cl(lt/.25));return}
  const l=lt-m;kb(l,T-m+.4,1.14,1.0,540,900,540,960,()=>{islandSide(t,0);boat(250,1300,1,t);boat(830,1360,.9,t);putLive(LV.d,l,t,880,1500,440,1)});
  lab('नर्मदा',230,1210,46,(l-.2)/.3,CAPC[1]);tape(l<R(11)-R(10)-.2?'नर्मदा के बीच…':'ओंकारेश्वर ज्योतिर्लिंग',540,250,68,cl(l/.25))}
function S5(lt,t){const T=R(15)-R(12),m=R(13)-R(12);
  if(lt<m){kb(lt,m+.3,1.0,1.06,540,900,540,880,()=>{sanctum(t,0);shivling(540,1380,1.5,.8);for(let i=0;i<5;i++)diya(170+i*185,1450,1.0,t,i)});countTo(12,'',540,520,190,(lt-.1)/(m-.4));lab('ज्योतिर्लिंग',540,660,54,(lt-.4)/.3,'#F7EBD3');tape('बारह में से एक',540,250,72,cl(lt/.25));return}
  const l=lt-m;kb(l,T-m,1.1,1.0,540,880,540,920,()=>{islandSide(t,0);boat(300,1320,1,t)});factCard('1','मांधाता पर्वत',540,560,(l-(R(14)-R(13)))/.4,48);tape('और ये टापू…',540,250,72,cl(l/.25))}
function S6(lt,t){const T=R(17)-R(15);kb(lt,T,1.0,1.1,540,820,540,760,()=>{riverTop(t);omIsland(760,760,420,t,{glow:.4});x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,W,H);putLive(LV.dq,lt,t,380,1500,700,1)});
  qMark(880,560,lt);tape(lt<R(16)-R(15)?'तो एक टापू…':'ॐ आकार कैसे?',540,250,74,cl(lt/.25))}
function S7(lt,t){const T=R(22)-R(17),n=R(18)-R(17),k=R(19)-R(17),c=R(20)-R(17);
  if(lt<k){kb(lt,k+.3,1.08,1.0,540,900,540,900,()=>{riverTop(t);omIsland(540,900,600,t,{glow:.3})});flowArrow([[120,1250],[540,1280],[960,1250]],(lt-n)/.4,CAPC[1],t);tape(lt<n?'क्योंकि जवाब…':'नर्मदा की धारा',540,250,72,cl(lt/.25));return}
  const l=lt-k;kb(l,T-k,1.08,1.0,540,900,540,960,()=>{islandSide(t,1);putLive(LV.k,l,t,330,1500,640,1)});
  lab('राजा मांधाता',330,470,56,(l-.2)/.3,CAPC[0]);tape(lt<c?'और एक राजा की तपस्या':(lt<R(21)-R(17)?'जवाब? कमेंट करें':'नर्मदा के पावन किस्से'),540,250,64,cl(l/.25))}
function S8(lt,t){const T=R(28)-R(22),nn=R(23)-R(22),kv=R(24)-R(22),gh=R(25)-R(22),om=R(27)-R(22);kb(lt,T,1.0,1.08,540,900,540,880,()=>{riverTop(t);omIsland(540,900,640,t,{glow:ss((lt-om)/.4)})});
  flowArrow([[90,1240],[400,1300],[700,1290],[990,1220]],(lt-nn)/.4,'#6FD8E8',t);flowArrow([[90,560],[400,500],[700,510],[990,580]],(lt-kv)/.4,'#9FE6A0',t);
  if(lt>nn)lab('नर्मदा',300,1240,46,(lt-nn)/.3,'#6FD8E8');if(lt>kv)lab('कावेरी',900,590,46,(lt-kv)/.3,'#9FE6A0');
  factCard(lt<om?'1':'2',lt<om?'दो धाराएँ • चारों ओर पानी':'ऊपर से — ॐ आकार',540,380,(lt-gh)/.4,40);tape(lt<gh?'असल में…':(lt<om?'टापू को घेरती हैं':'ॐ जैसा दिखता है'),540,250,70,cl(lt/.25))}
function S9(lt,t){const T=R(33)-R(28),k=R(29)-R(28),s=R(30)-R(28),nm=R(31)-R(28);const a=ss((lt-s-.3)/.7);
  kb(lt,T,1.06,1.0,540,920,540,960,()=>{islandSide(t,1);if(a>0){x.save();x.globalAlpha=a;glowAt(800,800,500,'rgba(255,230,160,.5)');halo(800,740,240,t);x.restore()}putLive(LV.k,lt,t,330,1500,620,1);if(a>0)putLive(LV.sb,lt-s,t,800,1500,600,a)});
  if(lt>k)lab('इक्ष्वाकु वंश',300,470,48,(lt-k)/.3,CAPC[0]);if(lt>nm)factCard('3','नाम पड़ा — मांधाता',540,580,(lt-nm)/.4,44);tape(lt<k?'कहते हैं…':(lt<nm?'शिव की कठोर तपस्या':'इसीलिए — मांधाता'),540,250,70,cl(lt/.25))}
function S10(lt,t){const T=R(37)-R(33),j=R(35)-R(33),b=R(36)-R(33);kb(lt,T,1.0,1.06,540,940,540,920,()=>{sanctum(t,0);swing(540,300,1.0,t,ss((lt-j+.3)/.6));bed(540,1390,.9,ss((lt-b)/.5));chaupar(830,1330,.8,ss((lt-b-.4)/.5),0,t);putLive(LV.a,lt,t,230,1500,560,1)});
  if(lt>j)lab('चांदी का झूला',540,440,52,(lt-j)/.3,'#E8EEF4');tape(lt<R(34)-R(33)?'शयन आरती के बाद…':(lt<j?'गर्भगृह में':'झूला • पलंग • चौपड़'),540,250,68,cl(lt/.25))}
function S11(lt,t){const T=R(41)-R(37),d=R(38)-R(37),j=R(39)-R(37);
  if(lt<j){kb(lt,j+.4,1.12,1.0,540,1200,540,1150,()=>{sanctum(t,0);glowAt(540,1100,400,'rgba(255,230,180,.25)');chowki(540,1480,560);chaupar(540,1440,1.4,1,ss((lt-d+.2)/.4),t);putLive(LV.pjn,lt,t,170,1500,480,1)});
    if(lt>d)lab('पासे बिखरे!',700,560,58,(lt-d)/.3,'#FF9A6A');tape(lt<d?'भक्त कहते हैं…':'सुबह पासे बिखरे',540,250,70,cl(lt/.25));return}
  const l=lt-j;kb(l,T-j,1.06,1.0,540,900,540,950,()=>{sanctum(t,1);glowAt(540,1000,560,'rgba(200,210,255,.35)');putLive(LV.sp,l,t,270,1500,620,1);putLive(LV.pp,l,t,810,1500,580,1);chaupar(540,1560,1.3,1,0,t)});
  lab('शिव',270,470,52,(l-.2)/.3,CAPC[1]);lab('पार्वती',810,470,52,(l-(R(40)-R(39)))/.3,CAPC[0]);tape('जैसे रात भर खेले हों',540,250,68,cl(l/.25))}
function S12(lt,t){const T=R(43)-R(41);kb(lt,T,1.0,1.08,540,860,540,800,()=>{islandSide(t,1);putLive(LV.sb,lt,t,280,1500,600,1);putLive(LV.pn,lt,t,800,1500,580,1)});
  qMark(540,560,lt,120);tape(lt<R(42)-R(41)?'ॐ के आकार का टापू…':'ये बात पता थी?',540,250,72,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{x.save();x.translate(0,170);islandSide(t,1);floatDiya(t);x.restore();putLive(LV.sb,9,t,280,1500,600,1);putLive(LV.pb,9,t,800,1500,580,1)},{cmt:'ॐ',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(43)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'dip',d:.5},{at:R(6),f:S3,tr:'match',d:.5},{at:R(9),f:S4,tr:'whip',d:.4},{at:R(12),f:S5,tr:'leak',d:.5},{at:R(15),f:S6,tr:'iris2',d:.6},{at:R(17),f:S7,tr:'push',d:.5},
  {at:R(22),f:S8,tr:'fade',d:.6},{at:R(28),f:S9,tr:'leak',d:.5},{at:R(33),f:S10,tr:'dip',d:.5},{at:R(37),f:S11,tr:'whip',d:.4},{at:R(41),f:S12,tr:'iris2',d:.6},{at:R(43),f:OUT,tr:'match',d:.5}];
function events(){ev(0,'drone',.45);ev(.1,'water',.45);ev(R(1),'riser',.45);ev(R(2),'boom',.6);ev(R(2)+.05,'sparkle',.45);ev(R(3)-.3,'whoosh',.4);ev(R(4),'shankh',.45);ev(R(5),'hit',.55);ev(R(6)-.2,'whoosh',.35);ev(R(7),'pop',.45);ev(R(8),'hit',.55);ev(R(8)+.1,'tick',.4);
  ev(R(9)-.3,'whoosh',.4);ev(R(9)+.5,'tick',.4);ev(R(10)+.2,'water',.45);ev(R(11),'bell',.5);ev(R(12)-.3,'whoosh',.35);ev(R(12)+.2,'tick',.35);ev(R(13)-.3,'hit',.5);ev(R(14),'stamp',.4);ev(R(15)-.3,'whoosh',.35);ev(R(16),'hit',.55);
  ev(R(17),'drone',.45);ev(R(18),'water',.45);ev(R(19),'swell',.45);ev(R(20),'tick',.4);ev(R(22)-.3,'whoosh',.35);ev(R(23),'water',.4);ev(R(24),'water',.4);ev(R(25),'tick',.35);ev(R(27),'boom',.55);ev(R(27)+.05,'sparkle',.45);
  ev(R(28)-.3,'whoosh',.35);ev(R(29),'bell',.4);ev(R(30),'shankh',.45);ev(R(30)+.3,'sparkle',.45);ev(R(31),'hit',.5);ev(R(33)-.3,'whoosh',.35);ev(R(33),'bell',.5);ev(R(35),'sparkle',.4);ev(R(36),'pop',.45);
  ev(R(37)-.2,'whoosh',.35);ev(R(38),'hit',.6);ev(R(38)+.05,'stone',.45);ev(R(39)-.2,'whoosh',.35);ev(R(40),'sparkle',.45);ev(R(41)-.3,'whoosh',.35);ev(R(42),'tick',.4);outroHumanEv(R(43),{c:.5})}
