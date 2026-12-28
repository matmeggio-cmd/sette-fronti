// Caporetto e il Piave, ottobre-dicembre 1917. Le zone nascono da cp-terreno.json (vedi terreno.py): qui nomi, valori e padroni.
import fs from 'node:fs';
const leggi=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url)));
export const id='cp',W=1800,H=1260,MIN=30,proj=(x,y)=>[x,y],{pv,centri:C}=leggi('./cp-zone.json'),PV={CP:pv};
const G=(k,n,o,sv=1,x={})=>[k,{n,o,sv,r:[0,0,0],c:[],pv:{CP:[k]},s:[C[k]],at:C[k],...x}];
export const T=Object.fromEntries([
  G('dtar','Tarvisio','PGE',4,{ind:1,cap:1,vc:'Tarvisio',r:[2,2,2]}),G('dple','Passo del Predil','PGE'),G('dtol','Tolmino','PGE',2,{r:[0,0,1]}),G('dkot','Passo di Monte Croce','PGE'),
  G('didr','Idria','PAU',2,{ind:1,r:[0,1,1]}),G('dais','Aidussina','PAU',2,{r:[0,0,1]}),G('dtri','Trieste','PAU',4,{ind:1,cap:1,vc:'Trieste',r:[2,2,2]}),G('dvas','Valsugana','PAU',2,{ind:1,r:[0,1,1]}),G('dfie','Primiero','PAU'),G('dpus','Dobbiaco','PAU',2,{r:[0,0,1]}),
  G('dcap','Caporetto','PIT',2,{vc:'Caporetto'}),G('dtlm','Tolmezzo','PIT'),G('dgem','Gemona','PIT'),G('dciv','Cividale','PIT',2,{r:[0,0,1]}),G('dudi','Udine','PIT',3,{ind:1,vc:'Udine',r:[1,1,1]}),G('dspi','Spilimbergo','PIT'),G('dman','Maniago','PIT'),G('dpor','Pordenone','PIT',2,{r:[0,0,1]}),G('dsac','Sacile','PIT'),
  G('dcad','Cadore','PIT'),G('dlon','Longarone','PIT'),G('dbel','Belluno','PIT',2,{r:[0,0,1]}),G('dvit','Vittorio','PIT',2,{vc:'Vittorio'}),G('dcon','Conegliano','PIT',2),G('dfel','Feltre','PIT'),G('dgra','Monte Grappa','PIT',3,{vc:'Monte Grappa'}),G('dasi','Asiago','PIT',2),G('dbas','Bassano','PIT',2,{r:[0,0,1]}),G('dmtb','Montello','PIT',2),G('dcas','Castelfranco','PIT'),G('dvic','Vicenza','PIT',2,{ind:1,r:[0,1,1]}),G('dpad','Padova','PIT',5,{ind:1,cap:1,vc:'Padova',r:[2,2,2]}),
  G('dbai','Bainsizza','PTE'),G('dgor','Gorizia','PTE',3,{vc:'Gorizia',r:[0,1,1]}),G('dmon','Monfalcone','PTE',2,{r:[0,1,0]}),G('dcer','Cervignano','PTE'),G('dpal','Palmanova','PTE',2,{r:[0,0,1]}),G('dcod','Codroipo','PTE',2),G('dlat','Latisana','PTE'),G('dgru','Portogruaro','PTE'),G('dmot','Motta','PTE'),G('dsdo','Musile','PTE',2),G('dtre','Treviso','PTE',3,{vc:'Treviso',r:[1,0,1]}),G('dven','Venezia','PTE',4,{ind:1,cap:1,vc:'Venezia',r:[1,2,2]})]);
export const S={dgv:['Golfo di Venezia',[[860,1210]]],dgt:['Golfo di Trieste',[[1490,1020]]]},DEAD=[],STRAITS=[],DAMS=[],CONVOYS=[],GRID=[[],[]],RELIEF=[];
