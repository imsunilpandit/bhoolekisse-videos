// Khichan cranes — mature cinematic. PALETTE: desert dawn apricot + sand + pale sky blue-grey. Signature: animated migration map (Mongolia → over Himalaya → Khichan) and thousands of cranes landing at the feeding ground.
useStyle('cine',()=>{grade(1,'rgba(240,170,90,.10)');bars(1)});const R=k=>P[k];const RAAZ=P[16],OUTRO=P[21];
KEYW=['बीस','हज़ार','मंगोलिया','हिमालय','दाना','खीचन','कुरजां','पचास','सैकड़ों','क्यों','दाने','साइबेरिया-मंगोलिया','गरमाहट,','सुरक्षा'];
const OLD=person({skin:'#8a5a3a',top:'kurta',topCol:'#f0ece4',bottom:'dhoti',botCol:'#f0ece4',crown:turban('#d8401c'),mous:'#e8e4dc',beard:'#d8d4cc'});
const WOM=person({female:1,skin:'#9a6a46',top:'blouse',topCol:'#2a6a5a',bottom:'saree',botCol:'#c8401c',border:'#e0b020',pallu:'#d8501c',hair:RH.bun('#120e0c'),bangle:'#f0ece4',bindi:1});
const LV={};
function setup(){LV.o=LIVE(OLD,(lt,t)=>{const s=(t*.9)%1;return idle({rsh:lerp(.4,1.3,ss(s<.5?s*2:2-s*2)),rel:-.4,lsh:.5,lel:-1.4},t,1,.7)});LV.w=LIVE(WOM,(lt,t)=>{const s=(t*.8+.4)%1;return idle({lsh:lerp(.3,.75,ss(s<.5?s*2:2-s*2)),lel:-.3,rsh:.5,rel:-1.4},t,2,.7)})}
var CAPY=1660;
function desert(t,o={}){skyV(['#8a9aa8','#d8b8a0','#f0c890']);glowAt(760,860,360,'rgba(255,220,160,.7)');dunes(1080,t,['#d8a868','#c89458','#b07c44']);
  for(let i=0;i<3;i++)hut(130+i*140,1120,.5,'#c8a070','#6a5030');hut(900,1110,.45,'#c8a070','#6a5030');
  if(o.pen!==false)chugga(560,1330,400,110,t)}
// birds: standing birds in/around the feeding ground, depth-sorted, perspective scale; land<1 -> part of the flock still descending
function flock(t,n,land,seed=0,o={}){const L=[];for(let i=0;i<n;i++){const a=hash(i+seed)*6.28,r=.25+.8*Math.sqrt(hash(i*3+seed));const gx=560+Math.cos(a)*400*r,gy=1330+Math.sin(a)*120*r+ (hash(i+seed*5)>.8?140:0);L.push({i,gx,gy})}
  L.sort((p,q)=>p.gy-q.gy);
  if(o.pen!==false)null;
  L.forEach(({i,gx,gy})=>{const sc=.28+(gy-1210)/400*.32;const k=hash(i+7);if(land>=1||k<land*.85){crane2(gx,gy,sc,t,i,hash(i+3)>.5?1:-1,hash(i+11)>.45?'peck':'stand')}
    else{const p=ss(cl(land*1.5-k*.7));craneFly2(lerp(gx+600*(hash(i)-.2),gx,p),lerp(260+hash(i+5)*320,gy-120,p),.45+sc*.6,t,i,hash(i)>.3?-1:1)}});
  if(o.pen!==false)chuggaFront(560,1330,400,110);
  if(o.fg){crane2(130,1790,1.0,t,1,1,'peck');crane2(960,1760,.92,t,2,-1,'stand')}}
function grain(t,hx,hy,on){if(!on)return;x.fillStyle='#f0dca0';for(let i=0;i<26;i++){const p=((t*1.1+hash(i))%1);x.fillRect(hx-10+p*60+hash(i+3)*30,hy+10+p*p*300+hash(i+5)*14,5,4)}}
function S1(lt,t){const T2=R(2);if(lt<T2){kb(lt,T2,1.15,1.0,540,1300,540,1250,()=>{desert(t,{});flock(t,34,.35+.65*ss(lt/4),0,{fg:lt>1.2})});tape(lt<R(1)?'रेगिस्तान का एक गाँव':'20,000 पक्षी!',540,250,72,cl(lt/.3))}
  else if(lt<R(4)){const l=lt-T2;skyV(['#0c1620','#1c2c38','#2a3c44']);snowPeaks(980,'#4a5866','#e8eef2',4);snowPeaks(1080,'#3a4652','#d8e2ea',9);x.fillStyle='#3a3426';x.fillRect(0,1180,W,800);
    mist(t,1000,.18);lab('हिमालय',540,1140,40,1);lab('मंगोलिया',560,430,44,1);lab('खीचन',420,1500,44,(l-.5)/.4,'#FFB547');
    const p=ss(l/2.6);x.save();x.strokeStyle='rgba(255,181,71,.9)';x.lineWidth=5;x.setLineDash([16,10]);x.beginPath();x.moveTo(600,500);x.quadraticCurveTo(780,980,440,1460);x.stroke();x.restore();
    const q=cl(p),bx=(1-q)*(1-q)*600+2*(1-q)*q*780+q*q*440,by=(1-q)*(1-q)*500+2*(1-q)*q*980+q*q*1460;for(let k=0;k<5;k++)craneFly2(bx-60*k+20,by-40*k,1.0-k*.1,t,k,-1);tape('हिमालय पार करके',540,250,66,cl(l/.3))}
  else{const l=lt-R(4);desert(t,{});flock(t,22,1,5);putLive(LV.o,l,t,230,1800,1050,1);putLive(LV.w,l,t,880,1780,980,1);{const [hx,hy]=handPos(LV.o,230,1800,1050,1);grain(t,hx,hy,1)}tape('रोज़ दाना',540,250,72,cl(l/.3))}}
function S2(lt,t){kb(lt,4,1.0,1.12,540,1300,560,1350,()=>{desert(t,{});flock(t,46,1,9,{fg:1})});tape('खीचन • राजस्थान',540,250,66,cl(lt/.3));if(lt>R(7)-R(6))lab('कुरजां (डेमोइसेल क्रेन)',540,420,44,(lt-(R(7)-R(6)))/.4)}
function S3(lt,t){const T10=R(10)-R(8);desert(t,{});
  if(lt<T10){flock(t,5,1,3);putLive(LV.o,lt,t,330,1800,1080,1);{const [hx,hy]=handPos(LV.o,330,1800,1080,1);grain(t,hx,hy,1)}lab('~1970 के दशक',540,420,44,(lt-.3)/.4)}
  else{flock(t,34,ss((lt-T10)/1.6),11);putLive(LV.o,lt,t,330,1800,1080,1);{const [hx,hy]=handPos(LV.o,330,1800,1080,1);grain(t,hx,hy,1)}lab('अगले साल: सैकड़ों',540,420,44,(lt-T10)/.4,'#FFB547')}tape('थोड़ा सा दाना…',540,250,66,cl(lt/.3))}
function S4(lt,t){kb(lt,R(16)-R(12),1.0,1.15,540,1300,540,1350,()=>{desert(t,{});flock(t,40,1,13,{fg:1})});tape('इतनी दूर, यहीं क्यों?',540,250,64,cl(lt/.3));if(lt>R(14)-R(12))lab('जवाब: एक दाने में…',540,420,46,(lt-(R(14)-R(12)))/.4)}
function S5(lt,t){const T17=R(17)-R(16),T19=R(19)-R(16);if(lt<T17){skyV(['#9aa8b6','#d8e0e8','#eef2f6']);snowPeaks(1000,'#8a98a8','#f4f8fa',6);pineForest(1180,'#2c3c3c',16,3,1.1);
    {const g=x.createLinearGradient(0,1240,0,1920);g.addColorStop(0,'#e8eef4');g.addColorStop(.45,'#aebccb');g.addColorStop(1,'#4a5a6a');x.fillStyle=g;x.fillRect(0,1240,W,700)}x.fillStyle='#b8c8d6';x.beginPath();x.ellipse(560,1450,380,90,0,0,6.28);x.fill();x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=3;for(let i=0;i<6;i++){x.beginPath();x.moveTo(300+i*90,1420+i*8);x.lineTo(380+i*90,1470-i*4);x.stroke()}
    snowFall(t,160,.9);for(let i=0;i<7;i++)craneFly2(120+i*130+lt*70,520+((i*53)%160),.8,t,i,1);tape('साइबेरिया-मंगोलिया जम जाता है',540,250,54,cl(lt/.3))}
  else{desert(t,{});glowAt(760,860,420,'rgba(255,220,160,.35)');flock(t,38,1,17);putLive(LV.o,lt,t,220,1800,1040,1);putLive(LV.w,lt,t,880,1780,970,1);
    if(lt<T19){lab('गरमाहट',260,560,40,(lt-T17)/.4,'#FFB547');lab('तालाब',540,520,40,(lt-T17-.4)/.4,'#bfe6ea');lab('रोज़ का खाना',820,560,40,(lt-T17-.8)/.4)}else lab('जहाँ सुरक्षा, वहीं लौटते हैं',540,420,44,(lt-T19)/.4,'#FFE2B0');tape('यहाँ क्या मिलता है?',540,250,64,cl(lt/.3))}}
function OUT(lt,t){outroCine(lt,t,l=>{desert(t,{});flock(t,40,1,21,{fg:1})},{t1:'देखा है?',cmt:'कुरजां',c:.7,s:2.6})}
const SCN=[{at:0,f:S1},{at:R(6),f:S2,tr:'dip',d:.6},{at:R(8),f:S3,tr:'dip',d:.6},{at:R(12),f:S4,tr:'fade',d:.5},{at:R(16),f:S5,tr:'dip',d:.6},{at:R(21),f:OUT,tr:'fade',d:.5}];
function events(){ev(0,'wind',.5);ev(0,'drone',.4);ev(R(1),'hit',.6);ev(R(2)-.3,'whoosh',.5);ev(R(2),'wind',.5);ev(R(4)-.2,'whoosh',.4);ev(R(6)-.3,'whoosh',.4);ev(R(6),'bell',.4);ev(R(8)-.3,'whoosh',.4);ev(R(10),'hit',.45);ev(R(12),'wind',.3);ev(R(14),'riser',.7);ev(R(15),'hit',.55);ev(R(16)-.3,'whoosh',.4);ev(R(16),'wind',.6);ev(R(17),'hit',.4);outroCineEv(R(21),{c:.7,s:2.6})}
