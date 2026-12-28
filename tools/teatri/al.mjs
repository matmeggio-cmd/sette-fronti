// El Alamein, agosto 1942. Le zone nascono da al-terreno.json (vedi terreno.py): qui nomi, valori e padroni.
import fs from 'node:fs';
const leggi=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url)));
export const id='al',W=2080,H=1060,MIN=30,proj=(x,y)=>[x,y],{pv,centri:C}=leggi('./al-zone.json'),PV={AL:pv.filter(p=>p[0]!=='oqat'),QA:pv.filter(p=>p[0]==='oqat')};
const G=(k,n,o,sv=1,x={})=>[k,{n,o,sv,r:[0,0,0],c:[],pv:{AL:[k]},s:[C[k]],at:C[k],...x}];
export const T=Object.fromEntries([
  G('omat','Marsa Matruh','HGE',4,{ind:1,cap:1,vc:'Marsa Matruh',r:[1,2,2]}),G('obag','Baggush','HIT'),G('okha','Minqar Qaim','HIT'),G('osid','Bir Khalda','HIT'),
  G('ofuk','Fuka','HIT',3,{ind:1,cap:1,vc:'Fuka',r:[1,1,2]}),G('odfu','Deserto di Fuka','HIT'),G('ogal','Galal','HGE'),G('odab','El Daba','HGE',3,{vc:'El Daba',r:[0,1,1]}),G('odda','Deserto di Daba','HIT'),
  G('oabd','Sidi Abd el-Rahman','HGE',2,{r:[0,0,1]}),G('oaqq','Tel el-Aqqaqir','HGE'),G('orah','Pista di Rahman','HGE'),G('otaq','El Taqa','HIT'),
  G('omit','Miteirya','HGE',2),G('oshe','Deir el-Shein','HIT'),G('oqtr','Bab el-Qattara','HIT'),G('okal','Jebel Kalakh','HIT'),
  G('otel','Tel el-Eisa','HAN',2),G('oala','El Alamein','HAN',3,{vc:'El Alamein',r:[0,1,1]}),G('oruw','Ruweisat','HUK',2),G('onay','Alam Nayil','HAN'),G('omun','Deir el-Munassib','HUK'),G('ohim','Himeimat','HUK',2),
  G('oima','El Imayid','HAN'),G('ohal','Alam Halfa','HUK',3,{vc:'Alam Halfa'}),G('orag','Deir el-Ragil','HUK'),G('ogab','Samaket Gaballa','HUK'),
  G('oham','El Hammam','HAN',2,{r:[0,0,1]}),G('odes','Pista dei barili','HUK'),G('oleb','Deserto del sud','HUK'),G('obur','Burg el-Arab','HUK',3,{vc:'Burg el-Arab',r:[0,1,1]}),
  G('oami','Amiriya','HAN',3,{ind:1,cap:1,r:[1,1,2]}),G('oale','Alessandria','HUK',5,{ind:1,cap:1,vc:'Alessandria',r:[2,2,3]}),G('ocai','Strada del Cairo','HUK',2,{r:[0,0,1]}),G('onat','Wadi Natrun','HUK')]);
export const S={omar:['Acque di Matruh',[[760,150]]],ogol:['Golfo degli Arabi',[[1480,230]]]},DEAD=['QA'],STRAITS=[],DAMS=[],CONVOYS=[],GRID=[[],[]],RELIEF=[];
