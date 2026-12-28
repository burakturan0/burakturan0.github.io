// ORIGEN — modül: ana menünün üç boyutlu sahnesi. 19. görselin kendisi, kendi derinlik haritasıyla (gorsel/derin.webp: R derinlik, G su, B ateş) kabartılır; bakış kayınca yakındakiler uzaktakilerden çok oynar.
// Dururken görselin aynısıdır. Ekran kartı yoksa ya da "az hareket" seçiliyse düz görsel kalır (js/menug.js .mgar). Logo ayrı katmandır ve öne eğilir.
const M3={cv:null,gl:null,ok:0,yok:0,b:[0,0],h:[0,0],hz:0,t:0,son:0,s:{},kare:0,dt:0},M3PX=(a,b)=>[a/1672,b/941];
const M3V=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`,M3F=`#version 300 es
precision highp float;uniform sampler2D uR,uD;uniform vec2 uB,uO,uG,uE;uniform float uT;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
const vec2 P=vec2(1672.,941.);
float kule(vec2 p,vec4 r){vec2 a=smoothstep(r.xy,r.xy+2.,p)*smoothstep(r.zw,r.zw-2.,p);return a.x*a.y;}
// gökte asılı olanlar yerlerinde süzülür
vec2 suz(vec2 q,vec2 c,vec2 r,vec2 k){return k*smoothstep(1.,.5,length((q-c)/r));}
void main(){vec2 e=vec2(gl_FragCoord.x,uE.y-gl_FragCoord.y),uv=(e-uO)/uG,V=uB;
 /* derinlik: önden arkaya katman katman aranır */vec2 q=uv;float t=1.,ad=1./14.;for(int i=0;i<15;i++){q=uv-(t-.3)*V;if(textureLod(uD,clamp(q,.001,.999),0.).r>=t-.001)break;t-=ad;}
 {float a=t+ad,b=t;for(int i=0;i<4;i++){float m=(a+b)*.5;vec2 z=uv-(m-.3)*V;if(textureLod(uD,clamp(z,.001,.999),0.).r>=m)b=m;else a=m;}q=uv-(b-.3)*V;}
 q=clamp(q,.0006,.9994);vec2 p=q*P,k=vec2(0.);float T=uT;vec3 d=textureLod(uD,q,0.).rgb;
 k+=suz(p,vec2(419,237),vec2(36,46),vec2(sin(T*.5)*3.,sin(T*.8)*5.));
 /* kartal: süzülür, arada kanat vurur; uçlar gövdeden çok oynar */{vec2 r=p-vec2(364,257);float a=dot(r,vec2(.913,.408)),b=dot(r,vec2(-.408,.913)),w=smoothstep(82.,62.,abs(a))*smoothstep(32.,18.,b)*smoothstep(0.,7.,b+mix(30.,13.,smoothstep(15.,45.,a)));k+=w*vec2(sin(T*.4)*3.5,sin(T*.63)*2.5+sin(T*3.1)*7.5*pow(abs(a)/56.,1.5)*(.12+.88*smoothstep(.1,.6,sin(T*.5))));}
 
 k+=suz(p,vec2(1250,242),vec2(48,24),vec2(sin(T*.6)*6.,sin(T*1.1)*2.));k+=suz(p,vec2(1602,264),vec2(66,34),vec2(sin(T*.45+2.)*7.,sin(T*.9)*2.5));k+=suz(p,vec2(1484,80),vec2(165,64),vec2(sin(T*.22)*3.,cos(T*.3)*2.));
 /* yapraklar */k+=vec2(sin(T*1.3+p.x*.021)*2.2,sin(T*1.7+p.y*.03)*1.6)*smoothstep(520.,250.,p.x)*smoothstep(250.,140.,p.y)*smoothstep(.3,.5,d.r);
 float se=step(p.x,480.)*step(p.y,500.)*d.g*2.2,su=d.g*step(600.,p.y),at=d.b;
 k+=vec2(sin(p.y*.55+T*2.1)+sin(p.y*.21-T*1.4),sin(p.x*.06+T*1.2))*vec2(1.5,.7)*su;
 k+=vec2(n(vec2(p.x*.09,p.y*.07+T*4.2))-.5,n(vec2(p.x*.07+9.,p.y*.05+T*3.6))-.5)*vec2(9.,13.)*at;
 vec2 z=q+k/P;vec3 c=texture(uR,z).rgb;
 /* bulutlar: iki evreli kayma, dikiş ve sıçrama görünmez; dağa, yaprağa ve gökte uçanlara değmez */float gs=smoothstep(1090.,960.,p.x)*smoothstep(0.,60.,mix(165.,285.,smoothstep(90.,360.,p.x))-p.y);if(gs>0.&&d.r<.01){vec2 y=vec2(16.,0.)/P,y2=y.yx*P.x/P.y;float g=max(0.,1.-.25*30.*(textureLod(uD,q+y,0.).r+textureLod(uD,q-y,0.).r+textureLod(uD,q+y2,0.).r+textureLod(uD,q-y2,0.).r));gs*=clamp(g,0.,1.);float f=fract(T/30.),f2=fract(f+.5);vec2 m=vec2(-40.,-3.)/P*gs,A=q+m*(f-.5),B=q+m*(f2-.5);vec3 C=mix(texture(uR,A).rgb,texture(uR,B).rgb,abs(2.*f-1.));if(max(textureLod(uD,A,0.).r,textureLod(uD,B,0.).r)<.01)c=mix(c,C,smoothstep(0.,.15,gs));}
 /* kentte pencereler: yalnız yedi kulenin içinde, görseldeki pencerelerin kendi parıltısı ağır ağır artar */if(p.x>1190.&&p.x<1570.&&p.y>232.&&p.y<346.){float w=max(max(max(kule(p,vec4(1197.,280.,1225.,344.)),kule(p,vec4(1280.,280.,1304.,338.))),max(kule(p,vec4(1245.,311.,1274.,338.)),kule(p,vec4(1375.,238.,1410.,322.)))),max(kule(p,vec4(1437.,302.,1466.,328.)),max(kule(p,vec4(1495.,307.,1529.,344.)),kule(p,vec4(1534.,317.,1563.,344.)))));if(w>0.){float l=dot(c-textureLod(uR,z,3.).rgb,vec3(.33));c+=vec3(1.,.78,.42)*w*max(l,0.)*3.2*smoothstep(.48,.72,n(vec2(p.x*.13+T*.16,p.y*.12-T*.09)))*smoothstep(0.,3.,T);}}
 /* şelale akar, su parlar */c+=se*(n(vec2(p.x*.32,p.y*.055-T*3.4))-.5)*.34;c+=su*smoothstep(.7,.95,n(vec2(p.x*.11+T*.5,p.y*.5-T*.35)))*vec3(.42,.5,.52);
 /* ateş, mağaraya vuran ışık, roket alevi */float ti=.55*n(vec2(T*3.1,1.))+.45*n(vec2(T*7.3,5.));c*=1.+at*(ti-.45)*.8;c*=1.+.42*(ti-.5)*exp(-dot(p-vec2(118,545),p-vec2(118,545))/19000.)*vec3(1.,.72,.4);
 float ro=.6*n(vec2(T*9.,2.))+.4*n(vec2(T*17.,8.));c+=vec3(1.,.62,.28)*exp(-dot((p-vec2(1330,262))/vec2(30,58),(p-vec2(1330,262))/vec2(30,58)))*.34*(ro-.42);
 /* güneş ve kubbe soluk alır */vec2 g=p-vec2(492,338);c+=vec3(1.,.72,.36)*(.09+.05*sin(T*.7))*exp(-dot(g,g)/16000.)*(.8+.4*n(vec2(atan(g.y,g.x)*7.,T*.25)))-vec3(1.,.72,.36)*.09*exp(-dot(g,g)/16000.);
 vec2 u=(p-vec2(1395,368))/vec2(128,46);c+=vec3(.2,.6,1.)*.13*sin(T*.9)*exp(-dot(u,u)*1.6);
 /* yıldızlar göz kırpar */if(p.x>1060.&&p.y<230.){vec2 i=floor(p/9.);float w=h(i);if(w>.985){vec2 f=fract(p/9.)-.5;c+=vec3(.8,.9,1.)*smoothstep(.2,.0,length(f))*(.5+.5*sin(T*(1.+w*40.-39.)+w*900.))*.6*smoothstep(.55,.2,dot(c,vec3(.33)));}}
 /* kıvılcımlar */for(int i=0;i<9;i++){float f=float(i),r=h(vec2(f,3.)),y=fract(T*(.16+.1*r)+r);vec2 w=vec2(118.+(h(vec2(f,7.))-.5)*50.+sin(T*1.7+f*2.)*14.*y,560.-y*150.);float l=length(p-w);c+=vec3(1.,.6,.2)*smoothstep(2.6,.4,l)*(1.-y)*(.5+.5*ti);}
 /* kamp ateşinin dumanı mağara ağzından süzülür */{vec2 r=vec2(p.x-118.,512.-p.y);float y=r.y/150.;if(y>0.&&y<1.){float x=(r.x-y*y*46.-sin(T*.5+y*4.)*9.*y)/(12.+44.*y),v=n(vec2(r.x*.035-T*.12,r.y*.03-T*.55))*.65+n(vec2(r.x*.08,r.y*.07-T*.9))*.35;c=mix(c,vec3(.62,.53,.47),.8*smoothstep(1.,.15,abs(x))*smoothstep(0.,.18,y)*smoothstep(1.,.45,y)*smoothstep(.24,.62,v));}}
 /* hafif parlama: yalnız çok aydınlık yerler taşar */vec3 y=textureLod(uR,z,4.5).rgb;c+=max(y-.74,0.)*.3;o=vec4(c,1.);}`;
function m3Kur(){if(M3.ok||M3.yok)return M3.ok;const c=M3.cv=document.createElement('canvas');c.className='mg3b';const G=M3.gl=c.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});if(!G){M3.yok=1;return 0;}
 c.addEventListener('webglcontextlost',e=>{e.preventDefault();M3.yok=1;M3.ok=0;c.remove();});
 const al=(ad)=>new Promise((r,x)=>{const i=new Image();i.onload=()=>r(i);i.onerror=x;i.src='gorsel/'+ad+'.webp';});
 M3.yok=1;/* yüklenene dek düz görsel */Promise.all([al('arka'),al('derin')]).then(([a,d])=>{const sh=(t,s)=>{const q=G.createShader(t);G.shaderSource(q,s);G.compileShader(q);if(!G.getShaderParameter(q,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(q)||'gölgelendirici');return q;},P=G.createProgram();G.attachShader(P,sh(G.VERTEX_SHADER,M3V));G.attachShader(P,sh(G.FRAGMENT_SHADER,M3F));G.bindAttribLocation(P,0,'a');G.linkProgram(P);if(!G.getProgramParameter(P,G.LINK_STATUS))throw Error('bağlanamadı');G.useProgram(P);
  G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),G.STATIC_DRAW);G.enableVertexAttribArray(0);G.vertexAttribPointer(0,2,G.FLOAT,false,0,0);
  [[a,'uR'],[d,'uD']].forEach(([i,u],k)=>{G.activeTexture(G.TEXTURE0+k);G.bindTexture(G.TEXTURE_2D,G.createTexture());G.texImage2D(G.TEXTURE_2D,0,G.RGB,G.RGB,G.UNSIGNED_BYTE,i);if(!k)G.generateMipmap(G.TEXTURE_2D);G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,k?G.LINEAR:G.LINEAR_MIPMAP_LINEAR);G.texParameteri(G.TEXTURE_2D,G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE);G.texParameteri(G.TEXTURE_2D,G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE);G.uniform1i(G.getUniformLocation(P,u),k);});
  for(const u of['uB','uO','uG','uE','uT'])M3.s[u]=G.getUniformLocation(P,u);M3.yok=0;M3.ok=1;m3Tak();}).catch(e=>{M3.yok=1;/* dosyadan açılınca (file://) tarayıcı görseli ekran kartına vermez: düz görsel kalır */if(e&&e.name!=='SecurityError')console.warn('menü sahnesi: '+(e.message||'görsel yüklenemedi'));});return 0;}
const m3Az=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,m3Acik=()=>!!menuStep&&mgAna()&&!document.hidden;
// görselin ekrandaki yeri: her yanı örter; 16:9'da asıl görselle birebir, dik telefonda mağaradan uzaya ağır ağır gezinir
function m3Yer(w,h,T){const s=Math.max(w/1672,h/941),dik=h>w,gor=w/s,cx=dik?836-Math.cos((T||0)*.075)*(836-gor/2-20):836;return{s,x:Math.max(w-1672*s,Math.min(0,w/2-cx*s)),y:(h-941*s)*.35};}
function m3Tak(){const M=$('menu'),a=M.querySelector('.mgar');if(!a||!M3.ok||m3Az())return;if(M3.cv.parentNode!==M)a.after(M3.cv);if(!M3.don){M3.don=1;requestAnimationFrame(m3Kare);}}
function m3Kare(z){if(!m3Acik()||!M3.ok||M3.cv.parentNode!==$('menu')){M3.don=0;M3.son=0;return;}requestAnimationFrame(m3Kare);const dt=Math.min(.1,M3.son?(z-M3.son)/1000:.016);M3.son=z;M3.t+=dt;M3.kare++;M3.dt=M3.dt?M3.dt*.95+dt*.05:dt;
 const M=$('menu'),w=M.clientWidth,h=M.clientHeight,G=M3.gl,c=M3.cv,T=M3.t,Y=m3Yer(w,h,T),/* görselin kendi ayrıntısından fazlası boşa çizilmez */o=Math.min(devicePixelRatio||1,1.25/Y.s),W=Math.round(w*o),H=Math.round(h*o);if(!W||!H)return;if(c.width!==W||c.height!==H){c.width=W;c.height=H;G.viewport(0,0,W,H);}
 /* bakış: kendiliğinden hafif salınır, fare ya da parmak yön verir */M3.hz=Math.max(0,M3.hz-dt*.25);const k=Math.min(1,M3.hz);for(const i of[0,1]){const oto=i?Math.sin(T*.23)*.3:Math.sin(T*.31)*.6,hd=oto*(1-k)+M3.h[i]*k;M3.b[i]+=(hd-M3.b[i])*Math.min(1,dt*2.6);}
 const u=M3.s;G.uniform2f(u.uB,M3.b[0]*.0125,M3.b[1]*.0125);G.uniform2f(u.uO,Y.x*o,Y.y*o);G.uniform2f(u.uG,1672*Y.s*o,941*Y.s*o);G.uniform2f(u.uE,W,H);G.uniform1f(u.uT,T);G.drawArrays(G.TRIANGLES,0,3);if(!c.style.opacity)c.style.opacity='1';/* aygıt yetişemiyorsa düz görsele döner */if(!M3.zorla&&M3.kare>60&&M3.dt>.055){M3.yok=1;M3.ok=0;c.remove();const l=M.querySelector('.mglo');if(l)l.style.transform='';return;}
 const l=M.querySelector('.mglo');if(l)l.style.transform='perspective(900px) translate3d('+(M3.b[0]*9).toFixed(2)+'px,'+(M3.b[1]*6).toFixed(2)+'px,0) rotateY('+(M3.b[0]*3.4).toFixed(2)+'deg) rotateX('+(-M3.b[1]*2.6).toFixed(2)+'deg)';}
addEventListener('pointermove',e=>{if(!m3Acik())return;M3.h=[e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1];M3.hz=1.6;},{passive:true});document.addEventListener('visibilitychange',()=>{if(m3Acik())m3Tak();});
