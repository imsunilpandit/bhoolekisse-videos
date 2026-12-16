var BIGF=1,CAPY=1420;
// 26 Vivah Panchami / Mithila — trend26. PALETTE: Madhubani vermilion + turmeric yellow + leaf green on deep indigo night. Signature: Madhubani double-line border frames the wedding moments; marigold petals.
TONE={warm:'rgba(255,140,80,.12)',shadow:'rgba(40,20,70,.22)',k:1};CAPC=['#FFD23F','#FF7A59'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[19],OUTRO=P[35];
KEYW=['राम','सीता','शादी','बेटी','मिथिला','विवाह','पंचमी!','धनुष','टूट','वनवास','रावण','रिवाज़','परहेज़','शुभ','जनकपुर'];
const RAM=person({skin:'#4a6a9a',top:'bare',bottom:'dhoti',botCol:'#f0b020',border:'#b81e18',crown:mukut('#e0b020','#b0182a'),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4e3b0',prop:PROP.bow});
const RAMn=person({skin:'#4a6a9a',top:'bare',bottom:'dhoti',botCol:'#f0b020',border:'#b81e18',crown:mukut('#e0b020','#b0182a'),kundal:1,necklace:'#d4a017',garland:1,armband:'#d4a017',hair:RH.short('#0e0c10'),tilak:'#f4e3b0'});
const SITA=person({female:1,skin:'#e0a878',top:'blouse',topCol:'#b8102a',bottom:'saree',botCol:'#d8202a',border:'#f0c020',pallu:'#f0a020',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),necklace:'#d4a017',bindi:1,crown:tiara(),bangle:'#d4a017'});
const SITAv=person({female:1,skin:'#e0a878',top:'blouse',topCol:'#c88a3a',bottom:'saree',botCol:'#d8a050',border:'#7a5020',pallu:'#c89040',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1});
const JANAK=person({skin:'#c08a5e',top:'kurta',topCol:'#f0e0b0',bottom:'dhoti',botCol:'#f0d080',border:'#b81e18',crown:mukut('#d4a017','#1a6a8a'),beard:'#d8d0c8',mous:'#d8d0c8',hair:RH.short('#d8d0c8'),necklace:'#d4a017',shawl:'#8a1a2a',tilak:'#c0392b'});
const MAA=person({female:1,skin:'#b8865e',top:'blouse',topCol:'#1a6a3a',bottom:'saree',botCol:'#f0c020',border:'#c0392b',pallu:'#d8a020',hair:RH.bun('#14100c'),hairBack:RH.bunBack('#14100c'),bindi:1,bangle:'#c0392b'});
const BETI=person({female:1,skin:'#c8946a',top:'blouse',topCol:'#c0392b',bottom:'saree',botCol:'#e83a5a',border:'#f0c020',pallu:'#f06a3a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),bindi:1,necklace:'#d4a017',bangle:'#d4a017'});
const DHOL=person({skin:'#8a5a38',top:'kurta',topCol:'#f0c020',bottom:'dhoti',botCol:'#f4eee0',crown:turban('#d8202a'),mous:'#14100c',hair:RH.short('#14100c')});
const LV={};
function setup(){
  LV.ram=LIVE(RAM,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.7)),t,1,.5));
  LV.ramN=LIVE(RAMn,(lt,t)=>idle({rsh:.3,rel:-.5,lsh:.2,lel:-.3},t,2,.5));
  LV.ramW=LIVE(RAMn,(lt,t)=>idle({rsh:.2,rel:-.3,lsh:.25,lel:-.2,lhip:.14*Math.sin(t*4),rhip:-.14*Math.sin(t*4)},t,3,.5));
  LV.ramLift=LIVE(RAMn,(lt,t)=>idle(smoothPose({rsh:.3,rel:-.4,lsh:.3,lel:-.4},{lsh:2.3,lel:.9,rsh:2.3,rel:.9},ss((lt-.2)/.5)),t,4,.4));
  LV.sita=LIVE(SITA,(lt,t)=>idle({lsh:.45,lel:-1.7,rsh:.4,rel:-1.6,head:-.12},t,5,.6));
  LV.sitaG=LIVE(SITA,(lt,t)=>idle(smoothPose({lsh:.3,lel:-1.2,rsh:.3,rel:-1.2},{lsh:.75,lel:-1.9,rsh:.75,rel:-1.9},ss((lt-.5)/.8)),t,6,.5));
  LV.sitaV=LIVE(SITAv,(lt,t)=>idle({lsh:.3,lel:-.4,rsh:.35,rel:-.5,head:-.1,lhip:.12*Math.sin(t*4),rhip:-.12*Math.sin(t*4)},t,7,.6));
  LV.sitaS=LIVE(SITAv,(lt,t)=>idle({lsh:.4,lel:-1.9,rsh:.4,rel:-1.9,head:.25},t,8,.5));
  LV.janak=LIVE(JANAK,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.6)/.6)),t,9,.5));
  LV.maa=LIVE(MAA,(lt,t)=>idle({head:-.1,rsh:.5,rel:-1.4,lsh:.3,lel:-.4},t,10,.6));
  LV.maaNo=LIVE(MAA,(lt,t)=>idle({head:.18*Math.sin(t*3),rsh:.9,rel:-.6,lsh:.2},t,11,.6));
  LV.beti=LIVE(BETI,(lt,t)=>idle({lsh:.4,lel:-1.8,rsh:.4,rel:-1.8,head:.2},t,12,.5));
  LV.dhol=LIVE(DHOL,(lt,t)=>idle({rsh:.6+.35*Math.sin(t*9),rel:-1.2,lsh:.6+.35*Math.sin(t*9+2),lel:-1.2},t,13,.6))}
// ---- world ----
function night(t,warm){skyV(warm?['#1a1040','#4a1a5a','#a83a4a','#f08a4a']:['#0e0a2a','#1a1a4a','#3a2a5a','#6a3a5a']);glowAt(820,520,300,warm?'rgba(255,190,110,.4)':'rgba(240,230,200,.25)');motes(t,30,'rgba(255,220,150,')}
function floor(col='#8a3a22'){x.fillStyle=col;x.fillRect(-300,1380,W+600,900);x.fillStyle='rgba(255,210,80,.18)';for(let i=0;i<10;i++){x.beginPath();x.ellipse(i*120,1480+(i%2)*90,40,14,0,0,6.28);x.fill()}x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-300,1380,W+600,8)}
function mborder(a=1,col='#FFD23F'){if(a<=0)return;x.save();x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=8;x.strokeRect(34,34,W-68,H-68);x.strokeStyle='#d8202a';x.lineWidth=5;x.strokeRect(54,54,W-108,H-108);
  x.fillStyle=col;for(let i=0;i<18;i++){const px=70+i*(W-140)/17;x.beginPath();x.moveTo(px,44);x.lineTo(px+12,58);x.lineTo(px,72);x.lineTo(px-12,58);x.closePath();x.fill();x.beginPath();x.moveTo(px,H-44);x.lineTo(px+12,H-58);x.lineTo(px,H-72);x.lineTo(px-12,H-58);x.closePath();x.fill()}x.restore()}
function garlands(t,y=120){for(let k=0;k<5;k++){x.strokeStyle=k%2?'#f0a020':'#e8501a';x.lineWidth=14;x.beginPath();for(let i=0;i<=24;i++){const px=-60+i*50,py=y+k*6+Math.sin(i/24*Math.PI)*(60+k*12)+Math.sin(t*1.5+i)*3;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
  for(let i=0;i<12;i++){const px=40+i*92,sw=Math.sin(t*1.2+i)*6;x.strokeStyle='#e8701a';x.lineWidth=10;x.beginPath();x.moveTo(px,y);x.lineTo(px+sw,y+180+(i%3)*50);x.stroke()}}
function mandap(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#c8902a';for(const px of[-330,330]){x.fillRect(px-18,-620,36,620);x.fillStyle='#e0b040';x.fillRect(px-26,-640,52,22);x.fillStyle='#c8902a'}
  x.fillStyle='#b81e18';x.beginPath();x.moveTo(-400,-620);x.quadraticCurveTo(0,-820,400,-620);x.closePath();x.fill();x.fillStyle='#f0c020';for(let i=0;i<9;i++){x.beginPath();x.arc(-320+i*80,-628,14,0,6.28);x.fill()}
  for(let i=0;i<8;i++){x.strokeStyle=i%2?'#f0a020':'#e8501a';x.lineWidth=10;const px=-330+i*94;x.beginPath();x.moveTo(px,-620);x.lineTo(px+Math.sin(t+i)*5,-420);x.stroke()}
  diya(-120,-30,14,t,1);diya(120,-30,14,t,2);x.restore()}
function petals(t,n=40,a=1){x.save();x.globalAlpha=a;for(let i=0;i<n;i++){const px=(hash(i)*W+Math.sin(t*.8+i)*40+W)%W,py=((hash(i+7)*H+t*(90+hash(i+3)*80))%(H+100))-50;x.fillStyle=i%3?'#f39a1e':'#e8501a';x.save();x.translate(px,py);x.rotate(t*2+i);x.beginPath();x.ellipse(0,0,12,7,0,0,6.28);x.fill();x.restore()}x.restore()}
function janakiMandir(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#f2ece2';x.fillRect(-380,-300,760,300);x.fillStyle='#dcd2c2';for(let i=0;i<7;i++){x.beginPath();x.moveTo(-320+i*107,0);x.lineTo(-320+i*107,-170);x.quadraticCurveTo(-320+i*107+40,-230,-320+i*107+80,-170);x.lineTo(-320+i*107+80,0);x.fill()}
  for(const [px,r,h] of[[-300,70,-300],[300,70,-300],[-150,60,-300],[150,60,-300],[0,130,-300]]){x.fillStyle='#f8f4ec';x.beginPath();x.ellipse(px,h-r*.6,r,r*1.1,0,Math.PI,0);x.fill();x.fillRect(px-r,h-r*.6,r*2,r*.6);x.fillStyle='#e8b020';x.fillRect(px-3,h-r*1.9,6,r*.3)}
  x.fillStyle='#ff9a2a';x.beginPath();x.moveTo(0,-460);x.lineTo(60,-440);x.lineTo(0,-420);x.fill();x.restore()}
function dhanush(cx,cy,s,brk=0,t=0){x.save();x.translate(cx,cy);x.scale(s,s);const sh=brk>0?(1-brk)*Math.sin(t*60)*4:0;
  for(const side of[-1,1]){x.save();if(brk>0){x.translate(0,0);x.rotate(side*brk*.6);x.translate(side*brk*80,brk*40)}x.strokeStyle='#5a3414';x.lineWidth=30;x.lineCap='round';x.beginPath();x.moveTo(sh,0);x.quadraticCurveTo(side*200,-140,side*380,40);x.stroke();
    x.strokeStyle='#d4a017';x.lineWidth=8;for(let k=1;k<4;k++){const u=k/4;x.beginPath();x.arc(side*380*u,-100*Math.sin(u*Math.PI)+u*40*u,18,0,6.28);x.stroke()}x.restore()}
  if(brk<=0){x.strokeStyle='rgba(240,230,200,.9)';x.lineWidth=4;x.beginPath();x.moveTo(-380,40);x.lineTo(380,40);x.stroke()}
  if(brk>0&&brk<.6){x.save();x.globalAlpha=1-brk/.6;glowAt(0,0,400,'rgba(255,240,180,.9)');x.restore()}x.restore()}
function forest(t,dusk){skyV(dusk?['#2a1a3a','#6a3a4a','#c86a3a','#f0a050']:['#2a4a3a','#4a7a5a','#a8c08a']);ridge(1100,90,4,'#2a3a2a',0,t);pineForest(1250,'#1e3020',16,5,1.1);x.fillStyle='#4a5a2a';x.fillRect(-300,1380,W+600,900);x.fillStyle='rgba(0,0,0,.15)';for(let i=0;i<8;i++)x.fillRect(-300,1400+i*70,W+600,3)}
function aangan(t){x.fillStyle='#e8d0a0';x.fillRect(0,0,W,1380);x.fillStyle='#c8a070';x.fillRect(0,1050,W,330);
  // madhubani wall painting: fish + sun
  x.save();x.strokeStyle='#d8202a';x.lineWidth=6;x.fillStyle='#FFD23F';x.beginPath();x.arc(540,620,110,0,6.28);x.fill();x.stroke();for(let i=0;i<16;i++){const a=i/16*6.28+t*.2;x.beginPath();x.moveTo(540+Math.cos(a)*125,620+Math.sin(a)*125);x.lineTo(540+Math.cos(a)*170,620+Math.sin(a)*170);x.stroke()}
  for(const [px,f] of[[120,1],[960,-1]]){x.save();x.translate(px,600+Math.sin(t*2+px)*8);x.scale(f*.7,.7);x.fillStyle='#1a6a3a';x.beginPath();x.ellipse(0,0,90,40,0,0,6.28);x.fill();x.beginPath();x.moveTo(80,0);x.lineTo(140,-40);x.lineTo(140,40);x.closePath();x.fill();x.fillStyle='#FFD23F';x.beginPath();x.arc(-50,-6,9,0,6.28);x.fill();x.restore()}x.restore();
  floor('#a8683a')}
function weddingCard(cx,cy,p,cross){if(p<=0)return;const k=back?back(cl(p)):ss(p);x.save();x.translate(cx,cy);x.rotate(-.08);x.scale(k,k);x.fillStyle='#f8e8c0';rr(-170,-120,340,240,16);x.fill();x.strokeStyle='#d8202a';x.lineWidth=6;x.stroke();x.font=F(800,46);x.fillStyle='#b81e18';x.textAlign='center';x.textBaseline='middle';x.fillText('शुभ विवाह',0,-30);x.font=F(700,30);x.fillText('॥ श्री गणेशाय नमः ॥',0,40);
  if(cross>0){x.strokeStyle='#E23B3B';x.lineWidth=16;x.lineCap='round';const c=ss(cross);x.beginPath();x.moveTo(-150,-100);x.lineTo(-150+300*c,-100+200*c);x.stroke();if(cross>.5){const c2=ss((cross-.5)*2);x.beginPath();x.moveTo(150,-100);x.lineTo(150-300*c2,-100+200*c2);x.stroke()}}x.restore()}
// ---- scenes ----
function S1(lt,t){kb(lt,R(3),1.12,1.0,540,960,540,1000,()=>{night(t,1);mandap(540,1380,1.25,t);floor();putLive(LV.maaNo,lt,t,330,1500,600,1);putLive(LV.beti,lt,t,760,1500,560,1)});garlands(t,60);mborder(.85);
  tape(lt<R(1)?'राम-सीता विवाह का दिन…':'बेटी की शादी नहीं!',540,250,66,cl(lt/.25));weddingCard(540,560,(lt-(R(2)))/.4,(lt-R(2)-.4)/.5)}
function S2(lt,t){const k=lt*70;night(t,1);x.save();x.translate(-k%400,0);for(let i=0;i<5;i++){x.fillStyle='rgba(60,20,40,.8)';x.fillRect(i*400-200,820,300,560);x.fillStyle='rgba(255,200,110,.5)';x.fillRect(i*400-140,900,60,90);x.fillRect(i*400-20,900,60,90)}x.restore();floor('#6a3a2a');
  for(let i=0;i<14;i++){const px=(i*90-k*1.4)%(W+200);x.fillStyle=i%2?'#ffd23f':'#ff7a59';x.beginPath();x.arc(px<-100?px+W+200:px,760+Math.sin(t*3+i)*10,10,0,6.28);x.fill()}
  putLive(LV.ramW,lt,t,700,1500,620,1);putLive(LV.dhol,lt,t,300,1500,540,1);{const [cx,f,h]=bigT(300,1500,540);x.save();x.fillStyle='#b81e18';x.beginPath();x.ellipse(cx,f-h*.44,h*.12,h*.08,0,0,6.28);x.fill();x.strokeStyle='#f0c020';x.lineWidth=5;x.stroke();x.restore()}
  petals(t,30);tape(lt<R(4)-R(3)?'उसी दिन…':(lt<R(5)-R(3)?'ढोल बजते हैं':'राम की बारात!'),540,250,70,cl(lt/.25))}
function S3(lt,t){kb(lt,R(8)-R(6),1.0,1.12,540,1000,540,900,()=>{night(t,0);janakiMandir(540,1180,1.05,t);floor('#c8a070');putLive(LV.sita,lt,t,540,1500,620,1)});mborder(.6);
  tape(lt<R(7)-R(6)?'ये रिवाज़ सबसे ज़्यादा…':'सीता जी के मायके में!',540,250,64,cl(lt/.25))}
function S4(lt,t){const T9=R(9)-R(8);night(t,1);x.fillStyle='rgba(20,10,30,.35)';x.fillRect(0,0,W,H);
  if(lt<T9+.3){indiaMap(540,860,620,lt/1.0,[.64,.37],'मिथिला • बिहार–नेपाल');tape('मिथिला',540,250,80,cl(lt/.25))}
  else{const l=lt-T9;kb(l,4,1.0,1.1,540,1000,540,960,()=>{aangan(t);for(let i=0;i<7;i++)diya(180+i*120,1420+(i%2)*40,16,t,i);putLive(LV.maa,l,t,360,1500,560,1);putLive(LV.beti,l,t,740,1500,540,1)});
    tape(l<R(10)-R(9)?'मार्गशीर्ष की…':'विवाह पंचमी!',540,250,74,cl(l/.25));lab('राम–सीता विवाह का उत्सव',540,420,46,(l-.5)/.4,'#FFD23F')}}
function S5(lt,t){const kk=1+.05*ss(lt/3);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);night(t,0);
  x.save();x.beginPath();x.rect(0,0,540,H);x.clip();mandap(540,1380,.9,t);floor();x.restore();x.save();x.beginPath();x.rect(540,0,540,H);x.clip();aangan(t);putLive(LV.maaNo,lt,t,820,1500,600,1);x.restore();x.restore();
  x.fillStyle='rgba(255,255,255,.7)';x.fillRect(536,500,8,900);lab('सबसे शुभ दिन',270,1180,44,lt/.4,'#FFD23F');lab('बेटी की शादी? ना',810,560,40,(lt-.4)/.4);qmarks(lt,[[540,760,-.1]]);
  tape('परहेज़ क्यों?',540,250,78,cl(lt/.25))}
function S6(lt,t){const kk=1+.08*ss(lt/3);x.save();x.translate(540,900);x.scale(kk,kk);x.translate(-540,-900);x.fillStyle='#120a20';x.fillRect(0,0,W,H);glowAt(540,760,600,'rgba(255,150,90,.35)');halo(540,640,190,t);floor('#3a1a2a');putLive(LV.sita,lt,t,540,1500,640,1);x.restore();mborder(.5,'#FF7A59');
  tape('जवाब…',540,250,72,cl(lt/.25));if(lt>R(14)-R(13))lab('सीता जी के जीवन में',540,420,50,(lt-(R(14)-R(13)))/.35,'#FFD23F')}
function S7(lt,t){kb(lt,R(19)-R(15),1.0,1.1,540,1000,540,960,()=>{night(t,1);mandap(540,1380,1.1,t);floor();putLive(LV.ramN,lt,t,360,1500,620,1);putLive(LV.sitaG,lt,t,740,1500,580,1)});petals(t,25,.8);garlands(t,40);
  tape(lt<R(16)-R(15)?'आप क्या सोचते हैं?':(lt<R(18)-R(15)?'कमेंट करें':'सब्सक्राइब करें!'),540,250,66,cl(lt/.25))}
function court(t){x.fillStyle='#3a1a22';x.fillRect(0,0,W,H);glowAt(540,600,700,'rgba(255,180,90,.3)');for(const px of[120,960]){x.fillStyle='#c8902a';x.fillRect(px-30,300,60,1080);x.fillStyle='#e0b040';x.fillRect(px-40,300,80,30)}
  x.fillStyle='#8a1a2a';x.fillRect(160,280,760,40);for(let i=0;i<6;i++){x.fillStyle=i%2?'#f0a020':'#e8501a';x.beginPath();x.ellipse(220+i*130,330,50,24,0,0,Math.PI);x.fill()}floor('#5a2a22')}
function S8(lt,t){kb(lt,R(22)-R(19),1.05,1.0,540,980,540,1000,()=>{court(t);dhanush(560,1000,.9+.03*Math.sin(t*2),0,t);putLive(LV.janak,lt,t,300,1500,600,1)});
  tape('जनकपुर में शर्त…',540,250,70,cl(lt/.25));factCard('1','शिव का धनुष चढ़ाओ',470,520,(lt-(R(20)-R(19)))/.4,40);factCard('2','वही सीता से विवाह!',470,640,(lt-(R(21)-R(19)))/.4,40)}
function S9(lt,t){const tb=R(24)-R(22);const brk=cl((lt-tb)/.8);const shake=lt>tb&&lt<tb+.4?Math.sin(t*80)*12:0;x.save();x.translate(shake,0);
  kb(lt,R(25)-R(22),1.0,1.12,540,960,540,900,()=>{court(t);putLive(LV.ramLift,lt,t,540,1500,640,1);dhanush(540,620-80*ss(lt/1.2),.95,brk,t)});x.restore();
  if(brk>0)petals(t,40,ss(brk*2));tape(lt<R(23)-R(22)?'राम ने डोरी खींची…':'धनुष टूट गया!',540,250,72,cl(lt/.25))}
function S10(lt,t){const T1=R(27)-R(25),T2=R(28)-R(25);kb(lt,R(29)-R(25),1.0,1.08,540,1000,600,960,()=>{forest(t,lt>T1);
  if(lt<T1){putLive(LV.ramW,lt,t,380,1500,600,1);putLive(LV.sitaV,lt,t,720,1500,560,1)}else{putLive(LV.sitaS,lt,t,600,1500,600,1);x.save();x.globalAlpha=.5*ss((lt-T1)/.6);const gg=x.createLinearGradient(0,0,W,0);gg.addColorStop(0,'rgba(120,10,20,.9)');gg.addColorStop(.6,'rgba(60,0,10,0)');x.fillStyle=gg;x.fillRect(0,0,W,H);x.restore()}});
  tape('शादी के बाद…',540,250,66,cl(lt/.25));factCard('1','वनवास',330,380,(lt-(R(26)-R(25)))/.35,44);factCard('2','रावण का हरण',330,490,(lt-T1)/.35,44);factCard('3','राम से बिछड़ना',330,600,(lt-T2)/.35,44)}
function S11(lt,t){kb(lt,R(31)-R(29),1.08,1.0,540,940,540,1000,()=>{aangan(t);putLive(LV.maa,lt,t,400,1500,600,1);putLive(LV.beti,lt,t,700,1500,560,1)});
  tape(lt<R(30)-R(29)?'कुछ मैथिल परिवार कहते हैं…':'बेटी को ऐसा दुख न मिले',540,250,60,cl(lt/.25))}
function book(cx,cy,p,t){if(p<=0)return;x.save();x.globalAlpha=ss(p);x.translate(cx,cy);x.fillStyle='#8a1a22';rr(-180,-120,360,240,10);x.fill();x.fillStyle='#f4ead0';rr(-165,-105,160,210,6);x.fill();rr(5,-105,160,210,6);x.fill();x.fillStyle='rgba(80,40,20,.5)';for(let i=0;i<6;i++){x.fillRect(-150,-80+i*30,130,6);x.fillRect(20,-80+i*30,130,6)}x.restore()}
function S12(lt,t){const T=R(32)-R(31);night(t,1);floor('#6a2a2a');putLive(LV.maa,lt,t,540,1500,600,1);
  book(540,560,lt/.4,t);if(lt>.5){x.save();x.globalAlpha=ss((lt-.5)/.3);x.strokeStyle='#E23B3B';x.lineWidth=14;x.beginPath();x.moveTo(380,460);x.lineTo(700,660);x.stroke();x.restore()}
  if(lt>T){const p=ss((lt-T)/.4),pul=1+.06*Math.sin(t*6);x.save();x.translate(840,820);x.scale(p*pul,p*pul);x.fillStyle='#E8505B';x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-90,-20,-50,-90,0,-45);x.bezierCurveTo(50,-90,90,-20,0,40);x.fill();x.restore()}
  tape(lt<T?'शास्त्र का नियम नहीं':'एक भावुक रिवाज़',540,250,68,cl(lt/.25))}
function S13(lt,t){kb(lt,R(35)-R(33),1.0,1.1,540,980,540,920,()=>{night(t,1);mandap(540,1380,1.2,t);floor();putLive(LV.ramN,lt,t,380,1500,620,1);putLive(LV.sitaG,lt,t,720,1500,580,1)});petals(t,45);mborder(.9);
  tape(lt<R(34)-R(33)?'ये रिवाज़…':'आपको पता था?',540,250,72,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{night(t,1);mandap(540,1380,1.2,t);floor();putLive(LV.ram,9,t,370,1500,620,1);putLive(LV.sitaG,9,t,730,1500,580,1);petals(t,30,.8)},{cmt:'जय सिया राम',c:.5,s:2.1,loop:S1,end:TOTAL+.9-R(35)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'whip',d:.4},{at:R(6),f:S3,tr:'leak',d:.5},{at:R(8),f:S4,tr:'match',d:.5},{at:R(11),f:S5,tr:'push',d:.5},{at:R(13),f:S6,tr:'iris2',d:.6},{at:R(15),f:S7,tr:'leak',d:.5},{at:R(19),f:S8,tr:'whip',d:.4},{at:R(22),f:S9,tr:'push',d:.5},{at:R(25),f:S10,tr:'dip',d:.6},{at:R(29),f:S11,tr:'match',d:.5},{at:R(31),f:S12,tr:'whip',d:.4},{at:R(33),f:S13,tr:'leak',d:.5},{at:R(35),f:OUT,tr:'push',d:.6}];
function events(){ev(0,'drone',.5);ev(.15,'hit',.6);ev(R(2),'hit',.7);ev(R(2)+.4,'boom',.45);ev(R(3)-.3,'whoosh',.4);ev(R(4),'hit',.35);ev(R(4)+.5,'hit',.3);ev(R(5),'shankh',.4);ev(R(6)-.3,'whoosh',.4);ev(R(7),'bell',.45);ev(R(8)-.3,'whoosh',.4);ev(R(9),'tick',.4);ev(R(10),'hit',.6);
  ev(R(11)-.3,'whoosh',.4);ev(R(12),'riser',.5);ev(R(13),'hit',.55);ev(R(14),'drone',.4);ev(R(15)-.3,'whoosh',.35);ev(R(19)-.3,'whoosh',.4);ev(R(19),'hit',.3);ev(R(20),'tick',.4);ev(R(21),'tick',.4);ev(R(22)-.3,'whoosh',.4);ev(R(22)+.5,'riser',.5);ev(R(24),'thunder',.7);ev(R(24)+.1,'boom',.6);
  ev(R(25)-.3,'whoosh',.4);ev(R(25),'wind',.4);ev(R(26),'tick',.4);ev(R(27),'hit',.55);ev(R(28),'tick',.4);ev(R(29)-.3,'whoosh',.35);ev(R(31)-.2,'whoosh',.4);ev(R(32),'bell',.4);ev(R(33)-.3,'whoosh',.4);ev(R(33),'shankh',.35);outroHumanEv(R(35),{c:.5})}
