// ORIGEN — modül: diplomasi (tools/split_modules.js ile index.html ana betiğinden bölündü; yükleme sırası: cekirdek → ekonomi → rakipler → diplomasi → savas → cizim → arayuz)

// ---- barış ve ticaret ----
const peaceCost=i=>Math.round((15+power(i)*2)*(1+.5*(S.bf||0)));
// çarşı malları: [simge, ad, bir alışverişteki miktar, çarşının olağan stoku]
const GOODS={food:['🌾',tr('Erzak'),10,300],wood:['🪵',tr('Odun'),10,200],tas:['🪨',tr('Taş'),10,150],maden:['⛏️',tr('Demir'),5,60],bakir:['🟤',tr('Bakır'),5,60],kalay:['🔘',tr('Kalay'),5,40],komur:['⚫',tr('Kömür'),10,120],cevher:['💎',tr('Değerli taş'),1,6],bal:['🍯',tr('Bal'),5,40],sut:['🥛',tr('Süt'),5,60],meyve:['🍎',tr('Meyve'),5,80],at:['🐎',tr('At'),1,6],kilim:['🧶',tr('Kilim'),1,8]};
const gname=r=>GOODS[r][1].toLocaleLowerCase('tr-TR');
function mbase(r,now){return r==='food'?PRICE[now]:{wood:.6,tas:.5,maden:2.6,bakir:2.1,kalay:2.6,komur:.9,cevher:38,bal:2.2,sut:[.9,.8,.9,1.2][now],meyve:[1.3,.8,.9,1.6][now],at:45,kilim:24}[r];}
function mprice(r,now){const tg=GOODS[r][3];return mbase(r,now)*Math.max(.55,Math.min(1.9,1+(tg-(S.mk[r]||0))/tg*.7));}
const MINE=['tas','maden','cevher','bakir','komur','kalay'];
const haveG=r=>MINE.includes(r)?Math.floor(S[r]||0):r==='food'?S.food:r==='wood'?S.wood:r==='at'?srSatL('at').length:r==='kilim'?0:Math.min(S.st[r]||0,S.food);
// çarşıdan alınan at ahırın yakınına bağlanır
function placeHorse(){for(let t=0;t<80;t++){const a=t*2.39,r=160+(t%8)*40,q=spot('at',HOME.x+Math.cos(a)*r,HOME.y+60+Math.sin(a)*r*.6);if(valid('at',q.x,q.y)){S.x.push({k:'at',x:q.x,y:q.y,id:++S.nid});return true;}}return false;}
const mkLeft=()=>99; // günlük alışveriş sınırı kaldırıldı
const mkName=()=>cag()&&(S.don||9)<4?tr('Takas alanı'):cag()&&S.don<6?tr('Kervan pazarı'):cag()&&S.don===6?tr('Agora'):cag()&&S.don===7?tr('Kervan hanı ve panayır'):cag()&&S.don===8?tr('Bedesten ve kent meydanı'):cag()&&S.don===9?tr('Borsa meydanı'):cag()&&S.don===10?tr('Demir ve cam çarşı'):cag()&&S.don===11?tr('Büyük mağaza meydanı'):cag()&&S.don===12?tr('Sergi sarayı ve meydan'):cag()&&S.don===13?tr('Modern çarşı ve akaryakıt'):cag()&&S.don===14?tr('Alışveriş merkezi'):cag()&&S.don===15?tr('Eğlence ve alışveriş merkezi'):cag()&&S.don===16?tr('Yaşam merkezi'):cag()&&S.don===17?tr('Akıllı pazar'):cag()&&S.don===18?tr('Otonom pazar'):cag()&&S.don===19?tr('Biyo pazar'):cag()&&S.don===20?tr('Gökyüzü çarşısı'):cag()&&S.don===21?tr('Yıldız limanı pazarı'):cag()&&S.don===22?tr('Gezegenler pazarı'):cag()&&S.don===23?tr('Yıldız pazarı'):cag()&&S.don===24?tr('Galaktik pazar'):cag()&&S.don===25?tr('Kozmik pazar'):kab()?tr('Kervansaray'):tr('Büyük Çarşı');
const relOf=i=>S.taken.includes(i)?tr('bağlı'):(S.ally||[]).includes(i)?tr('🤝 müttefik'):S.peace.includes(i)?tr('🕊 dost'):kab()?tr('düşman'):tr('komşu');
// her gün: bağımsız köyler fazlasını çarşıya satar, eksiğini oradan alır; kasaba halkı tüketir
function marketDay(now){const M=S.mk,lg=[];M.who=[];
 S.rv.forEach((v,i)=>{if(S.taken.includes(i)||!reach(i))return;if(typeof krPazar!=='undefined'&&krPazar(i,v,now))return;/* kara yolu varsa mal kervanla gider (js/kervan.js) */let did=0;
  const ok=r=>mprice(r,now)>=mbase(r,now)*.8;
  if(v.food>v.pop*5&&ok('food')){const n=Math.min(12,v.food-v.pop*5);v.food-=n;v.gold+=Math.round(n*mprice('food',now)*.85);M.food+=n;lg.push([i,'s','food',n]);did=1;}
  else if(v.food<v.pop*2){const p=mprice('food',now)*1.15,n=Math.min(10,M.food-20,Math.floor(v.gold/p));if(n>0){v.food+=n;v.gold-=Math.ceil(n*p);M.food-=n;lg.push([i,'b','food',n]);did=1;}}
  if(v.wood>90&&ok('wood')){const n=Math.min(12,v.wood-90);v.wood-=n;v.gold+=Math.round(n*mprice('wood',now)*.85);M.wood+=n;lg.push([i,'s','wood',n]);did=1;}
  else if(v.wood<20){const p=mprice('wood',now)*1.15,n=Math.min(10,M.wood-20,Math.floor(v.gold/p));if(n>0){v.wood+=n;v.gold-=Math.ceil(n*p);M.wood-=n;lg.push([i,'b','wood',n]);did=1;}}
  if(did)M.who.push(i);});
 S.rv.forEach((v,i)=>{if(S.taken.includes(i)||Math.random()>.3||typeof krVar!=='undefined'&&krVar()&&RPOS[i]&&sameCont(RPOS[i])&&krYol(i,'c'))return;const opts=kab()?['at','at','kilim','kilim','sut','bal']:['bal','meyve','meyve','sut','kilim','at'],r=opts[ri(opts.length)],n=GOODS[r][2];
  if(v.gold>150&&Math.random()<.3&&M[r]>=n){M[r]-=n;v.gold-=Math.ceil(n*mprice(r,now)*1.15);v.happy=Math.min(100,v.happy+3);lg.push([i,'b',r,n]);}
  else if(mprice(r,now)>=mbase(r,now)*.8){M[r]+=n;v.gold+=Math.round(n*mprice(r,now)*.85);lg.push([i,'s',r,n]);}else return;if(!M.who.includes(i))M.who.push(i);});
 for(const r of['bal','sut','meyve','at','kilim','tas','maden','cevher','bakir','komur','kalay'])M[r]=Math.max(0,Math.round(M[r]*.95+GOODS[r][3]*.04));
 M.food=Math.max(40,Math.min(900,Math.round(M.food*.9)+(now===3?4:22)));M.wood=Math.max(30,Math.min(700,Math.round(M.wood*.9)+(now===3?8:16)));
 M.log=(M.gl||[]).concat(lg.sort(()=>Math.random()-.5)).slice(0,7);M.gl=[];}
function peaceDay(msg){S.peace=S.peace.filter(i=>!S.taken.includes(i));let gg=0;for(const i of S.peace){const v=S.rv[i];gg+=1+(v.pazar?1:0);v.gold+=1;}S.ally=(S.ally||[]).filter(i=>S.peace.includes(i));gg+=S.ally.length;S.gold+=gg;
 if(gg&&Math.random()<.2)msg.push(tr('🕊 Barış ticareti: dost {0} kervanlar gidip geliyor, +{1} altın.',kab()?'boylarla':tr('köylerle'),gg));
 for(const k of S.rpeace){const[a,b]=k.split('-').map(Number);if(S.rv[a])S.rv[a].gold++;if(S.rv[b])S.rv[b].gold++;}}
function mkTrade(v){const[t,r]=v.split(':');if(!GOODS[r]||!mkLeft()||battle)return;const p=mprice(r,season()),n=GOODS[r][2],M=S.mk;
 if(t==='s'){if(r==='kilim'||haveG(r)<n)return;if(r==='food')S.food-=n;else if(r==='wood')S.wood-=n;else if(MINE.includes(r))S[r]-=n;else if(r==='at'){const e=srSat('at');if(!e)return;srCikar(e);}else{S.st[r]-=n;S.food-=n;}
  const gain=Math.round(n*p*.85*(S.kok==='tuccar'?1.15:1)*(1+.1*Math.min(2,traitN('pazarci'))));M[r]+=n;S.gold+=gain;say(tr('Çarşıda {0} {1} sattın: +{2} altın',n,gname(r),gain));}
 else{const cost=Math.ceil(n*p*1.15);if(S.gold<cost||M[r]<n)return;
  if(r==='at'){if(penCount('buyuk')>=penCap('buyuk')){say(tr('Ahırda yer yok'));return;}if(!placeHorse()){say(tr('Atı bağlayacak yer bulunamadı'));return;}}
  else if(r==='kilim')S.happy=Math.min(100,S.happy+8);else if(r==='food')S.food+=n;else if(r==='wood')S.wood+=n;else if(MINE.includes(r))S[r]=(S[r]||0)+n;else addFood(r,n);
  S.gold-=cost;M[r]-=n;say(tr('Çarşıdan {0} {1} aldın: −{2} altın{3}',n,gname(r),cost,r==='kilim'?tr(' · halk sevindi'):''));}
 if(S.mkd!==S.day){S.mkd=S.day;S.mkn=0;}S.mkn++;S.mkTot=(S.mkTot||0)+1;if(t==='b'&&r==='kilim')S.kilimN=(S.kilimN||0)+1;S.mkt=S.day;sfx('chime');save();render();}
function signPeace(i){if(S.taken.includes(i)||S.peace.includes(i)||battle)return;if(!reach(i)){say(tr('Denizaşırı halka ulaşmak için gemi gerekir: liman kur'));return;}const c=peaceCost(i);if(S.gold<c){say(tr('{0} altın gerekiyor',c));return;}
 S.gold-=c;S.peace.push(i);(S.pday??={})[i]=S.day;S.rv[i].gold+=c;relAdd(i,20);if(kab()&&S.atk===i)S.atk=pickAtk();S.news=tr('🕊 {0}{1} ile barış imzalandı. Artık aranızda kervanlar işleyecek.',rname(i),KW());say(tr('Barış imzalandı'));sfx('win');save();render();}
const allyCost=i=>Math.round(peaceCost(i)*1.5),allyWait=i=>Math.max(0,2-(S.day-((S.pday||{})[i]??-99)));
// ---- diplomasi: elçiler, mektuplar, anlaşmalar ----
// ilişki puanı −100..100; elçi gidip gelir (bir gün yol), cevabı dönüşte gelir; gelen elçinin mektubu muhtara düşer
const DK={baris:tr('🕊 Barış teklifi'),harac:tr('💰 Haraç talebi'),ittifak:tr('🤝 İttifak teklifi'),ticaret:tr('📜 Ticaret anlaşması'),yardim:tr('🌾 Yardım isteği'),sifa:tr('🩹 Şifacı isteği'),erzakG:tr('🌾 Erzak yardımı'),sifaG:tr('🩹 Şifacı ve ilaç'),hediye:tr('🎁 Hediye'),birlik:tr('🏳 Birlik teklifi'),yol:tr('🛡 Yol koruma anlaşması'),devriye:tr('🛡 Devriye isteği'),gecis:tr('🚩 Yol vergisine itiraz')};
const unionCost=i=>60+40*rivalEra(i)+5*(S.rv[i].pop||0);
// barış yoluyla bağlanma: iyi dost olan komşu, çağın onunkinden geri değilse sana katılır
function bindRival(i,msg){if(S.taken.includes(i))return;S.taken.push(i);S.rv[i].lord=null;S.ally=(S.ally||[]).filter(x=>x!==i);addXp(60);if(S.taken.length===RIVALS.length&&!S.endless)S.over='win';msg.push(...quests());}
const relOfI=i=>Math.max(-100,Math.min(100,(S.rel||{})[i]||0)),relAdd=(i,n)=>{(S.rel??={})[i]=Math.max(-100,Math.min(100,relOfI(i)+n));};
const relTxt=i=>{const r=relOfI(i);return(r>=40?tr('😊 Çok iyi'):r>=15?tr('🙂 İyi'):r>-15?tr('😐 Nötr'):r>-40?tr('😒 Soğuk'):tr('😡 Düşmanca'))+' ('+(r>0?'+':'')+r+')';};
const hasPact=(i,k)=>(S.pacts||[]).some(p=>p.i===i&&p.k===k);
const ENVT_=()=>DAYLEN*.9;
// iki nokta arasında suya girmeyen yol: aynı yakadaysa düz; değilse köprülerden
function pathVia(a,b){if(GEOV===3)return c3Rota(a,b);const pts=[{x:a.x,y:a.y}];let cur={x:a.x,y:a.y};const X=crossings();
 for(let k=0;k<3&&zone(cur.x,cur.y)!==zone(b.x,b.y);k++){const za=zone(cur.x,cur.y),zb=zone(b.x,b.y);let best=null,bd=1e12;
  for(const c of X)for(const[e,x]of[[c.a,c.b],[c.b,c.a]]){if(e.z!==za)continue;const d=Math.hypot(e.x-cur.x,e.y-cur.y)+Math.hypot(b.x-x.x,b.y-x.y)+(x.z===zb?0:3000);if(d<bd){bd=d;best=[e,x];}}
  if(!best)return null;pts.push({x:best[0].x,y:best[0].y},{x:best[1].x,y:best[1].y});cur={x:best[1].x,y:best[1].y};}
 pts.push({x:b.x,y:b.y});return pts;}
// köyle komşu arasındaki yol (köprülü köy yolu): köy girişinden komşunun girişine
function roadPts(i){const r=RPOS[i];if(!r)return null;const[t0,t1]=roadRange(r),out=[],n=GEOV===3?Math.max(40,Math.ceil((spokeLen(spoke(HOME))+spokeLen(spoke(r)))/110)):40;for(let k=0;k<=n;k++)out.push(roadAt(r,t0+(t1-t0)*k/n));return out;}
function alongPts(P,f){let L=0;const seg=[];for(let k=1;k<P.length;k++){const d=Math.hypot(P[k].x-P[k-1].x,P[k].y-P[k-1].y);seg.push(d);L+=d;}let t=Math.max(0,Math.min(1,f))*L;
 for(let k=1;k<P.length;k++){if(t<=seg[k-1]||k===P.length-1){const u=seg[k-1]?Math.min(1,t/seg[k-1]):0;return{x:P[k-1].x+(P[k].x-P[k-1].x)*u,y:P[k-1].y+(P[k].y-P[k-1].y)*u,dx:P[k].x-P[k-1].x};}t-=seg[k-1];}return{x:P[0].x,y:P[0].y,dx:1};}
// yoldaki elçiler: çizim için konum
function envoys(){const now=gt(),out=[];for(const e of S.env||[]){const P=roadPts(e.i);if(!P)continue;const f=(now-e.t0)/ENVT_();if(f<0||f>2)continue;
 // giden elçi: köyden komşuya (0..1) sonra geri (1..2); gelen elçi: komşudan köye (0..1)
 let g=e.dir==='out'?(f<1?f:2-f):1-Math.min(1,f);const q=alongPts(P,g),back=e.dir==='out'?f>=1:true;let yk=null;if(e.amt&&e.dir==='out'){/* yardım yükü: arkadan gelen yüklü eşek, dönüşte boş */let L=0;for(let k=1;k<P.length;k++)L+=Math.hypot(P[k].x-P[k-1].x,P[k].y-P[k-1].y);const a=alongPts(P,Math.max(0,Math.min(1,g+(back?1:-1)*74/Math.max(200,L))));yk={x:a.x,y:a.y,dolu:!back,k:e.k};}
 out.push({x:q.x,y:q.y,d:(back?-1:1)*(q.dx>=0?1:-1),id:e.id,yk});}return out;}
function sendEnvoy(i,k){if(battle||S.taken.includes(i))return;if(!reach(i)){say(tr('Denizaşırı halka ulaşmak için gemi gerekir'));return;}if((S.env||[]).some(e=>e.i===i&&e.dir==='out')){say(tr('Elçin zaten yolda'));return;}
 if(k==='hediye'){if(S.gold<20){say(tr('20 altın gerekiyor'));return;}S.gold-=20;}
 let amt;if(k==='erzakG'||k==='sifaG'){const v=S.rv[i];if(yrSon(v)||!yrDar(v))return;amt=k==='erzakG'?yrErzak(v):yrIlac(v);if(k==='erzakG'){if(S.food<amt){say(tr('{0} erzak gerekiyor',amt));return;}S.food-=amt;}else{if(!v.sl||!hekimVar()){say(tr('Köyünde şifacı yok'));return;}if(S.gold<amt){say(tr('{0} altın gerekiyor',amt));return;}S.gold-=amt;}}
 if(k==='birlik'){const c=unionCost(i);if(S.gold<c){say(tr('{0} altın gerekiyor',c));return;}S.gold-=c;}
 (S.env??=[]).push({id:++S.nid,i,k,dir:'out',t0:gt(),...(amt?{amt}:{})});S.news=tr('📜 Elçin {0}{1} yola çıktı: {2}. Cevap iki gün içinde gelir.',rname(i),KW(),DK[k].slice(2).trim().toLocaleLowerCase('tr-TR'));sfx('place');save();render();}
// ---- zordaki komşuya yardım: v.yr son yardım günü, v.bor bize borçlu ----
const YRD=8,yrDar=v=>!!(v&&(v.sl||v.food<v.pop*2.5||(v.ks||0)>6||v.zr&&v.pop<v.zr*.93)),yrErzak=v=>Math.max(15,Math.min(240,Math.round(v.pop*1.6/5)*5)),yrIlac=v=>12+Math.round(v.pop/8),yrSon=v=>v.yr!==undefined&&S.day-v.yr<YRD;
function yrVer(i,k,n){const v=S.rv[i],nm=rname(i)+KW(),r0=relOfI(i),say_=()=>relOfI(i)-r0,ben=S.koy||tr('Köyün');v.yr=S.day;v.bor=1;
 if(k==='erzak'){const ac=v.food<v.pop*2.5;v.food+=n;v.happy=Math.min(100,(v.happy||50)+(ac?8:3));relAdd(i,ac?20:10);(S.later??=[]).push({day:S.day+5,i,gold:Math.round(12+n*.25)});if(v.log)kvLog(v,tr('🌾 {0} {1} erzak yardımı gönderdi',ben,n));return tr('🌾 {0} halkına {1} erzak ulaştı. İlişki +{2}.',nm,n,say_());}
 if(!v.sl){S.gold+=n;relAdd(i,6);return tr('🩹 Şifacın {0} yurduna vardığında salgın bitmişti; ilaçlar geri geldi. İlişki +{1}.',nm,say_());}
 v.sl.o*=.35;v.sl.g=Math.min(v.sl.g,4);v.happy=Math.min(100,(v.happy||50)+8);relAdd(i,22);if(v.log)kvLog(v,tr('🩹 {0} şifacı ve ilaç gönderdi',ben));return tr('🩹 Şifacın {0} yurdunda salgını kesti. İlişki +{1}.',nm,say_());}
// biz darda kalınca, yardım ettiğimiz dost komşu borcunu öder
function yrBorc(msg){if(S.food>=S.pop*1.5)return;const i=S.rv.findIndex((v,j)=>v.bor&&!S.taken.includes(j)&&relOfI(j)>=30&&v.food>v.pop*6&&reach(j));if(i<0||Math.random()>.3)return;const v=S.rv[i],n=Math.round(Math.min(S.pop*4,v.food*.3));delete v.bor;v.food-=n;S.food+=n;relAdd(i,5);if(v.log)kvLog(v,tr('🌾 {0} yurduna {1} erzak gönderdi',S.koy||tr('Köyün'),n));msg.unshift(tr('🌾 {0} iyiliğini unutmadı: darda kaldığını duyup {1} erzak gönderdi.',rname(i)+KW(),n));}
// elçinin dönüşü: komşunun kararı
function envoyBack(e,msg){const i=e.i,v=S.rv[i],r=relOfI(i),nm=rname(i)+KW();if(!v||S.taken.includes(i)||e.amt)return;let ok=false,t='';
 if(e.k==='hediye'){relAdd(i,15);v.gold+=20;t=tr('🎁 {0} hediyeni sevinçle aldı. İlişki +15.',nm);}
 else if(e.k==='baris'){ok=!S.peace.includes(i)&&(r>=10||Math.random()<.45+r/100);if(ok){S.peace.push(i);(S.pday??={})[i]=S.day;relAdd(i,20);if(kab()&&S.atk===i)S.atk=pickAtk();t=tr('🕊 {0} barış teklifini kabul etti! Kervanlar işlemeye başlayacak.',nm);}else{relAdd(i,-5);t=tr('✋ {0} barışa yanaşmadı. Hediyeyle ilişkiyi ısıt ya da barış bedeli öde.',nm);}}
 else if(e.k==='ticaret'){ok=S.peace.includes(i)&&r>=0&&!hasPact(i,'ticaret');if(ok){(S.pacts??=[]).push({i,k:'ticaret',end:S.day+20});relAdd(i,8);t=tr('📜 {0} ile 20 günlük ticaret anlaşması imzalandı: her gün +2 altın.',nm);}else{relAdd(i,-3);t=tr('✋ {0} ticaret anlaşmasını şimdilik istemiyor.',nm);}}
 else if(e.k==='ittifak'){ok=S.peace.includes(i)&&!(S.ally||[]).includes(i)&&r>=25;if(ok){(S.ally??=[]).push(i);relAdd(i,15);addXp(40);t=tr('🤝 {0} ittifak teklifini kabul etti! Savaşta yanında olacak.',nm);}else{relAdd(i,-4);t=tr('✋ {0} ittifak için daha çok güven istiyor (ilişki +25 olmalı).',nm);}}
 else if(e.k==='birlik'){const c=unionCost(i);ok=(S.ally||[]).includes(i)&&r>=50&&level()>=rivalEra(i);if(ok){const m2=[];bindRival(i,m2);t=tr('🏳 {0} birlik teklifini kabul etti! Artık sana bağlı, kan dökülmeden.{1}',nm,m2.length?' '+m2.join(' '):'');}else{S.gold+=Math.round(c/2);relAdd(i,-2);t=tr('✋ {0} birliğe henüz hazır değil{1}. Bedelin yarısı geri geldi.',nm,r<50?tr(' (ilişki +50 olmalı)'):level()<rivalEra(i)?tr(' (çağın onlarınkinden geri)'):'');}}
 else if(e.k==='harac'){ok=myPower()>power(i)*1.3;if(ok){const g=Math.round(15+v.gold*.2);v.gold-=g;S.gold+=g;relAdd(i,-25);t=tr('💰 {0} gücünden çekindi, {1} altın haraç gönderdi. İlişki −25.',nm,g);}else{relAdd(i,-15);t=tr('⚔ {0} haraç isteğini reddetti ve öfkelendi!',nm);if(kab()){S.atk=i;}S.raid=Math.min(S.raid,S.day+3);S.rtg=null;}}
 msg.push(t);}
// komşudan gelen elçi: teklif ya da istek; yardımı yalnız gerçekten darda olan ister
function incomingEnvoy(){const C=S.rv.map((v,i)=>i).filter(i=>!S.taken.includes(i)&&reach(i)&&!(S.env||[]).some(e=>e.i===i)&&!(S.mail||[]).some(m=>m.i===i));if(!C.length)return;
 {const D=C.filter(i=>yrDar(S.rv[i])&&!yrSon(S.rv[i])&&relOfI(i)>=-30);if(D.length&&Math.random()<.6){const i=D[Math.floor(Math.random()*D.length)],v=S.rv[i],k=v.sl&&hekimVar()?'sifa':v.food<v.pop*4||!cag()?'yardim':'';if(k){(S.env??=[]).push({id:++S.nid,i,k,dir:'in',t0:gt(),amt:k==='sifa'?yrIlac(v):yrErzak(v)});return;}}}
 const i=C[Math.floor(Math.random()*C.length)],r=relOfI(i),pc=S.peace.includes(i),al=(S.ally||[]).includes(i),L=[];
 if(!pc){if(r>=-10)L.push('baris','baris');if(power(i)>myPower()*1.2||r<-30)L.push('harac');}
 else{if(!al&&r>=20)L.push('ittifak');if(!hasPact(i,'ticaret'))L.push('ticaret');if(typeof hyTeh!=='undefined'&&krVar()&&sameCont(RPOS[i])&&!hasPact(i,'yol')&&hyTeh('h',i)>12)L.push('yol','yol');if(!cag())L.push('yardim');if(r>=30)L.push('hediye');}
 if(!L.length)return;const k=L[Math.floor(Math.random()*L.length)];(S.env??=[]).push({id:++S.nid,i,k,dir:'in',t0:gt(),amt:k==='harac'?Math.round(10+power(i)*1.5):k==='yardim'?15:0});}
function envoyArrive(e,msg){const nm=rname(e.i)+KW();if(e.k==='hediye'){S.gold+=20;relAdd(e.i,5);msg.push(tr('🎁 {0} elçisi 20 altın hediye getirdi.',nm));return;}
 (S.mail??=[]).push({id:e.id,i:e.i,k:e.k,amt:e.amt,day:S.day});msg.push(tr('📜 {0} elçisi geldi: {1}. Sağ üstten mektubu oku.',nm,DK[e.k].slice(2).trim().toLocaleLowerCase('tr-TR')));}
function answerMail(id,yes){const m=(S.mail||[]).find(x=>x.id===id);if(!m||battle)return;const i=m.i,v=S.rv[i],nm=rname(i)+KW();let t='';
 if(m.k==='baris'){if(yes){if(!S.peace.includes(i)){S.peace.push(i);(S.pday??={})[i]=S.day;}relAdd(i,20);if(kab()&&S.atk===i)S.atk=pickAtk();t=tr('🕊 {0} ile barış imzalandı.',nm);}else{relAdd(i,-10);t=tr('{0} barış elçisi eli boş döndü.',nm);}}
 else if(m.k==='harac'){if(yes){if(S.gold<m.amt){say(tr('{0} altın gerekiyor',m.amt));return;}S.gold-=m.amt;v.gold+=m.amt;relAdd(i,10);if(kab()&&S.atk===i)S.atk=pickAtk();t=tr('💰 {0} elçisine {1} altın haraç verildi; bir süre sakin kalacaklar.',nm,m.amt);}
  else{relAdd(i,-20);if(kab())S.atk=i;S.raid=Math.min(S.raid,S.day+3);S.rtg=null;t=tr('⚔ Haraç reddedildi! {0} saldırıya hazırlanıyor.',nm);}}
 else if(m.k==='ittifak'){if(yes){(S.ally??=[]).includes(i)||S.ally.push(i);relAdd(i,15);addXp(40);t='🤝 '+nm+tr(' ile ittifak kuruldu.');}else{relAdd(i,-8);t=tr('{0} ittifak teklifi geri çevrildi.',nm);}}
 else if(m.k==='ticaret'){if(yes){(S.pacts??=[]).push({i,k:'ticaret',end:S.day+20});relAdd(i,8);t=tr('📜 {0} ile 20 günlük ticaret anlaşması: her gün +2 altın.',nm);}else{relAdd(i,-3);t=tr('{0} ticaret teklifi geri çevrildi.',nm);}}
 else if(m.k==='yardim'){const n=m.amt||15;if(yes){if(S.food<n){say(tr('{0} erzak gerekiyor',n));return;}S.food-=n;t=yrVer(i,'erzak',n);}else{relAdd(i,-5);t=tr('{0} yardım isteği geri çevrildi.',nm);}}
 else if(m.k==='sifa'){if(yes){if(S.gold<m.amt){say(tr('{0} altın gerekiyor',m.amt));return;}S.gold-=m.amt;t=yrVer(i,'sifa',m.amt);}else{relAdd(i,-6);t=tr('{0} yardım isteği geri çevrildi.',nm);}}
 S.mail=S.mail.filter(x=>x!==m);if(!S.mail.length)mailOpen=false;S.news=t;sfx(yes?'chime':'place');save();render();}
function mailHtml(){return tr('<div class="row"><b>📜 Elçi mektupları</b><button data-act="mailclose">Kapat ✕</button></div>{0}<p><small>Cevapsız mektup 3 gün sonra geri çevrilmiş sayılır.</small></p>',(S.mail||[]).map(m=>{const nm=rname(m.i)+KW(),r=relTxt(m.i);
 const body={baris:tr('{0} elçisi: "Kan dökmeyelim, aramızda barış olsun." Kabul edersen kervanlar işler.',nm),harac:tr('{0} elçisi: "Gücümüz ortada. {1} altın haraç gönder, yoksa üstüne yürürüz!"',nm,m.amt),ittifak:tr('{0} elçisi: "Dostluğumuz sınandı. Kardeş olalım, savaşta yan yana duralım."',nm),ticaret:tr('{0} elçisi: "20 gün boyunca kervanlarımız birbirine açık olsun: her gün +2 altın."',nm),yardim:tr('{0} elçisi: "Ambarımız boşaldı, {1} erzak yardımı istiyoruz. Unutmayız."',nm,m.amt||15),sifa:tr('{0} elçisi: "Salgın halkımızı kırıyor. Şifacını ve ilaç gönder. Unutmayız."',nm),yol:tr('{0} elçisi: "Yolumuzu haydut bastı. 25 gün birlikte koruyalım, biz de devriye çıkaralım."',nm),devriye:tr('{0} elçisi: "Haydutlar köyümüzü tehdit ediyor. Yolumuza 3 askerle devriye gönder."',nm),gecis:tr('{0} elçisi: "Yol herkesin yoludur. Vergini kaldır, yoksa askerimiz yolunu keser!"',nm)}[m.k];
 return tr('<div class="mail"><b>{0}</b> · <small>İlişki: {1}</small><p>{2}</p><div class="row"><button data-mail="{3}:1">{4}</button><button data-mail="{5}:0">{6}</button></div></div>',DK[m.k],r,body,m.id,m.k==='harac'?tr('Öde ({0} altın)',m.amt):m.k==='yardim'?tr('Gönder ({0} erzak)',m.amt||15):m.k==='sifa'?tr('Gönder ({0} altın)',m.amt):tr('Kabul et'),m.id,m.k==='harac'?tr('Reddet'):tr('Geri çevir'));}).join(''));}
let mailOpen=false;
function envHtml(i){if(S.taken.includes(i))return'';const pc=S.peace.includes(i),al=(S.ally||[]).includes(i),busy=(S.env||[]).some(e=>e.i===i&&e.dir==='out');
 const b=(k,l,dis,why)=>'<button class="choice" data-env="'+i+':'+k+'" '+(dis||busy?'disabled':'')+'><b>'+l+'</b><br><small>'+why+'</small></button>';
 const v=S.rv[i],yn=yrSon(v)?tr('Yeni yardım ettin: {0} gün sonra',YRD-(S.day-v.yr)):'',yr=yrDar(v)?'<p><b>🆘 '+tr('Bu köy zor durumda')+'</b> · <small>'+[v.sl?tr('salgın sürüyor'):'',v.food<v.pop*2.5?tr('ambarı boşalıyor'):'',(v.ks||0)>6?tr('kuraklık uzadı'):'',v.zr&&v.pop<v.zr*.93?tr('{0} kişi eksildi',v.zr-v.pop):''].filter(Boolean).join(' · ')+'</small></p><div class="cols">'+b('erzakG',tr('🌾 Erzak gönder ({0})',yrErzak(v)),!!yn||S.food<yrErzak(v),yn||tr('Ambarında {0} erzak var',Math.floor(S.food)))+(v.sl?b('sifaG',tr('🩹 Şifacı gönder ({0} altın)',yrIlac(v)),!!yn||!hekimVar()||S.gold<yrIlac(v),yn||(hekimVar()?tr('Salgını kısaltır, ölümü azaltır'):tr('Köyünde şifacı yok'))):'')+'</div>':'';
 return yr+tr('<p><b>📜 Elçi gönder</b> · İlişki: {0}{1}</p><div class="cols">{2}{3}{4}{5}{6}{7}</div>',relTxt(i),busy?tr(' · <i>elçin yolda</i>'):'',b('hediye',tr('🎁 Hediye (20 altın)'),S.gold<20,tr('İlişki +15')),pc?'':b('baris',tr('🕊 Barış öner'),false,tr('İlişki iyiyse bedelsiz kabul eder')),pc&&!hasPact(i,'ticaret')?b('ticaret',tr('📜 Ticaret anlaşması'),false,tr('20 gün, her gün +2 altın')):'',pc&&!al?b('ittifak',tr('🤝 İttifak öner'),false,tr('İlişki +25 ve üstünde kabul eder')):'',al?b('birlik',tr('🏳 Birlik öner ({0} altın)',unionCost(i)),S.gold<unionCost(i),tr('İlişki +50 ve çağın onlarınkinden geri değilse kan dökmeden sana bağlanır')):'',b('harac',tr('💰 Haraç iste'),false,myPower()>power(i)*1.3?tr('Senden korkarlar: öderler'):tr('Güçlerine güveniyorlar: reddedebilir')));}
function diploDay(msg){S.env??=[];S.mail??=[];S.rel??={};S.pacts??=[];
 const now=gt();for(const e of [...S.env]){const f=(now-e.t0)/ENVT_();if(e.dir==='out'&&e.amt&&!e.vr&&f>=1){/* yük varınca işler, elçi boş döner */e.vr=1;if(S.rv[e.i]&&!S.taken.includes(e.i))msg.push(yrVer(e.i,e.k==='erzakG'?'erzak':'sifa',e.amt));}
  if(e.dir==='out'&&f>=2){S.env.splice(S.env.indexOf(e),1);envoyBack(e,msg);}else if(e.dir==='in'&&f>=1){S.env.splice(S.env.indexOf(e),1);envoyArrive(e,msg);}}
 for(const m of [...S.mail])if(S.day>=m.day+3){S.mail.splice(S.mail.indexOf(m),1);relAdd(m.i,-5);msg.push(tr('{0} elçisi cevap alamadan döndü.',rname(m.i)+KW()));}
 for(const l of [...(S.later||[])])if(S.day>=l.day){S.later.splice(S.later.indexOf(l),1);if(S.rv[l.i]&&!S.taken.includes(l.i)){S.gold+=l.gold;msg.push(tr('🙏 {0}{1} yardımını unutmadı: {2} altın gönderdi.',rname(l.i),KW(),l.gold));}}
 let tg=0;S.pacts=S.pacts.filter(p=>{if(S.taken.includes(p.i)||!S.peace.includes(p.i))return false;if(S.day>=p.end){msg.push(p.k==='yol'?tr('🛡 {0} ile yol koruma anlaşması sona erdi.',rname(p.i)):tr('📜 {0}{1} ile ticaret anlaşması sona erdi.',rname(p.i),KW()));return false;}if(p.k==='yol')return true;tg+=2;S.rv[p.i].gold+=2;return true;});S.gold+=tg;
 for(const i of S.peace)relAdd(i,1);
 yrBorc(msg);if(Math.random()<.3)incomingEnvoy();}
// ---- ticaret kervanları: dost köylerin kervanları köye gelir, eksiğini satar, fazlanı alır ----
function caravanTrade(msg){if(geoSnow())return;const now=season(),L=[];for(const i of S.peace){const v=S.rv[i];if(!v||S.taken.includes(i)||!reach(i)||Math.random()>.55)continue;const nm=rname(i);
 if(S.food<S.pop*4&&v.food>v.pop*3+10){const c=Math.ceil(10*mprice('food',now));if(S.gold>=c){S.gold-=c;v.gold+=c;v.food-=10;S.food+=10;L.push(tr('{0} 10 erzak sattı (−{1})',nm,c));continue;}}
 if(S.wood>160&&v.gold>=8){const g=Math.round(12*mprice('wood',now)*.9);S.wood-=12;v.wood+=12;v.gold-=Math.min(v.gold,g);S.gold+=g;L.push(tr('{0} 12 odun aldı (+{1})',nm,g));continue;}
 if((S.tas||0)>=20&&v.gold>=6){const g=Math.round(10*mprice('tas',now)*.9);S.tas-=10;v.gold-=Math.min(v.gold,g);S.gold+=g;L.push(tr('{0} 10 taş aldı (+{1})',nm,g));continue;}
 if(S.food>S.pop*10&&v.food<v.pop*4&&v.gold>=10){const g=Math.round(10*mprice('food',now)*.9);S.food-=10;v.food+=10;v.gold-=Math.min(v.gold,g);S.gold+=g;L.push(tr('{0} 10 erzak aldı (+{1})',nm,g));continue;}}
 if(L.length)msg.push(tr('🐫 Kervanlar: {0}.',L.join(', ')));S.cvd=S.day;}
// çizim ve 3B için kervan güzergâhları: hepsi yoldan ve köprülerden
let CVK='',CVL=[];
function caravanRoutes(){const key=S.day+'|'+(S.mk.who||[]).join(',')+'|'+S.peace.join(',')+'|'+(S.rpeace||[]).join(',')+'|'+XKEY;if(key===CVK)return CVL;CVK=key;CVL=[];if(!S.cpos)return CVL;const C={x:S.cpos[0],y:S.cpos[1]+60};
 const add=(P,sd)=>{if(P&&P.length>1)CVL.push({P,sd});};
 for(const i of S.mk.who||[])if(RPOS[i]&&sameCont(RPOS[i]))add(pathVia({x:RPOS[i].x,y:RPOS[i].y+150},C),i);
 for(const i of S.peace)if(RPOS[i]&&sameCont(RPOS[i]))add(roadPts(i),i+20);
 for(const k of S.rpeace||[]){const[a,b]=k.split('-').map(Number);if(RPOS[a]&&RPOS[b]&&sameCont(RPOS[a])&&sameCont(RPOS[b]))add(pathVia({x:RPOS[a].x,y:RPOS[a].y+150},{x:RPOS[b].x,y:RPOS[b].y+150}),a*7+b);}
 if(S.mkt===S.day)add(pathVia({x:HOME.x,y:HOME.y+300},C),99);CVL=CVL.slice(0,18);return CVL;}
function caravanPos(){return caravanRoutes().map(({P,sd})=>{const q=(time*.025+sd*.137)%2,f=q<1?q:2-q,a=alongPts(P,f);return{x:a.x,y:a.y,d:(q<1?1:-1)*(a.dx>=0?1:-1),sd};});}

function signAlly(i){S.ally??=[];if(!S.peace.includes(i)||S.ally.includes(i)||battle)return;if(allyWait(i)){say(tr('İttifak için barışın üzerinden {0} gün daha geçmeli',allyWait(i)));return;}const c=allyCost(i);if(S.gold<c){say(tr('{0} altın gerekiyor',c));return;}
 S.gold-=c;S.ally.push(i);S.rv[i].gold+=c;relAdd(i,15);S.news=tr('🤝 {0}{1} ile ittifak kuruldu! Savunmada ve seferde yardım askeri yollayacak.',rname(i),KW());say(tr('İttifak kuruldu'));sfx('win');addXp(40);save();render();}
function peaceTrade(v){const[t,is]=v.split(':'),i=+is,w=S.rv[i];if(!S.peace.includes(i)||S.ptd[i]===S.day)return;
 if(t==='f'){const c=Math.ceil(15*PRICE[season()]*.9);if(S.gold<c||w.food<w.pop*3+15)return;S.gold-=c;w.gold+=c;w.food-=15;S.food+=15;say(rname(i)+tr(' dostundan 15 erzak geldi'));}
 else{if(S.wood<15||w.gold<8)return;S.wood-=15;w.wood+=15;w.gold-=8;S.gold+=8;say(tr('{0} dostuna 15 odun gitti: +8 altın',rname(i)));}
 S.ptd[i]=S.day;sfx('chime');save();render();}
function openMk(){if(!S.cpos)return;vill=null;mkOpen=true;open=false;upSel=null;hallOpen=false;info=false;focus({x:S.cpos[0],y:S.cpos[1]},.45);render();}
function peaceHtml(i){const v=S.rv[i];if(!reach(i))return tr('<p>🌊 <b>Denizaşırı halk.</b> Ulaşmak için liman kur ve gemi yap; sefer için savaş gemisi gerekir.</p>');
 if(S.peace.includes(i)){const fc=Math.ceil(15*PRICE[season()]*.9),done=S.ptd[i]===S.day;
  const al=(S.ally||[]).includes(i),ac=allyCost(i),aw=allyWait(i),ah=al?tr('<p>🤝 <b>İttifak var.</b> Savunmada ve seferde {0} yardım askeri gelir, kervanlar +1 altın daha getirir.</p>',Math.min(3,Math.ceil((v.guards||0)/4))):tr('<p><button data-ally="{0}" {1}><b>🤝 İttifak kur</b> · {2} altın</button> <small>{3}Müttefik savaşta yanında savaşır.</small></p>',i,aw||S.gold<ac?'disabled':'',ac,aw?tr('Barıştan {0} gün sonra açılır. ',aw):'');
  return tr('<p>🕊 <b>Barış var.</b> Kervanlar her gün gidip geliyor: +{0} altın/gün. Dostunla günde bir takas yapabilirsin{1}.</p>{2}<div class="row"><button data-tk="f:{3}" {4}>🌾 15 erzak al · −{5} altın</button><button data-tk="w:{6}" {7}>🪵 15 odun ver · +8 altın</button></div>',1+(v.pazar?1:0),done?tr(' (bugünkü takas yapıldı)'):'',ah,i,done||v.food<v.pop*3+15||S.gold<fc?'disabled':'',fc,i,done||v.gold<8||S.wood<15?'disabled':'');}
 const c=peaceCost(i);return tr('<p><button data-peace="{0}" {1}><b>🕊 Barış imzala</b> · {2} altın hediye</button> <small>Barışta kervan ticareti ve takas başlar{3}.</small></p>',i,S.gold<c?'disabled':'',c,kab()?tr('; bu boy sana akın etmez'):'');}
function mkHtml(){const now=season(),left=mkLeft(),M=S.mk;
 const row=r=>{const[ic,nm,n]=GOODS[r],p=mprice(r,now),b0=mbase(r,now),sv=Math.round(n*p*.85*(S.kok==='tuccar'?1.15:1)),bv=Math.ceil(n*p*1.15),full=r==='at'&&penCount('buyuk')>=penCap('buyuk');
  return tr('<div class="row"><span>{0} <b>{1}</b> · stok {2} · {3}<br><small>{4}</small></span><span>{5}<button data-mk="b:{6}" {7}>{8} al · −{9}</button></span></div>',ic,nm,M[r],p>b0*1.15?tr('<b style="color:#b02a12">pahalı</b>'):p<b0*.85?tr('<b style="color:#2f7a1f">ucuz</b>'):tr('olağan'),r==='kilim'?tr('Alınca halk sevinir: +8 mutluluk'):r==='at'?tr('Sende {0} · alırsan ahırına gelir{1}',haveG(r),full?tr(' (ahır dolu)'):''):tr('Sende {0}',haveG(r)),r==='kilim'?'':'<button data-mk="s:'+r+'" '+(haveG(r)<n||!left?'disabled':'')+'>'+n+tr(' sat · +')+sv+'</button> ',r,S.gold<bv||M[r]<n||!left||full?'disabled':'',n,bv);};
 const lg=M.log&&M.log.length?tr('Dün çarşıda: {0}',M.log.map(([i,t,r,n])=>rname(i)+' ('+relOf(i)+') '+n+' '+gname(r)+(t==='s'?tr(' sattı'):tr(' aldı'))).join(' · ')):tr('Dün çarşı sakindi.');
 return tr('<div class="row"><b>🏪 {0}</b><button data-act="mkclose">Kapat ✕</button></div><p>Tarafsız toprak: dost da düşman da burada alışveriş yapar, kimse kılıç çekmez. Fiyat stoka ve mevsime göre değişir; kışın erzak pahalanır.</p>{1}<p><small>{2}</small></p>',mkName(),Object.keys(GOODS).map(row).join(''),lg);}
// yeni oyunda çarşı haritanın ortasındadır; köyler ondan eşit uzaklıkta bir halkaya dizilir (carsiHalka). calcCenter yalnız çarşısı kayıtsız çok eski oyunlar için durur
const carsiUzak=()=>{if(GEOV===3)return Math.max(1000,Math.min(WW,WH)*.2);const m=Math.min(WW,WH);return Math.max(1300,Math.min(3600,m*.36),Math.min(m*.4,(RIVALS.length+1)*(WORLD?1400:850)*.23));};/* köy çarşıya bundan yakın kurulmaz: bütün köyler halkaya sığmalı */
let CMK='',CMV=null;function carsiMerkez(ev){geoGen();if(GEOV===3)return C3.cars;const k=GEOK+'|'+(ev?Math.round(ev[0])+','+Math.round(ev[1]):'');if(k===CMK)return CMV;const cx=(X0+X1)/2,cy_=(Y0+Y1)/2,az=Math.min(1650,carsiUzak());let b=null,bs=1e18;
 for(let x=X0+900;x<=X1-900;x+=150)for(let y=Y0+700;y<=Y1-600;y+=150){const d=Math.hypot(x-cx,y-cy_);if(d>=bs||ev&&Math.hypot(x-ev[0],y-ev[1])<az||GEOV===2&&(inLake(x,y,400)||onMount(x,y,450))||Math.abs(x-riverX(y))<380||x<1500&&Math.abs(y-cy(x))<300||SEA()&&landV(x,y)<.08||ev&&WORLD&&SEA()&&contOf(x,y)!==contOf(ev[0],ev[1]))continue;bs=d;b=[Math.round(x),Math.round(y)];}
 CMK=k;return CMV=b;}
// köyleri çarşıdan ev kadar uzağa dizer: önce dar pay, sığmazsa pay genişler; aralarındaki boşluk olabildiğince büyük kalır
function carsiHalka(n,ok){const C=carsiMerkez([HOME.x,HOME.y]);if(!C)return null;const r0=Math.hypot(HOME.x-C[0],HOME.y-C[1]),gap=WORLD?1400:850;let en=[];for(const[pay,sk]of[[.04,1],[.08,1],[.14,1],[.14,.84],[.22,1],[.22,.82],[.35,.85],[.55,.85]]){const A=[];for(let k=0;k<1400;k++){const a=Math.random()*6.2832,r=r0*(1+(Math.random()*2-1)*pay),x=C[0]+Math.cos(a)*r,y=C[1]+Math.sin(a)*r;if(r>950&&ok(x,y,[]))A.push([Math.round(x),Math.round(y)]);}
  const out=[];while(out.length<n){let b=null,bd=gap*sk;for(const q of A){let d=Math.hypot(q[0]-HOME.x,q[1]-HOME.y);for(const o of out)d=Math.min(d,Math.hypot(q[0]-o[0],q[1]-o[1]));if(d>bd){bd=d;b=q;}}if(!b)break;out.push(b);}
  if(out.length>en.length)en=out;if(en.length>=n)break;}return en;}
// son yer: denizli haritada köyler kıtalara dağılır, çarşı onlara en eşit uzak noktaya kurulur
function carsiYeri(){if(GEOV===3)return[...c3Kur().cars];const ev=[HOME.x,HOME.y];if(!SEA())return carsiMerkez(ev)||calcCenter();const P=[ev,...RPOS.filter(r=>sameCont(r)).map(r=>[r.x,r.y])];let b=null,bs=1e18;for(let x=X0+900;x<=X1-900;x+=150)for(let y=Y0+700;y<=Y1-600;y+=150){if(GEOV===2&&(inLake(x,y,400)||onMount(x,y,450))||Math.abs(x-riverX(y))<380||x<1500&&Math.abs(y-cy(x))<300||landV(x,y)<.08||WORLD&&contOf(x,y)!==contOf(HOME.x,HOME.y))continue;let mn=1e9,mx=0,t=0;for(const p of P){const d=Math.hypot(x-p[0],y-p[1]);mn=Math.min(mn,d);mx=Math.max(mx,d);t+=d;}if(mn<950)continue;const s=(mx-mn)+Math.abs(Math.hypot(x-ev[0],y-ev[1])-t/P.length)+t/P.length*.25;if(s<bs){bs=s;b=[Math.round(x),Math.round(y)];}}return b||calcCenter();}
function calcCenter(){const pts=[[HOME.x,HOME.y],...RPOS.filter(r=>sameCont(r)).map(r=>[r.x,r.y])];let best=null,bs=1e18;
 for(let x=X0+900;x<=X1-900;x+=150)for(let y=Y0+700;y<=Y1-600;y+=150){if(GEOV===2&&(inLake(x,y,400)||onMount(x,y,450))||Math.abs(x-riverX(y))<380||x<1500&&Math.abs(y-cy(x))<300||SEA()&&landV(x,y)<.08)continue;let dm=1e9,sc=0;for(const p of pts){const d=Math.hypot(x-p[0],y-p[1]);if(d<dm)dm=d;sc+=d;}if(dm<950)continue;if(sc<bs){bs=sc;best=[x,y];}}
 return best||[Math.round((X0+X1)/2),Math.round((Y0+Y1)/2)];}
const centerCache={};
function centerSprite(K){const key=(K?'k':'v')+SPR;if(centerCache[key])return centerCache[key];const c=mk(480*SPR,340*SPR),old=g;g=c.getContext('2d');g.scale(SPR,SPR);g.translate(240,210);
 oval(0,40,232,92,'#c4ab7f');oval(0,36,218,84,'#dcc59a');for(let i=0;i<46;i++){const a=i*2.4,r=40+(i*37)%170;oval(Math.cos(a)*r,36+Math.sin(a)*r*.38,6,3,'#cbb286');}
 rect(-124,-118,248,96,lin(-124,0,124,0,'#e2d2ac','#bfae88'),4);rect(-124,-118,248,11,'#a89a7c',3);
 if(K)for(let i=0;i<13;i++)rect(-124+i*20,-130,12,13,'#d6c6a0',2);else{poly([[-134,-116],[-110,-150],[110,-150],[134,-116]],lin(0,-150,0,-116,'#c2633a','#8a3f22'));}
 for(let i=0;i<7;i++){if(i===3)continue;const ax=-112+i*35;rect(ax,-92,22,60,'#5d4a36',11);rect(ax+3,-88,16,8,'#7a6650',6);}
 rect(-28,-138,56,118,'#cdbb93',4);for(let i=0;i<4;i++)rect(-24+i*13,-134,9,9,'#b8a57c',2);rect(-17,-100,34,80,'#4a3420',17);rect(-13,-96,26,76,'#6b4a2a',13);
 for(const x of[-124,124]){line(x,-118,x,-186,2.5,'#ddd');poly([[x+2,-186],[x+30,-178],[x+2,-169]],'#c62f24');}
 oval(0,54,32,12,'#8b8d86');oval(0,50,27,10,'#4a93a0');line(0,50,0,24,4,'#adafa6');oval(0,24,8,4,'#9fdcf2');
 [[-178,-6],[-112,22],[112,22],[178,-6],[-150,96],[150,96]].forEach(([x,y],i)=>{const c1=['#c0392b','#2f6b9a','#d9a441','#3f8a4a','#7a2230','#e08a27'][i];
  rect(x-32,y-4,64,22,'#8a6b40',3);line(x-30,y-22,x-30,y+2,2,'#5d4127');line(x+30,y-22,x+30,y+2,2,'#5d4127');for(let k=0;k<5;k++)poly([[x-35+k*14,y-36],[x-21+k*14,y-36],[x-23+k*14,y-22],[x-37+k*14,y-22]],k%2?'#fff':c1);
  if(i%3===0)for(let k=0;k<7;k++)oval(x-24+k*8,y-6,4,4,['#d6362a','#e8952f','#7fbf3f'][k%3]);
  else if(i%3===1)for(let k=0;k<3;k++){oval(x-18+k*18,y-8,8,9,'#d9c39a');line(x-22+k*18,y-16,x-14+k*18,y-16,2,'#8a6b40');}
  else for(let k=0;k<3;k++)for(let j=0;j<3-k;j++){oval(x-12+j*12+k*6,y-4-k*7,6,5,'#5d3d20');oval(x-12+j*12+k*6,y-4-k*7,3.4,3,'#d3a86e');}});
 if(K){g.save();g.translate(-205,128);g.scale(.8,.8);camel(0,0,1,0);g.restore();g.save();g.translate(210,122);g.scale(-.8,.8);camel(0,0,0,0);g.restore();}
 else{g.save();g.translate(-200,128);g.scale(.7,.7);vehicle('kagni',0,false);g.restore();g.save();g.translate(205,122);g.scale(-.7,.7);vehicle('kagni',0,false);g.restore();}
 g=old;centerCache[key]=c;return c;}
function drawCenter(){if(!S.cpos||menuStep==='n7')return;const[x,y]=S.cpos;
 if(Math.abs(x-cam.x)<VW/cam.z/2+260&&Math.abs(y-cam.y)<VH/cam.z/2+240){g.drawImage(centerSprite(kab()),x-240,y-210,480,340);
  if(cam.z>=.22)for(let k=0;k<9;k++){const a=time*(.12+(k%3)*.04)+k*.7,px=x+Math.cos(a)*(90+(k%4)*25),py=y+40+Math.sin(a)*34;person(px,py-14,FOLK[k%FOLK.length],k%2?'#3f3428':'#c9a84e',.9,time*8+k,k%2===1,anySty(k,k%2===1));}}
 text('🏪 '+mkName()+(cam.z>.3?tr(' · tarafsız'):''),x,y-205,Math.max(26,11/cam.z),'#ffe9a8');}
function boat2d(x,y,t,side,alive){g.save();g.translate(x,y);if(!alive){g.globalAlpha=.5;g.rotate(.4);}const big=t==='kalyon'||t==='korsan'||t==='muhrip'||t==='yildiz',L=big?54:40;
 oval(0,6,L,9,'#0003');poly([[-L,-6],[L*.7,-6],[L,-14],[L*.8,6],[-L*.85,6]],t==='muhrip'?'#7d858c':t==='yildiz'?'#eef3f6':t==='buharli'?'#2b2b2b':'#6b4626');
 if(t==='buharli'||t==='muhrip'||t==='yildiz'){rect(-14,-26,30,20,t==='yildiz'?'#7fd3ff':'#e8e8e8',3);if(t==='buharli')for(const c of[-6,8])rect(c,-44,8,18,'#c0392b',2);}
 else for(const m of(big?[-20,4]:[0])){line(m,-6,m,-60,2.5,'#4a2f17');poly([[m-16,-56],[m+16,-56],[m+18,-18],[m-18,-18]],side||t==='korsan'?'#2a2a2a':'#f4efe2');}
 g.restore();}
function drawShips(){if(!SEA()||menuStep==='n7')return;if(!count('liman')){if(!(battle&&battle.kind==='sea'))RPOS.forEach((r,i)=>{const f=Math.min(3,S.rv[i].fleet||0);if(!f||S.taken.includes(i))return;const c=coastPt(r.x,r.y),k=shipFor(rivalEra(i));for(let j=0;j<f;j++){const a=time*.05+j*2.1+i;g.save();g.translate(c.x+Math.cos(a)*240,c.y+Math.sin(a)*160);g.scale(1.3,1.3);boat2d(0,0,k,0,true);g.restore();}});return;}const C=coastPt(HOME.x,HOME.y);rect(C.x-30,C.y-8,60,16,'#8a6b40',3);line(C.x+24,C.y,C.x+24,C.y-50,4,'#ddd');oval(C.x+24,C.y-52,6,6,'#ffd23f');
 if(battle&&battle.kind==='sea')return;RPOS.forEach((r,i)=>{const f=Math.min(3,S.rv[i].fleet||0);if(!f||S.taken.includes(i))return;const c=coastPt(r.x,r.y),k=shipFor(rivalEra(i));for(let j=0;j<f;j++){const a=time*.05+j*2.1+i;g.save();g.translate(c.x+Math.cos(a)*240,c.y+Math.sin(a)*160);g.scale(Math.sin(a)>0?-1.3:1.3,1.3);boat2d(0,0,k,0,true);g.restore();}});(S.ships||[]).forEach((s,j)=>{const p=shipPos(s,j);g.save();g.translate(p.x,p.y);g.scale(p.d*1.4,1.4);boat2d(0,0,s.t,0,true);g.restore();});}
function shipPos(s,j){const C=coastPt(HOME.x,HOME.y),ov=RPOS.map((r,i)=>i).filter(i=>overseas(i));let T;
 if(ov.length){const r=RPOS[ov[(j*7)%ov.length]];T=coastPt(r.x,r.y);}else T={x:C.x+(C.x-HOME.x)*2,y:C.y+(C.y-HOME.y)*2};
 const L=Math.hypot(T.x-C.x,T.y-C.y)||1,q=(time*SHIPS[s.t].sp/L+j*.37)%2,f=q<1?q:2-q;return{x:C.x+(T.x-C.x)*f,y:C.y+(T.y-C.y)*f,d:((T.x-C.x)*(q<1?1:-1))>=0?1:-1,h:Math.atan2((T.y-C.y)*(q<1?1:-1),(T.x-C.x)*(q<1?1:-1))};}
function drawCaravans(){if(!S.cpos||menuStep==='n7'||cam.z<.1)return;const C={x:S.cpos[0],y:S.cpos[1]},R=[];
 for(const i of S.mk.who||[])if(RPOS[i])R.push([RPOS[i],C,i]);
 for(const i of S.peace)if(RPOS[i])R.push([HOME,RPOS[i],i+20]);
 for(const k of S.rpeace||[]){const[a,b]=k.split('-').map(Number);if(RPOS[a]&&RPOS[b])R.push([RPOS[a],RPOS[b],a*7+b]);}
 if(S.mkt===S.day)R.push([HOME,C,99]);
 g.setLineDash([18,16]);g.strokeStyle='rgba(255,233,168,.35)';g.lineWidth=5;for(const[a,b]of R){g.beginPath();g.moveTo(a.x,a.y+60);g.lineTo(b.x,b.y+60);g.stroke();}g.setLineDash([]);
 for(const[a,b,sd]of R.slice(0,18)){const q=(time*.025+sd*.137)%2,f=q<1?q:2-q,x=a.x+(b.x-a.x)*f,y=a.y+60+(b.y-a.y)*f,dir=(q<1?b.x-a.x:a.x-b.x)>=0?1:-1;
  if(Math.abs(x-cam.x)>VW/cam.z/2+100||Math.abs(y-cam.y)>VH/cam.z/2+100)continue;g.save();g.translate(x,y);g.scale(dir*.8,.8);if(kab())camel(0,0,1,time*9);else vehicle('kagni',time,true);g.restore();}}
const raidN=()=>kab()&&S.atk!=null&&S.rv[S.atk]?Math.max(2,Math.min(raiders(),Math.round(S.rv[S.atk].guards*1.5)+3)):raiders();
// boylar arası savaşlar ve bağlılık (yalnız kabile biçiminde)
function tribeWars(out){
 S.rv.forEach((v,i)=>{if(v.lord==null)return;const li=v.lord,L=S.rv[li];if(S.taken.includes(i)||!L||S.taken.includes(li)){v.lord=null;return;}
  const f=Math.min(2,v.food),gd=Math.min(1,v.gold);v.food-=f;v.gold-=gd;L.food+=f;L.gold+=gd;
  if(v.guards>L.guards*.9){v.lord=null;out.unshift(tr('⚔ {0} boyu {1} boyuna başkaldırdı, yeniden bağımsız.',rname(i),rname(li)));}});
 if(Math.random()<.04){const fr=S.rv.map((v,i)=>i).filter(i=>!S.taken.includes(i)&&S.rv[i].lord==null);if(fr.length>=2){const a=fr[ri(fr.length)],b=fr[ri(fr.length)],k=Math.min(a,b)+'-'+Math.max(a,b);if(a!==b&&!S.rpeace.includes(k)){S.rpeace.push(k);out.unshift(tr('🕊 {0} ve {1} boyları barış imzaladı; aralarında kervanlar işleyecek.',rname(a),rname(b)));return;}}}
 if(Math.random()>=.09)return;
 const fr=S.rv.map((v,i)=>i).filter(i=>!S.taken.includes(i)&&S.rv[i].lord==null&&S.rv[i].guards>=4);if(fr.length<2)return;
 const a=fr[Math.floor(Math.random()*fr.length)],d=j=>Math.hypot(RPOS[a].x-RPOS[j].x,RPOS[a].y-RPOS[j].y),ts=S.rv.map((v,i)=>i).filter(i=>i!==a&&!S.taken.includes(i)&&S.rv[i].lord!==a&&RPOS[i]&&d(i)<4200&&!S.rpeace.includes(Math.min(a,i)+'-'+Math.max(a,i))).sort((x,y)=>d(x)-d(y));
 if(!ts.length)return;const b=ts[0],A=S.rv[a],Bv=S.rv[b];
 if(A.guards*(.7+Math.random()*.6)>Bv.guards){const l=Math.ceil(Bv.guards*.4),f=Math.floor(Bv.food*.3),gd=Math.floor(Bv.gold*.3);Bv.guards-=l;Bv.food-=f;Bv.gold-=gd;A.food+=f;A.gold+=gd;A.guards=Math.max(1,A.guards-Math.ceil(l/2));
  if(Bv.guards<A.guards*.45&&Bv.lord==null){Bv.lord=a;for(const w of S.rv)if(w.lord===b)w.lord=a;out.unshift(tr('⚔ {0} boyu {1} boyunu yendi ve kendine bağladı.',rname(a),rname(b)));}
  else out.unshift(tr('⚔ {0} boyu {1} boyuna akın etti, ganimetle döndü.',rname(a),rname(b)));}
 else{A.guards=Math.max(1,A.guards-Math.ceil(A.guards*.3));out.unshift(tr('⚔ {0} boyu {1} akınını püskürttü.',rname(b),rname(a)));}}
const QUESTS=[
 [tr('Bir sebze bostanı kur'),s=>count('bostan',s)>0,15],
 [tr('Nüfusu 12 yap'),s=>s.pop>=12,25],
 [()=>cag()?tr('Pazar yerini kur'):kab()?tr('Oba pazarını kur'):tr('Köy pazarını aç'),s=>count('pazar',s)>0,20],
 [tr('3 bekçi yetiştir'),s=>s.guards>=3,20],
 [tr('Bir baskını püskürt'),s=>s.wins>0,30],
 [()=>cag()?tr('Bir halkı kendine bağla'):tr('Bir köyü kendine bağla'),s=>s.taken.length>0,40],
 [tr('Nüfusu 30 yap'),s=>s.pop>=30,60],
 [tr('Değirmen ve fırın kur'),s=>count('degirmen',s)>0&&count('ekmek',s)>0,35],
 [()=>cag()?tr('Halkından 2 kişinin derdine çare bul'):tr('Muhtarlıkta 2 kişiye yardım et'),s=>s.helped>=2,20],
 [()=>kab()?tr('Kervansarayda ilk alışverişini yap'):tr('Çarşıda ilk alışverişini yap'),s=>(s.mkTot||0)>0,15],
 [tr('Bir komşuyla barış imzala'),s=>(s.peace||[]).length>0,20],
 [tr('Bir binayı yükselt'),s=>s.lv.some(l=>l>=2),15],
 [tr('Kışlayı 2. seviyeye çıkar'),s=>count('silahhane',s)>0||s.b.some((k,i)=>k==='kulube'&&(s.lv[i]||1)>=2),25],
 [tr('Silahları geliştir'),s=>(s.arm||0)>=1,25],
 [tr('Bir at edin'),s=>s.x.some(e=>e.k==='at'),20],
 [tr('Zırhı geliştir'),s=>(s.zrh||0)>=1,25],
 [()=>tr('Halka {0} kilim al',kab()?'kervansaraydan':tr('çarşıdan')),s=>(s.kilimN||0)>0,15],
 [tr('Mutluluğu %80 yap'),s=>s.happy>=80,20],
 [()=>cag()?tr('Cilalı Taş Çağına geç'):kab()?tr('Obanı kur (2. çağ)'):tr('At arabası devrine geç'),s=>level()>=2,30],
 [tr('3 dostla barış yap'),s=>(s.peace||[]).length>=3,40],
 [tr('4 savaş kazan'),s=>s.wins>=4,40],
 [tr('150 altın biriktir'),s=>s.gold>=150,25],
 [tr('Bir binayı 3. seviyeye çıkar'),s=>s.lv.some(l=>l>=3),30],
 [()=>cag()?tr('Bakır-Tunç Çağına geç'):kab()?tr('Beylik kur (3. çağ)'):tr('Traktör devrine geç'),s=>level()>=3,50],
 [tr('3 komşuyu kendine bağla'),s=>s.taken.length>=3,60],
 [tr('Silahları 3. seviyeye çıkar'),s=>(s.arm||0)>=3,40],
 [tr('Nüfusu 50 yap'),s=>s.pop>=50,60],
 [()=>cag()?tr('Demir Çağına geç'):kab()?tr('Devlet kur (4. çağ)'):tr('Motor devrine geç'),s=>level()>=4,70],
 [()=>cag()?tr('Orta Çağa geç'):kab()?tr('Ülkeni kur (5. çağ)'):tr('Teknoloji devrine geç'),s=>level()>=5,100],
 [()=>cag()?tr('Bütün halkları kendine bağla'):kab()?tr('Bütün boyları birleştir'):tr('Bütün köyleri bağla'),s=>s.taken.length>=Math.min(10,RIVALS.length),150]];
 ;QUESTS.push([tr('Keşifler Çağına ulaş'),s=>level()>=6,80],[tr('Sanayi Çağına ulaş'),s=>level()>=7,90],[tr('Günümüze ulaş'),s=>level()>=8,100],[tr('Bilgi Çağına ulaş'),s=>level()>=9,120],[tr('Uzay Çağına ulaş'),s=>level()>=10,150],[tr('Uzay limanı kur'),s=>count('uzay',s)>0,200],[tr('Roketi yıldızlara fırlat'),s=>s.over==='stars'||s.sefN>0,500],[tr('Av kampı kur'),s=>count('avkamp',s)>0,10],[tr('Toplayıcı çalılığı kur'),s=>count('toplama',s)>0,10],[()=>B.liman.n+' kur',s=>count('liman',s)>0,25],[tr('İlk savaş gemini denize indir'),s=>(s.ships||[]).some(x=>SHIPS[x.t].war),40],[tr('Bir korsan filosunu batır'),s=>(s.pwins||0)>0,60],[tr('Bir rakip donanmayı yen'),s=>(s.nwins||0)>0,80]);
const qn=q=>typeof q[0]==='function'?q[0]():q[0];
const SIDES=[tr('kuzeyden'),tr('doğudan'),tr('batıdan')];
let sec=null,izle=null; // bilgi kartı ve izlenen (js/bilgi.js)
let profOpen=false,questOpen=false,helpOpen=false,upSel=null,eraOpen=false,vill=null,mkOpen=false,consSel=null,hallOpen=false,open=false,rotated=false,rotPref=null,lastNews='',newsTimer=0;
const touchDev=matchMedia('(pointer:coarse)').matches;
const loc=e=>rotated?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY};
const homeZ=()=>Math.max(.62,Math.min(1.1,VH/440))*(1+.42*Math.max(0,1-Math.max(0,(S&&S.b?S.b.length:9)-2)/9));/* küçük köy yakından açılır, köy büyüdükçe görüş genişler */
let S,tab='kur',battle=null,walkers=[],time=0;
// yükseltmeler görev zincirine bağlı: bir seviye, o seviyenin yükseltme görevi sırası gelince açılır
const UQ4=QUESTS.push([tr('Bir binayı 4. seviyeye çıkar'),s=>s.lv.some(l=>l>=4),45])-1,UQ5=QUESTS.push([tr('Bir binayı 5. seviyeye çıkar'),s=>s.lv.some(l=>l>=5),70])-1;
PROG[UQ4]=s=>[Math.max(...s.lv),4,tr('Binaya dokun: yükselt')];PROG[UQ5]=s=>[Math.max(...s.lv),5,tr('Binaya dokun: yükselt')];
QBASE.splice(QBASE.indexOf(23)+1,0,UQ4);QBASE.splice(QBASE.indexOf(27)+1,0,UQ5);
const UPQ={2:11,3:22,4:UQ4,5:UQ5};
// ---- hesap ve bulut kaydı: oyunu açan kişinin Claude hesabıyla otomatik giriş ----
// Kayıtlar data/users/<kimlik>/ altında durur: platform kuralına göre yalnız o kişi okur, oyunun sahibi bile göremez.
const acct={state:'wait',name:'',email:'',id:null,db:null,cloud:null,slots:{},err:'',at:0};let cloudTimer=0,cloudBusy=false,cloudAgain=false;
const cloudPath=n=>'data/users/'+acct.id+'/'+n;
const withTimeout=(pr,ms)=>Promise.race([pr,new Promise(r=>setTimeout(()=>r('__timeout'),ms))]);
async function initAccount(){
 try{const u=await claude.use('user'),d=await claude.use('db');if(!u||!d){acct.state='local';renderMenu();return;}
  acct.id=await u.id();acct.db=d;
  try{const ps=await u.profiles([acct.id]),pr=ps&&ps[acct.id];acct.name=(pr&&pr.name)||'';acct.email=(pr&&pr.email)||'';}catch(e){}
  acct.state='on';renderMenu();
  for(const n of['auto','slot1','slot2','slot3']){const sn=await withTimeout(d.doc(cloudPath(n)).get(),10000);
   if(sn==='__timeout'){acct.err=tr('Bulut şu an yanıt vermiyor; kayıtlar bu cihazda tutuluyor.');break;}
   if(sn&&sn.exists){const v=sn.data();if(n==='auto')acct.cloud=v;else acct.slots[n]=v;}}
  // buluttaki kayıt bu cihazdakinden yeniyse (başka cihazda oynandıysa) onu kullan
  if(acct.cloud&&![1,2,3].some(k=>slotRead(k)))acct.slots.slot1=acct.cloud; // önceki sürümün bulut kaydı ilk yuvaya geçer
  renderMenu();render();
 }catch(e){acct.state='local';renderMenu();}}
// ---- dostlar: başka cihazlardaki oyuncularla ortak dünya ----
// her oyuncu köyünün özetini 'dunya/<kimlik>' belgesine yazar; akın, hediye ve mesajları kendi 'olay/<kimlik>' belgesine bırakır, karşı taraf okuyup uygular
// başkalarından gelen her veri güvenilmezdir: sayılar sınırlanır, adlar kaçışlanır, mesajlar hazır listeden seçilir
const MP={list:[],at:0,err:'',open:false,ev:null,pushAt:0,pollAt:0,msgFor:null};
const MSGS=[tr('👋 Selam komşu!'),tr('🕊 Barış içinde yaşayalım.'),tr('🤝 Birlikte daha güçlüyüz.'),tr('⚔️ Hazır ol, geliyorum!'),tr('🙏 Teşekkürler!'),tr('😄 Köyün çok güzel olmuş.')];
const clampN=(v,a,b)=>Math.max(a,Math.min(b,Math.round(+v||0)));
function mpErr(e){const t=String(e&&e.message||e||'');MP.err=/perm|denied|allow|level|forbid/i.test(t)?tr('Dünyaya yazma iznin yok: oyunun sahibi seni düzenleyici olarak eklemeli.'):tr('Bağlantı sorunu: {0}',t.slice(0,80));}
function mpPush(force){if(acct.state!=='on'||!S||S.diff===null||battle)return;if(!force&&Date.now()-MP.pushAt<20000)return;MP.pushAt=Date.now();
 const ar={korucu:nx('korucu'),avci:nx('avci'),atli:nx('atli')};
 acct.db.doc('dunya/'+acct.id).set({u:acct.id,nm:String(S.koy||tr('Köy')).slice(0,30),ld:String(S.mname||'').slice(0,30),mode:S.mode||'koy',day:S.day,pop:S.pop,g:S.guards,pw:myPower(),era:level(),gold:Math.floor(S.gold),wins:S.wins||0,ar,t:Date.now()}).then(()=>{if(MP.err.startsWith(tr('Dünyaya yazma iznin yok: oyunun sahibi seni düzenleyici olarak eklemeli.').slice(0,8)))MP.err='';}).catch(mpErr);}
async function mpLoad(){if(acct.state!=='on')return;try{const sn=await withTimeout(acct.db.collection('dunya').orderBy('t','desc').limit(40).get(),10000);if(sn==='__timeout'){MP.err=tr('Dünya listesi şu an gelmiyor.');render();return;}
  MP.list=sn.docs.map(d=>{const v=d.data()||{};return{id:String(v.u||d.id||''),nm:String(v.nm||tr('Köy')).slice(0,30),ld:String(v.ld||'').slice(0,30),mode:String(v.mode||'koy'),day:clampN(v.day,1,99999),pop:clampN(v.pop,0,999),g:clampN(v.g,0,200),pw:clampN(v.pw,0,999),era:clampN(v.era,1,10),gold:clampN(v.gold,0,99999),wins:clampN(v.wins,0,9999),ar:{korucu:clampN(v.ar&&v.ar.korucu,0,60),avci:clampN(v.ar&&v.ar.avci,0,60),atli:clampN(v.ar&&v.ar.atli,0,60)},t:+v.t||0};})
   .filter(f=>f.id&&f.id!==acct.id&&Date.now()-f.t<14*864e5);MP.at=Date.now();}catch(e){mpErr(e);}render();}
let evQ=Promise.resolve();
function sendEv(e){evQ=evQ.then(()=>sendEv_(e));return evQ;}
async function sendEv_(e){if(acct.state!=='on')return;try{if(!MP.ev){const sn=await withTimeout(acct.db.doc('olay/'+acct.id).get(),8000);MP.ev=sn&&sn!=='__timeout'&&sn.exists?[...((sn.data()||{}).list||[])]:[];}
  MP.ev.push({...e,id:acct.id.slice(0,6)+Date.now().toString(36)+Math.random().toString(36).slice(2,5),t:Date.now()});MP.ev=MP.ev.slice(-30);await acct.db.doc('olay/'+acct.id).set({list:MP.ev});}catch(x){mpErr(x);}}
// gelen akın, hediye ve mesajlar
async function mpPoll(){if(acct.state!=='on'||!S||S.diff===null||battle)return;MP.pollAt=Date.now();try{const sn=await withTimeout(acct.db.collection('olay').limit(60).get(),10000);if(sn==='__timeout')return;S.pvpSeen??=[];const msg=[];
  for(const d of sn.docs){const L=((d.data()||{}).list)||[];for(const e of L){if(!e||e.to!==acct.id||S.pvpSeen.includes(e.id))continue;S.pvpSeen.push(String(e.id));const nm=String(e.nm||tr('Bir dost')).slice(0,30);
   if(e.k==='akin'){if(e.win){const loot=Math.min(Math.floor(S.gold),clampN(e.loot,0,60));S.gold-=loot;let gl=0;for(let k=0;k<2&&S.guards>1;k++){const ix=S.x.findIndex(x=>x.k==='korucu');if(ix<0)break;S.x.splice(ix,1);S.guards--;S.pop=Math.max(3,S.pop-1);gl++;}msg.push(tr('⚔️ {0} köyü akın etti: {1} altın götürdüler{2}.',nm,loot,gl?tr(', {0} askerimiz düştü',gl):''));}
    else{S.gold+=10;msg.push(tr('🛡️ {0} köyünün akınını püskürttük! +10 altın.',nm));}}
   else if(e.k==='hediye'){S.gold+=20;msg.push(tr('🎁 {0} köyünden 20 altın hediye geldi.',nm));}
   else if(e.k==='msg'){msg.push('📨 '+nm+': '+(MSGS[clampN(e.m,0,MSGS.length-1)]));}}}
  S.pvpSeen=S.pvpSeen.slice(-300);if(msg.length){S.news=msg.join(' ');sfx('chime');save();render();}}catch(e){mpErr(e);}}
function mpGift(id){const f=MP.list.find(x=>x.id===id);if(!f)return;if(S.gold<20){say(tr('20 altın gerekiyor'));return;}S.gold-=20;sendEv({to:id,k:'hediye',nm:S.koy||tr('Köy')});S.news=tr('🎁 {0} köyüne 20 altın hediye gitti.',f.nm);sfx('chime');save();render();}
function mpMsg(id,m){const f=MP.list.find(x=>x.id===id);if(!f)return;sendEv({to:id,k:'msg',m,nm:S.koy||tr('Köy')});MP.msgFor=null;S.news=tr('📨 {0} köyüne mesaj gitti: {1}',f.nm,MSGS[m]);sfx('place');render();}
function startPvp(id){const f=MP.list.find(x=>x.id===id);if(!f||battle)return;if(S.guards<1){say(tr('Akın için asker gerekir'));return;}const last=(S.pvpLast||{})[id]||0,w=10*60e3-(Date.now()-last);if(w>0){say(tr('Bu dosta yeni akın için {0} dakika bekle',Math.ceil(w/60e3)));return;}
 (S.pvpLast??={})[id]=Date.now();MP.open=false;let at=null;
 for(let a=0;a<6.28&&!at;a+=.4){const p={x:HOME.x+Math.cos(a)*850,y:HOME.y+Math.sin(a)*600};if(p.x>X0+300&&p.x<X1-300&&p.y>Y0+300&&p.y<Y1-300&&land(p.x,p.y)&&dry(p.x,p.y)&&dry(p.x,p.y-220)&&dry(p.x,p.y+260)&&zone(p.x,p.y)===zone(HOME.x,HOME.y))at=p;}at=at||{x:HOME.x,y:HOME.y+450};
 undo=null;pick=null;ghost=null;sync();battle_={rival:undefined};
 const u=[unit(0,'muhtar',at.x,at.y+220)];let i=0;for(const e of S.x){if(!GUARDS.includes(e.k))continue;u.push(unit(0,e.k,at.x-150+(i%6)*60,at.y+250+Math.floor(i/6)*40,e.id));i++;}
 const T_=[...Array(f.ar.korucu).fill('korucu'),...Array(f.ar.avci).fill('avci'),...Array(f.ar.atli).fill('atli')];while(T_.length<Math.max(1,Math.min(60,f.g)))T_.push('korucu');
 T_.slice(0,60).forEach((t,j)=>u.push(unit(1,t,at.x-200+(j%8)*55,at.y-170+Math.floor(j/8)*40)));
 for(const a of u)if(!dry(a.x,a.y)){const q=dryNear(a);a.x=q.x;a.y=q.y;}
 battle={kind:'pvp',rival:null,u,flag:null,t:0,nara:0,used:false,shots:[],n:T_.length,pvp:{id,nm:f.nm,gold:f.gold}};focus({x:at.x,y:at.y+40},.75);sfx('horn');render();}
function pvpFinish(W,win){if(W.pvp.camp){const dead=W.u.filter(a=>a.side===0&&a.hp<=0&&a.id&&GUARDS.includes(a.type)),gone=Math.ceil(dead.length/2),ids=dead.slice(0,gone).map(a=>a.id);S.x=S.x.filter(e=>!ids.includes(e.id));S.guards=Math.max(0,S.guards-gone);S.pop=Math.max(3,S.pop-gone);const m=[];
  if(win){const gd=W.pvp.hy?hyZafer(W,m):30+S.raidNo*6;S.gold+=gd;S.wins++;addXp(80);S.raid=Math.max(S.raid,S.day+14);if(S.camp){S.camp.alive=false;S.camp.back=S.day+25;}m.push(tr('⛺ Haydut kampı dağıtıldı! +{0} altın ganimet. Baskınlar en az 14 gün durur.',gd));}else{if(W.pvp.hy)hyYenil(W);S.happy=Math.max(0,S.happy-6);m.push(tr('⛺ Haydutlar kampı savundu, geri çekildik.'));}
  if(gone)m.push(tr('{0} askerimiz dönmedi.',gone));m.push(...quests());S.news=m.join(' ');focus(VIEW,homeZ());save();render();return;}
 const msg=[],dead=W.u.filter(a=>a.side===0&&a.hp<=0&&a.id&&GUARDS.includes(a.type)),gone=Math.ceil(dead.length/2),ids=dead.slice(0,gone).map(a=>a.id);
 S.x=S.x.filter(e=>!ids.includes(e.id));S.guards=Math.max(0,S.guards-gone);S.pop=Math.max(3,S.pop-gone);const loot=win?Math.max(10,Math.min(60,Math.round(W.pvp.gold*.15))):0;
 if(win){S.gold+=loot;S.wins++;addXp(50);S.happy=Math.min(100,S.happy+5);msg.push(tr('⚔️ {0} akını başarılı! +{1} altın ganimet.',W.pvp.nm,loot));}else{S.happy=Math.max(0,S.happy-6);msg.push(tr('⚔️ {0} akınımızı püskürttü, geri çekildik.',W.pvp.nm));}
 if(gone)msg.push(tr('{0} askerimiz dönmedi.',gone));sendEv({to:W.pvp.id,k:'akin',win,loot,nm:S.koy||tr('Köy')});msg.push(...quests());S.news=msg.join(' ');focus(VIEW,homeZ());save();render();}
function mpHtml(){const head=tr('<div class="row"><b>🌐 Dostlar · ortak dünya</b><button data-act="mpclose">Kapat ✕</button></div>');
 if(acct.state!=='on')return tr('{0}<p>Ortak oyun için oyunu Claude hesabınla açman gerekir. Şu an kayıtların yalnız bu cihazda.</p>',head);
 const ago=t=>{const m=Math.round((Date.now()-t)/60000);return m<2?tr('şimdi'):m<60?tr('{0} dk önce',m):m<1440?tr('{0} sa önce',Math.round(m/60)):tr('{0} gün önce',Math.round(m/1440));};
 return tr('{0}<p><small>Köyün <b>{1}</b> dünya listesinde görünür. Arkadaşların bu oyunu kendi hesaplarıyla açınca burada belirir; akın, hediye ve mesajlar onlar oyunu açınca yansır.</small></p>{2}{3}<button data-act="mprefresh">↻ Listeyi yenile</button>',head,esc(S.koy||tr('Köy')),MP.err?'<p style="color:#b02a12"><b>'+esc(MP.err)+'</b></p>':'',MP.list.length?MP.list.map(f=>tr('<div class="mail"><b>{0}</b>{1} <small>· gün {2} · 👥 {3} · ⚔ güç {4} (🗡{5} 🏹{6} 🐎{7}) · çağ {8} · {9}</small><div class="row"><button data-pa="{10}" {11}>⚔️ Akın et</button><button data-ph="{12}" {13}>🎁 20 altın gönder</button><button data-pmo="{14}">📨 Mesaj</button></div>{15}</div>',esc(f.nm),f.ld?' · '+esc(f.ld):'',f.day,f.pop,f.pw,f.ar.korucu,f.ar.avci,f.ar.atli,f.era,ago(f.t),esc(f.id),S.guards<1?'disabled':'',esc(f.id),S.gold<20?'disabled':'',esc(f.id),MP.msgFor===f.id?'<div class="cols">'+MSGS.map((m,k)=>'<button class="choice" data-pm="'+esc(f.id)+':'+k+'">'+m+'</button>').join('')+'</div>':'')).join('')
   :'<p>'+(MP.at?tr('Henüz başka oyuncu yok. Arkadaşına oyunun bağlantısını gönder.'):tr('Liste yükleniyor…'))+'</p>');}
function adoptCloud(){if(menuStep!=='main'||battle){acct.newer=true;return;}
 try{S=JSON.parse(acct.cloud.s);normalize();resetView();resumed=false;try{localStorage.setItem(KEY,acct.cloud.s)}catch(e){}acct.newer=false;
  focus(VIEW,homeZ());say(tr('Başka cihazdaki kaydın yüklendi: {0}, gün {1}',S.koy||tr('köyün'),S.day));}catch(e){}}
function cloudSave(now){if(acct.state!=='on'||!S||S.diff===null)return;clearTimeout(cloudTimer);if(now)cloudPush();else cloudTimer=setTimeout(cloudPush,4000);}
async function cloudPush(){if(acct.state!=='on')return;if(cloudBusy){cloudAgain=true;return;}cloudBusy=true; // bir belgeye aynı anda tek yazma
 try{const doc={s:JSON.stringify(S),t:S.savedAt||Date.now(),koy:S.koy||tr('Köy'),day:S.day},nm=S.slot>0?'slot'+S.slot:'auto';await acct.db.doc(cloudPath(nm)).set(doc);if(S.slot>0)acct.slots[nm]=doc;else acct.cloud=doc;acct.at=Date.now();acct.err='';}
 catch(e){acct.err=tr('Buluta kaydedilemedi; kayıt bu cihazda duruyor.');}
 cloudBusy=false;if(cloudAgain){cloudAgain=false;cloudPush();}if(menuStep==='main')renderMenu();}
function acctHtml(){
 if(acct.state==='wait')return tr('<p class="macct"><small>☁️ Hesabın kontrol ediliyor…</small></p>');
 if(acct.state!=='on')return tr('<p class="macct"><small>📱 Kayıtlar yalnız bu cihazda. Oyunu Claude hesabınla açtığında kayıtların buluta da yazılır ve her cihazdan devam edebilirsin.</small></p>');
 return'<p class="macct">☁️ <b>'+esc(acct.name||tr('Claude hesabın'))+'</b>'+(acct.email?' · '+esc(acct.email):'')+'<br><small>'+(acct.err?esc(acct.err):tr('Kayıtların bu hesaba bağlı ve buluta yazılıyor; başka cihazdan da kaldığın yerden devam edersin. Kayıtlarını yalnız sen görürsün.'))+'</small>'+
  (acct.newer?tr('<br><button data-m="cloudload">☁️ Başka cihazdaki daha yeni kaydı yükle</button>'):'')+'</p>';}

const fmtT=t=>{if(!t)return tr('henüz yok');const d=new Date(t);return d.toLocaleDateString('tr-TR',{day:'2-digit',month:'2-digit'})+' '+d.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});};
// logo: ocaktan şatoya, kentten rokete uzanan ufuk ve doğan güneş
const LOGO=MARKA.logo();
function menuHtml(){
 const canli=S&&S.diff!==null;
 if(menuStep==='main'){const L=[1,2,3].map(k=>[k,slotRead(k)]),bos=L.find(([k,o])=>!o),son=canli?null:L.filter(([k,o])=>o).sort((a,b)=>(b[1].t||0)-(a[1].t||0))[0],
   cagAd=o=>o&&o.mode==='cag'&&typeof DON!=='undefined'?' · '+DON[o.don||1][1]+' '+DON[o.don||1][0]:'',dv=canli?[S.slot||0,S.koy,S.day,cagAd(S)]:son?[son[0],son[1].koy,son[1].day,cagAd(son[1].S)]:null,b=(m,ic,t,k)=>'<button class="abtn'+(k||'')+'" data-m="'+m+'"><i>'+ic+'</i><span>'+t+'</span></button>';
  return'<div class="mbox ana">'+LOGO+'<div class="msub">'+MARKA.alt+'</div><div class="oslo">'+MARKA.slogan()+'</div>'+(dv?b('pl:'+dv[0],'▶',tr('Devam Et')+'<small>'+esc(dv[1]||tr('Köy'))+' · '+tr('gün {0}',dv[2])+dv[3]+'</small>',' buyuk'):'')+b(bos?'ns:'+bos[0]:'kayit','🏕️',tr('Yeni Oyun'),dv?'':' buyuk')+'<div class="aiki">'+b('kayit','🌍',tr('Dünyalarım'))+b('ach','🏆',tr('Başarımlar')+(S&&S.ach?'<small>'+S.ach.length+'/'+ACH.length+'</small>':''))+b('ayar','⚙️',tr('Ayarlar'))+(canli?b('savequit','💾',tr('Kaydet ve çık')):b('help','❓',tr('Nasıl oynanır')))+b('hakkinda','ℹ️',tr('Hakkında'))+(canli?'':b('cik','⏻',tr('Çıkış')))+'</div>'+(acct.state==='on'?acctHtml():'')+'</div>';}
 if(menuStep==='kayit')return'<div class="mbox"><div class="row"><b>🌍 '+tr('Dünyalarım')+'</b><button data-m="back">'+tr('Geri ✕')+'</button></div>'+acctHtml()+(canli&&!S.slot?tr('<div class="srow cur"><div><b>{0}</b><small>Yuvasız son oyun · gün {1} · yer açmak için bir yuvayı sil</small></div><span><button class="go" data-m="pl:0">▶ Devam</button></span></div>',esc(S.koy||tr('Köy')),S.day):'')+[1,2,3].map(slotRow).join('')+modeOrphans()+'</div>';
 if(menuStep==='ayar'){const b=(m,t)=>'<button class="mbtn alt" data-m="'+m+'">'+t+'</button>';return'<div class="mbox"><div class="row"><b>⚙️ '+tr('Ayarlar')+'</b><button data-m="back">'+tr('Geri ✕')+'</button></div><div class="mgrid">'+b('snd',mute?tr('🔇 Ses kapalı'):tr('🔊 Ses açık'))+b('hap',hap?tr('📳 Titreşim açık'):tr('📴 Titreşim kapalı'))+b('gfx',gfxLow?tr('🔋 Grafik: Hızlı'):tr('✨ Grafik: Keskin'))+b('v3d',R3.isOn&&R3.isOn()?tr('🧊 Görünüm: 3D'):tr('🗺️ Görünüm: 2D'))+(fsCan()&&!fsOn()?b('fs',tr('⛶ Tam ekran').replace(/<[^>]*>/g,'')):'')+b('gece',nightFast?tr('🌙 Gece: hızlı geçer'):tr('🌙 Gece: normal hızda'))+b('off',offOn?tr('⏳ Kapalıyken: zaman işler'):tr('⏳ Kapalıyken: zaman durur'))+b('sis',canli?tr('🌫 Keşif sisi (bu oyun): {0}',S.fogOn?tr('açık'):tr('kapalı')):tr('🌫 Keşif sisi: {0}',fogOn0?tr('açık'):tr('kapalı')))+b('help',tr('❓ Nasıl oynanır'))+(canli?b('stats',tr('📊 Köy karnesi'))+b('guide',tr('🧭 Rehberi aç')):'')+'</div></div>';}
 if(menuStep==='stats')return'<div class="mbox wide">'+statsHtml()+'</div>';
 if(menuStep==='ach')return'<div class="mbox">'+achHtml()+'</div>';
 if(menuStep==='help')return'<div class="mbox">'+helpHtml().replace('data-act="help"','data-m="back"')+'</div>';
 if(menuStep==='slots')return'<div class="mbox">'+slotsHtml()+'</div>';
 if(menuStep==='bye')return tr('<div class="mbox"><div class="mtitle">ORIGEN</div><p style="text-align:center;font-size:15px"><b>✓ Oyun kaydedildi</b><br>{0}, gün {1} · {2}<br>Artık uygulamayı kapatabilirsin. Geri döndüğünde <b>Devam et</b>’e dokun; kaldığın yerden sürer.</p><button class="mbtn" data-m="cont">▶ Hemen devam et</button><button class="mbtn alt" data-m="back">Ana menü</button></div>',esc(S.koy||tr('Köyün')),S.day,fmtT(S.savedAt));
 const st=+menuStep.slice(1),C=NG.mode==='cag',K=NG.mode==='kabile'||C,steps='<div class="steps">'+[1,2,3,4,5,6,7].map(i=>'<i class="'+(i<=st?'on':'')+'"></i>').join('')+'</div>',
  opt=(grp,k,o)=>'<button class="opt'+(NG[grp]===k?' on':'')+'" data-o="'+grp+':'+k+'"><span class="e">'+o.e+'</span><b>'+o.n+'</b>'+o.d+'</button>',
  lt=C?tr('Şef'):K?(NG.look.g==='k'?tr('Hatun'):tr('Bey')):tr('Muhtar'),ltn={Muhtar:tr('Muhtarın'),Bey:tr('Beyin'),Hatun:tr('Hatunun'),Şef:tr('Şefin')}[lt];
 let body='';
 if(st===1)body=tr('<h3>1. Nasıl bir oyun oynamak istersin?</h3><div class="opts">{0}</div>',Object.entries(MODES).map(([k,o])=>opt('mode',k,o)).join(''));
 if(st===2)body=tr('<h3>2. {0} adlandır</h3><div class="mrow"><label for="ng-koy">{1}</label><input id="ng-koy" maxlength="16" autocomplete="off" value="{2}"><button data-m="rk" aria-label="Rastgele ad">🎲</button></div><div class="mrow"><label for="ng-mu">{3} adı</label><input id="ng-mu" maxlength="12" autocomplete="off" value="{4}"><button data-m="rm" aria-label="Rastgele isim">🎲</button></div><div class="mrow"><label for="ng-ulke">Ülke / diyar</label><input id="ng-ulke" maxlength="18" autocomplete="off" value="{5}"><button data-m="ru" aria-label="Rastgele ülke adı">🎲</button></div>',C?tr('Halkını ve şefini'):K?tr('Boyunu ve {0}',lt===tr('Bey')?'beyini':'hatununu'):tr('Köyünü ve muhtarını'),C?tr('Halkının adı'):K?tr('Boyunun adı'):tr('Köyün adı'),esc(NG.koy),ltn,esc(NG.mu),esc(NG.ulke));
 if(st===3){const L=NG.look,sw=(key,arr)=>arr.map((c,i)=>'<button class="sw'+(L[key]===i?' on':'')+'" data-lk="'+key+':'+i+'" style="background:'+c+'" aria-label="'+key+' '+(i+1)+'"></button>').join(''),ch=(key,o)=>Object.entries(o).map(([k,n])=>'<button class="ch'+(L[key]===k?' on':'')+'" data-lk="'+key+':'+k+'">'+n+'</button>').join('');
  body=tr('<h3>3. {0} karakterini oluştur</h3><div class="look"><canvas id="lookcv"></canvas><div class="lko"><div class="lkr"><span>Cinsiyet</span>{1}</div><div class="lkr"><span>Ten</span>{2}</div><div class="lkr"><span>Saç</span>{3}</div><div class="lkr"><span>Başlık</span>{4}</div><div class="lkr"><span>Giysi</span>{5}</div>{6}<div class="lkr"><button class="ch" data-lk="rnd:1">🎲 Rastgele görünüm</button></div></div></div>',lt,ch('g',{e:tr('Erkek'),k:tr('Kadın')}),sw('ten',TEN),sw('sac',SAC),ch('bas',BAS[L.g]),sw('giy',GIY),typeof G3!=='undefined'&&G3.ac?'<div class="lkr lkki"><span>'+tr('Kişi')+'</span>'+[0,1,2,3,4].map(i=>'<button class="ch'+((L.yz|0)===i?' on':'')+'" data-lk="yz:'+i+'">'+(i+1)+'</button>').join('')+'</div>':L.g==='e'?tr('<div class="lkr"><span>Yüz</span>{0}</div>',ch('biyik',BIYIK)):'');/* çağ oyununda giysi, saç ve başlık çağın kendisindendir: işe yaramayan seçenek gösterilmez */if(NG.mode==='cag'&&typeof G3!=='undefined'&&G3.ac)body=body.replace('class="look"','class="look lkcag"')+'<p class="msum">'+tr('Liderinin giysisi çağla birlikte değişir: mağarada kürk, şehirde takım elbise.')+'</p>';else if(NG.mode!=='cag'&&typeof G3!=='undefined'&&G3.ac)body+='<p class="msum">'+tr('Liderin oyunda tam olarak bu görünür.')+'</p>';}
 if(st===4)body=tr('<h3>4. {0} hangi bölgede?</h3><div class="opts">{1}</div><h3 style="margin-top:8px">Harita boyutu</h3><div class="opts">{2}</div><h3 style="margin-top:8px">Komşu köy sayısı <small>(bu boyutta en çok {3})</small></h3><div class="row" style="flex-wrap:wrap;gap:4px">{4}</div><h3 style="margin-top:8px">Harita türü <button class="ch" data-m="rseed">🎲 Yeni harita</button> <button class="ch{5}" data-m="ngfog">🌫 Keşif sisi: {6}</button> <label style="font-size:13px">Tohum <input id="ng-seed" inputmode="numeric" maxlength="6" style="width:76px" value="{7}"></label></h3><div class="opts">{8}</div>',K?tr('Boyun'):tr('Köy'),Object.entries(BOLGE).map(([k,o])=>opt('reg',k,o)).join(''),Object.entries(MSIZES).map(([k,o])=>opt('msize',k,o)).join(''),rnMax(NG.msize||'orta',NG.mode),Array.from({length:rnMax(NG.msize||'orta',NG.mode)},(_,i)=>i+1).map(n=>{const cur=Math.min(+NG.rn||rnDef(NG.msize||'orta',NG.mode),rnMax(NG.msize||'orta',NG.mode));return'<button class="ch'+(cur===n?' on':'')+'" data-o="rn:'+n+'">'+n+'</button>';}).join(''),NG.fog!==false?' on':'',NG.fog!==false?tr('açık'):tr('kapalı'),NG.mseed,Object.entries(MAPS).filter(([,o])=>!o.v3).map(([k,o])=>opt('map',k,o)).join(''));
 if(st===5)body=tr('<h3>5. {0} geçmişi</h3><div class="opts">{1}</div>',ltn,Object.entries(KOKEN).map(([k,o])=>opt('kok',k,o)).join(''));
 if(st===6)body=tr('<h3>6. Zorluk</h3><div class="opts">{0}</div><p class="msum">{1} {2} · {3} <b>{4}</b> {5}, {6}, {7} · {8} {9}, {10}</p>',Object.entries(DIFF).map(([k,o])=>opt('diff',k,{e:{kolay:'🌱',orta:'⚖️',zor:'🔥',gercek:'🌍'}[k],n:o.n,d:o.d})).join(''),MODES[NG.mode].e,MODES[NG.mode].n,BOLGE[NG.reg].e,esc(NG.koy),K?'boyu':tr('köyü'),BOLGE[NG.reg].n,esc(NG.ulke),KOKEN[NG.kok].e,K?'<b>'+esc(NG.mu)+'</b> '+lt:lt+' <b>'+esc(NG.mu)+'</b>',KOKEN[NG.kok].n.toLocaleLowerCase('tr-TR'));
 if(st===7){const r=NG.home?homeOk(NG.home[0],NG.home[1]):'x';body=tr('<h3>7. {0} haritada nereye kuracaksın?</h3><p style="margin:0 0 6px">Haritaya dokun; kaydırıp yakınlaştırabilirsin. 🏪 Çarşı haritanın ortasındadır. {1} ona seninle aynı uzaklıkta kurulur. {2}</p>',K?tr('Obanı'):tr('Köyünü'),K?tr('Komşu boylar'):tr('Komşu köyler'),NG.home?(r?'<b style="color:#b02a12">✗ '+r+'</b>':tr('<b style="color:#2f7a1f">✓ Uygun yer</b> · {0}',homeNote(NG.home[0],NG.home[1]))):tr('<b>Henüz yer seçmedin.</b>'));
  return tr('<div class="mbox">{0}{1}<div class="mnav"><button data-m="prev">◀ Geri</button><button data-m="suggest">📍 Önerilen yer</button><button class="go" data-m="next" {2}>{3}</button></div></div>',steps,body,NG.home&&!r?'':'disabled',K?tr('Obayı kur ▶'):tr('Köyü kur ▶'));}
 return tr('<div class="mbox">{0}{1}<div class="mnav"><button data-m="prev">◀ {2}</button><button class="go" data-m="next">İleri ▶</button></div></div>',steps,body,st===1?tr('Ana menü'):tr('Geri'));
}
