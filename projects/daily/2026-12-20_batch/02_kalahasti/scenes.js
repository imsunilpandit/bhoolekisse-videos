var BIGF=1,CAPY=1420;
// 02 Srikalahasti — Vayu linga whose lamp flickers in a closed sanctum; spider Sri, snake Kala, elephant Hasti — trend26.
// PALETTE: dark granite + brass-lamp amber + Swarnamukhi gold-green. Signature: a lone lamp flame that keeps swaying with no wind; three devotee icons that merge into one name.
TONE={warm:'rgba(255,170,80,.12)',shadow:'rgba(30,20,40,.26)',k:1};CAPC=['#FFC24A','#9BE88A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[20],OUTRO=P[45];
KEYW=['गर्भगृह,','हवा','लौ,','हिलती','मकड़ी','जान','साँप','हाथी,','भिड़','आंध्र','श्रीकालहस्ती','स्वर्णमुखी','वायु','डोलती','नाम,','तीन','भक्तों','श्री','जाला','धूल','काल','मणि','हस्ती','सूंड','जल।','प्राण','मोक्ष','हस्ती।'];
const SHIV=person({skin:'#86a0bc',top:'bare',bottom:'dhoti',botCol:'#c8964e',border:'#7a4a1a',hair:RH.bun('#1a1410'),hairBack:RH.bunBack('#1a1410'),necklace:'#3a2a20',armband:'#8a6a4a',tilak:'#f4f0e6',kundal:1,garland:1,janeu:1});
const PUJ=person({skin:'#8a5a3a',top:'bare',bottom:'dhoti',botCol:'#f2e8cc',border:'#c8401a',hair:RH.short('#120e0c'),mous:'#120e0c',tilak:'#f4f0e0',janeu:1,waist:'#c8401a'});
const DEV=person({female:1,skin:'#a87048',top:'blouse',topCol:'#2a7a4a',bottom:'saree',botCol:'#c81e3a',border:'#f0c020',pallu:'#e0a020',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',bangle:'#d4a017'});
const LV={};
function setup(){LV.s=LIVE(SHIV,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,1,.4));
  LV.p=LIVE(PUJ,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,2,.5));LV.pq=LIVE(PUJ,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,3,.5));LV.pt=LIVE(PUJ,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,4,.5));
  LV.d=LIVE(DEV,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,5,.6));LV.dq=LIVE(DEV,(lt,t)=>idle({rsh:.9,rel:-1.9,head:.18},t,6,.6))}
// ---- world ----
function sanctum(t,o={}){const g=x.createRadialGradient(540,880,80,540,900,1100);g.addColorStop(0,'#4a3a30');g.addColorStop(1,'#120c0a');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);
  for(let r=0;r<11;r++)for(let c=0;c<7;c++){const bx=c*170-((r%2)*85)-40,by=r*130;x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=4;x.strokeRect(bx,by,170,130);x.fillStyle='rgba(255,220,170,'+(.03+hash(r*7+c)*.04)+')';x.fillRect(bx+4,by+4,162,122)}
  if(o.doors!==false){[-1,1].forEach(sd=>{const dx=sd<0?-40:W-170;x.fillStyle='#3a2414';x.fillRect(dx,300,210,1100);x.fillStyle='#c9a227';for(let i=0;i<8;i++)for(let k=0;k<2;k++){x.beginPath();x.arc(dx+60+k*90,360+i*130,9,0,6.28);x.fill()}x.fillStyle='#1a100a';x.fillRect(dx+(sd<0?200:0),300,10,1100)})}
  x.fillStyle='#2a1e18';x.fillRect(-300,1330,W+600,800);x.fillStyle='rgba(255,200,120,.06)';for(let i=0;i<6;i++)x.fillRect(-300,1350+i*70,W+600,4)}
function lampStand(cx,by,s,t,amp=1){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#a8781e';x.beginPath();x.ellipse(0,0,90,22,0,0,6.28);x.fill();x.fillStyle='#c8962a';x.fillRect(-12,-320,24,320);
  for(let i=0;i<3;i++){x.fillStyle='#d8a838';x.beginPath();x.ellipse(0,-90-i*90,26,10,0,0,6.28);x.fill()}x.fillStyle='#b8862a';x.beginPath();x.ellipse(0,-330,80,26,0,0,Math.PI);x.fill();x.fillStyle='#e0b040';x.beginPath();x.ellipse(0,-332,80,14,0,0,6.28);x.fill();
  const sw=(Math.sin(t*2.3)*.6+Math.sin(t*5.1)*.4)*amp,fy=-345;glowAt(sw*30,fy-70,260,'rgba(255,180,80,.45)');
  for(const [c,k] of [['#ff7a1a',1],['#ffc04a',.68],['#fff4c8',.38]]){x.fillStyle=c;x.beginPath();x.moveTo(-22*k,fy);x.bezierCurveTo(-30*k,fy-50*k,sw*40*k-10,fy-90*k,sw*70+0,fy-150*k);x.bezierCurveTo(sw*40*k+12,fy-90*k,30*k,fy-50*k,22*k,fy);x.fill()}x.restore()}
function linga(cx,by,s,glow=0){shivling(cx,by,s,glow)}
function windSwirl(cx,cy,r,t,a=1){x.save();x.globalAlpha=a;x.strokeStyle='rgba(200,230,255,.6)';x.lineWidth=5;x.lineCap='round';for(let i=0;i<5;i++){const ph=t*1.6+i*1.26;x.beginPath();for(let k=0;k<=20;k++){const an=ph+k*.12,rr2=r*(.6+.08*i)+Math.sin(k*.5)*10;const px=cx+Math.cos(an)*rr2,py=cy+Math.sin(an)*rr2*.35-i*30;k?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}x.restore()}
function spider(cx,cy,s,t,o={}){x.save();x.translate(cx,cy);x.scale(s,s);const wg=Math.sin(t*8)*.12;x.strokeStyle='#2a1e1a';x.lineWidth=7;x.lineCap='round';
  for(let i=0;i<4;i++)for(const sd of[-1,1]){const a0=(-.9+i*.55)*1+wg*(i%2?1:-1);x.beginPath();x.moveTo(sd*20,0);const kx=sd*(60+i*4),ky=-30+i*18;x.quadraticCurveTo(kx,ky-40,sd*(95+i*6),ky+30+Math.sin(t*8+i)*4);x.stroke()}
  x.fillStyle='#3a2a24';x.beginPath();x.ellipse(0,26,40,46,0,0,6.28);x.fill();x.fillStyle='#4a3830';x.beginPath();x.ellipse(0,-20,32,28,0,0,6.28);x.fill();x.fillStyle='#d8a84a';x.beginPath();x.ellipse(0,30,14,18,0,0,6.28);x.fill();
  const bl=((t*.4)%1)>.95?.2:1;for(const sd of[-1,1]){x.fillStyle='#fff';x.beginPath();x.ellipse(sd*13,-26,11,12*bl,0,0,6.28);x.fill();x.fillStyle='#111';x.beginPath();x.ellipse(sd*13+2,-24,6,7*bl,0,0,6.28);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(sd*13,-28,2,0,6.28);x.fill()}
  x.strokeStyle='#e8c8a0';x.lineWidth=3;x.beginPath();x.arc(0,-10,8,.3,Math.PI-.3);x.stroke();if(o.glow)glowAt(0,0,120,'rgba(255,230,150,'+(.5*o.glow)+')');x.restore()}
function web(cx,cy,r,p,a=1){if(p<=0)return;x.save();x.globalAlpha=a*.8;x.strokeStyle='rgba(240,240,255,.8)';x.lineWidth=2.5;const n=12;for(let i=0;i<n;i++){const an=i/n*6.28;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(an)*r*Math.min(1,p*2),cy+Math.sin(an)*r*Math.min(1,p*2));x.stroke()}
  const rings=Math.floor(Math.max(0,p-.4)/.6*7);for(let k=1;k<=rings;k++){const rr2=r*k/7;x.beginPath();for(let i=0;i<=n;i++){const an=i/n*6.28;const px=cx+Math.cos(an)*rr2,py=cy+Math.sin(an)*rr2;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}x.restore()}
function eleph(cx,by,s,t,o={}){const f=o.flip||1,tr=o.trunk||0,wk=o.walk?Math.sin(t*3+(o.ph||0)):0;x.save();x.translate(cx,by);x.scale(s*f,s);const c=o.col||'#7a7470',d=shd(c,-.18);
  x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,0,150,14,0,0,6.28);x.fill();
  [[-80,0],[-40,1],[60,0],[95,1]].forEach(([lx,far])=>{x.fillStyle=far?d:c;const sw=(far?-1:1)*wk*10;x.beginPath();x.moveTo(lx-22+sw,-150);x.lineTo(lx+22+sw,-150);x.lineTo(lx+20+sw*1.4,0);x.lineTo(lx-20+sw*1.4,0);x.closePath();x.fill();x.fillStyle='#d8d0c0';x.fillRect(lx-20+sw*1.4,-8,40,8)});
  x.fillStyle=c;x.beginPath();x.ellipse(0,-200,150,100,0,0,6.28);x.fill();x.beginPath();x.ellipse(140,-230,70,72,0,0,6.28);x.fill();
  x.fillStyle=d;x.beginPath();x.ellipse(110,-225,44,60,-.1,0,6.28);x.fill();
  x.fillStyle='#f4ecd8';x.beginPath();x.moveTo(185,-195);x.quadraticCurveTo(225,-170,235,-205);x.lineTo(220,-200);x.quadraticCurveTo(205,-190,190,-205);x.fill();
  x.strokeStyle=c;x.lineCap='round';x.lineWidth=34;x.beginPath();x.moveTo(190,-210);const ex=210+lerp(30,90,tr),ey=lerp(-60,-380,tr);x.quadraticCurveTo(230,lerp(-120,-260,tr),ex,ey);x.stroke();x.lineWidth=20;x.beginPath();x.moveTo(ex,ey);x.lineTo(ex+lerp(4,30,tr),ey+lerp(30,-26,tr));x.stroke();
  x.fillStyle='#1a1410';x.beginPath();x.arc(168,-248,6,0,6.28);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(166,-250,2,0,6.28);x.fill();x.strokeStyle=d;x.lineWidth=6;x.beginPath();x.moveTo(-150,-210);x.quadraticCurveTo(-176,-160,-170,-110);x.stroke();
  if(o.tilak){x.fillStyle='#f4f0e6';x.fillRect(150,-300,30,6);x.fillRect(150,-290,30,6);x.fillStyle='#c0181a';x.beginPath();x.arc(165,-296,5,0,6.28);x.fill()}x.restore();return [cx+f*(ex+lerp(4,30,tr))*s,by+(ey+lerp(30,-26,tr))*s]}
function snakeBody(pts,w0,w1,col='#4a4a26',band='#e0d08a'){x.save();x.lineCap='round';x.lineJoin='round';const n=pts.length;
  for(let i=0;i<n-1;i++){const w=lerp(w0,w1,i/(n-1));x.strokeStyle=shd(col,-.25);x.lineWidth=w+6;x.beginPath();x.moveTo(pts[i][0],pts[i][1]+3);x.lineTo(pts[i+1][0],pts[i+1][1]+3);x.stroke()}
  for(let i=0;i<n-1;i++){const w=lerp(w0,w1,i/(n-1));x.strokeStyle=(i%7==3)?band:col;x.lineWidth=w;x.beginPath();x.moveTo(pts[i][0],pts[i][1]);x.lineTo(pts[i+1][0],pts[i+1][1]);x.stroke()}x.restore()}
function cobraHead(hx,hy,s,t,o={}){const hood=o.hood??1;x.save();x.translate(hx,hy);x.scale(s*(o.flip?-1:1),s);
  const g0=x.createLinearGradient(-150,0,150,0);g0.addColorStop(0,'#2a3a2a');g0.addColorStop(.5,'#3e5a3a');g0.addColorStop(1,'#22301e');x.fillStyle=g0;x.beginPath();x.moveTo(0,-100);x.bezierCurveTo(-160*hood,-70,-150*hood,120,-34,240);x.lineTo(34,240);x.bezierCurveTo(150*hood,120,160*hood,-70,0,-100);x.fill();
  x.fillStyle='rgba(232,220,150,.9)';x.beginPath();x.moveTo(0,-20);x.bezierCurveTo(-70*hood,0,-60*hood,150,-22,236);x.lineTo(22,236);x.bezierCurveTo(60*hood,150,70*hood,0,0,-20);x.fill();
  const g=x.createRadialGradient(-14,-110,6,0,-80,90);g.addColorStop(0,'#5a7a4a');g.addColorStop(1,'#2a3e24');x.fillStyle=g;x.beginPath();x.moveTo(0,-150);x.bezierCurveTo(-62,-150,-66,-90,-44,-52);x.quadraticCurveTo(-26,-24,0,-20);x.quadraticCurveTo(26,-24,44,-52);x.bezierCurveTo(66,-90,62,-150,0,-150);x.fill();
  const bl=((t*.31)%1)>.965?.15:1;for(const sx of[-1,1]){x.fillStyle='#e8d070';x.beginPath();x.ellipse(sx*34,-84,13,12*bl,0,0,6.28);x.fill();x.fillStyle='#120c06';x.beginPath();x.ellipse(sx*34,-84,7,10*bl,0,0,6.28);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(sx*34-3,-89,3,0,6.28);x.fill()}
  x.strokeStyle='#1a2a14';x.lineWidth=3;x.beginPath();x.moveTo(-22,-40);x.quadraticCurveTo(0,-30,22,-40);x.stroke();x.restore()}
function cobraUp(cx,by,s,t,o={}){const h=(o.h??520)*s,sw=Math.sin(t*1.3)*14*s,pts=[];
  for(let i=0;i<=60;i++){const a=i/60*Math.PI*3.4,r=(200-i*1.8)*s;pts.push([cx+Math.cos(a)*r,by-30*s+Math.sin(a)*r*.32])}
  const [ax,ay]=pts[pts.length-1];for(let i=1;i<=24;i++){const k=i/24;pts.push([lerp(ax,cx,k)+Math.sin(k*3.1)*50*s+sw*k,ay-h*k])}
  snakeBody(pts,16*s,58*s,'#34502e','#c8c070');const hx=cx+sw,hy=by-30*s-h-40*s;cobraHead(hx,hy,s,t,{hood:o.hood??1,flip:o.flip});return [hx,hy-20*s]}
function gem(cx,cy,r,t){glowAt(cx,cy,r*4,'rgba(120,255,200,.6)');x.fillStyle='#6affc8';x.beginPath();x.moveTo(cx,cy-r);x.lineTo(cx+r*.8,cy);x.lineTo(cx,cy+r);x.lineTo(cx-r*.8,cy);x.fill();x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.moveTo(cx,cy-r);x.lineTo(cx+r*.3,cy);x.lineTo(cx,cy);x.fill()}
function dustCloud(cx,cy,r,p,t){if(p<=0)return;const a=p<1?ss(p):Math.max(0,1-(p-1)*1.2);x.save();x.globalAlpha=a*.85;for(let i=0;i<18;i++){const an=i/18*6.28+t*.3,rr2=r*(.4+.5*hash(i))*Math.min(1,p*1.4);x.fillStyle=i%2?'#a89070':'#8a7458';x.beginPath();x.arc(cx+Math.cos(an)*rr2,cy+Math.sin(an)*rr2*.6,r*(.25+.15*hash(i+3)),0,6.28);x.fill()}x.restore()}
function riverDay(t){skyV(['#4a8ac8','#8ac0e8','#e8e0c8','#f4e8c8']);cloudBank(t,380,'rgba(255,255,255,.35)',5,6);x.fillStyle='#6a8a4a';x.fillRect(-300,1120,W+600,240);
  const g=x.createLinearGradient(0,1300,0,1500);g.addColorStop(0,'#c8a850');g.addColorStop(1,'#7a8a50');x.fillStyle=g;x.fillRect(-300,1280,W+600,180);x.strokeStyle='rgba(255,250,210,.6)';x.lineWidth=4;for(let i=0;i<4;i++){x.beginPath();for(let k=0;k<=12;k++)x.lineTo(k*100-50,1310+i*36+Math.sin(k+t*2+i)*6);x.stroke()}
  x.fillStyle='#b8a078';x.fillRect(-300,1440,W+600,600)}
function gopuram(cx,by,s,col='#e0c890'){x.save();x.translate(cx,by);x.scale(s,s);const tiers=8;for(let i=0;i<tiers;i++){const w=300-i*28,h=58,y=-140-i*h;x.fillStyle=shd(col,-.06*(i%2));x.fillRect(-w/2,y-h,w,h);
    x.fillStyle=shd(col,-.3);for(let k=0;k<6;k++){x.fillRect(-w/2+12+k*(w-24)/6,y-h+10,(w-24)/6-12,h-20)}}
  const top=-140-tiers*58;x.fillStyle=shd(col,.1);x.beginPath();x.ellipse(0,top,80,34,0,Math.PI,0);x.fill();x.fillStyle='#e0b020';for(let k=-2;k<=2;k++){x.fillRect(k*30-4,top-64,8,36);x.beginPath();x.arc(k*30,top-68,8,0,6.28);x.fill()}
  x.fillStyle=shd(col,-.15);x.fillRect(-170,-140,340,140);x.fillStyle='#2a1810';x.beginPath();x.moveTo(-60,0);x.lineTo(-60,-100);x.quadraticCurveTo(0,-150,60,-100);x.lineTo(60,0);x.closePath();x.fill();x.restore()}
function icon3(cx,cy,s,t,p,lbl){const items=[['spider',-1],['snake',0],['eleph',1]];items.forEach(([k,i],j)=>{const a=ss((p-j*.2)/.35);if(a<=0)return;const px=cx+i*300*s,py=cy;x.save();x.globalAlpha=a;x.fillStyle='rgba(16,12,10,.6)';x.beginPath();x.arc(px,py,120*s,0,6.28);x.fill();x.strokeStyle=CAPC[0];x.lineWidth=5;x.stroke();
  if(k=='spider')spider(px,py,.9*s,t);else if(k=='snake'){x.save();x.beginPath();x.arc(px,py,118*s,0,6.28);x.clip();cobraHead(px,py+40*s,.55*s,t);x.restore()}else{x.save();x.beginPath();x.arc(px,py,118*s,0,6.28);x.clip();eleph(px-60*s,py+110*s,.5*s,t,{trunk:.6,ring:false});x.restore()}
  if(lbl){x.font=F(800,42*s);x.textAlign='center';x.fillStyle='#F7EBD3';x.shadowColor='#000';x.shadowBlur=10;x.fillText(lbl[j],px,py+170*s)}x.restore()})}
// ---- scenes ----
function S1(lt,t){const T=R(4),a=R(1),b=R(2);kb(lt,T,1.25,1.0,540,780,540,900,()=>{sanctum(t);linga(430,1330,1.9,.35);lampStand(740,1430,1.35,t,1.2)});
  if(lt>a&&lt<b+.6)chip('✕ हवा',830,560,60,(lt-a)/.3,'#FF6A5A','#111',.05);if(lt>b)lab('लौ हिलती है!',260,560,52,(lt-b)/.3,CAPC[0]);
  tape(lt<a?'बंद गर्भगृह…':(lt<b?'बाहर की कोई हवा नहीं':(lt<R(3)?'फिर भी दीये की लौ…':'हिलती रहती है!')),540,250,70,cl(lt/.25))}
function S2(lt,t){const T=R(7)-R(4),a=R(5)-R(4),b=R(6)-R(4);kb(lt,T,1.0,1.15,540,1000,540,1000,()=>{sanctum(t,{doors:false});linga(540,1380,2.2,.5);web(540,1080,300,ss((lt-.2)/1.8));spider(540,1080+Math.sin(t*1.2)*20,1.4,t,{glow:lt>b?ss((lt-b)/.5):0})});
  if(lt>a)lab('नन्ही मकड़ी',540,520,56,(lt-a)/.3,CAPC[1]);tape(lt<a?'कहते हैं…':(lt<b?'एक नन्ही मकड़ी ने…':'शिव के लिए जान दे दी!'),540,250,lt<b?72:64,cl(lt/.25))}
function S3(lt,t){const T=R(10)-R(7),h=R(9)-R(7);kb(lt,T,1.08,1.0,540,960,540,960,()=>{sanctum(t,{doors:false});linga(540,1360,1.2,.3);const sh=lt>h?Math.sin(lt*50)*8*Math.max(0,1-(lt-h)/.5):0;
    cobraUp(220+sh,1420,.85,t,{h:440});eleph(790-sh,1440,.92,t,{flip:-1,trunk:lt>h?.8:.3,ring:false});dustCloud(540,1240,260,(lt-h)/.6,t)});
  lab('साँप',220,600,52,(lt-.3)/.3,CAPC[1]);lab('हाथी',860,600,52,(lt-.5)/.3,CAPC[0]);tape(lt<R(8)-R(7)?'एक साँप और एक हाथी…':(lt<h?'इसी शिवलिंग के लिए':'आपस में भिड़ गए!'),540,250,66,cl(lt/.25))}
function S4(lt,t){const T=R(13)-R(10),m=R(11)-R(10)+.3;
  if(lt<m){x.fillStyle='#14100c';x.fillRect(0,0,W,H);sanctum(t);x.fillStyle='rgba(8,6,4,.6)';x.fillRect(0,0,W,H);indiaMap(540,900,640,lt/.9,[.47,.78],'श्रीकालहस्ती • आंध्र प्रदेश');tape('आंध्र प्रदेश',540,250,76,cl(lt/.25));return}
  const l=lt-m;kb(l,T-m,1.1,1.0,540,980,540,1000,()=>{riverDay(t);gopuram(540,1130,1.25);putLive(LV.d,l,t,860,1500,430,1)});
  if(l>R(12)-R(10)-m)lab('स्वर्णमुखी नदी',360,1240,46,(l-(R(12)-R(10)-m))/.3,CAPC[0]);tape(l<R(12)-R(10)-m?'श्रीकालहस्ती मंदिर':'स्वर्णमुखी के किनारे',540,250,70,cl(l/.25))}
function S5(lt,t){const T=R(17)-R(13),a=R(14)-R(13),b=R(15)-R(13);kb(lt,T,1.0,1.08,540,960,540,920,()=>{sanctum(t);linga(620,1330,1.3,.5);windSwirl(620,1150,240,t,ss((lt-a)/.6));lampStand(830,1420,1.0,t,1.1);putLive(LV.p,lt,t,260,1500,600,1)});
  if(lt>a)lab('वायु लिंग',620,520,58,(lt-a)/.3,'#BFE4FF');if(lt>b)factCard('1','बिना हवा के भी लौ डोलती',540,640,(lt-b)/.35,40);
  tape(lt<a?'मान्यता है…':(lt<b?'शिव वायु रूप में':'लौ बिना हवा के डोलती'),540,250,68,cl(lt/.25))}
function S6(lt,t){const T=R(20)-R(17);const k=1+.08*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);sanctum(t,{doors:false});linga(820,1330,1.0,.3);putLive(LV.pq,lt,t,380,1500,680,1);x.restore();
  icon3(760,880,.48,t,(lt-(R(18)-R(17))+.2)/1.2,null);qmarks(lt,[[880,560,.15]]);tape(lt<R(18)-R(17)?'तो इस मंदिर का नाम…':'मकड़ी, साँप, हाथी पर क्यों?',540,250,lt<R(18)-R(17)?70:60,cl(lt/.25))}
function S7(lt,t){const T=R(23)-R(20),a=R(21)-R(20);kb(lt,T,1.08,1.0,540,900,540,960,()=>{sanctum(t);glowAt(540,900,600,'rgba(255,190,100,.25)');linga(540,1330,1.2,.6)});
  icon3(540,860,.85,t,(lt-a+.2)/1.0,['मकड़ी','साँप','हाथी']);if(lt>a)countTo(3,' अनोखे भक्त',540,470,84,(lt-a)/.6);tape(lt<a?'क्योंकि जवाब…':'तीन भक्तों की कहानी में',540,250,68,cl(lt/.25))}
function S8(lt,t){const T=R(26)-R(23);kb(lt,T,1.0,1.08,540,900,540,860,()=>{sanctum(t);linga(540,1330,1.1,.4);lampStand(540,1420,.9,t);putLive(LV.dq,lt,t,260,1500,580,1);putLive(LV.p,lt,t,830,1500,580,1)});
  tape(lt<R(24)-R(23)?'आपका जवाब? कमेंट करें':'भोलेनाथ के अनोखे भक्त',540,250,64,cl(lt/.25))}
function S9(lt,t){const T=R(30)-R(26),a=R(27)-R(26),b=R(28)-R(26),c=R(29)-R(26);kb(lt,T,1.08,1.0,540,980,540,1000,()=>{sanctum(t,{doors:false});linga(540,1400,2.0,.4);
    web(540,1120,300,ss((lt-b)/1.6));spider(540+Math.sin(t*.9)*120*(lt>b?1:0),1120+Math.cos(t*.9)*90*(lt>b?1:0),1.2,t);
    if(lt>c-.3){for(let i=0;i<14;i++){const u=((t*.5+hash(i))%1);const py=900+hash(i+3)*420;const px=Math.min(-40+u*700,540-Math.sqrt(Math.max(0,300*300-(py-1120)*(py-1120)))-8);x.fillStyle='rgba(210,180,130,.85)';x.beginPath();x.arc(px,py,6,0,6.28);x.fill()}}});
  lab('श्री — मकड़ी',540,470,58,(lt-a)/.3,CAPC[1]);if(lt>c)factCard('1','जाला बुनकर धूल से बचाती',540,600,(lt-c)/.35,40);tape(lt<a?'कहते हैं…':(lt<b?'श्री नाम की मकड़ी':(lt<c?'लिंग पर जाला बुनकर…':'धूल से बचाती थी')),540,250,68,cl(lt/.25))}
function S10(lt,t){const T=R(32)-R(30),a=R(31)-R(30);let hd;kb(lt,T,1.0,1.08,540,1000,540,960,()=>{sanctum(t,{doors:false});linga(620,1400,1.6,.4);hd=cobraUp(230,1450,.95,t,{h:460});
    const u=ss((lt-a)/1.0),gx=lerp(hd[0]+40,620,u),gy=lerp(hd[1]+60,1400-200*1.6-20,u);gem(gx,gy,22,t)});
  lab('काल — साँप',540,470,58,(lt-.2)/.3,CAPC[1]);if(lt>a)factCard('2','लिंग पर मणि चढ़ाता',540,600,(lt-a)/.35,40);tape(lt<a?'काल नाम का साँप':'लिंग पर मणि चढ़ाता',540,250,70,cl(lt/.25))}
function S11(lt,t){const T=R(34)-R(32),a=R(33)-R(32);kb(lt,T,1.06,1.0,540,960,540,1000,()=>{sanctum(t,{doors:false});linga(500,1400,1.4,.4);const tip=eleph(770,1440,1.0,t,{flip:-1,trunk:.25+.7*ss((lt-a+.3)/.6),ring:false,tilak:1});
    if(lt>a+.3){x.save();x.strokeStyle='rgba(170,220,255,.85)';x.lineWidth=18;x.lineCap='round';x.beginPath();x.moveTo(tip[0],tip[1]);x.quadraticCurveTo(tip[0]-60,tip[1]+20,505,1400-200*1.4);x.stroke();x.restore();for(let i=0;i<6;i++){x.fillStyle='rgba(200,235,255,.8)';x.beginPath();x.arc(440+i*24,1400-((t*90+i*13)%40),5,0,6.28);x.fill()}}});
  lab('हस्ती — हाथी',540,470,58,(lt-.2)/.3,CAPC[1]);if(lt>a)factCard('3','सूंड से नदी का जल',540,600,(lt-a)/.35,40);tape(lt<a?'हस्ती नाम का हाथी':'सूंड से नदी का जल',540,250,70,cl(lt/.25))}
function S12(lt,t){const T=R(38)-R(34),f=R(35)-R(34),d=R(37)-R(34);kb(lt,T,1.0,1.06,540,960,540,940,()=>{sanctum(t,{doors:false});linga(540,1330,1.0,.3);const k=1-ss((lt-d)/1.2);
    x.save();x.globalAlpha=k;cobraUp(200,1430,.8,t,{h:420});eleph(870,1440,1.0,t,{flip:-1,trunk:lt>f?.9:.4,ring:false});x.restore();dustCloud(540,1250,280,(lt-f)/1.6,t);
    if(lt>d){for(const [px,ph] of [[220,0],[860,1]]){const u=ss((lt-d-ph*.2)/1.6);glowAt(px+(540-px)*u*.3,1100-u*500,90,'rgba(255,240,190,'+(.75*(1-u*.4))+')')}}});
  if(lt>f&&lt<d)chip('टकराव',540,560,60,(lt-f)/.3,'#FFC24A','#111',-.04);if(lt>d)factCard('✦','दोनों ने प्राण त्यागे',540,560,(lt-d)/.35,44);
  tape(lt<f?'एक दिन…':(lt<d?'साँप और हाथी भिड़ गए':'वहीं प्राण त्याग दिए'),540,250,68,cl(lt/.25))}
function S13(lt,t){const T=R(42)-R(38),m=R(40)-R(38);kb(lt,T,1.06,1.0,540,940,540,980,()=>{sanctum(t,{doors:false});glowAt(540,800,700,'rgba(255,220,150,'+(.35+.2*ss(lt/1))+')');halo(330,720,230,t);linga(800,1340,1.1,1);
    const u=ss((lt-.6)/1.6);for(let i=0;i<3;i++){const sx=[620,760,940][i],sy=[700,560,700][i];glowAt(lerp(sx,800,u),lerp(sy,1150,u),70*(1-u*.5),'rgba(255,245,200,.85)')}putLive(LV.s,lt,t,330,1500,660,1)});
  
  if(lt>m){const nm=['श्री','काल','हस्ती'],k=lt-m;nm.forEach((w,i)=>{const p=ss((k-i*.35)/.35);if(p<=0)return;chip(w,lerp(i==0?-100:i==1?540:1180,300+i*240,p),600,70,p,i==0?'#9BE88A':i==1?'#FFC24A':'#F7EBD3','#111',(i-1)*.04)})}
  tape(lt<R(39)-R(38)?'भक्ति से प्रसन्न होकर…':(lt<m?'शिव ने तीनों को मोक्ष दिया':'श्री + काल + हस्ती'),540,250,lt<m?62:72,cl(lt/.25))}
function S14(lt,t){const T=R(45)-R(42);kb(lt,T,1.0,1.08,540,880,540,820,()=>{sanctum(t);linga(800,1330,1.1,.6);lampStand(640,1420,.8,t);putLive(LV.pq,lt,t,330,1500,690,1)});
  icon3(760,900,.42,t,1,null);tape(lt<R(43)-R(42)?'इन तीनों के नाम पर शिव मंदिर':'ये बात पता थी?',540,250,lt<R(43)-R(42)?60:72,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{sanctum(t);glowAt(540,1000,600,'rgba(255,190,100,.25)');linga(520,1330,1.2,.7);lampStand(700,1430,.8,t,1.1);spider(520,1118,.4,t);eleph(380,1345,.3,t,{trunk:.5,ring:false});
    putLive(LV.p,9,t,190,1500,450,1);putLive(LV.d,9,t,900,1500,430,1)},{cmt:'ॐ नमः शिवाय',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(45)})}
const SCN=[{at:0,f:S1},{at:R(4),f:S2,tr:'match',d:.5},{at:R(7),f:S3,tr:'whip',d:.4},{at:R(10),f:S4,tr:'leak',d:.5},{at:R(13),f:S5,tr:'dip',d:.5},{at:R(17),f:S6,tr:'push',d:.5},{at:R(20),f:S7,tr:'iris2',d:.6},
  {at:R(23),f:S8,tr:'fade',d:.5},{at:R(26),f:S9,tr:'match',d:.5},{at:R(30),f:S10,tr:'whip',d:.4},{at:R(32),f:S11,tr:'push',d:.5},{at:R(34),f:S12,tr:'dip',d:.5},{at:R(38),f:S13,tr:'leak',d:.6},{at:R(42),f:S14,tr:'fade',d:.5},{at:R(45),f:OUT,tr:'iris2',d:.6}];
function events(){ev(0,'drone',.45);ev(.1,'hit',.5);ev(R(1),'wind',.35);ev(R(2),'riser',.4);ev(R(3),'boom',.6);ev(R(4)-.3,'whoosh',.4);ev(R(5),'scribble',.35);ev(R(6),'hit',.6);ev(R(7)-.2,'whoosh',.4);ev(R(8),'drone',.4);ev(R(9),'boom',.65);ev(R(9)+.05,'clap',.45);
  ev(R(10)-.3,'whoosh',.4);ev(R(10)+.5,'tick',.4);ev(R(11)+.3,'bell',.45);ev(R(12),'water',.4);ev(R(13)-.3,'whoosh',.35);ev(R(14),'wind',.5);ev(R(15),'hit',.5);ev(R(17)-.3,'whoosh',.35);ev(R(18),'riser',.45);ev(R(19),'pop',.4);
  ev(R(20),'hit',.55);ev(R(21),'stamp',.45);ev(R(23)-.3,'whoosh',.35);ev(R(24),'tick',.35);ev(R(26)-.3,'whoosh',.35);ev(R(27),'pop',.4);ev(R(28),'scribble',.4);ev(R(29),'hit',.5);ev(R(30)-.2,'whoosh',.4);ev(R(31),'sparkle',.5);
  ev(R(32)-.3,'whoosh',.35);ev(R(33),'water',.5);ev(R(33)+.3,'hit',.45);ev(R(34)-.3,'whoosh',.35);ev(R(35),'boom',.6);ev(R(35)+.2,'rumble',.45);ev(R(37),'swell',.45);ev(R(38)-.3,'whoosh',.35);ev(R(38),'shankh',.5);ev(R(39),'sparkle',.5);
  ev(R(40),'hit',.5);ev(R(41),'stamp',.5);ev(R(41)+.35,'stamp',.45);ev(R(42)-.3,'whoosh',.35);ev(R(44),'tick',.4);outroHumanEv(R(45),{c:.5})}
