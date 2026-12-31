// Alessandro Magno, 334 a.C. Le satrapie nascono raggruppando le province odierne, tagliate dove i confini antichi seguivano fiumi e deserti.
// Proiezione: gradi più larghi a ovest e più stretti a est, così l'Egeo si legge e l'India non occupa mezza mappa.
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';import CL from 'clipper-lib';
export const id='alessandro',W=2080,H=960,FINI=1,MAXD=999;
const O0=19.3,O1=77.6,S0=47,S1=24.6,KY=1/Math.cos(33.5*Math.PI/180),sc=o=>S0+(S1-S0)*(o-O0)/(O1-O0);
export const proj=(o,l)=>{const t=(o-O0)/(O1-O0);return[S0*(o-O0)+(S1-S0)*(o-O0)*t/2,H/2-sc(o)*KY*(l-(34.7-1.4*t)-4.2*t*(1-t))]};
// quali province formano ogni territorio; '*' prende tutto il resto del paese
const Z={
 Greece:{aepel:'Dytiki Makedonia,Kentriki Makedonia,Ayion Oros',aetra:'Anatoliki Makedonia kai Thraki',aetes:'Thessalia,Ipeiros,Ionioi Nisoi',aeate:'Stereá Elláda,Attiki,Dytiki Ellada',aespa:'Peloponnisos,Kriti',aemit:'Voreio Aigaio',aerod:'Notio Aigaio'},
 Macedonia:{aepel:'*'},Bulgaria:{aetra:'Burgas,Yambol,Haskovo,Kardzhali,Smolyan,Plovdiv,Stara Zagora,Pazardzhik,Blagoevgrad,Sliven'},
 Turkey:{aetra:'Kirklareli,Edirne,Tekirdag,Istanbul',aeaby:'Çanakkale,Balikesir',aedas:'Bursa,Yalova,Kocaeli,Sakarya,Bilecik,Düzce,Bolu,Zinguldak,Bartın,Karabük',aesar:'Izmir,Manisa,Usak,Kütahya',aeali:'Mugla,Aydin,Denizli,Antalya,Burdur',aegor:'Ankara,Eskisehir,Afyonkarahisar,Kinkkale,Konya,Isparta,Çankiri',
  aecap:'Kastamonu,Sinop,Çorum,Samsun,Amasya,Tokat,Ordu,Yozgat,Kirsehir,Nevsehir,Aksaray,Nigde,Kayseri,Sivas',aecil:'Mersin,Adana,Osmaniye,Karaman,K. Maras',aesir:'Hatay,Kilis,Gaziantep',aetap:'Sanliurfa,Mardin,Adiyaman,Diyarbakir,Batman',aearm:'*'},
 Armenia:{aearm:'*'},Cyprus:{aecip:'*'},'Northern Cyprus':{aecip:'*'},
 Syria:{aetap:'Ar Raqqah,Hasaka (Al Haksa),Dayr Az Zawr',aetir:'Tartus',aesir:'*'},Lebanon:{aetir:'*'},Israel:{aetir:'HaZafon,Haifa',aegaz:'*'},'Gaza Strip':{aegaz:'*'},Jordan:{aesir:"Irbid,Ajlun,Jarash,Zarqa,Balqa,Amman",aegaz:'Madaba,Karak,Tafilah,Aqaba,Ma`an'},
 Egypt:{aegaz:"Shamal Sina',Janub Sina'",aeteb:'Al Minya,Asyut,Suhaj,Qina,Aswan,Al Bahr al Ahmar',xx:'Al Wadi at Jadid',aemen:'*'},
 Iraq:{aegau:"Dihok,Arbil,Ninawa,At-Ta'mim,As-Sulaymaniyah",aebab:'*'},Kuwait:{aebab:'*'},
 Iran:{aesus:'Khuzestan,Ilam,Lorestan',aeper:'Fars,Bushehr,Kohgiluyeh and Buyer Ahmad,Esfahan,Chahar Mahall and Bakhtiari',aeecb:'Hamadan,Kermanshah,Kordestan,Markazi,Qazvin,Zanjan,Qom,Tehran,Alborz',aeatr:'West Azarbaijan,East Azarbaijan,Ardebil,Gilan',aeirc:'Mazandaran,Golestan,North Khorasan',aepar:'Semnan,Razavi Khorasan',aecar:'Kerman,Hormozgan,Yazd',aeari:'South Khorasan',aeged:'Sistan and Baluchestan'},
 Turkmenistan:{aepar:'Ahal',aebat:'Mary,Chardzhou',xx:'*'},
 Uzbekistan:{aesog:'Samarkand,Bukhoro,Kashkadarya,Jizzakh,Sirdaryo,Tashkent,Navoi,Ferghana,Namangan,Andijon',aebat:'Surkhandarya',xx:'*'},
 Tajikistan:{aesog:'Leninabad,Tadzhikistan Territories,Dushanbe',aebat:'Khatlon',xx:'*'},
 Afghanistan:{aebat:'Balkh,Jawzjan,Faryab,Sari Pul,Samangan,Baghlan,Kunduz,Takhar,Badakhshan',aeari:'Hirat,Badghis,Ghor,Farah',aeara:'Kandahar,Zabul,Uruzgan,Ghazni,Paktika,Hilmand,Nimroz',aeprp:'*'},
 Pakistan:{aetax:'K.P.,F.C.T.,F.A.T.A.,Azad Kashmir',aeged:'Baluchistan',aeida:'Punjab',aepat:'Sind',xx:'*'},
 India:{aecat:'Punjab,Haryana,Chandigarh,Himachal Pradesh',xx:'*'}};
const FUORI=['Albania','Kosovo','Montenegro','Republic of Serbia','Romania','Moldova','Ukraine','Russia','Georgia','Azerbaijan','Kazakhstan','Kyrgyzstan','China','Saudi Arabia','Oman','United Arab Emirates','Qatar','Bahrain','Yemen','Libya','Sudan','Italy','Bosnia and Herzegovina','Hungary','Nepal'];
const Q=JSON.parse(gunzipSync(fs.readFileSync(new URL('./province-fini.json.gz',import.meta.url)))),zone={},grigio=[],visti=new Set();
for(const c in Z)for(const p of Q[c]||(console.log('manca',c),[])){const k=Object.keys(Z[c]).find(k=>Z[c][k]!=='*'&&Z[c][k].split(',').includes(p[0]))||Object.keys(Z[c]).find(k=>Z[c][k]==='*');visti.add(c+p[0]);if(k&&k!=='xx')(zone[k]??=[]).push([c+':'+p[0],p[1]]);else grigio.push(p)}
for(const c in Z)for(const k in Z[c])if(Z[c][k]!=='*')for(const x of Z[c][k].split(','))if(!visti.has(c+x))console.log('  provincia ignota:',c,x);
// taglia una provincia: ciò che sta dentro il contorno passa a un altro territorio (0: terra morta)
const I=1e4,vie=ps=>ps.flatMap(p=>p.map(r=>{const o=[];for(let k=0;k<r.length;k+=2)o.push({X:Math.round(r[k]*I),Y:Math.round(r[k+1]*I)});return o}));
const taglia=(da,nome,a,con)=>{const j=zone[da].findIndex(p=>p[0]===nome);if(j<0)return console.log('  taglio a vuoto',nome);const s=vie(zone[da][j][1]),k=[con.map(([x,y])=>({X:x*I|0,Y:y*I|0}))],op=t=>{const c=new CL.Clipper(),T=new CL.PolyTree();c.AddPaths(s,CL.PolyType.ptSubject,true);c.AddPaths(k,CL.PolyType.ptClip,true);c.Execute(t,T,1,1);return CL.JS.PolyTreeToExPolygons(T).map(e=>[e.outer,...e.holes].map(r=>r.flatMap(q=>[q.X/I,q.Y/I])))};
 const dentro=op(CL.ClipType.ctIntersection),fuori=op(CL.ClipType.ctDifference);(a?(zone[a]??=[]):grigio).push([nome,dentro]);zone[da][j]=[nome,fuori]};
// il Punjab: a nord il regno di Poro tra Idaspe e Acesine, a sud i Malli
taglia('aeida','Pakistan:Punjab','aemal',[[69,31.9],[70.6,31.75],[71.3,31.5],[71.9,31.25],[72.3,31.35],[72.8,31.05],[73.3,31.1],[73.8,30.8],[74.3,30.9],[76,30.5],[76,27],[69,27]]);
// l'altopiano di Quetta è Aracosia, il nord del Sistan pure
taglia('aeged','Pakistan:Baluchistan','aeara',[[64.8,32],[64.9,29.7],[65.9,29.3],[66.5,29.5],[67.1,28.9],[67.8,29],[68.4,28.6],[71,28.7],[71,33],[64.8,33]]);
taglia('aeged','Iran:Sistan and Baluchestan','aeara',[[59.5,30.1],[60.3,29.8],[60.9,30],[61.6,29.5],[62.5,29.6],[62.5,32],[59.5,32]]);
taglia('aemen','Egypt:Matruh',0,[[24,29],[25.4,28.8],[26.4,28.9],[27.4,29.2],[28.5,28.9],[30,29.2],[30,26],[24,26]]);
taglia('aebab','Iraq:Al-Anbar',0,[[38,34],[40.3,33.6],[41.2,33.2],[41.9,32.7],[42.3,31.9],[42.4,30],[38,30]]);
taglia('aebab','Iraq:Al-Muthannia',0,[[43,30.6],[44.6,30.5],[45.6,30],[46.6,29.6],[46.6,28],[43,28]]);
taglia('aebab',"Iraq:An-Najaf",0,[[41,31.4],[42.8,31.2],[43.7,30.8],[44.6,30.5],[44.6,28],[41,28]]);
taglia('aegaz','Jordan:Ma`an',0,[[36.2,31.6],[36.3,30.6],[36,29.9],[36.1,28],[39,28],[39,32]]);
taglia('aesir','Syria:Homs (Hims)','aetap',[[38.6,35.6],[38.7,34.8],[39.1,34.2],[39,33],[42,33],[42,36]]);
taglia('aemen','Egypt:Al Jizah',0,[[27,29.1],[30.4,29.1],[31.1,29.2],[31.6,29],[31.6,26],[27,26]]);
taglia('aesog','Uzbekistan:Navoi',0,[[60,41.6],[62.6,41.5],[63.8,41.1],[64.8,41.3],[66,41],[67,41.2],[67,45],[60,45]]);
taglia('aesir','Jordan:Zarqa',0,[[36.6,32.4],[36.7,31.8],[36.5,31.3],[38.5,31],[38.5,32.6]]);
taglia('aesir','Jordan:Amman',0,[[36.45,32.4],[36.5,31.8],[36.3,31],[38.5,31],[38.5,32.6]]);
taglia('aepar','Turkmenistan:Ahal',0,[[55,39.6],[57,39.5],[58.5,39.3],[59.8,39.4],[61,39.1],[63,39.2],[63,43],[55,43]]);
const toppa=(k,x,y,X,Y)=>(k?(zone[k]??=[]):grigio).push(['toppa',[[[x,y,X,y,X,Y,x,Y]]]]);
toppa('aegaz',34.9,31.35,35.55,32.35);
for(const c of FUORI)grigio.push(...(Q[c]||[]));
export const PV={...Object.fromEntries(Object.entries(zone).map(([k,l])=>['z_'+k,l])),z_fuori:grigio},DEAD=['z_fuori'];
const G=(k,n,o,sv,at,x={})=>['ae'+k,{n,o,sv,r:[0,0,1],c:['z_ae'+k],s:[at],at,...x}];
// isl:2 = niente strade: esistono solo quelle di Macedonia e Grecia e la Via Regia, da Sardi a Susa
export const T=Object.fromEntries([
 G('pel','Pella','XMA',5,[22.5,40.75],{ind:1,cap:1,vc:'Pella',r:[3,4,5]}),G('tra','Tracia','XMA',2,[25.9,41.7],{vc:'Bisanzio',r:[1,2,2]}),G('tes','Tessaglia','XGR',2,[21.9,39.5],{r:[0,1,3]}),G('ate','Atene','XGR',4,[22.9,38.55],{ind:1,cap:1,vc:'Atene',r:[3,2,2]}),G('spa','Sparta','NEU',2,[22.3,37.4],{isl:2,r:[1,1,1],g:{inf:4}}),
 G('mit','Mitilene','XGR',1,[26.3,39.2],{isl:1,vc:'Mitilene',r:[1,0,0]}),G('aby','Abido','XGR',2,[27.2,39.75],{r:[1,1,2]}),G('rod','Rodi','XSA',2,[28,36.25],{isl:1,r:[1,0,0]}),
 G('das','Dascilio','XSA',2,[30.4,40.5],{r:[0,1,1]}),G('sar','Sardi','XSA',4,[28.5,38.6],{ind:1,cap:1,vc:'Sardi',r:[2,1,1]}),G('ali','Alicarnasso','XSA',3,[29.4,37.2],{isl:2,ind:1,vc:'Alicarnasso',r:[1,1,1]}),G('gor','Gordio','XSA',2,[32,39.2],{r:[0,1,1]}),G('cap','Cappadocia','XSA',2,[35.6,39.9],{r:[0,1,1]}),G('cil','Cilicia','XSA',2,[34.7,37],{isl:2,r:[0,0,1]}),
 G('arm','Armenia','XPE',2,[41.5,39.6],{r:[0,1,0]}),G('cip','Cipro','XSA',2,[33.2,35],{isl:1,vc:'Salamina',r:[0,1,0]}),G('sir','Siria','XPE',3,[37.4,35.2],{cl:'des',isl:2,vc:'Damasco',r:[1,0,1]}),G('tir','Tiro','XSA',3,[35.95,33.9],{isl:2,ind:1,vc:'Tiro',r:[2,1,0]}),G('gaz','Gaza','XPE',2,[34.6,30.9],{isl:2,cl:'des',r:[0,0,0]}),
 G('men','Menfi','XPE',4,[31,30.6],{cl:'des',isl:2,ind:1,vc:'Menfi',r:[1,0,2]}),G('teb','Tebe','XPE',2,[32.3,27],{cl:'des',isl:2,r:[0,0,1]}),
 G('tap','Tapsaco','XPE',2,[39.8,36.4],{cl:'des',isl:2,r:[0,0,1]}),G('gau','Gaugamela','XPE',2,[43.8,36.2],{cl:'des',r:[0,1,0]}),G('bab','Babilonia','XPE',5,[44.6,32.6],{cl:'des',ind:1,vc:'Babilonia',r:[1,1,2]}),G('sus','Susa','XPE',4,[48.6,31.9],{cl:'des',ind:1,vc:'Susa',r:[1,1,0]}),G('per','Persepoli','XPE',5,[52.6,30],{cl:'des',isl:2,ind:1,cap:1,vc:'Persepoli',r:[2,1,1]}),
 G('ecb','Ecbatana','XPE',3,[49,35.2],{cl:'des',isl:2,ind:1,vc:'Ecbatana',r:[1,1,0]}),G('atr','Atropatene','XPE',2,[46.8,37.5],{isl:2,r:[0,1,0]}),G('irc','Ircania','XPE',1,[55.3,37.3],{isl:2,r:[0,0,1]}),G('par','Partia','XPE',2,[58.4,36],{cl:'des',isl:2,r:[0,0,1]}),G('car','Carmania','XPE',2,[56.7,29.6],{cl:'des',isl:2,r:[0,1,0]}),G('ged','Gedrosia','XPE',1,[64.2,27.5],{isl:2,cl:'des',r:[0,0,0]}),
 G('ari','Aria','XPE',2,[62.2,34.2],{cl:'des',isl:2,r:[0,0,1]}),G('ara','Aracosia','XPE',2,[65.6,31.8],{cl:'des',isl:2,r:[0,1,0]}),G('bat','Battria','XPE',4,[66.6,36.6],{cl:'des',isl:2,ind:1,vc:'Battra',r:[1,0,1]}),G('prp','Paropamiso','XPE',1,[69.2,34.5],{isl:2,r:[0,0,0]}),G('sog','Sogdiana','XPE',2,[66.4,39.7],{cl:'des',isl:2,r:[0,0,1]}),
 G('tax','Taxila','NEU',2,[72.4,34.2],{isl:2,r:[1,1,1],g:{inf:3,htk:1}}),G('ida','Idaspe','XIN',4,[73,32.2],{isl:2,ind:1,cap:1,r:[1,2,2]}),G('mal','Malli','XIN',2,[71.6,29.7],{isl:2,r:[0,0,1]}),G('pat','Patala','XIN',3,[68.9,25.9],{isl:2,ind:1,r:[1,0,1]}),G('cat','Catei','XIN',2,[76.1,30.5],{isl:2,vc:'Sangala',r:[0,1,1]})]);
export const S={aeion:['Mar Ionio',[[20.2,37.2]]],aeege:['Mare Egeo',[[24.9,38.9]]],aecrt:['Mare di Creta',[[25.5,34.2],[23,35.9]]],aepon:['Ponto Eusino',[[34,43]]],aecpr:['Mare di Cipro',[[32,36.1]]],aeegi:['Mare d’Egitto',[[30,32.8]]],aegol:['Golfo Persico',[[51.5,27.6]]],aeeri:['Mare Eritreo',[[63,22.5]]]};
export const STRAITS=[['aeege','aepon',['aeaby','aetra'],'Ellesponto']],DAMS=[],CONVOYS=[],LINKS=[],NOLINK=[['aetax','aebat']],GRID=[[25,30,35,40],[20,30,40,50,60,70]];
export const RELIEF=[['m',21.1,41.4,21.6,39.2,8,.15],['m',23.6,41.6,25.6,41.7,7,.15],['m',22,37.9,22.4,37.2,3,.08],['m',29.4,37.2,31.6,37.2,6,.15],['m',32.8,37,35.8,38,8,.15],['m',35.8,40.6,41,40.6,12,.15],['m',32.4,41.3,34.6,41.5,5,.12],['m',40.5,39,44,39.3,9,.4],['m',42.6,37.5,44.4,37.2,5,.12],['m',45.6,36,47,34.2,8,.25],['m',47.6,33.6,50.4,31.6,10,.25],['m',51,31.2,54,28.9,10,.3],['m',46.4,38.4,48,37.6,4,.2],['m',49.6,36.7,54,36.3,9,.12],['m',36.1,34.2,35.8,33.3,4,.08],['m',56.6,38,59.6,36.8,8,.2],['m',56.4,30.4,57.8,28.8,5,.3],['m',60.5,26.9,65.5,26.9,8,.3],['m',62.6,34.8,66,34.6,7,.25],['m',67.4,35.1,71.4,36.1,12,.25],['m',68.6,39.2,71.2,39.2,7,.25],['m',72.4,35.4,74.2,35.4,6,.3],['m',75.6,33,77.6,32.2,7,.3],['m',69.4,32.4,69.9,30,6,.2],['m',67,30.6,66.4,28.4,5,.25],['m',41,43.1,47,42.2,14,.25],['m',33.7,28.7,34.2,28.4,3,.1],
 ['f',22.6,41.3,24,41.1,4,.15],['f',26.6,42.1,27.4,41.9,3,.1],['f',30.8,41,32.6,41.1,5,.12],['f',52.4,36.6,55.4,37.1,6,.08],['f',75,31.6,76.6,30.6,6,.3],['f',72.6,33.2,73.8,33.3,4,.15],['f',29.7,37.9,30.4,37.8,3,.1],['f',37,41,38.6,40.9,3,.08],
 ['d',26.4,30,28.8,29.8,7,.3],['d',33.3,30.4,34.4,29.7,4,.15],['d',38,33.8,41,32.6,7,.4],['d',54,34.4,57.4,32,10,.5],['d',59.8,38.6,62.6,38.6,6,.3],['d',62.4,28.4,65,27.6,8,.35],['d',43,29,46,27.6,8,.6],['d',71,27.4,72.6,26.4,6,.4],['d',28,27,30,26,6,.5]];
