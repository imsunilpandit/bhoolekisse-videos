var BIGF=1,CAPY=1420;
// 24 Bar-headed goose — trend26. PALETTE: Himalayan night navy + moon silver + oxygen cyan + blood crimson; Indian lake in winter gold. Signature: the bird's two black head-bars; O2 bubbles riding red cells.
TONE={warm:'rgba(200,220,255,.10)',shadow:'rgba(10,20,50,.24)',k:1};CAPC=['#9FE6FF','#FF5A6A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[17],OUTRO=P[28];
KEYW=['हिमालय','रात','आठ','घंटे','छह','मीटर','साँस','गूज़!','खून','लाल','ऑक्सीजन','नलियाँ','शांत','मंगोलिया','झीलों'];
const CLIMB=person({skin:'#c8946a',top:'kurta',topCol:'#d83a2a',bottom:'pants',botCol:'#2a2a3a',hair:RH.short('#14100c'),crown:turban('#2a4a8a'),shoe:'#1a1410',shawl:'#e8c040'});
const WATCH=person({female:1,skin:'#b07c52',top:'kurta',topCol:'#2a6a5a',bottom:'pants',botCol:'#4a3a2a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),shawl:'#c8402a',shoe:'#2a2018'});
const BOY=person({skin:'#9a6a46',top:'kurta',topCol:'#e8b040',bottom:'pants',botCol:'#3a3a40',hair:RH.short('#14100c'),u:110,shoe:'#2a2018'});
const LV={};
function setup(){LV.c=LIVE(CLIMB,(lt,t)=>idle({lean:.22,head:.25,rsh:.15,rel:-.9,lsh:.2,lel:-.6,lkn:.3,rkn:.1,mouth:.6+.4*Math.sin(t*8)},t,1,1.6));
  LV.w=LIVE(WATCH,(lt,t)=>idle(smoothPose({},{rsh:1.2,rel:-2.3,lsh:1.1,lel:-2.2,head:.2},ss((lt-.2)/.5)),t,2,.6));LV.w0=LIVE(WATCH,(lt,t)=>idle({rsh:.3,lsh:.2,head:-.05},t,3,.6));
  LV.k=LIVE(BOY,(lt,t)=>idle(smoothPose({},{rsh:.85,rel:-1.1,head:.1},ss((lt-.4)/.5)),t,4,.6))}
// ---- world ----
function nightHim(t,moon=1){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#050a20');g.addColorStop(1,'#1a2a50');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);
  for(let i=0;i<120;i++){x.fillStyle='rgba(255,255,255,'+(.3+.5*Math.abs(Math.sin(t+i)))+')';x.beginPath();x.arc(hash(i)*(W+400)-200,hash(i+7)*1100,1+hash(i+3)*2,0,6.28);x.fill()}
  if(moon){glowAt(820,360,200,'rgba(220,230,255,.5)');x.fillStyle='#eef2ff';x.beginPath();x.arc(820,360,70,0,6.28);x.fill()}
  snowPeaks(1150,'#2a3a5a','#c8d8f0',3);snowPeaks(1300,'#1a2440','#a8b8d8',8);x.fillStyle='#e8eef8';x.fillRect(-300,1400,W+600,700);x.fillStyle='rgba(150,170,210,.4)';for(let i=0;i<8;i++)x.fillRect(-300,1430+i*70,W+600,4)}
function goose(cx,cy,s,t,o={}){const ph=o.ph||0,fl=o.fly?Math.sin(t*6+ph):0;x.save();x.translate(cx,cy);x.scale(s*(o.flip?-1:1),s);
  if(!o.fly){x.strokeStyle='#f0a020';x.lineWidth=8;x.beginPath();x.moveTo(-20,60);x.lineTo(-24,150);x.moveTo(20,60);x.lineTo(26,150);x.stroke();x.fillStyle='#f0a020';x.beginPath();x.ellipse(-14,152,24,8,0,0,6.28);x.ellipse(36,152,24,8,0,0,6.28);x.fill()}
  if(o.fly){x.save();x.translate(0,-10);x.rotate(-fl*.6-.1);x.fillStyle='#b8bcc4';x.beginPath();x.moveTo(-40,0);x.quadraticCurveTo(-60,-180,-10,-280);x.quadraticCurveTo(40,-160,60,0);x.fill();x.fillStyle='#5a5e66';x.beginPath();x.moveTo(-10,-280);x.quadraticCurveTo(10,-220,30,-200);x.lineTo(-20,-230);x.fill();x.restore()}
  const g=x.createLinearGradient(0,-60,0,70);g.addColorStop(0,'#c8ccd4');g.addColorStop(1,'#8a8e96');x.fillStyle=g;x.beginPath();x.ellipse(0,0,120,62,o.fly?0:-.08,0,6.28);x.fill();
  x.fillStyle='#6a6e76';x.beginPath();x.moveTo(-120,-6);x.lineTo(-170,-20);x.lineTo(-150,14);x.fill();x.strokeStyle='rgba(80,80,90,.5)';x.lineWidth=3;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-90+i*30,-20);x.quadraticCurveTo(-70+i*30,10,-90+i*30,40);x.stroke()}
  const nx=o.fly?190:110,ny=o.fly?-30:-160;x.strokeStyle='#4a4e56';x.lineWidth=34;x.lineCap='round';x.beginPath();x.moveTo(90,-10);x.quadraticCurveTo(o.fly?150:140,o.fly?-30:-70,nx,ny);x.stroke();x.strokeStyle='#f4f4f0';x.lineWidth=8;x.beginPath();x.moveTo(98,-6);x.quadraticCurveTo(o.fly?150:146,o.fly?-24:-66,nx+4,ny+6);x.stroke();
  x.fillStyle='#f6f6f2';x.beginPath();x.ellipse(nx+10,ny-4,40,32,0,0,6.28);x.fill();x.fillStyle='#1a1a1e';x.beginPath();x.ellipse(nx-6,ny-26,30,8,.3,0,6.28);x.fill();x.beginPath();x.ellipse(nx-12,ny-12,26,7,.4,0,6.28);x.fill();
  x.fillStyle='#f0a020';x.beginPath();x.moveTo(nx+40,ny-6);x.lineTo(nx+84,ny+2);x.lineTo(nx+40,ny+12);x.fill();x.fillStyle='#1a1414';x.beginPath();x.arc(nx+20,ny-6,5,0,6.28);x.fill();
  if(o.fly){x.save();x.translate(10,-10);x.rotate(fl*.6+.1);x.scale(1,-1);x.fillStyle='#a8acb4';x.beginPath();x.moveTo(-40,0);x.quadraticCurveTo(-60,-150,-10,-230);x.quadraticCurveTo(40,-130,60,0);x.fill();x.restore()}
  if(o.breath){for(let i=0;i<5;i++){const k=((t*1.2+i/5)%1);x.fillStyle='rgba(159,230,255,'+(.6*(1-k))+')';x.beginPath();x.arc(nx+90+k*80,ny+k*30,6+k*14,0,6.28);x.fill()}}x.restore()}
function vee(cx,cy,s,t,n=7){for(let i=0;i<n;i++){const k=Math.ceil(i/2)*(i%2?1:-1);goose(cx-Math.abs(k)*120*s*3,cy+k*90*s*3,s,t,{fly:1,ph:i*.7})}}
function lake(t,warm=1){skyV(['#6a9ad0','#c8d8e0','#f0e0b8']);glowAt(300,700,300,'rgba(255,230,170,.45)');x.fillStyle='#6a7a5a';x.beginPath();x.moveTo(-200,1080);for(let i=0;i<=12;i++)x.lineTo(i*110-100,1040-hash(i)*80);x.lineTo(W+200,1080);x.fill();
  x.fillStyle='#5a8aa8';x.fillRect(-300,1080,W+600,320);for(let i=0;i<12;i++){x.fillStyle='rgba(255,255,255,.25)';x.fillRect(((i*170+t*25)%(W+300))-150,1100+i*24,110,4)}x.fillStyle='#b8a070';x.fillRect(-300,1400,W+600,700);x.fillStyle='rgba(0,0,0,.1)';for(let i=0;i<6;i++)x.fillRect(-300,1430+i*80,W+600,4)}
function altMeter(v,p){if(p<=0)return;x.save();x.globalAlpha=ss(p*2);x.fillStyle='rgba(10,20,40,.7)';rr(840,420,180,760,30);x.fill();const k=ss(p);x.fillStyle=CAPC[0];rr(870,1150-680*k,120,680*k,20);x.fill();x.font=F(800,40);x.textAlign='center';x.fillStyle='#fff';x.fillText(Math.round(6000*k)+' मी',930,400);x.restore()}
function cell(cx,cy,r,t,o2=0,ph=0){x.save();x.translate(cx+Math.sin(t*1.2+ph)*10,cy+Math.cos(t+ph)*8);x.rotate(t*.3+ph);const g=x.createRadialGradient(0,0,r*.2,0,0,r);g.addColorStop(0,'#a8121e');g.addColorStop(.6,'#e0303a');g.addColorStop(1,'#a01018');x.fillStyle=g;x.beginPath();x.ellipse(0,0,r,r*.9,0,0,6.28);x.fill();
  x.fillStyle='rgba(120,10,20,.6)';x.beginPath();x.ellipse(0,0,r*.45,r*.4,0,0,6.28);x.fill();for(let i=0;i<o2;i++){const a=i/o2*6.28;x.fillStyle='#9FE6FF';x.beginPath();x.arc(Math.cos(a)*r*.75,Math.sin(a)*r*.7,r*.16,0,6.28);x.fill()}x.restore()}
// ---- scenes ----
function S1(lt,t){kb(lt,R(3),1.15,1.0,540,900,540,960,()=>{nightHim(t);vee(820-lt*70,820,.35,t,7);goose(560-lt*40,980,1.2,t,{fly:1})});
  tape(lt<R(2)?'एक पक्षी… रात में':'पूरा हिमालय पार!',540,250,68,cl(lt/.25))}
function S2(lt,t){const T=R(5)-R(3);kb(lt,T,1.0,1.12,540,960,520,940,()=>{nightHim(t,0);goose(520,1020,1.6,t,{fly:1})});countTo(8,' घंटे',540,560,150,lt/1.0,CAPC[0]);if(lt>R(4)-R(3))lab('लगभग बिना रुके!',540,700,50,(lt-(R(4)-R(3)))/.35,'#FFD24A');
  tape('सिर्फ़…',540,250,70,cl(lt/.25))}
function S3(lt,t){const T=R(8)-R(5);kb(lt,T,1.05,1.0,540,980,540,1000,()=>{nightHim(t);putLive(LV.c,lt,t,420,1500,640,1);goose(420+lt*30,640,.6,t,{fly:1,breath:1})});altMeter(6000,lt/1.2);
  tape(lt<R(6)-R(5)?'छह हज़ार मीटर से ऊपर':'इंसान की साँस फूलती है!',540,250,58,cl(lt/.25))}
function S4(lt,t){const T=R(10)-R(8);if(lt<1.2){x.fillStyle='#0a1430';x.fillRect(0,0,W,H);indiaMap(540,900,620,lt/1.0,[.38,.3],'सर्दियों में भारत');tape('सर्दियों में भारत',540,250,66,cl(lt/.25));return}
  const l=lt-1.2;kb(l,T,1.15,1.0,560,1000,540,1000,()=>{lake(t);goose(500,1250,1.35,t,{});goose(860,1240,.6,t,{flip:1,ph:1})});tape('बार हेडेड गूज़',540,250,72,cl(l/.25));if(l>.4){x.save();x.globalAlpha=ss((l-.4)/.4);x.strokeStyle=CAPC[1];x.lineWidth=5;x.beginPath();x.arc(640,1170,90,0,6.28);x.stroke();x.restore();lab('सिर पर दो काली पट्टियाँ',540,560,44,(l-.6)/.4)}}
function S5(lt,t){const T=R(14)-R(10);kb(lt,T,1.0,1.15,540,960,600,900,()=>{nightHim(t);goose(520,960,1.7,t,{fly:1,breath:1})});qmarks(lt,[[200,620,-.1],[900,600,.15]]);
  tape(lt<R(12)-R(10)?'साँस क्यों नहीं फूलती?':'जवाब: इसके खून में!',540,250,62,cl(lt/.25))}
function S6(lt,t){const T=R(17)-R(14);kb(lt,T,1.08,1.0,540,960,540,1000,()=>{lake(t);goose(915,1385,.38,t,{flip:1});goose(985,1410,.34,t,{flip:1,ph:2});putLive(LV.w,lt,t,405,1500,620,1);putLive(LV.k,lt,t,665,1500,440,1)});
  tape('आपका अंदाज़ा?',540,250,70,cl(lt/.25))}
function S7(lt,t){const T=R(20)-R(17);kb(lt,T,1.0,1.08,540,960,540,960,()=>{x.fillStyle='#3a0a10';x.fillRect(-300,-300,W+600,H+600);glowAt(540,960,700,'rgba(255,80,80,.25)');
    for(let i=0;i<6;i++)cell(170+(i%3)*360,560+Math.floor(i/3)*300,120,t,lt>R(18)-R(17)?Math.min(6,Math.floor((lt-(R(18)-R(17)))*4)+1):0,i)});
  x.save();x.globalAlpha=ss((lt-.4)/.4);x.fillStyle='rgba(0,0,0,.55)';rr(140,1010,800,220,30);x.fill();x.restore();cell(330,1150,60,t,2,9);cell(750,1150,60,t,lt>R(19)-R(17)?6:3,11);lab('दूसरे पक्षी',330,1050,34,(lt-.6)/.3);lab('बार हेडेड गूज़',750,1050,34,(lt-.8)/.3,CAPC[0]);
  tape('लाल रक्त कोशिकाएँ',540,250,66,cl(lt/.25))}
function S8(lt,t){const T=R(23)-R(20),sp=R(21)-R(20);kb(lt,T,1.05,1.0,540,960,540,960,()=>{x.fillStyle='#4a1418';x.fillRect(-300,-300,W+600,H+600);const p=Math.min(1,.25+.75*ss(lt/(sp+.5)));x.strokeStyle='#ff4a5a';x.lineCap='round';
    function br(x0,y0,a,l,d){if(d>5)return;const k=Math.min(1,Math.max(0,p*6-d));if(k<=0)return;const x1=x0+Math.cos(a)*l*k,y1=y0+Math.sin(a)*l*k;x.lineWidth=14-d*2;x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();if(k>=1){br(x1,y1,a-.5,l*.7,d+1);br(x1,y1,a+.45,l*.7,d+1)}}
    br(540,1400,-Math.PI/2,280,0);if(lt>sp){const b=1+.12*Math.sin(t*9);x.save();x.translate(540,700);x.scale(b,b);x.fillStyle='rgba(255,150,170,.85)';x.beginPath();x.ellipse(-90,0,80,130,.1,0,6.28);x.ellipse(90,0,80,130,-.1,0,6.28);x.fill();x.restore()}});
  tape(lt<sp?'ज़्यादा बारीक नलियाँ':'तेज़ साँस… बिना चक्कर!',540,250,62,cl(lt/.25))}
function S9(lt,t){const T=R(26)-R(23);const day=lt>R(25)-R(23)-.6;kb(lt,T,1.0,1.1,540,960,540,920,()=>{nightHim(t);vee(700-lt*60,900,.4,t,5);goose(480-lt*30,1080,1.0,t,{fly:1})});
  if(day){x.save();x.globalAlpha=.7;x.strokeStyle='rgba(255,220,180,.8)';x.lineWidth=5;for(let i=0;i<9;i++){const yy=500+i*90,xx=((t*900+i*200)%1500)-300;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+180,yy-6);x.stroke()}x.restore();lab('दिन: तेज़ हवाएँ ✗',540,1240,44,1,'#FF8A7A')}
  tape(lt<R(24)-R(23)?'उड़ता है रात में…':'जब हवा शांत होती है',540,250,62,cl(lt/.25))}
function S10(lt,t){const T=R(28)-R(26);if(lt<T*.5){x.fillStyle='#0a1430';x.fillRect(0,0,W,H);indiaMap(540,1000,560,1,null,'');const p=ss(lt/(T*.45));x.save();x.strokeStyle=CAPC[0];x.lineWidth=8;x.setLineDash([18,12]);x.beginPath();x.moveTo(700,420);x.quadraticCurveTo(520,600,500,620+380*p);x.stroke();x.setLineDash([]);x.restore();lab('मंगोलिया',720,380,44,lt/.3,CAPC[0]);goose(700-200*p,420+560*p,.3,t,{fly:1,flip:1});tape('मंगोलिया → भारत',540,250,64,cl(lt/.25));return}
  const l=lt-T*.5;kb(l,T*.5,1.1,1.0,540,1000,540,1000,()=>{lake(t);goose(420,1260,1.2,t,{});goose(780,1230,.7,t,{flip:1,ph:2});goose(640,900-l*40,.5,t,{fly:1,flip:1})});tape('भारत की झीलों में सर्दियाँ',540,250,58,cl(l/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{lake(t);goose(900,1370,.42,t,{flip:1});goose(990,1400,.38,t,{flip:1,ph:3});putLive(LV.w0,9,t,340,1500,560,1);putLive(LV.k,9,t,640,1500,420,1)},{cmt:'उड़ान',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(28)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'whip',d:.4},{at:R(5),f:S3,tr:'push',d:.5},{at:R(8),f:S4,tr:'leak',d:.5},{at:R(10),f:S5,tr:'iris2',d:.6},{at:R(14),f:S6,tr:'match',d:.5},{at:R(17),f:S7,tr:'whip',d:.4},{at:R(20),f:S8,tr:'push',d:.5},{at:R(23),f:S9,tr:'leak',d:.6},{at:R(26),f:S10,tr:'whip',d:.4},{at:R(28),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'wind',.55);ev(.1,'flap',.6);ev(R(2),'hit',.7);ev(R(3)-.3,'whoosh',.4);for(let i=0;i<4;i++)ev(R(3)+.2+i*.3,'tick',.35);ev(R(4),'hit',.55);ev(R(5)-.2,'whoosh',.45);ev(R(5)+.3,'riser',.5);ev(R(7),'hit',.6);ev(R(8)-.3,'whoosh',.4);ev(R(9),'flap',.5);ev(R(9)+.2,'hit',.5);
  ev(R(10)-.3,'whoosh',.4);ev(R(11),'hit',.55);ev(R(12),'riser',.55);ev(R(13),'boom',.55);ev(R(14)-.3,'whoosh',.35);ev(R(14),'water',.35);ev(R(17)-.2,'whoosh',.45);ev(R(18),'bubble',.5);ev(R(19),'pop',.45);ev(R(20)-.3,'whoosh',.4);ev(R(21),'zap',.4);ev(R(22),'hit',.5);
  ev(R(23)-.3,'whoosh',.4);ev(R(23),'wind',.35);ev(R(25),'wind',.55);ev(R(26)-.2,'whoosh',.45);ev(R(27),'splash',.45);outroHumanEv(R(28),{c:.5})}
