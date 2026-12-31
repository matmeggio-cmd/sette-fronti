// Seconda guerra punica, 218 a.C. Proiezione conica conforme; popoli e colonie nascono raggruppando le province odierne.
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';
export const id='roma',W=1800,H=1060,FINI=1,MAXD=999;
const rad=Math.PI/180,a=35*rad,b=45*rad,n=Math.log(Math.cos(a)/Math.cos(b))/Math.log(Math.tan(Math.PI/4+b/2)/Math.tan(Math.PI/4+a/2)),F=Math.cos(a)*Math.tan(Math.PI/4+a/2)**n/n,rho=l=>F/Math.tan(Math.PI/4+l*rad/2)**n,L0=6.5,K=4100,Y0=rho(46.9);
export const proj=(o,l)=>{const r=rho(l),t=n*(o-L0)*rad;return[K*r*Math.sin(t)+900,K*(r*Math.cos(t)-Y0)]};
// quali province formano ogni territorio
const Z={
 Spain:{rcgad:'Cádiz,Sevilla,Huelva,Málaga,Córdoba',rccst:'Jaén,Ciudad Real,Granada',rcnov:'Murcia,Almería,Albacete',rcsag:'Valencia,Castellón,Alicante,Teruel',rccel:'Soria,Guadalajara,Cuenca,Segovia,Madrid,Toledo,Ávila',rcile:'Zaragoza,Huesca,Lérida,Navarra,La Rioja',rcemp:'Gerona,Barcelona,Tarragona',rclus:'Badajoz,Cáceres',rcbal:'Baleares'},
 Portugal:{rclus:'Évora,Portalegre,Faro,Beja,Setúbal,Lisboa,Santarém,Castelo Branco,Leiria'},
 France:{rcnar:'Aude,Pyrénées-Orientales,Hérault,Tarn,Ariège,Haute-Garonne,Aveyron',rcrod:'Gard,Ardèche,Drôme,Isère,Rhône,Loire,Ain,Lozère',rcmas:'Bouches-du-Rhône,Var,Vaucluse,Alpes-Maritimes',rcalp:'Hautes-Alpes,Alpes-de-Haute-Provence,Savoie,Haute-Savoie',rcsar:'Haute-Corse,Corse-du-Sud'},
 Italy:{rcalp:'Aoste',rctau:'Turin,Cuneo,Asti,Alessandria',rcins:'Biella,Vercelli,Novara,Verbano-Cusio-Ossola,Varese,Como,Lecco,Sondrio,Milano,Monza e Brianza,Lodi,Pavia,Bergamo',rcpla:'Piacenza,Cremona,Mantova,Brescia',rcven:'Verona,Vicenza,Padova,Rovigo,Treviso,Venezia,Belluno,Udine,Pordenone,Gorizia,Trieste,Trento',rcboi:'Parma,Reggio Emilia,Modena,Bologna,Ferrara,Ravenna',rclig:'Genova,Savona,Imperia,La Spezia,Massa-Carrara',
  rcetr:'Firenze,Arezzo,Siena,Grosseto,Pisa,Livorno,Lucca,Pistoia,Prato',rcpic:'Rimini,Forlì-Cesena,Pesaro e Urbino,Ancona,Macerata,Fermo,Ascoli Piceno,Perugia,Terni',rcrom:'Roma,Viterbo,Latina,Frosinone,Rieti',rcsam:"L'Aquila,Isernia,Campobasso,Benevento,Avellino,Chieti,Pescara,Teramo",rccap:'Napoli,Caserta,Salerno',rcapu:'Foggia,Barletta-Andria Trani,Bari',rctar:'Taranto,Brindisi,Lecce',rcluc:'Potenza,Matera',rcbru:'Cosenza,Crotene,Catanzaro,Reggio Calabria,Vibo Valentia',
  rcsar:'Carbonia-Iglesias,Sassari,Nuoro,Olbia-Tempio,Oristrano,Medio Campidano,Cagliari,Ogliastra',rclil:'Trapani,Palermo,Agrigento',rcmes:'Messina,Enna,Caltanissetta',rcsir:'Catania,Siracusa,Ragusa'},
 Tunisia:{rccar:'Tunis,Ben Arous (Tunis Sud),Nabeul,Manubah,Zaghouan',rcuti:'Bizerte,Béja,Jendouba',rczam:'Le Kef,Siliana,Kassérine,Kairouan',rchad:'Sousse,Monastir,Mahdia,Sfax,Sidi Bou Zid',rclep:'Gabès,Médenine,Kebili,Gafsa,Tozeur'},
 Libya:{rclep:'An Nuqat al Khams,Az Zawiyah,Al Jifarah,Tajura\' wa an Nawahi al Arba,Al Marqab'},
 Algeria:{rccir:"El Tarf,Souk Ahras,Annaba,Skikda,Jijel,Guelma,Constantine,Mila,Oum el Bouaghi,Batna,Khenchela,Tébessa,Sétif",rcico:"Béjaïa,Tizi Ouzou,Boumerdès,Alger,Tipaza,Bordj Bou Arréridj,Bouira,Blida,Aïn Defla,Médéa,M'Sila,Chlef,Tissemsilt",rcmsa:'Mostaganem,Oran,Aïn Témouchent,Relizane,Saïda,Sidi Bel Abbès,Mascara,Tiaret,Tlemcen'},
 Morocco:{xx:'-'},
 Albania:{rcapo:'Dibër,Kukës,Shkodër,Lezhë,Tiranë,Durrës,Elbasan,Fier,Vlorë,Berat,Gjirokastër'},Montenegro:{rcapo:'Bar,Ulcinj,Podgorica,Cetinje,Kotor'},
 Greece:{rcmac:'Dytiki Makedonia,Ipeiros,Kentriki Makedonia,Thessalia,Dytiki Ellada,Stereá Elláda,Ionioi Nisoi'},Macedonia:{rcmac:'*'}};
Z.Albania.rcmac='Korçë';
const FUORI=['Slovenia','Croatia','Bosnia and Herzegovina','Kosovo','Republic of Serbia','Switzerland','Austria','Bulgaria','Germany','Hungary','Romania','Egypt','Liechtenstein','Andorra','San Marino'];
const Q=JSON.parse(gunzipSync(fs.readFileSync(new URL('./province-fini.json.gz',import.meta.url)))),zone={},grigio=[],visti=new Set();
for(const c in Z)for(const p of Q[c]){const k=Object.keys(Z[c]).find(k=>Z[c][k]==='*'||Z[c][k].split(',').includes(p[0]));visti.add(c+p[0]);if(k)(zone[k]??=[]).push(p);else grigio.push(p)}
for(const c in Z)for(const k in Z[c])if(Z[c][k]!=='*'&&k!=='xx')for(const x of Z[c][k].split(','))if(!visti.has(c+x))console.log('  provincia ignota:',c,x);
// toppe: comuni e piccoli stati che mancano nei dati lasciano buchi nella terraferma
const toppa=(k,x,y,X,Y)=>(k?(zone[k]??=[]):grigio).push(['toppa',[[[x,y,X,y,X,Y,x,Y]]]]);
toppa('rcmac',20.75,41.05,22.85,42.05);toppa('rcile',1.35,42.42,1.8,42.68);toppa('rcrod',4.85,44.28,5.12,44.45);toppa(0,13.8,45.62,15.6,46.45);
for(const c of FUORI)grigio.push(...(Q[c]||[]));
export const PV={...Object.fromEntries(Object.entries(zone).map(([k,l])=>['z_'+k,l])),z_fuori:grigio},DEAD=['z_fuori'];
const G=(k,n,o,sv,at,x={})=>['rc'+k,{n,o,sv,r:[0,0,1],c:['z_rc'+k],s:[at],at,...x}];
export const T=Object.fromEntries([
 G('gad','Gades','QBA',3,[-5.6,37.2],{ind:1,vc:'Gades',r:[2,0,1]}),G('cst','Castulo','QBA',2,[-3.6,38.2],{r:[2,2,0]}),G('nov','Nuova Cartagine','QBA',4,[-1.6,38.1],{ind:1,cap:1,vc:'Nuova Cartagine',r:[2,2,2]}),G('sag','Sagunto','QBA',3,[-.8,39.7],{vc:'Sagunto',r:[1,0,2]}),
 G('cel','Celtiberia','NEU',2,[-3.2,40.4],{r:[0,2,1],g:{inf:4,mec:1}}),G('lus','Lusitania','NEU',2,[-7.6,38.9],{r:[1,1,1],g:{inf:4}}),G('ile','Ilerda','QBA',2,[-.7,41.8],{r:[0,1,1]}),G('emp','Emporion','QSC',2,[1.6,41.6],{vc:'Emporion',r:[1,0,1]}),G('bal','Baleari','QCA',2,[3,39.6],{r:[1,0,1]}),
 G('nar','Narbona','QBA',2,[2.4,43.4],{r:[0,1,2]}),G('rod','Valle del Rodano','QGA',2,[4.9,45.1],{r:[0,1,1]}),G('mas','Marsiglia','QSC',3,[5.9,43.6],{ind:1,vc:'Marsiglia',r:[2,1,1]}),G('alp','Alpi','QGA',1,[6.4,44.9],{r:[0,0,0],isl:2}),
 G('tau','Taurasia','QSC',2,[7.7,44.8],{r:[0,1,1]}),G('ins','Insubria','QGA',4,[9.1,45.6],{ind:1,cap:1,vc:'Mediolanum',r:[1,2,4]}),G('pla','Piacenza','QRO',3,[10.1,45.2],{vc:'Piacenza',r:[0,1,2]}),G('ven','Padova','QRO',2,[11.9,45.8],{r:[1,0,2]}),G('boi','Felsina','QGA',3,[11,44.55],{ind:1,r:[0,2,2]}),G('lig','Liguria','QGA',2,[8.75,44.5],{r:[0,1,1]}),
 G('etr','Etruria','QSC',4,[11.2,43.3],{ind:1,cap:1,vc:'Arezzo',r:[1,3,3]}),G('pic','Piceno','QRO',2,[12.9,43.2],{r:[0,1,2]}),G('rom','Roma','QRO',5,[12.7,42],{ind:1,cap:1,vc:'Roma',r:[2,3,4]}),G('sam','Sannio','QRO',2,[14.2,41.8],{r:[0,1,1]}),G('cap','Capua','QRO',3,[14.35,41.05],{ind:1,vc:'Capua',r:[1,1,2]}),
 G('apu','Apulia','QRO',2,[16.1,41.1],{r:[0,0,3]}),G('tar','Taranto','QRO',3,[17.5,40.5],{ind:1,vc:'Taranto',r:[1,0,1]}),G('luc','Lucania','QRO',1,[16,40.5],{r:[0,1,1]}),G('bru','Bruzio','QRO',1,[16.4,39.2],{r:[0,1,1]}),
 G('sar','Sardegna','QRO',2,[9.1,40.1],{r:[0,1,2]}),G('lil','Lilibeo','QRO',3,[13.4,37.7],{vc:'Lilibeo',r:[1,0,2]}),G('mes','Messana','QRO',2,[14.6,37.9],{r:[1,0,1]}),G('sir','Siracusa','QRO',3,[14.8,37.2],{ind:1,vc:'Siracusa',r:[2,0,2]}),
 G('car','Cartagine','QCA',5,[10.2,36.6],{ind:1,cap:1,vc:'Cartagine',r:[2,2,3]}),G('uti','Utica','QCA',3,[9.2,36.9],{ind:1,vc:'Utica',r:[1,0,2]}),G('zam','Zama','QCA',2,[9.1,35.8],{r:[0,1,2]}),G('had','Adrumeto','QCA',2,[10.35,35.15],{ind:1,r:[0,1,2]}),G('lep','Leptis','QCA',2,[10.4,33.4],{cl:'des',r:[1,0,1]}),
 G('cir','Cirta','QCA',3,[6.7,36.1],{vc:'Cirta',r:[0,1,2]}),G('ico','Icosium','QCA',2,[3.4,36.1],{r:[1,0,1]}),G('msa','Siga','NEU',2,[.1,35.2],{r:[0,1,1],g:{inf:3,mec:2}}),
 G('apo','Apollonia','QRO',2,[19.9,41],{r:[1,1,0]}),G('mac','Macedonia','NEU',3,[21.35,40.2],{r:[1,1,1],g:{inf:6,arm:1,art:1}})]);
export const S={rcerc:['Colonne d’Ercole',[[-3,36.2],[-7.4,36.4]]],rcbae:['Mare delle Baleari',[[1.4,39.4]]],rcnum:['Mare di Numidia',[[4.5,37.7]]],rcgal:['Golfo dei Galli',[[4.6,42.4]]],rcsrd:['Mare Sardo',[[7.2,40]]],rclgu:['Mar Ligure',[[9,43.6]]],
 rctir:['Mar Tirreno',[[12.2,39.8]]],rcafr:['Canale d’Africa',[[11.3,37.7]]],rcsrt:['Golfo delle Sirti',[[13.5,34.8]]],rcion:['Mar Ionio',[[18,37.7]]],rcadr:['Mare Adriatico',[[15.8,42.8]]]};
export const STRAITS=[],DAMS=[[[-8.6,37.3],[-8.7,36]],[[-8.7,36],[-8.8,34.7]],[[-8.8,34.7],[-8.9,33.4]],[[-8.9,33.4],[-9,32]]],CONVOYS=[],LINKS=[['rctau','rcpla']],NOLINK=[['rctir','rcion'],['rcmas','rctau'],['rcmes','rcsrt']],GRID=[[35,40,45],[-10,-5,0,5,10,15,20]];
export const RELIEF=[['m',6.3,44.3,7.2,45.7,9,.25],['m',8,46.2,12.8,46.4,10,.25],['m',8.8,44.4,12.4,43.7,8,.12],['m',12.8,43,14,41.9,6,.15],['m',15,40.7,16,40.1,3,.15],['m',16.3,39.5,16.2,38.4,3,.1],['m',-1.2,42.8,2.4,42.4,9,.15],['m',-5,40.4,-3.6,41,5,.2],['m',-3.8,37.1,-2.8,37.1,4,.15],['m',-6,38,-4,38.4,4,.15],['m',13.6,37.9,14.9,37.8,3,.1],['m',9.1,42.4,9,41.8,2,.1],['m',9.3,40.2,9.2,39.9,2,.1],['m',-1,34.2,5.8,35.3,9,.25],['m',7,35.4,9,35.5,4,.2],['m',4,36.5,5.6,36.5,3,.1],['m',2.4,44.4,3.8,44.6,4,.25],['m',19.9,41.8,20.4,40.2,5,.15],['m',21.2,41.2,21.6,39,6,.25],
 ['f',9.6,44.6,10.6,44.35,3,.1],['f',4.8,45.9,5.4,46.2,3,.2],['f',16.4,39.3,16.6,38.9,2,.1],['f',-7,40.2,-8,39.5,4,.3],['f',11.6,42.9,11.4,42.6,2,.1],['d',8.4,33.6,10.6,32.4,7,.4],['d',2,33.8,6,34,6,.3]];
