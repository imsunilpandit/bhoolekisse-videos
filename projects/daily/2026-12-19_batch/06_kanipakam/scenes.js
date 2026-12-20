var BIGF=1,CAPY=1420;
// 06 Kanipakam, Chittoor — Varasiddhi Vinayaka (self-manifested idol in a well; said to keep growing) — trend26.
// PALETTE: well-water teal + temple granite + sindoor/vermilion + silver kavach. Signature: the dark stone Ganapati sitting in the well; a silver kavach outline that no longer fits.
TONE={warm:'rgba(255,170,90,.11)',shadow:'rgba(10,45,50,.22)',k:1};CAPC=['#FFB347','#7FE3D8'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[17],OUTRO=P[43];
KEYW=['मूर्ति,','बढ़','चाँदी','कवच','छोटा','कुएँ','पानी','कानिपाकम','वरसिद्धि','विनायक।','प्रकट','गणपति','तीन','भाइयों','कुदाल','अकाल','लाल-सा','फूट','नारियल','उन्नीस','चौहत्तर','झूठी','क़सम','दरबार'];
const BRO1=person({skin:'#7a4c2e',top:'bare',bottom:'dhoti',botCol:'#e8dcc4',border:'#8a3a1a',hair:RH.short('#100c0a'),mous:'#100c0a',shawl:'#c8501e',build:1.05});
const BRO2=person({skin:'#8a5a38',top:'bare',bottom:'dhoti',botCol:'#d8c8a0',border:'#2a5a8a',crown:turban('#e0a030'),mous:'#100c0a',build:1.0});
const BRO3=person({skin:'#6e4428',top:'bare',bottom:'dhoti',botCol:'#ece0c8',border:'#2a7a3a',hair:RH.short('#0c0a08'),beard:'#0c0a08',mous:'#0c0a08',build:1.05});
const BHK=person({skin:'#8a5a3a',top:'kurta',topCol:'#f0d8a0',bottom:'dhoti',botCol:'#f4ecd8',border:'#c9a227',hair:RH.short('#120e0c'),mous:'#120e0c',tilak:'#e84a1a',shawl:'#c8302a'});
const BHK2=person({female:1,skin:'#9a6a44',top:'blouse',topCol:'#2a7a6a',bottom:'saree',botCol:'#e0502a',border:'#f0c020',pallu:'#e0502a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017'});
const LV={};const DIG=(t,s)=>({rsh:.45+.25*Math.sin(t*3.2+s),rel:-1.45+.25*Math.sin(t*3.2+s),lsh:.4+.2*Math.sin(t*3.2+s),lel:-1.45,head:.15});const HOLD={rsh:.42,rel:-1.5,lsh:.4,lel:-1.5};
function setup(){LV.b1=LIVE(BRO1,(lt,t)=>idle(DIG(t,0),t,1,.6));LV.b2=LIVE(BRO2,(lt,t)=>idle(DIG(t,2),t,2,.6));LV.b3=LIVE(BRO3,(lt,t)=>idle(DIG(t,4),t,3,.6));
  LV.b1j=LIVE(BRO1,(lt,t)=>idle(smoothPose({},POSE.raise,ss((lt-.2)/.5)),t,4,.6));LV.b2j=LIVE(BRO2,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.4)/.5)),t,5,.6));LV.b3j=LIVE(BRO3,(lt,t)=>idle(smoothPose({},POSE.raise,ss((lt-.3)/.5)),t,6,.6));
  LV.b1n=LIVE(BRO1,(lt,t)=>idle(POSE.namaste,t,7,.5));LV.b2n=LIVE(BRO2,(lt,t)=>idle(POSE.namaste,t,8,.5));LV.b3n=LIVE(BRO3,(lt,t)=>idle(POSE.namaste,t,9,.5));
  LV.b1h=LIVE(BRO1,(lt,t)=>idle(Object.assign({head:.12},HOLD),t,10,.5));LV.b2h=LIVE(BRO2,(lt,t)=>idle(Object.assign({head:.1},HOLD),t,11,.5));LV.b3h=LIVE(BRO3,(lt,t)=>idle(Object.assign({head:.14},HOLD),t,12,.5));
  LV.d=LIVE(BHK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,13,.6));LV.dq=LIVE(BHK,(lt,t)=>idle({head:-.12,lsh:.3,lel:-1.6,rsh:.25,rel:-.2},t,14,.6));
  LV.ds=LIVE(BHK,(lt,t)=>idle(smoothPose({},{rsh:2.0,rel:1.1,lsh:.15,lel:.1,head:.05},ss((lt-.3)/.5)),t,15,.5));
  LV.w=LIVE(BHK2,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.5)/.6)),t,16,.6));LV.wp=LIVE(BHK2,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,17,.6))}
// ---- world ----
function ganesha(cx,by,s,t,o={}){const kav=o.kav??1,gl=o.glow??0;x.save();x.translate(cx,by);x.scale(s,s);
  if(gl>0){x.save();x.globalAlpha=gl;glowAt(0,-300,420,'rgba(255,210,120,.55)');x.strokeStyle='rgba(255,220,140,.8)';x.lineWidth=6;x.beginPath();x.arc(0,-400,190+Math.sin(t*2)*4,0,6.28);x.stroke();x.restore()}
  const st=o.col||'#3c3632',hi=shd(st,.25),lo=shd(st,-.35);const grad=(y0,y1)=>{const g=x.createLinearGradient(-160,y0,160,y1);g.addColorStop(0,hi);g.addColorStop(.5,st);g.addColorStop(1,lo);return g};
  // pedestal
  x.fillStyle='#5a4a3a';rr(-190,-62,380,62,10);x.fill();x.fillStyle='#c9a227';x.fillRect(-190,-66,380,8);
  for(let i=0;i<9;i++){x.fillStyle=i%2?'#d86a5a':'#e88a6a';x.beginPath();x.ellipse(-160+i*40,-70,22,12,0,Math.PI,0);x.fill()}
  // folded legs + belly
  x.fillStyle=grad(-140,-60);x.beginPath();x.ellipse(0,-112,170,50,0,0,6.28);x.fill();
  x.fillStyle=grad(-300,-100);x.beginPath();x.ellipse(0,-200,122,112,0,0,6.28);x.fill();
  x.strokeStyle='#e8c040';x.lineWidth=6;x.beginPath();x.ellipse(0,-150,108,30,0,.15,Math.PI-.15);x.stroke();
  // upper arms (back pair) holding ankusha / pasha
  x.lineCap='round';x.strokeStyle=st;x.lineWidth=34;x.beginPath();x.moveTo(-95,-300);x.quadraticCurveTo(-175,-300,-175,-380);x.moveTo(95,-300);x.quadraticCurveTo(175,-300,175,-380);x.stroke();
  x.fillStyle='#c9a227';x.fillRect(-180,-470,10,100);x.beginPath();x.moveTo(-175,-470);x.quadraticCurveTo(-150,-490,-160,-450);x.lineWidth=7;x.strokeStyle='#c9a227';x.stroke();
  x.strokeStyle='#e0b030';x.lineWidth=6;x.beginPath();x.arc(178,-420,26,0,6.28);x.stroke();
  // chest
  x.fillStyle=grad(-360,-250);x.beginPath();x.ellipse(0,-300,112,68,0,0,6.28);x.fill();
  // lower arms: right abhaya, left with modak
  x.strokeStyle=st;x.lineWidth=40;x.beginPath();x.moveTo(100,-290);x.quadraticCurveTo(160,-230,140,-300);x.moveTo(-100,-290);x.quadraticCurveTo(-150,-210,-90,-180);x.stroke();
  x.fillStyle=hi;x.beginPath();x.ellipse(140,-320,22,30,0,0,6.28);x.fill();x.fillStyle='#e85a3a';x.beginPath();x.arc(140,-318,7,0,6.28);x.fill();
  x.fillStyle='#c9a227';x.beginPath();x.ellipse(-80,-178,40,14,0,0,6.28);x.fill();x.fillStyle='#f4e4b0';for(let i=0;i<3;i++){x.beginPath();x.arc(-98+i*18,-192,12,0,6.28);x.fill()}
  // ears
  [-1,1].forEach(d=>{x.fillStyle=grad(-480,-340);x.beginPath();x.ellipse(d*112,-420,70,90,d*.25,0,6.28);x.fill();x.fillStyle='rgba(200,80,60,.35)';x.beginPath();x.ellipse(d*112,-420,46,64,d*.25,0,6.28);x.fill()});
  // head
  x.fillStyle=grad(-500,-340);x.beginPath();x.ellipse(0,-420,86,92,0,0,6.28);x.fill();
  // trunk (curls to his left = viewer's right)
  x.strokeStyle=st;x.lineCap='round';for(let i=0;i<5;i++){x.lineWidth=46-i*7;x.beginPath();const k=i/5;x.moveTo(0,-400+k*60);x.bezierCurveTo(-10,-300+k*10,40-k*6,-250,70-k*4,-282+k*4);x.stroke()}
  x.fillStyle=lo;x.beginPath();x.arc(72,-286,14,0,6.28);x.fill();
  x.fillStyle='#f4ecd8';x.beginPath();x.moveTo(-34,-372);x.quadraticCurveTo(-60,-340,-58,-318);x.lineTo(-48,-326);x.quadraticCurveTo(-44,-350,-24,-366);x.closePath();x.fill();
  // eyes + tilak
  [-1,1].forEach(d=>{x.fillStyle='#f6f0e2';x.beginPath();x.ellipse(d*36,-438,17,10,0,0,6.28);x.fill();x.fillStyle='#111';x.beginPath();x.arc(d*36,-438,6,0,6.28);x.fill()});
  x.fillStyle='#e8402a';x.beginPath();x.ellipse(0,-478,7,20,0,0,6.28);x.fill();x.strokeStyle='#f4f0e0';x.lineWidth=4;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-34,-462-i*9);x.lineTo(34,-462-i*9);x.stroke()}
  // crown
  x.fillStyle='#c9a227';x.beginPath();x.moveTo(-74,-490);x.lineTo(-58,-560);x.quadraticCurveTo(0,-640,58,-560);x.lineTo(74,-490);x.quadraticCurveTo(0,-505,-74,-490);x.fill();
  x.fillStyle='#b0182a';[[0,-540,10],[-36,-522,6],[36,-522,6]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,6.28);x.fill()});x.fillStyle='#e0b020';x.beginPath();x.arc(0,-626,10,0,6.28);x.fill();
  // garland
  for(let i=0;i<13;i++){const a=Math.PI*.15+i/12*Math.PI*.7;x.fillStyle=i%2?'#f08a20':'#f8d040';x.beginPath();x.arc(Math.cos(a)*100,-330+Math.sin(a)*80,11,0,6.28);x.fill()}
  // silver kavach (fixed size; the idol is drawn at o.grow inside)
  if(kav>0){x.save();x.globalAlpha=kav;const k=o.ks||1;const sg=x.createLinearGradient(-110,-300,110,-100);sg.addColorStop(0,'#f6f8fc');sg.addColorStop(.45,'#aeb6c2');sg.addColorStop(1,'#e8ecf2');
    x.fillStyle=sg;x.strokeStyle='#7a8290';x.lineWidth=3;x.beginPath();x.ellipse(0,-200,108*k,98*k,0,0,6.28);x.fill();x.stroke();
    x.strokeStyle='rgba(90,98,110,.6)';x.lineWidth=2;for(let i=0;i<3;i++){x.beginPath();x.ellipse(0,-200,(80-i*22)*k,(70-i*20)*k,0,0,6.28);x.stroke()}x.fillStyle='#d8dde6';x.beginPath();x.arc(0,-200,14*k,0,6.28);x.fill();
    x.fillStyle=sg;x.beginPath();x.moveTo(-66*k,-494);x.lineTo(-52*k,-556);x.quadraticCurveTo(0,-630,52*k,-556);x.lineTo(66*k,-494);x.quadraticCurveTo(0,-506,-66*k,-494);x.fill();x.strokeStyle='#7a8290';x.lineWidth=3;x.stroke();
    x.fillStyle='#2a6ab0';x.beginPath();x.arc(0,-540,9,0,6.28);x.fill();x.restore()}
  x.restore()}
function wellX(cx,top,bot,w,lvl,t,o={}){// cross-section of a stone well; lvl 0..1 water height fraction
  const wl=bot-(bot-top)*lvl;x.fillStyle='#1c2624';x.fillRect(cx-w/2,top,w,bot-top);
  if(lvl>0){const g=x.createLinearGradient(0,wl,0,bot);g.addColorStop(0,o.red?'rgba(190,80,60,.75)':'rgba(70,170,170,.72)');g.addColorStop(1,o.red?'rgba(90,20,20,.9)':'rgba(10,60,70,.92)');x.fillStyle=g;x.fillRect(cx-w/2,wl,w,bot-wl)}
  [-1,1].forEach(d=>{const x0=d<0?cx-w/2-70:cx+w/2;for(let r=0;r*44<bot-top+60;r++)for(let c=0;c<2;c++){x.fillStyle=shd('#8a7458',(hash(r*3+c+(d>0?50:0))-.5)*.35);rr(x0+c*36+(r%2)*8,top-40+r*44,32,40,4);x.fill()}});
  x.fillStyle='#9a8466';rr(cx-w/2-90,top-70,w+180,40,10);x.fill();
  if(lvl>0){x.strokeStyle='rgba(220,250,250,.55)';x.lineWidth=3;for(let i=0;i<3;i++){const r=(t*.6+i/3)%1;x.beginPath();x.ellipse(cx,wl,w*.45*r,8*r,0,0,6.28);x.stroke()}}}
function wellTop(cx,cy,r,t,col='rgba(60,160,160,.8)'){x.fillStyle='#8a7458';x.beginPath();x.ellipse(cx,cy,r+40,(r+40)*.35,0,0,6.28);x.fill();x.fillStyle='#2a3432';x.beginPath();x.ellipse(cx,cy,r,r*.35,0,0,6.28);x.fill();
  x.fillStyle=col;x.beginPath();x.ellipse(cx,cy+10,r*.9,r*.3,0,0,6.28);x.fill()}
function daySky(t,k=0){skyV(k?['#e8a050','#f0c070','#f8e0a8','#f0d8a0']:['#5a9ac8','#9ac8e0','#e0eee8','#f0e8d0']);glowAt(820,330,360,k?'rgba(255,220,140,.7)':'rgba(255,250,210,.5)');x.fillStyle=k?'#fff2c0':'#fffbe8';x.beginPath();x.arc(820,330,k?70:52,0,6.28);x.fill();if(!k)cloudBank(t,420,'rgba(255,255,255,.35)',5,6)}
function field(t,dry){ridge(1150,60,5,dry?'#a88a5a':'#6a8a4a',0,t);x.fillStyle=dry?'#c8a068':'#7a9a50';x.fillRect(-300,1220,W+600,900);
  if(dry){x.strokeStyle='rgba(80,50,20,.55)';x.lineWidth=3;for(let i=0;i<26;i++){let px=hash(i)*W,py=1260+hash(i+4)*600;x.beginPath();x.moveTo(px,py);for(let k=0;k<4;k++){px+=(hash(i*7+k)-.5)*90;py+=(hash(i*5+k)-.3)*50;x.lineTo(px,py)}x.stroke()}}
  for(let i=0;i<5;i++){const px=80+i*230+hash(i)*40;x.fillStyle=dry?'#7a6a4a':'#3a6a3a';x.fillRect(px,1090,10,80);x.beginPath();x.ellipse(px+5,1080,dry?36:60,dry?14:30,0,0,6.28);x.fill()}}
function gopuram(cx,by,s,col='#d8c8a0'){x.save();x.translate(cx,by);x.scale(s,s);for(let i=0;i<7;i++){const w=300-i*30,h=56,y=-140-i*h;x.fillStyle=shd(col,-.06*(i%2));x.fillRect(-w/2,y-h,w,h);x.fillStyle=shd(col,-.3);for(let k=0;k<5;k++)x.fillRect(-w/2+14+k*(w-28)/5,y-h+10,(w-28)/5-12,h-20);
    x.fillStyle=['#c0392b','#2a7a4a','#2a5aa8','#e0b020'][i%4];for(let k=0;k<4;k++){x.beginPath();x.arc(-w/2+34+k*(w-68)/3,y-h+28,6,0,6.28);x.fill()}}
  const top=-140-7*56;x.fillStyle=shd(col,.1);x.beginPath();x.ellipse(0,top,80,34,0,Math.PI,0);x.fill();x.fillStyle='#e0b020';for(let k=-2;k<=2;k++){x.fillRect(k*30-4,top-64,8,36);x.beginPath();x.arc(k*30,top-68,8,0,6.28);x.fill()}
  x.fillStyle=shd(col,-.15);x.fillRect(-170,-140,340,140);x.fillStyle='#2a1810';x.beginPath();x.moveTo(-56,0);x.lineTo(-56,-96);x.quadraticCurveTo(0,-140,56,-96);x.lineTo(56,0);x.closePath();x.fill();x.restore()}
function shrine(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2a1c14');g.addColorStop(1,'#120c08');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);
  for(let i=0;i<2;i++){const px=i?880:200;x.fillStyle='#5a4432';x.fillRect(px-50,300,100,1100);x.fillStyle='#c9a227';x.fillRect(px-58,300,116,22);x.fillRect(px-58,1380,116,22)}
  x.fillStyle='#4a3a2a';x.fillRect(-300,1380,W+600,800);x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=3;for(let i=0;i<9;i++){x.beginPath();x.arc(80+i*120,1470,24,0,6.28);x.stroke()}
  for(let i=0;i<14;i++){x.fillStyle=i%2?'#f08a20':'#f8d040';x.beginPath();x.arc(130+i*63,250+Math.sin(i*.45)*40,13,0,6.28);x.fill()}}
function kudal(L,cx,feet,h,i,a=1,side=1){if(a<=0)return;const [hx,hy]=handPos(L,cx,feet,h,i);const [c2,f2,h2]=bigT(cx,feet,h);const k=h2/1000;
  const bx=hx+side*h2*.1,by=f2-h2*.02;x.save();x.globalAlpha=a;x.lineCap='round';x.strokeStyle='#6a4422';x.lineWidth=15*k;x.beginPath();x.moveTo(hx-side*12*k,hy-40*k);x.lineTo(bx,by-30*k);x.stroke();
  x.fillStyle='#8a929a';x.strokeStyle='#4a5058';x.lineWidth=3;x.beginPath();x.moveTo(bx-side*10*k,by-50*k);x.lineTo(bx+side*70*k,by-34*k);x.lineTo(bx+side*62*k,by+6*k);x.lineTo(bx-side*14*k,by-6*k);x.closePath();x.fill();x.stroke();x.restore()}
function burst(cx,by,t,p,red){if(p<=0)return;x.save();const hgt=520*ss(p);for(let i=0;i<60;i++){const u=((t*1.4+hash(i))%1),a=-Math.PI/2+(hash(i+3)-.5)*.9,v=hgt*(.5+hash(i+7)*.6);const px=cx+Math.cos(a)*v*u*1.4,py=by+Math.sin(a)*v*u*2-(-1)*u*u*v*.9;
    x.fillStyle=red?`rgba(${200+hash(i)*40|0},${70+hash(i+1)*40|0},60,${.9-u*.6})`:`rgba(200,240,250,${.9-u*.6})`;x.beginPath();x.arc(px,py,6+hash(i+9)*8,0,6.28);x.fill()}
  const g=x.createLinearGradient(cx-30,0,cx+30,0);g.addColorStop(0,red?'rgba(180,60,50,.3)':'rgba(180,230,240,.3)');g.addColorStop(.5,red?'rgba(220,90,70,.95)':'rgba(240,255,255,.95)');g.addColorStop(1,red?'rgba(180,60,50,.3)':'rgba(180,230,240,.3)');
  x.fillStyle=g;x.beginPath();x.moveTo(cx-26,by);x.quadraticCurveTo(cx-10+Math.sin(t*9)*6,by-hgt*.6,cx,by-hgt);x.quadraticCurveTo(cx+10,by-hgt*.6,cx+26,by);x.fill();x.restore()}
function coconut(cx,cy,s,open){x.save();x.translate(cx,cy);x.scale(s,s);if(!open){x.fillStyle='#6a4a2a';x.beginPath();x.ellipse(0,0,40,34,0,0,6.28);x.fill();x.fillStyle='#4a3018';[[-10,-8],[8,-10],[0,6]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,4,0,6.28);x.fill()})}
  else{[-1,1].forEach(d=>{x.save();x.translate(d*(20+open*30),-open*10);x.rotate(d*open*.6);x.fillStyle='#6a4a2a';x.beginPath();x.arc(0,0,38,d<0?Math.PI*.5:-Math.PI*.5,d<0?Math.PI*1.5:Math.PI*.5);x.fill();x.fillStyle='#f4f0e4';x.fillRect(d<0?-4:0,-30,4,60);x.restore()})}x.restore()}
function year(v,suf,cx,cy,size,p,col){if(p<=0)return;const n=Math.round(1900+(v-1900)*ss(p));x.save();x.globalAlpha=ss(p*3);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=24;x.fillStyle=col||CAPC[0];x.fillText(n+suf,cx,cy);x.restore()}
// ---- scenes ----
function S1(lt,t){const T=R(3),g=1+.12*ss((lt-R(2))/1.2);kb(lt,T,1.1,1.0,540,980,540,1000,()=>{shrine(t);wellX(650,1060,1500,520,.45,t);ganesha(650,1440,1.0*g,t,{kav:0,glow:.6});putLive(LV.dq,lt,t,150,1500,500,1)});
  if(lt>R(2)){x.save();x.strokeStyle=CAPC[1];x.lineWidth=6;x.setLineDash([14,10]);const y=1440-640*g;x.beginPath();x.moveTo(960,1440);x.lineTo(960,y);x.stroke();x.setLineDash([]);x.beginPath();x.moveTo(940,y+24);x.lineTo(960,y);x.lineTo(980,y+24);x.stroke();x.restore()}
  tape(lt<R(1)?'एक मूर्ति…':(lt<R(2)?'जो कहते हैं…':'आज भी बढ़ रही है!'),540,250,72,cl(lt/.25))}
function S2(lt,t){const T=R(6)-R(3),d=R(5)-R(3),g=ss((lt-d+.3)/.6);kb(lt,T,1.0,1.12,540,860,540,820,()=>{shrine(t);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,W,H);ganesha(540,1360,1.25*(1+.06*g),t,{kav:1,ks:1-.12*g,glow:.4})});
  if(g>0){x.save();x.globalAlpha=g;x.strokeStyle='#FF5A4A';x.lineWidth=8;[-1,1].forEach(d=>{const ax=540+d*120,bx=540+d*200,y=1100;x.beginPath();x.moveTo(ax,y);x.lineTo(bx,y);x.moveTo(bx-d*22,y-18);x.lineTo(bx,y);x.lineTo(bx-d*22,y+18);x.stroke()});x.restore()}
  if(g>0){lab('कवच छोटा पड़ गया!',540,440,58,g,'#FF7A6A')}else lab('चाँदी का कवच',540,440,58,lt/.35,'#E8EEF4');
  tape(lt<d?'कुछ ही साल में…':'छोटा पड़ गया!',540,250,72,cl(lt/.25))}
function S3(lt,t){const T=R(9)-R(6);kb(lt,T,1.12,1.0,540,1060,540,1000,()=>{daySky(t);field(t,0);x.fillStyle='rgba(20,14,10,.5)';x.fillRect(0,0,W,H);wellX(540,760,1500,640,.38,t);ganesha(540,1470,.98,t,{kav:1,glow:.3});x.fillStyle='rgba(70,170,170,.35)';x.fillRect(220,1500-740*.38,640,740*.38)});
  lab('कुएँ के पानी में',540,560,56,(lt-(R(8)-R(6)))/.35,CAPC[1]);tape(lt<R(7)-R(6)?'और ये मूर्ति…':'आज भी…',540,250,72,cl(lt/.25))}
function S4(lt,t){const T=R(12)-R(9);x.fillStyle='#10181a';x.fillRect(0,0,W,H);
  if(lt<1.7){daySky(t);x.fillStyle='rgba(10,20,20,.55)';x.fillRect(0,0,W,H);indiaMap(540,860,640,lt/.9,[.46,.80],'चित्तूर • आंध्र प्रदेश');tape('आंध्र प्रदेश',540,250,78,cl(lt/.25))}
  else{const l=lt-1.7;kb(l,T,1.14,1.0,540,980,540,1000,()=>{daySky(t);field(t,0);gopuram(540,1300,1.05);putLive(LV.w,l,t,220,1500,540,1);putLive(LV.d,l,t,860,1500,560,1)});
    tape(lt<R(11)-R(9)?'कानिपाकम':'वरसिद्धि विनायक',540,250,80,cl(l/.25))}}
function S5(lt,t){const T=R(15)-R(12),u=ss((lt-(R(14)-R(12))+.3)/1.0);kb(lt,T,1.0,1.08,540,940,540,900,()=>{shrine(t);x.fillStyle='#3a3430';x.beginPath();x.ellipse(540,1350,330,90,0,0,6.28);x.fill();
    x.save();x.beginPath();x.rect(0,0,W,1350);x.clip();ganesha(540,1350+420*(1-u),1.05,t,{kav:0,glow:u});x.restore();x.fillStyle='#4a3e36';x.beginPath();x.ellipse(540,1360,320,40,0,0,Math.PI);x.fill();
    putLive(LV.w,lt,t,150,1500,500,1)});
  factCard('1','स्वयंभू — ख़ुद प्रकट',540,560,(lt-(R(14)-R(12)))/.4,46);tape(lt<R(13)-R(12)?'कहते हैं…':'ख़ुद प्रकट हुई!',540,250,72,cl(lt/.25))}
function S6(lt,t){const T=R(17)-R(15);kb(lt,T,1.0,1.1,540,820,540,760,()=>{daySky(t,1);field(t,1);wellTop(800,1300,150,t,'rgba(80,60,40,.9)');putLive(LV.dq,lt,t,420,1500,700,1)});
  x.save();x.font=F(900,150);x.textAlign='center';x.fillStyle=CAPC[0];x.globalAlpha=ss((lt-.3)/.4);x.fillText('?',860+Math.sin(t*3)*8,700);x.restore();
  tape(lt<R(16)-R(15)?'सूखे कुएँ से…':'गणपति कैसे निकले?',540,250,72,cl(lt/.25))}
function S7(lt,t){const T=R(22)-R(17);kb(lt,T,1.08,1.0,540,960,540,1000,()=>{daySky(t,1);field(t,1);x.fillStyle='rgba(60,30,10,.35)';x.fillRect(0,0,W,H);
    putLive(LV.b1h,lt,t,200,1500,420,1);putLive(LV.b2h,lt,t,540,1500,440,1);putLive(LV.b3h,lt,t,880,1500,420,1);[[LV.b1h,200,420,-1],[LV.b2h,540,440,1],[LV.b3h,880,420,1]].forEach(([L,c,h,sd])=>kudal(L,c,1500,h,sd<0?0:1,1,sd))});
  tape(lt<R(18)-R(17)?'जवाब…':(lt<R(19)-R(17)?'तीन भाइयों की कुदाल':'आपका जवाब? कमेंट करें'),540,250,lt<R(19)-R(17)?72:62,cl(lt/.25))}
function S8(lt,t){const T=R(27)-R(22);kb(lt,T,1.0,1.06,540,1000,540,980,()=>{daySky(t,1);field(t,1);glowAt(820,330,500,'rgba(255,150,60,.25)');
    putLive(LV.b1,lt,t,200,1500,420,1);putLive(LV.b2,lt,t,540,1500,440,1);putLive(LV.b3,lt,t,880,1500,420,1);[[LV.b1,200,420,-1],[LV.b2,540,440,1],[LV.b3,880,420,1]].forEach(([L,c,h,sd])=>kudal(L,c,1500,h,sd<0?0:1,1,sd))});
  const d=R(25)-R(22);if(lt>d){lab('देख नहीं पाते',220,560,40,(lt-d)/.3,'#F7EBD3');lab('बोल नहीं पाते',540,470,40,(lt-d-.5)/.3,'#F7EBD3');lab('सुन नहीं पाते',860,560,40,(lt-d-1.0)/.3,'#F7EBD3')}
  factCard('2','अकाल • सूखा कुआँ',540,400,(lt-(R(23)-R(22)))/.4,44);tape(lt<R(24)-R(22)?'अकाल में…':'तीन भाई • एक कुआँ',540,250,70,cl(lt/.25))}
function S9(lt,t){const T=R(31)-R(27),d=R(28)-R(27),c=R(29)-R(27);kb(lt,T,1.08,1.0,540,1000,540,1000,()=>{daySky(t,0);field(t,lt<c?1:0);
    if(lt<c){putLive(LV.b1,lt,t,170,1500,460,1);putLive(LV.b3,lt,t,910,1500,460,1);kudal(LV.b1,170,1500,460,0,1,-1);kudal(LV.b3,910,1500,460,1,1,1)}else{const l=lt-c;putLive(LV.b1j,l,t,170,1500,460,1);putLive(LV.b2j,l,t,540,1500,480,ss(l/.4));putLive(LV.b3j,l,t,910,1500,460,1)}
    wellTop(540,1330,120,t,'rgba(180,70,60,.85)');burst(540,1330,t,(lt-d+.2)/.8,1);if(lt>c)burst(540,1330,t,1-ss((lt-c-1)/1),1)});
  if(lt>d-.2&&lt<d+.15){x.fillStyle='rgba(255,240,200,'+(1-Math.abs(lt-d+.03)/.17)*.8+')';x.fillRect(0,0,W,H)}
  if(lt>c)lab('तीनों ठीक!',540,470,60,(lt-c-.2)/.3,'#9CF06A');tape(lt<d?'कुदाल पत्थर से टकराई…':(lt<c?'लाल-सा पानी!':'कमी दूर हो गई!'),540,250,70,cl(lt/.25))}
function S10(lt,t){const T=R(36)-R(31),c=R(32)-R(31),f=R(33)-R(31),n=R(34)-R(31);kb(lt,T,1.0,1.06,540,1000,540,980,()=>{daySky(t,0);field(t,0);
    if(lt<c){wellX(540,820,1500,600,.4,t);ganesha(540,1470,1.0,t,{kav:0,glow:.8});putLive(LV.b2n,lt,t,890,1500,480,1);putLive(LV.b1n,lt,t,190,1500,460,1)}
    else{const l=lt-c;const fl=ss((lt-f)/1.4);x.save();x.fillStyle='rgba(90,180,200,.85)';x.beginPath();x.moveTo(470,1420);x.quadraticCurveTo(760,1360-fl*60,1300*fl+470*(1-fl),1240);x.lineTo(1300*fl+470*(1-fl),1290);x.quadraticCurveTo(760,1460,470,1460);x.fill();x.restore();
      wellTop(380,1420,120,t);coconut(380,1360,1.4,ss(l/.4));for(let i=0;i<3;i++)coconut(180+i*70,1560,1.2,1);putLive(LV.b2n,lt,t,820,1500,480,1)}});
  if(lt>n)lab('कानि = ज़मीन • पाकम = बहाव',540,560,44,(lt-n)/.35,CAPC[1]);
  tape(lt<c?'पत्थर में गणपति!':(lt<n?'नारियल फोड़े…':'नाम: कानिपाकम'),540,250,72,cl(lt/.25))}
function S11(lt,t){const T=R(41)-R(36),o=R(39)-R(36);
  if(lt<o){kb(lt,o+.5,1.0,1.08,540,880,540,840,()=>{shrine(t);ganesha(540,1380,1.2,t,{kav:1,ks:.92,glow:.3})});year(1974,' का कवच',540,560,96,(lt-(R(37)-R(36)))/.9,'#E8EEF4');if(lt>R(38)-R(36))lab('अब फ़िट नहीं!',540,680,56,(lt-(R(38)-R(36)))/.3,'#FF7A6A');tape('मान्यता है…',540,250,72,cl(lt/.25))}
  else{const l=lt-o;kb(l,T-o,1.06,1.0,540,960,540,1000,()=>{shrine(t);ganesha(540,1250,.7,t,{kav:1,glow:.5});putLive(LV.ds,l,t,230,1500,560,1);putLive(LV.w,l,t,860,1500,520,1)});
    factCard('3','यहाँ झूठी क़सम नहीं',540,430,(l-.4)/.4,46);tape('सच का दरबार',540,250,76,cl(l/.25))}}
function S12(lt,t){const T=R(43)-R(41);kb(lt,T,1.0,1.08,540,820,540,760,()=>{shrine(t);x.fillStyle='#5a4a3a';x.fillRect(640,1150,320,260);x.fillStyle='#c9a227';x.fillRect(630,1146,340,10);ganesha(800,1150,.62,t,{kav:1,glow:.5});putLive(LV.dq,lt,t,380,1500,700,1)});
  tape(lt<R(42)-R(41)?'सच का दरबार…':'आपको पता था?',540,250,72,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{shrine(t);wellX(540,880,1340,500,.4,t);ganesha(540,1310,.8,t,{kav:1,glow:.7});putLive(LV.b1n,9,t,170,1500,460,1);putLive(LV.b3n,9,t,910,1500,460,1)},{cmt:'जय वरसिद्धि विनायक',c:.5,s:2.0,loop:S1,end:TOTAL+.9-R(43)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'whip',d:.4},{at:R(6),f:S3,tr:'match',d:.5},{at:R(9),f:S4,tr:'leak',d:.5},{at:R(12),f:S5,tr:'dip',d:.5},{at:R(15),f:S6,tr:'push',d:.5},{at:R(17),f:S7,tr:'iris2',d:.6},
  {at:R(22),f:S8,tr:'fade',d:.6},{at:R(27),f:S9,tr:'whip',d:.4},{at:R(31),f:S10,tr:'leak',d:.5},{at:R(36),f:S11,tr:'push',d:.5},{at:R(41),f:S12,tr:'match',d:.5},{at:R(43),f:OUT,tr:'dip',d:.6}];
function events(){ev(0,'drone',.45);ev(.1,'hit',.6);ev(R(1),'bell',.45);ev(R(2),'boom',.55);ev(R(3)-.3,'whoosh',.4);ev(R(3),'shankh',.4);ev(R(5),'hit',.65);ev(R(6)-.3,'whoosh',.35);ev(R(8),'water',.5);ev(R(9)-.3,'whoosh',.4);ev(R(10),'hit',.55);ev(R(11),'bell',.5);
  ev(R(12)-.2,'whoosh',.35);ev(R(14),'sparkle',.5);ev(R(14)+.2,'swell',.45);ev(R(15)-.3,'whoosh',.35);ev(R(16),'riser',.5);ev(R(17),'hit',.55);ev(R(18),'stone',.45);ev(R(22),'wind',.4);ev(R(24),'stone',.35);ev(R(25),'tick',.35);
  ev(R(27)-.3,'whoosh',.4);ev(R(28)-.05,'stone',.6);ev(R(28),'boom',.6);ev(R(28)+.2,'splash',.5);ev(R(30),'sparkle',.5);ev(R(31)-.3,'whoosh',.35);ev(R(31),'bell',.45);ev(R(32),'pop',.5);ev(R(33),'water',.45);ev(R(35),'hit',.55);
  ev(R(36)-.3,'whoosh',.35);ev(R(37),'tick',.4);ev(R(38),'hit',.55);ev(R(39),'drone',.4);ev(R(40),'boom',.45);ev(R(41)-.3,'whoosh',.35);ev(R(42),'tick',.35);outroHumanEv(R(43),{c:.5})}
