// Muhtar: Mağaradan Yıldızlara — modül: üretimin görünen yüzü. Yeni bir hesap yapmaz; var olan sayıları gösterir:
// ambarın önündeki yığın = depodaki stok, hamal = pazarın o gün sattığı fazla mal, baca dumanı = başında işçisi olan atölye. Kayda yazmaz.
const UR={H:new Map(),k:''};
// yığının basamağı: 0 boş … 4 dolu
const urBas=(a,b)=>a<=0?0:Math.max(1,Math.min(4,Math.ceil(a/Math.max(1,b)*4)));
// pazara gidecek fazla mal var mı? (gün sonu satışıyla aynı ölçü: erzakta kişi başı 3 ayrılır; odunda ana binaya ayrılan)
function urYuk(){if(S.pop<=S.guards)return null;const f=S.food-S.pop*3,w=S.wood-Math.max(40,cag()&&level()<ERAS.length?Math.round(hallCost().wood*1.2):0);return f>4&&f>=w?'erzak':w>4?'odun':null;}
const urCalisir=()=>{const on=new Set((S.asg||[]).map(a=>a.j));return i=>on.has('b'+i)&&!(S.asg.find(a=>a.j==='b'+i)||{}).hs;};
// duman çıkan yerler: [x, y, z] yapının ortasına göre; 10. çağdan sonra js/yapicag.js bacalarıyla aynı yer
const URB={atolye:[[44,-32,70],[0,-6,56]],isleme:[[66,-34,66],[-20,0,64]],ekmek:[[20,-30,64],[34,-14,62]],asevi:[[38,-28,54],[20,-8,54]],lokanta:[null,[24,-8,56]]};
function uretimCiz(R){if(!S||battle||S.cevrim)return;const PH=phase(),d=cag()?S.don:0,z=cam.z;if(z<.22)return;
 const yakin=(x,y,p)=>Math.abs(x-cam.x)<VW/z*.6+p&&Math.abs(y-cam.y)<VH/z*.8+p,cal=urCalisir();
 /* depo önündeki yığın */const e=d>=18?3:d>=13?2:d>=10?1:0,fb=urBas(S.food,storeCap()),wb=urBas(S.wood,240);let n=0;
 S.b.forEach((k,i)=>{if(k!=='ambar')return;n++;const s=slot(i);if(!yakin(s.x,s.y,200)||n>4)return;const f=n===1?fb:Math.max(0,fb-1),w=n===1?wb:0;if(!f&&!w)return;const o=R.use('urs:'+i+':'+f+':'+w+':'+e+(d>=10?'y':''),()=>urYigin(R,f,w,e,d));if(!o)return;const p=dondNokta(s,s.r,{x:s.x-(d>=10?66:58),y:s.y+(d>=10?38:44)});o.position.set(p.x,0,p.y);o.rotation.y=-(s.r||0);});
 /* çalışan ocağın dumanı: en çok beş yapı */if(PH==='is'&&z>.3){let m=0;for(let i=0;i<S.b.length&&m<5;i++){const u=URB[S.b[i]];if(!u||!cal(i))continue;const b=d>=10?u[0]:d>=3?u[1]:null;if(!b||d>=14&&S.b[i]!=='isleme'&&S.b[i]!=='ekmek')continue;const s=slot(i);if(!yakin(s.x,s.y,120))continue;if(S.b[i]==='ekmek'&&lvOf(i)===1&&d<10)continue;/* onun dumanı zaten var */m++;const p=dondNokta(s,s.r,{x:s.x+b[0],y:s.y+b[1]});R.duman('ur'+i,p.x,b[2],p.y,i);}}
 urHamal(R,PH,d,e,yakin);}
function urYigin(R,f,w,e,d){const{T,KIT,KK,kd,box,cyl,sph,SC,bake}=R,g=new T.Group();
 for(let i=0;i<f*2;i++){const a=i%3,b=i/3|0,x=a*11+(b%2)*5,y=b*(e?9.4:7.6),z=(i%2)*3;if(e===3){g.add(kd(cyl(5,5,9,'#dfe6ea',x,y,z,16),KK.PARLAK));g.add(kd(cyl(5.2,5.2,1.2,'#5fd0e4',x,y+4,z,16),KK.CAM));}else if(e===2){g.add(kd(box(10,9,9,['#b8452f','#2f6b9a','#d9a441'][i%3],x,y,z),KK.METAL));g.add(kd(box(10.4,1,9.4,'#e8e6dc',x,y+7.4,z),KK.DUZ));}else if(e===1||d>=6&&i%3===2){g.add(kd(box(9.6,9,9,'#94703f',x,y,z),KK.TAHTA));g.add(kd(box(10.2,1.2,9.6,'#6b4c28',x,y+4,z),KK.TAHTA));}else if(d&&d<3)g.add(kd(SC(sph(1,['#9a6a3a','#b98a50'][i%2],x,y+3,z),5.4,4,4.6),KK.KURK));else g.add(kd(SC(sph(1,['#d9c39a','#cbb083'][i%2],x,y+4,z),6,4.6,5),KK.KUMAS));}
 for(let i=0;i<w*3;i++){const s=i<w*2?0:1,x=-14-(s?3.4+(i-w*2)*6.6:i*6.6),y=s?8.6:3;const m=kd(cyl(3.1,3.3,26,'#7a5534',0,0,0,9),KK.KUTUK);m.rotation.x=Math.PI/2;m.position.set(x,y,0);g.add(m);}
 return bake(g);}
// hamal arabası: çağına göre el arabası, iki tekerli çelik araba, akülü taşıyıcı
function urAraba(R,yuk,e,d){const{T,KIT,KK,kd,box,cyl,sph,SC,pole}=R,g=new T.Group(),tek=(x,z,r,c,k)=>{const m=kd(cyl(r,r,1.8,c,0,0,0,18),k);m.rotation.z=Math.PI/2;m.position.set(x,r,z);g.add(m);const h=kd(cyl(r*.35,r*.35,2.4,'#b9bcb8',0,0,0,10),KK.METAL);h.rotation.z=Math.PI/2;h.position.set(x,r,z);g.add(h);};
 if(d&&d<4){/* sürükleme kızağı */for(const x of[-5,5])pole(g,[x,1.4,30],[x*.8,15,6],1,'#7a5534');for(let i=0;i<4;i++)g.add(kd(box(13,1.2,1.8,'#8a6340',0,3+i*2.2,27-i*4.4),KK.TAHTA));}
 else if(e<2){const c=e?'#4a5a54':'#8a6340',k=e?KK.METAL:KK.TAHTA;g.add(kd(box(15,1.6,22,c,0,7.4,20),k));for(const x of[-7.4,7.4]){g.add(kd(box(1.2,6,22,c,x,8.6,20),k));pole(g,[x*.8,9,10],[x*.8,15,3],.9,e?'#3a4044':'#6b4a2e');tek(x*1.22,22,6.6,e?'#26282a':'#5d4127',e?KK.KUMAS:KK.TAHTA);}}
 else{g.add(kd(box(17,5,26,e===3?'#e4eaee':'#e0a43a',0,4,22),KK.PARLAK));g.add(kd(box(13,8,2,'#2c3a44',0,9,34),KK.CAM));pole(g,[0,8,10],[0,16,4],1,'#8a9096');g.add(kd(box(10,1.4,1.4,'#3a4044',0,15.4,4),KK.METAL));for(const x of[-7,7])for(const z of[14,30])tek(x,z,3,'#26282a',KK.KUMAS);}
 const y=d&&d<4?9:e<2?9:9;if(yuk==='odun')for(let i=0;i<5;i++){const m=kd(cyl(2.4,2.5,20,'#7a5534',0,0,0,9),KK.KUTUK);m.rotation.x=Math.PI/2;m.position.set((i%3-1)*5+(i>2?2.5:0),y+2.4+(i>2?4.4:0),21);g.add(m);}
 else if(yuk)for(let i=0;i<5;i++)g.add(e>=2?kd(box(6.4,6,8,['#c98a2a','#3f7f4f','#b8402f'][i%3],(i%2?3.6:-3.6),y+(i>3?6:0),15+(i>>1)*8-(i>3?8:0)),KK.PARLAK):kd(SC(sph(1,['#d9c39a','#c9a54e','#b88a5a'][i%3],(i%2?3.4:-3.4),y+3+(i>3?5:0),15+(i>>1)*6-(i>3?6:0)),4.4,3.6,4.2),KK.KUMAS));
 return g;}
// ambar ile pazar arasında gidip gelen hamal
function urHamal(R,PH,d,e,yakin){const A=[],P=[];S.b.forEach((k,i)=>{if(k==='ambar')A.push(i);else if(k==='pazar'&&P.length<2)P.push(i);});const yuk=urYuk(),imza=A.join()+'|'+P.join()+'|'+S.hall;if(imza!==UR.k){UR.k=imza;UR.H.clear();}if(!A.length||!P.length)return;
 const dt=Math.min(.05,R.dt()),on=urCalisir();for(const pi of P){let h=UR.H.get(pi);const p=slot(pi);if(!h){if(PH!=='is'||!yuk||!on(pi))continue;let ai=A[0],bd=1e9;for(const i of A){const q=slot(i),m=Math.hypot(q.x-p.x,q.y-p.y);if(m<bd){bd=m;ai=i;}}if(bd>1600)continue;const a=slot(ai),b=yerBul(a.x+44,a.y+58,8);h={x:b.x,y:b.y,ai,s:1,yuk,b:2,hd:0};UR.H.set(pi,h);}
  const a=slot(h.ai),hx=h.s?p.x-46:a.x+44,hy=h.s?p.y+66:a.y+58;let mv=false;
  if(h.b>0){h.b-=dt;if(h.b<=0&&!h.s)h.s=0;}else{const T0=yerBul(hx,hy,8),dd=Math.hypot(T0.x-h.x,T0.y-h.y);if(dd<12||(h.sn=(h.sn||0)+dt)>90){h.sn=0;if(h.s){h.s=0;h.yuk=null;h.b=3;}else{if(PH!=='is'||!yuk||!on(pi)){UR.H.delete(pi);continue;}h.s=1;h.yuk=yuk;h.b=3;}}
   else{const W=waterRoute(h,T0);if(!W){UR.H.delete(pi);continue;}const T=W===h?T0:W,G=h.xg?T:yerGit(h,T),x0=h.x,y0=h.y;yerAdim(h,G.x,G.y,(h.yuk?40:50)*speedOn(h.x,h.y)*dt,dt);const mx=h.x-x0,my=h.y-y0;if(mx*mx+my*my>.0004){mv=true;const t=Math.atan2(mx,my);let q=t-h.hd;q=Math.atan2(Math.sin(q),Math.cos(q));h.hd+=q*Math.min(1,dt*6);}}}
  if(!yakin(h.x,h.y,80))continue;const o=R.use('ur:'+pi+':'+(h.yuk||'b')+':'+d,()=>{const f=R.figure({shirt:'#8a6a4a',hat:'#3f3428',s:1.1,sty:d>=10||!d?2:-1});f.add(urAraba(R,h.yuk,e,d));f.userData.cr='araba';return f;});o.position.set(h.x,0,h.y);o.rotation.y=h.hd;o.userData.legs[0].rotation.x=o.userData.legs[1].rotation.x=0;o.userData.anchor={x:h.x,y:h.y};}}
