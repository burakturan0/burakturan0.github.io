// Muhtar: Mağaradan Yıldızlara — modül: ordu (komutan emirleri ve tecrübesi, yaralılar, esirler, sefer erzakı). Yalnız Mağaradan Yıldızlara biçiminde.
// Kayıt: a.kx komutan köylünün tecrübesi · S.kx komutan yokken muhtarınki · e.yr askerin iyileşeceği gün (S.x) · S.sef sefer erzakı 0-2 · S.esir {n,i} elimizdeki esirler · S.bes {i,k:[birlik türleri]} esir düşen askerlerimiz
// Savaş içi (kaydedilmez): battle.em {emir: kalan sn} · battle.emK {emir: 1 kullanıldı} · battle.dk düşman hücumunun kalan süresi

// ================= KOMUTAN: danışman kurulundaki komutan, yoksa muhtar =================
const KMR=[tr('Acemi'),tr('Tecrübeli'),tr('Usta'),tr('Namlı'),tr('Efsane')],KMX=[0,3,8,16,28];
const kmtA=()=>typeof sfKmt!=='undefined'&&sfKmt()||(dvAc()&&dnVar('o')?dnA('o'):null),kmtX=()=>{const a=kmtA();return a?a.kx||0:S.kx||0;},kmtLv=()=>KMX.filter(x=>kmtX()>=x).length;
function kmtXp(n){const a=kmtA(),l=kmtLv();if(a)a.kx=(a.kx||0)+n;else S.kx=(S.kx||0)+n;return kmtLv()>l?tr('⭐ Komutan {0} artık {1}{2}',a?a.nm:tr('muhtar'),KMR[kmtLv()-1].toLocaleLowerCase('tr-TR'),Object.values(EMR).filter(e=>e[2]===kmtLv()).map(e=>': '+e[0]+' '+e[1]).join(''))+'.':'';}
// [simge, ad, gereken derece, süre (0: anında), anlatım]
const EMR={kalkan:['🛡️',tr('Kalkan duvarı'),1,8,tr('8 sn gelen darbeler yarıya yakın azalır')],hucum:['🐎',tr('Hücum'),2,6,tr('6 sn hızlı koşar, sert vururlar')],atis:['🏹',tr('Yoğun atış'),3,8,tr('8 sn uzaktan vuranlar çok daha sık atar')],topar:['⛺',tr('Toparlanın'),4,0,tr('kaçanlar döner, herkes biraz can bulur')]};
const emirVar=()=>dvAc()&&battle&&battle.kind!=='sea';
function emirVer(k){const W=battle,E=EMR[k];if(!emirVar()||!E||kmtLv()<E[2]||(W.emK??={})[k])return;W.emK[k]=1;(W.em??={})[k]=E[3];const B=W.u.filter(a=>!a.side&&a.hp>0&&a.speed>0&&(k!=='atis'||CLS(a.type)==='o'));
 if(k==='topar')for(const a of B){a.hp=Math.min(a.max,a.hp+a.max*.2);a.flee=0;if(a.mor<999)a.mor=Math.min(100,a.mor+30);}for(const a of B.slice(0,24))puffs.push({x:a.x,y:a.y-46,t:1.3,s:E[0]});sfx('horn');render();}
const emirHtml=()=>emirVar()?Object.entries(EMR).filter(([,e])=>kmtLv()>=e[2]).map(([k,e])=>'<button data-emir="'+k+'" title="'+e[4]+'" '+((battle.emK||{})[k]?'disabled':'')+'>'+e[0]+' '+e[1]+'</button>').join(''):'';
// emir sürerken birliklerin değerleri yalnız o adım için değişir, adım bitince geri konur
{const o=step;step=function(dt){const W=battle;if(!W||W.kind==='sea'||!dvAc())return o(dt);const E=W.em||{};
  if(W.dkm&&!W.dkU&&W.t>2.5){const L=W.u.filter(a=>a.hp>0&&!a.flee);if(L.some(a=>a.side&&L.some(b=>!b.side&&Math.hypot(a.x-b.x,a.y-b.y)<240))){W.dkU=1;W.dk=6;say(tr('📯 Düşman komutanı hücum emri verdi! Kalkan duvarı kur.'));}}
  const on=k=>E[k]>0,dk=W.dk>0;if(!dk&&!on('kalkan')&&!on('hucum')&&!on('atis'))return o(dt);
  const sv=[];for(const a of W.u){if(a.hp<=0)continue;let d=1,v=1,r=1;if(a.side){if(on('kalkan'))d*=.55;if(dk){d*=1.15;v*=1.35;}}else{if(on('hucum')){d*=1.3;v*=1.45;}if(on('kalkan'))v*=.75;if(on('atis')&&CLS(a.type)==='o')r=.55;}if(d!==1||v!==1||r!==1){sv.push([a,a.dmg,a.speed,a.rate]);a.dmg*=d;a.speed*=v;a.rate*=r;}}
  try{return o(dt);}finally{for(const[a,d,v,r]of sv){a.dmg=d;a.speed=v;a.rate=r;}for(const k in E)E[k]-=dt;W.dk-=dt;}};}

// ================= YARALILAR: ölmeyen yaralı hemen dönmez; seferde köyde kalır, savunmada yarım canla dövüşür =================
const yarali=e=>e.yr>S.day,yaraliN=()=>S&&S.x?S.x.reduce((n,e)=>n+(GUARDS.includes(e.k)&&yarali(e)?1:0),0):0,yaraG=()=>Math.max(2,Math.round((hekimVar()?3:6)*(1-Math.min(.4,ttE('heal')))));
const yaraYeri=e=>{const i=S.b.indexOf('saglik'),q=i>=0?slot(i):{x:S.hall[0],y:S.hall[1]};return{x:q.x-36+(e.id%4)*24,y:q.y+50,work:false};};

// ================= SEFER ERZAKI =================
const SEF=[[tr('Hafif yük'),.5,tr('ordu hızlı yürür ama morali düşer')],[tr('Olağan'),1,tr('dengeli')],[tr('Bol erzak'),1.8,tr('moral ve can yüksek')]],sefI=()=>dvAc()?S.sef??1:1;
{const o=supplyCost;supplyCost=function(i){return Math.ceil(o(i)*SEF[sefI()][1]*(S.guards+1-yaraliN())/(S.guards+1));};}
{const o=startBattle;startBattle=function(kind,n,rival){const yet=kind==='raid'&&rival!=null&&S.food>=supplyCost(rival),r=o.apply(this,arguments),W=battle;if(!W||kind==='sea'||!dvAc())return r;const Y=new Set(S.x.filter(e=>GUARDS.includes(e.k)&&yarali(e)).map(e=>e.id));
  if(Y.size){if(kind==='raid')W.u=W.u.filter(a=>a.side||!Y.has(a.id));else for(const a of W.u)if(!a.side&&Y.has(a.id))a.hp*=.5;}
  if(kind==='raid'&&yet){const s=sefI();for(const a of W.u)if(!a.side&&a.mor<999){if(s===0){a.mor-=8;a.mor0=a.mor;a.speed*=1.12;}else if(s===2){a.mor=Math.min(100,a.mor+10);a.mor0=a.mor;a.hp*=1.08;a.max*=1.08;}}}
  const d=kind==='raid'?rival:S.atk;W.dkm=n>=5&&S.don>=3&&(d!=null&&S.rv[d]?rivalEra(d)>=2:S.don>=6);return r;};}

// ================= ESİRLER: karar olarak sorulur =================
const esD=()=>4+S.don*2,esR=i=>i!=null&&S.rv[i]&&!S.taken.includes(i);
function askerEkle(k){S.x.push({id:++S.nid,k:GUARDS.includes(k)?k:'korucu',x:S.hall[0]+rand(-70,70),y:S.hall[1]+rand(80,130)});S.guards++;S.pop++;}
dvKarar('esir',tr('⛓️ Savaş esirleri'),()=>{const e=S.esir||{n:1};return tr('{0} esir meydanda bekliyor ({1}). Onlar da birilerinin çocuğu; halk kararını merak ediyor.',e.n,esR(e.i)?rname(e.i):tr('yurtsuz savaşçılar'));},[
 [tr('Serbest bırak'),()=>null,D_=>{const e=S.esir;S.esir=null;S.happy+=3;D_.hz-=3;if(esR(e.i)){relAdd(e.i,14);return tr('Esirler yola çıkarıldı. {0} ile ilişki +14.',rname(e.i));}return tr('Esirler serbest bırakıldı; köylüler merhametini konuşuyor.');}],
 [tr('Fidye iste'),()=>null,D_=>{const e=S.esir,v=S.rv[e.i],g=Math.min(Math.round(v.gold),e.n*esD());S.esir=null;v.gold-=g;S.gold+=g;v.guards+=e.n;relAdd(e.i,-4);return g?tr('{0} fidyeyi ödedi: +{1} altın. Askerleri evine döndü.',rname(e.i),g):tr('{0} kasasında para çıkmadı; esirler boş elle gönderildi.',rname(e.i));},()=>esR((S.esir||{}).i)],
 [tr('Köye katılmalarını öner'),()=>null,D_=>{const e=S.esir,n=Math.max(1,Math.min(cap()-S.pop,Math.round(e.n*.6)));S.esir=null;S.pop+=n;D_.hz+=3;syncJobs();if(!esR(e.i)&&Math.random()<.25){const a=Math.min(S.gold,Math.round(5+S.gold*.05));S.gold-=a;return tr('{0} kişi köye yerleşti; ama biri gece {1} altınla kayboldu.',n,a);}return tr('{0} esir köye yerleşmeyi seçti, kalanı gitti.',n);},()=>S.pop<cap()]]);
dvKarar('bizesir',tr('⛓️ Askerlerimiz esir'),()=>{const e=S.bes||{i:0,k:[1]};return tr('{0} askerimiz {1} elinde esir. Aileleri meydanda haber bekliyor.',e.k.length,rname(e.i));},[
 [tr('Fidyeyi öde'),()=>({gold:(S.bes?S.bes.k.length:1)*esD()}),D_=>{const e=S.bes;S.bes=null;e.k.forEach(askerEkle);S.happy+=6;return tr('{0} asker evine döndü; meydanda sevinç var.',e.k.length);}],
 [tr('Elçiyle konuş'),()=>null,D_=>{const e=S.bes;S.bes=null;if(Math.random()<Math.max(.15,Math.min(.8,.4+relOfI(e.i)/150))){e.k.forEach(askerEkle);S.happy+=4;return tr('Elçi sözünü geçirdi: {0} asker bedelsiz döndü.',e.k.length);}S.happy-=5;return tr('{0} teklifi geri çevirdi; askerlerden bir daha haber alınamadı.',rname(e.i));}],
 [tr('Yapacak bir şey yok'),()=>null,D_=>{S.bes=null;S.happy-=9;D_.hz+=5;return tr('Aileler evlerine sessizce döndü.');}]]);

// ================= SAVAŞ SONU =================
{const o=finish;finish=function(win){const W=battle,var_=W&&dvAc()&&(W.kind==='def'||W.kind==='raid')&&!W.wild,dus=var_?W.u.filter(a=>!a.side&&a.id&&a.hp<=0&&!a.esc&&GUARDS.includes(a.type)):[],agir=var_?W.u.filter(a=>!a.side&&a.id&&GUARDS.includes(a.type)&&(a.esc?a.escHp:a.hp)>0&&(a.esc?a.escHp:a.hp)<a.max*.35):[],yaraOn=var_?new Set(S.x.filter(e=>yarali(e)).map(e=>e.id)):null,
   dD=var_?W.u.filter(a=>a.side&&a.hp<=0&&!['kurt','robot','dron','ucak','tank'].includes(a.type)).length:0,r=o.apply(this,arguments);if(!var_||battle===W)return r;
  const ek=[],kal=new Map(S.x.map(e=>[e.id,e])),g=yaraG();let y=0;for(const a of[...dus,...agir]){const e=kal.get(a.id);if(e){e.yr=S.day+g+(yaraOn.has(a.id)?1:0);y++;}}if(y)ek.push(tr('🩹 {0} askerimiz yaralı; {1} gün iyileşecek{2}.',y,g,hekimVar()?'':tr(' (sağlık ocağı olsa daha çabuk)')));
  if(dD||dus.length){const m=kmtXp(win?2:1);if(m)ek.push(m);}const k=kmtA();if(!win&&k&&!k.hs&&Math.random()<.2){k.hb=S.day;k.hs=S.day+4;k.ht=3;ek.push(tr('🩹 Komutan {0} de yaralandı.',k.nm));}
  if(!S.over&&S.dec===null&&!battle){const ol=dus.filter(a=>!kal.has(a.id));if(win&&dD>=2){const n=Math.min(8,Math.floor(dD*.2+Math.random()*1.2));if(n){S.esir={n,i:W.kind==='raid'?W.rival:S_atk(W)};S.dec=DVK.esir;}}else if(!win&&W.kind==='raid'&&ol.length&&esR(W.rival)){S.bes={i:W.rival,k:ol.slice(0,Math.ceil(ol.length*.5)).map(a=>a.type)};S.dec=DVK.bizesir;}}
  if(ek.length||S.dec!==null){S.news=[S.news,...ek].filter(Boolean).join(' ');save();render();}return r;};}
const S_atk=W=>W.atk!=null?W.atk:null;
{const o=civDay;civDay=function(msg){const r=o.apply(this,arguments);if(dvAc()&&S.x){let n=0;for(const e of S.x)if(e.yr&&e.yr<=S.day){delete e.yr;n++;}if(n)msg.push(tr('💪 {0} yaralı asker görevine döndü.',n));}return r;};}

// ================= EKRAN =================
function orduHtml(){if(!dvAc())return'';const a=kmtA(),l=kmtLv(),z=KMX[l],y=yaraliN(),E=S.x.filter(e=>GUARDS.includes(e.k)&&yarali(e)),vt=S.x.filter(e=>(e.vet||0)>=3).length;
 return'<div class="donk"><span>⭐</span><div><b>'+tr('Komutan')+': '+(a?esc(a.nm):tr('sen (muhtar)'))+'</b> · '+KMR[l-1]+'<br><small>'+(z?tr('Sonraki derece: {0} / {1} tecrübe (zafer 2, yenilgi 1)',kmtX(),z):tr('En yüksek derece'))+(a?'':' · '+tr('12 kişilik nüfusta Devlet sayfasından komutan seçilir'))+'</small></div></div><p><b>'+tr('Savaş emirleri')+'</b> <small>· '+tr('her savaşta birer kez')+'</small></p><p>'+Object.values(EMR).map(e=>(l>=e[2]?e[0]+' <b>'+e[1]+'</b>: '+e[4]:'🔒 '+e[1]+' <small>('+tr('derece {0}',KMR[e[2]-1])+')</small>')).join('<br>')+'</p><p>'+
 tr('⚔️ Hazır asker: <b>{0}</b>',S.guards-y)+(y?' · '+tr('🩹 Yaralı: <b>{0}</b>, ilki {1} gün sonra döner',y,Math.min(...E.map(e=>e.yr))-S.day):'')+(vt?' · '+tr('🎖 {0} kıdemli asker',vt):'')+'</p>';}
{const o=milHtml;milHtml=function(){const h=o(),i=h.indexOf('</div>')+6;return h.slice(0,i)+orduHtml()+h.slice(i);};}
{const o=envHtml;envHtml=function(i){if(!dvAc()||S.taken.includes(i))return o(i);const s=sefI(),c=supplyCost(i);return o(i)+'<p><b>🍞 '+tr('Sefer erzakı')+'</b> · '+tr('{0} erzak gider',c)+(S.food<c?' <b style="color:#b02a12">('+tr('yetmiyor: moral düşer')+')</b>':'')+(yaraliN()?' · '+tr('{0} yaralı köyde kalır',yaraliN()):'')+'</p><div class="tnav">'+SEF.map((q,k)=>'<button data-sef="'+k+'" class="'+(s===k?'on':'')+'">'+q[0]+'</button>').join('')+'</div><p><small>'+SEF[s][0]+': '+SEF[s][2]+'</small></p>';};}
{const o=devClick;devClick=function(d){if(d.emir){emirVer(d.emir);return true;}if(d.sef!==undefined){S.sef=+d.sef;save();render();return true;}return o(d);};}
