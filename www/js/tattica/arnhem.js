// Arnhem, 17-26 settembre 1944. Fiumi, canali, strade e paesi stanno alle coordinate vere; a nord, dove i fiumi sono vicini, la scala è più larga
import {campo} from './campo.js';
const LON=[5.29,6.19],LAT=[[52.085,0],[51.98,.135],[51.845,.345],[51.76,.475],[51.615,.655],[51.505,.78],[51.44,.855],[51.20,1]];
const proietta=G=>([lo,la])=>{let k=1;while(k<LAT.length-1&&la<LAT[k][0])k++;const [a,p]=LAT[k-1],[b,q]=LAT[k];return[(lo-LON[0])/(LON[1]-LON[0])*G.W,(p+(a-la)/(a-b)*(q-p))*G.H]};
const c={nee:[5.446,51.225],val:[5.446,51.345],ein:[5.45,51.44],son:[5.49,51.52],oed:[5.46,51.565],veg:[5.55,51.63],ude:[5.63,51.68],gra:[5.735,51.75],gr2:[5.72,51.785],nij:[5.86,51.832],len:[5.865,51.868],els:[5.855,51.918],arn:[5.915,51.99],mal:[5.90,51.952],oos:[5.80,51.993],dri:[5.80,51.945],wol:[5.775,52.015],ren:[5.71,51.985],ede:[5.67,52.045],dee:[5.89,52.065],gro:[5.95,51.785],kle:[6.14,51.79],gen:[5.985,51.70],box:[5.94,51.645],hel:[5.66,51.475],deu:[5.79,51.465],bes:[5.385,51.525],ber:[5.385,51.485],bxt:[5.33,51.59],hos:[5.31,51.69],tie:[5.45,51.90],zev:[6.08,51.94],wes:[5.99,51.975],hui:[5.945,51.935],osc:[5.53,51.765],wee:[5.71,51.255],ove:[5.95,51.56],wag:[5.60,51.985],doe:[6.15,51.99],dru:[5.60,51.875]};
const V=(...k)=>k.map(x=>typeof x==='string'?c[x]:x);
const MOSA=[[6.21,51.44],[6.10,51.50],[6.02,51.57],[5.99,51.635],[5.985,51.675],[5.93,51.725],[5.85,51.755],[5.74,51.768],[5.66,51.795],[5.55,51.815],[5.42,51.815],[5.28,51.755]];
const WAAL=[[6.21,51.84],[6.10,51.852],[6.02,51.872],[5.95,51.862],[5.87,51.850],[5.79,51.858],[5.70,51.882],[5.60,51.898],[5.50,51.885],[5.42,51.875],[5.28,51.825]];
const RENO=[[6.02,51.872],[6.01,51.915],[5.965,51.955],[5.90,51.969],[5.85,51.966],[5.80,51.970],[5.73,51.962],[5.65,51.96],[5.54,51.952],[5.42,51.965],[5.28,51.972]];
const YSSEL=[[5.965,51.955],[6.02,51.985],[6.08,52.00],[6.13,52.03],[6.17,52.09]];
const WILH=[[5.28,51.50],[5.38,51.505],[5.49,51.508],[5.58,51.505],[5.64,51.515]];
const ZUID=[[5.74,51.19],[5.72,51.30],[5.69,51.38],[5.67,51.44],[5.64,51.515],[5.60,51.57],[5.55,51.612],[5.44,51.64],[5.34,51.665],[5.28,51.685]];
const VIE=[V([5.446,51.19],'nee','val','ein','son','oed','veg','ude','gra','gr2',[5.80,51.81],'nij','len','els','mal','arn','dee',[5.90,52.10]),V([5.27,52.06],'ede','wol','oos','arn'),V('arn','wes','zev',[6.21,51.90]),V('wes','doe',[6.21,52.0]),V([5.27,51.995],'wag','ren','oos'),V('els','dri','oos'),
 V('dru',[5.72,51.858],'nij'),V([5.27,51.90],'tie',[5.65,51.925],'els'),V('nij','gro','gen','box','ove',[6.05,51.44]),V('gro','kle',[6.21,51.79]),V([5.27,51.715],'hos','osc','gra'),V('hos',[5.44,51.63],'veg'),V('ein','hel','deu','ove'),V('ein','ber','bes','bxt','hos'),V('ude','box'),V('gen',[6.21,51.66]),V('val',[5.60,51.32],'wee',[5.70,51.19]),V('hel',[5.73,51.60],'ude'),V('wee',[5.86,51.33],'deu')];
export const {G,P,H,HS,FIUMI,lato,ACQUA,STRADE,PERCORSI,vicinoA}=campo({C:15,R:21,proietta,fiumi:[RENO,WAAL,MOSA,YSSEL,WILH,ZUID],vie:VIE});
const presso=p=>{const [x,y]=P(p);let b=0,d=1e9;for(let i=0;i<G.n;i++){const e=(G.X[i]-x)**2+(G.Y[i]-y)**2;if(e<d){d=e;b=i}}return b},h=k=>presso(typeof k==='string'?c[k]:k);
export {c as LUO,h as casella};
// la: ci si può lanciare; pa: polder, dove i mezzi passano solo su strada
export const TERRA={campo:{n:'Campi',d:0,la:1},brughiera:{n:'Brughiera',d:0,la:1},polder:{n:'Polder',d:0,la:1,pa:1},bosco:{n:'Bosco',d:1,l:1},colle:{n:'Alture',d:1,l:1},paese:{n:'Paese',d:2,l:1},citta:{n:'Città',d:3,l:1}};
const DISEGNO=`..^^.^::^^:^^^.
..^..^..^:^^^..
....^..:...^...
~~~~~~~~~~~~...
~~.~~~~~~~~~...
~.~.~~~.~~~~...
~~~~~~~~~~~~..^
~~~~~~~~..^^...
~~~~~~~.:cc^^..
......:..:.:^^.
....:...~..:^^^
..^.....:......
.....:..^:.....
..^......^.....
.:.::.:.^^::..^
^...:..~~~..:..
.....:.~~~.^...
.^.....~.~.....
^^..^...^^....^
^^.^^.:.^...^^^
^:...:......^..`.split('\n').join('');
export const T=[...DISEGNO].map(k=>({'~':'polder','^':'bosco',':':'brughiera',c:'colle','.':'campo'})[k]);
for(const k of['val','son','oed','veg','ude','gra','els','dri','oos','wol','ren','ede','gro','gen','box','deu','bes','bxt','tie','zev','wes','hui','osc','wee','ove','wag','doe','dru','len','nee','kle'])T[h(k)]='paese';for(const k of['arn','nij','ein','hel','hos'])T[h(k)]='citta';T[h('arn')-1]='paese';T[h('gr2')]='polder';T[h('mal')]='polder';
export const PUNTI=[['Arnhem','arn',3],['Nimega','nij',3],['Grave','gra',2],['Eindhoven','ein',2],['Son','son',1],['Veghel','veg',1],['Groesbeek','gro',1],['Elst','els',1],['Oosterbeek','oos',1]].map(([n,k,v])=>({n,i:h(k),v}));
export const TORRI=[],LUOGHI=[['Neerpelt','nee'],['Valkenswaard','val'],['Sint-Oedenrode','oed'],['Uden','ude'],['Lent','len'],['Driel','dri'],['Wolfheze','wol'],['Ede','ede'],['Kleve','kle'],['Gennep','gen'],['Boxmeer','box'],['Helmond','hel'],['Best','bes'],['Boxtel','bxt'],['’s-Hertogenbosch','hos'],['Tiel','tie'],['Zevenaar','zev'],['Westervoort','wes'],['Wageningen','wag'],['Renkum','ren'],['Oss','osc'],['Huissen','hui'],['Deurne','deu'],['Weert','wee'],['Overloon','ove']].map(([n,k])=>[n,h(k)]);
// i ponti con un nome. m: i tedeschi possono farlo saltare; r: sul Reno, fa vincere gli Alleati; x: già distrutto all'inizio
export const PONTI=[['Ponte di Arnhem','arn','mal',{r:1}],['Ponte di Oosterbeek','oos',[5.80,51.952],{r:1,x:1}],['Ponte di Nimega','len','nij',{m:1}],['Ponte di Grave','gr2','gra',{m:1}],['Ponte di Veghel','veg',[5.50,51.60],{m:1}],['Ponte di Son','son',[5.49,51.49],{m:1}],['Ponte di Gennep','gen',[5.985,51.665],{m:1}],['Ponte di Helmond','hel',[5.615,51.455],{m:1}],['Ponte di Best','bes','ber',{m:1,x:1}]].map(([n,a,b,x])=>({n,a:h(a),b:h(b),k:lato(h(a),h(b)),...x})),ROTTI=PONTI.filter(p=>p.x).map(p=>p.k);
// la strada del XXX Corpo, dal confine ad Arnhem, casella per casella
export const VIA=PERCORSI[0].slice(0,PERCORSI[0].indexOf(h('arn'))+1);
const r=i=>i/G.C|0;export const PROPRIE=T.map((_,i)=>r(i)>=20&&i%G.C<8||r(i)===19&&i%G.C<2?'R':'D');
const q=(s,t,p,f,tr,n)=>[s,t,typeof p==='string'?h(p):H(...p),f,tr,n];
export const SCHIERA=[
 q('R','car','nee',10,0,'Divisione corazzata della Guardia'),q('R','fan',[1,20],10,0,'50ª Divisione Northumbria'),q('R','fan',[3,20],10,0,'43ª Divisione Wessex'),q('R','car',[4,20],8,0,'8ª Brigata corazzata'),q('R','gen',[5,20],7,0,'Genieri reali'),q('R','art',[0,20],8,0,'Artiglieria del XXX Corpo'),q('R','esp',[6,20],6,0,'Cavalleria della Guardia'),
 q('D','fan','val',5,1,'Gruppo Walther'),q('D','par',[3,18],5,0,'6° Reggimento paracadutisti'),q('D','fla','ein',4,0,'Cannoni da 88 di Eindhoven'),q('D','fan','son',4,1,'Guardia al ponte di Son'),q('D','fan','bes',3,0,'59ª Divisione'),q('D','fan','veg',3,0,'Guardia al ponte di Veghel'),q('D','fan','gra',3,1,'Guardia al ponte di Grave'),q('D','fan','nij',5,1,'Presidio di Nimega'),q('D','fla','len',5,0,'Contraerea di Nimega'),
 q('D','fan','arn',4,1,'Presidio di Arnhem'),q('D','fla','mal',4,1,'Contraerea di Arnhem'),q('D','fan','oos',5,1,'Allievi di Oosterbeek'),q('D','car',[11,1],5,0,'9ª Divisione corazzata'),q('D','car','zev',5,0,'10ª Divisione corazzata'),q('D','art','els',3,0,'Artiglieria di Elst'),q('D','car','deu',4,0,'107ª Brigata corazzata'),q('D','fan','hos',3,0,'Presidio di ’s-Hertogenbosch'),q('D','fan','gen',4,0,'Guardia al ponte di Gennep')];
export const TURNI=10,GIORNI=[17,18,19,20,21,22,23,24,25,26].map(x=>x+' settembre');
const bordo=f=>Array.from({length:G.n},(_,i)=>i).filter(i=>f(i%G.C,r(i)));
export const FONTI={R:bordo((c,r)=>r===20&&c>0&&c<5),D:bordo((c,r)=>r===0||c===0&&r<18||c===G.C-1)};
const SULLA_VIA=new Set([...STRADE].flatMap(k=>[k/G.n|0,k%G.n])),VIE_D=FONTI.D.filter(i=>SULLA_VIA.has(i));
// dal cielo scendono solo i reparti scelti da chi gioca, tanti quanti sono gli aerei del turno
export const DALCIELO=['par','ali'],VOLI=t=>t===1?6:2,SCORTE=4,MINA=[4,6],MEZZI=new Set(['car','art','fla','esp','gen']);
export const RISERVE={R:{base:8,inizio:36,punti:.5,max:30,dove:()=>FONTI.R,tipi:{par:[5,8,'paracadutisti'],ali:[6,8,'truppe da aliante'],fan:[4,8,'fanteria'],car:[7,8,'corazzati'],art:[6,7,'artiglieria'],gen:[4,6,'genieri']}},
 D:{base:3,punti:.1,max:18,dove:()=>VIE_D,tipi:{fan:[4,8,'granatieri'],par:[5,8,'paracadutisti'],car:[7,8,'corazzati'],fla:[5,6,'cannoni da 88'],art:[6,7,'artiglieria']}}};
// le divisioni scese dal cielo: chi cade a nord del Waal, chi fra la Mosa e il Waal, chi più a sud
const NOMI=[['1ª Brigata paracadutisti britannica','4ª Brigata paracadutisti britannica','1ª Brigata paracadutisti polacca'],['505° Reggimento paracadutisti','508° Reggimento paracadutisti','504° Reggimento paracadutisti'],['506° Reggimento paracadutisti','502° Reggimento paracadutisti','501° Reggimento paracadutisti']],ALI=['1ª Brigata da aliante britannica','325° Reggimento da aliante','327° Reggimento da aliante'];
export const nome=(g,t,i)=>{const k=r(i)<7?0:r(i)<12?1:2,L=t==='ali'?[ALI[k]]:NOMI[k],n=(g.no||=[0,0,0,0,0,0])[t==='ali'?k+3:k]++;return L[n]};
// nebbia sugli aeroporti inglesi
export const meteo=t=>t===3||t===4||t===6?'fumo':'sereno',CIELO='R',RAID=2,PRONTI=4,PULISCE=1;
export const ordini=(g,s)=>s==='D'&&g.t===1?{n:PRONTI}:null;
// si vince con un ponte sul Reno intero, con la riva nord collegata al confine belga
export const presa=(g,E)=>{const F=E.rete(g,'R');return PONTI.some(p=>p.r&&!g.rp.includes(p.k)&&F.has(p.a))};
export const doti=({g,u,e,da,L,E},A)=>{if(u.s==='R'&&!L&&E.ponte(da,e.x,g))A.push(['Horrocks: avanti sulla strada',2]);if(u.s==='D'&&!L&&!E.rete(g,'R').has(e.x))A.push(['Model: stringere la sacca',2]);if(u.t==='car'&&TERRA[T[e.x]].pa&&!E.ponte(da,e.x,g))A.push(['Carri fuori strada nel polder',-3])};
export const olanda=1,COPERTINA=[.5,.12],ZC={R:'UK',D:'GER'},ORLO={R:'#6b5426',D:'#33383f'},VELO={R:'#ffb03a2a',D:'#4a5f8a10'},PARTE={R:'AL',D:'AX'},STELLA='#f4f7f7';

// ponticelli senza nome: si passano sempre, nessuno li può rompere
export const PICCOLI=[...STRADE].filter(k=>ACQUA.has(k)&&!PONTI.some(p=>p.k===k)).map(k=>({a:k/G.n|0,b:k%G.n,k}));
// su quale fiume sta un ponte (indice in FIUMI)
const vicino=(L,x,y)=>{let m=1e9;for(let k=1;k<L.length;k++){const [a,b]=L[k-1],[c,d]=L[k],l=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/l));m=Math.min(m,Math.hypot(x-a-t*(c-a),y-b-t*(d-b)))}return m},FP=new Map([...PONTI,...PICCOLI].map(p=>[p.k,FIUMI.map((L,k)=>[vicino(L,(G.X[p.a]+G.X[p.b])/2,(G.Y[p.a]+G.Y[p.b])/2),k]).sort((a,b)=>a[0]-b[0])[0][1]]));
export const fiumeDi=p=>FP.get(p.k);
