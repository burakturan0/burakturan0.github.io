// ORIGEN — modül: cizim (tools/split_modules.js ile index.html ana betiğinden bölündü; yükleme sırası: cekirdek → ekonomi → rakipler → diplomasi → savas → cizim → arayuz)


// ---- çizim ----
let X0=-3900,Y0=-1500,X1=5600,Y1=3100,WW=X1-X0,WH=Y1-Y0;const TS=.45,HOME={x:750,y:790},RPOS=[[-2500,-100],[3000,-600],[4000,1900],[850,-900],[-2650,850],[-2100,2000],[0,2250],[2600,650],[2300,2150],[4800,350]].map(([x,y])=>({x,y})),VIEW={x:750,y:725};
const cy=x=>1145+Math.sin(x/130)*14; // çayın orta çizgisi
const riverX=y=>1450+Math.sin(y/260)*90;
function creek(w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();for(let x=X0-40;x<=1440;x+=20)x<X0?g.moveTo(x,cy(x)):g.lineTo(x,cy(x));g.stroke();}
// ---- yol ağı: her köyün ana yolu doğrudan Büyük Çarşı'ya gider (oyuncunun köyü de); hiçbir yol başka bir köyün içinden geçmez ----
let CCK='',CCV=null;const mkPt=()=>{let c=GEOV===3?c3Kur().cars:S&&S.cpos;if(!c){const k=HOME.x+','+HOME.y+'|'+RPOS.map(r=>r.x+','+r.y).join(';')+'|'+MAPK+X0;if(k!==CCK){CCK=k;CCV=calcCenter();}c=CCV;}return{x:c[0],y:c[1]+60};};
const bez=(s,t)=>{if(s.P)return c3Bez(s,t);const u=1-t;return{x:u*u*s.a.x+2*u*t*s.c.x+t*t*s.b.x,y:u*u*s.a.y+2*u*t*s.c.y+t*t*s.b.y};};
const SPK=new Map();
function spoke(P){const C=mkPt(),key=Math.round(P.x)+','+Math.round(P.y)+'>'+Math.round(C.x)+','+Math.round(C.y)+'|'+RPOS.length+'|'+GEOK;let s=SPK.get(key);if(s)return s;if(GEOV===3){s=c3Yol(P,C);if(s){SPK.set(key,s);if(SPK.size>400)SPK.clear();return s;}}
 const dx=C.x-P.x,dy=C.y-P.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,others=[HOME,...RPOS].filter(q=>Math.hypot(q.x-P.x,q.y-P.y)>50);let best=null,bc=1e18;
 for(const b of[0,250,-250,500,-500,800,-800,1200,-1200]){const cand={a:{x:P.x,y:P.y},b:C,c:{x:(P.x+C.x)/2+nx*b,y:(P.y+C.y)/2+ny*b}};let cost=Math.abs(b)*.3,wet=false;
  for(let i=1;i<40;i++){const q=bez(cand,i/40);for(const o of others){const dd=Math.hypot(q.x-o.x,q.y-o.y);if(dd<(o===HOME?750:380))cost+=1e6;else if(o===HOME&&dd<1350)cost+=3e4;}if(geoNear(q.x,q.y,70))cost+=4e5;if(SEA()&&!land(q.x,q.y))cost+=4e5;const w=wetAt(q.x,q.y)&&!inLake(q.x,q.y);if(w&&!wet)cost+=1500;wet=w;}
  if(cost<bc){bc=cost;best=cand;}}
 SPK.set(key,best);if(SPK.size>400)SPK.clear();return best;}
const spokeLen=s=>{if(s.L)return s.L;let L=0,p=s.a;for(let i=1;i<=20;i++){const q=bez(s,i/20);L+=Math.hypot(q.x-p.x,q.y-p.y);p=q;}return L;};
// köyden komşuya giden yol: köy → çarşı → komşu (t=0 köy, t=1 komşu)
const roadAt=(r,t)=>{const A=spoke(HOME),Bs=spoke(r),la=spokeLen(A),lb=spokeLen(Bs),k=la/(la+lb||1);return t<=k?bez(A,k?t/k:0):bez(Bs,1-(t-k)/(1-k||1));};
// yolların suyu geçtiği yerlere köprü
// köyler arası yollar köy girişinde başlar ve biter; meydanlardan geçmez
const roadRange=r=>{let t0=0,t1=1;for(let i=0;i<=200;i++){const p=roadAt(r,i/200);if(Math.hypot(p.x-HOME.x,p.y-HOME.y)>520){t0=i/200;break;}}for(let i=200;i>=0;i--){const p=roadAt(r,i/200);if(Math.hypot(p.x-r.x,p.y-r.y)>240){t1=i/200;break;}}return[t0,t1];};
const RPOS_DEF=RPOS.map(r=>[r.x,r.y]);
const BRIDGES=[];
// köyler arası yolun suya değdiği her parça köprüdür: yol çayı yatık geçse ya da kıyısına sarksa da bütün açıklığı kaplar
function calcBridges(){BRIDGES.length=0;const wR=q=>Math.abs(q.x-riverX(q.y))<50,wC=q=>q.x<1440&&Math.abs(q.y-cy(q.x))<37;if(GEOV===3){c3Kopru();return;}
 for(const r of RPOS){const[t0,t1]=roadRange(r),i0=Math.ceil(t0*400),i1=Math.floor(t1*400);let a=-1,c=false;
  for(let i=i0;i<=i1+1;i++){const p=i<=i1?roadAt(r,i/400):null,w=p&&(wR(p)||wC(p));if(w&&a<0){a=i;c=!wR(p);}if(w&&wR(p))c=false;
   if(!w&&a>=0){const A=roadAt(r,Math.max(t0,(a-2)/400)),Bp=roadAt(r,Math.min(t1,(i+1)/400)),L=Math.hypot(Bp.x-A.x,Bp.y-A.y);BRIDGES.push({x:(A.x+Bp.x)/2,y:(A.y+Bp.y)/2,a:Math.atan2(Bp.y-A.y,Bp.x-A.x),L:Math.max(c?120:170,L+24),c});a=-1;}}}
 const u=[];for(const b of BRIDGES)if(!u.some(o=>Math.hypot(o.x-b.x,o.y-b.y)<80))u.push(b);BRIDGES.splice(0,BRIDGES.length,...u);}
const nearBridge=x=>BRIDGES.some(b=>b.c&&Math.abs(x-b.x)<b.L/2+20);
// ---- su: nehir, çay ve dünya haritasında deniz. Köylüler, binek araçlar ve askerler suya girmez; köprüden geçer ----
const riverOn=(x,y)=>!WORLD||!SEA()||x>X0+4000&&x<X0+13000&&y>-2200&&y<3800;
const wetAt=(x,y)=>GEOV===3?c3Su(x,y):riverOn(x,y)&&Math.abs(x-riverX(y))<47||x<1440&&Math.abs(y-cy(x))<34||SEA()&&landV(x,y)<=0||!!inLake(x,y);
// köprü: köyler arası yolların köprüleri ve oyuncunun suyun üstünden geçirdiği yollar (yol suyu geçince köprü çizilir)
function bridged(x,y){if(SEA()&&landV(x,y)<=0)return false;for(const b of BRIDGES){const dx=x-b.x,dy=y-b.y,ca=Math.cos(b.a),sa=Math.sin(b.a);if(Math.abs(dx*ca+dy*sa)<b.L/2+8&&Math.abs(-dx*sa+dy*ca)<30)return true;}for(const r of S.roads)if(segDist(x,y,r)<ROAD[r.t].w/2+6)return true;return false;}
const dry=(x,y)=>!wetAt(x,y)||bridged(x,y);
// ---- göller ve dağlar: haritaya göre, köylerden, çarşıdan ve nehirden uzak ----
let LAKES=[],MOUNTS=[],GEOK='',GEOV=1; // GEOV 2: göller ve dağlar yalnız harita türü + tohumdan; seçim ekranındakiyle oyundaki aynı
let GEOH=[];// son hesabın değerleri: değişmediyse anahtar metni bile kurulmaz (karede binlerce kez çağrılır)
function geoGen(){if(GEOV===3){c3Kur();return;}if(GEOV===2&&GEOK&&GEOH[0]===MAPK&&GEOH[1]===MSEED&&GEOH[2]===X0&&GEOH[3]===Y0&&GEOH[4]===X1&&GEOH[5]===Y1&&GEOH[6]===GEOK)return;const key=GEOV===2?MAPK+'|'+MSEED+'|'+X0+'|'+Y0+'|'+X1+'|'+Y1+'|v2':MAPK+'|'+MSEED+'|'+X0+'|'+Y0+'|'+X1+'|'+Y1+'|'+Math.round(HOME.x)+','+Math.round(HOME.y)+'|'+RPOS.map(r=>Math.round(r.x)+','+Math.round(r.y)).join(';')+'|'+(S&&S.cpos?S.cpos.join(','):'');if(GEOV===2)GEOH=[MAPK,MSEED,X0,Y0,X1,Y1,key];if(key===GEOK)return;GEOK=key;LAKES=[];MOUNTS=[];
 let s=(MSEED*7919+13)%233280;const r=()=>(s=(s*9301+49297)%233280)/233280,area=Math.max(1,Math.min(4,WW*WH/4.4e7));
 const hx=HOME.x<1e4?HOME.x:750,hy=HOME.x<1e4?HOME.y:790,cp=S&&S.cpos;
 const ok=(x,y,m)=>x>X0+m+250&&x<X1-m-250&&y>Y0+m+250&&y<Y1-m-250&&(!SEA()||landV(x,y)>.3)&&Math.abs(x-riverX(y))>m+260&&!(x<1440+m&&Math.abs(y-cy(x))<m+240)
  &&(GEOV===2||Math.hypot(x-hx,y-hy)>m+1650&&Math.hypot(x-750,y-790)>m+1650&&!RPOS.some(q=>Math.hypot(x-q.x,y-q.y)<m+560)&&!(cp&&Math.hypot(x-cp[0],y-cp[1])<m+620))
  &&!LAKES.some(l=>Math.hypot(x-l.x,y-l.y)<m+l.rx+300)&&!MOUNTS.some(q=>Math.hypot(x-q.x,y-q.y)<m+q.r+300);
 const nL=Math.round(({bozkir:2,orman:3,nehir:3,deniz:2}[MAPK]||2)*area),nM=Math.round(({bozkir:3,orman:2,nehir:2,deniz:2}[MAPK]||2)*area);
 for(let t=0;t<900&&LAKES.length<nL;t++){const rx=230+r()*200,ry=rx*(.58+r()*.2),x=X0+r()*WW,y=Y0+r()*WH;if(ok(x,y,rx))LAKES.push({x:Math.round(x),y:Math.round(y),rx,ry,w:r()*6,id:LAKES.length});}
 for(let t=0;t<900&&MOUNTS.length<nM*4;t++){const x=X0+r()*WW,y=Y0+r()*WH;if(!ok(x,y,420))continue;const n=3+Math.floor(r()*3),a0=r()*6;
  for(let k=0;k<n;k++){const a=a0+k*.9,d=k?140+r()*120:0,px=x+Math.cos(a)*d*1.5,py=y+Math.sin(a)*d*.7,rr=120+r()*110;MOUNTS.push({x:Math.round(px),y:Math.round(py),r:rr,h:rr*(1.3+r()*.8)});}}}
const inLake=(x,y,m)=>{geoGen();m=m||0;for(const l of LAKES){const dx=x-l.x,dy=y-l.y;if(Math.abs(dx)>l.rx+m||Math.abs(dy)>l.ry+m)continue;const a=Math.atan2(dy,dx),f=1+.08*Math.sin(3*a+l.w)+.05*Math.sin(5*a+l.w*2);if((dx/(l.rx*f+m))**2+(dy/(l.ry*f+m))**2<1)return l;}return null;};
const onMount=(x,y,m)=>{geoGen();m=m||0;/* kanyon duvarı: js/kanyon.js */if(S&&S.kny&&typeof knyIc==='function'/* kayıt, modülden önce okunur */){const k=knyIc(x,y,m);if(k)return k;}for(const q of MOUNTS){const R=q.r*.85+m,dy=y-q.y;if(dy>R||dy<-R)continue;const dx=(x-q.x)/1.15;if(dx*dx+dy*dy<R*R&&R>0)return m<=6&&typeof TNO!=='undefined'&&TNO.length&&tnIc(x,y)?null:q;/* açık tünelin içi: js/tunel.js */}return null;};
const geoNear=(x,y,m)=>!!(inLake(x,y,m)||onMount(x,y,m));
calcBridges();
function roadsReset(){SPK.clear();calcBridges();XKEY='';TD=null;terrain=null;tiles.clear();tilePx=0;OBK='';}
// balık tutulacak yerler: göl kıyıları, çay, nehir; deniz haritasında kıyı
function fishSpots(){geoGen();if(GEOV===3){const o=[...c3Balik()];if(SEA()){const c=coastPt(HOME.x,HOME.y);if(c&&land(c.x,c.y))o.push({x:c.x,y:c.y,k:'deniz'});else if(c){const l=Math.hypot(HOME.x-c.x,HOME.y-c.y)||1;for(let d=0;d<900;d+=20){const x=c.x+(HOME.x-c.x)/l*d,y=c.y+(HOME.y-c.y)/l*d;if(landV(x,y)>.012){o.push({x,y,k:'deniz'});break;}}}}return o;}const out=LAKES.map(l=>({x:l.x,y:l.y+l.ry+26,k:'gol',l}));for(let x=X0+400;x<1440;x+=500)out.push({x,y:cy(x)-40,k:'cay'});for(let y=Y0+400;y<Y1-200;y+=600)if(riverOn(riverX(y)-80,y))out.push({x:riverX(y)-80,y,k:'nehir'});if(SEA()){const c=coastPt(HOME.x,HOME.y);out.push({x:c.x,y:c.y,k:'deniz'});}return out.filter(q=>land(q.x,q.y));}
// yaka: nehrin doğusu (E), çayın kuzeyi (N) ya da güneyi (S)
const zone=(x,y)=>GEOV===3?c3Zone(x,y):riverOn(x,y)&&x>riverX(y)?'E':y>cy(Math.min(x,1440))?'S':'N';
let XING=[],XKEY='';
function crossings(){const key=WORLD+'|'+X0+'|'+BRIDGES.map(b=>Math.round(b.x)+','+Math.round(b.y)).join(';')+'|'+S.roads.map(r=>r.a[0]+','+r.a[1]+','+r.b[0]+','+r.b[1]).join(';');if(key===XKEY)return XING;XKEY=key;XING=[];
 const scan=f=>{let last=null;for(const p of f){if(wetAt(p.x,p.y))continue;const z=zone(p.x,p.y);if(last&&last.z!==z)XING.push({a:last,b:{x:p.x,y:p.y,z}});last={x:p.x,y:p.y,z};}};
 for(const r of S.roads){const d=Math.hypot(r.b[0]-r.a[0],r.b[1]-r.a[1]),n=Math.max(2,Math.ceil(d/8));scan(Array.from({length:n+1},(_,i)=>({x:r.a[0]+(r.b[0]-r.a[0])*i/n,y:r.a[1]+(r.b[1]-r.a[1])*i/n})));}
 for(const r of RPOS){if(!sameCont(r))continue;const[t0,t1]=roadRange(r);scan(Array.from({length:401},(_,i)=>roadAt(r,t0+(t1-t0)*i/400)));}
 // dünya haritasında nehir haritanın bir yerinde biter: çayın ucundan dolaşılır
 if(GEOV!==3&&!riverOn(1480,cy(1440))){const y=cy(1440);XING.push({a:{x:1480,y:y-70,z:'N'},b:{x:1480,y:y+70,z:'S'}});}
 return XING;}
// o bir yürüyen (x, y; köprüde w.xg tutulur), q hedef. Dönen: şimdi gidilecek nokta; yol yoksa null
function waterRoute(o,q){if(GEOV===3)return c3Sonra(o,q);
 if(o.xg){if(Math.hypot(o.xg.x-o.x,o.xg.y-o.y)>5)return o.xg;o.xg=null;}
 const za=zone(o.x,o.y),zb=zone(q.x,q.y);if(za===zb)return q;
 const X=crossings(),hop=(z,to)=>X.flatMap(c=>c.a.z===z&&c.b.z===to?[[c.a,c.b]]:c.b.z===z&&c.a.z===to?[[c.b,c.a]]:[]);
 let best=null,bd=1e12;const ZS=['N','S','E'];
 for(const mid of [zb,...ZS.filter(z=>z!==za&&z!==zb)]){const h1=hop(za,mid);if(!h1.length)continue;
  for(const[e,x]of h1){let d=Math.hypot(e.x-o.x,e.y-o.y)+Math.hypot(x.x-e.x,x.y-e.y);
   if(mid!==zb){const h2=hop(mid,zb);if(!h2.length)continue;let m=1e12;for(const[e2,x2]of h2)m=Math.min(m,Math.hypot(e2.x-x.x,e2.y-x.y)+Math.hypot(q.x-x2.x,q.y-x2.y));d+=m;}else d+=Math.hypot(q.x-x.x,q.y-x.y);
   if(d<bd){bd=d;best=[e,x];}}}
 if(!best)return null;const[e,x]=best;
 if(Math.hypot(e.x-o.x,e.y-o.y)<=5){o.xg={x:x.x,y:x.y};return o.xg;}return e;}

// ---- evlerin içinden geçilmez: binaların taban dikdörtgenleri; yürüyen köşeden dolaşır ----
const OPEN_B=['tarla','bostan','meyve','bag','toplama','ates'];let OBS=[],OBK='';
function obstacles(){const k=GEOK+'|'+S.b.length+'|'+S.p.map(q=>q[0]+','+q[1]).join(';')+'|'+S.hall+'|'+S.well+'|'+S.oven+'|'+(S.cons||[]).length;if(k===OBK)return OBS;OBK=k;OBS=[];
 S.b.forEach((b,i)=>{if(OPEN_B.includes(b)||!S.p[i])return;const q=slot(i);OBS.push({x1:q.x-64,x2:q.x+64,y1:q.y-48,y2:q.y+20,b:1});});
 const h=hallPos();OBS.push({x1:h.x-70,x2:h.x+70,y1:h.y-52,y2:h.y+22,b:1});
 for(const c of S.cons||[])OBS.push({x1:c.x-60,x2:c.x+60,y1:c.y-44,y2:c.y+18,b:1});
 geoGen();for(const l of LAKES)OBS.push({x1:l.x-l.rx*1.1,x2:l.x+l.rx*1.1,y1:l.y-l.ry*1.1,y2:l.y+l.ry*1.1});for(const q of MOUNTS)OBS.push({x1:q.x-q.r*.95,x2:q.x+q.r*.95,y1:q.y-q.r*.85,y2:q.y+q.r*.85});
 OBS.push({x1:WELL.x-24,x2:WELL.x+24,y1:WELL.y-14,y2:WELL.y+10},{x1:OVEN.x-26,x2:OVEN.x+26,y1:OVEN.y-12,y2:OVEN.y+12});return OBS;}
const inR=(x,y,r)=>x>r.x1&&x<r.x2&&y>r.y1&&y<r.y2;
// doğru parçası dikdörtgeni kesiyor mu (Liang–Barsky)
function segR(ax,ay,bx,by,r){let t0=0,t1=1;const dx=bx-ax,dy=by-ay;for(const[p,q]of[[-dx,ax-r.x1],[dx,r.x2-ax],[-dy,ay-r.y1],[dy,r.y2-ay]]){if(p===0){if(q<0)return false;}else{const t=q/p;if(p<0){if(t>t1)return false;if(t>t0)t0=t;}else{if(t<t0)return false;if(t<t1)t1=t;}}}return true;}
function blockers(o,q){return obstacles().filter(r=>!inR(q.x,q.y,r)&&!inR(o.x,o.y,r));}
const clearTo=(o,q,L)=>!L.some(r=>segR(o.x,o.y,q.x,q.y,r));
// o'dan q'ya: önü kapalıysa en uygun köşeye git (o.av'de tutulur)
// bina içindeki hedef: kapının önü (yapının alt kenarı), aynı kapıda bekleyenler yana dizilir
function doorOf(q,n){for(const r of obstacles()){if(!r.b||!inR(q.x,q.y,r))continue;return{...q,x:Math.max(r.x1+10,Math.min(r.x2-10,q.x+((n||0)%5-2)*14)),y:r.y2+10};}return q;}
// kalabalık: birbirine çok yaklaşan yürüyenler yana açılır (binaya ve suya itilmez)
function crowd(L,dt){const R=15,ob=obstacles().filter(r=>r.b);for(let i=0;i<L.length;i++){const a=L[i];if(a.sleep)continue;for(let k=i+1;k<L.length;k++){const b=L[k];if(b.sleep)continue;let dx=b.x-a.x,dy=b.y-a.y;if(Math.abs(dx)>R||Math.abs(dy)>R)continue;const d=Math.hypot(dx,dy);if(d>=R)continue;
  if(d<.01){dx=(i%2?1:-1);dy=0;}const f=Math.min(2,(R-d)*.5*Math.min(1,dt*8))/(d<.01?1:d)/* üst üste gelenler sıfıra yakın sayıya bölünüp haritadan fırlamasın */,mv=(o,s)=>{const nx=o.x+dx*f*s,ny=o.y+dy*f*s;if(typeof yerBos!=='undefined'?yerBos(nx,ny):dry(nx,ny)&&!ob.some(r=>inR(nx,ny,r)))o.x=nx,o.y=ny;};mv(a,-1);mv(b,1);}}}
function detour(o,q){const L=blockers(o,q);if(o.av){if(Math.hypot(o.av.x-o.x,o.av.y-o.y)>5&&!clearTo(o,q,L))return o.av;o.av=null;}
 if(clearTo(o,q,L))return q;let hit=null,hd=1e9;for(const r of L)if(segR(o.x,o.y,q.x,q.y,r)){const d=Math.hypot((r.x1+r.x2)/2-o.x,(r.y1+r.y2)/2-o.y);if(d<hd){hd=d;hit=r;}}
 if(!hit)return q;const m=16,cs=[[hit.x1-m,hit.y1-m],[hit.x2+m,hit.y1-m],[hit.x1-m,hit.y2+m],[hit.x2+m,hit.y2+m]].map(([x,y])=>({x,y})).filter(c=>dry(c.x,c.y)&&!L.some(r=>inR(c.x,c.y,r)));
 let best=null,bd=1e12;for(const c of cs){const ok=clearTo(o,c,L),d=Math.hypot(c.x-o.x,c.y-o.y)+Math.hypot(q.x-c.x,q.y-c.y)+(ok?0:5000);if(d<bd&&Math.hypot(c.x-o.x,c.y-o.y)>3){bd=d;best=c;}}
 if(!best)return q;o.av=best;return best;}

// ---- doğal kaynaklar: köy çevresinde korular, taşlık, maden damarı, cevher yatağı ----
// kesildikçe azalır; tükenen ağaçtan kütük kalır, bir süre sonra fidan olur ve büyüyüp yeniden ağaç olur; taş ve maden de zamanla yeniden yüzeye çıkar
const REGEN={agac:[6,5],tas:[10,6],maden:[14,6],cevher:[20,8],bakir:[13,6],kalay:[14,6],komur:[12,5],altin:[18,8]},RGROW={agac:1,tas:3,maden:3.5,cevher:1.6,bakir:3,kalay:3,komur:3.5,altin:2};
// ---- orman ve açıklık: köyün çevresindeki korular ve kayalar gerçektir, bina kurulamaz; kesildikçe yer açılır, fidanlar haritanın başka yerlerinde biter ----
const forBox=()=>({x1:HOME.x-1350,x2:HOME.x+1050,y1:HOME.y-1000,y2:HOME.y+950}),clrBox=()=>({x1:HOME.x-810,x2:HOME.x+520,y1:HOME.y-550,y2:HOME.y+510});
const inB=(x,y,b)=>x>b.x1&&x<b.x2&&y>b.y1&&y<b.y2;
const woody=(x,y)=>GEOV===3?c3Orman(x,y):Math.sin(x/290)+Math.cos(y/330)+Math.sin((x+y)/470)>=MAPS[MAPK].gr; // haritanın koru deseni (zemin ağaçlarıyla aynı)
const rvClear=(x,y,r)=>cag()?((x-r.x)/640)**2+((y-r.y)/440)**2<1:((x-r.x)/430)**2+((y-r.y)/300)**2<1; // komşu köyün açıklığı
function routePts(){const P=[];for(const r of RPOS)if(sameCont(r)&&Math.hypot(r.x-HOME.x,r.y-HOME.y)<9000)for(let i=0;i<=160;i++)P.push(roadAt(r,i/160));return P;}
const resBox=r=>({x1:r.x1-70,x2:r.x2+70,y1:r.y1-55,y2:r.y2+55});
function standOk(x,y,rp,ob){/* oyuncunun açtığı yerde 120 gün koru bitmez */if(S&&S.acy&&S.acy.some(z=>S.day-z[2]<120&&Math.hypot(z[0]-x,z[1]-y)<95))return false;return !geoNear(x,y,90)&&!(GEOV===3&&(c3Yak(x,y,45)||c3Bat(x,y,20)))&&x>X0+150&&x<X1-150&&y>Y0+180&&y<Y1-120&&land(x,y)&&!wetAt(x,y)&&!wetAt(x,y+35)&&!wetAt(x,y-35)&&!wetAt(x+55,y)&&!wetAt(x-55,y)&&!(GEOV!==3&&x<1440&&Math.abs(y-cy(x))<90)
 &&!RPOS.some(r=>rvClear(x,y,r))&&!(S.cpos&&Math.hypot(x-S.cpos[0],y-S.cpos[1])<380)&&!(S.camp&&Math.hypot(x-S.camp.x,y-S.camp.y)<220)&&!rp.some(q=>Math.abs(x-q.x)<85&&Math.abs(y-q.y)<70)
 &&!ob.some(r=>inR(x,y,r))&&!(S.roads||[]).some(r=>r.a&&r.b&&segDist(x,y,r)<70)&&Math.hypot(x-HOME.x,y-HOME.y)>300;}
function genForest(){const out=[],F=forBox(),C=clrBox(),rp=routePts(),ob=obstacles().map(resBox),R_=Math.random,have=S.res||[],far=(x,y,d)=>!have.some(q=>Math.hypot(q.x-x,q.y-y)<d)&&!out.some(q=>Math.hypot(q.x-x,q.y-y)<d);
 for(let y=F.y1+46;y<F.y2;y+=92)for(let x=F.x1+64;x<F.x2;x+=126){const px=x+(R_()-.5)*50,py=y+(R_()-.5)*36;if(inB(px,py,C))continue;
  const w=woody(px,py);if(!w&&R_()>.08)continue;if(!standOk(px,py,rp,ob)||!far(px,py,90))continue;const n=w?3+ri(4)+(MAPK==='orman'?1:0):1+ri(2);out.push({id:++S.nid,t:'agac',x:Math.round(px),y:Math.round(py),n,a:10*n,m:10*n,g:0});}
 // kayalıklar: kırıldıkça taş verir, yer açılır
 for(let k=0,m=0;k<300&&m<Math.round(7*MAPS[MAPK].rm);k++){const a=R_()*6.28,d=620+R_()*600,x=HOME.x+Math.cos(a)*d*1.3,y=HOME.y+Math.sin(a)*d*.85;
  if(!inB(x,y,F)||inB(x,y,C)||!standOk(x,y,rp,ob)||!far(x,y,120))continue;out.push({id:++S.nid,t:'tas',x:Math.round(x),y:Math.round(y),a:18,m:18,g:0,kaya:1});m++;}
 return out;}
// bina kurmayı engelleyen: olgun koru, yarıdan çok büyümüş fidan, tükenmemiş taş ve maden
const blocks=q=>q.t==='agac'?q.g===0||q.g===-1&&q.a>q.m*.5:q.g<=0;
const resBlock=(x,y)=>(S.res||[]).find(q=>blocks(q)&&Math.abs(q.x-x)<(q.t==='agac'?95:80)&&Math.abs(q.y-y)<(q.t==='agac'?66:55));
// yeni fidan: köyden uzak, binasız bir yerde
function spawnSapling(n){const ob=obstacles().map(r=>({x1:r.x1-260,x2:r.x2+260,y1:r.y1-200,y2:r.y2+200})),rp=routePts(),F=forBox(),W={x1:F.x1-350,x2:F.x2+350,y1:F.y1-300,y2:F.y2+300},R_=Math.random;
 for(let k=0;k<70;k++){const x=W.x1+R_()*(W.x2-W.x1),y=W.y1+R_()*(W.y2-W.y1);if(!inB(x,y,F)&&woody(x,y))continue;if(inB(x,y,clrBox())&&R_()<.8)continue;
  if(!standOk(x,y,rp,ob)||S.res.some(q=>Math.hypot(q.x-x,q.y-y)<110)||Math.hypot(x-HOME.x,y-HOME.y)>1700)continue;
  S.res.push({id:++S.nid,t:'agac',x:Math.round(x),y:Math.round(y),n,a:1,m:10*n,g:-1});return true;}return false;}
// tükenen damarın yerine yenisi: yarı yarıya yakınında, yoksa haritanın başka bir yerinde
function spawnDeposit(t,o){const ob=obstacles().map(resBox),rp=routePts(),R_=Math.random,m=!o.kaya&&o.m||{tas:30,maden:40,cevher:20,bakir:36,komur:40,altin:30,kalay:32}[t]||30;
 // damarı işleyen ocak varsa yeni damar onun erişeceği yerde çıkar (eski yer açılır, ocak durmaz)
 const mk=Object.keys(B).find(k=>B[k].near===t),mine=mk?S.b.map((k,i)=>k===mk||k==='ocak'&&ocakType(i)===t?slot(i):null).filter(q=>q&&Math.hypot(q.x-o.x,q.y-o.y)<480)[0]:null;
 if(o.kaya&&!mine)return false; // ocaksız kayalık kırılınca yeri açık kalır
 for(let k=0;k<120;k++){let x,y;if(mine){const a=R_()*6.28,d=150+R_()*240;x=mine.x+Math.cos(a)*d;y=mine.y+Math.sin(a)*d*.8;if(Math.hypot(x-o.x,y-o.y)<90)continue;}else if(k<40&&R_()<.6){const a=R_()*6.28,d=200+R_()*250;x=o.x+Math.cos(a)*d;y=o.y+Math.sin(a)*d*.8;}else{const a=R_()*6.28,d=500+R_()*700;x=HOME.x+Math.cos(a)*d*1.2;y=HOME.y+Math.sin(a)*d*.85;}
  if(!standOk(x,y,rp,ob)||S.res.some(q=>Math.hypot(q.x-x,q.y-y)<90)||zone(x,y)!==zone(HOME.x,HOME.y))continue;S.res.push({id:++S.nid,t,x:Math.round(x),y:Math.round(y),a:m*.2,m,g:-1});return true;}
 // yer bulunamazsa ocak durmasın: damar eski yerinde yeniden belirir
 if(mine||!o.kaya){S.res.push({id:++S.nid,t,x:o.x,y:o.y,a:m*.2,m,g:-1});return true;}return false;}
const resAt=p=>(S.res||[]).find(q=>blocks(q)&&Math.abs(p.x-q.x)<(q.t==='agac'?60:42)&&p.y-q.y<26&&q.y-p.y<(q.t==='agac'?80:40));
function resTap(q){const nm=q.t==='agac'?tr('Koru'):q.kaya?tr('Kayalık'):tr('{0} damarı',RES[q.t]);
 if(q.cut){q.cut=0;say(tr('{0} kesilmeyecek.',nm));render();return;}
 if((S.res||[]).filter(r=>r.cut).length>=4){say(tr('En çok 4 yer birden temizlenir'));return;}
 q.cut=1;say(q.t==='agac'?tr('🪓 Köylüler yarın sabah bu koruyu kesecek: +{0} odun, yeri açılacak. Vazgeçmek için yine dokun.',Math.round(q.a)):tr('⛏ Köylüler yarın sabah bu {0} kazacak: +{1} {2}, yeri açılacak.',nm.toLocaleLowerCase('tr-TR'),Math.round(q.a*.6),RES[q.t]));sfx('place');save();render();}
function cutMarks(){if(battle)return;for(const q of S.res||[]){if(!q.cut)continue;const s=scr(q.x,q.y,0);if(!s.ok)continue;g.fillStyle='#fff8e0';g.beginPath();g.arc(s.x,s.y-60*Math.min(1,cam.z*1.2),13,0,7);g.fill();g.strokeStyle='#a8432f';g.lineWidth=2;g.stroke();g.font='15px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(q.t==='agac'?'🪓':'⛏',s.x,s.y-60*Math.min(1,cam.z*1.2)+1);g.textBaseline='alphabetic';}}
function genRes(only,have){const out=[...(have||[])],base=out.length,R_=Math.random,big=r=>({x1:r.x1-40,x2:r.x2+40,y1:r.y1-40,y2:r.y2+40}),obs=obstacles().map(big);
 const ok=(x,y)=>x>X0+200&&x<X1-200&&y>Y0+220&&y<Y1-150&&land(x,y)&&!wetAt(x,y)&&!wetAt(x,y+30)&&!wetAt(x,y-30)&&Math.hypot(x-HOME.x,y-HOME.y)>380&&!obs.some(r=>inR(x,y,r))&&!out.some(n=>Math.hypot(n.x-x,n.y-y)<40)&&!RPOS.some(r=>Math.hypot(x-r.x,y-r.y)<420)&&zone(x,y)===zone(HOME.x,HOME.y)&&!(S.cpos&&Math.hypot(x-S.cpos[0],y-S.cpos[1])<420);
 const grove=(t,n,cnt,rad,amt)=>{for(let k=0;k<n;k++){let cx=0,cz=0,tries=0;do{const a=R_()*6.28,d=rad[0]+R_()*(rad[1]-rad[0]);cx=HOME.x+Math.cos(a)*d;cz=HOME.y+Math.sin(a)*d*.8;tries++;}while(!ok(cx,cz)&&tries<80);
  let placed=0;for(let j=0;j<cnt*8&&placed<cnt;j++){const x=cx+(R_()-.5)*230,y=cz+(R_()-.5)*150;if(ok(x,y)){out.push({t,x:Math.round(x),y:Math.round(y),a:amt,m:amt,g:0});placed++;}}}};
 const G=[['tas',2,4,[460,780],30],['maden',1,3,[520,860],40],['cevher',1,2,[620,940],20],['bakir',1,3,[520,880],36],['kalay',1,2,[560,920],32],['komur',1,3,[540,900],40],['altin',1,3,[640,980],30]];
 const Y3=GEOV===3&&S.yr;if(Y3)for(const a of G){if(a[0]==='tas'){a[4]=Math.round(a[4]*(.8+Y3.mad/160));continue;}const z=Y3.mad/100;a[2]=z>.6?a[2]+1:z<.25?Math.max(1,a[2]-1):a[2];a[3]=[a[3][0]*(1.25-.3*z),a[3][1]*(1.4-.45*z)];a[4]=Math.round(a[4]*(.62+.75*z));}
 for(const a of G)if(!only||only.includes(a[0]))grove(...a);
 if(GEOV===3&&(!only||only.includes('dag'))){for(const q of c3Kur().kay)if(Math.hypot(q.x-HOME.x,q.y-HOME.y)>330&&!RPOS.some(r=>Math.hypot(q.x-r.x,q.y-r.y)<330)&&!out.some(n=>Math.hypot(n.x-q.x,n.y-q.y)<60))out.push({t:q.t,x:q.x,y:q.y,a:q.a,m:q.a,g:0,dag:1});}else if(!only||only.includes('dag')){geoGen();const T=['maden','bakir','kalay','komur','altin','cevher'];MOUNTS.forEach((m,i)=>{if(i%2)return;const t=T[Math.abs(i/2+Math.floor(m.x/97))%T.length];let put=0;for(let k=0;k<16&&put<2;k++){const a=k*.4,x=m.x+Math.cos(a)*(m.r*1.15+60),y=m.y+Math.sin(a)*(m.r*.7+50);if(land(x,y)&&!wetAt(x,y)&&!onMount(x,y,25)&&!out.some(n=>Math.hypot(n.x-x,n.y-y)<60)){out.push({t,x:Math.round(x),y:Math.round(y),a:50,m:50,g:0,dag:1});put++;}}});}
 if(!only){S.res=out;out.push(...genForest());S.forest=1;}return have?out.slice(base):out;}
// t türünden, p yakınındaki olgun kaynaklardan n birim al; alınanı döndür
function takeRes(t,n,p,rad){let got=0;const L=S.res.filter(q=>q.t===t&&q.g===0&&q.a>0&&!q.kr&&!(typeof korumada!=='undefined'&&korumada(q))&&(!p||Math.hypot(q.x-p.x,q.y-p.y)<rad)).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y));
 for(const q of L){if(got>=n)break;const k=Math.min(q.a,n-got);q.a-=k;got+=k;if(q.a<=.01){q.a=0;q.g=S.day+REGEN[t][0]+Math.floor(Math.random()*REGEN[t][1]);}}return got;}
// odun: önce ağaçlardan; orman tükenince yalnız çalı çırpı (yüzde 40)
const mineCap=r=>r==='cevher'?Math.round(6+20*(sumF('hazine')+sumF('tasdepo'))):Math.round(1000+1000*sumF('tasdepo'));
function cutWood(n){if(!S.res||!n)return n;const got=takeRes('agac',n,HOME,1500);return Math.round(got+(n-got)*.4);}
function resDay(msg){const ob=obstacles();S.res=S.res.filter(q=>!ob.some(r=>inR(q.x,q.y,r)));let sprout=0,cw=0,cs=0;
 // işaretlenen korular ve kayalar: köylüler sabah temizler
 for(const q of S.res){if(!q.cut)continue;q.cut=0;if(blocks(q)){const n=Math.round(q.a);if(q.t==='agac'){S.wood+=n;cw+=n;}else{const k=q.t==='tas'?'tas':q.t,v=Math.round(n*.6);if(k==='altin')S.gold+=v*2;else S[k]=(S[k]||0)+v;cs+=v;}S.food=Math.max(0,S.food-2*(q.n||2));q.a=0;q.g=S.day+(q.t==='agac'?4:3);(S.acy=(S.acy||[]).filter(z=>S.day-z[2]<120).slice(-24)).push([q.x,q.y,S.day]);if(q.t==='agac')q.tz=1;/* yer açıldı: yerinde sürmez (js/orman.js) */}}
 if(cw||cs)msg.push(tr('🪓 Köylüler işaretli yerleri temizledi{0}{1}. Yer açıldı.',cw?': +'+cw+tr(' odun'):'',cs?tr('{0} +{1} taş ve maden',cw?',':':',cs):''));
 const regrow=[],dep=[];
 S.res=S.res.filter(q=>{if(q.g>0&&S.day>=q.g){if(q.t==='agac')regrow.push(q);else dep.push(q);return false;}return true;}); // kütük ve moloz kalkar: yer açılır
 for(const q of S.res)if(q.g===-1){q.a=Math.min(q.m,q.a+(q.t==='agac'&&typeof ormBuy==='function'&&ormVar()?ormBuy(q):RGROW[q.t]*(q.n||1)));if(q.a>=q.m)q.g=0;}
 for(const q of regrow)if(!(typeof ormYerinde==='function'&&ormYerinde(q))&&spawnSapling(q.n||1))sprout++;
 for(const q of dep)if(spawnDeposit(q.t,q)&&Math.random()<.5)msg.push(tr('⛏ Tükenen {0} damarının yerine başka bir yerde yenisi bulundu.',RES[q.t]));
 if(sprout&&Math.random()<.4)msg.push(tr('🌱 Kesilen ağaçların yeri açıldı; köyden uzakta {0} yeni fidanlık filizlendi.',sprout));}
const resNear=(t,p,rad)=>S.res&&S.res.some(q=>q.t===t&&(q.a>0||q.g)&&Math.hypot(q.x-p.x,q.y-p.y)<rad);
function nearestRes(t,p,n){const L=(S.res||[]).filter(q=>q.t===t&&q.g===0&&q.a>0).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y));return L.length?L[(n||0)%Math.min(L.length,4)]:null;}
window.SOFF=[[0,0],[-36,-16],[34,-14],[-20,18],[24,20],[2,-30],[-44,10]];

// ---- düşük grafik: sık çizilen ama az değişen nesneler bir kez küçük resme çizilir, sonra hazır basılır (çizim komutu ~690 → daha az) ----
// En çok LOWMAX resim tutulur (eski kullanılmayan atılır); düşük RAM'li cihazda bellek ~10 MB ile sınırlı.
const LOWC=new Map(),LOWMAX=90,LOWS=1.25;
function lowSprite(key,w,h,ox,oy,fn){let c=LOWC.get(key);if(c){LOWC.delete(key);LOWC.set(key,c);return c;}
 c=mk(Math.ceil(w*LOWS),Math.ceil(h*LOWS));const old=g;g=c.getContext('2d');g.scale(LOWS,LOWS);g.translate(ox,oy);try{fn();}finally{g=old;}
 c._ox=ox;c._oy=oy;c._w=w;c._h=h;LOWC.set(key,c);if(LOWC.size>LOWMAX)LOWC.delete(LOWC.keys().next().value);return c;}
function lowPut(c,x,y,s){s=s||1;g.drawImage(c,x-c._ox*s,y-c._oy*s,c._w*s,c._h*s);}
function drawRes(q){if(gfxLow){const f=q.m?q.a/q.m:0,k=q.t+':'+(q.id||0)+':'+(q.n||1)+':'+q.g+':'+Math.round(f*6)+':'+season()+':'+(q.cut?1:0);
  lowPut(lowSprite('r:'+k,140,150,70,118,()=>drawResVec({...q,x:0,y:0})),q.x,q.y);return;}drawResVec(q);}
function drawResVec(q){const{x,y}=q,f=q.m?q.a/q.m:0;
 if(q.t==='agac'){const N=q.n||1,k=q.g===0?Math.max(1,Math.ceil(N*f)):N,T_=SOFF.slice(0,k).map((o,j)=>[x+o[0],y+o[1],j]).sort((a,b)=>a[1]-b[1]);
  if(q.g>0){for(const[a,b]of T_){oval(a+4,b+4,13,5,'#0003');oval(a,b,9,5,'#6b4a2a');oval(a,b-2,8,4,'#c9a06a');oval(a,b-2,4,2,'#a07a4a');}return;}
  for(const[a,b,j]of T_){const s=(q.g===-1?.22+.6*f:.8)*(1+((q.id||0)+j)%3*.08);((q.id||0)+j)%3===1&&q.g!==-1?oak(a,b,s*.85):pine(a,b,s);}return;}
 const k=q.g>0?.35:q.g===-1?.35+.65*f:.55+.45*f,base={tas:'#9a9c94',maden:'#6f5a4a',cevher:'#8a8f96',bakir:'#7a6a58',komur:'#3a3a3c',altin:'#8a8070',kalay:'#8f9496'}[q.t],top={tas:'#c2c4ba',maden:'#8f7462',cevher:'#b4bac2',bakir:'#9a8670',komur:'#5a5a5e',altin:'#aaa08e',kalay:'#b4b9bc'}[q.t];
 oval(x+6,y+6,26*k,8*k,'#0004');oval(x,y-6*k,24*k,15*k,base);oval(x-5*k,y-11*k,15*k,9*k,top);oval(x+12*k,y-2*k,11*k,7*k,base);
 if(q.t==='maden'&&q.g<=0)for(let i=0;i<4;i++)oval(x-12*k+i*8*k,y-8*k+(i%2)*5*k,3*k,2*k,'#c8742a');
 if((q.t==='bakir'||q.t==='altin')&&q.g<=0)for(let i=0;i<5;i++)oval(x-14*k+i*7*k,y-9*k+(i%2)*6*k,3.2*k,2.2*k,q.t==='altin'?'#ffd23f':'#d9773a');
 if(q.t==='komur'&&q.g<=0)for(let i=0;i<4;i++)oval(x-10*k+i*7*k,y+2*k-(i%2)*4*k,5*k,3*k,'#1a1a1c');
 if(q.t==='cevher'&&q.g<=0)for(let i=0;i<3;i++){const cx=x-10*k+i*10*k,c=['#3fd0e8','#e84aa8','#7d5af0'][i];poly([[cx,y-24*k],[cx+5*k,y-10*k],[cx-5*k,y-10*k]],c);}}
// suya düşen bir hedefi en yakın kuru yere çek
function dryNear(q){if(dry(q.x,q.y))return q;for(let r=20;r<=260;r+=20)for(let a=0;a<6.28;a+=.5){const x=q.x+Math.cos(a)*r,y=q.y+Math.sin(a)*r;if(dry(x,y))return{...q,x,y};}return q;}
// bir adım: suya giriyorsa yan kaydır, olmazsa dur
function stepDry(o,tx,ty,v){const dx=tx-o.x,dy=ty-o.y,d=Math.hypot(dx,dy);if(d<=v){if(dry(tx,ty)||!dry(o.x,o.y)){o.x=tx;o.y=ty;}return;}
 const nx_=o.x+dx/d*v,ny_=o.y+dy/d*v;if(dry(nx_,ny_)||!dry(o.x,o.y)){o.x=nx_;o.y=ny_;return;}
 if(dry(o.x+Math.sign(dx)*v,o.y)&&Math.abs(dx)>1)o.x+=Math.sign(dx)*v;else if(dry(o.x,o.y+Math.sign(dy)*v)&&Math.abs(dy)>1)o.y+=Math.sign(dy)*v;}
function bridge(){if(gfxLow){BRIDGES.forEach((b_,i)=>{const R=Math.ceil(b_.L/2+30);lowPut(lowSprite('b:'+i+':'+Math.round(b_.L)+':'+b_.a.toFixed(3),R*2,R*2,R,R,()=>{bridgeOne({...b_,x:0,y:0});}),b_.x,b_.y);});return;}for(const b_ of BRIDGES)bridgeOne(b_);}
function bridgeOne({x,y,a,L}){{g.save();g.translate(x,y);g.rotate(a);const h=L/2;rect(-h,-22,L,44,'#6f4a28',4);for(let i=-h+4;i<h-8;i+=12)rect(i,-20,9,40,'#a97f4a',1);for(const e of[-23,23]){line(-h,e,h,e,4,'#4a3120');for(const px of[-h+2,0,h-2])line(px,e,px,e-9,4,'#4a3120');line(-h,e-9,h,e-9,3,'#8d6a42');}g.restore();}}
const cam={x:VIEW.x,y:VIEW.y,z:.55};let VW=400,VH=400,DPR=1,SPR=2;
const slot=i=>({x:S.p[i][0],y:S.p[i][1],r:S.p[i][2]||0});
const oldSlot=i=>{const o=[14,15,8,9,20,21,13,16,7,10,19,22,2,3,26,27,1,4,25,28,12,17,6,11,18,23,0,5,24,29][i];return{x:HOME.x-450+(o%6)*155,y:HOME.y-290+500+Math.floor(o/6)*135};};
let seed=11;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function oval(x,y,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();}
function rect(x,y,w,h,c,r){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r||0);g.fill();}
function poly(pts,c){g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();}
function line(x,y,x2,y2,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();}
function lin(x,y,x2,y2,a,b){const q=g.createLinearGradient(x,y,x2,y2);q.addColorStop(0,a);q.addColorStop(1,b);return q;}
function text(t,x,y,size,c){t=tk(t);g.font='800 '+size+'px system-ui';g.textAlign='center';g.lineWidth=size/5;g.strokeStyle='#000b';g.strokeText(t,x,y);g.fillStyle=c||'#fff';g.fillText(t,x,y);}
function pine(x,y,s){oval(x+16*s,y+4*s,24*s,9*s,'#0004');rect(x-3*s,y-6*s,6*s,12*s,'#4a3120');
 for(let i=0;i<3;i++){const by=y-4*s-i*15*s,w=(24-i*5)*s;poly([[x-w,by],[x,by-28*s],[x,by+2*s]],'#3f6b34');poly([[x,by-28*s],[x+w,by],[x,by+2*s]],'#24461f');}}
function oak(x,y,s,fruit){oval(x+18*s,y+8*s,28*s,11*s,'#0004');rect(x-4*s,y-10*s,8*s,18*s,'#5a3b22');
 for(const [a,b,r] of [[-12,-18,15],[12,-18,15],[0,-30,18],[0,-14,16]]){const q=g.createRadialGradient(x+(a-6)*s,y+(b-7)*s,2,x+a*s,y+b*s,r*s);q.addColorStop(0,'#77a84a');q.addColorStop(1,'#2c5326');oval(x+a*s,y+b*s,r*s,r*s,q);}
 if(fruit)for(const [a,b] of [[-14,-18],[8,-32],[13,-12],[-2,-22],[2,-8]])oval(x+a*s,y+b*s,3.5*s,3.5*s,'#d83a2a');}
function house(x,y,w,wall,roofA,roofB){const h=w*.42;
 poly([[x-w/2,y+2],[x+w/2,y+2],[x+w/2+38,y-14],[x+w/2,y-h*.4]],'#0004');
 rect(x-w/2,y-h,w,h,lin(x-w/2,0,x+w/2,0,wall,'#a68d66'));
 rect(x-w/2,y-5,w,5,'#7c6a55');
 const top=y-h-w*.34;
 poly([[x-w/2-8,y-h+3],[x-w*.28,top],[x+w*.28,top],[x+w/2+8,y-h+3]],lin(0,top,0,y-h,roofA,roofB));
 g.strokeStyle='#0003';g.lineWidth=1;for(let i=1;i<5;i++){const k=i/5,yy=top+(y-h+3-top)*k,l=x-w*.28-(w*.22+8)*k,r=x+w*.28+(w*.22+8)*k;g.beginPath();g.moveTo(l,yy);g.lineTo(r,yy);g.stroke();
  for(let px=l+(i%2)*5;px<r;px+=10){g.beginPath();g.moveTo(px,yy);g.lineTo(px,yy+5);g.stroke();}}
 line(x-w*.28,top,x+w*.28,top,4,'#5e2418');
 rect(x+w*.18,top-10,11,20,'#7b5346');rect(x+w*.18-2,top-13,15,5,'#4f342c');
 rect(x-8,y-h*.72,16,h*.72,'#553319',2);oval(x+4,y-h*.35,1.8,1.8,'#d9b45a');
 for(const wx of [x-w*.36,x+w*.2]){rect(wx-2,y-h*.75-2,w*.17+4,h*.38+4,'#5b4430');rect(wx,y-h*.75,w*.17,h*.38,lin(wx,y-h,wx+14,y,'#bfe0ee','#3d6478'));line(wx+w*.085,y-h*.75,wx+w*.085,y-h*.37,1.5,'#5b4430');}}
function fence(x,y,w,h){for(const [a,b,c,d] of [[x,y,x+w,y],[x,y+h,x+w,y+h],[x,y,x,y+h],[x+w,y,x+w,y+h]]){line(a,b-7,c,d-7,2.5,'#8d6a42');line(a,b-2,c,d-2,2.5,'#6f5030');const n=Math.ceil(Math.hypot(c-a,d-b)/18);for(let i=0;i<=n;i++){const px=a+(c-a)*i/n,py=b+(d-b)*i/n;line(px,py+2,px,py-11,3.5,'#5d4127');}}}
function soil(x,y,w,h){rect(x,y,w,h,'#6b4a2e',6);for(let r=8;r<h;r+=13){line(x+5,y+r,x+w-5,y+r,5,'#553821');line(x+5,y+r-3,x+w-5,y+r-3,2,'#8a6540');}}
// yükseltilmiş yapılar: 2 taş, 3 kiremit+elektrik, 4 betonarme, 5 güneş panelli
function panel(x,y,w){poly([[x,y],[x+7,y-12],[x+w+7,y-12],[x+w,y]],'#223a63');for(let i=9;i<w;i+=10)line(x+i,y,x+i+7,y-12,1,'#7fa0d0');line(x+3,y-6,x+w+3,y-6,1,'#7fa0d0');}
function windows(x0,y0,cols,rows,dx,dy,c){for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const x=x0+i*dx,y=y0+j*dy;rect(x,y,13,13,'#fff',2);rect(x+1.5,y+1.5,10,10,c,1);line(x+6.5,y+1.5,x+6.5,y+11.5,1,'#fff');}}
function modernHouse(L){
 oval(4,34,66,13,'#0004');
 if(L===2){rect(-40,-30,80,64,'#c9bda4',2);for(let y=-24;y<30;y+=12)for(let x=-38+((y/12)&1)*8;x<36;x+=17)rect(x,y,14,9,'#b3a68c',2);poly([[-50,-28],[0,-62],[50,-28]],'#a8432f');poly([[0,-62],[50,-28],[16,-28]],'#7d2f22');windows(-30,-20,3,1,22,0,'#3d5a72');windows(-30,6,1,1,0,0,'#3d5a72');windows(17,6,1,1,0,0,'#3d5a72');rect(-8,8,17,26,'#6b4020',5);}
 else if(L===3){rect(-42,-38,84,72,'#f3ead2',2);rect(14,-38,28,72,'#e0d3b4',2);poly([[-52,-36],[-24,-64],[24,-64],[52,-36]],'#c2502f');for(let y=-58;y<-36;y+=7)line(-45+(-36-y),y,45-(-36-y),y,1,'#0003');windows(-32,-28,3,2,25,26,'#3d5a72');rect(-8,10,16,24,'#5a3b22',3);line(-30,-64,-30,-84,2,'#777');for(let i=0;i<3;i++)line(-37,-82+i*5,-23,-82+i*5,1.5,'#777');rect(22,-74,10,14,'#8a4a32',1);}
 else if(L===4){rect(-40,-70,80,104,'#e8e4da',2);rect(12,-70,28,104,'#d3cdc0',2);rect(-44,-76,88,8,'#8a8f95',2);for(let f=0;f<3;f++){windows(-31,-62+f*28,3,1,24,0,'#6fb6d6');line(-40,-42+f*28,40,-42+f*28,3,'#b9b3a6');}rect(-9,14,18,20,'#4a5058',2);oval(26,-82,10,7,'#e9eef2');line(26,-78,26,-75,2,'#666');}
 else{rect(-46,-46,62,80,'#f7f8f8',4);rect(2,-24,48,58,'#cfd6da',4);rect(-38,-36,46,30,'#8fd0ea',3);for(let i=-26;i<8;i+=11)line(i,-36,i,-6,1.5,'#fff');rect(10,-14,32,24,'#8fd0ea',3);rect(-30,8,16,26,'#8a5a32',3);rect(-50,-52,70,8,'#4a5058',2);panel(-42,-52,46);rect(2,-29,52,7,'#4a5058',2);oval(34,28,7,7,'#3f8a3f');oval(-40,30,6,6,'#3f8a3f');}
}
const LABEL={degirmen:tr('UN FABRİKASI'),ekmek:'FIRIN',ahir:'HAYVANCILIK',pazar:'MARKET',oduncu:tr('KERESTECİ'),kulube:'KARAKOL',kumes:tr('TAVUKÇULUK'),agil:tr('AĞIL'),buyukahir:tr('BESİ ÇİFTLİĞİ'),mandira:tr('SÜT TESİSİ'),samanlik:tr('SİLO'),kahve:'KAFE',okul:'OKUL',saglik:tr('SAĞLIK MERKEZİ'),kiler:tr('SOĞUK HAVA DEPOSU')};
function modernBlock(k,L){
 const dep=k.startsWith('d_')&&PROD[k.slice(2)],col=dep?dep[2]:k==='okul'?'#c2502f':k==='kulube'?'#3f5a3a':k==='kahve'?'#8a5a32':k==='pazar'||k==='saglik'?'#c0392b':k==='ahir'||k==='buyukahir'?'#a9432f':'#3f6e9c',name=dep?dep[0].toUpperCase()+tr(' DEPOSU'):LABEL[k]||B[k].n.toUpperCase();
 oval(6,34,72,13,'#0004');
 if(k==='samanlik'){for(const x of[-28,14]){rect(x,-48,30,82,'#c9d0d6',3);rect(x+19,-48,11,82,'#aab3ba',2);oval(x+15,-48,15,9,'#e3e8ec');for(let y=-34;y<30;y+=16)line(x,y,x+30,y,1,'#8c959c');}}
 else{rect(-52,-34,104,68,'#eceae3',3);rect(22,-34,30,68,'#d6d2c8',3);rect(-56,-46,112,16,col,3);
  if(k==='pazar'||k==='kahve'){for(let i=0;i<8;i++)poly([[-52+i*13,-12],[-39+i*13,-12],[-41+i*13,0],[-54+i*13,0]],i%2?'#fff':col);windows(-44,6,4,1,22,0,'#8fd0ea');}
  else if(k==='kulube'){windows(-44,-20,3,1,20,0,'#6fb6d6');rect(24,-18,20,52,'#55616b',2);line(46,-46,46,-70,2,'#ddd');rect(48,-70,22,14,'#d01f27',1);oval(56,-63,4,4,'#fff');}
  else{windows(-44,-20,4,1,22,0,'#6fb6d6');rect(-14,6,28,28,'#55616b',2);for(let y=10;y<34;y+=5)line(-14,y,14,y,1,'#8c959c');windows(-44,8,1,1,0,0,'#6fb6d6');windows(30,8,1,1,0,0,'#6fb6d6');}
  if(k==='degirmen'||k==='ekmek'){rect(30,-76,14,32,'#8a8f95',2);rect(28,-78,18,6,'#55616b',2);}
 }
 g.font='800 9px system-ui';g.textAlign='center';const w=g.measureText(name).width+10;rect(-w/2-4,-45,w,13,'#fff',3);g.fillStyle='#22282e';g.fillText(name,-4,-35.5);
 if(dep){for(let i=0;i<3;i++){rect(-52+i*13,22,11,12,'#b98a52',1);line(-52+i*13,28,-41+i*13,28,1,'#7a5530');}oval(40,26,8,8,dep[2]);}
 if(L===5){panel(-50,-46,36);panel(6,-46,36);oval(46,28,3,3,'#4dffb0');}
}
function upDeco(k,L){
 if(k==='tarla'||k==='bostan'||k==='meyve'){
  line(52,6,52,-34,3,'#6f5030');line(38,-24,66,-24,3,'#6f5030');oval(52,-40,7,7,'#e3c99a');poly([[42,-44],[52,-56],[62,-44]],'#c9a84e');poly([[44,-24],[60,-24],[56,-4],[48,-4]],'#b9472f');
  if(L>=3){for(const x of[-44,0,44]){line(x,34,x,14,3,'#7d858c');for(let j=-3;j<=3;j++)oval(x+j*6,12+Math.abs(j)*3,1.6,2,'#9fdcf2');}}
  if(L>=4){rect(-80,-30,22,30,'#e8e4da',2);rect(-82,-34,26,7,'#3f6e9c',2);oval(-69,-12,6,6,'#55616b');line(-58,-6,-48,-6,3,'#7d858c');}
  if(L>=5){for(const x of[-40,40]){g.strokeStyle='#dff';g.lineWidth=2.5;g.beginPath();g.ellipse(x,-30,24,22,0,Math.PI,2*Math.PI);g.stroke();}panel(-30,-56,40);line(70,20,70,-12,2,'#7d858c');oval(70,-14,3,3,'#4dffb0');}
  return;}
 if(k==='cami'){if(L>=3){rect(-64,-62,12,100,'#f3ecda',2);rect(-67,-40,18,5,'#c9bda0',1);poly([[-65,-62],[-58,-88],[-51,-62]],'#5f7784');}if(L>=5)panel(-40,-20,28);return;}
 for(let x=-56;x<52;x+=14)rect(x,32,12,7,'#9a958a',2);
 if(L>=3){line(-66,36,-66,-34,3,'#5d4127');oval(-66,-36,5,5,'#ffe9a8');line(-66,-30,-44,-24,1,'#222');}
 if(L>=5)panel(-20,-50,36);
}
// çağını aşmayan yükseltme: aynı yapı, daha bakımlı (stil sıçraması yok)
function plusDeco(){for(let x=-58;x<54;x+=13)rect(x,35,11,6,'#9a958a',2);
 for(let j=0;j<3;j++)rect(-72,30-j*6,16,5,'#7a5530',2);line(-72,22,-56,22,1,'#4f3722');
 line(60,34,60,6,2.5,'#6f5030');line(60,8,74,8,1.5,'#555');rect(62,8,10,12,'#c9a84e',1);oval(-62,38,5,3,'#3f8a3f');oval(70,38,5,3,'#e0465a');}
// binalar bir kez çizilip saklanır
const sprites={};
function sprite(key0){if(key0.startsWith('ocak'))return sprites[key0]||(sprites[key0]=sprite('madenocak'+key0.slice(4)));if(key0.startsWith('barinak'))return sprites[key0]||(sprites[key0]=sprite('buyukahir'+key0.slice(7)));if(key0.startsWith('atolye'))return sprites[key0]||(sprites[key0]=sprite('kusatma'+key0.slice(6)));if(key0.startsWith('isleme'))return sprites[key0]||(sprites[key0]=sprite('silahhane'+key0.slice(6)));if(key0.startsWith('arastirma'))return sprites[key0]||(sprites[key0]=sprite('medrese'+key0.slice(9)));if(key0.startsWith('ambar'))return sprites[key0]||(sprites[key0]=sprite('d_bugday'+key0.slice(5)));
 const key=key0;if(sprites[key0])return sprites[key0];const plus=key0.endsWith('+');
 const c=mk(170*SPR,150*SPR),old=g;g=c.getContext('2d');g.scale(SPR,SPR);g.translate(85,115);
 const [bk,Ls]=key0.replace(/\+$/,'').split('@'),L=+Ls||1,[k,a]=bk.split(':');
 const block=L>=4&&!['tarla','bostan','meyve','bag','cami','kuyu','cesme','gunes','ruzgar','sera','muhtarlik','karaus','havaalani','hsav','denizus'].includes(k);
 if(k==='ev'&&L>1)modernHouse(L);else if(block)modernBlock(k,L);else{
 if(k==='ev'){const v=(+a||0)%4,[w_,ra,rb]=[['#f0e2c2','#b5523a','#7d2f22'],['#f7f3e8','#a8432f','#6f261c'],['#c9a87a','#7a5a3a','#4f3722'],['#cfc8b6','#c2633a','#8a3f22']][v];oval(0,26,66,16,'#8a744c55');house(0,22,v===2?94:86,w_,ra,rb);
  if(v===0){for(const px of[-52,-44]){rect(px-4,20,8,7,'#9a5a3a',2);oval(px,18,5,4,'#3f8a3f');oval(px+2,16,2,2,'#e0465a');}}
  if(v===1){line(46,30,46,0,2.5,'#6f5030');line(78,30,78,0,2.5,'#6f5030');line(46,3,78,3,1,'#555');['#d6362a','#f4f4ee','#3f6e9c'].forEach((c,i)=>rect(49+i*9.5,3,8,11+(i%2)*4,c,1));}
  if(v===2){for(let j=0;j<3;j++)for(let m=0;m<3-j;m++){oval(52+m*11+j*5.5,26-j*9,6,5.5,'#5d3d20');oval(52+m*11+j*5.5,26-j*9,3.5,3.3,'#d3a86e');}}
  if(v===3){rect(-66,20,24,4,'#8a5a2e');line(-63,24,-63,31,2,'#5d4127');line(-45,24,-45,31,2,'#5d4127');oak(58,10,.55,1);}}
 if(k==='cami'){oval(8,40,70,17,'#0004');rect(-44,-20,82,58,'#eee6d2',2);rect(8,-20,30,58,'#d8cdb2',2);oval(-5,-20,34,26,'#7f97a3');oval(-12,-27,16,12,'#9fb4bf');rect(-44,-22,82,8,'#c9bda0');line(-5,-46,-5,-56,2,'#e8c455');oval(-5,-57,3,3,'#e8c455');
  for(const px of[-32,-14,4,22]){rect(px,2,9,18,'#3d5a72',5);}rect(-13,16,16,22,'#6b4020',8);rect(46,-72,15,110,'#f3ecda',2);rect(55,-72,6,110,'#d8cdb2');for(const yy of[-48,-72]){rect(42,yy,23,6,'#c9bda0',2);}poly([[45,-72],[53.5,-104],[62,-72]],'#5f7784');line(53.5,-104,53.5,-110,2,'#e8c455');oval(53.5,-111,2.5,2.5,'#e8c455');}
 if(k==='bakirocak'||k==='altinocak'||k==='komurocak'||k==='kalayocak'){const rc={bakirocak:'#7a6a58',altinocak:'#8a8070',komurocak:'#3a3a3c',kalayocak:'#7f8488'}[k],dot={bakirocak:'#d9773a',altinocak:'#ffd23f',komurocak:'#1a1a1c',kalayocak:'#dfe4e6'}[k];oval(4,32,70,14,'#0004');oval(0,6,58,38,rc);oval(-8,-6,40,26,'#0002');g.fillStyle='#1c1410';g.beginPath();g.moveTo(-16,30);g.lineTo(-16,4);g.quadraticCurveTo(0,-14,16,4);g.lineTo(16,30);g.fill();for(const px of[-18,16])line(px,30,px,2,4,'#6f5030');line(-20,0,20,0,5,'#6f5030');for(let i=0;i<6;i++)oval(-34+i*12,-14+(i%2)*8,3.5,2.6,dot);rect(26,16,22,12,'#5d5048',2);for(let i=0;i<3;i++)oval(31+i*6,15,3,2.5,dot);wheel(30,30,4,0,true);wheel(44,30,4,0,true);if(k==='altinocak'){line(-40,30,-40,-30,2.5,'#5d4127');poly([[-39,-30],[-20,-24],[-39,-18]],'#ffd23f');}}
 if(k==='tasdepo'){oval(4,34,72,14,'#0004');rect(-56,-18,112,50,'#9a9c94',3);for(let r_=0;r_<4;r_++)for(let c_=0;c_<6;c_++)rect(-54+c_*18+(r_%2)*9,-16+r_*12,16,10,'#b4b6ae',1);poly([[-62,-16],[0,-46],[62,-16]],'#6b5a3a');rect(-12,8,24,24,'#5d4127',2);for(const[bx,by,c]of[[48,28,'#c8742a'],[60,26,'#1f1f22'],[54,18,'#b4b6ae']])oval(bx,by,7,5,c);}
 if(k==='hazine'){oval(4,34,66,14,'#0004');rect(-48,-24,96,58,'#d8cdb2',3);for(let i=0;i<5;i++)rect(-48+i*20,-30,12,8,'#c9bda0',1);rect(-14,4,28,30,'#6b4020',10);oval(0,18,4,4,'#ffd23f');rect(30,14,26,18,'#7a4a22',3);rect(30,12,26,6,'#9a6a32',2);for(let i=0;i<3;i++)oval(36+i*7,10,3.5,3,['#3fd0e8','#e84aa8','#ffd23f'][i]);}
 if(k==='tasocak'){oval(4,30,66,14,'#0004');oval(-18,18,40,20,'#9a9c94');oval(-26,8,26,14,'#c2c4ba');oval(10,24,26,12,'#8a8c84');for(const[bx,by]of[[22,26],[34,22],[28,16]])rect(bx-7,by-6,14,10,'#d8d6cc',2);line(40,30,40,-30,4,'#6f5030');line(40,-30,6,-14,3,'#6f5030');line(6,-14,6,6,1,'#ccc');rect(1,6,10,8,'#8a8c84',2);}
 if(k==='madenocak'){oval(4,32,70,14,'#0004');oval(0,6,58,38,'#6f5a4a');oval(-8,-6,40,26,'#8f7462');g.fillStyle='#1c1410';g.beginPath();g.moveTo(-16,30);g.lineTo(-16,4);g.quadraticCurveTo(0,-14,16,4);g.lineTo(16,30);g.fill();for(const px of[-18,16])line(px,30,px,2,4,'#6f5030');line(-20,0,20,0,5,'#6f5030');line(-2,30,40,30,2,'#555');rect(26,16,22,12,'#5d5048',2);for(let i=0;i<3;i++)oval(31+i*6,15,3,2.5,'#c8742a');wheel(30,30,4,0,true);wheel(44,30,4,0,true);}
 if(k==='cevherocak'){oval(4,32,66,14,'#0004');oval(0,12,52,30,'#7c828a');oval(-10,2,32,20,'#a4aab2');for(const[cx,cy0,c]of[[-20,-6,'#3fd0e8'],[-6,-14,'#e84aa8'],[8,-6,'#7d5af0'],[22,4,'#3fd0e8']]){poly([[cx,cy0-22],[cx+7,cy0],[cx-7,cy0]],c);poly([[cx,cy0-22],[cx+7,cy0],[cx+2,cy0]],'#ffffff55');}rect(28,18,26,12,'#8a5a2e',2);oval(41,18,9,3,'#3fd0e8');}
 if(k==='okcuyurdu'){oval(4,32,72,14,'#0004');house(-20,24,80,'#d9c39a','#7a5a3a','#4f3722');for(const[tx,ty]of[[52,-6],[52,22]]){oval(tx,ty,14,14,'#f4ead0');oval(tx,ty,9,9,'#d6362a');oval(tx,ty,4,4,'#f4ead0');}line(52,8,52,36,3,'#6f5030');for(let i=0;i<3;i++)line(-66+i*8,30,-60+i*8,-2,1.6,'#6f5030');}
 if(k==='karaus'){oval(4,34,80,14,'#0004');rect(-74,-6,148,40,'#8a8a6a',3);g.fillStyle='#6f7458';g.beginPath();g.moveTo(-70,-4);g.quadraticCurveTo(-30,-60,10,-4);g.fill();rect(-56,-4,52,36,'#3a3e30',4);for(let i=0;i<4;i++)line(-56,4+i*7,-4,4+i*7,1.5,'#555a48');
  rect(14,6,50,14,'#4f6b3a',4);rect(24,-4,26,12,'#3a5228',4);line(37,0,66,-6,4,'#2b2b2b');for(let k_=0;k_<4;k_++)oval(20+k_*13,22,5,5,'#2b2b2b');line(-74,-6,-74,-70,2.5,'#ddd');poly([[-72,-70],[-44,-62],[-72,-54]],'#c62f24');}
 if(k==='havaalani'){oval(0,34,84,14,'#0004');poly([[-84,30],[60,-40],[84,-26],[-60,40]],'#5a5e62');for(let i=0;i<6;i++){const t=i/6;line(-66+t*130,30-t*62,-58+t*130,26-t*62,3,'#f4f4ee');}
  rect(-80,-40,40,34,'#c9cdd0',3);g.fillStyle='#8a9096';g.beginPath();g.moveTo(-82,-40);g.quadraticCurveTo(-60,-64,-38,-40);g.fill();rect(40,-80,10,46,'#d8d8d0',2);rect(34,-92,22,14,'#9fd0ee',3);
  const px=4,py=-6;rect(px-22,py-3,44,7,'#6f7a84',3);poly([[px-4,py],[px+4,py],[px+14,py+18],[px-14,py+18]],'#5a6470');poly([[px-4,py],[px+4,py],[px+14,py-18],[px-14,py-18]],'#5a6470');}
 if(k==='hsav'){oval(4,32,66,14,'#0004');for(let i=0;i<9;i++)oval(-48+i*12,22-(i%2)*5,10,7,'#b8a070');rect(-24,-4,48,24,'#6f767c',4);rect(-14,-16,28,14,'#4f6b3a',4);for(const o of[-6,6])line(o,-12,o+18,-60,5,'#2b2b2b');
  for(let i=0;i<3;i++){line(-60+i*8,-30,-60+i*8,-60,1.5,'#888');}oval(-52,-62,12,5,'#9aa3aa');}
 if(k==='denizus'){oval(4,34,84,14,'#0004');rect(-84,8,168,26,'#3f7f8f',3);rect(-84,2,168,8,'#8a8c84',2);poly([[-60,10],[40,10],[50,24],[-52,24]],'#5a6470');rect(-30,-8,40,18,'#6f7a84',2);rect(-14,-22,14,16,'#8a9096',2);line(-2,-22,-2,-46,2.5,'#555');
  line(58,4,58,-80,4,'#c9a23a');line(58,-80,20,-80,3,'#c9a23a');line(24,-80,24,-50,1.5,'#555');rect(-80,-30,30,32,'#c9cdd0',2);poly([[-84,-30],[-65,-46],[-46,-30]],'#8a5a3a');}
 if(k==='tavla'){oval(4,34,76,14,'#0004');rect(-64,-14,128,46,'#b08a5a',3);poly([[-70,-12],[0,-46],[70,-12]],'#7a4a22');for(let i=0;i<4;i++){rect(-56+i*30,4,24,28,'#3a2a1a',4);oval(-44+i*30,6,6,5,'#8a5a30');}line(-70,32,70,32,3,'#6f5030');}
 if(k==='kusatma'){oval(4,34,74,14,'#0004');house(-24,24,78,'#c9b08a','#5d4127','#3a2a1a');line(20,26,56,-30,5,'#6f5030');line(56,-30,64,-38,3,'#6f5030');oval(64,-40,7,6,'#8a8c84');rect(14,18,48,10,'#6f5030',2);wheel(22,30,8,0,true);wheel(54,30,8,0,true);for(let i=0;i<3;i++)oval(-60+i*10,30,5,5,'#8a8c84');}
 if(k==='hisar'){oval(6,36,80,16,'#0004');rect(-62,-36,124,70,'#a8a196',3);for(let i=0;i<7;i++)rect(-62+i*19,-48,12,14,'#a8a196',1);rect(-26,-80,52,50,'#b8b1a6',3);for(let i=0;i<4;i++)rect(-26+i*14,-92,9,13,'#b8b1a6',1);rect(-12,6,24,28,'#4a3420',12);for(const wx of[-44,36])rect(wx,-14,8,14,'#2a2420',3);line(0,-92,0,-118,2.5,'#5d4127');poly([[1,-118],[26,-110],[1,-102]],'#8d2f3a');for(let r_=0;r_<4;r_++)for(let c_=0;c_<6;c_++)line(-60+c_*20+(r_%2)*10,-24+r_*14,-50+c_*20+(r_%2)*10,-24+r_*14,1,'#8f887c');}
 if(k==='sur'){oval(4,34,84,12,'#0004');for(const sx of[-1,1]){rect(sx<0?-82:22,-20,60,48,'#a8a196',2);for(let i=0;i<4;i++)rect((sx<0?-82:22)+i*16,-30,10,12,'#a8a196',1);}rect(-24,-40,48,68,'#b8b1a6',3);for(let i=0;i<4;i++)rect(-24+i*13,-50,8,12,'#b8b1a6',1);g.fillStyle='#4a3420';g.beginPath();g.moveTo(-13,28);g.lineTo(-13,0);g.quadraticCurveTo(0,-18,13,0);g.lineTo(13,28);g.fill();line(0,-2,0,28,1.5,'#2a1a10');}
 if(k==='medrese'){oval(6,36,76,14,'#0004');rect(-62,-16,124,50,'#efe6d2',3);for(let i=0;i<5;i++){g.fillStyle='#7f97a3';g.beginPath();g.arc(-48+i*24,-16,10,3.14,0);g.fill();}rect(-18,-40,36,26,'#e3d8c0',2);oval(0,-40,18,14,'#7f97a3');for(let i=0;i<5;i++){g.fillStyle='#3d5a72';g.beginPath();g.moveTo(-54+i*24,30);g.lineTo(-54+i*24,6);g.quadraticCurveTo(-48+i*24,-4,-42+i*24,6);g.lineTo(-42+i*24,30);g.fill();}rect(50,8,22,16,'#8a5a2e',2);for(let i=0;i<3;i++)rect(52+i*6,2,4,8,['#c0392b','#2f6b9a','#3f8a4a'][i],1);}
 if(k==='mezra'){oval(6,32,70,14,'#0004');house(-26,20,60,'#e9dcbc','#8a7a4a','#5d4a2a');house(30,24,48,'#d9c8a2','#8a7a4a','#5d4a2a');line(-70,30,-70,10,2,'#6f5030');line(-70,14,-52,14,2,'#6f5030');for(let i=0;i<4;i++)oval(-6+i*12,32,4,3,'#7fbf3f');}
 if(k==='anit'){oval(6,36,78,16,'#0004');rect(-60,14,120,20,'#c9bda0',2);rect(-46,-2,92,18,'#d8cdb2',2);rect(-14,-96,28,96,'#efe6d2',2);poly([[-14,-96],[0,-118],[14,-96]],'#e8c455');for(const sx of[-40,40]){oval(sx,-8,9,9,'#3f8a4a');}for(let i=0;i<5;i++)line(-10,-86+i*16,10,-86+i*16,1.5,'#c9bda0');oval(0,-60,6,6,'#e8c455');}
 if(k==='kiler'){oval(8,36,60,13,'#0004');house(0,24,86,'#cdbb98','#7a5a3a','#4f3722');for(const[jx,jy]of[[-52,30],[-40,33],[44,31],[56,34]]){oval(jx,jy,7,9,'#b8743a');rect(jx-4,jy-12,8,4,'#7a4a22',1);}rect(-22,-14,44,11,'#f1ead8',3);g.fillStyle='#4f3722';g.font='800 9px system-ui';g.textAlign='center';g.fillText(tr('KİLER'),0,-5);}
 if(k==='saglik'){house(0,22,100,'#f6f6f2','#c0392b','#8a2a1f');rect(-30,-34,60,14,'#fff',3);oval(-19,-27,5,5,'#d01f27');oval(-17.5,-27,4,4,'#fff');g.fillStyle='#b01f27';g.font='800 8px system-ui';g.textAlign='center';g.fillText(tr('SAĞLIK'),6,-24);rect(40,8,22,14,'#fff',2);rect(48,10,6,10,'#d01f27');rect(46,12,10,6,'#d01f27');}
if(k==='sera'){oval(6,36,68,14,'#0004');rect(-60,-18,120,52,'#bfe6e066',4);poly([[-60,-18],[-30,-48],[30,-48],[60,-18]],'#d6f3ee99');for(let px=-60;px<=60;px+=24){line(px,-18,px,34,2.5,'#f4f8f8');line(px,-18,px*.5,-48,2,'#f4f8f8');}line(-30,-48,30,-48,3,'#f4f8f8');line(-60,-18,60,-18,3,'#f4f8f8');for(let r=0;r<2;r++)for(let i=0;i<9;i++){const px=-50+i*12.5,py=8+r*18;oval(px,py,6,7,'#3f8a3f');oval(px+2,py-1,2.2,2.2,'#d6362a');}}
 if(k==='gunes'){oval(6,32,66,12,'#0004');for(const[px,py]of[[-34,-18],[30,-18],[-34,16],[30,16]]){line(px,py+4,px,py+16,4,'#8c8f94');poly([[px-28,py+6],[px-18,py-18],[px+28,py-18],[px+18,py+6]],'#223a63');for(let i=-12;i<20;i+=10)line(px+i-5,py+6,px+i+5,py-18,1,'#7fa0d0');line(px-23,py-6,px+23,py-6,1,'#7fa0d0');}}
 if(k==='ruzgar'){oval(6,38,30,9,'#0004');poly([[-6,36],[6,36],[3,-58],[-3,-58]],'#eef1f3');poly([[1,36],[6,36],[3,-58],[1,-58]],'#c9d0d6');rect(-10,30,20,10,'#8b8d86',2);}
  if(k.startsWith('d_')){const pk=k.slice(2),[nm,,col]=PROD[pk];oval(8,38,66,14,'#0004');rect(-46,-24,92,60,'#b79a70',3);for(let px=-40;px<46;px+=11)line(px,-22,px,34,1,'#8f7450');rect(20,-24,26,60,'#0000001c',2);poly([[-56,-22],[-30,-52],[30,-52],[56,-22]],col);line(-30,-52,30,-52,4,'#0005');for(let i=1;i<4;i++)line(-56+i*6.5,-22-i*7.5,56-i*6.5,-22-i*7.5,1,'#0003');
  rect(-18,2,36,34,'#4a3220',3);rect(-34,-18,68,15,'#fff6dc',3);g.fillStyle='#3a2410';g.font='800 10px system-ui';g.textAlign='center';g.fillText(nm.toUpperCase(),0,-7);
  if(pk==='odun'){for(let j=0;j<3;j++)for(let m=0;m<4-j;m++){oval(28+m*12+j*6,32-j*10,6.5,6,'#5d3d20');oval(28+m*12+j*6,32-j*10,4,3.7,'#d3a86e');}}
  else if(pk==='balik'){line(26,6,62,6,2.5,'#6f5030');for(let i=0;i<4;i++)fish(30+i*10,17,1.57);for(const bx_ of[-52,-38]){oval(bx_,30,8,10,'#8a5a2e');line(bx_-8,27,bx_+8,27,2,'#3a2715');fish(bx_,19,0);}}
  else if(pk==='sut'){for(const bx_ of[30,44,58]){rect(bx_-6,16,12,20,'#aeb6bd',3);oval(bx_,16,6,2.5,'#e3e8ec');}}
  else if(pk==='bal'){for(const[px,py]of[[34,30],[50,30],[42,18]]){rect(px-7,py-8,14,14,'#d9a441',4);rect(px-7,py-10,14,4,'#8a6322');}}
  else if(pk==='un'||pk==='bugday'){for(const[px,py]of[[34,28],[50,29],[42,16],[-46,29]]){oval(px,py,9,11,pk==='un'?'#eee6d2':'#d3ac4c');line(px-4,py-10,px+4,py-10,3,'#8a6b40');}}
  else{for(const[px,py]of[[36,28],[54,28],[-46,29]]){poly([[px-10,py-3],[px+10,py-3],[px+7,py+9],[px-7,py+9]],'#8a5a2e');for(let j=0;j<5;j++)oval(px-7+j*3.5,py-5-(j%2)*3,3.8,3.8,pk==='sebze'?['#5aa33a','#e08a27'][j%2]:pk==='meyve'?['#d6362a','#e8952f'][j%2]:pk==='ekmek'?'#c98a3d':'#fffaf0');}}}
 if(k==='tarla'){soil(-66,-44,132,86);const n=+a;for(let r=0;r<6;r++)for(let i=0;i<21;i++){const px=-60+i*6+(r%2)*3,py=-33+r*13,h=4+n*6+R()*3;line(px,py,px+R()*3-1.5,py-h,1.6,n===2?'#d9b44a':'#6fae3f');if(n===2)oval(px,py-h-2,1.8,3.5,'#f1d36a');}fence(-70,-48,140,94);}
 if(k==='degirmen'){oval(14,36,46,13,'#0004');poly([[-30,36],[30,36],[20,-42],[-20,-42]],'#c9bfa8');poly([[6,36],[30,36],[20,-42],[6,-42]],'#a89d86');for(let j=0;j<6;j++)line(-28+j,26-j*12,28-j,26-j*12,1,'#8f846e');poly([[-26,-40],[0,-70],[26,-40]],'#8d3a2a');rect(-9,12,18,24,'#5a3b22',8);rect(-6,-22,12,12,'#2f4356',2);for(const px of [34,46])oval(px,30,9,11,'#d9c39a');}
 if(k==='ekmek'){house(-24,14,74,'#e3cfae','#8a5a3a','#5a3a26');oval(36,34,30,9,'#0004');rect(12,12,48,24,'#9a5f42',5);oval(36,11,24,18,'#b9704c');oval(36,18,11,9,'#2a1a10');oval(36,21,7,4,'#ff9a30');rect(46,-30,10,26,'#7d4c36',2);rect(-64,34,42,6,'#8a6b40',2);for(let i=0;i<4;i++)oval(-58+i*10,31,5,3.5,'#c98a3d');}
 if(k==='kumes'){house(-12,16,56,'#b9905c','#8a3a2a','#5a241a');for(let i=0;i<4;i++)line(8+i*5,40,20+i*5,24,1.5,'#7a5530');fence(18,6,48,36);oval(40,30,6,4.5,'#fff');oval(45,25,3,3,'#fff');}
 if(k==='agil'){fence(-70,-44,140,86);house(-34,-8,56,'#b7a48a','#77604a','#4d3d2f');for(const [a,b] of [[20,8],[42,-10],[30,28]]){line(a-4,b,a-4,b+9,2,'#3a302a');line(a+5,b,a+5,b+9,2,'#3a302a');for(const [i,j] of [[-5,-2],[1,-5],[6,-2],[0,1]])oval(a+i,b+j,6,5,'#e9e4d6');oval(a+11,b-4,4,4,'#3b332e');}}
 if(k==='buyukahir'){house(0,20,120,'#a9432f','#6d6a66','#3f3d3b');rect(-18,-6,36,42,'#8a6b40',3);line(-18,-6,18,36,2,'#e8dcc0');line(18,-6,-18,36,2,'#e8dcc0');for(const px of [-44,44]){rect(px-9,6,18,16,'#2f2118',2);oval(px,16,6,5,'#f1ece0');}}
 if(k==='mandira'){house(-14,18,86,'#f4efe2','#4a7d9a','#2f556b');for(const [a,b] of [[40,30],[52,34],[46,18]]){rect(a-6,b-9,12,18,'#aeb6bd',3);oval(a,b-9,6,2.5,'#e3e8ec');}oval(-52,36,9,6,'#f1d36a');oval(-38,38,9,6,'#e8c455');}
 if(k==='samanlik'){oval(8,36,52,14,'#0004');for(const [a,b,r] of [[-28,18,26],[24,20,30],[0,-4,22]]){poly([[a-r,b+18],[a-r*.55,b-r*.6],[a,b-r],[a+r*.55,b-r*.6],[a+r,b+18]],'#d3ac4c');for(let i=-r+6;i<r;i+=8)line(a+i*.7,b-r*.4,a+i,b+14,1,'#8f7430');}line(48,34,62,-20,3,'#7a5530');for(const i of [-5,0,5])line(62+i,-20,63+i,-31,1.5,'#9aa3aa');}
 if(k==='yurt'){const v=(+a||0)%4;oval(0,28,64,15,'#8a744c55');yurt(0,26,96,['#efe6d2','#e6dcc4','#ddd0b2','#f2ead8'][v],['#a8432f','#2f5a8a','#7a2230','#3f6d3a'][v]);
  if(v===1){rect(42,18,30,9,'#a8262b',2);for(let j=0;j<4;j++)rect(44+j*7,20,3,5,'#e8c455',1);}if(v===2){for(let j=0;j<3;j++){oval(56+j*10,24,5.5,4.5,'#5d3d20');oval(56+j*10,24,3,2.5,'#d3a86e');}}if(v===3){line(-62,26,-62,-6,2.5,'#6f5030');line(-46,26,-46,-6,2.5,'#6f5030');line(-62,-4,-46,-4,1,'#555');rect(-60,-4,12,14,'#c0392b',1);}}
 if(k==='otag'){oval(8,32,74,16,'#0004');yurt(0,30,116,'#f4ecd8','#a8262b');for(let i=-50;i<50;i+=12)poly([[i,2],[i+6,8],[i+12,2]],'#e8c455');tug(-68,30);
  rect(-22,-30,44,12,'#fff',3);g.fillStyle='#7a2230';g.font='800 9px system-ui';g.textAlign='center';g.fillText(tr('OTAĞ'),0,-21);}
 if(k==='muhtarlik'){oval(10,40,74,18,'#0004');rect(-52,-38,104,76,'#f3e6c4',3);rect(20,-38,32,76,'#dcc89c',3);poly([[-62,-36],[0,-78],[62,-36]],'#9c3b2a');poly([[0,-78],[62,-36],[20,-36]],'#7a2b1f');rect(-60,-38,120,6,'#6b3a24',2);
  rect(-40,-17,80,13,'#fff',3);g.fillStyle='#7a2230';g.font='800 10px system-ui';g.textAlign='center';g.fillText('MUHTARLIK',0,-7);
  rect(-11,6,22,32,'#6b4020',9);oval(5,23,2,2,'#e8c455');for(const px of [-38,24]){rect(px,4,16,18,'#3d5a72',2);line(px+8,4,px+8,22,1.5,'#f3e6c4');line(px,13,px+16,13,1.5,'#f3e6c4');}
  rect(-22,38,44,6,'#a89d86',2);line(64,38,64,-70,3.5,'#e8e8e8');rect(66,-70,34,22,'#d01f27',1);oval(77,-59,6,6,'#fff');oval(79,-59,5,5,'#d01f27');}
 if(k==='kuyu'){oval(4,26,36,11,'#0004');rect(-28,0,56,18,'#a29c90',5);oval(0,2,28,11,'#b8b2a4');oval(0,2,20,7,'#2c4a5a');line(-24,4,-24,-46,4,'#6b4a2a');line(24,4,24,-46,4,'#6b4a2a');poly([[-36,-42],[36,-42],[0,-68]],'#8a4a2a');line(-24,-34,24,-34,3,'#5d4127');line(0,-34,0,-12,1.5,'#d8c9a0');rect(-5,-14,10,9,'#7b5a3a',2);}
 if(k==='cesme'){oval(6,30,44,13,'#0004');rect(-30,-34,60,58,'#c9bfa8',8);rect(-22,-26,44,38,'#a89d86',20);rect(-4,-8,8,8,'#7b6a3a',2);line(0,0,0,20,4,'#9fdcf2');rect(-38,16,76,18,'#8b8d86',5);rect(-32,16,64,7,'#4a93a0',3);}
 if(k==='asevi'){house(-8,16,92,'#e9dcc0','#8a4a2a','#5a2e18');rect(-30,-2,44,11,'#f1ead8',3);g.fillStyle='#5a2a1a';g.font='800 9px system-ui';g.textAlign='center';g.fillText(tr('AŞEVİ'),-8,7);for(const tx of[-50,40]){rect(tx-14,34,28,6,'#8a5a2e',2);line(tx-10,40,tx-10,48,2,'#5d4127');line(tx+10,40,tx+10,48,2,'#5d4127');oval(tx-5,33,4,2.5,'#f4efe2');oval(tx+6,33,4,2.5,'#f4efe2');}oval(56,8,10,6,'#3a3a3e');for(let k=0;k<2;k++){const q=(time*.4+k/2)%1;oval(56+q*8,-4-q*24,3+q*5,3+q*4,'rgba(230,230,225,'+.5*(1-q)+')');}}
 if(k==='lokanta'){house(-4,18,112,'#f4efe2','#2f5a8a','#1f3a5a');rect(-46,-4,84,13,'#c0392b',3);g.fillStyle='#fff';g.font='800 10px system-ui';g.textAlign='center';g.fillText('LOKANTA',-4,6);for(let i=-54;i<46;i+=12)poly([[i,14],[i+12,14],[i+10,20],[i+2,20]],i%24?'#c0392b':'#f4efe2');for(const tx of[-56,48]){oval(tx,40,12,5,'#f4efe2');line(tx,40,tx,48,2,'#5d4127');}}
 if(k==='kahve'){house(-8,16,92,'#e6d3b0','#7d4a2a','#56321c');for(const tx of [-46,34,58]){oval(tx,38,11,6,'#8a5a2e');line(tx,38,tx,46,3,'#5d4127');oval(tx,36,3,3,'#b8352a');}rect(-30,-2,44,11,'#f1ead8',3);g.fillStyle='#5a2a1a';g.font='800 9px system-ui';g.textAlign='center';g.fillText('KAHVE',-8,7);}
 if(k==='okul'){house(0,22,104,'#f2e6c4','#a8432f','#76291e');line(58,26,58,-60,3,'#ddd');rect(60,-60,28,18,'#d01f27',1);oval(70,-51,5,5,'#fff');oval(72,-51,4,4,'#d01f27');rect(-22,-16,44,11,'#f1ead8',3);g.fillStyle='#22324a';g.font='800 9px system-ui';g.textAlign='center';g.fillText('OKUL',0,-7);}
 if(k==='bostan'){soil(-66,-44,132,86);for(let r=0;r<3;r++)for(let i=0;i<6;i++){const px=-52+i*21,py=-26+r*28;for(let j=0;j<5;j++)oval(px+Math.cos(j*1.3)*7,py+Math.sin(j*1.3)*5,6,4,j%2?'#4d8f36':'#35702a');if(r===1){oval(px,py,4.5,4.5,'#d6362a');oval(px+5,py+3,3,3,'#e8552f');}else if(r===2)oval(px,py+1,7,6,'#e08a27');else{oval(px,py,5,5,'#a8cf6a');}}fence(-70,-48,140,94);}
 if(k==='meyve'){fence(-70,-48,140,94);oak(-38,-4,1,1);oak(32,-8,1,1);oak(-6,32,1.05,1);}
 if(k==='ahir'){house(-30,6,78,'#a9432f','#6d6a66','#3f3d3b');line(-52,6,-32,-24,2,'#e8dcc0');line(-32,6,-52,-24,2,'#e8dcc0');rect(-18,12,86,36,'#8a6b40',5);fence(-20,8,90,42);rect(36,-24,34,24,'#c9a84e',10);line(38,-16,68,-16,1,'#8f7430');line(38,-8,68,-8,1,'#8f7430');}
 if(k==='pazar'){rect(-68,-28,136,70,'#b39b77',8);for(const [sx,cl] of [[-36,'#c0392b'],[32,'#2f6f9f']]){poly([[sx-30,38],[sx+34,38],[sx+46,30],[sx-16,30]],'#0003');for(const px of [-26,26])line(sx+px,30,sx+px,-20,3.5,'#5d4127');rect(sx-28,8,56,20,lin(0,8,0,28,'#b4844c','#775030'),2);for(let i=0;i<9;i++)oval(sx-23+i*5.8,8+(i%2)*3,3.8,3.8,['#d6362a','#e8952f','#7fbf3f','#e8d34a'][i%4]);for(let i=0;i<6;i++)poly([[sx-24+i*8,-30],[sx-16+i*8,-30],[sx-31+(i+1)*10.3,-9],[sx-31+i*10.3,-9]],i%2?'#f1ead8':cl);}for(const bx of [-60,58]){oval(bx,34,9,11,'#8a5a2e');line(bx-9,30,bx+9,30,2,'#3a2715');}}
 if(k==='oduncu'){house(-38,8,54,'#9a7750','#6b5236','#46331f');for(let j=0;j<3;j++)for(let m=0;m<4-j;m++){const px=4+m*19+j*9.5,py=30-j*14;oval(px,py,10,9,'#5d3d20');oval(px,py,7,6.5,'#d3a86e');oval(px,py,3,2.8,'#a97f4a');}rect(14,-20,22,14,'#6f4a28',5);line(26,-20,40,-40,3,'#7a5530');poly([[36,-44],[48,-38],[42,-30]],'#b9c0c6');}
 if(k==='silahhane'){house(-14,20,88,'#a79a86','#5a5048','#38322b');
  for(let i=0;i<5;i++){line(42+i*7,28,40+i*7,-34,2.5,'#5d4127');poly([[38+i*7,-34],[40+i*7,-46],[42+i*7,-34]],'#c9d0d6');}line(36,0,76,0,3,'#5d4127');line(36,16,76,16,3,'#5d4127');
  for(const[x,c]of[[-46,'#a8262b'],[-22,'#2f5a8a'],[2,'#a8262b']]){oval(x,-2,8,8,'#5d4127');oval(x,-2,6.5,6.5,c);oval(x,-2,2,2,'#e8c455');}
  rect(-74,22,24,10,'#3f4248',2);rect(-70,14,16,9,'#55595f',2);}
 if(k==='magara'){oval(0,24,70,16,'#0004');poly([[-70,24],[-52,-40],[-10,-62],[40,-54],[70,-10],[72,24]],'#8b8d86');poly([[-52,-40],[-10,-62],[40,-54],[10,-30]],'#adafa6');oval(4,10,26,22,'#1d1712');rect(-22,10,52,14,'#1d1712');oval(-46,20,8,5,'#ff9a30');oval(-46,18,4,3,'#ffe27a');}
 if(k==='saz'){oval(0,26,58,14,'#0004');rect(-40,-10,80,36,'#b98e5c',10);poly([[-50,-8],[0,-64],[50,-8]],'#d3ac4c');for(let i=-40;i<40;i+=8)line(i,-8,i*.2,-56,1,'#8f7430');rect(-9,2,18,24,'#4a3420',8);}
 if(k==='kerpic'){oval(0,28,64,14,'#0004');rect(-48,-22,96,48,lin(-48,0,48,0,'#c9a27a','#9a7652'),4);rect(-52,-28,104,8,'#8a6b4a',2);rect(-10,2,20,24,'#4a3420',3);rect(-36,-8,14,12,'#2a1c12',2);rect(22,-8,14,12,'#2a1c12',2);for(let i=-44;i<48;i+=16)rect(i,-34,6,7,'#6b4a2e');}
 if(k==='tasev'){oval(0,28,64,14,'#0004');rect(-46,-20,92,46,'#9a958a',3);for(let r_=0;r_<4;r_++)for(let c_=0;c_<6;c_++)rect(-44+c_*15+(r_%2)*7,-18+r_*11,13,9,r_%2?'#aaa59a':'#8d887e',2);poly([[-54,-18],[0,-56],[54,-18]],'#c9a24a');for(let i=-48;i<48;i+=8)line(i,-18,i*.15,-50,1,'#8f7430');rect(-10,2,20,24,'#4a3420',3);rect(-34,-6,12,10,'#2a1c12',2);}
 if(k==='ahsap'){oval(0,28,66,14,'#0004');rect(-48,-22,96,48,'#efe4cc',2);for(const x of[-48,-16,16,44])rect(x,-22,4,48,'#5a3a22');rect(-48,-22,96,4,'#5a3a22');rect(-48,0,96,4,'#5a3a22');line(-46,-18,-18,0,3,'#5a3a22');line(18,-18,46,0,3,'#5a3a22');poly([[-56,-20],[0,-62],[56,-20]],'#7a3a26');poly([[-56,-20],[0,-62],[-10,-20]],'#8d4630');rect(-10,6,20,20,'#4a3420',2);rect(-36,6,12,10,'#2f4a6b',1);rect(24,6,12,10,'#2f4a6b',1);}
 if(k==='tugla'){oval(0,28,66,14,'#0004');rect(-48,-26,96,52,'#a8503a',2);for(let r_=0;r_<6;r_++)line(-48,-20+r_*8,48,-20+r_*8,.8,'#8a3a28');poly([[-54,-24],[0,-58],[54,-24]],'#4a4a50');rect(26,-62,10,22,'#7a3a2a');for(const x of[-36,20])rect(x,-12,14,14,'#e8e0c8',1),rect(x+2,-10,10,10,'#3d5a72',1);rect(-8,4,16,22,'#3a2a1a',2);}
 if(k==='apartman'){oval(4,32,62,14,'#0004');rect(-44,-96,88,124,'#e6dccb',3);rect(-44,-100,88,6,'#9a9488');for(let j=0;j<5;j++)for(let i=0;i<4;i++){rect(-38+i*21,-90+j*22,14,13,'#3d5a72',1);rect(-39+i*21,-77+j*22,16,2,'#bfb5a3');}rect(-10,6,20,22,'#5a4a3a',2);rect(28,-110,6,14,'#9aa3aa');}
 if(k==='akilli'){oval(0,30,68,14,'#0004');rect(-54,-20,108,48,'#f4f6f8',6);rect(-50,-14,62,34,'#7fbfdc',3);line(-19,-14,-19,20,2,'#f4f6f8');rect(18,-50,40,32,'#e8ecef',4);rect(-58,-26,116,8,'#2a2f35',3);for(let i=0;i<4;i++){const p_=[[-52+i*26,-34],[-30+i*26,-34],[-34+i*26,-26],[-56+i*26,-26]];poly(p_,'#223a63');}oak(64,14,.45,1);rect(24,0,22,28,'#3a3f45',3);}
 if(k==='kubbe'){oval(0,28,66,14,'#0004');g.beginPath();g.ellipse(0,24,60,58,0,Math.PI,0);g.fillStyle=lin(-60,0,60,0,'#f4f7fa','#b9c4cc');g.fill();rect(-60,20,120,6,'#7fd3ff',3);g.beginPath();g.ellipse(0,24,22,30,0,Math.PI,0);g.fillStyle='#3a6d8a';g.fill();oval(28,-10,8,6,'#9fe6ff');}
 if(k==='sefates'){oval(0,30,60,14,'#0004');for(let i=0;i<8;i++){const a=i/8*Math.PI*2;oval(Math.cos(a)*34,14+Math.sin(a)*12,7,5,'#8b8d86');}for(let i=0;i<4;i++)line(-14+i*9,22,i*3-4,0,4,'#5d3d20');oval(0,8,14,16,'#ff8a2a');oval(0,12,8,10,'#ffd95a');line(48,30,48,-60,5,'#6b4626');oval(48,-64,10,12,'#c9a074');poly([[38,-40],[58,-40],[48,-20]],'#a8262b');}
 if(k==='kerpich'){oval(0,30,80,16,'#0004');rect(-66,-26,132,56,'#c9a074',4);rect(-66,-34,132,10,'#a88454',3);for(let i=-60;i<64;i+=14)oval(i,-30,3,3,'#6b4626');rect(-16,0,32,30,'#4a3420',4);for(const x of[-46,34])rect(x,-10,14,12,'#3a2a1a',2);rect(-30,-54,60,22,'#c9a074',3);rect(-30,-58,60,6,'#a88454',2);line(58,30,58,-80,4,'#6b4626');poly([[60,-80],[84,-72],[60,-64]],'#a8262b');for(let i=0;i<3;i++)rect(-80+i*9,14-i*9,8,8,'#b98e5c',1);}
 if(k==='meclis'){oval(0,30,76,16,'#0004');rect(-60,-14,120,42,'#b98e5c',12);poly([[-72,-12],[0,-78],[72,-12]],'#c99d3f');for(let i=-60;i<62;i+=10)line(i,-12,i*.15,-70,1,'#8f7430');rect(-12,2,24,26,'#4a3420',10);line(64,30,64,-70,4,'#6b4626');poly([[66,-70],[90,-62],[66,-54]],'#a8262b');}
 if(k==='saray'){oval(8,34,80,16,'#0004');rect(-62,-36,124,66,lin(-62,0,62,0,'#d8cfbb','#a89e88'),3);for(let i=-62;i<62;i+=16)rect(i,-46,10,12,'#c8bea8');for(const x of[-70,70]){rect(x-12,-70,24,100,'#cfc5ae',2);poly([[x-16,-70],[x,-96],[x+16,-70]],'#7a2230');}rect(-14,0,28,30,'#4a3420',14);line(0,-46,0,-90,3,'#ddd');poly([[2,-90],[28,-82],[2,-74]],'#c62f24');}
 if(k==='komuta'){oval(0,32,60,14,'#0004');rect(-30,-100,60,130,lin(-30,0,30,0,'#cfe3ee','#6f8fa3'),6);for(let j=0;j<6;j++)rect(-24,-92+j*18,48,10,'#7fd3ff',2);poly([[-30,-100],[0,-130],[30,-100]],'#9fb3c2');line(0,-130,0,-150,2,'#ddd');oval(0,-152,4,4,'#ff4a3a');rect(-60,14,30,16,'#9fb3c2',4);rect(30,14,30,16,'#9fb3c2',4);}
 if(k==='ates'){oval(0,24,40,10,'#0004');for(let i=0;i<8;i++){const a=i/8*Math.PI*2;oval(Math.cos(a)*24,14+Math.sin(a)*8,6,4,'#8b8d86');}for(let i=0;i<3;i++)line(-12+i*10,18,i*4-4,0,4,'#5d3d20');oval(0,4,12,14,'#ff8a2a');oval(0,8,7,8,'#ffd95a');line(-40,24,-40,-4,3,'#5d4127');line(40,24,40,-4,3,'#5d4127');line(-44,-6,44,-6,2,'#5d4127');rect(-8,-14,16,10,'#8a5a2e',3);}
 if(k==='avkamp'){oval(0,26,60,14,'#0004');poly([[-46,24],[-20,-44],[6,24]],'#a8835a');poly([[-20,-44],[6,24],[-12,24]],'#8a6b40');line(-20,-44,-26,-56,2,'#5d4127');line(-20,-44,-14,-56,2,'#5d4127');line(22,24,22,-30,3,'#5d4127');line(48,24,48,-30,3,'#5d4127');line(20,-26,50,-26,3,'#5d4127');rect(26,-24,16,22,'#c9a074',3);for(let i=0;i<3;i++)line(28+i*5,8,34+i*5,-30,2,'#7a5530');}
 if(k==='toplama'){oval(0,24,64,14,'#0004');for(const[x,y,r]of[[-34,0,22],[10,-6,26],[40,6,18]]){oval(x,y,r,r*.8,'#3f7a32');for(let i=0;i<6;i++)oval(x+Math.cos(i*1.7)*r*.6,y+Math.sin(i*1.7)*r*.5,3.5,3.5,i%2?'#a8262b':'#5a2a6a');}rect(-10,14,26,12,'#8a5a2e',4);}
 if(k==='fuzyon'){oval(0,30,70,16,'#0004');rect(-56,-20,112,48,'#dfe6ea',8);g.beginPath();g.ellipse(0,-20,44,40,0,Math.PI,0);g.fillStyle='#c9d4db';g.fill();oval(0,-36,16,16,'#7fd3ff');oval(0,-36,9,9,'#ffffff');for(const x of[-40,40])rect(x-6,-60,12,40,'#9aa3aa',3);}
 if(k==='dikey'){oval(0,30,50,14,'#0004');rect(-34,-110,68,140,'#e8edf0',4);for(let j=0;j<7;j++){rect(-30,-104+j*19,60,12,'#7fbf3f',2);for(let i=0;i<5;i++)oval(-24+i*12,-98+j*19,3,3,i%2?'#d6362a':'#3f8a3f');}}
 if(k==='uzay'){oval(0,30,74,16,'#0004');rect(-70,14,140,16,'#9aa3aa',3);for(const x of[-44,44])rect(x-5,-90,10,104,'#7d858c',2);if(S.over!=='stars'){rect(-12,-110,24,124,'#f4f7fa',10);poly([[-12,-110],[0,-138],[12,-110]],'#c0392b');poly([[-12,6],[-24,16],[-12,-14]],'#c0392b');poly([[12,6],[24,16],[12,-14]],'#c0392b');}}
 if(k==='alpcadir'){oval(0,28,66,15,'#8a744c55');yurt(-8,26,92,'#cbb58a','#3f5a3a');
  line(-8,-30,-8,-74,2.5,'#5d4127');poly([[-6,-74],[20,-66],[-6,-57]],'#c62f24');
  for(let i=0;i<4;i++){line(44+i*7,28,41+i*7,-38,2.5,'#5d4127');poly([[39+i*7,-38],[41+i*7,-50],[43+i*7,-38]],'#b9c0c6');}line(38,2,70,2,3,'#5d4127');line(38,16,70,16,3,'#5d4127');
  for(const[x,c]of[[-58,'#a8262b'],[-42,'#2f5a8a']]){oval(x,16,9.5,9.5,'#5d4127');oval(x,16,8,8,c);oval(x,16,2.6,2.6,'#e8c455');}}
 if(k==='kulube'){house(-8,22,82,'#b8a179','#5b6b3a','#333f22');line(48,24,48,-62,3,'#d8d8d8');poly([[50,-62],[80,-55],[50,-44]],'#c62f24');for(let i=0;i<3;i++)line(-62+i*7,26,-56+i*7,-6,2.5,'#4a2f17');}
 if(L>1&&k!=='ev')upDeco(k,L);}
 if(plus)plusDeco();
 g=old;sprites[key0]=c;return c;
}
// ---- zemin: bir kez üretilir, ekrandaki karolar piksel yoğunluğuna göre keskin çizilir ----
const MAPS={
 nehir:{n:tr('Nehir vadisi'),e:'🏞️',d:tr('Dengeli: nehir, çayır ve seyrek koru.'),tm:1,gr:.1,fm:1,rm:1,base:'#678b43',bc:null},
 orman:{n:tr('Sık orman'),e:'🌲',d:tr('Yoğun ağaçlık, az tarla alanı; saklanacak yer çok.'),tm:2.3,gr:-.7,fm:.55,rm:1,base:'#4f7a3a',bc:['90,140,60','56,96,40','110,120,64','70,112,48']},
 deniz:{n:tr('Kıyı ve takımada'),e:'🌊',d:tr('Tek denizli harita: geniş kıyı, adalar, liman, gemiler ve deniz savaşları.'),tm:1,gr:.15,fm:1,rm:1,base:'#6f9147',bc:null,sea:1},
 bozkir:{n:tr('Bozkır'),e:'🌾',d:tr('Açık ova: ağaç az, tarla alanı geniş, taşlık.'),tm:.18,gr:.7,fm:1.5,rm:1.8,base:'#9a9a55',bc:['170,160,84','140,140,70','186,170,96','126,132,64']},
 // yalnız 3. sürüm haritalarda (js/cografya.js)
 dag:{n:'',e:'',d:'',v3:1,tm:.9,gr:.2,fm:.7,rm:1.7,base:'#6d8446',bc:['128,140,86','92,112,62','150,140,96','104,122,66']},ova:{n:'',e:'',d:'',v3:1,tm:.55,gr:.4,fm:1.4,rm:.6,base:'#789a48',bc:['146,170,84','108,140,60','164,164,86','120,148,64']},karma:{n:'',e:'',d:'',v3:1,tm:1,gr:.1,fm:1,rm:1.1,base:'#698c45',bc:null}};
const applyMap=(k,sd)=>{MAPK=MAPS[k]?k:'nehir';MSEED=sd||11;};
let terrain=null,TD=null,NOPROPS=false; // NOPROPS: 3D zemini boyanırken ağaç ve kaya çizilmez (3D'de gerçek model olurlar)
const TB=512,TSB=.3,tiles=new Map(),TILE_BUDGET=10e6;let tilePx=0;
const bkey=(x,y)=>Math.floor((x-X0)/TB)+','+Math.floor((y-Y0)/TB);
const BC=['126,160,72','74,112,48','150,140,80','90,128,55'],FC=[['#c9a84e','#a8862f'],['#8a6540','#6b4a2e'],['#7fa845','#5d8530'],['#b7b05a','#918a38']];
const yolda=(x,y)=>typeof yolUstu!=='undefined'&&!!S&&S.diff!==null&&(yolUstu(x,y)||!!S.gv&&S.gv.Y.some(q=>q.ag&&Math.abs(q.x-x)<q.ag+22&&Math.abs(q.y-y)<q.ag+12)||!!S.yl&&S.yl.L.some(q=>Math.abs(q.x-x)<560&&Math.abs(q.y-y)<440&&q.yer.some(p=>Math.abs(p[0]-x)<62&&Math.abs(p[1]-y)<56))); // kervan yolunun üstünde ağaç, kaya olmaz (js/yer.js)
function genTerrain(){
 seed=MSEED;const MP=MAPS[MAPK],T={blobs:[],grass:[],peb:[],flo:[],fields:[],trees:[],rocks:[]};
 geoGen();const rx=()=>X0+R()*WW,ry=()=>Y0+R()*WH,wet=(x,y,m)=>GEOV===3?c3Yak(x,y,m+7)||!!inLake(x,y,m)||!!onMount(x,y,m*.5)||c3Bat(x,y,m-12):Math.abs(x-riverX(y))<55+m||x<1440&&Math.abs(y-cy(x))<39+m||!!inLake(x,y,m)||!!onMount(x,y,m*.5);
 for(let i=0;i<6500;i++){const x=rx(),y=ry();T.blobs.push([x,y,40+R()*120,i%4]);}
 for(let i=0;i<90000;i++){const x=rx(),y=ry();T.grass.push([x,y,R()*4-2,-3-R()*5,i%2]);}
 for(let i=0;i<500&&GEOV!==3;i++){const x=X0+R()*(1400-X0),y=cy(x)+(i%2?1:-1)*(34+R()*9);T.peb.push([x,y,3+R()*5,2+R()*3,i%3?'#9a958a':'#7d7563']);}
 for(let i=0;i<13000;i++){const x=rx(),y=ry();if(wet(x,y,8))continue;T.flo.push([x,y,1.8+R()*2.8,1.2+R()*2,i%9?'#7d7563':['#f2e86d','#fff','#d96b9a'][i%3]]);}
 const roads=[];for(const r of RPOS)if(sameCont(r)&&Math.hypot(r.x-HOME.x,r.y-HOME.y)<9000)for(let i=0;i<=160;i++)roads.push(roadAt(r,i/160));
 // sahipsiz tarla yok: köy dışındaki boş araziler koru ve kayalıktır (kayalıklar ağaçların arasında küme küme)
 const fields=T.fields,outcrop=(cx,cy_,d0,d1,n)=>{for(let i=0,m=0;i<n*8&&m<n;i++){const a=R()*7,d=d0+R()*(d1-d0),x=cx+Math.cos(a)*d*1.4,y=cy_+Math.sin(a)*d*.85;
   if(inB(x,y,forBox())||wet(x,y,60)||!land(x,y)||roads.some(p=>Math.abs(x-p.x)<90&&Math.abs(y-p.y)<90)||RPOS.some(r=>Math.hypot(x-r.x,y-r.y)<330))continue;
   m++;const k=4+Math.floor(R()*5);for(let j=0;j<k;j++){const t=[x+(R()-.5)*90,y+(R()-.5)*55,8+R()*16];if(!yolda(t[0],t[1]))T.rocks.push(t);}}};
 for(const r of RPOS)outcrop(r.x,r.y,360,620,2);outcrop(HOME.x,HOME.y,700,1300,Math.round(8*MP.rm));
 const trees=[];
 for(let i=0;i<(WORLD?60000:26000)*Math.max(1,MP.tm)&&trees.length<(WORLD?12000:8000)*MP.tm;i++){const x=rx(),y=ry();if(!land(x,y))continue;
  if(inB(x,y,forBox()))continue; // köyün çevresindeki korular gerçek (S.res), zemine çizilmez
  if(!woody(x,y)&&R()>.04)continue; // korular ve çayırlar
  if(wet(x,y,40)||GEOV!==3&&x<1440&&y>cy(x)&&y<cy(x)+120)continue;
  if(RPOS.some(r=>rvClear(x,y,r))||fields.some(f=>x>f[0]-20&&x<f[0]+f[2]+20&&y>f[1]-10&&y<f[1]+f[3]+40))continue;
  if(roads.some(p=>Math.abs(x-p.x)<60&&Math.abs(y-p.y)<80))continue;
  trees.push([x,y,i]);}
 const kiyi=(x,y,m)=>wetAt(x,y)||wetAt(x-m,y)||wetAt(x+m,y)||wetAt(x,y-m)||wetAt(x,y+m); // kökü suda ya da kıyının üstünde kalan ağaç ve kaya çizilmez
 for(const[x,y,i]of trees.sort((a,b)=>a[1]-b[1])){const o=[x,y,i%3?1:0,i%3?.8+R()*.6:.8+R()*.5];if(!kiyi(x,y,26)&&!yolda(x,y))T.trees.push(o);}
 T.rocks=T.rocks.filter(t=>!kiyi(t[0],t[1],t[2]*.9));
 for(let i=0;i<(WORLD?900:420)*MP.rm;i++){const x=rx(),y=ry(),r=6+R()*16;if(!land(x,y)||wet(x,y,20)||inB(x,y,forBox())||RPOS.some(q=>rvClear(x,y,q))||kiyi(x,y,r*.9)||yolda(x,y))continue;T.rocks.push([x,y,r]);}
 // her öğe merkezine göre bir kovaya düşer; karo çizerken yalnız komşu kovalara bakılır
 if(GEOV===3)bolArazi(T);
 T.b={};for(const n of['blobs','grass','peb','flo','fields','trees','rocks']){const M=new Map();T[n].forEach((it,k)=>{const key=n==='fields'?bkey(it[0]+it[2]/2,it[1]+it[3]/2):bkey(it[0],it[1]);let a=M.get(key);if(!a)M.set(key,a=[]);a.push(k);});T.b[n]=M;}
 return T;
}
function paintTerrain(rc){
 const T=TD,pick=n=>{if(!rc)return T[n].map((_,k)=>k);const out=[],B=T.b[n],i0=Math.floor((rc[0]-X0)/TB)-1,i1=Math.floor((rc[2]-X0)/TB)+1,j0=Math.floor((rc[1]-Y0)/TB)-1,j1=Math.floor((rc[3]-Y0)/TB)+1;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const a=B.get(i+','+j);if(a)for(const k of a)out.push(k);}return out.sort((a,b)=>a-b);};
 const MPc=MAPS[MAPK],BCm=MPc.bc||BC;g.fillStyle=MPc.base;g.fillRect(X0,Y0,WW,WH);
 for(const k of pick('blobs')){const[x,y,r,c]=T.blobs[k],q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+BCm[c]+',.45)');q.addColorStop(1,'rgba('+BCm[c]+',0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);}
 const gl=pick('grass');g.lineWidth=1.5;g.lineCap='round';
 for(const p of[0,1]){g.strokeStyle=p?'#8fb357aa':'#41662eaa';g.beginPath();for(const k of gl){const t=T.grass[k];if(t[4]!==p)continue;g.moveTo(t[0],t[1]);g.lineTo(t[0]+t[2],t[1]+t[3]);}g.stroke();}
 if(NOPROPS||GEOV===3){natWater(rc);}else{
 const river=(w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();for(let y=Y0-40;y<=Y1+40;y+=30)y<Y0?g.moveTo(riverX(y),y):g.lineTo(riverX(y),y);g.stroke();};
 if(!WORLD||!SEA()){river(108,'#a89668');river(84,'#3f7f8f');river(52,'#35708a');river(3,'#a9d8e033');}else{g.save();g.beginPath();g.rect(X0+4000,-2200,9000,6000);g.clip();river(108,'#a89668');river(84,'#3f7f8f');river(52,'#35708a');g.restore();}
 creek(78,'#a89668');creek(60,'#4a93a0');creek(34,'#3a7d92');
 if(SEA()){const cs=rc?50:150,x0=rc?rc[0]:X0,y0=rc?rc[1]:Y0,x1=rc?rc[2]:X1,y1=rc?rc[3]:Y1;
  for(let y=y0;y<y1;y+=cs)for(let x=x0;x<x1;x+=cs){const v=landV(x+cs/2,y+cs/2);const R_=cs*.78;if(v<=0){g.fillStyle=v<-.25?'#1f5a7a':v<-.08?'#2a6d8c':'#3f8aa3';g.beginPath();g.arc(x+cs/2,y+cs/2,R_,0,7);g.fill();}else if(v<.035){g.fillStyle='#d8c38a';g.beginPath();g.arc(x+cs/2,y+cs/2,R_,0,7);g.fill();}}}
 }
 // göller: kumsal, su, derinlik; kenarında saz
 for(const l of LAKES){const sh=(m,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,f=1+.08*Math.sin(3*a+l.w)+.05*Math.sin(5*a+l.w*2),x=l.x+Math.cos(a)*(l.rx*f+m),y=l.y+Math.sin(a)*(l.ry*f+m);i?g.lineTo(x,y):g.moveTo(x,y);}g.fill();};
  const u3=NOPROPS&&window.R3&&R3.on;if(u3){/* kumsal yer yer daralır, yer yer açılır */const ks=(m,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<=72;i++){const a=i/72*Math.PI*2,f=1+.08*Math.sin(3*a+l.w)+.05*Math.sin(5*a+l.w*2),e=m*Math.max(.1,.75+.9*Math.sin(a*2+l.w*3)*Math.sin(a*5+l.w)+.35*Math.sin(a*11+l.w*5)),x=l.x+Math.cos(a)*(l.rx*f+e),y=l.y+Math.sin(a)*(l.ry*f+e);i?g.lineTo(x,y):g.moveTo(x,y);}g.fill();};ks(40,'#7d8a4c55');ks(24,'#a39567aa');ks(13,'#b7a57ccc');ks(5,'#94855c');}else{sh(26,'#a89668');sh(12,'#7f9a5a');}if(u3){/* 3B: derinlik yumuşak artar */for(let i=0;i<=34;i++){const t=i/34,m=(p,q)=>Math.round(p+(q-p)*Math.pow(t,.75));sh(-l.ry*.86*t,'rgb('+m(92,40)+','+m(150,94)+','+m(162,122)+')');}}else{sh(0,'#3f7f8f');sh(-l.ry*.35,'#35708a');sh(-l.ry*.7,'#2f6680');}
  for(let i=0;i<14;i++){const a=i*.83+l.w,x=l.x+Math.cos(a)*l.rx*1.02,y=l.y+Math.sin(a)*l.ry*1.02;for(let k=-1;k<=1;k++)line(x+k*4,y,x+k*6,y-16-((i+k)%3)*4,2,'#5f7a3a');}
  if(!u3)oval(l.x-l.rx*.3,l.y-l.ry*.3,l.rx*.18,l.ry*.07,'#a9d8e044');}
 // dağlar: 3B'de gerçek koni olurlar, zeminde yalnız eteği boyanır
 for(const q of [...MOUNTS].sort((a,b)=>a.y-b.y)){oval(q.x,q.y+q.r*.25,q.r*1.25,q.r*.55,'#7a7058aa');if(NOPROPS){oval(q.x,q.y,q.r*1.05,q.r*.6,'#8a8068');continue;}
  const top={x:q.x,y:q.y-q.h},L={x:q.x-q.r,y:q.y+q.r*.3},Rr={x:q.x+q.r,y:q.y+q.r*.3},M={x:q.x+q.r*.1,y:q.y+q.r*.35};
  poly([[L.x,L.y],[top.x,top.y],[M.x,M.y]],'#9a9078');poly([[M.x,M.y],[top.x,top.y],[Rr.x,Rr.y]],'#6f6652');
  if(q.h>200){const s=.3;poly([[top.x+(L.x-top.x)*s,top.y+(L.y-top.y)*s],[top.x,top.y],[top.x+(M.x-top.x)*s,top.y+(M.y-top.y)*s]],'#f4f6f8');poly([[top.x+(M.x-top.x)*s,top.y+(M.y-top.y)*s],[top.x,top.y],[top.x+(Rr.x-top.x)*s,top.y+(Rr.y-top.y)*s]],'#cfd8de');}}
 for(const k of pick('peb')){const[x,y,a,b,c]=T.peb[k];if(GEOV!==3&&NOPROPS&&Math.abs(x-riverX(y))<75)continue;oval(x,y,a,b,c);}
 {const sp=[];if(RPOS.length&&HOME.x<9e4)sp.push([spoke(HOME),520]);for(const r of RPOS)if(sameCont(r))sp.push([spoke(r),240]);
  for(const[w,c]of[[42,'#8d7449'],[32,'#b0925f']])for(const[s,cut]of sp){g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.beginPath();let st=false;for(let i=0;i<=90;i++){const q=bez(s,i/90);if(!st&&Math.hypot(q.x-s.a.x,q.y-s.a.y)<cut)continue;st?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y);st=true;}g.stroke();
   /* yol köye doğru daralıp çimene karışır: ortada küt bitmez */g.lineCap='butt';let o=null;for(let i=0;i<=360;i++){const q=bez(s,i/360),d=Math.hypot(q.x-s.a.x,q.y-s.a.y)/cut;if(d>1.25)break;if(d>.5&&o){const k=Math.min(1,(d-.5)/.5);g.globalAlpha=k<1?k*k*.95:1;g.lineWidth=w*(.3+.7*k);g.beginPath();g.moveTo(o.x,o.y);g.lineTo(q.x,q.y);g.stroke();}o=q;}g.globalAlpha=1;}}
 bridge();
 for(const k of pick('flo')){const[x,y,a,b,c]=T.flo[k];oval(x,y,a,b,c);}
 for(const k of pick('fields')){const[x,y,w,h,ci]=T.fields[k],c=FC[ci];rect(x,y,w,h,c[0],6);for(let ry_=y+7;ry_<y+h-3;ry_+=11)line(x+5,ry_,x+w-5,ry_,4,c[1]);g.strokeStyle='#5d412766';g.lineWidth=3;g.strokeRect(x,y,w,h);}
 if(!NOPROPS)for(const k of pick('trees')){const[x,y,p,s]=T.trees[k];p?pine(x,y,s):oak(x,y,s);}
 if(!NOPROPS)for(const k of pick('rocks')){const[x,y,r]=T.rocks[k];oval(x+6,y+5,r,r*.55,'#0004');poly([[x-r,y],[x-r*.4,y-r*.8],[x+r*.5,y-r*.6],[x+r,y],[x,y+r*.4]],'#8b8d86');poly([[x-r,y],[x-r*.4,y-r*.8],[x,y-r*.1]],'#adafa6');}
 for(const r of RPOS)oval(r.x,r.y+20,200,130,'#a88c5b88');
}
// 3B zemin: genişliği değişen, kıvrımlı kıyılı akarsu; kademeli kumsal ve deniz derinliği
let SEAC=null,SEAK='';
function natWater(rc){if(GEOV===3)c3Boya(rc);const vr=(t,p)=>1+.17*Math.sin(t*.0093+p)+.1*Math.sin(t*.0231+p*2.3)+.05*Math.sin(t*.061+p*3.1);
 const band=(pt,t0,t1,w,col,p)=>{g.fillStyle=col;g.beginPath();for(let t=t0;t<=t1;t+=14){const q=pt(t,-w*vr(t,p));t===t0?g.moveTo(q[0],q[1]):g.lineTo(q[0],q[1]);}for(let t=t1;t>=t0;t-=14){const q=pt(t,w*vr(t,p+1.7));g.lineTo(q[0],q[1]);}g.closePath();g.fill();};
 const rv=(y,o)=>[riverX(y)+o,y],ck=(x,o)=>[x,cy(x)+o];let xe=1440;for(let x=300;x<1460;x+=14)if(x>=riverX(cy(x))){xe=x;break;}
 const wsea=WORLD&&SEA(),R_=(w,col)=>{if(wsea){g.save();g.beginPath();g.rect(X0+4000,-2200,9000,6000);g.clip();}band(rv,Y0-40,Y1+40,w,col,.6);if(wsea)g.restore();},C_=(w,col)=>band(ck,X0-42,xe,w,col,2.1);
 for(const[a,b,col]of[[72,56,'#7d8a4c66'],[62,47,'#a39567aa'],[55,41,'#b7a57c'],[49,35.5,'#94855c'],[45.5,32.5,'#6f7a62'],...Array.from({length:15},(_,i)=>{const t=i/14,m=(p,q)=>Math.round(p+(q-p)*Math.pow(t,.8));return[43-t*33,30.5-t*26,'rgb('+m(92,40)+','+m(150,96)+','+m(162,124)+')'];})]){if(GEOV===3)break;C_(b,col);R_(a,col);}
 if(!SEA())return;const st=26,k=MAPK+C3P.sek+GEOV+'|'+MSEED+'|'+X0+'|'+WW+'|'+HOME.x+','+HOME.y;if(SEAK!==k){SEAK=k;const nx=Math.min(700,Math.ceil(WW/st)),ny=Math.min(700,Math.ceil(WH/st)),c_=mk(nx,ny),x=c_.getContext('2d'),im=x.createImageData(nx,ny),L=[[-.45,20,66,96],[-.2,38,98,130],[-.07,58,140,158],[0,98,182,184],[.012,150,176,150],[.03,214,196,148],[.06,220,203,156]];
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const X=X0+(i+.5)*WW/nx,Y=Y0+(j+.5)*WH/ny,v=landV(X,Y)+.012*Math.sin(X*.021+Y*.013)+.008*Math.sin(X*.05-Y*.04),o=(j*nx+i)*4;let q=0;while(q<L.length-2&&v>L[q+1][0])q++;const a=L[q],b=L[q+1],t=Math.max(0,Math.min(1,(v-a[0])/(b[0]-a[0])));for(let z=0;z<3;z++)im.data[o+z]=a[z+1]+(b[z+1]-a[z+1])*t;im.data[o+3]=v>.12?0:v>.06?255*(1-(v-.06)/.06):255;}
  x.putImageData(im,0,0);SEAC=c_;}
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(SEAC,X0,Y0,WW,WH);}
// yolda yeni yapı yeri açılınca: 3D'de yalnız oradaki ağaç ve kayalar kalkar, bütün arazi yeniden kurulmaz (telefonda takılırdı)
function araziKes(){terrain=null;tiles.clear();tilePx=0;if(!TD||!(window.R3&&R3.agacKes&&R3.active())){TD=null;return;}let n=0;for(const t of TD.trees)if(t[3]&&yolda(t[0],t[1])){t[3]=0;n++;}for(const t of TD.rocks)if(t[2]&&yolda(t[0],t[1])){t[2]=0;n++;}if(!R3.agacKes(n))TD=null;}
function buildTerrain(){TGEN++;TD=genTerrain();const ts=WORLD||GEOV===3?.1:TSB;terrain=mk(Math.round(WW*ts),Math.round(WH*ts));const old=g;g=terrain.getContext('2d');g.scale(ts,ts);g.translate(-X0,-Y0);paintTerrain(null);g=old;}
function renderTile(i,j,s){const x0=X0+i*TB-2,y0=Y0+j*TB-2,n=Math.ceil((TB+4)*s),c=mk(n,n),old=g;g=c.getContext('2d');g.scale(n/(TB+4),n/(TB+4));g.translate(-x0,-y0);paintTerrain([x0,y0,x0+TB+4,y0+TB+4]);g=old;
 const t={c,px:n*n};tiles.set(i+','+j+','+s,t);tilePx+=t.px;return t;}
// Görünen zemin bir arka plan tuvaline çizilir (bütün grafik ayarlarında); kamera, zoom, ekran ya da karolar değişmedikçe her karede tek resim basılır.
let BGC=null,BGK='',BGT=null,TGEN=0;
function drawTerrain(){
 const W=cv.width,H=cv.height;if(!BGC||BGC.width!==W||BGC.height!==H){BGC=mk(W,H);BGK='';}
 const key=cam.x.toFixed(2)+'|'+cam.y.toFixed(2)+'|'+cam.z.toFixed(5)+'|'+DPR+'|'+W+'|'+H+'|'+tiles.size+'|'+TGEN;
 if(key!==BGK||BGT!==terrain){const old=g,T=old.getTransform();g=BGC.getContext('2d');g.setTransform(1,0,0,1,0,0);g.fillStyle='#24361c';g.fillRect(0,0,W,H);g.setTransform(T);
  try{drawTerrainVec();}finally{g=old;}BGK=cam.x.toFixed(2)+'|'+cam.y.toFixed(2)+'|'+cam.z.toFixed(5)+'|'+DPR+'|'+W+'|'+H+'|'+tiles.size+'|'+TGEN;BGT=terrain;}
 const T=g.getTransform();g.setTransform(1,0,0,1,0,0);g.drawImage(BGC,0,0);g.setTransform(T);}
function drawTerrainVec(){
 g.drawImage(terrain,X0,Y0,WW,WH);
 const v=cam.z*DPR;if(v<.4)return;
 const s=v<=.6?.5:v<=1.2?1:v<=2.6?2:3,hw=VW/2/cam.z,hh=VH/2/cam.z,
  i0=Math.max(0,Math.floor((cam.x-hw-X0)/TB)),i1=Math.min(Math.ceil(WW/TB)-1,Math.floor((cam.x+hw-X0)/TB)),
  j0=Math.max(0,Math.floor((cam.y-hh-Y0)/TB)),j1=Math.min(Math.ceil(WH/TB)-1,Math.floor((cam.y+hh-Y0)/TB));
 let made=0;
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const key=i+','+j+','+s;let t=tiles.get(key);
  if(t){tiles.delete(key);tiles.set(key,t);}
  else if(made<2){t=renderTile(i,j,s);made++;TGEN++;}           // karede en çok iki yeni karo: akıcılık bozulmaz
  else for(const s2 of[3,2,1,.5]){const t2=tiles.get(i+','+j+','+s2);if(t2){t=t2;break;}}
  if(t)g.drawImage(t.c,X0+i*TB-2,Y0+j*TB-2,TB+4,TB+4);}
 while(tilePx>TILE_BUDGET&&tiles.size>8){const[k,t]=tiles.entries().next().value;tiles.delete(k);tilePx-=t.px;}
}
const villageCache=new Map();

// komşu köyler zamanla büyür: çağ ve geçen günlerle ev sayısı artar
const RDEF=[[-70,-85],[75,-60],[-150,-15],[-85,15],[75,0],[150,50],[0,80],[-160,60],[140,-45],[-55,95],[-150,-95],[160,-110],[190,100],[-195,105]],RSPOT=new Map(),RMAX={orman:16,nehir:18,bozkir:20};
// komşu köyün ev yerleri: önce karakterine göre düzen, sonra çevreye doğru; suya düşen yerler atlanır (en az eski 14 yer kalır)
function rivalSpots(i){const r=RPOS[i],st=S.rv[i].strat,key=i+':'+st+':'+r.x+','+r.y+':'+MAPK+GEOV+MSEED;if(RSPOT.has(key))return RSPOT.get(key);
 const base=RLAY[st]||RDEF,ext=[];for(let y=-140;y<=110;y+=50)for(let x=-185;x<=185;x+=62){if(Math.abs(x)<70&&Math.abs(y)<55)continue;if(base.some(([a,b])=>Math.hypot(a-x,b-y)<56))continue;ext.push([x,y]);}
 ext.sort((a,b)=>Math.hypot(a[0],a[1]*1.5)-Math.hypot(b[0],b[1]*1.5));
 const okP=([dx,dy])=>{const x=r.x+dx,y=r.y+dy;return land(x,y)&&!wetAt(x,y)&&!wetAt(x,y+25)&&!wetAt(x+30,y)&&!wetAt(x-30,y)&&!(GEOV===3&&(onMount(x,y,30)||c3Yak(x,y,22)))&&!(GEOV!==3&&x<1440&&Math.abs(y-cy(x))<60);},all=[...base,...ext],f=all.filter(okP);
 if(f.length<14)f.push(...all.filter(p=>!okP(p)).slice(0,14-f.length));if(RSPOT.size>60)RSPOT.clear();RSPOT.set(key,f);return f;}
const rivalSize=i=>Math.min(RMAX[MAPK]||18,rivalSpots(i).length,Math.max(3,S.rv[i].ev));
const rivalPop=i=>S.rv[i].pop;
// komşu köyün düzeni karakterine göre: tüccar ızgara sokaklı çarşı, çiftçi yol boyu uzanan köy, savaşçı çitle çevrili halka, dengeli toplu köy
const RLAY={tuccar:[[-150,-75],[-75,-75],[75,-75],[150,-75],[-150,45],[-75,45],[75,45],[150,45],[-150,120],[150,120],[-75,120],[75,120],[-200,-10],[200,-10]],
 ciftci:[[-190,-55],[-120,-55],[-50,-55],[50,-55],[120,-55],[190,-55],[-190,45],[-120,45],[120,45],[190,45],[-50,45],[50,45],[-230,0],[230,0]],
 savasci:Array.from({length:14},(_,k)=>{const a=-Math.PI/2+k*Math.PI*2/14+.2;return[Math.round(Math.cos(a)*165),Math.round(Math.sin(a)*95)];})};
function villageSprite(e,sz,ag,st,vi){const CG=cag()&&ag>0,K=kab()&&e<=2,key=e+'_'+sz+(K?'k':'')+'_'+(st||'')+'_'+(CG?ag:0)+'_'+(vi??'');
 if(villageCache.has(key))return villageCache.get(key);
 const c=mk(480*SPR,340*SPR),old=g;g=c.getContext('2d');g.scale(SPR,SPR);g.translate(240,210);
 const put=(f,x,y,sc)=>{g.save();g.translate(x,y);g.scale(sc,sc);f();g.restore();};
 const BD=['#a8432f','#2f5a8a','#7a2230'],hut=(x,y,w)=>K?yurt(x,y,w*.85,'#ece2cc',BD[((x+300)|0)%3]):house(x,y,w,'#c9a87a','#8a7a4a','#5a4a2c'),tile=(x,y,w)=>K?yurt(x,y,w*.85,'#f2ead8',BD[((y+300)|0)%3]):house(x,y,w,'#f0e2c2','#b5523a','#7d2f22');
 const mosque=()=>{rect(-28,-18,52,30,'#e3dac4');oval(-2,-18,26,20,'#7f97a3');rect(22,-118,14,100,'#eee6d2',2);rect(18,-98,22,6,'#c9bda0',2);poly([[21,-118],[29,-148],[37,-118]],'#5f7784');};
 const spots=vi!=null?rivalSpots(vi):RLAY[st]||RDEF;
 const n=Math.min(spots.length,sz||5),RD=e>=3?'#8a8578':'#a8905f';
 // sokaklar ve çit (köyün düzeni)
 if(st==='tuccar'){line(-220,-15,220,-15,16,RD);line(0,-120,0,150,16,RD);rect(-46,-50,92,60,'#c9b48a',8);}
 else if(st==='ciftci')line(-250,-5,250,-5,16,RD);
 else if(st==='savasci'){g.strokeStyle='#6b4a2a';g.lineWidth=5;g.setLineDash([3,4]);g.beginPath();g.ellipse(0,0,215,135,0,0,7);g.stroke();g.setLineDash([]);line(0,135,0,200,14,RD);}
 else line(-60,200,0,40,14,RD);
 spots.slice(0,n).sort((a,b)=>a[1]-b[1]).forEach(([x,y],i)=>{
  if(CG&&!K){const sp=sprite(EVAGE[ag]||'ev:'+i%4),w=(ag>=8?.5:.62)*(1+(i%3)*.06);g.drawImage(sp,x-85*w,y-115*w,170*w,150*w);}
  else if(e===1)hut(x,y,56+i%3*6);else if(e===2)i%2?tile(x,y,66):hut(x,y,62);else if(e===3)tile(x,y,64+i%3*8);
  else put(()=>modernHouse(e===4?(i%2?3:4):(i%2?4:5)),x,y-20,.8);});
 if(CG&&!K){const sp=sprite(HALLK[Math.min(10,ag)-1]);g.drawImage(sp,-60,-80,120,106);if(ag>=5&&ag<=8)put(mosque,40,10,.7);}
 else if(K)put(()=>{yurt(0,10,92,'#f4ecd8','#a8262b');tug(56,10);},0,0,1);else if(e>=2)put(mosque,0,0,1);
 if(e>=3&&!(CG&&ag<7)){for(const x of[-190,190]){line(x,70,x,-20,4,'#5d4127');line(x-12,-14,x+12,-14,3,'#5d4127');}put(()=>vehicle('traktor',0,false),-20,120,.75);}
 if(e>=4)put(()=>vehicle('kamyonet',0,false),120,110,.75);
 if(e>=5){put(()=>{poly([[-4,0],[4,0],[2,-110],[-2,-110]],'#eef1f3');for(let j=0;j<3;j++){const a=.5+j*2.094;line(0,-110,Math.cos(a)*42,-110+Math.sin(a)*42,5,'#f7f9fa');}},205,0,1);panel(-215,110,40);panel(-165,110,40);}
 g=old;villageCache.set(key,c);if(villageCache.size>26)villageCache.delete(villageCache.keys().next().value);return c;
}
// komşu köyün hayatı: gezen köylüler, çocuklar, çoban ve tavuklar
const FOLK=['#a8503a','#3f6e9c','#b3872f','#7a5290','#3f8468','#8a3a4a'];
// ---- oyuncunun kendi oluşturduğu lider (muhtar, bey ya da hatun) ----
const TEN=['#f3cda6','#dca97e','#b98256','#8a5a3a'],SAC=['#1d1510','#4a2f1c','#9a6a3a','#c9c4bc'],GIY=['#7a2230','#2f4a6b','#3f5d34','#5a4632','#2b2b2b','#8a6a2a'];
const BAS={e:{fotr:tr('Fötr'),kasket:tr('Kasket'),kalpak:tr('Kalpak'),takke:tr('Takke'),bork:tr('Börk'),yok:tr('Başı açık')},k:{yemeni:tr('Yemeni'),basortu:tr('Başörtüsü'),hotoz:tr('Hotoz'),sapka:tr('Şapka'),yok:tr('Başı açık')}};
const BIYIK={yok:tr('Sinekkaydı'),biyik:tr('Bıyıklı'),sakal:tr('Sakallı')};
const LOOK0={g:'e',ten:1,sac:0,bas:'fotr',giy:0,biyik:'biyik'};
const ri=n=>Math.floor(Math.random()*n);
const rndLook=gn=>({g:gn,ten:ri(4),sac:ri(4),bas:pickR(Object.keys(BAS[gn])),giy:ri(6),biyik:pickR(Object.keys(BIYIK))});
// muhtar: oyuncunun seçtiği görünüşle, köylülerle aynı iri başlı biçimde çizilir
let PO=null;
function leader(x,y,s,walk,L,hit){L=L||LOOK0;const f=L.g==='k',b=L.bas,scarf=f&&(b==='yemeni'||b==='basortu');
 PO={skin:TEN[L.ten]??TEN[1],hair:SAC[L.sac]??SAC[0],top:hit?'#fff':GIY[L.giy]??GIY[0],bas:b,scarf,biyik:f?'yok':L.biyik};
 try{person(x,y,'#000','#000',s,walk,f,f?3:0);}finally{PO=null;}}
// ---- köylüler: iri başlı, köşeli, sevimli halk (8 giyim: ceketli, önlüklü kadın, çiftçi, öğretmen, usta, doktor, yaşlı amca, nine) ----
const SKIN='#f0b98a',SKIN2='#d99a6c';
const modernAge=()=>cag()?level()>=7:!kab()&&level()>=3;
function folkStyle(r,f,id){id=id||0;
 if(r==='korucu'||r==='atli'||r==='avci'||r==='av')return-1;
 if(r==='muhtar')return 0;if(r==='istek')return f?7:6;
 {const v=S&&S.asg&&S.asg.find(x=>x.id===id);if(v&&v.yas!=null?v.yas>=60:id%6===5)return f?7:6;} // yaşlılar
 if(['tarla','rencber','bostan','coban','ahir','arici','meyve','mandira'].includes(r))return f?1:2;
 if(['ocak','tasocak','madenocak','bakirocak','komurocak','altinocak','cevherocak','kazici','citci','demirci','oduncu','baltaci','topla','degirmen'].includes(r))return 4;
 if(r==='sifaci'||r==='astronot')return 5;if(r==='yazilim'||r==='harita'||r==='kervan'||r==='ozan')return f?3:0;if(r==='katip')return f?3:0;if(r==='zanaat'||r==='tamirci')return 4;
 if(r==='balik')return f?1:6;if(r==='pazar'||r==='davulcu')return f?3:0;
 return f?1:[0,2][id%2];}
const anySty=(k,f)=>f?[1,3,7,1][k%4]:[2,0,4,6,2][k%5];
// düşük grafikte köylü 3 duruşla (dur, sol adım, sağ adım) önbellekten basılır
function person(x,y,shirt,hat,s,walk,female,sty){if(!gfxLow||cam.z>1.1)return personVec(x,y,shirt,hat,s,walk,female,sty);
 const ph=Math.sin(walk||0),wq=walk?(ph>.33?1:ph<-.33?2:0):0,W=[0,Math.PI/2,-Math.PI/2][wq];
 const key='p:'+shirt+':'+hat+':'+(female?1:0)+':'+(typeof sty==='object'?JSON.stringify(sty):sty)+':'+wq+':'+(PO&&PO.skin||'');
 lowPut(lowSprite(key,70,100,35,78,()=>personVec(0,0,shirt,hat,1,W,female,sty)),x,y,s||1);}
function personVec(x,y,shirt,hat,s,walk,female,sty){
 const l=Math.sin(walk||0)*3,SK=PO&&PO.skin||SKIN;g.save();g.translate(x,y);g.scale(s,s);
 if(sty===undefined)sty=-1;const st=sty,F=st===1||st===3||st===5||st===7||(st<0&&female);
 oval(0,17,11,3.6,'#0004');
 // giysi renkleri
 let top=shirt,pants='#3b332b',shoe='#4a3324',arm=shirt,skirt=null,hair='#4a2f22';
 if(st===0){top='#2f3d5c';arm=top;pants='#a08a68';shoe='#3a2a20';}
 else if(st===1){top='#eadcc2';arm=top;skirt='#4f6f9a';shoe='#7a4f2e';}
 else if(st===2){top='#5f8a4f';arm=top;pants='#4a6a9a';shoe='#7a5230';}
 else if(st===3){top='#c98a9a';arm=top;skirt='#3a3a4a';shoe='#6a4028';hair='#5a3a26';}
 else if(st===4){top='#9aa0a6';arm=top;pants='#45628a';shoe='#7a5230';}
 else if(st===5){top='#eeeeec';arm=top;pants='#3aa39a';shoe='#f4f4f4';}
 else if(st===6){top='#6a4a32';arm='#c4c2bb';pants='#3e3530';shoe='#3a2a20';hair='#c8c8c4';}
 else if(st===7){top='#5f7a4a';arm=top;skirt='#5a4560';shoe='#3e2c22';hair='#c8c8c4';}
 else if(F)skirt=shirt;
 if(PO){top=arm=PO.top;hair=PO.hair;}
 // bacaklar ve ayakkabı
 const lg=(x0,dy)=>{rect(x0,4-dy,5,10,skirt?SKIN2:pants,1.5);rect(x0-.8,12.5-dy,6.6,4.2,shoe,1.8);};
 lg(-6+l*.5,Math.max(0,l)*.6);lg(1-l*.5,Math.max(0,-l)*.6);
 // etek
 if(skirt){poly([[-8.5,0],[8.5,0],[10.5,11+(st===7?2:0)],[-10.5,11+(st===7?2:0)]],skirt);rect(-10.5,9.5+(st===7?2:0),21,2,'#0002',1);}
 // gövde
 rect(-8,-11,16,16,top,3);rect(2,-11,6,16,'#00000014',3);
 if(st===0){rect(-2.6,-11,5.2,11,'#e6e3dc',1);poly([[-2.6,-11],[0,-6],[-4.5,-3]],'#00000040');poly([[2.6,-11],[0,-6],[4.5,-3]],'#00000040');rect(-8,2,16,2.6,'#5a4030',1);rect(-1.2,2,2.4,2.6,'#c9a84e');}
 if(st===1){rect(-5.5,-6,11,14,'#c0392b',2);rect(-5.5,-6,11,2,'#a32f24');line(-5,-6,-3,-11,1.6,'#c0392b');line(5,-6,3,-11,1.6,'#c0392b');}
 if(st===2){for(const yy of[-8,-4])line(-8,yy,8,yy,1,'#45683a');for(const xx of[-4,4])line(xx,-11,xx,4,1,'#45683a');rect(-5.5,-6,11,11,'#4a6a9a',2);line(-4.5,-6,-5.5,-11,2,'#4a6a9a');line(4.5,-6,5.5,-11,2,'#4a6a9a');oval(-4,-5,1,1,'#d9b25a');oval(4,-5,1,1,'#d9b25a');}
 if(st===3){rect(-2.2,-11,4.4,14,'#eadfcf',1);}
 if(st===4){if(modernAge()){rect(-8,-11,16,13,'#f08a24',3);rect(-8,-4,16,2.2,'#ffd84a');rect(-1.2,-11,2.4,13,'#9aa0a6');}else rect(-6,-6,12,12,'#7a5230',2);rect(-8,2,16,3,'#7a5230',1);rect(-6,2.5,3,4,'#5a3a20',1);rect(3,2.5,3,4,'#5a3a20',1);}
 if(st===5){rect(-2.2,-11,4.4,12,'#3aa39a',1);rect(-8,4,5,6,'#eeeeec',1);rect(3,4,5,6,'#eeeeec',1);g.strokeStyle='#4a4f55';g.lineWidth=1.2;g.beginPath();g.moveTo(-3,-11);g.quadraticCurveTo(-4,-3,0,-3);g.quadraticCurveTo(4,-3,3,-11);g.stroke();oval(0,-3,1.4,1.4,'#8a9096');}
 if(st===6){rect(-3,-11,6,15,'#c4c2bb',1);oval(-4.5,-3,.8,.8,'#2a1c12');oval(-4.5,0,.8,.8,'#2a1c12');}
 if(st===7){rect(-6,-11,12,3,'#7a4a8a',1);}
 // kollar
 const ar=(x0,dy)=>{rect(x0,-10+dy,4,12,arm,1.6);rect(x0+.3,1.5+dy,3.4,3.4,SK,1.2);};
 ar(-12,-l*.5);ar(8,l*.5);
 if(st===3)rect(-12.5,-5,6,9,'#2f3d5c',1);
 if(st===5)rect(9,1,7,6,'#c0392b',1.5),line(11,1,14,1,1.2,'#8a221a'),rect(11.6,2.6,1.8,3,'#fff'),rect(10.9,3.3,3.2,1.6,'#fff');
 if(st===7){g.strokeStyle='#a87838';g.lineWidth=1.4;g.beginPath();g.arc(12.5,3,4,Math.PI,0);g.stroke();rect(8,3,9,6,'#c99a4a',2);line(8.5,5.5,16.5,5.5,1,'#a87838');}
 // baş
 const hy=-31,HW=18;
 if(st===7){rect(-11,-34,22,22,'#7a4a8a',7);poly([[-10,-16],[10,-16],[6,-6],[-6,-6]],'#7a4a8a');}
 if(st===3||st===5)rect(-9.5,hy-1.5,19,10,hair,5);
 rect(-HW/2,hy,HW,19,SK,5);rect(-HW/2,hy+12,HW,7,'#00000010',4);
 // saç ve başlık
 if(st===0){rect(-9.8,hy-2.5,19.6,8,hair,4);rect(-9.8,hy+2,3,6,hair,1.5);rect(6.8,hy+2,3,5,hair,1.5);rect(-3,hy-3.5,9,4,hair,2);}
 else if(st===1){rect(-9.6,hy+3,3,10,'#5a3a26',1.5);rect(6.6,hy+3,3,10,'#5a3a26',1.5);rect(-10.5,hy-3,21,9,'#c0392b',5);poly([[-10.5,hy+3],[-12.5,hy+9],[-8,hy+5]],'#c0392b');rect(-9.6,hy+4,19.2,2,'#a32f24',1);}
 else if(st===2||st===6){const cp=st===2?'#7a5a3e':'#4a4a4a';rect(-9.8,hy+3,3,7,hair,1.5);rect(6.8,hy+3,3,7,hair,1.5);rect(-10.3,hy-3,20.6,8,cp,4);rect(-10.5,hy+3,22,2.6,st===2?'#5e442e':'#353535',1.2);
  rect(-5,hy+13.2,10,2.6,st===2?'#3a241a':'#d8d8d4',1.3);if(st===6){rect(-6,hy+5.5,4,1.4,'#d8d8d4');rect(2,hy+5.5,4,1.4,'#d8d8d4');}}
 else if(st===3){rect(-9.8,hy-2,19.6,7,hair,4);rect(-9.8,hy+2,3,7,hair,1.5);rect(6.8,hy+2,3,7,hair,1.5);if(!(PO&&(PO.scarf||PO.bas==='fotr'||PO.bas==='sapka')))oval(0,hy-4,5,4.2,hair);}
 else if(st===4){if(modernAge()){rect(-10.3,hy-4,20.6,9,'#f2c230',6);rect(-11,hy+3.4,22,2.4,'#d9a91e',1);rect(-1,hy-4,2,8,'#ffdd5a');}else{rect(-10.3,hy-3,20.6,8,'#6a4a32',4);rect(-10.5,hy+3,22,2.6,'#4e3624',1.2);}rect(-9.8,hy+5,2.6,5,hair,1);rect(7.2,hy+5,2.6,5,hair,1);}
 else if(st===5){rect(-9.8,hy-2,19.6,7,hair,4);rect(-9.8,hy+2,3,6,hair,1.5);rect(8,hy+3,4,10,hair,2);}
 else if(st===7){rect(-10.5,hy-3,21,6.5,'#7a4a8a',5);rect(-6,hy+3,12,2.5,hair,1.2);poly([[-4,hy+19],[4,hy+19],[0,hy+24]],'#6a3a7a');}
 else if(F){rect(-10.3,hy-3,20.6,9,hat,5);rect(-9.8,hy+3,3,9,hat,1.5);rect(6.8,hy+3,3,9,hat,1.5);}
 else{rect(-9.8,hy+3,3,6,'#4a2f22',1.5);rect(6.8,hy+3,3,6,'#4a2f22',1.5);rect(-10.3,hy-3,20.6,8,hat,4);rect(-10.5,hy+3,22,2.6,'#00000033',1.2);}
 // yüz
 rect(-5.2,hy+8,2.3,3.6,'#2a1c12',1);rect(2.9,hy+8,2.3,3.6,'#2a1c12',1);
 oval(-6,hy+13,1.8,1,'#e88a7a88');oval(6,hy+13,1.8,1,'#e88a7a88');
 if(st!==2)line(-1.6,hy+14.6,1.6,hy+14.6,1,'#a2593e');
 if(st===6||st===7){line(-6.5,hy+6.5,-3,hy+6.5,1.2,st===6?'#d8d8d4':'#b8b8b4');line(3,hy+6.5,6.5,hy+6.5,1.2,st===6?'#d8d8d4':'#b8b8b4');}
 if(PO){const b=PO.bas,hr=PO.hair;
  if(PO.biyik==='sakal'){rect(-9,hy+12,18,8,hr,4);rect(-3,hy+15,6,2,SK,1);}if(PO.biyik&&PO.biyik!=='yok')rect(-5,hy+13,10,2.6,hr,1.3);
  if(PO.scarf){const sc=b==='yemeni'?'#efe7d6':'#5a7fa8';rect(-10.8,hy-3.5,21.6,9.5,sc,5);rect(-10.8,hy+3,3.6,13,sc,1.5);rect(7.2,hy+3,3.6,13,sc,1.5);poly([[3,hy+17],[9,hy+17],[6,hy+23]],sc);if(b==='yemeni')for(let i=-1;i<=1;i++)oval(i*5,hy+1,1.2,1.2,'#c0392b');}
  else if(b==='fotr'){rect(-13,hy-1.5,26,3.2,'#2a2622',1.5);rect(-8,hy-10,16,9.5,'#2a2622',3);rect(-8,hy-3.5,16,2,'#7a2230');}
  else if(b==='kasket'){rect(-10.3,hy-3,20.6,8,'#5a5148',4);rect(-10.5,hy+3,22,2.6,'#3f3832',1.2);}
  else if(b==='kalpak'){rect(-9.5,hy-12,19,13,'#3b2a20',3);for(let i=0;i<7;i++)oval(-7+i*2.4,hy-9+(i%2)*4,1.1,1.1,'#5a4232');}
  else if(b==='takke')rect(-9.8,hy-4,19.6,7,'#efe7d6',3);
  else if(b==='bork'){poly([[-9,hy],[9,hy],[6,hy-16],[-6,hy-16]],'#efe7d6');rect(-10,hy-2.5,20,4,'#a8262b',1);}
  else if(b==='hotoz'){rect(-8.5,hy-12,17,13,'#a8262b',3);rect(-8.5,hy-12,17,2.5,'#e8c455',1);for(let i=0;i<4;i++)oval(-6+i*4,hy-1,1.3,1.3,'#e8c455');}
  else if(b==='sapka'){rect(-14,hy-1,28,3.5,'#e3d3a0',2);rect(-8,hy-8,16,8,'#e3d3a0',3);rect(-8,hy-2.5,16,2,'#a8262b');}}
 g.restore();
}
function beast(t){
 const legs=(c,w,h,xs)=>{for(const a of xs)line(a,0,a,h,w,c);};
 if(t===3||t===4){const c=t===3?'#3d3a3c':'#9a6236';legs('#2a211c',3.5,10,[-10,-5,6,11]);oval(0,-4,16,10,c);oval(16,-9,7,6,c);oval(20,-7,3.5,3,t===3?'#6b6265':'#d9b48a');line(14,-14,8,-20,2.5,'#e8dcc0');line(18,-14,23,-20,2.5,'#e8dcc0');line(-15,-7,-19,4,2,c);}
 else if(t===5||t===6){const c=t===5?'#8a4f2a':'#8d8a86',m=t===5?'#2e1d12':'#4d4a47';legs(m,3,t===5?13:9,[-9,-5,5,9]);oval(0,-4,13,8,c);line(8,-6,15,-17,7,c);oval(17,-18,6,4.5,c);oval(21,-17,3,2.5,t===6?'#d9d4cc':m);line(14,-22,13,-(t===6?32:26),2.5,c);line(17,-22,19,-(t===6?31:26),2.5,c);line(7,-10,13,-20,3,m);line(-12,-6,-17,5,3.5,m);}
 else if(t===7){legs('#4a3628',2,9,[-6,-3,4,7]);oval(0,-3,11,7,'#c9a074');oval(11,-8,5,4.5,'#c9a074');line(9,-12,5,-18,2,'#5d5348');line(12,-12,10,-19,2,'#5d5348');line(13,-4,13,1,2,'#efe6d6');oval(-4,-4,4,3,'#8a6440');}
 else if(t===8){for(let i=0;i<7;i++){const a=1.7+i*.45;oval(-5+Math.cos(a)*9,-3-Math.sin(a)*9,3.5,3.5,i%2?'#7a4a2a':'#4a2f20');}line(-2,4,-2,9,1.5,'#d98c28');line(3,4,3,9,1.5,'#d98c28');oval(0,0,8,7,'#3b2a20');oval(8,-6,3,3,'#8fb0c0');line(9,-4,10,1,2,'#d6362a');}
 else if(t===9||t===10){const b=t===9?'#f4f4ee':'#c9a15a',h=t===9?'#f4f4ee':'#2f6b4a';if(t===9){line(-2,4,-2,9,1.5,'#d98c28');line(3,4,3,9,1.5,'#d98c28');}oval(0,0,9,5.5,b);poly([[-8,-2],[-13,-6],[-7,2]],b);line(6,-2,9,t===9?-12:-6,3.5,t===9?b:h);oval(10,t===9?-13:-7,3.5,3,h);poly([[13,t===9?-14:-8],[17,t===9?-12:-6],[13,t===9?-11:-5]],'#e8a02f');}
 else{oval(0,2,7,5.5,'#cfc6ba');oval(6,-2,4,4,'#cfc6ba');line(5,-5,3,-13,2.5,'#cfc6ba');line(8,-5,9,-13,2.5,'#cfc6ba');oval(-7,1,2.5,2.5,'#fff');oval(7,-3,.8,.8,'#222');}
}
function animal(x,y,type,dir){g.save();g.translate(x,y);g.scale(dir,1);oval(5,9,14,4,'#0004');
 if(type===0){for(const a of [-9,-4,5,9])line(a,0,a,9,3,'#3a302a');oval(0,-3,14,9,'#f1ece0');oval(-4,-5,5,4,'#2e2723');oval(5,0,4,3,'#2e2723');oval(14,-8,6,5,'#f1ece0');oval(18,-6,3,2.5,'#d99a93');}
 else if(type===1){for(const a of [-6,-2,4,7])line(a,0,a,8,2,'#3a302a');for(const [a,b] of [[-6,-3],[0,-6],[6,-3],[0,0]])oval(a,b,7,6,'#e9e4d6');oval(12,-5,4.5,4.5,'#3b332e');}
 else if(type>2)beast(type);
 else{line(-2,4,-2,9,1.5,'#d98c28');line(3,4,3,9,1.5,'#d98c28');oval(0,1,7,5,'#fff');oval(6,-4,3.5,3.5,'#fff');oval(6,-8,2,2,'#d6362a');poly([[9,-4],[13,-3],[9,-2]],'#e8a02f');}
 g.restore();}
// ---- kart resimleri ----
const icons={};
function icon(k){
 if(icons[k])return icons[k];
 {const u=R3.icon&&R3.icon(k);if(u)return icons[k]=u;}
 const c=mk(160,124),old=g;g=c.getContext('2d');g.translate(80,62);if(VEH[k])g.translate(k==='romork'?22:k==='kagni'||k==='saban'||k==='atarabasi'||k==='fayton'?-6:0,k==='drone'?76:40);
 if(VEH[k]){const z=kab()&&(k==='atarabasi'||k==='fayton')?.9:k==='romork'?.95:k==='drone'?1.05:1.45;g.scale(z,z);vehicle(k,0,false);g.setTransform(1,0,0,1,0,0);}
 else if(isRoad(k)){const o=ROAD[k.slice(4)];line(-48,26,48,-22,o.w+10,o.c[0]);line(-48,26,48,-22,o.w,o.c[1]);if(k==='yol_asfalt'){g.setLineDash([10,9]);line(-48,26,48,-22,3,'#f2d33a');g.setLineDash([]);}if(k==='yol_tas'||k==='yol_cakil')for(let i=0;i<34;i++)oval(-40+i*2.4+(i%3)*4-4,22-i*1.2+(i%5)*5-10,3.5,2.8,k==='yol_tas'?'#c2bbae':'#7d776a');}
 else if(B[k]){const key=k==='tarla'?'tarla:2':kabK(k);g.drawImage(sprite(key),-93,-100,186,164);
  if(k==='degirmen')for(let j=0;j<4;j++){const q=.5+j*Math.PI/2;line(0,-44,Math.cos(q)*40,-44+Math.sin(q)*40,6,'#f1ead8');}}
 else if(k in ANIMALS){const z=['manda','okuz','at','esek','inek'].includes(k)?2.6:3.4;g.scale(z,z);animal(-2,k==='at'||k==='esek'?5:2,ANIMALS[k],1);}
 else if(k==='agac'){g.scale(1.7,1.7);oak(-6,14,1,0);}
 else if(k==='heykel'){rect(-13,18,26,8,'#b9ae9b');rect(-7,-8,14,27,'#e6dfd0',4);poly([[-9,19],[9,19],[7,2],[-7,2]],'#d8cfbe');oval(0,-15,6,7,'#efe9dc');line(-8,-5,-12,8,4,'#e6dfd0');line(8,-5,11,8,4,'#d8cfbe');}else if(k==='teleskop'){rect(-15,12,30,14,'#a98a6a');rect(-15,12,30,3,'#c7a884');for(const x of[-9,0,9])line(0,-2,x,12,2.4,'#2a2420');line(-17,2,15,-15,8,'#4a3020');line(11,-13,17,-16,11,'#2e1e14');line(-18,2.6,-13,0,5,'#c98a3a');}
 else if(k==='koykapi'){for(const s of[-24,16])rect(s,-14,8,40,'#c9a184');rect(-28,-20,56,8,'#b98a6a');poly([[-28,-20],[28,-20],[0,-38]],'#7a5236');}
 else if(k==='kameriye'){for(const s of[-20,-7,6,18])rect(s,-6,3,32,'#5a3a24');poly([[-28,-5],[28,-5],[0,-30]],'#b59a5a');}
 else if(k==='kule'){g.scale(1.1,1.1);tower(0,42);}
 else if(k==='barikat'){g.scale(2,2);barrier(0,8);}
 else if(k==='kangal'){g.scale(3,3);dog(-2,2,1);}
 else if(k==='atli'){g.scale(2.2,2.2);animal(-2,10,5,1);person(0,-10,'#6b4a2a','#5a4a2c',1,0,false);line(9,-6,20,-30,3,'#3b2a18');}
 else if(k in WALLS){g.scale(1.4,1.4);wall(k,0,0,false,1);}
 else{g.scale(2.3,2.3);const R0=ROLES[k==='muhtar'?'muhtar':ROLEOF(k)];if(k==='muhtar')leader(0,6,1.15,0,S.look);else person(0,6,R0[2],k==='muhtar'?'#1f1f1f':k==='korucu'?'#5a4a2c':k==='arici'?'#e8e0d0':'#c9a84e',1.15,0,false,folkStyle(ROLEOF(k)||k,false,1));
  if(k==='korucu')line(10,14,18,-18,3.5,'#3b2a18');if(k==='avci'){g.strokeStyle='#8a6b40';g.lineWidth=3;g.beginPath();g.arc(10,4,15,-1.2,1.2);g.stroke();}
  if(k==='coban')line(12,24,15,-14,3,'#7a5530');if(k==='balikci')line(8,6,26,-20,2.5,'#8a6b40');if(k==='davulcu'){oval(0,10,11,9,'#c0392b');oval(0,10,7,6,'#f1e2c0');}
  if(k==='kazici'){line(10,6,18,16,3,'#7a5530');poly([[15,15],[24,17],[19,28]],'#aeb5bb');}if(k==='citci'){line(12,22,12,-6,5,'#5d4127');rect(6,-12,14,8,'#6f767c',2);}if(k==='ciftci')line(11,22,17,-12,3,'#7a5530');if(k==='demirci'){line(12,8,20,-8,3,'#7a5530');rect(15,-14,12,8,'#9aa3aa',2);}if(k==='toplayici'){line(12,10,19,-10,3,'#7a5530');poly([[16,-15],[27,-10],[20,-4]],'#b9c0c6');}if(k==='arici'){oval(18,12,8,10,'#d9a441');}}
 g=old;return icons[k]=c.toDataURL();
}
const ROLEOF=k=>({balikci:'balik',ciftci:'rencber',toplayici:'baltaci'}[k]||k);
function card(k){const r=why(k);return'<button class="card'+(r?' off':'')+(pick===k?' sel':'')+'" data-item="'+k+'"><img alt="" draggable="false" src="'+icon(k)+'"><b>'+nameOf(k)+(!B[k]&&!isRoad(k)&&k!=='muhtar'&&nx(k)?' ×'+nx(k):B[k]?' '+count(k)+'/'+bldCap(k):'')+'</b><small>'+costText(k)+'</small><em>'+(r||(VEH[k]?VEH[k].d:isRoad(k)?ROAD[k.slice(4)].d:B[k]?B[k].d:X[k][1]))+'</em></button>';}
function tray(head,cards){return'<div class="head">'+head+'</div><div class="tray">'+cards+'</div>';}
// ---- yeni çizimler ----
function tower(x,y){oval(x+12,y+4,30,10,'#0004');for(const s of [-20,20])line(x+s,y,x+s*.6,y-52,5,'#5d4127');line(x-18,y-10,x+13,y-42,3,'#6f5030');line(x+18,y-10,x-13,y-42,3,'#6f5030');rect(x-22,y-70,44,20,'#8a6b40',3);for(let i=-18;i<20;i+=9)line(x+i,y-68,x+i,y-52,2,'#5d4127');poly([[x-28,y-68],[x,y-90],[x+28,y-68]],'#8d3a2a');}
function barrier(x,y){oval(x+4,y+10,30,7,'#0004');for(const s of [-20,0,20]){line(x+s-9,y+10,x+s+9,y-12,6,'#6f4a28');line(x+s+9,y+10,x+s-9,y-12,6,'#8d6a42');}line(x-30,y-1,x+30,y-1,5,'#a97f4a');}
function dog(x,y,d){g.save();g.translate(x,y);g.scale(d,1);oval(3,9,13,3.5,'#0004');for(const a of [-8,-4,4,8])line(a,0,a,9,3,'#b08a55');oval(0,-2,12,7,'#d9b77e');oval(11,-8,6,5.5,'#d9b77e');oval(14,-6,4,3,'#3b2e22');poly([[7,-11],[9,-17],[12,-12]],'#3b2e22');line(-11,-4,-16,-11,3,'#d9b77e');g.restore();}
// ---- köyün yeri: oyuncu seçer; zemin, yollar ve köprüler buna göre kurulur ----
function setHome(x,y){HOME.x=x;HOME.y=y;VIEW.x=x;VIEW.y=y-65;calcBridges();terrain=null;TD=null;tiles.clear();tilePx=0;}
const creekFar0=()=>GEOV===3||HOME.x>1350||Math.abs(HOME.y-cy(Math.min(HOME.x,1340)))>700;
let FNK='',FNV=null;function fishNear(){const k=GEOK+'|'+HOME.x+','+HOME.y;if(k!==FNK){FNK=k;let b=null,bd=1e9;for(const q of fishSpots()){const d=Math.hypot(q.x-HOME.x,q.y-HOME.y);if(d<bd){bd=d;b=q;}}FNV=b&&bd<2600?b:null;}return FNV;}
const creekFar=()=>creekFar0()&&!fishNear();
function homeOk(x,y){if(GEOV===3){const D=c3Deger(Math.round(x),Math.round(y));return D.d?'':D.E[0];}if(GEOV===2){if(onMount(x,y,600))return tr('Dağ çok yakın: başka yer seç');if(inLake(x,y,330))return tr('Gölün içine ya da tam kıyısına köy kurulmaz: biraz geri çekil');}else if(geoNear(x,y,650))return tr('Göl ya da dağ çok yakın: başka yer seç');if(SEA()&&[[0,0],[700,0],[-700,0],[0,600],[0,-600]].some(([a,b])=>landV(x+a,y+b)<.06))return tr('Denize çok yakın: karada bir yer seç');if(x<X0+900||x>X1-700||y<Y0+700||y>Y1-600)return tr('Haritanın kenarına çok yakın');if(Math.abs(x-riverX(y))<420)return tr('Nehrin üstüne köy kurulmaz');if(menuStep==='n7'&&!SEA()){const c=carsiMerkez();if(c&&Math.hypot(x-c[0],y-c[1])<carsiUzak())return tr('Burası çarşı meydanı: köyler çevresine kurulur, biraz uzaklaş');}
 if(x<1500&&Math.abs(y-cy(x))<260)return tr('Çayın üstüne köy kurulmaz');const k=RPOS.findIndex(r=>Math.hypot(x-r.x,y-r.y)<1000);if(k>=0)return tr('{0} köyüne çok yakın',rname(k));return'';}
function homeNote(x,y){const n=[];if(!(x>1350||Math.abs(y-cy(Math.min(x,1340)))>700))n.push(tr('🐟 çaya yakın: balıkçılık var'));else n.push(tr('🪓 çaydan uzak: balıkçı yerine oduncu çalışır'));
 if(Math.abs(x-riverX(y))<900)n.push(tr('🌊 nehir kenarı'));return n.join(' · ');}
// ---- giriş sahnesi: arkada oyun dünyası çizilmez, kendine ait bir resim döner ----
function drawTitle(){const W=VW,H=VH,t=time,nw=NG&&menuStep&&menuStep[0]==='n',K=(nw?NG.mode:S&&S.diff!==null?S.mode:'koy')==='kabile',LK=(nw?NG.look:S&&S.diff!==null?S.look:null)||LOOK0;
 g.setTransform(DPR,0,0,DPR,0,0);
 const sk=g.createLinearGradient(0,0,0,H*.8);sk.addColorStop(0,'#1f2b55');sk.addColorStop(.45,'#6a4f86');sk.addColorStop(.75,'#e88a5a');sk.addColorStop(1,'#ffd28a');g.fillStyle=sk;g.fillRect(0,0,W,H);
 const L0=menuStep==='main'?titleRight:0,fw=Math.max(200,W-L0),cx=L0+fw*.45;
 for(let i=0;i<46;i++){const x=(i*397)%W,y=(i*151)%(H*.32);g.globalAlpha=.25+.25*Math.sin(t*2+i);oval(x,y,1.1,1.1,'#fff');}g.globalAlpha=1;
 const sx=L0+fw*.66,sy=H*.62,sr=Math.max(26,H*.1),gl=g.createRadialGradient(sx,sy,sr*.3,sx,sy,sr*4.5);gl.addColorStop(0,'#fff3c4cc');gl.addColorStop(.3,'#ffc77a44');gl.addColorStop(1,'#ffc77a00');g.fillStyle=gl;g.fillRect(0,0,W,H);oval(sx,sy,sr,sr,'#fff0c0');
 for(let i=0;i<5;i++){const x=((t*(5+i*2)+i*W*.37)%(W+400))-200,y=H*(.08+i*.07);g.globalAlpha=.5;for(const[a,b,r]of[[0,0,46],[40,-8,34],[-38,4,30],[78,4,26]])oval(x+a,y+b,r,r*.42,i%2?'#f6c3a6':'#e9a9a0');}g.globalAlpha=1;
 const ridge=(fy,col)=>{g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+8;x+=8)g.lineTo(x,fy(x));g.lineTo(W+8,H);g.closePath();g.fillStyle=col;g.fill();};
 ridge(x=>H*.56+Math.sin(x*.005+1)*H*.06+Math.sin(x*.0135+2.9)*H*.02,'#6b5486');
 ridge(x=>H*.65+Math.sin(x*.008+2.2)*H*.045+Math.sin(x*.02+.4)*H*.015,'#4d3f66');
 const ry=x=>H*.75+Math.sin(x*.004+3)*H*.018,u=Math.max(16,Math.min(fw/11,H*.075)),dk='#2a2336',win='#ffcf6a';
 for(let i=0;i<6;i++){const x=((t*28+i*190)%(W+120))-60,y=H*.22+i*13+Math.sin(t+i)*6,f=Math.sin(t*7+i)*4;line(x-7,y-f,x,y,2,'#2a2336');line(x,y,x+7,y-f,2,'#2a2336');}
 for(const k of[-4.6,-1,3.1,4.5]){const x=cx+k*u,y=ry(x);g.fillStyle=dk;g.beginPath();g.ellipse(x,y-u*1.15,u*.22,u*1.2,0,0,7);g.fill();}
 [-3.7,-2.6,-1.6,1.7,2.7,3.8].forEach((k,i)=>{const x=cx+k*u,y=ry(x)+2,w=u*(.9+(i%3)*.12);
  if(K){rect(x-w/2,y-w*.38,w,w*.4,dk);g.beginPath();g.moveTo(x-w/2-2,y-w*.36);g.quadraticCurveTo(x,y-w*1.05,x+w/2+2,y-w*.36);g.fillStyle=dk;g.fill();rect(x-w*.08,y-w*.3,w*.16,w*.3,'rgba(255,190,90,'+(.6+.3*Math.sin(t*3+i))+')');}
  else{rect(x-w/2,y-w*.5,w,w*.5,dk);g.beginPath();g.moveTo(x-w/2-3,y-w*.48);g.lineTo(x,y-w*.9);g.lineTo(x+w/2+3,y-w*.48);g.fillStyle=dk;g.fill();rect(x+w*.22,y-w*.92,w*.1,w*.25,dk);rect(x-w*.3,y-w*.36,w*.16,w*.14,win);if(i%2)rect(x+w*.1,y-w*.36,w*.16,w*.14,win);}
  for(let j=0;j<3;j++){const q=(t*.25+j/3+i*.13)%1;oval(x+(K?0:w*.27)+q*u*.5+Math.sin(q*6+i)*3,y-(K?w*.72:w*.92)-q*u*1.4,3+q*u*.25,3+q*u*.2,'rgba(220,210,220,'+.35*(1-q)+')');}});
 {const x=cx+.2*u,y=ry(x);
  if(K){rect(x-u*.9,y-u*.6,u*1.8,u*.62,dk);g.beginPath();g.moveTo(x-u*.95,y-u*.58);g.quadraticCurveTo(x,y-u*1.75,x+u*.95,y-u*.58);g.fillStyle=dk;g.fill();rect(x-u*.14,y-u*.5,u*.28,u*.5,'rgba(255,190,90,.85)');
   const px=x+u*1.1;line(px,y,px,y-u*2.7,3,dk);oval(px,y-u*2.75,4,4,'#e8c455');const fl=Math.sin(t*3)*u*.08;g.fillStyle='#a8262b';g.beginPath();g.moveTo(px,y-u*2.62);g.quadraticCurveTo(px+u*.55,y-u*2.6+fl,px+u*1.05,y-u*2.42-fl);g.lineTo(px+u*.95,y-u*2.05);g.quadraticCurveTo(px+u*.5,y-u*2.2+fl,px,y-u*2.1);g.fill();
   for(let j=0;j<5;j++)line(px-3+j*1.5,y-u*2.6,px-3+j*1.5+Math.sin(t*2+j)*2,y-u*2.15,1.5,'#3a2a20');}
  else{rect(x-u*.5,y-u*.55,u,u*.55,dk);g.beginPath();g.ellipse(x,y-u*.55,u*.42,u*.36,0,Math.PI,0);g.fillStyle=dk;g.fill();rect(x+u*.55,y-u*2.4,u*.14,u*2.4,dk);g.beginPath();g.moveTo(x+u*.52,y-u*2.4);g.lineTo(x+u*.62,y-u*2.95);g.lineTo(x+u*.72,y-u*2.4);g.fill();rect(x+u*.49,y-u*1.9,u*.26,u*.09,dk);}}
 ridge(ry,dk);
 ridge(x=>H*.88+Math.sin(x*.006+.5)*H*.02,'#1b1824');
 for(let x=4;x<W;x+=7){const y=H*.88+Math.sin(x*.006+.5)*H*.02,hh=6+(x*13%9),sw=Math.sin(t*1.6+x*.05)*3;line(x,y+2,x+sw,y-hh,1.6,'#2d2a3a');}
 const s=Math.max(2,Math.min(5.5,H/78)),lx=L0+fw*.8,ly=H*.9-16*s;
 g.globalAlpha=.35;oval(lx,ly+16*s,16*s,4*s,'#ffcf6a');g.globalAlpha=1;leader(lx,ly,s,0,LK);}
function startNew(){// 1 eklenti bu fonksiyonda birleşti
const startNew$0=()=>{GEOV=NG.gv===3?3:2;c3Ayar(NG);MSZ=NG.msize||'orta';RCNT=+NG.rn||0;setWorld(NG.mode);applyMap(NG.map,NG.mseed);if(GEOV===3){if(!NG.home){bolYeni=1;try{NG.home=suggestHome();}finally{bolYeni=0;}}c3Tohumla(1);}const D_=DIFF[NG.diff],H=NG.home||[750,790],SL=NG.slot||[1,2,3].find(k=>!slotRead(k))||0;pickStash=null;setHome(H[0],H[1]);const RP=genRivals();setRivals(RP);S=fresh();/* başlangıç yapıları birbirine değmeyecek kadar aralıklı */Object.assign(S,{hall:[695,592],well:[670,692],oven:[872,880],m:[782,682],p:[[582,778],[797,784]]});S.geo=GEOV;if(GEOV===3){S.bol=1;S.sek=C3P.sek;S.kay=C3P.kay;}S.eraDay=1;S.msize=NG.msize||'orta';S.map=NG.map||'nehir';S.mseed=NG.mseed||11;S.slot=SL;S.home=H;S.rpos=RP;S.rcnt=RCNT;S.cpos=carsiYeri();roadsReset();devNorm();{const dx=H[0]-750,dy=H[1]-790,mv=a=>[a[0]+dx,a[1]+dy];S.well=mv(S.well);S.oven=mv(S.oven);S.hall=mv(S.hall);S.m=mv(S.m);S.p=S.p.map(mv);}S.diff=NG.diff;S.food=D_.food;S.wood=D_.wood;S.gold=D_.gold+(NG.kok==='tuccar'?40:0);S.raid=D_.first;S.koy=NG.koy;S.mname=NG.mu;S.reg=NG.reg;S.kok=NG.kok;S.mode=NG.mode;S.look={...NG.look};if(NG.mode==='cag'){S.b[1]='ates';S.age[1]=0;}S.ulke=NG.ulke||tr('Anadolu');S.atk=kab()?pickAtk():null;applyMode();delete icons.muhtar;delete gimg.muhtar;
 S.news=cag()?tr('🔥 {0} klanı bir mağaranın önünde, ateşin başında toplandı. Şef {1}, önce av kampı ve toplayıcı çalılığı kur; yırtıcılar {2}. günde gelecek. Yolculuk uzun: mağaradan yıldızlara.',S.koy,S.mname,D_.first):kab()?tr('{0} boyunun obasına hoş geldin, {1}! {2} topraklarında on boy var; hepsini tek bayrak altında topla. İlk akın {3}. günde: önce kışla kur.',S.koy,lname(),S.ulke,D_.first):tr('{0} köyüne hoş geldin, {1}! {2}, {3}: {4} İlk baskın {5}. günde: önce kışla kur.',S.koy,lname(),S.ulke,BOLGE[S.reg].n,BOLGE[S.reg].d,D_.first);
 {const k=RPOS.map((r,i)=>[Math.hypot(r.x-HOME.x,r.y-HOME.y),i]).sort((a,b)=>a[0]-b[0])[0][1];S.news+=tr(' En yakın komşun {0}{1}.',rname(k),kab()?tr(' boyu'):'');}
 if(NG.fog!==false)fogInit();c3Yerles();S.res=genRes();S.wild=genWild();S.camp=genCamp();c3Tohumla(0);S.tas=0;S.maden=0;S.cevher=0;S.bakir=0;S.komur=0;S.kalay=0;S.rv.forEach(v=>{v.guards=Math.max(2,S.guards);v.pop=Math.max(v.pop,Math.min(S.pop,8));});devNorm();resetView();resumed=true;menuStep=null;renderMenu();focus(VIEW,homeZ());save();render();sfx('win');goFull();};
const startNew$1=()=>{const r=startNew$0(...arguments);if(S){devNorm();ttInit();}return r;};
return startNew$1(...arguments);}
function menuClick(d){
 if(d.lk){lookClick(d.lk);renderMenu();return;}
 if(d.o){const[gk,v]=d.o.split(':');NG[gk]=v;if(gk==='mode'){NG.look.bas=NG.look.g==='k'?(v==='kabile'||v==='cag'?'hotoz':'yemeni'):(v==='kabile'||v==='cag'?'bork':'fotr');fixNames();}}
 else if(d.m.startsWith('pl:')){playSlot(+d.m.slice(3));return;}
 else if(d.m.startsWith('lm:')){loadMode(d.m.slice(3));return;}
 else if(d.m.startsWith('ns:')){if(S&&S.diff!==null)save();newGameDraft();NG.slot=+d.m.slice(3);}
 else if(d.m.startsWith('rmok:')){deleteSlot(+d.m.slice(5));}
 else if(d.m.startsWith('rm:')){delArm=+d.m.slice(3);}
 else if(d.m==='rmno'){delArm=0;}
 else if(d.m==='cont'){menuStep=null;if(!resumed){resumed=true;const oc=offCatch();if(oc)S.news=oc;else S.news=tr('Kaldığın yerden devam ediyorsun: {0}, gün {1}, {2}.',S.koy||tr('köyün'),S.day,SEASONS[season()][0].toLocaleLowerCase('tr-TR'));}goFull();}
 else if(d.m==='savequit'){saveFlush();cloudSave(true);sfx('chime');if(fsOn()){try{(document.exitFullscreen||document.webkitExitFullscreen).call(document);}catch(e){}}menuStep='bye';}
 else if(d.m==='fs'){goFull(true);}
 else if(d.m==='new')newGameDraft();
 else if(d.m==='help')menuStep='help';
 else if(d.m==='ach')menuStep='ach';
 else if(d.m==='ngfog'){NG.fog=NG.fog===false;fogOn0=NG.fog;try{localStorage.setItem('muhtarSis',fogOn0?'1':'0')}catch(x){}}
 else if(d.m==='rseed')NG.mseed=1+Math.floor(Math.random()*900000);
 else if(d.m==='stats'){if(S&&!S.hist.length)recHist();menuStep='stats';}
 else if(d.m==='guide'){S.guide=0;save();menuStep=null;goFull();}
 else if(d.m==='hap'){hap=!hap;try{localStorage.setItem('muhtarHap',hap?'1':'0')}catch(x){}buzz(40);}
 else if(d.m==='sis'){if(S&&S.diff!==null)fogToggle();else{fogOn0=!fogOn0;try{localStorage.setItem('muhtarSis',fogOn0?'1':'0')}catch(x){}}}
 else if(d.m==='off'){offOn=!offOn;try{localStorage.setItem('muhtarOff',offOn?'1':'0')}catch(x){}}
 else if(d.m==='gece'){nightFast=!nightFast;try{localStorage.setItem('muhtarGece',nightFast?'1':'0')}catch(x){}}
 else if(d.m==='gfx'){gfxLow=!gfxLow;R3.resetQ&&R3.ok&&R3.resetQ();try{localStorage.setItem('muhtarGfx',gfxLow?'1':'0')}catch(x){}fit();}
 else if(d.m==='v3d'){if(!R3.setOn(!R3.isOn())&&!R3.isOn()&&!R3.ok)say(tr('Bu cihazda 3D açılamadı'));}
 else if(d.m==='back')menuStep='main';
 else if(d.m==='kayit'||d.m==='ayar')menuStep=d.m;
 else if(d.m==='snd'){mute=!mute;try{localStorage.setItem('muhtarSes',mute?'0':'1')}catch(x){}if(!mute)sfx('place');}
 else if(d.m==='rk')NG.koy=pickR(koyList(NG.mode));
 else if(d.m==='rm')NG.mu=pickR(nameList(NG.mode,NG.look.g));
 else if(d.m==='ru')NG.ulke=pickR(ULKE);
 else if(d.m==='prev'){const st=+menuStep.slice(1);menuStep=st===1?'main':'n'+(st-1);if(st===7){leavePick();focus(VIEW,homeZ());}}
 else if(d.m==='suggest'){NG.home=suggestHome();focus({x:NG.home[0],y:NG.home[1]},Math.max(minZ(),.2));}
 else if(d.m==='slots'){menuStep='main';}
 else if(d.m==='close'){menuStep=null;}
 else if(d.m.startsWith('sv:')){const k=+d.m.slice(3);if(slotSave(k)){sfx('chime');say(tr('Oyun Yuva {0}’e kaydedildi',k));}else say(tr('Kaydedilemedi: tarayıcı belleği dolu'));}
 else if(d.m.startsWith('rm:')){const k=+d.m.slice(3);try{localStorage.removeItem(slotKey(k));}catch(e){}if(acct.state==='on'){delete acct.slots['slot'+k];acct.db.doc(cloudPath('slot'+k)).delete().catch(()=>{});}}
 else if(d.m==='cloudload'){adoptCloud();}
 else if(d.m.startsWith('ld:')){const o=slotRead(+d.m.slice(3));if(o&&o.S){S=o.S;normalize();resetView();menuStep=null;renderMenu();focus(VIEW,homeZ());save();render();say(tr('{0} yüklendi',esc(o.koy)));goFull();return;}}
 else if(d.m==='next'){const st=+menuStep.slice(1);if(st===2){NG.koy=(NG.koy||'').trim().slice(0,16)||pickR(koyList(NG.mode));NG.mu=(NG.mu||'').trim().slice(0,12)||pickR(nameList(NG.mode,NG.look.g));NG.ulke=(NG.ulke||'').trim().slice(0,18)||tr('Anadolu');}
  if(st<7){menuStep='n'+(st+1);if(st===6){enterPick();focus({x:NG.home?NG.home[0]:X0+WW/2,y:NG.home?NG.home[1]:Y0+WH/2},Math.max(minZ(),NG.home?.22:minZ()*1.15));}}else{if(!NG.home||homeOk(NG.home[0],NG.home[1]))return;startNew();return;}}
 renderMenu();render();
}
document.addEventListener('input',e=>{if(!NG)return;if(e.target.id==='ng-koy')NG.koy=e.target.value;if(e.target.id==='ng-mu')NG.mu=e.target.value;if(e.target.id==='ng-ulke')NG.ulke=e.target.value;if(e.target.id==='ng-seed'){const v=parseInt(e.target.value,10);if(v>0)NG.mseed=Math.min(999999,v);}});
addEventListener('contextmenu',e=>{if(!e.target.closest('input'))e.preventDefault();});
const RPLAN={ev:tr('yeni evler'),tarla:tr('tarla ve ambar'),bostan:'bostan',oduncu:'odun',pazar:tr('pazar ve ticaret'),kul:'ordu',dep:'depo',sil:tr('silah'),ocak:tr('taş ocağı'),ahir:tr('hayvancılık'),asevi:tr('aşevi'),hiz:tr('halkın mutluluğu'),up:tr('yapıları yükseltmek'),hall:tr('muhtarlığı büyütmek (çağ atlıyor)')};
const STRATD={savasci:tr('önce ordu evi ve asker, sonra silah; zayıf komşulara akın eder'),ciftci:tr('tarla, ahır ve ambar; kışa bol erzakla girer'),tuccar:tr('pazar, taş ocağı ve ticaret; altın biriktirir'),dengeli:tr('her şeyden biraz; aşevi ve hizmet binaları kurar')};
const rvJobs=v=>{const L=[[v.tarla*2,tr('çiftçi')],[v.bostan||0,tr('bostancı')],[(v.oduncu||0)*2,'oduncu'],[v.pazar?2:0,tr('pazarcı')],[v.ahir?2:0,tr('çoban')],[v.ocak?2:0,tr('taşçı')],[v.guards||0,'asker']].filter(x=>x[0]>0);return L.map(x=>x[0]+' '+x[1]).join(', ');};
const rvInfo=i=>{const v=S.rv[i];return tr('👷 Meslekler: {0}{1}<br>💡 Buluşlar: {2}<br>🎭 Karakter: {3} · {4}. seviye{5}{6}<br>🏠 {7} ev · 🌾 {8} tarla · 🥬 {9} bostan · 🪓 {10} oduncu{11}{12}{13}{14}{15}{16}{17}{18}<br>Ambarda {19} erzak, {20} odun · mutluluk %{21}{22}{23}{24}{25}',rvJobs(v),v.cq&&v.cq.length?tr(' · 🏗 inşaat sürüyor'):'',techOf(rivalEra(i)).slice(0,4).join(', ')||'—',STRATS[v.strat]?STRATS[v.strat][1]+' '+STRATS[v.strat][0]+' <small>('+STRATD[v.strat]+')</small>'+yolRv(v):'—',v.lv,v.plan?tr('<br>🧭 Şu an: {0}{1}',RPLAN[v.plan]||v.plan,v.hq>0?tr(' · {0} gün kaldı',v.hq):''):'',v.cq&&v.cq.length?tr(' · 🔨 {0} inşaat',v.cq.length):'',v.ev,v.tarla,v.bostan,v.oduncu,v.pazar?tr(' · 🛒 pazar'):'',v.kul?tr(' · 🛡️ ordu evi ×')+v.kul:'',v.dep?tr(' · 📦 depo'):'',v.sil?tr(' · ⚒️ silahhane'):'',v.ocak?tr(' · 🪨 taş ocağı'):'',v.ahir?tr(' · 🐄 ahır'):'',v.asevi?tr(' · 🍲 aşevi'):'',v.hiz?tr(' · ⛲ hizmet ×')+v.hiz:'',v.food,v.wood,v.happy,v.food<v.pop?tr(' · <b style="color:#b02a12">kıtlık var</b>'):'',SEA()&&v.fleet?tr('<br>⚓ Donanma: {0} {1}{2}',v.fleet,SHIPS[shipFor(rivalEra(i))].n,overseas(i)?tr(' · seferde önce deniz savaşı olur'):''):'',kab()&&v.lord!=null&&!S.taken.includes(i)?tr('<br>⛓ {0} boyuna bağlı, ona haraç veriyor.',rname(v.lord)):'',kab()&&S.rv.some(w=>w.lord===i)?tr('<br>⚑ Bağlı boyları: {0} (bu boyu alırsan onlar da sana geçer)',S.rv.map((w,j)=>w.lord===i?rname(j):'').filter(Boolean).join(', ')):'');};
function render(){// 1 eklenti bu fonksiyonda birleşti
const render$0=()=>{dqCheck();{const ab=$('adaybtn');if(ab){const on=!!(S&&S.cand&&!battle&&!menuStep&&S.diff!==null);ab.style.display=on?'':'none';if(on)ab.textContent=tkH(tr('👤 Yeni köylü seç ({0} aday)',S.cand.L.length));}const mb=$('mailbtn');if(mb){const n=S&&!battle&&!menuStep&&S.diff!==null?(S.mail||[]).length:0;mb.style.display=n?'':'none';if(n)mb.textContent=tkH(tr('📜 Elçi mektubu ({0})',n));}}
 const lv=level(),nxt=ERAS[lv];$('top').innerHTML=tkH(tr('{0}<button id="era" data-act="era">Çağ {1} ▸<b>{2}</b></button><button class="sq" data-act="menu" aria-label="Menü">☰</button>{3}<button class="sq" data-act="save" aria-label="Kaydet">💾</button><button class="sq" data-act="help" aria-label="Nasıl oynanır">❓</button><button class="sq" data-act="snd" aria-label="Ses">{4}</button>',[[tr('Erzak'),S.food+'/'+storeCap(),'food'],[tr('Odun'),S.wood,'wood'],[tr('Altın'),S.gold,'gold'],[tr('Nüfus'),S.pop+'/'+cap(),'pop'],[tr('Mutlu'),'%'+S.happy,'happy']].map(a=>'<div>'+a[0]+'<b>'+a[1]+'</b>'+delta(a[2])+'</div>').join(''),lv,nxt?(S.hq?tr('🏛 büyüyor'):!hallWhy()?tr('🏛 hazır!'):S.xp+'/'+nxt[2]):tr('Son çağ'),fsCan()?'<button class="sq" data-act="fs" aria-label="Tam ekran">'+(fsOn()?'🗗':'⛶')+'</button>':'',mute?'🔇':'🔊'));
 const wx=WX[S.wx]||WX.gunes;
 DAYTXT=tr('{0} {saat} · {1} {2} {3} · {4}: {5} gün, {6}',(S.koy?realm()+' · ':'')+(S.diff?dz().n+' · ':'')+dateText(),SEASONS[season()][0],wx[0],wx[1],kab()?tr('Akın'):tr('Baskın'),Math.max(0,S.raid-S.day),SIDES[S.side]);CLK='';;
 $('warn').innerHTML=tkH(warnText());
 if(S.news!==lastNews){lastNews=S.news;$('news').textContent=tkH(S.news);$('news').classList.remove('gone');clearTimeout(newsTimer);newsTimer=setTimeout(()=>$('news').classList.add('gone'),7000);}
 let h='',m='';reconcile();
 if(S.diff===null&&!battle)m=tr('<p><b>Hoş geldin Muhtar!</b><br>Zaman kendiliğinden akar: sağ alttaki düğmeyle durdurabilir ya da hızlandırabilirsin. Mevsimler, hava ve pazar fiyatları köyünü etkiler. Kurallar için soldaki <b>?</b> düğmesine dokun.</p><p>Oyun seviyesini seç:</p>{0}',Object.entries(DIFF).map(([k,v])=>'<button class="choice" data-diff="'+k+'"><b>'+v.n+'</b> <small>'+v.d+'</small></button>').join(''));
 else if(cag()&&S.donUp&&!battle&&S.dec===null)m=donUpHtml();
 else if(S.eraUp&&!battle&&S.dec===null)m=tr('<p><b>🎉 Yeni çağ: {0} ({1})</b><br>{2}🔬 Yeni buluşlar: {3}{4}<br>Açılanlar: {5}, bina seviyesi {6}.<br>Komşu köyler de seninle birlikte gelişti.{7}</p><button class="choice" data-act="eraok"><b>Devam et</b></button>',ERAS[S.eraUp-1][0],ERAS[S.eraUp-1][1],kab()?stageText(S.eraUp)+'<br>':'',techOf(S.eraUp).join(', '),newProfs(S.eraUp).length?tr('<br>👷 Yeni meslekler: {0}',newProfs(S.eraUp).join(', ')):'',opens(S.eraUp).join(', '),S.eraUp,storyOf(S.eraUp));
 else if(eraOpen&&!battle&&cag()&&S.rs)m=donHtml();
 else if(eraOpen&&!battle)m=tr('<div class="row"><b>Çağlar · {0} puan</b><button data-act="era">Kapat ✕</button></div>{1}{2}<p><b>Çağ nasıl atlanır?</b> 1) Puanı ve hedefleri tamamla. 2) Bütün binaları bu çağın en yüksek seviyesine çıkar. 3) Ana binaya ({3}) dokun ve büyüt: bitince yeni çağ başlar.<br><small>Puan: gün geçir +15, yeni yapı ve araç +15, görev +40, baskını püskürt +60, bina yükselt +10, köy al +120.</small></p>',S.xp,ERAS.map((r,i)=>tr('<div class="req{0}"><p><b>{1}Çağ {2}: {3}</b> <small>{4}{5}</small><br><small>🔬 {6}</small><br>{7}</p></div>',i<level()?'':' lock',i<level()?'✓ ':'🔒 ',i+1,r[0],r[1],i<level()?'':tr(' · {0} puan',r[2]),techOf(i+1).join(' · '),opens(i+1).join(', ')||tr('Temel köy hayatı'))).join(''),hallEraHtml(),hallName());
 else if(S.over==='stars'&&!battle&&(S.launchT===undefined||time-S.launchT>7||time<S.launchT))m=cag()?finHtml():tr('<p><b>🌌 Yıldızlara ulaştın!</b> {0} bir mağara ateşinin başından başlayan yolculuğunu {1} günde tamamladı: taştan tunca, demirden çeliğe, buhardan yıldızlara. {2} kişilik halkın şimdi yeni dünyalara yelken açıyor.</p><button data-act="reset">Yeni yolculuğa başla</button>',esc(realm()),S.day,S.pop);
 else if(S.over==='win'&&!battle)m=kab()?tr('<p><b>Tebrikler {0}!</b> Bütün boyları tek bayrak altında birleştirdin; {1} artık senin. {2} günde, {3} kişilik bir oba kurdun.</p><button data-act="endless">Oynamaya devam et</button> <button data-act="reset">Yeni oyun kur</button>',esc(lname()),esc(S.ulke||tr('Anadolu')),S.day,S.pop):tr('<p><b>Tebrikler {0}!</b> On köyün hepsi sana bağlandı. {1} günde, {2} kişilik bir köy kurdun.</p><button data-act="endless">Oynamaya devam et</button> <button data-act="reset">Yeni köy kur</button>',esc(lname()),S.day,S.pop);
 else if(battle){const gn={p:0,o:0,s:0};for(const a of battle.u)if(a.side===0&&a.hp>0&&gn[CLS(a.type)]!==undefined)gn[CLS(a.type)]++;const sl=battle.sel||'all',gb=(k,l,n)=>n||k==='all'?'<button data-act="bsel:'+k+'" class="'+(sl===k?'on':'')+'">'+l+(n?' '+n:'')+'</button>':'';
  h=tr('<div class="center bctl">{0}{1}{2}{3}<button data-act="hold" class="{4}">{5}</button><button data-act="nara" {6}><b>📣 Nara</b> (6 sn, 1 kez)</button>{7}</div>',gb('all',tr('👥 Hepsi'),0),gb('p',tr('🗡️ Mızraklı'),gn.p),gb('o',tr('🏹 Okçu'),gn.o),gb('s',tr('🐎 Süvari'),gn.s),battle.hold?'on':'',battle.hold?tr('🛡️ Mevzi tutuluyor'):tr('⚔️ Saldırıda'),battle.used?'disabled':'',battle.kind!=='sea'?tr('<button data-act="retreat" {0}>🏳 Geri çekil</button>',battle.retreat?'disabled':''):'');if(typeof emirHtml!=='undefined')h=h.replace(/<\/div>$/,emirHtml()+'</div>');}
 else if(S.dec!==null){const d=D[S.dec];m='<p><b>'+d[0]+'</b><br>'+decText(d)+'</p>'+d[2].map((c,i)=>'<button class="choice" data-pick="'+i+'" '+(canPay(c)?'':'disabled')+'><b>'+c[0]+'</b>'+(Object.keys(c[1]).length?' <small>('+Object.entries(c[1]).map(([k,v])=>v+' '+RES[k]).join(', ')+')</small>':'')+(c[2].pop&&S.pop>=cap()?tr(' <small>(evde yer yok)</small>'):'')+'</button>').join('');}
 else if(campOpen&&S.camp&&S.camp.alive&&!battle)m=campHtml();
 else if(MP.open&&!battle)m=mpHtml();
 else if(adayOpen&&S.cand&&!battle)m=adayHtml();
 else if(mailOpen&&(S.mail||[]).length&&!battle)m=mailHtml();
 else if(sec&&!battle&&secYer(sec))m=secHtml();
 else if(gorev!==null&&!battle)m=gorevHtml();
 else if(consSel!==null&&S.cons[consSel]&&!battle)m=consHtml(consSel);
 else if(upSel!==null&&S.b[upSel]&&!battle)m=upHtml(upSel);
 else if(mkOpen&&!battle)m=mkHtml();
 else if(vill!==null&&!rvKnown(vill))m=tr('<div class="row"><b>{0} · ❓</b><button data-act="vclose">Kapat ✕</button></div><p>Bu köy sisin içinde: kaç kişi yaşadığı, kaç savaşçısı olduğu ve hangi çağda olduğu bilinmiyor. Bir <b>kâşif</b> gönder; çevresi açılınca bütün bilgileri görünür.</p>{1}{2}{3}',rtitle(vill),scoutBtn(),peaceHtml(vill),envHtml(vill));
 else if(vill!==null&&kvAcik()&&S.rv[vill].yp)m=kvPanel(vill);
 else if(vill!==null){const t=S.taken.includes(vill);m=tr('<div class="row"><b>{0}</b><button data-act="vclose">Kapat ✕</button></div><p>{1}</p>{2}',rtitle(vill),t?tr('{0} kişilik köy sana bağlı: her gün {1} altın, {2} erzak gönderiyor.<br>{3}',rivalPop(vill),1+rivalEra(vill),2+rivalEra(vill),rvInfo(vill)):tr('{0} kişi yaşıyor, {1} savaşçısı var. {2} yaşıyorlar.<br>{3}<br>Senin gücün: <b>{4}</b> · Onların: <b>{5}</b> → {6}<br>{7}<small>Bozguna uğrayan asker kaçar; yaralıların bir kısmı iyileşip döner.</small>',rivalPop(vill),power(vill),ERAS[rivalEra(vill)-1][0],rvInfo(vill),myPower(),power(vill),myPower()>=power(vill)*1.2?tr('<b style="color:#2f7a1f">kazanma şansın yüksek</b>'):myPower()>=power(vill)*.8?tr('<b style="color:#9a5a00">zorlu bir savaş</b>'):tr('<b style="color:#b02a12">büyük ihtimalle kaybedersin</b>'),warFactors(vill)),t?'':peaceHtml(vill)+envHtml(vill)+'<button data-raid="'+vill+'" '+(S.guards<1?'disabled':'')+'><b>'+(S.peace.includes(vill)?tr('⚔️ Barışı boz, sefer düzenle'):tr('⚔️ Sefer düzenle'))+'</b></button>');}
 else if(hallOpen)m=hallHtml();
 else if(questOpen&&!battle)m=questHtml();
 else if(rsOpen&&!battle)m=rsHtml();
 else if(fishOpen&&!battle)m=fishHtml();
 else if(milOpen&&!battle)m=milHtml();
 else if(profOpen&&!battle)m=profHtml();
 else if(helpOpen)m=helpHtml();
 else if(info){const n={};for(const j of jobsList())if(j.r!=='muhtar'&&j.r!=='istek')n[j.r]=(n[j.r]||0)+1;const empty=emptyPlaces().length;
  const nv=needAvg(),hm=homeMap(),evsiz=(S.asg||[]).filter(a=>!(hm.get(a.id)>=0)).length;m=tr('<div class="row"><b>Köy bilgisi</b><button data-act="info">Kapat ✕</button></div><p><b>📅 {0} · 🕒 {1}</b> ({2})<br>{3} · {4}{5} · Yemek yeri: {6}<br><b>{7}</b> · {8} gün kaldı. {9}{10}{11}{12}<br><b>Hava:</b> {13} {14} ({15}). <b>Pazar fiyatı:</b> erzak başına {16} altın.<br><b>Ambar:</b> en fazla {17} erzak saklanır; fazlası çürür. Her depo 120 yer açar.<br><b>Kalabalık:</b> her 10 kişi mutluluğu günde 1 düşürür; çeşme, kahve, okul, cami ve sağlık ocağı bunu dengeler.<br>{18}{19}<br>{20}<br>{21}<br>{22}<br><b>🧭 Keşif:</b> {23}{24} <button data-fogt="1">{25}</button> Pazar fazla odunu da satar.<br><b>Bozulma:</b> sebze, meyve, süt, balık ve yumurta her gün biraz bozulur; depoları bunu azaltır.<br>Stok: {26}. {27}</p><div class="cols">{28}</div>{29}<div class="row"><span>Seviye</span><span>{30}</span></div><button data-act="reset">Baştan başla</button>',dateText(),clock(),{uyku:tr('uyku vakti'),sabah:'sabah',is:tr('iş vakti'),ogle:tr('öğle yemeği'),aksam:tr('akşam: yemek ve ev')}[phase()],needBar(nv.tok,tr('🍲 Ortalama tokluk')),needBar(nv.enr,tr('😴 Ortalama dinçlik')),evsiz?tr(' · <b style="color:#b02a12">{0} köylü evsiz</b>',evsiz):'',eatSpots().length||tr('yok (evlerinde yerler, daha yavaş doyarlar)'),SEASONS[season()][0],seasonLeft(),SEASONS[season()][1],season()===3?tr(' Günde {0} odun yanıyor.',heat()):'',S.reg?tr('<br><b>Bölge:</b> {0} {1} · {2}',BOLGE[S.reg].e,BOLGE[S.reg].n,BOLGE[S.reg].d):'',S.kok?tr('<br><b>Muhtar:</b> {0} {1} · {2}',KOKEN[S.kok].e,KOKEN[S.kok].n,KOKEN[S.kok].d):'',wx[0],wx[1],wx[2],PRICE[season()],storeCap(),civInfo(),graveHtml(),geoInfo(),vpriceTxt(),windTxt(),S.fogOn?tr('{0} bölge açık{1}',Object.keys(S.fog||{}).length,S.expT?'':tr(' (hepsi keşfedildi)')):tr('sis kapalı'),S.fogOn&&S.expT?' '+scoutBtn(1):'',S.fogOn?tr('🌫 Sisi kapat'):tr('🌫 Sisi aç'),Object.entries(PROD).map(([k,v])=>stockOf(k)+' '+v[0].toLocaleLowerCase('tr-TR')).join(', '),chainOn()?tr('Değirmen ve fırın çalışıyor.'):tr('Değirmen + fırın kurarsan buğday iki kat erzak olur.'),Object.entries(ROLES).filter(([r])=>n[r]).map(([r,v])=>'<div class="row"><span>'+v[0]+'</span><b>'+n[r]+'</b></div>').join(''),empty>0?tr('<p>{0} iş yerinde çalışan yok: 👷 Görevler’den köylü ata ya da ev kurup nüfusu artır.</p>',empty):'',Object.entries(DIFF).map(([k,v])=>'<button data-diff="'+k+'" class="'+(S.diff===k?'on':'')+'">'+v.n+'</button>').join(' '));}
 else if(open){
  const big=(ic,t,sm,em,attr,off)=>'<button class="card'+(off?' off':'')+'" '+attr+'><span class="ico">'+ic+'</span><b>'+t+'</b><small>'+sm+'</small><em>'+em+'</em></button>';
  if(tab==='kur')h=kurTray(big);
  else if(tab==='maden')h=tray(tr('Ocaklar taşlığın ya da damarın yanına kurulur · {0}',MINE.map(r=>GOODS[r][0]+' <b>'+Math.floor(S[r]||0)+'</b>').join(' · ')),catB('maden').map(card).join(''));
  else if(tab==='depo')h=tray(tr('Stok · {0} · {1}',MINE.map(r=>GOODS[r][0]+' '+GOODS[r][1]+' <b>'+Math.floor(S[r]||0)+'/'+mineCap(r)+'</b>').join(' · '),Object.entries(PROD).map(([k,v])=>v[0]+' <b>'+stockOf(k)+'</b>').join(' · ')),big('🏪',mkName(),tr('Al, sat, takas'),tr('{0} alışveriş hakkı',mkLeft()),'data-act="mk"')+catB('depo').map(card).join(''));
  else if(tab==='arac')h=tray(tr('Çağ {0} · {1} · araçlar köy yollarında dolaşır',level(),ERAS[level()-1][0]),Object.keys(VEH).map(card).join('')+card('okuz'));
  else if(tab==='yol')h=tray(tr('Yol türünü seç: başlangıca, sonra gideceği yere dokun · mutluluk +{0}/gün',roadJoy()),Object.keys(ROAD).map(k=>card('yol_'+k)).join(''));
  else if(tab==='koy')h=tray(tr('Halk · karta dokun ya da yukarı sürükle'),big('📋',tr('Kim ne yapıyor?'),tr('{0} kişi',S.pop),tr('Mevsim, hava, ambar'),'data-act="info"')+big('👷',tr('Görevler'),tr('{0} köylü',(S.asg||[]).length),emptyPlaces().length?tr('{0} iş yeri boş',emptyPlaces().length):tr('Görev ver, değiştir'),'data-act="gall"')+big('📜',tr('Meslekler'),FREEJ.length+tr(' serbest meslek'),tr('Çağa ve araştırmaya göre açılır'),'data-act="prof"')+(S.fogOn&&S.expT?big('🧭',tr('Keşif'),profN('kasif')+' '+ROLES.kasif[0].toLocaleLowerCase('tr-TR'),tr('Dokun: bir köylüyü keşfe gönder'),'data-scout="1"'):'')+big('🔬',tr('Araştırma'),S.rs.cur?RS[S.rs.cur][0]:tr('Günde {0} puan',rsPts()),S.rs.cur?Math.round(100*S.rs.got/RS[S.rs.cur][3])+'%':ttDoneN()+'/'+Object.keys(RS).filter(k=>rsVis(k)&&!ttInh(k)).length+tr(' tamam'),'data-act="rs"')+big('📖',tr('Medeniyet'),tr('{0} kayıt',(S.chron||[]).length),S.histNew?tr('Yeni sayfa!'):tr('Hikâye ve icatlar'),'data-act="hist"')+big('🎣',tr('Balıkçılık'),tr('{0} balıkçı · {1}',fishers(),GEAR[fishLv()-1]),S.fq?tr('Sipariş var!'):tr('{0} balık',Object.values(S.fsh).reduce((a,b)=>a+b,0)),'data-act="fish"')+big('🍲',tr('Köy sofrası'),tr('25 erzak'),tr('Mutluluk +18'),'data-act="feast"',S.food<25)+catB('koy').map(card).join('')+MENU.koy.map(card).join(''));
  else if(tab==='hayvan')h=tray(Object.keys(PEN).map(q=>penName[q]+' <b>'+penCount(q)+'/'+penCap(q)+'</b>').join(' · '),MENU.hayvan.map(card).join(''));
  else h=tray(tr('{0} {1}{2} · Asker <b>{3}/{4}</b> · 🔦 Gece nöbeti <b>{5}</b>{6}',SIDES[S.side][0].toUpperCase()+SIDES[S.side].slice(1),raidN(),kab()&&S.atk!=null?tr(' akıncı ({0})',rname(S.atk)):tr(' haydut'),S.guards,guardCap(),nightWatch(),(S.tq||[]).length?tr(' · eğitimde {0}',S.tq.length):''),(count('kulube')?big('🏰',B.kulube.n,tr('Eğitim sırası {0}/5',(S.tq||[]).length),tr('Sırayı gör'),'data-act="army"'):'')+big('🎖',tr('Ordu ve seferler'),'🛡'+(S.mil.tank||0)+' ✈️'+(S.mil.ucak||0),isleOK()?tr('🏝 Ada seferleri'):tr('Araştırmayla açılır'),'data-act="mil"')+catB('savas').map(card).join('')+Object.keys(TRAIN).map(trainCard).join('')+MENU.savas.map(card).join('')+RIVALS.map((r,i)=>[r,i]).sort((a,b)=>a[0][1]-b[0][1]).map(([r,i])=>S.peace.includes(i)?big('🕊️',rname(i),rvKnown(i)?tr('{0} savaşçı',power(i)):tr('❓ bilinmiyor'),tr('Barış · ticaret'),'data-vill="'+i+'"'):!rvKnown(i)?big('❓',rname(i),tr('keşfedilmedi'),tr('Kâşif gönder'),'data-vill="'+i+'"'):big('⚔️',rname(i),tr('{0} savaşçı',power(i)),S.taken.includes(i)?tr('Sana bağlı'):S.guards<1?tr('Bekçi gerek'):myPower()>=power(i)*1.2?tr('Şans yüksek'):myPower()>=power(i)*.8?tr('Zorlu savaş'):tr('Çok riskli'),'data-raid="'+i+'"',S.taken.includes(i)||S.guards<1)).join(''));
 }
 if(menuStep){m='';h='';}
 modalUp=!!m;
 const old=$('panel').querySelector('.tray'),sx=old&&old.dataset.tab===tab?old.scrollLeft:0;
 $('panel').innerHTML=tkH(h);$('modal').innerHTML=tkH(m);
 const trayEl=$('panel').querySelector('.tray');if(trayEl){trayEl.dataset.tab=tab;trayEl.scrollLeft=sx;}
 document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',open&&b.dataset.tab===tab));
 $('tabs').style.display=battle?'none':'';if(battle)$('more').classList.remove('on');
 $('zoom').style.display=h&&open&&!battle?'none':'';
 $('panel').style.visibility='';
 $('hallbtn').innerHTML=tkH((kab()?tr('<i>⛺</i>Otağ'):tr('<i>🏛️</i>Muhtarlık'))+(S.req.length?' '+S.req.length:''));$('editbtn').classList.toggle('on',edit);document.querySelectorAll('#more button').forEach(b=>b.classList.toggle('on',open&&b.dataset.tab===tab));$('morebtn').classList.toggle('on',edit||open&&['hayvan','arac','yol'].includes(tab));$('hallbtn').classList.toggle('on',S.req.length>0);
 banner();questCard();
 $('next').disabled=!!battle||!!S.over||S.dec!==null||S.diff===null;
 $('next').textContent=tkH(battle?tr('Savaş sürüyor…'):S.dec!==null?tr('Önce karar ver'):tr('Günü geçir ▶'));
$('spd').textContent=tkH(SPEEDS[S.spd??1]);$('spd').classList.toggle('on',!S.spd);$('spd').style.display=battle||h?'none':'';
 
};
const render$1=()=>{render$0(...arguments);guideTick();};
return render$1(...arguments);}
let armed=0,ghostUntil=0;
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.act==='more'){$('more').classList.toggle('on');sfx('place');render();return;}if(!b.closest('#guide'))$('more').classList.remove('on');
 if(noClick){noClick=false;return;}
 if(performance.now()<ghostUntil&&b.closest('#modal'))return; // haritaya dokunuşun ardından gelen hayalet tıklama, yeni açılan penceredeki düğmeye basmasın
 if(sec&&!d.secb)sec=null;
 if(d.m!==undefined||d.o!==undefined||d.lk!==undefined){menuClick(d);return;}
 if(d.act==='rts'){rtsBox=!rtsBox;if(rtsBox){edit=false;pick=null;}sfx('place');rtsBarUp();render();return;}if(d.act==='rally'){rallyPick=true;upSel=null;say(tr('📍 Haritada askerlerin toplanacağı yere dokun'));render();return;}if(d.act==='rallyoff'){S.rally=null;save();render();return;}if(d.act==='rtsclr'){rtsClear();sfx('place');return;}if(d.act==='rtsall'){rtsAll();return;}
 if(d.act==='menu'){menuStep='main';renderMenu();render();return;}
 if(d.act==='fs'){toggleFull();return;}
 if(d.act==='save'){if(battle){say(tr('Savaş bitince kaydedebilirsin'));return;}saveFlush();cloudSave(true);sfx('chime');say(S.slot?tr('Kaydedildi · Yuva {0}{1}',S.slot,acct.state==='on'?' ☁️':''):tr('Kaydedildi'));return;}
 if(d.diff){const first=S.diff===null;S.diff=d.diff;const D_=dz();if(first){S.food=D_.food;S.wood=D_.wood;S.gold=D_.gold;S.raid=D_.first;S.news=tr('Muhtar, hoş geldin! İlk baskın {0}. günde: önce ordu evi kur, sonra bekçi eğit.',D_.first);}save();render();}
 else if(d.act==='help'){helpOpen=!helpOpen;upSel=null;open=false;info=false;hallOpen=false;vill=null;mkOpen=false;consSel=null;eraOpen=false;pick=null;edit=false;render();}
 else if(d.act==='snd'){mute=!mute;try{localStorage.setItem('muhtarSes',mute?'0':'1')}catch(x){}render();if(!mute)sfx('place');}
 else if(d.act==='spd'){S.spd=((S.spd??1)+1)%SPEEDS.length;save();render();}
 else if(d.act==='edit'){if(battle||S.diff===null)return;upSel=null;edit=!edit;sel=null;pick=null;ghost=null;roadStart=null;open=false;info=false;hallOpen=false;vill=null;mkOpen=false;consSel=null;msg='';render();}
 else if(d.act==='done')stopEdit();
 else if(d.act==='del'){if(sel)removeObj(sel);}
 else if(d.act==='turn'){dondBas();}
 else if(d.item){const r=why(d.item);if(r){pick=null;say(r);}else{upSel=null;edit=false;sel=null;roadStart=null;pick=d.item;hallOpen=false;open=false;ghost=isRoad(d.item)?null:{x:cam.x,y:cam.y};msg='';render();}}
 else if(b.id==='quest'){if(mini){mini=false;questCard();}else{questOpen=!questOpen;render();}}
 else if(d.act==='qclose'){questOpen=false;render();}
 else if(d.act==='prof'){profOpen=true;open=false;render();}else if(d.act==='profclose'){profOpen=false;render();}
 else if(d.act==='qmini'){mini=!mini;questOpen=false;questCard();render();}
 else if(d.z){if(d.z==='home')focus(VIEW,homeZ());else if(d.z==='map'&&!S.cevrim&&S.diff!==null){dhAc();}else if(d.z==='map'){vill=null;mkOpen=false;consSel=null;focus({x:X0+WW/2,y:Y0+WH/2},minZ());}else kmYak(d.z==='in'?1.3:1/1.3);}
 else if(d.act==='era'){upSel=null;eraOpen=!eraOpen;open=false;info=false;hallOpen=false;vill=null;mkOpen=false;consSel=null;pick=null;ghost=null;edit=false;sel=null;render();}
 else if(d.act==='eraok'){S.eraUp=0;save();render();}
 else if(d.act==='upclose'){upSel=null;render();}
 else if(d.up!==undefined)upgrade(+d.up);
 else if(d.act==='hallup')hallUp();
 else if(d.act==='upall')upAll();
 else if(d.upgo!==undefined){hallOpen=false;eraOpen=false;upSel=+d.upgo;focus(slot(+d.upgo),homeZ());render();}
 else if(d.act==='vclose'){vill=null;mkOpen=false;consSel=null;render();}
 else if(d.act==='hall'){upSel=null;vill=null;mkOpen=false;consSel=null;hallOpen=!hallOpen;open=false;info=false;pick=null;ghost=null;if(hallOpen)focus(hallPos(),homeZ());render();}
 else if(d.act==='movehall'){hallOpen=false;pick='hall';dondK='hall';dondR=S.hall[2]||0;ghost=null;msg='';render();}
 else if(d.yes)helpReq(+d.yes,true);
 else if(d.no)helpReq(+d.no,false);
 else if(d.tab){helpOpen=false;gorev=null;upSel=null;eraOpen=false;edit=false;sel=null;roadStart=null;vill=null;mkOpen=false;consSel=null;hallOpen=false;open=!(open&&tab===d.tab);tab=d.tab;pick=null;ghost=null;info=false;render();}
 else if(d.act==='zoomtog'){zoomTog(!document.getElementById('zoom').classList.contains('shut'));}
 else if(d.act==='yaw'){R3.yawBy(Math.PI/4);}
 else if(d.act==='tilt'){say(tr('Kamera: {0}',R3.tiltNext()));}
 else if(d.act==='rot'){rotPref=!rotated;try{localStorage.setItem('muhtarRot',rotPref?'1':'0')}catch(x){}fit();focus(VIEW,homeZ());}
 else if(d.act==='cancel'){open=true;cancelPick();}
 else if(d.act==='undo')takeBack();
 else if(d.act==='info'){info=!info;open=!info;render();}
 else if(d.act==='gall'){gorev='all';open=false;info=false;upSel=null;hallOpen=false;vill=null;mkOpen=false;consSel=null;render();}
 else if(d.act==='gclose'){gorev=null;render();}
 else if(d.act==='campclose'){campOpen=false;render();}else if(d.act==='campraid'){raidCamp();}
 else if(d.act==='mp'){MP.open=!MP.open;adayOpen=false;mailOpen=false;gorev=null;if(MP.open){mpPush(true);mpLoad();}render();}else if(d.act==='mpclose'){MP.open=false;render();}else if(d.act==='mprefresh'){mpLoad();}
 else if(d.pa!==undefined){startPvp(d.pa);}else if(d.ph!==undefined){mpGift(d.ph);}else if(d.pmo!==undefined){MP.msgFor=MP.msgFor===d.pmo?null:d.pmo;render();}else if(d.pm!==undefined){const k=d.pm.lastIndexOf(':');mpMsg(d.pm.slice(0,k),+d.pm.slice(k+1));}
 else if(d.act==='mail'){mailOpen=!mailOpen;adayOpen=false;render();}else if(d.act==='mailclose'){mailOpen=false;render();}else if(d.mail!==undefined){const[a,b]=d.mail.split(':');answerMail(+a,b==='1');}else if(d.env!==undefined){const[a,b]=d.env.split(':');sendEnvoy(+a,b);}
 else if(d.act==='aday'){adayOpen=!adayOpen;gorev=null;render();}else if(d.act==='adayclose'){adayOpen=false;render();}else if(d.ad!==undefined){takeCand(+d.ad);}
 else if(d.act==='gauto'){autoAssign();}
 else if(d.gv!==undefined){gorev=+d.gv;render();}
 else if(d.gj!==undefined){assignJob(gorev,d.gj);}
 else if(d.pick!==undefined)choose(+d.pick);
 else if(d.act==='launch'){if(erkenF()){gezSefer();return;}if(S.gold<800||S.wood<200||S.over)return;S.gold-=800;S.wood-=200;S.over='stars';S.fin=S.day;S.launchT=time;upSel=null;sfx('win');S.news=tr('🚀 Roket ateşlendi! {0} yıldızlara yükseliyor.',realm());quests();save();render();}
 else if(devClick(d)){}
 else if(d.ship){startShip(d.ship);}
 else if(d.train){startTrain(d.train);}
 else if(d.untrain!==undefined){cancelTrain(+d.untrain);}
 else if(d.unship!==undefined){unShip(+d.unship);}
 else if(d.mk){mkTrade(d.mk);}
 else if(d.rush!==undefined){rush(d.rush);}
 else if(d.arm){startArm(d.arm);}
 else if(d.act==='cclose'){consSel=null;render();}
 else if(d.peace!==undefined){signPeace(+d.peace);}
 else if(d.ally!==undefined){signAlly(+d.ally);}
 else if(d.tk){peaceTrade(d.tk);}
 else if(d.vill!==undefined){vill=+d.vill;open=false;upSel=null;focus(RPOS[vill],.4);render();}
 else if(d.act==='mk'){openMk();}
 else if(d.act==='army'){const bi=S.b.findIndex(b=>b==='kulube');if(bi>=0){upSel=bi;render();}}
 else if(d.act==='mkclose'){mkOpen=false;consSel=null;render();}
 else if(d.raid!==undefined){if(S.guards>0&&typeof yaraliN!=='undefined'&&S.guards<=yaraliN()){say(tr('Askerlerin yaralı; önce iyileşmelerini bekle'));return;}if(overseas(+d.raid)&&!warships()){say(tr('Denizaşırı sefer için savaş gemisi gerekir: limanda yap'));return;}if(S.taken.includes(+d.raid)){say(tr('Bu köy zaten sana bağlı'));return;}if(S.guards<1){say(tr('Önce bekçi koy'));return;}if(S.dec!==null){say(tr('Önce karar ver'));return;}if(S.peace.includes(+d.raid)){S.peace=S.peace.filter(x=>x!==+d.raid);S.happy=Math.max(0,S.happy-12);S.bf=(S.bf||0)+1;msg=tr('Barışı bozdun: halk ve komşular bunu unutmayacak');}open=false;vill=null;mkOpen=false;consSel=null;upSel=null;edit=false;sel=null;{const ri=+d.raid,fl=S.rv[ri].fleet||0;if(overseas(ri)&&fl>0){startBattle('sea',fl,undefined,{rival:ri,mode:'raid',etype:shipFor(rivalEra(ri)),next:ri});S.news=tr('⚓ {0}{1} donanmasıyla deniz savaşı: {2} gemi kıyılarını koruyor.',rname(ri),KW(),fl);render();return;}}startBattle('raid',power(+d.raid),+d.raid);S.news=rname(d.raid)+(kab()?tr(' boyuna akın başladı.'):tr(' köyüne sefer başladı.'));render();}
 else if(d.act==='feast')feast();
 else if(d.act==='nara')nara();
 else if(d.act==='retreat')retreat();
  else if(d.act==='hold'&&battle){battle.hold=!battle.hold;sfx('place');render();}
  else if(d.act&&d.act.startsWith('bsel:')&&battle){battle.sel=d.act.slice(5);sfx('place');render();}
 else if(d.act==='endless'){S.endless=true;S.over=null;S.news=tr('Oyun sürüyor: çağları ilerletmeye, köyünü büyütmeye devam et.');save();render();}
 else if(d.act==='reset'){if(!S.over&&Date.now()-armed>3000){armed=Date.now();b.textContent=tkH(tr('Emin misin? Tekrar dokun'));return;}info=false;newGameDraft();NG.slot=S.slot||0;renderMenu();render();}
 else if(b.id==='next')skipDay();
});
const world=e=>{if(R3.active())return R3.world(e);const q=loc(e);return{x:cam.x+(q.x-VW/2)/cam.z,y:cam.y+(q.y-VH/2)/cam.z,in:q.x>=0&&q.x<=VW&&q.y>=0&&q.y<=VH};};
document.addEventListener('pointerdown',e=>{noClick=false;const trayEl=e.target.closest('.tray'),b=e.target.closest('[data-item]');if(!trayEl){drag=null;return;}const q=loc(e);drag={k:b&&b.dataset.item,tr:trayEl,x:q.x,y:q.y,sx:trayEl.scrollLeft,mode:null};});
addEventListener('pointermove',e=>{if(!drag)return;const q=loc(e),dx=q.x-drag.x,dy=q.y-drag.y;
 if(!drag.mode){if(Math.hypot(dx,dy)<10)return;
  if(drag.k&&dy<0&&-dy>Math.abs(dx)){const r=why(drag.k);if(r){say(r);drag=null;return;}drag.mode='item';pick=drag.k;msg='';$('panel').style.visibility='hidden';banner();}
  else drag.mode='scroll';}
 if(drag.mode==='scroll'&&drag.k&&dy<-40&&!why(drag.k)){drag.mode='item';pick=drag.k;msg='';$('panel').style.visibility='hidden';banner();}
 if(drag.mode==='scroll'){noClick=true;drag.tr.scrollLeft=drag.sx-dx;}else{const p=world(e);ghost=p.in?p:null;}});
function endDrag(e,drop){
 if(drag&&drag.mode==='item'){noClick=true;const p=world(e),k=drag.k;pick=null;ghost=null;open=false;$('panel').style.visibility='';if(drop&&p.in&&loc(e).y<VH-60){place(k,p.x,p.y-(e.pointerType==='touch'?20/cam.z:0));if(isRoad(k))pick=k;}else open=true;render();}
 drag=null;}
addEventListener('pointerup',e=>endDrag(e,true));
addEventListener('pointercancel',e=>endDrag(e,false));
document.addEventListener('wheel',e=>{const trayEl=e.target.closest('.tray');if(trayEl){trayEl.scrollLeft+=e.deltaX+e.deltaY;e.preventDefault();}},{passive:false});
