var BIGF=1,CAPY=1420;
// 30 Orangutans found in Odisha — trend26. PALETTE: orangutan rust-orange against deep rainforest emerald + monsoon grey-blue; night sea indigo. Signature: five little orange faces; a dotted sea route from Sumatra to Odisha.
TONE={warm:'rgba(255,150,80,.10)',shadow:'rgba(10,40,30,.24)',k:1};CAPC=['#FF9F43','#7FE0B0'];
useStyle('tr26',null);const R=k=>P[k];const RAAZ=P[17],OUTRO=P[29];
KEYW=['ओरंगुटान!','पाँच','ओरंगुटान','दुर्लभ','बालासोर','बड़पाई','सितंबर','समंदर','इंडोनेशिया','सुमात्रा','बोर्नियो','इंसान','तस्करी','ग्यारह','नंदनकानन','सेहतमंद'];
const OFF=person({skin:'#9a6a46',top:'kurta',topCol:'#7a7a4a',bottom:'pants',botCol:'#5a5a3a',crown:railCap('#5a5a3a'),mous:'#14100c',hair:RH.short('#14100c'),shoe:'#1a1410'});
const VET=person({female:1,skin:'#c8946a',top:'kurta',topCol:'#f0f0f0',bottom:'pants',botCol:'#2a4a6a',hair:RH.bun('#120e0c'),hairBack:RH.bunBack('#120e0c'),shoe:'#1a1a1a'});
const VILL=person({female:1,skin:'#a8714a',top:'blouse',topCol:'#2a6a3a',bottom:'saree',botCol:'#e0a030',border:'#c0392b',pallu:'#e0a030',hair:RH.bun('#14100c'),hairBack:RH.bunBack('#14100c'),bindi:1});
const LV={};
function setup(){LV.off=LIVE(OFF,(lt,t)=>idle({rsh:.6,rel:-1.5,lsh:.3,lel:-.5,head:.2},t,1,.6));LV.offP=LIVE(OFF,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.4)/.5)),t,2,.6));
  LV.vet=LIVE(VET,(lt,t)=>idle({rsh:.5,rel:-1.3,lsh:.5,lel:-1.3,head:.15},t,3,.6));LV.vetP=LIVE(VET,(lt,t)=>idle(smoothPose({},POSE.point,ss((lt-.4)/.5)),t,4,.6));
  LV.vil=LIVE(VILL,(lt,t)=>idle({rsh:.9,rel:-1.9,lsh:.2,head:.1},t,5,.6))}
// orangutan: direct draw, s=scale, pose: 'sit','hang','walk'; o.k=look
function ora(cx,by,s,t,ph=0,o={}){x.save();x.translate(cx,by);x.scale(s*(o.flip||1),s);const br=Math.sin(t*2+ph)*3,sw=Math.sin(t*1.6+ph);const C='#c4501a',C2='#a03c12',Cl='#e07a3a';
  const fur=(ax,ay,bx,by2,w)=>{x.strokeStyle=C2;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by2);x.stroke();x.strokeStyle=Cl;x.lineWidth=w*.35;x.beginPath();x.moveTo(ax-3,ay);x.lineTo(bx-3,by2);x.stroke()};
  if(o.pose==='hang'){fur(-30,-150,-60+sw*8,-330,34);fur(30,-150,70-sw*8,-330,34)}else{fur(-60,-120,-110,-10+sw*6,30);fur(60,-120,110-sw*6,-10,30)}
  fur(-30,-20,-60,0,30);fur(30,-20,60,0,30);
  x.fillStyle=C;x.beginPath();x.ellipse(0,-90+br,80,95,0,0,6.28);x.fill();x.strokeStyle='rgba(255,160,90,.5)';x.lineWidth=3;for(let i=0;i<14;i++){const a=hash(i+ph)*6.28;x.beginPath();x.moveTo(Math.cos(a)*50,-90+Math.sin(a)*60);x.lineTo(Math.cos(a)*86,-90+Math.sin(a)*100);x.stroke()}
  // head
  const hy=-205+br,lk=(o.k??Math.sin(t*.7+ph))*6;x.fillStyle=C;x.beginPath();x.ellipse(0,hy,62,58,0,0,6.28);x.fill();for(let i=0;i<10;i++){x.strokeStyle=Cl;x.lineWidth=4;const a=-Math.PI+i/9*Math.PI;x.beginPath();x.moveTo(Math.cos(a)*50,hy+Math.sin(a)*48);x.lineTo(Math.cos(a)*70,hy+Math.sin(a)*66);x.stroke()}
  x.fillStyle='#d8a070';x.beginPath();x.ellipse(0,hy+6,44,46,0,0,6.28);x.fill();x.fillStyle='#b07848';x.beginPath();x.ellipse(0,hy+26,30,20,0,0,6.28);x.fill();
  const bl=((t*.4+ph*.13)%1)>.96;x.fillStyle='#fff';x.beginPath();x.ellipse(-16+lk*.3,hy-6,9,bl?1.5:9,0,0,6.28);x.ellipse(16+lk*.3,hy-6,9,bl?1.5:9,0,0,6.28);x.fill();if(!bl){x.fillStyle='#2a1408';x.beginPath();x.arc(-16+lk*.6,hy-5,6,0,6.28);x.arc(16+lk*.6,hy-5,6,0,6.28);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-14+lk*.6,hy-8,2,0,6.28);x.arc(18+lk*.6,hy-8,2,0,6.28);x.fill()}
  x.fillStyle='#4a2a14';x.beginPath();x.arc(-6,hy+20,3,0,6.28);x.arc(6,hy+20,3,0,6.28);x.fill();x.strokeStyle='#4a2a14';x.lineWidth=3;x.beginPath();x.arc(0,hy+28,12,.2,Math.PI-.2);x.stroke();x.restore()}
function shadowE(cx,by,w){x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(cx,by,w,w*.18,0,0,6.28);x.fill()}
function five(t,cx,by,s){[[-230,0,.85],[-115,-30,.95],[0,10,1.05],[115,-25,.9],[230,5,.8]].forEach(([dx,dy,k],i)=>{shadowE(cx+dx*s,by+dy*s,70*k*s);ora(cx+dx*s,by+dy*s,k*s,t,i*1.7,{flip:i%2?-1:1})})}
// ---- world ----
function jungle(t,o={}){skyV(o.night?['#0a1020','#14203a','#1a2a3a']:['#3a5a5a','#7a9a8a','#c8d0b0']);glowAt(800,560,300,o.night?'rgba(160,190,255,.2)':'rgba(255,240,200,.4)');mist(t,900,.18);
  for(let i=0;i<9;i++){const px=hash(i+3)*W,h=600+hash(i+4)*300;x.fillStyle=shd('#1e4a2e',(hash(i)-.5)*.3);x.fillRect(px-20,1380-h,40,h);x.beginPath();x.ellipse(px,1380-h,180,110,0,0,6.28);x.fill()}
  pineForest(1300,'#163a24',14,8,.8);x.fillStyle=o.mud?'#6a5a3a':'#3a5a2a';x.fillRect(-300,1380,W+600,900);x.fillStyle='rgba(0,0,0,.15)';for(let i=0;i<9;i++)x.fillRect(-300,1400+i*70,W+600,3);
  for(let i=0;i<16;i++){x.fillStyle='rgba(60,120,60,.8)';const px=hash(i+30)*W;x.beginPath();x.ellipse(px,1390,70,26,0,Math.PI,0);x.fill()}}
function village(t){skyV(['#7a8a9a','#b8c0c0','#e8e0c8']);mist(t,1000,.3);ridge(1150,50,3,'#6a7a5a',0,t);for(let i=0;i<4;i++)hut(120+i*280,1300,.9+.1*(i%2),'#c8a070','#6a5030');x.fillStyle='#7a6a4a';x.fillRect(-300,1380,W+600,900);x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<8;i++)x.fillRect(-300,1400+i*70,W+600,3)}
function zoo(t){skyV(['#5a8aa0','#a8c8b8','#e8e8c8']);for(let i=0;i<7;i++){x.fillStyle=shd('#2e6a3e',(hash(i)-.5)*.3);x.beginPath();x.ellipse(hash(i+8)*W,900+hash(i)*200,220,160,0,0,6.28);x.fill()}x.fillStyle='#7a9a4a';x.fillRect(-300,1300,W+600,900);
  x.strokeStyle='#6a4a2a';x.lineWidth=16;x.beginPath();x.moveTo(200,1300);x.lineTo(200,700);x.lineTo(880,700);x.lineTo(880,1300);x.stroke();x.lineWidth=6;x.strokeStyle='#c8a070';for(let i=0;i<6;i++){x.beginPath();x.moveTo(300+i*100,700);x.quadraticCurveTo(320+i*100,820,300+i*100,900);x.stroke()}}
function mapAsia(t,p,route){x.save();x.globalAlpha=ss(p);x.fillStyle='#0e2a3a';x.fillRect(0,0,W,H);x.fillStyle='rgba(240,225,195,.9)';
  x.beginPath();x.moveTo(140,420);x.lineTo(470,380);x.lineTo(560,520);x.lineTo(470,560);x.lineTo(400,900);x.lineTo(330,720);x.lineTo(200,600);x.closePath();x.fill();
  x.beginPath();x.moveTo(640,1150);x.lineTo(760,1220);x.lineTo(880,1380);x.lineTo(840,1400);x.lineTo(700,1260);x.closePath();x.fill();x.beginPath();x.ellipse(960,1180,80,110,.3,0,6.28);x.fill();
  lab('भारत',330,500,40,p,'#0e2a3a');lab('सुमात्रा',760,1440,36,p-.3,'#FF9F43');lab('बोर्नियो',960,1330,34,p-.4,'#FF9F43');
  if(route>0){x.strokeStyle='#FF9F43';x.lineWidth=7;x.setLineDash([16,12]);x.lineDashOffset=-t*40;x.beginPath();x.moveTo(760,1260);const k=ss(route);x.quadraticCurveTo(700,900,lerp(760,500,k),lerp(1260,560,k));x.stroke();x.setLineDash([]);pinDrop(500,560,'',(route-.8)*2)}x.restore()}
function crate(cx,by,s,t){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#a07a4a';x.fillRect(-150,-200,300,200);x.strokeStyle='#6a4a2a';x.lineWidth=8;x.strokeRect(-150,-200,300,200);x.beginPath();x.moveTo(-150,-200);x.lineTo(150,0);x.moveTo(150,-200);x.lineTo(-150,0);x.stroke();x.restore()}
// ---- scenes ----
function S1(lt,t){kb(lt,R(2),1.15,1.0,540,1100,540,1050,()=>{jungle(t);five(t,540,1440,1.45)});tape(lt<R(1)?'ओडिशा के जंगल में…':'पाँच नन्हे ओरंगुटान!',540,250,68,cl(lt/.25));if(lt>R(1))countTo(5,'',540,440,140,(lt-R(1))/.4,'#FF9F43')}
function S2(lt,t){const T=R(4)-R(2);x.fillStyle='#14203a';x.fillRect(0,0,W,H);indiaMap(540,820,600,lt/.8,[.6,.55],'ओडिशा');if(lt>R(3)-R(2)){x.save();x.globalAlpha=ss((lt-(R(3)-R(2)))/.3);x.strokeStyle='#E23B3B';x.lineWidth=18;x.beginPath();x.moveTo(300,560);x.lineTo(780,1100);x.moveTo(780,560);x.lineTo(300,1100);x.stroke();x.restore()}
  shadowE(760,1430,130);ora(760,1430,1.6,t,2,{k:-1});tape(lt<R(3)-R(2)?'पर भारत में…':'ओरंगुटान होते ही नहीं!',540,250,64,cl(lt/.25))}
function S3(lt,t){kb(lt,R(6)-R(4),1.0,1.1,540,1000,540,950,()=>{jungle(t,{mud:1});putLive(LV.off,lt,t,330,1500,600,1);shadowE(780,1430,120);ora(780,1430,1.5,t,3,{k:-1})});
  tape(lt<R(5)-R(4)?'जाँच में निकले…':'सबसे दुर्लभ वनमानुष!',540,250,66,cl(lt/.25));if(lt>R(5)-R(4))lab('दुनिया के',540,420,46,(lt-(R(5)-R(4)))/.35,'#FF9F43')}
function S4(lt,t){kb(lt,R(8)-R(6),1.0,1.1,540,1000,540,960,()=>{village(t);putLive(LV.vil,lt,t,360,1500,580,1);shadowE(800,1420,100);ora(800,1420,1.3,t,4,{k:-1})});
  tape(lt<R(7)-R(6)?'बालासोर • बड़पाई गाँव':'सितंबर की एक सुबह',540,250,64,cl(lt/.25))}
function S5(lt,t){mapAsia(t,lt/.5,(lt-.6)/1.6);qmarks(lt,[[640,820,-.1],[540,1000,.2]]);tape(lt<R(9)-R(8)?'हज़ारों किलोमीटर दूर…':'यहाँ पहुँचे कैसे?',540,250,66,cl(lt/.25))}
function S6(lt,t){const kk=1+.06*ss(lt/3);x.save();x.translate(540,960);x.scale(kk,kk);x.translate(-540,-960);skyV(['#05081a','#0e1838','#1a2a4a']);glowAt(760,520,200,'rgba(220,230,255,.35)');x.fillStyle='#e8ecf8';x.beginPath();x.arc(760,520,40,0,6.28);x.fill();
  river(t,1100,'#1a2a5a','#05081a',8);x.restore();x.fillStyle='#3a3a4a';x.beginPath();x.ellipse(540,1460,420,110,0,0,6.28);x.fill();x.fillStyle='rgba(200,210,255,.15)';x.beginPath();x.ellipse(540,1420,380,40,0,Math.PI,0);x.fill();ora(540,1450,1.8,t,5,{k:0});
  tape('जवाब…',540,250,74,cl(lt/.25));if(lt>R(11)-R(10))lab('समंदर के उस पार',540,420,54,(lt-(R(11)-R(10)))/.35,'#FF9F43')}
function S7(lt,t){kb(lt,R(17)-R(12),1.0,1.1,540,1000,540,950,()=>{jungle(t);putLive(LV.offP,lt,t,300,1500,600,1);five(t,720,1430,.9)});
  tape(lt<R(13)-R(12)?'आपको क्या लगता है?':(lt<R(14)-R(12)?'ये आए कैसे?':(lt<R(15)-R(12)?'कमेंट में बताइए':'सब्सक्राइब कीजिए!')),540,250,66,cl(lt/.25))}
function S8(lt,t){kb(lt,R(18)-R(17),1.15,1.0,540,900,540,1000,()=>{jungle(t);x.strokeStyle='#5a3a22';x.lineWidth=30;x.beginPath();x.moveTo(-100,560);x.quadraticCurveTo(540,620,1200,520);x.stroke();ora(560,950,1.6,t,6,{pose:'hang'});ora(760,1000,.8,t,7,{pose:'hang',flip:-1})});
  tape('सिर्फ़ सुमात्रा और बोर्नियो',540,250,62,cl(lt/.25));lab('इंडोनेशिया के जंगल',540,420,48,(lt-.4)/.35,'#7FE0B0')}
function S9(lt,t){const T=R(22)-R(18);kb(lt,T,1.0,1.08,540,1000,540,960,()=>{skyV(['#4a5a6a','#8a9aa0','#c8ccc0']);river(t,1150,'#3a5a7a','#1a2a3a',5);x.fillStyle='#6a6a5a';x.fillRect(-300,1380,W+600,900);putLive(LV.offP,lt,t,300,1500,600,1);crate(780,1700,1.1,t);qmarks(lt,[[780,1340,0]])});
  tape('वन अधिकारियों के मुताबिक',540,250,60,cl(lt/.25));factCard('1','कोई जंगली रास्ता नहीं',400,440,(lt-(R(19)-R(18)))/.35,42);factCard('2','यानी इंसान लाए',400,560,(lt-(R(20)-R(18)))/.35,42);factCard('3','तस्करी के शक में जाँच',400,680,(lt-(R(21)-R(18)))/.35,42)}
function S10(lt,t){const T=R(25)-R(22);kb(lt,T,1.0,1.1,540,1000,540,950,()=>{jungle(t);putLive(LV.vet,lt,t,330,1500,580,1);shadowE(780,1430,120);ora(780,1430,1.5,t,8,{k:-1})});
  tape(lt<R(23)-R(22)?'इंडोनेशिया की टीम ने…':'सुमात्रा के ओरंगुटान',540,250,62,cl(lt/.25));if(lt>R(24)-R(22)){lab('जंगल में बचे सिर्फ़',540,420,46,(lt-(R(24)-R(22)))/.35);countTo(11700,'',540,540,110,(lt-(R(24)-R(22)))/.8,'#FF9F43')}}
function S11(lt,t){kb(lt,R(27)-R(25),1.0,1.1,540,1000,560,960,()=>{zoo(t);putLive(LV.vetP,lt,t,280,1500,580,1);five(t,700,1420,.85)});
  tape(lt<R(26)-R(25)?'भुवनेश्वर • नंदनकानन':'अब सेहतमंद हो रहे हैं',540,250,62,cl(lt/.25))}
function S12(lt,t){kb(lt,R(29)-R(27),1.12,1.0,540,1050,540,1000,()=>{zoo(t);five(t,540,1450,1.4)});tape(lt<R(28)-R(27)?'भारत के जंगल में ओरंगुटान':'ये ख़बर सुनी थी?',540,250,62,cl(lt/.25))}
function OUT(lt,t){outroHuman(lt,t,l=>{jungle(t);putLive(LV.off,9,t,250,1500,560,1);five(t,700,1420,.9)},{cmt:'जंगल बचाओ',c:.5,s:2.1,loop:S1,end:TOTAL+.9-R(29)})}
const SCN=[{at:0,f:S1},{at:R(2),f:S2,tr:'whip',d:.4},{at:R(4),f:S3,tr:'push',d:.5},{at:R(6),f:S4,tr:'match',d:.5},{at:R(8),f:S5,tr:'whip',d:.4},{at:R(10),f:S6,tr:'iris2',d:.6},{at:R(12),f:S7,tr:'leak',d:.5},{at:R(17),f:S8,tr:'dip',d:.6},{at:R(18),f:S9,tr:'push',d:.5},{at:R(22),f:S10,tr:'leak',d:.5},{at:R(25),f:S11,tr:'match',d:.5},{at:R(27),f:S12,tr:'whip',d:.4},{at:R(29),f:OUT,tr:'leak',d:.6}];
function events(){ev(0,'wind',.4);ev(.12,'hit',.6);ev(R(1),'hit',.7);ev(R(2)-.3,'whoosh',.4);ev(R(3),'boom',.55);ev(R(4)-.3,'whoosh',.4);ev(R(5),'hit',.6);ev(R(6)-.3,'whoosh',.4);ev(R(7),'wind',.35);ev(R(8)-.3,'whoosh',.4);ev(R(9),'riser',.5);ev(R(10),'hit',.6);ev(R(10),'wave',.45);
  ev(R(12)-.3,'whoosh',.35);ev(R(17)-.3,'whoosh',.4);ev(R(17),'wind',.4);ev(R(18)-.3,'whoosh',.4);ev(R(19),'hit',.45);ev(R(20),'hit',.5);ev(R(21),'boom',.5);ev(R(22)-.3,'whoosh',.4);ev(R(24),'hit',.6);ev(R(25)-.3,'whoosh',.4);ev(R(26),'water',.3);ev(R(27)-.3,'whoosh',.4);outroHumanEv(R(29),{c:.5})}
