// ORIGEN — modül: savas (tools/split_modules.js ile index.html ana betiğinden bölündü; yükleme sırası: cekirdek → ekonomi → rakipler → diplomasi → savas → cizim → arayuz)

// ---- gemiler: çağa göre, limanda yapılır; denizaşırı halklara ulaştırır, ticaret ve deniz savaşı ----
const SHIPS={sal:{n:tr('Sal'),age:2,cost:{wood:30},war:0,trade:1,sp:40,t:20},kadirga:{n:tr('Kadırga'),age:4,cost:{wood:80,gold:40},war:1,trade:2,sp:60,t:35},kalyon:{n:tr('Kalyon'),age:6,cost:{wood:140,gold:120},war:1,trade:4,sp:70,t:45},
 buharli:{n:tr('Buharlı gemi'),age:7,cost:{wood:60,gold:220},war:1,trade:6,sp:90,t:45},muhrip:{n:tr('Muhrip'),age:8,cost:{gold:400},war:1,trade:6,sp:110,t:50},yildiz:{n:tr('Yıldız kruvazörü'),age:10,cost:{gold:700},war:1,trade:10,sp:150,t:55}};
const bOff=k=>k==='liman'||k==='denizus'?!SEA():!!(B[k]&&B[k].cag&&!cag());
const shipAge=()=>cag()?level():profAge();
const shipFor=a=>Object.keys(SHIPS).filter(k=>SHIPS[k].war&&!SHIPS[k].ek&&SHIPS[k].age<=a).pop()||'kadirga';
const coastal=i=>{const r=RPOS[i];if(!r||!SEA())return false;const c=coastPt(r.x,r.y);return Math.hypot(c.x-r.x,c.y-r.y)<3000;};
const warships=()=>(S.ships||[]).filter(s=>SHIPS[s.t].war).length;
const fleetCap=()=>S.b.reduce((n,k,i)=>n+(k==='liman'?2+2*(lvOf(i)-1):0),0);
const COAST=new Map();
function coastPt(x,y){const key=Math.round(x)+'|'+Math.round(y)+'|'+WW;if(COAST.has(key))return COAST.get(key);let out=null;
 for(let r=200;r<9000&&!out;r+=150)for(let a=0;a<Math.PI*2;a+=Math.PI/24){const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(px>X0&&px<X1&&py>Y0&&py<Y1&&landV(px,py)<-.04){out={x:px,y:py};break;}}
 out=out||{x:x,y:Y1-200};COAST.set(key,out);return out;}
function shipCostOK(k){return Object.entries(SHIPS[k].cost).every(([r,v])=>S[r]>=v);}
function startShip(k){if(battle)return;S.sqq??=[];if(S.sq&&S.sqq.length>=4){say(tr('Tersane sırası dolu (5 gemi)'));return;}const o=SHIPS[k];if(!o||o.age>shipAge()){say(tr('Bu gemi için çağ atla'));return;}if((S.ships||[]).length+(S.sq?1:0)+(S.sqq||[]).length>=fleetCap()){say(tr('Tersanede yer yok: tersaneyi yükselt'));return;}if(!shipCostOK(k)){say(tr('Kaynak yetmiyor'));return;}
 for(const[r,v]of Object.entries(o.cost))S[r]-=v;const d=o.t;if(S.sq){S.sqq.push({k,tot:d});S.news=tr('⚓ {0} tersane sırasına eklendi ({1}/5).',o.n,S.sqq.length+1);}else{S.sq={k,end:gt()+d,tot:d};S.news=tr('⚓ Tersanede {0} yapımı başladı: {1} sn.',o.n,d);}sfx('place');save();render();}
function unShip(i){const o=(S.sqq||[])[i];if(!o)return;S.sqq.splice(i,1);for(const[r,v]of Object.entries(SHIPS[o.k].cost))S[r]+=v;S.news=tr('{0} sıradan çıkarıldı, bedeli geri alındı.',SHIPS[o.k].n);save();render();}
function harborHtml(){const cap=fleetCap(),q=S.sq,fl=S.ships||[],qq=S.sqq||[],used=fl.length+(q?1:0)+qq.length;
 let h=tr('<p><b>⚓ Filo</b> {0}/{1}{2}<br><small>Her gemi her gün ticaret getirir; denizaşırı halklara ulaştırır. Savaş gemileri korsanlara karşı kıyıyı korur ve denizaşırı sefere ordu taşır.</small></p>',fl.length,cap,fl.length?': '+Object.entries(fl.reduce((o,s)=>(o[s.t]=(o[s.t]||0)+1,o),{})).map(([k,n])=>n+' '+SHIPS[k].n).join(', '):tr(' · henüz gemi yok'));
 if(q)h+=tr('{0}<button data-rush="q">⚡ Hemen bitir · {1} altın</button>',pbar(1-wleft(q)/q.tot,tr('⏳ {0} yapılıyor: <b>{1} sn</b>',SHIPS[q.k].n,Math.ceil(wleft(q)))),rushCost(wleft(q)));
 if(qq.length)h+=tr('<p><small>Sırada:</small> {0}</p>',qq.map((o,i)=>'<button data-unship="'+i+'">'+SHIPS[o.k].n+' ✖</button>').join(' '));
 if(!q||qq.length<4)h+=[...Object.keys(SHIPS).filter(k=>!SHIPS[k].ek&&SHIPS[k].age<=shipAge()).slice(-2),...Object.keys(SHIPS).filter(k=>SHIPS[k].ek&&SHIPS[k].age<=shipAge())].map(k=>{const o=SHIPS[k],w=used>=cap?tr('tersane dolu'):!shipCostOK(k)?tr('kaynak yetmiyor'):'';return tr('<button class="choice" data-ship="{0}" {1}><b>{2}{3} yap</b> <small>{4} · {5} sn · günde {6} altın{7}</small></button>',k,w?'disabled':'',o.war?'⚔️ ':'🛶 ',o.n,Object.entries(o.cost).map(([a,v])=>v+' '+RES[a]).join(', '),o.t,o.trade,w?' ('+w+')':'');}).join('');
 return h;}

// ---- ordu evi: sıralı asker eğitimi (gerçek zamanlı strateji mantığı) ----
const TRAIN={korucu:7,avci:9,atli:12},TICO={korucu:'🗡️',avci:'🏹',atli:'🐎'};
const CLS=t=>t==='korucu'?'p':['haydut','reis','robot'].includes(t)?'i':['avci','okcu','asker','dron'].includes(t)?'o':['atli','kurt','kangal'].includes(t)?'s':'';
// mızrak > süvari > okçu > piyade
const CTR=(a,b)=>{if(b==='kapi'||b==='kule'){if(a==='kocbasi'||a==='mancinik')return 4.5;if(b==='kapi')return CLS(a)==='o'?.2:.7;}else if(a==='kocbasi'||a==='mancinik')return .4;const x=CLS(a),y=CLS(b);return x==='p'&&y==='s'?2.6:x==='s'&&y==='o'?1.8:x==='o'&&(y==='p'||y==='i')?1.4:1;};
const barL=()=>Math.max(1,...S.b.map((k,i)=>k==='kulube'?lvOf(i):0));
const kOk=()=>count('okcuyurdu')||barL()>=2,kTav=()=>count('tavla')||barL()>=3,kKus=()=>count('kusatma')||barL()>=4;
const trainT=k=>Math.round(TRAIN[k]/(1+.25*(barL()-1))*(k==='avci'&&kOk()||k==='atli'&&kTav()?.75:1));
const atliOK=()=>cag()?level()>=4&&(level()>=7||srYetN('at')>0):srYetN('at')>0; // süvari Demir Çağında, atla
function trainWhy(k){S.tq??=[];if(!count('kulube'))return tr('Önce {0} kur',B.kulube.n.toLocaleLowerCase('tr-TR'));
 if(k==='atli'&&!atliOK())return cag()&&level()<4?tr('Demir Çağında açılır'):tr('Önce at al (Hayvan)');
 if(S.tq.length>=5)return tr('Sıra dolu (5)');
 if(S.guards+S.tq.length>=guardCap())return tr('Yer yok: yükselt');
 if(S.pop-S.guards-people()-S.tq.length<1)return tr('Boşta köylü yok');
 for(const[r,v]of Object.entries(X[k][2]))if(S[r]<v)return tr('{0} yetmiyor',RES[r][0].toUpperCase()+RES[r].slice(1));
 return'';}
function startTrain(k){if(battle)return;const w=trainWhy(k);if(w){say(w);return;}for(const[r,v]of Object.entries(X[k][2]))S[r]-=v;const d=trainT(k);S.tq.push({k,tot:d,end:S.tq.length?null:gt()+d});
 S.news=tr('{0} {1} eğitime alındı{2}.',TICO[k],X[k][0],S.tq.length>1?tr(' (sırada {0})',S.tq.length):tr(': {0} sn',d));sfx('place');save();render();}
function cancelTrain(i){const o=(S.tq||[])[i];if(!o)return;S.tq.splice(i,1);for(const[r,v]of Object.entries(X[o.k][2]))S[r]+=v;if(i===0&&S.tq[0])S.tq[0].end=gt()+S.tq[0].tot;S.news=tr('{0} eğitimi iptal edildi, bedeli geri alındı.',X[o.k][0]);save();render();}
function trainDone(k){const bi=S.b.findIndex(b=>b==='kulube'),c=bi>=0?S.p[bi]:[HOME.x,HOME.y];let q=null;
 for(let r=70;r<420&&!q;r+=35)for(let a=0;a<12&&!q;a++){const z=spot(k,c[0]+Math.cos(a*.52+r)*r,c[1]+40+Math.sin(a*.52+r)*r*.6);if(valid(k,z.x,z.y))q=z;}
 q=q||{x:c[0]+rand(-60,60),y:c[1]+70};
 // toplanma yeri seçildiyse yeni asker oraya yürür (orada boş bir yer bulunur), ordu evinin önünde birikmez
 let sp=null;if(S.rally){const n=S.x.filter(e=>GUARDS.includes(e.k)&&e.ral).length;for(let r=0;r<300&&!sp;r+=30)for(let a=0;a<10&&!sp;a++){const z=spot(k,S.rally[0]+Math.cos(a*.63+n)*r,S.rally[1]+Math.sin(a*.63+n)*r*.6);if(valid(k,z.x,z.y))sp=z;}if(sp){q={x:c[0],y:c[1]+60};}}
 S.x.push(sp?{k,x:sp.x,y:sp.y,id:++S.nid,sp:[q.x,q.y],ral:1}:{k,x:q.x,y:q.y,id:++S.nid});S.guards++;addXp(4);syncJobs&&syncJobs();
 return tr('{0} Yeni asker hazır: {1} ({2}).',TICO[k],X[k][0],B.kulube.n);}
function trainCard(k){const w=trainWhy(k),c=Object.entries(X[k][2]).map(([r,v])=>v+' '+RES[r]).join(', ');
 return'<button class="card'+(w?' off':'')+'" data-train="'+k+'"><img alt="" draggable="false" src="'+icon(k)+'"><b>'+X[k][0]+'</b><small>'+c+'</small><em>'+(w||tr('Eğit · {0} sn',trainT(k)))+'</em></button>';}
function trainHtml(){S.tq??=[];const q=S.tq[0];let h=tr('<p><button data-act="rally">📍 {0}</button>{1}</p><p><b>⚔️ Asker eğitimi</b> · Asker <b>{2}/{3}</b> · eğitim seviye {4} ile %{5} hızlı<br><small>🗡️ Mızraklı süvariyi, 🐎 süvari okçuyu, 🏹 okçu piyadeyi yener. Ordunu düşmanın birliklerine göre kur.</small></p>',S.rally?tr('Toplanma yerini değiştir'):tr('Toplanma yeri seç'),S.rally?tr(' <button data-act="rallyoff">✖ Kaldır</button> <small>Yeni askerler seçtiğin yere yürür.</small>'):tr(' <small>Seçmezsen yeni askerler kışlanın çevresinde durur.</small>'),S.guards,guardCap(),barL(),(barL()-1)*25);
 if(q)h+=tr('{0}<button data-rush="t">⚡ Hemen bitir · {1} altın</button>',pbar(1-wleft(q)/q.tot,tr('⏳ {0} eğitiliyor: <b>{1} sn</b>',X[q.k][0],Math.ceil(wleft(q)))),rushCost(wleft(q)));
 if(S.tq.length)h+=tr('<p><small>Sıra:</small> {0}</p>',S.tq.map((o,i)=>'<button data-untrain="'+i+'">'+TICO[o.k]+' '+X[o.k][0]+' ✖</button>').join(' '));
 h+=Object.keys(TRAIN).map(k=>{const w=trainWhy(k);return tr('<button class="choice" data-train="{0}" {1}><b>{2} {3} eğit</b> <small>{4} · {5} sn · {6}{7}</small></button>',k,w?'disabled':'',TICO[k],X[k][0],Object.entries(X[k][2]).map(([r,v])=>v+' '+RES[r]).join(', '),trainT(k),X[k][1],w?' ('+w+')':'');}).join('');
 return h;}
// o.mode 'raid': bizim seferimiz, savaş onların kıyısında; yoksa kendi kıyımızda savunma (korsan ya da rakip donanma)
function seaBattle(n,o){o=o||{};const away=o.mode==='raid'&&o.rival!=null,base=away?RPOS[o.rival]:HOME,C=coastPt(base.x,base.y),dx=C.x-base.x,dy=C.y-base.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,px=-uy,py=ux,et=o.etype||'korsan';
 battle_={rival:o.rival!=null?o.rival:undefined};const u=[],mine=away?720:60,theirs=away?80:720;
 (S.ships||[]).filter(s=>SHIPS[s.t].war).forEach((s,i)=>u.push(unit(0,s.t,C.x+ux*mine+px*(i-1)*90,C.y+uy*mine+py*(i-1)*90,s.id)));
 for(let j=0;j<n;j++)u.push(unit(1,et,C.x+ux*(theirs+(j%2)*90)+px*(j-n/2)*110,C.y+uy*(theirs+(j%2)*90)+py*(j-n/2)*110));
 focus({x:C.x+ux*360,y:C.y+uy*360},.5);battle={kind:'sea',rival:o.rival,u,flag:null,t:0,nara:0,used:false,shots:[],n,next:o.next,atk:o.atk};sfx('horn');}
const CAG={liman:[tr('Sal iskelesi'),tr('Sal iskelesi'),tr('Tersane'),tr('Tersane'),tr('Tersane'),tr('Tersane'),tr('Tersane'),tr('Tersane'),tr('Uzay tersanesi'),tr('Yıldız tersanesi')],title:[[tr('Şef'),0],[tr('Şef'),0],[tr('Reis'),0],[tr('Bey'),1],[tr('Kral'),0],[tr('Hükümdar'),0],[tr('Başkan'),0],[tr('Başkan'),0],[tr('Lider'),0],[tr('Komutan'),0]],titleK:[[tr('Şef'),0],[tr('Şef'),0],[tr('Reis'),0],[tr('Hatun'),1],[tr('Kraliçe'),0],[tr('Hükümdar'),0],[tr('Başkan'),0],[tr('Başkan'),0],[tr('Lider'),0],[tr('Komutan'),0]],
 realm:[tr('Klanı'),tr('Klanı'),tr('Kabilesi'),tr('Beyliği'),tr('Krallığı'),tr('İmparatorluğu'),tr('Devleti'),tr('Cumhuriyeti'),tr('Federasyonu'),tr('Yıldız Birliği')],hall:[tr('Şef ateşi'),tr('Meclis kulübesi'),tr('Kerpiç meclis evi'),tr('Bey konağı'),tr('Saray'),tr('Saray'),tr('Hükümet konağı'),tr('Belediye'),tr('Yönetim kulesi'),tr('Komuta merkezi')],
 ev:[tr('Mağara barınağı'),tr('Saz kulübe'),tr('Kerpiç ev'),tr('Taş ev'),tr('Ahşap çatkılı ev'),tr('Ev'),tr('Tuğla ev'),tr('Apartman'),tr('Akıllı ev'),tr('Kubbe konut')],kulube:[tr('Savaşçı ocağı'),tr('Savaşçı ocağı'),tr('Ordu evi'),tr('Ordu evi'),tr('Kışla'),tr('Kışla'),tr('Kışla'),tr('Askeri üs'),tr('Robot üssü'),tr('Robot üssü')],atli:[tr('Atlı'),tr('Atlı'),tr('Atlı'),tr('Atlı akıncı'),tr('Ağır süvari'),tr('Süvari'),tr('Zırhlı araç'),tr('Tank'),tr('Hover tank'),tr('Hover tank')],
 korucu:[tr('Mızraklı'),tr('Mızraklı'),tr('Tunç savaşçı'),tr('Kılıçlı'),tr('Şövalye'),tr('Tüfekli'),tr('Asker'),tr('Asker'),tr('Robot asker'),tr('Robot asker')],avci:[tr('Sapancı'),tr('Okçu'),tr('Okçu'),tr('Okçu'),tr('Okçu'),tr('Nişancı'),tr('Keskin nişancı'),tr('Keskin nişancı'),tr('Lazer nişancı'),tr('Lazer nişancı')],
 enemy:[tr('Yırtıcı'),tr('Yırtıcı'),tr('Akıncı'),tr('Akıncı'),tr('Akıncı'),tr('Yağmacı'),tr('Yağmacı'),tr('Yağmacı'),tr('Yağmacı'),tr('Yağmacı')]};
const ageN=()=>Math.max(1,Math.min(10,level()));
const ORIGN={};
function applyNames(){if(typeof applyProf==='function'&&S)applyProf();const on=cag(),a=ageN()-1;for(const k of['ev','kulube','liman']){ORIGN['B'+k]??=B[k].n;B[k].n=on?CAG[k][a]:ORIGN['B'+k];}
 for(const k of['korucu','avci','atli']){ORIGN['X'+k]??=X[k][0];X[k][0]=on?CAG[k][a]:ORIGN['X'+k];}for(const k of['korucu','avci','atli'])if(ROLES[k]){ORIGN['R'+k]??=ROLES[k][0];ROLES[k][0]=on?X[k][0]:ORIGN['R'+k];}if(on&&S.don===10){X.atli[0]=CAG.atli[5];if(ROLES.atli)ROLES.atli[0]=X.atli[0];}/* 1750-1850'de süvari hâlâ atlıdır */}
// dünya haritası: ana kıta bugünkü harita, çevresinde denizlerle ayrılmış kıtalar
let WORLD=false,MAPK='nehir',MSEED=11;
// deniz yalnız 'deniz' haritasında; öbür haritaların hepsi kara (kıyısız, ada görünümü yok)
const SEA=()=>GEOV===3?C3P.sek!=='kita':MAPK==='deniz';
const CONTS=[[850,800,5600,2900],[-10500,1000,3600,6500],[12800,-4500,4500,3300],[12500,7300,4800,3000],[-500,8600,4400,1900],[2500,-7300,3500,1400],[-9300,-7400,2600,1400]];
function landV(x,y){if(GEOV===3)return c3Kara(x,y);if(!SEA())return 1;
 if(!WORLD){// köy haritasında deniz doğuda ve güneyde, açıkta iki ada
  const ex=X0+WW*.8+Math.sin(y/700)*WW*.035+Math.sin(y/230)*40,sy=Y0+WH*.86+Math.sin(x/600)*WH*.035+Math.sin(x/190)*30;let v=Math.min((ex-x)/(WW*.12),(sy-y)/(WH*.12));
  for(const[a,b,rx,ry]of[[.92,.3,.035,.08],[.66,.96,.05,.03],[.95,.75,.025,.05]]){const dx=(x-(X0+WW*a))/(WW*rx),dz=(y-(Y0+WH*b))/(WH*ry);v=Math.max(v,(1-Math.sqrt(dx*dx+dz*dz))*.5);}
  return v;}
 let b=-9;for(const[cx,cz,rx,rz]of CONTS){const dx=(x-cx)/rx,dz=(y-cz)/rz,v=1-Math.sqrt(dx*dx+dz*dz);if(v>b)b=v;}return b+Math.sin(x/900)*.06+Math.cos(y/700)*.05+Math.sin((x+y)/1300)*.05;}
const land=(x,y)=>!SEA()||landV(x,y)>0;
function contOf(x,y){if(GEOV===3)return SEA()?c3Kita(x,y):0;if(!SEA()||!WORLD)return 0;let b=-9,j=0;CONTS.forEach(([cx,cz,rx,rz],i)=>{const dx=(x-cx)/rx,dz=(y-cz)/rz,v=1-Math.sqrt(dx*dx+dz*dz);if(v>b){b=v;j=i;}});return j;}
const sameCont=r=>!WORLD&&GEOV!==3||contOf(r.x,r.y)===(GEOV===3&&HOME.x>9e4?c3Kur().ana*(SEA()?1:0):contOf(HOME.x,HOME.y));
const overseas=i=>(WORLD||GEOV===3)&&!!RPOS[i]&&!sameCont(RPOS[i]);
const reach=i=>!overseas(i)||(S.ships||[]).length>0;
// harita boyutu: küçük 3, orta 5, büyük 7 komşu; 'dünya' eski geniş harita
const MSIZES={kucuk:{n:tr('Küçük'),e:'🟢',d:tr('Kısa ve sıkı oyun'),k:3,w:3,mx:14,R:1700,B:[-1700,-1200,3300,2900],BW:[-5200,-2400,6900,4000]},
 orta:{n:tr('Orta'),e:'🟡',d:tr('Standart oyun'),k:5,w:5,mx:20,R:2300,B:[-2900,-1500,4500,3100],BW:[-7000,-3500,8500,5000]},
 buyuk:{n:tr('Büyük'),e:'🟠',d:tr('Uzun oyun'),k:7,w:7,mx:26,R:2800,B:[-3900,-1500,5600,3100],BW:[-10000,-5500,11500,7000]},
 dunya:{n:tr('Dünya'),e:'🌍',d:tr('En geniş harita, uzun yolculuklar'),k:10,w:30,R:0,B:[-3900,-1500,5600,3100],BW:[-15000,-9000,18500,11500]}};
let MSZ='dunya',WKEY='',RCNT=0;
// köy sayısı: oyuncu seçer, üst sınır harita boyutuna göre
const rnMax=(sz,m)=>Math.min(m==='cag'?30:10,{kucuk:4,orta:7,buyuk:10,dunya:m==='cag'?30:10}[sz]||7),rnDef=(sz,m)=>{const Z=MSIZES[sz]||MSIZES.orta;return m==='cag'?Z.w:Z.k;};
// komşuları güç sırasına göre eşit aralıkla seç (en zayıf ve en güçlü hep var)
// küçük haritada güç dağılımı sıkışır: en zayıfı 4, en güçlüsü harita boyutuna göre (14/20/26)
const pickRivals=(src,n,mx)=>{if(n>=src.length)return src.map(r=>r.slice());const o=src.map((r,i)=>i).sort((a,b)=>src[a][1]-src[b][1]),pick=[...new Set(Array.from({length:n},(_,k)=>o[Math.round(k*(o.length-1)/Math.max(1,n-1))]))];return pick.map((i,k)=>[src[i][0],Math.round(4+((mx||20)-4)*Math.pow(k/Math.max(1,n-1),1.4))]);};
function setWorld(m){const w=m==='cag',Z=MSIZES[MSZ]||MSIZES.dunya,v3=GEOV===3,key=(w?'w':'v')+MSZ+'|'+RCNT+(v3?'|3':'');if(w===WORLD&&key===WKEY)return;WORLD=w;WKEY=key;
 [X0,Y0,X1,Y1]=w?Z.BW:v3?{kucuk:[-3300,-2300,4900,3700],orta:[-4600,-2900,6200,4300],buyuk:[-5900,-3500,7500,4900],dunya:[-7200,-4300,8800,5700]}[MSZ]||Z.B:Z.B;WW=X1-X0;WH=Y1-Y0;
 RIVALS.splice(0,RIVALS.length,...pickRivals(w?RIV_W:RIV_V,RCNT?Math.min(RCNT,rnMax(MSZ,m)):w?Z.w:Z.k,Z.mx));TD=null;terrain=null;tiles.clear();tilePx=0;try{window.R3&&R3.reset&&R3.reset();}catch(e){}}
// ---- oyun biçimi: köy hayatı ya da kabile savaşları ----
const BOYLAR=[tr('Kınık'),tr('Bayındır'),tr('Avşar'),tr('Salur'),tr('Eymür'),tr('Çepni'),tr('Yazır'),tr('Döğer'),tr('Karkın'),tr('Bayat')];
const kab=()=>!!S&&S.mode==='kabile';
const rname=i=>typeof i==='string'&&i.length>1?ylAd(i):S&&S.cevrim&&S.rv[i]&&S.rv[i].ad?S.rv[i].ad:cag()?CLANS[i%CLANS.length]:kab()?BOYLAR[i]:RIVALS[i].at(0);
const KW=()=>cag()?tr(' halkı'):kab()?tr(' boyu'):tr(' köyü');
const STAGE=['boyu',tr('obası'),tr('Beyliği'),tr('Devleti'),tr('Devleti')];
const leaderT=()=>cag()?(S.look&&S.look.g==='k'?CAG.titleK:CAG.title)[ageN()-1][0]:kab()?(S.look&&S.look.g==='k'?[tr('Hatun'),tr('Hatun'),tr('Hatun'),tr('Sultan'),tr('Sultan')]:[tr('Bey'),tr('Bey'),tr('Bey'),tr('Han'),tr('Hakan')])[Math.max(0,level()-1)]:tr('Muhtar');
const realm=()=>cag()?S.koy+' '+CAG.realm[ageN()-1]:kab()?(level()>=5?(S.ulke||tr('Ülke')):S.koy+' '+STAGE[Math.max(0,level()-1)]):S.koy;
const rtitle=i=>cag()?rname(i)+' '+CAG.realm[Math.min(10,rivalEra(i))-1]:kab()?rname(i)+' '+STAGE[Math.min(4,rivalEra(i)-1)]:tr('{0} köyü',rname(i));
function stageText(n){const k=esc(S.koy);return['',tr('{0} obası kuruldu: çadırların artık kalıcı bir obada toplandı.',k),tr('<b>{0} Beyliği kuruldu!</b> Artık bir beyliksin; unvanın {1}.',k,leaderT()),tr('<b>{0} Devleti kuruldu!</b> Unvanın artık <b>{1}</b>.',k,leaderT()),tr('<b>{0} ülkesi kuruldu!</b> Boydan obaya, beylikten devlete uzanan yolun sonunda bir ülke kurdun. Unvanın <b>{1}</b>.',esc(S.ulke||tr('Ülke')),leaderT())][n-1]||'';}
const lname=()=>cag()?((t=>t[1]?(S.mname?S.mname+' ':'')+t[0]:t[0]+(S.mname?' '+S.mname:''))((S.look&&S.look.g==='k'?CAG.titleK:CAG.title)[ageN()-1])):kab()?(S.mname?S.mname+' ':'')+leaderT():tr('Muhtar{0}',S.mname?' '+S.mname:'');
// yönetim yeri tarih sırasıyla: ateş çukurlu toplanma alanı → saz/ahşap meclis kulübesi → kerpiç meclis evi (Tunç) → taş saray ...
const HALLK=['sefates','meclis','kerpich','saray','saray','saray','muhtarlik','muhtarlik','komuta','komuta'],hallKey=()=>cag()?HALLK[ageN()-1]:kab()?'otag':'muhtarlik',hallName=()=>cag()?CAG.hall[ageN()-1]:kab()?tr('Otağ'):tr('Muhtarlık');
const yurtOn=()=>kab()&&level()<=2,evCap=()=>cag()?L5():kab()?Math.max(1,level()-1):9,
EVAGE={1:'magara',2:'saz',3:'kerpic',4:'tasev',5:'ahsap',7:'tugla',8:'apartman',9:'akilli',10:'kubbe'},
evBase=i=>cag()&&EVAGE[ageN()]?EVAGE[ageN()]:(yurtOn()?'yurt:':'ev:')+i%4,
evKey=(i,L)=>{if(cag()&&EVAGE[ageN()])return evBase(i)+(L>1?'+':'');const cap=evCap();if(L<=1)return evBase(i);if(L<=cap)return'ev:'+i%4+'@'+L;return cap>=2?'ev:'+i%4+'@'+cap+'+':evBase(i)+'+';},kabK=(k,L)=>(kab()||cag()&&ageN()<=3)&&(L||1)===1&&k==='kulube'?'alpcadir':k;
// kabile biçiminde akını yapacak boy: bağımsız boylardan, akına yetecek gücü olanlardan biri
function pickAtk(){const all=S.rv.map((v,i)=>i).filter(i=>!S.taken.includes(i)&&!(S.peace||[]).includes(i));if(!all.length)return null;let fr=all.filter(i=>S.rv[i].lord==null);if(!fr.length)fr=all;
 const n=raiders(),ok=fr.filter(i=>S.rv[i].guards>=n),pool=ok.length?ok:[fr.sort((a,b)=>S.rv[b].guards-S.rv[a].guards)[0]];return pool[Math.floor(Math.random()*pool.length)];}

// ---- savaş ----
const STATS={muhtar:[170,17,46,70,.7],korucu:[68,10,95,70,.7],avci:[52,9,175,66,.85],kangal:[55,9,44,125,.55],kule:[170,9,230,0,.9],barikat:[220,0,0,0,1],korsan:[240,15,165,58,1.1],kadirga:[270,16,160,60,1.1],kalyon:[390,24,250,52,1.2],buharli:[480,30,280,70,1],muhrip:[560,38,360,85,.9],yildiz:[660,46,400,110,.8],haydut:[66,12,46,52,.7],kurt:[50,10,40,135,.6],domuz:[90,12,40,100,.7],ayi:[230,22,46,72,.85],asker:[78,14,170,70,.85],robot:[210,18,120,62,.8],dron:[60,10,190,150,.9],okcu:[50,9,170,58,.9],atli:[92,14,46,125,.6],reis:[260,21,50,60,.7]};
let battle_=null;
function unit(side,type,x,y,id){// 3 eklenti bu fonksiyonda birleşti
const unit$0=(side,type,x,y,id)=>{const [hp,dmg,range,speed,rate]=STATS[type];const plus=GUARDS.includes(type)?2*Math.min(3,nx('demirci')):0,fast=type==='korucu'||type==='avci'?8*srIyi('at','hiz',3):0;const k=(1+(side?.14*((battle_&&battle_.rival!==undefined?rivalEra(battle_.rival):level())-1):.15*(level()-1)))*(!side&&S.kok==='asker'&&(GUARDS.includes(type)||type==='kangal')?1.25:1);
 const ak=side?1:1+.1*(S.arm||0),zk=side?1:1+.1*(S.zrh||0);
 return{side,type,x,y,id,hp:hp*k*zk,max:hp*k*zk,dmg:(dmg+plus)*k*ak,range,speed:speed+fast,rate,cool:rand(0,.5),hit:0};};
const unit$1=(side,type,x,y,id)=>{const a=unit$0(side,type,x,y,id);
 if(!side){if(type==='avci'&&kOk())a.dmg*=1.2;if(type==='atli'){const q=.8+.2*srOrtIyi('at','guc',5);a.hp*=q;a.max*=q;}if(type==='atli'&&kTav()){a.hp*=1.2;a.max*=1.2;}if(count('hisar')&&type!=='kule'){a.hp*=1.1;a.max*=1.1;}}
 else if(battle_&&battle_.rival!==undefined&&kKus()){a.hp*=.85;a.max*=.85;}return a;};
const unit$2=(side,type,x,y,id)=>{const a=unit$1(side,type,x,y,id);if(side||!S)return a;
  const mk=cag()&&GUARDS.concat(['muhtar']).includes(type)?(rsHas('tunc')?1.12:1)*(rsHas('demirN')?1.12:1):1,ak=(1+.05*Math.min(5,isN('asker')))*mk,ck=1+.08*Math.min(3,isN('komutan'));let sk=1;if(type in SHIPS)sk=1+.15*(S.shipLv||0)+(rsHas('denizcilik')?.1:0)+.1*Math.min(3,isN('denizci'));
  a.dmg*=ak*ck*sk;a.hp*=ck*sk;a.max*=ck*sk;return a;};
const unit$3=(side,type,x,y,id)=>{const a=unit$2(side,type,x,y,id);a.st=100;a.sx=x;a.sy=y;
 if(!ROUTE.includes(type))a.mor=999;else if(!side){const e=id?S.x.find(q=>q.id===id):null,vet=e&&e.vet||0;a.vet=vet;if(vet>=3){a.dmg*=1.15;a.hp*=1.1;a.max*=1.1;}
  a.mor=Math.min(100,55+S.happy*.2+Math.min(15,isN('komutan')*5)+Math.min(12,vet*4)+(isN('asker')?5:0));}
 else{const rv=battle_&&battle_.rival!=null&&S.rv?S.rv[battle_.rival]:null;a.mor=rv?60+(rv.happy||50)*.15:type==='reis'?80:55;}
 a.mor0=a.mor;return a;};
return unit$3(...arguments);}
/* unit eklentisi: unit içinde birleşti */
function startBattle(kind,n,rival,o){// 1 eklenti bu fonksiyonda birleşti
const startBattle$0=(kind,n,rival,o)=>{
 undo=null;pick=null;ghost=null;sync();if(kind==='sea'){seaBattle(n,o);return;}
 const home=kind==='def',at=home?HOME:RPOS[rival];battle_={rival:home?undefined:rival};
 const close=(x,y)=>Math.hypot(x-HOME.x,y-HOME.y)<800,mp=close(S.m[0],S.m[1])?S.m:[S.hall[0]+60,S.hall[1]+40];
 const u=[home?unit(0,'muhtar',mp[0],mp[1]):unit(0,'muhtar',at.x,at.y+200)];
 let i=0;for(const e of S.x){if(!(e.k in STATS)||home&&!close(e.x,e.y)||(!home&&(e.k==='kule'||e.k==='barikat')))continue;
  if(home)u.push(unit(0,e.k,e.x,e.y,e.id));else{u.push(unit(0,e.k,at.x-150+(i%6)*60,at.y+250+Math.floor(i/6)*40,e.id));i++;}}
 if(home&&S.mil){for(let j=0;j<(S.mil.tank||0);j++){const a=unit(0,'tank',S.hall[0]-90+j*60,S.hall[1]+120);a.mil='tank';u.push(a);}S.b.forEach((b,i)=>{if(b!=='hsav')return;const q=slot(i);for(let j=0;j<2*lvOf(i);j++){const a=unit(0,'hsv',q.x-30+j*30,q.y+20);u.push(a);}});}
 if(home)S.b.forEach((b,i)=>{if(b!=='hisar')return;const q=slot(i),h=unit(0,'kule',q.x,q.y-10);h.hp*=2.5;h.max*=2.5;h.dmg*=1.6;h.hisar=1;u.push(h);});
 const bx=villageBox(),top=home?Math.max(250,bx.y1-190):at.y-190,mid=home?(bx.x1+bx.x2)/2:at.x,midY=(bx.y1+bx.y2)/2,side=home?S.side:0;
 for(let j=0;j<n;j++)u.push(side?unit(1,enemyType(j,n,home?null:rival),side===1?Math.min(1380,bx.x2+190)+rand(0,80):Math.max(100,bx.x1-190)-rand(0,80),midY+rand(-140,140)):unit(1,enemyType(j,n,home?null:rival),mid+rand(-200,200),top+rand(0,90)));
 focus(!home?{x:at.x,y:at.y+40}:side?{x:mid+(side===1?120:-120),y:midY}:{x:mid,y:(top+bx.y2)/2},home?.55:.75);
  let helpN=0;for(const ai of (S.ally||[])){if(S.taken.includes(ai)||ai===rival||!S.rv[ai])continue;const k=Math.min(3,Math.ceil((S.rv[ai].guards||0)/4));for(let j=0;j<k;j++){const x=home?bx.x1+50+(helpN%6)*40:at.x-120+(helpN%6)*50,y=home?bx.y2-10-Math.floor(helpN/6)*30:at.y+330+Math.floor(helpN/6)*30,a=unit(0,j%2?'avci':'korucu',x,y);a.ally=ai;u.push(a);helpN++;}}
 for(const a of u)if(!dry(a.x,a.y)){const q=dryNear(a);a.x=q.x;a.y=q.y;}
 /* düzen: düşman geldiği yönden sıralı girer; akında bizimkiler de sıraya geçer (elle yerleştirilen köy savunması yerinde kalır) */{const D=u.filter(a=>a.side===1),o=D.reduce((q,a)=>[q[0]+a.x/D.length,q[1]+a.y/D.length],[0,0]);if(D.length){const hx=home?(bx.x1+bx.x2)/2:at.x,hy=home?midY:at.y+250,L=Math.hypot(hx-o[0],hy-o[1])||1;savasDuzen(D,o[0],o[1],(hx-o[0])/L,(hy-o[1])/L);}if(!home)savasDuzen(u.filter(a=>!a.side&&a.ally===undefined),at.x,at.y+235,0,-1);}
 battle={kind,rival,u,flag:null,t:0,nara:0,used:false,shots:[],n};sfx('horn');if(helpN)say(tr('🤝 {0} müttefik askeri yardıma geldi',helpN));
};
const startBattle$1=(kind,n,rival,o)=>{const r=startBattle$0(kind,n,rival,o);const W=battle;if(!W||kind==='sea')return r;W.rep={rear:0,flank:0,charge:0,rout:0,rally:0,routE:0,notes:[]};
 if(kind==='raid'&&rival!=null){const c=supplyCost(rival);if(S.food>=c){S.food-=c;W.rep.notes.push(tr('🍞 {0} erzak sefere taşındı',c));}else{const had=S.food;S.food=0;for(const a of W.u)if(!a.side&&a.mor<999)a.mor-=20;W.rep.notes.push(tr('🍞 Erzak yetmedi ({0}/{1}): askerler aç, moral düştü',had,c));}
  if(season()===3){for(const a of W.u)if(!a.side&&a.mor<999){a.mor-=10;a.hp*=.9;}W.rep.notes.push(tr('❄️ Kış seferi askeri yıprattı'));}}
 if(kind==='def'&&count('sur'))for(const a of W.u)if(!a.side&&a.mor<999)a.mor=Math.min(100,a.mor+10);
 /* akıncı uzun yoldan gelir: savaşa dinlenmiş girmez (sıralı saldırının getirdiği üstünlüğü dengeler) */if(kind==='def'){const y=70;for(const a of W.u)if(a.side&&a.speed>0){a.st=y;a.hp*=1-(100-y)*.0016;}}
 for(const a of W.u)a.mor0=a.mor;return r;};
return startBattle$1(...arguments);}
function nara(){// 1 eklenti bu fonksiyonda birleşti
const nara$0=()=>{if(!battle||battle.used)return;battle.used=true;battle.nara=6;render();};
const nara$1=()=>{if(battle&&!battle.used)for(const a of battle.u)if(!a.side&&a.hp>0&&a.mor<999){a.mor=Math.min(100,a.mor+25);a.flee=0;}return nara$0();};
return nara$1(...arguments);}
// düzen: önde piyade, arkada okçu, kanatlarda süvari, en geride önder. (x,y) hattın ortası, (dx,dy) düşmana bakan yön
function savasDuzen(L,x,y,dx,dy,gen){const px=-dy,py=dx,p=[],o=[],s=[],m=[];for(const u of L)(u.type==='muhtar'||u.type==='reis'?m:u.type==='atli'||u.type==='kurt'?s:u.speed<=0||u.type==='ucak'||u.type==='dron'?[]:isRanged(u)?o:p).push(u);const g_=gen||9;
 const koy=(A,ger,ar)=>A.forEach((u,i)=>{const k=i%g_,r=Math.floor(i/g_),n=Math.min(g_,A.length-r*g_),q=(k-(n-1)/2)*ar,z=ger+r*30;u.x=x-dx*z+px*q;u.y=y-dy*z*.75+py*q;});
 koy(p,0,36);const ar=p.length?Math.ceil(p.length/g_)*30+26:0;koy(o,ar,38);const en=Math.min(g_,Math.max(p.length,o.length,1))*18+46;s.forEach((u,i)=>{const q=(i%2?1:-1)*(en+(i>>1)*34);u.x=x-dx*10+px*q;u.y=y-dy*10+py*q;});m.forEach((u,i)=>{const z=ar+(o.length?Math.ceil(o.length/g_)*30:0)+34;u.x=x-dx*z+px*(i-(m.length-1)/2)*44;u.y=y-dy*z*.75+py*(i-(m.length-1)/2)*44;});
 for(const u of[...p,...o,...s,...m]){const b=dry(u.x,u.y)&&(typeof yerBos==='undefined'||yerBos(u.x,u.y))?null:typeof yerBul==='undefined'?dryNear(u):yerBul(u.x,u.y,0);if(b){u.x=b.x;u.y=b.y;}u.sx=u.x;u.sy=u.y;}}
function step(dt){// 1 eklenti bu fonksiyonda birleşti
const step$0=(dt)=>{
 const W=battle;W.t+=dt;W.nara-=dt;
 const alive=W.u.filter(a=>a.hp>0);
 for(const a of alive){
  if(a.hp<=0||a.oy)continue;/* oyuncunun yönettiği önder: js/savasci.js */
  let t=null,d=1e9;for(const e of alive){if(e.side===a.side||e.hp<=0)continue;if(e.type==='ucak'&&a.range<150)continue;const q=Math.hypot(e.x-a.x,e.y-a.y);if(q<d){d=q;t=e;}}
  if(a.tgt&&a.tgt.hp<=0)a.tgt=null;if(a.tgt){t=a.tgt;d=Math.hypot(t.x-a.x,t.y-a.y);}
  if(!t)continue;
  a.cool-=dt;a.hit-=dt;
  const range=a.range*hzMenzil(a,t);
  let gx=t.x,gy=t.y,go=a.speed>0&&d>range;
  if(a.side===0&&a.speed>0){const fl=(W.flags&&W.flags[CLS(a.type)])||W.flag;
   if(fl){const f=Math.hypot(fl.x-a.x,fl.y-a.y);if(f>(a.type==='muhtar'?8:55)){gx=fl.x;gy=fl.y;go=true;}else if(a.type==='muhtar'){if(fl===W.flag)W.flag=null;}else if(W.hold)go=false;}
   else if(W.hold&&a.type!=='muhtar')go=false;
   // seçilip yere gönderilen birlik oraya yürür, varınca orayı tutar; düşmana gönderilen onu kovalar
   if(a.ord){const f=Math.hypot(a.ord.x-a.x,a.ord.y-a.y);if(f>8){gx=a.ord.x;gy=a.ord.y;go=true;}else{a.post=a.ord;a.ord=null;go=false;}}
   else if(a.tgt){gx=t.x;gy=t.y;go=d>range;}
   else if(a.post){if(d<230+range&&!W.hold){gx=t.x;gy=t.y;go=d>range;}else{gx=a.post.x;gy=a.post.y;go=Math.hypot(gx-a.x,gy-a.y)>10;}}}
  /* temas edilene dek hat bozulmaz: düşman piyadesi ve okçusu en yavaşının hızıyla yürür; emir almamış süvari kanattan dolanır */
  let hz_=1;if(go&&W.kind!=='sea'&&d>range+150&&d>(a.side?W.dgl??380:300)&&!a.ord&&!a.tgt&&!a.flee){if(a.type==='atli'||a.type==='kurt'){if(!(a.side===0&&(W.flag||W.flags&&W.flags[CLS(a.type)]))){const L=d||1,s=a.kn??=((a.sx-t.x)*(t.y-a.y)-(a.sy-t.y)*(t.x-a.x)>0?1:-1);if(!a.kh||W.t-a.kh[2]>1.2)a.kh=[t.x-(t.y-a.y)/L*s*150,t.y+(t.x-a.x)/L*s*150,W.t];gx=a.kh[0];gy=a.kh[1];}}else if(a.side===1){const y_=W.yav??=Math.min(...W.u.filter(q=>q.side===1&&q.speed>0&&q.type!=='atli'&&q.type!=='kurt'&&q.type!=='reis').map(q=>q.speed));if(isFinite(y_)&&y_>0)hz_=Math.min(1,y_/a.speed);}}
  if(go&&a.speed>0&&W.kind!=='sea'&&a.type!=='dron'&&a.type!=='ucak'){let T=waterRoute(a,{x:gx,y:gy});if(T&&!a.xg)T=typeof yerGit!=='undefined'?yerGit(a,T):W.kind==='def'?detour(a,T):T;if(T){gx=T.x;gy=T.y;}}
  if(go){const q=Math.hypot(gx-a.x,gy-a.y)||1;let v=(a.ord&&a.gv?Math.min(a.speed,a.gv):a.speed)*hz_*dt*(W.kind==='sea'||a.type==='dron'||a.type==='ucak'?1:hzYol(hzEgim(a.x,a.y,gx,gy)));
   if(a.side===1&&W.kind==='def'&&(W.sur??=count('sur')>0))v*=.75;
   if(a.side===1&&W.kind==='def')for(const o of S.x){if(!(o.k in WALLS)||o.q<.3)continue;if(near(a.x,a.y+14,o,o.v?20:54,o.v?54:20)){v*=o.k==='hendek'?.28:.45;if(o.k==='cit'){a.hp-=7*dt*o.q;a.hit=Math.max(a.hit,.02*(Math.sin(time*20)>0));}break;}}
   if(W.kind==='sea'||a.type==='dron'||a.type==='ucak'){a.x+=(gx-a.x)/q*v;a.y+=(gy-a.y)/q*v;}else typeof yerAdim==='undefined'?stepDry(a,gx,gy,v):yerAdim(a,gx,gy,v,dt);}
  if(a.dmg&&d<=range+8&&a.cool<=0){a.cool=a.rate;const boost=(a.side===0&&W.nara>0?1.7:1)*CTR(a.type,t.type),dm_=a.dmg*boost*(W.rep?wmod(a,t,W):1);t.hp-=dm_;moraleHit(a,t,W,dm_);t.hit=.12;W.shots.push({x:a.x,y:a.y,x2:t.x,y2:t.y,t:.12,k:a.type});}
 }
 if(W.kind!=='sea')crowd(W.u.filter(a=>a.hp>0&&a.speed>0&&a.type!=='ucak'&&a.type!=='dron'),dt);
 W.shots=W.shots.filter(s=>(s.t-=dt)>0);
 const ours=W.u.some(a=>a.side===0&&a.hp>0&&a.type!=='barikat'),theirs=W.u.some(a=>a.side===1&&a.hp>0);
 if(!ours||!theirs||W.t>80){const hp=s=>W.u.reduce((n,a)=>n+(a.side===s&&a.hp>0?a.hp:0),0);finish(ours&&(!theirs||hp(0)>hp(1)));}
};
const step$1=(dt)=>{const W=battle;if(!W)return;if(W.kind==='sea')return step$0(dt);W.rep??={rear:0,flank:0,charge:0,rout:0,rally:0,routE:0,notes:[]};
 const pre=new Map(),liveB=W.u.filter(a=>a.hp>0);for(const a of liveB){pre.set(a,[a.x,a.y,a.hp]);if(a.flee)a.cool=Math.max(a.cool,.3);}
 const s=step$0(dt);if(battle!==W)return s;
 for(const a of W.u){const p=pre.get(a);if(!p)continue;
  if(a.hp<=0){if(p[2]>0)moraleDeath(a,W);continue;}
  let mx=a.x-p[0],my=a.y-p[1];const mv=Math.hypot(mx,my);
  // yorgunluk: koşan yorulur, duran dinlenir; yorgun yavaşlar
  if(a.speed>0){a.st=Math.max(0,Math.min(100,a.st+(mv>.5?-(a.type==='atli'?9:6):8)*dt));if(a.st<30&&mv>0){a.x=p[0]+mx*.75;a.y=p[1]+my*.75;}a.chg=mv>a.speed*dt*.6?1:Math.max(0,(a.chg||0)-dt);}
  // yön: en yakın düşmana dönük
  let ne=null,nd=1e9;for(const e of W.u){if(e.side===a.side||e.hp<=0)continue;const q=Math.hypot(e.x-a.x,e.y-a.y);if(q<nd){nd=q;ne=e;}}
  if(ne){const L=nd||1;a.fx=(ne.x-a.x)/L;a.fy=(ne.y-a.y)/L;}
  if(a.mor>=999)continue;
  // moral: düşmandan uzakta toparlanır; nara yükseltir
  if(nd>260)a.mor=Math.min(a.mor0,a.mor+2.5*dt);if(!a.side&&W.nara>0)a.mor=Math.min(100,a.mor+6*dt);
  const eff=a.mor-(1-a.hp/a.max)*18;
  if(!a.flee&&(eff<15||W.retreat&&!a.side)){a.flee=1;a.ft=0;a.tgt=null;a.ord=null;a.post=null;if(a.side)W.rep.routE++;else W.rep.rout++;}
  else if(a.flee&&!W.retreat&&a.mor>45&&nd>260){a.flee=0;if(!a.side)W.rep.rally++;}
  if(a.flee){a.ft+=dt;const ax=ne?a.x-ne.x:a.x-a.sx,ay=ne?a.y-ne.y:a.y-a.sy,L=Math.hypot(ax,ay)||1,v=a.speed*1.1*dt,tx=a.x+ax/L*v,ty=a.y+ay/L*v;
   a.x=p[0];a.y=p[1];if(a.speed>0)typeof yerAdim==='undefined'?stepDry(a,tx,ty,v):yerAdim(a,tx,ty,v,dt);if(a.ft>3&&nd>480){a.esc=1;a.escHp=a.hp;a.hp=0;}}}
 // bir taraf tümden bozulduysa savaş biter
 for(const sd of[0,1]){const L=W.u.filter(a=>a.side===sd&&a.hp>0&&a.type!=='barikat');if(L.length&&L.every(a=>a.flee)){for(const a of L){a.esc=1;a.escHp=a.hp;a.hp=0;}}}
 return s;};
return step$1(...arguments);}
function finish(win){// 1 eklenti bu fonksiyonda birleşti
const finish$0=(win)=>{
 const W=battle;battle=null;dayT=0;const msg=[];sfx(win?'win':'lose');
 if(W.isle!=null){isleFinish(W,win);return;}
 if(W.kind==='pvp'){pvpFinish(W,win);return;}
 if(W.wild){wildFinish(W,win);return;}
 if(W.kind==='sea'){const dead=W.u.filter(a=>a.side===0&&a.hp<=0).map(a=>a.id),sunk=W.u.filter(a=>a.side===1&&a.hp<=0).length,ri=W.rival,v=ri!=null?S.rv[ri]:null,who=ri!=null?tr('{0} donanması',rname(ri)+KW()):tr('Korsan filosu');
  S.ships=(S.ships||[]).filter(s=>!dead.includes(s.id));if(v)v.fleet=Math.max(0,(v.fleet||0)-sunk);if(dead.length)msg.push(tr('{0} gemimiz battı.',dead.length));
  if(W.next!=null){ // sefer: önce deniz, sonra çıkarma
   if(win){S.nwins=(S.nwins||0)+1;addXp(60);msg.unshift(tr('⚓ {0} yenildi! Ordu kıyıya çıkıyor.',who));msg.push(...quests());S.news=msg.join(' ');save();startBattle('raid',power(W.next),W.next);render();return;}
   msg.unshift(tr('⚓ Deniz seferi başarısız: {0} kıyıyı korudu, donanmamız geri çekildi.',who));S.happy=Math.max(0,S.happy-8);msg.push(...quests());S.news=msg.join(' ');focus(VIEW,homeZ());save();render();return;}
  if(win){const gold=20+W.n*12;S.gold+=gold;S.wins++;if(v)S.nwins=(S.nwins||0)+1;else S.pwins=(S.pwins||0)+1;addXp(70);msg.unshift(tr('⚓ {0} batırıldı! +{1} altın ganimet.',who,gold));}
  else{const a=Math.floor(S.gold*.2),f=Math.floor(S.food*.15);S.gold-=a;S.food-=f;S.happy=Math.max(0,S.happy-10);if(v){v.gold+=a;v.food+=f;}msg.unshift(tr('{0} kıyıyı yağmaladı: {1} altın, {2} erzak.',v?tr('{0} akıncıları',rname(ri)):tr('Korsanlar'),a,f));}
  S.pirate=S.day+12+Math.floor(Math.random()*7);msg.push(...quests());S.news=msg.join(' ');focus(VIEW,homeZ());save();render();return;}
 for(const a of W.u)if(a.ally!==undefined&&a.hp<=0&&S.rv[a.ally])S.rv[a.ally].guards=Math.max(1,(S.rv[a.ally].guards||1)-1);
 const dead=W.u.filter(a=>a.side===0&&a.hp<=0&&a.id),lost=dead.filter(a=>GUARDS.includes(a.type));
 const gone=Math.ceil(lost.length*(1-healRate())),out=[...lost.slice(0,gone),...dead.filter(a=>!GUARDS.includes(a.type))].map(a=>a.id);
 S.x=S.x.filter(e=>!out.includes(e.id));S.guards-=gone;S.pop=Math.max(3,S.pop-gone); // yaralananların yarısı iyileşip döner
 if(gone)msg.push(tr('{0} bekçi köyden kaybedildi.',gone));
 if(W.kind==='def'&&W.atk!=null&&S.rv[W.atk]){const kd=W.u.filter(a=>a.side===1&&a.hp<=0).length;S.rv[W.atk].guards=Math.max(0,S.rv[W.atk].guards-kd);if(kd)msg.push(tr('{0} boyu {1} akıncısını kaybetti.',rname(W.atk),kd));}
 if(W.kind==='raid'&&!win){const kd=W.u.filter(a=>a.side===1&&a.hp<=0).length,v=S.rv[W.rival];if(kd){v.guards=Math.max(0,v.guards-Math.round(v.guards*kd/Math.max(1,W.n)));msg.push(tr('{0} de {1} savaşçısını kaybetti.',rname(W.rival),kd));}}
 if(win){
  const join=Math.min(Math.max(0,cap()-S.pop),1+Math.floor(Math.random()*3));S.pop+=join;
  const gold=12+W.n*4;S.gold+=gold;S.wins++;addXp(W.kind==='raid'?120:60);S.happy=Math.min(100,S.happy+8);
  if(W.kind==='raid'){S.rv[W.rival].guards=Math.round(S.rv[W.rival].guards*.3);S.taken.push(W.rival);S.rv[W.rival].lord=null;{const fv=S.rv[W.rival],n_=Math.min(fv.fleet||0,3);if(n_>0){const k=shipFor(rivalEra(W.rival));S.ships=S.ships||[];for(let j=0;j<n_;j++)S.ships.push({id:++S.nid,t:k});fv.fleet=0;msg.push(tr('⚓ Donanmalarından {0} {1} sana katıldı.',n_,SHIPS[k].n));}}S.food+=30;msg.unshift(tr('{0} altın, +30 erzak.',rname(W.rival)+(kab()?tr(' boyu artık sancağına bağlı! +'):tr(' artık muhtarlığına bağlı! +'))+gold));
   if(kab()){const vs=S.rv.map((v,j)=>j).filter(j=>S.rv[j].lord===W.rival&&!S.taken.includes(j));for(const j of vs){S.taken.push(j);S.rv[j].lord=null;}if(vs.length)msg.push(tr('Ona bağlı boylar da sana geçti: {0}.',vs.map(rname).join(', ')));}}
  else msg.unshift(tr('{0} püskürtüldü! +{1} altın.',W.atk!=null?tr('{0} akını',rname(W.atk)):tr('Baskın'),gold));
  if(join)msg.push(tr('{0} kişi aman dileyip köye katıldı.',join));
  if(S.taken.length===RIVALS.length&&!S.endless)S.over='win';
 }else{
  S.happy=Math.max(0,S.happy-18);
  if(W.kind==='def'){const f=Math.floor(S.food*.4),a=Math.floor(S.gold*(count('hazine')||count('tasdepo')?.2:.4));S.food-=f;S.gold-=a;if(W.atk!=null&&S.rv[W.atk]){S.rv[W.atk].food+=f;S.rv[W.atk].gold+=a;}msg.unshift(tr('{0} erzak ve {1} altın götürdü.',(W.atk!=null?tr('{0} akıncıları ',rname(W.atk)):tr('Haydutlar '))+f,a));}
  else msg.unshift(tr('Sefer başarısız, geri döndünüz.'));
 }
 if(W.kind==='def'){S.lastDef=S.day;S.lostN=win?0:Math.min(3,(S.lostN||0)+1);S.raidNo++;S.raid=S.day+dz().every+(win?0:2*S.lostN);S.side=Math.floor(Math.random()*3);if(kab())S.atk=pickAtk();msg.push(kab()&&S.atk!=null?tr('Gözcü: sıradaki akın {0} boyundan, {1} gelecek.',rname(S.atk),SIDES[S.side]):tr('Gözcü: sıradaki baskın {0} gelecek.',SIDES[S.side]));}
 msg.push(...quests());S.news=msg.join(' ');focus(VIEW,homeZ());save();render();
};
const finish$1=(win)=>{const W=battle;if(W&&W.u)for(const a of W.u)if(a.esc){a.hp=Math.max(1,a.escHp||1);}
 const saved=W&&W.u?W.u.filter(a=>!a.side&&a.esc&&a.id).length:0;
 if(W&&W.kind!=='sea'&&W.u)for(const a of W.u){if(a.side||!a.id||a.hp<=0)continue;const e=S.x.find(q=>q.id===a.id);if(e&&!a.esc)e.vet=(e.vet||0)+1;}
 finish$0(win);if(!W||!W.rep||W.kind==='sea')return;const R=W.rep,t=[];
 if(R.charge)t.push(tr('{0} süvari hücumu',R.charge));if(R.rear)t.push(tr('{0} arkadan vuruş',R.rear));if(R.flank)t.push(tr('{0} yandan vuruş',R.flank));if(R.yuk)t.push(tr('⛰️ {0} yüksek mevziden vuruş',R.yuk));if(R.alc>(R.yuk||0))t.push(tr('⛰️ yokuş yukarı dövüştük: vuruşlarımız zayıf kaldı'));if(R.routE)t.push(tr('{0} düşman bozguna uğradı',R.routE));if(R.rout)t.push(tr('{0} askerimiz kaçtı{1}',R.rout,saved?tr(' (kurtulan: ')+saved+')':''));if(R.rally)t.push(tr('{0} kez toparlandık',R.rally));
 const X=warWx();if(X.rng<1)t.push(tr('{0} okları zayıflattı',X.night?'gece':'hava'));
 const s=tr('📋 Savaş raporu: {0}.',[...(R.notes||[]),...t].join(' · '));if(t.length||(R.notes||[]).length){S.news=(S.news||'')+' '+s;S.lastWar=s;}save();render();};
return finish$1(...arguments);}
// ---- menüler: inşa, halk, savaş ----
// [ad, açıklama, bedel]
const X={
 coban:[tr('Çoban'),tr('Günde 1 erzak, 1 altın'),{food:15}],
 balikci:[tr('Balıkçı'),tr('Çay kıyısına: günde 2 erzak'),{food:12}],
 ciftci:[tr('Rençber'),tr('Günde 2 erzak (kışın yok)'),{food:12}],
 toplayici:[tr('Oduncu baba'),tr('Günde 2 odun'),{food:12}],
 arici:[tr('Arıcı'),tr('Günde 1 erzak, 2 altın (kışın yok)'),{food:15,gold:8}],
 demirci:[tr('Demirci'),tr('Bekçiler daha sert vurur'),{food:15,gold:15}],
 davulcu:[tr('Davulcu'),tr('Mutluluk artırır'),{food:12,gold:6}],
 inek:[tr('İnek'),tr('Günde 2 erzak (süt)'),{gold:18}],
 manda:[tr('Manda'),tr('Günde 3 erzak'),{gold:26}],
 okuz:[tr('Öküz'),tr('Her hasatta +5 buğday'),{gold:22}],
 at:[tr('At'),tr('Bekçileri hızlandırır'),{gold:30}],
 esek:[tr('Eşek'),tr('Günde 2 odun taşır'),{gold:16}],
 koyun:[tr('Koyun'),tr('Günde 1 erzak, 1 altın'),{gold:14}],
 keci:[tr('Keçi'),tr('Günde 1 erzak'),{gold:9}],
 tavuk:[tr('Tavuk'),tr('Günde 1 erzak'),{gold:7}],
 hindi:[tr('Hindi'),tr('Günde 1 erzak, 1 altın'),{gold:12}],
 kaz:[tr('Kaz'),tr('Günde 1 altın'),{gold:8}],
 ordek:[tr('Ördek'),tr('Çayda yüzer: günde 1 erzak'),{gold:7}],
 tavsan:[tr('Tavşan'),tr('Günde 1 altın'),{gold:6}],
 agac:[tr('Ağaç'),tr('Köyü güzelleştirir'),{wood:3}],
 korucu:[tr('Bekçi'),tr('Mızraklı piyade: süvariyi durdurur'),{gold:8,food:4}],
 avci:[tr('Avcı'),tr('Uzaktan vurur: piyadeye üstün'),{gold:11,food:5}],
 atli:[tr('Süvari'),tr('Hızlı: okçuyu ezer, mızraktan korkar'),{gold:18,food:8}],
 kangal:[tr('Kangal'),tr('Hızlı koşar, ısırır'),{gold:6,food:8}],
 kule:[tr('Nöbet kulesi'),tr('Uzağa ateş eder'),{wood:25,gold:10}],
 barikat:[tr('Barikat'),tr('Haydutları oyalar'),{wood:10}],
 muhtar:[tr('Muhtar'),tr('Komutanın yerini seç'),{}],
 kazici:[tr('Hendek kazıcı'),tr('Hendekleri kazar'),{food:15}],
 citci:[tr('Çit ustası'),tr('Dikenli çit çeker'),{food:15}],
 hendek:[tr('Hendek'),tr('Haydutu çok yavaşlatır'),{food:4}],
 cit:[tr('Dikenli çit'),tr('Yavaşlatır ve yaralar'),{wood:6}]};
// her sekmenin kendi binaları: bir bina yalnız bir sekmede görünür
const CAT={kur:['ev','mezra','tarla','bostan','meyve','degirmen','ekmek','oduncu','pazar','ates','avkamp','toplama','sera','gunes','ruzgar','dikey','fuzyon','liman','uzay'],
 maden:['ocak','tasdepo'],depo:['ambar'],
 koy:['asevi','lokanta','kuyu','cesme','kahve','okul','cami','saglik','medrese','anit'],hayvan:['barinak','ahir','mandira'],
 savas:['kulube','hisar','sur']};
const catOf=k=>Object.keys(CAT).find(c=>CAT[c].includes(k))||(B[k]&&B[k].depo?'depo':'kur');
const eraLock=k=>{const r=why(k);return r.startsWith('🔒')||r.startsWith(tr('Mağaradan Yıldızlara').slice(0,9))?1:0;};
const OLDB=['silahhane','okcuyurdu','tavla','kusatma','kiler','hazine','tasocak','madenocak','bakirocak','kalayocak','komurocak','altinocak','cevherocak','kumes','agil','buyukahir','samanlik'];
const catB=c=>Object.keys(B).filter(k=>catOf(k)===c&&!B[k].depo&&!OLDB.includes(k)&&!bOff(k)&&(cag()?ageOf(k):(ERA_OF[k]||1))<=level()+1).sort((a,b)=>eraLock(a)-eraLock(b));
const MENU={koy:['coban','balikci','ciftci','toplayici','arici','demirci','davulcu','agac'],hayvan:['barinak','ahir','mandira','inek','manda','okuz','at','esek','koyun','keci','tavuk','hindi','kaz','ordek','tavsan'],savas:['kazici','hendek','citci','cit','kangal','kule','barikat','muhtar']};
const WALLS={hendek:'kazici',cit:'citci'},PEOPLE=['kazici','citci','coban','balikci','ciftci','toplayici','arici','demirci','davulcu'],ANIMALS={inek:0,koyun:1,tavuk:2,manda:3,okuz:4,at:5,esek:6,keci:7,hindi:8,kaz:9,ordek:10,tavsan:11},GUARDS=['korucu','avci','atli'];
const MAXN={}; // birimlerde sayı sınırı yok
// yapı hakkı: her yapıdan en çok kaç tane kurulabileceği görev ve çağla artar (ev: başta 5, her çağ +3, her iki görev +1)
const ONE={anit:1,uzay:1,sur:1,fuzyon:2,hazine:2,silahhane:2};
const qDone=()=>(S.done||[]).filter(x=>ORDER.includes(x)).length;
function bldCap(k){const L=level(),q=qDone();if(ONE[k])return ONE[k]+(k==='hazine'||k==='silahhane'?Math.floor(L/3):0);
 if(k==='ev')return 5+3*(L-1)+Math.floor(q/2);if(k==='mezra')return 1+Math.floor(L/2)+Math.floor(q/8);if(B[k]&&B[k].depo||k==='ambar'||k==='kiler'||k==='tasdepo')return 2+Math.floor(L/2)+Math.floor(q/6);
 if(k==='hisar'||k==='kulube'||k==='okcuyurdu'||k==='tavla'||k==='kusatma')return 1+Math.floor(L/2)+Math.floor(q/10);
 return 2+L+Math.floor(q/3);}
const nx=k=>S.x.filter(e=>e.k===k).length,people=()=>S.x.filter(e=>PEOPLE.includes(e.k)).length;
const PEN={buyuk:['inek','manda','okuz','at','esek'],kucuk:['koyun','keci'],kumes:['tavuk','hindi','kaz','ordek','tavsan']};
const penName={buyuk:tr('Büyükbaş'),kucuk:tr('Koyun-keçi'),kumes:tr('Kümes')},penNeed={buyuk:tr('hayvan barınağı'),kucuk:tr('hayvan barınağı'),kumes:tr('hayvan barınağı')};
const penOf=k=>Object.keys(PEN).find(p=>PEN[p].includes(k));
const penCount=p=>S.x.filter(e=>PEN[p].includes(e.k)).length;
const penCap=p=>Math.round(p==='buyuk'?3+8*sumF('buyukahir')+6*sumF('barinak')+4*sumF('ahir'):p==='kucuk'?4+10*sumF('agil')+8*sumF('barinak')+3*sumF('ahir'):6+10*sumF('kumes')+8*sumF('barinak')+4*sumF('ahir'));
function herd(winter,sell,pr){
 let f=0,a=0,w=0;const Y={inek:[2,0],manda:[3,0],koyun:[1,1],keci:[1,0],tavuk:[1,0],hindi:[1,1],kaz:[0,1],ordek:[1,0],tavsan:[0,1],esek:[0,0,2]};
 let eg=0;for(const e of S.x){const y=Y[e.k];if(y){const sy=SRT[e.k]&&SRT[e.k].oz.includes('sut')||e.k==='koyun';f+=y[0]*(sy?srVer(e,'sut'):1);a+=sy&&!srVer(e,'sut')?0:y[1];/* yavru verim vermez (js/suru.js) */w+=(y[2]||0)*(e.k==='esek'?srVer(e,'guc'):1);if(penOf(e.k)==='kumes')eg+=y[0];}}
 f=sr(f);if(winter&&!count('samanlik')&&!count('barinak')){f=Math.floor(f/2);eg=Math.floor(eg/2);a=Math.floor(a/2);}
 if(sell&&count('mandira'))a+=Math.min(Math.round(20*sumF('mandira')),nx('inek')+nx('manda')+nx('koyun')+nx('keci'));
 pr('sut',f-eg);pr('yumurta',eg);S.gold+=a;pr('odun',w);
}
const isRoad=k=>!!k&&k.startsWith('yol_');
const costOf=k=>VEH[k]?VEH[k].cost:isRoad(k)?ROAD[k.slice(4)].cost:k==='hall'?{}:B[k]?{wood:B[k].o,gold:B[k].a,...(B[k].t?{tas:B[k].t}:{})}:X[k][2];
const nameOf=k=>VEH[k]?VEH[k].n:isRoad(k)?ROAD[k.slice(4)].n:k==='hall'?hallName():B[k]?B[k].n:X[k][0];
const costText=k=>(Object.entries(costOf(k)).filter(([,v])=>v).map(([r,v])=>v+' '+RES[r]).join(', ')||tr('Ücretsiz'))+(isRoad(k)?tr(' / adım'):'');
function why(k){
 if(B[k]&&bOff(k))return k==='liman'?tr('Yalnız Kıyı ve takımada haritasında'):tr('Mağaradan Yıldızlara modunda');
 if(cag()){const a=ageOf(k);if(a>level())return'🔒 '+ERAS[a-1][0]+'nda';}
 else if(ERA_OF[k]>level())return'🔒 '+ERAS[ERA_OF[k]-1][0]+'nde';
 if(B[k]&&B[k].rs&&!rsHas(B[k].rs))return tr('🔬 {0} araştırması',RS[B[k].rs][0]);
 {const g=rsGate(k);if(g)return tr('🔬 {0} araştırması',RS[g][0]);}
 if(battle)return tr('Savaş bitince');if(S.over)return tr('Oyun bitti');if(S.dec!==null)return tr('Önce karar ver');
 for(const [r,v] of Object.entries(costOf(k)))if(S[r]<v)return tr('{0} yetmiyor',RES[r][0].toUpperCase()+RES[r].slice(1));
 if(B[k]){const n=count(k)+(S.cons||[]).filter(c=>c.k===k).length,c=bldCap(k);if(n>=c)return tr('Yapı hakkı dolu ({0}/{1}): görev tamamla ya da çağ atla',n,c);}
 if(B[k]||isRoad(k)||VEH[k])return'';
 if(PEOPLE.includes(k)&&S.pop>=cap())return tr('Önce ev kur: yer yok');
 if(GUARDS.includes(k)){if(S.guards>=guardCap())return count('kulube')?tr('Kulübeler dolu'):tr('Önce kışla kur');
  if(S.pop-S.guards-people()<1)return tr('Bekçi olacak boşta köylü yok');}
 if(WALLS[k]&&!nx(WALLS[k]))return tr('Önce {0} koy',X[WALLS[k]][0].toLocaleLowerCase('tr-TR'));
 if(penOf(k)){const q=penOf(k);if(penCount(q)>=penCap(q))return tr('Yer yok: {0} kur',penNeed[q]);}
 if(MAXN[k]&&nx(k)>=MAXN[k])return tr('En çok {0} tane',MAXN[k]);
 return'';
} // ev sırası → içinde uyuyan sayısı
// ---- gece nöbeti: bekçiler iki vardiya; nöbetteki yarısı meşaleyle köyün çevresinde dolaşır, öbürleri ordu evinde uyur (vardiya her gün değişir) ----
let WATCH=new Map();
const isGuard=r=>r==='korucu'||r==='avci'||r==='atli';
const nightWatch=()=>S.guards>0?Math.ceil(S.guards/2):0;
const nightNow=()=>darkness()>.3||phase()==='uyku';
function patrolPt(k,n,bx,t){const cx=(bx.x1+bx.x2)/2,cy_=(bx.y1+bx.y2)/2,rx=(bx.x2-bx.x1)/2+70,ry=(bx.y2-bx.y1)/2+60,a=(t||time)*.07+k*Math.PI*2/Math.max(1,n);return{x:cx+Math.cos(a)*rx,y:cy_+Math.sin(a)*ry};}
// komşu köyün nöbetçileri (görüntü): köyün çevresinde dönen meşaleli bekçiler
function rivalPatrol(i){const r=RPOS[i],v=S.rv[i];if(!r||!v||!nightNow()||battle)return[];const n=Math.min(4,Math.max(1,Math.ceil(v.guards/4)));
 return Array.from({length:n},(_,k)=>{const a=time*.08+k*Math.PI*2/n+i;return{x:r.x+Math.cos(a)*250,y:r.y+Math.sin(a)*170,d:-Math.sin(a)>0?1:-1,k};});}
// tarla, bostan gibi açık iş yerlerinin içine girilir
const acikIs=q=>S.b.some((k,i)=>OPEN_B.includes(k)&&S.p[i]&&Math.abs(slot(i).x-q.x)<80&&Math.abs(slot(i).y-q.y)<60);
// aynı noktaya iki kişi gönderilmez: yer doluysa yanındaki ilk boş noktaya durur, gideceği yer değişene dek orada kalır
const YSH=[[0,0],...[...Array(8)].map((_,i)=>[Math.cos(i*.785)*16,Math.sin(i*.785)*16]),...[...Array(12)].map((_,i)=>[Math.cos(i*.524)*31,Math.sin(i*.524)*31])];
function yerAyir(M,w,q){const bos=(x,y)=>{const a=Math.floor(x/13),b=Math.floor(y/13);for(let i=-1;i<2;i++)for(let k=-1;k<2;k++){const L=M.get((a+i)*9973+b+k);if(L)for(const p of L)if(Math.hypot(p[0]-x,p[1]-y)<12)return false;}return true;},al=(x,y)=>{const k=Math.floor(x/13)*9973+Math.floor(y/13),L=M.get(k);L?L.push([x,y]):M.set(k,[[x,y]]);};
 const e=w.ys;if(e&&Math.hypot(e[0]-q.x,e[1]-q.y)<1.5&&(e[2]||e[3])&&bos(q.x+e[2],q.y+e[3])){al(q.x+e[2],q.y+e[3]);return{...q,x:q.x+e[2],y:q.y+e[3]};}
 const ac=q.work&&typeof acikIs!=='undefined'&&acikIs(q);for(const[dx,dy]of YSH){const x=q.x+dx,y=q.y+dy;if(!bos(x,y)||(dx||dy)&&!ac&&!(typeof yerBos!=='undefined'?yerBos(x,y):dry(x,y)))continue;al(x,y);w.ys=[q.x,q.y,dx,dy];return dx||dy?{...q,x,y}:q;}al(q.x,q.y);return q;}
const hzKisi=v=>.86+g3Kar((v|0)*13+5)%100*.0028;/* kişinin kendi yürüyüş temposu */
function updateFolk(dt){
 updateRides(dt);
 const jobs=jobsList(),bx=villageBox(),old=new Map(walkers.map(w=>[w.id,w]));
 // oyun zamanı akıyorsa ihtiyaçlar değişir; gün dilimine göre işe, yemeğe, eve
 {const gs=jobs.filter(j=>j.at&&isGuard(j.r)&&!(j.at.yr>S.day)).map(j=>j.id),on=gs.filter((_,k)=>k%2===S.day%2);if(gs.length&&!on.length)on.push(gs[0]);WATCH=new Map(on.map((id,k)=>[id,k]));}
 const flow=!!(S&&S.spd&&!modalUp&&!open&&!S.over&&S.dec===null&&S.diff!==null&&!edit&&!drag&&!document.hidden),gdt=flow?dt*spdX()*nightMul():0,PH=phase(),HM=homeMap(),E=eatSpots(),A=new Map((S.asg||[]).map((a,i)=>[a.id,[a,i]])),sl=new Map();
 const DN_=dondVarMi(),YS_=new Map();walkers=jobs.map((j,i)=>{
  let w=old.get(j.id);
  if(!w){const q=j.at&&j.at.sp?{x:j.at.sp[0],y:j.at.sp[1]}:j.r==='istek'?{x:j.at.x-150,y:j.at.y+110}:j.at||(S.b.length?slot(i%S.b.length):VIEW);if(j.at&&j.at.sp)delete j.at.sp;w={id:j.id,x:q.x,y:q.y+(j.at?0:55),p:j.at?j.n*3.7%30:rand(0,30),f:j.at?0:(j.v!==undefined?j.v%2:i%2),side:1};}
  if(typeof yldTik!=='undefined'&&yldTik(w,j,dt,gdt*NS))return w;/* oyuncunun yoldaşı: js/yoldas.js */if(typeof snlTik!=='undefined'&&snlTik(w,j,dt))return w;/* düğün ve sofra: js/senlik.js */if(typeof dgsDur!=='undefined'&&dgsDur(w,j))return w;/* oyuncuyla takas ediyor: js/degis.js */
  let q=plan(w,j,bx);const made=MAKES[j.r];
  // gece: nöbetteki bekçi devriyede, nöbet dışındaki ordu evinde uyur
  let gSleep=false;w.watch=false;if(j.at&&j.at.yr>S.day&&!battle&&typeof yaraYeri!=='undefined'){q=yaraYeri(j.at);gSleep=nightNow();}else if(j.at&&isGuard(j.r)&&!battle&&nightNow()){const wi=WATCH.get(j.id);if(wi!==undefined){q={...patrolPt(wi,WATCH.size,bx),work:false};w.watch=true;}
   else{const kb=S.b.indexOf('kulube'),kq=kb>=0?slot(kb):{x:S.hall[0],y:S.hall[1]};q={x:kq.x+((j.n%5)-2)*16,y:kq.y+44,work:false};gSleep=true;}}
  // köylünün günü: sabah işe, öğlen işinin başında yemek, akşam yemek yerine, sonra eve, gece uyku
  const av=j.v!==undefined?A.get(j.v):null,a=av&&needOf(av[0]),hi=av?(HM.get(j.v)??-1):-1;let eatR=0,atHome=false;
  if(a&&!battle){const hs=hi>=0?slot(hi):{x:S.hall[0]+((j.v%5)-2)*34,y:S.hall[1]+70},door={x:hs.x+((j.v%3)-1)*7,y:hs.y+42};w.kap={x:hs.x,y:hs.y+6};
   if(a.hs&&PH!=='uyku'){const kl=PH==='is'?S.b.indexOf('saglik'):-1,ks=kl>=0?slot(kl):null;q=ks?{x:ks.x-6+(j.v%4)*15,y:ks.y+78,work:false}:{x:door.x,y:door.y,work:false};atHome=!ks;eatR=S.food>0?6:0;}/* hasta: gündüz sağlık ocağında, yoksa evinde yatar */
   else if(PH==='is'&&S.dev&&typeof protestoYeri!=='undefined'&&protestoYeri(a,j.v)){q=protestoYeri(a,j.v);w.haul=false;}
   else if(PH==='ogle'){q={x:q.x,y:q.y,work:false,carry:null};eatR=S.food>0?14:0;}
   else if(PH==='aksam'||PH==='uyku'||PH==='sabah'&&w.sleep){
    const ate=a.ate===S.day;
    if(PH==='aksam'&&!ate){let e=null,bd=1e9;for(const o of E){const d_=Math.hypot(o.x-w.x,o.y-w.y)+(zone(o.x,o.y+48)!==zone(w.x,w.y)?2500:0);if(d_<bd){bd=d_;e=o;}}
     q=e?{x:e.x+((j.v%5)-2)*18,y:e.y+48+(j.v%2)*10,work:false}:{x:door.x,y:door.y,work:false};eatR=S.food>0?(e?EATS[e.k][0]:16):0;}
    else{q={x:door.x,y:door.y,work:false};atHome=PH!=='aksam';/* yemekten sonra köyün bir bölümü yatana kadar ateş başında oturur */if(PH==='aksam'&&hour()<20.4&&j.v%5<3){const e=E.find(o=>o.k==='ates'&&Math.hypot(o.x-w.x,o.y-w.y)<900&&zone(o.x,o.y+48)===zone(w.x,w.y));if(e){const h_=(j.v*37%11)/10*Math.PI*1.3-.45;q={x:e.x+Math.cos(h_)*(54+j.v%3*7),y:e.y+Math.sin(h_)*(44+j.v%3*6)+6,work:false};}}}}}
  // eve ya da yemeğe giden yol suyla kesikse (köprü yok) olduğu yerde yer ve uyur; ev uykusu kadar dinlendirmez
  let camp=false;if(a&&!battle&&PH!=='is'&&PH!=='ogle'&&zone(w.x,w.y)!==zone(q.x,q.y)&&!waterRoute({x:w.x,y:w.y},q)){q={x:w.x,y:w.y,work:false};camp=true;if(eatR)eatR=10;}
  if(a)w.haul=w.haul&&PH==='is';
  if(w.haul){const dp=depotFor(made,w.x,w.y);if(dp)q={x:dp.x+(Math.floor(w.p*3)%3-1)*22,y:dp.y+46,work:false,carry:made};else w.haul=false;}
  if(!battle&&typeof musTik==='function'){const m_=yasamKor(()=>musTik(w,j,a,PH,dt)||kahTik(w,j,a,PH,dt)||suTik(w,j,a,PH,dt),null);if(m_)q=m_;}
  if(DN_&&!battle&&!w.watch){if(Math.abs(q.x-w.x)+Math.abs(q.y-w.y)>.01)q=dondHedef(q);if(w.kap){const k_=dondHedef(w.kap);if(k_!==w.kap)w.kap=k_;}}
  if(typeof yerGit!=='undefined'){if(!yerBos(q.x,q.y)&&!(q.work&&acikIs(q))){const n_=j.v!==undefined?+(j.n??j.v)||0:0,b=yerBul(q.x+(n_%5-2)*14,q.y,0);q={...q,x:b.x,y:b.y};}}else q=doorOf(q,j.v!==undefined?j.n:0);q=dryNear(q);if(!battle&&!atHome&&!gSleep&&!camp)q=yerAyir(YS_,w,q);let T=waterRoute(w,q)||w;if(T!==w&&!w.xg)T=typeof yerGit!=='undefined'?yerGit(w,T):detour(w,T);
  // hedef kalabalıksa (yemek yeri, ambar önü) yanına yerleşir: yerinde sayarak yürümez
  if(w.yt){if(Math.hypot(q.x-w.yt.x,q.y-w.yt.y)<16&&Math.hypot(q.x-w.x,q.y-w.y)<75){q={...q,x:w.x,y:w.y};T=w;}else w.yt=null;}
  else{const d_=Math.hypot(q.x-w.x,q.y-w.y);w.tk=d_>3&&d_<60&&(w.sd??1e9)-d_<18*dt?(w.tk||0)+dt:0;w.sd=d_;if(w.tk>.6){w.yt={x:q.x,y:q.y};w.tk=0;}}
  const dx=q.x-w.x,dy=q.y-w.y,d=Math.hypot(dx,dy),dT=Math.hypot(T.x-w.x,T.y-w.y),v=(dT>160?88:58)*speedOn(w.x,w.y)*hzYol(hzEgim(w.x,w.y,T.x,T.y))*dt*(a?genHz(a)*hzKisi(j.v):1)*(a&&spdX()>1?Math.min(3,spdX()):1)*Math.min(3,nightMul());
  /* herkes kendi şeridinde yürür: uzaktaki hedefe giderken yolun biraz yanından */if(a&&!battle&&T!==w&&dT>90){const k=(g3Kar(j.v*7+3)%100/50-1)*26*Math.min(1,(dT-90)/120),X=T.x-(T.y-w.y)/dT*k,Y=T.y+(T.x-w.x)/dT*k;if(!w.xg&&dry(X,Y)&&!onMount(X,Y)&&(typeof yerBos==='undefined'||yerBos(X,Y)&&[.12,.25,.4,.6,.8].every(q=>yerBos(w.x+(X-w.x)*q,w.y+(Y-w.y)*q))))T={x:X,y:Y};/* yan şeritte duvar varsa düz yoldan gider */}
  w.j=j;w.carry=q.carry;w.move=dT>3;
  const ox_=w.x,oy_=w.y;if(typeof yerAdim==='undefined'||q.work&&d<110&&acikIs(q))stepDry(w,T.x,T.y,v);else yerAdim(w,T.x,T.y,v,dt);
  // yürüme yönü: gidilen yöne dönük (3B'de yan yan kaymasın), yön yumuşakça döner
  {const mx=w.x-ox_,my=w.y-oy_;if(mx*mx+my*my>.0004){const t=Math.atan2(mx,my);if(w.hd===undefined)w.hd=t;else{let df=t-w.hd;df=Math.atan2(Math.sin(df),Math.cos(df));w.hd=Math.atan2(Math.sin(w.hd+df*Math.min(1,dt*10)),Math.cos(w.hd+df*Math.min(1,dt*10)));}}}
  w.work=!!q.work&&d<6;
  if(a){const here=d<10;w.sleep=atHome&&here&&PH!=='sabah'&&!camp;w.camp=camp&&PH==='uyku';if(w.sleep&&hi>=0)sl.set(hi,(sl.get(hi)||0)+1);
   if(gdt){const gn=gdt*NS;if(w.sleep||w.camp){a.enr=Math.min(100,a.enr+gn*(hi>=0&&!w.camp?8:4));a.tok=Math.max(0,a.tok-gn*.8);}
    else{a.enr=Math.max(0,a.enr-gn*(w.work?3.2:2.2)*genEn(a));a.tok=Math.max(0,a.tok-gn*2.2);
     if(eatR&&here){a.tok=Math.min(100,a.tok+gn*eatR);if(PH==='aksam'&&a.tok>=92)a.ate=S.day;}}}
   if(PH==='is')a.ate=0;}
  else w.sleep=gSleep&&d<12;
  if(w.haul&&d<=v+2){w.haul=false;w.busy=0;puffs.push({x:w.x,y:w.y-50,t:1.4,s:'+1 '+(PROD[made]?PROD[made][0]:MGN[made])});}
  else if(made&&w.work&&!w.haul){w.busy=(w.busy||0)+dt;if(w.busy>7+w.p%5&&depotFor(made,w.x,w.y))w.haul=true;}
  if(w.work&&q.build){q.build.q=Math.min(1,q.build.q+dt/7);if(q.build.q>=1){say(tr('{0} hazır',X[q.build.k][0]));save();}}
  if(Math.abs(dx)>2)w.side=dx>0?1:-1;if(w.work&&j.r==='balik')w.side=j.n%2?-1:1;return w;});
 SLEEP=sl;crowd(walkers,dt);
}
function drawWorker(w){
 const j=w.j,r=j.r,t=time*6+w.p,x=w.x,y=w.y-16-(r==='atli'?16:0),sw=Math.sin(t),d=w.side;
 if(r==='atli'){g.save();g.translate(x,w.y+6);g.scale(1.4,1.4);animal(0,0,5,d||1);g.restore();}
 const hat=r==='muhtar'?'#1f1f1f':r==='arici'?'#e8e0d0':r==='korucu'||r==='avci'?'#5a4a2c':w.f?(r==='firin'?'#e8e0d0':'#c8483a'):r==='tarla'||r==='bostan'?'#c9a84e':'#3f3428';
 if(r==='muhtar')leader(x,y,1.45,w.move?time*9+w.p:0,S.look);else person(x,y,ROLES[r][2],hat,1.1,w.move?time*9+w.p:0,w.f&&r!=='korucu',folkStyle(r,w.f,w.id));
 if(w.watch)line(x+10*(d||1),y+8,x+12*(d||1),y-14,2.5,'#5d4127');
 if(r==='avci'||r==='av'){g.strokeStyle='#8a6b40';g.lineWidth=3;g.beginPath();g.arc(x+9*d,y,14,d>0?-1.2:1.9,d>0?1.2:4.4);g.stroke();line(x-8*d,y-14,x-13*d,y+2,6,'#6f4a28');}
 if(r==='coban'){line(x+11*d,y+18,x+14*d,y-20,3,'#7a5530');animal(x-30*d+Math.sin(t*.3)*4,w.y+6,1,d);}
 if(r==='rencber'){const a=Math.max(0,sw);line(x+8*d,y-2,x+24*d,y+14-a*24,3,'#7a5530');line(x+24*d,y+14-a*24,x+28*d,y+18-a*24,5,'#aeb5bb');}
 if(r==='baltaci'){const a=Math.abs(Math.sin(t*.8));oval(x+27*d,y+17,9,6,'#5d3d20');oval(x+27*d,y+15,8,4,'#d3a86e');line(x+8*d,y-4,x+(20+a*6)*d,y-26+a*34,3,'#7a5530');poly([[x+(18+a*6)*d,y-30+a*34],[x+(29+a*6)*d,y-25+a*34],[x+(21+a*6)*d,y-19+a*34]],'#b9c0c6');}
 if(r==='arici'){for(const h of [22,40]){rect(x+h-9,y+2,18,17,'#d9a441',5);line(x+h-8,y+8,x+h+8,y+8,2,'#8a6322');line(x+h-8,y+13,x+h+8,y+13,2,'#8a6322');}for(let k=0;k<5;k++){const a=time*3+k*1.3+w.p;oval(x+30+Math.cos(a)*(14+k*3),y-6+Math.sin(a*1.7)*10,1.8,1.5,'#ffe14a');}}
 if(r==='demirci'){rect(x+14*d-9,y+8,18,6,'#4b5056',2);rect(x+14*d-4,y+13,8,7,'#3b3f44');const a=Math.abs(Math.sin(t));line(x+7*d,y-3,x+(14)*d,y-18+a*24,3,'#7a5530');rect(x+14*d-6,y-22+a*24,12,7,'#9aa3aa',2);if(a>.93)for(let k=0;k<5;k++)oval(x+14*d+Math.cos(k*1.4)*11,y+6-Math.abs(Math.sin(k*1.4))*9,1.6,1.6,'#ffcf4a');}
 if(B[r]&&B[r].near){const a=Math.abs(Math.sin(t*.9));line(x+6*d,y-4,x+(20-a*6)*d,y-24+a*30,3,'#7a5530');poly([[x+(14-a*6)*d,y-28+a*30],[x+(28-a*6)*d,y-22+a*30],[x+(17-a*6)*d,y-18+a*30]],'#9aa3aa');if(a>.9)for(let k=0;k<4;k++)oval(x+(26+k*3)*d,y+4-k*4,1.8,1.8,r==='cevherocak'?'#7de8ff':'#d8d2c0');}
 if(r==='kazici'){const a=Math.abs(Math.sin(t*.7));line(x+6*d,y-4,x+(20-a*4)*d,y+4+a*14,3,'#7a5530');poly([[x+(17-a*4)*d,y+4+a*14],[x+(27-a*4)*d,y+6+a*14],[x+(21-a*4)*d,y+17+a*14]],'#aeb5bb');if(a<.3)for(let k=0;k<4;k++)oval(x-(6+k*6)*d,y-6+k*7,2.6,2.2,'#6b4a2a');}
 if(r==='citci'){const a=Math.abs(Math.sin(t));line(x+12*d,y+18,x+12*d,y-6,5,'#5d4127');line(x+7*d,y-4,x+13*d,y-20+a*12,3,'#7a5530');rect(x+13*d-7,y-25+a*12,14,8,'#6f767c',2);}
 if(r==='mandira'){rect(x+14*d-8,y,16,20,'#9a6a3a',3);line(x+14*d-8,y+6,x+14*d+8,y+6,2,'#4a2f17');line(x+14*d,y-14+sw*6,x+14*d,y+2,3,'#7a5530');line(x+7*d,y-4,x+14*d,y-9+sw*6,4,ROLES[r][2]);}
 if(r==='istek'){const by=y-48+Math.sin(time*4)*3;oval(x,by,11,11,'#fff6dc');poly([[x-4,by+9],[x+4,by+9],[x,by+16]],'#fff6dc');text('!',x,by+6,17,'#d04a12');}
 if(r==='davulcu'){oval(x+2,y+2,12,10,'#c0392b');oval(x+2,y+2,8,7,'#f1e2c0');line(x-12,y-8,x-2,y+sw*5,2.5,'#7a5530');line(x+16,y-8,x+6,y-sw*5,2.5,'#7a5530');const q=(time*.8+w.p)%1;text('♪',x+20+q*14,y-18-q*26,15,'#ffe9a8');}
 if(r==='korucu'){line(x+9*d,y+8,x+17*d,y-22,3.5,'#3b2a18');line(x+15*d,y-14,x+18*d,y-27,2,'#8c8f94');}
 if(w.carry&&!['odun','su','cuval','kova'].includes(w.carry)){const X1_=x+13*d;poly([[X1_-10,y+4],[X1_+10,y+4],[X1_+7,y+17],[X1_-7,y+17]],'#8a5a2e');line(X1_-10,y+4,X1_+10,y+4,2,'#4a2f17');
  if(w.carry==='balik'){fish(X1_,y+1,.25);fish(X1_+3,y-3,-.2);}else{const c={et:['#b8543a','#d9776a'],tas:['#b4b6ae','#8a8c84'],maden:['#6f5a4a','#c8742a'],bakir:['#c8742a','#9a5a2a'],komur:['#1f1f22','#3a3a3e'],altin:['#ffd23f','#e8b020'],cevher:['#3fd0e8','#e84aa8'],sebze:['#5aa33a','#e08a27'],meyve:['#d6362a','#e8952f'],sut:['#f4f4ee','#dfe6ea'],bugday:['#e2bd4a','#f1d36a'],un:['#f1ead8','#ddd3bc'],ekmek:['#c98a3d','#e6b566'],bal:['#d9a441','#c9851a'],yumurta:['#fff','#f3e3c8']}[w.carry]||['#ccc','#aaa'];for(let k=0;k<5;k++)oval(X1_-7+k*3.5,y+2-(k%2)*4,3.6,3.6,c[k%2]);}}
 if(w.carry==='odun'){for(let k=0;k<3;k++){line(x-17,y-6-k*6,x+4,y-10-k*6,5,'#6b4626');oval(x-17,y-6-k*6,2.5,2.5,'#d3a86e');}}
 if(w.carry==='su'){line(x-17,y-4,x+17,y-4,3,'#6f5030');for(const s of [-17,17]){line(x+s,y-4,x+s,y+4,1,'#ddd');rect(x+s-5,y+4,10,9,'#8a6b40',2);oval(x+s,y+5,4,1.6,'#6fc3e0');}}
 if(w.carry==='cuval'){oval(x-9*d,y-10,10,12,'#d9c39a');line(x-13*d,y-20,x-5*d,y-20,3,'#8a6b40');}
 if(w.carry==='kova'){rect(x+9*d-5,y+6,10,10,'#9aa3aa',2);oval(x+9*d,y+7,4,1.6,'#e9dfb8');}
 if(!w.work){if(r==='oduncu'||r==='topla'){if(!w.carry)line(x+9*d,y+6,x+16*d,y-14,3,'#7a5530');}return;}
 if(r==='tarla'){const a=Math.max(0,sw);line(x+8*d,y-2,x+24*d,y+14-a*24,3,'#7a5530');line(x+24*d,y+14-a*24,x+28*d,y+18-a*24,5,'#aeb5bb');if(sw<-.8)for(let k=0;k<3;k++)oval(x+26*d+k*5,y+17-k*2,2,2,'#6b4a2a');}
 if(r==='bostan'){rect(x+10*d-6,y-3,12,11,'#5f7f95',3);line(x+14*d,y,x+24*d,y+3,2.5,'#5f7f95');for(let k=0;k<4;k++){const q=(time*2.2+k/4+w.p)%1;oval(x+(24+q*8)*d+Math.sin(k*3)*3,y+4+q*18,1.6,2.2,'#9fdcf2');}}
 if(r==='meyve'){line(x+7*d,y-8,x+13*d,y-25-sw*4,4,ROLES[r][2]);oval(x+13*d,y-27-sw*4,4,4,'#d6362a');poly([[x-22*d,y+8],[x-8*d,y+8],[x-11*d,y+17],[x-19*d,y+17]],'#8a5a2e');oval(x-15*d,y+7,6,3,'#d6362a');}
 if(r==='ahir'){for(let k=0;k<5;k++){const q=(time*1.6+k/5+w.p)%1;oval(x+(12+q*18)*d,y+4+q*14-Math.sin(q*3)*9,1.5,1.5,'#f1d36a');}}
 if(r==='pazar'){line(x+8,y-7,x+17,y-17-sw*6,4,ROLES[r][2]);oval(x+17,y-19-sw*6,2.6,2.6,'#dca97e');if((time+w.p)%7<2.5){rect(x+12,y-52,44,20,'#fff',8);text(tr('Taze!'),x+34,y-37,13,'#2a1c12');}}
 if(r==='oduncu'||r==='topla'){const a=Math.abs(Math.sin(t*.8));oval(x+27*d,y+17,9,6,'#5d3d20');oval(x+27*d,y+15,8,4,'#d3a86e');line(x+8*d,y-4,x+(20+a*6)*d,y-26+a*34,3,'#7a5530');poly([[x+(18+a*6)*d,y-30+a*34],[x+(29+a*6)*d,y-25+a*34],[x+(21+a*6)*d,y-19+a*34]],'#b9c0c6');if(a>.92)for(let k=0;k<4;k++)oval(x+(30+k*4)*d,y+10-(k%2)*7,2,1.5,'#e8c891');}
 if(r==='firin'){oval(x+13*d+sw*4,y+6,8,4,'#f0dcae');line(x+7*d,y-4,x+13*d+sw*4,y+5,4,ROLES[r][2]);}
 if(r==='degirmen'){oval(x+18*d,y+10,10,12,'#d9c39a');line(x+13*d,y-1,x+23*d,y-1,3,'#8a6b40');line(x+8*d,y-4,x+17*d,y+1+sw*3,4,ROLES[r][2]);}
 if(r==='ekmek'){line(x+6*d,y,x+30*d+sw*5*d,y-4,3,'#7a5530');oval(x+33*d+sw*5*d,y-5,8,5,'#c98a3d');oval(x+31*d+sw*5*d,y-6,4,2,'#e6b566');}
 if(r==='balik'){const c=(time*.33+w.p)%1,hit=c>.78,a=(c-.78)/.22,tx=x+34*d,ty=y-22-(hit?8:0),bx=x+46*d,by=w.y+34+Math.sin(time*3+w.p)*2;line(x+8*d,y,tx,ty,3,'#8a6b40');
  if(hit){const fx=bx+(x-bx)*a,fy=by+(y-by)*a-Math.sin(a*Math.PI)*24;line(tx,ty,fx,fy,1,'#eee');fish(fx,fy,-1.2*d);}else{line(tx,ty,bx,by,1,'#eee');oval(bx,by,3,3,'#e8462f');oval(bx,by+2,8,2.5,'#dff6fa77');}
  rect(x-22*d-7,y+8,14,11,'#8a6b40',2);fish(x-22*d,y+7,.3);}
 if(r==='su'){line(x+8,y-4,x+18,y-6+sw*4,3,'#ddd');rect(x+14,y+2+sw*4,10,9,'#8a6b40',2);}
}
function folkList(list){
 const bx=villageBox();
 list.push([WELL.y,()=>{const{x,y}=WELL;oval(x+6,y+8,26,10,'#0004');oval(x,y,21,11,'#8b8d86');oval(x,y-3,21,11,'#adafa6');oval(x,y-3,14,7,'#1f4a5c');for(const s of [-19,19])line(x+s,y-3,x+s,y-38,4,'#5d4127');poly([[x-28,y-36],[x,y-54],[x+28,y-36]],'#8d3a2a');line(x,y-36,x,y-8,1,'#ddd');}]);
 list.push([OVEN.y,()=>{const{x,y}=OVEN;oval(x+6,y+10,28,11,'#0004');rect(x-22,y-6,44,16,'#9a6a4a',5);oval(x,y-7,21,16,'#b98560');oval(x,y-2,9,8,'#2a1a10');oval(x,y,6+Math.sin(time*11),4+Math.sin(time*14),'#ff9a30');oval(x,y+1,3,2,'#ffe27a');for(let k=0;k<3;k++){const q=(time*.4+k/3)%1;oval(x+q*14,y-24-q*34,4+q*7,4+q*6,'rgba(225,225,220,'+.4*(1-q)+')');}}]);
 const jobs=walkers.map(w=>w.j);
 for(const j of jobs)if(j&&j.r==='topla'){const f=treeSpot(j.n,bx);list.push([f.y-12,()=>oak(f.x-(f.x<HOME.x?14:-14),f.y-12,.75)]);}
 for(const w of walkers){const s=w.j.i!==undefined?slot(w.j.i):null;
  if(w.sleep)continue;
  list.push([s&&!w.move?Math.max(w.y,s.y+21):s&&Math.abs(w.x-s.x)<75&&Math.abs(w.y-s.y)<55?Math.max(w.y,s.y+21):w.y,()=>drawWorker(w)]);}
}
// 1960'lardan sonra yol kenarına elektrik direkleri, teknoloji çağında güneşli sokak lambaları
function eraProps(list){
 const lv=L5();if(lv<3)return;let n=0;
 for(const r of S.roads){const L=roadLen(r);if(L<120)continue;const nx0=-(r.b[1]-r.a[1])/L,ny0=(r.b[0]-r.a[0])/L,off=ROAD[r.t].w/2+14;let prev=null;
  for(let d=70;d<L&&n<40;d+=390,n++){const x=r.a[0]+(r.b[0]-r.a[0])*d/L-nx0*off,y=r.a[1]+(r.b[1]-r.a[1])*d/L-ny0*off,q=prev;prev={x,y};
   list.push([y,()=>{oval(x+4,y+2,9,3,'#0004');if(lv<5){line(x,y,x,y-78,4,'#5d4127');line(x-12,y-72,x+12,y-72,3,'#5d4127');for(const k of[-10,10])oval(x+k,y-75,2.5,3,'#bfe6e0');if(q){g.strokeStyle='#2228';g.lineWidth=1;g.beginPath();g.moveTo(q.x+10,q.y-74);g.quadraticCurveTo((q.x+x)/2,(q.y+y)/2-52,x+10,y-74);g.stroke();}}
    else{line(x,y,x,y-74,4,'#7d858c');rect(x-4,y-82,20,8,'#33373c',3);oval(x+10,y-73,5,3,'#fff3b0');poly([[x-16,y-84],[x-2,y-92],[x+10,y-88],[x-4,y-80]],'#223a63');}}]);}}
}
// köyde dolaşan tavuklar, kedi, koşuşan çocuklar
function villageLife(list){kidDraw2d(list);graveDraw2d(list);
 const houses=S.b.map((k,i)=>k==='ev'?slot(i):null).filter(Boolean).slice(0,14);
 houses.forEach((h,i)=>{const t=time*.5+i*2.3,x=h.x+Math.sin(t*.7)*34,y=h.y+52+Math.sin(t*1.3)*9,d=Math.cos(t*.7)>0?1:-1;
  if(i%3===0)list.push([y,()=>{for(let k=0;k<3;k++){const px=x+k*13-13,py=y+Math.sin(time*6+k*2+i)*1.5+(k%2)*6;oval(px,py,5,4,k?'#fff':'#c9742f');oval(px+4*d,py-4,2.6,2.6,k?'#fff':'#c9742f');oval(px+4*d,py-6,1.5,1.5,'#d6362a');line(px,py+3,px,py+7,1,'#c9902f');}}]);
  else if(i%3===1)return;
  else list.push([y,()=>{oval(x,y+5,9,3,'#0003');oval(x,y,8,5,'#6d6a66');oval(x+7*d,y-4,4.5,4.5,'#6d6a66');poly([[x+7*d-4,y-7],[x+7*d-2,y-12],[x+7*d,y-8]],'#4a4845');poly([[x+7*d,y-8],[x+7*d+2,y-12],[x+7*d+4,y-7]],'#4a4845');line(x-7*d,y-1,x-13*d,y-8+Math.sin(time*3)*2,2.5,'#6d6a66');}]);});
}
// köylü etiketleri: üst üste binen etiket çizilmez (seçili köylününki önce yazılır)
function labelPlan(pt,sz,dolu){const L=walkers.filter(w=>!w.sleep&&w.j.r!=='muhtar'&&w.j.r!=='istek').map(w=>{const t=(w.j.v!==undefined&&cam.z>=1?vName(w.j.v)+' · ':'')+ROLES[w.j.r][0],p=pt(w),on=w.j.v!==undefined&&w.j.v===gorev;return{t,p,on,r:w.j.r,wd:tk(t).length*sz*.56};}).filter(o=>o.p).sort((a,b)=>b.on-a.on);
 const box=dolu||[],out=[];for(const o of L){if(!o.on&&out.some(q=>q.r===o.r&&Math.abs(q.p.x-o.p.x)<150&&Math.abs(q.p.y-o.p.y)<70))continue;/* aynı işi yapan yan yana kişilerden biri yazılır */let y=o.p.y,ok=false;for(const dy of[0,-sz*1.25,sz*1.25]){const r=[o.p.x-o.wd/2,y+dy-sz,o.wd,sz*1.2];if(!box.some(b=>r[0]<b[0]+b[2]&&b[0]<r[0]+r[2]&&r[1]<b[1]+b[3]&&b[1]<r[1]+r[3])){box.push(r);out.push({...o,y:y+dy});ok=true;break;}}}return out;}
// gece: evlerin pencereleri yanar, uyuyanların evinin üstünde 💤 (2B ve 3B için aynı; pt dünya noktasını ekrana çevirir)
function nightLights(pt){const n=darkness();if(n<=.2)return;g.globalAlpha=Math.min(1,n*1.3);
 const torch=(x,y,c)=>{c=c||1;const f=1+Math.sin(time*13+x)*.12;if(!gfxLow){g.fillStyle='rgba(255,170,60,.22)';g.beginPath();g.arc(x,y,46*c*f,0,7);g.fill();}oval(x,y,5*c*f,8*c*f,'#ff9a30');oval(x,y+1*c,2.5*c,4*c,'#ffe27a');};
 for(const w of walkers)if(w.watch)pt({x:w.x+12,y:w.y-30,h:44,dz:0},torch);
 RPOS.forEach((r,i)=>{for(const p of rivalPatrol(i))pt({x:p.x+12,y:p.y-30,h:44,dz:0},torch);});
 S.b.forEach((k,i)=>{if(!['ev','mezra','muhtarlik','asevi','lokanta','kahve','saglik','cami'].includes(k))return;const s_=slot(i),z=SLEEP.get(i)||0;
  pt({x:s_.x,y:s_.y},(x,y,c)=>{c=c||1;if(!R3.active()&&(k!=='ev'||z<4||(time*.3+i)%6<4)){/* 3B'de pencere kendi ışığını verir */g.fillStyle='rgba(255,205,110,.35)';g.beginPath();g.ellipse(x,y-6*c,30*c,10*c,0,0,7);g.fill();rect(x-22*c,y-14*c,9*c,8*c,'#ffd77a',2);rect(x+13*c,y-14*c,9*c,8*c,'#ffd77a',2);}
   if(z&&cam.z>.3)text('💤'+(z>1?' '+z:''),x+30,y-66+Math.sin(time*2+i)*4,15,'#e8f0ff');});});
 g.globalAlpha=1;}
function folkLabels(){if(cam.z<.8||battle)return;for(const o of labelPlan(w=>({x:w.x,y:w.y-56}),13))text(o.t,o.p.x,o.y,13,o.on?'#ffd23f':'#fff3c8');}
function draw(){
 if(!terrain)buildTerrain();
 const z=cam.z;
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#24361c';g.fillRect(0,0,cv.width,cv.height);
 g.setTransform(DPR*z,0,0,DPR*z,DPR*(VW/2-cam.x*z),DPR*(VH/2-cam.y*z));
 drawTerrain();
 const sn=season();
 const vw=VW/cam.z/2+30,vh=VH/cam.z/2+30,inView=(x,y)=>Math.abs(x-cam.x)<vw&&Math.abs(y-cam.y)<vh;
 if(sn===3){g.fillStyle='rgba(232,240,250,.6)';g.fillRect(X0,Y0,WW,WH);}
 else if(sn===2){g.fillStyle='rgba(205,120,30,.24)';g.fillRect(X0,Y0,WW,WH);}
 else if(sn===1){g.fillStyle=S.wx==='kurak'?'rgba(230,160,50,.24)':'rgba(235,190,60,.13)';g.fillRect(X0,Y0,WW,WH);}
 else for(let i=0;i<700;i++){const x=X0+(i*379)%WW,y=Y0+(i*631)%WH;if(inView(x,y))oval(x,y,3,3,i%3?'#fff':'#f6b8cf');}
 drawShips();drawCaravans();drawCenter();
 RPOS.forEach((r,i)=>{if(Math.abs(r.x-cam.x)<VW/cam.z/2+260&&Math.abs(r.y-cam.y)<VH/cam.z/2+240){g.drawImage(villageSprite(rivalL5(i),rivalSize(i),cag()?rivalEra(i):0,S.rv[i].strat,i),r.x-240,r.y-210,480,340);rivalLife(r,i);}const t=S.taken.includes(i),fs=Math.max(26,11/cam.z);line(r.x+130,r.y+45,r.x+130,r.y-70,5,'#ddd');poly([[r.x+132,r.y-70],[r.x+184,r.y-56],[r.x+132,r.y-40]],t?'#e0a92e':'#8d2f3a');text(rvLabel(i),r.x,r.y-145,fs,t?'#ffd76a':rvKnown(i)?'#fff':'#d8dde6');});
 if(cam.z<.3&&menuStep!=='n7'){text(tr('Köyün'),HOME.x,HOME.y-200,13/cam.z,'#ffe9a8');oval(HOME.x,HOME.y,7/cam.z,7/cam.z,'#ffd76a');}
 document.getElementById('quest').style.visibility=document.getElementById('news').style.visibility=cam.z<.3?'hidden':'';
 if(sn===3&&GEOV!==3){creek(50,'#7fb0c4');}
 for(let i=0;i<150&&GEOV!==3;i++){const x=X0+(i*97+time*38)%(1400-X0),y=cy(x)+((i*13)%34)-17;if(inView(x,y))line(x,y,x+13,y+(cy(x+13)-cy(x)),2,sn===3?'#ffffffcc':'#cfeef388');}
 for(let i=0;i<3&&GEOV!==3;i++){const q=(time*.55+i*.37)%1;if(q<.28){const k=Math.floor(time*.55+i*.37),x=420+(k*263+i*311)%660,a=q/.28,fx=x+a*40,fy=cy(x)-Math.sin(a*Math.PI)*32;fish(fx,fy,(a-.5)*2);oval(x,cy(x),12*(1-a),4*(1-a),'#dff6fa99');}}
 bridge();
 drawRoads();canalDraw2d();
 if(L5()===1){g.fillStyle='rgba(150,110,50,.09)';g.fillRect(X0,Y0,WW,WH);}
 const list=[];
 const hideHome=menuStep==='n7'; // yer seçerken eski köy gizlenir
 if(!battle&&!hideHome){villageLife(list);eraProps(list);}
 for(let i=0;i<(hideHome?0:S.b.length);i++){const s=slot(i),k=S.b[i];
  list.push([s.y+20,()=>{const L=visL(i),es0=k!=='tarla'&&ESIGN[k]?eraStage(i):-1,es=es0>=0&&(cag()||es0>stBase())?es0:-1;g.drawImage(es>=0?eraSprite(k,es,lvOf(i)):sprite((k==='tarla'?'tarla:'+(season()===3?0:Math.min(2,S.age[i])):k==='ev'?evKey(i,L):kabK(k,L))+(L>1&&k!=='ev'?'@'+L:'')),s.x-85,s.y-115,170,150);upBar(i,s);if(cam.z>.3&&!battle&&(k==='saglik'||k==='okul'||k==='kahve')){const ph=time*.6+i,px=s.x+62+Math.sin(ph)*10;person(px,s.y+18,'#fff','#000',1.05,Math.cos(ph)>0?time*7:0,k!=='kahve',k==='saglik'?5:k==='okul'?3:6);}
   if(cam.z>.45){if(L>1){rect(s.x-L*6-3,s.y+36,L*12+6,13,'#2a1c12cc',6);text('★'.repeat(L),s.x,s.y+46,11,'#ffd23f');}if(!battle&&!upWhy(i)){const by=s.y+Math.sin(time*3+i)*2;oval(s.x+56,by+30,10,10,'#2f9e44');poly([[s.x+56,by+23],[s.x+62,by+31],[s.x+50,by+31]],'#fff');rect(s.x+53,by+30,6,6,'#fff');}}
   if(k==='ruzgar'){const Y=s.y-58;for(let j=0;j<3;j++){const a=time*2+i+j*2.094;poly([[s.x+Math.cos(a+1.57)*5,Y+Math.sin(a+1.57)*5],[s.x+Math.cos(a)*56,Y+Math.sin(a)*56],[s.x+Math.cos(a-1.57)*3,Y+Math.sin(a-1.57)*3]],'#f7f9fa');}oval(s.x,Y,5,5,'#8c8f94');}
   if(B[k].depo&&cam.z>.4){const n=String(stockOf(B[k].depo)),w_=n.length*9+12;rect(s.x-w_/2,s.y-84,w_,19,'#fff6dc',7);text(n,s.x,s.y-70,14,'#3a2410');}
   if(k==='degirmen'&&L<4){const a=time*(staffed().includes('degirmen')?1.1:0)+i;for(let j=0;j<4;j++){const q=a+j*Math.PI/2,c=Math.cos(q),n=Math.sin(q),X=s.x,Y=s.y-44;line(X,Y,X+c*50,Y+n*50,3,'#6f4a28');poly([[X+c*14,Y+n*14],[X+c*50,Y+n*50],[X+c*48-n*14,Y+n*48+c*14],[X+c*16-n*14,Y+n*16+c*14]],'#f1ead8dd');}oval(s.x,s.y-44,5,5,'#3a2715');}
   if(season()===3&&L===1&&(k==='ev'||k==='kulube'||k==='ekmek'||k==='oduncu')){const dx={ev:0,kulube:-8,ekmek:-24,oduncu:-38}[k],top={ev:-30,kulube:-30,ekmek:-32,oduncu:-20}[k],hw=k==='oduncu'?22:30;oval(s.x+dx,s.y+top,hw,7,'#f5f9fc');oval(s.x+dx-8,s.y+top-4,hw*.6,6,'#fff');}
   if(L===1&&(k==='ev'||k==='kulube'||k==='ekmek'))for(let j=0;j<3;j++){const q=(time*.35+j/3+i*.17)%1;oval(s.x+(k==='ev'?(yurtOn()?0:22):12)+q*18+Math.sin(q*7)*3,s.y-(k==='ev'?(yurtOn()?44:52):50)-q*38,4+q*8,4+q*7,'rgba(225,225,220,'+.4*(1-q)+')');}
   if(k==='ahir'&&L<4){animal(s.x+4+Math.sin(time*.5+i)*14,s.y+22,0,Math.cos(time*.5+i)>0?1:-1);animal(s.x+40+Math.sin(time*.4+i*2)*10,s.y+32,1,1);animal(s.x-10+Math.sin(time*.9+i)*16,s.y+40,2,Math.cos(time*.9+i)>0?1:-1);}
  }]);}
 for(const e of hideHome?[]:S.x){const{x,y}=e;
  if(e.k in WALLS){wall(e.k,x,y,e.v,e.q);continue;}
  if(e.k in ANIMALS)list.push([y+8,()=>{const q=time*.4+e.id,d=Math.cos(q)>0?1:-1,X0=x+Math.sin(q)*(e.k==='ordek'?26:10);if(e.k==='ordek'){oval(X0,y+4,13,3.5,'#dff6fa88');animal(X0,y-4+Math.sin(time*3+e.id),10,d);}else animal(X0,y,ANIMALS[e.k],d);}]);
  else if(VEH[e.k]){if(!battle){const r=ridePos(e);list.push([r.y+10,()=>{g.save();g.translate(r.x,r.y+6);g.scale(r.d,1);vehicle(e.k,r.t,true);g.restore();}]);}}
  else if(e.k==='agac')list.push([y,()=>oak(x,y,.85,0)]);
  else if(e.k==='heykel')list.push([y+6,()=>{rect(x-13,y-6,26,8,'#b9ae9b');poly([[x-10,y-5],[x+10,y-5],[x+7,y-24],[x-7,y-24]],'#d8cfbe');rect(x-8,y-42,16,20,'#e6dfd0',4);oval(x,y-49,6,7,'#efe9dc');}]);else if(e.k==='teleskop')list.push([y+6,()=>{rect(x-15,y-12,30,14,'#a98a6a');for(const u of[-9,0,9])line(x,y-26,x+u,y-12,2.4,'#2a2420');line(x-17,y-22,x+15,y-39,8,'#4a3020');line(x+11,y-37,x+17,y-40,11,'#2e1e14');}]);
  else if(e.k==='koykapi')list.push([y+6,()=>{for(const s of[-30,22])rect(x+s,y-50,9,54,'#c9a184');rect(x-34,y-58,70,9,'#b98a6a');poly([[x-34,y-58],[x+36,y-58],[x+1,y-82]],'#7a5236');}]);
  else if(e.k==='kameriye')list.push([y+6,()=>{for(const s of[-22,-8,8,20])rect(x+s,y-34,3,38,'#5a3a24');poly([[x-32,y-32],[x+32,y-32],[x,y-58]],'#b59a5a');}]);
  else if(!battle){if(e.k==='kule')list.push([y+4,()=>tower(x,y)]);if(e.k==='barikat')list.push([y+8,()=>barrier(x,y)]);if(e.k==='kangal')list.push([y+8,()=>{const q=time*.8+e.id;dog(x+Math.sin(q)*14,y,Math.cos(q)>0?1:-1);}]);}
 }
 if(!hideHome)for(const c of S.cons||[])list.push([c.y+20,()=>drawCons(c)]);
 if(typeof dogaVar!=='undefined'&&dogaVar()&&!battle)doga2B(list);else for(const w of S.wild||[])if(Math.abs(w.x-cam.x)<VW/cam.z/2+260&&Math.abs(w.y-cam.y)<VH/cam.z/2+220)list.push([w.y,()=>drawWild(w)]);
 for(const c of typeof hyKamp!=='undefined'?hyKamp():[S.camp])if(c&&Math.abs(c.x-cam.x)<VW/cam.z/2+200&&Math.abs(c.y-cam.y)<VH/cam.z/2+200)list.push([c.y,()=>{drawCamp(c);if(c.alive)text('⛺ '+(c.ad||tr('Dağ haydutları')),c.x,c.y-90,16,'#ffd0c8');}]);
 for(const q of S.res||[])if(Math.abs(q.x-cam.x)<VW/cam.z/2+130&&Math.abs(q.y-cam.y)<VH/cam.z/2+160)list.push([q.y,()=>drawRes(q)]);
 if(!battle&&cam.z>.1){const vis=(x,y)=>Math.abs(x-cam.x)<VW/cam.z/2+120&&Math.abs(y-cam.y)<VH/cam.z/2+120;
  if(typeof kervan2D!=='undefined')kervan2D(list);if(typeof haydut2D!=='undefined')haydut2D(list);if(typeof guvenlik2D!=='undefined')guvenlik2D(list);if(typeof sefer2D!=='undefined')sefer2D(list);if(typeof yerlesim2D!=='undefined')yerlesim2D(list);
  for(const e of envoys())if(vis(e.x,e.y))list.push([e.y+10,()=>{g.save();g.translate(e.x,e.y+6);g.scale(1.3*e.d,1.3);animal(0,0,5,1);g.restore();if(e.yk){g.save();g.translate(e.yk.x,e.yk.y+6);g.scale(1.2*e.d,1.2);animal(0,0,6,1);g.restore();if(e.yk.dolu)text(e.yk.k==='sifaG'?'🩹':'🌾',e.yk.x,e.yk.y-26,13,'#fff');}person(e.x,e.y-26,'#7a2230','#1f1f1f',1,time*9,false);line(e.x+12,e.y-24,e.x+12,e.y-70,2,'#5d4127');rect(e.x+13,e.y-70,15,10,'#f4ead0',1);text('📜',e.x,e.y-78,14,'#fff');}]);}
 if(!hideHome){const h=hallPos();list.push([h.y+22,()=>{const hz=1+.07*Math.min(5,level()-1);g.drawImage(sprite(hallKey()),h.x-85*hz,h.y-115*hz+35*(hz-1),170*hz,150*hz);if(S.hq&&cam.z>.25)progBar(h.x,h.y-150,1-wleft(S.hq)/S.hq.tot,tr('🏛 {0} sn',Math.ceil(wleft(S.hq))));else if(!battle&&!S.hq&&level()<ERAS.length&&!hallWhy()){const by=h.y-150+Math.sin(time*3)*4;rect(h.x-40,by-16,80,24,'#ffd23f',10);text(tr('⬆ Çağ'),h.x,by+2,15,'#5a3a00');}if(S.req.length&&!battle){const by=h.y-96+Math.sin(time*3)*4;oval(h.x,by,16,16,'#ffd23f');text(String(S.req.length),h.x,by+7,20,'#7a2230');}}]);}
 if(battle){
  for(const a of battle.u){
   if(a.type in SHIPS||a.type==='korsan'){list.push([a.y+10,()=>{boat2d(a.x,a.y,a.type,a.side,a.hp>0);if(a.hp>0){rect(a.x-24,a.y-62,48,6,'#000a',2);rect(a.x-23,a.y-61,46*a.hp/a.max,4,a.side?'#ff6a55':'#8ee05a');}}]);continue;}
   if(a.hp<=0){list.push([a.y-20,()=>{oval(a.x,a.y+14,17,6,'#0004');line(a.x-14,a.y+12,a.x+12,a.y+8,4,'#4a2f17');}]);continue;}
   if(a.type==='kule'||a.type==='barikat'||a.type==='kangal'){list.push([a.y+8,()=>{if(a.type==='kule')tower(a.x,a.y);else if(a.type==='barikat')barrier(a.x,a.y);else dog(a.x,a.y,a.hit>0?-1:1);const top=a.type==='kule'?102:30;rect(a.x-18,a.y-top,36,6,'#000a',2);rect(a.x-17,a.y-top+1,34*a.hp/a.max,4,'#8ee05a');}]);continue;}
   if(MILT.includes(a.type)){list.push([a.y+(a.type==='ucak'?400:14),()=>milDraw2d(a)]);continue;}
   list.push([a.y+17,()=>{const m=a.type==='muhtar';
    if(m&&battle.nara>0){g.strokeStyle='#ffd23f';g.lineWidth=4;g.beginPath();g.ellipse(a.x,a.y+14,38+Math.sin(time*12)*5,18,0,0,7);g.stroke();}
    if(a.type==='kurt'){wolf(a.x,a.y,a.hit>0?1:-1);}else if(a.type==='domuz'){boar(a.x,a.y,a.hit>0?1:-1,1.2);}else if(a.type==='ayi'){g.save();g.translate(a.x,a.y+10);g.scale(1.8,1.8);animal(0,0,3,-1);g.restore();}else if(a.type==='dron'){const hy=a.y-40+Math.sin(time*6)*4;rect(a.x-12,hy-3,24,6,'#2b2b2b',3);for(const s_ of[-14,14])oval(a.x+s_,hy-5,9,2,'#cfd6db');}
    if(a.type==='kurt'||a.type==='ayi'||a.type==='dron'||a.type==='domuz'){}else if(m)leader(a.x,a.y,1.6,time*11+a.x*.2,S.look,a.hit>0);else if(a.type==='atli'){g.save();g.translate(a.x,a.y+16);g.scale(1.5,1.5);animal(0,0,5,-1);g.restore();}person(a.x,a.y-(a.type==='atli'?16:0),a.hit>0?'#fff':m?'#7a2230':a.side?'#4a3f4c':a.type==='avci'?'#6d5a3a':'#5c7040',m?'#1f1f1f':a.side?'#8e2f22':'#5a4a2c',m?1.6:1.3,time*11+a.x*.2);
    if(a.side===0)line(a.x+10,a.y+2,a.x+26,a.y-18,4,'#4a2f17');else if(a.type==='okcu'){g.strokeStyle='#8a6b40';g.lineWidth=3;g.beginPath();g.arc(a.x-10,a.y,15,1.9,4.4);g.stroke();}else line(a.x-10,a.y+2-(a.type==='atli'?16:0),a.x-24,a.y-14-(a.type==='atli'?16:0),4,'#8c8f94');
    if(a.type==='reis'){line(a.x+12,a.y+16,a.x+12,a.y-58,2.5,'#5d4127');poly([[a.x+13,a.y-58],[a.x+34,a.y-51],[a.x+13,a.y-44]],'#8e2f22');}
    rect(a.x-18,a.y-52,36,6,'#000a',2);rect(a.x-17,a.y-51,34*a.hp/a.max,4,a.side?'#ff6a55':'#8ee05a');
    if(m)text(leaderT(),a.x,a.y+44,17,'#ffe9a8');}]);}
 }else{
  if(!hideHome)folkList(list);
 }
 list.sort((a,b)=>a[0]-b[0]);for(const d of list)d[1]();
 folkLabels();
 if(!battle){const m=walkers.find(w=>w.id==='m');if(m)text(lname(),m.x,m.y+18,15,'#ffe9a8');}
 drawGhost();
 if(menuStep==='n7'&&GEOV!==3&&!SEA()){const c=carsiMerkez(),k=1/cam.z;if(c){const r=NG&&NG.home?Math.hypot(NG.home[0]-c[0],NG.home[1]-c[1]):carsiUzak();g.globalAlpha=.7;g.strokeStyle='#ffd23f';g.lineWidth=3*k;g.setLineDash([10*k,9*k]);g.beginPath();g.arc(c[0],c[1],r,0,7);g.stroke();g.setLineDash([]);g.globalAlpha=1;text('🏪 '+tr('Çarşı'),c[0],c[1],15*k,'#ffe9a8');}}
 if(menuStep==='n7'&&NG&&NG.home){const[hx,hy]=NG.home,ok=!homeOk(hx,hy),k=1/cam.z;g.globalAlpha=.85;g.strokeStyle=ok?'#7dff5a':'#ff4a3a';g.lineWidth=5*k;g.setLineDash([16*k,10*k]);g.beginPath();g.ellipse(hx,hy,560,460,0,0,7);g.stroke();g.setLineDash([]);g.globalAlpha=1;oval(hx,hy,9*k,9*k,ok?'#7dff5a':'#ff4a3a');text(ok?(NG.koy||tr('Köyün')):'✗',hx,hy-24*k,16*k,ok?'#eaffdc':'#ffd0c8');}
 if(battle){
  if(battle.flag){const f=battle.flag;line(f.x,f.y,f.x,f.y-44,4,'#fff');poly([[f.x+2,f.y-44],[f.x+30,f.y-36],[f.x+2,f.y-27]],'#ffd23f');}
  for(const[c,f]of Object.entries(battle.flags||{})){line(f.x,f.y,f.x,f.y-44,4,'#fff');poly([[f.x+2,f.y-44],[f.x+30,f.y-36],[f.x+2,f.y-27]],{p:'#6fbf4a',o:'#4aa3df',s:'#e0653a'}[c]||'#ffd23f');}
  for(const s of battle.shots){line(s.x,s.y-8,s.x2,s.y2-8,2.5,'#fff3c0');oval(s.x2,s.y2-8,9,9,'#ffb347aa');}
 }
 // hava: kar, yaprak, yağmur, dolu
 {const w=VW/cam.z,h=VH/cam.z,L=cam.x-w/2,T=cam.y-h/2,k=1/Math.max(.55,cam.z)*.8,wx=S.wx;
 if(sn===3){const n=wx==='tipi'?220:wx==='kar'?110:40,wind=wx==='tipi'?160:0;for(let i=0;i<n;i++){const x=L+((i*137+Math.sin(time+i)*30+time*wind)%w+w)%w,y=T+(i*211+time*(30+i%5*9))%h;oval(x,y,2.4*k,2.4*k,'#fffc');}}
 if(sn===2)for(let i=0;i<40;i++){const x=L+(i*251+time*25)%w,y=T+(i*173+time*(22+i%4*8))%h;oval(x,y,4*k,2.5*k,i%2?'#d9772f':'#c9a02f');}
 if(wx==='yagmur'||wx==='firtina'){const n=wx==='firtina'?200:120;for(let i=0;i<n;i++){const x=L+(i*137+time*60)%w,y=T+(i*211+time*(420+i%5*40))%h;line(x,y,x-3*k,y+14*k,1.4*k,'#d6e8f5aa');}}
 if(wx==='dolu')for(let i=0;i<90;i++){const x=L+(i*157)%w,y=T+(i*233+time*(380+i%4*50))%h;oval(x,y,2.2*k,2.2*k,'#f4fbff');}}
 // kuşlar
 for(let i=0;i<4;i++){const x=HOME.x-900+(time*40+i*430)%1900,y=HOME.y-490+i*260+Math.sin(time+i)*20,f=Math.sin(time*8+i)*5;line(x-10,y-f,x,y,2.5,'#1d2320');line(x,y,x+10,y-f,2.5,'#1d2320');}
 for(const q of puffs){q.t-=frameDt;text(q.s,q.x,q.y-(1.4-q.t)*26,14,'#fff6c8');}while(puffs.length&&puffs[0].t<=0)puffs.shift();
 g.setTransform(1,0,0,1,0,0);
 // gün ışığı: günün sonuna doğru akşam olur; fırtınada hava kararır
 {const n=darkness();if(n>0){g.fillStyle='rgba(18,22,70,'+n*.45+')';g.fillRect(0,0,cv.width,cv.height);}
  if(S.wx==='sis'){g.fillStyle='rgba(215,220,225,'+(.34-darkness()*.2)+')';g.fillRect(0,0,cv.width,cv.height);}
  if(S.wx==='firtina'||S.wx==='tipi'){g.fillStyle='rgba(40,50,60,.16)';g.fillRect(0,0,cv.width,cv.height);if(S.wx==='firtina'&&time%9<.12){g.fillStyle='rgba(255,255,240,.35)';g.fillRect(0,0,cv.width,cv.height);}}}
 if(!battle&&darkness()>.2){const z=cam.z;g.setTransform(DPR*z,0,0,DPR*z,DPR*(VW/2-cam.x*z),DPR*(VH/2-cam.y*z));nightLights((q,f)=>f(q.x,q.y));}
 if(battle){g.setTransform(DPR,0,0,DPR,0,0);/* başlık ve ipucu ilk saniyelerde görünür, sonra sahne açık kalır */const bz_=performance.now()-(battle.bz_??=performance.now());if(bz_<5000)text(battle.isle!=null?tr('🏝 {0} seferi',ISLES[battle.isle][0]):battle.kind==='pvp'?tr('⚔️ {0} köyüne akın',battle.pvp.nm):battle.kind==='sea'?tr('Deniz savaşı!'):battle.kind==='raid'?rname(battle.rival)+(kab()?tr(' akını'):tr(' seferi')):battle.kind==='meydan'?battle.kmp?tr('Kampı savun!'):tr('Meydan savaşı!'):kab()?tr('Obanı savun!'):tr('Köyünü savun!'),VW/2,78,16);if(bz_<9000)text((battle.kind==='sea'?tr('Toplanacak yere dokun'):tr('Birliğe dokun ya da basılı tutup sürükleyerek kutu çiz; sonra yere dokun ya da sürükle (yön)')),VW/2,VH-58,13,'#ffe9a8');}
 g.setTransform(DPR,0,0,DPR,0,0);rtsOverlay();
}
function drawSel(){
 if(!edit||!sel||battle)return;
 if(sel.kind==='road'){const r=S.roads[sel.i];if(!r)return;g.lineCap='round';line(r.a[0],r.a[1],r.b[0],r.b[1],ROAD[r.t].w+10,'#ffd23f77');}
 else{if(sel.kind==='x'&&!entOf(sel))return;if(sel.kind==='b'&&!S.b[sel.i])return;const q=sel.kind==='x'&&VEH[entOf(sel).k]?ridePos(entOf(sel)):posOf(sel),big=sel.kind==='b'||sel.kind==='hall';g.strokeStyle='#ffd23f';g.lineWidth=4;g.setLineDash([10,7]);const rw=big?76:30,rh=big?46:18;g.strokeRect(q.x-rw,q.y+(big?12:4)-rh,rw*2,rh*2);g.setLineDash([]);}
 if(dragObj&&ghost){const k=keyOf(sel),vk=sel.kind==='well'||sel.kind==='oven'?'muhtar':k,big=sel.kind==='b'||sel.kind==='hall';let ok=true,q={x:ghost.x,y:ghost.y};
  if(sel.kind!=='road'){const o0=posOf(sel);setPos(sel,9e6,9e6);q=spot(vk,ghost.x,ghost.y);ok=valid(vk,q.x,q.y,dondAl(sel));setPos(sel,o0.x,o0.y);}
  {const rw=big?72:28,rh=big?42:16;rect(q.x-rw,q.y+(big?12:4)-rh,rw*2,rh*2,ok?'#7dff5a88':'#ff4a3a99',3);}g.globalAlpha=.78;
  if(sel.kind==='b'){const L=lvOf(sel.i);g.drawImage(sprite((k==='tarla'?'tarla:0':k==='ev'?evKey(sel.i,L):kabK(k,L))+(L>1&&k!=='ev'?'@'+L:'')),q.x-85,q.y-115,170,150);}
  else if(sel.kind==='hall')g.drawImage(sprite(hallKey()),q.x-85,q.y-115,170,150);
  else if(sel.kind==='road'){const r=S.roads[sel.i],c=posOf(sel),dx=q.x-c.x,dy=q.y-c.y;g.lineCap='round';line(r.a[0]+dx,r.a[1]+dy,r.b[0]+dx,r.b[1]+dy,ROAD[r.t].w,'#fff6c8');}
  else if(k in X||k in ANIMALS||VEH[k]){const im=ghostImg(k);if(im.complete)g.drawImage(im,q.x-32,q.y-40,64,50);}
  else oval(q.x,q.y-10,16,16,'#fff6c8');
  g.globalAlpha=1;text(objName(sel),q.x,q.y-(big?72:46),18,ok?'#eaffdc':'#ffd0c8');}
}
function drawGhost(){
 drawSel();
 if(isRoad(pick)&&!battle){if(roadStart){oval(roadStart[0],roadStart[1],13,13,'#ffd23f');if(ghost){g.globalAlpha=.55;g.lineCap='round';line(roadStart[0],roadStart[1],ghost.x,ghost.y,ROAD[pick.slice(4)].w,'#fff6c8');g.globalAlpha=1;}}return;}
 if(!pick||!ghost||battle)return;
 const{x,y}=spot(pick,ghost.x,ghost.y),big=B[pick]||pick==='hall',ok=(pick==='hall'||!why(pick))&&valid(pick,x,y,dondEl(pick));
 {const rw=big?66:26,rh=big?38:14;rect(x-rw,y+12-rh,rw*2,rh*2,ok?'#7dff5a66':'#ff4a3a77',3);}
 g.globalAlpha=.8;
 if(WALLS[pick])wall(pick,x,y,vertical(x),1);
 else if(pick==='hall')g.drawImage(sprite(hallKey()),x-85,y-115,170,150);
 else if(B[pick])g.drawImage(sprite(pick==='tarla'?'tarla:0':kabK(pick)),x-85,y-115,170,150);
 else{const im=ghostImg(pick);if(im.complete)g.drawImage(im,x-32,y-36,64,50);}
 g.globalAlpha=1;text(nameOf(pick),x,y-(big?66:44),18,ok?'#eaffdc':'#ffd0c8');
}
const gimg={};const ghostImg=k=>{if(!gimg[k]){gimg[k]=new Image();gimg[k].src=icon(k);}return gimg[k];};
const minZ=()=>X1>X0&&GEOV===3&&menuStep==='n7'&&GEOV===3?Math.min(VW/WW,VH/WH)*.92:Math.max(VW/WW,VH/WH);
// sol simge çubuğu: > ile gizlenir, yeniden basınca görünür; tercih hatırlanır
function zoomTog(shut){const z=document.getElementById('zoom'),b=document.getElementById('zoomtog');z.classList.toggle('shut',shut);b.setAttribute('aria-expanded',String(!shut));b.setAttribute('aria-label',shut?tr('Simgeleri göster'):tr('Simgeleri gizle'));try{localStorage.setItem('muhtarZoomShut',shut?'1':'0');}catch(e){}}
try{if(localStorage.getItem('muhtarZoomShut')==='1')zoomTog(true);}catch(e){}
function clampCam(){cam.z=Math.max(minZ(),Math.min(1.6,cam.z));const hw=VW/2/cam.z,hh=VH/2/cam.z;cam.x=Math.max(X0+hw,Math.min(X1-hw,cam.x));cam.y=Math.max(Y0+hh,Math.min(Y1-hh,cam.y));}
function focus(p,z){cam.x=p.x;cam.y=p.y;if(z)cam.z=z;clampCam();}


// ---- yaban hayatı: geyik ve yaban domuzu avlanır; kurt, domuz ve ayı acıkınca köye saldırır ----
const WILDN={geyik:tr('Geyik sürüsü'),domuz:tr('Yaban domuzları'),kurt:tr('Kurt sürüsü'),ayi:tr('Ayı')},WILDMAX={geyik:7,domuz:6,kurt:6,ayi:2},WILDPRED=['kurt','domuz','ayi'];
function genWild(){const out=[],ok=(x,y)=>x>X0+300&&x<X1-300&&y>Y0+300&&y<Y1-250&&land(x,y)&&!wetAt(x,y)&&Math.hypot(x-HOME.x,y-HOME.y)>700&&!RPOS.some(r=>Math.hypot(x-r.x,y-r.y)<600)&&!(S.cpos&&Math.hypot(x-S.cpos[0],y-S.cpos[1])<500)&&!out.some(w=>Math.hypot(w.x-x,w.y-y)<400);
 const add=(t,n,r0,r1)=>{for(let k=0;k<60;k++){const a=Math.random()*6.28,d=r0+Math.random()*(r1-r0),x=HOME.x+Math.cos(a)*d,y=HOME.y+Math.sin(a)*d*.8;if(ok(x,y)){out.push({id:out.length+1,t,x:Math.round(x),y:Math.round(y),n,h:Math.round(Math.random()*30)});return;}}};
 add('geyik',5,750,1200);add('geyik',5,800,1400);add('geyik',4,900,1500);add('domuz',4,800,1300);add('domuz',4,900,1500);add('kurt',4,1000,1600);add('kurt',3,1100,1700);add('ayi',1,1100,1700);return out;}
function wildPos(w){const out=[],n=Math.max(0,Math.floor(w.n));for(let k=0;k<n;k++){const a=time*(w.t==='kurt'?.25:.12)+k*2.1+w.id,r=40+k*18+Math.sin(time*.3+k)*14,x=w.x+Math.cos(a)*r,y=w.y+Math.sin(a)*r*.6;if(!dry(x,y))continue;out.push({x,y,d:Math.cos(a+1.57)>0?1:-1,k});}return out;}
function deer(x,y,d,s){s=s||1;g.save();g.translate(x,y);g.scale(d*s,s);oval(2,8,14,3.5,'#0003');for(const a of[-8,-4,5,9])line(a,-2,a,8,2.2,'#7a5532');oval(0,-6,13,7,'#a8743f');oval(12,-14,5,4.5,'#a8743f');line(9,-10,11,-16,4,'#a8743f');line(13,-18,10,-28,1.5,'#6b4a2a');line(13,-18,18,-27,1.5,'#6b4a2a');line(11,-23,7,-26,1.2,'#6b4a2a');oval(-12,-8,3,2.5,'#f4ead0');g.restore();}
function boar(x,y,d,s){s=s||1;g.save();g.translate(x,y);g.scale(d*s,s);oval(2,8,15,3.5,'#0003');for(const a of[-8,-3,4,9])line(a,-1,a,7,2.6,'#2f2620');oval(0,-5,15,8,'#4a3a2e');oval(13,-6,7,5.5,'#4a3a2e');oval(19,-5,2.5,2.5,'#2a201a');line(16,-3,20,-9,1.6,'#f4ead0');for(let i=-10;i<8;i+=4)line(i,-12,i+1,-15,1.4,'#2f2620');g.restore();}
function wolf(x,y,d,s){s=s||1;g.save();g.translate(x,y);g.scale(d*s,s);oval(3,9,13,3,'#0003');for(const a of[-8,-4,4,8])line(a,0,a,9,2.6,'#6f6f70');oval(0,-2,12,6.5,'#8a8a8c');oval(11,-8,5.5,5,'#8a8a8c');poly([[14,-7],[20,-5],[14,-4]],'#6f6f70');poly([[8,-11],[9,-17],[12,-12]],'#5a5a5c');line(-11,-3,-17,-8,3,'#8a8a8c');g.restore();}
function bear(x,y,d,s){s=s||1;g.save();g.translate(x,y);g.scale(d*s,s);oval(2,10,20,4,'#0003');for(const a of[-12,-5,5,12])line(a,0,a,10,5,'#4a3020');oval(0,-6,20,12,'#5d3d22');oval(17,-12,8,7,'#5d3d22');oval(22,-10,3,2.5,'#2a1a10');oval(14,-19,2.5,2.5,'#4a3020');g.restore();}
function drawWild(w){for(const a of wildPos(w)){const f={geyik:deer,domuz:boar,kurt:wolf,ayi:bear}[w.t];f(a.x,a.y,a.d,w.t==='ayi'?1.3:w.t==='geyik'?1.35:1);}
 if(WILDPRED.includes(w.t)&&w.h>=60&&w.n>=1)text(w.h>=80?'😠':'🍖',w.x,w.y-46,16,'#fff');}
// avcı köylünün hedefi: en yakın av sürüsü
function nearestGame(p){let b=null,d=1e9;for(const w of S.wild||[]){if(!['geyik','domuz'].includes(w.t)||w.n<1)continue;const e=Math.hypot(w.x-p.x,w.y-p.y);if(e<d&&e<1800&&zone(w.x,w.y)===zone(p.x,p.y)){d=e;b=w;}}return b;}
function wildDay(msg){S.wild??=[];const now=season();
 for(const w of S.wild){w.n=Math.min(WILDMAX[w.t],w.n+({geyik:.3,domuz:.25,kurt:.12,ayi:.05}[w.t]));if(!WILDPRED.includes(w.t))continue;
  w.h=Math.min(100,w.h+(w.t==='domuz'?6:9)+(now===3?10:now===2?4:0));
  const prey=S.wild.find(q=>q.t==='geyik'&&q.n>=1&&Math.hypot(q.x-w.x,q.y-w.y)<1000);if(prey&&w.t!=='domuz'&&Math.random()<.5){prey.n-=.6;w.h=Math.max(0,w.h-18);}}
 // avcı köylüler
 let meat=0;for(const a of S.asg||[]){if(a.j!=='f:av'||a.hs)continue;const gm=nearestGame(HOME);if(!gm)continue;const m=hasT(a,'caliskan')?1.3:hasT(a,'tembel')?.7:1;gm.n=Math.max(0,gm.n-.35);meat+=Math.round((gm.t==='domuz'?5:4)*m);}
 if(meat){S.food+=meat;if(Math.random()<.3)msg.push(tr('🏹 Avcılar {0} erzaklık av getirdi.',meat));}
 // aç yırtıcı köye iner
 if(S.over)return;
 for(const w of S.wild.filter(w=>WILDPRED.includes(w.t)&&w.h>=75&&w.n>=1)){if(Math.random()>.45)continue;
  const z=zone(w.x,w.y),tg=[{i:null,x:HOME.x,y:HOME.y},...RPOS.map((r,i)=>r&&{i,x:r.x,y:r.y})].filter(o=>o&&zone(o.x,o.y)===z).sort((a,b)=>Math.hypot(a.x-w.x,a.y-w.y)-Math.hypot(b.x-w.x,b.y-w.y))[0];
  if(!tg)continue;
  if(tg.i!=null){wildRival(w,tg.i,msg);continue;}
  // köyümüz: aynı gün tek saldırı, son savunmadan 3 gün geçmeli, baskın kapıdaysa gelmez
  if(OFFL||battle||S.day-(S.lastDef??-99)<3||S.raid-S.day<=1)continue;if(nightWatch()>=2&&Math.random()<.5){w.h=Math.min(w.h,55);msg.push(tr('🔦 Köye yaklaşan {0}, gece nöbetçilerin meşaleleriyle kaçtı.',yabAd(w).toLocaleLowerCase('tr-TR')));continue;}wildAttack(w,msg);}}
// yırtıcı komşu köye iner: kendi bekçileri karşılar
function wildRival(w,i,msg){const v=S.rv[i],str=w.n*(w.t==='ayi'?4:w.t==='domuz'?2:1.5),nm=yabAd(w);v.hit=S.day;
 if((v.guards||0)*(.6+Math.random()*.8)>str){const k=Math.min(w.n,1+Math.floor(Math.random()*2));w.n=Math.max(0,w.n-k);w.h=0;if(Math.random()<.5)msg.push(tr('🛡 {0}{1} bekçileri {2} püskürttü.',rname(i),KW(),nm.toLocaleLowerCase('tr-TR')));}
 else{const f=Math.floor(v.food*.1);v.food-=f;v.happy=Math.max(0,(v.happy||50)-5);w.h=15;msg.push(tr('🐺 {0} saldırdı: {1}{2} {3} erzak kaybetti.',nm,rname(i),KW(),f));}}
// haydut baskınının hedefi: ilk baskın hep bize; sonra çoğu zaman zengin ve yakın bir komşu köy
function raidTarget(){if((S.raidNo||1)<=1||Math.random()<.4)return null;
 const ids=S.rv.map((v,i)=>i).filter(i=>!S.taken.includes(i)&&RPOS[i]&&(!WORLD||contOf(RPOS[i].x,RPOS[i].y)===contOf(HOME.x,HOME.y)));if(!ids.length)return null;
 const wt=ids.map(i=>{const v=S.rv[i];return(30+(v.food||0)+2*(v.gold||0))/(1+Math.hypot(RPOS[i].x-HOME.x,RPOS[i].y-HOME.y)/3000);}),sum=wt.reduce((a,b)=>a+b,0);let r=Math.random()*sum;
 for(let k=0;k<ids.length;k++){r-=wt[k];if(r<=0)return ids[k];}return ids.at(-1);}
// haydutlar komşu köyü basar: sonuç o köyün bekçilerine göre
function banditRaid(i,msg){const v=S.rv[i],n=raiders(),pw=(v.guards||0)*(1+.08*((v.lv||1)-1))*(1+.1*((v.era||1)-1));v.hit=S.day;
 if(pw*(.75+Math.random()*.5)>n){v.guards=Math.max(1,Math.floor(v.guards*.85));v.wins=(v.wins||0)+1;v.xp=(v.xp||0)+40;msg.unshift(tr('🛡 {0}{1} haydut baskınını püskürttü.',rname(i),KW()));}
 else{const lf=Math.floor(v.food*.3),lg=Math.floor(v.gold*.3);v.food-=lf;v.gold-=lg;v.guards=Math.max(0,Math.floor(v.guards*.7));v.happy=Math.max(0,(v.happy||50)-8);if(typeof kvKayip!=='undefined'&&v.log){const c=kvKayip(v,v.pop*(.03+Math.random()*.05));kvLog(v,c?tr('🏴 haydutlar köyü bastı, {0} kişi öldü',c):tr('🏴 haydutlar köyü bastı'));}msg.unshift(tr('🏴 Haydut baskını: {0}{1} {2} erzak ve {3} altın kaybetti.',rname(i),KW(),lf,lg));if(!S.peace.includes(i)&&!S.taken.includes(i)&&v.lord==null)msg.push(tr('⚔ Fırsat: {0} zayıf düştü (gücü {1}, seninki {2}). Toparlanmadan sefere çıkabilirsin!',rname(i),power(i),myPower()));}
 S.raid=S.day+dz().every;S.side=Math.floor(Math.random()*3);msg.push(tr('Gözcü: haydutlar yeniden toplanıyor.'));}
function wildAttack(w,msg){const n=Math.max(1,Math.round(w.n));startBattle('def',n);const bx=villageBox(),dx=w.x-HOME.x,dy=w.y-HOME.y,L=Math.hypot(dx,dy)||1,cx=(bx.x1+bx.x2)/2+dx/L*((bx.x2-bx.x1)/2+220),cy0=(bx.y1+bx.y2)/2+dy/L*((bx.y2-bx.y1)/2+200);
 battle.u=battle.u.filter(a=>a.side===0);for(let j=0;j<n;j++){const a=unit(1,w.t,cx+rand(-90,90),cy0+rand(-70,70));if(w.t==='ayi'){a.hp*=1.4;a.max*=1.4;}if(!dry(a.x,a.y)){const q=dryNear(a);a.x=q.x;a.y=q.y;}battle.u.push(a);}
 battle.wild={id:w.id,t:w.t};battle.n=n;focus({x:(cx+HOME.x)/2,y:(cy0+HOME.y)/2},.6);msg.unshift(tr('🐺 {0} köye indi! {1} {2}.',w.t==='kurt'?tr('Aç kurt sürüsü'):w.t==='ayi'?tr('Aç bir ayı'):tr('Yaban domuzları'),n,ENAME[w.t]));}
function wildFinish(W,win){S.lastDef=S.day;const msg=[],w=(S.wild||[]).find(q=>q.id===W.wild.id),kd=W.u.filter(a=>a.side===1&&a.hp<=0).length;
 const dead=W.u.filter(a=>a.side===0&&a.hp<=0&&a.id&&GUARDS.includes(a.type)),gone=Math.ceil(dead.length/2),ids=dead.slice(0,gone).map(a=>a.id);S.x=S.x.filter(e=>!ids.includes(e.id));S.guards=Math.max(0,S.guards-gone);S.pop=Math.max(3,S.pop-gone);
 if(w){w.n=Math.max(0,w.n-kd);w.h=win?0:15;}
 if(win){const f=kd*(W.wild.t==='ayi'?12:5),gd=kd*(W.wild.t==='ayi'?8:2);S.food+=f;S.gold+=gd;S.wins++;addXp(30);msg.push(tr('🛡️ {0} püskürtüldü: {1} erzaklık et, {2} altınlık post.',yabAd(W.wild),f,gd));}
 else{const an=S.x.filter(e=>e.k in ANIMALS&&!['at','ordek'].includes(e.k)).slice(0,2);S.x=S.x.filter(e=>!an.includes(e));const fl=Math.floor(S.food*.1);S.food-=fl;S.happy=Math.max(0,S.happy-6);msg.push(tr('🐺 {0} köyü dağıttı: {1}{2} erzak gitti.',yabAd(W.wild),an.length?an.length+tr(' hayvan ve '):'',fl));}
 if(gone)msg.push(tr('{0} bekçi yaralandı ve dönmedi.',gone));msg.push(...quests());S.news=msg.join(' ');focus(VIEW,homeZ());save();render();}
// ---- dağ haydutlarının kampı: haritada görünür; basılırsa baskınlar bir süre durur ----
function genCamp(){for(let k=0;k<80;k++){const a=Math.random()*6.28,d=1500+Math.random()*900,x=HOME.x+Math.cos(a)*d,y=HOME.y+Math.sin(a)*d*.8;
  if(x>X0+400&&x<X1-400&&y>Y0+400&&y<Y1-300&&land(x,y)&&!wetAt(x,y)&&dry(x+80,y)&&dry(x-80,y)&&!RPOS.some(r=>Math.hypot(x-r.x,y-r.y)<700)&&!(S.cpos&&Math.hypot(x-S.cpos[0],y-S.cpos[1])<600)&&zone(x,y)===zone(HOME.x,HOME.y))return{x:Math.round(x),y:Math.round(y),alive:true,back:0};}return null;}
function drawCamp(c){const{x,y}=c;if(!c.alive){oval(x,y,40,14,'#5d4a3a');for(let k=0;k<3;k++)line(x-30+k*25,y-4,x-16+k*25,y+6,3,'#3a2a20');return;}
 for(const[dx,dy,cl]of[[-70,-20,'#7a5a3a'],[60,-30,'#8a6a4a'],[-10,-60,'#6b4a2e']]){poly([[x+dx-34,y+dy+16],[x+dx,y+dy-30],[x+dx+34,y+dy+16]],cl);poly([[x+dx-6,y+dy+16],[x+dx,y+dy-4],[x+dx+6,y+dy+16]],'#2a1a10');}
 oval(x,y+30,16,6,'#4a3a2a');for(let k=0;k<3;k++){const q=(time*.6+k/3)%1;oval(x+Math.sin(k*2)*4,y+20-q*30,5-q*3,7-q*4,k%2?'#ff9a30':'#ffd23f');}
 for(let k=0;k<3;k++){const px=x-40+k*40+Math.sin(time*.8+k)*10;person(px,y+44,'#4a3f4c','#8e2f22',1,time*4+k,false);line(px-10,y+46,px-22,y+30,3,'#8c8f94');}
 line(x+90,y+20,x+90,y-50,2.5,'#5d4127');poly([[x+91,y-50],[x+116,y-42],[x+91,y-34]],'#2a2a2a');}
let campOpen=false;
function campHtml(){const c=S.camp,n=raidN()+2;return tr('<div class="row"><b>⛺ Dağ haydutlarının kampı</b><button data-act="campclose">Kapat ✕</button></div><p>Köye baskın yapan haydutlar burada konaklıyor. Yaklaşık <b>{0}</b> haydut var. Senin gücün: <b>{1}</b>.</p><p>Kampı basarsan ganimet alırsın ve baskınlar uzun süre durur; kamp bir süre sonra başka haydutlarla yeniden kurulur.</p><button data-act="campraid" {2}><b>⚔️ Kampı bas</b></button>',n,myPower(),S.guards<1?'disabled':'');}
function raidCamp(){const c=S.camp;if(!c||!c.alive||battle)return;if(S.guards<1){say(tr('Asker gerekir'));return;}campOpen=false;const n=typeof hyBasN!=='undefined'&&hyBasN()||raidN()+2;undo=null;pick=null;ghost=null;sync();battle_={rival:undefined};
 const at={x:c.x,y:c.y+60},u=[unit(0,'muhtar',at.x,at.y+260)];let i=0;for(const e of S.x){if(!GUARDS.includes(e.k))continue;u.push(unit(0,e.k,at.x-150+(i%6)*60,at.y+290+Math.floor(i/6)*40,e.id));i++;}
 for(let j=0;j<n;j++){const t=j===0&&n>=5?'reis':j%3===1?'okcu':'haydut';u.push(unit(1,t,at.x-160+(j%7)*52,at.y-40+Math.floor(j/7)*40));}
 for(const a of u)if(!dry(a.x,a.y)){const q=dryNear(a);a.x=q.x;a.y=q.y;}
 battle={kind:'pvp',rival:null,u,flag:null,t:0,nara:0,used:false,shots:[],n,pvp:{camp:true,nm:tr('Dağ haydutları'),id:'',gold:0}};focus({x:at.x,y:at.y+80},.7);sfx('horn');render();}
function campDay(msg){if(S.camp===undefined)S.camp=genCamp();const c=S.camp;if(c&&!c.alive&&S.day>=c.back){const n=genCamp();if(n){S.camp=n;msg.push(tr('⛺ Gözcü: dağlarda yeni bir haydut kampı kuruldu.'));}}}
// ---- birlik seçme ve yürütme: dokun ya da kutu çiz, sonra yere dokun: yürüsünler; düşmana dokun: saldırsınlar ----
let rtsBox=false,boxA=null,boxB=null,rtsMark=null,rtsBarS='',arA=null,arB=null,lpT=0;const pSel=new Set();
const scr=(x,y,h)=>R3.active()&&R3.proj?R3.proj(x,h||0,y):{x:(x-cam.x)*cam.z+VW/2,y:(y-(h||0)*.5-cam.y)*cam.z+VH/2,ok:true};
const myUnits=()=>battle?battle.u.filter(a=>a.side===0&&a.hp>0&&a.speed>0&&battle.kind!=='sea'):[];
// barışta seçilebilenler: bekçiler, avcılar, süvariler, köylüler (yere konanlar) ve muhtar
const peaceUnits=()=>walkers.filter(w=>w.id==='m'||w.id[0]==='x'&&w.j&&w.j.at&&S.x.includes(w.j.at));
function unitAtScreen(list,q){let best=null,bd=34*34;for(const a of list){const s=scr(a.x,a.y,30);if(!s.ok)continue;const d=(s.x-q.x)**2+(s.y-q.y)**2;if(d<bd){bd=d;best=a;}}return best;}
// diziliş: A, grubun yüzünün dönük olduğu dünya açısı (varsayılan kuzey); ön sıra o yönde
function formation(n,p,A){if(A==null)A=-Math.PI/2;const c=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/c),sp=46,fx=Math.cos(A),fy=Math.sin(A),rx=-fy,ry=fx,out=[];
 for(let i=0;i<n;i++){const r=Math.floor(i/c),k=i%c,cols=Math.min(c,n-r*c),lat=(k-(cols-1)/2)*sp,dep=(r-(rows-1)/2)*sp*.8;let q={x:p.x+rx*lat-fx*dep,y:p.y+ry*lat-fy*dep};q.x=Math.max(X0+120,Math.min(X1-120,q.x));q.y=Math.max(Y0+150,Math.min(Y1-90,q.y));out.push(dryNear(q));}return out;}
// seçili birlikleri p'ye toplu yürüt. A verilmezse grup gittiği yöne dönük dizilir. Birlikler yerlerine çapraz geçmesin diye öndekiler öne, soldakiler sola
function rtsMove(p,A){const sel=rtsSelected();if(!sel.length)return false;const n=sel.length,cx=sel.reduce((s,a)=>s+a.x,0)/n,cy=sel.reduce((s,a)=>s+a.y,0)/n;
 if(A==null)A=Math.hypot(p.x-cx,p.y-cy)>30?Math.atan2(p.y-cy,p.x-cx):-Math.PI/2;
 const slots=formation(n,p,A),fx=Math.cos(A),fy=Math.sin(A),c=Math.ceil(Math.sqrt(n)),fd=Math.atan2(fx,fy);
 const us=[...sel].sort((a,b)=>(b.x*fx+b.y*fy)-(a.x*fx+a.y*fy)),ord=[];for(let r=0;r*c<n;r++)ord.push(...us.slice(r*c,r*c+c).sort((a,b)=>(a.x*-fy+a.y*fx)-(b.x*-fy+b.y*fx)));
 if(battle){const gv=Math.min(...ord.map(a=>a.speed||1e9));ord.forEach((a,i)=>{a.ord=slots[i];a.tgt=null;a.post=null;a.xg=null;a.gv=gv;a.fd=fd;});}
 else ord.forEach((w,i)=>{const x=Math.round(slots[i].x),y=Math.round(slots[i].y);if(w.id==='m'){S.m=[x,y];S.mfd=fd;}else{w.j.at.x=x;w.j.at.y=y;w.j.at.fd=fd;}});
 rtsMark={x:p.x,y:p.y,t:0,c:'#7dff5a'};sfx('place');if(!battle)save();return true;}
function rtsSelected(){if(battle)return myUnits().filter(a=>a.sl);for(const k of[...pSel])if(!walkers.some(w=>w.id===k))pSel.delete(k);return peaceUnits().filter(w=>pSel.has(w.id));}
let rtsLast={t:0,k:null},rallyPick=false;
function rtsAll(type){const vis=a=>{const s=scr(a.x,a.y,0);return s.ok&&s.x>-20&&s.x<VW+20&&s.y>-20&&s.y<VH+20;};
 if(battle){const L=myUnits().filter(a=>!type||a.type===type&&vis(a));L.forEach(a=>a.sl=true);}else{const L=peaceUnits().filter(w=>!type||(w.j&&w.j.r)===type&&vis(w));L.forEach(w=>pSel.add(w.id));gorev=null;upSel=null;}
 sfx('place');rtsBarUp();render();}
function rtsClear(){if(battle)for(const a of battle.u)a.sl=false;pSel.clear();rtsBarUp();}
function rtsTap(e){if(menuStep||edit||pick)return false;const q=loc(e),p=world(e);
 if(battle){if(battle.kind==='sea')return false;const mine=myUnits(),hit=unitAtScreen(mine,q);
  if(hit){if(rtsLast.k===hit&&performance.now()-rtsLast.t<400){rtsLast={t:0,k:null};rtsAll(hit.type);return true;}rtsLast={t:performance.now(),k:hit};if(rtsBox)hit.sl=!hit.sl;else{const only=hit.sl&&mine.filter(a=>a.sl).length===1;mine.forEach(a=>a.sl=false);hit.sl=!only;}sfx('place');rtsBarUp();return true;}
  const sel=mine.filter(a=>a.sl);if(!sel.length)return false;
  const foe=unitAtScreen(battle.u.filter(a=>a.side===1&&a.hp>0),q);
  if(foe){for(const a of sel){a.tgt=foe;a.ord=null;a.post=null;}rtsMark={x:foe.x,y:foe.y,t:0,c:'#ff5a4a'};}
  else{rtsMove(p);return true;}
  sfx('place');return true;}
 if(S.dec!==null||S.over)return false;const list=peaceUnits(),hit=unitAtScreen(list,q);
 if(hit){if(rtsLast.k===hit.id&&performance.now()-rtsLast.t<400){rtsLast={t:0,k:null};rtsAll(hit.j&&hit.j.r);return true;}rtsLast={t:performance.now(),k:hit.id};if(rtsBox){pSel.has(hit.id)?pSel.delete(hit.id):pSel.add(hit.id);}else{const only=pSel.has(hit.id)&&pSel.size===1;pSel.clear();if(!only)pSel.add(hit.id);}
  gorev=null;upSel=null;sfx('place');rtsBarUp();render();return true;}
 return rtsMove(p);}
function rtsBoxEnd(){const x1=Math.min(boxA.x,boxB.x),x2=Math.max(boxA.x,boxB.x),y1=Math.min(boxA.y,boxB.y),y2=Math.max(boxA.y,boxB.y),inn=a=>{const s=scr(a.x,a.y,30);return s.ok&&s.x>=x1&&s.x<=x2&&s.y>=y1&&s.y<=y2;};
 if(battle){const mine=myUnits(),got=mine.filter(inn);if(got.length){mine.forEach(a=>a.sl=false);got.forEach(a=>a.sl=true);}}
 else{const got=peaceUnits().filter(inn);if(got.length){pSel.clear();got.forEach(w=>pSel.add(w.id));gorev=null;upSel=null;render();}}
 sfx('place');rtsBarUp();}
function rtsBarUp(){const el=$('rtsbar');if(!el)return;const n=battle||S?rtsSelected().length:0;let h='';
 if(n)h=tr('<span>👥 {0} seçili · yere dokun: yürü{1} · birliğe iki kez dokun: aynı türün hepsi</span><button data-act="rtsall">👥 Hepsi</button><button data-act="rtsclr">✕ Bırak</button>',n,battle?tr(' · düşmana dokun: saldır'):'');
 else if(rtsBox)h=tr('<span>⬚ Parmağını sürükle: kutudakiler seçilir · birliğe dokun: seç · iki parmak: kaydır</span><button data-act="rtsall">👥 Hepsi</button><button data-act="rts">Kapat</button>');
 if(h!==rtsBarS){rtsBarS=h;el.innerHTML=tkH(h);el.style.display=h?'flex':'none';}const b=$('rtsbtn');if(b)b.classList.toggle('on',rtsBox);}
// ekran üstü: seçim halkaları, emir işareti, seçim kutusu (2B ve 3B için aynı)
function rtsOverlay(){if(S&&menuStep==='n7'&&GEOV===3){hrIsaret();return;}if(!S||menuStep)return;canalDraw3d();fogDraw();windDraw();cutMarks();mystDraw();wearDraw();battleOverlay();const sel=rtsSelected();
 for(const a of sel){const s=scr(a.x,a.y,0);if(!s.ok)continue;g.strokeStyle='#7dff5a';g.lineWidth=2.5;g.beginPath();g.ellipse(s.x,s.y+4,Math.max(10,18*cam.z),Math.max(5,8*cam.z),0,0,7);g.stroke();
  const o=a.ord||(a.tgt&&a.tgt.hp>0?a.tgt:null);if(o){const t=scr(o.x,o.y,0);if(t.ok){g.setLineDash([5,6]);line(s.x,s.y,t.x,t.y,1.5,a.tgt?'#ff8a7a99':'#c8ffb899');g.setLineDash([]);}}}
 if(rtsMark){rtsMark.t+=frameDt;const s=scr(rtsMark.x,rtsMark.y,0),k=rtsMark.t/.8;if(k>=1)rtsMark=null;else if(s.ok){g.globalAlpha=1-k;g.strokeStyle=rtsMark.c;g.lineWidth=3;g.beginPath();g.ellipse(s.x,s.y,10+k*26,5+k*12,0,0,7);g.stroke();g.globalAlpha=1;}}
 if(S.rally&&!battle&&count('kulube')){const s=scr(S.rally[0],S.rally[1],0);if(s.ok){line(s.x,s.y,s.x,s.y-26,2,'#5d4127');poly([[s.x,s.y-26],[s.x+16,s.y-21],[s.x,s.y-16]],'#ffd23f');}}
 if(arA&&arB){const sl=rtsSelected(),A=Math.atan2(arB.y-arA.y,arB.x-arA.x),a=scr(arA.x,arA.y,0),b=scr(arB.x,arB.y,0);
  if(sl.length)for(const d of formation(sl.length,arA,A)){const s=scr(d.x,d.y,0);if(s.ok){g.fillStyle='rgba(125,255,90,.35)';g.strokeStyle='#7dff5a';g.lineWidth=1.5;g.beginPath();g.ellipse(s.x,s.y,Math.max(8,14*cam.z),Math.max(4,6*cam.z),0,0,7);g.fill();g.stroke();}}
  if(a.ok&&b.ok){const ang=Math.atan2(b.y-a.y,b.x-a.x);line(a.x,a.y,b.x,b.y,4,'#7dff5a');poly([[b.x+Math.cos(ang)*14,b.y+Math.sin(ang)*14],[b.x+Math.cos(ang+2.4)*14,b.y+Math.sin(ang+2.4)*14],[b.x+Math.cos(ang-2.4)*14,b.y+Math.sin(ang-2.4)*14]],'#7dff5a');}}
 if(boxA&&boxB){g.fillStyle='rgba(125,255,90,.12)';g.fillRect(Math.min(boxA.x,boxB.x),Math.min(boxA.y,boxB.y),Math.abs(boxB.x-boxA.x),Math.abs(boxB.y-boxA.y));g.strokeStyle='#7dff5a';g.lineWidth=1.5;g.strokeRect(Math.min(boxA.x,boxB.x),Math.min(boxA.y,boxB.y),Math.abs(boxB.x-boxA.x),Math.abs(boxB.y-boxA.y));}
 rtsBarUp();}
// bir yapıya ya da eşyaya uzun basınca eline alınır: sürükle, bırak (ya da yeni yerine dokun). Birlikler ve köylüler alınmaz
let uzunT=false;function uzunBit(){uzunT=false;tapRoad=null;stopEdit();}
function uzunTut(p){if(!S||S.cevrim||battle||edit||pick||open||hallOpen||modalUp||rtsSelected().length)return false;let o=hitObj(p.x,p.y);if((!o||o.kind==='muhtar'||o.kind==='x'&&(PEOPLE.includes(entOf(o).k)||GUARDS.includes(entOf(o).k)))){const i=bldAt(p);o=i>=0?{kind:'b',i}:null;}if(!o||o.kind==='road')return false;
 edit=true;uzunT=true;sel=o;dragObj=o;upSel=null;gorev=null;sec=null;const c=posOf(o);dragOff={x:c.x-p.x,y:c.y-p.y};ghost={x:c.x,y:c.y};moved=0;msg='';sfx('place');try{navigator.vibrate&&navigator.vibrate(25);}catch(x){}render();return true;}
const touches=new Map();let gdrag=false,moved=0,pinch=0,pang=0,pmy=0,pmx=0,gmode=null,gd0=0,ga0=0,gy0=0;
cv.addEventListener('pointerdown',e=>{touches.set(e.pointerId,loc(e));if(touches.size===1)moved=0;else moved=99;pinch=0;dragObj=null;
 // yapı seçiliyken: hayaletin üstünden (ya da hayalet yokken) başlayan sürükleme yapıyı taşır, bırakınca kurulur; uzaktan başlayan harita kaydırır
 gdrag=false;if(pick&&!isRoad(pick)&&touches.size===1&&!edit&&!battle&&!menuStep){const q=loc(e);let sp=null;if(ghost){if(R3.active()){const r=R3.proj(ghost.x,0,ghost.y);if(r.ok)sp=r;}else sp={x:(ghost.x-cam.x)*cam.z+VW/2,y:(ghost.y-cam.y)*cam.z+VH/2};}gdrag=!sp||Math.hypot(sp.x-q.x,sp.y-q.y)<Math.max(70,60*cam.z);}boxA=rtsBox&&touches.size===1&&!edit&&!pick&&!menuStep?loc(e):null;boxB=null;
 // birlik seçme: basılı tutup sürüklemek kutu çizer (⬚ düğmesi gerekmez); seçim varken yerden sürüklemek hedefi ve dizilişin yönünü verir
 clearTimeout(lpT);arA=arB=null;if(touches.size===1&&S&&!edit&&!pick&&!menuStep&&!boxA&&!(battle&&battle.kind==='sea')&&S.dec===null&&!S.over){const q0=loc(e);
  const p0=world(e);lpT=setTimeout(()=>{if(touches.size===1&&moved<10&&!gdrag){if(uzunTut(p0))return;boxA=boxB=q0;arA=arB=null;try{navigator.vibrate&&navigator.vibrate(15);}catch(x){}}},380);}else if(touches.size>1)clearTimeout(lpT);
 if(edit&&touches.size===1){const p=world(e),o=hitObj(p.x,p.y);tapRoad=null;if(o){if(o.kind!=='road'){dragObj=o;sel=o;msg='';banner();}else if(sel&&sel.kind==='road'&&sel.i===o.i)dragObj=o;else if(!sel||sel.kind==='road')tapRoad=o;}if(dragObj){const c=posOf(dragObj);dragOff={x:c.x-p.x,y:c.y-p.y};}}try{cv.setPointerCapture(e.pointerId)}catch(x){}});
cv.addEventListener('pointermove',e=>{if(pick&&e.pointerType==='mouse')ghost=world(e);const t=touches.get(e.pointerId);if(!t)return;const q=loc(e),dx=q.x-t.x,dy=q.y-t.y;t.x=q.x;t.y=q.y;moved+=Math.abs(dx)+Math.abs(dy);
 if(gdrag&&touches.size===1){if(moved>=8){const w=world(e);ghost={x:w.x,y:w.y-(e.pointerType==='touch'?20/cam.z:0)};}return;}if(touches.size>1)gdrag=false;
 if(dragObj&&touches.size===1){if(moved>=8){const w=world(e);ghost={x:w.x+dragOff.x,y:w.y+dragOff.y};}return;}
 if(moved>=10)clearTimeout(lpT);
 if(boxA&&touches.size===1){if(moved>=8)boxB=q;return;}if(touches.size>1){boxA=boxB=null;arA=arB=null;clearTimeout(lpT);}
 if(arA&&touches.size===1){if(moved>=8)arB=world(e);return;}
 if(touches.size===1){if(R3.active()){const ox=cam.x,oy=cam.y;R3.pan(q.x-dx,q.y-dy,q.x,q.y);const mx=cam.x-ox,my_=cam.y-oy,L=Math.hypot(mx,my_),lim=Math.hypot(dx,dy)/cam.z*2.2+1;if(L>lim){cam.x=ox+mx*lim/L;cam.y=oy+my_*lim/L;}}else{cam.x-=dx/cam.z;cam.y-=dy/cam.z;}}
 else{const [a,b]=[...touches.values()],d=Math.hypot(a.x-b.x,a.y-b.y),an=Math.atan2(b.y-a.y,b.x-a.x),my=(a.y+b.y)/2;
  if(!pinch){gmode=null;gd0=d;ga0=an;gy0=my;}
  else{let da=an-pang;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;
   // hareket önce yakınlaştırmadır; döndürme ya da eğme ancak belirgin bir hareketle başlar ve parmaklar kalkana dek tek iş yapılır
   if(R3.active()&&!gmode){let ta=an-ga0;ta=Math.atan2(Math.sin(ta),Math.cos(ta));const zr=Math.abs(Math.log(d/(gd0||d)));
    if(zr>.12)gmode='z';else if(Math.abs(ta)>.35)gmode='r';else if(Math.abs(my-gy0)>55&&zr<.06)gmode='t';}
   if(!R3.active()||gmode!=='r'&&gmode!=='t'){cam.z*=d/pinch;const mx=(a.x+b.x)/2,dmx=mx-pmx,dmy=my-pmy;if(R3.active())R3.pan(mx-dmx,my-dmy,mx,my);else{cam.x-=dmx/cam.z;cam.y-=dmy/cam.z;}}else if(gmode==='r')R3.yawBy(da*.8);else R3.tiltBy((my-pmy)*.003);}
  pinch=d;pang=an;pmy=my;pmx=(a.x+b.x)/2;}clampCam();});
cv.addEventListener('pointerup',e=>{const had=touches.delete(e.pointerId);clearTimeout(lpT);
 if(had&&arA&&arB&&moved>=12){const a=arA,b=arB;arA=arB=null;pinch=0;if(Math.hypot(b.x-a.x,b.y-a.y)>4)rtsMove(a,Math.atan2(b.y-a.y,b.x-a.x));else rtsMove(a);return;}arA=arB=null;
 if(had&&gdrag&&moved>=12&&pick&&ghost){gdrag=false;pinch=0;const k=pick,g_=ghost;if(place(k,g_.x,g_.y)){if(!MANY(k)||why(k))pick=null;ghost=pick?{...g_}:null;}else ghost=g_;render();return;}gdrag=false;
 if(had&&boxA&&boxB&&moved>=12){rtsBoxEnd();boxA=boxB=null;pinch=0;return;}boxA=boxB=null;
 if(had&&moved<12&&rallyPick&&!battle){rallyPick=false;const p=world(e);S.rally=[Math.round(p.x),Math.round(p.y)];rtsMark={x:p.x,y:p.y,t:0,c:'#ffd23f'};say(tr('📍 Toplanma yeri seçildi'));sfx('place');save();pinch=0;return;}
 if(had&&moved<12&&!edit&&rtsTap(e)){pinch=0;return;}
 if(had&&edit&&!battle){const p=world(e);
  if(dragObj&&moved>=8){const o=dragObj;if(moveObj(o,p.x+dragOff.x,p.y+dragOff.y)){sfx('place');if(uzunT){uzunBit();pinch=0;return;}}}
  else if(moved<12&&tapRoad){sel=tapRoad;msg='';}
  else if(moved<12&&!dragObj&&sel){const o=sel;if(moveObj(o,p.x,p.y)){sel=null;if(uzunT){uzunBit();pinch=0;return;}}}
  dragObj=null;tapRoad=null;ghost=null;banner();pinch=0;return;}
 if(had&&moved<12&&S&&S.cevrim&&!menuStep){cvDokun(world(e));pinch=0;return;}
 if(had&&moved<12){if(e.pointerType!=='mouse')ghostUntil=performance.now()+350;const p=world(e),vw=!pick&&!battle&&S.dec===null&&menuStep!=='n7'?villagerAt(p,bldAt(p)>=0):null;if(!battle&&menuStep!=='n7'){gorev=null;sec=null;izle=null;}const hv=!vw&&!pick&&!battle&&S.dec===null&&!menuStep&&bldAt(p)<0?secAt(p):null;if(menuStep==='n7'){NG.home=[Math.round(p.x/10)*10,Math.round(p.y/10)*10];renderMenu();}else if(battle){const sl=battle.sel||'all';if(sl==='all'){battle.flag={x:p.x,y:p.y};battle.flags={};}else{(battle.flags??={})[sl]={x:p.x,y:p.y};}}else if(!pick&&S.dec===null&&mystAt(p)){mystDig(mystAt(p));upSel=null;open=false;render();}else if(vw){gorev=vw.j.v;upSel=null;open=false;hallOpen=false;vill=null;mkOpen=false;consSel=null;info=false;render();}else if(hv)secAc(hv);else if(!pick&&S.dec===null&&(near(p.x,p.y+10,hallPos(),66,62)||walkers.some(w=>w.j&&w.j.r==='istek'&&Math.hypot(p.x-w.x,p.y-w.y+24)<30))){hallOpen=true;upSel=null;vill=null;mkOpen=false;consSel=null;open=false;info=false;render();}else if(!pick&&S.dec===null&&S.cpos&&Math.hypot(p.x-S.cpos[0],p.y-S.cpos[1]+40)<Math.max(220,34/cam.z)){upSel=null;vill=null;mkOpen=true;open=false;hallOpen=false;info=false;render();}else if(!pick&&S.dec===null&&S.camp&&S.camp.alive&&Math.hypot(p.x-S.camp.x,p.y-S.camp.y)<Math.max(170,34/cam.z)){campOpen=true;upSel=null;vill=null;mkOpen=false;open=false;hallOpen=false;info=false;render();}else if(!pick&&S.dec===null&&RPOS.some(r=>Math.hypot(p.x-r.x,p.y-r.y)<Math.max(200,34/cam.z))){upSel=null;vill=RPOS.findIndex(r=>Math.hypot(p.x-r.x,p.y-r.y)<Math.max(200,34/cam.z));open=false;hallOpen=false;info=false;render();}else if(!pick&&S.dec===null&&(S.cons||[]).some(c=>near(p.x,p.y+8,c,62,48))){consSel=S.cons.findIndex(c=>near(p.x,p.y+8,c,62,48));upSel=null;vill=null;mkOpen=false;open=false;hallOpen=false;info=false;render();}else if(!pick&&S.dec===null&&!S.b.some((_,i)=>near(p.x,p.y+8,slot(i),62,48))&&resAt(p)){secAc({k:'kay',id:resAt(p).id});}else if(!pick&&S.dec===null){let hit=-1;for(let i=S.b.length-1;i>=0;i--)if(near(p.x,p.y+8,slot(i),62,48)){hit=i;break;}upSel=hit<0?null:hit;consSel=null;if(hit>=0){open=false;hallOpen=false;vill=null;mkOpen=false;consSel=null;info=false;eraOpen=false;}render();}else if(pick){const k=pick;if(place(k,p.x,p.y)){if(!isRoad(k)&&(!MANY(k)||why(k)))pick=null;ghost=null;render();}else ghost=p;}}pinch=0;});
cv.addEventListener('pointercancel',e=>{touches.delete(e.pointerId);gdrag=false;pinch=0;dragObj=null;ghost=null;boxA=boxB=null;arA=arB=null;clearTimeout(lpT);});
cv.addEventListener('wheel',e=>{e.preventDefault();kmYak(e.deltaY<0?1.12:1/1.12);},{passive:false});
// ---- köy karnesi: günlük kayıt, gelir hızı, çağ hedefi, ordu ve puan ----
function recHist(){S.hist??=[];S.hist.push({d:S.day,f:S.food|0,w:S.wood|0,g:S.gold|0,p:S.pop,h:S.happy,a:S.guards});if(S.hist.length>150)S.hist.shift();}
/* nextDay eklentisi: nextDay içinde birleşti */
function spark(a,c){if(a.length<2)return'<svg class="spk" viewBox="0 0 100 28"></svg>';const mn=Math.min(...a),mx=Math.max(...a),r=(mx-mn)||1;return'<svg class="spk" viewBox="0 0 100 28" preserveAspectRatio="none"><polyline fill="none" stroke="'+c+'" stroke-width="2" points="'+a.map((v,i)=>(i/(a.length-1)*100).toFixed(1)+','+(26-(v-mn)/r*24).toFixed(1)).join(' ')+'"/></svg>';}
function scores(){const lv=level();const e=Math.round((S.food+S.wood+S.gold)/10+S.pop*5),m=S.wins*50+S.taken.length*100+S.guards*10,t=Math.round(S.b.length*10+S.happy+(S.done||[]).length*15),k=lv*100+((S.arm||0)+(S.zrh||0))*50+Math.round(S.xp/10);return{e,m,t,k,all:e+m+t+k};}
function statsHtml(){if(!S||S.diff===null)return tr('<div class="row"><b>📊 Köy karnesi</b><button data-m="back">Geri ✕</button></div><p><small>Bir oyun açınca köy karnesi burada görünür.</small></p>');
 const H=S.hist||[],last=H.slice(-6),rate=k=>last.length<2?0:Math.round((last.at(-1)[k]-last[0][k])/(last.length-1)*10)/10,sg=v=>(v>0?'+':'')+v;
 const lv=level(),nx=ERAS[lv],xpL=nx?nx[2]:S.xp,xpP=nx?Math.min(100,Math.round(S.xp/xpL*100)):100,sc=scores();
 const row=(n,k,c,v)=>tr('<div class="srw"><span>{0}</span><b>{1}</b><em class="{2}">{3}/gün</em>{4}</div>',n,v,rate(k)<0?'neg':'pos',sg(rate(k)),spark(H.map(x=>x[k]),c));
 const un={};for(const e of S.x)if(GUARDS.includes(e.k))un[e.k]=(un[e.k]||0)+1;
 const army=Object.entries(un).map(([k,n])=>(TICO[k]||'🛡️')+' '+X[k][0]+' ×'+n).join(' · ')||tr('Henüz asker yok');
 const types={};for(const k of S.b)types[k]=(types[k]||0)+1;
 const bl=Object.entries(types).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,n])=>(B[k]?B[k].n:k)+' ×'+n).join(' · ');
 const bar=(n,v,c)=>'<div class="sbr"><span>'+n+'</span><i><u style="width:'+Math.min(100,v/Math.max(1,sc.all)*100*1.6)+'%;background:'+c+'"></u></i><b>'+v+'</b></div>';
 const nb=S.rv.map((v,i)=>'<span class="nbr">'+esc(rname(i))+' · 👥'+(v.pop|0)+' · 🛡️'+(v.guards|0)+(S.taken.includes(i)?tr(' · ✅ bağlı'):(S.ally||[]).includes(i)?tr(' · 🤝 müttefik'):S.peace.includes(i)?tr(' · 🕊 barış'):v.lord!=null?tr(' · bağlı'):'')+'</span>').join('');
 return tr('<div class="row"><b>📊 Köy karnesi · {0}</b><button data-m="back">Geri ✕</button></div><div class="sgrid"><div class="scard"><h4>Genel</h4>Gün <b>{1}</b> · Nüfus <b>{2}</b> · Yapı <b>{3}</b><br>Savaş zaferi <b>{4}</b> · Bağlanan <b>{5}/{6}</b><br>Başarım <b>{7}/{8}</b></div><div class="scard"><h4>Çağ hedefi · Çağ {9}</h4><div class="pbar"><i style="width:{10}%"></i></div>{11}</div><div class="scard wide"><h4>Ekonomi · son 5 günün ortalama hızı</h4>{12}{13}{14}{15}{16}</div><div class="scard"><h4>Ordu</h4>{17}<br><small>Asker {18} / kapasite {19}</small></div><div class="scard"><h4>Yapılar</h4><small>{20}</small></div><div class="scard wide"><h4>Puan · toplam {21}</h4>{22}{23}{24}{25}</div><div class="scard wide"><h4>Komşular</h4>{26}</div></div>',esc(S.koy||''),S.day,S.pop,S.b.length,S.wins,S.taken.length,RIVALS.length,(S.ach||[]).length,ACH.length,lv,xpP,nx?tr('{0}<br>Sonra ana binayı ({1}) büyüt.',hallGoals().map(g=>(g.ok?'✅':'⬜')+g.t+' '+g.cur+'/'+g.need).join(' · '),hallName()):tr('En son çağdasın'),row(tr('🌾 Erzak'),'f','#3f8a3f',S.food),row(tr('🪵 Odun'),'w','#8a5a2e',S.wood),row(tr('🪙 Altın'),'g','#c9a020',S.gold),row(tr('👥 Nüfus'),'p','#3f6e9c',S.pop),row(tr('😊 Mutluluk'),'h','#c2502f','%'+S.happy),army,S.guards,guardCap(),bl||'—',sc.all,bar(tr('💰 Ekonomi'),sc.e,'#c9a020'),bar(tr('⚔️ Askerî'),sc.m,'#b9472f'),bar(tr('🏛️ Toplum'),sc.t,'#3f8a3f'),bar(tr('🔬 Teknoloji'),sc.k,'#3f6e9c'),nb);}
function fit(){rotated=rotPref!==null?rotPref:touchDev&&innerHeight>innerWidth;$('app').classList.toggle('rot',rotated);const r={width:$('map').clientWidth,height:$('map').clientHeight};DPR=Math.min(gfxLow?1.5:3,devicePixelRatio||1);SPR=DPR>=2?3:2;VW=r.width;VH=r.height;cv.width=Math.round(VW*DPR);cv.height=Math.round(VH*DPR);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';clampCam();}
addEventListener('resize',()=>{fit();});
// iPhone yan dönerken genişlikle yüksekliği ayrı ayrı bildirir; ilk ölçüyle kalınırsa sahne esner. Gerçek ölçü sürekli denetlenir.
let olcuHazir=false;setTimeout(()=>{olcuHazir=true;olcuBak();},0);addEventListener('load',()=>{olcuHazir=true;olcuBak();});
function olcuBak(){if(!olcuHazir||typeof VW==='undefined'||!window.R3&&typeof R3==='undefined')return false;const m=$('map');if(!m||!m.clientWidth||!m.clientHeight||document.hidden)return false;const d=rotPref!==null?rotPref:touchDev&&innerHeight>innerWidth;if(m.clientWidth===VW&&m.clientHeight===VH&&d===rotated)return false;fit();if(typeof R3!=='undefined'&&R3.ok&&R3.resetQ&&(typeof kalS==='undefined'||kalS==='oto')&&!gfxLow)R3.resetQ();return true;}
try{new ResizeObserver(()=>olcuBak()).observe($('map'));}catch(e){}
for(const z of['orientationchange','pageshow','visibilitychange'])addEventListener(z,()=>{for(const t of[60,300,900,1800])setTimeout(olcuBak,t);});if(window.visualViewport)visualViewport.addEventListener('resize',()=>olcuBak());setInterval(olcuBak,700);
addEventListener('keydown',e=>{if(e.key===' '&&!menuStep&&!modalUp&&S.diff!==null&&!e.target.closest('input')){e.preventDefault();S.spd=S.spd?0:1;save();render();}});
let last=0,frameDt=0,nightA=-1,DAYTXT='',CLK='';
function nightDiv(a){a=Math.round(a*50)/50;if(a===nightA)return;nightA=a;const e=$('night');e.style.display=a>0?'block':'none';e.style.opacity=a;}
const dbar=$('dbar').firstChild;
// dt: canlandırma ve hareket için (en çok 0,05 sn); rdt: oyun saati gerçek zamanla aynı aksın diye (yavaş karede de geri kalmaz)
// TEK ZAMAN MODELİ: saat yalnız tickTime ile ilerler; gün daima DAYLEN'de biter. "Günü geçir" saati gün sonuna sarar (aradaki inşaat ve eğitimler tamamlanır), sonra aynı nextDay çalışır.
function tickTime(dt){if(S.cevrim){cvSaat();return;}dayT+=dt;checkWork();milTick();if(dayT>=DAYLEN)nextDay();}
function skipDay(){if(!S||battle||S.over||S.dec!==null||S.diff===null)return;dayT=DAYLEN;checkWork();for(let n=0;n<30&&S.mil&&S.mil.q&&S.mil.q[0]&&S.mil.q[0].end!=null&&gt()>=S.mil.q[0].end;n++)milTick();if(!battle&&S.dec===null)nextDay();else dayT=DAYLEN-1;}
// Kare sınırı: düşük grafikte 30 FPS, giriş menüsünde 20 FPS (ısınmayı ve pil tüketimini azaltır; oyun saati gerçek zamanla akmaya devam eder)
// 120 Hz ekranlı telefonda 60 kare yeter: pil ve ısınma yarıya iner
let rafT=0,rafD=16;
// iPhone ve iPad çekirdek ve bellek bilgisini eksik verir: zayıf cihaz sayılıp 30 kareye sabitlenmez
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
// Isınma: telefonda harita kaydırılırken ve savaşta 60, geri kalan zamanda 30 kare çizilir. Telefon ısınıp yavaşlarsa (ISI) bir süre her zaman düzenli 30 kare; çözünürlük değişmez.
const ISI={b:0,n:0,s:24e4,t:0};let sonDok=0;addEventListener('wheel',()=>{sonDok=performance.now();},{capture:true,passive:true});addEventListener('pointermove',()=>{if(touches.size)sonDok=performance.now();},{capture:true,passive:true});
function isiGir(){const n=performance.now();ISI.s=ISI.t&&n-ISI.b<12e4?Math.min(36e5,ISI.s*3):6e5;ISI.t=n;ISI.b=n+ISI.s;ISI.n++;}
const isiVar=()=>performance.now()<ISI.b;
// telefonda duran oyun ve örten pencere daha seyrek çizilir; yürüyüş kipi hep düzenli 30 karedir (parmak hep ekranda olduğu için sürekli 60 çizip ısıtıyordu)
const FPS_CAP=()=>menuStep&&menuStep!=='n7'?touchDev?20:30:touchDev&&!(typeof HT!=='undefined'&&HT.acik)&&S&&S.diff!==null&&!battle&&performance.now()-sonDok>1500&&(modalUp||!S.spd)?20:touchDev&&typeof R3!=='undefined'&&R3.kisi&&R3.kisi.on&&!(typeof HT!=='undefined'&&HT.acik)&&(typeof kalS==='undefined'||kalS!=='yuksek')?30:gfxLow&&!IOS?30:typeof HT!=='undefined'&&HT.acik?0:R3.and>2?30:!touchDev?0:isiVar()||R3.and>2/* zayıf Android: 60 ile 25 arasında gidip gelmek yerine hep düzenli 30 */?30:!battle&&performance.now()-sonDok>700&&(typeof kalS==='undefined'||kalS!=='yuksek')?30:rafD<9.5?60:0;
// Bir karede hata çıksa da oyun donmaz: sıradaki kare baştan istenir, hata kayda geçer (js/toplum.js hataYaz)
// üst üste kare çizilemezse boş ekran yerine nedeni görünür
let kareH=0;function kareUyar(e){const d=document.createElement('div');d.id='kareH';d.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:70;max-width:80%;background:#fbf0d0;border:3px solid #8a6434;border-radius:14px;padding:12px;font-size:14px';d.innerHTML='<b>'+tr('Oyun çizilemiyor')+'</b><p>'+tr('Köyün kayıtlı. Bu ekranın görüntüsünü geliştiriciye gönder.')+'<br><small>'+esc(String(e&&e.message||e).slice(0,160)+' · '+String(e&&e.stack||'').replace(/https?:\/\/[^ )]*\//g,'').slice(0,220)+' · '+(typeof SURUM==='undefined'?'':SURUM))+'</small></p><button>'+tr('Yeniden aç')+'</button>';d.querySelector('button').onclick=()=>location.reload();$('app').appendChild(d);}
function loop(t){requestAnimationFrame(loop);try{kare(t);if(last===t)kareH=0;}catch(e){if(++kareH===40&&!document.getElementById('kareH'))kareUyar(e);if(typeof hataYaz!=='undefined')hataYaz(e,'kare');else console.error(e);}}
function kare(t){if(rafT&&t-rafT>120&&t-rafT<4000&&!document.hidden&&typeof HIZ!=='undefined')hizTak(t-rafT);if(rafT&&t-rafT<100)rafD+=(t-rafT-rafD)*.05;rafT=t;{const cap=FPS_CAP();if(t<last)last=0;if(cap&&last&&t-last<1000/cap-3)return;}const dt=Math.min(.05,(t-last)/1000||0),rdt=Math.min(2,(t-last)/1000||0);last=t;time+=dt;frameDt=dt;
 if(battle){if(!document.hidden&&!menuStep)step(dt);}
 else if(!menuStep||menuStep==='n7'){updateFolk(dt);
  // zaman akışı: karar, pencere, düzenleme ya da sürükleme varken durur
  if(acct.state==='on'&&S.diff!==null&&!battle&&Date.now()-MP.pollAt>60000)mpPoll();
  if(S.spd&&!menuStep&&!modalUp&&!open&&!S.over&&S.dec===null&&S.diff!==null&&!edit&&!drag&&!document.hidden)tickTime(rdt*spdX()*nightMul());}
 dbar.style.width=Math.min(100,dayT/DAYLEN*100)+'%';
 if(DAYTXT){const c=clock();if(c!==CLK){CLK=c;const gn=$('day'),eu=gn.textContent.length;gn.textContent=tkH(DAYTXT.replace('{saat}',(darkness()>.5?(nightMul()>1&&S.spd?'🌙⏩ ':'🌙 '):'☀️ ')+c));/* yazı dolunca ya da boyu değişince altındaki düğmeler yeniden dizilir */if(gn.textContent.length!==eu&&window.MuhtarLayout)MuhtarLayout();}}
 if(menuStep&&menuStep!=='n7'){const lc=document.getElementById('lookcv');if(lc&&NG&&!(R3.look&&R3.look(lc,NG.look)))drawLook(lc,NG.look);/* ana menü görseli her yeri örter: arkadaki 3B sahne ilk karelerden sonra çizilmez, telefon boşuna ısınmaz */if(typeof mgOrt==='function'&&mgOrt());else if(!(R3.title&&R3.title())){R3.idle&&R3.idle();drawTitle();}}else if(typeof icKare!=='undefined'&&icKare()){}else if(R3.active()){R3.frame();nightDiv(darkness()*.1);}else{R3.idle&&R3.idle();draw();nightDiv(0);}}
function timeMigrate(){const all=f=>{for(const k of['cons','upq','tq','env','sqq'])for(const o of S[k]||[])f(o);f(S.hq);f(S.rq);f(S.sq);for(const o of(S.mil&&S.mil.q)||[])f(o);};
 if((S.tv||0)<2){const f=90/40;all(o=>{if(o&&typeof o.end==='number')o.end*=f;if(o&&typeof o.t0==='number')o.t0*=f;});if(S.dayT)S.dayT*=f;S.tv=2;}
 // 90 sn'lik günden 540 sn'lik güne: günün saati aynı kalır, süreli işlerin kalan süresi korunur
 // gün uzunluğu değişince: günün saati aynı kalır, süreli işlerin kalan süresi korunur (90 → 540 → 626 sn)
 const mv=(L0,v)=>{const f=DAYLEN/L0,d0=S.dayT||0,g0=(S.day-1)*L0+d0,d1=d0*f,sh=(S.day-1)*DAYLEN+d1-g0;all(o=>{if(o&&typeof o.end==='number')o.end+=sh;if(o&&typeof o.t0==='number')o.t0+=sh;});S.dayT=d1;S.tv=v;};
 if(S.tv===2)mv(90,4);else if(S.tv===3)mv(540,4);}
// ======== GELİŞME: araştırma ağacı, meslek seviyeleri, balıkçılık, ordu tesisleri, ada seferleri, şenlik ve afetler ========
// --- araştırma ağacı: [ad, simge, gereken meslek çağı (profAge), puan, altın, önceki araştırmalar, ne açar] ---
const RS={
 lonca:[tr('Esnaf loncası'),'🧵',2,20,40,[],tr('Kasap, marangoz, bakkal ve terzi meslekleri')],
 balik1:[tr('Ağ balıkçılığı'),'🎣',2,15,30,[],tr('Balıkçılar ağ atar: günde +1 balık, sazan ve turna')],
 yapi:[tr('Yapı ustalığı'),'🧱',3,30,60,['lonca'],tr('İnşaat ustası mesleği; yapılar %10 daha çabuk biter')],
 balik2:[tr('Kayık'),'🛶',4,35,80,['balik1'],tr('Göl ortasına açılan kayıklar: yayın balığı, levrek')],
 denizcilik:[tr('Denizcilik'),'⚓',4,40,100,['balik2'],tr('Denizci mesleği; gemiler +%10 güçlü, ticaret +1')],
 kent:[tr('Kent düzeni'),'🏛',5,45,120,['yapi'],tr('Bekçi/polis ve itfaiyeci meslekleri')],
 ordu:[tr('Düzenli ordu'),'🎖',6,60,200,['kent'],tr('Asker ve komutan meslekleri; Kara üssü')],
 balik3:[tr('Motorlu tekne'),'🚤',7,60,200,['balik2'],tr('Bol av ve değerli balıklar (mersin balığı)')],
 bilimN:[tr('Bilim akademisi'),'🔬',7,80,250,['kent'],tr('Bilim insanı mesleği; araştırma hızlanır')],
 zirh:[tr('Zırhlı birlikler'),'🛡',7,90,300,['ordu'],tr('Kara üssünde tank üretimi')],
 dzkuvvet:[tr('Deniz kuvvetleri'),'🚢',7,90,300,['denizcilik','ordu'],tr('Deniz üssü: savaş gemileri geliştirilir')],
 havacilik:[tr('Havacılık'),'✈️',8,120,400,['bilimN','ordu'],tr('Pilot mesleği, havaalanı ve savaş uçakları')],
 hsavunma:[tr('Hava savunma'),'📡',8,100,350,['havacilik'],tr('Hava savunma bataryası: baskında ve hava savaşında')],
 tekno:[tr('Yüksek teknoloji'),'💻',8,140,500,['bilimN'],tr('Teknoloji uzmanı mesleği')],
 adasefer:[tr('Ada seferleri'),'🏝',8,150,600,['zirh','havacilik'],tr('Uzak adalarda kara, hava ve deniz savaşları')]};
// Mağaradan Yıldızlara'da tarih sırasıyla ilk buluşlar (öbür biçimlerde gizli ve gerekmez)
{const E={canak:[tr('Çanak çömlek'),'🏺',2,10,10,[],tr('Erzak kaplarda saklanır: bozulma %15 azalır'),'cag'],dokuma:[tr('Dokumacılık'),'🧶',2,12,15,[],tr('Yün ve keten dokunur: kışın her gün +1 mutluluk'),'cag'],
 tekerlek:[tr('Tekerlek'),'☸️',3,20,30,['canak'],tr('Kağnı, katır arabası ve bütün tekerlekli araçlar açılır'),'cag'],bakirN:[tr('Bakır işleme'),'🟤',3,18,25,[],tr('Bakır ve kalay ocakları; ilk metal aletler'),'cag'],
 tunc:[tr('Tunç dökümü'),'🔔',3,30,40,['bakirN'],tr('Bakır + kalay = tunç: askerler +%12 güçlü (8 bakır, 8 kalay harcar)'),'cag'],demirN:[tr('Demir işleme'),'⚒️',4,40,60,['tunc'],tr('Demir madeni açılır; demir silahlar: askerler +%12 güçlü'),'cag']};
 const old=Object.keys(RS).map(k=>[k,RS[k]]);for(const[k]of old)delete RS[k];Object.assign(RS,E);for(const[k,v]of old)RS[k]=v;}
const rsVis=id=>!RS[id][7]||cag();
const WHEEL=k=>VEH[k]&&k!=='saban'&&k!=='drone';
const rsGate=k=>cag()&&(WHEEL(k)&&!rsHas('tekerlek')?'tekerlek':(k==='bakirocak'||k==='kalayocak')&&!rsHas('bakirN')?'bakirN':k==='madenocak'&&!rsHas('demirN')?'demirN':'');
const rsHas=id=>!!(S&&S.rs&&S.rs.done.includes(id));
const rsTxt=id=>RS[id][1]+' '+RS[id][0];
function rsPts(){// 1 eklenti bu fonksiyonda birleşti
const rsPts$0=()=>{let p=1;for(const a of S.asg||[]){if(a.hs)continue;/* hasta araştırmaz */const L=plv(a);if(a.j==='f:katip')p+=L;else if(a.j==='f:bilim')p+=3*L;else if(a.j==='f:teknoloji')p+=2*L;else if(a.j==='f:yazilim')p+=1;}
 return p+2*count('medrese')+count('okul')+(rsHas('bilimN')?1:0);};
const rsPts$1=()=>{return rsPts$0()+Math.floor(S.pop/15)+Math.floor(ttE('rs'))+S.b.reduce((n,k,i)=>n+(k==='arastirma'?Math.round(2*mult(lvOf(i))*modMul(i)):0),0);};
return rsPts$1(...arguments);}
function rsStart(id){// 1 eklenti bu fonksiyonda birleşti
const rsStart$0=(id)=>{const w=rsWhy(id);if(w){say(w);return;}S.gold-=RS[id][4];if(id==='tunc'){S.bakir-=8;S.kalay-=8;}S.rs.cur=id;S.rs.got=Math.min(RS[id][3],S.rs.bank||0);S.rs.bank=0;S.news=tr('🔬 Araştırma başladı: {0}.',rsTxt(id));sfx('place');save();render();};
const rsStart$1=(id)=>{const had=S.rs.cur;rsStart$0(id);if(!had&&S.rs.cur===id){const c=TTRES(id);if(c)for(const[r,v]of Object.entries(c))S[r]-=v;S.rs.q=(S.rs.q||[]).filter(x=>x!==id);}};
return rsStart$1(...arguments);}
function rsDay(msg){// 1 eklenti bu fonksiyonda birleşti
const rsDay$0=(msg)=>{const p=rsPts();if(!S.rs.cur){S.rs.bank=Math.min(40,(S.rs.bank||0)+p);return;}S.rs.got+=p;const r=RS[S.rs.cur];
 if(S.rs.got>=r[3]){S.rs.done.push(S.rs.cur);msg.push(tr('🔬 Araştırma tamam: {0} — {1}.',rsTxt(S.rs.cur),r[6]));addXp(20+r[3]);S.rs.cur=null;S.rs.got=0;applyProf();}};
const rsDay$1=(msg)=>{ttNext(msg);const n=S.rs.done.length;rsDay$0(msg);if(S.rs.done.length>n){const id=S.rs.done[S.rs.done.length-1];histAdd((MILE[RS[id][2]]===id?tr('🌟 Çığır açan buluş: '):tr('💡 Buluş: '))+RS[id][0]+(TT[id]?' — '+ttDesc(id):''));ttNext(msg);}};
return rsDay$1(...arguments);}
// --- yeni meslekler: [ilk çağ, adlar, iş], gereken araştırma, gelir, ihtiyaç ---
Object.assign(PROF,{
 kasap:[2,[[2,tr('Kasap')]],tr('hayvanlardan et işler: erzak ve altın')],marangoz:[2,[[2,tr('Marangoz')],[7,tr('Mobilya ustası')]],tr('odundan eşya yapar: altın')],
 bakkal:[3,[[3,tr('Bakkal')],[8,tr('Market sahibi')]],tr('köye mal satar: altın, mutluluk')],terzi:[3,[[3,tr('Terzi')],[8,tr('Konfeksiyoncu')]],tr('giysi diker: altın, kışın mutluluk')],
 insaat:[3,[[3,tr('Duvarcı')],[6,tr('İnşaat ustası')]],tr('yapıları hızlandırır')],polis:[5,[[5,tr('Bekçi')],[7,tr('Polis')]],tr('hırsızlığı önler, güven verir')],
 itfaiye:[5,[[5,tr('Tulumbacı')],[7,tr('İtfaiyeci')]],tr('yangını söndürür, afet zararını azaltır')],denizci:[4,[[4,tr('Denizci')]],tr('gemileri güçlendirir; denizsiz haritada balığa çıkar')],
 asker:[6,[[6,tr('Asker')]],tr('ordu talimi: birlikler daha sert vurur')],komutan:[6,[[6,tr('Komutan')],[9,tr('General')]],tr('savaşta birliklere can ve güç verir')],
 bilim:[7,[[7,tr('Bilim insanı')]],tr('araştırma yapar: çok puan')],teknoloji:[8,[[8,tr('Teknoloji uzmanı')]],tr('yüksek teknoloji: altın ve araştırma')],pilot:[8,[[8,tr('Pilot')]],tr('savaş uçağı kullanır (uçak başına bir pilot)')]});
PROF.balik[2]=tr('gölden, çaydan, nehirden balık tutar');ROLES.balik[1]=tr('balık tutuyor');PROF.tamirci[1]=[[7,tr('Tamirci')],[8,tr('Teknisyen')],[9,tr('Robot teknisyeni')]];
const PROFRS={kasap:'lonca',marangoz:'lonca',bakkal:'lonca',terzi:'lonca',insaat:'yapi',polis:'kent',itfaiye:'kent',denizci:'denizcilik',asker:'ordu',komutan:'ordu',bilim:'bilimN',teknoloji:'tekno',pilot:'havacilik'};
for(const k in PROF)if(!FREEJ0.includes(k))FREEJ0.push(k);
Object.assign(ROLES,{kasap:[tr('Kasap'),tr('et işliyor'),'#b8543a'],marangoz:[tr('Marangoz'),tr('tezgâhta rende çekiyor'),'#9a6a3a'],bakkal:[tr('Bakkal'),tr('dükkânında'),'#5a7a4a'],terzi:[tr('Terzi'),tr('dikiş dikiyor'),'#8a4a7a'],
 insaat:[tr('Duvarcı'),tr('duvar örüyor'),'#c08a3a'],polis:[tr('Bekçi'),'devriyede','#2f3d6c'],itfaiye:[tr('Tulumbacı'),tr('yangın kulesinde'),'#c0392b'],denizci:[tr('Denizci'),tr('halat sarıyor'),'#2f5a8a'],
 asker:[tr('Asker'),tr('talim yapıyor'),'#4f6b3a'],komutan:[tr('Komutan'),tr('ordunun başında'),'#3f4a2a'],bilim:[tr('Bilim insanı'),tr('deney yapıyor'),'#eeeeec'],teknoloji:[tr('Teknoloji uzmanı'),tr('sistem kuruyor'),'#2f3d5c'],pilot:[tr('Pilot'),tr('uçuş eğitiminde'),'#5a6a7a']});
// meslek seviyesi: çırak → kalfa → usta (aynı işte geçen günle)
const PLV=[tr('Çırak'),tr('Kalfa'),tr('Usta')];
const plv=a=>a&&a.pj===a.j?(a.px>=30?3:a.px>=10?2:1):1;
const PINFO={topla:[tr('+1 odun/gün'),''],balik:[tr('balık tutar (balık türleri)'),''],firin:[tr('+1 erzak'),''],su:[tr('+1 erzak'),''],av:[tr('+1 erzak'),''],sifaci:[tr('salgını önler, +mutluluk'),''],zanaat:[tr('+2..5 altın'),''],katip:[tr('+6 puan, +1 araştırma'),''],
 tamirci:[tr('araç başına +2 altın'),tr('araç')],kervan:[tr('+3..5 altın'),tr('pazar ile fazla')],ozan:[tr('+1 mutluluk'),''],harita:[tr('yapılar hızlı, +3 puan'),''],yazilim:[tr('+10 altın, +1 araştırma'),''],astronot:[tr('+25 puan'),''],
 kasap:[tr('+3 erzak, +1 altın'),tr('ahır')],marangoz:[tr('2 odun → +5 altın'),tr('2 odun/gün')],bakkal:[tr('+3 altın, +mutluluk'),'pazar'],terzi:[tr('+3 altın, kışın +1 mutluluk'),tr('1 altınlık kumaş')],insaat:[tr('yapılar %8 hızlı'),''],
 polis:[tr('hırsızlığı önler, +mutluluk'),''],itfaiye:[tr('yangın ve afet zararı azalır'),''],denizci:[tr('gemi gücü +%10, +1 ticaret'),tr('liman (yoksa balığa çıkar)')],asker:[tr('birlik vuruşu +%5'),''],komutan:[tr('birlik canı ve gücü +%8'),''],
 bilim:[tr('+3 araştırma, +8 puan'),''],teknoloji:[tr('+8 altın, +2 araştırma'),''],pilot:[tr('uçak başına bir pilot'),tr('havaalanı')]};
function pneedWhy(r){if(r==='kasap'&&!count('ahir')&&!count('buyukahir')&&!count('barinak'))return tr('ahır yok');if(r==='marangoz'&&S.wood<2)return tr('odun yok');if(r==='bakkal'&&!count('pazar'))return tr('pazar yok');if(r==='terzi'&&S.gold<1)return tr('kumaş alacak altın yok');if(r==='pilot'&&!count('havaalani'))return tr('havaalanı yok');if(r==='tamirci'&&!S.x.some(e=>VEH[e.k]))return tr('araç yok');return'';}
// işinin başında olanlar: hasta yatan sayılmaz (ekrandaki kişi sayıları için profN)
const isN=r=>(S.asg||[]).filter(a=>a.j==='f:'+r&&!a.hs).length,profN=r=>(S.asg||[]).filter(a=>a.j==='f:'+r).length,profLv=r=>(S.asg||[]).filter(a=>a.j==='f:'+r&&!a.hs).reduce((n,a)=>n+plv(a),0);
function profDay(msg){let gold=0,food=0,hap=0,xp=0;const LM=[0,1,1.3,1.6];
 for(const a of S.asg||[]){if(a.j[0]!=='f')continue;if(a.pj!==a.j){a.pj=a.j;a.px=0;}const was=plv(a);a.px=(a.px||0)+1;if(plv(a)>was&&Math.random()<.5)msg.push(tr('🎓 {0} artık {1} {2}.',vName(a.id),PLV[plv(a)-1].toLocaleLowerCase('tr-TR'),ROLES[a.j.slice(2)][0].toLocaleLowerCase('tr-TR')));
  const r=a.j.slice(2),L=plv(a),m=LM[L];if(pneedWhy(r))continue;
  if(['zanaat','kervan','yazilim','tamirci'].includes(r))gold+=L-1;else if(['topla','firin','su','av'].includes(r))food+=L-1;
  if(r==='kasap'){food+=3*m;gold+=m;}else if(r==='marangoz'){S.wood-=2;gold+=5*m;}else if(r==='bakkal'){gold+=3*m;hap+=.4;}else if(r==='terzi'){S.gold-=1;gold+=3*m;if(season()===3)hap+=1;}
  else if(r==='polis')hap+=.5;else if(r==='bilim')xp+=8*m;else if(r==='teknoloji')gold+=8*m;else if(r==='denizci'&&!count('liman'))food+=m;}
 S.gold+=Math.round(gold);if(food)addFood('balik',Math.round(food));S.happy+=Math.min(4,Math.round(hap));if(xp)addXp(Math.round(xp));}
// --- balıkçılık: türler [ad, nerede, donanım seviyesi, fiyat] ---
const FISH={sazan:[tr('Sazan'),['gol','cay','nehir'],1,3],alabalik:[tr('Alabalık'),['cay','nehir'],1,5],kefal:[tr('Kefal'),['deniz'],1,4],turna:[tr('Turna balığı'),['gol'],2,8],levrek:[tr('Levrek'),['deniz','gol'],2,9],
 yayin:[tr('Yayın balığı'),['nehir','gol'],3,14],palamut:[tr('Palamut'),['deniz'],2,10],kalkan:[tr('Kalkan'),['deniz'],3,18],mersin:[tr('Mersin balığı'),['nehir','deniz'],4,32]};
const GEAR=[tr('Olta'),tr('Ağ'),tr('Kayık'),tr('Motorlu tekne')];
const fishLv=()=>1+(rsHas('balik1')?1:0)+(rsHas('balik2')?1:0)+(rsHas('balik3')?1:0);
function fishWaters(){const w=new Set();for(const q of fishSpots())if(Math.hypot(q.x-HOME.x,q.y-HOME.y)<3200||q.k==='deniz')w.add(q.k);if(!w.size)w.add('cay');return[...w];}
function fishers(){return(S.asg||[]).filter(a=>!a.hs&&(a.j==='f:balik'||a.j==='f:denizci'&&!count('liman'))).length+nx('balikci');}
function fishDay(msg){const n=fishers();if(!n)return;const L=fishLv(),W=fishWaters(),pool=Object.keys(FISH).filter(k=>FISH[k][2]<=L&&FISH[k][1].some(x=>W.includes(x)));if(!pool.length)return;
 const per=1+(L>=2?1:0)+(L>=4?1:0);let got=0,rare=null;const tot=()=>Object.values(S.fsh).reduce((a,b)=>a+b,0);
 for(let i=0;i<Math.round(n*per*(S.wx==='sis'?.7:1)*fishMul())&&tot()<fishCap();i++){const w=pool.map(k=>1/FISH[k][2]**1.3),s=w.reduce((a,b)=>a+b,0);let r=Math.random()*s,k=pool[0];for(let j=0;j<pool.length;j++){r-=w[j];if(r<=0){k=pool[j];break;}}
  S.fsh[k]=(S.fsh[k]||0)+1;got++;if(FISH[k][2]>=3)rare=k;}
 if(rare&&Math.random()<.5)msg.push(tr('🎣 Balıkçılar bir {0} yakaladı!',FISH[rare][0].toLocaleLowerCase('tr-TR')));
 if(S.fq&&S.day>S.fq.until){msg.push(tr('🎣 {0} balık siparişinden vazgeçti.',S.fq.who));S.fq=null;}
 if(!S.fq&&S.day%4===0&&Math.random()<.7){const k=pool[Math.floor(Math.random()*pool.length)],q=2+Math.floor(Math.random()*4)+(FISH[k][2]>2?0:2),who=[tr('Lokanta'),tr('Kervansaray'),tr('Çarşı'),tr('Konak'),tr('Aşevi')][Math.floor(Math.random()*5)];
  S.fq={k,n:q,who,gold:Math.round(q*FISH[k][3]*1.8)+10,until:S.day+6};msg.push(tr('🎣 Yeni balık siparişi: {0} {1} {2} istiyor (+{3} altın).',who,q,FISH[k][0].toLocaleLowerCase('tr-TR'),S.fq.gold));}}
const fishCap=()=>40+30*(count('kiler')+count('ambar'))+20*count('liman');
const fishPrice=k=>Math.max(1,Math.round(FISH[k][3]*[1.1,1,.9,1.3][season()]*(S.kok==='tuccar'?1.15:1)));
function fishSell(k){const ks=k==='all'?Object.keys(S.fsh):[k];let g=0;for(const x of ks){const n=S.fsh[x]||0;g+=n*fishPrice(x);S.fsh[x]=0;}if(!g)return;S.gold+=g;S.news=tr('🐟 Balık halinde satış: +{0} altın.',g);sfx('chime');save();render();}
function fishDeliver(){const q=S.fq;if(!q||(S.fsh[q.k]||0)<q.n)return;S.fsh[q.k]-=q.n;S.gold+=q.gold;S.happy=Math.min(100,S.happy+3);addXp(15);S.fishQ=(S.fishQ||0)+1;S.news=tr('🎣 {0} siparişi teslim edildi: +{1} altın.',q.who,q.gold);S.fq=null;sfx('win');save();render();}
function fishHtml(){const L=fishLv(),W=fishWaters(),n=fishers(),tot=Object.values(S.fsh).reduce((a,b)=>a+b,0);
 const WN={gol:tr('göl'),cay:tr('çay'),nehir:'nehir',deniz:'deniz'};
 let h=tr('<div class="row"><b>🎣 Balıkçılık · {0}</b><button data-act="fishclose">Kapat ✕</button></div><p>Balıkçı: <b>{1}</b> · sular: {2} · ambar {3}/{4} · 🐟 sudaki stok <b>%{5}</b>{6}<br><small>Balıkçıları 👷 Görevler’den ver ya da Köy sekmesinden balıkçı yerleştir. Donanım araştırmayla gelişir: {7}</small></p>',GEAR[L-1],n,W.map(w=>WN[w]).join(', '),tot,fishCap(),Math.round(S.fstk??80),(S.fstk??80)<30?tr(' (az: dinlendir)'):'',GEAR.map((g,i)=>(i<L?'✅ ':'🔒 ')+g).join(' · '));
 if(S.fq){const q=S.fq,have=S.fsh[q.k]||0;h+=tr('<p>📜 <b>Sipariş:</b> {0} {1} {2} istiyor · sende {3} · {4} gün kaldı <button data-act="fishq" {5}>Teslim et · +{6} altın</button></p>',q.who,q.n,FISH[q.k][0].toLocaleLowerCase('tr-TR'),have,q.until-S.day,have<q.n?'disabled':'',q.gold);}
 h+='<div class="cols">'+Object.keys(FISH).map(k=>{const f=FISH[k],ok=f[2]<=L&&f[1].some(x=>W.includes(x)),c=S.fsh[k]||0;return tr('<div class="row"><span>{0}<b>{1}</b> · {2} tane<br><small>{3} · {4} gerekir · tanesi {5} altın</small></span>{6}</div>',ok?'🐟 ':'🔒 ',f[0],c,f[1].map(x=>WN[x]).join('/'),GEAR[f[2]-1],fishPrice(k),c?tr('<button data-fs="{0}">Sat · +{1}</button>',k,c*fishPrice(k)):'');}).join('')+'</div>';
 if(tot)h+=tr('<button class="choice" data-fs="all"><b>Hepsini sat</b></button>');return h;}
// --- ordu tesisleri, tank ve uçak, gemi geliştirme ---
Object.assign(B,{karaus:{n:tr('Kara üssü'),d:tr('Asker talim alanı ve tank garajı: tank üretilir, ada seferinde kara gücü'),o:120,a:200,t:150,w:0,rs:'ordu'},
 havaalani:{n:tr('Havaalanı'),d:tr('Pist ve hangar: savaş uçağı üretilir (uçak başına bir pilot)'),o:80,a:350,t:200,w:0,rs:'havacilik'},
 hsav:{n:tr('Hava savunma'),d:tr('Batarya: baskında saldıranları vurur, hava savaşında uçak düşürür'),o:40,a:220,t:120,w:0,rs:'hsavunma'},
 denizus:{n:tr('Deniz üssü'),d:tr('Savaş gemileri geliştirilir (+%15 güç her seviye); deniz seferleri'),o:150,a:300,t:150,w:0,rs:'dzkuvvet'}});
CAT.savas.push('karaus','havaalani','hsav','denizus');Object.assign(ONE,{karaus:1,havaalani:1,hsav:2,denizus:1});
Object.assign(ERA_OF,{karaus:3,havaalani:4,hsav:4,denizus:3});Object.assign(AGE_OF,{karaus:7,havaalani:8,hsav:8,denizus:6});
Object.assign(STATS,{tank:[420,34,230,58,1.15],ucak:[200,28,210,175,.8],hsv:[300,24,330,0,.85],siper:[480,18,240,0,1]});
const MILU={tank:{n:tr('Tank'),e:'🛡',cost:{gold:120,maden:30},b:'karaus',rs:'zirh',t:30,cap:()=>3*sumF('karaus')},ucak:{n:tr('Savaş uçağı'),e:'✈️',cost:{gold:200,maden:20},b:'havaalani',rs:'havacilik',t:40,cap:()=>Math.min(3*sumF('havaalani'),isN('pilot'))}};
function milWhy(k){const u=MILU[k];if(!rsHas(u.rs))return tr('🔬 {0} araştırması',RS[u.rs][0]);if(!count(u.b))return tr('Önce {0} kur',B[u.b].n.toLocaleLowerCase('tr-TR'));if(k==='ucak'&&!isN('pilot'))return tr('Pilot yok (👷 Görevler)');
 if((S.mil[k]||0)+(S.mil.q||[]).filter(q=>q.k===k).length>=u.cap())return tr('Yer yok ({0})',u.cap());if((S.mil.q||[]).length>=4)return tr('Sıra dolu');for(const[r,v]of Object.entries(u.cost))if((S[r]||0)<v)return tr('{0} yetmiyor',RES[r]);return'';}
function milBuild(k){const w=milWhy(k);if(w){say(w);return;}for(const[r,v]of Object.entries(MILU[k].cost))S[r]-=v;S.mil.q.push({k,tot:MILU[k].t,end:S.mil.q.length?null:gt()+MILU[k].t});S.news=tr('{0} {1} üretime alındı.',MILU[k].e,MILU[k].n);sfx('place');save();render();}
function milTick(){const q=S.mil&&S.mil.q&&S.mil.q[0];if(!q)return;if(q.end==null)q.end=gt()+q.tot;if(gt()>=q.end){S.mil.q.shift();S.mil[q.k]=(S.mil[q.k]||0)+1;if(S.mil.q[0])S.mil.q[0].end=gt()+S.mil.q[0].tot;S.news=tr('{0} {1} hazır.',MILU[q.k].e,MILU[q.k].n);addXp(8);save();render();}}
const shipUpCost=()=>150*((S.shipLv||0)+1);
function shipUp(){if(!count('denizus')||(S.shipLv||0)>=3*sumF('denizus')||(S.shipLv||0)>=6||S.gold<shipUpCost())return;S.gold-=shipUpCost();S.shipLv=(S.shipLv||0)+1;S.news=tr('🚢 Donanma geliştirildi: gemiler +%{0} güçlü.',15*S.shipLv);sfx('win');save();render();}
// --- ada seferleri: çok yüksek seviyede uzak adalarla savaş ---
const ISLES=[[tr('Kuzey Adası'),'kara',5,tr('Kıyıdaki siperleri ve tankları alt et')],[tr('Bulut Adası'),'hava',4,tr('Hava savunmasını ve uçaklarını düşür')],[tr('Fırtına Adası'),'deniz',4,tr('Donanmasını batır (yalnız denizli haritada)')],
 [tr('Volkan Adası'),'kara',10,tr('Dağ eteğindeki üsleri ele geçir')],[tr('Kartal Adası'),'hava',7,tr('Göklerin efendisini yen')],[tr('Son Kale'),'kara',14,tr('Adaların en güçlü kalesi')]];
const isleOK=()=>rsHas('adasefer')&&profAge()>=8;
function isleWhy(i){const I=ISLES[i];if(!isleOK())return tr('🔬 Ada seferleri araştırması (en ileri çağ)');if(S.isl.won.includes(i))return tr('Fethedildi');if(I[1]==='deniz'&&!SEA())return tr('Yalnız Kıyı ve takımada haritasında');{let j=i-1;while(j>=0&&ISLES[j][1]==='deniz'&&!SEA())j--;if(j>=0&&!S.isl.won.includes(j))return tr('Önce {0}',ISLES[j][0]);}
 if(I[1]==='deniz'){if(!SEA())return tr('Yalnız Kıyı ve takımada haritasında');if(!warships())return tr('Savaş gemisi gerekir');}
 if(I[1]==='hava'&&!(S.mil.ucak||0))return tr('Savaş uçağı gerekir');if(I[1]==='kara'&&!(S.mil.tank||0)&&S.guards<4)return tr('Tank ya da en az 4 asker gerekir');if(S.day<(S.isl.next||0))return tr('Ordu dinleniyor: {0} gün',S.isl.next-S.day);return'';}
const isleRew=i=>({gold:150+i*120,xp:120+i*60});
function islePt(){let best=null,bs=-1;for(let x=X0+900;x<X1-900;x+=250)for(let y=Y0+700;y<Y1-500;y+=250){if(!land(x,y)||geoNear(x,y,300)||wetAt(x,y)||(GEOV===3?c3Yak(x,y,350)||!sameCont({x,y}):Math.abs(x-riverX(y))<400))continue;let dm=Math.hypot(x-HOME.x,y-HOME.y);for(const r of RPOS)dm=Math.min(dm,Math.hypot(x-r.x,y-r.y));if(S.cpos)dm=Math.min(dm,Math.hypot(x-S.cpos[0],y-S.cpos[1]));if(S.camp&&S.camp.alive)dm=Math.min(dm,Math.hypot(x-S.camp.x,y-S.camp.y));if(dm>bs){bs=dm;best={x,y};}}return best||{x:HOME.x+1500,y:HOME.y};}
function startIsle(i){const w=isleWhy(i);if(w||battle){say(w||tr('Savaş sürüyor'));return;}const I=ISLES[i];open=false;milOpen=false;undo=null;pick=null;ghost=null;
 if(I[1]==='deniz'){startBattle('sea',I[2]+Math.floor(i/2),undefined,{etype:i>3?'muhrip':'kalyon'});if(battle)battle.isle=i;S.news=tr('🏝 {0} seferi: donanma açıldı!',I[0]);render();return;}
 const at=islePt(),u=[];battle_={rival:undefined};const sc=1+.12*i;
 if(I[1]==='kara'){let k=0;for(const e of S.x){if(!GUARDS.includes(e.k))continue;u.push(unit(0,e.k,at.x-260+(k%6)*44,at.y+180+Math.floor(k/6)*40,e.id));k++;}
  for(let j=0;j<(S.mil.tank||0);j++){const a=unit(0,'tank',at.x-200+j*70,at.y+120);a.mil='tank';u.push(a);}
  for(let j=0;j<I[2];j++){const t=j===0?'siper':j%5===4?'tank':i>=3&&j%3===2?'robot':'asker',a=unit(1,t,at.x-220+(j%7)*70+rand(-20,20),at.y-200-Math.floor(j/7)*60);a.hp*=sc;a.max*=sc;a.dmg*=sc;u.push(a);}}
 else{for(let j=0;j<(S.mil.ucak||0);j++){const a=unit(0,'ucak',at.x-180+j*60,at.y+200);a.mil='ucak';u.push(a);}
  for(let j=0;j<I[2];j++){const t=j%3===0?'hsv':'ucak',a=unit(1,t,at.x-200+(j%6)*80,at.y-220-Math.floor(j/6)*70);a.hp*=sc;a.max*=sc;a.dmg*=sc;u.push(a);}}
 for(const a of u)if(!dry(a.x,a.y)&&a.type!=='ucak'){const q=dryNear(a);a.x=q.x;a.y=q.y;}
 battle={kind:'isle',isle:i,u,flag:null,t:0,nara:0,used:false,shots:[],n:I[2],at};focus({x:at.x,y:at.y},.6);sfx('horn');S.news=tr('🏝 {0} seferi başladı: {1}.',I[0],I[3]);render();}
function isleFinish(W,win){const i=W.isle,I=ISLES[i],msg=[];
 const lostT=W.u.filter(a=>a.side===0&&a.hp<=0&&a.mil==='tank').length,lostP=W.u.filter(a=>a.side===0&&a.hp<=0&&a.mil==='ucak').length;S.mil.tank=Math.max(0,(S.mil.tank||0)-lostT);S.mil.ucak=Math.max(0,(S.mil.ucak||0)-lostP);
 const dead=W.u.filter(a=>a.side===0&&a.hp<=0&&a.id&&GUARDS.includes(a.type)),gone=Math.ceil(dead.length/2),out=dead.slice(0,gone).map(a=>a.id);S.x=S.x.filter(e=>!out.includes(e.id));S.guards=Math.max(0,S.guards-gone);S.pop=Math.max(3,S.pop-gone);
 if(W.kind==='sea'){const ids=W.u.filter(a=>a.side===0&&a.hp<=0).map(a=>a.id);S.ships=(S.ships||[]).filter(s=>!ids.includes(s.id));}
 if(lostT)msg.push(lostT+tr(' tank kaybedildi.'));if(lostP)msg.push(tr('{0} uçak düştü.',lostP));if(gone)msg.push(tr('{0} asker şehit düştü.',gone));
 if(win){const r=isleRew(i);S.isl.won.push(i);S.gold+=r.gold;addXp(r.xp);S.happy=Math.min(100,S.happy+10);S.wins++;msg.unshift(tr('🏝 {0} fethedildi! +{1} altın; ada her gün {2} altın gönderecek.',I[0],r.gold,4+i*2));}
 else{S.happy=Math.max(0,S.happy-8);msg.unshift(tr('🏝 {0} seferi başarısız: ordu geri çekildi.',I[0]));}
 S.isl.next=S.day+3;msg.push(...quests());S.news=msg.join(' ');focus(VIEW,homeZ());save();render();}
function milHtml(){S.mil.q??=[];const q=S.mil.q[0];let h=tr('<div class="row"><b>🎖 Ordu ve seferler</b><button data-act="milclose">Kapat ✕</button></div>');
 h+=tr('<p>🛡 Tank <b>{0}</b> · ✈️ Uçak <b>{1}</b> · 📡 Batarya <b>{2}</b> · 🎖 Komutan {3} · 🪖 Asker (talim) {4} · 🧑‍✈️ Pilot {5}{6}<br><small>Tesisler Savaş sekmesinden kurulur; önce 🔬 araştırma gerekir. Tank ve bataryalar köy baskınlarında da savaşır.</small></p>',S.mil.tank||0,S.mil.ucak||0,hsvN(),profN('komutan'),profN('asker'),profN('pilot'),SEA()?tr(' · ⚓ Gemi gücü +%{0}',15*(S.shipLv||0)+10*Math.min(3,profN('denizci'))):'');
 if(q)h+=tr('{0}<p><small>Sıra: {1}</small></p>',pbar(1-Math.max(0,(q.end||gt()+q.tot)-gt())/q.tot,tr('⏳ {0} üretiliyor',MILU[q.k].n)),S.mil.q.map(o=>MILU[o.k].e).join(' '));
 h+=Object.keys(MILU).map(k=>{const u=MILU[k],w=milWhy(k);return tr('<button class="choice" data-mil="{0}" {1}><b>{2} {3} üret</b> <small>{4} · {5} sn{6}</small></button>',k,w?'disabled':'',u.e,u.n,Object.entries(u.cost).map(([r,v])=>v+' '+RES[r]).join(', '),u.t,w?' ('+w+')':'');}).join('');
 if(SEA()){const can=count('denizus')&&(S.shipLv||0)<Math.min(6,3*sumF('denizus'));h+=tr('<button class="choice" data-act="shipup" {0}><b>🚢 Donanmayı geliştir (seviye {1})</b> <small>{2} altın · {3}</small></button>',!can||S.gold<shipUpCost()?'disabled':'',S.shipLv||0,shipUpCost(),count('denizus')?can?tr('gemiler +%15 güç'):tr('deniz üssünü yükselt'):tr('deniz üssü gerekir'));}
 h+=tr('<p><b>🏝 Ada seferleri</b> <small>{0}</small></p><div class="cols">{1}</div>',isleOK()?tr('Haritanın ötesindeki adalar. Kara savaşı: tank ve asker; hava savaşı: uçak; deniz savaşı: gemi.'):tr('En ileri çağda 🔬 Ada seferleri araştırmasıyla açılır.'),ISLES.map((I,i)=>{const w=isleWhy(i),won=S.isl.won.includes(i);
  return tr('<button class="choice{0}" data-isle="{1}" {2}><b>{3}{4}</b><br><small>{5} savaşı · {6} düşman · {7}{8}{9}</small></button>',won?' on':'',i,w?'disabled':'',won?'🏳 ':{kara:'🪖 ',hava:'✈️ ',deniz:'⚓ '}[I[1]],I[0],{kara:tr('Kara'),hava:tr('Hava'),deniz:tr('Deniz')}[I[1]],I[2],I[3],won?tr(' · günde {0} altın',4+i*2):tr(' · ödül {0} altın',isleRew(i).gold),w&&!won?' · '+w:'');}).join(''));
 return h;}
const hsvN=()=>Math.round(2*sumF('hsav'));
// birlik güçlendirmeleri: asker talimi, komutan, donanma
/* unit eklentisi: unit içinde birleşti */
// --- şenlikler ve afetler (kararlar sona eklenir; eski kayıtların karar sırası bozulmaz) ---
const DEV0=D.length;
D.push(
 [tr('Hasat şenliği'),tr('Ambarlar doldu; köylüler meydanda davul zurnayla şenlik istiyor. Komşu köylerden de misafir gelecek.'),[[tr('Büyük şenlik (40 altın, 30 erzak)'),{gold:40,food:30},{happy:20,gold:25}],[tr('Küçük şenlik (15 altın)'),{gold:15},{happy:9}],[tr('Bu yıl olmaz'),{},{happy:-6}]],undefined,'ozel'],
 [tr('Bahar bayramı'),tr('Nevruz geldi; gençler ateşin üstünden atlamak, köy topluca kır yemeği yapmak istiyor.'),[[tr('Kır yemeği (25 erzak)'),{food:25},{happy:14}],[tr('Güreş ve yarışlar düzenle (20 altın)'),{gold:20},{happy:12,gold:10}],[tr('Herkes işine'),{},{happy:-4}]],undefined,'ozel'],
 [tr('Balık şenliği'),tr('Balıkçılar en büyük balığı tutana ödül verilsin diye yarışma istiyor.'),[[tr('Ödül koy (20 altın)'),{gold:20},{happy:10,food:20}],[tr('Yarışma serbest'),{},{happy:4}]],undefined,'ozel'],
 [tr('Kış gecesi'),tr('Uzun kış gecesinde köylüler odalarda toplanıp masal anlatmak, helva kavurmak istiyor.'),[[tr('Helva kavrulsun (15 erzak, 10 odun)'),{food:15,wood:10},{happy:12}],[tr('Herkes evinde'),{},{happy:-3}]],undefined,'ozel'],
 [tr('Deprem!'),tr('Gece yer sallandı; bazı damlar çöktü, köylüler korkuyla meydanda.'),[[tr('İmeceyle onar (25 odun)'),{wood:25},{happy:4}],[tr('Çadır kur, sonra onarırız'),{},{happy:-12,risk:['pop',-1,.35,tr('Enkaz altında kalan bir köylü kurtarılamadı.'),tr('Kimse yaralanmadı, şükür.')]}]],undefined,'ozel'],
 [tr('Sel baskını'),tr('Sağanak yağmurdan sonra çay taştı, ambarlara su yürüyor.'),[[tr('Set çek (20 odun)'),{wood:20},{food:-10}],[tr('Ambarı boşalt (erzak kurtar)'),{},{food:-30,happy:-4}]],undefined,'ozel'],
 [tr('Orman yangını'),tr('Köyün yakınındaki korudan duman yükseliyor, rüzgâr köye doğru esiyor.'),[[tr('Herkes kovayla! (10 erzak)'),{food:10},{wood:-20,happy:-2}],[tr('Yangın şeridi aç (30 odun)'),{wood:30},{happy:2}]],undefined,'ozel'],
 [tr('Kuraklık'),tr('Haftalardır yağmur yok; tarlalar çatlıyor.'),[[tr('Kuyu kazdır (40 altın)'),{gold:40},{food:15}],[tr('Dua et, bekle'),{},{risk:['food',-40,.6,tr('Kuraklık uzadı: -40 erzak.'),tr('Sonunda yağmur geldi!')]}]],undefined,'ozel'],
 [tr('Göçebe tüccarlar'),tr('Uzak diyarlardan bir kervan, köyden geçen bir ticaret yolu açmak istiyor.'),[[tr('Yol aç (50 altın)'),{gold:50},{happy:4,risk:['gold',120,.75,tr('Ticaret yolu açıldı: kervanlar +120 altınlık mal bıraktı!'),tr('Kervan bir daha uğramadı.')]}],[tr('Geri çevir'),{},{}]],undefined,'ozel']);
const DFEST={hasat:DEV0,bahar:DEV0+1,balik:DEV0+2,kis:DEV0+3,deprem:DEV0+4,sel:DEV0+5,yangin:DEV0+6,kurak:DEV0+7,yol:DEV0+8};
function eventDay(msg){if(S.dec!==null||battle||S.diff===null)return;const c=cal(S.day),dm=c.g,mo=c.a;
 // takvim şenlikleri (gün-ay): 21 Mart bahar, 15 Eylül hasat, 1 Temmuz balık (balıkçı varsa), 20 Aralık kış gecesi
 const fest=mo===2&&dm===21?'bahar':mo===8&&dm===15?'hasat':mo===6&&dm===1&&fishers()?'balik':mo===11&&dm===20?'kis':null;
 if(fest&&S.festY!==S.day){S.festY=S.day;S.dec=DFEST[fest];msg.push(tr('🎉 Şenlik günü!'));return;}
 // köyler yarışması (1 Ekim): nüfus, ambar ve mutluluğa göre sıralama; birinci olan ödül alır, komşular arasında rekabet
 if(mo===9&&dm===1&&S.contY!==S.day){S.contY=S.day;const sc=(p,f,h)=>p*3+f/15+h/2,me=sc(S.pop,S.food,S.happy),L=S.rv.map((v,i)=>[i,sc(v.pop,v.food,v.happy)]).filter(([i])=>!S.taken.includes(i)).sort((a,b)=>b[1]-a[1]),rank=1+L.filter(x=>x[1]>me).length;
  if(rank===1){S.gold+=60+10*level();S.happy=Math.min(100,S.happy+10);msg.push(tr('🏆 Köyler yarışması: köyün birinci oldu! +{0} altın, halk gururlu.',60+10*level()));}
  else{const w=L[0][0];relAdd(w,-3);msg.push(tr('🏆 Köyler yarışmasında {0} birinci oldu; köyün {1}. sırada. Gelecek yıl daha çok nüfus ve dolu ambar!',rname(w),rank));}}
 if(S.day<25||Math.random()>(grc()?.022:.015))return;
 const r=Math.random(),pol=isN('itfaiye')||hzVar('itfaiye');
 if(r<.25){S.dec=DFEST.deprem;msg.push(tr('🌋 Deprem!'));}
 else if(r<.45&&(GEOV===3?c3Yak(HOME.x,HOME.y,700):HOME.x<1600&&Math.abs(HOME.y-cy(Math.min(HOME.x,1400)))<900)){if(pol&&Math.random()<.5)msg.push(tr('🚒 Tulumbacılar çayın taşmasını erken fark etti, sel zararsız geçti.'));else{S.dec=DFEST.sel;msg.push(tr('🌊 Sel!'));}}
 else if(r<.7&&season()===1){if(pol){S.wood=Math.max(0,S.wood-5);msg.push(tr('🚒 Orman yangını çıktı, itfaiyeciler hemen söndürdü.'));}else{S.dec=DFEST.yangin;msg.push(tr('🔥 Orman yangını!'));}}
 else if(r<.85&&season()===1){S.dec=DFEST.kurak;msg.push(tr('☀️ Kuraklık!'));}
 else{S.dec=DFEST.yol;msg.push(tr('🐫 Uzak kervan!'));}}
// --- adalardan gelen vergi, günlük döngü ---
function devDay(msg){civDay(msg);geoDay(msg);natureDay(msg);rsDay(msg);if(cag()&&rsHas('dokuma')&&season()===3)S.happy+=1;profDay(msg);fishDay(msg);eventDay(msg);
 if(S.isl.won.length){const g=S.isl.won.reduce((n,i)=>n+4+i*2,0);S.gold+=g;}
 if(isN('polis')&&Math.random()<.1)msg.push(tr('👮 Bekçiler gece sokaklarda devriye geziyor; köy huzurlu.'));
 S.happy=Math.max(0,Math.min(100,S.happy));}
// tank, uçak, batarya ve siper: 2B çizim
const MILT=['tank','ucak','hsv','siper'];
function milDraw2d(a){const x=a.x,y=a.y,c=a.side?'#6a4a3a':'#4f6b3a',c2=a.side?'#4a3028':'#3a5228',up=a.side?1:-1;
 if(a.type==='tank'){oval(x,y+16,36,10,'#0005');rect(x-30,y-2,60,18,'#2b2b2b',8);for(let k=0;k<5;k++)oval(x-24+k*12,y+7,5,5,'#555');rect(x-26,y-14,52,16,c,4);rect(x-14,y-24,28,14,c2,5);line(x,y-17,x+up*0+(a.side?-34:34),y-22+up*4,5,'#2b2b2b');}
 else if(a.type==='ucak'){const h_=y-70+Math.sin(time*4+x)*4,d=a.side?-1:1;oval(x,y+14,26,7,'#0003');rect(x-28,h_-4,56,9,c,4);poly([[x-6,h_-2],[x+6,h_-2],[x+2,h_-24],[x-2,h_-24]],c2);poly([[x-6,h_+4],[x+6,h_+4],[x+2,h_+24],[x-2,h_+24]],c2);poly([[x-26*d,h_-2],[x-34*d,h_-14],[x-30*d,h_+2]],c2);oval(x+20*d,h_,5,4,'#9fd0ee');}
 else if(a.type==='hsv'){oval(x,y+14,26,8,'#0004');rect(x-20,y,40,14,'#6f767c',4);rect(x-12,y-8,24,10,c,3);for(const o of[-5,5])line(x+o,y-6,x+o+8,y-36,4,'#2b2b2b');}
 else{oval(x,y+12,40,12,'#0004');for(let k=0;k<7;k++)oval(x-30+k*10,y+2-(k%2)*6,9,6,'#b8a070');rect(x-20,y-14,40,8,'#7a6a4a',3);}
 if(a.hp>0){const top=a.type==='ucak'?96:40;rect(x-22,y-top,44,6,'#000a',2);rect(x-21,y-top+1,42*a.hp/a.max,4,a.side?'#ff6a55':'#8ee05a');}else{oval(x,y,16,8,'#3338');}}
function devNorm(){// 2 eklenti bu fonksiyonda birleşti
const devNorm$0=()=>{if(S.res&&S.diff!==null&&!S.dagRes){S.res.push(...genRes(['dag'],S.res));S.dagRes=1;}S.rs??={done:[],cur:null,got:0,bank:0};S.fsh??={};S.fq??=null;S.mil??={tank:0,ucak:0,q:[]};S.mil.q??=[];S.shipLv??=0;S.isl??={won:[]};for(const a of S.asg||[]){a.px??=0;a.pj??=a.j;}civNorm();};
const devNorm$1=()=>{devNorm$0();if(!S)return;S.rs.q??=[];S.rs.auto??=1;S.mal??={};S.gsat??={};S.gauto??={};S.bt??={};S.rec??={};S.ocp??={};S.chron??=[];if(S.mode)ttInit();};
const devNorm$2=()=>{devNorm$1();if(S&&S.mode&&S.rs)convertOld();};
return devNorm$2(...arguments);}
function devClick(d){// 2 eklenti bu fonksiyonda birleşti
const devClick$0=(d)=>{if(civClick(d))return true;
 if(d.act==='rs'){rsOpen=true;profOpen=false;open=false;render();return true;}if(d.act==='rsclose'){rsOpen=false;render();return true;}
 if(d.act==='fish'){fishOpen=true;open=false;render();return true;}if(d.act==='fishclose'){fishOpen=false;render();return true;}if(d.act==='fishq'){fishDeliver();return true;}
 if(d.act==='mil'){milOpen=true;open=false;render();return true;}if(d.act==='milclose'){milOpen=false;render();return true;}if(d.act==='shipup'){shipUp();return true;}
 if(d.scout!==undefined){sendScout();return true;}if(d.fogt!==undefined){fogToggle();return true;}if(d.rep!==undefined){repair(+d.rep);return true;}if(d.rs){rsStart(d.rs);return true;}if(d.fs){fishSell(d.fs);return true;}if(d.mil){milBuild(d.mil);return true;}if(d.isle!==undefined){startIsle(+d.isle);return true;}
 return false;};
const devClick$1=(d)=>{
 if(d.act==='hist'){rsOpen=true;profOpen=false;open=false;ttView='hist';render();return true;}if(d.act==='rs')ttView='tree';
 if(d.ttv){ttView=d.ttv;render();return true;}if(d.ttcat){ttCat=d.ttcat;render();return true;}if(d.ttq){ttQueue(d.ttq);return true;}
 if(d.ttx!==undefined){S.rs.q.splice(+d.ttx,1);render();return true;}if(d.ttauto){S.rs.auto=S.rs.auto?0:1;save();render();return true;}
 if(d.mod!==undefined){modernize(+d.mod);return true;}if(d.asell){S.asell=S.asell?0:1;save();render();return true;}
 if(d.rcp){const[i,r]=d.rcp.split(':'),q=recQ(+i),k=bk(+i);S.rec[k]=q.includes(r)?q.filter(x=>x!==r):q.length>=4?q:[...q,r];save();render();return true;}
 if(d.ocp){const[i,t]=d.ocp.split(':');S.ocp??={};S.ocp[bk(+i)]=t;S.news=tr('⛏ Ocak artık {0} çıkaracak.',RES[t]);save();render();return true;}
 if(d.gsell){const g=gSell(d.gsell,10);S.news=g?tr('⚖️ {0} satıldı: {1} altın.',gName(d.gsell),g):tr('Satacak mal yok');save();render();return true;}
 if(d.gauto){S.gauto[d.gauto]=S.gauto[d.gauto]?0:1;save();render();return true;}if(d.gbuy){gBuy(d.gbuy);return true;}
 return devClick$0(d);};
const devClick$2=(d)=>{if(d.kcat){kurCat=d.kcat;render();return true;}return devClick$1(d);};
return devClick$2(...arguments);}
let rsOpen=false,fishOpen=false,milOpen=false; // çocukluk oyunda daha hızlı geçer: 14 yaş ≈ 56 gün
Object.assign(RS,{sulama:[tr('Sulama kanalları'),'💧',2,18,25,[],tr('Kuraklıkta tarlalar sulanır: kuraklık kaybı azalır')],
 sebeke:[tr('Su şebekesi'),'🚰',6,60,180,['sulama'],tr('Evlere borulu su: köyün su ihtiyacı tamamen karşılanır')],
 kanal:[tr('Kanalizasyon'),'🕳️',6,70,200,['sebeke'],tr('Salgın olasılığı yarıya iner')]});PINFO.kasif=[tr('her gün sisli bir bölge açar, %30 iz'),''];
// ---- on dördüncü tur: gerçekçi savaş — moral ve bozgun, yorgunluk, yandan/arkadan vurma, arazi, hava ve gece, süvari hücumu, sefer erzağı, kış seferi, yaralılar, kıdemliler, geri çekilme, savaş raporu ----
const ROUTE=['korucu','avci','atli','haydut','reis','okcu','asker','kangal','muhtar'];
const isRanged=a=>a.range>=120&&a.type!=='kule';
function healRate(){// 1 eklenti bu fonksiyonda birleşti
const healRate$0=()=>{return Math.min(.8,.4+(count('saglik')?.15:0)+(isN('sifaci')?.1:0)+(rsHas('kanal')?.05:0)+(count('hisar')?.05:0));};
const healRate$1=()=>{return Math.min(.85,healRate$0()+ttE('heal'));};
return healRate$1(...arguments);}
function warWx(){const n=typeof darkness==='function'&&darkness()>.55,w=S.wx;return{rng:(w==='yagmur'?.8:w==='sis'?.7:w==='firtina'?.75:1)*(n?.75:1)*(windS()===2?.9:1),all:w==='kar'||w==='tipi'?.9:1,night:n};}
// birlik başına moral (0-100), dinçlik (0-100), kıdem
/* unit eklentisi: unit içinde birleşti */
// hasar çarpanı: arka/yan, arazi, hava, yorgunluk, hücum, okçu yakın dövüşte, suda
function wmod(a,t,W){let m=1;const R=W.rep;
 if(W.kind!=='sea'){
  if(t.fx!==undefined){const dx=a.x-t.x,dy=a.y-t.y,L=Math.hypot(dx,dy)||1,dot=(dx*t.fx+dy*t.fy)/L;if(dot<-.35){m*=1.5;if(t.mor<999)t.mor-=3;if(!a.side)R.rear++;}else if(dot<.3){m*=1.2;if(!a.side)R.flank++;}}
  if(GEOV===3&&a.type!=='ucak'&&a.type!=='dron'&&t.type!=='ucak'){const z=hzVur(a,t,isRanged(a)||a.type==='kule');m*=z;if(!a.side)z>1.08?R.yuk=(R.yuk||0)+1:z<.92&&(R.alc=(R.alc||0)+1);}
  const X=warWx();if(isRanged(a)){m*=X.rng;if(onMount(a.x,a.y,160))m*=1.2;const rb=resBlock(t.x,t.y);if(rb&&rb.t==='agac'||!inB(t.x,t.y,forBox())&&woody(t.x,t.y))m*=.75;if(Math.hypot(t.x-a.x,t.y-a.y)<55)m*=.7;}
  m*=X.all;if(wetAt(t.x,t.y))m*=1.3;if(wetAt(a.x,a.y))m*=.7;
  m*=.7+.3*(a.st??100)/100;
  if((a.type==='atli'||a.type==='kurt')&&(a.st??0)>60&&a.chg>0){m*=1.6;a.chg=0;a.st-=15;if(!a.side)R.charge++;}}
 if(a.mor<999&&a.mor<40)m*=.8;return m;}
function moraleHit(a,t,W,dmg){if(t.mor>=999)return;t.mor-=26*dmg/Math.max(1,t.max);}
function moraleDeath(d,W){for(const o of W.u){if(o.hp<=0||o.mor>=999||o.side!==d.side)continue;const q=Math.hypot(o.x-d.x,o.y-d.y);if(q<230)o.mor-=9;if(d.type==='muhtar'||d.type==='reis')o.mor-=22;}
 for(const o of W.u)if(o.hp>0&&o.side!==d.side&&o.mor<999&&Math.hypot(o.x-d.x,o.y-d.y)<230)o.mor=Math.min(100,o.mor+3);}
/* step eklentisi: step içinde birleşti */
/* nara eklentisi: nara içinde birleşti */
function retreat(){if(!battle||battle.kind==='sea')return;battle.retreat=1;say(tr('🏳 Geri çekiliyoruz: kaçan askerler kurtulur, savaş kaybedilir'));}
// sefer erzağı ve kış seferi
function supplyCost(i){const r=RPOS[i],d=r?Math.hypot(r.x-HOME.x,r.y-HOME.y):1500;return Math.ceil((S.guards+1)*2*Math.max(1,d/1500)*(season()===3?1.5:1));}
function warFactors(i){const X=warWx(),f=[],c=supplyCost(i);f.push(tr('🍞 Sefer erzağı: {0}{1}',c,S.food<c?tr(' <b style="color:#b02a12">(yetmiyor: moral düşer)</b>'):''));if(season()===3)f.push(tr('❄️ Kış seferi: soğuk askeri yıpratır'));if(X.rng<1)f.push(tr('{0}: okçular zayıf',X.night?tr('🌙 Gece'):tr('🌧 Hava')));
 const vets=S.x.filter(e=>(e.vet||0)>=3).length;if(vets)f.push(tr('🎖 {0} kıdemli asker',vets));if(isN('komutan'))f.push(tr('⭐ Komutan morali yükseltir'));f.push(tr('🩹 Yaralıların %{0}’i iyileşir',Math.round(healRate()*100)));return'<small>'+f.join(' · ')+'</small><br>';}
for(const l of TTL.split('\n')){const p=l.trim().split(' '),id=p[0],cat=p[1],age=+p[2],eff={};for(const kv of p[p.length-1].split(',')){const[a,b]=kv.split(':');eff[a]=+b;}
 const rest=p.slice(3,-1);let pre=[];while(rest.length&&(rest[rest.length-1]==='-'||TT[rest[rest.length-1]])){const q=rest.pop();if(q!=='-')pre.unshift(q);}
 TT[id]={cat,age,eff};TTCAT[id]=cat;RS[id]=[tr(rest.join(' ')),(TTC.find(c=>c[0]===cat)||[])[1],age,Math.round(4+5*age+(pre.length>1?3:0)),Math.round(4+9*age),pre,'',age>8?'cag':undefined];}
for(const id in TT)RS[id][6]=ttDesc(id);CAT.maden.push('isleme');CAT.kur.push('atolye');CAT.koy.unshift('arastirma');
rsHtml=function(){if(ttView==='hist')return histHtml();const p=rsPts(),c=S.rs.cur,q=S.rs.q||[],N=ttNeed(),d=ttDoneN(),m=ttMile();
 let h=tr('<div class="row"><b>🌳 Teknoloji ağacı · günde {0} puan</b><button data-ttv="hist">📖 Hikâye</button><button data-act="rsclose">Kapat ✕</button></div>',p);
 if(c)h+=pbar(S.rs.got/RS[c][3],tr('⏳ {0}: <b>{1}/{2}</b> · yaklaşık {3} gün',rsTxt(c),S.rs.got,RS[c][3],Math.ceil((RS[c][3]-S.rs.got)/p)));
 h+=tr('<p><small>Sıra:</small> {0} <button class="{1}" data-ttauto="1">🤖 Danışman {2}</button><br><small>Çağ için: {3}/{4} teknoloji{5}{6}</small></p>',q.length?q.map((id,j)=>'<button data-ttx="'+j+'">'+(j+1)+'. '+RS[id][0]+' ✖</button>').join(' '):tr('<small>boş</small>'),S.rs.auto?'on':'',S.rs.auto?tr('açık'):tr('kapalı'),d,N,m?tr(' · çığır açan buluş: {0}{1}',rsHas(m)?'✅ ':'⬜ ',RS[m][0]):'',S.rs.bank?tr(' · birikmiş {0} puan',S.rs.bank):'');
 const vis=id=>rsVis(id)&&!ttInh(id)&&RS[id][2]<=Math.max(profAge()+1,3);
 h+='<div style="display:flex;flex-wrap:wrap;gap:3px;margin:4px 0">'+TTC.map(([k,ic,n])=>{const L=Object.keys(RS).filter(id=>(TTCAT[id]||'bilim')===k&&vis(id));if(!L.length)return'';const dn=L.filter(rsHas).length;return'<button class="'+(k===ttCat?'on':'')+'" data-ttcat="'+k+'">'+ic+' '+n+' <small>'+dn+'/'+L.length+'</small></button>';}).join('')+'</div>';
 const L=Object.keys(RS).filter(id=>(TTCAT[id]||'bilim')===ttCat&&vis(id)).sort((a,b)=>RS[a][2]-RS[b][2]||RS[a][3]-RS[b][3]);
 h+='<div class="cols">'+L.map(id=>{const r=RS[id],done=rsHas(id),cur=c===id,qw=ttQWhy(id),inq=qw===tr('sırada'),w=done||cur||inq?'':qw,start=!c&&!w&&!rsWhy(id),cr=TTRES(id);
  return'<button class="choice'+(done||cur||inq?' on':'')+'" data-ttq="'+id+'" '+(done||cur||inq||w?'disabled':'')+'><b>'+(done?'✅ ':cur?'⏳ ':inq?'🕒 ':w.startsWith('🔒')?'🔒 ':'')+r[1]+' '+r[0]+'</b> <small>· '+ageName(r[2])+'</small><br><small>'+r[6]+(done||cur?'':tr('<br>{0} puan (~{1} gün), {2} altın{3}{4}{5}',r[3],Math.ceil(r[3]/Math.max(1,p)),r[4],cr?', '+Object.entries(cr).map(([a,v])=>v+' '+RES[a]).join(', '):'',r[5].length?tr(' · önce: {0}',r[5].map(x=>RS[x]?RS[x][0]:x).join(', ')):'',w?' · '+w:inq?tr(' · sırada'):start?tr(' · ▶ dokun, başlasın'):tr(' · + dokun, sıraya ekle')))+'</small></button>';}).join('')+'</div>';
 return h;};
