// Muhtar: Mağaradan Yıldızlara — çevrimiçi istemci (server/ ile konuşur). Yalnız sunucu adresi ayarlıysa çalışır:
// localStorage 'muhtarServer' ya da window.MUHTAR_SERVER (ör. https://muhtar.example.com). Ayarsızsa oyun internetsiz, eskisi gibi.
// Oyun hiçbir zaman sunucuyu beklemez: yerel kayıt her zaman önce yazılır; bulut kaydı arkadan, çakışmada üzerine yazmadan gider.
(function(){'use strict';
const BASE=(window.MUHTAR_SERVER||localStorage.getItem('muhtarServer')||'').replace(/\/$/,'');if(!BASE||typeof MuhtarNet==='undefined')return;
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
let tok=LS.get('muhtarTok',null),me=LS.get('muhtarMe',null),vers=LS.get('muhtarVer',{}),state='offline',queueInfo=null,lastUp=0,upT=0,backoff=0;
// istek: 503/429'da sunucunun verdiği süre kadar (yoksa artan) bekleyip en çok 4 kez dener; ağ hatasında oyun etkilenmez
async function api(m,p,body,tries=4){for(let a=0;a<tries;a++){let r;try{r=await fetch(BASE+p,{method:m,headers:{'content-type':'application/json',...(tok?{authorization:'Bearer '+tok}:{})},body:body?JSON.stringify(body):undefined});}
  catch(e){if(a===tries-1)return{s:0,j:{error:tr('Sunucuya ulaşılamıyor')}};await wait(1000*2**a);continue;}
  const j=await r.json().catch(()=>({}));if((r.status===503||r.status===429)&&a<tries-1){await wait(((j.retryAfter||1)*1000)*(1+Math.random()*.5));continue;}
  if(r.status===401&&tok){tok=null;me=null;LS.set('muhtarTok',null);LS.set('muhtarMe',null);}return{s:r.status,j};}}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// --- oturuma giriş, sıra ve kalp atışı ---
async function enter(ticket){if(!tok)return;const r=await api('POST','/api/session/enter',ticket?{ticket}:{});if(r.s!==200){state='offline';return;}
 if(r.j.status==='queued'){state='queued';queueInfo=r.j;say(tr('🌐 Çevrimiçi sıra: {0}. sıradasın. Oyun bu sırada çevrimdışı devam ediyor.',r.j.position));setTimeout(()=>enter(r.j.ticket),r.j.retryAfter*1000);}
 else{state='online';queueInfo=null;}}
setInterval(()=>{if(tok&&state==='online'&&!document.hidden)api('POST','/api/session/beat',{},1);},30000);
document.addEventListener('visibilitychange',()=>{if(!tok)return;if(document.hidden){upload(true);}else if(state!=='online')enter();});
// --- bulut kaydı: her yerel yazmadan sonra en çok 60 sn'de bir; gizlenince hemen ---
function slotN(){return S&&S.slot>0?S.slot:0;}
async function upload(now){if(!tok||!S||S.diff===null)return;const t=Date.now();if(!now&&t-lastUp<60000){clearTimeout(upT);upT=setTimeout(()=>upload(true),60000-(t-lastUp));return;}lastUp=t;
 const slot=slotN(),key='s'+slot,data=JSON.parse(JSON.stringify(S));let r=await api('PUT','/api/saves/'+slot,{baseVersion:vers[key]||0,data});
 if(r.s===409){const srv=r.j;// sunucuda başka cihazdan daha ileri kayıt varsa üzerine yazılmaz, oyuncuya sorulur
  if((srv.serverDay||0)>S.day){LS.set('muhtarCloudNewer',{slot,day:srv.serverDay,at:srv.serverSavedAt});say(tr('☁️ Sunucuda daha ileri bir kayıt var (gün {0}). ☰ Diğer › Hesap\'tan yükleyebilirsin.',srv.serverDay));return;}
  vers[key]=srv.serverVersion;r=await api('PUT','/api/saves/'+slot,{baseVersion:vers[key],data});}
 if(r.s===200){vers[key]=r.j.version;LS.set('muhtarVer',vers);}}
if(typeof saveWrite==='function'){const o=saveWrite;window.saveWrite=saveWrite=function(){const x=o.apply(this,arguments);upload(false);return x;};}
// --- hesap penceresi ---
const css=document.createElement('style');css.textContent='#netm{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:#0007;z-index:61}#netm.on{display:flex}#netm .nb{background:#fff8e6;border:3px solid #b07a2a;border-radius:16px;padding:14px 16px;width:min(460px,92%);max-height:88%;overflow:auto;font-size:15px}#netm input{font-size:16px;padding:10px;width:100%;box-sizing:border-box;margin:4px 0;border:2px solid #b07a2a;border-radius:10px}#netm button{font-size:15px;min-height:44px;padding:8px 14px;margin:4px 4px 0 0}#netm .er{color:#b02a12;font-weight:700}';document.head.appendChild(css);
const M=document.createElement('div');M.id='netm';(document.getElementById('app')||document.body).appendChild(M);
const esc_=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function show(h){M.innerHTML='<div class="nb">'+h+'</div>';M.classList.add('on');modalUp=true;}function hide(){M.classList.remove('on');M.innerHTML='';modalUp=false;render();}
async function view(err){if(!tok){show('<h3>👤 '+tr('Hesap')+'</h3><p><small>'+tr('Hesapla kayıtların sunucuda da saklanır, başka cihazdan devam edebilirsin. Hesap olmadan oyun yine çalışır.')+'</small></p>'+(err?'<p class="er">'+esc_(err)+'</p>':'')+
  '<input id="nu" autocomplete="username" maxlength="24" placeholder="'+tr('Kullanıcı adı')+'"><input id="np" type="password" autocomplete="current-password" maxlength="128" placeholder="'+tr('Parola (en az 8)')+'">'+
  '<button data-n="login" class="go">'+tr('Giriş yap')+'</button><button data-n="reg">'+tr('Hesap aç')+'</button><button data-n="x">'+tr('Kapat')+'</button>');return;}
 const l=await api('GET','/api/saves',null,2),nw=LS.get('muhtarCloudNewer',null);
 show('<h3>👤 '+esc_(me&&me.name||'')+'</h3><p>'+(state==='online'?'🟢 '+tr('Çevrimiçi'):state==='queued'?'🟡 '+tr('Sırada: {0}',queueInfo&&queueInfo.position):'⚪ '+tr('Çevrimdışı'))+'</p>'+(err?'<p class="er">'+esc_(err)+'</p>':'')+
  (l.s===200?'<p><b>☁️ '+tr('Bulut kayıtları')+'</b></p>'+(l.j.saves.length?l.j.saves.map(x=>'<div>'+tr('Yuva {0}',x.slot)+' · '+esc_(x.village||'')+' · '+tr('gün {0}',x.day)+' <button data-n="load:'+x.slot+'">'+tr('Buluttan yükle')+'</button></div>').join(''):'<p><small>'+tr('Henüz bulut kaydı yok; oynadıkça kendiliğinden yazılır.')+'</small></p>'):'<p class="er">'+esc_(l.j.error||'')+'</p>')+
  (nw?'<p>⚠️ '+tr('Sunucuda daha ileri kayıt var (gün {0}).',nw.day)+'</p>':'')+
  '<button data-n="out">'+tr('Çıkış yap')+'</button><button data-n="del">'+tr('Hesabımı sil')+'</button><button data-n="x">'+tr('Kapat')+'</button>');}
M.addEventListener('click',async e=>{const b=e.target.closest('[data-n]');if(!b)return;e.stopPropagation();const n=b.dataset.n;
 if(n==='x')return hide();
 if(n==='login'||n==='reg'){const u=M.querySelector('#nu').value.trim(),p=M.querySelector('#np').value;b.disabled=true;const r=await api('POST',n==='reg'?'/api/auth/register':'/api/auth/login',{user:u,pass:p},2);
  if(r.s===200){tok=r.j.token;me=r.j.user;LS.set('muhtarTok',tok);LS.set('muhtarMe',me);await enter();upload(true);view();}else view(r.j.error||tr('Bağlantı hatası'));return;}
 if(n==='out'){await api('POST','/api/auth/logout',{},1);tok=null;me=null;LS.set('muhtarTok',null);LS.set('muhtarMe',null);state='offline';view();return;}
 if(n.startsWith('load:')){const r=await api('GET','/api/saves/'+n.slice(5),null,2);if(r.s!==200)return view(r.j.error);
  try{saveFlush();}catch(x){}localStorage.setItem('muhtarKoy1',JSON.stringify(r.j.data));vers['s'+n.slice(5)]=r.j.version;LS.set('muhtarVer',vers);LS.set('muhtarCloudNewer',null);location.reload();return;}
 if(n==='del'){const p=prompt(tr('Hesabı ve bütün bulut kayıtlarını kalıcı olarak silmek için parolanı yaz:'));if(!p)return;const r=await api('POST','/api/account/delete',{pass:p},1);
  if(r.s===200){tok=null;me=null;LS.set('muhtarTok',null);LS.set('muhtarMe',null);vers={};LS.set('muhtarVer',vers);view(tr('Hesap silindi.'));}else view(r.j.error);}});
// Diğer menüsüne "Hesap" düğmesi
const more=document.getElementById('more');if(more){const bt=document.createElement('button');bt.innerHTML='<i>👤</i>'+tr('Hesap');bt.addEventListener('click',e=>{e.stopPropagation();more.classList.remove('on');view();});more.appendChild(bt);}
// ana menüye de "Hesap" düğmesi: yeni cihazda oyuna başlamadan buluttan yüklemek için
if(typeof renderMenu==='function'){const o=renderMenu;window.renderMenu=renderMenu=function(){const r=o.apply(this,arguments);try{const m=document.getElementById('menu');if(m&&!m.querySelector('[data-netmenu]')){const g=m.querySelector('.mgrid');
 if(g){const bt=document.createElement('button');bt.className='mbtn alt';bt.dataset.netmenu='1';bt.textContent='👤 '+tr('Hesap')+(me?' · '+me.name:'');bt.addEventListener('click',e=>{e.stopPropagation();view();});g.appendChild(bt);}}}catch(e){}return r;};try{renderMenu();}catch(e){}}
// MuhtarNet arayüzünü bu uygulamayla doldur (sys.js'teki çağrılar artık sunucuya gider)
MuhtarNet.use({login:()=>enter(),pushProfile:()=>Promise.resolve({ok:true}),deleteAccount:async()=>{view();return{ok:false,err:'ui'};},
 guildGet:()=>Promise.resolve({ok:false,err:tr('yakında')}),guildJoin:()=>Promise.resolve({ok:false,err:tr('yakında')}),guildChat:()=>Promise.resolve({ok:false,err:tr('yakında')}),guildDonate:()=>Promise.resolve({ok:false,err:tr('yakında')}),leaderboard:()=>Promise.resolve({ok:false,err:tr('yakında')})});
window.MuhtarOnline={state:()=>state,user:()=>me,upload:()=>upload(true),view};
if(tok)setTimeout(()=>enter(),1500);
})();
