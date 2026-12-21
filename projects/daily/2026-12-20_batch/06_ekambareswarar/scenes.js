var BIGF=1,CAPY=1420;
// 06 Ekambareswarar, Kanchipuram — the ancient mango tree (said ~3,500 yrs) with four branches / four tastes; Parvati's sand linga (Prithvi linga) — trend26.
// PALETTE: mango gold + leaf green + temple-wall kavi stripes + Kampa river slate. Signature: one giant mango tree whose four branches light up in four colours.
TONE={warm:'rgba(255,175,80,.12)',shadow:'rgba(30,50,20,.22)',k:1};CAPC=['#FFC83A','#9BE36A'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[16],OUTRO=P[40];
KEYW=['आम','साढ़े','हज़ार','चार','डालियाँ','स्वाद','रेत','शिवलिंग','कांचीपुरम','एकाम्बरेश्वर','पृथ्वी','तपस्या','पार्वती','बाढ़','बहने','गले','प्रकट','वेद','मीठा,','खट्टा,','कड़वा','तीखा!'];
// ---- characters ----
function jata(col='#1a1410'){return (g,u,sp,rx,ry)=>{RH.short(col)(g,u,sp,rx,ry);
  let gr=g.createLinearGradient(0,-ry*1.7,0,-ry*.8);gr.addColorStop(0,shd(col,.22));gr.addColorStop(1,col);g.fillStyle=gr;g.beginPath();g.ellipse(0,-ry*1.2,rx*.55,ry*.46,0,0,2*PI);g.fill();
  g.strokeStyle=rgba('#ffffff',.14);g.lineWidth=u*.014;for(let i=0;i<4;i++){g.beginPath();g.ellipse(0,-ry*1.2,rx*(.5-i*.1),ry*(.4-i*.08),0,PI*1.1,PI*1.9);g.stroke()}
  g.fillStyle='#c9a227';g.fillRect(-rx*.5,-ry*.86,rx,u*.035);
  const mx=rx*.42,my=-ry*1.42,r=u*.075;g.fillStyle='#f6f2dc';g.beginPath();g.arc(mx,my,r,PI*.3,PI*1.7,false);g.arc(mx+r*.5,my,r*.82,PI*1.62,PI*.38,true);g.closePath();g.fill();
  const ey=-ry*.05;g.strokeStyle='#f4f0e6';g.lineWidth=u*.016;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-rx*.5,ey-u*.13-i*u*.028);g.quadraticCurveTo(0,ey-u*.145-i*u*.028,rx*.5,ey-u*.13-i*u*.028);g.stroke()}
  g.fillStyle='#c0181a';g.beginPath();g.ellipse(0,ey-u*.16,u*.012,u*.02,0,0,2*PI);g.fill()}}
const SHIVA=person({skin:'#7a94b4',top:'bare',bottom:'dhoti',botCol:'#c89a50',border:'#7a4a1a',waist:'#8a5a2a',crown:jata(),kundal:1,necklace:'#5a3020',armband:'#8a6a4a',garland:1,browCol:'#14100c',
  prop:(g,L,R,u)=>{const hx=L.wx,hy=L.wy;g.save();g.lineCap='round';g.strokeStyle='#8a8e98';g.lineWidth=u*.06;g.beginPath();g.moveTo(hx,hy+u*1.1);g.lineTo(hx,hy-u*3.9);g.stroke();
    g.strokeStyle='#cfd3dc';g.lineWidth=u*.05;const ty=hy-u*3.9;g.beginPath();g.moveTo(hx-u*.32,ty+u*.05);g.quadraticCurveTo(hx-u*.34,ty-u*.35,hx-u*.24,ty-u*.6);g.moveTo(hx+u*.32,ty+u*.05);g.quadraticCurveTo(hx+u*.34,ty-u*.35,hx+u*.24,ty-u*.6);g.moveTo(hx-u*.32,ty+u*.05);g.lineTo(hx+u*.32,ty+u*.05);g.moveTo(hx,ty);g.lineTo(hx,ty-u*.8);g.stroke();
    g.fillStyle='#8a5a2a';g.beginPath();g.ellipse(hx,ty+u*.45,u*.12,u*.16,0,0,2*PI);g.fill();g.restore()}});
const PARV=person({female:1,skin:'#d9a070',top:'blouse',topCol:'#b81c2a',bottom:'saree',botCol:'#1f8a4a',border:'#f0c020',pallu:'#e8a020',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',crown:tiara('#d4a017'),bangle:'#d4a017',kundal:1});
const BHK=person({skin:'#8a5a3a',top:'bare',bottom:'dhoti',botCol:'#f4ecd8',border:'#c9a227',hair:RH.short('#120e0c'),mous:'#120e0c',janeu:1,shawl:'#c8502a',build:1.05});
const LV={};const TAP={lsh:.3,lel:-2.75,rsh:.3,rel:-2.75};POSE.namaste=TAP;
function setup(){LV.pt=LIVE(PARV,(lt,t)=>Object.assign(idle(TAP,t,1,.4),{blink:.85}));LV.pn=LIVE(PARV,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,2,.5));
  LV.pm=LIVE(PARV,(lt,t)=>idle({rsh:.55+.08*Math.sin(t*4),rel:.6,lsh:.25,lel:-.4,head:.12},t,3,.5));
  LV.pw=LIVE(PARV,(lt,t)=>idle({lsh:.3,lel:-1.6,rsh:.3,rel:-1.5,head:.12},t,4,.6));LV.ph=LIVE(PARV,(lt,t)=>idle(smoothPose({lsh:.3,lel:-1.6,rsh:.3,rel:-1.5},{lsh:.08,lel:-.55,rsh:.08,rel:-.55,head:.1},ss((lt-.1)/.5)),t,5,.4));
  LV.sb=LIVE(SHIVA,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,6,.4));LV.ss=LIVE(SHIVA,(lt,t)=>idle({rsh:.15,rel:.1,lsh:.12,lel:.1,head:-.06},t,7,.4));
  LV.d=LIVE(BHK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.6)),t,8,.6));LV.dq=LIVE(BHK,(lt,t)=>idle({rsh:.9,rel:-1.9,head:.18},t,9,.6));LV.du=LIVE(BHK,(lt,t)=>idle({head:-.22,lsh:.2,rsh:.2},t,10,.5))}
// ---- world ----
const MC=['#FFC628','#86C440','#6E7E2E','#E8502A'],TASTE=['मीठा','खट्टा','कड़वा','तीखा'],VEDA=['ऋग्वेद','यजुर्वेद','सामवेद','अथर्ववेद'];
const TB=[[-340,-720],[-130,-900],[140,-905],[350,-715]];
function treePt(cx,by,s,i){return [cx+TB[i][0]*s,by+TB[i][1]*s]}
function mangoTree(cx,by,s,t,o={}){const lit=o.lit||[0,0,0,0],fr=o.fr??1;x.save();x.translate(cx,by);x.scale(s,s);const sw=Math.sin(t*.8)*4;
  x.fillStyle='rgba(20,14,6,.35)';x.beginPath();x.ellipse(0,0,260,34,0,0,6.28);x.fill();
  const tg=x.createLinearGradient(-90,0,90,0);tg.addColorStop(0,'#8a6040');tg.addColorStop(.5,'#5a3a22');tg.addColorStop(1,'#2e1c10');x.fillStyle=tg;
  x.beginPath();x.moveTo(-120,0);x.quadraticCurveTo(-70,-20,-70,-120);x.bezierCurveTo(-60,-250,-80,-330,-55,-400);x.lineTo(55,-400);x.bezierCurveTo(80,-330,60,-250,70,-120);x.quadraticCurveTo(70,-20,120,0);x.closePath();x.fill();
  x.strokeStyle='rgba(20,10,4,.35)';x.lineWidth=4;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-40+i*16,-20);x.quadraticCurveTo(-50+i*18,-200,-30+i*12,-390);x.stroke()}
  x.lineCap='round';TB.forEach(([bx,byy],i)=>{x.strokeStyle='#4a2e1a';x.lineWidth=44;x.beginPath();x.moveTo(0,-370);x.quadraticCurveTo(bx*.35,-470+byy*.15,bx+sw,byy+40);x.stroke();x.strokeStyle='rgba(255,220,170,.12)';x.lineWidth=10;x.stroke()});
  const leaf=(bx,byy,r,k)=>{[['#24481e',1],['#356a2a',.82],['#4c8a36',.6]].forEach(([c,f],j)=>{x.fillStyle=c;for(let n=0;n<5;n++){const a=hash(k*11+n)*6.28,d=r*.45*hash(k*7+n+3);x.beginPath();x.ellipse(bx+Math.cos(a)*d+sw-j*12,byy+Math.sin(a)*d*.7-j*16,r*f*(.62+.2*hash(n+k)),r*f*.5,0,0,6.28);x.fill()}})};
  leaf(0,-760,260,9);TB.forEach(([bx,byy],i)=>leaf(bx,byy,200,i));
  TB.forEach(([bx,byy],i)=>{const L=lit[i]||0;if(L>0){x.save();x.globalCompositeOperation='screen';glowAt(bx+sw,byy,260,rgba(MC[i],.55*L));x.restore()}
    for(let n=0;n<6;n++){const a=hash(i*13+n)*6.28,d=30+hash(i*9+n)*125,mx=bx+sw+Math.cos(a)*d,my=byy+30+Math.sin(a)*d*.55,k=fr*(1+.25*L*Math.max(0,Math.sin(t*5+n)));if(k<=0)continue;
      x.save();x.translate(mx,my);x.rotate(.35-hash(n+i)*.7);x.scale(k,k);x.strokeStyle='#3a2a14';x.lineWidth=4;x.beginPath();x.moveTo(0,-26);x.lineTo(0,-40);x.stroke();
      const mg=x.createRadialGradient(-8,-8,3,0,0,34);mg.addColorStop(0,shd(MC[i],.35));mg.addColorStop(.6,MC[i]);mg.addColorStop(1,shd(MC[i],-.35));x.fillStyle=mg;x.beginPath();x.ellipse(0,0,21,29,0,0,6.28);x.fill();
      x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(-7,-9,5,9,-.3,0,6.28);x.fill();x.restore()}});
  x.restore()}
function gopuram(cx,by,s,col='#e8dcc0'){x.save();x.translate(cx,by);x.scale(s,s);for(let i=0;i<9;i++){const w=320-i*28,h=54,y=-140-i*h;x.fillStyle=shd(col,-.07*(i%2));x.fillRect(-w/2,y-h,w,h);x.fillStyle=shd(col,-.28);for(let k=0;k<5;k++)x.fillRect(-w/2+14+k*(w-28)/5,y-h+10,(w-28)/5-12,h-20);
    x.fillStyle=['#c0392b','#2a7a4a','#2a5aa8','#e0b020'][i%4];for(let k=0;k<4;k++){x.beginPath();x.arc(-w/2+30+k*(w-60)/3,y-h+27,5,0,6.28);x.fill()}}
  const top=-140-9*54;x.fillStyle=shd(col,.08);x.beginPath();x.ellipse(0,top,78,34,0,Math.PI,0);x.fill();x.fillStyle='#e0b020';for(let k=-2;k<=2;k++){x.fillRect(k*28-4,top-60,8,32);x.beginPath();x.arc(k*28,top-64,8,0,6.28);x.fill()}
  x.fillStyle=shd(col,-.15);x.fillRect(-180,-140,360,140);x.fillStyle='#2a1810';x.beginPath();x.moveTo(-56,0);x.lineTo(-56,-96);x.quadraticCurveTo(0,-140,56,-96);x.lineTo(56,0);x.closePath();x.fill();x.restore()}
function skyK(t,k){skyV(k==1?['#2a1830','#8a3a2a','#e07a40','#f4c080']:(k==2?['#141822','#262c3a','#3e4452','#5a5c64']:['#e89a58','#f4c27a','#f9dfae','#f4dcb0']));
  if(k!=2){glowAt(k==1?540:860,k==1?1000:360,420,k==1?'rgba(255,150,70,.55)':'rgba(255,240,190,.6)');x.fillStyle=k==1?'#ffcf80':'#fff4d0';x.beginPath();x.arc(k==1?540:860,k==1?1010:360,k==1?80:56,0,6.28);x.fill()}
  if(k!=2)cloudBank(t,420,'rgba(255,240,220,.28)',4,5)}
function court(t,k=0,o={}){skyK(t,k);if(o.gop!==false)gopuram(o.gx??860,1190,o.gs??.62,k==1?'#d8b890':'#ecdfc4');
  x.fillStyle=k==2?'#3a3028':'#d8c49a';x.fillRect(-300,1120,W+600,90);for(let i=0;i<24;i++){x.fillStyle=i%2?(k==2?'#5a2a20':'#c0503a'):(k==2?'#4a4038':'#efe2c8');x.fillRect(-300+i*70,1130,70,70)}
  const g=x.createLinearGradient(0,1200,0,H);g.addColorStop(0,k==2?'#4a4034':'#c8ae84');g.addColorStop(1,k==2?'#2a241c':'#8a7050');x.fillStyle=g;x.fillRect(-300,1200,W+600,H);
  x.strokeStyle='rgba(60,40,20,.25)';x.lineWidth=3;for(let i=0;i<8;i++){const y=1220+i*i*12+i*20;x.beginPath();x.moveTo(-300,y);x.lineTo(W+300,y);x.stroke()}}
function sandLinga(cx,by,s,form=1,tilt=0,wash=0){if(form<=0)return;x.save();x.translate(cx,by);x.rotate(tilt);x.scale(s,s);
  x.fillStyle='#c8a46a';x.beginPath();x.ellipse(0,0,130,30,0,0,6.28);x.fill();x.fillStyle='#d8b47a';x.beginPath();x.moveTo(-130,0);x.lineTo(-120,-26);x.quadraticCurveTo(0,-52,120,-26);x.lineTo(130,0);x.closePath();x.fill();
  const hgt=170*form;const g=x.createLinearGradient(-60,0,60,0);g.addColorStop(0,'#ecd09a');g.addColorStop(.5,'#d4b07a');g.addColorStop(1,'#a8844e');x.fillStyle=g;
  x.beginPath();x.moveTo(-60,-30);x.lineTo(-60+wash*14,-30-hgt*.75);x.quadraticCurveTo(0,-30-hgt*1.12,60-wash*18,-30-hgt*.75);x.lineTo(60,-30);x.closePath();x.fill();
  for(let i=0;i<60;i++){x.fillStyle=i%2?'rgba(120,90,40,.35)':'rgba(255,240,200,.45)';x.fillRect(-56+hash(i)*112,-34-hash(i+3)*hgt*.9,3,3)}
  if(form>.95){x.strokeStyle='rgba(255,250,235,.8)';x.lineWidth=5;for(let k=0;k<3;k++){x.beginPath();x.moveTo(-40,-30-hgt*.62+k*14);x.lineTo(40,-30-hgt*.62+k*14);x.stroke()}x.fillStyle='#c0181a';x.beginPath();x.arc(0,-30-hgt*.5,7,0,6.28);x.fill()}
  if(wash>0){x.fillStyle='rgba(160,130,80,.8)';for(let i=0;i<14;i++){const u=(wash*2+hash(i))%1;x.beginPath();x.arc(70+u*120,-20+hash(i+5)*20+u*30,6-u*4,0,6.28);x.fill()}}
  x.restore()}
function heap(cx,by,w){x.fillStyle='#b89460';x.beginPath();x.ellipse(cx,by+6,w,w*.22,0,0,6.28);x.fill();x.fillStyle='#d0ac74';x.beginPath();x.ellipse(cx,by,w*.8,w*.14,0,0,6.28);x.fill()}
function mound(cx,top,w){x.fillStyle='#b89460';x.beginPath();x.moveTo(cx-w/2,H+40);x.quadraticCurveTo(cx-w/2+20,top,cx,top-8);x.quadraticCurveTo(cx+w/2-20,top,cx+w/2,H+40);x.fill();x.fillStyle='rgba(255,240,200,.18)';x.beginPath();x.ellipse(cx,top+6,w*.36,14,0,0,6.28);x.fill()}
function bankScene(t,lvl,k=0){skyK(t,k);ridge(1020,60,3,k==2?'#2a3030':'#5a7a4a',0,t);
  const top=1330-lvl*170;const g=x.createLinearGradient(0,top,0,1560);g.addColorStop(0,k==2?'#5a6a6e':'#6a8a8a');g.addColorStop(1,'#2a3a3a');x.fillStyle=g;x.beginPath();x.moveTo(-300,1560);x.lineTo(-300,top);for(let i=0;i<=26;i++)x.lineTo(i*48-100,top+Math.sin(i*.7+t*(2+lvl*3))*(6+lvl*14));x.lineTo(W+300,1560);x.closePath();x.fill();
  x.strokeStyle='rgba(255,255,255,'+(.2+lvl*.3)+')';x.lineWidth=3;for(let j=1;j<5;j++){x.beginPath();for(let i=0;i<=20;i++)x.lineTo(i*60-40,top+j*44+Math.sin(i+t*(2+lvl*4)+j)*(5+lvl*8));x.stroke()}
  x.fillStyle=k==2?'#6a5a40':'#c8a46a';x.beginPath();x.moveTo(-300,H);x.lineTo(-300,1520);x.quadraticCurveTo(540,1470,W+300,1530);x.lineTo(W+300,H);x.closePath();x.fill()}
function elements(cx,cy,p,t){if(p<=0)return;const n=['आकाश','वायु','अग्नि','जल','पृथ्वी'],c=['#7a8ad8','#9ad0e0','#ff7a3a','#3a9ae0','#a8743a'];
  n.forEach((w,i)=>{const q=ss((p-i*.12)/.4);if(q<=0)return;const px=cx-360+i*180,py=cy+Math.abs(i-2)*-10,big=i==4,r=big?72:56;x.save();x.globalAlpha=q;x.translate(px,py);x.scale(q,q);
    if(big)glowAt(0,0,150,'rgba(255,200,120,'+(.5+.2*Math.sin(t*4))+')');x.fillStyle=big?'#a8743a':'rgba(20,16,12,.72)';x.beginPath();x.arc(0,0,r,0,6.28);x.fill();x.strokeStyle=c[i];x.lineWidth=big?7:4;x.stroke();
    x.font=F(800,big?34:26);x.textAlign='center';x.textBaseline='middle';x.fillStyle=big?'#fff6d8':'#F7EBD3';x.fillText(w,0,2);x.restore()})}
function qMark(cx,cy,lt,size=150){x.save();x.font=F(900,size);x.textAlign='center';x.fillStyle=CAPC[0];x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=18;x.globalAlpha=ss((lt-.3)/.4);x.fillText('?',cx+Math.sin(lt*3)*8,cy);x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(3);kb(lt,T,1.14,1.0,540,900,540,960,()=>{court(t,0,{gx:180,gs:.55});mangoTree(540,1420,.8,t,{lit:[0,0,0,0]});putLive(LV.du,lt,t,890,1500,430,1)});
  countTo(3500,' साल',540,470,130,(lt-R(1)+.1)/(R(2)-R(1)+.1));tape(lt<R(1)?'एक आम का पेड़…':(lt<R(2)?'साढ़े तीन हज़ार साल!':'ऐसा कहते हैं…'),540,250,70,cl(.4+lt/.25))}
function S2(lt,t){const T=R(5)-R(3),a=R(4)-R(3);const lit=[0,1,2,3].map(i=>ss((lt-(.25+i*(a+.9-.25)/3))/.35));kb(lt,T,1.0,1.1,540,860,540,820,()=>{court(t,0,{gx:180,gs:.55});mangoTree(540,1460,.84,t,{lit})});
  lit.forEach((L,i)=>{if(L>0){const [bx,byy]=treePt(540,1460,.84,i);x.save();x.globalAlpha=L;x.fillStyle=MC[i];x.strokeStyle='#111';x.lineWidth=4;x.beginPath();x.arc(bx,byy+190,30,0,6.28);x.fill();x.stroke();x.font=F(800,36);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#111';x.fillText(i+1,bx,byy+192);x.restore()}});
  tape(lt<a?'और उसकी चार डालियाँ…':'4 डालियाँ • 4 स्वाद!',540,250,70,cl(lt/.25))}
function S3(lt,t){const T=R(8)-R(5),b=R(7)-R(5);kb(lt,T,1.08,1.0,560,900,540,960,()=>{court(t,0,{gop:false});mangoTree(560,1300,.78,t);putLive(LV.pm,lt,t,330,1500,600,1);
    const [hx,hy]=handPos(LV.pm,330,1500,600,1);heap(hx+80,hy+175,170);sandLinga(hx+80,hy+175,.9,ss((lt-b+.4)/1.6))});
  lab('देवी पार्वती',300,470,54,(lt-.4)/.35,CAPC[0]);if(lt>b)lab('रेत का शिवलिंग',780,560,48,(lt-b)/.35,'#F7EBD3');tape(lt<R(6)-R(5)?'कहते हैं…':(lt<b?'इसी पेड़ के नीचे…':'रेत से शिवलिंग!'),540,250,70,cl(lt/.25))}
function S4(lt,t){const T=R(10)-R(8),m=R(9)-R(8)+.25;
  if(lt<m){skyK(t,0);x.fillStyle='rgba(20,16,10,.6)';x.fillRect(0,0,W,H);indiaMap(540,860,640,lt/.9,[.50,.82],'कांचीपुरम • तमिलनाडु');tape('तमिलनाडु',540,250,78,cl(lt/.25));return}
  const l=lt-m;kb(l,T-m+.6,1.16,1.0,540,820,540,900,()=>{court(t,0,{gop:false});gopuram(540,1240,1.25);putLive(LV.d,l,t,880,1500,470,1)});tape('एकाम्बरेश्वर मंदिर',540,250,76,cl(l/.25))}
function S5(lt,t){const T=R(14)-R(10),m=R(12)-R(10);
  if(lt<m){kb(lt,m+.4,1.0,1.08,540,900,540,860,()=>{court(t,0,{gx:870,gs:.5});mangoTree(470,1440,.85,t,{lit:[.4,.4,.4,.4]})});
    factCard('1','एक + आम्र = एक आम का पेड़',540,450,(lt-.3)/.4,42);tape(lt<R(11)-R(10)?'नाम का मतलब…':'आम के पेड़ वाले भगवान',540,250,64,cl(lt/.25));return}
  const l=lt-m;kb(l,T-m,1.08,1.0,540,960,540,1000,()=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3a2414');g.addColorStop(1,'#140c06');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);glowAt(400,1100,600,'rgba(255,170,80,.3)');
    x.fillStyle='#4a3a2a';x.fillRect(-300,1380,W+600,800);for(let i=0;i<5;i++)diya(150+i*190,1440,1.0,t,i);shivling(330,1400,1.35,.8);putLive(LV.sb,l,t,800,1500,580,1)});
  elements(540,520,(l-.2)/1.4,t);factCard('2','पृथ्वी लिंग • पंचभूत स्थल',540,370,(lt-R(13)+R(10))/.4,40);tape(l<R(13)-R(12)?'और यहाँ शिव…':'पृथ्वी लिंग',540,240,70,cl(l/.25))}
function S6(lt,t){const T=R(16)-R(14);kb(lt,T,1.0,1.1,540,820,540,760,()=>{court(t,0,{gop:false});mangoTree(760,1250,.6,t,{lit:[1,1,1,1]});putLive(LV.dq,lt,t,380,1500,700,1)});
  qMark(860,520,lt);tape(lt<R(15)-R(14)?'एक ही पेड़ पर…':'चार स्वाद कैसे?',540,250,74,cl(lt/.25))}
function S7(lt,t){const T=R(21)-R(16),c=R(18)-R(16),s2=R(19)-R(16);
  if(lt<c){kb(lt,c+.4,1.1,1.0,540,880,540,940,()=>{court(t,1,{gop:false});mangoTree(540,1260,.62,t,{lit:[.3,.3,.3,.3]});glowAt(540,900,520,'rgba(255,210,140,'+(.25+.15*Math.sin(t*2))+')');putLive(LV.pt,lt,t,540,1500,620,1)});
    lab('तपस्या',540,470,56,(lt-(R(17)-R(16)))/.35,CAPC[0]);tape(lt<R(17)-R(16)?'क्योंकि जवाब…':'एक देवी की तपस्या में!',540,250,66,cl(lt/.25));return}
  const l=lt-c;kb(l,T-c,1.0,1.06,540,900,540,880,()=>{court(t,1,{gop:false});mangoTree(540,1420,.84,t,{lit:[1,1,1,1]})});
  [0,1,2,3].forEach(i=>{const [bx,byy]=treePt(540,1420,.84,i);const q=ss((l-.2-i*.25)/.3);if(q>0){x.save();x.globalAlpha=q;x.font=F(900,70);x.textAlign='center';x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=14;x.fillText('?',bx,byy+200+Math.sin(t*3+i)*6);x.restore()}});
  tape(l<s2-c?'आपका अंदाज़ा? कमेंट करें':'मंदिर वृक्षों के किस्से',540,250,62,cl(l/.25))}
function S8(lt,t){const T=R(25)-R(21),b=R(24)-R(21);kb(lt,T,1.08,1.0,560,900,540,960,()=>{court(t,0,{gop:false});mangoTree(600,1280,.8,t);putLive(LV.pm,lt,t,330,1500,600,1);
    const [hx,hy]=handPos(LV.pm,330,1500,600,1);heap(hx+80,hy+175,170);sandLinga(hx+80,hy+175,.9,ss((lt-b+.2)/1.4))});
  lab('माता पार्वती',300,470,54,(lt-(R(22)-R(21)))/.35,CAPC[0]);if(lt>b+.6)factCard('1','रेत का शिवलिंग • तप',540,580,(lt-b-.6)/.4,42);
  tape(lt<R(23)-R(21)?'माता पार्वती ने यहीं…':(lt<b?'आम के पेड़ के नीचे':'रेत का शिवलिंग बनाकर तप'),540,250,64,cl(lt/.25))}
function S9(lt,t){const T=R(28)-R(25),f=R(26)-R(25),w=R(27)-R(25);const lvl=ss((lt-f+.2)/1.6),wash=ss((lt-w)/1.2);
  kb(lt,T,1.0,1.08,540,940,560,900,()=>{bankScene(t,lvl,2);if(lt<f+.3){const fl=Math.max(0,Math.sin((lt-.2)*9))*(lt<f?1:0);if(fl>.9)boltPath(820,0,700,700,3,6,fl)}
    heap(740,1530,190);sandLinga(740,1530,.95,1,-.18*wash,wash);if(lvl>.4){x.fillStyle='rgba(220,240,240,'+(.5*lvl)+')';for(let i=0;i<10;i++){const u=(t*1.5+hash(i))%1;x.beginPath();x.arc(880-u*150,1500-Math.sin(u*3.14)*60*lvl,8-u*5,0,6.28);x.fill()}}
    putLive(LV.pw,lt,t,280,1500,600,1)});
  if(lt>f)lab('बाढ़!',760,500,64,(lt-f)/.3,'#FF7A6A');tape(lt<f?'शिव ने परीक्षा ली…':(lt<w?'नदी में बाढ़ आई!':'शिवलिंग बहने लगा!'),540,250,70,cl(lt/.25))}
function S10(lt,t){const T=R(31)-R(28),a=R(30)-R(28);const sp=ss((lt-a+.1)/.7);
  kb(lt,T,1.06,1.0,540,920,540,960,()=>{bankScene(t,.6*(1-sp),lt<a?2:0);if(sp>0){x.save();x.globalAlpha=sp;glowAt(780,800,560,'rgba(255,225,150,.6)');halo(780,760,260,t);x.restore()}
    putLive(LV.ph,lt,t,330,1500,600,1);const [c2]=bigT(330,1500,600);sandLinga(c2,1345,1.4,1);if(sp>0)putLive(LV.sb,lt-a,t,790,1500,580,sp)});
  if(lt>a)lab('शिव प्रकट!',790,470,58,(lt-a)/.35,CAPC[0]);tape(lt<R(29)-R(28)?'तब देवी ने…':(lt<a?'गले से लगा लिया':'शिव प्रसन्न हुए'),540,250,70,cl(lt/.25))}
function S11(lt,t){const T=R(37)-R(31),v=R(32)-R(31),ta=R(33)-R(31);const tt=[R(34),R(35),R(36),R(36)+.5].map(k=>k-R(31));
  kb(lt,T,1.08,1.0,540,880,540,920,()=>{court(t,0,{gop:false});mangoTree(540,1440,.84,t,{lit:[0,1,2,3].map(i=>lt<ta?ss((lt-v-i*.2)/.3)*.6:ss((lt-tt[i])/.25))})});
  [0,1,2,3].forEach(i=>{const [bx,byy]=treePt(540,1440,.84,i);const yy=byy+(i==0||i==3?230:250);if(lt<ta)lab(VEDA[i],Math.max(150,Math.min(930,bx)),yy,38,(lt-v-i*.2)/.3,'#F7EBD3');else lab(TASTE[i],Math.max(150,Math.min(930,bx)),yy,50,(lt-tt[i])/.25,MC[i])});
  factCard(lt<ta?'1':'2',lt<ta?'4 डालियाँ = 4 वेद':'4 स्वाद • एक पेड़',540,430,(lt-.3)/.4,44);tape('मान्यता है…',540,250,70,cl(lt/.25))}
function S12(lt,t){const T=R(40)-R(37);kb(lt,T,1.0,1.08,540,860,540,800,()=>{court(t,1,{gop:false});mangoTree(540,1250,.62,t,{lit:[.6,.6,.6,.6]});putLive(LV.pn,lt,t,280,1500,600,1);putLive(LV.sb,lt,t,800,1500,600,1)});
  qMark(540,560,lt,120);tape(lt<R(38)-R(37)?'एक पेड़, चार स्वाद…':'ये बात पता थी?',540,250,72,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{court(t,1,{gx:540,gs:.45});mangoTree(540,1280,.66,t,{lit:[.5,.5,.5,.5]});putLive(LV.pn,9,t,280,1500,600,1);putLive(LV.sb,9,t,800,1500,600,1)},{cmt:'हर हर महादेव',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(40)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'whip',d:.4},{at:R(5),f:S3,tr:'leak',d:.5},{at:R(8),f:S4,tr:'iris2',d:.6},{at:R(10),f:S5,tr:'push',d:.5},{at:R(14),f:S6,tr:'match',d:.5},{at:R(16),f:S7,tr:'dip',d:.5},
  {at:R(21),f:S8,tr:'fade',d:.6},{at:R(25),f:S9,tr:'whip',d:.4},{at:R(28),f:S10,tr:'leak',d:.5},{at:R(31),f:S11,tr:'push',d:.5},{at:R(37),f:S12,tr:'iris2',d:.6},{at:R(40),f:OUT,tr:'match',d:.5}];
function events(){ev(0,'drone',.45);ev(.1,'hit',.6);ev(R(1),'riser',.4);ev(R(1)+1.9,'boom',.6);ev(R(3)-.3,'whoosh',.4);const a=R(4)-R(3);for(let i=0;i<4;i++)ev(R(3)+.25+i*(a+.65)/3,'pop',.45);ev(R(4),'hit',.6);
  ev(R(5)-.2,'whoosh',.35);ev(R(5)+.4,'bell',.4);ev(R(7),'sparkle',.45);ev(R(7)+.1,'hit',.55);ev(R(8)-.3,'whoosh',.4);ev(R(8)+.5,'tick',.4);ev(R(9),'shankh',.45);ev(R(9)+.25,'hit',.5);ev(R(10)-.3,'whoosh',.35);ev(R(10)+.3,'stamp',.4);
  ev(R(12),'bell',.45);ev(R(13),'boom',.5);ev(R(14)-.3,'whoosh',.35);ev(R(15),'hit',.55);ev(R(16),'drone',.45);ev(R(17),'swell',.45);ev(R(18),'tick',.4);ev(R(19),'pop',.4);
  ev(R(21)-.3,'whoosh',.35);ev(R(22),'bell',.4);ev(R(24),'sparkle',.45);ev(R(25)-.2,'whoosh',.35);ev(R(25)+.25,'thunder',.55);ev(R(26),'boom',.6);ev(R(26)+.1,'water',.5);ev(R(27),'splash',.5);
  ev(R(28)-.3,'whoosh',.35);ev(R(29),'hit',.5);ev(R(30),'shankh',.45);ev(R(30)+.1,'sparkle',.5);ev(R(31)-.3,'whoosh',.35);ev(R(32),'tick',.4);ev(R(34),'pop',.45);ev(R(35),'pop',.45);ev(R(36),'pop',.45);ev(R(36)+.5,'hit',.55);
  ev(R(37)-.3,'whoosh',.35);ev(R(39),'tick',.4);outroHumanEv(R(40),{c:.5})}
