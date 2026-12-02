// Olive Ridley arribada, Rushikulya — recipe "coral-pink dawn beach + magnetic lines": pink-orange dawn sky, layered
// sand + surf paper strips, counter to 6,82,000, egg-laying cut-away, life-loop map, glowing invisible field lines over a
// paper globe, beach "fingerprint" cards, compass-spin + wave transitions. Characters: mother olive ridley, hatchlings,
// grown turtle returning, forest guard + fisherman (generic, Odia coast). All drawn in code. No gore.
const ASSETS=[];SETN='none';
const RAAZ=P[18],OUTRO=P[30];const R=k=>P[k];
KEYW=['रातें','समुद्र','लाखों','कछुए!','छह','लाख','बयासी','अंडे','उसी','पैदा','ओलिव','रिडले','ओडिशा','रुशिकुल्या!','क्यों','अदृश्य','ताक़त','सब्सक्राइब','चुंबकीय','निशान','याद','लौट','नवंबर','सात','महीने,','मछली','नक़्शा,'];
WAVECOLS=['#2a7f8f','#4fb0b8','#9fdcd8','#fde3d0'];
let IMG={};const OL='#7f8f4a',OLD='#5f6f34';
function makeArt(){
  IMG.guard=person({skin:'#8a5a3a',top:'#5f7a4a',topInner:g2=>{g2.fillStyle='#e9e2c4';g2.fillRect(240,300,30,20)},dhoti:'#4a5a3a',sash:'#3a2a22',crown:'pagdi',crownCol:'#5f7a4a',moustache:true,eyes:'open',armL:'down',armR:'up',anklet:false,earrings:false,
    front:g=>{g.save();g.strokeStyle='#7a2e2e';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(210,228,11,.4,2.74);g.stroke();g.restore()},itemR:(g,x,y)=>{paper(g,gg=>{gg.beginPath();gg.rect(x-5,y-20,10,340)},'#8a6a4a',{rim:2})}});
  IMG.fisher=person({skin:'#7a4a2a',top:'#7a4a2a',dhoti:'#2e7f9b',sash:'#f2c14e',crown:'turban',crownCol:'#f4efe4',eyes:'happy',armL:'down',armR:'up',anklet:false,earrings:false,necklace:false,
    itemR:(g,x,y)=>{paper(g,gg=>{gg.beginPath();gg.moveTo(x-60,y+20);gg.lineTo(x+60,y+20);gg.lineTo(x+40,y+120);gg.lineTo(x-40,y+120);gg.closePath()},'#c9a46a',{rim:3,inner:g2=>{g2.strokeStyle='rgba(80,50,20,.4)';g2.lineWidth=3;for(let i=0;i<6;i++){g2.beginPath();g2.moveTo(x-60+i*24,y+20);g2.lineTo(x-40+i*16,y+120);g2.stroke()}}})}});
}
function setup(){makeArt()}
// ---------- drawing ----------
function turtle(cx,cy,s,t,o={}){const d=o.dir||1,ph=t*(o.sp||5)+(o.ph||0);x.save();x.translate(cx,cy);x.scale(s*d,s);
  x.fillStyle='rgba(60,30,20,.25)';x.beginPath();x.ellipse(0,8,120,18,0,0,6.28);x.fill();
  const fl=(fx,fy,rot,len)=>{x.save();x.translate(fx,fy);x.rotate(rot);x.fillStyle='#8a8f6a';x.strokeStyle='#fbf4e4';x.lineWidth=5;x.beginPath();x.ellipse(len/2,0,len/2,16,0,0,6.28);x.fill();x.stroke();x.restore()};
  fl(50,-6,.3+Math.sin(ph)*.35,90);fl(-60,-4,2.8-Math.sin(ph)*.3,60);
  x.fillStyle=OL;x.strokeStyle='#fbf4e4';x.lineWidth=7;x.beginPath();x.moveTo(-110,0);x.quadraticCurveTo(-90,-110,10,-112);x.quadraticCurveTo(100,-108,115,0);x.closePath();x.fill();x.stroke();
  x.strokeStyle=OLD;x.lineWidth=4;x.beginPath();for(let i=-2;i<=2;i++){x.moveTo(i*36,-4);x.lineTo(i*30,-96+Math.abs(i)*14)}x.moveTo(-96,-46);x.quadraticCurveTo(0,-70,100,-46);x.stroke();
  x.fillStyle='#9a9f72';x.strokeStyle='#fbf4e4';x.lineWidth=5;x.beginPath();x.ellipse(140,-22+Math.sin(ph*.5)*3,34,26,0,0,6.28);x.fill();x.stroke();
  x.fillStyle='#14223a';x.beginPath();x.arc(152,-30,5,0,6.28);x.fill();x.strokeStyle='#3a3a2a';x.lineWidth=3;x.beginPath();x.arc(160,-14,8,.2,1.6);x.stroke();
  fl(60,4,.2-Math.sin(ph)*.35,80);x.restore()}
function baby(cx,cy,s,t,i=0,d=1){turtle(cx,cy,s,t,{sp:14,ph:i,dir:d})}
function dawn(){const g=x.createLinearGradient(0,0,0,1050);g.addColorStop(0,'#f6a6a0');g.addColorStop(.55,'#fcd2b4');g.addColorStop(1,'#fde9d8');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='#ffd9a8';x.beginPath();x.arc(780,900,120,0,6.28);x.fill();x.fillStyle='#ffe8c8';x.beginPath();x.arc(780,900,90,0,6.28);x.fill()}
function sea(y,t){[['#9fdcd8',0],['#4fb0b8',60],['#2a7f8f',120]].forEach(([c,dy],i)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,y+dy-200);for(let k=0;k<=30;k++)x.lineTo(k/30*W,y-dy+Math.sin(k*.7+t*(1.4+i*.3)+i)*10);x.lineTo(W,y+dy-200);x.lineTo(W,900);x.lineTo(0,900);x.closePath();x.fill()});
  x.fillStyle='#2a7f8f';x.fillRect(0,900,W,y-140-900>0?y-140-900:0)}
function beach(t,y=1060){x.fillStyle='#2a7f8f';x.fillRect(0,880,W,200);for(let i=0;i<3;i++){x.fillStyle=['#4fb0b8','#9fdcd8','#e9fbf8'][i];x.beginPath();x.moveTo(0,y);for(let k=0;k<=30;k++)x.lineTo(k/30*W,y-60+i*28+Math.sin(k*.6+t*(1.2+i*.4))*12);x.lineTo(W,y+40);x.lineTo(0,y+40);x.fill()}
  x.fillStyle='#e9cfa4';x.fillRect(0,y+20,W,H-y);x.save();x.strokeStyle='rgba(150,110,70,.25)';x.lineWidth=5;for(let i=0;i<8;i++){x.beginPath();x.moveTo(0,y+80+i*i*12+i*30);x.quadraticCurveTo(540,y+60+i*i*12+i*30,W,y+80+i*i*12+i*30);x.stroke()}x.restore();speckC(0,y,W,H-y,500,['#c9a46a','#fbf0dc'],5)}
function fig(im,cx,feet,w,l,o={}){if(l<=0)return;const p=back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet+(o.bob?Math.sin((o.t||0)*o.bob)*5:0));x.scale(p*(o.flip?-1:1),p);x.globalAlpha=cl(l/.1);x.fillStyle='rgba(80,50,30,.25)';x.beginPath();x.ellipse(0,0,w*.42,w*.07,0,0,6.28);x.fill();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=14;x.shadowOffsetY=8;x.drawImage(im,-w/2,-h,w,h);x.restore()}
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03,sh='#7a2e2e'){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle=sh;x.fillText(txt,9,9);x.lineJoin='round';x.strokeStyle=sh;x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
function crowd(t,n,adv=0){for(let r=0;r<5;r++)for(let i=0;i<n;i++){const s=.35+r*.12,yy=1120+r*95+hash(i+r*9)*30,xx=((hash(i*3+r)*1.3*W+(adv+t*12)*(1+r*.2))%(W+300))-150;turtle(xx,yy,s,t,{ph:i+r,dir:hash(i+r*5)>.5?1:-1})}}
function compassT(A,B,p,t){if(p<.5)A();else B();const a=Math.sin(p*3.14);x.save();x.globalAlpha=a;x.translate(540,900);x.rotate(p*12);x.fillStyle='#fff';x.beginPath();x.arc(0,0,260*a,0,6.28);x.fill();x.fillStyle='#E23B3B';x.beginPath();x.moveTo(0,-220*a);x.lineTo(30*a,0);x.lineTo(-30*a,0);x.fill();x.fillStyle='#2a7f8f';x.beginPath();x.moveTo(0,220*a);x.lineTo(30*a,0);x.lineTo(-30*a,0);x.fill();x.restore()}
const TR0=TR;TR=function(k,A,B,p,t){if(k==='compass')return compassT(A,B,p,t);return TR0(k,A,B,p,t)};
// ---------- scenes ----------
function S1(lt,t){dawn();beach(t);crowd(t,7,lt*20);tape('एक तट... लाखों कछुए! 🐢',490,250,66,cl(lt/.25+.6),{seed:3});
  if(lt>R(2)-.1)slam('लाखों!',540,560,120,lt-R(2)+.1,'#fff')}
function nestCut(t,lt){x.fillStyle='#e9cfa4';x.fillRect(0,900,W,H-900);x.fillStyle='#d9b88a';x.beginPath();x.ellipse(540,1180,240,150,0,0,6.28);x.fill();x.fillStyle='#c9a06a';x.beginPath();x.ellipse(540,1220,170,100,0,0,6.28);x.fill();
  for(let i=0;i<Math.min(28,Math.floor(lt*8));i++){x.fillStyle='#fbf8f0';x.strokeStyle='#d9cdb4';x.lineWidth=3;x.beginPath();x.arc(450+(i%7)*30+(Math.floor(i/7)%2)*14,1260-Math.floor(i/7)*24,15,0,6.28);x.fill();x.stroke()}}
function S2(lt,t){const T=k=>R(k)-R(3);const g=x.createLinearGradient(0,0,0,900);g.addColorStop(0,'#fcd2b4');g.addColorStop(1,'#fde9d8');x.fillStyle=g;x.fillRect(0,0,W,900);nestCut(t,lt);turtle(560,1010,1.05,t,{sp:2});
  const n=Math.round(682000*eo(cl((lt-T(4)+.1)/2.4)));chip(n.toLocaleString('en-IN')+'+ कछुए',540,500,70,(lt-T(4)+.1)/.3,'#2a7f8f','#fff',-.02);
  tape('पिछले साल यहाँ...',480,250,66,cl(lt/.25),{seed:5});
  if(lt>T(4)+1.5)chip('🏆 रिकॉर्ड (2025)',760,640,46,(lt-T(4)-1.5)/.3,'#FFD43B','#111',.04);
  if(lt>T(4)+.4)chip('🥚 अंडे',230,1150,46,(lt-T(4)-.4)/.3,'#fff','#111',-.04)}
function ocean(y1=1000){const g=x.createLinearGradient(0,0,0,y1);g.addColorStop(0,'#1f5f6f');g.addColorStop(1,'#4fb0b8');x.fillStyle=g;x.fillRect(0,0,W,H);x.save();x.globalAlpha=.12;x.fillStyle='#fff';for(let i=0;i<5;i++){x.beginPath();x.moveTo(100+i*220,0);x.lineTo(160+i*220,0);x.lineTo(60+i*240,y1);x.lineTo(20+i*240,y1);x.fill()}x.restore()}
function S3(lt,t){const T=k=>R(k)-R(5);ocean(1000);beach(t,1000);const p=cl(lt/1.6);
  // loop path
  x.save();x.strokeStyle='rgba(42,127,143,.7)';x.lineWidth=10;x.setLineDash([22,16]);x.lineDashOffset=-t*40;x.beginPath();x.ellipse(540,640,400,340,0,0,6.28*cl(lt/2.5));x.stroke();x.restore();
  for(let i=0;i<5;i++){const l=lt-i*.15;if(l>0)baby(420-l*40+i*30,Math.max(1060,1300-l*120*(1+i*.1)),.35,t,i,1)}
  const r=cl((lt-T(6)+.2)/1.2);if(r>0){const a=-1.6+r*6.28*.75;turtle(540+Math.cos(a)*400,640+Math.sin(a)*340,.6,t,{dir:Math.cos(a)<0?1:-1})}
  if(lt>T(7)-.1){x.save();x.fillStyle='#E23B3B';x.beginPath();x.arc(420,1320,22,0,6.28);x.fill();x.restore();chip('जन्म वाला तट = वापसी का तट',540,1520,44,(lt-T(7)+.1)/.3,'#E23B3B','#fff',-.02)}
  tape('माना जाता है...',480,200,66,cl(lt/.25),{seed:7,fill:'#fff'})}
function odishaMap(lt){x.fillStyle='#9fdcd8';x.fillRect(0,0,W,H);x.save();x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=3;for(let j=0;j<14;j++){x.beginPath();for(let i=0;i<=20;i++)x.lineTo(i*60,180+j*110+Math.sin(i+j)*8);x.stroke()}x.restore();
  const pts=[[0,300],[700,260],[860,420],[760,620],[600,820],[460,1040],[320,1260],[160,1420],[0,1460]];x.save();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=16;x.fillStyle='#d9c48a';x.strokeStyle='#fbf4e4';x.lineWidth=8;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.stroke();x.fill();x.restore();
  chip('ओडिशा',330,700,52,1,'#fff','#111',0);chip('बंगाल की खाड़ी',800,1100,40,1,'#2a7f8f','#fff',0)}
function pin(px,py,l,label,lx,ly){if(l<=0)return;const p=back(l/.35);x.save();x.translate(px,py);x.scale(p,p);x.fillStyle='#E23B3B';x.beginPath();x.arc(0,-50,26,0,6.28);x.fill();x.beginPath();x.moveTo(-20,-36);x.lineTo(0,0);x.lineTo(20,-36);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(0,-50,10,0,6.28);x.fill();x.restore();chip(label,lx,ly,46,l/.3,'#fff','#111',0)}
function S4(lt,t){const T=k=>R(k)-R(8);odishaMap(lt);turtle(720,1500,.9*back((lt+.1)/.4),t,{dir:-1});
  tape('ओलिव रिडले कछुए',490,250,80,cl(lt/.25+.2),{seed:9});
  pin(330,1250,lt-T(10)+.1,'📍 रुशिकुल्या',540,1180);
  if(lt>T(10)+.4)chip('गंजाम ज़िला',540,1290,40,(lt-T(10)-.4)/.3,'#2a7f8f','#fff',.02)}
function S5(lt,t){const T=k=>R(k)-R(11);dots('#4fb0b8','#f2fbfa');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#4fb0b8');g.addColorStop(1,'#1f5f6f');x.fillStyle=g;x.fillRect(x0,y0,w,h);turtle(x0+w/2,y0+h*.55,1.0,t,{sp:2.5});
    x.save();x.globalAlpha=.6;x.fillStyle='#fff';x.font=F(800,90);x.textAlign='center';x.fillText('🗺️❌',x0+w/2,y0+180);x.restore()},330,880,54,560);
  tape('उसी तट पर ही क्यों? 🤔',480,215,62,cl(lt/.3),{seed:21});qmarks(lt,[[720,470,.2],[960,560,-.25],[975,800,.1]]);
  fig(IMG.guard,850,1250,210,lt-T(12),{bob:2,t});
  if(lt>T(13)-.1)chip('जवाब: एक अदृश्य ताक़त 🧲',480,1290,44,(lt-T(13)+.1)/.3,'#FFD43B','#111',-.02);
  const a=T(15)-.3,b=T(18)+.1;if(lt>a&&lt<b){x.save();x.globalAlpha=cl((b-lt)/.2);subCTA(lt-a,470,1180);x.restore()}
  if(lt>T(15)-.1&&lt<T(16))tape('जवाब कमेंट में ✍️',700,1060,46,cl((lt-T(15)+.1)/.3),{fill:'#fff',seed:23,rot:.03})}
function globe(cx,cy,r,t,glow=1){x.save();const g=x.createRadialGradient(cx-r*.3,cy-r*.3,r*.1,cx,cy,r);g.addColorStop(0,'#7fd0d8');g.addColorStop(1,'#1f5f6f');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();x.clip();
  x.fillStyle='#9fbf6a';[[-.3,-.2,.35,.25],[.25,.1,.3,.4],[-.1,.45,.25,.15]].forEach(([a,b,w,h])=>{x.beginPath();x.ellipse(cx+(a+Math.sin(t*.2)*.05)*r,cy+b*r,w*r,h*r,.3,0,6.28);x.fill()});x.restore();
  x.save();x.strokeStyle='#fbf4e4';x.lineWidth=8;x.beginPath();x.arc(cx,cy,r,0,6.28);x.stroke();x.restore();
  if(glow>0){x.save();x.globalAlpha=glow;x.lineWidth=6;for(let i=1;i<=4;i++){x.strokeStyle=`rgba(255,${200-i*20},90,.85)`;x.setLineDash([16,12]);x.lineDashOffset=-t*30*i;[[-1],[1]].forEach(([d])=>{x.beginPath();x.ellipse(cx+d*r*(.45+i*.32),cy,r*(.45+i*.32),r*(.7+i*.3),0,0,6.28);x.stroke()})}x.restore()}}
function S6(lt,t){const T=k=>R(k)-R(18);x.fillStyle='#14304a';x.fillRect(0,0,W,H);for(let i=0;i<50;i++){x.globalAlpha=.6;x.fillStyle='#fff';x.beginPath();x.arc(hash(i)*W,hash(i+2)*H,2,0,6.28);x.fill()}x.globalAlpha=1;
  const sh=lt>T(20)-.2;if(!sh){globe(540,900,280,t,cl((lt-T(19)+.2)/.6));if(lt>T(19)-.1)slam('चुंबकीय क्षेत्र 🧲',540,320,90,lt-T(19)+.1,'#ffd36b',-.03,'#3a2a10')}
  else{const l=lt-T(20)+.2;['#E23B3B','#2a7f8f','#e8742a'].forEach((c,i)=>{const p=back((l-i*.25)/.35);if(p<=0)return;x.save();x.translate(220+i*320,900);x.scale(p,p);x.fillStyle='#fff';rr(-140,-220,280,440,24);x.fill();x.fillStyle='#e9cfa4';x.fillRect(-120,40,240,160);x.fillStyle='#4fb0b8';x.fillRect(-120,-30,240,70);
      x.strokeStyle=c;x.lineWidth=7;for(let k=0;k<5;k++){x.beginPath();x.moveTo(-110,-180+k*26);for(let j=0;j<=10;j++)x.lineTo(-110+j*22,-180+k*26+Math.sin(j*(1+i*.7)+k)*10);x.stroke()}x.fillStyle='#111';x.font=F(800,40);x.textAlign='center';x.fillText('तट '+'ABC'[i],0,140);x.restore()});
    tape('हर तट का अलग निशान',490,320,64,cl(l/.3),{seed:31});chip('🧲 जैसे उँगली के निशान',490,1290,46,(lt-T(21))/.3,'#ffd36b','#111',.02)}
  tape('राज़ है...',300,180,0,0)}
function S7(lt,t){const T=k=>R(k)-R(22);ocean(1500);x.fillStyle='#e9cfa4';x.fillRect(0,1480,W,H-1480);globe(540,960,320,t,.6);
  const p=cl(lt/1.2);baby(300,1500,.55,t,0,1);if(p>0){x.save();x.globalAlpha=p;x.fillStyle='#fff';x.beginPath();x.ellipse(330,1240,140,90,0,0,6.28);x.fill();x.beginPath();x.arc(300,1350,18,0,6.28);x.fill();x.beginPath();x.arc(290,1400,10,0,6.28);x.fill();
    x.strokeStyle='#E23B3B';x.lineWidth=6;for(let k=0;k<3;k++){x.beginPath();x.moveTo(230,1210+k*24);for(let j=0;j<=8;j++)x.lineTo(230+j*25,1210+k*24+Math.sin(j+k)*8);x.stroke()}x.restore()}
  if(lt>T(24)-.1){const r=cl((lt-T(24)+.1)/2.2);const a=-.6-r*4.4;turtle(540+Math.cos(a)*420,960+Math.sin(a)*400,.55,t,{dir:Math.sin(a)>0?-1:1});chip('बड़े होकर ↩️ वापस',760,620,46,(lt-T(24)+.1)/.3,'#e8742a','#fff',.03)}
  tape('वैज्ञानिकों का मानना है',490,250,62,cl(lt/.25),{seed:41,fill:'#fff'});
  if(lt>T(23))chip('📌 निशान याद!',300,1060,44,(lt-T(23))/.3,'#E23B3B','#fff',-.03)}
function S8(lt,t){const T=k=>R(k)-R(26);dawn();beach(t);
  x.save();const sp=back((lt-.2)/.4);x.translate(540,1000);x.scale(sp,sp);x.fillStyle='#8a6a4a';x.fillRect(-10,0,20,260);x.fillStyle='#fff';rr(-230,-150,460,170,20);x.fill();x.strokeStyle='#E23B3B';x.lineWidth=10;x.strokeRect(-222,-142,444,154);
  x.fillStyle='#111';x.font=F(800,50);x.textAlign='center';x.fillText('🎣🚫 मछली पकड़ना मना',0,-80);x.font=F(800,40);x.fillStyle='#E23B3B';x.fillText('नवंबर – मई',0,-24);x.restore();
  fig(IMG.guard,250,1330,250,lt+.1,{bob:2,t});fig(IMG.fisher,830,1330,240,lt-T(27),{});for(let i=0;i<4;i++)baby(380+i*110,1460,.3,t,i,1);
  tape('इसीलिए हर साल...',480,250,66,cl(lt/.25),{seed:51});
  if(lt>T(28)-.1)slam('7 महीने!',540,600,110,lt-T(28)+.1,'#fff');
  if(lt>T(27)-.1)chip('📍 तट के पास',780,420,44,(lt-T(27)+.1)/.3,'#2a7f8f','#fff',.03)}
const OAT=P[30]-.1,OC={c:P[32]-OAT,n:P[33]-OAT,s:P[34]-OAT-.6,e:99,cmt:'कछुआ 🐢',t1:'धरती का छिपा नक़्शा पता था?',f1:'#fde3d0',t2:'नन्हे मुसाफ़िर 🔒',f2:'#9fdcd8',ch:''};
function S9(lt,t){outroCTA(lt,t,f=>{dawn();beach(t);turtle(520,1650,.9,t,{sp:2});for(let i=0;i<5;i++)baby(140+i*90+((lt*30)%60),1760,.3,t,i,1);fig(IMG.guard,880,1770,220,lt-.2,{})},OC)}
const SCN=[{at:0,f:S1},{at:P[3]-.1,f:S2,tr:'wave',d:.5},{at:P[5]-.1,f:S3,tr:'compass',d:.45},{at:P[8]-.1,f:S4,tr:'wave',d:.5},{at:P[11]-.1,f:S5,tr:'slide',d:.45},
  {at:P[18]-.1,f:S6,tr:'compass',d:.45},{at:P[22]-.1,f:S7,tr:'iris',d:.5},{at:P[26]-.1,f:S8,tr:'wave',d:.5},{at:P[30]-.1,f:S9,tr:'compass',d:.5}];
function events(){
  ev(.02,'boom',.25);ev(.05,'tape');ev(.1,'wave',.5);ev(R(2),'stamp',.6);
  ev(R(3)-.4,'wave',.4);ev(R(3),'tape');for(let i=0;i<10;i++)ev(R(4)+i*.22,'tick',.35);ev(R(4)+1.5,'stamp',.5);ev(R(4)+.4,'pop');
  ev(R(5)-.3,'whoosh',.4);ev(R(5),'tape');for(let i=0;i<5;i++)ev(R(5)+i*.15,'pop',.3);ev(R(6),'swell',.4);ev(R(7),'slap');
  ev(R(8)-.4,'wave',.4);ev(R(8),'tape');ev(R(10),'pop');ev(R(10)+.4,'slap');
  ev(R(11)-.4,'whoosh',.4);ev(R(11),'tape');[.4,.6,.8].forEach(d=>ev(R(11)+d,'pop'));ev(R(13),'slap');ev(R(15)-.3,'pop');ev(R(15)+.2,'click');ev(R(17),'bell',.6);
  ev(R(18)-.3,'whoosh',.4);ev(R(19)-.2,'swell',.6);ev(R(19),'stamp',.6);ev(R(19)+.2,'sparkle',.5);ev(R(20),'pop');ev(R(20)+.25,'pop');ev(R(20)+.5,'pop');ev(R(21),'slap');
  ev(R(22)-.3,'whoosh',.4);ev(R(22),'tape');ev(R(23),'sparkle',.5);ev(R(23)+.1,'slap');ev(R(24),'swell',.4);ev(R(24)+.1,'slap');
  ev(R(26)-.4,'wave',.4);ev(R(26),'tape');ev(R(26)+.3,'stamp',.5);ev(R(27),'slap');ev(R(28),'stamp',.6);
  outroEv(OAT,OC);
}
