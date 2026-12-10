var BIGF=1,CAPY=1660;
// Bijli Mahadev (Kullu) — mature cinematic. PALETTE: storm slate-violet + electric white + pine green. Signature: real lightning strike on the hilltop temple & mast, linga shattering and rejoined with butter.
useStyle('cine',()=>{grade(1,'rgba(140,150,220,.08)');bars(1)});const R=k=>P[k];const RAAZ=P[13],OUTRO=P[16];
KEYW=['बिजली','शिवलिंग','मक्खन','कुल्लू','ढाई','शिव','ख़ुद','क्यों','ऊँचाई','सबसे','साठ','ध्वज-स्तंभ','महादेव"'];
const PUJ=person({skin:'#9a6844',top:'kurta',topCol:'#e8e0d0',bottom:'pants',botCol:'#d8d0c0',crown:(g,u,sp,rx,ry)=>{const y0=-ry*.7;g.fillStyle='#3a5a3a';g.beginPath();g.ellipse(0,y0+u*.05,rx*1.02,u*.12,0,0,6.28);g.fill();g.fillStyle='#c8401c';g.fillRect(-rx,y0+u*.02,rx*2,u*.05)},mous:'#2a2420',tilak:'#e8501a',shawl:'#8a2a1a'});
const DEV=person({female:1,skin:'#c08860',top:'kurta',topCol:'#6a2a4a',bottom:'pants',botCol:'#3a2a3a',hair:RH.bun('#120e0c'),bindi:1,shawl:'#d8c8a0'});
const LV={};
function setup(){LV.p=LIVE(PUJ,(lt,t)=>idle(smoothPose(POSE.stand,{rsh:.4,rel:-1.5,lsh:.4,lel:-1.5,head:.12},ss((lt-.3)/1)),t,1,.7));LV.d=LIVE(DEV,(lt,t)=>idle(POSE.namaste,t,2,.7));LV.pt=LIVE(PUJ,(lt,t)=>idle(smoothPose(POSE.stand,{rsh:2.3,rel:-.15,lsh:.35,lel:-.6,head:-.12},ss((lt-.4)/.9)),t,3,.7));LV.dr=LIVE(DEV,(lt,t)=>idle(smoothPose(POSE.namaste,{lsh:2.85,lel:-.35,rsh:2.85,rel:-.35,head:-.22},ss((lt-1.4)/.8)-ss((lt-3.0)/.8)+ss((lt-3.4)/.6)),t,2,.7));LV.pl=LIVE(PUJ,(lt,t)=>idle(smoothPose({rsh:.4,rel:-1.5,lsh:.4,lel:-1.5},{rsh:.4,rel:-1.5,lsh:.4,lel:-1.5,head:-.25},ss((lt-1.5)/.4)*(1-ss((lt-2.6)/.6))+ss((lt-3.5)/.4)),t,5,.7));LV.up=LIVE(PUJ,(lt,t)=>idle({rsh:.4,rel:-1.5,lsh:.4,lel:-1.5,head:-.18},t,4,.7))}
function peak(t,o={}){skyV(o.night?['#0a0c18','#1c2038','#3a3a58']:['#1a1c30','#3a3a5a','#8a7a9a']);cloudBank(t,180,'rgba(20,22,36,.7)',7,18);
  snowPeaks(1000,'#2a3040','#d8dce8',3);ridge(1150,120,1,'#1e2a24',0,t);ridge(1260,90,4,'#16201a',0,t);pineForest(1250,'#0e1a12',26,5,.9);
  x.fillStyle='#2a3a2a';x.beginPath();x.moveTo(140,1320);x.quadraticCurveTo(540,1060,940,1320);x.lineTo(940,H);x.lineTo(140,H);x.closePath();x.fill();
  himTemple(540,1200,.62);x.fillStyle='#4a3020';x.fillRect(720,760,12,440);x.fillStyle='#c8401c';x.beginPath();x.moveTo(732,770);x.lineTo(790,790);x.lineTo(732,812);x.closePath();x.fill()}
function flashAt(lt,at){const d=lt-at;return d>0&&d<.5?Math.max(0,1-d/.5)*(d<.08||(d>.16&&d<.24)?1:.4):0}
function S1(lt,t){const T2=R(2),T3=R(3),f=flashAt(lt,R(1));if(lt<T2){x.save();camT(1.25-.15*ss(lt/T2),540,1000,0,f*8);peak(t,{night:1});x.restore();if(f>0){boltPath(560,0,726,770,7,8,f);x.fillStyle='rgba(220,230,255,'+(f*.45)+')';x.fillRect(0,0,W,H)}tape(lt<R(1)?'यहाँ भगवान पर…':'बिजली गिरती है!',540,250,78,cl(lt/.3))}
  else{const l=lt-T2;x.fillStyle='#120e0c';x.fillRect(0,0,W,H);glowAt(540,1100,520,'rgba(255,170,80,.4)');const crack=ss(l/.6),join=ss((lt-T3-.2)/1.6);
    x.save();x.translate(540,1300);for(let i=0;i<5;i++){const off=(1-join)*crack*(i-2)*36;x.save();x.translate(off,-(1-join)*crack*Math.abs(i-2)*10);x.beginPath();x.rect(-150+i*60,-400,60,420);x.clip();shivling(0,0,1.6,0);x.restore()}x.restore();
    if(lt>T3){putLive(LV.p,l,t,790,1440,520,1);x.save();x.globalAlpha=join;x.fillStyle='rgba(255,240,200,.55)';x.beginPath();x.moveTo(470,1170);x.quadraticCurveTo(540,1020,610,1170);x.closePath();x.fill();x.restore();lab('मक्खन से जोड़ा',540,420,46,(lt-T3)/.4,'#FFE2B0')}
    else lab('शिवलिंग टुकड़े-टुकड़े',540,420,46,l/.4);tape('टूटा… फिर जुड़ा',540,250,66,cl(l/.3))}}
function S2(lt,t){kb(lt,5,1.0,1.12,540,1050,540,980,()=>peak(t,{}));putLive(LV.d,lt,t,300,1480,560,1);putLive(LV.p,lt,t,790,1480,560,1);tape('बिजली महादेव • कुल्लू',540,250,64,cl(lt/.3));if(lt>R(6)-R(5))lab('~2,450 मीटर ऊँचाई',540,420,46,(lt-(R(6)-R(5)))/.4)}
function S3(lt,t){peak(t,{night:1});const f=flashAt(lt,1.6)+flashAt(lt,3.6);if(f>0){boltPath(560,0,726,770,lt>3?11:7,7,f);x.fillStyle='rgba(220,230,255,'+(f*.35)+')';x.fillRect(0,0,W,H)}
  putLive(LV.dr,lt,t,390,1480,560,1);putLive(LV.pl,lt,t,780,1480,560,1);rainFall(t,90);tape('मान्यता है…',540,250,74,cl(lt/.3));lab('शिव ख़ुद बिजली सहते हैं',540,420,44,(lt-.6)/.4)}
function S4(lt,t){x.save();camT(1.08+.06*ss(lt/5));peak(t,{night:1});x.restore();putLive(LV.up,lt,t,300,1480,560,1);rainFall(t,70);tape('बिजली यहीं क्यों?',540,250,70,cl(lt/.3));if(lt>R(11)-R(10))lab('जवाब: इसकी ऊँचाई में…',540,420,46,(lt-(R(11)-R(10)))/.4)}
function S5(lt,t){const T14=R(14)-R(13),T15=R(15)-R(13);peak(t,{});putLive(LV.pt,lt,t,250,1480,560,1);
  // height arrows: hilltop highest, then mast tallest
  if(lt<T14){arrowL(940,1320,940,1060,(lt-.3)/.6,'rgba(246,231,200,.9)',6);lab('सबसे ऊँची जगह',820,1000,42,(lt-.6)/.4)}
  else{x.save();x.strokeStyle='rgba(255,181,71,.9)';x.lineWidth=4;x.setLineDash([12,8]);x.beginPath();x.moveTo(780,760);x.lineTo(780,1200);x.stroke();x.restore();lab('~60 फ़ुट ध्वज-स्तंभ',860,960,40,(lt-T14)/.4,'#FFB547')}
  if(lt>T15){const f=flashAt(lt,T15+.3);if(f>0){boltPath(600,0,726,770,13,8,f);x.fillStyle='rgba(220,230,255,'+(f*.35)+')';x.fillRect(0,0,W,H)}lab('बिजली सबसे ऊँची चीज़ ढूँढती है',540,420,42,(lt-T15)/.4)}
  tape('सबसे ऊँचा = निशाना',540,250,66,cl(lt/.3))}
function OUT(lt,t){outroCine(lt,t,l=>{peak(t,{night:1});putLive(LV.d,9,t,320,1480,560,1);putLive(LV.p,9,t,780,1480,560,1)},{t1:'दर्शन किए हैं?',cmt:'हर हर महादेव',c:.7,s:2.7})}
const SCN=[{at:0,f:S1},{at:R(5),f:S2,tr:'dip',d:.6},{at:R(7),f:S3,tr:'fade',d:.5},{at:R(10),f:S4,tr:'fade',d:.5},{at:R(13),f:S5,tr:'dip',d:.6},{at:R(16),f:OUT,tr:'fade',d:.5}];
function events(){ev(0,'wind',.6);ev(R(1),'thunder',.9);ev(R(2),'hit',.6);ev(R(3),'drone',.5);ev(R(5)-.3,'whoosh',.4);ev(R(5),'bell',.5);ev(R(7),'rumble',.4);ev(R(7)+1.6,'thunder',.6);ev(R(7)+3.6,'thunder',.6);ev(R(10),'wind',.4);ev(R(11),'riser',.7);ev(R(12),'hit',.55);ev(R(15)+.3,'thunder',.8);outroCineEv(R(16),{c:.7,s:2.7})}
