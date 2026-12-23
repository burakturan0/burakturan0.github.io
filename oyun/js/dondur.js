// Muhtar: Mağaradan Yıldızlara — modül: döndürme. Yapılar, kuyu, tandır, kule, barikat, ağaç 45°, duvarlar 90° adımla döner.
// Açı konumun yanında durur: S.p[i][2], S.hall[2], S.well[2], S.oven[2], S.cons[].r, S.x[].r (0–7; yoksa 0). Eski kayıtta alan yoktur, sorun olmaz.
// Yön: 0 güneye (ekrana) bakar; r3d.js rotation.y = r·π/4. Duvar ızgarası, kapı önü ve çalışma yeri yapıyla birlikte döner.
let dondR=undefined,dondK=null,dondSon=null; // dondR: elde tutulan yapının açısı (undefined: hiç döndürülmedi)
const DOND_X=['kule','barikat','agac'],dondA=r=>(r||0)*Math.PI/4;
// döndürülmüş w×h yarı boyların kapladığı alan
const dondYar=(r,w,h)=>{const q=(r||0)%4;return q===2?[h,w]:q?[(w+h)*.53,(w+h)*.53]:[w,h];};
const dondTur=k=>B[k]||k==='hall'||DOND_X.includes(k)||k in WALLS;
const dondOlur=k=>!!dondTur(k)&&!S.cevrim&&(k in WALLS||R3.active()); // 2B çizimde yalnız duvarın yan görünüşü var
const dondEl=k=>dondK===k?dondR:undefined;
function dondAl(o){if(o.kind==='b')return S.p[o.i]&&S.p[o.i][2]||0;if(o.kind==='x'){const e=entOf(o);return!e?0:e.k in WALLS?(e.dv?(e.v?2:0):undefined):e.r||0;}return o.kind==='hall'?S.hall[2]||0:o.kind==='well'?S.well[2]||0:o.kind==='oven'?S.oven[2]||0:0;}
function dondVer(o,r){const y=a=>{if(r)a[2]=r;else a.length=2;};if(o.kind==='b')y(S.p[o.i]);else if(o.kind==='hall')y(S.hall);else if(o.kind==='well')y(S.well);else if(o.kind==='oven')y(S.oven);else if(o.kind==='x'){const e=entOf(o);if(r)e.r=r;else delete e.r;}}
const dondSec=o=>!!o&&(['b','hall','well','oven'].includes(o.kind)||o.kind==='x'&&!!entOf(o)&&(DOND_X.includes(entOf(o).k)||entOf(o).k in WALLS))&&!S.cevrim&&(R3.active()||o.kind==='x'&&entOf(o).k in WALLS);
// sığdığı ilk açıya döner (yan yana evler birbirine girmez); 180° her zaman sığar
function dondSonraki(k,p,r,cik){const kon=cik(),var_=valid(k,p.x,p.y,r);let y=r;for(let i=0;i<8;i++){y=(y+1)%8;if(!var_||valid(k,p.x,p.y,y))break;}kon();return y;}
function dondNesne(o){if(S.dec!==null||battle){say(tr('Önce karar ver'));return false;}
 if(o.kind==='x'&&entOf(o).k in WALLS){const e=entOf(o);e.v=!e.v;e.dv=1;return true;}
 const p=posOf(o),r=dondAl(o)||0;let y=(r+1)%8;if(o.kind==='b'||o.kind==='hall')y=dondSonraki(keyOf(o),p,r,()=>{setPos(o,9e6,9e6);return()=>setPos(o,p.x,p.y);});dondVer(o,y);return true;}
// az önce konan: yapımda, bitmiş ya da varlık
function dondBul(){const q=dondSon;if(!q||!undo||q.u!==undo)return null;const c=(S.cons||[]).find(c=>c.k===q.k&&c.x===q.x&&c.y===q.y);if(c)return{c};if(q.k==='hall')return{kind:'hall'};const i=S.b.findIndex((k,i)=>k===q.k&&S.p[i][0]===q.x&&S.p[i][1]===q.y);if(i>=0)return{kind:'b',i};const e=S.x.find(e=>e.k===q.k&&e.x===q.x&&e.y===q.y);return e?{kind:'x',id:e.id}:null;}
const dondSonVar=()=>{const o=dondBul();return!!o&&(o.c?dondOlur(o.c.k):dondSec(o));};
function dondBas(){
 if(pick){if(!dondOlur(pick))return;if(dondK!==pick){dondK=pick;dondR=undefined;}if(pick in WALLS)dondR=(dondR===undefined?vertical((ghost||cam).x):dondR===2)?0:2;else dondR=((dondR||0)+1)%8;sfx('place');render();return;}
 if(edit){if(!dondSec(sel))return;const b=JSON.stringify(S);if(dondNesne(sel)){remember(b);sfx('place');save();render();}return;}
 const o=dondBul();if(!o)return;const u=undo;if(o.c){const c=o.c,x=c.x,y=dondSonraki(c.k,{x:c.x,y:c.y},c.r||0,()=>{c.x=9e6;return()=>{c.x=x;};});if(y)c.r=y;else delete c.r;}else if(!dondNesne(o))return;
 remember(u);eylU=null;sfx('place');save();render();}/* geri al, koymadan önceki hâle döner */
const dondDugme=()=>pick?dondOlur(pick):edit?dondSec(sel):dondSonVar();
addEventListener('keydown',e=>{if((e.key==='r'||e.key==='R')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&S&&S.diff!==null&&!menuStep&&!battle&&!e.target.closest('input,textarea')&&dondDugme()){e.preventDefault();dondBas();}});
// yapının önündeki nokta yapıyla döner: kapı, tezgâh, ambar önü, çalışma yeri
function dondNokta(b,r,q){const a=dondA(r),c=Math.cos(a),s=Math.sin(a),dx=q.x-b.x,dy=q.y-b.y;return{...q,x:b.x+dx*c+dy*s,y:b.y-dx*s+dy*c};}
function dondHedef(q){let e=null,er=0,ed=1e9;const bak=(a,k)=>{const dx=q.x-a[0],dy=q.y-a[1];if(Math.abs(dx)>70||dy>74||dy<(OPEN_B.includes(k)?-46:-14))return;const d=Math.hypot(dx,dy);if(d<ed){ed=d;e=a;er=a[2]||0;}};for(let i=0;i<S.b.length;i++)if(S.p[i])bak(S.p[i],S.b[i]);bak(S.hall,'hall');return e&&er?dondNokta({x:e[0],y:e[1]},er,q):q;}
const dondVarMi=()=>!!S.hall[2]||S.p.some(a=>a[2]);
// duvar kesiti (r3d.js kesit) döndürülür: 90° katlarında tam, ara açılarda küçük karelerle
const DOND_KS=new Map();
function dondKesit(L,r,key){if(!r)return L;const k=key+'|'+r;let e=DOND_KS.get(k);if(e&&e.L===L)return e.R;const a=dondA(r),c=Math.cos(a),s=Math.sin(a),R=[],ko=(x1,y1,x2,y2)=>{const X=[],Y=[];for(const[x,y]of[[x1,y1],[x2,y1],[x1,y2],[x2,y2]]){X.push(x*c+y*s);Y.push(-x*s+y*c);}return[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)];};
 for(const[x1,y1,x2,y2]of L){if(r%2===0){R.push(ko(x1,y1,x2,y2));continue;}const n=Math.max(1,Math.ceil((x2-x1)/18)),m=Math.max(1,Math.ceil((y2-y1)/18)),w=(x2-x1)/n,h=(y2-y1)/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const q=ko(x1+i*w,y1+j*h,x1+(i+1)*w,y1+(j+1)*h),t=Math.min(w,h)*.2;R.push([q[0]+t,q[1]+t,q[2]-t,q[3]-t]);}}
 if(DOND_KS.size>300)DOND_KS.delete(DOND_KS.keys().next().value);DOND_KS.set(k,{L,R});return R;}
// çizim: yeni açıya yumuşakça döner
function dondCiz(o,r){if(!o||o.isSprite)return;const t=dondA(r),u=o.userData;if(u.dn===undefined)u.dn=t;let d=t-u.dn;d=Math.atan2(Math.sin(d),Math.cos(d));u.dn=Math.abs(d)<.01?t:u.dn+d*Math.min(1,(frameDt||.016)*12);o.rotation.y=u.dn;}
