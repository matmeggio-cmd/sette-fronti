// Normandia, 6 giugno 1944. Le zone sono gruppi di comuni.
// Confini comunali: IGN Admin Express 2018, Licence Ouverte 2.0, ridotti da gregoiredavid/france-geojson.
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';
export const id='no',W=1800,H=1260,PREC=.001,MIN=30;
export const proj=(o,l)=>[(o+2.0)*654.5,(49.8-l)*1002];
export const PV=JSON.parse(gunzipSync(fs.readFileSync(new URL('./comuni.json.gz',import.meta.url))));
// il comune moderno di Sainte-Mère arriva al mare: la striscia costiera va a Utah
const cut=(r,X,k)=>{const o=[];for(let i=0;i<r.length;i+=2){const a=[r[i],r[i+1]],b=[r[(i+2)%r.length],r[(i+3)%r.length]],A=(a[0]-X)*k>=0,B=(b[0]-X)*k>=0;if(A)o.push(...a);if(A!==B){const t=(X-a[0])/(b[0]-a[0]);o.push(X,a[1]+(b[1]-a[1])*t)}}return o};
{const f=PV.NM.find(q=>q[0]==='Sainte-Mère-Église'),P=f[1][0][0];PV.NM.push(['Costa di Utah',[[cut(P,-1.285,1)]]]);f[1]=[[cut(P,-1.285,-1)]]}
// La costa inglese sta più a nord: qui è un riquadro in alto, fuori scala, solo per i porti da cui partono i rinforzi
const mar=[[660,6],[668,58],[690,94],[716,90],[738,108],[772,100],[800,112],[822,140],[838,118],[872,112],[902,126],[936,118],[965,130],[1000,120],[1030,126],[1052,108],[1072,116],[1098,104],[1118,130],[1146,136],[1160,118],[1196,126],[1232,112],[1268,120],[1300,104],[1334,108],[1360,86],[1392,78],[1404,6]],ll=([x,y])=>[x/654.5-2,49.8-y/1002];
const pol=(a,b)=>{const q=mar.filter(p=>p[0]>=a&&p[0]<=b),o=[[a,-4],...q,[b,-4]];return[[o.flatMap(ll)]]};
PV.EN=[['Portland',pol(660,1000)],['Portsmouth',pol(1000,1404)]];
export const DEAD=['NX'];const c=['NM'];
const Z=(n,s,x={})=>({n,o:'OGE',sv:1,r:[0,0,0],c,s:Array.isArray(s[0])?s:[s],...x});
export const T={
  zche:Z('Cherbourg',[[-1.62,49.62],[-1.8,49.63]],{sv:4,ind:1,vc:'Cherbourg',r:[1,1,1],at:[-1.62,49.6]}),
  zbar:Z('Barfleur',[-1.33,49.63]),zval:Z('Valognes',[-1.48,49.51],{r:[0,0,1]}),zbrn:Z('Barneville',[[-1.72,49.42],[-1.78,49.5]]),
  zsme:Z('Sainte-Mère-Église',[-1.36,49.4],{sv:2,vc:'Sainte-Mère-Église',r:[0,0,1]}),zuta:Z('Utah Beach',[[-1.25,49.42],[-1.22,49.42],[-1.27,49.48]],{sv:2}),
  zcar:Z('Carentan',[[-1.27,49.29],[-1.32,49.24]],{sv:3,vc:'Carentan',r:[0,1,1]}),zhay:Z('La Haye-du-Puits',[[-1.55,49.29],[-1.6,49.18]]),
  zisi:Z('Isigny',[-1.07,49.3]),zoma:Z('Omaha Beach',[[-.88,49.35],[-.96,49.37],[-.8,49.33]],{sv:2}),
  zgol:Z('Gold Beach',[[-.6,49.32],[-.7,49.33],[-.53,49.32]],{sv:2}),zjun:Z('Juno Beach',[[-.42,49.31],[-.48,49.3]],{sv:2}),zswo:Z('Sword Beach',[[-.31,49.28],[-.32,49.24]],{sv:2}),
  zpeg:Z('Ponte Pegasus',[-.21,49.23],{sv:2,r:[0,0,0]}),zbay:Z('Bayeux',[[-.7,49.25],[-.62,49.23]],{sv:2,vc:'Bayeux',r:[0,1,1]}),
  zcae:Z('Caen',[[-.37,49.17],[-.47,49.2]],{sv:5,ind:1,cap:1,vc:'Caen',r:[2,2,2]}),ztil:Z('Villers-Bocage',[[-.65,49.1],[-.55,49.12]]),zcau:Z('Caumont',[[-.84,49.1],[-.85,49.17]]),
  zslo:Z('Saint-Lô',[[-1.09,49.11],[-1.15,49.05],[-1.05,49.18]],{sv:3,vc:'Saint-Lô',r:[0,1,1]}),zcou:Z('Coutances',[[-1.45,49.04],[-1.35,49.1]],{sv:2,r:[0,0,1]}),
  zvir:Z('Vire',[[-.89,48.85],[-1.1,48.86]],{sv:2,r:[0,0,1]}),zgra:Z('Granville',[-1.5,48.86],{r:[0,0,1]}),zavr:Z('Avranches',[-1.32,48.69],{sv:3,vc:'Avranches',r:[1,0,1]}),zmor:Z('Mortain',[-.96,48.66]),
  zcon:Z('Condé-Flers',[[-.55,48.86],[-.55,48.72],[-.6,48.98]]),zthu:Z('Thury-Harcourt',[-.42,49.02]),zfal:Z('Falaise',[[-.2,48.9],[-.15,48.98]],{sv:3,vc:'Falaise',r:[0,1,1]}),zarg:Z('Argentan',[[-.02,48.74],[-.25,48.72]],{sv:2,ind:1,r:[1,1,0]}),
  zlis:Z('Lisieux',[[.22,49.13],[.02,49.08]],{sv:2,ind:1,r:[1,0,1]}),zdea:Z('Deauville',[[.08,49.32],[-.06,49.25],[.23,49.38]],{r:[0,0,1]}),
  zhav:Z('Le Havre',[[.2,49.55],[.45,49.55]],{sv:3,ind:1,vc:'Le Havre',at:[.19,49.545],r:[1,1,1]}),zber:Z('Bernay',[[.55,49.08],[.5,49.32]]),zvim:Z('Vimoutiers',[[.2,48.93],[.35,48.78]]),
  zpld:Z('Portland',[-.75,49.74],{o:'OUS',c:['EN'],sv:5,ind:1,cap:1,r:[2,2,2],at:[-.744,49.734]}),zpsm:Z('Portsmouth',[-.16,49.74],{o:'OUK',c:['EN'],sv:5,ind:1,cap:1,r:[2,2,2],at:[-.249,49.732]}),
};
export const S={ych:['Largo di Cherbourg',[[-1.5,49.75]]],yut:['Rada di Utah e Omaha',[[-1.05,49.47],[-.86,49.655]]],yse:['Baia della Senna',[[-.4,49.44],[-.05,49.64]]],yma:['Canale della Manica',[[-.46,49.65]]],yma2:['Costa del Cotentin',[[-1.85,49.2]]]};
export const STRAITS=[],DAMS=[],CONVOYS=[],GRID=[[],[]];
export const RELIEF=[['f',-1.1,49,-.7,49,10,.12],['f',-.8,48.9,-.4,48.95,9,.1],['f',-1.3,49.18,-1,49.2,5,.05],['f',-.9,49.23,-.8,49.2,4,.03],['f',-1.6,49.5,-1.4,49.55,4,.06],['f',-.3,48.7,.1,48.68,8,.05],['f',.1,49.2,.4,49.2,6,.08],['m',-.55,48.93,-.3,48.95,5,.04],['m',-1,48.72,-.7,48.7,4,.04]];
