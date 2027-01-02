// ORIGEN — modül: arayuz (tools/split_modules.js ile index.html ana betiğinden bölündü; yükleme sırası: cekirdek → ekonomi → rakipler → diplomasi → savas → cizim → arayuz)

// ---- yerleştirme ----
const near=(x,y,p,dx,dy)=>Math.abs(x-p.x)<dx&&Math.abs(y-p.y)<dy;
function spot(k,x,y){x=Math.round(x/10)*10;y=Math.round(y/10)*10;if(GEOV===3&&(k==='balikci'||k==='ordek')){const q=c3Sahil(x,y,k==='balikci'?1:0);return q&&q.d<900?{x:q.x,y:q.y}:{x:-9e5,y:0};}if(k==='balikci')y=Math.round(cy(x))-36;if(k==='ordek')y=Math.round(cy(x));return{x,y};}
function valid(k,x,y,r){/* r: açı (js/dondur.js) */
 if(GEOV===3&&k==='balikci')return x>X0+100&&!bridged(x,y)&&!wetAt(x,y)&&!S.x.some(e=>Math.hypot(e.x-x,e.y-y)<34);if(k==='balikci')return x>X0+100&&x<1300&&!nearBridge(x)&&!S.x.some(e=>Math.hypot(e.x-x,e.y-y)<34);
 if(k==='ordek')return x>X0+60&&x<1330&&!nearBridge(x)&&!S.x.some(e=>Math.hypot(e.x-x,e.y-y)<24);
 if(x<X0+100||x>X1-100||y<Y0+140||y>Y1-80||!seen(x,y)||!land(x,y)||onMount(x,y,60)||lakeHit(x,y,B[k]||k==='hall')||(GEOV===3?c3Yak(x,y,B[k]||k==='hall'?52:18)||c3Bat(x,y):Math.abs(x-riverX(y))<120||x<1440&&Math.abs(y-cy(x))<(B[k]||k==='hall'?70:52))||RPOS.some(r=>Math.hypot(x-r.x,y-r.y)<300))return false;
 const b=S.b.map((_,i)=>slot(i)).concat((S.cons||[]).map(c=>({x:c.x,y:c.y,r:c.r})));if(k!=='hall')b.push(hallPos());const yk=(p,w,h)=>{if(!p.r)return near(x,y,p,w,h);const q=dondYar(p.r,62,44);return near(x,y,p,w+q[0]-62,h+q[1]-44);},[bx,by]=dondYar(r,62,44),ex=bx-62,ey=by-44;
 if(WALLS[k]){const v=r===undefined?vertical(x):r===2;return!b.some(p=>yk(p,v?70:105,v?80:45))&&!S.x.some(e=>e.k in WALLS&&near(x,y,e,v&&e.v?26:60,v&&e.v?80:e.v||v?40:24));}
 if(B[k]&&B[k].near&&!(B[k].near==='*'?OCT.some(t=>ocakOK(t)&&resNear(t,{x,y},300)):resNear(B[k].near,{x,y},300)))return false;
 if((B[k]||k==='hall')&&(resBlock(x,y)||!inB(x,y,forBox())&&woody(x,y)))return false;
 if(B[k]||k==='hall')return!b.some(p=>yk(p,124+ex,88+ey))&&!(k!=='hall'&&yk(hallPos(),140+ex,98+ey))&&!near(x,y,WELL,80+ex,55+ey)&&!near(x,y,OVEN,85+ex,60+ey)&&!graveHit(x,y)&&!S.x.some(e=>!mobileU(e)&&near(x,y,e,(e.k in WALLS?(e.v?70:105):66)+ex,(e.k in WALLS?(e.v?80:45):42)+ey));
 return!b.some(p=>yk(p,58,32))&&!near(x,y,WELL,30,22)&&!near(x,y,OVEN,34,26)&&(k==='muhtar'||!S.x.some(e=>Math.hypot(e.x-x,e.y-y)<28));
}
let undo=null,undoTimer=0,pick=null,ghost=null,drag=null,noClick=false,info=false,msg='',msgTimer=0;
function say(t){msg=t;clearTimeout(msgTimer);msgTimer=setTimeout(()=>{msg='';banner();},2600);banner();}
// ---- taşıma ve silme ----
function hitObj(x,y){
 // önce binalar: işçiler binaların önünde dolaştığı için onlara basınca bina seçilmeli
 for(let i=S.b.length-1;i>=0;i--){const q=slot(i);if(near(x,y+20,q,58,52))return{kind:'b',i};}
 if(near(x,y+20,hallPos(),60,58))return{kind:'hall'};
 if(near(x,y,WELL,30,34))return{kind:'well'};
 if(near(x,y,OVEN,34,30))return{kind:'oven'};
 let best=null,bd=30;
 for(const e of S.x){if(VEH[e.k]){const r=ridePos(e);if(near(x,y+20,r,48,36))return{kind:'x',id:e.id};continue;}if(e.k in WALLS){if(near(x,y,e,e.v?22:56,e.v?56:22))return{kind:'x',id:e.id};continue;}
  const w=walkers.find(a=>a.id==='x'+e.id),d=Math.min(Math.hypot(x-e.x,y-e.y+8),w?Math.hypot(x-w.x,y-w.y+18):1e9);if(d<bd){bd=d;best={kind:'x',id:e.id};}}
 const m=walkers.find(a=>a.id==='m');if(m&&Math.hypot(x-m.x,y-m.y+22)<Math.min(bd,30))return{kind:'muhtar'};
 if(best)return best;
 for(let i=S.roads.length-1;i>=0;i--)if(segDist(x,y,S.roads[i])<ROAD[S.roads[i].t].w*.8)return{kind:'road',i};
 return null;
}
const entOf=o=>S.x.find(e=>e.id===o.id);
const keyOf=o=>o.kind==='b'?S.b[o.i]:o.kind==='x'?entOf(o).k:o.kind;
const objName=o=>o.kind==='road'?ROAD[S.roads[o.i].t].n:o.kind==='well'?tr('Kuyu'):o.kind==='oven'?tr('Tandır'):nameOf(keyOf(o));
function posOf(o){if(o.kind==='b')return slot(o.i);if(o.kind==='x'){const e=entOf(o);return{x:e.x,y:e.y};}if(o.kind==='road'){const r=S.roads[o.i];return{x:(r.a[0]+r.b[0])/2,y:(r.a[1]+r.b[1])/2};}
 const a=o.kind==='hall'?S.hall:o.kind==='well'?S.well:o.kind==='oven'?S.oven:S.m;return{x:a[0],y:a[1]};}
function setPos(o,x,y){const yn=(a)=>a&&a[2]?[x,y,a[2]]:[x,y];if(o.kind==='b')S.p[o.i]=yn(S.p[o.i]);else if(o.kind==='x'){const e=entOf(o);e.x=x;e.y=y;}else if(o.kind==='road'){const r=S.roads[o.i],c=posOf(o),dx=Math.round(x-c.x),dy=Math.round(y-c.y);r.a=[r.a[0]+dx,r.a[1]+dy];r.b=[r.b[0]+dx,r.b[1]+dy];}
 else if(o.kind==='hall')S.hall=yn(S.hall);else if(o.kind==='well')S.well=yn(S.well);else if(o.kind==='oven')S.oven=yn(S.oven);else S.m=[x,y];}
function remember(before){undo=before;clearTimeout(undoTimer);undoTimer=setTimeout(()=>{undo=null;banner();},6000);}
function moveObj(o,x,y){
 if(S.dec!==null||battle){say(tr('Önce karar ver'));return false;}
 const before=JSON.stringify(S),old=posOf(o);
 if(o.kind==='road'){setPos(o,x,y);remember(before);save();render();return true;}
 const k=keyOf(o),vk=o.kind==='well'||o.kind==='oven'?'muhtar':k;
 const kb=o.kind==='b'?bk(o.i):null;setPos(o,9e6,9e6);const q=spot(vk,x,y),ok=valid(vk,q.x,q.y,dondAl(o));
 if(!ok){setPos(o,old.x,old.y);say(k==='balikci'?tr('Balıkçı çay kıyısında durur'):k==='ordek'?tr('Ördek çayda yüzer'):fitWhy(vk,q.x,q.y));return false;}
 if(B[vk])nudgeUnits(q.x,q.y);
 setPos(o,q.x,q.y);if(kb){const nk=bk(o.i);if(nk!==kb)for(const m of[S.bt,S.rec,S.ocp])if(m&&kb in m){m[nk]=m[kb];delete m[kb];}}if(o.kind==='x'){const e=entOf(o);if(e.k in WALLS&&!e.dv)e.v=vertical(e.x);}
 remember(before);msg='';save();render();return true;
}
function removeObj(o){
 if(S.dec!==null||battle){say(tr('Önce karar ver'));return;}
 const before=JSON.stringify(S),back=(cost,f)=>{for(const[r,v]of Object.entries(cost))S[r]+=Math.floor(v*f);};
 if(o.kind==='road'){const r=S.roads[o.i],n=Math.ceil(roadLen(r)/100);back(ROAD[r.t].cost,n*.5);S.roads.splice(o.i,1);}
 else if(o.kind==='b'){back(costOf(S.b[o.i]),.5);S.b.splice(o.i,1);S.lv.splice(o.i,1);S.p.splice(o.i,1);S.age.splice(o.i,1);if(S.cond)S.cond.splice(o.i,1);
  for(const a of S.asg||[])if(a.j[0]==='b'){const i=+a.j.slice(1);if(i===o.i)a.j='f:topla';else if(i>o.i)a.j='b'+(i-1);}
  S.upq=(S.upq||[]).filter(u=>u.i!==o.i).map(u=>u.i>o.i?{...u,i:u.i-1}:u);} // yıkılan iş yerinin çalışanı serbest işe geçer
 else if(o.kind==='x'){const e=entOf(o);back(costOf(e.k),.5);S.x.splice(S.x.indexOf(e),1);if(PEOPLE.includes(e.k))S.pop--;if(GUARDS.includes(e.k))S.guards--;}
 else return;
 sel=null;remember(before);save();render();
}
function stopEdit(){edit=false;uzunT=false;sel=null;dragObj=null;ghost=null;render();}
function build(k){ // boş bir yere kendiliğinden kur
 for(let i=0;i<30;i++){const o=oldSlot(i),s=spot(k,o.x,o.y);/* yuvarlanmış konum denenir: yoksa kaya kıyısında sessizce kilitlenir */if(valid(k,s.x,s.y))return place(k,s.x,s.y);}
 // eski yerler doluysa köyün çevresinde halka halka boş yer ara (ocaklar damarın yanında)
 const c=B[k]&&B[k].near?(S.res||[]).filter(q=>B[k].near==='*'?ocakOK(q.t):q.t===B[k].near).sort((a,b)=>Math.hypot(a.x-HOME.x,a.y-HOME.y)-Math.hypot(b.x-HOME.x,b.y-HOME.y)).map(q=>({x:q.x,y:q.y})):[{x:HOME.x,y:HOME.y-60}];
 for(const o of c.slice(0,4))for(let r=B[k]&&B[k].near?110:120;r<(cag()?4200:1200);r+=60)for(let a=0;a<6.28;a+=Math.max(.12,60/r)){const s=spot(k,o.x+Math.cos(a)*r*1.2,o.y+Math.sin(a)*r*.85);if(valid(k,s.x,s.y))return place(k,s.x,s.y);}
 say(tr('Uygun yer bulunamadı: haritada elle yer seç'));return false;
}
const upCost=i=>{const k=S.b[i],L=lvOf(i),c={wood:Math.ceil(B[k].o*.8*L)+6*L,gold:Math.ceil(B[k].a*L)+12*L*L};return c;};
const upWhy=i=>{if(S.cevrim)return'-';const L=lvOf(i);if((S.upq||[]).some(u=>u.i===i))return tr('Yükseltme sürüyor');if(L>=MAXLV)return tr('En yüksek seviye');if(L>=maxLevel())return tr('Çağ {0} gerekiyor',L);for(const[r,v]of Object.entries(upCost(i)))if(S[r]<v)return tr('{0} {1} gerekiyor',v,RES[r]);return'';};
function upgrade(i){
 if(battle||S.dec!==null||!S.b[i])return;const r=upWhy(i);if(r){say(r);return;}
 const prev=JSON.stringify(S);for(const[res,v]of Object.entries(upCost(i)))S[res]-=v;const d=upTime(i);S.upq.push({i,end:gt()+d,tot:d});
 S.news='';remember(prev);save();render();
}
const LVNAME=['',tr('Eski usul'),tr('Taş işçiliği'),tr('Elektrikli'),tr('Modern'),tr('Teknolojik')],lvn=(k,L)=>k==='ev'&&L>1&&L>evCap()?tr('Sağlamlaştırılmış'):LVNAME[L];
function gainText(k,L){// 1 eklenti bu fonksiyonda birleşti
const gainText$0=(k,L)=>{const m=mult(L),r=v=>Math.round(v*m),G=B[k]&&B[k].gen;
 if(G)return tr('{0}/gün',[G.food?tr('{0} erzak',r(G.food)):'',G.gold?tr('{0} altın',r(G.gold)):'',G.happy?tr('mutluluk +')+G.happy:''].filter(Boolean).join(', '));if(k==='uzay')return tr('roket rampası');if(k==='liman')return(2+2*(L-1))+tr(' gemilik filo');
 return k==='silahhane'?tr('geliştirmeler %{0} daha hızlı',(L-1)*25):k==='ev'?tr('{0} kişilik',4+2*(L-1)):k==='kulube'?tr('{0} bekçi barındırır',4+2*(L-1)):k==='tarla'?tr('yaz hasadı {0} buğday',r(38)):k==='bostan'?tr('{0} sebze/gün',r(5)):k==='meyve'?tr('{0} meyve/gün',r(4)):k==='oduncu'?tr('{0} odun/gün',r(9)):k==='ahir'?tr('{0} süt, {1} yumurta',r(4),r(4)):k==='degirmen'||k==='ekmek'?tr('{0} işleme',r(12)):k==='pazar'?tr('{0} satış/gün',r(12)):k==='cesme'?tr('mutluluk +')+L:k==='saglik'?tr('mutluluk +{0}, salgın koruması',L):k==='kiler'?tr('bozulma -%50, ambar +150'):k==='kahve'||k==='okul'?tr('mutluluk +')+(L+1):k==='cami'?tr('mutluluk +')+(L+2):B[k].depo?tr('üretim +%{0}',25+10*(L-1)):k==='sera'?tr('{0} sebze/gün',r(10)):k==='gunes'?tr('{0} altın/gün',r(10)):k==='ruzgar'?tr('{0} altın/gün',r(18)):k==='mandira'?tr('süt satışı {0}',r(20)):k==='samanlik'?tr('kışlık yem'):tr('kapasite x')+m;};
const gainText$1=(k,L)=>{if(k==='atolye'||k==='isleme')return tr('günde {0} parti üretim',mult(L));if(k==='arastirma')return tr('+{0} araştırma puanı/gün',Math.round(2*mult(L)));return gainText$0(k,L);};
return gainText$1(...arguments);}
function upHtml(i){// 1 eklenti bu fonksiyonda birleşti
const upHtml$0=(i)=>{let h=upHtml0(i)+repHtml(i);if(S.b[i]==='ocak'){const t=ocakType(i);h+=tr('<p>⛏ İşlediği damar: <b>{0}</b> <small>· en yakın damarı işler; başka maden için o damarın yanına kur</small></p>',t?RES[t]:tr('yok (yakında uygun damar kalmadı)'));}if(S.b[i]==='liman')h+=harborHtml();if(S.b[i]==='kulube')h+=trainHtml();if(S.b[i]==='uzay'&&erkenF())h+=sefHtml();else if(S.b[i]==='uzay'&&S.over!=='stars')h+=tr('<p><b>🚀 Roket rampada.</b> Fırlatma için 800 altın ve 200 odun yakıt gerekir. Mağaradan başlayan yolculuğun son adımı.</p><button class="choice" data-act="launch" {0}><b>🚀 Roketi yıldızlara fırlat</b></button>',S.gold<800||S.wood<200?'disabled':'');const u=S.upq.find(u=>u.i===i);if(u)h+=tr('{0}<button class="choice" data-rush="u:{1}">⚡ Hemen bitir · {2} altın</button>',pbar(1-wleft(u)/u.tot,tr('⏳ Yükseltme sürüyor: <b>{0} sn</b>',Math.ceil(wleft(u)))),i,rushCost(wleft(u)));if(S.b[i]==='silahhane'||S.b[i]==='kulube')h+=armHtml()+kislaHtml(i);return h;};
const upHtml$1=(i)=>{let h=upHtml$0(i);const k=S.b[i];S.mal??={};S.gauto??={};S.gsat??={};
 const x=k==='ambar'?ambarHtml():k==='ocak'?ocakHtml(i):k==='atolye'||k==='isleme'?recHtml(i):k==='pazar'?pazarHtml():k==='barinak'||k==='ahir'?barinakHtml():k==='tarla'||k==='bostan'||k==='meyve'?tarlaHtml():k==='arastirma'?aragHtml(i):'';
 return h+modHtml(i)+x;};
return upHtml$1(...arguments);}
function upHtml0(i){const k=S.b[i],L=lvOf(i),r=upWhy(i);
 return tr('<div class="row"><b>{0} · Seviye {1} ({2})</b><button data-act="upclose">Kapat ✕</button></div><p>Şimdi: {3}{4}</p>{5}',B[k].n,L,lvn(k,L),gainText(k,L),L<MAXLV?tr('<br>Seviye {0} ({1}): <b>{2}</b>',L+1,lvn(k,L+1),gainText(k,L+1)):'',L<MAXLV?tr('<button class="choice" data-up="{0}" {1}><b>⬆ Yükselt</b> <small>({2}){3}</small></button>',i,r?'disabled':'',Object.entries(upCost(i)).map(([a,v])=>v+' '+RES[a]).join(', '),r?' · '+r:''):tr('<p><b>★ En yüksek seviyede.</b></p>'));}
function takeBack(){if(!undo||battle)return;S=JSON.parse(undo);undo=null;pick=null;sel=null;roadStart=null;save();render();}
const MANY=k=>k in ANIMALS||k==='agac'||k in WALLS||k==='barikat';
function cancelPick(){pick=null;ghost=null;drag=null;roadStart=null;render();}
// Eylem düğmeleri (vazgeç, bitti, geri al, döndür, sil) sağ altta küçük yuvarlaklardır; oyun alanını kapatmaz. Geri al'ın çevresindeki halka kalan süredir.
const eylEl=document.createElement('div');eylEl.id='eyl';$('app').appendChild(eylEl);
{const c=document.createElement('style');c.textContent=`#eyl{position:absolute;right:calc(8px + var(--sr));bottom:calc(74px + var(--sb));display:none;flex-direction:row-reverse;gap:8px;z-index:31}
#app.sade #eyl{right:calc(184px + var(--sr));bottom:calc(7px + var(--sb))}#app.sade.savasta #eyl{display:none!important}
#eyl button{position:relative;width:48px;height:48px;min-width:48px;padding:0;border-radius:50%;font-size:21px;line-height:1;font-weight:800;background:#1d140bcc;color:#fff3d6;border:0;box-shadow:none}#eyl [data-act=cancel],#eyl [data-act=del]{background:#a83a2ae6}#eyl [data-act=done]{background:#2f7d3ce6}
#eyl svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);pointer-events:none}#eyl circle{fill:none;stroke:#ffd23f;stroke-width:3;stroke-dasharray:138.3;animation:eylh 6s linear forwards}@keyframes eylh{to{stroke-dashoffset:138.3}}
#app.eylem #news{visibility:hidden}#app:has(#eyl button) #news{max-width:calc(100% - 330px - var(--sl) - var(--sr))}#app.titlemode #eyl,#app.picking #eyl,#app.kacik #eyl{display:none!important}
#hint{left:calc(10px + var(--sl))!important;top:auto!important;bottom:calc(10px + var(--sb));transform:none!important;max-width:44%;white-space:normal!important;background:#1d140bb8!important;color:#fff3d6;border:0!important;border-radius:10px;padding:5px 10px!important;font-size:12.5px!important;line-height:1.25;pointer-events:none;z-index:30}`;document.head.appendChild(c);}
let eylI='',eylU=null,ipK='',ipB=0,ipT=0,ipN={};try{ipN=JSON.parse(localStorage.getItem('muhtarIpucu'))||{};}catch(e){}
// kullanım ipucu: her tür yalnız ilk üç seferde ve üç saniye görünür
function ipucu(tur,k,t){if(k!==ipK){ipK=k;ipB=0;if((ipN[tur]||0)<3){ipN[tur]=(ipN[tur]||0)+1;try{localStorage.setItem('muhtarIpucu',JSON.stringify(ipN));}catch(e){}ipB=performance.now()+3000;clearTimeout(ipT);ipT=setTimeout(banner,3050);}}return performance.now()<ipB?t:'';}
function banner(){
 const el=$('hint'),L=[],u=undo&&!battle&&S.dec===null;let t='';
 if(edit){t=ipucu('t','e'+(sel?1:0),sel?tr('{0}: sürükle, ⟳ ile döndür',objName(sel)):tr('Taşımak istediğini basılı tutup sürükle'));L.push(['done','✓',tr('Bitti')]);if(sel&&['b','x','road'].includes(sel.kind))L.push(['del','🗑',tr('Sil')]);}
 else if(isRoad(pick)){t=ipucu('y'+(roadStart?1:0),'y'+pick+(roadStart?1:0),nameOf(pick)+(roadStart?tr(': devam noktasına dokun'):tr(': başlangıca dokun')));L.push(['cancel','✓',tr('Bitti')]);}
 else if(pick){t=ipucu('k','k'+pick,nameOf(pick)+(MANY(pick)?tr(': dokundukça koyulur ya da sürükleyip bırak'):tr(': yerine dokun ya da sürükleyip bırak')));L.push(['cancel','✕',tr('Vazgeç')]);}
 else ipK='';
 if(dondDugme()&&(pick||edit||u))L.push(['turn','⟳',tr('Döndür')]);
 if(u)L.push(['undo','↩',tr('Geri al')]);
 const z=msg||t;el.innerHTML=z?tkH('<span>'+z+'</span>'):'';el.style.display=z&&!eraOpen?'flex':'none';
 const im=L.map(q=>q[0]+q[1]).join();if(im!==eylI||u&&undo!==eylU){eylI=im;eylU=u?undo:null;eylEl.innerHTML=L.map(([a,e,n])=>'<button data-act="'+a+'" aria-label="'+n+'" title="'+n+'">'+(a==='undo'?'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22"/></svg>':'')+e+'</button>').join('');}
 eylEl.style.display=L.length&&!eraOpen?'flex':'none';$('app').classList.toggle('eylem',!!(z||pick||edit));
}
const vertical=x=>{const b=villageBox();return x<b.x1+10||x>b.x2-10;};
function todo(k){return S.x.filter(e=>e.k===k&&e.q<1);}
function site(e){const list=todo(e.k==='kazici'?'hendek':'cit');const i=S.x.filter(a=>a.k===e.k).indexOf(e);return list[i]||null;}
function wall(k,x,y,v,q){
 g.save();g.translate(x,y);if(v)g.rotate(Math.PI/2);const L=100,done=-50+L*q;
 if(q<1){g.setLineDash([7,6]);g.strokeStyle='#ffffffaa';g.lineWidth=2;g.strokeRect(-52,-14,104,28);g.setLineDash([]);}
 if(q>0){if(k==='hendek'){rect(-50,-15,L*q,30,'#8a6b40',9);rect(-46,-10,Math.max(0,L*q-8),20,'#3b2a18',7);rect(-44,-4,Math.max(0,L*q-12),10,'#241709',5);for(let i=-44;i<done-4;i+=11)oval(i,-17+(i%3),5,3,'#a5825a');}
  else{for(let i=-48;i<=done;i+=24)line(i,9,i,-15,4.5,'#5d4127');for(const h of [-11,-3,5]){line(-48,h,done,h,1.6,'#c3c8cc');for(let i=-42;i<done-3;i+=10){line(i-2.5,h-3,i+2.5,h+3,1.3,'#e3e7ea');line(i+2.5,h-3,i-2.5,h+3,1.3,'#e3e7ea');}}}}
 g.restore();
}
// kayıttaki sayılarla yerleşimleri eşle
function sync(){
 S.lv??=[];while(S.lv.length<S.b.length)S.lv.push(1);S.lv.length=S.b.length;
 while(S.p.length<S.b.length){const s=oldSlot(S.p.length);S.p.push([s.x,s.y]);}
 let gs=S.x.filter(e=>GUARDS.includes(e.k));
 while(gs.length>S.guards){const e=gs.pop();S.x.splice(S.x.indexOf(e),1);}
 for(let n=gs.length;n<S.guards;n++)S.x.push({k:'korucu',x:HOME.x-190+(n%6)*75,y:HOME.y-85+Math.floor(n/6)*135,id:++S.nid});
 const pp=S.x.filter(e=>PEOPLE.includes(e.k));
 while(pp.length&&S.guards+pp.length>S.pop){const e=pp.pop();S.x.splice(S.x.indexOf(e),1);}
}

// ---- arayüz ----
const delta=k=>{const v=S.dl&&S.dl[k];return v?'<i class="'+(v>0?'up':'dn')+'">'+(v>0?'+':'')+v+'</i>':'';};
function warnText(){const w=[];if(S.dl&&S.dl.food<0&&S.food/-S.dl.food<6)w.push(tr('⚠️ Erzak ~{0} gün yeter',Math.floor(S.food/-S.dl.food)));if(season()===2&&S.wood<heat()*10)w.push(tr('⚠️ Kış için odun az'));if(season()===3&&S.wood<heat()*3)w.push(tr('⚠️ Odun bitiyor'));if(S.happy<35)w.push(tr('⚠️ Köy mutsuz'));return w.map(t=>'<span>'+t+'</span>').join('');}
function helpHtml(){return tr('<div class="row"><b>❓ Nasıl oynanır</b><button data-act="help">Kapat ✕</button></div><p><b>Amaç:</b> Köyünü büyüt, baskınları püskürt ve 10 komşu köyün hepsini muhtarlığına bağla.</p><p><b>Zaman:</b> Gün kendiliğinden geçer (gündüz 06:30-18:00 tam 5 dakika sürer, gece 18:00-06:30 arası 8 kat hızlı geçer (ayarlardan kapatılabilir); yıl 365 gün, mevsimler aylara göre: Mart-Mayıs ilkbahar, Haziran-Ağustos yaz, Eylül-Kasım sonbahar, Aralık-Şubat kış). Sağ alttaki düğme ya da boşluk tuşu durdurur, hızlandırır. Menü ya da pencere açıkken zaman durur. Gece 22:00-06:00 arası herkes uyurken zaman 8 kat hızlı geçer (🌙⏩); ana menüden kapatılabilir.</p><p><b>Günün işi:</b> Her sabah küçük bir iş verilir (görev kartının altında 📅). Yarın akşama kadar bitirirsen altın ve puan kazanırsın; üst üste üç gün bitirince sürpriz sandık açılır.</p><p><b>Orman ve yer:</b> Köyün çevresindeki korulara ve kayalıklara bina kurulamaz. Oduncular en yakın ağaçları keser; bir koruya ya da kayaya dokunursan köylüler ertesi sabah orayı temizler (birkaç erzak yerler), yer açılır. Kesilen ağaçların yerine köyden uzakta yeni fidanlar biter; tükenen taş ve maden damarının yerine başka yerde yenisi çıkar.</p><p><b>🌫 Keşif sisi:</b> Yeni oyunda haritanın yalnız köyünün çevresi, Büyük Çarşı ve çarşı yolu açıktır; uzaklar sisle örtülüdür (komşular, göller, dağlar görünür ama soluk). Sisli yere bina kurulmaz. Sisteki komşu köylerin yalnız adı bilinir; nüfusu, savaşçısı ve çağı köyün çevresi keşfedilince görünür. Sisi açmak için bir köylüyü <b>kâşif</b> yap (ilk çağlarda adı <b>İzci</b>): <b>Köy</b> sekmesi › <b>👷 Görevler</b> › köylünün yanındaki <b>Değiştir</b> › <b>İzci/Kâşif</b>. Daha kısası: <b>Köy</b> sekmesindeki <b>🧭 Keşif</b> kartı, Köy bilgisi paneli ya da keşfedilmemiş bir komşu köye dokununca çıkan <b>🧭 Kâşif gönder</b> düğmesi. Kâşif her gün bir bölge açar, bazen ❓ iz bulur; avcılar da ara sıra açar. Uzak dağ eteklerindeki madenler keşifle bulunur. Sisi istemezsen yeni oyun sihirbazında (4. adım), ana menüde ya da Köy bilgisi panelinde kapatabilirsin.</p><p><b>Keşif:</b> Köyün çevresinde ara sıra ❓ işaretleri belirir. Dokununca ne olduğu ortaya çıkar: sandık, kalıntı, pınar, define haritası, bazen de haydut pususu.</p><p><b>Birlik:</b> Müttefik bir komşuyla ilişkin +50 ve üstündeyse, çağın da onlarınkinden geri değilse, elçiyle birlik önerip savaşmadan kendine bağlayabilirsin.</p><p><b>Kurmak:</b> Alttaki sekmelerden bir karta dokun, sonra haritada yere dokun (ya da kartı yukarı sürükle). Binaya dokununca yükseltebilirsin. ✋ Taşı’ya bas, sonra taşımak istediğini basılı tutup sürükle; halka yeşilse bırak. Seçip yeni yerine dokunarak da taşıyabilir ya da silebilirsin.</p><p><b>Erzak:</b> Herkes günde 1 erzak yer. Tarla yazın bol hasat verir, kışın boştur. Sebze, meyve, süt, balık ve yumurta bozulur. <b>Teknoloji ağacı</b> (Köy › 🔬 Araştırma ya da Araştırma ve eğitim merkezi): 13 dalda yüzü aşkın buluş; her birinin puanı, altını, bazen madeni, önceki buluşları ve çağı vardır. Sıraya 6 buluş koyabilirsin; 🤖 danışman sıra boşken en ucuzunu seçer. Çağ atlamak için yeterli buluş ve çağın çığır açan buluşu gerekir. Her çağ geçişi 📖 Medeniyet hikâyesine yazılır. <b>Tesisler:</b> Ham madde ve işleme tesisi (külçe, kereste, tuğla, cam, çelik) ve Atölye (dokuma, deri, marangoz, demirci, seramik, alet, silah, makine, elektronik) tarifle üretir; tesise dokun, tarif seç. Alet ve makine üretimi, silah ordu gücünü, giysi ve mobilya mutluluğu artırır; fazlası Ticaret merkezinde (pazar) satılır. Maden ocağında hangi madeni çıkaracağını seçebilirsin. Binalar yıkılmadan 🔧 Geliştir ile çağın mimarisine yükselir. <b>Ürün ambarı</b> bütün ürünleri ve kileri tek yerde saklar: üretimi artırır, bozulmayı azaltır, ambar yerini büyütür. Benzer yapılar birleşti: tek <b>Maden ocağı</b> yanındaki taş, demir, bakır, kalay, kömür, altın ya da değerli taş damarını işler; bütün madenler ve değerli taşlar <b>Maden ve hazine deposu</b>nda toplanır; kümes, ağıl, büyük ahır ve samanlık tek <b>Hayvan barınağı</b>dır; ordu evi, silahhane, okçu yurdu, süvari tavlası ve kuşatma atölyesi tek <b>Kışla</b>dır (bölümleri kışla seviyesiyle açılır). Ambar dolunca fazlası çürür.</p><p><b>Altın:</b> Köy pazarı fazla erzak ve odunu satar; fiyat kışın yüksek, sonbaharda düşüktür. Mutlu köylüler her gün salma (vergi) öder.</p><p><b>Kış:</b> Her ev ocak yakar; sonbaharda odun biriktir. Tipi ve ayazda daha çok yanar. Kiler kurarsan kurutmalık ve tarhana sayesinde ürün daha az bozulur.</p><p><b>Hesap:</b> Oyunu Claude hesabınla açtığında otomatik giriş yapılır; şifre gerekmez. Kayıtların hesabına bağlı olarak buluta yazılır, başka cihazdan da devam edebilirsin. Kayıtlarını yalnız sen görürsün.</p><p><b>Kayıt:</b> Oyun her gün ve uygulamayı kapattığında kendiliğinden kaydedilir; tekrar açınca <b>Devam et</b> ile kaldığın yerden sürer. Giriş ekranında üç kayıt yuvası var; her yuva ayrı bir köy. Oynamak istediğin köyü oradan seç ya da boş yuvaya yeni köy kur. 💾 düğmesi oynadığın köyü hemen kendi yuvasına kaydeder; ☰ ile giriş ekranına dönersin.</p><p><b>Gece ve gündüz:</b> Gün sabah 06:00’da başlar. Köylüler 07-17 arası çalışır, öğlen işinin başında karnını doyurur, akşam aşevine ya da evine gidip yer, 22:00’de evinde uyur. Her köylünün <b>tokluğu</b> ve <b>dinçliği</b> var: aç ya da yorgun köylü az üretir, köy mutsuz olur. Herkese yetecek ev kur; aşevi (sonra lokanta) kurup bir aşçı ver.</p><p><b>Gece nöbeti:</b> Bekçiler iki vardiya çalışır: her gece yarısı meşaleyle köyün çevresinde nöbet tutar, öbür yarısı ordu evinde uyur. Nöbetçiler kurdu ağıldan kovar, gece hırsızını yakalar, yırtıcıları çoğu zaman köye sokmaz. Komşu köylerin de gece nöbetçileri dolaşır.</p><p><b>Meslekler:</b> Köy sekmesindeki 📜 Meslekler’de hangi çağda hangi mesleğin olduğunu görürsün. Çağ ilerledikçe yeni meslekler (şifacı, zanaatkâr, kâtip, teknisyen…) ortaya çıkar, eskilerinin adı değişir.</p><p><b>🔬 Araştırma:</b> Köy sekmesindeki Araştırma’da bir konu seç; muhtar, kâtip/öğretmen, bilim insanı, medrese ve okul her gün puan üretir. Araştırma yeni meslekleri (kasap, marangoz, bakkal, terzi, inşaat ustası, polis, itfaiyeci, denizci, asker, komutan, bilim insanı, teknoloji uzmanı, pilot), balıkçılık donanımını, ordu tesislerini ve ada seferlerini açar. Aynı işte kalan köylü çıraktan kalfaya (10 gün), kalfadan ustaya (30 gün) yükselir ve daha çok üretir.</p><p><b>🎣 Balıkçılık:</b> Göllerde, çayda, nehirde ve (denizli haritada) denizde balık tutulur. Türler suya ve donanıma göre değişir (olta, ağ, kayık, motorlu tekne). Balıkları Balıkçılık panelinde satarsın; gelen siparişleri teslim edip ödül alırsın.</p><p><b>🗺 Haritalar:</b> Nehir vadisi, sık orman ve bozkır tamamen karadır; göller, dağlar, ormanlar ve nehirler vardır. Yalnız 🌊 Kıyı ve takımada haritasında deniz, liman, gemi ve deniz savaşı vardır. Bütün köylerin ana yolu doğrudan Büyük Çarşı’ya gider.</p><p><b>🎖 Ordu ve ada seferleri:</b> İleri çağlarda araştırmayla Kara üssü (tank), Havaalanı (uçak, pilot gerekir), Hava savunma (batarya) ve denizli haritada Deniz üssü (donanma geliştirme) açılır. En sonunda 🏝 ada seferleriyle uzak adalarda kara, hava ve deniz savaşları yapılır; fethedilen ada her gün altın gönderir.</p><p><b>🎉 Şenlik ve afet:</b> Bahar bayramı, balık şenliği, hasat şenliği ve kış gecesi takvimde gelir. Deprem, sel, orman yangını ve kuraklık ara sıra olur; itfaiyeci yangını ve seli önler.</p><p><b>Yapı hakkı:</b> Her yapıdan kurabileceğin sayı kartında yazar (ör. Ev 3/5). Görev tamamladıkça ve çağ atladıkça artar.</p><p><b>Çağ atlamak:</b> Her çağda en az belli bir süre geçmeli (köyde 45 günden başlar, çağ ilerledikçe uzar). Puan ve çağ hedefleri yanında, <b>bu çağda yeni açılan</b> yapıların çoğundan (en çok 6 çeşit) birer tane kur (hangilerini seçeceğin sana kalmış) ve binalarının yarısını çağın en yüksek seviyesine çıkar; sonra ana binayı büyüt. Menüde yalnız bu çağın ve bir sonraki çağın yapıları görünür.</p><p><b>⚔️ Savaşta moral:</b> Askerin morali yara alınca, yanında arkadaşı ölünce, lider düşünce azalır; çok düşen birlik 🏳 kaçar ama ölmez. Arkadan vuruş 1,5, yandan vuruş 1,2 kat işler; dinç süvari hücumu serttir; yorgun asker yavaşlar. Yağmur, sis, gece ve sert rüzgâr okçuları zayıflatır. Sefer ambardan erzak götürür, kış seferi askeri yıpratır. Kaybedeceğini görürsen 🏳 Geri çekil: askerin kurtulur. Sağ çıkan asker kıdem kazanır (🎖).</p><p><b>Görevler:</b> Bir köylüye dokun ya da Köy sekmesindeki 👷 Görevler’i aç; istediğin köylüye istediğin işi ver. Çalışanı olmayan iş yeri üretmez.</p><p><b>Mutluluk:</b> Kalabalık köy hizmet ister: çeşme, kahve, okul, cami, sağlık ocağı ve yollar mutluluk verir. Mutsuz aileler göç eder.</p><p><b>Savunma:</b> Bekçi kulübesi kur, ordu evinde bekçi, avcı ve süvari eğit (mızraklı süvariyi, süvari okçuyu, okçu piyadeyi yener). Hendek ve dikenli çit haydutu yavaşlatır. Savaşta haritaya dokunarak birliklerini toplarsın; 📣 Muhtar narası 6 saniye güç verir.</p><p><b>Sefer:</b> Komşu köye dokun; güç karşılaştırmasına bak. Kazanırsan köy her gün vergi gönderir.</p><p><b>Ticaret:</b> Haritanın ortasındaki tarafsız çarşıda erzak, odun, bal, süt, meyve, at ve kilim alıp satarsın; dost düşman herkes orada ticaret yapar, fiyatlar arz ve mevsime göre değişir. Komşuyla barış imzalarsan kervanlar işler: her gün altın gelir ve günde bir takas yaparsın.</p><p><b>Çağlar:</b> Yeni çağa geçmek için üç adım var: 1) Çağ puanını ve nüfus, yapı hedeflerini tamamla. 2) Bütün binalarını bu çağın en yüksek seviyesine yükselt. 3) Ana binaya ({0}) dokun ve büyüt; büyütme bitince yeni çağ başlar, yeni araç ve binalar açılır.</p><p><b>Menüler:</b> 🏠 Kur ev ve üretim yapıları · ⛏️ Maden ocakları · 📦 Depo, kiler ve çarşı · 🧑‍🌾 Köy halk ve hizmet binaları · 🐄 Hayvan barınakları ve hayvanlar · ⚔️ Savaş ordu binaları ve birlikler · 🚜 Araç · 🛤️ Yol.</p>',hallName())+(GEOV===3?'<p>'+tr('<b>⛰️ Yükseklik:</b> Yokuş yukarı yürüyen köylü, kervan ve ordu yavaşlar, ordu daha çabuk yorulur. Savaşta yukarıda duran daha sert vurur, okçusu daha uzağa atar. Tepeye kurulan gözcü kulesi ve karakol daha uzağı görür.')+'</p>':'');}

// ---- giriş menüsü ve yeni köy sihirbazı ----
const BOLGE={
 ic:{n:tr('İç Anadolu'),e:'🌾',d:tr('Buğday bereketli; yazları kurak, kışları sert geçer.'),m:{bugday:1.25,sebze:.9,meyve:.85,odun:.9},h:1.2,
  wx:[[['gunes',.45],['yagmur',.35],['dolu',.2]],[['gunes',.45],['kurak',.45],['firtina',.1]],[['gunes',.55],['yagmur',.3],['firtina',.15]],[['kar',.4],['ayaz',.3],['tipi',.3]]]},
 kara:{n:tr('Karadeniz'),e:'🌲',d:tr('Yağmur bol, kuraklık yok; orman, süt ve bal bol, buğday az.'),m:{bugday:.8,odun:1.35,sebze:1.1,sut:1.15,bal:1.3},h:1,
  wx:[[['gunes',.3],['yagmur',.6],['dolu',.1]],[['gunes',.5],['yagmur',.4],['firtina',.1]],[['gunes',.3],['yagmur',.55],['firtina',.15]],[['kar',.6],['ayaz',.25],['tipi',.15]]]},
 ege:{n:tr('Ege'),e:'🫒',d:tr('Meyve, sebze ve balık bol; kışlar ılık, yazlar kurak olabilir.'),m:{meyve:1.4,sebze:1.2,bugday:.95,balik:1.2},h:.6,
  wx:[[['gunes',.6],['yagmur',.35],['dolu',.05]],[['gunes',.6],['kurak',.35],['firtina',.05]],[['gunes',.55],['yagmur',.4],['firtina',.05]],[['yagmur',.5],['ayaz',.3],['kar',.2]]]},
 akdeniz:{n:tr('Akdeniz'),e:'🍊',d:tr('Narenciye ve sebze çok bol, balık var; kışlar çok ılık, yazlar sıcak ve kurak.'),m:{meyve:1.45,sebze:1.25,bugday:.9,balik:1.15,odun:.9},h:.5,
  wx:[[['gunes',.55],['yagmur',.4],['dolu',.05]],[['gunes',.5],['kurak',.45],['firtina',.05]],[['gunes',.6],['yagmur',.35],['firtina',.05]],[['yagmur',.65],['ayaz',.25],['kar',.1]]]},
 dogu:{n:tr('Doğu Anadolu'),e:'🏔️',d:tr('Yayla ve hayvancılık: süt ve bal bol. Kışlar çok uzun ve sert, tipi sık.'),m:{sut:1.4,bal:1.25,bugday:.9,meyve:.7,sebze:.8},h:1.5,
  wx:[[['gunes',.35],['yagmur',.35],['dolu',.3]],[['gunes',.65],['yagmur',.25],['firtina',.1]],[['gunes',.4],['yagmur',.35],['firtina',.25]],[['kar',.35],['ayaz',.3],['tipi',.35]]]},
 trakya:{n:tr('Trakya'),e:'🌻',d:tr('Geniş ovalar: buğday çok bereketli, orman az; kışlar serin ve rüzgârlı.'),m:{bugday:1.35,sebze:1.05,meyve:.95,odun:.85},h:.9,
  wx:[[['gunes',.45],['yagmur',.45],['dolu',.1]],[['gunes',.6],['kurak',.3],['firtina',.1]],[['gunes',.45],['yagmur',.4],['firtina',.15]],[['kar',.4],['ayaz',.35],['yagmur',.25]]]},
 guneydogu:{n:tr('Güneydoğu'),e:'🌶️',d:tr('Sıcak, verimli ova: buğday, sebze ve meyve bol; odun az, yazlar çok kurak.'),m:{bugday:1.2,sebze:1.15,meyve:1.15,odun:.75,balik:.8},h:.7,
  wx:[[['gunes',.55],['yagmur',.4],['dolu',.05]],[['gunes',.4],['kurak',.55],['firtina',.05]],[['gunes',.6],['yagmur',.3],['firtina',.1]],[['yagmur',.45],['ayaz',.35],['kar',.2]]]}};
const MODES={cag:{n:tr('Mağaradan Yıldızlara'),e:'🔥',d:tr('Mağarada ateşin başında başla; taş, tunç, demir, orta çağ, sanayi ve günümüzden geçip uzay çağına ulaş. Dünya boyutunda haritada otuz halk seninle birlikte gelişir. Uzun ve zorlu bir yolculuk.')},
 kabile:{n:tr('Kabileden ülkeye'),e:'⚔️',d:tr('Göçebe bir boy olarak başla: obanı beyliğe, beyliği devlete, devleti ülkeye büyüt. Boylar birbirine akın eder; barışla, ticaretle ya da kılıçla hepsini tek bayrak altında topla.')},
 koy:{n:tr('Köy hayatı'),e:'🏡',d:tr('Köyünü büyüt, halkını mutlu et. Haydut baskınlarına karşı koy, komşu köyleri muhtarlığına bağla.')}};
const KOKEN={
 ciftci:{n:tr('Çiftçi'),e:'🧑‍🌾',d:tr('Buğday, sebze ve meyve %20 fazla.')},
 asker:{n:tr('Eski asker'),e:'🎖️',d:tr('Bekçi, avcı ve kangallar %25 daha güçlü.')},
 tuccar:{n:tr('Tüccar'),e:'💰',d:tr('Pazar %25 daha iyi fiyat verir, +40 altınla başlar.')},
 halk:{n:tr('Halk adamı'),e:'🤝',d:tr('Her gün mutluluk +2, yardımlar daha çok sevindirir.')}};
const KOYADI=[tr('Yeşilyurt'),tr('Kocaköy'),tr('Çamlıca'),tr('Gökçeören'),tr('Akarsu'),tr('Kavaklı'),tr('Yazıköy'),tr('Pınarbaşı'),tr('Bağlıca'),tr('Değirmendere'),tr('Karaağaç'),tr('Elmalı')];
const MADI_E=[tr('Hasan'),tr('Mehmet'),tr('Ali'),tr('Mustafa'),tr('İbrahim'),tr('Osman'),tr('Yusuf'),tr('Ahmet'),tr('Hüseyin'),tr('Ömer')],MADI_K=[tr('Ayşe'),tr('Fatma'),tr('Zeynep'),tr('Emine'),tr('Hatice'),tr('Elif'),tr('Meryem'),tr('Sultan'),tr('Hanife'),tr('Gülsüm')];
const BEY_E=[tr('Alp'),tr('Oğuz'),tr('Tuğrul'),tr('Kaya'),tr('Tolga'),tr('Börü'),tr('Aras'),tr('Çağrı'),tr('Doğan'),tr('Ilgaz')],BEY_K=[tr('Aybike'),tr('Gökçe'),tr('Ulduz'),tr('Almıla'),tr('Tomris'),tr('Bengü'),tr('Ayça'),tr('Saruca'),tr('Altun'),tr('Selcan')];
const OBAADI=[tr('Kayı'),tr('Alkaevli'),tr('Karaevli'),tr('Yazgır'),tr('Kızık'),tr('Beğdili'),tr('İğdir'),tr('Büğdüz'),tr('Yıva'),tr('Alayuntlu'),tr('Yüreğir'),tr('Gökbörü')];
const CAGADI=[tr('Ateşoğulları'),tr('Taşyürekler'),tr('Akağaç'),tr('Yeşilvadi'),tr('Kartalyuva'),tr('Ilıksu'),tr('Bozkurtlar'),tr('Gökçeler'),tr('Kayalılar'),tr('Irmakboyu')];
const ULKE=[tr('Anadolu'),tr('Rumeli'),tr('Yeşilova'),tr('Aksu Diyarı'),tr('Karadağlar'),tr('Gökbayrak Ülkesi'),tr('Ulu Yurt'),tr('Dokuz Ova')];
const nameList=(m,gn)=>m==='kabile'||m==='cag'?(gn==='k'?BEY_K:BEY_E):(gn==='k'?MADI_K:MADI_E),koyList=m=>m==='cag'?CAGADI:m==='kabile'?OBAADI:KOYADI;
const ALLN=[...MADI_E,...MADI_K,...BEY_E,...BEY_K];
const pickR=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const regMul=k=>(typeof dogaVerim!=='undefined'?dogaVerim(k):1)*(((BOLGE[S.reg]||{}).m||{})[k]||1)*mapMul(k)*(k==='balik'?fishMul():1)*(thirsty()&&(k==='sut'||k==='yumurta')?.75:1)*(S.kok==='ciftci'&&['bugday','sebze','meyve'].includes(k)?1.2:1);
let menuStep='main',NG=null,resumed=false;

// ---- giriş ekranı: üç kayıt yuvası, her biri ayrı bir köy ----
let delArm=0;
function slotInfo(k){const cur=S&&S.diff!==null&&S.slot===k;let o=slotRead(k);if(cur&&(!o||(S.savedAt||0)>=o.t))o={t:S.savedAt,koy:S.koy,day:S.day,S,cloud:o&&o.cloud};return{o,cur};}
function slotRow(k){const{o,cur}=slotInfo(k);
 if(!o)return tr('<div class="srow"><div><b>Yuva {0}</b><small>Boş yuva</small></div><span><button class="go" data-m="ns:{1}">🏕️ Yeni oyun</button></span></div>',k,k);
 const g=o.S||{},lv=g.hl||ERAS.filter(e=>(g.xp||0)>=e[2]).length||1,reg=BOLGE[g.reg];
 const act=delArm===k?tr('<button class="warnb" data-m="rmok:{0}">Emin misin? Sil</button><button data-m="rmno">Vazgeç</button>',k):tr('<button class="go" data-m="pl:{0}">▶ {1}</button><button data-m="rm:{2}" aria-label="Yuva {3} kaydını sil">🗑</button>',k,cur?tr('Devam'):tr('Oyna'),k,k);
 return tr('<div class="srow{0}"><div><b>{1}</b> <small class="tag">Yuva {2}{3}{4}</small><small>{5}Gün {6} · {7} · {8}{9}{10}</small><small>Son kayıt {11}</small></div><span>{12}</span></div>',cur?' cur':'',esc(o.koy||tr('Köy')),k,acct.state==='on'?' · ☁️':'',cur?tr(' · şu an oynanan'):'',MODEI[g.mode||'koy']+' '+((MODES[g.mode||'koy']||MODES.koy).n)+' · ',o.day,SEASONS[season(o.day)][0],reg?reg.n+' · ':'',g.ulke&&g.ulke!==tr('Anadolu')?esc(g.ulke)+' · ':'',eraOf(lv-1,g.mode)[0],fmtT(o.t),act);}
function playSlot(k){const cur=S&&S.diff!==null&&S.slot===k;
 if(k===0||cur){const o=k?slotRead(k):null;if(!(o&&o.S&&o.t>(S.savedAt||0))){menuStep=null;if(!resumed){resumed=true;const oc=offCatch();S.news=oc||tr('Kaldığın yerden devam ediyorsun: {0}, gün {1}.',S.koy||tr('köyün'),S.day);}renderMenu();focus(VIEW,homeZ());render();goFull();return;}}
 const o=slotRead(k);if(!o||!o.S)return;if(S&&S.diff!==null&&S.slot!==k)save(); // önce oynanan köy kendi yuvasına kaydedilir
 S=JSON.parse(JSON.stringify(o.S));S.slot=k;normalize();resetView();resumed=true;
 S.news=tr('{0} açıldı: gün {1}, {2}. Kaldığın yerden devam.',S.koy||tr('Köyün'),S.day,SEASONS[season()][0].toLocaleLowerCase('tr-TR'));
 {offT=Math.max(o.t||0,S.savedAt||0);const oc=offCatch();if(oc)S.news=oc;}
 menuStep=null;renderMenu();focus(VIEW,homeZ());save();render();sfx('chime');goFull();}
function deleteSlot(k){delArm=0;try{localStorage.removeItem(slotKey(k));localStorage.removeItem('muhtarYdk'+k);}catch(e){}if(acct.state==='on'){delete acct.slots['slot'+k];acct.db.doc(cloudPath('slot'+k)).delete().catch(()=>{});}
 if(S&&S.slot===k){S=fresh();try{localStorage.removeItem(KEY)}catch(e){}walkers=[];rides.clear();setHome(750,790);setRivals(RPOS_DEF);}say(tr('Yuva {0} silindi',k));}
function migrateSlot(){if(!S||S.diff===null||S.slot!==undefined)return;const k=[1,2,3].find(k=>!slotRead(k));S.slot=k||0;save();} // eski kayıt boş bir yuvaya taşınır
// kamera köyü panelin sağındaki boşluğun ortasına getirir ve oraya sığacak kadar uzaklaşır
let titleRight=0;
function renderMenu(){$('menu').innerHTML=menuStep?menuHtml():'';$('menu').classList.toggle('on',!!menuStep);$('menu').classList.toggle('pick',menuStep==='n7');$('app').classList.toggle('picking',menuStep==='n7');const ana=['main','kayit','ayar'].includes(menuStep);$('menu').classList.toggle('title',ana);$('app').classList.toggle('titlemode',!!menuStep&&menuStep!=='n7');const mb=ana&&$('menu').querySelector('.mbox');titleRight=mb?mb.offsetLeft+mb.offsetWidth:0;}
// ---- kayıt yuvaları ----
const SLOTS_N=3,slotKey=k=>'muhtarSlot'+k;
function slotRead(k){let l=null;try{l=JSON.parse(localStorage.getItem(slotKey(k)));if(l&&!(l.S&&l.S.b))throw 0;}catch(e){l=yedekAc(k);}const c=acct.slots['slot'+k];
 if(c&&(!l||c.t>l.t)){try{return{t:c.t,koy:c.koy,day:c.day,S:JSON.parse(c.s),cloud:true};}catch(e){}}return l;}
function slotSave(k){sync();const t=Date.now();let ok=true;try{localStorage.setItem(slotKey(k),JSON.stringify({t,koy:S.koy||tr('Köy'),day:S.day,S}));}catch(e){ok=false;}
 if(acct.state==='on'){const doc={s:JSON.stringify(S),t,koy:S.koy||tr('Köy'),day:S.day};acct.slots['slot'+k]=doc;acct.db.doc(cloudPath('slot'+k)).set(doc).catch(()=>{acct.err=tr('Yuva buluta kaydedilemedi.');});ok=true;}return ok;}
function resetView(){dayT=0;walkers=[];rides.clear();upSel=null;eraOpen=false;pick=null;edit=false;sel=null;roadStart=null;undo=null;info=false;open=false;hallOpen=false;vill=null;mkOpen=false;consSel=null;helpOpen=false;lastNews='';}
function slotsHtml(){const can=S&&S.diff!==null&&!battle,fmt=t=>{const d=new Date(t);return d.toLocaleDateString('tr-TR',{day:'2-digit',month:'2-digit'})+' '+d.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});};
 let h=tr('<h3>💾 Kayıtlı oyunlar</h3><p class="mnote" style="text-align:left;margin:0 0 8px">Oyun her gün kendiliğinden kaydedilir. Ayrıca üç yuvaya elle kaydedebilirsin.</p>');
 for(let k=1;k<=SLOTS_N;k++){const o=slotRead(k);h+=tr('<div class="row"><span><b>Yuva {0}</b> · {1}</span><span>{2}{3}</span></div>',k,o?tr('{0}, gün {1} · <small>{2}</small>',esc(o.koy),o.day,fmt(o.t)):tr('<i>boş</i>'),can?tr('<button data-m="sv:{0}">💾 Kaydet</button> ',k):'',o?tr('<button data-m="ld:{0}">📂 Yükle</button> <button data-m="rm:{1}" aria-label="Sil">🗑</button>',k,k):'');}
 return tr('{0}<div class="mnav" style="margin-top:8px"><button data-m="{1}">◀ Geri</button></div>',h+modeRows(),menuBack||'back');}
let menuBack=null;
// ---- ilk oyun rehberi: vurgulu düğme + kısa konuşma balonu ----
const GUIDE=[
 {t:tr('Hoş geldin! Ben rehberin. Zaman kendiliğinden akar; sen yapı kurar, halkı doyurur ve köyü baskınlardan korursun. Birlikte başlayalım.'),b:tr('Başla')},
 {t:tr('Önce alt çubuktan <b>Kur</b> sekmesine dokun.'),el:'[data-tab="kur"]',ok:()=>open&&tab==='kur'},
 {t:tr('Kartlardan bir yapı seç (sağ üstteki <b>görev kartında</b> hangisi yazıyorsa) ve haritada boş bir yere dokunarak yerleştir. İşçiler gelince yapı tamamlanır.'),ok:()=>S.b.length>2||S.cons.length>0},
 {t:tr('Güzel! Üstteki sayaçlara bak: <b>Erzak</b> biterse halk aç kalır, <b>Odun</b> kışın lazım, <b>Mutlu</b> düşerse köylüler göç eder.'),el:'#top',b:tr('Anladım')},
 {t:tr('Düşmanlar belli günlerde saldırır. <b>Savaş</b> sekmesine dokun: önce savaşçı ocağı kur, sonra asker eğit.'),el:'[data-tab="savas"]',ok:()=>open&&tab==='savas'},
 {t:tr('Beklemek istemezsen <b>Günü geçir</b>ye dokun; yandaki hız düğmesiyle zamanı hızlandırabilirsin.'),el:'#next',b:tr('Tamam')},
 {t:tr('Sağ üstteki <b>görev kartı</b> sıradaki hedefini gösterir. Görevler altın ve deneyim kazandırır.'),el:'#quest',b:tr('Tamam')},
 {t:tr('Üstteki <b>Çağ</b> düğmesi yeni çağın şartlarını gösterir: hedefleri tamamla, <b>bütün binaları yükselt</b>, sonra ana binaya (Muhtarlık) dokunup büyüt. Büyütme bitince yeni çağ başlar.'),el:'#era',b:tr('Tamam')},
 {t:tr('Rehber bitti! Başarımlar ve ayarlar menüde (☰). Rehberi menüden istediğin zaman yeniden açabilirsin. İyi nöbetler!'),b:tr('Bitir')}];
let guideEl=null;
function guideTick(){const bx=$('guide');if(!bx)return;const st=S&&S.diff!==null&&!menuStep&&!battle&&S.dec===null&&!S.over&&typeof S.guide==='number'?GUIDE[S.guide]:null;
 if(guideEl&&(!st||guideEl!==st.el)){const e=document.querySelector('.gl');if(e)e.classList.remove('gl');guideEl=null;}
 if(!st){bx.classList.remove('on');return;}
 if(st.ok&&st.ok()){S.guide++;save();return guideTick();}
 bx.innerHTML=tkH(tr('<div class="gs">🧭 REHBER · {0}/{1}</div>{2}<div class="gb"><button data-g="skip">Rehberi geç</button>{3}</div>',S.guide+1,GUIDE.length,st.t,st.b?'<button class="go" data-g="next">'+st.b+'</button>':''));bx.classList.add('on');
 if(st.el&&guideEl!==st.el){const e=document.querySelector(st.el);if(e){e.classList.add('gl');guideEl=st.el;}}}
/* render eklentisi: render içinde birleşti */
$('guide').addEventListener('click',e=>{const d=e.target.closest('[data-g]');if(!d||!S)return;S.guide=d.dataset.g==='skip'?99:S.guide+1;save();guideTick();sfx('place');});

// ---- on ikinci tur: yerleştirme, coğrafya kuralları, modlara göre kayıt, gerçek çocuklar, aile evi, mezarlık, medeniyet hikâyesi ----
// yerleştirme: dolaşan köylü, asker ve hayvan yeri tutmaz (bina kurulunca kenara çekilir); göl kıyısına kurulabilir
const mobileU=e=>PEOPLE.includes(e.k)||GUARDS.includes(e.k)||e.k in ANIMALS||!!VEH[e.k]||e.k==='kangal';
const lakeHit=(x,y,big)=>!!(inLake(x,y,big?14:6)||big&&(inLake(x-52,y,0)||inLake(x+52,y,0)||inLake(x,y-38,0)));
function nudgeUnits(x,y){for(const e of S.x){if(!mobileU(e)||!near(x,y,e,70,46))continue;for(const[a,b]of[[0,70],[0,-70],[100,0],[-100,0],[100,70],[-100,70]]){const nx=e.x+a,ny=e.y+b;if(!near(x,y,{x:nx,y:ny},70,46)&&!wetAt(nx,ny)&&land(nx,ny)){e.x=nx;e.y=ny;break;}}}}
function fitWhy(k,x,y){if(!seen(x,y))return tr('🌫 Keşfedilmemiş bölge: önce bir kâşif gönder (Köy › 👷 Görevler)');if(!land(x,y)||wetAt(x,y))return tr('💧 Suyun üstüne kurulmaz: kıyıda kuru bir yer seç');if(onMount(x,y,60))return tr('⛰️ Dağın üstüne kurulmaz');if(lakeHit(x,y,B[k]||k==='hall'))return tr('💧 Göle taşıyor: biraz kıyıdan geri çek');
 if(GEOV===3?c3Yak(x,y,52):Math.abs(x-riverX(y))<120)return tr('🌊 Nehre çok yakın');if(GEOV===3&&c3Bat(x,y))return tr('🪷 Bataklık: buraya yapı kurulmaz');if(GEOV!==3&&x<1440&&Math.abs(y-cy(x))<70)return tr('🌊 Çaya çok yakın');if(RPOS.some(r=>Math.hypot(x-r.x,y-r.y)<300))return tr('🏘 Komşu köyün toprağı');
 if(x<X0+100||x>X1-100||y<Y0+140||y>Y1-80)return tr('Haritanın kenarı');if(B[k]&&B[k].near==='*')return tr('⛏ Maden ocağı bir taş ya da maden damarının yanına kurulur');if(B[k]&&B[k].near)return tr('{0} {1} damarının yanına kurulur',B[k].n,RES[B[k].near]);
 if(graveHit(x,y))return tr('🪦 Mezarlığın üstüne kurulmaz');const b=S.b.map((_,i)=>[slot(i),nameOf(S.b[i])]).concat((S.cons||[]).map(c=>[{x:c.x,y:c.y},tr('{0} (yapımda)',B[c.k].n)])).concat(k!=='hall'?[[hallPos(),hallName()]]:[]);
 const h=b.find(([p])=>near(x,y,p,120,84));if(h)return tr('🏠 {0} ile çakışıyor: biraz kaydır',h[1]);if(near(x,y,WELL,80,55)||near(x,y,OVEN,85,60))return tr('Kuyu ya da tandırla çakışıyor');
 const e=S.x.find(e=>!mobileU(e)&&near(x,y,e,66,42));if(e)return tr('{0} ile çakışıyor',X[e.k]?X[e.k][0]:tr('Yapı'));return tr('Buraya sığmıyor, boş bir yer seç');}
function suggestHome(){if(GEOV===3){const L0=c3Oner(null,6),L1=L0.filter(q=>q.d===2),L2=L1.length>1?L1:L0,/* seçim yapmadan başlayan, ilk bakışta yeşil bir yer görür: kar, çöl ve bataklığın sınırından uzak */yk=typeof bolYeni!=='undefined'&&bolYeni?L2.filter(q=>bolKur().every(b=>b.t==='sav'||Math.hypot((q.x-b.x)/(b.rx+760),(q.y-b.y)/(b.ry+760))>1)):[],L=yk.length?yk:L2;if(!L.length)return[...c3Kur().cars];const i=NG&&NG.home?L.findIndex(q=>q.x===NG.home[0]&&q.y===NG.home[1])+1:0;return[L[i%L.length].x,L[i%L.length].y];}if(!SEA()){const c=carsiMerkez(),R0=carsiUzak();if(c)for(let r=R0*1.12;r<R0*2.6;r+=140)for(let k=0;k<26;k++){const a=2.6+k*2.4,x=Math.round((c[0]+Math.cos(a)*r)/10)*10,y=Math.round((c[1]+Math.sin(a)*r)/10)*10;if(!homeOk(x,y))return[x,y];}}for(let r=0;r<4000;r+=120)for(let a=0;a<6.28;a+=r?Math.min(1,180/r):7){const x=Math.round((750+Math.cos(a)*r*1.2)/10)*10,y=Math.round((790+Math.sin(a)*r*.8)/10)*10;if(!homeOk(x,y))return[x,y];}return[750,790];}
/* startNew eklentisi: startNew içinde birleşti */

// ======== MERKEZ 2: 11 kategorili sade inşaat menüsü, çağa göre bina görünümü, eski ayrı yapıların birleşik tesislere dönüşmesi ========
const KCAT=[['konut','🏠',tr('Konut ve yaşam')],['tarim','🌾',tr('Tarım ve hayvancılık')],['depo','📦',tr('Depolama ve lojistik')],['maden','⛏️',tr('Madencilik ve kaynak')],['uret','🏭',tr('Üretim ve sanayi')],['ticaret','⚖️',tr('Ticaret')],['bilim','🎓',tr('Araştırma ve eğitim')],['yonetim','🏛',tr('Yönetim')],['savunma','🛡',tr('Savunma')],['ulasim','🛤',tr('Ulaşım ve altyapı')],['kultur','🎭',tr('Kültür ve sosyal yaşam')]];
const KMAP={ev:'konut',mezra:'konut',tarla:'tarim',bostan:'tarim',meyve:'tarim',sera:'tarim',dikey:'tarim',barinak:'tarim',ahir:'tarim',mandira:'tarim',avkamp:'tarim',toplama:'tarim',ambar:'depo',tasdepo:'depo',ocak:'maden',oduncu:'maden',
 atolye:'uret',isleme:'uret',degirmen:'uret',ekmek:'uret',gunes:'uret',ruzgar:'uret',fuzyon:'uret',pazar:'ticaret',arastirma:'bilim',okul:'bilim',medrese:'bilim',asevi:'yonetim',saglik:'yonetim',
 kulube:'savunma',hisar:'savunma',sur:'savunma',kuyu:'ulasim',cesme:'ulasim',liman:'ulasim',uzay:'ulasim',kahve:'kultur',cami:'kultur',anit:'kultur',lokanta:'kultur',ates:'kultur',havaalani:'savunma',hsav:'savunma',denizus:'savunma'};
const kcatOf=k=>KMAP[k]||({kur:'uret',maden:'maden',depo:'depo',koy:'kultur',hayvan:'tarim',savas:'savunma'})[catOf(k)]||'uret';
const allB=()=>[...new Set(Object.keys(CAT).flatMap(c=>catB(c)))];
let kurCat='konut';
function kurTray(big){const L=allB(),n=c=>L.filter(k=>kcatOf(k)===c).length;
 const ex={konut:'',tarim:big('🐄',tr('Hayvanlar'),tr('{0} baş',nx('inek')+nx('koyun')+nx('keci')+nx('tavuk')),tr('Hayvan al'),'data-tab="hayvan"'),yonetim:big('🏛',tk(tr('Muhtarlık')),tr('Ana bina'),tr('Çağ, görev, istek'),'data-act="hall"')+big('👷',tr('Görevler'),tr('{0} kişi',(S.asg||[]).length),tr('İşçi dağılımı'),'data-act="gall"'),
  savunma:big('⚔️',tr('Ordu'),S.guards+'/'+guardCap()+tr(' asker'),tr('Eğit, sefer'),'data-tab="savas"'),ulasim:big('🛤️',tr('Yollar'),tr('{0} yol türü',Object.keys(ROAD).length),tr('Yol çiz'),'data-tab="yol"')+big('🚜',tr('Araçlar'),tr('{0} araç',S.x.filter(e=>VEH[e.k]).length),tr('Taşıt al'),'data-tab="arac"'),
  bilim:big('🌳',tr('Teknoloji ağacı'),S.rs.cur?RS[S.rs.cur][0]:tr('Günde {0} puan',rsPts()),tr('{0} buluş',ttDoneN()),'data-act="rs"')+big('📖',tr('Medeniyet'),tr('{0} kayıt',(S.chron||[]).length),tr('Hikâye'),'data-act="hist"'),kultur:''};
 const head='<span style="display:inline-flex;flex-wrap:nowrap;gap:3px;overflow-x:auto;max-width:100%;vertical-align:middle">'+KCAT.map(([c,ic,t])=>'<button class="'+(c===kurCat?'on':'')+'" data-kcat="'+c+'" style="white-space:nowrap;padding:2px 7px;font-size:13px">'+ic+' '+(c===kurCat?t:t.split(' ')[0])+(n(c)?' <small>'+n(c)+'</small>':'')+'</button>').join('')+'</span>';
 return tray(head,L.filter(k=>kcatOf(k)===kurCat).map(card).join('')+(ex[kurCat]||''));}
// çağa göre görünüm: geliştirilen tesis bir üst görünümle çizilir (2B ve 3B)
function visL(i){const L=lvOf(i),k=S.b[i];if(!TIER[k]||!S.rs)return L;return Math.max(1,Math.min(5,L+Math.max(0,bStage(i)-stBase())));}
// eski ayrı yapılar birleşik tesislere dönüşür (konum, seviye, yıpranma korunur)
const CONV={kiler:'ambar',hazine:'tasdepo',kumes:'barinak',agil:'barinak',buyukahir:'barinak',samanlik:'barinak',silahhane:'kulube',okcuyurdu:'kulube',tavla:'kulube',kusatma:'kulube'},CONVL={okcuyurdu:2,tavla:3,kusatma:4};
function convertOld(){if(S.convV||!S.b)return;S.convV=1;const OR={};for(const t in OCK)OR[OCK[t]]=t;const done={};
 S.b.forEach((k,i)=>{const t=CONV[k]||(OR[k]?'ocak':k.startsWith('d_')?'ambar':null);if(!t||!B[t])return;if(t==='ocak'){S.ocp??={};S.ocp[bk(i)]=OR[k];}S.b[i]=t;if(CONVL[k])S.lv[i]=Math.max(S.lv[i]||1,CONVL[k]);done[t]=(done[t]||0)+1;});
 const n=Object.values(done).reduce((a,b)=>a+b,0);if(!n)return;for(const a of S.asg||[])if(a.j&&a.j[0]==='b'){const k=S.b[+a.j.slice(1)];if(!k||!B[k]||!(B[k].w>0))a.j='f:topla';}
 if(typeof syncJobs==='function')syncJobs();icons&&Object.keys(icons).forEach(k=>delete icons[k]);
 const txt=tr('🔄 {0} eski yapı birleşik tesislere dönüştü: {1}. Etkileri tesislerde sürüyor.',n,Object.entries(done).map(([t,c])=>c+' '+B[t].n).join(', '));S.news=txt;histAdd(txt);}
/* devNorm eklentisi: devNorm içinde birleşti */
/* devClick eklentisi: devClick içinde birleşti */

function normalize(){GEOV=S.geo||1;if(S.diff!==null&&S.eraDay===undefined)S.eraDay=-999;if(S.fogOn&&S.fogV!==2&&S.fog){S.fogV=2;setTimeout(()=>{if(S&&S.fogOn){reveal(HOME.x,HOME.y,WORLD?3000:2400);S.expT=fogTarget();}},0);}MSZ=S.msize||'dunya';RCNT=S.rcnt||0;timeMigrate();setTimeout(()=>{if(S&&S.diff!==null&&S.res&&!S.forest){S.forest=1;S.res.push(...genForest());save();}},0);setWorld(S.mode);normalizeA();applyMode();if(S.hl===undefined)S.hl=level();S.hq??=null;S.mode??='koy';S.look??={...LOOK0};S.ulke??=tr('Anadolu');if(S.atk===undefined)S.atk=null;for(const v of S.rv||[])v.lord??=null;delete icons.muhtar;delete gimg.muhtar;S.mk??={food:300,wood:200,log:[],who:[]};for(const r in GOODS)S.mk[r]??=GOODS[r][3];S.peace??=[];S.rpeace??=[];S.ptd??={};S.bf??=0;S.cpos??=calcCenter();roadsReset();devNorm();S.ships??=[];for(const v of S.rv)v.fleet??=0;S.sq??=null;S.sqq??=[];S.tq??=[];S.cons??=[];S.upq??=[];S.rq??=null;S.arm??=0;S.zrh??=0;S.ach??=[];S.guide??=99;S.hist??=[];S.ally??=[];S.pday??={};if(S.ag===undefined)S.ag=Math.max(0,xpLevel()-1);S.rv.forEach((v,i)=>migrateRival(v,i));S.tas??=0;S.maden??=0;S.cevher??=0;S.cand??=null;S.newc??=[];S.env??=[];S.mail??=[];S.rel??={};S.pacts??=[];for(const i of S.peace||[])S.rel[i]??=20;for(const v of S.rv)v.ocak??=0;for(const a of S.asg||[]){a.tr??=randTraits();a.nm??=vName(a.id);}if(!S.res&&S.diff!==null)S.res=genRes();if(S.res&&S.diff!==null){const miss=['bakir','komur','altin','kalay'].filter(t=>!S.res.some(q=>q.t===t));if(miss.length)S.res.push(...genRes(miss,S.res));}S.bakir??=0;S.kalay??=0;S.komur??=0;if(S.diff!==null){S.wild??=genWild();if(S.camp===undefined)S.camp=genCamp();}}
function normalizeA(){applyMap(S.map,S.mseed);Object.assign(C3P,{sek:S.sek||'kita',reg:S.reg||'ic',kay:S.kay||'dengeli'});if(S.xp===undefined){S.xp=(S.day-1)*15+Math.max(0,S.b.length-2)*15+(S.done||[]).length*40+(S.wins||0)*60+(S.taken||[]).length*60;S.maxB=S.b.length;S.maxV=0;}if(S.diff===undefined)S.diff='orta';S.st??={};S.roads??=[];S.roads=S.roads.filter(r=>!OLD_ROADS.includes([r.t,...r.a,...r.b].join(',')));S.rv??=initRivals();S.well??=[687,708];S.oven??=[842,838];S.eraUp??=0;S.side??=0;S.req??=[];S.rid??=0;S.helped??=0;S.spd??=1;S.wx??='gunes';S.dl??=null;S.dv??=0;S.asg??=[];S.vid??=0;if(!S.hall){S.p??=S.b.map((_,i)=>{const o=oldSlot(i);return[o.x,o.y]});S.hall=hallSpot();if(!S.req.length)addReq();}S.p??=[];S.x??=[];S.m??=[770,700];S.nid??=0;S.wheat??=0;S.flour??=0;S.dec??=null;S.seen??=[];if(S.over==='win'&&S.taken.length<RIVALS.length)S.over=null;if(S.home)setHome(S.home[0],S.home[1]);else setHome(750,790);setRivals(S.rpos||RPOS_DEF);sync();dayT=Math.min(S.dayT||0,DAYLEN-.5);}
function boot(data){S=(data&&data.S)||load()||fresh();offT=S.savedAt||0;normalize();try{const v=localStorage.getItem('muhtarRot');if(v!==null&&touchDev)rotPref=v==='1';}catch(x){}migrateSlot();renderMenu();
 /* çizim ve döngü bütün modüller yüklenince başlar: kayıttaki çağ yapıları (js/tarih.js) ve yeni araçlar o zaman tanınır */const bas=()=>{render();fit();focus(VIEW,homeZ());try{R3.boot&&R3.boot();}catch(e){}requestAnimationFrame(loop);initAccount();};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bas,{once:true});else bas();}
window.claude?.hot?.snapshot?.(()=>({S}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
