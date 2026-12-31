// Francia e Germania, 1870. Proiezione conica conforme; dipartimenti e regioni odierne (Natural Earth), i Länder più grandi sono spezzati lungo i confini storici.
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';import CL from 'clipper-lib';
export const id='prussia',W=1800,H=1300,FINI=1,MIN=40;
const rad=Math.PI/180,a=47*rad,b=53*rad,n=Math.log(Math.cos(a)/Math.cos(b))/Math.log(Math.tan(Math.PI/4+b/2)/Math.tan(Math.PI/4+a/2)),F=Math.cos(a)*Math.tan(Math.PI/4+a/2)**n/n,rho=l=>F/Math.tan(Math.PI/4+l*rad/2)**n,L0=6.2,K=8800,Y0=rho(54.42);
const base=(o,l)=>{const r=rho(l),t=n*(o-L0)*rad;return[K*r*Math.sin(t)+900,K*(r*Math.cos(t)-Y0)+20]};
// Lorena e Alsazia sono piccole e ci si combatte sempre: una lente le allarga senza strappi
const C0=base(6.5,48.75),LENTE=[330,.42];
export const proj=(o,l)=>{const [x,y]=base(o,l),dx=x-C0[0],dy=y-C0[1],d=Math.hypot(dx,dy)/LENTE[0],k=1+LENTE[1]*Math.exp(-d*d*2);return[C0[0]+dx*k,C0[1]+dy*k]};
const PF=JSON.parse(gunzipSync(fs.readFileSync(new URL('./province-fini.json.gz',import.meta.url))));
const Z=1e5,I=r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push({X:Math.round(r[i]*Z),Y:Math.round(r[i+1]*Z)});return o},O=p=>p.flatMap(q=>[+(q.X/Z).toFixed(3),+(q.Y/Z).toFixed(3)]);
const op=(t,A,B)=>{const c=new CL.Clipper();c.AddPaths(A,CL.PolyType.ptSubject,true);c.AddPaths(B,CL.PolyType.ptClip,true);const s=new CL.Paths();c.Execute(t,s,CL.PolyFillType.pftEvenOdd,CL.PolyFillType.pftNonZero);return s},meno=(A,B)=>op(CL.ClipType.ctDifference,A,B),tra=(A,B)=>op(CL.ClipType.ctIntersection,A,B);
// ogni Land: parti [nome, poligono in gradi]; quello che resta prende il nome del Land
const PARTI={
 // Palatinato bavarese, Assia renana compresa; a nord-ovest resta la Renania di Treviri e Coblenza
 'Rheinland-Pfalz':[['sud',[7.0,48.8,7.32,49.42,7.62,49.62,7.72,49.86,8.1,49.99,8.6,50.12,8.7,48.8]]],
 // il Reno di Colonia a ovest, la Ruhr al centro, la Vestfalia a est
 'Nordrhein-Westfalen':[['ovest',[5.7,50.2,5.7,51.02,6.3,51.12,7.15,51.12,7.7,51.02,8.0,50.2]],['ruhr',[5.7,51,5.7,52,6.9,52,7.35,51.75,7.75,51.6,7.8,51.35,7.7,51,7.1,51.0]]],
 // Baden lungo il Reno, dal Meno al lago di Costanza
 'Baden-Württemberg':[['ovest',[7.3,47.3,9.35,47.55,9.15,47.9,8.5,48.05,8.32,48.45,8.62,48.85,8.98,49.08,9.1,49.4,9.75,49.5,9.75,49.9,8.2,49.9,7.3,48.8]]],
 // la Baviera: Svevia a ovest del Lech, Franconia a nord, Baviera vecchia a sud-est
 Bayern:[['svevia',[9.5,47.2,10.85,47.4,10.9,48.45,10.95,48.78,10.35,49.05,9.9,48.9,9.4,48]],['nord',[8.8,51.2,8.8,49.4,9.9,48.9,10.35,49.05,10.95,48.9,11.6,48.95,12.2,49.05,12.6,49.3,13.2,49.3,13.2,51.2]]],
 Brandenburg:[['nord',[10.8,52.9,12.6,52.92,13.4,52.96,14.6,52.9,14.6,53.8,10.8,53.8]]],
 Niedersachsen:[['est',[9.6,51.2,9.62,52.1,10.0,52.55,10.2,53.05,11,53.05,11.8,53.1,11.8,51.2]]]};
// i tagli seguono una linea mossa, non dritta
let sm=11;const rn=()=>{sm=(sm*16807)%2147483647;return sm/2147483647-.5},mossa=(r,k=4,f=.26)=>{let L=[];for(let i=0;i<r.length;i+=2)L.push([r[i],r[i+1]]);for(let q=0;q<k;q++)L=L.flatMap((p,i)=>{const b=L[(i+1)%L.length],dx=b[0]-p[0],dy=b[1]-p[1];if(Math.hypot(dx,dy)<.07)return[p];const w=rn()*f;return[p,[(p[0]+b[0])/2-dy*w*1.4,(p[1]+b[1])/2+dx*w*.6]]});return L.flat()};
const pezzi=(nome,A)=>{const p=A.filter(q=>Math.abs(CL.Clipper.Area(q))>Z*Z*.0004);if(!p.length)return null;const f=p.filter(q=>CL.Clipper.Orientation(q)),h=p.filter(q=>!CL.Clipper.Orientation(q));return[nome,f.map(q=>[O(q),...h.filter(x=>CL.Clipper.PointInPolygon(x[0],q)).map(O)])]};
export const PV={Germany:PF.Germany.flatMap(([nome,P])=>{if(!PARTI[nome])return[[nome,P]];let A=P.flat().map(I);const o=[];for(const [k,q] of PARTI[nome]){const c=[I(mossa(q))];o.push(pezzi(nome+' '+k,tra(A,c)));A=meno(A,c)}o.push(pezzi(nome,A));return o.filter(Boolean)})};
const USATI=/^(Ardennes|Aisne|Meuse|Meurthe|Moselle|Bas-Rhin|Haute-Rhin|Terr|Doubs|Ain|Jura|Manche|Calvados|Eure|Seine-|Somme|Pas-de|Nord|Indre|Loir-et|Mayenne|Sarthe|Haute-Marne|Marne|Rhône|Vosges|Loire$|Allier|Loiret|Maine|Aube|Paris|Hauts-de|Val-|Yvelines|Cher|Nièvre|Côte-d'Or|Oise|Orne|Haute-Saône|Saône|Yonne|Essonne|Seien)/;
PV.France=PF.France.filter(p=>USATI.test(p[0]));PV.Resto=PF.France.filter(p=>!USATI.test(p[0]));
export const DEAD=['Resto','Belgium','Luxembourg','Netherlands','Switzerland','Austria','Czech Republic','Poland','Italy','United Kingdom','Denmark','Liechtenstein','France','Germany'];
const Fr=(...l)=>({c:[],s:[],pv:{France:l}}),De=(...l)=>({c:[],s:[],pv:{Germany:l}});
export const T={
 fppar:{n:'Parigi',o:'DRE',sv:5,r:[3,2,2],ind:1,cap:1,vc:'Parigi',...Fr('Paris','Hauts-de-Seine','Seine-Saint-Denis','Val-de-Marne',"Val-d'Oise",'Yvelines','Essonne','Seien-et-Marne'),at:[2.55,48.75]},
 fpmet:{n:'Metz',o:'DRE',sv:3,r:[0,3,0],ind:1,vc:'Metz',...Fr('Moselle'),at:[6.55,49.05]},
 fpstr:{n:'Strasburgo',o:'DRE',sv:3,r:[1,1,1],ind:1,vc:'Strasburgo',...Fr('Bas-Rhin'),at:[7.6,48.62]},
 fpbel:{n:'Belfort',o:'DRE',sv:2,r:[0,1,1],vc:'Belfort',...Fr('Haute-Rhin','Territoire de Belfort'),at:[7.2,47.85]},
 fpnan:{n:'Nancy',o:'DRE',sv:2,r:[0,2,0],vc:'Nancy',...Fr('Meurthe-et-Moselle'),at:[6.2,48.68]},
 fpvos:{n:'Vosgi',o:'DRE',sv:1,r:[0,1,1],...Fr('Vosges'),at:[6.35,48.2]},
 fpver:{n:'Verdun',o:'DRE',sv:2,r:[0,1,0],vc:'Verdun',...Fr('Meuse'),at:[5.35,49.05]},
 fpsed:{n:'Sedan',o:'DRE',sv:2,r:[0,1,0],vc:'Sedan',...Fr('Ardennes'),at:[4.65,49.65]},
 fpcha:{n:'Châlons',o:'DRE',sv:2,r:[1,0,1],vc:'Châlons',...Fr('Marne'),at:[4.2,48.98]},
 fpsoi:{n:'Soissons',o:'DRE',sv:2,r:[0,0,1],vc:'Soissons',...Fr('Aisne'),at:[3.6,49.55]},
 fplan:{n:'Langres',o:'DRE',sv:1,r:[0,1,1],...Fr('Haute-Marne','Aube'),at:[4.75,48.2]},
 fplil:{n:'Lilla',o:'DLO',sv:3,r:[0,3,0],ind:1,vc:'Lilla',...Fr('Nord','Pas-de-Calais'),at:[2.75,50.5]},
 fpami:{n:'Amiens',o:'DLO',sv:2,r:[0,0,1],vc:'Amiens',...Fr('Somme','Oise'),at:[2.35,49.75]},
 fprou:{n:'Rouen',o:'DLO',sv:3,r:[2,0,0],ind:1,vc:'Rouen',...Fr('Seine-Maritime','Eure'),at:[1,49.35]},
 fpcae:{n:'Bassa Normandia',o:'DLO',sv:2,r:[1,0,1],vc:'Cherbourg',...Fr('Calvados','Manche','Orne'),at:[-.3,48.9]},
 fplem:{n:'Le Mans',o:'DLO',sv:2,r:[0,0,1],vc:'Le Mans',...Fr('Sarthe','Mayenne'),at:[-.1,48.05]},
 fpcht:{n:'Chartres',o:'DLO',sv:1,r:[0,0,1],...Fr('Eure-et-Loir'),at:[1.35,48.3]},
 fporl:{n:'Orléans',o:'DLO',sv:3,r:[1,0,1],vc:'Orléans',...Fr('Loiret','Loir-et-Cher'),at:[2,47.85]},
 fptou:{n:'Tours',o:'DLO',sv:4,r:[2,1,2],ind:1,cap:1,vc:'Tours',...Fr('Indre-et-Loire','Maine-et-Loire'),at:[.3,47.35]},
 fpbou:{n:'Bourges',o:'DLO',sv:2,r:[0,2,0],ind:1,...Fr('Cher','Indre'),at:[2.1,46.9]},
 fpnev:{n:'Nevers',o:'DLO',sv:1,r:[0,0,1],...Fr('Nièvre','Yonne'),at:[3.5,47.5]},
 fpdig:{n:'Digione',o:'DLO',sv:2,r:[1,0,1],vc:'Digione',...Fr("Côte-d'Or"),at:[4.75,47.4]},
 fpbes:{n:'Besançon',o:'DLO',sv:2,r:[0,1,1],vc:'Besançon',...Fr('Doubs','Jura','Haute-Saône'),at:[6.1,47.2]},
 fplio:{n:'Lione',o:'DLO',sv:3,r:[1,2,1],ind:1,vc:'Lione',...Fr('Saône-et-Loire','Rhône','Ain','Loire','Allier'),at:[4.5,46.5]},
 fpsaa:{n:'Saarbrücken',o:'DPR',sv:2,r:[0,2,0],vc:'Saarbrücken',...De('Saarland'),at:[6.95,49.4]},
 fptre:{n:'Treviri e Coblenza',o:'DPR',sv:2,r:[0,1,2],vc:'Coblenza',...De('Rheinland-Pfalz'),at:[7,50.15]},
 fpcol:{n:'Colonia',o:'DPR',sv:3,r:[2,1,0],ind:1,vc:'Colonia',...De('Nordrhein-Westfalen ovest'),at:[6.9,50.85]},
 fpwes:{n:'Vestfalia',o:'DPR',sv:3,r:[0,4,1],ind:1,vc:'Essen',...De('Nordrhein-Westfalen','Nordrhein-Westfalen ruhr'),at:[7.9,51.7]},
 fpfra:{n:'Francoforte',o:'DPR',sv:3,r:[3,0,1],vc:'Francoforte',...De('Hessen'),at:[9,50.55]},
 fphan:{n:'Hannover',o:'DPR',sv:2,r:[0,1,3],ind:1,vc:'Hannover',...De('Niedersachsen est','Niedersachsen','Bremen'),at:[9.2,52.7]},
 fpham:{n:'Amburgo',o:'DPR',sv:2,r:[2,0,0],vc:'Amburgo',...De('Hamburg','Schleswig-Holstein'),at:[9.8,53.85]},
 fpmec:{n:'Meclemburgo',o:'DPR',sv:1,r:[0,0,3],...De('Mecklenburg-Vorpommern','Brandenburg nord'),at:[12,53.6]},
 fpmag:{n:'Magdeburgo',o:'DPR',sv:2,r:[0,2,1],...De('Sachsen-Anhalt'),at:[11.7,52.1]},
 fpber:{n:'Berlino',o:'DPR',sv:5,r:[2,2,1],ind:1,cap:1,vc:'Berlino',...De('Berlin','Brandenburg'),at:[13.5,52.3]},
 fpsas:{n:'Sassonia e Turingia',o:'DPR',sv:3,r:[1,2,2],ind:1,vc:'Lipsia',...De('Sachsen','Thüringen'),at:[12.6,51.05]},
 fppal:{n:'Palatinato',o:'DBA',sv:2,r:[1,0,2],vc:'Magonza',...De('Rheinland-Pfalz sud'),at:[7.95,49.45]},
 fpbad:{n:'Baden',o:'DBA',sv:2,r:[1,0,2],vc:'Rastatt',...De('Baden-Württemberg ovest'),at:[8.1,48.3]},
 fpwur:{n:'Württemberg',o:'DBA',sv:3,r:[1,2,2],ind:1,vc:'Stoccarda',...De('Baden-Württemberg'),at:[9.4,48.6]},
 fpnor:{n:'Franconia',o:'DBA',sv:2,r:[0,2,2],ind:1,vc:'Norimberga',...De('Bayern nord'),at:[11,49.7]},
 fpmon:{n:'Monaco',o:'DBA',sv:4,r:[2,1,3],ind:1,cap:1,vc:'Monaco',...De('Bayern','Bayern svevia'),at:[11.6,48.2]}};
export const S={fpsma:['Canale della Manica',[[0,49.9]]],fpspa:['Stretto di Calais',[[1.6,51.2]]],fpsno:['Mare del Nord',[[4,53.3]]],fpshe:['Baia di Helgoland',[[7.8,54]]],fpsba:['Mar Baltico',[[11.2,54.3]]]};
export const LINKS=[];export const NOLINK=[['fpsma','fplio'],['fpsma','fpbou'],['fpsma','fptou'],['fpsma','fplem'],['fpnev','fppar']];
export const CONVOYS=[['fpsma','fprou',1,0,1],['fpsma','fpcae',1,0,1],['fpspa','fplil',0,1,1],['fpshe','fpham',1,0,0],['fpshe','fphan',0,0,1]];
export const RELIEF=[['m',7.2,48.5,6.9,47.95,5,.1],['m',5.9,47.0,6.5,46.4,5,.1],['m',5.1,45.4,6.6,45.2,5,.2],['m',3.0,45.7,2.8,45.2,4,.15],['m',4.1,47.2,4.0,46.9,3,.08],['m',10.2,51.85,10.9,51.7,4,.08],['m',12.6,50.55,13.6,50.75,5,.08],['m',10.6,47.6,12.6,47.7,6,.08],['m',14.6,50.8,15.8,50.8,4,.1],
 ['f',8.2,48.6,8.15,47.95,5,.08],['f',5.0,50.0,5.7,50.0,4,.1],['f',4.95,49.25,5.0,49.0,3,.05],['f',6.5,50.35,6.9,50.2,3,.1],['f',1.9,47.6,2.2,47.5,3,.1],['f',9.3,51.1,9.0,50.6,4,.15],['f',10.4,50.7,11.2,50.5,4,.1],['f',9.7,53.0,10.4,52.9,4,.12],['f',13.1,49.0,13.4,48.9,3,.1],['f',.2,48.55,.6,48.6,2,.08],['f',13.6,51.9,14.1,52.0,3,.1]];
export const GRID=[[46,48,50,52,54],[-2,0,2,4,6,8,10,12,14]];
