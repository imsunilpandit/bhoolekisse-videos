var BIGF=1,CAPY=1420;
// 25 Dehradun stream frog — trend26. PALETTE: wet-rock slate + moss green + headlamp amber, DNA magenta. Signature: the frog is camouflaged as a wet stone until the torch finds it.
TONE={warm:'rgba(255,200,120,.10)',shadow:'rgba(10,30,30,.24)',k:1};CAPC=['#B8F06A','#FFB84A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[17],OUTRO=P[27];
KEYW=['चालीस','मेंढक,','चार','घंटे','दो!','जगह','छिपा','देहरादून','पानी','पचासी','पत्थर','चूसक','डीएनए','धाराओं'];
const SCI=person({female:1,skin:'#b07c52',top:'kurta',topCol:'#3a6a4a',bottom:'pants',botCol:'#3a3a40',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),shoe:'#2a2018',shawl:'#e0a030',prop:PROP.lamp});
const SCI2=person({skin:'#9a6a46',top:'kurta',topCol:'#e8dcc0',bottom:'pants',botCol:'#4a4a3a',hair:RH.short('#14100c'),mous:'#14100c',crown:railCap('#2a4a3a'),shoe:'#2a2018'});
const LV={};
function setup(){LV.s=LIVE(SCI,(lt,t)=>idle({rsh:1.1,rel:-.6,lsh:.2,head:.3,lean:.08},t,1,.6));LV.s2=LIVE(SCI2,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,2,.6));
  LV.sc=LIVE(SCI,(lt,t)=>idle(smoothPose({},POSE.raise,ss((lt-.4)/.6)),t,3,.6));LV.s0=LIVE(SCI2,(lt,t)=>idle({rsh:.3,lsh:.2,head:-.1},t,4,.6))}
// ---- world ----
function forestNight(t,lamp=0){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1a1a');g.addColorStop(1,'#1a2a24');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);pineForest(900,'#0e2220',14,3,1.4);pineForest(1100,'#142a26',12,9,1.2);mist(t,950,.15,'180,220,210')}
function streamBed(t,top=1150,day=0){const g=x.createLinearGradient(0,top,0,H);g.addColorStop(0,day?'#7ab0b0':'#2a4a4a');g.addColorStop(1,day?'#3a6a6a':'#142a2a');x.fillStyle=g;x.fillRect(-300,top,W+600,H);
  for(let i=0;i<22;i++){x.strokeStyle='rgba(220,250,250,'+(day?.5:.25)+')';x.lineWidth=4;const yy=top+30+hash(i)*(H-top),xx=((hash(i+3)*W*1.5-t*500*(1+hash(i)))%(W+400)+W+400)%(W+400)-200;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+90,yy+3);x.stroke()}
  for(let i=0;i<9;i++){const px=hash(i+30)*W,py=top+80+hash(i+31)*600,r=60+hash(i+32)*70;x.fillStyle=shd(day?'#7a7a6a':'#3a4440',(hash(i)-.5)*.3);x.beginPath();x.ellipse(px,py,r,r*.6,0,0,6.28);x.fill();x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.ellipse(px-r*.3,py-r*.25,r*.35,r*.15,0,0,6.28);x.fill();x.fillStyle='rgba(90,140,60,.5)';x.beginPath();x.ellipse(px+r*.2,py-r*.45,r*.4,r*.12,0,0,6.28);x.fill()}}
function rockBig(cx,cy,r){x.fillStyle='#4a5450';x.beginPath();x.ellipse(cx,cy,r,r*.55,0,0,6.28);x.fill();x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.ellipse(cx-r*.3,cy-r*.25,r*.4,r*.14,0,0,6.28);x.fill();x.fillStyle='rgba(80,130,60,.6)';x.beginPath();x.ellipse(cx+r*.3,cy-r*.4,r*.35,r*.1,0,0,6.28);x.fill()}
function frog(cx,cy,s,t,o={}){const br=1+.05*Math.sin(t*5),cam=o.cam||0;x.save();x.translate(cx,cy);x.scale(s*(o.flip?-1:1),s);const body=cam?'#56605a':'#5a6a4a',spot='#2a3428';
  x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,70,170,26,0,0,6.28);x.fill();
  x.fillStyle=shd(body,-.1);x.beginPath();x.ellipse(-110,40,70,36,-.3,0,6.28);x.ellipse(110,40,70,36,.3,0,6.28);x.fill();for(const sx of[-1,1]){x.beginPath();x.ellipse(sx*170,64,44,12,0,0,6.28);x.fill();for(let k=0;k<4;k++){x.beginPath();x.arc(sx*(150+k*14),70,8,0,6.28);x.fill()}}
  const g=x.createRadialGradient(-30,-40,10,0,0,160);g.addColorStop(0,shd(body,.25));g.addColorStop(1,body);x.fillStyle=g;x.beginPath();x.ellipse(0,0,140*br,90,0,0,6.28);x.fill();
  x.fillStyle=spot;for(let i=0;i<10;i++){x.beginPath();x.ellipse(-90+hash(i)*180,-50+hash(i+2)*80,8+hash(i+4)*14,6+hash(i+5)*8,hash(i),0,6.28);x.fill()}
  x.fillStyle=shd(body,.1);x.beginPath();x.ellipse(0,-50,110,60,0,0,6.28);x.fill();x.fillStyle=shd(body,.22);x.beginPath();x.ellipse(0,30,70,22,0,0,Math.PI);x.fill();
  for(const sx of[-1,1]){x.fillStyle=shd(body,.15);x.beginPath();x.arc(sx*60,-96,34,0,6.28);x.fill();x.fillStyle='#c8a030';x.beginPath();x.arc(sx*60,-98,24,0,6.28);x.fill();x.fillStyle='#0a0a0a';x.beginPath();x.ellipse(sx*60,-98,16,9,0,0,6.28);x.fill();x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.arc(sx*60-8,-106,5,0,6.28);x.fill()}
  x.strokeStyle='rgba(20,20,10,.7)';x.lineWidth=4;x.beginPath();x.moveTo(-80,-30);x.quadraticCurveTo(0,-10+(o.smile?14:0),80,-30);x.stroke();
  x.fillStyle=shd(body,-.05);for(const sx of[-1,1]){x.beginPath();x.ellipse(sx*90,60,20,44,sx*.3,0,6.28);x.fill();x.beginPath();x.ellipse(sx*104,98,30,10,0,0,6.28);x.fill()}
  if(cam){x.fillStyle='rgba(74,84,80,'+cam+')';x.beginPath();x.ellipse(0,-10,200,140,0,0,6.28);x.fill()}x.restore()}
function torch(sx,sy,tx,ty,a=1){x.save();x.globalAlpha=a;const g=x.createRadialGradient(tx,ty,10,tx,ty,280);g.addColorStop(0,'rgba(255,230,160,.55)');g.addColorStop(1,'rgba(255,230,160,0)');x.fillStyle=g;x.beginPath();x.moveTo(sx,sy);x.lineTo(tx-260,ty+40);x.lineTo(tx+260,ty-40);x.closePath();x.fill();x.beginPath();x.arc(tx,ty,280,0,6.28);x.fill();x.restore()}
function tadpole(cx,cy,s,t,suck=0){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#4a4a3a';x.beginPath();x.ellipse(0,0,90,60,0,0,6.28);x.fill();x.beginPath();x.moveTo(-80,-10);x.quadraticCurveTo(-200,Math.sin(t*10)*40,-280,Math.sin(t*10+1)*30);x.quadraticCurveTo(-200,20,-80,20);x.fill();
  x.fillStyle='#e8d8a8';x.beginPath();x.arc(40,-20,10,0,6.28);x.fill();x.fillStyle='#111';x.beginPath();x.arc(42,-20,5,0,6.28);x.fill();if(suck){x.save();x.globalAlpha=suck;x.strokeStyle=CAPC[1];x.lineWidth=8;x.beginPath();x.ellipse(0,52,58,18,0,0,6.28);x.stroke();x.fillStyle='rgba(255,184,74,.35)';x.fill();x.restore()}x.restore()}
function dna(cx,cy,h,t,p){if(p<=0)return;x.save();x.globalAlpha=ss(p);for(let i=0;i<24;i++){const y=cy-h/2+i*h/24,a=t*2+i*.5,dx=Math.sin(a)*120;x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=4;x.beginPath();x.moveTo(cx-dx,y);x.lineTo(cx+dx,y);x.stroke();x.fillStyle='#ff4ab8';x.beginPath();x.arc(cx-dx,y,10,0,6.28);x.fill();x.fillStyle='#4ac8ff';x.beginPath();x.arc(cx+dx,y,10,0,6.28);x.fill()}x.restore()}
// ---- scenes ----
function S1(lt,t){const reveal=ss((lt-.8)/1.2);kb(lt,R(3),1.15,1.0,540,1050,540,1000,()=>{forestNight(t);streamBed(t,1150);rockBig(540,1240,330);frog(540,1150,1.6,t,{cam:1-reveal});torch(-100,300,540,1150,reveal)});
  tape(lt<R(1)?'चालीस साल… किसी ने नहीं देखा':'फिर मिल गया!',540,250,60,cl(lt/.25));if(lt<R(1))countTo(40,' साल',540,560,130,lt/1.2,CAPC[0])}
function S2(lt,t){const T=R(6)-R(3);kb(lt,T,1.05,1.0,540,980,540,1000,()=>{forestNight(t);streamBed(t,1300);putLive(LV.s,lt,t,330,1500,620,1);putLive(LV.s2,lt,t,780,1500,600,1);const [hx,hy]=handPos(LV.s,330,1500,620,1);torch(hx,hy,700,1200,.8)});
  countTo(424,' घंटे',540,520,120,lt/1.3,CAPC[1]);if(lt>R(4)-R(3)){lab('हाथ लगे सिर्फ़…',540,660,46,(lt-(R(4)-R(3)))/.35);countTo(2,'!',540,780,120,(lt-(R(5)-R(3)))/.4,CAPC[0])}tape('खोज',540,250,70,cl(lt/.25))}
function S3(lt,t){const T=R(8)-R(6);kb(lt,T,1.0,1.1,540,960,540,960,()=>{x.fillStyle='#14201c';x.fillRect(-300,-300,W+600,H+600);x.globalAlpha=.6;indiaMap(540,960,620,1,[.43,.25],'');x.globalAlpha=1;x.save();x.globalAlpha=ss(lt/.5);x.fillStyle='rgba(0,0,0,.85)';rr(330,520,300,180,20);x.fill();x.font=F(800,60);x.textAlign='center';x.fillStyle='#FF6A5A';x.fillText('???',480,630);x.restore()});
  tape(lt<R(7)-R(6)?'असली जगह…':'जानबूझकर छिपाई गई!',540,250,64,cl(lt/.25))}
function S4(lt,t){const T=R(10)-R(8);if(lt<1.2){x.fillStyle='#14201c';x.fillRect(0,0,W,H);indiaMap(540,900,620,lt/1.0,[.43,.25],'उत्तराखंड');tape('उत्तराखंड',540,250,72,cl(lt/.25));return}
  const l=lt-1.2;kb(l,T,1.15,1.0,540,1000,540,1000,()=>{forestNight(t);streamBed(t,1150,1);rockBig(540,1240,330);frog(540,1150,1.7,t,{smile:1})});tape('देहरादून स्ट्रीम फ्रॉग',540,250,62,cl(l/.25))}
function S5(lt,t){const T=R(14)-R(10);kb(lt,T,1.0,1.15,540,1000,540,1060,()=>{forestNight(t);streamBed(t,1150,1);rockBig(540,1240,330);frog(540,1150,1.7,t,{cam:.3+.3*Math.sin(t*2)})});qmarks(lt,[[200,640,-.1],[880,600,.15]]);
  tape(lt<R(12)-R(10)?'चालीस साल कहाँ था?':'जवाब: तेज़ बहता पानी',540,250,60,cl(lt/.25))}
function S6(lt,t){const T=R(17)-R(14);kb(lt,T,1.08,1.0,540,960,540,1000,()=>{forestNight(t);streamBed(t,1350,1);frog(540,1260,.6,t,{smile:1});putLive(LV.sc,lt,t,280,1500,600,1);putLive(LV.s2,lt,t,820,1500,580,1)});tape('आपका अंदाज़ा?',540,250,70,cl(lt/.25))}
function S7(lt,t){const T=R(19)-R(17),g=ss((lt-(R(18)-R(17)))/.8);kb(lt,T,1.05,1.0,540,980,540,980,()=>{x.fillStyle='#c8b890';x.fillRect(-300,-300,W+600,H+600);x.fillStyle='rgba(120,90,50,.25)';for(let i=0;i<30;i++)x.fillRect(hash(i)*W,hash(i+2)*H,60,3);
    x.save();x.translate(540,980);x.rotate(-.04);x.fillStyle='#f4ecd8';x.fillRect(-340,-420,680,840);x.fillStyle='#2a2a20';x.font=F(800,64);x.textAlign='center';x.fillText('1985',0,-300);x.font=F(700,44);x.fillText('चकराता',0,-220);x.restore();frog(540,1060,1.2*(1-g*.6),t,{cam:g});
    if(g>0){x.save();x.globalAlpha=g;x.strokeStyle='#E23B3B';x.lineWidth=14;x.beginPath();x.moveTo(380,880);x.lineTo(700,1220);x.moveTo(700,880);x.lineTo(380,1220);x.stroke();x.restore()}});
  tape(lt<R(18)-R(17)?'1985: चकराता के पास':'फिर… गायब!',540,250,64,cl(lt/.25))}
function S8(lt,t){const T=R(22)-R(19);kb(lt,T,1.0,1.12,540,1000,560,1080,()=>{forestNight(t);streamBed(t,1150,1);rockBig(560,1240,330);frog(560,1160,1.5,t,{cam:ss((lt-(R(21)-R(19)))/.6)*.85})});
  tape(lt<R(21)-R(19)?'तेज़ पहाड़ी धाराएँ':'रंग… गीले पत्थर जैसा!',540,250,62,cl(lt/.25))}
function S9(lt,t){const T=R(24)-R(22);kb(lt,T,1.12,1.0,540,1000,540,1000,()=>{x.fillStyle='#2a5a5a';x.fillRect(-300,-300,W+600,H+600);for(let i=0;i<26;i++){x.strokeStyle='rgba(220,250,250,.35)';x.lineWidth=5;const yy=hash(i)*H,xx=((hash(i+3)*W*1.5-t*900)%(W+400)+W+400)%(W+400)-200;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+140,yy+3);x.stroke()}
    x.fillStyle='#5a6460';x.beginPath();x.ellipse(540,1460,700,260,0,0,6.28);x.fill();tadpole(600,1080,2.4,t,ss((lt-(R(23)-R(22)))/.5))});
  tape(lt<R(23)-R(22)?'बच्चों के पेट पर चूसक':'तेज़ धार में भी चिपके!',540,250,60,cl(lt/.25))}
function S10(lt,t){const T=R(27)-R(24),sp=R(25)-R(24);kb(lt,T,1.0,1.1,540,960,540,960,()=>{forestNight(t);streamBed(t,1350);putLive(LV.s,lt,t,300,1500,600,1);putLive(LV.s2,lt,t,800,1500,580,1)});dna(540,760,520,t,lt/.5);
  tape(lt<sp?'डीएनए से पक्का':'जगह छिपाई, ताकि कोई पकड़ न ले',540,250,lt<sp?66:52,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{forestNight(t);streamBed(t,1150,1);rockBig(540,1240,330);frog(540,1150,1.5,t,{smile:1});putLive(LV.s0,9,t,150,1500,440,1);putLive(LV.sc,9,t,930,1500,420,1)},{cmt:'वेलकम बैक',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(27)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'whip',d:.4},{at:R(6),f:S3,tr:'push',d:.5},{at:R(8),f:S4,tr:'leak',d:.5},{at:R(10),f:S5,tr:'iris2',d:.6},{at:R(14),f:S6,tr:'match',d:.5},{at:R(17),f:S7,tr:'whip',d:.4},{at:R(19),f:S8,tr:'push',d:.5},{at:R(22),f:S9,tr:'leak',d:.6},{at:R(24),f:S10,tr:'whip',d:.4},{at:R(27),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'water',.5);ev(.1,'hit',.6);ev(1,'click',.5);ev(R(2),'hit',.7);ev(R(3)-.3,'whoosh',.4);ev(R(3)+.2,'tick',.35);ev(R(3)+.6,'tick',.35);ev(R(5),'boom',.55);ev(R(6)-.2,'whoosh',.45);ev(R(7),'stamp',.55);ev(R(8)-.3,'whoosh',.4);ev(R(9),'hit',.6);
  ev(R(10)-.3,'whoosh',.4);ev(R(11),'hit',.5);ev(R(12),'riser',.55);ev(R(13),'water',.5);ev(R(14)-.3,'whoosh',.35);ev(R(17)-.2,'whoosh',.45);ev(R(17),'page',.45);ev(R(18),'hit',.55);ev(R(19)-.3,'whoosh',.4);ev(R(19),'water',.45);ev(R(21),'sparkle',.4);ev(R(22)-.3,'whoosh',.4);ev(R(23),'pop',.5);
  ev(R(24)-.2,'whoosh',.45);ev(R(24),'zap',.45);ev(R(26),'stamp',.5);outroHumanEv(R(27),{c:.5})}
