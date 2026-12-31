// Inghilterra e Galles, 1455. Le contee storiche nascono dalle contee odierne (Natural Earth), unite o tagliate lungo i vecchi confini.
// Conica conforme, con una lente sul sud-est: Londra, Kent e Calais sono piccole ma decisive.
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';import CL from 'clipper-lib';
export const id='rose',W=1500,H=1360,PREC=.01,FINI=1,MIN=14;
const rad=Math.PI/180,a=51*rad,b=55*rad,n=Math.log(Math.cos(a)/Math.cos(b))/Math.log(Math.tan(Math.PI/4+b/2)/Math.tan(Math.PI/4+a/2)),F=Math.cos(a)*Math.tan(Math.PI/4+a/2)**n/n,rho=l=>F/Math.tan(Math.PI/4+l*rad/2)**n,L0=-2.4,K=12000,Y0=rho(56.02);
const piana=(o,l)=>{const r=rho(l),t=n*(o-L0)*rad;return[K*r*Math.sin(t)+745,K*(r*Math.cos(t)-Y0)]};
const LENTE=[.1,51.55,420,1.4],C0=piana(LENTE[0],LENTE[1]);
export const proj=(o,l)=>{const p=piana(o,l),d=Math.hypot(p[0]-C0[0],p[1]-C0[1]);if(!d||d>=LENTE[2])return p;const k=1+(LENTE[3]-1)*(1-d/LENTE[2])**2;return[C0[0]+(p[0]-C0[0])*k-(1-d/LENTE[2])**2*34,C0[1]+(p[1]-C0[1])*k-(1-d/LENTE[2])**2*34]};
const TUTTE=JSON.parse(gunzipSync(fs.readFileSync(new URL('./province-fini.json.gz',import.meta.url)))),GB_=TUTTE['United Kingdom'].map(q=>[q[0],q[1]]),FR_=TUTTE.France.map(q=>[q[0],q[1]]);
const S6=1e6,giro=r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push({X:Math.round(r[i]*S6),Y:Math.round(r[i+1]*S6)});return o};
const taglia=(L,nome,zona,nuovo)=>{const f=L.find(q=>q[0]===nome),fa=op=>{const c=new CL.Clipper();c.AddPaths(f[1].map(p=>giro(p[0])),CL.PolyType.ptSubject,true);c.AddPath(giro(zona),CL.PolyType.ptClip,true);const r=[];c.Execute(op,r,1,1);return r.map(p=>[p.flatMap(q=>[q.X/S6,q.Y/S6])])};const d=fa(CL.ClipType.ctIntersection),x=fa(CL.ClipType.ctDifference);f[1]=x;L.push([nuovo,d])};
// le valli di Middleham e Richmond; la terra inglese intorno a Calais, un po' più larga del vero
taglia(GB_,'North Yorkshire',[-2.8,53.8,-1.95,53.86,-1.7,53.98,-1.5,54.1,-1.43,54.25,-1.3,54.36,-1.33,54.6,-2.8,54.6],'Valli');
taglia(FR_,'Pas-de-Calais',[1.3,50.52,1.75,50.5,2.05,50.56,2.3,50.68,2.6,50.8,2.6,51.2,1.3,51.2],'Calais');
export const PV={'United Kingdom':GB_,France:FR_,Toppe:[['Leicester',[[[-1.35,52.5,-.95,52.5,-.95,52.75,-1.35,52.75]]]],['Mersey',[[[-2.98,53.3,-2.7,53.3,-2.7,53.42,-2.98,53.42]]]],['Londra',[[[-.31,51.33,.12,51.38,.2,51.5,.12,51.6,-.27,51.6]]]]]};
export const DEAD=['Resto','Belgium','Isle of Man','Netherlands'];
const G='United Kingdom',Z=(n,o,sv,r,at,pv,x={})=>({n,o,w:o,sv,r,c:[],s:[],pv:Object.fromEntries(Object.entries(typeof pv==='string'?{[G]:pv}:pv).map(([k,v])=>[k,v.split('|')])),at,...x});
export const T={
  // nord
  rsnth:Z('Northumberland','EPE',4,[2,2,2],[-2.05,55.27],'Northumberland|North Tyneside|Newcastle upon Tyne',{ind:1,cap:1,vc:'Alnwick'}),
  rsdur:Z('Durham','EPE',2,[1,2,1],[-1.75,54.72],'Durham|South Tyneside|Sunderland|Hartlepool|Gateshead|Darlington|Stockton-on-Tees'),
  rscum:Z('Cumberland','EGL',2,[1,1,1],[-2.95,54.62],'Cumbria'),
  rsmid:Z('Richmondshire','EGL',4,[2,3,2],[-1.85,54.27],'Valli',{ind:1,cap:1,vc:'Middleham'}),
  rsyor:Z('Yorkshire','EPE',3,[2,1,2],[-1.02,54.02],'North Yorkshire|East Riding of Yorkshire|Kingston upon Hull|York|Redcar and Cleveland|Middlesbrough',{ind:1,vc:'York'}),
  rswri:Z('West Riding','EGL',3,[1,2,2],[-1.55,53.67],'Leeds|Bradford|Wakefield|Barnsley|Doncaster|Rotherham|Sheffield|Calderdale|Kirklees'),
  rslan:Z('Lancashire','ELA',2,[1,1,2],[-2.62,53.88],'Lancashire|Blackpool|Blackburn with Darwen|Sefton|Wigan|Bolton|Bury|Rochdale|Oldham|Salford|Manchester|Tameside|Merseyside'),
  // nobili alla finestra e Scozia
  rsche:Z('Cheshire','NEU',3,[2,1,2],[-2.55,53.18],{[G]:'Cheshire West and Chester|Cheshire East|Halton|Knowsley|Liverpool|Warrington|Trafford|Stockport',Toppe:'Mersey'},{g:{inf:3,art:1,arm:1},vc:'Chester',tr:'iron'}),
  rsbed:Z('Bedfordshire','NEU',2,[1,0,2],[-.42,52.0],'Bedford|Central Bedfordshire|Luton|Milton Keynes|Hertfordshire',{g:{inf:3,art:1},vc:'St Albans',tr:'mat'}),
  rsnor:Z('Norfolk','NEU',3,[1,1,3],[.95,52.65],'Norfolk',{g:{inf:3,art:1,arm:1},vc:'Norwich',tr:'mat'}),
  rssco:Z('Lothian','NEU',2,[1,1,1],[-3.0,55.66],'Scottish Borders|Edinburgh|Midlothian|East Lothian|West Lothian|Falkirk',{g:{inf:6,arm:1},tr:'iron'}),
  // centro
  rslin:Z('Lincolnshire','ELA',2,[1,0,3],[-.3,53.15],'Lincolnshire|North Lincolnshire|North East Lincolnshire',{vc:'Lincoln'}),
  rsnot:Z('Nottinghamshire','ELA',3,[1,2,1],[-1.25,53.08],'Nottinghamshire|Nottingham|Derbyshire|Derby',{ind:1,vc:'Nottingham'}),
  rssta:Z('Staffordshire','ELA',2,[0,2,1],[-2.02,52.83],'Staffordshire|Stoke-on-Trent|Wolverhampton|Walsall|Sandwell|Dudley'),
  rslei:Z('Leicestershire','ELA',3,[1,1,2],[-1.12,52.66],{[G]:'Leicestershire|Rutland',Toppe:'Leicester'}),
  rswar:Z('Warwickshire','ELA',5,[3,2,3],[-1.6,52.33],'Warwickshire|Coventry|Birmingham|Solihull',{ind:1,cap:1,vc:'Coventry'}),
  rsshr:Z('Shropshire','EYO',3,[1,2,1],[-2.78,52.62],'Shropshire|Telford and Wrekin',{ind:1,vc:'Ludlow'}),
  rsher:Z('Herefordshire','EYO',2,[0,1,2],[-2.72,52.12],'Herefordshire|Worcestershire'),
  rsglo:Z('Gloucestershire','ELA',3,[2,1,2],[-2.2,51.8],'Gloucestershire|South Gloucestershire|Bristol',{vc:'Bristol'}),
  rsnhp:Z('Northamptonshire','EYO',2,[1,1,2],[-.62,52.42],'Northamptonshire|Cambridgeshire|Peterborough',{vc:'Fotheringhay'}),
  rsoxf:Z('Oxfordshire','ELA',2,[1,1,2],[-1.25,51.72],'Oxfordshire|West Berkshire|Wokingham|Bracknell Forest|Royal Borough of Windsor and Maidenhead|Reading|Buckinghamshire|Slough'),
  // est e sud
  rssuf:Z('Suffolk','EYO',2,[1,0,2],[1.0,52.22],'Suffolk'),
  rsess:Z('Essex','ELA',2,[1,1,2],[.55,51.83],'Essex|Southend-on-Sea|Thurrock'),
  rslon:Z('Londra','EYO',5,[4,2,2],[-.12,51.53],{[G]:'Wandsworth|Hounslow|Ealing|Richmond upon Thames|Enfield|Barnet|Redbridge|Havering|Hillingdon|Brent|Harrow|Haringey|Bexley|Bromley|Croydon|Sutton|Greenwich',Toppe:'Londra'},{ind:1,cap:1,vc:'Londra'}),
  rsken:Z('Kent','EYO',3,[2,1,2],[.8,51.2],'Kent|Medway',{vc:'Canterbury'}),
  rssus:Z('Sussex','EYO',2,[1,1,1],[-.3,51.02],'East Sussex|West Sussex|Brighton and Hove|Surrey'),
  rsham:Z('Hampshire','ELA',3,[2,1,1],[-1.3,51.1],'Hampshire|Southampton|Isle of Wight',{ind:1,vc:'Southampton'}),
  rswil:Z('Wiltshire','ELA',2,[0,1,2],[-1.95,51.32],'Wiltshire|Swindon'),
  rssom:Z('Somerset','ELA',2,[1,1,2],[-2.6,51.03],'Somerset|North Somerset|Bath and North East Somerset|Dorset|Bournemouth|Poole'),
  rsdev:Z('Devon','ETU',3,[1,2,1],[-3.75,50.75],'Devon|Torbay|Plymouth',{ind:1,vc:'Exeter'}),
  rscor:Z('Cornovaglia','ETU',1,[0,3,0],[-4.75,50.42],'Cornwall'),
  // Galles
  rsgwy:Z('Gwynedd','ETU',2,[0,2,1],[-3.75,52.98],'Gwynedd|Anglesey|Conwy|Denbighshire|Flintshire|Wrexham',{vc:'Harlech'}),
  rspow:Z('Powys','ETU',2,[0,1,2],[-3.5,52.35],'Powys|Ceredigion'),
  rspem:Z('Pembroke','ETU',4,[2,1,2],[-4.35,51.86],'Pembrokeshire|Carmarthenshire|Swansea',{ind:1,cap:1,vc:'Pembroke'}),
  rsgla:Z('Glamorgan','EYO',2,[1,2,1],[-3.2,51.68],'Monmouthshire|Newport|Cardiff|Vale of Glamorgan|Bridgend|Neath Port Talbot|Caerphilly|Rhondda, Cynon, Taff|Blaenau Gwent|Torfaen|Merthyr Tydfil',{ind:1}),
  // oltre il mare
  rscal:Z('Calais','EYO',3,[3,1,0],[1.95,50.85],{France:'Calais'},{ind:1,vc:'Calais'}),
  rsdub:Z('Leinster','EYO',2,[1,0,2],[-6.65,53.4],{Ireland:'Louth|Dublin|Dún Laoghaire–Rathdown|Wicklow|Meath|Fingal|Kildare|Carlow|South Dublin|Wexford'}),
};
export const S={rsmno:['Mare del Nord',[[.2,54.9]]],rsmwa:['Golfo del Wash',[[1.3,53.45]]],rsmta:['Foce del Tamigi',[[1.75,51.75]]],rsmma:['Manica',[[-.1,50.4],[1.25,50.95]]],rsmpl:['Manica occidentale',[[-3,50.2]]],
  rsmce:['Mare Celtico',[[-6,51.2]]],rsmbr:['Canale di Bristol',[[-3.9,51.38],[-4.5,51.35]]],rsmir:['Mare d’Irlanda',[[-4.6,53.75]]]};
export const STRAITS=[],DAMS=[],GRID=[[],[]];
// le navi risalgono il Tamigi fino alla Torre; sotto Londra il fiume non ha ponti
export const LINKS=[['rslon','rsmta'],['rscal','rsmta']],NOLINK=[['rsess','rsken']];
export const CONVOYS=[['rsmta','rslon',2,1,1],['rsmma','rsham',2,0,1],['rsmma','rscal',2,1,0],['rsmpl','rsdev',1,1,1],['rsmbr','rsglo',2,0,1],['rsmir','rslan',1,1,0],['rsmno','rsnth',1,1,1],['rsmwa','rslin',1,0,2],['rsmbr','rspem',1,1,1],['rsmce','rsdub',1,0,1]];
export const RELIEF=[['m',-2.2,55.05,-2.35,54.65,6,.1],['m',-3.2,54.55,-3,54.45,6,.12],['m',-2.15,54.45,-2.1,54.1,5,.08],['m',-1.9,53.55,-1.85,53.2,6,.07],['m',-3.95,53.1,-3.7,52.8,7,.12],['m',-3.65,52.5,-3.75,52.1,6,.1],['m',-3.4,51.92,-3.1,51.95,3,.05],['m',-3.95,50.62,-3.95,50.55,3,.06],['m',-2.6,55.45,-3.3,55.45,6,.1],['m',-6.35,53.05,-6.4,52.9,3,.06],['m',-1,54.38,-1.1,54.32,3,.06],
  ['f',-1.25,53.18,-1.05,53.15,4,.05],['f',-1.55,50.88,-1.65,50.86,4,.05],['f',-2.55,51.8,-2.6,51.77,3,.03],['f',.35,51.02,-.05,51.05,5,.05],['f',-1.7,52.5,-1.85,52.35,4,.06],['f',.65,52.45,.75,52.42,3,.04],['f',-2.9,52.45,-3.0,52.4,3,.05],['f',.1,51.68,.05,51.7,2,.02]];
// quello che resta delle isole e della Francia si vede, ma non si gioca
{const usate=new Set(Object.values(T).flatMap(t=>Object.entries(t.pv).flatMap(([c,l])=>l.map(n=>c+n)))),resto=c=>(PV[c]||TUTTE[c]).filter(q=>!usate.has(c+q[0])).map(q=>[c+' '+q[0],q[1]]);PV.Resto=[G,'Ireland','France'].flatMap(resto)}
