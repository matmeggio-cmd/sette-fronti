// Falkland/Malvine, aprile-giugno 1982. Le zone nascono da fa-terreno.json (vedi terreno.py): qui nomi, valori e padroni.
import fs from 'node:fs';
const leggi=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url)));
export const id='fa',W=2130,H=1260,MIN=30,proj=(x,y)=>[x,y],{pv,centri:C}=leggi('./fa-zone.json'),PV={FA:pv.filter(p=>p[0]!=='wcil'),CL:pv.filter(p=>p[0]==='wcil')};
const G=(k,n,o,sv=1,x={})=>[k,{n,o,sv,r:[0,0,0],c:[],pv:{FA:[k]},s:[C[k]],at:C[k],...x}];
export const T=Object.fromEntries([
  G('wpeb','Isola Pebble','FAR',2,{r:[0,0,1]}),
  G('whil','Hill Cove','FAR',1),
  G('wcha','Chartres','FAR',1),
  G('whow','Port Howard','FAR',2,{vc:'Port Howard',r:[0,0,1]}),
  G('wfox','Fox Bay','FAR',2,{vc:'Fox Bay',r:[0,0,1]}),
  G('wste','Port Stephens','FAR',1),
  G('wwed','Isola Weddell','FAR',1),
  G('wdun','Dunnose Head','FAR',1),
  G('wdol','Capo Dolphin','FAR',1),
  G('wsan','San Carlos','FAR',2,{vc:'San Carlos'}),
  G('wdou','Douglas','FAR',1),
  G('wtea','Teal Inlet','FAR',2),
  G('wsal','Salvador','FAR',1),
  G('wlou','Port Louis','FAR',1),
  G('wvol','Volunteer','FAR',1),
  G('wken','Monte Kent','FAR',2),
  G('wlon','Monte Longdon','FAR',2),
  G('whar','Monte Harriet','FAR',2),
  G('wsta','Stanley','FAR',4,{ind:1,cap:1,vc:'Stanley',r:[1,1,2]}),
  G('wfit','Fitzroy','FAR',2,{vc:'Fitzroy'}),
  G('wmtp','Mount Pleasant','FAR',1),
  G('wgoo','Goose Green','FAR',3,{vc:'Goose Green',r:[0,1,1]}),
  G('wwal','Walker Creek','FAR',1),
  G('wnor','North Arm','FAR',1),
  G('wspe','Lafonia','FAR',1),
  G('wcom','Comodoro Rivadavia','FAV',3,{ind:1,r:[1,1,2]}),
  G('wsju','San Julián','FAV',2,{ind:1,r:[1,1,1]}),
  G('wgal','Río Gallegos','FAV',4,{ind:1,cap:1,r:[2,2,2]}),
  G('wgra','Río Grande','FAV',3,{ind:1,r:[1,1,1]}),
  G('wasc','Isola Ascensione','FFL',4,{ind:1,cap:1,r:[2,2,3]}),
  G('wgeo','Georgia del Sud','FBR',3,{ind:1,cap:1,vc:'Georgia del Sud',r:[2,2,2]})]);
export const S={"rarn": ["Mare Argentino", [[560, 140]]], "rarw": ["Acque a ovest", [[330, 640], [560, 560]]], "rars": ["Mare di Capo Horn", [[640, 1190]]], "rnor": ["Acque a nord", [[1130, 170]]], "rsou": ["Stretto di San Carlos", [[1260, 585], [1310, 525], [1160, 690], [1105, 790]]], "rnea": ["Acque a nord-est", [[1660, 260]]], "rest": ["Acque di Stanley", [[1970, 560]]], "rsea": ["Acque a sud-est", [[1620, 960]]], "rsud": ["Acque a sud", [[1130, 1130]]], "rasc": ["Atlantico centrale", [[1800, 90], [2090, 260]]], "rgeo": ["Mare della Georgia", [[1810, 1200], [2090, 960]]]},DEAD=['CL'],STRAITS=[],DAMS=[],CONVOYS=[],GRID=[[],[]],RELIEF=[];
