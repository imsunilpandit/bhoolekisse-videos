// Assam (Dima Hasao) stone jars — recipe "foggy ridge expedition": blue-grey fog layers on jungle ridges, torch beam reveals jars,
// human-scale height ruler, sepia 1929 photo-print flashback, story-fire legend panel, paper map Assam -> Laos -> Indonesia.
// Characters: archaeologist (generic), two 1929 officers (generic, unnamed), Zeme Naga elder storyteller (generic), legendary jar-makers.
const ASSETS=[];SETN='ridge';
const RAAZ=P[20],OUTRO=P[37];const R=k=>P[k];
KEYW=['जंगल','पत्थर','आठ','सौ','घड़े!','दस','फ़ीट','दोगुने।','पक्का','किसने','असम','दीमा','हसाओ','क्यों','अंदर','उन्नीस','उनतीस','हड्डियों','मृतकों','विदाई','ज़ेमे','नागा','सीमी','खोए','लाओस','इंडोनेशिया','सफ़र','रहस्य"','सब्सक्राइब'];
WAVECOLS=['#4a5f78','#6f86a0','#a9bccb','#e6eef2'];
let IMG={};const GB=1330;
function pp(g,path,fill,rim=5,rimCol='#f3efe6'){g.save();g.lineJoin='round';path(g);g.lineWidth=rim*2;g.strokeStyle=rimCol;g.stroke();path(g);g.fillStyle=fill;g.fill();path(g);g.lineWidth=2;g.strokeStyle='rgba(30,30,30,.35)';g.stroke();g.restore()}
function jarArt(type=0,col='#a99a86',seed=1,o={}){const [c,g]=mk(360,520);const cx=180;
  const path=gg=>{gg.beginPath();if(type===0){gg.moveTo(cx-70,40);gg.lineTo(cx+70,40);gg.bezierCurveTo(cx+190,120,cx+170,360,cx+60,500);gg.lineTo(cx-60,500);gg.bezierCurveTo(cx-170,360,cx-190,120,cx-70,40)}
    else if(type===1){gg.moveTo(cx-80,40);gg.lineTo(cx+80,40);gg.lineTo(cx+110,250);gg.lineTo(cx+50,500);gg.lineTo(cx-50,500);gg.lineTo(cx-110,250);gg.closePath()}
    else{gg.moveTo(cx-90,60);gg.lineTo(cx+90,60);gg.quadraticCurveTo(cx+130,280,cx+100,500);gg.lineTo(cx-100,500);gg.quadraticCurveTo(cx-130,280,cx-90,60)}gg.closePath()};
  pp(g,path,col,7,'#efe9dc');g.save();path(g);g.clip();const gr=g.createLinearGradient(0,0,360,0);gr.addColorStop(0,'rgba(255,255,255,.25)');gr.addColorStop(.6,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.28)');g.fillStyle=gr;g.fillRect(0,0,360,520);
  speck(g,1200,['#6f6455','#d8cdb8','#8a7d68'],0,0,360,520,2.6,.55,seed);g.fillStyle='rgba(90,130,70,.55)';for(let i=0;i<9;i++){g.beginPath();g.ellipse(cx-120+hash(seed+i)*240,380+hash(seed+i*2)*120,30,12,0,0,6.28);g.fill()}
  if(o.deco){g.strokeStyle='rgba(60,50,40,.55)';g.lineWidth=4;g.beginPath();g.arc(cx,200,26,0,6.28);g.moveTo(cx,226);g.lineTo(cx,300);g.moveTo(cx-30,250);g.lineTo(cx+30,250);g.moveTo(cx,300);g.lineTo(cx-24,350);g.moveTo(cx,300);g.lineTo(cx+24,350);g.stroke()}g.restore();
  pp(g,gg=>{gg.beginPath();gg.ellipse(cx,42,type===2?92:80,18,0,0,6.28)},'#5e5446',4,'#efe9dc');return c}
function makeArt(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1150);sk.addColorStop(0,'#3d5370');sk.addColorStop(.6,'#7d93a8');sk.addColorStop(1,'#c3d0d8');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    const mg=g.createRadialGradient(780,380,30,780,380,300);mg.addColorStop(0,'rgba(255,250,230,.7)');mg.addColorStop(1,'rgba(255,250,230,0)');g.fillStyle=mg;g.fillRect(400,80,680,600);
    paper(g,gg=>{gg.beginPath();gg.arc(780,380,64,0,6.28)},'#fbf4dc',{rim:6,rimCol:'#fffbe8'});
    const gd=g.createLinearGradient(0,1150,0,1920);gd.addColorStop(0,'#5d7a4a');gd.addColorStop(1,'#3f5a34');g.fillStyle=gd;g.fillRect(0,1150,1080,770);speck(g,2200,['#7f9a5a','#2f4426','#b8b890'],0,1150,1080,770,2.5,.45,6);fibre(g,1080,1920,1000,.05);IMG.bg=c}
  {const [c,g]=mk(1500,600);const ridge=(col,off,amp,seed)=>paper(g,gg=>{gg.beginPath();gg.moveTo(0,600);for(let i=0;i<=30;i++)gg.lineTo(i*50,off-amp*(.5+.5*Math.sin(i*.45+seed))-hash(i+seed)*25);gg.lineTo(1500,600);gg.closePath()},col,{rim:4,rimCol:'#dfe8ee'});
    ridge('#9fb2c0',260,150,1);ridge('#7f97a8',350,120,3);ridge('#5f7f74',450,90,5);
    for(let i=0;i<30;i++){const tx=hash(i*7)*1500,ty=430+hash(i+2)*90;paper(g,gg=>{gg.beginPath();gg.moveTo(tx,ty-70);gg.lineTo(tx+26,ty);gg.lineTo(tx-26,ty);gg.closePath()},'#4f6f5a',{rim:2,rimCol:'#cfdcd4'})}IMG.far=c}
  {const [c,g]=mk(1500,200);for(let i=0;i<9;i++){g.globalAlpha=.75;paper(g,gg=>{gg.beginPath();gg.ellipse(80+i*170,110+hash(i)*30,150,46,0,0,6.28)},'#e6eef2',{rim:3,rimCol:'#ffffff'})}g.globalAlpha=1;IMG.fog=c}
  IMG.j0=jarArt(0,'#a99a86',1,{deco:1});IMG.j1=jarArt(1,'#9a8d7a',5);IMG.j2=jarArt(2,'#b3a58f',9);IMG.j3=jarArt(0,'#988a76',13);
  IMG.tree=treeArt({w:460,h:960,bark:'#5e4a36'});
  const helmet=(col)=>g=>{paper(g,gg=>{gg.beginPath();gg.ellipse(210,118,104,22,0,0,6.28)},col,{rim:4});paper(g,gg=>{gg.beginPath();gg.ellipse(210,104,70,48,0,3.14,6.28);gg.closePath()},col,{rim:4})};
  IMG.arch=person({skin:'#c98a5a',top:'#c9a46a',dhoti:'#6a5a3a',sash:'#6a5a3a',legs:'#6a5a3a',feet:'#3a2a1a',crown:'hair',hair:'#1d1a24',eyes:'happy',armR:'up',anklet:false,earrings:false,
    itemR:(g,x,y)=>{paper(g,gg=>{gg.beginPath();rrG(gg,x-16,y-30,32,32,6)},'#f2c14e',{rim:3})}});
  IMG.off1=person({skin:'#e8b894',top:'#bfa77a',dhoti:'#a8905e',sash:'#6a5236',legs:'#a8905e',feet:'#3a2a1a',crown:'hair',hair:'#7a5a3a',moustache:true,moustacheCol:'#7a5a3a',eyes:'open',armR:'down',anklet:false,earrings:false,
    front:g=>{helmet('#e8dcc0')(g);g.save();g.strokeStyle='#7a2e2e';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(210,228,11,.4,2.74);g.stroke();g.restore()}});
  IMG.off2=person({skin:'#f0c6a0',top:'#bfa77a',dhoti:'#a8905e',sash:'#6a5236',legs:'#a8905e',feet:'#3a2a1a',crown:'hair',hair:'#c9a46a',eyes:'open',armR:'up',anklet:false,earrings:false,
    itemR:(g,x,y)=>{paper(g,gg=>{gg.beginPath();gg.rect(x-6,y-10,12,40)},'#6a5236',{rim:2});paper(g,gg=>{gg.beginPath();gg.arc(x,y-20,14,0,6.28)},'#ffe08a',{rim:2})},front:helmet('#e8dcc0')});
  IMG.elder=person({skin:'#b9784a',top:'#1f2f4a',topInner:g2=>{g2.fillStyle='#c0392b';for(let i=0;i<4;i++)g2.fillRect(132,290+i*36,156,12);g2.fillStyle='#f4efe4';for(let i=0;i<4;i++)g2.fillRect(132,304+i*36,156,4)},dhoti:'#1f2f4a',sash:'#c0392b',crown:'hair',hair:'#d9d4cc',eyes:'happy',armR:'up',anklet:false,necklace:'flower',
    front:g=>{g.save();g.strokeStyle='#7a2e2e';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(210,210,13,.4,2.74);g.stroke();g.restore()}});
  IMG.maker=person({skin:'#a8704a',top:'#a8704a',dhoti:'#c9a46a',sash:'#7a4a2a',crown:'hair',hair:'#2a1d14',eyes:'open',armR:'up',anklet:false,earrings:false,itemR:(g,x,y)=>{paper(g,gg=>{gg.beginPath();gg.rect(x-5,y-40,10,60)},'#8a6a4a',{rim:2});paper(g,gg=>{gg.beginPath();gg.rect(x-16,y-52,32,16)},'#9aa0a8',{rim:2})}});
  {const [c,g]=mk(1500,240);for(let i=0;i<40;i++){const px=i*38+hash(i)*20;pp(g,gg=>{gg.beginPath();gg.moveTo(px-22,240);gg.quadraticCurveTo(px-6,70+hash(i)*60,px+8,20+hash(i+5)*50);gg.quadraticCurveTo(px+4,140,px+22,240);gg.closePath()},['#3f6a3a','#4f7f45','#2f5a30'][i%3],3)}IMG.ferns=c}
}
function setup(){makeArt();D3.addSet('ridge',{bg:IMG.bg,floorY:1480,groundBy:GB,layers:[
  {k:'far',img:IMG.far,w:1500,x:540,by:1200,z:-2.6,cols:6,t0:0,snap:false},
  {k:'fog1',img:IMG.fog,w:1500,x:540,by:1050,z:-1.8,cols:6,t0:.05,snap:false,fx:'flow'},
  {k:'tree',img:IMG.tree,mode:'card',w:460,x:120,by:GB,z:-1.2,t0:.2},
  {k:'j3',img:IMG.j3,mode:'card',w:200,x:850,by:GB,z:-.8,anim:'pop',t0:.4},
  {k:'j1',img:IMG.j1,mode:'card',w:250,x:280,by:GB,z:-.2,anim:'pop',t0:.5},
  {k:'j0',img:IMG.j0,mode:'card',w:380,x:600,by:GB,z:.3,anim:'pop',t0:.6},
  {k:'j2',img:IMG.j2,mode:'card',w:220,x:860,by:GB,z:.9,anim:'pop',t0:.7},
  {k:'arch',img:IMG.arch,mode:'card',w:200,x:360,by:GB,z:1.3,anim:'pop',t0:1.0},
  {k:'fog2',img:IMG.fog,w:1500,x:540,by:1380,z:2.0,cols:6,t0:.1,snap:false,fx:'flow'},
  {k:'ferns',img:IMG.ferns,w:1400,x:540,by:GB+200,z:3.3,cols:6,t0:.5,snap:false}]});}
// ---------- helpers ----------
function torch(cx,cy,ang,a=.55){x.save();x.fillStyle=`rgba(20,28,44,${a})`;x.beginPath();x.rect(0,0,W,H);x.moveTo(cx,cy);x.arc(cx,cy,1400,ang-.28,ang+.28);x.closePath();x.fill('evenodd');
  const g=x.createRadialGradient(cx,cy,10,cx,cy,1300);g.addColorStop(0,'rgba(255,240,190,.35)');g.addColorStop(1,'rgba(255,240,190,0)');x.fillStyle=g;x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,1400,ang-.28,ang+.28);x.closePath();x.fill();x.restore()}
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#1d2636';x.fillText(txt,9,9);x.lineJoin='round';x.strokeStyle='#1d2636';x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
function fig(im,cx,feet,w,l,o={}){if(l<=0)return;const p=back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet+(o.bob?Math.sin((o.t||0)*o.bob)*6:0));if(o.rot)x.rotate(o.rot);x.scale(p*(o.flip?-1:1),p);x.globalAlpha=(o.a??1)*cl(l/.1);
  x.fillStyle='rgba(20,20,20,.25)';x.beginPath();x.ellipse(0,0,w*.42,w*.07,0,0,6.28);x.fill();x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=16;x.shadowOffsetY=8;x.drawImage(im,-w/2,-h,w,h);x.restore()}
function fogDrift(t,a=.5){x.save();x.globalAlpha=a;for(let i=0;i<6;i++){const px=((t*30+i*260)%1500)-200;x.fillStyle='#e6eef2';x.beginPath();x.ellipse(px,1000+i*80,260,50,0,0,6.28);x.fill()}x.restore()}
function sepia(){x.fillStyle='#e9dcc0';x.fillRect(0,0,W,H);speckC(0,0,W,H,1200,['#c9b48a','#f6ecd4'],7)}
// ---------- scenes ----------
function S1(lt,t){SETN='ridge';const k=eio(lt/4.4);d3f(99,t,{el:.06,dist:.9-.08*k,az:.1-.15*k,ly:.25},{over:{arch:{hide:1}}});fogDrift(t,.35);
  torch(1000,1700,-2.1+.5*Math.sin(lt*.9),.3);
  tape('जंगल में पत्थर के घड़े! 🏺',480,250,62,cl(lt/.25+.6),{seed:3,fill:'#e6eef2'});
  const kp=lt-R(2);slam('लगभग '+Math.round(800*eo(cl(kp/1.0))),540,520,104,kp,'#FFD43B');if(kp>0)chip('कुल ~797 घड़े',540,650,42,(kp-.4)/.3,'#1d2636','#e6eef2',.02);
}
function S2(lt,t){const T=k=>R(k)-R(3);x.fillStyle='#d7e0e6';x.fillRect(0,0,W,H);dots('rgba(60,90,120,.25)','#d7e0e6');fogDrift(t,.4);
  x.fillStyle='#8aa078';x.fillRect(0,1290,W,40);
  fig(IMG.j0,420,1300,560,lt+.3);fig(IMG.arch,820,1300,330,lt-.1,{bob:2,t});
  const H1=1300-560*520/360,H2=1300-330*640/420;
  dashV(170,1300,H1+20,(lt-T(4)+.2)/.6,'#1d2636');if(lt>T(4))chip('3 मीटर+ (10 फ़ीट)',190,H1-10,42,(lt-T(4))/.3,'#1d2636','#fff',-.03);
  dashV(1000,1300,H2+20,(lt-T(5)+.2)/.5,'#1d2636');if(lt>T(5))chip('1.7 मी',960,H2-30,40,(lt-T(5))/.3,'#fff','#111',.03);
  tape('इंसान से भी बड़े!',480,250,66,cl(lt/.25),{seed:5,fill:'#fff'});
  if(lt>T(6)-.1)slam('लगभग दोगुने!',540,560,96,lt-T(6)+.1,'#FFD43B');
}
function S3(lt,t){SETN='ridge';const k=eio(lt/3.8);d3f(99,t,{el:.02,dist:.74-.06*k,az:-.15+.1*k,lx:.3,ly:.1},{over:{arch:{hide:1}}});fogDrift(t,.45+.2*k);
  tape('आज तक रहस्य...',480,250,66,cl(lt/.25),{seed:7,fill:'#e6eef2'});
  [['कब बने? ❓',260,430],['किसने? ❓',780,500],['क्यों? ❓',330,600]].forEach(([s,cx,cy],i)=>chip(s,cx,cy,50,(lt-.4-i*.7)/.3,'#1d2636','#e6eef2',(i-1)*.05));
  qmarks(lt-1.2,[[860,760,.2],[200,820,-.2]]);
}
function S4(lt,t){SETN='ridge';const T=k=>R(k)-R(10);const bl=1.0+lt*1.3,k=eio(lt/3.0);d3f(bl,t,{el:.1-.05*k,dist:1.05-.1*k,az:.14-.2*k,ly:.4});
  tape('दीमा हसाओ, असम',480,250,84,cl((lt-T(11))/.3),{seed:11,fill:'#e6eef2'});
  chip('📍 पूर्वोत्तर भारत',480,410,46,(lt-.1)/.3,'#fff','#111',.03);
  if(lt>1.1){const [ax,ay]=D3.project('ridge','arch',1.0);chip('पुरातत्वविद्',ax,ay-50,38,(lt-1.2)/.3,'#c9a46a','#111',.04)}
}
function S5(lt,t){const T=k=>R(k)-R(12);dots('#4a5f78','#eef2f4');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#7d93a8');g.addColorStop(1,'#5d7a4a');x.fillStyle=g;x.fillRect(x0,y0,w,h);
    x.save();x.translate(x0+w/2,y0+h-40);x.rotate(.03*Math.sin(lt*2));x.drawImage(IMG.j0,-170,-490,340,490);x.restore();x.save();x.globalAlpha=.5;x.fillStyle='#e6eef2';x.beginPath();x.ellipse(x0+w/2+Math.sin(t)*40,y0+h-60,300,50,0,0,6.28);x.fill();x.restore()},330,880,54,560);
  tape('जंगल में इतने बड़े घड़े क्यों? 🤔',480,215,54,cl(lt/.3),{seed:21});
  qmarks(lt,[[700,470,.2],[960,560,-.25],[975,800,.1]]);
  fig(IMG.arch,830,1200,250,lt-.35,{bob:2.6,t,rot:.05*Math.sin(lt*1.7)});
  tape('कमेंट में लिखो! ✍️',480,1300,54,cl((lt-T(14))/.3),{fill:'#fff',seed:23,rot:.03});
  const a=T(15)-.35,b=T(18);if(lt>a&&lt<b+.2)subCTA(lt-a,470,1180);
  chip('जवाब: एक घड़े के अंदर 🏺',480,1180,46,(lt-b-.3)/.3,'#FFD43B','#111',-.02);
}
function S6(lt,t){const T=k=>R(k)-R(20);sepia();
  x.save();x.translate(540,860);x.rotate(-.03);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=24;x.shadowOffsetY=12;x.fillStyle='#fbf6ea';x.fillRect(-440,-520,880,1000);x.shadowColor='transparent';
  x.save();x.beginPath();x.rect(-400,-480,800,860);x.clip();x.filter='sepia(.85) saturate(.7)';x.fillStyle='#a9b4a0';x.fillRect(-400,-480,800,860);x.fillStyle='#8a9a78';x.fillRect(-400,220,800,200);
    x.drawImage(IMG.far,0,0,1500,600,-500,-200,1000,420);x.drawImage(IMG.j0,-120,-170,300,430);
    const o1=back((lt-T(21)+.2)/.35),o2=back((lt-T(21))/.35);if(o1>0){x.save();x.translate(-250,380);x.scale(o1,o1);x.drawImage(IMG.off1,-130,-400,260,400);x.restore()}if(o2>0){x.save();x.translate(330,380);x.scale(-o2,o2);x.drawImage(IMG.off2,-130,-400,260,400);x.restore()}
    x.filter='none';x.restore();
  x.globalAlpha=.25;scratches(t);x.globalAlpha=1;x.restore();
  slam('1929',540,300,120,lt,'#fbf6ea');
  if(lt>T(22)-.2){const p=back((lt-T(22)+.2)/.35);x.save();x.translate(540,1110);x.scale(p*.85,p*.85);x.fillStyle='#fbf6ea';x.beginPath();x.arc(0,0,170,0,6.28);x.fill();x.strokeStyle='#E23B3B';x.lineWidth=8;x.stroke();
    x.fillStyle='#4a3a2a';x.beginPath();x.ellipse(0,40,130,70,0,0,6.28);x.fill();x.fillStyle='#e9e2d0';[[-40,30,22,10,.3],[10,50,16,8,-.5],[50,20,20,9,.8],[-10,10,12,6,0],[30,60,10,6,.2]].forEach(([a,b,w,h,r])=>{x.beginPath();x.ellipse(a,b,w,h,r,0,6.28);x.fill()});x.restore();
    chip('हड्डियों के टुकड़े',540,1290,44,(lt-T(23))/.3,'#4a3a2a','#fbf6ea',.03)}
  chip('दो अंग्रेज़ अफ़सर',760,420,42,(lt-T(21))/.3,'#fbf6ea','#4a3a2a',-.03);
}
function S7(lt,t){const T=k=>R(k)-R(24);x.fillStyle='#dfe7ea';x.fillRect(0,0,W,H);dots('rgba(60,90,120,.2)','#dfe7ea');
  tape('वैज्ञानिक मानते हैं...',480,250,62,cl(lt/.25),{seed:31,fill:'#fff'});
  // cross-section jar
  const p=back((lt+.2)/.4);if(p>0){x.save();x.translate(400,1180);x.scale(p,p);x.drawImage(IMG.j1,-200,-580,400,580);x.fillStyle='rgba(95,72,50,.9)';x.strokeStyle='#efe9dc';x.lineWidth=5;x.setLineDash([12,8]);x.beginPath();x.moveTo(-52,-470);x.lineTo(52,-470);x.lineTo(74,-290);x.lineTo(34,-90);x.lineTo(-34,-90);x.lineTo(-74,-290);x.closePath();x.fill();x.stroke();x.setLineDash([]);
    x.fillStyle='#e9e2d0';for(let i=0;i<7;i++){x.beginPath();x.ellipse(-50+hash(i)*100,-120-hash(i+3)*60,12,6,hash(i)*3,0,6.28);x.fill()}
    const bc=['#d6402e','#f2c14e','#4f8fb5'];for(let i=0;i<8;i++){x.fillStyle=bc[i%3];x.beginPath();x.arc(-40+i*12,-200-Math.sin(i)*10,6,0,6.28);x.fill()}x.restore()}
  if(lt>T(25)-.1)chip('घड़ा = समाधि-पात्र?',760,700,46,(lt-T(25)+.1)/.3,'#1d2636','#fff',.03);
  if(lt>T(26)){fig(IMG.arch,800,1240,280,lt-T(26),{bob:2,t});for(let i=0;i<5;i++){const fp=back((lt-T(26)-.3-i*.1)/.3);if(fp>0){x.save();x.translate(250+i*60,1190);x.scale(fp,fp);x.fillStyle=['#ff8c1a','#ffd23f','#f39bb6'][i%3];x.beginPath();for(let k2=0;k2<5;k2++){const a=k2/5*6.28;x.ellipse(Math.cos(a)*10,Math.sin(a)*10,9,6,a,0,6.28)}x.fill();x.restore()}}
    chip('🙏 अंतिम विदाई',800,820,50,(lt-T(26)-.2)/.3,'#FFD43B','#111',-.03)}
}
function S8(lt,t){const T=k=>R(k)-R(27);x.fillStyle='#2f3550';x.fillRect(0,0,W,H);const g=x.createRadialGradient(300,1150,40,300,1150,900);g.addColorStop(0,'rgba(255,170,80,.6)');g.addColorStop(1,'rgba(255,170,80,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='#4a3a2e';x.fillRect(0,1240,W,200);
  fig(IMG.elder,200,1300,300,lt+.3,{bob:2,t});
  // fire
  x.save();x.translate(420,1290);for(let i=0;i<3;i++){x.fillStyle=['#ff8c1a','#ffd23f','#ff5a2a'][i];x.beginPath();const fh=90-i*24+Math.sin(t*9+i)*12;x.moveTo(-40+i*12,0);x.quadraticCurveTo(-30,-fh*.6,0,-fh);x.quadraticCurveTo(30,-fh*.6,40-i*12,0);x.closePath();x.fill()}x.fillStyle='#6b4a32';x.fillRect(-60,-6,120,14);x.restore();
  tape('ज़ेमे नागा कहते हैं...',480,250,62,cl(lt/.25),{seed:41,fill:'#ffd9a8'});
  // story bubble with legendary jar-makers
  const bp=back((lt-T(28)+.2)/.4);if(bp>0){x.save();x.translate(640,760);x.scale(bp,bp);x.fillStyle='#f6ecd4';x.beginPath();x.ellipse(0,0,380,330,0,0,6.28);x.fill();x.beginPath();x.moveTo(-250,220);x.lineTo(-330,420);x.lineTo(-150,280);x.closePath();x.fill();
    x.save();x.beginPath();x.ellipse(0,0,350,300,0,0,6.28);x.clip();x.fillStyle='#c9a46a';x.fillRect(-380,140,760,200);x.drawImage(IMG.j2,-30,-120,190,275);
    const sw=Math.sin(t*6)*.15;x.save();x.translate(-150,160);x.drawImage(IMG.maker,-110,-340,220,340);x.restore();x.save();x.translate(260,160);x.scale(-1,1);x.rotate(sw);x.drawImage(IMG.maker,-100,-310,200,310);x.restore();x.restore();x.restore()}
  if(lt>T(29))chip('“सीमी” — खोए हुए लोग',640,1160,46,(lt-T(29))/.3,'#FFD43B','#111',-.03);
}
function S9(lt,t){const T=k=>R(k)-R(31);x.fillStyle='#bcd6e0';x.fillRect(0,0,W,H);speckC(0,0,W,H,600,['#9fc0cc','#e6f2f6'],4);
  const land=(pts,col)=>{x.save();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=14;x.shadowOffsetY=8;x.fillStyle=col;x.strokeStyle='#fbf4e4';x.lineWidth=7;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.stroke();x.fill();x.restore()};
  land([[60,300],[420,280],[520,420],[600,560],[560,700],[480,760],[420,900],[300,880],[220,700],[100,560]],'#d9cfa8');
  land([[560,560],[760,520],[860,700],[820,900],[700,1000],[640,860],[600,720]],'#d2c79c');
  land([[620,1120],[820,1100],[1000,1180],[980,1240],[760,1230],[600,1200]],'#d2c79c');land([[700,1290],[900,1300],[920,1340],[700,1340]],'#d2c79c');
  const pts=[[360,560,'असम'],[740,700,'लाओस'],[820,1170,'इंडोनेशिया']];
  pts.forEach(([px,py,nm],i)=>{const l=lt-(i===0?.1:T(33)+(i-1)*.5);if(l>0){x.save();x.translate(px,py);x.scale(back(l/.35),back(l/.35));x.drawImage(IMG.j0,-36,-104,72,104);x.restore();chip(nm,px,py+40,40,l/.3,'#1d2636','#fff',0)}});
  if(lt>T(34)-.2){const p=cl((lt-T(34)+.2)/1.6);x.save();x.setLineDash([16,12]);x.strokeStyle='#E23B3B';x.lineWidth=7;x.beginPath();x.moveTo(360,560);x.quadraticCurveTo(560,520,740,700);x.stroke();if(p>.5){x.beginPath();x.moveTo(740,700);x.quadraticCurveTo(900,900,820,1170);x.stroke()}x.restore();
    const bx=p<.5?360+(740-360)*p*2:740+(820-740)*(p-.5)*2,by=p<.5?560+(700-560)*p*2:700+(1170-700)*(p-.5)*2;x.save();x.translate(bx,by-20);x.fillStyle='#8a5a2b';x.beginPath();x.moveTo(-40,0);x.lineTo(40,0);x.lineTo(28,18);x.lineTo(-28,18);x.closePath();x.fill();x.fillStyle='#fbf4e4';x.beginPath();x.moveTo(0,-50);x.lineTo(0,0);x.lineTo(30,-6);x.closePath();x.fill();x.restore()}
  tape('और सबसे हैरानी की बात!',480,215,58,cl(lt/.25),{seed:51,fill:'#fff'});
  if(lt>T(36)-.1)slam('देशों के पार?',540,1290,88,lt-T(36)+.1,'#FFD43B');
}
const OAT=P[37]-.1,OC={c:P[38]-OAT,n:P[39]-OAT,s:P[40]-OAT-.3,e:P[42]-OAT,cmt:'रहस्य 🏺'};
function S10(lt,t){SETN='ridge';outroCTA(lt,t,f=>{d3f(99,t,{el:.06,dist:.92,az:.08+.05*Math.sin(lt*.3),ly:.3},{over:{arch:{hide:1}},fold:f});fogDrift(t,.3);
    fig(IMG.elder,790,1760,260,lt-.2,{bob:2.4,t});fig(IMG.arch,970,1770,240,lt-.35,{bob:2.1,t,flip:1})},OC)}
const SCN=[{at:0,f:S1},{at:P[3]-.1,f:S2,tr:'wave',d:.5},{at:P[7]-.1,f:S3,tr:'iris',d:.5},{at:P[10]-.1,f:S4,tr:'wave',d:.6},{at:P[12]-.1,f:S5,tr:'page',d:.5},
  {at:P[20]-.1,f:S6,tr:'flash',d:.35},{at:P[24]-.1,f:S7,tr:'page',d:.5},{at:P[27]-.1,f:S8,tr:'iris',d:.6},{at:P[31]-.1,f:S9,tr:'tear',d:.5},{at:P[37]-.1,f:S10,tr:'wave',d:.6}];
function events(){
  ev(.02,'boom',.3);ev(.05,'tape');ev(.3,'click');ev(P[2]-.4,'riser',.5);ev(P[2]+1.0,'stamp',.7);ev(P[2]+1.3,'slap');
  ev(P[3]-.4,'wave',.4);ev(P[3],'tape');ev(P[4],'scribble',.5);ev(P[4]+.2,'slap');ev(P[5],'scribble',.5);ev(P[5]+.2,'slap');ev(P[6],'stamp',.6);
  ev(P[7]-.4,'whoosh',.5);ev(P[7],'tape');for(let i=0;i<3;i++)ev(P[7]+.4+i*.7,'pop',.6);ev(P[9],'boom',.3);
  ev(P[10]-.5,'wave',.4);buildEv('ridge',P[10]-.1-1.0/1.3,1/1.3,'stone');ev(P[11],'tape');ev(P[11],'boom',.35);
  ev(P[12]-.5,'page');ev(P[12],'tape');[.4,.6,.8].forEach(d=>ev(P[12]+d,'pop'));ev(P[14],'tape');ev(P[15]-.35,'click');ev(P[15],'bell');ev(P[18]-.9,'riser');ev(P[18]+.3,'slap');
  ev(P[20]-.3,'click');ev(P[20],'stamp',.6);ev(P[21],'pop');ev(P[21]+.2,'pop');ev(P[22]-.2,'pop');ev(P[23],'slap');
  ev(P[24]-.5,'page');ev(P[24],'tape');ev(P[25],'slap');ev(P[26],'sparkle',.5);for(let i=0;i<5;i++)ev(P[26]+.3+i*.1,'pop',.3);
  ev(P[27]-.5,'whoosh',.4);ev(P[27],'fire',.4);ev(P[27],'tape');ev(P[28]-.2,'pop');ev(P[29],'slap');
  ev(P[31]-.5,'rip');ev(P[31],'tape');ev(P[31]+.1,'pop');ev(P[33],'pop');ev(P[33]+.5,'pop');ev(P[34]-.2,'wave',.35);ev(P[36],'stamp',.6);
  outroEv(OAT,OC);
}
