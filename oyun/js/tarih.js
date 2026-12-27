// ORIGEN — modül: tarih. 25 tarihî çağ, mevcut 10 kademeli çağ sisteminin (level) üstünde ilerler; yalnız Mağaradan Yıldızlara biçiminde görünür.
// Kayıt alanları: S.don (çağ 1-25), S.donDay, S.znc {zincir:basamak}, S.atesOn. Eski kayıtta yoksa kademeden türetilir.
// [ad, simge, tarih, kademe, hedefler [[tür,anahtar,adet]], özet]  tür: b yapı, m mal, p nüfus
const DON=[null,
[tr('İlkel Taş Devri'),'🪨',tr('MÖ 3.300.000 – 100.000'),1,[['b','yontma',1],['m','tasarac',6],['p','',7]],tr('Mağara, ateş, taş alet, sopa ve mızrak. Küçük bir kabile avlanıp toplayarak yaşar.')],
[tr('Gelişmiş Taş Devri'),'🏹',tr('MÖ 100.000 – 10.000'),1,[['b','tabaklama',1],['b','resimli',1],['m','post',3],['p','',10]],tr('Kemik iğne, deri giysi, saplı balta, mağara resmi ve ilk çadırlar.')],
[tr('Neolitik Çağ'),'🌾',tr('MÖ 10.000 – 4.500'),2,[['b','tarla',1],['b','kilcukur',1],['b','comlek',1],['m','seramik',6],['p','',20]],tr('Tarım, evcil hayvan, kerpiç köy, çömlek ve ambar.')],
[tr('Bakır Çağı'),'🟤',tr('MÖ 5.000 – 3.300'),3,[['b','eritme',1],['b','bakirci',1],['m','bakiralet',6],['p','',28]],tr('İlk metal aletler, maden ocakları, büyük yerleşimler ve ticaret.')],
[tr('Tunç Çağı'),'🔔',tr('MÖ 3.300 – 1.200'),3,[['b','karum',1],['b','tunchane',1],['b','arastirma',1],['m','alet',6],['p','',34]],tr('Tunç silahlar, surlar, saraylar, tekerlek ve yazı.')],
[tr('Demir Çağı ve Antik Uygarlıklar'),'🏛️',tr('MÖ 1.200 – MS 500'),4,[['b','demirhane',1],['b','darphane',1],['b','degirmen',1],['m','demirk',8],['p','',38]],tr('Demir, taş yollar, su kemerleri, antik şehirler ve kütüphaneler.')],
[tr('Erken Orta Çağ'),'🛡️','500 – 1000',5,[['b','motte',1],['b','zirhci',1],['m','silah',8],['p','',42]],tr('Ahşap ve taş kaleler, zincir zırh, süvari ve değirmenler.')],
[tr('Yüksek ve Geç Orta Çağ'),'🏰','1000 – 1500',5,[['b','loncae',1],['b','saatkule',1],['m','mobilya',4],['m','giysi',6],['p','',46]],tr('Büyük kaleler, arbalet, ilk toplar, üniversiteler ve mekanik saatler.')],
[tr('Rönesans ve Keşifler'),'🧭','1400 – 1750',6,[['b','camevi',1],['b','matbaae',1],['b','tersane',1],['m','cam',8],['p','',54]],tr('Pusula, harita, matbaa, teleskop, tüfek ve okyanus gemileri.')],
[tr('Birinci Sanayi Devrimi'),'🚂','1750 – 1850',7,[['b','komurkuyu',1],['b','dokumaf',1],['b','garB',1],['m','kumas',12],['m','dokme',6],['p','',58]],tr('Buhar makinesi, fabrika, demiryolu ve kömür.')],
[tr('İkinci Sanayi Devrimi'),'💡','1850 – 1914',7,[['b','celikh',1],['b','santral',1],['b','petrolk',1],['m','celik',8],['m','makine',5],['p','',62]],tr('Elektrik, ampul, telefon, otomobil, çelik ve petrol.')],
[tr('Erken Modern Savaş ve Havacılık'),'✈️','1914 – 1939',8,[['b','ucakf',1],['b','radyoev',1],['b','barajH',1],['m','ucakm',3],['p','',66]],tr('Tank, uçak, radyo, kamyon ve modern hastane.')],
[tr('Elektronik ve Nükleer Çağ'),'☢️','1939 – 1950',8,[['b','elektronf',1],['b','plastikf',1],['b','bilgim',1],['m','elektronik',8],['m','plastik',8],['p','',68]],tr('Jet motoru, radar, roket, ilk bilgisayarlar ve atom enerjisi.')],
[tr('Soğuk Savaş ve Uzay Çağı'),'🛰️','1950 – 1990',8,[['b','cipf',1],['b','tvk',1],['b','firlat',1],['m','cip',8],['p','',70]],tr('Uydu, uzay aracı, mikroçip, televizyon ve otoyol.')],
[tr('Dijital Devrim'),'💻','1990 – 2010',8,[['b','cepf',1],['b','verimk',1],['b','eticd',1],['m','cepm',8],['p','',72]],tr('İnternet, cep telefonu, GPS ve elektronik ticaret.')],
[tr('Akıllı Teknoloji Çağı'),'📱','2010 – 2020',8,[['b','gunes',1],['b','pilf',1],['b','akilsb',1],['m','pil',8],['p','',74]],tr('Akıllı telefon, bulut, elektrikli araç ve akıllı şehir.')],
[tr('Yapay Zekâ ve İleri Teknoloji'),'🤖','2020 – 2026',8,[['b','yzmerkez',1],['b','ilcipf',1],['b','eotof',1],['m','yzcip',8],['m','eoto',4],['p','',76]],tr('Üretken yapay zekâ, ileri çip ve batarya, insansız sistemler.')],
[tr('Otonom Medeniyet'),'🦾',tr('2027 – 2040 (öngörü)'),9,[['b','robofab',1],['b','ototar',1],['b','ikizm',1],['m','robotg',8],['p','',79]],tr('Robot işçiler, otonom tarım ve akıllı şehir yönetimi.')],
[tr('Biyoteknoloji ve Enerji Devrimi'),'🧬',tr('2040 – 2060 (öngörü)'),9,[['b','genlab',1],['b','dikeyt',1],['b','organb',1],['m','nanom',8],['m','organy',4],['p','',82]],tr('Kişiye özel tıp, dikey tarım ve füzyon araştırmaları.')],
[tr('Megakent Çağı'),'🏙️',tr('2060 – 2100 (öngörü)'),9,[['b','arkoloji',1],['b','moduly',1],['b','yasamk',1],['m','modul',10],['p','',86]],tr('Dikey şehirler ve kendini onaran yapılar.')],
[tr('Yeni Nesil Uzay Çağı'),'🌙',tr('2100 – 2150 (kurgu)'),9,[['b','aysehr',1],['b','helyom',1],['b','yorfab',1],['m','yorkris',8],['p','',90]],tr('Ay şehirleri, Mars kolonileri ve uzay fabrikaları.')],
[tr('Gezegenler Arası Medeniyet'),'🪐',tr('2150 – 2200 (kurgu)'),10,[['b','uzay',1],['b','kolonim',1],['b','gemit',1],['m','gemip',8],['p','',94]],tr('Uzay limanları ve gezegenler arası ticaret.')],
[tr('Yıldızlararası Keşif'),'🌠',tr('2200 – 2300 (kurgu)'),10,[['b','antim',1],['b','yildizt',1],['b','uzakk',1],['m','antimad',10],['m','yildizg',8],['p','',98]],tr('Yıldız gemileri ve uzak koloniler.')],
[tr('Galaktik Medeniyet'),'🌌',tr('2300 – 2500 (kurgu)'),10,[['b','dysonk',1],['b','yildizoc',1],['b','galmec',1],['m','tohumg',8],['m','yildizc',8],['p','',102]],tr('Birden çok yıldız sisteminde şehirler.')],
[tr('Kozmik Uygarlık'),'✨',tr('2500 ve sonrası (kurgu)'),10,[['b','evrenm',1],['b','yapgez',1],['b','hafizaA',1],['b','uzay',1],['m','gezegenc',6],['p','',106]],tr('Yıldız ölçeğinde yapılar ve yapay dünyalar.')]];
const DONN=DON.length-1,donA=d=>DON[d][3],donFirst=a=>{for(let d=1;d<=DONN;d++)if(donA(d)===a)return d;return DONN;},donNow=()=>S&&S.don||1;
// ---------- buluşların künyesi: kimlik|çağ|yaklaşık tarih|bilinen ilk yer ----------
const KUN={};for(const l of `ates|1|en az 1 milyon yıl önce; yaygın kullanım yaklaşık 400 bin yıl önce|Wonderwerk Mağarası, Güney Afrika
tasalet|1|yaklaşık 3,3 milyon yıl önce|Lomekwi, Kenya
avcilik|1|ahşap mızraklar yaklaşık 300 bin yıl önce|Schöningen, Almanya
toplay|1|insanlığın başlangıcından beri|Afrika
barinak0|1|yaklaşık 400 bin yıl önce (tartışmalı)|Terra Amata, Fransa
topluluk|1|kesin tarih bilinmiyor|Afrika
isaret|2|kesin tarih bilinmiyor|birçok bölge
zipkin|2|yaklaşık MÖ 90.000 (tartışmalı)|Katanda, Kongo
dokbas|2|bükülmüş lifler yaklaşık MÖ 50.000 – 30.000|Avrupa ve Kafkasya
sifa0|2|kesin tarih bilinmiyor; en az on binlerce yıl önce|birçok bölge
anlati|2|en az 45 bin yıl önce|Sulawesi, Endonezya; Chauvet, Fransa
yay|2|yaklaşık 60 bin yıl önce (dolaylı kanıt)|Sibudu Mağarası, Güney Afrika
tarim0|3|yaklaşık MÖ 9.500|Bereketli Hilal
hayvan0|3|yaklaşık MÖ 8.500 (köpek daha eski)|Güneydoğu Anadolu ve Zagros
tohum|3|yaklaşık MÖ 9.000|Bereketli Hilal
cilali|3|yaklaşık MÖ 9.000; Japonya ve Avustralya’da daha eski|birçok bölge
kerpic|3|yaklaşık MÖ 9.000|Yakındoğu (Eriha)
depo0|3|yaklaşık MÖ 9.300|Dhra', Ürdün
takas|3|obsidyen takası yaklaşık MÖ 9.000|Anadolu
koy0|3|yaklaşık MÖ 9.000|Çayönü ve Eriha
balik1|3|yaklaşık MÖ 8.300 (Antrea ağı)|Karelya
balik2|6|kürekli ve yelkenli balıkçı teknesi yaklaşık MÖ 1.000|Akdeniz
sal0|3|yaklaşık MÖ 8.000 (Pesse kanosu)|Hollanda
canak|3|yaklaşık MÖ 18.000 (Çin); Yakındoğu’da MÖ 7.000|Çin
dokuma|3|yaklaşık MÖ 7.000|Yakındoğu ve Anadolu
sulu3|3|yaklaşık MÖ 6.000|Mezopotamya
bakirN|4|dövme bakır MÖ 8.000; eritme yaklaşık MÖ 5.000|Anadolu, Balkanlar
eritme0|4|yaklaşık MÖ 5.000|Belovode, Sırbistan
seramik|4|çömlekçi çarkı yaklaşık MÖ 4.000|Mezopotamya
dokuma2|4|yaklaşık MÖ 4.400|Mısır
ticaret3|4|yaklaşık MÖ 4.000|Mezopotamya
tekerlek|5|yaklaşık MÖ 3.500|Mezopotamya, Karadeniz’in kuzeyi ve Orta Avrupa
tekerlek3|5|yaklaşık MÖ 3.500|Mezopotamya ve Avrupa
tunc|5|yaklaşık MÖ 3.300|Mezopotamya ve Anadolu
tuncalet|5|yaklaşık MÖ 3.000|Mezopotamya
yazi|5|yaklaşık MÖ 3.200|Sümer (Uruk) ve Mısır
muhur|5|yaklaşık MÖ 3.500|Mezopotamya
sehir3|5|yaklaşık MÖ 3.000|Uruk
ordu3|5|yaklaşık MÖ 2.500|Sümer
demirN|6|yaklaşık MÖ 1.200’de yaygın|Anadolu
demirx|6|yaklaşık MÖ 1.200’de yaygın|Anadolu
demirsaban|6|yaklaşık MÖ 1.000|Yakındoğu; Çin’de MÖ 5. yy|
yol4|6|yaklaşık MÖ 500 (Kral Yolu); MÖ 312 (Via Appia)|Pers ve Roma
mimari4|6|yaklaşık MÖ 600|Yunanistan
para|6|yaklaşık MÖ 630|Lidya, Anadolu
devlet|6|yaklaşık MÖ 550|Pers İmparatorluğu
falanj|6|yaklaşık MÖ 650|Yunanistan
tip4|6|yaklaşık MÖ 400|Kos, Yunanistan
felsefe|6|yaklaşık MÖ 600|Milet, Anadolu
posta4|6|yaklaşık MÖ 550|Pers İmparatorluğu
kervan4|6|yaklaşık MÖ 130 (İpek Yolu)|Çin – Akdeniz
sulama|6|yaklaşık MÖ 700 (kanat, su kemeri)|İran ve Asur
kanal|11|modern kanalizasyon yaklaşık 1860; Roma’da MÖ 600|Londra
degirmen5|7|su değirmeni MÖ 1. yy; yel değirmeni yaklaşık 9. yy|Akdeniz; İran
demirci5|7|yaklaşık 700 – 900|İslam dünyası ve Avrupa
kale5|7|yaklaşık 900|Avrupa
ucluk|7|yaklaşık 800|Avrupa
kervansaray|7|yaklaşık 10. – 11. yy|İran ve Anadolu
savunma5|8|yaklaşık 1100|Avrupa ve Yakındoğu
zanaat5|8|yaklaşık 12. yy|Avrupa; Anadolu’da ahilik 13. yy
lonca|8|yaklaşık 12. – 13. yy|Avrupa ve Anadolu
deniz5|8|pusulayla denizcilik yaklaşık 1100|Çin
medrese5|8|medrese 11. yy (Nizamiye); üniversite 1088|Bağdat; Bologna
diplomasi|8|yaklaşık 13. yy|İtalya
ordu5|8|yaklaşık 14. yy|Osmanlı ve Avrupa
darussifa|8|yaklaşık 1206 (Gevher Nesibe)|Kayseri, Anadolu
kagit|8|yaklaşık 105 (Çin); Avrupa’da 12. yy|Çin
yapi|8|yaklaşık 12. yy|Avrupa ve Anadolu
barut|9|barut 9. yy (Çin); tüfekte yaygın 16. yy|Çin
matbaa|9|yaklaşık 1450 (metal harf); Çin’de hareketli harf 1040|Mainz, Almanya
yenibitki|9|Avrupa’ya gelişi 16. yy|Amerika
banka|9|yaklaşık 1397 (Medici)|Floransa
gemi6|9|yaklaşık 1450 (karavel)|Portekiz
bilim6|9|yaklaşık 1620|Avrupa
anatomi|9|1543 (Vesalius)|Padova
kubbe|9|1436 (Floransa kubbesi); 16. yy Mimar Sinan|İtalya ve Osmanlı
cam6|9|yaklaşık 1450 (kristal cam)|Murano, Venedik
derinmaden|9|yaklaşık 1550|Orta Avrupa
denizcilik|9|yaklaşık 15. yy|Portekiz ve Osmanlı
kent|9|yaklaşık 16. yy|Avrupa
buhar|10|1712 (Newcomen), 1769 (Watt)|Britanya
fabrika|10|yaklaşık 1771|Cromford, İngiltere
demiryolu|10|1825|Stockton–Darlington, İngiltere
komur7|10|yaklaşık 1780|Britanya
mekanik|10|yaklaşık 1785 (mekanik tezgâh)|Britanya
asi|10|1796 (Jenner)|İngiltere
okul7|10|1763 (Prusya)|Prusya
borsa|10|1602 (Amsterdam); sanayi şirketleri 19. yy|Hollanda
dinamit|11|1867 (Nobel)|İsveç
seri|11|1913 (yürüyen bant)|ABD
elektrik|11|1882 (ilk kent santralleri)|Londra ve New York
telgraf|11|telgraf 1837, telefon 1876|Britanya ve ABD
celik7|11|1856 (Bessemer)|İngiltere
gubre|11|1909 – 1913 (Haber–Bosch)|Almanya
tufek|11|yaklaşık 1866|ABD ve Avrupa
belediye|11|yaklaşık 1850|Avrupa
betonarme|11|1867 (Monier)|Fransa
ordu|11|yaklaşık 19. yy|Avrupa
bilimN|11|yaklaşık 19. yy|Avrupa
zirh|12|1916|Britanya ve Fransa
balik3|12|yaklaşık 1910|Kuzey Avrupa
sebeke|11|yaklaşık 1850|Avrupa ve ABD
dzkuvvet|12|yaklaşık 1914|Britanya ve Almanya
havacilik|12|1903 (ilk uçuş), 1914 (askerî)|ABD ve Avrupa
hsavunma|13|yaklaşık 1935 – 1940 (radar)|Britanya
elektronik|13|1904 (tüp), 1947 (transistör)|Britanya ve ABD
bilgisayar|13|1941 – 1946|Almanya, Britanya ve ABD
roket|13|1926 (sıvı yakıt), 1944|ABD ve Almanya
modsaglik|13|1942 (penisilinin yaygınlaşması)|Britanya ve ABD
otomasyon|14|1961 (ilk sanayi robotu)|ABD
muhendis|14|yaklaşık 1960|ABD
modtarim|14|yaklaşık 1960 (Yeşil Devrim)|Meksika ve Hindistan
ulasim8|14|yaklaşık 1956 (otoyol ağı)|ABD ve Almanya
lojistik8|14|1956 (konteyner)|ABD
soguk|14|yaklaşık 1950|ABD
modordu|14|yaklaşık 1960|ABD ve SSCB
uydu|14|1957 (Sputnik)|SSCB
istasyon|14|1971 (Salyut 1)|SSCB
adasefer|14|yaklaşık 20. yy|birçok ülke
internet|15|1969 (ARPANET), 1991 (Web)|ABD ve İsviçre
eticaret|15|yaklaşık 1995|ABD
tekno|15|yaklaşık 1990|ABD ve Japonya
katilim|15|yaklaşık 1990|birçok ülke
yenienerji|16|yaklaşık 2010 (ucuz güneş ve rüzgâr)|Almanya, Çin ve ABD
robotik|16|yaklaşık 2010|Japonya ve Güney Kore
yz|18|öngörü|–
ilerirobot|18|öngörü|–
akilli|18|öngörü; pilot şebekeler 2010’larda|–
genetik|19|öngörü; CRISPR 2012|–
nano|19|öngörü; laboratuvarda var|–
uzaymaden|22|kurgu; 2020’lerde yalnız örnek getirme|–
gezegen|22|öngörü; robot keşifleri 1970’lerden beri|–
fuzyonE|22|öngörü; deneylerde kısa süreli başarı (2022)|–
koloni|22|kurgu|–
kuantum|22|öngörü; laboratuvarda erken örnekler|–
seyir|23|kurgu|–`.split('\n')){const p=l.split('|');KUN[p[0]]={d:+p[1],t:p[2],y:p[3]};}
// ---------- yeni buluşlar: kimlik|alan|çağ|ad|önce|etki|tarih|yer|gerçeklik (g gerçek, o öngörü/deneysel, k kurgu) ----------
{for(const c of[['savun','🏰',tr('Savunma')],['oto','🤖',tr('Yapay zekâ ve otomasyon')]])TTC.push(c);
RS.yay[2]=TT.yay.age=1;RS.ilerirobot[0]=tr('Gelişmiş robotik');RS.roket[2]=TT.roket.age=8;RS.roket[5]=['celik7','bilgisayar'];RS.uydu[2]=TT.uydu.age=8;RS.uydu[5]=['roket','elektronik'];RS.istasyon[2]=TT.istasyon.age=8;MILE[9]='yz';RS.yz[0]=tr('Otonom yapay zekâ');
for(const l of `saplama|uret|1|Saplı alet|tasalet|wood:.04,prod:.02|yaklaşık 500 bin – 200 bin yıl önce|Güney Afrika ve Avrupa|g
atesyak|enerji|1|Ateş yakma ve koruma|ates|happy:.1,rot:.03|yaklaşık 50 bin yıl önce (çakmaktaşı izleri), kökeni tartışmalı|Fransa|g
tuzak|askeri|1|Çukur ve dal tuzak|avcilik|farm:.03,pow:.02|kesin tarih bilinmiyor|birçok bölge|g
kemikisi|uret|2|Kemik iğne ve kemik alet|tasalet|prod:.03|yaklaşık 50 bin – 40 bin yıl önce|Denisova Mağarası, Sibirya|g
deriisi|uret|2|Deri tabaklama ve giyim|kemikisi|happy:.1|yaklaşık 170 bin yıl önce (dolaylı kanıt)|Afrika|g
cadir2|insa|2|Kemik ve post çadır|barinak0 deriisi|build:.04|yaklaşık 25 bin – 15 bin yıl önce|Mezhiriç, Ukrayna|g
muzik|yonetim|2|Kemik flüt ve müzik|anlati|happy:.15|yaklaşık 40 bin yıl önce|Hohle Fels, Almanya|g
mizrakatar|askeri|2|Mızrak atar|avcilik saplama|pow:.04|yaklaşık 20 bin yıl önce|Fransa|g
kopek|tarim|2|Köpeğin evcilleşmesi|avcilik|anim:.03,pow:.02|yaklaşık 15 bin yıl önce ya da daha eski|Avrasya|g
ogut|tarim|3|Öğütme taşı|tarim0|farm:.05|yaklaşık 23 bin yıl önce; Neolitik’te her evde|Ohalo II, İsrail|g
ekmek0|tarim|3|Ekmek ve mayalama|ogut ates|happy:.1,farm:.02|mayasız ekmek yaklaşık MÖ 12.400|Şubayka, Ürdün|g
firin0|uret|3|Çömlek fırını|canak|prod:.03|yaklaşık MÖ 7.000 – 6.000|Mezopotamya|g
megalit|yonetim|3|Anıtsal dikilitaşlar|koy0 anlati|happy:.2|yaklaşık MÖ 9.500|Göbeklitepe, Şanlıurfa|g
dokum0|uret|4|Kalıba döküm|eritme0|prod:.04|yaklaşık MÖ 4.300 – 3.700|Nahal Mişmar, İsrail|g
altin0|uret|4|Altın ve takı işçiliği|eritme0|trade:.03,happy:.05|yaklaşık MÖ 4.500|Varna, Bulgaristan|g
tuz0|tarim|4|Tuz üretimi|canak|trade:.02,farm:.02|yaklaşık MÖ 5.500|Solnitsata, Bulgaristan|g
karasab|tarim|4|Kara saban|hayvan0 tarim0|farm:.06|yaklaşık MÖ 4.000|Mezopotamya|g
kervan0|ulas|4|Eşek kervanı|hayvan0 takas|trade:.03|yaklaşık MÖ 4.000|Mısır ve Güneybatı Asya|g
bag0|tarim|4|Bağ, zeytin ve şıra|tohum canak|happy:.1,farm:.02|yaklaşık MÖ 4.100 (Areni-1)|Ermenistan; Doğu Akdeniz|g
muhur0|yonetim|4|Damga mühür|canak depo0|gold:.2|mühürler MÖ 7. binyıl; Arslantepe arşivi yaklaşık MÖ 3.400|Malatya, Anadolu|g
tapinak0|yonetim|4|Basamaklı tapınak|kerpic megalit|happy:.15|yaklaşık MÖ 5.000|Eridu, Güney Mezopotamya|g
karum|ticaret|5|Ticaret kolonisi (karum)|ticaret3 muhur0|trade:.05,gold:.2|yaklaşık MÖ 1.950|Kültepe-Kaneş, Kayseri|g
katip0|bilim|5|Kâtip okulu|yazi|rs:1|yaklaşık MÖ 2.500|Şuruppak ve Nippur, Sümer|g
takvim0|bilim|5|Takvim ve gök gözlemi|yazi|farm:.03,rs:.5|yaklaşık MÖ 3.000 – 2.500|Mısır ve Mezopotamya|g
kanun0|yonetim|5|Yazılı kanun|yazi|happy:.1,gold:.1|Ur-Nammu yaklaşık MÖ 2.100; Hammurabi yaklaşık MÖ 1.750|Mezopotamya|g
ziggurat|insa|5|Ziggurat|tapinak0 sehir3|happy:.15|yaklaşık MÖ 2.100|Ur, Sümer|g
yelken0|ulas|5|Yelkenli tekne|sal0 dokuma|trade:.04|yaklaşık MÖ 3.100|Nil, Mısır|g
tip0|saglik|5|Hekim reçeteleri|yazi sifa0|heal:.03|yaklaşık MÖ 2.100 (Nippur tableti); Ebers papirüsü yaklaşık MÖ 1.550|Sümer ve Mısır|g
baris0|yonetim|5|Yazılı barış antlaşması|yazi ordu3|pow:.02,happy:.05|yaklaşık MÖ 1.259 (Kadeş)|Hitit (Boğazköy) ve Mısır|g
tiyatro0|yonetim|6|Tiyatro ve meydan|felsefe mimari4|happy:.15|MÖ 5. yüzyıl|Atina; Anadolu’da Efes ve Aspendos|g
beton0|insa|6|Roma betonu ve kubbe|kemer|build:.05|MÖ 2. yüzyıl; Pantheon yaklaşık MS 125|Roma|g
saat0|bilim|6|Su saati ve dişli düzenek|felsefe|rs:.5|Antikitera düzeneği MÖ 2.–1. yüzyıl|Ege|g
parsomen|ilet|6|Parşömen|kutuphane|rs:.3,trade:.02|MÖ 2. yüzyılda yaygınlaştı|Bergama, Anadolu|g
sudeg|enerji|6|Su çarkı ve değirmen|mimari4 sulama|farm:.04,prod:.03|MÖ 3. – 1. yüzyıl|Doğu Akdeniz|g
cam0|uret|6|Üfleme cam|demirx|trade:.04|MÖ 1. yüzyıl|Doğu Akdeniz kıyısı|g
bilgeev|bilim|7|Bilgelik evi ve çeviri|kutuphane|rs:1|yaklaşık 830|Bağdat|g
cebir|bilim|7|Cebir ve ondalık sayılar|bilgeev|rs:.5,trade:.02|yaklaşık 820 (Harezmî)|Bağdat|g
hamam0|saglik|7|Hamam kültürü|kemer|heal:.03,happy:.1|yaklaşık 730 (Kuseyr Amre)|Ürdün|g
gemi7|ulas|7|Uzun gemi|balik2|fish:.05,trade:.03|yaklaşık 820 (Oseberg gemisi)|Norveç|g
porselen|uret|7|Porselen ve sırlı seramik|seramik|trade:.04|yaklaşık 7. – 9. yy|Çin|g
agirsab|tarim|7|Ağır pulluk ve hamut|ucluk|farm:.05|yaklaşık 600 – 900|Orta Avrupa; hamut Çin’den|g
ahsapbas|ilet|7|Ahşap baskı|parsomen|rs:.3|yaklaşık 7. yy; Elmas Sutra 868|Çin|g
gotik|insa|8|Sivri kemer ve uçan payanda|kale5|build:.05|yaklaşık 1140 (Saint-Denis)|Fransa|g
gozluk|saglik|8|Gözlük|cam0|rs:.3,happy:.05|yaklaşık 1290|Kuzey İtalya|g
banka8|ticaret|8|Çek, poliçe ve bankacılık|cebir kervansaray|gold:.3,trade:.03|yaklaşık 13. – 14. yy|İslam dünyası ve İtalya|g
otomat|bilim|8|El-Cezerî’nin otomatları|cebir saat0|rs:.5,prod:.02|1206|Diyarbakır (Artuklu sarayı), Anadolu|g
rasat0|bilim|9|Gözlemevi ve gök ölçümü|teleskop|rs:.8|1577 (Takiyüddin)|İstanbul|g
dunya0|ulas|9|Dünya turu ve yeni rotalar|gemi6 pusula|trade:.05|1519 – 1522|İspanya’dan çıkıp dünyayı dolaşan sefer|g
perspektif|yonetim|9|Perspektif ve resim sanatı|kubbe|happy:.15|yaklaşık 1415|Floransa|g
kahve0|yonetim|9|Kahvehane kültürü|kervansaray|happy:.15|yaklaşık 1555|İstanbul|g
lale0|tarim|9|Bahçe sanatı ve lale|yenibitki|happy:.1,farm:.02|16. – 18. yy|Osmanlı ve Hollanda|g
logar|bilim|9|Logaritma ve hesap cetveli|cebir matbaa|rs:.5,build:.02|1614 (Napier)|İskoçya|g
mikros|saglik|9|Mikroskop|cam6|heal:.04,rs:.3|yaklaşık 1590 – 1670’ler|Hollanda|g
gaz0|enerji|10|Havagazı ile aydınlatma|komur7|happy:.15|1807 (Pall Mall)|Londra|g
volta|bilim|10|Elektrik pili|bilim6|rs:.6|1800 (Volta)|İtalya|g
konserve|uret|10|Konserve|bilim6 cam6|rot:.06|1809 (Appert)|Fransa|g
foto|ilet|10|Fotoğraf|teleskop|happy:.1,rs:.2|1839 (Daguerre)|Fransa|g
dikis|uret|10|Dikiş makinesi|mekanik|prod:.03|1830 (Thimonnier); 1846 (Howe)|Fransa ve ABD|g
dokkopru|insa|10|Dökme demir köprü|derinmaden yapi|build:.05|1779 (Coalbrookdale)|İngiltere|g
metrik|yonetim|10|Metrik sistem|bilim6 diplomasi|trade:.03,build:.02|1795|Fransa|g
sinema|ilet|11|Sinema|foto elektrik|happy:.2|1895 (Lumière kardeşler)|Paris|g
bisiklet|ulas|11|Bisiklet|mekanik|happy:.1,trade:.01|1885 (güvenlik bisikleti)|İngiltere|g
pastor|saglik|11|Mikrop kuramı ve pastörizasyon|mikros asi|heal:.05,rot:.04|1860’lar (Pasteur)|Fransa|g
periyodik|bilim|11|Periyodik tablo|volta|rs:.8|1869 (Mendeleyev)|Rusya|g
gokdelen|insa|11|Çelik iskelet ve asansör|celik7|build:.05,happy:.05|1885 (ilk çelik iskeletli yüksek yapı)|Şikago, ABD|g
rontgen|saglik|11|Röntgen|elektrik|heal:.05|1895|Almanya|g
kadinoy|yonetim|11|Kadınların oy hakkı|belediye|happy:.2|1893 (ülke çapında ilk)|Yeni Zelanda|g
insulin|saglik|12|İnsülin|rontgen|heal:.05|1921 – 1922|Toronto, Kanada|g
penisilin|saglik|12|Penisilinin keşfi|pastor|heal:.04,rs:.3|1928 (Fleming)|Londra|g
gorelilik|bilim|12|Görelilik ve kuantum kuramı|periyodik|rs:1|1905 – 1927|Orta Avrupa|g
traktor0|tarim|12|Traktör ve biçerdöver|motorT gubre|farm:.07|yaklaşık 1917 (seri üretim)|ABD|g
baraj0|enerji|12|Hidroelektrik baraj|elektrik betonarme|prod:.03|1936 (Colorado Irmağı barajı)|ABD|g
otoyol0|insa|12|Asfalt yol ve otoyol|motorT betonarme|trade:.03,build:.03|1924 (Milano – Göller yolu)|İtalya|g
cumhur|yonetim|12|Cumhuriyet ve okuma seferberliği|kadinoy okul7|happy:.2,rs:.4|1923 – 1928|Türkiye|g
seslisin|ilet|12|Sesli sinema|sinema radyo|happy:.15|1927|ABD|g
sogut0|uret|12|Ev tipi buzdolabı|elektrik konserve|rot:.05,happy:.05|yaklaşık 1913 – 1927|ABD|g
transistor|bilim|13|Transistör|elektronik|rs:1|1947|ABD|g
bmhak|yonetim|13|Birleşmiş Milletler ve insan hakları|kadinoy|happy:.2|1945 – 1948|New York ve Paris|g
mikrodal|uret|13|Mikrodalga fırın|elektronik|happy:.05,rot:.03|1945 – 1947|ABD|g
helikop|ulas|13|Helikopter|havacilik|heal:.02,trade:.02|1939 – 1942 (Sikorsky)|ABD|g
prefab|insa|13|Prefabrik ve toplu konut|betonarme|build:.06,cap:80|yaklaşık 1945 – 1950|Avrupa|g
diyaliz|saglik|13|Yapay böbrek (diyaliz)|insulin|heal:.05|1943 – 1945 (Kolff)|Hollanda|g
melezt|tarim|13|Melez tohum|gubre|farm:.07|yaklaşık 1930 – 1950|ABD ve Meksika|g
aya|uzay|14|Ay’a iniş|uydu|rs:1.5,happy:.1|1969 (Apollo 11)|ABD|g
lazer|bilim|14|Lazer|gorelilik|rs:.6,prod:.02|1960 (Maiman)|ABD|g
kalpnak|saglik|14|Organ nakli|modsaglik|heal:.06|1954 (böbrek), 1967 (kalp)|ABD ve Güney Afrika|g
cevre|yonetim|14|Çevre hareketi ve ozon anlaşması|bmhak|happy:.15,farm:.03|1970 – 1987|Stockholm ve Montreal|g
hizlitren|ulas|14|Yüksek hızlı tren|ulasim8 elektrik|trade:.05|1964|Tokyo – Osaka, Japonya|g
asmakop|insa|14|Büyük asma köprü|muhendis|build:.04,trade:.02|1973 (Boğaziçi Köprüsü)|İstanbul|g
kisiselb|bilim|14|Kişisel bilgisayar|mikrocip bilgisayar|rs:1|1977 – 1981|ABD|g
wifi|ilet|15|Kablosuz ağ (Wi-Fi)|internet|rs:.6,happy:.1|1997 – 1999|ABD, Hollanda ve Avustralya|g
aramot|bilim|15|Arama motoru|internet|rs:1.2|1994 – 1998|ABD|g
sosyalag|ilet|15|Sosyal ağlar|internet ceptel|happy:.2,trade:.02|2002 – 2006|ABD|g
acikk|uret|15|Açık kaynak yazılım|internet kisiselb|prod:.04,rs:.5|1983 – 1991 (Linux)|Finlandiya ve ABD|g
genom|saglik|15|İnsan genomu haritası|modsaglik kisiselb|heal:.06,rs:.6|1990 – 2003|20 kurum, 6 ülke|g
uuis|uzay|15|Uluslararası Uzay İstasyonu|istasyon|rs:1.5,happy:.1|1998’den beri|15 ülke|g
hibrit|ulas|15|Hibrit otomobil|motorT otomasyon|trade:.04|1997|Japonya|g
derin|bilim|16|Derin öğrenme|bulut|rs:1.2|2012|Kanada ve ABD|g
akilsaat|saglik|16|Akıllı saat ve giyilebilir sağlık|akillitel|heal:.05,happy:.1|yaklaşık 2013 – 2015|Güney Kore ve ABD|g
kutledal|bilim|16|Kütleçekim dalgaları|lazer gorelilik|rs:1|2015|ABD ve İtalya|g
gerirok|uzay|16|Geri inen roket|uuis|rs:1,trade:.02|2015|ABD|g
akilseh|yonetim|16|Akıllı şehir|bulut katilim|happy:.15,prod:.02|yaklaşık 2010’lar|Barselona, Songdo ve Singapur|g
dronT|tarim|16|Tarım dronları|gps modtarim|farm:.07|yaklaşık 2015|Japonya, Çin ve ABD|g
mobilod|ticaret|16|Mobil ödeme|akillitel eticaret|trade:.05,gold:.3|2007 – 2014|Kenya, Çin ve ABD|g
parisik|enerji|16|İklim anlaşması|cevre yenienerji|happy:.15,gold:.2|2015|Paris|g
protein|bilim|17|Protein katlanması tahmini|derin genom|rs:1,heal:.03|2020 – 2021|Britanya|g
webbT|uzay|17|Webb Uzay Teleskobu|uuis|rs:1.4,happy:.1|2021|ABD, Avrupa ve Kanada|g
fuzyonD|enerji|17|Füzyon deneyinde net kazanç|lazer nukleer|rs:.8,gold:.2|2022|ABD|g
insansi|oto|17|İnsansı robotlar|robotik uretkenyz|prod:.03,mine:.03|yaklaşık 2022’den beri; gelişiyor|ABD, Çin ve Japonya|o
surucusuz|ulas|17|Sürücüsüz taksi|earacT gps|trade:.05|2020’den beri; sınırlı bölgelerde|ABD ve Çin|g
uyduint|ilet|17|Uydu interneti|gerirok internet|trade:.03,happy:.1|yaklaşık 2020|ABD|g
aykutup|uzay|17|Ay’ın güney kutbuna iniş|gerirok aya|rs:.9|2023|Hindistan|g
yzyasa|yonetim|17|Yapay zekâ yasası|uretkenyz katilim|happy:.2|2024|Avrupa Birliği|g
havataksiT|ulas|18|Hava taksisi|surucusuz batarya|trade:.05,happy:.1|öngörü; deneme uçuşları 2020’lerde|–|o
otogemi|ulas|18|Otonom yük gemisi|gps yz|trade:.05|öngörü; ilk örnekler 2020’lerde|–|o
aykamp|uzay|18|Ay’da araştırma kampı|aykutup istasyon|rs:1.5,happy:.1|öngörü|–|o
sesceviri|ilet|18|Anında çeviri kulaklığı|uretkenyz akillitel|trade:.04,happy:.1|öngörü; ilk örnekleri var|–|o
karbon0|enerji|18|Havadan karbon yakalama|parisik ilericip|happy:.15,gold:.2|öngörü; küçük tesisler çalışıyor|–|o
kulturet|tarim|18|Kültür eti|biyotek|farm:.06|öngörü; 2020’de ilk satış izni|Singapur|o
erkentes|saglik|18|Yapay zekâ ile erken teşhis|akilsaat yz|heal:.06|öngörü; pilotları var|–|o
plazma|enerji|19|Kesintisiz plazma|fuzyonD akilli|gold:.4,rs:.8|öngörü; bugün dakikalarla ölçülüyor|–|o
genyas|saglik|19|Sağlıklı yaşlanma tedavisi|genetik|heal:.05,happy:.2|öngörü; araştırma aşamasında|–|o
beyinb|bilim|19|Beyin-bilgisayar arayüzü|yz genom|rs:1.5,heal:.03|öngörü; ilk hasta denemeleri var|–|o
yosun|enerji|19|Yosun yakıtı ve biyoplastik|biyotek karbon0|gold:.3,prod:.03|öngörü; küçük üretimi var|–|o
mercan|yonetim|19|Orman ve mercan onarımı|dronT genetik|happy:.2,wood:.05|öngörü; yerel örnekleri var|–|o
ustunil|enerji|19|Oda sıcaklığında üstün iletken|nano|gold:.4,trade:.03|kurgu; henüz bulunmadı|–|k
biyobina|insa|19|Canlı malzemeyle yapı|genetik nano|build:.06,happy:.1|öngörü; laboratuvar örnekleri var|–|o
marsyol|uzay|19|Mars’a ilk insanlı yolculuk|aykamp|rs:1.6,happy:.2|öngörü|–|o
vakumtren|ulas|20|Vakum tüplü tren|hizlitren ustunil|trade:.06|öngörü; kısa deneme hatları kuruldu|–|o
iklimdz|yonetim|20|İklim onarımı|karbon0 mercan|happy:.2,farm:.05|öngörü|–|o
dongu|uret|20|Atıksız döngüsel üretim|nano robotisci|prod:.05,gold:.4|öngörü|–|o
denizs|insa|20|Yüzen deniz şehri|biyobina yosun|build:.05,fish:.06|öngörü; küçük örnekleri var|–|o
temelg|yonetim|20|Temel yaşam geliri|robotisci katilim|happy:.3|öngörü; yerel denemeleri yapıldı|–|o
evhast|saglik|20|Evde robot hekim|erkentes ilerirobot|heal:.05|öngörü|–|o
yzlab|bilim|20|Kendi araştıran laboratuvar|yz kuantum0|rs:2|öngörü; ilk örnekleri var|–|o
uzayas|uzay|20|Uzay asansörü|nano aykamp|rs:1,trade:.05|kurgu; yeterince sağlam halat yok|–|k
helyumm|enerji|21|Ay’da helyum-3 madenciliği|aykamp plazma|gold:.6|kurgu|–|k
gunesuyT|enerji|21|Uzaydan güneş enerjisi|akilli gerirok|gold:.5,prod:.03|öngörü; 2023’te küçük deneme yapıldı|–|o
uzotelT|ticaret|21|Uzay turizmi|istasyon gerirok|happy:.2,gold:.4|öngörü; ilk kısa yolculuklar yapıldı|–|o
goktasT|savun|21|Göktaşı savunması|webbT yz|pow:.05,rs:.6|öngörü; 2022’de bir gök taşının yörüngesi değiştirildi|–|o
lazhab|ilet|21|Gezegenler arası lazer internet|lazer uyduint|rs:1,trade:.03|öngörü; 2023’te uzak denemesi yapıldı|–|o
marssera|tarim|21|Mars serası|ekosistem marsyol|farm:.06|kurgu|–|k
marsus|uzay|21|Mars yerleşkesi|marsyol onaranyapi|rs:1.6,happy:.2|kurgu|–|k
uzayhek|saglik|21|Uzay hekimliği|organ aykamp|heal:.05|öngörü; araştırmaları sürüyor|–|o
uzayhuk|yonetim|21|Ortak uzay hukuku|yzyasa aykamp|happy:.2,trade:.03|öngörü; ilk antlaşma 1967|–|o
terraT|tarim|22|Dünyalaştırma|koloni ekosistem|farm:.08,happy:.1|kurgu|–|k
okyanusb|bilim|22|Buz altı okyanus keşfi|gezegen robotisci|rs:2|öngörü; ilk araçlar 2023 ve 2024’te yola çıktı|–|o
nukitki|ulas|22|Nükleer itkili gemi|gezegen nukleer|trade:.05,rs:.6|öngörü; yer denemeleri 1960’larda yapıldı|–|o
soguyku|saglik|22|Soğuk uyku yolculuğu|uzayhek genyas|heal:.05|kurgu|–|k
gezbirlik|yonetim|22|Gezegenler birliği|uzayhuk koloni|happy:.3|kurgu|–|k
gezticaret|ticaret|22|Gezegenler arası ticaret yolu|uzotelT koloni|trade:.07,gold:.8|kurgu|–|k
cogfab|oto|22|Kendini çoğaltan fabrika|ilerirobot uzaymaden|prod:.07|kurgu|–|k
yapcekim|insa|22|Dönen yerçekimi halkası|yorungefab|build:.05,happy:.1|öngörü; yer denemeleri var|–|o
antimT|enerji|23|Antimadde üretimi|fuzyonE kuantum|gold:.8,prod:.04|kurgu; bugün yalnız atom ölçeğinde|–|k
isikyel|uzay|23|Işık yelkeni|gezegen gunesuyT|rs:1.6|öngörü; 2010’da ilk deneme uçtu|–|o
kusakg|insa|23|Kuşak gemisi|yapcekim terraT|build:.05,happy:.2|kurgu|–|k
otegez|bilim|23|Öte gezegen atlası|webbT yzlab|rs:2.4|öngörü; binlercesi şimdiden biliniyor|–|o
derinag|ilet|23|Derin uzay ağı|lazhab kuantum|trade:.05,rs:.8|öngörü|–|o
hucreyen|saglik|23|Hücre yenileme|genyas organ|heal:.05,happy:.2|kurgu|–|k
kapalit|tarim|23|Kapalı gemi tarımı|marssera kulturet|farm:.07|öngörü; istasyonda marul yetiştirildi|–|o
gemihuk|yonetim|23|Kuşaklar arası sözleşme|gezbirlik|happy:.3|kurgu|–|k
yzkaptan|oto|23|Yapay zekâ kaptan|cogfab yz|trade:.05,mine:.04|kurgu|–|k
tozkal|savun|23|Yıldızlararası toz kalkanı|sukur gezegen|pow:.05|kurgu|–|k
solucanT|ulas|24|Yıldız kapısı|seyir antimT|trade:.08|kurgu|–|k
yasamtoh|tarim|24|Yaşam tohumu|terraT hucreyen|farm:.08,happy:.1|kurgu|–|k
yapyildiz|enerji|24|Yapay yıldız ocağı|antimT fuzyonE|gold:1,prod:.04|kurgu|–|k
galdil|ilet|24|Ortak gökada dili|sesceviri derinag|trade:.05,happy:.2|kurgu|–|k
galyasa|yonetim|24|Gökada anayasası|gemihuk gezbirlik|happy:.4|kurgu|–|k
bilincag|bilim|24|Paylaşılan düşünce ağı|beyinb derinag|rs:3|kurgu|–|k
patkor|savun|24|Yıldız patlaması kalkanı|tozkal kuantum|pow:.06|kurgu|–|k
halkadun|insa|24|Halka dünya|kusakg cogfab|build:.06,happy:.2|kurgu|–|k
seti|uzay|24|Başka uygarlık arayışı|otegez|rs:2|öngörü; ilk dinleme 1960’ta, henüz iz yok|ABD|o
evrentip|saglik|24|Her dünyaya uyan tıp|hucreyen soguyku|heal:.06|kurgu|–|k
karadelT|enerji|25|Kara delik enerjisi|yildizag yapyildiz|gold:1.5,prod:.05|kurgu|–|k
hafizaT|ilet|25|Uygarlığın belleği|galdil bilincag|happy:.4,rs:1|kurgu|–|k
evrensim|bilim|25|Evren benzetimi|bilincag kuantum|rs:4|kurgu|–|k
kozbahT|tarim|25|Kozmik bahçe|yasamtoh halkadun|farm:.1,happy:.2|kurgu|–|k
gokmimar|insa|25|Gökada mimarlığı|halkadun yapyildiz|build:.08|kurgu|–|k
gokarasi|ulas|25|Gökadalar arası yolculuk|solucanT|trade:.08|kurgu|–|k
kozbaris|yonetim|25|Kozmik barış|galyasa|happy:.5|kurgu|–|k
sonmez|saglik|25|Sönmeyen yaşam|evrentip yasamtoh|heal:.06|kurgu|–|k
bakirsilah|askeri|4|Bakır balta ve hançer|eritme0|pow:.04|yaklaşık MÖ 4.000|Balkanlar|g
arabas|askeri|5|Savaş arabası|tekerlek3 ordu3|pow:.05|yaklaşık MÖ 2.000|Sintaşta, Güney Urallar|g
kemer|insa|6|Su kemeri ve kemerli yapı|mimari4|happy:.15,build:.03|MÖ 312 (Aqua Appia)|Roma|g
kutuphane|bilim|6|Kütüphane ve akademi|felsefe|rs:.8|MÖ 387 (Akademi), MÖ 3. yy (İskenderiye)|Atina ve İskenderiye|g
kusatmaT|askeri|6|Kuşatma makineleri|falanj|pow:.04|yaklaşık MÖ 400|Siraküza, Sicilya|g
uzengi|askeri|7|Üzengi ve süvari|falanj|pow:.05|yaklaşık 4. – 8. yy|Çin; Avrupa’ya 8. yy|g
zincirzirh|savun|7|Zincir zırh|demirci5|pow:.04|yaklaşık MÖ 3. yy; Orta Çağda yaygın|Orta Avrupa|g
arbalet|askeri|8|Arbalet|ordu5|pow:.05|Çin’de MÖ 5. yy; Avrupa’da 11. yy yaygın|Çin|g
trebuse|askeri|8|Karşı ağırlıklı mancınık|kusatmaT|pow:.04|yaklaşık 12. yy|Akdeniz|g
saat|bilim|8|Mekanik saat|demirci5 medrese5|rs:.5,prod:.02|yaklaşık 1300|Avrupa|g
elktop|askeri|8|İlk toplar|ordu5 demirci5|pow:.04|yaklaşık 1326 (Avrupa’da ilk kayıt)|Çin ve Avrupa|g
pusula|ulas|9|Haritacılık ve pusula|deniz5|trade:.04|yaklaşık 15. yy|Akdeniz|g
teleskop|bilim|9|Teleskop ve optik|cam6 bilim6|rs:1|1608|Hollanda|g
yildizkale|savun|9|Yıldız planlı kale|kale5 barut|pow:.04|yaklaşık 1500|İtalya|g
buharligemi|ulas|10|Buharlı gemi|buhar|trade:.05|1807|ABD|g
ampul|enerji|11|Ampul ve sokak aydınlatması|elektrik|happy:.2|1879|ABD ve Britanya|g
petrol|enerji|11|Petrol ve rafineri|dinamit|prod:.04|1859|ABD|g
motorT|ulas|11|İçten yanmalı motor ve otomobil|petrol mekanik|trade:.05|1886|Almanya|g
radyo|ilet|12|Radyo|telgraf elektrik|happy:.15,trade:.02|1895 – 1901|İtalya ve Britanya|g
denizalti|askeri|12|Denizaltı|dzkuvvet|pow:.04|yaklaşık 1900 – 1914|ABD ve Almanya|g
siginak|savun|12|Beton sığınak|betonarme|pow:.03|yaklaşık 1915|Avrupa|g
jet|askeri|13|Jet motoru|havacilik|pow:.05|1939|Almanya ve Britanya|g
nukleer|enerji|13|Nükleer enerji|bilimN elektrik|gold:.4|1942 (ilk reaktör), 1954 (ilk santral)|ABD ve SSCB|g
sentetik|uret|13|Plastik ve sentetik kumaş|petrol|prod:.03|1907 (bakalit), 1938 (naylon)|ABD|g
televizyon|ilet|14|Televizyon|radyo elektronik|happy:.2|1936’da ilk düzenli yayın; 1950’lerde yaygın|Britanya|g
mikrocip|uret|14|Mikroçip|elektronik|prod:.04,rs:1|1958|ABD|g
helikopter|askeri|14|Helikopterli birlikler|jet|pow:.04|yaklaşık 1940’lar; 1950’lerde yaygın|ABD|g
fuzeS|savun|14|Füze savunması ve erken uyarı|hsavunma uydu|pow:.05|yaklaşık 1960|ABD ve SSCB|g
gps|ulas|15|GPS|uydu mikrocip|trade:.04|1978 – 1995|ABD|g
ceptel|ilet|15|Cep telefonu|mikrocip|happy:.2,trade:.02|1973; 1990’larda yaygın|ABD ve Kuzey Avrupa|g
veriM|bilim|15|Veri merkezleri|internet|rs:1|yaklaşık 1995|ABD|g
iha|askeri|15|İnsansız hava aracı|gps|pow:.05|yaklaşık 1990’lar|İsrail ve ABD|g
akillitel|ilet|16|Akıllı telefon|ceptel internet|happy:.2,trade:.02|2007|ABD|g
bulut|bilim|16|Bulut bilişim ve büyük veri|veriM|rs:1|2006|ABD|g
earacT|ulas|16|Elektrikli araçlar|yenienerji|trade:.04,happy:.1|yaklaşık 2010|ABD ve Çin|g
ucd|uret|16|3B yazıcı|otomasyon|prod:.03|1980’ler; 2010’larda yaygın|Japonya ve ABD|g
uretkenyz|oto|17|Üretken yapay zekâ|bulut|rs:2|yaklaşık 2020 – 2022|ABD ve başka ülkeler|g
ilericip|uret|17|İleri çipler|mikrocip bulut|prod:.04|yaklaşık 2020 (5 nm ve altı)|Tayvan, Güney Kore|g
batarya|enerji|17|İleri bataryalar|earacT|gold:.3|1991 (lityum iyon); sürüyor|Japonya ve Çin|g
otofabrika|oto|17|Akıllı fabrika|robotik uretkenyz|prod:.05|yaklaşık 2020|birçok ülke|g
biyotek|saglik|17|mRNA ve gen düzenleme|modsaglik|heal:.05|2012 (CRISPR), 2020 (mRNA aşısı)|ABD ve Almanya|g
kuantum0|bilim|17|Kuantum bilgisayar araştırması|ilericip|rs:1|2019’dan beri deneysel|ABD ve Çin|o
robotisci|oto|18|Robot işçiler|yz|prod:.05|öngörü|–|o
ototarim|tarim|18|Otonom tarım|modtarim yz|farm:.08|öngörü; örnekleri var|–|o
dijitalikiz|yonetim|18|Dijital ikiz şehir|yz|happy:.2,build:.04|öngörü; pilotları var|–|o
dikeytarim|tarim|19|Dikey tarım kulesi|ototarim|farm:.08|öngörü; küçük örnekleri var|–|o
organ|saglik|19|Yapay organ|genetik|heal:.05|öngörü; laboratuvar aşamasında|–|o
sukur|savun|19|Enerji kubbesi|akilli|pow:.06|kurgu|–|k
megakule|insa|20|Dikey şehir|nano dijitalikiz|build:.06,happy:.2|kurgu|–|k
onaranyapi|insa|20|Kendini onaran yapı|nano|build:.05|öngörü; kendini onaran beton deneniyor|–|o
ekosistem|tarim|20|Yapay ekosistem|dikeytarim|farm:.06|öngörü; küçük ölçekte denendi|–|o
aysehri|uzay|21|Ay şehri|megakule istasyon|rs:2|kurgu|–|k
yorungefab|uzay|21|Yörünge fabrikası|istasyon robotisci|prod:.06|öngörü; küçük deneyler var|–|o
galticaret|ticaret|24|Galaktik ticaret|seyir koloni|trade:.08,gold:1|kurgu|–|k
yildizag|enerji|24|Yıldız enerjisi ağı|seyir fuzyonE|gold:1.5|kurgu|–|k
yapaygez|uzay|25|Yapay gezegen|yildizag galticaret|happy:.4|kurgu|–|k
kozmik|bilim|25|Kozmik araştırma merkezi|kuantum yildizag|rs:4|kurgu|–|k`.split('\n')){const[id,cat,d,ad,pre,ef,t,y,g]=l.split('|'),age=donA(+d),eff={};for(const kv of ef.split(',')){const[a,b]=kv.split(':');eff[a]=+b;}
 TT[id]={cat,age,eff};TTCAT[id]=cat;KUN[id]={d:+d,t,y,g};RS[id]=[ad,(TTC.find(c=>c[0]===cat)||[])[1],age,Math.round(4+4.5*age+(+d)*.5),Math.round(4+8*age),pre.split(' ').filter(Boolean),'','cag'];}
for(const id in TT)if(!RS[id][6])RS[id][6]=ttDesc(id);
// para öncesi çağlarda buluş neredeyse yalnız bilgi ister
for(const id in RS){const d=KUN[id]&&KUN[id].d;if(d<=3&&TT[id])RS[id][4]=[0,0,0,3][d];}
// hiçbir buluş, ön koşulundan önceki bir çağda görünmez
for(let n=0;n<6;n++)for(const id in RS){const k=KUN[id]??={d:donFirst(RS[id][2]),t:tr('yaklaşık tarih belirsiz'),y:'–'};for(const p of RS[id][5])if(KUN[p]&&KUN[p].d>k.d&&donA(KUN[p].d)<=RS[id][2])k.d=KUN[p].d;if(donA(k.d)<RS[id][2])k.d=donFirst(RS[id][2]);}}
// ---------- zincirler: savaş donanımı ve günlük yaşam. basamak: ad@çağ[:buluş] ----------
const ZNC={silah:[tr('Silah'),'⚔️',1,{pow:.035},'Sopa ve taş@1|Taş uçlu mızrak@1:avcilik|Saplı taş balta@1:saplama|Mızrak atar@2:mizrakatar|Yay ve ok@2:yay|Bakır balta ve hançer@4:bakirsilah|Tunç kılıç ve mızrak@5:ordu3|Demir silahlar@6:falanj|Çelik kılıç ve bileşik yay@7:demirci5|Arbalet@8:arbalet|İlk ateşli silahlar@8:elktop|Fitilli ve çakmaklı tüfek@9:barut|Seri üretim tüfek@10:mekanik|Mekanizmalı tüfek@11:tufek|Zırhlı araç ve tank@12:zirh|Jet ve roket@13:jet|Güdümlü füze@14:fuzeS|İnsansız sistemler@15:iha|Akıllı savunma sistemleri@17:uretkenyz|Robotik savunma@18:yz|Enerji silahları@19:sukur|Yörünge savunması@21:yorungefab'],
 zirh:[tr('Zırh'),'🛡️',1,{pow:.02,heal:.01},'Kalın post@1:avcilik|Ahşap ve deri kalkan@3:tarim0|Sert deri göğüslük@4:bakirsilah|Tunç zırh ve miğfer@5:ordu3|Demir zırh@6:falanj|Zincir zırh@7:zincirzirh|Plaka zırh@8:savunma5|Göğüslük@9:barut|Çelik miğfer@12:zirh|Koruyucu yelek@14:sentetik|Seramik zırh@16:robotik|Dış iskelet@18:robotisci|Enerji kalkanı@19:sukur'],
 savun:[tr('Savunma'),'🏰',1,{pow:.02},'Taş yığını ve dikenli çalı@1:barinak0|Ahşap çit ve hendek@3:koy0|Kerpiç sur@4:ticaret3|Kuleli sur@5:sehir3|Taş sur ve kale@6:mimari4|Şato@7:kale5|Yıldız kale@9:yildizkale|Beton sığınak@12:siginak|Hava savunma@13:hsavunma|Füze kalkanı@14:fuzeS|Otonom devriye@17:otofabrika|Enerji kubbesi@19:sukur'],
 kesif:[tr('Keşif ve lojistik'),'🧭',1,{trade:.012,pow:.01},'İz sürme@1:avcilik|Köpekli keşif@2:kopek|Yük hayvanı@3:hayvan0|Eşek kervanı@4:kervan0|Araba ve atlı ulak@5:tekerlek3|Yol ve konak@6:yol4|Üzengili süvari@7:uzengi|Harita ve pusula@9:pusula|Demiryolu ikmali@10:demiryolu|Kamyon ve telsiz@12:radyo|Radar@13:hsavunma|Uydu gözlemi@14:uydu|GPS ve dron@15:gps|Yapay zekâlı ikmal@18:yz'],
 aydin:[tr('Aydınlatma'),'🔥',0,{happy:.05,rs:.1},'Ateş@1:ates|Taş yağ lambası@2:atesyak|Toprak kandil@4:seramik|Mum ve fener@7:kervansaray|Cam fener@9:cam6|Gaz lambası@10:komur7|Ampul@11:ampul|Floresan@14:elektronik|LED@16:yenienerji|Akıllı ışık@17:uretkenyz'],
 mutfak:[tr('Mutfak'),'🍲',0,{rot:.02,happy:.04},'Ateş çukuru@1:ates|Post ve taşla haşlama@2:deriisi|Çömlek ve tandır@3:canak|Tuzlu kiler@4:tuz0|Metal kazan@5:tuncalet|Ocaklı mutfak@8:zanaat5|Döküm soba ocağı@10:fabrika|Gazlı ocak@11:petrol|Buzdolabı ve elektrikli ocak@14:soguk|İndüksiyon ocak@16:robotik|Akıllı mutfak@18:robotisci'],
 giyim:[tr('Giyim'),'🧥',0,{happy:.05},'Hayvan postu@1:avcilik|Dikilmiş deri@2:deriisi|Dokuma kumaş@3:dokuma|Takı ve süslü kemer@4:altin0|Yün ve keten@5:dokuma2|Lonca terziliği@8:zanaat5|Fabrika kumaşı@10:mekanik|Sentetik kumaş@13:sentetik|Teknik tekstil@16:ucd|Akıllı kıyafet@18:yz'],
 mobilya:[tr('Mobilya'),'🪑',0,{happy:.04},'Taş ve post minder@1:barinak0|Hasır ve sedir@3:kerpic|Ahşap tabure@5:tuncalet|El yapımı mobilya@8:zanaat5|Seri üretim mobilya@11:seri|Modern mobilya@14:sentetik|Akıllı mobilya@17:otofabrika'],
 su:[tr('Su'),'💧',0,{happy:.04,heal:.008},'Pınar@1:toplay|Deri tulum@2:deriisi|Kuyu ve kanal@4:sulu3|Künk ve sarnıç@5:sehir3|Su kemeri@6:kemer|Kent çeşmeleri@8:darussifa|Şehir şebekesi@11:belediye|Arıtma tesisi@12:sebeke|Akıllı su yönetimi@17:uretkenyz'],
 isinma:[tr('Isınma'),'♨️',0,{happy:.04,rot:.01},'Ateş başı@1:ates|Taş ocak@2:atesyak|Kerpiç ocak@3:kerpic|Yerden ısıtma@6:kemer|Şömine@8:zanaat5|Soba@10:komur7|Kalorifer@11:elektrik|Kombi@14:otomasyon|Isı pompası@16:yenienerji|Akıllı iklimlendirme@18:akilli'],
 haber:[tr('Haberleşme'),'📣',0,{trade:.01,rs:.1},'El ve ses işareti@1:topluluk|Duman ve davul@2:isaret|Damga mühür@4:muhur0|Kil tablet@5:yazi|Ulak@6:posta4|Mektup@8:kagit|Basılı gazete@9:matbaa|Telgraf ve telefon@11:telgraf|Radyo yayını@12:radyo|Televizyon yayını@14:televizyon|İnternet@15:internet|Akıllı telefon@16:akillitel'],
 saglik:[tr('Sağlık'),'🌿',0,{heal:.015,happy:.03},'Yara sarma@1:toplay|Şifalı otlar@2:sifa0|Otacı ve reçete@5:tip0|Hekimlik@6:tip4|Darüşşifa@8:darussifa|Cerrahi@9:anatomi|Aşı@10:asi|Antibiyotik@13:modsaglik|Görüntüleme@14:mikrocip|Kişiye özel tedavi@17:biyotek|Yapay organ@19:organ'],
 egitim:[tr('Eğitim ve sanat'),'📖',0,{rs:.15,happy:.03},'Ateş başı masalı@1:topluluk|Mağara resmi@2:anlati|Kemik flüt@2:muzik|Tablet evi@5:yazi|Akademi@6:kutuphane|Medrese@8:medrese5|Basılı kitap@9:matbaa|Halk okulu@10:okul7|Bilgisayarlı eğitim@15:internet|Yapay zekâ öğretmeni@17:uretkenyz']};
for(const k in ZNC)ZNC[k][4]=ZNC[k][4].split('|').map(x=>{const[a,b]=x.split('@'),[d,t]=b.split(':');return{ad:a,d:+d,t:t||''};});
const zS=k=>(S.znc&&S.znc[k])??(ZNC[k][4][0].t?-1:0),zNext=k=>ZNC[k][4][zS(k)+1];
const ZMAT=[0,['tasarac',2],['post',1],['seramik',2],['bakirk',1],['kulce',2],['demirk',2],['demirk',3],['alet',3],['cam',2],['dokme',2],['makine',1],['makine',1],['elektronik',1],['elektronik',1],['elektronik',2],['elektronik',2],['elektronik',3]];
function zCost(d,k){const m=ZMAT[Math.min(d,17)],o=d<=1?{wood:5,tas:ZNC[k][2]?4:2}:d<=3?{wood:6+4*d}:{wood:4+2*d,gold:Math.round(2*d**1.5)};if(d>1||zS(k)>=1)o[m[0]]=m[1]+(d>17?d-17:0);return o;}
function zWhy(k){const n=zNext(k);if(!n)return tr('Son basamak');if(n.d>donNow())return'🔒 '+DON[n.d][0];if(n.t&&!rsHas(n.t)&&!ttInh(n.t))return'🔬 '+RS[n.t][0];for(const[g,v]of Object.entries(zCost(n.d,k)))if(gGet(g)<v&&(g!=='gold'||S.gold<v))return v+' '+gName(g)+tr(' gerekir');return'';}
function zUp(k){const w=zWhy(k);if(w){say(w);return;}const n=zNext(k);for(const[g,v]of Object.entries(zCost(n.d,k)))g==='gold'?S.gold-=v:gAdd(g,-v);S.znc[k]=zS(k)+1;zC='';addXp(5);S.news=ZNC[k][1]+' '+ZNC[k][0]+': '+n.ad+'.';sfx('place');save();render();}
let zC='',zE={};
function zSum(){const key=JSON.stringify(S.znc||0);if(key===zC)return zE;zC=key;zE={};for(const k in ZNC){const n=zS(k)+1;for(const e in ZNC[k][3])zE[e]=(zE[e]||0)+ZNC[k][3][e]*n;}return zE;}
{const o=ttE;ttE=function(e){let v=o(e);if(S&&S.rs&&cag()){v+=zSum()[e]||0;if(TTMAX[e])v=Math.min(TTMAX[e],v);/* tavan buluş ve donanım içindir; yapı bonusları üstüne eklenir */if(e==='heal'&&S.b.includes('sukemeri'))v+=.03;if(e==='pow'){if(S.b.includes('arabaev'))v+=.04;if(S.b.includes('motte'))v+=.05;if(S.b.includes('sato'))v+=.06;if(S.b.includes('yildizk'))v+=.06;if(S.b.includes('tankf'))v+=.06;if(S.b.includes('radarT'))v+=.06;if(S.b.includes('jetus'))v+=.04;if(S.b.includes('kubbeS'))v+=.08;if(S.b.includes('goktas'))v+=.08;}if(e==='heal'){if(S.b.includes('hamam'))v+=.02;if(S.b.includes('darus'))v+=.05;if(S.b.includes('modhast'))v+=.07;if(S.b.includes('mrnal'))v+=.08;if(S.b.includes('genlab'))v+=.08;if(S.b.includes('organb'))v+=.05;}if(e==='prod'){if(S.b.includes('saatkule'))v+=.04;if(S.buharOn)v+=.07;if(S.elekOn)v+=.06;if(S.b.includes('barajH'))v+=.06;if(S.b.includes('akilsb'))v+=.04;if(S.b.includes('akuD'))v+=.05;if(S.b.includes('fuzyonA'))v+=.06;if(S.b.includes('gunesuy'))v+=.06;if(S.b.includes('dysonk'))v+=.06;if(S.b.includes('karadel'))v+=.08;v+=Math.min(.1,Math.floor(((S.mal||{}).robotg||0)/5)*.02);if(S.b.includes('reaktor'))v+=.07;}if(e==='trade'){if(S.b.includes('telefons'))v+=.04;if(S.b.includes('kontey'))v+=.05;if(S.b.includes('metro'))v+=.03;if(S.b.includes('bazist'))v+=.03;if(S.b.includes('eticd'))v+=.05;if(S.b.includes('robodepo'))v+=.05;if(S.b.includes('havaT'))v+=.04;if(S.b.includes('vakumt'))v+=.06;if(S.b.includes('yildizh'))v+=.06;if(S.b.includes('solucan'))v+=.07;if(S.b.includes('kozbar'))v+=.06;}}return v;};}
// ---------- 1. ve 2. çağın yapıları, malları ve tarifleri ----------
Object.assign(MALS,{kemik:[tr('Kemik'),'🦴',1],tasarac:[tr('Taş alet'),'🪓',3],post:[tr('Post giysi'),'🧥',5],kil:[tr('Kil'),'🟫',1],bakirk:[tr('Bakır külçe'),'🟤',6],bakiralet:[tr('Bakır alet'),'⛏️',9],sus:[tr('Takı'),'📿',16],tuz:[tr('Tuz'),'🧂',4],dokme:[tr('Dökme demir parça'),'🔩',13],petrol:[tr('Petrol'),'🛢️',7],oto:[tr('Otomobil'),'🚗',60],ucakm:[tr('Uçak'),'🛩️',120],plastik:[tr('Plastik'),'🧴',16],cip:[tr('Mikroçip'),'🔲',50],cepm:[tr('Cep telefonu'),'📱',90],lityum:[tr('Lityum'),'⚪',12],pil:[tr('Lityum pil'),'🔋',110],yzcip:[tr('Yapay zekâ çipi'),'🧠',140],eoto:[tr('Elektrikli otomobil'),'🚙',320],robotg:[tr('İşçi robot'),'🤖',300],nanom:[tr('Nanomalzeme'),'🧪',90],organy:[tr('Yapay organ'),'🫀',360],modul:[tr('Yapı modülü'),'🧊',240],helyum:[tr('Helyum-3'),'⚗️',30],yorkris:[tr('Yörünge kristali'),'🔮',420],iridyum:[tr('İridyum'),'☄️',60],gemip:[tr('Gemi modülü'),'🛸',620],antimad:[tr('Antimadde'),'💠',560],yildizg:[tr('Yıldız gemisi'),'🌠',2100],tohumg:[tr('Yaşam tohumu'),'🌱',1300],yildizc:[tr('Yıldız çekirdeği'),'🌟',3400],gezegenc:[tr('Yapay gezegen'),'🪐',9000]});
Object.assign(B,{yontma:{n:tr('Taş yontma yeri'),d:tr('Taşı ve kemiği alete çevirir: baltalar, kazıyıcılar, mızrak uçları'),o:8,a:0,w:1,cag:1},tabaklama:{n:tr('Deri germe yeri'),d:tr('Av derisi kazınır, gerilir ve giysi olur'),o:12,a:0,w:1,cag:1},resimli:{n:tr('Resimli mağara'),d:tr('El izleri ve hayvan resimleri: her gün mutluluk ve bilgi'),o:10,a:0,w:0,cag:1,gen:{happy:1}}});
Object.assign(B,{kilcukur:{n:tr('Kil çukuru'),d:tr('Dere kilini kazar: çömlek ve kerpiç için günde 3 kil'),o:10,a:0,w:1,cag:1},comlek:{n:tr('Çömlek fırını'),d:tr('Kili çömleğe ve kerpiç tuğlaya çevirir'),o:18,a:4,w:1,cag:1},ogutme:{n:tr('Öğütme yeri'),d:tr('Tahıl taşta öğütülür: günde 4 erzak'),o:12,a:0,w:0,cag:1,gen:{food:4}},dikilitas:{n:tr('Dikilitaş tapınağı'),d:tr('Göbeklitepe’yi andıran taş halka: mutluluk ve bilgi'),o:40,a:15,w:0,cag:1,gen:{happy:2}}});
Object.assign(AGE_OF,{kilcukur:2,comlek:2,ogutme:2,dikilitas:2});CAT.kur.push('kilcukur','comlek','ogutme');CAT.koy.push('dikilitas');Object.assign(KMAP,{kilcukur:'maden',comlek:'uret',ogutme:'uret',dikilitas:'kultur'});
Object.assign(RCP,{seramik0:['comlek',tr('Çömlek pişirme'),{kil:2,wood:1},{seramik:2},2,'canak'],kerpic0:['comlek',tr('Kerpiç tuğla'),{kil:3},{tugla:3},2,'kerpic']});ROLES.kilcukur=[tr('Kilci'),tr('kil kazıyor'),'#8a5a3a'];ROLES.comlek=[tr('Çömlekçi'),tr('çömlek pişiriyor'),'#a8603a'];
// ---------- 4. çağ: bakır, tuz, mühür ----------
Object.assign(B,{eritme:{n:tr('Bakır eritme ocağı'),d:tr('Yeşil bakır taşını odun kömürüyle eritip külçe yapar'),o:20,a:5,w:1,cag:1},bakirci:{n:tr('Bakırcı işliği'),d:tr('Külçeyi döver ve kalıba döker: balta, keski, takı'),o:24,a:8,w:1,cag:1},tuzla:{n:tr('Tuz ocağı'),d:tr('Tuzlu suyu kaynatır: günde 2 tuz. Tuzlanan yiyecek bozulmaz'),o:16,a:4,w:1,cag:1},muhurev:{n:tr('Mühür evi'),d:tr('Ambar kapıları ve küpler mühürlenir: günde 3 altın değerinde düzenli takas'),o:28,a:10,w:0,cag:1,gen:{gold:3}},sunak:{n:tr('Basamaklı tapınak'),d:tr('Kerpiç teras üstünde tören yapısı: mutluluk'),o:45,a:20,w:0,cag:1,gen:{happy:2}}});
Object.assign(AGE_OF,{eritme:3,bakirci:3,tuzla:3,muhurev:3,sunak:3});CAT.kur.push('eritme','bakirci','tuzla');CAT.koy.push('muhurev','sunak');Object.assign(KMAP,{eritme:'uret',bakirci:'uret',tuzla:'maden',muhurev:'ticaret',sunak:'kultur'});
Object.assign(RCP,{bakirk:['eritme',tr('Bakır eritme'),{bakir:2,wood:2},{bakirk:2},3,'eritme0'],bakiralet:['bakirci',tr('Bakır alet dökme'),{bakirk:1,wood:1},{bakiralet:2},3,'dokum0'],sus:['bakirci',tr('Takı yapma'),{bakirk:2},{sus:1},3,'altin0']});
ROLES.eritme=[tr('Dökümcü'),tr('bakır eritiyor'),'#8a4a2a'];ROLES.bakirci=[tr('Bakırcı'),tr('bakır dövüyor'),'#a5602f'];ROLES.tuzla=[tr('Tuzcu'),tr('tuz kaynatıyor'),'#b9b09a'];
// ---------- 25. çağ: kozmik uygarlık (kurgu) ----------
Object.assign(B,{evrenm:{n:tr('Kozmik araştırma merkezi'),d:tr('Evrenin doğuşunu ve sonunu araştırır: günde 60 bilgi'),o:180,a:3000,t:26,w:0,cag:1},yapgez:{n:tr('Yapay gezegen tezgâhı'),d:tr('Yıldız çekirdeği ve yaşam tohumundan yeni bir dünya kurar'),o:180,a:3200,t:28,w:1,cag:1},hafizaA:{n:tr('Uygarlık anıtı'),d:tr('Yirmi beş çağın yirmi beş taşı ve ortasında ilk ateş: çok büyük mutluluk, günde 15 bilgi'),o:170,a:2800,t:20,w:0,cag:1,gen:{happy:10}},karadel:{n:tr('Kara delik santrali'),d:tr('Dönen kara deliğin çevresinden enerji alır: günde 220 altın, üretim +%8'),o:180,a:3400,t:28,w:0,cag:1,gen:{gold:220}},kozbah:{n:tr('Kozmik bahçe'),d:tr('Her dünyadan bir bitki: günde 130 erzak, mutluluk'),o:170,a:2900,t:18,w:0,cag:1,gen:{food:130,happy:5}},kozbar:{n:tr('Kozmik barış meclisi'),d:tr('Bütün gökadaların buluştuğu yer: günde 100 altın, mutluluk, satış +%6'),o:170,a:3000,t:18,w:0,cag:1,gen:{gold:100,happy:5}}});
Object.assign(AGE_OF,{evrenm:10,yapgez:10,hafizaA:10,karadel:10,kozbah:10,kozbar:10});CAT.kur.push('yapgez','karadel');CAT.koy.push('evrenm','hafizaA','kozbah','kozbar');Object.assign(KMAP,{evrenm:'egitim',yapgez:'uret',hafizaA:'kultur',karadel:'uret',kozbah:KMAP.sera||'uret',kozbar:'ticaret'});
Object.assign(RCP,{gezegenyap:['yapgez',tr('Yapay gezegen'),{yildizc:1,tohumg:1},{gezegenc:1},10,'yapaygez']});
ROLES.yapgez=[tr('Dünya kurucu'),tr('yeni bir dünya yoğuruyor'),'#ffd98a'];
// ---------- 24. çağ: yıldız enerjisi, yaşam tohumu, gökada ticareti (kurgu) ----------
Object.assign(B,{dysonk:{n:tr('Yıldız enerjisi toplayıcı'),d:tr('Yıldızı saran ayna sürüsünü yönetir: günde 140 altın, üretim +%6'),o:170,a:2500,t:26,w:0,cag:1,gen:{gold:140}},yildizoc:{n:tr('Yapay yıldız ocağı'),d:tr('Yıldız gemisi ve antimaddeyle küçük bir yıldız çekirdeği yakar'),o:170,a:2600,t:26,w:1,cag:1},galmec:{n:tr('Gökada ticaret meclisi'),d:tr('Mutluluk; 12 günde bir en bol üç üründen 10’ar tanesini iki katına satar'),o:160,a:2400,t:18,w:0,cag:1,gen:{happy:5}},yasamt:{n:tr('Yaşam tohumu tesisi'),d:tr('Yapay organ, iridyum ve antimaddeden cansız dünyalara yaşam tohumu hazırlar'),o:160,a:2350,t:20,w:1,cag:1},solucan:{n:tr('Yıldız kapısı'),d:tr('Uzak yıldızlar arasında geçit (kurgu): satış +%7, günde 70 altın'),o:170,a:2550,t:20,w:0,cag:1,gen:{gold:70}},galkut:{n:tr('Gökada kütüphanesi'),d:tr('Mağara resminden yıldız atlasına bütün bilgi: günde 40 bilgi, mutluluk'),o:160,a:2300,t:14,w:0,cag:1,gen:{happy:4}}});
Object.assign(AGE_OF,{dysonk:10,yildizoc:10,galmec:10,yasamt:10,solucan:10,galkut:10});CAT.kur.push('dysonk','yildizoc','yasamt');CAT.koy.push('galmec','solucan','galkut');Object.assign(KMAP,{dysonk:'uret',yildizoc:'uret',galmec:'ticaret',yasamt:'uret',solucan:'ulasim',galkut:'egitim'});
Object.assign(RCP,{cekirdekyap:['yildizoc',tr('Yıldız çekirdeği'),{yildizg:1,antimad:1},{yildizc:1},10,'yapyildiz'],tohumyap:['yasamt',tr('Yaşam tohumu'),{organy:1,iridyum:2,antimad:1},{tohumg:1},10,'yasamtoh']});
ROLES.yildizoc=[tr('Yıldız ustası'),tr('çekirdek yakıyor'),'#f0c050'];ROLES.yasamt=[tr('Yaşam bahçıvanı'),tr('tohum hazırlıyor'),'#2fd0a0'];
// ---------- 23. çağ: antimadde, yıldız gemisi, uzak koloni (kurgu) ----------
Object.assign(B,{antim:{n:tr('Antimadde tesisi'),d:tr('Helyum-3 ve yörünge kristalinden antimadde toplar'),o:150,a:2000,t:22,w:1,cag:1},yildizt:{n:tr('Yıldız gemisi rıhtımı'),d:tr('Gemi modülleri ve antimaddeyle yıldız gemisi kurar'),o:160,a:2200,t:24,w:1,cag:1},uzakk:{n:tr('Uzak koloni bağlantısı'),d:tr('Günde 95 altın, mutluluk; 12 günde bir uzak dünyalardan haber ve yük gelir'),o:150,a:2100,t:16,w:0,cag:1,gen:{gold:95,happy:4}},yelkenu:{n:tr('Işık yelkeni üssü'),d:tr('Lazerle itilen minik sondalar yollar: günde 30 bilgi'),o:150,a:1950,t:12,w:0,cag:1},nesilb:{n:tr('Kuşak gemisi yaşam halkası'),d:tr('Dönen silindirde kapalı kent denemesi: 10 kişilik yer, günde 80 erzak, mutluluk'),o:160,a:2150,t:18,w:0,cag:1,gen:{food:80,happy:4}},yildizh:{n:tr('Yıldız haritası gözlemevi'),d:tr('Yıldız yollarını çizer: satış +%6, günde 12 bilgi'),o:150,a:1900,t:12,w:0,cag:1}});
Object.assign(AGE_OF,{antim:10,yildizt:10,uzakk:10,yelkenu:10,nesilb:10,yildizh:10});CAT.kur.push('antim','yildizt');CAT.koy.push('uzakk','yelkenu','nesilb','yildizh');Object.assign(KMAP,{antim:'uret',yildizt:'uret',uzakk:'ticaret',yelkenu:'egitim',nesilb:'kultur',yildizh:'egitim'});
Object.assign(RCP,{antimyap:['antim',tr('Antimadde'),{helyum:1,yorkris:1},{antimad:1},10,'antimT'],yildizyap:['yildizt',tr('Yıldız gemisi'),{gemip:2,antimad:1},{yildizg:1},10,'seyir']});
ROLES.antim=[tr('Parçacık fizikçisi'),tr('antimadde topluyor'),'#5fe0ff'];ROLES.yildizt=[tr('Yıldız gemisi ustası'),tr('yıldız gemisi kuruyor'),'#8a7af0'];
const UZAK=[tr('Proxima yerleşkesi ilk okulunu açtı'),tr('Kızıl cüce yörüngesinde yeni bir şafak kutlandı'),tr('Uzak koloniden dört yıl önce yazılmış bir mektup ulaştı'),tr('Kaşifler halkalı bir okyanus dünyası buldu'),tr('Koloni çocukları mağara resimlerinin kopyasını duvara çizdi'),tr('Tau Ceti kervanı yıllar süren yoldan döndü')];
// ---------- 22. çağ: göktaşı madeni, gezegen gemisi, koloni (kurgu) ----------
Object.assign(B,{astmad:{n:tr('Göktaşı madeni'),d:tr('Yakalanan göktaşlarını işler: işçiyle günde 3 iridyum'),o:140,a:1650,t:18,w:1,cag:1},gemit:{n:tr('Gezegen gemisi tersanesi'),d:tr('İridyum ve yapı modülünden gemi modülü yapar'),o:150,a:1800,t:20,w:1,cag:1},kolonim:{n:tr('Koloni merkezi'),d:tr('Mars ve uydularla ortak yaşam: 10 kişilik yer, bol mutluluk, günde 80 altın'),o:150,a:1850,t:20,w:0,cag:1,gen:{happy:6,gold:80}},kuantumh:{n:tr('Kuantum araştırma merkezi'),d:tr('Olgunlaşan kuantum bilgisayarlar: günde 24 bilgi'),o:140,a:1700,t:12,w:0,cag:1},terraf:{n:tr('Dünyalaştırma kubbesi'),d:tr('Kızıl toprağı yeşertme denemesi: günde 75 erzak, mutluluk'),o:140,a:1750,t:16,w:0,cag:1,gen:{food:75,happy:3}}});
Object.assign(AGE_OF,{astmad:10,gemit:10,kolonim:10,kuantumh:10,terraf:10});CAT.kur.push('astmad','gemit');CAT.koy.push('kolonim','kuantumh','terraf');Object.assign(KMAP,{astmad:'maden',gemit:'uret',kolonim:'kultur',kuantumh:'egitim',terraf:KMAP.sera||'uret'});
Object.assign(RCP,{gemiyap:['gemit',tr('Gemi modülü'),{iridyum:2,modul:1},{gemip:1},10,'gezegen']});
ROLES.astmad=[tr('Göktaşı madencisi'),tr('iridyum ayırıyor'),'#d0603a'];ROLES.gemit=[tr('Gemi mühendisi'),tr('gemi modülü kuruyor'),'#2ab0a8'];
// son çağdan önce roket oyunu bitirmez: gidip dönen gezegen seferi olur
B.uzay.o=200;/* 400 odun geç çağda aylar sürüyordu */B.uzay.d=tr('Gezegen seferleri düzenler: altın, bilgi ve değerli yük. Son çağda yıldızlara yolculuk buradan başlar');
const erkenF=()=>cag()&&((S.don||0)<DONN||!!S.fin||!donGoals().every(g=>g.ok)),SEF_B=10;
const SEFER=[[tr('Mars'),tr('kızıl vadilerde donmuş su buldu')],[tr('Europa'),tr('buzun altındaki okyanusu dinledi')],[tr('Titan'),tr('metan göllerinin haritasını çıkardı')],[tr('Ceres'),tr('tuzlu düzlüklerden örnek topladı')],[tr('Enceladus'),tr('buz fışkırmalarının içinden geçti')],[tr('Venüs'),tr('bulutların üstünde balon yüzdürdü')]];
const sefHtml=()=>{const k=SEF_B-(S.day-(S.sefG??-99)),az=S.gold<800||S.wood<120;return tr('<p><b>🚀 Gezegen seferi</b> · 800 altın ve 120 odun. Gemi gidip döner; altın, bilgi ya da değerli yük getirir. {0}</p><button class="choice" data-act="launch" {1}><b>{2}</b></button>',S.fin?tr('Son yolculuk {0}. günde tamamlandı.',S.fin):S.don<DONN?tr('Yıldızlara son yolculuk {0} çağında açılır.',DON[DONN][0]):tr('Son yolculuk, çağın bütün hedefleri tamamlanınca açılır.'),k>0||az?'disabled':'',k>0?tr('⏳ Gemi {0} gün sonra hazır',k):tr('🚀 Sefere çıkar'));};
// final: yirmi beş çağın özeti; oyun istenirse sürer
const finHtml=()=>tr('<div class="donk big"><span>✨</span><div><small>{0}. gün</small><br><b>Yıldızlara ulaştın!</b><br><small>{1}</small></div></div><p style="font-size:20px;line-height:1.5">{2}</p><p>Bir mağara ateşinin başında başlayan yolculuk yirmi beş çağdan geçti. Gemi, içinde o ilk ateşten alınmış bir közle yola çıktı.</p><p>👥 {3} kişi · 🏠 {4} yapı<br>🔬 {5} buluş · 🚀 {6} gezegen seferi · 🏆 {7} zafer</p><button class="choice" data-act="endless"><b>Oynamaya devam et</b></button><button class="choice" data-act="reset"><b>Yeni yolculuğa başla</b></button>',S.fin,esc(realm())+yolFin(),DON.slice(1).map(d=>d[1]).join(' '),S.pop,S.b.length,S.rs.done.length,S.sefN||0,S.wins||0);
function gezSefer(){if(S.gold<800||S.wood<120||S.day-(S.sefG??-99)<SEF_B)return;S.gold-=800;S.wood-=120;S.sefG=S.day;S.sefN=(S.sefN||0)+1;S.launchT=time;upSel=null;const m=S.mal,cp=malCap(),y=SEFER[Math.random()*SEFER.length|0],z=Math.random()*4|0;let t;if(!z){S.gold+=1900;t=tr('+1900 altın');}else if(z===1){S.rs.cur?S.rs.got+=260:S.rs.bank=(S.rs.bank||0)+260;t=tr('+260 bilgi');}else if(z===2){m.iridyum=Math.min(cp,(m.iridyum||0)+24);t=tr('+24 iridyum');}else{m.yorkris=Math.min(cp,(m.yorkris||0)+5);t=tr('+5 yörünge kristali');}sfx('win');S.news='🚀 '+y[0]+tr(' seferi ')+y[1]+': '+t+'. '+(S.news||'');quests();save();render();}
// ---------- 21. çağ: Ay şehri, helyum-3, yörünge fabrikası (kurgu) ----------
Object.assign(B,{aysehr:{n:tr('Ay şehri bağlantı merkezi'),d:tr('Günde 14 bilgi, mutluluk; 15 günde bir Ay mekiği helyum, altın ya da bilgi getirir'),o:130,a:1500,t:22,w:0,cag:1,gen:{happy:4}},helyom:{n:tr('Helyum-3 istasyonu'),d:tr('Ay’daki kazıcıları buradan yönetir: işçiyle günde 5 helyum-3'),o:120,a:1300,t:14,w:1,cag:1},yorfab:{n:tr('Yörünge fabrikası kulesi'),d:tr('Ağırlıksız ortamda helyum-3 ve nanomalzemeden kusursuz kristal büyütür'),o:130,a:1450,t:16,w:1,cag:1},gunesuy:{n:tr('Uzay güneş santrali alıcısı'),d:tr('Yörüngeden gelen ışını elektriğe çevirir: günde 75 altın, üretim +%6'),o:130,a:1550,t:14,w:0,cag:1,gen:{gold:75}},uzotel:{n:tr('Uzay oteli terminali'),d:tr('Yörünge tatiline kalkış yeri: bol mutluluk, günde 50 altın'),o:120,a:1400,t:16,w:0,cag:1,gen:{happy:6,gold:50}},goktas:{n:tr('Göktaşı savunma üssü'),d:tr('Gökyüzünü tarar ve tehlikeli taşları saptırır: savunma gücü +%8, günde 8 bilgi'),o:120,a:1380,t:12,w:0,cag:1}});
Object.assign(AGE_OF,{aysehr:9,helyom:9,yorfab:9,gunesuy:9,uzotel:9,goktas:9});CAT.kur.push('helyom','yorfab','gunesuy');CAT.koy.push('aysehr','uzotel');CAT[CAT.askeri?'askeri':'koy'].push('goktas');Object.assign(KMAP,{aysehr:'egitim',helyom:'maden',yorfab:'uret',gunesuy:'uret',uzotel:'kultur',goktas:KMAP.radarT||'egitim'});
Object.assign(RCP,{yorkrisyap:['yorfab',tr('Yörünge kristali'),{helyum:1,nanom:1},{yorkris:1},9,'yorungefab']});
ROLES.helyom=[tr('Ay madencisi'),tr('Ay kazıcısını yönetiyor'),'#f0a03a'];ROLES.yorfab=[tr('Yörünge teknisyeni'),tr('kristal büyütüyor'),'#7ad0f0'];
// ---------- 20. çağ: megakule, modül yapı, yapay ekosistem (öngörü) ----------
Object.assign(B,{arkoloji:{n:tr('Megakule'),d:tr('Tek kulede bir mahalle: 20 kişilik yer, mutluluk, günde 50 altın'),o:140,a:1400,t:28,w:0,cag:1,gen:{happy:5,gold:50}},moduly:{n:tr('Modül yapı fabrikası'),d:tr('Nanomalzeme ve dökme demirden kendini onaran yapı modülü yapar'),o:110,a:1150,t:14,w:1,cag:1},yasamk:{n:tr('Yapay ekosistem kubbesi'),d:tr('Kapalı orman, göl ve bahçe: günde 45 erzak, mutluluk'),o:110,a:1200,t:16,w:0,cag:1,gen:{food:45,happy:4}},vakumt:{n:tr('Vakum tüp garı'),d:tr('Havası alınmış tüpte uçak hızında tren: günde 45 altın, satış +%6'),o:120,a:1260,t:18,w:0,cag:1,gen:{gold:45}},iklimk:{n:tr('İklim kulesi'),d:tr('Kuraklık, dolu ve fırtına günlerinde tarlayı korur: +50 erzak; öbür günler 6 bilgi'),o:110,a:1180,t:12,w:0,cag:1},atiksiz:{n:tr('Geri kazanım merkezi'),d:tr('Çöpten her gün 2 elektronik, 2 plastik, 1 çelik ve 1 cam çıkarır'),o:110,a:1120,t:12,w:0,cag:1}});
Object.assign(AGE_OF,{arkoloji:9,moduly:9,yasamk:9,vakumt:9,iklimk:9,atiksiz:9});CAT.kur.push('moduly','atiksiz');CAT.koy.push('arkoloji','yasamk','vakumt','iklimk');Object.assign(KMAP,{arkoloji:KMAP.ev||'kultur',moduly:'uret',yasamk:'kultur',vakumt:'ulasim',iklimk:'egitim',atiksiz:'uret'});
Object.assign(RCP,{modulyap:['moduly',tr('Yapı modülü'),{nanom:1,dokme:2},{modul:1},9,'onaranyapi']});
ROLES.moduly=[tr('Modül ustası'),tr('yapı modülü birleştiriyor'),'#c98af0'];
// ---------- 19. çağ: gen tedavisi, nanomalzeme, füzyon (öngörü) ----------
Object.assign(B,{genlab:{n:tr('Gen tedavi merkezi'),d:tr('Kişiye özel tedavi: iyileşme +%8, bol mutluluk'),o:100,a:1000,t:16,w:0,cag:1,gen:{happy:5}},dikeyt:{n:tr('Dikey tarım kulesi'),d:tr('Kat kat ışıklı bahçe, her mevsim günde 60 erzak'),o:100,a:960,t:12,w:0,cag:1,gen:{food:60}},nanof:{n:tr('Nanomalzeme tesisi'),d:tr('Petrol ve lityumdan hafif, sağlam nanomalzeme yapar'),o:100,a:980,t:14,w:1,cag:1},organb:{n:tr('Organ üretim merkezi'),d:tr('Nanomalzeme iskeletine hücre basıp yapay organ yapar: iyileşme +%5'),o:100,a:1040,t:12,w:1,cag:1},fuzyonA:{n:tr('Füzyon deney reaktörü'),d:tr('Halka içinde plazma: günde 45 altın, 10 bilgi, üretim +%6; 20 günde bir rekor denemesi'),o:120,a:1200,t:20,w:0,cag:1,gen:{gold:45}},kubbeS:{n:tr('Enerji kubbesi'),d:tr('Köyün üstüne ışık kalkanı gerer (kurgu): savunma gücü +%8'),o:100,a:1060,t:12,w:0,cag:1}});
Object.assign(AGE_OF,{genlab:9,dikeyt:9,nanof:9,organb:9,fuzyonA:9,kubbeS:9});CAT.kur.push('dikeyt','nanof','organb');CAT.koy.push('genlab','fuzyonA');CAT[CAT.askeri?'askeri':'koy'].push('kubbeS');Object.assign(KMAP,{genlab:KMAP.modhast||'egitim',dikeyt:KMAP.sera||'uret',nanof:'uret',organb:'uret',fuzyonA:'egitim',kubbeS:KMAP.radarT||'egitim'});
Object.assign(RCP,{nanoyap:['nanof',tr('Nanomalzeme'),{petrol:2,lityum:1},{nanom:2},9,'nano'],organyap:['organb',tr('Yapay organ'),{nanom:2,yzcip:1},{organy:1},9,'organ']});
ROLES.nanof=[tr('Malzeme bilimci'),tr('atomları diziyor'),'#8a6ad0'];ROLES.organb=[tr('Doku mühendisi'),tr('hücre basıyor'),'#e0507a'];
// ---------- 18. çağ: işçi robot, otonom tarla, dijital ikiz (öngörü) ----------
Object.assign(B,{robofab:{n:tr('Robot fabrikası'),d:tr('Yapay zekâ çipi ve pilden işçi robot yapar; depodaki her 5 robot üretimi %2 artırır (en çok %10)'),o:100,a:900,t:14,w:1,cag:1},ototar:{n:tr('Otonom tarla'),d:tr('Sürücüsüz traktörler gece gündüz çalışır: günde 45 erzak'),o:80,a:760,t:8,w:0,cag:1,gen:{food:45}},ikizm:{n:tr('Dijital ikiz merkezi'),d:tr('Şehrin birebir sayısal kopyasında deneme yapılır: mutluluk, günde 18 bilgi'),o:100,a:940,t:16,w:0,cag:1,gen:{happy:3}},akuD:{n:tr('Enerji depolama parkı'),d:tr('Gündüzün güneşini geceye saklar: günde 38 altın, üretim +%5'),o:90,a:860,t:10,w:0,cag:1,gen:{gold:38}},havaT:{n:tr('Hava taksisi durağı'),d:tr('Sessiz elektrikli hava araçları: mutluluk, satış fiyatı +%4'),o:90,a:880,t:12,w:0,cag:1,gen:{happy:4}},bakimR:{n:tr('Robot bakım istasyonu'),d:tr('Onarım robotları her gün bütün yapıların yıpranmasını giderir'),o:80,a:780,t:8,w:0,cag:1}});
Object.assign(AGE_OF,{robofab:9,ototar:9,ikizm:9,akuD:9,havaT:9,bakimR:9});CAT.kur.push('robofab','ototar','akuD');CAT.koy.push('ikizm','havaT','bakimR');Object.assign(KMAP,{robofab:'uret',ototar:KMAP.drontar,ikizm:'egitim',akuD:'uret',havaT:'ulasim',bakimR:'uret'});
Object.assign(RCP,{robotyap:['robofab',tr('İşçi robot'),{yzcip:1,pil:1},{robotg:1},9,'robotisci']});
ROLES.robofab=[tr('Robot eğitmeni'),tr('robotlara iş öğretiyor'),'#ef8a1f'];
// ---------- 17. çağ: yapay zekâ, ileri çip, elektrikli otomobil ----------
Object.assign(B,{yzmerkez:{n:tr('Yapay zekâ merkezi'),d:tr('Günde 16 bilgi; 10 günde bir köyün en zayıf kaynağını bulup destekler'),o:100,a:820,t:18,w:0,cag:1},ilcipf:{n:tr('İleri çip fabrikası'),d:tr('Mikroçip ve elektronikten yapay zekâ çipi yapar'),o:90,a:780,t:14,w:1,cag:1},eotof:{n:tr('Elektrikli otomobil fabrikası'),d:tr('Lityum pil ve mikroçipten elektrikli otomobil yapar'),o:90,a:800,t:14,w:1,cag:1},robodepo:{n:tr('Robot depo'),d:tr('Rafları robotlar taşır: günde 32 altın, satış +%5'),o:80,a:700,t:8,w:0,cag:1,gen:{gold:32}},mrnal:{n:tr('Biyoteknoloji laboratuvarı'),d:tr('Aşı ve gen araştırması: iyileşme +%8, günde 5 bilgi'),o:80,a:720,w:0,cag:1,gen:{happy:1}},kuantl:{n:tr('Kuantum laboratuvarı'),d:tr('Sıfırın hemen üstünde çalışan deneysel bilgisayar: günde 9 bilgi'),o:80,a:760,t:10,w:0,cag:1}});
Object.assign(AGE_OF,{yzmerkez:8,ilcipf:8,eotof:8,robodepo:8,mrnal:8,kuantl:8});CAT.kur.push('ilcipf','eotof','robodepo');CAT.koy.push('yzmerkez','mrnal','kuantl');Object.assign(KMAP,{yzmerkez:'egitim',ilcipf:'uret',eotof:'uret',robodepo:'ticaret',mrnal:KMAP.modhast||'egitim',kuantl:'egitim'});
Object.assign(RCP,{yzcipyap:['ilcipf',tr('Yapay zekâ çipi'),{cip:2,elektronik:1},{yzcip:1},8,'ilericip'],eotoyap:['eotof',tr('Elektrikli otomobil'),{pil:2,cip:1},{eoto:1},8,'batarya']});
ROLES.ilcipf=[tr('Çip mühendisi'),tr('çip basıyor'),'#e6ecf0'];ROLES.eotof=[tr('Robot operatörü'),tr('otomobil kuruyor'),'#2f7ac0'];
const YZO=()=>{const n=v=>Math.round(v*(.8+Math.random()*.4));const [k,q,t]=[['food',90,tr('ekim planını yeniledi: +{0} erzak')],['wood',70,tr('orman bakımını planladı: +{0} odun')],['tas',45,tr('ocakta verimli damarı buldu: +{0} taş')],['gold',160,tr('satış zamanını ayarladı: +{0} altın')]].sort((a,b)=>(S[a[0]]||0)/a[1]-(S[b[0]]||0)/b[1])[0],v=n(q);S[k]=(S[k]||0)+v;return t.replace('{0}',v);};
// ---------- 16. çağ: lityum pil, elektrikli araç, akıllı şehir ----------
Object.assign(B,{lityumh:{n:tr('Lityum havuzları'),d:tr('Tuzlu suyu güneşte buharlaştırır: işçiyle günde 3 lityum'),o:60,a:480,w:1,cag:1},pilf:{n:tr('Batarya fabrikası'),d:tr('Lityum ve elektronikten lityum pil yapar'),o:80,a:680,t:12,w:1,cag:1},esarj:{n:tr('Elektrikli araç şarj parkı'),d:tr('Güneş çatılı hızlı şarj: mutluluk ve günde 16 altın'),o:60,a:520,w:0,cag:1,gen:{happy:2,gold:16}},kulucka:{n:tr('Girişim merkezi'),d:tr('Günde 8 bilgi; 15 günde bir genç bir şirket parlar: altın ya da bilgi'),o:70,a:560,w:0,cag:1},drontar:{n:tr('Dron tarım istasyonu'),d:tr('Tarlaları havadan izler ve ilaçlar: günde 24 erzak'),o:60,a:500,w:0,cag:1,gen:{food:24}},akilsb:{n:tr('Akıllı şehir merkezi'),d:tr('Trafik, su ve enerjiyi tek ekrandan yönetir: mutluluk, üretim +%4'),o:90,a:740,t:16,w:0,cag:1,gen:{happy:4}}});
Object.assign(AGE_OF,{lityumh:8,pilf:8,esarj:8,kulucka:8,drontar:8,akilsb:8});CAT.kur.push('lityumh','pilf','esarj','drontar');CAT.koy.push('kulucka','akilsb');Object.assign(KMAP,{lityumh:'maden',pilf:'uret',esarj:'ulasim',kulucka:'egitim',drontar:KMAP.sera||'uret',akilsb:KMAP.muhtarlik||'kultur'});
Object.assign(RCP,{pilyap:['pilf',tr('Lityum pil'),{lityum:2,elektronik:1},{pil:1},8,'earacT']});
ROLES.lityumh=[tr('Lityum teknisyeni'),tr('havuzları denetliyor'),'#e8c23a'];ROLES.pilf=[tr('Batarya teknisyeni'),tr('pil hücresi diziyor'),'#4fae6a'];
const GIRISIM=[tr('harita uygulaması'),tr('yemek siparişi uygulaması'),tr('çevrim içi ders sitesi'),tr('oyun stüdyosu'),tr('akıllı bileklik'),tr('paylaşımlı bisiklet ağı')];
// ---------- 15. çağ: internet, cep telefonu, e-ticaret ----------
Object.assign(B,{cepf:{n:tr('Cep telefonu fabrikası'),d:tr('Mikroçip ve plastikten cep telefonu yapar'),o:80,a:600,t:12,w:1,cag:1},verimk:{n:tr('Veri merkezi'),d:tr('Soğutulan sunucu salonu: günde 12 bilgi'),o:80,a:660,t:16,w:0,cag:1},bazist:{n:tr('Baz istasyonu'),d:tr('Cep telefonlarını bağlar: mutluluk, satış fiyatı +%3'),o:50,a:420,t:6,w:0,cag:1,gen:{happy:2}},eticd:{n:tr('E-ticaret deposu'),d:tr('Günde 18 altın, satış +%5; 12 günde bir en bol üründen 6 tanesini 1,5 katına satar'),o:80,a:600,w:0,cag:1,gen:{gold:18}},netkafe:{n:tr('İnternet kafe'),d:tr('Oyun, sohbet ve ödev: mutluluk ve günde 3 bilgi'),o:50,a:400,w:0,cag:1,gen:{happy:3}},stadyum:{n:tr('Stadyum'),d:tr('Maç ve konser: bol mutluluk, günde 14 altın'),o:90,a:680,t:24,w:0,cag:1,gen:{happy:4,gold:14}}});
Object.assign(AGE_OF,{cepf:8,verimk:8,bazist:8,eticd:8,netkafe:8,stadyum:8});CAT.kur.push('cepf','eticd');CAT.koy.push('verimk','bazist','netkafe','stadyum');Object.assign(KMAP,{cepf:'uret',verimk:'egitim',bazist:'ulasim',eticd:'ticaret',netkafe:'kultur',stadyum:'kultur'});
Object.assign(RCP,{cepyap:['cepf',tr('Cep telefonu'),{cip:1,plastik:1},{cepm:1},8,'ceptel']});
ROLES.cepf=[tr('Montaj teknisyeni'),tr('telefon topluyor'),'#5f8fc0'];
// ---------- 14. çağ: uydu, mikroçip, televizyon ----------
Object.assign(B,{firlat:{n:tr('Fırlatma üssü'),d:tr('Günde 3 bilgi; 20 günde bir uydu fırlatır (2 elektronik, 4 petrol): bilgi ve altın'),o:90,a:620,t:20,w:0,cag:1},cipf:{n:tr('Mikroçip fabrikası'),d:tr('Tozsuz odada devreden mikroçip yapar'),o:80,a:560,t:12,w:1,cag:1},tvk:{n:tr('Televizyon kulesi'),d:tr('Bütün bölgeye yayın: mutluluk ve günde 4 bilgi'),o:70,a:520,t:12,w:0,cag:1,gen:{happy:3}},supermk:{n:tr('Süpermarket'),d:tr('Soğuk reyonlu büyük mağaza: günde 24 altın'),o:70,a:480,w:0,cag:1,gen:{gold:24}},metro:{n:tr('Metro istasyonu'),d:tr('Yer altından hızlı ulaşım: mutluluk, satış fiyatı +%3'),o:80,a:560,t:16,w:0,cag:1,gen:{happy:3}},kontey:{n:tr('Konteyner terminali'),d:tr('Vinçler ve istiflenmiş kutular: günde 20 altın, satış +%5'),o:80,a:600,t:10,w:0,cag:1,gen:{gold:20}}});
Object.assign(AGE_OF,{firlat:8,cipf:8,tvk:8,supermk:8,metro:8,kontey:8});CAT.kur.push('cipf','supermk','kontey');CAT.koy.push('firlat','tvk','metro');Object.assign(KMAP,{firlat:'egitim',cipf:'uret',tvk:'kultur',supermk:'ticaret',metro:'ulasim',kontey:'ticaret'});
Object.assign(RCP,{cipyap:['cipf',tr('Mikroçip'),{elektronik:1,plastik:1},{cip:2},8,'mikrocip']});
ROLES.cipf=[tr('Temiz oda teknisyeni'),tr('devre basıyor'),'#e6ecf0'];
const UYDU=[tr('hava durumu uydusunu yörüngeye yerleştirdi'),tr('haberleşme uydusunu fırlattı'),tr('Dünya’nın ilk ayrıntılı bölge haritasını çekti'),tr('bir araştırma sondasını Ay’a yolladı'),tr('yörüngede bitki yetiştirme deneyi başlattı'),tr('bir gök taşının fotoğrafını gönderdi')];
// ---------- 13. çağ: elektronik, plastik, reaktör ----------
Object.assign(B,{elektronf:{n:tr('Elektronik atölyesi'),d:tr('Cam ve bakırdan lamba, devre ve radyo parçası yapar'),o:80,a:340,t:10,w:1,cag:1},plastikf:{n:tr('Plastik fabrikası'),d:tr('Petrolden plastik, plastikten sentetik giysi'),o:80,a:330,t:10,w:1,cag:1},bilgim:{n:tr('Bilgisayar merkezi'),d:tr('Oda büyüklüğünde lambalı bilgisayar: günde 10 bilgi'),o:70,a:380,w:0,cag:1},radarT:{n:tr('Radar istasyonu'),d:tr('Gökyüzünü tarar: ordu gücü +%6'),o:70,a:340,t:8,w:0,cag:1},reaktor:{n:tr('Araştırma reaktörü'),d:tr('Denetimli zincirleme tepkime ve enerji: üretim +%7, günde 3 bilgi'),o:90,a:480,t:20,w:0,cag:1},jetus:{n:tr('Jet deneme üssü'),d:tr('Rüzgâr tüneli ve pist: ordu gücü +%4, günde 5 bilgi'),o:80,a:420,t:10,w:0,cag:1}});
Object.assign(AGE_OF,{elektronf:8,plastikf:8,bilgim:8,radarT:8,reaktor:8,jetus:8});CAT.kur.push('elektronf','plastikf','reaktor');CAT.koy.push('bilgim','radarT','jetus');Object.assign(KMAP,{elektronf:'uret',plastikf:'uret',reaktor:'uret',bilgim:'egitim',radarT:'savunma',jetus:'savunma'});
Object.assign(RCP,{lambadev:['elektronf',tr('Elektronik devre'),{cam:1,bakirk:1},{elektronik:2},8,'elektronik'],plastyap:['plastikf',tr('Plastik'),{petrol:2},{plastik:2},8,'sentetik'],naylon:['plastikf',tr('Sentetik giysi'),{plastik:2},{giysi:3},8,'sentetik']});
ROLES.elektronf=[tr('Elektronik teknisyeni'),'devre lehimliyor','#3a5a8a'];ROLES.plastikf=[tr('Kalıp işçisi'),tr('plastik döküyor'),'#8a4a6a'];
// ---------- 12. çağ: uçak, radyo, baraj ----------
Object.assign(B,{ucakf:{n:tr('Uçak fabrikası'),d:tr('Makine parçası, çelik ve petrolle uçak yapar'),o:90,a:280,t:12,w:1,cag:1},tankf:{n:tr('Zırhlı araç fabrikası'),d:tr('Çelikten ağır savunma donanımı; ordu gücü +%6'),o:90,a:300,t:12,w:1,cag:1},radyoev:{n:tr('Radyo istasyonu'),d:tr('Müzik ve haber yayını: mutluluk ve günde 5 bilgi'),o:60,a:220,w:0,cag:1,gen:{happy:2}},sinemae:{n:tr('Sinema'),d:tr('Işıklı tabelası ve büyük salonu: her gün bolca mutluluk'),o:60,a:240,w:0,cag:1,gen:{happy:4}},barajH:{n:tr('Hidroelektrik baraj'),d:tr('Yakıtsız elektrik: üretim +%6, 80 kişilik su'),o:90,a:320,t:16,w:0,cag:1},modhast:{n:tr('Modern hastane'),d:tr('Röntgen, ameliyathane ve ambulans: sağlık +%7'),o:70,a:280,t:10,w:0,cag:1,gen:{happy:1}}});
Object.assign(AGE_OF,{ucakf:8,tankf:8,radyoev:8,sinemae:8,barajH:8,modhast:8});CAT.kur.push('ucakf','tankf','barajH');CAT.koy.push('radyoev','sinemae','modhast');Object.assign(KMAP,{ucakf:'uret',tankf:'uret',barajH:'ulasim',radyoev:'kultur',sinemae:'kultur',modhast:'kultur'});
Object.assign(RCP,{ucakyap:['ucakf',tr('Pervaneli uçak'),{makine:1,celik:2,petrol:1},{ucakm:1},8,'havacilik'],zirhliy:['tankf',tr('Zırhlı donanım'),{celik:3,petrol:1},{silah:5},8,'zirh']});
ROLES.ucakf=[tr('Uçak ustası'),tr('kanat takıyor'),'#4a6a8a'];ROLES.tankf=[tr('Zırh işçisi'),tr('perçin çakıyor'),'#4f5a3a'];
// ---------- 11. çağ: çelik, elektrik, petrol, otomobil ----------
Object.assign(B,{celikh:{n:tr('Çelikhane'),d:tr('Hava üflenen dev potada demirden çelik'),o:80,a:160,t:14,w:1,cag:1},santral:{n:tr('Elektrik santrali'),d:tr('Günde 2 kömür yakar; çalıştıkça üretim +%6 ve mutluluk'),o:80,a:180,t:10,w:0,cag:1},petrolk:{n:tr('Petrol kuyusu ve rafineri'),d:tr('İşçiyle günde 3 petrol: yakıt ve sanayi ham maddesi'),o:80,a:170,w:1,cag:1},otofab:{n:tr('Otomobil fabrikası'),d:tr('Yürüyen bantta makine parçası ve otomobil'),o:90,a:220,t:12,w:1,cag:1},telefons:{n:tr('Telgraf ve telefon santrali'),d:tr('Uzakla anında haberleşme: günde 6 bilgi, satış fiyatı +%4'),o:60,a:170,w:0,cag:1},seyirk:{n:tr('Çelik seyir kulesi'),d:tr('Fuar için kurulan kafes kule: her gün bolca mutluluk'),o:60,a:240,t:8,w:0,cag:1,gen:{happy:4}}});
Object.assign(AGE_OF,{celikh:7,santral:7,petrolk:7,otofab:7,telefons:7,seyirk:7});CAT.kur.push('celikh','santral','petrolk','otofab');CAT.koy.push('telefons','seyirk');Object.assign(KMAP,{celikh:'uret',santral:'uret',petrolk:'maden',otofab:'uret',telefons:'ulasim',seyirk:'kultur'});
Object.assign(RCP,{bessemer:['celikh',tr('Çelik (ithal cevherden)'),{gold:12,komur:1},{celik:3},7,'celik7'],celikaz:['celikh',tr('Çelik alet'),{celik:1,komur:1},{alet:6},7,'celik7'],montaj:['otofab',tr('Makine parçası'),{celik:2,komur:1},{makine:1},7,'seri'],otomob:['otofab',tr('Otomobil'),{makine:1,petrol:2},{oto:1},7,'motorT']});
ROLES.celikh=[tr('Çelik işçisi'),tr('potayı boşaltıyor'),'#5a4a48'];ROLES.petrolk=[tr('Petrol işçisi'),tr('pompayı denetliyor'),'#3f4a3a'];ROLES.otofab=[tr('Montaj işçisi'),tr('bantta çalışıyor'),'#3a5a7a'];
// ---------- 10. çağ: buhar, kömür, demiryolu ----------
Object.assign(B,{komurkuyu:{n:tr('Buharlı kömür kuyusu'),d:tr('Buharlı pompa suyu boşaltır: işçiyle günde 7 kömür'),o:70,a:80,t:8,w:1,cag:1},buharev:{n:tr('Buhar makinesi evi'),d:tr('Günde 1 kömür yakar; yandığı sürece üretim +%7'),o:70,a:110,t:10,w:0,cag:1},dokumaf:{n:tr('Dokuma fabrikası'),d:tr('Buharlı tezgâhlar: ithal pamuktan kumaş, kumaştan giysi'),o:80,a:120,t:12,w:1,cag:1},dokumh:{n:tr('Dökümhane'),d:tr('Kömür ve demirle dökme demir parça ve makineyle işlenmiş alet'),o:75,a:110,t:12,w:1,cag:1},garB:{n:tr('Tren garı'),d:tr('Buharlı lokomotif ve vagonlar: günde 14 altın'),o:90,a:150,t:14,w:0,cag:1,gen:{gold:14}},gazhane:{n:tr('Havagazı fabrikası'),d:tr('Kömürden gaz: sokak lambaları yanar, her gün mutluluk'),o:70,a:120,t:8,w:0,cag:1,gen:{happy:3}}});
Object.assign(AGE_OF,{komurkuyu:7,buharev:7,dokumaf:7,dokumh:7,garB:7,gazhane:7});CAT.kur.push('komurkuyu','buharev','dokumaf','dokumh');CAT.koy.push('garB','gazhane');Object.assign(KMAP,{komurkuyu:'maden',buharev:'uret',dokumaf:'uret',dokumh:'uret',garB:'ulasim',gazhane:'uret'});
Object.assign(RCP,{fabkum:['dokumaf',tr('Fabrika kumaşı'),{gold:6},{kumas:3},7,'fabrika'],fabgiy:['dokumaf',tr('Hazır giysi'),{kumas:2},{giysi:3},7,'dikis'],dokmed:['dokumh',tr('Dökme demir parça'),{demirk:2,komur:1},{dokme:2},7,'mekanik'],makalet:['dokumh',tr('Makineyle işlenmiş alet'),{demirk:1,komur:1},{alet:5},7,'mekanik']});
ROLES.komurkuyu=[tr('Kömür madencisi'),tr('kömür çıkarıyor'),'#2f2f33'];ROLES.dokumaf=[tr('Dokuma işçisi'),tr('tezgâh başında'),'#6a5a7a'];ROLES.dokumh=[tr('Dökümcü'),tr('demir döküyor'),'#4a4440'];
// ---------- 9. çağ: cam, basım, okyanus ----------
Object.assign(B,{camevi:{n:tr('Cam ocağı'),d:tr('Kum, tuz ve odun ateşiyle cam; camdan mercek ve ayna yapar'),o:60,a:60,t:10,w:1,cag:1},matbaae:{n:tr('Basımevi'),d:tr('Metal harflerle kitap ve gazete basar: günde 5 bilgi'),o:60,a:80,w:0,cag:1},tersane:{n:tr('Karavel tersanesi'),d:tr('Günde 8 altın; 15 günde bir keşif gemisi altın ve bilgiyle döner'),o:80,a:90,w:0,cag:1,gen:{gold:8}},rasat:{n:tr('Gözlemevi'),d:tr('Teleskop ve büyük ölçü aletleri: günde 5 bilgi'),o:60,a:90,t:12,w:0,cag:1},yildizk:{n:tr('Yıldız tabya'),d:tr('Top ateşine dayanıklı alçak ve eğimli surlar: ordu gücü +%6'),o:80,a:100,t:16,w:0,cag:1},havbahce:{n:tr('Havuzlu bahçe'),d:tr('Lale tarhları, havuz ve köşk: her gün bolca mutluluk'),o:50,a:80,t:6,w:0,cag:1,gen:{happy:3}}});
Object.assign(AGE_OF,{camevi:6,matbaae:6,tersane:6,rasat:6,yildizk:6,havbahce:6});CAT.kur.push('camevi','tersane');CAT.koy.push('matbaae','rasat','yildizk','havbahce');Object.assign(KMAP,{camevi:'uret',matbaae:'egitim',tersane:'ticaret',rasat:'egitim',yildizk:'savunma',havbahce:'kultur'});
Object.assign(RCP,{camd:['camevi',tr('Cam dökme ve üfleme'),{tuz:2,wood:2},{cam:2},6,'cam6'],mercek:['camevi',tr('Ayna ve mercek'),{cam:2,bakirk:1},{sus:2},6,'teleskop']});
ROLES.camevi=[tr('Cam ustası'),tr('cam üflüyor'),'#4a6a7a'];
const KESIF=[tr('bilinmeyen bir ada buldu'),tr('yeni bir bitkinin tohumlarını getirdi'),tr('baharat yüklü döndü'),tr('uzak bir kıyının haritasını çizdi'),tr('fırtınayı atlatıp yeni bir akıntı keşfetti'),tr('tanımadığı bir halkla takas yaptı')];
// ---------- 8. çağ: lonca, şato, saat, kâğıt ----------
Object.assign(B,{loncae:{n:tr('Lonca çarşısı'),d:tr('Ustalar ve çıraklar: ahşaptan mobilya, ketenden giysi'),o:52,a:45,t:10,w:1,cag:1},saatkule:{n:tr('Saat kulesi'),d:tr('Ağırlıklı mekanik saat işi düzene sokar: üretim +%4, mutluluk'),o:50,a:60,t:10,w:0,cag:1,gen:{happy:1}},sato:{n:tr('Şato'),d:tr('Çift surlu, dört kuleli taş kale: ordu gücü +%6'),o:80,a:90,t:14,w:0,cag:1},darus:{n:tr('Darüşşifa'),d:tr('Su sesi ve müzikle de tedavi eden hastane: sağlık +%5, mutluluk'),o:55,a:60,t:12,w:0,cag:1,gen:{happy:2}},kagithane:{n:tr('Kâğıt değirmeni'),d:tr('Su çarkı paçavrayı kâğıda çevirir: günde 4 bilgi'),o:48,a:45,t:8,w:0,cag:1},tophane:{n:tr('Tophane'),d:tr('Tunç top ve kaliteli silah döker'),o:60,a:70,t:12,w:1,cag:1}});
Object.assign(AGE_OF,{loncae:5,saatkule:5,sato:5,darus:5,kagithane:5,tophane:5});CAT.kur.push('loncae','tophane');CAT.koy.push('saatkule','sato','darus','kagithane');Object.assign(KMAP,{loncae:'uret',saatkule:'kultur',sato:'savunma',darus:'kultur',kagithane:'egitim',tophane:'uret'});
Object.assign(RCP,{lmob:['loncae',tr('Oymalı mobilya'),{wood:6},{mobilya:1},5,'lonca'],lgiy:['loncae',tr('Keten ve yün giysi'),{food:10,wood:1},{giysi:2},5,'lonca'],topdok:['tophane',tr('Tunç top'),{kulce:2,demirk:1,wood:2},{silah:4},5,'elktop']});
ROLES.loncae=[tr('Lonca ustası'),tr('tezgâhta çalışıyor'),'#7a4a2a'];ROLES.tophane=[tr('Top dökümcüsü'),tr('kalıp hazırlıyor'),'#5a4a40'];
// ---------- 7. çağ: kale, zırh, bilgelik evi ----------
Object.assign(B,{motte:{n:tr('Tepe kalesi'),d:tr('Yığma tepe üstünde ahşap kule ve kazık çit: ordu gücü +%5'),o:70,a:40,t:10,w:0,cag:1},zirhci:{n:tr('Zırhçı işliği'),d:tr('Demir halkaları örer, çelik döver: zincir zırh, kılıç, dayanıklı alet'),o:44,a:35,t:8,w:1,cag:1},yeldeg:{n:tr('Yel değirmeni'),d:tr('Rüzgârla döner: günde 8 erzak'),o:46,a:24,w:0,cag:1,gen:{food:8}},han:{n:tr('Kervan hanı'),d:tr('Avlulu konaklama yapısı: günde 10 altın'),o:55,a:45,t:14,w:0,cag:1,gen:{gold:10}},bilge:{n:tr('Bilgelik evi'),d:tr('Çeviri odaları ve gözlem terası: günde 3 bilgi'),o:50,a:50,t:10,w:0,cag:1},hamam:{n:tr('Kubbeli hamam'),d:tr('Sıcak su, buhar ve sohbet: mutluluk ve sağlık'),o:48,a:40,t:12,w:0,cag:1,gen:{happy:2}}});
Object.assign(AGE_OF,{motte:5,zirhci:5,yeldeg:5,han:5,bilge:5,hamam:5});CAT.kur.push('zirhci','yeldeg');CAT.koy.push('motte','han','bilge','hamam');Object.assign(KMAP,{motte:'savunma',zirhci:'uret',yeldeg:'uret',han:'ticaret',bilge:'egitim',hamam:'kultur'});
Object.assign(RCP,{zincir:['zirhci',tr('Zincir zırh ve kılıç'),{demirk:2,wood:1},{silah:2},5,'zincirzirh'],celikal:['zirhci',tr('Çelik ağızlı alet'),{demirk:1,wood:2},{alet:4},5,'demirci5']});
ROLES.zirhci=[tr('Zırhçı'),tr('zırh örüyor'),'#5a5e62'];
// ---------- 6. çağ: demir, sikke, antik kent ----------
Object.assign(B,{demirhane:{n:tr('Demirci ocağı'),d:tr('Demir cevherini körüklü ocakta külçeye, külçeyi alet ve silaha çevirir'),o:36,a:20,t:6,w:1,cag:1},darphane:{n:tr('Darphane'),d:tr('Damgalı sikke basar: günde 8 altın'),o:40,a:30,t:8,w:0,cag:1,gen:{gold:8}},sukemeri:{n:tr('Su kemeri'),d:tr('Dağdan kente su taşır: 40 kişilik su, sağlık ve mutluluk'),o:50,a:40,t:14,w:0,cag:1,gen:{happy:1}},tiyatro:{n:tr('Antik tiyatro'),d:tr('Taş basamaklı açık tiyatro: her gün bolca mutluluk'),o:60,a:50,t:14,w:0,cag:1,gen:{happy:3}},tapinak:{n:tr('Sütunlu tapınak'),d:tr('Mermer sütunlu tören yapısı: mutluluk'),o:60,a:60,t:12,w:0,cag:1,gen:{happy:2}},kutup:{n:tr('Büyük kütüphane'),d:tr('Binlerce rulo ve okuma salonu: günde 3 bilgi'),o:50,a:45,t:10,w:0,cag:1}});
Object.assign(AGE_OF,{demirhane:4,darphane:4,sukemeri:4,tiyatro:4,tapinak:4,kutup:4});CAT.kur.push('demirhane','darphane');CAT.koy.push('sukemeri','tiyatro','tapinak','kutup');Object.assign(KMAP,{demirhane:'uret',darphane:'ticaret',sukemeri:'ulasim',tiyatro:'kultur',tapinak:'kultur',kutup:'egitim'});
Object.assign(RCP,{demirkul:['demirhane',tr('Demir külçe'),{maden:2,wood:2},{demirk:2},4,'demirx'],demiral:['demirhane',tr('Demir alet'),{demirk:1,wood:1},{alet:3},4,'demirx'],demirsil:['demirhane',tr('Demir silah ve zırh'),{demirk:2,deri:1},{silah:2},4,'falanj']});
ROLES.demirhane=[tr('Demirci'),tr('demir dövüyor'),'#4a4440'];
{const o=suCap;suCap=function(){return o()+(cag()?40*count('sukemeri')+80*count('barajH'):0);};}
// ---------- 5. çağ: tunç, kalay ticareti, yazı ----------
Object.assign(B,{karum:{n:tr('Karum (ticaret kolonisi)'),d:tr('Uzak diyarın kervanları kalay getirir: günde 4 altına 3 kalay'),o:30,a:12,w:0,cag:1},tunchane:{n:tr('Tunç dökümhanesi'),d:tr('Bakır ve kalayı karıştırır; tunç alet ve silah döker'),o:32,a:15,w:1,cag:1},tabletev:{n:tr('Tablet evi'),d:tr('Kâtipler kil tablete yazar: günde 1 kil ile 2 bilgi'),o:28,a:12,w:0,cag:1},ziggurat:{n:tr('Ziggurat'),d:tr('Üç katlı büyük tapınak: her gün bolca mutluluk'),o:80,a:45,w:0,cag:1,gen:{happy:3}},arabaev:{n:tr('Savaş arabası ahırı'),d:tr('İki tekerlekli hafif arabalar: ordu gücü +%4'),o:36,a:20,w:0,cag:1}});
Object.assign(AGE_OF,{karum:3,tunchane:3,tabletev:3,ziggurat:3,arabaev:3});CAT.kur.push('karum','tunchane');CAT.koy.push('tabletev','ziggurat','arabaev');Object.assign(KMAP,{karum:'ticaret',tunchane:'uret',tabletev:'egitim',ziggurat:'kultur',arabaev:'savunma'});
Object.assign(RCP,{tunck:['tunchane',tr('Tunç külçe'),{bakirk:2,kalay:1,wood:1},{kulce:3},3,'tunc'],tuncal:['tunchane',tr('Tunç alet'),{kulce:1,wood:1},{alet:2},3,'tunc'],tuncsil:['tunchane',tr('Tunç silah ve zırh'),{kulce:2,deri:1},{silah:1},3,'ordu3']});
ROLES.tunchane=[tr('Tunç ustası'),tr('tunç döküyor'),'#8a6a2a'];
const GUNLUK={astmad:['iridyum',3],helyom:['helyum',5],lityumh:['lityum',3],petrolk:['petrol',3],kilcukur:['kil',3],tuzla:['tuz',2]}; // işçiyle her gün çıkan ham mal
Object.assign(AGE_OF,{yontma:1,tabaklama:1,resimli:1});CAT.kur.push('yontma','tabaklama');CAT.koy.push('resimli');Object.assign(KMAP,{yontma:'uret',tabaklama:'uret',resimli:'kultur'});
Object.assign(RCP,{tasarac:['yontma',tr('Taş yontma'),{tas:2,wood:1},{tasarac:2},1,'tasalet'],kemikarac:['yontma',tr('Kemik alet'),{kemik:2},{tasarac:1},1,'kemikisi'],post:['tabaklama',tr('Post giysi dikme'),{deri:2},{post:1},1,'deriisi']});
ROLES.yontma=[tr('Taş ustası'),tr('taş yontuyor'),'#8a6a4a'];ROLES.tabaklama=[tr('Deri ustası'),tr('deri kazıyor'),'#7a4f30'];
// bağ (davranışı js/bag.js)
Object.assign(B,{bag:{n:tr('Bağ'),d:tr('İşçiyle yazın günde 4, güzün 7 üzüm; güzün bağ bozumu şenliği'),o:30,a:14,w:1,cag:1}});Object.assign(AGE_OF,{bag:3});CAT.kur.splice(CAT.kur.indexOf('meyve')+1,0,'bag');KMAP.bag='tarim';
const BDON={bag:4,evrenm:25,yapgez:25,hafizaA:25,karadel:25,kozbah:25,kozbar:25,dysonk:24,yildizoc:24,galmec:24,yasamt:24,solucan:24,galkut:24,antim:23,yildizt:23,uzakk:23,yelkenu:23,nesilb:23,yildizh:23,astmad:22,gemit:22,kolonim:22,kuantumh:22,terraf:22,aysehr:21,helyom:21,yorfab:21,gunesuy:21,uzotel:21,goktas:21,arkoloji:20,moduly:20,yasamk:20,vakumt:20,iklimk:20,atiksiz:20,genlab:19,dikeyt:19,nanof:19,organb:19,fuzyonA:19,kubbeS:19,robofab:18,ototar:18,ikizm:18,akuD:18,havaT:18,bakimR:18,yzmerkez:17,ilcipf:17,eotof:17,robodepo:17,mrnal:17,kuantl:17,lityumh:16,pilf:16,esarj:16,kulucka:16,drontar:16,akilsb:16,cepf:15,verimk:15,bazist:15,eticd:15,netkafe:15,stadyum:15,firlat:14,cipf:14,tvk:14,supermk:14,metro:14,kontey:14,elektronf:13,plastikf:13,bilgim:13,radarT:13,reaktor:13,jetus:13,ucakf:12,tankf:12,radyoev:12,sinemae:12,barajH:12,modhast:12,hsav:13,sera:14,gunes:16,ruzgar:16,celikh:11,santral:11,petrolk:11,otofab:11,telefons:11,seyirk:11,komurkuyu:10,buharev:10,dokumaf:10,dokumh:10,garB:10,gazhane:10,camevi:9,matbaae:9,tersane:9,rasat:9,yildizk:9,havbahce:9,loncae:8,saatkule:8,sato:8,darus:8,kagithane:8,tophane:8,motte:7,zirhci:7,yeldeg:7,han:7,bilge:7,hamam:7,demirhane:6,darphane:6,sukemeri:6,tiyatro:6,tapinak:6,kutup:6,eritme:4,bakirci:4,tuzla:4,muhurev:4,sunak:4,karum:5,tunchane:5,tabletev:5,ziggurat:5,arabaev:5,tabaklama:2,resimli:2},BSON={dysonk:25,yildizoc:25,galmec:25,yasamt:25,solucan:25,galkut:25,antim:25,yildizt:25,uzakk:25,yelkenu:25,nesilb:25,yildizh:25,astmad:25,gemit:25,kolonim:25,kuantumh:24,terraf:25,aysehr:24,helyom:24,yorfab:24,gunesuy:24,uzotel:24,goktas:25,arkoloji:25,moduly:23,yasamk:24,vakumt:23,iklimk:23,atiksiz:23,genlab:22,dikeyt:22,nanof:23,organb:22,fuzyonA:21,kubbeS:23,robofab:22,ototar:20,ikizm:22,akuD:21,havaT:21,bakimR:22,yzmerkez:21,ilcipf:20,eotof:20,robodepo:20,mrnal:20,kuantl:21,lityumh:20,pilf:20,esarj:20,kulucka:18,drontar:18,akilsb:20,cepf:17,verimk:18,bazist:18,eticd:18,netkafe:16,stadyum:21,firlat:18,cipf:18,tvk:17,supermk:17,metro:20,kontey:19,elektronf:18,plastikf:18,bilgim:14,radarT:16,reaktor:17,jetus:16,ucakf:14,tankf:15,radyoev:15,sinemae:17,barajH:20,modhast:16,celikh:15,santral:14,petrolk:17,otofab:15,telefons:14,seyirk:20,komurkuyu:13,buharev:12,dokumaf:13,dokumh:12,garB:13,gazhane:12,camevi:12,matbaae:12,tersane:11,rasat:12,yildizk:11,havbahce:14,loncae:10,saatkule:12,sato:10,darus:11,kagithane:10,tophane:11,motte:8,zirhci:9,yeldeg:10,han:9,bilge:8,hamam:11,demirhane:9,darphane:9,sukemeri:9,tiyatro:8,tapinak:7,kutup:8,karum:8,tunchane:8,tabletev:7,ziggurat:6,arabaev:6,eritme:9,bakirci:9,tuzla:11,muhurev:8,sunak:6,kilcukur:11,comlek:9,ogutme:6,dikilitas:6,ates:4,toplama:5,avkamp:6,yontma:4,tabaklama:5,resimli:4,saban:11,kagni:10,katir:10,atarabasi:12,fayton:12,yol_patika:6,yol_toprak:9}; // bu çağdan sonra tarihî arşive geçer
const BRS={bag:'bag0',comlek:'firin0',ogutme:'ogut',dikilitas:'megalit',eritme:'eritme0',bakirci:'dokum0',tuzla:'tuz0',muhurev:'muhur0',sunak:'tapinak0',karum:'karum',tunchane:'tunc',tabletev:'katip0',ziggurat:'ziggurat',arabaev:'arabas',demirhane:'demirx',darphane:'para',sukemeri:'kemer',tiyatro:'tiyatro0',tapinak:'mimari4',kutup:'kutuphane',motte:'kale5',zirhci:'zincirzirh',yeldeg:'degirmen5',han:'kervansaray',bilge:'bilgeev',hamam:'hamam0',loncae:'lonca',saatkule:'saat',sato:'savunma5',darus:'darussifa',kagithane:'kagit',tophane:'elktop',camevi:'cam6',matbaae:'matbaa',tersane:'gemi6',rasat:'rasat0',yildizk:'yildizkale',havbahce:'lale0',komurkuyu:'komur7',buharev:'buhar',dokumaf:'fabrika',dokumh:'mekanik',garB:'demiryolu',gazhane:'gaz0',celikh:'celik7',santral:'elektrik',petrolk:'petrol',otofab:'seri',telefons:'telgraf',seyirk:'gokdelen',ucakf:'havacilik',tankf:'zirh',radyoev:'radyo',sinemae:'seslisin',barajH:'baraj0',modhast:'insulin',elektronf:'elektronik',plastikf:'sentetik',bilgim:'bilgisayar',radarT:'hsavunma',reaktor:'nukleer',jetus:'jet',firlat:'uydu',cipf:'mikrocip',tvk:'televizyon',supermk:'soguk',metro:'hizlitren',kontey:'lojistik8',cepf:'ceptel',verimk:'internet',bazist:'ceptel',eticd:'eticaret',netkafe:'internet',stadyum:'muhendis',lityumh:'earacT',pilf:'earacT',esarj:'earacT',kulucka:'bulut',drontar:'dronT',akilsb:'akilseh',yzmerkez:'uretkenyz',ilcipf:'ilericip',eotof:'batarya',robodepo:'otofabrika',mrnal:'biyotek',kuantl:'kuantum0',robofab:'robotisci',ototar:'ototarim',ikizm:'dijitalikiz',akuD:'akilli',havaT:'havataksiT',bakimR:'ilerirobot',genlab:'genetik',dikeyt:'dikeytarim',nanof:'nano',organb:'organ',fuzyonA:'plazma',kubbeS:'sukur',arkoloji:'megakule',moduly:'onaranyapi',yasamk:'ekosistem',vakumt:'vakumtren',iklimk:'iklimdz',atiksiz:'dongu',aysehr:'aysehri',helyom:'helyumm',yorfab:'yorungefab',gunesuy:'gunesuyT',uzotel:'uzotelT',goktas:'goktasT',astmad:'uzaymaden',gemit:'gezegen',kolonim:'koloni',kuantumh:'kuantum',terraf:'terraT',antim:'antimT',yildizt:'seyir',uzakk:'derinag',yelkenu:'isikyel',nesilb:'kusakg',yildizh:'otegez',dysonk:'yildizag',yildizoc:'yapyildiz',galmec:'galticaret',yasamt:'yasamtoh',solucan:'solucanT',galkut:'galdil',evrenm:'kozmik',yapgez:'yapaygez',hafizaA:'hafizaT',karadel:'karadelT',kozbah:'kozbahT',kozbar:'kozbaris'},TESIS=['yapgez','yildizoc','yasamt','yildizt','antim','gemit','yorfab','moduly','organb','nanof','robofab','ilcipf','eotof','pilf','cepf','cipf','elektronf','plastikf','ucakf','tankf','celikh','otofab','dokumaf','dokumh','camevi','loncae','tophane','zirhci','demirhane','tunchane','yontma','tabaklama','comlek','eritme','bakirci'];
ROLES.bag=[tr('Bağcı'),tr('asmaları buduyor'),'#6a4a7a'];
const YK={evrenm:[tr('Işık, kristal'),tr('Küreler içinde küreler, ortasında doğan evren'),tr('60 bilgi'),tr('Yok')],yapgez:[tr('Yıldız çekirdeği'),tr('Yarısı kurulmuş gezegen, çevresinde çalışan ışık kolları'),tr('Yapay gezegen'),tr('1 dünya kurucu')],hafizaA:[tr('Her çağın kendi malzemesi'),tr('Taştan kristale yirmi beş dikili taş, ortasında ilk ateş'),tr('Çok büyük mutluluk, 15 bilgi'),tr('Yok')],karadel:[tr('Bilinmeyen madde (kurgu)'),tr('Kara küre, parlayan halka diski, iki ışık fışkırması'),tr('220 altın, üretim +%8'),tr('Yok')],kozbah:[tr('Canlı cam'),tr('Havada asılı bahçe adaları ve ışık yapraklı ulu ağaç'),tr('130 erzak, mutluluk'),tr('Yok')],kozbar:[tr('Beyaz taş, ışık'),tr('El ele duran on iki figür, üstünde barış halkası'),tr('100 altın, mutluluk, satış +%6'),tr('Yok')],dysonk:[tr('Nano ayna, iridyum'),tr('Parlayan yıldızın çevresinde altıgen ayna sürüsü'),tr('140 altın, üretim +%6'),tr('Yok')],yildizoc:[tr('Antimadde, üstün iletken'),tr('Sekiz kollu tutucu içinde doğan yıldız'),tr('Yıldız çekirdeği'),'1 usta'],galmec:[tr('Işık camı, altın'),tr('Açık amfi, her dünyanın sancağı, uçan kürsüler'),tr('Mutluluk, iki katına toplu satış'),tr('Yok')],yasamt:[tr('Canlı cam'),tr('Dev çiçek içinde yeşeren küre, tohum kapsülleri'),tr('Yaşam tohumu'),tr('1 bahçıvan')],solucan:[tr('Bilinmeyen madde (kurgu)'),tr('Üç eğik halka ve dönen ışık girdabı'),tr('Satış +%7, 70 altın'),tr('Yok')],galkut:[tr('Işık kristali, taş'),tr('Yüzen kitap levhaları, ortasında ilk mağara resmi'),tr('40 bilgi, mutluluk'),tr('Yok')],antim:[tr('Üstün iletken, iridyum'),tr('Mıknatıs tuzaklarda parlayan damlalar, hızlandırıcı halka'),tr('Antimadde'),tr('1 fizikçi')],yildizt:[tr('İridyum, nanomalzeme'),tr('Yörünge halkalı kızak, dev yıldız gemisi'),tr('Yıldız gemisi'),'1 usta'],uzakk:[tr('Kristal cam'),tr('Yıldız küreleri arasında ışık yolları'),tr('95 altın, mutluluk, uzak haberler'),tr('Yok')],yelkenu:[tr('Işık yansıtan nano zar'),tr('Dev gümüş yelken, lazer dizisi'),tr('30 bilgi'),tr('Yok')],nesilb:[tr('Nanomalzeme, cam'),tr('Dönen silindirde iç içe bahçe ve evler'),tr('10 kişilik yer, 80 erzak, mutluluk'),tr('Yok')],yildizh:[tr('Cam, taş'),tr('Sarmal gökada modeli, açık amfi'),tr('Satış +%6, 12 bilgi'),tr('Yok')],astmad:[tr('Çelik, nanomalzeme'),tr('Kıskaçlı kuleler arasında asılı göktaşı, kırıcı lazerler'),tr('Günde 3 iridyum'),'1 madenci'],gemit:[tr('İridyum, nanomalzeme'),tr('Açık kızakta yarım gövdeli gemi, dev vinçler'),tr('Gemi modülü'),tr('1 mühendis')],kolonim:[tr('Yerel toprak, cam'),tr('Mars küresi, kızıl kubbeler, iletişim kulesi'),tr('10 kişilik yer, 80 altın, mutluluk'),tr('Yok')],kuantumh:[tr('Üstün iletken, cam'),tr('Birbirine bağlı ışık küreleri, soğutma halkaları'),tr('24 bilgi'),tr('Yok')],terraf:[tr('Saydam nanopanel'),tr('Yarısı kızıl, yarısı yeşil toprak; hava üreten kuleler'),tr('75 erzak, mutluluk'),tr('Yok')],aysehr:[tr('Nanomalzeme, altın kaplama'),tr('Dev Ay küresi, yörünge halkası, kubbeli denetim salonu'),tr('14 bilgi, mutluluk, mekik seferi'),tr('Yok')],helyom:[tr('Nanomalzeme'),tr('Ay toprağı deneme alanı, altı tekerlekli kazıcı, soğuk depolar'),tr('Günde 5 helyum-3'),'1 teknisyen'],yorfab:[tr('Karbon lif, cam'),tr('Halat kulesi, tırmanan kabin, büyüyen kristaller'),tr('Yörünge kristali'),'1 teknisyen'],gunesuy:[tr('Bakır ağ, nanomalzeme'),tr('Dev alıcı çanak ve ışın demeti'),tr('75 altın, üretim +%6'),tr('Yok')],uzotel:[tr('Nanomalzeme, cam'),tr('Kanatlı mekik, halka biçimli otel modeli, bekleme salonu'),tr('50 altın, bol mutluluk'),tr('Yok')],goktas:[tr('Çelik, nanomalzeme'),tr('Açılır kubbeli teleskop, saptırıcı araçlar'),tr('Savunma gücü +%8, 8 bilgi'),tr('Yok')],arkoloji:[tr('Nanomalzeme, akıllı cam'),tr('Üst üste mahalleler, asma parklar, iniş katları'),tr('20 kişilik yer, 50 altın, mutluluk'),tr('Yok')],moduly:[tr('Nanomalzeme, dökme demir'),tr('Dev vinç, renkli modüller, kendini kapatan duvar deneyi'),tr('Yapı modülü'),'1 usta'],yasamk:[tr('Saydam nanopanel'),tr('Petek kubbeler altında orman, göl ve bahçe'),tr('45 erzak, mutluluk'),tr('Yok')],vakumt:[tr('Nanomalzeme, üstün iletken'),tr('Saydam tüpler, sivri burunlu kapsül tren'),tr('45 altın, satış +%6'),tr('Yok')],iklimk:[tr('Karbon lif'),tr('Havayı süzen dev halkalar ve bulut tohumlama kollar'),tr('Kötü havada 50 erzak'),tr('Yok')],atiksiz:[tr('Çelik, cam'),tr('Ayırma bantları, robot kollar, dönüşüm halkası'),tr('2 elektronik, 2 plastik, 1 çelik, 1 cam'),tr('Yok')],genlab:[tr('Beyaz biyobeton, cam'),tr('Yaprak biçimli kanatlar, ortasında ışıklı gen sarmalı'),tr('İyileşme +%8, mutluluk'),tr('Yok')],dikeyt:[tr('Cam, alüminyum'),tr('Saydam kulede kat kat ekili tepsiler, mor büyütme ışığı'),tr('60 erzak'),tr('Yok')],nanof:[tr('Çelik, cam'),tr('Petek kafes modeli, buhar kazanları, temiz salon'),tr('Nanomalzeme'),'1 bilimci'],organb:[tr('Cam, çelik'),tr('Işıklı kaplarda büyüyen organlar, baskı kolu'),tr('Yapay organ, iyileşme +%5'),tr('1 mühendis')],fuzyonA:[tr('Üstün iletken, çelik'),tr('Dev mıknatıs halkaları arasında parlayan plazma'),tr('45 altın, 10 bilgi, üretim +%6'),tr('Yok')],kubbeS:[tr('Karbon lif, bakır'),tr('Altı yayıcı direk ve ışık kafesi'),tr('Savunma gücü +%8'),tr('Yok')],robofab:[tr('Çelik, cam'),tr('Şeffaf üretim hattı, asılı robotlar, kapıda deneme sahası'),tr('İşçi robot'),tr('1 eğitmen')],ototar:[tr('Karbon lif, alüminyum'),tr('Yuvarlak sulama kolu, sürücüsüz traktör, hasat dronu'),tr('45 erzak'),tr('Yok')],ikizm:[tr('Cam, ışık paneli'),tr('Işıklı masa üstünde şehrin sayısal kopyası'),tr('18 bilgi, mutluluk'),tr('Yok')],akuD:[tr('Çelik, lityum pil'),tr('Sıra sıra batarya dolapları, güneş çatısı'),tr('38 altın, üretim +%5'),tr('Yok')],havaT:[tr('Hafif beton, cam'),tr('Yükseltilmiş iniş halkaları, altı pervaneli hava taksileri'),tr('Mutluluk, satış +%4'),tr('Yok')],bakimR:[tr('Çelik, cam'),tr('Robot kollar, alet duvarı, şarj yuvaları'),tr('Yapıların bakımı'),tr('Yok')],yzmerkez:[tr('Cam, alüminyum'),tr('Işık çizgili dalgalı kabuk, ortasında dev sinir ağı heykeli'),tr('16 bilgi, akıllı destek'),tr('Yok')],ilcipf:[tr('Çelik, temiz oda paneli'),tr('Mor ışıklı basım salonu, robot kol, dev işlemci'),tr('Yapay zekâ çipi'),tr('1 mühendis')],eotof:[tr('Çelik, güneş paneli'),tr('Robot kollu üretim hattı, önünde yeni otomobiller'),tr('Elektrikli otomobil'),tr('1 operatör')],robodepo:[tr('Çelik'),tr('Yüksek raflar, taşıyıcı robotlar, dron kapısı'),tr('32 altın, satış +%5'),tr('Yok')],mrnal:[tr('Cam, çelik'),tr('Yuvarlak laboratuvar, dev DNA sarmalı, aşı tüpleri'),tr('İyileşme +%8, 5 bilgi'),tr('Yok')],kuantl:[tr('Cam küp, altın kaplama bakır'),tr('Cam küpte altın avize biçimli soğutucu'),tr('9 bilgi'),tr('Yok')],lityumh:[tr('Kil astar, çelik boru'),tr('Renk renk buharlaştırma havuzları, tuz yığınları, pompa'),tr('Günde 3 lityum'),'1 teknisyen'],pilf:[tr('Beyaz panel, cam'),tr('Güneş panelli uzun salon, önünde dev pil göstergesi'),tr('Lityum pil'),'1 teknisyen'],esarj:[tr('Çelik, güneş paneli'),tr('Güneş çatısı altında şarj direkleri ve elektrikli araçlar'),tr('Mutluluk, 16 altın'),tr('Yok')],kulucka:[tr('Çelik kutu, cam'),tr('Üst üste renkli kutu ofisler, çatı bahçesi, dev ampul'),tr('8 bilgi, girişim olayı'),tr('Yok')],drontar:[tr('Cam, alüminyum'),tr('Şerit tarlalar, iniş pistleri ve uçan dronlar'),tr('24 erzak'),tr('Yok')],akilsb:[tr('Cam, çelik'),tr('Işık ağıyla kaplı küre, dev ekranlar, güneş ağaçları'),tr('Mutluluk, üretim +%4'),tr('Yok')],cepf:[tr('Çelik, cam'),tr('Dalgalı çatılı montaj salonu, önünde dev tuşlu telefon'),tr('Cep telefonu'),'1 teknisyen'],verimk:[tr('Çelik panel'),tr('Işıklı sunucu dolapları, soğutma fanları, yedek üreteçler'),tr('12 bilgi'),tr('Yok')],bazist:[tr('Çelik'),tr('Kafes direk, sektör antenleri, mikrodalga çanaklar'),tr('Mutluluk, satış +%3'),tr('Yok')],eticd:[tr('Çelik panel'),tr('Yükleme kapıları, taşıma bandı, koli yığınları, kurye araçları'),tr('18 altın, satış +%5, toplu sipariş'),tr('Yok')],netkafe:[tr('Tuğla, cam'),tr('Vitrininde sıra sıra ekranlar, ışıklı @ tabelası'),tr('3 bilgi, mutluluk'),tr('Yok')],stadyum:[tr('Beton, çelik'),tr('Çim saha, renkli tribünler, halka çatı, dört ışık direği'),tr('Mutluluk, 14 altın'),tr('Yok')],firlat:[tr('Beton, çelik'),tr('Fırlatma kulesi, üç kademeli roket, denetim binası'),tr('3 bilgi, uydu seferleri'),tr('Yok')],cipf:[tr('Beyaz panel, cam'),tr('Tozsuz üretim salonu, havalandırma kuleleri, dev devre pulu'),tr('Mikroçip'),'1 teknisyen'],tvk:[tr('Beton'),tr('İnce gövde, dönel seyir katı, kırmızı beyaz anten'),tr('4 bilgi, mutluluk'),tr('Yok')],supermk:[tr('Çelik, cam'),tr('Geniş vitrin, ışıklı tabela, alışveriş arabaları, otopark'),tr('Günde 24 altın'),tr('Yok')],metro:[tr('Beton, cam'),tr('Cam girişli merdivenler ve yarı açık hatta tren'),tr('Mutluluk, satış +%3'),tr('Yok')],kontey:[tr('Çelik'),tr('Rıhtım vinci, renkli konteyner yığınları, tır'),tr('20 altın, satış +%5'),tr('Yok')],elektronf:[tr('Tuğla, cam'),tr('Aydınlık montaj salonu, lamba ve makaralar, çatıda anten'),tr('Elektronik'),'1 teknisyen'],plastikf:[tr('Çelik, sac'),tr('Buharlı kazanlar, silolar, renkli granül yığınları'),tr('Plastik, giysi'),tr('1 kalıp işçisi')],bilgim:[tr('Beton, cam'),tr('Vitrinde lamba dolapları ve makaralı kayıt birimleri'),tr('10 bilgi'),tr('Yok')],radarT:[tr('Beton, çelik'),tr('Dönen anten, çanaklar, toprağa yarı gömülü kumanda odası'),tr('Ordu gücü +%6'),tr('Yok')],reaktor:[tr('Kalın beton'),tr('Küresel koruma kabı, baca, soğutma havuzu'),tr('Üretim +%7, 3 bilgi'),tr('Yok')],jetus:[tr('Çelik, beton'),tr('Rüzgâr tüneli, hangar, pistte jet'),tr('Ordu gücü +%4, 5 bilgi'),tr('Yok')],ucakf:[tr('Çelik iskelet, sac'),tr('Kemerli hangar, kanat tezgâhı, pistte çift kanatlı uçak'),tr('Uçak'),tr('1 uçak ustası')],tankf:[tr('Beton, çelik'),tr('Vinçli montaj salonu, zırh levhaları, paletli araç'),tr('Silah, ordu gücü +%6'),tr('1 zırh işçisi')],radyoev:[tr('Beton, cam'),tr('Yuvarlak köşeli stüdyo ve iki kafes verici direği'),tr('5 bilgi, mutluluk'),tr('Yok')],sinemae:[tr('Beton, neon'),tr('Basamaklı cephe, ışıklı tabela, afişler'),tr('Mutluluk'),tr('Yok')],barajH:[tr('Beton'),tr('Kavisli gövde, dolusavak, türbin binası'),tr('Üretim +%6, 80 kişilik su'),tr('Yok')],modhast:[tr('Beton, cam'),tr('Beyaz yatay cephe, güneşlik balkonlar, ambulans'),tr('Sağlık +%7'),tr('Yok')],celikh:[tr('Çelik iskelet, tuğla'),tr('Eğilen yumurta biçimli pota, vinç, kütük ve raylar'),tr('Çelik ve çelik alet'),tr('1 çelik işçisi')],santral:[tr('Tuğla, çelik'),tr('Kazan dairesi, iki baca, trafo alanı, direkler'),tr('Üretim +%6, mutluluk (günde 2 kömür)'),tr('Yok')],petrolk:[tr('Ahşap ve çelik kule'),tr('Sondaj kuleleri, at başı pompa, damıtma kulesi, tanklar'),tr('Günde 3 petrol'),tr('1 petrol işçisi')],otofab:[tr('Tuğla, cam çatı'),tr('Yürüyen bant ve sırayla tamamlanan otomobiller'),tr('Makine parçası, otomobil'),tr('1 montaj işçisi')],telefons:[tr('Taş, tuğla'),tr('Çatıda izolatör kulesi, tel direkleri, telefon kulübesi'),tr('6 bilgi, satış +%4'),tr('Yok')],seyirk:[tr('Perçinli çelik'),tr('Kafes ayaklar, iki seyir katı, tepe feneri'),tr('Mutluluk'),tr('Yok')],komurkuyu:[tr('Ahşap ve demir kule, tuğla'),tr('Kuyu kulesi, çarklar, buharlı pompa evi, vagonetler'),tr('Günde 7 kömür'),'1 madenci'],buharev:[tr('Tuğla, dökme demir'),tr('Büyük volan, kiriş kollu makine, yüksek baca'),tr('Üretim +%7 (günde 1 kömür)'),tr('Yok')],dokumaf:[tr('Tuğla, demir sütun'),tr('Dört katlı sıra pencereli yapı, baca, pamuk balyaları'),tr('Kumaş ve giysi'),tr('1 dokuma işçisi')],dokumh:[tr('Tuğla, sac çatı'),tr('Döküm fırını, kepçe, kum kalıplar'),tr('Dökme demir parça, alet'),tr('1 dökümcü')],garB:[tr('Tuğla, demir ve cam'),tr('Kemerli peron çatısı, saat, buharlı tren'),tr('Günde 14 altın'),tr('Yok')],gazhane:[tr('Demir, tuğla'),tr('Çerçeveli gaz tankları, damıtma fırını, gaz lambaları'),tr('Mutluluk'),tr('Yok')],camevi:[tr('Tuğla ocak, taş temel'),tr('Kubbeli eritme fırını, üfleme çubukları, vitrin'),tr('Cam, ayna ve mercek'),tr('1 cam ustası')],matbaae:[tr('Taş, ahşap'),tr('Vidalı baskı tezgâhları, harf kasaları, kuruyan sayfalar'),tr('Günde 5 bilgi'),tr('Yok')],tersane:[tr('Ahşap kızak, vinç'),tr('Kızakta üç direkli karavel, kereste yığınları'),tr('Günde 8 altın, keşif seferleri'),tr('Yok')],rasat:[tr('Kesme taş'),tr('Kubbeli kule, teleskop, duvar kadranı'),tr('Günde 5 bilgi'),tr('Yok')],yildizk:[tr('Toprak dolgu, tuğla kaplama'),tr('Beş köşeli sur, top yuvaları, hendek'),tr('Ordu gücü +%6'),tr('Yok')],havbahce:[tr('Mermer, çiçek tarhı'),tr('Uzun havuz, köşk, lale sıraları'),tr('Mutluluk'),tr('Yok')],loncae:[tr('Taş, ahşap çatkı'),tr('Kemerli dükkânlar, asma tabelalar, üst kat atölye'),tr('Mobilya ve giysi'),tr('1 lonca ustası')],saatkule:[tr('Kesme taş'),tr('Dört yüzlü saat, çan katı, sivri külah'),tr('Üretim +%4, mutluluk'),tr('Yok')],sato:[tr('Kesme taş'),tr('İç kale, dört yuvarlak kule, asma köprülü kapı'),tr('Ordu gücü +%6'),tr('Yok')],darus:[tr('Kesme taş'),tr('Taş oymalı taçkapı, havuzlu avlu, kubbeli koğuşlar'),tr('Sağlık +%5, mutluluk'),tr('Yok')],kagithane:[tr('Ahşap, taş'),tr('Su çarkı, hamur teknesi, kurutma ipleri'),tr('Günde 4 bilgi'),tr('Yok')],tophane:[tr('Taş, tuğla'),tr('Kubbeli döküm ocağı, kalıp çukuru, kızaklı toplar'),tr('Silah'),tr('1 top dökümcüsü')],motte:[tr('Toprak, ahşap'),tr('Yığma tepe, ahşap kule, kazık çitli avlu'),tr('Ordu gücü +%5'),tr('Yok')],zirhci:[tr('Taş, kalas'),tr('Örs, halka tezgâhı, zırh askıları'),tr('Silah ve zırh, alet'),tr('1 zırhçı')],yeldeg:[tr('Ahşap'),tr('Ayak üstünde dönen gövde, dört kanat'),tr('Günde 8 erzak'),tr('Yok')],han:[tr('Kesme taş'),tr('Sivri kemerli kapı, kubbeli odalar, ahırlı avlu'),tr('Günde 10 altın'),tr('Yok')],bilge:[tr('Tuğla, çini'),tr('Kubbeli salon, eyvan, gökküresi'),tr('Günde 3 bilgi'),tr('Yok')],hamam:[tr('Taş, kurşun kaplı kubbe'),tr('Işık gözlü kubbeler ve külhan bacası'),tr('Mutluluk, sağlık +%2'),tr('Yok')],demirhane:[tr('Taş, kil ocak'),tr('Bacalı kil ocak, örs, su teknesi, demir çubuklar'),tr('Demir külçe, alet, silah'),'1 demirci'],darphane:[tr('Kesme taş, kiremit'),tr('Damga örsü, terazi, sikke sandıkları'),tr('Günde 8 altın'),tr('Yok')],sukemeri:[tr('Kesme taş'),tr('İki katlı kemerler ve üstte su kanalı'),tr('40 kişilik su, sağlık +%3'),tr('Yok')],tiyatro:[tr('Kireçtaşı'),tr('Yarım daire basamaklar, sütunlu sahne'),tr('Mutluluk'),tr('Yok')],tapinak:[tr('Mermer'),tr('Basamaklı temel, çepeçevre sütunlar, üçgen alınlık'),tr('Mutluluk'),tr('Yok')],kutup:[tr('Mermer, tuğla'),tr('İki katlı sütunlu cephe, rulo nişleri'),tr('3 bilgi'),tr('Yok')],karum:[tr('Kerpiç, taş temel'),tr('Avlu çevresinde depolar, terazi ve kervan yükleri'),tr('4 altına 3 kalay (30 kalaya kadar)'),tr('Yok')],tunchane:[tr('Kerpiç, taş'),tr('Pota ocağı, körük, kılıç ve balta kalıpları'),tr('Tunç külçe, alet, silah'),tr('1 tunç ustası')],tabletev:[tr('Kerpiç'),tr('Tablet rafları ve kerpiç sıralar'),tr('2 bilgi (1 kil ile)'),tr('Yok')],ziggurat:[tr('Kerpiç dolgu, pişmiş tuğla kaplama'),tr('Üç teras, üçlü merdiven, tepede mavi tapınak odası'),tr('Mutluluk'),tr('Yok')],arabaev:[tr('Kerpiç, ahşap direk'),tr('Araba sundurması ve at bölmeleri'),tr('Ordu gücü +%4'),tr('Yok')],eritme:[tr('Taş, kil sıva'),tr('Kil bacalı çukur ocaklar, deri körükler'),tr('Günde yaklaşık 2 parti külçe'),tr('1 dökümcü')],bakirci:[tr('Ahşap direk, saz çatı'),tr('Taş örs, taş kalıplar, tezgâh'),tr('Alet ve takı'),tr('1 bakırcı')],tuzla:[tr('Kil kaplar, ahşap oluk'),tr('Buharlaştırma tavaları ve kaynatma ocağı'),tr('Günde 2 tuz'),'1 tuzcu'],muhurev:[tr('Boyalı kerpiç'),tr('Nişli cephe, sıra sıra mühürlü küpler'),tr('Günde 3 altın'),tr('Yok')],sunak:[tr('Kerpiç ve kireç sıva'),tr('Basamaklı teras üstünde nişli tören odası'),tr('Mutluluk'),tr('Yok')],kilcukur:[tr('Ahşap kürek, sepet'),tr('Basamaklı çukur ve ıslak kil yığınları'),tr('Günde 3 kil'),'1 kilci'],comlek:[tr('Kerpiç ve kil sıva'),tr('Ateş odası, üstünde delikli pişirme odası'),tr('Günde yaklaşık 2 parti'),tr('1 çömlekçi')],ogutme:[tr('Bazalt taş'),tr('Eyer biçimli öğütme taşları ve tahıl küpleri'),tr('4 erzak'),tr('Yok')],dikilitas:[tr('Kireçtaşı'),tr('Taş halka ve hayvan kabartmalı T biçimli sütunlar'),tr('Mutluluk ve bilgi'),tr('Yok')],yontma:[tr('Taş, odun'),tr('Yassı oturma taşları ve örs taşı'),tr('Günde yaklaşık 2 parti alet'),tr('1 taş ustası')],tabaklama:[tr('Ahşap çerçeve, deri ip'),tr('Germe çerçeveleri ve kazıma kütüğü'),tr('Günde yaklaşık 1 post giysi'),tr('1 deri ustası')],resimli:[tr('Doğal kaya, aşı boyası'),tr('El izleri, bizon ve at resimleri'),tr('Mutluluk ve bilgi'),tr('Yok')],ates:[tr('Taş çember, odun'),tr('Ateş çukuru ve et askısı'),tr('Erzak ve sıcaklık'),tr('Yok; her gün odun ister')],avkamp:[tr('Sırık ve hayvan postu'),tr('Post çadır ve et kurutma askısı'),tr('Et, kemik ve deri'),tr('Yok')],toplama:[tr('Dal sepetler'),tr('Yemiş çalıları ve sepetler'),tr('Yemiş ve kök'),tr('Yok')],ev:[tr('Doğal kaya, dal, post'),tr('Yatak postları ve ortada ocak'),tr('Barınma'),tr('Yok')]};
{const o=sprite,M={bag:'meyve',yontma:'avkamp',tabaklama:'avkamp',resimli:'magara',kilcukur:'tarla:2',comlek:'saz',ogutme:'saz',dikilitas:'magara',eritme:'saz',bakirci:'saz',tuzla:'tarla:2',muhurev:'saz',sunak:'magara',karum:'saz',tunchane:'saz',tabletev:'saz',ziggurat:'magara',arabaev:'saz',demirhane:'tasev',darphane:'tasev',sukemeri:'tasev',tiyatro:'tasev',tapinak:'tasev',kutup:'tasev',motte:'ahsap',zirhci:'ahsap',yeldeg:'ahsap',han:'ahsap',bilge:'ahsap',hamam:'ahsap',loncae:'ahsap',saatkule:'ahsap',sato:'ahsap',darus:'ahsap',kagithane:'ahsap',tophane:'ahsap',camevi:'ahsap',matbaae:'ahsap',tersane:'ahsap',rasat:'ahsap',yildizk:'ahsap',havbahce:'ahsap',komurkuyu:'tugla',buharev:'tugla',dokumaf:'tugla',dokumh:'tugla',garB:'tugla',gazhane:'tugla',celikh:'tugla',santral:'tugla',petrolk:'tugla',otofab:'tugla',telefons:'tugla',seyirk:'tugla',ucakf:'apartman',tankf:'apartman',radyoev:'apartman',sinemae:'apartman',barajH:'apartman',modhast:'apartman',elektronf:'apartman',plastikf:'apartman',bilgim:'apartman',radarT:'apartman',reaktor:'apartman',jetus:'apartman',firlat:'apartman',cipf:'apartman',tvk:'apartman',supermk:'apartman',metro:'apartman',kontey:'apartman',cepf:'apartman',verimk:'apartman',bazist:'apartman',eticd:'apartman',netkafe:'apartman',stadyum:'apartman',lityumh:'tarla:2',pilf:'apartman',esarj:'apartman',kulucka:'apartman',drontar:'tarla:2',akilsb:'apartman',yzmerkez:'apartman',ilcipf:'apartman',eotof:'apartman',robodepo:'apartman',mrnal:'apartman',kuantl:'apartman',robofab:'akilli',ototar:'tarla:2',ikizm:'akilli',akuD:'akilli',havaT:'akilli',bakimR:'akilli',genlab:'akilli',dikeyt:'akilli',nanof:'akilli',organb:'akilli',fuzyonA:'akilli',kubbeS:'akilli',arkoloji:'akilli',moduly:'akilli',yasamk:'akilli',vakumt:'akilli',iklimk:'akilli',atiksiz:'akilli',aysehr:'akilli',helyom:'akilli',yorfab:'akilli',gunesuy:'akilli',uzotel:'akilli',goktas:'akilli',astmad:'kubbe',gemit:'kubbe',kolonim:'kubbe',kuantumh:'kubbe',terraf:'kubbe',antim:'kubbe',yildizt:'kubbe',uzakk:'kubbe',yelkenu:'kubbe',nesilb:'kubbe',yildizh:'kubbe',dysonk:'kubbe',yildizoc:'kubbe',galmec:'kubbe',yasamt:'kubbe',solucan:'kubbe',galkut:'kubbe',evrenm:'kubbe',yapgez:'kubbe',hafizaA:'kubbe',karadel:'kubbe',kozbah:'kubbe',kozbar:'kubbe'};sprite=function(k){const p=String(k).match(/^(yontma|tabaklama|resimli|kilcukur|comlek|ogutme|dikilitas|eritme|bakirci|tuzla|muhurev|sunak|karum|tunchane|tabletev|ziggurat|arabaev|demirhane|darphane|sukemeri|tiyatro|tapinak|kutup|motte|zirhci|yeldeg|han|bilge|hamam|loncae|saatkule|sato|darus|kagithane|tophane|camevi|matbaae|tersane|rasat|yildizk|havbahce|komurkuyu|buharev|dokumaf|dokumh|garB|gazhane|celikh|santral|petrolk|otofab|telefons|seyirk|ucakf|tankf|radyoev|sinemae|barajH|modhast|elektronf|plastikf|bilgim|radarT|reaktor|jetus|firlat|cipf|tvk|supermk|metro|kontey|cepf|verimk|bazist|eticd|netkafe|stadyum|lityumh|pilf|esarj|kulucka|drontar|akilsb|yzmerkez|ilcipf|eotof|robodepo|mrnal|kuantl|robofab|ototar|ikizm|akuD|havaT|bakimR|genlab|dikeyt|nanof|organb|fuzyonA|kubbeS|arkoloji|moduly|yasamk|vakumt|iklimk|atiksiz|aysehr|helyom|yorfab|gunesuy|uzotel|goktas|astmad|gemit|kolonim|kuantumh|terraf|antim|yildizt|uzakk|yelkenu|nesilb|yildizh|dysonk|yildizoc|galmec|yasamt|solucan|galkut|evrenm|yapgez|hafizaA|karadel|kozbah|kozbar)(.*)$/);return o(p?M[p[1]]+(M[p[1]]==='avkamp'?p[2]:''):k);};}
{const o=why;why=function(k){if(cag()&&BDON[k]>donNow())return tr('🔒 {0}nde',DON[BDON[k]][0]);if(cag()&&BRS[k]&&!rsHas(BRS[k]))return ageOf(k)>level()?o(k):tr('🔬 {0} araştırması',RS[BRS[k]][0]);return o(k);};}
{const o=rsWhy;rsWhy=function(id){if(cag()&&KUN[id]&&KUN[id].d>donNow()&&!rsHas(id))return'🔒 '+DON[KUN[id].d][0];return o(id);};}
{const o=ttQWhy;ttQWhy=function(id){if(cag()&&KUN[id]&&KUN[id].d>donNow()&&!rsHas(id))return'🔒 '+DON[KUN[id].d][0];return o(id);};}
// danışman: önce çağın istediği yapının buluşu ve onun yolu; hiçbir şey kalmazsa kaynağı ancak yeten buluş
function donYol(id,n){if(!id||rsHas(id)||ttInh(id)||(n||0)>9)return'';if(!rsWhy(id))return id;for(const p of RS[id][5]){const q=donYol(p,(n||0)+1);if(q)return q;}return'';}
{const o=ttPick;ttPick=function(){if(!cag()||!S.don)return o();for(const[t,k]of DON[S.don][4])if(t==='b'&&!count(k)){const q=donYol(BRS[k]);if(q)return q;}return o()||Object.keys(RS).find(id=>rsVis(id)&&!ttInh(id)&&!rsHas(id)&&!rsWhy(id))||null;};}
// hedef satırındaki ipucu
const donIp=(t,k)=>{if(t==='b'){const w=why(k);return w||tr('Kur menüsünde en önde');}const r=Object.values(RCP).filter(q=>q[3][k]&&recOKr(q)),b=[...new Set(r.map(q=>q[0]))].sort((a,c)=>count(c)-count(a)||TESIS.includes(c)-TESIS.includes(a))[0];return b?B[b].n+(count(b)?tr(' üretiyor'):tr(' üretir: kur')):'';},recOKr=q=>{const id=Object.keys(RCP).find(x=>RCP[x]===q);return recOK(id);};
// tesis buluştan önce kurulduysa sıra boş kalmasın: ilk uygun tarif kendiliğinden seçilir
{const o=recQ_=>{S.rec??={};S.b.forEach((k,i)=>{const q=S.rec[bk(i)];if(q&&!q.length&&recList(k).some(recOK))delete S.rec[bk(i)];});},n=ttDay;ttDay=function(m){o();return n(m);};}
{const o=upHtml;upHtml=function(i){const k=S.b[i];return o(i)+(TESIS.includes(k)?recHtml(i).replace('🔥 İşleme tesisi','🪨 '+B[k].n):'')+(cag()?tr('<button class="choice" data-kart="b:{0}">ⓘ <b>Yapı künyesi</b></button>',k):'');};}
// ---------- çağ hedefleri ve geçiş ----------
const donTech=d=>Object.keys(RS).filter(id=>rsVis(id)&&KUN[id].d===d&&!ttInh(id)),donZ=d=>Object.keys(ZNC).flatMap(k=>ZNC[k][4].map((s,i)=>[k,s,i]).filter(x=>x[1].d===d&&(x[2]||x[1].t)));
const donSpan=a=>{let n=0;for(let d=1;d<=DONN;d++)if(donA(d)===a)n++;return n;};
function donGoals(d){d=d||donNow();const T=donTech(d),Z=donZ(d),L=[],g=(t,c,n,h)=>L.push({t,cur:Math.min(Math.floor(c),n),need:n,ok:c>=n,ip:h}),dy=Math.max(3,Math.round(eraDays()/donSpan(donA(d))));
 g(tr('Bu çağda geçen gün'),S.day-(S.donDay??S.day),dy);if(T.length)g(tr('Bu çağın buluşları'),T.filter(rsHas).length,Math.ceil(T.length*.55));if(Z.length)g(tr('Silah ve yaşam gelişimi'),Z.filter(([k,,i])=>zS(k)>=i).length,Math.ceil(Z.length*.4));
 for(const[t,k,n]of DON[d][4])t==='b'?g(tr('Yapı: {0}',B[k].n),count(k),n,[t,k]):t==='m'?g(tr('Üretim: {0}',gName(k)),Math.max((S.mal||{})[k]||0,(S.urt||{})[k]||0)/* üretilen toplam: köy tüketse de sayılır */,n,[t,k]):g(tr('Nüfus'),S.pop,n);return L;}
const donPct=()=>{const G=donGoals();return Math.round(100*G.reduce((n,g)=>n+Math.min(1,g.cur/g.need),0)/G.length);};
const donLast=()=>donNow()>=DONN||donA(donNow()+1)>donA(donNow());
function donSet(d){S.don=d;for(const k in icons)delete icons[k];S.donDay=S.day;S.donUp=d;S.histNew=1;histAdd(tr('{0} {1} ({2}) başladı.',DON[d][1],DON[d][0],DON[d][2]),1);}
function donAdv(){if(donLast()||!donGoals().every(g=>g.ok))return;donSet(donNow()+1);addXp(40);S.happy=Math.min(100,S.happy+5);sfx('win');save();render();}
{const o=hallGoals;hallGoals=function(){const L=o();if(L.length&&cag()&&S.don){for(const g of L)if(g.t===tr('Asker')&&!g.ok&&guardCap()<g.need)g.t=tr('Asker (kışla yeri {0}: yeni kışla kur ya da yükselt)',guardCap());if(donLast()){const G=donGoals();L.push({t:DON[S.don][0]+' hedefleri',cur:G.filter(g=>g.ok).length,need:G.length,ok:G.every(g=>g.ok)});}else L.push({t:tr('Önce {0} · sıradaki çağa geç',DON[S.don+1][0]),cur:0,need:1,ok:false});}return L;};}
{const o=eraAdvance;eraAdvance=function(){const r=o();if(cag()){donSet(Math.max(donNow(),donFirst(level())));S.eraUp=0;}return r;};}
function donNorm(){if(!S||!cag()||!S.rs)return;S.mal??={};if(!S.don||donA(S.don)!==level()){S.don=donFirst(level());S.donDay=S.day;}if(S.over==='stars'&&S.don<DONN){S.over=null;S.sefN=1;}/* eski kayıt: erken fırlatılan roket oyunu bitirmişti */if(!S.znc){S.znc={};// eski kayıt: geçmiş çağların basamakları kazanılmış sayılır
  for(const k in ZNC){let n=-1;ZNC[k][4].forEach((s,i)=>{if(s.d<S.don||(!s.t&&!i))n=i;});S.znc[k]=n;}S.zv=2;}else{if(!S.zv){S.zv=1;for(const[k,p]of[['zirh',2],['kesif',3],['mutfak',3],['giyim',3],['haber',2]])if(S.znc[k]>=p)S.znc[k]++;zC='';}/* 4. çağ basamakları araya girdi */if(S.zv<2){S.zv=2;if(S.znc.saglik>=2)S.znc.saglik++;zC='';}/* 5. çağ */}S.atesOn??=1;}
{const o=devNorm;devNorm=function(){const r=o(...arguments);donNorm();return r;};}
// ---------- günlük: av kemik ve deri verir, ocak odun ister ----------
{const o=nextDay;nextDay=function(){const d0=S&&S.day,r=o(...arguments);if(S&&cag()&&S.rs&&!battle&&S.day>d0){donNorm();const m=S.mal,cp=malCap(),av=sumF('avkamp');if(av&&S.don<=6){m.kemik=Math.min(cp,(m.kemik||0)+sr(.7*av));m.deri=Math.min(cp,(m.deri||0)+sr(.6*av));}
  if(S.don>=3&&count('dikilitas'))S.rs.cur?S.rs.got+=1:S.rs.bank=(S.rs.bank||0)+1;if(S.don>=2&&count('resimli')&&!S.rs.cur)S.rs.bank=(S.rs.bank||0)+1;else if(S.don>=2&&count('resimli'))S.rs.got+=1;
  S.b.forEach((k,i)=>{if(GUNLUK[k])m[GUNLUK[k][0]]=Math.min(cp,(m[GUNLUK[k][0]]||0)+sr(GUNLUK[k][1]*mult(lvOf(i))*((S.asg||[]).some(x=>x.j==='b'+i)?1:.5)));if(TESIS.includes(k)){const q=recQ(i);/* yeni öğrenilen tarif bir kez kendiliğinden sıraya girer */S.recG??={};const gd=S.recG[bk(i)]??=q.slice();for(const r of recList(k))if(recOK(r)&&!gd.includes(r)){gd.push(r);if(S.rec[bk(i)].length<4)S.rec[bk(i)].push(r);}if(k==='yontma'&&(S.tas||0)<(S.don>=8?60:20))S.tas=(S.tas||0)+(S.don>=8?3:2);/* çevreden taş toplanır */if(k==='eritme'&&(S.bakir||0)<20)S.bakir=(S.bakir||0)+3;/* yüzeydeki yeşil bakır taşı */if(k==='demirhane'&&(S.maden||0)<(S.don>=12?45:12))S.maden=(S.maden||0)+(S.don>=12?5:3);/* bataklık demiri */const tut=Math.min(14,S.tas||0),bt=k==='eritme'&&!rsHas('tunc')?Math.min(8,S.bakir||0):0;S.bakir-=bt;S.tas=(S.tas||0)-tut;if(!(k==='yontma'&&m.tasarac>=25)&&!(k==='bakirci'&&S.don>=5&&(m.bakirk||0)<8/* tunca pay */))recRun(i);S.tas+=tut;S.bakir+=bt;}});
  {const n=count('karum');if(n){const g=Math.min(n,Math.ceil((30-(S.kalay||0))/3),Math.floor(S.gold/4));if(g>0){S.gold-=4*g;S.kalay=(S.kalay||0)+3*g;}}}
  {const n=3*(count('kutup')+count('bilge'))+4*count('kagithane')+5*(count('matbaae')+count('rasat'))+6*count('telefons')+5*(count('radyoev')+count('jetus'))+10*count('bilgim')+3*count('reaktor')+3*count('firlat')+4*count('tvk')+12*count('verimk')+3*count('netkafe')+8*count('kulucka')+16*count('yzmerkez')+5*count('mrnal')+9*count('kuantl')+18*count('ikizm')+10*count('fuzyonA')+14*count('aysehr')+8*count('goktas')+24*count('kuantumh')+30*count('yelkenu')+12*count('yildizh')+40*count('galkut')+60*count('evrenm')+15*count('hafizaA')+(['kurak','dolu','firtina'].includes(S.wx)?0:6*count('iklimk'));if(n)S.rs.cur?S.rs.got+=n:S.rs.bank=(S.rs.bank||0)+n;}
  {const ks=S.b.reduce((n,k,i)=>n+(k==='komurkuyu'?7*mult(lvOf(i))*((S.asg||[]).some(x=>x.j==='b'+i)?1:.5):0),0);if(ks)S.komur=Math.min(Math.max(160,S.komur||0),(S.komur||0)+sr(ks));S.buharOn=count('buharev')&&(S.komur||0)>=6?1:0;if(S.buharOn)S.komur--;S.elekOn=count('santral')&&(S.komur||0)>=8?1:0/* önce ocaklar: enerji ancak kömür artarsa */;if(S.elekOn){S.komur-=2;S.happy=Math.min(100,S.happy+1);}}
  if(count('firlat')&&S.day-(S.uyG??-99)>=20&&(m.elektronik||0)>=2&&(m.petrol||0)>=4){S.uyG=S.day;m.elektronik-=2;m.petrol-=4;S.gold+=180;S.rs.cur?S.rs.got+=25:S.rs.bank=(S.rs.bank||0)+25;S.news=tr('🚀 Fırlatma ekibi {0}: +180 altın, +25 bilgi. {1}',UYDU[Math.random()*UYDU.length|0],S.news);}
  if(count('galmec')&&S.day-(S.gaG??-99)>=12){const L=Object.keys(m).filter(k=>MALS[k]&&!['elektronik','antimad','yildizg','organy','iridyum','plastik'].includes(k)&&m[k]>=30).sort((a,b)=>m[b]*MALS[b][2]-m[a]*MALS[a][2]).slice(0,3);if(L.length){S.gaG=S.day;let g=0;for(const k of L){m[k]-=10;g+=Math.round(20*gPrice(k));}S.gold+=g;S.news=tr('🌌 Gökada kervanı geldi: {0} iki katına satıldı, +{1} altın. {2}',L.map(k=>'10 '+MALS[k][0]).join(', '),g,S.news);}}
  if(count('uzakk')&&S.day-(S.uzG??-99)>=12){S.uzG=S.day;const h=UZAK[Math.random()*UZAK.length|0];let t;if(Math.random()<.5){S.gold+=420;t=tr('+420 altın');}else{S.rs.cur?S.rs.got+=110:S.rs.bank=(S.rs.bank||0)+110;t='+110 bilgi';}S.news='🌠 '+h+': '+t+'. '+S.news;}
  if(count('aysehr')&&S.day-(S.ayG??-99)>=15){S.ayG=S.day;const z=Math.random()*3|0;let t;if(!z){m.helyum=Math.min(cp,(m.helyum||0)+8);t=tr('8 helyum-3 getirdi');}else if(z===1){S.gold+=260;t=tr('Ay taşı sergisi kurdu: +260 altın');}else{S.rs.cur?S.rs.got+=70:S.rs.bank=(S.rs.bank||0)+70;t=tr('deney sonuçlarını getirdi: +70 bilgi');}S.news=tr('🌙 Ay mekiği {0}. {1}',t,S.news);}
  if(count('atiksiz'))for(const[k,q]of[['elektronik',2],['plastik',2],['celik',1],['cam',1]])if((m[k]||0)<cp)m[k]=Math.min(cp,(m[k]||0)+q);
  if(count('iklimk')&&['kurak','dolu','firtina'].includes(S.wx)){S.food+=50;S.news=tr('🌦️ İklim kulesi tarlaları korudu: +50 erzak. {0}',S.news);}
  if(count('fuzyonA')&&S.day-(S.fuG??-99)>=20){S.fuG=S.day;S.fuR=(S.fuR||4)+2+Math.floor(Math.random()*4);S.rs.cur?S.rs.got+=60:S.rs.bank=(S.rs.bank||0)+60;S.news=tr('☀️ Füzyon rekoru: plazma {0} saat kesintisiz yandı, +60 bilgi. {1}',S.fuR,S.news);}
  if(count('bakimR')&&S.cond)S.cond=S.cond.map(c=>Math.min(100,c+6));
  if(count('yzmerkez')&&S.day-(S.yzG??-99)>=10){S.yzG=S.day;S.news=tr('🧠 Yapay zekâ merkezi {0}. {1}',YZO(),S.news);}
  if(count('kulucka')&&S.day-(S.giG??-99)>=15){S.giG=S.day;const a=GIRISIM[Math.random()*GIRISIM.length|0];if(Math.random()<.6){const g=100+Math.round(Math.random()*140);S.gold+=g;S.news=tr('💡 Girişim merkezinden çıkan {0} çok tutuldu: +{1} altın. {2}',a,g,S.news);}else{S.rs.cur?S.rs.got+=40:S.rs.bank=(S.rs.bank||0)+40;S.news=tr('💡 Girişim merkezindeki {0} ekibi buluşunu paylaştı: +40 bilgi. {1}',a,S.news);}}
  if(count('eticd')&&S.day-(S.etG??-99)>=12){const k=Object.keys(m).filter(k=>MALS[k]&&!['elektronik','cip','makine','plastik'].includes(k)&&m[k]>=20).sort((a,b)=>m[b]-m[a])[0];if(k){S.etG=S.day;m[k]-=6;const g=Math.round(6*1.5*gPrice(k));S.gold+=g;S.news=tr('📦 İnternetten toplu sipariş: 6 {0} kargolandı, +{1} altın. {2}',MALS[k][0],g,S.news);}}
  if(count('tersane')&&S.day-(S.keG??-99)>=15){S.keG=S.day;const g=60+Math.round(Math.random()*60);S.gold+=g;S.rs.cur?S.rs.got+=10:S.rs.bank=(S.rs.bank||0)+10;S.news=tr('⛵ Keşif gemisi {0}: +{1} altın, +10 bilgi. {2}',KESIF[Math.random()*KESIF.length|0],g,S.news);}
  {const n=Math.min(count('tabletev'),Math.floor(m.kil||0));if(n){m.kil-=n;S.rs.cur?S.rs.got+=2*n:S.rs.bank=(S.rs.bank||0)+2*n;}}
  if(S.don<=3&&S.wood>120&&S.gold<60){S.wood-=20;S.gold+=6;}/* para öncesi: fazla odun komşularla takas edilir */
  if(count('tuzla')&&m.tuz>=1&&S.food>30){m.tuz--;S.food+=3;}
  if(S.don<=3&&count('ates')){const n=count('ates')*(season()===3?2:1);if(S.wood>=n){S.wood-=n;if(!S.atesOn){S.atesOn=1;S.news=tr('🔥 Ateş yeniden yakıldı.');}}else if(S.atesOn){S.atesOn=0;S.happy=Math.max(0,S.happy-4);S.news=tr('🌑 Odun bitti, ateş söndü. Kabile üşüyor: odun topla.');}if(!S.atesOn)S.food=Math.max(0,S.food-2*count('ates'));}
  S.odunA=donLast()&&donNow()<DONN&&!S.hq&&donGoals().every(g=>g.ok)?hallCost().wood:Math.max(0,...DON[S.don][4].filter(g=>g[0]==='b'&&!count(g[1])).map(g=>B[g[1]].o*1.3));/* ana binanın ve çağın istediği yapının odununa dokunulmaz */
  if(donLast()?false:donGoals().every(g=>g.ok)){if(S.donTold!==S.don){S.donTold=S.don;S.news=tr('✨ {0} için her şey hazır. Üstteki çağ düğmesine dokun.',DON[S.don+1][0]);}}}return r;};}
// ---------- ekranlar ----------
const bar_=(p,t)=>pbar(p/100,t),resL=o=>Object.entries(o).map(([g,v])=>v+' '+gName(g)).join(', ');
const navT=()=>'<div class="tnav">'+[['don',tr('⏳ Çağ')],['tree',tr('🔬 Buluş')],['znc',tr('⚒️ Donanım')],['arsiv',tr('📜 Arşiv')]].map(([k,t])=>'<button data-ttv="'+k+'" class="'+(ttView===k?'on':'')+'">'+t+'</button>').join('')+'<button data-act="'+(eraOpen?'era':'rsclose')+'">✕</button></div>';
function donHtml(){donNorm();ttView='don';const d=donNow(),D_=DON[d],nx_=DON[d+1],G=donGoals(),ok=G.every(g=>g.ok),last=donLast();
 return tr('{0}<div class="donk"><span>{1}</span><div><small>{2}</small><br><b>{4}</b><br><small>{5}</small></div></div><p>{6}</p>{7}<p>{8}</p>{9}',navT()+anaSerit(d),D_[1],anaAd(d),DONN,D_[0],D_[2],D_[5],bar_(donPct(),tr('İlerleme <b>%{0}</b>{1}',donPct(),nx_?tr(' · sonraki: <b>{0}</b>',nx_[0]):'')),G.map(g=>(g.ok?'✅ ':'⬜ ')+g.t+' <b>'+g.cur+'/'+g.need+'</b>'+(g.ip&&!g.ok?(h=>h?' <small>· '+h+'</small>':'')(donIp(...g.ip)):'')).join('<br>'),!nx_?(S.fin?tr('<p>✨ Yolculuk {0}. günde tamamlandı. Oyun sürüyor.</p>',S.fin):ok?tr('<p><b>🚀 Her şey hazır.</b> Uzay limanına dokun ve yıldızlara son yolculuğu başlat (800 altın, 200 odun).</p>'):tr('<p><small>Hedefler bitince Uzay limanından yıldızlara son yolculuk başlar.</small></p>')):last?(ok?tr('<p><small>Çağın tamam. Büyük geçiş için ana binayı büyüt:</small></p>'):'')+hallEraHtml():tr('<button class="choice" data-donup="1" {0}><b>{1} {2} · sıradaki çağa geç</b></button>',ok?'':'disabled',nx_[1],nx_[0]));}
function donUpHtml(){const d=S.donUp,D_=DON[d],T=donTech(d),bl=Object.keys(BDON).filter(k=>BDON[k]===d).map(k=>B[k].n).concat(donFirst(donA(d))===d?opens(donA(d)).slice(0,6):[]),z=donZ(d).slice(0,5).map(x=>x[1].ad);
 return tr('<div class="donk big"><span>{0}</span><div><small>Yeni çağ</small><br><b>{1}</b><br><small>{2}</small></div></div><p>{3}</p><p>{4}{5}{6}</p><button class="choice" data-donok="1"><b>Devam et</b></button>',D_[1],D_[0],D_[2],D_[5],bl.length?'🏗 '+bl.join(', ')+'<br>':'',T.length?'🔬 '+T.slice(0,5).map(i=>RS[i][0]).join(', ')+(T.length>5?tr(' ve {0} buluş daha',T.length-5):'')+'<br>':'',z.length?'⚒️ '+z.join(', '):'');}
const tkBtn=(id,h,cls,dis,attr)=>'<div class="tkw"><button class="choice'+cls+'" '+attr+' '+(dis?'disabled':'')+'>'+h+'</button><button class="tki" data-kart="'+id+'" aria-label="'+tr('Bilgi')+'">ⓘ</button></div>';
function agacHtml(){const p=rsPts(),c=S.rs.cur,q=S.rs.q||[],d=donNow(),all=Object.keys(RS).filter(id=>rsVis(id)&&!ttInh(id)),now=all.filter(id=>KUN[id].d<=d&&!rsHas(id)),nxt=all.filter(id=>KUN[id].d===d+1),cats=TTC.filter(t=>now.some(id=>(TTCAT[id]||'bilim')===t[0]));
 if(ttCat!=='hepsi'&&!cats.some(t=>t[0]===ttCat))ttCat='hepsi';const L=now.filter(id=>ttCat==='hepsi'||(TTCAT[id]||'bilim')===ttCat).sort((a,b)=>(!!rsWhy(a))-(!!rsWhy(b))||KUN[a].d-KUN[b].d||RS[a][3]-RS[b][3]);
 return navT()+(c?bar_(100*S.rs.got/RS[c][3],'⏳ '+rsTxt(c)+' <b>'+Math.floor(S.rs.got)+'/'+RS[c][3]+'</b>'):tr('<p>Günde <b>{0}</b> bilgi puanı. Bir buluş seç.</p>',p))+(q.length?tr('<p><small>Sıra:</small> {0}</p>',q.map((id,j)=>'<button data-ttx="'+j+'">'+RS[id][0]+' ✖</button>').join(' ')):'')+
 '<div class="tcat">'+(cats.length>1&&now.length>7?'<button class="'+(ttCat==='hepsi'?'on':'')+'" data-ttcat="hepsi">'+tr('Hepsi')+'</button>'+cats.map(([k,ic,n])=>'<button class="'+(k===ttCat?'on':'')+'" data-ttcat="'+k+'">'+ic+' '+n.split(' ')[0]+'</button>').join(''):'')+'<button class="'+(S.rs.auto?'on':'')+'" data-ttauto="1">🤖 '+tr('Otomatik')+'</button></div><div class="cols">'+
 L.map(id=>{const r=RS[id],cur=c===id,inq=q.includes(id),w=cur||inq?'':ttQWhy(id),cr=TTRES(id);return tkBtn(id,'<b>'+(cur?'⏳ ':inq?'🕒 ':'')+r[1]+' '+r[0]+'</b><br><small>'+r[6]+'<br>'+tr('{0} puan',r[3])+(r[4]?tr(', {0} altın',r[4]):'')+(cr?', '+resL(cr):'')+(w?' · '+w:'')+'</small>',cur||inq?' on':'',cur||inq||w,'data-ttq="'+id+'"');}).join('')+'</div>'+(L.length?'':tr('<p>Bu çağın buluşları tamam.</p>'))+(nxt.length?tr('<p><small>🔭 Yakında ({0}): {1}{2}</small></p>',DON[d+1][0],nxt.slice(0,5).map(id=>RS[id][0]).join(', '),nxt.length>5?' …':''):'');}
ttCat='hepsi';let zTab=0;
function zncHtml(){donNorm();const L=Object.keys(ZNC).filter(k=>ZNC[k][2]===(zTab?0:1));
 return tr('{0}<div class="tcat"><button data-ztab="0" class="{1}">⚔️ Askerî</button><button data-ztab="1" class="{2}">🏠 Günlük yaşam</button></div><div class="cols">{3}</div>',navT(),zTab?'':'on',zTab?'on':'',L.map(k=>{const Z=ZNC[k],s=zS(k),n=zNext(k),w=zWhy(k),far=n&&n.d>donNow();return tkBtn('z:'+k,'<b>'+Z[1]+' '+Z[0]+': '+(s>=0?Z[4][s].ad:'yok')+'</b><br><small>'+(!n?tr('En ileri basamak'):far?tr('Sonraki basamak yeni çağda'):'▶ '+n.ad+' ('+resL(zCost(n.d,k))+')'+(w?' · '+w:''))+'</small>',!w?' on':'',!!w,'data-znc="'+k+'"');}).join(''));}
function arsivHtml(){const d=donNow(),T=Object.keys(RS).filter(id=>rsVis(id)&&rsHas(id)),by={};for(const id of T)(by[KUN[id].d]??=[]).push(id);
 return tr('{0}<button class="choice" data-ttv="hist"><b>📖 Medeniyet hikâyesi</b> <small>{1} kayıt</small></button><p><small>Öğrendiğin buluşlar. Dokun, tarihini oku.</small></p>{2}<details><summary>⏳ Bütün çağlar</summary>{3}</details>',navT(),(S.chron||[]).length,Object.keys(by).sort((a,b)=>b-a).map(k=>'<p><b>'+DON[k][1]+' '+DON[k][0]+'</b><br>'+by[k].map(id=>'<button class="chip" data-kart="'+id+'">'+RS[id][0]+'</button>').join(' ')+'</p>').join(''),DON.slice(1).map((x,i)=>'<p style="margin:3px 0;opacity:'+(i+1<=d?1:.6)+'">'+(i+1<d?'✓':i+1===d?'▶':'🔒')+' '+x[1]+' <b>'+x[0]+'</b> <small>'+x[2]+'</small></p>').join(''));}
// bilgi kartı: zengin metin yazılmış olanlarda ihtiyaç, gelişim ve etki; öbürlerinde künye satırları
const ZEN={ates:[tr('Isınma, ışık, pişmiş yemek ve yırtıcılardan korunma.'),tr('Önce doğal yangınlardan alınıp korundu; yakma bilgisi çok sonra gelişti.'),tr('Pişmiş yemek daha kolay sindirildi, gece ocağın başında topluluk yaşamı güçlendi.')],
tasalet:[tr('Et kesmek, kemik kırmak ve odun işlemek.'),tr('Bir taşla öbürüne vurularak keskin yongalar çıkarıldı.'),tr('İnsanın çevresini aletle değiştirmesinin en eski kanıtı.')],
avcilik:[tr('Et, yağ, kemik ve post.'),tr('Leş toplamadan, uzun sırık mızraklarla topluca avlanmaya geçildi.'),tr('İş bölümü ve birlikte plan yapma becerisi gelişti.')],
toplay:[tr('Her gün yiyecek bulmak.'),tr('Yemiş, kök, yumurta ve bitkilerin yeri kuşaktan kuşağa öğretildi.'),tr('Bitki bilgisi sonradan tarımın temeli oldu.')],
barinak0:[tr('Yağmurdan, soğuktan ve yırtıcıdan korunmak.'),tr('Kaya altları ve mağara ağızları dal ve taşla kapatıldı.'),tr('Yerleşimin ve mimarinin ilk adımı.')],
topluluk:[tr('Yemeği ve tehlikeyi paylaşmak.'),tr('Akrabalık bağlarıyla 20 ila 50 kişilik gruplar oluştu.'),tr('Dil, kural ve yardımlaşma bu gruplarda gelişti.')],
saplama:[tr('Taşı elden uzaklaştırıp vuruşu güçlendirmek.'),tr('Taş uç, reçine ve lifle ahşap sapa bağlandı.'),tr('Birden çok parçadan alet yapmanın başlangıcı.')],
atesyak:[tr('Ateşi beklemek yerine istenince yakmak.'),tr('Çakmaktaşı pirite vuruldu ya da kuru odun hızla sürtüldü.'),tr('İnsan soğuk bölgelere yayılabildi.')],
tuzak:[tr('Büyük avı az tehlikeyle yakalamak.'),tr('Hayvan yolları izlenip çukur ve dal engeller kuruldu.'),tr('Doğayı gözleme ve sabır gerektiren bir av biçimi doğdu.')],
isaret:[tr('Uzaktaki gruba haber vermek.'),tr('Duman, ses ve el işaretleri kararlaştırıldı.'),tr('Ortak av ve savunma kolaylaştı.')],
zipkin:[tr('Balığı suda tutabilmek.'),tr('Kemiğe geriye bakan dişler oyuldu.'),tr('Irmak ve kıyılar güvenilir besin kaynağı oldu.')],
dokbas:[tr('Bağlamak ve taşımak.'),tr('Bitki lifleri bükülerek ip, ipten ağ ve sepet yapıldı.'),tr('Dokumacılığın öncüsü.')],
sifa0:[tr('Yarayı ve ağrıyı hafifletmek.'),tr('Bitkilerin etkisi denenerek öğrenildi.'),tr('Hekimliğin en eski kaynağı.')],
anlati:[tr('Anıyı, inancı ve av bilgisini paylaşmak.'),tr('Aşı boyası ve kömür, parmakla ya da üflenerek duvara sürüldü.'),tr('Sembollerle düşünmenin en görkemli kanıtı.')],
yay:[tr('Avı uzaktan ve sessizce vurmak.'),tr('Esnek bir dalın gerilme gücü küçük okları hızla fırlattı.'),tr('Binlerce yıl boyunca başlıca uzak menzilli silah oldu.')],
kemikisi:[tr('Deriyi dikmek ve ince iş yapmak.'),tr('Kemik yontulup sürtülerek inceltildi, ucuna delik açıldı.'),tr('Bedene oturan dikişli giysi mümkün oldu.')],
deriisi:[tr('Soğuktan korunmak.'),tr('Post kazındı, kurutuldu ve ovularak yumuşatıldı.'),tr('İnsan buzul çağının soğuk bozkırlarında yaşayabildi.')],
cadir2:[tr('Mağara olmayan yerlerde kışı geçirmek.'),tr('Mamut kemiği ya da sırık iskelet, hayvan postuyla örtüldü.'),tr('Taşınabilir ve planlı konutun başlangıcı.')],
muzik:[tr('Birlikte eğlenmek ve tören yapmak.'),tr('Kuş kemiğine ve fildişine parmak delikleri açıldı.'),tr('Topluluk bağlarını güçlendiren en eski çalgılardan.')],
mizrakatar:[tr('Mızrağı daha uzağa ve hızlı atmak.'),tr('Çentikli bir çubuk kolun uzantısı gibi kullanıldı.'),tr('Büyük hayvan avını daha güvenli yaptı.')],
kopek:[tr('Avda ve gece nöbetinde yardım.'),tr('İnsana yaklaşan uysal kurtlar kuşaklar boyunca seçildi.'),tr('İnsanın ilk evcil hayvanı.')],
tekerlek:[tr('Ağır yükü az güçle taşımak.'),tr('Kızak ve yuvarlak tomruklardan, dingile bağlı tekerleğe geçildi.'),tr('Ticaret, tarım, ulaşım ve askerî ikmal gelişti.')]};
Object.assign(ZEN,{tarim0:[tr('Yiyeceği mevsime ve şansa bırakmamak.'),tr('Yabani buğday ve arpa toplanırken tohumlar bilerek ekildi.'),tr('İnsan yerleşti, nüfus arttı, meslekler doğdu.')],
hayvan0:[tr('Et, süt, yün ve güç kaynağı.'),tr('Koyun, keçi, sığır ve domuz ağıllarda kuşaklar boyunca seçildi.'),tr('Sürü bir zenginlik ölçüsü oldu; hayvandan geçen hastalıklar da arttı.')],
tohum:[tr('Bir sonraki yılı güvenceye almak.'),tr('Dökülmeyen iri başaklar ayrılıp ertesi yıl ekildi.'),tr('Evcil tahıllar yabanilerinden farklılaştı.')],
cilali:[tr('Orman açmak ve ahşap işlemek.'),tr('Taş balta kumtaşında günlerce sürtülerek parlatıldı.'),tr('Dayanıklı ağızlar tarla açmayı ve ev yapmayı hızlandırdı.')],
kerpic:[tr('Ağaç az olan yerde sağlam ev kurmak.'),tr('Çamur saman ile karıldı, kalıplandı ve güneşte kurutuldu.'),tr('Binlerce yıl Yakındoğu’nun başlıca yapı malzemesi oldu.')],
depo0:[tr('Ürünü kışa ve kötü yıla saklamak.'),tr('Zemini yükseltilmiş, havalandırmalı küçük ambarlar yapıldı.'),tr('Artı ürün; takasın ve yönetimin temelini attı.')],
takas:[tr('Yakında bulunmayan şeyi edinmek.'),tr('Obsidyen, tuz ve deniz kabuğu elden ele yüzlerce kilometre yol aldı.'),tr('Uzak topluluklar arasında ilk ağları kurdu.')],
koy0:[tr('Tarlanın ve sürünün başında yaşamak.'),tr('Evler yan yana kuruldu; Çatalhöyük’te evlere damdan giriliyordu.'),tr('Ortak işler ve komşuluk kuralları gelişti.')],
sal0:[tr('Suyu geçmek ve balığa açılmak.'),tr('Tek bir tomruk ateş ve taş keserle oyuldu.'),tr('Irmaklar en eski ulaşım yolları oldu.')],
canak:[tr('Pişirmek, saklamak ve su taşımak.'),tr('Kil sucuklar üst üste sarıldı, sonra ateşte pişirildi.'),tr('Yemek çeşitlendi; kırık çömlekler arkeologların en iyi tarih kaynağı oldu.')],
dokuma:[tr('Hafif, yıkanabilir giysi.'),tr('Keten ve yün eğrilip ağırlıklı tezgâhta dokundu.'),tr('Kumaş hem ihtiyaç hem takas malı oldu.')],
balik1:[tr('Aynı emekle çok balık tutmak.'),tr('Söğüt lifinden ağ örüldü, taşla batırıldı.'),tr('Kıyı köyleri yıl boyunca besin buldu.')],
ogut:[tr('Sert tahılı yenir hâle getirmek.'),tr('Tahıl, eyer biçimli taşta ileri geri ezildi.'),tr('Un, lapa ve ekmek günlük besin oldu.')],
ekmek0:[tr('Doyurucu ve taşınabilir yiyecek.'),tr('Un ve su karışımı kızgın taşta pişirildi; bekleyen hamur kendiliğinden mayalandı.'),tr('Tahıl, sofranın merkezine yerleşti.')],
firin0:[tr('Çömleği eşit ve yüksek ısıda pişirmek.'),tr('Ateş ile çömlek odası ayrıldı.'),tr('Bu ısı bilgisi sonradan maden eritmeyi mümkün kıldı.')],
megalit:[tr('Birlikte tören yapmak ve anmak.'),tr('Tonlarca ağırlıktaki kireçtaşı sütunlar taş aletlerle yontulup dikildi.'),tr('Büyük ortak yapıların yerleşik tarımdan önce de kurulabildiğini gösterdi.')]});
Object.assign(ZEN,{bakirN:[tr('Taştan daha esnek, yeniden kullanılabilir malzeme.'),tr('Doğal bakır önce soğuk dövüldü, sonra ısıtılarak yumuşatıldı.'),tr('Taş aletler hemen bırakılmadı; bakır uzun süre değerli bir ek oldu.')],
eritme0:[tr('Taşın içindeki metali almak.'),tr('Yeşil bakır taşı odun kömürüyle çok yüksek ısıda eritildi; çömlek fırınları yol gösterdi.'),tr('İnsan ilk kez kayayı metale dönüştürdü; madencilik ve ustalık doğdu.')],
dokum0:[tr('Aynı aleti tekrar tekrar üretmek.'),tr('Erimiş bakır taş ve kil kalıplara döküldü; ince işler için mum kalıp kullanıldı.'),tr('Balta, keski ve tören eşyaları belli biçimlere kavuştu.')],
altin0:[tr('Güzellik, inanç ve saygınlık göstermek.'),tr('Irmak altını dövülerek levha, boncuk ve bilezik yapıldı.'),tr('Varna mezarları, toplumda zengin ve yoksul ayrımının belirginleştiğini gösterir.')],
tuz0:[tr('Yiyeceği saklamak ve hayvanları beslemek.'),tr('Tuzlu kaynak suyu kil kaplarda kaynatıldı.'),tr('Tuz uzak yerlere takas edildi; tuz üreten köyler zenginleşip surla çevrildi.')],
karasab:[tr('Büyük tarlayı daha az emekle sürmek.'),tr('Ahşap saban öküze koşuldu, toprağı çizerek açtı.'),tr('Ekilen alan ve ürün arttı; hayvan gücü tarıma girdi.')],
kervan0:[tr('Ağır yükü uzağa taşımak.'),tr('Yaban eşeği Kuzeydoğu Afrika’da evcilleştirildi ve yük hayvanı oldu.'),tr('Maden, taş ve kumaş düzenli kervanlarla dolaşmaya başladı.')],
bag0:[tr('Meyveyi yıl boyunca saklamak.'),tr('Asma ve zeytin bakılıp budandı; üzüm sıkıldı, küplerde bekletildi.'),tr('Yıllarca bakım isteyen ağaçlar, insanı toprağa daha çok bağladı.')],
muhur0:[tr('Kimin malı olduğunu göstermek.'),tr('Taş mühür, kapı ve küp ağzındaki yaş kile basıldı.'),tr('Yazıdan önceki kayıt düzeni; Arslantepe’de binlerce mühür baskısı bulundu.')],
tapinak0:[tr('Topluluğu ortak törende birleştirmek.'),tr('Küçük bir kerpiç oda, her yenilemede eskisinin üstüne daha yüksek kuruldu.'),tr('Bu teraslar sonraki zigguratların öncüsü sayılır.')],
seramik:[tr('Çömleği hızlı ve düzgün yapmak.'),tr('Önce elle döndürülen tabla, sonra hızlı çark kullanıldı.'),tr('Çömlekçilik uzman bir meslek hâline geldi.')],
dokuma2:[tr('Daha geniş ve düzgün kumaş.'),tr('İplikler yere ya da duvara kurulan çerçevede gerildi.'),tr('Kumaş üretimi evden işliğe taşınmaya başladı.')],
ticaret3:[tr('Adil ve anlaşılır alışveriş.'),tr('Belirli ağırlıkta taşlar ve ölçü kapları kullanıldı.'),tr('Uzak pazarlarda ortak bir dil oluştu.')],
sulu3:[tr('Yağmura bağlı kalmamak.'),tr('Irmaktan tarlaya hendekler açıldı, su bentlerle yönlendirildi.'),tr('Kurak ovalar ekildi; ortak iş, ortak yönetim gerektirdi.')],
bakirsilah:[tr('Kırılmayan bir kesici ağız.'),tr('Dökülen balta dövülerek sertleştirildi.'),tr('Silah olduğu kadar saygınlık işaretiydi.')]});
Object.assign(ZEN,{tunc:[tr('Bakırdan daha sert ve kolay dökülen bir metal.'),tr('Bakıra yaklaşık onda bir kalay katıldı; daha önce arsenikli bakır da kullanıldı.'),tr('Kalay az bulunduğu için uzak diyarları birbirine bağlayan ticaret doğdu.')],
tuncalet:[tr('Sert toprağı işlemek ve hızlı biçmek.'),tr('Orak, keser ve kazma tunçtan döküldü.'),tr('Tunç pahalıydı; çiftçi uzun süre taş ve ahşap aletleri de kullandı.')],
yazi:[tr('Ambar, vergi ve ticareti akılda tutmamak.'),tr('Sayı işaretleri zamanla resimlere, resimler çivi yazısına dönüştü.'),tr('Bilgi kişiden bağımsız saklandı; yazılı tarih başladı.')],
muhur:[tr('Belgeyi ve malı güvence altına almak.'),tr('Silindir mühür yaş kil üstünde yuvarlandı.'),tr('Kayıt ve sorumluluk düzeni kuruldu.')],
sehir3:[tr('Kalabalık bir yerleşimi korumak.'),tr('Kerpiç ve taştan surlar, kuleler ve kapılar yapıldı.'),tr('Köyler kent devletlerine dönüştü.')],
ordu3:[tr('Kenti ve ticaret yolunu düzenli korumak.'),tr('Aynı donanımı taşıyan mızraklılar sıra hâlinde dizildi.'),tr('Sürekli ordu ve komuta düzeni ortaya çıktı.')],
tekerlek3:[tr('Ağır yükü karada az güçle taşımak.'),tr('Tahtadan dolu tekerlek, sonra hafif ispitli tekerlek yapıldı.'),tr('Yollar, kervanlar ve taşıtlar gelişti.')],
arabas:[tr('Savaş alanında hız.'),tr('İspitli tekerlek ve evcil at bir araya geldi.'),tr('Hitit ve Mısır orduları Kadeş’te binlerce arabayla karşılaştı.')],
karum:[tr('Anadolu’da az bulunan kalayı ve kumaşı edinmek.'),tr('Asurlu tüccarlar Kaneş’in yanında mahalle kurdu; eşek kervanları aylarca yol aldı.'),tr('Mektup ve sözleşme tabletleri, Anadolu’nun bilinen en eski yazılı belgeleri oldu.')],
katip0:[tr('Kayıt tutacak insan yetiştirmek.'),tr('Öğrenciler işaret listelerini yaş kile tekrar tekrar yazdı.'),tr('Okul ve uzman memur sınıfı doğdu.')],
takvim0:[tr('Ekim ve taşkın zamanını bilmek.'),tr('Ayın evreleri ve yıldızların doğuşu izlendi.'),tr('Mısır’da 365 günlük yıl kullanıldı; gökbilimin temeli atıldı.')],
kanun0:[tr('Anlaşmazlıkları herkes için aynı kurala bağlamak.'),tr('Kurallar tablete ve taş dikite yazıldı.'),tr('Hak ve ceza ilk kez herkesin görebileceği biçimde kaydedildi.')],
ziggurat:[tr('Kentin inancını ve gücünü göstermek.'),tr('Kerpiç çekirdek pişmiş tuğlayla kaplandı, katlar yükseldi.'),tr('Kentin en yüksek yapısı ve işgücü düzeninin simgesi oldu.')],
yelken0:[tr('Rüzgârla akıntıya karşı gitmek.'),tr('Tek direğe geniş dörtgen yelken bağlandı.'),tr('Irmak ve kıyı ticareti hızlandı; Uluburun batığı bu ticaretin izidir.')],
tip0:[tr('Hastalığa denenmiş çare bulmak.'),tr('Bitki, bal ve merhem tarifleri yazıldı.'),tr('Bilgi, dua ile birlikte ama kayıtlı biçimde aktarıldı.')],
baris0:[tr('Uzun bir savaşı güvenle bitirmek.'),tr('Antlaşma iki dilde yazıldı; karşılıklı yardım ve iade kuralları kondu.'),tr('Metni günümüze ulaşan en eski büyük barış antlaşmalarındandır.')]});
Object.assign(ZEN,{demirN:[tr('Tunç için gereken kalaya bağlı kalmamak.'),tr('Demir cevheri çok yerde bulunur; ustalar onu ısıtıp döverek işlemeyi öğrendi.'),tr('Metal alet zenginlerin tekelinden çıktı, yaygınlaştı.')],
demirx:[tr('Bol ve ucuz metal üretmek.'),tr('Cevher bacalı ocakta erimeden süngerimsi kütleye dönüştü, dövülerek temizlendi.'),tr('Tarım, inşaat ve savaş aletleri ucuzladı.')],
balik2:[tr('Kıyıdan uzakta balık tutmak.'),tr('Kaburgalı ahşap tekneler, kürek ve yelken birlikte kullanıldı.'),tr('Balık, kıyı kentlerinin temel besini ve ticaret malı oldu.')],
sulama:[tr('Kurak yerde yıl boyu su.'),tr('Yeraltı kanalları suyu buharlaşmadan kilometrelerce taşıdı.'),tr('Çöl kenarında kentler ve bahçeler kurulabildi.')],
demirsaban:[tr('Ağır ve sert toprağı işlemek.'),tr('Ahşap sabanın ucuna demir geçirildi.'),tr('Yeni tarlalar açıldı, ürün arttı.')],
yol4:[tr('Orduyu, malı ve haberi hızlı ulaştırmak.'),tr('Taş, çakıl ve kum katmanlarıyla sağlam yollar yapıldı.'),tr('Uzak eyaletler tek pazara bağlandı.')],
mimari4:[tr('Kalıcı ve görkemli yapılar.'),tr('Kesme taş harçsız oturtuldu; sütun düzenleri gelişti.'),tr('Bu biçimler yüzyıllar boyunca örnek alındı.')],
para:[tr('Her alışverişte tartı ve pazarlık derdini bitirmek.'),tr('Lidya’da altın-gümüş karışımı elektrona ağırlığı güvence altına alan damga vuruldu.'),tr('Vergi, ücret ve ticaret kolaylaştı.')],
devlet:[tr('Geniş toprakları düzenli yönetmek.'),tr('Eyaletler, valiler ve düzenli vergi kuruldu.'),tr('Farklı halklar tek yönetim altında yaşadı.')],
falanj:[tr('Kalabalık düşmana karşı birlikte durmak.'),tr('Ağır kalkanlı mızraklılar omuz omuza dizildi.'),tr('Disiplin, tek tek savaşçılığın önüne geçti.')],
tip4:[tr('Hastalığın doğal nedenini aramak.'),tr('Belirtiler gözlenip kaydedildi; hekimlik ahlakı yazıldı.'),tr('Tıp, büyüden ayrılmaya başladı.')],
felsefe:[tr('Doğayı akılla açıklamak.'),tr('Miletli düşünürler nedenleri sordu; geometri kanıtlarla kuruldu.'),tr('Bilimsel düşüncenin temellerinden biri atıldı.')],
posta4:[tr('Haberi günlerce değil saatlerce uzağa ulaştırmak.'),tr('Yol boyunca taze at ve binici bekleyen konaklar kuruldu.'),tr('Yönetim uzak bölgeleri izleyebildi.')],
kervan4:[tr('Uzak ülkelerin ipek, baharat ve camını edinmek.'),tr('Kervan yolları ve deniz rotaları birbirine bağlandı.'),tr('Mallarla birlikte inanç, bilgi ve hastalıklar da yayıldı.')],
kemer:[tr('Kalabalık kente temiz su getirmek.'),tr('Su, çok küçük bir eğimle kanallardan ve kemerlerden aktı.'),tr('Çeşmeler, hamamlar ve daha büyük kentler mümkün oldu.')],
kutuphane:[tr('Dağınık bilgiyi bir araya toplamak.'),tr('Rulolar toplandı, kopyalandı ve sınıflandırıldı.'),tr('Bilginler aynı yerde çalıştı; bilgi kuşaklara aktarıldı.')],
kusatmaT:[tr('Surlu kenti almak.'),tr('Gergi ve burulma gücüyle çalışan mancınıklar yapıldı.'),tr('Surlar kalınlaştı; mühendislik savaşın parçası oldu.')],
tiyatro0:[tr('Birlikte izlemek, gülmek ve düşünmek.'),tr('Yamaçlara yarım daire taş basamaklar yapıldı; ses en arkaya ulaştı.'),tr('Tragedya ve komedya bugünkü sahne sanatının kökeni oldu.')],
beton0:[tr('Büyük ve dayanıklı yapıyı hızlı kurmak.'),tr('Kireç, volkanik kül ve taş parçaları karıştırıldı.'),tr('Geniş kubbeler ve suya dayanıklı limanlar yapıldı.')],
saat0:[tr('Geceyi ve gökyüzünü ölçmek.'),tr('Düzenli akan su zamanı gösterdi; tunç dişliler gök cisimlerinin yerini hesapladı.'),tr('Karmaşık makine yapımının şaşırtıcı bir erken örneğidir.')],
parsomen:[tr('Papirüse bağlı kalmadan yazmak.'),tr('Hayvan derisi gerilip inceltildi, iki yüzü de kullanıldı.'),tr('Katlanan yapraklar sonradan kitabın biçimini doğurdu.')],
sudeg:[tr('Tahılı kol gücü olmadan öğütmek.'),tr('Akan su çarkı, çark da dişliyle değirmen taşını döndürdü.'),tr('Doğa gücüyle çalışan ilk yaygın makinelerdendir.')],
cam0:[tr('Camı ucuz ve çok üretmek.'),tr('Erimiş cam, boru ucunda üflenerek şişirildi.'),tr('Bardak ve şişe sıradan evlere girdi.')]});
Object.assign(ZEN,{degirmen5:[tr('Akarsu olmayan yerde de tahıl öğütmek.'),tr('İran’da dikey milli, sonra Avrupa’da yatay milli yel değirmeni yapıldı.'),tr('Rüzgâr gücü tarıma ve üretime girdi.')],
demirci5:[tr('Daha sert ve daha esnek metal.'),tr('Demir karbonla uzun süre ısıtılıp katlanarak dövüldü; pota çeliği ünlendi.'),tr('Kılıç, saban ve inşaat aletleri uzun ömürlü oldu.')],
kale5:[tr('Saldırı karşısında sığınacak yer.'),tr('Önce toprak tepe ve ahşap kule, sonra taş kale yapıldı.'),tr('Kale, çevresindeki toprakların yönetim merkezi oldu.')],
ucluk:[tr('Toprağı yormadan daha çok ürün almak.'),tr('Tarla üçe bölündü: kışlık, yazlık ve dinlenen bölüm her yıl yer değiştirdi.'),tr('Aynı topraktan daha çok insan beslendi.')],
kervansaray:[tr('Yolcuyu ve malı gece güvende tutmak.'),tr('Ana yollar boyunca bir günlük arayla avlulu hanlar kuruldu.'),tr('Uzun yol ticareti güvenli ve düzenli hâle geldi.')],
uzengi:[tr('At üstünde dengede kalmak.'),tr('Ayağa destek veren demir halka eyere bağlandı.'),tr('Süvari daha uzun yol aldı, savaşta etkisi arttı.')],
zincirzirh:[tr('Hem koruyan hem harekete izin veren zırh.'),tr('Binlerce demir halka tek tek birbirine geçirilip perçinlendi.'),tr('Yüzyıllar boyunca en yaygın metal zırh oldu.')],
bilgeev:[tr('Farklı dillerdeki bilgiyi ortak dilde toplamak.'),tr('Yunanca, Süryanice, Farsça ve Sanskritçe eserler çevrildi.'),tr('Tıp, matematik ve gökbilim yeni buluşlarla ilerledi.')],
cebir:[tr('Miras, ticaret ve ölçüm hesaplarını çözmek.'),tr('Harezmî denklemleri adım adım çözmenin yolunu yazdı; ondalık rakamlar yayıldı.'),tr('Cebir ve algoritma sözcükleri bu çalışmalardan gelir.')],
hamam0:[tr('Temizlik ve dinlenme.'),tr('Roma hamamı geleneği kubbeli, buharlı küçük hamamlara dönüştü.'),tr('Halk sağlığının ve mahalle yaşamının parçası oldu.')],
gemi7:[tr('Açık denizde ve sığ ırmakta aynı gemiyle gitmek.'),tr('Kalaslar üst üste bindirilip perçinlendi; hafif ve esnek gövde elde edildi.'),tr('Kuzeyliler İzlanda, Grönland ve Kuzey Amerika’ya ulaştı.')],
porselen:[tr('Su geçirmeyen, ince ve parlak kap.'),tr('Beyaz kaolin kili çok yüksek ısıda pişirildi.'),tr('Çin porseleni kıtalar arası ticaretin gözde malı oldu.')],
agirsab:[tr('Ağır ve ıslak toprağı devirmek.'),tr('Tekerlekli pulluk toprağı ters çevirdi; hamut atın boğulmadan çekmesini sağladı.'),tr('Kuzey ovaları tarıma açıldı.')],
ahsapbas:[tr('Metni elle yazmadan çoğaltmak.'),tr('Sayfa tahtaya ters oyuldu, mürekkeplenip kâğıda basıldı.'),tr('Kitap ucuzladı; matbaanın öncüsü oldu.')]});
Object.assign(ZEN,{lonca:[tr('Zanaatta kalite ve dayanışma.'),tr('Aynı işi yapan ustalar birleşti; çırak, kalfa ve usta düzeni kuruldu.'),tr('Ahilik ve loncalar hem fiyatı hem ahlakı denetledi.')],
yapi:[tr('Büyük yapıları güvenle kurmak.'),tr('Ustalar iskele, kaldıraç ve geometri bilgisini kuşaktan kuşağa aktardı.'),tr('Köprüler, kaleler ve ibadethaneler yüzyıllar dayandı.')],
savunma5:[tr('Kuşatmaya uzun süre dayanmak.'),tr('İç içe surlar, yuvarlak kuleler ve hendekler yapıldı.'),tr('Kuşatmalar aylar sürer oldu.')],
zanaat5:[tr('Artan kent nüfusuna mal yetiştirmek.'),tr('Atölyelerde iş bölümü ve kalite damgası yaygınlaştı.'),tr('Kentli zanaatkâr sınıfı güçlendi.')],
deniz5:[tr('Kıyı görünmeden yön bulmak.'),tr('Mıknatıslı iğne önce Çin’de, sonra Akdeniz’de kullanıldı.'),tr('Açık deniz yolculuğu mevsim ve havaya daha az bağlı kaldı.')],
medrese5:[tr('Bilgili yönetici, hekim ve hukukçu yetiştirmek.'),tr('Vakıflarla desteklenen medreseler ve öğrenci birliklerinden doğan üniversiteler kuruldu.'),tr('Yükseköğretim kalıcı bir kurum oldu.')],
diplomasi:[tr('Savaşmadan anlaşmak.'),tr('İtalyan kentleri başka kentlerde sürekli elçi bulundurmaya başladı.'),tr('Düzenli elçilik bugünkü diplomasinin temelidir.')],
ordu5:[tr('Her an hazır bir güç.'),tr('Ücretli ve sürekli birlikler, eğitim ve erzak düzeni kuruldu.'),tr('Derebeylerin askerine bağımlılık azaldı.')],
darussifa:[tr('Hastaya ücretsiz ve düzenli bakım.'),tr('Hastane ile tıp okulu aynı yapıda birleştirildi; su sesi ve müzikten yararlanıldı.'),tr('Kayseri’deki Gevher Nesibe bunun erken örneklerindendir.')],
kagit:[tr('Parşömenden ucuz bir yazı yüzeyi.'),tr('Bitki lifi ve paçavra dövülüp ince tabaka hâlinde kurutuldu.'),tr('Kitap, mektup ve kayıt çoğaldı.')],
arbalet:[tr('Az eğitimle güçlü atış.'),tr('Yay yatay bir kundağa bağlandı, tetikle bırakıldı.'),tr('Zırhlı süvarinin üstünlüğü sarsıldı.')],
trebuse:[tr('Kalın surları uzaktan dövmek.'),tr('Ağır bir karşı ağırlık uzun kolu savurdu.'),tr('Kuşatma mühendisliği doruğuna ulaştı.')],
saat:[tr('Günün saatini herkese aynı duyurmak.'),tr('Ağırlığın düşüşü dişli bir düzenle yavaşlatıldı.'),tr('Çalışma ve kent yaşamı saate göre düzenlendi.')],
elktop:[tr('Surları kırmak.'),tr('Barut metal boruda patlatılarak taş gülle fırlatıldı.'),tr('Kale mimarisi baştan değişti.')],
gotik:[tr('Daha yüksek ve daha aydınlık yapı.'),tr('Sivri kemer ve dıştaki payandalar yükü duvardan aldı.'),tr('Duvarların yerini büyük vitraylı pencereler aldı.')],
gozluk:[tr('Yaşlanan gözle okumayı sürdürmek.'),tr('Cam mercekler kemik ya da ahşap çerçeveye takıldı.'),tr('Ustaların ve yazıcıların çalışma ömrü uzadı.')],
banka8:[tr('Altın taşımadan uzakta ödeme yapmak.'),tr('Bir kentte verilen yazılı belge başka kentte paraya çevrildi.'),tr('Kredi ve muhasebe ticareti büyüttü.')],
otomat:[tr('Suyu kaldırmak ve şaşırtmak.'),tr('El-Cezerî krank, supap ve şamandıra kullanan makineleri çizimleriyle anlattı.'),tr('Filli saat ve su pompaları, otomatik makinelerin öncülerindendir.')]});
Object.assign(ZEN,{denizcilik:[tr('Uzak denizde güvenle yol almak.'),tr('Portekiz ve Osmanlı denizcileri rüzgârları, akıntıları ve kıyıları kaydetti.'),tr('Deniz yolları kıtaları birbirine bağladı.')],
kent:[tr('Kalabalık kenti yaşanır kılmak.'),tr('Düzgün meydanlar, geniş caddeler ve su yolları planlandı.'),tr('Kent planlaması ayrı bir uzmanlık oldu.')],
matbaa:[tr('Kitabı hızlı ve ucuz çoğaltmak.'),tr('Tek tek dökülen metal harfler dizilip vidalı tezgâhta basıldı.'),tr('Bilgi birkaç merkezin elinden çıkıp yayıldı.')],
barut:[tr('Uzaktan ve güçlü vurmak.'),tr('Güherçile, kükürt ve kömür karışımı el silahlarında da kullanılmaya başlandı.'),tr('Zırh ve eski kale düzeni önemini yitirdi.')],
yenibitki:[tr('Az toprakta çok insan beslemek.'),tr('Mısır, patates ve domates Amerika’dan öbür kıtalara taşındı.'),tr('Nüfus arttı, mutfaklar değişti. Aynı temas Amerika’nın yerli halklarına büyük yıkım getirdi.')],
banka:[tr('Büyük ticareti paraya kavuşturmak.'),tr('Medici bankası birçok kentte şube açtı; çift taraflı kayıt yaygınlaştı.'),tr('Sanat, sefer ve sanayi krediyle desteklendi.')],
gemi6:[tr('Okyanusu geçebilen sağlam bir gemi.'),tr('Karavelde dörtgen ve üçgen yelken birlikte kullanıldı.'),tr('Avrupalılar Afrika’yı dolaştı ve Atlantik’i aştı.')],
bilim6:[tr('Doğru bilgiyi yanlış olandan ayırmak.'),tr('Gözlem, deney ve matematik birlikte kullanıldı; sonuçlar yayımlandı.'),tr('Modern bilimin çalışma biçimi doğdu.')],
anatomi:[tr('İnsan bedenini gerçekten tanımak.'),tr('Vesalius doğrudan gözleme dayalı ayrıntılı çizimler yayımladı.'),tr('Cerrahi eski kitapların yanlışlarından kurtulmaya başladı.')],
kubbe:[tr('Geniş ve sütunsuz bir iç mekân.'),tr('Floransa’da çift çeperli kubbe, Osmanlı’da yarım kubbelerle taşınan merkezî kubbe geliştirildi.'),tr('Selimiye ve Floransa kubbeleri bugün de hayranlık uyandırır.')],
cam6:[tr('Berrak ve ince cam.'),tr('Murano ustaları camı renginden arındıran karışımı buldu.'),tr('Ayna, pencere ve mercek yapımı ilerledi.')],
derinmaden:[tr('Yüzeyde biten madene ulaşmak.'),tr('Su çarkıyla çalışan pompalar ve havalandırma kuyuları kullanıldı.'),tr('Agricola’nın kitabı madenciliği bilime dönüştürdü.')],
pusula:[tr('Kıyıyı ve rotayı kâğıda dökmek.'),tr('Pusula yönleriyle çizilen deniz haritaları yaygınlaştı; Piri Reis 1513’te dünya haritasını çizdi.'),tr('Denizciler bilgilerini paylaşabildi.')],
teleskop:[tr('Uzağı yakından görmek.'),tr('İki mercek bir boruda birleştirildi; Galilei onu gökyüzüne çevirdi.'),tr('Dünya’nın evrenin merkezi olmadığı görüşü güçlendi.')],
yildizkale:[tr('Topa dayanan bir kale.'),tr('Surlar alçaltıldı, kalınlaştırıldı; kör nokta bırakmayan köşeler eklendi.'),tr('Bu plan üç yüzyıl boyunca kullanıldı.')],
rasat0:[tr('Yıldızların yerini kesin ölçmek.'),tr('Büyük duvar kadranları ve mekanik saatle gözlem yapıldı.'),tr('Takiyüddin’in İstanbul gözlemevi döneminin en gelişmişlerindendi; kısa süre sonra yıkıldı.')],
dunya0:[tr('Baharat ülkelerine batıdan ulaşmak.'),tr('Macellan’ın başlattığı, Elcano’nun tamamladığı sefer üç yıl sürdü.'),tr('Dünya’nın büyüklüğü ve okyanusların birliği doğrulandı.')],
perspektif:[tr('Derinliği düz yüzeyde göstermek.'),tr('Brunelleschi çizgilerin tek noktada birleştiğini gösterdi.'),tr('Resim, mimarlık ve teknik çizim değişti.')],
kahve0:[tr('Buluşmak, konuşmak ve haber almak.'),tr('Yemen’den gelen kahve İstanbul’da özel mekânlarda sunuldu.'),tr('Kahvehaneler sohbet, edebiyat ve siyaset yeri oldu.')],
lale0:[tr('Güzellik ve dinlenme.'),tr('Orta Asya kökenli lale Osmanlı bahçelerinde çeşitlendi, oradan Hollanda’ya gitti.'),tr('Çiçek hem sanatın hem ticaretin konusu oldu.')],
logar:[tr('Uzun çarpmaları kısaltmak.'),tr('Napier çarpmayı toplamaya dönüştüren çizelgeler hazırladı.'),tr('Gökbilim, denizcilik ve mühendislik hesapları hızlandı.')],
mikros:[tr('Gözün göremediğini görmek.'),tr('Leeuwenhoek kendi yaptığı merceklerle küçük canlıları gözledi.'),tr('Hastalıkların nedenini anlamanın yolu açıldı.')]});
Object.assign(ZEN,{buhar:[tr('Maden kuyularındaki suyu boşaltmak ve makine çevirmek.'),tr('Newcomen’in pompasını Watt ayrı yoğunlaştırıcıyla çok daha verimli yaptı.'),tr('Üretim artık akarsuya ve hayvan gücüne bağlı değildi.')],
fabrika:[tr('Çok sayıda işçiyi ve makineyi bir arada çalıştırmak.'),tr('Su ve buhar gücü tek binadaki yüzlerce iği döndürdü.'),tr('Mal ucuzladı; uzun çalışma saatleri ve çocuk işçiliği büyük sorun oldu.')],
demiryolu:[tr('Kömürü ve insanı hızlı taşımak.'),tr('Demir ray ile buharlı lokomotif birleştirildi.'),tr('Kentler büyüdü, saatler ortaklaştı, pazarlar birleşti.')],
komur7:[tr('Buhar makinesini besleyecek yakıt.'),tr('Derin ocaklar buharlı pompa ve havalandırmayla işletildi.'),tr('Sanayi büyüdü; hava kirliliği ve iklim değişikliğinin de başlangıcı oldu.')],
mekanik:[tr('El tezgâhından hızlı üretim.'),tr('Tezgâhlar ve torna makineleri mil ve kayışla döndürüldü.'),tr('Aynı parçadan binlerce üretmek mümkün oldu.')],
asi:[tr('Çiçek hastalığını önlemek.'),tr('Jenner inek çiçeğiyle bağışıklık sağladı; Osmanlı’daki eski çiçekleme uygulaması Avrupa’ya daha önce tanıtılmıştı.'),tr('Milyonlarca can kurtuldu; çiçek 1980’de yeryüzünden silindi.')],
okul7:[tr('Herkesin okuyup yazabilmesi.'),tr('Devletler ilköğretimi zorunlu ve yaygın yapmaya başladı.'),tr('Okuryazarlık hızla arttı.')],
borsa:[tr('Büyük girişime ortak para bulmak.'),tr('Şirketler paylarını halka sattı.'),tr('Demiryolları ve fabrikalar bu parayla kuruldu.')],
buharligemi:[tr('Rüzgâr beklemeden yol almak.'),tr('Buhar makinesi önce yan çarkı, sonra pervaneyi döndürdü.'),tr('Yolculuk süresi kısaldı ve düzenli seferler başladı.')],
gaz0:[tr('Geceyi güvenli ve aydınlık yapmak.'),tr('Kömür kapalı fırında ısıtılıp çıkan gaz borularla dağıtıldı.'),tr('Dükkânlar ve sokaklar geceleri de canlı kaldı.')],
volta:[tr('Sürekli elektrik akımı elde etmek.'),tr('Volta çinko ve bakır diskleri tuzlu suyla ıslatılmış bezle üst üste dizdi.'),tr('Elektrik deneyleri ve telgraf mümkün oldu.')],
konserve:[tr('Orduyu ve gemiyi bozulmayan yiyecekle beslemek.'),tr('Appert yiyeceği cam kavanozda kapatıp kaynattı; teneke kutu hemen ardından geldi.'),tr('Mevsim ve uzaklık sofrayı daha az belirler oldu.')],
foto:[tr('Gördüğünü olduğu gibi saklamak.'),tr('Gümüş kaplı levha ışığa tutulup kimyasalla sabitlendi.'),tr('Belgeleme, bilim ve sanat değişti.')],
dikis:[tr('Giysi dikimini hızlandırmak.'),tr('İki iplikle çalışan kilitli dikiş bulundu.'),tr('Hazır giyim doğdu.')],
dokkopru:[tr('Geniş bir açıklığı taş ve ahşapsız geçmek.'),tr('Severn Irmağı üstüne dökme demir kemer parçaları birleştirildi.'),tr('Demir, mimarinin temel malzemelerinden biri oldu.')],
metrik:[tr('Her kentte değişen ölçüleri birleştirmek.'),tr('Metre, Dünya’nın çevresinden türetildi; onlu düzen kuruldu.'),tr('Bilim ve ticaret ortak ölçü kazandı.')]});
Object.assign(ZEN,{ordu:[tr('Her an hazır, eğitimli bir savunma.'),tr('Zorunlu askerlik, kışla düzeni ve kurmaylık yaygınlaştı.'),tr('Ordular büyüdü; savaşların yıkımı da arttı.')],
bilimN:[tr('Araştırmayı kurumlaştırmak.'),tr('Laboratuvarlar, akademiler ve bilim dergileri çoğaldı.'),tr('Buluşlar rastlantıdan çıkıp planlı çalışmanın ürünü oldu.')],
sebeke:[tr('Her eve temiz su.'),tr('Basınçlı dökme demir borular ve süzme havuzları kuruldu.'),tr('Kolera ve tifo salgınları azaldı.')],
kanal:[tr('Kirli suyu evlerden uzaklaştırmak.'),tr('1858’deki büyük kokunun ardından Londra’da dev kanallar yapıldı.'),tr('Kent sağlığında en büyük adımlardan biri atıldı.')],
dinamit:[tr('Kayayı güvenle parçalamak.'),tr('Nobel, nitrogliserini gözenekli toprağa emdirerek daha güvenli hâle getirdi.'),tr('Tünel ve madencilik hızlandı; kazancıyla Nobel ödülleri kuruldu.')],
seri:[tr('Karmaşık bir ürünü ucuz üretmek.'),tr('İş küçük adımlara bölündü, ürün bant üstünde işçinin önüne geldi.'),tr('Otomobil geniş kitlelere ulaştı.')],
elektrik:[tr('Gücü uzağa taşımak.'),tr('Üreteç, trafo ve kabloyla enerji kente dağıtıldı.'),tr('Aydınlatma, motor ve haberleşme değişti.')],
telgraf:[tr('Haberi anında ulaştırmak.'),tr('Önce Mors işaretleri, sonra ses telden iletildi.'),tr('Kıtalar deniz altı kablolarıyla bağlandı.')],
celik7:[tr('Ucuz ve bol çelik.'),tr('Bessemer erimiş demirin içinden hava üfleyerek fazla karbonu yaktı.'),tr('Raylar, köprüler ve yüksek yapılar çelikle yapıldı.')],
gubre:[tr('Yorulan toprağı beslemek.'),tr('Haber havadaki azotu amonyağa bağladı, Bosch bunu sanayi ölçeğine taşıdı.'),tr('Dünya nüfusunun büyük bölümü bu sayede besleniyor; fazlası suları kirletiyor.')],
tufek:[tr('Daha hızlı ve isabetli atış.'),tr('Metal kovanlı fişek ve mekanizma bir araya geldi.'),tr('Savaş düzeni siperlere doğru değişti.')],
belediye:[tr('Büyüyen kentin ortak işlerini yürütmek.'),tr('Seçilmiş meclisler su, yol, itfaiye ve temizliği üstlendi.'),tr('Kentte yaşayanlar yönetime katıldı.')],
betonarme:[tr('Çekmeye de dayanan bir beton.'),tr('Monier betonun içine demir çubuk yerleştirdi.'),tr('Köprü, baraj ve apartmanların temel malzemesi oldu.')],
ampul:[tr('Alevsiz ve kokusuz ışık.'),tr('Swan ve Edison uzun süre yanan karbon telli ampulü geliştirdi.'),tr('Gece çalışma ve eğlence yaygınlaştı.')],
petrol:[tr('Lamba yağı ve sonra motor yakıtı.'),tr('1859’da sondajla ilk ticari kuyu açıldı; ham petrol damıtıldı.'),tr('Ulaşım ve kimya sanayisi büyüdü; iklim üzerindeki etkisi sonradan anlaşıldı.')],
motorT:[tr('Hafif ve bağımsız bir güç kaynağı.'),tr('Yakıt silindirin içinde ateşlendi; Benz üç tekerlekli taşıtını üretti.'),tr('Otomobil, traktör ve uçağın yolu açıldı.')],
sinema:[tr('Hareketi kaydedip herkese göstermek.'),tr('Film şeridi saniyede yaklaşık on altı kare oynatıldı.'),tr('Yeni bir sanat ve büyük bir eğlence dalı doğdu.')],
bisiklet:[tr('Ucuz ve özgür ulaşım.'),tr('Eşit tekerlek, zincir ve havalı lastik birleşti.'),tr('Özellikle kadınların bağımsız dolaşmasına katkı sağladı.')],
pastor:[tr('Bozulmanın ve hastalığın nedenini bulmak.'),tr('Pasteur mikropların kendiliğinden oluşmadığını deneyle gösterdi.'),tr('Süt güvenli hâle geldi; ameliyatlarda temizlik kuralı yerleşti.')],
periyodik:[tr('Elementlerin düzenini anlamak.'),tr('Mendeleyev elementleri özelliklerine göre dizdi, henüz bulunmayanlar için boşluk bıraktı.'),tr('Öngördüğü elementler sonradan bulundu.')],
gokdelen:[tr('Pahalı kent arsasında yükselmek.'),tr('Yükü duvar değil çelik iskelet taşıdı; güvenli asansör üst katları kullanışlı yaptı.'),tr('Kentlerin görünümü değişti.')],
rontgen:[tr('Bedenin içini kesmeden görmek.'),tr('Röntgen, camı ve eti geçen bilinmeyen bir ışın fark etti.'),tr('Kırık ve hastalık tanısı kolaylaştı.')],
kadinoy:[tr('Yönetimde eşit söz.'),tr('Uzun süren imza ve yürüyüşlerle yasa değişti; Türkiye’de genel seçimlerde 1934’te kabul edildi.'),tr('Demokrasi nüfusun öbür yarısını da kapsadı.')]});
Object.assign(ZEN,{balik3:[tr('Rüzgârsız havada da avlanmak.'),tr('Teknelere içten yanmalı motor takıldı.'),tr('Av arttı; zamanla aşırı avlanma sorunu doğdu.')],
zirh:[tr('Siperleri ve dikenli teli aşmak.'),tr('Paletli taşıt, zırh ve topla birleştirildi.'),tr('Kara savaşının düzeni değişti.')],
dzkuvvet:[tr('Deniz yollarını korumak.'),tr('Çelik gövdeli, türbinli büyük savaş gemileri yapıldı.'),tr('Deniz gücü yarışı dünya savaşına giden gerginliği artırdı.')],
havacilik:[tr('Uçmak.'),tr('Wright kardeşler denetimli ve motorlu ilk uçuşu yaptı; on yılda uçak yaygınlaştı.'),tr('Posta, yolculuk ve ne yazık ki savaş havaya taşındı.')],
radyo:[tr('Telsiz ses iletmek.'),tr('Marconi’nin işaretlerinden sonra 1920’lerde düzenli yayın başladı.'),tr('Haber ve müzik aynı anda milyonlara ulaştı.')],
denizalti:[tr('Görünmeden yaklaşmak.'),tr('Yüzeyde dizel, su altında elektrik motoru kullanıldı.'),tr('Deniz ticareti ve savaşı daha tehlikeli oldu.')],
siginak:[tr('Bombardımandan korunmak.'),tr('Kalın betonarme sığınaklar toprağa gömüldü.'),tr('Kentlerde sivil savunma düzeni başladı.')],
insulin:[tr('Şeker hastalarını yaşatmak.'),tr('Banting ve arkadaşları pankreastan elde ettikleri maddeyi hastaya verdi.'),tr('Ölümcül bir hastalık yaşanabilir hâle geldi.')],
penisilin:[tr('Bakteriye karşı bir ilaç.'),tr('Fleming küfün bakterileri öldürdüğünü fark etti; ilaca dönüşmesi 1940’ları buldu.'),tr('Antibiyotik çağının kapısı açıldı.')],
gorelilik:[tr('Işığın ve atomun davranışını açıklamak.'),tr('Einstein zaman ve uzayı birleştirdi; kuantum kuramı atomu betimledi.'),tr('Lazer, çip, konum uyduları ve nükleer enerji bu bilgiye dayanır.')],
traktor0:[tr('Tarlayı hayvan gücü olmadan işlemek.'),tr('Ucuz ve hafif traktör seri üretildi.'),tr('Az çiftçi çok toprak işledi; köyden kente göç hızlandı.')],
baraj0:[tr('Yakıtsız elektrik ve düzenli su.'),tr('Dev beton gövdenin arkasında biriken su türbinleri döndürdü.'),tr('Kentler ve sanayi beslendi; vadiler ve yerleşimler su altında kaldı.')],
otoyol0:[tr('Otomobile uygun hızlı yol.'),tr('Kesişmeyen, yalnız motorlu taşıtlara açık yollar yapıldı.'),tr('Kamyon taşımacılığı büyüdü.')],
cumhur:[tr('Halkın kendi kendini yönetmesi ve okuması.'),tr('Cumhuriyet 1923’te kuruldu; 1928’de yeni harfler kabul edildi ve millet mektepleri açıldı.'),tr('Okuryazarlık hızla arttı.')],
seslisin:[tr('Görüntüye ses katmak.'),tr('Ses film şeridine eşzamanlı kaydedildi.'),tr('Müzikaller doğdu, sinema en yaygın eğlence oldu.')],
sogut0:[tr('Yiyeceği evde soğuk tutmak.'),tr('Elektrikli sıkıştırıcı küçültülüp dolaba yerleştirildi.'),tr('Alışveriş ve beslenme alışkanlıkları değişti.')]});
Object.assign(ZEN,{hsavunma:[tr('Uçak saldırısını önceden görmek.'),tr('Radyo dalgalarının yankısı ölçülerek uzaktaki uçağın yeri bulundu.'),tr('Radar sonradan hava trafiği ve hava tahmininin de temeli oldu.')],
elektronik:[tr('Akımı denetlemek ve güçlendirmek.'),tr('Önce havası boşaltılmış lambalar, sonra yarı iletkenler kullanıldı.'),tr('Radyo, televizyon ve bilgisayar bu temelden doğdu.')],
bilgisayar:[tr('Uzun hesapları hızla yapmak.'),tr('Zuse, Turing, Flowers ve ENIAC ekibi elektrikli ve elektronik hesap makineleri geliştirdi.'),tr('İlk programcıların çoğu kadındı; bilgi işlem çağı başladı.')],
modsaglik:[tr('Enfeksiyonu ilaçla yenmek.'),tr('Penisilin savaş yıllarında büyük ölçekte üretildi.'),tr('Ameliyat, doğum ve yaralanma sonrası ölümler hızla azaldı.')],
roket:[tr('Atmosferin üstüne çıkmak.'),tr('Goddard sıvı yakıtlı roketi uçurdu; Almanya’da savaşta zorla çalıştırılan insanların emeğiyle büyük füzeler yapıldı.'),tr('Aynı teknik sonradan uzay yolculuğunu mümkün kıldı.')],
jet:[tr('Pervanenin hız sınırını aşmak.'),tr('Whittle ve Ohain birbirinden habersiz türbinli motoru geliştirdi.'),tr('Uzun yolculuklar saatlere indi.')],
nukleer:[tr('Atomun içindeki enerjiyi kullanmak.'),tr('Fermi’nin ekibi 1942’de denetimli zincirleme tepkimeyi başardı.'),tr('Elektrik ve tıpta kullanıldı; 1945’te Hiroşima ve Nagazaki’ye atılan bombalar yüz binlerce insanın ölümüne yol açtı.')],
sentetik:[tr('Doğada bulunmayan hafif ve ucuz malzeme.'),tr('Bakalit ilk tümüyle yapay plastikti; naylon ipeğin yerini aldı.'),tr('Hayatı kolaylaştırdı; doğada yok olmayan atık büyük bir sorun oldu.')],
transistor:[tr('Lambadan küçük, dayanıklı ve az ısınan parça.'),tr('Bardeen, Brattain ve Shockley yarı iletkenle akımı denetledi.'),tr('Bugünkü çiplerde milyarlarcası bulunur.')],
bmhak:[tr('Yeni bir dünya savaşını önlemek.'),tr('Savaşın ardından devletler ortak bir örgüt kurdu; 1948’de İnsan Hakları Evrensel Bildirgesi kabul edildi.'),tr('Barış, sağlık ve çocuk hakları için ortak kurumlar oluştu.')],
mikrodal:[tr('Yemeği hızla ısıtmak.'),tr('Spencer radar lambasının yanında cebindeki çikolatanın eridiğini fark etti.'),tr('Mutfakta süre dakikalara indi.')],
helikop:[tr('Pist olmadan inip kalkmak.'),tr('Dönen kanatlar hem kaldırma hem yönlendirme sağladı.'),tr('Arama kurtarma ve ambulans hizmeti hızlandı.')],
prefab:[tr('Savaşta yıkılan kentlere hızla konut yapmak.'),tr('Duvar ve döşemeler fabrikada hazırlanıp yerinde birleştirildi.'),tr('Milyonlarca insan kısa sürede eve kavuştu.')],
diyaliz:[tr('Böbreği çalışmayan hastayı yaşatmak.'),tr('Kolff kıt malzemeyle, dönen bir tambur üstünde kanı süzen aygıt yaptı.'),tr('Yapay organ düşüncesinin ilk başarısı oldu.')],
melezt:[tr('Aynı tarladan daha çok ürün.'),tr('Farklı soylar bilinçli olarak eşleştirildi.'),tr('Verim arttı; çiftçi her yıl tohum satın almaya bağımlı hâle geldi.')]});
Object.assign(ZEN,{adasefer:[tr('Denizaşırı yardım ve savunma.'),tr('Gemi, uçak ve kara birlikleri tek planla birlikte çalıştı.'),tr('Afet yardımı ve barış gücü görevlerinde de kullanıldı.')],
modtarim:[tr('Hızla artan nüfusu beslemek.'),tr('Kısa boylu verimli buğday, sulama ve gübre birlikte uygulandı.'),tr('Büyük kıtlıklar önlendi; su ve ilaç kullanımı da arttı.')],
otomasyon:[tr('Tehlikeli ve tekrarlı işi makineye bırakmak.'),tr('Programlanabilir ilk robot kol otomobil fabrikasında çalıştı.'),tr('Üretim hızlandı, iş türleri değişti.')],
muhendis:[tr('Daha uzun köprü, daha yüksek yapı.'),tr('Bilgisayarla hesap ve yeni çelikler kullanıldı.'),tr('Deprem ve rüzgâra dayanıklı tasarım gelişti.')],
ulasim8:[tr('Artan otomobil trafiğini taşımak.'),tr('Kentler arası kesintisiz otoyol ağları kuruldu.'),tr('Banliyöler büyüdü, kamyon taşımacılığı öne geçti.')],
soguk:[tr('Yiyeceği tarladan sofraya soğuk ulaştırmak.'),tr('Soğutmalı kamyon, depo ve reyon birbirine bağlandı.'),tr('Mevsim dışı taze ürün sıradanlaştı.')],
lojistik8:[tr('Limanda günler süren yüklemeyi kısaltmak.'),tr('McLean bütün taşıtlara uyan standart kutuyu kullandı.'),tr('Taşıma çok ucuzladı, küresel ticaret büyüdü.')],
modordu:[tr('Caydırıcı ve hareketli bir güç.'),tr('Elektronik haberleşme ve güdümlü sistemler birliklere girdi.'),tr('İki kutuplu gerginlik kırk yıl sürdü.')],
uydu:[tr('Dünya’yı yukarıdan görmek ve haberleşmek.'),tr('Sputnik 1957’de yörüngeye oturdu; sinyali bütün dünyada duyuldu.'),tr('Hava tahmini, yayın ve konum bulma mümkün oldu.')],
istasyon:[tr('Uzayda uzun süre yaşamayı öğrenmek.'),tr('Salyut, Skylab ve Mir’de mürettebat aylarca kaldı.'),tr('Tıp ve malzeme deneyleri yapıldı; ülkeler birlikte çalıştı.')],
televizyon:[tr('Görüntüyü eve getirmek.'),tr('Elektron demetiyle çizilen görüntü radyo dalgasıyla yayımlandı.'),tr('Haber, spor ve reklam herkesin ortak gündemi oldu.')],
mikrocip:[tr('Binlerce parçayı tek parçada toplamak.'),tr('Kilby ve Noyce devreyi tek yarı iletken üstünde yaptı.'),tr('Bilgisayar masaya, sonra cebe sığdı.')],
helikopter:[tr('Yolsuz araziye hızla ulaşmak.'),tr('Türbinli motor helikopteri güçlendirdi.'),tr('Taşıma, kurtarma ve ateş söndürmede vazgeçilmez oldu.')],
fuzeS:[tr('Uzaktan gelen saldırıyı erken fark etmek.'),tr('Büyük radarlar ve kızılötesi uydular birbirine bağlandı.'),tr('Yanlış alarmlar, denetim ve anlaşmaların önemini gösterdi.')],
aya:[tr('Başka bir gök cismine ayak basmak.'),tr('Yaklaşık 400 bin kişinin emeğiyle üç kademeli dev roket ve iniş aracı yapıldı; Armstrong ile Aldrin Ay’da yürüdü.'),tr('Dünya’nın uzaydan görünüşü çevre bilincini de güçlendirdi.')],
lazer:[tr('Tek renkli, dağılmayan ışık.'),tr('Maiman yakut çubukla ilk lazeri çalıştırdı.'),tr('Ameliyat, haberleşme, ölçüm ve barkod okumada kullanıldı.')],
kalpnak:[tr('İşlevini yitiren organı yenilemek.'),tr('Önce tek yumurta ikizleri arasında böbrek, sonra kalp nakledildi.'),tr('Bağışıklığı baskılayan ilaçlarla nakil yaygınlaştı.')],
cevre:[tr('Kirlenen hava, su ve toprağı korumak.'),tr('Birleşmiş Milletler çevre konferansı toplandı; ozon tabakasını incelten gazlar 1987’de sınırlandı.'),tr('Ozon tabakası bugün yavaş yavaş iyileşiyor.')],
hizlitren:[tr('Kalabalık kentleri hızlı ve güvenli bağlamak.'),tr('Yalnız bu trene ayrılmış düz hat yapıldı.'),tr('Uçağa ve otomobile güçlü bir seçenek doğdu.')],
asmakop:[tr('Geniş suyu ayaksız geçmek.'),tr('Yol, iki kule arasına gerilen çelik kablolara asıldı.'),tr('Boğaziçi Köprüsü Asya ile Avrupa’yı kara yoluyla bağladı.')],
kisiselb:[tr('Bilgisayarı eve ve masaya getirmek.'),tr('Tek yongalı işlemciyle hazır bilgisayarlar satışa çıktı.'),tr('Yazı, oyun ve hesap herkesin elinin altına geldi.')]});
Object.assign(ZEN,{tekno:[tr('Daha küçük, hızlı ve ucuz aygıtlar.'),tr('Araştırma merkezleri, üniversiteler ve fabrikalar aynı bölgelerde toplandı.'),tr('Yazılım ve çip üretimi ekonominin ana kollarından oldu.')],
internet:[tr('Uzak bilgisayarların ortak dilde konuşması.'),tr('ARPANET ağı büyüdü; Berners-Lee 1991’de Web’i herkese açtı.'),tr('Bilgiye erişim, iş ve iletişim kökten değişti.')],
katilim:[tr('Kararlarda halkın da söz sahibi olması.'),tr('Kent meclisleri ve katılımcı bütçe uygulamaları yayıldı.'),tr('Yerel hizmetler ihtiyaca daha iyi uydu.')],
eticaret:[tr('Mağazaya gitmeden alışveriş.'),tr('Güvenli ödeme ve kargo ağı Web sitelerine bağlandı.'),tr('Küçük üretici uzak alıcıya ulaştı.')],
gps:[tr('Yerini her yerde kesin bilmek.'),tr('Yörüngedeki uyduların saat sinyalleri karşılaştırıldı.'),tr('Yol bulma, tarım, kurtarma ve taşımacılık kolaylaştı.')],
ceptel:[tr('Yürürken de konuşabilmek.'),tr('Bölge küçük hücrelere ayrıldı; 1973’te ilk elde taşınan telefonla arama yapıldı.'),tr('2000’lerde dünyanın çoğuna ulaştı; kısa mesaj günlük dil oldu.')],
veriM:[tr('Artan Web trafiğini kesintisiz karşılamak.'),tr('Binlerce sunucu, yedek enerjili ve soğutmalı salonlarda toplandı.'),tr('Bulut hizmetlerinin temeli atıldı; enerji tüketimi de büyüdü.')],
iha:[tr('Tehlikeli bölgeyi pilot riske girmeden görmek.'),tr('Uydu bağlantısı ve hafif algılayıcılar pilotsuz uçaklara kondu.'),tr('Keşfin yanında harita, tarım ve afet işlerinde kullanıldı.')],
wifi:[tr('Kablosuz bağlanmak.'),tr('Ortak radyo standardı kabul edildi; sinyal yankısını temizleyen yöntemler geliştirildi.'),tr('Ev, okul ve kahvelerde internet kablodan kurtuldu.')],
aramot:[tr('Milyonlarca sayfada aradığını bulmak.'),tr('Sayfalar otomatik tarandı ve birbirine verdikleri bağlantılara göre sıralandı.'),tr('Bilgi aramak saniyelere indi.')],
sosyalag:[tr('Tanıdıklarla çevrim içi bağ kurmak.'),tr('Kişisel sayfalar arkadaş listeleriyle birleşti.'),tr('Haberleşme hızlandı; gizlilik ve yanlış bilgi yeni sorunlar oldu.')],
acikk:[tr('Yazılımı birlikte geliştirmek.'),tr('Torvalds 1991’de çekirdeğini paylaştı; gönüllüler dünyanın her yerinden katkı verdi.'),tr('Bugün sunucuların ve telefonların çoğu bu temelde çalışır.')],
genom:[tr('Kalıtımın bütün harflerini okumak.'),tr('Uluslararası ortaklık yaklaşık üç milyar harflik diziyi 2003’te büyük ölçüde tamamladı.'),tr('Hastalık araştırmaları ve kişiye özel tedavinin yolu açıldı.')],
uuis:[tr('Uzayda sürekli ve ortak bir laboratuvar.'),tr('Parçalar ayrı ayrı fırlatılıp yörüngede birleştirildi.'),tr('2000’den beri kesintisiz insan yaşıyor.')],
hibrit:[tr('Daha az yakıt ve daha temiz hava.'),tr('Benzinli motor, elektrik motoru ve frende dolan batarya birlikte kullanıldı.'),tr('Elektrikli otomobile geçişin ilk adımı oldu.')]});
Object.assign(ZEN,{yenienerji:[tr('Tükenen ve kirleten yakıtlara seçenek.'),tr('Güneş pili ve rüzgâr türbini seri üretimle on yılda çok ucuzladı.'),tr('Birçok yerde en ucuz yeni elektrik kaynağı oldu.')],
robotik:[tr('İnsanla yan yana çalışan makine.'),tr('Algılayıcılar ve hafif kollarla güvenli iş birliği robotları yapıldı.'),tr('Depo, ameliyat ve montaj işlerine girdi.')],
akillitel:[tr('Bilgisayarı cepte taşımak.'),tr('Dokunmatik ekran, internet ve uygulama mağazası tek aygıtta birleşti.'),tr('Fotoğraf, harita, banka ve haber tek elde toplandı.')],
bulut:[tr('Herkesin güçlü bilgisayara erişebilmesi.'),tr('Veri merkezleri saatlik kiralanır hâle geldi; dev veri kümeleri birlikte işlendi.'),tr('Küçük ekipler bile dünya çapında hizmet kurabildi.')],
earacT:[tr('Egzozsuz ulaşım.'),tr('Lityum iyon pil ucuzladı, menzil yüzlerce kilometreye çıktı.'),tr('Şehir havası ve petrol bağımlılığı için umut oldu; pil madenciliği yeni sorular getirdi.')],
ucd:[tr('Kalıp yapmadan parça üretmek.'),tr('Malzeme ince katmanlar hâlinde üst üste serildi; patentler bitince ucuzladı.'),tr('Protez, yedek parça ve model yapımı kolaylaştı.')],
derin:[tr('Bilgisayarın görüntü ve sesi tanıması.'),tr('Çok katmanlı sinir ağları 2012’de resim tanıma yarışını açık ara kazandı.'),tr('Çeviri, konuşma tanıma ve sağlık görüntülerinde kullanıldı.')],
akilsaat:[tr('Sağlığı gün boyu izlemek.'),tr('Nabız ve hareket algılayıcıları bileğe sığdırıldı.'),tr('Düzensiz kalp atışı erken fark edilebildi.')],
kutledal:[tr('Einstein’ın 1916’daki öngörüsünü sınamak.'),tr('Kilometrelerce uzunlukta lazer kollar, iki kara deliğin birleşmesinden gelen titreşimi ölçtü.'),tr('Evreni dinlemenin yeni bir yolu açıldı.')],
gerirok:[tr('Uzaya gitmeyi ucuzlatmak.'),tr('Roketin ilk kademesi motoruyla yavaşlayıp dik indi ve yeniden uçtu.'),tr('Fırlatma maliyeti düştü, uydu sayısı hızla arttı.')],
akilseh:[tr('Kalabalık kenti verimli yönetmek.'),tr('Trafik, su ve aydınlatma algılayıcılarla ortak bir merkeze bağlandı.'),tr('Tasarruf sağlandı; kişisel verilerin korunması önem kazandı.')],
dronT:[tr('Büyük tarlayı yakından izlemek.'),tr('Kameralı dronlar hastalıklı ve susuz bölgeleri haritaladı.'),tr('Su ve ilaç yalnız gereken yere verildi.')],
mobilod:[tr('Nakitsiz ve bankasız ödeme.'),tr('Kenya’da kısa mesajla para gönderme, sonra telefonla temassız ödeme yayıldı.'),tr('Banka şubesi olmayan yerlerde de ticaret kolaylaştı.')],
parisik:[tr('Isınan dünyayı sınırlamak.'),tr('196 taraf ısınmayı 2 derecenin çok altında tutma hedefinde anlaştı.'),tr('Ülkeler düzenli olarak salım hedefi açıklamaya başladı.')]});
Object.assign(ZEN,{uretkenyz:[tr('Yazı, resim ve kodu bilgisayarla birlikte üretmek.'),tr('Dev metin yığınlarıyla eğitilen büyük modeller soruları yanıtlamayı öğrendi.'),tr('Eğitim ve iş yaşamı hızla değişti; doğruluk, telif ve iş kaygıları tartışıldı.')],
ilericip:[tr('Aynı alana daha çok devre sığdırmak.'),tr('Aşırı morötesi ışıkla birkaç nanometrelik desenler basıldı.'),tr('Yapay zekâ ve telefonlar hızlandı; üretim birkaç ülkede toplandı.')],
batarya:[tr('Daha uzun menzil, daha ucuz depolama.'),tr('Yeni katot karışımları ve dev fabrikalar maliyeti düşürdü.'),tr('Güneş ve rüzgâr elektriği geceye saklanabildi.')],
otofabrika:[tr('Hatasız ve esnek üretim.'),tr('Kameralar, robotlar ve yapay zekâ üretim hattını birlikte izledi.'),tr('Arıza önceden görüldü, enerji tasarrufu sağlandı.')],
biyotek:[tr('Yeni hastalıklara hızla aşı bulmak.'),tr('Onlarca yıllık mRNA araştırması salgında bir yıldan kısa sürede aşıya dönüştü; CRISPR ile gen düzeltme tedavisi onaylandı.'),tr('Milyonlarca hayat kurtuldu; kanser aşısı denemeleri başladı.')],
kuantum0:[tr('Bugünkü bilgisayarın zorlandığı hesaplar.'),tr('Mutlak sıfıra yakın soğutulan kübitlerle deneysel makineler yapıldı.'),tr('Henüz deney aşamasında; hata düzeltme en büyük engel.')],
protein:[tr('Yaşamın yapı taşlarının biçimini bilmek.'),tr('Yapay zekâ, amino asit diziliminden üç boyutlu biçimi tahmin etti.'),tr('200 milyondan fazla protein tahmini açıldı; çalışma 2024 Nobel Kimya Ödülü’nü paylaştı.')],
webbT:[tr('Evrenin ilk gökadalarını görmek.'),tr('Altın kaplı 18 parçalı ayna, Dünya’dan 1,5 milyon km uzakta açıldı.'),tr('Çok uzak gökadalar ve öte gezegen atmosferleri incelendi.')],
fuzyonD:[tr('Güneş’in enerjisini yeryüzünde denemek.'),tr('192 lazer küçük bir yakıt topunu sıkıştırdı; çıkan enerji hedefe verilen lazer enerjisini aştı.'),tr('Santral için hâlâ uzun yol var, ama ilke kanıtlandı.')],
insansi:[tr('İnsan için yapılmış yerlerde çalışabilen makine.'),tr('Hafif motorlar ve yapay zekâ ile iki ayaklı robotlar denendi.'),tr('Fabrikalarda ilk deneme görevleri başladı; yetenekleri hâlâ sınırlı.')],
surucusuz:[tr('Daha güvenli ve kesintisiz ulaşım.'),tr('Kamera, radar ve lazer tarayıcı verisi anlık birleştirildi.'),tr('Bazı kentlerde sürücüsüz taksi hizmeti açıldı.')],
uyduint:[tr('Kablonun ulaşmadığı yere internet.'),tr('Alçak yörüngeye binlerce küçük uydu yerleştirildi.'),tr('Kırsalda ve afette bağlantı sağlandı; gökbilimciler gökyüzü kirliliğine dikkat çekti.')],
aykutup:[tr('Ay’daki su buzunu araştırmak.'),tr('Hindistan’ın aracı güney kutbuna yakın bölgeye ilk yumuşak inişi yaptı.'),tr('Gelecekteki üsler için su ve kaynak bilgisi toplandı.')],
yzyasa:[tr('Güçlü yazılımların güvenli kullanılması.'),tr('Uygulamalar risk düzeyine göre sınıflandırıldı.'),tr('Yapay zekâ için ilk kapsamlı yasal çerçeve oluştu.')]});
Object.assign(ZEN,{yz:[tr('Karmaşık işleri baştan sona kendi yürüten sistemler.'),tr('Öngörü: Planlama yapan yapay zekâ, robotlar ve algılayıcılarla birleşir; insan denetimi sürer.'),tr('Bilim ve üretim hızlanır; güvenlik ve sorumluluk kuralları belirleyici olur.')],
ilerirobot:[tr('Dağınık ve değişken ortamda çalışmak.'),tr('Öngörü: Dokunma algılı eller ve öğrenen denetim yazılımı yaygınlaşır.'),tr('Bakım, kurtarma ve yaşlı desteğinde robotlar görev alır.')],
akilli:[tr('Değişken güneş ve rüzgârı dengelemek.'),tr('Öngörü: Ev, araç ve santral pilleri tek ağda alışveriş yapar.'),tr('Kesintiler azalır, fatura düşer.')],
robotisci:[tr('Ağır ve tehlikeli işleri devretmek.'),tr('Öngörü: Aynı robot yazılım değiştirerek farklı işler öğrenir.'),tr('İnsanlar yaratıcı ve bakım işlerine yönelir; gelir paylaşımı tartışılır.')],
ototarim:[tr('Azalan çiftçi, artan nüfus.'),tr('Sürücüsüz traktör ve ot ayıklayan robot örnekleri çalışıyor; öngörü, bunların bütün tarlayı üstlenmesi.'),tr('Su, ilaç ve yakıt tasarrufu sağlanır.')],
dijitalikiz:[tr('Kararı uygulamadan önce denemek.'),tr('Kentin algılayıcı verisi üç boyutlu sayısal kopyaya akar; ilk pilotlar kuruldu.'),tr('Sel, trafik ve deprem hazırlığı önceden sınanır.')],
havataksiT:[tr('Kent içinde trafiğin üstünden geçmek.'),tr('Dikey kalkan elektrikli araçların deneme uçuşları sürüyor.'),tr('Öngörü: Kısa yolculuk ve acil sağlık taşımacılığı yapılır.')],
otogemi:[tr('Güvenli ve az yakıtlı deniz taşımacılığı.'),tr('Kısa kıyı hatlarında ilk sürücüsüz yük gemileri denendi.'),tr('Öngörü: Uzun hatlarda az mürettebatlı filolar çalışır.')],
aykamp:[tr('Dünya dışında uzun süre yaşamayı öğrenmek.'),tr('Öngörü: Güney kutbundaki su buzu ve sürekli güneş alan tepeler kullanılır.'),tr('Daha uzak yolculukların hazırlık üssü olur.')],
sesceviri:[tr('Dil bilmeden konuşabilmek.'),tr('Konuşma tanıma, çeviri ve ses üretimi tek kulaklıkta birleşir; ilk örnekleri satışta.'),tr('Öngörü: Gecikme kaybolur, küçük diller de desteklenir.')],
karbon0:[tr('Havada birikmiş karbondioksiti azaltmak.'),tr('Dev vantilatörler havayı süzgeçten geçirir, gaz yer altında taşa dönüşür.'),tr('Bugün pahalı ve küçük ölçekli; öngörü, ucuzlayıp yaygınlaşması.')],
kulturet:[tr('Hayvan kesmeden et üretmek.'),tr('Hücreler besin sıvısında çoğaltılır; 2020’de ilk satış izni verildi.'),tr('Öngörü: Maliyet düşerse otlak ve su ihtiyacı azalır.')],
erkentes:[tr('Hastalığı belirti vermeden yakalamak.'),tr('Görüntü ve bileklik verisi yapay zekâyla birlikte yorumlanır.'),tr('Öngörü: Tedavi erken başlar; son karar hekimde kalır.')]});
Object.assign(ZEN,{genetik:[tr('Kalıtsal hastalığı kökünden düzeltmek.'),tr('CRISPR ile ilk hastalar iyileşti; öngörü, tedavinin ucuzlayıp yaygınlaşması.'),tr('Nadir hastalıklar azalır; embriyo düzenleme sıkı etik kurallara bağlanır.')],
nano:[tr('Hafif ama çelikten sağlam malzeme.'),tr('Grafen ve karbon tüpler laboratuvarda üretiliyor; öngörü, büyük ölçekli üretim.'),tr('Araç, yapı ve tıbbi iskeletler hafifler.')],
dikeytarim:[tr('Kent içinde az suyla taze ürün.'),tr('Raflı ve ışıklı küçük tesisler çalışıyor; enerji gideri yüksek.'),tr('Öngörü: Ucuz temiz enerjiyle kuleler kenti besler.')],
organ:[tr('Nakil bekleyen hastalara organ.'),tr('Deri ve mesane dokusu üretildi, küçük kalp modelleri basıldı.'),tr('Öngörü: Hastanın kendi hücresinden tam organ üretilir.')],
sukur:[tr('Yerleşimi uzaktan gelen tehlikeden korumak.'),tr('Kurgu: Işık ve plazma perdesi gelen cismi durdurur.'),tr('Bugünkü fizikle böyle bir kalkan bilinmiyor; oyunda soyut bir savunma puanıdır.')],
plazma:[tr('Füzyonu aralıksız sürdürmek.'),tr('Güçlü mıknatıs halkaları plazmayı duvara değdirmeden tutar.'),tr('Öngörü: Dakikalar saatlere çıkar, ilk deneme santralleri kurulur.')],
genyas:[tr('Uzun değil, sağlıklı yaşamak.'),tr('Yaşlanan hücreleri temizleyen ilaçlar hayvanlarda deneniyor.'),tr('Öngörü: Yaşa bağlı hastalıklar gecikir; emeklilik ve bakım düzeni değişir.')],
beyinb:[tr('Konuşamayan ve hareket edemeyenlere ses olmak.'),tr('İlk hastalar düşünceyle imleç oynatıp yazı yazdı.'),tr('Öngörü: Ameliyatsız aygıtlar gelişir; düşünce gizliliği yasayla korunur.')],
yosun:[tr('Petrol yerine büyüyen ham madde.'),tr('Yosun karbondioksitle beslenir, yağından yakıt ve plastik yapılır.'),tr('Öngörü: Maliyet düşerse uçak yakıtı ve ambalajda kullanılır.')],
mercan:[tr('Yitirilen yaşam alanlarını geri kazanmak.'),tr('Dronla tohum atma ve ısıya dayanıklı mercan yetiştirme denendi.'),tr('Öngörü: Büyük alanlar onarılır; en etkili yol yine ısınmayı durdurmaktır.')],
ustunil:[tr('Elektriği kayıpsız taşımak.'),tr('Kurgu: Bugün bilinen üstün iletkenler ya çok soğukta ya çok yüksek basınçta çalışıyor.'),tr('Bulunursa şebeke, tren ve füzyon mıknatısları ucuzlar.')],
biyobina:[tr('Kendi kendine gelişen, karbon tutan yapı.'),tr('Mantar kökünden tuğla ve çatlağını kapatan bakterili beton denendi.'),tr('Öngörü: Duvarlar havayı süzer, atık azalır.')],
marsyol:[tr('Başka bir gezegene ilk adım.'),tr('Robotlar 1970’lerden beri iniyor; insan için ışınım ve yakıt sorunu çözülmeli.'),tr('Öngörü: Yolculuk gidiş dönüş iki yıldan uzun sürer.')]});
Object.assign(ZEN,{megakule:[tr('Yayılan kentin toprağı yutması.'),tr('Kurgu: Ev, okul, tarla ve iş yeri tek dev kulede toplanır.'),tr('Doğaya yer açılır; bugün maliyet, rüzgâr ve kaçış yolları çözülmüş değil.')],
onaranyapi:[tr('Bakımı zor köprü ve kuleler.'),tr('Çatlağı suyla kapatan bakterili beton deneniyor.'),tr('Öngörü: Yapı hasarını algılar ve kendi kapatır; ömrü uzar.')],
ekosistem:[tr('Kapalı ortamda hava, su ve besin döngüsü.'),tr('1990’larda büyük bir kapalı sera iki yıl denendi, oksijen dengesi zor kuruldu.'),tr('Öngörü: Çöl kentleri ve uzay üsleri kendi doğasını taşır.')],
vakumtren:[tr('Uçak hızında, gürültüsüz kara yolculuğu.'),tr('Havası azaltılmış tüpte mıknatısla yürüyen kapsüller kısa hatlarda denendi.'),tr('Öngörü: Kentler arası uçuşların yerini alır; güvenlik ve maliyet en büyük engel.')],
iklimdz:[tr('Bozulan iklimi güvenli sınırlara döndürmek.'),tr('Öngörü: Salım durur, orman ve denizler onarılır, havadaki fazla karbon geri alınır.'),tr('Yağış düzeni yavaşça toparlanır.')],
dongu:[tr('Biten ham madde ve biriken çöp.'),tr('Öngörü: Ürünler sökülmek üzere tasarlanır, robotlar her parçayı ayırır.'),tr('Madene ve çöplüğe duyulan ihtiyaç azalır.')],
denizs:[tr('Yükselen deniz ve kalabalık kıyılar.'),tr('Yüzen ev ve okullar kullanılıyor; büyük platform tasarımları deneniyor.'),tr('Öngörü: Kendi enerjisini ve suyunu üreten mahalleler kurulur.')],
temelg:[tr('Robotların ürettiği zenginliği paylaşmak.'),tr('Birçok ülkede küçük gruplarla denendi, sonuçlar tartışılıyor.'),tr('Öngörü: Herkes temel ihtiyacını karşılar, iş seçimi özgürleşir.')],
evhast:[tr('Uzak ve yaşlı hastalara anında bakım.'),tr('Öngörü: Robot muayene eder, uzman hekim uzaktan karar verir.'),tr('Hastane yalnız ağır durumlara kalır.')],
yzlab:[tr('Binlerce deneyi hızla denemek.'),tr('Yapay zekâ deneyi tasarlar, robot kol uygular; ilk örnekler malzeme arıyor.'),tr('Öngörü: Keşif süresi yıllardan günlere iner.')],
uzayas:[tr('Yörüngeye roketsiz çıkmak.'),tr('Kurgu: Ekvatordan yörünge ötesine uzanan halata tırmanan kabinler.'),tr('Bilinen hiçbir malzeme bu uzunlukta yeterince üretilemedi.')]});
Object.assign(ZEN,{aysehri:[tr('Dünya dışında kalıcı bir yurt.'),tr('Kurgu: Lav tünellerine ve toprak örtülü kubbelere binlerce kişi yerleşir.'),tr('Düşük kütleçekim, ışınım ve kapalı yaşam yeni bir kültür doğurur.')],
yorungefab:[tr('Dünya’da yapılamayan kusursuz malzemeler.'),tr('İstasyonlarda kristal, lif ve doku denemeleri yapıldı.'),tr('Öngörü: Ağırlıksız ortamda ilaç ve ışık lifi üretimi yaygınlaşır.')],
helyumm:[tr('Füzyon için temiz yakıt aramak.'),tr('Kurgu: Kazıcılar Ay toprağını ısıtıp içindeki az miktarda gazı ayırır.'),tr('Toprakta milyarda birkaç parça bulunduğu için dev alanlar işlenir.')],
gunesuyT:[tr('Gecesi ve bulutu olmayan güneş.'),tr('2023’te yörüngeden Dünya’ya çok küçük bir güç kablosuz gönderildi.'),tr('Öngörü: Fırlatma çok ucuzlarsa dev paneller kentlere enerji yollar.')],
uzotelT:[tr('Dünya’yı uzaydan görme isteği.'),tr('İlk kısa ve pahalı özel yolculuklar yapıldı.'),tr('Öngörü: Dönen istasyonlarda tatil mümkün olur; çevre etkisi tartışılır.')],
goktasT:[tr('Yıkıcı bir çarpmayı önlemek.'),tr('2022’de bir uzay aracı küçük bir gök taşına çarpıp yörüngesini ölçülebilir biçimde değiştirdi.'),tr('Öngörü: Sürekli gözlem ve hazır bekleyen saptırıcılar kurulur.')],
lazhab:[tr('Uzaktan hızlı veri almak.'),tr('2023’te milyonlarca kilometre öteden lazerle görüntü gönderildi.'),tr('Öngörü: Mars yerleşimleri görüntü ve arşive erişir; dakikalar süren gecikme ise aşılamaz.')],
marssera:[tr('Mars’ta taze besin.'),tr('Kurgu: Zehirli tuzlardan arıtılan toprakta, basınçlı kubbelerde ürün yetişir.'),tr('Yerleşke Dünya’dan gelen erzaka daha az bağımlı olur.')],
marsus:[tr('İnsanlığın ikinci evi.'),tr('Kurgu: Buzdan su, havadan oksijen üretilir; yapılar yerel topraktan basılır.'),tr('Kendi kendine yeten ilk gezegen dışı topluluk doğar.')],
uzayhek:[tr('Ağırlıksızlıkta eriyen kas ve kemik.'),tr('İstasyon görevlerinde egzersiz ve beslenme düzenleri geliştirildi.'),tr('Öngörü: Yapay kütleçekim ve basılan dokular uzun yolculuğu güvenli kılar.')],
uzayhuk:[tr('Uzayın paylaşımında barış.'),tr('1967 antlaşması gök cisimlerinin hiçbir ülkeye ait olamayacağını kabul etti.'),tr('Öngörü: Maden, çöp ve yerleşim için ortak kurallar yazılır.')]});
Object.assign(ZEN,{uzaymaden:[tr('Dünya’da az bulunan metaller.'),tr('2020 ve 2023’te göktaşı örnekleri Dünya’ya getirildi.'),tr('Kurgu: Robotlar göktaşını yakalar, metali yörüngede ayırır.')],
gezegen:[tr('Komşu dünyaları yerinde tanımak.'),tr('Robot araçlar 1970’lerden beri Venüs ve Mars’a iniyor.'),tr('Öngörü: İnsanlı ve robotlu ekipler birlikte çalışır.')],
fuzyonE:[tr('Sınırsız sayılabilecek temiz enerji.'),tr('2022’de deneyde ilk kez net kazanç görüldü.'),tr('Öngörü: Santraller kentleri ve gemileri besler.')],
koloni:[tr('Tek gezegene bağlı kalmamak.'),tr('Kurgu: Mars, Ay ve buzlu uydularda kendi okulu ve meclisi olan kentler kurulur.'),tr('Ortak kültür, yeni bayramlar ve yeni ağızlar doğar.')],
kuantum:[tr('En küçük ölçekte doğanın dilini kullanmak.'),tr('Laboratuvarda erken bilgisayarlar ve hassas saatler yapıldı.'),tr('Öngörü: Yeni malzeme ve ilaçlar benzetimle bulunur; haberleşme ışık hızını aşamaz.')],
terraT:[tr('Cansız bir dünyayı yaşanır kılmak.'),tr('Kurgu: Önce kubbe altında, sonra vadilerde hava kalınlaştırılır, yosun yayılır.'),tr('Yüzyıllar sürer; var olabilecek yerel yaşamı koruma kuralı konur.')],
okyanusb:[tr('Buzun altında yaşam aramak.'),tr('Jüpiter’in uydularına giden iki araç 2023 ve 2024’te yola çıktı.'),tr('Öngörü: Buzu eriterek inen robotlar okyanusu inceler.')],
nukitki:[tr('Aylar süren yolculuğu kısaltmak.'),tr('1960’larda nükleer roket motorları yerde denendi.'),tr('Öngörü: Güvenli yörüngede çalıştırılan motorlarla Mars yolu yarıya iner.')],
soguyku:[tr('Uzun yolculukta az hava ve besin harcamak.'),tr('Hekimlikte kısa süreli soğutma kullanılıyor.'),tr('Kurgu: Yolcular aylarca derin uykuda tutulur ve sağlıkla uyanır.')],
gezbirlik:[tr('Uzak yerleşimlerle barış içinde yaşamak.'),tr('Kurgu: Her dünyanın temsilcisi olan ortak bir meclis kurulur.'),tr('Hava, su ve enerji hakkı temel hak sayılır.')],
gezticaret:[tr('Dünyalar arasında değiş tokuş.'),tr('Kurgu: Yük gemileri gezegenlerin yakınlaştığı dönemleri bekleyerek yol alır.'),tr('Mars seramiği, uydu buzu ve göktaşı metali pazara gelir.')],
cogfab:[tr('Uzakta her parçayı yerinde üretmek.'),tr('Kurgu: Küçük bir fabrika önce kendi parçalarını, sonra yeni fabrikayı basar.'),tr('Koloniler hızla büyür; çoğalmayı durduran güvenlik kilidi şarttır.')],
yapcekim:[tr('Ağırlıksızlığın bedene zararını önlemek.'),tr('Dönen odalarda insanlı yer denemeleri yapıldı.'),tr('Öngörü: Dev halkalar dönerek ağırlık hissi verir.')]});
Object.assign(ZEN,{seyir:[tr('En yakın yıldız bile dört ışık yılı uzakta.'),tr('Kurgu: Antimadde ve füzyon birlikte kullanılarak ışığın onda birine yaklaşan gemiler yapılır.'),tr('Yolculuk onlarca yıl sürer; giden bir daha aynı dünyaya dönmez.')],
antimT:[tr('Bilinen en yoğun yakıt.'),tr('Hızlandırıcılarda yalnız atom ölçeğinde üretildi ve mıknatısla saklandı.'),tr('Kurgu: Uzayda kurulan dev tesisler gram gram antimadde biriktirir.')],
isikyel:[tr('Yakıt taşımadan hızlanmak.'),tr('2010’da bir uzay aracı Güneş ışığıyla itilen yelkenini açtı.'),tr('Öngörü: Lazerle itilen minik sondalar yakın yıldızlara yollanır.')],
kusakg:[tr('Bir ömre sığmayan yolculuk.'),tr('Kurgu: Dönen dev silindirlerde doğan kuşaklar yolu tamamlar.'),tr('Kapalı bir toplumun dili, töresi ve özgürlüğü yeni sorular doğurur.')],
otegez:[tr('Gidilecek dünyayı seçmek.'),tr('İlk öte gezegenler 1990’larda bulundu; bugün binlercesi biliniyor.'),tr('Öngörü: Atmosferlerinde yaşam izi aranır, yakın yıldızların atlası çıkarılır.')],
derinag:[tr('Işık yılı uzaktakilerle bağ kurmak.'),tr('Lazerle uzak haberleşme denendi; kuantum yöntemler şifreyi güçlendiriyor.'),tr('Hiçbir yöntem ışıktan hızlı haber taşıyamaz; yanıt yıllar sonra gelir.')],
hucreyen:[tr('Uzun yolda sağlıklı kalmak.'),tr('Kurgu: Yıpranan dokular düzenli olarak yenilenir.'),tr('Ömür uzadıkça aile, iş ve nüfus düzeni baştan düşünülür.')],
kapalit:[tr('Dışarıdan hiçbir şey almadan beslenmek.'),tr('Uzay istasyonunda marul, biber ve buğday yetiştirildi.'),tr('Öngörü: Su, hava ve atık tam bir döngüye girer.')],
gemihuk:[tr('Yolculuğu seçmeden doğanların hakkı.'),tr('Kurgu: Gemide doğan herkes okul, iş ve yönetimde eşit söz sahibi olur.'),tr('Yön değiştirme kararı ancak ortak oyla alınır.')],
yzkaptan:[tr('Onlarca yıl uyanık kalacak bir kaptan.'),tr('Kurgu: Gemiyi yapay zekâ yönetir, önemli kararları uyandırılan kurul verir.'),tr('Güven, açık kayıt ve denetimle sağlanır.')],
tozkal:[tr('Büyük hızda bir toz tanesi bile yıkıcıdır.'),tr('Kurgu: Öndeki buz kalkanı ve manyetik alan taneleri saptırır.'),tr('Aynı bilgi, Dünya yörüngesindeki uyduları da korur.')]});
Object.assign(ZEN,{galticaret:[tr('Her dünyanın eksiği başka bir dünyada.'),tr('Kurgu: Yüzlerce yıldız arasında yavaş ama düzenli kervanlar dolaşır.'),tr('İlk çağdaki obsidyen takası gibi: uzak yerden gelen her şey bir öykü taşır.')],
yildizag:[tr('Bir yıldızın bütün ışığından yararlanmak.'),tr('1960’ta yıldızı saran toplayıcı sürüsü düşüncesi ortaya atıldı.'),tr('Kurgu: Milyarlarca ayna yıldızın ışığını kentlere yollar.')],
solucanT:[tr('Işık yılını kısaltmak.'),tr('Kurgu: Uzay-zamanın iki noktası arasında geçit açılır.'),tr('Kuram böyle çözümlere izin verse de gerçekte var olduklarına dair hiçbir kanıt yok.')],
yasamtoh:[tr('Yaşamı yalnız bir dünyaya bırakmamak.'),tr('Kurgu: Dayanıklı mikroplar ve yosunlar cansız dünyaları milyon yıllık yola çıkarır.'),tr('Kendi yaşamı olabilecek dünyalara dokunulmaz.')],
yapyildiz:[tr('Yıldızsız karanlıkta ısı ve ışık.'),tr('Kurgu: Antimaddeyle tutuşturulan küçük çekirdek mıknatıs alanında asılı kalır.'),tr('Gezgin gezegenler bile yurt olabilir.')],
galdil:[tr('Binlerce dünyanın birbirini anlaması.'),tr('Kurgu: Matematik, müzik ve resimle başlayan ortak bir dil gelişir.'),tr('Her dünya kendi dilini de korur.')],
galyasa:[tr('Işık yılı uzaktakilerle adil bir düzen.'),tr('Kurgu: Her dünya kendini yönetir; yaşam, bilgi ve yolculuk hakkı ortaktır.'),tr('Kararlar yüzyıllar sürdüğü için sabır en büyük erdem sayılır.')],
bilincag:[tr('Deneyimi doğrudan paylaşmak.'),tr('Kurgu: İsteyenler anı ve duygularını ağda paylaşır.'),tr('Kişilik ve mahremiyet hakkı ağın temel kuralıdır.')],
patkor:[tr('Yakında patlayan bir yıldız dünyaları kavurabilir.'),tr('Kurgu: Dev tozlu perdeler ve alan üreteçleri ışınımı keser.'),tr('Uyarı ışıkla aynı anda geleceği için hazırlık önceden yapılır.')],
halkadun:[tr('Milyarlarca kişiye yurt.'),tr('Kurgu: Yıldızın çevresinde dönen dev bir halkanın iç yüzüne denizler ve ormanlar kurulur.'),tr('Bilinen hiçbir malzeme bu yükü taşıyamaz.')],
seti:[tr('Evrende yalnız mıyız?'),tr('1960’ta ilk radyo dinlemesi yapıldı; bugüne kadar doğrulanmış bir işaret yok.'),tr('Öngörü: Dev teleskoplar binlerce dünyanın havasında yaşam izi arar.')],
evrentip:[tr('Her dünyada değişen beden ve mikrop.'),tr('Kurgu: Tıp, kişinin ve dünyasının birlikte modelini çıkarır.'),tr('Yolcular yeni dünyaya hazırlanarak iner.')]});
Object.assign(ZEN,{yapaygez:[tr('Yaşanacak yeni yurtlar.'),tr('Kurgu: Küçük bir yıldız çekirdeğinin çevresine kaya, su ve hava katman katman örülür.'),tr('Her yeni dünyaya bir ad, bir bayram ve bir ilk ateş verilir.')],
kozmik:[tr('Her şey nasıl başladı, nasıl bitecek?'),tr('Evrenin 13,8 milyar yıllık ışığı bugün teleskoplarla inceleniyor.'),tr('Kurgu: Gökada büyüklüğünde aygıtlar ilk anın izlerini okur.')],
karadelT:[tr('Yıldızlar söndükten sonra da enerji.'),tr('Dönen kara delikten enerji alınabileceği 1969’da kuramsal olarak gösterildi.'),tr('Kurgu: Güvenli uzaklıkta kurulan halkalar bu enerjiyi toplar.')],
hafizaT:[tr('Hiçbir çağı unutmamak.'),tr('Kurgu: Mağara resminden son buluşa kadar her iz ortak bir bellekte saklanır.'),tr('Geçmişin yanlışları da silinmez; öğrenmek için yanında durur.')],
evrensim:[tr('Olası geleceği görmek.'),tr('Bugün süper bilgisayarlar gökada oluşumunu kabaca canlandırıyor.'),tr('Kurgu: Bütün bir evrenin benzetimi, kendi evrenimizin yasalarını sınar.')],
kozbahT:[tr('Binlerce dünyanın çeşitliliğini korumak.'),tr('Bugün tohum ambarları bitkileri buz altında saklıyor.'),tr('Kurgu: Her dünyanın bitkisi kendi ışığında, tek bir bahçede yaşar.')],
gokmimar:[tr('Yıldızları yurt gibi düzenlemek.'),tr('Kurgu: Yıldızlar yavaşça itilerek güvenli kümeler kurulur.'),tr('İşler milyonlarca yıl sürdüğü için planı yapan, sonucu göremez.')],
gokarasi:[tr('En yakın büyük gökada iki buçuk milyon ışık yılı uzakta.'),tr('Kurgu: Yıldız kapıları zinciriyle ilk kervan yola çıkar.'),tr('Gidenler, geldikleri yerin ilk ateşinden bir köz taşır.')],
kozbaris:[tr('Gücü en büyük olanın sorumluluğu.'),tr('Kurgu: Bütün uygarlıklar silahı değil bilgiyi paylaşma sözü verir.'),tr('Yolculuğun asıl buluşunun birlikte yaşamak olduğu kabul edilir.')],
sonmez:[tr('Yaşamı evrenin son günlerine taşımak.'),tr('Kurgu: Yaşam, soğuyan evrende yavaş ama sürekli bir biçime uyum sağlar.'),tr('Her kuşak, bir sonrakine ateşi devreder.')]});
const GR={o:tr('Öngörü ya da deney aşamasında: günümüzde yaygın değil.'),k:tr('Bilim kurgu: bugün gerçek değil.')};
let kartId='',kartBack='tree';
function kartHtml(){const id=kartId,R=(a,b)=>b?'<tr><td>'+a+'</td><td>'+b+'</td></tr>':'';let t='',h='',x='';
 if(id.startsWith('z:')){const k=id.slice(2),Z=ZNC[k],s=zS(k);t=Z[1]+' '+Z[0];x='<p>'+Z[4].filter((q,i)=>i<=s+1||q.d<=donNow()+1).map((q,i)=>(i<s?'<small>✓ '+q.ad+'</small>':i===s?'<b>▶ '+q.ad+'</b>':'<small>🔒 '+q.ad+'</small>')+' <small>· '+DON[q.d][0]+(q.t&&KUN[q.t]?' · '+KUN[q.t].t:'')+'</small>').join('<br>')+'</p>';h=R(tr('Her basamak'),Object.entries(Z[3]).map(([e,v])=>TTN[e][0]+' +'+(TTN[e][1]?'%'+(v*100).toFixed(1).replace('.0',''):v)).join(', '));}
 else if(id.startsWith('b:')){const k=id.slice(2),y=YK[k],g=rsGate(k);t='🏗 '+B[k].n;h=R(tr('Ne işe yarar'),B[k].d)+(y?R(tr('Malzeme'),y[0])+R(tr('İçi'),y[1])+R(tr('Üretim'),y[2])+R(tr('İşçi'),y[3]):R(tr('İşçi'),B[k].w?tr('{0} kişi',B[k].w):tr('Yok')))+R(tr('Kurulum'),resL(Object.fromEntries(Object.entries({wood:B[k].o,gold:B[k].a}).filter(e=>e[1]))))+R(tr('Bakım'),tr('Yıpranır; odun ve altınla onarılır'))+R(tr('Açıldığı çağ'),ERAS[ageOf(k)-1]&&(BDON[k]?DON[BDON[k]][0]:DON[donFirst(ageOf(k))][0]))+R(tr('Gereken buluş'),g?RS[g][0]:'');}
 else{const r=RS[id],K_=KUN[id],z=ZEN[id],nx_=Object.keys(RS).filter(q=>rsVis(q)&&RS[q][5].includes(id)).slice(0,4).map(q=>RS[q][0]).join(', '),zz=Object.keys(ZNC).flatMap(k=>ZNC[k][4].filter(q=>q.t===id).map(q=>ZNC[k][0]+': '+q.ad)).join(', ');t=r[1]+' '+r[0];
  h=R(tr('Tarih'),K_.t)+R(tr('Bilinen ilk yer'),K_.y&&K_.y!=='–'?K_.y:'')+R(tr('Çağ'),DON[K_.d][0])+(z?R(tr('İhtiyaç'),z[0])+R(tr('Gelişimi'),z[1])+R(tr('Etkisi'),z[2]):'')+R(tr('Öncesi'),r[5].filter(p=>RS[p]).map(p=>RS[p][0]).join(', '))+R(tr('Sonrası'),nx_)+R(tr('Oyunda'),r[6])+R(tr('Açtığı'),zz)+(K_.g&&GR[K_.g]?R(tr('Gerçeklik'),GR[K_.g]):'');}
 return tr('<div class="tnav"><button data-kart="back">◀ Geri</button><b style="flex:1">{0}</b><button data-act="rsclose">✕</button></div><table class="kart">{1}</table>{2}',t,h,x);}
{const o=rsHtml;rsHtml=function(){if(ttView==='kart')return kartHtml();if(!cag()){if(!['tree','hist'].includes(ttView))ttView='tree';return o();}donNorm();return ttView==='don'?donHtml():ttView==='znc'?zncHtml():ttView==='arsiv'?arsivHtml():ttView==='hist'?navT()+o().replace(/^[\s\S]*?<\/div>/,''):agacHtml();};}
{const o=devClick;devClick=function(d){if(d.kart){if(d.kart==='back'){ttView=kartBack;if(kartBack==='kapat'){rsOpen=false;ttView='tree';}render();return true;}if(ttView!=='kart'||!rsOpen)kartBack=rsOpen||eraOpen?ttView:'kapat';kartId=d.kart;ttView='kart';upSel=null;eraOpen=false;rsOpen=true;render();return true;}
 if(d.ttv){eraOpen=false;rsOpen=true;ttView=d.ttv;render();return true;}if(d.ztab!==undefined){zTab=+d.ztab;render();return true;}if(d.znc){zUp(d.znc);return true;}if(d.donup){donAdv();return true;}if(d.donok){S.donUp=0;save();render();return true;}if(d.arsv!==undefined){kurArs=!kurArs;render();return true;}return o(d);};}
// ---------- sade inşaat menüsü: yalnız kullanılabilenler, 5 bölüm, tarihîler ayrı ----------
let kurArs=false;const KB=[['konut','🏠',tr('Konut'),['konut']],['uretim','🏭',tr('Üretim'),['tarim','maden','uret','ticaret']],['kamu','🏛',tr('Kamu'),['yonetim','bilim','egitim','kultur']],['askeri','🛡',tr('Askerî'),['savunma']],['alt','🛤',tr('Altyapı'),['ulasim','depo']]];
{const o=kurTray;kurTray=function(big){if(!cag())return o(big);donNorm();const old=k=>BSON[k]<donNow(),L=allB().filter(k=>!bOff(k)&&!why(k).startsWith('🔒')),act=L.filter(k=>!old(k)),his=L.filter(old),ex={kamu:big('🔬',tr('Buluşlar'),S.rs.cur?RS[S.rs.cur][0]:tr('Seç'),tr('{0} buluş',ttDoneN()),'data-act="rs"')+big('⚒️',tr('Donanım'),tr('Silah ve yaşam'),tr('Geliştir'),'data-ttv="znc"'),askeri:big('⚔️',tr('Ordu'),S.guards+'/'+guardCap(),tr('Eğit, sefer'),'data-tab="savas"'),alt:big('🛤️',tr('Yollar'),'',tr('Yol çiz'),'data-tab="yol"')+(Object.keys(VEH).some(k=>!why(k).startsWith('🔒'))?big('🛞',tr('Araçlar'),S.x.filter(e=>VEH[e.k]).length+'',tr('Taşıt'),'data-tab="arac"'):''),uretim:donNow()>=3?big('🐄',tr('Hayvanlar'),'',tr('Al, besle'),'data-tab="hayvan"'):''},ist=k=>DON[S.don][4].some(g=>g[0]==='b'&&g[1]===k)&&!count(k)?0:1/* çağın istediği yapı önde */,of=c=>act.filter(k=>KB.find(b=>b[0]===c)[3].includes(kcatOf(k))).sort((a,b)=>ist(a)-ist(b));
 const vis=KB.filter(b=>of(b[0]).length||ex[b[0]]);if(!vis.some(b=>b[0]===kurCat)||kurArs&&!his.length)kurArs=false;if(!vis.some(b=>b[0]===kurCat))kurCat=vis[0][0];
 const head='<span class="kbh">'+vis.map(([c,ic,t])=>'<button class="'+(!kurArs&&c===kurCat?'on':'')+'" data-kcat="'+c+'">'+ic+' '+t+'</button>').join('')+(his.length?tr('<button class="{0}" data-arsv="1">📜 Tarihî</button>',kurArs?'on':''):'')+'</span>';
 return tray(head,kurArs?his.map(card).join(''):of(kurCat).map(card).join('')+(ex[kurCat]||''));};}
{const o=render;render=function(){const r=o(...arguments);if(S&&cag()&&S.rs&&S.diff!==null&&!menuStep){donNorm();const e=$('era'),d=donNow();if(e)e.innerHTML=tr('{0} Çağ {1}<b>%{2}</b>',DON[d][1],ROMA[anaCag(d)],donPct());}return r;};}
// ---------- İngilizce: '|' ile ayrılan tablolardaki adlar, tarihler ve yerler yüklenirken çevrilir ----------
if(LANG==='en'){for(const id in RS){RS[id][0]=tr(RS[id][0]);RS[id][6]=String(RS[id][6]||'').replace(/%(\d[\d.]*)/g,'$1%');}for(const id in KUN){const k=KUN[id];if(k.t)k.t=tr(k.t);if(k.y)k.y=tr(k.y);}for(const z in ZNC)for(const s of ZNC[z][4])s.ad=tr(s.ad);}
