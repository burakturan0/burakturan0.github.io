// ORIGEN — modül: kişi kipinde taşıt ve tekne. Köydeki gerçek taşıtlar (S.x, VEH) sürülür, kayıttaki yerleri değişmez; yönetime dönünce işlerine dönerler.
// Tekne kıyıda yapılır ve suda kalır: S.oy.tk={x,y,h}. Türü bilinen buluşa göredir: sal, kayık, motorlu tekne.
Object.assign(KS,{bi:0,ar:0,arY:null,yol:0});// bi: 'a' taşıtta, 't' teknede
// tür: [ağır, tam hız, sürücü yeri x,y (yoksa kapalı kabin), yük alır mı, motorlu mu]
const TST={katir:[30,66,0,18,1,0],kagni:[26,48,-2,18,1,0],atarabasi:[62,140,6,22,1,0],fayton:[70,165,6,32,0,0],traktor:[58,118,-10,22,0,1],romork:[50,98,-10,22,1,1],patpat:[60,130,2,14,1,1],motor:[120,315,-4,16,0,1],kamyonet:[100,245,null,0,1,1],mtraktor:[66,140,-10,22,0,1],earaba:[120,325,null,0,0,1]};
const TKN={sal:[tr('Sal'),42,66,10],kayik:[tr('Kayık'),58,100,18],mtekne:[tr('Motorlu tekne'),110,235,40]},tkTur=()=>{if(!S)return null;if(!cag())return level()>=4?'mtekne':'kayik';return rsHas('balik3')?'mtekne':rsHas('balik2')?'kayik':rsHas('sal0')||(S.don||1)>=4?'sal':null;};
const tkSu=(x,y)=>wetAt(x,y)&&x>X0+80&&x<X1-80&&y>Y0+80&&y<Y1-80,ksAr=()=>KS.ar&&S.x.find(e=>e.id===KS.ar)||null;
const tsYer=e=>KS.arY&&KS.arY.id===e.id?KS.arY:ridePos(e);
// çanta: yük taşıtı sürülürken ya da yanındayken büyür
const ksKap=()=>{const e=KS.bi==='a'?ksAr():KS.arY&&Math.hypot(KS.arY.x-KS.x,KS.arY.y-KS.y)<130?S.x.find(q=>q.id===KS.arY.id):null;return e&&TST[e.k]&&TST[e.k][4]?60:KS.bi==='t'?40:KSMAX;};
{const a=R3.kisiAt;R3.kisiAt=e=>!KS.on||!VEH[e.k]?a(e):KS.bi==='a'&&KS.ar===e.id?0:KS.arY&&KS.arY.id===e.id?KS.arY:null;
 /* geçiş: tekne yalnız suda, taşıt yalnız karada; önündeki pay da denenir */const g=ksGec;ksGec=function(x,y){if(!KS.bi)return g(x,y);const dx=x-KS.x,dy=y-KS.y,l=Math.hypot(dx,dy),p=l>.01?(KS.bi==='t'?20:17)/l:0,fx=x+dx*p,fy=y+dy*p;if(KS.bi==='t')return tkSu(x,y)&&tkSu(fx,fy);return g(x,y)&&!ksSuda(x,y)&&g(fx,fy)&&!ksSuda(fx,fy);};}
const ksBiHiz=kos=>{if(KS.bi==='t'){const q=TKN[tkTur()||'sal'];return kos?q[2]:q[1];}const e=ksAr(),q=e&&TST[e.k]||TST.kagni,yol=(S.roads||[]).length&&typeof speedOn==='function'&&speedOn(KS.x,KS.y)>1;return(kos?q[1]:q[0])*(yol||!q[5]?1:.78);};
const biSon=()=>{KS.bi=0;KS.ar=0;KS.hiz=0;KS.uzG=Math.min(KS.uzG,110);KS.im='';};
function tsBin(e){const p=tsYer(e);if(!TST[e.k])return;KS.x=p.x;KS.y=p.y;KS.ar=e.id;KS.arY=null;KS.bi='a';KS.is=null;KS.blk=0;KS.hiz=0;KS.yol=0;KS.uzG=Math.max(KS.uzG,150);if(p.h!==undefined)KS.hd=p.h;if(!ksGec(KS.x,KS.y)){const b=yerBul(KS.x,KS.y,14);KS.x=b.x;KS.y=b.y;}sfx('place');say(TST[e.k][4]?tr('🛞 {0} senin elinde. Yük taşır: çantan 60 parça alır.',VEH[e.k].n):tr('🛞 {0} senin elinde. Yolda daha hızlı gider.',VEH[e.k].n));}
const inYer=(R,ok)=>{for(const r of R)for(let k=0;k<16;k++){const a=KS.hd+1.57+k*.3927,X=KS.x+Math.sin(a)*r,Y=KS.y+Math.cos(a)*r;if(ok(X,Y))return[X,Y];}return null;};
const kara=(x,y)=>{const b=KS.bi;KS.bi=0;const r=ksGec(x,y)&&!ksSuda(x,y);KS.bi=b;return r;};
function tsIn(){if(KS.bi!=='a')return;const q=inYer([26,34,46],kara);KS.arY={id:KS.ar,x:KS.x,y:KS.y,h:KS.hd};biSon();if(q){KS.x=q[0];KS.y=q[1];}}
// ---- tekne ----
const tkKiyi=()=>{for(const r of[24,40,56,72,90])for(let k=0;k<16;k++){const a=k*.3927,X=KS.x+Math.sin(a)*r,Y=KS.y+Math.cos(a)*r;if(tkSu(X,Y)&&tkSu(X+Math.sin(a)*14,Y+Math.cos(a)*14)&&!bridged(X,Y))return[X,Y,a];}return null;};
function tkYap(){const o=S.oy,q=TKN[tkTur()],y=tkKiyi();if(!q||!y)return;let n=q[3];const c=Math.min(n,o.c.odun);o.c.odun-=c;n-=c;S.wood=Math.max(0,S.wood-n);o.tk={x:Math.round(y[0]),y:Math.round(y[1]),h:+(y[2]+1.57).toFixed(2)};o.en=Math.max(0,o.en-10);sfx('win');say(tr('🛶 {0} suya indi. Yanına gelip binebilirsin.',q[0]));save();}
function tkBin(){const k=S.oy.tk;if(!k)return;KS.x=k.x;KS.y=k.y;KS.hd=k.h||0;KS.bi='t';KS.is=null;KS.blk=0;KS.hiz=0;KS.uzG=Math.max(KS.uzG,150);sfx('place');}
function tkIn(){if(KS.bi!=='t')return;const q=inYer([26,36,48,60,72],kara);if(!q){say(tr('Kıyıya yanaş: burada inecek yer yok'));return;}S.oy.tk={x:Math.round(KS.x),y:Math.round(KS.y),h:+KS.hd.toFixed(2)};biSon();KS.x=q[0];KS.y=q[1];save();}
// ---- bağlanır ----
{const e=ksEt;ksEt=function(){if(KS.on&&KS.bi){if(KS.is)return KS.et=[];const L=[];if(KS.bi==='a')L.push({d:1,id:'tin',ic:'🛞',ad:tr('Taşıttan in'),f:tsIn});else{const k=!!inYer([26,48,72],kara);L.push({d:k?1:3,id:'kiyi',ic:'🏖️',ad:tr('Kıyıya çık'),f:tkIn});if(KS.hiz<12)L.push({d:2,id:'balik',ic:'🎣',ad:tr('Balık tut'),f:()=>ksBaslat('is',4.6,'olta',()=>{if(Math.random()<.8)ksAl('et',tkTur()==='mtekne'?3:2);else say(tr('🎣 Kaçtı! Bir daha dene.'));},{alet:'rod'})});}return KS.et=L.sort((a,b)=>a.d-b.d);}
  e.apply(this,arguments);if(!KS.on||KS.is||KS.at||KS.teh)return KS.et;const L=KS.et.slice(),X=KS.x,Y=KS.y;
  if(!KS.su&&!kab()){let a=null,ad=66;for(const q of S.x){if(!TST[q.k])continue;const p=tsYer(q),d=Math.hypot(p.x-X,p.y-Y);if(d<ad){ad=d;a=q;}}if(a)L.push({d:ad*.45,id:'sur',ic:'🛞',ad:tr('Sür: {0}',VEH[a.k].n),f:()=>tsBin(a)});}
  const k=S.oy.tk,t=tkTur(),kd=k?Math.hypot(k.x-X,k.y-Y):1e9;if(k&&t&&kd<95)L.push({d:kd*.3,id:'tbin',ic:'🛶',ad:tr('Bin: {0}',TKN[t][0]),f:tkBin});
  else if(t&&!KS.su&&kd>420&&KS.et.some(q=>q.id==='balik'||q.id==='ic')||t&&!KS.su&&kd>420&&o_su(X,Y)){const n=TKN[t][3],var_=S.oy.c.odun+(Math.hypot(HOME.x-X,HOME.y-Y)<1600?S.wood:0);if(var_>=n&&tkKiyi())L.push({d:52,id:'tyap',ic:'🛶',ad:tr('{0} yap ({1} odun)',TKN[t][0],n),f:()=>ksBaslat('is',5,'cekic',tkYap,{alet:'hammer'})});}
  L.sort((p,q)=>p.d-q.d);return KS.et=L.slice(0,4);};
 const o_su=(x,y)=>{for(let i=0;i<8;i++)if(ksSuda(x+Math.cos(i*.785)*32,y+Math.sin(i*.785)*32))return true;return false;};
 const son=()=>{KS.bi=0;KS.ar=0;KS.arY=null;};
 const k=ksKapat;ksKapat=function(){if(KS.on&&KS.bi==='t'){const q=inYer([26,48,72,110,160,240],kara);S.oy.tk={x:Math.round(KS.x),y:Math.round(KS.y),h:+KS.hd.toFixed(2)};if(q){KS.x=q[0];KS.y=q[1];}}son();return k.apply(this,arguments);};
 const b=ksBayil;ksBayil=function(){if(KS.bi==='t')S.oy.tk={x:Math.round(KS.x),y:Math.round(KS.y),h:+KS.hd.toFixed(2)};son();return b.apply(this,arguments);};
 const z=ksZip;ksZip=function(){if(KS.bi)return;return z.apply(this,arguments);};const v=ksVur;ksVur=function(){return KS.bi?false:v.apply(this,arguments);};
 const d=omDevret;omDevret=function(){const r=d.apply(this,arguments);if(r)son();return r;};
 const t=ksTik;ksTik=function(dt){const r=t.apply(this,arguments);if(!KS.on||!KS.bi)return r;KS.yol+=KS.hiz*dt;KS.gor=KS.blk=0;if(KS.bi==='a'&&!ksAr())biSon();else if(KS.bi==='t'&&!tkTur())biSon();return r;};}
// ---- çizim: taşıtta ve teknede sürücü oyuncunun kendisidir ----
{const o=R3.kisiCiz;R3.kisiCiz=g=>{o(g);if(!S||!S.oy||S.cevrim||battle)return;const{use,figure,vehModel,shipModel,addLive}=g;
  const otur=(x,y,s)=>{const f=figure({...ksFig(),s:s||.95}),u=f.userData;f.position.set(x,y-9,0);f.rotation.y=Math.PI/2;u.legs.forEach(l=>{l.rotation.x=-1.3;});return f;};
  const t=tkTur(),K=S.oy.tk;if(t&&(K||KS.on&&KS.bi==='t')){const icinde=KS.on&&KS.bi==='t',is=icinde&&KS.is,k=icinde?{x:KS.x,y:KS.y,h:KS.hd}:K,p=use('w:kst:'+t+(icinde?'i'+ksDn()+ksFigK()+(is?'o':''):''),()=>{const m=shipModel(t),gr=new g.Grup();gr.add(m);if(icinde){const f=is?figure(ksFig('rod')):t==='sal'?figure(ksFig()):otur(t==='mtekne'?-6:-8,t==='mtekne'?14:12);if(is||t==='sal'){f.position.set(-8,t==='sal'?5.6:7,0);f.rotation.y=Math.PI/2;}gr.add(f);gr.userData.f=f;}return gr;});
   p.position.set(k.x,Math.sin(time*1.7+k.x*.01)*.7,k.y);p.rotation.order='YXZ';p.rotation.y=k.h-Math.PI/2;const w=icinde?Math.min(1,KS.hiz/180):0;p.rotation.z=(t==='mtekne'?.07*w:0)+Math.sin(time*1.3)*.012;p.rotation.x=Math.sin(time*1.1+1)*.02;if(p.userData.f){const u=p.userData.f.userData;u.kisi=1;u.poz=is?'olta':null;}}
  if(KS.on&&KS.bi==='a'){const e=ksAr();if(!e)return;const q=TST[e.k],m=use('w:ksa:'+e.k+':'+ksDn()+ksFigK(),()=>{const m=vehModel(e.k);if(q[2]!==null){const i=(m.userData.extra||[]).findIndex(f=>f.userData&&f.userData.legs&&f.userData.arms);if(i>=0){m.remove(m.userData.extra[i]);m.userData.extra.splice(i,1);}m.add(otur(q[2],q[3]));}return m;});m.position.set(KS.x,0,KS.y);m.rotation.y=KS.hd-Math.PI/2;m.userData.dist=KS.yol;addLive(m);}};}
{const o=helpHtml;helpHtml=function(){return o.apply(this,arguments)+'<p><b>🛞 '+tr('Taşıt ve tekne')+':</b> '+tr('Köyündeki kağnı, araba ya da motorun yanına gidip sür. Yük taşıtı yanındayken çantan 60 parça alır. Su kıyısında, odunun varsa tekne yapabilirsin: önce sal, sonra kayık ve motorlu tekne. Tekneden balık daha kolay tutulur.')+'</p><p><b>🏜️ '+tr('Bölgeler')+':</b> '+tr('Yeni oyunlarda haritada çöl, bataklık ve karlı bölge vardır. Çöldeki vahada su içebilir, karlı bölgedeki donmuş gölde buz delip balık tutabilirsin; buzda kayarsın. Her bölgenin kendi hayvanları vardır.')+'</p>';};}
// vahada balık ve tekne yoktur; buz gölünde buz delinip balık tutulur
{const e=ksEt;ksEt=function(){e.apply(this,arguments);if(!KS.on||KS.is||KS.bi)return KS.et;if(vahaYak(KS.x,KS.y,260))KS.et=KS.et.filter(q=>q.id!=='balik'&&q.id!=='tyap');if(KS.buz&&!KS.at&&!KS.teh)KS.et=[{d:9,id:'buzbal',ic:'🎣',ad:tr('Buzda balık tut'),f:()=>ksBaslat('is',6,'olta',()=>{if(Math.random()<.7)ksAl('et',2);else say(tr('🎣 Kaçtı! Bir daha dene.'));},{alet:'rod'})},...KS.et].sort((a,b)=>a.d-b.d).slice(0,4);return KS.et;};}
