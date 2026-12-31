// Russia, primavera 1919. Conica conforme con due pieghe morbide: la Siberia oltre il Volga e il Grande Nord sono accorciati, così le pianure dove si combatte restano larghe.
export const id='russia',W=1800,H=1330,FINI=1,MIN=30,PREC=.03;
const rad=Math.PI/180,a=46*rad,b=62*rad,n=Math.log(Math.cos(a)/Math.cos(b))/Math.log(Math.tan(Math.PI/4+b/2)/Math.tan(Math.PI/4+a/2)),F=Math.cos(a)*Math.tan(Math.PI/4+a/2)**n/n,rho=l=>F/Math.tan(Math.PI/4+l*rad/2)**n,L0=42,K=2960;
const EST=[56,11],NORD=[60,7],piega=(v,[da,k])=>v>da?da+k*Math.log(1+(v-da)/k):v,Y0=rho(piega(69.6,NORD));
export const proj=(o,l)=>{const r=rho(piega(l,NORD)),t=n*(piega(o,EST)-L0)*rad;return[K*r*Math.sin(t)+880,K*(r*Math.cos(t)-Y0)+22]};
const RU='Russia',UA='Ukraine',BY='Belarus',PL='Poland',KZ='Kazakhstan';
export const DEAD=['Resto','Finland','Sweden','Norway','Germany','Romania','Moldova','Hungary','Slovakia','Czech Republic','Bulgaria','Turkey','Iran','Armenia','Turkmenistan','Uzbekistan','Austria','Republic of Serbia','Kyrgyzstan','China','Mongolia'];
const N=(pv,x={})=>({c:[],s:[],pv,...x});
export const T={
 rvmos:{n:'Mosca',o:'LMO',sv:5,r:[1,3,3],ind:1,cap:1,vc:'Mosca',lm:'mos',...N({[RU]:['Moskva','Moskovskaya','Kaluga','Tula']}),at:[37.4,55.35]},
 rvyar:{n:'Jaroslavl’',o:'LMO',sv:2,r:[0,1,2],...N({[RU]:["Yaroslavl'",'Kostroma','Ivanovo','Vladimir']}),at:[41.2,57.4]},
 rvniz:{n:'Nižnij Novgorod',o:'LMO',sv:3,r:[1,2,1],ind:1,vc:'Nižnij Novgorod',lm:'rus',...N({[RU]:['Nizhegorod','Mordovia','Chuvash','Mariy-El']}),at:[44.6,56]},
 rvkaz:{n:'Kazan’',o:'LMO',sv:2,r:[1,1,1],vc:'Kazan’',lm:'rus',...N({[RU]:['Tatarstan']}),at:[50.6,55.5]},
 rvsam:{n:'Samara',o:'LMO',sv:3,r:[1,1,2],vc:'Samara',lm:'rus',...N({[RU]:['Samara',"Ul'yanovsk"]}),at:[50.2,53.4]},
 rvsar:{n:'Saratov',o:'LMO',sv:2,r:[0,1,3],ind:1,vc:'Saratov',lm:'sta',...N({[RU]:['Saratov','Penza']}),at:[46.4,51.8]},
 rvtam:{n:'Tambov',o:'LMO',sv:2,r:[0,0,3],...N({[RU]:['Tambov','Lipetsk',"Ryazan'"]}),at:[40.9,53.3]},
 rvvor:{n:'Voronež',o:'LMO',sv:2,r:[0,0,3],vc:'Voronež',lm:'rus',...N({[RU]:['Voronezh','Belgorod']}),at:[40,51]},
 rvorl:{n:'Orël-Kursk',o:'LMO',sv:2,r:[0,1,2],vc:'Orël',lm:'rus',...N({[RU]:['Orel','Kursk','Bryansk']}),at:[35.9,52.3]},
 rvcar:{n:'Caricyn',o:'LMO',sv:3,r:[1,2,0],ind:1,vc:'Caricyn',lm:'sta',...N({[RU]:['Volgograd']}),at:[44.2,49.5]},
 rvast:{n:'Astrachan’',o:'LMO',sv:2,r:[1,0,1],vc:'Astrachan’',lm:'rus',...N({[RU]:["Astrakhan'",'Kalmyk']}),at:[46.6,46.9]},
 rvpie:{n:'Pietrogrado',o:'LPI',sv:5,r:[1,3,2],ind:1,cap:1,vc:'Pietrogrado',lm:'gug',cl:'nor',...N({[RU]:['Leningrad','City of St. Petersburg']}),at:[31.6,59.6]},
 rvnov:{n:'Novgorod-Tver’',o:'LPI',sv:2,r:[0,1,2],...N({[RU]:['Novgorod',"Tver'"]}),at:[34,57.6]},
 rvvol:{n:'Vologda',o:'LPI',sv:2,r:[0,1,2],vc:'Vologda',lm:'rus',cl:'nor',...N({[RU]:['Vologda']}),at:[40.5,59.7]},
 rvvja:{n:'Vjatka',o:'LPI',sv:2,r:[0,2,1],ind:1,vc:'Vjatka',lm:'rus',cl:'nor',...N({[RU]:['Kirov','Udmurt']}),at:[49.8,58.4]},
 rvsmo:{n:'Smolensk',o:'LPI',sv:2,r:[0,1,1],vc:'Smolensk',lm:'rus',...N({[RU]:['Smolensk'],[BY]:['Vitebsk','Mogilev']}),at:[31.8,54.8]},
 rvmin:{n:'Minsk',o:'LPI',sv:2,r:[0,0,2],vc:'Minsk',lm:'rus',...N({[BY]:['Minsk','City of Minsk','Gomel']}),at:[28,53.5]},
 rvkie:{n:'Kiev',o:'LPI',sv:3,r:[0,1,3],ind:1,vc:'Kiev',lm:'rus',...N({[UA]:['Kiev','Kiev City','Zhytomyr','Chernihiv','Cherkasy','Vinnytsya',"Khmel'nyts'kyy"]}),at:[30.4,50.2]},
 rvcha:{n:'Char’kov',o:'LMO',sv:3,r:[0,2,2],ind:1,vc:'Char’kov',lm:'sta',...N({[UA]:['Kharkiv','Sumy','Poltava']}),at:[35.6,49.6]},
 rvode:{n:'Odessa',o:'LPI',sv:2,r:[0,0,3],vc:'Odessa',lm:'sta',...N({[UA]:['Odessa','Mykolayiv','Kirovohrad']}),at:[31.4,47.6]},
 rvmac:{n:'Guljaj-Pole',o:'NEU',sv:2,r:[0,1,2],g:{inf:4,arm:1},...N({[UA]:['Zaporizhzhya',"Dnipropetrovs'k",'Kherson']}),at:[35.1,47.6]},
 rvcri:{n:'Crimea',o:'LDE',sv:2,r:[0,0,1],vc:'Sebastopoli',lm:'rus',...N({[UA]:['Crimea','Sevastopol'],[RU]:['Crimea','Sevastopol']}),at:[34.3,45.4]},
 rvdon:{n:'Bacino del Donec',o:'LDE',sv:3,r:[1,3,0],ind:1,vc:'Juzovka',lm:'sta',...N({[UA]:["Donets'k","Luhans'k"]}),at:[38.3,48.4]},
 rvros:{n:'Rostov',o:'LDE',sv:3,r:[1,1,2],ind:1,vc:'Rostov',lm:'sta',...N({[RU]:['Rostov']}),at:[41.4,47.6]},
 rvkub:{n:'Ekaterinodar',o:'LDE',sv:4,r:[2,1,3],ind:1,cap:1,vc:'Ekaterinodar',lm:'rus',...N({[RU]:['Krasnodar','Adygey']}),at:[39.1,45.5]},
 rvsta:{n:'Stavropol’-Terek',o:'LDE',sv:2,r:[2,0,2],...N({[RU]:["Stavropol'",'Karachay-Cherkess','Kabardin-Balkar','North Ossetia','Ingush','Chechnya','Dagestan']}),at:[43.6,44.7]},
 rvcau:{n:'Transcaucasia',o:'NEU',sv:3,r:[4,0,1],g:{inf:4,art:1},vc:'Baku',lm:'sta',...N({Georgia:'*',Azerbaijan:'*'}),at:[44.6,41.9]},
 rvoms:{n:'Omsk',o:'LKO',sv:4,r:[1,2,3],ind:1,cap:1,vc:'Omsk',lm:'sta',cl:'nor',...N({[RU]:['Omsk',"Tyumen'"],[KZ]:['North Kazakhstan','Aqmola','Pavlodar','Astana']}),at:[72.6,55.4]},
 rvtom:{n:'Siberia centrale',o:'LKO',sv:3,r:[1,1,2],ind:1,vc:'Tomsk',lm:'rus',cl:'nor',...N({[RU]:['Novosibirsk','Tomsk','Kemerovo','Altay','Gorno-Altay','Khakass','Krasnoyarsk','Tuva','Irkutsk'],[KZ]:['East Kazakhstan']}),at:[83,56]},
 rvcel:{n:'Čeljabinsk',o:'LKO',sv:3,r:[1,2,1],ind:1,vc:'Čeljabinsk',lm:'sta',...N({[RU]:['Chelyabinsk','Kurgan'],[KZ]:['Qostanay']}),at:[62.2,54.3]},
 rvekb:{n:'Ekaterinburg',o:'LKO',sv:3,r:[0,3,1],ind:1,vc:'Ekaterinburg',lm:'sta',cl:'nor',...N({[RU]:['Sverdlovsk']}),at:[61,57.8]},
 rvper:{n:'Perm’',o:'LKO',sv:2,r:[0,2,1],vc:'Perm’',lm:'rus',cl:'nor',...N({[RU]:["Perm'"]}),at:[56.3,58.3]},
 rvufa:{n:'Ufa',o:'LKO',sv:2,r:[1,1,1],vc:'Ufa',lm:'rus',...N({[RU]:['Bashkortostan']}),at:[56.4,54.3]},
 rvorb:{n:'Orenburg-Ural’sk',o:'LKO',sv:2,r:[1,0,2],vc:'Orenburg',lm:'rus',...N({[RU]:['Orenburg'],[KZ]:['West Kazakhstan','Aqtöbe','Atyrau']}),at:[55,50.9]},
 rvarc:{n:'Arcangelo',o:'LKO',sv:3,r:[1,0,2],vc:'Arcangelo',lm:'rus',cl:'nor',...N({[RU]:["Arkhangel'sk",'Nenets','Komi']}),at:[43.6,63.2]},
 rvmur:{n:'Murmansk',o:'LKO',sv:2,r:[1,1,0],vc:'Murmansk',lm:'rus',cl:'nor',...N({[RU]:['Murmansk','Karelia']}),at:[34,64.4]},
 rvpsk:{n:'Pskov',o:'LKO',sv:2,r:[0,0,2],vc:'Pskov',lm:'rus',...N({[RU]:['Pskov']}),at:[29.3,57.1]},
 rvest:{n:'Estonia e Lettonia',o:'NEU',sv:2,r:[0,1,1],g:{inf:4,art:1},vc:'Riga',lm:'pol',...N({Estonia:'*',Latvia:'*'}),at:[25.3,57.7]},
 rvvar:{n:'Varsavia',o:'LPO',sv:5,r:[1,2,3],ind:1,cap:1,vc:'Varsavia',lm:'pol',...N({[PL]:['Masovian','Łódź','Kuyavian-Pomeranian','Greater Poland','Pomeranian','Podlachian','Warmian-Masurian']}),at:[21,52.3]},
 rvcra:{n:'Cracovia-Lublino',o:'LPO',sv:3,r:[1,2,1],ind:1,vc:'Cracovia',lm:'pol',...N({[PL]:['Lesser Poland','Świętokrzyskie','Lublin','Subcarpathian','Silesian','Opole']}),at:[21.4,50.6]},
 rvbre:{n:'Brest-Litovsk',o:'LPO',sv:2,r:[0,0,2],vc:'Brest-Litovsk',lm:'pol',...N({[BY]:['Brest','Grodno'],Lithuania:['Vilniaus','Alytaus']}),at:[25.3,52.8]},
 rvleo:{n:'Leopoli-Volinia',o:'LPO',sv:3,r:[2,0,2],vc:'Leopoli',lm:'pol',...N({[UA]:["L'viv","Ternopil'","Ivano-Frankivs'k",'Volyn','Rivne']}),at:[24.8,50.1]}};
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';const PF=JSON.parse(gunzipSync(fs.readFileSync(new URL('./province-fini.json.gz',import.meta.url))));
for(const k in T)for(const c in T[k].pv)if(T[k].pv[c]==='*')T[k].pv[c]=PF[c].map(p=>p[0]);
// le province senza territorio (Kaliningrad, steppe del sud, taiga del nord) restano terra fuori gioco
const presi={};for(const k in T)for(const c in T[k].pv)(presi[c]??=new Set()),T[k].pv[c].forEach(n=>presi[c].add(n));
export const PV={Resto:Object.keys(presi).flatMap(c=>PF[c].filter(p=>!presi[c].has(p[0])))};for(const c in presi)PV[c]=PF[c].filter(p=>presi[c].has(p[0]));
export const S={rvsba:['Mar Baltico',[[20,56.6],[19.5,58.6]]],rvsfi:['Golfo di Finlandia',[[27,59.85]]],
 rvsbi:['Mar Bianco',[[37.5,65.6],[40.6,66.4]]],rvsgl:['Mar di Barents',[[42,69.3],[50,69.6]]],
 rvsno:['Mar Nero occidentale',[[31,44]]],rvsne:['Mar Nero orientale',[[37.6,43.4]]],rvsaz:['Mar d’Azov',[[36.6,46.1]]],rvscs:['Mar Caspio',[[50,42.5],[50.6,45]]]};
export const LINKS=[['rvcri','rvkub']];export const NOLINK=[['rvarc','rvekb'],['rvmur','rvvol']];
export const STRAITS=[];
export const CONVOYS=[['rvsbi','rvarc',1,0,1],['rvsgl','rvmur',1,1,0],['rvsne','rvkub',1,1,1],['rvsno','rvode',0,0,1],['rvsfi','rvpie',1,0,1],['rvscs','rvast',1,0,0],['rvscs','rvcau',1,0,0]];
export const RELIEF=[['m',59.6,52.6,58.6,55,12,.35],['m',58.7,55.4,59.4,60,16,.35],['m',60,61,63,66,12,.4],['m',40.6,43.6,44,42.8,9,.22],['m',44.4,42.7,47.6,41.6,10,.22],['m',23.2,48.7,24.8,48.1,5,.15],['m',19.4,49.4,22.4,49.2,5,.1],['m',31.5,68,34.5,67.6,6,.3],['m',86,50.5,90,52.5,8,.6],['m',44,40.4,46,39.8,5,.2],
 ['f',36,61,41,61.4,10,.5],['f',44,61.5,49,63.5,16,.8],['f',52,62.5,56.5,64.5,14,.7],['f',46,58,48.6,59.6,9,.45],['f',32,58.4,34.8,58.6,6,.4],['f',42.4,58.4,44.6,59,7,.35],['f',27.3,52.2,29.4,52,8,.25],['f',62,59.6,64,59,8,.4],['f',69,58,72,59,10,.6],['f',82,58.5,90,59.5,14,1],['f',31.8,66,33.6,65.6,6,.4],['f',54.5,60.2,57.5,60.4,8,.35],['f',26,58.8,26.8,57,5,.2],['f',33,53.4,34.4,53,5,.2]];
export const GRID=[[40,45,50,55,60,65,70],[20,30,40,50,60,75,95]];
export const FIUMI=[
 [4.2,[[47.9,46.2],[47,47.4],[46.4,48.3],[44.7,48.6],[45.2,49.6],[46,51.4],[47.6,52],[48.6,53.1],[49.8,53.3],[49.3,53.9],[48.6,54.6],[49,55.7],[47.4,56.1],[45.6,56.2],[44,56.35],[42.9,57.2],[40.9,57.75],[39.5,57.9],[38.6,58.1],[37.4,57.3],[36,56.85],[34.4,56.4],[33,56.9]]],
 [3,[[49.2,55.3],[51.6,55.7],[53.4,56.2],[55.8,57.6],[56.4,58.6],[56.6,60]]],
 [3,[[39.4,47.15],[40.8,47.55],[42.7,47.7],[43.5,48.7],[42.2,49.6],[40.2,49.7],[39.2,50.9],[39,52.6],[38.6,53.6]]],
 [3.4,[[32.3,46.6],[33.4,46.75],[34.6,47.4],[35.1,48.2],[34,48.95],[32.2,49.5],[30.7,50.3],[30.6,51.6],[30.3,53],[30.9,54.4],[32.4,54.9]]],
 [2.6,[[30.4,46.3],[29,47.9],[27,48.55],[25,48.95]]],[2.6,[[18.95,54.3],[18.7,53.1],[20.2,52.5],[21.2,52.1],[21.7,51.2],[21.3,50.5],[20,50.05]]],
 [3,[[40.4,64.65],[41.6,63.8],[42.4,62.6],[45,61.7],[46.4,60.8],[44,60],[42.4,59.8]]],[2.2,[[24.1,57],[26,56.45],[27.5,55.9],[29.8,55.4],[31.2,56]]],
 [2.6,[[51.8,47],[51.5,48.6],[51.4,51.1],[53.4,51.6],[55.2,51.7],[57.6,51.2],[58.8,52.6],[59.2,53.8]]],
 [3.2,[[69,61],[68.6,59.5],[70.6,57.8],[73,56.6],[73.4,54.9],[75.5,53.5],[77,52.3]]],[3,[[78,61],[81,59],[84,57.4],[83,55],[84,53]]],[2.4,[[68.4,58.1],[66.5,57.1],[65.4,55.4],[63.6,53.2]]]];
