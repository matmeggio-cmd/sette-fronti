// I mondi del Faro: nove mondi inventati attorno a una stella morta. Dischi, confini e colori nascono da pianeti.py (python3 tools/teatri/pianeti.py): qui nomi, valori e padroni.
import fs from 'node:fs';
const leggi=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url)));
export const id='pianeti',W=2200,H=1360,MIN=30,proj=(x,y)=>[x,y],{pv,centri:C}=leggi('./pianeti-zone.json'),PV={PI:pv};
const G=(k,n,o,sv=1,x={})=>['pi'+k,{n,o,sv,r:[0,0,0],c:[],pv:{PI:['pi'+k]},s:[C['pi'+k]],at:C['pi'+k],...x}];
export const T=Object.fromEntries([
  // Smeralda, il mondo verde, e la sua luna
  G('sol','Primo Solco','RCO',5,{ind:1,cap:1,vc:'Primo Solco',r:[2,1,3]}),G('arv','Arco Verde','RCO',2,{r:[1,0,1]}),G('ser','Serre Grandi','RCO',3,{ind:1,vc:'Serre Grandi',r:[0,1,3]}),G('mus','Muschiara','RCO',2,{r:[1,0,1]}),
  G('rad','Radici Alte','RCO',2,{r:[0,1,1]}),G('lin','Campi di Lino','RCO',1,{r:[0,0,2]}),G('cup','Cupola di Perla','RCO',2,{r:[1,1,0]}),G('mut','Cratere Muto','RCO',1,{r:[0,1,0]}),
  // Cobalto, il mondo d’acqua
  G('mar','Città Marea','RCO',3,{ind:1,vc:'Città Marea',r:[1,1,2]}),G('bar','Barriera Bianca','RCO',2,{r:[0,0,2]}),G('ato','Atollo Lungo','RCO',1,{r:[1,0,1]}),G('fos','Fossa Cantante','RMU',2,{r:[1,1,0]}),
  // Corolla, il gigante con gli anelli
  G('car','Carovana','RNO',5,{ind:1,cap:1,vc:'Carovana',r:[3,1,1]}),G('nub','Nube Rosa','RNO',2,{r:[2,0,0]}),G('arn','Arco di Nebbia','RNO',2,{r:[1,0,1]}),G('mer','Mercato Sospeso','RNO',3,{ind:1,vc:'Mercato Sospeso',r:[1,1,2]}),G('vel','Vele Alte','RNO',2,{r:[1,1,0]}),
  // la stazione del Faro
  G('lan','Lanterna','NEU',4,{vc:'Lanterna',r:[2,1,1]}),G('alb','Officina Alba','RNO',2,{r:[1,1,0]}),G('omb','Banchina Ombra','RCN',2,{r:[1,1,0]}),
  // Fornace, il mondo di lava
  G('fon','Fonderia Nove','RCN',3,{ind:1,vc:'Fonderia Nove',r:[1,3,0]}),G('fuo','Lago di Fuoco','RCN',2,{r:[2,0,0]}),G('boc','Bocca Nera','RCN',1,{r:[1,1,0]}),G('bas','Rifugio di Basalto','RNO',2,{r:[0,2,0]}),
  // Ocra, il mondo di sabbia, e la sua luna
  G('cas','Cassaforte','RCN',5,{ind:1,cap:1,vc:'Cassaforte',r:[2,2,2]}),G('arr','Arco di Ruggine','RCN',2,{r:[0,1,1]}),G('dun','Dune Rosse','RCN',2,{r:[1,0,1]}),G('vet','Piana di Vetro','RCN',3,{ind:1,vc:'Piana di Vetro',r:[1,1,1]}),
  G('cvi','Cava Infinita','RCN',2,{r:[0,2,0]}),G('ven','Canyon del Vento','RCN',1,{r:[0,0,2]}),G('gen','Cupola di Scoria','RCN',2,{r:[1,1,0]}),G('dis','Grande Discarica','RCN',1,{r:[0,1,0]}),
  // Brina, il mondo di ghiaccio
  G('cor','Grande Coro','RMU',5,{ind:1,cap:1,vc:'Grande Coro',r:[3,1,2]}),G('arb','Arco di Brina','RMU',2,{r:[1,0,1]}),G('aco','Aghi Azzurri','RMU',2,{r:[1,1,0]}),G('las','Lastra Infinita','RMU',2,{r:[0,0,2]}),G('eco','Gole dell’Eco','RMU',3,{ind:1,vc:'Gole dell’Eco',r:[1,2,1]}),G('cav','Lago Cavo','RMU',1,{r:[0,0,2]})]);
export const S={pighi:['Rotta del Ghiaccio',[[1440,330],[1460,60]]],piamb:['Abisso d’Ambra',[[1560,690],[2150,690]]],pirot:['Fascia dei Rottami',[[1440,985],[1700,1330]]],piqui:['Corrente Quieta',[[800,1100],[850,1330]]],pivuo:['Vuoto delle Vele',[[600,690],[50,690]]],piorb:['Orbita di Perla',[[770,400],[520,40]]]},DEAD=[],STRAITS=[],DAMS=[],CONVOYS=[],GRID=[[],[]],RELIEF=[];
