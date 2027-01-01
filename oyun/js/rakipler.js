// ORIGEN — modül: rakipler (tools/split_modules.js ile index.html ana betiğinden bölündü; yükleme sırası: cekirdek → ekonomi → rakipler → diplomasi → savas → cizim → arayuz)

// ---- komşu köyler: her biri kendi ekonomisiyle yaşar, üretir, kurar, büyür ----
// komşular oyuncuyla aynı başlar (6 kişi, 1 ev, 1 tarla) ve aynı kurallarla gelişir: kendi stratejisi, inşaat sırası,
// bina geliştirme, çağ hedefleri, ordu eğitimi ve birbirine saldırı. Karakter: savaşçı, çiftçi, tüccar ya da dengeli.
const STRATS={savasci:[tr('Savaşçı'),'⚔️'],ciftci:[tr('Çiftçi'),'🌾'],tuccar:[tr('Tüccar'),'🛒'],dengeli:[tr('Dengeli'),'⚖️']};
const newRival=str=>{const k=Object.keys(STRATS)[Math.floor(Math.random()*4)];return{ocak:0,pop:6,food:45,wood:65,gold:25,ev:1,tarla:1,bostan:0,oduncu:0,pazar:0,guards:2,happy:70,
 strat:k,kul:(str||0)>=10?1:0,dep:0,sil:0,lv:1,up:0,xp:0,era:1,ag:0,wins:0,cq:[],cd:0,hit:0};};
function initRivals(){return RIVALS.map(r=>newRival(r[1]));}
function migrateRival(v,i){if(v.strat)return;const k=Object.keys(STRATS)[i%4];Object.assign(v,{strat:k,kul:v.guards>2?1:0,dep:0,sil:0,lv:1,up:0,ag:0,wins:0,cq:[],cd:0,hit:0});v.xp=(ERAS[Math.max(0,rivalEra(i)-1)]||[0,0,0])[2];v.era=rivalEra(i);v.ag=v.era-1;}
const RV=i=>S.rv[i];
const rvCount=v=>v.ev+v.tarla+v.bostan+v.oduncu+v.pazar+v.kul+v.dep+v.sil+(v.ocak||0)+(v.ahir||0)+(v.asevi||0)+(v.hiz||0);
const rvGoals=(v,n)=>eraGoals(n,{pop:v.pop,b:{length:rvCount(v)},guards:v.guards,gold:v.gold,wins:v.wins||0,lv:Array(Math.min(v.up,12)).fill(2)});
const RBUILD={ev:{wood:20,d:1},tarla:{wood:10,d:1},bostan:{wood:10,d:1},oduncu:{wood:8,gold:8,d:1},pazar:{wood:35,gold:8,d:2},kul:{wood:30,gold:10,d:2},dep:{wood:25,gold:5,d:2},sil:{wood:40,gold:30,d:3},ocak:{wood:15,gold:6,d:1},ahir:{wood:30,gold:18,d:2},asevi:{wood:24,gold:8,d:2},hiz:{wood:30,gold:14,d:2}};
const RBN={ev:'ev',tarla:'tarla',bostan:tr('sebze bostanı'),oduncu:tr('oduncu kulübesi'),pazar:tr('köy pazarı'),kul:tr('ordu evi'),dep:'depo',sil:'silahhane',ocak:tr('taş ocağı'),ahir:tr('ahır'),asevi:tr('aşevi'),hiz:tr('çeşme ve okul')};
const rvCap=v=>6+v.ev*4,rvArmyCap=v=>2+v.kul*(4+2*(v.lv-1)),rvMult=v=>1+.3*(v.lv-1);
function rvStep(v,i,now,out){migrateRival(v,i);
  const taken=S.taken.includes(i),D=dz().enemy||1,M=rvMult(v),threat=(v.hit&&S.day-v.hit<10)||(!taken&&S.taken.length>0)||(!taken&&S.day>=4&&(S.guards||0)>=v.guards+3);
  const w=Math.max(0,v.pop-v.guards),st={};let free=w;
  for(const k of['tarla','bostan','oduncu','pazar','ocak','ahir','asevi']){st[k]=Math.min(v[k]||0,free);free-=st[k];}
  v.gold+=Math.round((st.ocak||0)*2*M);
  // üretim (oyuncununki gibi mevsime ve bina seviyesine bağlı; boştaki köylü toplayıcılık yapar)
  v.food+=Math.round((st.tarla*[7,13,10,3][now]+st.bostan*[5,7,5,2][now]+(v.ahir||0)*4)*M+free*.6);v.happy=Math.min(100,v.happy+(v.asevi?1:0)+(v.hiz||0));
  v.wood+=Math.round(st.oduncu*6*M+free*.3+(now===3?st.tarla*2:0));
  if(now===3){v.wood-=Math.round(v.ev*.7);if(v.wood<0){v.wood=0;v.happy-=6;}}
  v.food-=v.pop;
  if(v.food<0){v.food=0;v.happy-=10;if(v.pop>5){v.pop--;v.guards=Math.min(v.guards,Math.max(0,v.pop-3));}if(Math.random()<.25)out.push(tr('{0} kıtlık çekiyor.',rname(i)));}
  else v.happy=Math.min(100,v.happy+2);
  v.happy=Math.max(0,v.happy);
  if(st.pazar){const sell=Math.max(0,Math.min(12,v.food-v.pop*4));v.food-=sell;v.gold+=Math.round(sell*PRICE[now]*Math.max(.6,1.2-(v.vsat||0)/300));v.vsat=Math.round((v.vsat||0)*.85+sell);const ws=Math.max(0,Math.min(15,v.wood-60-v.ev*8));v.wood-=ws;v.gold+=Math.round(ws*.5);}
  v.gold+=Math.floor(v.pop/6)+(v.strat==='tuccar'?1:0)+(D>1?1:0);
  v.food=Math.min(v.food,150+12*v.pop+v.dep*60);
  const capv=rvCap(v);
  if(v.pop<capv&&v.food>v.pop*2&&v.happy>30&&Math.random()<(now===0?.45:.3))v.pop++;
  v.xp+=Math.round(15*D);v.cd=Math.max(0,v.cd-1);
  // inşaat kuyruğu: yapılar günler içinde biter
  v.cq=v.cq.filter(c=>{if(--c.d>0)return true;v[c.k]=(v[c.k]||0)+1;/* eksik alan NaN olup ahır ve aşevini sonsuza dek yeniden kurduruyordu */v.xp+=15;return false;});
  const builders=1+Math.floor(v.pop/12);
  if(v.cq.length<builders){
   const can=k=>{const c=RBUILD[k];return v.wood>=(c.wood||0)&&v.gold>=(c.gold||0);},sc={},tot=rvCount(v)+v.cq.length;
   const eraL=cag()?A2L[Math.min(10,v.era)-1]:v.era,lvMax=Math.min(MAXLV,eraL+1);
   const pend=k=>v.cq.filter(c=>c.k===k).length;
   // öncelik puanları: ihtiyaç + karakter
   if(v.pop+4>=capv+pend('ev')*4)sc.ev=100;
   if(v.food<v.pop*3&&v.tarla+v.bostan+pend('tarla')+pend('bostan')<w)sc[v.tarla<=v.bostan*2?'tarla':'bostan']=90;
   if(v.wood<25&&v.oduncu+pend('oduncu')<1+v.pop/12)sc.oduncu=70;
   if(!v.pazar&&!pend('pazar')&&v.pop>=8)sc.pazar=v.strat==='tuccar'?85:45;
   if(!v.kul&&!pend('kul')&&(S.day>=2||threat))sc.kul=v.strat==='savasci'?88:threat?92:v.strat==='dengeli'?66:v.strat==='tuccar'?40:30;
   if(v.kul&&v.guards>=rvArmyCap(v)-1&&v.kul<1+Math.floor(v.pop/14)&&!pend('kul'))sc.kul=Math.max(sc.kul||0,v.strat==='savasci'?72:48);
   if(!v.dep&&!pend('dep')&&v.food>60&&v.pop>=10)sc.dep=v.strat==='ciftci'?62:40;
   if(!v.ocak&&!pend('ocak')&&v.pop>=9)sc.ocak=v.strat==='tuccar'?55:34;
   if(!v.sil&&!pend('sil')&&v.era>=2&&v.kul)sc.sil=v.strat==='savasci'?64:v.strat==='dengeli'?42:22;
   if(v.strat==='ciftci'&&v.food<v.pop*7&&v.tarla+v.bostan+pend('tarla')+pend('bostan')<w+2)sc.tarla=Math.max(sc.tarla||0,58);
   if(!v.ahir&&!pend('ahir')&&v.pop>=8&&(now>=2||v.strat==='ciftci'))sc.ahir=v.strat==='ciftci'?66:now===2?58:36;
   if(!v.asevi&&!pend('asevi')&&v.pop>=12)sc.asevi=v.strat==='dengeli'?56:42;
   if(v.happy<70&&(v.hiz||0)+pend('hiz')<1+Math.floor(v.pop/20))sc.hiz=v.strat==='tuccar'?54:46;
   if(now===2&&v.food<v.pop*25&&v.tarla+v.bostan+pend('tarla')+pend('bostan')<w+1)sc.tarla=Math.max(sc.tarla||0,64); // güzün kışa ambar doldurur
   if(v.lv<lvMax){const L=v.lv,uw=25*L,ug=20*L*L;if(v.wood>=uw&&v.gold>=ug&&tot>=4*L)sc.up=v.strat==='ciftci'||v.strat==='tuccar'?60:50;}
   let best=null,bs=0;for(const[k,sv]of Object.entries(sc))if(sv>bs&&(k==='up'||can(k))){best=k;bs=sv;}
   if(best)v.plan=best;
   if(best==='up'){const L=v.lv;v.wood-=25*L;v.gold-=20*L*L;v.lv++;v.up++;v.xp+=10;if(Math.random()<.3)out.push(tr('{0} köyünü geliştirdi ({1}. seviye).',rname(i)+KW(),v.lv));}
   else if(best){const c=RBUILD[best];v.wood-=c.wood||0;v.gold-=c.gold||0;v.cq.push({k:best,d:c.d});if(Math.random()<.12)out.push(tr('{0} yeni bir {1} kuruyor.',rname(i)+KW(),RBN[best]));}
  }
  // ordu: karaktere göre nüfusun payı kadar asker (ordu evi sınırı kadar)
  {const ratio=({savasci:.5,dengeli:.33,tuccar:.28,ciftci:.22}[v.strat])*(threat?1.7:1),base=Math.floor(v.pop*ratio),floorG=taken?0:Math.floor((S.guards||0)*.3),tier=taken?0:Math.floor(((RIVALS[i]||[0,10])[1])*.75+S.day/20);
   const tgt=Math.min(rvArmyCap(v),Math.max(2,base,tier,S.day>=3?Math.floor((S.guards||0)*.6):floorG)),cost=10+Math.floor(v.era/3)*3;
   if(v.guards<tgt&&v.gold>=cost&&v.food>=v.pop*2&&w>3){v.gold-=cost;v.food-=6;v.guards++;v.xp+=3;}}
  // çağ hedefleri (oyuncununkiyle aynı): puan + nüfus + yapı + üçüncü hedef
  // çağ: oyuncu gibi önce puan ve hedefler, sonra bütün yapılar çağın en yüksek seviyesinde; ardından muhtarlığı büyütür (birkaç gün sürer)
  while(v.ag+1<ERAS.length&&rvGoals(v,v.ag+1).every(g=>g.ok))v.ag++;
  {const xl=ERAS.filter(e=>v.xp>=e[2]).length,eL=cag()?A2L[Math.min(10,v.era)-1]:v.era,lvTop=Math.min(MAXLV,eL+1),hc={gold:40+40*v.era*v.era,wood:50+30*v.era};
   if(v.hq>0){if(--v.hq===0){v.era++;v.xp+=40;if(Math.random()<.7)out.push(tr('🏛 {0}{1} muhtarlığını büyüttü, yeni çağa geçti: {2}.',rname(i),KW(),ERAS[v.era-1][0]));}}
   else if(v.era<ERAS.length&&xl>v.era&&v.ag+1>v.era&&v.lv>=lvTop&&v.era+1<=level()+1&&v.gold>=hc.gold&&v.wood>=hc.wood){v.gold-=hc.gold;v.wood-=hc.wood;v.hq=3+v.era;v.plan='hall';}}
  if(SEA()&&v.era>=4&&!taken&&coastal(i)){const k=shipFor(v.era),c=SHIPS[k].cost,cg=(c.gold||0)+Math.round((c.wood||0)*.5);v.fleet=v.fleet||0;if(v.fleet<1+Math.floor(v.guards/6)&&v.gold>=cg+20){v.gold-=cg;v.fleet++;if(Math.random()<.35)out.push(rname(i)+KW()+tr(' yeni bir ')+SHIPS[k].n+tr(' denize indirdi.'));}}
}
function rivalDay(now){const out=[];
 S.rv.forEach((v,i)=>rvStep(v,i,now,out));
 if(kab())tribeWars(out);else rivalWars(out);
 return out;}
// uzaktaki köyler daha önce kurulmuş sayılır: aynı yapay zekâ başlangıçtan önce birkaç gün oynar (yakın köy az, uzak köy çok)
function preSimRivals(){const d0=S.day,N=RIVALS.map(r=>Math.round(r[1]*1.6*(dz().enemy||1))),mx=Math.max(...N),o=[];
 for(let d=1;d<=mx;d++){S.day=d;const now=season();S.rv.forEach((v,i)=>{if(d<=N[i])rvStep(v,i,now,o);});}
 S.day=d0;S.rv.forEach(v=>{v.cd=0;v.hit=0;});}
// komşular birbirine de saldırır: karakteri ve gücü uygunsa en yakın zayıf komşuya baskın yapar
function rivalWars(out){
 const ids=S.rv.map((v,i)=>i).filter(i=>!S.taken.includes(i)&&RPOS[i]);
 if(Math.random()<.04&&ids.length>=2){const a=ids[ri(ids.length)],b=ids[ri(ids.length)],k=Math.min(a,b)+'-'+Math.max(a,b);if(a!==b&&!S.rpeace.includes(k)&&S.rv[a].strat!=='savasci'){S.rpeace.push(k);out.unshift(tr('🕊 {0} ve {1} barış imzaladı; aralarında kervanlar işleyecek.',rname(a),rname(b)));if(typeof dthEk!=='undefined')dthEk(tr('🕊 {0} ve {1} barış imzaladı.',rname(a),rname(b)),0,{k:'d',ta:[a,b],...RPOS[a],e:tr('Aralarında kervanlar işlemeye başladı.')});}}
 for(const i of ids){const v=S.rv[i];if(v.cd>0||v.guards<4||S.day<8)continue;
  const p={savasci:.14,dengeli:.05,tuccar:.015,ciftci:.01}[v.strat];if(Math.random()>p)continue;
  const pw=x=>S.rv[x].guards*(1+.08*(S.rv[x].lv-1))*(1+.1*(S.rv[x].era-1));
  const tg=ids.filter(j=>j!==i&&!S.rpeace.includes(Math.min(i,j)+'-'+Math.max(i,j))&&(!WORLD||contOf(RPOS[i].x,RPOS[i].y)===contOf(RPOS[j].x,RPOS[j].y))&&Math.hypot(RPOS[i].x-RPOS[j].x,RPOS[i].y-RPOS[j].y)<4200&&pw(i)>pw(j)*1.35)
   .sort((a,b)=>Math.hypot(RPOS[i].x-RPOS[a].x,RPOS[i].y-RPOS[a].y)-Math.hypot(RPOS[i].x-RPOS[b].x,RPOS[i].y-RPOS[b].y))[0];
  if(tg===undefined)continue;if(typeof sfKomsu!=='undefined'&&sfKomsu(i,tg)){v.cd=14;continue;}/* gerçek ordu yürür (js/sefer.js) */const d=S.rv[tg],win=pw(i)*(.85+Math.random()*.3)>pw(tg)*1.15;v.cd=7;d.hit=S.day;
  if(win){const lf=Math.floor(d.food*.25),lg=Math.floor(d.gold*.25),lw=Math.floor(d.wood*.2);d.food-=lf;d.gold-=lg;d.wood-=lw;v.food+=lf;v.gold+=lg;v.wood+=lw;
   d.guards=Math.max(0,Math.floor(d.guards*.65));v.guards=Math.max(1,Math.floor(v.guards*.88));d.happy=Math.max(0,d.happy-10);if(d.pop>6)d.pop--;v.wins=(v.wins||0)+1;v.xp+=60;
   out.unshift(tr('⚔ {0}{1}, {2}{3} üzerine baskın yaptı ve ganimet aldı.',rname(i),KW(),rname(tg),KW()));if(typeof dthEk!=='undefined')dthEk(tr('⚔️ {0}, {1} yurduna baskın yaptı.',rname(i),rname(tg)),lf+lg>120,{k:'s',sv:1,ta:[i,tg],x:RPOS[tg].x,y:RPOS[tg].y,s:tr('Ganimet: {0} erzak, {1} altın, {2} odun.',lf,lg,lw),e:tr('{0} zayıfladı ve halkı mutsuz.',rname(tg))});}
  else{v.guards=Math.max(1,Math.floor(v.guards*.7));d.guards=Math.max(1,Math.floor(d.guards*.9));d.wins=(d.wins||0)+1;d.xp+=40;
   out.unshift(tr('⚔ {0}{1}, {2}{3} saldırısını püskürttü.',rname(tg),KW(),rname(i),KW()));if(typeof dthEk!=='undefined')dthEk(tr('🛡 {0}, {1} saldırısını püskürttü.',rname(tg),rname(i)),0,{k:'s',sv:1,ta:[tg,i],x:RPOS[tg].x,y:RPOS[tg].y,e:tr('Saldıran ordunun üçte biri eridi.')});}}}
const tribute=()=>S.taken.reduce((t,i)=>({gold:t.gold+1+rivalEra(i),food:t.food+2+rivalEra(i)}),{gold:0,food:0});
// sefer öncesi güç karşılaştırması: bekçi, avcı, kangal ve muhtar
const myPower=()=>Math.round((S.guards-(typeof yaraliN!=='undefined'?yaraliN():0)-(typeof hyYolda!=='undefined'?hyYolda():0)+.6*nx('kangal')+1.5)*(1+.15*(level()-1))/(1+.12*(level()-1))*(1+.15*Math.min(3,nx('demirci')))*(S.kok==='asker'?1.25:1)*(1+.07*((S.arm||0)+(S.zrh||0)))*(1+ttE('pow')));
// [ad, yıllar, gereken puan]
const ERAS=[[tr('Kağnı devri'),'1920’ler',0],[tr('At arabası devri'),'1940’lar',300],[tr('Traktör devri'),'1960’lar',900],[tr('Motor devri'),'1980’ler',1800],[tr('Teknoloji devri'),tr('günümüz'),3200]];
const ERA_V=ERAS.map(e=>[e[0],e[1]]),ERA_K=[[tr('Göçebe devri'),tr('çadırlar ve sürüler')],[tr('Oba devri'),tr('atlı kervanlar')],[tr('Beylik devri'),tr('ilk kasabalar')],[tr('Devlet devri'),tr('kale ve yollar')],[tr('Çağdaş devir'),tr('günümüz')]];
const eraOf=(i,m)=>(m==='kabile'?ERA_K:ERA_V)[i];
const ERA_XP=[0,300,900,1800,3200],QBASE=[0,8,1,9,11,7,2,3,12,10,4,13,14,17,5,16,18,15,21,6,19,20,22,23,24,25,26,27,28,29];
// Mağaradan Yıldızlara: görevin istediği yapı ya da birim hangi çağda açılıyorsa, görev o çağa geçme görevinden sonra gelir
const QAGE={0:2,39:2,2:3,12:3,13:3,15:3,16:3,25:3,7:4,14:4,40:4,41:4,42:4},QERA={18:2,23:3,27:4,28:5,30:6,31:7,32:8,33:9,34:10};
function cagOrder(o){const out=[],wait=[];let a=1;for(const q of o){if((QAGE[q]||1)>a){wait.push(q);continue;}out.push(q);if(QERA[q]){a=QERA[q];for(let i=0;i<wait.length;)if((QAGE[wait[i]]||1)<=a)out.push(wait.splice(i,1)[0]);else i++;}}return out.concat(wait);}
function applyMode(){const m=S&&S.mode;if(m==='cag')ERAS.splice(0,ERAS.length,...AGES.map(a=>a.slice()));else ERAS.splice(0,ERAS.length,...ERA_XP.map((x,i)=>[...eraOf(i,m),x]));
 ORDER.splice(0,ORDER.length,...(m==='cag'?(()=>{const U=[22,UQ4,UQ5],o=[37,38,...QBASE.slice(0,8),39,...QBASE.slice(8,16),40,41,...QBASE.slice(16),42,30,31,32,33,34,35,36].filter(q=>!U.includes(q));o.splice(o.indexOf(30)+1,0,22);o.splice(o.indexOf(31)+1,0,UQ4);o.splice(o.indexOf(32)+1,0,UQ5);return cagOrder(o);})():QBASE));applyNames();tkCache.clear();for(const k of['kulube','atarabasi','fayton']){delete icons[k];delete gimg[k];}}
// kabile biçiminde ekrandaki yazılar kabileye uygun adlarla gösterilir (kayıttaki veriler değişmez)
const TKR=[[/Bekçi kulübesi/g,tr('Alp çadırı')],[/bekçi kulübesi/g,tr('alp çadırı')],[/Kulübesi/g,tr('Çadırı')],[/kulübesi/g,tr('çadırı')],[/Kulübe/g,tr('Çadır')],[/kulübe/g,tr('çadır')],[/Bekçi/g,tr('Alp')],[/bekçi/g,'alp'],
 [/Haydutu/g,tr('Akıncıyı')],[/haydutu/g,tr('akıncıyı')],[/Haydut/g,tr('Akıncı')],[/haydut/g,tr('akıncı')],[/Avcı/g,tr('Okçu')],[/avcı/g,tr('okçu')],
 [/Muhtarlıkta/g,tr('Otağda')],[/muhtarlıkta/g,tr('otağda')],[/Muhtarlığ/g,tr('Otağ')],[/muhtarlığ/g,tr('otağ')],[/Muhtarlık/g,tr('Otağ')],[/muhtarlık/g,tr('otağ')],
 [/At arabası/g,tr('Deve kervanı')],[/at arabası/g,tr('deve kervanı')],[/Fayton/g,tr('Binek atı')],[/fayton/g,tr('binek atı')],[/Silahhane/g,tr('Cebehane')],[/silahhane/g,'cebehane'],[/Bir köyü kendine/g,tr('Bir boyu kendine')],[/Komşu köyler/g,tr('Komşu boylar')],[/komşu köyler/g,tr('komşu boylar')],[/Köy mutsuz/g,tr('Oba mutsuz')]];
const tkCache=new Map();
function cagTKR(){const a=ageN()-1,G=CAG.korucu[a],E=CAG.enemy[a],H=CAG.hall[a],lo=w=>w.toLocaleLowerCase('tr-TR');return[[/Bekçi kulübesi/g,CAG.kulube[a]],[/bekçi kulübesi/g,lo(CAG.kulube[a])],[/Bekçi/g,G],[/bekçi/g,lo(G)],[/Haydutu/g,tr('{0}yı',E)],[/haydutu/g,tr('{0}yı',lo(E))],[/Haydut/g,E],[/haydut/g,lo(E)],[/[Mm]uhtarlı[kğ][a-zçğıöşü]*/g,H],[/Muhtar /g,leaderT()+' '],[/^Muhtar$/,leaderT()]];}
// Mod terimleri (kabile ve Mağaradan Yıldızlara): metin yazılırken uygulanır, ekran taranmaz.
const TKR_EN=[[/Watchman's hut/g,tr('Alp tent')],[/watchman's hut/g,'alp tent'],[/Watchmen/g,tr('Alps')],[/watchmen/g,'alps'],[/Watchman/g,tr('Alp')],[/watchman/g,'alp'],[/Bandits/g,tr('Raiders')],[/bandits/g,'raiders'],[/Bandit/g,tr('Raider')],[/bandit/g,'raider'],[/Hunters/g,tr('Archers')],[/hunters/g,'archers'],[/Hunter/g,tr('Archer')],[/hunter/g,'archer'],
 [/Town hall/g,tr('Tent hall')],[/town hall/g,'tent hall'],[/Horse cart/g,tr('Camel caravan')],[/horse cart/g,'camel caravan'],[/Carriage/g,tr('Riding horse')],[/carriage/g,'riding horse'],[/Armory/g,tr('Arsenal')],[/armory/g,'arsenal'],[/Neighbouring villages/g,tr('Neighbouring clans')],[/neighbouring villages/g,'neighbouring clans'],[/The village is unhappy/g,tr('The camp is unhappy')]];
function cagTKR_EN(){const a=ageN()-1,G=CAG.korucu[a],E=CAG.enemy[a],H=CAG.hall[a],lo=w=>w.toLowerCase();return[[/Watchman's hut/g,CAG.kulube[a]],[/watchman's hut/g,lo(CAG.kulube[a])],[/Watchmen/g,G],[/watchmen/g,lo(G)],[/Watchman/g,G],[/watchman/g,lo(G)],[/Bandits/g,E],[/bandits/g,lo(E)],[/Bandit/g,E],[/bandit/g,lo(E)],[/Town hall/g,H],[/town hall/g,lo(H)]];}
function tkRules(){return LANG==='en'?(cag()?cagTKR_EN():TKR_EN):(cag()?cagTKR():TKR);}
function tkRun(t){let r=t;for(const[a,b]of tkRules())r=r.replace(a,b);return LANG==='en'?r.replace(/Headman /g,leaderT()+' ').replace(/^Headman$/,leaderT()):r.replace(/Muhtar /g,leaderT()+' ').replace(/^Muhtar$/,leaderT());}
function tk(t){if(!(kab()||cag())||typeof t!=='string')return t;let r=tkCache.get(t);if(r===undefined){r=tkRun(t);if(tkCache.size>800)tkCache.clear();tkCache.set(t,r);}return r;}
// DOM'a yazılan HTML/metin için (önbelleksiz; büyük HTML önbelleği şişirmesin)
function tkH(h){return S&&(kab()||cag())&&typeof h==='string'?tkRun(h):h;}
function tkDom(){}
// araçlar: ad, açıklama, bedel, çağ, günlük getiri, hız, çalışma biçimi (yol | tarla | hava)
const VEH={
 katir:{n:tr('Katır arabası'),d:tr('Dağ yollarında yük taşır: günde 2 altın, 1 odun'),cost:{wood:12,gold:10},era:1,gold:2,make:{odun:1},v:34},
 kagni:{n:tr('Kağnı'),d:tr('Öküz arabası: günde 3 odun'),cost:{wood:14,gold:4},era:1,make:{odun:3},v:26},
 saban:{n:tr('Öküzlü saban'),d:tr('Günde 4 buğday (kışın yok)'),cost:{wood:8,gold:12},era:1,make:{bugday:4},v:18,mode:'tarla'},
 atarabasi:{n:tr('At arabası'),d:tr('Yük taşır: günde 4 altın, 2 odun'),cost:{wood:18,gold:22},era:2,gold:4,make:{odun:2},v:55},
 fayton:{n:tr('Fayton'),d:tr('Gezinti: günde 2 mutluluk'),cost:{wood:20,gold:30},era:2,joy:2,v:60},
 traktor:{n:tr('Traktör'),d:tr('Günde 10 buğday, 4 sebze (kışın yok)'),cost:{wood:15,gold:60},era:3,make:{bugday:10,sebze:4},v:50},
 romork:{n:tr('Römorklu traktör'),d:tr('Günde 6 odun, 6 altın'),cost:{wood:25,gold:70},era:3,make:{odun:6},gold:6,v:42},
 patpat:{n:tr('Patpat'),d:tr('Bahçe motoru: günde 6 sebze, 3 meyve'),cost:{gold:55},era:4,make:{sebze:6,meyve:3},v:58},
 motor:{n:tr('Motosiklet'),d:tr('Günde 3 mutluluk'),cost:{gold:45},era:4,joy:3,v:130},
 kamyonet:{n:tr('Kamyonet'),d:tr('Pazara mal götürür: günde 14 altın'),cost:{gold:110},era:4,gold:14,v:105},
 tramvay:{n:tr('Tramvay'),d:tr('Rayı üstünde dolaşır: günde 3 mutluluk, 5 altın. Elektrik ister'),cost:{wood:30,gold:170},era:4,joy:3,gold:5,v:62},
 bicer:{n:tr('Biçerdöver'),d:tr('Günde 24 buğday (kışın yok)'),cost:{wood:20,gold:130},era:4,make:{bugday:24},v:30,mode:'tarla'},
 mtraktor:{n:tr('Modern traktör'),d:tr('Günde 22 buğday, 8 sebze (kışın yok)'),cost:{gold:180},era:5,make:{bugday:22,sebze:8},v:70},
 drone:{n:tr('Tarım dronu'),d:tr('Günde 12 sebze, 8 meyve (kışın yok)'),cost:{gold:150},era:5,make:{sebze:12,meyve:8},v:90,mode:'hava'},
 earaba:{n:tr('Elektrikli araba'),d:tr('Günde 4 mutluluk, 6 altın'),cost:{gold:200},era:5,joy:4,gold:6,v:150}};
const ERA_OF={kuyu:1,asevi:1,lokanta:3,yol_tas:2,yol_asfalt:3,saglik:2,sera:5,gunes:5,ruzgar:5,madenocak:2,cevherocak:3,bakirocak:1,kalayocak:2,komurocak:2,altinocak:2,tasdepo:1,hazine:2,okcuyurdu:1,tavla:2,kusatma:3,hisar:3,sur:2,medrese:3,mezra:2,anit:5};for(const k in VEH)ERA_OF[k]=VEH[k].era;
const xpLevel=()=>ERAS.filter(e=>S.xp>=e[2]).length;
const level=()=>S.hl!==undefined?S.hl:S.ag===undefined?xpLevel():Math.min(xpLevel(),S.ag+1);
// çağ atlama hedefleri: puan yetmez; nüfus, yapı ve bir üçüncü hedef de gerekir
const EG3=[[tr('Asker'),s=>s.guards,2],[tr('Asker'),s=>s.guards,5],[tr('Yükseltilmiş bina'),s=>s.lv.filter(l=>l>=2).length,1],[tr('Altın'),s=>s.gold,300],[tr('Savaş zaferi'),s=>s.wins,2],[tr('Yükseltilmiş bina'),s=>s.lv.filter(l=>l>=2).length,3],[tr('Altın'),s=>s.gold,800],[tr('Savaş zaferi'),s=>s.wins,5],[tr('Asker'),s=>s.guards,30]];
function eraGoals(n,st){st=st||S;const PO=cag()?[10,16,24,34,45,54,64,76,90]:[10,16,24,36,50,64,78,95,110],BU=[4,7,11,16,22,28,34,40,46],i=Math.min(n,9)-1,g3=EG3[i];
 return[[tr('Nüfus'),st.pop,PO[i]],[tr('Yapı'),st.b.length,BU[i]],[g3[0],g3[1](st),g3[2]]].map(([t,c,need])=>({t,cur:Math.min(c,need),need,ok:c>=need}));}
function ageCheck(){if(S.ag===undefined)return;let up=false;while(S.ag+1<ERAS.length&&eraGoals(S.ag+1).every(g=>g.ok)){S.ag++;up=true;}return up;}
const opens=n=>cag()?Object.keys(AGE_OF).filter(k=>AGE_OF[k]===n&&(B[k]||VEH[k]||X[k]||isRoad(k))).map(nameOf):Object.keys(ERA_OF).filter(k=>ERA_OF[k]===n).map(nameOf);
function addXp(n){const a=level();S.xp+=n;ageCheck();if(level()>a)eraFx();else if(S.hl!==undefined&&!S.hq&&level()<ERAS.length&&!hallWhy()&&S.hlTold!==level()){S.hlTold=level();S.news=tr('🏛 {0} büyümeye hazır! Ana binaya dokun, büyüt ve yeni çağa geç.',hallName());}}
function eraFx(){S.eraUp=level();sfx('win');applyNames();tkCache.clear();delete icons.muhtar;delete gimg.muhtar;}ORDER.splice(0,ORDER.length,...QBASE);

// ---- komşu köyün hayatı: kurdukları yapılar görünür; köylüler evle iş arasında gidip gelir ----
const RVS={kul:[0,215],dep:[-370,110],sil:[370,-100],ocak:[-380,-100],ahir:[-95,-195],hiz:[95,-195],asevi:[120,185]};
/* salgında sokaklar seyrelir, kalanların yarısı evinin önünde hasta oturur; aç köyde de az kişi çalışır */function rivalFolk(i){const r=RPOS[i],v=S.rv[i],t=time,e=rivalEra(i),ac=!!v.yp&&v.food<v.pop*.5,n=Math.max(2,Math.round(Math.min(10,2+Math.floor(v.pop/4))*(v.sl?.4:ac?.6:1))),FS=[[-250,150],[250,150],[-290,-20],[290,-20],[-230,-150],[230,-150]],H=[[-70,-30],[75,-10],[-150,30],[-85,60],[75,45],[150,95],[0,110],[-160,100]];
 const W=[];for(let f=0;f<Math.min(6,v.tarla+v.bostan);f++)W.push([FS[f][0],FS[f][1]+20,f<v.tarla?'tarla':'bostan']);for(let k=0;k<Math.min(2,v.oduncu);k++)W.push([k?160:-200,-110,'odun']);if(v.pazar)W.push([-120,185,'pazar']);for(const k of['kul','dep','sil','ocak'])if(v[k])W.push([RVS[k][0],RVS[k][1]+40,k==='ocak'?'tas':k==='kul'?'talim':'is']);if(v.cq&&v.cq.length){const b=rvBuildSpot(v);W.push([b.x,b.y+30,'insaat']);}if(!W.length)W.push([0,150,'odun']);
 const out=[];for(let k=0;k<n;k++){const h=H[k%H.length],w=W[(k*3+i)%W.length],P=22+(k%4)*5,ph=((t/P)+k*.37+i*.11)%1;let u,walk=true;
  if(ph<.25)u=ph/.25;else if(ph<.6){u=1;walk=false;}else if(ph<.85)u=1-(ph-.6)/.25;else{u=0;walk=false;}
  const hasta=v.sl&&k%2===0||ac&&!v.sl&&k%3===0?1:0;if(hasta){u=0;walk=false;}
  out.push({hasta,job:w[2],work:!walk&&u===1,back:walk&&ph>=.6,x:r.x+h[0]+(w[0]-h[0])*u,y:r.y+h[1]+(w[1]-h[1])*u,walk,dir:(ph<.25?1:-1)*(w[0]-h[0]>=0?1:-1),k,shirt:FOLK[(k+i)%FOLK.length],hat:e>=4?'#2b2b2b':k%2?'#c8483a':'#c9a84e',female:k%2===1});}return out;}
function rivalBld(r,v,e){const K=kab()&&e<=2;
 if(v.kul){const x=r.x+RVS.kul[0],y=r.y+RVS.kul[1];if(kab()){for(const dx of[-26,26])poly([[x+dx-22,y+10],[x+dx,y-30],[x+dx+22,y+10]],'#b9a47a');}else if(cag()&&e<=1){oval(x,y-6,40,26,'#8b8d86');oval(x-12,y-14,22,14,'#9a9c95');rect(x-10,y-12,20,22,'#1d1712',9);}else if(cag()&&e<=2){oval(x,y+4,38,12,'#7a6a4a');poly([[x-38,y+4],[x,y-34],[x+38,y+4]],'#b98e5c');rect(x-8,y-10,16,14,'#4a3420',6);}else house(x,y,70,'#cfc0a0','#6b5a3a','#4a3a24');line(x+44,y+10,x+44,y-52,2.5,'#5d4127');poly([[x+45,y-52],[x+66,y-46],[x+45,y-40]],'#8d2f3a');
  for(let k=0;k<Math.min(4,Math.floor(v.guards/2));k++){const px=x-52+k*26+Math.sin(time*1.5+k)*8;person(px,y+36,'#5c7040','#5a4a2c',.85,time*9+k,false);line(px+8,y+38,px+14,y+12,2.5,'#3b2a18');}}
 if(v.dep){const x=r.x+RVS.dep[0],y=r.y+RVS.dep[1];house(x,y,74,'#d8c7a3','#8a5a30','#5d3d20');for(let k=0;k<3;k++)oval(x+46,y+8-k*7,8,6,'#d9c39a');}
 if(v.sil){const x=r.x+RVS.sil[0],y=r.y+RVS.sil[1];house(x,y,70,'#9a9a94','#4f4a46','#3a3634');rect(x+38,y,16,8,'#4b5056',2);for(let k=0;k<3;k++){const q=(time*.5+k/3)%1;oval(x-20+q*10,y-50-q*30,4+q*6,4+q*5,'rgba(80,80,80,'+.4*(1-q)+')');}}
 if(v.ahir){const x=r.x+RVS.ahir[0],y=r.y+RVS.ahir[1];house(x,y,70,'#a9432f','#6d6a66','#3f3d3b');for(let c=0;c<2;c++)animal(x+46+c*16,y+20+c*6,0,1);}
 if(v.asevi){const x=r.x+RVS.asevi[0],y=r.y+RVS.asevi[1];house(x,y,64,'#e9dcc0','#8a4a2a','#5a2e18');for(let k=0;k<2;k++){const q=(time*.4+k/2)%1;oval(x+20+q*8,y-44-q*24,3+q*5,3+q*4,'rgba(230,230,225,'+.5*(1-q)+')');}}
 if(v.hiz){const x=r.x+RVS.hiz[0],y=r.y+RVS.hiz[1];oval(x,y+6,26,10,'#8b8d86');oval(x,y+2,20,7,'#4a93a0');rect(x-8,y-26,16,26,'#c9bfa8',3);}
 if(v.ocak){const x=r.x+RVS.ocak[0],y=r.y+RVS.ocak[1];oval(x+4,y+6,34,9,'#0004');oval(x,y,30,16,'#9a9c94');oval(x-8,y-8,18,10,'#c2c4ba');oval(x+18,y+4,14,8,'#8a8c84');}}
// komşunun inşaat yeri: kuyruktaki yapının türüne göre köyün kenarında
const rvBuildSpot=v=>{if(v.cq[0].x!==undefined)return{x:v.cq[0].x,y:v.cq[0].y+20};const k=v.cq[0].k,n=[...k].reduce((a,c)=>a+c.charCodeAt(0),0);return{x:((n%5)-2)*110,y:-190+((n>>3)%2)*40};};
function rivalLife(r,i){if(cam.z<.22)return;const e=rivalEra(i),t=time,v=S.rv[i],n=Math.min(12,2+Math.floor(v.pop/4)),sn=season();rivalBld(r,v,e);
 if(v.cq&&v.cq.length){const b=rvBuildSpot(v),x=r.x+b.x,y=r.y+b.y,q=Math.min(1,.25+(1-(v.cq[0].d||1)/4)*.75+dayT/DAYLEN*.2);rect(x-34,y-10-40*q,68,40*q+10,'#c9a074',3);for(const dx of[-38,38])line(x+dx,y+10,x+dx,y-60,3,'#7a5530');for(let j=0;j<3;j++)line(x-40,y-10-j*18,x+40,y-10-j*18,2,'#7a5530');}
 // köyün kendi tarlaları ve bostanları, başlarında çalışan köylüler
 const FS=[[-250,150],[250,150],[-290,-20],[290,-20],[-230,-150],[230,-150]];
 for(let f=0;f<Math.min(6,v.tarla+v.bostan);f++){const[fx,fy]=FS[f],x=r.x+fx-55,y=r.y+fy-32,isB=f>=v.tarla;rect(x,y,110,64,'#6b4a2e',5);
  for(let rr=8;rr<60;rr+=11)line(x+6,y+rr,x+104,y+rr,4,sn===3?'#eef3f6':isB?'#4d8f36':['#7fbf3f','#d9b44a','#a8862f',''][sn]);
  if(isB&&sn!==3)for(let k=0;k<6;k++)oval(x+12+k*17,y+20+(k%2)*22,4,4,k%2?'#d6362a':'#e08a27');
  if(sn!==3){const px=x+20+((t*14+f*37)%70);person(px,y+40,FOLK[(f+i)%FOLK.length],'#c9a84e',.9,t*7+f,f%2===1,f%2===1?1:2);line(px+8,y+40,px+20,y+30-Math.abs(Math.sin(t*3+f))*12,2.5,'#7a5530');}}
 if(v.pazar){const px=r.x-120,py=r.y+165;for(let k=0;k<5;k++)poly([[px-40+k*16,py-22],[px-24+k*16,py-22],[px-28+k*16,py-10],[px-44+k*16,py-10]],k%2?'#fff':'#c0392b');rect(px-40,py-10,76,14,'#8a6b40',2);for(let k=0;k<7;k++)oval(px-34+k*10,py-11,3.5,3.5,['#d6362a','#e8952f','#7fbf3f'][k%3]);}
 for(let k=0;k<v.oduncu&&k<2;k++){const ox=r.x+(k?160:-200),oy=r.y-130;for(let j=0;j<3;j++)oval(ox+j*12,oy,6,5.5,'#5d3d20');const a=Math.abs(Math.sin(t*4+k));person(ox-22,oy-12,'#8a5a30','#3f3428',.9,0,false,4);line(ox-14,oy-16,ox-6,oy-30+a*22,3,'#7a5530');}
 {const cx=r.x-175+Math.sin(t*.2+i)*40,cy_=r.y+122;person(cx,cy_-14,'#7a6a4a','#3f3428',1,t*6,false,2);line(cx+11,cy_+4,cx+14,cy_-34,3,'#7a5530');for(let s_=0;s_<3;s_++)animal(cx+24+s_*16,cy_+4+(s_%2)*6,1,1);}
 for(const p of rivalPatrol(i)){person(p.x,p.y-14,'#5c7040','#5a4a2c',1,time*8+p.k,false,-1);line(p.x+10,p.y-8,p.x+12,p.y-30,2.5,'#5d4127');}
 for(const p of rivalPatrol(i).length?[]:rivalFolk(i)){person(p.x,p.y-14,p.shirt,p.hat,1,p.walk?t*8+p.k:0,p.female,anySty(p.k,p.female));if(p.work){const a=Math.abs(Math.sin(t*3+p.k));line(p.x+8,p.y-6,p.x+20,p.y-24+a*20,2.5,'#7a5530');if(p.job==='odun'||p.job==='insaat')poly([[p.x+18,p.y-28+a*20],[p.x+26,p.y-24+a*20],[p.x+19,p.y-19+a*20]],'#9aa3aa');}if(p.back){const c={tarla:'#e2bd4a',bostan:'#5aa33a',odun:'#6b4626',tas:'#9a9c94',pazar:'#c9a23a'}[p.job];if(c)oval(p.x-8,p.y-22,7,6,c);}}
 for(let c=0;c<3;c++)animal(r.x+125+Math.sin(t*.7+c*2+i)*18,r.y+112+c*6,2,Math.cos(t*.7+c)>0?1:-1);
 for(let j=0;j<3;j++){const q=(t*.35+j/3+i*.3)%1,sx=r.x+[-70,75,-150][j],sy=r.y+[-85,-60,-15][j];oval(sx+18+q*16,sy-58-q*36,4+q*8,4+q*7,'rgba(225,225,220,'+.38*(1-q)+')');}
}
function fish(x,y,a){g.save();g.translate(x,y);g.rotate(a||0);oval(0,0,9,4,'#b9c9d2');poly([[-8,0],[-15,-5],[-15,5]],'#8aa0ad');oval(5,-1,1.2,1.2,'#1d2320');g.restore();}
function yurt(x,y,w,c,band){const r=w/2,h=w*.36;
 oval(x+6,y+3,r+8,w*.12,'#0004');
 rect(x-r,y-h,w,h,lin(x-r,0,x+r,0,c,'#b3a585'),3);
 g.beginPath();g.moveTo(x-r-4,y-h+2);g.quadraticCurveTo(x,y-h-w*.62,x+r+4,y-h+2);g.closePath();g.fillStyle=lin(0,y-h-w*.4,0,y-h,c,'#c7b997');g.fill();
 line(x-r,y-h+w*.1,x+r,y-h+w*.1,Math.max(2,w*.045),band);
 for(const f of[-.6,-.2,.2,.6])line(x+f*r,y-h,x+f*r*.35,y-h-w*.25,1,'#0002');
 oval(x,y-h-w*.29,w*.09,w*.03,'#5d4127');
 rect(x-w*.1,y-h*.75,w*.2,h*.75,'#6b2a1a',2);rect(x-w*.075,y-h*.68,w*.15,h*.68,band,1);}
function tug(x,y){line(x,y,x,y-110,3.5,'#5d4127');oval(x,y-113,4.5,4.5,'#e8c455');for(let j=0;j<5;j++)line(x-3+j*1.5,y-106,x-4+j*2,y-78,1.8,'#2a2220');rect(x+3,y-104,26,16,'#a8262b',1);oval(x+14,y-96,4,4,'#fff');oval(x+15.5,y-96,3.3,3.3,'#a8262b');}

// ---- komşu köyler oyuncu yerleştikten sonra kurulur: zayıflar yakına, güçlüler uzağa ----
function setRivals(arr){RPOS.splice(0,RPOS.length,...arr.map(([x,y])=>({x,y})));calcBridges();terrain=null;TD=null;tiles.clear();tilePx=0;}
function genRivals(){if(GEOV===3)return c3Sirala();const Z=MSIZES[MSZ]||MSIZES.dunya;if(Z.R||!SEA())return ringRivals(Z);return genRivalsOld();}
// komşular senin çevrene eşit açılarla dizilir; zayıflar biraz daha yakın, güçlüler biraz daha uzak
function ringRivals(Z){const n=RIVALS.length,R=(WORLD?1.6:1)*(Z.R||2800),ok=(x,y,out)=>x>X0+500&&x<X1-500&&y>Y0+450&&y<Y1-450&&Math.hypot(x-HOME.x,y-HOME.y)>1100&&!(GEOV===2&&(inLake(x,y,420)||onMount(x,y,480)))&&Math.abs(x-riverX(y))>=380&&!(x<1500&&Math.abs(y-cy(x))<260)&&!out.some(r=>Math.hypot(x-r[0],y-r[1])<(WORLD?1400:850))&&(!SEA()||![[0,0],[400,0],[-400,0],[0,300],[0,-300]].some(([a,b])=>landV(x+a,y+b)<.05));
 let best=SEA()?[]:carsiHalka(n,ok)||[];for(let t=0;t<60&&best.length<n;t++){const a0=Math.random()*6.283,out=[];
  for(let k=0;k<n;k++){let put=null;for(let j=0;j<30&&!put;j++){const a=a0+6.283*k/n+(Math.random()-.5)*(j<10?.3:1.2),r=R*(.8+.45*k/Math.max(1,n-1))*(j<10?1:.7+Math.random()*.7),x=HOME.x+Math.cos(a)*r*1.25,y=HOME.y+Math.sin(a)*r*.85;if(ok(x,y,out))put=[Math.round(x),Math.round(y)];}if(put)out.push(put);}
  if(out.length>best.length)best=out;}
 for(let t=0;t<8000&&best.length<n;t++){const x=X0+600+Math.random()*(WW-1200),y=Y0+500+Math.random()*(WH-1000);if(ok(x,y,best))best.push([Math.round(x),Math.round(y)]);}
 best.sort((a,b)=>Math.hypot(a[0]-HOME.x,a[1]-HOME.y)-Math.hypot(b[0]-HOME.x,b[1]-HOME.y));
 const ord=RIVALS.map((_,i)=>i).sort((a,b)=>RIVALS[a][1]-RIVALS[b][1]),res=[];ord.forEach((ri,k)=>res[ri]=best[k]||[HOME.x+900+ri*300,HOME.y-900]);return res;}
function genRivalsOld(){let out=[],gap=1150;
 for(let pass=0;pass<4&&out.length<RIVALS.length;pass++,gap-=120){out=[];for(let t=0;t<(WORLD?40000:6000)&&out.length<RIVALS.length;t++){const x=X0+700+Math.random()*(WW-1400),y=Y0+600+Math.random()*(WH-1100);if(SEA()&&[[0,0],[500,0],[-500,0],[0,400],[0,-400]].some(([a,b])=>landV(x+a,y+b)<.05))continue;
  if(Math.hypot(x-HOME.x,y-HOME.y)<1250||GEOV===2&&(inLake(x,y,420)||onMount(x,y,480))||Math.abs(x-riverX(y))<380||x<1500&&Math.abs(y-cy(x))<260||out.some(r=>Math.hypot(x-r[0],y-r[1])<gap))continue;out.push([Math.round(x),Math.round(y)]);}}
 out.sort((a,b)=>Math.hypot(a[0]-HOME.x,a[1]-HOME.y)-Math.hypot(b[0]-HOME.x,b[1]-HOME.y));
 const ord=RIVALS.map((_,i)=>i).sort((a,b)=>RIVALS[a][1]-RIVALS[b][1]),res=[];ord.forEach((ri,k)=>res[ri]=out[k]||RPOS_DEF[ri%RPOS_DEF.length].map((v,j)=>v+(ri>=10?(j?900:1200)*(ri%5):0)));return res;}
let pickStash=null;
function enterPick(){if(pickStash)return;GEOV=NG&&NG.gv===3?3:2;c3Ayar(NG);applyMap(NG&&NG.map,NG&&NG.mseed);pickStash={h:[HOME.x,HOME.y],r:RPOS.map(r=>[r.x,r.y]),z:MSZ};MSZ=(NG&&NG.msize)||'orta';if(GEOV===3)RCNT=+NG.rn||0;setWorld(NG&&NG.mode);setHome(1e5,1e5);setRivals(GEOV===3?c3Kur().kom:[]);} // boş, el değmemiş harita
function leavePick(){if(!pickStash)return;GEOV=(S&&S.geo)||1;c3Ayar(S||{});applyMap(S&&S.map,S&&S.mseed);RCNT=(S&&S.rcnt)||0;MSZ=pickStash.z;setWorld(S&&S.mode);setHome(...pickStash.h);setRivals(pickStash.r);pickStash=null;}

const fsOn=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
const fsCan=()=>!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
// tam ekran: yalnız dokunuşla ve destekleyen cihazlarda; telefonda yatay kilitlenir
function goFull(force){try{const el=document.documentElement,lock=()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{});}catch(e){}};
 if(fsOn()||!fsCan()||(!force&&!touchDev))return;
 const r=el.requestFullscreen?el.requestFullscreen({navigationUI:'hide'}):el.webkitRequestFullscreen?el.webkitRequestFullscreen():null;if(r&&r.then)r.then(lock).catch(()=>{});else lock();}catch(e){}}
function toggleFull(){if(fsOn()){try{(document.exitFullscreen||document.webkitExitFullscreen).call(document);}catch(e){}}else goFull(true);}
addEventListener('fullscreenchange',()=>{setTimeout(fit,60);render();});addEventListener('webkitfullscreenchange',()=>{setTimeout(fit,60);render();});
function newGameDraft(){NG={fog:fogOn0,msize:'orta',map:'nehir',mseed:1+Math.floor(Math.random()*900000),mode:'cag',koy:pickR(CAGADI),mu:pickR(BEY_E),ulke:tr('Anadolu'),look:{gk:1,...LOOK0,bas:'bork'},reg:'ic',kok:'ciftci',diff:'orta',home:null,slot:0,gv:/v3/.test(location.hash)?3:2,sek:'kita',kay:'dengeli'};menuStep='n1';}
// biçim ya da cinsiyet değişince, oyuncunun yazmadığı (hazır) adlar yeni duruma uyar
function fixNames(){if([...KOYADI,...OBAADI,...CAGADI].includes(NG.koy)&&!koyList(NG.mode).includes(NG.koy))NG.koy=pickR(koyList(NG.mode));const nl=nameList(NG.mode,NG.look.g);if(ALLN.includes(NG.mu)&&!nl.includes(NG.mu))NG.mu=pickR(nl);}
function lookClick(v){const[k,x]=v.split(':'),L=NG.look;if(k!=='g')L.gk=0;/* ten, saç, başlık ya da giysi seçen kendi çizdiği kişiyi görür */
 if(k==='rnd'){NG.look=rndLook(L.g);}
 else if(k==='g'){if(L.g!==x){L.g=x;L.bas=x==='k'?(NG.mode==='kabile'?'hotoz':'yemeni'):(NG.mode==='kabile'?'bork':'fotr');fixNames();}}
 else L[k]=['ten','sac','giy','yz'].includes(k)?+x:x;
 sfx('place');}
function drawLook(c,L){const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const pw=Math.round(w*DPR),ph=Math.round(h*DPR);if(c.width!==pw||c.height!==ph){c.width=pw;c.height=ph;}
 const old=g;g=c.getContext('2d');g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle=lin(0,0,0,h,'#9cc6e0','#f3dca2');g.fillRect(0,0,w,h);
 oval(w*.2,h*.2,w*.16,h*.04,'#ffffffaa');oval(w*.75,h*.14,w*.12,h*.03,'#ffffff88');
 rect(0,h*.8,w,h*.2,'#7aa24a');rect(0,h*.8,w,3,'#5e8a38');
 const s=Math.min(w/30,h/62),bob=Math.sin(time*2)*.5;leader(w/2,h*.8-16*s+bob,s,0,L);g=old;}
Object.assign(ERA_OF,{atolye:1,isleme:1,arastirma:1});
