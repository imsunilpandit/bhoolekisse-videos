var BIGF=1,CAPY=1420;
// 23 Hanuman Dhara, Chitrakoot — trend26. PALETTE: sindoor orange + cool spring-water cyan + Vindhya rock umber; Lanka scene in ember red. Signature: one silver stream falls on the tail; fire→water contrast.
TONE={warm:'rgba(255,140,60,.12)',shadow:'rgba(20,40,60,.22)',k:1};CAPC=['#FF9A3A','#7FE8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[16],OUTRO=P[30];
KEYW=['धार','ठंडी','पूँछ','बारहों','कुंड','गायब','चित्रकूट','हनुमान','लंका','आग','जलन','श्रीराम','झरना','गुफ़ा','ठंडक'];
const HANS={skin:'#cf4e1c',build:1.28,top:'bare',bottom:'dhoti',botCol:'#b81e18',border:'#e0aa22',waist:'#e0aa22',vanar:1,muzzle:'#e3955e',crown:mukut(),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',janeu:1,tail:1,browCol:'#4a1606',tilak:'#f4e3b0'};
const HAN=person(Object.assign({},HANS,{gada:'hand'}));const HAN0=person(Object.assign({},HANS,{gada:0}));
const RAM=person({skin:'#4a6a9a',top:'bare',bottom:'dhoti',botCol:'#f0b020',border:'#b81e18',crown:mukut('#e0b020','#b0182a'),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4e3b0',prop:PROP.bow});
const BHK=person({skin:'#9a6a46',top:'kurta',topCol:'#f0a030',bottom:'dhoti',botCol:'#f0e8d0',hair:RH.short('#14100c'),mous:'#14100c',tilak:'#e84a1a',shawl:'#d8402a'});
const BHK2=person({female:1,skin:'#b07c52',top:'blouse',topCol:'#c81e3a',bottom:'saree',botCol:'#f0b030',border:'#b81e18',pallu:'#e8602a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,necklace:'#d4a017'});
const LV={};
function setup(){LV.h=LIVE(HAN,(lt,t)=>idle(POSE.holdGada,t,1,.5));LV.hb=LIVE(HAN0,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,2,.5));
  LV.hp=LIVE(HAN0,(lt,t)=>idle({rsh:.4,rel:-.4,lsh:.3,lel:-.3,head:.25,lean:-.04},t,3,.7));LV.ram=LIVE(RAM,(lt,t)=>idle(smoothPose({},{rsh:.5,rel:-1.9,lsh:.3,lel:-.5},ss((lt-.3)/.7)),t,4,.5));
  LV.b=LIVE(BHK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,5,.6));LV.b2=LIVE(BHK2,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.6)/.6)),t,6,.6));LV.bq=LIVE(BHK,(lt,t)=>idle({rsh:.9,rel:-1.9,head:.18},t,7,.6))}
// ---- world ----
function rockWall(t,warm=0){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5a4636');g.addColorStop(1,'#2a1e16');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);
  for(let i=0;i<26;i++){x.fillStyle=shd('#6a5240',(hash(i)-.5)*.4);x.beginPath();x.ellipse(hash(i+3)*W,hash(i+5)*1300,90+hash(i+7)*120,50+hash(i+9)*60,hash(i)*2,0,6.28);x.fill()}
  x.fillStyle='rgba(60,120,60,.5)';for(let i=0;i<20;i++){x.beginPath();x.ellipse(hash(i+21)*W,hash(i+23)*500+100,40,18,0,0,6.28);x.fill()}
  if(warm)glowAt(540,700,600,'rgba(255,150,70,'+warm+')')}
function floor(){x.fillStyle='#8a6a4a';x.fillRect(-300,1380,W+600,700);x.fillStyle='rgba(0,0,0,.15)';for(let i=0;i<7;i++)x.fillRect(-300,1400+i*80,W+600,4)}
function stream(x0,y0,x1,y1,t,w=26,a=1){x.save();x.globalAlpha=a;const g=x.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,'rgba(200,240,255,.55)');g.addColorStop(.5,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(160,220,255,.55)');x.fillStyle=g;
  x.beginPath();x.moveTo(x0-w/2,y0);x.quadraticCurveTo((x0+x1)/2-w/2+Math.sin(t*6)*4,(y0+y1)/2,x1-w/2,y1);x.lineTo(x1+w/2,y1);x.quadraticCurveTo((x0+x1)/2+w/2,(y0+y1)/2,x0+w/2,y0);x.fill();
  for(let i=0;i<10;i++){const k=((t*1.8+i/10)%1);x.fillStyle='rgba(255,255,255,.8)';x.fillRect(x0+(x1-x0)*k-3,y0+(y1-y0)*k,6,26)}
  for(let i=0;i<10;i++){const an=-Math.PI/2+(hash(i)-.5)*2.2,r=10+((t*90+i*20)%60);x.fillStyle='rgba(220,245,255,'+(.8-r/80)+')';x.beginPath();x.arc(x1+Math.cos(an)*r,y1+Math.sin(an)*r*.6,3+hash(i)*3,0,6.28);x.fill()}x.restore()}
function tailTip(cx,feet,h){const [c2,f2,h2]=bigT(cx,feet,h);return [c2+h2*.15,f2-h2*.74]}
function kund(cx,cy,w,lvl,t){x.fillStyle='#4a3a2a';x.beginPath();x.ellipse(cx,cy,w/2+20,w*.16+12,0,0,6.28);x.fill();x.fillStyle='#2a6a7a';x.beginPath();x.ellipse(cx,cy+(1-lvl)*20,w/2,w*.15*Math.max(.2,lvl),0,0,6.28);x.fill();
  x.strokeStyle='rgba(200,240,255,.5)';x.lineWidth=3;for(let i=0;i<3;i++){const r=((t*.8+i/3)%1);x.beginPath();x.ellipse(cx,cy+(1-lvl)*20,w/2*r,w*.15*r*Math.max(.2,lvl),0,0,6.28);x.stroke()}}
function flame(cx,by,s,t,ph=0){x.save();x.translate(cx,by);x.scale(s,s);for(const [c,k] of[['#ff4a1a',1],['#ff9a2a',.7],['#ffe06a',.4]]){x.fillStyle=c;x.beginPath();x.moveTo(-40*k,0);x.quadraticCurveTo(-50*k,-80*k,Math.sin(t*7+ph)*14*k,-170*k-Math.sin(t*9+ph)*20);x.quadraticCurveTo(50*k,-80*k,40*k,0);x.fill()}x.restore()}
function lanka(t){skyV(['#1a0606','#4a0e0a','#a02a10','#e0601a']);glowAt(540,1100,800,'rgba(255,120,40,.45)');for(let i=0;i<9;i++){const bx=i*130-40,bh=380+hash(i)*360;x.fillStyle='#2a0e08';x.fillRect(bx,1380-bh,110,bh);x.fillStyle='#c9a227';x.beginPath();x.ellipse(bx+55,1380-bh,55,40,0,Math.PI,0);x.fill();x.fillStyle='rgba(255,200,80,.6)';for(let j=0;j<4;j++)x.fillRect(bx+30,1380-bh+60+j*80,20,30);flame(bx+55,1380-bh-20,.9+hash(i+4)*.6,t,i)}
  x.fillStyle='#3a1a10';x.fillRect(-300,1380,W+600,700);for(let i=0;i<40;i++){const py=(H-(t*200+hash(i)*H)%H);x.fillStyle='rgba(255,180,80,.7)';x.beginPath();x.arc(hash(i+5)*W,py,3,0,6.28);x.fill()}}
function hill(t){skyV(['#5a8ab8','#a8c8d8','#f0e0c0']);cloudBank(t,380,'rgba(255,255,255,.3)',5,5);x.fillStyle='#6a7a4a';x.beginPath();x.moveTo(-200,1400);x.quadraticCurveTo(300,520,560,500);x.quadraticCurveTo(820,520,1300,1400);x.fill();
  x.fillStyle='#5a6a3a';for(let i=0;i<30;i++){x.beginPath();x.arc(hash(i)*W,700+hash(i+2)*650,20+hash(i+4)*30,0,6.28);x.fill()}
  x.strokeStyle='#e8d8b8';x.lineWidth=12;x.setLineDash([16,10]);x.beginPath();x.moveTo(200,1400);x.quadraticCurveTo(700,1150,420,950);x.quadraticCurveTo(250,800,560,620);x.stroke();x.setLineDash([]);
  x.fillStyle='#f0e0c8';x.fillRect(520,560,90,70);x.fillStyle='#e8502a';x.beginPath();x.moveTo(510,560);x.lineTo(565,500);x.lineTo(620,560);x.fill();x.strokeStyle='#e8502a';x.lineWidth=3;x.beginPath();x.moveTo(565,500);x.lineTo(565,450);x.stroke();x.fillStyle='#ff7a1a';x.beginPath();x.moveTo(565,450);x.lineTo(600,462);x.lineTo(565,474);x.fill();x.fillStyle='#8a7a5a';x.fillRect(-200,1400,W+400,600)}
// ---- scenes ----
function S1(lt,t){kb(lt,R(2),1.16,1.0,560,900,540,980,()=>{rockWall(t,.15);floor();const [tx,ty]=tailTip(540,1500,700);stream(tx+30,240,tx,ty,t,34);putLive(LV.h,lt,t,540,1500,700,1);stream(tx,ty-40,tx,ty,t,34)});
  tape(lt<R(1)?'पहाड़ से एक ठंडी धार…':'सीधे पूँछ पर!',540,250,68,cl(lt/.25))}
function S2(lt,t){const T=R(4)-R(2);kb(lt,T,1.0,1.1,540,960,600,900,()=>{rockWall(t,.1);floor();const [tx,ty]=tailTip(540,1500,700);stream(tx+30,240,tx,ty,t,34);putLive(LV.hp,lt,t,540,1500,700,1)});
  const m=['जन','फ़र','मार्च','अप्रै','मई','जून','जुला','अग','सितं','अक्टू','नवं','दिसं'];const k=Math.min(11,Math.floor(lt/T*14));x.save();x.fillStyle='rgba(255,255,255,.92)';rr(800,440,200,200,20);x.fill();x.fillStyle='#c8201a';rr(800,440,200,60,20);x.fill();x.font=F(800,64);x.textAlign='center';x.fillStyle='#2a1a10';x.fillText(m[k],900,600);x.restore();
  tape('बारहों महीने…',540,250,70,cl(lt/.25))}
function S3(lt,t){const T=R(7)-R(4),lv=1-ss((lt-(R(6)-R(4)))/1.0)*.85;kb(lt,T,1.0,1.12,540,1100,540,1200,()=>{rockWall(t);floor();stream(540,200,540,1280,t,30);kund(540,1320,560,lv,t);putLive(LV.bq,lt,t,880,1500,520,1)});
  tape(lt<R(6)-R(4)?'नीचे कुंड में गिरकर…':'…पानी गायब!',540,250,68,cl(lt/.25));if(lt>R(6)-R(4))qmarks(lt-(R(6)-R(4)),[[540,1150,0]])}
function S4(lt,t){const T=R(9)-R(7);if(lt<1.2){x.fillStyle='#2a1e16';x.fillRect(0,0,W,H);indiaMap(540,900,620,lt/1.0,[.47,.44],'चित्रकूट');tape('चित्रकूट',540,250,72,cl(lt/.25));return}
  const l=lt-1.2;kb(l,T,1.0,1.12,540,1000,560,820,()=>{hill(t);putLive(LV.b,l,t,300,1500,560,1);putLive(LV.b2,l,t,780,1500,520,1)});tape('हनुमान धारा',540,250,76,cl(l/.25))}
function S5(lt,t){const T=R(13)-R(9);const kk=1+.1*ss(lt/T);x.save();x.translate(540,900);x.scale(kk,kk);x.translate(-540,-900);rockWall(t,.2);floor();const [tx,ty]=tailTip(540,1500,760);stream(tx+30,240,tx,ty,t,34);putLive(LV.h,lt,t,540,1500,760,1);x.restore();
  qmarks(lt,[[180,640,-.1],[900,600,.15]]);tape(lt<R(11)-R(9)?'हनुमान जी पर ही क्यों?':'जवाब: लंका की आग!',540,250,62,cl(lt/.25))}
function S6(lt,t){const T=R(16)-R(13);kb(lt,T,1.08,1.0,540,960,540,1000,()=>{rockWall(t,.15);floor();kund(540,1430,600,1,t);putLive(LV.b,lt,t,280,1500,560,1);putLive(LV.hb,lt,t,540,1500,640,1);putLive(LV.b2,lt,t,820,1500,520,1)});
  tape('जय बजरंगबली!',540,250,70,cl(lt/.25))}
function S7(lt,t){const T=R(19)-R(16);kb(lt,T,1.1,1.0,540,1000,540,1000,()=>{lanka(t);const [tx,ty]=tailTip(540,1500,720);putLive(LV.h,lt,t,540,1500,720,1);flame(tx,ty+20,.9,t);flame(tx-30,ty+60,.6,t,2)});
  tape(lt<R(17)-R(16)?'कहते हैं…':(lt<R(18)-R(16)?'लंका जलाकर लौटे…':'पूँछ में बहुत जलन!'),540,250,62,cl(lt/.25))}
function S8(lt,t){const T=R(23)-R(19),sw=R(21)-R(19);if(lt<sw){kb(lt,sw,1.05,1.0,540,980,540,980,()=>{hill(t);putLive(LV.ram,lt,t,340,1500,680,1);putLive(LV.hb,lt,t,770,1500,640,1)});tape('श्रीराम ने भेजा',540,250,70,cl(lt/.25));return}
  const l=lt-sw;kb(l,T-sw,1.0,1.1,540,960,540,920,()=>{rockWall(t,.1);floor();const [tx,ty]=tailTip(540,1500,700);stream(tx+30,240,tx,ty,t,34);putLive(LV.hp,l,t,540,1500,700,1);for(let i=0;i<8;i++){const k=((l*.6+i/8)%1);x.fillStyle='rgba(255,255,255,'+(.4*(1-k))+')';x.beginPath();x.arc(tx+Math.sin(i+l)*40,ty-k*220,20+k*40,0,6.28);x.fill()}});tape('ठंडी धारा… जलन शांत',540,250,62,cl(l/.25))}
function S9(lt,t){const T=R(26)-R(23);kb(lt,T,1.0,1.08,540,960,540,1000,()=>{x.fillStyle='#4a3626';x.fillRect(-300,-300,W+600,H+600);for(let i=0;i<5;i++){x.fillStyle=shd('#5a4432',i*.05-.1);x.fillRect(-300,300+i*240,W+600,240)}
    const p=ss(lt/(T*.7));x.strokeStyle='#7FE8FF';x.lineWidth=22;x.lineCap='round';x.beginPath();const pts=[[100,380],[340,560],[260,820],[460,960],[600,1120],[560,1300]];x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const k=Math.min(1,Math.max(0,p*5-(i-1)));if(k<=0)break;x.lineTo(pts[i-1][0]+(pts[i][0]-pts[i-1][0])*k,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*k)}x.stroke();
    x.fillStyle='#1a120c';x.beginPath();x.ellipse(560,1330,160,90,0,Math.PI,0);x.fill();floor();putLive(LV.bq,lt,t,830,1500,480,1)});
  tape('प्राकृतिक झरना',540,250,70,cl(lt/.25));factCard('1','पहाड़ के भीतर से',720,420,(lt-.5)/.4,38);factCard('2','गुफ़ा से होकर',720,530,(lt-(R(25)-R(23)))/.4,38)}
function S10(lt,t){const T=R(30)-R(26);kb(lt,T,1.0,1.1,540,960,540,920,()=>{rockWall(t,.25);floor();const [tx,ty]=tailTip(560,1500,700);stream(tx+30,240,tx,ty,t,34);putLive(LV.hb,lt,t,560,1500,700,1);putLive(LV.b,lt,t,180,1500,480,1);putLive(LV.b2,lt,t,930,1500,460,1)});
  tape(lt<R(28)-R(26)?'राम कथा में लंका दहन…':'…धार देती ठंडक',540,250,62,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{rockWall(t,.2);floor();const [tx,ty]=tailTip(540,1500,680);stream(tx+30,240,tx,ty,t,34);putLive(LV.h,9,t,540,1500,680,1);putLive(LV.b,9,t,170,1500,440,1);putLive(LV.b2,9,t,910,1500,440,1)},{cmt:'जय बजरंगबली',c:.5,s:2.2,loop:S1,end:TOTAL+.9-R(30)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'push',d:.5},{at:R(4),f:S3,tr:'whip',d:.4},{at:R(7),f:S4,tr:'leak',d:.5},{at:R(9),f:S5,tr:'iris2',d:.6},{at:R(13),f:S6,tr:'match',d:.5},{at:R(16),f:S7,tr:'whip',d:.4},{at:R(19),f:S8,tr:'leak',d:.6},{at:R(23),f:S9,tr:'push',d:.5},{at:R(26),f:S10,tr:'iris2',d:.6},{at:R(30),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'water',.55);ev(.1,'hit',.6);ev(R(1),'splash',.5);ev(R(2)-.3,'whoosh',.4);for(let i=0;i<4;i++)ev(R(2)+.3+i*.4,'tick',.35);ev(R(4)-.2,'whoosh',.4);ev(R(6),'boom',.55);ev(R(7)-.3,'whoosh',.4);ev(R(8),'shankh',.45);ev(R(9)-.3,'whoosh',.4);ev(R(10),'hit',.55);ev(R(11),'riser',.55);ev(R(12),'hit',.6);
  ev(R(13)-.3,'whoosh',.35);ev(R(14),'bell',.45);ev(R(16)-.2,'whoosh',.45);ev(R(16),'fire',.6);ev(R(18),'hit',.55);ev(R(19)-.3,'whoosh',.4);ev(R(20),'bell',.4);ev(R(21),'water',.5);ev(R(22),'fizz',.45);ev(R(23)-.3,'whoosh',.4);ev(R(24),'water',.35);ev(R(26)-.3,'whoosh',.4);ev(R(27),'bell',.4);ev(R(29),'swell',.45);outroHumanEv(R(30),{c:.5})}
