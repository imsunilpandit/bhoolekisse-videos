var BIGF=1,CAPY=1420;
// 09 Kotilingeshwara, Kolar — 108 ft linga, 35 ft Nandi, a field of lakhs of small lingas; goal one crore — trend26.
// PALETTE: basalt grey linga + vibhuti white + marigold + Deccan dusk violet. Signature: a counter rolling toward 1,00,00,000 over a sea of small lingas.
TONE={warm:'rgba(255,170,90,.10)',shadow:'rgba(40,30,60,.22)',k:1};CAPC=['#FFB23A','#C8A8FF'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[13],OUTRO=P[34];
KEYW=['एक','सौ','आठ','फ़ुट','दस','मंज़िल','पैंतीस','नंदी','लाखों','करोड़','कोलार','कोटिलिंगेश्वर','कोटि','भक्त','उन्नीस','अस्सी','स्वामी','दान','नाम','नब्बे','लाख','एशिया','सपना,'];
const SWAMI=person({skin:'#8a5a3a',top:'kurta',topCol:'#e8701a',bottom:'dhoti',botCol:'#e8701a',border:'#c04a10',hair:RH.bald('#d8d4cc'),beard:'#e8e4dc',mous:'#e8e4dc',tilak:'#f4f0e6',necklace:'#6a3a1a',shawl:'#d0500e'});
const DAD=person({skin:'#8a5a3a',top:'kurta',topCol:'#f0e8d8',bottom:'pants',botCol:'#4a4a58',hair:RH.short('#120e0c'),mous:'#120e0c',tilak:'#e84a1a',shoe:'#3a2a20'});
const MOM=person({female:1,skin:'#9a6a44',top:'blouse',topCol:'#6a2a8a',bottom:'saree',botCol:'#e0a020',border:'#a01a2a',pallu:'#d8402a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',bangle:'#d4a017'});
const KID=person({skin:'#a07048',top:'kurta',topCol:'#3a8ac0',bottom:'pants',botCol:'#2a2a3a',hair:RH.short('#120e0c'),shoe:'#3a2a20',build:.9});
const LV={};const NAM={lsh:.3,lel:-2.75,rsh:.3,rel:-2.75};POSE.namaste=NAM;const HOLD={lsh:.42,lel:-1.5,rsh:.42,rel:-1.5,head:.1};
function setup(){LV.sw=LIVE(SWAMI,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,1,.4));LV.swh=LIVE(SWAMI,(lt,t)=>idle(HOLD,t,2,.4));LV.swn=LIVE(SWAMI,(lt,t)=>idle(smoothPose({},NAM,ss((lt-.3)/.6)),t,3,.4));
  LV.dh=LIVE(DAD,(lt,t)=>idle(HOLD,t,4,.5));LV.dn=LIVE(DAD,(lt,t)=>idle(smoothPose({},NAM,ss((lt-.3)/.6)),t,5,.5));LV.dq=LIVE(DAD,(lt,t)=>idle({lsh:.3,lel:-1.6,rsh:.9,rel:-1.9,head:.15},t,6,.6));LV.du=LIVE(DAD,(lt,t)=>idle({head:-.2},t,7,.5));
  LV.mn=LIVE(MOM,(lt,t)=>idle(smoothPose({},NAM,ss((lt-.4)/.6)),t,8,.5));LV.mh=LIVE(MOM,(lt,t)=>idle(HOLD,t,9,.5));LV.k=LIVE(KID,(lt,t)=>idle(smoothPose({},NAM,ss((lt-.5)/.6)),t,10,.6))}
// ---- world ----
function dSky(t,k=0){skyV(k==1?['#2a1a40','#6a3a6a','#d0704a','#f4b070']:['#4a8ac8','#8ac0e4','#dcecf4','#f2ead8']);glowAt(k?540:840,k?1000:330,420,k?'rgba(255,160,90,.5)':'rgba(255,250,220,.5)');if(!k)cloudBank(t,430,'rgba(255,255,255,.3)',4,5)}
function ground(k=0,top=1220){const g=x.createLinearGradient(0,top,0,H);g.addColorStop(0,k?'#7a6a6a':'#c8b490');g.addColorStop(1,k?'#3a3034':'#8a7458');x.fillStyle=g;x.fillRect(-300,top,W+600,H)}
function bigLinga(cx,by,s,t,glow=0){x.save();x.translate(cx,by);x.scale(s,s);if(glow)glowAt(0,-500,520,'rgba(255,210,140,'+(.4*glow)+')');
  x.fillStyle='#4a4a50';x.beginPath();x.ellipse(0,0,330,70,0,0,6.28);x.fill();x.fillStyle='#5a5a62';x.beginPath();x.moveTo(-330,0);x.lineTo(-310,-90);x.quadraticCurveTo(0,-150,310,-90);x.lineTo(330,0);x.quadraticCurveTo(0,70,-330,0);x.fill();
  x.fillStyle='#4e4e56';x.beginPath();x.moveTo(300,-60);x.lineTo(470,-50);x.lineTo(470,-10);x.lineTo(300,-10);x.closePath();x.fill();
  const g=x.createLinearGradient(-150,0,150,0);g.addColorStop(0,'#6a6a72');g.addColorStop(.4,'#3a3a40');g.addColorStop(1,'#16161a');x.fillStyle=g;x.beginPath();x.moveTo(-150,-110);x.lineTo(-150,-820);x.bezierCurveTo(-150,-1000,150,-1000,150,-820);x.lineTo(150,-110);x.closePath();x.fill();
  x.strokeStyle='#ece6d8';x.lineWidth=14;for(let k=0;k<3;k++){x.beginPath();x.moveTo(-120,-720+k*36);x.quadraticCurveTo(0,-730+k*36,120,-720+k*36);x.stroke()}x.fillStyle='#c0181a';x.beginPath();x.arc(0,-690,16,0,6.28);x.fill();
  for(let i=0;i<20;i++){x.fillStyle=i%2?'#f08a20':'#ffd040';x.beginPath();const a=i/19*Math.PI;x.arc(-150*Math.cos(a)*1.02,-400+Math.sin(a)*60,16,0,6.28);x.fill()}x.restore()}
function building(cx,by,s,p,k=0){if(p<=0)return;x.save();x.translate(cx,by);x.scale(s,s);x.globalAlpha=ss(p);const n=10;for(let i=0;i<n;i++){const q=ss((p*12-i)/1.5);if(q<=0)continue;x.fillStyle=k?'rgba(40,36,56,.85)':'rgba(70,80,100,.8)';x.fillRect(-90,-(i+1)*86,180,86*q-4);
  x.fillStyle=k?'rgba(255,210,120,.7)':'rgba(220,235,250,.7)';for(let w=0;w<3;w++)x.fillRect(-70+w*52,-(i+1)*86+22,32,36*q)}x.restore()}
let _SL=null;function smallLingaC(){if(_SL)return _SL;const [c,g]=mk(120,110);g.fillStyle='#55555c';g.beginPath();g.ellipse(60,92,54,14,0,0,6.28);g.fill();g.fillStyle='#6a6a72';g.fillRect(6,78,108,14);
  const gr=g.createLinearGradient(38,0,82,0);gr.addColorStop(0,'#5a5a62');gr.addColorStop(1,'#1e1e22');g.fillStyle=gr;g.beginPath();g.moveTo(38,80);g.lineTo(38,30);g.quadraticCurveTo(60,4,82,30);g.lineTo(82,80);g.closePath();g.fill();
  g.strokeStyle='#ece6d8';g.lineWidth=3;for(let k=0;k<3;k++){g.beginPath();g.moveTo(44,38+k*7);g.lineTo(76,38+k*7);g.stroke()}g.fillStyle='#c0181a';g.beginPath();g.arc(60,52,3,0,6.28);g.fill();_SL=c;return c}
function lingaField(t,top,p=1,k=0){const c=smallLingaC();let n=0;for(let r=0;r<11;r++){const y=top+r*r*7+r*26,s=.35+r*.11,cols=Math.ceil(W/(120*s*.95))+2;for(let i=0;i<cols;i++){n++;const q=ss(p*3-(hash(n)*2));if(q<=0)continue;const px=-60+i*120*s*.95+(r%2)*60*s;x.save();x.globalAlpha=q;x.drawImage(c,px-60*s,y-100*s,120*s,110*s);x.restore()}}}
function nandi(cx,by,s,t,fl=1){x.save();x.translate(cx,by);x.scale(s*fl,s);const st='#8a8478',lt='#b0aa9c',dk='#5a564e';x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,0,330,40,0,0,6.28);x.fill();
  x.fillStyle=dk;x.fillRect(-300,-60,600,60);x.fillStyle=st;x.beginPath();x.ellipse(-40,-180,260,140,0,0,6.28);x.fill();
  x.fillStyle=dk;x.beginPath();x.ellipse(-200,-70,80,40,0,0,6.28);x.ellipse(120,-70,90,40,0,0,6.28);x.fill();
  x.fillStyle=lt;x.beginPath();x.moveTo(40,-300);x.quadraticCurveTo(90,-400,150,-310);x.closePath();x.fill();
  x.fillStyle=st;x.beginPath();x.moveTo(150,-280);x.quadraticCurveTo(220,-330,260,-290);x.lineTo(300,-150);x.quadraticCurveTo(260,-110,220,-140);x.quadraticCurveTo(160,-180,150,-280);x.fill();
  x.strokeStyle=lt;x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(230,-310);x.quadraticCurveTo(220,-370,250,-390);x.moveTo(262,-300);x.quadraticCurveTo(290,-360,320,-370);x.stroke();
  x.fillStyle='#1a1814';x.beginPath();x.arc(268,-250,7,0,6.28);x.fill();x.fillStyle=dk;x.beginPath();x.ellipse(292,-160,20,14,0,0,6.28);x.fill();
  x.strokeStyle='#c9a227';x.lineWidth=10;x.beginPath();x.moveTo(170,-230);x.quadraticCurveTo(200,-160,260,-140);x.stroke();x.fillStyle='#c9a227';x.beginPath();x.arc(205,-170,14,0,6.28);x.fill();
  for(let i=0;i<9;i++){x.fillStyle=i%2?'#f08a20':'#ffd040';x.beginPath();x.arc(160+i*13,-250+i*12,9,0,6.28);x.fill()}
  x.strokeStyle=dk;x.lineWidth=12;x.beginPath();x.moveTo(-290,-200);x.quadraticCurveTo(-330,-120,-300,-60);x.stroke();x.restore()}
function gate(cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#e8dcc0';x.fillRect(-300,-420,120,420);x.fillRect(180,-420,120,420);x.fillStyle='#d8c8a0';x.fillRect(-330,-520,660,110);
  x.fillStyle='#c0392b';x.fillRect(-330,-430,660,18);x.fillStyle='#e0b020';for(let k=-3;k<=3;k++){x.beginPath();x.arc(k*90,-470,14,0,6.28);x.fill()}
  x.fillStyle='#d8c8a0';x.beginPath();x.moveTo(-200,-520);x.lineTo(0,-640);x.lineTo(200,-520);x.closePath();x.fill();x.fillStyle='#e0b020';x.fillRect(-4,-700,8,60);x.restore()}
function namePlate(cx,cy,s,p,txt){if(p<=0)return;x.save();x.globalAlpha=ss(p);x.translate(cx,cy);x.scale(s*back(cl(p)),s*back(cl(p)));x.fillStyle='#f4ecd8';rr(-130,-40,260,80,10);x.fill();x.strokeStyle='#8a6a3a';x.lineWidth=5;x.stroke();
  x.fillStyle='#3a2a1a';x.font=F(800,38);x.textAlign='center';x.textBaseline='middle';x.fillText(txt,0,3);x.restore()}
function progressBar(cx,cy,w,p,v,t){if(p<=0)return;x.save();x.globalAlpha=ss(p*2);x.fillStyle='rgba(14,12,10,.75)';rr(cx-w/2-20,cy-60,w+40,140,18);x.fill();x.fillStyle='rgba(255,255,255,.15)';rr(cx-w/2,cy-10,w,40,20);x.fill();
  const k=v*ss(p);x.fillStyle=CAPC[0];rr(cx-w/2,cy-10,Math.max(40,w*k),40,20);x.fill();x.font=F(800,34);x.fillStyle='#F7EBD3';x.textAlign='left';x.fillText('लक्ष्य: 1 करोड़',cx-w/2,cy-30);x.textAlign='right';x.fillText(Math.round(k*100)+'%',cx+w/2,cy-30);x.restore()}
function heldLinga(L,cx,feet,h,s=1){const [ax,ay]=handPos(L,cx,feet,h,0),[bx,by]=handPos(L,cx,feet,h,1);const mx=(ax+bx)/2,my=(ay+by)/2;const c=smallLingaC();const k=h/600*s*1.5;x.drawImage(c,mx-60*k,my-80*k,120*k,110*k);return [mx,my]}
function year(v,cx,cy,size,p,col){if(p<=0)return;const n=Math.round(1900+(v-1900)*ss(p));x.save();x.globalAlpha=ss(p*3);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=24;x.fillStyle=col||CAPC[0];x.fillText(n,cx,cy);x.restore()}
function qMark(cx,cy,lt,size=150){x.save();x.font=F(900,size);x.textAlign='center';x.fillStyle=CAPC[0];x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=18;x.globalAlpha=ss((lt-.3)/.4);x.fillText('?',cx+Math.sin(lt*3)*8,cy);x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(2),b=R(1);kb(lt,T,1.12,1.0,540,1000,540,960,()=>{dSky(t,0);ground(0,1300);building(860,1400,.95,(lt-b+.2)/1.4);bigLinga(400,1420,.88,t,.4);putLive(LV.du,lt,t,700,1370,230,1)});
  countTo(108,' फ़ुट',540,480,130,lt/1.5);if(lt>b)lab('≈ 10 मंज़िल',860,560,50,(lt-b)/.3,CAPC[1]);tape(lt<b?'108 फ़ुट का शिवलिंग!':'10 मंज़िल जितना ऊँचा!',540,250,70,cl(.4+lt/.25))}
function S2(lt,t){const T=R(5)-R(2),f=R(3)-R(2);kb(lt,T,1.0,1.08,540,960,540,920,()=>{dSky(t,0);ground(0,1200);lingaField(t,1160,lt<f?0:(lt-f)/1.6);bigLinga(260,1330,.62,t);nandi(700,1500,.95,t,-1)});
  if(lt<f+.3)countTo(35,' फ़ुट नंदी',540,480,110,lt/1.0);else countTo(100000,'+ शिवलिंग',540,480,86,(lt-f)/1.6,CAPC[1]);tape(lt<f?'सामने 35 फ़ुट के नंदी':'चारों ओर — लाखों!',540,250,68,cl(lt/.25))}
function S3(lt,t){const T=R(7)-R(5);kb(lt,T,1.14,1.0,540,1100,540,1060,()=>{dSky(t,1);ground(1,1150);lingaField(t,1130,1,1);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,W,H)});
  countTo(10000000,'',540,640,124,(lt-.2)/(R(6)-R(5)+1.6));if(lt>R(6)-R(5))lab('एक करोड़ — लक्ष्य!',540,800,56,(lt-(R(6)-R(5)))/.3,CAPC[0]);tape(lt<R(6)-R(5)?'और लक्ष्य है…':'पूरे एक करोड़ शिवलिंग!',540,250,68,cl(lt/.25))}
function S4(lt,t){const T=R(9)-R(7),m=R(8)-R(7)+.2;
  if(lt<m){dSky(t,0);x.fillStyle='rgba(20,16,24,.6)';x.fillRect(0,0,W,H);indiaMap(540,860,640,lt/.9,[.43,.80],'कोलार • कर्नाटक');tape('कर्नाटक',540,250,78,cl(lt/.25));return}
  const l=lt-m;kb(l,T-m+.4,1.16,1.0,540,900,540,960,()=>{dSky(t,0);ground(0,1240);bigLinga(540,1200,.5,t,.3);gate(540,1330,1.0);putLive(LV.dn,l,t,880,1500,460,1)});tape('कोटिलिंगेश्वर मंदिर',540,250,74,cl(l/.25))}
function S5(lt,t){const T=R(11)-R(9);kb(lt,T,1.0,1.06,540,940,540,900,()=>{dSky(t,0);ground(0,1220);lingaField(t,1180,1);putLive(LV.mn,lt,t,300,1500,580,1)});
  x.save();x.globalAlpha=ss((lt-.2)/.4);x.font=F(800,120);x.textAlign='center';x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=22;x.fillText('ಕೋಟಿ',780,640);x.restore();
  factCard('1','कोटि = करोड़ (कन्नड़)',540,430,(lt-.4)/.4,44);tape(lt<R(10)-R(9)?'कन्नड़ में कोटि…':'इसी से नाम!',540,250,72,cl(lt/.25))}
function S6(lt,t){const T=R(13)-R(11);kb(lt,T,1.0,1.1,540,820,540,760,()=>{dSky(t,0);ground(0,1200);lingaField(t,1160,1);bigLinga(800,1260,.42,t);putLive(LV.dq,lt,t,380,1500,700,1)});
  qMark(880,500,lt);tape(lt<R(12)-R(11)?'तो एक ही जगह…':'लाखों शिवलिंग कैसे?',540,250,72,cl(lt/.25))}
function S7(lt,t){const T=R(18)-R(13),h=R(14)-R(13),c=R(15)-R(13);kb(lt,T,1.08,1.0,540,880,540,940,()=>{dSky(t,1);ground(1,1220);lingaField(t,1180,1,1);putLive(LV.dh,lt,t,540,1500,660,1);const [mx,my]=heldLinga(LV.dh,540,1500,660);if(lt>h){x.save();x.globalCompositeOperation='screen';glowAt(mx,my-40,180,'rgba(255,200,120,.5)');x.restore()}});
  if(lt>h)lab('हर भक्त के हाथ में',540,470,54,(lt-h)/.3,CAPC[0]);tape(lt<h?'क्योंकि जवाब…':(lt<c?'हर भक्त के हाथ में!':(lt<R(16)-R(13)?'गिनती का अंदाज़ा? कमेंट करें':'विशाल मंदिरों के किस्से')),540,250,lt<c?70:60,cl(lt/.25))}
function S8(lt,t){const T=R(21)-R(18),y=R(19)-R(18),s=R(20)-R(18);kb(lt,T,1.06,1.0,540,920,540,960,()=>{dSky(t,0);ground(0,1240);putLive(lt<s?LV.swh:LV.sw,lt<s?lt:lt-s,t,400,1500,620,1);if(lt<s)heldLinga(LV.swh,400,1500,620);else{const c=smallLingaC();x.drawImage(c,700,1300,180,165)}});
  year(1980,780,540,120,(lt-y+.4)/1.0);if(lt>s)lab('स्वामी सांभ शिव मूर्ति',540,700,46,(lt-s)/.3,CAPC[0]);tape(lt<y?'इस मंदिर की नींव…':(lt<s?'1980 में पड़ी':'पहला शिवलिंग'),540,250,72,cl(lt/.25))}
function S9(lt,t){const T=R(25)-R(21),d=R(22)-R(21),n=R(24)-R(21);kb(lt,T,1.08,1.0,540,900,540,960,()=>{dSky(t,0);ground(0,1220);lingaField(t,1180,1);putLive(LV.dh,lt,t,300,1500,600,1);heldLinga(LV.dh,300,1500,600);putLive(LV.mn,lt,t,620,1500,540,1);putLive(LV.k,lt,t,880,1500,400,1)});
  namePlate(300,1220,1,(lt-n)/.4,'शर्मा परिवार');if(lt>d)factCard('2','कोई भी भक्त — शिवलिंग दान',540,430,(lt-d)/.4,40);tape(lt<d?'यहाँ कोई भी भक्त…':(lt<n?'शिवलिंग दान कर सकता है':'उसके नाम के साथ!'),540,250,64,cl(lt/.25))}
function S10(lt,t){const T=R(28)-R(25),c=R(26)-R(25);kb(lt,T,1.14,1.0,540,1080,540,1020,()=>{dSky(t,1);ground(1,1120);lingaField(t,1100,1,1);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,0,W,H)});
  countTo(9000000,'+',540,640,124,(lt-c+.2)/(R(27)-R(26)+.3));lab('कर्नाटक पर्यटन के अनुसार',540,800,40,(lt-.3)/.3,'#F7EBD3');tape(lt<c?'कर्नाटक पर्यटन…':'90 लाख से ज़्यादा!',540,250,72,cl(lt/.25))}
function S11(lt,t){const T=R(32)-R(28),a=R(29)-R(28),s=R(30)-R(28);kb(lt,T,1.0,1.08,540,960,540,900,()=>{dSky(t,1);ground(1,1300);lingaField(t,1290,1,1);bigLinga(540,1440,.92,t,.6)});
  if(lt>a)lab('एशिया के सबसे बड़े में',540,470,50,(lt-a)/.3,CAPC[1]);progressBar(540,620,720,(lt-s)/.8,.9,t);tape(lt<s?'बीच का विशाल लिंग':'करोड़ का सपना — जारी',540,250,68,cl(lt/.25))}
function S12(lt,t){const T=R(34)-R(32);kb(lt,T,1.0,1.08,540,860,540,800,()=>{dSky(t,1);ground(1,1240);bigLinga(540,1250,.42,t,.5);putLive(LV.swn,lt,t,280,1500,600,1);putLive(LV.dn,lt,t,810,1500,580,1)});
  qMark(540,520,lt,120);tape(lt<R(33)-R(32)?'एक करोड़ का सपना…':'ये बात पता थी?',540,250,72,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{dSky(t,1);ground(1,1240);lingaField(t,1200,1,1);for(let i=0;i<6;i++)diya(120+i*170,1300+(i%2)*40,1.0,t,i);bigLinga(540,1260,.44,t,.6);putLive(LV.sw,9,t,280,1500,600,1);putLive(LV.mn,9,t,810,1500,570,1)},{cmt:'ॐ नमः शिवाय',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(34)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(5),f:S3,tr:'match',d:.5},{at:R(7),f:S4,tr:'iris2',d:.6},{at:R(9),f:S5,tr:'leak',d:.5},{at:R(11),f:S6,tr:'push',d:.5},{at:R(13),f:S7,tr:'dip',d:.5},
  {at:R(18),f:S8,tr:'fade',d:.6},{at:R(21),f:S9,tr:'whip',d:.4},{at:R(25),f:S10,tr:'push',d:.5},{at:R(28),f:S11,tr:'leak',d:.5},{at:R(32),f:S12,tr:'iris2',d:.6},{at:R(34),f:OUT,tr:'match',d:.5}];
function events(){ev(0,'drone',.45);ev(.1,'hit',.6);ev(R(1),'boom',.6);ev(R(1)+.2,'riser',.4);ev(R(2)-.3,'whoosh',.4);ev(R(2)+.2,'stone',.5);ev(R(3),'hit',.55);ev(R(4),'sparkle',.45);ev(R(5)-.2,'whoosh',.35);ev(R(5),'riser',.5);ev(R(6)+1.4,'boom',.65);
  ev(R(7)-.3,'whoosh',.4);ev(R(7)+.5,'tick',.4);ev(R(8),'bell',.5);ev(R(9)-.3,'whoosh',.35);ev(R(9)+.4,'stamp',.4);ev(R(10),'hit',.5);ev(R(11)-.3,'whoosh',.35);ev(R(12),'hit',.55);ev(R(13),'drone',.45);ev(R(14),'sparkle',.45);ev(R(15),'tick',.4);ev(R(16),'pop',.4);
  ev(R(18)-.3,'whoosh',.35);ev(R(19),'tick',.4);ev(R(19)+.6,'stamp',.45);ev(R(20),'stone',.5);ev(R(20)+.1,'bell',.4);ev(R(21)-.3,'whoosh',.35);ev(R(22),'hit',.45);ev(R(24),'pop',.5);ev(R(25)-.3,'whoosh',.35);ev(R(26),'riser',.45);ev(R(27),'boom',.6);
  ev(R(28)-.3,'whoosh',.35);ev(R(29),'hit',.5);ev(R(30),'swell',.45);ev(R(31),'tick',.4);ev(R(32)-.3,'whoosh',.35);ev(R(33),'tick',.4);outroHumanEv(R(34),{c:.5})}
