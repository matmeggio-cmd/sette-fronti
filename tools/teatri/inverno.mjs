// Finlandia e Carelia, 1939. Province odierne (Natural Earth) riportate ai confini del 1939; laghi e zone dell’istmo disegnati a mano.
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';import CL from 'clipper-lib';
export const id='inverno',W=1500,H=1640,FINI=1,MIN=30;
// scala più stretta a nord del Circolo polare; una lente allarga l’istmo di Carelia, dove si decide la guerra
const rad=Math.PI/180,alto=l=>142*l-26*Math.log(Math.cosh(l-66)),Y0=alto(70.15),base=(o,l)=>[(o-27.6)*Math.cos(l*rad)*176+745,Y0-alto(l)+18],C0=base(29.75,60.75),LENTE=[205,1.25];
export const proj=(o,l)=>{const [x,y]=base(o,l),dx=x-C0[0],dy=y-C0[1],d=Math.hypot(dx,dy)/LENTE[0],k=1+LENTE[1]*Math.exp(-d*d*2);return[C0[0]+dx*k,C0[1]+dy*k-40]};
const PF=JSON.parse(gunzipSync(fs.readFileSync(new URL('./province-fini.json.gz',import.meta.url))));
const Z=1e5,I=r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push({X:Math.round(r[i]*Z),Y:Math.round(r[i+1]*Z)});return o},O=p=>p.flatMap(q=>[+(q.X/Z).toFixed(3),+(q.Y/Z).toFixed(3)]);
const op=(t,A,B)=>{const c=new CL.Clipper();c.AddPaths(A,CL.PolyType.ptSubject,true);c.AddPaths(B,CL.PolyType.ptClip,true);const s=new CL.Paths();c.Execute(t,s,CL.PolyFillType.pftNonZero,CL.PolyFillType.pftNonZero);return s},T_=CL.ClipType,meno=(A,B)=>op(T_.ctDifference,A,B),tra=(A,B)=>op(T_.ctIntersection,A,B),piu=(A,B)=>op(T_.ctUnion,A,B);
// linee mosse: confini e rive non sono mai dritti
let sm=23;const rn=()=>{sm=(sm*16807)%2147483647;return sm/2147483647-.5},mossa=(r,k=4,f=.3,m=.05)=>{let L=[];for(let i=0;i<r.length;i+=2)L.push([r[i],r[i+1]]);for(let q=0;q<k;q++)L=L.flatMap((p,i)=>{const b=L[(i+1)%L.length],dx=b[0]-p[0],dy=b[1]-p[1];if(Math.hypot(dx*.5,dy)<m)return[p];const w=rn()*f;return[p,[(p[0]+b[0])/2-dy*w*1.6,(p[1]+b[1])/2+dx*w*.5]]});return L.flat()};
// laghi: il Ladoga è una zona di mare, gli altri solo acqua
const LAGHI=[
 [31.03,59.95,30.97,60.1,31.0,60.25,30.88,60.35,30.73,60.47,30.62,60.55,30.5,60.64,30.42,60.76,30.27,60.86,30.2,61.0,30.05,61.17,29.95,61.3,30.12,61.42,30.38,61.52,30.66,61.66,30.9,61.66,31.15,61.62,31.45,61.56,31.62,61.44,31.85,61.32,32.2,61.15,32.5,60.98,32.82,60.8,32.94,60.66,32.82,60.5,32.62,60.35,32.58,60.16,32.3,60.13,31.95,60.2,31.62,60.06,31.52,59.91,31.28,59.88],
 [35.45,61.0,35.2,61.3,34.95,61.55,34.45,61.82,34.6,62.0,34.35,62.2,34.8,62.35,34.55,62.65,34.5,62.88,34.9,62.8,35.2,62.55,35.6,62.4,35.95,62.1,36.2,61.75,36.5,61.4,36.45,61.05,36.1,60.92,35.8,60.9],
 [27.75,61.22,28.3,61.13,28.85,61.28,28.45,61.36,28.75,61.66,28.55,61.82,28.25,61.5,27.85,61.38],[29.4,62.2,29.75,62.35,29.85,62.6,29.5,62.55,29.3,62.35],[25.45,61.2,25.65,61.25,25.72,61.6,25.85,62.1,25.6,62.05,25.4,61.6],[26.7,64.3,27.2,64.2,27.6,64.28,27.3,64.42,26.9,64.45],[27.2,68.9,27.9,68.8,28.5,68.95,28.3,69.1,27.7,69.13],[29.3,63.4,29.75,63.1,30.0,63.1,29.7,63.35,29.45,63.5],[33.3,63.35,33.8,63.2,34.0,63.3,33.7,63.42],[34.3,63.8,34.6,63.45,35.1,63.4,35.0,63.65,34.6,63.85],[31.5,65.85,31.8,65.45,32.3,65.5,32.1,65.85,31.8,65.95],[32.5,67.75,32.8,67.4,33.2,67.45,33.1,67.8,32.9,67.95],[26.8,62.6,27.2,62.2,27.6,62.3,27.6,62.8,27.2,62.95]
].map((r,i)=>I(mossa(r,5,i?.95:.4,.03)));
// a ovest di questa linea c’è la Finlandia del 1939: Petsamo, Salla, la Carelia del Ladoga e l’istmo
const CONFINE=[29.5,71,31.95,70.2,31.98,69.95,31.85,69.72,31.55,69.45,31.05,69.1,30.55,68.72,30.0,68.38,29.35,68.08,29.95,67.72,30.3,67.3,30.72,66.95,30.5,66.5,30.15,66.1,30.05,65.7,29.8,65.25,29.65,64.9,30.0,64.55,30.1,64.3,30.45,64.15,30.3,63.8,30.95,63.35,31.55,62.95,31.8,62.7,32.4,62.55,33.05,62.25,32.9,61.9,32.55,61.5,32.2,61.17,31.9,60.9,31.0,60.75,30.75,60.49,30.45,60.43,30.15,60.38,30.05,60.24,29.97,60.12,29.6,60.02,28.5,59.9,26.2,59.85,24,59.6,19,59.3,18,71];
// tra Ilomantsi e Kuusamo il confine non è mai cambiato: vale quello odierno
const FASCIA=[I([26,62.72,34,62.72,34,65.72,26,65.72])];
const P=(c,f=()=>1)=>PF[c].filter(p=>f(p[0])).flatMap(p=>p[1]).flatMap(p=>CL.Clipper.SimplifyPolygon(I(p[0]),CL.PolyFillType.pftNonZero));
const RU=piu(P('Russia',n=>/^(Karelia|Leningrad|City of St|Murmansk)/.test(n)),[]),FI=piu(P('Finland'),[]),CNF=[I(mossa(CONFINE,3,.16,.08))];
const acqua=A=>meno(A,LAGHI),ceduta=acqua(meno(meno(tra(RU,CNF),FI),FASCIA)),sov=acqua(meno(meno(RU,ceduta),FI)),lim=A=>A.filter(q=>Math.abs(CL.Clipper.Area(q))>Z*Z*.0006);
const pezzi=(nome,A)=>{const p=lim(A),f=p.filter(q=>CL.Clipper.Orientation(q)),h=p.filter(q=>!CL.Clipper.Orientation(q));return[nome,f.map(q=>[O(q),...h.filter(x=>CL.Clipper.PointInPolygon(x[0],q)).map(O)])]};
// tagli successivi: ogni zona prende la sua parte, l’ultima quello che resta
const taglia=(A,L,resto)=>{const o=[];for(const [k,r] of L){const c=[I(mossa(r,4,.3))];o.push(pezzi(k,tra(A,c)));A=meno(A,c)}o.push(pezzi(resto,A));return o.filter(x=>x[1].length)};
const CED=taglia(ceduta,[
 ['petsamo',[28,68.05,29.35,68.0,34,69,34,71,28,71]],['salla',[28,65,34,65,34,68.2,28,68.2]],
 // la Carelia del Ladoga, da est a ovest: ogni zona copre anche quelle già tagliate, così non restano schegge
 ['salmi',[31.2,60.6,33.6,60.6,33.6,61.78,32.3,61.86,31.75,61.84,31.3,61.74]],['tolvajarvi',[31.3,61.5,33.6,61.5,33.6,63.2,30.9,63.2,31.05,62.5,31.2,62.1,31.3,61.8]],['sortavala',[28.6,61.42,29.6,61.36,30.2,61.3,32,61.3,32,63,28.6,63]],
 // l’istmo: fascia di confine, linea Mannerheim, retrovie
 ['terijoki',[28.9,59.9,30.0,59.95,30.3,60.3,30.16,60.45,29.83,60.44,29.42,60.36,29.0,60.28]],['rautu',[29.6,60.2,31.2,60.2,30.9,60.56,30.5,60.585,30.12,60.6,29.83,60.44]],
 ['summa',[28.1,59.9,29.6,59.9,29.6,60.36,29.4,60.5,29.12,60.6,28.72,60.58,28.1,60.5]],['taipale',[29.83,60.3,31,60.3,31,60.86,30.2,60.86,29.98,60.8,30.08,60.6]],['muolaa',[29,60.3,30.5,60.3,30.5,60.78,29.9,60.8,29.5,60.78,29.15,60.62,29,60.5]],
 ['kakisalmi',[29.5,60.6,31,60.6,31,61.6,29.1,61.6,29.1,61.3,29.4,61.0]]],'viipuri');
const SOV=taglia(sov,[['murmansk',[27,67.55,32.6,67.62,35,67.3,42,67.2,42,71,27,71]],['kandalaksa',[27,66.15,33.3,66.15,36,65.9,42,65.8,42,69,27,69]],['uchta',[28,64.25,31.4,64.35,32.6,64.6,32.9,65.4,32.5,67,28,67]],['kem',[31.6,63.55,33,63.2,39.5,63.1,39.5,68,31,68]],
 ['reboly',[28,62.75,31.9,62.72,32.9,62.95,33.1,63.6,33.1,65.5,28,65.5]],['petrozavodsk',[30,61.62,33.3,61.55,34.2,61.28,35.3,61.2,39,61,39,64,30,64]],['olonec',[30.5,60.66,33.2,60.62,35.5,60.9,39,60.95,39,62.5,30.5,62.5]],['leningrado',[27,58,30.9,58,31.25,59.2,31.2,59.9,31.05,60,31.2,60.8,27,60.8]]],'volchov');
const di=n=>acqua(P('Finland',q=>q===n));
const FIN=[['South Karelia',[['est',[28.95,60.9,30.5,60.9,30.5,62,28.75,62,28.95,61.3]]]],['Lapland',[['salla',[28.05,65.7,28.15,66.6,27.6,67.1,28.3,67.9,29.6,68.2,31,68,31,65.5]],['inari',[20,67.95,24.5,67.95,27.6,67.75,28.3,67.9,29.6,68.1,31,71,20,71]]]],['Kainuu',[['suomussalmi',[27.9,64.55,31,64.5,31,66,27.9,66]],['kuhmo',[28.75,63.3,28.65,64.1,28.75,65,31,65,31,63.3]]]],['North Karelia',[['lieksa',[28.8,62.95,30.3,62.98,31.8,62.98,31.8,64.2,28.8,64.2]],['ilomantsi',[30.45,63.05,30.35,62.3,30.7,61.9,32,61.9,32,63.05]]]],['Northern Ostrobothnia',[['kuusamo',[28.05,64.5,31,64.5,31,66.6,28.05,66.6]]]]].flatMap(([n,L])=>taglia(di(n),L.map(([k,r])=>[n+' '+k,r]),n));
const USA=new Set(FIN.map(x=>x[0].replace(/ [a-z]+$/,'')));
export const PV={Finland:[...FIN,...PF.Finland.filter(p=>!USA.has(p[0])).map(([n])=>pezzi(n,di(n)))],Ceduta:CED,Sovietica:SOV,Lontano:PF.Russia.filter(p=>/^(Pskov|Novgorod|Vologda|Arkhangel)/.test(p[0])).map(([n,q])=>pezzi(n,acqua(P('Russia',x=>x===n))))};
export const DEAD=['Lontano','Sweden','Norway','Estonia','Latvia'];
const Fi=(f,c=[])=>({c:[],s:[],pv:{...(f.length?{Finland:f}:{}),...(c.length?{Ceduta:c}:{})}}),So=(...l)=>({c:[],s:[],pv:{Sovietica:l}}),I_='AIS',N_='ANO',L_='APL',K_='AKA';
export const T={
 // istmo di Carelia
 wfter:{n:'Terijoki',o:I_,sv:1,r:[0,0,1],...Fi([],['terijoki']),at:[29.62,60.25]},
 wfrau:{n:'Rautu',o:I_,sv:1,r:[0,0,1],...Fi([],['rautu']),at:[30.33,60.49]},
 wfsum:{n:'Summa',o:I_,sv:2,r:[0,1,0],...Fi([],['summa']),at:[28.98,60.41]},
 wfmuo:{n:'Muolaa',o:I_,sv:2,r:[0,0,1],...Fi([],['muolaa']),at:[29.62,60.59]},
 wftai:{n:'Taipale',o:I_,sv:2,r:[0,1,0],...Fi([],['taipale']),at:[30.24,60.71]},
 wfvii:{n:'Viipuri',o:I_,sv:4,r:[1,2,1],ind:1,vc:'Viipuri',...Fi([],['viipuri']),at:[28.75,60.74]},
 wfkak:{n:'Käkisalmi',o:I_,sv:2,r:[0,0,2],vc:'Käkisalmi',...Fi(['South Karelia est'],['kakisalmi']),at:[29.75,61.05]},
 wfhel:{n:'Helsinki',o:I_,sv:5,r:[2,2,2],ind:1,cap:1,vc:'Helsinki',...Fi(['Uusimaa','Päijät-Häme']),at:[25,60.55]},
 wftur:{n:'Turku',o:I_,sv:3,r:[3,0,1],ind:1,vc:'Turku',...Fi(['Finland Proper','Satakunta']),at:[22.5,61]},
 wftam:{n:'Tampere',o:I_,sv:3,r:[0,3,1],ind:1,vc:'Tampere',...Fi(['Pirkanmaa','Tavastia Proper']),at:[23.8,61.6]},
 wfkot:{n:'Kotka',o:I_,sv:2,r:[1,0,1],...Fi(['Kymenlaakso','South Karelia']),at:[27,60.85]},
 wfmik:{n:'Mikkeli',o:I_,sv:2,r:[0,1,1],vc:'Mikkeli',...Fi(['Southern Savonia']),at:[27.4,61.75]},
 // il resto del fronte, dal Ladoga all’Artico
 wfsor:{n:'Sortavala',o:N_,sv:2,r:[0,1,1],vc:'Sortavala',...Fi([],['sortavala']),at:[30.4,61.82]},
 wfsal:{n:'Salmi',o:N_,sv:1,r:[0,1,0],isl:2,...Fi([],['salmi']),at:[32.05,61.62]},
 wftol:{n:'Tolvajärvi',o:N_,sv:1,r:[0,0,1],isl:2,...Fi([],['tolvajarvi']),at:[32.1,62.22]},
 wfilo:{n:'Ilomantsi',o:N_,sv:1,r:[0,0,1],isl:2,...Fi(['North Karelia ilomantsi']),at:[30.95,62.65]},
 wfjoe:{n:'Joensuu',o:N_,sv:2,r:[0,2,0],vc:'Joensuu',...Fi(['North Karelia']),at:[29.55,62.75]},
 wflie:{n:'Lieksa',o:N_,sv:1,r:[0,0,1],isl:2,...Fi(['North Karelia lieksa']),at:[30.1,63.4]},
 wfkuh:{n:'Kuhmo',o:N_,sv:1,r:[0,0,1],isl:2,...Fi(['Kainuu kuhmo']),at:[29.5,64.1]},
 wfsuo:{n:'Suomussalmi',o:N_,sv:1,r:[0,0,1],isl:2,...Fi(['Kainuu suomussalmi','Northern Ostrobothnia kuusamo']),at:[29.0,65.1]},
 wfkaj:{n:'Kajaani',o:N_,sv:1,r:[0,1,1],...Fi(['Kainuu']),at:[28.0,64.05]},
 wfkuo:{n:'Kuopio',o:N_,sv:3,r:[0,1,2],ind:1,vc:'Kuopio',...Fi(['Northern Savonia']),at:[27.5,63.2]},
 wfjyv:{n:'Jyväskylä',o:N_,sv:2,r:[0,2,1],ind:1,...Fi(['Central Finland']),at:[25.4,62.65]},
 wfvaa:{n:'Vaasa',o:N_,sv:2,r:[1,0,2],vc:'Vaasa',...Fi(['Ostrobothnia','Southern Ostrobothnia','Central Ostrobothnia']),at:[23,62.9]},
 wfoul:{n:'Oulu',o:N_,sv:4,r:[2,1,1],ind:1,cap:1,vc:'Oulu',...Fi(['Northern Ostrobothnia']),at:[26.1,64.85]},
 wfrov:{n:'Rovaniemi',o:N_,sv:2,r:[0,1,1],vc:'Rovaniemi',...Fi(['Lapland']),at:[25.3,66.8]},
 wfsla:{n:'Salla',o:N_,sv:1,r:[0,0,1],isl:2,...Fi(['Lapland salla'],['salla']),at:[29.0,67.05]},
 wfina:{n:'Inari',o:N_,sv:1,r:[0,0,1],isl:2,...Fi(['Lapland inari']),at:[26.6,68.55]},
 wfpet:{n:'Petsamo',o:N_,sv:2,r:[0,2,0],isl:2,vc:'Petsamo',...Fi([],['petsamo']),at:[30.55,69.1]},
 // Unione Sovietica
 wflen:{n:'Leningrado',o:L_,sv:6,r:[3,4,3],ind:1,cap:1,vc:'Leningrado',...So('leningrado'),at:[30.35,59.84]},
 wfvol:{n:'Volchov',o:L_,sv:3,r:[1,2,2],ind:1,vc:'Volchov',...So('volchov'),at:[32.8,59.85]},
 wfolo:{n:'Olonec',o:K_,sv:2,r:[0,1,1],...So('olonec'),at:[33.6,61.05]},
 wfpek:{n:'Petrozavodsk',o:K_,sv:4,r:[1,3,1],ind:1,cap:1,vc:'Petrozavodsk',...So('petrozavodsk'),at:[33.7,62.1]},
 wfreb:{n:'Reboly',o:K_,sv:1,r:[0,0,1],isl:2,...So('reboly'),at:[31.6,63.6]},
 wfuch:{n:'Uchta',o:K_,sv:1,r:[0,0,1],isl:2,...So('uchta'),at:[31.1,65.1]},
 wfkem:{n:'Kem’',o:K_,sv:2,r:[1,1,1],vc:'Kem’',...So('kem'),at:[33.7,64.6]},
 wfkan:{n:'Kandalakša',o:K_,sv:2,r:[1,1,0],ind:1,vc:'Kandalakša',...So('kandalaksa'),at:[32.2,66.95]},
 wfmur:{n:'Murmansk',o:K_,sv:3,r:[2,1,1],ind:1,vc:'Murmansk',...So('murmansk'),at:[33.3,68.5]}};
export const S={wfsgf:['Golfo di Finlandia',[[26,59.95],[28.3,60.1]]],wfsbo:['Golfo di Botnia',[[19.9,61.5],[23,64.3]]],wfsld:['Lago Ladoga',[[31.4,60.9]]],wfsbi:['Mar Bianco',[[36,65.6]]],wfsar:['Mare di Barents',[[34.5,69.95]]]};
export const LINKS=[['wfsla','wfsuo'],['wfsar','wfpet'],['wfsar','wfsbi'],['wfmuo','wftai']];export const NOLINK=[['wfkak','wfjoe'],['wfkak','wfmik'],['wfsla','wfoul'],['wfjoe','wfkaj'],['wfkot','wfsor'],['wfkot','wfjoe'],['wfsuo','wfrov'],['wfkuh','wfuch'],['wfsla','wfmur'],['wfsla','wfuch'],['wfter','wfvii'],['wfjoe','wfkuh'],['wflie','wfkuo'],['wfsor','wfvii'],['wfsal','wfsor']];
export const CONVOYS=[['wfsbo','wftur',1,0,1],['wfsbo','wfoul',1,0,1],['wfsgf','wfhel',1,0,1],['wfsgf','wflen',1,0,0],['wfsar','wfmur',1,0,0]];
// foreste lungo tutto il confine, alture spoglie in Lapponia
export const RELIEF=[['f',28.9,65.6,29.4,64.75,6,.3],['f',29.2,64.3,29.9,63.85,4,.2],['f',28.3,66.6,29.1,67.6,6,.3],['f',29.9,63.35,30.5,62.85,4,.15],['f',30.9,62.9,31.1,62.6,3,.1],['f',31.5,62.35,32.3,62.1,4,.12],['f',31.9,61.75,32.3,61.5,3,.08],['f',30.9,64.0,32.6,63.2,6,.25],['f',30.6,65.6,32.4,64.7,7,.3],['f',33.6,64.2,35.6,63.3,7,.3],['f',33.0,62.5,34.0,61.9,4,.15],['f',33.3,61.1,34.6,61.0,4,.12],
 ['f',31.9,66.2,32.8,65.6,4,.2],['f',33.4,60.2,35.2,59.6,6,.2],['f',25.2,62.9,27.0,63.5,6,.25],['f',22.9,62.7,24.2,63.0,5,.25],['f',26.0,64.6,27.0,65.4,6,.3],['f',23.3,61.9,24.6,61.6,4,.15],['f',24.6,66.9,26.6,67.3,6,.3],['f',29.0,61.35,29.7,61.2,3,.06],['f',29.0,60.9,29.35,60.72,3,.05],['f',22.6,60.9,23.5,60.75,3,.1],
 ['m',21.3,69.0,23.0,68.6,4,.1],['m',24.0,68.1,25.0,68.3,4,.12],['m',27.4,68.2,28.6,68.35,4,.12],['m',33.2,67.85,35.0,67.75,5,.12],['m',36.5,67.5,39,67.4,4,.15],['m',29.9,69.1,30.6,69.3,3,.08]];
export const GRID=[[60,62,64,66,68,70],[20,24,28,32,36]];
