var BIGF=1,CAPY=1420;
// 07 Dwarkadhish flag — trend26 LOOP. PALETTE: dawn indigo-to-saffron sky + Gomti-sea teal + flag saffron/gold. Signature: the giant saffron flag on the 78 m spire with a tiny priest climbing up to it (loop: last scene = first scene).
TONE={warm:'rgba(255,170,80,.13)',shadow:'rgba(20,35,80,.2)',k:1};CAPC=['#FFB347','#7FE0E8'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[15],OUTRO=P[33];
KEYW=['बावन','गज','झंडा','बदलता','अठहत्तर','मीटर','शिखर','भगवान','कृष्ण','द्वारका','छप्पन','सीढ़ियाँ','सूरज','चाँद','मान्यता','वादा','श्रद्धा','रोज़','बार','खुद','निशान','जवाब','खरीदते','चढ़'];
const SEV=person({skin:'#8a5a3a',top:'bare',bottom:'dhoti',botCol:'#f0e6cc',border:'#c8401a',hair:RH.short('#120e0c'),mous:'#120e0c',tilak:'#f4f0e0',janeu:1,waist:'#c8401a'});
const OLD=person({skin:'#7a4e32',top:'bare',bottom:'dhoti',botCol:'#ece2c8',border:'#c8401a',hair:RH.bald('#e8e4dc'),beard:'#e8e4dc',mous:'#e8e4dc',tilak:'#f4f0e0',janeu:1,shawl:'#c8401a'});
const BHM=person({skin:'#9a6a46',top:'kurta',topCol:'#f0e8d4',bottom:'dhoti',botCol:'#f0e8d4',shawl:'#d8401e',hair:RH.short('#14100c'),mous:'#14100c',tilak:'#e84a1a'});
const BHK=person({female:1,skin:'#a06e48',top:'blouse',topCol:'#d8a020',bottom:'saree',botCol:'#b81e2a',border:'#f0d040',pallu:'#b81e2a',hair:RH.bun('#0e0a08'),hairBack:RH.bunBack('#0e0a08'),bindi:1,necklace:'#d4a017',bangle:'#c8302a'});
const LV={};
function setup(){
  LV.sv=LIVE(SEV,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.3)/.5)),t,1,.5));
  LV.sn=LIVE(SEV,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.2)/.6)),t,2,.5));
  LV.ol=LIVE(OLD,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,3,.5));
  LV.bm=LIVE(BHM,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.2)/.6)),t,4,.5));
  LV.bk=LIVE(BHK,(lt,t)=>idle(smoothPose({},POSE.namaste,ss((lt-.35)/.6)),t,5,.5));
  LV.bt=LIVE(BHM,(lt,t)=>idle(smoothPose({},POSE.thali,ss((lt-.3)/.6)),t,6,.5));
  LV.bq=LIVE(BHM,(lt,t)=>idle({head:-.1,lsh:.3,lel:-1.6,rsh:.2,rel:-.2},t,7,.5));
  LV.sm=LIVE(SEV,(lt,t)=>idle(smoothPose({},POSE.bless,ss((lt-.3)/.6)),t,8,.5));
  LV.s1=LIVE(BHM,(lt,t)=>idle({rsh:.2,rel:.1,lsh:.2,lel:.1},t,9,.5));
  LV.s2=LIVE(BHK,(lt,t)=>idle({rsh:.2,rel:.1,lsh:.2,lel:.1},t,10,.5));
}
// ---------- world ----------
const DK={cx:470,by:1600,s:.86};
function dkSky(m,t){
  const S=[['#2a4272','#7a6a9a','#f0996a','#ffd28a'],['#3f86cc','#86bde6','#d6ebf6'],['#2a2f66','#8a5a8a','#f0805a','#ffc070'],['#080e26','#14224c','#2c3c70']][m];
  skyV(S);
  if(m==0)glowAt(760,1280,700,'rgba(255,200,120,.55)');
  if(m==2)glowAt(300,1250,650,'rgba(255,150,90,.5)');
  if(m==3){for(let i=0;i<46;i++){x.fillStyle='rgba(255,255,235,'+(.25+.6*Math.abs(Math.sin(t*.8+i)))+')';x.beginPath();x.arc(hash(i)*W,hash(i+3)*1000,1.2+hash(i+7)*2,0,6.28);x.fill()}}
  else cloudBank(t,m==1?380:560,m==0?'rgba(255,190,160,.22)':(m==1?'rgba(255,255,255,.55)':'rgba(255,160,130,.22)'),5,8)}
function dkSea(y,t,dim=0){
  const g=x.createLinearGradient(0,y,0,y+260);g.addColorStop(0,dim?'#1c4a64':'#3a8aa6');g.addColorStop(1,dim?'#10303f':'#1f5a74');x.fillStyle=g;x.fillRect(-300,y,W+600,1000);
  x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=3;
  for(let r=0;r<5;r++){for(let i=0;i<9;i++){const px=((i*160+r*70+t*(18+r*6))%(W+300))-150,py=y+14+r*24;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+30,py-7,px+60,py);x.stroke()}}}
function dkGround(y){const g=x.createLinearGradient(0,y,0,y+420);g.addColorStop(0,'#b9a07c');g.addColorStop(1,'#8a7452');x.fillStyle=g;x.fillRect(-300,y,W+600,900);
  x.fillStyle='rgba(60,40,20,.25)';for(let i=0;i<6;i++)x.fillRect(-300,y+10+i*34,W+600,3)}
function sprW(yl){const u=cl((-yl-330)/660);return 36+130*Math.pow(1-u,1.3)}
// Dwarkadhish: wide mandapa + tall stepped shikhara. local y up = negative.
function dkTemple(cx,by,s,t,o={}){x.save();x.translate(cx,by);x.scale(s,s);
  x.fillStyle='#a88c66';x.fillRect(-330,-46,660,46);x.fillStyle='#bba070';x.fillRect(-310,-76,620,30);
  // mandapa hall
  let g=x.createLinearGradient(-260,0,260,0);g.addColorStop(0,'#e6d2ac');g.addColorStop(.6,'#d8c096');g.addColorStop(1,'#b09874');x.fillStyle=g;x.fillRect(-270,-230,540,154);
  x.fillStyle='#8a7050';x.fillRect(-270,-236,540,12);
  for(let i=0;i<5;i++){const px=-210+i*105;x.fillStyle='#5a3a22';x.beginPath();x.moveTo(px-30,-80);x.lineTo(px-30,-170);x.quadraticCurveTo(px,-206,px+30,-170);x.lineTo(px+30,-80);x.closePath();x.fill();
    x.fillStyle='rgba(255,200,110,'+(.55+.15*Math.sin(t*3+i))+')';x.beginPath();x.moveTo(px-20,-80);x.lineTo(px-20,-164);x.quadraticCurveTo(px,-190,px+20,-164);x.lineTo(px+20,-80);x.closePath();x.fill()}
  // stepped roofs
  for(let i=0;i<5;i++){const w=250-i*34,y=-236-i*26;x.fillStyle=i%2?'#c8ae84':'#d6bf98';x.fillRect(-w,y-26,w*2,26);x.fillStyle='rgba(60,40,20,.35)';x.fillRect(-w,y-4,w*2,4)}
  // shikhara
  const y0=-366,y1=-990;x.beginPath();for(let i=0;i<=40;i++){const yl=lerp(y0,y1,i/40);i?x.lineTo(-sprW(yl),yl):x.moveTo(-sprW(yl),yl)}for(let i=40;i>=0;i--){const yl=lerp(y0,y1,i/40);x.lineTo(sprW(yl),yl)}x.closePath();
  g=x.createLinearGradient(-170,0,170,0);g.addColorStop(0,'#eedcb6');g.addColorStop(.55,'#dcc49a');g.addColorStop(1,'#a88c64');x.fillStyle=g;x.fill();x.save();x.clip();
  for(let yl=y0;yl>y1;yl-=34){x.fillStyle='rgba(70,45,20,.28)';x.fillRect(-200,yl,400,5);x.fillStyle='rgba(255,245,215,.35)';x.fillRect(-200,yl-5,400,3)}
  x.strokeStyle='rgba(80,55,25,.32)';x.lineWidth=4;for(const k of[-.6,-.2,.2,.6]){x.beginPath();for(let i=0;i<=40;i++){const yl=lerp(y0,y1,i/40);const px=sprW(yl)*k;i?x.lineTo(px,yl):x.moveTo(px,yl)}x.stroke()}x.restore();
  // small turrets
  for(const sx of[-1,1]){x.fillStyle='#d2ba90';x.beginPath();x.moveTo(sx*200-34,-250);x.lineTo(sx*200-22,-380);x.lineTo(sx*200,-430);x.lineTo(sx*200+22,-380);x.lineTo(sx*200+34,-250);x.closePath();x.fill()}
  // amalaka + kalash + pole
  x.fillStyle='#e8cf98';x.beginPath();x.ellipse(0,-1000,52,17,0,0,6.28);x.fill();x.strokeStyle='#8a6a38';x.lineWidth=3;x.stroke();
  x.fillStyle='#d4a017';x.beginPath();x.ellipse(0,-1032,22,28,0,0,6.28);x.fill();
  x.fillStyle='#7a5a2a';x.fillRect(-4,-1215,8,190);x.fillStyle='#e8b830';x.beginPath();x.arc(0,-1220,9,0,6.28);x.fill();
  x.restore()}
// waving flag: (px,py) top-left attach on the pole; swallow-tail; sun+moon emblem
function dkFlag(px,py,w,h,t,o={}){const N=30,amp=o.amp??h*.15,sp=o.sp??5,col=o.col||'#ff8a1e',tail=.2,al=o.a??1,nb=o.emb??1;
  const yo=u=>(Math.sin(t*sp-u*5.5)*amp+Math.sin(t*sp*.6-u*3)*amp*.4)*u;
  x.save();x.globalAlpha=al;
  for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N,x0=px+u0*w,x1=px+u1*w+1.2,a0=yo(u0),a1=yo(u1);const sh=Math.cos(t*sp-u0*5.5)*.22;
    let ya=0,yb=h,yc=h,yd=0;let top=null;
    if(u0>1-tail){const k0=(u0-(1-tail))/tail,k1=(u1-(1-tail))/tail;top=[h/2*(1-k0),h/2*(1-k1),h/2*(1+k0),h/2*(1+k1)]}
    x.fillStyle=shd(col,sh);
    const quad=(y00,y01,y10,y11,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(x0,py+a0+y00);x.lineTo(x1,py+a1+y01);x.lineTo(x1,py+a1+y11);x.lineTo(x0,py+a0+y10);x.closePath();x.fill()};
    const cc=shd(col,sh),bd=shd('#d8301a',sh);
    if(!top){quad(0,0,h,h,cc);quad(0,0,h*.07,h*.07,bd);quad(h*.93,h*.93,h,h,bd)}
    else{quad(0,0,top[0],top[1],cc);quad(top[2],top[3],h,h,cc);quad(0,0,h*.07,h*.07,bd);quad(h*.93,h*.93,h,h,bd)}}
  if(nb){for(const [u,kind] of[[.3,0],[.66,1]]){const cy=py+h/2+yo(u),cxx=px+u*w,sl=Math.atan2(yo(u+.02)-yo(u-.02),.04*w),r=h*.2;x.save();x.translate(cxx,cy);x.rotate(sl);
      if(!kind){x.strokeStyle='#ffe27a';x.lineWidth=r*.12;for(let i=0;i<12;i++){const a=i/12*6.28;x.beginPath();x.moveTo(Math.cos(a)*r*1.1,Math.sin(a)*r*1.1);x.lineTo(Math.cos(a)*r*1.5,Math.sin(a)*r*1.5);x.stroke()}x.fillStyle='#ffd23a';x.beginPath();x.arc(0,0,r,0,6.28);x.fill();x.fillStyle='#ffb814';x.beginPath();x.arc(0,0,r*.62,0,6.28);x.fill()}
      else{x.save();x.beginPath();x.rect(-4*r,-4*r,8*r,8*r);x.moveTo(r*.5+r*.92,-r*.2);x.arc(r*.5,-r*.2,r*.92,0,6.28);x.clip('evenodd');x.fillStyle='#f6f2e4';x.beginPath();x.arc(0,0,r*1.1,0,6.28);x.fill();x.restore()}x.restore()}}
  x.restore()}
function dkSun(cx,cy,r){x.save();glowAt(cx,cy,r*3,'rgba(255,210,120,.5)');x.strokeStyle='#ffe27a';x.lineWidth=r*.1;for(let i=0;i<12;i++){const a=i/12*6.28;x.beginPath();x.moveTo(cx+Math.cos(a)*r*1.2,cy+Math.sin(a)*r*1.2);x.lineTo(cx+Math.cos(a)*r*1.6,cy+Math.sin(a)*r*1.6);x.stroke()}x.fillStyle='#ffd23a';x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();x.fillStyle='#ffb814';x.beginPath();x.arc(cx,cy,r*.62,0,6.28);x.fill();x.restore()}
function dkMoon(cx,cy,r){x.save();glowAt(cx,cy,r*3,'rgba(190,210,255,.4)');x.save();x.beginPath();x.rect(cx-4*r,cy-4*r,8*r,8*r);x.moveTo(cx+r*.45+r*.86,cy-r*.18);x.arc(cx+r*.45,cy-r*.18,r*.86,0,6.28);x.clip('evenodd');x.fillStyle='#f6f2e4';x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();x.restore();x.restore()}
// tiny paper cut-out devotee (background crowd)
function dkTiny(cx,cy,s,col,t,ph=0){const b=Math.abs(Math.sin(t*4+ph))*3*s;x.save();x.translate(cx,cy-b);x.scale(s,s);x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(0,b/s,18,5,0,0,6.28);x.fill();
  x.fillStyle=col;x.beginPath();x.moveTo(-15,0);x.lineTo(-11,-62);x.lineTo(11,-62);x.lineTo(15,0);x.closePath();x.fill();x.fillStyle='#8a5a3a';x.beginPath();x.arc(0,-76,13,0,6.28);x.fill();x.fillStyle='#14100c';x.beginPath();x.arc(0,-80,13,Math.PI,0);x.fill();x.restore()}
// priest silhouette on the spire (u=1 at the top, beside the pole)
function dkPriest(u,t){const s=DK.s,yl=lerp(-430,-1010,u),sy=DK.by+yl*s,sx=DK.cx+(sprW(yl)+14)*s;
  x.save();x.strokeStyle='#6a4a2a';x.lineWidth=3;x.beginPath();x.moveTo(sx+10,DK.by-380*s);x.lineTo(sx+10,sy-30);x.stroke();for(let yy=DK.by-400*s;yy>sy-20;yy-=22){x.beginPath();x.moveTo(sx+4,yy);x.lineTo(sx+16,yy);x.stroke()}
  x.translate(sx,sy);const w=Math.sin(t*3)*2;x.fillStyle='#3a2216';x.beginPath();x.moveTo(-9,22);x.lineTo(-8,-22);x.lineTo(8,-22);x.lineTo(9,22);x.closePath();x.fill();
  x.fillStyle='#e8841a';x.fillRect(-9,-18,18,8);x.fillStyle='#8a5a3a';x.beginPath();x.arc(0,-31,8,0,6.28);x.fill();x.fillStyle='#14100c';x.beginPath();x.arc(0,-33,8,Math.PI,0);x.fill();
  x.strokeStyle='#3a2216';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(8,-18);x.lineTo(16,-34+w);x.stroke();x.restore()}
// Krishna: gentle golden glow with a mor-pankh (peacock feather) and a flute — symbolic, respectful
function dkKrishna(cx,cy,s,t,k=1){if(k<=0)return;x.save();x.globalAlpha=ss(k);const pu=1+.05*Math.sin(t*2);
  glowAt(cx,cy,330*s*pu,'rgba(255,220,130,.6)');glowAt(cx,cy,190*s*pu,'rgba(255,245,200,.7)');
  x.translate(cx,cy);x.scale(s,s);x.rotate(-.12);x.strokeStyle='#e8c85a';x.lineWidth=4;x.beginPath();x.arc(0,0,120,0,6.28);x.stroke();
  x.strokeStyle='#2a6a4a';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(6,90);x.quadraticCurveTo(-8,30,0,-30);x.stroke();
  for(let i=0;i<9;i++){const yy=-20-i*7,w=26-i*1.4;x.strokeStyle=i%2?'#1f8a6a':'#2fa07a';x.lineWidth=2;x.beginPath();x.moveTo(0,yy);x.lineTo(-w,yy-9);x.moveTo(0,yy);x.lineTo(w,yy-9);x.stroke()}
  x.fillStyle='#1a6aa0';x.beginPath();x.ellipse(0,-44,17,26,0,0,6.28);x.fill();x.fillStyle='#e8c030';x.beginPath();x.ellipse(0,-44,10,16,0,0,6.28);x.fill();x.fillStyle='#17306a';x.beginPath();x.ellipse(0,-42,5,9,0,0,6.28);x.fill();
  x.strokeStyle='#e8b830';x.lineWidth=7;x.beginPath();x.moveTo(-84,52);x.lineTo(84,-8);x.stroke();x.fillStyle='#7a4a1a';for(let i=0;i<5;i++){x.beginPath();x.arc(-40+i*22,34-i*7,2.6,0,6.28);x.fill()}x.restore()}
// the hero set: spire + flag + priest (used by S1 and the loop-closing last scene)
function dkHero(t,o={}){const m=o.mode??0;dkSky(m,t);if(m==0)dkSun(800,DK.by-165,72);dkSea(DK.by-160,t,m==3);
  dkGround(DK.by);dkTemple(DK.cx,DK.by,DK.s,t);
  if(o.flag!==false)dkFlag(DK.cx+4,DK.by-1160*DK.s,o.fw||430,o.fh||190,t,{emb:1});
  if(o.priest!==undefined&&o.priest!==null)dkPriest(o.priest,t)}
// stairs: front-on staircase toward the gate
function dkSteps(t,lt){dkSky(1,t);dkSea(1160,t);
  dkGround(1010);dkTemple(540,1010,.62,t);
  const y0=1000,y1=1620,n=14;for(let i=0;i<n;i++){const k=i/n,yy=y0+(y1-y0)*k*k*.2+k*(y1-y0)*.8,yn=y0+(y1-y0)*(i+1)/n,wd=lerp(360,980,k),wn=lerp(360,980,(i+1)/n);
    x.fillStyle=i%2?'#e0cca6':'#c9b088';x.beginPath();x.moveTo(540-wd/2,yy);x.lineTo(540+wd/2,yy);x.lineTo(540+wn/2,yn);x.lineTo(540-wn/2,yn);x.closePath();x.fill();x.fillStyle='rgba(60,40,20,.3)';x.fillRect(540-wd/2,yy,wd,4)}
  x.strokeStyle='#8a6a40';x.lineWidth=8;x.beginPath();x.moveTo(360,1000);x.lineTo(60,1640);x.moveTo(720,1000);x.lineTo(1020,1640);x.stroke()}
function dkTinyUp(t,lt){for(let i=0;i<7;i++){const k=((lt*.07+i/7)%1);const yy=lerp(1560,1020,k),wd=lerp(980,360,1-(yy-1000)/620);const px=540+(hash(i+2)-.5)*wd*.8;dkTiny(px,yy,lerp(1.15,.55,1-(yy-1000)/620),['#e8841a','#c0301a','#f0e8d4','#2a6aa0','#b8a020','#a03a6a','#3a8a5a'][i],t,i)}}
function dkStall(t){x.fillStyle='#caa27a';x.fillRect(-300,-300,W+600,H+600);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(255,220,160,.5)');g.addColorStop(1,'rgba(90,50,20,.35)');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='#6a4a2a';x.fillRect(0,520,W,16);const cols=['#ff8a1e','#d8301a','#f6f2e4','#e8b830','#ff8a1e'];for(let i=0;i<5;i++){const px=60+i*200,sw=Math.sin(t*1.5+i)*5;x.fillStyle=cols[i];x.beginPath();x.moveTo(px,536);x.lineTo(px+150,536);x.lineTo(px+150+sw,1250);x.lineTo(px+sw,1250);x.closePath();x.fill();x.fillStyle='rgba(0,0,0,.12)';x.fillRect(px+110,536,40,700)}
  x.fillStyle='#5a3a1e';x.fillRect(0,1250,W,700)}
// ---------- scenes ----------
function S1(lt,t){const T=R(2);kb(lt,T,1.0,1.1,540,960,500,880,()=>dkHero(t,{mode:0,priest:1}));
  tape(lt<R(1)?'52 गज का झंडा!':'दिन में कई बार बदलता है!',540,250,70,cl(lt/.25));countTo(52,' गज',540,430,120,(lt-.1)/.9)}
function S2(lt,t){const T=R(4)-R(2),b=R(3)-R(2);kb(lt,T,1.2,1.0,540,1300,540,960,()=>{dkHero(t,{mode:0,priest:ss(lt/T)*.6+.4});
    const k=ss((lt-.2)/1.2);x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.moveTo(150,DK.by);x.lineTo(150,lerp(DK.by,DK.by-1010*DK.s,k));x.stroke();
    for(let i=0;i<=10;i++){const yy=DK.by-i*101*DK.s;if(yy<lerp(DK.by,DK.by-1010*DK.s,k)-2)continue;x.beginPath();x.moveTo(135,yy);x.lineTo(i%5?165:185,yy);x.stroke()}
    dkTiny(250,DK.by-4,1.1,'#2a6aa0',t,1);dkTiny(300,DK.by-2,1.0,'#c0301a',t,3)});
  tape(lt<b?'ये झंडा…':'78 मीटर ऊँचे शिखर पर',540,250,66,cl(lt/.25));countTo(78,' मीटर',790,1060,92,(lt-b+.2)/1.2)}
function S3(lt,t){const T=R(6)-R(4),b=R(5)-R(4);kb(lt,T,1.0,1.06,540,960,540,930,()=>{dkStall(t);dkFlag(500,560,480,250,t,{sp:2.2,amp:30});
    putLive(LV.bt,lt,t,330,1500,590,1)});
  tape(lt<b?'भक्त इसे चढ़ाने के लिए…':'नया झंडा खुद खरीदते हैं',540,250,60,cl(lt/.25));chip('नया झंडा',760,920,60,(lt-.2)/.4,'#FFB347');chip('खुद खरीदते हैं',740,1040,52,(lt-b)/.4,'#7FE0E8')}
function S4(lt,t){const T=R(7)-R(6);dkSky(3,t);x.fillStyle='rgba(8,12,30,.55)';x.fillRect(0,0,W,H);
  indiaMap(540,980,760,lt/.9,[.075,.43],'द्वारका • गुजरात');tape('गुजरात का द्वारका',540,250,68,cl(lt/.25));
  x.save();x.globalAlpha=.7*ss(lt/.6);x.strokeStyle=CAPC[0];x.lineWidth=4;x.setLineDash([12,10]);x.beginPath();x.arc(540-380+.075*760,980-418+.43*836,70+10*Math.sin(t*4),0,6.28);x.stroke();x.restore()}
function S5(lt,t){const T=R(9)-R(7),b=R(8)-R(7);kb(lt,T,1.0,1.12,540,1000,500,860,()=>{dkHero(t,{mode:0,priest:1});dkKrishna(DK.cx,470,.9,t,(lt-b)/.6)});
  tape(lt<b?'द्वारकाधीश मंदिर':'भगवान कृष्ण का धाम',540,250,66,cl(lt/.25))}
function S6(lt,t){const T=R(11)-R(9),b=R(10)-R(9);kb(lt,T,1.0,1.06,540,1000,540,960,()=>{dkSteps(t,lt);dkTinyUp(t,lt);putLive(LV.s1,lt,t,320,1230,230,1);putLive(LV.s2,lt,t,760,1330,260,1)});
  tape(lt<b?'यहाँ तक पहुँचने के लिए…':'सीढ़ियाँ चढ़नी पड़ती हैं',540,250,62,cl(lt/.25));countTo(56,' सीढ़ियाँ',540,440,110,(lt-b+.1)/1.1)}
function S7(lt,t){const T=R(13)-R(11),b=R(12)-R(11);kb(lt,T,1.3,1.5,640,780,680,760,()=>dkHero(t,{mode:0,priest:1,fw:520,fh:230}));
  tape(lt<b?'और सबसे ऊपर…':'लहराता वही झंडा',540,250,66,cl(lt/.25))}
function S8(lt,t){const T=R(15)-R(13),b=R(14)-R(13);kb(lt,T,1.0,1.06,540,1000,540,960,()=>{dkHero(t,{mode:2,priest:1});x.fillStyle='rgba(10,10,30,.35)';x.fillRect(-300,-300,W+600,H+600);putLive(LV.bq,lt,t,350,1500,590,1)});
  qmarks(lt,[[820,620,.15],[930,880,-.12]]);tape(lt<b?'तो रोज़ इतना बड़ा झंडा…':'क्यों बदला जाता है?',540,250,64,cl(lt/.25))}
function S9(lt,t){const T=R(17)-R(15),b=R(16)-R(15);kb(lt,T,1.0,1.05,540,960,540,960,()=>{dkSky(3,t);glowAt(540,950,700,'rgba(255,170,80,.28)');x.fillStyle='#7a5a2a';x.fillRect(58,760,10,560);dkFlag(70,830,940,420,t,{sp:3.2,amp:50});
    const k=ss((lt-.4)/1.2),cx=lerp(280,610,k);x.save();x.strokeStyle='#FFB347';x.lineWidth=12;x.setLineDash([22,14]);x.lineDashOffset=-t*40;x.beginPath();x.arc(cx,1040,190,0,6.28);x.stroke();x.setLineDash([]);x.lineWidth=18;x.lineCap='round';x.beginPath();x.moveTo(cx+135,1175);x.lineTo(cx+250,1300);x.stroke();x.restore()});
  tape(lt<b?'क्योंकि जवाब…':'झंडे के निशान में छिपा है',540,250,62,cl(lt/.25),{fill:'#FFB347'})}
function S10(lt,t){const T=R(19)-R(17),b=R(18)-R(17);kb(lt,T,1.0,1.06,540,960,540,960,()=>{dkSky(0,t);x.fillStyle='#7a5a2a';x.fillRect(58,700,10,640);dkFlag(70,760,940,520,t,{sp:2.6,amp:50})});
  tape('झंडे पर…',540,250,70,cl(lt/.25));chip('सूरज',330,520,60,(lt-b+.3)/.4,'#FFD23A');chip('चाँद',700,520,60,(lt-b)/.4,'#F6F2E4')}
function S11(lt,t){const T=R(23)-R(19),c=R(20)-R(19),d=R(21)-R(19);kb(lt,T,1.0,1.1,540,1000,500,860,()=>{dkSky(3,t);const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(255,190,100,.85)');g.addColorStop(.5,'rgba(255,190,100,.15)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);
    dkSun(170,800,100);dkMoon(910,800,90);dkSea(DK.by-160,t,1);dkGround(DK.by);dkTemple(DK.cx,DK.by,DK.s,t);dkFlag(DK.cx+4,DK.by-1160*DK.s,430,190,t);dkKrishna(DK.cx,470,1.0+.15*ss((lt-d)/.8),t,(lt-d+.2)/.6)});
  tape(lt<c?'मान्यता है…':(lt<d?'जब तक सूरज और चाँद रहेंगे':'तब तक कृष्ण, यहीं रहेंगे'),540,250,58,cl(lt/.25))}
function S12(lt,t){const T=R(27)-R(23),c=R(25)-R(23);kb(lt,T,1.7,1.9,500,760,520,740,()=>{dkSky(((lt/2.2)|0)%2?2:0,t);dkSea(DK.by-160,t);dkGround(DK.by);dkTemple(DK.cx,DK.by,DK.s,t);dkPriest(1,t);
    const ph=(lt/2.2)%1,py=DK.by-1160*DK.s;
    if(ph<.4){const k=ss(ph/.4);dkFlag(DK.cx+4,py+k*150,430,190,t,{col:'#caa070',a:1-k,emb:0})}
    else if(ph>.55){const k=ss((ph-.55)/.45);dkFlag(DK.cx+4,py+(1-k)*150,430,190,t,{a:k})}});
  tape(lt<c?'झंडा बार बार बदलता है':'जैसे ये वादा रोज़ दोहराया जा रहा हो',540,250,54,cl(lt/.25));chip('दिन '+(1+Math.floor(lt/2.2)),540,420,56,lt/.4,'#FFB347')}
function S13(lt,t){const T=R(30)-R(27),b=R(29)-R(27);kb(lt,T,1.0,1.06,540,1000,540,960,()=>{dkHero(t,{mode:2,priest:1});x.fillStyle='rgba(30,10,10,.3)';x.fillRect(-300,-300,W+600,H+600);putLive(LV.bm,lt,t,280,1500,590,1);putLive(LV.bk,lt,t,800,1500,580,1)});
  tape(lt<b?'और भक्त खुद, ये झंडा चढ़वाते हैं':'अपनी श्रद्धा के साथ',540,250,56,cl(lt/.25))}
function S14(lt,t){const T=R(33)-R(30),b=R(32)-R(30);kb(lt,T,1.0,1.06,540,1000,540,960,()=>{dkHero(t,{mode:1,priest:1});putLive(LV.sv,lt,t,340,1500,590,1)});
  tape(lt<b?'मंदिर का झंडा भी, रोज़ बदलता है':'ये बात पता थी?',540,250,56,cl(lt/.25));if(lt>b-.3)qmarks(lt-b+.9,[[830,640,.15],[930,900,-.12]]);factCard('1','रोज़ नया झंडा',540,410,(lt-.3)/.4,42)}
function OUT(lt,t){outroHuman(lt,t,l=>{dkHero(t,{mode:0,priest:cl(.55+.45*ss(l/4.4))})},{cmt:'झंडा',c:.35,s:2.3,loop:S1,end:TOTAL+.9-R(33)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'match',d:.5},{at:R(4),f:S3,tr:'whip',d:.4},{at:R(6),f:S4,tr:'iris2',d:.6},{at:R(7),f:S5,tr:'leak',d:.5},{at:R(9),f:S6,tr:'dip',d:.5},{at:R(11),f:S7,tr:'push',d:.5},
  {at:R(13),f:S8,tr:'fade',d:.5},{at:R(15),f:S9,tr:'whip',d:.4},{at:R(17),f:S10,tr:'match',d:.5},{at:R(19),f:S11,tr:'leak',d:.5},{at:R(23),f:S12,tr:'dip',d:.5},{at:R(27),f:S13,tr:'iris2',d:.6},{at:R(30),f:S14,tr:'push',d:.5},{at:R(33),f:OUT,tr:'fade',d:.6}];
function events(){ev(0,'hit',.6);ev(.4,'wind',.3);ev(R(1),'boom',.5);ev(R(2)-.3,'whoosh',.35);ev(R(3),'hit',.55);ev(R(4)-.3,'whoosh',.4);ev(R(5),'hit',.5);ev(R(6)-.25,'whoosh',.35);ev(R(7),'pop',.4);ev(R(8),'sparkle',.4);
  ev(R(9)-.3,'whoosh',.35);ev(R(10),'boom',.55);ev(R(11)-.3,'whoosh',.35);ev(R(12),'pop',.4);ev(R(13)-.3,'whoosh',.4);ev(R(14),'hit',.5);ev(R(15),'riser',.5);ev(R(16),'hit',.55);ev(R(17)-.3,'whoosh',.35);ev(R(18),'boom',.55);
  ev(R(19)-.3,'whoosh',.3);ev(R(21),'sparkle',.5);ev(R(23)-.3,'whoosh',.35);ev(R(24),'hit',.4);ev(R(25),'drone',.4);ev(R(27)-.3,'whoosh',.35);ev(R(29),'sparkle',.4);ev(R(30)-.3,'whoosh',.3);ev(R(32),'hit',.45);outroHumanEv(R(33),{c:.35})}
