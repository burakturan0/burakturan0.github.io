// ORIGEN — modül: ses ve atmosfer. Bütün sesler ve ezgiler kodla üretilir (dosya yok, alıntı yok).
// Kanallar: 0 uyarılar (sfx) · 1 doğa ve köy · 2 müzik. Düzeyler yalnız bu cihazda: muhtarSesD=[0-4,0-4,0-4]. Oyun kaydına bir şey yazılmaz.
const SESD=[4,3,2];try{const v=JSON.parse(localStorage.getItem('muhtarSesD'));if(Array.isArray(v))v.slice(0,3).forEach((n,i)=>{if(n>=0&&n<=4)SESD[i]=n|0;});}catch(e){}
const SES={ana:null,k:[],kat:{},son:{},su:0,suT:0,mz:null,mzB:0,sus:0,n:0},sesDz=i=>Math.pow(SESD[i]/4,1.6)*[1,1.5,1.8][i];
function sesKur(){if(SES.ana||!AC)return;const c=SES.sinir=AC.createDynamicsCompressor();c.threshold.value=-10;c.ratio.value=12;c.connect(AC.destination);SES.ana=AC.createGain();SES.ana.connect(c);SES.k=[0,1,2].map(i=>{const g=AC.createGain();g.gain.value=sesDz(i);g.connect(SES.ana);return g;});
 /* havanın süzgeci: sis ve kar sesi boğar, uzaktan bakınca tizler kaybolur */SES.hv=AC.createBiquadFilter();SES.hv.type='lowpass';SES.hv.frequency.value=16000;SES.k[1].disconnect();SES.k[1].connect(SES.hv).connect(SES.ana);
 // tek gürültü kaynağı: rüzgâr, yağmur, su ve kalabalık bundan süzülür
 const n=AC.sampleRate*3,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let p=0,q=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;p=.985*p+.12*w;q=.8*q+.2*w;d[i]=(p+q+w*.25)*.5;}for(let i=0;i<2000;i++){const f=i/2000;d[i]=d[i]*f+d[n-2000+i]*(1-f);}SES.gur=b;SES.src=AC.createBufferSource();SES.src.buffer=b;SES.src.loop=true;SES.src.loopEnd=(n-2000)/AC.sampleRate;SES.src.start();
 const kat=(ad,...F)=>{let u=SES.src;for(const[t,f,Q]of F){const z=AC.createBiquadFilter();z.type=t;z.frequency.value=f;z.Q.value=Q||.7;u.connect(z);u=z;}const g=AC.createGain();g.gain.value=0;u.connect(g);g.connect(SES.k[1]);SES.kat[ad]=g;return u;};
 const rz=kat('ruzgar',['lowpass',420]);kat('yagmur',['highpass',900],['lowpass',7000]);kat('su',['bandpass',620,.6]);kat('halk',['bandpass',480,1.4]);kat('makine',['lowpass',130,3]);kat('yaprak',['highpass',1700],['lowpass',5200]);kat('dalga',['lowpass',520,.5]);kat('elektrik',['bandpass',240,9]);kat('cenk',['bandpass',640,.9]);
 const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=.11;lg.gain.value=190;l.connect(lg).connect(rz.frequency);l.start();}
const sesCikis=()=>{sesKur();return SES.k[0];};
// ---------- çalgılar: [kanal, frekans, başlangıç, süre, güç, yön] ----------
function nota(k,f,at,s,v,o){o=o||{};const g=AC.createGain(),L=[];let u=g;if(o.pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=Math.max(-.8,Math.min(.8,o.pan));g.connect(p);u=p;}u.connect(SES.k[k]);
 const a=o.a??.008,G=g.gain;G.setValueAtTime(.0001,at);G.exponentialRampToValueAtTime(Math.max(.0002,v),at+a);if(o.uz){G.setValueAtTime(Math.max(.0002,v),at+Math.max(a,s*.65));}G.exponentialRampToValueAtTime(.0001,at+s);
 let h=g;if(o.lp){h=AC.createBiquadFilter();h.type='lowpass';h.frequency.setValueAtTime(o.lp,at);if(o.lp2)h.frequency.exponentialRampToValueAtTime(o.lp2,at+s);h.connect(g);}
 for(const[t,m,w]of o.h||[['sine',1,1]]){const q=AC.createOscillator(),r=AC.createGain();q.type=t;q.frequency.setValueAtTime(f*m,at);if(o.f2)q.frequency.exponentialRampToValueAtTime(o.f2*m,at+(o.fs??s));r.gain.value=w;q.connect(r).connect(h);if(o.vib){const v_=AC.createOscillator(),vg=AC.createGain();v_.frequency.value=5.2;vg.gain.value=f*m*o.vib;v_.connect(vg).connect(q.frequency);v_.start(at);v_.stop(at+s+.05);}q.start(at);q.stop(at+s+.05);L.push(q);}SES.n++;return L;}
function vurus(k,f,at,s,v,o){o=o||{};const b=AC.createBufferSource(),z=AC.createBiquadFilter(),g=AC.createGain();b.buffer=SES.gur;z.type=o.t||'bandpass';z.frequency.setValueAtTime(f,at);if(o.f2)z.frequency.exponentialRampToValueAtTime(o.f2,at+s);z.Q.value=o.Q||1;g.gain.setValueAtTime(v,at);g.gain.exponentialRampToValueAtTime(.0001,at+s);let u=g;if(o.pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=Math.max(-.8,Math.min(.8,o.pan));g.connect(p);u=p;}b.connect(z).connect(g);u.connect(SES.k[k]);b.start(at,Math.random()*2,s+.05);SES.n++;}
const CALG={
 kaval:(f,t,s,v)=>{nota(2,f,t,s*1.05,v*.9,{a:.06,uz:1,vib:.006,h:[['sine',1,1],['triangle',2,.12]]});vurus(2,f*2,t,.09,v*.25,{Q:4});},
 lir:(f,t,s,v)=>nota(2,f,t,Math.max(.7,s*2),v,{lp:2600,lp2:500,h:[['triangle',1,1],['sine',2,.35],['sine',3,.12]]}),
 ud:(f,t,s,v)=>nota(2,f,t,Math.max(.6,s*1.7),v*1.05,{a:.004,lp:1900,lp2:320,h:[['sawtooth',1,.45],['triangle',1.003,.7]]}),
 tus:(f,t,s,v)=>nota(2,f,t,Math.max(.9,s*2.2),v*.95,{a:.004,lp:3000,lp2:700,h:[['triangle',1,.8],['sine',2,.3],['sine',4,.07]]}),
 sis:(f,t,s,v)=>nota(2,f,t,Math.max(1.4,s*3),v*.9,{a:.02,h:[['sine',1,1],['sine',2.01,.25],['sine',5.03,.05]]}),
 ped:(f,t,s,v)=>nota(2,f,t,s*1.15,v*.4,{a:s*.35,uz:1,lp:700,h:[['sawtooth',1,.5],['sawtooth',1.006,.5],['sine',.5,.6]]}),
 davul:(t,v)=>{nota(2,118,t,.3,v*1.4,{f2:52,fs:.12});vurus(2,700,t,.05,v*.4);},def:(t,v)=>vurus(2,2600,t,.09,v*.5,{Q:2})};
// ---------- çağ ezgileri: [son çağ, kök nota, dizi, vuruş/dk, ezgi çalgısı, eşlik, vurmalı düzen] ----------
const MZG=[[3,57,[0,3,5,7,10],66,'kaval',null,'D...d...'],[6,55,[0,1,4,5,7,8,10],76,'lir','lir','D..t..t.'],[9,50,[0,1,4,5,7,8,11],84,'ud','ud','D.tdD.t.'],[12,53,[0,2,3,5,7,8,10],80,'tus','tus',''],[16,57,[0,2,4,7,9],78,'tus','ped','d...t...'],[25,52,[0,2,3,7,9],64,'sis','ped','']];
// açılış ekranı: köy henüz görünmüyorken gece ateşinin sesi ve ilk çağın ezgisi (menü de bu sahnede açılır)
const acilisMi=()=>!S||S.diff===null||!!menuStep&&menuStep!=='n7';
const sesCag=()=>acilisMi()?1:cag()?S.don||1:(kab()?[2,5,8,9,14]:[8,10,11,13,16])[Math.max(0,Math.min(4,level()-1))];
const mzR=s=>()=>(s=(s*16807)%2147483647)/2147483647,mzF=m=>440*Math.pow(2,(m-69)/12);
// her çağın kendi ezgisi: aynı çağ hep aynı temayı duyurur, tekrarda küçük süslemeler değişir
function ezgi(don){const g=MZG.find(q=>don<=q[0])||MZG[5],r=mzR(don*7919+13),D=g[2].length,cumle=son=>{const L=[];let d=Math.floor(r()*3)+(son?2:0),i=0;while(i<16){const u=[2,2,1,1,3,4][Math.floor(r()*6)],w=Math.min(u,16-i);if(r()>.14||i===0)L.push([i,d,w]);i+=w;d+=[-2,-1,-1,1,1,2][Math.floor(r()*6)];d=Math.max(-2,Math.min(D+2,d));}const e=L[L.length-1];e[1]=son?0:[2,D>5?4:3][Math.floor(r()*2)];return L;};
 const a=cumle(0),a2=[...a.slice(0,-1),[a[a.length-1][0],0,a[a.length-1][2]]],b=cumle(0);return{g,P:[a,a2,b,a2],don};}
const mzNota=(g,d)=>{const D=g[2].length;return mzF(g[1]+12*Math.floor(d/D)+g[2][((d%D)+D)%D]);};
function mzTik(now){const sv=!!battle;if(!SESD[2]){SES.mz=null;return;}let M=SES.mz;if(M&&(M.sv!==sv||!sv&&M.E.don!==SES.cg&&M.i%16===0))M=SES.mz=null,SES.sus=now+(sv?0:1.5);
 if(!M){if(now<SES.sus)return;const c=SES.cg=sesCag();M=SES.mz={sv,E:ezgi(c),i:0,t:now+.15,tur:0};}if(M.t<now-.5)M.t=now+.1;const g=M.E.g,ad=60/(sv?132:g[3]*(nightNow()?.88:1))/2;
 while(M.t<now+.7){const i=M.i%64,p=i>>4,j=i%16,v=(nightNow()&&!sv?.055:.075);
  if(sv){if('D..dD.d.D..dD.dd'[j]!=='.')CALG.davul(M.t,('D..dD.d.D..dD.dd'[j]==='D'?.14:.08));if(j%4===2)CALG.def(M.t,.05);if(j%8===0)nota(2,mzF(g[1]-24),M.t,ad*8,.06,{a:.05,uz:1,lp:420,h:[['sawtooth',1,.6],['sine',1,.6]]});if(j%16===0||j===10)CALG[g[4]](mzNota(g,[0,1,3,1][p]),M.t,ad*5,.05);}
  else{for(const[s,d,w]of M.E.P[p])if(s===j){CALG[g[4]](mzNota(g,d+(M.tur&&p===2?g[2].length:0)),M.t,w*ad,v);if(M.tur&&w>2&&Math.random()<.4)CALG[g[4]](mzNota(g,d+1),M.t+ad*(w-1),ad,v*.6);}
   if(g[5]==='ped'){if(j%8===0)for(const d of[0,2])CALG.ped(mzNota(g,[0,3,1,0][p]+d)/2,M.t,ad*8,v);}else if(g[5]&&j%4===0)CALG[g[5]](mzNota(g,[0,2,4,2][(j/4+p)%4])/2,M.t,ad*2,v*.5);const q=g[6][j%8];if(q==='D')CALG.davul(M.t,v*.8);else if(q==='d')CALG.davul(M.t,v*.4);else if(q==='t')CALG.def(M.t,v*.5);}
  M.t+=ad;M.i++;if(M.i%64===0){M.tur++;if(!sv&&M.tur>=2){SES.mz=null;SES.sus=M.t+18+Math.random()*22;return;}}}}
// ---------- doğa ve köy: yalnız ekranda görünen yerlerin sesi duyulur ----------
const SESB={ekmek:'ates',demirhane:'orsc',bakirci:'orsc',tunchane:'orsc',zirhci:'orsc',atolye:'orsc',darphane:'orsc',yontma:'tas',kilcukur:'tas',ocak:'tas',tasocak:'tas',oduncu:'balta',degirmen:'gicir',yeldeg:'gicir',ates:'ates',sefates:'ates'};
const HAYV={tavuk:'gidak',koyun:'mele',keci:'mele',kuzu:'mele',inek:'boge',manda:'boge',okuz:'boge',kangal:'hav',at:'kisne'};
const OLAY={
 kus:(t,v,p)=>{const f=2300+Math.random()*1700,n=2+Math.floor(Math.random()*4);for(let i=0;i<n;i++)nota(1,f*(1+Math.random()*.15),t+i*(.09+Math.random()*.05),.08,v*.5,{f2:f*(Math.random()<.5?1.35:.75),pan:p});},
 cirt:(t,v,p)=>{const f=4100+Math.random()*500;for(let i=0;i<3;i++)nota(1,f,t+i*.045,.035,v*.3,{pan:p});},
 baykus:(t,v,p)=>{nota(1,390,t,.28,v*.6,{a:.05,f2:360,pan:p});nota(1,380,t+.45,.5,v*.6,{a:.06,f2:330,pan:p});},
 horoz:(t,v)=>{for(const[f,g,s,d]of[[520,700,.12,0],[720,760,.12,.16],[760,980,.2,.32],[960,560,.55,.54]])nota(1,f,t+d,s,v*.5,{a:.02,uz:1,f2:g,lp:2600,h:[['sawtooth',1,.6],['sine',1,.4]]});},
 gidak:(t,v,p)=>{for(let i=0;i<3;i++)nota(1,560+Math.random()*80,t+i*.17,.09,v*.35,{f2:430,lp:1800,pan:p,h:[['sawtooth',1,.6]]});},
 mele:(t,v,p)=>nota(1,430+Math.random()*70,t,.65,v*.35,{a:.04,uz:1,vib:.045,f2:370,lp:1500,pan:p,h:[['sawtooth',1,.7]]}),
 boge:(t,v,p)=>nota(1,150,t,1.2,v*.6,{a:.15,uz:1,f2:112,lp:620,pan:p,h:[['sawtooth',1,.8]]}),
 hav:(t,v,p)=>{for(const d of[0,.24])nota(1,420,t+d,.12,v*.5,{f2:190,lp:1300,pan:p,h:[['sawtooth',1,.8]]});},
 kisne:(t,v,p)=>nota(1,900,t,.8,v*.3,{a:.03,uz:1,vib:.07,f2:480,lp:2200,pan:p,h:[['sawtooth',1,.6]]}),
 orsc:(t,v,p)=>{for(const d of[0,.42,.84]){nota(1,1850,t+d,.22,v*.3,{pan:p,h:[['sine',1,1],['sine',2.76,.5]]});vurus(1,3000,t+d,.03,v*.4,{pan:p});}},
 tas:(t,v,p)=>{for(const d of[0,.38,.7])vurus(1,1500+Math.random()*400,t+d,.05,v*.9,{Q:5,pan:p});},
 balta:(t,v,p)=>{for(const d of[0,.75]){vurus(1,520,t+d,.09,v*1.2,{Q:2,pan:p});nota(1,170,t+d,.09,v*.6,{f2:90,pan:p});}},
 gicir:(t,v,p)=>nota(1,210,t,.7,v*.2,{a:.12,uz:1,f2:260,lp:900,pan:p,h:[['sawtooth',1,.6]]}),
 ates:(t,v,p)=>{for(let i=0;i<5;i++)vurus(1,1800+Math.random()*2600,t+Math.random()*.9,.025,v*(.3+Math.random()*.6),{Q:3,pan:p});},
 gok:t=>{vurus(1,190,t,2.6,.5,{t:'lowpass',f2:60});nota(1,52,t,1.6,.16,{a:.05,f2:34});},
 kilic:(t,v,p)=>{const f=2100+Math.random()*1300;nota(1,f,t,.16,v*.3,{pan:p,h:[['sine',1,1],['sine',1.51,.6]]});vurus(1,3600,t,.04,v*.5,{pan:p});},
 ok:(t,v,p)=>vurus(1,2400,t,.17,v*.5,{f2:900,Q:2,pan:p}),patla:(t,v,p)=>{vurus(1,900,t,.22,v,{t:'lowpass',f2:140,pan:p});}};
Object.assign(OLAY,{
 agackakan:(t,v,p)=>{const n=9+Math.floor(Math.random()*6);for(let i=0;i<n;i++)vurus(1,1250,t+i*.052,.03,v*(.5+.5*Math.sin(i/n*3.1)),{Q:4,pan:p});},
 kurbaga:(t,v,p)=>{for(let i=0;i<3;i++)nota(1,190+Math.random()*30,t+i*.24,.15,v*.5,{a:.02,vib:.12,lp:900,pan:p,h:[['sawtooth',1,.7]]});},
 marti:(t,v,p)=>{for(let i=0;i<3;i++)nota(1,1250-i*70,t+i*.3,.24,v*.32,{a:.03,uz:1,f2:820,lp:3200,pan:p,h:[['sawtooth',1,.4],['sine',1,.6]]});},
 ulu:(t,v,p)=>{nota(1,290,t,.7,v*.5,{a:.25,uz:1,f2:470,pan:p,h:[['sine',1,1],['triangle',2,.12]]});nota(1,470,t+.65,1.7,v*.5,{a:.1,uz:1,vib:.008,f2:340,pan:p,h:[['sine',1,1],['triangle',2,.12]]});},
 testere:(t,v,p)=>{nota(1,96,t,1.5,v*.5,{a:.12,uz:1,vib:.03,f2:128,lp:1700,pan:p,h:[['sawtooth',1,.6],['square',2.02,.2]]});vurus(1,2600,t+.2,1.2,v*.35,{Q:1.5,pan:p});},
 matkap:(t,v,p)=>{for(const d of[0,.55])nota(1,310,t+d,.35,v*.28,{a:.03,uz:1,f2:360,lp:2400,pan:p,h:[['square',1,.4],['sawtooth',2,.2]]});},
 robot:(t,v,p)=>{for(const[d,f,g]of[[0,420,640],[.3,640,500]])nota(1,f,t+d,.22,v*.25,{a:.03,uz:1,f2:g,pan:p,h:[['triangle',1,1]]});vurus(1,1500,t+.56,.04,v*.5,{Q:3,pan:p});},
 can:(t,v,p)=>{for(const[d,f]of[[0,1480],[.33,1310],[.7,1480]])nota(1,f,t+d,.5,v*.28,{pan:p,h:[['sine',1,1],['sine',2.42,.4],['sine',4.1,.15]]});},
 adim:(t,v,p)=>{for(let i=0;i<4;i++){vurus(1,260,t+i*.46,.09,v*.9,{t:'lowpass',pan:p});vurus(1,2100,t+i*.46+.02,.05,v*.16,{Q:1,pan:p});}},
 nal:(t,v,p)=>{for(let i=0;i<6;i++)vurus(1,i%3===2?420:620,t+i*.12+(i%3===2?.03:0),.05,v*.8,{Q:3,pan:p});},
 haykir:(t,v,p)=>{for(let i=0;i<4;i++)nota(1,150+Math.random()*90,t+Math.random()*.25,.8,v*.22,{a:.08,uz:1,vib:.02,f2:130+Math.random()*50,lp:1100,pan:p+Math.random()*.4-.2,h:[['sawtooth',1,.7]]});}});
// ustanın tek vuruşu: örs, testerenin bir çekişi, balta, bıçak, fırın küreği, pazarcının seslenişi
Object.assign(OLAY,{
 v_cekic:(t,v,p)=>{const f=1760+Math.random()*190;nota(1,f,t,.3,v*.34,{pan:p,h:[['sine',1,1],['sine',2.76,.5],['sine',5.4,.14]]});vurus(1,3100,t,.03,v*.5,{pan:p});},
 v_bicki:(t,v,p,s)=>vurus(1,s?1500:2100,t,.24,v*.42,{Q:1.3,f2:s?2300:1500,pan:p}),
 v_kes:(t,v,p)=>{vurus(1,540,t,.09,v*1.2,{Q:2,pan:p});nota(1,165,t,.1,v*.6,{f2:88,pan:p});},
 v_dogra:(t,v,p)=>{vurus(1,900+Math.random()*200,t,.035,v*.5,{Q:3,pan:p});nota(1,240,t,.04,v*.16,{f2:170,pan:p});},
 v_su:(t,v,p)=>{vurus(1,900,t,.55,v*.5,{Q:.9,f2:420,pan:p});for(let i=0;i<4;i++)nota(1,520+Math.random()*420,t+.12+i*.09,.07,v*.12,{f2:760+Math.random()*300,pan:p});},
 v_kurek:(t,v,p)=>vurus(1,700,t,.3,v*.3,{Q:.8,f2:1300,pan:p}),
 v_sat:(t,v,p)=>{const f=165+Math.random()*50;for(const[d,s,a,b]of[[0,.2,1,1.18],[.26,.42,1.3,.94]])nota(1,f*a,t+d,s,v*.26,{a:.03,uz:1,vib:.018,f2:f*b,lp:1050,pan:p,h:[['sawtooth',1,.7],['sine',2,.3]]});}});
const sesUsS={};function sesUsta(d,x,y,i){if(!AC||mute||AC.state!=='running'||!SES.ana||!SESD[1]||document.hidden||battle)return;const g=gorus(x,y),t=AC.currentTime;if(!g||cam.z<.4)return;(SES.us??=new Map()).set(i,t);/* kalabalık köyde vuruşlar üst üste yığılmaz */if(d==='sat'&&!bekle('sat',5,10)||t-(sesUsS[d]??-9)<.07)return;sesUsS[d]=t;const q=cag()&&S.don>=12?{v_cekic:'matkap'}:{},k='v_'+d;if(OLAY[k]&&!q[k])OLAY[k](t+.005,.13*g.v,g.p,SES.usY=!SES.usY);}
// aynı işin sesi çağla değişir: balta → motorlu testere, örs → matkap → robot kolu
const sesIs=k=>{const d=cag()&&S?S.don:0;return k==='balta'?d>=14?'testere':k:k==='orsc'?d>=18?'robot':d>=12?'matkap':k:k==='gicir'&&d>=12?'matkap':k;};
// kameranın çevresi: orman ve deniz payı (saniyede bir ölçülür)
function sesCevre(){let o=0,d=0;for(const r of[70,230])for(let i=0;i<8;i++){const a=i*Math.PI/4+r,x=cam.x+Math.cos(a)*r,y=cam.y+Math.sin(a)*r*.8;if(SEA()&&landV(x,y)<0)d++;else if(woody(x,y)&&dry(x,y))o++;}SES.or=o/16;SES.dz=d/16;}
const olayCal=(k,v,p)=>{if(SESD[1]&&OLAY[k])OLAY[k](AC.currentTime+.03+Math.random()*.1,v,p);};
const gorus=(x,y)=>{const z=Math.max(.15,cam.z),dx=(x-cam.x)*z/(VW/2),dy=(y-cam.y)*z/(VH/2),d=Math.max(Math.abs(dx),Math.abs(dy));return d>1.15?null:{v:Math.min(1,.35+z*.75)*(1-d*.45),p:dx*.6};};
const bekle=(k,min,max)=>{const t=AC.currentTime;if((SES.son[k]||0)>t)return false;const ilk=SES.son[k]===undefined;SES.son[k]=t+min+Math.random()*(max-min);return !ilk;};
function dogaTik(){const h=SES.kat,t=AC.currentTime,ac=acilisMi(),nt=ac||nightNow(),ss=ac?0:season(),wx=ac?'gunes':S.wx,PH=ac?'uyku':phase(),sv=!!battle,ug=(k,v)=>h[k].gain.setTargetAtTime(v,t,.8);
 const yg=wx==='yagmur'||wx==='firtina'||wx==='dolu',az=wx==='firtina'||wx==='tipi';ug('ruzgar',(az?.34:wx==='ayaz'||wx==='kar'?.16:.07)*(ss===3?1.25:1));ug('yagmur',wx==='firtina'?.2:wx==='dolu'?.17:yg?.12:0);
 if(!ac&&t-SES.suT>1){SES.suT=t;let n=0;for(const r of[90,280])for(let i=0;i<8;i++){const a=i*Math.PI/4;if(!dry(cam.x+Math.cos(a)*r,cam.y+Math.sin(a)*r))n+=r<100?1.5:1;}{const q=typeof suYak==='function'?suYak(cam.x,cam.y,300):null;if(q)n+=5*(1-q.d/300)*(S.wx==='kurak'?.5:1);}/* dere şırıltısı */SES.su=Math.min(1,n/7);sesCevre();}const yk_=ac?1:Math.min(1,.35+cam.z*.75),dn_=ac?0:SES.dz||0,or_=ac?0:SES.or||0;ug('su',ac?0:Math.max(0,SES.su-dn_)*.16*yk_);/* deniz: ağır ağır gelip çekilen dalga */ug('dalga',dn_*yk_*(.13+.11*Math.sin(t*.62)+.04*Math.sin(t*.23))*(az?1.7:1));ug('yaprak',or_*yk_*(ss===3?.012:.034)*(az?3:1)*(1+.45*Math.sin(t*.37)+.25*Math.sin(t*.91)));
 SES.hv.frequency.setTargetAtTime(Math.min(wx==='sis'?3000:wx==='kar'||wx==='tipi'?4200:16000,ac||cam.z>.3?16000:cam.z<.17?1800:4500),t,.7);ug('cenk',sv?Math.min(.2,.03+battle.u.filter(a=>a.hp>0).length*.005)*(battle.shots&&battle.shots.length?1:.45)*(1+.3*Math.sin(t*2.3)):0);
 let pz=0,mk=0;const Y=[];if(!ac){S.b.forEach((k,i)=>{const s=SES.us&&AC.currentTime-(SES.us.get(i)??-9)<3?null:SESB[k]/* başında usta görünen işliğin sesi vuruşundan çıkar */,tc=typeof KMAP!=='undefined'&&KMAP[k]==='ticaret',sn=S.don>=10&&cag()&&kcatOf(k)==='uret';if(!s&&!tc&&!sn)return;const q=slot(i),g=gorus(q.x,q.y);if(!g)return;if(tc)pz=Math.max(pz,g.v);if(sn)mk=Math.max(mk,g.v);if(s)Y.push([sesIs(s),g]);});}
 if(!ac&&typeof kypAtesL==='function')for(const q of kypAtesL()){const g=gorus(q.x,q.y);if(g)Y.push(['ates',g]);}
 const is_=PH==='is'&&!sv;ug('halk',is_||PH==='ogle'?pz*(.075+.03*Math.sin(t*1.7)+.02*Math.sin(t*4.3)):0);{const el=cag()&&!ac&&S.don>=17?1:0;ug('makine',is_?mk*.3*(el?.35:1):0);ug('elektrik',el&&is_?mk*.05:0);}if(sv){const L=battle.shots||[];if(L.length&&bekle('vur',.09,.22)){const q=L[Math.floor(Math.random()*L.length)],g=gorus(q.x,q.y)||{v:.3,p:0},c=CLS(q.k);olayCal(cag()&&S.don>=9&&c==='o'?'patla':c==='o'||q.k==='kule'?'ok':'kilic',.16*g.v,g.p);}
  if(battle.kind!=='sea'){if(!battle.hy_){battle.hy_=1;olayCal('haykir',.2,0);}else if(L.length&&bekle('haykir',5,11))olayCal('haykir',.12,Math.random()-.5);if(battle.u.some(a=>a.type==='atli'&&a.hp>0&&a.chg>0)&&bekle('nal',.75,.9))olayCal('nal',.12,Math.random()*.8-.4);}return;}
 const isle=Y.filter(y=>y[0]!=='ates'),at=Y.filter(y=>y[0]==='ates');if(is_&&isle.length&&bekle('is',1.6,4)){const y=isle[Math.floor(Math.random()*isle.length)];olayCal(y[0],.11*y[1].v,y[1].p);}if((at.length||ac)&&bekle('ates',.7,1.4)){const y=at[0]||[0,{v:.6,p:0}];olayCal('ates',.12*y[1].v*(nt?1:.5),y[1].p);}
 /* yolda yürüyenler: ordunun adımı, kervanın çanı */if(!ac&&!S.cevrim&&S.sf&&typeof sfYer!=='undefined'&&bekle('adim',1.85,1.9)){let b=null;for(const a of S.sf.L){if(a.s!=='yol'||a.w>0||sfGemide(a))continue;const q=sfYer(a),g=gorus(q.x,q.y);if(g&&(!b||g.v>b.v))b=g;}if(b)olayCal('adim',.15*b.v,b.p);}
 if(!ac&&typeof dhKerv!=='undefined'&&cam.z>.25&&(!cag()||S.don<12)&&bekle('can',2.6,4.5)){let b=null;for(const q of dhKerv()){const g=gorus(q.x,q.y);if(g&&(!b||g.v>b.v))b=g;}if(b)olayCal('can',.09*b.v,b.p);}
 if(wx==='firtina'&&!(R3.isOn&&R3.isOn())&&bekle('gok',9,24))olayCal('gok');if(yg||az)return;const sic=ss===0||ss===1,kent=cag()&&!ac&&S.don>=13?.5:1,p=()=>Math.random()*1.4-.7;
 if(!nt&&ss!==3&&bekle('kus',1.4,(sic?5:10)/kent))olayCal('kus',.075,p());if(nt&&sic&&bekle('cirt',.45,1.1))olayCal('cirt',.05,p());if(nt&&bekle('baykus',22,50))olayCal('baykus',.06,p());
 if(!ac&&SES.or>.3&&!nt&&ss!==3&&bekle('agackakan',9,24))olayCal('agackakan',.06*SES.or,p());if(!ac&&SES.su>.25&&!dn_&&(nt||PH==='aksam')&&(ss===0||ss===1)&&bekle('kurbaga',.8,2.6))olayCal('kurbaga',.06*SES.su,p());if(!ac&&dn_>.2&&!nt&&bekle('marti',5,14))olayCal('marti',.08,p());if(!ac&&nt&&(S.wild||[]).some(w=>w.t==='kurt'&&w.n>=1&&Math.hypot(w.x-cam.x,w.y-cam.y)<2200)&&bekle('ulu',30,70))olayCal('ulu',.07,p());
 if(ac)return;const H=S.x.filter(e=>HAYV[e.k]);if(PH==='sabah'&&SES.hz!==S.day&&S.x.some(e=>e.k==='tavuk')){SES.hz=S.day;olayCal('horoz',.1);}
 if(!nt&&H.length&&bekle('hay',5,13)){const e=H[Math.floor(Math.random()*H.length)],g=gorus(e.x,e.y);if(g)olayCal(HAYV[e.k],.13*g.v,g.p);}}
let sesUy=0;function sesTik(){if(!AC||document.hidden)return;if(mute){if(SES.ana)SES.ana.gain.setTargetAtTime(0,AC.currentTime,.05);if(++sesUy===3&&AC.state==='running')AC.suspend();return;}if(sesUy){sesUy=0;AC.resume();}if(AC.state!=='running')return;sesKur();SES.ana.gain.setTargetAtTime(1,AC.currentTime,.15);
 if(SESD[1])dogaTik();else for(const k in SES.kat)SES.kat[k].gain.setTargetAtTime(0,AC.currentTime,.2);SES.cg=sesCag();mzTik(AC.currentTime);}
setInterval(()=>{try{sesTik();}catch(e){hataYaz(e,'ses');}},250);
// tarayıcı ve telefon, sesi ancak ilk dokunuştan sonra açtırır; oyun arka plana geçince ses susar
const sesAc=()=>{if(mute||document.hidden)return;try{AC??=new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume();}catch(e){}};addEventListener('pointerdown',sesAc,{passive:true});addEventListener('keydown',sesAc);
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden)AC.suspend();else if(!mute)AC.resume();});
// ---------- ayar ekranı ----------
const SESK=[['🔔',tr('Uyarılar'),tr('dokunma, haber ve zafer tonları')],['🌿',tr('Doğa ve köy'),tr('kuşlar, su, hava, iş ve pazar sesleri')],['🎵',tr('Müzik'),tr('her çağın kendi ezgisi')]];
function sesAyar(i,n){SESD[i]=Math.max(0,Math.min(4,n));try{localStorage.setItem('muhtarSesD',JSON.stringify(SESD));}catch(e){}if(mute&&n>0){mute=false;try{localStorage.setItem('muhtarSes','1');}catch(e){}}sesAc();if(AC){sesKur();SES.k[i].gain.setTargetAtTime(sesDz(i),AC.currentTime,.05);}if(i===2&&SESD[2]&&!SES.mz)SES.sus=0;sfx('place');renderMenu();}
{const m=menuHtml;menuHtml=function(){if(menuStep==='ses')return'<div class="mbox"><div class="row"><b>🎚 '+tr('Ses düzeyi')+'</b><button data-m="ayar">'+tr('Geri ✕')+'</button></div>'+(mute?'<p><small>'+tr('Ses şu an kapalı; bir düzeyi artırınca açılır.')+'</small></p>':'')+SESK.map((k,i)=>'<div class="srow"><div><b>'+k[0]+' '+k[1]+' · %'+SESD[i]*25+'</b><small>'+k[2]+'</small></div><span><button data-m="sd:'+i+':-1" aria-label="'+tr('Azalt')+'" '+(SESD[i]?'':'disabled')+'>−</button> <button data-m="sd:'+i+':1" aria-label="'+tr('Artır')+'" '+(SESD[i]<4?'':'disabled')+'>+</button></span></div>').join('')+'</div>';
  const h=m.apply(this,arguments);return menuStep==='ayar'?h.replace(/(<button class="mbtn alt" data-m="hap")/,'<button class="mbtn alt" data-m="ses">🎚 '+tr('Ses düzeyi')+'</button>$1'):h;};
 const c=menuClick;menuClick=function(d){const x=d&&d.m||'';if(x==='ses'||x==='ayar'&&menuStep==='ses'){menuStep=x;renderMenu();return;}if(/^sd:/.test(x)){const[,i,n]=x.split(':');sesAyar(+i,SESD[+i]+ +n);return;}return c.apply(this,arguments);};}
{const o=sfx;sfx=function(t){if(t==='thunder'&&!mute&&AC&&AC.state==='running'&&SES.ana&&SESD[1]){OLAY.gok(AC.currentTime+.02);return;}return o(t);};}/* 3B şimşeğin gümbürtüsü */
