var BIGF=1,CAPY=1420;
// 10 Amarnath cave — the ice lingam that forms every year from drips through the roof; Amar Katha and the pigeon pair — trend26.
// PALETTE: glacier ice blue + cave slate + saffron of pilgrims' flags + moonlight. Signature: a glowing translucent ice column growing drop by drop.
TONE={warm:'rgba(255,190,130,.08)',shadow:'rgba(20,40,80,.26)',k:1};CAPC=['#8FE3FF','#FFB347'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[16],OUTRO=P[39];
KEYW=['शिवलिंग','हर','ख़ुद','बर्फ़','बूँदों','चाँद','घटता-बढ़ता','कश्मीर','अमरनाथ','मीटर','शिव','पार्वती','अमर','छत','पिघलती','टपकता','ठंडी','जम','स्तंभ।','कबूतरों'];
const SHIV=person({skin:'#7a94b0',top:'bare',bottom:'dhoti',botCol:'#c89a50',border:'#7a4a1a',hair:RH.bun('#1a1410'),hairBack:RH.bunBack('#1a1410'),necklace:'#5a3a2a',armband:'#8a6a4a',tilak:'#f4f0e6',kundal:1,garland:1});
const PARV=person({female:1,skin:'#e0a878',top:'blouse',topCol:'#c8182a',bottom:'saree',botCol:'#d8202a',border:'#f0c020',pallu:'#e8a020',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',crown:tiara('#d4a017'),bangle:'#d4a017'});
const YAT=person({skin:'#b07a50',top:'kurta',topCol:'#e8dcc4',bottom:'pants',botCol:'#5a5a6a',crown:turban('#e87a20'),mous:'#1a1410',shawl:'#8a2a2a',shoe:'#2a2020'});
const YAT2=person({female:1,skin:'#c08a5a',top:'blouse',topCol:'#2a5a8a',bottom:'saree',botCol:'#e8702a',border:'#f0c020',pallu:'#d84a2a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,shawl:'#6a2a6a'});
const LV={};
function setup(){LV.s=LIVE(SHIV,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,1,.4));LV.p=LIVE(PARV,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,2,.5));
  LV.y=LIVE(YAT,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,3,.6));LV.yq=LIVE(YAT,(lt,t)=>idle({rsh:.9,rel:-1.9,head:.18},t,4,.6));LV.yp=LIVE(YAT,(lt,t)=>idle(smoothPose({},{lsh:2.2,lel:.7,rsh:.15,rel:.1,head:-.1},ss((lt-.3)/.5)),t,5,.6));
  LV.w=LIVE(YAT2,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,6,.6));LV.wq=LIVE(YAT2,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,7,.6))}
// ---- world ----
function iceLing(cx,by,s,h,t,glow=.6){if(h<=0)return;x.save();x.translate(cx,by);x.scale(s,s);const H2=420*h,w=70+20*h;if(glow>0)glowAt(0,-H2*.5,160+200*h,'rgba(170,230,255,'+(.45*glow)+')');
  x.fillStyle='rgba(200,230,245,.5)';x.beginPath();x.ellipse(0,0,w+50,22,0,0,6.28);x.fill();
  const g=x.createLinearGradient(-w,0,w,0);g.addColorStop(0,'rgba(170,215,240,.85)');g.addColorStop(.35,'rgba(245,252,255,.97)');g.addColorStop(1,'rgba(120,175,215,.85)');x.fillStyle=g;
  x.beginPath();x.moveTo(-w,0);x.bezierCurveTo(-w-6,-H2*.5,-w*.8,-H2+w*.5,0,-H2);x.bezierCurveTo(w*.8,-H2+w*.5,w+6,-H2*.5,w,0);x.closePath();x.fill();
  x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=3;for(let i=1;i<6;i++){if(i/6>h)break;x.beginPath();x.ellipse(0,-H2*i/6*.95,w*.9,8,0,0,Math.PI);x.stroke()}
  x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.ellipse(-w*.4,-H2*.55,w*.12,H2*.25,0,0,6.28);x.fill();x.restore()}
function cave(t,o={}){const g=x.createRadialGradient(540,900,100,540,900,1100);g.addColorStop(0,'#3a4a5a');g.addColorStop(1,'#0e141c');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);
  for(let i=0;i<22;i++){x.fillStyle=shd('#2a3440',(hash(i)-.5)*.35);x.beginPath();x.ellipse(hash(i+2)*W,hash(i+3)*1200,110,70,hash(i)*2,0,6.28);x.fill()}
  x.fillStyle='#1a222c';x.beginPath();x.moveTo(-300,-300);x.lineTo(W+300,-300);x.lineTo(W+300,520);for(let i=12;i>=0;i--)x.lineTo(i*90,470+Math.sin(i*1.7)*40+hash(i)*40);x.lineTo(-300,520);x.fill();
  x.fillStyle='rgba(200,230,245,.7)';for(let i=0;i<10;i++){const px=60+i*105;x.beginPath();x.moveTo(px-14,500);x.lineTo(px,560+hash(i)*60);x.lineTo(px+14,500);x.fill()}
  x.fillStyle='#c8d8e4';x.fillRect(-300,1380,W+600,800);x.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<8;i++){x.beginPath();x.ellipse(hash(i)*W,1420+hash(i+1)*300,120,14,0,0,6.28);x.fill()}
  if(o.flags)for(let i=0;i<9;i++){x.strokeStyle='rgba(240,140,40,.9)';x.lineWidth=2;x.beginPath();x.moveTo(80+i*115,560);x.lineTo(80+i*115+50,600);x.stroke();x.fillStyle=['#f08a20','#c8182a','#f8d040'][i%3];x.beginPath();x.moveTo(90+i*115,566);x.lineTo(120+i*115,580+Math.sin(t*3+i)*4);x.lineTo(96+i*115,592);x.fill()}}
function drips(cx,top,bot,t,n=3,a=1){x.save();x.globalAlpha=a;for(let i=0;i<n;i++){const u=(t*.9+i/n)%1;const y=top+(bot-top)*u*u;x.fillStyle='rgba(220,245,255,.95)';x.beginPath();x.ellipse(cx+(i-1)*14,y,6,10,0,0,6.28);x.fill()}x.restore()}
function mtSky(t,k=0){skyV(k?['#0a1430','#1a2a5a','#3a4a7a','#6a7aa0']:['#3a7ac0','#8ac0e8','#d8ecf8','#eef4f8'])}
function trishul(cx,by,len,a=1){x.save();x.globalAlpha=a;x.strokeStyle='#c8ccd4';x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(cx,by);x.lineTo(cx,by-len);x.stroke();x.lineWidth=8;x.beginPath();x.moveTo(cx-40,by-len+10);x.quadraticCurveTo(cx-40,by-len-50,cx-30,by-len-80);x.moveTo(cx+40,by-len+10);x.quadraticCurveTo(cx+40,by-len-50,cx+30,by-len-80);x.moveTo(cx-40,by-len+10);x.lineTo(cx+40,by-len+10);x.moveTo(cx,by-len);x.lineTo(cx,by-len-100);x.stroke();
  x.fillStyle='#8a5a2a';x.beginPath();x.ellipse(cx,by-len+60,16,22,0,0,6.28);x.fill();x.restore()}
let _pg=null;function pigeonsC(cx,cy,s,t,glow=0){if(!_pg){_pg=[pigeonArt(200,false),pigeonArt(200,true)]}if(glow>0)glowAt(cx,cy-80*s,200*s,'rgba(255,240,180,'+(.6*glow)+')');const b=Math.sin(t*4)*3;x.drawImage(_pg[0],cx-190*s,cy-160*s+b,200*s,160*s);x.drawImage(_pg[1],cx-10*s,cy-160*s-b,200*s,160*s)}
function ledge(cx,cy,w){x.fillStyle='#3a4450';x.beginPath();x.moveTo(cx-w/2,cy);x.lineTo(cx+w/2,cy);x.lineTo(cx+w/2-30,cy+60);x.lineTo(cx-w/2+40,cy+70);x.fill();x.fillStyle='rgba(255,255,255,.5)';x.fillRect(cx-w/2,cy-4,w,8)}
function moonPh(cx,cy,r,ph,t){x.save();x.fillStyle='rgba(40,50,70,.9)';x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();x.fillStyle='#fffbe6';x.beginPath();x.arc(cx,cy,r,-Math.PI/2,Math.PI/2);const k=Math.cos(ph*Math.PI*2)*r;x.ellipse(cx,cy,Math.abs(k),r,0,Math.PI/2,-Math.PI/2,k>0);x.fill();glowAt(cx,cy,r*2,'rgba(255,250,220,.25)');x.restore()}
function thermo(cx,cy,p){x.save();x.fillStyle='rgba(14,20,30,.75)';rr(cx-50,cy-230,100,300,40);x.fill();x.fillStyle='#e8eef4';rr(cx-14,cy-200,28,220,14);x.fill();x.fillStyle='#3a8ad8';x.beginPath();x.arc(cx,cy+30,30,0,6.28);x.fill();x.fillRect(cx-9,cy-20-150*(1-p),18,60+150*(1-p));x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(3),h=ss((lt-.2)/(R(2)+.4));kb(lt,T,1.12,1.0,620,900,620,960,()=>{cave(t,{flags:1});drips(640,540,1380-420*1.25*h,t,3,1-h*.5);iceLing(640,1390,1.25,Math.max(.05,h),t);putLive(LV.w,lt,t,170,1500,500,1)});
  tape(lt<R(1)?'एक शिवलिंग…':(lt<R(2)?'जो हर साल…':'ख़ुद बनता है!'),540,250,72,cl(lt/.25))}
function S2(lt,t){const T=R(5)-R(3);kb(lt,T,1.0,1.15,540,820,540,720,()=>{cave(t);drips(540,540,1100,t,4);drips(380,540,1250,t+.3,2,.7);drips(720,540,1250,t+.6,2,.7);iceLing(540,1390,1.1,.75,t)});
  lab('छत से टपकती बूँदें',540,700,54,(lt-(R(4)-R(3)))/.35,CAPC[0]);tape(lt<R(4)-R(3)?'वो भी बर्फ़ का!':'बूँद… बूँद…',540,250,72,cl(lt/.25))}
function S3(lt,t){const T=R(8)-R(5),ph=(lt/T)*1.0;const h=.35+.6*Math.abs(Math.cos(ph*Math.PI));kb(lt,T,1.0,1.06,540,960,540,940,()=>{cave(t);iceLing(540,1390,1.15,h,t);putLive(LV.y,lt,t,880,1500,480,1)});
  moonPh(540,420,70,ph*.5+.25,t);lab('मान्यता',200,560,46,(lt-.2)/.3,'#F7EBD3');tape(lt<R(6)-R(5)?'और मान्यता है…':(lt<R(7)-R(5)?'चाँद के साथ…':'घटता-बढ़ता है!'),540,250,72,cl(lt/.25))}
function S4(lt,t){const T=R(11)-R(8),c=R(10)-R(8);
  if(lt<1.7){x.fillStyle='#0a1420';x.fillRect(0,0,W,H);mtSky(t,1);x.fillStyle='rgba(8,14,24,.5)';x.fillRect(0,0,W,H);indiaMap(540,880,660,lt/.9,[.36,.07],'अमरनाथ • कश्मीर');tape('कश्मीर',540,250,78,cl(lt/.25));return}
  const l=lt-1.7;kb(l,T,1.12,1.0,540,900,540,960,()=>{mtSky(t);cloudBank(t,500,'rgba(255,255,255,.35)',5,5);snowPeaks(1150,'#5a6a80','#f4f8fc',4);x.fillStyle='#e8f0f6';x.fillRect(-300,1150,W+600,900);
    x.fillStyle='#2a3440';x.beginPath();x.ellipse(560,1100,170,150,0,Math.PI,0);x.fill();x.fillStyle='#0a0e14';x.beginPath();x.ellipse(560,1100,120,110,0,Math.PI,0);x.fill();
    for(let i=0;i<6;i++){x.fillStyle=['#f08a20','#c8182a','#f8d040'][i%3];x.beginPath();x.moveTo(420+i*56,960);x.lineTo(450+i*56,975);x.lineTo(420+i*56,990);x.fill()}putLive(LV.y,l,t,200,1500,500,1);putLive(LV.w,l,t,880,1500,480,1)});
  countTo(3900,' मीटर',540,480,104,(lt-c)/1.0);tape(lt<c?'अमरनाथ गुफा':'~3,900 मीटर ऊपर',540,250,72,cl(l/.25))}
function S5(lt,t){const T=R(14)-R(11);kb(lt,T,1.08,1.0,540,940,540,980,()=>{cave(t);glowAt(540,900,600,'rgba(150,200,255,.25)');iceLing(540,1360,.7,.9,t,.4);trishul(370,1500,900);putLive(LV.s,lt,t,280,1500,620,1);putLive(LV.p,lt,t,820,1500,560,1)});
  lab('अमर कथा',540,440,64,(lt-(R(13)-R(11)))/.35,CAPC[1]);tape(lt<R(12)-R(11)?'कहते हैं…':'शिव ने पार्वती को…',540,250,70,cl(lt/.25))}
function S6(lt,t){const T=R(16)-R(14);kb(lt,T,1.0,1.1,540,820,540,760,()=>{cave(t);iceLing(820,1300,.8,.9,t);putLive(LV.yq,lt,t,380,1500,700,1)});
  x.save();x.font=F(900,140);x.textAlign='center';x.fillStyle=CAPC[1];x.globalAlpha=ss((lt-.3)/.4);x.fillText('?',830+Math.sin(t*3)*8,640);x.restore();tape(lt<R(15)-R(14)?'पत्थर की गुफा में…':'बर्फ़ का शिवलिंग कैसे?',540,250,68,cl(lt/.25))}
function S7(lt,t){const T=R(21)-R(16),a=R(17)-R(16);kb(lt,T,1.08,1.0,540,900,540,960,()=>{cave(t);iceLing(420,1390,.95,.85,t);drips(420,540,990,t,3);putLive(LV.yp,lt,t,860,1500,520,1)});
  if(lt>a){const p=ss((lt-a)/.5);x.save();x.strokeStyle=CAPC[0];x.lineWidth=8;x.setLineDash([18,12]);x.globalAlpha=p;rr(60,380,960,200,20);x.stroke();x.restore();lab('गुफा की छत',540,640,56,(lt-a)/.35,CAPC[0])}
  tape(lt<a?'जवाब…':(lt<R(18)-R(16)?'गुफा की छत में!':'आपका जवाब? कमेंट करें'),540,250,lt<R(18)-R(16)?72:62,cl(lt/.25))}
function S8(lt,t){const T=R(24)-R(21),b=R(22)-R(21),c=R(23)-R(21);x.fillStyle='#0a1420';x.fillRect(0,0,W,H);
  kb(lt,T,1.0,1.05,540,960,540,960,()=>{mtSky(t);x.fillStyle='#6a5a52';x.beginPath();x.moveTo(-300,1700);x.lineTo(-300,900);x.lineTo(300,520);x.lineTo(540,420);x.lineTo(820,560);x.lineTo(W+300,880);x.lineTo(W+300,1700);x.fill();
    const mt=1-.4*ss(lt/1.5);x.fillStyle='#f4f8fc';x.beginPath();x.moveTo(300-120*mt,520+90*mt);x.lineTo(300,520);x.lineTo(540,420);x.lineTo(820,560);x.lineTo(820+140*mt,560+70*mt);x.quadraticCurveTo(540,560+120*mt,300-120*mt,520+90*mt);x.fill();
    x.fillStyle='#14181e';x.beginPath();x.ellipse(560,1260,330,200,0,Math.PI,0);x.lineTo(890,1460);x.lineTo(230,1460);x.fill();x.fillStyle='#c8d8e4';x.fillRect(200,1440,720,30);
    const p=ss((lt-b+.2)/1.2);x.save();x.strokeStyle='rgba(120,200,255,.95)';x.lineWidth=8;x.setLineDash([16,12]);x.lineDashOffset=-t*40;x.beginPath();x.moveTo(540,560);x.quadraticCurveTo(470,800,560,1060*p+560*(1-p));x.stroke();x.restore();
    if(lt>c-.2){drips(560,1062,1420,t,3);iceLing(560,1440,.42,.8,t,.5)}});
  lab('बर्फ़ पिघलती है',760,470,44,lt/.3,'#F7EBD3');if(lt>b)lab('चट्टान से रिसता पानी',300,820,42,(lt-b)/.3,CAPC[0]);if(lt>c)lab('छत से टपकता',800,1000,42,(lt-c)/.3,CAPC[0]);
  tape(lt<b?'ऊपर बर्फ़ पिघलती है':(lt<c?'पानी रिसता है…':'छत से टपकता है'),540,250,68,cl(lt/.25))}
function S9(lt,t){const T=R(29)-R(24),f=R(25)-R(24),bb=R(26)-R(24),k=R(28)-R(24);const h=lt<bb?.1:.1+.85*ss((lt-bb)/(k-bb+.4));
  kb(lt,T,1.06,1.0,540,900,540,960,()=>{cave(t);x.fillStyle='rgba(120,180,255,.12)';x.fillRect(0,0,W,H);drips(560,540,1390-420*1.1*h,t,3);iceLing(560,1390,1.1,h,t);putLive(LV.w,lt,t,180,1500,460,1)});
  thermo(900,700,ss(lt/1.0));lab('0°C से नीचे',900,840,42,(lt-.4)/.3,CAPC[0]);if(lt>f)factCard('1','बूँद गिरते ही जम जाती',520,440,(lt-f)/.4,42);
  tape(lt<f?'गुफा बेहद ठंडी…':(lt<bb?'बूँद जम जाती है':(lt<k?'बूँद पर बूँद…':'बर्फ़ का स्तंभ!')),540,250,70,cl(lt/.25))}
function S10(lt,t){const T=R(33)-R(29),m=R(30)-R(29),c=R(31)-R(29);const h=lt<m?1:1-.55*ss((lt-m)/1.2);
  if(lt<c+.0){kb(lt,c+.5,1.06,1.0,540,960,540,960,()=>{cave(t,{flags:1});x.fillStyle='rgba(255,210,140,.10)';x.fillRect(0,0,W,H);iceLing(560,1390,1.15,h,t);if(lt>m)for(let i=0;i<5;i++){x.fillStyle='rgba(200,235,255,.8)';x.beginPath();x.arc(500+i*30,1395+((t*80+i*20)%30),5,0,6.28);x.fill()}putLive(LV.y,lt,t,190,1500,460,1);putLive(LV.w,lt,t,900,1500,440,1)});
    lab(lt<m?'गर्मियों में पूरा':'फिर पिघलता',560,440,58,(lt%m)/.3,lt<m?CAPC[1]:CAPC[0]);factCard('2','जुलाई–अगस्त यात्रा',540,560,(lt-.6)/.4,40);tape(lt<m?'गर्मियों में पूरा दिखता':'फिर पिघलता है',540,250,68,cl(lt/.25));return}
  const l=lt-c;kb(l,T-c,1.0,1.06,540,960,540,920,()=>{mtSky(t,1);for(let i=0;i<5;i++)moonPh(160+i*190,720,62,.1+i*.1+l*.05,t);iceLing(540,1390,.9,.4+.5*Math.abs(Math.sin(l*1.3)),t);putLive(LV.w,l,t,190,1500,460,1)});
  tape(l<R(32)-R(31)?'श्रद्धालु इसे…':'चाँद से जोड़ते हैं',540,250,70,cl(l/.25))}
function S11(lt,t){const T=R(37)-R(33),a=R(35)-R(33),im=R(36)-R(33);kb(lt,T,1.08,1.0,540,960,540,1000,()=>{cave(t);glowAt(540,900,600,'rgba(150,200,255,.25)');putLive(LV.s,lt,t,460,1500,540,1);putLive(LV.p,lt,t,880,1500,500,1);
    ledge(220,820,260);pigeonsC(220,824,.62,t,lt>im?ss((lt-im)/.6):0)});
  if(lt>a)lab('कबूतरों का जोड़ा',280,600,42,(lt-a)/.35,CAPC[1]);if(lt>im)lab('अमर!',230,960,62,(lt-im)/.3,CAPC[0]);tape(lt<a?'अमर कथा…':(lt<im?'कबूतरों ने सुन ली!':'और वो अमर हो गए'),540,250,70,cl(lt/.25))}
function S12(lt,t){const T=R(39)-R(37);kb(lt,T,1.0,1.08,540,840,540,780,()=>{cave(t);iceLing(820,1300,.85,1,t);ledge(830,820,260);pigeonsC(830,824,.7,t,.4);putLive(LV.wq,lt,t,360,1500,700,1)});
  tape(lt<R(38)-R(37)?'विज्ञान और आस्था…':'आपको पता था?',540,250,72,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{cave(t);iceLing(540,1390,1.0,1,t);ledge(860,800,240);pigeonsC(860,804,.6,t,.3);putLive(LV.y,9,t,170,1500,450,1);putLive(LV.w,9,t,910,1500,430,1)},{cmt:'हर हर महादेव',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(39)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'push',d:.5},{at:R(5),f:S3,tr:'dip',d:.5},{at:R(8),f:S4,tr:'whip',d:.4},{at:R(11),f:S5,tr:'leak',d:.5},{at:R(14),f:S6,tr:'match',d:.5},{at:R(16),f:S7,tr:'iris2',d:.6},
  {at:R(21),f:S8,tr:'fade',d:.6},{at:R(24),f:S9,tr:'push',d:.5},{at:R(29),f:S10,tr:'whip',d:.4},{at:R(33),f:S11,tr:'leak',d:.5},{at:R(37),f:S12,tr:'iris2',d:.6},{at:R(39),f:OUT,tr:'dip',d:.6}];
function events(){ev(0,'wind',.45);ev(.1,'hit',.55);ev(R(1),'water',.35);ev(R(2),'boom',.55);ev(R(2)+.2,'bell',.45);ev(R(3)-.3,'whoosh',.4);ev(R(3)+.3,'water',.4);ev(R(4),'hit',.55);ev(R(5)-.3,'whoosh',.35);ev(R(6),'sparkle',.45);ev(R(7),'hit',.55);
  ev(R(8)-.2,'whoosh',.4);ev(R(8)+.4,'tick',.4);ev(R(9),'wind',.45);ev(R(10),'hit',.55);ev(R(11)-.3,'whoosh',.35);ev(R(12),'shankh',.5);ev(R(13),'swell',.45);ev(R(14)-.2,'whoosh',.35);ev(R(15),'riser',.5);ev(R(16),'hit',.55);ev(R(17),'water',.4);
  ev(R(21),'drone',.4);ev(R(22),'water',.45);ev(R(23),'tick',.4);ev(R(24)-.3,'whoosh',.35);ev(R(24),'wind',.45);ev(R(25),'hit',.5);ev(R(26),'tick',.35);ev(R(27),'tick',.35);ev(R(28),'boom',.5);ev(R(29)-.2,'whoosh',.4);ev(R(30),'water',.4);ev(R(31),'sparkle',.4);
  ev(R(33)-.3,'whoosh',.35);ev(R(34),'bell',.45);ev(R(35),'flap',.5);ev(R(36),'sparkle',.55);ev(R(36)+.1,'hit',.5);ev(R(37)-.3,'whoosh',.35);ev(R(38),'tick',.35);outroHumanEv(R(39),{c:.5})}
