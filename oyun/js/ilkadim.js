// ORIGEN — modül: ilk dakikalar. "Hemen Başla" (7 adımı atlar), ilk görevlerde sırayla açılan düğmeler, köşede duran rehber, yakın açılış kamerası.
// Kayda yalnız yeni oyunda S.ilk eklenir (açılan düğmelerin ikili toplamı); hepsi açılınca silinir. Eski kayıtta bu alan yoktur: hiçbir düğme gizlenmez.
const ILK_L=[/* [düğme, ne zaman açılır] sıra değişmez: S.ilk'in basamakları */
 ['#next',()=>ilkKur()],['#spd',()=>ilkKur()],['[data-tab="koy"]',()=>ilkKur()],
 ['[data-tab="savas"]',()=>ilkKur()&&S.day>1||S.raid-S.day<=5||ilkGv(1)],
 ['#hallbtn',()=>ilkGv(1)||S.day>2||ilkKur()&&current()===8],['#era',()=>ilkGv(1)||S.day>3],['#ksgir',()=>ilkGv(2)||S.day>3],
 ['#zoom',()=>!!battle||S.guards>0/* birlik seçme düğmesi de burada */||ilkGv(2)||S.day>4],['#gemc',()=>ilkGv(3)||S.day>4],['#morebtn',()=>ilkGv(3)||S.day>4]];
/* telefonda alt çubuk yoktur: rehber 🔨 düğmesini söyler */{const g=GUIDE.find(s=>s.el==='[data-tab="kur"]');if(g){const t=g.t;Object.defineProperty(g,'t',{get:()=>sadeMi()?tr('Sağ alttaki 🔨 düğmesine, sonra <b>Kur</b> düğmesine dokun.'):t,configurable:true});}}
const ilkKur=()=>S.b.length>2||S.cons.length>0,ilkGv=n=>S.done.length>=n,ILK_T=(1<<ILK_L.length)-1;
function ilkTik(){const ac=S&&S.diff!==null&&S.ilk&&!S.cevrim,n0=ac?S.ilk-1:ILK_T;let n=n0;
 if(ac){if(S.guide>=GUIDE.length)n=ILK_T;else ILK_L.forEach(([q,f],i)=>{if(n>>i&1)return;/* rehber bir düğmeyi gösteriyorsa o düğme ekrandadır */const g=GUIDE.findIndex(s=>s.el===q);if(f()||g>=0&&S.guide>=g)n|=1<<i;});
  if(n!==n0){if(n===ILK_T)delete S.ilk;else S.ilk=n+1;}}
 ILK_L.forEach(([q],i)=>{const e=document.querySelector(q);if(!e)return;const gz=!(n>>i&1);if(e.hasAttribute('data-ilk')!==gz)e.toggleAttribute('data-ilk',gz);if(ac&&n!==n0&&n!==ILK_T&&(n>>i&1)&&!(n0>>i&1)){e.classList.add('ilkyeni');setTimeout(()=>e.classList.remove('ilkyeni'),7000);}});}
{const c=document.createElement('style');c.textContent=`#app [data-ilk]{display:none!important}
@keyframes ilkp{0%,100%{box-shadow:0 0 0 0 #ffe08a00}50%{box-shadow:0 0 0 7px #ffe08ab0}}#app .ilkyeni{animation:ilkp 1.1s ease-in-out 6}@media(prefers-reduced-motion:reduce){#app .ilkyeni{animation:none;outline:3px solid #ffe08a}}
/* telefonda rehber köşede durur: ekranın ortası oyuna kalır */
#app.sade #guide{left:calc(8px + var(--sl,0px));right:auto;top:auto;bottom:calc(8px + var(--sb));transform:none;width:min(330px,44%);padding:6px 10px;border-width:2px;box-shadow:0 2px 0 #6b4a22}
.mnav .hiz{flex:1.2}`;document.head.appendChild(c);
 const r=render;render=function(){const q=r.apply(this,arguments);try{ilkTik();}catch(e){hataYaz(e,'ilk');}return q;};setInterval(()=>{if(S&&S.ilk&&!menuStep)try{ilkTik();}catch(e){}},900);
 const n=startNew;startNew=function(){const q=n.apply(this,arguments);if(S&&!S.cevrim){S.ilk=1;ilkTik();save();}return q;};}
// Hemen Başla: bütün seçimler hazır gelir, boş yuvaya kurulur. Yuva yoksa kayıtlar ekranı açılır
function ilkHemen(){if(!/^n[1-7]$/.test(menuStep||'')){const k=[1,2,3].find(k=>!slotRead(k));if(!k){menuStep='kayit';renderMenu();say(tr('Üç yuva da dolu: önce birini sil'));return;}menuClick({m:'ns:'+k});/* yeni oyunun kendi yolu: kaydeder, güncel haritayı seçer */}sfx('place');startNew();}
{const c=menuClick;menuClick=function(d){if(d&&d.m==='hizli')return ilkHemen();return c.apply(this,arguments);};
 const m=menuHtml;menuHtml=function(){const h=m.apply(this,arguments);if(menuStep==='n1')return h.replace(/(<div class="mnav"[^>]*>[\s\S]*?<\/button>)/,'$1<button class="hiz" data-m="hizli">⚡ '+tr('Hemen Başla')+'</button>');if(menuStep!=='main')return h;
  /* kayıtlı oyun yokken en büyük düğme "Hemen Başla", ayrıntılı kurulum onun altında */const q=document.createElement('div');q.innerHTML=h;const y=q.querySelector('.ana>.abtn.buyuk[data-m^="ns:"]');if(!y)return h;const z=y.cloneNode(true);y.dataset.m='hizli';y.querySelector('span').textContent=tr('Hemen Başla');z.classList.remove('buyuk');const i=z.firstElementChild;if(i&&i!==z.querySelector('span'))i.outerHTML='<i>+</i>';y.after(z);return q.innerHTML;};}
if(menuStep)renderMenu();
