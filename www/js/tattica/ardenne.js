// Ardenne, 16-25 dicembre 1944. Fiumi, strade, paesi e rilievo stanno alle coordinate vere
import {campo} from './campo.js';
const LON=[4.66,6.48],LAT=[50.58,49.79];
const MOSA=[[4.70,49.78],[4.75,49.83],[4.73,49.88],[4.69,49.92],[4.68,49.97],[4.72,50.01],[4.74,50.09],[4.81,50.11],[4.83,50.16],[4.85,50.21],[4.91,50.24],[4.905,50.30],[4.87,50.35],[4.885,50.42],[4.875,50.46],[4.97,50.485],[5.05,50.50],[5.17,50.52],[5.25,50.53],[5.33,50.545],[5.40,50.60]];
const OURTHE=[[5.72,50.10],[5.66,50.15],[5.57,50.185],[5.50,50.22],[5.45,50.27],[5.50,50.36],[5.57,50.43],[5.57,50.48],[5.58,50.60]];
const AMBLEVE=[[5.93,50.24],[5.92,50.30],[5.87,50.37],[5.80,50.40],[5.70,50.47],[5.57,50.48]];
const OUR=[[6.28,50.36],[6.22,50.29],[6.17,50.21],[6.13,50.13],[6.13,50.05],[6.18,49.97],[6.25,49.91],[6.31,49.845],[6.40,49.81],[6.50,49.80]];
const SURE=[[5.70,49.865],[5.80,49.885],[5.92,49.915],[6.03,49.93],[6.10,49.885],[6.20,49.882],[6.31,49.845]];
const c={nam:[4.85,50.49],din:[4.84,50.27],giv:[4.76,50.145],huy:[5.20,50.555],cin:[5.10,50.295],mar:[5.345,50.228],roc:[5.22,50.16],bea:[4.96,50.11],hot:[5.43,50.30],lar:[5.575,50.215],hou:[5.79,50.13],bas:[5.715,50.0],shu:[5.375,50.025],neu:[5.435,49.845],mrt:[5.74,49.80],wil:[5.93,49.965],cle:[6.02,50.055],das:[6.21,50.05],die:[6.155,49.83],ech:[6.285,49.80],svi:[6.12,50.28],vie:[5.98,50.285],man:[5.675,50.29],wer:[5.68,50.38],tro:[5.80,50.35],sta:[5.93,50.40],mal:[6.03,50.43],spa:[5.865,50.49],els:[6.21,50.455],mon:[6.24,50.555],los:[6.34,50.345],sch:[6.27,50.22],pru:[6.42,50.205],ham:[5.50,50.45],bou:[5.07,49.80],nve:[5.98,50.18]};
const V=(...k)=>k.map(x=>typeof x==='string'?c[x]:x);
const VIE=[V('nam','cin','mar',[5.50,50.12],'bas','mrt',[5.74,49.78]),V([4.66,50.25],'din','cin'),V('din',[5.02,50.20],'roc','shu','neu',[5.44,49.78]),V([4.66,50.11],'giv','bea','roc','mar','hot','man','vie','svi','sch','pru',[6.50,50.21]),
 V('nam',[4.94,50.53],[5.07,50.545],'huy',[5.36,50.59]),V('huy',[5.35,50.44],'ham','wer','tro','sta','mal','els','mon',[6.26,50.60]),V('ham',[5.60,50.59]),V('wer','man','hou','bas'),V('hou','lar','mar'),V('hou','nve','svi','mal','spa',[5.80,50.60]),V('svi',[6.24,50.335],'los',[6.50,50.37]),V('els','los'),
 V('bas','wil','cle','das',[6.33,50.10],[6.50,50.11]),V('cle','nve'),V('wil','die','ech',[6.50,49.84]),V('die',[6.15,49.78]),V('bas','neu','bou'),V('bou',[4.90,49.95],'bea'),V('spa','sta'),V([4.66,50.47],'nam'),V('cin',[5.22,50.42],'huy')];
export const {G,P,H,HS,FIUMI,lato,ACQUA,STRADE,PERCORSI,vicinoA}=campo({C:22,R:13,LON,LAT,fiumi:[MOSA,OURTHE,AMBLEVE,OUR,SURE],vie:VIE});
export const TERRA={campo:{n:'Terreno aperto',d:0},bosco:{n:'Bosco',d:1,l:1},colle:{n:'Alture',d:1,l:1},paese:{n:'Paese',d:2,l:1},citta:{n:'Città',d:3,l:1}};
// la casella più vicina, anche sul bordo dove gli esagoni lasciano un dente
const presso=p=>{const [x,y]=P(p);let b=0,d=1e9;for(let i=0;i<G.n;i++){const e=(G.X[i]-x)**2+(G.Y[i]-y)**2;if(e<d){d=e;b=i}}return b},h=k=>presso(c[k]);
// boschi e alture: ellissi [lon, lat, mezzi assi in gradi]
const BOSCHI=[[5.40,50.09,.10,.045],[5.56,50.055,.07,.04],[5.27,49.93,.13,.045],[5.02,49.90,.12,.05],[4.83,50.03,.06,.05],[5.62,49.86,.09,.035],[5.30,50.36,.07,.03],[5.60,50.33,.045,.03],[5.88,50.20,.06,.045],[6.05,50.15,.045,.035],[5.83,50.30,.05,.035],[5.75,50.44,.06,.03],[6.12,50.50,.10,.035],[6.33,50.48,.08,.05],[6.12,50.37,.05,.03],[6.36,50.27,.05,.035],[6.30,50.12,.08,.035],[6.32,49.96,.07,.04],[5.98,49.86,.06,.035],[5.85,49.91,.05,.02],[4.98,50.36,.05,.03],[5.17,50.23,.03,.03],[5.80,50.06,.035,.03]];
const COLLI=[[5.98,50.53,.10,.035],[5.70,50.20,.05,.03],[6.42,50.42,.05,.03],[5.48,50.13,.04,.02],[6.05,49.98,.06,.025],[5.55,49.95,.06,.03]];
const D=(L,x,y)=>L.some(([a,b,p,q])=>((x-a)/p)**2+((y-b)/q)**2<1);
export const T=Array.from({length:G.n},(_,i)=>{const x=LON[0]+G.X[i]/G.W*(LON[1]-LON[0]),y=LAT[0]-G.Y[i]/G.H*(LAT[0]-LAT[1]);return D(BOSCHI,x,y)?'bosco':D(COLLI,x,y)?'colle':'campo'});
for(const k of ['cin','mar','roc','lar','hou','wil','cle','svi','vie','sta','mal','spa','els','neu','die','ech','pru','wer','giv','din','bea','hot','tro','man','mon','das','los'])T[h(k)]='paese';
for(const k of ['nam','huy','bas'])T[h(k)]='citta';
// v rifornimenti al giorno, m ponte sulla Mosa, d deposito di carburante, e quanto ogni punto attira il computer
export const PUNTI=[['Bastogne','bas',3],['Namur','nam',2,'m'],['Dinant','din',2,'m'],['Huy','huy',2,'m'],['Givet','giv',2,'m'],['Saint-Vith','svi',2],['Marche','mar',2],['Stavelot','sta',1,'d'],['Malmedy','mal',1],['Spa','spa',1,'d'],['Houffalize','hou',1],['Clervaux','cle',1]].map(([n,k,v,x])=>({n,i:h(k),v,...x&&{[x]:1}}));
export const TORRI=[];
// il fronte del 16 dicembre: a est di questa linea [lon, lat] stanno i tedeschi
const LINEA=[[6.30,50.60],[6.31,50.50],[6.27,50.40],[6.29,50.35],[6.37,50.30],[6.37,50.23],[6.25,50.20],[6.15,50.14],[6.13,50.04],[6.20,49.95],[6.31,49.85],[6.42,49.78]];
export const PROPRIE=Array.from({length:G.n},(_,i)=>{const x=LON[0]+G.X[i]/G.W*(LON[1]-LON[0]),y=LAT[0]-G.Y[i]/G.H*(LAT[0]-LAT[1]),k=Math.max(1,LINEA.findIndex(p=>p[1]<=y)),[a,b]=LINEA[k-1],[c,d]=LINEA[k];return x>a+(c-a)*(b-y)/(b-d)?'R':'D'});
export const LUOGHI=[['Ciney','cin'],['Rochefort','roc'],['Beauraing','bea'],['Hotton','hot'],['La Roche','lar'],['Saint-Hubert','shu'],['Neufchâteau','neu'],['Martelange','mrt'],['Wiltz','wil'],['Dasburg','das'],['Diekirch','die'],['Echternach','ech'],['Vielsalm','vie'],['Manhay','man'],['Werbomont','wer'],['Trois-Ponts','tro'],['Elsenborn','els'],['Monschau','mon'],['Losheim','los'],['Schnee Eifel','sch'],['Prüm','pru'],['Hamoir','ham'],['Bouillon','bou']].map(([n,k])=>[n,h(k)]);
const q=(s,t,p,f,tr,n)=>[s,t,typeof p==='string'?h(p):presso(p),f,tr,n];
export const SCHIERA=[
 q('R','car','los',9,0,'Gruppo Peiper'),q('R','fuc',[6.34,50.435],8,0,'12ª Divisione granatieri'),q('R','fuc',[6.40,50.50],8,0,'326ª Divisione granatieri'),q('R','raz',[6.45,50.38],7,0,'Lanciarazzi della Sesta Armata'),q('R','par',[6.44,50.45],8,0,'3ª Paracadutisti'),
 q('R','fuc',[6.41,50.31],8,0,'18ª Divisione granatieri'),q('R','fuc',[6.27,50.16],8,0,'62ª Divisione granatieri'),q('R','art','pru',7,0,'Artiglieria di Manteuffel'),q('R','car',[6.20,50.11],9,0,'116ª Divisione corazzata'),q('R','car','das',9,0,'2ª Divisione corazzata'),q('R','fuc',[6.22,49.99],8,0,'26ª Divisione granatieri'),q('R','car',[6.30,50.06],9,0,'Divisione Panzer-Lehr'),q('R','esp',[6.37,50.03],6,0,'Esploratori di Bayerlein'),q('R','par',[6.27,49.95],8,0,'5ª Paracadutisti'),q('R','fuc',[6.41,49.87],8,0,'212ª Divisione granatieri'),
 q('D','fan','els',10,2,'99ª Divisione'),q('D','fan','mon',9,2,'2ª Divisione'),q('D','fan',[6.24,50.25],8,2,'106ª Divisione'),q('D','fan','svi',7,1,'Presidio di Saint-Vith'),q('D','fan','cle',8,1,'110° Reggimento'),q('D','fan','die',8,1,'109° Reggimento'),q('D','fan','ech',9,2,'4ª Divisione'),q('D','car','wil',7,0,'9ª Divisione corazzata'),q('D','art',[5.95,50.46],8,0,'Artiglieria di Elsenborn'),q('D','fan','sta',5,0,'Genieri di Stavelot'),q('D','fan','mar',6,1,'Presidio di Marche'),q('D','fan','din',6,1,'Guardia al ponte di Dinant'),q('D','fan','nam',7,1,'Presidio di Namur'),q('D','fan','huy',6,1,'Guardia al ponte di Huy'),q('D','fan','giv',6,1,'Guardia al ponte di Givet'),q('D','art','bas',7,1,'Artiglieria di Bastogne')];
export const TURNI=10,GIORNI=[16,17,18,19,20,21,22,23,24,25].map(x=>x+' dicembre');
// i tedeschi si riforniscono da est, gli americani dagli altri tre lati
const bordo=f=>Array.from({length:G.n},(_,i)=>i).filter(i=>f(i%G.C,(i/G.C)|0));
export const FONTI={R:bordo(c=>c===21),D:bordo((c,r)=>c===0||c<17&&(r===0||r===12))};
// rifornimenti: [costo, forza, nome]. Arrivano sulle strade ai margini della mappa
const SULLA_VIA=new Set([...STRADE].flatMap(k=>[k/G.n|0,k%G.n]));
const via=(f,s)=>bordo(f).filter(i=>SULLA_VIA.has(i));
const EST=via(c=>c>=20),OVEST=via((c,r)=>c<=1||c<17&&(r===0||r===12));
export const RISERVE={
 R:{base:4,punti:.4,max:16,dove:()=>EST,tipi:{fuc:[4,8,'granatieri'],par:[5,8,'paracadutisti'],car:[7,8,'corazzati'],esp:[4,6,'esploratori'],art:[6,7,'artiglieria'],raz:[6,6,'lanciarazzi']}},
 D:{base:3,punti:.2,max:16,dove:()=>OVEST,tipi:{fan:[4,8,'fanteria'],par:[5,8,'paracadutisti'],car:[7,8,'corazzati'],esp:[4,6,'esploratori'],art:[6,7,'artiglieria']}}};
// nebbia fino al 22 dicembre, poi cielo aperto e due incursioni americane al giorno
export const meteo=t=>t<8?'fumo':'sereno',CIELO='D',RAID=2;
// poco carburante: ogni giorno si muovono solo alcuni corazzati, uno in più per ogni deposito preso. Il primo giorno gli americani sono sorpresi
export const CARB=3,PRONTI=4;
export const ordini=(g,s)=>s==='R'?{n:CARB+PUNTI.filter(p=>p.d&&g.own[p.i]==='R').length,t:['car']}:g.t===1?{n:PRONTI}:null;
// si vince con un ponte sulla Mosa ancora collegato alle strade tedesche
export const presa=(g,E)=>{const F=E.rifornite(g,'R');return PUNTI.some(p=>p.m&&g.own[p.i]==='R'&&F.has(p.i))};
export const doti=({g,u,e,da},A)=>{if(u.s==='R'&&g.t===1)A.push(['Attacco a sorpresa',3]);if(u.t==='car')if(u.s==='D')A.push(['Patton: avanti i corazzati',2]);else if(STRADE.has(lato(da,e.x)))A.push(['Manteuffel: colpo lungo la strada',2])};
export const neve=1,PULISCE=1,ZC={R:'GER',D:'USA'},ORLO={R:'#33383f',D:'#27502f'},VELO={R:'#20283c2e',D:'#3f8a4a12'};
export const PARTE={R:'AX',D:'AL'},STELLA='#f4f7f7';
