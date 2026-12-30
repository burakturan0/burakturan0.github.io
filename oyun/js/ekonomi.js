// ORIGEN — modül: ekonomi (tools/split_modules.js ile index.html ana betiğinden bölündü; yükleme sırası: cekirdek → ekonomi → rakipler → diplomasi → savas → cizim → arayuz)

// ---- çağ atlama: önce bütün binalar çağın en yüksek seviyesine çıkar, sonra Muhtarlık (reisin evi/çadırı) yükseltilir; Muhtarlık büyüyünce çağ atlanır ----
const upLeft=()=>S.b.map((_,i)=>i).filter(i=>B[S.b[i]]&&lvOf(i)<Math.min(MAXLV,maxLevel()));
// çağ atlamadan önce bu çağa kadar açılan her yapıdan en az bir tane kurulmuş olmalı (liman ve uzay işleri hariç; damarı olmayan ocak hariç)
function eraNeedB(){return Object.keys(B).filter(k=>{if(bOff(k)||B[k].rs||rsGate(k)||B[k].depo||typeof OLDB!=='undefined'&&OLDB.includes(k)||k==='sur'||k==='hisar'||k==='anit')return false;const a=cag()?ageOf(k):(ERA_OF[k]||1);if(a>level()||a<level()&&level()>1)return false;if(k==='liman'||k==='uzay'||k==='fuzyon')return false;if(B[k].near&&!(S.res||[]).some(q=>B[k].near==='*'?ocakOK(q.t):q.t===B[k].near))return false;return true;});}
const eraNeedN=()=>Math.min(cag()?5:6,Math.ceil(eraNeedB().length*.7)),eraMissB=()=>{const N=eraNeedB(),M=N.filter(k=>!count(k));return N.length-M.length>=eraNeedN()?[]:M;};
const upNeed=()=>cag()?Math.min(4+level(),Math.ceil(S.b.length*.5)):Math.ceil(S.b.length*.5);
const hallCost=()=>{const n=level();if(cag()&&n<=2)return{wood:90+60*n,food:40*n};/* para öncesi çağlar */return{wood:50+40*n,gold:40+60*n*n,food:30*n};};
const hallTime=()=>Math.round((50+30*level())*(DAYLEN/40));
const eraDays=()=>{const n=level();return cag()?20+4*n:kab()?30+8*n:35+10*n;}; // çağda en az geçmesi gereken gün (oyun çok çabuk ilerlemesin)
function hallGoals(){// 1 eklenti bu fonksiyonda birleşti
const hallGoals$0=()=>{const n=level(),nx=ERAS[n],ul=upLeft();if(!nx)return[];S.eraDay??=1;const ed=eraDays(),gd=S.day-S.eraDay;
 const NB=eraNeedB(),MB=eraMissB();
 return[{t:tr('Bu çağda geçen gün'),cur:Math.min(ed,gd),need:ed,ok:gd>=ed},{t:tr('Çağ puanı'),cur:Math.min(S.xp,nx[2]),need:nx[2],ok:S.xp>=nx[2]},...eraGoals(n),{t:tr('Bu çağın yeni yapılarından {0} çeşit',eraNeedN()),cur:Math.min(eraNeedN(),NB.filter(k=>count(k)).length),need:eraNeedN(),ok:!MB.length},{t:cag()?tr('Seviye {0} bina',Math.min(MAXLV,maxLevel())):tr('Binaların yarısı seviye {0}',Math.min(MAXLV,maxLevel())),cur:S.b.length-ul.length,need:upNeed(),ok:S.b.length-ul.length>=upNeed()&&!(S.upq||[]).length}];};
const hallGoals$1=()=>{const g=hallGoals$0();if(!g.length||!S.rs)return g;const N=ttNeed(),d=ttDoneN(),m=ttMile();g.push({t:tr('Araştırılan teknoloji'),cur:Math.min(d,N),need:N,ok:d>=N});if(m)g.push({t:tr('Çığır açan buluş: {0}',RS[m][0]),cur:rsHas(m)?1:0,need:1,ok:rsHas(m)});return g;};
return hallGoals$1(...arguments);}
function hallWhy(){if(level()>=ERAS.length)return tr('Son çağdasın');if(S.hq)return tr('Büyütme sürüyor');const g=hallGoals().find(g=>!g.ok);if(g)return tr('{0} eksik ({1}/{2})',g.t,g.cur,g.need);for(const[r,v]of Object.entries(hallCost()))if(S[r]<v)return tr('{0} {1} gerekiyor',v,RES[r]);return'';}
function hallUp(){if(battle||S.dec!==null)return;const r=hallWhy();if(r){say(r);return;}const prev=JSON.stringify(S);for(const[res,v]of Object.entries(hallCost()))S[res]-=v;const d=hallTime();S.hq={end:gt()+d,tot:d};S.news=tr('🏛 {0} büyütülüyor: {1} sn. Bitince {2} başlar.',hallName(),d,ERAS[level()][0]);remember(prev);sfx('place');save();render();}
// gücün yettiği bütün bekleyen yükseltmeleri sırayla başlatır (en ucuzdan başlayarak)
function upAll(){if(battle||S.dec!==null)return;const prev=JSON.stringify(S);let n=0;
 for(const i of upLeft().sort((a,b)=>upCost(a).gold-upCost(b).gold)){if(upWhy(i))continue;for(const[res,v]of Object.entries(upCost(i)))S[res]-=v;const d=upTime(i);S.upq.push({i,end:gt()+d,tot:d});n++;}
 if(!n){say(tr('Yükseltmeye yetecek odun ya da altın yok'));return;}S.news=tr('⬆ {0} bina birden yükseltiliyor.',n);remember(prev);sfx('place');save();render();}
function eraAdvance(){// 1 eklenti bu fonksiyonda birleşti
const eraAdvance$0=()=>{const a=level();S.hl=a+1;S.eraDay=S.day;S.ag=Math.max(S.ag||0,a);S.hlTold=0;eraFx();return tr('🏛 {0} büyüdü! Yeni çağ: {1}.',hallName(),ERAS[a][0]);};
const eraAdvance$1=()=>{const r=eraAdvance$0(),a=profAge(),L=level(),nt=Object.keys(RS).filter(id=>rsVis(id)&&RS[id][2]===a).length,nr=Object.keys(RCP).filter(id=>RCP[id][4]===a).map(id=>RCP[id][1]),nb=opens(L);
 histAdd(tr('🏛 Yeni çağ: {0} ({1}). {2}{3}{4}Binalar bu çağın mimarisine modernleştirilebilir.',ERAS[L-1][0],ERAS[L-1][1],nb.length?tr('Açılan yapılar: {0}. ',nb.slice(0,8).join(', ')):'',nt?tr('{0} yeni teknoloji araştırılabilir. ',nt):'',nr.length?tr('Yeni tarifler: {0}. ',nr.join(', ')):''),1);S.histNew=1;return tr('{0} 📖 Medeniyet hikâyesine yeni sayfa eklendi.',r);};
return eraAdvance$1(...arguments);}
function hallEraHtml(){const n=level(),nx=ERAS[n];if(!nx)return tr('<div class="req"><p><b>★ Son çağdasın: {0}</b></p></div>',ERAS[n-1][0]);
 if(S.hq)return tr('<div class="req"><p><b>🏛 {0} büyütülüyor → {1}</b></p>{2}<button class="choice" data-rush="h">⚡ Hemen bitir · {3} altın</button></div>',hallName(),nx[0],pbar(1-wleft(S.hq)/S.hq.tot,tr('Ustalar çalışıyor. Kalan: <b>{0} sn</b>',Math.ceil(wleft(S.hq)))),rushCost(wleft(S.hq)));
 const G=hallGoals(),r=hallWhy(),ul=upLeft(),c=hallCost(),MB=eraMissB();
 return tr('<div class="req"><p><b>🏛 Çağ {0} → {1}: {2}</b> <small>({3})</small><br>{4}</p>{5}{6}<button class="choice" data-act="hallup" {7}><b>🏛 Ana binayı büyüt: {8} → yeni çağ</b> <small>({9} · {10} sn{11})</small></button></div>',n,n+1,nx[0],nx[1],G.map(g=>(g.ok?'✅ ':'⬜ ')+g.t+' <b>'+g.cur+'/'+g.need+'</b>').join('<br>'),MB.length?tr('<p><small>Bunlardan {0} çeşit daha kur (dokun, kur):</small><br>{1}</p>',eraNeedN()-eraNeedB().filter(k=>count(k)).length,MB.map(k=>'<button data-item="'+k+'">'+nameOf(k)+'</button>').join(' ')):'',ul.length?tr('{0}<p><small>Yükseltilecek binalar (dokun):</small><br>{1}{2}</p>',ul.some(i=>!upWhy(i))?tr('<button class="choice" data-act="upall"><b>⬆ Gücümün yettiklerini yükselt</b> <small>({0} bina)</small></button>',ul.filter(i=>!upWhy(i)).length):'',ul.slice(0,12).map(i=>'<button data-upgo="'+i+'">'+B[S.b[i]].n+' '+lvOf(i)+'→'+(lvOf(i)+1)+'</button>').join(' '),ul.length>12?' <small>+'+(ul.length-12)+tr(' bina daha</small>'):''):'',r?'disabled':'',hallName(),Object.entries(c).map(([a,v])=>v+' '+RES[a]).join(', '),hallTime(),r?' · '+r:'');}
const MAXLV=5,lvOf=i=>S.lv[i]||1,mult=L=>1+.5*(L-1);
// aynı türden binaların seviyeli toplamı (seviye 1 = 1, her seviye +0.5)
const sumF=(k,s)=>(s||S).b.reduce((n,b,i)=>n+(b===k?mult((s||S).lv[i]||1):0),0);
const sumL=(k,plus)=>S.b.reduce((n,b,i)=>n+(b===k?lvOf(i)+(plus||0):0),0);
const guardCap=()=>S.b.reduce((n,b,i)=>n+(b==='kulube'?4+2*(lvOf(i)-1):0),0);
const maxLevel=()=>Math.min(MAXLV,L5()+1);
const RIVALS=[[tr('Çamlıdere'),4],[tr('Taşpınar'),8],[tr('Karakaya'),13],[tr('Söğütlü'),6],[tr('Kızılöz'),10],[tr('Yayla'),16],[tr('Derebaşı'),20],[tr('Akpınar'),12],[tr('Kurtini'),24],[tr('Kartaltepe'),30]];
// ---- "Mağaradan Yıldızlara": dünya boyutunda harita, 10 çağ ----
const RIV_V=RIVALS.map(r=>r.slice()),RIV_W=RIV_V.concat([14,18,22,26,28,32,34,36,38,40,15,19,23,27,29,31,33,35,37,42].map((s_,i)=>[tr('Uzak {0}',i+1),s_]));
const CLANS=['Kurt','Ayı','Kartal','Geyik','Şahin','Yaban','Kaya','Irmak','Orman','Bozkır','Dağ','Ateş','Rüzgâr','Yıldız','Güneş','Ay','Deniz','Kum','Buz','Çam','Meşe','Tilki','Aslan','Kaplan','Bulut','Şimşek','Toprak','Yel','Sis','Kıyı'];
const cag=()=>!!S&&S.mode==='cag';
const AGES=[[tr('Mağara Çağı'),tr('MÖ 40.000'),0],[tr('Cilalı Taş Çağı'),tr('Neolitik · MÖ 9.000'),350],[tr('Bakır-Tunç Çağı'),tr('MÖ 4.500'),900],[tr('Demir Çağı'),tr('MÖ 1.000'),1700],[tr('Orta Çağ'),'1000’ler',2800],[tr('Keşifler Çağı'),'1500’ler',4200],[tr('Sanayi Çağı'),'1850’ler',6000],[tr('Günümüz'),'2000’ler',8200],[tr('Bilgi Çağı'),'2100’ler',11000],[tr('Uzay Çağı'),'2300’ler',14500]];
const A2L=[1,1,1,1,1,2,3,4,5,5]; // çağın eski 5'li görsel ve denge karşılığı
const L5=()=>cag()?A2L[Math.min(10,level())-1]:level();
const AGE_OF={kuyu:2,liman:2,ev:1,oduncu:1,kulube:1,ates:1,avkamp:1,toplama:1,tarla:2,bostan:2,ahir:2,kumes:2,agil:2,meyve:3,ekmek:3,pazar:3,cesme:3,kiler:3,samanlik:3,silahhane:3,degirmen:4,cami:4,buyukahir:4,mandira:4,kahve:5,okul:5,saglik:7,sera:8,gunes:9,ruzgar:9,fuzyon:10,dikey:10,uzay:10,
 kagni:3,saban:2,atarabasi:5,fayton:6,traktor:7,romork:7,patpat:8,motor:8,kamyonet:8,tramvay:7,bicer:8,mtraktor:9,drone:9,earaba:9,yol_patika:1,yol_toprak:1,yol_cakil:3,yol_tas:5,yol_asfalt:7,
 korucu:1,avci:1,kangal:2,kule:4,barikat:3,hendek:1,cit:3,coban:2,balikci:1,ciftci:2,toplayici:1,arici:3,demirci:3,davulcu:3,kazici:1,citci:3,inek:2,koyun:2,keci:2,tavuk:2,at:4,esek:3,manda:3,okuz:3,hindi:4,kaz:3,ordek:3,tavsan:2,agac:1};
// tarihe göre düzeltmeler: cami İslam'la (Orta Çağ), kahvehane 1500'ler, okul 1500'ler sonrası, hindi Amerika'nın keşfiyle,
// demir madeni Demir Çağında, at evcilleştirmesi ve saban Tunç Çağında, köpek Mağara Çağında, tavşan Orta Çağda evcilleşti
Object.assign(AGE_OF,{atli:4,mtraktor:8,cami:5,kahve:6,okul:6,hindi:6,tavsan:5,at:3,saban:3,okuz:2,tavuk:3,kangal:1,demirci:4,yol_tas:4,gunes:8,ruzgar:8,drone:8,earaba:8,asevi:3,lokanta:7,kusatma:4});
Object.assign(AGE_OF,{tasocak:1,madenocak:4,cevherocak:4,bakirocak:3,kalayocak:3,komurocak:7,altinocak:4,tasdepo:2,hazine:3,okcuyurdu:2,tavla:4,hisar:5,sur:4,medrese:5,mezra:3,anit:6,katir:3});
// ---- buluşlar: her çağ tarihteki sırasıyla icatlar getirir; yapılar ve birlikler ancak icadı gelince açılır ----
const TECH={cag:[[tr('Ateşi kullanmak'),tr('Taş balta'),tr('Mızrak'),tr('Sapan'),tr('Köpeğin evcilleşmesi'),tr('Mağara barınağı')],[tr('Tarım'),tr('Koyun, keçi ve sığırın evcilleşmesi'),tr('Çanak çömlek'),tr('Dokuma'),tr('Ok ve yay'),tr('Sal')],
 [tr('Tekerlek ve kağnı'),tr('Saban'),tr('Yazı'),tr('Bakır, altın ve tunç işleme'),tr('Atın evcilleşmesi'),tr('Pazar ve takas'),tr('Kerpiç ev')],[tr('Demir işleme'),tr('Kılıç ve zırh'),tr('Su değirmeni'),tr('Taş döşeli yol'),tr('Süvari ve kuşatma'),tr('Kadırga')],
 [tr('Kale ve hisar'),tr('Medrese'),tr('Cami'),tr('Pusula'),tr('Kâğıt'),tr('Şövalye zırhı')],[tr('Barut ve tüfek'),tr('Matbaa'),tr('Kalyon'),tr('Kahvehane'),tr('Amerika’dan hindi ve mısır'),tr('Okul')],
 [tr('Buhar makinesi'),tr('Kömür madenciliği'),tr('Traktör'),tr('Asfalt yol'),tr('Aşı ve sağlık ocağı'),tr('Lokanta')],[tr('Elektrik ve bilgisayar'),tr('Güneş paneli'),tr('Rüzgâr türbini'),tr('Tarım dronu'),tr('Elektrikli araba'),tr('Apartman')],
 [tr('Yapay zekâ'),tr('Robot asker'),tr('Akıllı ev'),tr('Hover tank')],[tr('Füzyon enerjisi'),tr('Dikey çiftlik'),tr('Uzay limanı'),tr('Yıldız gemisi')]],
 koy:[[tr('Kağnı'),tr('Öküzlü saban'),tr('Köy okulu'),tr('Köy kahvesi')],[tr('At arabası'),tr('Fayton'),tr('Taş döşeli yol'),tr('Sağlık ocağı'),tr('Radyo')],[tr('Traktör'),tr('Asfalt yol'),tr('Elektrik'),tr('Lokanta'),tr('Kuşatma atölyesi')],[tr('Motosiklet'),tr('Kamyonet'),tr('Biçerdöver'),tr('Televizyon'),tr('Telefon')],[tr('İnternet'),tr('Güneş paneli'),tr('Rüzgâr türbini'),tr('Tarım dronu'),tr('Elektrikli araba'),tr('Sera')]],
 kabile:[[tr('Keçe çadır'),tr('Sürü'),tr('Ok ve yay'),tr('At')],[tr('Atlı kervan'),tr('Pazar'),tr('Demircilik')],[tr('Kale'),tr('Medrese'),tr('Kervansaray')],[tr('Düzenli ordu'),tr('Taş yollar'),tr('Hisar')],[tr('Elektrik'),tr('Traktör'),tr('İnternet')]]};
const techOf=n=>((TECH[S&&S.mode]||TECH.koy)[n-1]||[]);
const ageOf=k=>k.startsWith('d_')?3:k==='ambar'||k==='barinak'?2:AGE_OF[k]||1;
// ---- zaman akışı: gün kendiliğinden geçer ----
// ---- sesler: kısa, yumuşak tonlar ----
let AC=null,mute=false,hap=true,gfxLow=false;try{mute=localStorage.getItem('muhtarSes')==='0';hap=localStorage.getItem('muhtarHap')!=='0';gfxLow=localStorage.getItem('muhtarGfx')==='1'}catch(e){}
const buzz=p=>{if(hap&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}};
function sfx(t){buzz({place:12,chime:[20,40,30],horn:[60,40,60],win:[30,50,30,50,60],lose:[120],ach:[30,40,30,40,90]}[t]||0);if(mute)return;try{AC??=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
 const N={place:[[520,.08]],chime:[[660,.1],[880,.12],[1100,.2]],ach:[[784,.1],[988,.1],[1319,.12],[1568,.3]],horn:[[220,.35],[196,.5]],win:[[523,.12],[659,.12],[784,.3]],lose:[[300,.22],[220,.4]],boom:[[95,.12],[58,.3]],quake:[[46,.5],[38,.7],[52,.5],[36,.9]],thunder:[[74,.25],[52,.4],[44,.7]]}[t];if(!N)return;let at=AC.currentTime;
 for(const[f,d]of N){const o=AC.createOscillator(),gn=AC.createGain();o.type=t==='horn'||t==='boom'||t==='thunder'||t==='quake'?'sawtooth':'triangle';o.frequency.value=f;gn.gain.setValueAtTime(.0001,at);gn.gain.exponentialRampToValueAtTime(t==='horn'?.06:.12,at+.02);gn.gain.exponentialRampToValueAtTime(.0001,at+d);o.connect(gn).connect(typeof sesCikis!=='undefined'?sesCikis():AC.destination);o.start(at);o.stop(at+d+.03);at+=d*.8;}}catch(e){}}
// ---- gece ve gündüz: gün 06:00'da başlar. Gündüz 06:30-18:00 (1x'te tam 5 dakika), gece 18:00-06:30 hızlı.
// 06:30-07:30 sabah, 07:30-17:30 iş (12-13 öğle yemeği), 17:30-21:00 akşam yemeği ve dinlenme, 21:00-06:30 uyku ----
const hour=()=>(6+(typeof dayT==='number'?dayT:0)/DAYLEN*24)%24;
const clock=()=>{const h=hour();return String(Math.floor(h)).padStart(2,'0')+':'+String(Math.floor((h%1)*6)*10).padStart(2,'0');};
const phase=()=>{const h=hour();return h>=21||h<6.5?'uyku':h<7.5?'sabah':h<12?'is':h<13?'ogle':h<17.5?'is':'aksam';};
const sstep=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
// güneşin yüksekliği: 06:30'da doğar, 12:15'te en tepede, 18:00'de batar; gece eksi (ay ışığı). Işık ve karanlık buna bağlı, kesintisiz
const SUNUP=6.5,SUNDN=18;
const sunEl=h=>{h=h===undefined?hour():h;if(h>=SUNUP&&h<SUNDN)return Math.sin(Math.PI*(h-SUNUP)/(SUNDN-SUNUP));const n=(h-SUNDN+24)%24;return-Math.sin(Math.PI*n/(24-(SUNDN-SUNUP)));};
const daylight=h=>sstep((sunEl(h)+.2)/.35);
const darkness=()=>1-daylight();
// gece (18:00-06:30) zaman 8 kat hızlı akar (ayarlardan kapatılabilir); 18:00-18:15 ve 06:15-06:30 arasında hız yumuşakça değişir, 06:30'da gündüz hızı
let nightFast=true;try{nightFast=localStorage.getItem('muhtarGece')!=='0'}catch(e){}
const NIGHTX=8,nightMul=()=>{if(!nightFast||battle)return 1;const h=hour();if(h>=SUNUP&&h<SUNDN)return 1;if(h>=SUNDN&&h<SUNDN+.25)return 1+(NIGHTX-1)*sstep((h-SUNDN)/.25);if(h>=SUNUP-.25&&h<SUNUP)return 1+(NIGHTX-1)*sstep((SUNUP-h)/.25);return NIGHTX;};
// gün uzunluğu (oyun saniyesi): 06:30-18:00 = 11,5 saat = 300 sn olacak biçimde; gece 12,5 saat, 8 kat hızlı (~42 sn)
// hız düğmesi: S.spd 0..3 sırası, gerçek çarpan etiketle aynı (⏸, 1x, 2x, 4x)
const spdX=()=>[0,1,2,4][S.spd]||0;
const DAYLEN=300*24/(SUNDN-SUNUP),NS=40/DAYLEN,SPEEDS=[tr('⏸ Durdu'),'▶ 1x','⏩ 2x','⏭ 4x'];let dayT=0,modalUp=false;
function fresh(){return{tv:4,hl:1,ally:[],pday:{},ag:0,guide:0,lv:[1,1],xp:0,eraUp:0,maxB:2,maxV:0,diff:null,st:{},roads:defaultRoads(),rv:initRivals(),well:[687,708],oven:[842,838],hall:[690,630],req:[{id:1,t:0,day:1}],rid:1,helped:0,side:0,p:[[610,770],[765,770]],x:[],m:[770,660],nid:0,wheat:0,flour:0,dec:null,seen:[],day:1,food:45,wood:65,gold:25,pop:6,guards:0,happy:65,b:['ev','tarla'],age:[0,0],done:[],taken:[],wins:0,raid:8,raidNo:1,spd:1,wx:'gunes',dl:null,dv:0,news:tr('Muhtar, hoş geldin! Köyü büyüt. İlk baskın 8. günde: önce ordu evi kur, Savaş menüsünden bekçi eğit.'),over:null,ships:[],sq:null,sqq:[],tq:[],cons:[],upq:[],rq:null,arm:0,zrh:0,mk:{food:300,wood:200,bal:40,sut:60,meyve:80,at:6,kilim:8,log:[],who:[]},peace:[],rpeace:[],ptd:{},bf:0};}
function count(k,s){return(s||S).b.filter(x=>x===k).length;}
const cap=()=>6+S.b.reduce((n,b,i)=>n+(b==='ev'?4+2*(lvOf(i)-1):b==='mezra'?6:b==='arkoloji'?20+4*(lvOf(i)-1):b==='kolonim'||b==='nesilb'?10+2*(lvOf(i)-1):0),0);
// baskın büyüklüğü: zamanla, çağla ve köyün gücüyle birlikte büyür
const WARK={base:.7,era:1,guard:.6,cap:34};
const raiders=()=>Math.max(2,Math.min(WARK.cap+(cag()?8:0),Math.round((cag()?1.15:1)*Math.max(Math.min(26,2+S.raidNo*WARK.base+(level()-1)*WARK.era)*dz().raid,(S.guards||0)*WARK.guard*Math.min(1,dz().raid))*grGoz()*(1-.22*Math.min(2,S.lostN||0)))));
// düşman birlikleri: haydut, okçu, atlı ve reis
function enemyType(j,n,rv){if(cag()){const a=rv==null?level():rivalEra(rv),r=((j*61+S.day*7)%100)/100;
  if(a<=2&&rv==null){if(j===0&&n>=4)return'ayi';return r<.65?'kurt':'haydut';}
  if(a>=9)return j===0&&n>=5?'reis':r<.4?'robot':r<.7?'dron':'asker';
  if(a>=6)return j===0&&n>=5?'reis':r<.55?'asker':r<.75?'atli':'haydut';}
 const st=rv==null?S.raidNo:2+rivalEra(rv)*2,r=((j*61+S.day*7)%100)/100;
 if(j===0&&st>=4&&n>=5)return'reis';if(st>=5&&r<.2)return'atli';if(st>=3&&r<.5)return'okcu';return'haydut';}
const ENAME={kadirga:tr('kadırga'),kalyon:tr('kalyon'),buharli:tr('buharlı gemi'),muhrip:tr('muhrip'),yildiz:tr('yıldız kruvazörü'),korsan:tr('korsan gemisi'),kurt:tr('kurt'),domuz:tr('yaban domuzu'),ayi:tr('ayı'),asker:tr('asker'),robot:tr('robot'),dron:tr('dron'),haydut:tr('haydut'),okcu:tr('okçu'),atli:tr('atlı'),reis:tr('reis')};
const armyText=u=>{const c={};for(const a of u)if(a.side)c[a.type]=(c[a.type]||0)+1;return['yildiz','muhrip','buharli','kalyon','kadirga','korsan','reis','ayi','domuz','robot','dron','asker','atli','okcu','kurt','haydut'].filter(k=>c[k]).map(k=>c[k]+' '+ENAME[k]).join(', ');};
// Kayıt: save() yazmayı 2,5 sn erteler (art arda çağrılar tek yazmada birleşir); saveFlush() hemen yazar.
// Sayfa gizlenince/kapanınca, elle kaydetmede, dil değişiminde ve yuva işlemlerinde saveFlush kullanılır.
let saveT=0,saveDirty=false;const SAVE_DELAY=2500;
function save(){if(!S)return;saveDirty=true;if(!saveT)saveT=setTimeout(saveFlush,SAVE_DELAY);}
function saveCancel(){clearTimeout(saveT);saveT=0;saveDirty=false;}
function saveFlush(){clearTimeout(saveT);saveT=0;if(!S)return;saveDirty=false;saveWrite();}
function saveWrite(){if(window.CVKUR||S&&S.cevrim||pickStash&&'S0'in pickStash)return;/* ortak dünya tek kişilik kayda yazmaz */sync();if(S.diff!==null){S.savedAt=Date.now();S.dayT=dayT;}const js=JSON.stringify(S);try{localStorage.setItem(KEY,js)}catch(e){}modeSave(js);
 if(S.diff!==null&&S.slot>0){try{localStorage.setItem('muhtarSlot'+S.slot,'{"t":'+S.savedAt+',"koy":'+JSON.stringify(S.koy||tr('Köy'))+',"day":'+S.day+',"S":'+js+'}');if(typeof yedekAl!=='undefined')yedekAl(js);}catch(e){if(typeof kayitHata!=='undefined')kayitHata(e);}}
 if(typeof cloudSave==='function')cloudSave(false);if(typeof mpPush==='function')mpPush(false);}
// uygulama kapanınca, arka plana geçince ya da ekran kilitlenince o anki hâl kaydedilir
const saveNow=()=>{if(S&&S.diff!==null&&!S.over){saveFlush();cloudSave(true);}else if(saveDirty)saveFlush();};
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow();});addEventListener('pagehide',saveNow);
// bozulmuş kayıt oyunu sıfırlamaz: en yeni sağlam yedek ('muhtarYdk<yuva>') açılır
const yedekler=k=>{try{const L=JSON.parse(localStorage.getItem('muhtarYdk'+k));return Array.isArray(L)?L.filter(y=>y&&y.s):[];}catch(e){return[];}};
function yedekAc(k){for(const y of yedekler(k).sort((a,b)=>b.t-a.t))try{const s=JSON.parse(y.s);if(s&&s.b)return{t:y.t,koy:y.koy,day:y.day,S:s,yedek:1};}catch(e){}return null;}
function load(){const h=localStorage.getItem(KEY);try{const s=JSON.parse(h);return s&&s.b?s:null}catch(e){const y=[1,2,3].map(yedekAc).filter(Boolean).sort((a,b)=>b.t-a.t)[0];return y?y.S:null;}}
function rand(a,b){return a+Math.random()*(b-a);}
// görevler sırayla açılır: [sıra], her biri için [ilerleme, hedef, ipucu]
const ORDER=[0,8,1,9,11,7,2,3,12,10,4,13,14,17,5,16,18,15,21,6,19,20,22,23,24,25,26,27,28,29];
const PROG=[s=>[count('bostan',s),1,tr('Kur sekmesinden')],s=>[s.pop,12,B.ev.n+tr(' kur, mutlu tut')],s=>[count('pazar',s),1,tr('Kur sekmesinden')],s=>[s.guards,3,tr('{0} kur, Savaş sekmesinden eğit',B.kulube.n)],s=>[s.wins,1,tr('Bekçilerle savaş')],s=>[s.taken.length,1,tr('Savaş: sefer düzenle')],s=>[s.pop,30,B.ev.n+tr(' kur, mutlu tut')],s=>[Math.min(1,count('degirmen',s))+Math.min(1,count('ekmek',s)),2,tr('Kur sekmesinden')],s=>[s.helped,2,cag()?CAG.hall[ageN()-1]+tr(': dokun'):tr('Muhtarlığa dokun')],
 s=>[Math.min(1,s.mkTot||0),1,tr('Haritanın ortasındaki {0}',mkName().toLocaleLowerCase('tr-TR'))],s=>[Math.min(1,(s.peace||[]).length),1,tr('Komşuya dokun: barış imzala')],s=>[Math.max(...s.lv)>=2?1:0,1,tr('Binaya dokun: yükselt')],
 s=>[count('silahhane',s)+(s.b.some((k,i)=>k==='kulube'&&(s.lv[i]||1)>=2)?1:0),1,tr('Kışlaya dokun: yükselt')],s=>[s.arm||0,1,tr('Kışlaya dokun')],s=>[s.x.filter(e=>e.k==='at').length,1,tr('Hayvan sekmesi ya da {0}',mkName().toLocaleLowerCase('tr-TR'))],s=>[s.zrh||0,1,tr('Kışlaya dokun')],
 s=>[Math.min(1,s.kilimN||0),1,mkName()+tr(': kilim al')],s=>[s.happy,80,cag()?tr('Ateş ocağı, çeşme, kilim'):tr('Sofra, kahve, kilim, çeşme')],s=>[Math.min(level(),2),2,tr('{0} büyüt',hallName())],s=>[(s.peace||[]).length,3,tr('Komşulara dokun')],
 s=>[s.wins,4,tr('Baskın püskürt ya da sefer')],s=>[s.gold,150,cag()&&level()<3?tr('Çarşı ve ganimet'):tr('Pazar ve çarşı')],s=>[Math.max(...s.lv),3,tr('Binaya dokun: yükselt')],s=>[Math.min(level(),3),3,tr('{0} büyüt',hallName())],
 s=>[s.taken.length,3,tr('Savaş: sefer düzenle')],s=>[s.arm||0,3,tr('Kışla')],s=>[s.pop,50,B.ev.n+tr(' kur, mutlu tut')],s=>[Math.min(level(),4),4,tr('{0} büyüt',hallName())],s=>[Math.min(level(),5),5,tr('{0} büyüt',hallName())],
 s=>[s.taken.length,Math.min(10,RIVALS.length),tr('Sefer, barış ya da bağlılık')],
 s=>[Math.min(level(),6),6,tr('{0} büyüt',hallName())],s=>[Math.min(level(),7),7,tr('{0} büyüt',hallName())],s=>[Math.min(level(),8),8,tr('{0} büyüt',hallName())],s=>[Math.min(level(),9),9,tr('{0} büyüt',hallName())],s=>[Math.min(level(),10),10,tr('{0} büyüt',hallName())],s=>[count('uzay',s),1,tr('Uzay Çağında Kur sekmesi')],s=>[s.over==='stars'||s.sefN>0?1:0,1,tr('Uzay limanına dokun')],s=>[count('avkamp',s),1,tr('Kur sekmesinden')],s=>[count('toplama',s),1,tr('Kur sekmesinden')],s=>[count('liman',s),1,tr('Kur sekmesinden')],s=>[(s.ships||[]).some(x=>SHIPS[x.t].war)?1:0,1,B.liman.n+tr(': dokun, gemi yap')],s=>[s.pwins||0,1,tr('Savaş gemisiyle korsanları karşıla')],s=>[s.nwins||0,1,tr('Donanması olan denizaşırı halka sefer')]];
const current=()=>ORDER.find(i=>!S.done.includes(i));
// sıra: yükseltme görevinden önceki görev sayısı kadar görev bitince (hangileri olursa) o seviye açılır; zor bir görev zinciri kilitlemez
function upQCap(){const cur=current(),n=S.done.filter(x=>ORDER.includes(x)).length;let c=1;for(const L of[2,3,4,5]){const q=UPQ[L],pos=ORDER.indexOf(q);if(pos<0||S.done.includes(q)||cur===q||n>=pos)c=L;else break;}return c;}
const ACH=[
['ilk','🏠',tr('İlk adımlar'),tr('3 yapı kur'),s=>s.b.length>=3],
['on','🏘️',tr('Mahalle oldu'),tr('10 yapı kur'),s=>s.b.length>=10],
['cesit','🧰',tr('Çok yönlü'),tr('12 farklı yapı türü kur'),s=>new Set(s.b).size>=12],
['n20','👥',tr('Kalabalık'),tr('20 nüfusa ulaş'),s=>s.pop>=20],
['n50','🏙️',tr('Küçük kent'),tr('50 nüfusa ulaş'),s=>s.pop>=50],
['g30','📅',tr('Bir yılı devirdin'),tr('İkinci yıla gir (366. gün)'),s=>s.day>=366],
['g100','🏔️',tr('Dayanıklı'),tr('100. güne ulaş'),s=>s.day>=100],
['w1','⚔️',tr('İlk zafer'),tr('Bir savaş kazan'),s=>s.wins>=1],
['w10','🛡️',tr('Savaş ustası'),tr('10 savaş kazan'),s=>s.wins>=10],
['t1','🚩',tr('Fetih'),tr('Bir komşuyu bağla'),s=>s.taken.length>=1],
['t5','👑',tr('Bölgenin hâkimi'),tr('5 komşuyu bağla (küçük haritada hepsini)'),s=>s.taken.length>=Math.min(5,RIVALS.length)],
['mut','😊',tr('Mutlu halk'),tr('Mutluluğu %90 yap'),s=>s.happy>=90],
['zen','💰',tr('Hazine'),tr('1000 altın biriktir'),s=>s.gold>=1000],
['ordu','🏹',tr('Büyük ordu'),tr('20 asker yetiştir'),s=>s.guards>=20],
['cag3','⏳',tr('Yeni çağ'),tr('3. çağa ulaş'),s=>(s.hl||ERAS.filter(e=>s.xp>=e[2]).length)>=3],
['al1','🤝',tr('Dost kazandın'),tr('Bir komşuyla ittifak kur'),s=>(s.ally||[]).length>=1],
['al3','🕊️',tr('Barış elçisi'),tr('3 komşuyla ittifak kur'),s=>(s.ally||[]).length>=3],
['gor','📜',tr('Görev insanı'),tr('9 görev tamamla'),s=>s.done.length>=9]];
function checkAch(){S.ach??=[];const got=[];for(const a of ACH){if(S.ach.includes(a[0])||!a[4](S))continue;S.ach.push(a[0]);got.push(tr('🏆 Başarım: {0}!',a[2]));}if(got.length)sfx('ach');return got;}
function achHtml(){const n=(S&&S.ach||[]).length;return tr('<div class="row"><b>🏆 Başarımlar · {0}/{1}</b><button data-m="back">Geri ✕</button></div>{2}<div class="achg">{3}</div>',n,ACH.length,S&&S.diff!==null?'':tr('<p><small>Bir oyun açınca başarımların burada görünür.</small></p>'),ACH.map(a=>{const ok=S&&S.ach&&S.ach.includes(a[0]);return'<div class="ach'+(ok?' on':'')+'"><i>'+(ok?a[1]:'🔒')+'</i><b>'+a[2]+'</b><small>'+a[3]+'</small></div>';}).join(''));}
let toast=null,toastTimer=0,mini=false;
function quests(){const got=[];addXp(0);for(const i of ORDER){if(S.done.includes(i)||!QUESTS[i][1](S))continue;const q=QUESTS[i];S.done.push(i);addXp(40);S.gold+=q[2];got.push(tr('Görev tamam: {0} (+{1} altın).',qn(q),q[2]));toast=q;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast=null;questCard();},3200);}if(got.length)sfx('chime');got.push(...checkAch());return got;}
// görev, şartı sağlandığı an tamamlanır: alışveriş, yardım, barış, altın, mutluluk gün bitimini beklemez
function gorevBak(){if(!S||S.diff===null||S.cevrim||menuStep||battle||S.over||S.dec!==null||edit||pick||document.hidden)return;if(!ORDER.some(i=>!S.done.includes(i)&&QUESTS[i][1](S)))return;const g_=quests();if(g_.length)S.news=g_.join(' ');save();render();}
setInterval(()=>{try{gorevBak();}catch(e){if(typeof hataYaz!=='undefined')hataYaz(e,'gorev');}},900);
const qNo=()=>S.done.filter(x=>ORDER.includes(x)).length+1;
// görev listesi: sıradaki üç görev ilerlemeleriyle; tamamlananlar sayılır
function questHtml(){const next=ORDER.filter(i=>!S.done.includes(i)).slice(0,3),dn=S.done.filter(x=>ORDER.includes(x)).length;
 return tr('<div class="row"><b>📜 Görevler · {0}/{1}</b><button data-act="qclose">Kapat ✕</button></div>{2}{3}<p><small>Görevler sırayla açılır; öndeki görevin şartı önceden sağlanırsa o da sayılır. Çağ görevleri için o çağın bütün yapılarını kurup binaların yarısını yükseltip ana binayı ({4}) büyütmen gerekir.</small></p><button data-act="qmini">{5}</button>',dn,ORDER.length,S.dq&&DQ[S.dq.k]?tr('<div class="req"><p><b>📅 Günün işi: {0}</b> <small>+{1} altın, +20 puan · yarın akşama kadar</small><br>{2} · 🔥 seri: {3} <small>(her 3 seride sürpriz sandık)</small></p></div>',DQ[S.dq.k].t(S.dq.n),10+5*level(),S.dq.ok?tr('✓ tamam, yenisi sabah gelir'):Math.min(dqCur(),S.dq.n)+'/'+S.dq.n,S.dqS||0):'',next.length?next.map((i,n)=>{const q=QUESTS[i],[v,m,hint]=PROG[i](S);
  return tr('<div class="req{0}"><p><b>{1}{2}</b> <small>+{3} altın, +40 puan</small><br>{4}/{5} · {6}</p><div class="pbar"><i style="width:{7}%"></i></div></div>',n?' lock':'',n?tr('Sonra: '):'▶ ',qn(q),q[2],Math.min(v,m),m,hint,Math.round(Math.min(100,v/m*100)));}).join(''):tr('<p>Bütün görevler tamam ✓</p>'),hallName(),mini?tr('Görev kartını büyüt'):tr('Görev kartını küçült'));}
// ---- günün işi: her sabah küçük bir hedef; bitince ödül, üç seride bir sürpriz sandık ----
const lvSum=s=>s.lv.reduce((a,b)=>a+b,0)+(s.upq||[]).length;
const DQ={
 yap:{t:n=>tr('{0} yeni yapı kur',n),m:s=>s.b.length+(s.cons||[]).length,ok:()=>Object.keys(B).some(k=>why(k)===''),n:()=>1},
 yuk:{t:n=>tr('{0} yapıyı yükselt',n),m:lvSum,ok:()=>S.b.some((_,i)=>lvOf(i)<Math.min(MAXLV,maxLevel())),n:()=>1+ri(2)},
 ist:{t:n=>tr('{0} kişinin derdine çare bul',(kab()?tr('Otağda '):tr('Muhtarlıkta '))+n),m:s=>s.helped||0,ok:()=>S.req.length>0,n:()=>1},
 kor:{t:n=>tr('{0} yetiştir',n+(cag()||kab()?tr(' asker'):tr(' bekçi'))),m:s=>s.guards,ok:()=>S.guards<guardCap(),n:()=>Math.max(1,Math.min(2,guardCap()-S.guards))},
 cars:{t:n=>tr('{0}da {1} alışveriş yap',mkName(),n),m:s=>s.mkTot||0,ok:()=>S.day>4,n:()=>2},
 odun:{t:n=>tr('Ambara {0} odun daha koy',n),m:s=>s.wood,ok:()=>true,n:()=>20+10*level()},
 altin:{t:n=>tr('Kasaya {0} altın daha koy',n),m:s=>s.gold,ok:()=>true,n:()=>25+15*level()},
 erzak:{t:n=>tr('Ambara {0} erzak daha koy',n),m:s=>s.food,ok:()=>S.food+60<storeCap(),n:()=>30+10*level()},
 kesif:{t:n=>tr('Haritadaki {0} gizemi (❓) araştır',n),m:s=>s.mystN||0,ok:()=>(S.myst||[]).length>0,n:()=>1}};
function dqNew(){const L=Object.keys(DQ).filter(k=>{try{return DQ[k].ok()}catch(e){return false}}).filter(k=>!S.dq||k!==S.dq.k);const k=L[ri(L.length)]||'odun',n=DQ[k].n();S.dq={k,n,b:DQ[k].m(S),day:S.day,end:S.day+1,ok:0};}
const dqCur=()=>S.dq&&DQ[S.dq.k]?Math.max(0,DQ[S.dq.k].m(S)-S.dq.b):0;
function chest(){const L=level(),r=Math.random();let t;
 if(r<.3){const g=30+20*L;S.gold+=g;t=tr('+{0} altın',g);}else if(r<.45){S.food+=50;t=tr('+50 erzak');}else if(r<.6){S.wood+=50;t=tr('+50 odun');}
 else if(r<.72){S.cevher=(S.cevher||0)+1;t=tr('1 değerli taş');}else if(r<.86){S.happy=Math.min(100,S.happy+8);t=tr('bayram havası, +8 mutluluk');}else{addXp(80);t=tr('+80 çağ puanı');}
 return tr('🎁 Seri ödülü, sürpriz sandık: {0}!',t);}
function dqCheck(){const q=S&&S.dq;if(!q||q.ok||battle||S.diff===null||!DQ[q.k])return;if(dqCur()<q.n)return;
 q.ok=1;S.dqS=(S.dqS||0)+1;S.dqT=(S.dqT||0)+1;const g=10+5*level();S.gold+=g;addXp(20);let t=tr('📅 Günün işi tamam: +{0} altın, +20 puan{1}.',g,S.dqS>1?tr(' · 🔥 {0} gün üst üste',S.dqS):'');
 if(S.dqS%3===0)t+=' '+chest();S.news=t;toast=['📅 '+DQ[q.k].t(q.n),null,g];clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast=null;questCard();},3200);sfx('chime');save();}
function dqDay(msg){if(S.dq&&!S.dq.ok&&S.day>S.dq.end){if((S.dqS||0)>=2)msg.push(tr('📅 Günün işi yetişmedi, {0} günlük seri bozuldu.',S.dqS));S.dqS=0;S.dq=null;}
 if(!S.dq||S.dq.ok){dqNew();msg.push(tr('📅 Bugünün işi: {0}.',DQ[S.dq.k].t(S.dq.n)));}}
const dqLine=()=>{const q=S.dq;if(!q||!DQ[q.k])return'';const c=Math.min(dqCur(),q.n);return'<em class="dq">📅 '+DQ[q.k].t(q.n)+' · '+(q.ok?tr('✓ tamam'):c+'/'+q.n)+((S.dqS||0)>0?' · 🔥'+S.dqS:'')+'</em>';};
// ---- keşif: köyün çevresinde ara sıra gizemli izler (❓) belirir; dokununca ne olduğu ortaya çıkar ----
const RELIC=[tr('eski bir sikke'),tr('toprak bir kandil'),tr('taş bir balta'),tr('kırık bir çini parçası'),tr('bronz bir yüzük'),tr('eski bir mühür'),tr('paslı bir kılıç kabzası'),tr('boncuklu bir kolye')];
let mystFx=[];
function mystSpawn(msg,big){for(let k=0;k<80;k++){const a=Math.random()*6.28,d=big?950+Math.random()*700:380+Math.random()*650,x=HOME.x+Math.cos(a)*d,y=HOME.y+Math.sin(a)*d*.8;
  if(x>X0+200&&x<X1-200&&y>Y0+200&&y<Y1-200&&land(x,y)&&dry(x,y)&&!wetAt(x,y)&&!obstacles().some(r=>inR(x,y,r))&&!RPOS.some(r=>Math.hypot(x-r.x,y-r.y)<260)&&zone(x,y)===zone(HOME.x,HOME.y)){
   (S.myst??=[]).push({id:++S.nid,x:Math.round(x),y:Math.round(y),k:big?'define':'iz',end:S.day+(big?20:12)});
   if(msg)msg.push(big?tr('🗺️ Haritada bir define yeri işaretli! 💰 işaretini bul, dokun.'):tr('🔎 Köyün çevresinde garip izler görüldü. Haritada ❓ işaretini bul, dokun.'));return true;}}return false;}
function mystDay(msg){S.myst=(S.myst||[]).filter(m=>m.end>=S.day);if(S.day===3&&!S.mystN&&!S.myst.length){mystSpawn(msg);return;}
 if(S.myst.filter(m=>m.k==='iz').length<2&&Math.random()<.28)mystSpawn(msg);}
const mystAt=p=>(S.myst||[]).find(m=>Math.hypot(p.x-m.x,p.y-(m.y-30/Math.max(.3,cam.z)))<Math.max(70,40/cam.z)||Math.hypot(p.x-m.x,p.y-m.y)<Math.max(60,30/cam.z));
function mystDig(m){S.myst=S.myst.filter(q=>q!==m);S.mystN=(S.mystN||0)+1;const L=level(),r=Math.random();let t,c='#ffe08a';
 if(m.k==='define'){const g=80+40*L,cv=Math.random()<.5?1+ri(2):0;S.gold+=g;S.cevher=(S.cevher||0)+cv;addXp(50);t=tr('💰 Define bulundu! Toprağa gömülü bir küp dolusu sikke: +{0} altın{1}.',g,cv?tr(', {0} değerli taş',cv):'');}
 else if(r<.22){const g=20+ri(25)+5*L;S.gold+=g;t=tr('📦 Toprağa gömülü eski bir sandık: +{0} altın.',g);}
 else if(r<.37){addXp(60);S.happy=Math.min(100,S.happy+3);t=tr('🏺 Eski kalıntı: {0} bulundu! Köylüler merakla toplandı. +60 puan, +3 mutluluk.',RELIC[ri(RELIC.length)]);}
 else if(r<.50){if(Math.random()<.3){S.food+=10;S.happy=Math.max(0,S.happy-2);t=tr('🐝 Yabani arı kovanı! Bal alındı ama arılar soktu: +10 erzak, −2 mutluluk.');}else{S.food+=22;t=tr('🍯 Yabani arı kovanı: +22 erzaklık bal.');}}
 else if(r<.60){S.food+=25;t=tr('🐑 Sürüden kopmuş koyunlar bulundu: +25 erzak.');}
 else if(r<.70){S.happy=Math.min(100,S.happy+6);t=tr('💧 Gür bir pınar bulundu. Köylüler serinledi: +6 mutluluk.');}
 else if(r<.78){S.cevher=(S.cevher||0)+1;t=tr('💎 Kayalığın dibinde parlayan bir taş: 1 değerli taş.');}
 else if(r<.89){t=tr('🗺️ Bir mağarada eski bir harita bulundu! Uzakta bir define yeri işaretli.');if(!mystSpawn(null,true)){S.gold+=40;t+=tr(' Yeri bulunamadı ama haritayı bir tüccar 40 altına aldı.');}}
 else{c='#ff9a8a';if(S.guards>=2){S.gold+=15;t=tr('⚔ Haydut pususu! Bekçiler pusuyu bozdu: +15 altın ganimet.');}else{const l=Math.min(12,S.gold);S.gold-=l;t=tr('🏴 Haydut pususu! Kaçarken {0} altın düşürüldü. Yanına bekçi al.',l);}}
 mystFx.push({x:m.x,y:m.y,t:0,txt:t.split(/[:!.]/)[0],c});S.news=t;sfx('chime');save();}
function mystDraw(){if(battle)return;const pad=26;
 for(const m of S.myst||[]){const s=scr(m.x,m.y,0);if(!s.ok)continue;const b=Math.sin(time*3+m.id)*4,ic=m.k==='define'?'💰':'❓';
  if(s.x<-10||s.x>VW+10||s.y<-10||s.y>VH+10){const x=Math.max(pad,Math.min(VW-pad,s.x)),y=Math.max(pad+40,Math.min(VH-pad-50,s.y));g.globalAlpha=.75;g.fillStyle='#fff8e0';g.beginPath();g.arc(x,y,12,0,7);g.fill();g.strokeStyle='#c98a1a';g.lineWidth=2;g.stroke();g.font='14px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ic,x,y+1);g.globalAlpha=1;continue;}
  const k=(time*1.2+m.id)%1;g.strokeStyle='rgba(255,224,138,'+(1-k)+')';g.lineWidth=2;g.beginPath();g.ellipse(s.x,s.y,8+k*22,4+k*10,0,0,7);g.stroke();
  g.fillStyle='#fff8e0';g.beginPath();g.arc(s.x,s.y-28+b,15,0,7);g.fill();g.strokeStyle='#c98a1a';g.lineWidth=2.5;g.stroke();
  g.font='18px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ic,s.x,s.y-27+b);}
 mystFx=mystFx.filter(f=>(f.t+=frameDt)<2.6);for(const f of mystFx){const s=scr(f.x,f.y,0);if(!s.ok)continue;g.globalAlpha=Math.min(1,2.6-f.t);g.font='bold 15px sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#000a';g.strokeText(f.txt,s.x,s.y-50-f.t*22);g.fillStyle=f.c;g.fillText(f.txt,s.x,s.y-50-f.t*22);g.globalAlpha=1;}
 g.textBaseline='alphabetic';}
function questCard(){
 const el=$('quest'),i=current();el.className=toast?'done':mini?'mini':'';el.style.display=battle?'none':'';
 if(toast)el.innerHTML=tkH(tr('<small>✓ GÖREV TAMAM</small><b>{0}</b>+{1} altın',qn(toast),toast[2]));
 else if(i===undefined)el.innerHTML=tkH(tr('<small>GÖREVLER</small><b>Hepsi tamam ✓</b>{0}',dqLine()));
 else if(mini)el.innerHTML=tkH(tr('<small>GÖREV {0}/{1} ▾</small>',qNo(),ORDER.length));
 else{const q=QUESTS[i],[v,n,hint]=PROG[i](S);el.innerHTML=tkH(tr('<small>GÖREV {0}/{1} · +{2} altın · ☰</small><b>{3}</b><i><u style="width:{4}%"></u></i>{5}/{6} · {7}{8}',qNo(),ORDER.length,q[2],qn(q),Math.min(100,v/n*100),Math.min(v,n),n,hint,dqLine()));}
}

// ---- muhtarlık: halkın kapısı ----
// [kim, istek, bedel, mutluluk, ek ödül]
const REQ=[
 [tr('Ayşe teyze'),tr('Damım akıyor muhtar, birkaç kereste verir misin?'),{wood:8},7,{}],
 [tr('Hasan amca'),tr('Kışlık erzağım azaldı, yardım eder misin?'),{food:7},7,{}],
 [tr('Fatma abla'),tr('Oğlanı evlendireceğiz, düğüne destek olur musun?'),{gold:6},10,{}],
 [tr('Mehmet'),tr('Tarlama tohum alacağım, biraz borç ver muhtar.'),{gold:4},5,{food:14}],
 [tr('Zeynep'),tr('Okul yolundaki köprü tahtası kırılmış.'),{wood:6},8,{}],
 [tr('Ali dede'),tr('Sürüm dağda kaldı, adam gönder.'),{food:3},5,{gold:6}],
 [tr('Emine'),tr('Komşu duvarımı yıktı, arayı bul muhtar.'),{},5,{}],
 [tr('Yusuf'),tr('Ahır yapacağım ama odunum yetmiyor.'),{wood:7},6,{gold:9}],
 [tr('Hatice nine'),tr('Yalnız kaldım, bir tas çorba gönderin.'),{food:3},8,{}],
 [tr('Ömer'),tr('Pazara ürün götüreceğim, arabaya tekerlek lazım.'),{wood:3},4,{gold:12}],
 [tr('Elif'),tr('Köye çeşme suyu gelsin diye imece isteriz.'),{food:4,wood:3},11,{}],
 [tr('Kemal usta'),tr('Dükkân açacağım muhtar, ilk sermaye lazım.'),{gold:8},6,{wood:20}]];
function addReq(){if(S.req.length>=2)return;const busy=S.req.map(q=>q.t),pool=REQ.map((_,i)=>i).filter(i=>!busy.includes(i));S.req.push({id:++S.rid,t:pool[Math.floor(Math.random()*pool.length)],day:S.day});}
function helpReq(id,yes){
 const q=S.req.find(a=>a.id===id);if(!q||battle)return;const[n,,c,h,gain]=REQ[q.t];
 if(yes){if(Object.entries(c).some(([k,v])=>S[k]<v)){say(tr('Bunun için yeterli kaynak yok'));return;}
  for(const[k,v]of Object.entries(c))S[k]-=v;for(const[k,v]of Object.entries(gain))S[k]+=v;const hh=Math.round(h*(S.kok==='halk'?1.5:1));S.happy=Math.min(100,S.happy+hh);S.helped++;
  const g=Object.entries(gain).map(([k,v])=>'+'+v+' '+RES[k]).join(', ');S.news=[n+tr(' dua etti: mutluluk +')+hh+(g?', '+g:'')+'.',...quests()].join(' ');}
 else{S.happy=Math.max(0,S.happy-4);S.news=tr('{0} boynu bükük döndü.',n);}
 S.req=S.req.filter(a=>a!==q);undo=null;if(!S.req.length)hallOpen=false;save();render();
}
function hallSpot(){const taken=(x,y)=>S.p.some(p=>Math.abs(x-p[0])<120&&Math.abs(y-p[1])<84)||near(x,y,WELL,80,55)||near(x,y,OVEN,85,60);
 for(const[x,y]of[[690,630],[540,640],[850,630],[690,500],[540,500],[850,500],[690,900],[540,900],[880,900],[380,640],[1020,640],[380,900],[1020,900],[690,1030]])if(!taken(x,y))return[x,y];return[690,630];}
const hallPos=()=>({x:S.hall[0],y:S.hall[1],r:S.hall[2]||0});
function hallHtml(){
 return tr('<div class="row"><b>{0} · Çağ {1}</b><button data-act="hall">Kapat ✕</button></div>{2}{3}<div class="row"><span>Yardım edilen: {4}</span><button data-act="movehall">Binanın yerini değiştir</button></div>',kab()?tr('⛺ Otağ'):'🏛️ '+hallName(),level(),hallEraHtml(),S.req.length?S.req.map(q=>{const[n,t,c,h,gain]=REQ[q.t],cost=Object.entries(c).map(([k,v])=>v+' '+RES[k]).join(', '),ok=Object.entries(c).every(([k,v])=>S[k]>=v);
  return tr('<div class="req"><p><b>{0}:</b> “{1}”</p><button data-yes="{2}" {3}><b>Yardım et</b> <small>({4} · mutluluk +{5}{6})</small></button> <button data-no="{7}">Şimdi olmaz</button></div>',n,t,q.id,ok?'':'disabled',cost||tr('ücretsiz'),h,Object.entries(gain).map(([k,v])=>' · +'+v+' '+RES[k]).join(''),q.id);}).join(''):tr('<p>Kapıda bekleyen yok. Köylüler dertleri oldukça buraya gelir.</p>'),S.helped);
}
// ---- mevsimler ve hava ----
const SEASONS=[[tr('İlkbahar'),tr('Ekinler büyüyor, bebek doğma şansı yüksek; dolu riski var.')],[tr('Yaz'),tr('Buğday hasadı zamanı: tarlalar bol ürün verir; kuraklığa dikkat.')],[tr('Sonbahar'),tr('Kışlık buğday ekimi; pazar canlı ama ürün ucuz.')],[tr('Kış'),tr('Uzun kış: tarla az, bostan çok az ürün verir, meyve bahçesi dinlenir; ocaklar odun yakar, erzak pahalanır. Yaz ve güzde ambarı doldur.')]];
// ---- takvim: bir yıl 365 gün; oyun 1 Mart'ta (ilkbaharın ilk günü) başlar ----
const YEAR=365,AYLAR=[tr('Ocak'),tr('Şubat'),tr('Mart'),tr('Nisan'),tr('Mayıs'),tr('Haziran'),tr('Temmuz'),tr('Ağustos'),tr('Eylül'),tr('Ekim'),tr('Kasım'),tr('Aralık')],AYG=[31,28,31,30,31,30,31,31,30,31,30,31];
// gün → {g: ayın günü, a: ay (0-11), y: yıl (1'den), doy: 1 Mart'tan sayılan gün}
function cal(d){d=d||S.day;const doy=(d-1)%YEAR;let m=2,r=doy;while(r>=AYG[m]){r-=AYG[m];m=(m+1)%12;}return{g:r+1,a:m,y:Math.floor((d-1)/YEAR)+1,doy};}
const dateText=d=>{const c=cal(d);return tr('{0} {1} · {2}. yıl',c.g,AYLAR[c.a],c.y);};
// mevsim aya göre: Mart-Mayıs ilkbahar, Haziran-Ağustos yaz, Eylül-Kasım sonbahar, Aralık-Şubat kış
const season=d=>[3,3,0,0,0,1,1,1,2,2,2,3][cal(d).a];
const seasonLeft=()=>{let n=1;const s0=season();while(season(S.day+n)===s0&&n<120)n++;return n;};
const winterIdle=k=>season()===3&&(k==='meyve'||k==='bag'); // uzun kışta tarla az, bostan biraz ürün verir; meyve bahçesi dinlenir
const heat=()=>Math.max(1,Math.round((1+count('ev'))*((BOLGE[S.reg]||{}).h||1)));
// [simge, ad, etkisi]
const WX={gunes:['☀️',tr('Güneşli'),tr('olağan gün')],yagmur:['🌧️',tr('Yağmurlu'),tr('ekinler +%15')],dolu:['🌨️',tr('Dolu'),tr('ekinler -%30')],kurak:['🔥',tr('Kuraklık'),tr('ekinler -%40; kuyu, çeşme ve kanal kaybı azaltır')],firtina:['⛈️',tr('Fırtına'),tr('ekinler -%15')],kar:['❄️',tr('Karlı'),tr('sakin kış günü')],ayaz:['🥶',tr('Ayaz'),tr('ocaklar fazla yanar')],tipi:['🌬️',tr('Tipi'),tr('ocaklar iki kat odun yakar')],sis:['🌫️',tr('Sisli'),tr('balıkçılar %30 az tutar, görüş kısa')]};
const WXP=[[['gunes',.45],['yagmur',.4],['dolu',.15]],[['gunes',.55],['kurak',.33],['firtina',.12]],[['gunes',.45],['yagmur',.42],['firtina',.13]],[['kar',.5],['ayaz',.3],['tipi',.2]]];
function rollWx(s){if(s!==1&&Math.random()<(s===3?.05:.1))return'sis';const P=((BOLGE[S.reg]||{}).wx||WXP)[s];let r=Math.random();for(const[k,p]of P)if((r-=p)<0)return k;return P[0][0];}
// tarla suyu: bir kuyu 3, bir çeşme 2 ekim alanına yeter; toprağın nemi köy yöresinin suyudur (js/doga.js dgGun), kuraklık sürdükçe iner, yağmurla yavaş yavaş döner
const ekimN=()=>count('tarla')+count('bostan')+count('meyve')+count('bag'),ekimSu=()=>Math.min(1,(count('kuyu')*3+count('cesme')*2)/Math.max(1,ekimN())),ekimKuru=()=>{const y=S.doga&&!S.cevrim&&S.doga.y&&S.doga.y[0];return y?Math.max(0,Math.min(1,(.74-(y.su??1))/.27)):0;},nemMul=()=>1-ekimKuru()*(rsHas('sulama')?.22-.14*ekimSu():.4-.22*ekimSu());
const cropMul=()=>havaMul()*nemMul()*(typeof volEkin==='function'?volEkin():1)/* kül ve küllü toprak: js/volkan.js */,havaMul=()=>{const v={yagmur:1.15,dolu:.7,kurak:rsHas('sulama')?.8+.15*ekimSu():.6+.25*ekimSu(),firtina:.85}[S.wx]||1;return S.wx==='kurak'?Math.max(.3,1-(1-v)*((GEO[S.reg]||{}).dry||1)):v;};
const CROP=['bugday','sebze','meyve'];
// taze ürünler bozulur: günlük oran (depo varsa çok azalır)
const PERISH={sebze:.03,meyve:.03,sut:.04,balik:.05,yumurta:.02};
// bozulma çarpanı: hava (sıcakta hızlı, soğukta yavaş) ve çağın saklama yöntemi (kurutma, tuzlama, kiler, soğuk hava deposu)
const perishMul=()=>{const w=S.wx,cn=(cag()&&rsHas('canak')?.85:1)*(grc()?1.35:1),hw=w==='kurak'?1.3:w==='kar'||w==='ayaz'||w==='tipi'?.5:1,a=cag()?ageN():kab()?level()+2:level()+5;return cn*hw*(a>=7?.6:a>=4?.75:a>=2?.9:1)*(1-ttE('rot'));};
const PRICE=[1,1.1,.8,1.4];
// ambar kapasitesi: her kişi ve her depo yer açar
const storeCap=()=>150+12*S.pop+120*S.b.filter(k=>B[k].depo||k==='ambar').length+150*(count('kiler')+count('ambar'))+(typeof hzDepo==='function'?hzDepo():0)+ttCap(); // mevsime göre erzak satış fiyatı
function staffed(){const on=new Set((S.asg||[]).map(a=>a.j));return S.b.filter((k,i)=>B[k].w&&on.has('b'+i));}
// ---- köylüler ve görevleri: her köylünün adı ve işi var; oyuncu istediği görevi verir ----
// ---- meslekler çağlara göre: her meslek tarihteki yerinde ortaya çıkar, adı çağla değişir, çağ ilerledikçe yenileri eklenir ----
// yaş ölçeği Mağaradan Yıldızlara çağlarıdır (1 Mağara … 10 Uzay); köy modu 1920'lerden (6) günümüze (8), kabile modu göçebeden (3) çağdaşa (8)
const profAge=()=>cag()?ageN():kab()?[3,4,5,6,8][Math.max(0,level()-1)]:[6,7,7,8,8][Math.max(0,level()-1)];
// serbest meslekler: [ilk çağ, [çağ, ad]...], açıklama
const PROF={av:[1,[[1,tr('Avcı')]],tr('av eti getirir')],topla:[1,[[1,tr('Odun toplayıcı')],[7,tr('Odun işçisi')]],tr('ormandan odun taşır')],balik:[1,[[1,tr('Balıkçı')]],tr('çaydan balık tutar')],
 firin:[1,[[1,tr('Ateş başı aşçısı')],[2,tr('Aşçı')]],tr('köye yemek pişirir')],su:[2,[[2,tr('Su taşıyıcı')],[7,tr('Çeşmeci')],[8,tr('Su teknisyeni')]],tr('kuyudan su taşır')],
 sifaci:[2,[[2,tr('Şifacı')],[5,tr('Hekim')],[7,tr('Sağlık memuru')],[8,tr('Doktor')]],tr('hastalığı önler, mutluluk verir')],zanaat:[2,[[2,tr('Çömlekçi')],[3,tr('Zanaatkâr')],[5,tr('Usta')],[7,tr('Fabrika işçisi')],[9,tr('Mühendis')]],tr('satılık mal yapar: altın')],
 katip:[3,[[3,tr('Kâtip')],[5,tr('Müderris')],[6,tr('Öğretmen')],[9,tr('Bilgin')]],tr('bilgi yayar: çağ puanı')],tamirci:[7,[[7,tr('Makinist')],[8,tr('Teknisyen')],[9,tr('Robot teknisyeni')]],tr('araçları onarır: araç başına altın')],
 kervan:[4,[[4,tr('Kervancı')],[6,tr('Tüccar')],[8,tr('İhracatçı')]],tr('uzak pazarlara mal götürür: altın')],ozan:[5,[[5,tr('Ozan')],[7,tr('Müzisyen')],[8,tr('Sanatçı')]],tr('köyü eğlendirir: mutluluk')],
 harita:[6,[[6,tr('Haritacı')],[8,tr('Şehir plancısı')]],tr('yapıları planlar: yapılar daha çabuk biter')],yazilim:[8,[[8,tr('Yazılımcı')],[9,tr('Yapay zekâ mühendisi')]],tr('dijital iş: bol altın')],astronot:[10,[[10,tr('Astronot')]],tr('uzayı keşfeder: çok çağ puanı')]};
// iş yeri meslekleri de çağa göre ad değiştirir
const PROFB={tarla:[[2,tr('Çiftçi')],[9,tr('Tarım teknisyeni')]],bostan:[[2,tr('Bostancı')],[8,tr('Seracı')]],pazar:[[3,tr('Pazarcı')],[6,tr('Tüccar')],[8,tr('Market işletmecisi')]],oduncu:[[1,tr('Oduncu')],[7,tr('Kereste ustası')]],degirmen:[[4,tr('Değirmenci')],[8,tr('Un fabrikası işçisi')]],ahir:[[2,tr('Hayvan bakıcısı')],[8,tr('Besici')]],asevi:[[3,tr('Aşçı')]],lokanta:[[7,tr('Lokantacı')]],tasocak:[[1,tr('Taşçı')],[7,tr('Taş ocağı işçisi')]],madenocak:[[4,tr('Madenci')]]};
const pname=(L,a)=>{let n=L[0][1];for(const[x,m]of L)if(a>=x)n=m;return n;};
const FREEJ0=Object.keys(PROF),FREEJ=[];
const profOK=r=>!PROF[r]||profAge()>=PROF[r][0]&&(typeof PROFRS==='undefined'||!PROFRS[r]||rsHas(PROFRS[r]));
function applyProf(){const a=profAge();FREEJ.splice(0,FREEJ.length,...FREEJ0.filter(profOK));for(const r of FREEJ0)if(ROLES[r])ROLES[r][0]=pname(PROF[r][1],a);for(const k in PROFB)if(ROLES[k])ROLES[k][0]=pname(PROFB[k],a);}
const newProfs=n=>{const A=x=>cag()?x:kab()?[3,4,5,6,8][x-1]:[6,7,7,8,8][x-1],a=A(n),b=n>1?A(n-1):0;return FREEJ0.filter(r=>PROF[r][0]<=a&&PROF[r][0]>b).map(r=>pname(PROF[r][1],a));};
function profHtml(){const a=profAge(),ages=cag()?AGES.map(x=>x[0]):null;
 const rows=FREEJ0.map(r=>{const P=PROF[r],ageOk=a>=P[0],rs=typeof PROFRS!=='undefined'&&PROFRS[r],rsOk=!rs||rsHas(rs),ok=ageOk&&rsOk,n=profN(r),inf=(typeof PINFO!=='undefined'&&PINFO[r])||['',''],nw=ok&&n&&typeof pneedWhy==='function'?pneedWhy(r):'';
  const lv=n?' · '+[1,2,3].map(L=>{const c=S.asg.filter(x=>x.j==='f:'+r&&plv(x)===L).length;return c?c+' '+PLV[L-1].toLocaleLowerCase('tr-TR'):'';}).filter(Boolean).join(', '):'';
  return'<div class="row"><span>'+(ok?'✅ ':'🔒 ')+'<b>'+pname(P[1],Math.max(a,P[0]))+'</b> <small>'+P[2]+(inf[0]?' · <b>'+inf[0]+'</b>':'')+(inf[1]?tr(' · ihtiyaç: {0}',inf[1]):'')+(ok?tr(' · {0} kişi{1}',n,lv):!ageOk?' · '+(ages?tr('{0}nda açılır',ages[P[0]-1]):tr('sonraki çağlarda')):tr(' · 🔬 {0} araştırması',RS[rs][0]))+(nw?' · <b style="color:#b02a12">⚠ '+nw+'</b>':'')+'</small></span></div>';}).join('');
 const bl=Object.keys(ROLES).filter(k=>B[k]&&B[k].w).map(k=>{const lock=why(k).startsWith('🔒');return(lock?'🔒 ':'✅ ')+ROLES[k][0];}).join(' · ');
 return tr('<div class="row"><b>📜 Meslekler · {0}</b><button data-act="rs">🔬 Araştırma</button><button data-act="profclose">Kapat ✕</button></div><p><small>Çağ ve araştırma ilerledikçe yeni meslekler açılır. Serbest meslekleri 👷 Görevler’den köylülere verirsin. Aynı işte kalan köylü ustalaşır: 🎓 çırak → kalfa (10 gün, %30 fazla) → usta (30 gün, %60 fazla).</small></p><div class="cols">{1}</div><p><b>İş yeri meslekleri</b> <small>(binası kurulunca)</small><br>{2}</p>',cag()?AGES[ageN()-1][0]:ERAS[level()-1][0],rows,bl);}
const MN=[tr('Hasan'),tr('Mehmet'),tr('Ali'),tr('Mustafa'),tr('Osman'),tr('İbrahim'),tr('Yusuf'),tr('Ömer'),tr('Ahmet'),tr('Hüseyin'),tr('Murat'),tr('Halil')],FN=[tr('Ayşe'),tr('Fatma'),tr('Emine'),tr('Hatice'),tr('Zeynep'),tr('Elif'),tr('Meryem'),tr('Hanife'),tr('Sultan'),tr('Gülsüm'),tr('Şerife'),tr('Havva')];
const vName=id=>{const a=S&&S.asg&&S.asg.find(x=>x.id===id);return a&&a.nm||(id%2?FN:MN)[(id>>1)%12]+(id>=24?' '+tr('ABCÇDEFGHIİ')[Math.floor(id/24)%11]+'.':'');};
const workN=()=>Math.max(0,S.pop-S.guards-people());
function freeMost(){const c={};for(const a of S.asg)if(a.j[0]==='f')c[a.j]=(c[a.j]||0)+1;let best=null,bn=0;for(const j in c)if(c[j]>bn){bn=c[j];best=j;}if(!best)return null;for(let k=S.asg.length-1;k>=0;k--)if(S.asg[k].j===best)return S.asg[k];return null;}
function autoJob(){const used=new Set(S.asg.map(a=>a.j));for(let i=0;i<S.b.length;i++)if(B[S.b[i]].w&&!used.has('b'+i))return'b'+i;
 const c={};for(const r of FREEJ)c[r]=0;for(const a of S.asg)if(a.j[0]==='f'&&c[a.j.slice(2)]!==undefined)c[a.j.slice(2)]++;let best='topla';for(const r of FREEJ){if(!['topla','balik','firin','su','av'].includes(r))continue;if(r==='balik'&&creekFar())continue;if(c[r]<c[best])best=r;}return'f:'+best;}
// ---- köylülerin evleri, yemek yerleri, açlık ve yorgunluk ----
// her ev 4+2×(seviye-1) kişi, mezra 6 kişi barındırır; köylüler sırayla evlere yerleşir
function homes(){const out=[];S.b.forEach((k,i)=>{if(k!=='ev'&&k!=='mezra')return;const n=k==='mezra'?6:4+2*(lvOf(i)-1);for(let j=0;j<n;j++)out.push(i);});return out;}
// köylü evi: önce iş yerinin bulunduğu yakadaki (çay ya da nehirle ayrılmamış) evde yer bulur, yoksa herhangi bir evde
function homeMap(){const H=homes(),left=new Map();for(const i of H)left.set(i,(left.get(i)||0)+1);const out=new Map(),wz=a=>{if(a.j[0]!=='b')return zone(S.hall[0],S.hall[1]);const q=slot(+a.j.slice(1));return zone(q.x,q.y);};
 const take=i=>{left.set(i,left.get(i)-1);return i;};
 for(const a of S.asg||[]){const z=wz(a),sp=a.es!=null?out.get(a.es):undefined;if(sp>=0&&left.get(sp)>0){out.set(a.id,take(sp));continue;}let h=[...left.keys()].filter(i=>left.get(i)>0).sort((x,y)=>{const qx=slot(x),qy=slot(y);return(zone(qx.x,qx.y+42)===z?0:1)-(zone(qy.x,qy.y+42)===z?0:1);})[0];out.set(a.id,h===undefined?-1:take(h));}
 return out;}
const EATS={ates:[25,1],asevi:[32,1],lokanta:[48,2]}; // doyurma hızı, mutluluk
function eatSpots(){const on=new Set(staffed());return S.b.map((k,i)=>EATS[k]&&(k==='ates'||on.has(k))?{i,k,...slot(i)}:null).filter(Boolean);}
const needOf=a=>{a.tok??=85;a.enr??=90;return a;};
const needMul=a=>!a?1:(a.tok<25?.7:a.tok<50?.9:1)*(a.enr<20?.7:a.enr<45?.9:1);
const needAvg=()=>{const A=S.asg||[];if(!A.length)return{tok:100,enr:100};let t=0,e=0;for(const a of A){needOf(a);t+=a.tok;e+=a.enr;}return{tok:Math.round(t/A.length),enr:Math.round(e/A.length)};};
const needBar=(v,ic)=>'<span style="white-space:nowrap">'+ic+' <b style="color:'+(v<25?'#b02a12':v<50?'#9a5a00':'#2f7a1f')+'">%'+Math.round(v)+'</b></span>';
function syncJobs(){S.asg??=[];S.vid??=0;const seen=new Set();
 for(const a of S.asg){if(a.j[0]==='b'){const i=+a.j.slice(1);if(!S.b[i]||!B[S.b[i]].w||seen.has(a.j))a.j='f:topla';else seen.add(a.j);}if(a.j==='f:balik'&&creekFar())a.j='f:topla';if(a.j[0]==='f'&&FREEJ.length&&!FREEJ.includes(a.j.slice(2)))a.j='f:topla';}
 const W=workN();
 while(S.asg.length>W){let k=-1;/* liderin eşi ve çocukları en son */const ai=a=>a.eo||a.ak;for(let j=S.asg.length-1;j>=0;j--)if(S.asg[j].j[0]==='f'&&!ai(S.asg[j])){k=j;break;}if(k<0)for(let j=S.asg.length-1;j>=0;j--)if(!ai(S.asg[j])){k=j;break;}S.asg.splice(k<0?S.asg.length-1:k,1);} // önce serbest işlerden ayrılır
 while(S.asg.length<W)S.asg.push(newVillager());}
const emptyPlaces=()=>{const used=new Set(S.asg.map(a=>a.j));return S.b.map((k,i)=>B[k].w&&!used.has('b'+i)?i:-1).filter(i=>i>=0);};
function jobName(j){if(j[0]==='b'){const i=+j.slice(1),k=S.b[i];if(!k)return'—';const same=S.b.slice(0,i+1).filter(x=>x===k).length,tot=count(k),nm=B[k].n+(tot>1?' '+same:'');return winterIdle(k)?tr('Odun toplayıcı (kışın {0} boş)',nm):ROLES[k][0]+' · '+nm;}return ROLES[j.slice(2)][0];}
function assignJob(id,j){const a=S.asg.find(x=>x.id===id);if(!a||battle)return;if(a.j===j){gorev=null;render();return;}const before=JSON.stringify(S);
 const o=j[0]==='b'?S.asg.find(x=>x.j===j):null;if(o)o.j=a.j;a.j=j;
 S.news=tr('{0} artık {1}{2}.',vName(a.id),jobName(j).toLocaleLowerCase('tr-TR'),o?tr('; {0} onun eski işine geçti',vName(o.id)):'');gorev=null;remember(before);save();render();sfx('place');}
function autoAssign(){const before=JSON.stringify(S);for(const a of S.asg)a.j='';const idle=()=>S.asg.find(a=>a.j==='');
 for(let i=0;i<S.b.length;i++){if(!B[S.b[i]].w)continue;const a=idle();if(!a)break;a.j='b'+i;}
 for(const a of S.asg)if(a.j==='')a.j=autoJob();S.news=tr('Görevler yeniden dağıtıldı.');remember(before);save();render();}
// dokunma alanı köylünün tüm boyunu kapsar; uzaklaştırınca ekranda küçülmez
// yapının üstüne dokunulduysa köylü ancak tam üstüne dokunulunca seçilir (yoksa yapı paneli açılır)
const bldAt=p=>{for(let i=S.b.length-1;i>=0;i--)if(near(p.x,p.y+8,slot(i),62,48))return i;return-1;};
function villagerAt(p,tight){const rx=tight?Math.max(9,8/cam.z):Math.max(24,20/cam.z),ry=tight?Math.max(18,13/cam.z):Math.max(36,26/cam.z);let best=null,bd=1e9;for(const w of walkers){if(!w.j||w.j.v===undefined||w.sleep)continue;const dx=Math.abs(p.x-w.x),dy=p.y-(w.y-20);if(dx>rx||Math.abs(dy)>ry)continue;const d=dx*dx+dy*dy;if(d<bd){bd=d;best=w;}}return best;}

// ---- halkın huyları: her köylünün bir ya da iki huyu var; iyisi de kötüsü de işine, mutluluğa ve sofraya yansır ----
const TRAITS={
 caliskan:['💪',tr('Çalışkan'),1,tr('İş yerinde %30 fazla üretir')],ciftci:['🌾',tr('Toprak ehli'),1,tr('Tarla, bostan ve bahçede %40 fazla')],balta:['🪓',tr('Balta ustası'),1,tr('Oduncuda %40 fazla odun')],
 tasci:['🪨',tr('Taş ustası'),1,tr('Taş, maden ve cevher ocağında %40 fazla')],nese:['😄',tr('Neşeli'),1,tr('Köyün mutluluğu her gün +1')],usta:['🔨',tr('Usta yapıcı'),1,tr('Yapılar %15 daha çabuk biter')],
 tutumlu:['🫙',tr('Tutumlu'),1,tr('Her gün 1 erzak artırır')],pazarci:['⚖️',tr('Pazarcı'),1,tr('Çarşıda satışlar %10 daha kârlı')],
 tembel:['😴',tr('Tembel'),0,tr('İş yerinde %30 az üretir')],huysuz:['😠',tr('Huysuz'),0,tr('Köyün mutluluğu her gün −1')],obur:['🍗',tr('Obur'),0,tr('Her gün 1 erzak fazla yer')],hirsiz:['🫳',tr('Eli uzun'),0,tr('Ara sıra kasadan altın aşırır')]};
const GOODT=Object.keys(TRAITS).filter(k=>TRAITS[k][2]),BADT=Object.keys(TRAITS).filter(k=>!TRAITS[k][2]);
const pickT=L=>L[Math.floor(Math.random()*L.length)];
// rastgele huy: çoğu kişinin bir iyi bir kötü huyu olur; az kişi hep iyi, az kişi hep kötü
function randTraits(){const r=Math.random();if(r<.18)return[pickT(GOODT)];if(r<.3){const a=pickT(GOODT);let b=pickT(GOODT);return b===a?[a]:[a,b];}if(r<.4)return[pickT(BADT)];return[pickT(GOODT),pickT(BADT)];}
const newName=()=>{const f=Math.random()<.5;return(f?FN:MN)[Math.floor(Math.random()*12)]+' '+tr('ABCÇDEFGHIİKLMNOÖPRSŞTUÜVYZ')[Math.floor(Math.random()*27)]+'.';};
const hasT=(a,t)=>!!(a&&a.tr&&a.tr.includes(t));
const traitN=t=>(S.asg||[]).filter(a=>hasT(a,t)).length;
const traitHtml=tl=>(tl||[]).map(t=>'<span class="tr '+(TRAITS[t][2]?'tg':'tb')+'">'+TRAITS[t][0]+' '+TRAITS[t][1]+'</span>').join(' ');
// bir iş yerinin çalışanına göre üretim çarpanı
function workMul(i){const k=S.b[i],a=(S.asg||[]).find(x=>x.j==='b'+i);if(!a)return 1;let m=1;if(hasT(a,'caliskan'))m*=1.3;if(hasT(a,'tembel'))m*=.7;
 if(hasT(a,'ciftci')&&['tarla','bostan','meyve','bag'].includes(k))m*=1.4;if(hasT(a,'balta')&&k==='oduncu')m*=1.4;if(hasT(a,'tasci')&&B[k]&&B[k].near)m*=1.4;if((a.yas||0)>=62)m*=.75;return m*needMul(a)*condMul(i)*expMul(a);}
function newVillager(){const c=(S.newc||[]).shift(),f=c?(c.f??sexOfName(c.nm)):(S.vid%2);if(S.vid%2!==f)S.vid++;const id=S.vid++;return{j:autoJob(),id,nm:c?c.nm:nameFor(f),tr:c?c.tr:randTraits(),yas:c&&c.yas?c.yas:18+Math.floor(Math.random()*22),es:null};}
// günlük huy etkileri
function traitDay(msg){let nese=0,huy=0,food=0,stole=0;for(const a of S.asg||[]){if(hasT(a,'nese'))nese++;if(hasT(a,'huysuz'))huy++;if(hasT(a,'obur'))food--;if(hasT(a,'tutumlu'))food++;if(hasT(a,'hirsiz')&&Math.random()<.25&&S.gold>5){const g=1+Math.floor(Math.random()*3);S.gold-=g;stole+=g;}}
 S.happy+=Math.min(4,nese)-Math.min(4,huy);S.food+=food;if(stole&&Math.random()<.5)msg.push(tr('🫳 Kasadan {0} altın eksildi: eli uzun biri var.',stole));}
// göç: köye katılmak isteyen üç aday; muhtar seçer
function offerCands(msg){if(S.cand)return;const L=[];const kinds=[[pickT(GOODT),pickT(GOODT)],[pickT(GOODT),pickT(BADT)],[pickT(GOODT)],[pickT(GOODT),pickT(BADT)],[pickT(BADT)]];
 for(let i=0;i<3;i++){let trt=kinds[Math.floor(Math.random()*kinds.length)];trt=[...new Set(trt)];L.push({nm:newName(),tr:trt});}
 if(!L.some(c=>c.tr.every(t=>TRAITS[t][2])))L[0].tr=[pickT(GOODT)];
 S.cand={day:S.day,L};msg.push(tr('👤 Başka köyden üç kişi yerleşmek istiyor: sağ üstten birini seç.'));}
function takeCand(i){if(!S.cand)return;if(i>=0){const c=S.cand.L[i];if(!c)return;if(S.pop>=cap()){say(tr('Önce ev kur: yer yok'));return;}S.pop++;(S.newc??=[]).push(c);syncJobs();S.news=tr('👤 {0} köye yerleşti.',c.nm);sfx('chime');}else S.news=tr('Adaylar başka köye gitti.');S.cand=null;adayOpen=false;save();render();}
let adayOpen=false;
function adayHtml(){const c=S.cand;return tr('<div class="row"><b>👤 Köye katılmak isteyenler</b><button data-act="adayclose">Kapat ✕</button></div><p>Birini seç: huyları işine, köyün mutluluğuna ve sofraya yansır. {0}</p><div class="cols">{1}</div><button class="choice" data-ad="-1">Hiçbirini alma</button>',S.pop>=cap()?tr('<b style="color:#b02a12">Evlerde yer yok: önce ev kur.</b>'):tr('Seçmezsen {0} gün içinde giderler.',c.day+3-S.day),c.L.map((a,i)=>'<button class="choice" data-ad="'+i+'" '+(S.pop>=cap()?'disabled':'')+'><b>'+a.nm+'</b><br>'+traitHtml(a.tr)+'<br><small>'+a.tr.map(t=>TRAITS[t][3]).join(' · ')+'</small></button>').join(''));}
let gorev=null;
function gorevHtml(){syncJobs();
 if(gorev==='all'){const e=emptyPlaces();return tr('<div class="row"><b>👷 Görevler · {0} köylü</b><button data-act="gclose">Kapat ✕</button></div><p>Bir köylünün görevini değiştirmek için <b>Değiştir</b>’e dokun, ya da haritada köylünün kendisine dokun. Bekçiler ve senin yerleştirdiğin ustalar (çoban, balıkçı, arıcı…) kendi işlerinde kalır.</p><div class="cols">{1}</div><div class="row"><span>{2}</span><button data-act="gauto">Otomatik dağıt</button></div>',S.asg.length,S.asg.map(a=>tr('<div class="row"><span><b>{0}</b> {1}<br><small>{2} · 🍲%{3} · 😴%{4}</small></span><button data-gv="{5}">Değiştir</button></div>',vName(a.id),traitHtml(a.tr),jobName(a.j),Math.round(needOf(a).tok),Math.round(a.enr),a.id)).join(''),e.length?tr('<b style="color:#b02a12">{0} iş yeri boş:</b> {1}',e.length,e.map(i=>jobName('b'+i).split(' · ')[1]).join(', ')):tr('Bütün iş yerlerinde çalışan var.'));}
 const a=S.asg.find(x=>x.id===gorev);if(!a)return tr('<div class="row"><b>Bu köylü artık köyde yok</b><button data-act="gclose">Kapat ✕</button></div>');
 const opts=[];S.b.forEach((k,i)=>{if(!B[k].w)return;const j='b'+i,o=S.asg.find(x=>x.j===j);opts.push([j,jobName(j),o?(o===a?tr('şu an burada'):tr('yer değiştirir: {0}',vName(o.id))):tr('boş, çalışan bekliyor')]);});
 for(const r of FREEJ){if(r==='balik'&&creekFar())continue;const n=S.asg.filter(x=>x.j==='f:'+r).length;opts.push(['f:'+r,ROLES[r][0],tr('{0} kişi · {1}',n,ROLES[r][1])]);}
 needOf(a);return tr('<div class="row"><b>{0} · {1}</b><button data-act="gclose">Kapat ✕</button></div><p>{2}<br>{3} · {4}{5}<br>{6} <small>{7}</small></p><p>Yeni görevini seç:</p><div class="cols">{8}</div><button class="choice" data-act="gall">👷 Tüm köylüler ve görevleri</button>',vName(a.id),jobName(a.j),civLine(a),needBar(a.tok,tr('🍲 Tokluk')),needBar(a.enr,tr('😴 Dinçlik')),homeMap().get(a.id)>=0?'':tr(' · <b style="color:#b02a12">evsiz: ev kur</b>'),traitHtml(a.tr),(a.tr||[]).map(t=>TRAITS[t][3]).join(' · '),opts.map(([j,n,d])=>'<button class="choice'+(a.j===j?' on':'')+'" data-gj="'+j+'"><b>'+n+'</b><br><small>'+d+'</small></button>').join(''));}

function chainOn(){const on=staffed();return on.includes('degirmen')&&on.includes('ekmek');}
// ---- muhtar kararları: [başlık, anlatım, [seçenek, bedel, sonuç]] ----
const D=[
 [tr('Su kavgası'),tr('İki komşu tarla suyu yüzünden kavga ediyor.'),[[tr('Sırayla sulasınlar'),{},{happy:6}],[tr('Yeni ark kazdır'),{wood:15},{happy:12,food:12}]]],
 [tr('Kapıdaki aile'),tr('Başka köyden kaçan bir aile sığınmak istiyor.'),[[tr('Köye al'),{food:10},{pop:2,happy:4}],[tr('Geri çevir'),{},{happy:-6}]]],
 [tr('Kurt izi'),tr('Çoban ağılın yakınında kurt izi görmüş.'),[[tr('Nöbet tuttur'),{food:5},{happy:4}],[tr('Bir şey olmaz de'),{},{risk:['food',-18,.5,tr('Kurtlar ağıla daldı: -18 erzak.'),tr('Kurt uğramadı.')]}]]],
 [tr('Köyde düğün'),tr('Aile muhtardan düğün için destek istiyor.'),[[tr('Davul zurna tut'),{gold:15},{happy:16}],[tr('Hayırlı olsun de'),{},{happy:-2}]]],
 [tr('Gezgin tüccar'),tr('Meydana bir tüccar geldi.'),[[tr('Erzak sat: +25 altın'),{food:20},{gold:25}],[tr('Odun al: +30 odun'),{gold:20},{wood:30}],[tr('Uğurla'),{},{}]]],
 [tr('Akan dam'),tr('Yaşlı Hatice ninenin damı akıyor.'),[[tr('İmeceyle onar'),{wood:10},{happy:11}],[tr('Sonra bakarız'),{},{happy:-7}]]],
 [tr('Komşudan yardım'),tr('@ kıtlık çekiyor, erzak istiyor.'),[[tr('Yardım gönder'),{food:20},{happy:8,gold:14}],[tr('Bizde de yok'),{},{happy:-4}]]],
 [tr('Okul isteği'),tr('Aileler çocuklar için öğretmen istiyor.'),[[tr('Öğretmen tut'),{gold:20},{happy:15}],[tr('Şimdilik olmaz'),{},{happy:-5}]]],
 [tr('Yağlı güreş'),tr('Gençler köyde güreş düzenlemek istiyor.'),[[tr('Düzenle'),{food:15,gold:10},{happy:18,risk:['gold',30,.5,tr('Seyirci akın etti: +30 altın.'),tr('Güreş neşe içinde geçti.')]}],[tr('Vazgeç'),{},{happy:-3}]]],
 [tr('Bekçi harçlığı'),tr('Bekçiler harçlıklarına zam istiyor.'),[[tr('Zam ver'),{gold:10},{happy:5,guards:0}],[tr('Veremem de'),{},{happy:-6,risk:['guards',-1,.5,tr('Bir bekçi görevi bıraktı.'),tr('Bekçiler söylenip işine döndü.')]}]]],
 [tr('Define söylentisi'),tr('Eski çeşmenin altında altın olduğu konuşuluyor.'),[[tr('Kazdır'),{food:10},{risk:['gold',45,.4,tr('Küp çıktı: +45 altın!'),tr('Kazıdan taş çıktı.')]}],[tr('Boş laf de'),{},{}]]],
 [tr('Tohum seçimi'),tr('Ziraat memuru yeni bir buğday tohumu öneriyor.'),[[tr('Yeni tohumu al'),{gold:18},{risk:['food',40,.7,tr('Yeni tohum tuttu: +40 erzak.'),tr('Tohum bu toprağa uymadı.')]}],[tr('Eski usul devam'),{},{}]]],
 [tr('İmece günü'),tr('Köylüler yol ve ark için imece yapmak istiyor.'),[[tr('İmeceye katıl, yemek ver'),{food:12},{happy:10,wood:12}],[tr('Gerek yok'),{},{happy:-3}]]],
 // mevsime özel kararlar (dördüncü alan: mevsim)
 [tr('Yayla göçü'),tr('Çobanlar sürüleri serin yaylaya çıkarmak istiyor.'),[[tr('Yaylaya çıksınlar'),{food:8},{food:25,gold:10,happy:4}],[tr('Köyde kalsınlar'),{},{}]],0],
 [tr('Kış hazırlığı imecesi'),tr('Kadınlar tarhana, pekmez ve kurutmalık için imece yapmak istiyor.'),[[tr('Ürün ver, imece kurulsun'),{food:15},{food:35,happy:8}],[tr('Gerek yok'),{},{happy:-3}]],2],
 [tr('Hıdırellez'),tr('Gençler Hıdırellez için çayır kenarında ateş yakıp şenlik yapmak istiyor.'),[[tr('Şenliği düzenle'),{food:12},{happy:16}],[tr('Bu yıl olmaz'),{},{happy:-4}]],0],
 [tr('Harman imecesi'),tr('Harman zamanı geldi, komşu köylüler yardıma geldi.'),[[tr('Sofra kur, birlikte harmanla'),{food:15},{food:45,happy:6}],[tr('Kendimiz hallederiz'),{},{}]],1],
 [tr('Kışlık hazırlık'),tr('Kasabadan gelen tüccar kışlık odun satıyor.'),[[tr('60 odun al'),{gold:22},{wood:60}],[tr('Ormandan keseriz'),{},{}]],2],
 [tr('Yol kardan kapandı'),tr('Kasaba yolu kardan kapandı, köy dünyadan koptu.'),[[tr('Kar küretin, yolu açın'),{food:10},{happy:6,gold:8}],[tr('Bahara kadar bekleyelim'),{},{happy:-6}]],3]];
D.push(
 [tr('Gezgin ozan'),tr('Bir ozan kopuzuyla gelip eski destanları okumak istiyor.'),[[tr('Ağırla, dinleyelim'),{food:8},{happy:12}],[tr('Yoluna gitsin'),{},{}]]],
 [tr('Uzak diyardan tüccar'),tr('Bir tüccar ipek ve baharat getirdi; yolların haberini de biliyor.'),[[tr('İpek al'),{gold:30},{happy:16}],[tr('Bir sofra kur, haber al'),{food:10},{happy:5,gold:6}]]],
 [tr('Kaçan sürü'),tr('Komşuların kaçan sürüsü senin otlağına girdi.'),[[tr('Sahibine geri gönder'),{},{happy:5}],[tr('Sürüye el koy'),{},{food:24,happy:-6}]]],
 [tr('Kervan sıkıştı'),tr('Çarşıya giden kervanını yol kesiciler sıkıştırdı.'),[[tr('Bekçi gönder'),{food:6},{gold:16,happy:3}],[tr('Kervanı geri çağır'),{},{happy:-4}]]],
 [tr('Gezgin usta'),tr('Bir demirci ustası silahları bilemek için konaklamak istiyor.'),[[tr('Ustayı ağırla'),{food:8,gold:10},{happy:6,wood:10}],[tr('Yerimiz yok'),{},{}]]],
 [tr('Kapalı sandık'),tr('Bir gezgin, içinde ne olduğunu kendisinin de bilmediği eski bir sandık satıyor.'),[[tr('Satın al (20 altın)'),{gold:20},{risk:['gold',55,.55,tr('Sandıktan eski sikkeler çıktı: +55 altın!'),tr('Sandık boş çıktı, içinden yalnız toz döküldü.')]}],[tr('İlgilenme'),{},{}]]],
 [tr('Kuyruklu yıldız'),tr('Gece gökte parlak bir kuyruklu yıldız görüldü. Köylüler meraklı, kimi uğur, kimi uğursuzluk diyor.'),[[tr('Şenlik yap (10 erzak)'),{food:10},{happy:10}],[tr('Uğursuzluk sayılır de'),{},{happy:-4}]]],
 [tr('Yabancı usta'),tr('Uzak diyardan gelen bir usta iş arıyor.'),[[tr('İşe al (25 altın)'),{gold:25},{risk:['wood',45,.7,tr('Usta işini bildi: ormandan +45 odun getirdi.'),tr('Usta bir gece eşyasını toplayıp kayboldu.')]}],[tr('Teşekkür et'),{},{}]]],
 [tr('Falcı kadın'),tr('Köye gelen bir falcı, köyün yakınında gömülü bir şey olduğunu söylüyor.'),[[tr('Kazdır (10 erzak)'),{food:10},{risk:['gold',40,.5,tr('Falcı haklı çıktı: toprağın altından +40 altın!'),tr('Kazdılar, kazdılar, bir şey çıkmadı.')]}],[tr('İnanma'),{},{}]]]);
const RES={food:tr('erzak'),wood:tr('odun'),gold:tr('altın'),happy:tr('mutluluk'),pop:tr('kişi'),tas:tr('taş'),maden:tr('demir'),cevher:tr('değerli taş'),bakir:tr('bakır'),komur:tr('kömür'),kalay:tr('kalay')};
let canPay=c=>Object.entries(c[1]).every(([k,v])=>S[k]>=v)&&!(c[2].pop&&S.pop>=cap());
let decText=d=>d[1].replace('@',rname(S.dv||0));
function choose(i){
 if(S.dec===null||battle)return;const d=D[S.dec],c=d[2][i];if(!c||!canPay(c))return;
 const msg=[d[0]+': '+c[0].toLocaleLowerCase('tr-TR')+'.'];
 for(const [k,v] of Object.entries(c[1]))S[k]-=v;
 for(const [k,v] of Object.entries(c[2])){if(k==='risk'){const [r,n,pr,yes,no]=v;if(Math.random()<pr){S[r]=Math.max(0,S[r]+n);msg.push(yes);}else msg.push(no);}
  else if(k==='pop')S.pop=Math.min(cap(),S.pop+v);else S[k]=Math.max(0,S[k]+v);}
 S.happy=Math.min(100,S.happy);S.dec=null;S.news=[...msg,...quests()].join(' ');save();render();
}
function newDecision(){const fit=i=>D[i][4]!=='ozel'&&(D[i][3]===undefined||D[i][3]===season());let pool=D.map((_,i)=>i).filter(i=>fit(i)&&!S.seen.includes(i));if(!pool.length){S.seen=[];pool=D.map((_,i)=>i).filter(fit);}const i=pool[Math.floor(Math.random()*pool.length)];S.seen.push(i);S.dec=i;
 const free=RIVALS.map((_,j)=>j).filter(j=>!S.taken.includes(j)).sort((a,b)=>S.rv[a].food/S.rv[a].pop-S.rv[b].food/S.rv[b].pop);S.dv=free.length?free[0]:0;} // yardım isteyen, en aç köy
const OCK={tas:'tasocak',maden:'madenocak',bakir:'bakirocak',kalay:'kalayocak',komur:'komurocak',altin:'altinocak',cevher:'cevherocak'},OCT=Object.keys(OCK);
const ocakOK=t=>!!OCK[t]&&!bOff(OCK[t])&&!rsGate(OCK[t])&&(cag()?ageOf(OCK[t]):(ERA_OF[OCK[t]]||1))<=level();
function ocakType(i){// 1 eklenti bu fonksiyonda birleşti
const ocakType$0=(i)=>{const q=slot(i);let best=null,bd=1e9;for(const r of S.res||[]){if(!ocakOK(r.t)||!(r.a>0)||r.g)continue;const d=Math.hypot(r.x-q.x,r.y-q.y);if(d<bd&&d<460){bd=d;best=r.t;}}return best;};
const ocakType$1=(i)=>{S.ocp??={};const p=S.ocp[bk(i)];if(p&&ocakOK(p)&&resNear(p,slot(i),460)&&(S.res||[]).some(q=>q.t===p&&q.a>0&&!q.g&&Math.hypot(q.x-slot(i).x,q.y-slot(i).y)<460))return p;return ocakType$0(i);};
return ocakType$1(...arguments);}
const hasDepot=k=>count('d_'+k)>0||count('ambar')>0;
const depotBonus=k=>{let m=0;S.b.forEach((b,i)=>{if(b==='d_'+k)m=Math.max(m,.25+.1*(lvOf(i)-1));else if(b==='ambar')m=Math.max(m,.2+.08*(lvOf(i)-1));});return m;};
const boost=(k,n)=>Math.round(n*dz().prod*(1+depotBonus(k))*regMul(k)*ttK(k)*(window.MuhtarProd?MuhtarProd():1)); // Muhtar Kartı: +%5
function addFood(k,n){S.food+=n;S.st[k]=(S.st[k]||0)+n;}
// erzak harcanınca ürün stokları da oransal azalır
function reconcile(){let sum=0;for(const k in S.st)sum+=S.st[k];if(sum>S.food){const r=Math.max(0,S.food)/sum;for(const k in S.st)S.st[k]=Math.floor(S.st[k]*r);}}
const stockOf=k=>k==='odun'?S.wood:k==='bugday'?S.wheat:k==='un'?S.flour:S.st[k]||0;
function nextDay(){// 2 eklenti bu fonksiyonda birleşti
const nextDay$0=()=>{
 if(battle||S.over||S.dec!==null)return;
 dayT=0;reconcile();const P={},pr=(k,n)=>{P[k]=(P[k]||0)+n;};
 const was={food:S.food,wood:S.wood,gold:S.gold,pop:S.pop,happy:S.happy};
 const before=season();S.day++;addXp(15);const msg=[],now=season();
 if(now!==before)msg.push(tr('{0} geldi. {1}',SEASONS[now][0],SEASONS[now][1]));
 S.wx=rollWx(now);const cm=cropMul();
 if(!['gunes','kar'].includes(S.wx))msg.push(WX[S.wx][0]+' '+WX[S.wx][1]+': '+WX[S.wx][2]+'.');
 undo=null;let free=S.pop-S.guards-people();
 for(const e of S.x){const w=now===3;
  if(e.k==='coban'){pr('sut',1);S.gold++;}if(e.k==='balikci')pr('balik',2);if(e.k==='ciftci'&&!w)pr('sebze',2);if(e.k==='toplayici')pr('odun',2);if(e.k==='arici'&&!w){pr('bal',1);S.gold+=2;}}
 herd(now===3,staffed().includes('mandira'),pr);
 let vjoy=0,vgold=Math.round(10*sumF('gunes')+18*sumF('ruzgar')*windMul());for(const e of S.x){const v=VEH[e.k];if(!v)continue;const bk_=bkKat(e);/* bakımsız araç az iş yapar, js/bakim.js */vjoy+=(v.joy||0)*bk_;vgold+=Math.round((v.gold||0)*bk_);
  for(const k in v.make||{})if(!(now===3&&(k==='bugday'||k==='sebze'||k==='meyve')))pr(k,v.make[k]*bk_);}
 S.gold+=vgold;S.happy+=Math.min(8,vjoy);
 S.gold+=(S.ships||[]).reduce((t,s)=>t+SHIPS[s.t].trade,0);
 S.b.forEach((k,i)=>{const o=B[k]&&B[k].gen;if(!o||o.nowin&&now===3)return;const m=mult(lvOf(i));if(o.food)S.food+=Math.round(o.food*m);if(o.wood)S.wood+=Math.round(o.wood*m);if(o.gold)S.gold+=Math.round(o.gold*m);if(o.happy)S.happy+=o.happy;});
 S.happy-=Math.floor(S.pop/10); // kalabalık köy daha çok hizmet ister
 if(S.kok==='halk')S.happy+=2;
 S.happy+=Math.min(12,sumL('cesme')+sumL('kahve',1)+sumL('okul',1)+sumL('cami',2)+sumL('saglik')+2*nx('davulcu')+(typeof keJoy==='function'?keJoy():0)+roadJoy());
 syncJobs();const onJob=new Set(S.asg.map(a=>a.j));
 S.b.forEach((k,i)=>{
  if(!B[k].w)return;
  if(!onJob.has('b'+i))return; // çalışanı olmayan iş yeri üretmez
  if(winterIdle(k)){pr('odun',2);return;}
  if(k==='tarla'){if(++S.age[i]>=3){S.age[i]=0;const h=[22,38,30,8][now]+Math.min(15,5*nx('okuz'));const hh=Math.round(h*mult(lvOf(i))*workMul(i));pr('bugday',hh);msg.push(tr('Tarlada hasat var: {0} buğday.',boost('bugday',hh*cm)));}}
  const M=mult(lvOf(i))*workMul(i),R_=v=>Math.round(v*M);
  if(k==='bostan')pr('sebze',R_(now===1?7:now===2?5:now===3?2:4));
  if(k==='meyve'){pr('meyve',R_(now===1?6:now===2?5:2));S.gold+=R_(2);}
  if(k==='ahir'){pr('sut',R_(4));pr('yumurta',R_(4));S.gold+=R_(3);}
  if(k==='oduncu')pr('odun',R_(9));
  if(B[k].near){const t=k==='ocak'?ocakType(i):B[k].near;if(!t)return;const kk=k==='ocak'?OCK[t]:k,want=kk==='cevherocak'?(Math.random()<.5*M?1:0):R_({tasocak:4,komurocak:3,altinocak:3}[kk]||2),got=takeRes(t,want,slot(i),460);if(t==='altin'){S.gold+=got*2;if(got&&Math.random()<.25)msg.push(tr('🪙 Altın ocağından {0} altın çıktı.',got*2));}else S[t]=(S[t]||0)+ttMine(got,i);if(want&&!got&&!resNear(t,slot(i),460)&&Math.random()<.3)msg.push(tr('{0} çevresinde {1} kalmadı: yenisi zamanla çıkar.',B[k].n,RES[t]));if(got&&t==='cevher')msg.push(tr('💎 Değerli taş ocağından {0} değerli taş çıktı!',got));}
 });
 if(S.res)resDay(msg);
 if(count('medrese'))addXp(Math.round(8*sumF('medrese')));if(count('anit'))addXp(25*count('anit'));
 for(const r of MINE){const c=mineCap(r);if((S[r]||0)>c){S[r]=c;if(Math.random()<.35)msg.push(tr('{0} dolu: fazla {1} çürüdü gitti. {2} kur.',r==='cevher'?tr('Hazine'):tr('Taş ve maden deposu'),RES[r],r==='cevher'?tr('Hazine odası'):tr('Taş ve maden deposu')));}}
 {const pa=profAge();let zg=0,kx=0,sf=0,tm=0;for(const a of S.asg){if(a.hs||typeof yldMu!=='undefined'&&yldMu(a.id))continue;/* hasta yatıyor ya da oyuncunun yanında */if(a.j==='f:topla')pr('odun',1);else if(a.j==='f:balik')pr('balik',1);else if(a.j==='f:zanaat')zg+=2+Math.floor(pa/3);else if(a.j==='f:katip')kx+=6;else if(a.j==='f:sifaci')sf++;else if(a.j==='f:tamirci')tm++;else if(a.j==='f:kervan')zg+=3+(count('pazar')?2:0);else if(a.j==='f:ozan')S.happy+=1;else if(a.j==='f:harita')kx+=3;else if(a.j==='f:yazilim')zg+=10;else if(a.j==='f:astronot')kx+=25;else if(a.j[0]==='f')S.food++;}
  S.gold+=Math.round(zg*needMul(null));if(kx)addXp(kx);if(sf)S.happy+=Math.min(3,sf);if(tm)S.gold+=Math.min(tm*6,S.x.filter(e=>VEH[e.k]).length*2);} // odun toplayıcı, balıkçı, aşçı, su taşıyıcı
 for(const k in P){const n=boost(k,P[k]*(CROP.includes(k)?cm:1));if(k==='odun')S.wood+=cutWood(n);else if(k==='bugday')S.wheat+=n;else addFood(k,n);}
 if(count('sera'))addFood('sebze',boost('sebze',Math.round(10*sumF('sera')))); // sera havadan etkilenmez
 if(chainOn()){const flourIn=Math.min(S.flour,Math.round(12*sumF('ekmek')));S.flour-=flourIn;const bread=boost('ekmek',flourIn*2);if(bread){addFood('ekmek',bread);msg.push(tr('Fırından {0} erzaklık ekmek çıktı.',bread));}
  const mill=Math.min(S.wheat,Math.round(12*sumF('degirmen')));S.wheat-=mill;S.flour+=boost('un',mill);}
 else{S.food+=S.wheat+S.flour;S.wheat=0;S.flour=0;}
 // bozulma
 let rot=0;for(const k in PERISH){const s=S.st[k]||0;if(!s)continue;const loss=Math.floor(s*PERISH[k]*[1,1.3,1,.5][now]*perishMul()*(hasDepot(k)?.35:1)*(count('kiler')||count('ambar')?.5:1));if(loss>0){S.st[k]-=loss;S.food-=loss;rot+=loss;}}
 if(rot>=6)msg.push(tr('{0} erzak bozuldu: depo kurarsan azalır.',rot));
 if(now===3){let h=Math.round(heat()*.7*(S.wx==='tipi'?2:S.wx==='ayaz'?1.5:1));{const c=Math.min(Math.floor(S.komur||0),Math.ceil(h/2));S.komur=(S.komur||0)-c;h=Math.max(0,h-c*2);}if(S.wood>=h)S.wood-=h;else{S.wood=0;S.happy-=8;msg.push(tr('Ocaklar söndü, köy üşüyor: odun gerek!'));}}
 S.food-=S.pop;
 {const sc=storeCap();if(S.food>sc){const lost=Math.ceil((S.food-sc)*.15);S.food-=lost;msg.push(tr('Ambar taştı: {0} erzak çürüdü. Depo kur ya da pazarda sat.',lost));}}
 if(S.food<0){S.food=0;S.happy-=15;if(S.pop>3){S.pop--;S.guards=Math.min(S.guards,S.pop-1);msg.push(tr('Erzak bitti, bir hane köyden ayrıldı.'));}}
 else S.happy+=3;
 if(S.taken.length){const t=tribute();S.gold+=t.gold;S.food+=t.food;} // bağlı köylerin payı
 if(count('pazar')&&S.pop>S.guards){const sell=Math.max(0,Math.min(Math.round((now===2?18:12)*sumF('pazar')),S.food-S.pop*3));if(sell){const gain=Math.round(sell*vprice(now)*(S.kok==='tuccar'?1.25:1));S.vsat=(S.vsat||0)+sell;S.food-=sell;S.gold+=gain;msg.push(tr('Pazarda {0} erzak {1} altına satıldı.',sell,gain));}
  const keep=Math.max(40+heat()*10,cag()&&level()<ERAS.length?Math.round(hallCost().wood*1.2):0)/* ana bina odunu satılmaz */,ws=Math.max(0,Math.min(Math.round(15*sumF('pazar')),S.wood-keep));if(ws){const wg=Math.round(ws*.5*(S.kok==='tuccar'?1.25:1));S.wood-=ws;S.gold+=wg;if(ws>=10)msg.push(tr('Fazla odun {0} altına satıldı.',wg));}}
 S.gold+=taxGold(); // köy salması: vergi düzeyine göre (civ bölümü)
 if(S.cand&&S.day>=S.cand.day+3){S.cand=null;msg.push(tr('Yerleşmek isteyen adaylar başka köye gitti.'));}
 if(!S.cand&&S.pop<cap()&&S.happy>=55&&S.food>S.pop*2&&Math.random()<.35*grGoc())offerCands(msg);
 traitDay(msg);
 {const n=needAvg();if(n.tok<35){S.happy-=3;msg.push(tr('Köylüler aç kalıyor (tokluk %{0}): aşevi kur, ambarda erzak tut.',n.tok));}if(n.enr<35){S.happy-=2;msg.push(tr('Köylüler yorgun (dinçlik %{0}): herkese yetecek ev kur.',n.enr));}}
 if(S.happy<25&&S.pop>6&&Math.random()<.35){S.pop--;S.guards=Math.min(S.guards,S.pop-1);msg.push(tr('Mutsuz bir aile şehre göç etti.'));}
 const r=Math.random();
 if(r<.07){S.food+=14;msg.push(tr('Bereketli yağmur: +14 erzak.'));}
 else if(r<.11&&count('ahir')){if(nightWatch())msg.push(tr('🔦 Gece nöbetçi bekçiler ağıla yaklaşan kurdu kovdu.'));else{S.food=Math.max(0,S.food-10);msg.push(tr('Kurt gece ağıla girdi: -10 erzak. Gece nöbeti için bekçi yetiştir.'));}}
 else if(r<.16){S.wood+=18;msg.push(tr('Gezgin kervan odun bıraktı: +18.'));}
 else if(r<.20){S.happy+=10;msg.push(tr('Köyde düğün var, herkes neşeli.'));}
 else if(r<.24&&S.day>3){if(nightWatch()){S.gold+=6;msg.push(tr('🔦 Nöbetçiler gece köye giren hırsızı yakaladı: +6 altın ödül.'));}else{const l=Math.min(20,Math.floor(S.gold*.08));S.gold-=l;msg.push(tr('Gece köye hırsız girdi: -{0} altın. Nöbet tutacak bekçi yok!',l));}}
 if(S.pop>8&&Math.random()<(now===3?.06:.03)*(rsHas('kanal')?.5:1)){if(count('saglik')||S.asg.some(a=>a.j==='f:sifaci'&&!a.hs))msg.push(tr('Grip salgını başladı, sağlık ocağı yayılmasını önledi.'));else{S.pop--;S.guards=Math.min(S.guards,S.pop-1);S.happy-=6;msg.push(tr('Salgın: bir köylü hayatını kaybetti. Sağlık ocağı kur.'));}}
 {const a=S.x.filter(e=>e.k in ANIMALS);if(a.length>4&&Math.random()<.035){if(count('saglik'))msg.push(tr('Hayvanlarda şap görüldü, veteriner tedavi etti.'));else{const e=a[Math.floor(Math.random()*a.length)];S.x.splice(S.x.indexOf(e),1);msg.push(tr('Şap hastalığı: bir {0} telef oldu.',X[e.k][0].toLocaleLowerCase('tr-TR')));}}}
 if(was.happy>60){const up=S.happy-was.happy;if(up>0)S.happy=was.happy+Math.round(up*Math.max(.2,(100-was.happy)/40));} // mutluluk yükseldikçe köylünün beklentisi de büyür
 if(S.happy>50)S.happy-=Math.floor((S.happy-50)/10);
 S.happy=Math.max(0,Math.min(100,S.happy));
 for(const q of S.req.filter(a=>S.day-a.day>=4)){S.happy=Math.max(0,S.happy-5);msg.push(tr('{0} beklemekten yoruldu, küsüp gitti.',REQ[q.t][0]));}
 S.req=S.req.filter(a=>S.day-a.day<4);
 if(Math.random()<.25){const n=S.req.length;addReq();if(S.req.length>n)msg.push(REQ[S.req.at(-1).t][0]+(kab()?tr(' otağın kapısında.'):tr(' muhtarlığın kapısında.')));}
 dqDay(msg);mystDay(msg);devDay(msg);reconcile();msg.push(...quests());
 S.dl={food:S.food-was.food,wood:S.wood-was.wood,gold:S.gold-was.gold,pop:S.pop-was.pop,happy:S.happy-was.happy};
 peaceDay(msg);marketDay(now);diploDay(msg);caravanTrade(msg);{const rm=rivalDay(now);if(rm.length)msg.push(rm.find(m=>m[0]==='⚔'||m.startsWith('🕊'))||rm[Math.floor(Math.random()*rm.length)]);}
 if(kab()&&(S.atk==null||S.taken.includes(S.atk)))S.atk=pickAtk();
 if(S.day%3===0&&S.day<S.raid)newDecision();
 if(SEA()&&count('liman')&&shipAge()>=4){if(S.pirate==null)S.pirate=S.day+10+Math.floor(Math.random()*6);
  if(S.day>=S.pirate&&!battle&&!OFFL&&S.day<S.raid){const n=Math.max(1,Math.round((.5+level()/4+(S.pirN||0)*.3)*dz().raid));S.pirN=(S.pirN||0)+1;
   const foes=S.rv.map((v,i)=>i).filter(i=>overseas(i)&&!S.taken.includes(i)&&!S.peace.includes(i)&&(S.rv[i].fleet||0)>0),fo=foes.length&&Math.random()<.5?foes[Math.floor(Math.random()*foes.length)]:null;
   if(fo!=null){const fv=S.rv[fo],m_=Math.max(1,Math.round(fv.fleet*.7));if(warships()){startBattle('sea',m_,undefined,{rival:fo,atk:fo,etype:shipFor(rivalEra(fo))});msg.unshift(tr('⚓ {0}{1} donanması kıyıya saldırıyor: {2} gemi!',rname(fo),KW(),m_));}else{const a=Math.floor(S.gold*.2);S.gold-=a;fv.gold+=a;S.pirate=S.day+12+Math.floor(Math.random()*7);msg.unshift(tr('⚓ {0} donanması kıyıyı yağmaladı: {1} altın. Savaş gemin yok!',rname(fo),a));}}
   else if(warships()){startBattle('sea',n);msg.unshift(tr('⚓ KORSANLAR! {0} korsan gemisi kıyıya yaklaşıyor.',n));}
   else{const a=Math.floor(S.gold*.2);S.gold-=a;S.pirate=S.day+12+Math.floor(Math.random()*7);msg.unshift(tr('🏴‍☠️ Korsanlar kıyıyı yağmaladı: {0} altın. Savaş gemin yok!',a));}}
  else if(S.pirate-S.day===2)msg.push(tr('Gözcü: ufukta korsan yelkenleri görüldü.'));}
 const ak=kab()&&S.atk!=null;
 if(!ak&&S.rtg===undefined&&S.raid-S.day<=2)S.rtg=raidTarget();
 const rt=ak||S.rtg==null||!S.rv[S.rtg]||S.taken.includes(S.rtg)?null:S.rtg;
 if(S.day>=S.raid){delete S.rtg;if(rt!=null)banditRaid(rt,msg);else{startBattle('def',raidN());battle.atk=ak?S.atk:null;msg.unshift((ak?tr('AKIN! {0} boyu obaya saldırıyor',rname(S.atk)):tr('BASKIN! Haydutlar köye saldırıyor'))+': '+armyText(battle.u)+'.');}}
 else if(S.raid-S.day<=2)msg.unshift(rt!=null?tr('Gözcü: haydutlar bu kez {0}{1} üzerine gidiyor, {2} gün sonra varırlar.',rname(rt),KW(),S.raid-S.day):tr('Gözcü: {0} {1} gün var, {2} gelecekler!',ak?tr('{0} akınına',rname(S.atk)):tr('baskına'),S.raid-S.day,SIDES[S.side]));
 campDay(msg);if(!battle)wildDay(msg);
 S.news=msg.slice(0,4).join(' ')||tr('Sakin bir gün geçti.');checkWork(true);
 save();render();
};
const nextDay$1=()=>{const d0=S&&S.day;nextDay$0(...arguments);if(S&&S.day>d0)recHist();};
const nextDay$2=()=>{const r=nextDay$1(...arguments);if(S&&S.rs&&!battle){const msg=[];ttDay(msg);if(msg.length)S.news=(S.news&&S.news!==tr('Sakin bir gün geçti.')?S.news+' ':'')+msg.slice(0,2).join(' ');}return r;};
return nextDay$2(...arguments);}
function feast(){if(battle||S.dec!==null||S.food<25){say(tr('25 erzak gerekiyor'));return;}S.food-=25;S.happy=Math.min(100,S.happy+18);S.news=tr('Köy sofrası kuruldu, mutluluk arttı.');say(S.news);save();render();}
// ---- süreli işler: oyun zamanına bağlıdır (gün × DAYLEN + günün içindeki zaman) ----
const gt=()=>(S.day-1)*DAYLEN+dayT,wleft=o=>Math.max(0,o.end-gt()),rushCost=t=>Math.max(1,Math.ceil(t/4));
const buildTime=k=>Math.round(Math.max(8,Math.min(45,(B[k].o+B[k].a)/3))*(L5()>=4?.7:1)*buildGeo()*(1-ttE('build')));
const upTime=i=>Math.round(12*lvOf(i)*(B[S.b[i]].a>30?1.4:1));
const silahL=()=>Math.max(1,...S.b.map((k,i)=>k==='silahhane'||k==='kulube'?lvOf(i):0));
const armCost=k=>{const n=(S[k]||0)+1;return k==='arm'?{gold:25*n,wood:12*n}:{gold:20*n,wood:22*n};};
const armTime=k=>Math.round(25*((S[k]||0)+1)/(1+.25*(silahL()-1)));
function finishCons(c){// 1 eklenti bu fonksiyonda birleşti
const finishCons$0=(c)=>{const k=c.k;S.b.push(k);S.lv.push(1);S.age.push(0);S.p.push(c.r?[c.x,c.y,c.r]:[c.x,c.y]);wearNorm();S.cond[S.b.length-1]=100;if(S.b.length>S.maxB){S.maxB=S.b.length;addXp(15);}if(B[k].w){syncJobs();const f=freeMost();if(f)f.j='b'+(S.b.length-1);}return tr('🏗️ {0} tamamlandı.',B[k].n);};
const finishCons$1=(c)=>{finishCons$0(c);const i=S.b.length-1;if(S.b[i]===c.k){S.bt??={};S.bt[bk(i)]=stageNow();}};
return finishCons$1(...arguments);}
function checkWork(keep){if(!S||S.diff===null||!S.cons||battle)return;const now=gt(),t=[];
 for(const c of S.cons.filter(c=>c.end<=now)){S.cons.splice(S.cons.indexOf(c),1);t.push(finishCons(c));}
 for(const u of S.upq.filter(u=>u.end<=now)){S.upq.splice(S.upq.indexOf(u),1);if(S.b[u.i]){S.lv[u.i]=lvOf(u.i)+1;if(S.cond)S.cond[u.i]=100;addXp(10);t.push(tr('⬆ {0} seviye {1} oldu.',B[S.b[u.i]].n,S.lv[u.i]));}}
 while(S.sq&&S.sq.end<=now){const k=S.sq.k,e=S.sq.end;S.ships=S.ships||[];S.ships.push({id:++S.nid,t:k});S.sq=null;addXp(20);t.push('⚓ '+SHIPS[k].n+tr(' denize indirildi!'));const n=(S.sqq||[]).shift();if(n)S.sq={k:n.k,end:Math.max(e,now-n.tot+1)+n.tot,tot:n.tot};}
 while(S.tq&&S.tq.length&&S.tq[0].end<=now){const o=S.tq.shift();t.push(trainDone(o.k));if(S.tq[0])S.tq[0].end=Math.max(o.end,now-S.tq[0].tot+1)+S.tq[0].tot;}
 if(S.hq&&S.hq.end<=now){S.hq=null;t.push(eraAdvance());}
 if(S.rq&&S.rq.end<=now){const k=S.rq.k;S[k]=(S[k]||0)+1;S.rq=null;addXp(15);t.push(tr('{0}. seviyeye çıktı!',(k==='arm'?tr('🗡️ Silahlar '):tr('🛡️ Zırhlar '))+S[k]));}
 if(!t.length)return;t.push(...quests());S.news=t.join(' ')+(keep?' '+S.news:'');sfx('chime');save();render();}
function rush(v){let o=null;if(v==='t')o=(S.tq||[])[0];else if(v==='q')o=S.sq;else if(v==='r')o=S.rq;else if(v==='h')o=S.hq;else{const[t,n]=v.split(':');o=t==='c'?S.cons[+n]:S.upq.find(u=>u.i===+n);}if(!o)return;const c=rushCost(wleft(o));if(S.gold<c){say(tr('{0} altın gerekiyor',c));return;}S.gold-=c;o.end=gt();consSel=null;checkWork();render();}
function startArm(k){if(S.rq||battle)return;const n=S[k]||0;if(n>=Math.min(5,cag()?Math.ceil(level()/2):level())){say(tr('Sonraki seviye için çağ atla'));return;}const c=armCost(k);for(const[r,v]of Object.entries(c))if(S[r]<v){say(tr('{0} yetmiyor',RES[r]));return;}
 for(const[r,v]of Object.entries(c))S[r]-=v;const d=armTime(k);S.rq={k,end:gt()+d,tot:d};S.news=tr('{0} işe koyuldu: {1} sn.',k==='arm'?tr('Silah ustaları'):tr('Zırh ustaları'),d);sfx('place');save();render();}
const pbar=(f,l)=>'<p style="margin:6px 0 2px">'+l+'</p><div class="pbar"><i style="width:'+Math.round(100*Math.max(0,Math.min(1,f)))+'%"></i></div>';
function consHtml(ci){const c=S.cons[ci],l=wleft(c);return tr('<div class="row"><b>🏗️ {0} yapılıyor</b><button data-act="cclose">Kapat ✕</button></div>{1}<button class="choice" data-rush="c:{2}">⚡ Hemen bitir · {3} altın</button>',B[c.k].n,pbar(1-l/c.tot,tr('Ustalar çalışıyor. Kalan: <b>{0} sn</b> <small>(gündüz yaklaşık 60 sn; zaman akarken ilerler)</small>',Math.ceil(l))),ci,rushCost(l));}
function armHtml(){const r=S.rq,row=(k,nm,ic,desc)=>{const n=S[k]||0,c=armCost(k),cap=Math.min(5,cag()?Math.ceil(level()/2):level()),busy=r&&r.k===k;
  const w=n>=5?tr('en yüksek seviye'):n>=cap?tr('çağ {0} gerekiyor',n+1):r?tr('başka geliştirme sürüyor'):Object.entries(c).some(([a,v])=>S[a]<v)?tr('kaynak yetmiyor'):'';
  return'<div class="req"><b>'+ic+' '+nm+' '+n+'/5</b> <small>'+desc+'</small>'+(busy?tr('{0}<button data-rush="r">⚡ Hemen bitir · {1} altın</button>',pbar(1-wleft(r)/r.tot,tr('⏳ Kalan {0} sn',Math.ceil(wleft(r)))),rushCost(wleft(r))):tr('<br><button data-arm="{0}" {1}>Geliştir · {2} · {3} sn{4}</button>',k,w?'disabled':'',Object.entries(c).map(([a,v])=>v+' '+RES[a]).join(', '),armTime(k),w?' ('+w+')':''))+'</div>';};
 return tr('<p><b>⚔️ Geliştirmeler</b> <small>(kışla seviyesi yükseldikçe hızlanır)</small></p>{0}{1}',row('arm',tr('Silahlar'),'🗡️',tr('her seviye vuruş +%10')),row('zrh',tr('Zırh ve kalkan'),'🛡️',tr('her seviye can +%10')));}
function progBar(x,y,f,label){rect(x-42,y,84,11,'#000a',4);rect(x-40,y+2,80*Math.max(0,Math.min(1,f)),7,'#ffcf4a',3);text(label,x,y-6,14,'#fff3c8');}
function drawCons(c){const k=c.k,l=wleft(c),f=1-l/c.tot,fld=['tarla','bostan','meyve','bag'].includes(k);g.globalAlpha=.25+.55*f;g.drawImage(sprite(k==='tarla'?'tarla:0':k==='ev'?evKey(0,1):kabK(k,1)),c.x-85,c.y-115,170,150);g.globalAlpha=1;
 if(!fld){for(const dx of[-52,52])line(c.x+dx,c.y+20,c.x+dx,c.y-74,4,'#8a6b40');line(c.x-58,c.y-30,c.x+58,c.y-30,3,'#8a6b40');line(c.x-58,c.y-68,c.x+58,c.y-68,3,'#8a6b40');line(c.x-52,c.y+20,c.x+52,c.y-68,2,'#6f5030');}
 const a=Math.abs(Math.sin(time*6+c.x));person(c.x+70,c.y+4,'#8a5a30','#c9a84e',1,0,false,4);line(c.x+62,c.y-6,c.x+54,c.y-24+a*16,3,'#7a5530');rect(c.x+48,c.y-28+a*16,10,6,'#9aa3aa',2);
 if(cam.z>.25)progBar(c.x,c.y-132,f,tr('🏗️ {0} sn',Math.ceil(l)));}
function upBar(i,s){const u=S.upq.find(u=>u.i===i);if(u&&cam.z>.25)progBar(s.x,s.y-132,1-wleft(u)/u.tot,tr('⬆ {0} sn',Math.ceil(wleft(u))));}
function place(k,x,y){
 if(isRoad(k))return roadTap(k,x,y);
 const r=k==='hall'?'':why(k);if(r){say(r);return false;}
 ({x,y}=spot(k,x,y));
 const r_=dondEl(k);if(!valid(k,x,y,r_)){say(k==='balikci'?tr('Çay kıyısına koy'):k==='ordek'?tr('Ördeği çaya koy'):B[k]&&resBlock(x,y)?(resBlock(x,y).t==='agac'?tr('🌲 Burada koru var: koruya dokun, köylüler kessin, yer açılsın'):tr('🪨 Burada kaya var: dokun, köylüler kırsın, yer açılsın')):B[k]&&!inB(x,y,forBox())&&woody(x,y)?tr('🌲 Burası sık orman, köye daha yakın bir yer seç'):fitWhy(k,x,y));return false;}
 const before=JSON.stringify(S);if(B[k])nudgeUnits(x,y);
 if(k!=='hall')for(const [res,v] of Object.entries(costOf(k)))S[res]-=v;
 if(k==='hall')S.hall=r_?[x,y,r_]:[x,y];
 else if(B[k]){const d=Math.round(buildTime(k)/(1+.15*Math.min(3,traitN('usta')))/(1+.1*Math.min(3,(S.asg||[]).filter(a=>a.j==='f:harita').length))/(1+.08*Math.min(4,isN('insaat'))+(rsHas('yapi')?.1:0))/hzInsa());S.cons.push({k,x,y,end:gt()+d,tot:d,...(r_?{r:r_}:{})});}
 else if(k==='muhtar')S.m=[x,y];
 else{S.x.push({k,x,y,id:++S.nid,...(k in WALLS?{v:r_===undefined?vertical(x):r_===2,q:0,...(r_===undefined?{}:{dv:1})}:r_&&DOND_X.includes(k)?{r:r_}:{})});if(PEOPLE.includes(k))S.pop++;if(GUARDS.includes(k))S.guards++;if(VEH[k]){const n=S.x.filter(e=>VEH[e.k]).length;if(n>S.maxV){S.maxV=n;addXp(15);}}}
 S.news=quests().join(' ');/* yapının üstünde süre çubuğu var: ayrıca haber yazılmaz */sfx('place');
 undo=before;clearTimeout(undoTimer);undoTimer=setTimeout(()=>{undo=null;banner();},6000);msg='';dondSon={k,x,y,u:undo};
 save();render();return true;
}
// ---- yollar ----
let roadStart=null,edit=false,sel=null,dragObj=null,tapRoad=null,dragOff={x:0,y:0};
const segDist=(x,y,r)=>{const[ax,ay]=r.a,[bx,by]=r.b,dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-ax-t*dx,y-ay-t*dy);};
const roadLen=r=>Math.hypot(r.b[0]-r.a[0],r.b[1]-r.a[1]);
const roadJoy=()=>Math.min(6,Math.floor(S.roads.reduce((n,r)=>n+roadLen(r)/300*ROAD[r.t].joy,0)));
function speedOn(x,y){let f=1;for(const r of S.roads)if(ROAD[r.t].fast>f&&segDist(x,y,r)<ROAD[r.t].w*.7)f=ROAD[r.t].fast;return f;}
function snapRoad(x,y){const R0=Math.max(34,20/cam.z);for(const r of S.roads)for(const e of[r.a,r.b])if(Math.hypot(x-e[0],y-e[1])<R0)return[e[0],e[1]];
 return[Math.round(Math.max(X0+60,Math.min(X1-60,x))/10)*10,Math.round(Math.max(Y0+60,Math.min(Y1-60,y))/10)*10];}
function roadTap(k,x,y){
 const r=why(k);if(r){say(r);return false;}
 const q=snapRoad(x,y);
 if(!roadStart){roadStart=q;say(tr('Şimdi yolun gideceği yere dokun'));return false;}
 const seg={t:k.slice(4),a:roadStart,b:q},L=roadLen(seg);
 if(L<30){say(tr('Biraz daha uzağa dokun'));return false;}
 if(L>900){say(tr('Çok uzun: daha yakın bir noktaya dokun'));return false;}
 const n=Math.ceil(L/100),cost=Object.entries(costOf(k)).map(([res,v])=>[res,v*n]);
 for(const[res,v]of cost)if(S[res]<v){say(tr('{0} {1} gerek',v,RES[res]));return false;}
 const before=JSON.stringify(S);for(const[res,v]of cost)S[res]-=v;
 S.roads.push(seg);roadStart=q;undo=before;clearTimeout(undoTimer);undoTimer=setTimeout(()=>{undo=null;banner();},6000);msg='';save();render();return true;
}
function drawRoads(){
 const by={};for(const r of S.roads)(by[r.t]||(by[r.t]=[])).push(r);
 g.lineCap='round';g.lineJoin='round';
 const path=list=>{g.beginPath();for(const r of list){g.moveTo(r.a[0],r.a[1]);g.lineTo(r.b[0],r.b[1]);}};
 const stroke=(list,w,c,dash)=>{g.strokeStyle=c;g.lineWidth=w;g.setLineDash(dash||[]);path(list);g.stroke();g.setLineDash([]);};
 for(const t in ROAD){const L=by[t];if(!L)continue;const o=ROAD[t],w=o.w;
  stroke(L,w+5,o.c[0]);stroke(L,w,o.c[1]);
  if(t==='toprak'){stroke(L,w*.56,'#a1835580');stroke(L,w*.3,o.c[1]);}
  if(t==='patika')stroke(L,4,'#c9b48066',[9,14]);
  if((t==='cakil'||t==='tas')&&cam.z>.3){g.lineCap='butt';const tas=t==='tas',lanes=tas?[-.33,-.11,.11,.33]:[-.3,-.05,.2,.34];
   lanes.forEach((off,k)=>{const moved=L.map(r=>{const d=roadLen(r)||1,px=-(r.b[1]-r.a[1])/d*off*w,py=(r.b[0]-r.a[0])/d*off*w;return{a:[r.a[0]+px,r.a[1]+py],b:[r.b[0]+px,r.b[1]+py]};});
    g.lineDashOffset=k*(tas?6:5);if(tas)stroke(moved,w*.19,k%2?'#b3aa9a':'#c6beae',[10,2.5]);else stroke(moved,3.2,k%2?'#706755':'#d8d0bc',[3.5,9+k*2]);});g.lineDashOffset=0;g.lineCap='round';}
  if(t==='asfalt'){stroke(L,w*.86,'#3b3d40');stroke(L,3,'#f2d33a',[18,16]);}
 }
 // suyu geçen yollara köprü
 for(const r of S.roads){const d=roadLen(r);if(!d)continue;const n=Math.ceil(d/14),ux=(r.b[0]-r.a[0])/d,uy=(r.b[1]-r.a[1])/d,w=ROAD[r.t].w/2+5;
  for(let i=0;i<=n;i++){const x=r.a[0]+ux*d*i/n,y=r.a[1]+uy*d*i/n;if(GEOV===3?c3Yak(x,y,4):Math.abs(x-riverX(y))<52||x<1440&&Math.abs(y-cy(x))<38){line(x-uy*w,y+ux*w,x+uy*w,y-ux*w,11,'#a97f4a');line(x-uy*w,y+ux*w,x-uy*(w+1),y+ux*(w+1),7,'#4a3120');line(x+uy*w,y-ux*w,x+uy*(w+1),y-ux*(w+1),7,'#4a3120');}}}
}
// ---- köy işleri: herkesin bir görevi var ----
const ROLES={kervan:[tr('Kervancı'),tr('kervanla yola çıkıyor'),'#8a5a2e'],ozan:[tr('Ozan'),tr('saz çalıp türkü söylüyor'),'#7a2230'],harita:[tr('Haritacı'),tr('köyü ölçüp planlıyor'),'#3f6e9c'],yazilim:[tr('Yazılımcı'),tr('bilgisayar başında'),'#2f3d5c'],astronot:[tr('Astronot'),tr('uzay eğitiminde'),'#eeeeec'],sifaci:[tr('Şifacı'),tr('köylüleri iyileştiriyor'),'#eeeeec'],zanaat:[tr('Zanaatkâr'),tr('tezgâhında çalışıyor'),'#8a6a4a'],katip:[tr('Kâtip'),tr('yazı yazıyor, ders veriyor'),'#5a4a7a'],tamirci:[tr('Teknisyen'),tr('araç onarıyor'),'#4a5a6a'],asevi:[tr('Aşçı'),tr('aşevinde yemek pişiriyor'),'#c9c0ae'],lokanta:[tr('Aşçı'),tr('lokantada yemek pişiriyor'),'#eeeeec'],av:[tr('Avcı köylü'),tr('av peşinde'),'#6d5a3a'],bakirocak:[tr('Bakırcı'),tr('bakır çıkarıyor'),'#8a5a3a'],kalayocak:[tr('Kalaycı'),tr('kalay çıkarıyor'),'#7f8488'],komurocak:[tr('Kömürcü'),tr('kömür çıkarıyor'),'#3a3a3e'],altinocak:[tr('Altıncı'),tr('altın arıyor'),'#9a7a2a'],tasocak:[tr('Taşçı'),tr('taş kırıyor'),'#7d7a72'],madenocak:[tr('Madenci'),tr('maden çıkarıyor'),'#5a4a3e'],cevherocak:[tr('Cevherci'),tr('değerli taş arıyor'),'#4a6a8a'],korucu:[tr('Bekçi'),tr('nöbet tutuyor'),'#5c7040'],atli:[tr('Süvari'),tr('at üstünde devriyede'),'#6b4a2a'],tarla:[tr('Çiftçi'),tr('tarlada çalışıyor'),'#a8503a'],bostan:[tr('Bostancı'),tr('sebze suluyor'),'#3f8468'],meyve:[tr('Bahçıvan'),tr('meyve topluyor'),'#b3872f'],ahir:[tr('Hayvan bakıcısı'),tr('hayvanları besliyor'),'#3f6e9c'],pazar:[tr('Pazarcı'),tr('tezgâhta satış yapıyor'),'#7a5290'],oduncu:[tr('Oduncu'),tr('odun kesiyor'),'#8a5a30'],topla:[tr('Odun toplayıcı'),tr('ormandan odun taşıyor'),'#6d6a45'],firin:[tr('Aşçı'),tr('tandırda yemek pişiriyor'),'#b08a9a'],degirmen:[tr('Değirmenci'),tr('un öğütüyor'),'#8d8676'],ekmek:[tr('Fırıncı'),tr('ekmek pişiriyor'),'#c9c0ae'],coban:[tr('Çoban'),tr('sürü güdüyor'),'#7a6a4a'],rencber:[tr('Rençber'),tr('toprağı çapalıyor'),'#a8503a'],baltaci:[tr('Oduncu baba'),tr('odun kesiyor'),'#8a5a30'],arici:[tr('Arıcı'),tr('bal topluyor'),'#c9a23a'],demirci:[tr('Demirci'),tr('demir dövüyor'),'#4f4a46'],davulcu:[tr('Davulcu'),tr('davul çalıyor'),'#a8323a'],kazici:[tr('Hendek kazıcı'),tr('hendek işinde'),'#8a6a4a'],mandira:[tr('Peynirci'),tr('peynir yapıyor'),'#4a7d9a'],citci:[tr('Çit ustası'),tr('çit işinde'),'#5a6a7a'],avci:[tr('Avcı'),tr('av kolluyor'),'#6d5a3a'],muhtar:[tr('Muhtar'),tr('köyü yönetiyor'),'#7a2230'],istek:[tr('Dertli köylü'),tr('muhtarı bekliyor'),'#b0703a'],balik:[tr('Balıkçı'),tr('çayda balık tutuyor'),'#4f6f8a'],su:[tr('Su taşıyıcı'),tr('kuyudan su taşıyor'),'#3d7d94']};
const FREE=['topla','balik','firin','su'],WELL={get x(){return S.well[0]},get y(){return S.well[1]}},OVEN={get x(){return S.oven[0]},get y(){return S.oven[1]}};
function jobsList(){
 const out=[];for(const e of S.x){if(e.kv)continue;/* kervanla yolda */if(PEOPLE.includes(e.k)||GUARDS.includes(e.k))out.push({r:ROLEOF(e.k),id:'x'+e.id,at:e,n:sayiId(e.id)});}
 S.req.forEach((q,i)=>out.push({r:'istek',id:'r'+q.id,at:{x:S.hall[0]-72-i*36,y:S.hall[1]+38},n:q.id,q}));
 out.push({r:'muhtar',id:'m',at:{x:S.m[0],y:S.m[1]},n:0});
 syncJobs();const cnt={};
 for(const a of S.asg){let o;if(a.j[0]==='b'){const i=+a.j.slice(1),k=S.b[i];o=winterIdle(k)?{r:'topla',n:cnt.topla++}:{r:k,i};}else{const r=a.j.slice(2);cnt[r]=cnt[r]||0;o={r,n:cnt[r]++};}o.id='v'+a.id;o.v=a.id;out.push(o);}
 return out;
}
function villageBox(){let x1=1e9,x2=-1e9,y1=1e9,y2=-1e9;for(let i=0;i<S.b.length;i++){const q=slot(i);if(Math.hypot(q.x-HOME.x,q.y-HOME.y)>650)continue;x1=Math.min(x1,q.x);x2=Math.max(x2,q.x);y1=Math.min(y1,q.y);y2=Math.max(y2,q.y);}if(x1>x2){x1=x2=HOME.x;y1=y2=HOME.y;}return{x1:x1-95,x2:x2+95,y1:y1-70,y2:y2+75};}
const treeSpot=(n,bx)=>({x:n%2?bx.x2+35+(n%4>1?30:0):bx.x1-35-(n%4>1?30:0),y:bx.y1+60+(Math.floor(n/2)*85)%Math.max(90,bx.y2-bx.y1-60)});
// hedef nokta, iş başında mı, ne taşıyor
function plan(w,j,bx){
 const t=time+w.p,s=j.i!==undefined?slot(j.i):null,go=(x,y,work,carry)=>({x,y,work,carry});
 if(j.at){const{x,y}=j.at;
  if(j.r==='kazici'||j.r==='citci'){const a=site(j.at);if(!a)return go(x,y,false);const o=a.q*92-46;return{x:a.x+(a.v?-24:o),y:a.y+(a.v?o:20),work:true,build:a};}if(j.r==='korucu'||j.r==='avci'){const a=t*.5;return go(x+Math.cos(a)*16,y+Math.sin(a)*7,true);}
  if(j.r==='coban')return go(x+Math.sin(t*.25)*30,y,true);return go(x,y,true);}
 if(j.r==='tarla')return go(s.x+Math.sin(t*.22)*46,s.y-18+(Math.floor(t/9)%3)*22,true);
 if(j.r==='bostan')return go(s.x+Math.sin(t*.3)*48,s.y-12+(Math.floor(t/7)%2)*28,true);
 if(j.r==='meyve'||j.r==='bag'){const q=[[-38,14],[30,10],[-6,44]][Math.floor(t/8)%3];return go(s.x+q[0],s.y+q[1],true);}
 if(j.r==='ahir'){const a=Math.floor(t/6)%2;return go(s.x+(a?34:-36),s.y+(a?30:42),true,'kova');}
 if(j.r==='pazar')return go(s.x,s.y+36,true);
 if(j.r==='degirmen'){const u=t%14;return u<8?go(s.x-44,s.y+36,true):go(s.x+6,s.y+36,false,'cuval');}
 if(j.r==='mandira')return go(s.x+14,s.y+44,true);
 if(j.r==='ekmek')return go(s.x+26,s.y+38,true);
 if(j.r==='oduncu')return go(s.x-4,s.y+40,true);
 if(j.r==='topla'){const tn=nearestRes('agac',HOME,j.n),f=tn?{x:tn.x,y:tn.y}:treeSpot(j.n,bx),u=t%22,home={x:OVEN.x-70-j.n*14,y:OVEN.y+4};
  const side=f.x<HOME.x?1:-1;return u<13?go(f.x+side*24,f.y+4,true):go(home.x,home.y,false,'odun');}
 if(j.r==='balik'&&creekFar0()&&fishNear()){const q=fishNear();return go(q.x+((j.n%7)-3)*34,q.y+(j.n%2)*12,true);}
 if(j.r==='balik'){const x=Math.max(X0+150,Math.min(1340,HOME.x+[20,-100,140,-220,260,-340,-450,-550][j.n%8]+Math.floor(j.n/8)*40));return go(x,cy(x)-36,true);}
 if(B[j.r]&&B[j.r].near){const n=nearestRes(B[j.r].near,s,j.i||0);if(n&&Math.hypot(n.x-s.x,n.y-s.y)<460)return go(n.x+26,n.y+12,true);return go(s.x+30,s.y+40,true);}
 if(j.r==='av'){const gm=nearestGame(HOME);if(!gm)return go(bx.x2+60,bx.y2,false);const u=(t%30)/30,a=j.n*1.7+t*.05;return u<.7?go(gm.x+Math.cos(a)*170,gm.y+Math.sin(a)*90,true):go(OVEN.x+80+j.n*16,OVEN.y+10,false,'et');}
 if(j.r==='sifaci'){const h=S.b.indexOf('saglik'),q=h>=0?slot(h):{x:S.hall[0],y:S.hall[1]};return go(q.x+50+(j.n%3)*20,q.y+40,true);}
 if(j.r==='kasif'){const e=S.expT;return e?go(HOME.x+(e.x-HOME.x)*.75+(j.n%3)*20,HOME.y+(e.y-HOME.y)*.75,true):go(S.hall[0]+90,S.hall[1]-40,true);}
 if(j.r==='kervan'||j.r==='ozan'||j.r==='harita'||j.r==='yazilim'||j.r==='astronot'){const o={kervan:[160,90],ozan:[-120,90],harita:[60,-60],yazilim:[-60,-70],astronot:[120,-80]}[j.r];return go(S.hall[0]+o[0]+(j.n%3)*22,S.hall[1]+o[1],true);}
 if(j.r==='katip')return go(S.hall[0]-60-(j.n%4)*26,S.hall[1]+60,true);
 if(j.r==='zanaat')return go(OVEN.x+90+(j.n%4)*24,OVEN.y+36,true);
 if(j.r==='tamirci'){const v_=S.x.filter(e=>VEH[e.k]),e=bkHedef(j.n)||v_[j.n%Math.max(1,v_.length)],r_=e&&ridePos(e);return e?go(r_.x+30,r_.y+10,true):go(S.hall[0]+80,S.hall[1]+70,true);}
 if(j.r==='asevi'||j.r==='lokanta')return go(s.x+(Math.floor(t/6)%2?24:-30),s.y+40,true);
 if(s)return go(s.x+20,s.y+40,true); // tanımsız iş yeri: kapısının önünde çalışır
 if(j.r==='firin')return go(OVEN.x+[34,-34,0,56,-56][j.n%5],OVEN.y+[8,8,30,26,26][j.n%5],true);
 const u=t%18,f=slot(j.n%Math.max(1,S.b.length));
 return u<5?go(WELL.x+(j.n%3-1)*30,WELL.y+16,true):go(f.x+(j.n%2?40:-40),f.y+50,false,'su');
}
const rides=new Map();
function updateRides(dt){
 for(const e of S.x){const v=VEH[e.k];if(!v)continue;
  let r=rides.get(e.id);if(!r||r.hx!==e.x||r.hy!==e.y){r={hx:e.x,hy:e.y,x:e.x,y:e.y,d:1,t:e.id*1.7,road:null,to:1};rides.set(e.id,r);
   if(!v.mode){let bd=170;for(const q of S.roads){if(e.k==='tramvay'&&typeof ykRay==='function'&&!ykRay(q))continue;const k=segDist(e.x,e.y,q);if(k<bd){bd=k;r.road=q;}}
    if(r.road){const q=r.road,dx=q.b[0]-q.a[0],dy=q.b[1]-q.a[1],t=Math.max(0,Math.min(1,((e.x-q.a[0])*dx+(e.y-q.a[1])*dy)/(dx*dx+dy*dy||1)));r.x=q.a[0]+dx*t;r.y=q.a[1]+dy*t;}}}
  if(e.brz)continue;/* bozuk: olduğu yerde durur */r.t+=dt;const px=r.x,py=r.y;
  if(dragObj&&dragObj.kind==='x'&&dragObj.id===e.id)continue;
  if(v.mode==='hava'){r.x=e.x+Math.sin(r.t*.6)*130;r.y=e.y+Math.sin(r.t*1.2)*60;}
  else if(v.mode==='tarla'){r.x=e.x+Math.sin(r.t*v.v/70)*70;r.y=e.y+Math.round(Math.sin(r.t*v.v/140))*10;}
  else if(r.road&&S.roads.includes(r.road)){const q=r.road,end=r.to?q.b:q.a,dx=end[0]-r.x,dy=end[1]-r.y,d=Math.hypot(dx,dy),step_=v.v*ROAD[q.t].fast*dt*(season()===3&&q.t==='toprak'?.7:1);
   if(d<=step_){r.x=end[0];r.y=end[1];
    const next=S.roads.filter(o=>o!==q&&(e.k!=='tramvay'||typeof ykRay!=='function'||ykRay(o))&&[o.a,o.b].some(p=>Math.hypot(p[0]-end[0],p[1]-end[1])<40));
    if(next.length){const o=next[Math.floor(Math.random()*next.length)];r.road=o;r.to=Math.hypot(o.a[0]-end[0],o.a[1]-end[1])<40?1:0;}else r.to=r.to?0:1;}
   else{r.x+=dx/d*step_;r.y+=dy/d*step_;}}
  else{r.road=null;if(!v.mode||v.mode!=='tarla'){const k=Math.min(1,dt*2);r.x+=(e.x-r.x)*k;r.y+=(e.y-r.y)*k;}}
  if(v.mode!=='hava'&&(!dry(r.x,r.y)&&dry(px,py)||!r.road&&(typeof yerBos!=='undefined'?!yerBos(r.x,r.y)&&yerBos(px,py):obstacles().some(o=>inR(r.x,r.y,o))&&!obstacles().some(o=>inR(px,py,o))))){r.x=px;r.y=py;}
  if(Math.abs(r.x-px)>.2)r.d=r.x>px?1:-1;}
}
const ridePos=e=>rides.get(e.id)||{x:e.x,y:e.y,d:1,t:0};
function wheel(x,y,r,spin,solid){oval(x,y,r,r,'#1f1b17');oval(x,y,r*.68,r*.68,solid?'#8a6434':'#b9b4a6');for(let i=0;i<(solid?2:4);i++){const a=spin+i*Math.PI/(solid?2:4);line(x-Math.cos(a)*r*.62,y-Math.sin(a)*r*.62,x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,1.6,solid?'#4a3120':'#3c3934');}oval(x,y,r*.2,r*.2,'#4a3120');}
function smoke(x,y,t){for(let i=0;i<3;i++){const q=(t*.9+i/3)%1;oval(x-q*20,y-q*26,3+q*7,3+q*6,'rgba(120,120,115,'+.45*(1-q)+')');}}
const driver=(x,y,hat,shirt)=>person(x,y,shirt||'#5c6e8a',hat||'#3f3428',.78,0,false);
// (0,0) aracın yere bastığı orta nokta, yüzü sağa
function camel(x,y,load,t){g.save();g.translate(x,y);const l=Math.sin(t||0)*3;
 for(const[a,o]of[[-14,l],[-8,-l],[10,-l],[16,l]])line(a,-22,a+o,0,3.5,'#8a6236');
 oval(0,-30,22,11,'#c99a5e');oval(-4,-41,11,10,'#c99a5e');line(17,-31,27,-50,7,'#c99a5e');oval(30,-53,7.5,4.6,'#c99a5e');oval(33,-55,1.1,1.1,'#222');line(-21,-31,-26,-18,2,'#8a6236');
 if(load){rect(-15,-54,26,10,'#a8262b',3);for(let i=0;i<3;i++)line(-12+i*9,-54,-12+i*9,-44,1.5,'#e8c455');oval(-19,-34,6.5,8.5,'#d9c39a');oval(15,-34,6.5,8.5,'#d9c39a');line(-19,-42,15,-42,1.5,'#8a6b40');}
 g.restore();}
function vehicle(k,t,move){if(k==='tramvay')k='kamyonet';
 if(k==='katir'){const w=move?t*9:0;g.save();g.translate(30,-4);g.scale(.85,.85);animal(0,0,6,1);g.restore();line(4,-14,24,-14,2.5,'#6f5030');rect(-34,-26,38,14,'#8a6b40',3);for(const[a,c]of[[-28,'#b4b6ae'],[-18,'#c8742a'],[-8,'#8a5a30']])oval(a,-28,6,5,c);driver(-14,-46,'#3f3428','#7a6a4a');wheel(-16,-8,9,move?t*7:0,false);return;}
 const sp=move?t*7:0;oval(0,3,k==='drone'?18:50,8,'#0004');
 if(kab()&&k==='atarabasi'){const w=move?t*9:0;camel(-26,0,1,w+1);camel(18,0,1,w);line(-1,-50,5,-28,1.5,'#6f5030');line(46,-52,60,-8,1.5,'#6f5030');person(64,-16,'#8a5a30','#3f3428',.95,w);return;}
 if(kab()&&k==='fayton'){const b=move?Math.abs(Math.sin(t*9))*-2:0;g.save();g.translate(0,b);g.scale(1.6,1.6);animal(0,-6,5,1);g.restore();person(-1,-40+b,'#7a2230','#3b2a20',.95,0);line(10,-30+b,20,-86+b,2.5,'#5d4127');poly([[20,-86+b],[38,-80+b],[20,-74+b]],'#c62f24');oval(20,-88+b,2.5,2.5,'#e8c455');return;}
 if(k==='kagni'){animal(30,-10,4,1);animal(38,-4,4,1);line(-4,-14,30,-14,3,'#6f5030');driver(2,-42,'#c9a84e','#8a5a30');rect(-40,-28,42,17,'#9a6a3a',3);for(let i=-36;i<0;i+=9)line(i,-30,i,-13,2,'#5d4127');for(let i=0;i<4;i++)line(-38+i*3,-32-i*3,-6,-32-i*3,5,'#6b4626');wheel(-22,-9,13,sp*.5,true);}
 else if(k==='saban'){animal(22,-10,4,1);animal(32,-4,4,1);line(-18,-8,22,-13,3,'#6f5030');line(-20,-18,-12,-2,4,'#8d6a42');poly([[-14,-3],[-2,0],[-13,3]],'#8c8f94');driver(-32,-20,'#c9a84e','#a8503a');for(let i=0;i<4;i++)oval(-20-i*7,2-(i%2)*3,4,2.5,'#5d3d20');}
 else if(k==='atarabasi'||k==='fayton'){const f=k==='fayton';animal(34,-12+(move?Math.abs(Math.sin(t*9))*-2:0),5,1);line(0,-14,30,-16,2.5,'#3a2715');driver(-2,-44,f?'#222':'#c9a84e',f?'#2b2b3a':'#8a5a30');
  if(f){rect(-42,-30,40,18,'#22242a',7);g.strokeStyle='#2f3138';g.lineWidth=7;g.beginPath();g.arc(-28,-30,15,3.14,5.2);g.stroke();line(-40,-20,-4,-20,2,'#e8c455');}
  else{rect(-42,-27,40,13,'#b9472f',3);for(let i=-38;i<-4;i+=9)line(i,-27,i,-15,1.5,'#f1d36a');for(const[a,b]of[[-34,-31],[-22,-33],[-10,-31]])oval(a,b,8,7,'#d9c39a');}
  wheel(-31,-9,11,sp,false);wheel(-8,-8,9,sp,false);}
 else if(k==='traktor'||k==='romork'||k==='mtraktor'){const m=k==='mtraktor',c=m?'#2f8a3a':'#c0392b';
  if(k==='romork'){rect(-86,-28,44,18,'#4a7d9a',2);for(let i=0;i<4;i++)line(-82,-30-i*3.5,-48,-30-i*3.5,4.5,'#8a5a30');line(-42,-14,-28,-14,3,'#333');wheel(-64,-8,10,sp,false);}
  if(m){rect(-22,-58,30,32,'#243033',5);rect(-19,-55,24,20,'#9fd6e8',3);driver(-8,-42,'#222','#3f6e9c');rect(-24,-61,34,6,c,3);oval(8,-61,3,3,'#ffd23f');}else{driver(-12,-42,'#3f3428','#5c6e8a');line(2,-30,-4,-40,2.5,'#222');}
  rect(-26,-30,30,14,c,4);rect(0,-28,32,14,c,4);rect(26,-26,7,10,'#d8d8d8',2);for(let i=6;i<24;i+=5)line(i,-25,i,-17,1.5,'#0005');rect(16,-42,4,15,'#3b3b3b',1);if(move)smoke(18,-42,t);
  wheel(-18,-13,m?19:16,sp,false);wheel(24,-7,m?11:9,sp*1.7,false);}
 else if(k==='patpat'){line(-6,-18,30,-20,4,'#3f6e9c');rect(14,-30,18,14,'#5f7f95',3);line(14,-22,0,-36,2.5,'#222');driver(-8,-40,'#c8483a');rect(-44,-25,34,12,'#3f6e9c',2);for(const[a,c_]of[[-38,'#5aa33a'],[-28,'#e08a27'],[-18,'#d6362a']])oval(a,-27,6,5,c_);if(move)smoke(14,-32,t);wheel(-28,-8,9,sp,false);wheel(24,-8,10,sp,false);}
 else if(k==='motor'){wheel(-18,-8,9,sp,false);wheel(18,-8,9,sp,false);line(-18,-8,-4,-18,4,'#222');line(-4,-18,12,-18,7,'#b9342a');line(12,-20,18,-8,3,'#999');line(12,-18,16,-28,2.5,'#222');driver(-3,-34,'#222','#2f4a3a');}
 else if(k==='kamyonet'){rect(-46,-30,48,18,'#2f6f9f',3);for(const a of[-38,-26,-14]){rect(a-5,-40,11,11,'#b98a52',1);}rect(0,-44,30,32,'#2f6f9f',8);rect(6,-40,19,13,'#bfe6f5',3);rect(28,-28,10,16,'#2f6f9f',3);oval(36,-21,3,3,'#ffe27a');line(-46,-15,38,-15,3,'#c9d2d8');wheel(-28,-9,10,sp,false);wheel(20,-9,10,sp,false);}
 else if(k==='bicer'){rect(-44,-42,58,28,'#3f8a3f',5);rect(-10,-64,26,24,'#243033',4);rect(-7,-61,20,15,'#9fd6e8',2);driver(2,-50,'#222');rect(-42,-52,26,11,'#2f6a2f',3);line(-30,-52,-52,-62,6,'#2f6a2f');rect(-44,-34,56,5,'#f2c83a');
  poly([[14,-24],[48,-18],[48,-4],[14,-10]],'#f2c83a');g.save();g.translate(46,-13);g.rotate(t*(move?5:0));for(let i=0;i<5;i++){const a=i*1.256;line(0,0,Math.cos(a)*14,Math.sin(a)*14,2,'#b9342a');}g.restore();
  wheel(-4,-13,15,sp,false);wheel(-36,-8,9,sp,false);for(let i=0;i<5;i++){const q=(t*1.4+i/5)%1;oval(-52-q*22,-30+q*26,2.5,1.8,'#e8c455');}}
 else if(k==='earaba'){poly([[-38,-14],[-34,-28],[-18,-31],[-8,-44],[18,-44],[30,-31],[42,-27],[42,-14]],'#e9eef2');poly([[-13,-31],[-6,-41],[5,-41],[5,-31]],'#7fc3dc');poly([[9,-31],[9,-41],[17,-41],[25,-31]],'#7fc3dc');line(-36,-19,40,-19,3,'#1fb6a6');oval(41,-23,3,3,'#dff8ff');oval(-37,-23,2.5,3,'#e0465a');wheel(-21,-11,10,sp,false);wheel(25,-11,10,sp,false);}
 else if(k==='drone'){const h=-78+Math.sin(t*3)*4;for(let i=0;i<6;i++){const q=(t*1.6+i/6)%1;oval((i-3)*7,h+12+q*56,1.6,2.6,'rgba(190,235,255,'+(1-q)+')');}for(const sx of[-28,28]){line(0,h,sx,h-9,3,'#33373c');line(sx,h-9,sx,h-14,2,'#33373c');oval(sx,h-15,17+Math.sin(t*40)*3,2.5,'#c9d2d8aa');}rect(-11,h-6,22,13,'#f4f6f8',6);oval(0,h+7,5,4,'#2f8a3a');oval(7,h-1,2,2,'#e0465a');}
}
const MAKES={ocak:'tas',tasocak:'tas',madenocak:'maden',bakirocak:'bakir',kalayocak:'kalay',komurocak:'komur',cevherocak:'cevher',altinocak:'altin',balik:'balik',balikci:'balik',bostan:'sebze',rencber:'sebze',meyve:'meyve',ahir:'sut',coban:'sut',mandira:'sut',oduncu:'odun',topla:'odun',baltaci:'odun',tarla:'bugday',degirmen:'un',ekmek:'ekmek',arici:'bal'};
const puffs=[];
const MDEP={tas:'tasdepo',maden:'tasdepo',bakir:'tasdepo',kalay:'tasdepo',komur:'tasdepo',cevher:'tasdepo',altin:'tasdepo'},MGN={tas:tr('Taş'),maden:tr('Demir'),bakir:tr('Bakır'),kalay:tr('Kalay'),komur:tr('Kömür'),cevher:tr('Değerli taş'),altin:tr('Altın')};
function depotFor(k,x,y){let best=null,d=1e9;const key=MDEP[k]||'d_'+k,am=!MDEP[k];S.b.forEach((b,i)=>{if(b!==key&&!(am&&b==='ambar'))return;const q=slot(i),e=Math.hypot(q.x-x,q.y-y);if(e<d){d=e;best=q;}});return best;}
let SLEEP=new Map();
function rsWhy(id){// 1 eklenti bu fonksiyonda birleşti
const rsWhy$0=(id)=>{const r=RS[id];if(rsHas(id))return'tamam';if(id==='tunc'&&!S.rs.cur&&((S.bakir||0)<8||(S.kalay||0)<8))return tr('8 bakır ve 8 kalay gerekir');if(S.rs.cur===id)return tr('sürüyor');if(profAge()<r[2])return'🔒 '+(cag()?AGES[r[2]-1][0]+'nda':tr('sonraki çağlarda'));
 const m=r[5].filter(p=>!rsHas(p));if(m.length)return tr('Önce: {0}',m.map(p=>RS[p][0]).join(', '));if(S.rs.cur)return tr('Önce süren araştırma bitsin');if(S.gold<r[4])return tr('{0} altın gerekir',r[4]);return'';};
const rsWhy$1=(id)=>{const w=rsWhy$0(id);if(w)return w;if(!preOK(id))return tr('Önce: {0}',RS[id][5].filter(p=>!rsHas(p)).map(p=>RS[p][0]).join(', '));const c=TTRES(id);if(c)for(const[r,v]of Object.entries(c))if((S[r]||0)<v)return v+' '+RES[r]+tr(' gerekir');return'';};
return rsWhy$1(...arguments);}
function rsHtml(){const p=rsPts(),c=S.rs.cur;let h=tr('<div class="row"><b>🔬 Araştırma · günde {0} puan</b><button data-act="rsclose">Kapat ✕</button></div><p><small>Puan muhtardan (1), kâtip/öğretmen, bilim insanı, teknoloji uzmanı, medrese ve okuldan gelir. Araştırma yeni meslekleri, balıkçılık donanımını, ordu tesislerini ve ada seferlerini açar.{1}</small></p>',p,S.rs.bank?tr(' Birikmiş puan: {0}.',S.rs.bank):'');
 if(c)h+=pbar(S.rs.got/RS[c][3],tr('⏳ {0}: <b>{1}/{2}</b> puan · yaklaşık {3} gün',rsTxt(c),S.rs.got,RS[c][3],Math.ceil((RS[c][3]-S.rs.got)/p)));
 h+='<div class="cols">'+Object.keys(RS).filter(rsVis).map(id=>{const r=RS[id],w=rsWhy(id),done=w==='tamam',cur=w===tr('sürüyor');
  return'<button class="choice'+(done||cur?' on':'')+'" data-rs="'+id+'" '+(w&&!done&&!cur?'disabled':done||cur?'disabled':'')+'><b>'+(done?'✅ ':cur?'⏳ ':w.startsWith('🔒')?'🔒 ':'')+r[1]+' '+r[0]+'</b><br><small>'+r[6]+(done||cur?'':tr(' · {0} puan, {1} altın{2}',r[3],r[4],w?' · '+w:''))+'</small></button>';}).join('')+'</div>';
 return h;}

// ---- halk (yaş, aile), su, vergi, çevrimdışı zaman (onbirinci tur) ----
const YAS=10; // hayat hızlandırılmış: köylü için 1 yaş = 10 gün
let OFFL=0,offT=0,offOn=true;try{offOn=localStorage.getItem('muhtarOff')!=='0'}catch(e){}
const OFFMAX=3,DAYREAL=345; // kapalıyken en çok 3 gün işler; 1x'te bir tam gün ~345 sn
const nameFor=f=>(f?FN:MN)[Math.floor(Math.random()*12)]+' '+tr('ABCÇDEFGHIİKLMNOÖPRSŞTUÜVYZ')[Math.floor(Math.random()*27)]+'.';
const sexOfName=nm=>{const w=String(nm||'').split(' ')[0];return FN.includes(w)?1:MN.includes(w)?0:Math.round(Math.random());};
const sexOf=a=>a.f??(a.id%2);
const KYAS=4,kidAge=c=>Math.floor((S.day-c.b)/KYAS);
function civNorm(){if(!S)return;S.kids??=[];S.demc??={b:0,d:0,m:0,g:0};S.vergi??=1;for(const a of S.asg||[]){a.yas??=18+Math.floor(Math.random()*30);if(a.es===undefined)a.es=null;}}
function suCap(){if(rsHas('sebeke'))return 9999;return Math.round(((creekFar()?6:14)+12*count('kuyu')+16*count('cesme')+(typeof hzVar==='function'&&hzVar('pompaj')?25:0))*(season()===1&&!rsHas('sulama')?geoR().sumW:1));}
const TAXN=[tr('Vergi yok'),tr('Düşük'),tr('Orta'),tr('Yüksek')],TAXJ=[2,0,-1,-3];
function taxGold(){const v=S.vergi??1,p=S.pop;return v===0?0:v===1?(S.happy>=50?Math.floor(p/5):0):v===2?(S.happy>=40?Math.floor(p/3):0):Math.floor(p/2);}
function civDie(a,msg){const i=S.asg.indexOf(a);if(i<0)return;S.asg.splice(i,1);S.pop--;S.guards=Math.max(0,Math.min(S.guards,S.pop-1));S.happy-=2;
 for(const b of S.asg)if(b.es===a.id){b.es=null;b.yasT=S.day+6;}S.demc.d++;graveAdd(a,a.yas>=60?tr('yaşlılık'):tr('hastalık'));inherit(a,msg);msg.push(tr('🕯 {0} {1} yaşında hayatını kaybetti; köy yasta.',a.nm,Math.floor(a.yas)));}
function civDay(msg){civNorm();const A=S.asg,byId=new Map(A.map(a=>[a.id,a]));
 S.happy+=TAXJ[S.vergi]||0;
 if(S.vergi===3&&S.happy<35&&S.pop>6&&Math.random()<.2){const a=A.filter(x=>x.j[0]==='f'&&!x.eo&&!x.ak).pop();if(a){A.splice(A.indexOf(a),1);S.pop--;S.guards=Math.min(S.guards,S.pop-1);msg.push(tr('💸 Ağır vergiden bunalan {0} köyü terk etti.',a.nm));}}
 {const sc=suCap(),need=S.pop+S.kids.length;if(need>sc){S.happy-=2;if(Math.random()<.5)msg.push(tr('💧 Su yetmiyor ({0} kişi, kaynaklar {1} kişilik): kuyu kaz ya da çeşme yap.',need,sc));}}
 for(const a of A){a.yas+=1/YAS;if(a.es!=null&&!byId.has(a.es))a.es=null;}
 S.food=Math.max(0,S.food-Math.ceil(S.kids.length/2)); // çocuklar yarım pay yer
 for(let i=S.kids.length-1;i>=0;i--){const c=S.kids[i];if(kidAge(c)>=14){S.kids.splice(i,1);S.pop++;(S.newc??=[]).unshift({nm:c.nm,f:c.f,yas:14,tr:c.tr||randTraits(),g:c.g,ab:c.ab,ep:c.p,db:c.b});S.demc.g++;msg.push(tr('🧑 {0} büyüdü, köyün işlerine katılıyor.',c.nm));}}
 {const old=A.filter(a=>a.yas>=64);for(const a of old){const p=(a.yas-62)*.004*(count('saglik')||isN('sifaci')?.6:1);if(Math.random()<p){civDie(a,msg);break;}}}
 if(Math.random()<.3){const sg=A.filter(a=>a.es==null&&!a.eo&&a.yas>=18&&a.yas<50),m=sg.filter(a=>!sexOf(a)),f=sg.filter(a=>sexOf(a));
  if(m.length&&f.length){const x=m[ri(m.length)],y=f[ri(f.length)];x.es=y.id;y.es=x.id;S.happy+=3;S.demc.m++;msg.push(tr('💍 {0} ile {1} evlendi; köyde düğün var.',x.nm,y.nm));}}
 if(S.pop+S.kids.length<cap()&&S.food>S.pop*2){const ids=new Map(A.map(a=>[a.id,a]));
  for(const mo of A.filter(a=>sexOf(a)&&a.es!=null&&ids.has(a.es)&&a.yas>=18&&a.yas<44&&!(grc()&&(a.tok<45||a.hs))))if(Math.random()<.06){const fa=ids.get(mo.es),f=Math.round(Math.random()),sn=String(fa.nm).split(' ').slice(1).join(' ')||'A.';
   const c={nm:nameFor(f).split(' ')[0]+' '+sn,f,b:S.day,p:[mo.id,fa.id]};genDog(c,mo,fa);S.kids.push(c);S.demc.b++;msg.push(tr('👶 {0} ile {1} bir {2} çocuk sahibi oldu: {3}.',mo.nm,fa.nm,f?tr('kız'):tr('oğlan'),c.nm));break;}}
 if(S.pop<cap()-S.kids.length&&S.happy>=50&&S.food>S.pop*2&&Math.random()<(season()===0?.6:.45)*grGoc()){S.pop++;msg.push(tr('🏠 Komşu yöreden bir aile köye yerleşti.'));}
 syncJobs();}
function civLine(a){civNorm();const k=(S.kids||[]).filter(c=>c.p.includes(a.id)).length;
 return tr('🎂 {0} yaş · {1} · {2}{3}{4}{5}',Math.floor(a.yas),sexOf(a)?tr('♀ kadın'):tr('♂ erkek'),a.es!=null?'💍 '+vName(a.es):tr('bekâr'),k?tr(' · 👶 {0} çocuk',k):'',a.yas>=62?tr(' · <small>yaşlı: %25 az çalışır</small>'):'',expLine(a));}
function civInfo(){civNorm();const A=S.asg||[],old=A.filter(a=>a.yas>=62).length,cp=A.filter(a=>a.es!=null&&sexOf(a)).length,sc=suCap(),need=S.pop+S.kids.length;
 return tr('<b>Vergi:</b> {0} bugün {1} altın; mutluluk {2}{3}/gün{4}.<br><b>Halk:</b> {5} yetişkin, {6} çocuk (yarım pay yer, 14 yaşında (~{7} gün) işe katılır), {8} yaşlı, {9} evli çift. Köylüler evlenir, çocuk sahibi olur, yaşlanır. 1 yaş = {10} gün.<br><b>Su:</b> {11} kişi / {12}{13}.',TAXN.map((n,i)=>'<button data-tax="'+i+'" style="padding:2px 7px;margin:1px;border-radius:8px;'+(S.vergi===i?'background:#2f6b3a;color:#fff;font-weight:800':'')+'">'+n+'</button>').join(''),taxGold(),TAXJ[S.vergi]>0?'+':'',TAXJ[S.vergi],S.vergi===3?tr(' (mutsuzken göç eder)'):S.vergi===1?tr(' (mutluluk %50 altında ödenmez)'):S.vergi===2?tr(' (mutluluk %40 altında ödenmez)'):'',S.pop,S.kids.length,14*KYAS,old,cp,YAS,need,sc>999?tr('şebeke (sınırsız)'):tr('{0} kişilik kaynak',sc),need>sc?tr(' <b style="color:#b02a12">yetmiyor: kuyu ya da çeşme</b>'):'');}
function civClick(d){if(d.tax!==undefined){S.vergi=+d.tax;S.news=tr('Vergi düzeyi: {0}.',TAXN[S.vergi]);save();render();return true;}return false;}
function offCatch(){const t0=offT;offT=0;if(!offOn||!S||S.diff===null||!t0||S.over||battle)return'';const n=Math.min(OFFMAX,Math.floor((Date.now()-t0)/1000/DAYREAL));if(n<1)return'';
 const w={food:S.food,wood:S.wood,gold:S.gold,pop:S.pop},d0=S.day;let k=0,why='';OFFL=1;
 try{for(;k<n;k++){if(battle||S.dec!==null||S.over){why=tr(' (bir karar seni bekliyor)');break;}if(S.raid-S.day<=2){why=tr(' (baskın yaklaşıyor, zaman durdu)');break;}nextDay();}}finally{OFFL=0;}
 if(S.day===d0)return'';const sg=v=>(v>=0?'+':'')+Math.round(v);
 return tr('⏳ Sen yokken {0} gün geçti{1}: erzak {2}, odun {3}, altın {4}, nüfus {5}.',S.day-d0,why,sg(S.food-w.food),sg(S.wood-w.wood),sg(S.gold-w.gold),sg(S.pop-w.pop));}
// ---- coğrafya kuralları: bölge ve harita türü bütün oyun boyunca üretimi, suyu, afetleri, ticareti ve yapımı etkiler ----
// dry: kuraklık şiddeti, flood: sel olasılığı, cold: kış soğuğu (erzak ve odun), snow: karda yol kapanır, sea: deniz ticareti, sumW: yaz su açığı
const GEO={ic:{dry:1.35,flood:.4,cold:1.2,snow:.25,sea:0,sumW:.75,t:tr('Yaz kuraklığı sert: kuyu, çeşme ve sulama şart. Kış uzun: ambarı doldur.')},
 kara:{dry:.5,flood:1.8,cold:1,snow:.2,sea:.3,sumW:1,t:tr('Yağış bol, sel sık: sulama kanalı ve itfaiye seli azaltır. Orman bol, yamaçlarda yapım biraz yavaş.')},
 ege:{dry:1.1,flood:.6,cold:.6,snow:0,sea:1,sumW:.85,t:tr('Meyve, zeytin ve balık bol; deniz ticareti altın getirir. Yazın su azalır.')},
 akdeniz:{dry:1.25,flood:.7,cold:.5,snow:0,sea:1,sumW:.75,t:tr('Narenciye ve sebze çok bol; deniz ticareti var. Yaz sıcağında su ve sulama önemli.')},
 dogu:{dry:.8,flood:.6,cold:1.6,snow:.6,sea:0,sumW:1,t:tr('Kış çok sert: soğukta fazladan erzak ve odun gider, karda yollar kapanır. Yayla hayvancılığı güçlü.')},
 trakya:{dry:.9,flood:.8,cold:1,snow:.2,sea:.4,sumW:.9,t:tr('Geniş ovada buğday çok bereketli; orman az, odunu idareli kullan.')},
 guneydogu:{dry:1.5,flood:.3,cold:.7,snow:0,sea:0,sumW:.7,t:tr('Sıcak ve verimli; ama yaz kuraklığı en sert burada: sulamasız tarla kurur.')}};
const geoR=()=>c3Geo(GEO[S.reg]||GEO.ic);
// harita türünün sürekli etkisi (üretim çarpanı, yapım süresi, av)
const MAPMUL={nehir:{bugday:1.1,sebze:1.1,meyve:1.05,balik:1.1},orman:{odun:1.25,et:1.25,bal:1.15,bugday:.9,sebze:.95},deniz:{balik:1.3,meyve:1.05},bozkir:{sut:1.2,yumurta:1.15,et:1.1,odun:.8,bugday:1.05},dag:{sut:1.1,bal:1.1,bugday:.92,sebze:.95},ova:{bugday:1.12,sebze:1.05,odun:.92},karma:{}};
const MAPT={dag:tr('Dağlık: maden ve doğal savunma; tarla az, yollar geçitlerden geçer.'),ova:tr('Geniş ova: buğday bereketli; doğal savunma zayıf.'),karma:tr('Karma coğrafya: her tür arazi bir arada.'),nehir:tr('Nehir vadisi: tarla ve bostan %10 fazla, balık bol; nehir taşımacılığı ticaret getirir.'),orman:tr('Sık orman: odun ve av %25 fazla, tarla biraz az; yapım biraz yavaş, yırtıcı çok.'),deniz:tr('Kıyı ve takımada: balık %30 fazla, liman ve deniz ticareti.'),bozkır:'',bozkir:tr('Bozkır: süt, yumurta ve et fazla (otlak); odun az; açık arazide yapım hızlı.')};
const mapMul=k=>((MAPMUL[MAPK]||{})[k]||1)*c3Carp(k)*(GEOV===3&&SEA()&&k==='balik'?1.15:1);
const buildGeo=()=>c3Insa()*(MAPK==='orman'?1.12:MAPK==='bozkir'?.9:1)*(S&&S.reg==='kara'?1.08:S&&S.reg==='dogu'&&season()===3?1.15:1);
const dryNow=()=>S.wx==='kurak'||season()===1&&geoR().dry>=1.2&&S.wx==='gunes';
const geoSnow=()=>['kar','tipi'].includes(S.wx)&&Math.random()<geoR().snow*2;
function geoDay(msg){if(S.diff===null)return;const G=geoR(),sn=season();S.geoD??={flood:0,snow:0,sea:0,cold:0};
 // kış soğuğu: sert bölgelerde fazladan erzak ve odun
 if(sn===3&&G.cold>1){const f=Math.round(S.pop*(G.cold-1)*.5),w=Math.round((1+count('ev'))*(G.cold-1));S.food=Math.max(0,S.food-f);S.wood=Math.max(0,S.wood-w);S.geoD.cold+=f;
  if(['ayaz','tipi'].includes(S.wx)&&Math.random()<.5)msg.push(tr('🥶 {0} kışı sert: soğukta {1} erzak, {2} odun fazladan gitti.',BOLGE[S.reg].n,f,w));}
 // kış öncesi uyarı: güzün son haftası, ambar kışı karşılamıyorsa
 {const c=cal(S.day);if(c.a===10&&c.g===20&&S.warnY!==S.day){S.warnY=S.day;const need=Math.round(S.pop*90*(.6+.3*G.cold));if(S.food<need)msg.push(tr('📦 Kış kapıda: {0} kışı için en az {1} erzak gerekir, ambarda {2} var.',BOLGE[S.reg].n,need,Math.round(S.food)));}}
 // sel: yağmurlu günlerde bölgeye göre; sulama kanalı ve itfaiye azaltır
 if(S.day>20&&S.wx==='yagmur'&&sn!==2&&Math.random()<.025*G.flood*(MAPK==='nehir'?1.3:1)){const save_=(rsHas('sulama')?.4:0)+(isN('itfaiye')?.3:0)+(hzVar('itfaiye')?.2:0)+(hzVar('pompaj')?.25:0);
  if(Math.random()<save_)msg.push(tr('🌊 Dereler kabardı ama kanallar ve tulumbacılar suyu yönlendirdi; zarar yok.'));
  else{const l=Math.round(S.wheat*.3)+Math.round(Math.min(S.food*.08,40));S.wheat=Math.round(S.wheat*.7);S.food=Math.max(0,S.food-Math.round(Math.min(S.food*.08,40)));S.happy-=3;S.geoD.flood++;msg.push(tr('🌊 Sağanak sel getirdi: tarlalar su altında kaldı, {0} ürün kayboldu. Sulama kanalı araştır, itfaiye kur.',l));}}
 // kar yolları kapar
 if(['kar','tipi'].includes(S.wx)&&G.snow>=.5&&Math.random()<.4){S.geoD.snow++;msg.push(tr('❄️ Kar yolları kapadı: bugün kervan ve elçi yürümüyor.'));}
 // deniz ticareti: kıyı bölgeleri ve kıyı haritası, çarşı/pazar varsa
 {const sea=G.sea+(MAPK==='deniz'?1:0)+(GEOV!==3&&MAPK==='nehir'?.3:0);if(sea>0&&count('pazar')&&sn!==3){const g_=Math.round(sea*(1+count('pazar'))*(1+(S.ships||[]).length*.3));S.gold+=g_;S.geoD.sea+=g_;}}
 // yaz kuraklığı: sulamasız ve kuyusuz tarlalar kurur, hayvanlar susar
 if(sn===1&&S.wx==='kurak'&&G.dry>=1.2&&!rsHas('sulama')&&!count('kuyu')&&!count('cesme')&&Math.random()<.3)msg.push(tr('☀️ {0} yazı kavuruyor: kuyu kaz, sulama kanalı araştır; yoksa hasat yarıya iner.',BOLGE[S.reg].n));}
function geoInfo(){const G=geoR(),D=S.geoD||{};return tr('<b>🗺 Bölge ve arazi:</b> {0} {1}: {2} {3} <small>Harita tohumu #{4}.</small>{5}',(BOLGE[S.reg]||BOLGE.ic).e,(BOLGE[S.reg]||BOLGE.ic).n,G.t,MAPT[MAPK]||'',MSEED,D.flood||D.sea||D.cold?tr('<br><small>Bu oyunda: {0}</small>',[D.flood?D.flood+' sel':'',D.sea?tr('deniz/nehir ticaretinden {0} altın',D.sea):'',D.cold?tr('kış soğuğuna {0} erzak',D.cold):''].filter(Boolean).join(' · ')):'');}
// ---- modlara göre kayıt: her biçimin son oyunu ayrı anahtarda; yuvası olmayan oyun kaybolmaz ----
const MODEKEY=m=>'muhtarSon_'+(m||'koy'),MODEI={cag:'🔥',kabile:'⚔️',koy:'🏡'};
function modeSave(js){if(S.diff===null)return;try{localStorage.setItem(MODEKEY(S.mode),js);}catch(e){}}
function modeRead(m){try{const o=JSON.parse(localStorage.getItem(MODEKEY(m)));return o&&o.b?o:null;}catch(e){return null;}}
function modeRows(){let h='';for(const m of['cag','kabile','koy']){const o=modeRead(m);if(!o)continue;const cur=S&&S.diff!==null&&S.mode===m&&S.savedAt===o.savedAt;
 h+=tr('<div class="row"><span>{0} <b>{1}</b> · {2} · gün {3}{4}</span><span>{5}</span></div>',MODEI[m],esc(o.koy||tr('Köy')),MODES[m].n,o.day,o.slot?tr(' · <small>Yuva {0}</small>',o.slot):tr(' · <small>yuvasız</small>'),cur?tr('<small>şu an oynanan</small>'):tr('<button data-m="lm:{0}">📂 Yükle</button>',m));}
 return h?tr('<h3 style="margin-top:8px">Her biçimin son oyunu</h3>{0}',h):'';}
function modeOrphans(){let h='';for(const m of['cag','kabile','koy']){const o=modeRead(m);if(!o||o.slot&&slotRead(o.slot)||S&&S.diff!==null&&S.mode===m&&S.savedAt===o.savedAt)continue;h+=tr('<div class="srow"><div><b>{0}</b> <small class="tag">{1} {2} · son oyun</small><small>Gün {3} · yuvasız kayıt</small></div><span><button class="go" data-m="lm:{4}">▶ Oyna</button></span></div>',esc(o.koy||tr('Köy')),MODEI[m],MODES[m].n,o.day,m);}return h;}
function loadMode(m){const o=modeRead(m);if(!o)return;if(S&&S.diff!==null)save();S=JSON.parse(JSON.stringify(o));if(S.slot&&slotRead(S.slot)&&slotRead(S.slot).t>(S.savedAt||0))S=JSON.parse(JSON.stringify(slotRead(S.slot).S));normalize();resetView();resumed=true;offT=S.savedAt||0;const oc=offCatch();
 S.news=oc||tr('{0} açıldı ({1}): gün {2}.',S.koy||tr('Köyün'),MODES[S.mode||'koy'].n,S.day);menuStep=null;renderMenu();focus(VIEW,homeZ());save();render();sfx('chime');goFull();}
// ---- aile evi ve gerçek çocuklar: çocuklar anne babasının evinde yaşar, gündüz evin önünde oynar, akşam eve girer ----
const KIDG=['top','ip','kovalamaca',tr('çember'),tr('saklambaç')];
// bebek (15. görsel; iki yaşına dek): annesi, o yoksa babası neredeyse yanında oturur; yürürken kucağındadır; kimsesi yoksa evinin önünde
function bebekYer(c,hm){const E=(c.p||[]).map(id=>walkers.find(w=>w.j&&w.j.v===id)).filter(Boolean),w=E.find(q=>q.f)||E[0];if(w){if(w.sleep)return null;const h=w.hd||0;return w.move||w.snl?{c,bb:2,x:w.x+Math.sin(h)*5.4,y:w.y+Math.cos(h)*5.4,yk:21,hd:h,sc:.4,i:0,f:c.f?1:0,mv:false,hop:0,gm:'',d:1}:{c,bb:1,x:w.x+15,y:w.y+11,yk:0,hd:.2,sc:.4,i:0,f:c.f?1:0,mv:false,hop:0,gm:'',d:1};}let hi=-1;for(const id of c.p||[]){const h=hm.get(id);if(h>=0){hi=h;break;}}if(hi<0)return null;const h=slot(hi);return{c,bb:1,x:h.x+12,y:h.y+44,yk:0,hd:.1,sc:.4,i:0,f:c.f?1:0,mv:false,hop:0,gm:'',d:1};}
function kidSpots(){const K=S&&S.kids;if(!K||!K.length||battle)return[];const PH=phase(),hm=homeMap(),out=[],per=new Map();let okn=0;
 if(PH==='uyku')return out;
 for(const c of K){if(kidAge(c)<2){const b=bebekYer(c,hm);if(b)out.push(b);continue;}let hi=-1;for(const id of c.p||[]){const h=hm.get(id);if(h>=0){hi=h;break;}}const h=hi>=0?slot(hi):{x:S.hall[0],y:S.hall[1]+40};const n=per.get(hi)||0;per.set(hi,n+1);if(n>=6)continue;
  const ag=kidAge(c),cb_=Math.abs(c.b|0),gm=KIDG[(cb_+n)%KIDG.length],t=time*(gm==='kovalamaca'?1.9:1.2)+n*1.7+cb_,f=c.f?1:0,sc=.42+Math.min(14,ag)*.022;
  let x,y,mv=true,hop=0,hd,oz;
  const ok_=typeof okulYeri!=='undefined'&&PH==='is'&&ag>=7?okulYeri():null;
  if(ok_){const q_=okulSira(okn++);if(!q_)continue;/* yağmurda ve karda sınıftadırlar */x=q_.x;y=q_.y;mv=false;hd=q_.hd;oz=q_.oz;}/* okul çağındakiler okulda */
  else if(PH==='aksam'){x=h.x-20+n*14;y=h.y+44;mv=false;}
  else if(gm==='top'||gm==='kovalamaca'){x=h.x+Math.cos(t)*40;y=h.y+60+Math.sin(t)*12;}
  else if(gm==='ip'){x=h.x+(n%2?30:-30);y=h.y+64;mv=false;hop=Math.abs(Math.sin(time*7+n))*7;}
  else if(gm===tr('çember')){x=h.x+Math.sin(t*.8)*55;y=h.y+70;}
  else{const ph_=Math.floor(t/3)%3;x=h.x+[-60,58,0][ph_]+Math.sin(t)*6;y=h.y+[40,46,76][ph_];}
  out.push({c,x,y,f,sc,gm:ok_?'':gm,mv,hop,d:Math.cos(t)>0?1:-1,i:n,hi,hd,oz});}
 return out;}
function kidDraw2d(list){for(const k of kidSpots())list.push([k.y,()=>{if(k.bb){oval(k.x,k.y-5-k.yk,5,5,'#c99a72');oval(k.x,k.y-12-k.yk,3.6,3.8,'#dba985');return;}person(k.x,k.y-12-k.hop,k.f?['#d6362a','#e86fa0','#8a4fc0'][k.i%3]:['#3f6e9c','#3a8a4a','#c98a2a'][k.i%3],'#3f3428',k.sc,k.mv?time*13+k.i:0,!!k.f,k.f?1:0);
  if(k.gm==='top')oval(k.x+16*k.d,k.y-Math.abs(Math.sin(time*6+k.i))*9,4,4,'#f1f1f1');if(k.gm==='ip'){g.strokeStyle='#c9902f';g.lineWidth=1.5;g.beginPath();g.ellipse(k.x,k.y-14,14,18*Math.abs(Math.cos(time*7+k.i)),0,0,7);g.stroke();}
  if(k.gm===tr('çember')){g.strokeStyle='#b05a2a';g.lineWidth=2;g.beginPath();g.ellipse(k.x+14*k.d,k.y-4,6,8,0,0,7);g.stroke();}}]);}
// ---- mezarlık ve ölüm kayıtları ----
function graveSpot(){if(S.mezar)return S.mezar;const h=hallPos();for(let r=380;r<1400;r+=60)for(let a=0;a<6.28;a+=.35){const x=Math.round((h.x+Math.cos(a)*r*1.2)/10)*10,y=Math.round((h.y+Math.sin(a)*r*.8)/10)*10;S.mezar=null;if(valid('ev',x,y)&&valid('ev',x-70,y)&&valid('ev',x+70,y)){S.mezar=[x,y];return S.mezar;}}return null;}
function graveHit(x,y){const m=S&&S.mezar;return!!m&&Math.abs(x-m[0])<130&&Math.abs(y-m[1])<80;}
function graveAdd(a,why){S.graves??=[];S.graves.push({nm:a.nm,yas:Math.floor(a.yas),d:S.day,w:why||tr('yaşlılık')});if(S.graves.length>200)S.graves.shift();if(!S.mezar)graveSpot();}
function graveDraw2d(list){const m=S.mezar;if(!m||!(S.graves||[]).length)return;const[x,y]=m,n=Math.min(12,S.graves.length);
 list.push([y-30,()=>{oval(x,y,100,44,'#6f8a4a');g.strokeStyle='#6b5a3a';g.lineWidth=3;g.beginPath();g.ellipse(x,y,104,48,0,0,7);g.stroke();
  for(let k=0;k<n;k++){const gx=x-70+(k%4)*46,gy=y-22+Math.floor(k/4)*22;rect(gx-6,gy-16,12,16,'#b9b6ae',4);line(gx,gy-13,gx,gy-5,1.5,'#6d6a66');line(gx-3,gy-10,gx+3,gy-10,1.5,'#6d6a66');}
  oak(x+92,y-30,.55);if(cam.z>.35)text(tr('🪦 Mezarlık · {0}',S.graves.length),x,y+60,13,'#fff3c8');}]);}
function graveHtml(){const G=S.graves||[];if(!G.length)return tr('<br><b>🪦 Mezarlık:</b> henüz kimse ölmedi.');return tr('<br><b>🪦 Mezarlık ({0}):</b> {1}',G.length,G.slice(-5).reverse().map(o=>esc(o.nm)+' ('+o.yas+', '+o.w+', '+dateText(o.d).split(',')[0]+')').join(' · '));}
// ---- medeniyet hikâyesi: çağ atlayınca kısa anlatı; oyuncunun yoluna göre son cümle değişir ----
const STORY_CAG=[tr('Ateşin başında toplanan küçük bir aile, mağaranın karanlığına karşı ilk kez birlikte durdu.'),tr('Toprağa düşen tohum filizlendi; avcılar çiftçi oldu, çadırlar kerpiç evlere döndü.'),tr('Ocakta eriyen bakır ve kalay tunca dönüştü; tekerlek döndü, ilk yollar açıldı.'),tr('Demir sabanı ve kılıcı güçlendirdi; köyler kasabaya, kasabalar beyliğe dönüştü.'),tr('Kaleler ve kervansaraylar yükseldi; medreselerde bilgi kitaplara yazıldı.'),tr('Yelkenler açıldı, haritalar genişledi; uzak diyarların malları çarşıya geldi.'),tr('Buhar makinesi homurdandı; fabrikalar, demiryolları ve şehirler büyüdü.'),tr('Elektrik her eve ulaştı; okullar, hastaneler ve iletişim hayatı değiştirdi.'),tr('Akıllı makineler ve temiz enerji; halkın aklı dünyayı birbirine bağladı.'),tr('Roketler gökyüzünü deldi: halkın gözü artık yıldızlarda.')];
const STORY_KOY=[tr('Kağnılar yolda, harman yerinde imece: köy kendi ayakları üstünde.'),tr('At arabaları kasabaya iniyor; çarşıda köyün adı duyuluyor.'),tr('Traktör tarlaya girdi; ürün arttı, köye ilk okul açıldı.'),tr('Asfalt yol, elektrik ve motor: köy gençleri artık şehirde de, köyde de iş buluyor.'),tr('Telefon, internet ve güneş panelleri: köy hem geleneğini koruyor hem çağı yakalıyor.')];
function storyTail(){const t=[];if((S.wins||0)>=3)t.push(tr('Komşular onu savaşlarıyla anıyor'));else if((S.ally||[]).length+(S.peace||[]).length>=3)t.push(tr('Komşular onu barışı ve ittifaklarıyla anıyor'));
 if(((S.rs&&S.rs.done)||[]).length>=5)t.push(tr('meraklı ustaları ve buluşlarıyla tanınıyor'));if(S.happy>=80)t.push(tr('halkı mutlu ve kalabalık'));else if(S.happy<40)t.push(tr('ama halkın gönlü kırgın'));
 if((S.graves||[]).length)t.push(tr('{0} kişi toprağa verildi, adları yaşıyor',S.graves.length));return t.length?' '+(S.koy||tr('Halk'))+' — '+t.join(', ')+'.':'';}
function storyOf(e){const s=cag()?STORY_CAG[e-1]:kab()?'':STORY_KOY[e-1];if(!s&&!kab())return'';const txt=(s||'')+storyTail();S.saga??=[];if(!S.saga.some(o=>o.e===e))S.saga.push({e,d:S.day,t:txt});return txt?'<i style="display:block;margin:4px 0">📖 '+esc(txt)+'</i>':'';}
// ---- on üçüncü tur: köy pazarında arz-talep, yapı yıpranması ve onarım, sis ve kâşif, balık stoku, susuzluk, miras ----
// köy pazarı: çok satınca fiyat düşer (doygunluk her gün %15 azalır), aç komşular talebi artırır
function vprice(now){// 1 eklenti bu fonksiyonda birleşti
const vprice$0=(now)=>{const sat=S.vsat||0,hungry=(S.rv||[]).filter((v,i)=>v&&!S.taken.includes(i)&&v.food<v.pop*4).length;return PRICE[now]*Math.max(.55,Math.min(1.3,1.2-sat/400))*(1+.06*Math.min(5,hungry));};
const vprice$1=(n)=>{return vprice$0(n)*(1+ttE('trade'));};
return vprice$1(...arguments);}
const vpriceTxt=()=>tr('<b>⚖️ Köy pazarı:</b> erzak {0} altın{1}{2}',vprice(season()).toFixed(2),(S.vsat||0)>160?tr(' <small>(pazar doydu: fiyat düştü, birkaç gün satışı azalt)</small>'):'',(S.rv||[]).some(v=>v.food<v.pop*4)?tr(' <small>· aç komşular talebi artırıyor</small>'):'');
// yıpranma: binalar her gün biraz yıpranır (yağış, kış, deniz tuzu); %50 altında üretim düşer, %25 altında halk üzülür
const NOWEAR=['tarla','bostan','meyve','bag','sera'];
const condOf=i=>(S.cond&&S.cond[i]!=null)?S.cond[i]:100;
const condMul=i=>{const c=condOf(i);return c>=50?1:.5+c/100;};
function wearNorm(){S.cond??=[];while(S.cond.length<S.b.length)S.cond.push(100);if(S.cond.length>S.b.length)S.cond.length=S.b.length;}
function wearDay(msg){wearNorm();const G=geoR(),sn=season(),r=.4*(S.wx==='yagmur'||S.wx==='firtina'?1.6:1)*(sn===3?1+(G.cold-1)*.8+.2:1)*(SEA()?1.15:1)*(S.reg==='kara'?1.2:1);
 S.b.forEach((k,i)=>{if(NOWEAR.includes(k))return;S.cond[i]=Math.max(0,S.cond[i]-r*(1+lvOf(i)*.1));});
 // ustalar ve inşaatçılar en yıpranmış yapıyı onarır
 const fix=isN('insaat')*4+isN('zanaat')*1.5+traitN('usta')*1.5;if(fix){const o=S.cond.map((c,i)=>[c,i]).filter(([c,i])=>!NOWEAR.includes(S.b[i])).sort((a,b)=>a[0]-b[0]);let left=fix;for(const[c,i]of o){if(left<=0||c>=95)break;const d=Math.min(left,100-c);S.cond[i]+=d;left-=d;}}
 const bad=S.cond.filter((c,i)=>c<25&&!NOWEAR.includes(S.b[i])).length;if(bad){S.happy-=Math.min(4,bad);if(Math.random()<.3)msg.push(tr('🔧 {0} yapı harap durumda: yapıya dokun, onar.',bad));}}
const repCost=i=>{const k=S.b[i],c=condOf(i),f=(100-c)/100,lv=lvOf(i);return{wood:Math.ceil(f*(8+(B[k].o||0)*.35)*lv),gold:Math.ceil(f*(3+(B[k].a||0)*.15)*lv)};};
function repHtml(i){const k=S.b[i];if(!k||NOWEAR.includes(k))return'';wearNorm();const c=Math.round(condOf(i)),cs=repCost(i);
 return'<p style="margin:4px 0">🔧 Durum: <b style="color:'+(c<25?'#b02a12':c<50?'#b06a12':'#2f7a1f')+'">%'+c+'</b>'+(c<50?tr(' (üretim %{0})',Math.round(condMul(i)*100)):'')+(c<95?tr(' <button data-rep="{0}">Onar · {1} odun, {2} altın</button>',i,cs.wood,cs.gold):'')+'</p>';}
function repair(i){const cs=repCost(i);if(S.wood<cs.wood||S.gold<cs.gold){say(tr('Onarım için {0} odun, {1} altın gerekir',cs.wood,cs.gold));return;}S.wood-=cs.wood;S.gold-=cs.gold;wearNorm();S.cond[i]=100;S.news=tr('🔧 {0} onarıldı.',nameOf(S.b[i]));sfx('place');save();render();}
function battleOverlay(){const W=battle;if(!W||W.kind==='sea'||!W.u)return;const av=sd=>{const L=W.u.filter(a=>a.side===sd&&a.hp>0&&a.mor<999);return L.length?Math.max(0,Math.round(L.reduce((n,a)=>n+Math.max(0,Math.min(100,a.mor)),0)/L.length)):null;},m0=av(0),m1=av(1);
 g.textAlign='center';g.textBaseline='middle';
 for(const a of W.u){if(a.hp<=0||a.mor>=999)continue;const sc_=scr(a.x,a.y,70);if(!sc_.ok)continue;if(a.flee){g.font='16px sans-serif';g.fillText('🏳',sc_.x,sc_.y-30);}else if(a.mor<30){g.font='13px sans-serif';g.fillText('😨',sc_.x,sc_.y-30);}else if(!a.side&&(a.vet||0)>=3&&cam.z>.5){g.font='11px sans-serif';g.fillText('🎖',sc_.x+12,sc_.y-30);}}
 const bar=(x,v,c,l)=>{if(v==null)return;g.fillStyle='#000a';g.fillRect(x-62,43,124,16);g.fillStyle=c;g.fillRect(x-60,45,120*v/100,12);g.font='bold 11px sans-serif';g.fillStyle='#fff';g.fillText(tr('{0} moral %{1}',l,v),x,51);};
 bar(VW/2-70,m0,'#5ab04a',tr('Biz'));bar(VW/2+70,m1,'#d0503a',tr('Onlar'));g.textBaseline='alphabetic';}
function kislaHtml(i){const L=lvOf(i),r=(n,t,ok)=>(ok?'✅ ':'🔒 ')+t+(ok?'':tr(' <small>(seviye {0})</small>',n));return tr('<p><b>🏰 Kışlanın bölümleri:</b> {0}</p>',[r(1,tr('Ordu evi ve silahhane'),1),r(2,tr('Okçu yurdu: ok +%20, okçu hızlı yetişir'),L>=2||count('okcuyurdu')),r(3,tr('Süvari tavlası: atlı can +%20'),L>=3||count('tavla')),r(4,tr('Kuşatma atölyesi: seferde düşman −%15'),L>=4||count('kusatma'))].join(' · '));}
// komşu köyün özellikleri (güç, nüfus, çağ, donanma) ancak keşfedilince görünür
const rvKnown=i=>S.taken.includes(i)||!S.fogOn||!RPOS[i]||seen(RPOS[i].x,RPOS[i].y);
function rvLabel(i){const t=S.taken.includes(i),nm=kab()?rtitle(i):rname(i);if(!rvKnown(i))return tr('{0} · ❓ keşfedilmedi',nm);
 return nm+(t?' ✓':' · ⚔'+power(i)+(SEA()&&S.rv[i].fleet?' · ⚓'+S.rv[i].fleet:'')+(kab()&&S.rv[i].lord!=null?' · ⛓'+rname(S.rv[i].lord):''))+' · 👥'+rivalPop(i)+(cam.z>.3?tr(' · Çağ {0}',rivalEra(i)):'');}
function wearDraw(){if(battle||!S.cond||cam.z<.12)return;g.font='15px sans-serif';g.textAlign='center';g.textBaseline='middle';
 S.cond.forEach((c,i)=>{if(c>=45||!S.b[i]||NOWEAR.includes(S.b[i]))return;const q=slot(i),s=scr(q.x,q.y,110);if(!s.ok||s.x<-20||s.x>VW+20||s.y<-20||s.y>VH+20)return;
  g.globalAlpha=.9;g.fillStyle=c<25?'#ffd0c0':'#fff3c8';g.beginPath();g.arc(s.x+30,s.y-10,12,0,7);g.fill();g.strokeStyle=c<25?'#b02a12':'#b06a12';g.lineWidth=2;g.stroke();g.fillStyle='#000';g.fillText('🔧',s.x+30,s.y-9);g.globalAlpha=1;});g.textBaseline='alphabetic';}
// ---- sis ve keşif: yeni oyunlarda haritanın uzakları bilinmez; kâşifler, avcılar açar ----
const FOGC=()=>WORLD?1100:800,fogKey=(x,y)=>Math.floor((x-X0)/FOGC())+','+Math.floor((y-Y0)/FOGC());
const seen=(x,y)=>!S||!S.fogOn||!!(S.fog&&S.fog[fogKey(x,y)]);
function reveal(x,y,r){const c=FOGC();{const z=hzGoz(x,y);r=r?r*z:z>1.2?c*.7:0;}/* yüksekten daha uzak görünür */let n=0;S.fog??={};for(let a=x-r;a<=x+r+c;a+=c)for(let b=y-r;b<=y+r+c;b+=c){const cx=Math.floor((a-X0)/c),cy_=Math.floor((b-Y0)/c),mx=X0+(cx+.5)*c,my=Y0+(cy_+.5)*c;if(mx<X0||my<Y0||mx>X1||my>Y1)continue;if(Math.hypot(mx-x,(my-y)*1.2)>r+c*.5)continue;const k=cx+','+cy_;if(!S.fog[k]){S.fog[k]=1;n++;}}return n;}
function fogInit(){S.fogOn=1;S.fogV=2;S.fog={};reveal(HOME.x,HOME.y,WORLD?3000:2400);if(S.cpos){reveal(S.cpos[0],S.cpos[1],500);for(let t=0;t<=1;t+=.1){const p=mkPt(),q={x:HOME.x+(p.x-HOME.x)*t,y:HOME.y+(p.y-HOME.y)*t};reveal(q.x,q.y,350);}}S.expT=fogTarget();}
function fogTarget(){const c=FOGC();let best=null,bd=1e18;for(let x=X0+c/2;x<X1;x+=c)for(let y=Y0+c/2;y<Y1;y+=c){if(seen(x,y)||!land(x,y))continue;const d=Math.hypot(x-HOME.x,y-HOME.y);if(d<bd){bd=d;best={x,y};}}return best;}
function exploreDay(msg){if(!S.fogOn)return;const ks=(S.asg||[]).filter(a=>a.j==='f:kasif'&&!a.hs);let n=0,finds=0;if(GEOV===3){/* gözcü kulesi ve karakol çevresini açar; tepedeki daha uzağı */for(const e of S.x)if(e.k==='kule'&&!(e.q<=0))n+=reveal(e.x,e.y,1500);for(const y of S.gv?S.gv.Y:[])if(y.k==='o'&&y.tip==='kar'&&gvHaz(y))n+=reveal(y.x,y.y,1300);}
 for(const a of ks){const t=fogTarget();if(!t)break;const lv=typeof plv==='function'?plv(a):1;n+=reveal(t.x,t.y,lv>=3?FOGC()*.8:0);if(Math.random()<.3){finds++;(S.myst??=[]).push({id:++S.nid,x:Math.round(t.x),y:Math.round(t.y),k:'iz',end:S.day+14});}}
 for(const a of (S.asg||[]).filter(a=>a.j==='f:av'&&!a.hs))if(Math.random()<.15){const t=fogTarget();if(t)n+=reveal(t.x,t.y,FOGC()*.6);}
 S.expT=fogTarget();if(n){addXp(5*n);S.expN=(S.expN||0)+n;if(Math.random()<.6||finds)msg.push(tr('🧭 Kâşifler {0} yeni bölge açtı{1}.',n,finds?tr('; bir iz buldular (❓)'):''));}
 else if(!profN('kasif')&&S.day%15===0&&fogTarget())msg.push(tr('🌫 Haritanın uzakları bilinmiyor: Köy › 👷 Görevler › Değiştir › İzci/Kâşif, ya da Köy bilgisindeki 🧭 Kâşif gönder.'));}
let fogCv=null,fogOn0=true;try{fogOn0=localStorage.getItem('muhtarSis')!=='0'}catch(e){}
function fogDraw(){if(!S.fogOn||battle||menuStep)return;const c=FOGC(),D=8,w=Math.ceil(VW/D)+2,h=Math.ceil(VH/D)+2;
 if(!fogCv)fogCv=document.createElement('canvas');if(fogCv.width!==w||fogCv.height!==h){fogCv.width=w;fogCv.height=h;}const q=fogCv.getContext('2d');q.clearRect(0,0,w,h);q.fillStyle='rgb(46,56,72)';
 let any=0;for(let x=X0;x<X1;x+=c)for(let y=Y0;y<Y1;y+=c){if(S.fog[fogKey(x+1,y+1)])continue;const P=[scr(x,y),scr(x+c,y),scr(x+c,y+c),scr(x,y+c)];if(P.some(p=>!p.ok))continue;
  if(P.every(p=>p.x<0)||P.every(p=>p.x>VW)||P.every(p=>p.y<0)||P.every(p=>p.y>VH))continue;q.beginPath();q.moveTo(P[0].x/D,P[0].y/D);for(let k=1;k<4;k++)q.lineTo(P[k].x/D,P[k].y/D);q.closePath();q.fill();any=1;}
 if(!any)return;g.save();g.globalAlpha=.5;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(fogCv,0,0,w*D,h*D);g.restore();
 // ipucu: en yakın sisli bölgenin üstünde
 const t=S.expT;if(t&&!(S.asg||[]).some(a=>a.j==='f:kasif')){const p=scr(t.x,t.y,0);if(p.ok&&p.x>60&&p.x<VW-60&&p.y>90&&p.y<VH-90){g.font='bold 14px sans-serif';g.textAlign='center';g.textBaseline='middle';const tx=tr('🌫 Keşfedilmemiş · Köy › 👷 Görevler › İzci/Kâşif');g.lineWidth=4;g.strokeStyle='#000a';g.strokeText(tx,p.x,p.y);g.fillStyle='#f2f6ff';g.fillText(tx,p.x,p.y);g.textBaseline='alphabetic';}}}
function scoutBtn(inl){const n=profN('kasif');return tr('{0}<button data-scout="1"{1}>🧭 Kâşif gönder{2}</button>{3}',inl?'':'<p>',inl?'':' class="choice"',n?tr(' <small>(şu an {0} kâşif)</small>',n):'',inl?'':'</p>');}
function sendScout(){syncJobs();if(!profOK('kasif')){say(tr('Kâşif bu çağda yok'));return;}const A=S.asg||[],pick=A.find(a=>a.j==='f:topla')||A.find(a=>a.j[0]==='f'&&a.j!=='f:kasif')||A.find(a=>a.j!=='f:kasif');
 if(!pick){say(tr('Boşta köylü yok: önce nüfusu artır'));return;}const was=jobName(pick.j);pick.j='f:kasif';S.news=tr('🧭 {0} ({1}) artık {2}: her gün sisli bir bölge açacak. Geri almak için Köy › 👷 Görevler.',vName(pick.id),was,ROLES.kasif[0].toLocaleLowerCase('tr-TR'));sfx('chime');save();render();}
function fogToggle(){if(S.fogOn){S.fogOn=0;S.fogOff=1;S.news=tr('🌫 Keşif sisi kapatıldı: bütün harita açık.');}else{S.fogOn=1;S.fogOff=0;if(!S.fog)fogInit();S.expT=fogTarget();S.news=tr('🌫 Keşif sisi açıldı: uzak bölgeleri kâşifler açar.');}save();render();}
PROF.kasif=[1,[[1,tr('İzci')],[4,tr('Kâşif')],[8,tr('Araştırma gezgini')]],tr('sisli bölgeleri açar, iz bulur')];if(!FREEJ0.includes('kasif'))FREEJ0.push('kasif');
ROLES.kasif=[tr('Kâşif'),tr('keşfe çıkıyor'),'#6a7a3a'];ROLES.ocak=[tr('Madenci'),tr('damarı işliyor'),'#6f5a4a'];
// ---- balık stoku: avlanan balık azalır, ilkbaharda çoğalır ----
const fishMul=()=>{const s=S&&S.fstk;return s==null?1:Math.max(.25,Math.min(1.15,s/60));};
function fishStockDay(msg){S.fstk??=80;const catchN=fishers()+(S.asg||[]).filter(a=>a.j==='f:balik'&&!a.hs).length+S.x.filter(e=>e.k==='balikci').length,cap=100+(SEA()?60:0)+LAKES.length*10;
 const r=season()===0?.16:season()===3?.04:.09;S.fstk=Math.max(5,Math.min(cap,S.fstk+r*S.fstk*(1-S.fstk/cap)-catchN*.6));
 if(S.fstk<30&&Math.random()<.25)msg.push(tr('🐟 Sularda balık azaldı (stok %{0}): balıkçıları bir süre başka işe ver, ilkbaharda çoğalır.',Math.round(S.fstk)));}
// ---- susuzluk: kurak günde kuyu, çeşme ya da sulama yoksa ahır hayvanları az verir; yaban sürüleri suya göçer ----
const thirsty=()=>S&&S.wx==='kurak'&&!count('kuyu')&&!count('cesme')&&!rsHas('sulama');
function wildThirst(){const W=fishSpots();for(const w of S.wild||[]){if(WILDPRED.includes(w.t))continue;let best=null,bd=1e9;for(const q of W){const d=Math.hypot(q.x-w.x,q.y-w.y);if(d<bd&&zone(q.x,q.y)===zone(w.x,w.y)){bd=d;best=q;}}
  w.th=Math.min(100,(w.th||0)+(season()===1?14:6)+(S.wx==='kurak'?12:0));if(best&&w.th>60&&bd>500){const nx=w.x+(best.x-w.x)*.35,ny=w.y+(best.y-w.y)*.35;if(land(nx,ny)&&!wetAt(nx,ny)&&Math.hypot(nx-HOME.x,ny-HOME.y)>700){w.x=Math.round(nx);w.y=Math.round(ny);}}
  if(bd<700)w.th=0;else if(w.th>=100)w.n=Math.max(0,w.n-.3);}}
// ---- miras: ölenin mesleği ve birikimi eşine ya da aynı soyadlı çocuğuna kalır ----
function inherit(a,msg){const sn=String(a.nm).split(' ').slice(1).join(' '),A=S.asg||[],h=A.find(b=>b.id===a.es)||A.filter(b=>b!==a&&b.yas<a.yas-14&&String(b.nm).split(' ').slice(1).join(' ')===sn).sort((x,y)=>y.yas-x.yas)[0];if(!h)return;
 const g_=Math.round(Math.min(40,a.yas/3));S.gold+=g_;if(a.pj&&a.pj[0]==='f'&&a.px>5){h.pj=a.pj;h.j=a.pj;h.px=Math.round((h.pj===a.pj?h.px||0:0)+a.px*.5);}
 (S.heir??=[]).push({from:a.nm,to:h.nm,d:S.day});msg.push(tr('📜 {0} ardında {1} altınlık birikim bıraktı; mirası ve {2}{3} üstlendi.',a.nm,g_,a.pj&&a.pj[0]==='f'&&a.px>5?tr('zanaatı '):'',h.nm));}
function natureDay(msg){if(S.diff===null)return;windDay();expDay();if(S.wind.s===3&&Math.random()<.5)msg.push(tr('💨 Fırtına esiyor: türbinler hızlı döner, okçular zor nişan alır.'));fishStockDay(msg);wildThirst();wearDay(msg);exploreDay(msg);if(thirsty()&&(count('ahir')||S.x.some(e=>e.k in ANIMALS))&&Math.random()<.4)msg.push(tr('🐄 Hayvanlar susuz: kuyu ya da çeşme yap, ahır az süt veriyor.'));
 S.vsat=Math.round((S.vsat||0)*.85);}
/* startBattle eklentisi: startBattle içinde birleşti */
/* finish eklentisi: finish içinde birleşti */
// ---- son aşama: sulama kanalları ve su boruları, rüzgâr, köylü deneyimi ----
// kanal: sulama araştırmasından sonra her tarla, bostan ve bahçeye en yakın sudan (çay, nehir, göl ya da kuyu/çeşme) kanal; boru: su şebekesiyle kuyu/çeşmeden evlere
let CNK='',CNL=[];
function canals(){const k=S.b.length+'|'+S.p.map(q=>q.join(',')).join(';')+'|'+rsHas('sulama')+rsHas('sebeke')+'|'+GEOK;if(k===CNK)return CNL;CNK=k;CNL=[];
 const src=[...S.b.map((b,i)=>b==='kuyu'||b==='cesme'?slot(i):null).filter(Boolean)];
 if(rsHas('sulama'))S.b.forEach((b,i)=>{if(!['tarla','bostan','meyve','bag'].includes(b))return;const q=slot(i);let best=null,bd=1e9;const tryP=(x,y)=>{const d=Math.hypot(x-q.x,y-q.y);if(d<bd&&zone(x,y)===zone(q.x,q.y)){bd=d;best={x,y};}};
  if(GEOV===3){const n=c3Sahil(q.x,q.y,1);if(n)tryP(n.x,n.y);}else if(q.x<1440)tryP(q.x,cy(q.x)+(q.y>cy(q.x)?40:-40));if(GEOV!==3&&riverOn(q.x,q.y))tryP(riverX(q.y)+(q.x>riverX(q.y)?55:-55),q.y);for(const l of LAKES){const a=Math.atan2(q.y-l.y,q.x-l.x);tryP(l.x+Math.cos(a)*(l.rx+8),l.y+Math.sin(a)*(l.ry+8));}for(const w of src)tryP(w.x,w.y+20);
  if(best&&bd<900)CNL.push({t:'k',a:best,b:{x:q.x,y:q.y}});});
 if(rsHas('sebeke')&&src.length)S.b.forEach((b,i)=>{if(b!=='ev'&&b!=='mezra')return;const q=slot(i);let w=null,bd=1e9;for(const s_ of src){const d=Math.hypot(s_.x-q.x,s_.y-q.y);if(d<bd){bd=d;w=s_;}}if(w&&bd<1200)CNL.push({t:'b',a:{x:w.x,y:w.y+10},b:{x:q.x,y:q.y+30}});});
 return CNL;}
function canalDraw2d(){for(const c of canals()){g.lineCap='round';if(c.t==='k'){line(c.a.x,c.a.y,c.b.x,c.b.y,11,'#8a7550');line(c.a.x,c.a.y,c.b.x,c.b.y,6,'#4a93a0');const k=(time*.6)%1;oval(c.a.x+(c.b.x-c.a.x)*k,c.a.y+(c.b.y-c.a.y)*k,2.5,1.5,'#cfeef3');}
  else{g.setLineDash([10,7]);line(c.a.x,c.a.y,c.b.x,c.b.y,3,'#7d858c');g.setLineDash([]);}}}
function canalDraw3d(){if(!R3.active()||cam.z<.2)return;for(const c of canals()){const A=scr(c.a.x,c.a.y,1),B_=scr(c.b.x,c.b.y,1);if(!A.ok||!B_.ok)continue;g.globalAlpha=.75;g.lineCap='round';
  if(c.t==='k'){g.strokeStyle='#8a7550';g.lineWidth=Math.max(2,9*cam.z);g.beginPath();g.moveTo(A.x,A.y);g.lineTo(B_.x,B_.y);g.stroke();g.strokeStyle='#4a93a0';g.lineWidth=Math.max(1,5*cam.z);g.stroke();}
  else{g.setLineDash([8,6]);g.strokeStyle='#7d858c';g.lineWidth=2;g.beginPath();g.moveTo(A.x,A.y);g.lineTo(B_.x,B_.y);g.stroke();g.setLineDash([]);}g.globalAlpha=1;}}
// rüzgâr: her gün yön ve şiddet (0 durgun … 3 fırtına); türbin üretimi, okçular, görsel çizgiler
const WINDN=['durgun','hafif','sert',tr('fırtına')],WDIR=['K','KD','D','GD','G','GB','B','KB'];
function windDay(){const base=S.wx==='firtina'||S.wx==='tipi'?3:Math.floor(Math.random()*2.4+(MAPK==='bozkir'||MAPK==='deniz'?.6:0)+(S.reg==='trakya'?.4:0));S.wind={s:Math.max(0,Math.min(3,base)),d:Math.floor(Math.random()*8)};}
const windS=()=>(S&&S.wind?S.wind.s:1),windMul=()=>[.3,.8,1.3,1.6][windS()];
function windDraw(){if(!S||!S.wind||battle&&battle.kind==='sea')return;const s=S.wind.s;if(!s)return;const a=S.wind.d*Math.PI/4-Math.PI/2,dx=Math.cos(a),dy=Math.sin(a)*.6,n=s*10,L=20+s*14;
 g.strokeStyle='rgba(255,255,255,'+(.12+s*.06)+')';g.lineWidth=1.4;g.beginPath();for(let i=0;i<n;i++){const q=(time*(.25+s*.12)+i*.137)%1,x=((i*397)%VW+dx*q*VW*1.2+VW*2)%VW,y=((i*211)%VH+dy*q*VH*1.2+VH*2)%VH;g.moveTo(x,y);g.lineTo(x+dx*L,y+dy*L);}g.stroke();}
const windTxt=()=>S.wind?tr('💨 Rüzgâr: {0}{1}{2}',WINDN[S.wind.s],S.wind.s?' ('+WDIR[S.wind.d]+')':'',count('ruzgar')?tr(' · türbinler ×{0}',windMul().toFixed(1)):''):'';
// köylü deneyimi: kıtlık görmüş olan yiyecek işinde daha gayretli, eşini kaybeden yas tutar (az çalışır)
function expDay(){for(const a of S.asg||[]){if((a.tok??85)<25||S.food<=0)a.ac=(a.ac||0)+1;}}
const expMul=a=>(a.yasT&&S.day<a.yasT?.8:1)*((a.ac||0)>=3&&['tarla','bostan','meyve','oduncu'].includes(S.b[+String(a.j).slice(1)])?1.1:1);
const expLine=a=>{const t=[];if((a.ac||0)>=3)t.push(tr('kıtlık gördü: yiyecek işinde %10 gayretli'));if(a.yasT&&S.day<a.yasT)t.push(tr('yasta: az çalışıyor'));return t.length?' · 📖 '+t.join(', '):'';};
// ======== MERKEZ: 13 dallı teknoloji ağacı, araştırma sırası, birleşik tesislerin yönetim ekranları, işleme ve atölye tarifleri, çağ şartları, medeniyet hikâyesi ========
const TTC=[['tarim','🌾',tr('Tarım ve hayvancılık')],['maden','⛏',tr('Madencilik ve metalürji')],['insa','🧱',tr('İnşaat ve mimari')],['uret','🔨',tr('Üretim ve zanaat')],['enerji','⚡',tr('Enerji')],['ulas','🛤',tr('Ulaşım ve lojistik')],['ticaret','⚖️',tr('Ticaret ve ekonomi')],['askeri','⚔️',tr('Askerî teknoloji')],['saglik','⚕️',tr('Sağlık ve tıp')],['bilim','📚',tr('Eğitim ve bilim')],['ilet','📡',tr('İletişim')],['yonetim','🏛',tr('Yönetim ve toplum')],['uzay','🚀',tr('Uzay ve ileri teknoloji')]];
const CSTAGE=[tr('Taş Devri'),tr('Taş Devri'),tr('Tunç Devri'),tr('Demir Devri'),tr('Orta Çağ'),tr('Orta Çağ'),tr('Sanayi Çağı'),tr('Günümüz'),tr('Uzay Çağı'),tr('Uzay Çağı')],STG=[0,0,1,2,3,3,4,5,6,6];
// [kimlik, dal, çağ (1-10), ad, önceki (boşlukla), etkiler]
const TTL=`ates enerji 1 Ateşin kontrolü - rot:.04,happy:.2
tasalet uret 1 Taş aletler - prod:.03
avcilik askeri 1 Avcılık - pow:.04
toplay tarim 1 Toplayıcılık - farm:.03
barinak0 insa 1 İlk barınaklar - build:.04
zipkin tarim 1 Zıpkın ve olta balıkçılığı - fish:.1
dokbas uret 1 Lif örme ve dokumanın başlangıcı tasalet happy:.1
topluluk yonetim 1 Topluluk yönetimi - happy:.2
isaret ilet 1 Duman ve işaretle haberleşme - pow:.02
sifa0 saglik 1 Şifalı otlar toplay heal:.03
anlati bilim 1 Mağara resmi ve anlatı - rs:.5
tarim0 tarim 2 İlkel tarım toplay farm:.06
hayvan0 tarim 2 İlk hayvancılık avcilik anim:.08
tohum tarim 2 Tohum seçimi ve saklama tarim0 farm:.04
cilali uret 2 Cilalı taş balta tasalet wood:.08
kerpic insa 2 Kerpiç ve tuğla barinak0 build:.05
depo0 insa 2 Toprak ambar ve çukur kiler tarim0 cap:60,rot:.05
takas ticaret 2 Takas topluluk trade:.04
koy0 yonetim 2 Köy yerleşimi topluluk happy:.2
yay askeri 2 Yay ve ok avcilik pow:.04
sal0 ulas 2 Sal ve oyma kayık zipkin fish:.05
tuncalet tarim 3 Tunç tarım araçları tarim0 farm:.08
eritme0 maden 3 Cevher eritme ve bakır-tunç dökümü cilali mine:.06
seramik uret 3 Çömlekçi çarkı kerpic trade:.03
dokuma2 uret 3 Dokuma tezgâhı dokbas happy:.15
ticaret3 ticaret 3 Ölçü, tartı ve ticaret takas trade:.06
yazi bilim 3 Yazının gelişimi anlati rs:1
muhur yonetim 3 Mühür ve kayıt yazi gold:.3
sehir3 insa 3 Surlu yerleşimler kerpic build:.05,pow:.03
ordu3 askeri 3 İlk askerî birlikler yay pow:.06
sulu3 tarim 3 Hendek sulaması tarim0 farm:.05
tekerlek3 ulas 3 Tekerlekli taşıt sal0 trade:.04
demirx maden 4 Demir madenciliği ve eritme eritme0 mine:.06,pow:.04
demirsaban tarim 4 Demir saban ve orak tuncalet demirx farm:.08
yol4 ulas 4 Yol yapımı tekerlek3 sehir3 trade:.04,build:.03
mimari4 insa 4 Taş mimari sehir3 build:.06,cap:60
para ticaret 4 Sikke ve para ticaret3 gold:.5,trade:.04
devlet yonetim 4 Devlet yönetimi muhur happy:.2,gold:.3
falanj askeri 4 Demir silahlar ve kalkan ordu3 demirx pow:.08
tip4 saglik 4 İlk hekimlik sifa0 heal:.05
felsefe bilim 4 Felsefe ve matematik yazi rs:1
posta4 ilet 4 Ulak ve posta yolları yol4 trade:.03
kervan4 ticaret 4 Ticaret ağları para yol4 trade:.05
degirmen5 enerji 5 Su ve yel değirmenleri demirsaban farm:.06,prod:.03
demirci5 maden 5 Gelişmiş demircilik demirx mine:.08,pow:.04
kale5 insa 5 Kale yapımı mimari4 pow:.06
savunma5 askeri 5 Savunma sistemleri kale5 falanj pow:.06
ucluk tarim 5 Üç tarla düzeni demirsaban farm:.08
zanaat5 uret 5 Lonca zanaatları dokuma2 prod:.04
deniz5 ulas 5 Denizcilik ve pusula posta4 fish:.08,trade:.04
kervansaray ticaret 5 Kervan ticareti kervan4 trade:.06
medrese5 bilim 5 Eğitim kurumları felsefe rs:1.5
diplomasi yonetim 5 Yönetim ve diplomasi devlet happy:.2,gold:.4
ordu5 askeri 5 Düzenli askerî teşkilat savunma5 pow:.06
darussifa saglik 5 Darüşşifa tip4 heal:.06,happy:.1
kagit ilet 5 Kâğıt medrese5 rs:.5
matbaa ilet 6 Matbaa kagit rs:1.5
barut askeri 6 Barut ordu5 pow:.08
yenibitki tarim 6 Mısır ve patates ucluk farm:.06
banka ticaret 6 Bankacılık kervansaray gold:.6
gemi6 ulas 6 Okyanus gemileri deniz5 trade:.06
bilim6 bilim 6 Bilimsel yöntem matbaa rs:1.5
anatomi saglik 6 Anatomi ve cerrahi darussifa bilim6 heal:.05
kubbe insa 6 Kubbe ve kemer mimarisi kale5 build:.06,happy:.1
cam6 uret 6 Cam üretimi zanaat5 prod:.02
derinmaden maden 6 Derin kuyu madenciliği demirci5 mine:.08
buhar enerji 7 Buhar gücü derinmaden bilim6 prod:.06
fabrika uret 7 Fabrikalar buhar prod:.06
demiryolu ulas 7 Demiryolları buhar trade:.06
komur7 enerji 7 Kömür ve enerji üretimi buhar mine:.06
mekanik uret 7 Mekanik üretim fabrika prod:.04
dinamit maden 7 Gelişmiş madencilik komur7 mine:.1
seri uret 7 Seri üretim mekanik prod:.05
elektrik enerji 7 Elektrik buhar rs:1,happy:.1
telgraf ilet 7 Telgraf ve telefon elektrik trade:.04,rs:.5
celik7 maden 7 Çelik dökümü dinamit pow:.05
asi saglik 7 Aşı ve hijyen anatomi heal:.08,happy:.1
gubre tarim 7 Kimyasal gübre yenibitki fabrika farm:.1
tufek askeri 7 Seri ateşli tüfek barut celik7 pow:.08
okul7 bilim 7 Zorunlu eğitim bilim6 rs:1
belediye yonetim 7 Belediye ve kent yönetimi diplomasi happy:.2
borsa ticaret 7 Borsa ve şirketler banka gold:.6
betonarme insa 7 Betonarme yapı kubbe celik7 build:.08,cap:100
elektronik uret 8 Elektronik elektrik prod:.04
bilgisayar bilim 8 Bilgisayarlar elektronik rs:2
internet ilet 8 İnternet ve iletişim bilgisayar telgraf trade:.05,rs:1
modtarim tarim 8 Modern tarım gubre farm:.1
otomasyon uret 8 Otomasyon seri bilgisayar prod:.06
modsaglik saglik 8 Modern sağlık asi heal:.08,happy:.15
muhendis insa 8 İleri mühendislik betonarme build:.1
yenienerji enerji 8 Modern enerji sistemleri elektrik gold:.5
ulasim8 ulas 8 Gelişmiş ulaşım demiryolu trade:.06
robotik uret 8 Robotik otomasyon prod:.05,mine:.05
soguk tarim 8 Soğuk zincir modtarim elektrik rot:.15
lojistik8 ulas 8 Konteyner lojistiği ulasim8 cap:150
modordu askeri 8 Modern ordu tufek pow:.08
katilim yonetim 8 Yerel yönetim ve katılım belediye happy:.25
eticaret ticaret 8 Dijital ticaret internet borsa trade:.06,gold:.4
roket uzay 9 Roket teknolojisi muhendis yenienerji rs:1
uydu uzay 9 Uydu sistemleri roket internet trade:.04,rs:1
yz bilim 9 Yapay zekâ bilgisayar robotik rs:3
ilerirobot uret 9 Gelişmiş robotik yz prod:.08
istasyon uzay 9 Uzay istasyonları uydu rs:2
akilli enerji 9 Akıllı enerji şebekesi yenienerji yz gold:.6
genetik saglik 9 Genetik ve biyotıp modsaglik yz heal:.08
nano maden 9 Nanomalzemeler ilerirobot mine:.08
uzaymaden uzay 10 Uzay madenciliği istasyon nano mine:.15
gezegen uzay 10 Gezegen araştırmaları istasyon rs:3
fuzyonE enerji 10 İleri enerji sistemleri akilli prod:.08
seyir uzay 10 Yıldızlararası seyir gezegen fuzyonE trade:.08
kuantum bilim 10 Kuantum bilimi yz rs:3
koloni yonetim 10 Gezegen kolonileri gezegen happy:.3`;
const TT={},TTCAT={lonca:'uret',balik1:'tarim',yapi:'insa',balik2:'ulas',denizcilik:'ulas',kent:'yonetim',ordu:'askeri',balik3:'tarim',bilimN:'bilim',zirh:'askeri',dzkuvvet:'askeri',havacilik:'askeri',hsavunma:'askeri',tekno:'bilim',adasefer:'askeri',canak:'uret',dokuma:'uret',tekerlek:'ulas',bakirN:'maden',tunc:'maden',demirN:'maden',sulama:'tarim',sebeke:'insa',kanal:'saglik'};
const TTN={prod:[tr('üretim'),1],farm:[tr('tarım ürünü'),1],wood:[tr('odun'),1],mine:[tr('maden'),1],fish:[tr('balık'),1],anim:[tr('hayvan ürünü'),1],rot:[tr('bozulma −'),1],build:[tr('inşaat hızı'),1],pow:[tr('ordu gücü'),1],heal:[tr('yaralı iyileşmesi'),1],trade:[tr('satış fiyatı'),1],cap:[tr('ambar yeri'),0],happy:[tr('mutluluk/gün'),0],gold:[tr('altın/gün (10 kişi başına)'),0],rs:[tr('araştırma puanı/gün'),0]};
const TTMAX={prod:.5,farm:.5,wood:.5,mine:.6,fish:.5,anim:.5,rot:.5,build:.4,pow:.6,heal:.3,trade:.4,happy:1.5};
// işlenmiş mallar: [ad, simge, temel fiyat]
const MALS={yun:[tr('Yün'),'🐑',2],deri:[tr('Deri'),'🟫',2],kereste:[tr('Kereste'),'🪵',2],tasblok:[tr('Yontma taş'),'🪨',3],tugla:[tr('Tuğla'),'🧱',3],seramik:[tr('Seramik'),'🏺',5],kumas:[tr('Kumaş'),'🧶',6],giysi:[tr('Giysi'),'👕',12],kulce:[tr('Bakır-tunç külçe'),'🟠',8],demirk:[tr('Demir külçe'),'⚙️',9],celik:[tr('Çelik'),'🔩',16],cam:[tr('Cam'),'🫙',10],alet:[tr('Alet'),'🔧',14],silah:[tr('Silah ve zırh'),'🗡️',20],mobilya:[tr('Mobilya'),'🪑',12],makine:[tr('Makine parçası'),'🛠',30],elektronik:[tr('Elektronik'),'💾',45]};
// tarifler: kimlik: [tesis, bölüm, girdi, çıktı, çağ, araştırma]
const RCP={kereste:['isleme',tr('Tahta işleme'),{wood:4},{kereste:2},1,''],tasblok:['isleme',tr('Taş işleme'),{tas:3},{tasblok:2},1,'tasalet'],tugla:['isleme',tr('Tuğla üretimi'),{tas:2,wood:1},{tugla:3},2,'kerpic'],
 kulce:['isleme',tr('Cevher işleme · bakır-tunç külçe'),{bakir:2,kalay:1,wood:2},{kulce:2},3,'eritme0'],demirk:['isleme',tr('Metal eritme · demir külçe'),{maden:3,wood:3},{demirk:2},4,'demirx'],
 cam:['isleme',tr('Cam üretimi'),{tas:2,wood:2},{cam:1},6,'cam6'],celik:['isleme',tr('Endüstriyel malzeme · çelik'),{demirk:2,komur:2},{celik:1},7,'celik7'],
 kumas:['atolye',tr('Dokuma'),{yun:3},{kumas:2},2,'dokbas'],deri:['atolye',tr('Deri işleme'),{deri:3},{giysi:1},2,'dokbas'],seramik:['atolye',tr('Seramik'),{tas:1,wood:1},{seramik:2},2,'kerpic'],
 mobilya:['atolye',tr('Marangozluk ve mobilya'),{kereste:3},{mobilya:1},2,'cilali'],giysi:['atolye',tr('Terzilik'),{kumas:2,deri:1},{giysi:2},3,'dokuma2'],
 alet:['atolye',tr('Alet üretimi (tunç)'),{kulce:1,kereste:1},{alet:2},3,'eritme0'],alet2:['atolye',tr('Demircilik · demir alet'),{demirk:1,kereste:1},{alet:3},4,'demirx'],
 silah:['atolye',tr('Silah ve zırh (tunç)'),{kulce:2,deri:1},{silah:1},3,'ordu3'],silah2:['atolye',tr('Demircilik · demir silah'),{demirk:2,deri:1},{silah:2},4,'falanj'],
 makine:['atolye',tr('Fabrika · makine parçası'),{celik:1,komur:1},{makine:1},7,'fabrika'],elektronik:['atolye',tr('Elektronik montaj'),{bakir:2,cam:1},{elektronik:1},8,'elektronik']};
const CROPS2={arpa:[tr('Arpa'),0,'tarim0','tarla',[0,1]],misir:[tr('Mısır'),0,'yenibitki','tarla',[1]],patates:[tr('Patates'),0,'yenibitki','tarla',[2]],uzum:[tr('Üzüm'),0,'tohum','meyve',[1,2]],zeytin:[tr('Zeytin'),0,'tuncalet','meyve',[2,3]]};
const TIER={ocak:[tr('İlkel maden ocağı'),tr('Tunç çağı ocağı'),tr('Demir ocağı'),tr('Gelişmiş maden işletmesi'),tr('Sanayi tipi maden tesisi'),tr('Modern otomatik maden işletmesi'),tr('Uzay madenciliği üssü')],
 ambar:[tr('Toprak ambar'),tr('Kerpiç ambar'),tr('Taş ambar'),tr('Büyük ambar ve kiler'),tr('Sanayi deposu'),tr('Lojistik merkezi'),tr('Otomatik depo')],
 atolye:[tr('Zanaat çardağı'),tr('Tunç atölyesi'),tr('Demirci ve zanaat atölyesi'),tr('Lonca atölyesi'),tr('Fabrika'),tr('Otomatik üretim merkezi'),tr('Nano üretim merkezi')],
 isleme:[tr('Açık işlik'),tr('Eritme ocağı'),tr('Demir işliği'),tr('Döküm evi'),tr('Haddehane'),tr('Endüstriyel işleme tesisi'),tr('Yörünge rafinerisi')],
 pazar:[tr('Takas yeri'),tr('Pazar yeri'),tr('Çarşı'),tr('Kervansaray ve bedesten'),tr('Ticaret borsası'),tr('Ticaret merkezi'),tr('Yıldızlararası ticaret merkezi')],
 arastirma:[tr('Bilge ocağı'),tr('Kâtiplik'),tr('Akademi'),tr('Medrese ve kütüphane'),tr('Üniversite'),tr('Araştırma enstitüsü'),tr('Bilim üssü')],
 barinak:[tr('Çit ağıl'),tr('Ağıl ve kümes'),tr('Ahırlar'),tr('Çiftlik avlusu'),tr('Mekanize çiftlik'),tr('Modern hayvancılık tesisi'),tr('Otomatik çiftlik')],
 tarla:[tr('Ekin alanı'),tr('Sulu tarla'),tr('Tarla ve harman'),tr('Çiftlik'),tr('Mekanize tarla'),tr('Modern tarım işletmesi'),tr('Dikey tarım')],
 okul:[tr('Bilge ağacı'),tr('Kâtip evi'),tr('Okuma evi'),tr('Mektep'),tr('Okul'),tr('Modern okul'),tr('Akıllı eğitim merkezi')],
 saglik:[tr('Şifacı kulübesi'),tr('Şifa evi'),tr('Şifahane'),tr('Darüşşifa'),tr('Hastane'),tr('Modern hastane'),tr('Tıp üssü')],
 kulube:[tr('Savaşçı ocağı'),tr('Kerpiç kışla'),tr('Taş kışla'),tr('Kale kışlası'),tr('Tuğla kışla'),tr('Modern garnizon'),tr('Yörünge garnizonu')],
 ahir:[tr('Çit ağıl'),tr('Kerpiç ahır'),tr('Taş ahır'),tr('Ahır'),tr('Mekanize ahır'),tr('Modern ahır'),tr('Otomatik ahır')],
 degirmen:[tr('El değirmeni'),tr('Taş değirmen'),tr('Su değirmeni'),tr('Yel değirmeni'),tr('Un fabrikası'),tr('Modern un fabrikası'),tr('Otomatik değirmen')],
 ekmek:[tr('Toprak fırın'),tr('Kerpiç fırın'),tr('Taş fırın'),tr('Ekmek fırını'),tr('Fırın'),tr('Modern fırın'),tr('Otomatik fırın')],
 oduncu:[tr('Balta başı'),tr('Oduncu kulübesi'),tr('Kereste yeri'),tr('Kereste ustası'),tr('Hızar'),tr('Modern kereste tesisi'),tr('Robotik kereste tesisi')],
 kahve:[tr('Ateş başı'),tr('Kerpiç sohbet evi'),tr('Han odası'),tr('Kahvehane'),tr('Kıraathane'),tr('Kafe'),tr('Holo kafe')],
 asevi:[tr('Ortak ocak'),tr('Kerpiç aşevi'),tr('Taş aşevi'),tr('İmaret'),tr('Aşevi'),tr('Yemekhane'),tr('Otomatik yemekhane')],
 lokanta:[tr('Ortak sofra'),tr('Kerpiç sofra evi'),tr('Han lokantası'),tr('Lokanta'),tr('Restoran'),tr('Modern restoran'),tr('Yörünge restoranı')],
 mandira:[tr('Süt çanakları'),tr('Kerpiç mandıra'),tr('Taş mandıra'),tr('Mandıra'),tr('Süt fabrikası'),tr('Modern süt tesisi'),tr('Otomatik süt tesisi')],
 kuyu:[tr('Pınar başı'),tr('Kerpiç kuyu'),tr('Taş kuyu'),tr('Bileziği taş kuyu'),tr('Tulumba'),tr('Su kulesi'),tr('Su arıtma kulesi')],
 cesme:[tr('Pınar'),tr('Kerpiç çeşme'),tr('Taş çeşme'),tr('Osmanlı çeşmesi'),tr('Döküm çeşme'),tr('Modern çeşme'),tr('Işıklı çeşme')]};
// 3B çağ modeli: binanın mimari aşaması (0 Taş … 6 Uzay); TIER dışı yapılarda -1 (eski model)
function eraStage(i){const k=S.b[i];return TIER[k]&&S.rs?bStage(i):-1;}
// 2B çağ görünümü: 3B kitin karşılığı. 7 mimari aşama (0 Taş … 6 Uzay) + tesis tabelası; yalnız gerektiğinde çizilip önbelleğe alınır.
const ESIGN={ambar:'📦',ocak:'⛏️',atolye:'🔨',isleme:'🔥',pazar:'⚖️',arastirma:'🎓',barinak:'🐄',ahir:'🐄',okul:'📚',saglik:'⚕️',kulube:'⚔️',degirmen:'🌾',ekmek:'🍞',oduncu:'🪓',kahve:'☕',asevi:'🍲',lokanta:'🍽️',mandira:'🥛',kuyu:'💧',cesme:'⛲'};
function eraSprite(k,st,L){const key='era:'+k+':'+st+':'+Math.min(5,L||1);if(sprites[key])return sprites[key];
 const c=mk(170*SPR,150*SPR),old=g;g=c.getContext('2d');g.scale(SPR,SPR);g.translate(85,115);const sc=1+.05*(Math.min(5,L||1)-1);g.scale(sc,sc);
 const w=k==='kuyu'||k==='cesme'?56:100,h=[30,40,44,48,52,58,50][st],x0=-w/2,y0=24-h;
 oval(6,28,w*.62,13,'#0004');
 if(st>=1)rect(-w/2-12,22,w+24,8,['','#a89a7c','#b0a890','#b8b2a2','#8f8a84','#c4c6c8','#dfe6ea'][st],3);
 if(st===0){for(const px of[x0,x0+w])line(px,24,px,y0-6,3,'#5d4127');rect(x0,y0+10,w,h-10,'#8f7350',2);poly([[x0-10,y0+12],[0,y0-26],[x0+w+10,y0+12]],'#c9a85a');for(let i=0;i<6;i++)line(x0-6+i*(w+12)/5,y0+10,0,y0-24,1,'#a8873f');rect(-9,y0+h-20,18,20,'#2a1c12',3);}
 else if(st===1){rect(x0,y0,w,h,lin(x0,0,x0+w,0,'#d6b088','#b48a62'),2);rect(x0-4,y0-6,w+8,7,'#8a6b4a',2);for(let i=0;i<6;i++)oval(x0+6+i*(w-12)/5,y0-1,2.5,2.5,'#6b4626');rect(-9,y0+h-24,18,24,'#3a2a1a',2);for(const s_ of[-1,1])rect(s_*w*.3-6,y0+12,12,9,'#2a1c12',1);}
 else if(st===2){rect(x0,y0+h*.45,w,h*.55,'#8f8a7e',2);for(let r=0;r<2;r++)for(let i=0;i<6;i++)rect(x0+2+i*w/6+(r%2)*6,y0+h*.48+r*10,w/6-4,8,'#a39e92',1);rect(x0+2,y0,w-4,h*.45,'#b08a5a');poly([[x0-8,y0+2],[0,y0-30],[x0+w+8,y0+2]],'#6b5236');rect(-9,y0+h-22,18,22,'#3a2a1a',2);}
 else if(st===3){house(0,24,w,'#e2dac6','#b5523a','#7d2f22');for(const f of[-.5,-.17,.17,.5])line(f*w,24,f*w,24-w*.42,2,'#5a3a22');line(-w/2,24-w*.21,w/2,24-w*.21,2,'#5a3a22');}
 else if(st===4){rect(x0,y0,w,h,lin(x0,0,x0+w,0,'#b85a42','#8a3f2c'),2);for(let r=0;r<3;r++)for(let i=0;i<8;i++)line(x0+i*w/8,y0+8+r*14,x0+i*w/8+w/8-3,y0+8+r*14,1,'#0002');for(let i=0;i<4;i++)poly([[x0+i*w/4,y0],[x0+i*w/4+w/4,y0],[x0+i*w/4+w/4,y0-16]],'#5a5e62');rect(x0+w-14,y0-46,10,46,'#7a3a2a');rect(x0+w-16,y0-48,14,5,'#3a3a3e');oval(x0+w-6,y0-58,8,6,'#cfcfcf99');oval(x0+w+2,y0-68,10,7,'#dcdcdc77');for(let i=0;i<3;i++)rect(x0+10+i*w*.3,y0+14,w*.16,h*.32,'#3d5a72',6);}
 else if(st===5){rect(x0,y0,w,h,lin(x0,0,x0+w,0,'#eceef0','#c9ced2'),2);rect(x0-2,y0-5,w+4,6,'#9aa0a6');rect(x0+5,y0+10,w-10,10,'#5d8fae',2);rect(x0+5,y0+26,w-10,9,'#5d8fae',2);rect(x0+w*.2,y0-14,18,9,'#b8bec4',2);rect(-12,y0+h-20,24,20,'#7fb0cc',2);rect(-20,y0+h-24,40,4,'#6d7378');}
 else{rect(x0,y0+14,w,h-14,'#f4f7fa',8);oval(0,y0+16,w*.42,24,'#e8eef2');oval(-w*.12,y0+6,w*.14,8,'#ffffff');rect(x0+6,y0+h*.55,w-12,4,'#7fd3ff',2);rect(-10,y0+h-18,20,18,'#3a6d8a',8);poly([[x0+w-6,y0+18],[x0+w+16,y0+6],[x0+w+16,y0+12],[x0+w-6,y0+24]],'#223a63');}
 const sg=ESIGN[k];if(sg){rect(w/2-6,-4,24,22,'#fff6dc',5);g.font='15px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(sg,w/2+6,7);g.textBaseline='alphabetic';}
 g=old;sprites[key]=c;return c;}

const MILE={1:'ates',2:'tarim0',3:'yazi',4:'demirx',5:'kale5',6:tr('matbaa'),7:'buhar',8:'bilgisayar',9:'roket'};
B.atolye={n:tr('Atölye ve üretim merkezi'),d:tr('Dokuma, deri, marangozluk, demircilik, seramik, alet, silah ve zırh tek yerde: tarif seç, üret'),o:30,a:20,w:2,t:10};
B.isleme={n:tr('Ham madde ve işleme tesisi'),d:tr('Cevher işleme, metal eritme, külçe, tahta, taş, tuğla, cam ve çelik üretimi'),o:25,a:20,w:2,t:15};
B.arastirma={n:tr('Araştırma ve eğitim merkezi'),d:tr('Teknoloji ağacı burada yönetilir: günde +2 araştırma puanı (seviyeyle artar)'),o:30,a:30,w:1,t:10};
ROLES.atolye=[tr('Zanaatkâr'),tr('tezgâhta çalışıyor'),'#9a6a3a'];ROLES.isleme=[tr('Ustabaşı'),tr('ocakta metal eritiyor'),'#8a4a2a'];ROLES.arastirma=[tr('Bilgin'),tr('kitap okuyor'),'#3f5e8c'];Object.assign(AGE_OF,{atolye:2,isleme:3,arastirma:3});
// --- yardımcılar ---
const ttBase=()=>!S?0:S.mode==='cag'?0:S.mode==='kabile'?2:5; // bu biçim bu çağdan önceki buluşları atalarından devralır
const ttInh=id=>!!(S&&S.rs&&(S.rs.inh||[]).includes(id));
const sr=x=>Math.floor(x)+(Math.random()<x-Math.floor(x)?1:0);
const bk=i=>S.p&&S.p[i]?Math.round(S.p[i][0])+','+Math.round(S.p[i][1]):'i'+i;
const stageNow=()=>STG[Math.min(10,profAge())-1];
const paL=L=>cag()?Math.min(10,L):(kab()?[3,4,5,6,8]:[6,7,7,8,8])[Math.min(5,L)-1],stBase=()=>STG[paL(1)-1];
const bStage=i=>Math.min(stageNow(),(S.bt||{})[bk(i)]??stBase());
const modMul=i=>1+.12*(bStage(i)-stBase());
const tierName=i=>{const k=S.b[i],T=TIER[k];return T?T[bStage(i)]:'';};
const gGet=r=>r==='wood'?S.wood:r==='food'?S.food:RES[r]?S[r]||0:(S.mal||{})[r]||0;
function gAdd(r,n){if(r==='wood')S.wood+=n;else if(r==='food')S.food+=n;else if(RES[r])S[r]=(S[r]||0)+n;else{S.mal[r]=(S.mal[r]||0)+n;}}
const gName=r=>MALS[r]?MALS[r][1]+' '+MALS[r][0]:RES[r]||r;
const malCap=()=>Math.round(60+50*(sumF('ambar')+sumF('atolye')+sumF('isleme'))+ttE('cap')/3);
let ttCache=null,ttCacheK='';
function ttSum(){const k=(S.rs.done.length)+'|'+(S.rs.inh||[]).length+'|'+S.mode;if(ttCache&&ttCacheK===k)return ttCache;const o={};for(const id of S.rs.done){const t=TT[id];if(!t||ttInh(id)||t.age<=ttBase())continue;for(const e in t.eff)o[e]=(o[e]||0)+t.eff[e];}ttCache=o;ttCacheK=k;return o;}
function ttE(e){if(!S||!S.rs)return 0;let v=ttSum()[e]||0;const m=S.mal||{};
 if(e==='prod'){if(m.alet>0)v+=.06;if(m.makine>0)v+=.08;}
 if(e==='pow'&&m.silah>0&&m.silah>=Math.max(1,S.guards/2))v+=.1;
 if(e==='rs'&&m.elektronik>0)v+=2;
 if(e==='build'&&S.cons&&S.cons.length&&(m.kereste||0)+(m.tasblok||0)+(m.tugla||0)+(m.cam||0)+(m.celik||0)>=3)v+=.15;
 return TTMAX[e]?Math.min(TTMAX[e],v):v;}
const ttK=k=>1+ttE('prod')+(k==='odun'?ttE('wood'):k==='bugday'||k==='un'||k==='sebze'||k==='meyve'?ttE('farm'):k==='sut'||k==='yumurta'||k==='bal'?ttE('anim'):k==='balik'?ttE('fish'):0);
const ttMine=(n,i)=>sr(n*(1+ttE('mine'))*modMul(i));
const ttCap=()=>Math.round(ttE('cap')+S.b.reduce((n,k,i)=>n+(k==='ambar'?40*(bStage(i)-stBase()):0),0));
function ttDesc(id){const t=TT[id],e=Object.entries(t.eff).map(([k,v])=>{const N=TTN[k];return N[1]?(k==='rot'?tr('bozulma −%{0}',Math.round(v*100)):N[0]+' +%'+Math.round(v*100)):N[0]+' +'+v;}).join(', ');
 const u=Object.keys(RCP).filter(r=>RCP[r][5]===id).map(r=>tr('tarif: ')+RCP[r][1]),c=Object.keys(CROPS2).filter(r=>CROPS2[r][2]===id).map(r=>tr('ürün: {0}',CROPS2[r][0]));
 return[e,...u,...c].join(' · ');}
const ttAvail=()=>Object.keys(RS).filter(id=>rsVis(id)&&!ttInh(id)&&RS[id][2]<=profAge());
const ttDoneN=()=>S.rs.done.filter(id=>!ttInh(id)&&RS[id]).length;
const ttNeed=()=>Math.min(ttAvail().length,2*level());
const nextPA=()=>cag()?Math.min(10,ageN()+1):(kab()?[3,4,5,6,8]:[6,7,7,8,8])[Math.min(4,level())];
const ttMile=()=>{const a=profAge(),id=MILE[a];return nextPA()>a&&id&&RS[id]&&rsVis(id)&&!ttInh(id)?id:'';};
const ageName=a=>{if(cag())return AGES[a-1][0];for(let L=1;L<=ERAS.length;L++)if(paL(L)>=a)return ERAS[L-1][0];return CSTAGE[a-1];};
const preOK=id=>RS[id][5].every(p=>rsHas(p)||!rsVis(p));
// --- araştırma: kaynak bedeli, sıra, otomatik seçim ---
const TTRES=id=>{const t=TT[id];if(!t||Object.values(MILE).includes(id))return null;return t.cat==='maden'&&t.age>=5?{[t.age>=8?'maden':'tas']:4+2*t.age}:t.cat==='uzay'?{maden:30}:t.cat==='insa'&&t.age>=2?{tas:5+3*t.age}:null;};
/* rsWhy eklentisi: rsWhy içinde birleşti */
/* rsStart eklentisi: rsStart içinde birleşti */
function ttQWhy(id){if(rsHas(id))return'tamam';if(S.rs.cur===id)return tr('sürüyor');if((S.rs.q||[]).includes(id))return tr('sırada');if(!rsVis(id))return'gizli';if(profAge()<RS[id][2])return'🔒 '+ageName(RS[id][2]);
 const m=RS[id][5].filter(p=>rsVis(p)&&!rsHas(p)&&S.rs.cur!==p&&!(S.rs.q||[]).includes(p));if(m.length)return tr('Önce: {0}',m.map(p=>RS[p][0]).join(', '));if((S.rs.q||[]).length>=6)return tr('Sıra dolu (6)');return'';}
function ttQueue(id){const w=ttQWhy(id);if(w){say(w);return;}if(!S.rs.cur&&!rsWhy(id)){rsStart(id);return;}S.rs.q.push(id);S.news=tr('🔬 Sıraya eklendi: {0}.',rsTxt(id));save();render();}
function ttPath(id,d){if(!id||rsHas(id)||(d||0)>8)return null;if(!rsWhy(id))return id;for(const p of RS[id][5])if(rsVis(p)&&!rsHas(p)){const r=ttPath(p,(d||0)+1);if(r)return r;}return null;}
function ttPick(){const m=ttPath(ttMile());if(m)return m;const rich=id=>{const c=TTRES(id);return!c||Object.entries(c).every(([r,v])=>(S[r]||0)>=3*v+40);};const L=Object.keys(RS).filter(id=>rsVis(id)&&!rsWhy(id)&&rich(id)).sort((a,b)=>(RS[a][3]+RS[a][4])-(RS[b][3]+RS[b][4]));return L[0]||null;}
function ttNext(msg){if(S.rs.cur)return;S.rs.q=(S.rs.q||[]).filter(id=>!rsHas(id)&&RS[id]);for(const id of S.rs.q){if(!rsWhy(id)){rsStart(id);return;}}
 if(!S.rs.q.length&&S.rs.auto){const id=ttPick();if(id){rsStart(id);if(msg)msg.push(tr('🔬 Danışman yeni araştırmaya başladı: {0}.',rsTxt(id)));}}}
/* rsDay eklentisi: rsDay içinde birleşti */
/* rsPts eklentisi: rsPts içinde birleşti */
/* healRate eklentisi: healRate içinde birleşti */
/* vprice eklentisi: vprice içinde birleşti */
// --- çağ şartları: araştırılmış teknoloji ve çağın çığır açan buluşu ---
/* hallGoals eklentisi: hallGoals içinde birleşti */
/* eraAdvance eklentisi: eraAdvance içinde birleşti */
function histAdd(t,big){S.chron??=[];S.chron.push({d:S.day,a:level(),t,b:big?1:0});if(S.chron.length>200)S.chron.splice(0,S.chron.length-200);}
// --- yeni yapıların kurulma anı: çağın mimarisiyle kurulur ---
/* finishCons eklentisi: finishCons içinde birleşti */
function modCost(i){const s=bStage(i)+1;return{gold:25*s*s,tas:8*s};}
function modWhy(i){if(bStage(i)>=stageNow())return tr('Çağa uygun');for(const[r,v]of Object.entries(modCost(i)))if((S[r]||0)<v)return v+' '+RES[r]+tr(' gerekir');return'';}
function modernize(i){if(!B[S.b[i]])return;const w=modWhy(i);if(w){say(w);return;}for(const[r,v]of Object.entries(modCost(i)))S[r]-=v;S.bt[bk(i)]=bStage(i)+1;S.news=tr('🔧 {0} geliştirildi: {1}. Yeni bölümler açıldı, verim +%12, görünümü yenilendi.',B[S.b[i]].n,tierName(i));sfx('place');save();render();}
// --- günlük: işleme ve atölye üretimi, hayvan ürünleri, yeni ekinler, malların etkisi ve ticaret ---
const recList=b=>Object.keys(RCP).filter(r=>RCP[r][0]===b);
const recOK=r=>!(cag()&&S.don<5&&['kulce','alet','silah'].includes(r))&&/* tunç işi Tunç Çağı'nda */profAge()>=RCP[r][4]&&(!RCP[r][5]||rsHas(RCP[r][5])||ttInh(RCP[r][5]));
const recQ=i=>{S.rec??={};const k=bk(i);let q=S.rec[k];if(!q){q=recList(S.b[i]).filter(recOK).slice(0,1);S.rec[k]=q;}return q.filter(r=>RCP[r]&&recOK(r));};
const elPay=()=>cag()&&S.don>=13&&Object.keys(ZNC).some(k=>{const n=zNext(k);return n&&n.d>=13&&n.d<=donNow();})?Math.max(6,S.don-12):0;/* donanım için bırakılan elektronik */
const ARAM={cip:30,pil:30,yzcip:30,cepm:60,eoto:60,robotg:60,nanom:30,plastik:60,elektronik:120,organy:20,modul:20,yorkris:30,gemip:20,antimad:30,yildizg:20,tohumg:15,yildizc:15,gezegenc:30};/* bu stoktan sonra atölye durur */
const mkPay=r=>r==='otomob'?4:r==='ucakyap'&&Object.keys(ZNC).some(k=>(zNext(k)||{d:99}).d<=donNow())?1:0;/* donanım ve uçak için bırakılan makine parçası */
function recRun(i,msg){const q=recQ(i);if(!q.length)return 0;const a=(S.asg||[]).find(x=>x.j==='b'+i),n=sr(mult(lvOf(i))*(a?workMul(i):.5)*modMul(i)),cap=malCap();let made=0;
 for(let b=0,j=cag()?S.day%q.length:0/* tarifler gün gün dönüşür */;b<n&&j<q.length*3;j++){const r=RCP[q[j%q.length]];if(!Object.entries(r[2]).every(([g,v])=>gGet(g)-(g==='wood'&&cag()&&S.odunA||0)-(g==='makine'?mkPay(q[j%q.length]):g==='elektronik'?elPay():0)>=v))continue;if(Object.keys(r[3]).every(g=>(S.mal[g]||0)>=(cag()&&(r[2].wood||ARAM[g]||S.don<=12)?Math.min(ARAM[g]||60,cap):cap)))continue;/* erken çağlarda ve odun yakan işte 60 mal, ara üründe 30 yeter: girdi başka işe kalsın */for(const[g,v]of Object.entries(r[2]))gAdd(g,-v);for(const[g,v]of Object.entries(r[3])){S.mal[g]=Math.min(cap,(S.mal[g]||0)+v);if(cag())(S.urt??={})[g]=(S.urt[g]||0)+v;}b++;made++;}
 return made;}
const gPrice=g=>Math.max(1,Math.round(MALS[g][2]*Math.max(.5,Math.min(1.3,1.2-((S.gsat||{})[g]||0)/60))*(1+ttE('trade'))*(S.kok==='tuccar'?1.15:1)*(typeof ekoCarp!=='undefined'?ekoCarp():1)));
function gSell(g,n){n=Math.min(n,Math.floor(S.mal[g]||0));if(n<=0)return 0;let got=0;for(let k=0;k<n;k++){got+=gPrice(g);S.gsat[g]=(S.gsat[g]||0)+1;}S.mal[g]-=n;S.gold+=got;S.tinc=(S.tinc||0)+got;return got;}
const BUYR=['wood','tas','maden','bakir','kalay','komur'],bPrice=r=>Math.round(({wood:2,tas:2,maden:4,bakir:4,kalay:5,komur:3}[r])*1.5*(1-ttE('trade')/2));
function gBuy(r){if(!count('pazar')){say(tr('Önce pazar kur'));return;}const c=bPrice(r)*10;if(S.gold<c){say(tr('{0} altın gerekir',c));return;}S.gold-=c;S[r]=(S[r]||0)+10;S.news=tr('⚖️ 10 {0} {1} altına alındı.',RES[r],c);save();render();}
function ttDay(msg){S.mal??={};S.gsat??={};const now=season(),m=S.mal,cap=malCap();
 // hayvanlardan yün ve deri ortak stoğa
 const ko=nx('koyun'),ke=nx('keci'),bu=nx('inek')+nx('manda')+nx('okuz');if(now<2&&ko+ke)m.yun=Math.min(cap,(m.yun||0)+sr(.5*srTop('koyun','yun')+.2*ke));if(ko+ke+bu)m.deri=Math.min(cap,(m.deri||0)+sr(.06*(ko+ke+bu-nx('inek')+srTop('inek','et'))+.2*isN('kasap')));
 // yeni ekinler: tarlada arpa, mısır, patates; bahçede üzüm ve zeytin
 const cm=cropMul(),geo=['ege','akdeniz'].includes(S.reg)?2:1;for(const c in CROPS2){const[nm,,rs,b,ss]=CROPS2[c];if(!ss.includes(now)||!(rsHas(rs)||ttInh(rs)))continue;const f=sumF(b);if(!f)continue;const n=sr(f*(c==='zeytin'?.6*geo:c==='uzum'?.8:1)*cm*ttK('sebze'));if(n>0)addFood(c,n);}
 // tesisler
 let made=0;S.b.forEach((k,i)=>{if(k==='atolye'||k==='isleme')made+=recRun(i,msg);});
 // malların kullanımı
 const use=(g,x)=>{if(m[g]>0)m[g]=Math.max(0,m[g]-sr(x));};use('alet',S.pop/25);use('makine',S.pop/40);use('elektronik',.5);if(S.cons&&S.cons.length)for(const g of['tugla','kereste','tasblok'])if(m[g]>0){use(g,1);break;}
 if(now===3&&m.giysi>0){S.happy+=1;use('giysi',S.pop/20);}for(const g of['mobilya','seramik'])if(m[g]>0){S.happy+=.5;use(g,.33);}
 // teknolojinin günlük katkısı
 const h=ttE('happy');if(h)S.happy+=sr(h);const gg=ttSum().gold||0;if(gg)S.gold+=sr(gg*S.pop/10);
 // ticaret merkezi: otomatik satış
 S.tinc=0;for(const g in S.gsat)S.gsat[g]*=.85;
 if(count('pazar')){let lim=Math.round(20*sumF('pazar'));for(const g of Object.keys(S.gauto||{}))if(S.gauto[g]&&lim>0){const n=Math.min(lim,Math.floor((m[g]||0)-(S.keep??10)));if(n>0){gSell(g,n);lim-=n;}}if(S.tinc>=10&&Math.random()<.5)msg.push(tr('⚖️ Ticaret merkezi mallardan {0} altın kazandı.',S.tinc));}
 if(S.asell&&count('pazar')){const sc=storeCap();if(S.food>sc*.9){const n=Math.floor(S.food-sc*.85),g=Math.round(n*vprice(now)*.8);S.food-=n;S.gold+=g;reconcile();msg.push(tr('📦 Ambar dolmak üzereydi: {0} erzak {1} altına satıldı.',n,g));}}
 S.stY=S.stT||null;S.stT={food:Math.round(S.food),wood:Math.round(S.wood)};}
/* nextDay eklentisi: nextDay içinde birleşti */
// --- ocak: damar tercihi ---
/* ocakType eklentisi: ocakType içinde birleşti */
// --- yönetim ekranları ---
const row=(a,b)=>'<tr><td>'+a+'</td><td style="text-align:right"><b>'+b+'</b></td></tr>',tbl=(t,r)=>'<p><b>'+t+'</b></p><table style="width:100%;font-size:13px;border-collapse:collapse">'+r+'</table>';
function modHtml(i){const k=S.b[i];if(!TIER[k])return'';const s=bStage(i),w=modWhy(i);
 return tr('<p>🏗 Çağ görünümü: <b>{0}</b> <small>({1} · verim ×{2})</small></p>{3}',tierName(i),ageName([1,3,4,5,7,8,9][s]),modMul(i).toFixed(2),s<stageNow()?tr('<button class="choice" data-mod="{0}" {1}><b>🔧 Geliştir: {2}</b> <small>({3}{4}) yıkıp yeniden kurmak gerekmez</small></button>',i,w?'disabled':'',TIER[k][s+1],Object.entries(modCost(i)).map(([a,v])=>v+' '+RES[a]).join(', '),w?' · '+w:''):'');}
function ambarHtml(){const sc=storeCap(),st=S.st||{},row2=(k,n)=>row(n,Math.round(k==='bugday'?S.wheat:k==='un'?S.flour:st[k]||0)+(PERISH[k]?tr(' <small>(−%{0}/gün)</small>',Math.round(PERISH[k]*100*perishMul()*.35*.5)):''));
 const nm={bugday:tr('Buğday'),un:tr('Un'),arpa:tr('Arpa'),misir:tr('Mısır'),patates:tr('Patates'),ekmek:tr('Ekmek'),sebze:tr('Sebze'),meyve:tr('Meyve'),uzum:tr('Üzüm'),zeytin:tr('Zeytin'),balik:tr('Balık'),sut:tr('Süt'),yumurta:tr('Yumurta'),bal:tr('Bal')};
 const cat=(t,L)=>tbl(t,L.map(k=>row2(k,nm[k])).join(''));const dy=S.stY?Math.round(S.food-S.stY.food):0;
 return tr('<p><b>📦 Ürün deposu</b> · erzak <b>{0}/{1}</b> · günlük tüketim <b>{2}</b> · {3} · dün {4}{5}</p>{6}{7}{8}{9}{10}<button class="choice{11}" data-asell="1"><b>🔄 Otomatik stok: {12}</b> <small>ambar %90 dolunca fazlası pazarda satılır</small></button>',Math.round(S.food),sc,S.pop,S.pop?tr('yaklaşık <b>{0} gün</b> yeter',Math.floor(S.food/S.pop)):'',dy>=0?'+':'',dy,cat(tr('🌾 Tahıllar'),['bugday','un','arpa','misir','patates']),cat(tr('🥕 Gıda'),['ekmek','sebze','meyve','uzum','zeytin','balik']),cat(tr('🥛 Hayvansal'),['sut','yumurta','bal']),tbl(tr('⛏ Madenler'),MINE.map(r=>row(RES[r],Math.floor(S[r]||0)+'/'+mineCap(r))).join('')),tbl(tr('🔨 Mallar (her biri en çok {0})',malCap()),Object.keys(MALS).filter(g=>S.mal[g]>0).map(g=>row(gName(g),Math.floor(S.mal[g]))).join('')||row(tr('Henüz yok'),'—')),S.asell?' on':'',S.asell?tr('açık'):tr('kapalı'));}
function ocakHtml(i){const p=slot(i),here={};for(const q of S.res||[])if(OCK[q.t]&&q.a>0&&!q.g&&Math.hypot(q.x-p.x,q.y-p.y)<460)here[q.t]=(here[q.t]||0)+q.a;const cur=ocakType(i),pf=(S.ocp||{})[bk(i)],a=(S.asg||[]).find(x=>x.j==='b'+i);
 const L=OCT.map(t=>{const ok=ocakOK(t),has=here[t]>0,why=!has?tr('bölgede yatak yok'):!ok?(rsGate(OCK[t])?'🔬 '+RS[rsGate(OCK[t])][0]:tr('🔒 sonraki çağ')):'';return'<button class="choice'+(t===cur?' on':'')+'" data-ocp="'+i+':'+t+'" '+(why?'disabled':'')+'><b>'+(t===cur?'⛏ ':'')+RES[t]+'</b> <small>'+(has?Math.round(here[t])+tr(' birim yatak'):'')+(why?' · '+why:'')+'</small></button>';}).join('');
 const eq=S.rs.done.filter(id=>TTCAT[id]==='maden').map(id=>RS[id][0]);
 return tr('<p><b>⛏ Maden işletmesi</b> · çalışan: <b>{0}</b> · ekipman verimi <b>+%{1}</b>{2}</p><p><small>Maden türünü seç (yalnız bu ocağın 460 birim çevresindeki yataklar). Ekipman: {3}</small></p><div class="cols">{4}</div>',a?a.nm||tr('1 işçi'):tr('yok (yarı verim)'),Math.round(100*ttE('mine')),pf?tr(' · tercih: ')+RES[pf]:'',eq.join(', ')||tr('taş aletler'),L);}
function recHtml(i){const k=S.b[i],q=recQ(i),secs={},a=(S.asg||[]).find(x=>x.j==='b'+i);for(const r of recList(k))(secs[RCP[r][1].split(' · ')[0]]??=[]).push(r);
 let h=tr('<p><b>{0}</b> · günde ~{1} parti · işçi: {2} · üretim sırası: <b>{3}</b></p><p><small>Tarife dokun: sıraya ekle ya da çıkar (en çok 4). Girdi yoksa o tarif atlanır.</small></p><div class="cols">',k==='atolye'?tr('🔨 Üretim merkezi'):tr('🔥 İşleme tesisi'),(mult(lvOf(i))*(a?1:.5)*modMul(i)).toFixed(1),a?'var':tr('yok (yarı hız)'),q.map(r=>RCP[r][1]).join(' → ')||tr('boş'));
 for(const s in secs)for(const r of secs[s]){const R=RCP[r],ok=recOK(r),on=q.includes(r),io=Object.entries(R[2]).map(([g,v])=>v+' '+gName(g)).join(' + ')+' → '+Object.entries(R[3]).map(([g,v])=>v+' '+gName(g)).join(', '),lk=!ok?(profAge()<R[4]?'🔒 '+ageName(R[4]):'🔬 '+RS[R[5]][0]):'';
  h+='<button class="choice'+(on?' on':'')+'" data-rcp="'+i+':'+r+'" '+(lk?'disabled':'')+'><b>'+(on?'✅ ':'')+R[1]+'</b><br><small>'+io+(lk?' · '+lk:'')+'</small></button>';}
 return h+'</div>';}
function pazarHtml(){const G=Object.keys(MALS).filter(g=>(S.mal[g]||0)>0||S.gauto[g]);
 return tr('<p><b>⚖️ Ticaret merkezi</b> · erzak fiyatı <b>{0}</b> · vergi <b>{1}</b> altın/gün · kervan anlaşması: {2} · dün mallardan <b>{3}</b> altın</p>{4}<p><small>Otomatik satış {5} adet yedek bırakır. Ham madde satın al (10 adet):</small><br>{6}</p>',vprice(season()).toFixed(2),taxGold(),S.pacts?Object.keys(S.pacts).length:0,S.tinc||0,G.length?tbl(tr('Mallar · fiyat arz-talebe göre değişir'),G.map(g=>tr('<tr><td>{0} <small>{1}</small></td><td>{2} altın</td><td><button data-gsell="{3}">Sat 10</button> <button class="{4}" data-gauto="{5}">Oto {6}</button></td></tr>',gName(g),Math.floor(S.mal[g]||0),gPrice(g),g,S.gauto[g]?'on':'',g,S.gauto[g]?'✓':'✗')).join('')):tr('<p><small>Satılacak mal yok: işleme tesisi ve atölyede üret.</small></p>'),S.keep??10,BUYR.map(r=>'<button data-gbuy="'+r+'">'+RES[r]+' · '+bPrice(r)*10+'</button>').join(' '));}
function barinakHtml(){const A=Object.keys(ANIMALS).map(k=>[k,nx(k)]).filter(x=>x[1]),ke=nx('keci');
 return tr('<p><b>🐄 Hayvancılık tesisi</b> · {0}</p><p><small>Ortak stoğa: süt, yumurta (ahır), yün (koyun/keçi, ilkbahar-yaz {1}/gün), deri, et (kasap). Kışın yem odundan değil samanlıktan karşılanır; barınak kış kaybını önler. Hayvan ürünü verimi +%{2}.</small></p>',A.length?A.map(([k,n])=>n+' '+nameOf(k)).join(', '):tr('hayvan yok: Hayvan sekmesinden al'),(.5*srTop('koyun','yun')+.2*ke).toFixed(1),Math.round(100*(ttE('prod')+ttE('anim'))));}
const ekimSuHtml=()=>{const n=ekimN(),k=ekimKuru();return n?'<p>💧 '+tr('Toprak nemi <b>%{0}</b> · kuyu ve çeşmeler {1}/{2} ekim alanına yetiyor',Math.round(100*(1-k)),Math.min(n,count('kuyu')*3+count('cesme')*2),n)+(k>.02?' · <b style="color:#b02a12">'+tr('hasat %{0} az',Math.round(100*(1-nemMul())))+'</b>':'')+'</p>':'';};
function tarlaHtml(){const now=season(),C=[['bugday',tr('Buğday'),'',[0,1,2]],...Object.keys(CROPS2).map(c=>[c,CROPS2[c][0],CROPS2[c][2],CROPS2[c][4],CROPS2[c][3]])];
 return tr('<p><b>🌾 Tarım işletmesi</b> · {0} tarla, {1} bostan, {2} bahçe · hava çarpanı ×{3} · sulama: {4} · tarım verimi +%{5}</p><p><small>Ürünler: {6}</small><br><small>🟢 bu mevsim üretiliyor · ürünler ürün deposunda ayrı ayrı izlenir</small></p>',count('tarla'),count('bostan'),count('meyve'),cropMul().toFixed(2),rsHas('sulama')?tr('kanallı'):count('kuyu')+count('cesme')?tr('kuyudan'):tr('yok'),Math.round(100*(ttE('prod')+ttE('farm'))),C.map(([k,n,rs,ss,b])=>{const ok=!rs||rsHas(rs)||ttInh(rs);return(ok?(ss.includes(now)?'🟢 ':'⚪ '):'🔒 ')+n+(b==='meyve'?tr(' (bahçe)'):'')+(ok?'':' ('+RS[rs][0]+')');}).join(' · '))+ekimSuHtml();}
function aragHtml(i){const p=rsPts();return tr('<p><b>🎓 Araştırma ve eğitim</b> · günde <b>{0}</b> puan (bu merkez +{1}) · {2} teknoloji · kâtip {3}, bilim insanı {4}</p><button class="choice" data-act="rs"><b>🌳 Teknoloji ağacını aç</b> <small>{5}{6}</small></button><button class="choice" data-act="hist"><b>📖 Medeniyet hikâyesi</b></button>',p+((S.asg||[]).some(a=>a.hs&&/^f:(katip|bilim|teknoloji)$/.test(a.j))?' <small>(🤒 '+tr('{0} bilgin hasta',(S.asg||[]).filter(a=>a.hs&&/^f:(katip|bilim|teknoloji)$/.test(a.j)).length)+')</small>':''),Math.round(2*mult(lvOf(i))*modMul(i)),ttDoneN(),profN('katip'),profN('bilim'),S.rs.cur?'⏳ '+RS[S.rs.cur][0]:tr('araştırma seç'),S.rs.q&&S.rs.q.length?tr(' · sırada {0}',S.rs.q.length):'');}
/* upHtml eklentisi: upHtml içinde birleşti */
/* gainText eklentisi: gainText içinde birleşti */
// --- teknoloji ağacı ve hikâye ekranı ---
let ttCat='tarim',ttView='tree';
function civScore(){return ttDoneN()*8+S.pop*2+S.b.reduce((n,k,i)=>n+lvOf(i),0)*3+Object.keys(MALS).filter(g=>(S.mal||{})[g]>0).length*5+level()*40;}
function histHtml(){S.histNew=0;const H=(S.chron||[]).slice().reverse(),sc=civScore();
 return tr('<div class="row"><b>📖 Medeniyet hikâyesi</b><button data-ttv="tree">🌳 Ağaç</button><button data-act="rsclose">Kapat ✕</button></div><p>Medeniyet seviyesi <b>{0}</b> <small>({1} puan: teknoloji, nüfus, yapılar, mallar, çağ)</small> · {2} · {3} buluş</p>{4}',Math.floor(Math.sqrt(sc)),sc,ERAS[level()-1][0],ttDoneN(),H.length?H.slice(0,60).map(e=>tr('<p style="margin:3px 0{0}"><small>{1}. gün</small> {2}</p>',e.b?';padding:4px;border-left:3px solid #e9b949':'',e.d,e.b?'<b>'+e.t+'</b>':e.t)).join(''):tr('<p><small>Henüz kayıt yok. Buluşlar ve çağ geçişleri burada yazılır.</small></p>'));}
/* devClick eklentisi: devClick içinde birleşti */
/* devNorm eklentisi: devNorm içinde birleşti */
function ttInit(){if(S.ttV||!S.rs)return;{const b=ttBase();S.rs.inh=Object.keys(TT).filter(id=>TT[id].age<=b);for(const id of S.rs.inh)if(!S.rs.done.includes(id))S.rs.done.push(id);S.ttV=1;
  if(!S.chron.length)histAdd('🏕 '+(S.koy||tr('Köy'))+tr(' kuruldu. ')+(b?tr('Atalardan kalan bilgi: {0} buluş.',S.rs.inh.length):tr('Her şey bir ateşin başında başladı.')),1);}}
