var BIGF=1,CAPY=1420;
// 36 Bagan Time, Assam tea gardens — trend26. PALETTE: tea-leaf emerald + misty jade + low winter sun amber. Signature: a big brass clock whose hands jump one hour ahead; the sun races across India east->west.
TONE={warm:'rgba(255,200,110,.10)',shadow:'rgba(10,50,40,.22)',k:1};CAPC=['#9CF06A','#FFC24A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[18],OUTRO=P[31];
KEYW=['घंटा','आगे','नौ','दस!','अंग्रेज़ों','असम','"बागान','टाइम"','सूरज','गुजरात','अरुणाचल','प्रयागराज','साढ़े','चार','धूप'];
const PLK=person({female:1,skin:'#8a5a3a',top:'blouse',topCol:'#c8302a',bottom:'saree',botCol:'#e8c040',border:'#2a8a3a',pallu:'#e8c040',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,necklace:'#d4a017',bangle:'#c8302a'});
const PLK2=person({female:1,skin:'#7a4e32',top:'blouse',topCol:'#2a6a9a',bottom:'saree',botCol:'#d84a8a',border:'#f0d040',pallu:'#d84a8a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1});
const SAHIB=person({skin:'#e8c0a0',top:'kurta',topCol:'#ece4d0',bottom:'pants',botCol:'#b8a880',crown:railCap('#d8cca8'),mous:'#7a5a3a',hair:RH.short('#7a5a3a'),shoe:'#3a2a1a'});
const BABU=person({skin:'#9a6a46',top:'kurta',topCol:'#3a6a8a',bottom:'dhoti',botCol:'#ece4d4',hair:RH.short('#120e0c'),mous:'#120e0c',shoe:'#2a2018'});
const PLUCK=(t,s)=>({rsh:.95+.18*Math.sin(t*3+s),rel:-.7+.25*Math.sin(t*3+s+1),lsh:.7,lel:-.9,head:.12});
const LV={};const PT={rsh:.6,rel:1.05,lsh:.12,lel:.1};
function setup(){LV.p=LIVE(PLK,(lt,t)=>idle(PLUCK(t,0),t,1,.6));LV.p2=LIVE(PLK2,(lt,t)=>idle(PLUCK(t,2),t,2,.6));
  LV.pq=LIVE(PLK,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,3,.6));
  LV.pw=LIVE(PLK,(lt,t)=>idle(smoothPose({},{lsh:.9,lel:-2.3,rsh:.2,rel:.1,head:.05},ss((lt-.3)/.5)),t,4,.6));
  LV.s=LIVE(SAHIB,(lt,t)=>idle(smoothPose({},{rsh:.9,rel:-1.9,lsh:.15,lel:.1,head:.1},ss((lt-.3)/.6)),t,5,.5));
  LV.sp=LIVE(SAHIB,(lt,t)=>idle(smoothPose({},PT,ss((lt-.4)/.5)),t,6,.5));
  LV.b=LIVE(BABU,(lt,t)=>idle(smoothPose({},{rsh:2.0,rel:1.15,lsh:.2,head:-.1},ss((lt-.3)/.6)),t,7,.5));
  LV.bw=LIVE(BABU,(lt,t)=>idle({rsh:.2,lsh:.2,head:-.05},t,8,.5))}
// ---- world ----
function teaSky(t,k){// k: 0 morning, 1 noon, 2 winter dusk
  const S=[['#7aa8b0','#b8d8c8','#f0e8c0','#f8e0a8'],['#4a90c0','#90c8e0','#d8ecf0','#e8f0e0'],['#2a2a4a','#8a4a5a','#e0784a','#f8b860']][k];skyV(S);
  const sy=k==2?1000:(k==1?380:620);glowAt(k==2?300:780,sy,k==2?520:420,k==2?'rgba(255,140,60,.55)':'rgba(255,240,190,.55)');
  x.fillStyle=k==2?'#ffb060':'#fff4d0';x.beginPath();x.arc(k==2?300:780,sy,k==2?70:58,0,6.28);x.fill();cloudBank(t,430,k==2?'rgba(255,170,140,.2)':'rgba(255,255,255,.3)',5,6)}
function teaHills(t,k=0){const dk=k==2?-.35:0;ridge(1040,90,3,shd('#5a8a70',dk),0,t);mist(t,1060,.22);ridge(1150,70,8,shd('#3f7a4a',dk),0,t);
  // shade trees
  for(let i=0;i<6;i++){const px=60+i*190+hash(i)*60,py=1100+hash(i+9)*40;x.strokeStyle=shd('#5a4632',dk);x.lineWidth=7;x.beginPath();x.moveTo(px,py);x.lineTo(px+4,py-150);x.stroke();x.fillStyle=shd('#2f6a3a',dk+hash(i)*.1);x.beginPath();x.ellipse(px+4+Math.sin(t+i)*3,py-160,70,26,0,0,6.28);x.fill()}
  // tea bush rows (flat-topped hedges)
  for(let r=0;r<7;r++){const y=1180+r*r*12+r*30,sz=1+r*.35;x.fillStyle=shd('#2e7a38',dk-r*.03+(r%2)*.04);for(let i=-1;i<14;i++){const px=i*90*sz-(r%2)*40*sz;x.beginPath();x.ellipse(px,y,52*sz,20*sz,0,0,6.28);x.fill()}
    x.fillStyle=shd('#8ad050',dk-.1);for(let i=-1;i<14;i++){const px=i*90*sz-(r%2)*40*sz;x.beginPath();x.ellipse(px-8*sz,y-12*sz,30*sz,6*sz,0,0,6.28);x.fill()}}
  x.fillStyle=shd('#24602e',dk);x.fillRect(-200,1560,W+400,600)}
function clock(cx,cy,r,hh,mm,o={}){x.save();x.translate(cx,cy);x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.arc(8,10,r+18,0,6.28);x.fill();
  const g=x.createRadialGradient(-r*.3,-r*.3,4,0,0,r+18);g.addColorStop(0,'#f8dc80');g.addColorStop(1,'#a07010');x.fillStyle=g;x.beginPath();x.arc(0,0,r+18,0,6.28);x.fill();
  x.fillStyle=o.face||'#f8f0dc';x.beginPath();x.arc(0,0,r,0,6.28);x.fill();x.strokeStyle='#2a2018';for(let i=0;i<60;i++){const a=i/60*6.28,l=i%5?8:20;x.lineWidth=i%5?2:6;x.beginPath();x.moveTo(Math.sin(a)*(r-6),-Math.cos(a)*(r-6));x.lineTo(Math.sin(a)*(r-6-l),-Math.cos(a)*(r-6-l));x.stroke()}
  const ha=(hh%12+mm/60)/12*6.28,ma=mm/60*6.28;x.lineCap='round';x.strokeStyle='#1a1410';x.lineWidth=r*.07;x.beginPath();x.moveTo(0,0);x.lineTo(Math.sin(ha)*r*.5,-Math.cos(ha)*r*.5);x.stroke();
  x.lineWidth=r*.04;x.beginPath();x.moveTo(0,0);x.lineTo(Math.sin(ma)*r*.78,-Math.cos(ma)*r*.78);x.stroke();x.fillStyle='#c0392b';x.beginPath();x.arc(0,0,r*.06,0,6.28);x.fill();
  if(o.lbl){x.font=F(800,Math.round(r*.22));x.textAlign='center';x.fillStyle='#2a2018';x.fillText(o.lbl,0,r*.42)}x.restore()}
function sepia(a){x.save();x.globalAlpha=a;x.globalCompositeOperation='multiply';x.fillStyle='#d8b880';x.fillRect(0,0,W,H);x.restore()}
function bungalow(cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#e8dcc0';x.fillRect(-260,-200,520,200);x.fillStyle='#8a3a2a';x.beginPath();x.moveTo(-300,-200);x.lineTo(0,-330);x.lineTo(300,-200);x.closePath();x.fill();
  x.fillStyle='#5a4a3a';for(let i=0;i<5;i++)x.fillRect(-230+i*110,-170,16,170);x.fillStyle='#3a4a3a';x.fillRect(-40,-120,80,120);x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(3);kb(lt,T,1.08,1.0,540,980,540,1000,()=>{teaSky(t,0);teaHills(t);putLive(LV.p,lt,t,300,1500,620,1);putLive(LV.p2,lt,t,820,1520,560,1)});
  const m=lt<R(2)?0:Math.min(60,60*ss((lt-R(2))/1.4));clock(540,640,190,9,m,{lbl:m>=59?'10:00':'9:00'});
  tape(lt<R(1)?'भारत में एक जगह…':(lt<R(2)?'घड़ियाँ…':'एक घंटा आगे!'),540,250,72,cl(lt/.25))}
function S2(lt,t){const T=R(6)-R(3);x.fillStyle='#10201a';x.fillRect(0,0,W,H);
  x.save();x.beginPath();x.rect(0,0,540,H);x.clip();skyV(['#6a8ab0','#a8c0d0','#e0e0d0','#c8c0a8']);x.fillStyle='#8a7a62';x.fillRect(0,1300,540,700);clock(270,450,135,9,0,{lbl:'भारत'});putLive(LV.bw,lt,t,280,1500,520,1);x.restore();
  x.save();x.beginPath();x.rect(540,0,540,H);x.clip();x.translate(270,0);teaSky(t,0);teaHills(t);x.restore();
  const p=ss((lt-(R(5)-R(3))+.2)/.5);x.save();x.beginPath();x.rect(540,0,540,H);x.clip();clock(810,450,135,9+p,0,{lbl:'बागान'});putLive(LV.pw,lt,t,820,1520,520,1);x.restore();
  x.fillStyle='rgba(255,255,255,.8)';x.fillRect(536,0,8,H);lab('9 बजे',270,640,54,lt/.4);if(lt>R(5)-R(3))lab('10 बजे!',810,640,58,(lt-(R(5)-R(3)))/.3,'#FFC24A');
  tape('एक ही सुबह…',540,250,72,cl(lt/.25))}
function S3(lt,t){const T=R(8)-R(6);kb(lt,T+.5,1.0,1.1,560,980,600,940,()=>{teaSky(t,1);teaHills(t);bungalow(780,1260,.9);putLive(LV.s,lt,t,420,1500,640,1)});sepia(.55);
  x.save();x.globalAlpha=.25;for(let i=0;i<14;i++){x.fillStyle='#000';x.fillRect(hash(i+Math.floor(t*12))*W,0,2,H)}x.restore();tape('अंग्रेज़ों के ज़माने से…',540,250,66,cl(lt/.25))}
function S4(lt,t){const T=R(11)-R(8);x.fillStyle='#0e1c16';x.fillRect(0,0,W,H);
  if(lt<1.6){teaSky(t,0);x.fillStyle='rgba(10,20,16,.55)';x.fillRect(0,0,W,H);indiaMap(540,860,620,lt/.9,[.88,.27],'असम');tape('असम',540,250,80,cl(lt/.25))}
  else{const l=lt-1.6;kb(l,T,1.15,1.0,540,900,540,1000,()=>{teaSky(t,0);teaHills(t);putLive(LV.p2,l,t,260,1500,600,1);putLive(LV.b,l,t,800,1500,600,1)});
    tape('"बागान टाइम"',540,250,80,cl(l/.25));if(lt>R(10)-R(8)){countTo(150,' साल',540,470,110,(lt-(R(10)-R(8)))/.8)}}}
function S5(lt,t){const T=R(13)-R(11);kb(lt,T,1.0,1.12,540,820,540,760,()=>{teaSky(t,0);teaHills(t);putLive(LV.pq,lt,t,540,1500,700,1)});
  clock(860,520,110,10,0);x.save();x.font=F(900,120);x.textAlign='center';x.fillStyle='#FFC24A';x.globalAlpha=ss(lt/.4);x.fillText('?',220+Math.sin(t*3)*8,560);x.restore();
  tape(lt<R(12)-R(11)?'एक ही देश में…':'घड़ी आगे क्यों?',540,250,72,cl(lt/.25))}
function sunRace(cx,cy,w,p,t){// arc from right(east) to left(west)
  x.save();x.strokeStyle='rgba(255,230,160,.5)';x.lineWidth=4;x.setLineDash([12,14]);x.beginPath();x.ellipse(cx,cy,w/2,w*.32,0,Math.PI,0);x.stroke();x.setLineDash([]);
  const a=Math.PI*2-p*Math.PI;const sx=cx+Math.cos(a)*w/2,sy=cy+Math.sin(a)*w*.32;glowAt(sx,sy,160,'rgba(255,210,120,.7)');x.fillStyle='#fff0b0';x.beginPath();x.arc(sx,sy,46,0,6.28);x.fill();
  for(let i=0;i<5;i++){x.globalAlpha=.15*(5-i)/5;x.beginPath();x.arc(sx+(i+1)*30,sy+(i+1)*8,40-i*5,0,6.28);x.fill()}x.restore()}
function S6(lt,t){const T=R(18)-R(13);kb(lt,T,1.0,1.06,540,960,540,1000,()=>{teaSky(t,1);teaHills(t);putLive(LV.p,lt,t,260,1500,560,1);putLive(LV.b,lt,t,740,1500,560,1)});
  sunRace(540,700,820,(lt*.35)%1,t);tape(lt<R(15)-R(13)?'जवाब… सूरज की दौड़!':'आपका अंदाज़ा?',540,250,70,cl(lt/.25))}
function S7(lt,t){const T=R(22)-R(18),u=ss(lt/(T*.85));x.fillStyle='#0a1420';x.fillRect(0,0,W,H);
  const cx=540,cy=880,w=720,h=w*1.1;x.save();x.translate(cx-w/2,cy-h/2);x.beginPath();INDIA.forEach(([a,b],i)=>{i?x.lineTo(a*w,b*h):x.moveTo(a*w,b*h)});x.closePath();x.fillStyle='#1a2a3a';x.fill();x.clip();
  const tx=w*(1.05-u*1.1);const g=x.createLinearGradient(tx-60,0,tx+60,0);g.addColorStop(0,'rgba(20,30,50,0)');g.addColorStop(1,'rgba(255,200,110,.85)');x.fillStyle='#f0c070';x.fillRect(tx+60,0,w,h);x.fillStyle=g;x.fillRect(tx-60,0,120,h);x.restore();
  x.save();x.translate(cx-w/2,cy-h/2);x.beginPath();INDIA.forEach(([a,b],i)=>{i?x.lineTo(a*w,b*h):x.moveTo(a*w,b*h)});x.closePath();x.strokeStyle='rgba(240,225,195,.9)';x.lineWidth=5;x.stroke();x.restore();
  pinDrop(cx-w/2+.88*w,cy-h/2+.27*h,'अरुणाचल/असम',(lt-.2)/.5);pinDrop(cx-w/2+.12*w,cy-h/2+.42*h,'गुजरात',(lt-(R(20)-R(18)))/.5);
  sunRace(540,330,700,.1+.15*u,t);tape(lt<R(20)-R(18)?'भारत इतना चौड़ा…':'~2 घंटे का फ़र्क!',540,250,70,cl(lt/.25))}
function S8(lt,t){const T=R(24)-R(22);x.fillStyle='#0e1814';x.fillRect(0,0,W,H);glowAt(540,800,600,'rgba(255,220,150,.25)');
  indiaMap(540,900,620,1,[.55,.36],'प्रयागराज के पास');x.save();x.strokeStyle='#FFC24A';x.lineWidth=5;x.setLineDash([16,12]);const lx=540-310+.55*620;x.beginPath();x.moveTo(lx,560);x.lineTo(lx,560+700*ss(lt/.8));x.stroke();x.setLineDash([]);x.restore();
  clock(540,560,120,9,Math.floor(lt*8)%60,{lbl:'IST'});putLive(LV.bw,lt,t,880,1500,520,1);tape('पूरे देश की घड़ी एक',540,250,68,cl(lt/.25))}
function S9(lt,t){const T=R(27)-R(24),u=ss(lt/T);kb(lt,T,1.0,1.08,540,1000,500,980,()=>{teaSky(t,2);teaHills(t,2);putLive(LV.p,lt,t,370,1500,640,1);putLive(LV.p2,lt,t,880,1520,520,1)});
  x.fillStyle='rgba(40,20,40,'+(.35*u)+')';x.fillRect(0,0,W,H);clock(230,450,95,4,30,{lbl:'4:30'});
  tape(lt<R(26)-R(24)?'असम… सर्दियों में':'4:30 बजे ही अँधेरा!',540,250,66,cl(lt/.25))}
function S10(lt,t){const T=R(31)-R(27),j=ss((lt-(R(28)-R(27)))/.8);kb(lt,T,1.0,1.06,540,980,540,1000,()=>{teaSky(t,j>.5?0:2);teaHills(t,j>.5?0:2);putLive(LV.s,lt,t,280,1500,600,1);putLive(LV.p,lt,t,800,1500,560,1)});
  clock(540,450,110,9+j,0,{lbl:j>.9?'बागान टाइम':''});if(j>0&&j<1){x.save();x.strokeStyle='#FFC24A';x.lineWidth=6;x.beginPath();x.arc(540,450,140,-1.57,-1.57+6.28*j);x.stroke();x.restore()}
  tape(lt<R(28)-R(27)?'तो बागान वालों ने…':(lt<R(29)-R(27)?'घड़ी 1 घंटा आगे!':'काम… धूप के साथ'),540,250,66,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{teaSky(t,0);teaHills(t);putLive(LV.p,9,t,210,1500,560,1);putLive(LV.b,9,t,490,1500,600,1);putLive(LV.p2,9,t,900,1500,540,1)},{cmt:'चाय',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(31)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'whip',d:.4},{at:R(6),f:S3,tr:'dip',d:.5},{at:R(8),f:S4,tr:'leak',d:.5},{at:R(11),f:S5,tr:'push',d:.5},{at:R(13),f:S6,tr:'match',d:.5},{at:R(18),f:S7,tr:'iris2',d:.6},{at:R(22),f:S8,tr:'push',d:.5},{at:R(24),f:S9,tr:'fade',d:.6},{at:R(27),f:S10,tr:'whip',d:.4},{at:R(31),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'tick',.5);ev(.4,'tick',.45);ev(.8,'tick',.45);ev(R(2),'hit',.7);ev(R(2)+.3,'bell',.5);ev(R(3)-.3,'whoosh',.4);ev(R(5),'hit',.65);ev(R(6)-.3,'whoosh',.35);ev(R(7),'boom',.4);ev(R(8)-.3,'whoosh',.4);ev(R(9),'hit',.6);ev(R(10),'tick',.4);
  ev(R(11)-.3,'whoosh',.35);ev(R(12),'riser',.5);ev(R(13),'hit',.55);ev(R(14),'sparkle',.4);ev(R(18)-.3,'whoosh',.4);ev(R(20),'swell',.4);ev(R(21),'hit',.55);ev(R(22)-.3,'whoosh',.35);ev(R(23),'tick',.4);ev(R(24),'wind',.35);ev(R(26),'boom',.45);ev(R(27)-.3,'whoosh',.4);ev(R(28),'tick',.45);ev(R(28)+.5,'bell',.45);ev(R(30),'sparkle',.4);outroHumanEv(R(31),{c:.5})}
