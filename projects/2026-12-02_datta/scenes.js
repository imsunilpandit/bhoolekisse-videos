// Dattatreya janma katha (Datta Jayanti 23 Dec 2026) — recipe "pastel cradle lullaby + paithani border": pastel sunrise
// ashram, magenta-gold paithani borders drawn in code, three swinging cradles, water-sprinkle sparkle morph (sadhu ->
// baby), pop-up papercraft ashram build, lotus-bloom + page-turn transitions, audumbar-tree outro.
// Characters: Mata Anasuya, Rishi Atri, Brahma (3 visible faces), Vishnu, Shiva, three sadhu forms, three babies,
// Saraswati, Lakshmi, Parvati, Bhagwan Dattatreya (3 heads) with cow + 4 dogs. Respectful; "कठिन शर्त" only.
const ASSETS=[];SETN='ash';
const RAAZ=P[21],OUTRO=P[34];const R=k=>P[k];
KEYW=['ब्रह्मा,','विष्णु','महेश','बच्चे','चमत्कार','माँ','जल','सरस्वती,','लक्ष्मी','पार्वती','अनसूया','अत्रि','क्यों','परीक्षा','सब्सक्राइब','साधु','पतिव्रत','शर्त','मंत्र','नन्हे','वरदान','तीन','मुख','दत्तात्रेय!','दत्त','जयंती'];
WAVECOLS=['#b0306a','#e05a8a','#f6b8c8','#fde8ef'];
let IMG={};const GB=1340,MAG='#b0306a',GOLD='#e0b23a';
function veil(col,trim){return g=>{paper(g,gg=>{gg.beginPath();gg.moveTo(110,190);gg.quadraticCurveTo(100,60,210,70);gg.quadraticCurveTo(320,60,310,190);gg.lineTo(330,470);gg.lineTo(90,470);gg.closePath()},col,{rim:5,inner:g2=>{g2.fillStyle=trim;g2.fillRect(80,450,260,20)}})}}
function goddess(o){return person(Object.assign({crown:'mukut',hair:'#1d1a24',eyes:'happy',armL:'up',armR:'up',necklace:'flower',back:veil(o.veil,o.trim||GOLD)},o))}
function sadhu(col,o={}){return person(Object.assign({skin:'#c68a5e',top:col,dhoti:col,sash:'#f2c14e',beard:'#e8e4dc',crown:'hair',hair:'#e8e4dc',necklace:'rudraksha',tilak:'tripundra',eyes:'open',armL:'down',armR:'up',anklet:false,earrings:false,
  itemR:(g,x,y)=>paper(g,gg=>{gg.beginPath();gg.rect(x-5,y-30,10,360)},'#8a6a4a',{rim:2})},o))}
function babyArt(skin,o={}){return person(Object.assign({skin,top:skin,dhoti:'#f7f1e3',sash:GOLD,crown:'hair',hair:'#1d1a24',eyes:'happy',armL:'up',armR:'up',anklet:true,earrings:false,necklace:false},o))}
function cowArt(){const [c,g]=mk(420,320);const col='#f4efe6';
  [[90],[130],[260],[300]].forEach(([lx])=>paper(g,gg=>{gg.beginPath();rrG(gg,lx,190,30,120,12)},col,{rim:4}));
  paper(g,gg=>{gg.beginPath();gg.ellipse(200,180,140,66,0,0,6.28)},col,{rim:6,inner:g2=>{g2.fillStyle='#c98d5a';g2.beginPath();g2.ellipse(150,170,40,26,0,0,6.28);g2.fill()}});
  paper(g,gg=>{gg.beginPath();gg.ellipse(345,150,46,56,.2,0,6.28)},col,{rim:5});
  paper(g,gg=>{gg.beginPath();gg.moveTo(330,104);gg.quadraticCurveTo(312,74,322,56);gg.lineTo(332,60);gg.quadraticCurveTo(326,80,344,100);gg.closePath();gg.moveTo(362,104);gg.quadraticCurveTo(380,74,370,56);gg.lineTo(360,60);gg.quadraticCurveTo(366,80,350,100);gg.closePath()},'#d9b45a',{rim:3});
  g.fillStyle='#14223a';g.beginPath();g.arc(360,140,6,0,6.28);g.fill();g.fillStyle=MAG;g.fillRect(310,170,70,12);g.fillStyle=GOLD;g.beginPath();g.arc(345,188,9,0,6.28);g.fill();return c}
function makeArt(){
  {const [c,g]=mk(1080,1920);const sk=g.createLinearGradient(0,0,0,1200);sk.addColorStop(0,'#f9c8d8');sk.addColorStop(.6,'#fde3c8');sk.addColorStop(1,'#fff3e0');g.fillStyle=sk;g.fillRect(0,0,1080,1920);
    paper(g,gg=>{gg.beginPath();gg.arc(780,560,100,0,6.28)},'#ffd98a',{rim:8,rimCol:'#fff6e6'});
    for(let i=0;i<5;i++)paper(g,gg=>{const cx=hash(i*3)*1080,cy=180+hash(i+5)*360;gg.beginPath();gg.ellipse(cx,cy,150,32,0,0,6.28)},'#fff',{rim:3});
    paper(g,gg=>{gg.beginPath();gg.moveTo(0,1920);for(let i=0;i<=20;i++)gg.lineTo(i*54,1120+Math.sin(i*.5)*40);gg.lineTo(1080,1920);gg.closePath()},'#b9d98a',{rim:5});
    paper(g,gg=>{gg.beginPath();gg.moveTo(0,1920);for(let i=0;i<=20;i++)gg.lineTo(i*54,1230+Math.sin(i*.7+2)*24);gg.lineTo(1080,1920);gg.closePath()},'#9cc870',{rim:5});
    speck(g,1200,['#7aa850','#d8ecb0'],0,1150,1080,770,2,.5,4);fibre(g,1080,1920,700,.05);IMG.bg=c}
  {const [c,g]=mk(640,520);// hut
    paper(g,gg=>{gg.beginPath();gg.rect(100,250,440,260)},'#e8c89a',{rim:6,inner:g2=>{g2.strokeStyle='rgba(120,80,40,.3)';g2.lineWidth=4;for(let i=0;i<10;i++){g2.beginPath();g2.moveTo(100+i*44,250);g2.lineTo(100+i*44,510);g2.stroke()}}});
    paper(g,gg=>{gg.beginPath();gg.moveTo(270,510);gg.lineTo(270,350);gg.quadraticCurveTo(320,310,370,350);gg.lineTo(370,510);gg.closePath()},'#5a3a22',{rim:4});
    paper(g,gg=>{gg.beginPath();gg.moveTo(40,270);gg.quadraticCurveTo(320,40,600,270);gg.closePath()},'#c9a24a',{rim:6,inner:g2=>{g2.strokeStyle='rgba(90,60,20,.35)';g2.lineWidth=3;for(let i=0;i<30;i++){g2.beginPath();g2.moveTo(40+i*19,270);g2.lineTo(320+(i-15)*6,100);g2.stroke()}}});
    IMG.hut=c}
  IMG.tree=treeArt({w:520,h:860,bark:'#7a5a3e'});
  IMG.brahma=person({skin:'#e8b47a',top:'#f2c14e',dhoti:'#d6402e',sash:GOLD,crown:'mukut',heads:'brahma',beard:'#f4f1ea',eyes:'open',armL:'up',armR:'up',necklace:'flower',itemL:(g,x,y)=>lotus(g,x,y,1)});
  IMG.vishnu=person({skin:'#5f8fd0',top:'#f2c14e',dhoti:'#f2c14e',sash:'#d6402e',crown:'mukut',eyes:'happy',armL:'up',armR:'up',necklace:'flower',tilak:'U',
    itemR:(g,x,y)=>{paper(g,gg=>{gg.beginPath();gg.arc(x,y-30,34,0,6.28)},GOLD,{rim:3,inner:g2=>{g2.strokeStyle='#a87a1a';g2.lineWidth=4;for(let i=0;i<8;i++){const a=i/8*6.28;g2.beginPath();g2.moveTo(x,y-30);g2.lineTo(x+Math.cos(a)*30,y-30+Math.sin(a)*30);g2.stroke()}}})},itemL:(g,x,y)=>lotus(g,x,y,1)});
  IMG.shiva=person({skin:'#a8c4d8',top:'#a8c4d8',skinCape:'#e0b46a',dhoti:'#e0b46a',sash:'#5a3a22',crown:'jata',moon:true,snake:true,necklace:'rudraksha',tilak:'tripundra',thirdEye:true,eyes:'happy',armL:'down',armR:'up',
    itemR:(g,x,y)=>trident(g,x,y,.9)});
  IMG.anasuya=goddess({skin:'#c68a5e',top:'#c0392b',dhoti:'#f2a03d',sash:GOLD,crown:'hair',veil:'#e05a8a',armL:'down',armR:'up',tilak:false,
    itemR:(g,x,y)=>{paper(g,gg=>{gg.beginPath();gg.ellipse(x,y+10,30,26,0,0,6.28)},'#c98d3a',{rim:3});paper(g,gg=>{gg.beginPath();gg.moveTo(x+20,y);gg.quadraticCurveTo(x+50,y-20,x+56,y-40);gg.lineTo(x+48,y-42);gg.quadraticCurveTo(x+40,y-20,x+16,y-8);gg.closePath()},'#c98d3a',{rim:2})}});
  IMG.atri=sadhu('#f7f1e3',{crown:'jata',hair:'#e8e4dc',eyes:'happy',sash:'#e8742a'});
  IMG.saras=goddess({skin:'#e8c4a0',top:'#fbfbfb',dhoti:'#fbfbfb',sash:GOLD,veil:'#f4f1ea',itemL:(g,x,y)=>lotus(g,x,y,1)});
  IMG.laks=goddess({skin:'#e8b47a',top:'#d6402e',dhoti:'#d6402e',sash:GOLD,veil:'#e05a8a',itemL:(g,x,y)=>lotus(g,x,y,1.1)});
  IMG.parv=goddess({skin:'#e0a878',top:'#2f8f4a',dhoti:'#d6402e',sash:GOLD,veil:'#2f8f4a'});
  IMG.s1=sadhu('#e8742a');IMG.s2=sadhu('#d9a03a',{crown:'hair',hair:'#d8d4cc'});IMG.s3=sadhu('#c0602a',{crown:'jata',hair:'#d8d4cc'});
  IMG.b1=babyArt('#e8b47a');IMG.b2=babyArt('#5f8fd0',{tilak:'U'});IMG.b3=babyArt('#a8c4d8',{tilak:'tripundra'});
  IMG.datta=person({skin:'#e8b47a',top:'#e8742a',dhoti:'#e8742a',sash:GOLD,crown:'jata',hair:'#2a2230',heads:'brahma',beard:false,necklace:'rudraksha',tilak:'tripundra',eyes:'happy',armL:'up',armR:'up',
    itemR:(g,x,y)=>trident(g,x,y,.85),itemL:(g,x,y)=>{paper(g,gg=>{gg.beginPath();gg.arc(x,y-30,30,0,6.28)},GOLD,{rim:3})}});
  IMG.cow=cowArt();IMG.dog=dogArt('#6a5a4a');IMG.dog2=dogArt('#d9c8a8');
}
function setup(){makeArt();D3.addSet('ash',{bg:IMG.bg,floorY:1500,groundBy:GB,layers:[
  {k:'tree',img:IMG.tree,mode:'card',w:420,x:880,by:GB,z:-1.6,anim:'pop',t0:.2},
  {k:'hut',img:IMG.hut,mode:'band',bands:4,w:560,x:470,by:GB,z:-1.0,cols:6,t0:.35,step:.22},
  {k:'atri',img:IMG.atri,mode:'card',w:250,x:260,by:GB,z:.6,anim:'pop',t0:1.1},
  {k:'anasuya',img:IMG.anasuya,mode:'card',w:250,x:700,by:GB,z:.9,anim:'pop',t0:1.3}]});}
// ---------- helpers ----------
function fig(im,cx,feet,w,l,o={}){if(l<=0)return;const p=back(l/.35),h=w*im.height/im.width;x.save();x.translate(cx,feet+(o.bob?Math.sin((o.t||0)*o.bob)*5:0));x.scale(p*(o.flip?-1:1),p);x.globalAlpha=cl(l/.1)*(o.a??1);
  x.fillStyle='rgba(90,60,40,.22)';x.beginPath();x.ellipse(0,0,w*.42,w*.07,0,0,6.28);x.fill();x.shadowColor='rgba(60,30,20,.25)';x.shadowBlur=14;x.shadowOffsetY=8;x.drawImage(im,-w/2,-h,w,h);x.restore()}
function slam(txt,cx,cy,size,l,col='#fff',rot=-.03,sh='#6a1a40'){if(l<=0)return;const s=l<.16?1.9-.9*(l/.16):1+.07*Math.sin(cl((l-.16)/.25)*3.14)*(1-cl((l-.16)/.25));
  x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.globalAlpha=cl(l/.06);x.font=F(800,size);x.textAlign='center';x.textBaseline='middle';x.fillStyle=sh;x.fillText(txt,9,9);x.lineJoin='round';x.strokeStyle=sh;x.lineWidth=size*.16;x.strokeText(txt,0,0);x.fillStyle=col;x.fillText(txt,0,0);x.restore()}
function paithani(a=1){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle=MAG;x.fillRect(0,0,W,30);x.fillRect(0,H-30,W,30);x.fillRect(0,0,26,H);x.fillRect(W-26,0,26,H);x.fillStyle=GOLD;
  for(let i=0;i<W;i+=36){x.beginPath();x.moveTo(i,30);x.lineTo(i+18,48);x.lineTo(i+36,30);x.fill();x.beginPath();x.moveTo(i,H-30);x.lineTo(i+18,H-48);x.lineTo(i+36,H-30);x.fill()}
  for(let j=48;j<H-48;j+=36){x.beginPath();x.moveTo(26,j);x.lineTo(42,j+18);x.lineTo(26,j+36);x.fill();x.beginPath();x.moveTo(W-26,j);x.lineTo(W-42,j+18);x.lineTo(W-26,j+36);x.fill()}x.restore()}
function pastel(){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f9c8d8');g.addColorStop(.6,'#fde3c8');g.addColorStop(1,'#fff3e0');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#b9d98a';x.fillRect(0,1340,W,H-1340);x.fillStyle='#9cc870';x.fillRect(0,1440,W,H-1440)}
function cradle(cx,by,s,t,baby,ph=0,l=1){if(l<=0)return;const sw=Math.sin(t*2.2+ph)*.12,p=back(l/.35);x.save();x.translate(cx,by);x.scale(p*s,p*s);x.fillStyle='rgba(90,60,40,.22)';x.beginPath();x.ellipse(0,0,150,20,0,0,6.28);x.fill();
  x.strokeStyle='#8a5a2b';x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(-140,0);x.lineTo(-110,-330);x.moveTo(140,0);x.lineTo(110,-330);x.moveTo(-120,-330);x.lineTo(120,-330);x.stroke();
  x.translate(0,-330);x.rotate(sw);x.strokeStyle='#c9a24a';x.lineWidth=5;x.beginPath();x.moveTo(-60,0);x.lineTo(-90,200);x.moveTo(60,0);x.lineTo(90,200);x.stroke();
  if(baby)x.drawImage(baby,-70,100,140,213);
  x.fillStyle='#f6b8c8';x.strokeStyle='#fbf4e4';x.lineWidth=6;x.beginPath();x.moveTo(-120,180);x.quadraticCurveTo(0,300,120,180);x.lineTo(110,210);x.quadraticCurveTo(0,320,-110,210);x.closePath();x.fill();x.stroke();
  x.fillStyle=MAG;x.fillRect(-120,176,240,12);x.restore()}
function drops(cx,cy,l,n=10){if(l<=0)return;x.save();for(let i=0;i<n;i++){const a=-2.6+hash(i)*2.2,v=200+hash(i+3)*260,tt=cl(l)*1.0;const px=cx+Math.cos(a)*v*tt,py=cy+Math.sin(a)*v*tt+300*tt*tt;x.globalAlpha=1-cl((l-1)/.4);x.fillStyle='#7fc8f0';x.beginPath();x.moveTo(px,py-14);x.quadraticCurveTo(px+10,py,px,py+8);x.quadraticCurveTo(px-10,py,px,py-14);x.fill()}x.restore()}
function lotusT(A,B,p){A();const r=eio(p)*1700;x.save();x.beginPath();for(let i=0;i<=80;i++){const a=i/80*6.283,rr2=r*(.82+.18*Math.cos(a*8));x.lineTo(540+Math.cos(a)*rr2,900+Math.sin(a)*rr2)}x.closePath();x.clip();B();x.restore()}
const TR0=TR;TR=function(k,A,B,p,t){if(k==='lotus')return lotusT(A,B,p);return TR0(k,A,B,p,t)};
// ---------- scenes ----------
function S1(lt,t){pastel();paithani();cradle(200,1360,1.05,t,IMG.b1,0,1);cradle(540,1330,1.2,t,IMG.b2,1.4,1);cradle(880,1360,1.05,t,IMG.b3,2.8,1);sparkles(540,1000,420,t,10);
  tape('त्रिदेव... बच्चे बन गए! 👶',490,250,64,cl(lt/.25+.6),{seed:3});
  chip('ब्रह्मा',200,1555,40,(lt-R(0)+.3)/.3,'#f2c14e','#111',0);chip('विष्णु',540,1555,40,(lt-R(1)+.1)/.3,'#5f8fd0','#fff',0);chip('महेश',880,1555,40,(lt-R(1)-.5)/.3,'#a8c4d8','#111',0)}
function S2(lt,t){const T=k=>R(k)-R(4);pastel();fig(IMG.anasuya,400,1360,480,lt+.3,{});drops(600,690,(lt-T(6)+.2)/1.0,14);if(lt>T(6))sparkles(700,1000,260,t,10);
  tape('और ये चमत्कार... 🙏',480,250,64,cl(lt/.25),{seed:5});
  if(lt>T(5)-.1)chip('एक माँ ने',780,560,52,(lt-T(5)+.1)/.3,MAG,'#fff',.03);if(lt>T(6)-.1)chip('💧 जल की कुछ बूँदें',760,680,46,(lt-T(6)+.1)/.3,'#7fc8f0','#111',-.03)}
function S3(lt,t){const T=k=>R(k)-R(7);pastel();paithani(.6);[[IMG.saras,200,0],[IMG.laks,540,T(8)],[IMG.parv,880,T(8)+.6]].forEach(([im,px,a])=>fig(im,px,1360,340,lt-a+.2,{}));
  tape('फिर पहुँचीं तीनों देवियाँ!',480,250,62,cl(lt/.25),{seed:7});
  chip('सरस्वती',200,1555,40,(lt+.1)/.3,'#fff','#111',0);chip('लक्ष्मी',540,1555,40,(lt-T(8)+.1)/.3,'#d6402e','#fff',0);chip('पार्वती',880,1555,40,(lt-T(8)-.5)/.3,'#2f8f4a','#fff',0);
  if(lt>T(9)-.1)chip('"हमारे पति लौटाइए 🙏"',480,560,48,(lt-T(9)+.1)/.3,'#fff',MAG,-.02)}
function S4(lt,t){SETN='ash';const T=k=>R(k)-R(10);const bl=lt*1.3,k=eio(lt/3.8);d3f(bl,t,{el:.08-.03*k,dist:.98-.14*k,az:.12-.15*k,ly:.5},{});paithani(cl(lt/.5));
  if(lt>T(12)-.1)tape('माता अनसूया',480,250,84,cl((lt-T(12)+.1)/.3),{seed:11,fill:'#f6b8c8'});
  if(lt>T(11)-.1)chip('ऋषि अत्रि की पत्नी',480,430,48,(lt-T(11)+.1)/.3,'#fff','#111',.03)}
function S5(lt,t){const T=k=>R(k)-R(13);dots('#e05a8a','#fff4f7');
  card(lt,(x0,y0,w,h)=>{const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#f9c8d8');g.addColorStop(1,'#b9d98a');x.fillStyle=g;x.fillRect(x0,y0,w,h);cradle(x0+w/2,y0+h-60,1.05,t,IMG.b2,0,1);cradle(x0+110,y0+h-30,.6,t,IMG.b1,1,1);cradle(x0+w-110,y0+h-30,.6,t,IMG.b3,2,1)},330,880,54,560);
  tape('त्रिदेव बच्चे क्यों बने? 🤔',480,215,62,cl(lt/.3),{seed:21});qmarks(lt,[[720,470,.2],[960,560,-.25],[975,800,.1]]);
  fig(IMG.anasuya,850,1250,210,lt-T(14),{bob:2,t});
  if(lt>T(15)-.1)chip('जवाब: एक परीक्षा 📜',480,1290,44,(lt-T(15)+.1)/.3,'#FFD43B','#111',-.02);
  const a=T(17)-.3,b=T(21)+.1;if(lt>a&&lt<b){x.save();x.globalAlpha=cl((b-lt)/.2);subCTA(lt-a,470,1180);x.restore()}
  if(lt>T(17)-.1&&lt<T(19))tape('ये कथा पता है? ✍️',700,1060,44,cl((lt-T(17)+.1)/.3),{fill:'#fff',seed:23,rot:.03})}
function ashramBg(){pastel();x.drawImage(IMG.hut,260,788,680,552);paithani(.6)}
function S6(lt,t){const T=k=>R(k)-R(21);ashramBg();[[IMG.s1,150,.0],[IMG.s2,350,.25],[IMG.s3,550,.5]].forEach(([im,px,d])=>fig(im,px,1400,290,lt-d,{bob:3,t}));fig(IMG.anasuya,870,1400,330,lt-.2,{});
  tape('कहते हैं...',300,250,64,cl(lt/.25),{seed:31,fill:'#fff'});
  if(lt>T(22)-.1)chip('त्रिदेव — साधु बनकर',560,420,48,(lt-T(22)+.1)/.3,'#e8742a','#fff',.03);
  if(lt>T(23)-.1)chip('परीक्षा: पतिव्रत',560,540,46,(lt-T(23)+.1)/.3,'#fff',MAG,-.03);
  if(lt>T(25)-.1){const p=back((lt-T(25)+.1)/.35);x.save();x.translate(480,700);x.scale(p,p);x.rotate(-.04);x.fillStyle='#f6e7c4';x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=14;rr(-260,-70,520,140,20);x.fill();x.shadowColor='transparent';x.fillStyle='#c9a24a';x.fillRect(-280,-80,30,160);x.fillRect(250,-80,30,160);
    x.fillStyle='#6a1a40';x.font=F(800,46);x.textAlign='center';x.textBaseline='middle';x.fillText('📜 भिक्षा + कठिन शर्त',0,4);x.restore()}}
function S7(lt,t){const T=k=>R(k)-R(26);ashramBg();const m=cl((lt-T(28)+.4)/.6);fig(IMG.anasuya,870,1400,330,1,{});drops(800,930,(lt-.6)/1.0,16);
  [[IMG.s1,IMG.b1,150],[IMG.s2,IMG.b2,350],[IMG.s3,IMG.b3,550]].forEach(([s,b,px],i)=>{if(m<1)fig(s,px,1400,290,1,{a:1-m});if(m>0)cradle(px,1420,.8,t,b,i,m*1.5);if(m>0&&m<1)sparkles(px,1180,160,t,8)});
  tape('मंत्र + जल 💧',300,250,64,cl(lt/.25),{seed:41,fill:'#fff'});
  if(lt>T(28)-.1)slam('नन्हे बच्चे! 👶',540,560,96,lt-T(28)+.1,'#fff')}
function S8(lt,t){const T=k=>R(k)-R(29);pastel();paithani();const ret=lt>T(30)-.2,dat=lt>T(31)+.2;
  if(!dat){[[IMG.saras,140],[IMG.laks,330],[IMG.parv,520]].forEach(([im,px])=>fig(im,px,1390,260,1,{}));
    if(!ret)[IMG.b1,IMG.b2,IMG.b3].forEach((b,i)=>cradle(700+i*135,1410,.6,t,b,i,1));
    else[[IMG.brahma,700],[IMG.vishnu,850],[IMG.shiva,995]].forEach(([im,px],i)=>fig(im,px,1390,240,lt-T(30)+.2-i*.12,{}));
    if(ret)chip('त्रिदेव लौटे ✓',540,560,52,(lt-T(30)+.2)/.3,'#fff',MAG,.02)}
  else{const l=lt-T(31)-.2;glowC(540,1000,520,cl(l/.5));fig(IMG.cow,800,1370,380,l-.3,{});fig(IMG.datta,470,1390,430,l,{});[[200,IMG.dog],[300,IMG.dog2],[690,IMG.dog2],[920,IMG.dog]].forEach(([px,im],i)=>fig(im,px,1440,180,l-.5-i*.1,{flip:px>540}));
    if(lt>T(33)-.1)slam('भगवान दत्तात्रेय',540,560,86,lt-T(33)+.1,'#ffd98a');
    if(lt>T(32)-.1)chip('3 मुख = ब्रह्मा • विष्णु • महेश',540,420,42,(lt-T(32)+.1)/.3,'#fff','#111',-.02)}
  tape(dat?'वरदान 🙏':'देवियों के माँगने पर...',480,250,60,cl(lt/.25),{seed:51})}
function glowC(cx,cy,r,a){if(a<=0)return;x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(cx,cy,10,cx,cy,r);g.addColorStop(0,`rgba(255,220,140,${.8*a})`);g.addColorStop(1,'rgba(255,220,140,0)');x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2);x.restore()}
const OAT=P[34]-.1,OC={c:P[37]-OAT,n:P[38]-OAT,s:P[40]-OAT-.6,e:P[36]-OAT,cmt:'जय गुरुदेव दत्त 🙏',t1:'त्रिदेव का बाल रूप सुना था?',f1:'#f6b8c8',t2:'ये कथा अपनों को सुनाइए 💬',f2:'#ffd98a',ch:''};
function S9(lt,t){SETN='ash';outroCTA(lt,t,f=>{d3f(99,t,{el:.06,dist:.9,az:-.06+.05*Math.sin(lt*.3),ly:.5},{over:{atri:{hide:1},anasuya:{hide:1}},fold:f});paithani();
    glowC(600,1600,380,.6);chip('23 दिसंबर — दत्त जयंती 🙏',470,1000,46,(lt-OC.e)/.3,'#FFD43B','#6a1a40',-.02);fig(IMG.datta,640,1770,240,lt-.2,{});fig(IMG.cow,880,1770,240,lt-.35,{});fig(IMG.dog,420,1780,120,lt-.45,{})},OC)}
const SCN=[{at:0,f:S1},{at:P[4]-.1,f:S2,tr:'lotus',d:.5},{at:P[7]-.1,f:S3,tr:'page',d:.45},{at:P[10]-.1,f:S4,tr:'lotus',d:.5},{at:P[13]-.1,f:S5,tr:'slide',d:.45},
  {at:P[21]-.1,f:S6,tr:'page',d:.45},{at:P[26]-.1,f:S7,tr:'flash',d:.35},{at:P[29]-.1,f:S8,tr:'lotus',d:.5},{at:P[34]-.1,f:S9,tr:'page',d:.5}];
function events(){
  ev(.02,'boom',.25);ev(.05,'tape');ev(.2,'sparkle',.4);ev(R(0),'pop');ev(R(1),'pop');ev(R(1)+.6,'pop');ev(R(3),'stamp',.5);
  ev(R(4)-.4,'whoosh',.4);ev(R(4),'tape');ev(R(5),'slap');ev(R(6)-.1,'splash',.4);ev(R(6)+.1,'sparkle',.6);ev(R(6),'slap');
  ev(R(7)-.3,'page');ev(R(7),'tape');ev(R(7)+.1,'pop');ev(R(8),'pop');ev(R(8)+.6,'pop');ev(R(9),'slap');ev(R(9),'shankh',.3);
  ev(R(10)-.4,'whoosh',.4);buildEv('ash',R(10)-.1,1/1.3);ev(R(11),'slap');ev(R(12),'tape');
  ev(R(13)-.4,'whoosh',.4);ev(R(13),'tape');[.4,.6,.8].forEach(d=>ev(R(13)+d,'pop'));ev(R(14),'pop');ev(R(15),'slap');ev(R(17)-.3,'pop');ev(R(17)+.2,'click');ev(R(20),'bell',.6);
  ev(R(21)-.3,'page');ev(R(21),'tape');for(let i=0;i<3;i++)ev(R(21)+i*.25,'pop',.4);ev(R(22),'slap');ev(R(23),'slap');ev(R(25),'stamp',.5);
  ev(R(26)-.2,'shankh',.35);ev(R(26),'tape');ev(R(26)+.6,'splash',.4);ev(R(28)-.4,'sparkle',.7);ev(R(28),'stamp',.6);
  ev(R(29)-.3,'page');ev(R(29),'tape');ev(R(30)-.2,'pop');ev(R(30),'pop');ev(R(30)+.2,'slap');ev(R(31)+.2,'swell',.6);ev(R(31)+.3,'sparkle',.6);ev(R(32),'slap');ev(R(33),'stamp',.6);
  outroEv(OAT,OC);ev(P[36],'slap');
}
