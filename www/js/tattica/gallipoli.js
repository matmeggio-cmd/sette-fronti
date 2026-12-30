// Gallipoli, aprile-agosto 1915. Costa, rilievo, paesi e strade stanno alle coordinate vere
import {campo} from './campo.js';
const LON=[26.085,26.555],LAT=[40.349,40.006];
const c={hel:[26.180,40.046],sed:[26.195,40.056],kri:[26.235,40.09],ach:[26.257,40.107],kil:[26.372,40.150],mai:[26.350,40.186],anz:[26.285,40.237],gab:[26.286,40.206],chu:[26.312,40.253],suv:[26.262,40.300],ana:[26.330,40.292],big:[26.352,40.238],yol:[26.39,40.225],can:[26.415,40.147],kar:[26.265,40.322],tur:[26.31,40.327],soc:[26.31,40.157],kum:[26.43,40.262]};
const V=(...k)=>k.map(x=>typeof x==='string'?c[x]:x);
const VIE=[V('hel','sed','kri','ach','soc','kil'),V('kil','mai','big',[26.375,40.27],[26.43,40.30],[26.50,40.352]),V('mai',[26.32,40.20],'gab'),V('big','chu'),V('big','ana','tur',[26.33,40.355]),V('mai','yol','kum',[26.555,40.325]),V('ana','suv'),V('gab','anz')];
export const {G,P,H,HS,FIUMI,lato,ACQUA,STRADE,PERCORSI,vicinoA}=campo({C:22,R:18,LON,LAT,fiumi:[],vie:VIE});
export const TERRA={campo:{n:'Terreno aperto',d:0},macchia:{n:'Macchia',d:1},colle:{n:'Alture',d:1,l:1,su:1},paese:{n:'Paese',d:2,l:1},forte:{n:'Forte',d:3,l:1},mare:{n:'Mare',d:0,x:1},asia:{n:'Riva asiatica',d:0,x:1}};
const DISEGNO=`~~~~~~~;;.^^...;^^^^;^
~~~~~~~...^^;;;^^^^^^^
~~~~~~~...;;^;;;^^;^;~
~~~~~~~~...^^^;;^^;~~~
~~~~~~~~..^^^;..^^.~~~
~~~~~~~~~;^^;;^;;~~~~x
~~~~~~~~~;;;;.^.~~~~~x
~~~~~~~~~....~~~~~~xxx
~~~~~~~~...;.~~xxxxxxx
~~~~~~~..^^^..~xxxxxxx
~~~~~~~.;^^^^;~xxxxxxx
~~~~~~.;;;^^;~~xxxxxxx
~~~~~~;^^^^.~~~xxxxxxx
~~~~~.^^^^.~~xxxxxxxxx
~~~~~.;.;~~~~xxxxxxxxx
~~~~...~~~~~~xxxxxxxxx
~~~~.~~~~~~~xxxxxxxxxx
~~~~~~~~~~~xxxxxxxxxxx`.split('\n').join('');
export const T=[...DISEGNO].map(k=>({'~':'mare',x:'asia','^':'colle',';':'macchia','.':'campo'})[k]);
const h=k=>vicinoA(c[k]);
for(const k of ['sed','kri','mai','ana','big','yol','tur','kum'])T[h(k)]='paese';T[h('kil')]='forte';for(const k of['ach','chu'])T[h(k)]='colle';
export const PUNTI=[['Chunuk Bair','chu',3],['Achi Baba','ach',3],['Kilitbahir','kil',3],['Maidos','mai',2],['Krithia','kri',1],['Anafarta','ana',1],['Gaba Tepe','gab',1],['Seddülbahir','sed',1]].map(([n,k,v])=>({n,i:h(k),v}));
export const TORRI=[];
export const LUOGHI=[['Baia di Suvla','suv'],['Baia dell’Anzac','anz'],['Bigali','big'],['Çanakkale','can'],['Turşun','tur'],['Kumköy','kum'],['Yalova','yol']].map(([n,k])=>[n,h(k)]);
export const COSTA=[[863,0,2010,0,2010,246,1997,252,1990,269,1983,276,1965,277,1960,281,1946,284,1920,300,1898,300,1876,315,1852,315,1846,321,1828,329,1811,344,1810,350,1801,356,1789,374,1754,392,1745,399,1741,416,1748,430,1747,445,1740,454,1738,461,1723,487,1693,507,1689,524,1678,533,1664,538,1660,542,1657,553,1643,568,1629,573,1622,587,1615,589,1608,599,1583,613,1565,631,1553,636,1542,646,1510,657,1502,668,1478,664,1465,669,1461,675,1458,703,1447,718,1434,721,1430,725,1419,725,1412,730,1391,732,1377,739,1345,741,1343,744,1305,760,1290,780,1261,788,1249,807,1235,816,1221,821,1210,821,1193,808,1177,809,1170,816,1167,822,1167,835,1170,840,1178,846,1182,861,1168,882,1168,891,1178,931,1184,941,1184,951,1196,969,1205,989,1224,1010,1228,1018,1235,1049,1242,1057,1249,1075,1251,1102,1265,1127,1266,1148,1245,1168,1221,1178,1210,1190,1200,1194,1196,1200,1154,1218,1137,1242,1122,1246,1115,1256,1111,1277,1094,1290,1087,1305,1072,1326,1063,1332,1058,1344,1049,1348,1038,1364,1020,1371,1013,1376,996,1381,987,1388,976,1392,969,1403,965,1428,944,1448,926,1458,905,1479,894,1481,877,1493,856,1494,845,1504,838,1505,818,1518,805,1521,782,1537,755,1547,719,1568,710,1570,705,1574,699,1589,688,1600,679,1602,660,1614,644,1614,628,1620,621,1627,619,1642,612,1661,605,1669,591,1677,574,1683,564,1683,552,1665,542,1659,513,1658,487,1673,485,1682,475,1690,471,1704,465,1711,457,1714,450,1724,438,1725,417,1711,392,1715,384,1714,375,1703,367,1697,357,1675,347,1662,347,1655,352,1648,373,1630,380,1614,396,1598,405,1577,412,1568,423,1533,433,1516,436,1501,450,1487,459,1467,487,1441,497,1423,508,1413,525,1383,532,1376,543,1339,545,1304,559,1280,574,1264,583,1249,605,1187,621,1166,623,1147,639,1119,644,1094,651,1078,665,1063,686,1050,706,1028,709,1017,714,1010,714,989,717,983,733,972,745,956,752,942,754,928,770,907,776,896,777,885,793,875,797,844,793,837,793,826,789,814,786,812,783,797,804,786,810,772,824,753,828,742,828,702,818,672,817,648,821,643,819,617,838,606,842,594,840,566,832,542,791,477,738,421,735,421,709,396,702,393,685,377,681,377,672,368,664,365,658,358,623,339,626,332,651,328,658,316,667,311,672,287,689,280,693,272,693,246,698,227,685,220,677,202,671,200,663,190,647,186,643,181,628,178,621,182,602,182,594,176,573,179,573,172,581,161,597,154,619,134,637,125,646,111,656,101,678,92,699,80,705,66,710,60,716,59,720,52,733,49,735,38,755,27,763,17,775,13,797,14,811,10,824,10,833,4,854,6],[2006,529,2010,529,2010,1922,875,1922,875,1920,894,1901,898,1890,906,1886,912,1879,951,1871,968,1859,1001,1861,1009,1858,1014,1848,1031,1834,1041,1812,1055,1806,1066,1794,1080,1759,1081,1715,1098,1704,1116,1701,1128,1693,1130,1666,1139,1661,1160,1633,1160,1582,1170,1558,1168,1535,1179,1519,1184,1508,1200,1490,1199,1479,1184,1445,1185,1427,1195,1406,1223,1371,1241,1378,1259,1374,1276,1383,1293,1383,1305,1375,1333,1371,1345,1353,1349,1337,1385,1301,1388,1276,1381,1257,1378,1231,1366,1203,1353,1190,1349,1182,1347,1171,1339,1159,1343,1147,1336,1141,1338,1130,1345,1117,1352,1115,1367,1101,1378,1096,1385,1087,1385,1075,1381,1064,1371,1056,1361,1040,1366,1018,1360,1001,1359,973,1370,965,1375,951,1378,927,1371,906,1382,896,1381,872,1374,864,1366,861,1363,854,1388,846,1405,835,1416,835,1441,850,1446,856,1464,860,1472,865,1495,861,1502,865,1534,870,1538,867,1558,867,1572,847,1580,840,1608,851,1629,853,1647,839,1660,823,1689,835,1705,832,1714,816,1733,809,1745,794,1763,787,1775,774,1790,766,1834,752,1843,739,1871,741,1880,735,1880,728,1898,700,1902,686,1909,679,1919,675,1933,655,1940,654,1950,647,1955,631,1954,606,1967,595,1979,552,1986,545,1989,535],[730,242,721,245,706,266,707,277,705,288,712,300,714,315,707,323,696,323,693,326,693,333,696,336,720,333,735,342,744,343,745,346,749,344,766,335,766,323,780,291,786,286,797,283,798,273,783,263,780,258,773,256,769,252,745,255,737,244]];
// ---------- la battaglia ----------
const H2=(...L)=>L.map(([a,b])=>H(a,b));
// spiagge: ognuna fa sbarcare un reparto al giorno. da: turno in cui si apre
export const SPIAGGE=[{n:'Capo Helles',h:H2([4,16],[4,15],[5,14])},{n:'Seddülbahir',h:H2([5,15],[6,15])},{n:'Baia dell’Anzac',h:H2([9,5],[9,6],[9,4])},{n:'Gaba Tepe',h:H2([9,7],[8,8])},{n:'Baia di Suvla',h:H2([8,2],[7,2],[8,3]),da:8}];
export const aperta=(g,s)=>!s.da||g.t>=s.da;
const q=(s,t,p,f,tr,n)=>[s,t,typeof p==='string'?h(p):H(...p),f,tr,n];
export const SCHIERA=[
 q('R','fan',[5,14],10,0,'29ª Divisione'),q('R','fan',[4,15],9,0,'87ª Brigata'),
 q('R','ass','anz',10,0,'1ª Divisione australiana'),q('R','ass',[9,6],10,0,'Divisione australiana e neozelandese'),
 q('D','fan','sed',7,2,'26° Reggimento'),q('D','fan','kri',8,1,'25° Reggimento'),q('D','fan','ach',10,3,'9ª Divisione'),q('D','fan',[6,13],7,1,'20° Reggimento'),q('D','art',[8,12],7,1,'Artiglieria di Achi Baba'),q('D','fan','gab',6,1,'27° Reggimento'),q('D','fan','chu',10,3,'57° Reggimento'),q('D','fan',[11,5],7,0,'19ª Divisione'),q('D','fan','ana',6,1,'Gendarmi di Anafarta'),q('D','fan','kil',8,2,'Presidio di Kilitbahir'),q('D','art',[12,10],6,1,'Obici dello stretto'),q('D','fan','mai',7,1,'Presidio di Maidos'),q('D','fan','kum',8,0,'7ª Divisione')];
const RIVA=new Set([0,2].flatMap(k=>SPIAGGE[k].h));
export const PROPRIE=T.map((t,i)=>TERRA[t].x?'M':RIVA.has(i)?'R':'D');
// le tre posizioni che decidono la battaglia: il computer non le lascia vuote
export const CHIAVI=['chu','ach','kil'].map(h);
export const TURNI=10,GIORNI=['25 aprile','28 aprile','6 maggio','19 maggio','4 giugno','28 giugno','12 luglio','6 agosto','10 agosto','21 agosto'];
// gli Alleati si riforniscono dalle spiagge, gli Ottomani dalle strade del nord
const NORD=[h('kum'),...PERCORSI.map(L=>[L[0],L.at(-1)]).flat().filter(i=>i<G.C&&!TERRA[T[i]].x)];
export const FONTI={R:SPIAGGE.flatMap(s=>s.h),D:[...new Set(NORD)]};
export const RISERVE={
 R:{base:8,inizio:16,punti:.3,max:20,tipi:{fan:[4,8,'fanteria'],ass:[5,8,'ANZAC'],art:[6,7,'artiglieria']},
  // una per spiaggia e per giorno. A Suvla si sbarca anche se la spiaggia non è ancora presa
  porte:(g,E)=>SPIAGGE.filter(s=>aperta(g,s)&&!g.u.some(u=>u.ar===g.t&&u.s==='R'&&s.h.includes(u.x))).flatMap(s=>s.h.filter(i=>!E.su(g,i)&&(s.da||g.own[i]==='R')))},
 D:{base:4,punti:.2,max:16,dove:()=>FONTI.D,tipi:{fan:[4,8,'fanteria'],ass:[5,8,'truppe scelte'],art:[6,7,'artiglieria']}}};
// navi: due bombardamenti al giorno, uno solo dal 19 maggio. Tirano entro due caselle dall'Egeo, nello stretto ci sono le mine
const EGEO=Array.from({length:G.n},(_,i)=>i).filter(i=>{for(let k=i-i%G.C;k<=i;k++)if(T[k]!=='mare')return false;return true});
export const COSTIERE=new Set(EGEO.flatMap(i=>G.V[i]).filter(i=>i>=0&&!TERRA[T[i]].x)),TIRO=new Set([...COSTIERE,...[...COSTIERE].flatMap(i=>G.V[i]).filter(i=>i>=0&&!TERRA[T[i]].x)]);
export const NAVI=1,A_TURNI=1;
export const RAID=t=>t<4?2:1,DADI=7,SALITA=1,SCAVA={R:1,D:2},PULISCE=1;
export const presa=g=>{const r=k=>g.own[h(k)]==='R';return r('kil')||r('chu')&&r('ach')};
export const doti=({u,e,da,t,L},A,B)=>{if(u.s==='R'&&!L&&COSTIERE.has(da))A.push(['Hamilton: dal mare',2]);if(e.s==='D'&&t==='colle')B.push(['Kemal: tenere le alture',2])};
export const meteo=()=>'sereno',costa=1,ZC={R:'WUK',D:'WOT'},ORLO={R:'#6d4d22',D:'#3d5322'},VELO={R:'#ffd98a26',D:'#3f8a4a00'},PARTE={R:'AL',D:'AX'},STELLA='#fff';
