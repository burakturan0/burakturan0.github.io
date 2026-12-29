// ORIGEN — modül: hizmet araçları ve iş makineleri (1, 2 ve 18. görseller): bisiklet, otobüs, tır, süt tankeri, itfaiye, ambulans, polis aracı, ekskavatör, buldozer, forklift; şantiyede vinç.
// Mevcut araç düzenine girer (VEH, bakım js/bakim.js, yakıt js/yakit.js, sürüş js/tasit.js); yeni kayıt alanı yoktur. Etkileri var olan sistemlere bağlıdır: afet, hastalık, huzursuzluk, yapım süresi, ambar.
const HZT={bisiklet:{n:tr('Bisiklet'),d:tr('Günde 1 mutluluk. Yakıt istemez'),cost:{wood:4,gold:14},era:3,joy:1,v:80},
 otobus:{n:tr('Otobüs'),d:tr('Köylüleri taşır: günde 3 mutluluk, 8 altın'),cost:{gold:160},era:4,joy:3,gold:8,v:95},
 tir:{n:tr('Tır'),d:tr('Uzak pazara mal götürür: günde 22 altın'),cost:{gold:190},era:4,gold:22,v:95},
 tanker:{n:tr('Süt tankeri'),d:tr('Süt taşır: günde 4 altın, her inek, manda, koyun ve keçi için +2 (en çok 20)'),cost:{gold:140},era:4,get gold(){return Math.min(20,4+2*['inek','manda','koyun','keci'].reduce((t,k)=>t+nx(k),0));},v:90},
 itfaiye:{n:tr('İtfaiye aracı'),d:tr('Orman yangınını hemen söndürür, sel zararını azaltır'),cost:{gold:150},era:4,v:125},
 ambulans:{n:tr('Ambulans'),d:tr('Hastalar daha çabuk iyileşir, hastalık daha az yayılır'),cost:{gold:140},era:4,v:135},
 polis:{n:tr('Polis aracı'),d:tr('Devriye gezer: huzursuzluk azalır, günde 1 mutluluk'),cost:{gold:130},era:4,joy:1,v:135},
 ekskavator:{n:tr('Ekskavatör'),d:tr('Günde 5 taş; yapılar %8 çabuk biter'),cost:{gold:170},era:4,make:{tas:5},v:26},
 buldozer:{n:tr('Buldozer'),d:tr('Günde 2 taş, 3 odun; yapılar %7 çabuk biter'),cost:{gold:160},era:4,make:{tas:2,odun:3},v:24},
 forklift:{n:tr('Forklift'),d:tr('Ambarı düzenler: +60 erzak yeri (en çok iki tane sayılır)'),cost:{gold:90},era:4,v:40},
 pompaj:{n:tr('Pompaj aracı'),d:tr('Sel suyunu boşaltır; köyün suyuna 25 kişilik ekler'),cost:{gold:120},era:4,v:110},
 ayarac:{n:tr('Ay aracı'),d:tr('Ay için denenir, köyde gezdirir: günde 3 mutluluk, 5 altın. Elektrik ister'),cost:{gold:260},era:5,joy:3,gold:5,v:70},
 gezegen:{n:tr('Gezegen keşif aracı'),d:tr('Çevreden örnek toplar: günde 3 taş, 2 bilgi (bilgi en çok iki araçtan). Elektrik ister'),cost:{gold:300},era:5,make:{tas:3},v:38}};
for(const k in HZT){Object.defineProperty(VEH,k,Object.getOwnPropertyDescriptor(HZT,k));ERA_OF[k]=HZT[k].era;AGE_OF[k]=k==='bisiklet'?7:HZT[k].era===5?9:8;if(k!=='bisiklet'){BKM.push(k);YKT[k]=HZT[k].era===5?'e':'p';}}
Object.assign(YKM,{tir:.2,tanker:.17,otobus:.17,ekskavator:.15,buldozer:.15,forklift:.05});
Object.assign(TST,{bisiklet:[78,175,-3,19,0,0],otobus:[92,215,null,0,0,1],tir:[88,215,null,0,1,1],tanker:[86,205,null,0,1,1],itfaiye:[108,285,null,0,1,1],ambulans:[115,310,null,0,1,1],polis:[122,335,null,0,0,1],ekskavator:[34,60,null,0,1,1],buldozer:[34,58,null,0,1,1],forklift:[42,80,null,0,1,1],pompaj:[100,260,null,0,1,1],ayarac:[70,150,null,0,0,1],gezegen:[44,90,null,0,1,1]});
// çalışan (bozuk ya da yakıtsız olmayan) araç var mı
const hzVar=k=>!S.cevrim&&S.x.some(e=>e.k===k&&bkKat(e)>0),hzN=k=>S.x.filter(e=>e.k===k&&bkKat(e)>0).length;
// yapım süresini böler; her makine türü bir kez sayılır
const hzInsa=()=>1+(hzVar('ekskavator')?.08:0)+(hzVar('buldozer')?.07:0),hzDepo=()=>60*Math.min(2,hzN('forklift'));
// hastalık: ambulans iyileşmeyi bir gün öne alır (şifacısız köyde üç gün), yayılmayı azaltır
const hzIyi=()=>hzVar('ambulans')?(hekimVar()?1:3):0;
// keşif aracı: araştırmaya günde 2 bilgi, en çok iki araç
{const o=natureDay;natureDay=function(){const r=o.apply(this,arguments);const n=2*Math.min(2,hzN('gezegen'));if(n&&S.rs){if(S.rs.cur)S.rs.got+=n;else S.rs.bank=(S.rs.bank||0)+n;}return r;};}
// ---- modeller ----
const HZG={otobus:['a_otobus',98],tir:['a_tir',94],tanker:['a_tanker',104],itfaiye:['a_itfaiye',84],ambulans:['a_ambulans',68],polis:['a_polis',60],ekskavator:['a_ekskavator',92],buldozer:['a_buldozer',72],forklift:['a_forklift',46],pompaj:['a_pompaj',70],ayarac:['a_ayarac',48],gezegen:['a_gezegen',40]};
for(const k in HZG)G3AR[k]=[HZG[k][0],HZG[k][1],0,0,[],null];
// bisiklet: ince borular görselden üretilemediği için görseldeki biçim ve renkle kurulur
function hzBisiklet(who){const T=THREE,K=R3._kit,Q=R3._kk,P=K.Parts(),L=(a,b,r,c)=>P.add(K.limb(a,b,r,r,7),c,Q.METAL),S_='#23272b',G='#9aa3aa';for(const x of[-13,13]){P.add(new T.TorusGeometry(8.2,.75,8,26).translate(x,9,0),'#17191b',Q.KUMAS);P.add(new T.TorusGeometry(7.3,.28,6,24).translate(x,9,0),G,Q.METAL);for(let i=0;i<8;i++){const a=i*.785;L([x,9,0],[x+Math.cos(a)*7.2,9+Math.sin(a)*7.2,0],.12,G);}P.add(new T.CylinderGeometry(.9,.9,2.6,10).rotateX(Math.PI/2).translate(x,9,0),G,Q.METAL);}
 L([-1.5,8.4,0],[-6,20,0],.62,S_);L([-1.5,8.4,0],[8.6,20.5,0],.7,S_);L([-5.6,19,0],[8.4,21.6,0],.62,S_);L([-13,9,0],[-1.5,8.4,0],.45,S_);L([-13,9,0],[-5.4,18.4,0],.4,S_);L([13,9,0],[8.4,22.4,0],.62,S_);L([8.4,22.4,0],[7.6,26.4,0],.5,G);L([7.4,26.4,-6.4],[7.4,26.4,6.4],.45,S_);for(const s of[-1,1]){L([7.4,26.4,s*6.2],[4.4,26,s*6.6],.6,'#111');L([-1.5,8.4,s*1.4],[-1.5+s*3,8.4-s*2.4,s*1.8],.35,G);P.add(new T.BoxGeometry(3,.7,2.2).translate(-1.5+s*3,8.2-s*2.4,s*3),'#111',Q.KUMAS);}L([-6,20,0],[-6.6,22.6,0],.45,G);P.add(new T.SphereGeometry(1,10,8).scale(4,1,2.2).translate(-7,23.2,0),'#1a1c1e',Q.KUMAS);P.add(new T.CylinderGeometry(2.6,2.6,.5,14).rotateX(Math.PI/2).translate(-1.5,8.4,1.2),'#70777d',Q.METAL);
 const m=new T.Mesh(P.geo(),R3.VC),g=new T.Group();m.castShadow=m.receiveShadow=true;m.userData.own=true;g.add(m);g.userData.live=[];if(who){const f=who(-6,24.6,'#3f6e9c',1);g.add(f);g.userData.extra=[f];}g.userData.otur=[-6,19];return g;}
// model dosyası inene (ya da klasik ayarda) dek duran eski gövde
const hzEski=k=>['polis','ambulans','pompaj','ayarac'].includes(k)?'earaba':k==='ekskavator'||k==='buldozer'||k==='forklift'||k==='gezegen'?'traktor':'kamyonet';
{const o=vehicle;vehicle=function(k,t,move){return o.call(this,k==='bisiklet'?'motor':HZT[k]?hzEski(k):k,t,move);};}
// ---- şantiyede vinç: Modern Çağ'dan sonra yapımı süren ilk üç yapının başında durur, kolu ağır ağır döner ----
const hzVinc=()=>(cag()?anaCag(S.don||1)>=8:level()>=5)&&!S.cevrim;
function hzCiz(R){if(!S||battle||!hzVinc())return;let n=0;for(const c of S.cons||[]){if(!B[c.k]||n>2)continue;n++;if(!krGorunur(c.x,c.y,160))continue;const o=R.use('kr:vinc:'+c.x+','+c.y,()=>{const m=typeof g3Nes==='function'&&G3.ac&&g3Nes('a_vinc',64);if(!m)return null;const g=new R.T.Group();g.add(m);return g;});if(!o)continue;const w=hzYer(c);o.position.set(w[0],0,w[1]);o.rotation.y=(w[2]?Math.PI:0)+Math.sin(time*.22+c.x)*.5;}}
const HZY=new Map();function hzYer(c){const k=c.x+','+c.y;let q=HZY.get(k);if(!q){q=[c.x+84,c.y-8,0];for(const[x,y,d]of[[84,-8,0],[-84,-8,1],[78,34,0],[-78,34,1]])if(land(c.x+x,c.y+y)&&!wetAt(c.x+x,c.y+y)&&!S.b.some((_,i)=>{const s=slot(i);return near(c.x+x,c.y+y,s,78,54);})){q=[c.x+x,c.y+y,d];break;}if(HZY.size>40)HZY.clear();HZY.set(k,q);}return q;}
{const o=rayhavaCiz;rayhavaCiz=function(R){o.apply(this,arguments);try{hzCiz(R);}catch(e){hataYaz(e,'hizmet');}};}
