(()=>{var wp=Object.defineProperty;var Tp=(i,t)=>{for(var e in t)wp(i,e,{get:t[e],enumerable:!0})};var bs=class{constructor(t,e){this.s=t,this.r=e,this.goal=null,this.path=[],this.stuck=0}need(){let t=this.s,e={durum:0,patates:0,ayran:0};t.queue.slice(0,4).forEach(s=>{for(let r in s.need)e[r]+=s.need[r]});for(let s in e)e[s]-=(t.rules?.k==="paket"?0:t.stock[s])+t.player.bag.filter(r=>r===s).length;let n=t.paket;if(n.on)for(let s in n.need)e[s]+=n.need[s];return t.rules?.k!=="paket"?e.durum+=2:n.on||(e.durum+=2),t.has("fryer")&&(e.patates+=1),t.has("fridge")&&(e.ayran+=1),e}pick(){let t=this.s,e=t.player,n=t.capacity,s=u=>K.wraps[u].zone,r=u=>Math.hypot(e.x-u[0],e.z-u[1]),a=(u,p)=>({z:u,why:p}),o=t.target();if(t.step<5&&o)return a(o,"ders");let c=t.spits.find(u=>u.gold>.8&&(u.i===0||t.has("spit1")));if(c&&t.rules?.k==="gold"&&e.bag.length<n)return a(K.spits[c.i].zone,"altin");if(e.bag.includes("et")){let u=t.has("wrap1")&&t.wraps[1].in<t.wraps[0].in?1:0;return a(s(u),"sar")}let l=t.paket,h=e.bag.length;if(l.on&&l.ready&&h&&Object.keys(l.need).some(u=>l.need[u]>0&&e.bag.includes(u))&&(h>=Math.min(n,3)||l.t<25))return a(K.paket.zone,"paket");if(l.on&&t.rules?.k==="paket"&&h>=n)return a(Object.keys(l.need).some(u=>l.need[u]>0&&e.bag.includes(u))?K.paket.zone:K.kasa.zone,"paket");let f=t.queue[0],d=f&&Object.keys(f.need).some(u=>f.need[u]>t.stock[u]);if(h>=n||h&&d&&Object.keys(f.need).some(u=>f.need[u]>t.stock[u]&&e.bag.includes(u)))return a(K.kasa.zone,"birak");if(!t.has("cashier")&&f&&!f.path.length&&!d)return a(K.kasa.zone,"kasa");if(o)return a(o,"al");if(t.cash>60*t.mult&&!t.rules)return a(K.cash.zone,"para");if(c&&e.bag.length<n)return a(K.spits[c.i].zone,"altin");let g=this.need(),x=[];if(g.ayran>0&&t.fridge.tray>0&&x.push([g.ayran*1.1,K.fridge.zone,"ayran"]),g.patates>0&&t.fryer.tray>0&&x.push([g.patates*1.1,K.fryer.zone,"patates"]),g.durum>0){let u=t.wraps.filter(p=>p.i===0||t.has("wrap1")).sort((p,m)=>m.out+m.in-p.out-p.in)[0];if(u.out+u.in>0)x.push([g.durum*1.4+1,s(u.i),"sar"]);else{let p=t.spits.filter(m=>m.i===0||t.has("spit1")).sort((m,_)=>_.tray-m.tray)[0];x.push([g.durum*1.4,K.spits[p.i].zone,"kes"])}}for(let u of t.tables)u.own&&u.seats.some(p=>p.dirty)&&x.push([.9,[u.x,u.z+.78],"masa"]);return h&&x.push([1,K.kasa.zone,"birak"]),t.cash>0&&!t.rules&&x.push([.8,K.cash.zone,"para"]),x.sort((u,p)=>p[0]-r(p[1])*.15-(u[0]-r(u[1])*.15)),x[0]?a(x[0][1],x[0][2]):a(K.kasa.zone,"bekle")}done(){let t=this.s,e=t.player,n=this.goal.why,s=this.t,r=t.capacity,a=e.bag.length>=r,o=e.zone;if(s>7)return!0;if(s<.25)return!1;if(n==="kes")return a||e.bag.length>=Math.min(r,5);if(n==="altin")return a||!t.spits.some(c=>c.gold>0);if(n==="sar"){let c=t.wraps[o==="wrap1"?1:0];return!e.bag.includes("et")&&(a||c.in===0&&c.out===0||e.bag.length>=3&&this.need().durum<=0)||s>5}if(n==="ayran"||n==="patates"){let c=n==="ayran"?t.fridge:t.fryer;return a||c.tray===0||this.need()[n]<=-1}if(n==="kasa"){let c=t.queue[0];return!c||c.path.length>0||Object.keys(c.need).some(l=>c.need[l]>t.stock[l])}return n==="birak"?!e.bag.length||s>1.5:n==="al"?!e.pad:n==="masa"?s>.55:n==="ders"?s>2.2:s>.4}act(t){let e=this.s,n=e.player;if(this.goal||(this.goal=this.pick(),this.path=e.path(n.x,n.z,...this.goal.z),this.t=0,this.w=0,this.lag=.12+this.r()*.2),this.lag>0){this.lag-=t,e.input={x:0,z:0};return}for(;this.path.length&&Math.hypot(this.path[0][0]-n.x,this.path[0][1]-n.z)<.22;)this.path.shift();if(this.path.length){let[s,r]=this.path[0],a=Math.hypot(s-n.x,r-n.z);e.input={x:(s-n.x)/a,z:(r-n.z)/a},(this.w+=t)>7&&(this.stuck++,this.goal=null)}else e.input={x:0,z:0},this.t+=t,this.done()&&(this.goal=null)}};var Pu=[25,1149,36,33,16,76,29,1493,42,32,12,65,31,2269,46,34,13,61,36,2747,53,54,14,59,42,3362,63,59,16,63];function ws(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Du=["t0","t1"],Nu=[...Du,"fridge","t2"],Oa=[...Nu,"fryer","t3"],xc=[...Oa,"spit1","wrap1"],Ki={serve:{t:"Servis",d:i=>`S\xFCre bitmeden ${i} m\xFC\u015Fteriye servis yap`},earn:{t:"Kazan\xE7",d:i=>`S\xFCre bitmeden ${i.toLocaleString("tr-TR")} \u20BA kazan`},combo:{t:"En uzun seri",d:i=>`Hi\xE7 bekletmeden art arda ${i} m\xFC\u015Fteri u\u011Furla`},gold:{t:"Alt\u0131n dilim",d:i=>`D\xF6ner nar gibiyken ${i} dilim kes`},paket:{t:"Paket",d:i=>`Kuryelere ${i} sipari\u015F yeti\u015Ftir`},dayan:{t:"Servis",d:i=>`\xDC\xE7 m\xFC\u015Fteri ka\xE7\u0131rmadan ${i} servis yap`}},Ba=[{ad:"\xC7\u0131rak",yildiz:0,look:0,own:Du,up:{hiz:1,tepsi:1,ates:1,el:1},every:5.2,pat:30},{ad:"Kalfa",yildiz:9,look:1,own:Nu,up:{hiz:2,tepsi:2,ates:2,el:2},every:4.6,pat:27},{ad:"Usta",yildiz:22,look:2,own:Oa,up:{hiz:3,tepsi:3,ates:3,el:3},every:4.2,pat:25,buyuk:.3},{ad:"Ba\u015Fusta",yildiz:36,look:3,own:xc,up:{hiz:4,tepsi:5,ates:4,el:4},every:3.6,pat:22,buyuk:.4},{ad:"Efsane",yildiz:52,look:5,own:xc,up:{hiz:5,tepsi:6,ates:5,el:5},every:3,pat:19,buyuk:.5}],Ep=[["\u0130lk s\u0131cak servis","Kasaya bereket","Bekleyen yok","Nar gibi","Kurye kap\u0131da","\xC7\u0131rakl\u0131k s\u0131nav\u0131"],["Ayran molas\u0131","Kordon mesaisi","G\xFCler y\xFCz","K\u0131zarm\u0131\u015F kenar","Sahile paket","Kalfal\u0131k s\u0131nav\u0131"],["Gece vardiyas\u0131","B\xFCy\xFCk sipari\u015Fler","Saat gibi","Harl\u0131 ocak","\xDCst kata iki d\xFCr\xFCm","Ustal\u0131k s\u0131nav\u0131"],["Kafile geldi","\u0130ki ocak bir usta","G\xF6z k\u0131rpmadan","\xC7ift ate\u015F","Balona yeti\u015Fen paket","Ba\u015Fustal\u0131k s\u0131nav\u0131"],["Devre aras\u0131","\u015Eampiyonluk kasas\u0131","Kusursuz","Alev alev","Trib\xFCne servis","Efsane s\u0131nav\u0131"]],Rp=["serve","earn","combo","gold","paket","dayan"],Ar=Ba.flatMap((i,t)=>Rp.map((e,n)=>{let s={id:t*6+n,ad:Ep[t][n],k:e,kusak:t,look:i.look,own:[...i.own],up:i.up,every:i.every,pat:i.pat,buyuk:i.buyuk||0,dur:120,seed:1e3+t*6+n,ekip:[]};return e==="earn"&&(s.dur=150,s.buyuk+=.25),e==="combo"&&(s.dur=150,s.ekip=["cashier"],s.every*=.9),e==="gold"&&(s.dur=90,s.altin=1,s.ekip=["cashier"],s.every*=1.3),e==="paket"&&(s.dur=150,s.own.push("paket"),s.kurye=1,s.every=0),e==="dayan"&&(s.pat*=1.15,s.dur=0,s.can=3,s.ekip=["cashier"],s.every*=.95),s})),Zi=[{ad:"Aceleci m\xFC\u015Fteriler",d:"Kimse uzun beklemez",f:i=>{i.pat*=.7}},{ad:"A\xE7 gelenler",d:"Herkes \xE7ift d\xFCr\xFCm ister",f:i=>{i.buyuk=1}},{ad:"K\xFC\xE7\xFCk tepsi",d:"Bir seferde \xFC\xE7 \xFCr\xFCn ta\u015F\u0131rs\u0131n",f:i=>{i.tepsi=3}},{ad:"Harl\u0131 ocak",d:"D\xF6ner s\u0131k s\u0131k nar gibi k\u0131zar\u0131r",f:i=>{i.altin=1}},{ad:"Kalabal\u0131k sokak",d:"M\xFC\u015Fteri ak\u0131n\u0131 hi\xE7 kesilmez",f:i=>{i.every*=.7}},{ad:"\xC7\u0131rak yan\u0131nda",d:"Bir \xE7\u0131rak sana yard\u0131m eder",f:i=>{i.ekip.push("runner0"),i.every*=.8}},{ad:"Usta izinde",d:"Kasiyer var, gerisi sende",f:i=>{i.ekip.push("cashier"),i.every*=.85}},{ad:"Kuryeler yolda",d:"Paket sipari\u015Fleri art arda gelir",f:i=>{i.own.push("paket"),i.kurye=1}},{ad:"Hafif ayak",d:"\xC7ok daha h\u0131zl\u0131 y\xFCr\xFCrs\xFCn",f:i=>{i.up={...i.up,hiz:6},i.every*=.85}}],Er=(i=new Date)=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`;function _c(i=Er()){let t=2166136261;for(let o of"d\xF6n"+i)t=Math.imul(t^o.charCodeAt(0),16777619);let e=ws(t);e();let n=["serve","earn","serve","combo","earn"][e()*5|0],s={id:"gun",gun:i,ad:"G\xFCn\xFCn turu",k:n,look:e()*6|0,own:[...e()<.5?Oa:xc],up:{hiz:3,tepsi:3,ates:3,el:3},every:4,pat:26,buyuk:.3,dur:180,seed:t>>>0,ekip:n==="combo"?["cashier"]:[],etki:[]},r=e()*Zi.length|0,a=(r+1+(e()*(Zi.length-1)|0))%Zi.length;for(let o of[r,a])Zi[o].f(s),s.etki.push(o);return s.ekip=[...new Set(s.ekip)],s}var za={id:"dayan",ad:"Dayan Usta",k:"dayan",look:0,own:Oa,up:{hiz:3,tepsi:4,ates:3,el:3},every:4.4,pat:26,buyuk:.25,dur:0,can:3,ekip:["cashier"],rampa:1},Cp=[20,40,70],Lu=(i,t)=>{let e=i==="dayan"?[.35,.6,.85]:[.5,.72,.9],n=e.map(s=>Math.max(1,Math.round(t*s)));return i==="earn"?n.map(s=>Math.round(s/10)*10):(n[1]<=n[0]&&(n[1]=n[0]+1),n[2]<=n[1]&&(n[2]=n[1]+1),n)};function Ip(i,t=3){let e=[];for(let n=0;n<t;n++){let s=new Zn(null,ws(i.seed+n*7919),i),r=new bs(s,ws(99+n));for(let a=0;a<30*900&&!s.over;a++)r.act(1/30),s.update(1/30),s.ev.length=0;e.push(s.score)}return e.sort((n,s)=>n-s)[e.length>>1]}var Ts=i=>i.id==="dayan"?Cp:typeof i.id=="number"?Lu(i.k,Pu[i.id]):i.esik||(i.esik=Lu(i.k,Ip(i,1))),yc=(i,t)=>Ts(i).filter(e=>t>=e).length,Ji=[1,5,15,35,75],Uu=i=>Ji.filter(t=>i>=t).length,ji=[{k:"klasik",ad:"Klasik",renk:"#F0B56D",o:{durum:1,ayran:1},p:40,x:1.6,t:"Bir d\xFCr\xFCm, bir ayran. Hi\xE7 de\u011Fi\u015Fmez."},{k:"minimalist",ad:"Minimalist",renk:"#FFF5DF",o:{durum:1},p:18,x:2.4,t:"Tek d\xFCr\xFCm ister, beklemeyi sevmez."},{k:"sossuz",ad:"Sossuz",renk:"#8AE885",o:{durum:2},p:30,x:1.8,t:"\u0130ki d\xFCr\xFCm, yan\u0131nda hi\xE7bir \u015Fey yok."},{k:"aci-sever",ad:"Ac\u0131 Sever",renk:"#FF9C9C",o:{durum:1,ayran:3},p:28,x:2,t:"Ac\u0131y\u0131 bol yer, \xFC\xE7 ayranla s\xF6nd\xFCr\xFCr."},{k:"kitir",ad:"K\u0131t\u0131r K\u0131t\u0131r",renk:"#F8DE22",o:{durum:1,patates:2},p:28,x:2,t:"\xC7\u0131t\u0131r olsun yeter. \u0130ki patates ister."},{k:"sos-canavari",ad:"Sos Canavar\u0131",renk:"#CE72C0",o:{durum:2,patates:2},p:30,x:2,t:"Her \u015Feyi sosa banar, patates \u015Fart."},{k:"bol-malzemeli",ad:"Bol Malzemeli",renk:"#BBD65D",o:{durum:3,patates:2,ayran:2},p:44,x:2,t:"Ne varsa ister. Tepsi tepsi ta\u015F\u0131."},{k:"almanci",ad:"Almanc\u0131",renk:"#F4BD4F",o:{durum:4},p:40,x:2,t:"D\xF6rt d\xFCr\xFCm al\u0131r, akrabalara g\xF6t\xFCr\xFCr."},{k:"ates",ad:"Ate\u015Ften Korkmayan",renk:"#FF7628",o:{durum:2,ayran:1},p:15,x:3.2,t:"\xC7ok aceleci. Yeti\u015Firsen hesab\u0131 u\xE7urur."},{k:"yeni-nesil",ad:"Yeni Nesil",renk:"#91DDCF",o:null,p:32,x:2.2,t:"Ne isteyece\u011Fi hi\xE7 belli olmaz."}],Ss=i=>Object.values(i.yildiz||{}).reduce((t,e)=>t+e,0),Ga=Ss,Pp=i=>Object.keys(i.reg).length;var Qi=[{id:"klasik",ad:"Klasik usta",s:"",ok:()=>[1,1]},{id:"turuncu",ad:"Turuncu \xF6nl\xFCk",s:"10 y\u0131ld\u0131z topla",ok:i=>[Ss(i),10],l:{apron:"#ff6a1a",apron2:"#fff",scarf:"#2742c4"}},{id:"kasket",ad:"Mahalle kasketi",s:"\u0130lk \u015Fubeni a\xE7",ok:(i,t)=>[t.branch,1],l:{hat:"kasket",cap:"#6d6250",top:"#e9e2d0",apron:"#8a4b2a"}},{id:"sari",ad:"Sar\u0131 f\u0131rt\u0131na",s:"7 g\xFCn g\xFCn\xFCn turunu oyna",ok:i=>[i.gunSay||0,7],l:{top:"#ffd21f",apron:"#14275a",scarf:"#e2412e"}},{id:"defter",ad:"M\xFCdavim dostu",s:"10 m\xFCdavimle de tan\u0131\u015F",ok:(i,t)=>[Pp(t),10],l:{top:"#8AE885",apron:"#7d3fd1",apron2:"#fff",scarf:"#ffd21f"}},{id:"kis",ad:"K\u0131\u015F ustas\u0131",s:"25 y\u0131ld\u0131z topla",ok:i=>[Ss(i),25],l:{hat:"beanie",cap:"#e2412e",top:"#e2412e",apron:"#fff",apron2:"#e2412e",scarf:"#fff"}},{id:"demir",ad:"Demir usta",s:"Dayan Usta modunda 50 servis yap",ok:i=>[i.dayan||0,50],l:{top:"#59617c",apron:"#23263a",apron2:"#ff6a1a",scarf:"#ff6a1a",band:"#23263a"}},{id:"gezgin",ad:"Gezgin usta",s:"Kapadokya \u015Fubesine ula\u015F",ok:(i,t)=>[t.branch,3],l:{hat:"cap",cap:"#c9782f",top:"#fff3dc",apron:"#c9782f",apron2:"#fff"}},{id:"kurye",ad:"H\u0131zl\u0131 kurye",s:"45 y\u0131ld\u0131z topla",ok:i=>[Ss(i),45],l:{hat:"helmet",cap:"#2742c4",top:"#2742c4",apron:"#ffd21f",apron2:"#2742c4"}},{id:"gece",ad:"Gece ustas\u0131",s:"30 g\xFCn g\xFCn\xFCn turunu oyna",ok:i=>[i.gunSay||0,30],l:{top:"#2b2350",apron:"#7d3fd1",scarf:"#91DDCF",band:"#7d3fd1"}},{id:"taraftar",ad:"Trib\xFCn ustas\u0131",s:"Stadyum \u015Fubesine ula\u015F",ok:(i,t)=>[t.branch,5],l:{hat:"beanie",cap:"#14275a",cap2:"#ffd21f",top:"#14275a",stripe:"#ffd21f",apron:"#ffd21f",apron2:"#14275a"}},{id:"kalp",ad:"Be\u015F kalp",s:"Bir m\xFCdavimi be\u015F kalbe \xE7\u0131kar",ok:(i,t)=>[Math.max(0,...Object.values(t.reg)),75],l:{top:"#ffd9e1",apron:"#ff4d6d",apron2:"#fff",scarf:"#fff",band:"#ff4d6d"}},{id:"altin",ad:"Alt\u0131n usta",s:"75 y\u0131ld\u0131z topla",ok:i=>[Ss(i),75],l:{top:"#fff3c4",apron:"#e0a100",apron2:"#fff",scarf:"#e0a100",band:"#e0a100",bottom:"#5a3d00"}},{id:"kral",ad:"D\xF6nerin kral\u0131",s:"90 y\u0131ld\u0131z\u0131n hepsini topla",ok:i=>[Ss(i),90],l:{hat:"crown",hs:"side",top:"#7d3fd1",apron:"#ffd21f",apron2:"#7d3fd1",scarf:"#ffd21f"}}];var Fu={durum:20,patates:12,ayran:8},ts=12,K={shop:{x0:-5.4,x1:5.4,z0:-6.6,z1:5},garden:{x0:5.4,x1:13,z0:-2,z1:5},spits:[{x:-1.5,z:-5.75,zone:[-1.3,-4.35],w:[-2.2,-4.75]},{x:-4,z:-5.75,zone:[-3.8,-4.35],w:[-4.7,-4.75]}],wraps:[{x:1.5,z:-5.8,zone:[1.35,-4.35],w:[2.25,-4.75]},{x:4.1,z:-5.8,zone:[3.9,-4.35],w:[4.8,-4.75]}],fryer:{x:-4.8,z:-2.7,zone:[-3.6,-2.7]},fridge:{x:4.8,z:-2.7,zone:[3.6,-2.7]},counter:{x0:-2.3,x1:2.3,z0:-1.65,z1:-.85},kasa:{zone:[-.95,-2.85],w:[0,-2.05]},cash:{zone:[1.75,-2.75]},paket:{zone:[-4.25,.1],rider:[-6.35,.1]},tables:[[-3.4,1.75],[3.4,1.75],[-3.4,3.5],[3.4,3.5],[8,-.1],[11,-.1],[8,1.75],[11,1.75],[8,3.6],[11,3.6]],doorGap:2.3,gardenGate:[-1.1,.95],manager:[2.8,-3.2]},Lp=i=>[0,-.35+i*.95],As=[{id:"t0",name:"Masa",cost:60,at:K.tables[0]},{id:"t1",name:"Masa",cost:110,at:K.tables[1]},{id:"fridge",name:"Ayran dolab\u0131",cost:180,at:K.fridge.zone},{id:"cashier",name:"Kasiyer",cost:320,at:[.45,-3.3],staff:1},{id:"t2",name:"Masa",cost:380,at:K.tables[2]},{id:"fryer",name:"Patates",cost:550,at:K.fryer.zone},{id:"carver0",name:"D\xF6ner ustas\u0131",cost:800,at:[-2.45,-3.3],staff:1},{id:"wrapper0",name:"D\xFCr\xFCmc\xFC",cost:1e3,at:[2.55,-3.45],staff:1},{id:"t3",name:"Masa",cost:900,at:K.tables[3]},{id:"runner0",name:"\xC7\u0131rak",cost:1500,at:[.45,-3.3],staff:1},{id:"komi0",name:"Komi",cost:1300,at:[1.95,.1],staff:1},{id:"paket",name:"Paket servis",cost:2e3,at:K.paket.zone},{id:"spit1",name:"\u0130kinci ocak",cost:4500,at:K.spits[1].zone},{id:"garden",name:"Bah\xE7e",cost:6700,at:[4.4,-.1]},{id:"runner1",name:"\xC7\u0131rak",cost:6100,at:[.45,-3.3],staff:1},{id:"t6",name:"Bah\xE7e masas\u0131",cost:4200,at:K.tables[6]},{id:"t7",name:"Bah\xE7e masas\u0131",cost:4800,at:K.tables[7]},{id:"carver1",name:"D\xF6ner ustas\u0131",cost:8300,at:[-2.6,-3.4],staff:1},{id:"wrap1",name:"\u0130kinci tezg\xE2h",cost:9600,at:K.wraps[1].zone},{id:"wrapper1",name:"D\xFCr\xFCmc\xFC",cost:10400,at:[2.65,-3.45],staff:1},{id:"t8",name:"Bah\xE7e masas\u0131",cost:8e3,at:K.tables[8]},{id:"komi1",name:"Komi",cost:11200,at:[1.95,.1],staff:1},{id:"t9",name:"Bah\xE7e masas\u0131",cost:9600,at:K.tables[9]},{id:"runner2",name:"\xC7\u0131rak",cost:14400,at:[.45,-3.3],staff:1},{id:"manager",name:"M\xFCd\xFCr",cost:19200,at:[.45,-3.3],staff:1}],Ir=[{id:"hiz",name:"H\u0131zl\u0131 ad\u0131m",desc:"Daha h\u0131zl\u0131 y\xFCr\xFCrs\xFCn",base:120,k:1.9,max:6},{id:"tepsi",name:"B\xFCy\xFCk tepsi",desc:"Bir seferde 1 \xFCr\xFCn daha ta\u015F\u0131rs\u0131n",base:150,k:1.8,max:8},{id:"ates",name:"Harl\u0131 ate\u015F",desc:"D\xF6ner daha h\u0131zl\u0131 kesilir",base:200,k:1.95,max:7},{id:"el",name:"Usta eli",desc:"D\xFCr\xFCm daha h\u0131zl\u0131 sar\u0131l\u0131r",base:200,k:1.95,max:7},{id:"lezzet",name:"Gizli marinasyon",desc:"Her sat\u0131\u015Ftan %12 fazla kazan\u0131rs\u0131n",base:300,k:2,max:9},{id:"nam",name:"Dilden dile",desc:"Daha \xE7ok m\xFC\u015Fteri gelir",base:250,k:2,max:7},{id:"ekip",name:"Ekip ruhu",desc:"\xC7al\u0131\u015Fanlar\u0131n h\u0131zlan\u0131r",base:600,k:2,max:6}],Pr={seri:{name:"Eli h\u0131zl\u0131",desc:"\u0130\u015Fini %30 daha h\u0131zl\u0131 yapar"},guler:{name:"G\xFCler y\xFCzl\xFC",desc:"T\xFCm kazanc\u0131n %5 artar"},tutum:{name:"Tutumlu",desc:"\u0130\u015Fe al\u0131m paras\u0131n\u0131n %40'\u0131 geri d\xF6ner"}},Dp={e:["Mehmet","Ziya","Mesut","Metin","Mert","Cem","Samet","Adil","\xD6zkan","Talha","Kadir","Selim","Tolga","Emre","R\u0131za","Hakan","Yusuf","Bar\u0131\u015F"],k:["Nuriye","Nuray","Hande","Nil","Zehra","Feyza","\u015Eeyma","Elif","Derya","Melis","Sevgi","Asl\u0131","Gizem","Ebru"]},Va=[{name:"Mahalle",rule:""},{name:"Sahil",rule:"Hava s\u0131cak, herkes ayran istiyor."},{name:"Berlin",rule:"Burada sipari\u015Fler b\xFCy\xFCk, hesaplar da."},{name:"Kapadokya",rule:"Turist kafileleri s\u0131k s\u0131k kap\u0131na dayan\u0131yor."},{name:"Yayla",rule:"Kuryeler durmuyor, paketler daha \xE7ok kazand\u0131r\u0131yor."},{name:"Stadyum",rule:"Ma\xE7 g\xFCn\xFC. Kalabal\u0131k \xE7ok, sab\u0131r az."}],Kn=(i,t,e,n)=>Math.hypot(i-e,t-n),Jn=.3,Rr=-20,Cr=-7,xe=134,es=60,Zn=class{constructor(t,e=Math.random,n=null){this.rng=e,this.rules=n,this.over=!1,this.score=0,this.left=n?.dur||0,this.lives=n?.can||0,n&&(t={own:[...n.own,...n.ekip],up:n.up,step:5,branch:n.look||0,crew:Object.fromEntries(n.ekip.map((r,a)=>[r,{n:"",g:a%2?"e":"k",t:"",l:a+1}]))}),this.ev=[],this.t=0;let s=t||{};this.money=s.money??0,this.cash=s.cash??0,this.served=s.served??0,this.lost=s.lost??0,this.earned=s.earned??0,this.best=s.best??0,this.branch=s.branch??0,this.own=new Set(s.own||[]),this.paid={...s.paid||{}},this.up=Object.fromEntries(Ir.map(r=>[r.id,Math.min(r.max,s.up?.[r.id]??0)])),this.step=s.step??0,this.mission=s.mission||null,this.missionNo=s.missionNo??0,this.rate=s.rate??0,this.crew={...s.crew||{}},this.combo=0,this.uid=1,this.player={x:-.2,z:-3.4,a:0,vx:0,vz:0,speed:0,bag:[],cd:0,player:!0,act:""},this.input={x:0,z:0},this.spits=K.spits.map((r,a)=>({i:a,tray:0,cap:8,prog:0,left:60,gold:0,goldNext:25+a*14,busy:0,swap:0})),this.wraps=K.wraps.map((r,a)=>({i:a,in:0,inCap:8,out:0,cap:8,prog:0,busy:0})),this.fryer={tray:0,cap:8,prog:0},this.fridge={tray:0,cap:10,prog:0},this.stock={durum:0,patates:0,ayran:0},this.serveCd=0,this.queue=[],this.cust=[],this.staff=[],this.tables=K.tables.map((r,a)=>({i:a,x:r[0],z:r[1],own:!1,seats:[-1,1].map(o=>({x:r[0]+o*.85,z:r[1],side:o,cust:null,dirty:!1,tip:0,claim:null}))})),this.cleanT=0,this.spawnT=1.5,this.paket={on:!1,next:18,t:0,max:60,need:null,total:0,x:0},this.rush=0,this.rushNext=140,this.mgrT=0,this.mult=n?1:Math.pow(2.4,this.branch),this.place=this.branch%Va.length,this.reg={...s.reg||{}},this.regNext=35,n&&(this.spawnT=.5,this.paket.next=4,n.altin&&this.spits.forEach((r,a)=>r.goldNext=6+a*9)),this.applyOwn(),this.step>=5&&!this.mission&&!n&&this.newMission()}emit(t,e){this.ev.push({k:t,...e})}has(t){return this.own.has(t)}rand(t,e){return t+this.rng()*(e-t)}get capacity(){return this.rules?.tepsi||4+this.up.tepsi}get staffMul(){return 1+this.up.ekip*.14}get priceMul(){return this.mult*(1+this.up.lezzet*.12)*(1+this.regBonus)*(1+.05*Object.values(this.crew).filter(t=>t.t==="guler").length)}mulOf(t){return this.staffMul*(this.crew[t]?.t==="seri"?1.3:1)}get regBonus(){let t=0;for(let e in this.reg)t+=Ji.filter(n=>this.reg[e]>=n).length;return t*.01}pendingHire(){return this.rules?null:As.find(t=>t.staff&&this.has(t.id)&&!this.crew[t.id])||null}candidates(){let t=new Set(Object.values(this.crew).map(e=>e.n));return Object.keys(Pr).map(e=>{let n=this.rng()<.5?"e":"k",s=Dp[n].filter(a=>!t.has(a)),r=s[this.rng()*s.length|0];return t.add(r),{n:r,g:n,t:e,l:this.rng()*6|0}})}hire(t,e){this.crew[t]=e;let n=As.find(s=>s.id===t);if(e.t==="tutum"){let s=Math.round(this.padCost(n)*.4);this.money+=s,this.emit("refund",{n:s})}this.emit("hired",{id:t})}padCost(t){return Math.round(t.cost*([1,5,19,60,180,560][this.branch]||560*Math.pow(3.4,this.branch-5))/10)*10}upCost(t){return Math.round(t.base*Math.pow(t.k,this.up[t.id])/10)*10}openPads(){if(this.step<4||this.rules)return[];let t=As.filter(n=>!this.has(n.id)),e=[];for(let n of t){if(this.step===4&&e.length)break;if(!(/^t[6-9]$/.test(n.id)&&!this.has("garden"))&&!(n.id==="carver1"&&!this.has("spit1"))&&!(n.id==="wrapper1"&&!this.has("wrap1"))&&!e.some(s=>Kn(s.at[0],s.at[1],n.at[0],n.at[1])<1.6)&&(e.push(n),e.length===2))break}return e}get complete(){return As.every(t=>this.has(t.id))}carried(t){let e=0;for(let n of[this.player,...this.staff])if(n.bag)for(let s of n.bag)s===t&&e++;return e}save(){return{v:1,money:Math.floor(this.money),cash:Math.floor(this.cash),served:this.served,lost:this.lost,earned:Math.floor(this.earned),best:this.best,branch:this.branch,own:[...this.own],paid:this.paid,up:this.up,reg:this.reg,step:this.step,crew:this.crew,mission:this.mission,missionNo:this.missionNo,rate:this.rate}}applyOwn(){for(let n of this.own){let s=/^t(\d)$/.exec(n);s&&(this.tables[+s[1]].own=!0)}this.has("garden")&&(this.tables[4].own=this.tables[5].own=!0);let t=[],e=(n,s,r,a,o,c)=>{this.has(n)&&t.push({id:n,role:s,i:r,x:a,z:o,a:c})};e("cashier","cashier",0,...K.kasa.w,0),K.spits.forEach((n,s)=>e("carver"+s,"carver",s,...n.w,Math.atan2(n.x-n.w[0],n.z-n.w[1]))),K.wraps.forEach((n,s)=>e("wrapper"+s,"wrapper",s,...n.w,Math.PI)),[[.2,-3.6],[2.9,-2.2],[-2.7,-2.2]].forEach((n,s)=>e("runner"+s,"runner",s,...n,0)),[[2.9,.3],[-2.3,.9]].forEach((n,s)=>e("komi"+s,"komi",s,...n,0)),e("manager","manager",0,...K.manager,-.6);for(let n of t)this.staff.some(s=>s.id===n.id)||this.staff.push({...n,hx:n.x,hz:n.z,ha:n.a,speed:0,bag:[],path:[],st:"idle",cd:0,job:null,uid:this.uid++});this.buildObstacles()}buildObstacles(){let t=this.obs=[],e=(l,h,f,d)=>t.push([l,h,f,d]),n=K.shop,s=K.garden,r=.15;e(n.x0-r,n.z0-r,n.x1+r,n.z0+r),e(n.x0-r,n.z0,n.x0+r,n.z1),e(n.x1-r,n.z0,n.x1+r,K.gardenGate[0]),e(n.x1-r,K.gardenGate[1],n.x1+r,n.z1),this.has("garden")||e(n.x1-r,K.gardenGate[0],n.x1+r,K.gardenGate[1]),e(n.x0,n.z1-r,-K.doorGap,n.z1+r),e(K.doorGap,n.z1-r,n.x1,n.z1+r),e(n.x1,s.z0-r,s.x1,s.z0+r),e(s.x1-r,s.z0,s.x1+r,s.z1),e(n.x1,s.z1-r,s.x1,s.z1+r);let a=K.counter;e(a.x0,a.z0,a.x1,a.z1),e(K.spits[0].x-.95,-6.6,K.spits[0].x+.95,-5.15),e(K.wraps[0].x-1.15,-6.6,K.wraps[0].x+1.15,-5.2),this.has("spit1")&&e(K.spits[1].x-.95,-6.6,K.spits[1].x+.95,-5.15),this.has("wrap1")&&e(K.wraps[1].x-1.15,-6.6,K.wraps[1].x+1.15,-5.2),this.has("fryer")&&e(-5.4,-3.5,-4.35,-1.9),this.has("fridge")&&e(4.35,-3.4,5.4,-2);for(let l of this.tables)l.own&&e(l.x-1.12,l.z-.42,l.x+1.12,l.z+.42);let o=this.grid=new Uint8Array(xe*es),c=.32;for(let l=0;l<es;l++)for(let h=0;h<xe;h++){let f=Rr+h*Jn,d=Cr+l*Jn;for(let g of t)if(f>g[0]-c&&f<g[2]+c&&d>g[1]-c&&d<g[3]+c){o[l*xe+h]=1;break}}}blocked(t,e){let n=Math.round((t-Rr)/Jn),s=Math.round((e-Cr)/Jn);return n<0||s<0||n>=xe||s>=es||this.grid[s*xe+n]===1}clear(t,e,n,s){let r=Kn(t,e,n,s),a=Math.ceil(r/.12);for(let o=0;o<=a;o++)if(this.blocked(t+(n-t)*o/a,e+(s-e)*o/a))return!1;return!0}freeCell(t,e){let n=Math.round((t-Rr)/Jn),s=Math.round((e-Cr)/Jn);if(n=Math.max(0,Math.min(xe-1,n)),s=Math.max(0,Math.min(es-1,s)),!this.grid[s*xe+n])return s*xe+n;let r=-1,a=1e9;for(let o=1;o<12;o++){for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){if(Math.max(Math.abs(l),Math.abs(c))!==o)continue;let h=n+l,f=s+c;if(h<0||f<0||h>=xe||f>=es||this.grid[f*xe+h])continue;let d=Kn(Rr+h*Jn,Cr+f*Jn,t,e);d<a&&(a=d,r=f*xe+h)}if(r>=0)return r}return s*xe+n}path(t,e,n,s){if(this.clear(t,e,n,s))return[[n,s]];let r=this.freeCell(t,e),a=this.freeCell(n,s),o=xe*es,c=this._gs||(this._gs=new Float32Array(o)),l=this._fr||(this._fr=new Int32Array(o)),h=this._cl||(this._cl=new Uint8Array(o));c.fill(1e9),h.fill(0);let f=a%xe,d=a/xe|0,g=R=>{let w=Math.abs(R%xe-f),y=Math.abs((R/xe|0)-d);return Math.max(w,y)+.414*Math.min(w,y)},x=[[g(r),r]];c[r]=0,l[r]=-1;let u=!1,p=R=>{let w=x.push(R)-1;for(;w;){let y=w-1>>1;if(x[y][0]<=x[w][0])break;[x[y],x[w]]=[x[w],x[y]],w=y}},m=()=>{let R=x[0],w=x.pop();if(x.length){x[0]=w;let y=0;for(;;){let T=y*2+1;if(T>=x.length||(T+1<x.length&&x[T+1][0]<x[T][0]&&T++,x[y][0]<=x[T][0]))break;[x[T],x[y]]=[x[y],x[T]],y=T}}return R};for(;x.length;){let R=m()[1];if(h[R])continue;if(h[R]=1,R===a){u=!0;break}let w=R%xe,y=R/xe|0;for(let T=-1;T<=1;T++)for(let A=-1;A<=1;A++){if(!A&&!T)continue;let b=w+A,I=y+T;if(b<0||I<0||b>=xe||I>=es)continue;let P=I*xe+b;if(this.grid[P]||h[P]||A&&T&&(this.grid[y*xe+b]||this.grid[I*xe+w]))continue;let L=c[R]+(A&&T?1.414:1);L<c[P]&&(c[P]=L,l[P]=R,p([L+g(P),P]))}}if(!u)return[[n,s]];let _=[];for(let R=a;R>=0;R=l[R])_.push([Rr+R%xe*Jn,Cr+(R/xe|0)*Jn]);_.reverse();let E=[],M=0;for(;M<_.length-1;){let R=_.length-1;for(;R>M+1&&!this.clear(_[M][0],_[M][1],_[R][0],_[R][1]);)R--;E.push(_[R]),M=R}return this.blocked(t,e)&&E.unshift(_[0]),E.push([n,s]),E}go(t,e,n){t.gx===e&&t.gz===n&&t.path.length||(t.gx=e,t.gz=n,t.path=this.path(t.x,t.z,e,n))}walk(t,e,n){let s=e*n;for(t.speed=0;s>0&&t.path.length;){let[r,a]=t.path[0],o=Kn(t.x,t.z,r,a);o>.02&&(t.ta=Math.atan2(r-t.x,a-t.z),t.speed=e),o<=s?(t.x=r,t.z=a,s-=o,t.path.shift()):(t.x+=(r-t.x)/o*s,t.z+=(a-t.z)/o*s,s=0)}return t.ta!==void 0&&this.turn(t,t.ta,n*11),!t.path.length}turn(t,e,n){let s=e-t.a;s=Math.atan2(Math.sin(s),Math.cos(s)),t.a+=s*Math.min(1,n)}update(t){if(!this.over){if(this.t+=t,this.rules?.dur&&(this.left-=t)<=0){this.left=0,this.over=!0,this.emit("over");return}this.uPlayer(t),this.uStations(t),this.uCustomers(t),this.uService(t),this.uStaff(t),this.uPaket(t),this.uFlow(t)}}uPlayer(t){let e=this.player,n=this.input,s=Math.hypot(n.x,n.z),r=4.1+this.up.hiz*.38,a=s>.05?n.x/Math.max(1,s)*r:0,o=s>.05?n.z/Math.max(1,s)*r:0,c=1-Math.exp(-t*14);e.vx+=(a-e.vx)*c,e.vz+=(o-e.vz)*c,e.x+=e.vx*t,e.z+=e.vz*t;let l=.3;for(let m=0;m<3;m++)for(let _ of this.obs){let E=Math.max(_[0],Math.min(_[2],e.x)),M=Math.max(_[1],Math.min(_[3],e.z)),R=e.x-E,w=e.z-M,y=Math.hypot(R,w);if(!(y>=l))if(y>1e-4)e.x=E+R/y*l,e.z=M+w/y*l;else{let T=[[e.x-_[0]+l,-1,0],[_[2]-e.x+l,1,0],[e.z-_[1]+l,0,-1],[_[3]-e.z+l,0,1]].sort((A,b)=>A[0]-b[0])[0];e.x+=T[1]*T[0],e.z+=T[2]*T[0]}}e.x=Math.max(-5,Math.min(12.7,e.x)),e.z=Math.max(-6.2,Math.min(7.2,e.z)),e.speed=Math.hypot(e.vx,e.vz),e.speed>.4&&this.turn(e,Math.atan2(e.vx,e.vz),t*14),e.cd-=t,e.act="";let h=(m,_)=>Kn(e.x,e.z,m[0],m[1])<_,f=null,d=1,g=(m,_,E=!0)=>{if(!E)return;let M=Kn(e.x,e.z,_[0],_[1]);M<d&&(d=M,f=m)};g("spit0",K.spits[0].zone),g("spit1",K.spits[1].zone,this.has("spit1")),g("wrap0",K.wraps[0].zone),g("wrap1",K.wraps[1].zone,this.has("wrap1")),g("fryer",K.fryer.zone,this.has("fryer")),g("fridge",K.fridge.zone,this.has("fridge")),g("kasa",K.kasa.zone),g("paket",K.paket.zone,this.has("paket"));let x=null;for(let m of this.openPads())Math.max(Math.abs(e.x-m.at[0]),Math.abs(e.z-m.at[1]))<.75&&(!f||Kn(e.x,e.z,m.at[0],m.at[1])<d)&&(x=m);if(e.pad=x,x&&(f=null),e.zone=f,x&&e.speed<.6&&this.money>0){let m=this.padCost(x),_=m-(this.paid[x.id]||0),E=Math.min(this.money,_,Math.max(m/1.3,60)*t);this.money-=E,this.paid[x.id]=(this.paid[x.id]||0)+E,e.act="pay",m-this.paid[x.id]<.5&&this.buy(x)}h(K.cash.zone,.95)&&this.cash>.5&&this.collect(e,t),f&&this.interact(e,f);let u=null,p=1.75;for(let m of this.tables)if(m.own){for(let _ of m.seats)if(_.dirty){let E=Kn(e.x,e.z,_.x,_.z);E<p&&(p=E,u=_)}}u?(this.cleanT+=t,e.act=e.act||"clean",this.cleanT>.22&&(this.cleanT=0,this.clean(u,e))):this.cleanT=0}collect(t){let e=Math.floor(this.cash);this.cash-=e,this.money+=e,this.emit("collect",{n:e,x:K.cash.zone[0],z:K.cash.zone[1]}),this.step===3&&this.next()}clean(t,e){t.dirty=!1,t.claim=null;let n=t.tip;t.tip=0,this.money+=n,this.earned+=n,this.track("clean",1),this.point("earn",n),this.emit("clean",{x:t.x,z:t.z,n,me:!!e.player})}buy(t){this.own.add(t.id),delete this.paid[t.id],this.applyOwn(),this.emit("build",{id:t.id,name:t.name,x:t.at[0],z:t.at[1],staff:t.staff}),this.step===4&&this.next(),this.complete&&this.emit("complete")}upgrade(t){let e=Ir.find(s=>s.id===t),n=this.upCost(e);return this.up[t]>=e.max||this.money<n?!1:(this.money-=n,this.up[t]++,this.emit("upgrade",{id:t}),!0)}room(t){if(t==="et"){let e=0;for(let n of this.wraps)(n.i===0||this.has("wrap1"))&&(e+=n.inCap-n.in);return e-this.carried("et")}return ts-this.stock[t]-this.carried(t)}take(t,e,n,s){let r=t.player?this.capacity:(t.role==="runner"?3:4)+(this.up.ekip>>1);if(t.bag.length>=r||e[s]<=0)return!1;let a=t.player&&this.paket.on&&this.paket.need[n]?this.paket.need[n]:0;return this.room(n)+a<=0?!1:(e[s]--,t.bag.push(n),!0)}drop(t,e){let n=t.bag.lastIndexOf(e);return n<0?!1:(t.bag.splice(n,1),!0)}reserved(t,e){let n=this.paket;if(!t.player||!n.on||!(n.need[e]>0))return!1;let s=0;for(let r of t.bag)r===e&&s++;return s<=n.need[e]}interact(t,e){let n=e.slice(0,-1),s=+e.slice(-1),r=t.player?"p":t.uid;if(n==="spit"){let a=this.spits[s];t.player&&(a.busy=1,t.act="carve"),t.cd<=0&&this.take(t,a,"et","tray")&&(t.cd=.09,this.emit("move",{type:"et",from:e,to:r}));return}if(n==="wrap"){let a=this.wraps[s];if(t.player&&a.in>0&&(a.busy=1,t.act="wrap"),t.cd>0)return;a.in<a.inCap&&this.drop(t,"et")?(a.in++,t.cd=.08,this.emit("move",{type:"et",from:r,to:e})):this.take(t,a,"durum","out")&&(t.cd=.09,this.emit("move",{type:"durum",from:e,to:r}));return}if(!(t.cd>0)){if(e==="fryer"&&this.take(t,this.fryer,"patates","tray")&&(t.cd=.1,this.emit("move",{type:"patates",from:e,to:r})),e==="fridge"&&this.take(t,this.fridge,"ayran","tray")&&(t.cd=.1,this.emit("move",{type:"ayran",from:e,to:r})),e==="kasa"){for(let a of["durum","patates","ayran"])if(this.stock[a]<ts&&!this.reserved(t,a)&&this.drop(t,a)){this.rules?.k!=="paket"&&this.stock[a]++,t.cd=.08,this.emit("move",{type:a,from:r,to:"kasa"});break}}if(e==="paket"&&this.paket.on&&this.paket.ready){for(let a in this.paket.need)if(this.paket.need[a]>0&&this.drop(t,a)){this.paket.need[a]--,t.cd=.1,this.emit("move",{type:a,from:r,to:"paket"});break}}}}uStations(t){this.spits.forEach((n,s)=>{if(s&&!this.has("spit1"))return;if(n.swap>0){n.swap-=t,n.swap<=0&&(n.left=60),n.busy=0;return}n.gold>0?n.gold-=t:this.step>=5&&(n.goldNext-=t)<=0&&(n.gold=this.rules?.altin?7:8,n.goldNext=this.rules?.altin?this.rand(7,12):this.rand(38,60),this.emit("gold",{i:s}));let r=1+this.up.ates*.16,a=0;if(n.busy&&(a+=1.5),this.atWork("carver"+s)&&(a+=.62*this.mulOf("carver"+s)),n.working=a>0&&n.tray<n.cap,n.working&&(n.prog+=a*r*t,n.prog>=1)){n.prog=0;let o=Math.min(n.cap-n.tray,n.gold>0?2:1);n.tray+=o,n.left-=o,this.emit("cut",{i:s,gold:n.gold>0,me:n.busy}),n.gold>0&&n.busy&&(this.track("gold",o),this.point("gold",o)),n.left<=0&&(n.swap=1.6,this.emit("swap",{i:s}))}n.busy=0}),this.wraps.forEach((n,s)=>{if(s&&!this.has("wrap1"))return;let r=0;n.busy&&(r+=1.45),this.atWork("wrapper"+s)&&(r+=.62*this.mulOf("wrapper"+s)),n.working=r>0&&n.in>0&&n.out<n.cap,n.working&&(n.prog+=r*(1+this.up.el*.16)*t,n.prog>=1&&(n.prog=0,n.in--,n.out++,this.emit("wrap",{i:s,me:n.busy}))),n.busy=0});let e=(n,s,r,a)=>{this.has(s)&&n.tray<n.cap&&(n.prog+=r*t,n.prog>=1&&(n.prog=0,n.tray++,this.emit(a)))};e(this.fryer,"fryer",.42*(1+this.up.ates*.1),"fry"),e(this.fridge,"fridge",.6*(1+this.up.ekip*.08),"cold")}point(t,e,n){let s=this.rules;!s||s.k!==t&&!(s.k==="dayan"&&t==="serve")||(this.score=n?Math.max(this.score,e):this.score+e)}spawnRegular(){let t=o=>!o.o||(o.o.patates?this.has("fryer"):1)&&(o.o.ayran?this.has("fridge"):1),e=ji.filter(t),n=e.filter(o=>!this.reg[o.k]),s=(n.length&&this.rng()<.6?n:e)[this.rng()*(n.length&&this.rng()<.6?n.length:e.length)|0]||e[0],r=s.o?{...s.o}:{durum:1+(this.rng()*3|0),...this.has("fryer")&&this.rng()<.6?{patates:1+(this.rng()*2|0)}:{},...this.has("fridge")&&this.rng()<.6?{ayran:1+(this.rng()*2|0)}:{}},a=this.addCust(r,s.p);return a.reg=s.k,a.x_=s.x,this.emit("regular",{reg:s.k,uid:a.uid}),a}addCust(t,e){let n=this.rng()<.5?-1:1,s={uid:this.uid++,look:this.rng()*24|0,x:n*this.rand(13,17),z:this.rand(7.3,8.4),a:0,path:[],st:"queue",need:t,order:{...t},max:e,pat:e,speed:0};return this.cust.push(s),this.queue.push(s),s}spawn(){let t=this.rules,e=t?-1:this.place;if(!t&&this.step>=5&&this.has("cashier")&&this.regNext<=0){this.regNext=this.rand(50,85),this.spawnRegular();return}if(t){let a={durum:this.rng()<t.buyuk?2:1};t.k==="dayan"&&(a.durum+=(this.rng()<this.t/150?1:0)+(this.rng()<(this.t-120)/240?1:0)),this.has("fryer")&&this.rng()<.5&&(a.patates=1),this.has("fridge")&&this.rng()<.6&&(a.ayran=1);let o=t.k==="dayan"?Math.max(.3,1-this.t/(t.rampa?420:340)):1;this.addCust(a,t.pat*o);return}let n=this.step>=5&&this.served>25&&this.rng()<.05,s={durum:this.step<5?1:this.rng()<.28+this.up.nam*.03?2:1};e===2&&this.rng()<.45&&s.durum++,this.has("fryer")&&this.rng()<(e===2?.65:.5)&&(s.patates=1),this.has("fridge")&&this.rng()<(e===1?.95:.6)&&(s.ayran=e===1&&this.rng()<.4?2:1),n&&(s.durum=2);let r=this.addCust(s,n?20:e===5?17:26-Math.max(0,e));r.vip=n}uCustomers(t){this.rules||(this.regNext-=t);let e=this.own.size,n=this.step<5?3:8;(!this.rules||this.rules.every)&&(this.spawnT-=t*(this.rush>0?2.6:1)),this.spawnT<=0&&this.queue.length<n&&(this.spawn(),this.spawnT=Math.max(1.05,(5.4-e*.13)*Math.pow(.89,this.up.nam)*(this.place===5?.75:1))*this.rand(.75,1.25),this.rules&&(this.spawnT=Math.max(.6,this.rules.every*(this.rules.k==="dayan"?Math.max(.2,1-this.t/(this.rules.rampa?300:240)):1-.25*Math.min(1,this.t/100)))*this.rand(.85,1.15))),this.queue.forEach((s,r)=>{let[a,o]=Lp(r);(s.gx!==a||s.gz!==o)&&this.go(s,a,o)});for(let s of this.cust){let r=s.st==="queue"?2.9:2.5;if(s.st==="eat"){if(s.speed=0,this.turn(s,s.seat.side<0?Math.PI/2:-Math.PI/2,t*10),s.t-=t,s.t<=0){let o=s.seat;o.cust=null,o.dirty=!0,o.tip=Math.round(this.priceMul*this.rand(3,7)*(s.vip?4:1)),s.seat=null,this.leave(s)}continue}let a=this.walk(s,r,t);a&&s.st==="queue"&&this.turn(s,Math.PI,t*10),a&&s.st==="seat"&&(s.st="eat",s.t=this.rand(7,11),s.x=s.seat.x,s.z=s.seat.z),a&&s.st==="leave"&&(s.dead=!0)}this.cust=this.cust.filter(s=>!s.dead)}leave(t){t.st="leave";let e=this.rng()<.5?-1:1;t.path=[];let n=this.path(t.x,t.z,1.5,5.8);t.path=n.concat([[e*17,this.rand(7.3,8.6)]]),t.gx=t.gz=null}uService(t){let e=this.queue[0];if(this.serveCd-=t,!e||e.path.length)return;if(e.ready=!0,this.step>=5&&(e.pat-=t),(this.has("cashier")||this.player.zone==="kasa")&&this.serveCd<=0){for(let s of["durum","patates","ayran"])if(e.need[s]>0&&this.stock[s]>0){this.stock[s]--,e.need[s]--,this.serveCd=this.crew.cashier?.t==="seri"?.11:.16,this.emit("move",{type:s,from:"kasa",to:"c"+e.uid});break}if(!Object.values(e.need).some(s=>s>0)){let s=e.pat>e.max*.45;this.combo=s?this.combo+1:0,this.best=Math.max(this.best,this.combo);let r=0;for(let o in e.order)r+=Fu[o]*e.order[o];if(r=Math.round(r*this.priceMul*(1+Math.min(20,this.combo)*.02)*(e.vip?3:1)*(e.x_||1)),this.cash+=r,this.earned+=r,this.served++,this.serveCd=.35,this.queue.shift(),this.track("serve",1),s?this.track("combo",1):this.miss(),this.point("serve",1),this.point("earn",r),this.point("combo",this.combo,!0),e.reg){let o=Ji.filter(l=>(this.reg[e.reg]||0)>=l).length;this.reg[e.reg]=(this.reg[e.reg]||0)+1;let c=Ji.filter(l=>this.reg[e.reg]>=l).length;if(c>o){let l=Math.round(150*c*this.mult);this.money+=l,this.emit("heart",{reg:e.reg,l:c,g:l})}}this.emit("pay",{n:r,x:e.x,z:e.z,combo:this.combo,vip:e.vip,uid:e.uid}),this.step===2&&this.next();let a=[];for(let o of this.tables)if(o.own)for(let c of o.seats)!c.cust&&!c.dirty&&a.push(c);if(e.hold=!0,a.length&&this.rng()<.8){let o=a[this.rng()*a.length|0];o.cust=e,e.seat=o,e.st="seat",this.go(e,o.x,o.z)}else e.bagged=!0,this.leave(e);return}}if(this.rules?.k==="dayan")for(let s=1;s<Math.min(5,this.queue.length);s++){let r=this.queue[s];if(r.pat-=t*.55,r.pat<=0){this.queue.splice(s,1),this.walkout(r);return}}e.pat<=0&&(this.queue.shift(),this.walkout(e))}walkout(t){t.angry=!0,this.lost++,this.miss(),this.rules?.can&&--this.lives<=0&&(this.over=!0,this.emit("over")),this.combo>2&&this.emit("comboLost"),this.combo=0,this.emit("lost",{x:t.x,z:t.z,uid:t.uid}),this.leave(t)}uStaff(t){for(let e of this.staff){let n=2.7*this.mulOf(e.id);if(e.cd-=t,e.role==="manager"){this.turn(e,-.6,t*8),this.cash>1&&(this.mgrT-=t)<=0&&(this.mgrT=1.2,this.collect(e));continue}if(e.role==="komi"){this.uKomi(e,n,t);continue}if(e.role==="carver"||e.role==="wrapper"){this.uMaker(e,n,t);continue}if(e.role!=="runner"){e.speed=0;continue}if(e.st==="idle"){let s=[],r=l=>this.staff.some(h=>h!==e&&h.st==="fetch"&&h.job?.src===l),a=(l,h,f,d,g,x)=>{h[f]>0&&g>0&&!r(l)&&s.push({src:l,st:h,key:f,type:d,score:(1-x)*10+Math.min(h[f],4)-Kn(e.x,e.z,...this.zoneOf(l))*.3})},o=this.has("wrap1")?16:8,c=this.wraps[0].in+this.wraps[1].in;for(let l of this.spits)a("spit"+l.i,l,"tray","et",this.room("et"),c/o);for(let l of this.wraps)a("wrap"+l.i,l,"out","durum",this.room("durum"),this.stock.durum/ts-.15);if(a("fryer",this.fryer,"tray","patates",this.room("patates"),this.stock.patates/ts+.1),a("fridge",this.fridge,"tray","ayran",this.room("ayran"),this.stock.ayran/ts+.1),s.sort((l,h)=>h.score-l.score),s[0])e.job=s[0],e.st="fetch",e.wait=0;else{this.go(e,e.hx,e.hz),this.walk(e,n,t)&&this.turn(e,0,t*6);continue}}if(e.st==="fetch"){let s=this.zoneOf(e.job.src);if(this.go(e,s[0],s[1]),this.walk(e,n,t)){e.wait+=t;let r=e.bag.length;this.turn(e,Math.PI,t*8),e.cd<=0&&this.take(e,e.job.st,e.job.type,e.job.key)&&(e.cd=.12,this.emit("move",{type:e.job.type,from:e.job.src,to:e.uid}));let a=3+(this.up.ekip>>1);(e.bag.length>=a||this.room(e.job.type)<=0||e.wait>(e.bag.length?1.2:.5))&&(e.bag.length?(e.st="bring",e.wait=0,e.dst=this.dstFor(e.job.type)):(e.st="idle",e.job=null))}continue}if(e.st==="bring"){let s=this.zoneOf(e.dst);if(this.go(e,s[0],s[1]),this.walk(e,n,t)){if(this.turn(e,e.dst==="kasa"?0:Math.PI,t*8),e.cd<=0&&e.bag.length){let r=e.bag[e.bag.length-1];if(e.dst==="kasa")this.stock[r]<ts&&(this.drop(e,r),this.stock[r]++,e.cd=.1,this.emit("move",{type:r,from:e.uid,to:"kasa"}));else{let a=this.wraps[+e.dst.slice(-1)];a.in<a.inCap?(this.drop(e,r),a.in++,e.cd=.1,this.emit("move",{type:r,from:e.uid,to:e.dst})):e.dst=this.dstFor("et")}}e.bag.length||(e.st="idle",e.job=null)}}}}atWork(t){let e=this.staff.find(n=>n.id===t);return!!e&&e.st==="idle"}uMaker(t,e,n){let s=t.role==="carver",r=s?"et":"durum",a=s?this.spits[t.i]:this.wraps[t.i],o=s?"tray":"out",c=this.has("runner0");if(t.st==="idle"){t.speed=0,this.turn(t,t.ha,n*10);let l=a[o],h=this.room(r),f=s?Math.min(...this.wraps.filter(g=>!g.i||this.has("wrap1")).map(g=>g.in))<=3:this.stock.durum<=8,d=c?l>=a.cap-1:s?l>=3:l>=3||l>0&&a.in===0;t.wait=d&&f&&h>0?(t.wait||0)+n:0,t.wait>.25&&(t.st="load",t.wait=0);return}if(t.st==="load"){if(t.speed=0,t.wait+=n,t.cd>0)return;if(t.bag.length<4&&this.take(t,a,r,o)){t.cd=.1,this.emit("move",{type:r,from:(s?"spit":"wrap")+t.i,to:t.uid});return}t.bag.length?(t.st="bring",t.dst=this.dstFor(r)):t.st="idle";return}if(t.st==="bring"){let l=this.zoneOf(t.dst);if(this.go(t,l[0],l[1]),!this.walk(t,e,n))return;if(this.turn(t,t.dst==="kasa"?0:Math.PI,n*8),t.cd<=0&&t.bag.length)if(t.dst==="kasa")this.stock.durum<ts&&(this.drop(t,r),this.stock.durum++,t.cd=.1,this.emit("move",{type:r,from:t.uid,to:"kasa"}));else{let h=this.wraps[+t.dst.slice(-1)];h.in<h.inCap?(this.drop(t,r),h.in++,t.cd=.1,this.emit("move",{type:r,from:t.uid,to:t.dst})):t.dst=this.dstFor("et")}t.bag.length||(t.st="home");return}this.go(t,t.hx,t.hz),this.walk(t,e,n)&&(t.st="idle",t.wait=0,t.ta=void 0)}dstFor(t){return t!=="et"?"kasa":this.has("wrap1")&&this.wraps[1].in<this.wraps[0].in?"wrap1":"wrap0"}zoneOf(t){if(t==="kasa")return K.kasa.zone;let e=t.slice(0,-1);return e==="spit"?K.spits[+t.slice(-1)].zone:e==="wrap"?K.wraps[+t.slice(-1)].zone:K[t].zone}uKomi(t,e,n){if(t.seat&&!t.seat.dirty&&(t.seat=null,t.wait=0),!t.seat){let s=null,r=1e9;for(let a of this.tables)if(a.own){for(let o of a.seats)if(o.dirty&&!o.claim){let c=Kn(t.x,t.z,o.x,o.z);c<r&&(r=c,s=o)}}s&&(s.claim=t.uid,t.seat=s,t.wait=0,t.tx=s.x,t.tz=s.z+.78)}t.seat?(this.go(t,t.tx,t.tz),t.busy=!1,this.walk(t,e,n)&&(this.turn(t,Math.PI,n*10),t.busy=!0,t.wait+=n*this.mulOf(t.id),t.wait>.9&&(this.clean(t.seat,t),t.seat=null))):(t.busy=!1,this.go(t,t.hx,t.hz),this.walk(t,e,n)&&this.turn(t,0,n*6))}uPaket(t){let e=this.paket;if(this.has("paket")){if(!e.on){if(e.x+=(0-e.x)*Math.min(1,t*2),(e.next-=t)<=0){e.on=!0,e.ready=!1,e.arr=0,e.need={durum:2+(this.rng()*3|0)},this.has("fryer")&&(e.need.patates=1+(this.rng()*2|0)),this.has("fridge")&&(e.need.ayran=1+(this.rng()*2|0)),e.order={...e.need},e.total=0;for(let n in e.need)e.total+=Fu[n]*e.need[n];e.total=Math.round(e.total*this.priceMul*(this.place===4&&!this.rules?3:2.2)),e.t=e.max,this.emit("rider")}return}e.x+=(1-e.x)*Math.min(1,t*2.4),e.x>.97&&(e.ready=!0),e.ready&&(e.t-=t,Object.values(e.need).some(n=>n>0)?e.t<=0&&(this.emit("paketLost"),e.on=!1,e.next=this.rules?1.5:this.rand(25,40)):(this.money+=e.total,this.earned+=e.total,this.track("paket",1),this.point("paket",1),this.point("earn",e.total),this.emit("paket",{n:e.total}),e.on=!1,e.next=this.rules?.kurye?1.5:this.place===4?this.rand(12,20):this.rand(28,45)))}}next(){this.step++,this.emit("step",{step:this.step}),this.step>=5&&!this.mission&&this.newMission()}newMission(){let t=this.missionNo,e=["serve","combo","clean","gold"];this.has("paket")&&e.push("paket");let n=e[t%e.length],s=1+t*.12,r={serve:Math.round(10*s),combo:Math.min(40,Math.round(6*s)),clean:Math.round(6*s),gold:Math.round(6*s),paket:1+Math.min(4,t/6|0)}[n];this.mission={k:n,goal:r,cur:0,prize:Math.round((60+70*t)*this.mult/10)*10}}track(t,e,n){let s=this.mission;!s||s.k!==t||s.done||(s.cur=n?Math.max(s.cur,e):s.cur+e,s.cur>=s.goal&&(s.cur=s.goal,s.done=!0,this.emit("missionDone",{prize:s.prize})))}miss(){let t=this.mission;t&&t.k==="combo"&&!t.done&&(t.cur=0)}claim(){let t=this.mission;return t?.done?(this.money+=t.prize,this.missionNo++,this.mission=null,this.newMission(),this.emit("claim",{n:t.prize}),t.prize):0}uFlow(t){if(this.step===0&&this.player.bag.length>=2?this.next():this.step===1&&this.player.bag.includes("durum")&&this.next(),this.rush>0?(this.rush-=t,this.rush<=0&&(this.rush=0,this.emit("rushEnd"))):!this.rules&&this.has("cashier")&&(this.rushNext-=t)<=0&&(this.rush=26,this.rushNext=this.place===3?this.rand(60,90):this.rand(150,210),this.emit("rush")),this._re=this._re??this.earned,this._rt=(this._rt||0)+t,this._rt>=20){let e=(this.earned-this._re)/this._rt;this.rate=this.rate?this.rate*.7+e*.3:e,this._re=this.earned,this._rt=0}}offline(t){return!(t>0)||!(this.has("cashier")&&this.has("carver0")&&this.has("wrapper0"))?0:Math.floor(Math.min(t,7200)*this.rate*.3)}target(){if(this.step===0)return K.spits[0].zone;if(this.step===1)return K.wraps[0].zone;if(this.step===2)return this.player.bag.includes("durum")||this.stock.durum?K.kasa.zone:this.player.bag.includes("et")||this.wraps[0].in||this.wraps[0].out?K.wraps[0].zone:K.spits[0].zone;if(this.step===3)return this.cash>0?K.cash.zone:null;let e=this.openPads().find(n=>this.money>=this.padCost(n)-(this.paid[n.id]||0));return e?e.at:this.step===4&&this.cash>10?K.cash.zone:null}nextBranch(){let t=this.save();return t.branch++,t.own=[],t.crew={},t.paid={},t.money=Math.round(300*Math.pow(2.4,t.branch)),t.cash=0,t.rate=0,t.step=5,t.mission=null,t}};var yf=0,th=1,vf=2;var eh=0,Fi=1,Mf=2,ki=3,Oi=0,We=1,ai=2,ds=0,cr=1,nh=2,ih=3,sh=4,bf=5;var ps=100,Sf=101,wf=102,Tf=103,Af=104,Ef=200,Rf=201,Cf=202,If=203,rh=204,ah=205,Pf=206,Lf=207,Df=208,Nf=209,Uf=210,Ff=211,kf=212,Of=213,Bf=214,So=0,wo=1,To=2,qs=3,Ao=4,Eo=5,Ro=6,Co=7,nl=0,zf=1,Gf=2,Rn=0,oh=1,lh=2,ch=3,hh=4,uh=5,fh=6,dh=7;var ph=300,Si=301,Bi=302,ua=303,fa=304,Ys=1e3,ti=1001,Io=1002,Te=1003,il=1004;var mh=1005;var tn=1006,Vf=1007;var ms=1008;var cn=1009,gh=1010,xh=1011,hr=1012,sl=1013,Gn=1014,sn=1015,Vn=1016,rl=1017,al=1018,gs=1020,_h=35902,yh=35899,vh=1021,Mh=1022,Hn=1023,ni=1026,oi=1027,ol=1028,ll=1029,zi=1030,cl=1031;var hl=1033,da=33776,pa=33777,ma=33778,ga=33779,ul=35840,fl=35841,dl=35842,pl=35843,ml=36196,gl=37492,xl=37496,_l=37488,yl=37489,xa=37490,vl=37491,Ml=37808,bl=37809,Sl=37810,wl=37811,Tl=37812,Al=37813,El=37814,Rl=37815,Cl=37816,Il=37817,Pl=37818,Ll=37819,Dl=37820,Nl=37821,Ul=36492,Fl=36494,kl=36495,Ol=36283,Bl=36284,_a=36285,zl=36286;var Vr=2300,Po=2301,Mo=2302,qc=2303,Yc=2400,$c=2401,Zc=2402;var Hf=3200;var ya=0,Wf=1,wi="",ze="srgb",Hr="srgb-linear",Wr="linear",le="srgb";var bo=7680;var Xf=519,qf=512,Yf=513,$f=514,bh=515,Zf=516,Kf=517,Sh=518,wh=519,Th=35044;var Ah="300 es",wn=2e3,$s=2001;function Np(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Up.Float16Array=Float16Array);function Fp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){let i=Xr("canvas");return i.style.display="block",i}var ku={},Zs=null;function qr(...i){let t="THREE."+i.shift();Zs?Zs("log",t,...i):console.log(t,...i)}function jf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=jf(i);let t="THREE."+i.shift();if(Zs)Zs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=jf(i);let t="THREE."+i.shift();if(Zs)Zs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ei(...i){let t=i.join(" ");t in ku||(ku[t]=!0,Nt(...i))}function Qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var td={[So]:So,[To]:Ro,[Ao]:Ao,[qs]:Eo,[wo]:wo,[Ro]:To,[Co]:Co,[Eo]:qs},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vc=Math.PI/180,Lo=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function kp(i,t){return(i%t+t)%t}function Mc(i,t,e){return(1-e)*i+e*t}function Gl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ed(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ph=class Ph{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ph.prototype.isVector2=!0;var Ct=Ph,Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],g=r[a+1],x=r[a+2],u=r[a+3];if(f!==u||c!==d||l!==g||h!==x){let p=c*d+l*g+h*x+f*u;p<0&&(d=-d,g=-g,x=-x,u=-u,p=-p);let m=1-o;if(p<.9995){let _=Math.acos(p),E=Math.sin(_);m=Math.sin(m*_)/E,o=Math.sin(o*_)/E,c=c*m+d*o,l=l*m+g*o,h=h*m+x*o,f=f*m+u*o}else{c=c*m+d*o,l=l*m+g*o,h=h*m+x*o,f=f*m+u*o;let _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],d=r[a+1],g=r[a+2],x=r[a+3];return t[e]=o*x+h*f+c*g-l*d,t[e+1]=c*x+h*d+l*f-o*g,t[e+2]=l*x+h*g+o*d-c*f,t[e+3]=h*x-o*f-c*d-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),d=c(n/2),g=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*g*x,this._y=l*g*f-d*h*x,this._z=l*h*x+d*g*f,this._w=l*h*f-d*g*x;break;case"YXZ":this._x=d*h*f+l*g*x,this._y=l*g*f-d*h*x,this._z=l*h*x-d*g*f,this._w=l*h*f+d*g*x;break;case"ZXY":this._x=d*h*f-l*g*x,this._y=l*g*f+d*h*x,this._z=l*h*x+d*g*f,this._w=l*h*f-d*g*x;break;case"ZYX":this._x=d*h*f-l*g*x,this._y=l*g*f+d*h*x,this._z=l*h*x-d*g*f,this._w=l*h*f+d*g*x;break;case"YZX":this._x=d*h*f+l*g*x,this._y=l*g*f+d*h*x,this._z=l*h*x-d*g*f,this._w=l*h*f-d*g*x;break;case"XZY":this._x=d*h*f-l*g*x,this._y=l*g*f-d*h*x,this._z=l*h*x+d*g*f,this._w=l*h*f+d*g*x;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(h-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+l)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-l)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lh=class Lh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lh.prototype.isVector3=!0;var F=Lh,bc=new F,Ou=new Tn,Dh=class Dh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],g=n[5],x=n[8],u=s[0],p=s[3],m=s[6],_=s[1],E=s[4],M=s[7],R=s[2],w=s[5],y=s[8];return r[0]=a*u+o*_+c*R,r[3]=a*p+o*E+c*w,r[6]=a*m+o*M+c*y,r[1]=l*u+h*_+f*R,r[4]=l*p+h*E+f*w,r[7]=l*m+h*M+f*y,r[2]=d*u+g*_+x*R,r[5]=d*p+g*E+x*w,r[8]=d*m+g*M+x*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,d=o*c-h*r,g=l*r-a*c,x=e*f+n*d+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let u=1/x;return t[0]=f*u,t[1]=(s*l-h*n)*u,t[2]=(o*n-s*a)*u,t[3]=d*u,t[4]=(h*e-s*c)*u,t[5]=(s*r-o*e)*u,t[6]=g*u,t[7]=(n*c-l*e)*u,t[8]=(a*e-n*r)*u,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(t,e)),this}rotate(t){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-t)),this}translate(t,e){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dh.prototype.isMatrix3=!0;var Vt=Dh,Sc=new Vt,Bu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let i={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hr]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:Bu,fromXYZ:zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Bu,fromXYZ:zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var ee=Op();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,Do=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Xr("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bp=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wc(s[a].image)):r.push(wc(s[a]))}else r=wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var zp=0,Tc=new F,en=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=tn,a=ms,o=Hn,c=cn,l=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=xs(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ys:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ys:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=ph;en.DEFAULT_ANISOTROPY=1;var Nh=class Nh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],g=c[5],x=c[9],u=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-u)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+u)<.1&&Math.abs(x+p)<.1&&Math.abs(l+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,M=(g+1)/2,R=(m+1)/2,w=(h+d)/4,y=(f+u)/4,T=(x+p)/4;return E>M&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=y/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=T/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=y/r,s=T/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-x)*(p-x)+(f-u)*(f-u)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-x)/_,this.y=(f-u)/_,this.z=(d-h)/_,this.w=Math.acos((l+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nh.prototype.isVector4=!0;var de=Nh,No=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends No{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yr=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var el=class el{constructor(t,e,n,s,r,a,o,c,l,h,f,d,g,x,u,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,d,g,x,u,p)}set(t,e,n,s,r,a,o,c,l,h,f,d,g,x,u,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=g,m[7]=x,m[11]=u,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new el().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,g=a*f,x=o*h,u=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=g+x*l,e[5]=d-u*l,e[9]=-o*c,e[2]=u-d*l,e[6]=x+g*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,g=c*f,x=l*h,u=l*f;e[0]=d+u*o,e[4]=x*o-g,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=g*o-x,e[6]=u+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,g=c*f,x=l*h,u=l*f;e[0]=d-u*o,e[4]=-a*f,e[8]=x+g*o,e[1]=g+x*o,e[5]=a*h,e[9]=u-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,g=a*f,x=o*h,u=o*f;e[0]=c*h,e[4]=x*l-g,e[8]=d*l+u,e[1]=c*f,e[5]=u*l+d,e[9]=g*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,g=a*l,x=o*c,u=o*l;e[0]=c*h,e[4]=u-d*f,e[8]=x*f+g,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=g*f+x,e[10]=d-u*f}else if(t.order==="XZY"){let d=a*c,g=a*l,x=o*c,u=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+u,e[5]=a*h,e[9]=g*f-x,e[2]=x*f-g,e[6]=o*h,e[10]=u*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Vp)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ri.crossVectors(n,dn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ri.crossVectors(n,dn)),Ri.normalize(),Ha.crossVectors(dn,Ri),s[0]=Ri.x,s[4]=Ha.x,s[8]=dn.x,s[1]=Ri.y,s[5]=Ha.y,s[9]=dn.y,s[2]=Ri.z,s[6]=Ha.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],g=n[13],x=n[2],u=n[6],p=n[10],m=n[14],_=n[3],E=n[7],M=n[11],R=n[15],w=s[0],y=s[4],T=s[8],A=s[12],b=s[1],I=s[5],P=s[9],L=s[13],U=s[2],V=s[6],Y=s[10],H=s[14],Q=s[3],X=s[7],tt=s[11],vt=s[15];return r[0]=a*w+o*b+c*U+l*Q,r[4]=a*y+o*I+c*V+l*X,r[8]=a*T+o*P+c*Y+l*tt,r[12]=a*A+o*L+c*H+l*vt,r[1]=h*w+f*b+d*U+g*Q,r[5]=h*y+f*I+d*V+g*X,r[9]=h*T+f*P+d*Y+g*tt,r[13]=h*A+f*L+d*H+g*vt,r[2]=x*w+u*b+p*U+m*Q,r[6]=x*y+u*I+p*V+m*X,r[10]=x*T+u*P+p*Y+m*tt,r[14]=x*A+u*L+p*H+m*vt,r[3]=_*w+E*b+M*U+R*Q,r[7]=_*y+E*I+M*V+R*X,r[11]=_*T+E*P+M*Y+R*tt,r[15]=_*A+E*L+M*H+R*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],g=t[14],x=t[3],u=t[7],p=t[11],m=t[15],_=c*g-l*d,E=o*g-l*f,M=o*d-c*f,R=a*g-l*h,w=a*d-c*h,y=a*f-o*h;return e*(u*_-p*E+m*M)-n*(x*_-p*R+m*w)+s*(x*E-u*R+m*y)-r*(x*M-u*w+p*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],g=t[11],x=t[12],u=t[13],p=t[14],m=t[15],_=e*o-n*a,E=e*c-s*a,M=e*l-r*a,R=n*c-s*o,w=n*l-r*o,y=s*l-r*c,T=h*u-f*x,A=h*p-d*x,b=h*m-g*x,I=f*p-d*u,P=f*m-g*u,L=d*m-g*p,U=_*L-E*P+M*I+R*b-w*A+y*T;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return t[0]=(o*L-c*P+l*I)*V,t[1]=(s*P-n*L-r*I)*V,t[2]=(u*y-p*w+m*R)*V,t[3]=(d*w-f*y-g*R)*V,t[4]=(c*b-a*L-l*A)*V,t[5]=(e*L-s*b+r*A)*V,t[6]=(p*M-x*y-m*E)*V,t[7]=(h*y-d*M+g*E)*V,t[8]=(a*P-o*b+l*T)*V,t[9]=(n*b-e*P-r*T)*V,t[10]=(x*w-u*M+m*_)*V,t[11]=(f*M-h*w-g*_)*V,t[12]=(o*A-a*I-c*T)*V,t[13]=(e*I-n*A+s*T)*V,t[14]=(u*E-x*R-p*_)*V,t[15]=(h*R-f*E+d*_)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,d=r*l,g=r*h,x=r*f,u=a*h,p=a*f,m=o*f,_=c*l,E=c*h,M=c*f,R=n.x,w=n.y,y=n.z;return s[0]=(1-(u+m))*R,s[1]=(g+M)*R,s[2]=(x-E)*R,s[3]=0,s[4]=(g-M)*w,s[5]=(1-(d+m))*w,s[6]=(p+_)*w,s[7]=0,s[8]=(x+E)*y,s[9]=(p-_)*y,s[10]=(1-(d+u))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),c=Rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let l=1/a,h=1/o,f=1/c;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,e.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=wn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),g=(n+s)/(n-s),x,u;if(c)x=r/(a-r),u=a*r/(a-r);else if(o===wn)x=-(a+r)/(a-r),u=-2*a*r/(a-r);else if(o===$s)x=-a/(a-r),u=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=u,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),g=-(n+s)/(n-s),x,u;if(c)x=1/(a-r),u=a/(a-r);else if(o===wn)x=-2/(a-r),u=-(a+r)/(a-r);else if(o===$s)x=-1/(a-r),u=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=u,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};el.prototype.isMatrix4=!0;var ae=el,Rs=new F,Un=new ae,Gp=new F(0,0,0),Vp=new F(1,1,1),Ri=new F,Ha=new F,dn=new F,Gu=new ae,Vu=new Tn,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,Hu=new F,Cs=new Tn,di=new ae,Wa=new F,Lr=new F,Wp=new F,Xp=new Tn,Wu=new F(1,0,0),Xu=new F(0,1,0),qu=new F(0,0,1),Yu={type:"added"},qp={type:"removed"},Is={type:"childadded",child:null},Ac={type:"childremoved",child:null},Ec=!0,Rc=!0,Pe=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new An,n=new Tn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Vt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Ec,this.matrixWorldAutoUpdate=Rc,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,e){return Hu.copy(t).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Lr,Wa,this.up):di.lookAt(Wa,Lr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(di),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),Is.child=t,this.dispatchEvent(Is),Is.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qp),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),g=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc=t}};Pe.DEFAULT_UP=new F(0,1,0);var we=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let u of t.hand.values()){let p=e.getJointPose(u,n),m=this._getHandJoint(l,u);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),g=.02,x=.005;l.inputState.pinching&&d>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=kp(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Cc(a,r,t+1/3),this.g=Cc(a,r,t),this.b=Cc(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ee.workingToColorSpace(Ze.copy(this),t),Math.round(jt(Ze.r*255,0,255))*65536+Math.round(jt(Ze.g*255,0,255))*256+Math.round(jt(Ze.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=ze){ee.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(ns),Fn.s===0&&(Fn.h=ns.h),ns.s===0&&(ns.h=Fn.h);let n=Mc(Fn.h,ns.h,e),s=Mc(Fn.s,ns.s,e),r=Mc(Fn.l,ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Pt;Pt.NAMES=id;var Zr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yi=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new F,pi=new F,Ic=new F,mi=new F,Ps=new F,Ls=new F,$u=new F,Pc=new F,Lc=new F,Dc=new F,Nc=new de,Uc=new de,Fc=new de,js=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),pi.subVectors(n,e),Ic.subVectors(t,e);let a=kn.dot(kn),o=kn.dot(pi),c=kn.dot(Ic),l=pi.dot(pi),h=pi.dot(Ic),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(l*c-o*h)*d,x=(a*h-o*c)*d;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(a,mi.y),c.addScaledVector(o,mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Nc.setScalar(0),Uc.setScalar(0),Fc.setScalar(0),Nc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,n),Fc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Nc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Fc,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),pi.subVectors(t,e),kn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),kn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,n),Ls.subVectors(r,n),Pc.subVectors(t,n);let c=Ps.dot(Pc),l=Ls.dot(Pc);if(c<=0&&l<=0)return e.copy(n);Lc.subVectors(t,s);let h=Ps.dot(Lc),f=Ls.dot(Lc);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Ps,a);Dc.subVectors(t,r);let g=Ps.dot(Dc),x=Ls.dot(Dc);if(x>=0&&g<=x)return e.copy(r);let u=g*l-c*x;if(u<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(Ls,o);let p=h*x-g*f;if(p<=0&&f-h>=0&&g-x>=0)return $u.subVectors(r,s),o=(f-h)/(f-h+(g-x)),e.copy(s).addScaledVector($u,o);let m=1/(p+u+d);return a=u*m,o=d*m,e.copy(n).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Dr),qa.subVectors(this.max,Dr),Ds.subVectors(t.a,Dr),Ns.subVectors(t.b,Dr),Us.subVectors(t.c,Dr),!kc($p,Ds,Ns,Us,qa)))return!1;Ci.subVectors(Ns,Ds),Ii.subVectors(Us,Ns),is.subVectors(Ds,Us);let e=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-is.z,is.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,is.z,0,-is.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-is.y,is.x,0];return kc(e,Ds,Ns,Us,qa)?(Ya.crossVectors(Ci,Ii),e=[Ya.x,Ya.y,Ya.z],kc(e,Ds,Ns,Us,qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new F,new F,new F,new F,new F,new F,new F,new F],On=new F,Xa=new si,Ds=new F,Ns=new F,Us=new F,Ci=new F,Ii=new F,is=new F,Dr=new F,qa=new F,Ya=new F,ss=new F,$p=[1,0,0,0,1,0,0,0,1];function kc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ss.fromArray(i,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),c=t.dot(ss),l=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ie=new F,$a=new Ct,Zp=0,Ve=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=t!==void 0?Vl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$a.fromBufferAttribute(this,e),$a.applyMatrix3(t),this.setXY(e,$a.x,$a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ed(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nd(t,this.array)}};var Qs=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var tr=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kp=new si,Nr=new F,Oc=new F,vi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let e=Nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(Oc)),this.expandByPoint(Nr.copy(t.center).sub(Oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jp=0,Sn=new ae,Bc=new Pe,Fs=new F,pn=new si,Ur=new si,jn=new F,Za=new F,Ka=new F,Le=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Np(t)?tr:Qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Bc.lookAt(t),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Za.addVectors(this.boundingBox.min,pn.min),Ka.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Za),this.boundingBox.expandByPoint(Ka)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Za.addVectors(pn.min,Ur.min),Ka.addVectors(pn.max,Ur.max),pn.expandByPoint(Za),pn.expandByPoint(Ka)):(pn.expandByPoint(Ur.min),pn.expandByPoint(Ur.max))}pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(jn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)jn.fromBufferAttribute(o,l),c&&(Fs.fromBufferAttribute(t,l),jn.add(Fs)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new F,c[A]=new F;let h=new F,f=new F,d=new F,g=new Ct,x=new Ct,u=new Ct,p=new F,m=new F;function _(A,b,I){l[A]=l[b]=l[I]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,b),d.fromBufferAttribute(n,I),g.fromBufferAttribute(r,A),x.fromBufferAttribute(r,b),u.fromBufferAttribute(r,I),f.sub(h),d.sub(h),x.sub(g),u.sub(g);let P=1/(x.x*u.y-u.x*x.y);isFinite(P)&&(p.copy(f).multiplyScalar(u.y).addScaledVector(d,-x.y).multiplyScalar(P),m.copy(d).multiplyScalar(x.x).addScaledVector(f,-u.x).multiplyScalar(P),o[A].add(p),o[b].add(p),o[I].add(p),c[A].add(m),c[b].add(m),c[I].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let A=0,b=E.length;A<b;++A){let I=E[A],P=I.start,L=I.count;for(let U=P,V=Math.min(t.count,P+L);U<V;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new F,R=new F,w=new F,y=new F;function T(A){w.fromBufferAttribute(s,A),y.copy(w);let b=o[A];M.copy(b),M.sub(w.multiplyScalar(w.dot(b))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),R.crossVectors(y,b);let P=R.dot(c[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,P)}for(let A=0,b=n.count;A<b;++A)l[A]&&T(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,f=new F;if(t)for(let d=0,g=t.count;d<g;d+=3){let x=t.getX(d+0),u=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,u),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,u),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(u,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)jn.fromBufferAttribute(t,e),jn.normalize(),t.setXYZ(e,jn.x,jn.y,jn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),g=0,x=0;for(let u=0,p=c.length;u<p;u++){o.isInterleavedBufferAttribute?g=c[u]*o.data.stride+o.offset:g=c[u]*h;for(let m=0;m<h;m++)d[x++]=l[g++]}return new Ve(d,h,f)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],g=t(d,n);c.push(g)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let g=l[f];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,g=f.length;d<g;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Th,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Qe=new F,er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Vl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ed(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nd(t,this.data.array)}},zc=new F,jp=new F,Qp=new Vt,Bn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zc.subVectors(n,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qp.getNormalMatrix(t),s=this.coplanarPoint(zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},tm=0,zn=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=cr,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=ah,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},nr=class extends zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,Fr=new F,Os=new F,Bs=new F,zs=new Ct,kr=new Ct,sd=new ae,Ja=new F,Or=new F,ja=new F,Ku=new Ct,Gc=new Ct,Ju=new Ct,Jr=class extends Pe{constructor(t=new nr){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new Le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kr(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new er(n,3,0,!1)),ks.setAttribute("uv",new er(n,2,3,!1))}this.geometry=ks,this.material=t,this.center=new Ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),sd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Qa(Ja.set(-.5,-.5,0),Bs,a,Os,s,r),Qa(Or.set(.5,-.5,0),Bs,a,Os,s,r),Qa(ja.set(.5,.5,0),Bs,a,Os,s,r),Ku.set(0,0),Gc.set(1,0),Ju.set(1,1);let o=t.ray.intersectTriangle(Ja,Or,ja,!1,Fr);if(o===null&&(Qa(Or.set(-.5,.5,0),Bs,a,Os,s,r),Gc.set(0,1),o=t.ray.intersectTriangle(Ja,ja,Or,!1,Fr),o===null))return;let c=t.ray.origin.distanceTo(Fr);c<t.near||c>t.far||e.push({distance:c,point:Fr.clone(),uv:js.getInterpolation(Fr,Ja,Or,ja,Ku,Gc,Ju,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Qa(i,t,e,n,s,r){zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(kr.x=r*zs.x-s*zs.y,kr.y=s*zs.x+r*zs.y):kr.copy(zs),i.copy(t),i.x+=kr.x,i.y+=kr.y,i.applyMatrix4(sd)}var xi=new F,Vc=new F,to=new F,eo=new F,jr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vc.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),eo.copy(this.origin).sub(Vc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(to),o=eo.dot(this.direction),c=-eo.dot(to),l=eo.lengthSq(),h=Math.abs(1-a*a),f,d,g,x;if(h>0)if(f=a*c-o,d=a*o-c,x=r*h,f>=0)if(d>=-x)if(d<=x){let u=1/h;f*=u,d*=u,g=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*c)+l;else d<=-x?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),g=-f*f+d*(d+2*c)+l):d<=x?(f=0,d=Math.min(Math.max(-r,-c),r),g=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),g=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vc).addScaledVector(to,d),g}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,g=t.z-a.z,x=e.x-a.x,u=e.y-a.y,p=e.z-a.z,m=n.x-a.x,_=n.y-a.y,E=n.z-a.z,M=Math.abs(c),R=Math.abs(l),w=Math.abs(h),y,T,A,b,I,P,L,U,V,Y,H,Q;if(M>=R&&M>=w?(A=c,P=f,V=x,Q=m,c>=0?(y=l,T=h,b=d,I=g,L=u,U=p,Y=_,H=E):(y=h,T=l,b=g,I=d,L=p,U=u,Y=E,H=_)):R>=w?(A=l,P=d,V=u,Q=_,l>=0?(y=h,T=c,b=g,I=f,L=p,U=x,Y=E,H=m):(y=c,T=h,b=f,I=g,L=x,U=p,Y=m,H=E)):(A=h,P=g,V=p,Q=E,h>=0?(y=c,T=l,b=f,I=d,L=x,U=u,Y=m,H=_):(y=l,T=c,b=d,I=f,L=u,U=x,Y=_,H=m)),A===0)return null;let X=y/A,tt=T/A,vt=1/A,Mt=b-X*P,Jt=I-tt*P,J=L-X*V,xt=U-tt*V,St=Y-X*Q,Lt=H-tt*Q,_t=St*xt-Lt*J,Wt=Mt*Lt-Jt*St,Re=J*Jt-xt*Mt;if(s){if(_t<0||Wt<0||Re<0)return null}else if((_t<0||Wt<0||Re<0)&&(_t>0||Wt>0||Re>0))return null;let Ut=_t+Wt+Re;if(Ut===0)return null;let ce=vt*(_t*P+Wt*V+Re*Q);return(Ut>0?ce<0:ce>0)?null:this.at(ce/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ju=new ae,rs=new jr,no=new vi,Qu=new F,io=new F,so=new F,ro=new F,tf=new F,ef=new F,nf=new F,ao=new Ct,oo=new Ct,lo=new Ct,Hc=new de,co=new de,sf=new F,ho=new F,ie=class extends Pe{constructor(t=new Le,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){co.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(Hc.fromBufferAttribute(a[l],e),o?co.addScaledVector(Hc,f):co.addScaledVector(Hc.sub(n),f))}n.add(co)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(no.containsPoint(rs.origin)===!1&&(rs.intersectSphere(no,Qu)===null||rs.origin.distanceToSquared(Qu)>(t.far-t.near)**2))&&(ju.copy(r).invert(),rs.copy(t.ray).applyMatrix4(ju),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,u=d.length;x<u;x++){let p=d[x],m=a[p.materialIndex],_=Math.max(p.start,g.start),E=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let M=_,R=E;M<R;M+=3){let w=o.getX(M),y=o.getX(M+1),T=o.getX(M+2);s=uo(this,m,t,n,l,h,f,w,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),u=Math.min(o.count,g.start+g.count);for(let p=x,m=u;p<m;p+=3){let _=o.getX(p),E=o.getX(p+1),M=o.getX(p+2);s=uo(this,a,t,n,l,h,f,_,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,u=d.length;x<u;x++){let p=d[x],m=a[p.materialIndex],_=Math.max(p.start,g.start),E=Math.min(c.count,Math.min(p.start+p.count,g.start+g.count));for(let M=_,R=E;M<R;M+=3){let w=M,y=M+1,T=M+2;s=uo(this,m,t,n,l,h,f,w,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),u=Math.min(c.count,g.start+g.count);for(let p=x,m=u;p<m;p+=3){let _=p,E=p+1,M=p+2;s=uo(this,a,t,n,l,h,f,_,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function em(i,t,e,n,s,r,a,o){let c;if(t.side===We?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Oi,o),c===null)return null;ho.copy(o),ho.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ho);return l<e.near||l>e.far?null:{distance:l,point:ho.clone(),object:i}}function uo(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,io),i.getVertexAttribute("position",c,so),i.getVertexAttribute("position",l,ro);let h=em(i,t,e,n,io,so,ro,sf);if(h){let f=new F;js.getBarycoord(sf,io,so,ro,f),s&&(i.getVertexAttribute("uv",o,ao),i.getVertexAttribute("uv",c,oo),i.getVertexAttribute("uv",l,lo),h.uv=new Ct().addScaledVector(ao,f.x).addScaledVector(oo,f.y).addScaledVector(lo,f.z)),r&&(i.getVertexAttribute("uv1",o,ao),i.getVertexAttribute("uv1",c,oo),i.getVertexAttribute("uv1",l,lo),h.uv1=new Ct().addScaledVector(ao,f.x).addScaledVector(oo,f.y).addScaledVector(lo,f.z)),a&&(i.getVertexAttribute("normal",o,tf),i.getVertexAttribute("normal",c,ef),i.getVertexAttribute("normal",l,nf),h.normal=new F().addScaledVector(tf,f.x).addScaledVector(ef,f.y).addScaledVector(nf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new F,materialIndex:0};js.getNormal(io,so,ro,d.normal),h.face=d,h.barycoord=f}return h}var Qr=class extends en{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Te,h=Te,f,d){super(null,a,o,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new ae,rf=new ae,fo=[],af=new si,nm=new ae,Br=new ie,zr=new vi,os=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),af.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(af)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),zr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),rf.multiplyMatrices(n,Gs),Br.matrixWorld=rf,Br.raycast(t,fo);for(let a=0,o=fo.length;a<o;a++){let c=fo[a];c.instanceId=r,c.object=this,e.push(c)}fo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qr(new Float32Array(s*this.count),s,this.count,ol,sn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},as=new vi,im=new Ct(.5,.5),po=new F,Li=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],g=r[7],x=r[8],u=r[9],p=r[10],m=r[11],_=r[12],E=r[13],M=r[14],R=r[15];if(s[0].setComponents(l-a,g-h,m-x,R-_).normalize(),s[1].setComponents(l+a,g+h,m+x,R+_).normalize(),s[2].setComponents(l+o,g+f,m+u,R+E).normalize(),s[3].setComponents(l-o,g-f,m-u,R-E).normalize(),n)s[4].setComponents(c,d,p,M).normalize(),s[5].setComponents(l-c,g-d,m-p,R-M).normalize();else if(s[4].setComponents(l-c,g-d,m-p,R-M).normalize(),e===wn)s[5].setComponents(l+c,g+d,m+p,R+M).normalize();else if(e===$s)s[5].setComponents(c,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=im.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(po.x=s.normal.x>0?t.max.x:t.min.x,po.y=s.normal.y>0?t.max.y:t.min.y,po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},of=new ae,Fo=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Li),n[s].setFromProjectionMatrix(of,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Li),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var sr=class extends zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ko=new F,Oo=new F,lf=new ae,Gr=new jr,mo=new vi,Wc=new F,cf=new F,Bo=class extends Pe{constructor(t=new Le,e=new sr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ko.fromBufferAttribute(e,s-1),Oo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ko.distanceTo(Oo);t.setAttribute("lineDistance",new ne(n,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),mo.radius+=r,t.ray.intersectsSphere(mo)===!1)return;lf.copy(s).invert(),Gr.copy(t.ray).applyMatrix4(lf);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let g=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let u=g,p=x-1;u<p;u+=l){let m=h.getX(u),_=h.getX(u+1),E=go(this,t,Gr,c,m,_,u);E&&e.push(E)}if(this.isLineLoop){let u=h.getX(x-1),p=h.getX(g),m=go(this,t,Gr,c,u,p,x-1);m&&e.push(m)}}else{let g=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let u=g,p=x-1;u<p;u+=l){let m=go(this,t,Gr,c,u,u+1,u);m&&e.push(m)}if(this.isLineLoop){let u=go(this,t,Gr,c,x-1,g,x-1);u&&e.push(u)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function go(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ko.fromBufferAttribute(o,s),Oo.fromBufferAttribute(o,r),e.distanceSqToSegment(ko,Oo,Wc,cf)>n)return;Wc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Wc);if(!(l<t.near||l>t.far))return{distance:l,point:cf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hf=new F,uf=new F,ta=class extends Bo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)hf.fromBufferAttribute(e,s),uf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hf.distanceTo(uf);t.setAttribute("lineDistance",new ne(n,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ea=class extends en{constructor(t=[],e=Si,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ls=class extends en{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends en{constructor(t,e,n=Gn,s,r,a,o=Te,c=Te,l,h=ni,f=1){if(h!==ni&&h!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},na=class extends Mi{constructor(t,e=Gn,n=Si,s,r,a=Te,o=Te,c,l=ni){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ia=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ln=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,g=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function x(u,p,m,_,E,M,R,w,y,T,A){let b=M/y,I=R/T,P=M/2,L=R/2,U=w/2,V=y+1,Y=T+1,H=0,Q=0,X=new F;for(let tt=0;tt<Y;tt++){let vt=tt*I-L;for(let Mt=0;Mt<V;Mt++){let Jt=Mt*b-P;X[u]=Jt*_,X[p]=vt*E,X[m]=U,l.push(X.x,X.y,X.z),X[u]=0,X[p]=0,X[m]=w>0?1:-1,h.push(X.x,X.y,X.z),f.push(Mt/y),f.push(1-tt/T),H+=1}}for(let tt=0;tt<T;tt++)for(let vt=0;vt<y;vt++){let Mt=d+vt+V*tt,Jt=d+vt+V*(tt+1),J=d+(vt+1)+V*(tt+1),xt=d+(vt+1)+V*tt;c.push(Mt,Jt,xt),c.push(Jt,J,xt),Q+=6}o.addGroup(g,Q,A),g+=Q,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sa=class i extends Le{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,f=Math.PI/2*t,d=e,g=2*f+d,x=n*2+r,u=s+1,p=new F,m=new F;for(let _=0;_<=x;_++){let E=0,M=0,R=0,w=0;if(_<=n){let A=_/n,b=A*Math.PI/2;M=-h-t*Math.cos(b),R=t*Math.sin(b),w=-t*Math.cos(b),E=A*f}else if(_<=n+r){let A=(_-n)/r;M=-h+A*e,R=t,w=0,E=f+A*d}else{let A=(_-n-r)/n,b=A*Math.PI/2;M=h+t*Math.sin(b),R=t*Math.cos(b),w=t*Math.sin(b),E=f+d+A*f}let y=Math.max(0,Math.min(1,E/g)),T=0;_===0?T=-.5/s:_===x&&(T=.5/s);for(let A=0;A<=s;A++){let b=A/s,I=b*Math.PI*2,P=Math.sin(I),L=Math.cos(I);m.x=-R*L,m.y=M,m.z=R*P,o.push(m.x,m.y,m.z),p.set(-R*L,w,R*P),p.normalize(),c.push(p.x,p.y,p.z),l.push(b+T,y)}if(_>0){let A=(_-1)*u;for(let b=0;b<s;b++){let I=A+b,P=A+b+1,L=_*u+b,U=_*u+b+1;a.push(I,P,L),a.push(P,U,L)}}}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var bi=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],g=[],x=0,u=[],p=n/2,m=0;_(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(g,2));function _(){let M=new F,R=new F,w=0,y=(e-t)/n;for(let T=0;T<=r;T++){let A=[],b=T/r,I=b*(e-t)+t;for(let P=0;P<=s;P++){let L=P/s,U=L*c+o,V=Math.sin(U),Y=Math.cos(U);R.x=I*V,R.y=-b*n+p,R.z=I*Y,f.push(R.x,R.y,R.z),M.set(V,y,Y).normalize(),d.push(M.x,M.y,M.z),g.push(L,1-b),A.push(x++)}u.push(A)}for(let T=0;T<s;T++)for(let A=0;A<r;A++){let b=u[A][T],I=u[A+1][T],P=u[A+1][T+1],L=u[A][T+1];(t>0||A!==0)&&(h.push(b,I,L),w+=3),(e>0||A!==r-1)&&(h.push(I,P,L),w+=3)}l.addGroup(m,w,0),m+=w}function E(M){let R=x,w=new Ct,y=new F,T=0,A=M===!0?t:e,b=M===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,p*b,0),d.push(0,b,0),g.push(.5,.5),x++;let I=x;for(let P=0;P<=s;P++){let U=P/s*c+o,V=Math.cos(U),Y=Math.sin(U);y.x=A*Y,y.y=p*b,y.z=A*V,f.push(y.x,y.y,y.z),d.push(0,b,0),w.x=V*.5+.5,w.y=Y*.5*b+.5,g.push(w.x,w.y),x++}for(let P=0;P<s;P++){let L=R+P,U=I+P;M===!0?h.push(U,U+1,L):h.push(U+1,U,L),T+=3}l.addGroup(m,T,M===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ri=class i extends bi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zo=class i extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let E=new F,M=new F,R=new F;for(let w=0;w<e.length;w+=3)g(e[w+0],E),g(e[w+1],M),g(e[w+2],R),c(E,M,R,_)}function c(_,E,M,R){let w=R+1,y=[];for(let T=0;T<=w;T++){y[T]=[];let A=_.clone().lerp(M,T/w),b=E.clone().lerp(M,T/w),I=w-T;for(let P=0;P<=I;P++)P===0&&T===w?y[T][P]=A:y[T][P]=A.clone().lerp(b,P/I)}for(let T=0;T<w;T++)for(let A=0;A<2*(w-T)-1;A++){let b=Math.floor(A/2);A%2===0?(d(y[T][b+1]),d(y[T+1][b]),d(y[T][b])):(d(y[T][b+1]),d(y[T+1][b+1]),d(y[T+1][b]))}}function l(_){let E=new F;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(_),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let _=new F;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let M=p(_)/2/Math.PI+.5,R=m(_)/Math.PI+.5;a.push(M,1-R)}x(),f()}function f(){for(let _=0;_<a.length;_+=6){let E=a[_+0],M=a[_+2],R=a[_+4],w=Math.max(E,M,R),y=Math.min(E,M,R);w>.9&&y<.1&&(E<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function g(_,E){let M=_*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function x(){let _=new F,E=new F,M=new F,R=new F,w=new Ct,y=new Ct,T=new Ct;for(let A=0,b=0;A<r.length;A+=9,b+=6){_.set(r[A+0],r[A+1],r[A+2]),E.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),w.set(a[b+0],a[b+1]),y.set(a[b+2],a[b+3]),T.set(a[b+4],a[b+5]),R.copy(_).add(E).add(M).divideScalar(3);let I=p(R);u(w,b+0,_,I),u(y,b+2,E,I),u(T,b+4,M,I)}}function u(_,E,M,R){R<0&&_.x===1&&(a[E]=_.x-1),M.x===0&&M.z===0&&(a[E]=R/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var cs=class i extends zo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},rr=class i extends Le{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,f=new F,d=new Ct,g=new F,x=new F,u=new F,p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,g.x=m*1,g.y=-p,g.z=m*0,u.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case t.length-1:u.normalize(),c.push(u.x,u.y,u.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,g.x=m*1,g.y=-p,g.z=m*0,x.copy(g),g.x+=u.x,g.y+=u.y,g.z+=u.z,g.normalize(),c.push(g.x,g.y,g.z),u.copy(x)}for(let _=0;_<=e;_++){let E=n+_*h*s,M=Math.sin(E),R=Math.cos(E);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*M,f.y=t[w].y,f.z=t[w].x*R,a.push(f.x,f.y,f.z),d.x=_/e,d.y=w/(t.length-1),o.push(d.x,d.y);let y=c[3*w+0]*M,T=c[3*w+1],A=c[3*w+0]*R;l.push(y,T,A)}}for(let _=0;_<e;_++)for(let E=0;E<t.length-1;E++){let M=E+_*t.length,R=M,w=M+t.length,y=M+t.length+1,T=M+1;r.push(R,w,T),r.push(y,T,w)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var mn=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,d=e/c,g=[],x=[],u=[],p=[];for(let m=0;m<h;m++){let _=m*d-a;for(let E=0;E<l;E++){let M=E*f-r;x.push(M,-_,0),u.push(0,0,1),p.push(E/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let E=_+l*m,M=_+l*(m+1),R=_+1+l*(m+1),w=_+1+l*m;g.push(E,M,w),g.push(M,R,w)}this.setIndex(g),this.setAttribute("position",new ne(x,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var hs=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new F,d=new F,g=[],x=[],u=[],p=[];for(let m=0;m<=n;m++){let _=[],E=m/n,M=a+E*o,R=t*Math.cos(M),w=Math.sqrt(t*t-R*R),y=0;m===0&&a===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let A=T/e,b=s+A*r;f.x=-w*Math.cos(b),f.y=R,f.z=w*Math.sin(b),x.push(f.x,f.y,f.z),d.copy(f).normalize(),u.push(d.x,d.y,d.z),p.push(A+y,1-E),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let E=h[m][_+1],M=h[m][_],R=h[m+1][_],w=h[m+1][_+1];(m!==0||a>0)&&g.push(E,M,w),(m!==n-1||c<Math.PI)&&g.push(M,R,w)}this.setIndex(g),this.setAttribute("position",new ne(x,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ra=class i extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],d=new F,g=new F,x=new F;for(let u=0;u<=n;u++){let p=a+u/n*o;for(let m=0;m<=s;m++){let _=m/s*r;g.x=(t+e*Math.cos(p))*Math.cos(_),g.y=(t+e*Math.cos(p))*Math.sin(_),g.z=e*Math.sin(p),l.push(g.x,g.y,g.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),x.subVectors(g,d).normalize(),h.push(x.x,x.y,x.z),f.push(m/s),f.push(u/n)}}for(let u=1;u<=n;u++)for(let p=1;p<=s;p++){let m=(s+1)*u+p-1,_=(s+1)*(u-1)+p-1,E=(s+1)*(u-1)+p,M=(s+1)*u+p;c.push(m,_,M),c.push(_,E,M)}this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ff(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ff(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var rd={clone:_s,merge:Je},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Go=class extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},He=class extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var aa=class extends zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vo=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wo=class extends Di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=t,o=2*e-n;break;case Zc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $c:a=t,c=2*n-e;break;case Zc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),u=x*x,p=u*x,m=-d*p+2*d*u-d*x,_=(1+d)*p+(-1.5-2*d)*u+(-.5+d)*x+1,E=(-1-g)*p+(1.5+g)*u+.5*x,M=g*p-g*u;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+_*a[l+R]+E*a[c+R]+M*a[f+R];return r}},Xo=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}},qo=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yo=class extends Di{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-e)/(s-e),u=1-x;for(let p=0;p!==o;++p)r[p]=a[l+p]*u+a[c+p]*x;return r}let d=o*2,g=t-1;for(let x=0;x!==o;++x){let u=a[l+x],p=a[c+x],m=g*d+x*2,_=f[m],E=f[m+1],M=t*d+x*2,R=h[M],w=h[M+1],y=lm(n,e,_,R,s);r[x]=ad(y,u,E,w,p)}return r}};function ad(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function om(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function lm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ad(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=om(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vs(e,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vs(t.times,Array),values:Vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xo(t.settings)&&(n.settings={inTangents:Vs(t.settings.inTangents,Array),outTangents:Vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case Mo:e=this.InterpolantFactoryMethodSmooth;break;case qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return Mo;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xo(this.settings)&&(df(this.settings.inTangents,t),df(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xo(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Dt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Dt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Fp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Dt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,d=f-n,g=f+n;for(let x=0;x!==n;++x){let u=e[f+x];if(u!==e[d+x]||u!==e[g+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let g=0;g!==n;++g)e[d+g]=e[f+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function df(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Po;var Ni=class extends gn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Vr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="color";var Zo=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="number";var Ko=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Tn.slerpFlat(r,0,a,l-o,a,l,c);return r}},oa=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends gn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Vr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="vector";var jo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let g=l[f],x=l[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},od=new jo,Qo=class{constructor(t){this.manager=t!==void 0?t:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},or=class extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xc=new ae,mf=new F,gf=new F,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mf.setFromMatrixPosition(t.matrixWorld),e.position.copy(mf),gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===$s||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_o=new F,yo=new Tn,Qn=new F,ca=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_o,yo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,yo,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_o,yo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,yo,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new F,xf=new Ct,_f=new Ct,Ge=class extends ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,xf,_f),e.subVectors(_f,xf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kc=class extends la{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0}},ha=class extends ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},us=class extends ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jc=class extends la{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Jc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hs=-90,Ws=1,lr=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(Hs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Hs,Ws,t,e);r.layers=this.layers,this.add(r);let a=new Ge(Hs,Ws,t,e);a.layers=this.layers,this.add(a);let o=new Ge(Hs,Ws,t,e);o.layers=this.layers,this.add(o);let c=new Ge(Hs,Ws,t,e);c.layers=this.layers,this.add(c);let l=new Ge(Hs,Ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let u=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=u,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},tl=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rh="\\[\\]\\.:\\/",cm=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",hm="[^"+Rh.replace("\\.","")+"]",um=/((?:WC+[\/:])*)/.source.replace("WC",Ch),fm=/(WCOD+)?/.source.replace("WCOD",hm),dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),mm=new RegExp("^"+um+fm+dm+pm+"$"),gm=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"],jc=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cm,"")}static parseTrackName(t){let e=mm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(n)||vo.includes(e.objectIndex)||vo.includes(s)||vo.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=jc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wy=new Float32Array(1);var Uh=class Uh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Uh.prototype.isMatrix2=!0;var Qc=Uh;function Ih(i,t,e,n){let s=xm(n);switch(e){case vh:return i*t;case ol:return i*t/s.components*s.byteLength;case ll:return i*t/s.components*s.byteLength;case zi:return i*t*2/s.components*s.byteLength;case cl:return i*t*2/s.components*s.byteLength;case Mh:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case hl:return i*t*4/s.components*s.byteLength;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:case pl:return Math.max(i,16)*Math.max(t,8)/4;case ul:case dl:return Math.max(i,8)*Math.max(t,8)/2;case ml:case gl:case _l:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xl:case xa:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ul:case Fl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _a:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xm(i){switch(i){case cn:case gh:return{byteLength:1,components:1};case hr:case xh:case Vn:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case Gn:case sl:case sn:return{byteLength:4,components:1};case _h:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sm(i){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,d=h.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,h,f),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let f=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let g=0;for(let x=1;x<d.length;x++){let u=d[g],p=d[x];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++g,d[g]=p)}d.length=g+1;for(let x=0,u=d.length;x<u;x++){let p=d[x];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,km=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Om=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$m=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,m0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,M0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,b0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,w0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,D0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,lg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_g=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ig=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Lg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Vg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Wg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$g=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,jg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ex=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:wm,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Em,alphatest_fragment:Rm,alphatest_pars_fragment:Cm,aomap_fragment:Im,aomap_pars_fragment:Pm,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Nm,beginnormal_vertex:Um,bsdfs:Fm,iridescence_fragment:km,bumpmap_pars_fragment:Om,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Vm,color_fragment:Hm,color_pars_fragment:Wm,color_pars_vertex:Xm,color_vertex:qm,common:Ym,defaultnormal_vertex:$m,displacementmap_pars_vertex:Zm,displacementmap_vertex:Km,emissivemap_fragment:Jm,emissivemap_pars_fragment:jm,colorspace_fragment:Qm,colorspace_pars_fragment:t0,envmap_fragment:e0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:a0,fog_pars_vertex:o0,fog_fragment:l0,fog_pars_fragment:c0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:u0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:d0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:x0,lights_phong_fragment:_0,lights_phong_pars_fragment:y0,lights_physical_fragment:v0,lights_physical_pars_fragment:M0,lights_fragment_begin:b0,lights_fragment_maps:S0,lights_fragment_end:w0,lightprobes_pars_fragment:T0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:C0,map_fragment:I0,map_pars_fragment:P0,map_particle_fragment:L0,map_particle_pars_fragment:D0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:U0,morphinstance_vertex:F0,morphcolor_vertex:k0,morphnormal_vertex:O0,morphtarget_pars_vertex:B0,morphtarget_vertex:z0,normal_fragment_begin:G0,normal_fragment_maps:V0,normal_pars_fragment:H0,normal_pars_vertex:W0,normal_vertex:X0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:K0,opaque_fragment:J0,packing:j0,premultiplied_alpha_fragment:Q0,project_vertex:tg,dithering_fragment:eg,dithering_pars_fragment:ng,roughnessmap_fragment:ig,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:ag,shadowmap_vertex:og,shadowmask_pars_fragment:lg,skinbase_vertex:cg,skinning_pars_vertex:hg,skinning_vertex:ug,skinnormal_vertex:fg,specularmap_fragment:dg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:xg,transmission_pars_fragment:_g,uv_pars_fragment:yg,uv_pars_vertex:vg,uv_vertex:Mg,worldpos_vertex:bg,background_vert:Sg,background_frag:wg,backgroundCube_vert:Tg,backgroundCube_frag:Ag,cube_vert:Eg,cube_frag:Rg,depth_vert:Cg,depth_frag:Ig,distance_vert:Pg,distance_frag:Lg,equirect_vert:Dg,equirect_frag:Ng,linedashed_vert:Ug,linedashed_frag:Fg,meshbasic_vert:kg,meshbasic_frag:Og,meshlambert_vert:Bg,meshlambert_frag:zg,meshmatcap_vert:Gg,meshmatcap_frag:Vg,meshnormal_vert:Hg,meshnormal_frag:Wg,meshphong_vert:Xg,meshphong_frag:qg,meshphysical_vert:Yg,meshphysical_frag:$g,meshtoon_vert:Zg,meshtoon_frag:Kg,points_vert:Jg,points_frag:jg,shadow_vert:Qg,shadow_frag:tx,sprite_vert:ex,sprite_frag:nx},ba=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ln(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:ds});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===ms&&(e.minFilter=tn),new lr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lr(1,10,null),this._boxMesh=new ie(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Si||t.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ld(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ql(i,t,e){return new ba(i,{minFilter:ms,generateMipmaps:t,type:Vn,colorSpace:Hr,depthBuffer:e})}function dr(i,t,e){return new En({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:We,blending:ds,depthTest:!1,depthWrite:!1})}function ld(i){return dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function cd(i){return dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ix=256,hd=256,sx=512,Oh=class{constructor(t){this._cubeMapGenerator=new Xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Gl(6/r),16),ix),o=Math.min(2*a,hd),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ql(a,!1,!1),n.texture.minFilter=tn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=rx());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Si||t.mapping===Bi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Gl(s),hd),sx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function rx(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var gt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},ci={basic:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Je([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Je([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Je([gt.points,gt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Je([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Je([gt.common,gt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Je([gt.sprite,gt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:Je([gt.common,gt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:Je([gt.lights,gt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};ci.physical={uniforms:Je([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Hl={r:0,b:0,g:0},ax=new ae,Id=new Vt;Id.set(-1,0,0,0,1,0,0,0,1);function ox(i,t,e,n,s,r){let a=new Pt(0),o=s===!0?0:1,c,l,h=null,f=0,d=null,g=new WeakMap,x=null;function u(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let y=w.mapping;(y===Si||y===Bi||y===ua||y===fa)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(R):w=t.get(w)}return w}function p(R){let w=R.background,y=g.get(R);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},g.set(R,y));let T=R.backgroundBlurriness;if(y.texture!==w||y.version!==w.pmremVersion||y.blurriness!==T){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;x===null&&(x=new Oh(i)),y.renderTarget=x.fromTexture(w,T,y.renderTarget),y.texture!==w&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),w.addEventListener("dispose",y.onTextureDispose),y.texture=w),y.version=w.pmremVersion,y.blurriness=T}return y.renderTarget.texture}function m(R){let w=!1,y=u(R);y===null?E(a,o):y&&y.isColor&&(E(y,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(R,w){let y=u(w);y&&y.isCubeTexture?(l===void 0&&(l=new ie(new ln(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:_s(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ax.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Id),l.material.toneMapped=ee.getTransfer(y.colorSpace)!==le,(h!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ie(new mn(2,2),new En({name:"BackgroundMaterial",uniforms:_s(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ee.getTransfer(y.colorSpace)!==le,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function E(R,w){R.getRGB(Hl,Eh(i)),e.buffers.color.setClear(Hl.r,Hl.g,Hl.b,w,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,E(a,o)},render:m,addToRenderList:_,dispose:M}}function lx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,P,L,U,V){let Y=!1,H=f(I,U,L,P);r!==H&&(r=H,l(r.object)),Y=g(I,U,L,V),Y&&x(I,U,L,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(I,P,L,U),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,P,L,U){let V=U.wireframe===!0,Y=n[P.id];Y===void 0&&(Y={},n[P.id]=Y);let H=I.isInstancedMesh===!0?I.id:0,Q=Y[H];Q===void 0&&(Q={},Y[H]=Q);let X=Q[L.id];X===void 0&&(X={},Q[L.id]=X);let tt=X[V];return tt===void 0&&(tt=d(c()),X[V]=tt),tt}function d(I){let P=[],L=[],U=[];for(let V=0;V<e;V++)P[V]=0,L[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:U,object:I,attributes:{},index:null}}function g(I,P,L,U){let V=r.attributes,Y=P.attributes,H=0,Q=L.getAttributes();for(let X in Q)if(Q[X].location>=0){let vt=V[X],Mt=Y[X];if(Mt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Mt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Mt=I.instanceColor)),vt===void 0||vt.attribute!==Mt||Mt&&vt.data!==Mt.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function x(I,P,L,U){let V={},Y=P.attributes,H=0,Q=L.getAttributes();for(let X in Q)if(Q[X].location>=0){let vt=Y[X];vt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(vt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(vt=I.instanceColor));let Mt={};Mt.attribute=vt,vt&&vt.data&&(Mt.data=vt.data),V[X]=Mt,H++}r.attributes=V,r.attributesNum=H,r.index=U}function u(){let I=r.newAttributes;for(let P=0,L=I.length;P<L;P++)I[P]=0}function p(I){m(I,0)}function m(I,P){let L=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;L[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),V[I]!==P&&(i.vertexAttribDivisor(I,P),V[I]=P)}function _(){let I=r.newAttributes,P=r.enabledAttributes;for(let L=0,U=P.length;L<U;L++)P[L]!==I[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function E(I,P,L,U,V,Y,H){H===!0?i.vertexAttribIPointer(I,P,L,V,Y):i.vertexAttribPointer(I,P,L,U,V,Y)}function M(I,P,L,U){u();let V=U.attributes,Y=L.getAttributes(),H=P.defaultAttributeValues;for(let Q in Y){let X=Y[Q];if(X.location>=0){let tt=V[Q];if(tt===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){let vt=tt.normalized,Mt=tt.itemSize,Jt=t.get(tt);if(Jt===void 0)continue;let J=Jt.buffer,xt=Jt.type,St=Jt.bytesPerElement,Lt=xt===i.INT||xt===i.UNSIGNED_INT||tt.gpuType===sl;if(tt.isInterleavedBufferAttribute){let _t=tt.data,Wt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Re=tt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Ut=0;Ut<X.locationSize;Ut++)m(X.location+Ut,_t.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ut=0;Ut<X.locationSize;Ut++)p(X.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ut=0;Ut<X.locationSize;Ut++)E(X.location+Ut,Mt/X.locationSize,xt,vt,Wt*St,(Re+Mt/X.locationSize*Ut)*St,Lt)}else{if(tt.isInstancedBufferAttribute){for(let _t=0;_t<X.locationSize;_t++)m(X.location+_t,tt.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let _t=0;_t<X.locationSize;_t++)p(X.location+_t);i.bindBuffer(i.ARRAY_BUFFER,J);for(let _t=0;_t<X.locationSize;_t++)E(X.location+_t,Mt/X.locationSize,xt,vt,Mt*St,Mt/X.locationSize*_t*St,Lt)}}else if(H!==void 0){let vt=H[Q];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(X.location,vt);break;case 3:i.vertexAttrib3fv(X.location,vt);break;case 4:i.vertexAttrib4fv(X.location,vt);break;default:i.vertexAttrib1fv(X.location,vt)}}}}_()}function R(){A();for(let I in n){let P=n[I];for(let L in P){let U=P[L];for(let V in U){let Y=U[V];for(let H in Y)h(Y[H].object),delete Y[H];delete U[V]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let P=n[I.id];for(let L in P){let U=P[L];for(let V in U){let Y=U[V];for(let H in Y)h(Y[H].object),delete Y[H];delete U[V]}}delete n[I.id]}function y(I){for(let P in n){let L=n[P];for(let U in L){let V=L[U];if(V[I.id]===void 0)continue;let Y=V[I.id];for(let H in Y)h(Y[H].object),delete Y[H];delete V[I.id]}}}function T(I){for(let P in n){let L=n[P],U=I.isInstancedMesh===!0?I.id:0,V=L[U];if(V!==void 0){for(let Y in V){let H=V[Y];for(let Q in H)h(H[Q].object),delete H[Q];delete V[Y]}delete L[U],Object.keys(L).length===0&&delete n[P]}}}function A(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:u,enableAttribute:p,disableUnusedAttributes:_}}function cx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let g=0;g<h;g++)d+=l[g];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Hn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==cn&&y!==sn&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Nt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:x,maxTextureSize:u,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:M,maxSamples:R,samples:w}}function ux(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Bn,o=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||n!==0||s;return s=d,n=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,g){let x=f.clippingPlanes,u=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,E=_*4,M=m.clippingState||null;c.value=M,M=h(x,d,E,g);for(let R=0;R!==E;++R)M[R]=e[R];m.clippingState=M,this.numIntersection=u?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,g,x){let u=f!==null?f.length:0,p=null;if(u!==0){if(p=c.value,x!==!0||p===null){let m=g+u*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,M=g;E!==u;++E,M+=4)a.copy(f[E]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=u,t.numIntersection=0,p}}var ud=256,fx=3,dx=20,Pd=256,Ld=16,px=3,mx=new F,gx=new Pt,fr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=mx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,g=c.autoClearDepth,x=c.autoClearStencil,u=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,u===null&&(t.background=c.getClearColor(gx));let p=new lr(n,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=g,c.autoClearStencil=x,t.background=u,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ud,Gl(t))}_fromTexture(t,e){t.mapping===Si||t.mapping===Bi?this._setSize(t.image.length===0?ud:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ql(t,!1,!1),n=Math.log2(t)-fx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xx(),this._integrationMaterial=_x());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ld);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-px)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Pd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=yx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function xx(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _x(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ld}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yx(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===ua||g===fa)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let u=new ba(x.height);return u.fromEquirectangularTexture(i,d),t.set(d,u),d.addEventListener("dispose",l),o(u.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,x=g===ua||g===fa,u=g===Si||g===Bi;if(x||u){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new fr(i)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return x&&_&&_.height>0||u&&_&&c(_)?(n===null&&(n=new fr(i)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,g){return g===ua?d.mapping=Si:g===fa&&(d.mapping=Bi),d}function c(d){let g=0,x=6;for(let u=0;u<x;u++)d[u]!==void 0&&g++;return g===x}function l(d){let g=d.target;g.removeEventListener("dispose",l);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Mx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function bx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let u=r.get(x);u&&(t.remove(u),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,u){return s[u.id]!==void 0||(u.addEventListener("dispose",o),s[u.id]=new WeakRef(u),a.register(u,u.id,u),e.memory.geometries++),u}function h(x){let u=x.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER)}function f(x){let u=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let _=u!==null?u.count:p.count-1,E=p.count>=65535?tr:Qs,M=new E(Math.ceil(_/3)*6,1),R=M.array;if(u!==null){let y=u.array;m=u.version;for(let T=0,A=0;T<_;T+=3){let b=y[T+0],I=y[T+1],P=y[T+2];R[A++]=b,R[A++]=I,R[A++]=I,R[A++]=P,R[A++]=P,R[A++]=b}}else{m=p.version;for(let y=0,T=0;y<_;y+=3){let A=y+0,b=y+1,I=y+2;R[T++]=A,R[T++]=b,R[T++]=b,R[T++]=I,R[T++]=I,R[T++]=A}}M.version=m;let w=r.get(x);w&&t.remove(w),r.set(x,M)}function d(x){let u=r.get(x);if(u){let p=x.index;p!==null&&u.version<p.version&&f(x)}else f(x);return r.get(x)}function g(){for(let x in s){let u=s[x].deref();u!==void 0&&c(u)}}return{get:l,update:h,getWireframeAttribute:d,dispose:g}}function Sx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let u=0;for(let p=0;p<g;p++)u+=d[p];e.update(u,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function wx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Tx(i,t,e){let n=new WeakMap,s=new de;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let A=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,u=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;g===!0&&(E=1),x===!0&&(E=2),u===!0&&(E=3);let M=o.attributes.position.count*E,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*R*4*f),y=new Yr(w,M,R,f);y.type=sn,y.needsUpdate=!0;let T=E*4;for(let b=0;b<f;b++){let I=p[b],P=m[b],L=_[b],U=M*R*4*b;for(let V=0;V<I.count;V++){let Y=V*T;g===!0&&(s.fromBufferAttribute(I,V),w[U+Y+0]=s.x,w[U+Y+1]=s.y,w[U+Y+2]=s.z,w[U+Y+3]=0),x===!0&&(s.fromBufferAttribute(P,V),w[U+Y+4]=s.x,w[U+Y+5]=s.y,w[U+Y+6]=s.z,w[U+Y+7]=0),u===!0&&(s.fromBufferAttribute(L,V),w[U+Y+8]=s.x,w[U+Y+9]=s.y,w[U+Y+10]=s.z,w[U+Y+11]=L.itemSize===4?s.w:1)}}d={count:f,texture:y,size:new Ct(M,R)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let u=0;u<l.length;u++)g+=l[u];let x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ax(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,d=t.get(l,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ex={[oh]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[hh]:"ACES_FILMIC_TONE_MAPPING",[fh]:"AGX_TONE_MAPPING",[dh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function Rx(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Le;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let f=new Go({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ie(h,f),g=new us(-1,1,1,-1,0,1),x=null,u=null,p=!1,m,_=null,E=[],M=!1,R=performance.now();this.setSize=function(w,y){a.setSize(w,y),o!==null&&o.setSize(w,y),c!==null&&c.setSize(w,y);for(let T=0;T<E.length;T++){let A=E[T];A.setSize&&A.setSize(w,y)}},this.setEffects=function(w){E=w,M=E.length>0&&E[0].isRenderPass===!0;let y=a.width,T=a.height;E.length>0&&o===null&&(o=new Ke(y,T,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new Ke(y,T,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&E.some(b=>b.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&l===null&&(l=new Mi(y,T),r===!0&&(l.format=oi,l.type=gs)),a.dispose(),a.depthTexture=A?l:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let b=0;b<E.length;b++){let I=E[b];I.setSize&&I.setSize(y,T),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(w,y){if(p||w.toneMapping===Rn&&E.length===0)return!1;if(_=y,y!==null){let T=y.width,A=y.height;(a.width!==T||a.height!==A)&&this.setSize(T,A)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Rn,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,p=!0;let y=performance.now(),T=(y-R)/1e3;R=y;let A=a,b=o;for(let I=0;I<E.length;I++){let P=E[I];P.enabled!==!1&&(P.render(w,b,A,T),P.needsSwap!==!1&&(A=b,b=b===o?c:o))}if(x!==w.outputColorSpace||u!==w.toneMapping){x=w.outputColorSpace,u=w.toneMapping,f.defines={},ee.getTransfer(x)===le&&(f.defines.SRGB_TRANSFER="");let I=Ex[u];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(_),w.render(d,g),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Dd=new en,Nd=new Mi(1,1),Ud=new na(1),Fd=new Yr,kd=new Uo,Od=new ea,fd=[],dd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fd[s];if(r===void 0&&(r=new Float32Array(s),fd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $l(i,t){let e=dd[t];e===void 0&&(e=new Int32Array(t),dd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function Dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;gd.set(n),i.uniformMatrix2fv(this.addr,!1,gd),Fe(e,n)}}function Nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;md.set(n),i.uniformMatrix3fv(this.addr,!1,md),Fe(e,n)}}function Ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;pd.set(n),i.uniformMatrix4fv(this.addr,!1,pd),Fe(e,n)}}function Fx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function zx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Zl(i){return i.version===0&&(i.compareFunction=wh,i.needsUpdate=!0),i}function Wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zl(Nd):r=Dd,e.setTexture2D(t||r,s)}function Xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kd,s)}function qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zl(Ud):r=Od,e.setTextureCube(t||r,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fd,s)}function $x(i){switch(i){case 5126:return Cx;case 35664:return Ix;case 35665:return Px;case 35666:return Lx;case 35674:return Dx;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return Fx;case 35667:case 35671:return kx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return Gx;case 36295:return Vx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}}function Zx(i,t){i.uniform1fv(this.addr,t)}function Kx(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function Jx(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function jx(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function Qx(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function t_(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function e_(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function n_(i,t){i.uniform1iv(this.addr,t)}function i_(i,t){i.uniform2iv(this.addr,t)}function s_(i,t){i.uniform3iv(this.addr,t)}function r_(i,t){i.uniform4iv(this.addr,t)}function a_(i,t){i.uniform1uiv(this.addr,t)}function o_(i,t){i.uniform2uiv(this.addr,t)}function l_(i,t){i.uniform3uiv(this.addr,t)}function c_(i,t){i.uniform4uiv(this.addr,t)}function h_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zl(Nd):a=Dd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function u_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kd,r[a])}function f_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zl(Ud):a=Od;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function d_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Fd,r[a])}function p_(i){switch(i){case 5126:return Zx;case 35664:return Kx;case 35665:return Jx;case 35666:return jx;case 35674:return Qx;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}var Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$x(e.type)}},zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p_(e.type)}},Gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function xd(i,t){i.seq.push(t),i.map[t.id]=t}function m_(i,t,e){let n=i.name,s=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),a=Fh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){xd(e,l===void 0?new Bh(o,i,t):new zh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Gh(o),xd(e,f)),e=f}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);m_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _d(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var g_=37297,x_=0;function __(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yd=new Vt;function y_(i){ee._getMatrix(yd,ee.workingColorSpace,i);let t=`mat3( ${yd.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+__(i.getShaderSource(t),o)}else return r}function v_(i,t){let e=y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M_={[oh]:"Linear",[lh]:"Reinhard",[ch]:"Cineon",[hh]:"ACESFilmic",[fh]:"AgX",[dh]:"Neutral",[uh]:"Custom"};function b_(i,t){let e=M_[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wl=new F;function S_(){ee.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),t=Wl.y.toFixed(4),e=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function T_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function A_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ma(i){return i!==""}function Md(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(i){return i.replace(E_,R_)}function R_(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vh(e)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(C_,I_)}function I_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var P_={[Fi]:"SHADOWMAP_TYPE_PCF",[ki]:"SHADOWMAP_TYPE_VSM"};function L_(i){return P_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D_={[Bi]:"ENVMAP_MODE_REFRACTION"};function N_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U_={[nl]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[Gf]:"ENVMAP_BLENDING_ADD"};function F_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U_[i.combine]||"ENVMAP_BLENDING_NONE"}function k_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=L_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N_(e),f=F_(e),d=w_(e),g=T_(r),x=s.createProgram(),u,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ma).join(`
`),u.length>0&&(u+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ma).join(`
`),p.length>0&&(p+=`
`)):(u=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),p=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Rn?b_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,v_("linearToOutputTexel",e.outputColorSpace),S_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),a=Vh(a),a=Md(a,e),a=bd(a,e),o=Vh(o),o=Md(o,e),o=bd(o,e),a=Sd(a),o=Sd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,u=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,p=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+u+a,E=m+p+o,M=_d(s,s.VERTEX_SHADER,_),R=_d(s,s.FRAGMENT_SHADER,E);s.attachShader(x,M),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(b){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(R)||"",U=I.trim(),V=P.trim(),Y=L.trim(),H=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,R);else{let X=vd(s,M,"vertex"),tt=vd(s,R,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+X+`
`+tt)}else U!==""?Nt("WebGLProgram: Program Info Log:",U):(V===""||Y==="")&&(Q=!1);Q&&(b.diagnostics={runnable:H,programLog:U,vertexShader:{log:V,prefix:u},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(M),s.deleteShader(R),y=new ur(s,x),T=A_(s,x)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,g_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=R,this}var O_=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wh(t),e.set(t,n)),n}},Wh=class{constructor(t){this.id=O_++,this.code=t,this.usedTimes=0}};function B_(i){return i===zi||i===xa||i===_a}function z_(i,t,e,n,s,r){let a=new $r,o=new Hh,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function x(y,T,A,b,I,P){let L=b.fog,U=I.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?b.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=t.get(y.envMap||V,Y),Q=d[y.type],X=n.precision;y.precision!==null&&(X=n.getMaxPrecision(y.precision),X!==y.precision&&Nt("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let tt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,vt=tt!==void 0?tt.length:0,Mt=0;U.morphAttributes.position!==void 0&&(Mt=1),U.morphAttributes.normal!==void 0&&(Mt=2),U.morphAttributes.color!==void 0&&(Mt=3);let Jt,J,xt,St;if(Q){let mt=ci[Q];Jt=mt.vertexShader,J=mt.fragmentShader}else{Jt=y.vertexShader,J=y.fragmentShader;let mt=o.getVertexShaderStage(y),qt=o.getFragmentShaderStage(y);o.update(y,mt,qt),xt=mt.id,St=qt.id}let Lt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Wt=I.isInstancedMesh===!0,Re=I.isBatchedMesh===!0,Ut=!!y.map,ce=!!y.matcap,ve=!!H,Qt=ve&&H.isPMREMTexture===!0,Oe=!!y.aoMap,Ae=!!y.lightMap,yn=!!y.bumpMap&&y.wireframe===!1,Me=!!y.normalMap,Ln=!!y.displacementMap,Be=!!y.emissiveMap,fn=!!y.metalnessMap,vn=!!y.roughnessMap,Mn=y.anisotropy>0,k=y.clearcoat>0,bn=y.diffuseRoughness>0,be=y.dispersion>0,Se=y.retroreflectivity>0,ct=y.iridescence>0,De=y.sheen>0,Ft=y.transmission>0,Ht=Mn&&!!y.anisotropyMap,C=k&&!!y.clearcoatMap,v=k&&!!y.clearcoatNormalMap,O=k&&!!y.clearcoatRoughnessMap,et=bn&&!!y.diffuseRoughnessMap,j=ct&&!!y.iridescenceMap,ot=ct&&!!y.iridescenceThicknessMap,ht=De&&!!y.sheenColorMap,$=De&&!!y.sheenRoughnessMap,Z=!!y.specularMap,lt=!!y.specularColorMap,bt=!!y.specularIntensityMap,D=Ft&&!!y.transmissionMap,q=Ft&&!!y.thicknessMap,nt=!!y.gradientMap,st=!!y.alphaMap,dt=y.alphaTest>0,pt=!!y.alphaHash,kt=!!y.extensions,it=Rn;y.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Xt=Qt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Et={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Jt,fragmentShader:J,defines:y.defines,customVertexShaderID:xt,customFragmentShaderID:St,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:Re,batchingColor:Re&&I._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&I.instanceColor!==null,instancingMorph:Wt&&I.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ut,matcap:ce,envMap:ve,envMapMode:ve&&H.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Xt.length-1:null,envMapSize:Qt?Xt[0].width:null,aoMap:Oe,lightMap:Ae,bumpMap:yn,normalMap:Me,displacementMap:Ln,emissiveMap:Be,normalMapObjectSpace:Me&&y.normalMapType===Wf,normalMapTangentSpace:Me&&y.normalMapType===ya,packedNormalMap:Me&&y.normalMapType===ya&&B_(y.normalMap.format),metalnessMap:fn,roughnessMap:vn,anisotropy:Mn,anisotropyMap:Ht,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:bn,diffuseRoughnessMap:et,dispersion:be,retroreflection:Se,iridescence:ct,iridescenceMap:j,iridescenceThicknessMap:ot,sheen:De,sheenColorMap:ht,sheenRoughnessMap:$,specularMap:Z,specularColorMap:lt,specularIntensityMap:bt,transmission:Ft,transmissionMap:D,thicknessMap:q,gradientMap:nt,opaque:y.transparent===!1&&y.blending===cr&&y.alphaToCoverage===!1,alphaMap:st,alphaTest:dt,alphaHash:pt,combine:y.combine,mapUv:Ut&&g(y.map.channel),aoMapUv:Oe&&g(y.aoMap.channel),lightMapUv:Ae&&g(y.lightMap.channel),bumpMapUv:yn&&g(y.bumpMap.channel),normalMapUv:Me&&g(y.normalMap.channel),displacementMapUv:Ln&&g(y.displacementMap.channel),emissiveMapUv:Be&&g(y.emissiveMap.channel),metalnessMapUv:fn&&g(y.metalnessMap.channel),roughnessMapUv:vn&&g(y.roughnessMap.channel),anisotropyMapUv:Ht&&g(y.anisotropyMap.channel),clearcoatMapUv:C&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:j&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:$&&g(y.sheenRoughnessMap.channel),specularMapUv:Z&&g(y.specularMap.channel),specularColorMapUv:lt&&g(y.specularColorMap.channel),specularIntensityMapUv:bt&&g(y.specularIntensityMap.channel),transmissionMapUv:D&&g(y.transmissionMap.channel),thicknessMapUv:q&&g(y.thicknessMap.channel),alphaMapUv:st&&g(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Me||Mn),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Ut||st),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&Me===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Mt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ut&&y.map.isVideoTexture===!0&&ee.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:Be&&y.emissiveMap.isVideoTexture===!0&&ee.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ai,flipSided:y.side===We,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:kt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&y.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function u(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)T.push(A),T.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(p(T,y),m(T,y)),T.push(y.customProgramCacheKey),T.join()}function p(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let T=d[y.type],A;if(T){let b=ci[T];A=rd.clone(b.uniforms)}else A=y.uniforms;return A}function E(y,T){let A=h.get(T);return A!==void 0?++A.usedTimes:(A=new k_(i,T,y,s),l.push(A),h.set(T,A)),A}function M(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function R(y){o.remove(y)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:u,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:l,dispose:w}}function G_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function V_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Td(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ad(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,x,u,p,m){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:g,material:x,materialVariant:a(d),groupOrder:u,renderOrder:d.renderOrder,z:p,group:m},i[t]=_):(_.id=d.id,_.object=d,_.geometry=g,_.material=x,_.materialVariant=a(d),_.groupOrder=u,_.renderOrder=d.renderOrder,_.z=p,_.group=m),t++,_}function c(d,g,x,u,p,m,_){_.reversedDepth===!0&&(p=-p);let E=o(d,g,x,u,p,m);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):e.push(E)}function l(d,g,x,u,p,m){let _=o(d,g,x,u,p,m);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,g){e.length>1&&e.sort(d||V_),n.length>1&&n.sort(g||Td),s.length>1&&s.sort(g||Td)}function f(){for(let d=t,g=i.length;d<g;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function H_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ad,i.set(n,[a])):s>=r.length?(a=new Ad,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function W_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Pt};break;case"SpotLight":e={position:new F,direction:new F,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function X_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var q_=0;function Y_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $_(i){let t=new W_,e=X_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ae,a=new ae;function o(l){let h=0,f=0,d=0,g=0,x=0,u=0,p=0,m=0,_=0,E=0,M=0,R=0,w=0,y=0,T=0,A=0;l.sort(Y_);for(let I=0,P=l.length;I<P;I++){let L=l[I],U=L.color,V=L.intensity,Y=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zi?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*V,f+=U.g*V,d+=U.b*V;else if(L.isSunLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,tt=e.get(L);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[x]=tt,n.sunShadowMap[x]=H;let vt=X.getViewportCount();for(let Mt=0;Mt<vt;Mt++)n.sunShadowMatrix[u+Mt]=X.getMatrix(Mt),n.sunShadowCascade[u+Mt]=X._cascadeData[Mt];u+=vt,x++}n.sun[g]=Q,g++}else if(L.isDirectionalLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,tt=e.get(L);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[p]=tt,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=L.shadow.matrix,R++}n.directional[p]=Q,p++}else if(L.isSpotLight){let Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(U).multiplyScalar(V),Q.distance=Y,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[_]=Q;let X=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,X.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[_]=X.matrix,L.castShadow){let tt=e.get(L);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[_]=tt,n.spotShadowMap[_]=H,y++}_++}else if(L.isRectAreaLight){let Q=t.get(L);Q.color.copy(U).multiplyScalar(V),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=Q,E++}else if(L.isPointLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let X=L.shadow,tt=e.get(L);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=L.shadow.matrix,w++}n.point[m]=Q,m++}else if(L.isHemisphereLight){let Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(V),Q.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[M]=Q,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let b=n.hash;(b.sunLength!==g||b.directionalLength!==p||b.pointLength!==m||b.spotLength!==_||b.rectAreaLength!==E||b.hemiLength!==M||b.numSunShadows!==x||b.numDirectionalShadows!==R||b.numPointShadows!==w||b.numSpotShadows!==y||b.numSpotMaps!==T)&&(n.sun.length=g,n.directional.length=p,n.spot.length=_,n.rectArea.length=E,n.point.length=m,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=u,n.sunShadowCascade.length=u,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,b.sunLength=g,b.directionalLength=p,b.pointLength=m,b.spotLength=_,b.rectAreaLength=E,b.hemiLength=M,b.numSunShadows=x,b.numDirectionalShadows=R,b.numPointShadows=w,b.numSpotShadows=y,b.numSpotMaps=T,n.version=q_++)}function c(l,h){let f=0,d=0,g=0,x=0,u=0,p=0,m=h.matrixWorldInverse;for(let _=0,E=l.length;_<E;_++){let M=l[_];if(M.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(M.isSpotLight){let R=n.spot[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let R=n.rectArea[u];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),u++}else if(M.isPointLight){let R=n.point[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),g++}else if(M.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function Ed(i){let t=new $_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function c(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Z_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ed(i),t.set(s,[o])):r>=a.length?(o=new Ed(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,j_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Q_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Rd=new ae,va=new F,kh=new F;function ty(i,t,e){let n=new Li,s=new Ct,r=new Ct,a=new de,o=new Vo,c=new Ho,l={},h=e.maxTextureSize,f={[Oi]:We,[We]:Oi,[ai]:ai},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:K_,fragmentShader:J_}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new Le;x.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let u=new ie(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fi;let m=this.type;this.render=function(w,y,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Mf&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fi);let A=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ds),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=m!==this.type;L&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=w.length;U<V;U++){let Y=w[U],H=Y.shadow;if(H===void 0){Nt("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ki){if(Y.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ke(s.x,s.y,{format:zi,type:Vn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new Mi(s.x,s.y,sn),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=ni,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Te,H.map.depthTexture.magFilter=Te}else Y.isPointLight?(H.map=new ba(s.x),H.map.depthTexture=new na(s.x,Gn)):(H.map=new Ke(s.x,s.y),H.map.depthTexture=new Mi(s.x,s.y,Gn)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=ni,this.type===Fi?(H.map.depthTexture.compareFunction=X?Sh:bh,H.map.depthTexture.minFilter=tn,H.map.depthTexture.magFilter=tn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Te,H.map.depthTexture.magFilter=Te);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let tt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,T);let vt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let Mt=0;Mt<tt;Mt++){let Jt=H.getCamera(Mt);if(Y.isPointLight){let J=H.camera,xt=H.matrix,St=Y.distance||J.far;St!==J.far&&(J.far=St,J.updateProjectionMatrix()),va.setFromMatrixPosition(Y.matrixWorld),J.position.copy(va),kh.copy(J.position),kh.add(j_[Mt]),J.up.copy(Q_[Mt]),J.lookAt(kh),J.updateMatrixWorld(),xt.makeTranslation(-va.x,-va.y,-va.z),Rd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Rd,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(H.map),i.clear());let J=H.getViewport(Mt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),P.viewport(a)}n=H.getFrustum(Mt),M(y,T,Jt,Y,vt,this.type)}H.isPointLightShadow!==!0&&this.type===ki&&_(H,T),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(A,b,I)};function _(w,y){let T=t.update(u);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ke(s.x,s.y,{format:zi,type:Vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(y,null,T,d,u,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(y,null,T,g,u,null)}function E(w,y,T,A){let b=null,I=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)b=I;else if(b=T.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let P=b.uuid,L=y.uuid,U=l[P];U===void 0&&(U={},l[P]=U);let V=U[L];V===void 0&&(V=b.clone(),U[L]=V,y.addEventListener("dispose",R)),b=V}if(b.visible=y.visible,b.wireframe=y.wireframe,A===ki?b.side=y.shadowSide!==null?y.shadowSide:y.side:b.side=y.shadowSide!==null?y.shadowSide:f[y.side],b.alphaMap=y.alphaMap,b.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,b.map=y.map,b.clipShadows=y.clipShadows,b.clippingPlanes=y.clippingPlanes,b.clipIntersection=y.clipIntersection,b.displacementMap=y.displacementMap,b.displacementScale=y.displacementScale,b.displacementBias=y.displacementBias,b.wireframeLinewidth=y.wireframeLinewidth,b.linewidth=y.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=i.properties.get(b);P.light=T}return b}function M(w,y,T,A,b,I){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===ki)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let U=t.update(w),V=w.material;if(Array.isArray(V)){let Y=U.groups;for(let H=0,Q=Y.length;H<Q;H++){let X=Y[H],tt=V[X.materialIndex];if(tt&&tt.visible){let vt=E(w,tt,A,I);w.onBeforeShadow(i,w,y,T,U,vt,X),i.renderBufferDirect(T,null,U,vt,w,X),w.onAfterShadow(i,w,y,T,U,vt,X)}}}else if(V.visible){let Y=E(w,V,A,I);w.onBeforeShadow(i,w,y,T,U,Y,null),i.renderBufferDirect(T,null,U,Y,w,null),w.onAfterShadow(i,w,y,T,U,Y,null)}}let L=w.children;for(let U=0,V=L.length;U<V;U++)M(L[U],y,T,A,b,I)}function R(w){w.target.removeEventListener("dispose",R);for(let T in l){let A=l[T],b=w.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}function ey(i,t){function e(){let D=!1,q=new de,nt=null,st=new de(0,0,0,0);return{setMask:function(dt){nt!==dt&&!D&&(i.colorMask(dt,dt,dt,dt),nt=dt)},setLocked:function(dt){D=dt},setClear:function(dt,pt,kt,it,Xt){Xt===!0&&(dt*=it,pt*=it,kt*=it),q.set(dt,pt,kt,it),st.equals(q)===!1&&(i.clearColor(dt,pt,kt,it),st.copy(q))},reset:function(){D=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let D=!1,q=!1,nt=null,st=null,dt=null;return{setReversed:function(pt){if(q!==pt){let kt=t.get("EXT_clip_control");pt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),q=pt;let it=dt;dt=null,this.setClear(it)}},getReversed:function(){return q},setTest:function(pt){pt?_t(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(pt){nt!==pt&&!D&&(i.depthMask(pt),nt=pt)},setFunc:function(pt){if(q&&(pt=td[pt]),st!==pt){switch(pt){case So:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=pt}},setLocked:function(pt){D=pt},setClear:function(pt){dt!==pt&&(dt=pt,q&&(pt=1-pt),i.clearDepth(pt))},reset:function(){D=!1,nt=null,st=null,dt=null,q=!1}}}function s(){let D=!1,q=null,nt=null,st=null,dt=null,pt=null,kt=null,it=null,Xt=null;return{setTest:function(Et){D||(Et?_t(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Et){q!==Et&&!D&&(i.stencilMask(Et),q=Et)},setFunc:function(Et,mt,qt){(nt!==Et||st!==mt||dt!==qt)&&(i.stencilFunc(Et,mt,qt),nt=Et,st=mt,dt=qt)},setOp:function(Et,mt,qt){(pt!==Et||kt!==mt||it!==qt)&&(i.stencilOp(Et,mt,qt),pt=Et,kt=mt,it=qt)},setLocked:function(Et){D=Et},setClear:function(Et){Xt!==Et&&(i.clearStencil(Et),Xt=Et)},reset:function(){D=!1,q=null,nt=null,st=null,dt=null,pt=null,kt=null,it=null,Xt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},f={},d={},g=new WeakMap,x=[],u=null,p=!1,m=null,_=null,E=null,M=null,R=null,w=null,y=null,T=new Pt(0,0,0),A=0,b=!1,I=null,P=null,L=null,U=null,V=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=Q>=2);let tt=null,vt={},Mt=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),J=new de().fromArray(Mt),xt=new de().fromArray(Jt);function St(D,q,nt,st){let dt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(D,pt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<nt;kt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(q+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return pt}let Lt={};Lt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(qs),Me(!1),Ln(th),_t(i.CULL_FACE),Ae(ds);function _t(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Wt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Re(D,q){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[D]===q?!1:(i.bindFramebuffer(D,q),d[D]=q,!0)}function Ut(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function ce(D,q){let nt=x,st=!1;if(D){nt=g.get(q),nt===void 0&&(nt=[],g.set(q,nt));let dt=D.textures;if(nt.length!==dt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,kt=dt.length;pt<kt;pt++)nt[pt]=i.COLOR_ATTACHMENT0+pt;nt.length=dt.length,st=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,st=!0);st&&i.drawBuffers(nt)}function ve(D){return u!==D?(i.useProgram(D),u=D,!0):!1}let Qt={[ps]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};Qt[Tf]=i.MIN,Qt[Af]=i.MAX;let Oe={[Ef]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[ah]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[kf]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(D,q,nt,st,dt,pt,kt,it,Xt,Et){if(D===ds){p===!0&&(Wt(i.BLEND),p=!1);return}if(p===!1&&(_t(i.BLEND),p=!0),D!==bf){if(D!==m||Et!==b){if((_!==ps||R!==ps)&&(i.blendEquation(i.FUNC_ADD),_=ps,R=ps),Et)switch(D){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nh:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",D);break}else switch(D){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",D);break}E=null,M=null,w=null,y=null,T.set(0,0,0),A=0,m=D,b=Et}return}dt=dt||q,pt=pt||nt,kt=kt||st,(q!==_||dt!==R)&&(i.blendEquationSeparate(Qt[q],Qt[dt]),_=q,R=dt),(nt!==E||st!==M||pt!==w||kt!==y)&&(i.blendFuncSeparate(Oe[nt],Oe[st],Oe[pt],Oe[kt]),E=nt,M=st,w=pt,y=kt),(it.equals(T)===!1||Xt!==A)&&(i.blendColor(it.r,it.g,it.b,Xt),T.copy(it),A=Xt),m=D,b=!1}function yn(D,q){D.side===ai?Wt(i.CULL_FACE):_t(i.CULL_FACE);let nt=D.side===We;q&&(nt=!nt),Me(nt),D.blending===cr&&D.transparent===!1?Ae(ds):Ae(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let st=D.stencilWrite;o.setTest(st),st&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),fn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function Ln(D){D!==yf?(_t(i.CULL_FACE),D!==P&&(D===th?i.cullFace(i.BACK):D===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),P=D}function Be(D){D!==L&&(H&&i.lineWidth(D),L=D)}function fn(D,q,nt){D?(_t(i.POLYGON_OFFSET_FILL),(U!==q||V!==nt)&&(U=q,V=nt,a.getReversed()&&(q=-q,nt=-nt),i.polygonOffset(q,nt))):Wt(i.POLYGON_OFFSET_FILL)}function vn(D){D?_t(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function Mn(D){D===void 0&&(D=i.TEXTURE0+Y-1),tt!==D&&(i.activeTexture(D),tt=D)}function k(D,q,nt){nt===void 0&&(tt===null?nt=i.TEXTURE0+Y-1:nt=tt);let st=vt[nt];st===void 0&&(st={type:void 0,texture:void 0},vt[nt]=st),(st.type!==D||st.texture!==q)&&(tt!==nt&&(i.activeTexture(nt),tt=nt),i.bindTexture(D,q||Lt[D]),st.type=D,st.texture=q)}function bn(){let D=vt[tt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function ct(){try{i.texSubImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function De(){try{i.texSubImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function v(){try{i.texStorage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function O(){try{i.texImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function et(){try{i.texImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function j(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function ot(D,q){f[D]!==q&&(i.pixelStorei(D,q),f[D]=q)}function ht(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function $(D){xt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),xt.copy(D))}function Z(D,q){let nt=l.get(q);nt===void 0&&(nt=new WeakMap,l.set(q,nt));let st=nt.get(D);st===void 0&&(st=i.getUniformBlockIndex(q,D.name),i.uniformBlockBinding(q,st,st),nt.set(D,st))}function lt(D,q,nt){let dt=l.get(q).get(D);c[dt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,nt),c[dt]=nt)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,vt={},d={},c={},g=new WeakMap,x=[],u=null,p=!1,m=null,_=null,E=null,M=null,R=null,w=null,y=null,T=new Pt(0,0,0),A=0,b=!1,I=null,P=null,L=null,U=null,V=null,J.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Wt,bindFramebuffer:Re,getBoundFramebuffer:Ut,drawBuffers:ce,useProgram:ve,setBlending:Ae,setMaterial:yn,setFlipSided:Me,setCullFace:Ln,setLineWidth:Be,setPolygonOffset:fn,setScissorTest:vn,activeTexture:Mn,bindTexture:k,unbindTexture:bn,compressedTexImage2D:be,compressedTexImage3D:Se,texImage2D:O,texImage3D:et,pixelStorei:ot,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:lt,texStorage2D:C,texStorage3D:v,texSubImage2D:ct,texSubImage3D:De,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Ht,scissor:ht,viewport:$,reset:bt}}function ny(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,h=new WeakMap,f=new Set,d,g=new WeakMap,x=new Set,u=new FinalizationRegistry(C=>x.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,v){return p?new OffscreenCanvas(C,v):Xr("canvas")}function _(C,v,O){let et=1,j=Ht(C);if((j.width>O||j.height>O)&&(et=O/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ot=Math.floor(et*j.width),ht=Math.floor(et*j.height);d===void 0&&(d=m(ot,ht));let $=v?m(ot,ht):d;return $.width=ot,$.height=ht,$.getContext("2d").drawImage(C,0,0,ot,ht),Nt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ot+"x"+ht+")."),$}else return"data"in C&&Nt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function E(C){return C.type===sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,v,O,et,j,ot=!1){if(C!==null){if(i[C]!==void 0)return i[C];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8),O===i.UNSIGNED_SHORT&&ht&&($=ht.R16_EXT),O===i.SHORT&&ht&&($=ht.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),v===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8),O===i.UNSIGNED_SHORT&&ht&&($=ht.RG16_EXT),O===i.SHORT&&ht&&($=ht.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&ht&&($=ht.RGB16_EXT),O===i.SHORT&&ht&&($=ht.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),v===i.RGBA){let Z=ot?Wr:ee.getTransfer(j);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=Z===le?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ht&&($=ht.RGBA16_EXT),O===i.SHORT&&ht&&($=ht.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function y(C,v){let O;return C?v===null||v===Gn||v===gs?O=i.DEPTH24_STENCIL8:v===sn?O=i.DEPTH32F_STENCIL8:v===hr&&(O=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Gn||v===gs?O=i.DEPTH_COMPONENT24:v===sn?O=i.DEPTH_COMPONENT32F:v===hr&&(O=i.DEPTH_COMPONENT16),O}function T(C,v){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Te&&C.minFilter!==tn?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function A(C){let v=new WeakRef(C);n.get(C).__ref=v,x.add(v),u.register(C,v,v)}function b(C){let v=n.get(C).__ref;v!==void 0&&(x.delete(v),u.unregister(v))}function I(C){L(C.target)}function P(C){U(C.target)}function L(C){C.removeEventListener("dispose",I),b(C),Y(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function U(C){C.removeEventListener("dispose",P),b(C),Q(C)}function V(){for(let C of x){let v=C.deref();v!==void 0&&(v.isRenderTarget===!0?U(v):L(v))}x.clear(),f.clear()}function Y(C){let v=n.get(C);if(v.__webglInit===void 0)return;let O=C.source,et=g.get(O);if(et){let j=et[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(C),Object.keys(et).length===0&&g.delete(O)}n.remove(C)}function H(C){let v=n.get(C);i.deleteTexture(v.__webglTexture);let O=C.source,et=g.get(O);delete et[v.__cacheKey],a.memory.textures--}function Q(C){let v=n.get(C);v.__depthDisposeCallback&&v.__depthDisposeCallback();let O=C.depthTexture;if(O&&O.renderTarget===C&&L(O),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let ot=0;ot<v.__webglFramebuffer[j].length;ot++)i.deleteFramebuffer(v.__webglFramebuffer[j][ot]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let et=C.textures;for(let j=0,ot=et.length;j<ot;j++){let ht=n.get(et[j]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(C)}let X=0;function tt(){X=0}function vt(){return X}function Mt(C){X=C}function Jt(){let C=X;return C>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function J(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.mipmapsAutoUpdate),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function xt(C,v){let O=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let et=C.image;if(et===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(O,C,v);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function St(C,v){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){Ae(O,C,v);return}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function Lt(C,v){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){Ae(O,C,v);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function _t(C,v){let O=n.get(C);if(C.version>0&&O.__version!==C.version){yn(O,C,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let Wt={[Ys]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},Re={[Te]:i.NEAREST,[il]:i.NEAREST_MIPMAP_NEAREST,[mh]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[Vf]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},Ut={[qf]:i.NEVER,[wh]:i.ALWAYS,[Yf]:i.LESS,[bh]:i.LEQUAL,[$f]:i.EQUAL,[Sh]:i.GEQUAL,[Zf]:i.GREATER,[Kf]:i.NOTEQUAL};function ce(C,v){let O=v.magFilter,et=v.minFilter;if(v.type===sn&&v.format!==ni&&v.format!==oi&&t.has("OES_texture_float_linear")===!1&&((O!==Te||et!==Te&&et!==il)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Te,et=et!==Te&&et!==tn&&v.mipmaps.length>0?il:Te),i.texParameteri(C,i.TEXTURE_WRAP_S,Wt[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Wt[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Wt[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Re[O]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Re[et]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ut[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Te||v.minFilter!==mh&&v.minFilter!==ms||v.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ve(C,v){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",I),A(v));let et=v.source,j=g.get(et);j===void 0&&(j={},g.set(et,j));let ot=J(v);if(ot!==C.__cacheKey){j[ot]===void 0&&(j[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),j[ot].usedTimes++;let ht=j[C.__cacheKey];ht!==void 0&&(j[C.__cacheKey].usedTimes--,ht.usedTimes===0&&H(v)),C.__cacheKey=ot,C.__webglTexture=j[ot].texture}return O}function Qt(C,v,O){return Math.floor(Math.floor(C/O)/v)}function Oe(C,v,O,et){let ot=C.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,et,v.data);else{ot.sort((bt,D)=>bt.start-D.start);let ht=0;for(let bt=1;bt<ot.length;bt++){let D=ot[ht],q=ot[bt],nt=D.start+D.count,st=Qt(q.start,v.width,4),dt=Qt(D.start,v.width,4);q.start<=nt+1&&st===dt&&Qt(q.start+q.count-1,v.width,4)===st?D.count=Math.max(D.count,q.start+q.count-D.start):(++ht,ot[ht]=q)}ot.length=ht+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let bt=0,D=ot.length;bt<D;bt++){let q=ot[bt],nt=Math.floor(q.start/4),st=Math.ceil(q.count/4),dt=nt%v.width,pt=Math.floor(nt/v.width),kt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,dt,pt,kt,it,O,et,v.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function Ae(C,v,O){let et=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=i.TEXTURE_3D);let j=ve(C,v),ot=v.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+O);let ht=n.get(ot);if(ot.version!==ht.__version||j===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let it=ee.getPrimaries(ee.workingColorSpace),Xt=v.colorSpace===wi?null:ee.getPrimaries(v.colorSpace),Et=v.colorSpace===wi||it===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=_(v.image,!1,s.maxTextureSize);Z=Ft(v,Z);let lt=r.convert(v.format,v.colorSpace),bt=r.convert(v.type),D=w(v.internalFormat,lt,bt,v.normalized,v.colorSpace,v.isVideoTexture);ce(et,v);let q,nt=v.mipmaps,st=v.isVideoTexture!==!0,dt=ht.__version===void 0||j===!0,pt=ot.dataReady,kt=T(v,Z);if(v.isDepthTexture)D=y(v.format===oi,v.type),dt&&(st?e.texStorage2D(i.TEXTURE_2D,1,D,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,D,Z.width,Z.height,0,lt,bt,null));else if(v.isDataTexture)if(nt.length>0){st&&dt&&e.texStorage2D(i.TEXTURE_2D,kt,D,nt[0].width,nt[0].height);for(let it=0,Xt=nt.length;it<Xt;it++)q=nt[it],st?pt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,bt,q.data):e.texImage2D(i.TEXTURE_2D,it,D,q.width,q.height,0,lt,bt,q.data);v.generateMipmaps=!1}else st?(dt&&e.texStorage2D(i.TEXTURE_2D,kt,D,Z.width,Z.height),pt&&Oe(v,Z,lt,bt)):e.texImage2D(i.TEXTURE_2D,0,D,Z.width,Z.height,0,lt,bt,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){st&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,D,nt[0].width,nt[0].height,Z.depth);for(let it=0,Xt=nt.length;it<Xt;it++)if(q=nt[it],v.format!==Hn)if(lt!==null)if(st){if(pt)if(v.layerUpdates.size>0){let Et=Ih(q.width,q.height,v.format,v.type);for(let mt of v.layerUpdates){let qt=q.data.subarray(mt*Et/q.data.BYTES_PER_ELEMENT,(mt+1)*Et/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,mt,q.width,q.height,1,lt,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Z.depth,lt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,D,q.width,q.height,Z.depth,0,q.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Z.depth,lt,bt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,D,q.width,q.height,Z.depth,0,lt,bt,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{st&&dt&&e.texStorage2D(i.TEXTURE_2D,kt,D,nt[0].width,nt[0].height);for(let it=0,Xt=nt.length;it<Xt;it++)q=nt[it],v.format!==Hn?lt!==null?st?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,it,D,q.width,q.height,0,q.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?pt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,bt,q.data):e.texImage2D(i.TEXTURE_2D,it,D,q.width,q.height,0,lt,bt,q.data)}else if(v.isDataArrayTexture)if(st){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,D,Z.width,Z.height,Z.depth),pt)if(v.layerUpdates.size>0){let it=Ih(Z.width,Z.height,v.format,v.type);for(let Xt of v.layerUpdates){let Et=Z.data.subarray(Xt*it/Z.data.BYTES_PER_ELEMENT,(Xt+1)*it/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,Z.width,Z.height,1,lt,bt,Et)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,lt,bt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Z.width,Z.height,Z.depth,0,lt,bt,Z.data);else if(v.isData3DTexture)st?(dt&&e.texStorage3D(i.TEXTURE_3D,kt,D,Z.width,Z.height,Z.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,lt,bt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,D,Z.width,Z.height,Z.depth,0,lt,bt,Z.data);else if(v.isFramebufferTexture){if(dt)if(st)e.texStorage2D(i.TEXTURE_2D,kt,D,Z.width,Z.height);else{let it=Z.width,Xt=Z.height;for(let Et=0;Et<kt;Et++)e.texImage2D(i.TEXTURE_2D,Et,D,it,Xt,0,lt,bt,null),it>>=1,Xt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==it){it.appendChild(Z),f.add(v),it.onpaint=qt=>{let Ce=qt.changedElements;for(let Dn of f)Ce.includes(Dn.image)&&(Dn.needsUpdate=!0)},it.requestPaint();return}let Xt;try{Xt=it.getElementImageDefaultSize(Z)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;it.requestPaint();return}let Et=Math.ceil(Xt.width),mt=Math.ceil(Xt.height);if(Et===0||mt===0)return;(dt||C.__width!==Et||C.__height!==mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Et,mt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Et,C.__height=mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Et,height:mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&dt){let it=Ht(nt[0]);e.texStorage2D(i.TEXTURE_2D,kt,D,it.width,it.height)}for(let it=0,Xt=nt.length;it<Xt;it++)q=nt[it],st?pt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,bt,q):e.texImage2D(i.TEXTURE_2D,it,D,lt,bt,q);v.generateMipmaps=!1}else if(st){if(dt){let it=Ht(Z);e.texStorage2D(i.TEXTURE_2D,kt,D,it.width,it.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,bt,Z)}else e.texImage2D(i.TEXTURE_2D,0,D,lt,bt,Z);E(v)&&v.mipmapsAutoUpdate===!0&&M(et),ht.__version=ot.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function yn(C,v,O){if(v.image.length!==6)return;let et=ve(C,v),j=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);let ot=n.get(j);if(j.version!==ot.__version||et===!0){e.activeTexture(i.TEXTURE0+O);let ht=ee.getPrimaries(ee.workingColorSpace),$=v.colorSpace===wi?null:ee.getPrimaries(v.colorSpace),Z=v.colorSpace===wi||ht===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let lt=v.isCompressedTexture||v.image[0].isCompressedTexture,bt=v.image[0]&&v.image[0].isDataTexture,D=[];for(let mt=0;mt<6;mt++)!lt&&!bt?D[mt]=_(v.image[mt],!0,s.maxCubemapSize):D[mt]=bt?v.image[mt].image:v.image[mt],D[mt]=Ft(v,D[mt]);let q=D[0],nt=r.convert(v.format,v.colorSpace),st=r.convert(v.type),dt=w(v.internalFormat,nt,st,v.normalized,v.colorSpace),pt=v.isVideoTexture!==!0,kt=ot.__version===void 0||et===!0,it=j.dataReady,Xt=T(v,q);ce(i.TEXTURE_CUBE_MAP,v);let Et;if(v.isDepthTexture){if(dt=y(v.format===oi,v.type),kt)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,q.width,q.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,q.width,q.height,0,nt,st,null)}else if(lt){pt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,dt,q.width,q.height);for(let mt=0;mt<6;mt++){Et=D[mt].mipmaps;for(let qt=0;qt<Et.length;qt++){let Ce=Et[qt];v.format!==Hn?nt!==null?pt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt,0,0,Ce.width,Ce.height,nt,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt,dt,Ce.width,Ce.height,0,Ce.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt,0,0,Ce.width,Ce.height,nt,st,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt,dt,Ce.width,Ce.height,0,nt,st,Ce.data)}}}else{if(Et=v.mipmaps,pt&&kt){Et.length>0&&Xt++;let mt=Ht(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,dt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(bt){pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,D[mt].width,D[mt].height,nt,st,D[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,D[mt].width,D[mt].height,0,nt,st,D[mt].data);for(let qt=0;qt<Et.length;qt++){let Dn=Et[qt].image[mt].image;pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt+1,0,0,Dn.width,Dn.height,nt,st,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt+1,dt,Dn.width,Dn.height,0,nt,st,Dn.data)}}else{pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,nt,st,D[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,nt,st,D[mt]);for(let qt=0;qt<Et.length;qt++){let Ce=Et[qt];pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt+1,0,0,nt,st,Ce.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt+1,dt,nt,st,Ce.image[mt])}}}E(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ot.__version=j.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Me(C,v,O,et,j,ot){let ht=r.convert(O.format,O.colorSpace),$=r.convert(O.type),Z=w(O.internalFormat,ht,$,O.normalized,O.colorSpace),lt=n.get(v),bt=n.get(O);if(bt.__renderTarget=v,!lt.__hasExternalTextures){let D=Math.max(1,v.width>>ot),q=Math.max(1,v.height>>ot);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ot,Z,D,q,v.depth,0,ht,$,null):e.texImage2D(j,ot,Z,D,q,0,ht,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ct(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,bt.__webglTexture,0,Se(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,bt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ln(C,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){let et=v.depthTexture,j=et&&et.isDepthTexture?et.type:null,ot=y(v.stencilBuffer,j),ht=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(v),ot,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(v),ot,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ot,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,C)}else{let et=v.textures;for(let j=0;j<et.length;j++){let ot=et[j],ht=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),Z=w(ot.internalFormat,ht,$,ot.normalized,ot.colorSpace);ct(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(v),Z,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(v),Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(C,v,O){let et=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let ot=et?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||ot.width!==v.width||ot.height!==v.height)&&(ot.width=v.width,ot.height=v.height,v.depthTexture.needsUpdate=!0),et?_t(v.depthTexture,0):xt(v.depthTexture,0);let ht=j.__webglTexture,$=Se(v),Z=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,lt=v.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ni)ct(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Z,ht,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Z,ht,0);else if(v.depthTexture.format===oi)ct(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Z,ht,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Z,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fn(C){let v=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=et}if(C.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let et=0;et<6;et++)Be(v.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?Be(v.__webglFramebuffer[0],C,0):Be(v.__webglFramebuffer,C,0);else if(O){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=i.createRenderbuffer(),Ln(v.__webglDepthbuffer[et],C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ln(v.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(C,v,O){let et=n.get(C);v!==void 0&&Me(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&fn(C)}function Mn(C){let v=C.texture,O=n.get(C),et=n.get(v);C.addEventListener("dispose",P),A(C);let j=C.textures,ot=C.isWebGLCubeRenderTarget===!0,ht=j.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=v.version,a.memory.textures++),ot){O.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){O.__webglFramebuffer[$]=[];for(let Z=0;Z<v.mipmaps.length;Z++)O.__webglFramebuffer[$][Z]=i.createFramebuffer()}else O.__webglFramebuffer[$]=i.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)O.__webglFramebuffer[$]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ht)for(let $=0,Z=j.length;$<Z;$++){let lt=n.get(j[$]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ct(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let Z=j[$];O.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[$]);let lt=r.convert(Z.format,Z.colorSpace),bt=r.convert(Z.type),D=w(Z.internalFormat,lt,bt,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),q=Se(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,O.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ln(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ce(i.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)Me(O.__webglFramebuffer[$][Z],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else Me(O.__webglFramebuffer[$],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let $=0,Z=j.length;$<Z;$++){let lt=j[$],bt=n.get(lt),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,bt.__webglTexture),ce(D,lt),Me(O.__webglFramebuffer,C,lt,i.COLOR_ATTACHMENT0+$,D,0),E(lt)&&M(D)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),ce($,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)Me(O.__webglFramebuffer[Z],C,v,i.COLOR_ATTACHMENT0,$,Z);else Me(O.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,$,0);E(v)?M($):v.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&fn(C)}function k(C){let v=C.textures;for(let O=0,et=v.length;O<et;O++){let j=v[O];if(E(j)&&j.mipmapsAutoUpdate===!0){let ot=R(C),ht=n.get(j).__webglTexture;e.bindTexture(ot,ht),M(ot),e.unbindTexture()}}}let bn=[];function be(C){if(C.samples>0){if(ct(C)===!1){let v=C.textures,O=C.width,et=C.height,j=i.COLOR_BUFFER_BIT,ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(C),$=v.length>1;if($)for(let lt=0;lt<v.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<v.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let bt=n.get(v[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,O,et,0,0,O,et,j,i.NEAREST),c===!0&&(bn.length=0,bn.push(i.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&bn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let lt=0;lt<v.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let bt=n.get(v[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Se(C){return Math.min(s.maxSamples,C.samples)}function ct(C){let v=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function De(C){let v=a.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function Ft(C,v){let O=C.colorSpace,et=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Hr&&O!==wi&&(ee.getTransfer(O)===le?(et!==Hn||j!==cn)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",O)),v}function Ht(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Jt,this.resetTextureUnits=tt,this.getTextureUnits=vt,this.setTextureUnits=Mt,this.setTexture2D=xt,this.setTexture2DArray=St,this.setTexture3D=Lt,this.setTextureCube=_t,this.rebindTextures=vn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=fn,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ct,this.dispose=V}function iy(i,t){function e(n,s=wi){let r,a=ee.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===xh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===Hn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===fl||n===dl||n===pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===xl||n===_l||n===yl||n===xa||n===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_l)return r.COMPRESSED_R11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ul||n===Fl||n===kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ul)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===Bl||n===_a||n===zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,g=null,x=null,u=typeof XRWebGLBinding<"u",p=new Xh,m={},_=e.getContextAttributes(),E=null,M=null,R=[],w=[],y=new Ct,T=null,A=null,b=new Ge;b.viewport=new de;let I=new Ge;I.viewport=new de;let P=[b,I],L=new tl,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let xt=R[J];return xt===void 0&&(xt=new Js,R[J]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(J){let xt=R[J];return xt===void 0&&(xt=new Js,R[J]=xt),xt.getGripSpace()},this.getHand=function(J){let xt=R[J];return xt===void 0&&(xt=new Js,R[J]=xt),xt.getHandSpace()};function Y(J){let xt=w.indexOf(J.inputSource);if(xt===-1)return;let St=R[xt];St!==void 0&&(St.update(J.inputSource,J.frame,l||a),St.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<R.length;J++){let xt=w[J];xt!==null&&(w[J]=null,R[J].disconnect(xt))}U=null,V=null,p.reset();for(let J in m)delete m[J];if(t.setRenderTarget(E),g=null,d=null,f=null,s=null,M=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),A!==null){let J=A.camera;J.fov=A.fov,J.zoom=A.zoom,J.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&u&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),u&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Lt=null,_t=null;_.depth&&(_t=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?oi:ni,Lt=_.stencil?gs:Gn);let Wt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ke(d.textureWidth,d.textureHeight,{format:Hn,type:cn,depthTexture:new Mi(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Ke(g.framebufferWidth,g.framebufferHeight,{format:Hn,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(J){for(let xt=0;xt<J.removed.length;xt++){let St=J.removed[xt],Lt=w.indexOf(St);Lt>=0&&(w[Lt]=null,R[Lt].disconnect(St))}for(let xt=0;xt<J.added.length;xt++){let St=J.added[xt],Lt=w.indexOf(St);if(Lt===-1){for(let Wt=0;Wt<R.length;Wt++)if(Wt>=w.length){w.push(St),Lt=Wt;break}else if(w[Wt]===null){w[Wt]=St,Lt=Wt;break}if(Lt===-1)break}let _t=R[Lt];_t&&_t.connect(St)}}function X(J,xt){xt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(xt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let xt=J.near,St=J.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(St=p.depthFar)),L.near=I.near=b.near=xt,L.far=I.far=b.far=St,(U!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,V=L.far),L.layers.mask=J.layers.mask|6,b.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Lt=J.parent,_t=L.cameras;X(L,Lt);for(let Wt=0;Wt<_t.length;Wt++)X(_t[Wt],Lt);L.projectionMatrix.copy(b.projectionMatrix),L.projectionMatrixInverse.copy(b.projectionMatrixInverse),A===null&&J.isPerspectiveCamera&&(A={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,L,Lt)};function tt(J,xt,St){St===null?J.matrix.copy(xt.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(xt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(xt.projectionMatrix),J.projectionMatrixInverse.copy(xt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Lo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&g===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(J){return m[J]};let vt=null;function Mt(J,xt){if(h=xt.getViewerPose(l||a),x=xt,h!==null){let St=h.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let Lt=!1;St.length!==L.cameras.length&&(L.cameras.length=0,Lt=!0);for(let Ut=0;Ut<St.length;Ut++){let ce=St[Ut],ve=null;if(g!==null)ve=g.getViewport(ce);else{let Oe=f.getViewSubImage(d,ce);ve=Oe.viewport,Ut===0&&(t.setRenderTargetTextures(M,Oe.colorTexture,Oe.depthStencilTexture),t.setRenderTarget(M))}let Qt=P[Ut];Qt===void 0&&(Qt=new Ge,Qt.layers.enable(Ut),Qt.viewport=new de,P[Ut]=Qt),Qt.matrix.fromArray(ce.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ce.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ve.x,ve.y,ve.width,ve.height),Ut===0&&(L.matrix.copy(Qt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Lt===!0&&L.cameras.push(Qt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){f=n.getBinding();let Ut=f.getDepthInformation(St[0]);Ut&&Ut.isValid&&Ut.texture&&p.init(Ut,s.renderState)}if(_t&&_t.includes("camera-access")&&u){t.state.unbindTexture(),f=n.getBinding();for(let Ut=0;Ut<St.length;Ut++){let ce=St[Ut].camera;if(ce){let ve=m[ce];ve||(ve=new ia,m[ce]=ve);let Qt=f.getCameraImage(ce);ve.sourceTexture=Qt}}}}for(let St=0;St<R.length;St++){let Lt=w[St],_t=R[St];Lt!==null&&_t!==void 0&&_t.update(Lt,xt,l||a)}vt&&vt(J,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),x=null}let Jt=new Cd;Jt.setAnimationLoop(Mt),this.setAnimationLoop=function(J){vt=J},this.dispose=function(){}}},ay=new ae,Bd=new Vt;Bd.set(-1,0,0,0,1,0,0,0,1);function oy(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Eh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&g(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),u(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,_,E):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===We&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===We&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),E=_.envMap,M=_.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Bd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=E*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function u(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ly(i,t,e,n){let s={},r={};function a(_,E){let M=E.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,E){let M=s[_.id];M===void 0&&(x(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",p));let R=E.program;n.updateUBOMapping(_,R);let w=t.render.frame;r[_.id]!==w&&(l(_),r[_.id]=w)}function c(_){let E=i.createBuffer(),M=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(_){let E=s[_.id],M=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,y=M.length;w<y;w++){let T=M[w];if(Array.isArray(T))for(let A=0,b=T.length;A<b;A++)h(T[A],w,A,R);else h(T,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,E,M,R){if(d(_,E,M,R)===!0){let w=_.__offset,y=_.value;if(Array.isArray(y)){let T=0;for(let A=0;A<y.length;A++){let b=y[A],I=u(b,!0);f(b,_.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function f(_,E,M){typeof _=="number"||typeof _=="boolean"?E[M]=_:_.isMatrix3?(E[M]=_.elements[0],E[M+1]=_.elements[1],E[M+2]=_.elements[2],E[M+3]=0,E[M+4]=_.elements[3],E[M+5]=_.elements[4],E[M+6]=_.elements[5],E[M+7]=0,E[M+8]=_.elements[6],E[M+9]=_.elements[7],E[M+10]=_.elements[8],E[M+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-M),M):_.toArray(E,M)}function d(_,E,M,R){let w=_.value,y=E+"_"+M;if(Array.isArray(w)){R[y]===void 0&&(R[y]=[]);let T=R[y],A=!1;for(let b=0;b<w.length;b++)g(w[b],T,b)===!0&&(A=!0);return A}return g(w,R,y)}function g(_,E,M){if(E[M]===void 0)return typeof _=="number"||typeof _=="boolean"?E[M]=_:ArrayBuffer.isView(_)?E[M]=_.slice():E[M]=_.clone(),!0;{let R=E[M];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return E[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function x(_){let E=_.uniforms,M=0,R=16;for(let y=0,T=E.length;y<T;y++){let A=Array.isArray(E[y])?E[y]:[E[y]];for(let b=0,I=A.length;b<I;b++){let P=A[b],L=Array.isArray(P.value)?P.value:[P.value],U=Array.isArray(E[y])||Array.isArray(P.value),V=M;for(let H=0,Q=L.length;H<Q;H++){let X=L[H],tt=u(X,U),vt=M%R,Mt=vt%tt.boundary,Jt=vt+Mt;M+=Mt,Jt!==0&&R-Jt<tt.storage&&(M+=R-Jt),H===0&&(V=M),M+=tt.storage}let Y=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new Y((M-V)/Float32Array.BYTES_PER_ELEMENT),P.__offset=V}}let w=M%R;return w>0&&(M+=R-w),_.__size=M,_.__cache={},this}function u(_,E){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let E=_.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function hy(){return li===null&&(li=new Qr(cy,16,16,zi,Vn),li.name="DFG_LUT",li.minFilter=tn,li.magFilter=tn,li.wrapS=ti,li.wrapT=ti,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Yl=class{constructor(t={}){let{canvas:e=Jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=cn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let u=g,p=new Set([hl,cl,ll]),m=new Set([cn,Gn,hr,gs,rl,al]),_=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,y=[],T=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,I=!1,P=null,L=null,U=null,V=null;this._outputColorSpace=ze;let Y=0,H=0,Q=null,X=-1,tt=null,vt=new de,Mt=new de,Jt=null,J=new Pt(0),xt=0,St=e.width,Lt=e.height,_t=1,Wt=null,Re=null,Ut=new de(0,0,St,Lt),ce=new de(0,0,St,Lt),ve=!1,Qt=new Li,Oe=new Fo,Ae=!1,yn=!1,Me=new ae,Ln=new F,Be=new de,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vn=!1;function Mn(){return Q===null?_t:1}let k=n;function bn(S,N){return e.getContext(S,N)}let be,Se,ct,De,Ft,Ht,C,v,O,et,j,ot,ht,$,Z,lt,bt,D,q,nt,st,dt,pt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",mt,!1),k===null){let N="webgl2";if(k=bn(N,S),k===null)throw bn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(S){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Dt("WebGLRenderer: "+S.message),S}function kt(){be=new Mx(k),be.init(),st=new iy(k,be),Se=new hx(k,be,t,st),ct=new ey(k,be),Se.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),L=k.createFramebuffer(),U=k.createFramebuffer(),V=k.createFramebuffer(),De=new wx(k),Ft=new G_,Ht=new ny(k,be,ct,Ft,Se,st,De),C=new vx(b),v=new Sm(k),dt=new lx(k,v),O=new bx(k,v,De,dt),et=new Ax(k,O,v,dt,De),D=new Tx(k,Se,Ht),Z=new ux(Ft),j=new z_(b,C,be,Se,dt,Z),ot=new oy(b,Ft),ht=new H_,$=new Z_(be),bt=new ox(b,C,ct,et,x,c),lt=new ty(b,et,Se),pt=new ly(k,De,Se,ct),q=new cx(k,be,De),nt=new Sx(k,be,De),De.programs=j.programs,b.capabilities=Se,b.extensions=be,b.properties=Ft,b.renderLists=ht,b.shadowMap=lt,b.state=ct,b.info=De}u!==cn&&(A=new Rx(u,e.width,e.height,o,s,r));let it=new qh(b,k);this.xr=it,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let S=be.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=be.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(S){S===void 0||S===_t||(_t=S,this.setSize(St,Lt,!1))},this.getSize=function(S){return S.set(St,Lt)},this.setSize=function(S,N,W=!0){if(it.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=S,Lt=N,e.width=Math.floor(S*_t),e.height=Math.floor(N*_t),W===!0&&(e.style.width=S+"px",e.style.height=N+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(St*_t,Lt*_t).floor()},this.setDrawingBufferSize=function(S,N,W){St=S,Lt=N,_t=W,e.width=Math.floor(S*W),e.height=Math.floor(N*W),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(u===cn){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(vt)},this.getViewport=function(S){return S.copy(Ut)},this.setViewport=function(S,N,W,B){S.isVector4?Ut.set(S.x,S.y,S.z,S.w):Ut.set(S,N,W,B),ct.viewport(vt.copy(Ut).multiplyScalar(Mn()).round())},this.getScissor=function(S){return S.copy(ce)},this.setScissor=function(S,N,W,B){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,N,W,B),ct.scissor(Mt.copy(ce).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(S){ct.setScissorTest(ve=S)},this.setOpaqueSort=function(S){Wt=S},this.setTransparentSort=function(S){Re=S},this.getClearColor=function(S){return S.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let B=0;if(S){let z=!1;if(Q!==null){let ut=Q.texture.format;z=p.has(ut)}if(z){let ut=Q.texture.type,wt=m.has(ut),ft=bt.getClearColor(),yt=bt.getClearAlpha(),It=ft.r,Ot=ft.g,te=ft.b;wt?(_[0]=It,_[1]=Ot,_[2]=te,_[3]=yt,k.clearBufferuiv(k.COLOR,0,_)):(E[0]=It,E[1]=Ot,E[2]=te,E[3]=yt,k.clearBufferiv(k.COLOR,0,E))}else B|=k.COLOR_BUFFER_BIT}N&&(B|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&k.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),P=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),A!==null&&A.dispose(),bt.dispose(),ht.dispose(),$.dispose(),Ht.dispose(),Ft.dispose(),C.dispose(),et.dispose(),O.dispose(),dt.dispose(),pt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Mu),it.removeEventListener("sessionend",bu),qi.stop()};function Xt(S){S.preventDefault(),qr("WebGLRenderer: Context Lost."),I=!0}function Et(){qr("WebGLRenderer: Context Restored."),I=!1;let S=De.autoReset,N=lt.enabled,W=lt.autoUpdate,B=lt.needsUpdate,z=lt.type;kt(),De.autoReset=S,lt.enabled=N,lt.autoUpdate=W,lt.needsUpdate=B,lt.type=z}function mt(S){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function qt(S){let N=S.target;N.removeEventListener("dispose",qt),Ce(N)}function Ce(S){Dn(S),Ft.remove(S)}function Dn(S){let N=Ft.get(S).programs;N!==void 0&&(N.forEach(function(W){j.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,B,z,ut){N===null&&(N=fn);let wt=z.isMesh&&z.matrixWorld.determinantAffine()<0,ft=Mp(S,N,W,B,z);ct.setMaterial(B,wt);let yt=W.index,It=1;if(B.wireframe===!0){if(yt=O.getWireframeAttribute(W),yt===void 0)return;It=2}let Ot=W.drawRange,te=W.attributes.position,At=Ot.start*It,Kt=(Ot.start+Ot.count)*It;ut!==null&&(At=Math.max(At,ut.start*It),Kt=Math.min(Kt,(ut.start+ut.count)*It)),yt!==null?(At=Math.max(At,0),Kt=Math.min(Kt,yt.count)):te!=null&&(At=Math.max(At,0),Kt=Math.min(Kt,te.count));let Ee=Kt-At;if(Ee<0||Ee===1/0)return;dt.setup(z,B,ft,W,yt);let pe,fe=q;if(yt!==null&&(pe=v.get(yt),fe=nt,fe.setIndex(pe)),z.isMesh)B.wireframe===!0?(ct.setLineWidth(B.wireframeLinewidth*Mn()),fe.setMode(k.LINES)):fe.setMode(k.TRIANGLES);else if(z.isLine){let qe=B.linewidth;qe===void 0&&(qe=1),ct.setLineWidth(qe*Mn()),z.isLineSegments?fe.setMode(k.LINES):z.isLineLoop?fe.setMode(k.LINE_LOOP):fe.setMode(k.LINE_STRIP)}else z.isPoints?fe.setMode(k.POINTS):z.isSprite&&fe.setMode(k.TRIANGLES);if(z.isBatchedMesh)if(be.get("WEBGL_multi_draw"))fe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let qe=z._multiDrawStarts,Tt=z._multiDrawCounts,je=z._multiDrawCount,re=yt?v.get(yt).bytesPerElement:1,Yi=Ft.get(B).currentProgram.getUniforms();for(let Ye=0;Ye<je;Ye++)Yi.setValue(k,"_gl_DrawID",Ye),fe.render(qe[Ye]/re,Tt[Ye])}else if(z.isInstancedMesh)fe.renderInstances(At,Ee,z.count);else if(W.isInstancedBufferGeometry){let qe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Tt=Math.min(W.instanceCount,qe);fe.renderInstances(At,Ee,Tt)}else fe.render(At,Ee)};function vu(S,N,W,B){P!==null&&S.isNodeMaterial&&P.setObject(B,S),Ae===!0&&Z.setState(S,W,!1),S.transparent===!0&&S.side===ai&&S.forceSinglePass===!1?(S.side=We,S.needsUpdate=!0,Tr(S,N,B),S.side=Oi,S.needsUpdate=!0,Tr(S,N,B),S.side=ai):Tr(S,N,B)}this.compile=function(S,N,W=null){W===null&&(W=S),P!==null&&P.renderStart(S,N,W),w=$.get(W),w.init(N),T.push(w),W.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),S!==W&&S.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),yn=this.localClippingEnabled,Ae=Z.init(this.clippingPlanes,yn),Ae===!0&&Z.setGlobalState(this.clippingPlanes,N),P!==null&&lt.render(w.state.shadowsArray,W,N);let B=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ut=z.material;if(ut)if(Array.isArray(ut))for(let wt=0;wt<ut.length;wt++){let ft=ut[wt];vu(ft,W,N,z),B.add(ft)}else vu(ut,W,N,z),B.add(ut)}),w=T.pop(),P!==null&&P.renderEnd(),B},this.compileAsync=function(S,N,W=null){let B=this.compile(S,N,W);return new Promise(z=>{function ut(){if(B.forEach(function(wt){let yt=Ft.get(wt).currentProgram;(yt===void 0||yt.isReady())&&B.delete(wt)}),B.size===0){z(S);return}setTimeout(ut,10)}be.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let mc=null;function yp(S){mc&&mc(S)}function Mu(){qi.stop()}function bu(){qi.start()}let qi=new Cd;qi.setAnimationLoop(yp),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(S){mc=S,it.setAnimationLoop(S),S===null?qi.stop():qi.start()},it.addEventListener("sessionstart",Mu),it.addEventListener("sessionend",bu),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(S,N);let W=it.enabled===!0&&it.isPresenting===!0,B=A!==null&&(Q===null||W)&&A.begin(b,Q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,N,Q),w=$.get(S,T.length),w.init(N),w.state.textureUnits=Ht.getTextureUnits(),T.push(w),Me.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Oe.setFromArrayCamera(N):Qt.setFromProjectionMatrix(Me,wn,N.reversedDepth),yn=this.localClippingEnabled,Ae=Z.init(this.clippingPlanes,yn),R=ht.get(S,y.length),R.init(),y.push(R),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let wt=b.xr.getDepthSensingMesh();wt!==null&&gc(wt,N,-1/0,b.sortObjects)}gc(S,N,0,b.sortObjects),R.finish(),P!==null&&P.updateLights(w.state.lightsArray),b.sortObjects===!0&&R.sort(Wt,Re),vn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,vn&&bt.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&Z.beginShadows();let z=w.state.shadowsArray;if(lt.render(z,S,N),Ae===!0&&Z.endShadows(),(B&&A.hasRenderPass())===!1){let wt=R.opaque,ft=R.transmissive;if(w.setupLights(),N.isArrayCamera){let yt=N.cameras;if(ft.length>0)for(let It=0,Ot=yt.length;It<Ot;It++){let te=yt[It];wu(wt,ft,S,te)}vn&&bt.render(S);for(let It=0,Ot=yt.length;It<Ot;It++){let te=yt[It];Su(R,S,te,te.viewport)}}else ft.length>0&&wu(wt,ft,S,N),vn&&bt.render(S),Su(R,S,N)}Q!==null&&H===0&&(Ht.updateMultisampleRenderTarget(Q),Ht.updateRenderTargetMipmap(Q)),B&&A.end(b),S.isScene===!0&&S.onAfterRender(b,S,N),dt.resetDefaultState(),X=-1,tt=null,T.pop(),T.length>0?(w=T[T.length-1],Ht.setTextureUnits(w.state.textureUnits),Ae===!0&&Z.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,P!==null&&P.renderEnd()};function gc(S,N,W,B){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let wt=N.isArrayCamera?Oe:Qt;if(!S.frustumCulled||S.intersectsFrustum(wt)){B&&Be.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Me);let ft=et.update(S),yt=S.material;yt.visible&&R.push(S,ft,yt,W,Be.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let wt=N.isArrayCamera?Oe:Qt;if(!S.frustumCulled||S.intersectsFrustum(wt)){let ft=et.update(S),yt=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Be.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Be.copy(ft.boundingSphere.center)),Be.applyMatrix4(S.matrixWorld).applyMatrix4(Me)),Array.isArray(yt)){let It=ft.groups;for(let Ot=0,te=It.length;Ot<te;Ot++){let At=It[Ot],Kt=yt[At.materialIndex];Kt&&Kt.visible&&R.push(S,ft,Kt,W,Be.z,At,N)}}else yt.visible&&R.push(S,ft,yt,W,Be.z,null,N)}}}let ut=S.children;for(let wt=0,ft=ut.length;wt<ft;wt++)gc(ut[wt],N,W,B)}function Su(S,N,W,B){let{opaque:z,transmissive:ut,transparent:wt}=S;w.setupLightsView(W),Ae===!0&&Z.setGlobalState(b.clippingPlanes,W),B&&ct.viewport(vt.copy(B)),z.length>0&&Fa(z,N,W),ut.length>0&&Fa(ut,N,W),wt.length>0&&Fa(wt,N,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function wu(S,N,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let At=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Ke(1,1,{generateMipmaps:!0,type:At?Vn:cn,minFilter:ms,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let ut=w.state.transmissionRenderTarget[B.id],wt=B.viewport||vt;ut.setSize(wt.z*b.transmissionResolutionScale,wt.w*b.transmissionResolutionScale);let ft=b.getRenderTarget(),yt=b.getActiveCubeFace(),It=b.getActiveMipmapLevel();b.setRenderTarget(ut),b.getClearColor(J),xt=b.getClearAlpha(),xt<1&&b.setClearColor(16777215,.5),b.clear(),vn&&bt.render(W);let Ot=b.toneMapping;b.toneMapping=Rn;let te=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),Ae===!0&&Z.setGlobalState(b.clippingPlanes,B),Fa(S,W,B),Ht.updateMultisampleRenderTarget(ut),Ht.updateRenderTargetMipmap(ut),be.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Kt=0,Ee=N.length;Kt<Ee;Kt++){let pe=N[Kt],{object:fe,geometry:qe,material:Tt,group:je}=pe;if(Tt.side===ai&&fe.layers.test(B.layers)){let re=Tt.side;Tt.side=We,Tt.needsUpdate=!0,Tu(fe,W,B,qe,Tt,je),Tt.side=re,Tt.needsUpdate=!0,At=!0}}At===!0&&(Ht.updateMultisampleRenderTarget(ut),Ht.updateRenderTargetMipmap(ut))}b.setRenderTarget(ft,yt,It),b.setClearColor(J,xt),te!==void 0&&(B.viewport=te),b.toneMapping=Ot}function Fa(S,N,W){let B=N.isScene===!0?N.overrideMaterial:null;for(let z=0,ut=S.length;z<ut;z++){let wt=S[z],{object:ft,geometry:yt,group:It}=wt,Ot=wt.material;Ot.allowOverride===!0&&B!==null&&(Ot=B),ft.layers.test(W.layers)&&Tu(ft,N,W,yt,Ot,It)}}function Tu(S,N,W,B,z,ut){P!==null&&z.isNodeMaterial&&P.setObject(S,z),S.onBeforeRender(b,N,W,B,z,ut),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(b,N,W,B,S,ut),z.transparent===!0&&z.side===ai&&z.forceSinglePass===!1?(z.side=We,z.needsUpdate=!0,b.renderBufferDirect(W,N,B,z,S,ut),z.side=Oi,z.needsUpdate=!0,b.renderBufferDirect(W,N,B,z,S,ut),z.side=ai):b.renderBufferDirect(W,N,B,z,S,ut),S.onAfterRender(b,N,W,B,z,ut)}function Au(S){let N=0;for(let W of S)W.texture!==null&&N++;return N}function Tr(S,N,W){N.isScene!==!0&&(N=fn);let B=Ft.get(S),z=w.state.lights,ut=w.state.shadowsArray,wt=z.state.version,ft=j.getParameters(S,z.state,ut,N,W,w.state.lightProbeGridArray),yt=j.getProgramCacheKey(ft),It=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;let Ot=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=C.get(S.envMap||B.environment,Ot),B.envMapRotation=B.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,It===void 0&&(S.addEventListener("dispose",qt),It=new Map,B.programs=It,B.programVariants=new Map);let te=It.get(yt);if(te!==void 0){if(B.currentProgram===te&&B.lightsStateVersion===wt)return Ru(S,ft),te}else ft.uniforms=j.getUniforms(S),P!==null&&S.isNodeMaterial&&P.build(S,W,ft),S.onBeforeCompile(ft,b),te=j.acquireProgram(ft,yt),It.set(yt,te),B.uniforms=ft.uniforms;let At=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=Z.uniform),Ru(S,ft),B.needsLights=Sp(S),B.lightsStateVersion=wt,B.needsLights&&(At.ambientLightColor.value=z.state.ambient,At.sunLights.value=z.state.sun,At.sunLightShadows.value=z.state.sunShadow,At.directionalLights.value=z.state.directional,At.directionalLightShadows.value=z.state.directionalShadow,At.spotLights.value=z.state.spot,At.spotLightShadows.value=z.state.spotShadow,At.rectAreaLights.value=z.state.rectArea,At.ltc_1.value=z.state.rectAreaLTC1,At.ltc_2.value=z.state.rectAreaLTC2,At.pointLights.value=z.state.point,At.pointLightShadows.value=z.state.pointShadow,At.hemisphereLights.value=z.state.hemi,At.sunShadowMatrix.value=z.state.sunShadowMatrix,At.sunShadowCascade.value=z.state.sunShadowCascade,At.directionalShadowMatrix.value=z.state.directionalShadowMatrix,At.spotLightMatrix.value=z.state.spotLightMatrix,At.spotLightMap.value=z.state.spotLightMap,At.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=Au(w.state.lightProbeGridArray),B.currentProgram=te,B.uniformsList=null,te}function vp(S,N,W,B,z){let ut=Ft.get(S),wt=ut.currentProgram.id+","+B+","+z,ft=ut.programVariants.get(wt);return ft===void 0?(ft=Tr(S,N,W),ut.programVariants.set(wt,ft)):(ut.currentProgram=ft,ut.uniformsList=null,ut.outputColorSpace=B,ut.toneMapping=z),ft}function Eu(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=ur.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Ru(S,N){let W=Ft.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Mp(S,N,W,B,z){N.isScene!==!0&&(N=fn),Ht.resetTextureUnits();let ut=N.fog,wt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,ft=Q===null?b.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ee.workingColorSpace,yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,It=C.get(B.envMap||wt,yt),Ot=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,te=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),At=!!W.morphAttributes.position,Kt=!!W.morphAttributes.normal,Ee=!!W.morphAttributes.color,pe=Rn;B.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(pe=b.toneMapping);let fe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,qe=fe!==void 0?fe.length:0,Tt=Ft.get(B),je=w.state.lights;if(Ae===!0&&(yn===!0||S!==tt)){let ge=S===tt&&B.id===X;Z.setState(B,S,ge)}let re=!1,Yi=!1;B.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==je.state.version||z.isBatchedMesh&&Tt.batching===!1||!z.isBatchedMesh&&Tt.batching===!0||z.isBatchedMesh&&Tt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Tt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Tt.instancing===!1||!z.isInstancedMesh&&Tt.instancing===!0||z.isSkinnedMesh&&Tt.skinning===!1||!z.isSkinnedMesh&&Tt.skinning===!0||z.isInstancedMesh&&Tt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Tt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Tt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Tt.instancingMorph===!1&&z.morphTexture!==null||Tt.envMap!==It||B.fog===!0&&Tt.fog!==ut||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Z.numPlanes||Tt.numIntersection!==Z.numIntersection)||Tt.vertexAlphas!==Ot||Tt.vertexTangents!==te||Tt.morphTargets!==At||Tt.morphNormals!==Kt||Tt.morphColors!==Ee||Tt.morphTargetsCount!==qe||Tt.numLightProbeGrids!==Au(w.state.lightProbeGridArray)?re=!0:(Tt.outputColorSpace!==ft||Tt.toneMapping!==pe)&&(Yi=!0):(re=!0,Tt.__version=B.version);let Ye=Tt.currentProgram;(re===!0||Yi===!0)&&(Ye=Yi===!0?vp(B,N,z,ft,pe):Tr(B,N,z),P&&B.isNodeMaterial&&P.onUpdateProgram(B,Ye,Tt));let ka=!1,Ei=!1,$i=!1,se=Ye.getUniforms(),ke=Tt.uniforms;if(ct.useProgram(Ye.program)&&(ka=!0,Ei=!0,$i=!0),B.id!==X&&(X=B.id,Ei=!0),ka||tt!==S){ct.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),se.setValue(k,"projectionMatrix",S.projectionMatrix),se.setValue(k,"viewMatrix",S.matrixWorldInverse);let Ne=se.map.cameraPosition;Ne!==void 0&&Ne.setValue(k,Ln.setFromMatrixPosition(S.matrixWorld)),Se.logarithmicDepthBuffer&&se.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&se.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,Ei=!0,$i=!0)}if(Tt.needsLights&&(je.state.sunShadowMap.length>0&&se.setValue(k,"sunShadowMap",je.state.sunShadowMap,Ht),je.state.directionalShadowMap.length>0&&se.setValue(k,"directionalShadowMap",je.state.directionalShadowMap,Ht),je.state.spotShadowMap.length>0&&se.setValue(k,"spotShadowMap",je.state.spotShadowMap,Ht),je.state.pointShadowMap.length>0&&se.setValue(k,"pointShadowMap",je.state.pointShadowMap,Ht)),z.isSkinnedMesh){se.setOptional(k,z,"bindMatrix"),se.setOptional(k,z,"bindMatrixInverse");let ge=z.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),se.setValue(k,"boneTexture",ge.boneTexture,Ht))}z.isBatchedMesh&&(se.setOptional(k,z,"batchingTexture"),se.setValue(k,"batchingTexture",z._matricesTexture,Ht),se.setOptional(k,z,"batchingIdTexture"),se.setValue(k,"batchingIdTexture",z._indirectTexture,Ht),se.setOptional(k,z,"batchingColorTexture"),z._colorsTexture!==null&&se.setValue(k,"batchingColorTexture",z._colorsTexture,Ht));let Nn=W.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&D.update(z,W,Ye),(Ei||Tt.receiveShadow!==z.receiveShadow)&&(Tt.receiveShadow=z.receiveShadow,se.setValue(k,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(ke.envMapIntensity.value=N.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=hy()),Ei){if(se.setValue(k,"toneMappingExposure",b.toneMappingExposure),Tt.needsLights&&bp(ke,$i),ut&&B.fog===!0&&ot.refreshFogUniforms(ke,ut),ot.refreshMaterialUniforms(ke,B,_t,Lt,w.state.transmissionRenderTarget[S.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ge=M,Ne=0;for(let $n of w.state.lightProbeGridArray)$n.texture!==null&&(ge.textures[Ne]=$n.texture,ge.min[Ne]=$n.boundingBox.min,ge.max[Ne]=$n.boundingBox.max,ge.resolution[Ne]=$n.resolution,ge.intensity[Ne]=$n.intensity,Ne++);for(let $n in ge)ge[$n].length=Ne;ke.probesSH.value=ge.textures,ke.probesMin.value=ge.min,ke.probesMax.value=ge.max,ke.probesResolution.value=ge.resolution,ke.probesIntensity.value=ge.intensity}ur.upload(k,Eu(Tt),ke,Ht)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ur.upload(k,Eu(Tt),ke,Ht),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&se.setValue(k,"center",z.center),se.setValue(k,"modelViewMatrix",z.modelViewMatrix),se.setValue(k,"normalMatrix",z.normalMatrix),se.setValue(k,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let ge=B.uniformsGroups;for(let Ne=0,$n=ge.length;Ne<$n;Ne++){let Iu=ge[Ne];pt.update(Iu,Ye),pt.bind(Iu,Ye)}}return Ye}function bp(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Sp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(S,N,W){let B=Ft.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ft.get(S.texture).__webglTexture=N,Ft.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let W=Ft.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,W=0){Q=S,Y=N,H=W;let B=null,z=!1,ut=!1;if(S){let ft=Ft.get(S);if(ft.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(k.FRAMEBUFFER,ft.__webglFramebuffer),vt.copy(S.viewport),Mt.copy(S.scissor),Jt=S.scissorTest,ct.viewport(vt),ct.scissor(Mt),ct.setScissorTest(Jt),X=-1;return}else if(ft.__webglFramebuffer===void 0)Ht.setupRenderTarget(S);else if(ft.__hasExternalTextures)Ht.rebindTextures(S,Ft.get(S.texture).__webglTexture,Ft.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ot=S.depthTexture;if(ft.__boundDepthTexture!==Ot){if(Ot!==null&&Ft.has(Ot)&&(S.width!==Ot.image.width||S.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(S)}}let yt=S.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ut=!0);let It=Ft.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(It[N])?B=It[N][W]:B=It[N],z=!0):S.samples>0&&Ht.useMultisampledRTT(S)===!1?B=Ft.get(S).__webglMultisampledFramebuffer:Array.isArray(It)?B=It[W]:B=It,vt.copy(S.viewport),Mt.copy(S.scissor),Jt=S.scissorTest}else vt.copy(Ut).multiplyScalar(_t).round(),Mt.copy(ce).multiplyScalar(_t).round(),Jt=ve;if(W!==0&&(B=L),ct.bindFramebuffer(k.FRAMEBUFFER,B)&&ct.drawBuffers(S,B),ct.viewport(vt),ct.scissor(Mt),ct.setScissorTest(Jt),z){let ft=Ft.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,W)}else if(ut){let ft=N;for(let yt=0;yt<S.textures.length;yt++){let It=Ft.get(S.textures[yt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+yt,It.__webglTexture,W,ft)}}else if(S!==null&&W!==0){let ft=Ft.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ft.__webglTexture,W)}X=-1};function Cu(S){let N=Ft.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Se.textureFormatReadable(S.format),N.__typeReadable=Se.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,W,B,z,ut,wt,ft=0){if(!(S&&S.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(yt=yt[wt]),Array.isArray(yt)&&(yt=yt[0]),yt){let It=ct.getBoundFramebuffer(k.READ_FRAMEBUFFER);ct.bindFramebuffer(k.READ_FRAMEBUFFER,yt);try{let Ot=S.textures[ft],te=Ot.format,At=Ot.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ft);let Kt=Cu(Ot);if(Kt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-B&&W>=0&&W<=S.height-z&&k.readPixels(N,W,B,z,st.convert(te),st.convert(At),ut)}finally{ct.bindFramebuffer(k.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,B,z,ut,wt,ft=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(yt=yt[wt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(N>=0&&N<=S.width-B&&W>=0&&W<=S.height-z){let It=ct.getBoundFramebuffer(k.READ_FRAMEBUFFER);ct.bindFramebuffer(k.READ_FRAMEBUFFER,yt);let Ot=S.textures[ft],te=Ot.format,At=Ot.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ft);let Kt=Cu(Ot);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ee),k.bufferData(k.PIXEL_PACK_BUFFER,ut.byteLength,k.STREAM_READ),k.readPixels(N,W,B,z,st.convert(te),st.convert(At),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(k.READ_FRAMEBUFFER,It);let pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Qf(k,pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ut),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ee),k.deleteSync(pe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){let B=Math.pow(2,-W),z=Math.floor(S.image.width*B),ut=Math.floor(S.image.height*B),wt=N!==null?N.x:0,ft=N!==null?N.y:0;Ht.setTexture2D(S,0),ct.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,wt,ft,z,ut),ct.unbindTexture()},this.copyTextureToTexture=function(S,N,W=null,B=null,z=0,ut=0){let wt,ft,yt,It,Ot,te,At,Kt,Ee,pe=S.isCompressedTexture?S.mipmaps[ut]:S.image;if(W!==null)wt=W.max.x-W.min.x,ft=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,It=W.min.x,Ot=W.min.y,te=W.isBox3?W.min.z:0;else{let se=Math.pow(2,-z);wt=Math.floor(S.width*se),ft=Math.floor(S.height*se),S.isDataArrayTexture?yt=pe.depth:S.isData3DTexture?yt=Math.floor(pe.depth*se):yt=1,It=0,Ot=0,te=0}B!==null?(At=B.x,Kt=B.y,Ee=B.z):(At=0,Kt=0,Ee=0);let fe=st.convert(N.format),qe=st.convert(N.type),Tt;N.isData3DTexture?(Ht.setTexture3D(N,0),Tt=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ht.setTexture2DArray(N,0),Tt=k.TEXTURE_2D_ARRAY):(Ht.setTexture2D(N,0),Tt=k.TEXTURE_2D),ct.activeTexture(k.TEXTURE0),ct.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),ct.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ct.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);let je=ct.getParameter(k.UNPACK_ROW_LENGTH),re=ct.getParameter(k.UNPACK_IMAGE_HEIGHT),Yi=ct.getParameter(k.UNPACK_SKIP_PIXELS),Ye=ct.getParameter(k.UNPACK_SKIP_ROWS),ka=ct.getParameter(k.UNPACK_SKIP_IMAGES);ct.pixelStorei(k.UNPACK_ROW_LENGTH,pe.width),ct.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pe.height),ct.pixelStorei(k.UNPACK_SKIP_PIXELS,It),ct.pixelStorei(k.UNPACK_SKIP_ROWS,Ot),ct.pixelStorei(k.UNPACK_SKIP_IMAGES,te);let Ei=S.isDataArrayTexture||S.isData3DTexture,$i=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let se=Ft.get(S),ke=Ft.get(N),Nn=Ft.get(se.__renderTarget),ge=Ft.get(ke.__renderTarget);ct.bindFramebuffer(k.READ_FRAMEBUFFER,Nn.__webglFramebuffer),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ne=0;Ne<yt;Ne++)Ei&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(S).__webglTexture,z,te+Ne),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(N).__webglTexture,ut,Ee+Ne)),k.blitFramebuffer(It,Ot,It+wt,Ot+ft,At,Kt,At+wt,Kt+ft,k.DEPTH_BUFFER_BIT,k.NEAREST);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||Ft.has(S)){let se=Ft.get(S),ke=Ft.get(N);ct.bindFramebuffer(k.READ_FRAMEBUFFER,U),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let Nn=0;Nn<yt;Nn++)Ei?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,se.__webglTexture,z,te+Nn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,se.__webglTexture,z),$i?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ke.__webglTexture,ut,Ee+Nn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ke.__webglTexture,ut),z!==0?k.blitFramebuffer(It,Ot,It+wt,Ot+ft,At,Kt,At+wt,Kt+ft,k.COLOR_BUFFER_BIT,k.NEAREST):$i?k.copyTexSubImage3D(Tt,ut,At,Kt,Ee+Nn,It,Ot,wt,ft):k.copyTexSubImage2D(Tt,ut,At,Kt,It,Ot,wt,ft);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else $i?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(Tt,ut,At,Kt,Ee,wt,ft,yt,fe,qe,pe.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(Tt,ut,At,Kt,Ee,pe.width,pe.height,yt,fe,pe.data):k.texSubImage3D(Tt,ut,At,Kt,Ee,wt,ft,yt,fe,qe,pe):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ut,At,Kt,wt,ft,fe,qe,pe.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ut,At,Kt,pe.width,pe.height,fe,pe.data):k.texSubImage2D(k.TEXTURE_2D,ut,At,Kt,wt,ft,fe,qe,pe);ct.pixelStorei(k.UNPACK_ROW_LENGTH,je),ct.pixelStorei(k.UNPACK_IMAGE_HEIGHT,re),ct.pixelStorei(k.UNPACK_SKIP_PIXELS,Yi),ct.pixelStorei(k.UNPACK_SKIP_ROWS,Ye),ct.pixelStorei(k.UNPACK_SKIP_IMAGES,ka),ut===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&k.generateMipmap(Tt),ct.unbindTexture()},this.initRenderTarget=function(S){Ft.get(S).__webglFramebuffer===void 0&&Ht.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ht.setTextureCube(S,0):S.isData3DTexture?Ht.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ht.setTexture2DArray(S,0):Ht.setTexture2D(S,0),ct.unbindTexture()},this.resetState=function(){Y=0,H=0,Q=null,ct.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Kl=class extends yi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ln;t.deleteAttribute("uv");let e=new He({side:We}),n=new He,s=new ha(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ie(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new os(t,n,6),o=new Pe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new ie(t,mr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ie(t,mr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ie(t,mr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ie(t,mr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new ie(t,mr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let g=new ie(t,mr(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function mr(i){return new aa({color:0,emissive:16777215,emissiveIntensity:i})}var lu={};Tp(lu,{C:()=>G,ITEM_H:()=>jh,Kit:()=>$t,LOOKS:()=>Zh,REGLOOK:()=>gr,RIDER:()=>Kh,USTA:()=>Ea,VIP:()=>Jh,car:()=>ou,cat:()=>au,coneGeo:()=>Wd,counter:()=>eu,fridge:()=>tu,fryer:()=>Qh,glow:()=>Vi,itemGeo:()=>Ql,makeChar:()=>xr,mat:()=>Ta,matShiny:()=>Hd,moped:()=>su,paketWin:()=>iu,pot:()=>ru,spit:()=>tc,staffLook:()=>Ra,table:()=>nu,tree:()=>Ti,wrapBench:()=>ec});var Sa=new F;function Cn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Sa.copy(t),Sa[n]=0,Sa.normalize();let l=.5*a/(a+o),h=1-Sa.angleTo(i)/c;return Math.sign(Sa[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Jl=class i extends ln{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new F,l=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,g=this.attributes.uv.array,x=f.length/6,u=new F,p=.5/a;for(let m=0,_=0;m<f.length;m+=3,_+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[m+0]=h.x*Math.sign(c.x)+l.x*r,f[m+1]=h.y*Math.sign(c.y)+l.y*r,f[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/x)){case 0:u.set(1,0,0),g[_+0]=Cn(u,l,"z","y",r,n),g[_+1]=1-Cn(u,l,"y","z",r,e);break;case 1:u.set(-1,0,0),g[_+0]=1-Cn(u,l,"z","y",r,n),g[_+1]=1-Cn(u,l,"y","z",r,e);break;case 2:u.set(0,1,0),g[_+0]=1-Cn(u,l,"x","z",r,t),g[_+1]=Cn(u,l,"z","x",r,n);break;case 3:u.set(0,-1,0),g[_+0]=1-Cn(u,l,"x","z",r,t),g[_+1]=1-Cn(u,l,"z","x",r,n);break;case 4:u.set(0,0,1),g[_+0]=1-Cn(u,l,"x","y",r,t),g[_+1]=1-Cn(u,l,"y","x",r,e);break;case 5:u.set(0,0,-1),g[_+0]=Cn(u,l,"x","y",r,t),g[_+1]=1-Cn(u,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Gd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Le;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,g=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in f.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(f.attributes[x]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in f.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(f.morphAttributes[x]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,h),l+=x}}if(e){let h=0,f=[];for(let d=0;d<i.length;++d){let g=i[d].index;for(let x=0;x<g.count;++x)f.push(g.getX(x)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=zd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let g=[];for(let u=0;u<a[h].length;++u)g.push(a[h][u][d]);let x=zd(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}}return c}function zd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?sn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ve(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,g=h.count;d<g;d++)for(let x=0;x<e;x++){let u=h.getComponent(d,x);o.setComponent(d+f,x,u)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var uy=new Float64Array(1),lb=new Int32Array(uy.buffer);var G={cobalt:"#2742c4",cobaltD:"#1b3296",navy:"#14275a",yellow:"#ffd21f",orange:"#ff6a1a",cream:"#fbf1dd",white:"#ffffff",steel:"#cfd6e0",steelD:"#8f9bb0",wood:"#c98a4b",woodD:"#8e5a2d",green:"#5fb54a",greenD:"#3d8f3e",red:"#e2412e"},Ta=new He({vertexColors:!0,roughness:.62,metalness:0}),Hd=new He({vertexColors:!0,roughness:.28,metalness:.35}),Vi=new nn({vertexColors:!0,toneMapped:!1}),Gi=new Pt,wa=new Pe,$t=class{constructor(){this.l=[]}add(t,e,n=0,s=0,r=0,a={}){t=t.index?t.toNonIndexed():t;for(let h of Object.keys(t.attributes))h!=="position"&&h!=="normal"&&t.deleteAttribute(h);wa.position.set(n,s,r),wa.rotation.set(a.rx||0,a.ry||0,a.rz||0,a.order||"YXZ");let o=a.s||[1,1,1];wa.scale.set(...o),wa.updateMatrix();let c=t.attributes.position.count,l=new Float32Array(c*3);if(typeof e=="function"){let h=t.attributes.position;for(let f=0;f<c;f++)Gi.set(e(h.getX(f),h.getY(f),h.getZ(f),f)),Gi.toArray(l,f*3)}else{Gi.set(e);for(let h=0;h<c;h++)Gi.toArray(l,h*3)}return t.setAttribute("color",new Ve(l,3)),t.applyMatrix4(wa.matrix),this.l.push(t),this}box(t,e,n,s,r,a,o,c={}){let l=Math.min(c.r??.05,t/2.01,e/2.01,n/2.01);return this.add(l>0?new Jl(t,e,n,c.q??(Math.max(t,e,n)>.9&&l>.05?2:1),l):new ln(t,e,n),s,r,a+(c.c?0:e/2),o,c)}cyl(t,e,n,s,r,a,o,c={}){return this.add(new bi(t,e,n,c.n||(Math.max(t,e)>.15?20:Math.max(t,e)>.06?12:8)),s,r,a+(c.c?0:n/2),o,c)}sph(t,e,n,s,r,a={}){return this.add(new hs(t,a.n||(t>.2?18:t>.07?12:8),a.m||(t>.2?12:t>.07?9:6),0,6.2832,0,a.half||Math.PI),e,n,s,r,a)}cap(t,e,n,s,r,a,o={}){return this.add(new sa(t,e,4,o.n||(t>.06?12:8)),n,s,r,a,o)}tor(t,e,n,s,r,a,o={}){return this.add(new ra(t,e,e>.03?7:5,o.n||18,o.arc||6.2832),n,s,r,a,o)}lathe(t,e,n,s,r,a={}){return this.add(new rr(t.map(o=>new Ct(o[0],o[1])),a.n||18),e,n,s,r,a)}ico(t,e,n,s,r,a={}){return this.add(new cs(t,a.d??1),e,n,s,r,a)}geo(t=0){let e=Gd(this.l);if(this.l=[],t){let n=e.attributes.position,s=e.attributes.color;for(let r=0;r<n.count;r++){let a=1-t*Math.max(0,1-Math.max(0,n.getY(r))/.5);s.setXYZ(r,s.getX(r)*a,s.getY(r)*a,s.getZ(r)*(a*.98+.02))}}return e.computeBoundingSphere(),e}mesh(t={}){let e=new ie(this.geo(t.ao??.22),t.mat||Ta);return e.castShadow=t.cast!==!1,e.receiveShadow=!0,e}},Aa=["#f6cfae","#eab88c","#d99a6c","#b87548","#8a5232","#f9d9bf"],jl=["#2b1d18","#4a2c1a","#7a4524","#c98b3c","#1c1a22","#8d8d92","#a63d1e"],$h=new Map;function fy(i,t){if($h.has(i))return $h.get(i);let e=t.skin,n=new $t,s=t.wide||1;if(n.lathe([[0,0],[.17*s,0],[.215*s,.06],[.225*s,.16],[.2*s,.33],[.15*s,.44],[.07,.49],[0,.5]],t.top,0,.3,0,{s:[1,1,.84]}),t.stripe)for(let f of[.42,.52,.62])n.lathe([[.2*s,0],[(.232-(f-.42)*.16)*s,.012],[(.228-(f-.42)*.17)*s,.045],[.18*s,.05]],t.stripe,0,f-.02,0,{s:[1.012,1,.86]});n.lathe([[0,0],[.16*s,-.02],[.217*s,.05],[.226*s,.12],[.2,.13]],t.bottom,0,.27,0,{s:[1.01,1,.87]}),t.apron&&(n.box(.3*s,.36,.05,t.apron,0,.3,.185*s,{r:.03,rx:-.06}),n.box(.36*s,.035,.3,t.apron,0,.5,.03,{r:.015}),n.box(.12,.08,.02,t.apron2||G.yellow,0,.38,.215*s,{r:.01,rx:-.06})),t.scarf&&(n.tor(.115,.035,t.scarf,0,.775,0,{rx:Math.PI/2}),n.cap(.026,.05,t.scarf,.02,.72,.165,{rz:.4})),t.vest&&(n.box(.1,.34,.05,t.vest,.1,.38,.16,{r:.02}),n.box(.1,.34,.05,t.vest,-.1,.38,.16,{r:.02})),t.tie&&n.box(.055,.22,.03,t.tie,0,.5,.185,{r:.012,rx:-.12}),t.pack&&(n.box(.3,.34,.16,t.pack,0,.4,-.24,{r:.06}),n.box(.2,.12,.06,t.pack,0,.42,-.33,{r:.03}));let r=1;n.sph(.262,e,0,r,0,{s:[1,.98,.95],n:22,m:15});for(let f of[-1,1])n.sph(.05,e,f*.255,r-.01,0,{s:[.6,1,.8]}),n.sph(.034,"#1d1a26",f*.092,r+.01,.236,{s:[.8,1.25,.5]}),n.sph(.011,"#fff",f*.092+.012,r+.03,.254),n.box(.075,.02,.02,t.hair,f*.094,r+.078,.236,{r:.009,rz:f*-.1}),n.sph(.04,"#f08f7c",f*.158,r-.062,.195,{s:[1,.6,.3],ry:f*.6});if(n.sph(.03,e,0,r-.03,.255),t.mus)for(let f of[-1,1])n.cap(.036,.075,t.hair,f*.062,r-.088,.246,{rz:f*1.15,ry:f*.22}),n.sph(.022,t.hair,f*.126,r-.078,.222);else n.tor(.045,.0095,"#8c2f2a",0,r-.078,.238,{rz:Math.PI,arc:Math.PI,rx:0});if(t.beard&&n.sph(.225,t.hair,0,r-.075,.035,{s:[1.02,.82,.98],half:Math.PI}).l.push(...new $t().sph(.18,e,0,r-.012,.1,{s:[1,.62,.9]}).l),t.glasses){for(let f of[-1,1])n.tor(.056,.009,"#222",f*.092,r+.01,.25);n.box(.05,.012,.012,"#222",0,r+.012,.262,{r:0})}let a=t.hair;switch(t.hs){case"crop":n.sph(.274,a,0,r+0,-.035,{half:1.75,rx:-.42});break;case"short":n.sph(.28,a,0,r+.025,-.03,{half:1.62,rx:-.32}),n.cap(.05,.16,a,.02,r+.2,.15,{rz:1.4});break;case"side":n.sph(.282,a,0,r+.02,-.035,{half:1.6,rx:-.36,rz:.1}),n.sph(.13,a,.08,r+.2,.12,{s:[1.25,.6,.8]});break;case"curly":for(let f=0;f<26;f++){let d=f*2.4,g=1-f/25*1.05,x=Math.sqrt(Math.max(0,1-g*g)),u=Math.sin(d)*x;u>.45&&g<.55||n.ico(.088,a,Math.cos(d)*x*.25,r+.05+g*.225,u*.24-.02,{d:1})}break;case"long":n.sph(.285,a,0,r+.02,-.03,{half:1.6,rx:-.34}),n.cap(.2,.2,a,0,r-.16,-.12,{s:[1.18,1,.62]});for(let f of[-1,1])n.cap(.055,.22,a,f*.235,r-.11,.02);break;case"bun":n.sph(.282,a,0,r+.022,-.032,{half:1.6,rx:-.34}),n.sph(.115,a,0,r+.3,-.1);break;case"pony":n.sph(.282,a,0,r+.022,-.032,{half:1.6,rx:-.34}),n.tor(.05,.02,t.top,0,r+.13,-.27,{rx:.5}),n.cap(.075,.22,a,0,r-.03,-.34,{rx:.25});break;case"scarf":n.sph(.295,t.hij,0,r+.005,-.045,{s:[1,1.04,1],half:2.6,rx:-.62}),n.lathe([[.2,0],[.25,.02],[.2,.15],[.12,.2]],t.hij,0,r-.33,-.01,{});break;case"bald":n.tor(.2,.055,a,0,r-.03,-.07,{rx:Math.PI/2,s:[1.14,1,1]});break}if(t.hat==="chef"){n.cyl(.215,.205,.12,"#fff",0,r+.17,-.02,{n:24});for(let f=0;f<7;f++){let d=f/7*6.283;n.sph(.125,"#fff",Math.cos(d)*.13,r+.36,Math.sin(d)*.13-.02)}n.sph(.17,"#fff",0,r+.42,-.02),n.cyl(.219,.212,.035,t.band||G.cobalt,0,r+.175,-.02,{n:24})}if(t.hat==="cap"&&(n.sph(.287,t.cap,0,r+.05,-.015,{half:1.42,rx:-.12}),n.cyl(.17,.19,.028,t.cap,0,r+.085,.22,{s:[1,1,.95],rx:.12}),n.sph(.028,"#fff",0,r+.335,-.04)),t.hat==="visor"&&(n.tor(.262,.036,t.cap,0,r+.12,-.01,{rx:Math.PI/2+.08}),n.cyl(.17,.19,.025,t.cap,0,r+.1,.22,{rx:.12})),t.hat==="beanie"&&(n.sph(.29,t.cap,0,r+.05,-.015,{half:1.45,rx:-.15}),n.tor(.272,.042,t.cap2||"#fff",0,r+.085,-.01,{rx:Math.PI/2-.15}),n.sph(.07,t.cap2||"#fff",0,r+.36,-.06)),t.hat==="kasket"&&(n.sph(.29,t.cap,0,r+.09,-.02,{s:[1.05,.62,1.05]}),n.cyl(.17,.2,.03,t.cap,0,r+.09,.2,{rx:.2})),t.hat==="helmet"&&(n.sph(.305,t.cap,0,r+.035,-.02,{half:1.75,rx:-.22}),n.box(.36,.07,.05,"#2b3350",0,r+.06,.245,{r:.025,rx:-.1}),n.box(.06,.02,.5,"#fff",0,r+.315,-.03,{r:.01,rx:.02})),t.hat==="crown"){n.cyl(.17,.15,.07,G.yellow,0,r+.24,0,{n:20});for(let f=0;f<6;f++){let d=f/6*6.283;n.add(new ri(.045,.12,6),G.yellow,Math.cos(d)*.145,r+.35,Math.sin(d)*.145)}}if(t.hp){n.tor(.285,.02,t.hp,0,r+.02,0,{arc:Math.PI});for(let f of[-1,1])n.cyl(.075,.075,.06,t.hp,f*.285,r,0,{c:1,rz:Math.PI/2})}let o=n.geo(),c=new $t().cap(.062,.15,t.sleeve||t.top,0,-.1,0).cap(.054,.06,t.short?e:t.sleeve||t.top,0,-.19,0).sph(.068,e,0,-.275,0).geo(),l=new $t().cap(.082,.13,t.bottom,0,-.1,0).box(.145,.095,.24,t.shoe||"#2a2d3d",0,-.31,.035,{r:.045}).geo(),h={body:o,arm:c,leg:l};return $h.set(i,h),h}function xr(i,t){t.hat&&t.hat!=="chef"&&t.hat!=="crown"&&t.hat!=="visor"&&["short","side","curly"].includes(t.hs)&&(t={...t,hs:"crop"});let e=fy(i,t),n=new we,s=new we;n.add(s);let r=(d,g,x,u)=>{let p=new ie(d,Ta);return p.position.set(g,x,u),p.castShadow=!0,p},a=t.wide||1,o=r(e.body,0,0,0),c=r(e.arm,-.225*a,.7,0),l=r(e.arm,.225*a,.7,0),h=r(e.leg,-.1,.34,0),f=r(e.leg,.1,.34,0);return s.add(o,c,l),n.add(h,f),n.userData={b:s,body:o,aL:c,aR:l,lL:h,lR:f,ph:Math.random()*6,carry:0,sit:0},n}var Vd=["#ff7a45","#3fb6a8","#f2c230","#e85a71","#6a7be8","#8ccf5a","#f4f0e6","#c06ad8","#2f8fd6","#f59ab5"],dy=["#33416e","#5b6477","#2a2f45","#8a6a4a","#4d7fb8","#d8cdb5"],Zh=Array.from({length:24},(i,t)=>{let e=t%2,n=e?["long","bun","pony","scarf","curly","long"][(t>>1)%6]:["short","side","curly","bald","short","side"][(t>>1)%6],s={skin:Aa[(t*5+(t>>2))%6],hair:jl[(t*3+1)%7],hs:n,top:Vd[(t*7+3)%10],bottom:dy[t*5%6],short:t%3===0,hij:["#7f6bd1","#e58f7a","#3f9c93","#d9b98a"][(t>>2)%4]};return n==="scarf"&&(s.short=!1),t%8===2&&(s.stripe="#fff"),t%5===4&&(s.pack=Vd[(t+2)%10]),t%7===3&&(s.glasses=1),!e&&t%6===4&&(s.beard=1),n==="bald"&&(s.mus=1,s.hair="#8d8d92",s.wide=1.15),t%12===4&&(s.hat="cap",s.cap=G.red,s.hs=""),t%12===10&&(s.hat="beanie",s.cap="#2f8fd6",s.hs=""),t===12&&(s.hat="kasket",s.cap="#6d6250",s.hs="bald",s.mus=1),t%12===9&&(s.hp="#fff"),t%9===8&&(s.tie=G.red),s}),Ea={skin:"#f2c096",hair:"#2b1d18",hs:"bald",mus:1,hat:"chef",top:"#ffffff",bottom:G.navy,apron:G.cobalt,apron2:G.yellow,scarf:G.orange,wide:1.12,shoe:"#1d2233"};function Ra(i,t){let e=t?.g==="k",n=t?.l??1,s={skin:Aa[n%6],hair:jl[(n*2+1)%5],hs:e?["bun","pony","long","scarf","pony","bun"][n%6]:["short","side","curly","short","side","short"][n%6],bottom:G.navy,short:1,hij:"#3f9c93"};return i==="carver"?{...s,hs:s.hs==="scarf"?"scarf":e?"bun":"bald",mus:!e,hat:s.hs==="scarf"?"":"chef",top:"#fff",apron:G.orange,scarf:G.cobalt,short:0}:i==="wrapper"?{...s,hat:s.hs==="scarf"?"":"visor",cap:G.orange,top:"#fff",apron:G.cobalt}:i==="cashier"?{...s,hat:s.hs==="scarf"?"":"visor",cap:G.cobalt,top:G.yellow,apron:G.cobalt}:i==="runner"?{...s,hat:s.hs==="scarf"?"":"cap",cap:G.cobalt,top:G.cobalt,apron:G.yellow,apron2:G.cobalt}:i==="komi"?{...s,top:"#3fb6a8",apron:"#fff",apron2:"#3fb6a8"}:i==="manager"?{...s,top:G.navy,bottom:G.navy,tie:G.yellow,glasses:1,short:0,hs:e?"long":"side"}:s}var Kh={skin:Aa[1],hair:jl[0],hs:"",hat:"helmet",cap:G.orange,top:G.orange,bottom:"#2a2f45",pack:null},gr={klasik:{hair:"#8d8d92",hs:"bald",mus:1,hat:"kasket",cap:"#6d4a30",top:"#F0B56D",vest:"#6d4a30",wide:1.12},minimalist:{hair:"#1c1a22",hs:"side",top:"#FFF5DF",bottom:"#1c1a22",glasses:1},sossuz:{hair:"#4a2c1a",hs:"pony",top:"#8AE885",bottom:"#33416e"},"aci-sever":{hair:"#a63d1e",hs:"curly",top:"#e2412e",scarf:"#FF9C9C",bottom:"#2a2f45"},kitir:{hair:"#c98b3c",hs:"bun",top:"#F8DE22",bottom:"#5b6477",stripe:"#fff"},"sos-canavari":{hair:"#2b1d18",hs:"curly",top:"#CE72C0",beard:1,wide:1.15,bottom:"#33416e"},"bol-malzemeli":{hair:"#4a2c1a",hs:"short",beard:1,top:"#BBD65D",wide:1.25,pack:"#7a4524",bottom:"#8a6a4a"},almanci:{hair:"#8d8d92",hs:"bald",mus:1,hat:"cap",cap:"#e2412e",top:"#F4BD4F",bottom:"#2a2f45",tie:"#1c1a22"},ates:{hair:"#1c1a22",hs:"side",top:"#FF7628",bottom:"#23263a",glasses:1,scarf:"#ffd21f"},"yeni-nesil":{hair:"#7d3fd1",hs:"long",top:"#91DDCF",hp:"#fff",bottom:"#4d7fb8",pack:"#7d3fd1"}},py=0;for(let i in gr)gr[i]={skin:Aa[(py++*2+1)%6],...gr[i]};var Jh={skin:Aa[1],hair:jl[1],hs:"side",hat:"crown",top:"#7d3fd1",bottom:"#2a2f45",glasses:1,scarf:G.yellow,wide:1.05},my=(i,t,e,n)=>["#c9782f","#a8571f","#dd9a4c","#8b4419","#e8b06a"][Math.abs(Math.sin(i*91+t*37+e*53))*5|0],Ql={et(){let i=new $t().box(.36,.035,.26,G.steel,0,0,0,{r:.016});for(let t=0;t<15;t++){let e=t*2.4,n=Math.sqrt(t/15)*.12;i.box(.11,.026,.042,my(t,1,2),Math.cos(e)*n*1.15,.04+(1-n/.12)*.06,Math.sin(e)*n*.75,{r:0,ry:e*1.7,rz:Math.sin(t)*.5})}return i.geo()},durum(){let i=new $t().cyl(.08,.078,.22,"#f3d59b",.1,.085,0,{c:1,rz:Math.PI/2,n:14});i.cyl(.08,.084,.2,G.cobalt,-.115,.085,0,{c:1,rz:-Math.PI/2,n:14}),i.cyl(.087,.087,.045,G.yellow,.005,.085,0,{c:1,rz:Math.PI/2,n:14});for(let t=0;t<6;t++)i.sph(.022,"#cf9450",.06+t%3*.055,.085+Math.cos(t*1.3-.8)*.073,Math.sin(t*1.3-.8)*.073,{n:5,m:3,s:[1,.5,1],rx:t*1.3-.8});i.sph(.03,G.cobalt,-.215,.085,0,{s:[1,.9,.9]});for(let t=0;t<7;t++){let e=t/7*6.28;i.ico(.03,["#a8571f","#c9782f","#79b84a","#e2412e"][t%4],.212,.085+Math.cos(e)*.036,Math.sin(e)*.036,{d:0})}return i.geo()},patates(){let i=new $t().add(new bi(.115,.085,.15,4,1),G.orange,0,.078,0,{ry:Math.PI/4,s:[1.15,1,.8]});i.box(.1,.06,.01,G.white,0,.05,.078,{r:.004,rx:.17});for(let t=0;t<13;t++)i.box(.026,.13+t*7%5*.016,.026,t%3?"#ffd24a":"#f3b52e",(t%5-2)*.036,.1,((t/5|0)-1)*.036,{r:0,rz:(t%5-2)*-.09,rx:((t/5|0)-1)*.1});return i.geo()},ayran(){return new $t().cyl(.078,.06,.19,"#ffffff",0,0,0,{n:18}).cyl(.0765,.0675,.085,G.cobalt,0,.055,0,{n:18}).cyl(.083,.083,.014,G.steel,0,.19,0).cyl(.05,.065,.02,"#fff",0,.2,0).geo()},cash(){return new $t().box(.3,.05,.16,"#7fce8f",0,0,0,{r:.012}).box(.07,.054,.164,"#fff8e0",0,-.002,0,{r:.01}).cyl(.035,.035,.004,"#d9f3dd",.1,.05,0).cyl(.035,.035,.004,"#d9f3dd",-.1,.05,0).geo()},cop(){return new $t().cyl(.16,.13,.02,"#fff",0,0,0,{n:20}).ico(.055,"#f4e2bb",.05,.05,.02,{d:1}).ico(.045,G.cobalt,-.05,.045,-.02,{d:0}).box(.05,.02,.02,"#a8571f",0,.03,.07,{r:.008}).cyl(.045,.04,.11,"#fff",-.02,.055,.11,{c:1,rz:1.45,ry:.5}).geo()}},jh={et:.1,durum:.15,patates:.2,ayran:.215,cash:.056};function Wd(){let i=new rr(Array.from({length:27},(a,o)=>{let c=o/26,l=c*13%1,h=c===0||c===1?0:.235+.175*Math.pow(c,.8)-(c>.9?(c-.9)*1.3:0)+(l<.5?.018:-.008);return new Ct(h,c*1.12)}),34).toNonIndexed(),t=i.attributes.position,e=t.count,n=new Float32Array(e*3),s=new F,r=(a,o,c)=>Math.sin(a*19+o*7)*Math.sin(o*31+c*5)*Math.sin(c*23-a*9);for(let a=0;a<e;a++){s.fromBufferAttribute(t,a);let o=1+.07*r(s.x,s.y,s.z)+.025*Math.sin(s.x*50)*Math.sin(s.z*47);t.setXYZ(a,s.x*o,s.y,s.z*o);let c=r(s.x*1.7,s.y*1.3,s.z*1.7)*.5+.5;Gi.set("#9a4a17").lerp(new Pt("#e39a45"),Math.min(1,c*1.25)),c>.72&&Gi.lerp(new Pt("#f6cf8c"),.5),c<.25&&Gi.lerp(new Pt("#5e2a0c"),.55),Gi.toArray(n,a*3)}return i.setAttribute("color",new Ve(n,3)),i.deleteAttribute("uv"),i.computeVertexNormals(),i}function tc(){let i=new we,t=new $t;t.box(1.9,.82,1.15,G.cobalt,0,0,0,{r:.07}),t.box(1.98,.08,1.24,G.steel,0,.82,0,{r:.03}),t.box(1.9,.1,1.1,G.navy,0,0,.03,{r:.03});for(let o of[-.48,.48])t.box(.82,.5,.04,"#3452dd",o,.2,.57,{r:.03}),t.box(.34,.04,.05,G.yellow,o,.58,.6,{r:.018});t.box(.98,1.5,.16,G.steel,-.36,.88,-.42,{r:.04}),t.box(1.08,.1,.66,G.steel,-.36,2.34,-.2,{r:.04}),t.box(1.02,.06,.5,G.yellow,-.36,2.43,-.22,{r:.025}),t.cyl(.36,.4,.07,G.steelD,-.36,.89,.08,{n:28}),t.cyl(.018,.018,1.5,G.steel,-.36,.9,.08),t.box(.72,.05,.8,G.steelD,.56,.89,.02,{r:.02}),t.box(.64,.02,.72,"#eef1f6",.56,.93,.02,{r:.01}),i.add(t.mesh({mat:Hd}));let e=new $t;for(let o=0;o<4;o++)e.box(.72,.13,.03,o%2?"#ff7b2a":"#ff5a1a",-.36,1.08+o*.29,-.325,{r:.015});let n=e.mesh({mat:Vi,cast:!1,ao:0});i.add(n);let s=new we,r=new ie(Wd(),Ta);r.castShadow=!0,s.add(r),s.position.set(-.36,.97,.08),i.add(s);let a=new $t().sph(.13,G.red,0,0,0,{s:[1,.75,1]}).cap(.028,.1,G.green,.05,.11,0,{rz:-.5}).cap(.028,.1,G.green,-.05,.11,.02,{rz:.5}).mesh({ao:0});return a.position.set(-.36,2.13,.08),i.add(a),{g:i,cone:s,heat:n,top:a}}function ec(){let i=new we,t=new $t;t.box(2.3,.82,1.1,G.cream,0,0,0,{r:.06});for(let a=0;a<7;a++)t.box(.03,.6,.03,"#e5d5b5",-.96+a*.32,.14,.55,{r:.01});t.box(2.38,.09,1.2,"#d8a05f",0,.82,0,{r:.035}),t.box(2.3,.1,1.06,G.navy,0,0,.03,{r:.03}),t.box(.74,.035,.66,"#f1d9ad",-0,.91,.14,{r:.015}),[["#e2412e","#f0644c"],["#7cc24e","#a5dd70"],["#fff3dc","#e9c9de"],["#f2c230","#ffd968"]].forEach((a,o)=>{let c=-.84+o*.4;t.box(.36,.1,.28,G.steel,c,.91,-.38,{r:.03});for(let l=0;l<9;l++)t.ico(.055,a[l%2],c+(l%3-1)*.09,1.01+l%2*.02,-.38+((l/3|0)-1)*.07,{d:0,ry:l})}),t.cyl(.055,.06,.2,G.red,.82,.91,-.36).add(new ri(.03,.09,10),"#fff",.82,1.15,-.36),t.cyl(.055,.06,.2,"#fff",.97,.91,-.3).add(new ri(.03,.09,10),G.cobalt,.97,1.15,-.3),i.add(t.mesh());let n=new $t().cyl(.29,.29,.014,"#f6dfb0",0,0,0,{n:26});for(let a=0;a<13;a++){let o=a*2.4,c=.25*Math.sqrt(a/13);n.cyl(.022+a%3*.007,.02,.004,"#d6a05c",Math.cos(o)*c,.013,Math.sin(o)*c,{n:8})}for(let a=0;a<9;a++)n.box(.1,.02,.035,["#a8571f","#dd9a4c","#7cc24e","#e2412e"][a%4],-.12+a%5*.06,.014,(a/5|0)*.06-.03,{r:.008,q:1,ry:a});let s=n.mesh({ao:0});s.position.set(0,.95,.15),i.add(s);let r=new ie(Ql.durum(),Ta);return r.position.set(0,.95,.15),r.castShadow=!0,i.add(r),{g:i,lav:s,roll:r}}function Qh(){let i=new we,t=new $t;t.box(1.05,.8,1.55,G.orange,0,0,0,{r:.06}),t.box(1.12,.08,1.62,G.steel,0,.8,0,{r:.03}),t.box(1,.1,1.5,G.navy,.03,0,0,{r:.03});for(let e of[-.42,.1]){t.box(.74,.02,.42,"#e9a21f",-.08,.885,e,{r:.01}),t.box(.8,.03,.48,G.steelD,-.08,.875,e,{r:.01}),t.box(.6,.12,.32,"#59637a",-.08,.87,e,{r:.02}),t.box(.36,.03,.04,G.navy,.46,.98,e,{r:.015});for(let n=0;n<12;n++)t.box(.2,.03,.03,n%2?"#ffd24a":"#f3b52e",-.08+(n%4-1.5)*.13,.98,e+((n/4|0)-1)*.09,{r:.008,q:1,ry:n})}return t.box(.12,.7,1.55,G.steel,-.48,.86,0,{r:.04}),t.box(.02,.24,.5,"#fff",-.41,1.18,0,{r:.01}),t.box(.6,.02,.4,"#eef1f6",0,.885,.56,{r:.01}),i.add(t.mesh()),{g:i}}function tu(){let i=new we,t=new $t;t.box(.95,2.15,1.35,G.cobalt,.05,0,0,{r:.07}),t.box(.06,1.55,1.1,"#dff1fb",-.42,.42,0,{r:.03}),t.box(.1,.3,1.3,"#fff",-.4,1.88,0,{r:.04}),t.box(.05,.5,.05,G.yellow,-.475,.95,.46,{r:.02});for(let e=0;e<4;e++){t.box(.05,.02,1.02,"#a9c6d8",-.45,.52+e*.35,0,{r:.005});for(let n=0;n<6;n++)t.cyl(.055,.045,.17,n%2?"#fff":"#eaf0ff",-.45,.54+e*.35,-.38+n*.15,{n:10}).cyl(.056,.05,.06,G.cobalt,-.45,.58+e*.35,-.38+n*.15,{n:10})}return t.box(.5,.8,.5,"#fff",-.35,0,1.02,{r:.05}),t.box(.56,.06,.56,G.steel,-.35,.8,1.02,{r:.025}),i.add(t.mesh()),{g:i}}function eu(){let i=new we,t=new $t;t.box(4.6,.9,.72,G.cobalt,0,0,0,{r:.07}),t.box(4.72,.09,.86,"#fff6e2",0,.88,0,{r:.04}),t.box(4.62,.12,.74,G.navy,0,0,0,{r:.03});for(let e=0;e<23;e++)t.box(.1,.5,.03,e%2?G.yellow:"#fff",-2.09+e*.19,.24,.36,{r:.012});return t.box(.5,.06,.4,G.navy,.75,.97,0,{r:.02}),t.box(.46,.3,.05,G.navy,.75,1.04,.08,{r:.025,rx:.35}),t.box(.4,.24,.02,"#9fe3ff",.75,1.075,.035,{r:.01,rx:.35}),t.cyl(.09,.1,.02,G.steel,1.35,.97,.1).sph(.085,G.yellow,1.35,.99,.1,{half:1.57}).sph(.018,G.orange,1.35,1.085,.1),t.box(1.9,.02,.5,"#efe0be",-1.2,.965,0,{r:.01}),i.add(t.mesh()),{g:i}}function nu(i){let t=new we,e=new $t,n=i?"#fff":"#ffe9bd",s=i?G.cobalt:G.navy,r=i?G.yellow:G.orange;e.cyl(.3,.34,.05,s,0,0,0,{n:24}).cyl(.05,.06,.62,s,0,.04,0),e.box(1,.07,.82,n,0,.64,0,{r:.034}),e.box(1.03,.035,.85,r,0,.635,0,{r:.016}),e.box(.1,.1,.07,G.steel,0,.71,-.26,{r:.02}).box(.07,.06,.04,"#fff",0,.8,-.26,{r:.01}).cyl(.025,.03,.1,G.red,.14,.71,-.27);for(let a of[-1,1]){let o=a*.86;e.box(.42,.06,.44,r,o,.36,0,{r:.03}),e.box(.06,.42,.42,r,o+a*.2,.42,0,{r:.03,rz:-a*.1});for(let c of[-1,1])for(let l of[-1,1])e.cyl(.022,.018,.37,s,o+c*.16,0,l*.16,{n:8})}return t.add(e.mesh()),{g:t}}function iu(){let i=new we,t=new $t;t.box(.5,.9,1.7,G.orange,0,0,0,{r:.06}),t.box(.66,.08,1.84,"#fff6e2",0,.88,0,{r:.035});for(let e of[-.86,.86])t.box(.14,2.1,.14,G.navy,0,0,e,{r:.04});for(let e=0;e<6;e++)t.box(.7,.06,.3,e%2?"#fff":G.orange,-.22,2.02,-.75+e*.3,{r:.02,rz:.35});return i.add(t.mesh()),{g:i}}function su(){let i=new $t,t=G.orange;for(let e of[-.52,.52])i.tor(.2,.07,"#23263a",0,.24,e,{ry:Math.PI/2}),i.cyl(.1,.1,.08,G.steel,0,.24,e,{c:1,rz:Math.PI/2});return i.box(.3,.08,.56,t,0,.26,.08,{r:.035}),i.box(.34,.3,.5,t,0,.32,-.38,{r:.12}),i.box(.3,.1,.56,"#23263a",0,.62,-.34,{r:.05}),i.box(.34,.52,.1,t,0,.3,.4,{r:.05,rx:-.2}),i.cyl(.03,.03,.42,G.steel,0,.62,.42,{rx:-.2}),i.cap(.026,.5,"#23263a",0,1.02,.34,{rz:Math.PI/2}),i.sph(.085,"#fff6c9",0,.82,.52),i.box(.3,.2,.16,t,0,.74,.46,{r:.07}),i.box(.46,.42,.42,G.cobalt,0,.74,-.62,{r:.06}),i.box(.48,.05,.44,G.yellow,0,1.1,-.62,{r:.02}),i.mesh()}function Ti(i,t,e,n=1,s=["#6cc24f","#55ad45","#86d463"]){i.cyl(.1*n,.15*n,1.1*n,G.woodD,t,0,e,{n:10}),[[0,1.6,0,.72],[.42,1.35,.15,.5],[-.42,1.42,-.1,.52],[.05,2.1,-.05,.5],[0,1.35,.45,.42]].forEach((r,a)=>i.ico(r[3]*n,s[a%s.length],t+r[0]*n,r[1]*n,e+r[2]*n,{d:n>.9?1:2}))}function ru(i,t,e,n=G.orange,s=1){i.cyl(.24*s,.17*s,.34*s,n,t,0,e).cyl(.26*s,.26*s,.06*s,n,t,.3*s,e);for(let r=0;r<7;r++){let a=r*.9;i.sph(.15*s,r%2?"#55ad45":"#7acb58",t+Math.cos(a)*.12*s,(.48+r%3*.1)*s,e+Math.sin(a)*.12*s,{n:8,m:6})}i.sph(.05*s,"#fff",t+.1,.7*s,e+.1,{n:8,m:6})}function au(){let i=new we,t=new $t,e="#f0913c";t.sph(.15,e,0,.16,-.02,{s:[.85,1.05,1.15]}).sph(.12,e,0,.36,.1).sph(.07,"#fff",0,.16,.11,{s:[.9,1.3,.7]});for(let s of[-1,1])t.add(new ri(.045,.08,6),e,s*.065,.475,.09).sph(.016,"#1d1a26",s*.045,.375,.208).cap(.03,.08,"#fff",s*.055,.06,.12);t.sph(.012,"#e88",0,.345,.222),i.add(t.mesh({ao:0}));let n=new $t().cap(.026,.26,e,0,.13,0).mesh({ao:0});return n.position.set(0,.08,-.17),i.add(n),i.userData.tail=n,i}function ou(i){let t=new $t;t.box(2.3,.5,1.1,i,0,.22,0,{r:.16}),t.box(1.3,.46,.96,"#bfe6f7",-.1,.62,0,{r:.16}),t.box(1.2,.08,.98,i,-.1,1.02,0,{r:.04});for(let e of[-.7,.7])for(let n of[-.5,.5])t.cyl(.23,.23,.16,"#23263a",e,.23,n,{c:1,rx:Math.PI/2}).cyl(.11,.11,.18,G.steel,e,.23,n,{c:1,rx:Math.PI/2});for(let e of[-.35,.35])t.sph(.09,"#fff6c9",1.13,.5,e).sph(.07,G.red,-1.13,.5,e);return t.mesh()}var Xd=[{sky:"#bfe6fb",ground:"#f0dcb4",walk:"#f8ebcd",walk2:"#eed9b0",road:"#59617c",hemi:["#f3f7ff","#f0c88e",1],sun:["#fff0d2",2.1],wall:"#3a57dd",wall2:"#ffffff",floor:["#fff3dc","#b9c8f7"],blds:["#ffb38a","#ffd98a","#a7d9c9","#f7a8a0","#bcd0ff","#fff0cf"],roof:"#d9693f",leaf:["#6cc24f","#55ad45","#86d463"],grass:"#9bd668"},{sky:"#a9e4f7",ground:"#f8e6bd",walk:"#fff4da",walk2:"#f6dfb2",road:"#6a7391",hemi:["#f4fbff","#ffd49a",1],sun:["#ffe3b4",2.2],wall:"#ff7a3d",wall2:"#fff8e8",floor:["#fff6e4","#ffc79b"],blds:["#ffffff","#eaf6ff","#ffffff","#dff1ff","#fff6e6","#ffffff"],roof:"#3f7fe0",leaf:["#4fbf7a","#3aa868","#7ad694"],grass:"#b5e08a",sea:1},{sky:"#6f78c9",ground:"#a9a5cf",walk:"#c4bfe3",walk2:"#aca7d2",road:"#3a3f63",hemi:["#cfd4ff","#8b7fc0",1.15],sun:["#ffd2b0",1.75],wall:"#e23f5b",wall2:"#fff3ea",floor:["#f6ecff","#c0b4ec"],blds:["#8a5a6e","#6f6aa8","#a3706a","#5f6fae","#9a6a92","#75608f"],roof:"#4a4676",leaf:["#5a9c78","#488a6a","#6fb08c"],grass:"#7fa89a",night:1},{sky:"#ffd3b8",ground:"#e9c08f",walk:"#f9e2bf",walk2:"#ecca9c",road:"#8a7468",hemi:["#fff1e6","#eebc8a",1],sun:["#ffdcb0",2.15],wall:"#c2553a",wall2:"#fff4e0",floor:["#fff3dc","#efc9a0"],blds:["#e8c394","#f0d3a8","#dcb283","#eccb9d","#e3bb8b","#f3dab4"],roof:"#c98a5a",leaf:["#a9b35a","#8f9c48","#c2c878"],grass:"#cfc27a",kind:"kapadokya"},{sky:"#c9ecf7",ground:"#8ccb62",walk:"#e6e3d2",walk2:"#cfcab4",road:"#6e7568",hemi:["#f2fbff","#b9d68c",1.05],sun:["#fff3d8",2.05],wall:"#2f9c6a",wall2:"#fff8ea",floor:["#fff8e6","#c4e8cf"],blds:["#a8683c","#b97a48","#96592f","#c08850","#a8683c","#b3713f"],roof:"#5a3a28",leaf:["#3f9a55","#2f8548","#57b069"],grass:"#7cc455",kind:"yayla"},{sky:"#5d86e8",ground:"#c9c4bd",walk:"#e4e2ea",walk2:"#cbc8d6",road:"#454c6b",hemi:["#e6edff","#a9a4d0",1.1],sun:["#fff0dc",1.95],wall:"#14275a",wall2:"#ffd21f",floor:["#fffbe8","#ffe48a"],blds:["#e2412e","#2742c4","#f2c230","#2f9c86","#e2412e","#2742c4"],roof:"#14275a",leaf:["#55ad45","#3d8f3e","#74c25c"],grass:"#7cc455",kind:"stadyum"}];function hi(i,t,e,n={}){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new ls(s);return r.colorSpace=ze,r.anisotropy=8,n.rep&&(r.wrapS=r.wrapT=Ys,r.repeat.set(...n.rep)),r}var ys=(i,t,e,n,s,r,a=-Math.PI/2)=>{let o=new ie(new mn(i,t),e);return o.position.set(n,s,r),o.rotation.x=a,o.receiveShadow=!0,o},_r=(i,t)=>"#"+new Pt(i).multiplyScalar(t).getHexString(),yr="Poppins, system-ui, sans-serif";function qd(i,t){return hi(1536,256,(e,n,s)=>{e.fillStyle=G.navy,e.fillRect(0,0,n,s),e.strokeStyle=G.yellow,e.lineWidth=9,e.beginPath(),e.roundRect(20,20,n-40,s-40,50),e.stroke(),e.textAlign="center",e.textBaseline="middle";let r=(i||"D\xF6nerci Tela\u015F\u0131").toLocaleUpperCase("tr"),a=158;do e.font=`900 ${a}px ${yr}`,a-=4;while(e.measureText(r).width>n-170&&a>40);e.fillStyle=G.orange,e.fillText(r,n/2+6,s/2+18),e.fillStyle=G.yellow,e.fillText(r,n/2,s/2+10)})}function Ca(i,t,e,n,s,r,a,o,c,l=1){let h=p=>{let m=Math.sin(c*12.9+p*78.2)*43758.5;return m-Math.floor(m)};i.box(n,s,r,a,t,0,e,{r:.05,q:1}),i.box(n+.16,.2,r+.16,_r(a,.84),t,s-.05,e,{r:.05,q:1}),!o.sea&&!o.night?i.add(new bi(.01,n*.74,1.1,4,1),o.roof,t,s+.68,e,{ry:Math.PI/4,s:[1,1,r/n]}):i.box(n*.5,.5,r*.4,_r(a,.9),t-n*.1,s,e,{r:.04,q:1});let f=e+r/2,d=Math.max(2,Math.round(n/1.25)),g=Math.floor((s-2.3)/1.45);for(let p=0;p<d;p++)for(let m=0;m<g;m++){let _=t+(p-(d-1)/2)*(n/d),E=2.45+m*1.45,M=o.night&&h(p*7+m)>.4;if(i.box(.7,.95,.08,"#fff",_,E,f+.01,{r:0}),i.box(.56,.81,.08,M?"#ffe08a":o.night?"#39406e":"#8fc9ea",_,E+.07,f+.035,{r:0}),i.box(.035,.81,.1,"#fff",_,E+.07,f+.04,{r:0}),h(p+m*3)>.55){i.box(.8,.16,.24,[G.orange,G.yellow,G.cobalt][(p+m)%3],_,E-.1,f+.12,{r:.03,q:1});for(let R=0;R<4;R++)i.ico(.1,R%2?"#5fb54a":"#ff8aa0",_-.27+R*.18,E+.1,f+.13,{d:0})}else h(p*2+m)>.6&&i.box(.09,.95,.06,_r(a,.7),_-.42,E,f+.03,{r:0}).box(.09,.95,.06,_r(a,.7),_+.42,E,f+.03,{r:0})}i.box(n*.86,1.35,.1,o.night?"#ffd98a":"#bfe6f7",t,.22,f,{r:.03,q:1});let x=[G.red,G.cobalt,"#2f9c86",G.orange,"#9a5bd0"][c%5],u=Math.round(n/.42);for(let p=0;p<u;p++)i.box(n*.92/u+.005,.07,.85,p%2?"#fff":x,t+(p-(u-1)/2)*n*.92/u,1.7,f+.38,{r:0,rx:.34})}function Yd(i,t,e){let n=Xd[t%Xd.length],s=new we;i.add(s);let r=[];i.background=new Pt(n.sky),i.fog=new Zr(n.sky,40,80);let a=(A,b={})=>new He({color:A,roughness:.85,...b}),o=hi(512,512,A=>{A.fillStyle=n.walk2,A.fillRect(0,0,512,512);for(let b=0;b<8;b++)for(let I=-1;I<4;I++){let P=(Math.sin(I*51+b*17)*.5+.5)*.05+.97;A.fillStyle=_r(n.walk,P>1?1:P),A.beginPath(),A.roundRect(I*128+b%2*64+3,b*64+3,122,58,9),A.fill()}},{rep:[22,14]});s.add(ys(66,42,new He({map:o,roughness:.9}),3,-.03,-10.5)),s.add(ys(66,4.6,a(n.road),3,-.12,12.9)),s.add(ys(66,30,a(n.ground),3,-.13,29.5));let c=new $t,l=new $t;l.box(66,.14,.34,"#fffdf6",3,-.13,10.5,{r:.03,q:1}),l.box(66,.14,.34,"#fffdf6",3,-.13,15.3,{r:.03,q:1});for(let A=-14;A<16;A++)l.box(1.1,.01,.12,"#fff",A*2.4,-.115,12.9,{r:0});for(let A=0;A<6;A++)l.box(.42,.01,3.9,"#fff",-9.5+A*.8,-.112,12.9,{r:0});for(let A=-6;A<10;A++)Ti(l,A*4.1+1,17.6+A%2,1.05,n.leaf);for(let A of[-14,16.5])c.box(4.4,.1,3.4,n.grass,A,-.05,7-1.6,{r:.05});Ti(c,-14.6,5,1.1,n.leaf),Ti(c,17,5.2,1.15,n.leaf),Ti(c,-7.3,-3.6,.8,n.leaf);for(let A of[-10.8,6.6,14.6])c.cyl(.05,.07,3.1,G.navy,A,0,9.7,{n:10}).sph(.2,n.night?"#ffe9a8":"#fffbe8",A,3.2,9.7).cyl(.14,.14,.07,G.navy,A,2.98,9.7).cyl(.12,.16,.16,G.navy,A,0,9.7);for(let A of[-12.2,9.8]){c.box(1.6,.08,.5,G.wood,A,.42,9.2,{r:.03}).box(1.6,.42,.07,G.wood,A,.58,9.45,{r:.03,rx:.15});for(let b of[-.6,.6])c.box(.08,.44,.44,G.navy,A+b,0,9.22,{r:.02})}let h=n.blds;if(!n.sea&&!n.kind){let A=-24;for(let b=0;b<9;b++){let I=4.6+b*37%5*.45;Ca(l,A+I/2,-12.6,I,5.6+b*53%4*1.1,4,h[b%6],n,b+1),A+=I+.12}}if(Ca(c,-13,-2.6,5.6,4.9,7.6,h[1],n,11),Ca(l,-19.4,-2.2,6,5.8,7.4,h[3],n,12),Ca(c,17.6,-2.4,5.8,5,7.6,h[2],n,13),Ca(l,24,-2.2,6,5.6,7.4,h[0],n,14),n.sea){s.add(ys(90,40,a("#3fb4dd",{roughness:.35}),3,-.02,-31.5)),c.box(66,.7,.4,"#fff",3,0,-11.4,{r:.08});for(let A=-9;A<15;A++)c.box(.14,.5,.14,n.roof,A*2.4,.68,-11.4,{r:.04});c.box(66,.1,.16,n.roof,3,1.15,-11.4,{r:.04});for(let[A,b,I]of[[-9,-17,G.red],[5,-21,G.yellow],[15,-16.5,G.cobalt]]){let P=new $t().box(2.6,.55,1.05,"#fff",0,0,0,{r:.25}).box(2.5,.16,1,I,0,.32,0,{r:.07}).box(.9,.6,.7,"#fff",-.4,.5,0,{r:.1}).box(.92,.2,.72,"#8fc9ea",-.4,.74,0,{r:.05}).cyl(.03,.03,1.7,G.wood,.5,.5,0).mesh();P.position.set(A,0,b),s.add(P),r.push(L=>{P.position.y=Math.sin(L*1.1+A)*.07,P.rotation.z=Math.sin(L*.9+A)*.035,P.position.x=A+Math.sin(L*.05+b)*3})}}if(n.kind==="kapadokya"){for(let A=0;A<19;A++){let b=-25+A*3+Math.sin(A*5)*.8,I=-13-A*37%5*1.3,P=3.4+A*53%7*.75,L=.95+A*29%5*.16;if(l.lathe([[0,0],[L*1.25,0],[L,P*.3],[L*.72,P*.62],[L*.42,P*.86],[0,P]],(U,V)=>V>P*.55?"#f3dcb8":V>P*.28?"#e8bd90":"#dba878",b,0,I,{n:12}).lathe([[0,0],[L*.74,.05],[L*.6,.42],[0,.85]],"#8f6a4f",b,P*.8,I,{n:10}),A%2)for(let[U,V]of[[-.25,.24],[.28,.42]])l.box(.3,.46,.1,"#6b4a38",b+U,P*V,I+L*(.98-V*.6),{r:.05})}[["#e2412e","#ffd21f"],["#2742c4","#fff"],["#ff6a1a","#fff3c4"],["#2f9c86","#ffd21f"],["#9a5bd0","#ffd9e1"]].forEach((A,b)=>{let I=new $t,P=12;I.lathe([[.14,0],[.5,.35],[.98,1],[1.1,1.55],[.92,2.15],[.5,2.52],[0,2.62]],(Y,H,Q)=>A[Math.floor((Math.atan2(Q,Y)/6.2832+1)*P+.001)%2],0,.75,0,{n:24}).box(.36,.3,.36,G.woodD,0,0,0,{r:.05});for(let[Y,H]of[[-.14,-.14],[.14,-.14],[-.14,.14],[.14,.14]])I.cyl(.012,.012,.55,G.navy,Y,.28,H,{n:5});let L=I.mesh({ao:0,cast:!1}),U=[-17,-7.5,2.5,11,20][b],V=[5.2,3.6,6,4.2,5.8][b];s.add(L),r.push(Y=>L.position.set(U+Math.sin(Y*.07+b)*2.2,V+Math.sin(Y*.35+b*2)*.5,-11.5-b%2*2.5))})}if(n.kind==="yayla"){for(let b=0;b<8;b++){let I=-26+b*8,P=9+b*53%5*1.6;l.lathe([[0,0],[7,0],[3.6,P*.5],[1.5,P*.8],[0,P]],(L,U)=>U>P*.74?"#ffffff":U>P*.42?"#6d9c79":"#5aa85a",I,-.2,-24-b%2*4,{n:9})}let A=(b,I,P)=>{l.cyl(.12*P,.16*P,.7*P,G.woodD,b,0,I,{n:7}),[[.95,1.2,.55],[.76,1.1,1.2],[.52,1,1.85]].forEach((L,U)=>l.add(new ri(L[0]*P,L[1]*P,9),["#2f8548","#3a9654","#48a862"][U],b,(L[2]+L[1]/2)*P,I))};for(let b=0;b<24;b++)A(-26+b*2.5+Math.sin(b*7)*.7,-11.6-b*37%6*1.1,1+b*29%5*.15);for(let b of[-9,9.5]){l.box(3.4,1.9,2.6,"#b3713f",b,0,-10.2,{r:.06});for(let I=0;I<5;I++)l.box(3.44,.04,2.64,"#8e5a2d",b,.3+I*.36,-10.2,{r:0});for(let I of[-1,1])l.box(2.35,.16,3.2,"#5a3a28",b+I*.92,2.35,-10.2,{r:.04,rz:-I*.62});l.box(.7,1.2,.08,"#5a3a28",b,0,-8.88,{r:.03}).box(.6,.55,.08,"#ffe9a8",b+1.05,.85,-8.88,{r:.03}).box(.6,.55,.08,"#ffe9a8",b-1.05,.85,-8.88,{r:.03})}for(let[b,I]of[[-9.5,7.2],[15.5,6.2],[18,7.4]]){let P=new $t().sph(.34,"#fff",0,.5,0,{s:[1,.85,1.35]});for(let U=0;U<9;U++)P.ico(.16,"#fff",Math.cos(U*.7)*.25,.5+U%3*.1,Math.sin(U*.7)*.36);P.sph(.16,"#33363f",0,.62,.5,{s:[.8,1,1.1]});for(let U of[-.15,.15])for(let V of[-.22,.22])P.cyl(.045,.045,.3,"#33363f",U,0,V);let L=P.mesh();L.position.set(b,0,I),L.rotation.y=b,s.add(L),r.push(U=>{L.rotation.x=Math.max(0,Math.sin(U*.8+b))*.16})}}if(n.kind==="stadyum"){for(let I=0;I<7;I++){l.box(58,.75,1.3,I%2?"#dfe3f0":"#c9cee0",3,I*.75,-12.5-I*1.3,{r:0});for(let P=0;P<74;P++){let L=Math.sin(P*12.9+I*78.2)*43758.5,U=L-Math.floor(L);if(U<.14)continue;let V=-24.5+P*.75;l.box(.34,.42,.3,["#ffd21f","#14275a","#ffd21f","#fff","#e2412e"][U*5|0],V,I*.75+.75,-12.4-I*1.3,{r:0}).box(.24,.24,.24,["#f6cfae","#d99a6c","#8a5232"][(U*31|0)%3],V,I*.75+1.18,-12.4-I*1.3,{r:0})}}l.box(58,1,.3,"#14275a",3,0,-11.6,{r:.04});for(let I=0;I<14;I++)l.box(3.6,.6,.06,[G.yellow,G.orange,"#fff",G.cobalt][I%4],-24+I*4,.2,-11.42,{r:0});let b=new $t;for(let I of[-13,3,19]){l.cyl(.16,.24,8.5,"#aab2cc",I,0,-11.1,{n:10}).box(3,1.3,.3,"#3a4468",I,8,-11.1,{r:.08,rx:.35});for(let P=0;P<10;P++)b.box(.42,.42,.1,"#fffbe0",I-1.12+P%5*.56,8.2+(P/5|0)*.55,-10.86+(P>4?.2:0),{r:0,rx:.35})}s.add(b.mesh({mat:Vi,cast:!1,ao:0}));for(let I of[-7.6,14.5]){c.cyl(.04,.05,3.4,"#fff",I,0,6.8,{n:8});let P=new $t().box(1.3,.8,.04,G.yellow,.65,0,0,{r:0}).box(1.3,.27,.05,G.navy,.65,.265,0,{r:0}).mesh({ao:0});P.position.set(I,2.5,6.8),s.add(P),r.push(L=>{P.rotation.y=Math.sin(L*2.4+I)*.35})}}n.night&&c.cyl(.35,.7,11,"#c9cbe6",9,0,-19).sph(1.25,"#e9ebfb",9,11.6,-19).cyl(.06,.14,5,G.red,9,12.6,-19),c.box(1.35,.55,.75,G.red,-9.2,.4,6.6,{r:.06}).box(1.42,.06,.82,G.yellow,-9.2,.94,6.6,{r:.02}).box(1.2,.42,.66,"#d6f0fb",-9.2,1,6.6,{r:.05}).box(1.5,.07,.95,"#fff",-9.2,1.86,6.6,{r:.03}).box(1.52,.08,.3,G.red,-9.2,1.87,6.6,{r:.03});for(let A of[-.6,.6])c.cyl(.025,.025,.9,G.steel,-9.2+A,.98,6.6);for(let A of[-.42,.42])c.tor(.23,.04,G.navy,-9.2+A,.26,7).cyl(.05,.05,.1,G.yellow,-9.2+A,.26,7,{c:1,rx:Math.PI/2});for(let A=0;A<5;A++)c.tor(.11,.036,"#c9782f",-9.62+A*.21,1.04+A%2*.05,6.72,{rx:Math.PI/2});Ti(c,8.2,-4.9,1,n.leaf),Ti(c,12.2,-5.4,.9,n.leaf),c.box(6.6,.08,3.4,n.grass,10,-.05,-4.9,{r:.04});for(let A=0;A<14;A++)c.ico(.075,["#fff",G.yellow,"#ff9ab0"][A%3],7+A*2.71%1*6,.09,-6.3+A*1.83%1*2.8,{d:0});for(let[A,b,I,P]of[[6.25,-5.9,G.orange,1],[6.25,-5.15,G.yellow,1],[6.25,-5.55,G.cobalt,2]]){let L=P===2?.5:0;c.box(.72,.5,.62,I,A,L,b,{r:.05});for(let U=0;U<6;U++)c.ico(.1,["#e2412e","#7cc24e","#fff3dc"][P===2?0:U%3],A-.2+U%3*.2,L+.52,b-.13+(U/3|0)*.24)}c.box(1.5,.06,.5,G.wood,10.2,.42,-3.4,{r:.03});for(let A of[-.55,.55])c.box(.08,.42,.42,G.navy,10.2+A,0,-3.4,{r:.02});let f=K.shop,d=n.wall,g=n.wall2,x=_r(d,.78),u=hi(512,512,A=>{for(let b=0;b<4;b++)for(let I=0;I<4;I++)A.fillStyle=n.floor[(I+b)%2],A.fillRect(I*128,b*128,128,128),A.strokeStyle="rgba(20,39,90,.07)",A.lineWidth=3,A.strokeRect(I*128,b*128,128,128)},{rep:[2.7,2.9]});s.add(ys(10.8,11.6,new He({map:u,roughness:.5}),0,.005,-.8));let p=hi(1024,512,(A,b,I)=>{A.fillStyle="#dfe5f5",A.fillRect(0,0,b,I);for(let P=0;P<9;P++)for(let L=-1;L<14;L++)A.fillStyle=P===1?(L+20)%2?n.wall:G.yellow:"#fff",A.beginPath(),A.roundRect(L*80+P%2*40+2,P*57+2,76,53,6),A.fill()},{rep:[1.6,1]});s.add(ys(10.8,2.75,new He({map:p,roughness:.35}),0,1.375,f.z0+.16,0)),c.box(11.3,2.95,.3,d,0,0,f.z0,{r:.06}),c.box(11.5,.16,.46,g,0,2.9,f.z0,{r:.06});let m=(A,b,I,P=1.25)=>{let L=I-b,U=(b+I)/2;c.box(.3,P,L,d,A,0,U,{r:.07}),c.box(.4,.12,L+.08,g,A,P-.02,U,{r:.05}),c.box(.34,.16,L+.02,x,A,0,U,{r:.04})};m(f.x0,f.z0,-.85),m(f.x0,1.05,f.z1+.15),c.box(.3,.12,2,x,f.x0,0,.1,{r:.03}),m(f.x1,f.z0,K.gardenGate[0]),m(f.x1,K.gardenGate[1],f.z1+.15);for(let A of[-1,1]){let b=K.doorGap,I=f.x1-b;c.box(I,.62,.3,d,A*(b+I/2),0,f.z1,{r:.07}).box(I+.1,.12,.42,g,A*(b+I/2),.6,f.z1,{r:.05}),c.box(.32,1.5,.42,x,A*b,0,f.z1,{r:.08}).sph(.22,n.night?"#ffe9a8":G.yellow,A*b,1.66,f.z1);for(let P=0;P<4;P++){let L=A*(b+.55+P*.72);c.box(.56,.14,.26,G.wood,L,.7,f.z1,{r:.04});for(let U=0;U<4;U++)c.ico(.12,U%3?"#5fb54a":["#ff8aa0",G.yellow,"#fff"][P%3],L-.2+U*.135,.9,f.z1+U%2*.06,{d:1})}ru(c,A*(b+.1),f.z1+.75,G.yellow,1.15)}c.box(3.2,.035,1.05,G.red,0,0,f.z1+.75,{r:.015}).box(2.95,.04,.85,G.orange,0,0,f.z1+.75,{r:.015});for(let A of[-4.4,4.5]){c.box(1.2,.07,.3,G.wood,A,1.98,f.z0+.32,{r:.02});for(let b=0;b<5;b++)c.cyl(.07,.07,.2,["#e2412e","#7cc24e","#f2c230","#fff","#b06adb"][b],A-.44+b*.22,2.05,f.z0+.32,{n:12}).cyl(.075,.075,.04,G.navy,A-.44+b*.22,2.24,f.z0+.32,{n:12})}s.add(c.mesh({ao:.16}),l.mesh({ao:.16,cast:!1}));let _=new we,E=new $t().box(6.3,1.12,.3,G.navy,0,0,0,{r:.14,q:4}).box(.16,.3,.16,G.navy,-2.2,-.22,0).box(.16,.3,.16,G.navy,2.2,-.22,0).mesh({ao:0});_.add(E);let M=new nn({map:qd(e,n),toneMapped:!1}),R=ys(6.06,1,M,0,.56,.162,0);R.receiveShadow=!1,_.add(R),_.position.set(0,3.12,f.z0+.05),s.add(_);let w=new $t;for(let A=0;A<16;A++)w.sph(.05,A%2?"#fff3b8":"#ffb35c",-3+A*.4,1.16,.06,{n:8,m:6});_.add(w.mesh({mat:Vi,cast:!1,ao:0}));let y=[["#ffd21f",1,12],["#e2412e",-1,0],["#3fb6a8",1,-14]].map(([A,b,I])=>{let P=ou(A);return P.position.set(I,-.12,b>0?13.9:11.8),P.rotation.y=b>0?0:Math.PI,s.add(P),{m:P,d:b,v:3.6+Math.abs(I)*.06}});r.push((A,b)=>{for(let I of y)I.m.position.x+=I.d*I.v*b,I.m.position.x>32&&(I.m.position.x=-28),I.m.position.x<-28&&(I.m.position.x=32)});let T=au();return T.position.set(-7.6,0,4.4),T.rotation.y=.5,s.add(T),r.push(A=>{T.userData.tail.rotation.z=Math.sin(A*2.2)*.6,T.scale.y=1+Math.sin(A*2)*.015}),{g:s,th:n,anim:r,sign:A=>{M.map.dispose(),M.map=qd(A,n),M.needsUpdate=!0}}}function $d(i){let t=K.garden,e=new $t,n=t.x0+.15,s=t.x1-n,r=(n+t.x1)/2,a=t.z1-t.z0,o=15;for(let u=0;u<o;u++)e.box(s,.03,a/o-.03,u%2?"#d9a05f":"#cf9453",r,-.02,t.z0+(u+.5)*a/o,{r:.01,q:1});let c=(u,p,m,_)=>{e.box(m,.3,_,G.wood,u,0,p,{r:.04});let E=Math.max(m,_),M=Math.round(E/.36);for(let R=0;R<M;R++){let w=-E/2+(R+.5)*E/M;e.ico(.23,i.leaf[R%3],u+(m>_?w:0),.5+R%2*.05,p+(m>_?0:w),{d:1})}};c(r,t.z0,s,.34),c(t.x1,(t.z0+t.z1)/2,.34,a),c(r,t.z1,s,.34);let l=[[n+.25,t.z0],[t.x1,t.z0],[t.x1,t.z1],[n+.25,t.z1]];for(let[u,p]of l)e.cyl(.05,.06,2.7,G.navy,u,0,p,{n:10}).sph(.09,G.yellow,u,2.74,p);let h=new we;h.add(e.mesh({ao:.1}));let f=new $t,d=13;for(let[u,p]of[[0,1],[1,2],[0,2],[1,3]])for(let m=1;m<d;m++){let _=m/d;f.sph(.065,[G.yellow,G.orange,"#fff6d8"][m%3],l[u][0]+(l[p][0]-l[u][0])*_,2.7-Math.sin(_*Math.PI)*.55,l[u][1]+(l[p][1]-l[u][1])*_,{n:8,m:6})}h.add(f.mesh({mat:Vi,cast:!1,ao:0}));let g=[];for(let[u,p]of[[0,1],[1,2],[0,2],[1,3]])for(let m=0;m<d;m++)for(let _ of[m/d,(m+1)/d])g.push(l[u][0]+(l[p][0]-l[u][0])*_,2.76-Math.sin(_*Math.PI)*.55,l[u][1]+(l[p][1]-l[u][1])*_);let x=new Le;return x.setAttribute("position",new ne(g,3)),h.add(new ta(x,new sr({color:G.navy}))),h}function Zd(i){let t=K.garden,e=new $t,n=(t.x0+t.x1)/2+.1;e.box(t.x1-t.x0-.3,.08,t.z1-t.z0,i.grass,n,-.05,(t.z0+t.z1)/2,{r:.04});for(let r=0;r<11;r++)e.box(.09,.6,.09,"#fff",t.x0+.5+r*.7,0,t.z1,{r:.03});e.box(7.3,.08,.06,"#fff",n,.38,t.z1,{r:.02});for(let r=0;r<26;r++){let a=t.x0+.7+r*2.71%1*6.6,o=t.z0+.4+r*1.83%1*6.2;e.ico(.07,["#fff",G.yellow,"#ff9ab0"][r%3],a,.09,o,{d:0})}Ti(e,11.6,.1,.95,i.leaf);let s=new we;return s.add(e.mesh({ao:.1})),s}function Hi(i,t,e,n,s){i.save(),i.translate(e,n),i.scale(s/100,s/100),i.lineJoin=i.lineCap="round";let r=(a,o,c,l,h,f)=>{i.fillStyle=f,i.beginPath(),i.roundRect(a,o,c,l,h),i.fill()};if(t==="durum"){i.rotate(.62),r(-19,-44,38,52,15,"#f3d59b"),i.fillStyle="#d29a55";for(let[a,o]of[[-8,-22],[7,-12],[6,-30]])i.beginPath(),i.ellipse(a,o,5,3,.5,0,7),i.fill();i.fillStyle="#a8571f",i.beginPath(),i.ellipse(0,-42,17,9,0,0,7),i.fill(),i.fillStyle="#6cc24f",i.beginPath(),i.arc(-7,-45,6,0,7),i.fill(),i.fillStyle="#e2412e",i.beginPath(),i.arc(6,-45,6,0,7),i.fill(),i.fillStyle="#2742c4",i.beginPath(),i.moveTo(-21,-6),i.lineTo(21,-6),i.lineTo(13,44),i.quadraticCurveTo(0,50,-13,44),i.closePath(),i.fill(),i.fillStyle="#ffd21f",i.fillRect(-20.5,-6,41,9)}if(t==="patates"){for(let a=0;a<6;a++)i.save(),i.translate(-23+a*9.4,0),i.rotate((a-2.5)*.07),r(-4.5,-42+a*5%3*6,9,50,3,a%2?"#ffd24a":"#f0ad26"),i.restore();i.fillStyle="#ff6a1a",i.beginPath(),i.moveTo(-31,-10),i.quadraticCurveTo(0,6,31,-10),i.lineTo(23,42),i.quadraticCurveTo(0,47,-23,42),i.closePath(),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(0,20,9,0,7),i.fill()}if(t==="ayran"&&(i.fillStyle="#fff",i.strokeStyle="#c3cee8",i.lineWidth=4,i.beginPath(),i.moveTo(-25,-30),i.lineTo(25,-30),i.lineTo(18,42),i.quadraticCurveTo(0,46,-18,42),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#2742c4",i.beginPath(),i.moveTo(-23,-10),i.lineTo(23,-10),i.lineTo(20,22),i.lineTo(-20,22),i.closePath(),i.fill(),r(-29,-40,58,11,5,"#b9c4da")),t==="et"){r(-38,14,76,14,7,"#cfd6e0");let a=["#a8571f","#dd9a4c","#c9782f","#8b4419","#e8b06a","#c9782f"];for(let o=0;o<6;o++)i.save(),i.translate(-22+o%3*22+(o>2?6:0),o>2?-10:5),i.rotate(o%2?.4:-.3),r(-15,-7,30,14,6,a[o]),i.restore()}if(t==="cash"&&(i.fillStyle="#ffb300",i.beginPath(),i.arc(0,3,40,0,7),i.fill(),i.fillStyle="#ffd21f",i.beginPath(),i.arc(0,-2,40,0,7),i.fill(),i.strokeStyle="#a86a00",i.lineWidth=7.5,i.beginPath(),i.moveTo(-5,-23),i.lineTo(-5,18),i.quadraticCurveTo(17,18,18,-3),i.moveTo(-15,-4),i.lineTo(9,-14),i.moveTo(-15,7),i.lineTo(9,-3),i.stroke()),t==="ok"&&(i.strokeStyle="#2fa85a",i.lineWidth=14,i.beginPath(),i.moveTo(-24,0),i.lineTo(-6,20),i.lineTo(26,-20),i.stroke()),t==="heart"&&(i.fillStyle="#ff4d6d",i.beginPath(),i.moveTo(0,38),i.bezierCurveTo(-58,-4,-34,-48,0,-20),i.bezierCurveTo(34,-48,58,-4,0,38),i.fill()),t==="angry"){i.strokeStyle="#e2412e",i.lineWidth=11;for(let a=0;a<4;a++)i.rotate(Math.PI/2),i.beginPath(),i.moveTo(9,36),i.quadraticCurveTo(9,9,36,9),i.stroke()}t==="staff"&&(i.fillStyle="#fff",i.beginPath(),i.arc(0,-16,18,0,7),i.fill(),i.beginPath(),i.roundRect(-30,8,60,36,18),i.fill()),i.restore()}var cu={};function nc(i,t=96){if(cu[i])return cu[i];let e=document.createElement("canvas");return e.width=e.height=t,Hi(e.getContext("2d"),i,t/2,t/2,t*.96),cu[i]=e.toDataURL()}var{C:ui,mat:gy}=lu,Kd=new ae,xy=new Tn,_y=new F,yy=new F,vy=new An,ic=new F,Jd=new Pt,Wi=i=>1+(1.9+1)*Math.pow(i-1,3)+1.9*Math.pow(i-1,2),My=i=>Math.round(i).toLocaleString("tr-TR"),ye=i=>i>=1e6?(i/1e6).toLocaleString("tr-TR",{maximumFractionDigits:1})+" Mn":i>=1e5?Math.round(i/1e3).toLocaleString("tr-TR")+" B":My(i),Ia=class{constructor(t,e,n,s=gy){this.m=new os(e,s,n),this.m.frustumCulled=!1,this.m.castShadow=!0,this.m.receiveShadow=!0,this.n=0,this.max=n,t.add(this.m)}begin(){this.n=0}put(t,e,n,s=0,r=1,a=0,o=0){this.n>=this.max||(Kd.compose(_y.set(t,e,n),xy.setFromEuler(vy.set(a,s,o)),yy.setScalar(r)),this.m.setMatrixAt(this.n++,Kd))}end(){this.m.count=this.n,this.m.instanceMatrix.needsUpdate=!0}},by=i=>new En({transparent:!0,depthWrite:!1,uniforms:{p:{value:0},c:{value:new Pt(i)},o:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float p,o;uniform vec3 c;void main(){float r=length(u),w=fwidth(r)*1.5;float a=atan(u.x,u.y)/6.28318;a=a<0.?a+1.:a;float k=smoothstep(.80,.80+w,r)*(1.-smoothstep(.97-w,.97,r));if(a>p)k*=0.;gl_FragColor=vec4(c,k*o);
#include <colorspace_fragment>
}`}),Pa=class{constructor(t,e,n){this.opts=n,this.R=new Yl({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.R.shadowMap.enabled=!0,this.shadowKind=this.pickShadow(),this.R.toneMapping=Rn,this.cam=new Ge(30,1,1,160),this.zoom=1,this.dpr=Math.min(2,devicePixelRatio||1),this.focus=new F(0,0,-2.5),this.shake=0,this.floats=n.floats,this.t=0,this.texs=new Map,this.reset(e),this.resize()}pickShadow(){let t=this.R,e={1:"yumu\u015Fak",0:"keskin",3:"vsm"},n=new Uint8Array(4),s=[],r=(a,o)=>{let c=new yi,l=new fs("#fff",2),h=new ie(new mn(8,8),new He({color:"#fff",roughness:1})),f=new ie(new ln(1,1,1),new He),d=new us(-1,1,1,-1,.1,20),g=new Ke(16,16);return l.position.set(1,3,6),l.castShadow=o,l.shadow.mapSize.set(256,256),l.shadow.bias=-6e-4,l.shadow.normalBias=.03,h.receiveShadow=!0,f.castShadow=!0,f.position.set(3.2,3.2,1),c.add(l,l.target,h,f),d.position.z=8,o&&(t.shadowMap.type=a),t.setRenderTarget(g),t.clear(),t.render(c,d),t.readRenderTargetPixels(g,8,8,1,1,n),t.setRenderTarget(null),g.dispose(),h.geometry.dispose(),h.material.dispose(),f.geometry.dispose(),f.material.dispose(),l.shadow.map?.dispose(),n[0]};try{let a=r(0,!1);for(let o of[Fi,eh,ki]){let c=r(o,!0);if(s.push(e[o]+" "+c+"/"+a),c>a*.8)return t.shadowMap.type=o,this.shadowOk=!0,this.shadowLog=s.join(", "),o}}catch(a){s.push(String(a))}return this.shadowOk=!1,this.shadowLog=s.join(", "),t.shadowMap.type=Fi,-1}reset(t){this.floats.clear?.(),this.sim=t,this.scene&&this.scene.traverse(l=>{l.geometry&&!l.geometry.keep&&l.geometry.dispose?.(),l.isInstancedMesh&&l.dispose(),l.material?.map&&(l.material.map.dispose(),l.material.dispose())});let e=this.scene=new yi;if(this.texs.clear(),!this.env){let l=new fr(this.R);this.env=l.fromScene(new Kl,.04).texture,l.dispose()}e.environment=this.env,e.environmentIntensity=.24,this.world=Yd(e,t.branch,this.opts.name());let n=this.world.th;e.add(new or(...n.hemi));let s=this.sun=new fs(...n.sun);s.castShadow=this.shadowOk,s.shadow.mapSize.set(2048,2048);let r=s.shadow.camera;r.near=1,r.far=60,s.shadow.bias=-6e-4,s.shadow.normalBias=.03,s.shadow.radius=3,e.add(s,s.target),this.B={};for(let l of["et","durum","patates","ayran","cash","cop"])this.B[l]=new Ia(e,Ql[l](),l==="cash"?160:90);this.dust=new Ia(e,new cs(1,0),220,new nn),this.dust.m.castShadow=!1,this.dust.m.setColorAt(0,Jd.set("#fff")),this.steam=new Ia(e,new hs(1,8,6),70,new nn({color:"#fff",transparent:!0,opacity:.2,depthWrite:!1})),this.steam.m.castShadow=this.steam.m.receiveShadow=!1,this.parts=[],this.puffs=[],this.fly=[],this.pend={},this.chars=new Map,this.eq={},this.grow=[];let a=(l,h,f,d,g=0)=>(h.g.position.set(f,0,d),h.g.rotation.y=g,e.add(h.g),this.eq[l]=h,h);a("spit0",tc(),K.spits[0].x,K.spits[0].z),a("wrap0",ec(),K.wraps[0].x,K.wraps[0].z),a("counter",eu(),0,-1.25),this.lot=Zd(n),e.add(this.lot),this.own=new Set,this.addE=a,this.moped=su(),this.moped.visible=!1,e.add(this.moped),this.me=this.makeMe(),e.add(this.me),this.me.position.set(t.player.x,0,t.player.z),this.zones={};let o=(l,h,f,d,g=1.56)=>{let x=hi(256,256,m=>{m.fillStyle="rgba(255,255,255,.62)",m.beginPath(),m.arc(128,128,118,0,7),m.fill(),m.strokeStyle=n.wall,m.lineWidth=9,m.setLineDash([26,17]),m.beginPath(),m.arc(128,128,117,0,7),m.stroke(),Hi(m,d,128,98,96),m.fillStyle=ui.navy,m.font=`800 35px ${yr}`,m.textAlign="center",m.fillText(f,128,194)}),u=new ie(new mn(g,g),new nn({map:x,transparent:!0,depthWrite:!1,opacity:.8}));u.rotation.x=-Math.PI/2,u.position.set(h[0],.022,h[1]),u.renderOrder=1;let p=new ie(new mn(g*1.2,g*1.2),by(ui.orange));p.rotation.x=-Math.PI/2,p.position.set(h[0],.03,h[1]),p.renderOrder=2,e.add(u,p),this.zones[l]={m:u,ring:p,k:0}};o("spit0",K.spits[0].zone,"KES","et"),o("spit1",K.spits[1].zone,"KES","et"),o("wrap0",K.wraps[0].zone,"SAR","durum"),o("wrap1",K.wraps[1].zone,"SAR","durum"),o("fryer",K.fryer.zone,"AL","patates"),o("fridge",K.fridge.zone,"AL","ayran"),o("kasa",K.kasa.zone,"BIRAK","durum"),o("paket",K.paket.zone,"PAKET","durum"),o("cash",K.cash.zone,"TOPLA","cash",1.3),this.pads=new Map,this.arrow=this.sprite(.95),this.arrow.material.map=hi(128,128,l=>{l.lineJoin="round",l.beginPath(),l.moveTo(44,16),l.lineTo(84,16),l.lineTo(84,58),l.lineTo(110,58),l.lineTo(64,112),l.lineTo(18,58),l.lineTo(44,58),l.closePath(),l.lineWidth=22,l.strokeStyle="#fff",l.stroke(),l.lineWidth=8,l.strokeStyle=l.fillStyle=ui.orange,l.stroke(),l.fill()});let c=new ie(new mn(.5,.8),new nn({transparent:!0,depthWrite:!1,map:hi(64,96,l=>{l.strokeStyle=ui.orange,l.lineWidth=15,l.lineCap=l.lineJoin="round",l.beginPath(),l.moveTo(12,62),l.lineTo(32,36),l.lineTo(52,62),l.stroke()})}));this.guide=Array.from({length:4},()=>{let l=c.clone();return l.rotation.order="YXZ",l.rotation.x=-Math.PI/2,l.visible=!1,l.renderOrder=2,e.add(l),l}),this.bub=Array.from({length:5},()=>this.sprite(1)),this.emo=[],this.ask=[0,1].map(()=>{let l=this.sprite(.8);return l.material.map=hi(128,144,h=>{h.fillStyle="#fff",h.beginPath(),h.roundRect(8,6,112,108,36),h.fill(),h.beginPath(),h.moveTo(48,110),h.lineTo(80,110),h.lineTo(64,136),h.fill(),Hi(h,"et",64,62,86)}),l}),this.syncOwn(!0),this.R.compile(e,this.cam)}makeMe(){let[t,e]=this.opts.outfit();return xr("usta-"+t,{...Ea,...e})}dress(){let t=this.me;this.scene.remove(t),this.me=this.makeMe(),this.me.position.copy(t.position),this.me.rotation.copy(t.rotation),this.scene.add(this.me)}sprite(t){let e=new Jr(new nr({transparent:!0,depthTest:!1,depthWrite:!1}));return e.scale.setScalar(t),e.renderOrder=10,e.visible=!1,e.center.set(.5,0),this.scene.add(e),e}resize(){let t=innerWidth,e=innerHeight;this.R.setPixelRatio(this.dpr),this.R.setSize(t,e,!1),this.cam.aspect=t/e,this.w=t,this.h=e;let n=t/e;this.base=n<.8?30:n<1.2?24:21.5,n>1.6&&e<500&&(this.base=18.5),this.cam.updateProjectionMatrix()}quality(t){this.dpr=Math.min([1,1.5,2][t],devicePixelRatio||1);let e=[1024,1536,2048][t];this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.resize()}syncOwn(t){let e=this.sim;for(let n of e.own){if(this.own.has(n))continue;this.own.add(n);let s=null,r=o=>this.addE("t"+o,nu(o>3),...K.tables[o]),a=/^t(\d)$/.exec(n);if(a&&(s=r(+a[1])),n==="garden"){this.lot.visible=!1;let o={g:$d(this.world.th)};this.scene.add(o.g),this.eq.garden=o,this.pop(o.g,t,.6),this.pop(r(4).g,t,.8),this.pop(r(5).g,t,1)}n==="fryer"&&(s=this.addE(n,Qh(),K.fryer.x,K.fryer.z)),n==="fridge"&&(s=this.addE(n,tu(),K.fridge.x,K.fridge.z)),n==="spit1"&&(s=this.addE(n,tc(),K.spits[1].x,K.spits[1].z)),n==="wrap1"&&(s=this.addE(n,ec(),K.wraps[1].x,K.wraps[1].z)),n==="paket"&&(s=this.addE(n,iu(),-5.35,.1)),s&&this.pop(s.g,t,.55)}}pop(t,e,n){e||(t.scale.setScalar(.001),this.grow.push({g:t,t:0,d:n}))}at(t){let e=this.sim;if(t==="p")return this.hand(this.me,0);if(typeof t=="number"){let s=this.chars.get(t);return s?this.hand(s,0):[0,1,0]}if(t[0]==="c"){let s=this.chars.get(+t.slice(1));return s?this.hand(s,0):[0,1,0]}let n=+t.slice(-1);return t.startsWith("spit")?[K.spits[n].x+.56,1.05,K.spits[n].z]:t.startsWith("wrap")?[K.wraps[n].x+.7,1.05,K.wraps[n].z+.2]:{fryer:[-4.8,1,-2.15],fridge:[4.45,1,-1.68],kasa:[-1.2,1.1,-1.25],paket:[-5.35,1.05,.1],cash:[K.cash.zone[0],.3,K.cash.zone[1]]}[t]||[0,1,0]}hand(t,e){let n=t.rotation.y;return[t.position.x+Math.sin(n)*.37,.56+e*.12,t.position.z+Math.cos(n)*.37]}move(t){let e=this.at(t.from),n=t.to;this.pend[n+t.type]=(this.pend[n+t.type]||0)+1,this.fly.push({type:t.type,a:e,to:t.to,t:0,d:.24,k:n+t.type,spin:Math.random()*2-1})}burst(t,e,n,s,r,a={}){for(let o=0;o<s&&this.parts.length<210;o++){let c=Math.random()*6.28,l=(a.v||2)*(.5+Math.random()*.7);this.parts.push({x:t,y:e,z:n,vx:Math.cos(c)*l,vz:Math.sin(c)*l,vy:(a.up||3)*(.5+Math.random()*.7),s:(a.s||.05)*(.6+Math.random()*.8),l:a.l||.7,t:0,g:a.g??9,c:r[Math.random()*r.length|0]})}}puff(t,e,n,s=.12,r=.5){this.puffs.length<68&&this.puffs.push({x:t+(Math.random()-.5)*.2,y:e,z:n+(Math.random()-.5)*.2,s,vy:r,t:0,l:1.1+Math.random()*.5})}float(t,e,n,s,r=""){this.floats.add(t,e,n,s,r)}emoji(t,e){if(!this.chars.get(e)||this.emo.length>8)return;let s=this.sprite(.5);s.material.map=this.tex("e"+t,128,128,r=>Hi(r,t,64,64,118)),s.material.needsUpdate=!0,this.emo.push({s,uid:e,t:0})}tex(t,e,n,s){let r=this.texs.get(t);if(!r&&(r=hi(e,n,s),this.texs.set(t,r),this.texs.size>160)){let[a,o]=this.texs.entries().next().value;this.texs.delete(a),o.dispose()}return r}bubble(t,e,n,s,r,a,o,c,l=1,h=null){let f=h&&this.opts.sticker(h),d=f?118:0,g=Object.keys(n),x="b"+g.map(_=>_[0]+e[_]).join("")+(c?"v":"")+(f?h:"")+Math.round(o*24),u=60+g.length*118+d,p=this.tex(x,u,176,_=>{_.shadowColor="rgba(20,39,90,.28)",_.shadowBlur=10,_.shadowOffsetY=4,_.fillStyle=c?"#ffd21f":"#fff",_.beginPath(),_.roundRect(12,10,u-24,132,40),_.fill(),_.beginPath(),_.moveTo(u/2-17,138),_.lineTo(u/2+17,138),_.lineTo(u/2,164),_.fill(),_.shadowColor="transparent",f&&_.drawImage(f,22,14,104,104),g.forEach((E,M)=>{let R=89+d+M*118;e[E]>0?(Hi(_,E,R-(e[E]>1?23:0),66,e[E]>1?74:84),e[E]>1&&(_.fillStyle=ui.navy,_.font=`900 46px ${yr}`,_.textAlign="center",_.fillText(e[E],R+30,84))):Hi(_,"ok",R,68,76)}),_.fillStyle="rgba(20,39,90,.13)",_.beginPath(),_.roundRect(38,119,u-76,12,6),_.fill(),_.fillStyle=o>.5?"#35b35f":o>.25?"#ff9a1a":"#e2412e",_.beginPath(),_.roundRect(38,119,Math.max(12,(u-76)*o),12,6),_.fill()});t.material.map!==p&&(t.material.map=p,t.material.needsUpdate=!0),t.visible=!0,t.position.set(s,r,a);let m=.0044*l*(this.dist/22);t.scale.set(u*m,176*m,1)}anim(t,e,n,s,r,a){let o=t.userData,c=this.t;o.ph+=n*(5+e*2.6)*(e>.3?1:0);let l=Math.min(1,e/2),h=Math.sin(o.ph)*.75*l;o.carry+=((s?1:0)-o.carry)*Math.min(1,n*14),o.sit+=((a?1:0)-o.sit)*Math.min(1,n*9),o.lL.rotation.x=h*(1-o.sit)-1.45*o.sit,o.lR.rotation.x=-h*(1-o.sit)-1.45*o.sit,o.lL.position.z=o.lR.position.z=.08*o.sit;let f=Math.abs(Math.cos(o.ph))*.055*l+Math.sin(c*2.3+o.ph)*.008*(1-l);o.b.position.y=f,o.b.rotation.x=.07*l,o.b.rotation.z=Math.sin(o.ph)*.035*l,o.b.scale.y=1+Math.sin(c*2.3+o.ph)*.008;let d=-h*.9,g=h*.9;d+=(-1.25-d)*o.carry,g+=(-1.25-g)*o.carry,r==="carve"&&(g=-1.7+Math.sin(c*15)*.55,d=-1.2),r==="wrap"&&(g=-1.1+Math.sin(c*13)*.3,d=-1.1-Math.sin(c*13)*.3),r==="eat"&&(g=-1.5+Math.sin(c*5+o.ph)*.5,d=-.9),r==="clean"&&(g=-1.2+Math.sin(c*16)*.35),o.aL.rotation.x=d,o.aR.rotation.x=g,o.aL.rotation.z=-.16*(1-o.carry),o.aR.rotation.z=.16*(1-o.carry),t.position.y=.16*o.sit}char(t,e,n){let s=this.chars.get(t.uid);s||(s=xr(n,e),s.position.set(t.x,0,t.z),s.rotation.y=t.a,s.scale.setScalar(.01),s.userData.in=0,this.scene.add(s),this.chars.set(t.uid,s)),s.userData.seen=this.fr;let r=s.userData;r.in<1&&(r.in=Math.min(1,r.in+.06),s.scale.setScalar(Wi(r.in)));let a=0,o=0;if(t.st!=="eat"&&!t.role){let c=this.sim.player,l=t.x-c.x,h=t.z-c.z,f=Math.hypot(l,h);if(f<.62){let d=(.62-f)/(f||1);a=l*d||.3,o=h*d}}return r.px=(r.px||0)+(a-(r.px||0))*.2,r.pz=(r.pz||0)+(o-(r.pz||0))*.2,s.position.x=t.x+r.px,s.position.z=t.z+r.pz,s.rotation.y=t.a,s}stack(t,e,n,s){let r=t.rotation.y,a=Math.sin(r),o=Math.cos(r),c=t.userData;c.lean=(c.lean||0)+(Math.min(1,s/4)-(c.lean||0))*.12;let l=.56+c.b.position.y,h={};for(let g of e)h[g]=(h[g]||0)+1;let f={};for(let g in h)f[g]=this.pend[n+g]||0;let d=[];for(let g=e.length-1;g>=0;g--){if(f[e[g]]>0){f[e[g]]--;continue}d.unshift(e[g])}d.forEach((g,x)=>{let u=.38-c.lean*x*x*.006,p=Math.sin(this.t*9+x*.5)*.006*x*c.lean;this.B[g].put(t.position.x+a*u+o*p,l+t.position.y,t.position.z+o*u-a*p,r),l+=jh[g]})}frame(t){let e=this.sim,n=this.scene;this.t+=t;let s=this.t;this.fr=(this.fr||0)+1;let r=this.B;for(let u in r)r[u].begin();for(let u of this.world.anim)u(s,t);this.grow=this.grow.filter(u=>{u.t+=t/u.d;let p=Math.min(1,u.t);return u.g.scale.set(Wi(p),Wi(Math.min(1,p*1.15)),Wi(p)),p<1});let a=e.player,o=this.me,c=a.x-o.position.x,l=a.z-o.position.z,h=Math.hypot(c,l)>.4?Math.min(1,t*14):1;o.position.x+=c*h,o.position.z+=l*h,o.rotation.y=a.a;let f=a.act==="carve"||a.act==="wrap";f&&a.speed<.4&&e.turn(a,Math.PI,t*10),this.anim(o,a.speed,t,a.bag.length,a.speed<.6&&(f||a.act==="clean")?a.act:"",0),this.stack(o,a.bag,"p",a.speed),a.speed>2.5&&this.fr%9===0&&this.puff(a.x,.06,a.z,.07,.25);for(let u of e.staff){let p=e.crew[u.id];if(!p)continue;let m=u.role+p.g+p.l,_=this.char(u,Ra(u.role,p),m),E="";u.role==="carver"&&u.st==="idle"&&e.spits[u.i].working&&(E="carve"),u.role==="wrapper"&&u.st==="idle"&&e.wraps[u.i].working&&(E="wrap"),u.role==="komi"&&u.busy&&(E="clean"),this.anim(_,u.speed,t,u.bag.length,E,0),this.stack(_,u.bag,u.uid,u.speed)}for(let u of this.ask)u.visible=!1;for(let u of e.staff)if(u.role==="wrapper"&&e.crew[u.id]){let p=e.wraps[u.i];if(u.dry=u.st==="idle"&&!p.in&&!p.out?(u.dry||0)+t:0,u.dry>1.5){let m=this.ask[u.i];m.visible=!0,m.position.set(u.x,1.6+Math.sin(s*4)*.05,u.z)}}for(let u of e.cust){let p=u.reg?gr[u.reg]:u.vip?Jh:Zh[u.look],m=this.char(u,p,u.reg?"m"+u.reg:u.vip?"vip":"c"+u.look),_=u.st==="eat",E=u.hold&&!_&&(u.st==="seat"||u.bagged);if(this.anim(m,u.speed,t,E,_?"eat":"",_),E){let M=this.hand(m,0);r.durum.put(M[0],M[1],M[2],u.a),u.order.ayran&&r.ayran.put(M[0]+.12,M[1]+.14,M[2],0,.9),u.order.patates&&r.patates.put(M[0]-.1,M[1]+.14,M[2],0,.9)}if(_){let M=u.seat,R=M.side*.28,w=M.x-M.side*.85+R;r.durum.put(w,.71,M.z+.06,M.side>0?0:Math.PI),u.order.ayran&&r.ayran.put(w,.71,M.z-.24),u.order.patates&&r.patates.put(w,.71,M.z+.3)}}for(let[u,p]of this.chars)p.userData.seen!==this.fr&&u!=="rider"&&(n.remove(p),this.chars.delete(u));for(let u of e.tables)if(u.own)for(let p of u.seats)p.dirty&&(r.cop.put(u.x+p.side*.26,.71,u.z+.04,p.side),p.tip&&r.cash.put(u.x+p.side*.3,.71,u.z+.3,.5,.62));e.spits.forEach((u,p)=>{let m=this.eq["spit"+p];if(!m)return;let _=.52+.48*u.left/60,E=1;u.swap>0&&(E=u.swap>.8?(u.swap-.8)/.8:Wi(1-u.swap/.8),_=u.swap>.8?.52:1),m.cone.scale.set(_*E,Math.max(.01,E),_*E),m.top.scale.setScalar(Math.max(.01,E)),m.cone.rotation.y+=t*(u.gold>0?1.6:.75),m.heat.material=u.gold>0&&Math.sin(s*12)>0?this.goldMat||(this.goldMat=new nn({color:"#ffd21f"})):Vi;let M=K.spits[p].x+.56,R=u.tray;for(let w=0;w<R;w++)r.et.put(M+(w%2,0),.95+(w/2|0)*.1,K.spits[p].z-.12+w%2*.3);this.fr%(u.gold>0?9:26)===0&&this.puff(K.spits[p].x-.36,2.2,K.spits[p].z,.13,.7),u.gold>0&&this.fr%5===0&&this.burst(K.spits[p].x-.36,1.4,K.spits[p].z+.4,1,["#ffd21f","#fff3a8"],{v:1.1,up:2,s:.035,g:2})}),e.wraps.forEach((u,p)=>{let m=this.eq["wrap"+p];if(!m)return;let _=K.wraps[p].x,E=K.wraps[p].z,M=u.in>0,R=Math.max(0,u.in-(this.pend["wrap"+p+"et"]||0));m.lav.visible=M,m.roll.visible=M&&u.prog>.55,m.lav.scale.set(1,1,M?Math.max(.25,1-u.prog*1.05):1);let w=Wi(Math.min(1,Math.max(0,u.prog-.55)/.3));m.roll.scale.setScalar(Math.max(.01,w));for(let y=0;y<R;y++)r.et.put(_-.72,.91+(y/2|0)*.1,E+.02+y%2*.28);for(let y=0;y<u.out;y++)r.durum.put(_+.72,.91+(y/3|0)*.14,E+0+y%3*.19)});for(let u=0;u<e.fryer.tray;u++)r.patates.put(-4.98+u%2*.26,.9+(u/4|0)*.2,-2.24+(u>>1)%2*.22);this.eq.fryer&&this.fr%40===0&&this.puff(-4.85,1.1,-3,.1);for(let u=0;u<e.fridge.tray;u++)r.ayran.put(4.33+u%3*.17,.86+(u/6|0)*.2,-1.76+(u/3|0)%2*.18);["durum","patates","ayran"].forEach((u,p)=>{let m=Math.max(0,e.stock[u]-(this.pend["kasa"+u]||0));for(let _=0;_<m;_++){let E=_/6|0,M=_%6;u==="durum"?r.durum.put(-1.9+M%2*0,.985+(_/3|0)*.13,-1.42+_%3*.17):r[u].put((u==="patates"?-1.36:-.72)+M%3*.2,.985+E*.2,-1.38+(M/3|0)*.24)}});{let u=Math.min(48,Math.ceil(e.cash/(14*e.mult))),[p,m]=K.cash.zone;for(let _=0;_<u;_++)r.cash.put(p-.17+_%2*.34,.03+(_/6|0)*.056,m-.2+(_%6/2|0)*.2,(_*7%5-2)*.04)}this.fly=this.fly.filter(u=>{u.t+=t/u.d;let p=this.at(u.to),m=Math.min(1,u.t),_=u.to==="p"||typeof u.to=="number"?.35:0;return r[u.type].put(u.a[0]+(p[0]-u.a[0])*m,u.a[1]+(p[1]+_-u.a[1])*m+Math.sin(m*Math.PI)*.6,u.a[2]+(p[2]-u.a[2])*m,m*3*u.spin),m>=1?(--this.pend[u.k]>0||delete this.pend[u.k],!1):!0});let d=e.paket;if(e.has("paket")){let u=this.chars.get("rider")||(()=>{let _=xr("rider",Kh);return n.add(_),this.chars.set("rider",_),_})(),p=d.x;this.moped.visible=u.visible=p>.02,this.moped.position.set(-7.5,0,8.6-8.1*p),this.moped.rotation.y=d.on?Math.PI:0;let m=d.ready&&d.on;u.position.x+=((m?K.paket.rider[0]:-7.5)-u.position.x)*Math.min(1,t*7),u.position.z=m?u.position.z+(K.paket.rider[1]-u.position.z)*Math.min(1,t*7):this.moped.position.z+(d.on?.2:-.2),u.rotation.y=m?Math.PI/2:this.moped.rotation.y,this.anim(u,0,t,1,"",!m),m||(u.position.y=.36)}for(let u of this.bub)u.visible=!1;e.queue.slice(0,3).forEach((u,p)=>{p&&this.sim.step<5||u.z<5.5&&this.bubble(this.bub[p],u.need,u.order,u.x,1.62+(u.vip?.15:0),u.z,Math.max(0,u.pat/u.max),u.vip,p?.68:1,u.reg)}),d.on&&d.ready&&this.bubble(this.bub[4],d.need,d.order,K.paket.rider[0]+.3,1.75,K.paket.rider[1],Math.max(0,d.t/d.max),!1,1.05),this.emo=this.emo.filter(u=>{u.t+=t;let p=this.chars.get(u.uid);return!p||u.t>1.3?(n.remove(u.s),u.s.material.dispose(),!1):(u.s.visible=!0,u.s.position.set(p.position.x,1.55+u.t*.5,p.position.z),u.s.scale.setScalar(.5*Wi(Math.min(1,u.t*5))*(u.t>1?(1.3-u.t)/.3:1)),!0)});for(let u in this.zones){let p=this.zones[u],m=!(u==="spit1"||u==="wrap1"||u==="fryer"||u==="fridge"||u==="paket")||e.has(u),_=a.zone===u&&!a.pad;if(p.m.visible=p.ring.visible=m,!m)continue;p.k+=((_?1:0)-p.k)*Math.min(1,t*12),p.m.material.opacity=.62+p.k*.38,p.m.scale.setScalar(1+p.k*.09);let E=0,M=+u.slice(-1);if(u.startsWith("spit")){let R=e.spits[M];E=R.gold>0?R.gold/8:R.prog,p.ring.material.uniforms.c.value.set(R.gold>0?ui.yellow:ui.orange)}u.startsWith("wrap")&&(E=e.wraps[M].in?e.wraps[M].prog:0),u==="fryer"&&(E=e.fryer.prog),u==="fridge"&&(E=e.fridge.prog),p.ring.material.uniforms.p.value=E,p.ring.material.uniforms.o.value=p.k>.05||e.spits[M]?.gold>0&&u.startsWith("spit")?1:0}this.uPads(t),this.uGuide(t);let g=this.dust;g.begin(),this.parts=this.parts.filter(u=>(u.t+=t,u.t>u.l?!1:(u.vy-=u.g*t,u.x+=u.vx*t,u.y+=u.vy*t,u.z+=u.vz*t,u.y<.03&&(u.y=.03,u.vy*=-.35,u.vx*=.7,u.vz*=.7),g.m.setColorAt(g.n,Jd.set(u.c)),g.put(u.x,u.y,u.z,u.t*9,u.s*(1-Math.pow(u.t/u.l,3)),u.t*7),!0))),g.end(),g.m.instanceColor&&(g.m.instanceColor.needsUpdate=!0);let x=this.steam;x.begin(),this.puffs=this.puffs.filter(u=>{if(u.t+=t,u.t>u.l)return!1;let p=u.t/u.l;return x.put(u.x+Math.sin(u.t*3+u.s*90)*.05,u.y+u.vy*u.t,u.z,0,u.s*Math.sin(Math.PI*Math.min(1,p*.9+.1))*(1+p)),!0}),x.end();for(let u in r)r[u].end();this.uCam(t),this.R.render(n,this.cam)}uPads(t){let e=this.sim,n=e.openPads(),s=new Set(n.map(a=>a.id));for(let[a,o]of this.pads)s.has(a)||(this.scene.remove(o.m),o.m.material.map.dispose(),o.m.material.dispose(),this.pads.delete(a));for(let a of n){let o=this.pads.get(a.id),c=e.padCost(a),l=e.paid[a.id]||0,h=Math.ceil(c-l),f=e.money>=h,d=h+(f?"a":"b");if(!o){let x=document.createElement("canvas");x.width=x.height=256;let u=new ls(x);u.colorSpace=ze,u.anisotropy=8;let p=new ie(new mn(1.5,1.5),new nn({map:u,transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.set(a.at[0],.04,a.at[1]),p.renderOrder=3,this.scene.add(p),o={m:p,c:x,tx:u,k:0,last:0},this.pads.set(a.id,o)}o.k=Math.min(1,o.k+t*3);let g=e.player.pad?.id===a.id;if(r(o.m,Wi(o.k)*(g?1.08:1+(f?Math.sin(this.t*4)*.03:0))),o.key!==d&&(this.t-o.last>.08||!o.key)){o.key=d,o.last=this.t;let x=o.c.getContext("2d");x.clearRect(0,0,256,256),x.save(),x.beginPath(),x.roundRect(10,10,236,236,46),x.fillStyle=a.staff?"#fff3c4":"#fff",x.fill(),x.clip(),x.fillStyle="#7fdc8c";let u=236*l/c;x.fillRect(10,246-u,236,u),x.restore(),x.lineWidth=11,x.strokeStyle=f?"#2fa85a":a.staff?ui.orange:ui.cobalt,x.setLineDash(f?[]:[30,16]),x.beginPath(),x.roundRect(13,13,230,230,44),x.stroke(),x.fillStyle=ui.navy,x.textAlign="center";let p=40,m=a.name.split(" "),_=a.name.length>9&&m.length>1?[m.slice(0,-1).join(" "),m[m.length-1]]:[a.name];do x.font=`800 ${p--}px ${yr}`;while(_.some(M=>x.measureText(M).width>204));_.forEach((M,R)=>x.fillText(M,128,(_.length>1?72:96)+R*42)),Hi(x,"cash",58,186,58),p=60;let E=ye(h);do x.font=`900 ${p--}px ${yr}`;while(x.measureText(E).width>138);x.fillText(E,156,186+p*.36),o.tx.needsUpdate=!0}}function r(a,o){a.scale.setScalar(o)}}uGuide(){let t=this.sim,e=t.target(),n=t.player,s=!!e;this.arrow.visible=s,s&&this.arrow.position.set(e[0],.55+Math.sin(this.t*5)*.16,e[1]);let r=s?Math.hypot(e[0]-n.x,e[1]-n.z):0;if(s&&t.step<6&&r>1.4){(!this.gp||this.fr%12===0)&&(this.gp=[[n.x,n.z],...t.path(n.x,n.z,e[0],e[1])]);let a=this.gp,o=0,c=this.t*1.6%.85;for(let l of this.guide){let h=.75+c+o*.85,f=!1;for(let d=0;d<a.length-1;d++){let g=a[d+1][0]-a[d][0],x=a[d+1][1]-a[d][1],u=Math.hypot(g,x);if(h<=u){l.position.set(a[d][0]+g*h/u,.06,a[d][1]+x*h/u),l.rotation.y=Math.atan2(-g,-x),f=!0;break}h-=u}l.visible=f,o++}}else for(let a of this.guide)a.visible=!1}uCam(t){let e=this.sim.player,n=this.w/this.h<.8,s=this.over?0:n?e.x*.92:e.x*.75,r=this.over?-2:n?e.z*.7-.2:e.z*.75-1.35,a=1-Math.exp(-t*4.5);this.focus.x+=(s-this.focus.x)*a,this.focus.z+=(r-this.focus.z)*a;let o=this.dist=(this.dist||this.base)+(this.base*this.zoom-(this.dist||this.base))*a,c=o,l=n?.98:.9;this.intro>0&&(this.intro=Math.max(0,this.intro-t/3.4));let h=this.intro>0?1-Math.pow(1-Math.min(1,this.intro*1.25),3):0,f=h*h*(3-2*h),d=l+(.24-l)*f;this.shake*=Math.exp(-t*8);let g=this.shake*Math.sin(this.t*60)*.1;this.cam.position.set(this.focus.x+g,Math.sin(d)*c+.5,this.focus.z+Math.cos(d)*c),this.cam.lookAt(this.focus.x+g,.5+f*3.2,this.focus.z),this.scene.fog.near=c+14,this.scene.fog.far=c+52;let x=Math.round(this.focus.x*2)/2,u=Math.round(this.focus.z*2)/2,p=this.sun.shadow.camera,m=Math.max(12,c*.58);this.sun.position.set(x-9,19,u+9),this.sun.target.position.set(x,0,u),Math.abs(p.right-m)>.5&&(p.left=p.bottom=-m,p.right=p.top=m,p.updateProjectionMatrix())}edge(){let t=this.sim,e=t.target();if(!e)return null;let[n,s]=this.project(e[0],.3,e[1]),r=34;if(n>r&&n<this.w-r&&s>90&&s<this.h-r)return null;let a=this.w/2,o=this.h/2,c=n-a,l=s-o,h=Math.min((a-r)/Math.abs(c||1),(l<0?o-130:o-110)/Math.abs(l||1));return[a+c*h,o+l*h,Math.atan2(l,c)]}project(t,e,n){return ic.set(t,e,n).project(this.cam),[(ic.x*.5+.5)*this.w,(-ic.y*.5+.5)*this.h,ic.z]}};Pa.prototype.portrait=function(i,t){let n=this.ps||(this.ps=(()=>{let x=new yi;x.environment=this.scene.environment,x.environmentIntensity=.3,x.add(new or("#fff","#e8cfa0",1.7));let u=new fs("#fff1d6",2.1);return u.position.set(-2,3,4),x.add(u),x})()),s=xr(t,i);s.rotation.y=-.25,n.add(s);let r=new Ge(24,1,.1,20);r.position.set(0,1.12,2.7),r.lookAt(0,.93,0);let a=new Ke(220,220,{samples:4}),o=new Pt;this.R.getClearColor(o);let c=this.R.getClearAlpha();this.R.setRenderTarget(a),this.R.setClearColor(0,0),this.R.clear(),this.R.render(n,r);let l=new Uint8Array(48400*4);this.R.readRenderTargetPixels(a,0,0,220,220,l),this.R.setRenderTarget(null),this.R.setClearColor(o,c),a.dispose(),n.remove(s);let h=document.createElement("canvas");h.width=h.height=220;let f=h.getContext("2d"),d=f.createImageData(220,220),g=this.lut||(this.lut=Uint8Array.from({length:256},(x,u)=>{let p=u/255;return Math.round(255*(p<=.0031308?p*12.92:1.055*Math.pow(p,1/2.4)-.055))}));for(let x=0;x<220;x++)for(let u=0;u<220;u++){let p=(x*220+u)*4,m=((219-x)*220+u)*4;for(let _=0;_<3;_++)d.data[m+_]=g[l[p+_]];d.data[m+3]=l[p+3]}return f.putImageData(d,0,0),h.toDataURL()};var sc=class{constructor(){this.on=!0,this.mus=!0,this.last={}}start(){if(this.x){this.x.state!=="running"&&this.x.resume?.().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(t)try{let e=this.x=new t;this.out=e.createDynamicsCompressor(),this.out.connect(e.destination),this.sfx=e.createGain(),this.sfx.gain.value=.55,this.sfx.connect(this.out),this.mg=e.createGain(),this.mg.gain.value=.16,this.mg.connect(this.out);let n=this.nb=e.createBuffer(1,e.sampleRate,e.sampleRate),s=n.getChannelData(0);for(let o=0;o<s.length;o++)s[o]=Math.random()*2-1;let r=e.createBufferSource();r.buffer=n,r.loop=!0;let a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=5200,a.Q.value=.6,this.siz=e.createGain(),this.siz.gain.value=0,r.connect(a).connect(this.siz).connect(this.sfx),r.start(),this.nextN=e.currentTime+.1,this.st=0}catch{this.x=null}}sizzle(t){this.x&&this.siz.gain.setTargetAtTime(this.on?t:0,this.x.currentTime,.12)}tone(t,e,n={}){let s=this.x;if(!s)return;let r=(n.at||s.currentTime)+(n.dl||0),a=s.createGain(),o=s.createOscillator();o.type=n.w||"sine",o.frequency.setValueAtTime(t,r),n.to&&o.frequency.exponentialRampToValueAtTime(n.to,r+e),a.gain.setValueAtTime(0,r),a.gain.linearRampToValueAtTime(n.v??.3,r+.006),a.gain.exponentialRampToValueAtTime(8e-4,r+e),o.connect(a).connect(n.bus||this.sfx),o.start(r),o.stop(r+e+.02)}noise(t,e,n={}){let s=this.x;if(!s)return;let r=n.at||s.currentTime,a=s.createBufferSource(),o=s.createBiquadFilter(),c=s.createGain();a.buffer=this.nb,o.type=n.t||"bandpass",o.frequency.setValueAtTime(e,r),n.to&&o.frequency.exponentialRampToValueAtTime(n.to,r+t),o.Q.value=n.q||1,c.gain.setValueAtTime(n.v||.3,r),c.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(o).connect(c).connect(n.bus||this.sfx),a.start(r,Math.random()*.5,t+.02)}play(t,e=0){if(!this.on||!this.x||this.x.state!=="running")return;let n=this.x.currentTime;if(!(n-(this.last[t]||0)<.045)){if(this.last[t]=n,t==="take"&&this.tone(420*Math.pow(1.06,e),.1,{v:.22,to:640*Math.pow(1.06,e)}),t==="drop"&&this.tone(560,.1,{v:.2,to:330}),t==="cut"&&this.noise(.09,3800,{v:.22,to:7e3,q:2}),t==="wrap"&&(this.noise(.14,1500,{v:.22,to:600}),this.tone(520,.1,{v:.14,dl:.06,to:780})),t==="pay"){let s=880*Math.pow(1.0595,Math.min(12,e));this.tone(s,.16,{v:.16,w:"triangle"}),this.tone(s*1.5,.3,{v:.16,w:"triangle",dl:.06})}if(t==="cash")for(let s=0;s<5;s++)this.tone(1100+s*170,.13,{v:.13,w:"triangle",dl:s*.04});t==="tick"&&this.tone(720+e*500,.05,{v:.1,w:"triangle"}),t==="build"&&([392,494,587,784].forEach((s,r)=>this.tone(s,.3,{v:.2,w:"triangle",dl:r*.07})),this.noise(.25,300,{v:.4,t:"lowpass"})),t==="win"&&[523,659,784,1047,1319].forEach((s,r)=>this.tone(s,.4,{v:.18,w:"triangle",dl:r*.09})),t==="gold"&&[988,1319,1568].forEach((s,r)=>this.tone(s,.35,{v:.13,dl:r*.07})),t==="lost"&&(this.tone(330,.2,{v:.16,w:"triangle",to:247}),this.tone(247,.3,{v:.16,w:"triangle",dl:.16,to:185})),t==="ui"&&this.tone(620,.07,{v:.16,to:820}),t==="no"&&this.tone(200,.14,{v:.18,w:"triangle",to:150}),t==="horn"&&(this.tone(466,.13,{v:.14,w:"square"}),this.tone(466,.2,{v:.14,w:"square",dl:.19})),t==="clean"&&(this.noise(.1,2600,{v:.15,to:4200}),this.tone(1318,.15,{v:.1,w:"triangle",dl:.05}))}}music(t){let e=this.x;if(!e||e.state!=="running")return;if(!this.mus){this.nextN=e.currentTime+.1;return}this.nextN<e.currentTime-.5&&(this.nextN=e.currentTime+.05);let n=(t?60/126:60/104)/2,s=[0,1,4,5,7,8,10,12],r=o=>146.83*Math.pow(2,o/12),a=this.mg;for(;this.nextN<e.currentTime+.15;){let o=this.st%8,c=(this.st/8|0)%8,l=this.nextN;(o===0||o===4)&&this.tone(125,.2,{at:l,to:62,v:.75,bus:a}),(o===1||o===3||o===6)&&this.noise(.05,2300,{at:l,v:.5,bus:a,q:1.5}),o===7&&c%2&&this.noise(.04,3e3,{at:l,v:.35,bus:a});let h=[0,0,5,5,0,0,1,0][c];(o===0||o===3||o===5)&&this.tone(r(h)/2*(o===5?1.5:1),.3,{at:l,v:.5,w:"triangle",bus:a});let f=[[4,,3,,2,,1,2],[0,,,2,,1,0],[3,,4,5,4,,3],[5,,4,3,,2,,],[7,,5,,4,,5,4],[3,,2,,1,,2],[1,,2,3,2,,1],[0,,,,,,,]][c][o];f!==void 0&&(this.st>>6)%3!==2&&(this.tone(r(s[f])*2,.28,{at:l,v:.26,w:"triangle",bus:a}),this.tone(r(s[f])*4,.12,{at:l,v:.06,bus:a})),this.st++,this.nextN+=o%2?n*.94:n*1.06}}pause(){this.x?.suspend?.().catch(()=>{})}};var Gt=i=>document.querySelector(i),gu="donerci-telasi-kayit-1",Da="donerci-telasi-ayar-1";try{for(let i of["kayit","ayar","meta"]){let t=`donusta-${i}-1`,e=`donerci-telasi-${i}-1`,n=localStorage.getItem(t);n!==null&&(localStorage.getItem(e)===null&&localStorage.setItem(e,n),localStorage.removeItem(t))}}catch{}var xu=i=>{try{return JSON.parse(localStorage.getItem(i))}catch{return null}},Sr=(i,t)=>{try{let e=JSON.stringify(t);return localStorage.setItem(i,e),window.__yerel?.yaz(i,e),!0}catch{return!1}},cp="donerci-telasi-meta-1",Bt=Object.assign({yildiz:{},rekor:{},dayan:0,gun:null,gunSay:0,kiyafet:"klasik",gordu:["klasik"]},xu(cp)),hc=()=>Sr(cp,Bt);(!Array.isArray(Bt.gordu)||typeof Bt.yildiz!="object")&&Object.assign(Bt,{gordu:["klasik"],yildiz:{}});var hp={};for(let i of ji){let t=new Image;t.src=`m/${i.k}.webp`,t.onload=()=>hp[i.k]=t}var jd=()=>Qi.find(i=>i.id===Bt.kiyafet)||Qi[0],he=Object.assign({ses:!0,muzik:!0,titresim:!0,grafik:"auto",ad:""},xu(Da));he.ad==="D\xF6n Usta"&&(he.ad="");var Ai=xu(gu);Ai&&(Ai.v!==1||!Array.isArray(Ai.own))&&(Ai=null);var zt=new sc;zt.on=he.ses;zt.mus=he.muzik;var qn=null,Zt=null,Pn=0,rt=new Zn(Ai),on=!1,xn=!1,ue=null;function an(i="LIGHT"){if(!he.titresim)return;let t=window.Capacitor?.Plugins?.Haptics;if(t){t.impact({style:i}).catch(()=>{});return}navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(i==="LIGHT"?8:i==="MEDIUM"?18:35)}var up={l:[],pool:[],add(i,t,e,n,s){if(this.l.length>14)return;let r=this.pool.pop()||document.createElement("div");r.className="fl "+s,r.textContent=i,Gt("#floats").append(r),this.l.push({e:r,x:t,y:e,z:n,t:0})},clear(){for(let i of this.l)i.e.remove(),this.pool.push(i.e);this.l=[]},up(i,t){this.l=this.l.filter(e=>{if(e.t+=i,e.t>1.1)return e.e.remove(),this.pool.push(e.e),!1;let[n,s]=t.project(e.x,e.y+e.t*.9,e.z),r=Math.min(1,e.t*7);return e.e.style.transform=`translate(${n.toFixed(1)}px,${s.toFixed(1)}px) translate(-50%,-50%) scale(${(r*(1+.25*Math.sin(r*3.14))).toFixed(2)})`,e.e.style.opacity=e.t>.8?(1.1-e.t)/.3:1,!0})}},Rt=new Pa(Gt("#c"),rt,{floats:up,name:()=>he.ad||"D\xF6nerci",outfit:()=>[jd().id,jd().l],sticker:i=>hp[i]});Rt.over=!0;Rt.zoom=1;var Yn=he.grafik==="auto"?2:+he.grafik;Rt.quality(Yn);var me={id:null,x0:0,y0:0,x:0,y:0},un={},Xn=new Map,cc=0,wr=Gt("#c"),uc=Gt("#joy"),fp=Gt("#joy i"),vs=52;wr.addEventListener("pointerdown",i=>{if(zt.start(),!(!on||xn)){if(Xn.set(i.pointerId,[i.clientX,i.clientY]),Xn.size===2){let t=[...Xn.values()];cc=Math.hypot(t[0][0]-t[1][0],t[0][1]-t[1][1]),Ua();return}if(me.id===null){me.id=i.pointerId,me.x0=i.clientX,me.y0=i.clientY,me.x=me.y=0;try{wr.setPointerCapture(i.pointerId)}catch{}uc.style.transform=`translate(${i.clientX}px,${i.clientY}px)`,fp.style.transform="",uc.classList.add("on"),Gt("#hint").classList.remove("on")}}});wr.addEventListener("pointermove",i=>{if(Xn.has(i.pointerId)&&Xn.set(i.pointerId,[i.clientX,i.clientY]),Xn.size===2){let s=[...Xn.values()],r=Math.hypot(s[0][0]-s[1][0],s[0][1]-s[1][1]);cc>0&&r>0&&dp(Rt.zoom*cc/r),cc=r;return}if(i.pointerId!==me.id)return;let t=i.clientX-me.x0,e=i.clientY-me.y0,n=Math.hypot(t,e);n>vs&&(me.x0+=t*(1-vs/n),me.y0+=e*(1-vs/n),t*=vs/n,e*=vs/n,uc.style.transform=`translate(${me.x0}px,${me.y0}px)`),me.x=t/vs,me.y=e/vs,Math.hypot(me.x,me.y)<.12&&(me.x=me.y=0),fp.style.transform=`translate(${t}px,${e}px)`});function Ua(){me.id=null,me.x=me.y=0,uc.classList.remove("on")}for(let i of["pointerup","pointercancel","lostpointercapture"])wr.addEventListener(i,t=>{Xn.delete(t.pointerId),t.pointerId===me.id&&Ua()});var dp=i=>Rt.zoom=Math.max(.65,Math.min(1.35,i));addEventListener("wheel",i=>{on&&!ue&&dp(Rt.zoom*Math.exp(i.deltaY*.0012))},{passive:!0});addEventListener("keydown",i=>{i.target.tagName!=="INPUT"&&(un[i.code]=1,(i.code.startsWith("Arrow")||i.code==="Space")&&i.preventDefault(),!i.repeat&&(i.code==="Escape"&&on&&(["hire","donus","sonuc"].includes(ue)||(ue?hn():fi("ayar"))),i.code==="KeyU"&&on&&!ue&&!Zt&&rt.step>=5&&fi("gelistir"),Gt("#hint").classList.remove("on")))});addEventListener("keyup",i=>{un[i.code]=0});addEventListener("blur",()=>{for(let i in un)un[i]=0;Xn.clear(),Ua()});document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("contextmenu",i=>i.preventDefault());function Sy(){let i=(un.KeyD||un.ArrowRight?1:0)-(un.KeyA||un.ArrowLeft?1:0),t=(un.KeyS||un.ArrowDown?1:0)-(un.KeyW||un.ArrowUp?1:0);if(i||t){let e=Math.hypot(i,t);rt.input={x:i/e,z:t/e}}else rt.input={x:me.x,z:me.y}}addEventListener("resize",()=>Rt.resize());addEventListener("orientationchange",()=>setTimeout(()=>Rt.resize(),250));var Wn=(i,t)=>{i._t!==t&&(i._t=t,i.textContent=t)},In=(i,t,e)=>{i["_"+t]!==e&&(i["_"+t]=e,i.classList.toggle(t,e))},oe={para:Gt("#para b"),seri:Gt("#seri"),seriN:Gt("#seri b"),gorev:Gt("#gorev"),gT:Gt("#gorev .t"),gB:Gt("#gorev .bar i"),gN:Gt("#gorev .n"),gel:Gt("#bGel"),paket:Gt("#paket"),pT:Gt("#paket b"),sube:Gt("#bSube"),oyna:Gt("#bOyna"),yon:Gt("#yon"),sure:Gt("#sure b"),can:Gt("#can"),em:Gt("#gorev .bar em")},Ms=rt.money,wy=["D\xF6ner oca\u011F\u0131na git, eti kes","Eti tezg\xE2ha g\xF6t\xFCr, d\xFCr\xFCm\xFC sar","D\xFCr\xFCm\xFC kasaya b\u0131rak","Kasadaki paray\u0131 topla","Para biriktir, ilk masan\u0131 a\xE7"],Ty={serve:i=>`${i} m\xFC\u015Fteriye servis yap`,combo:i=>`Art arda ${i} m\xFC\u015Fteriyi bekletme`,clean:i=>`${i} masa temizle`,gold:i=>`Nar gibi d\xF6nerden ${i} dilim kes`,paket:i=>`${i} paket sipari\u015Fi yeti\u015Ftir`},pu=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`;function Ay(){let i=Zt.r,t=Zt.t,e=rt.score,n=t.filter(s=>e>=s).length;Wn(oe.gT,`${Ki[i.k].t} ${i.k==="earn"?ye(e)+" \u20BA":e}`),Wn(oe.gN,"\u2605".repeat(n)+"\u2606".repeat(3-n)),oe.gB.style.transform=`scaleX(${Math.min(1,e/t[2])})`,In(oe.gorev,"done",!1),Zt.em!==t&&(Zt.em=t,oe.em.innerHTML=t.slice(0,2).map(s=>`<s style="left:${s/t[2]*100}%"></s>`).join("")),n>Zt.st&&(Zt.st=n,zt.play("win"),an("MEDIUM"),rn(["","\u0130lk y\u0131ld\u0131z","\u0130kinci y\u0131ld\u0131z","\xDC\xE7 y\u0131ld\u0131z"][n],n===3?"Usta i\u015Fi. Daha da y\xFCkse\u011Fe \xE7\u0131kabilirsin":"S\u0131radaki: "+ye(t[n]),"sari")),Wn(oe.sure,i.dur?pu(Math.ceil(rt.left)):pu(rt.t)),oe.can.hidden=!i.can,i.can&&Wn(oe.can,"\u2665".repeat(rt.lives)+"\u2661".repeat(i.can-rt.lives)),In(oe.sure.parentNode,"az",!!i.dur&&rt.left<15),i.dur&&rt.left<10&&Math.ceil(rt.left)!==Zt.sec&&(Zt.sec=Math.ceil(rt.left),zt.play("tick",1))}var hu=0;function Ey(i){document.body.classList.toggle("ch",!!Zt);let t=on&&!xn&&!Pn?Rt.edge():null;In(oe.yon,"on",!!t),t&&(oe.yon.style.transform=`translate(${t[0].toFixed(0)}px,${t[1].toFixed(0)}px) rotate(${t[2].toFixed(2)}rad)`),In(oe.oyna,"on",!Zt&&rt.step>=5),Zt?Ay():oe.em.firstChild&&(oe.em.innerHTML="");let e=Math.floor(rt.money+.001);if(Ms+=(e-Ms)*Math.min(1,i*14),Math.abs(Ms-e)<1&&(Ms=e),Wn(oe.para,ye(Ms)),In(oe.seri,"on",rt.combo>=3),rt.combo>=3&&Wn(oe.seriN,String(rt.combo)),!Zt&&rt.step<5){Wn(oe.gT,wy[rt.step]);let r=rt.step/5,a=`${rt.step+1}/5`;if(rt.step===4){let o=As[0];r=Math.min(1,(rt.money+(rt.paid.t0||0))/rt.padCost(o))}Wn(oe.gN,a),oe.gB.style.transform=`scaleX(${r})`,In(oe.gorev,"done",!1)}else if(!Zt){let r=rt.mission;if(r){if(r.done&&!xn&&on){if((hu+=i)>5){hu=0,pp();return}}else hu=0;Wn(oe.gT,r.done?"G\xF6rev tamam, \xF6d\xFCl\xFCn\xFC al":Ty[r.k](r.goal)),Wn(oe.gN,r.done?"+"+ye(r.prize):`${r.cur}/${r.goal}`),oe.gB.style.transform=`scaleX(${r.cur/r.goal})`,In(oe.gorev,"done",!!r.done)}}let n=rt.paket,s=rt.has("paket")&&n.on&&n.ready;In(oe.paket,"on",s),s&&Wn(oe.pT,Math.ceil(n.t)+" sn"),In(oe.gel,"on",!Zt&&rt.step>=5),In(oe.gel,"hot",Ir.some(r=>rt.up[r.id]<r.max&&rt.money>=rt.upCost(r))),In(oe.sube,"on",!Zt&&rt.complete)}var Qd;function rn(i,t="",e="",n=""){let s=Gt("#toast");s.className=e+(n?" res":""),s.innerHTML=(n?`<img src="m/${n}.webp" alt="">`:"")+"<b></b><span></span>",s.querySelector("b").textContent=i,s.lastChild.textContent=t,s.offsetWidth,s.classList.add("on"),clearTimeout(Qd),Qd=setTimeout(()=>s.classList.remove("on"),2600)}var pp=()=>{rt.mission?.done&&(rt.claim(),zt.play("cash"),an("MEDIUM"),_u())},tp=["#ffd21f","#ff6a1a","#2742c4","#ffffff","#3fb6a8"];function _u(){for(let i of rt.ev)switch(i.k){case"move":Rt.move(i),i.to==="p"?(zt.play("take",rt.player.bag.length),an()):i.from==="p"&&(zt.play("drop"),an());break;case"cut":{let t=Rt.eq["spit"+i.i];if(t){let e=t.g.position.x-.36;Rt.burst(e+.25,1.35,t.g.position.z+.4,i.me?5:2,i.gold?["#ffd21f","#fff0a0","#e39a45"]:["#a8571f","#dd9a4c","#e8b06a"],{v:.9,up:1.6,s:.035})}i.me&&zt.play("cut");break}case"wrap":i.me&&(zt.play("wrap"),an());break;case"swap":break;case"over":Iy();break;case"regular":{let t=ji.find(n=>n.k===i.reg),e=rt.reg[i.reg]||0;rn(t.ad+" geldi",e?t.t:"\u0130lk ziyareti. "+t.t,"",i.reg),zt.play("gold");break}case"heart":{let t=ji.find(e=>e.k===i.reg);rn(t.ad+(i.l===1?" ile tan\u0131\u015Ft\u0131n":`, ${i.l}. kalp`),`+${ye(i.g)} \u20BA, t\xFCm kazanc\u0131n %1 artt\u0131`,"sari",i.reg),zt.play("win"),an("HEAVY");break}case"pay":Rt.float("+"+ye(i.n)+" \u20BA",i.x+.5,1.5,i.z,i.vip?"vip":""),Rt.emoji("heart",i.uid),Math.abs(rt.player.x-i.x)<9&&zt.play("pay",i.combo),Rt.burst(1.75,.4,-2.5,3,["#7fce8f","#d9f3dd"],{v:.7,up:2}),i.vip&&rn("Gurme memnun kald\u0131","Hesab\u0131 \xFC\xE7 kat\u0131 \xF6dedi","sari");break;case"collect":if(i.n>0){Rt.float("+"+ye(i.n)+" \u20BA",i.x,1.4,i.z,"big"),zt.play("cash"),an("MEDIUM");for(let t=0;t<Math.min(10,2+i.n/20/rt.mult);t++)Rt.fly.push({type:"cash",a:[i.x+(Math.random()-.5)*.4,.2,i.z],to:"p",t:-t*.12,d:.3,k:"x",spin:1})}break;case"clean":i.n&&Rt.float("+"+ye(i.n),i.x,1.2,i.z),i.me&&(zt.play("clean"),an()),Rt.burst(i.x,.8,i.z,5,["#fff","#bfe6fb"],{v:.9,up:1.5,s:.035});break;case"build":Rt.syncOwn(),Rt.burst(i.x,.6,i.z,34,tp,{v:3,up:5.5,s:.07,l:1.2}),zt.play("build"),an("HEAVY"),Rt.shake=1,i.staff||rn(i.name+" haz\u0131r",{fridge:"Art\u0131k ayran da sat\u0131yorsun",fryer:"Patates sipari\u015Fleri ba\u015Fl\u0131yor",paket:"Kurye gelince sipari\u015Fi pencereye g\xF6t\xFCr",garden:"\u0130ki masayla a\xE7\u0131ld\u0131, yenilerini ekleyebilirsin",spit1:"Art\u0131k iki ocak birden d\xF6n\xFCyor"}[i.id]||""),_n();break;case"hired":zt.play("win"),_n();break;case"refund":Rt.float("+"+ye(i.n)+" \u20BA",rt.player.x,1.8,rt.player.z,"big");break;case"gold":rn("Nar gibi k\u0131zard\u0131","\u015Eimdi kesersen iki kat et al\u0131rs\u0131n","turuncu"),zt.play("gold");break;case"lost":Rt.emoji("angry",i.uid),zt.play("lost");break;case"rush":rn("\xD6\u011Fle aras\u0131","Kalabal\u0131k geliyor, haz\u0131r ol","turuncu"),zt.play("gold"),document.body.classList.add("rush");break;case"rushEnd":document.body.classList.remove("rush");break;case"rider":rn("Paket sipari\u015Fi","Kurye soldaki pencereye geliyor"),zt.play("horn");break;case"paket":Rt.float("+"+ye(i.n)+" \u20BA",-4.3,1.6,.1,"big"),zt.play("win"),an("HEAVY"),Rt.burst(-4.3,1,.1,18,tp,{v:2,up:4});break;case"paketLost":rn("Kurye bekleyemedi","Bir sonrakine yeti\u015Firsin");break;case"missionDone":zt.play("win"),an("MEDIUM");break;case"step":i.step>=5&&rn("D\xFCkk\xE2n art\u0131k senin","Yerdeki alanlarda b\xFCy\xFCt, Modlar'dan meydan oku","sari"),zt.play("gold"),_n();break;case"complete":rn("D\xFCkk\xE2n tamamland\u0131","Yeni \u015Fube a\xE7abilirsin","sari"),zt.play("win");break}rt.ev.length=0}function fi(i){ue=i,xn=!0,Ua(),Xn.clear(),pc(),Gt("#perde").classList.add("on"),zt.play("ui")}function hn(){ue=null,xn=!1,Gt("#perde").classList.remove("on"),zt.play("ui"),_n()}var at=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},Ry={hiz:"M13 4l-7 9h5l-2 7 8-10h-5z",tepsi:"M4 15h16M6 15a6 6 0 0112 0M12 6v2M3 19h18",ates:"M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-5 1-9z",el:"M5 17L16 6l3 3L8 20zM13 9l3 3",lezzet:"M12 4l2.4 5 5.6.7-4 3.9 1 5.4-5-2.7L7 19l1-5.4-4-3.9 5.6-.7z",nam:"M4 10v4h3l7 4V6l-7 4zM17 9a4 4 0 010 6",ekip:"M8 11a3 3 0 100-6 3 3 0 000 6zm8 0a3 3 0 100-6 3 3 0 000 6zM3 19c0-3 2-5 5-5s5 2 5 5m0-4c1-.7 2-1 3-1 3 0 5 2 5 5"};function pc(){let i=Gt("#panel");i.className=ue,i.replaceChildren();let t=(e,n=!0)=>{let s=at("header");if(ep[ue]&&!(Zt&&ue==="bolum")){let r=at("button","x geri");r.setAttribute("aria-label","Geri"),r.innerHTML='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',r.onclick=()=>vr(ep[ue]),s.append(r)}if(s.append(at("h2","",e)),n){let r=at("button","x");r.setAttribute("aria-label","Kapat"),r.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',r.onclick=()=>Zt?.son?dc():hn(),s.append(r)}i.append(s)};if(Dy(i,t),ue==="gelistir"){t("Geli\u015Ftir");let e=at("div","kasa");e.innerHTML=`<img src="${nc("cash")}" alt=""><b></b>`,e.lastChild.textContent=ye(rt.money),i.append(e);let n=at("div","liste");for(let s of Ir){let r=rt.up[s.id],a=r>=s.max,o=rt.upCost(s),c=at("div","kart");c.innerHTML=`<span class="ik"><svg viewBox="0 0 24 24"><path d="${Ry[s.id]}"/></svg></span><div class="yz"><b></b><small></small><span class="nok">${Array.from({length:s.max},(h,f)=>`<i${f<r?' class="d"':""}></i>`).join("")}</span></div>`,c.querySelector("b").textContent=s.name,c.querySelector("small").textContent=s.desc;let l=at("button","al"+(a?" son":rt.money<o?" yok":""),a?"Tam":ye(o)+" \u20BA");l.disabled=a,l.setAttribute("aria-label",s.name+(a?", son seviye":", "+o+" lira")),l.onclick=()=>{if(rt.upgrade(s.id)){zt.play("build"),an("MEDIUM"),_u();let h=n.scrollTop;pc(),Gt("#panel .liste").scrollTop=h,_n()}else zt.play("no"),l.classList.remove("hop"),l.offsetWidth,l.classList.add("hop")},c.append(l),n.append(c)}i.append(n)}if(ue==="hire"){let e=rt.pendingHire();if(!e)return hn();t(e.name+" se\xE7",!1);let n=e.id.replace(/\d$/,"");i.append(at("p","alt",Cy[n]));let s=at("div","aday");for(let r of rt._cand=rt._cand||rt.candidates()){let a=at("button","kisi "+r.t),o=at("img");o.alt="",o.src=Rt.portrait(Ra(n,r),n+r.g+r.l),a.append(o,at("b","",r.n),at("span","huy",Pr[r.t].name),at("small","",Pr[r.t].desc)),a.onclick=()=>{rt._cand=null,rt.hire(e.id,r),rn(r.n+" i\u015Fe ba\u015Flad\u0131",Pr[r.t].name,"sari"),hn()},s.append(a)}i.append(s)}if(ue==="ayar"){if(Zt){t("Mola"),i.append(at("p","alt",Ki[Zt.r.k].d(Zt.t[Math.min(2,Zt.st)])+"."));let d=at("footer"),g=at("button","ana","Devam et"),x=at("button","iki","Ba\u015Ftan ba\u015Fla"),u=at("button","sil","B\u0131rak, d\xFCkk\xE2na d\xF6n");g.onclick=hn,x.onclick=()=>Mr(Zt.r),u.onclick=dc,d.append(g,x,u),i.append(d);return}t("Mola");let e=at("div","liste"),n=(d,g)=>{let x=at("label","satir");return x.append(at("b","",d),g),e.append(x),x},s=(d,g)=>{let x=at("input","sw");return x.type="checkbox",x.checked=he[d],x.onchange=()=>{he[d]=x.checked,g?.(),Sr(Da,he),zt.play("ui")},x},r=at("input","ad");r.maxLength=18,r.value=he.ad||"D\xF6nerci Tela\u015F\u0131",r.setAttribute("enterkeyhint","done"),r.onchange=()=>{he.ad=yu(r.value),r.value=he.ad,Sr(Da,he),Rt.world.sign(he.ad)},r.onkeydown=d=>{d.key==="Enter"&&r.blur()},n("D\xFCkk\xE2n ad\u0131",r),n("Ses",s("ses",()=>zt.on=he.ses)),n("M\xFCzik",s("muzik",()=>zt.mus=he.muzik)),n("Titre\u015Fim",s("titresim"));let a=at("select");for(let[d,g]of[["auto","Otomatik"],["2","Y\xFCksek"],["1","Orta"],["0","D\xFC\u015F\xFCk"]]){let x=at("option","",g);x.value=d,a.append(x)}a.value=he.grafik,a.onchange=()=>{he.grafik=a.value,Yn=a.value==="auto"?2:+a.value,Rt.quality(Yn),Sr(Da,he)},n("G\xF6r\xFCnt\xFC",a);let o=at("div","ist");for(let[d,g]of[["Servis",ye(rt.served)],["Toplam kazan\xE7",ye(rt.earned)+" \u20BA"],["En uzun seri",String(rt.best)]]){let x=at("div");x.append(at("b","",g),at("small","",d)),o.append(x)}e.append(o),i.append(e);let c=at("footer"),l=at("button","ana","Devam et"),h=at("button","sil","Ba\u015Ftan ba\u015Fla"),f=at("p","linkler");for(let[d,g]of[["Gizlilik","gizlilik"],["Destek","destek"]]){let x=at("a","",d);x.href=`https://donercitelasi.denedik.co/${g}/`,x.target="_blank",x.rel="noopener",f.append(x)}l.onclick=hn,h.onclick=()=>{if(h.dataset.ok){try{localStorage.removeItem(gu)}catch{}mu(new Zn({reg:rt.reg})),hn(),gp()}else h.dataset.ok=1,h.textContent="Emin misin? D\xFCkk\xE2n s\u0131f\u0131rlan\u0131r, y\u0131ld\u0131zlar\u0131n kal\u0131r"},c.append(l,h,f),i.append(c)}if(ue==="branch"){let e=Va[(rt.branch+1)%Va.length];t(e.name+" seni bekliyor"),i.append(at("p","alt",`${e.rule||"Ba\u015Ftan ama daha b\xFCy\xFCk kazan\xE7la."} Geli\u015Ftirmelerin ve m\xFCdavimlerin seninle gelir, d\xFCkk\xE2n s\u0131f\u0131rdan kurulur, fiyatlar 2,4 kat\u0131na \xE7\u0131kar.`));let n=at("footer"),s=at("button","ana",e.name+" \u015Fubesini a\xE7"),r=at("button","sil","Biraz daha burada kalay\u0131m");s.onclick=()=>{mu(new Zn(rt.nextBranch())),hn(),rn(e.name+" \u015Fubesi",e.rule||"Hay\u0131rl\u0131 olsun","sari"),zt.play("win")},r.onclick=hn,n.append(s,r),i.append(n)}if(ue==="donus"){t("Ho\u015F geldin",!1),i.append(at("p","alt","Sen yokken ekip d\xFCkk\xE2n\u0131 a\xE7\u0131k tuttu."));let e=at("div","kasa buyuk");e.innerHTML=`<img src="${nc("cash")}" alt=""><b></b>`,e.lastChild.textContent="+"+ye(Na),i.append(e);let n=at("footer"),s=at("button","ana","Paray\u0131 al");s.onclick=()=>{rt.money+=Na,Na=0,zt.play("cash"),an("MEDIUM"),hn()},n.append(s),i.append(n)}}var Cy={cashier:"Kasada durur, sipari\u015Fleri senin yerine verir.",carver:"D\xF6neri keser, eti tezg\xE2ha kendisi g\xF6t\xFCr\xFCr.",wrapper:"D\xFCr\xFCm\xFC sarar, kasaya kendisi g\xF6t\xFCr\xFCr.",runner:"Et, d\xFCr\xFCm, patates ve ayran\u0131 s\xFCrekli ta\u015F\u0131r.",komi:"Masalar\u0131 toplar, bah\u015Fi\u015Fleri sana getirir.",manager:"Kasadaki paray\u0131 senin yerine toplar."},yu=i=>i.replace(/\s+/g," ").trim().slice(0,18)||"D\xF6nerci Tela\u015F\u0131",Na=0,ep={sinav:"oyna",gunluk:"oyna",dayan:"oyna",mudavim:"oyna",dolap:"oyna",bolum:"sinav"},Xe=null,vr=i=>{ue=i,pc(),zt.play("ui")},rc=i=>{let t=at("span","yil");t.setAttribute("aria-label",i+" y\u0131ld\u0131z");for(let e=0;e<3;e++)t.append(at("i",e<i?"d":"","\u2605"));return t},fc=()=>{let i=Er();return(!Bt.gun||Bt.gun.key!==i)&&(Bt.gun={key:i,best:0,st:0,n:0}),Bt.gun},ac=null,mp=()=>ac&&ac.gun===Er()?ac:ac=_c(),np=()=>Math.max(Math.round(150*(qn||rt).mult),Math.round((qn||rt).rate*45));function Mr(i){Zt||(_n(),qn=rt),(!i.seed||i.id==="dayan")&&(i={...i,seed:Math.random()*1e9|0}),rt=new Zn(null,ws(i.seed),i),Zt={r:i,t:Ts(i),st:0},br=0,Rt.reset(rt),Rt.quality(Yn),Rt.over=!1,ue=null,xn=!1,Gt("#perde").classList.remove("on"),document.body.classList.remove("rush"),Gt("#hint").classList.remove("on"),Pn=3,zt.start()}function dc(){if(!Zt)return hn();rt=qn,qn=null,Zt=null,Pn=0,Gt("#sayac").textContent="",Ms=rt.money,br=0,Rt.reset(rt),Rt.quality(Yn),hn()}function Iy(){let i=Zt.r,t=rt.score,e=yc(i,t),n=Zt.son={n:t,st:e,prize:0,rec:!1},s=0;if(typeof i.id=="number"&&(s=Math.max(0,e-(Bt.yildiz[i.id]||0)),s&&(Bt.yildiz[i.id]=e),t>(Bt.rekor[i.id]||0)&&(n.rec=!!Bt.rekor[i.id],Bt.rekor[i.id]=t)),i.id==="gun"){let r=fc();r.key===i.gun&&(r.n++||(Bt.gunSay++,n.prize+=np()),s=Math.max(0,e-r.st),r.st=Math.max(r.st,e),t>r.best&&(n.rec=r.best>0,r.best=t))}if(i.id==="dayan"){let r=Bt.dayan;s=Math.max(0,e-yc(i,r)),t>r&&(n.rec=r>0,Bt.dayan=t)}n.prize+=s*np(),qn.money+=n.prize,qn.earned+=n.prize,hc(),_n(),zt.play(e?"win":"lost"),an("HEAVY"),setTimeout(()=>{Zt?.son===n&&fi("sonuc")},700)}function ip(){let i=fc(),t=`D\xF6nerci Tela\u015F\u0131, g\xFCn\xFCn turu
${new Date().toLocaleDateString("tr-TR",{day:"numeric",month:"long"})}: ${Ki[mp().k].t.toLocaleLowerCase("tr")} ${ye(i.best)} ${"\u2B50".repeat(i.st)}`;if(window.__yerel)return window.__yerel.paylas(t);navigator.share?navigator.share({text:t}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>rn("Kopyaland\u0131","\u0130stedi\u011Fin yere yap\u0131\u015Ft\u0131r","sari"),()=>{})}var sp=0;function Py(i){if(!(Zt||!on||(sp+=i)<1)){sp=0;for(let t of Qi)if(!Bt.gordu.includes(t.id)){let[e,n]=t.ok(Bt,rt);if(e>=n){Bt.gordu.push(t.id),Bt.yeni=1,hc(),rn("Yeni k\u0131yafet",t.ad+", dolapta seni bekliyor","sari"),zt.play("win");return}}In(oe.oyna,"hot",!!Bt.yeni||!(Bt.gun&&Bt.gun.key===Er()&&Bt.gun.n))}}var rp={},Ly=(i,t)=>rp[t]||(rp[t]=Rt.portrait(i,t));function Dy(i,t){let e=o=>i.append(at("p","alt",o)),n=o=>{let c=at("div","liste "+(o||""));return i.append(c),c},s=(...o)=>{let c=at("footer");c.append(...o),i.append(c)},r=(o,c,l)=>{let h=at("button",o,c);return h.onclick=l,h},a=(o,c)=>{let l=Ts(o),h=at("div","hedef");l.forEach((f,d)=>{let g=at("div",c>=f?"d":"");g.append(rc(d+1),at("b","",ye(f))),h.append(g)}),i.append(h)};if(ue==="oyna"){t("Modlar");let o=n("modlar"),c=fc(),l=qn||rt,h=(d,g,x,u,p,m)=>{let _=at("button","mkart "+g);_.innerHTML=`<span class="ik"><svg viewBox="0 0 24 24"><path d="${x}"/></svg></span>`;let E=at("span","yz");E.append(at("b","",u),at("small","",p)),_.append(E),typeof m=="string"?_.append(at("span","dg",m)):m&&_.append(m),_.onclick=()=>vr(d),o.append(_)};h("gunluk","gunluk","M5 6h14v14H5zM5 10h14M9 3v4M15 3v4M12 13l1 2 2 .3-1.500 1.400.4 2-1.900-1-1.900 1 .4-2L9 15.300l2-.3z","G\xFCn\xFCn turu",c.n?`Bug\xFCnk\xFC en iyin ${ye(c.best)}`:"Bug\xFCn herkes ayn\u0131 turu oynuyor",c.n?rc(c.st):"Yeni"),h("sinav","sinav","M12 3l2.600 5.600 6 .7-4.500 4.100 1.300 6-5.400-3.100-5.400 3.100 1.300-6L3.400 9.300l6-.7z","Ustal\u0131k yolu","\xC7\u0131raktan efsaneye 30 s\u0131nav",`${Ga(Bt)}/90`),h("dayan","dayan","M12 20s-8-5-8-11a4.500 4.500 0 018-2.500A4.500 4.500 0 0120 9c0 6-8 11-8 11z","Dayan Usta","\xDC\xE7 can, bitmeyen kuyruk",Bt.dayan?`Rekor ${Bt.dayan}`:"Rekor yok"),h("mudavim","mudavim","M8 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM2 20c0-4 2.500-6 6-6s6 2 6 6M17 12s-3.500-2-3.500-4.200A1.900 1.900 0 0117 6.500a1.900 1.900 0 013.500 1.300C20.500 10 17 12 17 12z","M\xFCdavimler",l.regBonus?`Kazanc\u0131na %${Math.round(l.regBonus*100)} katk\u0131lar\u0131 var`:"D\xFCkk\xE2n\u0131na gelen 10 \xF6zel m\xFC\u015Fteri",`${Object.keys(l.reg).length}/10`);let f=Qi.filter(d=>Bt.gordu.includes(d.id)).length;h("dolap","dolap","M12 7a2 2 0 112-2c0 1.500-2 1.500-2 3.500L3 16v3h18v-3l-9-7.500","Dolap",Bt.yeni?"Yeni k\u0131yafetin var":"Ustan\u0131n k\u0131yafetleri",`${f}/${Qi.length}`)}if(ue==="gunluk"){let o=mp(),c=fc();t("G\xFCn\xFCn turu"),e(Ki[o.k].d(Ts(o)[0])+". \xDC\xE7 dakikan var.");let l=at("div","etki");for(let f of o.etki){let d=at("div");d.append(at("b","",Zi[f].ad),at("small","",Zi[f].d)),l.append(d)}i.append(l),a(o,c.best),e(c.n?`Bug\xFCnk\xFC en iyin ${ye(c.best)}. \u0130stedi\u011Fin kadar deneyebilirsin.`:"Bug\xFCn ilk oynay\u0131\u015F\u0131nda ayr\u0131ca para \xF6d\xFCl\xFC var."),e(`Toplam ${Bt.gunSay} g\xFCn oynad\u0131n. Ara versen de bu say\u0131 s\u0131f\u0131rlanmaz.`);let h=[r("ana",c.n?"Tekrar oyna":"Ba\u015Fla",()=>Mr(o))];c.n&&h.push(r("iki","Sonucu payla\u015F",ip)),s(...h)}if(ue==="sinav"){t("Ustal\u0131k yolu");let o=Ga(Bt);e(`${o} y\u0131ld\u0131z\u0131n var. Y\u0131ld\u0131z toplad\u0131k\xE7a yeni ku\u015Fak a\xE7\u0131l\u0131r.`);let c=n();Ba.forEach((l,h)=>{let f=o>=l.yildiz,d=at("div","kusak"+(f?"":" kilit")),g=at("div","kbas");g.append(at("b","",l.ad),at("span","",f?`${Ar.slice(h*6,h*6+6).reduce((u,p)=>u+(Bt.yildiz[p.id]||0),0)}/18`:`${l.yildiz} y\u0131ld\u0131zda a\xE7\u0131l\u0131r`)),d.append(g);let x=at("div","kutular");Ar.slice(h*6,h*6+6).forEach(u=>{let p=at("button","bol");p.disabled=!f,p.append(at("b","",String(u.id+1)),at("small","",u.ad),rc(Bt.yildiz[u.id]||0)),p.onclick=()=>{Xe=u,vr("bolum")},x.append(p)}),d.append(x),c.append(d)}),Xe&&c.children[Xe.kusak]?.scrollIntoView({block:"start"})}if(ue==="bolum"&&(t(`${Xe.id+1}. ${Xe.ad}`),e(Ki[Xe.k].d(Ts(Xe)[0])+"."+(Xe.dur?` S\xFCren ${pu(Xe.dur)}.`:"")+(Xe.ekip.length?" Kasada kasiyer var, gerisi sende.":Xe.k==="paket"?" Salon kapal\u0131, sadece paket \xE7al\u0131\u015F\u0131yorsun.":" Bu s\u0131navda tek ba\u015F\u0131nas\u0131n.")),a(Xe,Bt.rekor[Xe.id]||0),Bt.rekor[Xe.id]&&e("En iyin "+ye(Bt.rekor[Xe.id])+"."),s(r("ana","Ba\u015Fla",()=>Mr(Xe)))),ue==="dayan"&&(t("Dayan Usta"),e("Kuyruk gittik\xE7e h\u0131zlan\u0131r, sab\u0131r gittik\xE7e azal\u0131r. \xDC\xE7\xFCnc\xFC m\xFC\u015Fteri de ka\xE7arsa tur biter."),a(za,Bt.dayan),e(Bt.dayan?`Rekorun ${Bt.dayan} servis.`:"Hen\xFCz rekorun yok."),s(r("ana","Ba\u015Fla",()=>Mr(za)))),ue==="mudavim"){let o=qn||rt;t("M\xFCdavimler"),e("D\xFCkk\xE2n\u0131na u\u011Frad\u0131k\xE7a kalpleri dolar. Her kalp t\xFCm kazanc\u0131n\u0131 kal\u0131c\u0131 olarak %1 art\u0131r\u0131r.");let c=n("defter");for(let l of ji){let h=o.reg[l.k]||0,f=Uu(h),d=at("div","mus"+(h?"":" yok")),g=at("img");g.src=`m/${l.k}.webp`,g.alt="";let x=at("div","yz"),u=Ji[f],p=at("span","kalp");for(let m=0;m<5;m++)p.append(at("i",m<f?"d":"","\u2665"));x.append(at("b","",h?l.ad:"Hen\xFCz tan\u0131\u015Fmad\u0131n"),at("small","",h?l.t:"Kasiyerin olunca kendili\u011Finden u\u011Frar."),p),d.append(g,x,at("span","dg",h?u?`${h}/${u}`:`${h}`:"?")),c.append(d)}}if(ue==="dolap"){Bt.yeni=0,hc(),t("Dolap");let o=n("dolapl"),c=qn||rt;for(let l of Qi){let[h,f]=l.ok(Bt,c),d=Bt.gordu.includes(l.id)||h>=f,g=at("button","kiy"+(d?"":" kilit")+(Bt.kiyafet===l.id?" sec":"")),x=at("img");x.alt="",x.src=Ly({...Ea,...l.l},"usta-"+l.id),g.append(x,at("b","",l.ad),at("small","",d?Bt.kiyafet===l.id?"\xDCst\xFCnde":"Giy":`${l.s} (${Math.min(h,f)}/${f})`)),g.disabled=!d,g.onclick=()=>{Bt.kiyafet=l.id,hc(),Rt.dress(),an();let u=o.scrollTop;vr("dolap"),Gt("#panel .liste").scrollTop=u},o.append(g)}}if(ue==="sonuc"){let o=Zt.r,c=Zt.son,l=Zt.t;t(["Az kald\u0131","Eline sa\u011Fl\u0131k","Usta i\u015Fi","Kusursuz"][c.st],!1);let h=rc(c.st);h.classList.add("buyuk"),i.append(h);let f=at("div","skor");f.append(at("b","",ye(c.n)+(o.k==="earn"?" \u20BA":"")),at("small","",Ki[o.k].t+(c.rec?", yeni rekorun":""))),i.append(f),c.st<3&&e(`${["\u0130lk","\u0130kinci","\xDC\xE7\xFCnc\xFC"][c.st]} y\u0131ld\u0131z i\xE7in ${ye(l[c.st])} gerekiyor.`),c.prize&&e(`D\xFCkk\xE2n\u0131n\u0131n kasas\u0131na ${ye(c.prize)} \u20BA \xF6d\xFCl eklendi.`);let d=typeof o.id=="number"&&Ar[o.id+1],g=d&&c.st>0&&Ga(Bt)>=Ba[d.kusak].yildiz,x=[];g&&x.push(r("ana","S\u0131radaki s\u0131nav",()=>{Xe=d,vr("bolum")})),x.push(r(g?"iki":"ana","Tekrar dene",()=>Mr(o))),o.id==="gun"&&x.push(r("iki","Sonucu payla\u015F",ip)),x.push(r("sil","D\xFCkk\xE2na d\xF6n",dc)),s(...x)}}function mu(i){rt=i,Ms=i.money,document.body.classList.remove("rush"),Rt.reset(i),Rt.quality(Yn),Rt.over=!1,i.branch&&(Rt.intro=1),_n()}function _n(){if(!on)return;let i=(qn||rt).save();i.at=Date.now(),Sr(gu,i)}Gt("#bGel").onclick=()=>fi("gelistir");Gt("#bAyar").onclick=()=>fi("ayar");Gt("#bSube").onclick=()=>fi("branch");Gt("#bOyna").onclick=()=>fi("oyna");Gt("#gorev").onclick=pp;Gt("#perde").addEventListener("pointerdown",i=>{i.target.id==="perde"&&!["hire","donus","sonuc"].includes(ue)&&(Zt?.son?dc():hn())});var gp=()=>{Gt("#hint span").textContent=matchMedia("(pointer:fine)").matches?"Y\xFCr\xFCmek i\xE7in ok tu\u015Flar\u0131 ya da fareyle s\xFCr\xFCkle":"Y\xFCr\xFCmek i\xE7in parma\u011F\u0131n\u0131 s\xFCr\xFCkle",Gt("#hint").classList.add("on")};Gt("#coin").src=nc("cash");var Xi=Gt("#isim");Xi.value=he.ad;Ai&&(Gt("#basla").textContent="D\xFCkk\xE2na d\xF6n",Gt("#adsor").hidden=!!he.ad);Xi.oninput=()=>Rt.world.sign(Xi.value.trim()?yu(Xi.value):"D\xF6nerci");Xi.onkeydown=i=>{i.key==="Enter"&&(Xi.blur(),Gt("#basla").click())};Gt("#basla").onclick=()=>{if(!on){if(zt.start(),zt.play("ui"),he.ad=yu(Xi.value||he.ad||""),Sr(Da,he),Rt.world.sign(he.ad),on=!0,Rt.over=!1,Rt.zoom=1,document.body.classList.add("oyun"),Xi.blur(),Ai?.at){let i=(Date.now()-Ai.at)/1e3;Na=i>120?rt.offline(i):0,Na>=20&&fi("donus")}Ai||gp(),_n()}};document.addEventListener("visibilitychange",()=>{if(document.hidden){_n(),zt.pause(),Ua(),Xn.clear();for(let i in un)un[i]=0}else La=0,zt.x&&zt.start()});addEventListener("pagehide",_n);addEventListener("pointerup",()=>zt.start(),{passive:!0});wr.addEventListener("webglcontextlost",i=>{i.preventDefault(),_n()});wr.addEventListener("webglcontextrestored",()=>{Rt.env=null,Rt.ps=null,Rt.reset(rt),Rt.quality(Yn)});var La=0,br=0,ap=0,uu=0,fu=0,oc=0,lc=0,op=!1,du=1/60;function xp(i){if(Pn>0&&!xn){let e=Math.ceil(Pn);Pn-=i;let n=Math.max(0,Math.ceil(Pn)),s=Gt("#sayac");e!==Zt.cn&&(Zt.cn=e,s.textContent=e,s.classList.remove("v"),s.offsetWidth,s.classList.add("v"),zt.play("tick",0)),Pn<=0&&(Pn=0,s.textContent="Haydi!",s.classList.remove("v"),s.offsetWidth,s.classList.add("v"),zt.play("gold"),setTimeout(()=>{Pn||(s.textContent="")},700))}if(Py(i),on&&!xn&&!Pn){for(Sy(),br=Math.min(br+i,.1);br>=du;)rt.update(du),br-=du;_u(),(ap+=i)>6&&(ap=0,_n()),!ue&&rt.pendingHire()&&!Rt.grow.length&&fi("hire")}else on||(rt.input={x:0,z:0});let t=rt.player.act;zt.sizzle(on&&!xn?t==="carve"?.07:.012:0),on&&!xn&&zt.music(rt.rush>0||!!Zt),Rt.frame(xn?Math.min(i,1e-4):i),up.up(i,Rt),Ey(i)}function _p(i){if(requestAnimationFrame(_p),!La){La=i;return}let t=Math.min(.1,(i-La)/1e3);if(La=i,!(document.hidden||window.__dur)&&(xp(t),he.grafik==="auto"&&on&&!xn&&!op&&(fu++,oc+=t,oc>2.5))){let e=fu/oc;fu=oc=0,lc?(e<lc*1.12&&(op=!0,Rt.quality(++Yn)),lc=0):e<46&&e>9&&Yn>0?++uu>=2&&(uu=0,lc=e,Rt.quality(--Yn)):uu=0}}var lp=()=>{Rt.world.sign(he.ad||"D\xF6nerci"),Rt.reset(rt),Rt.quality(Yn),Rt.over=!0,document.body.classList.add("hazir"),requestAnimationFrame(_p)};Promise.race([Promise.all(["600","800","900"].map(i=>document.fonts.load(`${i} 20px Poppins`,"A\u011E\u0130\u015E\u015F\u011F\u0131\u20BA"))),new Promise(i=>setTimeout(i,2500))]).then(lp,lp);window.__oyun={get ch(){return Zt},get count(){return Pn},meta:Bt,startCh:Mr,LEVELS:Ar,ENDLESS:za,daily:_c,go:vr,Bot:bs,rngOf:ws,draw:pc,joy:me,get sheet(){return ue},get paused(){return xn},get sim(){return rt},view:Rt,tick:xp,open:fi,close:hn,start:mu,Sim:Zn};})();
