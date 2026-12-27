var BIGF=1,CAPY=1420;
// 08 Ranakpur Jain temple — trend26 LOOP. PALETTE: warm lamp-lit white marble + Aravalli forest green + gold. Signature: the forest of carved pillars, every one different (loop: last scene = first scene).
TONE={warm:'rgba(255,190,110,.12)',shadow:'rgba(20,40,40,.2)',k:1};CAPC=['#FFC95A','#9CE8C4'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[17],OUTRO=P[36];
KEYW=['चौदह','चौवालीस','खंभे','खंभे,','जैसे','नहीं','संगमरमर','नक्क़ाशी','उनतीस','हॉल','अस्सी','गुंबद','रणकपुर','पंद्रहवीं','धरणा','विमान','सपने','सपना','मेहनत','राणा','कुम्भा','ज़मीन','संरक्षण','कारीगरों','तराशा','बरसों','जंगल','दोहराया','गिनती','हैरानी'];
const DHA=person({skin:'#a06e48',top:'kurta',topCol:'#f4ecd8',bottom:'dhoti',botCol:'#f4ecd8',shawl:'#c8861e',crown:turban('#f0e4c0'),mous:'#14100c',tilak:'#c0141e',necklace:'#d4a017',hair:RH.short('#14100c')});
const RANA=person({skin:'#9a6a46',top:'kurta',topCol:'#8a1a2a',bottom:'dhoti',botCol:'#f0e8d4',shawl:'#d4a017',crown:turban('#b8202a'),mous:'#14100c',necklace:'#d4a017',tilak:'#e8b020',hair:RH.short('#14100c')});
const ART=person({skin:'#8a5a3a',top:'bare',bottom:'dhoti',botCol:'#d8ccb0',border:'#8a6a3a',hair:RH.short('#120e0c'),mous:'#120e0c',waist:'#8a6a3a',crown:turban('#9a8a6a')});
const ART2=person({skin:'#7a4e32',top:'bare',bottom:'dhoti',botCol:'#cfc4a8',border:'#6a4a2a',hair:RH.short('#0e0a08'),waist:'#6a4a2a',crown:turban('#b89a6a')});
const LV={};
function setup(){
  LV.h1=LIVE(DHA,(lt,t)=>idle(smoothPose({},POSE.namaste,1),t,1,.5));
  LV.h2=LIVE(ART,(lt,t)=>idle({rsh:.6+.35*Math.sin(t*5),rel:1.1+.3*Math.sin(t*5),lsh:.3,lel:.5,head:-.05},t,2,.4));
  LV.dq=LIVE(DHA,(lt,t)=>idle({head:-.1,lsh:.3,lel:-1.6,rsh:.2,rel:-.2},t,3,.5));
  LV.rn=LIVE(RANA,(lt,t)=>idle(smoothPose({},{rsh:.55,rel:-1.5,lsh:.12,lel:.1},ss((lt-.3)/.6)),t,4,.5));
  LV.dr=LIVE(DHA,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.3)/.6)),t,5,.5));
  LV.dp=LIVE(DHA,(lt,t)=>idle(smoothPose({},{rsh:.6,rel:1.05,lsh:.12,lel:.1},ss((lt-.3)/.6)),t,6,.5));
  LV.a1=LIVE(ART,(lt,t)=>idle({rsh:.65+.4*Math.sin(t*6),rel:1.15+.3*Math.sin(t*6),lsh:.35,lel:.6,head:-.08},t,7,.4));
  LV.a2=LIVE(ART2,(lt,t)=>idle({lsh:.65+.4*Math.sin(t*6+1.5),lel:1.15+.3*Math.sin(t*6+1.5),rsh:.35,rel:.6,head:.08},t,8,.4));
  LV.sm=LIVE(DHA,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,9,.5));
}
// ---------- carved marble pillar ----------
function rkPillar(cx,by,h,w,seed,o={}){const dim=o.dim||0,hs=n=>hash(seed*7.13+n);const ty=by-h;x.save();
  const mc=(a)=>shd('#efe8d6',-dim*.35+a),dc='rgba(120,100,70,'+(.55-dim*.25)+')';
  // plinth
  x.fillStyle=shd('#d8cdb4',-dim*.3);x.fillRect(cx-w*.95,by-h*.07,w*1.9,h*.07);x.fillStyle=shd('#e6dcc4',-dim*.3);x.fillRect(cx-w*.8,by-h*.1,w*1.6,h*.035);
  // shaft
  const y0=by-h*.1,y1=ty+h*.2;let g=x.createLinearGradient(cx-w,0,cx+w,0);g.addColorStop(0,mc(.12));g.addColorStop(.45,mc(0));g.addColorStop(1,mc(-.34));x.fillStyle=g;x.fillRect(cx-w,y1,w*2,y0-y1);
  x.fillStyle='rgba(0,0,0,'+(.08+dim*.05)+')';x.fillRect(cx+w*.35,y1,w*.65,y0-y1);
  // carving by type
  const typ=seed%6,n=3+Math.floor(hs(1)*4);x.save();x.beginPath();x.rect(cx-w,y1,w*2,(y0-y1)*(o.carve??1));x.clip();x.strokeStyle=dc;x.fillStyle=dc;x.lineWidth=Math.max(1.2,w*.045);
  if(w>12){const L=y0-y1;
   if(typ==0){for(let i=0;i<=n*3;i++){const yy=y1+L*i/(n*3);x.beginPath();x.moveTo(cx-w,yy);x.lineTo(cx+w,yy);x.stroke();if(i%3==1)for(let j=-2;j<=2;j++){x.beginPath();x.arc(cx+j*w*.38,yy+L/(n*3)*.5,w*.06,0,6.28);x.fill()}}}
   else if(typ==1){const st=w*(.9+hs(2)*.8);for(let yy=y1-w*2;yy<y0;yy+=st){x.beginPath();x.moveTo(cx-w,yy);x.lineTo(cx+w,yy+w*1.2);x.stroke();x.beginPath();x.moveTo(cx+w,yy);x.lineTo(cx-w,yy+w*1.2);x.stroke()}}
   else if(typ==2){for(const k of[-.6,-.2,.2,.6]){x.beginPath();x.moveTo(cx+k*w,y1);x.lineTo(cx+k*w,y0);x.stroke()}const st=w*(1.5+hs(3));for(let yy=y1+st*.5;yy<y0;yy+=st){x.beginPath();x.moveTo(cx,yy-w*.5);x.lineTo(cx+w*.5,yy);x.lineTo(cx,yy+w*.5);x.lineTo(cx-w*.5,yy);x.closePath();x.stroke()}}
   else if(typ==3){const st=w*(1.8+hs(4)*.8);for(let yy=y1+st*.5;yy<y0;yy+=st){for(let j=-1;j<=1;j++){x.beginPath();x.ellipse(cx+j*w*.5,yy,w*.22,w*.5,0,0,6.28);x.stroke()}x.beginPath();x.moveTo(cx-w,yy+w*.6);x.lineTo(cx+w,yy+w*.6);x.stroke()}}
   else if(typ==4){const st=w*(.7+hs(5)*.5);for(let yy=y1;yy<y0;yy+=st){x.beginPath();for(let j=0;j<=6;j++){const px=cx-w+j*w/3,py=yy+(j%2?w*.35:0);j?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}}
   else{const st=w*(2.4+hs(6));for(let yy=y1+w*.3;yy<y0-st*.5;yy+=st){x.beginPath();x.moveTo(cx-w*.55,yy+st*.7);x.lineTo(cx-w*.55,yy+w*.6);x.quadraticCurveTo(cx,yy-w*.3,cx+w*.55,yy+w*.6);x.lineTo(cx+w*.55,yy+st*.7);x.closePath();x.stroke();x.beginPath();x.arc(cx,yy+st*.45,w*.14,0,6.28);x.fill()}}}
  x.restore();
  // capital + brackets
  x.fillStyle=mc(.05);x.fillRect(cx-w*1.1,y1-h*.03,w*2.2,h*.03);
  const cy0=y1-h*.03;g=x.createLinearGradient(cx-w*1.9,0,cx+w*1.9,0);g.addColorStop(0,mc(.1));g.addColorStop(1,mc(-.3));x.fillStyle=g;x.beginPath();x.moveTo(cx-w*1.1,cy0);x.lineTo(cx-w*1.9,cy0-h*.07);x.lineTo(cx-w*1.9,ty+h*.04);x.lineTo(cx+w*1.9,ty+h*.04);x.lineTo(cx+w*1.9,cy0-h*.07);x.lineTo(cx+w*1.1,cy0);x.closePath();x.fill();
  x.strokeStyle=dc;x.lineWidth=Math.max(1,w*.04);for(let i=1;i<4;i++){x.beginPath();x.moveTo(cx-w*1.9,ty+h*.04+i*(cy0-h*.07-ty-h*.04)/4);x.lineTo(cx+w*1.9,ty+h*.04+i*(cy0-h*.07-ty-h*.04)/4);x.stroke()}
  x.fillStyle='rgba(255,250,235,.25)';x.fillRect(cx-w*.9,y1+4,w*.18,y0-y1-8);x.restore()}
function rkDome(cx,cy,r,t,p=1){x.save();x.translate(cx,cy);for(let i=0;i<8;i++){const rr1=r*(1-i*.11),k=p;x.fillStyle=shd('#e8dcc0',i%2?-.18:-.04);x.beginPath();x.ellipse(0,0,rr1*k,rr1*.62*k,0,0,6.28);x.fill();x.strokeStyle='rgba(110,90,60,.45)';x.lineWidth=3;x.stroke();
    if(i<6){x.fillStyle='rgba(110,90,60,.4)';for(let j=0;j<14;j++){const a=j/14*6.28+i*.2;x.beginPath();x.ellipse(Math.cos(a)*rr1*.88*k,Math.sin(a)*rr1*.55*k,rr1*.05,rr1*.03,a,0,6.28);x.fill()}}}
  x.fillStyle='#d4a017';x.beginPath();x.ellipse(0,0,r*.1,r*.07,0,0,6.28);x.fill();x.restore()}
// pillar forest, one-point perspective. grow=1 all up; otherwise staggered rise (0..1)
function rkForest(t,o={}){const hz=820,grow=o.grow??1,dimAll=o.dim||0;
  // ceiling + hall depth
  let g=x.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#2a1e12');g.addColorStop(1,'#a88a58');x.fillStyle=g;x.fillRect(-300,-300,W+600,hz+300);
  g=x.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#d8ccb0');g.addColorStop(1,'#8a7a5c');x.fillStyle=g;x.fillRect(-300,hz,W+600,H);
  glowAt(540,hz-40,620,'rgba(255,238,190,.75)');
  rkDome(540,300,300,t);
  // floor tile lines
  x.strokeStyle='rgba(90,70,40,.22)';x.lineWidth=3;for(let i=-10;i<=10;i++){x.beginPath();x.moveTo(540+i*40,hz);x.lineTo(540+i*340,H);x.stroke()}for(let i=1;i<8;i++){const yy=hz+Math.pow(i/8,2.2)*(H-hz);x.beginPath();x.moveTo(-100,yy);x.lineTo(W+100,yy);x.stroke()}
  const rows=[[80,1.9,.5,11],[120,2.1,0,22],[175,2.2,.5,33],[260,2.4,.5,44]];let n=0;
  rows.forEach(([k,sp,off,sd],ri)=>{const by=hz+1.6*k,h=4*k,w=.32*k;const lo=Math.floor(-540/(sp*k))-2,hi=Math.ceil(540/(sp*k))+2;
    for(let i=lo;i<=hi;i++){const px=540+(i+off)*sp*k;if(px<-w*2.2||px>W+w*2.2)continue;n++;const rise=cl((grow*(rows.length+3)-ri-(hash(i+sd)*2.5))/1.2);if(rise<=0)continue;
      rkPillar(px,by,h*Math.max(.02,rise),w,sd+i*5+ri,{dim:(3-ri)*.13+dimAll})}
    // beams
    if(grow>=1){x.fillStyle=shd('#cdbf9e',(3-ri)*-.1);x.fillRect(-200,by-h-.05*h,W+400,k*.22);x.fillStyle='rgba(90,70,40,.35)';x.fillRect(-200,by-h+k*.17-.05*h,W+400,3)}});
  x.fillStyle='rgba(0,0,0,.15)';x.fillRect(0,0,W,H)}
// small figures standing in the forest: Seth admiring, artisan chiselling
function rkHeroSet(lt,t){putLive(LV.h1,9,t,690,1340,350,1);putLive(LV.h2,9,t,390,1280,320,1);
  x.save();x.fillStyle='rgba(255,240,200,.8)';for(let i=0;i<5;i++){const k=(t*1.7+i*.37)%1;if(k<.5){x.globalAlpha=(.5-k)*1.6;x.beginPath();x.arc(445+k*50+i*6,1185-k*40-i*4,2.5,0,6.28);x.fill()}}x.restore()}
function rkWorld(t,o={}){rkForest(t,o);rkHeroSet(9,t)}
// exterior white marble cluster in green hills
function rkMandir(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);
  x.fillStyle='#d8cdb2';x.fillRect(-420,-50,840,50);x.fillStyle='#e8dec6';x.fillRect(-380,-90,760,40);x.fillStyle='#f0e8d6';x.fillRect(-340,-260,680,170);
  for(let i=0;i<9;i++){x.fillStyle='rgba(100,80,50,.4)';x.fillRect(-310+i*78,-250,26,150)}
  x.fillStyle='#3a2a1a';x.beginPath();x.moveTo(-60,-90);x.lineTo(-60,-200);x.quadraticCurveTo(0,-250,60,-200);x.lineTo(60,-90);x.closePath();x.fill();x.fillStyle='rgba(255,200,110,.7)';x.beginPath();x.moveTo(-44,-90);x.lineTo(-44,-196);x.quadraticCurveTo(0,-232,44,-196);x.lineTo(44,-90);x.closePath();x.fill();
  const spire=(px,bw,hh,sd)=>{x.beginPath();x.moveTo(px-bw,-260);for(let i=0;i<=24;i++){const u=i/24,yy=-260-hh*u,ww=bw*(1-Math.pow(u,1.3)*.85);x.lineTo(px-ww,yy)}for(let i=24;i>=0;i--){const u=i/24,yy=-260-hh*u,ww=bw*(1-Math.pow(u,1.3)*.85);x.lineTo(px+ww,yy)}x.closePath();
    const g=x.createLinearGradient(px-bw,0,px+bw,0);g.addColorStop(0,'#fbf6ea');g.addColorStop(.6,'#ece2c8');g.addColorStop(1,'#b8a888');x.fillStyle=g;x.fill();x.save();x.clip();x.fillStyle='rgba(90,70,40,.3)';for(let yy=-260;yy>-260-hh;yy-=26)x.fillRect(px-bw,yy,bw*2,3);x.restore();
    x.fillStyle='#e8dcc0';x.beginPath();x.ellipse(px,-260-hh-4,bw*.34,10,0,0,6.28);x.fill();x.fillStyle='#d4a017';x.beginPath();x.arc(px,-260-hh-22,9,0,6.28);x.fill();x.fillStyle='#d4a017';x.fillRect(px-1.5,-260-hh-60,3,40)};
  spire(0,150,560,1);spire(-250,100,360,2);spire(250,100,360,3);spire(-370,56,190,4);spire(370,56,190,5);
  x.restore()}
function rkHills(t,dark=0){skyV(dark?['#0e1a2a','#1e3a4a','#3a5a5a']:['#7ab4dc','#bcdcea','#f0f0dc']);if(!dark)cloudBank(t,300,'rgba(255,255,255,.6)',5,6);
  ridge(1180,160,1.1,dark?'#16382a':'#5a9a6a',0,t);ridge(1300,110,3.4,dark?'#10301f':'#3e7a52',0,t);ridge(1400,60,5.1,dark?'#0c2418':'#2e6244',0,t);
  x.fillStyle=dark?'#1a3a24':'#4a8a54';x.fillRect(-300,1430,W+600,700);for(let i=0;i<30;i++){x.fillStyle=['#2e6a3a','#3a7a44','#256030'][i%3];x.beginPath();x.arc(hash(i)*W,1420+hash(i+4)*60,40+hash(i+8)*40,Math.PI,0);x.fill()}}
function rkMoon(cx,cy,r){x.save();glowAt(cx,cy,r*3,'rgba(190,210,255,.4)');x.save();x.beginPath();x.rect(cx-4*r,cy-4*r,8*r,8*r);x.moveTo(cx+r*.45+r*.86,cy-r*.18);x.arc(cx+r*.45,cy-r*.18,r*.86,0,6.28);x.clip('evenodd');x.fillStyle='#f6f2e4';x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();x.restore();x.restore()}
function rkVimana(cx,cy,s,t,a=1){if(a<=0)return;x.save();x.globalAlpha=a;const bob=Math.sin(t*1.6)*8;x.translate(cx,cy+bob);x.scale(s,s);glowAt(0,-60,420,'rgba(255,225,150,.6)');
  x.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<6;i++){x.beginPath();x.ellipse(-200+i*80,70+Math.sin(i)*10,70,28,0,0,6.28);x.fill()}
  x.fillStyle='#f4e4b0';x.beginPath();x.ellipse(0,40,230,36,0,0,6.28);x.fill();x.fillStyle='#e8c860';x.beginPath();x.ellipse(0,30,200,26,0,0,6.28);x.fill();
  x.fillStyle='#fbf2d6';x.fillRect(-170,-70,340,100);x.fillStyle='#d4a017';for(let i=0;i<7;i++)x.fillRect(-160+i*53,-64,10,90);x.fillStyle='rgba(255,210,120,.7)';x.fillRect(-150,-60,300,12);
  x.fillStyle='#f2e6c0';x.fillRect(-120,-150,240,80);x.fillStyle='#d4a017';x.fillRect(-120,-76,240,8);x.fillStyle='#fbf2d6';x.fillRect(-70,-215,140,65);
  x.fillStyle='#fff6dc';x.beginPath();x.moveTo(-70,-215);x.quadraticCurveTo(-30,-300,0,-340);x.quadraticCurveTo(30,-300,70,-215);x.closePath();x.fill();x.strokeStyle='#d4a017';x.lineWidth=4;x.stroke();
  x.fillStyle='#d4a017';x.fillRect(-2,-380,4,44);x.beginPath();x.moveTo(2,-380);x.lineTo(38,-368+Math.sin(t*6)*3);x.lineTo(2,-354);x.fill();x.restore()}
function rkSleeper(cx,cy,s,t){x.save();x.translate(cx,cy);x.scale(s,s);
  x.fillStyle='#4a2c18';x.fillRect(-300,74,600,22);for(const px of[-290,268])x.fillRect(px,96,22,96);
  x.fillStyle='#e0d2b0';rr(-300,30,600,48,18);x.fill();
  x.fillStyle='#f4ecd8';rr(-300,-14,190,64,30);x.fill();
  x.fillStyle='#9a1e2a';x.beginPath();x.moveTo(-90,40);x.bezierCurveTo(-70,-40,60,-40,120,-20);x.bezierCurveTo(200,-10,280,-4,300,30);x.lineTo(300,76);x.lineTo(-90,76);x.closePath();x.fill();x.strokeStyle='#e8b830';x.lineWidth=5;x.beginPath();x.moveTo(-60,50);x.lineTo(290,50);x.stroke();
  // head
  x.fillStyle='#a06e48';x.beginPath();x.ellipse(-210,-44,70,76,.08,0,6.28);x.fill();x.fillStyle='#f0e4c0';x.beginPath();x.ellipse(-210,-98,80,34,.05,0,6.28);x.fill();x.fillStyle='#e4d4a4';x.beginPath();x.ellipse(-210,-104,60,20,.05,0,6.28);x.fill();
  x.strokeStyle='#2a1a10';x.lineWidth=5;x.lineCap='round';for(const sx of[-1,1]){x.beginPath();x.arc(-210+sx*26,-50,13,.15*Math.PI,.85*Math.PI);x.stroke();x.beginPath();x.moveTo(-210+sx*14,-72);x.lineTo(-210+sx*40,-76);x.stroke()}
  x.fillStyle='#8a5a3a';x.beginPath();x.moveTo(-210,-50);x.lineTo(-216,-24);x.lineTo(-204,-24);x.fill();x.strokeStyle='#14100c';x.lineWidth=7;x.beginPath();x.moveTo(-246,-12);x.quadraticCurveTo(-210,-26,-174,-12);x.stroke();x.strokeStyle='#7a2a20';x.lineWidth=4;x.beginPath();x.moveTo(-224,0);x.quadraticCurveTo(-210,6,-196,0);x.stroke();
  x.fillStyle='#c0141e';x.fillRect(-212,-92,4,24);
  x.fillStyle='rgba(255,255,255,.9)';x.font=F(800,46);x.textAlign='left';for(let i=0;i<3;i++){const k=((t*.6+i*.33)%1);x.globalAlpha=1-k;x.fillText('z',-130+i*28+k*30,-110-k*80-i*10)}x.globalAlpha=1;x.restore()}
function rkBubble(cx,cy,r,px,py){x.save();x.fillStyle='rgba(255,255,255,.16)';x.strokeStyle='rgba(255,240,200,.5)';x.lineWidth=4;for(let i=0;i<4;i++){const k=(i+1)/5;x.beginPath();x.arc(lerp(px,cx,k),lerp(py,cy+r*.6,k),10+i*9,0,6.28);x.fill();x.stroke()}
  x.beginPath();x.ellipse(cx,cy,r,r*.8,0,0,6.28);x.fill();x.stroke();x.restore()}
function rkPlan(p){const cols=6,rows=5,sz=116,x0=540-cols*sz/2+sz/2,y0=640;let k=0;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){if(k>=29)break;const on=k<Math.round(p*29);const px=x0+c*sz,py=y0+r*sz;x.fillStyle=on?'rgba(255,201,90,.92)':'rgba(255,255,255,.08)';rr(px-48,py-48,96,96,10);x.fill();x.strokeStyle='rgba(255,230,170,.55)';x.lineWidth=3;x.stroke();if(on){x.fillStyle='rgba(120,80,20,.5)';x.beginPath();x.arc(px,py,20,0,6.28);x.fill()}k++}}
// ---------- scenes ----------
function S1(lt,t){const T=R(3);kb(lt,T,1.0,1.1,540,960,540,900,()=>rkWorld(t));
  tape(lt<R(1)?'लगभग 1,444 खंभे!':'कोई दो एक जैसे नहीं!',540,250,70,cl(lt/.25));countTo(1444,' खंभे',540,430,112,(lt-.1)/1.9)}
function S2(lt,t){const T=R(7)-R(3),b=R(5)-R(3);kb(lt,T,1.0,1.08,540,1000,540,960,()=>{x.fillStyle='#1c2a22';x.fillRect(-300,-300,W+600,H+600);glowAt(540,900,800,'rgba(255,215,140,.35)');x.fillStyle='#cdbf9e';x.fillRect(-300,1500,W+600,500);
    [[200,3],[540,8],[880,14]].forEach(([px,sd],i)=>rkPillar(px,1540,1250+(i==1?60:0),i==1?120:108,sd+i,{}))});
  tape(lt<b?'सारे खंभे, सफ़ेद संगमरमर के':'हर एक पर, अलग नक्क़ाशी',540,250,58,cl(lt/.25));chip('सफ़ेद संगमरमर',540,420,56,(lt-.2)/.4,'#F4ECD8');chip('अलग नक्क़ाशी',540,520,56,(lt-b)/.4,'#FFC95A')}
function S3(lt,t){const T=R(9)-R(7),b=R(8)-R(7);kb(lt,T,1.0,1.04,540,960,540,960,()=>{x.fillStyle='#10303a';x.fillRect(-300,-300,W+600,H+600);x.strokeStyle='rgba(120,200,220,.12)';x.lineWidth=2;for(let i=0;i<24;i++){x.beginPath();x.moveTo(0,i*90);x.lineTo(W,i*90);x.stroke();x.beginPath();x.moveTo(i*60,0);x.lineTo(i*60,H);x.stroke()}
    if(lt<b)rkPlan((lt-.1)/(b-.2));else{const k=ss((lt-b)/.5);x.save();x.globalAlpha=1-k*.85;rkPlan(1);x.restore();x.save();x.globalAlpha=k;x.fillStyle='rgba(10,30,40,.7)';x.fillRect(0,560,W,740);rkDome(540,960,420*k+10,t,k);x.restore()}});
  tape(lt<b?'उनतीस हॉल':'अस्सी गुंबद',540,250,72,cl(lt/.25));if(lt<b)countTo(29,' हॉल',540,440,110,(lt-.1)/(b-.3));else countTo(80,' गुंबद',540,440,110,(lt-b)/.9)}
function S4(lt,t){const T=R(10)-R(9);rkMapBg(t);indiaMap(540,980,760,lt/.9,[.19,.37],'पाली • राजस्थान');tape('राजस्थान का पाली',540,250,68,cl(lt/.25))}
function rkMapBg(t){skyV(['#0c1c22','#14323a','#1e4a50']);for(let i=0;i<40;i++){x.fillStyle='rgba(255,255,235,'+(.2+.4*Math.abs(Math.sin(t*.7+i)))+')';x.beginPath();x.arc(hash(i)*W,hash(i+3)*H,1+hash(i+7)*2,0,6.28);x.fill()}x.fillStyle='rgba(6,16,20,.4)';x.fillRect(0,0,W,H)}
function S5(lt,t){const T=R(12)-R(10),b=R(11)-R(10);kb(lt,T,1.0,1.1,540,1100,540,980,()=>{rkHills(t);rkMandir(540,1440,1.05,t)});
  tape(lt<b?'रणकपुर जैन मंदिर':'पंद्रहवीं सदी का',540,250,68,cl(lt/.25));factCard('15','वीं सदी',540,420,(lt-b)/.4,44)}
function S6(lt,t){const T=R(15)-R(12),b=R(13)-R(12),c=R(14)-R(12);kb(lt,T,1.0,1.06,540,960,520,940,()=>{skyV(['#080e22','#16224a','#2a3a68']);for(let i=0;i<50;i++){x.fillStyle='rgba(255,255,235,'+(.25+.6*Math.abs(Math.sin(t*.8+i)))+')';x.beginPath();x.arc(hash(i)*W,hash(i+3)*900,1.2+hash(i+7)*2,0,6.28);x.fill()}rkMoon(900,300,70);
    x.fillStyle='#1c2a2a';x.fillRect(-300,1180,W+600,800);rkBubble(660,610,270,420,1000);rkVimana(660,640,.8,t,ss((lt-c+.4)/.7));rkSleeper(650,1290,1.35,t)});
  tape(lt<b?'कहते हैं…':(lt<c?'सेठ धरणा शाह को':'सपने में दिव्य विमान!'),540,250,62,cl(lt/.25));chip('कहते हैं',250,420,50,(lt-.1)/.4,'#9CE8C4')}
function S7(lt,t){const T=R(18)-R(15),b=R(17)-R(15);kb(lt,T,1.0,1.06,540,980,540,960,()=>{rkForest(t,{dim:.15});x.fillStyle='rgba(8,12,20,.4)';x.fillRect(-300,-300,W+600,H+600);putLive(LV.dq,lt,t,340,1500,590,1)});
  qmarks(lt,[[820,600,.15],[930,860,-.12]]);tape(lt<b?'इतने खंभे, हर एक अलग…':'ये कैसे बना?',540,250,64,cl(lt/.25))}
function S8(lt,t){const T=R(20)-R(18),b=R(19)-R(18);kb(lt,T,1.0,1.05,540,960,540,960,()=>{skyV(['#0c1a2a','#1c3248','#2e4a5a']);glowAt(540,900,800,'rgba(255,200,120,.25)');
    rkBubble(330,620,230,300,1100);rkVimana(330,650,.62,t,1);
    x.save();x.translate(760,1060);x.fillStyle='rgba(0,0,0,.3)';rr(-176,-196,360,420,26);x.fill();x.fillStyle='#f6f0e0';rr(-180,-200,360,420,26);x.fill();x.fillStyle='#b8242a';x.beginPath();x.moveTo(-180,-174);x.quadraticCurveTo(-180,-200,-154,-200);x.lineTo(154,-200);x.quadraticCurveTo(180,-200,180,-174);x.lineTo(180,-110);x.lineTo(-180,-110);x.closePath();x.fill();
    x.fillStyle='#444';for(const px of[-100,100]){x.beginPath();x.arc(px,-206,12,0,6.28);x.fill()}
    const nn=1+Math.floor(Math.max(0,lt-.4)*3),fl=((Math.max(0,lt-.4)*3)%1);x.fillStyle='#fff';x.font=F(800,50);x.textAlign='center';x.textBaseline='middle';x.fillText('साल',0,-150);x.fillStyle='#222';x.font=F(800,170);x.save();x.scale(1,Math.abs(Math.cos(fl*Math.PI*.5)));x.fillText(String(nn),0,20);x.restore();
    x.fillStyle='#8a7a5a';x.font=F(800,40);x.fillText('...और बरसों',0,160);x.restore()});
  tape(lt<b?'क्योंकि जवाब…':'सपना + बरसों की मेहनत',540,250,60,cl(lt/.25),{fill:'#FFC95A'});chip('एक सपना',330,930,56,(lt-.3)/.4,'#F4ECD8');chip('बरसों की मेहनत',760,790,52,(lt-b+.3)/.4,'#9CE8C4')}
function S9(lt,t){const T=R(23)-R(20),b=R(21)-R(20),c=R(22)-R(20);kb(lt,T,1.0,1.06,540,980,540,960,()=>{rkHills(t);x.fillStyle='rgba(255,230,170,.18)';x.fillRect(-300,-300,W+600,H+600);rkMandir(540,1180,.5,t);x.fillStyle='rgba(0,0,0,.15)';x.fillRect(-300,1180,W+600,800);
    putLive(LV.rn,lt,t,790,1500,590,1);putLive(LV.dr,lt,t,270,1500,570,1)});
  tape(lt<b?'मेवाड़ के राणा कुम्भा ने':'',540,250,58,cl(lt/.25));if(lt>=b)tape(lt<c?'ज़मीन दी':'और संरक्षण भी',540,250,66,cl((lt-b)/.25));chip('राणा कुम्भा',760,560,50,(lt-.2)/.4,'#FFC95A');if(lt>b)chip('ज़मीन',330,680,52,(lt-b)/.4,'#9CE8C4');if(lt>c)chip('संरक्षण',330,780,52,(lt-c)/.4,'#F4ECD8')}
function S10(lt,t){const T=R(26)-R(23),b=R(25)-R(23);kb(lt,T,1.0,1.06,540,960,540,960,()=>{rkHills(t,0);x.fillStyle='rgba(255,230,170,.15)';x.fillRect(-300,-300,W+600,H+600);
    const k=ss((lt-b+.2)/1.0);x.save();x.globalAlpha=1-k*.85;rkVimana(740,620,.58,t,1);x.restore();x.save();x.globalAlpha=k;rkMandir(740,1090,.5,t);x.restore();
    putLive(LV.dp,lt,t,300,1500,590,1)});
  tape(lt<b?'सेठ धरणा शाह ने, उस सपने को…':'संगमरमर में उतार दिया',540,250,56,cl(lt/.25));chip('सपना → संगमरमर',720,1230,50,(lt-b)/.4,'#FFC95A')}
function S11(lt,t){const T=R(30)-R(26),b=R(27)-R(26),d=R(28)-R(26),c=R(29)-R(26);kb(lt,T,1.0,1.05,540,960,540,950,()=>{x.fillStyle='#2a3028';x.fillRect(-300,-300,W+600,H+600);glowAt(640,900,760,'rgba(255,215,140,.4)');x.fillStyle='#cdbf9e';x.fillRect(-300,1450,W+600,600);
    const idx=lt<b?0:(lt<d?1:2),st=[.2,b,d][idx];rkPillar(740,1500,1150,112,[21,26,35][idx],{carve:cl((lt-st)/1.2)});
    putLive(LV.a1,lt,t,260,1500,590,1);hammerIn(LV.a1,260,1500,590,1);
    if(Math.sin(t*6)>.6){x.fillStyle='#FFE08A';for(let i=0;i<7;i++){x.beginPath();x.arc(560+hash(i+Math.floor(t*6))*50,780+hash(i+3)*240,5,0,6.28);x.fill()}}});
  tape(lt<b?'और कारीगरों ने…':(lt<c?'हर खंभे को, अलग से तराशा':'बरसों तक'),540,250,60,cl(lt/.25));if(lt>c-.1)countTo(1444,' खंभे',540,440,96,(lt-c)/1.0)}
function S12(lt,t){const T=R(33)-R(30),b=R(31)-R(30),c=R(32)-R(30);kb(lt,T,1.05,1.0,540,900,540,960,()=>{rkWorld(t,{grow:ss(lt/1.9)})});
  tape(lt<b?'नतीजा…':(lt<c?'संगमरमर का पूरा जंगल':'कुछ भी दोहराया नहीं'),540,250,64,cl(lt/.25),{fill:'#FFC95A'})}
function S13(lt,t){const T=R(36)-R(33),b=R(35)-R(33);kb(lt,T,1.0,1.06,540,980,540,960,()=>{x.fillStyle='#1c2a22';x.fillRect(-300,-300,W+600,H+600);glowAt(540,900,820,'rgba(255,215,140,.38)');x.fillStyle='#cdbf9e';x.fillRect(-300,1450,W+600,600);
    rkPillar(270,1500,1050,100,31,{});rkPillar(810,1500,1050,100,32,{});x.save();x.globalAlpha=.9;x.font=F(800,230);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#FFC95A';x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=24;x.fillText('≠',540,950);x.restore()});
  qmarks(lt,[[540,640,.1]]);tape(lt<b?'एक मंदिर, दो खंभे एक जैसे नहीं':'ये बात पता थी?',540,250,56,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>rkWorld(t),{cmt:'गिनती',c:.4,s:2.4,loop:S1,end:TOTAL+.9-R(36)})}
const SCN=[{at:0,f:S1},{at:R(3),f:S2,tr:'match',d:.5},{at:R(7),f:S3,tr:'whip',d:.4},{at:R(9),f:S4,tr:'iris2',d:.6},{at:R(10),f:S5,tr:'leak',d:.5},{at:R(12),f:S6,tr:'dip',d:.6},{at:R(15),f:S7,tr:'push',d:.5},
  {at:R(18),f:S8,tr:'fade',d:.5},{at:R(20),f:S9,tr:'whip',d:.4},{at:R(23),f:S10,tr:'match',d:.5},{at:R(26),f:S11,tr:'leak',d:.5},{at:R(30),f:S12,tr:'dip',d:.5},{at:R(33),f:S13,tr:'iris2',d:.6},{at:R(36),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'hit',.6);ev(.4,'wind',.25);ev(R(2),'boom',.5);ev(R(3)-.3,'whoosh',.35);ev(R(5),'hit',.5);ev(R(7)-.3,'whoosh',.35);ev(R(7),'hit',.5);ev(R(8),'boom',.55);ev(R(9)-.3,'whoosh',.35);ev(R(10),'pop',.4);ev(R(11),'hit',.45);
  ev(R(12)-.3,'whoosh',.3);ev(R(14),'sparkle',.5);ev(R(15)-.3,'whoosh',.35);ev(R(17),'hit',.5);ev(R(18)-.3,'riser',.5);ev(R(19),'hit',.55);ev(R(20)-.3,'whoosh',.35);ev(R(21),'pop',.45);ev(R(22),'pop',.4);ev(R(23)-.3,'whoosh',.3);ev(R(25),'sparkle',.5);
  ev(R(26)-.3,'whoosh',.35);ev(R(27),'stone',.5);ev(R(28),'stone',.5);ev(R(29),'drone',.4);ev(R(30)-.3,'whoosh',.35);ev(R(31),'boom',.5);ev(R(33)-.3,'whoosh',.3);ev(R(34),'hit',.45);ev(R(35),'pop',.4);outroHumanEv(R(36),{c:.4})}
