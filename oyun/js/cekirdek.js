// ORIGEN — modül: cekirdek (tools/split_modules.js ile index.html ana betiğinden bölündü; yükleme sırası: cekirdek → ekonomi → rakipler → diplomasi → savas → cizim → arayuz)

const $=id=>document.getElementById(id),cv=$('c');let g=cv.getContext('2d');
const sayiId=v=>{if(typeof v==='number')return v;let h=0;for(const c of String(v))h=(h*31+c.charCodeAt(0))%9973;return h;}; // ortak dünyadaki askerlerin kimliği yazıdır; yer hesabı sayı ister
const KEY='muhtarKoy1',SLOTS=40;
const B={
 ev:{n:tr('Ev'),d:tr('4 kişilik yer açar'),o:20,a:0,w:0},
 tarla:{n:tr('Tarla'),d:tr('Buğday: yazın bol hasat, kışın boş'),o:10,a:0,w:1},
 degirmen:{n:tr('Değirmen'),d:tr('Buğdayı un yapar'),o:28,a:10,w:1},
 ekmek:{n:tr('Köy fırını'),d:tr('Unu ekmek yapar: 2 kat erzak'),o:22,a:10,w:1},
 bostan:{n:tr('Sebze bostanı'),d:tr('Her gün 5 sebze (kışın yok)'),o:18,a:0,w:1},
 meyve:{n:tr('Meyve bahçesi'),d:tr('Her gün 4 meyve, 2 altın'),o:25,a:10,w:1},
 ahir:{n:tr('Ahır ve kümes'),d:tr('Her gün 8 erzak, 3 altın'),o:35,a:25,w:1},
 pazar:{n:tr('Köy pazarı'),d:tr('Fazla erzak ve odunu altına çevirir'),o:35,a:8,w:1},
 oduncu:{n:tr('Oduncu'),d:tr('Her gün 9 odun'),o:5,a:8,w:1},
 kulube:{n:tr('Kışla'),d:tr('Bütün ordu tek yerde: asker eğitir ve barındırır (seviye başına 4+2), silah ve zırh geliştirir. Seviye 2 okçu yurdu (ok +%20), 3 süvari tavlası (atlı can +%20), 4 kuşatma atölyesi (seferde düşman −%15)'),o:30,a:10,w:0},
 ates:{n:tr('Ateş ocağı'),d:tr('Pişen yemek: her gün 2 erzak, 1 mutluluk'),o:8,a:0,w:0,cag:1,gen:{food:2,happy:1}},
 avkamp:{n:tr('Av kampı'),d:tr('Avcılar her gün 7 erzak getirir'),o:14,a:0,w:0,cag:1,gen:{food:7}},
 toplama:{n:tr('Toplayıcı çalılığı'),d:tr('Yemiş ve kök: her gün 5 erzak (kışın yok)'),o:6,a:0,w:0,cag:1,gen:{food:5,nowin:1}},
 fuzyon:{n:tr('Füzyon reaktörü'),d:tr('Sınırsız enerji: her gün 40 altın'),o:120,a:600,w:0,cag:1,gen:{gold:40}},
 dikey:{n:tr('Dikey çiftlik'),d:tr('Gökdelende tarım: her gün 40 erzak, kışın da'),o:100,a:400,w:0,cag:1,gen:{food:40}},
 liman:{n:tr('Tersane'),d:tr('Gemi üretilir (sıraya 5 gemi): denizaşırı halklara ulaşım, deniz ticareti, korsanlara karşı filo'),o:60,a:30,w:0,cag:1},
 uzay:{n:tr('Uzay limanı'),d:tr('Roketi yıldızlara fırlat: yolculuğun son durağı'),o:400,a:1500,w:0,cag:1},
 silahhane:{n:tr('Silahhane'),d:tr('Silah ve zırh geliştirilir: birlikler güçlenir'),o:30,a:25,w:0},
 kumes:{n:tr('Kümes'),d:tr('10 kümes hayvanı barındırır'),o:8,a:0,w:0},
 agil:{n:tr('Ağıl'),d:tr('10 koyun-keçi barındırır'),o:14,a:0,w:0},
 buyukahir:{n:tr('Büyük ahır'),d:tr('8 büyükbaş barındırır'),o:30,a:10,w:0},
 mandira:{n:tr('Mandıra'),d:tr('Sütten peynir: hayvan başı 1 altın'),o:25,a:12,w:1},
 samanlik:{n:tr('Samanlık'),d:tr('Kışın hayvan verimi düşmez'),o:16,a:0,w:0},
 kuyu:{n:tr('Kuyu'),d:tr('Su kaynağı: 12 kişiye su, kuraklıkta 3 ekim alanını sular'),o:10,a:2,w:0},
 cesme:{n:tr('Çeşme'),d:tr('Mutluluk +1, kuraklıkta 2 ekim alanını sular'),o:15,a:0,w:0},
 kahve:{n:tr('Köy kahvesi'),d:tr('Her gün mutluluk +2'),o:30,a:10,w:0},
 okul:{n:tr('Okul'),d:tr('Her gün mutluluk +2'),o:40,a:20,w:0},
 cami:{n:tr('Cami'),d:tr('Her gün mutluluk +3'),o:45,a:20,w:0},
 tasocak:{n:tr('Taş ocağı'),d:tr('Taşlığın yanına kurulur: her gün 4 taş'),o:15,a:6,w:1,near:'tas'},
 madenocak:{n:tr('Demir madeni'),d:tr('Demir damarının yanına: her gün 2 demir'),o:30,a:20,w:1,near:'maden'},
 kalayocak:{n:tr('Kalay ocağı'),d:tr('Kalay damarının yanına: her gün 2 kalay (tunç için bakırla karışır)'),o:26,a:18,w:1,near:'kalay'},
 bakirocak:{n:tr('Bakır ocağı'),d:tr('Bakır damarının yanına: her gün 2 bakır'),o:26,a:16,w:1,near:'bakir'},
 komurocak:{n:tr('Kömür ocağı'),d:tr('Kömür damarının yanına: her gün 3 kömür; kışın odun yerine yanar'),o:24,a:14,w:1,near:'komur'},
 altinocak:{n:tr('Altın ocağı'),d:tr('Altın damarının yanına: her gün altın çıkarır'),o:40,a:30,w:1,near:'altin'},
 cevherocak:{n:tr('Değerli taş ocağı'),d:tr('Cevher yatağının yanına: ara sıra değerli taş'),o:40,a:35,w:1,near:'cevher'},
 tasdepo:{n:tr('Maden ve hazine deposu'),d:tr('Bütün madenler, değerli taş ve altın tek depoda: +1000 maden, +20 değerli taş yeri, baskında altın kaybı yarıya iner'),o:24,a:8,w:0},
 hazine:{n:tr('Hazine odası'),d:tr('Değerli taş sığar: +20; baskında altının yarısı korunur'),o:30,a:40,w:0},
 okcuyurdu:{n:tr('Okçu yurdu'),d:tr('Okçular %20 sert vurur, %25 çabuk yetişir'),o:30,a:15,t:20,w:0},
 tavla:{n:tr('Süvari tavlası'),d:tr('Süvariler %20 dayanıklı, %25 çabuk yetişir'),o:35,a:20,t:20,w:0},
 kusatma:{n:tr('Kuşatma atölyesi'),d:tr('Seferde düşman savunması %15 zayıflar'),o:45,a:35,t:30,w:0},
 hisar:{n:tr('Hisar'),d:tr('Baskında ok atan sağlam bir burç olur; askerler +%10 can'),o:60,a:60,t:150,w:0},
 sur:{n:tr('Köy suru ve kapısı'),d:tr('Baskında düşman %25 yavaş ilerler'),o:30,a:20,t:120,w:0},
 medrese:{n:tr('Medrese'),d:tr('Bilgi yayılır: her gün +8 çağ puanı'),o:40,a:45,t:40,w:0},
 mezra:{n:tr('Mezra'),d:tr('Uzak yerleşim: 6 kişilik yer, günde 2 erzak'),o:30,a:10,t:10,w:0,gen:{food:2}},
 anit:{n:tr('Ulu anıt'),d:tr('Köyün gururu: her gün +3 mutluluk ve +25 puan'),o:300,a:400,t:600,w:0,gen:{happy:3}},
 asevi:{n:tr('Aşevi'),d:tr('Köylüler akşam yemeğini burada yer: çabuk doyarlar. Aşçı ister. Mutluluk +1'),o:24,a:8,w:1,gen:{happy:1}},
 lokanta:{n:tr('Lokanta'),d:tr('Büyük yemekhane: köylüler iki kat çabuk doyar. Aşçı ister. Mutluluk +2'),o:40,a:45,w:1,gen:{happy:2}},
 kiler:{n:tr('Kiler'),d:tr('Kış hazırlığı: bozulma yarıya iner, ambar +150'),o:22,a:6,w:0},
 saglik:{n:tr('Sağlık ocağı'),d:tr('Salgın ve hayvan hastalığını önler'),o:30,a:35,w:0},
 sera:{n:tr('Sera'),d:tr('Her gün 10 sebze, kışın da'),o:30,a:60,w:0},
 gunes:{n:tr('Güneş paneli'),d:tr('Elektrik satışı: her gün 10 altın'),o:10,a:90,w:0},
 ruzgar:{n:tr('Rüzgar türbini'),d:tr('Elektrik satışı: her gün 18 altın'),o:40,a:160,w:0}};
// ürün: [ad, depo adı, renk]
const PROD={balik:[tr('Balık'),tr('Balık deposu'),'#3f6e9c'],odun:[tr('Odun'),tr('Odun deposu'),'#8a5a30'],bugday:[tr('Buğday'),tr('Buğday ambarı'),'#c9a02f'],un:[tr('Un'),tr('Un deposu'),'#b9b09a'],ekmek:[tr('Ekmek'),tr('Ekmek deposu'),'#b8743a'],sebze:[tr('Sebze'),tr('Sebze deposu'),'#3f8a3f'],meyve:[tr('Meyve'),tr('Meyve deposu'),'#b8352a'],sut:[tr('Süt'),tr('Süt deposu'),'#5f8fa8'],yumurta:[tr('Yumurta'),tr('Yumurta deposu'),'#c98a5a'],bal:[tr('Bal'),tr('Bal deposu'),'#c98a1a']};
B.ambar={n:tr('Ürün ambarı'),d:tr('Bütün ürünler ve kiler tek yerde: üretim +%20, bozulma yarıya iner, +270 erzak yeri'),o:30,a:10,w:0};
B.ocak={n:tr('Maden ocağı'),d:tr('Bir damarın yanına kurulur: taş, demir, bakır, kalay, kömür, altın ya da değerli taş, en yakın damarı işler'),o:20,a:8,w:1,near:'*'};
B.barinak={n:tr('Hayvan barınağı'),d:tr('Büyükbaş, koyun-keçi ve kümes hayvanları tek yerde; samanlığı var, kışın verim düşmez'),o:24,a:6,w:0};
for(const k in PROD)B['d_'+k]={n:PROD[k][1],d:tr('{0} üretimi +%25{1}',PROD[k][0],k in {sebze:1,meyve:1,sut:1,balik:1,yumurta:1}?tr(', bozulmayı azaltır'):''),o:14,a:0,w:0,depo:k};
const DIFF={kolay:{n:tr('Kolay'),food:70,wood:100,gold:50,first:11,every:7,raid:1,enemy:1,prod:1.05,d:tr('Bol erzak ve fazla üretim; komşular ve baskınlar orta güçte')},
 orta:{n:tr('Orta'),food:45,wood:65,gold:25,first:8,every:6,raid:1.35,enemy:1.3,prod:1,d:tr('Dengeli köy hayatı; komşular ve baskınlar güçlü')},
 zor:{n:tr('Zor'),food:35,wood:45,gold:30,first:7,every:5,raid:1.7,enemy:1.65,prod:.85,d:tr('Kıt kaynak, çok sık ve kalabalık baskın, çok güçlü komşular')},
 gercek:{n:tr('Gerçekçi'),food:50,wood:65,gold:25,first:9,every:7,raid:1.15,enemy:1,prod:1,d:tr('Kimseye gizli destek yok; toprak yorulur, hastalık yayılır, yara geç iyileşir')}};
// gerçekçi kip açık mı; kuralları js/gercek.js'de. Göç: mutlu ve tok köye gelir. Göz: dolu ambar ve kasa haydudu çeker
const grc=()=>S&&S.diff==='gercek'&&!S.cevrim?1:0,grGoc=()=>grc()?Math.max(.12,Math.min(.8,.15+(S.happy-50)/70+(S.food>S.pop*6?.12:0))):1,grGoz=()=>grc()?Math.max(.75,Math.min(1.35,.75+(S.gold+S.food*.5)/(S.pop*45+260)*.4)):1;
const ROAD={patika:{n:tr('Patika'),d:tr('İnce ayak yolu'),w:18,c:['#8a7a4a','#a8905f'],cost:{wood:1},joy:.1,fast:1.15},
 toprak:{n:tr('Toprak yol'),d:tr('Köyün ana yolu'),w:30,c:['#8d7449','#b59766'],cost:{wood:2},joy:.2,fast:1.3},
 cakil:{n:tr('Çakıl yol'),d:tr('Kışın çamur olmaz'),w:32,c:['#857658','#aaa08a'],cost:{wood:2,gold:1},joy:.35,fast:1.4},
 tas:{n:tr('Taş döşeli yol'),d:tr('Arnavut kaldırımı'),w:34,c:['#6d5f4a','#7d7263'],cost:{wood:2,gold:2},joy:.55,fast:1.5},
 asfalt:{n:tr('Asfalt yol'),d:tr('En hızlı yol'),w:36,c:['#8a8578','#45474a'],cost:{gold:4},joy:.8,fast:1.7}};
const defaultRoads=()=>[]; // köyün içindeki yolları oyuncu yapar
const OLD_ROADS=[567,702,837,972].map(y=>'toprak,250,'+y+',1140,'+y).concat(['toprak,690,500,690,1100']);
const dz=()=>DIFF[S.diff]||DIFF.orta;
// komşular senin çağınla birlikte ilerler (bazıları bir adım geriden)
const rivalEra=i=>{const v=S.rv[i];return v&&v.era?Math.min(v.era,ERAS.length):Math.max(1,level()-(i%3===2?1:0)-(overseas(i)&&level()<6?1:0));};
const rivalL5=i=>cag()?A2L[Math.min(10,rivalEra(i))-1]:rivalEra(i);
// köyün savunma gücü: askerleri + savaşabilen halkı (nüfusun dörtte biri) + evinde savunmanın avantajı (×1,4)
const power=i=>{const v=S.rv[i];return Math.max(1,Math.round((v.guards+v.pop/4)*1.4*dz().enemy*(1+.15*(rivalEra(i)-1))));};
