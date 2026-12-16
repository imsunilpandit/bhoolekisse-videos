var BIGF=1,CAPY=1420;
// 09 Sahasralinga, Shalmala river (Sirsi) — trend26. PALETTE: deep forest green + river jade + basalt grey + diya gold. Signature: river level rises and falls over the carved lingas.
TONE={warm:'rgba(120,200,160,.09)',shadow:'rgba(10,30,30,.22)',k:1};CAPC=['#FFD24A','#7FE8C8'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[28];
KEYW=['नदी','हज़ार','शिवलिंग!','ग़ायब।','बाहर!','नंदी।','सिरसी','सहस्रलिंग।','भीम','राजा','हनुमान','बाल','सदाशिवराय','अभिषेक','महादेव'];
const HANS={skin:'#cf4e1c',build:1.28,top:'bare',bottom:'dhoti',botCol:'#b81e18',border:'#e0aa22',waist:'#e0aa22',vanar:1,muzzle:'#e3955e',crown:mukut(),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',janeu:1,tail:1,browCol:'#4a1606',tilak:'#f4e3b0'};
const HAN=person(Object.assign({},HANS,{gada:0}));
const BHIM=person({skin:'#8a5a38',build:1.35,top:'bare',bottom:'dhoti',botCol:'#2a4a8a',border:'#d4a017',waist:'#d4a017',crown:tiara(),necklace:'#d4a017',armband:'#d4a017',hair:RH.short('#0e0c0a'),mous:'#0e0c0a',gada:'hand'});
const KING=person({skin:'#a8714a',top:'kurta',topCol:'#7a1a2a',bottom:'pants',botCol:'#e8dcc0',crown:turban('#e0a020'),necklace:'#d4a017',mous:'#1a1410',hair:RH.short('#14100c'),shawl:'#d4a017'});
const PUJ=person({skin:'#93603e',top:'bare',bottom:'dhoti',botCol:'#e3a038',shawl:'#b8481c',janeu:1,hair:RH.bald('#2a2420'),mous:'#2a2420',tilak:'#f0e0c0',necklace:'#5a321a'});
const CARV=person({skin:'#7a4e30',top:'bare',bottom:'dhoti',botCol:'#c8b898',hair:RH.short('#14100c'),mous:'#14100c'});
const LV={};
function nandiSeated(cx,gy,k){x.save();x.translate(cx,gy);x.scale(k,k);const c='#d8d2c4',d='#a8a092';
x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,0,44,6,0,0,6.28);x.fill();
x.fillStyle=d;x.beginPath();x.ellipse(-22,-3,13,5,0,0,6.28);x.fill();x.beginPath();x.ellipse(16,-3,13,5,0,0,6.28);x.fill();
x.fillStyle=c;x.beginPath();x.ellipse(-4,-16,36,15,0,0,6.28);x.fill();
x.beginPath();x.ellipse(-14,-30,10,8,0,0,6.28);x.fill();
x.beginPath();x.ellipse(26,-26,9,13,-.3,0,6.28);x.fill();x.beginPath();x.ellipse(34,-38,9,8,0,0,6.28);x.fill();
x.fillStyle=d;x.beginPath();x.ellipse(39,-34,5,4,0,0,6.28);x.fill();
x.strokeStyle='#5a5448';x.lineWidth=2.5;x.lineCap='round';x.beginPath();x.moveTo(30,-44);x.quadraticCurveTo(27,-52,31,-55);x.moveTo(37,-44);x.quadraticCurveTo(40,-52,36,-55);x.stroke();
x.fillStyle='#2a241c';x.beginPath();x.arc(36,-40,1.6,0,6.28);x.fill();
x.strokeStyle='#d4a017';x.lineWidth=2.5;x.beginPath();x.moveTo(22,-30);x.quadraticCurveTo(28,-22,34,-30);x.stroke();
x.strokeStyle=c;x.lineWidth=3;x.beginPath();x.moveTo(-38,-14);x.quadraticCurveTo(-46,-6,-42,0);x.stroke();x.restore()}
function setup(){LV.h=LIVE(HAN,(lt,t)=>idle(POSE.bless,t,1,.5));LV.b=LIVE(BHIM,(lt,t)=>idle(smoothPose(POSE.holdGada,POSE.namaste,ss((lt-.6)/.8)),t,2,.5));
  LV.bq=LIVE(BHIM,(lt,t)=>idle(POSE.holdGada,t,3,.5));LV.k=LIVE(KING,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.5)/.7)),t,4,.5));LV.p=LIVE(PUJ,(lt,t)=>idle({rsh:.9,rel:-1.2,lsh:.8,lel:-1.3,head:-.15},t,5,.6));
  LV.pn=LIVE(PUJ,(lt,t)=>idle(POSE.namaste,t,6,.6));LV.c=LIVE(CARV,(lt,t)=>idle({rsh:1.4+.5*Math.sin(t*5),rel:-1.6,lsh:.5,lel:-1.2,head:-.2},t,7,.4))}
function forest(t){skyV(['#2a3a30','#4a6a56','#8aa890']);mist(t,520,.2);ridge(820,140,3,'#2e4a38',2,t);pineForest(900,'#1e3628',26,7,.9)}
function riverbed(t,level,o={}){x.fillStyle='#4a4a46';x.fillRect(-200,1000,W+400,1000);for(let i=0;i<9;i++){x.fillStyle=i%2?'#5a5852':'#625f58';x.beginPath();x.ellipse(hash(i)*W,1060+i*48,260,40,0,0,6.28);x.fill()}
  const pos=[];for(let r=0;r<4;r++)for(let c=0;c<6;c++)pos.push([90+c*180+(r%2)*80+hash(r*7+c)*40,1080+r*90,.32+r*.06]);
  pos.forEach(([px,py,s],i)=>{const up=o.reveal!==undefined?ss((o.reveal-i*.03)/.4):1;if(up<=0)return;x.save();x.globalAlpha=up;shivling(px,py,s,o.glow?.6:0);if(o.nandi){x.save();x.globalAlpha=up*ss((o.nandi-i*.03)/.4);nandiSeated(px-80*s*2.2,py+2,s*2.2);x.restore()}x.restore()});
  const top=lerp(1500,980,level);river(t,top,'rgba(90,150,140,.92)','rgba(30,70,70,.95)',6);bank()}
function bank(){x.fillStyle='#5e554a';x.beginPath();x.moveTo(-200,H+100);x.lineTo(-200,1600);for(let i=0;i<=22;i++)x.lineTo(i*55-100,1585+Math.sin(i*1.7)*14);x.lineTo(W+200,H+100);x.closePath();x.fill();x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-200,1610,W+400,6)}
function S1(lt,t){kb(lt,R(2),1.14,1.0,540,1150,540,1100,()=>{forest(t);riverbed(t,.12+.05*Math.sin(t))});tape('बहती नदी के अंदर…',540,250,70,cl(lt/.25));countTo(1000,' शिवलिंग!',540,430,90,(lt-R(1))/.5)}
function S2(lt,t){const lv=.12+.8*ss((lt-.4)/2.2);forest(t);rainFall(t,160,'rgba(200,220,230,.45)');riverbed(t,lv);tape(lt<R(3)-R(2)?'बारिश में…':'सब पानी के नीचे ग़ायब',540,250,68,cl(lt/.25))}
function S3(lt,t){const T6=R(6)-R(4);kb(lt,R(8)-R(4),1.0,1.1,540,1150,540,1120,()=>{forest(t);riverbed(t,.9-.78*ss(lt/1.6),{nandi:(lt-T6)/.6})});tape(lt<T6?'पानी उतरते ही… बाहर!':'हर शिवलिंग के सामने नंदी',540,250,64,cl(lt/.25))}
function S4(lt,t){if(lt<1.2){x.fillStyle='#14201c';x.fillRect(0,0,W,H);indiaMap(540,880,700,lt/.9,[.30,.72],'सिरसी • कर्नाटक');tape('कर्नाटक',540,250,80,cl(lt/.25))}
  else{const l=lt-1.2;kb(l,3,1.0,1.08,540,1100,560,1060,()=>{forest(t);riverbed(t,.15);putLive(LV.pn,l,t,820,1500,560,1)});tape('सहस्रलिंग',540,250,84,cl(l/.25));lab('शाल्मला नदी',540,420,50,(lt-(R(9)-R(8)))/.35,'#7FE8C8')}}
function S5(lt,t){const kk=1+.05*ss(lt/4);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);forest(t);riverbed(t,.15);x.restore();qmarks(lt,[[540,820,-.1]]);
  tape('ये हज़ार शिवलिंग… आए कहाँ से?',540,250,58,cl(lt/.25));const T14=R(14)-R(10),T15=R(15)-R(10);if(lt>T14-.2)putLive(LV.bq,lt,t,230,1500,620,ss((lt-T14+.2)/.4));if(lt>T15-.2)putLive(LV.k,lt,t,850,1500,600,ss((lt-T15+.2)/.4));
  if(lt>R(13)-R(10))lab('जवाब: एक कथा… और इतिहास',540,420,46,(lt-(R(13)-R(10)))/.35,'#FFD24A')}
function S6(lt,t){kb(lt,R(19)-R(16),1.06,1.0,540,1100,540,1120,()=>{forest(t);riverbed(t,.15);putLive(LV.p,lt,t,560,1500,640,1)})}
function S7(lt,t){x.fillStyle='#10140f';x.fillRect(0,0,W,H);glowAt(540,800,620,'rgba(255,190,110,.35)');x.fillStyle='#2a3a2c';x.fillRect(-100,1330,W+200,700);
  putLive(LV.h,lt,t,300,1500,700,1);putLive(LV.b,lt,t,800,1500,700,1);const T21=R(21)-R(19);const hp=ss((lt-(R(20)-R(19)))/.8);
  if(hp>0){for(let i=0;i<9;i++){const u=cl(hp*1.4-i*.05),px=lerp(420,720,u)+Math.sin(i*2)*20,py=lerp(1000,900,u)+i*8;x.strokeStyle=`rgba(255,215,120,${.8*u})`;x.lineWidth=3;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+14,py-22,px+30,py-6);x.stroke()}}
  const fp=(lt-T21)/.5;if(fp>0){for(let i=0;i<7;i++){const s=ss(fp*2-i*.25);if(s<=0)continue;const px=150+i*130,py=1360;x.save();x.globalAlpha=s;shivling(px,py,.36,.9);x.restore();sparkles(px,py-60,60,t,5)}}
  tape('कहते हैं…',540,250,72,cl(lt/.25));lab('हनुमान जी',300,420,44,(lt-.3)/.35,'#FFD24A');lab('भीम',800,420,44,(lt-.6)/.35,'#7FE8C8')}
function S8(lt,t){const T24=R(24)-R(23),T25=R(25)-R(23),T26=R(26)-R(23);if(lt<T25+1.6){x.fillStyle='#1a1410';x.fillRect(0,0,W,H);glowAt(540,800,600,'rgba(255,190,110,.32)');x.fillStyle='#5a3a24';x.fillRect(-100,1330,W+200,700);
    putLive(LV.k,lt,t,300,1500,700,1);shivling(860,1440,.6,0);putLive(LV.c,lt,t,700,1500,540,1);tape('पर इतिहास कहता है…',540,250,66,cl(lt/.25));
    factCard('1','सत्रहवीं सदी',540,420,(lt-T24)/.35,44);factCard('2','राजा सदाशिवराय',540,530,(lt-T25)/.35,44)}
  else{const l=lt-T25-1.6;kb(l,4,1.0,1.1,540,1150,540,1110,()=>{forest(t);riverbed(t,.22+.04*Math.sin(t*2),{glow:1})});tape('नदी… हर पल अभिषेक करे',540,250,64,cl(l/.25))}}
function S9(lt,t){kb(lt,R(30)-R(28),1.0,1.06,540,1100,540,1080,()=>{forest(t);riverbed(t,.18,{glow:1});putLive(LV.pn,lt,t,820,1500,560,1)});tape('नदी में हज़ार महादेव',540,250,66,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{forest(t);riverbed(t,.18,{glow:1});putLive(LV.pn,9,t,300,1500,580,1);putLive(LV.b,9,t,800,1500,620,1)},{cmt:'हर हर महादेव',c:.4,s:2.0,loop:S1,end:TOTAL+.9-R(30)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'fade',d:.5},{at:R(4),f:S3,tr:'match',d:.5},{at:R(8),f:S4,tr:'whip',d:.4},{at:R(10),f:S5,tr:'leak',d:.5},{at:R(16),f:S6,tr:'push',d:.5},{at:R(19),f:S7,tr:'iris2',d:.6},{at:R(23),f:S8,tr:'dip',d:.5},{at:R(28),f:S9,tr:'whip',d:.4},{at:R(30),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'water',.6);ev(0,'drone',.4);ev(R(1),'hit',.7);ev(R(1)+.2,'bell',.4);ev(R(2)-.3,'whoosh',.4);ev(R(2),'thunder',.4);ev(R(3),'water',.6);ev(R(4)-.3,'whoosh',.4);ev(R(5),'hit',.55);ev(R(7),'bell',.45);ev(R(8)-.2,'whoosh',.4);ev(R(9),'shankh',.4);
  ev(R(10)-.3,'whoosh',.4);ev(R(12),'riser',.6);ev(R(13),'hit',.55);ev(R(16)-.3,'whoosh',.3);ev(R(16),'water',.35);ev(R(19),'drone',.5);ev(R(20)+.4,'sparkle',.5);ev(R(21),'hit',.6);ev(R(23)-.3,'whoosh',.4);ev(R(24),'tick',.4);ev(R(25),'tick',.4);ev(R(26),'water',.5);ev(R(27),'bell',.5);ev(R(28)-.2,'whoosh',.4);outroHumanEv(R(30),{c:.4})}
