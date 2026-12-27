var BIGF=1,CAPY=1420;
// 10 Snakebite deaths in India (WHO/eLife 2020 study) — LOOP edit (27 Dec). PALETTE: monsoon night blue + hospital teal-white + warm window amber. Signature: the lit hospital at the end of the wet village road (S1 and OUT are the same tableau => seamless loop).
TONE={warm:'rgba(255,190,110,.08)',shadow:'rgba(8,22,40,.26)',k:1};CAPC=['#FFC94A','#7FE0C0'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[17],OUTRO=P[33];
KEYW=['अस्पताल','अट्ठावन','हज़ार','साँप','मरते','आधी','भारत','सरकारी','छोटे','सबसे','बड़ी','बारह','लाख','बीस','छूट','जवाब','तरीक़े','साढ़े','पंद्रह','चौवन','गाँवों','जून','सितंबर','बारिश','रसेल','करैत','कोबरा','चौथाई','बच्चे','झाड़-फूँक','सीधा','दर्ज','आँकड़े'];
const wrapN=(v,p)=>((v%p)+p)%p;
// ---- props + people ----
const nsLantern=(g,L,Rt,u)=>{const x0=Rt.wx,y0=Rt.wy;g.save();g.strokeStyle='#3a2a1a';g.lineWidth=u*.025;g.beginPath();g.moveTo(x0,y0);g.lineTo(x0,y0+u*.18);g.stroke();
  const gl=g.createRadialGradient(x0,y0+u*.32,2,x0,y0+u*.32,u*.55);gl.addColorStop(0,'rgba(255,210,120,.55)');gl.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=gl;g.beginPath();g.arc(x0,y0+u*.32,u*.55,0,6.28);g.fill();
  g.fillStyle='#4a3a2a';g.fillRect(x0-u*.07,y0+u*.17,u*.14,u*.03);g.fillStyle='#ffd070';g.fillRect(x0-u*.055,y0+u*.2,u*.11,u*.2);g.strokeStyle='#4a3a2a';g.lineWidth=u*.02;g.strokeRect(x0-u*.055,y0+u*.2,u*.11,u*.2);g.fillStyle='#4a3a2a';g.fillRect(x0-u*.07,y0+u*.4,u*.14,u*.025);g.restore()};
const nsBook=(g,L,Rt,u)=>{const x0=Rt.wx,y0=Rt.wy;g.save();g.translate(x0,y0-u*.1);g.rotate(-.08);g.fillStyle='#7a2a22';g.fillRect(-u*.18,-u*.5,u*.4,u*.52);g.fillStyle='#f1e8cf';g.fillRect(-u*.14,-u*.47,u*.34,u*.46);g.strokeStyle='#8a7a5a';g.lineWidth=2;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-u*.11,-u*.4+i*u*.08);g.lineTo(u*.16,-u*.4+i*u*.08);g.stroke()}g.restore()};
const FMOM=person({female:1,skin:'#a87450',top:'blouse',topCol:'#c8402a',bottom:'saree',botCol:'#2a7a8a',border:'#f0c030',pallu:'#2a7a8a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',bangle:'#c8302a'});
const FDAD=person({skin:'#8a5a3a',top:'kurta',topCol:'#b09868',bottom:'dhoti',botCol:'#e8e0cc',hair:RH.short('#14100c'),mous:'#14100c',shawl:'#6a3a2a',prop:nsLantern});
const FDAD0=person({skin:'#8a5a3a',top:'kurta',topCol:'#b09868',bottom:'dhoti',botCol:'#e8e0cc',hair:RH.short('#14100c'),mous:'#14100c',shawl:'#6a3a2a'});
const FKID=person({female:1,skin:'#a87450',top:'kurta',topCol:'#e8a82a',bottom:'pants',botCol:'#2a3a5a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1});
const CLERK=person({skin:'#9a6a46',top:'kurta',topCol:'#7a96b0',bottom:'pants',botCol:'#2a2a2a',hair:RH.short('#222018'),mous:'#222018',shoe:'#1a1410',prop:nsBook});
const CLERK0=person({skin:'#9a6a46',top:'kurta',topCol:'#7a96b0',bottom:'pants',botCol:'#2a2a2a',hair:RH.short('#222018'),mous:'#222018',shoe:'#1a1410'});
const RSCH=person({female:1,skin:'#b07a52',top:'kurta',topCol:'#f2f2ee',bottom:'pants',botCol:'#2a3a5a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),shoe:'#2a2018'});
const LV={};
function setup(){
  LV.mom=LIVE(FMOM,(lt,t)=>idle({head:-.04,lsh:.12,lel:.1,rsh:.12,rel:.1},t,1,.6));
  LV.dad=LIVE(FDAD,(lt,t)=>idle({rsh:.4,rel:-1.35,lsh:.12,lel:.1},t,2,.6));
  LV.kid=LIVE(FKID,(lt,t)=>idle({rsh:.12,rel:.1,lsh:.12,lel:.1},t,3,.6));
  LV.momq=LIVE(FMOM,(lt,t)=>idle({head:-.14,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,4,.6));
  LV.dad0=LIVE(FDAD0,(lt,t)=>idle({rsh:.12,rel:.1,lsh:.12,lel:.1,head:.05},t,5,.6));
  LV.kidq=LIVE(FKID,(lt,t)=>idle({head:.1,rsh:.3,rel:-1.5,lsh:.12,lel:.1},t,6,.6));
  LV.ck=LIVE(CLERK,(lt,t)=>idle(smoothPose({},POSE.thali,ss((lt-.2)/.5)),t,7,.6));
  LV.ckq=LIVE(CLERK0,(lt,t)=>idle({head:.12,rsh:.3,rel:-1.6,lsh:.25,lel:-.2},t,8,.6));
  LV.rs=LIVE(RSCH,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.6)),t,9,.6));
  LV.rsq=LIVE(RSCH,(lt,t)=>idle({head:-.14,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,10,.6));
}
// ---- world: monsoon night, wet road to a lit hospital ----
function nsHospital(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);glowAt(0,-200,560,'rgba(255,225,160,.3)');
  x.fillStyle='#d6e0e2';rr(-340,-210,210,210,8);x.fill();rr(130,-210,210,210,8);x.fill();x.fillStyle='#e9f0f1';rr(-200,-300,400,300,10);x.fill();
  x.fillStyle='#2a8a7a';x.fillRect(-200,-300,400,30);x.fillRect(-340,-210,210,20);x.fillRect(130,-210,210,20);
  for(let r=0;r<2;r++)for(let c=0;c<5;c++){x.fillStyle=((c+r)%3==0)?'#ffe3a0':'#ffd070';x.fillRect(-170+c*72,-250+r*80,46,52)}
  for(const wx of[-310,-230,160,240]){x.fillStyle='#ffd88a';x.fillRect(wx,-170,50,60)}
  x.fillStyle='#ffe9b8';rr(-46,-112,92,112,6);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.fillRect(-2,-112,4,112);
  x.fillStyle='#c8d0d2';x.fillRect(-100,-14,200,14);x.fillRect(-120,0,240,12);
  x.fillStyle='#1d7a5a';rr(-150,-392,300,78,12);x.fill();x.fillStyle='#fff';rr(-140,-384,60,60,8);x.fill();x.fillStyle='#e23b3b';x.fillRect(-120,-376,20,44);x.fillRect(-132,-364,44,20);
  x.fillStyle='#fff';x.font=F(800,50);x.textAlign='center';x.textBaseline='middle';x.fillText('अस्पताल',32,-352);x.restore()}
function nsWorld(t,o={}){skyV(['#0b1626','#14283c','#1f3a50','#243f50']);glowAt(540,1000,700,'rgba(255,200,130,.12)');
  ridge(960,90,3,'#10202e',0,t);pineForest(1110,'#0a1822',22,5,.9);
  const g=x.createLinearGradient(0,1100,0,1920);g.addColorStop(0,'#1c3026');g.addColorStop(1,'#0e1a16');x.fillStyle=g;x.fillRect(-300,1100,W+600,900);
  nsHospital(540,1120,1.15,t);
  // wet road
  const rg=x.createLinearGradient(0,1110,0,1920);rg.addColorStop(0,'#46505a');rg.addColorStop(1,'#1a2026');x.fillStyle=rg;x.beginPath();x.moveTo(488,1120);x.lineTo(592,1120);x.lineTo(1220,1920);x.lineTo(-140,1920);x.closePath();x.fill();
  x.strokeStyle='rgba(255,220,160,.12)';x.lineWidth=6;for(let i=0;i<6;i++){x.beginPath();x.moveTo(520+i*8,1130);x.lineTo(180+i*150,1920);x.stroke()}
  for(const [px,py,rx] of[[430,1500,150],[700,1620,190],[560,1330,70]]){x.fillStyle='rgba(255,215,150,.22)';x.beginPath();x.ellipse(px,py,rx,rx*.14,0,0,6.28);x.fill()}
  if(o.rain!==0)rainFall(t,o.rain||150,'rgba(190,215,235,.35)')}
function nsFam(lt,t,s=1){putLive(LV.mom,lt,t,235,1500,430*s,1);putLive(LV.dad,lt,t,845,1500,430*s,1);putLive(LV.kid,lt,t,540,1500,300*s,1)}
function nsTab(lt,t){nsWorld(t);nsFam(lt,t);rainFall(t+3.3,60,'rgba(210,230,245,.3)')}
// ---- icons / paper cut-outs ----
function nsSnakeBadge(cx,cy,r,p){if(p<=0)return;x.save();const k=back(p);x.translate(cx,cy);x.scale(k,k);x.fillStyle='#b8322a';x.beginPath();x.arc(0,0,r,0,6.28);x.fill();x.strokeStyle='#f4efe2';x.lineWidth=r*.07;x.stroke();
  x.strokeStyle='#f4efe2';x.lineWidth=r*.2;x.lineCap='round';x.beginPath();for(let i=0;i<=24;i++){const u=i/24,px=-r*.55+u*r*1.1,py=Math.sin(u*9)*r*.22;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();x.fillStyle='#f4efe2';x.beginPath();x.ellipse(r*.58,Math.sin(9)*r*.22,r*.16,r*.11,0,0,6.28);x.fill();x.restore()}
function nsPts(x0,y0,len,amp,waves,ph,n=48){const a=[];for(let i=0;i<=n;i++){const u=i/n;a.push([x0+u*len,y0+Math.sin(u*waves*6.283+ph)*amp])}return a}
function nsPaper(pts,w0,w1,col,pat){x.save();x.lineCap='round';x.lineJoin='round';const n=pts.length;
  for(const [pass,wad,c,dx,dy] of[[0,16,'rgba(0,0,0,.38)',7,12],[1,12,'#f4efe2',0,0],[2,0,col,0,0]]){for(let i=0;i<n-1;i++){const w=lerp(w0,w1,i/(n-1))+wad;x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(pts[i][0]+dx,pts[i][1]+dy);x.lineTo(pts[i+1][0]+dx,pts[i+1][1]+dy);x.stroke()}}
  if(pat)for(let i=2;i<n-2;i++){const w=lerp(w0,w1,i/(n-1)),a=Math.atan2(pts[i+1][1]-pts[i-1][1],pts[i+1][0]-pts[i-1][0]);pat(i,w,pts[i][0],pts[i][1],a)}x.restore()}
function nsViper(cx,cy,s,t,p,tint){if(p<=0)return;x.save();x.translate(cx,cy);const k=back(p);x.scale(s*k,s*k);const pts=nsPts(-300,0,560,34,1.5,t*.8);
  nsPaper(pts,12,62,tint?'#10202e':'#c9a05e',(i,w,px,py,a)=>{if(tint)return;if(i%4==0){x.save();x.translate(px,py);x.rotate(a);x.fillStyle='#f1e2bc';x.beginPath();x.ellipse(0,0,w*.5,w*.34,0,0,6.28);x.fill();x.fillStyle='#5a3a1e';x.beginPath();x.ellipse(0,0,w*.4,w*.26,0,0,6.28);x.fill();x.restore()}});
  const [hx,hy]=pts[pts.length-1];x.save();x.translate(hx+30,hy);x.rotate(.12);x.fillStyle='rgba(0,0,0,.38)';x.beginPath();x.ellipse(7,12,64,46,0,0,6.28);x.fill();x.fillStyle='#f4efe2';x.beginPath();x.ellipse(0,0,66,48,0,0,6.28);x.fill();x.fillStyle=tint?'#10202e':'#c9a05e';x.beginPath();x.ellipse(0,0,58,40,0,0,6.28);x.fill();
  if(!tint){x.fillStyle='#5a3a1e';x.beginPath();x.moveTo(-30,-14);x.lineTo(10,0);x.lineTo(-30,14);x.closePath();x.fill();x.fillStyle='#f1e2a0';x.beginPath();x.arc(26,-14,8,0,6.28);x.fill();x.fillStyle='#111';x.fillRect(24,-20,4,12);if(Math.sin(t*6)>.3){x.strokeStyle='#c0303a';x.lineWidth=4;x.beginPath();x.moveTo(58,2);x.lineTo(92,2);x.lineTo(104,-8);x.moveTo(92,2);x.lineTo(104,12);x.stroke()}}x.restore();x.restore()}
function nsKrait(cx,cy,s,t,p,tint){if(p<=0)return;x.save();x.translate(cx,cy);const k=back(p);x.scale(s*k,s*k);const pts=nsPts(-340,0,640,30,2,t*.8+1);
  nsPaper(pts,8,28,tint?'#10202e':'#1c2638',(i,w,px,py,a)=>{if(tint)return;if(i%5==0){x.save();x.translate(px,py);x.rotate(a);x.fillStyle='#eaf0f4';x.fillRect(-3,-w*.5,6,w);x.restore()}});
  const [hx,hy]=pts[pts.length-1];x.save();x.translate(hx+20,hy);x.fillStyle='rgba(0,0,0,.38)';x.beginPath();x.ellipse(6,10,34,24,0,0,6.28);x.fill();x.fillStyle='#f4efe2';x.beginPath();x.ellipse(0,0,36,26,0,0,6.28);x.fill();x.fillStyle=tint?'#10202e':'#141c2a';x.beginPath();x.ellipse(0,0,30,20,0,0,6.28);x.fill();if(!tint){x.fillStyle='#f4efe2';x.beginPath();x.arc(10,-6,4,0,6.28);x.fill()}x.restore();x.restore()}
function nsCobra(cx,cy,s,t,p,tint){if(p<=0)return;x.save();x.translate(cx,cy);const k=back(p);x.scale(s*k,s*k);const g=nsPts(-300,0,360,22,1.2,t*.6+2,30);const [ex,ey]=g[g.length-1];const pts=g.slice();
  for(let j=1;j<=20;j++){const u=j/20;pts.push([ex+Math.sin(u*1.3)*22+Math.sin(t*1.5)*8*u,ey-u*210])}
  nsPaper(pts,10,44,tint?'#10202e':'#8a7a46',(i,w,px,py,a)=>{if(tint)return;if(i%6==0){x.save();x.translate(px,py);x.rotate(a);x.fillStyle='rgba(232,220,150,.75)';x.fillRect(-4,-w*.5,8,w);x.restore()}});
  const [hx,hy]=pts[pts.length-1];x.save();x.translate(hx,hy-30);const hs=.62;x.scale(hs,hs);
  x.fillStyle='rgba(0,0,0,.38)';x.beginPath();x.ellipse(10,170,130,90,0,0,6.28);x.fill();
  x.fillStyle='#f4efe2';x.beginPath();x.moveTo(0,-112);x.bezierCurveTo(-176,-76,-166,130,-40,252);x.lineTo(40,252);x.bezierCurveTo(166,130,176,-76,0,-112);x.fill();
  x.fillStyle=tint?'#10202e':'#6a6a34';x.beginPath();x.moveTo(0,-100);x.bezierCurveTo(-160,-70,-150,120,-34,240);x.lineTo(34,240);x.bezierCurveTo(150,120,160,-70,0,-100);x.fill();
  if(!tint){x.fillStyle='rgba(232,220,150,.9)';x.beginPath();x.moveTo(0,-20);x.bezierCurveTo(-70,0,-60,150,-22,236);x.lineTo(22,236);x.bezierCurveTo(60,150,70,0,0,-20);x.fill();
    x.fillStyle='#5a5a2a';x.beginPath();x.moveTo(0,-150);x.bezierCurveTo(-62,-150,-66,-90,-44,-52);x.quadraticCurveTo(-26,-24,0,-20);x.quadraticCurveTo(26,-24,44,-52);x.bezierCurveTo(66,-90,62,-150,0,-150);x.fill();
    for(const sx of[-1,1]){x.fillStyle='#e8d070';x.beginPath();x.ellipse(sx*34,-84,13,12,0,0,6.28);x.fill();x.fillStyle='#120c06';x.beginPath();x.ellipse(sx*34,-84,7,10,0,0,6.28);x.fill()}
    if(Math.sin(t*6)>.4){x.strokeStyle='#c0303a';x.lineWidth=5;x.beginPath();x.moveTo(0,-22);x.lineTo(0,10);x.lineTo(-9,22);x.moveTo(0,10);x.lineTo(9,22);x.stroke()}}
  x.restore();x.restore()}
// charts / diagrams
function nsDarkBg(m=0){skyV(m?['#0d1c2c','#12283c','#17344a']:['#101e30','#152a40','#1a3550']);x.strokeStyle='rgba(127,224,192,.06)';x.lineWidth=2;for(let i=0;i<24;i++){x.beginPath();x.moveTo(i*50,0);x.lineTo(i*50,H);x.stroke()}}
function nsDonut(cx,cy,r,p,t){x.save();x.lineWidth=64;x.lineCap='butt';x.strokeStyle='rgba(120,150,175,.22)';x.beginPath();x.arc(cx,cy,r,0,6.283);x.stroke();
  x.shadowColor='#ffb23a';x.shadowBlur=26;x.strokeStyle='#ffb23a';x.beginPath();x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*ss(p));x.stroke();x.restore()}
function nsFillIndia(cx,cy,w,col){const h=w*1.1;x.save();x.translate(cx-w/2,cy-h/2);x.beginPath();INDIA.forEach(([u,v],i)=>{const px=u*w,py=v*h;i?x.lineTo(px,py):x.moveTo(px,py)});x.closePath();x.fillStyle=col;x.fill();x.restore()}
function nsLedger(cx,cy,w,h,rot,marks,fill,line,dash){x.save();x.translate(cx,cy);x.rotate(rot);
  if(dash){x.setLineDash([22,14]);x.strokeStyle=line;x.lineWidth=7;rr(-w/2,-h/2,w,h,14);x.stroke();x.setLineDash([])}else{x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=22;x.shadowOffsetY=12;x.fillStyle=fill;rr(-w/2,-h/2,w,h,14);x.fill();x.shadowColor='transparent'}
  x.strokeStyle=dash?'rgba(255,178,58,.4)':'rgba(90,70,40,.35)';x.lineWidth=3;const rows=Math.floor(h/60);for(let i=0;i<rows;i++){const yy=-h/2+50+i*60;x.beginPath();x.moveTo(-w/2+24,yy);x.lineTo(w/2-24,yy);x.stroke()}
  const cols=Math.floor(w/70);let n=0;x.strokeStyle=dash?'#ffb23a':'#2a2418';x.lineWidth=dash?6:4;x.lineCap='round';for(let i=0;i<rows&&n<marks;i++){for(let c=0;c<cols&&n<marks;c++,n++){const bx=-w/2+40+c*70,by=-h/2+50+i*60;for(let k=0;k<4;k++){x.beginPath();x.moveTo(bx+k*10,by-34);x.lineTo(bx+k*10,by-4);x.stroke()}x.beginPath();x.moveTo(bx-6,by-8);x.lineTo(bx+36,by-30);x.stroke()}}
  x.restore()}
function nsChart(t,p1,p2,hl){const base=1230;nsDarkBg(1);x.fillStyle='rgba(255,255,255,.22)';x.fillRect(150,base,780,5);
  const h1=Math.max(0,70*ss(p1)),h2=700*ss(p2);
  x.save();x.shadowColor='rgba(58,168,154,.6)';x.shadowBlur=20;x.fillStyle='#3aa89a';rr(250,base-h1,220,h1,10);x.fill();x.restore();
  if(p2>0){x.save();x.shadowColor='rgba(232,85,58,.7)';x.shadowBlur=30;const g=x.createLinearGradient(0,base-h2,0,base);g.addColorStop(0,'#ff7a4a');g.addColorStop(1,'#c8302a');x.fillStyle=g;rr(610,base-h2,220,h2,10);x.fill();x.restore()}
  x.fillStyle='#d7e4ea';x.font=F(700,36);x.textAlign='center';x.textBaseline='middle';x.fillText('सरकारी रिकॉर्ड',360,base+54);if(p2>0)x.fillText('अध्ययन',720,base+54);
  return {h1,h2,base}}
function nsMonths(cx,y0,p){const m=['जन','फ़र','मार्च','अप्रै','मई','जून','जुला','अग','सित','अक्टू','नव','दिस'];x.save();x.font=F(800,34);x.textAlign='center';x.textBaseline='middle';
  for(let i=0;i<12;i++){const r=Math.floor(i/6),c=i%6,bx=cx-3*150+c*150+75,by=y0+r*90;const on=(i>=5&&i<=8);const k=on?ss((p-.1*(i-5))/.4):1;x.fillStyle=on?'rgba('+(30+225*k|0)+','+(50+150*k|0)+','+(70-10*k|0)+',.95)':'rgba(70,95,120,.55)';rr(bx-66,by-34,132,68,12);x.fill();x.fillStyle=on&&k>.5?'#111':'#cfdde6';x.fillText(m[i],bx,by+2)}x.restore()}
function nsKidIcon(cx,cy,s,col){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle=col;x.beginPath();x.arc(0,-70,34,0,6.28);x.fill();rr(-34,-30,68,84,26);x.fill();x.fillRect(-26,40,18,56);x.fillRect(8,40,18,56);x.restore()}
function nsVillage(t,rain){skyV(['#0b1626','#15293e','#22414f']);ridge(980,80,4,'#10202e',0,t);
  const g=x.createLinearGradient(0,1100,0,1920);g.addColorStop(0,'#1c3026');g.addColorStop(1,'#0e1a16');x.fillStyle=g;x.fillRect(-300,1100,W+600,900);
  for(const [hx,hy,hs] of[[200,1210,1.2],[540,1170,1.0],[880,1220,1.25]]){hut(hx,hy+60,hs*1.4,'#6a5238','#3a2a1c');x.fillStyle='rgba(255,210,120,.9)';x.fillRect(hx-14*hs,hy-10,28*hs,40*hs)}
  x.fillStyle='rgba(60,50,38,.55)';x.beginPath();x.moveTo(-100,1350);x.quadraticCurveTo(540,1250,1180,1350);x.lineTo(1180,1920);x.lineTo(-100,1920);x.closePath();x.fill();
  cloudBank(t,430,'rgba(30,44,62,.92)',6,14);cloudBank(t+9,560,'rgba(40,56,76,.8)',5,10);if(rain>150&&Math.sin(t*2.3)>.93){x.fillStyle='rgba(220,235,255,.18)';x.fillRect(0,0,W,H)}rainFall(t,rain,'rgba(190,215,235,.38)')}
// ---- scenes ----
function S1(lt,t){const T=R(3);kb(lt,T,1.05,1.0,540,957,540,960,()=>{nsWorld(t);nsFam(lt,t);rainFall(t+3.3,60,'rgba(210,230,245,.3)')});
  tape(lt<R(1)?'अस्पताल जाना!':(lt<R(2)?'भारत में हर साल…':'साँप के काटने से'),540,250,68,cl(lt/.25));nsSnakeBadge(190,560,70,(lt-R(1)+.1)/.4);countTo(58000,' मौतें',640,560,100,(lt-R(2)+.1)/2.3)}
function S2(lt,t){const T=R(5)-R(3),b4=R(4)-R(3);nsDarkBg(0);const k=1+.05*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);
  nsDonut(540,880,300,(lt-.15)/1.8,t);nsFillIndia(540,880,300,'rgba(255,178,58,.18)');indiaMap(540,880,300,(lt-.1)/.8,null,null,'rgba(255,200,120,.95)');x.restore();
  x.font=F(800,150);x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(0,0,0,0)';
  if(lt>.4)lab('दुनिया की साँप-मौतें',540,470,46,(lt-.4)/.3,'#d7e4ea');if(lt>b4-.3)chip('लगभग आधी भारत में',540,1300,56,(lt-b4+.3)/.35,'#ffc94a','#111',-.03);
  tape(lt<b4?'दुनिया की क़रीब आधी':'सिर्फ़ भारत में!',540,250,66,cl(lt/.25))}
function S3(lt,t){const T=R(7)-R(5),b6=R(6)-R(5);nsDarkBg(1);const s=1+.04*ss(lt/T);x.save();x.translate(540,960);x.scale(s,s);x.translate(-540,-960);
  const gk=ss((lt-b6)/1.2);nsLedger(560,980,760,860,.0,Math.floor(24*gk),'#000','#ffb23a',true);
  const sh=1-.25*ss((lt-b6)/.6);nsLedger(330,1130,300*sh,380*sh,-.08,5,'#f1e8cf','#000',false);x.restore();
  chip('सरकारी आँकड़े',330,1345,48,(lt-.2)/.35,'#f1e8cf','#111',-.03);if(lt>b6-.3)chip('असली गिनती',620,590,56,(lt-b6+.3)/.35,'#ffc94a','#111',.03);
  tape(lt<b6?'और सरकारी आँकड़े…':'असली गिनती से छोटे!',540,250,64,cl(lt/.25))}
function S4(lt,t){const T=R(10)-R(7),b8=R(8)-R(7),b9=R(9)-R(7);nsDarkBg(0);const k=1+.05*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);
  indiaMap(540,900,780,lt/.8,null,null);if(lt>.6){const pl=.5+.5*Math.sin(lt*4);nsFillIndia(540,900,780,'rgba(255,178,58,'+(.22+.16*pl)+')')}x.restore();
  nsSnakeBadge(850,620,64,(lt-.5)/.4);if(lt>b8)chip('साँप के काटने की',540,1270,54,(lt-b8)/.35,'#7FE0C0','#111',-.03);if(lt>b9)chip('सबसे बड़ी गिनती',540,1130,60,(lt-b9)/.35,'#ffc94a','#111',.03);
  tape(lt<b8?'ये है भारत की…':'सबसे बड़ी गिनती',540,250,66,cl(lt/.25))}
function S5(lt,t){const T=R(11)-R(10);nsDarkBg(1);const p=lt/(T-.3);x.save();x.translate(540,900);const k=1+.04*ss(lt/T);x.scale(k,k);
  x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=26;x.fillStyle='#f1e8cf';rr(-300,-300,600,560,26);x.fill();x.shadowColor='transparent';x.fillStyle='#c8302a';rr(-300,-300,600,120,26);x.fill();x.fillRect(-300,-220,600,40);
  x.fillStyle='#fff';x.font=F(800,60);x.textAlign='center';x.textBaseline='middle';x.fillText('साल',0,-238);x.restore();
  const yr=Math.round(lerp(2000,2019,ss(p)));x.save();x.translate(540,900+Math.sin(0)*0);x.font=F(800,230);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#2a1a10';x.fillText(String(yr),0,40);x.restore();
  x.fillStyle='rgba(255,255,255,.2)';rr(200,1240,680,16,8);x.fill();x.fillStyle='#ffc94a';rr(200,1240,680*ss(p),16,8);x.fill();x.fillStyle='#d7e4ea';x.font=F(700,36);x.textAlign='center';x.fillText('2000',200,1290);x.fillText('2019',880,1290);
  tape('2000 से 2019 तक',540,250,66,cl(lt/.25))}
function S6(lt,t){const T=R(14)-R(11),b12=R(12)-R(11),b13=R(13)-R(11);nsDarkBg(0);kb(lt,T,1.0,1.05,540,960,560,980,()=>{x.fillStyle='rgba(255,255,255,.05)';rr(420,380,620,760,26);x.fill();putLive(LV.rs,lt,t,260,1500,430,1)});
  if(lt>.3)factCard('1','एक बड़ा अध्ययन',700,520,(lt-.3)/.4,38);if(lt>b12)chip('बीस साल',760,700,64,(lt-b12)/.35,'#7FE0C0','#111',-.03);
  if(lt>b13-.1)countTo(12,' लाख मौतें',740,900,110,(lt-b13+.1)/1.3);
  tape(lt<b12?'एक बड़े अध्ययन ने…':(lt<b13?'बीस सालों में':'क़रीब 12 लाख मौतें'),540,250,62,cl(lt/.25))}
function S7(lt,t){const T=R(16)-R(14);skyV(['#233240','#2c3e4e','#34495a']);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,560,W,420);
  for(let r=0;r<2;r++){x.fillStyle='#4a3a2a';x.fillRect(0,640+r*190,W,16);for(let i=0;i<22;i++){x.fillStyle=['#c8402a','#2a7a8a','#d8a82a','#6a4a8a','#3a8a4a'][i%5];x.fillRect(10+i*50,570+r*190+hash(i+r*7)*14,34,70-hash(i)*14)}}
  const k=1+.06*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);putLive(LV.ckq,lt,t,250,1500,430,1);putLive(LV.rsq,lt,t,840,1500,430,1);x.restore();
  qmarks(lt,[[540,500,-.1],[420,380,.12],[680,420,-.05]]);tape(lt<R(15)-R(14)?'सरकारी रिकॉर्ड में…':'इतनी मौतें कैसे छूटीं?',540,250,62,cl(lt/.25))}
function nsMagnif(cx,cy,r,lt){x.save();x.translate(cx,cy);x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=24;x.fillStyle='rgba(255,246,214,.95)';x.beginPath();x.arc(0,0,r,0,6.28);x.fill();x.shadowColor='transparent';
  x.save();x.beginPath();x.arc(0,0,r-6,0,6.28);x.clip();x.strokeStyle='#2a2418';x.lineWidth=9;x.lineCap='round';for(let c=0;c<3;c++){const bx=-r*.7+c*r*.5;for(let k=0;k<4;k++){x.beginPath();x.moveTo(bx+k*14,-r*.35);x.lineTo(bx+k*14,r*.1);x.stroke()}x.beginPath();x.moveTo(bx-10,-r*.1);x.lineTo(bx+58,-r*.3);x.stroke()}
  x.fillStyle='#c8302a';x.font=F(800,60);x.textAlign='center';x.fillText('?',0,r*.55);x.restore();
  x.strokeStyle='#7a4a22';x.lineWidth=22;x.beginPath();x.arc(0,0,r,0,6.28);x.stroke();x.lineWidth=34;x.beginPath();x.moveTo(r*.72,r*.72);x.lineTo(r*1.5,r*1.5);x.stroke();x.restore()}
function S8(lt,t){const T=R(18)-R(16),b17=R(17)-R(16);skyV(['#1a1410','#2a2018','#3a2c1e']);glowAt(540,880,620,'rgba(255,200,120,.22)');const k=1+.06*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);
  nsLedger(540,900,860,900,0,28,'#f1e8cf','#000',false);x.fillStyle='rgba(60,40,20,.6)';x.fillRect(536,470,8,860);
  const mx=lerp(300,760,ss(lt/(T-.2)));nsMagnif(mx,880+Math.sin(lt*1.5)*40,150,lt);x.restore();
  tape(lt<b17?'क्योंकि जवाब…':'गिनती के तरीक़े में',540,250,64,cl(lt/.25),{fill:'#FFC94A'});if(lt>b17+.4)chip('कैसे गिना गया?',540,1230,56,(lt-b17-.4)/.35,'#fff','#111',-.03)}
function S9(lt,t){const T=R(21)-R(18),b19=R(19)-R(18),b20=R(20)-R(18);const c=nsChart(t,(lt-b20+.2)/1.1,0);
  if(lt>.2)lab('सरकारी अस्पताल',540,520,48,(lt-.2)/.3,'#7FE0C0');if(lt>b19)chip('13 साल में',540,640,64,(lt-b19)/.35,'#7FE0C0','#111',-.03);
  if(lt>b20-.1){x.save();x.font=F(800,84);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#7FE0C0';x.shadowColor='#000';x.shadowBlur=20;x.globalAlpha=ss((lt-b20)/.3);x.fillText('15,500',360,c.base-c.h1-70);x.restore()}
  tape(lt<b19?'सरकारी अस्पतालों के रिकॉर्ड':(lt<b20?'तेरह साल में':'सिर्फ़ साढ़े पंद्रह हज़ार'),540,250,60,cl(lt/.25))}
function S10(lt,t){const T=R(24)-R(21),b22=R(22)-R(21),b23=R(23)-R(21);const c=nsChart(t,1,(lt-b23+.2)/1.2);
  x.save();x.font=F(800,84);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#7FE0C0';x.shadowColor='#000';x.shadowBlur=20;x.fillText('15,500',360,c.base-c.h1-70);x.restore();
  if(lt>b23-.1)countTo(154000,'',720,c.base-c.h2-70,92,(lt-b23+.1)/1.6,'#FF8A5A');
  if(lt>.2)lab('जबकि अध्ययन में…',300,640,40,(lt-.2)/.3,'#ffc94a');if(lt>b22)chip('उसी दौरान',300,760,56,(lt-b22)/.35,'#ffc94a','#111',-.03);
  tape(lt<b23?'अध्ययन में, उसी दौरान':'एक लाख चौवन हज़ार!',540,250,62,cl(lt/.25))}
function S11(lt,t){const T=R(27)-R(24),b25=R(25)-R(24),b26=R(26)-R(24);const k=1+.05*ss(lt/T);x.save();x.translate(540,960);x.scale(k,k);x.translate(-540,-960);nsVillage(t,lt<b26?110:200);
  putLive(LV.mom,lt,t,235,1500,430,1);putLive(LV.dad0,lt,t,845,1500,430,1);putLive(LV.kid,lt,t,540,1500,300,1);x.restore();
  if(lt>.2&&lt<b26)factCard('1','ज़्यादातर पीड़ित गाँवों के',540,520,(lt-.2)/.4,40);if(lt>b25)chip('लगभग आधी मौतें…',540,430,58,(lt-b25)/.35,'#ffc94a','#111',-.03);
  if(lt>b26-.3){x.save();x.fillStyle='rgba(8,18,30,.72)';rr(70,520,940,250,24);x.fill();x.restore();nsMonths(540,590,(lt-b26+.3)/1.0);lab('जून से सितंबर की बारिश',540,830,44,(lt-b26)/.3,'#7FE0C0')}
  tape(lt<b25?'गाँवों के लोग':'जून से सितंबर, बारिश',540,250,62,cl(lt/.25))}
function S12(lt,t){const T=R(30)-R(27),b28=R(28)-R(27),b29=R(29)-R(27),b30=b29+.75;skyV(['#0c2230','#123448','#1a4a5a']);
  x.strokeStyle='rgba(127,224,192,.06)';x.lineWidth=2;for(let i=0;i<24;i++){x.beginPath();x.moveTo(i*50,0);x.lineTo(i*50,H);x.stroke()}
  const k=1+.03*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);
  const rv=(fn,cx,cy,sc,at)=>{const q=cl((lt-at)/.4);fn(cx,cy,sc,t,1,true);if(q>0){x.save();x.globalAlpha=q;fn(cx,cy,sc*(1+.12*(1-q)),t,1,false);x.restore()}};
  rv(nsViper,520,560,.95,b28);rv(nsKrait,520,800,1.0,b29);rv(nsCobra,480,1300,1.05,b30);x.restore();
  if(lt>b28+.2)chip('रसेल वाइपर',270,400,50,(lt-b28-.2)/.35,'#f1e2bc','#111',-.04);if(lt>b29+.2)chip('करैत',860,690,50,(lt-b29-.2)/.35,'#d7e4ea','#111',.04);if(lt>b30+.2)chip('कोबरा',860,1010,50,(lt-b30-.2)/.35,'#e8dc96','#111',-.03);
  tape(lt<b28?'सबसे ज़्यादा जान लेने वाले':'ये तीन साँप',540,250,60,cl(lt/.25))}
function S13(lt,t){const T=R(33)-R(30),b32=R(32)-R(30);nsDarkBg(1);
  const kk=1+.05*ss(lt/T);x.save();x.translate(540,900);x.scale(kk,kk);x.translate(-540,-900);putLive(lt<b32?LV.kid:LV.kidq,lt,t,240,1500,380,1);x.restore();
  for(let i=0;i<4;i++){const q=ss((lt-.3-i*.15)/.3);if(q<=0)continue;nsKidIcon(560+i*125,740,q*1.0,i==0&&lt>1.0?'#ffc94a':'rgba(160,190,210,.8)')}
  if(lt>1.0){chip('¼ से ज़्यादा',760,930,64,(lt-1.0)/.35,'#ffc94a','#111',-.03);chip('पीड़ित बच्चे',760,1060,54,(lt-1.3)/.35,'#7FE0C0','#111',.03)}
  if(lt>b32)qmarks(lt-b32,[[860,480,.1],[620,470,-.1]]);
  tape(lt<b32?'चौथाई से ज़्यादा, बच्चे':'ये बात पता थी?',540,250,62,cl(lt/.25))}
function OUT(lt,t){const E=TOTAL+.9-R(33);outroHuman(lt,t,l=>{nsWorld(t);nsFam(9,t);rainFall(t+3.3,60,'rgba(210,230,245,.3)')},{cmt:'साँप',c:.5,s:2.0,loop:S1,end:E})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'match',d:.5},{at:R(5),f:S3,tr:'whip',d:.4},{at:R(7),f:S4,tr:'leak',d:.5},{at:R(10),f:S5,tr:'push',d:.5},{at:R(11),f:S6,tr:'dip',d:.5},{at:R(14),f:S7,tr:'whip',d:.4},{at:R(16),f:S8,tr:'iris2',d:.6},{at:R(18),f:S9,tr:'fade',d:.5},{at:R(21),f:S10,tr:'fade',d:.3},{at:R(24),f:S11,tr:'leak',d:.5},{at:R(27),f:S12,tr:'push',d:.5},{at:R(30),f:S13,tr:'match',d:.5},{at:R(33),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'thunder',.4);ev(.1,'hit',.5);ev(R(1),'wind',.3);ev(R(2),'boom',.55);ev(R(3)-.3,'whoosh',.35);ev(R(4),'hit',.5);ev(R(5)-.25,'whoosh',.4);ev(R(6),'boom',.5);ev(R(7)-.3,'whoosh',.35);ev(R(9),'hit',.45);ev(R(10)-.3,'whoosh',.35);
  ev(R(11)-.3,'whoosh',.3);ev(R(13),'hit',.5);ev(R(14)-.3,'whoosh',.4);ev(R(15),'riser',.5);ev(R(16)-.3,'whoosh',.3);ev(R(17),'hit',.55);ev(R(18)-.3,'whoosh',.3);ev(R(20),'hit',.5);ev(R(21)-.2,'whoosh',.3);ev(R(23),'boom',.6);
  ev(R(24)-.3,'whoosh',.3);ev(R(26),'thunder',.5);ev(R(27)-.3,'whoosh',.35);ev(R(28),'hit',.5);ev(R(29),'hit',.5);ev(R(29)+.75,'hit',.5);ev(R(30)-.3,'whoosh',.3);ev(R(31),'hit',.45);ev(R(32),'riser',.4);outroHumanEv(R(33),{c:.5})}
