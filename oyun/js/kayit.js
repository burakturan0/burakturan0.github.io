// ORIGEN — modül: kayıt sürümü çekirdeği. arayuz.js'ten ÖNCE yüklenir, çünkü oyun orada açılır.
// Kayda yalnız S.ks (kayıt sürümü) eklenir. ks yoksa kayıt 2.11.0 ya da öncesindendir (0).
// Yeni veri ekleyen her sürüm KSUR'u bir artırır ve KSGOC'a bir adım yazar: KSGOC[n], n sürümündeki kaydı n+1'e taşır. Adımlar sırayla, bir kez çalışır.
const KS_={not:'',kilit:0},KSUR=8,KSGOC={0:()=>{/* 0→1: yalnız numara; veri değişmedi */}}/* 1→2: genler, js/gen.js · 2→3: koyun soyu · 3→4: sığır ve at soyu, js/suru.js · 4→5: köy defteri, js/oyku.js · 7→8: keçi, manda, eşek soyu, js/suru.js · 5→6: koru yaşı, js/orman.js (ilk gün kurulur) · 6→7: volkan ve heyelan, js/volkan.js (ilk gün kurulur) */;
const ksYeni=s=>!!(s&&(s.ks|0)>KSUR),KSYM=()=>tr('Bu dünya oyunun daha yeni bir sürümünde kaydedilmiş. Kaydın güvende; açmak için oyunu güncelle.');
// uyarlama: bir adım hata verirse kayıt olduğu gibi kalır, numarası ilerlemez, hata kayda geçer
function ksGoc(s){let n=s.ks|0;if(n>=KSUR)return true;const o=JSON.stringify(s);try{for(;n<KSUR;n++){if(KSGOC[n])KSGOC[n](s);s.ks=n+1;}return true;}catch(e){const q=JSON.parse(o);for(const k in s)delete s[k];Object.assign(s,q);if(typeof hataYaz!=='undefined')hataYaz(e,'kayıt uyarlama '+n);else console.error(e);return false;}}
{const l=load;load=function(){const s=l.apply(this,arguments);if(ksYeni(s)){KS_.not=KSYM();KS_.kilit=1;return null;}if(s)ksGoc(s);return s;};
 /* yeni sürümün kaydı dururken boş oyun onun üstüne yazılmaz */const w=saveWrite;saveWrite=function(){if(ksYeni(S)||KS_.kilit&&S&&S.diff===null)return;return w.apply(this,arguments);};
 const f=fresh;fresh=function(){const s=f.apply(this,arguments);s.ks=KSUR;return s;};}
