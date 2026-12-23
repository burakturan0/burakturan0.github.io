// Muhtar: Mağaradan Yıldızlara — modül: kim nerede durabilir? Yapıların gerçek duvarları (3B modelden ölçülür), su ve dağ tek ızgarada;
// köylüler, komşu halkı, çocuklar, askerler ve hayvanlar bu ızgarada yol bulur. Kayda bir şey yazmaz, oyun değerlerine dokunmaz.
// kat = duvarlar: anahtar → {x,y,r:[[x1,y1,x2,y2]...],f} (r yapıya göre). R3 yoksa obstacles() dikdörtgenleri kullanılır.
const YER={kat:new Map(),v:0,iz:[],suK:'',but:0,butT:0,an:'',ac:true};
const YH=14; // ızgara gözü
// r3d.js her karede bildirir: bu yapı burada duruyor
function yerKoy(k,x,y,r,s){let e=YER.kat.get(k);if(e&&e.x===x&&e.y===y&&e.r0===r&&e.s===s){e.f=frameNoY();return;}YER.kat.set(k,{x,y,r0:r,s,r:r.map(q=>q.map(v=>v*(s||1))),f:frameNoY(),ev:/^(b|hall|well|oven|cons|x):?/.test(k)&&!k.startsWith('rvy')});YER.v++;}
// yan yana iki yapı çağ atlayınca büyüyüp birbirine değiyorsa ikisi de azıcık küçük çizilir (en çok %26); yerleri ve oyun değerleri değişmez
const yerOlc=k=>{const e=YER.kat.get(k);return e&&e.kf||1;};
function yerSik(){if(YER.sv===YER.v)return;YER.sv=YER.v;const G=new Map();for(const[k,e]of YER.kat){e.kf=1;if(k.startsWith('sur'))continue;const a=/^rvy:(\d+)/.exec(k),g_=a?'r'+a[1]:'h';let L=G.get(g_);if(!L)G.set(g_,L=[]);L.push(e);}
 const ku=(e,q)=>{const m=(e.s||1)*e.kf;return[e.x+q[0]*m,e.y+q[1]*m,e.x+q[2]*m,e.y+q[3]*m];};
 for(const L of G.values())for(let tur=0;tur<9;tur++){let d=false;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const A=L[i],B_=L[j];if(Math.abs(A.x-B_.x)>300||Math.abs(A.y-B_.y)>260||A.kf<.75&&B_.kf<.75)continue;if(A.r0.some(p=>{const a=ku(A,p);return B_.r0.some(q=>{const b=ku(B_,q);return Math.min(a[2],b[2])-Math.max(a[0],b[0])>2&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>2;});})){for(const e of[A,B_])if(e.kf>.75)e.kf-=.03;d=true;}}if(!d)break;}
 for(const e of YER.kat.values())e.r=e.r0.map(q=>q.map(v=>v*(e.s||1)*e.kf));for(const I of YER.iz)I.gv=-1;YER.bu=[];}
// karonun çevresindeki yapıların imzası: uzaktaki bir köyde yapı yüklenince bu karo boşuna yenilenmez
function yerImza(b){let h=0,n=0;if(yer3())for(const e of YER.kat.values())if(e.x>b.x1-260&&e.x<b.x2+260&&e.y>b.y1-260&&e.y<b.y2+260){n++;h+=e.x*1.37+e.y*7.91;for(const q of e.r)h+=(q[0]*3.1+q[1]*5.3+q[2]*11.7+q[3]*17.9)*(1+(e.x%97)/97);}return n+'|'+h.toFixed(2);}
const frameNoY=()=>R3.kareNo?R3.kareNo():0;
// yıkılan, taşınan ya da biten yapıların duvarı kalkar; başka oyuna geçilince hepsi silinir
function yerTemiz(){const an=(S&&S.mseed)+'|'+HOME.x+'|'+HOME.y+'|'+RPOS.length;if(an!==YER.an){YER.an=an;YER.kat.clear();YER.iz=[];YER.v++;IZC.clear();}const f=frameNoY();for(const[k,e]of YER.kat)if(e.ev&&f-e.f>3){YER.kat.delete(k);YER.v++;}yerSik();}
const yer3=()=>!!(R3.active&&R3.active()&&YER.kat.size);
function yerKutular(b){const L=[];if(yer3()){for(const e of YER.kat.values())if(e.x>b.x1-260&&e.x<b.x2+260&&e.y>b.y1-260&&e.y<b.y2+260)for(const q of e.r)L.push([e.x+q[0],e.y+q[1],e.x+q[2],e.y+q[3]]);}
 else for(const r of obstacles())if(r.b)L.push([r.x1,r.y1,r.x2,r.y2]);return L;}
// köyün ya da komşu köyün ızgarası: 0 boş, 1 duvar, 2 su/dağ, 3 duvara bitişik (geçilir ama tercih edilmez), 4 kıyı şeridi (geçilir, durulmaz)
function yerIz(x,y){const kr=frameNoY()+'|'+time+'|'+YER.v;if(YER.kr!==kr){YER.kr=kr;YER.bu=[];}for(const I of YER.bu)if(x>I.b.x1&&x<I.b.x2&&y>I.b.y1&&y<I.b.y2)return I;const I=yerIz0(x,y);if(I){I.id==='h'?YER.bu.unshift(I):YER.bu.push(I);}return I;}
// ağaç gövdeleri ve kayalar da engeldir (köyün korusu S.res değiştikçe yenilenir)
function yerDogal(b,f){const ic=(x,y)=>x>b.x1-60&&x<b.x2+60&&y>b.y1-60&&y<b.y2+60,OF=window.SOFF||[[0,0]];
 if(TD){for(const t of TD.trees)if(t[3]!==0&&ic(t[0],t[1]))f(t[0],t[1],(t[2]===1?6:14)*(t[3]||1));for(const t of TD.rocks)if(t[2]&&ic(t[0],t[1]))f(t[0],t[1],t[2]*.95);}
 for(const c of YER.cali||[])if(ic(c[0],c[1]))f(c[0],c[1],c[2]);
 for(const q of S.res||[]){if(q.g>0||!ic(q.x,q.y))continue;const o=q.m?q.a/q.m:1;if(q.t==='agac'){const n=q.g===0?Math.max(1,Math.ceil((q.n||1)*o)):q.n||1;for(let j=0;j<n;j++)f(q.x+OF[j%OF.length][0],q.y+OF[j%OF.length][1],14*(q.g===-1?.25+.6*o:.85)*(1+((q.id||0)+j)%3*.08)*.86);}else f(q.x,q.y,20*(q.g===-1?.35+.65*o:.55+.45*o));}
 f(WELL.x,WELL.y,18);f(OVEN.x,OVEN.y,17);
 const kut=(x,y,w,h)=>{if(!ic(x,y))return;for(let a=-w;a<=w;a+=10)for(let c=-h;c<=h;c+=10)f(x+a,y+c,4);};
 for(const e of S.x)if(e.k==='agac')f(e.x,e.y,7);else if(!battle){if(e.k==='kule')kut(e.x,e.y,18,14);else if(e.k==='barikat')kut(e.x,e.y,...dondYar(e.r,28,4));else if(e.k in WALLS&&e.q>=.3)e.v?kut(e.x,e.y,3,46):kut(e.x,e.y,46,3);}/* savaşta çit eskisi gibi yavaşlatır, yol değiştirmez */
 for(const c of S.cons||[])if(!OPEN_B.includes(c.k))kut(c.x,c.y,...dondYar(c.r,54,34));
 RPOS.forEach((r,i)=>{const v=S.rv&&S.rv[i];if(v&&v.cq&&Math.abs(r.x-(b.x1+b.x2)/2)<1500)for(const c of v.cq)if(c.x!==undefined)kut(r.x+c.x,r.y+c.y,c.k==='ev'?36:50,c.k==='ev'?20:28);});
 for(const c of typeof hyKamp!=='undefined'?hyKamp():[S.camp])if(c&&c.alive){f(c.x-70,c.y-20,32);f(c.x+60,c.y-30,32);f(c.x-10,c.y-60,32);f(c.x,c.y+30,14);}
 if(S.gv)for(const y of S.gv.Y)y.tip==='kar'?kut(y.x,y.y,30,26):kut(y.x,y.y-8,80,48);
 if(S.yl)for(const y of S.yl.L)if(ic(y.x,y.y)||Math.abs(y.x-(b.x1+b.x2)/2)<1000&&Math.abs(y.y-(b.y1+b.y2)/2)<900){for(const q of y.yp)if(!OPEN_B.includes(q.k))kut(y.x+q.x,y.y+q.y,q.k==='ev'?30:40,q.k==='ev'?22:28);if(y.ins)kut(y.yer[y.ins.p][0],y.yer[y.ins.p][1],40,28);}
 if(S.mezar&&(S.graves||[]).length)kut(S.mezar[0],S.mezar[1],90,38);}
// engellerin özeti: değişince ızgara yenilenir
const yerOzet=()=>{let h=(battle?7:0)+(S.cons||[]).reduce((t,c)=>t+13+(c.r||0)*2.3,0)+(YER.caliV||0)*101+(S.graves||[]).length*3+(typeof hyKamp!=='undefined'?hyKamp():[S.camp]).reduce((t,c)=>t+(c&&c.alive?c.x+c.y*3:0),0)+WELL.x+WELL.y*3+OVEN.x*5+OVEN.y*7+(S.yl?S.yl.L.reduce((t,y)=>t+y.x+y.yp.length*31+(y.ins?y.ins.p*7+3:0),0):0)+(S.gv?S.gv.Y.reduce((t,y)=>t+y.x*1.7+y.y,0):0);for(const e of S.x)if(e.k==='agac'||e.k==='kule'||e.k==='barikat'||e.k in WALLS)h+=e.x*3.1+e.y*7.3+(e.v?11:0)+(e.r||0)*1.9+(e.q>=.3?5:0);for(const v of S.rv||[])if(v.cq)h+=v.cq.length*17;return h;};
const KRX=560,KRY=420;
function yerIz0(x,y,karo){let b=null,id='';if(karo);else if(Math.abs(x-HOME.x)<1400&&Math.abs(y-HOME.y)<1050){b={x1:HOME.x-1400,y1:HOME.y-1050,x2:HOME.x+1400,y2:HOME.y+1050};id='h';}
 else{const i=RPOS.findIndex(r=>Math.abs(x-r.x)<700&&Math.abs(y-r.y)<560);if(i>=0){const r=RPOS[i];b={x1:r.x-700,y1:r.y-560,x2:r.x+700,y2:r.y+560};id='r'+i;}else if(S.cpos&&Math.abs(x-S.cpos[0])<420&&Math.abs(y-S.cpos[1])<350){b={x1:S.cpos[0]-420,y1:S.cpos[1]-350,x2:S.cpos[0]+420,y2:S.cpos[1]+350};id='c';}}
 if(!b){const i=Math.round(x/KRX),j=Math.round(y/KRY);id='t'+i+','+j;b={x1:i*KRX-840,y1:j*KRY-700,x2:i*KRX+840,y2:j*KRY+700};if(!YER.iz.some(q=>q.id===id)){const t=performance.now();if(t-(YER.krT||0)<30)return null;YER.krT=t;}/* karede en çok bir yeni karo */}const sk=BRIDGES.length+'|'+S.roads.length+'|'+(S.roads.length?S.roads[S.roads.length-1].a+''+S.roads[S.roads.length-1].b:'')+'|'+GEOK+'|'+b.x1+','+b.y1;
 let I=YER.iz.find(q=>q.id===id);const rk=S.day+'|'+(S.res||[]).length+'|'+(TD?TD.trees.length:0)+'|'+yerOzet();if(I&&I.sk===sk&&I.g&&I.m===yer3()&&I.rk===rk){if(I.gv===YER.v)return I;if(yerImza(b)===I.im){I.gv=YER.v;return I;}}
 if(!I||I.sk!==sk){const w=Math.ceil((b.x2-b.x1)/YH),h=Math.ceil((b.y2-b.y1)/YH),su=new Uint8Array(w*h),W1=w+1,K=new Uint8Array(W1*(h+1));/* köşeler komşu gözlerle ortak: su bir kez sorulur */for(let j=0;j<=h;j++)for(let i=0;i<=w;i++)K[j*W1+i]=wetAt(b.x1+i*YH,b.y1+j*YH)?1:0;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=j*W1+i,X=b.x1+(i+.5)*YH,Y=b.y1+(j+.5)*YH;su[j*w+i]=onMount(X,Y,6)?2:K[o]||K[o+1]||K[o+W1]||K[o+W1+1]?bridged(X,Y)?0:2:0;}
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=j*w+i;if(!su[o]&&(i&&su[o-1]===2||i<w-1&&su[o+1]===2||j&&su[o-w]===2||j<h-1&&su[o+w]===2)&&!bridged(b.x1+(i+.5)*YH,b.y1+(j+.5)*YH))su[o]=4;}
  I={id,sk,b,w,h,su,g:null};YER.iz=YER.iz.filter(q=>q.id!==id).slice(-44);/* geniş görünümde 20-30 karo gerekir; azı her karede yeniden hesaplatır */YER.iz.push(I);}
 const g_=I.su.slice(),{w,h}=I;I.rk=rk;yerDogal(b,(X,Y,r)=>{r+=6;const r2=r*r,i0=Math.floor((X-r-b.x1)/YH),i1=Math.floor((X+r-b.x1)/YH),j0=Math.floor((Y-r-b.y1)/YH),j1=Math.floor((Y+r-b.y1)/YH),ci=Math.floor((X-b.x1)/YH),cj=Math.floor((Y-b.y1)/YH);for(let j=Math.max(0,j0);j<=Math.min(h-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(w-1,i1);i++){if(g_[j*w+i]===2)continue;const dx=b.x1+(i+.5)*YH-X,dy=b.y1+(j+.5)*YH-Y;if(dx*dx+dy*dy<r2||i===ci&&j===cj)g_[j*w+i]=1;}});for(const[x1,y1,x2,y2]of yerKutular(b))for(const[p,kod]of[[15,3],[7,1]]){const i0=Math.max(0,Math.floor((x1-p-b.x1)/YH)),i1=Math.min(w-1,Math.floor((x2+p-b.x1)/YH)),j0=Math.max(0,Math.floor((y1-p-b.y1)/YH)),j1=Math.min(h-1,Math.floor((y2+p-b.y1)/YH));
   for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const o=j*w+i,cx=b.x1+(i+.5)*YH,cy_=b.y1+(j+.5)*YH;if(cx<x1-p||cx>x2+p||cy_<y1-p||cy_>y2+p)continue;if(g_[o]===2)continue;if(kod===1)g_[o]=1;else if(!g_[o])g_[o]=3;}}
 I.g=g_;I.gv=YER.v;I.im=yerImza(b);I.v=YER.sy=(YER.sy||0)+1;I.m=yer3();return I;}
const yerHuc=(I,x,y)=>{const i=Math.floor((x-I.b.x1)/YH),j=Math.floor((y-I.b.y1)/YH);return i<0||j<0||i>=I.w||j>=I.h?-1:j*I.w+i;};
// burada durulabilir mi (m: hayvanın yarı boyu)
function yerBos(x,y,m){const I=yerIz(x,y);if(!I)return m?dry(x,y)&&dry(x-m,y)&&dry(x+m,y)&&dry(x,y-m*.6)&&dry(x,y+m*.6)&&!onMount(x,y):dry(x,y);const t=(a,b)=>{const o=yerHuc(I,a,b);if(o<0)return dry(a,b);const k=I.g[o];return k===0||k===3;};return t(x,y)&&(!m||t(x-m,y)&&t(x+m,y)&&t(x,y-m*.7)&&t(x,y+m*.7));}
// en yakın boş yer: önce ön cephe (güney), sonra çevre; suyun karşı yakasına atlamaz
function yerBul(x,y,m,maxR){if(!isFinite(x+y)){console.error('yer: bozuk hedef');return{x:HOME.x,y:HOME.y+90};}if(yerBos(x,y,m))return{x,y};const z=zone(x,y),su=wetAt(x,y);for(let r=YH;r<=(maxR||330);r+=YH)for(let k=0;k<20;k++){const a=Math.PI/2+(k%2?1:-1)*Math.ceil(k/2)*Math.PI/10,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;if((su||zone(X,Y)===z)&&yerBos(X,Y,m))return{x:X,y:Y};}if(su||onMount(x,y))for(let r=(maxR||330)+28;r<=900;r+=28)for(let k=0;k<24;k++){const a=k*Math.PI/12,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;if(yerBos(X,Y,m))return{x:X,y:Y};}
 const M_=onMount(x,y);if(M_){/* ızgara hazır değilken bile dağın içinde kalmaz: eteğine çıkar */const a0=Math.atan2(y-M_.y,(x-M_.x)/1.15);for(let k=0;k<24;k++){const a=a0+(k%2?1:-1)*Math.ceil(k/2)*Math.PI/12,r=M_.r*.85+26,X=M_.x+Math.cos(a)*r*1.15,Y=M_.y+Math.sin(a)*r;if(dry(X,Y)&&!onMount(X,Y))return{x:X,y:Y};}}
 return{x,y};}
function yerAcik(I,a,b){const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.max(1,Math.ceil(d/(YH*.5)));for(let i=1;i<=n;i++){const o=yerHuc(I,a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n);if(o>=0&&(I.g[o]===1||I.g[o]===2))return false;}return true;}
// A*: su geçilmez, duvar ancak başka çare yoksa (dört yanı kapalı yapı) çok pahalıya geçilir
let YG=null;function yerYol(I,a,b){const{w,h,g:G}=I,n=w*h,s=yerHuc(I,a.x,a.y),t=yerHuc(I,b.x,b.y);if(s<0||t<0)return null;if(!YG||YG.n<n)YG={n,c:new Float32Array(n),p:new Int32Array(n),d:new Uint8Array(n)};const{c,p,d}=YG;c.fill(1e9,0,n);d.fill(0,0,n);
 const tx=t%w,ty=(t/w)|0,H=o=>{const X=Math.abs(o%w-tx),Y=Math.abs(((o/w)|0)-ty);return Math.max(X,Y)+.414*Math.min(X,Y);},Q=[],F=[];
 const koy=(o,f)=>{let i=Q.length;Q.push(o);F.push(f);while(i){const u=(i-1)>>1;if(F[u]<=f)break;Q[i]=Q[u];F[i]=F[u];i=u;}Q[i]=o;F[i]=f;},al=()=>{const o=Q[0],e=Q.pop(),f=F.pop(),L=Q.length;if(L){let i=0;for(;;){let k=2*i+1;if(k>=L)break;if(k+1<L&&F[k+1]<F[k])k++;if(F[k]>=f)break;Q[i]=Q[k];F[i]=F[k];i=k;}Q[i]=e;F[i]=f;}return o;};
 c[s]=0;p[s]=-1;koy(s,H(s));let ok=false,say_=0,ey=s,eh=1e9;while(Q.length&&say_++<26000){const o=al();if(d[o])continue;d[o]=1;if(o===t){ok=true;break;}{const q=H(o);if(q<eh){eh=q;ey=o;}}const x=o%w,y=(o/w)|0;
  for(let k=0;k<8;k++){const dx=[1,-1,0,0,1,1,-1,-1][k],dy=[0,0,1,-1,1,-1,1,-1][k],X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const q=Y*w+X,z=G[q];if(d[q]||z===2&&q!==t)continue;if(k>3&&((G[y*w+X]|0)===1||(G[y*w+X]|0)===2||G[Y*w+x]===1||G[Y*w+x]===2))continue;const m=c[o]+(k>3?1.414:1)*(z===1?45:z===4?5:z===3?1.6:1);if(m<c[q]){c[q]=m;p[q]=o;koy(q,m+H(q));}}}
 const L=[];for(let o=ok?t:ey;o>=0;o=p[o])L.push({x:I.b.x1+(o%w+.5)*YH,y:I.b.y1+(((o/w)|0)+.5)*YH});L.reverse();if(ok)L[L.length-1]={x:b.x,y:b.y};
 const P=[];let i=0,o={x:a.x,y:a.y};while(i<L.length-1){let k=Math.min(L.length-1,i+40);while(k>i+1&&!yerAcik(I,o,L[k]))k--;P.push(L[k]);o=L[k];i=k;}return P.length?P:[ok?{x:b.x,y:b.y}:{x:a.x,y:a.y}];} // ulaşılamıyorsa (köprü yok) en yakın noktaya kadar
// o'nun q'ya giderken şu an yürüyeceği nokta
function yerGit(o,q){let I=yerIz(o.x,o.y);if(!I)return detour(o,q);if(yerHuc(I,q.x,q.y)<0){/* hedef ızgaranın dışında: çevredeki karoda hedefe doğru gidilebilen son noktaya kadar */const K=yerIz0(o.x,o.y,1);if(!K)return o.yl&&o.yl.P[o.yl.i]||detour(o,q);I=K;const b=I.b,dx=q.x-o.x,dy=q.y-o.y,m=30,tx=dx>0?(b.x2-m-o.x)/dx:dx<0?(b.x1+m-o.x)/dx:9,ty=dy>0?(b.y2-m-o.y)/dy:dy<0?(b.y1+m-o.y)/dy:9,t=Math.min(1,tx,ty);const h=o.uz;if(h&&h.id===I.id&&Math.hypot(h.qx-q.x,h.qy-q.y)<60)q=h;else{const n=yerBul(o.x+dx*t,o.y+dy*t,0,560),qx=q.x,qy=q.y;q=o.uz={id:I.id,qx,qy,x:Math.max(b.x1+8,Math.min(b.x2-8,n.x)),y:Math.max(b.y1+8,Math.min(b.y2-8,n.y))};}}if(yerAcik(I,o,q)){o.yl=null;return q;}let Y=o.yl;
 if(!Y||Y.v!==I.v||Y.id!==I.id||Math.hypot(Y.x-q.x,Y.y-q.y)>26){const t=performance.now();if(t-YER.butT>14){YER.butT=t;YER.but=0;}if(YER.but>5&&Y&&Y.id===I.id&&Y.i<Y.P.length)return Y.P[Y.i];if(YER.but>9)return o;const P=yerYol(I,o,q);YER.but+=performance.now()-t;if(!P)return q;Y=o.yl={v:I.v,id:I.id,x:q.x,y:q.y,P,i:0};}
 while(Y.i<Y.P.length-1&&(Math.hypot(Y.P[Y.i].x-o.x,Y.P[Y.i].y-o.y)<5||yerAcik(I,o,Y.P[Y.i+1])))Y.i++;return Y.P[Y.i];}
// tek adım: suya, duvara, ağaca, taşa girmez; önü kapalıysa yanından kayar. Dört yanı kapalı kalan (o.sk) sonunda geçebilir
const yerGec=(x,y)=>{const I=yerIz(x,y);if(!I)return dry(x,y)&&!onMount(x,y);const o=yerHuc(I,x,y);return o<0?dry(x,y):I.g[o]!==1&&I.g[o]!==2;};
function yerAdim(o,tx,ty,v,dt){if(o.xg){stepDry(o,tx,ty,v);return;}const dx=tx-o.x,dy=ty-o.y,d=Math.hypot(dx,dy);if(d<.01)return;if(!yerGec(o.x,o.y)){/* içeride kaldıysa en yakın boşluğa çıkar */const b=yerBul(o.x,o.y,0),e=Math.hypot(b.x-o.x,b.y-o.y),k=Math.min(e,Math.max(v,1.2));if(e>.01){o.x+=(b.x-o.x)/e*k;o.y+=(b.y-o.y)/e*k;}return;}
 const s=Math.min(d,v),n=Math.max(1,Math.ceil(s/7)),a=s/n;let X=o.x,Y=o.y;for(let i=0;i<n;i++){const x=X+dx/d*a,y=Y+dy/d*a;if(yerGec(x,y)){X=x;Y=y;continue;}const ya=Math.abs(dx)>=Math.abs(dy)?[[a*Math.sign(dx),0],[0,a*(Math.sign(dy)||1)]]:[[0,a*Math.sign(dy)],[a*(Math.sign(dx)||1),0]];let g_=false;for(const[p,q]of ya)if(yerGec(X+p,Y+q)){X+=p;Y+=q;g_=true;break;}if(!g_)break;}
 const y_=Math.hypot(X-o.x,Y-o.y);if(y_<s*.2){o.sk=(o.sk||0)+(dt||.016);o.yl=null;if(o.sk>1.6&&dry(o.x+dx/d*s,o.y+dy/d*s)){o.x+=dx/d*s;o.y+=dy/d*s;return;}}else o.sk=0;o.x=X;o.y=Y;}
// senaryolu yürüyenler (komşu halkı, çarşı, çocuklar, devriye): istenen yeri izler ama duvardan ve sudan geçmez
const IZC=new Map();
function yerIzle(k,x,y,hiz){if(!isFinite(x+y)){console.error('yer: bozuk konum '+k);return IZC.get(k)||{x:HOME.x,y:HOME.y,mv:false};}const q=yerBul(x,y,0);let o=IZC.get(k);const dt=Math.min(.06,frameDt||.016);if(!o||Math.hypot(o.x-q.x,o.y-q.y)>420||frameNoY()-o.f>90)IZC.set(k,o={x:q.x,y:q.y,mv:false,f:0});o.f=frameNoY();if(IZC.size>700)for(const[a,e]of IZC)if(o.f-e.f>300)IZC.delete(a);
 if(!yerBos(o.x,o.y)){const b=yerBul(o.x,o.y,0);o.x+=(b.x-o.x)*Math.min(1,dt*4);o.y+=(b.y-o.y)*Math.min(1,dt*4);}
 const T=yerGit(o,q),d=Math.hypot(T.x-o.x,T.y-o.y),dq=Math.hypot(q.x-o.x,q.y-o.y),v=Math.max(hiz||40,Math.min(150,dq*1.6))*dt,s=Math.min(d,v);const x0=o.x,y0=o.y;if(d>.01)yerAdim(o,T.x,T.y,s,dt);o.mv=Math.hypot(o.x-x0,o.y-y0)>.12;return o;}
// kervan, elçi ve köyler arası yolların üstünde ağaç, kaya, çalı bitmez
let YTK='',YTL=null;function yolNokta(){const k=WORLD+'|'+HOME.x+','+HOME.y+'|'+RPOS.map(r=>r.x+','+r.y).join(';')+'|'+(S&&S.cpos?S.cpos.join():'');if(k===YTK&&YTL)return YTL;YTK=k;YTL=new Set();const L=[];try{for(let i=0;i<RPOS.length;i++){const P=roadPts(i);if(P)L.push(P);}for(const c of caravanRoutes())L.push(c.P);}catch(e){}
 for(const P of L)for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/14));for(let j=0;j<=n;j++){const x=Math.round((a.x+(b.x-a.x)*j/n)/16),y=Math.round((a.y+(b.y-a.y)*j/n)/16);for(let u=-2;u<3;u++)for(let v=-2;v<3;v++)YTL.add((x+u)*100003+y+v);}}return YTL;}
const yolUstu=(x,y)=>yolNokta().has(Math.round(x/16)*100003+Math.round(y/16));
// kervan ve elçiler de ekrandayken rotalarını izler ama ağaçtan, kayadan, yapıdan geçmez
const yolcu=(ad,L)=>L.map((c,n)=>{if(Math.abs(c.x-cam.x)>VW/cam.z*.6+500||Math.abs(c.y-cam.y)>VH/cam.z*.9+500)return c;const o=yerIzle(ad+(c.sd??n),c.x,c.y,55);return{...c,x:o.x,y:o.y};});
{const e=envoys;envoys=function(){return yolcu('elc',e());};}
