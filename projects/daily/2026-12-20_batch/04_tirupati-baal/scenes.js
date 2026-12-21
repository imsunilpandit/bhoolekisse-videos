var BIGF=1,CAPY=1420;
// 04 Tirumala — why devotees offer hair: Neela Devi's sacrifice for Srinivasa (legend) — trend26.
// PALETTE: Tirumala dawn rose + Ananda-Nilayam gold + Neela Devi indigo + sandal-paste yellow. Signature: one long dark braid turning into a golden strand of light; the seven hills with Neeladri lit.
TONE={warm:'rgba(255,180,120,.10)',shadow:'rgba(40,30,80,.22)',k:1};CAPC=['#FFCF5A','#9AB8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[41];
KEYW=['सत्ताईस','बारह','लाख','बाल','भगवान','चोट','राजकुमारी','काटकर','आंध्र','तिरुमला','वेंकटेश्वर','कलियुग','श्रीनिवास','क्यों','त्याग','चरवाहे','वार','नीला','देवी','वचन','सात','नीलाद्रि'];
function crownN(g,u,sp,rx,ry){mukut('#e0b020','#b0182a')(g,u,sp,rx,ry);const ey=-ry*.05;g.fillStyle='#f6f2e8';g.beginPath();g.moveTo(-u*.075,-ry*.52);g.lineTo(-u*.05,-ry*.52);g.lineTo(-u*.03,ey-u*.07);g.quadraticCurveTo(0,ey-u*.04,u*.03,ey-u*.07);g.lineTo(u*.05,-ry*.52);g.lineTo(u*.075,-ry*.52);g.lineTo(u*.05,ey-u*.05);g.quadraticCurveTo(0,ey-u*.005,-u*.05,ey-u*.05);g.closePath();g.fill();
  g.fillStyle='#d8201e';g.fillRect(-u*.011,-ry*.5,u*.022,ry*.36)}
const tonsure=(g,u,sp,rx,ry)=>{g.fillStyle='rgba(236,196,96,.92)';g.beginPath();g.ellipse(0,-ry*.62,rx*.82,ry*.36,0,Math.PI,0);g.fill()};
const longHair=(col)=>(g,u)=>{blob(g,0,-u*.1,u*.27,u*.22,col);blob(g,0,u*.45,u*.2,u*.6,col)};
const STAFF=(g,L,R,u)=>{g.save();g.strokeStyle='#6a4626';g.lineCap='round';g.lineWidth=u*.07;g.beginPath();g.moveTo(R.wx+u*.05,R.wy-u*1.1);g.lineTo(R.wx-u*.05,R.wy+u*1.6);g.stroke();g.restore()};
const SRI=person({skin:'#2e3c5e',top:'bare',bottom:'dhoti',botCol:'#e8b420',border:'#b81e18',crown:crownN,kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),waist:'#d4a017'});
const NEE=person({female:1,skin:'#efc49a',top:'blouse',topCol:'#2a3a9a',bottom:'saree',botCol:'#3a4ab8',border:'#f0c020',pallu:'#7a5ad8',hair:RH.bun('#120c0a'),hairBack:RH.bunBack('#120c0a'),bindi:1,necklace:'#d4a017',crown:tiara('#d4a017'),bangle:'#d4a017',kundal:1});
const GOP=person({skin:'#8a5a36',top:'bare',bottom:'dhoti',botCol:'#e8d8b0',border:'#8a5a2a',crown:turban('#e0a020'),mous:'#1a1008',hair:RH.short('#1a1008'),shawl:'#c8401a',prop:STAFF});
const BH1=person({skin:'#9a6a44',top:'kurta',topCol:'#f0e6d0',bottom:'dhoti',botCol:'#f0e6d0',hair:tonsure,tilak:'#e84a1a',shawl:'#d8a020'});
const BH2=person({female:1,skin:'#a87048',top:'blouse',topCol:'#c8302a',bottom:'saree',botCol:'#e0a020',border:'#2a7a3a',pallu:'#2a7a3a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017'});
const BH3=person({skin:'#7a5034',top:'bare',bottom:'dhoti',botCol:'#f4ecd8',border:'#d8a020',hair:tonsure,tilak:'#f4f0e0',janeu:1,u:140});
const LV={};
function setup(){LV.s=LIVE(SRI,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,1,.4));LV.sh=LIVE(SRI,(lt,t)=>idle(Object.assign({},POSE.bless,{head:.1}),t,2,.4));
  LV.n=LIVE(NEE,(lt,t)=>idle(smoothPose({},{rsh:.45,rel:-1.2,lsh:.12,lel:.1,head:-.05},ss((lt-.2)/.5)),t,3,.5));LV.nn=LIVE(NEE,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,4,.5));LV.no=LIVE(NEE,(lt,t)=>idle(smoothPose({},POSE.offer,ss((lt-.2)/.5)),t,5,.5));
  LV.g=LIVE(GOP,(lt,t)=>idle(smoothPose({rsh:.3,rel:-.4,lsh:.12,lel:.1},{rsh:1.9,rel:.9,lsh:.2,lel:.1,head:-.05},ss((lt-.4)/.35)),t,6,.5));
  LV.b=LIVE(BH1,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,7,.6));LV.bq=LIVE(BH1,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,8,.6));
  LV.w=LIVE(BH2,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,9,.6));LV.wq=LIVE(BH2,(lt,t)=>idle({rsh:.9,rel:-1.9,head:.18},t,10,.6));LV.c=LIVE(BH3,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.5)/.6)),t,11,.6))}
// ---- world ----
function dawnSky(t,k=0){skyV(k==1?['#1a1a4a','#4a3a7a','#c86a7a','#f8b880']:(k==2?['#0e1230','#24285a','#4a3a6a','#6a4a6a']:['#5a7ac8','#a8b8e0','#f0c8b0','#f8e0c0']));if(k!=2)cloudBank(t,420,'rgba(255,230,220,.3)',5,6)}
function sevenHills(y,t,hi=-1,p=1){const xs=[60,210,360,540,720,870,1020];xs.forEach((hx,i)=>{const h=180+((i*37)%5)*30+(i==3?80:0);const lit=i==hi;x.fillStyle=lit?shd('#4a7a4a',.25*p):shd('#3a5a3a',(i%2)*.08);x.beginPath();x.moveTo(hx-200,y+40);x.quadraticCurveTo(hx,y-h*2,hx+200,y+40);x.fill();
  if(lit)glowAt(hx,y-h*.8,220,'rgba(150,180,255,'+(.45*p)+')')});x.fillStyle='#2e4a2e';x.fillRect(-300,y+30,W+600,H)}
function vimana(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);glowAt(0,-120,260,'rgba(255,210,110,.45)');x.fillStyle='#d8a020';x.fillRect(-150,-90,300,90);x.fillStyle='#e8b830';for(let i=0;i<3;i++){const w=220-i*60;x.fillRect(-w/2,-90-(i+1)*50,w,50)}
  x.fillStyle='#f0c840';x.beginPath();x.ellipse(0,-260,60,40,0,Math.PI,0);x.fill();x.fillRect(-6,-330,12,70);x.beginPath();x.arc(0,-334,12,0,6.28);x.fill();x.fillStyle='rgba(120,70,10,.35)';for(let i=0;i<5;i++)x.fillRect(-130+i*60,-80,30,60);x.restore()}
function crowdBald(t,y,n=11){for(let i=0;i<n;i++){const px=40+i*(1000/(n-1)),s=.8+hash(i)*.3,by=y+Math.sin(t*2+i)*3;x.fillStyle=['#f0e6d0','#c8302a','#e0a020','#f0e6d0','#2a7a3a'][i%5];x.beginPath();x.ellipse(px,by,40*s,66*s,0,0,6.28);x.fill();x.fillStyle='#8a5a38';x.beginPath();x.arc(px,by-82*s,24*s,0,6.28);x.fill();x.fillStyle='rgba(236,196,96,.95)';x.beginPath();x.arc(px,by-88*s,20*s,Math.PI,0);x.fill()}}
function braid(x0,y0,len,s,t,col='#140c0a',gold=0){x.save();x.translate(x0,y0);x.rotate(Math.sin(t*1.5)*.06);for(let i=0;i<10;i++){const yy=i*len/10;x.fillStyle=gold?shd('#e0b040',(i%2)*.15):(i%2?col:shd(col,.12));x.beginPath();x.ellipse((i%2?4:-4)*s,yy,11*s,len/16,i%2?.3:-.3,0,6.28);x.fill()}
  x.fillStyle=gold?'#fff0b0':'#c8202a';x.beginPath();x.arc(0,len,7*s,0,6.28);x.fill();if(gold)glowAt(0,len/2,len*.8,'rgba(255,220,120,.5)');x.restore()}
function flash(cx,cy,p,r=200){if(p<=0||p>1)return;x.save();x.globalAlpha=1-p;glowAt(cx,cy,r*1.3,'rgba(255,250,210,.95)');x.strokeStyle='#fff6c0';x.lineWidth=6;for(let i=0;i<10;i++){const a=i/10*6.28,rr2=30+p*r;x.beginPath();x.moveTo(cx+Math.cos(a)*24,cy+Math.sin(a)*24);x.lineTo(cx+Math.cos(a)*rr2,cy+Math.sin(a)*rr2);x.stroke()}x.restore()}
function glade(t){skyV(['#4a7aa8','#8ab8c8','#d8e0b8','#c8d8a0']);for(let i=0;i<9;i++){const tx=hash(i+2)*W,th=500+hash(i)*300;x.fillStyle='#4a3a28';x.fillRect(tx-14,1340-th,28,th);x.fillStyle=shd('#3a6a3a',(hash(i+5)-.5)*.3);x.beginPath();x.ellipse(tx,1340-th,140,110,0,0,6.28);x.fill()}
  x.fillStyle='#6a8a46';x.fillRect(-300,1330,W+600,800);x.fillStyle='#8a6a40';x.beginPath();x.moveTo(470,1340);x.quadraticCurveTo(540,1180,610,1340);x.fill()}
function headOf(cx,feet,h){const [c2,f2,h2]=bigT(cx,feet,h);return [c2,f2-h2*.9]}
// ---- scenes ----
function S1(lt,t){const T=R(3),c=R(1);kb(lt,T,1.1,1.0,540,900,540,960,()=>{dawnSky(t);sevenHills(1100,t);vimana(540,1040,.7,t);crowdBald(t,1250);putLive(LV.b,lt,t,250,1500,560,1);putLive(LV.c,lt,t,820,1500,540,1)});
  countTo(1200000,'+',540,440,96,(lt-c+.2)/1.6);if(lt>R(2))lab('बाल चढ़ाए!',540,560,56,(lt-R(2))/.3,CAPC[0]);tape(lt<c?'सिर्फ़ 27 दिनों में…':(lt<R(2)?'12 लाख से ज़्यादा लोग':'अपने बाल चढ़ा दिए!'),540,250,70,cl(lt/.25))}
function S2(lt,t){const T=R(7)-R(3),a=R(4)-R(3),b=R(6)-R(3);kb(lt,T,1.0,1.08,540,880,540,820,()=>{dawnSky(t,1);glowAt(540,800,600,'rgba(255,210,150,.3)');sevenHills(1250,t);putLive(lt<a+.2?LV.s:LV.sh,lt<a+.2?lt:lt-a-.2,t,540,1500,680,1)});
  const [hx,hy]=headOf(540,1500,680);flash(hx+60,hy+20,(lt-a-.3)/.6,160);if(lt>b)lab('बाल चले गए!',540,470,56,(lt-b)/.3,CAPC[1]);
  tape(lt<a?'कहते हैं…':(lt<b?'भगवान के सिर पर चोट':'वहाँ से बाल चले गए!'),540,250,68,cl(lt/.25))}
function S3(lt,t){const T=R(10)-R(7),a=R(8)-R(7),b=R(9)-R(7);kb(lt,T,1.06,1.0,540,900,540,960,()=>{dawnSky(t,1);sevenHills(1250,t,4,.5);const L=lt<b?LV.n:LV.no;putLive(L,lt<b?lt:lt-b,t,460,1500,660,1);const [px,py]=handPos(L,460,1500,660,1);braid(px,py,260,1.2,t,'#140c0a',lt>b?1:0);flash(px,py+40,(lt-a-.2)/.5,120)});
  lab('राजकुमारी',800,520,54,(lt-.2)/.3,CAPC[1]);if(lt>a)chip('✂ बाल काटे',800,640,52,(lt-a)/.3,'#FFCF5A','#111',.05);tape(lt<a?'फिर एक राजकुमारी ने…':(lt<b?'अपने बाल काटकर…':'भगवान को दे दिए!'),540,250,68,cl(lt/.25))}
function S4(lt,t){const T=R(13)-R(10),m=R(11)-R(10)+.3;
  if(lt<m){dawnSky(t,2);x.fillStyle='rgba(8,8,20,.5)';x.fillRect(0,0,W,H);indiaMap(540,900,640,lt/.9,[.47,.79],'तिरुमला • आंध्र प्रदेश');tape('आंध्र प्रदेश',540,250,76,cl(lt/.25));return}
  const l=lt-m;kb(l,T-m,1.1,1.0,540,960,540,1000,()=>{dawnSky(t);sevenHills(1150,t);vimana(540,1060,1.0,t);x.fillStyle='#3a4a2e';x.fillRect(-300,1300,W+600,800);putLive(LV.w,l,t,850,1500,440,1)});
  lab('भगवान वेंकटेश्वर का धाम',540,470,52,(l-(R(12)-R(10)-m))/.3,CAPC[0]);tape('तिरुमला',540,250,78,cl(l/.25))}
function S5(lt,t){const T=R(17)-R(13),a=R(14)-R(13),c=R(16)-R(13);kb(lt,T,1.08,1.0,540,940,540,980,()=>{dawnSky(t,1);halo(540,640,240,t);sevenHills(1250,t);putLive(LV.s,lt,t,540,1500,700,1)});
  if(lt>a)lab('कलियुग',230,560,52,(lt-a)/.3,CAPC[1]);if(lt>c)lab('श्रीनिवास',850,560,56,(lt-c)/.3,CAPC[0]);tape(lt<a?'कहते हैं…':(lt<c?'ये कहानी कलियुग की है':'श्रीनिवास बनकर धरती पर'),540,250,66,cl(lt/.25))}
function S6(lt,t){const T=R(19)-R(17);const k=1+.08*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);dawnSky(t);sevenHills(1150,t);vimana(820,1080,.6,t);x.fillStyle='#3a4a2e';x.fillRect(-300,1300,W+600,800);putLive(LV.bq,lt,t,400,1500,690,1);x.restore();
  qmarks(lt,[[860,600,.15],[180,640,-.12]]);tape(lt<R(18)-R(17)?'तो लाखों भक्त यहाँ…':'बाल क्यों चढ़ाते हैं?',540,250,70,cl(lt/.25))}
function S7(lt,t){const T=R(22)-R(19),a=R(20)-R(19),b=R(21)-R(19);kb(lt,T,1.06,1.0,540,900,540,960,()=>{dawnSky(t,1);glowAt(540,800,600,'rgba(160,180,255,.3)');sevenHills(1250,t,4,1);putLive(LV.nn,lt,t,540,1500,680,1)});
  if(lt>b)factCard('★','त्याग',540,480,(lt-b)/.35,60);tape(lt<a?'क्योंकि जवाब…':(lt<b?'एक राजकुमारी के…':'त्याग में छिपा है'),540,250,70,cl(lt/.25))}
function S8(lt,t){const T=R(25)-R(22);kb(lt,T,1.0,1.08,540,900,540,860,()=>{dawnSky(t);sevenHills(1150,t);vimana(540,1080,.6,t);x.fillStyle='#3a4a2e';x.fillRect(-300,1300,W+600,800);putLive(LV.wq,lt,t,250,1500,580,1);putLive(LV.b,lt,t,830,1500,580,1)});
  tape(lt<R(23)-R(22)?'आपका जवाब? कमेंट करें':'बालाजी के अनसुने किस्से',540,250,64,cl(lt/.25))}
function S9(lt,t){const T=R(29)-R(25),a=R(26)-R(25),b=R(27)-R(25),c=R(28)-R(25);kb(lt,T,1.04,1.0,540,940,540,960,()=>{glade(t);putLive(LV.g,lt-a+.4,t,250,1500,600,1);putLive(lt<b?LV.s:LV.sh,lt<b?lt:lt-b,t,830,1500,640,1)});
  flash(560,780,(lt-a-.2)/.6,220);const [hx,hy]=headOf(830,1500,640);if(lt>b)flash(hx+50,hy+10,(lt-b)/.6,110);
  lab('चरवाहा',250,470,52,(lt-a)/.3,CAPC[0]);if(lt>c)factCard('!','छोटी सी जगह से बाल गए',540,580,(lt-c)/.35,42);tape(lt<a?'कहते हैं…':(lt<b?'एक चरवाहे के वार से':(lt<c?'प्रभु के सिर पर…':'बाल चले गए')),540,250,68,cl(lt/.25))}
function S10(lt,t){const T=R(33)-R(29),a=R(30)-R(29),b=R(31)-R(29),c=R(32)-R(29);kb(lt,T,1.0,1.05,540,940,540,920,()=>{dawnSky(t,1);sevenHills(1250,t);putLive(lt<c?LV.n:LV.no,lt<c?lt:lt-c,t,280,1500,600,1);putLive(LV.sh,lt+2,t,820,1500,640,1);
    const L=lt<c?LV.n:LV.no;const [px,py]=handPos(L,280,1500,600,1);const [hx,hy]=headOf(820,1500,640);if(lt<c+.1)braid(px,py,230,1.1,t,'#140c0a',lt>b?1:0);flash(px,py+40,(lt-b)/.5,110);
    if(lt>c){const u=ss((lt-c)/1.0);const gx=lerp(px,hx,u),gy=lerp(py,hy-20,u)-Math.sin(u*Math.PI)*160;glowAt(gx,gy,90,'rgba(255,220,120,.9)');x.save();x.translate(gx,gy);x.rotate(-.8+u*.8);braid(0,-40,110,.8,t,'#140c0a',1);x.restore()}});
  lab('नीला देवी',280,470,54,(lt-a)/.3,CAPC[1]);tape(lt<a?'ये देखकर…':(lt<b?'गंधर्व राजकुमारी नीला देवी':(lt<c?'अपने बाल काटे…':'प्रभु के सिर पर लगा दिए')),540,250,lt<b&&lt>a?60:68,cl(lt/.25))}
function S11(lt,t){const T=R(36)-R(33),a=R(34)-R(33);kb(lt,T,1.06,1.0,540,940,540,980,()=>{dawnSky(t,1);glowAt(700,800,600,'rgba(255,220,150,.35)');halo(760,640,200,t);sevenHills(1250,t,4,.6);putLive(LV.nn,lt,t,280,1500,600,1);putLive(LV.s,lt,t,780,1500,660,1)});
  lab('वचन',780,470,58,(lt-.3)/.3,CAPC[0]);if(lt>a)factCard('✦','भक्तों के बाल → नीला देवी को',540,590,(lt-a)/.35,40);tape(lt<a?'प्रसन्न होकर प्रभु ने वचन दिया':(lt<R(35)-R(33)?'भक्त जो बाल चढ़ाएँगे…':'वो नीला देवी को अर्पित'),540,250,62,cl(lt/.25))}
function S12(lt,t){const T=R(39)-R(36),c=R(38)-R(36);kb(lt,T,1.0,1.06,540,960,540,940,()=>{dawnSky(t);sevenHills(1250,t,4,ss((lt-c+.3)/.5));vimana(540,1180,.55,t);x.fillStyle='#2e4a2e';x.fillRect(-300,1300,W+600,800);putLive(LV.c,lt,t,180,1500,420,1)});
  countTo(7,' पहाड़ियाँ',540,440,90,lt/.8);if(lt>c){lab('नीलाद्रि',720,800,60,(lt-c)/.3,CAPC[1]);x.save();x.strokeStyle=CAPC[1];x.lineWidth=4;x.beginPath();x.moveTo(720,840);x.lineTo(720,960);x.stroke();x.restore()}
  tape(lt<R(37)-R(36)?'सात पहाड़ियों में…':(lt<c?'एक का नाम आज भी…':'नीलाद्रि है'),540,250,70,cl(lt/.25))}
function S13(lt,t){const T=R(41)-R(39);kb(lt,T,1.0,1.08,540,880,540,820,()=>{dawnSky(t,1);sevenHills(1150,t,4,.6);vimana(800,1080,.55,t);x.fillStyle='#3a4a2e';x.fillRect(-300,1300,W+600,800);putLive(LV.wq,lt,t,360,1500,690,1)});
  x.save();x.font=F(900,130);x.textAlign='center';x.fillStyle=CAPC[0];x.globalAlpha=ss((lt-.4)/.4);x.fillText('?',880+Math.sin(t*3)*6,800);x.restore();tape(lt<R(40)-R(39)?'बाल चढ़ाने के पीछे…':'ये कहानी पता थी?',540,250,70,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{dawnSky(t,1);sevenHills(1150,t,4,.5);vimana(540,1060,.7,t);x.fillStyle='#3a4a2e';x.fillRect(-300,1300,W+600,800);crowdBald(t,1300,9);glowAt(540,1150,300,'rgba(255,220,150,.4)');putLive(LV.s,9,t,540,1500,430,1);
    putLive(LV.b,9,t,200,1500,450,1);putLive(LV.w,9,t,880,1500,430,1)},{cmt:'गोविंदा',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(41)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'leak',d:.5},{at:R(7),f:S3,tr:'push',d:.5},{at:R(10),f:S4,tr:'whip',d:.4},{at:R(13),f:S5,tr:'iris2',d:.6},{at:R(17),f:S6,tr:'dip',d:.5},{at:R(19),f:S7,tr:'match',d:.5},
  {at:R(22),f:S8,tr:'fade',d:.5},{at:R(25),f:S9,tr:'whip',d:.4},{at:R(29),f:S10,tr:'leak',d:.5},{at:R(33),f:S11,tr:'push',d:.5},{at:R(36),f:S12,tr:'iris2',d:.6},{at:R(39),f:S13,tr:'match',d:.5},{at:R(41),f:OUT,tr:'dip',d:.6}];
function events(){ev(0,'bell',.35);ev(.1,'hit',.55);ev(R(1),'riser',.45);ev(R(1)+1.4,'hit',.55);ev(R(2),'boom',.6);ev(R(3)-.3,'whoosh',.4);ev(R(4)+.3,'hit',.6);ev(R(6),'boom',.5);ev(R(7)-.3,'whoosh',.35);ev(R(8)+.2,'slap',.45);ev(R(9),'sparkle',.5);
  ev(R(10)-.2,'whoosh',.4);ev(R(10)+.6,'tick',.4);ev(R(11),'bell',.45);ev(R(12),'shankh',.45);ev(R(13)-.3,'whoosh',.35);ev(R(14),'swell',.45);ev(R(16),'sparkle',.45);ev(R(17)-.3,'whoosh',.35);ev(R(18),'riser',.5);ev(R(19),'hit',.55);ev(R(21),'stamp',.45);
  ev(R(22)-.3,'whoosh',.35);ev(R(23),'tick',.35);ev(R(25)-.2,'whoosh',.4);ev(R(26)+.2,'hit',.6);ev(R(27),'hit',.45);ev(R(28),'tick',.35);ev(R(29)-.3,'whoosh',.35);ev(R(30),'flap',.4);ev(R(31),'slap',.45);ev(R(32),'sparkle',.55);ev(R(32)+.9,'hit',.45);
  ev(R(33)-.3,'whoosh',.35);ev(R(33),'shankh',.45);ev(R(34),'bell',.4);ev(R(35),'hit',.5);ev(R(36)-.3,'whoosh',.35);ev(R(37),'tick',.35);ev(R(38),'boom',.5);ev(R(39)-.3,'whoosh',.35);ev(R(40),'tick',.4);outroHumanEv(R(41),{c:.5})}
