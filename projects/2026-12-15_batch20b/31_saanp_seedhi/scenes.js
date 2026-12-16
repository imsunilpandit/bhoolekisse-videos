var BIGF=1,CAPY=1420;
// 31 Saanp-Seedhi = Gyan Chaupar — trend26 "storybook lamp-light". PALETTE: indigo night + cloth-painting cream + saffron + snake green. Signature: the board itself (ladders glow gold, snakes slither) bookends.
TONE={warm:'rgba(255,170,80,.12)',shadow:'rgba(30,20,60,.22)',k:1};CAPC=['#FFB938','#7FE08A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[36];
KEYW=['साँप-सीढ़ी','खेल','सीढ़ी','अच्छाई','साँप','बुराई','मोक्ष!','ज्ञान','चौपड़','मोक्ष','कर्म','ज्ञानेश्वर','दया','भक्ति','क्रोध','लालच','दोगुने','पेटेंट','इंग्लैंड','असली'];
const GYAN=person({skin:'#b07a50',top:'bare',shawl:'#e07a20',bottom:'dhoti',botCol:'#f0a030',hair:RH.short('#16110c'),tilak:'#f4e3b0',necklace:'#6a3a1a',u:150});
const BOY=person({skin:'#b8865e',top:'kurta',topCol:'#3a7ac8',bottom:'pants',botCol:'#3a3a48',hair:RH.short('#14100c'),u:105,shoe:'#2a2018'});
const GIRL=person({female:1,skin:'#c08e64',top:'kurta',topCol:'#e0406a',bottom:'pants',botCol:'#f0d8a0',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,u:105,shoe:'#2a2018'});
const LV={};const PT={rsh:.6,rel:1.05,lsh:.12,lel:.1};
function setup(){LV.g=LIVE(GYAN,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.4)/.8)),t,1,.5));LV.gp=LIVE(GYAN,(lt,t)=>idle(smoothPose({},PT,ss((lt-.3)/.6)),t,2,.5));
  LV.b=LIVE(BOY,(lt,t)=>idle(smoothPose({},{rsh:1.1,rel:-.9+.5*Math.sin(t*5),head:.1},ss(lt/.5)),t,3,.6));LV.bw=LIVE(BOY,(lt,t)=>idle({rsh:2.4,rel:.2,lsh:.2,head:-.2},t,4,.6));
  LV.gi=LIVE(GIRL,(lt,t)=>idle(smoothPose({},{lsh:.4,lel:-1.6,rsh:.4,rel:-1.6,head:-.1},ss(lt/.5)),t,5,.6));LV.gc=LIVE(GIRL,(lt,t)=>idle(POSE.raise,t,6,.7))}
// ---- world ----
function night(t){skyV(['#120c2a','#2a1a4a','#4a2a4a','#6a3a3a']);glowAt(540,1100,700,'rgba(255,160,70,.28)');motes(t,30,'rgba(255,210,150,')}
function floorW(col='#6a3a22'){x.fillStyle=col;x.fillRect(-300,1380,W+600,900);x.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<8;i++)x.fillRect(-300,1400+i*80,W+600,4)}
function snake(ax,ay,bx,by,w,t,col='#2e9a4a',ph=0){const dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;x.save();x.lineCap='round';
  const pts=[];for(let i=0;i<=24;i++){const k=i/24,o=Math.sin(k*9+t*3+ph)*w*1.4*(1-k*.4);pts.push([ax+dx*k+nx*o,ay+dy*k+ny*o])}
  for(const [c,lw] of [['rgba(0,0,0,.35)',w+8],[col,w],[shd(col,.25),w*.4]]){x.strokeStyle=c;x.lineWidth=lw;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()}
  x.fillStyle='#1a1a10';for(let i=2;i<23;i+=3){x.beginPath();x.arc(pts[i][0],pts[i][1],w*.13,0,6.28);x.fill()}
  const [hx,hy]=pts[0];x.fillStyle=col;x.beginPath();x.ellipse(hx,hy,w*.95,w*.7,Math.atan2(dy,dx),0,6.28);x.fill();x.fillStyle='#ffe040';x.beginPath();x.arc(hx-w*.3,hy-w*.2,w*.18,0,6.28);x.arc(hx+w*.3,hy-w*.2,w*.18,0,6.28);x.fill();
  x.strokeStyle='#d02020';x.lineWidth=3;x.beginPath();x.moveTo(hx,hy-w*.6);x.lineTo(hx,hy-w*.6-14-6*Math.sin(t*12));x.stroke();x.restore()}
function ladder(ax,ay,bx,by,w,glow=0){const dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy),nx=-dy/L*w/2,ny=dx/L*w/2;x.save();if(glow){x.shadowColor='rgba(255,210,80,'+glow+')';x.shadowBlur=30}
  x.strokeStyle='#c8862a';x.lineWidth=w*.16;x.lineCap='round';x.beginPath();x.moveTo(ax+nx,ay+ny);x.lineTo(bx+nx,by+ny);x.moveTo(ax-nx,ay-ny);x.lineTo(bx-nx,by-ny);x.stroke();
  x.lineWidth=w*.1;const n=Math.max(3,Math.round(L/(w*.9)));for(let i=1;i<n;i++){const k=i/n;x.beginPath();x.moveTo(ax+dx*k+nx,ay+dy*k+ny);x.lineTo(ax+dx*k-nx,ay+dy*k-ny);x.stroke()}x.restore()}
// board: cx,cy centre, sz side, o.words (cloth version), o.hi index glow
const WORDS=['दया','भक्ति','क्रोध','लालच','सत्य','अहंकार','ज्ञान','मोह','दान','मोक्ष'];
function board(cx,cy,sz,t,o={}){x.save();x.translate(cx,cy);const c=sz/10;x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=40;x.fillStyle=o.cloth?'#efe0bc':'#f6ead0';x.fillRect(-sz/2-20,-sz/2-20,sz+40,sz+40);x.shadowBlur=0;
  for(let r=0;r<10;r++)for(let q=0;q<10;q++){const n=r*10+((r%2)?9-q:q)+1;const px=-sz/2+q*c,py=sz/2-(r+1)*c;x.fillStyle=o.cloth?((r+q)%2?'#e8c890':'#f2dcb0'):((r+q)%2?'#f0a848':'#fbe6b4');if(n===100)x.fillStyle='#ffd24a';x.fillRect(px+1,py+1,c-2,c-2);
    x.fillStyle='rgba(60,30,10,.55)';x.font=F(700,c*.26);x.textAlign='left';x.textBaseline='top';if(!o.cloth||n%7)x.fillText(n,px+5,py+4);
    if(o.cloth&&n%7===3){x.fillStyle='#7a2a12';x.font=F(700,c*.24);x.textAlign='center';x.textBaseline='middle';x.fillText(WORDS[n%10],px+c/2,py+c*.62)}}
  if(o.moksha){x.save();x.globalAlpha=o.moksha;glowAt(sz/2-c/2,-sz/2+c/2,c*2,'rgba(255,220,90,.9)');x.fillStyle='#7a2a12';x.font=F(800,c*.3);x.textAlign='center';x.fillText('मोक्ष',sz/2-c/2,-sz/2+c*.55);x.restore()}
  const S=[[.38,-.4,.14,.34,'#2e9a4a'],[-.15,-.42,-.35,.05,'#b8302a'],[.35,.1,.05,.42,'#3a6ac8']],L=[[-.4,.42,-.3,-.05],[.15,.35,.4,-.2],[-.05,-.1,.1,-.4]];
  L.forEach((l,i)=>ladder(l[0]*sz,l[1]*sz,l[2]*sz,l[3]*sz,c*.7,(o.lg||0)));if(o.snakes!==0)S.forEach((s,i)=>{if(o.extra||i<3)snake(s[0]*sz,s[1]*sz,s[2]*sz,s[3]*sz,c*.22,t,s[4],i)});
  if(o.extra){[[ -.42,-.2,-.2,.3,'#6a3a8a'],[.4,.08,.22,.42,'#2a8a8a'],[.0,-.45,.25,-.05,'#9a6a1a']].forEach((s,i)=>snake(s[0]*sz,s[1]*sz,s[2]*sz,s[3]*sz,c*.2,t,s[4],i+5))}
  x.restore()}
function token(px,py,s,col='#e23b3b'){x.save();x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(px,py+s*.9,s*.8,s*.25,0,0,6.28);x.fill();x.fillStyle=col;x.beginPath();x.arc(px,py-s*.6,s*.45,0,6.28);x.fill();x.beginPath();x.moveTo(px-s*.6,py+s*.8);x.lineTo(px+s*.6,py+s*.8);x.lineTo(px,py-s*.3);x.closePath();x.fill();x.restore()}
function dice(cx,cy,s,t,rot){x.save();x.translate(cx,cy);x.rotate(rot);x.fillStyle='#fbf4e4';x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=14;rr(-s/2,-s/2,s,s,s*.18);x.fill();x.shadowBlur=0;x.fillStyle='#b8302a';const n=1+Math.floor((t*6)%6);const D={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n];D.forEach(d=>{x.beginPath();x.arc(d[0]*s*.27,d[1]*s*.27,s*.09,0,6.28);x.fill()});x.restore()}
function ashram(t){skyV(['#2a1a3a','#7a3a3a','#d0703a','#f0b060']);glowAt(760,820,420,'rgba(255,190,110,.5)');ridge(1150,80,4,'#5a3a3a',0,t);for(let i=0;i<3;i++)hut(160+i*380,1330,.9+.15*(i%2),'#c8a070','#7a5030');x.fillStyle='#8a6a48';x.fillRect(-300,1320,W+600,900);x.fillStyle='rgba(0,0,0,.14)';x.fillRect(-300,1320,W+600,10)}
// ---- scenes ----
function S1(lt,t){const T=R(2);kb(lt,T,1.25,1.0,540,820,540,880,()=>{night(t);floorW();board(540,880,760,t,{});token(540-380+76*(2.5+3*ss((lt-.5)/1.2)),880+300-76*3*ss((lt-.5)/1.2),26);putLive(LV.b,lt,t,170,1500,560,1)});
  tape(lt<R(1)?'बचपन का साँप-सीढ़ी…':'सिर्फ़ खेल नहीं था!',540,250,66,cl(lt/.25))}
function S2(lt,t){const T=R(6)-R(2),b=R(4)-R(2);kb(lt,T,1.0,1.15,540,960,540,900,()=>{night(t);floorW();
  if(lt<b){ladder(380,1500,700,500,170,.6+.3*Math.sin(t*4));const k=ss((lt-.4)/1.6);token(380+320*k,1440-940*k,40,'#3a6ac8');lab('अच्छाई ↑',780,1200,58,(lt-.6)/.4,'#FFB938')}
  else{const l=lt-b;snake(720,560,360,1460,46,t,'#2e9a4a');const k=ss((l-.3)/1.2);token(720-360*k,560+900*k,40,'#3a6ac8');lab('बुराई ↓',260,800,58,(l-.4)/.4,'#7FE08A')}});
  tape(lt<b?'हर सीढ़ी = एक अच्छाई':'हर साँप = एक बुराई',540,250,62,cl(lt/.25))}
function S3(lt,t){const T=R(8)-R(6);kb(lt,T+.6,1.0,1.9,540,880,870,500,()=>{night(t);floorW();board(540,880,760,t,{moksha:ss((lt-.6)/.6),lg:.4})});halo(540,700,180*ss((lt-1)/.6),t);
  tape(lt<R(7)-R(6)?'आख़िरी मंज़िल…':'मोक्ष!',540,250,74,cl(lt/.25))}
function S4(lt,t){const T=R(11)-R(8);kb(lt,T,1.08,1.0,540,900,540,940,()=>{x.fillStyle='#2a1810';x.fillRect(-200,-200,W+400,H+400);glowAt(540,900,700,'rgba(255,170,90,.35)');
  x.save();x.translate(540,900);x.rotate(-.03+.01*Math.sin(t));x.translate(-540,-900);board(540,900,800,t,{cloth:1,moksha:1});x.restore();diya(160,1420,1.4,t,1);diya(920,1420,1.4,t,2)});
  tape(lt<R(10)-R(8)-.2?'"ज्ञान चौपड़"':'यानी "मोक्ष पट"',540,250,70,cl(lt/.25));lab('भारत का पुराना खेल',540,430,46,(lt-.3)/.4,'#F6E7C8')}
function S5(lt,t){const b=R(13)-R(11);kb(lt,R(15)-R(11),1.0,1.1,540,980,540,960,()=>{night(t);floorW();board(540,760,560,t,{moksha:.8});putLive(LV.gi,lt,t,300,1500,560,1);putLive(LV.bw,lt,t,800,1500,560,1)});
  if(lt<b)qmarks(lt,[[540,760,-.1],[700,640,.15]]);tape(lt<b?'खेल में मोक्ष का नक्शा?':'जवाब: कर्म का सबक',540,250,62,cl(lt/.25),lt<b?{}:{fill:'#7FE08A'})}
function S6(lt,t){kb(lt,R(19)-R(15),1.0,1.08,540,960,540,1000,()=>{night(t);floorW('#5a3220');board(540,1080,520,t,{});dice(430,1210,70,lt<1.4?t:0,lt<1.4?t*7:.3);dice(640,1240,70,lt<1.6?t+.3:.4,lt<1.6?-t*6:-.2);putLive(LV.b,lt,t,230,1500,520,1);putLive(LV.gc,lt,t,860,1500,520,1)});
  tape(lt<R(16)-R(15)?'आख़िरी बार कब खेली?':'कमेंट में बताइए 👇',540,250,62,cl(lt/.25))}
function S7(lt,t){kb(lt,R(22)-R(19),1.12,1.0,540,960,540,1000,()=>{ashram(t);putLive(LV.g,lt,t,540,1500,640,1)});
  tape(lt<R(20)-R(19)?'कहते हैं…':'संत ज्ञानेश्वर',540,250,70,cl(lt/.25));lab('तेरहवीं सदी • महाराष्ट्र',540,410,46,(lt-(R(20)-R(19))-.3)/.4,'#FFB938');if(lt>R(21)-R(19))lab('बच्चों को कर्म सिखाने',540,500,44,(lt-(R(21)-R(19)))/.4)}
function S8(lt,t){const b=R(24)-R(22);kb(lt,R(26)-R(22),1.0,1.1,540,960,540,920,()=>{night(t);floorW();
  if(lt<b){ladder(300,1450,640,560,150,.8);['दया','भक्ति'].forEach((w,i)=>chip(w,i?760:470,i?620:1250,54,(lt-.2-i*.5)/.4,'#FFB938'));const k=ss((lt-.6)/1.4);token(300+340*k,1400-840*k,36,'#e23b3b')}
  else{const l=lt-b;snake(760,520,300,1440,44,t,'#b8302a');['क्रोध','लालच'].forEach((w,i)=>chip(w,i?520:820,i?1260:560,54,(l-.2-i*.5)/.4,'#7FE08A'));const k=ss((l-.5)/1.2);token(760-460*k,560+880*k,36,'#e23b3b')}
  putLive(LV.gp,lt,t,170,1500,520,1)})}
function S9(lt,t){const T=R(30)-R(26);kb(lt,T,1.0,1.12,540,860,540,820,()=>{night(t);floorW();board(540,860,720,t,{extra:1})});
  factCard('🐍','साँप ≈ सीढ़ी × 2',540,420,(lt-(R(27)-R(26)))/.4,52);tape(lt<R(28)-R(26)?'साँप… दोगुने!':(lt<R(29)-R(26)?'बुराई का रास्ता आसान':'अच्छाई का मुश्किल!'),540,250,62,cl(lt/.25))}
function S10(lt,t){const T=R(34)-R(30),b=R(32)-R(30);kb(lt,T,1.0,1.1,540,940,540,900,()=>{skyV(['#1a2028','#3a4450','#6a6a6a','#8a8070']);glowAt(540,700,500,'rgba(230,220,190,.3)');floorW('#4a3a30');
  board(540,880,700,t,{cloth:lt<b+.4,moksha:lt<b?1:0});if(lt>b){x.save();x.globalAlpha=ss((lt-b)/.5);WORDS.slice(0,6).forEach((w,i)=>{const yy=600+i*90+(lt-b)*420*(1+hash(i));chip(w,260+hash(i+3)*560,yy,40,1,'#e8c890','#7a2a12',hash(i)-.5)});x.restore()}});
  stamp('PATENT 1892',540,900,74,(lt-.5)/1.2,'#E23B3B');tape(lt<b?'1892 • इंग्लैंड':'सबक हटा… बस खेल',540,250,64,cl(lt/.25))}
function S11(lt,t){kb(lt,R(36)-R(34),1.1,1.0,540,960,540,1000,()=>{ashram(t);board(370,900,380,t,{moksha:1,lg:.6});putLive(LV.g,lt,t,770,1500,540,1);putLive(LV.b,lt,t,170,1500,420,1);putLive(LV.gi,lt,t,490,1500,420,1)});
  tape(lt<R(35)-R(34)?'असली मतलब…':'पता था?',540,250,70,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{ashram(t);board(370,880,380,t,{cloth:1,moksha:1,lg:.6});putLive(LV.g,9,t,770,1500,540,1);putLive(LV.gc,9,t,170,1500,420,1);putLive(LV.b,9,t,480,1500,420,1)},{cmt:'ज्ञान चौपड़',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(36)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(6),f:S3,tr:'push',d:.5},{at:R(8),f:S4,tr:'leak',d:.5},{at:R(11),f:S5,tr:'match',d:.5},{at:R(15),f:S6,tr:'whip',d:.4},{at:R(19),f:S7,tr:'iris2',d:.6},{at:R(22),f:S8,tr:'push',d:.5},{at:R(26),f:S9,tr:'whip',d:.4},{at:R(30),f:S10,tr:'leak',d:.5},{at:R(34),f:S11,tr:'match',d:.5},{at:R(36),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'drone',.45);ev(.1,'hit',.6);ev(.6,'click',.4);ev(R(1),'hit',.7);ev(R(2)-.25,'whoosh',.4);ev(R(2)+.4,'sparkle',.45);ev(R(4),'hit',.5);ev(R(4)+.3,'slap',.45);ev(R(6)-.25,'whoosh',.4);ev(R(7),'bell',.55);ev(R(7)+.1,'sparkle',.5);
  ev(R(8)-.3,'whoosh',.35);ev(R(9),'page',.45);ev(R(11)-.2,'whoosh',.35);ev(R(12),'riser',.55);ev(R(13),'hit',.55);ev(R(15)-.25,'whoosh',.4);ev(R(15)+.1,'click',.5);ev(R(15)+.5,'click',.4);ev(R(19)-.3,'whoosh',.35);ev(R(19),'bell',.4);
  ev(R(22)-.25,'whoosh',.4);ev(R(23),'sparkle',.45);ev(R(24),'slap',.5);ev(R(26)-.25,'whoosh',.4);ev(R(27),'hit',.55);ev(R(30)-.25,'whoosh',.4);ev(R(30)+.5,'stamp',.6);ev(R(32),'rip',.45);ev(R(34)-.25,'whoosh',.35);ev(R(35),'hit',.5);outroHumanEv(R(36),{c:.5})}
