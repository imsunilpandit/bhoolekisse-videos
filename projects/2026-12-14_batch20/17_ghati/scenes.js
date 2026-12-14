var BIGF=1,CAPY=1420;
// 17 Ghati Subramanya — trend26. PALETTE: sanctum oil-lamp amber + cool silver mirror + laterite red. Signature: everything is seen twice — real and in the mirror (split reflections, top-down line-of-sight diagram).
TONE={warm:'rgba(255,150,70,.12)',shadow:'rgba(20,30,50,.22)',k:1.1};CAPC=['#FFB347','#B8D8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[38];
KEYW=['आईने','सात','नाग','भगवान!','हज़ारों','घाटी','सुब्रमण्य','प्रकट','पीठ','पूरब','पश्चिम','नरसिंह।','नरसिंह','उल्टी','आईना','संतान'];
const DEV=person({skin:'#8a5a3a',top:'bare',bottom:'dhoti',botCol:'#f2ece0',border:'#c89a20',hair:RH.short('#14100c'),tilak:'#f4e3b0',janeu:1,mous:'#14100c'});
const MOM=person({female:1,skin:'#a8744a',top:'blouse',topCol:'#3a5a9a',bottom:'saree',botCol:'#e0702a',border:'#e0b020',pallu:'#e0702a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,necklace:'#d4a017'});
const LV={};
function setup(){LV.d=LIVE(DEV,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.7)),t,1,.5));LV.dp=LIVE(DEV,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.2)/.4)),t,2,.5));
  LV.m=LIVE(MOM,(lt,t)=>idle(smoothPose({},POSE.thali,ss((lt-.2)/.6)),t,3,.5))}
// ---- idols (original, respectful, drawn in code) ----
function nagaIdol(cx,by,s,t,glow=1){x.save();x.translate(cx,by);x.scale(s,s);glowAt(0,-260,320,'rgba(255,190,100,'+(.5*glow)+')');
  x.fillStyle='#2e2c2a';for(let r=0;r<3;r++){x.beginPath();x.ellipse(0,-20-r*55,170-r*30,40,0,0,6.28);x.fill();x.strokeStyle='rgba(200,200,210,.25)';x.lineWidth=3;x.stroke()}
  x.fillStyle='#34322f';x.fillRect(-40,-330,80,190);
  for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.32,hx=Math.cos(a)*150,hy=-360+Math.sin(a)*150+150;x.save();x.translate(hx,hy);x.rotate(a+Math.PI/2);x.fillStyle='#3a3835';x.beginPath();x.ellipse(0,0,46,70,0,0,6.28);x.fill();x.fillStyle='rgba(220,220,230,.35)';x.beginPath();x.ellipse(0,8,22,40,0,0,6.28);x.fill();
    x.fillStyle='#e8d070';x.beginPath();x.arc(-14,-38,5,0,6.28);x.arc(14,-38,5,0,6.28);x.fill();x.restore()}
  x.fillStyle='#f4f0e6';for(let k=0;k<3;k++)x.fillRect(-30,-300+k*14,60,5);x.fillStyle='#c0181a';x.beginPath();x.arc(0,-260,8,0,6.28);x.fill();
  for(let i=0;i<9;i++){x.fillStyle=i%2?'#ffb22c':'#f05a6a';x.beginPath();x.arc(-60+i*15,-150+Math.sin(i/8*Math.PI)*30,8,0,6.28);x.fill()}x.restore()}
function narasimhaIdol(cx,by,s,t,glow=1){x.save();x.translate(cx,by);x.scale(s,s);glowAt(0,-280,300,'rgba(255,170,80,'+(.45*glow)+')');
  x.fillStyle='#3a3230';x.beginPath();x.ellipse(0,-10,160,36,0,0,6.28);x.fill();x.fillStyle='#4a4038';rr(-110,-260,220,250,40);x.fill();
  x.fillStyle='#c8762a';for(let i=0;i<18;i++){const a=i/18*6.28;x.beginPath();x.moveTo(Math.cos(a)*70,-350+Math.sin(a)*70);x.lineTo(Math.cos(a+.17)*120,-350+Math.sin(a+.17)*120);x.lineTo(Math.cos(a+.35)*70,-350+Math.sin(a+.35)*70);x.fill()}
  x.fillStyle='#d8a050';x.beginPath();x.arc(0,-350,76,0,6.28);x.fill();x.fillStyle='#2a1a10';x.beginPath();x.arc(-26,-366,9,0,6.28);x.arc(26,-366,9,0,6.28);x.fill();x.fillStyle='#e8c070';x.beginPath();x.ellipse(0,-330,30,22,0,0,6.28);x.fill();x.fillStyle='#2a1a10';x.beginPath();x.arc(0,-338,8,0,6.28);x.fill();
  x.strokeStyle='#2a1a10';x.lineWidth=4;x.beginPath();x.moveTo(-18,-316);x.quadraticCurveTo(0,-306,18,-316);x.stroke();x.fillStyle='#d4a017';x.beginPath();x.moveTo(-60,-420);x.lineTo(0,-480);x.lineTo(60,-420);x.closePath();x.fill();
  for(let i=0;i<9;i++){x.fillStyle=i%2?'#ffb22c':'#f05a6a';x.beginPath();x.arc(-60+i*15,-230+Math.sin(i/8*Math.PI)*30,8,0,6.28);x.fill()}x.restore()}
function sanctum(t){x.fillStyle='#160e0a';x.fillRect(0,0,W,H);glowAt(540,820,700,'rgba(255,170,80,.28)');x.fillStyle='#3a2416';x.fillRect(-100,1380,W+200,700);x.fillStyle='#5a3a22';x.fillRect(60,380,40,1000);x.fillRect(980,380,40,1000);x.fillStyle='#7a4a22';x.fillRect(40,360,1000,36);diya(160,1370,26,t,1);diya(920,1370,26,t,2)}
function mirror(cx,cy,w,h,inner){x.save();x.fillStyle='#c9a227';x.beginPath();x.ellipse(cx,cy,w/2+18,h/2+18,0,0,6.28);x.fill();x.beginPath();x.ellipse(cx,cy,w/2,h/2,0,0,6.28);x.clip();const g=x.createLinearGradient(cx-w/2,cy-h/2,cx+w/2,cy+h/2);g.addColorStop(0,'#5a6a80');g.addColorStop(1,'#1e2632');x.fillStyle=g;x.fillRect(cx-w/2,cy-h/2,w,h);if(inner)inner();
  x.globalCompositeOperation='screen';x.fillStyle='rgba(200,220,255,.12)';x.beginPath();x.moveTo(cx-w/2,cy-h/2);x.lineTo(cx-w/2+120,cy-h/2);x.lineTo(cx-w/2+20,cy+h/2);x.lineTo(cx-w/2-100,cy+h/2);x.fill();x.restore()}
function laterite(t){skyV(['#3a5a7a','#8aa0b0','#e8c8a0']);ridge(1100,120,4,'#3a5a3a',0,t);x.fillStyle='#9a5a3a';x.fillRect(-200,1300,W+400,800)}
function stoneNagas(t,p,y0=1150,rows=4){for(let r=0;r<rows;r++)for(let i=0;i<11;i++){const k=ss((p*1.6)-(r*11+i)/44);if(k<=0)continue;const px=40+i*100+(r%2)*50,py=y0+r*85,s=.8+r*.16;x.save();x.globalAlpha=k;x.translate(px,py);x.scale(s,s);x.fillStyle=r%2?'#4a4440':'#5a524a';rr(-40,-110,80,110,14);x.fill();x.fillStyle='rgba(220,220,230,.3)';x.beginPath();x.ellipse(0,-70,18,30,0,0,6.28);x.fill();x.fillStyle='#e0b020';x.fillRect(-40,-14,80,6);x.restore()}}
function compass(cx,cy,p,t,mirrorOn){if(p<=0)return;x.save();x.globalAlpha=ss(p);x.fillStyle='rgba(14,12,10,.7)';rr(cx-440,cy-300,880,600,24);x.fill();
  x.strokeStyle='rgba(240,225,195,.6)';x.lineWidth=3;x.strokeRect(cx-140,cy-110,280,220);x.fillStyle='#3a3835';x.beginPath();x.arc(cx+45,cy,58,0,6.28);x.fill();x.fillStyle='#d8a050';x.beginPath();x.arc(cx-45,cy,58,0,6.28);x.fill();
  x.font=F(800,44);x.textAlign='center';x.fillStyle='#F7EBD3';x.fillText('पूरब →',cx+330,cy-200);x.fillText('← पश्चिम',cx-330,cy-200);x.font=F(700,36);x.fillText('नाग रूप',cx+70,cy+150);x.fillText('नरसिंह',cx-70,cy-140);
  x.fillStyle='#FFB347';x.beginPath();x.arc(cx+360,cy,22,0,6.28);x.fill();x.font=F(700,38);x.fillStyle='#FFB347';x.fillText('भक्त',cx+360,cy+70);x.restore();return 1}
// ---- scenes ----
function S1(lt,t){const kk=1.12-.12*ss(lt/R(2));x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);sanctum(t);mirror(720,720,400,600,()=>{narasimhaIdol(720,970,.85,t,.6)});putLive(LV.d,lt,t,330,1500,700,1);x.restore();
  tape(lt<R(1)?'भगवान के दर्शन…':'आईने में!',540,250,72,cl(lt/.25))}
function S2(lt,t){const T3=R(3)-R(2),T4=R(4)-R(2);sanctum(t);const sh=ss((lt-T4)/.8);nagaIdol(540-sh*200,1380,1.2-sh*.3,t,1);if(sh>0){x.save();x.globalAlpha=sh;narasimhaIdol(760,1300,.85,t,1);x.restore()}
  tape(lt<T3?'सामने…':(lt<T4?'सात फन वाले नाग रूप में':'पीठ के पीछे… दूसरे भगवान!'),540,250,60,cl(lt/.25));if(lt>T3&&lt<T4)lab('7 फन',540,420,52,(lt-T3)/.35,'#FFB347')}
function S3(lt,t){kb(lt,R(8)-R(6),1.0,1.1,540,1100,540,1080,()=>{laterite(t);x.fillStyle='#9a5a3a';x.fillRect(-200,1000,W+400,1100);stoneNagas(t,lt/2.5,1110,5)});tape(lt<R(7)-R(6)?'और बाहर…':'हज़ारों पत्थर के नाग!',540,250,68,cl(lt/.25))}
function S4(lt,t){const T9=R(9)-R(8);laterite(t);x.fillStyle='rgba(20,14,10,.45)';x.fillRect(0,0,W,H);indiaMap(540,860,620,lt/1.0,[.38,.79],'घाटी सुब्रमण्य • कर्नाटक');tape('कर्नाटक',540,250,76,cl(lt/.25));if(lt>T9)factCard('↗','बेंगलुरु से ~60 किमी',540,1260,(lt-T9)/.4,40)}
function S5(lt,t){const e=ss(lt/(R(12)-R(10)-.3));laterite(t);x.save();x.beginPath();x.rect(0,0,W,1300);x.clip();nagaIdol(380,1300+(1-e)*500,.8,t,e);narasimhaIdol(720,1300+(1-e)*520,.6,t,e);x.restore();x.fillStyle='#9a5a3a';x.fillRect(-200,1300,W+400,800);dust(540,1300,lt,10);
  tape('कहते हैं…',540,250,68,cl(lt/.25));lab('धरती से अपने आप प्रकट',540,420,46,(lt-(R(11)-R(10)))/.4,'#FFB347')}
function S6(lt,t){const kk=1+.06*ss(lt/4);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);sanctum(t);mirror(700,760,360,560,()=>{narasimhaIdol(700,980,.75,t,.6)});putLive(LV.dp,lt,t,330,1500,700,1);x.restore();
  qmarks(lt,[[700,560,.1]]);tape('आईने में क्यों?',540,250,72,cl(lt/.25));if(lt>R(14)-R(12))lab('जवाब: मूर्ति की पीठ पर…',540,420,46,(lt-(R(14)-R(12)))/.35,'#FFB347')}
function S7(lt,t){kb(lt,R(19)-R(16),1.06,1.0,540,1000,540,1020,()=>{laterite(t);x.fillStyle='#9a5a3a';x.fillRect(-200,1080,W+400,1000);stoneNagas(t,1,1160,2);putLive(LV.d,lt+3,t,540,1500,720,1)})}
function S8(lt,t){const T23=R(23)-R(19),T26=R(26)-R(19),T27=R(27)-R(19);sanctum(t);if(lt<T23){nagaIdol(540,1380,1.1,t,1);lab('पूरब की ओर • सुब्रमण्य (कार्तिकेय)',540,420,40,(lt-.3)/.4,'#FFB347')}
  else if(lt<T26){narasimhaIdol(540,1380,1.0,t,1);lab('पश्चिम की ओर • नरसिंह',540,420,42,(lt-T23)/.4,'#B8D8FF')}
  else{compass(540,860,(lt-T26)/.4,t);if(lt>T27){x.save();x.globalAlpha=ss((lt-T27)/.4);x.strokeStyle='#FFB347';x.setLineDash([14,12]);x.lineWidth=5;x.beginPath();x.moveTo(900,860);x.lineTo(590,860);x.stroke();x.setLineDash([]);x.strokeStyle='#E23B3B';x.lineWidth=10;x.beginPath();x.moveTo(455,780);x.lineTo(535,860);x.moveTo(535,780);x.lineTo(455,860);x.stroke();x.restore()}}
  tape(lt<T26?'मूर्ति के दो रूप':'दिशा उल्टी!',540,250,70,cl(lt/.25))}
function S9(lt,t){const T31=R(31)-R(29);if(lt<T31+.4){sanctum(t);compass(540,860,1,t);x.save();x.globalAlpha=ss(lt/.5);x.fillStyle='#c9d8f0';x.fillRect(360,700,20,320);x.strokeStyle='#FFB347';x.lineWidth=5;x.setLineDash([14,12]);x.beginPath();x.moveTo(900,830);x.lineTo(370,760);x.lineTo(495,860);x.stroke();x.setLineDash([]);x.restore();lab('आईना',370,1080,40,(lt-.2)/.4,'#B8D8FF')}
  else{const l=lt-T31;sanctum(t);nagaIdol(300,1330,.75,t,1);mirror(760,760,340,520,()=>{narasimhaIdol(760,960,.7,t,.7)});putLive(LV.d,l,t,560,1500,620,1);lab('एक नज़र में दोनों!',540,420,48,(l-(R(32)-R(31)))/.4,'#FFB347')}
  tape('गर्भगृह के पीछे आईना',540,250,62,cl(lt/.25))}
function S10(lt,t){kb(lt,R(36)-R(33),1.0,1.1,540,1080,540,1060,()=>{laterite(t);x.fillStyle='#9a5a3a';x.fillRect(-200,1060,W+400,1000);stoneNagas(t,1,1140,3);putLive(LV.m,lt,t,640,1500,700,1)});tape('बाहर के नाग?',540,250,70,cl(lt/.25));lab('संतान की मन्नत',540,420,48,(lt-(R(34)-R(33)))/.4,'#FFB347')}
function S11(lt,t){const kk=1+.05*ss(lt/3);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);sanctum(t);nagaIdol(300,1330,.75,t,1);mirror(760,760,340,520,()=>{narasimhaIdol(760,960,.7,t,.7)});putLive(LV.d,lt+4,t,560,1500,620,1);x.restore();tape('आईने वाला राज़',540,250,70,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{sanctum(t);nagaIdol(300,1330,.75,t,1);mirror(760,760,340,520,()=>{narasimhaIdol(760,960,.7,t,.7)});putLive(LV.d,9,t,560,1500,620,1)},{cmt:'जय सुब्रमण्य',c:.4,s:1.8,loop:S1,end:TOTAL+.9-R(38)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'iris2',d:.5},{at:R(6),f:S3,tr:'whip',d:.4},{at:R(8),f:S4,tr:'match',d:.5},{at:R(10),f:S5,tr:'leak',d:.5},{at:R(12),f:S6,tr:'dip',d:.5},{at:R(16),f:S7,tr:'push',d:.5},{at:R(19),f:S8,tr:'whip',d:.4},{at:R(29),f:S9,tr:'match',d:.5},{at:R(33),f:S10,tr:'push',d:.5},{at:R(36),f:S11,tr:'leak',d:.5},{at:R(38),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'bell',.5);ev(0,'drone',.45);ev(R(1),'hit',.65);ev(R(2)-.2,'whoosh',.4);ev(R(3),'hit',.55);ev(R(4),'boom',.5);ev(R(6)-.2,'whoosh',.4);ev(R(7),'hit',.6);ev(R(8)-.3,'whoosh',.4);ev(R(10)-.3,'whoosh',.35);ev(R(11),'rumble',.5);ev(R(12)-.3,'whoosh',.4);ev(R(13),'riser',.6);ev(R(14),'hit',.55);
  ev(R(16)-.3,'whoosh',.3);ev(R(19)-.2,'whoosh',.4);ev(R(19),'bell',.4);ev(R(23),'hit',.45);ev(R(26),'boom',.45);ev(R(29)-.3,'whoosh',.4);ev(R(30),'sparkle',.5);ev(R(32),'hit',.6);ev(R(33)-.3,'whoosh',.4);ev(R(36)-.3,'whoosh',.35);ev(R(36),'shankh',.4);outroHumanEv(R(38),{c:.4})}
