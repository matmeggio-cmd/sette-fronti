// Stati Uniti orientali, 1861. Proiezione conica conforme; gli stati (Natural Earth) sono spezzati lungo rilievi e fiumi, Mississippi e Ohio sono zone navigabili.
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';import CL from 'clipper-lib';
export const id='secessione',W=1800,H=1300,FINI=1,MIN=45;
const rad=Math.PI/180,a=29*rad,b=41*rad,n=Math.log(Math.cos(a)/Math.cos(b))/Math.log(Math.tan(Math.PI/4+b/2)/Math.tan(Math.PI/4+a/2)),F=Math.cos(a)*Math.tan(Math.PI/4+a/2)**n/n,rho=l=>F/Math.tan(Math.PI/4+l*rad/2)**n,L0=-86,K=3860,Y0=rho(43.1);
const base=(o,l)=>{const r=rho(l),t=n*(o-L0)*rad;return[K*r*Math.sin(t)+900,K*(r*Math.cos(t)-Y0)+52]};
// la Virginia è piccola e ci si combatte sempre: una lente la allarga un poco senza strappi
const C0=base(-78.1,38.1),LENTE=[330,.34];
export const proj=(o,l)=>{const [x,y]=base(o,l),dx=x-C0[0],dy=y-C0[1],d=Math.hypot(dx,dy)/LENTE[0],k=1+LENTE[1]*Math.exp(-d*d*2);return[C0[0]+dx*k,C0[1]+dy*k]};
const PF=JSON.parse(gunzipSync(fs.readFileSync(new URL('./province-fini.json.gz',import.meta.url)))),US=PF['United States of America'];
// ---------- taglio degli stati ----------
const Z=1e5,I=r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push({X:Math.round(r[i]*Z),Y:Math.round(r[i+1]*Z)});return o},O=p=>p.flatMap(q=>[+(q.X/Z).toFixed(3),+(q.Y/Z).toFixed(3)]);
const op=(t,A,B)=>{const c=new CL.Clipper();c.AddPaths(A,CL.PolyType.ptSubject,true);c.AddPaths(B,CL.PolyType.ptClip,true);const s=new CL.Paths();c.Execute(t,s,CL.PolyFillType.pftEvenOdd,CL.PolyFillType.pftNonZero);return s},meno=(A,B)=>op(CL.ClipType.ctDifference,A,B),tra=(A,B)=>op(CL.ClipType.ctIntersection,A,B);
// fiumi navigabili: linea ammorbidita e larga quanto serve per una flottiglia
const liscia=L=>{for(let k=0;k<3;k++)L=[L[0],...L.slice(1).flatMap((q,i)=>{const p=L[i];return[[p[0]*.75+q[0]*.25,p[1]*.75+q[1]*.25],[p[0]*.25+q[0]*.75,p[1]*.25+q[1]*.75]]}),L.at(-1)];return L};
const nastro=(L,w)=>{const o=new CL.ClipperOffset(2,Z*.004),s=new CL.Paths();o.AddPath(I(liscia(L).flat()),CL.JoinType.jtRound,CL.EndType.etOpenRound);o.Execute(s,w*Z);return s},lago=(x,y,rx,ry)=>[I(Array.from({length:40},(_,k)=>[x+rx*Math.cos(k*Math.PI/20),y+ry*Math.sin(k*Math.PI/20)]).flat())];
const BASSO=[[-89.17,36.95],[-89.15,36.65],[-89.5,36.45],[-89.68,36.1],[-89.78,35.85],[-89.95,35.55],[-90.1,35.25],[-90.3,34.95],[-90.55,34.6],[-90.78,34.25],[-91.03,33.95],[-91.15,33.6],[-91.13,33.2],[-91.1,32.75],[-90.98,32.35],[-91.15,31.95],[-91.45,31.6],[-91.58,31.2],[-91.45,30.8],[-91.2,30.45],[-91.12,30.15],[-90.7,30.07],[-90.35,29.98],[-90.02,29.9],[-89.8,29.65],[-89.5,29.35],[-89.2,29.05]];
const ALTO=[[-91.45,40.3],[-91.42,39.9],[-91,39.4],[-90.72,39.05],[-90.4,38.9],[-90.18,38.7],[-90.32,38.35],[-90.1,38.02],[-89.7,37.78],[-89.5,37.4],[-89.35,37.08],[-89.15,37]],OHIO=[[-89.15,37],[-88.75,37.15],[-88.47,37.25],[-88.1,37.65],[-87.9,37.88],[-87.5,37.92],[-87.1,37.86],[-86.75,37.95],[-86.45,38.05],[-86.1,38.02],[-85.8,38.25]];
const ACQUA=[...nastro(BASSO,.088),...nastro(ALTO,.082),...nastro(OHIO,.075),...lago(-91.06,33.42,.24,.42),...lago(-89.2,37.02,.27,.2),
 ...[[-83.47,41.72,-82.95,41.5,-82.6,41.42,-81.7,41.52,-80.8,41.92,-80.1,42.17,-79.35,42.5,-78.88,42.85,-79.2,42.9,-80.2,42.82,-80.5,42.6,-81.3,42.68,-81.9,42.3,-82.5,42.05,-82.55,41.9,-83.05,42.05,-83.2,41.95],[-79.8,43.28,-79.05,43.28,-77.6,43.28,-76.5,43.52,-76.2,43.55,-76.2,44,-77.5,43.95,-79.2,43.8],[-87.62,41.85,-87.35,41.64,-87,41.7,-86.6,41.92,-86.28,42.4,-86.25,43,-86.5,43.9,-87.7,43.9,-87.9,43.1,-87.82,42.4],[-82.42,43,-82.6,44.2,-81.7,44.2,-81.75,43.3]].map(I)];
// ogni stato: parti [nome, poligono in gradi]; quello che resta prende il nome dello stato
const PARTI={
 Virginia:[['valle',[-77.72,39.33,-78.05,39.05,-78.35,38.75,-78.85,38.1,-79.45,37.5,-80.2,37,-80.75,36.4,-84.5,36.3,-84.5,39.8,-77.72,39.8]],['norfolk',[-77.55,36.3,-77.5,36.95,-77.05,37.25,-76.75,37.5,-76.45,37.62,-76.1,37.6,-75.9,38.2,-75,38.2,-75,36.3]],['manassas',[-79.2,38.28,-78.2,38.22,-77.55,38.25,-77.2,38.32,-76.9,38.2,-76.9,39.8,-79.2,39.8]]],
 Pennsylvania:[['est',[-76.35,39,-76.45,40.4,-76.2,43,-74,43,-74,39]],['ovest',[-78.45,39,-78.4,40.5,-78.1,43,-81,43,-81,39]]],
 'New Jersey':[['nord',[-76,40.35,-73,40.35,-73,42,-76,42]]],
 Ohio:[['nord',[-85.5,40.2,-83,40.35,-80,40.45,-80,43,-85.5,43]]],
 Illinois:[['nord',[-92,39.55,-90,39.5,-88.8,39.75,-87,39.6,-87,43,-92,43]]],
 Missouri:[['ovest',[-92.5,36,-92.35,37.5,-92.75,38.6,-92.95,39.4,-92.8,41,-96.5,41,-96.5,36]]],
 Kentucky:[['ovest',[-86.45,36,-86.25,37.2,-86.55,38.4,-90,38.4,-90,36]]],
 Tennessee:[['ovest',[-88.1,34.5,-88.1,35.6,-87.95,37,-91,37,-91,34.5]],['est',[-85.95,34.5,-85.75,35.3,-85,36,-84.75,37,-81,37,-81,34.5]]],
 'North Carolina':[['costa',[-79,33.3,-78.55,34.4,-77.9,35.2,-77.65,35.9,-77.7,37,-75,37,-75,33.3]]],
 Georgia:[['nord',[-86,32.35,-84.4,32.3,-83.2,32.55,-82.3,32.95,-81.5,33.1,-81.5,35.5,-86,35.5]]],
 Florida:[['ovest',[-85.25,29,-85.1,30.2,-84.9,31.3,-88,31.3,-88,29]]],
 Alabama:[['sud',[-89,29.5,-89,31.75,-87.5,31.85,-86.2,31.6,-84.8,31.75,-84.8,29.5]]],
 Mississippi:[['nord',[-92,33.35,-90,33.3,-88,33.4,-88,35.3,-92,35.3]],['costa',[-90.4,29.5,-90.4,31.05,-88,31.05,-88,29.5]]],
 Louisiana:[['est',[-91.32,28.5,-91.35,29.9,-91.6,30.4,-91.75,31.02,-88,31.02,-88,28.5]]],
 Texas:[['ovest',[-96.6,27.5,-96.7,29,-97.3,30.4,-97.1,32,-97.5,33,-97.5,37,-108,37,-108,25,-96.6,25]]]};
const pezzi=(nome,A)=>{const p=meno(A,ACQUA).filter(q=>Math.abs(CL.Clipper.Area(q))>Z*Z*.0015);if(!p.length)return null;
 // anelli: i fori hanno verso opposto e vanno al contorno che li contiene
 const f=p.filter(q=>CL.Clipper.Orientation(q)),h=p.filter(q=>!CL.Clipper.Orientation(q));return[nome,f.map(q=>[O(q),...h.filter(x=>CL.Clipper.PointInPolygon(x[0],q)).map(O)])]};
const tutti=US.flatMap(([nome,P])=>{let A=P.flat().map(I);if(!PARTI[nome]&&!/Kansas|Iowa|Nebraska|Indiana|Michigan|Wisconsin|Arkansas|New York|South|Maryland|Delaware|West|Columbia|Oklahoma|Minn|Massa|Conn|Rhode|Hamp|Verm|Maine/.test(nome))return[[nome,P]];const o=[];for(const [k,q] of PARTI[nome]||[]){const c=[I(q)];o.push(pezzi(nome+' '+k,tra(A,c)));A=meno(A,c)}o.push(pezzi(nome,A));return o.filter(Boolean)});
// fuori gioco: i territori dell’Ovest, e il Canada senza i laghi
const OVEST=/Dakota|Wyoming|Colorado|New Mexico|Montana/;
export const PV={'United States of America':tutti.filter(p=>!OVEST.test(p[0])),Ovest:tutti.filter(p=>OVEST.test(p[0])),Canada:PF.Canada.map(([k,P])=>k==='Ontario'?pezzi(k,P.flat().map(I)):[k,P])};export const DEAD=['Canada','Ovest','Mexico','The Bahamas','Cuba'];
const N=(...l)=>({c:[],s:[],pv:{'United States of America':l}});
export const T={
 cwwas:{n:'Washington',o:'TPO',sv:5,r:[2,1,2],ind:1,cap:1,vc:'Washington',...N('Maryland','District of Columbia'),at:[-76.9,39.38]},
 cwphi:{n:'Filadelfia',o:'TPO',sv:4,r:[2,2,2],ind:1,vc:'Filadelfia',...N('Pennsylvania est','New Jersey','Delaware'),at:[-75.4,40.15]},
 cwget:{n:'Pennsylvania centrale',o:'TPO',sv:2,r:[0,2,2],vc:'Gettysburg',...N('Pennsylvania'),at:[-77.4,40.5]},
 cwpit:{n:'Pittsburgh',o:'TPO',sv:2,r:[1,2,0],ind:1,...N('Pennsylvania ovest'),at:[-79.5,40.9]},
 cwnyo:{n:'New York',o:'TPO',sv:4,r:[3,1,1],ind:1,vc:'New York',...N('New York','New Jersey nord'),at:[-75.2,42.2]},
 cwnen:{n:'Nuova Inghilterra',o:'TPO',sv:3,r:[1,2,1],ind:1,...N('Massachusetts','Connecticut','Rhode Island','New Hampshire','Vermont','Maine'),at:[-72,42.3]},
 cwwvi:{n:'Virginia occidentale',o:'TPO',sv:1,r:[1,1,0],...N('West Virginia'),at:[-80.7,38.8]},
 cwcle:{n:'Ohio settentrionale',o:'TOV',sv:2,r:[1,2,1],...N('Ohio nord'),at:[-82.6,40.9]},
 cwcin:{n:'Cincinnati',o:'TOV',sv:3,r:[2,2,1],ind:1,vc:'Cincinnati',...N('Ohio'),at:[-83.5,39.5]},
 cwind:{n:'Indiana-Michigan',o:'TOV',sv:2,r:[0,1,2],...N('Indiana','Michigan'),at:[-86.1,40.3]},
 cwchi:{n:'Chicago',o:'TOV',sv:3,r:[2,2,2],ind:1,vc:'Chicago',...N('Illinois nord','Wisconsin'),at:[-88.8,41.3]},
 cwcai:{n:'Illinois meridionale',o:'TOV',sv:2,r:[0,1,1],vc:'Cairo',...N('Illinois'),at:[-89,38.6]},
 cwstl:{n:'Saint Louis',o:'TOV',sv:4,r:[2,2,2],ind:1,cap:1,vc:'Saint Louis',...N('Missouri'),at:[-91.5,38.5]},
 cwiow:{n:'Iowa-Nebraska',o:'TOV',sv:1,r:[0,0,2],...N('Iowa','Nebraska','Minnesota'),at:[-94,41.7]},
 cwkan:{n:'Kansas',o:'TOV',sv:1,r:[0,0,1],...N('Kansas'),at:[-97.2,38.5]},
 cwmow:{n:'Missouri occidentale',o:'TTE',sv:1,r:[0,1,0],...N('Missouri ovest'),at:[-93.7,38]},
 cwlou:{n:'Kentucky orientale',o:'NEU',sv:2,r:[1,1,1],g:{inf:4,mec:1},vc:'Louisville',...N('Kentucky'),at:[-85.1,37.75]},
 cwpad:{n:'Kentucky occidentale',o:'NEU',sv:1,r:[0,1,1],g:{inf:3,art:1},vc:'Paducah',...N('Kentucky ovest'),at:[-87.6,37.2]},
 cwman:{n:'Virginia settentrionale',o:'TVI',sv:2,r:[0,0,1],vc:'Manassas',...N('Virginia manassas'),at:[-77.95,38.65]},
 cwshe:{n:'Valle dello Shenandoah',o:'TVI',sv:2,r:[0,1,2],...N('Virginia valle'),at:[-79.6,37.85]},
 cwric:{n:'Richmond',o:'TVI',sv:5,r:[1,3,1],ind:1,cap:1,vc:'Richmond',...N('Virginia'),at:[-78.2,37.45]},
 cwnor:{n:'Norfolk',o:'TVI',sv:2,r:[0,1,0],vc:'Norfolk',...N('Virginia norfolk'),at:[-76.85,36.9]},
 cwral:{n:'Raleigh',o:'TVI',sv:2,r:[0,1,1],...N('North Carolina'),at:[-79.9,35.7]},
 cwwil:{n:'Wilmington',o:'TVI',sv:2,r:[0,0,1],vc:'Wilmington',...N('North Carolina costa'),at:[-77.6,35.1]},
 cwcha:{n:'Carolina del Sud',o:'TVI',sv:3,r:[1,0,1],ind:1,vc:'Charleston',...N('South Carolina'),at:[-80.7,33.8]},
 cwsav:{n:'Savannah',o:'TVI',sv:2,r:[0,0,2],vc:'Savannah',...N('Georgia'),at:[-82.7,31.9]},
 cwflo:{n:'Florida',o:'TVI',sv:1,r:[0,0,1],...N('Florida'),at:[-82.1,29.3]},
 cwatl:{n:'Atlanta',o:'TTE',sv:4,r:[1,1,1],ind:1,cap:1,vc:'Atlanta',...N('Georgia nord'),at:[-84,33.6]},
 cwcht:{n:'Tennessee orientale',o:'TTE',sv:2,r:[0,1,1],vc:'Chattanooga',...N('Tennessee est'),at:[-84.3,35.6]},
 cwnas:{n:'Nashville',o:'TTE',sv:3,r:[0,2,1],ind:1,vc:'Nashville',...N('Tennessee'),at:[-86.8,35.75]},
 cwmem:{n:'Memphis',o:'TTE',sv:2,r:[0,1,1],vc:'Memphis',...N('Tennessee ovest'),at:[-88.95,35.65]},
 cwsel:{n:'Alabama',o:'TTE',sv:3,r:[0,2,1],ind:1,vc:'Selma',...N('Alabama'),at:[-86.8,33.2]},
 cwmob:{n:'Mobile',o:'TTE',sv:2,r:[0,0,1],vc:'Mobile',...N('Alabama sud','Florida ovest'),at:[-87,31.2]},
 cwcor:{n:'Corinth',o:'TTE',sv:2,r:[0,0,1],vc:'Corinth',...N('Mississippi nord'),at:[-89.35,34.2]},
 cwvic:{n:'Vicksburg',o:'TTE',sv:3,r:[0,0,1],vc:'Vicksburg',...N('Mississippi'),at:[-89.85,32.3]},
 cwnol:{n:'New Orleans',o:'TTE',sv:4,r:[1,1,1],ind:1,vc:'New Orleans',...N('Louisiana est','Mississippi costa'),at:[-90.35,30.5]},
 cwshr:{n:'Louisiana occidentale',o:'TTE',sv:1,r:[0,0,1],...N('Louisiana'),at:[-92.7,31.5]},
 cwark:{n:'Arkansas',o:'TTE',sv:2,r:[0,1,1],vc:'Little Rock',...N('Arkansas'),at:[-92.6,34.8]},
 cwokl:{n:'Territorio indiano',o:'TTE',sv:1,r:[0,0,1],...N('Oklahoma'),at:[-96.9,35.4]},
 cwgal:{n:'Texas orientale',o:'TTE',sv:2,r:[0,0,1],vc:'Galveston',...N('Texas'),at:[-95.4,31.1]},
 cwtex:{n:'Texas occidentale',o:'TTE',sv:1,r:[0,0,1],...N('Texas ovest'),at:[-98.8,30.6]}};
export const S={cwsny:['Largo di New York',[[-71.3,39.8]]],cwsch:['Baia di Chesapeake',[[-76.25,38.2],[-76.1,37.3],[-74.4,37.8]]],cwsha:['Capo Hatteras',[[-74.6,35]]],cwsca:['Largo di Charleston',[[-78.7,32.2]]],cwsfl:['Stretto della Florida',[[-79.2,27.6],[-81.2,24.95]]],
 cwsge:['Golfo orientale',[[-84.6,28.4]]],cwsgc:['Largo di New Orleans',[[-88.6,28.6],[-89.05,28.85],[-88.6,30.2]]],cwsgt:['Golfo del Texas',[[-94.6,28.2]]],
 cwfba:['Basso Mississippi',[[-91.06,33.4],[-90.2,35.1],[-89.69,36.1],[-91.58,31.2],[-90.35,29.98]]],cwfal:['Alto Mississippi',[[-89.2,37.02],[-90.18,38.7],[-87.5,37.92],[-86.1,38.02],[-91.42,39.9]]]};
export const STRAITS=[['cwsgc','cwfba',['cwnol'],'Forti di New Orleans'],['cwfal','cwfba',['cwmem'],'Batterie di Memphis']];
export const LINKS=[['cwmem','cwark'],['cwvic','cwshr'],['cwstl','cwcai'],['cwstl','cwchi'],['cwpad','cwcai'],['cwlou','cwind']];
export const DAMS=[[[-90,29.4],[-89.55,29.95]]];
export const NOLINK=[['cwfba','cwsgt'],['cwwas','cwnor'],['cwpit','cwwas'],['cwwil','cwsch']];
export const CONVOYS=[['cwsny','cwnyo',1,0,1],['cwsny','cwphi',1,1,0],['cwsch','cwwas',1,0,1],['cwfal','cwcai',0,0,1],['cwfal','cwstl',1,0,1],['cwsch','cwnor',1,0,0],['cwsha','cwwil',1,1,0],['cwsca','cwcha',1,1,0],['cwsca','cwsav',1,0,0],['cwsge','cwmob',1,0,1],['cwsgc','cwnol',1,1,1],['cwsgt','cwgal',1,0,1],['cwfba','cwvic',0,0,1]];
export const RELIEF=[['m',-84.2,35.2,-80.6,37.4,16,.35],['m',-80.4,37.6,-78.6,39.4,12,.3],['m',-78.4,39.9,-76,41.2,8,.3],['m',-94.4,35.3,-92.4,35.9,9,.35],['m',-93.2,36.6,-91.2,37.2,5,.35],['m',-74.6,43.2,-73.8,42.6,5,.3],['m',-85.9,34.2,-85.1,34.8,4,.2],['m',-83.4,37.2,-82.2,37.9,6,.3],
 ['f',-83.8,31.2,-81.8,31.1,7,.3],['f',-82.4,30,-81.6,28.4,8,.3],['f',-79.8,34.3,-77.9,34.7,6,.25],['f',-89.6,31.4,-88.6,32.6,6,.35],['f',-94.4,31.6,-93.4,31,6,.35],['f',-87.6,32.2,-86,32.6,6,.3],['f',-91.8,33.8,-92.4,34,4,.25],['f',-77.9,38.3,-77.5,38.05,3,.08],['f',-79.6,41.6,-77.6,41.7,7,.2],['f',-86.4,42,-84.6,42.4,6,.3],['f',-90.6,42.7,-89.2,42.7,5,.2],['f',-88.6,36.1,-87.7,35.4,4,.25]];
export const GRID=[[25,30,35,40],[-100,-95,-90,-85,-80,-75,-70]];
