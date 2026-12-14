var BIGF=1,CAPY=1420;
// 21 Chidambaram Nataraja — trend26. PALETTE: temple-lamp gold + deep vermilion + night indigo (akash). Signature: the empty space behind the curtain glows; Nataraja inside a ring of fire; black/red curtain.
TONE={warm:'rgba(255,170,70,.12)',shadow:'rgba(40,20,60,.22)',k:1};CAPC=['#FFB938','#FF6A4A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[37];
KEYW=['खाली','पर्दा','पर्दे','सोने','बेलपत्रों','चिदंबरम','नटराज','आकाश','आकाश।','पाँच','तत्वों','अग्नि,','रहस्यम।','ईश्वर','लाल','काला,'];
function jata(g,u,sp,rx,ry){const y0=-ry*.62;g.fillStyle='#16100e';g.beginPath();g.ellipse(0,y0-u*.25,rx*.62,u*.42,0,0,2*PI);g.fill();g.strokeStyle='rgba(120,80,50,.5)';g.lineWidth=u*.02;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*rx*.18,y0+u*.05);g.quadraticCurveTo(i*rx*.28,y0-u*.3,i*rx*.1,y0-u*.6);g.stroke()}
  g.fillStyle='#f4eed8';g.beginPath();g.arc(rx*.42,y0-u*.42,u*.14,-.6,2.4);g.arc(rx*.5,y0-u*.47,u*.12,2.2,-.4,true);g.fill();
  g.strokeStyle='#d4a017';g.lineWidth=u*.035;g.beginPath();g.ellipse(0,y0+u*.02,rx*.95,u*.08,0,PI,2*PI);g.stroke();g.fillStyle='#c81e2a';g.beginPath();g.arc(0,y0-u*.04,u*.04,0,2*PI);g.fill()}
const SHIV=person({skin:'#5a7aa8',top:'bare',bottom:'dhoti',botCol:'#c88a2a',border:'#2a1a10',crown:jata,kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4f0e6'});
const DIK=person({skin:'#8a5a38',top:'bare',bottom:'dhoti',botCol:'#f0e8d0',border:'#b81e18',shawl:'#e8dcc0',janeu:1,hair:RH.bald('#1a1410'),mous:'#1a1410',tilak:'#f4f0e6',necklace:'#5a321a',prop:PROP.lamp});
const BHAKT=person({female:1,skin:'#b07c52',top:'blouse',topCol:'#2a5a8a',bottom:'saree',botCol:'#e0a020',border:'#b81e18',pallu:'#c8402a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,necklace:'#d4a017'});
const DANCE={rsh:.55,rel:-1.9,lsh:1.25,lel:.55,lhip:-.75,lkn:1.1,rkn:.25,head:.05};
const LV={};
function setup(){LV.shiv=LIVE(SHIV,(lt,t)=>idle(Object.assign({},DANCE,{lean:.05*Math.sin(t*2)}),t,1,.5));LV.shivB=LIVE(SHIV,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,2,.5));
  LV.dik=LIVE(DIK,(lt,t)=>idle({rsh:.45,rel:-1.5,lsh:.2,head:-.1},t,3,.6));LV.dikP=LIVE(DIK,(lt,t)=>idle(smoothPose({},{rsh:1.3,rel:-.3,lsh:.2,head:.2},ss((lt-.2)/.6)),t,4,.6));
  LV.dikN=LIVE(DIK,(lt,t)=>idle(POSE.namaste,t,5,.5));LV.bh=LIVE(BHAKT,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.7)),t,6,.6))}
// ---- world ----
function hall(t,dark=0){x.fillStyle='#1a0c08';x.fillRect(-300,-300,W+600,H+600);glowAt(540,860,760,'rgba(255,160,70,'+(.32-dark*.15)+')');
  x.fillStyle='#3a1a10';for(const px of[60,1020]){x.fillRect(px-50,200,100,1200);x.fillStyle='#5a2a16';for(let j=0;j<6;j++)x.fillRect(px-58,260+j*190,116,22);x.fillStyle='#3a1a10'}
  x.fillStyle='#c9a227';x.fillRect(-300,180,W+600,18);for(let i=0;i<14;i++){x.fillStyle='rgba(255,200,90,.5)';x.beginPath();x.arc(i*84,210,10,0,6.28);x.fill()}
  x.fillStyle='#4a2414';x.fillRect(-300,1380,W+600,700);x.fillStyle='rgba(255,200,120,.08)';for(let i=0;i<8;i++)x.fillRect(-300,1400+i*60,W+600,3);motes(t,22)}
function prabha(cx,cy,r,t,a=1){x.save();x.globalAlpha=a;x.strokeStyle='#d4a017';x.lineWidth=14;x.beginPath();x.arc(cx,cy,r,Math.PI*.82,Math.PI*2.18);x.stroke();
  for(let i=0;i<26;i++){const an=Math.PI*.82+i/25*Math.PI*1.36,fl=18+10*Math.sin(t*9+i*1.7);x.fillStyle=i%2?'#ff8a2a':'#ffc23a';x.beginPath();x.moveTo(cx+Math.cos(an-.05)*r,cy+Math.sin(an-.05)*r);x.lineTo(cx+Math.cos(an)*(r+fl+16),cy+Math.sin(an)*(r+fl+16));x.lineTo(cx+Math.cos(an+.05)*r,cy+Math.sin(an+.05)*r);x.fill()}x.restore()}
function nataraj(lt,t,cx,feet,h,a=1){const [c2,f2,h2]=bigT(cx,feet,h);glowAt(c2,f2-h2*.5,h2*.6,'rgba(255,170,60,'+(.35*a)+')');prabha(c2,f2-h2*.5,h2*.48,t,a);
  x.fillStyle='rgba(212,160,23,'+a+')';x.fillRect(c2-h2*.3,f2-8,h2*.6,26);putLive(LV.shiv,lt,t,cx,feet,h,a)}
function curtain(cx,top,w,h,open,t,inside=0){x.save();const half=w/2*(1-open*.92);const sw=Math.sin(t*1.6)*6;
  x.fillStyle='#c9a227';x.fillRect(cx-w/2-20,top-16,w+40,16);
  for(const s of[-1,1]){const g=x.createLinearGradient(cx+s*w/2,0,cx+s*(w/2-half),0);g.addColorStop(0,inside?'#9a1418':'#141010');g.addColorStop(1,inside?'#e03030':'#2a2224');x.fillStyle=g;x.beginPath();x.moveTo(cx+s*w/2,top);x.lineTo(cx+s*(w/2-half),top);x.quadraticCurveTo(cx+s*(w/2-half)+sw*s,top+h/2,cx+s*(w/2-half*1.05),top+h);x.lineTo(cx+s*w/2,top+h);x.fill();
    x.strokeStyle='rgba(255,255,255,.08)';x.lineWidth=3;for(let k=1;k<5;k++){const px=cx+s*(w/2-half*k/5);x.beginPath();x.moveTo(px,top);x.lineTo(px+sw*s*.5,top+h);x.stroke()}}x.restore()}
function emptyGlow(cx,cy,r,t,a=1){x.save();x.globalAlpha=a;glowAt(cx,cy,r,'rgba(200,220,255,.45)');for(let i=0;i<30;i++){const an=hash(i)*6.28,d=hash(i+3)*r*.7+Math.sin(t+i)*10;x.fillStyle='rgba(255,255,255,'+(.3+.4*hash(i+5))+')';x.beginPath();x.arc(cx+Math.cos(an)*d,cy+Math.sin(an)*d,2+hash(i+7)*3,0,6.28);x.fill()}x.restore()}
function bilvaMala(cx,top,len,t,a=1){x.save();x.globalAlpha=a;const sw=Math.sin(t*1.3)*12;for(let i=0;i<14;i++){const k=i/13,px=cx+Math.sin(k*Math.PI)*0+sw*k-60+120*(i%2),py=top+k*len;
  x.save();x.translate(px,py);x.rotate((i%2?-.5:.5)+sw*.01);for(const r of[-.7,0,.7]){x.save();x.rotate(r);const g=x.createLinearGradient(0,-40,0,0);g.addColorStop(0,'#ffe27a');g.addColorStop(1,'#c9921a');x.fillStyle=g;x.beginPath();x.ellipse(0,-30,13,30,0,0,6.28);x.fill();x.restore()}x.restore()}
  x.strokeStyle='#e0b030';x.lineWidth=4;x.beginPath();x.moveTo(cx-60,top);x.lineTo(cx+60+sw,top+len);x.stroke();x.restore()}
function goldRoof(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#8a6a4a';x.fillRect(-330,-220,660,220);for(let i=-3;i<=3;i++){x.fillStyle='#6a4a30';x.fillRect(i*90-14,-200,28,200)}
  const g=x.createLinearGradient(-340,0,340,0);g.addColorStop(0,'#ffe08a');g.addColorStop(.5,'#e0a820');g.addColorStop(1,'#a87010');x.fillStyle=g;x.beginPath();x.moveTo(-370,-220);x.quadraticCurveTo(0,-480,370,-220);x.closePath();x.fill();
  x.strokeStyle='rgba(120,70,10,.5)';x.lineWidth=3;for(let i=1;i<9;i++){x.beginPath();x.moveTo(-370+i*82,-220);x.quadraticCurveTo(-180+i*40,-380,0,-440);x.stroke()}
  for(let i=-4;i<=4;i++){x.fillStyle='#f0c040';x.beginPath();x.moveTo(i*40-10,-440+Math.abs(i)*28);x.lineTo(i*40,-500+Math.abs(i)*28);x.lineTo(i*40+10,-440+Math.abs(i)*28);x.fill()}
  x.save();x.globalAlpha=.35+.2*Math.sin(t*2);glowAt(0,-380,260,'rgba(255,220,120,.6)');x.restore();x.restore()}
function gopuram(cx,by,s,col='#d8b888'){x.save();x.translate(cx,by);x.scale(s,s);for(let i=0;i<7;i++){const w=420-i*48,h=80;x.fillStyle=shd(col,i%2?-.08:.04);x.beginPath();x.moveTo(-w/2,-i*h);x.lineTo(w/2,-i*h);x.lineTo(w/2-24,-(i+1)*h);x.lineTo(-w/2+24,-(i+1)*h);x.closePath();x.fill();
    x.fillStyle='rgba(90,50,30,.35)';for(let k=-2;k<=2;k++)x.fillRect(k*w/6-8,-i*h-60,16,40)}
  x.fillStyle=shd(col,-.1);x.beginPath();x.ellipse(0,-560,90,40,0,Math.PI,0);x.fill();x.fillStyle='#c9a227';for(let k=-2;k<=2;k++){x.beginPath();x.arc(k*30,-600,9,0,6.28);x.fill()}
  x.fillStyle='#2a1810';x.beginPath();x.moveTo(-50,0);x.lineTo(-50,-110);x.quadraticCurveTo(0,-150,50,-110);x.lineTo(50,0);x.closePath();x.fill();x.restore()}
function dawn(t){skyV(['#2a2a5a','#7a5a8a','#e8906a','#f8d0a0']);glowAt(820,720,420,'rgba(255,210,150,.5)');cloudBank(t,460,'rgba(255,220,200,.2)',5,5)}
function elemIcon(k,cx,cy,r,t,a){if(a<=0)return;x.save();x.globalAlpha=ss(a);x.translate(cx,cy);x.fillStyle='rgba(20,10,10,.55)';x.beginPath();x.arc(0,0,r,0,6.28);x.fill();x.strokeStyle=CAPC[0];x.lineWidth=5;x.stroke();
  if(k==0){x.fillStyle='#8a6a3a';x.beginPath();x.moveTo(-r*.6,r*.4);x.lineTo(-r*.1,-r*.4);x.lineTo(r*.2,0);x.lineTo(r*.4,-r*.2);x.lineTo(r*.65,r*.4);x.fill()}
  if(k==1){x.fillStyle='#5ab0e8';x.beginPath();x.moveTo(0,-r*.6);x.quadraticCurveTo(r*.5,r*.1,0,r*.5);x.quadraticCurveTo(-r*.5,r*.1,0,-r*.6);x.fill()}
  if(k==2){x.fillStyle='#ff8a2a';x.beginPath();x.moveTo(0,-r*.65+Math.sin(t*8)*5);x.quadraticCurveTo(r*.5,0,0,r*.5);x.quadraticCurveTo(-r*.5,0,0,-r*.65);x.fill();x.fillStyle='#ffd23a';x.beginPath();x.ellipse(0,r*.15,r*.18,r*.3,0,0,6.28);x.fill()}
  if(k==3){x.strokeStyle='#d8f0ff';x.lineWidth=7;x.lineCap='round';for(let i=0;i<3;i++){x.beginPath();x.moveTo(-r*.55,-r*.3+i*r*.3);x.bezierCurveTo(-r*.1,-r*.5+i*r*.3+Math.sin(t*3+i)*6,r*.2,-r*.1+i*r*.3,r*.55,-r*.3+i*r*.3);x.stroke()}}
  if(k==4){x.fillStyle='#1a1a4a';x.beginPath();x.arc(0,0,r*.62,0,6.28);x.fill();for(let i=0;i<9;i++){x.fillStyle='#fff';x.beginPath();x.arc(Math.cos(i*2.4)*r*.4*hash(i),Math.sin(i*2.4)*r*.4*hash(i+2),2.5,0,6.28);x.fill()}}x.restore()}
function starSky(t,k=1){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05051a');g.addColorStop(1,'#1a1a4a');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);
  for(let i=0;i<160;i++){x.fillStyle='rgba(255,255,255,'+(.3+.6*Math.abs(Math.sin(t*1.5+i)))+')';x.beginPath();x.arc(hash(i)*(W+400)-200,hash(i+9)*H,1+hash(i+4)*2.4*k,0,6.28);x.fill()}}
// ---- scenes ----
function S1(lt,t){kb(lt,R(4),1.15,1.0,540,980,540,980,()=>{hall(t);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(620,470,380,820);curtain(810,470,360,820,0,t);nataraj(lt,t,300,1500,700);putLive(LV.dik,lt,t,640,1500,480,1)});
  tape(lt<R(1)?'इस मंदिर में…':(lt<R(3)?'भगवान के ठीक बगल में…':'…कुछ भी नहीं!'),540,250,66,cl(lt/.25));if(lt>R(2))qmarks(lt-R(2),[[810,840,.1]])}
function S2(lt,t){const T=R(7)-R(4),op=ss((lt-(R(5)-R(4)))/1.2);kb(lt,T,1.0,1.12,600,960,760,900,()=>{hall(t);emptyGlow(800,880,330,t,op);curtain(800,470,420,820,op,t);putLive(LV.dikP,lt,t,420,1500,640,1)});
  tape(lt<R(5)-R(4)?'पूजा के समय…':'खाली जगह के दर्शन!',540,250,66,cl(lt/.25))}
function S3(lt,t){const T=R(9)-R(7);kb(lt,T,1.25,1.05,540,900,540,980,()=>{hall(t,1);emptyGlow(540,880,420,t,.8);bilvaMala(540,420,760,t,ss(lt/.6))});
  tape(lt<R(8)-R(7)?'खालीपन के आगे…':'सोने के बेलपत्र!',540,250,66,cl(lt/.25))}
function S4(lt,t){const T=R(11)-R(9);if(lt<1.4){x.fillStyle='#1a0e0a';x.fillRect(0,0,W,H);indiaMap(540,900,620,lt/1.0,[.47,.82],'चिदंबरम • तमिलनाडु');tape('तमिलनाडु',540,250,72,cl(lt/.25));return}
  const l=lt-1.4;kb(l,T,1.0,1.1,540,1000,540,960,()=>{dawn(t);gopuram(170,1330,.8);gopuram(910,1330,.8);goldRoof(540,1330,1.0,t);x.fillStyle='#b8946a';x.fillRect(-200,1330,W+400,700);putLive(LV.bh,l,t,540,1500,560,1)});tape('चिदंबरम नटराज',540,250,70,cl(l/.25))}
function S5(lt,t){const T=R(15)-R(11);const kk=1.0+.1*ss(lt/T);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);hall(t);nataraj(lt,t,540,1500,760);x.restore();
  qmarks(lt,[[200,640,-.1],[880,600,.15]]);tape(lt<R(13)-R(11)?'खाली जगह की पूजा क्यों?':'जवाब: पाँच तत्व',540,250,64,cl(lt/.25))}
function S6(lt,t){const T=R(19)-R(15);kb(lt,T,1.08,1.0,540,960,540,1000,()=>{hall(t);emptyGlow(540,820,300,t,.6);curtain(540,500,420,700,.6+.3*Math.sin(lt*1.5),t);putLive(LV.dikN,lt,t,300,1500,560,1);putLive(LV.bh,lt,t,800,1500,540,1)});
  tape('आपका जवाब?',540,250,70,cl(lt/.25))}
function S7(lt,t){const T=R(25)-R(19);kb(lt,T,1.0,1.06,540,960,540,940,()=>{dawn(t);x.fillStyle='rgba(10,5,20,.45)';x.fillRect(-200,-200,W+400,H+400);x.fillStyle='#6a4a30';x.fillRect(-200,1380,W+400,700);putLive(LV.shivB,lt,t,540,1500,700,1)});
  tape('शिव के पाँच धाम',540,250,66,cl(lt/.25));const pos=[[180,560],[400,470],[680,470],[900,560],[540,700]];for(let i=0;i<5;i++){const at=R(20+i)-R(19);elemIcon(i,pos[i][0],pos[i][1],86,t,(lt-at+.1)/.35)}
  const nm=['धरती','जल','अग्नि','वायु','आकाश'];for(let i=0;i<5;i++)lab(nm[i],pos[i][0],pos[i][1]+120,36,(lt-(R(20+i)-R(19)))/.3,i==4?CAPC[0]:'#F6E7C8')}
function S8(lt,t){const T=R(30)-R(25);const z=ss(lt/T);kb(lt,T,1.0,1.15,540,900,540,860,()=>{starSky(t,1+z);const a=1-ss((lt-(R(28)-R(25)))/1.2);nataraj(lt,t,540,1500,760,Math.max(.12,a));
    if(lt>R(28)-R(25)){x.save();x.globalAlpha=ss((lt-(R(28)-R(25)))/1);x.setLineDash([16,12]);x.strokeStyle='#bfe0ff';x.lineWidth=5;x.beginPath();x.arc(540,880,330,0,6.28);x.stroke();x.setLineDash([]);x.restore();emptyGlow(540,880,330,t,ss((lt-(R(28)-R(25)))/1))}});
  tape(lt<R(27)-R(25)?'आकाश का धाम':(lt<R(28)-R(25)?'आकाश… बिना आकार':'शिव = खाली जगह'),540,250,64,cl(lt/.25))}
function S9(lt,t){const T=R(34)-R(30);const flip=ss((lt-(R(33)-R(30)))/.6);kb(lt,T,1.1,1.0,540,900,540,960,()=>{hall(t,1);x.save();x.translate(540,0);x.scale(Math.max(.04,Math.abs(1-2*flip)),1);x.translate(-540,0);curtain(540,420,640,900,0,t,flip>.5?1:0);x.restore();putLive(LV.dik,lt,t,880,1500,520,1)});
  tape('चिदंबर रहस्यम',540,250,70,cl(lt/.25));factCard('1','बाहर से काला',300,1080,(lt-(R(32)-R(30)))/.35,40);factCard('2','अंदर से लाल',300,1190,(lt-(R(33)-R(30)))/.35,40)}
function S10(lt,t){const T=R(37)-R(34),op=ss(lt/1.6);kb(lt,T,1.0,1.1,540,960,540,900,()=>{hall(t);emptyGlow(540,860,420*op,t,op);curtain(540,420,520,860,op,t,1);putLive(LV.bh,lt,t,300,1500,600,1);putLive(LV.shivB,lt,t,720,1500,640,ss((lt-(R(36)-R(34)))/.8))});
  tape(lt<R(36)-R(34)?'अज्ञान हटे…':'…तो ईश्वर दिखे',540,250,68,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{hall(t);nataraj(9,t,540,1500,700);putLive(LV.dikN,9,t,170,1500,460,1);putLive(LV.bh,9,t,910,1500,460,1)},{cmt:'ॐ नमः शिवाय',c:.5,s:2.2,loop:S1,end:TOTAL+.9-R(37)})}
const SCN=[{at:0,f:S1},{at:R(4),f:S2,tr:'push',d:.5},{at:R(7),f:S3,tr:'leak',d:.5},{at:R(9),f:S4,tr:'whip',d:.4},{at:R(11),f:S5,tr:'iris2',d:.6},{at:R(15),f:S6,tr:'match',d:.5},{at:R(19),f:S7,tr:'whip',d:.4},{at:R(25),f:S8,tr:'leak',d:.6},{at:R(30),f:S9,tr:'push',d:.5},{at:R(34),f:S10,tr:'iris2',d:.6},{at:R(37),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'drone',.5);ev(.1,'bell',.5);ev(R(3),'hit',.7);ev(R(4)-.3,'whoosh',.4);ev(R(5)+.2,'rip',.35);ev(R(6),'sparkle',.5);ev(R(7)-.3,'whoosh',.35);ev(R(8),'bell',.45);ev(R(9)-.2,'whoosh',.45);ev(R(10),'shankh',.45);
  ev(R(11)-.2,'whoosh',.4);ev(R(12),'hit',.55);ev(R(13),'riser',.55);ev(R(14),'hit',.55);ev(R(15)-.3,'whoosh',.3);ev(R(19)-.2,'whoosh',.4);for(let i=0;i<5;i++)ev(R(20+i),'tick',.45);ev(R(24),'boom',.5);ev(R(25)-.3,'whoosh',.4);ev(R(28),'sparkle',.55);ev(R(29),'hit',.55);
  ev(R(30)-.3,'whoosh',.4);ev(R(32),'tick',.4);ev(R(33),'flip',.45);ev(R(34)-.3,'whoosh',.35);ev(R(36),'swell',.5);ev(R(36),'bell',.45);outroHumanEv(R(37),{c:.5})}
