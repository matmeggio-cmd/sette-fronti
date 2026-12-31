// Mari del Nord, 865. Proiezione conica conforme con una lente sull'Inghilterra, dove i regni sono piccoli e la guerra è fitta.
// I regni del IX secolo nascono raggruppando le contee e le province odierne (Natural Earth); due tagli lungo l'Eider e il Reno.
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';import CL from 'clipper-lib';
export const id='vichinghi',W=1600,H=1440,PREC=.02,FINI=1,MIN=14;
const rad=Math.PI/180,a=49*rad,b=60*rad,n=Math.log(Math.cos(a)/Math.cos(b))/Math.log(Math.tan(Math.PI/4+b/2)/Math.tan(Math.PI/4+a/2)),F=Math.cos(a)*Math.tan(Math.PI/4+a/2)**n/n,rho=l=>F/Math.tan(Math.PI/4+l*rad/2)**n,L0=3,K=5200,Y0=rho(62.3);
const piana=(o,l)=>{const r=rho(l),t=n*(o-L0)*rad;return[K*r*Math.sin(t)+800,K*(r*Math.cos(t)-Y0)+30]};
const LENTE=[-1.3,52.5,480,1.62],C0=piana(LENTE[0],LENTE[1]);
export const proj=(o,l)=>{const p=piana(o,l),d=Math.hypot(p[0]-C0[0],p[1]-C0[1]);if(!d||d>=LENTE[2])return p;const k=1+(LENTE[3]-1)*(1-d/LENTE[2])**2;return[C0[0]+(p[0]-C0[0])*k,C0[1]+(p[1]-C0[1])*k]};
const TUTTE=JSON.parse(gunzipSync(fs.readFileSync(new URL('./province-fini.json.gz',import.meta.url)))),DE_=TUTTE.Germany.map(q=>[q[0],q[1]]);
const S6=1e6,giro=r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push({X:Math.round(r[i]*S6),Y:Math.round(r[i+1]*S6)});return o};
const taglia=(L,nome,zona,nuovo)=>{const f=L.find(q=>q[0]===nome),fa=op=>{const c=new CL.Clipper();c.AddPaths(f[1].map(p=>giro(p[0])),CL.PolyType.ptSubject,true);c.AddPath(giro(zona),CL.PolyType.ptClip,true);const r=[];c.Execute(op,r,1,1);return r.map(p=>[p.flatMap(q=>[q.X/S6,q.Y/S6])])};const d=fa(CL.ClipType.ctIntersection),x=fa(CL.ClipType.ctDifference);f[1]=x;L.push([nuovo,d])};
// a nord dell'Eider comincia il regno dei Danesi; a ovest della Westfalia la terra dei Franchi del Reno
taglia(DE_,'Schleswig-Holstein',[8,54.33,9,54.31,9.6,54.28,10.2,54.36,10.6,54.42,11.6,54.6,11.6,55.2,8,55.2],'Schleswig');
taglia(DE_,'Nordrhein-Westfalen',[5.5,50,7.9,50,7.75,50.9,7.55,51.3,7.1,51.65,6.6,52.1,5.5,52.1],'Renania');
export const PV={Germany:DE_,Toppe:[['Leicester',[[[-1.35,52.5,-.95,52.5,-.95,52.75,-1.35,52.75]]]],['Mersey',[[[-2.98,53.3,-2.7,53.3,-2.7,53.42,-2.98,53.42]]]]]};// Resto: le province che non si giocano
export const DEAD=['Resto','Poland','Czech Republic','Austria','Switzerland','Liechtenstein','Germany','France','Finland','Aland','Italy','Slovenia','Croatia','Hungary','Slovakia','Russia','Isle of Man','Lithuania','Latvia','Estonia'];
const GB='United Kingdom',IE='Ireland',NO='Norway',SE='Sweden',DK='Denmark',DE='Germany',FR='France',BE='Belgium',NL='Netherlands';
const Z=(n,o,sv,r,at,pv,x={})=>({n,o,w:o,sv,r,c:[],s:[],pv:Object.fromEntries(Object.entries(pv).map(([k,v])=>[k,v.split('|')])),at,...x});
export const T={
  // Danesi
  vkjut:Z('Jutland','BDA',3,[1,2,2],[9.2,56.2],{[DK]:'Midtjylland|Nordjylland'},{ind:1,vc:'Jelling'}),
  vkhed:Z('Hedeby','BDA',3,[2,1,1],[9.2,55.1],{[DK]:'Syddanmark',[DE]:'Schleswig'},{ind:1,vc:'Hedeby'}),
  vksel:Z('Selandia','BDA',4,[2,1,3],[11.75,55.4],{[DK]:'Sjaælland|Hovedstaden'},{ind:1,cap:1,vc:'Lejre'}),
  vksca:Z('Scania','BDA',2,[1,1,3],[13.6,55.95],{[SE]:'Skåne|Halland|Blekinge'}),
  vkeas:Z('Anglia orientale','BDA',3,[1,1,3],[1,52.55],{[GB]:'Norfolk|Suffolk'},{ind:1,vc:'Thetford'}),
  // Norvegesi
  vkvik:Z('Viken','BNO',4,[2,2,2],[9.4,59.6],{[NO]:'Akershus|Østfold|Oslo|Buskerud|Vestfold|Telemark'},{ind:1,cap:1,vc:'Kaupang'}),
  vkopp:Z('Oppland','BNO',1,[0,2,1],[10.2,61.2],{[NO]:'Oppland|Hedmark'}),
  vkrog:Z('Rogaland','BNO',3,[1,2,1],[6.9,58.9],{[NO]:'Rogaland|Vest-Agder|Aust-Agder'},{ind:1,vc:'Avaldsnes'}),
  vkhor:Z('Hordaland','BNO',2,[1,1,1],[6.7,60.3],{[NO]:'Hordaland'}),
  vksog:Z('Sogn','BNO',1,[1,0,1],[6.9,61.45],{[NO]:'Sogn og Fjordane|Møre og Romsdal'}),
  vkork:Z('Orcadi e Shetland','BNO',2,[1,0,1],[-3.12,59.03],{[GB]:'Orkney|Shetland Islands'},{isl:1}),
  vkebr:Z('Ebridi','BNO',1,[1,0,1],[-6.6,58.15],{[GB]:'Eilean Siar'},{isl:1}),
  vkdub:Z('Dublino','BNO',4,[3,1,2],[-6.85,53.25],{[IE]:'Louth|Dublin|Dún Laoghaire–Rathdown|Wicklow|Wexford|Meath|Fingal|Kildare|Carlow|Laoighis|South Dublin|Offaly|Westmeath|Kilkenny'},{ind:1,vc:'Dublino'}),
  // terre senza alleati
  vkgot:Z('Götaland','NEU',1,[0,2,1],[14.2,57.9],{[SE]:'Västra Götaland|Östergötland|Kalmar|Gotland|Jönköping|Kronoberg'},{g:{inf:4},tr:'iron'}),
  vksve:Z('Svealand','NEU',2,[2,2,1],[15.7,59.8],{[SE]:'Uppsala|Stockholm|Södermanland|Västmanland|Orebro|Värmland|Dalarna|Gävleborg'},{g:{inf:7,arm:2},tr:'iron',vc:'Birka'}),
  vkpit:Z('Terra dei Pitti','NEU',2,[0,1,2],[-3.7,57],{[GB]:'Highland|Moray|Aberdeenshire|Aberdeen|Angus|Dundee|Perthshire and Kinross|Fife|Clackmannanshire|Stirling|Argyll and Bute'},{g:{inf:5},tr:'mat'}),
  vkstr:Z('Strathclyde','NEU',2,[1,1,1],[-4,55.45],{[GB]:'Dumfries and Galloway|South Ayrshire|North Ayshire|Inverclyde|Renfrewshire|West Dunbartonshire|North Lanarkshire|East Dunbartonshire|Glasgow|East Renfrewshire|East Ayrshire|South Lanarkshire|Cumbria'},{g:{inf:6,arm:1},tr:'mat',vc:'Dumbarton'}),
  vkuls:Z('Ulster','NEU',2,[1,0,2],[-7,54.65],{[IE]:'Donegal|Cavan|Monaghan|Leitrim',[GB]:'Derry|Strabane|Fermanagh|Dungannon|Armagh|Newry and Mourne|Limavady|Coleraine|Moyle|Larne|Carrickfergus|Newtownabbey|Belfast|North Down|Ards|Down|Magherafelt|Omagh|Mid Ulster|Craigavon|Banbridge|Antrim|Lisburn|Ballymoney|Ballymena|Castlereagh'},{g:{inf:6},tr:'mat',vc:'Armagh'}),
  vkcon:Z('Connacht','NEU',1,[0,0,2],[-8.9,53.65],{[IE]:'Galway|Mayo|Sligo|Roscommon|Longford'},{g:{inf:3},tr:'mat'}),
  vkmun:Z('Munster','NEU',2,[1,0,2],[-8.5,52.25],{[IE]:'Waterford|Cork|Kerry|Limerick|Clare|North Tipperary|South Tipperary'},{g:{inf:4},tr:'mat'}),
  vkgal:Z('Galles','NEU',2,[0,2,1],[-3.6,52.4],{[GB]:'Flintshire|Wrexham|Powys|Monmouthshire|Newport|Cardiff|Vale of Glamorgan|Bridgend|Neath Port Talbot|Swansea|Carmarthenshire|Pembrokeshire|Ceredigion|Gwynedd|Conwy|Denbighshire|Anglesey|Caerphilly|Rhondda, Cynon, Taff|Blaenau Gwent|Torfaen|Merthyr Tydfil'},{g:{inf:7,arm:1},tr:'iron'}),
  vkbre:Z('Bretagna','NEU',2,[1,0,2],[-2.6,48.15],{[FR]:"Morbihan|Finistère|Côtes-d'Armor|Ille-et-Vilaine|Loire-Atlantique"},{g:{inf:7,mec:2},tr:'mat'}),
  // Angli
  vkber:Z('Bernicia','BAN',2,[0,1,1],[-2,55.25],{[GB]:'Northumberland|Durham|North Tyneside|South Tyneside|Sunderland|Hartlepool|Gateshead|Newcastle upon Tyne|Darlington|Stockton-on-Tees|Scottish Borders|Edinburgh|Midlothian|East Lothian|West Lothian|Falkirk'}),
  vkyor:Z('Deira','BAN',4,[2,1,2],[-1.3,54.05],{[GB]:'North Yorkshire|East Riding of Yorkshire|Kingston upon Hull|York|Redcar and Cleveland|Middlesbrough|Leeds|Bradford|Wakefield|Barnsley|Doncaster|Rotherham|Sheffield|Calderdale|Kirklees|Lancashire|Blackpool|Blackburn with Darwen'},{ind:1,vc:'York'}),
  vklin:Z('Lindsey','BAN',2,[1,0,2],[-.35,53.1],{[GB]:'Lincolnshire|North Lincolnshire|North East Lincolnshire|Nottinghamshire|Nottingham|Rutland|Leicestershire',Toppe:'Leicester'},{vc:'Lincoln'}),
  vkmer:Z('Mercia','BAN',4,[2,2,3],[-2.15,52.85],{[GB]:'Cheshire West and Chester|Shropshire|Halton|Knowsley|Liverpool|Sefton|Wigan|Merseyside|Cheshire East|Derbyshire|Derby|Stoke-on-Trent|Telford and Wrekin|Staffordshire|Stockport|Warrington|Salford|Bolton|Trafford|Manchester|Oldham|Rochdale|Tameside|Bury|Birmingham|Sandwell|Walsall|Wolverhampton|Dudley|Solihull|Coventry',Toppe:'Mersey'},{ind:1,cap:1,vc:'Tamworth'}),
  vkhwi:Z('Terra degli Hwicce','BAN',2,[0,2,1],[-2.2,52.02],{[GB]:'Herefordshire|Gloucestershire|Worcestershire|Warwickshire|South Gloucestershire|Bristol'}),
  vklon:Z('Londra','BAN',3,[3,0,1],[-.35,51.95],{[GB]:'Essex|Southend-on-Sea|Thurrock|Wandsworth|Hounslow|Ealing|Richmond upon Thames|Enfield|Hertfordshire|Barnet|Redbridge|Havering|Cambridgeshire|Milton Keynes|Hillingdon|Brent|Luton|Harrow|Central Bedfordshire|Bedford|Northamptonshire|Peterborough|Haringey|Buckinghamshire|Slough'},{ind:1,vc:'Londra'}),
  // Wessex
  vkwin:Z('Hampshire','BWE',5,[2,2,3],[-1.3,51.1],{[GB]:'Hampshire|Southampton|Isle of Wight|West Sussex|Brighton and Hove|Surrey'},{ind:1,cap:1,vc:'Winchester'}),
  vkwil:Z('Wiltshire','BWE',2,[0,1,2],[-1.65,51.52],{[GB]:'Wiltshire|Swindon|West Berkshire|Wokingham|Bracknell Forest|Royal Borough of Windsor and Maidenhead|Reading|Oxfordshire'}),
  vksom:Z('Somerset','BWE',2,[0,1,2],[-2.6,51.05],{[GB]:'Somerset|North Somerset|Bath and North East Somerset|Dorset|Bournemouth|Poole'},{ind:1}),
  vkdev:Z('Devon e Cornovaglia','BWE',2,[1,2,1],[-3.9,50.75],{[GB]:'Devon|Torbay|Plymouth|Cornwall'},{vc:'Exeter'}),
  vkken:Z('Kent','BWE',3,[2,1,2],[.55,51.15],{[GB]:'Kent|Medway|East Sussex|Bexley|Bromley|Croydon|Sutton|Greenwich'},{vc:'Canterbury'}),
  // Franchi
  vkfri:Z('Frisia','BFR',3,[3,0,2],[5.7,52.4],{[NL]:'Groningen|Drenthe|Overijssel|Gelderland|Zuid-Holland|Noord-Holland|Friesland|Flevoland|Utrecht'},{vc:'Dorestad'}),
  vkfia:Z('Fiandre','BFR',3,[1,1,2],[3.4,50.75],{[BE]:'West Flanders|East Flanders|Antwerp|Hainaut|Brussels|Flemish Brabant|Walloon Brabant',[NL]:'Zeeland|Noord-Brabant',[FR]:'Nord|Pas-de-Calais'},{ind:1,vc:'Gand'}),
  vkneu:Z('Neustria','BFR',3,[2,1,2],[.2,49.1],{[FR]:'Seine-Maritime|Eure|Calvados|Manche|Orne|Somme'},{ind:1,vc:'Rouen'}),
  vkpar:Z('Parigi','BFR',5,[2,2,3],[2.1,48.65],{[FR]:"Paris|Hauts-de-Seine|Seine-Saint-Denis|Val-d'Oise|Yvelines|Essonne|Seien-et-Marne|Val-de-Marne|Oise|Eure-et-Loir"},{ind:1,cap:1,vc:'Parigi'}),
  vkcha:Z('Champagne','BFR',2,[1,1,2],[4.3,48.8],{[FR]:'Aisne|Ardennes|Marne|Aube|Haute-Marne|Yonne'},{vc:'Reims'}),
  vkang:Z('Angiò','BFR',2,[1,0,2],[-.2,47.65],{[FR]:'Maine-et-Loire|Sarthe|Mayenne|Vendée|Deux-Sèvres|Vienne'}),
  vktur:Z('Turenna','BFR',2,[1,1,2],[1.6,47.45],{[FR]:'Indre-et-Loire|Loir-et-Cher|Loiret|Indre|Cher'},{vc:'Tours'}),
  vklot:Z('Lotaringia','BFR',4,[2,3,1],[6.4,50.3],{[DE]:'Renania|Rheinland-Pfalz|Saarland',[BE]:'Namur|Luxembourg|Liege|Limburg',[NL]:'Limburg',Luxembourg:'Diekirch|Grevenmacher|Luxembourg',[FR]:'Meuse|Meurthe-et-Moselle|Moselle|Vosges'},{ind:1,vc:'Aquisgrana'}),
  vksas:Z('Sassonia','BFR',3,[1,2,1],[9.2,52.6],{[DE]:'Niedersachsen|Bremen|Hamburg|Nordrhein-Westfalen|Schleswig-Holstein'},{ind:1,vc:'Amburgo'}),
};
{const usate=new Set(Object.values(T).flatMap(t=>Object.entries(t.pv).flatMap(([c,l])=>l.map(n=>c+n))));PV.Resto=[GB,IE,NO,SE,DK,FR,BE,NL].flatMap(c=>TUTTE[c].filter(q=>!usate.has(c+q[0]))).concat(DE_.filter(q=>!usate.has(DE+q[0])))}
export const S={vkmno:['Mare di Norvegia',[[2.2,61]]],vkmsn:['Mare del Nord',[[2.8,56.6],[6.6,56.4],[1.3,53.95]]],vkmka:['Kattegat',[[10.2,57.95],[11.2,56.8]]],vkmba:['Mar Baltico',[[16.3,55.6]]],vkmfr:['Mare dei Frisoni',[[3.6,53.3],[7,54.5]]],vkmma:['Manica',[[-1.4,50.15]]],
  vkmir:['Mare d’Irlanda',[[-5,53.7]]],vkmeb:['Mare delle Ebridi',[[-7.6,57]]],vkmat:['Oceano Atlantico',[[-10.6,54.6]]],vkmce:['Mare Celtico',[[-6.6,51]]],vkmbi:['Golfo di Biscaglia',[[-4,46.9]]]};
export const STRAITS=[],DAMS=[];
export const LINKS=[['vksel','vksca'],['vksel','vkhed']],NOLINK=[];
export const CONVOYS=[['vkmsn','vkjut',1,1,1],['vkmfr','vkhed',1,0,1],['vkmka','vksel',1,1,1],['vkmno','vkrog',1,1,1],['vkmka','vkvik',0,1,1],['vkmir','vkdub',1,1,1],['vkmsn','vkyor',1,0,1],['vkmfr','vklon',1,1,1],['vkmma','vkwin',1,1,1],['vkmfr','vkfri',1,0,1],['vkmma','vkneu',1,1,1],['vkmbi','vkang',1,0,1]];
export const RELIEF=[['m',6.9,61.7,8.6,61.3,8,.35],['m',7.2,60.3,8.2,59.6,6,.3],['m',9.6,62,11.6,61.6,4,.3],['m',-5,57.5,-4,56.9,8,.35],['m',-3.8,57.1,-3.2,57,3,.15],['m',-3.2,54.5,-2.9,54.4,2,.1],['m',-3.9,53,-3.6,52.2,5,.15],['m',-1.9,54.6,-1.9,53.4,4,.08],['m',-9.8,51.95,-9.2,51.8,3,.12],['m',5.8,50.2,7.4,50.2,4,.25],['h',-3.9,50.6,-3.8,50.55,2,.08],
  ['f',13.2,59.3,16.6,59.4,12,.6],['f',13.6,57.4,15.8,57.3,10,.45],['f',9.2,60.3,11.8,60.4,9,.35],['f',9.2,52.1,10.2,52.9,7,.35],['f',9,51.4,9.8,51.6,4,.2],['f',4.6,49.7,5.6,50,5,.2],['f',.1,51.1,.4,51,3,.06],['f',-1.65,50.88,-1.5,50.9,2,.04],['f',-.95,53.15,-1.1,53.2,2,.05],['f',1.8,48.2,2.6,48.4,3,.15],['f',2.1,47.8,2.4,47.7,3,.12],['f',.4,48.6,-.2,48.5,3,.12],['f',-4,55.1,-4.4,55.1,3,.12],['f',-7.6,54.5,-6.9,54.9,3,.12],['f',7.2,49.2,7.6,49.4,3,.15],['r',-.05,52.62,.05,52.5,3,.06],['r',-2.9,51.12,-2.85,51.2,1,0]];
export const GRID=[[45,50,55,60,65],[-20,-15,-10,-5,0,5,10,15,20,25]];
// larghezza e corso, dalla foce alla sorgente
export const FIUMI=[
  [5,[[.75,51.5],[.3,51.46],[-.1,51.5],[-.45,51.4],[-.75,51.56],[-.97,51.46],[-1.13,51.6],[-1.25,51.75],[-1.6,51.7],[-1.95,51.65]]],
  [5.5,[[.1,53.57],[-.25,53.64],[-.5,53.7],[-.7,53.7]]],[3.6,[[-.7,53.7],[-.95,53.76],[-1.08,53.95],[-1.3,54.08],[-1.55,54.2]]],[3.8,[[-.7,53.7],[-.78,53.4],[-.8,53.1],[-1.1,52.95],[-1.4,52.86],[-1.75,52.78],[-2,52.85]]],
  [5,[[-3,51.4],[-2.68,51.6],[-2.4,51.78],[-2.24,51.9],[-2.2,52.15],[-2.35,52.4],[-2.6,52.62],[-2.78,52.72]]],
  [5.5,[[.05,49.43],[.45,49.47],[.8,49.4],[1.05,49.42],[1.15,49.25],[1.5,49.08],[1.95,48.95],[2.2,48.92],[2.35,48.85],[2.6,48.5],[3,48.38],[3.5,48.52],[4.05,48.3]]],[3.4,[[2.42,48.82],[2.85,48.96],[3.4,49.05],[4,49.05],[4.45,48.85],[4.7,48.65]]],[3,[[2.1,49],[2.4,49.25],[2.8,49.42],[3.3,49.38]]],
  [5.5,[[-2.1,47.27],[-1.55,47.2],[-1,47.38],[-.5,47.42],[0,47.25],[.68,47.4],[1.33,47.6],[1.9,47.88],[2.4,47.7],[2.85,47.4],[2.95,47.1]]],
  [6,[[4.1,51.97],[4.6,51.9],[5.3,51.95],[5.9,51.92],[6.2,51.85],[6.6,51.5],[6.8,51.2],[6.98,50.93],[7.3,50.6],[7.6,50.33],[7.8,50.05],[8.2,50],[8.38,49.6],[8.45,49.2],[8.15,48.9],[7.8,48.5],[7.6,48]]],[3.4,[[4.6,51.75],[5.3,51.75],[5.95,51.5],[5.85,51.1],[5.65,50.7],[5.1,50.47],[4.85,50.3],[4.8,49.9],[5,49.6],[5.4,49.2],[5.6,48.7]]],
  [5.5,[[8.8,53.9],[9.4,53.75],[9.75,53.58],[10.1,53.45],[10.7,53.35],[11.2,53.1],[11.8,52.85],[12.05,52.4],[11.7,52.1]]],[3.8,[[8.5,53.6],[8.55,53.25],[8.85,53.05],[9.2,52.8],[9,52.4],[9.2,52.15],[9.5,51.9],[9.55,51.5]]],
  [3.6,[[3.6,51.42],[4.1,51.38],[4.35,51.2],[4,51.02],[3.72,51],[3.4,50.6],[3.3,50.3]]],
  [4.2,[[-9.7,52.6],[-9.1,52.62],[-8.65,52.68],[-8.4,52.9],[-8.05,53.25],[-7.95,53.6],[-8.05,53.95]]],
  [3.4,[[-3,56.42],[-3.4,56.38],[-3.6,56.6],[-3.9,56.65]]],[3,[[-1.45,55.01],[-1.8,54.97],[-2.2,55]]]];
