var BIGF=1,CAPY=1420;
// 01 Tanot Mata, Jaisalmer — trend26. PALETTE: Thar sand gold + night-indigo shelling sky + Mata's chunari red. Signature: dud shells that fall, stick in the sand and DON'T burst; the temple keeps glowing.
TONE={warm:'rgba(255,170,90,.12)',shadow:'rgba(30,25,60,.22)',k:1};CAPC=['#FFC24A','#FF7A6A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[16],OUTRO=P[36];
KEYW=['तीन','हज़ार','गोले','मंदिर','खड़ा','फटे','नहीं!','जवान','जैसलमेर','तनोट','पाकिस्तान','पैंसठ','गोलाबारी','गोलाबारी,','बचा','आस्था','सबूत','चूक','फटे।','चमत्कार','रक्षक।','आरती','वर्दी','जवानों'];
const MATA=person({female:1,skin:'#e2a878',top:'blouse',topCol:'#c0141e',bottom:'saree',botCol:'#d01e24',border:'#f0c030',pallu:'#e8301e',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),crown:mukut('#e8b828','#b0182a'),kundal:1,necklace:'#d4a017',garland:1,bindi:1,bangle:'#e8b828',tilak:'#c0141e'});
const JAW=person({skin:'#9a6a46',top:'kurta',topCol:'#6e6a42',bottom:'pants',botCol:'#5e5a38',crown:railCap('#4a5230'),mous:'#14100c',hair:RH.short('#14100c'),shoe:'#1a1410',prop:PROP.lamp});
const JAW2=person({skin:'#b07c52',top:'kurta',topCol:'#6a6640',bottom:'pants',botCol:'#5a5636',crown:railCap('#465030'),hair:RH.short('#100c0a'),shoe:'#1a1410'});
const BHK=person({female:1,skin:'#9a6a44',top:'blouse',topCol:'#e86a1a',bottom:'saree',botCol:'#c8202a',border:'#f0c020',pallu:'#f08a1a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',bangle:'#f0f0f0'});
const LV={};
function setup(){LV.m=LIVE(MATA,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.2)/.7)),t,1,.35));
  LV.ja=LIVE(JAW,(lt,t)=>idle({rsh:.45+.1*Math.sin(t*3),rel:-1.45+.14*Math.cos(t*3),lsh:.12,lel:.1,head:-.05},t,2,.5));
  LV.jn=LIVE(JAW2,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,3,.5));
  LV.jq=LIVE(JAW2,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,4,.5));
  LV.jp=LIVE(JAW2,(lt,t)=>idle(smoothPose({},{lsh:.6,lel:1.05,rsh:.12,rel:.1},ss((lt-.3)/.5)),t,5,.5));
  LV.js=LIVE(JAW2,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.15,lel:.1,head:.08},t,6,.5));
  LV.b=LIVE(BHK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,7,.6));
  LV.bq=LIVE(BHK,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,8,.6))}
// ---- world ----
function nightDesert(t,fire=0){skyV(['#0a0a24','#1c1a44','#4a2a4a','#b8603a']);for(let i=0;i<50;i++){x.fillStyle='rgba(255,250,230,'+(.3+.35*Math.sin(t*2+i))+')';x.fillRect(hash(i)*W,hash(i+9)*800,3,3)}
  if(fire)glowAt(540,1150,700,'rgba(255,120,50,'+(.25*fire)+')');dunes(1240,0,['#8a6a48','#6e5238','#54402c'])}
function dayDesert(t){skyV(['#5a9ad0','#a8d0e8','#f4e4c0','#f0c890']);glowAt(820,420,320,'rgba(255,245,200,.6)');x.fillStyle='#fff4d0';x.beginPath();x.arc(820,420,56,0,6.28);x.fill();cloudBank(t,380,'rgba(255,255,255,.28)',4,6);dunes(1240,0)}
function duskDesert(t){skyV(['#2a1e48','#7a3a5a','#e0784a','#f8b860']);glowAt(540,1080,640,'rgba(255,150,70,.45)');dunes(1260,0,['#9a6a44','#7a5236','#5a3c28'])}
function flag(cx,top,t,s=1){x.save();x.strokeStyle='#5a3a22';x.lineWidth=5*s;x.beginPath();x.moveTo(cx,top);x.lineTo(cx,top-110*s);x.stroke();x.fillStyle='#e8401e';x.beginPath();x.moveTo(cx,top-110*s);
  for(let i=0;i<=8;i++)x.lineTo(cx+i*11*s,top-110*s+i*5*s+Math.sin(t*6+i*.8)*5*s*(i/8));for(let i=8;i>=0;i--)x.lineTo(cx+i*11*s,top-60*s+Math.sin(t*6+i*.8)*5*s*(i/8));x.closePath();x.fill();x.restore()}
function temple(cx,by,s,t,glow=1){x.save();x.translate(cx,by);x.scale(s,s);
  if(glow)glowAt(0,-200,420,'rgba(255,200,120,'+(.35*glow)+')');
  x.fillStyle='#c9a878';x.fillRect(-300,-40,600,40);x.fillStyle='#b08e60';x.fillRect(-320,-12,640,12);
  const g=x.createLinearGradient(-220,0,220,0);g.addColorStop(0,'#f6ead0');g.addColorStop(1,'#cdb88e');x.fillStyle=g;x.fillRect(-220,-260,440,220);
  x.fillStyle='#e8d6b0';x.fillRect(-240,-280,480,26);for(let i=0;i<5;i++){x.fillStyle='#d8c49c';x.fillRect(-200+i*95,-250,18,210)}
  x.fillStyle='#3a1a10';x.beginPath();x.moveTo(-60,-40);x.lineTo(-60,-160);x.quadraticCurveTo(0,-220,60,-160);x.lineTo(60,-40);x.closePath();x.fill();
  const d=x.createRadialGradient(0,-110,4,0,-110,90);d.addColorStop(0,'rgba(255,220,140,'+(.95*glow)+')');d.addColorStop(1,'rgba(255,120,40,'+(.25*glow)+')');x.fillStyle=d;x.fill();
  // side chhatris
  [-180,180].forEach(sx=>{x.fillStyle='#efe2c4';x.fillRect(sx-36,-330,72,50);x.beginPath();x.ellipse(sx,-330,44,40,0,Math.PI,0);x.fill();x.fillStyle='#d4a017';x.fillRect(sx-3,-385,6,18)});
  // shikhara
  const s2=x.createLinearGradient(-110,0,110,0);s2.addColorStop(0,'#fbf0d8');s2.addColorStop(1,'#c8b088');x.fillStyle=s2;x.beginPath();x.moveTo(-120,-280);x.quadraticCurveTo(-110,-480,0,-560);x.quadraticCurveTo(110,-480,120,-280);x.closePath();x.fill();
  x.strokeStyle='rgba(140,110,70,.45)';x.lineWidth=3;for(let i=1;i<7;i++){const yy=-280-i*40,w=120*(1-Math.pow(i/7.3,2));x.beginPath();x.moveTo(-w,yy);x.lineTo(w,yy);x.stroke()}
  x.fillStyle='#d4a017';x.beginPath();x.ellipse(0,-568,24,14,0,0,6.28);x.fill();x.beginPath();x.ellipse(0,-590,14,16,0,0,6.28);x.fill();flag(0,-600,t,1);x.restore()}
function shell(cx,cy,ang,s=1){x.save();x.translate(cx,cy);x.rotate(ang);x.scale(s,s);const g=x.createLinearGradient(-22,0,22,0);g.addColorStop(0,'#8a8a5a');g.addColorStop(.4,'#5e6040');g.addColorStop(1,'#2e3020');x.fillStyle=g;
  x.beginPath();x.moveTo(-22,50);x.lineTo(-22,-40);x.quadraticCurveTo(-20,-95,0,-118);x.quadraticCurveTo(20,-95,22,-40);x.lineTo(22,50);x.closePath();x.fill();x.fillStyle='#b06a2a';x.fillRect(-23,28,46,10);x.fillStyle='#2a2a1a';x.fillRect(-20,48,40,8);
  x.fillStyle='rgba(255,255,255,.25)';x.fillRect(-14,-40,5,80);x.restore()}
function fallingShell(x0,y0,x1,y1,t0,dur,lt,s=1){const u=(lt-t0)/dur;if(u<0)return;const k=Math.min(1,u);const px=x0+(x1-x0)*k,py=y0+(y1-y0)*k*k;const ang=Math.atan2(x1-x0,-(2*(y1-y0)*k+1e-3))+Math.PI;
  if(u<1){x.save();x.strokeStyle='rgba(255,200,140,.55)';x.lineWidth=5*s;x.beginPath();x.moveTo(px,py);x.lineTo(px-(x1-x0)*.12,py-(y1-y0)*.2);x.stroke();x.restore();shell(px,py,ang,s);return}
  const e=u-1;shell(x1,y1+18*s,(x1>x0?.35:-.35),s);if(e<.8){x.save();x.globalAlpha=1-e/.8;x.fillStyle='#d8b880';for(let i=0;i<7;i++){x.beginPath();x.arc(x1+(hash(i+x0)-.5)*140*s*(.3+e),y1+20*s-e*60*s*hash(i+3),18*s*(1-e*.6),0,6.28);x.fill()}x.restore()}}
function shellsStuck(lt,ground,s=1){[[260,-.3],[420,.25],[690,-.2],[860,.35]].forEach(([px,a],i)=>{shell(px,ground+16*s,a,s*.9)})}
function sanctum(t){x.fillStyle='#4a1a12';x.fillRect(-300,-300,W+600,H+600);const g=x.createRadialGradient(540,700,40,540,800,900);g.addColorStop(0,'rgba(255,170,80,.45)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle='#c9a227';x.lineWidth=26;x.beginPath();x.moveTo(110,1600);x.lineTo(110,520);x.quadraticCurveTo(540,120,970,520);x.lineTo(970,1600);x.stroke();
  for(let i=0;i<14;i++){const a=Math.PI+i/13*Math.PI;x.fillStyle=['#e8401e','#f0c030','#2a7a3a'][i%3];x.beginPath();x.arc(540+Math.cos(a)*470,560+Math.sin(a)*400,12,0,6.28);x.fill()}
  x.fillStyle='#6a2a1a';x.fillRect(-300,1500,W+600,600);for(let i=0;i<2;i++){x.strokeStyle='#d4a017';x.lineWidth=4;const bx=i?880:200;x.beginPath();x.moveTo(bx,120);x.lineTo(bx,330+Math.sin(t*2+i)*4);x.stroke();x.fillStyle='#d4a017';x.beginPath();x.moveTo(bx-28,390);x.quadraticCurveTo(bx,300,bx+28,390);x.closePath();x.fill()}}
function headC(cx,feet,h){const [c2,f2,h2]=bigT(cx,feet,h);return [c2,f2-h2*.78,h2]}
function devi(lt,t,cx,feet,h,a=1){const [hx,hy,h2]=headC(cx,feet,h);x.save();x.globalAlpha=a;glowAt(hx,hy+h2*.15,h2*.55,'rgba(255,190,90,.35)');halo(hx,hy,h2*.17,t);x.restore();putLive(LV.m,lt,t,cx,feet,h,a)}
function yearTo(v0,v,cx,cy,size,p){if(p<=0)return;const n=Math.round(lerp(v0,v,ss(p)));x.save();x.globalAlpha=ss(p*3);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=24;x.fillStyle=CAPC[0];x.fillText(String(n),cx,cy);x.restore()}
function shelf(cx,by,t){x.fillStyle='#5a3a22';x.fillRect(cx-330,by,660,26);x.fillStyle='#3a2416';x.fillRect(cx-310,by+26,20,200);x.fillRect(cx+290,by+26,20,200);
  for(let i=0;i<5;i++)shell(cx-240+i*120,by-52,0,.85);x.fillStyle='rgba(255,255,255,.08)';x.fillRect(cx-340,by-200,680,200)}
// ---- scenes ----
function S1(lt,t){const T=R(2);kb(lt,T,1.12,1.0,540,900,540,960,()=>{nightDesert(t,.6);temple(540,1300,1.05,t,1);
    fallingShell(120,-120,250,1290,-.3,1.1,lt,1);fallingShell(980,-160,830,1300,.3,1.1,lt,1);fallingShell(300,-160,420,1310,1.0,1.0,lt,.9);fallingShell(820,-200,700,1300,1.6,1.0,lt,.9);fallingShell(60,-200,140,1320,2.2,1.0,lt,.8)});
  countTo(3000,' गोले',540,470,120,lt/1.3);tape(lt<R(1)?'3000 गोले बरसे…':'फिर भी मंदिर खड़ा रहा!',540,250,lt<R(1)?74:66,cl(lt/.25))}
function S2(lt,t){const T=R(5)-R(2);kb(lt,T,1.0,1.1,540,1000,560,1040,()=>{nightDesert(t,.3);temple(540,1220,.7,t,1);x.fillStyle='#b8946a';x.fillRect(-300,1220,W+600,800);
    fallingShell(200,-100,330,1300,.0,1.0,lt,1);fallingShell(900,-120,720,1310,.6,1.0,lt,1);putLive(LV.jq,lt,t,880,1500,520,1)});
  if(lt>R(4)-R(2)){chip('फटे ही नहीं!',330,620,64,(lt-(R(4)-R(2)))/.3,'#FF7A6A','#111',-.04)}
  tape(lt<R(3)-R(2)?'कहते हैं…':'आँगन में गिरे…',540,250,72,cl(lt/.25))}
function S3(lt,t){const T=R(8)-R(5);kb(lt,T,1.08,1.0,540,900,540,960,()=>{sanctum(t);devi(lt,t,540,1330,900);diya(250,1480,30,t,1);diya(830,1480,30,t,2);putLive(LV.ja,lt,t,250,1500,560,1);putLive(LV.jn,lt,t,850,1500,540,1)});
  tape(lt<R(7)-R(5)?'उस मंदिर की आरती…':'सीमा के जवान करते हैं!',540,250,64,cl(lt/.25))}
function S4(lt,t){const sw=R(9)-R(8);if(lt<sw){x.fillStyle='#1a1410';x.fillRect(0,0,W,H);dayDesert(t);x.fillStyle='rgba(20,14,10,.6)';x.fillRect(0,0,W,H);indiaMap(540,880,640,lt/1.0,[.17,.33],'जैसलमेर');
tape('राजस्थान • जैसलमेर',540,250,66,cl(lt/.25));return}
  const l=lt-sw,T=R(11)-R(9);kb(l,T,1.0,1.08,540,960,540,920,()=>{dayDesert(t);temple(300,1260,.62,t,.6);devi(l,t,640,1500,640)});
  tape('तनोट माता मंदिर',540,250,74,cl(l/.25));if(lt>R(10)-R(8))lab('पाकिस्तान सीमा के पास',540,400,46,(lt-(R(10)-R(8)))/.35,'#FFC24A')}
function S5(lt,t){const T=R(14)-R(11);kb(lt,T,1.0,1.1,540,980,540,1000,()=>{nightDesert(t,.8);x.save();x.globalAlpha=.9;temple(540,1240,.55,t,.8);x.restore();
    for(let i=0;i<6;i++){const ph=(lt*.7+i/6)%1;x.strokeStyle='rgba(255,210,150,'+(.6*(1-ph))+')';x.lineWidth=4;const sx=hash(i)*W;x.beginPath();x.moveTo(sx,-50+ph*900);x.lineTo(sx+40,40+ph*900);x.stroke()}
    x.fillStyle='#8a7a56';for(let i=0;i<9;i++){x.beginPath();x.ellipse(70+i*48,1330,30,18,0,0,6.28);x.fill()}putLive(LV.js,lt,t,820,1500,520,1)});
  yearTo(1900,1965,540,480,140,lt/1.4);tape(lt<R(12)-R(11)?'1965 की लड़ाई':'भारी गोलाबारी',540,250,72,cl(lt/.25))}
function S6(lt,t){const T=R(16)-R(14);const k=1+.08*ss(lt/T);x.save();x.translate(540,900);x.scale(k,k);x.translate(-540,-900);nightDesert(t,.4);temple(540,1230,.6,t,1);devi(lt,t,330,1500,600);putLive(LV.jq,lt,t,850,1500,520,1);x.restore();
  qmarks(lt,[[860,520,.15]]);tape(lt<R(15)-R(14)?'इतनी गोलाबारी में…':'मंदिर कैसे बचा रहा?',540,250,66,cl(lt/.25))}
function S7(lt,t){const T=R(19)-R(16);x.fillStyle='#120e14';x.fillRect(0,0,W,H);
  x.save();x.beginPath();x.rect(0,0,540,H);x.clip();sanctum(t);x.translate(-270,0);devi(lt,t,540,1500,560);x.restore();
  x.save();x.beginPath();x.rect(540,0,540,H);x.clip();x.fillStyle='#2a2420';x.fillRect(540,0,540,H);glowAt(810,900,500,'rgba(255,220,160,.18)');x.fillStyle='#b8946a';x.fillRect(540,1260,540,800);for(let i=0;i<3;i++)shell(680+i*130,1230,(i-1)*.25,1.1);x.restore();
  x.fillStyle='rgba(255,255,255,.8)';x.fillRect(536,0,8,H);
  factCard('1','आस्था',270,470,(lt-(R(17)-R(16)))/.35,46);factCard('2','सबूत',810,470,(lt-(R(17)-R(16))-.6)/.35,46);tape(lt<R(17)-R(16)?'जवाब…':'दोनों में छिपा है',540,250,70,cl(lt/.25))}
function S8(lt,t){const T=R(22)-R(19);kb(lt,T,1.0,1.08,540,960,540,920,()=>{duskDesert(t);temple(540,1250,.6,t,1);putLive(LV.b,lt,t,230,1500,500,1);devi(lt,t,540,1330,900);putLive(LV.jn,lt,t,860,1500,500,1)});
  tape(lt<R(20)-R(19)?'आपका जवाब?':'सरहद के चमत्कारी किस्से',540,250,lt<R(20)-R(19)?74:62,cl(lt/.25))}
function S9(lt,t){const T=R(26)-R(22);x.fillStyle='#16121e';x.fillRect(0,0,W,H);kb(lt,T,1.0,1.06,540,960,540,960,()=>{nightDesert(t,.3);temple(540,1250,.55,t,1);
    x.save();x.setLineDash([18,14]);x.lineWidth=5;[[80,200,300,1260],[1000,220,860,1270],[200,120,-80,1240],[960,160,1180,1240]].forEach(([a,b,c,d],i)=>{const p=ss((lt-.3-i*.35)/.8);if(p<=0)return;x.strokeStyle=i>1?'rgba(255,200,120,.7)':'rgba(255,140,120,.8)';x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c)/2,b-40,a+(c-a)*p,b+(d-b)*p);x.stroke()});x.setLineDash([]);x.restore();
    if(lt>R(25)-R(22)-.3){shell(300,1278,-.35,.9);shell(860,1282,.3,.9)}});
  factCard('1','निशाना चूक गए',540,470,(lt-(R(24)-R(22)))/.35,42);factCard('2','गिरकर भी नहीं फटे',540,580,(lt-(R(25)-R(22)))/.35,42);tape('कहते हैं… ज़्यादातर गोले',540,250,62,cl(lt/.25))}
function S10(lt,t){const T=R(29)-R(26),sw=R(27)-R(26);kb(lt,T,1.06,1.0,540,960,540,960,()=>{sanctum(t);devi(lt,t,540,1340,1000);diya(540,1500,34,t,3);
    if(lt<sw)putLive(LV.b,lt,t,230,1500,520,1);else putLive(LV.jn,lt-sw,t,230,1500,520,1);putLive(LV.js,lt,t,860,1500,520,1)});
  tape(lt<sw?'माँ का चमत्कार':'जवानों की रक्षक माँ',540,250,70,cl(lt/.25))}
function S11(lt,t){const T=R(33)-R(29),sw=R(31)-R(29);if(lt<sw){kb(lt,sw,1.0,1.08,540,960,540,940,()=>{dayDesert(t);temple(540,1260,.75,t,.5);putLive(LV.jn,lt,t,250,1500,540,1);putLive(LV.js,lt,t,840,1500,540,1)});
    lab('लड़ाई के बाद',540,400,48,lt/.3);tape('BSF ने संभाली देखभाल',540,250,66,cl(lt/.25));return}
  const l=lt-sw;kb(l,T-sw,1.0,1.08,540,980,520,1000,()=>{x.fillStyle='#3a2a20';x.fillRect(-300,-300,W+600,H+600);glowAt(540,700,700,'rgba(255,210,150,.25)');x.fillStyle='#5a4232';x.fillRect(-300,1300,W+600,800);shelf(500,1000,t);putLive(LV.jp,l,t,840,1500,520,1)});
  tape('बिना फटे गोले… आज भी वहीं',540,250,58,cl(l/.25))}
function S12(lt,t){const T=R(36)-R(33);kb(lt,T,1.08,1.0,540,900,540,960,()=>{duskDesert(t);temple(540,1240,.7,t,1);diya(160,1480,26,t,4);diya(920,1480,26,t,5);putLive(LV.ja,lt,t,300,1500,580,1);putLive(LV.ja,lt,t,800,1500,560,1)});
  factCard('☀','सुबह आरती',300,470,(lt-(R(34)-R(33)))/.35,40);factCard('☾','शाम आरती',780,470,(lt-(R(34)-R(33))-.5)/.35,40);tape(lt<R(35)-R(33)?'आज भी यहाँ…':'वर्दी वाले जवान ही!',540,250,66,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{duskDesert(t);temple(540,1240,.62,t,1);devi(9,t,540,1370,760);putLive(LV.ja,9,t,220,1500,500,1);putLive(LV.jn,9,t,870,1500,500,1)},{cmt:'जय तनोट माता',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(36)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(5),f:S3,tr:'leak',d:.5},{at:R(8),f:S4,tr:'push',d:.5},{at:R(11),f:S5,tr:'dip',d:.5},{at:R(14),f:S6,tr:'match',d:.5},{at:R(16),f:S7,tr:'iris2',d:.6},{at:R(19),f:S8,tr:'fade',d:.5},{at:R(22),f:S9,tr:'whip',d:.4},{at:R(26),f:S10,tr:'leak',d:.6},{at:R(29),f:S11,tr:'push',d:.5},{at:R(33),f:S12,tr:'match',d:.5},{at:R(36),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'hit',.55);ev(.05,'whoosh',.4);ev(.6,'whoosh',.35);ev(1.3,'whoosh',.35);ev(R(1),'boom',.5);ev(R(2)-.3,'whoosh',.4);ev(R(2)+.9,'stone',.5);ev(R(4),'hit',.65);
  ev(R(5)-.3,'whoosh',.35);ev(R(5)+.2,'bell',.45);ev(R(7),'shankh',.45);ev(R(8)-.3,'whoosh',.4);ev(R(9),'hit',.5);ev(R(10),'tick',.4);ev(R(11)-.2,'rumble',.45);ev(R(13),'boom',.5);
  ev(R(14)-.3,'whoosh',.35);ev(R(15),'riser',.5);ev(R(16),'hit',.55);ev(R(17),'bell',.4);ev(R(19)-.3,'whoosh',.35);ev(R(22)-.3,'whoosh',.4);ev(R(24),'hit',.5);ev(R(25),'stone',.55);
  ev(R(26)-.3,'whoosh',.35);ev(R(26),'bell',.45);ev(R(28),'swell',.4);ev(R(29)-.3,'whoosh',.4);ev(R(31),'hit',.55);ev(R(33)-.3,'whoosh',.35);ev(R(34),'bell',.45);ev(R(35),'shankh',.4);outroHumanEv(R(36),{c:.5})}
