var BIGF=1,CAPY=1660;
// Kongthong — mature cinematic. PALETTE: misty Meghalaya emerald + cloud grey + warm hearth amber. Signature: visible sound — the mother's tune flows as a glowing ribbon across the valley.
useStyle('cine',()=>{grade(1,'rgba(120,200,150,.07)');bars(1)});const R=k=>P[k];const RAAZ=P[14],OUTRO=P[20];
KEYW=['नाम','गाए','धुन।','धुन,','कोंगथोंग','"सीटी','माँ','जिंगरवाई','क्यों?','जंगल','ऊँची,','गूँजती','बुरी','नाम'];
const MOM=person({female:1,skin:'#b88a62',top:'kurta',topCol:'#8a2a2a',bottom:'saree',botCol:'#d8c098',border:'#8a2a2a',pallu:'#c8b088',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),necklace:'#c8a040'});
const MAN=person({skin:'#a07450',top:'kurta',topCol:'#3a4a3a',bottom:'pants',botCol:'#2a2a2e',hair:RH.short('#14100c'),shawl:'#b8402a'});
const BOY=person({skin:'#b88a62',top:'kurta',topCol:'#d8a040',bottom:'pants',botCol:'#3a3a40',hair:RH.short('#14100c'),u:110});
const LV={};
function setup(){LV.m=LIVE(MOM,(lt,t)=>idle({lsh:.6,lel:-1.4,rsh:.3,rel:-2.2,head:-.1,mouth:.5+.5*Math.sin(t*6)},t,1,.7));LV.mc=LIVE(MOM,(lt,t)=>idle({rsh:1.6,rel:-1.8,lsh:.2,head:-.15,mouth:.5+.5*Math.sin(t*6)},t,1,.7));
  LV.man=LIVE(MAN,(lt,t)=>idle({rsh:1.7,rel:-1.9,head:-.15,mouth:.4+.4*Math.sin(t*7)},t,2,.7));LV.boy=LIVE(BOY,(lt,t)=>idle({head:.15,rsh:.2+.3*ss((lt-1)/1),rel:-.3},t,3,.7))}
function valley(t,o={}){skyV(['#5a6a6a','#9aaaa4','#d8dcd0']);mist(t,300,.25);ridge(760,180,1,'#5a7a64',2,t);mist(t,700,.3);ridge(980,160,3,'#3a5a44',5,t);mist(t,960,.25);ridge(1200,140,5,'#24402e',8,t);pineForest(1220,'#16301e',30,7,.8);
  x.fillStyle='#2a3a24';x.fillRect(-100,1380,W+200,700);if(o.village){for(let i=0;i<4;i++)hut(150+i*260,1400,.9,'#9a7a5a','#4a3a2a')}}
function ribbon(t,x0,y0,x1,y1,k,col='255,200,120'){x.save();x.strokeStyle='rgba('+col+',.85)';x.lineWidth=5;x.shadowColor='rgba('+col+',.9)';x.shadowBlur=20;x.beginPath();const n=60;for(let i=0;i<=n*k;i++){const u=i/n,px=lerp(x0,x1,u),py=lerp(y0,y1,u)-Math.sin(u*Math.PI)*180+Math.sin(u*28+t*6)*14;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
  for(let j=0;j<5;j++){const u=((t*.4+j*.2)%1)*k,px=lerp(x0,x1,u),py=lerp(y0,y1,u)-Math.sin(u*Math.PI)*180;x.fillStyle='rgba('+col+',.9)';x.font=F(700,40);x.fillText('♪',px,py)}x.restore()}
function S1(lt,t){const T3=R(3),T5=R(5);if(lt<T3){kb(lt,T3,1.15,1.0,540,1100,540,1050,()=>{valley(t,{village:1});putLive(LV.man,lt,t,300,1460,560,1)});ribbon(t,360,1000,1000,700,ss((lt-.5)/1.6));tape(lt<R(1)?'नाम… बोले नहीं':'गाए जाते हैं!',540,250,74,cl(lt/.3))}
  else{const l=lt-T3;x.fillStyle='#1a120c';x.fillRect(0,0,W,H);glowAt(540,1150,560,'rgba(255,170,90,.45)');putLive(LV.m,l,t,540,1480,700,1);
    const waves=['#ffc878','#9fe0c0','#c8a0ff'];waves.forEach((c,i)=>{const on=lt>T5?(i===0?1:.25):1;x.save();x.globalAlpha=on;x.strokeStyle=c;x.lineWidth=4;x.beginPath();for(let k=0;k<=60;k++)x.lineTo(160+k*13,620+i*90+Math.sin(k*(.3+i*.12)+t*4)*30);x.stroke();x.restore()});
    tape(lt<T5?'हर बच्चे की अलग धुन':'किसी और की नहीं',540,250,66,cl(l/.3))}}
function S2(lt,t){kb(lt,R(9)-R(7),1.0,1.1,540,1100,560,1000,()=>valley(t,{village:1}));putLive(LV.mc,lt,t,330,1480,640,1);putLive(LV.boy,lt,t,760,1470,520,1);tape('कोंगथोंग • मेघालय',540,250,66,cl(lt/.3));if(lt>R(8)-R(7))lab('"सीटी वाला गाँव"',540,420,48,(lt-(R(8)-R(7)))/.4)}
function S3(lt,t){x.fillStyle='#1a120c';x.fillRect(0,0,W,H);glowAt(400,1100,600,'rgba(255,170,90,.5)');x.fillStyle='#3a2414';x.fillRect(0,1460,W,500);
  putLive(LV.m,lt,t,430,1480,720,1);putLive(LV.boy,lt,t,800,1480,480,1);{const [mx,my]=mouthPos(430,1480,720),[bx,by]=mouthPos(800,1480,480);ribbon(t,mx+14,my,bx,by-15,ss((lt-.4)/1.6),'255,210,140')}tape('माँ बनाती है धुन',540,250,66,cl(lt/.3));if(lt>R(10)-R(9))lab('जिंगरवाई इआवबेई',540,420,48,(lt-(R(10)-R(9)))/.4,'#FFE2B0')}
function S4(lt,t){kb(lt,R(14)-R(11),1.0,1.15,540,1100,540,1050,()=>{valley(t,{village:1});putLive(LV.boy,lt,t,700,1460,520,1);for(let i=0;i<3;i++){const r=((t*90+i*80)%240);x.strokeStyle='rgba(255,220,160,'+(.5*(1-r/240))+')';x.lineWidth=3;x.beginPath();x.arc(700,1130,r,0,6.28);x.stroke()}});tape('नाम की जगह धुन क्यों?',540,250,64,cl(lt/.3));if(lt>R(12)-R(11))lab('जवाब: घने जंगल में…',540,420,46,(lt-(R(12)-R(11)))/.4)}
function S5(lt,t){const T15=R(15)-R(14),T17=R(17)-R(14);x.save();camT(1.0+.07*ss(lt/9),540,1200);valley(t,{});putLive(LV.boy,lt,t,880,1440,400,1);
  if(lt<T15){for(let i=0;i<4;i++){const r=((t*120+i*60)%240);x.strokeStyle='rgba(255,255,255,'+(.5*(1-r/240))+')';x.lineWidth=3;x.beginPath();x.arc(300,1150,r,0,6.28);x.stroke()}putLive(LV.mc,lt,t,300,1460,520,1);lab('बोली आवाज़ जल्दी खो जाती है',540,420,42,(lt-.3)/.4)}
  else if(lt<T17){putLive(LV.mc,lt,t,330,1460,520,1);{const [mx,my]=mouthPos(330,1460,520);ribbon(t,mx+12,my,1060,640,ss((lt-T15)/1.6))}lab('ऊँची धुन घाटी में गूँजती है',540,420,42,(lt-T15)/.4,'#FFE2B0')}
  else{putLive(LV.mc,lt,t,330,1460,520,1);{const [mx,my]=mouthPos(330,1460,520);ribbon(t,mx+12,my,1060,640,1)}x.save();x.globalAlpha=.35*ss((lt-T17)/1);x.fillStyle='#0a0e0a';x.fillRect(0,0,W,H);x.restore();lab('मान्यता: बुरी आत्माएँ नहीं पहचानतीं',540,420,40,(lt-T17)/.4)}
  x.restore();tape('आवाज़ का राज़',540,250,66,cl(lt/.3))}
function OUT(lt,t){outroCine(lt,t,l=>{valley(t,{village:1});putLive(LV.mc,9,t,330,1480,640,1);putLive(LV.boy,9,t,760,1470,520,1)},{t1:'सुना था?',cmt:'अपना नाम',c:.7,s:2.6})}
const SCN=[{at:0,f:S1},{at:R(7),f:S2,tr:'dip',d:.6},{at:R(9),f:S3,tr:'dip',d:.6},{at:R(11),f:S4,tr:'fade',d:.5},{at:R(14),f:S5,tr:'fade',d:.5},{at:R(20),f:OUT,tr:'fade',d:.5}];
function events(){ev(0,'wind',.5);ev(0,'drone',.4);ev(R(2),'hit',.5);ev(R(3)-.3,'whoosh',.4);ev(R(5),'hit',.45);ev(R(7)-.3,'whoosh',.4);ev(R(7),'wind',.4);ev(R(9)-.3,'whoosh',.4);ev(R(11)-.3,'whoosh',.4);ev(R(12),'riser',.7);ev(R(13),'hit',.55);ev(R(15),'wind',.4);ev(R(17),'drone',.5);outroCineEv(R(20),{c:.7,s:2.6})}
