// ORIGEN — modül: insan genetiği. arayuz.js'ten ÖNCE yüklenir (eski kayıtlar açılırken gen verilir).
// Kayıt: köylüde ve çocukta g = 38 basamaklı yazı (19 gen, her genden iki kopya: biri anneden, biri babadan), ab = [anne, baba] adı. Görünüş ve yetenek bundan hesaplanır, ayrıca saklanmaz.
// Gen sırası: 0-1 boy · 2-3 yapı · 4-5 dayanıklılık · 6-7 hız · 8-9 ten · 10-11 saç rengi · 12 saç kıvrımı · 13-14 yüz · 15 el ustalığı · 16 toprak · 17 doğa · 18 bilgi
const GN=19,GMUT=.02,GTEN=['#f0cba6','#e8b78e','#e2ab80','#d79b70','#c98a5e','#b27c54','#9a6a48'],GSAC=['#2b1d14','#3e291b','#553821','#6f4a2b','#8a5f39','#ab7b4b'];
const genHash=(s,k)=>{let h=2166136261^(k||0);for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,1540483477);return(h^h>>>15)>>>0;};
// yeni gelen: ten ve saç orta tonlarda yoğun, ötekiler eşit dağılır. r verilirse rastgelelik ondan gelir
function genYeni(r){r=r||Math.random;let s='';for(let i=0;i<GN;i++)for(let k=0;k<2;k++){const u=i===8||i===9?1+(r()+r())*3.4:i===10||i===11?(r()+r())*3.4:r()*10;s+=Math.min(9,Math.floor(u));}return s;}
const genVar=g=>typeof g==='string'&&g.length===GN*2&&/^\d+$/.test(g);
// çocuk: her genden anne ve babanın birer kopyası; yüzde iki olasılıkla bir basamak değişir (uçta içeri döner, ortalama kaymaz)
function genCocuk(a,b,r){r=r||Math.random;if(!genVar(a))a=genYeni(r);if(!genVar(b))b=genYeni(r);let s='';for(let i=0;i<GN;i++)for(const p of[a,b]){let v=+p[i*2+(r()<.5?0:1)];if(r()<GMUT){v+=r()<.5?-1:1;if(v<0)v=1;else if(v>9)v=8;}s+=v;}return s;}
const genOrt=(g,...L)=>{let t=0;for(const i of L)t+=+g[i*2]+ +g[i*2+1];return t/(L.length*18);};
// görünen özellikler, 0-1 arası
function genOz(g){const o=genOrt,m=(i)=>Math.min(+g[i*2],+g[i*2+1])/9;return{boy:o(g,0,1),yapi:o(g,2,3),day:o(g,4,5),hiz:o(g,6,7),ten:o(g,8,9),/* koyu saç baskındır */sac:.6*(m(10)+m(11))/2+.4*o(g,10,11),kiv:o(g,12),yuz:Math.max(+g[26],+g[27])%6,el:o(g,15),toprak:o(g,16),doga:o(g,17),bilgi:o(g,18)};}
const genTip=z=>z.yapi<.34?0:z.yapi>.66?2:(z.day+z.hiz)/2>.56?3:1;
const GZ=new Map(),genZ=a=>{if(!a||!genVar(a.g))return null;let z=GZ.get(a.g);if(!z){if(GZ.size>900)GZ.clear();GZ.set(a.g,z=genOz(a.g));z.tip=genTip(z);}return z;};
// çizim için: ten ve saç rengi, yüz, beden, boy, yaş kademesi (r3d.js figure o.gen)
function genGor(a,yas){const z=genZ(a);if(!z)return null;const y=yas??a.yas??25;return{ten:Math.min(6,Math.floor(z.ten*7)),sac:Math.min(5,Math.floor(z.sac*8)),kiv:z.kiv>.62?1:0,yz:z.yuz,kl:[1,0,2,3][z.tip],boy:Math.round((z.boy-.5)*20)/20,ya:y>=60?3:y>=48?2:y>=20?1:0};}
const genKey=(a,yas)=>{const q=genGor(a,yas);return q?'g'+q.ten+q.sac+q.kiv+q.yz+q.kl+Math.round(q.boy*20)+q.ya:'';};
// etkisi küçük tutulur: en iyiyle en kötü arasında yaklaşık dörtte bir; ortalama 1 olduğu için köyün dengesi değişmez
const genK=(v,k)=>1+(v-.5)*k,genEn=a=>{const z=genZ(a);return z?genK(z.day,-.4):1;},genHz=a=>{const z=genZ(a);return z?genK(z.hiz,.24):1;};
const GIS=k=>{const c=typeof KMAP!=='undefined'?KMAP[k]:'';return['tarla','bostan','meyve','bag','degirmen','sera'].includes(k)||c==='tarim'?'toprak':['oduncu','avkamp','ahir','mandira','balikci','liman','toplama'].includes(k)?'doga':['egitim','bilim','saglik','yonetim'].includes(c)||['okul','medrese','saglik'].includes(k)?'bilgi':'el';};
{const o=workMul;workMul=function(i){const a=(S.asg||[]).find(q=>q.j==='b'+i),z=genZ(a);return o.apply(this,arguments)*(z?genK(z[GIS(S.b[i])],.3):1);};
 const n=newVillager;newVillager=function(){const c=(S.newc||[])[0],a=n.apply(this,arguments);a.g=c&&genVar(c.g)?c.g:genYeni();if(c&&c.ab)a.ab=c.ab;return a;};
 const l=civLine;civLine=function(a){return l.apply(this,arguments)+genHtml(a);};}
// huy da kısmen aileden gelir: anne babanın her huyu beşte iki olasılıkla geçer
function genHuy(mo,fa){const L=[...new Set([...(mo&&mo.tr||[]),...(fa&&fa.tr||[])])].filter(()=>Math.random()<.4),iyi=L.find(t=>TRAITS[t]&&TRAITS[t][2]),kotu=L.find(t=>TRAITS[t]&&!TRAITS[t][2]),r=[iyi,kotu].filter(Boolean);return r.length?r:randTraits();}
// doğan çocuğa anne babasından gen, huy ve onların adı yazılır (js/ekonomi.js, js/soy.js çağırır)
function genDog(c,mo,fa){c.g=genCocuk(mo&&mo.g,fa&&fa.g);c.tr=genHuy(mo,fa);c.ab=[mo&&mo.nm||'',fa&&fa.nm||''];return c;}
// lider: geni görünüşünden kurulur; halef başa geçince görünüşü geninden gelir
const genYaz=(g,L,v)=>{const s=g.split('');for(const i of L)s[i*2]=s[i*2+1]=Math.max(0,Math.min(9,v));return s.join('');};
function genLider(){const o=S.oy&&S.oy.o;if(!o)return genYeni();if(!genVar(o.g)){const L=S.look||LOOK0;o.g=genYaz(genYaz(genYeni(),[8,9],Math.round(L.ten*2)+1),[10,11],Math.min(7,(L.sac|0)*2+1));}return o.g;}
function genLook(a){const z=genZ(a);if(z&&S.look)S.look.ten=Math.max(0,Math.min(TEN.length-1,Math.round(z.ten*(TEN.length-1))));}
// ---- eski kayıt: herkes bugünkü tenini ve saçını korur (eski renk numarası id'den hesaplanıyordu) ----
const genSay=k=>{let h=7;for(const c of String(k))h=(h*31+c.charCodeAt(0))|0;return Math.imul(h+11,2654435761)>>>0;};
function genEski(id){let q=genHash('g'+id,7);const r=()=>{q=Math.imul(q^q>>>15,2246822519)+13|0;return((q^q>>>13)>>>0)/4294967296;},g=genYeni(r).split(''),n=genSay('v'+id),yaz=(i,v)=>{const a=Math.max(0,Math.min(9,v));g[i*2]=a;g[i*2+1]=a;},t=[2,3,4,1,6][(n>>>12)%5],s=[2,3,1,4,2][(n>>>16)%5];for(const i of[8,9])yaz(i,Math.ceil(t*9/7));for(const i of[10,11])yaz(i,Math.ceil(s*9/8));return g.join('');}
KSGOC[1]=s=>{const M=new Map();for(const a of s.asg||[]){if(!genVar(a.g))a.g=genEski(a.id);M.set(a.id,a);}for(const c of s.kids||[]){const p=(c.p||[]).map(i=>M.get(i));if(!genVar(c.g))c.g=p[0]||p[1]?genCocuk((p[0]||p[1]).g,(p[1]||p[0]).g):genYeni();if(!c.ab&&p[0])c.ab=[p[0].nm||'',p[1]&&p[1].nm||''];}for(const c of s.newc||[])if(!genVar(c.g))c.g=genYeni();};
// ---- köylü sayfası ----
const GTX={tip:()=>[tr('zayıf'),tr('orta yapılı'),tr('dolu'),tr('fit')],yat:{el:()=>tr('el işine yatkın'),toprak:()=>tr('toprağa yatkın'),doga:()=>tr('doğaya yatkın'),bilgi:()=>tr('öğrenmeye yatkın')}};
function genHtml(a){const z=genZ(a);if(!z)return'';const L=[z.boy>.62?tr('uzun boylu'):z.boy<.38?tr('kısa boylu'):tr('orta boylu'),GTX.tip()[z.tip]],y=['el','toprak','doga','bilgi'].map(k=>[z[k],k]).sort((p,q)=>q[0]-p[0])[0];if(z.day>.64)L.push(tr('dayanıklı'));else if(z.day<.36)L.push(tr('çabuk yorulur'));if(z.hiz>.64)L.push(tr('çevik'));if(y[0]>.6)L.push(GTX.yat[y[1]]());return'<br><small class="gnz">🧬 '+L.join(' · ')+(a.ab&&(a.ab[0]||a.ab[1])?' · '+tr('annesi {0}, babası {1}',esc(a.ab[0]||'—'),esc(a.ab[1]||'—')):'')+'</small>';}
