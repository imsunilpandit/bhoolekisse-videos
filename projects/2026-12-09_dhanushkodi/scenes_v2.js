// Dhanushkodi 1964 — v2 MATURE CINEMATIC (18+), respectful tragedy (no gore). PALETTE: sepia archive storm, olive-brown sea, single red accent for dates.
// Signature: storm-surge wall at true scale (7.5 m vs a 1.7 m man and a house), sand-spit aerial; painted realistic people (station master, fishermen, mourners).
useStyle('cine',()=>{grade(1,'rgba(170,120,60,.16)');bars(1)});const R=k=>P[k];const RAAZ=P[14],OUTRO=P[23];
KEYW=['ट्रेन','दो','सौ','बचा।','"रहने','धनुषकोडी','तेईस','दिसंबर,','चौंसठ।','क्यों','पच्चीस','दीवार','चालीस','धकेला','साढ़े','सात','पतली','ऊँची','आठ','सौ','शांति"'];
const SM=person({skin:'#8a5a3a',top:'kurta',topCol:'#e4ddcf',bottom:'pants',botCol:'#1c2a3a',crown:railCap('#1c2a3a'),mous:'#14100c',shoe:'#1a1410'});
const FISH=person({skin:'#6e4428',top:'kurta',topCol:'#6a5a4a',bottom:'dhoti',botCol:'#cfc6b0',crown:turban('#a8401c'),mous:'#1a1410',prop:PROP.net});
const FISH2=person({skin:'#5e3a22',top:'bare',bottom:'dhoti',botCol:'#b8a888',shawl:'#6a3a22',hair:RH.short('#14100c'),beard:'#2a2420'});
const MOURN=person({female:1,skin:'#8e5c3c',top:'blouse',topCol:'#e8e0d0',bottom:'saree',botCol:'#ece6da',pallu:'#ece6da',hair:RH.bun('#16110e'),bangle:'#c8c0b0',prop:PROP.lamp});
const MAN=person({skin:'#8a5a3a',top:'kurta',topCol:'#d8d0c0',bottom:'dhoti',botCol:'#e8e2d4',hair:RH.short('#17120e'),mous:'#17120e'});
const LV={};
function setup(){IMG.train=trainArt(3,'#5a2a1c',1500);
  LV.sm=liveFig(SM,(lt,t)=>idle(POSE.stand,t,1,.8));LV.f1=liveFig(FISH,(lt,t)=>idle({rsh:.45,rel:-1.1,head:.12},t,2,.8));LV.f2=liveFig(FISH2,(lt,t)=>idle({head:.2,lsh:.15,rsh:.15},t,3,.8));
  LV.mo=liveFig(MOURN,(lt,t)=>idle({rsh:.5,rel:-1.5,lsh:.2,lel:.1,head:.22},t,4,.6));LV.man=liveFig(MAN,(lt,t)=>idle({lsh:.32,lel:-2.55,rsh:.32,rel:-2.55,head:.2},t,5,.6))}
function storm(t,o={}){const fl=o.flash?Math.max(0,Math.sin(t*9))*(((t*.7)%1)>.86?1:0):0;
  const sk=x.createLinearGradient(0,0,0,1100);sk.addColorStop(0,'#141210');sk.addColorStop(.6,'#3a3226');sk.addColorStop(1,'#5a4a34');x.fillStyle=sk;x.fillRect(-200,-200,W+400,1400);
  for(let i=0;i<7;i++){x.fillStyle='rgba(30,26,20,.55)';x.beginPath();x.ellipse((hash(i)*W+t*30*(1+i*.2))%(W+400)-200,200+i*90,320,70,0,0,6.28);x.fill()}
  if(fl>0){x.fillStyle='rgba(255,240,210,'+(fl*.35)+')';x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,250,230,'+fl+')';x.lineWidth=4;x.beginPath();let lx=700,ly=0;x.moveTo(lx,ly);for(let i=0;i<8;i++){lx+=(hash(i+Math.floor(t))-.5)*90;ly+=110;x.lineTo(lx,ly)}x.stroke()}
  x.strokeStyle='rgba(210,200,180,.28)';x.lineWidth=2;for(let i=0;i<120;i++){const rx=(hash(i)*W*1.3+t*-220)%(W*1.3),ry=(hash(i+5)*H+t*1400)%H;x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-22,ry+46);x.stroke()}}
function sea(t,top,col1='#6a5a3c',col2='#2a2216',amp=14){const wg=x.createLinearGradient(0,top,0,H);wg.addColorStop(0,col1);wg.addColorStop(1,col2);x.fillStyle=wg;x.beginPath();x.moveTo(-200,H);x.lineTo(-200,top);for(let i=0;i<=26;i++)x.lineTo(i*48-100,top+Math.sin(i*.8+t*3)*amp+Math.sin(i*2.1+t*1.7)*amp*.5);x.lineTo(W+200,H);x.closePath();x.fill();
  x.strokeStyle='rgba(230,220,200,.4)';x.lineWidth=3;x.beginPath();for(let i=0;i<=26;i++)x.lineTo(i*48-100,top+Math.sin(i*.8+t*3)*amp+Math.sin(i*2.1+t*1.7)*amp*.5);x.stroke()}
function ruins(t,o={}){const sk=x.createLinearGradient(0,0,0,1100);sk.addColorStop(0,'#2a2430');sk.addColorStop(.6,'#8a6a5a');sk.addColorStop(1,'#d8a878');x.fillStyle=sk;x.fillRect(-200,-200,W+400,1400);
  const sg=x.createRadialGradient(780,950,10,780,950,300);sg.addColorStop(0,'rgba(255,220,170,.7)');sg.addColorStop(1,'rgba(255,200,140,0)');x.fillStyle=sg;x.fillRect(400,600,700,700);
  sea(t,1010,'#7a6a4e','#3a3020',5);x.fillStyle='#b8a07a';x.fillRect(-200,1120,W+400,900);speckC(0,1120,W,800,600,['#9a8462','#d0b890'],7);
  // church ruin (as in real Dhanushkodi): broken walls with arched openings
  x.fillStyle='#7a6450';x.beginPath();x.moveTo(300,1180);x.lineTo(300,760);x.lineTo(360,700);x.lineTo(420,780);x.lineTo(470,690);x.lineTo(560,760);x.lineTo(560,1180);x.closePath();x.fill();x.fillStyle='#3a2c20';for(let i=0;i<2;i++){x.beginPath();x.moveTo(330+i*120,1180);x.lineTo(330+i*120,940);x.quadraticCurveTo(375+i*120,880,420+i*120,940);x.lineTo(420+i*120,1180);x.closePath();x.fill()}
  x.fillStyle='#8a7258';x.fillRect(640,900,200,280);x.fillStyle='#3a2c20';x.fillRect(680,980,50,120);x.fillStyle='#6a5442';x.beginPath();x.moveTo(840,900);x.lineTo(900,1000);x.lineTo(900,1180);x.lineTo(840,1180);x.closePath();x.fill();
  if(o.figs)o.figs()}
function S1(lt,t){const T2=R(2),T3=R(3);// train in the storm, wave rises; windows go dark (respectful, no bodies)
  const k=ss(lt/R(4));x.save();camT(1.08-.06*k,540,1000);storm(t,{flash:1});
  x.fillStyle='#2a2218';x.fillRect(-200,1180,W+400,40);for(let i=0;i<30;i++){x.fillStyle='#1a140e';x.fillRect(i*44-100,1170,10,60)}
  const tx=lerp(-200,-40,ss(lt/4)),dark=ss((lt-T3)/1.0);x.drawImage(IMG.train,tx,960,1500,300);
  if(lt>T2-.4){x.save();x.globalCompositeOperation='screen';x.globalAlpha=(1-dark)*ss((lt-T2+.4)/.5);for(let c=0;c<3;c++)for(let w=0;w<6;w++){const wx=tx+c*500+38+w*72,wy=1050;const g=x.createRadialGradient(wx+20,wy+28,2,wx+20,wy+28,60);g.addColorStop(0,'rgba(255,200,110,.75)');g.addColorStop(1,'rgba(255,160,60,0)');x.fillStyle=g;x.fillRect(wx-40,wy-30,120,120)}x.restore()}
  const top=lerp(1270,800,ss((lt-3.6)/2.2));sea(t,top,'#5a4a32','#1c160e',18);x.restore();
  tape(lt<T2?'एक रात…':(lt<T3?'करीब 200 यात्री':'कोई नहीं बचा'),540,250,74,cl(lt/.3))}
function S2(lt,t){const T5=R(5)-R(4);kb(lt,4,1.15,1.0,540,1000,540,960,()=>ruins(t,{}));tape('पूरा शहर',540,250,74,cl(lt/.3));
  if(lt>T5-.2){x.save();const a=ss((lt-T5+.2)/.5);x.globalAlpha=a;x.translate(540,700);x.rotate(-.03);x.fillStyle='rgba(236,226,200,.95)';x.fillRect(-300,-90,600,180);x.strokeStyle='#7a1a14';x.lineWidth=4;x.strokeRect(-286,-76,572,152);x.font=F(800,54);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#7a1a14';x.fillText('"रहने लायक नहीं"',0,0);x.restore()}}
function S3(lt,t){// map: the spit pointing to Sri Lanka
  x.fillStyle='#2a3430';x.fillRect(0,0,W,H);x.strokeStyle='rgba(220,210,180,.12)';for(let j=0;j<14;j++){x.beginPath();for(let i=0;i<=20;i++)x.lineTo(i*60,j*140+Math.sin(i+t*.8+j)*6);x.stroke()}
  const k=ss(lt/4.4);x.save();camT(1+.15*k,600,980);x.fillStyle='#b8a07a';x.beginPath();x.moveTo(-50,700);x.bezierCurveTo(200,760,300,820,380,900);x.bezierCurveTo(500,960,640,1000,760,1010);x.lineTo(770,1030);x.bezierCurveTo(620,1040,480,1020,360,960);x.bezierCurveTo(250,900,120,860,-50,860);x.closePath();x.fill();
  x.fillStyle='#8a7a5a';x.beginPath();x.moveTo(980,1140);x.bezierCurveTo(1060,1120,1150,1200,1150,1400);x.lineTo(960,1400);x.closePath();x.fill();
  x.fillStyle='#e8401c';x.beginPath();x.arc(740,1015,12,0,6.28);x.fill();x.strokeStyle='rgba(232,64,28,.6)';x.lineWidth=3;x.beginPath();x.arc(740,1015,12+6+6*Math.sin(t*3),0,6.28);x.stroke();
  x.setLineDash([10,8]);x.strokeStyle='rgba(246,231,200,.8)';x.lineWidth=3;x.beginPath();x.moveTo(760,1030);x.lineTo(760+(990-760)*ss((lt-1)/1),1030+(1160-1030)*ss((lt-1)/1));x.stroke();x.setLineDash([]);x.restore();
  tape('धनुषकोडी',540,250,80,cl(lt/.3));lab('श्रीलंका ~24 किमी',820,1300,40,(lt-1.4)/.4);
  if(lt>R(7)-R(6)){x.save();const a=ss((lt-(R(7)-R(6)))/.5);x.globalAlpha=a;x.font=F(800,84);x.textAlign='center';x.fillStyle='#e8401c';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=20;x.fillText('23 दिसंबर 1964',540,520);x.restore()}}
function S4(lt,t){kb(lt,3.2,1.0,1.1,540,1000,620,980,()=>ruins(t,{figs:()=>{LV.f2.draw(lt,t);putFig(LV.f2.img,760,1340,520,1)}}));tape('एक तूफ़ान ने पूरा शहर क्यों मिटाया?',540,250,56,cl(lt/.3));
  if(lt>R(11)-R(9))lab('जवाब: पानी की एक दीवार…',540,420,48,(lt-(R(11)-R(9)))/.4)}
function S5(lt,t){const T14=R(14)-R(12),T16=R(16)-R(12),T17=R(17)-R(12);// surge at true scale
  storm(t,{});x.fillStyle='#5a4a34';x.fillRect(-100,1300,W+200,700);
  // scale: man 1.7 m, house, surge 7.6 m. 1 m = 95 px, ground y=1300
  const m=95,gy=1300;x.fillStyle='#6a5640';x.fillRect(560,gy-3.4*m,300,3.4*m);x.fillStyle='#4a3a2a';x.beginPath();x.moveTo(540,gy-3.4*m);x.lineTo(710,gy-4.8*m);x.lineTo(880,gy-3.4*m);x.closePath();x.fill();x.fillStyle='#2a2018';x.fillRect(640,gy-1.9*m,60,1.9*m);
  LV.sm.draw(lt,t);putFig(LV.sm.img,430,gy,1.75*m*1.12,1);
  const wall=lt<T14?ss(lt/1.2)*.4:(lt<T16?.4+ss((lt-T14)/1.6)*.6:1);const wx=lerp(-700,lt<T16?-260:lerp(-260,320,ss((lt-T16)/1.4)),1);const wh=7.6*m*wall;
  x.save();const wg=x.createLinearGradient(0,gy-wh,0,gy);wg.addColorStop(0,'rgba(120,100,70,.95)');wg.addColorStop(1,'rgba(40,32,20,.98)');x.fillStyle=wg;x.beginPath();x.moveTo(-200,gy+10);x.lineTo(-200,gy-wh);x.lineTo(wx,gy-wh);x.quadraticCurveTo(wx+140,gy-wh-20,wx+170,gy-wh+90);x.quadraticCurveTo(wx+120,gy-wh*.4,wx+240,gy+10);x.closePath();x.fill();
  x.strokeStyle='rgba(240,230,210,.6)';x.lineWidth=4;x.beginPath();x.moveTo(wx-300,gy-wh);x.lineTo(wx,gy-wh);x.quadraticCurveTo(wx+140,gy-wh-20,wx+170,gy-wh+90);x.stroke();
  for(let i=0;i<30;i++){x.fillStyle='rgba(240,230,210,'+(.2+.3*hash(i))+')';x.beginPath();x.arc(wx+120+hash(i)*120,gy-wh+hash(i+2)*80-30+Math.sin(t*6+i)*10,3+hash(i+4)*5,0,6.28);x.fill()}x.restore();
  if(wall>.95){x.save();x.strokeStyle='rgba(246,231,200,.9)';x.lineWidth=3;x.beginPath();x.moveTo(980,gy);x.lineTo(980,gy-7.6*m);x.stroke();x.restore();lab('7.6 मीटर (25 फ़ुट)',860,gy-7.6*m-40,40,1,'#FFB547')}
  if(lt>T14-.5&&lt<T16+.5){for(let i=0;i<5;i++){const yy=520+i*110,p=((t*1.6+i*.3)%1);arrowL(-100+p*900,yy,60+p*900,yy,1,'rgba(246,231,200,.5)',5)}lab('240 किमी/घंटा हवा',540,420,44,(lt-T14+.5)/.4)}
  tape(lt<T14?'25 फ़ुट की दीवार… पानी की':'समुद्र किनारे पर धकेला',540,250,58,cl(lt/.3));if(lt>T17)lab('शहर पर चढ़ गया',540,420,44,(lt-T17)/.4)}
function S6(lt,t){// aerial: thin sand spit, sea both sides, no high ground
  x.fillStyle='#4a4232';x.fillRect(0,0,W,H);const k=ss(lt/4.4);x.save();camT(1.1-.1*k,540,960);
  for(let j=0;j<16;j++){x.strokeStyle='rgba(220,210,180,.14)';x.beginPath();for(let i=0;i<=20;i++)x.lineTo(i*60,j*130+Math.sin(i*.8+t*1.5+j)*8);x.stroke()}
  x.fillStyle='#c8b088';x.beginPath();x.moveTo(380,-50);x.bezierCurveTo(470,400,520,800,560,1100);x.bezierCurveTo(590,1400,620,1700,660,2000);x.lineTo(760,2000);x.bezierCurveTo(700,1700,680,1400,650,1100);x.bezierCurveTo(610,800,560,400,470,-50);x.closePath();x.fill();
  for(let i=0;i<14;i++){x.fillStyle='#6a5442';x.fillRect(540+hash(i)*60+i*5,200+i*120,16,12)}x.restore();
  tape('रेत की पतली नोक',540,250,72,cl(lt/.3));if(lt>R(19)-R(18))lab('भागने को कोई ऊँची जगह नहीं',540,420,44,(lt-(R(19)-R(18)))/.4)}
function S7(lt,t){// memorial at dusk: diyas, mourners, fishermen
  kb(lt,4.4,1.05,1.0,540,1000,540,1020,()=>ruins(t,{figs:()=>{LV.mo.draw(lt,t);LV.man.draw(lt,t);LV.f1.draw(lt,t);putFig(LV.mo.img,300,1420,560,1);putFig(LV.man.img,520,1400,580,1);putFig(LV.f1.img,800,1380,560,1);for(let i=0;i<7;i++)diya(150+i*130,1560,18,t,i)}}));
  tape(lt<R(21)-R(20)?'कम से कम 800 लोग':'फिर कभी नहीं बसा',540,250,66,cl(lt/.3))}
function OUT(lt,t){outroCine(lt,t,l=>{ruins(t,{figs:()=>{for(let i=0;i<7;i++)diya(150+i*130,1560,18,t,i)}})},{t1:'नाम सुना था?',cmt:'ओम शांति',c:.9,s:2.8})}
const SCN=[{at:0,f:S1},{at:R(4),f:S2,tr:'dip',d:.6},{at:R(6),f:S3,tr:'dip',d:.6},{at:R(9),f:S4,tr:'fade',d:.5},{at:R(12),f:S5,tr:'dip',d:.6},{at:R(18),f:S6,tr:'dip',d:.6},{at:R(20),f:S7,tr:'dip',d:.7},{at:R(23),f:OUT,tr:'fade',d:.5}];
function events(){ev(0,'thunder',.7);ev(0,'train',.5);ev(.5,'wind',.6);ev(R(1),'wave',.7);ev(R(3),'boom',.5);ev(R(4)-.3,'whoosh',.4);ev(R(5),'hit',.6);ev(R(6)-.3,'whoosh',.4);ev(R(7),'hit',.55);
  ev(R(9)-.2,'wind',.5);ev(R(11),'riser',.7);ev(R(12),'thunder',.6);ev(R(12)+.3,'rumble',.6);ev(R(14),'wind',.7);ev(R(16),'wave',.8);ev(R(17),'boom',.5);ev(R(18)-.3,'whoosh',.4);ev(R(19),'wind',.4);ev(R(20)-.3,'drone',.6);ev(R(21),'bell',.4);outroCineEv(R(23),{c:.9,s:2.8})}
