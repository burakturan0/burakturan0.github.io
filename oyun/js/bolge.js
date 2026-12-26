// ORIGEN — modül: iklim bölgeleri (çöl, bataklık, kalıcı kar). Haritanın üstüne konan bir katmandır: dağ, nehir, maden, komşu ve çarşı yerleri değişmez.
// Yalnız yeni oyunlarda açıktır (S.bol=1). Eski kayıtların ve ortak dünyanın haritası aynen kalır. Yerler tohumdan hesaplanır, kayda yazılmaz.
const BOLT={col:['🏜️',tr('Çöl'),tr('Su ve gölge yok: çabuk susarsın.'),'#ffe2a6'],bat:['🌿',tr('Bataklık'),tr('Çamur yavaşlatır, kıyısında balık boldur.'),'#cfe0a8'],kar:['❄️',tr('Karlı bölge'),tr('Kar hiç kalkmaz: çabuk acıkır ve yorulursun.'),'#eaf4ff']};
const bolAc=()=>GEOV===3&&!window.CVKUR&&(pickStash?!!(NG&&NG.gv===3):!!(S&&S.bol&&!S.cevrim));
const BOLC=new Map();let bolSus=0;
function bolKur(){if(bolSus||!bolAc())return[];const T=c3Kur();let L=BOLC.get(T.k);if(L)return L;L=[];BOLC.set(T.k,L);if(BOLC.size>6)BOLC.delete(BOLC.keys().next().value);
 const r=c3Rast(MSEED*13+5),m=Math.min(WW,WH),den=C3P.sek!=='kita',nT=WW*WH>4e8?2:1,yer=[...T.kom,T.cars],kara=(x,y)=>!den||c3Kara(x,y)>.02;
 for(let n=0;n<nT;n++)for(const t of['kar','col','bat']){let en=null;
  for(const f of[1,.8,.62,.48]){for(let i=0;i<130;i++){const rx=Math.min(2300,m*(t==='bat'?.15:.19))*f*(.9+r()*.25),ry=rx*(t==='bat'?.7:.66)*(.9+r()*.2),x=Math.round(X0+rx*.8+r()*(WW-rx*1.6)),y=Math.round(Y0+ry*.8+r()*(WH-ry*1.6));
    if(yer.some(q=>Math.hypot((q[0]-x)/(rx+640),(q[1]-y)/(ry+640))<1)||L.some(b=>Math.hypot((b.x-x)/(b.rx+rx+160),(b.y-y)/(b.ry+ry+160))<1))continue;
    let ka=0,su=0,yu=0,N=0,go=0;for(let a=0;a<18;a++){const q=Math.sqrt((a+.5)/18)*.95,X=x+Math.cos(a*2.4)*rx*q,Y=y+Math.sin(a*2.4)*ry*q;N++;if(kara(X,Y))ka++;if(c3YakT(T,X,Y,60))su++;if(T.gol.some(l=>Math.hypot((X-l.x)/(l.rx+60),(Y-l.y)/(l.ry+60))<1))go++;yu+=c3Yuk(X,Y,T);}
    if(ka<N*.86||go>(t==='col'?0:5)||t==='col'&&su>1)continue;const dg=T.dag.filter(q=>!q.te&&Math.hypot((q.x-x)/rx,(q.y-y)/ry)<1).length,ku=(y-Y0)/WH;
    const p=t==='kar'?yu/N*2+Math.min(6,dg)*.22-ku*1.6:t==='col'?ku*1.6-dg*.12-yu/N*.6-su*.4:Math.min(5,su+go*1.5)*.3-yu/N*1.6-dg*.25+(T.bat.some(q=>Math.hypot(q.x-x,q.y-y)<rx)?.5:0);if(!en||p>en.p)en={t,x,y,rx,ry,p,w:r()*6.28};}if(en)break;}
  if(en)L.push(en);}
 // küçük haritada köy yeri azalmasın: seçeneklerin yarısından çoğunu kapatan bölge küçülür, yetmezse kalkar
 bolSus=1;try{const A=[];for(let i=0;i<30;i++)for(let j=0;j<18;j++){const D=c3Deger(Math.round(X0+(i+.5)*WW/30),Math.round(Y0+(j+.5)*WH/18));if(D.d)A.push(D);}
  const kap=b=>A.filter(D=>bolA(b,D.x,D.y)>.1||bolA(b,D.x+420,D.y)>.35||bolA(b,D.x-420,D.y)>.35),alt=Math.min(A.length,Math.max(12,A.length*.6));for(let t=0;t<12;t++){const K=new Set(L.flatMap(kap));if(A.length-K.size>=alt)break;const b=L.slice().sort((a,b)=>kap(b).length-kap(a).length)[0];if(!b)break;if(b.rx>620){b.rx*=.75;b.ry*=.75;}else L.splice(L.indexOf(b),1);}}finally{bolSus=0;}
 return L;}
// ağırlık 0-1: kenarı kıvrımlıdır (r3dkit.js bolK ile aynı biçim)
const bolA=(b,x,y)=>{const dx=(x-b.x)/b.rx,dy=(y-b.y)/b.ry,d=Math.hypot(dx,dy);if(d>1.3)return 0;const a=Math.atan2(dy,dx),e=d*(1+.09*Math.sin(3*a+b.w)+.05*Math.sin(7*a+b.w*2));return c3Yum((1.04-e)/.24);};
function bolge(x,y){let k=0,b=null;for(const q of bolKur()){const v=bolA(q,x,y);if(v>k){k=v;b=q;}}return b&&k>.02?{t:b.t,k,b}:null;}
const bolT=(x,y,e)=>{const q=bolge(x,y);return q&&q.k>(e??.5)?q.t:null;};
// kumullar: yükseklik ızgarasına su hesaplarından önce eklenir, su yatakları onu yine düzler
const bolEv=(b,x,y)=>{const u=(x*Math.cos(b.w)+y*Math.sin(b.w))/520+c3N(x/700,y/700,77)*1.5,f=u-Math.floor(u);return f<.62?c3Yum(f/.62):c3Yum((1-f)/.38);};
const bolKum=(x,y)=>{const q=bolge(x,y);return q&&q.t==='col'?q.k*bolEv(q.b,x,y)*44*(.35+.9*c3N(x/900,y/900,78)):0;};
{const n=c3Not;c3Not=function(){bolSus=1;try{return n.apply(this,arguments);}finally{bolSus=0;}};
 // bölgenin içine köy kurulmaz
 const NE={col:tr('Çöl: ne su var ne ekilecek toprak'),bat:tr('Bataklık: zemin yapı taşımaz'),kar:tr('Karlı bölge: toprak hep donuk, ekin yetişmez')};
 const d=c3Deger;c3Deger=function(x,y){const D=d.apply(this,arguments);if(bolSus||!D.d||!bolAc())return D;const t=bolT(x,y,.12)||bolT(x+420,y,.4)||bolT(x-420,y,.4);return t?{...D,d:0,E:[...D.E,NE[t]],p:0}:D;};
 // zemin boyası: nehirlerden önce serilir
 const b=c3Boya;c3Boya=function(rc){BOLB=rc||1;try{return b.apply(this,arguments);}finally{BOLB=0;}};}
let BOLB=0;const BOLR=new Map();
function bolBoya(rc){for(const q of bolKur()){const X=q.x-q.rx*1.32,Y=q.y-q.ry*1.32,W=q.rx*2.64,H=q.ry*2.64;if(rc&&rc!==1&&(X>rc[2]||X+W<rc[0]||Y>rc[3]||Y+H<rc[1]))continue;const an=C3.k+q.t+q.x;let c=BOLR.get(an);
  if(!c){const w=Math.min(300,Math.ceil(W/16)),h=Math.ceil(w*H/W);c=mk(w,h);const g_=c.getContext('2d'),d=g_.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=X+(i+.5)*W/w,y=Y+(j+.5)*H/h,k=bolA(q,x,y),o=(j*w+i)*4;if(k<=0)continue;const n=c3N(x/170,y/170,q.x&255),m=c3N(x/60,y/60,q.y&255),s=(n*.65+m*.35-.5);let r,g1,b1,a=Math.min(1,k*(1.25+s));
     if(q.t==='col'){const h=bolEv(q,x,y),z=c3Yum((c3N(x/420,y/420,79)-.62)*6);/* sırt açık, çukur koyu; yer yer taşlık düzlük */r=176+h*58+s*26-z*22;g1=134+h*54+s*24-z*14;b1=82+h*46+s*20-z*2;}else if(q.t==='kar'){r=226+s*30;g1=232+s*26;b1=240+s*20;a=Math.min(1,k*1.5);}else{const su=c3Yum((n*.8+m*.2-.56)*5)*c3Yum((k-.55)*4);r=88+s*34-su*34;g1=92+s*34-su*6;b1=54+s*20+su*34;}
     d.data[o]=r;d.data[o+1]=g1;d.data[o+2]=b1;d.data[o+3]=255*Math.max(0,a);}g_.putImageData(d,0,0);BOLR.set(an,c);if(BOLR.size>12)BOLR.delete(BOLR.keys().next().value);}
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,X,Y,W,H);}}
// ağaç, kaya ve çiçek: çölde ağaç yok, karlı bölgede yalnız çam, bataklıkta seyrek
function bolArazi(D){if(!bolKur().length)return;D.trees=D.trees.filter(t=>{const q=bolge(t[0],t[1]);if(!q||q.k<.25)return true;if(q.t==='col')return false;if(q.t==='kar'){t[2]=1;return true;}return c3h(t[0]|0,t[1]|0,5)<.22;});
 D.flo=D.flo.filter(t=>!bolT(t[0],t[1],.3));for(const t of D.rocks)if(bolT(t[0],t[1],.4)==='col')t[3]=1;D.grass=D.grass.filter(t=>{const q=bolT(t[0],t[1],.5);return!q||q==='bat';});
 for(const b of bolKur())if(b.t==='col')for(let i=0;i<26;i++){const a=i*2.4,q=Math.sqrt((i+.5)/26)*.85,x=b.x+Math.cos(a)*b.rx*q+c3h(i,1,3)*90,y=b.y+Math.sin(a)*b.ry*q+c3h(i,2,3)*90;if(!wetAt(x,y)&&!onMount(x,y,30)&&land(x,y)&&!yolda(x,y))D.rocks.push([x,y,9+c3h(i,3,3)*20,1]);}}
// kişi kipi: bölgenin etkisi
const BOLE={col:{hiz:.86,su:2.4,ac:1,en:1.1},bat:{hiz:.64,su:.8,ac:1,en:1.4},kar:{hiz:.8,su:1,ac:1.9,en:1.5}};
const bolEtki=(x,y)=>{const t=bolT(x,y,.45);return t?{t,...BOLE[t]}:null;};
let BOLO=[];/* bölge süslerinin engelleri [x,y,yarıçap] */
// ---- 3B süs: r3d.js zemini kurarken çağırır. Ekran dışındaki bölge çizilmez, zayıf cihazda azalır ----
function bol3(grp,inst,VC_,az,KIT,T){BOLO=[];const Kk=KIT.K,D=new T.Object3D(),C_=new T.Color(),ek=(ge,mt,L,f,go)=>{if(!L.length)return;const m=inst(ge,mt,L.length,1);m.castShadow=!!go;m.receiveShadow=true;L.forEach((p,i)=>{f(p,i);D.updateMatrix();m.setMatrixAt(i,D.matrix);});m.frustumCulled=true;m.computeBoundingSphere();const s=m.boundingSphere;s.radius+=160;return m;},
 dagit=(b,n,k,tz,f)=>{const L=[];for(let i=0;i<n*3&&L.length<n;i++){const a=i*2.39996+b.w,q=Math.sqrt((i+.5)/(n*3))*1.02,x=b.x+Math.cos(a)*b.rx*q+(c3h(i,tz,1)-.5)*130,y=b.y+Math.sin(a)*b.ry*q+(c3h(i,tz,2)-.5)*130;if(bolA(b,x,y)<k||c3h(i,tz,4)>.62||wetAt(x,y)||onMount(x,y,10)||!land(x,y)||yolda(x,y)||f&&!f(x,y))continue;L.push([x,y,c3h(i,tz,3)]);}return L;};
 // kuru ağaç: gövde ve üç çatal dal
 const kuru=()=>{const P=KIT.Parts();P.add(KIT.limb([0,-3,0],[2,34,1],4.2,2.2,8),'#6a5a49',Kk.KUTUK).add(KIT.limb([1.6,26,1],[15,47,6],2,.7,6),'#6a5a49',Kk.KUTUK).add(KIT.limb([2,33,1],[-10,56,-3],1.9,.6,6),'#6a5a49',Kk.KUTUK).add(KIT.limb([1,18,0],[-13,30,7],1.6,.5,6),'#6a5a49',Kk.KUTUK).add(KIT.limb([9,38,4],[20,42,-3],.9,.4,5),'#6a5a49',Kk.KUTUK);return P.geo();};
 for(const b of bolKur()){const z=az?.45:1,al=b.rx*b.ry/2e6;
  if(b.t==='col'){ek(KIT.BUSH[0],KIT.LEAF,dagit(b,Math.round(90*al*z),.3,1),(p,i)=>{const v=5+p[2]*8;D.position.set(p[0],v*.35,p[1]);D.rotation.set(0,i,0);D.scale.set(v*1.2,v*.75,v*1.2);})?.instanceColor;const m=grp.children[grp.children.length-1];if(m&&m.isInstancedMesh)for(let i=0;i<m.count;i++)m.setColorAt(i,C_.set(['#a89a5c','#b8a368','#8f8a52'][i%3]));
   // rüzgârın oyduğu kaya sütunları
   const kt=ek(KIT.rockGeo(1),VC_,dagit(b,Math.round(16*al)+3,.55,2),(p,i)=>{const v=20+p[2]*34;BOLO.push([p[0],p[1],v*.72]);D.position.set(p[0],v*.7,p[1]);D.rotation.set(0,i*2.1,0);D.scale.set(v*.8,v*1.7,v*.7);},1);if(kt)for(let i=0;i<kt.count;i++)kt.setColorAt(i,C_.setRGB(1.75,1.2,.72).multiplyScalar(.85+(i%5)*.06));
   ek(kuru(),VC_,dagit(b,Math.round(7*al)+2,.5,3),(p,i)=>{D.position.set(p[0],0,p[1]);BOLO.push([p[0],p[1],7]);D.rotation.set(0,i*1.9,0);D.scale.setScalar(.7+p[2]*.5);},1);
   // kemikler
   {const P=KIT.Parts();P.add(KIT.ball(4,3.2,5.6,0,3,13),'#e6dcc6',Kk.TEN).add(KIT.limb([0,3.4,-13],[0,3.4,9],1,1,6),'#e6dcc6',Kk.TEN);for(let i=0;i<5;i++)for(const s of[-1,1])P.add(KIT.limb([0,3.6,-9+i*4],[s*6.5,0,-10+i*4],.7,.4,5),'#ddd2ba',Kk.TEN);for(const s of[-1,1])P.add(KIT.limb([s*2.6,5,14],[s*9,9,17],.9,.3,6),'#cbbd9c',Kk.TEN);ek(P.geo(),VC_,dagit(b,Math.round(5*al)+1,.6,6),(p,i)=>{D.position.set(p[0],0,p[1]);D.rotation.set(0,p[2]*6,0);D.scale.setScalar(.8+p[2]*.5);},1);}}
  else if(b.t==='bat'){const m=ek(KIT.tuft(0),KIT.LEAF,dagit(b,Math.round(520*al*z),.25,4),(p,i)=>{const v=1+p[2]*.9;D.position.set(p[0],0,p[1]);D.rotation.set(0,i,0);D.scale.set(v*1.25,v*2.1,v*1.25);});if(m)for(let i=0;i<m.count;i++)m.setColorAt(i,C_.set(['#b9c27a','#8f9a55','#d2bd86'][i%3]));
   ek(kuru(),VC_,dagit(b,Math.round(26*al)+4,.4,5),(p,i)=>{D.position.set(p[0],0,p[1]);BOLO.push([p[0],p[1],7]);D.rotation.set((p[2]-.5)*.2,i*2.3,(p[2]-.5)*.24);D.scale.setScalar(.8+p[2]*.9);},1);
   {const P=KIT.Parts();P.add(KIT.limb([-26,3,0],[24,4,3],5,3.6,9),'#4f4030',Kk.KUTUK).add(KIT.ball(10,1.7,4.4,-7,7.4,0),'#56743a',Kk.KURK).add(KIT.ball(6,1.4,3.6,12,6.8,2),'#647f42',Kk.KURK);ek(P.geo(),VC_,dagit(b,Math.round(12*al)+2,.45,7),(p,i)=>{D.position.set(p[0],0,p[1]);D.rotation.set(0,i*1.7,0);D.scale.setScalar(.8+p[2]*.6);},1);}
   {const P=KIT.Parts();for(let i=0;i<7;i++){const a=i*2.4,q=5+i*2.4;P.add(KIT.ball(3.4-i%3*.6,.35,3.1-i%3*.6,Math.cos(a)*q,.6,Math.sin(a)*q),['#4f7a3a','#5d8a44','#456d35'][i%3],Kk.PARLAK);}ek(P.geo(),VC_,dagit(b,Math.round(46*al*z),.6,8,(x,y)=>c3N(x/170,y/170,b.x&255)>.66),(p,i)=>{D.position.set(p[0],0,p[1]);D.rotation.set(0,i,0);D.scale.setScalar(1+p[2]);});}}
  else{// kar yığını ve buzlu kaya
   const P=KIT.Parts();P.add(KIT.ball(24,7,17,0,-1,0),'#eef3f8',Kk.SIVA).add(KIT.ball(13,6,11,17,-1,8),'#e8eff6',Kk.SIVA);ek(P.geo(),VC_,dagit(b,Math.round(44*al*z),.4,9),(p,i)=>{D.position.set(p[0],0,p[1]);D.rotation.set(0,i*1.3,0);D.scale.setScalar(.7+p[2]*1.2);});
   const m=ek(KIT.rockGeo(2),VC_,dagit(b,Math.round(18*al)+3,.4,10),(p,i)=>{const v=12+p[2]*22;BOLO.push([p[0],p[1],v*.85]);D.position.set(p[0],v*.3,p[1]);D.rotation.set(0,i*1.9,0);D.scale.set(v,v*.95,v*.9);},1);if(m)for(let i=0;i<m.count;i++)m.setColorAt(i,C_.setRGB(1.05,1.25,1.5));}}}
// kameraya en yakın üç bölge gölgelendiriciye gider; bataklığın sisi ve karlı bölgenin kar taneleri
const BOLU={t:0,kar:0,L:[]};
function bolKare(U){const L=bolKur().filter(b=>b.t!=='bat').map(b=>[Math.hypot((cam.x-b.x)/b.rx,(cam.y-b.y)/b.ry),b]).sort((a,b)=>a[0]-b[0]).slice(0,3);for(let i=0;i<3;i++){const b=L[i]&&L[i][1];U.uBl.value[i].set(b?b.x:0,b?b.y:0,b?b.rx:1,b?b.ry:1);U.uBw.value.setComponent(i,b?b.w:0);U.uBs.value.setComponent(i,!b?0:b.t==='kar'?1:-1);}const q=menuStep==='main'?null:bolge(cam.x,cam.y);BOLU.kar=q&&q.t==='kar'?q.k:0;BOLU.bat=q&&q.t==='bat'?q.k:0;BOLU.col=q&&q.t==='col'?q.k:0;}
