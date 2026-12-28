// ORIGEN — servis katmanı (index.html ve r3d.js'ten sonra yüklenir).
// Günlük ödül ve giriş serisi, elmas (premium para) ve hızlandırma, ödüllü reklam / reklamsız paket / satın alma
// bağdaştırıcıları, sezon etkinlikleri, bildirim, lonca ve çok oyunculu arayüzü, gizlilik ve veri silme,
// TR/EN dil desteği, genişletilmiş öğretici, çağ ve başarım kutlaması, birlik güçlü/zayıf tablosu, zayıf cihaz ayarı.
// Bu dosya oyun kaydını (S) bozmaz: yeni alanlar oyuncu profilinde (localStorage 'muhtarProfil') durur.
(function(){
'use strict';
if(typeof S==='undefined'&&typeof boot!=='function')return;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const P=Object.assign({v:1,gems:0,streak:0,last:'',best:0,noAds:false,lang:'tr',guild:null,adsToday:0,adDay:'',evSeen:''},LS.get('muhtarProfil',{}));
const saveP=()=>LS.set('muhtarProfil',P);
const today=(d)=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const dayDiff=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
const cap=()=>window.Capacitor&&window.Capacitor.Plugins||null; // Android/iOS paketinde (Capacitor) eklentiler buradan gelir
const inGame=()=>S&&S.diff!==null&&!S.over&&!menuStep&&!battle&&S.dec===null;

// ================= DİL (TR / EN) =================
// Yeni arayüz metinleri ve alt çubuk iki dilde. Oyunun eski metinleri (yaklaşık 4000 satır) henüz yalnız Türkçe:
// çeviri için metinler L() ile bu tabloya taşınacak.
const I18N={
 tr:{kur:tr('Kur'),koy:tr('Köy'),savas:tr('Savaş'),diger:tr('Diğer'),hayvan:tr('Hayvan'),arac:tr('Araç'),yol:tr('Yol'),tasi:tr('Taşı'),odul:tr('Ödül'),dil:tr('Dil'),gizlilik:tr('Gizlilik'),lonca:tr('Lonca'),magaza:tr('Mağaza'),
  daily:tr('Günlük ödül'),streak:tr('Giriş serisi'),day:tr('Gün'),claim:tr('Al'),claim2:tr('📺 İzle, 2 kat al'),claimed:tr('Bugünkü ödül alındı. Yarın yine gel!'),gems:tr('Elmas'),
  gemNote:tr('Elmas yalnız beklemeyi kısaltır; oyunun her şeyi ücretsiz kazanılır. Elmas günlük ödülden, başarımlardan ve çağ atlamaktan gelir.'),
  eraUp:tr('Yeni çağ!'),ach:tr('Başarım!'),close:tr('Kapat'),unitT:tr('Birliklerin güçlü ve zayıf yanları'),strong:tr('Güçlü'),weak:tr('Zayıf'),hp:tr('Can'),dmg:tr('Hasar'),rng:tr('Menzil'),spd:tr('Hız'),
  event:tr('Etkinlik'),noAd:tr('Reklamlar yalnız mağaza sürümünde (Android/iOS) var.'),noStore:tr('Satın alma yalnız mağaza sürümünde (Android/iOS) çalışır.'),
  privT:tr('Gizlilik ve verilerin'),privP:tr('Gizlilik politikası'),delLocal:tr('Bu cihazdaki bütün verileri sil'),delCloud:tr('Bulut kayıtlarımı sil'),sure:tr('Emin misin? Tekrar dokun'),
  guildT:tr('Lonca (yakında)'),guildD:tr('Loncalar ve çok oyunculu mod sunucu gerektirir. Oyun buna hazır bir arayüzle yazıldı; sunucu bağlanınca bu ekran açılacak.'),
  rushG:'💎'},
 en:{kur:tr('Build'),koy:tr('Village'),savas:tr('Army'),diger:tr('More'),hayvan:tr('Animals'),arac:tr('Vehicles'),yol:tr('Roads'),tasi:tr('Move'),odul:tr('Reward'),dil:tr('Language'),gizlilik:tr('Privacy'),lonca:tr('Guild'),magaza:tr('Shop'),
  daily:tr('Daily reward'),streak:tr('Login streak'),day:tr('Day'),claim:tr('Claim'),claim2:tr('📺 Watch for 2×'),claimed:tr('Today\'s reward is claimed. Come back tomorrow!'),gems:tr('Gems'),
  gemNote:tr('Gems only shorten waiting; everything in the game can be earned for free. Gems come from daily rewards, achievements and new eras.'),
  eraUp:tr('New era!'),ach:tr('Achievement!'),close:tr('Close'),unitT:tr('Unit strengths and weaknesses'),strong:tr('Strong vs'),weak:tr('Weak vs'),hp:'HP',dmg:tr('Damage'),rng:tr('Range'),spd:tr('Speed'),
  event:tr('Event'),noAd:tr('Ads are only in the store version (Android/iOS).'),noStore:tr('Purchases only work in the store version (Android/iOS).'),
  privT:tr('Privacy and your data'),privP:tr('Privacy policy'),delLocal:tr('Delete all data on this device'),delCloud:tr('Delete my cloud saves'),sure:tr('Sure? Tap again'),
  guildT:tr('Guild (coming soon)'),guildD:tr('Guilds and multiplayer need a server. The game has an interface ready for it; this screen opens when a server is connected.'),
  rushG:'💎'}};
const L=k=>(I18N[P.lang]||I18N.tr)[k]||I18N.tr[k]||k;
window.MuhtarLang={get:()=>P.lang,set:l=>{if(!I18N[l]||l===P.lang)return;P.lang=l;saveP();try{if(S&&S.diff!==null&&!battle&&!menuStep){saveFlush();sessionStorage.setItem('muhtarLangResume','1');}}catch(e){}location.reload();}};

// Oyunun kendi metinleri index.html'de L(şablon,...) ile üretilir (lang/en.js: Türkçe şablon → İngilizce şablon). Ekran taranmaz.
document.documentElement.lang=P.lang;
function labelTabs(){const TL=[['[data-tab="kur"]','kur'],['[data-tab="koy"]','koy'],['[data-tab="savas"]','savas'],['#morebtn','diger'],['[data-tab="hayvan"]','hayvan'],['[data-tab="arac"]','arac'],['[data-tab="yol"]','yol'],['#editbtn','tasi']];
 for(const[q,k]of TL){const b=document.querySelector(q);if(!b)continue;const t=b.lastChild;if(t&&t.nodeType===3&&t.textContent!==L(k))t.textContent=L(k);}
 const hb=$('hallbtn');if(hb&&P.lang==='en'){const t=hb.lastChild;if(t&&t.nodeType===3)t.textContent=t.textContent.replace('Muhtarlık','Town hall').replace('Otağ','Tent').replace('Şef ateşi','Chief fire');}}

// ================= ORTAK PENCERE ve KUTLAMA =================
const css=document.createElement('style');css.textContent=`
#sysm{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:#0007;z-index:60}
#sysm.on{display:flex}#sysm .sb{background:#fff8e6;border:3px solid #b07a2a;border-radius:16px;padding:14px 16px;width:min(560px,92%);max-height:88%;overflow:auto;font-size:15px;line-height:1.4;color:#3a2a14}
#sysm h3{margin:0 0 8px;font-size:20px}#sysm button{font-size:15px;min-height:44px;padding:8px 14px;margin:4px 4px 0 0}
.dtrack{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin:8px 0}.dtrack div{background:#f1dfae;border-radius:9px;padding:6px 2px;text-align:center;font-size:13px;font-weight:700}
.dtrack div.got{background:#bfe39a}.dtrack div.now{outline:3px solid #e8a93a;background:#ffe9b0}.dtrack b{display:block;font-size:20px}
#celeb{position:absolute;inset:0;display:none;align-items:center;justify-content:center;z-index:70;pointer-events:auto;overflow:hidden}
#celeb.on{display:flex}#celeb .ray{position:absolute;width:160vmax;height:160vmax;background:repeating-conic-gradient(#ffd23f33 0 10deg,#0000 10deg 20deg);animation:cspin 6s linear infinite}
#celeb .cb{position:relative;background:#fff8e6;border:4px solid #e8a93a;border-radius:20px;padding:18px 26px;text-align:center;animation:cpop .6s cubic-bezier(.2,1.6,.4,1);box-shadow:0 10px 40px #0008}
#celeb .cb .ce{font-size:64px;line-height:1}#celeb .cb h2{margin:6px 0 2px;font-size:26px;color:#7a3a00}#celeb .cb p{margin:4px 0;font-size:16px}
#celeb i{position:absolute;top:-20px;width:10px;height:16px;border-radius:2px;animation:cfall 2.6s linear forwards}
#celeb.mini{align-items:flex-end;pointer-events:none}#celeb.mini .ray{display:none}#celeb.mini .cb{display:flex;align-items:center;gap:8px;max-width:min(62vw,460px);margin-bottom:calc(8px + env(safe-area-inset-bottom));padding:4px 14px;border-width:2px;border-radius:14px;box-shadow:0 2px 8px #0006;animation-duration:.3s}#celeb.mini .cb .ce{font-size:20px}#celeb.mini .cb h2{font-size:13px;margin:0;white-space:nowrap}#celeb.mini .cb p{font-size:13px;margin:0}@media(orientation:portrait){#celeb.mini .cb{margin-bottom:calc(76px + env(safe-area-inset-bottom));max-width:92vw}}/* küçük bildirim altta ince şerit: ekranın ortasını kapatmaz */
@keyframes cspin{to{transform:rotate(360deg)}}@keyframes cpop{from{transform:scale(.2);opacity:0}to{transform:scale(1);opacity:1}}@keyframes cfall{to{transform:translateY(110vh) rotate(720deg)}}
#gemc{position:absolute;bottom:calc(108px + var(--sb));right:calc(6px + var(--sr));background:#e9f4ff;border:2px solid #5d8fae;border-radius:12px;padding:3px 9px;font-weight:800;font-size:13px;z-index:20;min-height:44px;min-width:44px}
#evb{position:absolute;left:50%;transform:translateX(-50%);top:calc(84px + var(--st));background:#2f5a8a;color:#fff;border-radius:12px;padding:3px 10px;font-size:13px;font-weight:700;z-index:19;display:none;max-width:70%;text-align:center;cursor:pointer;animation:evIn .4s ease-out}@keyframes evIn{from{opacity:0;transform:translate(-50%,-10px)}to{opacity:1;transform:translateX(-50%)}}
.utab{width:100%;border-collapse:collapse;font-size:13px;margin:6px 0}.utab td,.utab th{padding:4px 5px;border-bottom:1px solid #0001;text-align:left}.utab .bar{display:inline-block;height:7px;border-radius:4px;background:#c9772a;vertical-align:middle}
#app.titlemode #gemc,#app.picking #gemc,#app.titlemode #evb,#app.picking #evb{display:none!important}`;
document.head.appendChild(css);
const app=$('app');
const mk=(id,tag)=>{let e=$(id);if(!e){e=document.createElement(tag||'div');e.id=id;app.appendChild(e);}return e;};
const M=mk('sysm'),C=mk('celeb'),GEM=mk('gemc','button'),EVB=mk('evb');
GEM.dataset.sys='daily';
function modal(h){M.innerHTML='<div class="sb">'+h+'</div>';M.classList.add('on');modalUp=true;}
function closeM(){M.classList.remove('on');M.innerHTML='';modalUp=false;render();}
let celT=0;
function celebrate(emo,title,lines,mini){clearTimeout(celT);let conf='';if(!mini)for(let i=0;i<34;i++)conf+='<i style="left:'+(Math.random()*100).toFixed(1)+'%;background:'+['#ffd23f','#e8452f','#3fa34d','#2f6b9a','#e84aa8'][i%5]+';animation-delay:'+(Math.random()*.9).toFixed(2)+'s"></i>';
 C.className='on'+(mini?' mini':'');C.innerHTML='<div class="ray"></div>'+conf+'<div class="cb"><div class="ce">'+emo+'</div><h2>'+title+'</h2>'+(lines||[]).map(l=>'<p>'+l+'</p>').join('')+(mini?'':'<button data-sys="celx">'+L('close')+'</button>')+'</div>';
 if(mini){/* anlatı kutusu açıksa şerit onun üstüne oturur */const n=document.getElementById('news'),q=n&&n.checkVisibility({opacityProperty:true,visibilityProperty:true})&&n.getBoundingClientRect(),c=C.querySelector('.cb');if(q&&q.height&&q.top>innerHeight*.45)c.style.marginBottom=Math.round(innerHeight-q.top+6)+'px';}
 celT=setTimeout(()=>{C.className='';C.innerHTML='';},mini?2400:6000);}
window.MuhtarCelebrate=celebrate;

// ================= ELMAS (premium para) =================
// Dengeli tasarım: elmas yalnız bekleme süresini kısaltır (altınla hızlandırma da her zaman var). Ücretsiz kaynaklar:
// günlük ödül (haftada ~9), başarım (+1), çağ atlama (+5), sezon etkinliği. Satın alınabilir paketler yalnız mağaza sürümünde.
function addGems(n,why){P.gems=Math.max(0,(P.gems|0)+n);saveP();}
window.MuhtarGems={get:()=>P.gems|0,add:addGems};
function gemRushCost(goldCost){return Math.max(1,Math.ceil(goldCost/30));}
function rushGem(v,btn){const gb=document.querySelector('[data-rush="'+v+'"]'),m=gb&&gb.textContent.match(/(\d+)\s*(altın|gold)/),gc=m?+m[1]:30,c=gemRushCost(gc);
 if((P.gems|0)<c){say(tr('{0} 💎 gerekiyor · {1}',c,L('gemNote')));return;}const g0=S.gold;S.gold+=1e9;try{rush(v);}finally{const spent=g0+1e9-S.gold;S.gold=g0;if(spent>0){addGems(-c);sfx('place');say('⚡ '+c+' 💎');}}save();render();}
// Hızlandırma düğmesinin yanına: ⚡ elmasla bitir ve (mağaza sürümünde) 📺 reklam izle, kalan süre yarıya (günde en çok ADS.rushMax)
function decorateRush(){for(const b of document.querySelectorAll('button[data-rush]')){if(b.parentNode&&b.parentNode.querySelector('[data-rushg="'+b.dataset.rush+'"]'))continue;const m=b.textContent.match(/(\d+)\s*(altın|gold)/);if(!m)continue;
 const g=document.createElement('button');g.dataset.rushg=b.dataset.rush;g.className=b.className;g.textContent='⚡ '+gemRushCost(+m[1])+' 💎';b.after(g);
 if(ADS.available()&&adLeft('rush')>0){const a=document.createElement('button');a.dataset.rusha=b.dataset.rush;a.className=b.className;a.textContent=tr('📺 İzle: süre yarıya ({0})',adLeft('rush'));g.after(a);}}}
// Reklam yerleri ve günlük sınırları: günlük ödül 2× (1), hızlandırma (3), mağazada +3 💎 (3)
const AD_LIM={rush:3,gem:3};
function adLeft(k){if(P.adCnt?.day!==today())P.adCnt={day:today()};return Math.max(0,AD_LIM[k]-(P.adCnt[k]|0));}
function adUse(k){adLeft(k);P.adCnt[k]=(P.adCnt[k]|0)+1;saveP();}
function rushTarget(v){if(v==='t')return(S.tq||[])[0];if(v==='q')return S.sq;if(v==='r')return S.rq;if(v==='h')return S.hq;const[t,n]=String(v).split(':');return t==='c'?S.cons[+n]:t==='u'?(S.upq||[]).find(u=>u.i===+n):null;}
async function rushAd(v){if(adLeft('rush')<=0)return;if(!(await ADS.rewarded('rush')))return;const o=rushTarget(v);if(!o)return;adUse('rush');
 o.end=gt()+wleft(o)/2;checkWork();save();render();say(tr('📺 Teşekkürler! Kalan süre yarıya indi.'));}
async function gemAd(){if(adLeft('gem')<=0)return;if(!(await ADS.rewarded('gem')))return;adUse('gem');addGems(3);sfx('chime');modal(shopHtml());say('💎 +3');}
// ================= REKLAM ve SATIN ALMA bağdaştırıcıları =================
// Web'de sağlayıcı yok: düğmeler gizlenir, sahte ödül ya da sahte satın alma yapılmaz.
// Mağaza paketinde: @capacitor-community/admob (ödüllü reklam) ve cordova-plugin-purchase (CdvPurchase) bağlanır; kimlikler MAGAZA.md'de.
const YAYIN=window.MUHTAR_YAYIN||null; // store/hazirla.js yazar: {reklam:{android,ios}|null}; yalnız yayın paketinde bulunur
const ADS={// Google'ın herkese açık TEST reklam birimleri (gelir getirmez). Yayından önce AdMob hesabındaki kendi birimlerinle değiştir;
 // uygulama kimlikleri store/android/app/src/main/AndroidManifest.xml ve iOS Info.plist (GADApplicationIdentifier) içinde.
 unitId:{android:'ca-app-pub-3940256099942544/5224354917',ios:'ca-app-pub-3940256099942544/1712485313'},testing:true,dailyMax:5,ready:false,
 // UMP onayı: her açılışta onay bilgisi istenir, gerekirse form gösterilir, yalnız canRequestAds true ise SDK başlatılır (AdMob 8.2+ sırası)
 async consent(force){const c=cap();if(!this.available())return false;try{let ci=await c.AdMob.requestConsentInfo();
  if(force&&ci.isConsentFormAvailable&&c.AdMob.showPrivacyOptionsForm){await c.AdMob.showPrivacyOptionsForm();ci=await c.AdMob.requestConsentInfo();}
  else if(ci.isConsentFormAvailable&&ci.status==='REQUIRED')ci=await c.AdMob.showConsentForm();
  if(ci.canRequestAds&&!this.ready){await c.AdMob.initialize({maxAdContentRating:'General'});this.ready=true;}return !!ci.canRequestAds;}catch(e){return false;}},
 available(){const c=cap();return !!(c&&c.AdMob)&&!noAdsNow()&&!(YAYIN&&!YAYIN.reklam);},
 async rewarded(place){const c=cap();if(!this.available()){say(L('noAd'));return false;}
  if(P.adDay!==today()){P.adDay=today();P.adsToday=0;}if(P.adsToday>=this.dailyMax)return false;
  if(!this.ready&&!(await this.consent()))return false;
  try{const plat=window.Capacitor.getPlatform();await c.AdMob.prepareRewardVideoAd({adId:this.unitId[plat]||this.unitId.android,isTesting:this.testing});const r=await c.AdMob.showRewardVideoAd();P.adsToday++;saveP();return !!r;}catch(e){return false;}}};
// ================= MUHTAR KARTI (aylık abonelik) =================
// Her gün günlük ödüle +10 💎, reklamsız oyun, üretim +%5. Ücretsiz oyuncunun ulaşamayacağı içerik yok; yalnız hız ve rahatlık.
const CARD={id:'muhtar_karti',days:30,gems:10,prod:.05};
const cardActive=()=>(+P.cardUntil||0)>Date.now(),noAdsNow=()=>P.noAds||cardActive();
window.MuhtarCard={active:cardActive,until:()=>P.cardUntil||0};
window.MuhtarProd=()=>cardActive()?1+CARD.prod:1; // js/ekonomi.js boost() çarpanı
const SKU={muhtar_karti:{n:tr('ORIGEN Kartı (aylık)'),d:tr('Her gün +10 💎, reklamsız, üretim +%5'),sub:true},reklamsiz:{n:tr('Reklamsız paket'),d:tr('Reklamlar kapanır; günlük ödülü reklamsız 2 kat alırsın.'),noAds:true},elmas_s:{n:'60 💎',gems:60},elmas_m:{n:'330 💎',gems:330},kurucu:{n:tr('Kurucu paketi'),d:tr('Reklamsız + 150 💎'),gems:150,noAds:true}};
// Akış: ürünler kaydedilir → mağaza fiyatları yükler → satın alınınca 'approved' gelir → ödül verilir → finish() (onaylanmayan alımı Google 3 günde iade eder).
// Aynı alım iki kez ödül vermez (P.paid). Yeniden kurulumda reklamsız ve abonelik hakkı mağazadan geri gelir.
const STORE={on:false,
 _p(id){try{return this.on?window.CdvPurchase.store.get(id):null;}catch(e){return null;}},
 price(id){const p=this._p(id),o=p&&p.getOffer(),f=o&&o.pricingPhases;return f&&f.length?f[f.length-1].price:null;},
 available(){return Object.keys(SKU).some(id=>this.price(id));},
 init(){const C_=window.CdvPurchase;if(this.on||!C_||!window.Capacitor)return;try{const st=C_.store,pf=window.Capacitor.getPlatform()==='ios'?C_.Platform.APPLE_APPSTORE:C_.Platform.GOOGLE_PLAY,T_=C_.ProductType;
  st.register(Object.entries(SKU).map(([id,s])=>({id,platform:pf,type:s.sub?T_.PAID_SUBSCRIPTION:s.noAds?T_.NON_CONSUMABLE:T_.CONSUMABLE})));
  st.when().approved(t=>this.deliver(t)).productUpdated(()=>this.redraw()).receiptUpdated(()=>this.syncOwned());st.error(()=>{});this.on=true;
  st.initialize([pf]).then(()=>{this.syncOwned();this.redraw();},()=>{});}catch(e){this.on=false;}},
 deliver(t){const k=t.purchaseId||t.transactionId;P.paid=P.paid||[];
  if(!t.isAcknowledged&&k&&!P.paid.includes(k)){P.paid=P.paid.concat(k).slice(-60);const n=Math.max(1,t.quantity|0);t.products.forEach(q=>{for(let i=0;i<(SKU[q.id]&&SKU[q.id].noAds?1:n);i++)this.grant(q.id);});say(tr('Satın alma tamam. Teşekkürler!'));}
  t.finish();this.syncOwned();this.redraw();},
 redraw(){if(modalUp&&M.querySelector('[data-shop]'))modal(shopHtml());},
 async buy(id){if(!this.price(id)){say(L('noStore'));return false;}
  try{const e=await window.CdvPurchase.store.order(this._p(id).getOffer());if(e&&e.code!==window.CdvPurchase.ErrorCode.PAYMENT_CANCELLED)say(tr('Satın alma tamamlanamadı. Ücret alınmadıysa tekrar deneyebilirsin.'));return !e;}catch(e){return false;}},
 async restore(){try{const e=await window.CdvPurchase.store.restorePurchases();this.syncOwned();this.redraw();say(e?tr('Mağazaya ulaşılamadı'):tr('Satın almaların yenilendi'));}catch(e){}},
 manage(){try{window.CdvPurchase.store.manageSubscriptions();}catch(e){}},
 // sahiplik: her açılışta mağazadan yenilenir. Abonelik için 7 günlük pay (internetsiz oynarken kaybolmasın)
 syncOwned(){if(!this.on)return;try{const st=window.CdvPurchase.store;if(!P.noAds&&['reklamsiz','kurucu'].some(id=>st.owned(id))){P.noAds=true;saveP();}if(st.owned(CARD.id)){P.cardUntil=Date.now()+7*864e5;saveP();}}catch(e){}},
 grant(id){const s=SKU[id];if(!s)return;if(id===CARD.id)P.cardUntil=Math.max(+P.cardUntil||0,Date.now()+7*864e5);if(s.noAds)P.noAds=true;if(s.gems)addGems(s.gems);saveP();render();}};
if(YAYIN&&YAYIN.reklam){ADS.unitId=YAYIN.reklam;ADS.testing=false;}
window.MuhtarAds=ADS;window.MuhtarStore=STORE;

// ================= GÜNLÜK ÖDÜL ve GİRİŞ SERİSİ =================
const REW=[{gold:30},{food:60},{wood:60,gems:1},{gold:60},{food:100,wood:80},{gold:80,gems:1},{gold:150,gems:4}];
const rtxt=r=>Object.entries(r).map(([k,v])=>({gold:'🪙',food:'🌾',wood:'🪵',gems:'💎'}[k])+v).join(' ');
function streakNext(){const t=today();if(!P.last)return 1;const d=dayDiff(P.last,t);return d===0?P.streak:d===1?P.streak+1:1;}
const canClaim=()=>P.last!==today();
function grant(r,mul){for(const[k,v]of Object.entries(r)){const n=v*mul;if(k==='gems')addGems(n);else if(S&&S.diff!==null){if(k==='food')S.food+=n;else if(k==='wood')S.wood+=n;else if(k==='gold')S.gold+=n;}}}
function evBonus(){const e=activeEvent();return e&&e.gem?{gems:e.gem}:null;}
function dailyHtml(){const s=canClaim()?streakNext():P.streak,ix=(s-1)%7;let h='<h3>🎁 '+L('daily')+'</h3><div>🔥 '+L('streak')+': <b>'+(canClaim()?s:P.streak)+'</b> · 💎 '+(P.gems|0)+'</div><div class="dtrack">';
 REW.forEach((r,i)=>{h+='<div class="'+(i<ix||(!canClaim()&&i===ix)?'got':i===ix?'now':'')+'"><small>'+L('day')+' '+(i+1)+'</small><b>'+(r.gems&&i===6?'💎':r.gold?'🪙':r.food?'🌾':'🪵')+'</b>'+rtxt(r)+'</div>';});h+='</div>';
 const e=activeEvent();if(e)h+='<p>🎉 <b>'+e.n+'</b>: '+e.t+'</p>';
 if(canClaim()){h+='<button class="go" data-sys="claim1">'+L('claim')+' '+rtxt(REW[ix])+'</button>';if(noAdsNow())h+='<button data-sys="claim2">✨ 2× ('+(cardActive()?SKU.muhtar_karti.n:SKU.reklamsiz.n)+')</button>';else if(ADS.available())h+='<button data-sys="claim2">'+L('claim2')+'</button>';}
 else h+='<p>'+L('claimed')+'</p>';
 h+='<p><small>'+L('gemNote')+'</small></p><button data-sys="x">'+L('close')+'</button> <button data-sys="shop">🛒 '+L('magaza')+'</button>';return h;}
async function claim(dbl){if(!canClaim())return;let mul=1;if(dbl){mul=noAdsNow()?2:(await ADS.rewarded('daily'))?2:1;}
 const s=streakNext(),r=REW[(s-1)%7];grant(r,mul);const eb=evBonus();if(eb)grant(eb,1);const cb=cardActive()?{gems:CARD.gems}:null;if(cb)grant(cb,1);P.streak=s;P.best=Math.max(P.best|0,s);P.last=today();saveP();if(S&&S.diff!==null)save();
 closeM();celebrate('🎁',L('daily')+' · '+L('day')+' '+((s-1)%7+1),[rtxt(r)+(mul>1?' ×2':'')+(eb?' + '+rtxt(eb):'')+(cb?' + 🎫'+rtxt(cb):''),'🔥 '+L('streak')+': '+s],true);sfx('chime');}
let dailyShown=false;
function dailyTick(){if(navigator.webdriver||dailyShown||!canClaim()||!inGame()||modalUp||(typeof S.guide==='number'&&S.guide<GUIDE.length))return;dailyShown=true;modal(dailyHtml());}

// ================= SEZON ETKİNLİKLERİ =================
// Takvim tarihine bağlı, sunucusuz. Sunucu gelince EVENTS uzaktan da güncellenebilir (MuhtarEvents.set).
let EVENTS=[
 {id:'kis',n:tr('Kış Şenliği ❄️'),from:'12-15',to:'01-07',t:tr('her gün +3 🪵 ve günlük ödüle +1 💎'),daily:{wood:3},gem:1},
 {id:'nevruz',n:tr('Nevruz 🌱'),from:'03-18',to:'03-28',t:tr('her gün +4 🌾, mutluluk +1'),daily:{food:4,happy:1}},
 {id:'hidirellez',n:tr('Hıdırellez 🌹'),from:'05-03',to:'05-09',t:tr('her gün +2 🪙 ve günlük ödüle +1 💎'),daily:{gold:2},gem:1},
 {id:'hasat',n:tr('Hasat Bayramı 🌾'),from:'09-20',to:'10-05',t:tr('her gün +6 🌾'),daily:{food:6}}];
function activeEvent(d){d=d||new Date();const md=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 return EVENTS.find(e=>e.from<=e.to?md>=e.from&&md<=e.to:md>=e.from||md<=e.to)||null;}
window.MuhtarEvents={active:activeEvent,list:()=>EVENTS,set:a=>{if(Array.isArray(a))EVENTS=a;}};
{const o=nextDay;nextDay=function(){const d0=S&&S.day;const r=o.apply(this,arguments);if(S&&S.day>d0){const e=activeEvent();if(e&&e.daily){for(const[k,v]of Object.entries(e.daily)){if(k==='happy')S.happy=Math.min(100,S.happy+v);else S[k]+=v;}}}return r;};}

// ================= BİLDİRİM =================
// Paket sürümünde @capacitor/local-notifications ile gerçek zamanlanmış bildirim. Web'de sayfa kapalıyken bildirim zamanlanamaz.
const NOTIFY={available(){const c=cap();return !!(c&&c.LocalNotifications);},
 async plan(){const c=cap();if(!this.available())return;try{const p=await c.LocalNotifications.requestPermissions();if(p.display!=='granted')return;
  const t=new Date();t.setDate(t.getDate()+1);t.setHours(10,7,0,0);
  await c.LocalNotifications.cancel({notifications:[{id:1},{id:2}]});const NL=[{id:1,title:MARKA.ad,body:P.lang==='en'?tr('Your daily reward is ready 🎁'):tr('Günlük ödülün hazır 🎁'),schedule:{at:t}}];
  if(S&&S.raid&&S.day&&localStorage.getItem('muhtarOff')!=='0'){const sec=Math.max(60,(S.raid-S.day-1)*345);NL.push({id:2,title:MARKA.ad,body:P.lang==='en'?tr('Raiders are near your village ⚔️'):tr('Baskın yaklaşıyor ⚔️ Köyünü hazırla'),schedule:{at:new Date(Date.now()+sec*1000)}});}
  await c.LocalNotifications.schedule({notifications:NL});}catch(e){}}};
window.MuhtarNotify=NOTIFY;
document.addEventListener('visibilitychange',()=>{if(document.hidden)NOTIFY.plan();});

// ================= ÇOK OYUNCULU ve LONCA arayüzü =================
// Sunucu bağımsız arayüz: oyun yalnız bu yöntemleri çağırır. Bir arka uç (ör. kendi sunucun, Supabase, Firebase)
// MuhtarNet.use({...}) ile takılır. Bağlı değilken hepsi "çevrimdışı" döner; tek kişilik oyun etkilenmez.
const NOT={ok:false,err:'offline'};
const NET={impl:null,use(i){this.impl=i;},online(){return !!this.impl;},
 login:()=>NET.impl?NET.impl.login():Promise.resolve(NOT),
 pushProfile:p=>NET.impl?NET.impl.pushProfile(p):Promise.resolve(NOT),
 guild:{get:id=>NET.impl?NET.impl.guildGet(id):Promise.resolve(NOT),join:id=>NET.impl?NET.impl.guildJoin(id):Promise.resolve(NOT),
  chat:(id,t)=>NET.impl?NET.impl.guildChat(id,t):Promise.resolve(NOT),donate:(id,r)=>NET.impl?NET.impl.guildDonate(id,r):Promise.resolve(NOT)},
 leaderboard:k=>NET.impl?NET.impl.leaderboard(k):Promise.resolve(NOT),
 // Mağaza kuralı: hesap açtıran sürüm, hesabı uygulama içinden silmeyi sunmalı. Sunucu takılınca bu çağrı hesabı ve sunucu verisini siler.
 deleteAccount:()=>NET.impl&&NET.impl.deleteAccount?NET.impl.deleteAccount():Promise.resolve(NOT)};
window.MuhtarNet=NET;

// ================= HESAP / KAYIT bağımsızlığı =================
// Kayıt sağlayıcısı: 'claude' (claude.ai içinde hesapla bulut), 'local' (yalnız bu cihaz). Mağaza sürümünde
// MuhtarSave.use({get,set,del}) ile kendi bulutun (ör. Play Games / iCloud / Supabase) takılır.
const SAVE={impl:null,use(i){this.impl=i;},kind(){return this.impl?'custom':(typeof acct!=='undefined'&&acct.state==='on')?'claude':'local';}};
window.MuhtarSave=SAVE;

// ================= GİZLİLİK ve VERİ SİLME =================
let delArm={};
function privHtml(){const cloud=typeof acct!=='undefined'&&acct.state==='on';
 return'<h3>🔒 '+L('privT')+'</h3><p>'+(window.Capacitor?tr('Oyun kayıtların, ayarların ve elmasların yalnız bu cihazda durur. Arkadaşlarla Oyna bölümünü kullanırsan oyuncu adın, köyün ve mesajların oyun sunucusunda tutulur; hesabını o bölümden silebilirsin. Ayrıntılar gizlilik politikasında.'):P.lang==='en'?tr('The game stores your saves on this device. Inside claude.ai your saves can also be kept in your Claude account (only you can read them). No ads, analytics or tracking run in the web version.'):tr('Oyun kayıtlarını bu cihazda tutar. claude.ai içinde açıldığında kayıtlar Claude hesabında da saklanır (yalnız sen okursun). Web sürümünde reklam, analiz ya da izleme yok.'))+'</p>'+
 (window.Capacitor?'':'<p>'+(P.lang==='en'?tr('Saver: '):tr('Kayıt yeri: '))+'<b>'+SAVE.kind()+'</b></p>')+
 (window.Capacitor?'<button data-sys="privdoc">📄 '+L('privP')+'</button>':'<p><a href="privacy.html" target="_blank" rel="noopener">📄 '+L('privP')+'</a></p>')+
 (ADS.available()?'<button data-sys="adcons">📢 '+(P.lang==='en'?tr('Ad consent settings'):tr('Reklam onayı ayarları'))+'</button>':'')+
 (NET.online()?'<button data-sys="delacc">👤🗑 '+(P.lang==='en'?tr('Delete my account'):tr('Hesabımı sil'))+'</button>':'')+
 '<button data-sys="dell">🗑 '+L('delLocal')+'</button>'+(cloud?'<button data-sys="delc">☁️🗑 '+L('delCloud')+'</button>':'')+
 '<p><small>'+(P.lang==='en'?tr('Age rating estimate: 7+ (mild cartoon fighting). Full policy: PRIVACY in the store listing.'):tr('Yaş derecelendirmesi tahmini: 7+ (hafif çizgi film savaşı). Tam metin mağaza sayfasındaki gizlilik politikasında.'))+'</small></p>'+
 '<button data-sys="x">'+L('close')+'</button>';}
async function delCloud(){try{for(const n of['auto','slot1','slot2','slot3']){const d=acct.db.doc(cloudPath(n));if(d.delete)await d.delete();else if(d.set)await d.set({deleted:true,at:Date.now()});}acct.cloud=null;acct.slots={};say('☁️ OK');}catch(e){say(tr('Bulut kaydı silinemedi'));}}
async function privDoc(){try{const d=new DOMParser().parseFromString(await(await fetch('privacy.html')).text(),'text/html').getElementById(P.lang==='en'?'en':'tr');modal('<div style="text-align:left;max-height:62vh;overflow:auto">'+d.innerHTML+'</div><button data-sys="priv">'+L('close')+'</button>');}catch(e){}}
function delLocal(){try{saveCancel();const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('muhtar'))ks.push(k);}ks.forEach(k=>localStorage.removeItem(k));}catch(e){}location.reload();}

// ================= MAĞAZA ve LONCA ekranları =================
function shopHtml(){const pk=!!window.Capacitor,av=STORE.available(),top='<h3 data-shop>🛒 '+L('magaza')+'</h3><p>💎 '+(P.gems|0)+(P.noAds?' · ✅ '+SKU.reklamsiz.n:'')+(cardActive()?' · 🎫 '+tr('ORIGEN Kartı aktif'):'')+'</p>';
 const urun=Object.entries(SKU).filter(([id,s])=>!pk||STORE.price(id)).map(([id,s])=>{const pr=STORE.price(id),var_=s.sub?cardActive():s.noAds&&!s.gems&&P.noAds;return'<button data-sys="buy:'+id+'" '+(av&&!var_?'':'disabled')+'><b>'+s.n+'</b>'+(s.d?' <small>'+s.d+'</small>':'')+(var_?' ✅':pr?' · <b>'+pr+(s.sub?tr(' / ay'):'')+'</b>':'')+'</button>';}).join('<br>');
 return top+urun+(av?'<p><small>'+tr('ORIGEN Kartı her ay kendiliğinden yenilenir; istediğin zaman mağazanın Abonelikler sayfasından iptal edersin.')+'</small></p><button data-sys="restore">↻ '+tr('Satın almaları geri yükle')+'</button> <button data-sys="submgr">🎫 '+tr('Aboneliği yönet')+'</button>':'<p><small>'+(pk?tr('Mağazada şu an satılan ürün yok ya da internet bağlantısı yok.'):L('noStore'))+'</small></p>')+
 (ADS.available()?'<p><button data-sys="adgem" '+(adLeft('gem')>0?'':'disabled')+'>'+tr('📺 Reklam izle: +3 💎 (bugün {0} hak)',adLeft('gem'))+'</button></p>':'')+'<p><small>'+L('gemNote')+'</small></p><button data-sys="x">'+L('close')+'</button>';}
function guildHtml(){return'<h3>🛡 '+L('guildT')+'</h3><p>'+L('guildD')+'</p><button data-sys="x">'+L('close')+'</button>';}

// ================= DİĞER menüsüne kısayollar =================
const more=$('more');if(more&&!more.querySelector('[data-sys]')){more.insertAdjacentHTML('beforeend','<button data-sys="daily"><i>🎁</i>'+L('odul')+'</button><button data-sys="lang"><i>🌐</i>'+L('dil')+'</button><button data-sys="priv"><i>🔒</i>'+L('gizlilik')+'</button>'+(window.Capacitor&&!NET.online()?'':'<button data-sys="guild"><i>🛡</i>'+L('lonca')+'</button>'));}

document.addEventListener('click',e=>{const b=e.target.closest('[data-sys],[data-rushg],[data-rusha]');if(!b)return;e.stopPropagation();const v=b.dataset.sys;
 if(b.dataset.rushg!==undefined){rushGem(b.dataset.rushg,b);return;}if(b.dataset.rusha!==undefined){rushAd(b.dataset.rusha);return;}if(v==='adgem'){gemAd();return;}
 if(v==='x')closeM();else if(v==='celx'){C.className='';C.innerHTML='';}
 else if(v==='daily')modal(dailyHtml());else if(v==='claim1')claim(false);else if(v==='claim2')claim(true);
 else if(v==='shop')modal(shopHtml());else if(v&&v.startsWith('buy:'))STORE.buy(v.slice(4));else if(v==='restore')STORE.restore();else if(v==='submgr')STORE.manage();
 else if(v==='privdoc')privDoc();
 else if(v==='lang'){MuhtarLang.set(P.lang==='tr'?'en':'tr');}
 else if(v==='priv'){delArm={};modal(privHtml());}else if(v==='guild')modal(guildHtml());
 else if(v==='adcons'){ADS.consent(true);}
 else if(v==='dell'||v==='delc'||v==='delacc'){if(v==='delacc'&&delArm[v]&&Date.now()-delArm[v]<=4000){NET.deleteAccount().then(r=>{say(r&&r.ok?'OK':'—');if(r&&r.ok)delLocal();});return;}if(!delArm[v]||Date.now()-delArm[v]>4000){delArm[v]=Date.now();b.textContent=L('sure');return;}if(v==='dell')delLocal();else delCloud();}
 if(b.closest('#more'))more.classList.remove('on');},true);

// ================= ÖĞRETİCİ (ilk 10 dakika) =================
// Rehber adımları sırayla; rehberden sonra ilk 10 dakikada her ~70 sn'de bir kısa ipucu.
if(typeof GUIDE!=='undefined'&&!GUIDE.some(g=>g.id==='more')){const end=GUIDE.length-1;
 GUIDE.splice(end,0,
  {id:'more',t:tr('Hayvanlar, araçlar, yollar ve yapı taşıma <b>☰ Diğer</b> menüsünde. Bir kez açıp bak.'),el:'#morebtn',ok:()=>more.classList.contains('on')},
  {id:'koy',t:tr('<b>Köy</b> sekmesinde köylülerin işlerini, meslekleri, keşfi ve teknoloji ağacını yönetirsin.'),el:'[data-tab="koy"]',ok:()=>open&&tab==='koy'},
  {id:'mod',t:tr('Bir binaya dokununca paneli açılır: seviyesini yükselt, yeni çağa geçince <b>🔧 Geliştir</b> ile binayı o çağın mimarisine taşı.'),b:tr('Anladım')},
  {id:'gem',t:tr('Her gün <b>🎁 günlük ödül</b> var; seri bozulmazsa büyür. 💎 Elmas yalnız beklemeyi kısaltır, oyunu bitirmek için gerekmez.'),el:'#gemc',b:tr('Tamam')});}
const TIPS=[tr('💡 Erzak çubuğu kızarırsa tarla ve bostan kur; kışın hasat yoktur, ambarda stok tut.'),tr('💡 Yolları sen çizersin: yollar taşımayı ve köylülerin yürüyüşünü hızlandırır.'),tr('💡 Baskın gününü üst satırda görürsün; öncesinde asker eğit, kule ve çit kur.'),
 tr('💡 Mutluluk %50 altına düşerse vergi azalır, köylüler göç edebilir: çeşme, kahvehane, şenlik iyi gelir.'),tr('💡 Sis içindeki yerleri kâşif açar: Köy › Keşif kartından tek dokunuşla gönder.'),tr('💡 Uzun basıp sürükleyerek birden çok asker seçebilirsin.'),tr('💡 Teknoloji ağacında danışman açıkken araştırma kendiliğinden sıraya girer.'),tr('💡 Çağ atlamak için Muhtarlık panelindeki hedefleri tamamla.')];
let playT=0,lastT=performance.now();
function tipTick(){const n=performance.now(),dt=Math.min(2,(n-lastT)/1000);lastT=n;if(!inGame()||document.hidden||typeof S.guide!=='number'||S.guide<GUIDE.length)return;
 S.tipN??=0;playT+=dt;if(S.tipN>=TIPS.length||S.day>12)return;if(playT>70){playT=0;say(TIPS[S.tipN++]);}}

// ================= KUTLAMALAR =================
{const o=eraFx;eraFx=function(){o.apply(this,arguments);if(!S||S.diff===null)return;const a=level(),e=ERAS[a-1]||['?',''];const g=50*a;S.gold+=g;addGems(5);
 const nm=typeof AGES!=='undefined'&&typeof ageN==='function'&&S.mode==='cag'?AGES[ageN()-1][0]:e[0];celebrate('🏛',L('eraUp'),['<b>'+nm+'</b>','🪙 +'+g+' · 💎 +5',P.lang==='en'?tr('Upgrade buildings with 🔧 to get the new architecture'):tr('🔧 Geliştir ile binalar yeni çağın mimarisine geçer')]);};}
{const o=checkAch;checkAch=function(){const got=o.apply(this,arguments);if(got&&got.length){addGems(got.length);celebrate('🏆',L('ach'),[got.map(g=>g.replace('🏆 Başarım: ','')).join(' · ')+' · 💎 +'+got.length],true);}return got;};}

// ================= BİRLİKLERİN GÜÇLÜ / ZAYIF YANLARI =================
const CLN={p:{tr:tr('🗡️ Piyade'),en:tr('🗡️ Infantry')},s:{tr:tr('🐎 Süvari'),en:tr('🐎 Cavalry')},o:{tr:tr('🏹 Okçu'),en:tr('🏹 Archer')},i:{tr:tr('🪓 Haydut'),en:tr('🪓 Raider')}};
const cln=c=>(CLN[c]||{})[P.lang]||(CLN[c]||{}).tr||'';
function unitTable(){if(typeof TRAIN==='undefined'||typeof STATS==='undefined')return'';const ks=Object.keys(TRAIN),mx=[0,0,0,0];for(const k of ks){const s=STATS[k];if(s)for(let j=0;j<4;j++)mx[j]=Math.max(mx[j],s[j]);}
 const bar=(v,m)=>'<span class="bar" style="width:'+Math.round(36*v/(m||1))+'px"></span>';
 let h='<p><b>📋 '+L('unitT')+'</b></p><table class="utab"><tr><th></th><th>'+L('hp')+'</th><th>'+L('dmg')+'</th><th>'+L('rng')+'</th><th>'+L('spd')+'</th><th>'+L('strong')+'</th><th>'+L('weak')+'</th></tr>';
 for(const k of ks){const s=STATS[k];if(!s)continue;const me=CLS(k),str=[],wk=[];for(const c of['p','s','o','i']){if(c===me)continue;const rep={p:tr('korucu'),s:'atli',o:tr('avci'),i:tr('haydut')}[c];if(CTR(k,rep)>1)str.push(cln(c)+' ×'+CTR(k,rep));if(CTR(rep,k)>1)wk.push(cln(c));}
  h+='<tr><td><b>'+TICO[k]+' '+X[k][0]+'</b></td><td>'+bar(s[0],mx[0])+'</td><td>'+bar(s[1],mx[1])+'</td><td>'+bar(s[2],mx[2])+'</td><td>'+bar(s[3],mx[3])+'</td><td>'+(str.join(', ')||'—')+'</td><td>'+(wk.join(', ')||'—')+'</td></tr>';}
 return h+'</table>';}
{const o=trainHtml;trainHtml=function(){return o.apply(this,arguments)+unitTable();};}

// ================= ZAYIF CİHAZ =================
// İlk açılışta düşük bellekli / az çekirdekli dokunmatik cihazda düşük grafik (DPR ≤ 1,5) seçilir; menüden değiştirilebilir.
try{if(localStorage.getItem('muhtarGfx')===null&&typeof touchDev!=='undefined'&&touchDev&&!IOS&&((navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4)){gfxLow=true;localStorage.setItem('muhtarGfx','1');fit();}}catch(e){}

// ================= EKRAN YERLEŞİMİ: bildirimler ve sayaçlar üst üste binmesin =================
// Sabit piksel yerine her çizimde öğeler birbirine göre yerleşir. offsetTop/offsetLeft kullanılır: döndürülmüş ekranda (#app.rot) da doğru.
function vis(e){return e&&e.offsetParent!==null&&getComputedStyle(e).display!=='none'&&e.offsetWidth>1;}
function hudLayout(){const A=$('app');if(!A||!S||S.diff===null)return;const H=A.clientHeight,W=A.clientWidth,G=6;
 const top=$('top'),day=$('day'),warn=$('warn'),q=$('quest'),z=$('zoom'),tabs=$('tabs'),pan=$('panel'),news=$('news'),spd=$('spd'),nxt=$('next'),hint=$('hint');
 const bot=e=>e.offsetTop+e.offsetHeight;
 // 1) üst satırlar: üst çubuk → gün satırı → uyarılar; görev kartı sağ üstte, dar ekranda gün satırının altında
 let qBelow=false;
 if(vis(top)&&vis(day)){day.style.top=(bot(top)+4)+'px';day.style.whiteSpace='normal';
  if(vis(q)){qBelow=q.offsetLeft<top.offsetLeft+top.offsetWidth+G;
   if(qBelow){day.style.maxWidth=(W-day.offsetLeft-G)+'px';q.style.setProperty('top',(bot(day)+G)+'px','important');}
   else{q.style.setProperty('top','6px','important');day.style.maxWidth=Math.max(160,q.offsetLeft-day.offsetLeft-G)+'px';}}}
 if(vis(day)&&warn)warn.style.top=(bot(day)+4)+'px';
 const rowsEnd=Math.max(vis(day)?bot(day):0,vis(warn)&&warn.offsetHeight?bot(warn):0)+G;
 if(z&&vis(z))z.style.top=rowsEnd+'px';
 // 2) sağ sütun: görev kartının altında, kart genişliğinde; sığmazsa simgeye kısalır
 const colL=vis(q)?q.offsetLeft:W-170,colW=vis(q)?q.offsetWidth:164,lim=vis(spd)?spd.offsetTop-G:vis(nxt)?nxt.offsetTop-G:H-G;
 const items=[$('adaybtn'),$('mailbtn'),GEM].filter(e=>e&&getComputedStyle(e).display!=='none');
 for(const e of items){e.style.bottom='auto';e.style.right=G+'px';e.style.visibility='';e.style.maxWidth=colW+'px';e.style.whiteSpace='normal';e.style.boxSizing='border-box';}
 const place=compact=>{let y=vis(q)?bot(q)+G:rowsEnd;for(const e of items){if(e!==GEM){if(compact){const n=(e.textContent.match(/\((\d+)/)||[])[1];if(n)e.textContent=(e.id==='adaybtn'?'👤 ':'📜 ')+n;}} // render her seferinde tam metni yazar; kısaltma yalnız gerekirse
   e.style.top=y+'px';y+=e.offsetHeight+G;}return y;};
 if(vis(q))q.style.maxHeight='';
 if(place(false)-G>lim&&place(true)-G>lim&&vis(q)){ // görev kartını kısalt (başlık ve ilerleme görünür kalır; tamamı dokununca açılır)
  const need=items.reduce((n,e)=>n+e.offsetHeight+G,0);q.style.maxHeight=Math.max(70,lim-need-q.offsetTop-G)+'px';q.style.overflow='hidden';place(true);}
 {let y=vis(q)?bot(q)+G:rowsEnd;for(const e of items){if(y+e.offsetHeight>lim+2)e.style.visibility='hidden';y+=e.offsetHeight+G;}}
 const colBottom=items.reduce((m,e)=>e.style.visibility==='hidden'?m:Math.max(m,bot(e)),vis(q)?bot(q):0);
 // 3) ipucu ve etkinlik şeridi: üst satırların altında, ortada; sağ sütuna girmez
 {let y=rowsEnd;const half=Math.max(120,(vis(q)?colL:W)-W/2-G);if(hint){hint.style.top=y+'px';hint.style.maxWidth=(2*half)+'px';hint.style.whiteSpace='normal';if(vis(hint))y+=hint.offsetHeight+G;}
  if(EVB){EVB.style.top=y+'px';EVB.style.maxWidth=(2*half)+'px';}}
 // 4) haber: alt çubuğun/açık panelin üstünde, sol düğme sütununun sağında, sağ sütunun ve hız düğmelerinin solunda
 let floor=H;if(vis(tabs))floor=Math.min(floor,tabs.offsetTop);if(vis(pan)&&pan.innerHTML)floor=Math.min(floor,pan.offsetTop+(pan.firstElementChild?pan.firstElementChild.offsetTop:0));
 if(news){news.style.boxSizing='border-box';news.style.bottom=(H-floor+G)+'px';const zl=vis(z)?z.offsetLeft+z.offsetWidth+G:G;news.style.left=zl+'px';
  let right=W-G;if(vis(nxt))right=Math.min(right,nxt.offsetLeft-G);if(vis(spd))right=Math.min(right,spd.offsetLeft-G);if(colBottom>rowsEnd)right=Math.min(right,colL-G);
  news.style.maxWidth=Math.max(140,right-zl)+'px';news.style.maxHeight=Math.max(48,floor-G-rowsEnd-50)+'px';news.style.overflow='hidden';news.style.zIndex=25;}}
window.MuhtarLayout=hudLayout;addEventListener('resize',()=>setTimeout(hudLayout,50));
// ================= çizim kancası =================
let lastG=-1;
// Etkinlik duyurusu: günde bir kez, oyun ekranı boşken 6 sn görünür; dokununca kapanır. Sonra yalnız günlük ödül penceresinde yazar.
let evT=0,evOn=false;
function evTick(){const e=activeEvent(),busy=open||helpOpen||hallOpen||info||upSel!==null||modalUp||(typeof vill!=='undefined'&&vill)||battle||menuStep;
 if(evOn&&busy){EVB.style.display='none';evOn=false;clearTimeout(evT);return;}
 if(evOn||!e||!S||S.diff===null||busy)return;const key=today()+':'+e.id;if(P.evSeen===key)return;
 P.evSeen=key;saveP();EVB.textContent='🎉 '+L('event')+': '+e.n+' · '+e.t;EVB.style.display='block';evOn=true;
 clearTimeout(evT);evT=setTimeout(()=>{EVB.style.display='none';evOn=false;},6000);}
EVB.addEventListener('click',()=>{EVB.style.display='none';evOn=false;clearTimeout(evT);});

{const o=render;render=function(){o.apply(this,arguments);try{labelTabs();decorateRush();const g=P.gems|0;if(g!==lastG){lastG=g;GEM.textContent='💎 '+g+(canClaim()?' 🎁':'');}
 evTick();
 GEM.style.display=S&&S.diff!==null&&!battle?'':'none';hudLayout();}catch(x){}};}
setInterval(()=>{try{dailyTick();tipTick();if(GEM.textContent.includes('🎁')!==canClaim()){lastG=-1;}}catch(e){}},1000);
try{render();}catch(e){}
// Android geri tuşu: açık pencere varsa kapatır (true); yoksa uygulama arka plana gider
window.MuhtarGeri=()=>{try{if(M.classList.contains('on')){closeM();return true;}if(C.className){C.className='';C.innerHTML='';return true;}if(S&&!menuStep&&(open||helpOpen||hallOpen||info||upSel!==null||vill!==null||mkOpen)){open=false;helpOpen=false;hallOpen=false;info=false;upSel=null;vill=null;mkOpen=false;consSel=null;render();return true;}}catch(e){}return false;};
if(ADS.available())ADS.consent();
if(window.Capacitor){if(window.CdvPurchase&&window.cordova)document.addEventListener('deviceready',()=>STORE.init());else STORE.init();}
// dil değişiminden sonra oyuna kaldığı yerden dön
try{if(sessionStorage.getItem('muhtarLangResume')==='1'){sessionStorage.removeItem('muhtarLangResume');setTimeout(()=>{if(S&&S.diff!==null&&menuStep){menuClick({m:'cont'});render();}},300);}}catch(e){}
})();
