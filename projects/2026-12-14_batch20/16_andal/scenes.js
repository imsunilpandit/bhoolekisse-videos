var BIGF=1,CAPY=1420;
// 16 Andal — trend26. PALETTE: temple-lamp gold + tulsi green + Margazhi dawn rose. Signature: the garland travels (Andal -> Vishnu -> Tirumala) as a glowing flower-chain line.
TONE={warm:'rgba(255,175,100,.12)',shadow:'rgba(40,40,20,.18)',k:1};CAPC=['#FFD24A','#9BE08A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[34];
KEYW=['माला','लड़की','पहन','भगवान','तिरुमला','बालाजी','आंडाल।','पेरियाळ्वार','तुलसी','प्रेम','सपने','तीस','"तिरुप्पावै"।','अकेली','महिला'];
const ANDAL=person({female:1,skin:'#b8845a',top:'blouse',topCol:'#2a7a4a',bottom:'saree',botCol:'#d8306a',border:'#e0b020',pallu:'#f08a2a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),necklace:'#d4a017',bindi:1,garland:1});
const PERI=person({skin:'#9a6a44',top:'bare',bottom:'dhoti',botCol:'#f2ece0',border:'#c89a20',hair:RH.bald('#e8e4dc'),beard:'#e8e4dc',tilak:'#f4e3b0',janeu:1,necklace:'#7a3a1a'});
const VISHNU=person({skin:'#3c5a8a',top:'bare',bottom:'dhoti',botCol:'#f0b820',border:'#b81e18',waist:'#b81e18',crown:mukut('#e0b020','#1a6a4a'),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4e3b0'});
const LV={};
function setup(){LV.a=LIVE(ANDAL,(lt,t)=>idle({lsh:.5,lel:-2.0,rsh:.45,rel:-1.9,head:.1},t,1,.6));
  LV.an=LIVE(ANDAL,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.7)),t,2,.6));
  LV.p=LIVE(PERI,(lt,t)=>idle({head:-.05},t,3,.5));
  LV.pp=LIVE(PERI,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.2)/.4)),t,4,.5));
  LV.pq=LIVE(PERI,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.2)/.5)),t,7,.5));LV.pn=LIVE(PERI,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.7)),t,5,.5));
  LV.v=LIVE(VISHNU,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.8)),t,6,.5))}
// ---- world ----
function dawnSky(t,night){skyV(night?['#0e1030','#2a2a5a','#5a3a6a','#8a5a6a']:['#5a3a5a','#c86a6a','#f0a878','#f8dcb0']);if(night){stars(t,70,800);moon(820,380,40,t)}else glowAt(540,980,700,'rgba(255,200,140,.5)');cloudBank(t,520,night?'rgba(180,170,230,.12)':'rgba(255,220,200,.25)',5,5)}
function gopuram(cx,by,s,col='#d8b888'){x.save();x.translate(cx,by);x.scale(s,s);for(let i=0;i<7;i++){const w=420-i*48,h=80;x.fillStyle=shd(col,i%2?-.08:.04);x.beginPath();x.moveTo(-w/2,-i*h);x.lineTo(w/2,-i*h);x.lineTo(w/2-24,-(i+1)*h);x.lineTo(-w/2+24,-(i+1)*h);x.closePath();x.fill();
    x.fillStyle='rgba(90,50,30,.35)';for(let k=-2;k<=2;k++)x.fillRect(k*w/6-8,-i*h-60,16,40)}
  x.fillStyle=shd(col,-.1);x.beginPath();x.ellipse(0,-560,90,40,0,Math.PI,0);x.fill();x.fillStyle='#c9a227';for(let k=-2;k<=2;k++){x.beginPath();x.arc(k*30,-600,9,0,6.28);x.fill()}
  x.fillStyle='#2a1810';x.beginPath();x.moveTo(-50,0);x.lineTo(-50,-110);x.quadraticCurveTo(0,-150,50,-110);x.lineTo(50,0);x.closePath();x.fill();x.restore()}
function hills(t,col1='#5a6a5a',col2='#3a4a3a'){ridge(1100,150,2,col1,0,t);ridge(1220,110,5,col2,0,t)}
function stoneFloor(col='#b09070'){x.fillStyle=col;x.fillRect(-200,1380,W+400,700);x.strokeStyle='rgba(0,0,0,.14)';x.lineWidth=3;for(let i=0;i<8;i++){x.beginPath();x.moveTo(-200,1400+i*70);x.lineTo(W+200,1400+i*70);x.stroke()}}
function garland(x0,y0,x1,y1,sag,p,t){if(p<=0)return;const n=40;for(let k=0;k<=n*p;k++){const u=k/n,px=lerp(x0,x1,u),py=lerp(y0,y1,u)+Math.sin(u*Math.PI)*sag+Math.sin(t*2+k)*2;x.beginPath();x.arc(px,py,9,0,6.28);x.fillStyle=k%3?'#ffb22c':(k%2?'#f05a6a':'#fff4d0');x.fill()}}
function lampRow(t,y){for(let i=0;i<6;i++)diya(110+i*172,y,24,t,i)}
function tulsi(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#b06a3a';x.beginPath();x.moveTo(-90,0);x.lineTo(90,0);x.lineTo(70,-160);x.lineTo(-70,-160);x.closePath();x.fill();x.fillStyle='#d88a4a';x.fillRect(-80,-170,160,20);
  x.strokeStyle='#4a3a1a';x.lineWidth=6;x.beginPath();x.moveTo(0,-170);x.lineTo(0,-330);x.stroke();for(let i=0;i<26;i++){const a=hash(i)*6.28,r=30+hash(i+2)*80,px=Math.cos(a)*r*.8,py=-300+Math.sin(a)*r*.6+Math.sin(t*1.5+i)*3;x.fillStyle=i%2?'#2f7a3a':'#4a9a4a';x.beginPath();x.ellipse(px,py,16,9,a,0,6.28);x.fill()}x.restore()}
function shrine(cx,by,s,t,glow=1){x.save();x.translate(cx,by);x.scale(s,s);glowAt(0,-200,300,'rgba(255,200,110,'+(.5*glow)+')');x.fillStyle='#6a3a1a';x.fillRect(-150,-360,300,360);x.fillStyle='#2a140a';x.beginPath();x.moveTo(-100,0);x.lineTo(-100,-240);x.quadraticCurveTo(0,-330,100,-240);x.lineTo(100,0);x.closePath();x.fill();x.fillStyle='#c9a227';x.fillRect(-160,-372,320,14);x.restore()}
function palmLeaf(cx,cy,w,p){if(p<=0)return;x.save();x.globalAlpha=ss(p);x.translate(cx,cy);x.fillStyle='#d8b878';rr(-w/2,-36,w,72,18);x.fill();x.strokeStyle='rgba(90,50,20,.5)';x.lineWidth=2;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(-w/2+30,i*11);x.lineTo(w/2-30,i*11);x.stroke()}x.fillStyle='#8a5a2a';x.beginPath();x.arc(-w/2+18,0,6,0,6.28);x.fill();x.restore()}
// ---- scenes ----
function S1(lt,t){kb(lt,R(2),1.14,1.0,540,960,540,1000,()=>{dawnSky(t,0);gopuram(250,1300,.75);shrine(760,1380,1.05,t);stoneFloor();lampRow(t,1380);putLive(LV.a,lt,t,520,1500,720,1)});
  tape(lt<R(1)?'भगवान की माला…':'लड़की ने पहले ख़ुद पहनी!',540,250,68,cl(lt/.25))}
function S2(lt,t){const l3=R(3)-R(2);kb(lt,R(4)-R(2),1.0,1.08,540,1000,540,980,()=>{dawnSky(t,0);shrine(540,1300,.8,t,.7);stoneFloor();putLive(LV.a,lt,t,330,1500,640,1);putLive(LV.pq,lt,t,760,1500,680,1)});
  tape(lt<l3?'और पकड़ी गई…':'भगवान ने वही माला माँगी!',540,250,64,cl(lt/.25));if(lt<l3)qmarks(lt,[[560,640,.1]])}
function S3(lt,t){const k=ss(lt/(R(7)-R(4)));dawnSky(t,0);hills(t,'#6a7a5a','#4a5a3a');gopuram(760,1150,.55,'#e8c890');x.fillStyle='#7a8a5a';x.fillRect(-200,1300,W+400,800);
  garland(120,760,760,620,90,k,t);lab('श्रीविल्लिपुत्तूर',200,700,40,lt/.4);lab('तिरुमला • बालाजी',760,520,44,(lt-(R(6)-R(4)))/.4,'#FFD24A');tape(lt<R(5)-R(4)?'आज भी…':'उसकी माला तिरुमला तक',540,250,64,cl(lt/.25))}
function S4(lt,t){const T8=R(8)-R(7);dawnSky(t,0);x.fillStyle='rgba(20,14,10,.35)';x.fillRect(0,0,W,H);
  if(lt<T8+.2){indiaMap(540,860,620,lt/1.0,[.43,.90],'श्रीविल्लिपुत्तूर • तमिलनाडु');tape('तमिलनाडु',540,250,76,cl(lt/.25))}
  else{const l=lt-T8;kb(l,3,1.0,1.08,540,1000,540,980,()=>{dawnSky(t,0);gopuram(540,1300,.85);stoneFloor();lampRow(t,1385);putLive(LV.an,l,t,540,1500,720,ss(l/.4))});tape('आंडाल',540,250,80,cl(l/.25))}}
function S5(lt,t){kb(lt,R(12)-R(10),1.0,1.1,540,1050,480,1050,()=>{dawnSky(t,0);x.fillStyle='#8a7a5a';x.fillRect(-200,1380,W+400,700);tulsi(330,1380,1.3,t);glowAt(330,1240,260,'rgba(255,230,160,'+(.5*ss((lt-.8)/.8))+')');putLive(LV.pn,lt,t,760,1500,700,1)});
  tape('कहते हैं…',540,250,68,cl(lt/.25));lab('तुलसी के पौधे के नीचे',540,420,46,(lt-(R(11)-R(10)))/.4,'#9BE08A')}
function S6(lt,t){const kk=1+.06*ss(lt/4);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);dawnSky(t,1);shrine(540,1300,.8,t,.5);stoneFloor('#6a5a50');putLive(LV.pq,lt,t,290,1500,640,1);putLive(LV.a,lt,t,790,1500,620,1);x.restore();
  qmarks(lt,[[540,640,-.1]]);tape('वही पहनी माला… क्यों?',540,250,64,cl(lt/.25));if(lt>R(14)-R(12))lab('जवाब: आंडाल का प्रेम…',540,420,46,(lt-(R(14)-R(12)))/.35,'#FFD24A')}
function S7(lt,t){kb(lt,R(19)-R(16),1.06,1.0,540,980,540,1000,()=>{dawnSky(t,0);gopuram(800,1250,.6);x.fillStyle='#4a6a7a';x.fillRect(-200,1200,W+400,130);for(let i=0;i<5;i++){x.fillStyle='rgba(255,230,190,.25)';x.fillRect(80+i*200+Math.sin(t+i)*20,1240+i%2*30,90,4)}x.fillStyle='#b09070';x.fillRect(-200,1330,W+400,700);putLive(LV.an,lt+3,t,420,1480,680,1)})}
function S8(lt,t){const T21=R(21)-R(19),T23=R(23)-R(19);dawnSky(t,1);x.fillStyle='#2a2430';x.fillRect(-200,1380,W+400,700);putLive(LV.p,lt,t,300,1500,600,1);
  const vp=ss((lt-T21)/.8);if(vp>0){glowAt(740,900,420,'rgba(140,170,255,'+(.45*vp)+')');halo(740,640,170,t);putLive(LV.v,lt-T21,t,740,1480,760,vp)}
  tape(lt<T21?'पिता ने माला हटाई…':'रात को… सपने में भगवान',540,250,62,cl(lt/.25));if(lt>T23)lab('"मुझे वही माला चाहिए"',540,420,46,(lt-T23)/.4,'#FFD24A');garland(320,1000,680,1000,60,ss((lt-(R(24)-R(19)))/.6),t)}
function S9(lt,t){kb(lt,R(27)-R(25),1.08,1.0,540,960,540,1000,()=>{dawnSky(t,0);shrine(540,1300,.8,t);stoneFloor();putLive(LV.a,lt,t,380,1500,700,1);putLive(LV.v,lt,t,760,1300,520,1)});
  tape('तभी से कहलाईं…',540,250,64,cl(lt/.25));lab('"पहनकर माला देने वाली"',540,420,50,(lt-(R(26)-R(25)))/.4,'#FFD24A')}
function S10(lt,t){const T28=R(28)-R(27),T29=R(29)-R(27);dawnSky(t,0);hills(t,'#6a7a5a','#4a5a3a');gopuram(540,1250,.8,'#e8c890');x.fillStyle='#7a8a5a';x.fillRect(-200,1300,W+400,800);
  if(lt<T29){x.fillStyle='rgba(14,12,10,.55)';x.fillRect(0,0,W,H);countTo(30,'',540,720,220,lt/.6);lab('पद',540,860,52,lt/.5);for(let i=0;i<6;i++)palmLeaf(540,960+i*80,520-i*20,(lt-.3-i*.15)/.3);if(lt>T28)lab('"तिरुप्पावै"',540,420,56,(lt-T28)/.35,'#FFD24A')}
  else{putLive(LV.pn,lt,t,300,1490,560,1);lab('धनुर्मास • तिरुमला',540,420,48,(lt-T29)/.4);factCard('✓','सुप्रभातम की जगह तिरुप्पावै',540,560,(lt-(R(30)-R(27)))/.4,40)}tape('तीस पद',540,250,70,cl(lt/.25))}
function S11(lt,t){x.fillStyle='#1a1410';x.fillRect(0,0,W,H);glowAt(540,1000,600,'rgba(255,190,110,.35)');for(let i=0;i<12;i++){const a=i/12*6.28-1.57,px=540+Math.cos(a)*280,py=840+Math.sin(a)*280,p=ss((lt-i*.08)/.3);x.save();x.globalAlpha=p;x.fillStyle=i===0?'#FFD24A':'rgba(240,225,195,.5)';x.beginPath();x.arc(px,py,i===0?34:22,0,6.28);x.fill();x.restore()}
  putLive(LV.an,lt,t,540,1500,760,1);tape('12 आळ्वार संत',540,250,70,cl(lt/.25));lab('अकेली महिला: आंडाल',540,420,48,(lt-.8)/.4,'#FFD24A')}
function OUT(lt,t){outroHuman(lt,t,l=>{dawnSky(t,0);shrine(540,1300,.8,t);stoneFloor();lampRow(t,1385);putLive(LV.an,9,t,330,1500,700,1);putLive(LV.v,9,t,770,1500,740,1);garland(330,1080,770,1080,70,1,t)},{cmt:'जय गोदा देवी',c:.4,s:1.8,loop:S1,end:TOTAL+.9-R(34)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(4),f:S3,tr:'leak',d:.5},{at:R(7),f:S4,tr:'match',d:.5},{at:R(10),f:S5,tr:'fade',d:.5},{at:R(12),f:S6,tr:'dip',d:.5},{at:R(16),f:S7,tr:'push',d:.5},{at:R(19),f:S8,tr:'iris2',d:.6},{at:R(25),f:S9,tr:'leak',d:.5},{at:R(27),f:S10,tr:'whip',d:.4},{at:R(32),f:S11,tr:'match',d:.5},{at:R(34),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'bell',.45);ev(0,'drone',.4);ev(R(1),'hit',.6);ev(R(2)-.2,'whoosh',.4);ev(R(3),'boom',.5);ev(R(4)-.3,'whoosh',.4);ev(R(6),'hit',.6);ev(R(7)-.3,'whoosh',.4);ev(R(9),'shankh',.45);ev(R(10)-.3,'whoosh',.3);ev(R(11),'sparkle',.4);
  ev(R(12)-.3,'whoosh',.4);ev(R(13),'riser',.6);ev(R(14),'hit',.55);ev(R(16)-.3,'whoosh',.3);ev(R(16),'water',.3);ev(R(19),'swell',.4);ev(R(21),'sparkle',.5);ev(R(23),'hit',.5);ev(R(25)-.3,'whoosh',.4);ev(R(26),'bell',.45);ev(R(27)-.2,'whoosh',.4);ev(R(27),'hit',.6);ev(R(29),'bell',.4);ev(R(32)-.3,'whoosh',.4);ev(R(32),'hit',.55);outroHumanEv(R(34),{c:.4})}
