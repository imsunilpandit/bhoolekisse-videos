var BIGF=1,CAPY=1420;
// 40 Gol Gumbaz, Vijayapura — whispering gallery — trend26. PALETTE: basalt grey + lime-plaster ivory + Deccan dusk violet; sound drawn as glowing cyan rings/dots. Signature: a sound "train" running round the circular wall.
TONE={warm:'rgba(255,200,150,.08)',shadow:'rgba(30,30,60,.24)',k:1};CAPC=['#6AF0FF','#FFB84A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[20],OUTRO=P[32];
KEYW=['ताली','सात','फुसफुसाइए','चालीस','माइक,','तार','चार','सौ','विजयपुरा','गोल','गुंबज़','चौवालीस','इक्यावन','दीवार','तैंतीस','गैलरी','ट्रेन।','गूँज'];
const BOY=person({skin:'#b07a50',top:'kurta',topCol:'#e8a020',bottom:'pants',botCol:'#2a3a5a',hair:RH.short('#120e0c'),u:105,shoe:'#2a2018'});
const WOM=person({female:1,skin:'#c08a60',top:'blouse',topCol:'#6a2a8a',bottom:'saree',botCol:'#2a8a7a',border:'#f0c020',pallu:'#2a8a7a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,necklace:'#d4a017'});
const MAN=person({skin:'#9a6a46',top:'kurta',topCol:'#f0ece0',bottom:'pants',botCol:'#4a4a58',hair:RH.short('#120e0c'),mous:'#120e0c',shoe:'#2a2018'});
const SUL=person({skin:'#c8946a',top:'kurta',topCol:'#2a5a3a',bottom:'pants',botCol:'#e8dcc0',crown:turban('#f0ece0'),beard:'#1a1410',mous:'#1a1410',hair:RH.short('#1a1410'),necklace:'#d4a017',shoe:'#5a2a1a',shawl:'#c9a227'});
const LV={};const PT={rsh:.6,rel:1.05,lsh:.12,lel:.1};
function setup(){LV.k=LIVE(BOY,(lt,t)=>{const c=Math.max(0,Math.sin(t*9));return idle({rsh:.42+.3*c,rel:-2.35,lsh:.42+.3*c,lel:-2.35,head:-.08},t,1,.5)});
  LV.w=LIVE(WOM,(lt,t)=>idle(smoothPose({},{rsh:.25,rel:-2.5,lsh:.2,lel:-.2,head:.12},ss((lt-.2)/.5)),t,2,.5));
  LV.m=LIVE(MAN,(lt,t)=>idle(smoothPose({},{lsh:.28,lel:-2.6,rsh:.15,head:-.12},ss((lt-.4)/.5)),t,3,.5));LV.mp=LIVE(MAN,(lt,t)=>idle(smoothPose({},PT,ss((lt-.3)/.5)),t,4,.5));
  LV.ms=LIVE(MAN,(lt,t)=>idle(smoothPose({},{lsh:.5,lel:-2.5,rsh:.4,rel:-2.4,head:.05},ss((lt-.3)/.5)),t,5,.5));
  LV.s=LIVE(SUL,(lt,t)=>idle(smoothPose({},{rsh:.5,rel:-1.4,lsh:.2,lel:.1,head:-.05},ss((lt-.3)/.6)),t,6,.4))}
// ---- world ----
function deccanSky(t,k=0){skyV(k?['#1e1a3a','#5a3a6a','#c8705a','#f0b07a']:['#5a7aa8','#a8b8d0','#e8d8c0','#f0d0a0']);glowAt(820,640,420,k?'rgba(255,160,90,.45)':'rgba(255,230,180,.45)');cloudBank(t,420,'rgba(255,240,230,.22)',5,5)}
function tower(cx,by,h,w,col){for(let i=0;i<7;i++){const y=by-i*h/7;x.fillStyle=shd(col,(i%2)*.06);x.fillRect(cx-w/2,y-h/7,w,h/7);x.fillStyle=shd(col,-.35);for(let k=0;k<3;k++){x.beginPath();x.ellipse(cx-w/3+k*w/3,y-h/14,w/10,h/20,0,Math.PI,0);x.fill()}}
  x.fillStyle=shd(col,.1);x.beginPath();x.ellipse(cx,by-h,w*.55,w*.6,0,Math.PI,0);x.fill()}
function gumbaz(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);const col='#8a8478';x.fillStyle=shd(col,-.12);x.fillRect(-360,-420,720,420);
  x.fillStyle=shd(col,-.4);for(let i=0;i<3;i++){x.beginPath();x.moveTo(-300+i*220,0);x.lineTo(-300+i*220,-260);x.quadraticCurveTo(-240+i*220,-340,-180+i*220,-260);x.lineTo(-180+i*220,0);x.closePath();x.fill()}
  x.fillStyle=shd(col,.05);x.fillRect(-380,-440,760,26);const g=x.createLinearGradient(-300,0,300,0);g.addColorStop(0,shd(col,.18));g.addColorStop(.5,col);g.addColorStop(1,shd(col,-.3));x.fillStyle=g;x.beginPath();x.ellipse(0,-440,300,320,0,Math.PI,0);x.fill();
  x.fillStyle=shd(col,-.2);x.fillRect(-310,-460,620,24);for(let i=0;i<10;i++){x.fillStyle='#e8e0cc';x.beginPath();x.ellipse(-290+i*64,-468,14,22,0,Math.PI,0);x.fill()}
  tower(-370,0,640,110,col);tower(370,0,640,110,col);x.fillStyle='#c9a227';x.fillRect(-4,-790,8,40);x.restore()}
function interior(t,dim=0){x.fillStyle='#1e1c22';x.fillRect(-300,-300,W+600,H+600);const g=x.createRadialGradient(540,260,40,540,600,1100);g.addColorStop(0,'#8a8270');g.addColorStop(1,'#1e1c22');x.fillStyle=g;x.beginPath();x.ellipse(540,1100,900,1150,0,Math.PI,0);x.fill();
  x.strokeStyle='rgba(230,220,200,.25)';x.lineWidth=3;for(let i=1;i<7;i++){x.beginPath();x.ellipse(540,1100,900-i*120,1150-i*150,0,Math.PI,0);x.stroke()}
  // gallery ledge
  x.fillStyle='#4a4640';x.beginPath();x.ellipse(540,1360,820,120,0,0,6.28);x.fill();x.fillStyle='#6a645a';x.beginPath();x.ellipse(540,1340,820,110,0,Math.PI,0);x.fill();x.fillStyle='#2a2824';x.beginPath();x.ellipse(540,1360,700,90,0,0,6.28);x.fill();
  x.fillStyle='#5a564e';x.fillRect(-300,1380,W+600,900);x.strokeStyle='#8a8474';x.lineWidth=6;x.beginPath();x.moveTo(-300,1390);x.lineTo(W+300,1390);x.stroke();for(let i=0;i<14;i++){x.fillStyle='#7a7466';x.fillRect(i*84,1390,10,60)}
  if(dim){x.fillStyle='rgba(0,0,0,'+dim+')';x.fillRect(0,0,W,H)}}
function rings(cx,cy,t,n,a=1,col='106,240,255'){x.save();for(let i=0;i<n;i++){const u=((t*.9+i/n)%1);x.strokeStyle='rgba('+col+','+(a*(1-u)*.8)+')';x.lineWidth=6*(1-u)+1;x.beginPath();x.arc(cx,cy,40+u*520,0,6.28);x.stroke()}x.restore()}
function soundPath(p,t,a=1){// along the dome ledge from left to right (back edge)
  x.save();x.globalAlpha=a;const N=40;for(let i=0;i<N;i++){const u=i/N;if(u>p)break;const ang=Math.PI*(1+u);const px=540+Math.cos(ang)*780,py=1330+Math.sin(ang)*100;x.fillStyle='rgba(106,240,255,'+(.3+.7*(1-(p-u)))+')';x.beginPath();x.arc(px,py,7,0,6.28);x.fill()}x.restore()}
function iconX(cx,cy,kind,p){if(p<=0)return;const a=ss(p);x.save();x.globalAlpha=a;x.translate(cx,cy);x.scale(.6+.4*a,.6+.4*a);x.fillStyle='#e8e0cc';x.strokeStyle='#e8e0cc';x.lineWidth=12;x.lineCap='round';
  if(kind==0){rr(-30,-90,60,110,30);x.fill();x.beginPath();x.arc(0,-10,56,0,Math.PI);x.stroke();x.beginPath();x.moveTo(0,46);x.lineTo(0,90);x.stroke()}else{x.beginPath();x.moveTo(-90,40);x.bezierCurveTo(-40,-90,40,90,90,-40);x.stroke();x.fillRect(-110,30,30,30);x.fillRect(80,-60,30,30)}
  x.strokeStyle='#FF5A5A';x.lineWidth=14;x.beginPath();x.moveTo(-100,-100);x.lineTo(100,100);x.stroke();x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(3);kb(lt,T,1.1,1.0,540,980,540,1000,()=>{interior(t);putLive(LV.k,lt,t,540,1500,640,1)});const c=lt>R(2)-.2?Math.min(7,1+Math.floor((lt-R(2)+.2)/.3)):0;rings(540,760,t,c?c:2,lt<R(1)?.6:1);
  if(c)lab('× '+c,860,560,90,1,'#6AF0FF');tape(lt<R(1)?'एक ताली बजाइए…':(lt<R(2)?'आवाज़…':'7 बार लौटती है!'),540,250,70,cl(lt/.25))}
function S2(lt,t){const T=R(6)-R(3),p=ss((lt-.6)/(T-.8));kb(lt,T,1.0,1.06,540,1000,540,980,()=>{interior(t);soundPath(p,t);putLive(LV.w,lt,t,200,1500,560,1);putLive(LV.m,lt,t,880,1500,560,1)});
  if(lt>R(4)-R(3)){x.save();x.globalAlpha=ss((lt-(R(4)-R(3)))/.4);x.strokeStyle='#FFB84A';x.lineWidth=5;x.setLineDash([14,12]);x.beginPath();x.moveTo(240,560);x.lineTo(840,560);x.stroke();x.setLineDash([]);x.restore();lab('≈ 40 मीटर',540,510,58,(lt-(R(4)-R(3)))/.35,'#FFB84A')}
  tape(lt<R(4)-R(3)?'दीवार के पास फुसफुसाइए…':'साफ़ सुनाई देता है!',540,250,62,cl(lt/.25))}
function S3(lt,t){const T=R(9)-R(6);kb(lt,T,1.0,1.08,540,1000,540,980,()=>{deccanSky(t,1);gumbaz(540,1380,.95,t);x.fillStyle='#6a5a48';x.fillRect(-300,1380,W+600,900);putLive(LV.mp,lt,t,240,1500,560,1)});
  iconX(330,560,0,lt/.3);iconX(750,560,1,(lt-(R(7)-R(6)))/.3);if(lt>R(8)-R(6))countTo(400,' साल पुरानी',540,800,80,(lt-(R(8)-R(6)))/.7,'#FFB84A');
  tape(lt<R(7)-R(6)?'बिना माइक…':(lt<R(8)-R(6)?'बिना तार…':'≈400 साल पुरानी इमारत'),540,250,62,cl(lt/.25))}
function S4(lt,t){const T=R(13)-R(9);x.fillStyle='#14121c';x.fillRect(0,0,W,H);
  if(lt<R(10)-R(9)+.3){deccanSky(t,0);x.fillStyle='rgba(10,10,20,.55)';x.fillRect(0,0,W,H);indiaMap(540,860,620,lt/.8,[.33,.70],'विजयपुरा • कर्नाटक');tape('विजयपुरा',540,250,78,cl(lt/.25))}
  else{const l=lt-(R(10)-R(9))-.3;kb(l,T,1.15,1.0,540,900,540,960,()=>{deccanSky(t,0);gumbaz(540,1380,1.15,t);x.fillStyle='#8a7a5a';x.fillRect(-300,1380,W+600,900);putLive(LV.w,9,t,860,1500,520,1)});
    if(lt>R(11)-R(9)){const a=ss((lt-(R(11)-R(9)))/.4);x.save();x.globalAlpha=a;x.strokeStyle='#6AF0FF';x.lineWidth=5;x.beginPath();x.moveTo(195,700);x.lineTo(885,700);x.stroke();x.restore();lab('44 मी. चौड़ा',540,650,52,a,'#6AF0FF')}
    if(lt>R(12)-R(9)){const a=ss((lt-(R(12)-R(9)))/.4);x.save();x.globalAlpha=a;x.strokeStyle='#FFB84A';x.lineWidth=5;x.beginPath();x.moveTo(110,1380);x.lineTo(110,500);x.stroke();x.restore();lab('51 मी. ऊँचा',260,470,52,a,'#FFB84A')}
    tape('गोल गुंबज़',540,250,80,cl(l/.25))}}
function S5(lt,t){const T=R(15)-R(13);kb(lt,T,1.0,1.1,540,800,540,720,()=>{interior(t,.2);soundPath(.4+.3*Math.sin(t),t,.6);putLive(LV.m,lt,t,540,1500,700,1)});
  x.save();x.font=F(900,140);x.textAlign='center';x.fillStyle='#FFB84A';x.globalAlpha=ss((lt-.3)/.4);x.fillText('?',880+Math.sin(t*3)*8,620);x.restore();tape(lt<R(14)-R(13)?'ये फुसफुसाहट…':'इतनी दूर कैसे?',540,250,70,cl(lt/.25))}
function S6(lt,t){const T=R(20)-R(15);kb(lt,T,1.0,1.08,540,1000,540,1000,()=>{interior(t);x.save();x.strokeStyle='rgba(106,240,255,'+(.5+.4*Math.sin(t*4))+')';x.lineWidth=10;x.beginPath();x.ellipse(540,1340,800,108,0,Math.PI,0);x.stroke();x.restore();putLive(LV.w,lt,t,250,1500,560,1);putLive(LV.mp,lt,t,830,1500,560,1)});
  tape(lt<R(17)-R(15)?'जवाब… गोल दीवार!':'आपका अंदाज़ा? 👇',540,250,68,cl(lt/.25))}
function S7(lt,t){const T=R(22)-R(20);kb(lt,T,1.08,1.0,540,960,540,1000,()=>{deccanSky(t,1);gumbaz(700,1380,.8,t);x.fillStyle='#6a5a48';x.fillRect(-300,1380,W+600,900);putLive(LV.s,lt,t,300,1500,660,1)});
  lab('मोहम्मद आदिल शाह का मक़बरा',540,420,46,lt/.4,'#FFB84A');if(lt>R(21)-R(20))lab('17वीं सदी',540,520,56,(lt-(R(21)-R(20)))/.35,'#6AF0FF');tape('सुल्तान का मक़बरा',540,250,64,cl(lt/.25))}
function S8(lt,t){const T=R(25)-R(22);kb(lt,T,1.0,1.1,540,900,540,1100,()=>{interior(t);for(let i=0;i<6;i++){const a=Math.PI*(1.1+i*.16);const px=540+Math.cos(a)*740,py=1320+Math.sin(a)*90;x.fillStyle='#2a2420';x.beginPath();x.arc(px,py-60,14,0,6.28);x.fill();x.fillRect(px-10,py-46,20,46)}putLive(LV.ms,lt,t,540,1500,600,1)});
  if(lt>R(23)-R(22)){const a=ss((lt-(R(23)-R(22)))/.4);x.save();x.globalAlpha=a;x.strokeStyle='#FFB84A';x.lineWidth=5;x.setLineDash([12,10]);x.beginPath();x.moveTo(60,1330);x.lineTo(60,1880);x.stroke();x.setLineDash([]);x.restore();lab('33 मी. ऊपर',200,1560,48,a,'#FFB84A')}
  if(lt>R(24)-R(22))lab('गोल गैलरी',540,430,62,(lt-(R(24)-R(22)))/.35,'#6AF0FF');tape('गुंबद के अंदर…',540,250,66,cl(lt/.25))}
function S9(lt,t){const T=R(29)-R(25);x.fillStyle='#14121c';x.fillRect(0,0,W,H);glowAt(540,860,600,'rgba(106,240,255,.12)');const cx=540,cy=860,r=380;
  x.strokeStyle='#8a8478';x.lineWidth=46;x.beginPath();x.arc(cx,cy,r,0,6.28);x.stroke();x.strokeStyle='#c9c0aa';x.lineWidth=6;x.beginPath();x.arc(cx,cy,r-26,0,6.28);x.stroke();x.beginPath();x.arc(cx,cy,r+26,0,6.28);x.stroke();
  const showTrain=lt>R(27)-R(25)-.2;const a0=-Math.PI/2+t*1.6;
  if(lt<R(26)-R(25)){for(let i=0;i<14;i++){const ang=i/14*6.28,u=(lt*1.2)%1;x.fillStyle='rgba(106,240,255,'+(.6*(1-u))+')';x.beginPath();x.arc(cx+Math.cos(ang)*u*r*.9,cy+Math.sin(ang)*u*r*.9,8,0,6.28);x.fill()}}
  else{for(let i=0;i<18;i++){const ang=a0-i*.07;x.fillStyle='rgba(106,240,255,'+(1-i/18)+')';x.beginPath();x.arc(cx+Math.cos(ang)*(r-8),cy+Math.sin(ang)*(r-8),12-i*.4,0,6.28);x.fill()}
    if(showTrain){x.save();x.translate(cx+Math.cos(a0)*(r+70),cy+Math.sin(a0)*(r+70));x.rotate(a0+Math.PI/2);x.scale(1.7,1.7);x.fillStyle='#FFB84A';rr(-40,-26,80,52,10);x.fill();x.fillStyle='#1a1a2a';x.fillRect(-28,-16,20,16);x.fillRect(8,-16,20,16);x.restore()}}
  lab('ऊपर से देखिए',540,405,46,lt/.4,'#e8e0cc');tape(lt<R(26)-R(25)?'आवाज़ बिखरती नहीं…':(lt<R(27)-R(25)?'दीवार से चिपककर…':'जैसे गोल पटरी पर ट्रेन!'),540,250,62,cl(lt/.25))}
function S10(lt,t){const T=R(32)-R(29),p=ss(lt/1.6);kb(lt,T,1.06,1.0,540,980,540,1000,()=>{interior(t);soundPath(p,t);if(lt>R(30)-R(29))rings(540,900,t,5,.8);putLive(LV.w,lt,t,200,1500,560,1);putLive(LV.ms,lt,t,860,1500,560,1)});
  tape(lt<R(30)-R(29)?'घूमकर… सामने!':(lt<R(31)-R(29)?'बार-बार लौटकर…':'गूँज बन जाती है!'),540,250,66,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{deccanSky(t,1);gumbaz(540,1380,1.0,t);x.fillStyle='#6a5a48';x.fillRect(-300,1380,W+600,900);putLive(LV.k,9,t,180,1500,460,1);putLive(LV.w,9,t,470,1500,560,1);putLive(LV.m,9,t,870,1500,560,1)},{cmt:'गूँज',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(32)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'push',d:.5},{at:R(6),f:S3,tr:'whip',d:.4},{at:R(9),f:S4,tr:'leak',d:.5},{at:R(13),f:S5,tr:'dip',d:.5},{at:R(15),f:S6,tr:'match',d:.5},{at:R(20),f:S7,tr:'iris2',d:.6},{at:R(22),f:S8,tr:'push',d:.5},{at:R(25),f:S9,tr:'fade',d:.5},{at:R(29),f:S10,tr:'whip',d:.4},{at:R(32),f:OUT,tr:'leak',d:.6}];
function events(){ev(.2,'click',.7);for(let i=0;i<7;i++)ev(R(2)+i*.3,'click',.5-i*.05);ev(R(2),'hit',.5);ev(R(3)-.3,'whoosh',.35);ev(R(3),'drone',.4);ev(R(5),'sparkle',.5);ev(R(6)-.3,'whoosh',.4);ev(R(6),'hit',.5);ev(R(7),'hit',.5);ev(R(8),'boom',.5);
  ev(R(9)-.3,'whoosh',.4);ev(R(10),'hit',.6);ev(R(11),'tick',.4);ev(R(12),'tick',.4);ev(R(13),'drone',.45);ev(R(14),'riser',.5);ev(R(15),'hit',.55);ev(R(20)-.3,'whoosh',.4);ev(R(21),'stone',.4);ev(R(22)-.3,'whoosh',.35);ev(R(24),'sparkle',.4);ev(R(25)-.3,'whoosh',.35);ev(R(28),'train',.4);ev(R(29)-.3,'whoosh',.4);ev(R(30),'swell',.45);ev(R(31),'boom',.5);outroHumanEv(R(32),{c:.5})}
