var BIGF=1,CAPY=1420;
// 28 Bhakra-Nangal free train — trend26. PALETTE: teak-brown wooden coaches + cream/maroon loco + Sutlej turquoise + Shivalik olive; 1948 flashback in sepia. Signature: a torn paper ticket stamped "मुफ़्त".
TONE={warm:'rgba(255,180,110,.10)',shadow:'rgba(30,40,50,.22)',k:1};CAPC=['#FFC23A','#5FD4D0'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[35];
KEYW=['ट्रेन','टिकट','टीटी,','रिज़र्वेशन','मुफ़्त!','लकड़ी','कराची','भाखड़ा-नंगल','मुफ़्त','बाँध','उन्नीस','अड़तालीस','पटरी','बोर्ड','विरासत','सुरंगें,','याद'];
const ELDER=person({skin:'#b07a50',top:'kurta',topCol:'#f0ece0',bottom:'pants',botCol:'#e8e4d8',crown:turban('#2a4a8a'),beard:'#e8e4e0',mous:'#e8e4e0',hair:RH.short('#e8e4e0'),shawl:'#8a6a4a',shoe:'#3a2a1a'});
const BOY=person({skin:'#c8946a',top:'kurta',topCol:'#3a6ab0',bottom:'pants',botCol:'#2a2a3a',hair:RH.short('#14100c'),u:110,shoe:'#1a1410'});
const GIRL=person({female:1,skin:'#c8946a',top:'kurta',topCol:'#e05a6a',bottom:'pants',botCol:'#f0ece0',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),u:108,shoe:'#1a1410'});
const WOMAN=person({female:1,skin:'#b8865e',top:'kurta',topCol:'#d8a020',bottom:'pants',botCol:'#a03050',pallu:'#e8c050',hair:RH.bun('#14100c'),hairBack:RH.bunBack('#14100c'),bindi:1,shoe:'#2a2018'});
const TT=person({skin:'#a07450',top:'kurta',topCol:'#1a1a22',bottom:'pants',botCol:'#1a1a22',crown:railCap('#1a1a22'),mous:'#14100c',hair:RH.short('#14100c'),shoe:'#0a0a0a'});
const WORK=person({skin:'#8a5a38',top:'kurta',topCol:'#c8b89a',bottom:'dhoti',botCol:'#d8ccb0',crown:turban('#e8e0d0'),mous:'#14100c',hair:RH.short('#14100c')});
const LV={};
function setup(){LV.el=LIVE(ELDER,(lt,t)=>idle({rsh:.3,rel:-.6,lsh:.2,head:.05},t,1,.6));LV.elP=LIVE(ELDER,(lt,t)=>idle(smoothPose({},{rsh:.9,rel:-1.0,head:.1},ss((lt-.4)/.5)),t,2,.6));
  LV.boy=LIVE(BOY,(lt,t)=>idle({rsh:2.3+.25*Math.sin(t*6),rel:.3,head:-.1},t,3,.7));LV.girl=LIVE(GIRL,(lt,t)=>idle({lsh:2.2+.25*Math.sin(t*6+1),lel:.3,head:.1},t,4,.7));
  LV.boyS=LIVE(BOY,(lt,t)=>idle({rsh:.2,lsh:.2,head:-.15},t,5,.6));LV.wo=LIVE(WOMAN,(lt,t)=>idle({rsh:.5,rel:-1.4,lsh:.2,head:-.08},t,6,.6));
  LV.tt=LIVE(TT,(lt,t)=>idle({rsh:.6,rel:-1.5,lsh:.2},t,7,.5));
  LV.w=[0,1].map(i=>LIVE(WORK,(lt,t)=>idle({rsh:2.6,rel:-.6,lsh:2.5,lel:-.6,lean:.05,lhip:.12*Math.sin(t*3.5+i),rhip:-.12*Math.sin(t*3.5+i)},t,8+i,.5)))}
// ---- world ----
function hills(t,o={}){skyV(o.dusk?['#2a2a4a','#7a4a5a','#e08a5a','#f8c080']:o.sep?['#6a5a44','#a89070','#d8c098']:['#4a86b8','#9ac0d8','#e8e8d0']);glowAt(820,520,320,o.dusk?'rgba(255,180,100,.5)':'rgba(255,240,200,.4)');cloudBank(t,430,'rgba(255,255,255,.22)',5,5);
  ridge(1000,140,2,o.sep?'#7a6a52':'#6a7a5a',0,t);ridge(1120,100,5,o.sep?'#6a5a44':'#4f6a42',0,t)}
function ground(col='#a09070'){x.fillStyle=col;x.fillRect(-300,1380,W+600,900);x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<9;i++)x.fillRect(-300,1400+i*70,W+600,3)}
function rails(y,t,sp=0){x.fillStyle='#7a7266';x.fillRect(-300,y,W+600,60);for(let i=0;i<22;i++){x.fillStyle='#5a4a3a';x.fillRect(((i*70-t*sp)%1540+1540)%1540-230,y+10,40,40)}x.fillStyle='#c9ccd6';x.fillRect(-300,y+10,W+600,8);x.fillRect(-300,y+38,W+600,8)}
function coach(px,by,w,h,t,o={}){const g=x.createLinearGradient(0,by-h,0,by);g.addColorStop(0,o.sep?'#a07a50':'#9a5a2a');g.addColorStop(1,o.sep?'#6a4a2a':'#5a3216');x.fillStyle=g;x.fillRect(px,by-h,w,h);
  x.strokeStyle='rgba(30,15,5,.45)';x.lineWidth=2;for(let k=1;k<w/22;k++){x.beginPath();x.moveTo(px+k*22,by-h);x.lineTo(px+k*22,by-14);x.stroke()}
  x.fillStyle='#3a2a1a';x.fillRect(px-6,by-h-16,w+12,20);x.fillStyle='#e8d8b0';x.fillRect(px+4,by-h*.45,w-8,6);
  const nw=Math.max(2,Math.round(w/110));for(let k=0;k<nw;k++){const wx=px+20+k*(w-40)/nw;x.fillStyle='#1a1410';x.fillRect(wx,by-h*.85,(w-40)/nw-24,h*.34);if(o.heads){x.fillStyle=['#c8946a','#a8714a','#b8865e'][k%3];x.beginPath();x.arc(wx+30,by-h*.62+Math.sin(t*4+k)*2,18,0,6.28);x.fill();x.fillStyle='#14100c';x.beginPath();x.arc(wx+30,by-h*.66,18,Math.PI,0);x.fill()}}
  x.fillStyle='#1a1a1a';for(const u of[.18,.82]){x.beginPath();x.arc(px+w*u,by+6,16,0,6.28);x.fill()}}
function loco(px,by,s,t){x.save();x.translate(px,by);x.scale(s,s);x.fillStyle='#e8dcc0';x.fillRect(0,-170,300,150);x.fillStyle='#8a1a22';x.fillRect(0,-90,300,30);x.fillStyle='#e8dcc0';x.fillRect(200,-230,100,70);x.fillStyle='#2a3a4a';x.fillRect(215,-220,70,40);
  x.fillStyle='#1a1a1a';for(let k=0;k<3;k++){x.beginPath();x.arc(50+k*100,-6,22,0,6.28);x.fill()}x.fillStyle='rgba(255,240,180,.9)';x.beginPath();x.arc(300,-130,12,0,6.28);x.fill();x.restore()}
function train(t,by,sp,s=1,o={}){const off=o.off??((t*sp)%(2200*s));x.save();x.translate(-off,0);for(let r=0;r<2;r++){const b=r*2200*s;loco(b+60*s,by,s,t);for(let i=0;i<5;i++)coach(b+(380+i*360)*s,by-14*s,330*s,200*s,t,o)}x.restore()}
function dam(cx,by,s,t,o={}){x.save();x.translate(cx,by);x.scale(s,s);const g=x.createLinearGradient(-500,0,500,0);g.addColorStop(0,'#b8b4a8');g.addColorStop(.5,'#d8d4c8');g.addColorStop(1,'#9a968a');x.fillStyle=g;x.beginPath();x.moveTo(-560,0);x.lineTo(-480,-640);x.lineTo(480,-640);x.lineTo(560,0);x.closePath();x.fill();
  x.fillStyle='#8a867a';x.fillRect(-500,-670,1000,34);for(let i=0;i<5;i++){x.fillStyle='rgba(60,60,60,.35)';x.fillRect(-360+i*170,-600,24,560);if(o.water){x.fillStyle='rgba(220,245,250,.75)';x.fillRect(-352+i*170,-420,40+6*Math.sin(t*9+i),420);x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(-332+i*170,0,70,24,0,0,6.28);x.fill()}}
  x.restore()}
function sutlej(t,top){river(t,top,'#5fc4c8','#1a6a7a',5)}
function ticket(cx,cy,p,stamp){if(p<=0)return;const k=back?back(cl(p)):ss(p);x.save();x.translate(cx,cy);x.rotate(.06);x.scale(k,k);x.fillStyle='#f0e4c0';rr(-200,-100,400,200,10);x.fill();x.setLineDash([8,8]);x.strokeStyle='#8a6a3a';x.lineWidth=3;x.beginPath();x.moveTo(110,-100);x.lineTo(110,100);x.stroke();x.setLineDash([]);
  x.font=F(800,44);x.fillStyle='#3a2a1a';x.textAlign='center';x.textBaseline='middle';x.fillText('टिकट',-40,-30);x.font=F(700,30);x.fillText('भाखड़ा – नंगल',-40,30);
  if(stamp>0){const s2=1+1.5*(1-ss(cl(stamp/.3)));x.save();x.rotate(-.25);x.scale(s2,s2);x.globalAlpha=ss(stamp/.2);x.strokeStyle='#E23B3B';x.lineWidth=8;rr(-150,-50,300,100,14);x.stroke();x.font=F(800,60);x.fillStyle='#E23B3B';x.fillText('मुफ़्त',0,4);x.restore()}x.restore()}
function tunnel(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#5a6a4a';x.beginPath();x.moveTo(-500,0);x.quadraticCurveTo(-300,-600,0,-620);x.quadraticCurveTo(300,-600,500,0);x.fill();x.fillStyle='#8a8070';x.beginPath();x.moveTo(-170,0);x.lineTo(-170,-200);x.arc(0,-200,170,Math.PI,0);x.lineTo(170,0);x.fill();x.fillStyle='#0a0a0a';x.beginPath();x.moveTo(-130,0);x.lineTo(-130,-200);x.arc(0,-200,130,Math.PI,0);x.lineTo(130,0);x.fill();x.restore()}
function interior(t){x.fillStyle='#7a4a22';x.fillRect(0,0,W,H);x.strokeStyle='rgba(30,15,5,.35)';x.lineWidth=3;for(let i=0;i<W/40;i++){x.beginPath();x.moveTo(i*40,0);x.lineTo(i*40,1380);x.stroke()}
  for(let k=0;k<3;k++){const wx=60+k*340;x.save();x.beginPath();x.rect(wx,360,300,380);x.clip();hills(t);x.translate(-((t*260)%400),0);for(let i=0;i<6;i++){x.fillStyle='#3a5a2a';x.beginPath();x.arc(i*200,900,60,0,6.28);x.fill()}x.restore();x.strokeStyle='#3a2210';x.lineWidth=16;x.strokeRect(wx,360,300,380)}
  x.fillStyle='#5a3216';x.fillRect(0,1050,W,330);x.fillStyle='#3a2210';x.fillRect(0,1040,W,16);ground('#6a4a2a')}
// ---- scenes ----
function S1(lt,t){hills(t);ground('#8a8a5a');rails(1300,t,0);train(t,1300,420,1.05,{heads:1});x.fillStyle='rgba(0,0,0,.06)';
  tape(lt<R(1)?'भारत की एक ट्रेन…':'टिकट ही नहीं लगता!',540,250,68,cl(lt/.25));ticket(540,620,(lt-R(1))/.4,(lt-R(1)-.5))}
function S2(lt,t){kb(lt,R(5)-R(2),1.0,1.08,540,1000,540,960,()=>{interior(t);putLive(LV.tt,lt,t,300,1500,560,1);putLive(LV.boyS,lt,t,780,1500,420,1)});
  {const p=ss(lt/.4);x.save();x.globalAlpha=p;x.strokeStyle='#E23B3B';x.lineWidth=12;const [cx,f,h]=bigT(300,1500,560);x.beginPath();x.moveTo(cx-120,f-h*.9);x.lineTo(cx+120,f-h*.55);x.moveTo(cx+120,f-h*.9);x.lineTo(cx-120,f-h*.55);x.stroke();x.restore()}
  factCard('1','न टीटी',380,440,lt/.35,46);factCard('2','न रिज़र्वेशन',380,560,(lt-(R(3)-R(2)))/.35,46);if(lt>R(4)-R(2))countTo(78,' साल से मुफ़्त!',700,780,72,(lt-(R(4)-R(2)))/.6,'#FFC23A')}
function S3(lt,t){const T=R(8)-R(5);kb(lt,T,1.4,1.15,600,1000,640,1040,()=>{hills(t,{sep:lt>R(7)-R(5)});ground();rails(1300,t,0);coach(-40,1300,560,320,t);coach(560,1300,560,320,t);putLive(LV.el,lt,t,640,1500,600,1)});
  tape(lt<R(6)-R(5)?'लकड़ी के डिब्बे…':(lt<R(7)-R(5)?'कहते हैं…':'कराची में बने!'),540,250,70,cl(lt/.25));if(lt>R(7)-R(5))lab('बँटवारे से पहले',540,420,48,(lt-(R(7)-R(5)))/.35,'#FFC23A')}
function S4(lt,t){const T=R(9)-R(8);hills(t);x.fillStyle='rgba(20,20,20,.35)';x.fillRect(0,0,W,H);
  if(lt<T+.2){indiaMap(540,860,620,lt/1.0,[.37,.24],'नंगल • पंजाब–हिमाचल');tape('पंजाब–हिमाचल',540,250,72,cl(lt/.25))}
  else{const l=lt-T;hills(t);ground('#8a8a5a');rails(1300,t,0);train(t,1300,260,1.05,{heads:1});tape('भाखड़ा-नंगल ट्रेन',540,250,74,cl(l/.25))}}
function S5(lt,t){kb(lt,R(12)-R(10),1.0,1.08,540,1000,540,960,()=>{hills(t);x.fillStyle='#d8c8a0';x.fillRect(560,760,440,620);x.fillStyle='#5a3216';x.fillRect(640,900,280,200);x.fillStyle='#3a2a1a';x.font=F(800,40);x.textAlign='center';x.fillText('टिकट घर',780,860);
    x.fillStyle='#8a2a22';x.fillRect(660,920,240,160);x.fillStyle='#fff';x.font=F(800,36);x.fillText('बंद',780,1010);ground('#b0a080');putLive(LV.elP,lt,t,330,1500,600,1)});qmarks(lt,[[760,640,-.1]]);
  tape(lt<R(11)-R(10)?'हर ट्रेन में किराया…':'ये मुफ़्त क्यों?',540,250,72,cl(lt/.25))}
function S6(lt,t){kb(lt,R(14)-R(12),1.25,1.0,540,800,540,960,()=>{hills(t);dam(540,1300,1.0,t,{water:1});sutlej(t,1300);x.fillStyle='#8a8a5a';x.fillRect(-300,1560,W+600,400)});
  tape('जवाब…',540,250,74,cl(lt/.25));if(lt>R(13)-R(12))lab('एक बाँध की कहानी',540,420,52,(lt-(R(13)-R(12)))/.35,'#5FD4D0')}
function S7(lt,t){kb(lt,R(19)-R(14),1.0,1.1,540,1000,540,960,()=>{hills(t);ground('#a09070');rails(1240,t,0);train(t,1240,0,1.0,{heads:1,off:200+lt*30});putLive(LV.girl,lt,t,360,1500,530,1);putLive(LV.boy,lt,t,720,1500,540,1)});
  tape(lt<R(15)-R(14)?'सोचिए…':(lt<R(16)-R(14)?'खर्चा कौन देता है?':(lt<R(17)-R(14)?'कमेंट में लिखिए':'सब्सक्राइब दबाइए!')),540,250,66,cl(lt/.25))}
function S8(lt,t){const T=R(22)-R(19);kb(lt,T,1.0,1.1,540,1000,500,960,()=>{hills(t,{sep:1});ground('#9a8460');rails(1260,t,0);train(t,1260,0,.95,{sep:1,off:120+lt*90});
    [0,1].forEach(i=>{putLive(LV.w[i],lt,t,320+i*420,1500,560,1);const [cx,f,h]=bigT(320+i*420,1500,560);x.fillStyle='#d8ccb0';rr(cx-80,f-h*1.06,160,70,10);x.fill();x.fillStyle='#8a7a5a';x.font=F(800,26);x.textAlign='center';x.fillText('सीमेंट',cx,f-h*1.06+44)})});
  x.save();x.fillStyle='rgba(120,90,50,.15)';x.fillRect(0,0,W,H);x.restore();lab('१९४८ • 1948',540,440,90,lt/.5,'#FFC23A');tape(lt<R(20)-R(19)?'भाखड़ा बाँध बन रहा था':(lt<R(21)-R(19)?'मज़दूर और सामान…':'ये पटरी बिछी'),540,250,64,cl(lt/.25))}
function S9(lt,t){const T=R(26)-R(22);kb(lt,T,1.0,1.12,540,960,540,900,()=>{hills(t);dam(540,1120,.75,t,{water:1});sutlej(t,1120);x.fillStyle='#8a8a5a';x.fillRect(-300,1300,W+600,700);rails(1300,t,0);train(t,1300,300,.9,{heads:1})});
  tape(lt<R(23)-R(22)?'बाँध बन गया…':(lt<R(24)-R(22)?'ट्रेन नहीं रुकी':'भारतीय रेल नहीं…'),540,250,68,cl(lt/.25));if(lt>R(25)-R(22))lab('भाखड़ा ब्यास प्रबंधन बोर्ड',540,420,46,(lt-(R(25)-R(22)))/.35,'#5FD4D0')}
function S10(lt,t){const T=R(31)-R(26);kb(lt,T,1.0,1.1,540,1000,540,940,()=>{hills(t);tunnel(780,1300,.8,t);ground('#8a8a5a');rails(1300,t,0);x.save();x.beginPath();x.rect(-300,0,W*.72+300,H);x.clip();train(t,1300,0,.75,{heads:1,off:-200+lt*160});x.restore();
    if(lt>R(30)-R(26)){putLive(LV.wo,lt,t,300,1500,560,1);putLive(LV.boyS,lt,t,600,1500,420,1)}});
  tape(lt<R(27)-R(26)?'कमाई नहीं…':'विरासत देखी',540,250,70,cl(lt/.25));factCard('1','साढ़े तेरह किलोमीटर',380,440,(lt-(R(28)-R(26)))/.35,42);factCard('2','तीन सुरंगें',380,560,(lt-(R(29)-R(26)))/.35,42);factCard('3','रोज़ मुफ़्त सफ़र',380,680,(lt-(R(30)-R(26)))/.35,42)}
function S11(lt,t){kb(lt,R(33)-R(31),1.15,1.0,540,880,540,960,()=>{hills(t,{dusk:1});dam(540,1120,.7,t,{water:1});sutlej(t,1120);x.fillStyle='#6a6a4a';x.fillRect(-300,1300,W+600,700);rails(1300,t,0);train(t,1300,240,.9,{heads:1});putLive(LV.el,lt,t,720,1500,560,1)});
  tape(lt<R(32)-R(31)?'ये ट्रेन…':'बाँध की चलती-फिरती याद',540,250,64,cl(lt/.25))}
function S12(lt,t){kb(lt,R(35)-R(33),1.0,1.1,540,1000,540,940,()=>{interior(t);putLive(LV.girl,lt,t,380,1500,520,1);putLive(LV.el,lt,t,740,1500,600,1)});ticket(540,560,lt/.4,lt-.5);
  tape(lt<R(34)-R(33)?'बिना टिकट वाली ट्रेन…':'पता था?',540,250,70,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{hills(t,{dusk:1});ground('#8a8a5a');rails(1240,t,0);train(t,1240,0,1.0,{heads:1,off:240});putLive(LV.girl,9,t,320,1500,510,1);putLive(LV.el,9,t,600,1500,600,1);putLive(LV.boy,9,t,870,1500,520,1)},{cmt:'भाखड़ा नंगल',c:.5,s:2.1,loop:S1,end:TOTAL+.9-R(35)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(5),f:S3,tr:'push',d:.5},{at:R(8),f:S4,tr:'match',d:.5},{at:R(10),f:S5,tr:'whip',d:.4},{at:R(12),f:S6,tr:'iris2',d:.6},{at:R(14),f:S7,tr:'leak',d:.5},{at:R(19),f:S8,tr:'dip',d:.6},{at:R(22),f:S9,tr:'leak',d:.5},{at:R(26),f:S10,tr:'push',d:.5},{at:R(31),f:S11,tr:'match',d:.5},{at:R(33),f:S12,tr:'whip',d:.4},{at:R(35),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'train',.5);ev(.15,'hit',.6);ev(R(1),'hit',.7);ev(R(1)+.5,'boom',.45);ev(R(2)-.3,'whoosh',.4);ev(R(4),'boom',.5);ev(R(5)-.3,'whoosh',.4);ev(R(7),'hit',.6);ev(R(8)-.3,'whoosh',.4);ev(R(9),'train',.45);ev(R(10)-.3,'whoosh',.4);ev(R(11),'riser',.5);ev(R(12),'hit',.6);ev(R(13),'water',.45);
  ev(R(14)-.3,'whoosh',.35);ev(R(14),'train',.3);ev(R(19)-.3,'whoosh',.4);ev(R(19),'rumble',.4);ev(R(21),'hit',.5);ev(R(22)-.3,'whoosh',.4);ev(R(22),'water',.4);ev(R(24),'train',.4);ev(R(25),'hit',.5);ev(R(26)-.3,'whoosh',.4);ev(R(29),'rumble',.35);ev(R(31)-.3,'whoosh',.4);ev(R(32),'water',.35);ev(R(33)-.2,'whoosh',.4);outroHumanEv(R(35),{c:.5})}
