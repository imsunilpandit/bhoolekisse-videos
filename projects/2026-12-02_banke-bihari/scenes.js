// Banke Bihari ji, Vrindavan — recipe "velvet curtain darshan": deep red-gold sanctum with silver door frame, marigold
// garlands, a red velvet curtain that really closes/opens (also used as the transition), Nidhivan night grove with
// fireflies, divine glow merge of Radha + Krishna into Bihari ji, lotus-eye close-up. Characters: Radha Rani and Shri
// Krishna (detailed, beautiful, original), Bihari ji, Swami Haridas ji with tanpura, devotees. No real persons.
const ASSETS=[];SETN='bb';
const RAAZ=P[19],OUTRO=P[29];const R=k=>P[k];
KEYW=['पर्दा','घंटियाँ','मंगला','आरती,','एक','बार!','भगवान,','भक्त','वृंदावन','बाँके','बिहारी','क्यों?','आँखों','राधे','लाइक','सब्सक्राइब','निधिवन','हरिदास','राधा','रानी','कृष्ण','रूप','मोहक','सुध-बुध','थोड़ा-थोड़ा','चौदह','पंचमी'];
WAVECOLS=['#7a1028','#b01e3a','#e8b830','#fff3d6'];
let IMG={};const GB=1350,RED='#8e1430',RED2='#b01e3a',GLD='#e8b830';
function makeArt(){
  IMG.k=krishnaArt();IMG.r=radhaArt();IMG.bihari=krishnaArt({skin:'#36447e',skin2:'#232d5c'});IMG.kC=krishnaArt({look:-.6});IMG.rC=radhaArt({look:.6});
  IMG.haridas=person({skin:'#c68a5e',top:'#f7f1e3',dhoti:'#f7f1e3',sash:'#e8742a',beard:'#eeeae2',crown:'hair',hair:'#e8e4dc',necklace:'rudraksha',tilak:'U',eyes:'happy',armL:'up',armR:'up',anklet:false,earrings:false,
    back:g=>{paper(g,gg=>{gg.beginPath();gg.ellipse(300,470,60,80,0,0,6.28)},'#b97a3a',{rim:4,inner:g2=>{g2.fillStyle='#8a5a2b';g2.beginPath();g2.arc(300,470,26,0,6.28);g2.fill()}});paper(g,gg=>{gg.beginPath();gg.rect(292,60,16,400)},'#8a5a2b',{rim:3});g.save();g.strokeStyle='#e8d8b8';g.lineWidth=1.5;for(let i=0;i<4;i++){g.beginPath();g.moveTo(296+i*3,70);g.lineTo(290+i*6,540);g.stroke()}g.restore()}});
  IMG.dev1=person({skin:'#b27a52',top:'#f2a03d',dhoti:'#e85d75',sash:'#f2c14e',crown:'hair',hair:'#1d1a24',eyes:'happy',armL:'up',armR:'up',necklace:'flower',
    back:g=>{paper(g,gg=>{gg.beginPath();gg.moveTo(110,190);gg.quadraticCurveTo(100,60,210,70);gg.quadraticCurveTo(320,60,310,190);gg.lineTo(330,470);gg.lineTo(90,470);gg.closePath()},'#e05a8a',{rim:5})}});
  IMG.dev2=person({skin:'#9c6a44',top:'#fdf6e8',dhoti:'#fdf6e8',sash:'#e8742a',crown:'hair',hair:'#2a2230',eyes:'happy',armL:'up',armR:'up',tilak:'U',anklet:false,earrings:false,necklace:'flower'});
  {const [c,g]=mk(1080,1920);const s=g.createLinearGradient(0,0,0,1300);s.addColorStop(0,'#3a2a5a');s.addColorStop(.6,'#c4628a');s.addColorStop(1,'#f6b88a');g.fillStyle=s;g.fillRect(0,0,1080,1920);
    for(let i=0;i<30;i++){g.globalAlpha=.6;g.fillStyle='#fff';g.beginPath();g.arc(hash(i)*1080,hash(i+2)*600,2,0,6.28);g.fill()}g.globalAlpha=1;
    g.fillStyle='#e9d2b0';g.fillRect(0,1240,1080,680);speck(g,1200,['#c9a46a','#fbf0dc'],0,1240,1080,680,2,.5,3);fibre(g,1080,1920,600,.05);IMG.bg=c}
  {const [c,g]=mk(820,860);// temple facade
    paper(g,gg=>{gg.beginPath();gg.rect(20,300,780,560)},'#f4e6cc',{rim:6,inner:g2=>{g2.fillStyle='#e8742a';g2.fillRect(20,300,780,20);for(let i=0;i<5;i++){g2.fillStyle='#d9c09a';g2.fillRect(60+i*150,360,30,500)}g2.fillStyle='#c0392b';g2.fillRect(20,820,780,40)}});
    [[150],[410],[670]].forEach(([ax])=>paper(g,gg=>{gg.beginPath();gg.moveTo(ax-80,860);gg.lineTo(ax-80,560);gg.quadraticCurveTo(ax,460,ax+80,560);gg.lineTo(ax+80,860);gg.closePath()},'#4a2230',{rim:5}));
    paper(g,gg=>{gg.beginPath();gg.moveTo(0,300);gg.lineTo(410,120);gg.lineTo(820,300);gg.closePath()},'#f8eedc',{rim:6,inner:g2=>{g2.fillStyle='#e8b830';g2.fillRect(0,280,820,16)}});
    [[120,200],[410,60],[700,200]].forEach(([fx,fy])=>{paper(g,gg=>{gg.beginPath();gg.rect(fx-3,fy,6,90)},'#7a5a3e',{rim:2});paper(g,gg=>{gg.beginPath();gg.moveTo(fx+3,fy);gg.lineTo(fx+70,fy+20);gg.lineTo(fx+3,fy+44);gg.closePath()},'#e8742a',{rim:3})});
    for(let i=0;i<16;i++){g.fillStyle=i%2?'#ff8c1a':'#ffd23f';g.beginPath();g.arc(40+i*50,330+Math.sin(i)*8,12,0,6.28);g.fill()}IMG.facade=c}
}
function setup(){makeArt();D3.addSet('bb',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[
  {k:'facade',img:IMG.facade,mode:'band',bands:5,w:760,x:540,by:GB,z:-1.3,cols:7,t0:.2,step:.2},
  {k:'d1',img:IMG.dev1,mode:'card',w:200,x:220,by:GB,z:.8,anim:'pop',t0:1.0},
  {k:'d2',img:IMG.dev2,mode:'card',w:200,x:860,by:GB,z:.9,anim:'pop',t0:1.15}]});}
// ---------- helpers ----------
function fig(im,cx,feet,w,l,o={}){if(l<=0)return;const p=back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet+(o.bob?Math.sin((o.t||0)*o.bob)*5:0));x.scale(p*(o.flip?-1:1),p);x.globalAlpha=cl(l/.1)*(o.a??1);
  if(o.sh!==false){x.fillStyle='rgba(60,20,20,.25)';x.beginPath();x.ellipse(0,0,w*.42,w*.07,0,0,6.28);x.fill()}x.shadowColor='rgba(40,10,10,.3)';x.shadowBlur=16;x.shadowOffsetY=8;x.drawImage(im,-w/2,-h,w,h);x.restore()}
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03,sh='#5a0a1e'){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle=sh;x.fillText(txt,9,9);x.lineJoin='round';x.strokeStyle=sh;x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
function glow(cx,cy,r,a,col='255,214,140'){if(a<=0)return;x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(cx,cy,10,cx,cy,r);g.addColorStop(0,`rgba(${col},${.85*a})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2);x.restore()}
function garland(y,amp,n=18){for(let i=0;i<=n;i++){const px=i/n*W,py=y+Math.sin(i/n*3.14)*amp;x.fillStyle=i%2?'#ff8c1a':'#ffd23f';x.beginPath();x.arc(px,py,16,0,6.28);x.fill();x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.arc(px-5,py-5,5,0,6.28);x.fill()}}
function sanctum(t,dim=0){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#4a0a1a');g.addColorStop(1,'#7a1028');x.fillStyle=g;x.fillRect(0,0,W,H);
  [[90],[990]].forEach(([px])=>{x.fillStyle='#c9a24a';x.fillRect(px-60,200,120,1300);x.fillStyle='#e8c870';for(let i=0;i<10;i++)x.fillRect(px-60,240+i*125,120,14)});
  x.save();x.fillStyle='#d8dce6';x.beginPath();x.moveTo(190,1300);x.lineTo(190,520);x.quadraticCurveTo(540,240,890,520);x.lineTo(890,1300);x.closePath();x.fill();x.fillStyle='#2a0a14';x.beginPath();x.moveTo(240,1300);x.lineTo(240,540);x.quadraticCurveTo(540,310,840,540);x.lineTo(840,1300);x.closePath();x.fill();
  x.fillStyle='#b8bcc8';for(let i=0;i<9;i++){x.beginPath();x.arc(215,560+i*80,8,0,6.28);x.arc(865,560+i*80,8,0,6.28);x.fill()}x.restore();
  glow(540,820,420,.55);
  x.fillStyle='#e8b830';x.fillRect(360,1250,360,50);x.fillStyle='#c0392b';x.fillRect(340,1290,400,60);
  garland(330,70);garland(420,40,12);
  if(dim>0){x.fillStyle=`rgba(20,0,8,${dim})`;x.fillRect(0,0,W,H)}}
function curtain(c,t){if(c<=0)return;const w=W/2*c;x.save();[[0,1],[W,-1]].forEach(([ex,d])=>{const x0=d>0?0:W-w;const g=x.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,RED);g.addColorStop(.5,RED2);g.addColorStop(1,RED);x.fillStyle=g;x.fillRect(x0,180,w,1200);
  x.strokeStyle='rgba(40,0,10,.35)';x.lineWidth=6;for(let k=0;k<8;k++){const px=x0+(k+.5)*w/8;x.beginPath();x.moveTo(px,180);x.lineTo(px+Math.sin(t*2+k)*6,1380);x.stroke()}
  x.fillStyle=GLD;x.fillRect(d>0?x0+w-18:x0,180,18,1200);x.fillRect(x0,1360,w,22);for(let k=0;k<Math.floor(w/26);k++){x.beginPath();x.arc(x0+13+k*26,1392,8,0,6.28);x.fill()}});
  x.fillStyle=GLD;x.fillRect(0,160,W,26);x.restore()}
function crowd(t,y=1560){for(let i=0;i<9;i++){const px=60+i*120+(i%2)*30,py=y+(i%2)*40;x.fillStyle=['#e8742a','#f2a03d','#c0392b','#2e7f9b','#f4efe4'][i%5];x.beginPath();x.ellipse(px,py+70,70,60,0,3.14,6.28);x.fill();x.fillStyle='#1d1a24';x.beginPath();x.arc(px,py,34,0,6.28);x.fill();
  if(i%3===0){x.fillStyle='#b27a52';x.beginPath();x.ellipse(px+44,py-10+Math.sin(t*3+i)*6,12,22,.3,0,6.28);x.fill()}}}
function curtainT(A,B,p,t){const c=p<.5?eio(p*2):1-eio((p-.5)*2);if(p<.5)A();else B();curtain(c,t)}
const TR0=TR;TR=function(k,A,B,p,t){if(k==='curtain')return curtainT(A,B,p,t);return TR0(k,A,B,p,t)};
function likeSub(l,cx,cy){if(l<=0)return;const p=back(l/.35);x.save();x.translate(cx-150,cy);x.scale(p,p);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=14;x.fillStyle='#fff';rr(-130,-60,260,120,60);x.fill();x.shadowColor='transparent';x.fillStyle='#111';x.font=F(800,52);x.textAlign='center';x.textBaseline='middle';x.fillText('👍 लाइक',0,6);x.restore();
  const p2=back((l-.5)/.35);if(p2>0){x.save();x.translate(cx+170,cy);x.scale(p2,p2);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=14;x.fillStyle='#E62117';rr(-170,-60,340,120,60);x.fill();x.shadowColor='transparent';x.fillStyle='#fff';x.font=F(800,48);x.textAlign='center';x.textBaseline='middle';x.fillText('सब्सक्राइब 🔔',0,6);x.restore()}
  if(l>.3&&l<2.4){const tap=l<1.2?0:1;const hx=tap?cx+170:cx-150,hy=cy+60;handIcon(hx+30,hy+40,1,((l*2)%1)<.2)}}
function bigEyes(cx,cy,s,t,glo=1){x.save();x.translate(cx,cy);x.scale(s,s);glow(0,0,500,glo*.6);[[-1],[1]].forEach(([d])=>{const ex=d*170;x.save();x.beginPath();x.moveTo(ex-d*130,10);x.quadraticCurveTo(ex,-100,ex+d*140,-26);x.quadraticCurveTo(ex+d*20,70,ex-d*130,10);x.closePath();x.fillStyle='#fffaf3';x.fill();x.clip();
  x.fillStyle='#3a2414';x.beginPath();x.arc(ex+Math.sin(t*.7)*8,-12,60,0,6.28);x.fill();x.fillStyle='#0f0905';x.beginPath();x.arc(ex+Math.sin(t*.7)*8,-12,28,0,6.28);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(ex+18,-38,14,0,6.28);x.fill();x.restore();
  x.strokeStyle='#1a0e08';x.lineWidth=18;x.lineCap='round';x.beginPath();x.moveTo(ex-d*132,10);x.quadraticCurveTo(ex,-104,ex+d*144,-26);x.lineTo(ex+d*196,-58);x.stroke();x.lineWidth=8;x.beginPath();x.moveTo(ex-d*100,30);x.quadraticCurveTo(ex+d*20,74,ex+d*130,-12);x.stroke();
  x.lineWidth=14;x.beginPath();x.moveTo(ex-d*120,-130);x.quadraticCurveTo(ex,-196,ex+d*150,-130);x.stroke()});
  x.strokeStyle='#ffe9a0';x.lineWidth=16;x.beginPath();x.moveTo(-40,-330);x.quadraticCurveTo(-44,-190,0,-170);x.quadraticCurveTo(44,-190,40,-330);x.stroke();x.fillStyle='#d62828';x.beginPath();x.ellipse(0,-250,12,40,0,0,6.28);x.fill();x.restore()}
// ---------- scenes ----------
function S1(lt,t){sanctum(t);glow(540,900,360,.8);fig(IMG.bihari,540,1255,360,1,{sh:false});const c=eio(cl((lt-R(2)+.3)/.6));curtain(c,t);crowd(t);
  tape('भगवान के सामने... पर्दा!',490,250,70,cl(lt/.25+.6),{seed:3});
  if(lt>R(1)-.1)chip('⏱️ हर कुछ मिनट में',490,430,48,(lt-R(1)+.1)/.3,'#fff',RED,.03)}
function bell(cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle=GLD;x.beginPath();x.moveTo(-60,40);x.quadraticCurveTo(-60,-70,0,-80);x.quadraticCurveTo(60,-70,60,40);x.lineTo(78,60);x.lineTo(-78,60);x.closePath();x.fill();x.fillStyle='#b8860b';x.beginPath();x.arc(0,72,16,0,6.28);x.fill();x.fillRect(-6,-110,12,34);x.restore()}
function S2(lt,t){const T=k=>R(k)-R(3);sanctum(t,.25);const op=1-eio(cl((lt-.2)/.6));glow(540,900,360,.8);fig(IMG.bihari,540,1255,360,1,{sh:false});curtain(Math.max(op,0)*.9,t);crowd(t);
  if(lt<T(4)-.1){const p=back((lt+.1)/.35);bell(540,620,1.4*p);if(lt>.4){x.save();x.strokeStyle='#E23B3B';x.lineWidth=18;x.lineCap='round';x.beginPath();x.arc(540,610,150,0,6.28);x.moveTo(434,504);x.lineTo(646,716);x.stroke();x.restore()}chip('🔕 घंटियाँ नहीं बजतीं',490,430,50,(lt-.3)/.3,'#fff',RED,-.02)}
  else{const l=lt-T(4)+.1;x.save();x.translate(540,700);x.scale(back(l/.35),back(l/.35));x.fillStyle=GLD;x.beginPath();x.ellipse(0,0,170,50,0,0,6.28);x.fill();x.restore();for(let i=0;i<5;i++)flame(x,420+i*60,690,.6,t+i);glow(540,640,260,.8);
    chip('मंगला आरती',490,430,54,l/.3,GLD,'#3a0a10',.02);if(lt>T(5)-.1)slam('साल में बस 1 बार!',540,940,86,lt-T(5)+.1,'#ffe066');if(lt>T(5)+.6)chip('(जन्माष्टमी)',540,1060,44,(lt-T(5)-.6)/.3,'#fff',RED,0)}}
function S3(lt,t){const T=k=>R(k)-R(6);sanctum(t,.15);glow(540,900,360,.6);const go=cl((lt-T(9)+.2)/2.0);
  if(go<.05)fig(IMG.bihari,540,1255,340,1,{sh:false});
  fig(IMG.dev1,250+go*560,1560,280,lt+.3,{});if(go>0){x.save();x.globalAlpha=Math.min(1,go*4);fig(IMG.bihari,380+go*560,1560,250,1,{});x.restore();sparkles(380+go*560,1250,140,t,8)}
  tape('कहते हैं...',300,250,64,cl(lt/.25),{seed:7,fill:'#fff'});
  if(lt>T(7)-.1&&lt<T(9))chip('अगर पर्दा न गिरे...',600,430,50,(lt-T(7)+.1)/.3,'#fff',RED,.02);
  if(lt>T(9)-.1)slam('भक्त के साथ चल देंगे!',540,480,72,lt-T(9)+.1,'#ffe066');
  if(go>.5){chip('मंदिर खाली? 😮',540,800,46,(go-.5)/.2,GLD,'#3a0a10',-.03)}}
function S4(lt,t){SETN='bb';const T=k=>R(k)-R(10);const bl=lt*1.3,k=eio(lt/3.0);d3f(bl,t,{el:.08-.03*k,dist:.98-.14*k,az:.12-.16*k,ly:.5},{});
  chip('📍 वृंदावन',490,420,50,(lt-.1)/.3,'#fff','#111',.03);
  if(lt>T(11)-.1)tape('बाँके बिहारी मंदिर',490,250,82,cl((lt-T(11)+.1)/.3),{seed:11,fill:'#ffe9a0'})}
function S5(lt,t){const T=k=>R(k)-R(12);dots('#e8b830','#fff6ea');
  card(lt,(x0,y0,w,h)=>{x.save();x.translate(x0+w/2-540,y0-200);sanctum(t);fig(IMG.bihari,540,1255,340,1,{sh:false});curtain(.82+.08*Math.sin(lt*2),t);x.restore();x.save();x.globalAlpha=.9;bigEyes(x0+w/2,y0+h*.42,.42,t,.5);x.restore()},330,880,54,560);
  tape('बिहारी जी के सामने पर्दा क्यों? 🤔',480,215,52,cl(lt/.3),{seed:21});qmarks(lt,[[720,470,.2],[960,560,-.25],[975,800,.1]]);
  fig(IMG.dev2,850,1250,210,lt-T(13)+.2,{bob:2,t});
  if(lt>T(14)-.1)chip('जवाब: उनकी आँखों में 👁️',480,1290,44,(lt-T(14)+.1)/.3,'#FFD43B','#111',-.02);
  if(lt>T(16)-.1&&lt<T(19))tape('राधे राधे! 🙏',480,1060,60,cl((lt-T(16)+.1)/.3),{fill:'#ffe9a0',seed:23,rot:.03});
  const a=T(17)-.4,b=T(19)+.1;if(lt>a&&lt<b){x.save();x.globalAlpha=cl((b-lt)/.2);likeSub(lt-a,480,1180);x.restore()}}
function grove(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0e1a3a');g.addColorStop(1,'#2a3a5a');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#fffbe6';x.beginPath();x.arc(820,300,70,0,6.28);x.fill();glow(820,300,240,.6);
  for(let i=0;i<7;i++){const px=60+i*170;x.save();x.strokeStyle='#4a3a2a';x.lineCap='round';x.lineWidth=26;x.beginPath();x.moveTo(px,1400);x.bezierCurveTo(px+60,1200,px-60,1000,px+20,820);x.stroke();x.lineWidth=12;x.beginPath();x.moveTo(px+10,1000);x.quadraticCurveTo(px+90,920,px+120,960);x.stroke();
    x.fillStyle=['#2f5f3a','#3f7f4a','#2a5030'][i%3];x.beginPath();x.ellipse(px+20,780,120,80,0,0,6.28);x.fill();x.restore()}
  x.fillStyle='#3a4a2a';x.fillRect(0,1380,W,H-1380);
  for(let i=0;i<30;i++){const tw=.5+.5*Math.sin(t*3+i);x.globalAlpha=tw;x.fillStyle='#ffe98a';x.beginPath();x.arc((hash(i)*W+Math.sin(t+i)*30),600+hash(i+3)*800,3+tw*3,0,6.28);x.fill()}x.globalAlpha=1}
function S6(lt,t){const T=k=>R(k)-R(19);grove(t);
  const ap=cl((lt-T(21)+.2)/.8),mg=cl((lt-T(22))/1.0),one=lt>T(23)-.2;
  if(!one){fig(IMG.haridas,200,1460,240,lt+.3,{});for(let i=0;i<4;i++){const ph=((t*.6+i/4)%1);x.save();x.globalAlpha=1-ph;x.font=F(800,46);x.fillStyle='#ffe98a';x.textAlign='center';x.fillText('♪',260+ph*80+i*10,1080-ph*160);x.restore()}}
  else fig(IMG.haridas,170,1460,200,1,{});
  if(ap>0&&!one){const sep=300*(1-eio(mg));glow(620,1000,500*ap,ap);x.save();x.globalAlpha=ap;fig(IMG.rC,620-sep*.5,1430,300,1,{sh:false});fig(IMG.kC,620+sep*.5,1440,310,1,{sh:false});x.restore();sparkles(620,1000,300,t,12)}
  if(one){const l=lt-T(23)+.2;glow(620,1000,560,1);fig(IMG.bihari,620,1440,330,l,{});sparkles(620,1000,320,t,14);if(l<.4){x.fillStyle=`rgba(255,240,200,${.8*(1-l/.4)})`;x.fillRect(0,0,W,H)}slam('एक ही रूप! 🙏',540,520,96,l-.1,'#ffe066')}
  tape('निधिवन • स्वामी हरिदास जी',480,250,56,cl(lt/.25),{seed:31,fill:'#fff'});
  if(lt>T(21)-.1&&!one)chip('राधा रानी + श्री कृष्ण',620,420,50,(lt-T(21)+.1)/.3,'#f25a8c','#fff',.02)}
function S7(lt,t){const T=k=>R(k)-R(24);const cyc=lt>T(26)-.2;
  if(!cyc){x.fillStyle='#2a0a14';x.fillRect(0,0,W,H);bigEyes(540,820,1.15+lt*.03,t);tape('मोहक आँखें ✨',480,250,70,cl(lt/.25),{seed:41});
    if(lt>T(25)-.1){chip('भक्त सुध-बुध खो देते हैं',540,1180,50,(lt-T(25)+.1)/.3,'#fff',RED,.02);for(let i=0;i<3;i++){x.save();x.globalAlpha=.5;x.strokeStyle='#ffe066';x.lineWidth=6;x.beginPath();for(let a=0;a<12;a+=.2){const r=a*12;x.lineTo(540+Math.cos(a+t*3+i*2)*r,820+Math.sin(a+t*3+i*2)*r)}x.stroke();x.restore()}}}
  else{const l=lt-T(26)+.2;sanctum(t);glow(540,900,360,.8);fig(IMG.bihari,540,1255,360,1,{sh:false});const c=.5-.5*Math.cos(l*3.2);curtain(c*.95,t);crowd(t);
    tape('इसीलिए पर्दा...',480,250,66,cl(l/.25),{seed:43});if(lt>T(28)-.1)chip('थोड़ा-थोड़ा दर्शन ✓',490,430,52,(lt-T(28)+.1)/.3,GLD,'#3a0a10',-.02)}}
function arch(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f9c8d8');g.addColorStop(1,'#fde3c8');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#b9d98a';x.fillRect(0,1500,W,H-1500);
  x.save();x.strokeStyle='#3f8f5a';x.lineWidth=40;x.beginPath();x.moveTo(140,1520);x.lineTo(140,760);x.quadraticCurveTo(540,420,940,760);x.lineTo(940,1520);x.stroke();x.restore();
  for(let i=0;i<40;i++){const a=i/39,px=a<.33?140:a>.66?940:140+(a-.33)/.33*800,py=a<.33?1520-a/.33*760:a>.66?760+(a-.66)/.34*760:760-Math.sin((a-.33)/.33*3.14)*300;x.fillStyle=['#ff6f91','#ffd23f','#fff','#ff8c1a'][i%4];x.beginPath();x.arc(px,py,18,0,6.28);x.fill()}
  for(let i=0;i<18;i++){const ph=(t*.15+hash(i))%1;x.save();x.globalAlpha=.8;x.fillStyle='#ff9ab8';x.translate(hash(i+4)*W,ph*1600);x.rotate(t+i);x.beginPath();x.ellipse(0,0,10,6,0,0,6.28);x.fill();x.restore()}}
const OAT=P[29]-.1,OC={c:P[31]-OAT,n:P[30]-OAT,s:P[32]-OAT-.4,e:99,cmt:'राधे राधे 🙏',t1:'14 दिसंबर 🌸',f1:'#ffe9a0',t2:'बिहार पंचमी 🙏',f2:'#f9a8c8',ch:''};
function S8(lt,t){const sa=subArrow;subArrow=()=>{};outroCTA(lt,t,f=>{arch(t);glow(540,1300,480,.7);fig(IMG.r,400,1790,300,lt-.15,{});fig(IMG.k,690,1800,310,lt-.3,{});sparkles(540,1300,380,t,10)},OC);subArrow=sa}
const SCN=[{at:0,f:S1},{at:P[3]-.1,f:S2,tr:'flash',d:.35},{at:P[6]-.1,f:S3,tr:'curtain',d:.6},{at:P[10]-.1,f:S4,tr:'curtain',d:.6},{at:P[12]-.1,f:S5,tr:'slide',d:.45},
  {at:P[19]-.1,f:S6,tr:'curtain',d:.6},{at:P[24]-.1,f:S7,tr:'flash',d:.4},{at:P[29]-.1,f:S8,tr:'curtain',d:.6}];
function events(){
  ev(.02,'boom',.25);ev(.05,'tape');ev(.3,'swell',.35);ev(R(1),'slap');ev(R(2)-.3,'page',.6);ev(R(2)+.2,'stamp',.4);
  ev(R(3)-.2,'whoosh',.3);ev(R(3)+.1,'pop');ev(R(3)+.4,'scribble');ev(R(4),'pop');ev(R(4)+.1,'sparkle',.4);ev(R(5),'stamp',.6);
  ev(R(6)-.4,'page',.6);ev(R(6),'tape');ev(R(7),'slap');ev(R(9)-.2,'sparkle',.6);ev(R(9),'stamp',.6);
  ev(R(10)-.4,'page',.6);buildEv('bb',R(10)-.1,1/1.3);ev(R(10),'slap');ev(R(11),'tape');ev(R(11),'swell',.35);
  ev(R(12)-.4,'whoosh',.4);ev(R(12),'tape');[.4,.6,.8].forEach(d=>ev(R(12)+d,'pop'));ev(R(13),'pop');ev(R(14),'slap');ev(R(16),'tape');ev(R(17)-.4,'pop');ev(R(17)+.1,'pop');ev(R(17)+.5,'click');ev(R(17)+1.3,'click');ev(R(18),'sparkle',.4);
  ev(R(19)-.4,'page',.6);ev(R(19),'tape');ev(R(21)-.2,'swell',.6);ev(R(21),'sparkle',.6);ev(R(21)+.1,'slap');ev(R(23)-.2,'boom',.35);ev(R(23),'sparkle',.7);ev(R(23)+.1,'stamp',.5);
  ev(R(24)-.3,'whoosh',.3);ev(R(24),'tape');ev(R(24)+.2,'sparkle',.4);ev(R(25),'slap');ev(R(26)-.2,'page',.6);ev(R(26),'tape');ev(R(26)+1.0,'page',.5);ev(R(28),'slap');
  outroEv(OAT,OC);CAP.forEach(c=>{if(c.t>=OAT-.05)c.y=1080});
}
