// ORIGEN — modül: taşıtların yıpranması, bakımı ve arızası. Yapılardaki "durum" düzeninin taşıt karşılığı (js/ekonomi.js wearDay/repair).
// S.x öğesinde: e.dr = durum 0–100 (yoksa 100), e.brz = 1 bozuk. Eski kayıtta alanlar yoktur: taşıt sağlam sayılır.
// Kervanda: c.bk = bu seferde bozulacağı yol noktası (0: bozulmaz), c.arz = 1 yolda onarılıyor.
const BKM=['traktor','romork','patpat','motor','kamyonet','bicer','mtraktor','drone','earaba','tramvay'],bkMot=k=>BKM.includes(k),bkAc=()=>!!S&&!S.cevrim;
const bkL=()=>S.x.filter(e=>VEH[e.k]),bkDr=e=>e.dr===undefined?100:e.dr,bkUsta=()=>(S.asg||[]).filter(a=>a.j==='f:tamirci'&&!a.hs).length;
// üretim: yarısına kadar tam, altında azalır; bozuk taşıt hiçbir şey yapmaz
let bkKat=e=>!bkAc()?1:e.brz?0:bkDr(e)>=50?1:.5+bkDr(e)/100;
const bkBedel=(e,y)=>{const c=VEH[e.k].cost,f=(100-bkDr(e))/100*(e.brz?1.25:1)*(y||1);return{wood:Math.ceil(f*(1+(c.wood||0)*.35)),gold:Math.ceil(f*(1+(c.gold||0)*(bkMot(e.k)?.22:.15)))};};
// iş günü: tarla taşıtı kışın yatar, yol aşınmayı azaltır, ıslak ve soğuk hava artırır
const bkAsin=e=>{const v=VEH[e.k],w=season(),yol=!v.mode&&rides.get(e.id)&&rides.get(e.id).road;return(bkMot(e.k)?.95:.75)*(v.mode&&w===3?.2:1)*(v.mode?1:yol?ROAD[yol.t]&&yol.t!=='toprak'?.65:.85:1.15)*(S.wx==='yagmur'||S.wx==='firtina'?1.5:1)*(w===3?1.2:1);};
function bkBoz(e,m){if(e.brz)return;e.brz=1;m.push(bkMot(e.k)?tr('🔧 {0} bozuldu: motoru tekliyor, çalışmıyor. Dokunup onar.',VEH[e.k].n):tr('🔧 {0} bozuldu: tekeri kırıldı, yolda kaldı. Dokunup onar.',VEH[e.k].n));}
const bkTam=e=>{delete e.dr;delete e.brz;};
function bkGun(m){if(!bkAc())return;const L=bkL();if(!L.length)return;
 for(const e of L)if(!e.brz){e.dr=+Math.max(0,bkDr(e)-bkAsin(e)).toFixed(2);if(e.dr<45&&Math.random()<(45-e.dr)/45*.16)bkBoz(e,m);}
 /* ustalar en kötüden başlar: tamirci her taşıta, zanaatkâr ve marangoz yalnız tahta taşıta bakar */
 const on=(g,ok)=>{for(const e of L.filter(e=>ok(e)&&bkDr(e)<92).sort((a,b)=>(b.brz|0)-(a.brz|0)||bkDr(a)-bkDr(b))){if(g<=0)break;const d=Math.min(g,100-bkDr(e));e.dr=+(bkDr(e)+d).toFixed(2);g-=d;if(e.brz&&e.dr>=60){delete e.brz;m.push(tr('🔧 Ustalar {0} aracını onardı.',VEH[e.k].n));}}};
 const n=j=>(S.asg||[]).filter(a=>a.j==='f:'+j&&!a.hs).length;on(bkUsta()*9,()=>true);on(n('zanaat')*1.5+n('marangoz')*2,e=>!bkMot(e.k));}
{const o=natureDay;natureDay=function(msg){const r=o.apply(this,arguments);try{bkGun(msg);}catch(e){hataYaz(e,'bakim');}return r;};}
// tamirci bozuk taşıtın başına gider
const bkHedef=n=>{const L=bkL().filter(e=>e.brz||bkDr(e)<92).sort((a,b)=>(b.brz|0)-(a.brz|0)||bkDr(a)-bkDr(b));return L.length?L[n%L.length]:null;};
function bkOnar(L){L=L.filter(e=>e.brz||bkDr(e)<95);if(!L.length)return;const c={wood:0,gold:0};for(const e of L){const q=bkBedel(e);c.wood+=q.wood;c.gold+=q.gold;}if(S.wood<c.wood||S.gold<c.gold){say(tr('Onarım için {0} odun, {1} altın gerekir',c.wood,c.gold));return;}S.wood-=c.wood;S.gold-=c.gold;L.forEach(bkTam);S.news=L.length>1?tr('🔧 {0} araç onarıldı.',L.length):tr('🔧 {0} onarıldı.',VEH[L[0].k].n);sfx('place');save();render();}
const bkRenk=c=>c<25?'#b02a12':c<50?'#b06a12':'#2f7a1f',bkYaz=c=>tr('{0} odun, {1} altın',c.wood,c.gold);
// ---- ekran: dokunma kartı ve araç sekmesi ----
{const o=secHtml;secHtml=function(){const h=o.apply(this,arguments),e=sec&&sec.k==='esya'&&S.x.find(q=>q.id===sec.id);if(!h||!e||!VEH[e.k]||!bkAc())return h;const c=Math.round(bkDr(e));return h+'<p style="margin:4px 0">🔧 '+tr('Durum')+': <b style="color:'+bkRenk(e.brz?0:c)+'">%'+c+'</b>'+(e.brz?' · <b>'+tr('bozuk, çalışmıyor')+'</b>':c<50?' · '+tr('gücü %{0}',Math.round(bkKat(e)*100)):'')+'</p>'+(e.brz||c<95?'<p><button data-vkr="'+e.id+'">'+tr('Onar')+' · '+bkYaz(bkBedel(e))+'</button></p>':'');};
 const t=tray;tray=function(b,k){if(tab==='arac'&&bkAc()){const L=bkL().filter(e=>e.brz||bkDr(e)<95),n=L.filter(e=>e.brz).length;if(L.length){const c={wood:0,gold:0};for(const e of L){const q=bkBedel(e);c.wood+=q.wood;c.gold+=q.gold;}k='<button class="card" data-vkr="hepsi"><span class="ico">🔧</span><b>'+tr('Hepsini onar')+'</b><small>'+bkYaz(c)+'</small><em>'+(n?tr('{0} bozuk',n):tr('{0} yıpranmış',L.length))+'</em></button>'+k;}}return t.call(this,b,k);};
 const d_=devClick;devClick=function(d){if(d.vkr===undefined)return d_.apply(this,arguments);bkOnar(d.vkr==='hepsi'?bkL():S.x.filter(e=>e.id===+d.vkr));return true;};}
// bozuk aracın üstünde küçük işaret
{const o=cutMarks;cutMarks=function(){o();if(!S||!bkAc()||battle||menuStep||cam.z<.3)return;for(const e of S.x)if(e.brz&&VEH[e.k]&&!(KS.on&&KS.ar===e.id)){const r=tsYer(e),s=scr(r.x,r.y,46);if(s.ok){g.font='20px sans-serif';g.textAlign='center';g.fillText('🔧',s.x,s.y);}}};}
// ---- kişi kipi: kötü taşıt yavaştır, sürdükçe yıpranır, yolda bozulabilir; oyuncu kendi eliyle yarı masrafa onarır ----
{const o=ksBiHiz;ksBiHiz=function(){const v=o.apply(this,arguments),e=KS.bi==='a'&&ksAr();return e&&bkAc()?v*(.6+.4*Math.min(1,bkDr(e)/50)):v;};
 const t=ksTik;ksTik=function(dt){const y0=KS.yol,r=t.apply(this,arguments);if(!KS.on||KS.bi!=='a'||!bkAc())return r;const e=ksAr();if(!e)return r;const a=Math.max(0,KS.yol-y0)/2600*(speedOn(KS.x,KS.y)>1?1:1.6);if(!a)return r;e.dr=Math.max(0,bkDr(e)-a);if(e.dr<40&&Math.random()<a*(40-e.dr)/40*.35){const m=[];bkBoz(e,m);tsIn();sfx('lose');say(m[0]);}return r;};
 const el=(e)=>{const c=bkBedel(e,.5),o=S.oy,q=c.wood-Math.min(c.wood,o.c.odun);if(S.wood<q||S.gold<c.gold){say(tr('Onarım için {0} odun, {1} altın gerekir',c.wood,c.gold));return;}ksBaslat('is',5,'cekic',()=>{const w=Math.min(c.wood,o.c.odun);if(S.wood<c.wood-w||S.gold<c.gold)return;o.c.odun-=w;S.wood-=c.wood-w;S.gold-=c.gold;bkTam(e);sfx('win');say(tr('🔧 {0} yeniden sağlam.',VEH[e.k].n));save();},{alet:'hammer'});};
 const k=ksEt;ksEt=function(){k.apply(this,arguments);if(!KS.on||KS.is||KS.bi||KS.at||KS.teh||!bkAc()||KS.su||kab())return KS.et;let a=null,ad=66;for(const q of S.x){if(!TST[q.k])continue;const p=tsYer(q),d=Math.hypot(p.x-KS.x,p.y-KS.y);if(d<ad){ad=d;a=q;}}if(!a||!a.brz&&bkDr(a)>=70)return KS.et;
  const L=KS.et.filter(q=>!(a.brz&&q.id==='sur')),c=bkBedel(a,.5);L.push({d:ad*.45+(a.brz?-1:6),id:'tonar',ic:'🔧',ad:tr('Onar: {0}',VEH[a.k].n)+' ('+bkYaz(c)+')',f:()=>el(a)});return KS.et=L.sort((x,y)=>x.d-y.d).slice(0,4);};
 const b=tsBin;tsBin=function(e){if(e.brz&&bkAc()){say(tr('🔧 {0} bozuk: önce onar.',VEH[e.k].n));return;}return b.apply(this,arguments);};}
// ---- kervan: arabalı kervan uzun yolda bozulabilir; yük kaybolmaz, yalnız gecikir. Tamirci ya da araba ustası olasılığı düşürür ----
const bkKr=c=>c.k==='o'&&!c.dv&&['kagni','atarabasi','kamyonet'].includes(c.t),bkKrOl=()=>bkUsta()||count('arabaev')||(S.asg||[]).some(a=>a.j==='f:marangoz')?.06:grc()?.22:.15;
{const o=krAdim;krAdim=function(c,dt,g_){if(!bkAc()||!bkKr(c))return o.apply(this,arguments);if(c.bk===undefined){const R=krYol(c.a,c.b);c.bk=R&&Math.random()<bkKrOl()?Math.round(R.L*(.25+Math.random()*.5)):0;}
  const r=o.apply(this,arguments);if(c.arz&&c.s!=='mola')delete c.arz;if(c.bk>0&&!c.dn&&c.s==='yol'&&c.p>=c.bk){c.bk=0;c.arz=1;c.s='mola';c.w=26;if(!battle)say(c.t==='kamyonet'?tr('🔧 Kervanının kamyonu yolda bozuldu; onarıp devam edecekler.'):tr('🔧 Kervanının tekeri kırıldı; onarıp devam edecekler.'));}return r;};}
// ---- çizim: tahta arabada kırılan teker yerde, motorluda kaputtan duman ----
function bakimCiz(R){if(!S||!bkAc()||battle)return;let n=0;for(const e of S.x){if(!e.brz||!VEH[e.k]||n>=12)continue;const p=tsYer(e);if(Math.hypot(p.x-cam.x,p.y-cam.y)>1500/Math.max(.35,cam.z))continue;n++;
  if(bkMot(e.k)){if(cam.z<.4)continue;for(let j=0;j<4;j++){const f=(time*.35+j/4+e.id*.17)%1,o=R.duman('bk'+e.id+'_'+j,j%2?'#3d3a37':'#55504b');o.position.set(p.x+(p.d||1)*26+f*22,26+f*85,p.y+8);o.scale.setScalar(26+f*58);o.material.opacity=.95*Math.min(1,f*5)*(1-f);}}
  else{const o=R.use('bkt:'+e.id,()=>{const{T,kd,cyl,KK}=R,gr=new T.Group(),h=kd(new T.Mesh(new T.TorusGeometry(8.6,1.3,6,20),new T.MeshStandardMaterial({color:'#6a4526',roughness:.9})),KK.TAHTA);h.rotation.x=Math.PI/2;gr.add(h);gr.add(kd(cyl(2,2,2.6,'#54361e',0,0,0,10),KK.TAHTA));for(let i=0;i<3;i++){const s=kd(cyl(.7,.7,16.4,'#7a5230',0,0,0,6),KK.TAHTA);s.rotation.set(Math.PI/2,0,i*Math.PI/3);gr.add(s);}return gr;});o.position.set(p.x+2,1.4,p.y+36);o.rotation.y=e.id;}}}
{const o=helpHtml;helpHtml=function(){return o.apply(this,arguments)+'<p><b>🔧 '+tr('Araç bakımı')+':</b> '+tr('Taşıtlar çalıştıkça, en çok da yağmurda ve yolsuz yerde yıpranır. Durumu yarının altına düşen taşıt az iş yapar, sonra bozulur ve durur. Taşıta dokunup onar ya da Araçlar sekmesinden hepsini onar. Tamirci bütün taşıtlara, zanaatkâr ve marangoz tahta arabalara kendiliğinden bakar.')+'</p>';};}
