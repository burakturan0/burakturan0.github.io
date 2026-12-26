// Muhtar: Mağaradan Yıldızlara — modül: çağa ve bölgeye göre yaban hayvanları. Kayda yazmaz: S.wild sürüleri eski görevleriyle (geyik av, domuz saldırgan, kurt ve ayı yırtıcı) aynen kalır, burada yalnız hangi tür oldukları belirlenir. Eski kayıtlar olduğu gibi çalışır.
// Bölgeler Anadolu ve Trakya'dır. Soğuk bozkır türleri (mamut, yünlü gergedan, ren geyiği) yalnız Balkanlar'a ve Kafkasya'ya komşu soğuk bölgelerde görünür.
// tür: [model, simge, ad, beslenme, bilgi, en çok görünen baş]
const YABT={
 mamut:[30,'🦣',tr('Yünlü mamut sürüsü'),tr('Bozkır otu, çalı'),tr('Buzul çağının dev otçulu; uzun tüyü ve yağ katmanı soğuktan korurdu. Anakarada yaklaşık 10.000 yıl önce yok oldu. Anadolu’nun sınır bölgelerindeki varlığı kesin değildir.'),4],
 gergedan:[31,'🦏',tr('Yünlü gergedan'),tr('Kısa ot'),tr('Yassı ön boynuzuyla karın altındaki otu açardı. Görmesi zayıftı, ürkünce saldırabilirdi. Yaklaşık 14.000 yıl önce yok oldu.'),2],
 maslan:[32,'🦁',tr('Mağara aslanları'),tr('Yaban atı, ren geyiği, bizon'),tr('Bugünkü aslandan iriydi; mağara resimlerinde yelesiz çizilmiştir. Yaklaşık 13.000 yıl önce yok oldu.'),4],
 msirtlan:[33,'🐆',tr('Mağara sırtlanları'),tr('Leş, yaban atı, geyik'),tr('Kemik kırabilen güçlü çenesi vardı; inlerinde biriken kemikler o çağın hayvanlarını bize anlatır.'),6],
 devgeyik:[34,'🦌',tr('Dev geyik sürüsü'),tr('Ot, yaprak'),tr('Boynuz açıklığı 3,5 metreyi bulurdu. Yaklaşık 7.700 yıl önce yok oldu.'),5],
 yabanokuz:[35,'🐂',tr('Yaban öküzü sürüsü'),tr('Ot, yaprak'),tr('Evcil sığırın atasıdır. Son yaban öküzü 1627’de Polonya’da öldü.'),6],
 yabanat:[36,'🐎',tr('Yaban atı sürüsü'),tr('Bozkır otu'),tr('Dik yeleli, kum rengi. Evcil atın yaban akrabasıdır.'),7],
 ren:[37,'🦌',tr('Ren geyiği sürüsü'),tr('Liken, ot'),tr('Dişisi de boynuzludur. Buzul çağında güneye kadar inmişti; bugün kutup bölgesinde yaşar.'),7],
 bizon:[38,'🦬',tr('Bozkır bizonu sürüsü'),tr('Ot'),tr('Yüksek omuzlu yaban sığırı. Buzul çağı bozkırının kalabalık otçuluydu.'),6],
 magaraayi:[42,'🐻',tr('Mağara ayısı'),tr('Bitki, yemiş, kök'),tr('Boz ayıdan iriydi ve çoğunlukla otla beslenirdi. Yaklaşık 24.000 yıl önce yok oldu.'),2],
 aslan:[41,'🦁',tr('Aslan sürüsü'),tr('Yaban öküzü, geyik'),tr('Asya aslanı Anadolu’da da yaşadı; Türkiye’deki son aslanlar 19. yüzyılın sonunda yok oldu.'),5],
 dagkecisi:[22,'🐐',tr('Yaban keçisi sürüsü'),tr('Ot, çalı, filiz'),tr('Evcil keçinin atasıdır; Toroslar ve Doğu Anadolu dağlarında hâlâ yaşar.'),7],
 yenimamut:[30,'🦣',tr('Yeniden canlandırılmış mamut (kurgu)'),tr('Bozkır otu'),tr('KURGU: Gen mühendisliğiyle geri getirildiği varsayılan sürü. Bugün böyle bir hayvan yoktur.'),4]};
// görev → [son çağ, bölgeye göre türler]; boş ya da '-' bugünkü tür (geyik, yaban domuzu, kurt, ayı) demektir. Aynı görevdeki sürüler listeyi sırayla paylaşır
const YABD={
 geyik:[[2,{trakya:'mamut yabanat ren',dogu:'mamut bizon yabanat',ic:'yabanat yabanokuz devgeyik',kara:'devgeyik yabanokuz -',ege:'yabanokuz - yabanat',akdeniz:'dagkecisi yabanokuz -',guneydogu:'yabanat yabanokuz dagkecisi'}],[4,{trakya:'- yabanokuz yabanat',dogu:'dagkecisi - yabanat',ic:'yabanat yabanokuz -',kara:'- yabanokuz',ege:'- yabanokuz',akdeniz:'dagkecisi - yabanokuz',guneydogu:'yabanokuz - yabanat'}],[6,{ic:'- yabanokuz',trakya:'- yabanokuz',kara:'- yabanokuz',dogu:'dagkecisi -',akdeniz:'dagkecisi -',guneydogu:'- yabanokuz'}],[19,{dogu:'- dagkecisi',akdeniz:'- dagkecisi'}],[25,{dogu:'- dagkecisi yenimamut',trakya:'- - yenimamut',ic:'- - yenimamut',akdeniz:'- dagkecisi'}]],
 domuz:[[2,{trakya:'- gergedan',dogu:'gergedan -'}]],
 kurt:[[2,{trakya:'- maslan',dogu:'maslan -',ic:'msirtlan maslan',kara:'- msirtlan',ege:'msirtlan -',akdeniz:'msirtlan -',guneydogu:'msirtlan -'}],[6,{dogu:'- aslan',ic:'- aslan',ege:'- aslan',akdeniz:'- aslan',guneydogu:'aslan -'}],[11,{dogu:'- aslan',guneydogu:'- aslan'}]],
 ayi:[[2,{trakya:'magaraayi',dogu:'magaraayi',ic:'magaraayi',kara:'magaraayi',ege:'magaraayi',akdeniz:'magaraayi',guneydogu:'magaraayi'}]]};
const yabCag=()=>typeof cag==='function'&&cag()?S.don||1:9;
function yabK(w){if(!w||!YABD[w.t])return null;const d=yabCag();for(const[s,B_]of YABD[w.t])if(d<=s){const L=(B_[S.reg]||'').split(' '),i=(S.wild||[]).filter(q=>q.t===w.t).findIndex(q=>q===w||q.id===w.id),k=L[Math.max(0,i)%L.length];return k&&k!=='-'?k:null;}return null;}
const YABE={geyik:14,domuz:39,kurt:12,ayi:13};
const yabM=w=>{const k=yabK(w);return k?YABT[k][0]:YABE[w.t]??14;},yabAd=w=>{const k=yabK(w);return k?YABT[k][2]:WILDN[w.t];},yabIk=w=>{const k=yabK(w);return k?YABT[k][1]:{geyik:'🦌',domuz:'🐗',kurt:'🐺',ayi:'🐻'}[w.t];},yabCok=w=>{const k=yabK(w);return k?YABT[k][5]:99;},yabBil=w=>{const k=yabK(w);return k?[YABT[k][2],YABT[k][3],YABT[k][4]]:null;};
