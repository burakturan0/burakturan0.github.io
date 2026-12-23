// Muhtar: Mağaradan Yıldızlara — modül: mobil uygulama kabuğu (Android/iOS). Tarayıcıda hiçbir şey yapmaz.
// Uygulamada ekranı telefonun kendisi çevirir: yatay açılır (AndroidManifest), oyun CSS ile döndürülmez; klavye, çentik ve hareketler doğru yönde kalır.
// ⟳ düğmesi dik/yatay arasında gerçek ekran yönünü değiştirir ve seçimi hatırlar (muhtarDik). Durum çubukları gizlidir.
const UYG=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());let uygDik=false;
if(UYG){
 const P_=()=>window.Capacitor.Plugins||{},kilit=()=>{try{const s=P_().ScreenOrientation;if(s)s.lock({orientation:uygDik?'portrait':'landscape'}).catch(()=>{});}catch(e){}},
  gizle=()=>{try{const b=P_().SystemBars;if(b)b.hide().catch(()=>{});}catch(e){}};
 try{uygDik=localStorage.getItem('muhtarDik')==='1';}catch(e){}
 for(const k of['fullscreenEnabled','webkitFullscreenEnabled'])try{Object.defineProperty(document,k,{get:()=>false,configurable:true});}catch(e){} // uygulama zaten tam ekran
 rotPref=false;fit();focus(VIEW,homeZ());
 if(uygDik||window.Capacitor.getPlatform()==='ios')kilit(); // Android'de yatay kilit bildirimden gelir; telefon iki yana da çevrilebilir
 $('zoom').addEventListener('click',e=>{const b=e.target.closest('[data-act="rot"]');if(!b)return;e.stopPropagation();uygDik=!uygDik;try{localStorage.setItem('muhtarDik',uygDik?'1':'0');}catch(x){}kilit();sfx('place');},true);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)gizle();});gizle();try{render();}catch(e){}
}
