// ORIGEN — modül: marka kimliği. Oyunun adı, sloganı, logosu, renkleri ve açılışı yalnız buradan yönetilir (tools/marka.js simgeleri de buradan üretir).
// Marka adının ticari kullanımı araştırılmamıştır: yayın öncesi tescil araştırması gerekir (MARKA-REHBERI.md).
// Kayıt anahtarları (muhtar…) bilerek değişmedi: değişseydi eski kayıtlar görünmez olurdu.
const MARKA={ad:'ORIGEN',alt:'THE LIVING CIVILIZATION',slogan:()=>tr('Bir insan olarak başla. Bir uygarlığın kaderini değiştir.'),renk:{gece:'#0c1216',sis:'#1b262c',fil:'#f3ece0',kor:'#d18a4e',koz:'#8f4a22',su:'#3d8f8a'},
 // amblem: açık halka köken ve yörüngedir; ufukta doğan kor, halkadan çıkan yıldız
 amblem:(o)=>{o=o||{};const c=o.renk||'#f3ece0',k=o.kor||'#d18a4e';return'<g class="amb"><path class="hl" d="M44.6 12.9A23 23 0 1 0 52.6 21.6" fill="none" stroke="'+c+'" stroke-width="5.4" stroke-linecap="round" pathLength="100"/><path class="uf" d="M13.6 38.5C21 33.2 27 41 34 36.4S46 33.6 50.6 37.2A19.4 19.4 0 0 1 13.6 38.5Z" fill="'+k+'"/><path class="yz" d="M50.6 6.4l1.7 4.9 4.9 1.7-4.9 1.7-1.7 4.9-1.7-4.9-4.9-1.7 4.9-1.7z" fill="'+k+'"/></g>';},
 // harfler çizimdir (yazı tipi değil): R I G E N
 harf:c=>'<g class="hrf" fill="none" stroke="'+(c||'#f3ece0')+'" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"><path d="M76 52V12h12.5a11.8 11.8 0 0 1 0 23.6H76M89.5 35.6L101 52"/><path d="M118 12v40"/><path d="M165 19.6A20.2 20.2 0 1 0 168.4 34H152.6"/><path d="M212 12h-24v40h24M188 32h20"/><path d="M230 52V12l30 40V12"/></g>',
 logo:()=>'<img class="ologo" alt="ORIGEN" src="gorsel/logo.webp">'/* kullanıcının 19. görselindeki logo */,
 simge:(z)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'+(z===0?'':'<defs><radialGradient id="og" cx=".5" cy=".72" r=".8"><stop offset="0" stop-color="#2b3a40"/><stop offset="1" stop-color="#0a0f12"/></radialGradient></defs><rect width="64" height="64" fill="url(#og)"/>')+'<g transform="translate(32 32) scale('+(z||.8)+') translate(-32.6 -32.6)">'+MARKA.amblem()+'</g></svg>'};
{const c=document.createElement('style');c.id='orst';c.textContent=`
:root{--gece:#0c1216;--fil:#f3ece0;--kor:#d18a4e}
html,body{background:#0c1216}
.ologo{display:block;width:min(100%,330px);overflow:visible;filter:drop-shadow(0 2px 10px #0009)}
/* oyun içi: sade fildişi yüzey, ince çizgi, bakır vurgu */
button{border:1px solid #b9a583;background:#f4ecdcf2;border-radius:9px;box-shadow:0 1px 3px #0003}
#top button,#top div,#day,#top .sq{background:#f4ecdcee;border:1px solid #b9a583;border-radius:8px;box-shadow:0 1px 3px #0003}
#top button{background:#e9c79aee}
button.on,#tabs button.on,#more button.on,#next,#htb{background:#e0a467}
#tabs button,#more button{border-radius:10px}#more{border:1px solid #b9a583;border-radius:12px;background:#faf5ea}
.lkcag .lko .lkr:nth-child(n+4):not(.lkki){display:none}.mbox .mnav{position:sticky;bottom:-12px;background:inherit;padding:6px 0 8px;z-index:3}#app:has(.tray) #ksgir{display:none}
.mbox{border:1px solid #b9a583;border-radius:14px;box-shadow:0 10px 34px #0007;background:#f7f0e3}
.mbtn{background:#e0a467}.mbtn.alt{background:#efe5d1}
.mtitle{color:#8f4a22;text-shadow:none;letter-spacing:.14em}.mbox h3{color:#8f4a22}
/* ana menü */
#menu.title{background:linear-gradient(90deg,#070b0ef0 0%,#070b0eb8 34%,#070b0e33 60%,#0000 78%)}
#menu.title .mbox{background:#f7f0e3f7}
#menu.title .mbox.ana{background:none;border:0;box-shadow:none;color:#f3ece0;width:min(420px,48%)}
.ana .msub{color:#d9cdb8;letter-spacing:.3em;font-size:11px;font-weight:600;text-align:left;margin:7px 0 4px;text-shadow:0 1px 4px #000}.ana .oslo{color:#f3ece0;font-size:14px;line-height:1.35;margin:0 0 14px;opacity:.86;text-shadow:0 1px 4px #000}
.abtn{color:#f3ece0;background:#121b20c4;border:1px solid #ffffff2b;border-radius:10px;box-shadow:none;font-weight:700;backdrop-filter:blur(3px)}.abtn:hover{border-color:#d18a4e}
.abtn.buyuk{background:linear-gradient(#e3a368,#c47a3f);color:#1c0f06;border-color:#f0c497;box-shadow:0 4px 18px #0006}
.abtn i{opacity:.95}.ana .macct{background:#0007;color:#d9cdb8}.ana .macct small{color:#d9cdb8}
.oayr{grid-column:1/-1;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:800;color:#8f4a22;margin:6px 0 -2px;border-top:1px solid #0002;padding-top:7px}.oayr:first-child{border:0;padding-top:0;margin-top:0}
.ohak p{margin:0 0 8px;font-size:14px;line-height:1.45}.ohak .ologo{margin:4px auto 6px}
@media(max-height:440px){.ologo{width:min(74%,230px)}.ana .oslo{margin:0 0 7px;font-size:12px}.ana .msub{margin:4px 0 2px;font-size:9.5px}.ana .aiki{grid-template-columns:1fr 1fr 1fr!important}.ana .aiki .abtn{font-size:13px;gap:5px;padding:4px 7px}.ana .aiki .abtn i{width:20px;font-size:16px}.ana .aiki .abtn small{display:none}}
#app.rot .ologo{width:min(74%,230px)}#app.rot .ana .oslo{margin:0 0 7px;font-size:12px}#app.rot .ana .msub{margin:4px 0 2px;font-size:9.5px}#app.rot .ana .aiki{grid-template-columns:1fr 1fr 1fr!important}#app.rot .ana .aiki .abtn{font-size:13px;gap:5px;padding:4px 7px}#app.rot .ana .aiki .abtn i{width:20px;font-size:16px}#app.rot .ana .aiki .abtn small{display:none}
@media(orientation:portrait){#app:not(.rot) #menu.title{background:linear-gradient(#0000 26%,#070b0ed8 60%)}#app:not(.rot) #menu.title .mbox.ana{width:92%}#app:not(.rot) .ologo{width:min(70%,260px)}}
/* yükleme ve açılış */
.oyuk{text-align:center;width:min(380px,78%)}.oyuk .ologo{margin:0 auto 16px}.oyuk small{display:block;font-weight:500;opacity:.75;margin-top:8px;line-height:1.4}.ocz{height:2px;margin:14px auto 0;background:#ffffff1f;overflow:hidden;border-radius:2px}.ocz u{display:block;width:34%;height:100%;background:#d18a4e;animation:ocz 1.5s infinite ease-in-out}
@keyframes ocz{0%{transform:translateX(-110%)}100%{transform:translateX(310%)}}
#oacl{position:absolute;inset:0;z-index:70;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 62%,#1f2c32,#070b0e 72%);color:#f3ece0;animation:oson .8s 2.7s forwards}#oacl .ologo{width:min(64%,460px)}
#oacl .hl{stroke-dasharray:100;stroke-dashoffset:100;animation:ociz 1.1s .15s cubic-bezier(.5,0,.2,1) forwards}#oacl .uf{opacity:0;animation:ogel .7s .95s forwards}#oacl .yz{opacity:0;transform-origin:50.6px 13px;animation:oyil .7s 1.15s forwards}#oacl .hrf path{opacity:0;animation:ogel .5s forwards}#oacl .hrf path:nth-child(1){animation-delay:1.2s}#oacl .hrf path:nth-child(2){animation-delay:1.3s}#oacl .hrf path:nth-child(3){animation-delay:1.4s}#oacl .hrf path:nth-child(4){animation-delay:1.5s}#oacl .hrf path:nth-child(5){animation-delay:1.6s}
#oacl b{font-size:12px;letter-spacing:.42em;font-weight:600;margin:16px 0 0 .42em;opacity:0;animation:ogel .8s 1.7s forwards}
@keyframes ociz{to{stroke-dashoffset:0}}@keyframes ogel{to{opacity:1}}@keyframes oyil{0%{opacity:0;transform:scale(.2) rotate(-60deg)}100%{opacity:1;transform:none}}@keyframes oson{to{opacity:0;visibility:hidden}}
/* çağ geçişi: üstte kısa bant, oyunu kapatmaz */
#ocag{position:absolute;left:50%;top:calc(10px + var(--st));transform:translateX(-50%);z-index:15;display:flex;align-items:center;gap:12px;padding:8px 18px 8px 12px;border-radius:12px;background:#0c1216e8;border:1px solid #d18a4e;color:#f3ece0;pointer-events:none;animation:ocgel .5s ease-out,oson .7s 5.2s forwards;max-width:86%}#ocag svg{width:38px;height:38px;flex:none}#ocag b{display:block;font-size:18px;letter-spacing:.06em}#ocag small{display:block;font-size:12px;opacity:.8}#app:has(#modal:not(:empty)) #ocag{top:auto;bottom:calc(8px + var(--sb))}@keyframes ocgel{from{opacity:0;margin-top:-14px}}
.oserit{display:flex;gap:3px;margin:4px 0 8px}.oserit span{flex:1;min-width:0;height:26px;border-radius:5px;background:#0000001a;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;color:#6b5330}.oserit span.g{background:#8fa58a}.oserit span.s{background:#d18a4e;color:#1c0f06;flex:3.4;white-space:nowrap;overflow:hidden}
@media(prefers-reduced-motion:reduce){#oacl{animation-delay:.6s}#oacl *{animation-duration:.01s!important;animation-delay:0s!important}}
`;document.head.appendChild(c);document.title=MARKA.ad+' – '+MARKA.alt;}
// açılış: oturumda bir kez, dokununca geçilir; sınama tarayıcısında çıkmaz
MARKA.acilis=z=>{const k=document.getElementById('app');if(!k||!z&&(navigator.webdriver||sessionStorage.getItem('orAcl')))return;try{sessionStorage.setItem('orAcl','1');}catch(e){}const d=document.createElement('div');d.id='oacl';d.innerHTML=MARKA.logo()+'<b>'+MARKA.alt+'</b>';d.addEventListener('pointerdown',e=>{e.stopPropagation();d.remove();});k.appendChild(d);setTimeout(()=>d.remove(),3700);};
try{MARKA.acilis();}catch(e){}
