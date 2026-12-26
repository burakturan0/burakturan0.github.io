// MUHTAR gerçekçi 3B model kiti: bütün biçimler, dokular ve malzemeler burada kodla üretilir (hazır model ya da resim kullanılmaz).
// Birim: insan boyu ~42. Her köşe: konum, normal, renk, mk (malzeme türü), sw (yürüyen hayvan bacağı).
window.MuhtarKit=function(T,LOW){
const K={DUZ:0,SIVA:1,TAS:2,TAHTA:3,KUTUK:4,KIREMIT:5,SAZ:6,TUGLA:7,KUMAS:8,METAL:9,KAYA:10,TOPRAK:11,KURK:12,CAM:13,TEN:14,PARLAK:15,KECE:16,UZAK:17,UZAKC:18,YAPRAK:20};
const U={uGun:{value:new T.Vector3(0,1,0)},uGunR:{value:new T.Vector3(1,1,1)},uGok:{value:new T.Vector3(0,0,0)},uPs:{value:new T.Vector4(0,0,38,0)},uPc:{value:new T.Color()},uInce:{value:1},uYan:{value:null},uYm:{value:new T.Matrix4()},uYv:{value:new T.Vector2(0,0)},uBi:{value:(()=>{const t=new T.DataTexture(new Uint8Array([128,128,0,0]),1,1);t.needsUpdate=true;return t;})()},uBo:{value:new T.Vector4(0,0,1,1)},uBv:{value:0},uYt:{value:0},uHt:{value:null},uHk:{value:0},uHo:{value:new T.Vector4(0,0,1,1)},uAt:{value:[0,1,2,3,4].map(()=>new T.Vector4(0,0,0,1))},uUz:{value:1},uT:{value:0},uSnow:{value:0},uWet:{value:0},uNight:{value:0},uA:{value:null},uAut:{value:0},uLeaf:{value:1},uBlo:{value:0},uDry:{value:0},uCrk:{value:0},uIce:{value:0},uMud:{value:0},uCl:{value:0},uWind:{value:new T.Vector2(.6,.3)},uBurn:{value:new T.Vector4(0,0,1,0)},uReg:{value:new T.Vector3(1,1,1)}};
const C=new T.Color(),V=new T.Vector3(),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);};
const h2=(x,y,s)=>{let n=(x*374761393+y*668265263+(s||0)*1274126177)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967295;};
// ---------- döşenebilir gürültü ve doku katmanları ----------
function vn(x,y,p,s){const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),m=q=>((q%p)+p)%p;
 const a=h2(m(xi),m(yi),s),b=h2(m(xi+1),m(yi),s),c=h2(m(xi),m(yi+1),s),d=h2(m(xi+1),m(yi+1),s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
const fb=(u,v,p,s,o)=>{let r=0,a=.5,t=0;for(let i=0;i<(o||4);i++){r+=a*vn(u*p,v*p,p,s+i);t+=a;a*=.5;p*=2;}return r/t;};
function cells(u,v,p,s){let a=9,b=9,id=0;const X=u*p,Y=v*p,xi=Math.floor(X),yi=Math.floor(Y);for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const cx=((xi+i)%p+p)%p,cy=((yi+j)%p+p)%p,d=Math.hypot(xi+i+.15+.7*h2(cx,cy,s)-X,yi+j+.15+.7*h2(cx,cy,s+9)-Y);if(d<a){b=a;a=d;id=h2(cx,cy,s+3);}else if(d<b)b=d;}return[a,b,id];}
// her katman: [yükseklik, gölge, pürüz]
const LAY=[
 (u,v)=>{const n=fb(u,v,8,1,4);return[n*.3,.5+n*.2,.85];},
 (u,v)=>{const n=fb(u,v,4,11,5),f=fb(u,v,32,15,2),cr=Math.abs(fb(u,v,6,19,3)-.5);return[n*.5+f*.25-(cr<.012?.25:0),.42+n*.3+f*.08-(cr<.012?.16:0),.9];},
 (u,v)=>{const[a,b,id]=cells(u+.02*fb(u,v,8,21,2),v,6,22),e=sm(.02,.2,b-a),n=fb(u,v,16,25,3);return[e*(.6+.25*id)+n*.18,.2+e*(.24+.26*id)+n*.12,.92];},
 (u,v)=>{const p=u*6,i=Math.floor(p),f=p-i,g=sm(0,.06,f)*sm(0,.06,1-f),q=fb(u*1,v*.13+h2(i,0,3)*.7,8,31,2),l=.5+.5*Math.sin((u*60+fb(u,v,4,33,3)*14)*6.283*.5);return[g*.7+l*.12+q*.1,.14+g*(.24+.2*h2(i,1,5))+l*.1+q*.14,.82];},
 (u,v)=>{const w=fb(u,v,4,41,3),l=Math.abs(Math.sin((u*9+w*1.6)*3.1416)),n=fb(u,v,16,45,3);return[l*.7+n*.3,.16+l*.32+n*.18,.95];},
 (u,v)=>{const R=8,r=v*R,ri=Math.floor(r),fr=r-ri,c=(u*8),ci=Math.floor(c),fc=c-ci,arc=Math.sin(fc*3.1416),id=h2(ci,ri,51),n=fb(u,v,16,55,3);return[Math.sqrt(arc)*.75+(1-fr)*.3,(.16+.34*Math.sqrt(arc))*(.72+.3*sm(0,.2,fr))*(.75+.5*id)+n*.12,.86];},
 (u,v)=>{const l=fb(u*1,v*.12,32,61,2),s=.5+.5*Math.sin((u*46+l*9)*6.283),r=v*4,fr=r-Math.floor(r);return[s*.5+(1-fr)*.35+l*.3,.2+s*.16+l*.24+.12*sm(0,.25,fr),.96];},
 (u,v)=>{const R=12,r=Math.floor(v*R),fv=v*R-r,x=u*6+(r%2)*.5,ci=Math.floor(x),fu=x-ci,e=sm(0,.07,fu)*sm(0,.07,1-fu)*sm(0,.14,fv)*sm(0,.14,1-fv),id=h2((ci+12)%6,r,71),n=fb(u,v,32,75,2);return[e*.7+n*.2,e>.5?.32+.26*id+n*.1:.56+n*.1,.92];},
 (u,v)=>{const a=Math.sin(u*64*6.283),b=Math.sin(v*64*6.283),n=fb(u,v,5,81,4),f=Math.abs(Math.sin((u*3+n*1.4)*3.1416));return[a*b*.12+f*.6,.36+f*.2+a*b*.03+n*.06,.94];},
 (u,v)=>{const n=fb(u*1,v*.08,32,91,2),q=fb(u,v,6,95,4);return[n*.2,.42+n*.14+q*.14,.32+q*.3];},
 (u,v)=>{const n=fb(u,v,4,101,6),r=1-Math.abs(2*fb(u,v,6,107,4)-1),c=cells(u,v,5,109);return[n*.6+r*.4+sm(0,.1,c[1]-c[0])*.15,.18+n*.34+r*.2+.05*c[2],.93];},
 (u,v)=>{const n=fb(u,v,8,111,5),b=fb(u*1,v,64,115,2),s=cells(u,v,14,117);return[n*.4+b*.35+(s[0]<.22?.3:0),.24+n*.26+b*.26,.97];},
 (u,v)=>{const n=fb(u,v,24,121,2),w=fb(u,v,6,125,3),s=.5+.5*Math.sin((v*40+w*10+n*3)*6.283);return[s*.5+n*.4,.3+s*.14+n*.22,.95];},
 (u,v)=>{const[a,b,id]=cells(u+.015*fb(u,v,8,131,2),v,7,133),e=sm(.0,.085,b-a),n=fb(u,v,16,135,3);return[e*.8+n*.15,.1+e*(.42+.14*id)+n*.14,.97];},
];
const LN=LAY.length;
const MEAN=[];
function buildTex(){const N=LOW?128:256,D=new Uint8Array(N*N*LN*4),H=new Float32Array(N*N),S=new Float32Array(N*N),R=new Float32Array(N*N);
 for(let l=0;l<LN;l++){for(let y=0;y<N;y++)for(let x=0;x<N;x++){const q=LAY[l](x/N,y/N),i=y*N+x;H[i]=q[0];S[i]=q[1];R[i]=q[2];}
  MEAN.push(S.reduce((a,b)=>a+b,0)/(N*N));
  const g=N/26;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,o=(l*N*N+i)*4,dx=(H[y*N+(x+N-1)%N]-H[y*N+(x+1)%N])*g,dy=(H[((y+N-1)%N)*N+x]-H[((y+1)%N)*N+x])*g;
   D[o]=clamp(128+dx*90,0,255);D[o+1]=clamp(128+dy*90,0,255);D[o+2]=clamp(S[i]*255,0,255);D[o+3]=clamp(R[i]*255,0,255);}}
 const t=new T.DataArrayTexture(D,N,N,LN);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;U.uA.value=t;}
buildTex();
// tür başına: katman, ölçek (1/birim), kabartma, gölge gücü | metal, pürüz çarpanı
const PAR=[],PA2=[];for(let i=0;i<24;i++){PAR.push(new T.Vector4(0,.03,.1,.35));PA2.push(new T.Vector3(0,1,MEAN[0]));}
const par=(k,l,s,n,d,m,r)=>{PAR[k].set(l,s,n,d);PA2[k].set(m||0,r||1,MEAN[l]);};
par(K.SIVA,1,1/52,.5,.75);par(K.TAS,2,1/46,1,1.25);par(K.TAHTA,3,1/26,.8,1.35);par(K.KUTUK,4,1/16,1,1.2);par(K.KIREMIT,5,1/44,1.15,1.5);par(K.SAZ,6,1/40,1,1.4);par(K.TUGLA,7,1/40,.9,1.3);par(K.KUMAS,8,1/9,.45,.7);par(K.METAL,9,1/40,.25,.7,.75,1);par(K.KAYA,10,1/48,1.1,1.45);par(K.TOPRAK,11,1/46,1,1.3);par(K.KURK,12,1/11,.7,.9);par(K.CAM,0,1/50,.05,.1,.1,.12);par(K.TEN,0,1/6,.12,.12,0,.62);par(K.PARLAK,0,1/20,.05,.15,0,.38);par(K.KECE,1,1/34,.35,.5,0,1);par(K.UZAK,11,1/46,1,1.3);par(K.UZAKC,11,1/46,1,1.3);
U.uP={value:PAR};U.uQ={value:PA2};

const GNAT=`uniform float uUz,uAut,uLeaf,uBlo,uDry,uCl;uniform vec4 uBurn;
float bulut(sampler2DArray A,vec2 w,float t){return 1.-uCl*smoothstep(.58,.65,texture(A,vec3(w/2300.+t*vec2(.0048,.0028),0.)).b);}
vec3 guz(vec3 c,float rn,float h){float l=dot(c,vec3(.34));vec3 g=mix(vec3(2.5,1.55,.22),vec3(2.3,.72,.12),smoothstep(.25,.6,rn));g=mix(g,vec3(1.7,.3,.16),smoothstep(.72,.95,rn));return mix(c,l*g,clamp(uAut*1.9-h*.55-fract(rn*7.3)*.35,0.,1.));}
`;
// çakıl: x taşın yuvarlaklığı (ortada 1, aralıkta 0), yz taşın kendi rastgele sayıları
const CAKIL=`vec3 cakil(vec2 p){vec2 i=floor(p),f=fract(p),id=vec2(0.);float a=9.,b=9.;for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){vec2 o=vec2(float(k),float(j)),q=i+o,h=fract(sin(vec2(dot(q,vec2(127.1,311.7)),dot(q,vec2(269.5,183.3))))*4375.85),r=o+.12+.76*h-f;float d=dot(r,r);if(d<a){b=a;a=d;id=h;}else if(d<b)b=d;}float e=sqrt(b)-sqrt(a);return vec3(smoothstep(.0,.42,e)*smoothstep(.78,.3,sqrt(a)),id);}
`;
// 'flat' KULLANMA: iPhone'un grafik katmanı (Metal) her çizimde sıra listesini baştan düzenler, oyun onlarca kat yavaşlar. Üçgen içinde sabit değerler düz geçişle de aynı kalır.
const VHEAD=`attribute float mk;attribute float oc;varying vec2 vAo;attribute vec2 sw;varying vec3 vOp;varying vec3 vOn;varying float vUp;varying float vK;varying vec3 vWq;varying vec3 vIn;uniform float uT;uniform vec2 uBac;uniform vec4 uAt[5];varying float vAt;\n`;
const VBODY=`
 if(sw.x!=0.){float dl=sw.y-transformed.y;float ph=uBac.x+sw.x;float am=sin(ph)*uBac.y;float kl=max(0.,cos(ph))*min(1.,uBac.y*2.6);float al=clamp(dl/max(1.,sw.y),0.,1.);transformed.x+=sin(am)*dl-kl*al*al*sw.y*.2;transformed.y+=(1.-cos(am))*dl+kl*al*sw.y*.14;}
 vec4 oP=vec4(transformed,1.);vec3 oN=objectNormal;
 #ifdef USE_INSTANCING
 oP=instanceMatrix*oP;oN=normalize(mat3(instanceMatrix)*oN);
 #endif
 vOp=oP.xyz;vOn=oN;vAo=vec2(oc,0.);
 #ifdef USE_SKINNING
 vOn=normal;oP=bindMatrixInverse*((boneMatX*skinWeight.x)*oP);
 #endif
 vWq=(modelMatrix*oP).xyz;vAo.y=vWq.y;/* yerden yükseklik: elde taşınan parça kararmaz */vIn=vec3(0.);
 #ifdef USE_INSTANCING
 vIn=vec3(instanceMatrix[3].xz,fract(sin(dot(floor(instanceMatrix[3].xz),vec2(12.99,78.23)))*4375.85));
 #endif
 vK=mk;vUp=normalize(mat3(modelMatrix)*oN).y;
 vAt=0.;for(int i=0;i<5;i++)if(uAt[i].z>.01){vec3 d=vec3(uAt[i].x,16.,uAt[i].y)-vWq;float m=length(d)/uAt[i].w;if(m<1.)vAt+=uAt[i].z*(1.-m)*(1.-m)*(.45+.55*max(0.,dot(normalize(mat3(modelMatrix)*oN),d/max(1.,length(d)))));}\n`;
const FHEAD=`precision highp sampler2DArray;uniform highp mat3 normalMatrix;varying vec3 vWq;varying vec3 vIn;uniform float uT;varying vec3 vOp;varying vec3 vOn;varying float vUp;varying float vK;varying float vAt;varying vec2 vAo;uniform float uInce;uniform vec3 uGun,uGunR,uGok;float gO;uniform sampler2DArray uA;uniform vec4 uP[24];uniform vec3 uQ[24];uniform float uSnow,uWet,uNight;vec4 gT;vec3 gN;float gR,gM;\n`+GNAT;
const FCOL=`
 {int ki=int(vK+.5);vec4 P=uP[ki];vec3 on=normalize(vOn),an=abs(on);vec2 q;vec3 tu,tv;
 if((ki==5||ki==6)&&an.y<.97){if(an.x>an.z){q=vec2(vOp.z,vOp.y*1.35);tu=vec3(0,0,1);}else{q=vec2(vOp.x,vOp.y*1.35);tu=vec3(1,0,0);}tv=vec3(0,1,0);}
 else if(an.y>an.x&&an.y>an.z){q=vOp.xz;tu=vec3(1,0,0);tv=vec3(0,0,1);}
 else if(an.x>an.z){q=vOp.zy;tu=vec3(0,0,1);tv=vec3(0,1,0);}
 else{q=vOp.xy;tu=vec3(1,0,0);tv=vec3(0,1,0);}
 gT=texture(uA,vec3(q*P.y,P.x));float ma=texture(uA,vec3(q*.0061+.37,0.)).b;
 diffuseColor.rgb*=max(.12,1.+(gT.b/uQ[ki].z-1.)*P.w*.85)*(.78+.42*ma);
 /* aynı malzeme her yerde aynı tonda değildir: soğuk-sıcak kayma */if(ki!=13&&ki!=14)diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.93,.99,1.07),vec3(1.07,1.,.92),smoothstep(.35,.65,ma)),.55*uInce);
 /* ortam karartması: dokunun oyukları, parçaların birleştiği köşeler, yere değen etek */gO=mix(1.,clamp(.45+.6*gT.b/uQ[ki].z,.45,1.),min(1.,P.w)*.75);gO*=1.-.62*smoothstep(.42,1.,vAo.x);if(ki>=1&&ki<=11)gO*=mix(.52,1.,smoothstep(-2.,15.,vAo.y));gO=mix(1.,gO,uInce);
 if(ki==17){diffuseColor.rgb=guz(diffuseColor.rgb,vIn.z,gT.b);diffuseColor.rgb=mix(vec3(.12,.095,.075)*(.7+gT.b),diffuseColor.rgb,smoothstep(.05,.4,uLeaf));}
 if(ki==17||ki==18)diffuseColor.rgb*=uUz*(1.-.93*uBurn.w*step(distance(vIn.xy,uBurn.xy),uBurn.z));
 diffuseColor.rgb*=mix(.5,1.,bulut(uA,vWq.xz,uT));
 if(ki==10)diffuseColor.rgb*=vec3(.74,.69,.62);
 if(ki>=1&&ki<=7&&ki!=5&&ki!=6){float dt=(1.-smoothstep(0.,15.,vOp.y+(gT.b-.5)*12.));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.5,.43,.34),dt*.6);}
 vec2 nn=(gT.rg-.5)*2.*P.z;gN=normalMatrix*(tu*nn.x+tv*nn.y);gM=uQ[ki].x;gR=(P.x<.5?1.:gT.a)*uQ[ki].y;if(ki==13||ki==14||ki==15)gR=uQ[ki].y;
 float wt=uWet*(ki==8||ki==12||ki==14?.25:.7);diffuseColor.rgb*=1.-.35*wt;gR=mix(gR,.22,wt*.7);
 float sn=uSnow*smoothstep(.42,.72,vUp+(gT.b-.5)*.35)*(ki==14||ki==12?.0:ki==8?.5:1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.67,.74)*(.8+.4*gT.b),sn*.94);gR=mix(gR,.8,sn);gN*=1.-.7*sn;}
`;
const BAC0={value:new T.Vector2(0,0)};
// ENGEBE: her malzemenin köşesi dünyadaki yerinin zemin yüksekliği kadar kalkar (tablo: c3HKur, js/cografya.js). uHk=0 iken (eski harita, başlık, iç mekân) hiçbir şey değişmez.
{const C_=T.ShaderChunk,HF=`uniform highp sampler2D uHt;uniform float uHk;uniform vec4 uHo;
vec3 engebe(vec2 p){if(uHk<.5)return vec3(0.);ivec2 N=textureSize(uHt,0);vec2 g=clamp((p-uHo.xy)/uHo.zw,vec2(0.),vec2(N)-1.0001);ivec2 i=ivec2(g);vec2 f=g-vec2(i);vec3 b=texelFetch(uHt,i+ivec2(1,0),0).xyz,c=texelFetch(uHt,i+ivec2(0,1),0).xyz;
 if(f.x+f.y<1.){vec3 a=texelFetch(uHt,i,0).xyz;return a+(b-a)*f.x+(c-a)*f.y;}vec3 d=texelFetch(uHt,i+ivec2(1,1),0).xyz;return d+(c-d)*(1.-f.x)+(b-d)*(1.-f.y);}
`;
 const deg=(k,a,b)=>{const t=C_[k];if(!t||!t.includes(a))throw new Error('engebe: '+k);C_[k]=t.replace(a,b);};
 C_.clipping_planes_pars_vertex=HF+C_.clipping_planes_pars_vertex;
 deg('project_vertex','mvPosition = modelViewMatrix * mvPosition;','if(uHk>.5){mvPosition=modelMatrix*mvPosition;mvPosition.y+=engebe(mvPosition.xz).x;mvPosition=viewMatrix*mvPosition;}else mvPosition = modelViewMatrix * mvPosition;');
 deg('worldpos_vertex','worldPosition = modelMatrix * worldPosition;','worldPosition = modelMatrix * worldPosition;worldPosition.y+=engebe(worldPosition.xz).x;');
 {const s=T.ShaderLib.sprite,a='vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );';if(!s.vertexShader.includes(a))throw new Error('engebe: sprite');s.vertexShader=s.vertexShader.replace(a,'vec4 mvPosition=modelMatrix[3];mvPosition.y+=engebe(mvPosition.xz).x;mvPosition=viewMatrix*mvPosition;');}
 /* hacimsel sis: yoğunluğu yükseldikçe üstel azalan, dalgalı bir katman; bakış ışını boyunca toplanır, güneşe bakınca aydınlanır */
 C_.fog_pars_vertex='#ifdef USE_FOG\nvarying float vFogDepth;varying vec3 vFogW;\n#endif';C_.fog_vertex='#ifdef USE_FOG\nvFogDepth=-mvPosition.z;vFogW=cameraPosition+mvPosition.xyz*mat3(viewMatrix);\n#endif';
 C_.fog_pars_fragment=C_.fog_pars_fragment.replace('varying float vFogDepth;','varying float vFogDepth;varying vec3 vFogW;uniform vec4 uPs;uniform vec3 uPc,uPg;');
 C_.fog_fragment=`#ifdef USE_FOG
 float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);vec3 fk=fogColor;
 if(uPs.y>0.){vec3 rd=vFogW-cameraPosition;float L=length(rd);rd/=L;float a=max(cameraPosition.y-uPs.x,0.),b=max(vFogW.y-uPs.x,0.),d=a-b,ea=exp(-a/uPs.z),eb=exp(-b/uPs.z),or=abs(d)<1.?eb:uPs.z*(eb-ea)/d;
  float n=.5+.28*sin(vFogW.x*.0043+uPs.w*.11+1.9*sin(vFogW.z*.0031-uPs.w*.07))+.22*sin(vFogW.z*.0074-uPs.w*.09+1.4*sin(vFogW.x*.0057));float f2=1.-exp(-uPs.y*L*or*(.35+1.3*n));fk=mix(mix(fogColor,vec3(dot(fogColor,vec3(.3,.5,.2))),.55),uPc,pow(max(dot(rd,uPg),0.),5.)*.75);fogFactor=1.-(1.-fogFactor)*(1.-f2);}
 gl_FragColor.rgb=mix(gl_FragColor.rgb,fk,fogFactor);
#endif`;
 /* telefonda aynı sis köşelerde hesaplanır: görüntü aynı, piksel yükü çok daha az */if(window.MUH_ZAYIF||matchMedia('(pointer:coarse)').matches){const g_=C_.fog_fragment.match(/if\(uPs\.y>0\.\)\{([\s\S]*?)fk=mix\(/)[1];
  C_.fog_pars_vertex='#ifdef USE_FOG\nvarying float vFogDepth;varying vec2 vSis;uniform vec4 uPs;uniform vec3 uPg;\n#endif';
  C_.fog_vertex='#ifdef USE_FOG\nvFogDepth=-mvPosition.z;vSis=vec2(0.);if(uPs.y>0.){vec3 vFogW=cameraPosition+mvPosition.xyz*mat3(viewMatrix);'+g_+'vSis=vec2(f2,pow(max(dot(rd,uPg),0.),5.)*.75);}\n#endif';
  C_.fog_pars_fragment=C_.fog_pars_fragment.replace('varying vec3 vFogW;uniform vec4 uPs;uniform vec3 uPc,uPg;','varying vec2 vSis;uniform vec3 uPc;');
  C_.fog_fragment=`#ifdef USE_FOG
 float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);vec3 fk=mix(mix(fogColor,vec3(dot(fogColor,vec3(.3,.5,.2))),.55*step(.0001,vSis.x)),uPc,vSis.y);fogFactor=1.-(1.-fogFactor)*(1.-clamp(vSis.x,0.,1.));
 gl_FragColor.rgb=mix(gl_FragColor.rgb,fk,fogFactor);
#endif`;}
 U.uPg=U.uGun;
 T.Material.prototype.onBeforeCompile=function(s){s.uniforms.uPs=U.uPs;s.uniforms.uPc=U.uPc;s.uniforms.uPg=U.uPg;s.uniforms.uHt=U.uHt;s.uniforms.uHk=U.uHk;s.uniforms.uHo=U.uHo;};
 // görüş dışı eleme de kalkmış yere göre yapılır
 const F_=T.Frustum.prototype,o_=F_.intersectsSphere;F_.intersectsSphere=function(q){if(!U.uHk.value||!U.hz)return o_.call(this,q);const y=q.center.y,r=q.radius,X=q.center.x,Z=q.center.z,h=U.hz(X,Z);let e=r*.06;if(r>90){e=0;for(const[a,b]of[[.8,0],[-.8,0],[0,.8],[0,-.8]])e=Math.max(e,Math.abs(U.hz(X+a*r,Z+b*r)-h));e=Math.min(r*.2,e*.7);}q.center.y=y+h;q.radius=r+e;const v=o_.call(this,q);q.center.y=y;q.radius=r;return v;};}
function patch(m,bac){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.uniforms.uBac=bac||BAC0;
 s.vertexShader=VHEAD+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>'+VBODY);
 s.fragmentShader=FHEAD+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>'+FCOL).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+gN);')
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(gR,.08,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=gM;')
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nif(int(vK+.5)==13){totalEmissiveRadiance+=vec3(1.,.62,.24)*uNight*1.5;}\ntotalEmissiveRadiance+=diffuseColor.rgb*vec3(3.4,1.75,.7)*vAt;\nif(uInce>.5){int ki=int(vK+.5);vec3 vd=normalize(vViewPosition),sg=normalize((viewMatrix*vec4(uGun,0.)).xyz);float fr=pow(1.-clamp(dot(vd,normal),0.,1.),3.5),w=ki==14||ki==12?.5:ki==8||ki==16?.34:ki==9||ki==15||ki==13?.6:ki==17?.0:.1;/* bakışa eğik kenarda gökyüzü rengi */totalEmissiveRadiance+=uGok*fr*w*(.35+diffuseColor.rgb)*gO*uInce;\n if(ki==14){/* ten: ışık-gölge sınırında kızıl geçirgenlik */float tn=dot(normal,sg);totalEmissiveRadiance+=diffuseColor.rgb*uGunR*vec3(.42,.09,.045)*smoothstep(-.5,.05,tn)*smoothstep(.6,.1,tn)*uInce;}}')
  .replace('#include <aomap_fragment>','#include <aomap_fragment>\nreflectedLight.indirectDiffuse*=gO;reflectedLight.indirectSpecular*=gO*gO;reflectedLight.directDiffuse*=mix(1.,gO,.35);');};
 m.customProgramCacheKey=()=>'muhtar-kit';return m;}
const Std=(o)=>LOW?new T.MeshLambertMaterial(o):new T.MeshStandardMaterial({roughness:.9,...o});
const VC=patch(Std({vertexColors:true}));
// tek parça çizilen insan: aynı malzeme, iskeletli; ayrı nesne olması gölgelendirici değiş tokuşunu önler
/* çevre ışığı gün boyunca VC'de ayarlanır; kardeş malzemeler onu izler */const esle=m=>Object.defineProperty(m,'envMapIntensity',{get:()=>VC.envMapIntensity??1,set(){},configurable:true,enumerable:true});
/* örneklenen ağaç ve taşlar ayrı kardeş malzeme: tek malzeme iki çeşit nesnede kullanılınca program her karede yeniden seçiliyordu */const VCI=esle(patch(Std({vertexColors:true})));
const VCS=esle(patch(Std({vertexColors:true}))),VCSD=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});
// yürüyen hayvanın kendi bacak ayarı (x adım açısı, y genlik); program aynıdır
const bacMat=()=>{const u={value:new T.Vector2(0,0)};return{m:esle(patch(Std({vertexColors:true}),u)),u};};
// ---------- yaprak, iğne, ot ve çiçek kartları (elle çizilen tek doku) ----------
function leafTex(){const N=512,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),R=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);
 const leaf=(x,y,l,w,a,col)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.45,-w,l,0);g.quadraticCurveTo(l*.45,w,0,0);g.fill();g.strokeStyle='rgba(255,255,220,.18)';g.lineWidth=.8;g.beginPath();g.moveTo(0,0);g.lineTo(l*.9,0);g.stroke();g.restore();},gc=(v,s)=>{const t=v*70|0;return`rgb(${110+t+s},${130+t},${88+t*.6|0})`;};
 g.strokeStyle='#5b4a34';g.lineWidth=3;for(let i=0;i<7;i++){const a=i*.9;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(a)*80,128+Math.sin(a)*80);g.stroke();}
 for(let i=0;i<230;i++){const a=R()*6.283,r=Math.sqrt(R())*104;leaf(128+Math.cos(a)*r,128+Math.sin(a)*r,17+R()*11,6+R()*3,a+(R()-.5)*2.4,gc(R(),R()*14));}
 // iğne yapraklı dal: soldan (gövde) sağa
 g.save();g.beginPath();g.rect(256,0,256,256);g.clip();g.strokeStyle='#5a4330';const twig=(x,y,a,l,d)=>{const ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l;g.strokeStyle='#5a4330';g.lineWidth=d?2:4;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();const n=l/3.2|0;for(let i=0;i<n;i++){const t=i/n,px=x+(ex-x)*t,py=y+(ey-y)*t;for(const s of[-1,1]){const an=a+s*(.75+R()*.35),ln=(d?13:15)*(1-.35*t);g.strokeStyle=gc(R()*.9,0);g.lineWidth=2.1;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(an)*ln,py+Math.sin(an)*ln);g.stroke();}}
  if(!d)for(let i=1;i<9;i++){const t=i/9;for(const s of[-1,1])twig(x+(ex-x)*t,y+(ey-y)*t,a+s*.72,(1-t*.72)*112,1);}};twig(262,128,0,236,0);g.restore();
 for(const[ox,fl]of[[0,0],[256,1]]){for(let i=0;i<54;i++){const x=ox+34+R()*188,h=90+R()*140,b=(R()-.5)*76,w=3+R()*3.4;g.fillStyle=gc(R(),R()*24);g.beginPath();g.moveTo(x-w,511);g.quadraticCurveTo(x+b*.25,511-h*.6,x+b,511-h);g.quadraticCurveTo(x+b*.25+w,511-h*.55,x+w,511);g.fill();}
  if(fl)for(let i=0;i<13;i++){const x=ox+38+R()*180,y=300+R()*90,cl=['#f2f0ff','#ffd84a','#f0573e','#c98ae8'][i%4];g.strokeStyle='#7d9a54';g.lineWidth=2.4;g.beginPath();g.moveTo(x,511);g.lineTo(x,y);g.stroke();for(let k=0;k<6;k++){g.fillStyle=cl;g.beginPath();g.ellipse(x+Math.cos(k*1.047)*8,y+Math.sin(k*1.047)*8,7,5,k*1.047,0,7);g.fill();}g.fillStyle='#f6c431';g.beginPath();g.arc(x,y,4,0,7);g.fill();}}
 const d=g.getImageData(0,0,N,N).data,o=new Uint8Array(N*N*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4,j=((N-1-y)*N+x)*4;if(d[i+3]<8){o[j]=132;o[j+1]=150;o[j+2]=104;o[j+3]=0;}else{o[j]=d[i];o[j+1]=d[i+1];o[j+2]=d[i+2];o[j+3]=d[i+3];}}
 const t=new T.DataTexture(o,N,N);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t;}
const LEAF=new T.MeshLambertMaterial({map:leafTex(),alphaTest:.36,side:T.DoubleSide,vertexColors:true});
LEAF.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='uniform float uT;uniform vec2 uWind;varying float vUp;varying vec4 vLf;varying vec2 vWl;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 {vec3 b=vec3(modelMatrix[3].x,0.,modelMatrix[3].z);
 #ifdef USE_INSTANCING
 b+=instanceMatrix[3].xyz;
 #endif
 vLf=vec4(b.xz,fract(sin(dot(floor(b.xz),vec2(12.99,78.23)))*4375.85),fract(sin(dot(normal,vec3(127.1,311.7,74.7)))*4358.54));vWl=b.xz+position.xz;
 float h=max(0.,transformed.y),st=length(uWind);
 float gu=.55+.45*sin(uT*.7-dot(b.xz,uWind)*.004);
 float w=sin(uT*(1.3+st)+b.x*.013+b.z*.017+h*.03)*.6+sin(uT*(3.1+st*2.)+position.x*.35+position.z*.27+b.x)*.4;transformed.xz+=(uWind*gu*1.5+vec2(w,w*.6)*(.5+st*.8))*min(h,70.)*.02;vUp=normal.y;}`);
 s.fragmentShader='precision highp sampler2DArray;uniform vec4 uAt[5];uniform sampler2DArray uA;uniform float uSnow,uT,uInce;uniform vec3 uGun,uGunR;varying float vUp;varying vec4 vLf;varying vec2 vWl;\n'+GNAT+s.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
 if(uInce>.5){/* güneş yaprağın arkasındayken ışık içinden süzülür */vec3 sg=normalize((viewMatrix*vec4(uGun,0.)).xyz),vd=normalize(vViewPosition);float ar=pow(clamp(dot(vd,-normalize(sg+normal*.3)),0.,1.),3.),ic=clamp(.35-dot(normal,sg)*.65,0.,1.);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.05,1.2,.42)*uGunR*(ar*.55+ic*.2)*uInce;}`).replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - ?1\.0/,'1.0')).replace('#include <color_fragment>',`#include <color_fragment>
 {bool gen=vMapUv.x<.5&&vMapUv.y>.5,ot=vMapUv.y<.5;vec3 c=diffuseColor.rgb*5.2;if(gen){if(vLf.w>uLeaf)discard;c=mix(c,c*vec3(1.35,1.25,.8),uBlo*.6);if(vLf.z>.7&&vLf.w<.7)c=mix(c,dot(c,vec3(.4))*mix(vec3(2.6,2.3,2.35),vec3(2.7,1.5,1.85),step(.85,vLf.z))+.1,uBlo*.9);c=guz(c,vLf.z,vLf.w);c=mix(c,dot(c,vec3(.34))*vec3(1.5,1.3,.62),uDry*.55);}
 if(ot)c=mix(c,dot(c,vec3(.36))*vec3(2.15,1.6,.72),uDry);
 if(!ot&&uBurn.w>.01&&distance(vLf.xy,uBurn.xy)<uBurn.z){if(vLf.w>1.-uBurn.w*.75)discard;c*=1.-.93*uBurn.w;}
 c*=mix(.5,1.,bulut(uA,vWl,uT));diffuseColor.rgb=mix(c,vec3(.6,.65,.7),uSnow*smoothstep(.0,.8,vUp)*.7);
 float at=0.;for(int i=0;i<5;i++)if(uAt[i].z>.01){float m=distance(vWl,uAt[i].xy)/uAt[i].w;if(m<1.)at+=uAt[i].z*(1.-m)*(1.-m);}totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.6,.95,.4)*at;}`);};
// ---------- geometri üreticileri (hepsi: indekssiz, renkli) ----------
const hex=c=>{C.set(c);return[C.r,C.g,C.b];};
function mk(pos,idx,o){o=o||{};let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();if(o.flat){g=g.toNonIndexed();g.computeVertexNormals();}return g;}
// halkalardan gövde: ring=[y,rx,rz,cx,cz]
function loft(R,seg,o){o=o||{};seg=seg||12;const p=[],ix=[];for(const r of R)for(let i=0;i<seg;i++){const a=i/seg*6.28318,c=Math.sin(a),s=Math.cos(a),e=o.sq||1,f=1+(o.fold?o.fold(r[0],a):0);p.push((r[3]||0)+Math.sign(c)*Math.pow(Math.abs(c),e)*r[1]*f,r[0],(r[4]||0)+Math.sign(s)*Math.pow(Math.abs(s),e)*r[2]*f);}
 const up=R[R.length-1][0]>=R[0][0];for(let j=0;j<R.length-1;j++)for(let i=0;i<seg;i++){const a=j*seg+i,b=j*seg+(i+1)%seg,c=a+seg,d=b+seg;up?ix.push(a,b,c,b,d,c):ix.push(a,c,b,b,c,d);}
 if(!o.open)for(const[j,t]of[[0,!up],[R.length-1,up]]){const n=p.length/3,r=R[j];p.push(r[3]||0,r[0],r[4]||0);for(let i=0;i<seg;i++){const a=j*seg+i,b=j*seg+(i+1)%seg;t?ix.push(n,a,b):ix.push(n,b,a);}}
 return mk(p,ix);}
const _q=new T.Quaternion(),_m=new T.Matrix4(),_u=new T.Vector3(0,1,0);
function limb(a,b,ra,rb,seg,rz){const L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),k=rz||1,g=loft([[-ra*.85,ra*.35,ra*.35*k],[-ra*.5,ra*.82,ra*.82*k],[0,ra,ra*k],[L*.5,(ra+rb)*.51,(ra+rb)*.51*k],[L,rb,rb*k],[L+rb*.5,rb*.82,rb*.82*k],[L+rb*.85,rb*.35,rb*.35*k]],seg||8);
 _q.setFromUnitVectors(_u,V.set((b[0]-a[0])/L,(b[1]-a[1])/L,(b[2]-a[2])/L));g.applyMatrix4(_m.compose(new T.Vector3(...a),_q,new T.Vector3(1,1,1)));return g;}
function ball(rx,ry,rz,x,y,z,f,w,h){const g=new T.SphereGeometry(1,w||12,h||9),p=g.attributes.position;for(let i=0;i<p.count;i++){let a=p.getX(i),b=p.getY(i),c=p.getZ(i),k=f?f(a,b,c):1;p.setXYZ(i,a*rx*k+x,b*ry*k+y,c*rz*k+z);}g.computeVertexNormals();return g;}
// üçgen eleme: yüz açıklığı, yelek önü gibi
function cut(g,f){g=g.index?g.toNonIndexed():g;const p=g.attributes.position.array,n=g.attributes.normal.array,P=[],N=[];for(let i=0;i<p.length;i+=9){if(f((p[i]+p[i+3]+p[i+6])/3,(p[i+1]+p[i+4]+p[i+7])/3,(p[i+2]+p[i+5]+p[i+8])/3))for(let j=0;j<9;j++){P.push(p[i+j]);N.push(n[i+j]);}}const r=new T.BufferGeometry();r.setAttribute('position',new T.Float32BufferAttribute(P,3));r.setAttribute('normal',new T.Float32BufferAttribute(N,3));return r;}
const bevC=new Map();
function bevel(w,h,d){const key=w.toFixed(1)+'|'+h.toFixed(1)+'|'+d.toFixed(1);let g=bevC.get(key);if(g)return g;const m=Math.min(w,h,d);
 if(m<2.2||LOW)g=new T.BoxGeometry(w,h,d).toNonIndexed();else{const b=Math.min(1.3,m*.13),X=w/2,Y=h/2,Z=d/2,p=[],n=[];const q=(a,b_,c,d_,na,nb,nc,nd)=>{for(const[v,s]of[[a,na],[b_,nb],[c,nc],[a,na],[c,nc],[d_,nd]]){p.push(...v);n.push(...s);}};
  const ax=[[0,1,2],[1,2,0],[2,0,1]],E=[X,Y,Z],un=(i,s)=>{const v=[0,0,0];v[i]=s;return v;};
  for(const[a,u,v]of ax)for(const s of[-1,1]){const P=(su,sv)=>{const r=[0,0,0];r[a]=s*E[a];r[u]=su*(E[u]-b);r[v]=sv*(E[v]-b);return r;},N=un(a,s),L=[P(-1,-1),P(1,-1),P(1,1),P(-1,1)];if(s<0)L.reverse();q(...L,N,N,N,N);}
  for(const[a,u,v]of ax)for(const su of[-1,1])for(const sv of[-1,1]){const A=(sa,f)=>{const r=[0,0,0];r[a]=sa*(E[a]-b);r[u]=su*(E[u]-(f?0:b));r[v]=sv*(E[v]-(f?b:0));return r;},n1=un(u,su),n2=un(v,sv),L=[A(-1,1),A(1,1),A(1,0),A(-1,0)],N=[n1,n1,n2,n2];if(su*sv>0){L.reverse();N.reverse();}q(...L,...N);}
  for(const sx of[-1,1])for(const sy of[-1,1])for(const sz of[-1,1]){const t=[[sx*X,sy*(Y-b),sz*(Z-b)],[sx*(X-b),sy*Y,sz*(Z-b)],[sx*(X-b),sy*(Y-b),sz*Z]],nn=[[sx,0,0],[0,sy,0],[0,0,sz]];if(sx*sy*sz<0){t.reverse();nn.reverse();}t.forEach((v,i)=>{p.push(...v);n.push(...nn[i]);});}
  g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));}
 if(bevC.size>900)bevC.clear();bevC.set(key,g);return g;}
// taş: gürültüyle yontulmuş küre
const n3=(x,y,z,s)=>{const f=(a,b,c)=>vn(a+91,b+c*7.3+91,9999,s);return(f(x,y,z)+f(y,z,x)+f(z,x,y))/3;};
const rocks=[];for(let s=0;s<5;s++){let g=new T.IcosahedronGeometry(1,LOW?1:2);const p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.62+.62*n3(x*1.3,y*1.3,z*1.3,s*5)+.2*n3(x*4,y*4,z*4,s*7);for(let c=0;c<6;c++){const a=h2(c,s,3)*6.283,e=(h2(c,s,5)-.3)*1.4,cx=Math.cos(a)*Math.cos(e),cy=Math.sin(e),cz=Math.sin(a)*Math.cos(e),d=x*cx+y*cy+z*cz;if(d*k>.74)k=.74/d;}p.setXYZ(i,x*k,y*k,z*k);}g.scale(1.22,1.22,1.22);g.computeVertexNormals();rocks.push(g);}
// ---------- parça toplayıcı ----------
function Parts(){const L=[];return{L,add(g,c,k,sw){L.push([g,typeof c==='string'?hex(c):c,k||0,sw]);return this;},
 geo(){let n=0;const G=L.map(l=>{const g=l[0].index?l[0].toNonIndexed():l[0];n+=g.attributes.position.count;return g;}),P=new Float32Array(n*3),N=new Float32Array(n*3),Q=new Float32Array(n*3),M=new Float32Array(n),W=new Float32Array(n*2);let o=0;
  G.forEach((g,i)=>{const a=g.attributes,c=a.position.count,[,col,k,sw]=L[i];P.set(a.position.array,o*3);N.set(a.normal.array,o*3);for(let j=0;j<c;j++){let r=col;if(typeof col==='function')r=col(P[(o+j)*3],P[(o+j)*3+1],P[(o+j)*3+2]);Q[(o+j)*3]=r[0];Q[(o+j)*3+1]=r[1];Q[(o+j)*3+2]=r[2];M[o+j]=k;if(sw){W[(o+j)*2]=sw[0];W[(o+j)*2+1]=sw[1];}}o+=c;});
  const g=new T.BufferGeometry(),A=(n_,v,s)=>g.setAttribute(n_,new T.BufferAttribute(v,s));A('position',P,3);A('normal',N,3);A('color',Q,3);A('mk',M,1);A('sw',W,2);g.computeBoundingSphere();return g;}};}
const lerp3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],ga=(x,s)=>Math.exp(-x*x/(2*s*s));
// ---------- insan: ölçülü beden, eklemli kol ve bacak ----------
const HC=new Map();
function humanParts(o){const key=JSON.stringify(o);let r=HC.get(key);if(r)return r;const F=o.F,B=Parts(),HB=Parts(),TH=Parts(),SH=Parts(),AR=Parts(),FO=Parts(),sk=hex(o.skin),hair=hex(o.hair),top=o.top,KU=o.hide?K.KURK:K.KUMAS,fold=(y,a)=>.045*Math.sin(a*5+y*.55)+.03*Math.sin(a*9-y*.8);
 const TR=F?[[19,3.6,2.8],[21.5,3.95,2.95],[25,2.95,2.2],[28.2,3.7,2.75,0,.25],[30.4,3.95,2.85,0,.3],[32.2,4.1,2.2],[33.5,2.5,1.8],[34.3,1.5,1.45]]:[[19,3.45,2.7],[21.5,3.6,2.75],[24.5,3.45,2.5],[28,4.15,2.85,0,.1],[31,4.75,2.9,0,.1],[32.8,4.5,2.4],[33.9,2.6,1.9],[34.6,1.6,1.5]];
 const tor=(k,y0,y1)=>loft(TR.filter(r=>r[0]>=y0&&r[0]<=y1).map(r=>[r[0],r[1]*k,r[2]*k,0,r[4]||0]),16,{fold});
 B.add(tor(1,0,99),top,KU);B.add(limb([0,33.6,-.1],[0,36.4,.25],1.35,1.3,10),sk,K.TEN);
 // baş
 const hy=38.6,hf=(x,y,z)=>{let k=1;k-=.2*sm(-.15,-1,y)*Math.abs(x)*(F?1.15:.8);k+=.21*ga(x,.13)*ga(y+.1,.2)*sm(.5,.95,z);k-=.07*(ga(x-.36,.15)+ga(x+.36,.15))*ga(y-.13,.12)*sm(.4,.9,z);k+=.045*ga(y-.32,.1)*sm(.5,.9,z)*(F?.4:1);k+=.05*ga(x,.24)*ga(y+.45,.07)*sm(.5,.9,z);k+=.07*ga(x,.25)*ga(y+.82,.16)*sm(.1,.6,z);k-=.04*sm(.55,1,Math.abs(x));return k;};
 const HX=2.85,HY=3.65,HZ=3.2,lip=hex(F?'#a8483e':'#9a5a48'),chk=hex('#d9705a'),stub=lerp3(sk,hair,.35);
 HB.add(ball(HX,HY,HZ,0,hy,.3,hf,22,18),(x,y,z)=>{const u=x/HX,v=(y-hy)/HY,w=(z-.3)/HZ;let c=sk;if(w>.3){c=lerp3(c,chk,.3*(ga(u-.55,.17)+ga(u+.55,.17))*ga(v+.2,.16));if(Math.abs(u)<.27)c=lerp3(c,lip,.9*ga(v+.45,.055));if(!F&&v<-.35&&!o.child)c=lerp3(c,stub,.28*sm(-.3,-.6,v));}return c;},K.TEN);
 for(const s of[-1,1]){HB.add(ball(.56,.3,.26,s*1.05,hy+.46,2.96,null,8,6),'#ded6ca',K.TEN);HB.add(ball(.29,.29,.16,s*1.03,hy+.45,3.14,null,8,6),o.eye||'#2b1b10',K.PARLAK);HB.add(ball(.68,.2,.3,s*1.05,hy+.78,3.0,null,8,5),lerp3(sk,[.12,.05,.03],.4),K.TEN);HB.add(limb([s*.45,hy+1.22,3.18],[s*1.62,hy+1.24,2.72],.17,.12,5),hair,K.KURK);HB.add(ball(.42,.85,.6,s*2.78,hy-.05,.1,null,8,6),sk,K.TEN);}
 const hs=ball(HX*1.09,HY*1.08,HZ*1.1,0,hy+.12,.12,(x,y,z)=>1+.03*Math.sin(x*14+y*5),18,14),H=(a,y,b)=>[a,hy+y,b],hh=o.head;
 const bare=hh!=='scarf'&&hh!=='kask';if(bare)HB.add(cut(hs,(x,y,z)=>{const v=(y-hy)/HY,w=(z-.12)/HZ;return w<.3-(v>.62?-1:0)&&v>(F?-1:-.42)-(w<-.2?.35:0)||v>.56;}),hair,K.KURK);
 if(F&&bare)o.braid?HB.add(limb(H(0,-1,-3),H(1,-9,-3.2),1.1,.55,8),hair,K.KURK):HB.add(ball(1.55,1.5,1.35,0,hy+.9,-3.4),hair,K.KURK);
 if(o.stache){for(const s of[-1,1])HB.add(limb([s*.12,hy-1.25,3.42],[s*1.5,hy-1.62,2.72],.36,.14,6),hair,K.KURK);}
 if(o.beard)HB.add(cut(ball(HX*1.1,HY*1.17,HZ*1.09,0,hy-.12,.34,hf,18,14),(x,y,z)=>{const v=(y-hy)/HY,w=z/HZ,u=Math.abs(x)/HX;return v<-.3-(u<.5&&w>.3?.3:0)&&w>-.15;}),hair,K.KURK);
 const hc=o.hatC||'#5a4a2c',hc2=lerp3(hex(hc),[0,0,0],.35);
 if(hh==='scarf'){HB.add(cut(ball(HX*1.17,HY*1.13,HZ*1.17,0,hy+.1,-.05,(x,y,z)=>1+.025*Math.sin(y*9+x*4),20,16),(x,y,z)=>{const v=(y-hy)/HY,u=x/HX,w=z/HZ;return!(w>.42&&u*u/.62+(v+.12)*(v+.12)/.62<1);}),hc,KU);HB.add(loft([[36.2,2.7,2.7,0,-.1],[34.6,3.3,3,0,-.2],[32.6,4.9,3.6,0,-.2],[30.4,5,3.7,0,-.6],[28.2,3.4,2.6,0,-1.6]],16,{fold:(y,a)=>.06*Math.sin(a*7+y),open:1}),hc,KU);}
 else if(hh==='cap'){HB.add(loft([H(0,1.75,0)[1],0].length?[[hy+1.7,3.25,3.55,0,.1],[hy+2.6,3.5,3.8,0,.15],[hy+3.7,3.5,3.8,0,.05],[hy+4.35,2.6,2.9,0,-.1],[hy+4.5,.6,.6]]:[],16),hc,KU);HB.add(cut(loft([[hy+1.65,3.1,5.2,0,.5],[hy+1.95,3.2,5.3,0,.5]],16),(x,y,z)=>z>1.4),hc2,KU);}
 else if(hh==='straw')HB.add(loft([[hy+1.55,6.6,6.6],[hy+1.8,6.7,6.7],[hy+2.1,3.4,3.7],[hy+4.4,2.9,3.1],[hy+4.9,1.2,1.3]],20),'#cfae62',K.SAZ).add(loft([[hy+2.05,3.5,3.8],[hy+2.8,3.35,3.6]],18,{open:1}),hc,KU);
 else if(hh==='felt')HB.add(loft([[hy+1.7,5.2,5.5],[hy+1.95,5.3,5.6],[hy+2.2,3.3,3.6],[hy+5,2.8,3.2],[hy+5.3,1.4,2]],20),hc,KU).add(loft([[hy+2.15,3.42,3.72],[hy+2.9,3.3,3.6]],18,{open:1}),'#6e2028',KU);
 else if(hh==='skull')HB.add(loft([[hy+1.4,3.15,3.5],[hy+3.2,3,3.3],[hy+4.1,1.9,2.1],[hy+4.3,.4,.4]],16),hc,KU);
 else if(hh==='fur')HB.add(loft([[hy+1.3,3.5,3.8],[hy+3,3.8,4.1],[hy+5.6,3.3,3.6],[hy+6.1,1.5,1.7]],16,{fold:(y,a)=>.05*Math.sin(a*11+y*3)}),hc,K.KURK);
 else if(hh==='bork')HB.add(loft([[hy+2.2,3.2,3.5],[hy+5,2.4,2.6,0,-.2],[hy+8,.9,.9,0,-1.2],[hy+8.5,.2,.2,0,-1.4]],16),hc,K.KECE).add(loft([[hy+1.2,3.5,3.8],[hy+2,3.95,4.2],[hy+2.9,3.4,3.7]],16),'#4a3426',K.KURK);
 else if(hh==='hotoz')HB.add(loft([[hy+1.8,3.1,3.4],[hy+4.6,3.3,3.5],[hy+5.6,2.9,3.1],[hy+5.8,.8,.8]],16),hc,KU).add(loft([[hy+4.2,3.42,3.65],[hy+4.9,3.4,3.6]],16,{open:1}),'#d9b64a',K.METAL);
 else if(hh==='kask')HB.add(cut(ball(HX*1.22,HY*1.12,HZ*1.2,0,hy+.5,.1,null,18,12),(x,y,z)=>y>hy+1.1),hc,K.PARLAK).add(loft([[hy+1.1,3.9,4.7,0,.4],[hy+1.45,3.7,4.4,0,.35]],18),hc,K.PARLAK);
 // giysi katmanları
 if(o.vest)B.add(cut(loft(TR.filter(r=>r[0]>20&&r[0]<33.4).map(r=>[r[0],r[1]*1.09,r[2]*1.13,0,r[4]||0]),20,{fold}),(x,y,z)=>!(z>0&&Math.abs(x)<1.15)&&Math.abs(y-27)<6.6),o.vest,o.fur?K.KURK:KU);
 if(o.sash)B.add(loft([[22.6,3.85,3.05],[23.4,3.95,3.15],[25,3.75,2.95],[25.5,3.55,2.75]],16,{fold:(y,a)=>.03*Math.sin(y*7+a)}),o.sash,KU);
 if(o.skirt&&o.etek)B.add(loft([[24.8,F?3.05:3.6,2.4],[22,4.05,3.2],[17,4.55,3.9],[11.5,4.9,4.4]],20,{open:1,fold:(y,a)=>(24.8-y)/21*.07*Math.sin(a*8+.4)}),o.skirt,KU);
 else if(o.skirt)B.add(loft([[24.8,F?3.05:3.6,2.4],[22,4.1,3.25],[15,5.1,4.5],[8,5.9,5.4],[3.2,6.5,6]],20,{open:1,fold:(y,a)=>(24.8-y)/21*.09*Math.sin(a*8+.4)}),o.skirt,KU);
 if(o.apron)B.add(cut(loft([[27.5,3.6,2.95,0,.15],[24.8,3.2,2.65],[22,4.3,3.5],[15,5.3,4.75],[9.5,5.95,5.45]],24,{open:1}),(x,y,z)=>z>.5&&Math.abs(x)<3),o.apron,KU);
 if(o.coat)B.add(cut(loft([[25,3.9,2.95],[21.5,4.2,3.3],[14,4.8,3.9]],20,{open:1,fold}),(x,y,z)=>!(z>0&&Math.abs(x)<.7)),top,KU);
 if(o.yaka)B.add(loft([[32.4,2.9,2.4],[33.6,2.2,1.95],[35,1.75,1.7]],16,{open:1}),o.yaka,o.serit?K.PARLAK:KU);
 if(o.kravat)B.add(limb([0,32.6,2.2],[0,26,3.05],.42,.75,5,.4),o.kravat,KU);
 if(o.serit){/* ışıklı şerit: gece parlar */const s_=TR.map(r=>[r[0],r[1]*1.045,r[2]*1.06,0,r[4]||0]);B.add(cut(loft(s_,24),(x,y,z)=>Math.abs(Math.abs(x)-2.1)<.42&&y>20.5&&y<32.4&&z>0),o.serit,K.CAM);B.add(loft([[23,3.7,2.95],[24.2,3.65,2.85]],18,{open:1}),o.serit2||o.serit,K.PARLAK);}
 if(o.kulak){for(const s of[-1,1])HB.add(ball(.55,1,.9,s*3.05,hy,.1,null,9,7),o.kulak,K.PARLAK);HB.add(limb([3.05,hy-.3,.4],[1.5,hy-1.5,3.2],.16,.12,5),o.kulak,K.PARLAK);}
 if(o.vizor)HB.add(cut(ball(HX*1.16,HY*.5,HZ*1.14,0,hy+.5,.3,null,18,8),(x,y,z)=>z>.8),o.vizor,K.CAM);
 if(o.pack)B.add(ball(2.6,3.2,1.8,0,27.5,-4),'#6f4a2c',KU);
 // bacak (kalça ve diz eklemi 0'da), kol (omuz ve dirsek 0'da)
 const w=o.baggy?1.32:o.bare&&!o.child?1.17:1;TH.add(loft([[.8,1.7*w,1.9*w],[-1.5,2*w,2.1*w],[-6,1.72*w,1.85*w],[-9.6,1.35*w,1.5*w],[-10.4,.9,1]],10,{fold}),o.bare?sk:o.pants,o.bare?K.TEN:KU);
 SH.add(loft([[.7,1.05*w,1.2*w],[-.6,1.36*w,1.5*w],[-3,1.42*w,1.55*w,0,-.15],[-7,1.05*w,1.12*w],[-8.4,o.baggy?1.25:.95,o.baggy?1.3:1]],10,o.bare?{}:{fold}),o.bare?sk:o.pants,o.bare?K.TEN:KU);
 SH.add(loft([[-10.6,1.2,2.5,0,1],[-10,1.38,2.75,0,1],[-9,1.18,1.95,0,.45],[-7.4,.98,1.15,0,0],[-6.6,o.boot?1.2:.9,o.boot?1.3:1]],12),o.shoe,K.KUMAS);
 const sl=o.sleeve||top;AR.add(loft([[.9,.6,.7],[.4,1.1,1.25],[-1,1.34,1.45],[-4.5,1.25,1.35],[-7.6,1.08,1.15],[-8.3,.7,.7]],10,o.roll2?{}:{fold}),o.roll2?sk:sl,o.roll2?K.TEN:KU);
 FO.add(loft([[.6,.8,.85],[-.4,1.08,1.14],[-3.5,1,1.04],[-6.2,.82,.86],[-6.5,.5,.55]],10,{fold}),o.roll?sk:sl,o.roll?K.TEN:KU);
 FO.add(loft([[-6,.5,.6],[-7,.52,.85],[-8.3,.55,1],[-9.6,.42,.8],[-10,.2,.4]],8),sk,K.TEN);FO.add(limb([0,-7,.6],[0,-8.7,1.35],.28,.22,5),sk,K.TEN);
 r={b:B.geo(),h:HB.geo().translate(0,-34.6,0),t:TH.geo(),s:SH.geo(),a:AR.geo(),f:FO.geo(),hip:[F?1.75:1.85,20.6],kn:-10,sh:[F?4.05:4.7,31.9],el:-8};for(const q of[r.b,r.h,r.t,r.s,r.a,r.f])q.userData={shared:1};if(HC.size>260){HC.clear();}HC.set(key,r);return r;}
function human(o){const p=humanParts(o),gr=new T.Group(),M=g=>{const m=new T.Mesh(g,VC);m.castShadow=m.receiveShadow=true;return m;},tb=M(p.b),legs=[],kn=[],arms=[],el=[],bas=M(p.h);bas.position.y=34.6;tb.add(bas);gr.add(tb);
 for(const s of[-1,1]){const h=new T.Group();h.position.set(s*p.hip[0],p.hip[1],0);h.add(M(p.t));const k=new T.Group();k.position.y=p.kn;k.add(M(p.s));h.add(k);gr.add(h);legs.push(h);kn.push(k);
  const a=new T.Group();a.position.set(s*p.sh[0],p.sh[1],0);a.add(M(p.a));const e=new T.Group();e.position.y=p.el;e.add(M(p.f));e.rotation.x=-.25;a.add(e);gr.add(a);arms.push(a);el.push(e);}
 Object.assign(gr.userData,{legs,kn,arms,el,tb,bas});return gr;}
// ---------- dört ayaklılar (+x yönüne bakar) ----------
const QS={0:{H:30,L:30,bh:7.4,bw:6,c:'#e9e3d6',c2:'#2c2420',leg:'#d9d0c0',n:[7,3],hd:9,hr:3,horn:1,ud:1,spot:1},3:{H:32,L:33,bh:8.6,bw:7,c:'#35302e',leg:'#2a2523',n:[7,1],hd:10,hr:3.3,horn:2},4:{H:32,L:32,bh:8,bw:6.6,c:'#9a6338',leg:'#7a4c2a',n:[7,3],hd:9.5,hr:3.2,horn:1},
 5:{H:35,L:31,bh:6.9,bw:5.4,c:'#7b4526',leg:'#4a2917',n:[10,12],hd:10.5,hr:2.5,mane:'#1f140d',tail:2},6:{H:25,L:23,bh:5.4,bw:4.3,c:'#857d74',leg:'#6f675f',n:[6.5,7],hd:8.4,hr:2.2,mane:'#3a332d',ear:2,muz:'#d9d2c6'},
 1:{H:17,L:17,bh:5.4,bw:4.8,c:'#e6dfce',leg:'#3a2f28',n:[4,2.5],hd:5.6,hr:1.8,wool:1,fc:'#4a3b32'},7:{H:14.5,L:16,bh:3.5,bw:2.8,c:'#c39c69',leg:'#c39c69',n:[3.6,3.6],hd:5.4,hr:1.75,dog:1,fc:'#3a2c22',tail:3},12:{H:17,L:19,bh:4,bw:3.1,c:'#77736e',leg:'#8d877f',n:[4.4,2.6],hd:6.6,hr:1.85,dog:1,tail:1.5},15:{H:8.5,L:10,bh:2.1,bw:1.7,c:'#6f665c',leg:'#5f574e',n:[1.6,1.8],hd:2.7,hr:1.35,dog:1,tail:3},16:{H:18.5,L:18,bh:4.7,bw:3.7,c:'#cfc6b6',c2:'#6a5644',spot:1,leg:'#5a4a3a',n:[4.4,4],hd:5.4,hr:1.6,horn:4,beard:1},14:{H:29,L:24,bh:5.2,bw:4,c:'#8f6238',leg:'#7a5230',n:[6,10],hd:7.6,hr:1.9,horn:3},13:{H:26,L:27,bh:8.4,bw:7.4,c:'#4f3420',leg:'#3d2817',n:[5,1],hd:7.6,hr:3.3,bear:1},
 /* yaban türleri: tilki, karaca, dağ keçisi, vaşak, porsuk, su samuru */20:{H:10.5,L:14,bh:2.7,bw:2.1,c:'#b85f26',leg:'#2e2019',n:[2.4,2.2],hd:4.4,hr:1.4,dog:1,fc:'#c9763a',tail:1.5},21:{H:22,L:19,bh:4,bw:3.1,c:'#a06a3a',leg:'#7d5530',n:[4.6,8],hd:5.8,hr:1.5,horn:4},22:{H:21,L:20,bh:5.2,bw:4.2,c:'#8a7a64',leg:'#4a3c2e',n:[4.4,4.6],hd:5.6,hr:1.75,horn:4,beard:1},23:{H:15,L:15,bh:3.3,bw:2.7,c:'#b08a58',c2:'#6a4c2e',spot:1,leg:'#a07c50',n:[2.6,2.4],hd:3.6,hr:1.9,dog:1},24:{H:8.6,L:13,bh:3.2,bw:3,c:'#77726a',leg:'#231e1a',n:[2.6,.6],hd:4,hr:1.4,dog:1,fc:'#e2dccf'},25:{H:7,L:15,bh:2.2,bw:1.9,c:'#5a4130',leg:'#4a3526',n:[2.8,1],hd:3,hr:1.4,dog:1,tail:1.5}};
const AC=new Map();
function quad(t){let g=AC.get(t);if(g)return g;const q=QS[t],P=Parts(),H=Parts(),h=q.H,x0=q.L/2,cy=h-q.bh,FU=K.KURK,c=hex(q.c),c2=hex(q.c2||q.c),dk=lerp3(c,[0,0,0],.3),lt=lerp3(c,[1,.95,.85],.3);
 const bcol=(x,y,z)=>{if(q.spot){const n=n3(x*.13+3,y*.13,z*.13+(z>0?5:0),4);if(n>.53)return c2;}return y<cy-q.bh*.55?lt:lerp3(c,dk,sm(cy,cy+q.bh,y)*.45);};
 const RG=[[-x0-1.6,.2,.3,.3],[-x0,.12,.62,.6],[-x0*.72,.1,.93,.9],[-x0*.25,-.05,1,1],[x0*.25,-.06,1.02,1],[x0*.62,.08,.98,.88],[x0*.92,.22,.75,.62],[x0+1.4,.32,.35,.3]].map(r=>[r[0],q.bh*r[2],q.bw*r[3],0,0,cy+r[1]*q.bh]);
 const body=loft(RG.map(r=>[r[0],r[1],r[2]]),16,q.wool?{fold:(y,a)=>.07*Math.sin(a*8+y*1.3)+.06*Math.sin(y*1.9+a*5)}:{});
 {const p=body.attributes.position;const yo=x=>{for(let i=0;i<RG.length-1;i++)if(x<=RG[i+1][0]){const f=(x-RG[i][0])/(RG[i+1][0]-RG[i][0]);return RG[i][5]+(RG[i+1][5]-RG[i][5])*clamp(f,0,1);}return RG[RG.length-1][5];};for(let i=0;i<p.count;i++){const x=p.getY(i),y=p.getX(i),z=p.getZ(i);p.setXYZ(i,x,y+yo(x),-z);}body.computeVertexNormals();}
 P.add(body,q.spot?bcol:q.wool?c:bcol,FU);
 const nb=[x0*.82,cy+q.bh*.3,0],nt=[x0*.82+q.n[0],h+q.n[1]-q.hr*.5,0],nr=q.wool?q.hr*1.7:q.bear?q.hr*1.5:q.bh*.62;H.add(limb(nb,nt,nr,q.hr*1.02,12),q.wool?c:c,FU);
 const fc=q.fc?hex(q.fc):c,he=[nt[0]+q.hd*.86,nt[1]-q.hd*(q.dog||q.bear?.28:.55),0];H.add(limb(nt,[nt[0]+(he[0]-nt[0])*.45,nt[1]+(he[1]-nt[1])*.45,0],q.hr*1.08,q.hr*.92,12),q.dog?c:fc,FU);H.add(limb([nt[0]+(he[0]-nt[0])*.4,nt[1]+(he[1]-nt[1])*.4,0],he,q.hr*.86,q.hr*(q.dog?.45:.68),12),q.dog?fc:fc,FU);
 H.add(ball(q.hr*(q.dog?.3:.62),q.hr*(q.dog?.26:.55),q.hr*(q.dog?.36:.62),he[0]+q.hr*.42,he[1]-.1,0),q.muz||(q.dog||q.bear?'#1a1412':'#4a3630'),K.TEN);
 for(const s of[-1,1]){H.add(ball(q.hr*.17,q.hr*.2,q.hr*.13,nt[0]+q.hd*.3,nt[1]-q.hd*(q.dog?.0:.08),s*q.hr*.88),'#120c08',K.PARLAK);
  const el=q.ear===2?2.6:q.dog?1.15:1.2,ey=nt[1]+q.hr*.62;H.add(limb([nt[0]-q.hr*.2,ey,s*q.hr*.62],[nt[0]-q.hr*(q.horn?.3:.45),ey+q.hr*(q.horn||q.wool?.1:el),s*q.hr*(q.horn||q.wool?1.9:.95)],q.hr*.3,q.hr*.12,6,.6),q.dog?fc:c,FU);
  if(q.horn===3){const a=[nt[0]-.4,nt[1]+q.hr*.9,s*.8];let b=a;for(const[dx,dy,dz]of[[-1.6,3.4,1.6],[-3.4,7,2.8],[-2.2,11,3.6]]){const e2=[a[0]+dx,a[1]+dy,a[2]+s*dz];H.add(limb(b,e2,.5,.36,6),'#8a7355',K.PARLAK).add(limb(e2,[e2[0]+2.6,e2[1]+2.2,e2[2]+s*.6],.36,.12,5),'#8a7355',K.PARLAK);b=e2;}}else if(q.horn===4){const a=[nt[0]-.2,nt[1]+q.hr*.8,s*.7],b=[nt[0]-2,nt[1]+q.hr*2.6,s*1.3],d_=[nt[0]-5,nt[1]+q.hr*2.7,s*2.1];H.add(limb(a,b,.62,.46,7),'#7d6f58',K.PARLAK).add(limb(b,d_,.46,.14,7),'#6a5d49',K.PARLAK);if(q.beard&&s>0)H.add(limb([he[0]-1,he[1]-1,0],[he[0]-1.6,he[1]-4.4,0],.6,.12,6),'#e9e2d4',FU);}else if(q.horn){const a=[nt[0]+.3,nt[1]+q.hr*.85,s*q.hr*.55],b=[nt[0]-(q.horn===2?3:-.6),nt[1]+q.hr*1.25,s*q.hr*(q.horn===2?2.1:1.6)];H.add(limb(a,b,.75,.55,7),'#b9ab8c',K.PARLAK).add(limb(b,[b[0]+(q.horn===2?-2:1),b[1]+2.4,b[2]*(q.horn===2?.8:.95)],.52,.14,7),'#4a4034',K.PARLAK);}
  for(const e of[-1,1]){const f=e>0,lx=f?x0*.68:-x0*.74,ly=cy-q.bh*.25,lz=s*q.bw*.55,ph=s>0?(f?1.571:.01):(f?4.712:3.1416),sw=[ph,ly],rr=q.bh*(q.bear?.34:.27),kx=f?.2:-1.2,ky=ly*.5;
   P.add(limb([lx,ly,lz],[lx+kx,ky,lz],rr*1.35,rr*.66,9),q.wool?hex(q.leg):c,FU,sw).add(limb([lx+kx,ky,lz],[lx+(f?0:.3),2.1,lz],rr*.62,rr*.45,8),q.leg,FU,sw);
   P.add(loft([[0,rr*.72,rr*.8,lx+.35,lz],[1,rr*.7,rr*.74,lx+.25,lz],[2.4,rr*.5,rr*.52,lx+.1,lz]],8),q.dog||q.bear?q.leg:'#1f1813',q.dog||q.bear?FU:K.PARLAK,sw);}}
 const tl=q.tail||0,tx=-x0-1,ty=cy+q.bh*.5;if(tl===3)P.add(limb([tx,ty,0],[tx-3,ty+3.5,0],.7,.5,7),c,FU).add(limb([tx-3,ty+3.5,0],[tx-.8,ty+5.6,0],.5,.25,7),c,FU);else if(tl===1.5)P.add(limb([tx,ty,0],[tx-5,ty-5,0],1.1,.6,8),dk,FU);else if(tl===2)P.add(limb([tx,ty,0],[tx-3,ty-4,0],1,1.5,8),q.mane,FU).add(limb([tx-3,ty-4,0],[tx-3.4,ty-15,0],1.5,.5,8),q.mane,FU);else if(!q.bear&&!q.wool)P.add(limb([tx,ty,0],[tx-1.5,ty-11,0],.5,.35,6),c,FU).add(ball(.8,1.8,.8,tx-1.6,ty-12.4,0),'#1f1813',FU);else P.add(ball(1.3,1.6,1.2,tx,ty,0),c,FU);
 if(q.mane)for(let i=0;i<7;i++){const f=i/6,mx=nb[0]+(nt[0]-nb[0])*f-nr*(1-f)*.75-q.hr*.55*f,my=nb[1]+(nt[1]-nb[1])*f+nr*(1-f)*.75+q.hr*.6*f;H.add(ball(1.3,2.1,.7,mx,my,0,null,7,6),q.mane,FU);}
 if(q.ud)P.add(ball(3,2.2,2.6,-x0*.5,cy-q.bh*1.02,0),'#d9a598',K.TEN);
 g=P.geo();const hg=H.geo();hg.translate(-nb[0],-nb[1],0);g.userData={shared:1,bas:hg,boyun:nb,ot:q.dog||q.bear?.75:Math.min(1.25,.5+nb[1]/(q.hd+Math.hypot(q.n[0],h+q.n[1]-nb[1]))*.55),yat:cy-q.bh*.92};hg.userData={shared:1};AC.set(t,g);return g;}
function fowl(t){let g=AC.get('f'+t);if(g)return g;const P=Parts(),D={2:['#a5532a','#2c1f18',1,'#c4261c',0],8:['#2f2a28','#5a2f1f',1.45,'#b3352b',0],9:['#efece4','#efece4',1.35,0,1],10:['#8a7350','#1f5a3c',.95,0,1]}[t]||['#a5532a','#2c1f18',1,'#c4261c',0],s=D[2],c=D[0];
 P.add(ball(4.2*s,2.9*s,2.6*s,0,5.6*s,0,(x,y,z)=>1+(x<-.5?.12*(-x)*(y>0?1:.2):0),14,10),c,K.KURK);for(const z of[-1,1]){P.add(ball(2.9*s,1.8*s,.6*s,-.5*s,5.9*s,z*2.35*s),lerp3(hex(c),[0,0,0],.2),K.KURK);P.add(limb([0,3*s,z*1.1*s],[.2*s,.4,z*1.1*s],.32*s,.26*s,6),'#d18b2c',K.TEN,[z>0?.01:3.14,4*s]);P.add(ball(1*s,.22,.8*s,.6*s,.3,z*1.1*s),'#d18b2c',K.TEN,[z>0?.01:3.14,4*s]);}
 const ny=D[4]&&t===9?13:9.8;P.add(limb([2.8*s,6.6*s,0],[4.2*s,ny*s,0],1.45*s,1*s,9),D[1],K.KURK).add(ball(1.35*s,1.25*s,1.1*s,4.5*s,(ny+.5)*s,0),D[1],K.KURK).add(D[4]?ball(1.3*s,.35*s,.7*s,6*s,(ny+.2)*s,0):limb([5.4*s,(ny+.4)*s,0],[6.5*s,(ny+.1)*s,0],.42*s,.1,6),'#dc9a2e',K.PARLAK);for(const z of[-1,1])P.add(ball(.22*s,.22*s,.14*s,5.1*s,(ny+.8)*s,z*.95*s),'#0c0806',K.PARLAK);
 for(let i=-1;i<2;i++)P.add(limb([-3.2*s,6.3*s,0],[-6.6*s,(D[4]?7:9.6)*s-Math.abs(i),i*1.3*s],.8*s,.35*s,6),lerp3(hex(D[1]),hex(c),.3),K.KURK);if(D[3]){P.add(ball(1*s,.75*s,.2*s,4.6*s,(ny+1.8)*s,0),D[3],K.TEN).add(ball(.3*s,.7*s,.25*s,5.4*s,(ny-.7)*s,0),D[3],K.TEN);}
 g=P.geo();g.userData={shared:1};AC.set('f'+t,g);return g;}
function rabbit(){let g=AC.get('r');if(g)return g;const P=Parts(),c='#a88a68';P.add(ball(4.4,3.3,2.9,-.5,3.6,0,(x)=>1+(x<0?.08:0)),c,K.KURK).add(ball(2.2,2,1.8,4,6,0),c,K.KURK).add(ball(1.2,1.2,1.2,-5,4.4,0),'#f0ebe0',K.KURK);for(const s of[-1,1]){P.add(limb([3.6,7.4,s*.8],[2.4,11.6,s*1.3],.65,.4,7,.5),c,K.KURK).add(ball(.3,.35,.2,5,6.5,s*1.5),'#0c0806',K.PARLAK).add(limb([2.4,2.2,s*1.3],[3.4,.5,s*1.3],.7,.5,7),c,K.KURK).add(ball(2,.7,.8,-1.8,.7,s*1.9),c,K.KURK);}g=P.geo();g.userData={shared:1};AC.set('r',g);return g;}
function animal(t){const g=[2,8,9,10].includes(t)?fowl(t):t===11?rabbit():quad(QS[t]?t:4),m=new T.Mesh(g,VC),gr=new T.Group(),u=g.userData;m.castShadow=m.receiveShadow=true;gr.add(m);gr.userData.govde=m;if(u.bas){const b=new T.Mesh(u.bas,VC);b.castShadow=b.receiveShadow=true;b.position.set(...u.boyun);m.add(b);gr.userData.bas=b;gr.userData.ot=u.ot;gr.userData.yat=u.yat;}return gr;}
// ---------- ağaçlar: gövde + yaprak kartları ----------
function cards(L){const n=L.length,P=[],N=[],Q=[],W=[],UV=[[0,.5],[.5,.5],[0,0],[.5,0]];for(const c of L){const[u0,v0]=UV[c.cell],e=.004,co=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const i of[0,1,2,0,2,3]){const[a,b]=co[i];P.push(c.p[0]+c.r[0]*a+c.u[0]*b,c.p[1]+c.r[1]*a+c.u[1]*b,c.p[2]+c.r[2]*a+c.u[2]*b);N.push(...c.n);const s=c.s*(c.sh?(b>0?1:.72):1);Q.push(c.c[0]*s,c.c[1]*s,c.c[2]*s);W.push(u0+e+(a+1)/2*(.5-2*e),v0+e+(b+1)/2*(.5-2*e));}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(Q,3));g.setAttribute('uv',new T.Float32BufferAttribute(W,2));return g;}
const nrm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l);},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// tür: 0 çam, 1 meşe/meyve, 2 kavak. Dönen: {trunk, leaf} (boy ~ 90 / 70 / 105)
const TREE=[0,1,2].map(k=>{const P=Parts(),L=[],bk=K.KUTUK;
 if(k===0){P.add(limb([0,-2,0],[1,84,0],4.1,.5,7),'#6a4a34',bk);for(let i=0;i<4;i++)P.add(limb([0,2,0],[Math.cos(i*1.6)*8,-1.5,Math.sin(i*1.6)*8],2,.7,4),'#6a4a34',bk);
  const T_=LOW?7:11;for(let t=0;t<T_;t++){const f=t/(T_-1),y=17+f*69,r=26*(1-f)*(1-f*.1)+4.5,n=Math.max(4,Math.round(9-f*5));for(let i=0;i<n;i++){const a=i/n*6.283+t*1.3+h2(i,t,2)*.5,rr=r*(.85+.3*h2(i,t,3)),dr=.42-.62*f,d=[Math.cos(a),-dr,Math.sin(a)],s=nrm(crs(d,[0,1,0])),up=nrm(crs(s,d));L.push({cell:1,p:[d[0]*rr*.5,y+d[1]*rr*.5,d[2]*rr*.5],r:d.map(x=>x*rr*.53),u:s.map((x,j)=>x*rr*.46+up[j]*0),n:nrm([d[0]*.55,.8,d[2]*.55]),c:hex(['#3f6a3a','#4a7440','#365e36'][i%3]),s:.62+.42*f+.16*h2(i,t,7)});if(!LOW)L.push({cell:1,p:[d[0]*rr*.52,y+d[1]*rr*.5-1.5,d[2]*rr*.52],r:d.map(x=>x*rr*.5),u:nrm([up[0]+s[0]*.35,up[1],up[2]+s[2]*.35]).map(x=>x*rr*.36),n:nrm([d[0]*.8,.55,d[2]*.8]),c:hex(['#3a6335','#446c3b'][i%2]),s:.5+.4*f+.16*h2(i,t,9)});}}
  L.push({cell:1,p:[1,86,0],r:[0,9,0],u:[4,0,0],n:[0,1,0],c:hex('#4a7440'),s:1},{cell:1,p:[1,86,0],r:[0,9,0],u:[0,0,4],n:[0,1,0],c:hex('#4a7440'),s:1});}
 else{const pop=k===2;P.add(limb([0,-2,0],[pop?.5:1.5,pop?60:27,pop?0:1],pop?3.4:4.6,pop?1.4:3.2,10),pop?'#a39a86':'#5f4633',bk);for(let i=0;i<5;i++)P.add(limb([0,2.4,0],[Math.cos(i*1.26)*9,-1.6,Math.sin(i*1.26)*9],2.3,.7,4),pop?'#a39a86':'#5f4633',bk);
  if(!pop)for(let i=0;i<6;i++){const a=i*1.05,y=20+i*1.4;P.add(limb([1.2,y,.8],[Math.cos(a)*15,y+15+i%3*5,Math.sin(a)*15],2,.6,5),'#5f4633',bk);}
  const N=LOW?26:pop?62:84;for(let i=0;i<N;i++){const f=(i+.5)/N,th=i*2.39996,cy=1-2*f,sr=Math.sqrt(1-cy*cy),lump=.78+.34*h2(i%9,k,5),sz=pop?9.5:12.5,dir=[Math.cos(th)*sr,cy,Math.sin(th)*sr],q=.6+.42*Math.pow(h2(i,k,8),.6);const p=pop?[dir[0]*10*q,62+dir[1]*44*q,dir[2]*10*q]:[1.5+dir[0]*26*q*lump,47+dir[1]*18*q*lump+4,dir[2]*26*q*lump];
   const w=nrm([dir[0]+(h2(i,1,k)-.5)*1.1,dir[1]*.7+(h2(i,2,k)-.5)*1.1,dir[2]+(h2(i,3,k)-.5)*1.1]),r=nrm(crs([.01,1,.02],w)),u=crs(w,r),z=sz*(.8+.45*h2(i,4,k));L.push({cell:0,p,r:r.map(x=>x*z),u:u.map(x=>x*z),n:nrm([dir[0]*.8,dir[1]*.9+.35,dir[2]*.8]),c:hex(pop?['#6f8f46','#7d9a4e','#5f813f'][i%3]:['#4f7a36','#5d8a3f','#456f33'][i%3]),s:.5+.34*(dir[1]*.5+.5)+.3*q*q*(.6+.4*h2(i,6,k))});}}
 return{trunk:P.geo(),leaf:cards(L)};});
for(const t of TREE){t.trunk.userData={shared:1};t.leaf.userData={shared:1};}
const bush=(n,s)=>{const L=[];for(let i=0;i<n;i++){const f=(i+.5)/n,th=i*2.4,cy=1-1.7*f,sr=Math.sqrt(Math.max(0,1-cy*cy)),d=[Math.cos(th)*sr,cy,Math.sin(th)*sr],w=nrm([d[0]+h2(i,1,s)-.5,d[1]+h2(i,2,s)-.5,d[2]+h2(i,3,s)-.5]),r=nrm(crs([.01,1,.02],w)),u=crs(w,r),z=.5+.2*h2(i,4,s);L.push({cell:0,p:d.map(x=>x*.62),r:r.map(x=>x*z),u:u.map(x=>x*z),n:nrm([d[0]*.8,d[1]*.8+.4,d[2]*.8]),c:[1,1,1],s:.7+.4*(d[1]*.5+.5)});}return cards(L);};
const BUSH=[bush(9,1),bush(26,2)];
// aynı köşeleri birleştirir: görüntü aynı kalır, ekran kartının işlediği köşe sayısı 3-5 kat azalır
function dizinle(g){if(g.index)return g;const A=Object.entries(g.attributes),n=g.attributes.position.count,H=new Map(),ix=new Uint16Array(n),src=[];if(n>65000)return g;for(let i=0;i<n;i++){let k='';for(const[,a]of A)for(let c=0;c<a.itemSize;c++)k+=Math.round(a.array[i*a.itemSize+c]*1000)+',';let q=H.get(k);if(q===undefined){q=src.length;H.set(k,q);src.push(i);}ix[i]=q;}
 const o=new T.BufferGeometry();for(const[ad,a]of A){const z=a.itemSize,d=new a.array.constructor(src.length*z);src.forEach((s,j)=>{for(let c=0;c<z;c++)d[j*z+c]=a.array[s*z+c];});o.setAttribute(ad,new T.BufferAttribute(d,z,a.normalized));}o.setIndex(new T.BufferAttribute(ix,1));Object.assign(o.userData,g.userData);return o;}
// en uzaktaki ağaç kümeleri: aynı biçim ve renk, 18-26 üçgen
function sadeTree(k){const P=Parts();if(k)P.add(/* çamın dalları yere iner, gövdesi görünmez */new T.CylinderGeometry(k?2.4:1.8,k?4.4:3.8,k?34:20,4,1,true).translate(0,k?15:9,0),k?'#5f4633':'#5f4430',K.KUTUK);if(k===0){for(const[y,r,h,c]of[[1,25,50,'#35582f'],[40,16,50,'#437039']])P.add(new T.ConeGeometry(r,h,6,1,true).translate(0,y+h/2,0),c,K.UZAKC);}
 else for(const[x,y,z,r,h]of[[-6,43,2,24,19],[8,56,-3,20,17]]){const g=new T.IcosahedronGeometry(1,0),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,x+p.getX(i)*r,y+p.getY(i)*h,z+p.getZ(i)*r);const q=dizinle(new T.BufferGeometry().setAttribute('position',p));q.computeVertexNormals();P.add(q.toNonIndexed(),(x,y,z)=>lerp3(hex('#34552a'),hex('#64904a'),sm(30,68,y)),K.UZAK);}return dizinle(P.geo());}
// yapraksız uzak ağaç (kış, ilkbahar başı): gövde ve dallar; yaprak topu çizilmez
function dalTree(){const P=Parts(),c='#5f4633',d=(a,b,r)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),L=A.distanceTo(B),g=new T.CylinderGeometry(r*.35,r,L,3,1,true).translate(0,L/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize())).translate(...a);P.add(g,c,K.KUTUK);};d([0,-2,0],[0,46,0],4.4);for(let i=0;i<8;i++){const a=i*2.4,y=20+i*3.6,l=24-i*1.5,x=Math.cos(a),z=Math.sin(a);d([0,y,0],[x*l,y+l*.85,z*l],1.9);d([x*l*.5,y+l*.42,z*l*.5],[x*l*.75-z*7,y+l*.95+3,z*l*.75+x*7],1.1);}return dizinle(P.geo());}
function farTree(k){const P=Parts();if(k===0){P.add(new T.CylinderGeometry(1.5,3.6,24,5,1,true).translate(0,11,0),'#5f4430',K.KUTUK);for(const[y,r,h,c]of[[14,25,32,'#35582f'],[33,20,30,'#3d6636'],[53,13.5,38,'#47733f']]){const g=new T.ConeGeometry(r,h,9,1,true).translate(0,y+h/2,0),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<y+1){const f=i%2?.78:1.08;p.setXYZ(i,p.getX(i)*f,p.getY(i)-(i%2?-2:3),p.getZ(i)*f);}g.computeVertexNormals();P.add(g,c,K.UZAKC);}}
 else{P.add(new T.CylinderGeometry(2.4,4.2,30,5,1,true).translate(0,14,0),'#5f4633',K.KUTUK);const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=.82+.42*n3(x*1.7,y*1.7,z*1.7,k);p.setXYZ(i,1.5+x*28*f,49+y*21*f,z*28*f);}g.computeVertexNormals();P.add(g,(x,y,z)=>lerp3(hex('#34552a'),hex('#64904a'),sm(30,68,y)),K.UZAK);}
 return dizinle(P.geo());}
function tuft(fl){const L=[];for(let i=0;i<3;i++){const a=i*1.047;L.push({cell:fl?3:2,p:[0,5.4,0],r:[Math.cos(a)*6,0,Math.sin(a)*6],u:[0,5.6,0],n:[0,1,0],c:[.135,.185,.062],s:1.05,sh:1});}return cards(L);}
// dağ: sırtlı, aşınmış yamaç; tepede kar
function mountain(r,h,s,hill){const g=new T.CylinderGeometry(.02,1,1,LOW?20:44,LOW?8:20,true),p=g.attributes.position,P=Parts();for(let i=0;i<p.count;i++){const y=p.getY(i)+.5,a=Math.atan2(p.getZ(i),p.getX(i)),q=1-y,x=Math.cos(a),z=Math.sin(a);const rg=1-Math.abs(2*n3(x*2.2+s,z*2.2,y*1.6,s)-1),nn=n3(x*6+s,z*6,y*5,s+3),R=Math.pow(q,hill?.75:1.18)*r*(.74+.36*rg+.2*nn*(q>.02?1:0)),Y=h*(hill?Math.sin(y*1.5708):y)*(.9+.22*nn*q)-(q>.97?14:0);p.setXYZ(i,x*R,Y,z*R);}g.computeVertexNormals();
 const lo=hex(hill?'#5d7340':'#6f7448'),md=hex(hill?'#6d7d48':'#8b8069'),hi=hex(hill?'#7f8a58':'#a09a8c'),sn=hex('#f2f6fa');const ng=g.toNonIndexed(),na=ng.attributes.normal.array,pa=ng.attributes.position.array;let k=0;const j={};for(let i=0;i<pa.length;i+=3)j[pa[i].toFixed(1)+pa[i+1].toFixed(1)+pa[i+2].toFixed(1)]=na[i+1];
 P.add(ng,(x,y,z)=>{const t=y/h,ny=j[x.toFixed(1)+y.toFixed(1)+z.toFixed(1)]||.5;let c=lerp3(lo,md,sm(.08,.35,t));c=lerp3(c,hi,sm(.4,.7,t));if(!hill)c=lerp3(c,sn,sm(.6,.74,t+(ny-.45)*.35));return c;},hill?K.TOPRAK:K.KAYA);return P.geo();}
// kayalar ve çalı
function rockMesh(r,c,seed){const m=new T.Mesh(rocks[(seed||0)%5],null);m.userData.k=K.KAYA;return m;}
// sade kaya yalnız düşük kalite basamaklarında kullanılır
const kayaS=i=>{const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position,s=i%5;for(let j=0;j<p.count;j++){let x=p.getX(j),y=p.getY(j),z=p.getZ(j);const k=.62+.62*n3(x*1.3,y*1.3,z*1.3,s*5);p.setXYZ(j,x*k,y*k,z*k);}g.computeVertexNormals();const P=Parts();P.add(g,['#8d8a80','#7f7d76','#978f80'][i%3],K.KAYA);return dizinle(P.geo());};
const rockGeo=i=>{const P=Parts();P.add(rocks[i%5],['#8d8a80','#7f7d76','#978f80'][i%3],K.KAYA);return dizinle(P.geo());};
const LA=new Map(),leafAut=c=>{let m=LA.get(c);if(!m){m=LEAF.clone();c==='guz'?m.color.setRGB(2.9,1.15,.5):m.color.set(c);m.onBeforeCompile=LEAF.onBeforeCompile;LA.set(c,m);}return m;},FM=new Map(),farMat=c=>{let m=FM.get(c);if(!m){m=patch(VC.clone());c==='guz'?m.color.setRGB(2.5,.95,.5):m.color.set(c);FM.set(c,m);}return m;};
// ---------- zemin: çayır, toprak, akan su ----------
function groundPatch(m,water){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='varying vec3 vWp;varying vec2 vGr;varying float vYh;varying vec4 vYn;uniform mat4 uYm;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;{vec3 e_=engebe(vWp.xz);vGr=e_.yz;vYh=vWp.y+e_.x;vYn=uYm*vec4(vWp.x,vYh,vWp.z,1.);}');
 s.fragmentShader='precision highp sampler2DArray;varying vec3 vWp;varying vec2 vGr;uniform sampler2DArray uA;uniform float uT,uSnow,uWet,uCrk,uIce,uMud,uNight;uniform vec3 uReg;uniform vec4 uAt[5];uniform sampler2D uBi;uniform vec4 uBo;uniform float uBv,uYt,uInce;uniform sampler2D uYan;uniform vec2 uYv;uniform vec3 uGok,uGunR;varying float vYh;varying vec4 vYn;vec3 gN;float gR,gO=1.,gS=0.;vec2 gQ;\n'+GNAT+CAKIL+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 {vec3 c=diffuseColor.rgb;vec2 w=vWp.xz;float wa=smoothstep(1.2,2.3,c.b/max(c.r,.004))*smoothstep(.82,1.03,c.b/max(c.g,.004));wa=smoothstep(uCrk*.45,1.-.2*uWet,wa);
 float gr=smoothstep(1.02,1.42,c.g/max(c.r,.004));vec4 a=texture(uA,vec3(w/64.,11.)),b=texture(uA,vec3(w/19.+.3,11.)),d=texture(uA,vec3(w/520.,0.)),e=texture(uA,vec3(w.yx/170.,0.)),R1=texture(uA,vec3(w/1100.,0.));vec4 ck=vec4(.5);float cp=0.;
 float dt=(a.b*.6+b.b*.4);c=mix(c,c*uReg,1.-wa);vec3 lc=c*vec3(.92,.86,.8)*(.2+1.15*dt)*(.6+.6*d.b)*(.72+.42*e.b);
 float L=dot(lc,vec3(.34));lc=mix(lc,lc*vec3(.82,1.12,.7),gr*uBlo*.55);lc=mix(lc,L*vec3(1.75,1.4,.68),gr*uDry*(.45+.55*smoothstep(.55,.64,d.b)));lc=mix(lc,L*vec3(1.35,1.12,.72),gr*uAut*(1.-uSnow)*.6);
 lc=mix(lc,vec3(.13,.09,.052)*(.6+dt),gr*smoothstep(.62,.74,e.b*.6+d.b*.45+uCrk*.1)*.55);
 if(uAut+uBlo>.02){float yp=smoothstep(.7,.8,texture(uA,vec3(w/23.,2.)).b)*smoothstep(.56,.62,e.b);float h=fract(sin(dot(floor(w/7.),vec2(12.9,78.2)))*437.5);lc=mix(lc,mix(vec3(.42,.2,.03),vec3(.36,.08,.03),h),gr*yp*uAut*clamp(1.4-uLeaf,0.,1.)*(1.-uSnow));lc=mix(lc,mix(vec3(.75,.72,.6),mix(vec3(.75,.55,.08),vec3(.55,.2,.42),step(.8,h)),step(.45,h)),gr*uBlo*step(.93,h)*step(length(fract(w/7.)-.5),.24)*.75);}
 if(uCrk>.01){ck=texture(uA,vec3((w+(e.rg-.5)*60.)/96.,13.));cp=smoothstep(.57,.63,d.b*.6+e.b*.4);lc=mix(lc,vec3(.33,.245,.15)*(.55+.9*dt)*mix(1.,.35+1.25*ck.b,cp),uCrk*(.3+.55*cp)*(1.-wa)*mix(.12,1.,gr));}
 vec4 bi=uBv>.5?texture(uBi,(w-uBo.xy)/uBo.zw):vec4(.5,.5,0.,0.);float pxl=length(fwidth(w));
 if(bi.b>.02&&wa<.9){float iz=smoothstep(.3,.72,bi.b+(e.b-.6)*.85+(b.b-.4)*.4);vec3 ts=mix(vec3(.2,.142,.082),vec3(.27,.245,.205),uYt)*(.42+1.15*dt)*(.75+.4*d.b);if(iz>.01&&pxl<2.2){vec3 k=cakil(w/mix(9.,5.5,uYt));ts*=mix(1.,mix(.72,1.22,k.y)*(.62+.5*smoothstep(.0,.5,k.x)),(1.-smoothstep(.7,2.2,pxl))*mix(step(.62,k.z)*.8,.75,uYt));}lc=mix(lc,ts,iz*.88*(1.-uSnow*.45));}
 if(uBurn.w>.01){float bd=distance(w,uBurn.xy)/uBurn.z+(e.b-.6)*2.2+(b.b-.4)*.3;float br=uBurn.w*smoothstep(1.05,.75,bd);lc=mix(lc,vec3(.018,.015,.013)*(.5+1.6*dt),br*.93);}
 lc=mix(lc,L*vec3(1.25,1.02,.74),smoothstep(.11,.24,length(vGr)+(e.b-.6)*.12)*.55);
 lc*=1.-.36*uWet;lc=mix(lc,vec3(.56,.61,.68)*(.72+.5*dt)*(.86+.24*d.b),min(1.,uSnow*1.05)*smoothstep(.0,.34,uSnow*1.02-.34+(d.b-.6)*2.4+(e.b-.6)*1.8-(b.b-.4)*.5));
 vec2 wx=dFdx(w),wy=dFdy(w);vec4 n1=vec4(.5),n2=vec4(.5);vec3 wc=lc;float dlg=1.;if(wa>.004){vec2 fl=vec2(uT*.05,uT*.035),fd=(bi.rg-.5)*2.;float dere=smoothstep(.15,.5,length(fd)),dnz=smoothstep(.6,.95,bi.a);
 /* akan su: iki evreli kayma, doku nehrin yönünde ilerler ve hiç uzamaz */if(dere>.01){float p1=fract(uT*.3),p2=fract(uT*.3+.5),k=abs(p1*2.-1.);n1=mix(textureGrad(uA,vec3((w-fd*p1*78.)/118.,0.),wx/118.,wy/118.),textureGrad(uA,vec3((w-fd*p2*78.)/118.+.37,0.),wx/118.,wy/118.),k);n2=mix(textureGrad(uA,vec3((w-fd*p1*96.)/47.,0.),wx/47.,wy/47.),textureGrad(uA,vec3((w-fd*p2*96.)/47.+.61,0.),wx/47.,wy/47.),k);}
 if(dere<.99){vec4 s1=textureGrad(uA,vec3(w/210.+fl,0.),wx/210.,wy/210.),s2=textureGrad(uA,vec3(w/83.-fl.yx*1.7,0.),wx/83.,wy/83.);n1=mix(s1,n1,dere);n2=mix(s2,n2,dere);}
 dlg=mix(mix(.55,1.15,dnz),.95,dere);vec2 rp=((n1.rg-.5)*1.5+(n2.rg-.5)*1.1)*dlg;
 /* derinlik: zemin boyası kıyıda açık, ortada koyudur */float dp=1.-smoothstep(.105,mix(.3,.42,dnz),c.g),dd=smoothstep(.115,.05,c.g);
 /* dip: kum yamaları arasında çakıl; kırılma ile oynar */vec2 bw=w+rp*(2.+6.*dp);vec3 kum=vec3(.3,.245,.155)*(.55+.75*dt),dip=vec3(.2,.178,.135)*(.6+.8*b.b);float yk=(1.-smoothstep(.9,3.,pxl))*(1.-smoothstep(.55,.95,dp));
 if(yk>.01){vec3 k=cakil(bw/(6.2+3.*b.r)),k2=cakil(bw/3.1+7.);vec3 r1=mix(mix(vec3(.1,.098,.085),vec3(.25,.228,.185),k.y),vec3(.19,.15,.095),step(.72,k.z)),r2=mix(vec3(.11,.1,.078),vec3(.225,.2,.15),k2.y);float ir=step(.52,k.z)*smoothstep(.04,.22,k.x);vec3 rr=mix(r2*(.5+.7*k2.x),r1*(.45+.8*k.x),ir);dip=mix(dip,rr,yk);}
 dip=mix(dip,kum,clamp(smoothstep(.6,.72,e.b*.7+a.b*.3)*.8+dnz*.75,0.,1.));
 /* dibe düşen ışık ağı */float cs=pow(clamp(1.-abs(n1.b-n2.b)*5.5,0.,1.),5.)*(1.-smoothstep(1.5,4.,pxl));if(yk>.01&&uInce>.5){/* yakında: dalga tepelerinin mercek gibi topladığı, renkleri hafif ayrılan ışık ağı */vec2 kq=bw/34.+rp*.35;float kt=uT*.55;vec3 ka=vec3(0.);for(int i=0;i<2;i++){vec2 z=kq*(i==0?1.:1.7)+float(i)*3.1;for(int j=0;j<3;j++)z+=.55*vec2(sin(z.y*1.9+kt+float(j)*1.7),cos(z.x*1.7-kt*.8+float(j)*2.3));ka+=pow(vec3(1.)-abs(sin(vec3(z.x+z.y)+vec3(-.05,0.,.05))),vec3(7.));}cs=mix(cs,0.,yk*.7);dip*=vec3(1.)+ka*uGunR*2.4*yk*(1.-dp)*(1.-uNight)*(1.-uIce);}
 dip*=.78+cs*.95*(1.-dp)*(1.-uNight);
 vec3 Tr=exp(-vec3(3.7,1.45,1.35)*(dp*mix(mix(1.35,.8,dere),1.7,dnz)+dd*1.4+.04)),sc=mix(mix(vec3(.05,.08,.058),vec3(.018,.044,.038),dp),mix(vec3(.045,.17,.165),vec3(.01,.05,.078),clamp(dp*.75+dd*.5,0.,1.)),dnz);
 wc=dip*Tr+sc*(1.-Tr);wc=mix(lc*vec3(.55,.52,.5),wc,smoothstep(.12,.7,wa));wc=mix(wc,vec3(.16,.105,.05),uMud*.75);
 /* deniz: kıyıya gelen dalga; dere ve göl: kıyıda ince, kopuk köpük */float kp=smoothstep(.55,1.,sin(c.g*34.-uT*1.1+n1.b*16.+n2.b*7.))*smoothstep(.24,.46,c.g)*smoothstep(.62,.68,n2.b*.55+n1.b*.5+.02)*max(dnz,1.-step(.5,uBv));
 float ky=smoothstep(.3,.6,wa)*smoothstep(.97,.72,wa)*smoothstep(.63,.72,n2.b*.6+n1.b*.4)*mix(.32,.5,dere);wc=mix(wc,vec3(.7,.75,.74),clamp(kp*.8+ky,0.,.85)*(1.-uIce));
 if(uIce>.01){vec4 bz=textureGrad(uA,vec3(w/330.,13.),wx/330.,wy/330.);wc=mix(wc,mix(vec3(.13,.21,.26),vec3(.3,.39,.45),smoothstep(.25,.55,bz.b)*.6+uSnow*.5*smoothstep(.56,.64,d.b)),uIce);}}
 diffuseColor.rgb=mix(lc,wc,wa)*mix(.5,1.,bulut(uA,w,uT));vec2 q=mix(((a.rg-.5)*1.5+(b.rg-.5)*1.2+(ck.rg-.5)*2.*uCrk*cp)*(1.-.6*uSnow)+(R1.rg-.5)*5.,((n1.rg-.5)*1.5+(n2.rg-.5)*1.1)*dlg*(1.-uIce*.9)*(1.+uMud*.6),wa);gN=(viewMatrix*vec4(q.x-vGr.x*(1.-wa)*1.35,0.,q.y-vGr.y*(1.-wa)*1.35,0.)).xyz;gO=mix(1.,mix(.62+.55*dt,1.,wa),uInce);gS=wa*(1.-uIce)*(1.-uMud);gQ=q;gR=mix(mix(mix(.96,clamp(.74+.3*(a.a*.6+b.a*.4)-.12*smoothstep(.55,.8,dt),.6,1.),uInce),.42,uWet*.8),mix(.13,.34,uIce)+uMud*.15,wa);
 float at=0.;for(int i=0;i<5;i++)if(uAt[i].z>.01){float m=distance(w,uAt[i].xy)/uAt[i].w;if(m<1.)at+=uAt[i].z*(1.-m)*(1.-m);}totalEmissiveRadiance+=diffuseColor.rgb*vec3(3.4,1.75,.7)*at;}`)
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+gN);').replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <aomap_fragment>',`#include <aomap_fragment>
 reflectedLight.indirectDiffuse*=gO;
 if(gS>.01){/* Fresnel: suya eğik bakınca gökyüzü ve (açıksa) kıyının düzlem yansıması */vec3 vd=normalize(vViewPosition);float fr=.02+.98*pow(1.-clamp(dot(vd,normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.35))),0.,1.),5.);vec3 yn=uGok*1.5;float yg=fr*.55;
  if(uYv.y>.01){float yk=uYv.y*smoothstep(9.,2.,abs(vYh-uYv.x));vec2 yu=vYn.xy/vYn.w+gQ*.018;vec3 y=texture(uYan,clamp(yu,.002,.998)).rgb;yn=mix(yn,y,yk);yg=mix(yg,clamp(fr*1.5+.035,0.,.9),yk);}
  yg*=gS*uInce;reflectedLight.directDiffuse*=1.-yg;reflectedLight.indirectDiffuse*=1.-yg;reflectedLight.indirectSpecular*=1.-.8*uYv.y*gS;reflectedLight.directDiffuse+=yn*yg;}`);};m.customProgramCacheKey=()=>'muhtar-zemin';return m;}
// derede taşın ardındaki köpük ve girdap: x akış yönü, taş ortada
function kopukMat(){const m=new T.MeshLambertMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='varying vec2 vQ;varying float vR;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=vec2(position.x,position.z);vR=fract(sin(instanceMatrix[3].x*.137+instanceMatrix[3].z*.311)*437.5);');
 s.fragmentShader='precision highp sampler2DArray;varying vec2 vQ;varying float vR;uniform sampler2DArray uA;uniform float uT,uIce;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 {vec2 q=vQ;q.x+=.45;/* taş merkezi */float r=length(q),n=texture(uA,vec3(q*.42+vec2(-uT*.34+vR*7.,vR*3.),0.)).b,n2=texture(uA,vec3(q*.9+vec2(-uT*.6,vR*5.),0.)).b;
 float hal=smoothstep(.1,0.,abs(r-.25-.02*sin(uT*2.+vR*9.)))*smoothstep(.5,-.2,q.x);/* öne vuran su */
 float iz=max(0.,q.x),en=.17+iz*.2,kol=smoothstep(.1+iz*.03,0.,abs(abs(q.y)-en))*smoothstep(1.45,.1,iz)*step(0.,q.x);
 float gir=smoothstep(en,.0,abs(q.y))*smoothstep(.9,.25,iz)*step(.15,iz);/* taşın ardındaki çalkantı */
 float al=hal*.8+kol*.75*smoothstep(.42,.66,n)+gir*.7*smoothstep(.52,.7,n2);diffuseColor=vec4(.82,.87,.87,clamp(al,0.,.85)*smoothstep(.3,.62,n*.6+n2*.5)*(1.-uIce));}`);};m.customProgramCacheKey=()=>'muhtar-kopuk';return m;}
function floodMat(){const m=Std({color:'#6b4d2c',transparent:true,depthWrite:false});m.userData.a={value:0};m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uF:m.userData.a});s.vertexShader='varying vec3 vWp;varying vec2 vQ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;vQ=position.xy;');
 s.fragmentShader='precision highp sampler2DArray;varying vec3 vWp;varying vec2 vQ;uniform sampler2DArray uA;uniform float uT,uF;vec3 gN;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {vec2 w=vWp.xz,f=vec2(uT*.16,uT*.05);vec4 a=texture(uA,vec3(w/320.-f*.6,0.)),b=texture(uA,vec3(w/125.-f,0.)),d=texture(uA,vec3(w/640.,0.));float r=length(vQ)*2.+(d.b-.6)*3.2+(a.b-.6)*.5;float k=smoothstep(uF,uF-.09,r);if(k<.02)discard;float kp=smoothstep(.62,.68,a.b*.5+b.b*.52);
 diffuseColor.rgb=mix(diffuseColor.rgb*(.55+.8*b.b),vec3(.42,.35,.25),kp*.6+smoothstep(.9,.3,k)*.3);diffuseColor.a=k*.9;vec2 q=(a.rg-.5)*2.6+(b.rg-.5)*2.;gN=(viewMatrix*vec4(q.x,0.,q.y,0.)).xyz;}`)
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+gN);').replace('#include <roughnessmap_fragment>','float roughnessFactor=.36;');};return m;}
// ---------- havada gerçekten düşen yağmur, kar, dolu, yaprak ve toz ----------
function precip(N){const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);const r=new Float32Array(N*4);for(let i=0;i<N*4;i++)r[i]=Math.random();g.setAttribute('rnd',new T.InstancedBufferAttribute(r,4));g.instanceCount=N;
 const u={uO:{value:new T.Vector3()},uB:{value:new T.Vector3(1,1,1)},uV:{value:new T.Vector3()},uS:{value:new T.Vector3()},uC:{value:new T.Color()},uTm:{value:0},uAl:{value:0},uKd:{value:0},uSw:{value:0}};
 const m=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:`attribute vec4 rnd;uniform vec3 uO,uB,uV,uS;uniform float uTm,uKd,uSw;varying vec2 q;varying float h;
 void main(){vec3 p=(fract(rnd.xyz+(uV*uTm*(.78+.44*rnd.w)-uO)/uB)-.5)*uB+uO;p.xz+=vec2(sin(uTm*(.8+rnd.w)+rnd.x*30.),cos(uTm*(.7+rnd.w)+rnd.z*30.))*uSw;vec4 v=viewMatrix*vec4(p,1.);q=position.xy;h=rnd.w;
 if(uKd<.5){vec2 d=(viewMatrix*vec4(uV,0.)).xy;d=normalize(d+vec2(.0001));float nz=smoothstep(.1,.75,-v.z/uS.z);v.xy+=d*position.y*uS.y*(.7+.6*rnd.w)*nz+vec2(-d.y,d.x)*position.x*uS.x*nz;}else{float s=uS.x*(.6+.8*rnd.w)*smoothstep(.12,.8,-v.z/uS.z),a=uKd>1.5?uTm*(1.+2.*rnd.x)+rnd.y*6.:0.;vec2 c=position.xy;if(uKd>1.5&&uKd<2.5)c.y*=.45+.4*sin(uTm*3.+rnd.z*9.);v.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*c*s;}gl_Position=projectionMatrix*v;}`,
 fragmentShader:`uniform vec3 uC;uniform float uAl,uKd;varying vec2 q;varying float h;void main(){float a;vec3 c=uC;if(uKd<.5)a=(1.-abs(q.x))*(1.-q.y*q.y);else if(uKd<1.5)a=smoothstep(1.,.35,length(q));else if(uKd<2.5){a=step(abs(q.y),(1.-q.x*q.x)*.8);c=mix(vec3(.62,.36,.06),vec3(.5,.13,.04),h);}else a=pow(max(0.,1.-length(q)),1.6);a*=uAl;if(a<.01)discard;gl_FragColor=vec4(c,a);
 #include <colorspace_fragment>
 }`});
 const o=new T.Mesh(g,m);o.frustumCulled=false;o.renderOrder=6;o.userData.u=u;return o;}
return{kopukMat,floodMat,precip,BUSH,kayaS,rockGeo,leafAut,farMat,K,U,VC,VCI,VCS,VCSD,LEAF,Std,Parts,loft,limb,ball,cut,bevel,rocks,rockMesh,human,animal,bacMat,TREE,sadeTree,dalTree,farTree,tuft,mountain,cards,groundPatch,hex,lerp3,h2,sm,n3};
};
