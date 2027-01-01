// Iwo Jima, 19 febbraio - 26 marzo 1945. Costa disegnata a mano sulla forma dell'isola; aeroporti, quote e villaggi stanno al loro posto
import {campo} from './campo.js';
const LON=[141.2755,141.3651],LAT=[24.819,24.741];
const c={sur:[2885,7500],a1:[3045,7685],a2:[3205,7825],a3:[3300,7925]};
// costa in decimillesimi di grado, in senso orario dalla punta sud
const RIVA=[2880,7445,2835,7462,2815,7495,2828,7535,2872,7562,2900,7592,2922,7640,2955,7700,2985,7755,3010,7810,3038,7850,3030,7905,3065,7950,3120,7985,3150,8035,3200,8075,3260,8120,3320,8150,3390,8120,3450,8070,3510,8020,3560,7960,3600,7895,3565,7835,3500,7795,3430,7765,3370,7755,3310,7762,3260,7735,3200,7695,3144,7638,3073,7590,3005,7562,2970,7520,2950,7470];
const V=([a,b])=>[141+a/1e4,24+b/1e4];
const VIE=[[[2955,7545],[2960,7580],[2990,7635],c.a1,[3120,7755],c.a2],[c.a2,[3260,7875],c.a3,[3330,8045]],[[3080,7625],c.a1],[[3190,7710],[3205,7760],c.a2],[c.a2,[3300,7850],[3395,7815],[3480,7880]],[c.a3,[3200,7945],[3130,7900],[3120,7800],c.a1]].map(L=>L.map(V));
export const {G,P,H,HS,FIUMI,lato,ACQUA,STRADE,PERCORSI,vicinoA}=campo({C:22,R:18,LON,LAT,fiumi:[],vie:VIE});
export const ISOLA=Array.from({length:RIVA.length/2},(_,k)=>P(V([RIVA[k*2],RIVA[k*2+1]])));
// sab: la cenere nera in cui i mezzi affondano
export const TERRA={campo:{n:'Terreno aperto',d:0},cenere:{n:'Cenere nera',d:0,sab:1},pista:{n:'Pista d’atterraggio',d:0},zolfo:{n:'Fumarole di zolfo',d:1,l:1},rocce:{n:'Rocce',d:1,l:1},colle:{n:'Alture',d:2,l:1},villa:{n:'Villaggio in rovina',d:1,l:1},forte:{n:'Roccaforte nella roccia',d:2,l:1},mare:{n:'Mare',d:0,x:1}};
const DISEGNO=`~~~~~~~~~~~~~~~~~~~~~~
~~~~~~~~~~~~~^;^~~~~~~
~~~~~~~~~~~;^^s;;~~~~~
~~~~~~~~~;^;s^F^;;~~~~
~~~~~~~~~;;^;s;^;^;~~~
~~~~~~~;;v^.pps^;^;;~~
~~~~~~~;;F^..vs^;^;^;~
~~~~~~~.;;p..;F^^;^;;~
~~~~~~~...pp.^^v;^;~~~
~~~~~~......;^;;;~~~~~
~~~~~..p...,;~~~~~~~~~
~~~~~.pp.,,~~~~~~~~~~~
~~~~...,,~~~~~~~~~~~~~
~~~,..,~~~~~~~~~~~~~~~
~~~..,,~~~~~~~~~~~~~~~
~;^^;~~~~~~~~~~~~~~~~~
~~F^;~~~~~~~~~~~~~~~~~
~~;~~~~~~~~~~~~~~~~~~~`.split('\n').join('');
export const T=[...DISEGNO].map(k=>({'~':'mare','^':'colle',';':'rocce','.':'campo',',':'cenere',p:'pista',s:'zolfo',v:'villa',F:'forte'})[k]);
export const PUNTI=[['Kita',14,3,3],['Monte Suribachi',2,16,3],['Aeroporto 1',7,11,2],['Aeroporto 2',10,8,3],['Aeroporto 3',13,5,2],['Quota 382',14,7,3],['Quota 362',9,6,2],['Minami',15,8,1],['La Cava',13,9,1],['Tachiiwa',19,6,1]].map(([n,a,b,v])=>({n,i:H(a,b),v}));
export const TORRI=[],LUOGHI=[['Nishi',H(9,5)],['Motoyama',H(13,6)],['Punta Kitano',H(14,1)]];
export const SPIAGGE=[{n:'Spiaggia Verde',h:[H(5,14),H(6,14)]},{n:'Spiaggia Rossa',h:[H(6,13),H(7,12)]},{n:'Spiaggia Gialla',h:[H(8,12),H(9,11)]},{n:'Spiaggia Blu',h:[H(10,11),H(11,10)]}];
// ingressi delle gallerie: da uno qualunque si esce in un altro. Il tratto verso il Suribachi non fu mai finito
export const GALLERIE=[[9,9],[11,7],[8,6],[10,5],[13,8],[15,7],[16,8],[12,4],[15,3],[13,2],[18,6]].map(q=>H(...q)),TALPE='D',PASSAGGI=2;
const q=(s,t,a,b,f,tr,n)=>[s,t,H(a,b),f,tr,n];
export const SCHIERA=[
 q('R','fan',5,14,10,0,'28° Marines'),q('R','gen',6,14,8,0,'Genieri della 5ª Divisione'),q('R','fan',6,13,10,0,'27° Marines'),q('R','fan',7,12,9,0,'26° Marines'),q('R','fan',8,12,10,0,'23° Marines'),q('R','gen',9,11,8,0,'Genieri della 4ª Divisione'),q('R','fan',10,11,10,0,'25° Marines'),q('R','car',11,10,8,0,'4° Battaglione corazzato'),
 q('D','fan',2,16,7,3,'312° Battaglione'),q('D','bun',3,15,6,2,'Casematte del Suribachi'),q('D','fan',7,11,6,1,'309° Battaglione'),q('D','bun',8,10,6,1,'Casematte di Chidori'),q('D','fan',10,8,9,2,'145° Reggimento'),q('D','bun',11,8,6,2,'Casematte di Motoyama'),q('D','fan',13,9,7,2,'314° Battaglione'),q('D','art',12,7,7,1,'Artiglieria di Kaido'),q('D','fan',14,7,9,3,'2ª Brigata mista'),q('D','bun',15,8,6,2,'Casematte di Minami'),q('D','fan',9,6,8,2,'311° Battaglione'),q('D','car',13,6,6,0,'26° Reggimento corazzato'),q('D','fan',12,5,7,1,'17° Reggimento misto'),q('D','fan',18,6,7,1,'310° Battaglione'),q('D','art',14,4,6,1,'Mortai della guarnigione'),q('D','fan',14,3,8,3,'Comando di Kuribayashi')];
const RIVE=new Set(SPIAGGE.flatMap(s=>s.h));
export const PROPRIE=T.map((t,i)=>TERRA[t].x?'M':RIVE.has(i)?'R':'D'),CHIAVI=[H(14,3),H(10,8),H(14,7),H(2,16)];
export const TURNI=12,GIORNI=['19 febbraio','21 febbraio','23 febbraio','26 febbraio','1 marzo','4 marzo','7 marzo','10 marzo','14 marzo','18 marzo','22 marzo','26 marzo'];
// i marines ricevono tutto dalle spiagge; i giapponesi dai magazzini sotto terra, finché l'ingresso è aperto, e dalle scorte del Suribachi
export const FONTI={R:SPIAGGE.flatMap(s=>s.h),D:[...GALLERIE,H(2,16)]};
const BOCCHE=[...new Set(GALLERIE.flatMap(i=>[i,...G.V[i]]))].filter(i=>i>=0&&!TERRA[T[i]].x);
export const RISERVE={
 R:{base:8,inizio:12,punti:.3,max:20,tipi:{fan:[4,8,'marines'],gen:[5,7,'genieri'],car:[7,8,'corazzati'],art:[6,7,'artiglieria']},
  porte:(g,E)=>SPIAGGE.filter(s=>!g.u.some(u=>u.ar===g.t&&u.s==='R'&&s.h.includes(u.x))).flatMap(s=>s.h.filter(i=>!E.su(g,i)&&g.own[i]==='R'))},
 D:{base:2,punti:.12,max:12,dove:()=>BOCCHE,tipi:{fan:[5,6,'fanteria'],bun:[4,6,'casematte',2],art:[6,6,'mortai']}}};
// navi: colpi contati per tutta la battaglia, al massimo due a turno. SERVE punti ai marines; oltre TROPPE perdite l'assalto si ferma
export const NAVI=1,COLPI=10,RAID=2,DADI=8,A_TURNI=1,SERVE=17,TROPPE=145,PULISCE=1,OLTRANZA='D';
export const presa=(g,E)=>E.valore(g,'R')>=SERVE;
export const doti=({g,u,e,da,L,E},A)=>{const roc=e.t==='bun'||GALLERIE.includes(e.x);if(u.t==='gen'&&(roc||TERRA[T[e.x]].d>1))A.push(['Lanciafiamme e cariche',3]);else if(e.t==='bun'&&!L&&u.t!=='car')A.push(['Casamatta',-2]);
 if(u.s==='R'&&u.t==='fan'&&g.u.some(a=>a.s==='R'&&a.t==='car'&&a.f>0&&G.dist(a.x,da)===1))A.push(['Schmidt: carri e fanti insieme',2]);if(u.s==='D'&&T[e.x]==='cenere')A.push(['Kuribayashi: fuoco sulle spiagge',2])};
// lo Stratega segue un piano solo per lato
export const PIANI={R:[{p:3,r:3,sp:.7}],D:[{sp:1.2,p:.7,f:8,r:10,t:1,k:1}]};
export const meteo=()=>'sereno',vulcano=1,ZC={R:'USA',D:'JAP'},ORLO={R:'#2c4326',D:'#6b241c'},VELO={R:'#9fd08a26',D:'#00000000'},PARTE={R:'AL',D:'AX'},STELLA='#fff';
