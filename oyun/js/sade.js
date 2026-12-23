// Muhtar: Mağaradan Yıldızlara — modül: sade arayüz (telefon). Üstte tek ince şerit, sağ altta tek düğme kümesi; oyun alanı büyür.
// Oyuncu önerisiyle (23 Aralık 2026). Klasik düzen Ayarlar'da durur: muhtarArayuz = sade | klasik (yoksa telefonda sade, bilgisayarda klasik)
let sadeAyar=null,sadeAcik=false;try{sadeAyar=localStorage.getItem('muhtarArayuz');}catch(e){}
const sadeMi=()=>sadeAyar?sadeAyar==='sade':touchDev||Math.min(innerWidth,innerHeight)<=500;
{const c=document.createElement('style');c.textContent=`
#kume{display:none}
#app.sade #top{gap:0;align-items:center;background:#1d140bb8;border-radius:10px;padding:0 3px;height:32px;box-sizing:border-box;flex-wrap:nowrap}
#app.sade #top>div{background:none;border:0;box-shadow:none;color:#fff3d6;font-size:0;line-height:1;min-width:0;padding:0 7px!important;display:flex;align-items:center;gap:3px;height:32px}
#app.sade #top>div b{font-size:13px;color:#fff3d6;display:inline;font-variant-numeric:tabular-nums}#app.sade #top>div>:not(b){display:none}
#app.sade #top>div::before{font-size:14px}#app.sade #top>div:nth-of-type(1)::before{content:"🌾"}#app.sade #top>div:nth-of-type(2)::before{content:"🪵"}#app.sade #top>div:nth-of-type(3)::before{content:"🪙"}#app.sade #top>div:nth-of-type(4)::before{content:"👥"}#app.sade #top>div:nth-of-type(5)::before{content:"🙂"}
#app.sade #top [data-act=save],#app.sade #top [data-act=help],#app.sade #top [data-act=snd],#app.sade #top [data-act=fs]{display:none}
#app.sade #top button{position:relative;height:32px;min-height:32px;box-shadow:none;border:0;border-radius:8px;background:none;color:#ffd98a;font-size:13px;padding:0 8px;white-space:nowrap}#app.sade #top button b{display:inline;margin-left:4px;font-size:13px;color:#fff3d6}#app.sade #top button::after{content:"";position:absolute;inset:-7px 0}#app.sade #top .sq{color:#fff3d6;font-size:18px;min-width:44px}
#app.sade #day{background:#1d140b99;color:#fff3d6;border:0;box-shadow:none;border-radius:8px;font-size:13px;padding:2px 8px}#app.sade #dbar{display:none}
#app.sade #quest{width:auto!important;max-width:min(230px,34%);min-height:32px;padding:4px 10px;background:#1d140bb8;color:#fff3d6;border:0;box-shadow:none;border-radius:10px;font-size:0;line-height:1.2;overflow:hidden}#app.sade #quest>*{display:none}#app.sade #quest>b{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.sade #quest>b::before{content:"🎯 "}#app.sade #quest.done{background:#3f7a22e6}#app.sade #quest::after{content:"";position:absolute;inset:-6px 0}
#app.sade #zoom button{background:#fff6dccc}#app.sade #zoom.shut #zoomtog{background:#1d140b99;color:#fff3d6;border-color:#0000;box-shadow:none}
#app.sade #tabs{display:none!important}
#app.sade.kacik #tabs{display:grid!important;grid-template-columns:repeat(3,minmax(74px,1fr));left:auto;right:calc(6px + env(safe-area-inset-right,0px));bottom:calc(70px + env(safe-area-inset-bottom,0px));gap:6px;padding:8px;background:#1d140bd9;border-radius:14px;z-index:31}
#app.sade #more{left:auto;right:calc(6px + env(safe-area-inset-right,0px));bottom:calc(70px + env(safe-area-inset-bottom,0px));max-height:calc(100% - 84px);overflow:auto;grid-template-columns:repeat(3,minmax(78px,1fr))}
#app.sade #next,#app.sade #spd{bottom:calc(7px + env(safe-area-inset-bottom,0px));width:50px;min-width:50px;height:50px;padding:0;border-radius:50%;font-size:13px;max-width:none}#app.sade #next{right:calc(70px + env(safe-area-inset-right,0px));font-size:19px}#app.sade #spd{right:calc(126px + env(safe-area-inset-right,0px));background:#fff6dce6}
#app.sade #next:disabled{opacity:.5}
#app.sade #kume{display:block;position:absolute;right:calc(6px + env(safe-area-inset-right,0px));bottom:calc(5px + env(safe-area-inset-bottom,0px));width:58px;height:58px;border-radius:50%;background:#e8a93a;font-size:25px;padding:0;z-index:32}
#app.sade.titlemode #kume,#app.sade.picking #kume,#app.sade.savasta #kume,#app.sade.savasta #next{display:none!important}
#app.sade:has(#modal:not(:empty)) #kume{display:none}
#app.sade #gemc{padding:3px 8px;min-width:44px;background:#e9f4ffe6}
#app.sade #panel{bottom:calc(66px + env(safe-area-inset-bottom,0px))}
#app.sade #news{background:#1d140bd0;color:#fff3d6;border:0;box-shadow:none}
@media (max-width:560px) and (orientation:portrait){#app.sade:not(.rot) #top{flex-wrap:wrap;height:auto;max-width:calc(100% - 12px)}#app.sade:not(.rot) #top>div{padding:0 5px!important}#app.sade:not(.rot) #top .sq{margin-left:auto}#app.sade:not(.rot) #evb{margin-top:46px}}`;document.head.appendChild(c);}
const kumeEl=document.createElement('button');kumeEl.id='kume';$('app').insertBefore(kumeEl,$('more').nextSibling);
function kumeAc(v){sadeAcik=!!v;$('app').classList.toggle('kacik',sadeAcik);if(v)$('more').classList.remove('on');kumeYaz();}
function kumeYaz(){const a=sadeAcik||$('more').classList.contains('on')||open;kumeEl.textContent=a?'✕':'🔨';kumeEl.setAttribute('aria-label',a?tr('Kapat'):tr('Kur ve yönet'));kumeEl.setAttribute('aria-expanded',String(!!a));}
kumeEl.addEventListener('click',e=>{e.stopPropagation();sfx('place');if($('more').classList.contains('on')){$('more').classList.remove('on');kumeYaz();return;}if(open){open=false;render();return;}kumeAc(!sadeAcik);});
$('tabs').addEventListener('click',()=>{if(sadeAcik)setTimeout(()=>kumeAc(false),0);});$('map').addEventListener('pointerdown',()=>{if(sadeAcik)kumeAc(false);});
function sadeUygula(){const v=sadeMi()&&!(S&&S.cevrim);$('app').classList.toggle('sade',v);if(!v)kumeAc(false);else try{if(localStorage.getItem('muhtarZoomShut')===null)zoomTog(true);}catch(e){}}
// gün satırı kısa: saat, tarih, hava; baskın yalnız yaklaşınca
function sadeGun(){if(!S||S.diff===null||S.cevrim)return;const n=Math.max(0,S.raid-S.day),c=cal(S.day),w=WX[S.wx]||WX.gunes;DAYTXT='{saat} · '+c.g+' '+AYLAR[c.a]+' '+w[0]+(n<=5?' · ⚔️ '+tr('{0} gün',n):'');CLK='';}
{const o=render;render=function(){const A=$('app'),v=sadeMi()&&!(S&&S.cevrim);if(A.classList.contains('sade')!==v)sadeUygula();/* ortak dünyanın kendi düzeni var */o.apply(this,arguments);if(!v)return;try{A.classList.toggle('savasta',!!battle);sadeGun();const n=$('next');n.setAttribute('aria-label',n.textContent);n.textContent='⏭';const s=$('spd');s.textContent=s.textContent.replace(/\s+/g,'');
  // rehber kümedeki bir düğmeyi gösteriyorsa küme kendiliğinden açılır
  if(!sadeAcik&&!open&&!modalUp&&!$('more').classList.contains('on')&&document.querySelector('#tabs .gl'))kumeAc(true);kumeYaz();
  const g=document.getElementById('gemc');if(g&&!g.textContent.includes('🎁'))g.style.display='none';MuhtarLayout();}catch(e){hataYaz(e,'sade');}};}
{const m=menuHtml;menuHtml=function(){const h=m.apply(this,arguments);return menuStep==='ayar'?h.replace(/(<button class="mbtn alt" data-m="gfx")/,'<button class="mbtn alt" data-m="arayuz">'+(sadeMi()?tr('🧩 Arayüz: Sade'):tr('🧩 Arayüz: Klasik'))+'</button>$1'):h;};
 const c=menuClick;menuClick=function(d){if(!d||d.m!=='arayuz')return c.apply(this,arguments);sadeAyar=sadeMi()?'klasik':'sade';try{localStorage.setItem('muhtarArayuz',sadeAyar);}catch(e){}sadeUygula();sfx('place');renderMenu();render();};}
sadeUygula();try{render();}catch(e){}
