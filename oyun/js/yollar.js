// Muhtar: Mağaradan Yıldızlara — modül: medeniyet yolları (yalnız Mağaradan Yıldızlara biçiminde; tarih.js'ten sonra yüklenir)
// Kayıt alanları: S.yol (seçili yol), S.yolP {yol: puan}, S.yolD (seçildiği gün), S.yolH (son atılım günü), S.yb {e,v,end} (süreli etki). Yol seçilmezse oyun eskisi gibidir.
// YOL[k] = [ad, simge, açıldığı çağ, her basamağın kazancı, bedeli, atılım [ad, bedel, etki], tanıtım]
const YOL={
asker:[tr('Askerî imparatorluk'),'⚔️',5,{pow:.03,heal:.01},{trade:-.06},[tr('Büyük talim'),{food:1},{buff:['pow',.1]}],tr('Kışlalar, surlar ve zaferlerle büyür.')],
bilim:[tr('Bilim ve araştırma uygarlığı'),'🔬',5,{rsx:.04},{pow:-.06},[tr('Bilim şenliği'),{gold:.4},{rs:4}],tr('Okullar, kütüphaneler ve buluşlarla büyür.')],
ticaret:[tr('Ticaret medeniyeti'),'⚖️',5,{trade:.03,gold:.4},{pow:-.06},[tr('Büyük panayır'),{food:1},{gold:1}],tr('Pazarlar, kervanlar ve barışla büyür.')],
deniz:[tr('Denizcilik uygarlığı'),'⚓',5,{fish:.05,trade:.015},{mine:-.08},[tr('Uzak sefer'),{wood:1},{gold:.6,food:1}],tr('Liman, tersane ve gemilerle büyür.')],
doga:[tr('Tarım ve doğa medeniyeti'),'🌾',5,{farm:.03,anim:.03,happy:.15},{mine:-.08},[tr('Hasat bayramı'),{gold:.2},{food:1.5,happy:6}],tr('Tarla, bahçe ve hayvanlarla büyür.')],
sanayi:[tr('Sanayi gücü'),'🏭',10,{prod:.025,build:.015},{happy:-.4},[tr('Üretim seferberliği'),{wood:1},{buff:['prod',.15]}],tr('Fabrikalar, atölyeler ve madenlerle büyür.')],
uzay:[tr('Uzay uygarlığı'),'🚀',14,{rsx:.02,prod:.015},{build:-.08},[tr('Fırlatma penceresi'),{gold:.6},{rs:3,sef:1}],tr('Fırlatma alanları, uydular ve seferlerle büyür.')],
dijital:[tr('Dijital toplum'),'💾',15,{rsx:.02,trade:.02},{mine:-.08},[tr('Açık veri günleri'),{gold:.3},{rs:3,buff:['trade',.1]}],tr('Bilgisayar, ağ ve veri merkezleriyle büyür.')],
yz:[tr('Yapay zekâ medeniyeti'),'🧠',17,{prod:.02,rsx:.02},{happy:-.4},[tr('Akıllı bakım'),{gold:.5},{cond:12,buff:['prod',.1]}],tr('Yapay zekâ merkezleri ve robotlarla büyür.')]};
const YOLP=[0,30,100,220,400],YOLR=['',tr('İlk adım'),tr('Tanınan'),tr('Öncü'),tr('Altın çağ'),tr('Efsane')],YOL_B=20,YOL_D=40;
const YOLK={dijital:'bilgim telefons radyoev tvk cipf verimk bazist cepf eticd netkafe akilsb kulucka'.split(' '),yz:'yzmerkez ilcipf robodepo robofab ikizm bakimR ototar kuantl kuantumh atiksiz'.split(' '),uzay:'firlat uzay aysehr helyom yorfab gunesuy uzotel goktas astmad gemit kolonim terraf antim yildizt uzakk yelkenu nesilb yildizh solucan evrenm'.split(' '),deniz:'liman tersane denizus'.split(' ')};
const yolAcik=k=>YOL[k][2]<=donNow(),yolLv=k=>k in(S.yolP||{})?YOLP.filter(p=>S.yolP[k]>=p).length:0,yolVar=()=>cag()&&S.rs&&donNow()>=5;
// eğilim: köyün bugünkü hâli hangi yola yakın (açık yollar arasında pay)
function yolEgilim(){const c={},K=S.b.reduce((o,k)=>{o[k]=(o[k]||0)+1;const g=kcatOf(k);c[g]=(c[g]||0)+1;return o;},{}),n=k=>YOLK[k].reduce((t,x)=>t+(K[x]||0),0),q=g=>c[g]||0,
 h={asker:1.3*q('savunma')+.12*(S.guards||0)+.3*Math.min(20,S.wins||0),bilim:1.5*q('egitim')+1.5*q('bilim')+.03*S.rs.done.length,ticaret:1.5*q('ticaret')+.4*(S.peace||[]).length+.6*(S.pacts||[]).length,deniz:2.5*n('deniz')+.7*(S.ships||[]).length,doga:.5*q('tarim')+.08*(S.x||[]).length,sanayi:.45*q('uret')+.3*q('maden'),dijital:1.6*n('dijital'),yz:2.2*n('yz'),uzay:1.6*n('uzay')};
 const L=Object.keys(YOL).filter(yolAcik),t=L.reduce((s,k)=>s+h[k],0)||1;return Object.fromEntries(L.map(k=>[k,h[k]/t]));}
const yolHiz=()=>S.yol?1+Math.min(2,(yolEgilim()[S.yol]||0)*Object.keys(YOL).filter(yolAcik).length):0;
// etki: seçili yol tam, bırakılan yollar miras olarak dörtte bir; bedel yalnız seçili yolda
function yolE(e){let v=0;if(!yolVar())return v;for(const k in S.yolP||{}){const n=yolLv(k),b=YOL[k]&&YOL[k][3][e];if(b)v+=b*n*(k===S.yol?1:.25);}if(S.yol)v+=YOL[S.yol][4][e]||0;if(S.yb&&S.yb.e===e&&S.day<S.yb.end)v+=S.yb.v;return v;}
{const o=ttE;ttE=function(e){return o(e)+(S&&S.rs?yolE(e):0);};}
{const o=rsPts;rsPts=function(){const p=o();return S&&S.rs?Math.round(p*(1+yolE('rsx'))):p;};}
{const o=nextDay;nextDay=function(){const d0=S&&S.day,r=o(...arguments);if(S&&cag()&&S.rs&&S.day>d0)yolGun();return r;};}
function yolGun(){if(!yolVar())return;if(!S.yol){if(!S.yolS&&!S.donUp){S.yolS=1;S.news=tr('🧭 Medeniyetin artık kendi yolunu seçebilir: çağ düğmesine dokun. {0}',S.news||'');}return;}
 const k=S.yol,l=yolLv(k),g=yolE('gold');S.yolP[k]=Math.min(YOLP[4],(S.yolP[k]||0)+yolHiz());if(g)S.gold+=Math.round(g*donNow());
 if(yolLv(k)>l){delete icons.yolanit;addXp(30);S.happy=Math.min(100,S.happy+4);const t=tr('{0} {1}: {2}',YOL[k][1],YOL[k][0],YOLR[l+1]);histAdd(t,1);S.news=t+'. '+(S.news||'');sfx('win');}
 // aynı yolu tutan barışçı komşularla yakınlık, iki askerî güç arasında gerginlik
 if(S.day%4===0)(S.rv||[]).forEach((v,i)=>{if(!(S.taken||[]).includes(i)&&rvYol(v)===k)relAdd(i,k==='asker'?-1:1);});}
// komşuların yolu: karakterleri ve çağları belirler, kazancı küçüktür
const rvYol=v=>{const e=v.era||1,s=v.strat;if(!cag()||e<donA(5))return'';if(e>=donA(21))return{savasci:'asker',ciftci:'doga',tuccar:'uzay',dengeli:'yz'}[s];if(e>=donA(15))return{savasci:'asker',ciftci:'doga',tuccar:'dijital',dengeli:'bilim'}[s];if(e>=donA(10))return{savasci:'asker',ciftci:'doga',tuccar:'ticaret',dengeli:'sanayi'}[s];return{savasci:'asker',ciftci:'doga',tuccar:'ticaret',dengeli:'bilim'}[s];};
{const o=rvStep;rvStep=function(v,i){const r=o(...arguments),y=rvYol(v),e=v.era||1;if(y&&S.day%5===0){if(y==='asker'){if(v.guards<rvArmyCap(v)&&v.food>v.pop*3)v.guards++;}else if(y==='doga')v.food+=4*e;else if(y==='sanayi')v.wood+=4*e;else if(y==='ticaret'||y==='dijital')v.gold+=3*e;else v.xp+=3*e;}return r;};}
const yolRv=v=>{const y=rvYol(v);return y?' · '+YOL[y][1]+' '+YOL[y][0]+(y===S.yol?' <b>'+(y==='asker'?tr('(rakip güç)'):tr('(aynı yoldasınız)'))+'</b>':''):'';};
// ---------- atılım ----------
const yolG=()=>Math.round(20*donNow()**1.25);
function yolBedel(k){const o={};for(const[g,v]of Object.entries(YOL[k][5][1]))o[g]=g==='gold'?Math.round(v*yolG()):g==='food'?Math.round(v*S.pop):Math.round(v*4*donNow());return o;}
const yolVarMi=k=>Object.entries(yolBedel(k)).every(([g,v])=>S[g]>=v),yolBek=()=>Math.max(0,YOL_B-(S.day-(S.yolH??-99)));
const yolAt=k=>{const f=YOL[k][5][2],L=[];if(f.gold)L.push('+'+Math.round(f.gold*yolG())+tr(' altın'));if(f.rs)L.push('+'+Math.round(f.rs*rsPts())+' '+tr('bilgi'));if(f.food)L.push('+'+Math.round(f.food*2*S.pop)+' '+tr('erzak'));if(f.happy)L.push(tr('mutluluk +')+f.happy);if(f.cond)L.push(tr('bütün yapılara bakım'));if(f.sef)L.push(tr('gezegen gemisi hemen hazır'));if(f.buff)L.push(tr('6 gün {0} +%{1}',TTN[f.buff[0]][0],Math.round(f.buff[1]*100)));return L.join(', ');};
function yolHamle(){const k=S.yol;if(!k||yolBek()||!yolVarMi(k)||battle)return;const f=YOL[k][5][2],t=yolAt(k);for(const[g,v]of Object.entries(yolBedel(k)))S[g]-=v;S.yolH=S.day;
 if(f.gold)S.gold+=Math.round(f.gold*yolG());if(f.rs){const n=Math.round(f.rs*rsPts());S.rs.cur?S.rs.got+=n:S.rs.bank=(S.rs.bank||0)+n;}if(f.food)S.food+=Math.round(f.food*2*S.pop);if(f.happy)S.happy=Math.min(100,S.happy+f.happy);if(f.cond&&S.cond)S.cond=S.cond.map(c=>Math.min(100,c+f.cond));if(f.sef)delete S.sefG;if(f.buff)S.yb={e:f.buff[0],v:f.buff[1],end:S.day+6};
 S.yolP[k]=Math.min(YOLP[4],S.yolP[k]+3);S.news=YOL[k][1]+' '+YOL[k][5][0]+': '+t+'.';sfx('win');save();render();}
function yolSec(k){if(!YOL[k]||!yolVar()||!yolAcik(k)||k===S.yol||S.yol&&S.day-S.yolD<YOL_D)return;S.yolP??={};S.yolP[k]??=0;S.yol=k;S.yolD=S.day;S.yolS=1;delete icons.yolanit;const t=tr('{0} Yolumuz belli oldu: {1}',YOL[k][1],YOL[k][0]);histAdd(t,1);S.news=t+'.';sfx('chime');save();render();}
// ---------- ekran ----------
const yolTxt=(o,n)=>Object.entries(o).map(([e,v])=>{const x=v*(n||1),s=x<0?'−':'+',a=Math.abs(x);return e==='rsx'?tr('bilgi {0}%{1}',s,Math.round(a*100)):e==='gold'?s+Math.round(a*donNow())+tr(' altın/gün'):TTN[e][0]+' '+s+(TTN[e][1]?tr('%{0}',+(a*100).toFixed(1)):+a.toFixed(2));}).join(', ');
const yolCip=()=>{if(!yolVar())return'';const k=S.yol;return'<button class="choice" data-ttv="yol"><b>'+(k?YOL[k][1]+' '+YOL[k][0]+'</b> <small>· '+YOLR[yolLv(k)]+(yolBek()?'':' · ✨ '+YOL[k][5][0])+'</small>':'🧭 '+tr('Medeniyet yolunu seç')+'</b> <small>'+tr('Köyün hangi alanda öne çıksın?')+'</small>')+'</button>';};
function yolHtml(){const E_=yolEgilim(),k=S.yol,P=x=>Math.round((E_[x]||0)*100),L=Object.keys(E_).sort((a,b)=>E_[b]-E_[a]),kal=k?Math.max(0,YOL_D-(S.day-S.yolD)):0,
 kart=(x,i)=>'<button class="choice" data-yol="'+x+'" '+(kal?'disabled':'')+'><b>'+YOL[x][1]+' '+YOL[x][0]+'</b>'+(!k&&!i?' <small>⭐ '+tr('köyüne en yakın')+'</small>':'')+'<br><small>'+YOL[x][6]+'<br>✅ '+tr('Her basamak: {0}',yolTxt(YOL[x][3]))+'<br>⚠️ '+yolTxt(YOL[x][4])+' · '+tr('eğilim %{0}',P(x))+(yolLv(x)?' · '+YOLR[yolLv(x)]:'')+'</small></button>',
 ust='<div class="tnav"><button data-ttv="don">'+tr('◀ Geri')+'</button><b style="flex:1">🧭 '+tr('Medeniyet yolu')+'</b><button data-act="rsclose">✕</button></div>',ile=Object.keys(YOL).filter(x=>!yolAcik(x)).map(x=>YOL[x][1]+' '+YOL[x][0]+' ('+DON[YOL[x][2]][0]+')').join(', ');
 if(!k)return ust+'<p>'+tr('Bir yol seç. Köyün o alanda geliştikçe yol daha hızlı ilerler. {0} gün sonra değiştirebilirsin; kazandığın basamaklar miras kalır.',YOL_D)+'</p><div class="cols">'+L.map(kart).join('')+'</div>'+(ile?'<p><small>🔭 '+tr('İleride: {0}',ile)+'</small></p>':'');
 const n=yolLv(k),p=S.yolP[k],a=YOLP[n-1],z=YOLP[n],b=yolBek(),M=Object.keys(S.yolP).filter(x=>x!==k&&yolLv(x)),o=L.filter(x=>x!==k),bd=yolBedel(k);
 return ust+'<div class="donk"><span>'+YOL[k][1]+'</span><div><small>'+tr('Basamak {0} / 5',n)+' · '+YOLR[n]+'</small><br><b>'+YOL[k][0]+'</b><br><small>'+YOL[k][6]+'</small></div></div>'+bar_(z?100*(p-a)/(z-a):100,z?tr('Sonraki basamak: <b>{0}</b> · yaklaşık {1} gün',YOLR[n+1],Math.ceil((z-p)/yolHiz())):tr('En yüksek basamak'))+
 '<p>✅ '+yolTxt(YOL[k][3],n)+'<br>⚠️ '+yolTxt(YOL[k][4])+(S.yb&&S.day<S.yb.end?'<br>✨ '+tr('{0} gün daha: {1} +%{2}',S.yb.end-S.day,TTN[S.yb.e][0],Math.round(S.yb.v*100)):'')+(M.length?'<br>🏺 '+tr('Miras: {0}',M.map(x=>YOL[x][1]+' '+YOL[x][0]+' ('+yolTxt(YOL[x][3],yolLv(x)*.25)+')').join('; ')):'')+'</p>'+
 '<button class="choice'+(b||!yolVarMi(k)?'':' on')+'" data-yolh="1" '+(b||!yolVarMi(k)?'disabled':'')+'><b>✨ '+YOL[k][5][0]+'</b> <small>('+resL(bd)+')<br>'+yolAt(k)+(b?' · '+tr('⏳ {0} gün sonra',b):'')+'</small></button>'+
 (n>1&&!count('yolanit')?'<p><small>🏛 '+tr('Kur menüsünde yolunun anıtı açıldı.')+'</small></p>':'')+'<details><summary>'+tr('Yolu değiştir')+(kal?' · '+tr('⏳ {0} gün sonra',kal):'')+'</summary><p><small>'+tr('Eski yolun basamakları dörtte bir güçle miras kalır; geri dönersen kaldığın yerden sürer.')+'</small></p><div class="cols">'+o.map(kart).join('')+'</div></details>'+(ile?'<p><small>🔭 '+tr('İleride: {0}',ile)+'</small></p>':'');}
{const o=donHtml;donHtml=function(){return o()+yolCip();};}
{const o=rsHtml;rsHtml=function(){return ttView==='yol'&&yolVar()?yolHtml():o();};}
{const o=devClick;devClick=function(d){if(d.yol||d.ttv==='yol')setTimeout(()=>{let e=document.querySelector('.tnav');while(e=e&&e.parentElement)e.scrollTop=0;},0);/* ekran baştan görünsün */if(d.yol){yolSec(d.yol);return true;}if(d.yolh){yolHamle();return true;}return o(d);};}
const yolFin=()=>S.yol?' · '+YOL[S.yol][1]+' '+YOL[S.yol][0]+' ('+YOLR[yolLv(S.yol)]+')':'';
// ---------- yol anıtı: simgesi seçilen yola, süsü basamağa göre değişir ----------
B.yolanit={n:tr('Yol anıtı'),d:tr('Medeniyet yolunun simgesini taşır, basamak yükseldikçe süslenir: mutluluk. Bir tane kurulur'),o:60,a:180,t:14,w:0,cag:1,gen:{happy:3}};
AGE_OF.yolanit=donA(5);CAT.koy.push('yolanit');KMAP.yolanit='kultur';BDON.yolanit=5;YK.yolanit=[tr('Taş ve çağın metali'),tr('Basamaklı kaide, sütun ve tepesinde yolun simgesi'),tr('Mutluluk'),tr('Yok')];
{const o=sprite;sprite=function(k){return o(String(k).startsWith('yolanit')?'magara':k);};}
{const o=why;why=function(k){if(k==='yolanit'){if(!cag()||!S.yol||yolLv(S.yol)<2)return'🔒 '+tr('Medeniyet yolunda 2. basamak');if(count(k)||(S.cons||[]).some(c=>c.k===k))return tr('Bir tane yeter');}return o(k);};}
