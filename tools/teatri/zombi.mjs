// Zombi: Tramonda, l'isola del Brusio. Mondo inventato: coste, monti e zone nascono da zombi-terreno.json (python3 tools/teatri/terreno.py zombi); qui nomi, valori, padroni e ponti.
import fs from 'node:fs';
const leggi=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url)));
export const id='zombi',W=2100,H=1300,MIN=30,proj=(x,y)=>[x,y],{pv,centri:C}=leggi('./zombi-zone.json'),PV={ZB:pv};
const G=(k,n,o,sv=1,x={})=>['zb'+k,{n,o,sv,r:[0,0,0],c:[],pv:{ZB:['zb'+k]},s:[C['zb'+k]],at:C['zb'+k],...x}];
export const T=Object.fromEntries([
  G('cas','Forte Ponente','VSO',5,{ind:1,cap:1,vc:'Forte Ponente',r:[2,2,2]}),G('bas','Porto Ponente','VSO',2,{ind:1,r:[1,1,0]}),G('osp','Ospedale Grande','VSO',3,{vc:'Ospedale Grande',r:[0,1,1]}),G('pri','Roccachiusa','VSO',2,{r:[0,2,0]}),
  G('dig','Diga del Lago','VSO',3,{ind:1,vc:'Diga del Lago',r:[2,1,0]}),G('rad','Colle Antenna','VSO',2,{r:[1,0,1]}),G('pon','Ponte Lungo','VSO',2,{r:[0,1,1]}),G('iss','Isola Quarantena','VSO',2,{isl:1,r:[1,0,1]}),
  G('gin','Borgo Ginestra','VCO',5,{ind:1,cap:1,vc:'Borgo Ginestra',r:[1,2,3]}),G('mul','Colle del Mulino','VCO',2,{r:[0,0,2]}),G('scu','Scuola Media','VCO',3,{vc:'Scuola Media',r:[1,0,1]}),G('mer','Mercati Generali','VCO',3,{ind:1,vc:'Mercati Generali',r:[1,1,1]}),
  G('vig','Vigne Alte','VCO',2,{r:[0,0,2]}),G('cal','Cala Pescatori','VCO',2,{r:[1,0,1]}),G('mna','Monastero','VCO',2,{r:[0,1,1]}),G('sos','Area di Sosta','VCO',2,{r:[2,0,0]}),
  G('ser','Serra Sperimentale','NEU',3,{r:[1,0,1]}),G('biv','Bivio Rosso','NEU',3,{vc:'Bivio Rosso',r:[1,1,1]}),
  G('sel','Selvabruna','VBR',5,{ind:1,cap:1,vc:'Selvabruna',r:[2,1,3]}),G('seg','Segheria','VBR',3,{ind:1,vc:'Segheria',r:[0,2,1]}),G('cam','Campeggio dei Pini','VBR',2,{r:[1,0,1]}),G('tor','Torbiera','VBR',2,{r:[1,0,1]}),
  G('cor','Monte Corvo','VBR',2,{r:[0,2,0]}),G('cav','Cava Bianca','VBR',2,{r:[0,2,0]}),G('ter','Terme Vecchie','VBR',3,{vc:'Terme Vecchie',r:[1,0,2]}),G('far','Faro del Nord','VBR',1,{isl:1,r:[1,0,0]}),G('rif','Rifugio Alto','VBR',2,{r:[0,1,1]}),
  G('cen','Lumera Centro','VFO',5,{ind:1,cap:1,vc:'Lumera Centro',r:[2,1,3]}),G('sta','Stazione Grande','VFO',3,{ind:1,vc:'Stazione Grande',r:[1,2,0]}),G('por','Porto Vecchio','VFO',3,{ind:1,r:[1,1,1]}),G('gra','Grattacieli','VFO',2,{r:[1,1,0]}),
  G('aer','Aeroporto','VFO',3,{vc:'Aeroporto',r:[2,0,0]}),G('zoo','Zoo Comunale','VFO',2,{r:[0,0,2]}),G('per','Periferia','VFO',2,{r:[0,1,1]}),G('acq','Acquario','VFO',3,{isl:1,r:[1,0,1]}),G('fie','Luna Park','VFO',2,{r:[1,0,1]}),G('lid','Lido di Levante','VFO',2,{r:[0,0,2]})]);
export const S={zbpnt:['Mare di Ponente',[[60,980],[60,500],[250,1230]]],zbneb:['Mare delle Nebbie',[[180,90],[800,60],[1120,30]]],zblev:['Mare di Levante',[[1700,80],[2060,800],[1950,1150]]],
  zbsir:['Golfo della Sirena',[[1290,860],[1400,1080],[1130,1080]]],zbsud:['Mare Basso',[[600,1270],[1150,1270],[1560,1275]]]},DEAD=[],STRAITS=[],DAMS=[],CONVOYS=[],GRID=[[],[]],RELIEF=[];
// ponti: l'isola dell'Acquario è collegata ai Mercati e al Luna Park
export const LINKS=[['zbmer','zbacq'],['zbacq','zbfie']];
