// ORIGEN — modül: mobil uygulama kabuğu (Android/iOS). Tarayıcıda hiçbir şey yapmaz.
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

// dik tutulan telefonda oyun yan çizilir: ilk açılışta, dik okunacak bir ipucu ve isteyene dik oynama düğmesi (bir kez)
{const K='muhtarDikIpucu',kur=()=>{if(UYG||!touchDev||!rotated||rotPref!==null)return;try{if(localStorage.getItem(K))return;}catch(e){return;}const d=document.createElement('div');d.id='dikip';d.style.cssText='position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:60;display:flex;gap:10px;align-items:center;background:#1c1512e6;color:#f6ead0;border:1px solid #b9853f;border-radius:14px;padding:8px 10px 8px 14px;font:600 14px/1.25 system-ui,sans-serif;width:max-content;max-width:94vw;box-sizing:border-box';d.innerHTML='<span>'+tr('📱 Telefonu yan çevir')+'</span><button type="button" style="min-height:44px;border-radius:10px;padding:0 14px;font:inherit;background:#e0a467;color:#2a1a0c;border:0">'+tr('Dik oyna')+'</button>';const son=()=>{d.remove();try{localStorage.setItem(K,'1');}catch(e){}};d.querySelector('button').onclick=e=>{e.stopPropagation();rotPref=false;try{localStorage.setItem('muhtarRot','0');}catch(x){}fit();render();son();dispatchEvent(new Event('resize'));};document.body.appendChild(d);setTimeout(son,12000);addEventListener('resize',()=>{if(!rotated)son();});};setTimeout(kur,2500);}
