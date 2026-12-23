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
 for(const e of YER.kat.values())e.r=e.r0.map(q=>q.map(v=>v*(e.s||1)*e.kf));for(const I of YER.iz)I.v=-1;YER.bu=[];}
const frameNoY=()=>R3.kareNo?R3.kareNo():0;
// yıkılan, taşınan ya da biten yapıların duvarı kalkar; başka oyuna geçilince hepsi silinir
function yerTemiz(){const an=(S&&S.mseed)+'|'+HOME.x+'|'+HOME.y+'|'+RPOS.length;if(an!==YER.an){YER.an=an;YER.kat.clear();YER.iz=[];YER.v++;IZC.clear();}const f=frameNoY();for(const[k,e]of YER.kat)if(e.ev&&f-e.f>3){YER.kat.delete(k);YER.v++;}yerSik();}
const yer3=()=>!!(R3.active&&R3.active()&&YER.kat.size);
function yerKutular(b){const L=[];if(yer3()){for(const e of YER.kat.values())if(e.x>b.x1-260&&e.x<b.x2+260&&e.y>b.y1-260&&e.y<b.y2+260)for(const q of e.r)L.push([e.x+q[0],e.y+q[1],e.x+q[2],e.y+q[3]]);}
 else for(const r of obstacles())if(r.b)L.push([r.x1,r.y1,r.x2,r.y2]);return L;}
// köyün ya da komşu köyün ızgarası: 0 boş, 1 duvar, 2 su/dağ, 3 duvara bitişik (geçilir ama tercih edilmez), 4 kıyı şeridi (geçilir, durulmaz)
function yerIz(x,y){const kr=frameNoY()+'|'+time+'|'+YER.v;if(YER.kr!==kr){YER.kr=kr;YER.bu=[];}for(const I of YER.bu)if(x>I.b.x1&&x<I.b.x2&&y>I.b.y1&&y<I.b.y2)return I;const I=yerIz0(x,y);if(I){I.id==='h'?YER.bu.unshift(I):YER.bu.push(I);}return I;}
// ağaç gövdeleri ve kayalar da engeldir (köyün korusu S.res değiştikçe yenilenir)
function yerDogal(b,f){const ic=(x,y)=>x>b.x1&&x<b.x2&&y>b.y1&&y<b.y2,OF=window.SOFF||[[0,0]];if(TD){for(const t of TD.trees)if(ic(t[0],t[1]))f(t[0],t[1],4);for(const t of TD.rocks)if(t[2]>9&&ic(t[0],t[1]))f(t[0],t[1],t[2]*.8);}
 for(const q of S.res||[]){if(q.g>0||!ic(q.x,q.y))continue;if(q.t==='agac'){const n=q.g===0?Math.max(1,Math.ceil((q.n||1)*(q.m?q.a/q.m:1))):q.n||1;for(let j=0;j<n;j++)f(q.x+OF[j%OF.length][0],q.y+OF[j%OF.length][1],3);}else f(q.x,q.y,15);}}
function yerIz0(x,y){let b=null,id='';if(Math.abs(x-HOME.x)<1400&&Math.abs(y-HOME.y)<1050){b={x1:HOME.x-1400,y1:HOME.y-1050,x2:HOME.x+1400,y2:HOME.y+1050};id='h';}
 else{const i=RPOS.findIndex(r=>Math.abs(x-r.x)<700&&Math.abs(y-r.y)<560);if(i>=0){const r=RPOS[i];b={x1:r.x-700,y1:r.y-560,x2:r.x+700,y2:r.y+560};id='r'+i;}else if(S.cpos&&Math.abs(x-S.cpos[0])<420&&Math.abs(y-S.cpos[1])<350){b={x1:S.cpos[0]-420,y1:S.cpos[1]-350,x2:S.cpos[0]+420,y2:S.cpos[1]+350};id='c';}}
 if(!b)return null;const sk=BRIDGES.length+'|'+S.roads.length+'|'+(S.roads.length?S.roads[S.roads.length-1].a+''+S.roads[S.roads.length-1].b:'')+'|'+GEOK+'|'+b.x1+','+b.y1;
 let I=YER.iz.find(q=>q.id===id);const rk=S.day+'|'+(S.res||[]).length+'|'+(TD?TD.trees.length:0);if(I&&I.sk===sk&&I.v===YER.v&&I.m===yer3()&&I.rk===rk)return I;
 if(!I||I.sk!==sk){const w=Math.ceil((b.x2-b.x1)/YH),h=Math.ceil((b.y2-b.y1)/YH),su=new Uint8Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=b.x1+(i+.5)*YH,Y=b.y1+(j+.5)*YH;su[j*w+i]=onMount(X,Y)?2:bridged(X,Y)?0:wetAt(X,Y)?2:wetAt(X-13,Y)||wetAt(X+13,Y)||wetAt(X,Y-9)||wetAt(X,Y+9)?4:0;}
  I={id,sk,b,w,h,su,g:null};YER.iz=YER.iz.filter(q=>q.id!==id).slice(-5);YER.iz.push(I);}
 const g_=I.su.slice(),{w,h}=I;I.rk=rk;yerDogal(b,(X,Y,r)=>{const i0=Math.floor((X-r-b.x1)/YH),i1=Math.floor((X+r-b.x1)/YH),j0=Math.floor((Y-r*.8-b.y1)/YH),j1=Math.floor((Y+r*.8-b.y1)/YH);for(let j=Math.max(0,j0);j<=Math.min(h-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(w-1,i1);i++)if(!g_[j*w+i])g_[j*w+i]=1;});for(const[x1,y1,x2,y2]of yerKutular(b))for(const[p,kod]of[[15,3],[7,1]]){const i0=Math.max(0,Math.floor((x1-p-b.x1)/YH)),i1=Math.min(w-1,Math.floor((x2+p-b.x1)/YH)),j0=Math.max(0,Math.floor((y1-p-b.y1)/YH)),j1=Math.min(h-1,Math.floor((y2+p-b.y1)/YH));
   for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const o=j*w+i,cx=b.x1+(i+.5)*YH,cy_=b.y1+(j+.5)*YH;if(cx<x1-p||cx>x2+p||cy_<y1-p||cy_>y2+p)continue;if(g_[o]===2)continue;if(kod===1)g_[o]=1;else if(!g_[o])g_[o]=3;}}
 I.g=g_;I.v=YER.v;I.m=yer3();return I;}
const yerHuc=(I,x,y)=>{const i=Math.floor((x-I.b.x1)/YH),j=Math.floor((y-I.b.y1)/YH);return i<0||j<0||i>=I.w||j>=I.h?-1:j*I.w+i;};
// burada durulabilir mi (m: hayvanın yarı boyu)
function yerBos(x,y,m){const I=yerIz(x,y);if(!I)return m?dry(x,y)&&dry(x-m,y)&&dry(x+m,y)&&dry(x,y-m*.6)&&dry(x,y+m*.6)&&!onMount(x,y):dry(x,y);const t=(a,b)=>{const o=yerHuc(I,a,b);if(o<0)return dry(a,b);const k=I.g[o];return k===0||k===3;};return t(x,y)&&(!m||t(x-m,y)&&t(x+m,y)&&t(x,y-m*.7)&&t(x,y+m*.7));}
// en yakın boş yer: önce ön cephe (güney), sonra çevre; suyun karşı yakasına atlamaz
function yerBul(x,y,m,maxR){if(!isFinite(x+y)){console.error('yer: bozuk hedef');return{x:HOME.x,y:HOME.y+90};}if(yerBos(x,y,m))return{x,y};const z=zone(x,y),su=wetAt(x,y);for(let r=YH;r<=(maxR||330);r+=YH)for(let k=0;k<20;k++){const a=Math.PI/2+(k%2?1:-1)*Math.ceil(k/2)*Math.PI/10,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;if((su||zone(X,Y)===z)&&yerBos(X,Y,m))return{x:X,y:Y};}return{x,y};}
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
function yerGit(o,q){const I=yerIz(o.x,o.y);if(!I||yerHuc(I,q.x,q.y)<0)return detour(o,q);if(yerAcik(I,o,q)){o.yl=null;return q;}let Y=o.yl;
 if(!Y||Y.v!==I.v||Y.id!==I.id||Math.hypot(Y.x-q.x,Y.y-q.y)>26){const t=performance.now();if(t-YER.butT>14){YER.butT=t;YER.but=0;}if(YER.but>5&&Y&&Y.id===I.id&&Y.i<Y.P.length)return Y.P[Y.i];if(YER.but>9)return o;const P=yerYol(I,o,q);YER.but+=performance.now()-t;if(!P)return q;Y=o.yl={v:I.v,id:I.id,x:q.x,y:q.y,P,i:0};}
 while(Y.i<Y.P.length-1&&(Math.hypot(Y.P[Y.i].x-o.x,Y.P[Y.i].y-o.y)<5||yerAcik(I,o,Y.P[Y.i+1])))Y.i++;return Y.P[Y.i];}
// senaryolu yürüyenler (komşu halkı, çarşı, çocuklar, devriye): istenen yeri izler ama duvardan ve sudan geçmez
const IZC=new Map();
function yerIzle(k,x,y,hiz){if(!isFinite(x+y)){console.error('yer: bozuk konum '+k);return IZC.get(k)||{x:HOME.x,y:HOME.y,mv:false};}const q=yerBul(x,y,0);let o=IZC.get(k);const dt=Math.min(.06,frameDt||.016);if(!o||Math.hypot(o.x-q.x,o.y-q.y)>420||frameNoY()-o.f>90)IZC.set(k,o={x:q.x,y:q.y,mv:false,f:0});o.f=frameNoY();if(IZC.size>700)for(const[a,e]of IZC)if(o.f-e.f>300)IZC.delete(a);
 if(!yerBos(o.x,o.y)){const b=yerBul(o.x,o.y,0);o.x+=(b.x-o.x)*Math.min(1,dt*4);o.y+=(b.y-o.y)*Math.min(1,dt*4);}
 const T=yerGit(o,q),d=Math.hypot(T.x-o.x,T.y-o.y),dq=Math.hypot(q.x-o.x,q.y-o.y),v=Math.max(hiz||40,Math.min(150,dq*1.6))*dt,s=Math.min(d,v);if(d>.01){o.x+=(T.x-o.x)/d*s;o.y+=(T.y-o.y)/d*s;}o.mv=s>.12;return o;}
