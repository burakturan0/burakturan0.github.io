// ORIGEN — modül: kişi kipinde binek, dövüş ve tarla işi. Köyün gerçek atı, gerçek haydut çetesi ve gerçek tarlası kullanılır; ayrı bir sistem kurulmaz.
// Kayda yalnız S.oy.tr eklenir {yer:{g:son gün,n:o günkü iş,b:pay,a:ekin yaşı}}. Binilen atın kayıttaki yeri değişmez: yönetime dönünce kendi yerine döner.
Object.assign(KS,{at:0,atY:null,D:[],kmp:null,vc:0,vt:0,vb:null,sil:0,blk:0,teh:0,kiz:0});
const ksZn=k=>{if(!cag())return 12;const d=S.don||1,q=S.znc&&S.znc[k];return q>=0?Math.max(d-3,Math.min(d,ZNC[k][4][q].d)):Math.max(1,d-3);};let ksTufek=()=>ksZn('silah')>=9;
let ksGucu=()=>{const s=ksZn('silah');return(ksTufek()?20:13)+s*1.15;};const ksZirh=()=>Math.min(.5,ksZn('zirh')*.03);
const ksAkar=()=>battle?!menuStep&&!modalUp:!!(S.spd&&S.dec===null&&!modalUp&&!S.over);
// ---- binek ----
const ksAtYer=e=>KS.atY&&KS.atY.id===e.id?KS.atY:KS.yat&&KS.yat[e.id]?KS.yat[e.id]:R3.hayYer&&R3.hayYer('x:'+e.id)||e;
R3.kisiAt=e=>!KS.on||e.k!=='at'?null:KS.at===e.id?0:KS.atY&&KS.atY.id===e.id?KS.atY:null;// 0: binili, çizme · nesne: bırakıldığı yer
function ksBin(e){const p=ksAtYer(e);KS.at=e.id;KS.atY=null;KS.x=p.x;KS.y=p.y;KS.is=null;KS.blk=0;KS.uzG=Math.max(KS.uzG,130);KS.hiz=0;sfx('place');say(tr('🐎 Ata bindin. Sonuna kadar itersen dörtnala koşar.'));}
function ksIn(){if(!KS.at)return;const id=KS.at;KS.at=0;KS.atY={id,x:KS.x,y:KS.y};for(let k=0;k<12;k++){const a=KS.hd+1.57+k*.5236,X=KS.x+Math.sin(a)*22,Y=KS.y+Math.cos(a)*22;if(ksGec(X,Y)&&!ksSuda(X,Y)){KS.x=X;KS.y=Y;break;}}KS.hiz=0;KS.uzG=Math.min(KS.uzG,110);}
// ---- düşmanlar: çetenin gerçek adamları. Yaklaşınca kampta belirir, yenilen adam çeteden düşer ----
const ksKampN=c=>{const g=c.id&&typeof hyG!=='undefined'?hyG(c.id):null;return g?g.n:c.alive?5:0;};
function ksKamp(){const L=(typeof hyKamp!=='undefined'?hyKamp():[S.camp]).filter(c=>c&&c.alive);let c=null,cd=1e9;for(const q of L){const d=Math.hypot(q.x-KS.x,q.y-KS.y);if(d<cd){cd=d;c=q;}}
 if(KS.kmp&&(!c||KS.kmp.k!==(c.id||0)||cd>1150)){KS.kmp=null;KS.D=KS.D.filter(q=>q.can<=0);}
 if(!c||cd>720)return;if(!KS.kmp)KS.kmp={k:c.id||0,c,t:0,ye:0,top:c.id?0:5};const K=KS.kmp;K.c=c;const sag=KS.D.filter(q=>q.can>0).length,kal=c.id?ksKampN(c):K.top,g=c.id?hyG(c.id):null;
 for(let i=sag;i<Math.min(6,kal);i++){if(K.t>0)break;const a=(K.ye++)*1.9+.6,b=yerBul(c.x+Math.cos(a)*(95+i%3*18),c.y+60+Math.sin(a)*70,8),lid=kal===1||i===0&&!KS.D.some(q=>q.lid&&q.can>0)&&kal<=1,sl=g?g.sl:1,m=Math.round((36+sl*9)*(1+.05*Math.max(0,ksDn()-3)));KS.D.push({id:++KS.kiz,x:b.x,y:b.y,ex:b.x,ey:b.y,hd:a,can:m,max:m,cool:0,vur:0,h:0,s:0,ol:0,lid,sl,f:Math.random()*6});}
 if(K.t>0)K.t-=.18;}
const ksBaris=()=>{const g=KS.kmp&&KS.kmp.k?hyG(KS.kmp.k):null;return!!(g&&(g.anl>S.day||g.par>S.day)&&!KS.kmp.sav);};
let ksKime=()=>KS;/* düşmanın hedefi: oyuncu ya da yoldaşı (js/yoldas.js) */
function ksDusman(dt){const U=[],bar=ksBaris();for(const q of KS.D){if(q.can<=0){q.ol+=dt;continue;}q.cool=Math.max(0,q.cool-dt);q.h=Math.max(0,q.h-dt);if(!(q.vur>0&&q.hw))q.hw=ksKime(q);const H=q.hw,dx=H.x-q.x,dy=H.y-q.y,d=Math.hypot(dx,dy)||1,ev=Math.hypot(q.x-q.ex,q.y-q.ey);q.d=d;
  if(!bar&&!(H===KS&&KS.su)&&(q.s?d<520&&ev<640:d<(KS.kmp&&KS.kmp.sav?420:250)))q.s=1;else if(q.s){q.s=0;q.vur=0;}
  const git=(tx,ty,v)=>{const x=q.x,y=q.y,G=yerGit(q,{x:tx,y:ty})||{x:tx,y:ty};yerAdim(q,G.x,G.y,v*dt,dt);if(ksSuda(q.x,q.y)){q.x=x;q.y=y;}const a=q.x-x,b=q.y-y;if(Math.hypot(a,b)>.05){let f=Math.atan2(a,b)-q.hd;f=Math.atan2(Math.sin(f),Math.cos(f));q.hd+=f*Math.min(1,dt*8);}};
  if(!q.s){/* kampında dolaşır, yarası ağır ağır kapanır */if(ev>26)git(q.ex,q.ey,46);else if(Math.sin(time*.3+q.f)>.75)git(q.ex+Math.cos(time*.1+q.f)*22,q.ey+Math.sin(time*.13+q.f)*18,20);q.can=Math.min(q.max,q.can+dt*3);continue;}
  U.push(q);}
 U.sort((a,b)=>a.d-b.d);U.forEach((q,i)=>{const H=q.hw||KS,yak=i<2||H!==KS,R=KS.at&&H===KS?34:27;q.hdf=Math.atan2(H.x-q.x,H.y-q.y);if(q.h>0)return;/* sendeledi */
  if(q.vur>0){q.vur-=dt;q.hd=q.hdf;if(q.vur<=0){q.vur=0;q.atk=.28;q.cool=1.5+Math.random()*.7;if(q.d<R+14){const v=(7+2.2*q.sl+ksDn()*.35)*(q.lid?1.35:1);if(H===KS)ksYara(v,q);else yldYara(H,v,q);}}return;}
  /* aynı anda en çok iki kişi saldırır, ötekiler çevreler */const tx=yak?H.x:KS.x+Math.sin(q.f*3+time*.25)*78,ty=yak?H.y:KS.y+Math.cos(q.f*3+time*.25)*78;if(yak&&q.d<R){q.hd=q.hdf;if(!q.cool)q.vur=.5;/* kolunu kaldırır: kaçmak ya da siper almak için süre */}else{const x=q.x,y=q.y,a=Math.min(82,60+ksDn());let ay=0;for(const z of U)if(z!==q&&Math.hypot(z.x-q.x,z.y-q.y)<17){ay=1;const l=Math.hypot(q.x-z.x,q.y-z.y)||1;yerAdim(q,q.x+(q.x-z.x)/l*20,q.y+(q.y-z.y)/l*20,24*dt,dt);break;}{const G=yerGit(q,{x:tx,y:ty})||{x:tx,y:ty};/* engelin çevresinden dolaşır */yerAdim(q,G.x,G.y,a*dt,dt);}if(ksSuda(q.x,q.y)){q.x=x;q.y=y;}q.hd=Math.hypot(q.x-x,q.y-y)>.1&&!ay?Math.atan2(q.x-x,q.y-y):q.hdf;}});
 for(let i=KS.D.length-1;i>=0;i--)if(KS.D[i].ol>6)KS.D.splice(i,1);return U.length;}
// oyuncu yara alır: siper ve zırh azaltır
function ksYara(v,q){const o=S.oy,on=q?Math.cos(Math.atan2(q.x-KS.x,q.y-KS.y)-KS.hd):1;let c=1-ksZirh();if(KS.blk&&on>.1&&o.en>3){c*=.2;o.en=Math.max(0,o.en-7);puffs.push({x:KS.x,y:KS.y,t:1,s:'🛡️'});}else{KS.kir=.5;buzz(60);}o.can-=v*c;KS.sil=7;sfx('hit');return v*c;}
// ---- saldırı ----
let ksHedef=()=>{const T_=[],R=atErim()||(ksTufek()?270:KS.at?52:42);for(const q of KS.D)if(q.can>0)T_.push([Math.hypot(q.x-KS.x,q.y-KS.y),q,0]);if(typeof DG!=='undefined')for(const a of DG.L)if(!a.bit&&a.z<30&&(a.sr||KSAV[a.k]>1))T_.push([Math.hypot(a.x-KS.x,a.y-KS.y)-6,a,1]);
 let b=null,bs=1e9;for(const[d,q,h]of T_){if(d>R)continue;let f=Math.atan2(q.x-KS.x,q.y-KS.y)-KS.hd;f=Math.abs(Math.atan2(Math.sin(f),Math.cos(f)));if(f>1.9&&d>30)continue;const s=d+f*(ksTufek()?60:14)+(h&&!WILDPRED.includes(q.k)?40:0);if(s<bs){bs=s;b={q,h,d};}}return b;};
function ksVur(){const o=S.oy;if(!KS.on||KS.vc>0||KS.su||!ksAkar())return false;if(o.en<4){say(tr('⚡ Çok yoruldun: biraz soluklan'));return false;}KS.is=null;KS.sil=7;KS.blk=0;const t=ksTufek();KS.vc=t?1.15:.62;KS.vt=.28;o.en=Math.max(0,o.en-(t?1.5:4));const b=ksHedef();if(b)KS.hd=Math.atan2(b.q.x-KS.x,b.q.y-KS.y);KS.vb={t:t?.04:.13,b};if(t)puffs.push({x:KS.x+Math.sin(KS.hd)*20,y:KS.y+Math.cos(KS.hd)*20,t:.9,s:'💨'});return true;}
// hayvan yara alır; ölürse eti ve derisi çantaya girer
function ksAvYara(q,v){const m={kurt:30,ayi:95,domuz:48,geyik:32,deve:70,manda:85,ren:45}[q.k]||24;q.kc=(q.kc??m)-v;q.km=m;if(q.kc<=0){const w=q.sr&&(S.wild||[]).find(z=>z.id===q.sr),et=w?({30:14,31:11,34:9,35:10,38:10,36:7,37:6,42:7}[yabM(w)]||5):KSAV[q.k]||3;dgOldu(q,'insan');ksAl('et',et);ksAl('deri',et>3?2:1);KS.tehl=0;return true;}return false;}
function ksIsabet(b){b=b&&(b.h?!b.q.bit:b.q.can>0)?b:ksHedef();if(!b)return;const q=b.q,d=Math.hypot(q.x-KS.x,q.y-KS.y);if(d>(atErim()?atErim()+16:ksTufek()?300:KS.at?66:56))return;if(ksTufek()&&Math.random()>.97-d/900)return void puffs.push({x:q.x,y:q.y,t:1,s:tr('ıska')});
 const v=ksGucu()*(.85+Math.random()*.3)*(KS.at&&KS.hiz>150?1.5*srAtK('guc',.4):1)*(KS.h>4?1.25:1)*(S.oy.en<15?.7:1);sfx('hit');puffs.push({x:q.x,y:q.y,t:1.2,s:'-'+Math.round(v)});
 if(b.h){if(ksAvYara(q,v))return;
  /* yırtıcı karşılık verir, otçul kaçar */const yir=WILDPRED.includes(q.k)||q.k==='domuz',l=d||1;q.s='kos';q.t=yir?1.4:3.5;q.tx=yir?KS.x:q.x+(q.x-KS.x)/l*320;q.ty=yir?KS.y:q.y+(q.y-KS.y)/l*320;return;}
 q.can-=v;q.h=.32;q.vur=0;q.s=1;if(KS.kmp){KS.kmp.sav=1;for(const z of KS.D)if(Math.hypot(z.x-q.x,z.y-q.y)<260)z.s=1;}const l=d||1;yerAdim(q,q.x+(q.x-KS.x)/l*14,q.y+(q.y-KS.y)/l*14,7,.03);if(q.can<=0)ksYendi(q);}
function ksYendi(q){q.can=0;q.ol=0;const K=KS.kmp,g=K&&K.k?hyG(K.k):null;S.gold+=2+q.sl;puffs.push({x:q.x,y:q.y,t:1.6,s:'+'+(2+q.sl)+' 🪙'});if(!K)return;
 if(g){g.anl=0;g.par=0;if(K.k)g.n=Math.max(0,g.n-1);g.bir=Math.max(0,g.bir-6);if(g.n<=0&&!g.h){const m=[],gd=hyZafer({pvp:{hy:g.id}},m);S.gold+=gd;S.wins=(S.wins||0)+1;addXp(40);KS.kmp=null;ksZafer(tr('🏴 {0} çetesini dağıttın! Ganimet: {1} altın. Yollar artık daha güvenli.',g.ad,gd));}
  else if(g.n<=0){KS.kmp=null;hySenk();}else if(!KS.D.some(z=>z.can>0)){K.t=2.4;K.ye+=1;}}
 else if(--K.top<=0&&S.camp){const gd=30+(S.raidNo||0)*6;S.camp.alive=false;S.camp.back=S.day+25;S.gold+=gd;S.raid=Math.max(S.raid,S.day+14);KS.kmp=null;ksZafer(tr('🏴 Haydut kampını dağıttın! Ganimet: {0} altın.',gd));}
 save();}
const ksZafer=t=>{say(t);S.news=t;S.happy=Math.min(100,S.happy+4);sfx('win');};
// ---- tarla: emek, bir sonraki hasadın payını artırır (en çok %30); tarla başına günde iki iş ----
const KSTR={tarla:1,bostan:1,meyve:1},ksTrA=i=>{const s=slot(i);return Math.round(s.x)+','+Math.round(s.y);},ksTrB=i=>{const q=S.oy&&S.oy.tr&&S.oy.tr[ksTrA(i)];return q&&S.day-q.g<=3?q:null;};
function ksTarla(i){const k=S.b[i],o=S.oy,T_=o.tr??={},an=ksTrA(i),yas=S.age[i]|0;let q=T_[an];if(!q||S.day-q.g>3||k==='tarla'&&yas<q.a||k!=='tarla'&&q.g!==S.day)q=T_[an]={g:S.day,n:0,b:0,a:yas};if(q.g!==S.day)q.n=0;q.g=S.day;q.a=yas;q.n++;q.b=Math.min(.3,+(q.b+.08).toFixed(2));for(const z in T_)if(S.day-T_[z].g>6)delete T_[z];o.en=Math.max(0,o.en-7);sfx('place');say(tr('🌾 Emeğin toprağa geçti: bu ürünün hasadı %{0} artacak',Math.round(q.b*100)));}
{const o=workMul;workMul=function(i){const r=o.apply(this,arguments);if(!KSTR[S.b[i]])return r;const q=ksTrB(i);return q?r*(1+q.b):r;};}
// ---- var olan işlevlere bağlanır ----
{const o=ksEt;ksEt=function(){
  if(KS.on&&KS.at){const L=[{d:1,id:'in',ic:'🐎',ad:KS.su?tr('Suda inilmez'):tr('Attan in'),f(){if(!KS.su)ksIn();}}];return KS.et=KS.is?[]:L;}
  o.apply(this,arguments);if(!KS.on||KS.is||KS.su)return KS.et;const X=KS.x,Y=KS.y,L=KS.et.slice(),ek=(d,id,ic,ad,f)=>L.push({d,id,ic,ad,f});
  /* at */let a=null,ad=64;for(const e of S.x){if(e.k!=='at'||e.kv||!srYet(e))continue;const p=ksAtYer(e),d=Math.hypot(p.x-X,p.y-Y);if(d<ad){ad=d;a=e;}}if(a)ek(ad*.5,'bin','🐎',tr('Ata bin'),()=>ksBin(a));
  /* tarla */for(let i=0;i<S.b.length;i++){const k=S.b[i];if(!KSTR[k]||k!=='tarla'&&season()===3)continue;const s=slot(i),d=Math.hypot(s.x-X,s.y-Y);if(d>105)continue;const q=ksTrB(i),n=q&&q.g===S.day?q.n:0;if(n>=2||q&&q.b>=.3)break;const yas=S.age[i]|0,is=k==='tarla'?[['ek',tr('Tohum ek')],['sula',tr('Tarlayı sula')],['bic',tr('Hasada yardım et')]][Math.min(2,yas)]:k==='bostan'?['cap',tr('Bostanı çapala')]:['devsir',tr('Meyve topla')];
   ek(d*.25,'tarla',k==='tarla'?'🌾':k==='bostan'?'🥬':'🍎',is[1],()=>{KS.hd=Math.atan2(s.x-X,s.y-Y);ksBaslat('is',4.2,is[0],()=>ksTarla(i),is[0]==='cap'?{alet:'hoe'}:is[0]==='sula'?{alet:'can'}:is[0]==='bic'?{alet:'orak'}:{});});break;}
  /* düşman yakınken iş önerilmez */if(KS.teh)for(let i=L.length-1;i>=0;i--)if(!['bin','ye','birak'].includes(L[i].id))L.splice(i,1);
  L.sort((p,q)=>p.d-q.d);return KS.et=L.slice(0,4);};
 const k=ksKapat;ksKapat=function(){if(!KS.on)return;KS.at=0;KS.atY=null;KS.D=[];KS.kmp=null;KS.vb=null;KS.sil=KS.vc=KS.vt=KS.blk=KS.teh=0;return k.apply(this,arguments);};
 const b=ksBayil;ksBayil=function(){KS.at=0;KS.atY=null;KS.blk=0;KS.vb=null;for(const q of KS.D)q.s=q.vur=0;if(KS.kmp)KS.kmp.sav=0;return b.apply(this,arguments);};
 const z=ksZip;ksZip=function(){if(KS.at){if(!KS.h&&!KS.su&&KS.hiz>40){KS.vh=165;KS.h=.1;}return;}return z.apply(this,arguments);};
 const t=ksTik;ksTik=function(dt){const r=t.apply(this,arguments);if(!KS.on)return r;try{ksEylem(dt);}catch(e){hataYaz(e,'eylem');}return r;};}
function ksEylem(dt){KS.vc=Math.max(0,KS.vc-dt);KS.vt=Math.max(0,KS.vt-dt);KS.kir=Math.max(0,(KS.kir||0)-dt);KS.sil=Math.max(0,KS.sil-dt);if(!ksAkar())return;if(KS.vb&&(KS.vb.t-=dt)<=0){const b=KS.vb.b;KS.vb=null;ksIsabet(b);}
 if(KS.at&&!S.x.some(e=>e.id===KS.at))KS.at=0;if((KS.kn=(KS.kn||0)+dt)>.18){KS.kn=0;if(!battle)ksKamp();}const n=battle?1:ksDusman(dt);let y=0;if(!battle&&typeof DG!=='undefined')for(const a of DG.L)if(a.sr&&!a.bit&&(WILDPRED.includes(a.k)||a.kc!==undefined)&&Math.hypot(a.x-KS.x,a.y-KS.y)<190){y=1;break;}
 KS.teh=n?1:0;KS.gor=n||y||KS.sil||KS.D.some(q=>q.can>0&&q.d<330)?1:0;if(KS.teh)KS.sil=Math.max(KS.sil,2);if(KS.blk&&(S.oy.en<=3||KS.su))KS.blk=0;if(KS.blk){KS.hiz=Math.min(KS.hiz,34);S.oy.en=Math.max(0,S.oy.en-dt*1.5);}
 const e=$('ksd');if(e){const v=(KS.gor?1:0)+(ksTufek()?2:0);if(e.dataset.v!==String(v)){e.dataset.v=v;e.hidden=!KS.gor;e.firstChild.textContent=ksTufek()?'🎯':'⚔️';}e.lastChild.classList.toggle('on',!!KS.blk);const k=$('ksk');k.style.opacity=KS.kir>0?KS.kir*1.1:S.oy.can<25?.28:0;}}
// ---- çizim ----
function ksSilah({silahM,kalM},T_,e){const u=T_.userData,tuf=e>=7,w=silahM(e,'agir',0),h=new w.constructor();h.add(w);h.position.set(0,-6.8,.4);h.rotation.x=tuf?1.57:1.25;u.el[1].add(h);u.tut=tuf?'tufek':null;if(!tuf&&e>=1){const k=kalM(Math.min(e,6),0);k.position.set(-2.6,-4,.6);u.el[0].add(k);u.kalk=1;}}
{const o=R3.kisiCiz;R3.kisiCiz=g=>{if(!KS.on)return;const{use,figure,silahM,kalM,hayM,askerM,AE}=g,sil=KS.sil>0&&!KS.su&&!KS.is;
  if(KS.bi||KS.elde);/* js/tasit.js, js/atolye.js çizer */else if(!KS.at&&!sil)o(g);else{const e=AE(ksZn('silah')),tuf=e>=7,A=KS.at&&S.x.find(q=>q.id===KS.at),f0=use('w:kisi:'+ksDn()+ksFigK()+':'+(sil?'s'+e:'')+(A?'b'+A.id:''),()=>{const T_=figure(ksFig()),u=T_.userData;
    if(sil)ksSilah(g,T_,e);
    if(!A)return T_;const gr=new T_.constructor(),h=hayM('at',A.id);h.rotation.y=-Math.PI/2;gr.add(h);T_.position.y=14;u.binek=1;u.legs.forEach(l=>{l.rotation.x=-1.02;});gr.add(T_);gr.userData.f=T_;gr.userData.at=h;return gr;});
   const f=f0.userData.f||f0,u=f.userData;f0.rotation.order='YXZ';let y=KS.h;if(A&&KS.su)y=-15+Math.sin(time*2)*1.2;if(A){const w=Math.min(1,KS.hiz/190);f0.position.set(KS.x,y,KS.y);const F_=time*9,b=f0.userData.at;if(b.userData.govde)b.userData.govde.rotation.z=w>.5?Math.sin(F_)*.055*w:0;f.position.y=14+(w>.5?Math.max(0,Math.sin(F_+1.2))*2.2*w:0);}else f0.position.set(KS.x,y,KS.y);f0.rotation.y=KS.hd;f0.rotation.x=0;
   u.kisi=1;u.poz=A?null:KS.h>2?'zipla':null;u.hedef=KS.blk||KS.teh||tuf&&KS.sil>4?1:0;u.siper=KS.blk;if(KS.vt>0&&KS.vt>(u.vt0||0))u.atk=.28;u.vt0=KS.vt;}
  for(const q of KS.D){const f=use('w:ksd:'+q.id,()=>askerM(q.lid?'bas':'cap',1,{s:q.lid?1.25:1.1})),u=f.userData;f.rotation.order='YXZ';f.rotation.y=q.hd;if(q.can<=0){const k=Math.min(1,q.ol*2.6);f.position.set(q.x,q.ol>4.5?-(q.ol-4.5)*9:4*k,q.y);f.rotation.x=-1.5*k;u.hedef=0;u.poz=null;continue;}f.rotation.x=q.h>0?-.22*Math.sin(q.h*9.8):0;f.position.set(q.x,0,q.y);u.hedef=q.vur>0||q.s&&q.d<90?1:0;if(q.atk){u.atk=.28;q.atk=0;}}};}
// ---- arayüz ----
{const c=document.createElement('style');c.textContent=`#ksd{position:absolute;right:calc(150px + var(--sr));bottom:calc(14px + var(--sb));display:flex;gap:9px;align-items:flex-end}#ksd[hidden]{display:none}#ksd button{width:58px;height:58px;padding:0;border-radius:50%;font-size:24px;background:#0c1216c9;border:1px solid #ffffff45;touch-action:none}#ksd button:first-child{width:72px;height:72px;font-size:31px;background:#a8402ce0;border-color:#f0a08a}#ksd button.on{background:#3d8f8a;border-color:#fff}
#ksk{position:absolute;inset:0;pointer-events:none;opacity:0;box-shadow:inset 0 0 90px 22px #b3261e;transition:opacity .12s}`;document.head.appendChild(c);
 const h=ksHud;ksHud=function(a){h.apply(this,arguments);if(a)ksEl.insertAdjacentHTML('beforeend','<div id="ksk"></div><div id="ksd" hidden><button data-sv="v" aria-label="'+tr('Saldır')+'">⚔️</button><button data-sv="s" aria-label="'+tr('Siper al')+'">🛡️</button></div>');};
 ksEl.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-sv]');if(b){e.preventDefault();if(b.dataset.sv==='v')ksVur();else{KS.blk=1;KS.sil=7;try{b.setPointerCapture(e.pointerId);}catch(z){}}return;}if(e.pointerType==='mouse'&&!e.target.closest('button')){if(e.button===2){KS.blk=1;KS.sil=7;}}});
 const bi=e=>{if(e.target.closest&&e.target.closest('[data-sv="s"]')||e.button===2)KS.blk=0;};ksEl.addEventListener('pointerup',bi);ksEl.addEventListener('pointercancel',bi);ksEl.addEventListener('contextmenu',e=>e.preventDefault());
 addEventListener('keydown',e=>{if(!KS.on||e.repeat||e.target.closest&&e.target.closest('input,textarea')||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();if(k==='f'){e.preventDefault();e.stopImmediatePropagation();ksVur();}else if(k==='q'){e.stopImmediatePropagation();KS.blk=1;KS.sil=7;}},true);addEventListener('keyup',e=>{if(e.key.toLowerCase()==='q')KS.blk=0;},true);}
// yönetim görünümünde değil, kişi kipinde yaralı düşmanın can çubuğu (r3d.js üst katmanı çağırır)
R3.kisiCan=(proj,rect)=>{const L=KS.D.filter(q=>q.can>0&&q.can<q.max).map(q=>[q.x,q.y,50,q.can/q.max]);if(typeof DG!=='undefined')for(const a of DG.L)if(a.kc>0&&!a.bit)L.push([a.x,a.y,44,a.kc/a.km]);for(const[x,y,h,f]of L){const p=proj(x,h,y);if(!p.ok)continue;rect(p.x-20,p.y,40,6,'#000a',3);rect(p.x-19,p.y+1,38*Math.max(0,f),4,'#e0523a',2);}};
// nasıl oynanır: kişi kipi
{const o=helpHtml;helpHtml=function(){return o.apply(this,arguments)+'<p><b>🚶 '+tr('Dünyada yürü')+':</b> '+tr('Sağdaki 🚶 düğmesiyle köyünde bir insan olursun. Sol yarıda sürükleyip yürü, sonuna kadar itince koş; sağda sürükleyip çevrene bak. Yakınındaki iş sağ altta çıkar: odun kes, su iç, konuş, ata bin, tarlada çalış. Haydut kampına ya da yırtıcıya yaklaşınca ⚔️ ile vur, 🛡️ basılıyken korun. Bayılırsan köyde uyanırsın.')+'</p><p><small>'+tr('Bilgisayarda: C kişi kipi, WASD yürü, Shift koş, Boşluk zıpla, E iş, F saldır, Q ya da sağ tuş siper.')+'</small></p>';};}
