// ORIGEN — modül: ahır hayvanının ömrü, soyu ve seçici yetiştirme. Şimdilik yalnız koyun (SRT tablosuna tür eklenir). gen.js'ten sonra, arayuz.js'ten ÖNCE yüklenir.
// Kayıt: hayvanda e.sy={g 12 basamak (6 gen, her genden iki kopya), c 1 koç / 0 koyun, b doğduğu gün, a:[ana,baba] numarası, n kuşak, f akrabalık 0-1, gb:[doğum günü,koç] gebe, db son doğum}.
// S.sr={h hedef '' | yun | sut | sag, ko seçilen koç, kt:{ölmüş ataların [ana,baba,f] bilgisi}, gs:[[gün,yün,süt,sağlam,baş]], dg doğan, ol ölen}.
const SRT={koyun:{om:10,gb:5,ar:8,fy:5}},SRN=6,SROZ={yun:0,sut:1,sag:2},SRAD=()=>({yun:tr('Yün'),sut:tr('Süt'),sag:tr('Sağlamlık')});
const srVar=e=>!!(e&&SRT[e.k]),srL=s=>((s||S).x||[]).filter(srVar),srK=()=>S.sr??={h:'',ko:null,kt:{},gs:[],dg:0,ol:0},srAcik=()=>!!(S&&S.diff!==null&&!S.cevrim);
const srOzg=(e,k)=>{const g=e.sy.g,i=SROZ[k]*4;return(+g[i]+ +g[i+1]+ +g[i+2]+ +g[i+3])/36;},srYas=e=>(S.day-e.sy.b)/YAS;
// sağlamlık: genden gelen, eksi akrabalık bedeli
const srSag=e=>Math.max(0,srOzg(e,'sag')-e.sy.f*1.2);
const srGenYeni=r=>{let s='';for(let i=0;i<SRN*2;i++)s+=Math.floor((r||Math.random)()*10);return s;};
function srGenYavru(a,b){let s='';for(let i=0;i<SRN;i++)for(const p of[a,b]){let v=+p[i*2+(Math.random()<.5?0:1)];if(Math.random()<GMUT){v+=Math.random()<.5?-1:1;v=v<0?1:v>9?8:v;}s+=v;}return s;}
// geni olmayan hayvan (satın alınan ya da bulunan): genç yetişkin; koçsuz sürünün ikinci hayvanı koç olur
function srKur(){for(const e of srL())if(!e.sy){const L=srL().filter(q=>q!==e&&q.k===e.k&&q.sy);e.sy={g:srGenYeni(),c:L.length&&!L.some(q=>q.sy.c)?1:0,b:S.day-Math.round(YAS*(1.2+Math.random()*1.3)),a:[0,0],n:1,f:0};}}
// eski kayıt: verimi bozulmasın diye her hayvan genç, genleri numarasından; her beş hayvandan biri koç
KSGOC[2]=s=>{srL(s).forEach((e,i)=>{if(e.sy)return;let q=genHash('k'+e.id,11);const r=()=>{q=Math.imul(q^q>>>15,2246822519)+13|0;return((q^q>>>13)>>>0)/4294967296;};e.sy={g:srGenYeni(r),c:i%5===1?1:0,b:s.day-Math.round(YAS*(1.2+r()*3)),a:[0,0],n:1,f:0};});};
// ---- akrabalık: iki hayvandan rastgele alınan birer genin aynı atadan gelme olasılığı ----
function srAkraba(x,y){const K=srK().kt,M=new Map(),H=new Map(srL().filter(e=>e.sy).map(e=>[e.id,[e.sy.a[0],e.sy.a[1],e.sy.f]])),al=i=>H.get(i)||K[i]||null,f=(a,b,d)=>{if(!a||!b||d>12)return 0;if(a<b)[a,b]=[b,a];const q=al(a);if(a===b)return .5*(1+(q?q[2]:0));if(!q)return 0;const k=a+'_'+b;let v=M.get(k);if(v===undefined){v=.5*(f(q[0],b,d+1)+f(q[1],b,d+1));M.set(k,v);}return v;};return f(x,y,0);}
// yaşayanların beş kuşak gerisi tutulur, gerisi unutulur
function srBudama(){const o=srK(),H=new Map(srL().filter(e=>e.sy).map(e=>[e.id,e.sy.a])),G=new Set();let U=[...H.values()].flat();for(const e of srL())if(e.sy&&e.sy.gb)U.push(e.sy.gb[1]);for(let d=0;d<5&&U.length;d++){const Y=[];for(const i of U)if(i&&!G.has(i)){G.add(i);const q=H.get(i)||o.kt[i];if(q)Y.push(q[0],q[1]);}U=Y;}for(const i in o.kt)if(!G.has(+i))delete o.kt[i];}
function srCikar(e){srK().kt[e.id]=[e.sy.a[0],e.sy.a[1],e.sy.f];const i=S.x.indexOf(e);if(i>=0)S.x.splice(i,1);if(S.sr.ko===e.id)S.sr.ko=null;}
// ---- verim: ortalama hayvan 1; kuzu vermez, akrabalık düşürür ----
const srVer=(e,k)=>{if(!e.sy||!srAcik())return 1;return srYas(e)<1?0:(.5+srOzg(e,k))*(1-Math.min(.6,e.sy.f*.8));},srTop=(tur,k)=>S.x.reduce((t,e)=>e.k===tur?t+srVer(e,k):t,0);
const srOl=e=>e.sy&&srAcik()?Math.min(1,.5+.5*srYas(e))*(.94+.12*srOzg(e,'sag')):1;
const srPuan=e=>{const h=srK().h;return h?h==='sag'?srSag(e):srOzg(e,h)*.8+srSag(e)*.2-e.sy.f*.4:.5;};
// ---- eş seçimi: seçilen koç; yoksa hedefe uyan ve akraba olmayan ----
function srKoc(ana){const o=srK(),R=srL().filter(e=>e.k===ana.k&&e.sy.c&&srYas(e)>=1);if(!R.length)return null;const s=R.find(e=>e.id===o.ko);if(s)return s;return R.map(e=>[e,srPuan(e)-2.5*srAkraba(ana.id,e.id)+Math.random()*(o.h?.04:.3)]).sort((a,b)=>b[1]-a[1])[0][0];}
function srYer(e){for(let t=0;t<24;t++){const a=t*2.39,r=26+t*5,q=spot(e.k,e.x+Math.cos(a)*r,e.y+Math.sin(a)*r*.7);if(valid(e.k,q.x,q.y))return q;}return{x:e.x,y:e.y};}
// cinsiyet yarı yarıya; genç koyunu ya da genç koçu kalmamış sürüde eksik olan doğar (küçük sürü şanssızlıkla sönmesin)
function srCins(k){const G=srL().filter(e=>e.k===k&&srYas(e)<5),n=G.filter(e=>!e.sy.c).length;return!n?0:n>1&&n===G.length?1:Math.random()<.5?1:0;}
function srDogur(ana,koc){const f=koc?srAkraba(ana.id,koc.id):0,q=srYer(ana),e={k:ana.k,x:q.x,y:q.y,id:++S.nid,sy:{g:srGenYavru(ana.sy.g,koc?koc.sy.g:srGenYeni()),c:srCins(ana.k),b:S.day,a:[ana.id,koc?koc.id:0],n:Math.max(ana.sy.n,koc?koc.sy.n:1)+1,f:+f.toFixed(3)}};if(Math.random()<.04+f*.6)return 0;S.x.push(e);srK().dg++;return e;}
// boş yer: yaşlı koyunun yerine genci önceden doğar; yoksa dolu ağılda bütün sürü birlikte yaşlanıp tükenirdi
const srPay=p=>Math.ceil(penCap(p)*.3),srBos=p=>penCap(p)-penCount(p)+Math.min(srPay(p),srL().filter(e=>penOf(e.k)===p&&e.sy&&srYas(e)>5).length);
function srGun(msg){if(!srAcik()||!srL().length)return;const o=srK();srKur();for(const e of srL())o.kt[e.id]=[e.sy.a[0],e.sy.a[1],e.sy.f];/* elle satılanın da soyu bilinsin */let dog=0,olu=0,yok=0,sat=0;
 for(const e of srL()){const y=srYas(e),s=srSag(e);if(y>SRT[e.k].om+(s-.5)*4&&Math.random()<.14||y>=1&&s<.3&&Math.random()<(.3-s)*.03){srCikar(e);olu++;o.ol++;}}
 const kis=season()===3&&!count('barinak')&&!count('samanlik');
 for(const ana of srL()){const g=ana.sy.gb,T_=SRT[ana.k];if(!g||S.day<g[0])continue;delete ana.sy.gb;ana.sy.db=S.day;const koc=srL().find(e=>e.id===g[1])||{id:g[1],sy:{g:g[2],n:g[3]||1}},n=srSag(ana)>.45&&Math.random()<.2?2:1;for(let i=0;i<n&&srBos(penOf(ana.k))>0;i++)srDogur(ana,koc)?dog++:yok++;}
 /* çiftleşme */for(const k in SRT){const p=penOf(k),E=srL().filter(e=>e.k===k&&!e.sy.c&&srYas(e)>=1.2&&srYas(e)<8.5);let yer=srBos(p)-E.filter(e=>e.sy.gb).length;const P=E.map(srPuan).sort((a,b)=>a-b),es=o.h&&E.length>=5?P[Math.floor(E.length*.35)]:-1;
  if(S.food>=S.pop)for(const e of E){if(yer<=0)break;if(e.sy.gb||S.day-(e.sy.db??-99)<SRT[k].ar||srPuan(e)<es||Math.random()>(kis?.12:.3)/* barınaksız kışta seyrek */)continue;const q=srKoc(e);if(!q)break;e.sy.gb=[S.day+SRT[k].gb,q.id,q.sy.g,q.sy.n];o.kt[q.id]=[q.sy.a[0],q.sy.a[1],q.sy.f];yer--;}
  /* hedef varken dolu ağıldan her gün en çok bir hayvan ayrılır */if(o.h&&penCap(p)-penCount(p)<2){const L=srL().filter(e=>e.k===k),R=L.filter(e=>e.sy.c),K=L.filter(e=>srYas(e)>=1&&!e.sy.gb&&e.id!==o.ko&&L.filter(q=>q!==e&&q.sy.c===e.sy.c&&srYas(q)<6).length>=(e.sy.c?3:5)/* yerine geçecek gençler kalmadan satılmaz */);if(K.length){const v=K.sort((a,b)=>(srPuan(a)-(a.sy.c&&R.length>3?.3:0)-(srYas(a)>7?.3:0))-(srPuan(b)-(b.sy.c&&R.length>3?.3:0)-(srYas(b)>7?.3:0)))[0];srCikar(v);S.gold+=SRT[k].fy;sat++;}}}
 if(dog)msg.push(tr('🐑 Ağılda {0} kuzu doğdu.',dog));if(yok)msg.push(tr('🐑 {0} kuzu yaşamadı.',yok));if(olu)msg.push(tr('🐑 Sürüden {0} koyun öldü.',olu));if(sat)msg.push(tr('🐑 Hedefe uymayan bir koyun satıldı: +{0} altın.',SRT.koyun.fy));
 /* ortak otlak: genci ya da koçu kalmayan, çok akraba olan sürüye arada bir komşu sürüden hayvan karışır */{const Q=srL(),ek=!Q.length?-1:!Q.some(e=>!e.sy.c&&srYas(e)<6)?0:!Q.some(e=>e.sy.c&&srYas(e)<9)||srOrtF()>.2?1:-1;if(ek>=0&&srBos('kucuk')>-srPay('kucuk')&&Math.random()<.04){srKat(ek);msg.push(ek?tr('🐏 Komşu otlaktan bir koç sürüye karıştı.'):tr('🐑 Komşu otlaktan bir koyun sürüye karıştı.'));}}
 const L=srL();if(L.length>1&&S.day-(o.uy??-99)>25){const F=srOrtF();if(!L.some(e=>e.sy.c)){o.uy=S.day;msg.push(tr('🐏 Sürüde koç kalmadı: kuzu doğmaz. Hayvan barınağından ya da koyuna dokunarak koç al.'));}else if(F>.12){o.uy=S.day;msg.push(tr('🐏 Sürü birbirine akraba oldu: kuzular zayıf doğuyor. Dışarıdan koç al.'));}}
 if(S.day%10===0&&L.length){o.gs.push([S.day,...['yun','sut','sag'].map(k=>Math.round(srOrt(k)*100)),L.length]);if(o.gs.length>40)o.gs.shift();}srBudama();}
const srOrt=k=>{const L=srL().filter(e=>e.sy);return L.length?L.reduce((t,e)=>t+(k==='sag'?srSag(e):srOzg(e,k)),0)/L.length:0;},srOrtF=()=>{const L=srL().filter(e=>e.sy);return L.length?L.reduce((t,e)=>t+e.sy.f,0)/L.length:0;};
{const o=natureDay;natureDay=function(msg){const r=o.apply(this,arguments);try{srGun(msg);}catch(e){hataYaz(e,'suru');}return r;};}
// ---- dışarıdan koç: sürüyle akraba değildir ----
const SRFY=20;function srAlWhy(){return S.gold<SRFY?tr('Altın yetmiyor'):penCount('kucuk')>=penCap('kucuk')+srPay('kucuk')?tr('Ağıl dolu'):battle?tr('Savaş bitince'):'';}
function srKat(c){const a=srL()[0]||{k:'koyun',x:HOME.x+160,y:HOME.y+120},q=srYer(a);S.x.push({k:'koyun',x:q.x,y:q.y,id:++S.nid,sy:{g:srGenYeni(),c,b:S.day-Math.round(YAS*1.5),a:[0,0],n:1,f:0}});}
function srAl(){if(srAlWhy())return false;S.gold-=SRFY;srKat(1);say(tr('🐏 Uzak bir köyden koç alındı.'));sfx('place');return true;}
// ---- ekranlar ----
const srYuz=v=>'%'+Math.round(v*100);
function srHedef(){const o=srK(),A=SRAD(),w=srAlWhy();return'<div class="cols">'+[['',tr('Serbest'),tr('kendi hâlinde çoğalır')],...Object.keys(SROZ).map(k=>[k,A[k],tr('bu özellikte iyi olanlar üretilir')])].map(([k,a,t])=>'<button class="choice'+(o.h===k?' on':'')+'" data-sru="h:'+k+'"><b>'+(o.h===k?'✅ ':'')+a+'</b> <small>'+t+'</small></button>').join('')+'</div>'+(o.h?'<p><small>'+tr('Ağıl dolunca hedefe uymayan bir koyun satılır (+{0} altın).',SRT.koyun.fy)+'</small></p>':'')+'<button class="choice" data-sru="al" '+(w?'disabled':'')+'><b>🐏 '+tr('Uzak köyden koç al')+'</b> <small>'+tr('{0} altın · sürüyle akraba değildir',SRFY)+(w?' · '+w:'')+'</small></button>';}
function srHtml(){if(!srAcik())return'';srKur();const L=srL();if(!L.length)return'';const o=srK(),A=SRAD(),g=o.gs[0],F=srOrtF(),ku=L.filter(e=>srYas(e)<1).length,ko=L.filter(e=>e.sy.c&&srYas(e)>=1).length;
 return'<p><b>🐑 '+tr('Koyun sürüsü')+'</b> · '+tr('{0} koyun, {1} koç, {2} kuzu',L.length-ku-ko,ko,ku)+' · '+tr('{0}. kuşağa kadar',Math.max(...L.map(e=>e.sy.n)))+'</p><table class="kart">'+Object.keys(SROZ).map((k,i)=>bSat(A[k],'<b>'+srYuz(srOrt(k))+'</b>'+(g?' <small>'+tr('{0}. günde {1}',g[0],'%'+g[i+1])+'</small>':''))).join('')+bSat(tr('Akrabalık'),srYuz(F)+(F>.12?' · <b style="color:#b02a12">'+tr('yüksek: dışarıdan koç al')+'</b>':''))+'</table><p><small>'+tr('Yetiştirme hedefi')+'</small></p>'+srHedef();}
{const o=barinakHtml;barinakHtml=function(){return o.apply(this,arguments)+srHtml();};}
const srAd=e=>srYas(e)<1?tr('Kuzu'):e.sy.c?tr('Koç'):tr('Koyun');
// koyuna dokununca açılan kartın satırları (js/bilgi.js)
function srKart(e,alt){if(!srVar(e)||!srAcik())return alt||'';srKur();const z=e.sy,A=SRAD(),y=srYas(e),o=srK(),kim=i=>i?(srL().some(q=>q.id===i)?'':'✝ ')+tr('{0} numara',i):tr('bilinmiyor');
 return'<table class="kart">'+bSat(tr('Kimlik'),srAd(e)+' · '+tr('{0} numara',e.id)+' · '+(y<1?tr('{0} günlük',S.day-z.b):tr('{0} yaşında',Math.floor(y)))+(z.gb?' · '+tr('gebe, {0} gün kaldı',Math.max(1,z.gb[0]-S.day)):''))+bSat(tr('Soyu'),z.a[0]||z.a[1]?tr('{0}. kuşak · anası {1}, babası {2}',z.n,kim(z.a[0]),kim(z.a[1])):tr('dışarıdan geldi'))+bSat(tr('Verimi'),A.yun+' '+srYuz(srOzg(e,'yun'))+' · '+A.sut+' '+srYuz(srOzg(e,'sut'))+' · '+A.sag+' '+srYuz(srSag(e)))+(z.f>=.01?bSat(tr('Akrabalık'),srYuz(z.f)+' · '+tr('sağlığını ve verimini düşürüyor')):'')+'</table>'+(alt||'')+(z.c&&y>=1?'<button class="choice'+(o.ko===e.id?' on':'')+'" data-sru="ko:'+e.id+'"><b>🐏 '+(o.ko===e.id?tr('Damızlıktan çıkar'):tr('Sürünün koçu yap'))+'</b> <small>'+tr('bütün kuzular ondan olur')+'</small></button>':'')+srHedef();}
{const o=devClick;devClick=function(d){if(d.sru===undefined)return o.apply(this,arguments);if(!srAcik())return true;const[k,x]=d.sru.split(':'),q=srK();if(k==='h'&&(x===''||x in SROZ))q.h=x;else if(k==='ko')q.ko=q.ko===+x?null:+x;else if(k==='al')srAl();save();render();return true;};}
