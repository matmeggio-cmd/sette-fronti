// Europa, 1805. Proiezione conica conforme; i confini del 1805 nascono raggruppando le province odierne (Natural Earth).
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';
export const id='napoleone',W=1800,H=1300,PREC=.03;
const rad=Math.PI/180,a=40*rad,b=56*rad,n=Math.log(Math.cos(a)/Math.cos(b))/Math.log(Math.tan(Math.PI/4+b/2)/Math.tan(Math.PI/4+a/2)),F=Math.cos(a)*Math.tan(Math.PI/4+a/2)**n/n,rho=l=>F/Math.tan(Math.PI/4+l*rad/2)**n,L0=14,K=2700,Y0=rho(60.4);
export const proj=(o,l)=>{const r=rho(l),t=n*(o-L0)*rad;return[K*r*Math.sin(t)+945,K*(r*Math.cos(t)-Y0)+88]};
export const DEAD=['Morocco','Algeria','Tunisia','Libya','Andorra','Switzerland','Liechtenstein','Norway','Sweden','Finland','Aland','Georgia','Isle of Man','Anatolia'];
// Turchia: solo la parte europea si gioca. Le toppe chiudono i buchi delle province che mancano nell'archivio
const TU=JSON.parse(gunzipSync(fs.readFileSync(new URL('./province.json.gz',import.meta.url)))).Turkey,EU=['Edirne','Kirklareli','Tekirdag','Istanbul'];
export const PV={Turkey:TU.filter(p=>EU.includes(p[0])),Anatolia:TU.filter(p=>!EU.includes(p[0])),
  Toppe:[['ill',[[[13.75,46.35,14.6,46.36,15.2,46.62,15.7,46.7,16.05,46.82,16.5,46.5,16.2,46.28,15.75,46.2,15.5,45.85,15.1,45.55,14.6,45.6,13.8,45.65,13.8,46]]]],['lon',[[[-.45,51.35,.2,51.35,.2,51.75,-.45,51.75]]]],['lan',[[[-3,53.3,-2,53.3,-2,54,-2.9,54]]]],['mac',[[[20.9,41.3,22.6,41.3,22.6,42.1,20.9,42.1]]]]]};
const AT='Austria',DE='Germany',PL='Poland',CZ='Czech Republic',SK='Slovakia',HU='Hungary',RO='Romania',UA='Ukraine',IT='Italy',FR='France',RU='Russia',TR='Turkey',GB='United Kingdom',ES='Spain',HR='Croatia',SI='Slovenia',BE='Belgium',NL='Netherlands';
const D=(...l)=>({[DE]:l});
export const T={
  nppar:{n:'Parigi',o:'ZFR',sv:5,r:[3,2,4],ind:1,cap:1,vc:'Parigi',c:[FR],s:[[2.4,48.7],[1.5,48.1],[2.6,47.3],[1,49.3],[4.2,48.8],[5.2,49.2],[0,48.6]],at:[2.2,48.2]},
  npbel:{n:'Belgio',o:'ZFR',sv:3,r:[1,3,1],ind:1,vc:'Anversa',c:[BE,'Luxembourg',FR],s:[[4.6,50.8],[2.6,50.3],[3.4,49.7]],at:[4.2,50.5]},
  npgua:{n:'Bretagna-Guascogna',o:'ZFR',sv:2,r:[1,1,3],c:[FR],s:[[-2.5,48],[-.8,46.5],[-.4,44.8],[.6,43.7],[1.6,45.2]],at:[0,45.6]},
  nplio:{n:'Lione-Provenza',o:'ZFR',sv:3,r:[2,2,2],ind:1,vc:'Lione',c:[FR],s:[[4.6,45.6],[6.4,45.4],[5.5,43.8],[3.2,44.4],[4.7,46.9],[9,42.2]],at:[4.5,45.2]},
  npren:{n:'Alsazia-Renania',o:'ZFR',sv:3,r:[1,3,1],ind:1,vc:'Magonza',c:[FR,DE],s:[[7.3,48.3],[6.6,48.7],[6.3,47.6]],pv:D('Rheinland-Pfalz','Saarland','Nordrhein-Westfalen','Hessen'),at:[7.5,50.4]},
  npola:{n:'Olanda',o:'ZFR',sv:2,r:[2,0,1],vc:'Amsterdam',c:[NL],s:[[5.5,52.3]],at:[5.6,52.2]},
  nphan:{n:'Hannover',o:'ZFR',sv:2,r:[1,1,1],vc:'Amburgo',c:[DE],s:[],pv:D('Niedersachsen','Hamburg','Bremen'),at:[9.6,52.8]},
  npbav:{n:'Baviera-Svevia',o:'ZFR',sv:2,r:[0,2,3],vc:'Ulma',c:[DE],s:[],pv:D('Bayern','Baden-Württemberg'),at:[10.6,48.6]},
  npmil:{n:'Lombardia-Piemonte',o:'ZFR',sv:3,r:[1,2,3],ind:1,vc:'Milano',c:[IT],s:[[9.2,45.4],[7.8,44.8],[10.4,44.6],[8.9,44.3]],at:[8.7,45]},
  nptos:{n:'Toscana-Lazio',o:'ZFR',sv:2,r:[0,1,2],vc:'Roma',c:[IT,'San Marino','Vatican'],s:[[11.2,43.5],[12.6,42.2],[12.9,43.4],[11.7,44.4]],at:[12.1,42.9]},
  npmad:{n:'Castiglia',o:'ZFR',sv:2,r:[1,1,1],vc:'Madrid',c:[ES],s:[[-3.7,40.3],[-5.5,41.5],[-6.8,43],[-4,42.6],[-6,39.6],[-2.6,40]],at:[-4.4,41.2]},
  npcat:{n:'Catalogna-Aragona',o:'ZFR',sv:1,r:[0,1,1],vc:'Saragozza',c:[ES],s:[[1.3,41.7],[-.7,41.3],[-.5,39.6],[-1.6,42.7]],at:[-.3,41.4]},
  npand:{n:'Andalusia',o:'ZFR',sv:2,r:[1,0,2],vc:'Cadice',c:[ES],s:[[-4.8,37.4],[-1.8,38],[-3,37.4]],at:[-4,37.7]},
  nplon:{n:'Londra',o:'ZUK',sv:5,r:[2,1,2],ind:1,cap:1,vc:'Londra',c:[GB],pv:{Toppe:['lon']},s:[[-.3,51.7],[-3,51],[-1.3,52.4],[-3.8,52.2],[1,52.5]],at:[-1.2,51.9]},
  npsco:{n:'Scozia-Irlanda',o:'ZUK',sv:3,r:[1,2,1],ind:1,c:[GB,'Ireland'],s:[[-2,54.3],[-3.8,56.5],[-1.2,53.8],[-7,54]],pv:{Toppe:['lan']},at:[-3.5,55.6]},
  nppor:{n:'Portogallo',o:'ZUK',sv:2,r:[1,0,1],vc:'Lisbona',c:['Portugal'],s:[[-8,39.5]],at:[-8,39.8]},
  npnap:{n:'Regno di Napoli',o:'ZUK',sv:2,r:[0,0,1],vc:'Napoli',c:[IT],s:[[14.8,40.9],[16.5,41],[16.3,39.2],[14.2,41.9]],at:[15.4,40.9]},
  npsic:{n:'Sicilia-Sardegna',o:'ZUK',sv:1,r:[0,1,0],c:[IT,'Malta'],s:[[14.2,37.5],[9,40]],at:[14.1,37.55]},
  npvie:{n:'Vienna',o:'ZAU',sv:4,r:[2,1,2],ind:1,cap:1,vc:'Vienna',c:[AT],s:[[15.8,48.2],[14.2,48],[15.2,47.2],[16.3,47.6]],at:[15.2,47.8]},
  npboe:{n:'Boemia',o:'ZAU',sv:3,r:[0,2,1],ind:1,vc:'Praga',c:[CZ],s:[[14.2,50],[14.4,49],[15.4,50.1]],at:[14.2,49.9]},
  npmor:{n:'Moravia',o:'ZAU',sv:1,r:[0,0,1],vc:'Austerlitz',c:[CZ],s:[[17.2,49.3],[17.8,49.8]],at:[17.1,49.35]},
  nptir:{n:'Tirolo-Salisburgo',o:'ZAU',sv:1,r:[0,1,0],c:[AT,IT],s:[[11.3,46.8],[13.2,47.3],[13.8,46.7],[11.2,46.4],[10,47.2]],at:[12.2,46.95]},
  npven:{n:'Veneto',o:'ZAU',sv:2,r:[1,0,1],vc:'Venezia',c:[IT],s:[[12.2,45.6],[13.2,46],[11,45.4]],at:[12,45.6]},
  npill:{n:'Illiria',o:'ZAU',sv:1,r:[0,0,1],c:[SI,HR],s:[[15,45.5]],pv:{[IT]:['Trieste','Gorizia'],Toppe:['ill']},at:[15.6,45.6]},
  npung:{n:'Ungheria',o:'ZAU',sv:3,r:[1,1,2],ind:1,vc:'Buda',c:[HU,SK,RO],s:[[19.5,47.5],[23.6,46.9],[22,46],[24.5,46.2]],pv:{'Republic of Serbia':['Severno-Backi','Zapadno-Backi','Južno-Backi','Srednje-Banatski','Severno-Banatski','Južno-Banatski']},at:[20,47.2]},
  npgal:{n:'Galizia',o:'ZAU',sv:2,r:[0,0,1],vc:'Cracovia',c:[PL,UA],s:[[20.6,49.9],[22.3,50],[24.2,49.4],[25.3,49.3],[24.6,48.6],[25.9,48.2]],pv:{},at:[23,49.7]},
  npber:{n:'Berlino',o:'ZPR',sv:4,r:[1,2,2],ind:1,cap:1,vc:'Berlino',c:[DE,PL],s:[[15.3,52.3],[15.4,53.6]],pv:D('Berlin','Brandenburg','Mecklenburg-Vorpommern','Sachsen-Anhalt'),at:[13.4,52.7]},
  npsas:{n:'Sassonia',o:'ZPR',sv:3,r:[1,1,1],ind:1,vc:'Lipsia',c:[DE],s:[],pv:D('Sachsen','Thüringen'),at:[13.2,51]},
  npsle:{n:'Slesia',o:'ZPR',sv:2,r:[0,2,1],ind:1,vc:'Breslavia',c:[PL],s:[[16.4,51.1],[17.9,50.6],[18.9,50.3]],at:[16.8,51.1]},
  npvar:{n:'Varsavia-Posnania',o:'ZPR',sv:2,r:[0,0,2],vc:'Varsavia',c:[PL],s:[[21,52.4],[17.2,52.4],[19.4,51.6],[22.9,53.2],[22.8,51.3],[20.8,50.9],[18.5,52.9]],at:[20.6,52.2]},
  npkon:{n:'Prussia orientale',o:'ZPR',sv:2,r:[1,0,1],vc:'Königsberg',c:[PL],s:[[20.6,53.8],[18,54.1]],pv:{[RU]:['Kaliningrad']},at:[20.4,54]},
  nppie:{n:'San Pietroburgo',o:'ZRU',sv:4,r:[1,1,2],ind:1,cap:1,vc:'San Pietroburgo',cl:'nor',c:[RU,'Estonia'],s:[[31.5,59.6],[33,63],[29,57.5],[32.5,58.4],[26,59]],at:[30.6,58.9]},
  nplit:{n:'Livonia-Lituania',o:'ZRU',sv:2,r:[1,0,1],vc:'Vilna',cl:'nor',c:['Latvia','Lithuania'],s:[[24.5,56]],at:[24.4,55.9]},
  npmin:{n:'Bielorussia',o:'ZRU',sv:1,r:[0,0,1],vc:'Minsk',cl:'nor',c:['Belarus'],s:[[28,53.5]],at:[27.6,53.5]},
  npsmo:{n:'Smolensk',o:'ZRU',sv:2,r:[0,1,1],vc:'Smolensk',cl:'nor',c:[RU],s:[[32.6,55],[34.2,54.2],[33.4,53.2],[34.5,56.8]],at:[33.4,54.6]},
  npmos:{n:'Mosca',o:'ZRU',sv:4,r:[1,2,2],ind:1,vc:'Mosca',cl:'nor',c:[RU],s:[[37.6,55.7],[39.6,57.6],[37.6,54],[40,54.5],[36.4,51.7],[39,52.5],[37.4,50.7],[36.2,53]],at:[37.4,55]},
  npkie:{n:'Ucraina',o:'ZRU',sv:3,r:[0,1,3],ind:1,vc:'Kiev',c:[UA],s:[[30.5,50.3],[27.5,49.6],[34,50],[25.5,51],[32,49.2],[36.4,49.6]],at:[30.4,49.8]},
  npode:{n:'Nuova Russia',o:'ZRU',sv:2,r:[1,0,1],vc:'Odessa',c:[UA,RU],s:[[31.4,47.2],[35,47],[35,48.2],[38,48.2],[34.3,45.3],[40.5,47.5],[32.3,48.2]],pv:{},at:[33.8,47.2]},
  npdan:{n:'Danimarca',o:'NEU',sv:2,r:[1,0,1],g:{inf:5,art:1},vc:'Copenaghen',tr:'mat',c:['Denmark',DE],s:[[9.5,56]],pv:D('Schleswig-Holstein'),at:[9.2,55.6]},
  npser:{n:'Serbia-Grecia',o:'NEU',sv:1,r:[0,2,1],g:{inf:5},tr:'iron',vc:'Atene',c:['Republic of Serbia','Bosnia and Herzegovina','Montenegro','Kosovo','Macedonia','Albania','Greece'],s:[[21,43]],pv:{Toppe:['mac']},at:[20.9,43.6]},
  npval:{n:'Valacchia-Moldavia',o:'NEU',sv:1,r:[1,0,2],g:{inf:4},vc:'Bucarest',c:[RO,'Moldova'],s:[[26.4,44.8],[27.4,46.6],[24,44.4],[26.4,47.6]],at:[26.2,45]},
  npcos:{n:'Rumelia',o:'NEU',sv:3,r:[1,1,2],g:{inf:7,art:2},vc:'Costantinopoli',c:['Bulgaria',TR],s:[[26,42.5]],at:[25.2,42.6]},
};
export const S={npsnd:['Mare del Nord',[[3,56]]],npsma:['Canale della Manica',[[-1.2,50.2]]],npsat:['Oceano Atlantico',[[-11,51]]],npsbi:['Golfo di Biscaglia',[[-5,46]]],npstr:['Largo di Trafalgar',[[-9.6,37]]],npsbl:['Mar Baltico',[[18.5,56]]],npsfi:['Golfo di Finlandia',[[25,59.8]]],
  npsoc:['Mediterraneo occidentale',[[5.5,40.5]]],npsti:['Mar Tirreno',[[12,39.6]]],npsad:['Mare Adriatico',[[16,42.8]]],npsio:['Mar Ionio',[[18.3,37]]],npseg:['Mare Egeo',[[25,38.6]]],npsne:['Mar Nero',[[32,44]]]};
export const STRAITS=[['npseg','npsne',['npcos'],'Dardanelli']];
export const DAMS=[[[25.8,40.5],[26.6,39.6]],[[28.6,41.4],[29.5,41]],[[35.8,45.6],[37,45]]];
export const NOLINK=[];
export const CONVOYS=[['npsma','nplon',1,1,1],['npsat','npsco',1,1,1],['npstr','nppor',1,0,1],['npsbi','npgua',0,1,1],['npstr','npand',1,0,1],['npsoc','nplio',1,0,1],['npsnd','npola',1,0,1],['npsad','npven',1,0,1],['npsbl','npkon',1,0,1],['npsfi','nppie',1,1,0],['npsne','npode',1,0,1],['npsti','npnap',0,0,1]];
export const RELIEF=[['m',6.4,44.4,7.4,46,8,.35],['m',7.4,46.2,13.6,47,14,.3],['m',10,44.4,16,40,9,.25],['m',19.4,49.2,24.8,47.9,9,.25],['m',25.3,46.2,22.8,45.3,7,.25],['m',15.8,44.6,20,42.4,9,.35],['m',21,40.6,22.2,38.6,5,.3],['m',-1.4,42.9,2.6,42.4,7,.15],['m',-6.6,42.9,-3.6,43,4,.1],['m',-6,40.3,-3.4,40.9,4,.15],['m',-4.6,37.3,-2.8,37.1,4,.15],['m',2.6,44.6,3.4,45.6,4,.3],['m',-4.8,57.2,-3.4,56.9,4,.3],['m',22.8,42.7,25.5,42.7,5,.15],['m',12.6,50.5,16.8,50.3,6,.12],['f',28.5,59.6,36,58.8,13,.7],['f',26,53,30.6,52.2,10,.5],['f',32,55.8,35.8,54.2,9,.5],['f',22.4,56.6,26.8,55,6,.5],['f',8.1,48.1,8.4,48.6,3,.15],['f',9.4,51,10.6,50.3,4,.3],['f',20.8,53.8,23.2,53.4,5,.25],['f',4.9,50,5.8,49.8,3,.12],['f',38.8,57,40.4,55.6,6,.5],['f',29,51.2,33.5,51.8,6,.4]];
export const GRID=[[40,50,60],[-20,-10,0,10,20,30,40]];
