// Stalingrado, novembre 1942. Le zone nascono da st-terreno.json (vedi terreno.py): qui nomi, valori e padroni. Coordinate già in punti della mappa.
import fs from 'node:fs';
const leggi=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url)));
export const id='st',W=1800,H=1260,MIN=30,proj=(x,y)=>[x,y],{pv,centri:C}=leggi('./st-zone.json'),PV={ST:pv};
const G=(k,n,o,sv=1,x={})=>[k,{n,o,sv,r:[0,0,0],c:[],pv:{ST:[k]},s:[C[k]],at:C[k],...x}];
export const T=Object.fromEntries([
  G('jtat','Tacinskaja','SGE',2,{ind:1,vc:'Tacinskaja',r:[1,0,1]}),G('jmor','Morozovsk','SGE',4,{ind:1,cap:1,vc:'Morozovsk',r:[2,2,2]}),G('jobl','Oblivskaja','SGE',1,{r:[0,0,1]}),G('jsur','Surovikino','SGE',2,{r:[0,0,1]}),
  G('jniz','Nižne-Čirskaja','SGE'),G('jkal','Kalač','SGE',3,{vc:'Kalač',r:[0,1,1]}),G('jgol','Golubinskaja','SGE'),G('jver','Vertjačij','SGE'),G('jmar','Marinovka','SGE'),G('jpit','Pitomnik','SGE',2,{r:[0,0,1]}),G('jgum','Gumrak','SGE',2,{r:[0,0,1]}),
  G('jfab','Fabbriche','SGE',3,{w:'SST',ind:1,vc:'Fabbriche',r:[0,2,1]}),G('jcen','Stalingrado','SGE',4,{w:'SST',vc:'Stalingrado',r:[0,1,2]}),G('jbuz','Buzinovka','SGE'),G('jkur','Kurmojarskaja','SGE'),G('jcim','Cimljanskaja','SGE',1,{r:[0,0,1]}),G('jkot','Kotel’nikovo','SGE',3,{ind:1,vc:'Kotel’nikovo',r:[1,0,1]}),
  G('jbok','Bokovskaja','SRO',2,{ind:1,r:[0,1,1]}),G('jcer','Černyševskaja','SRO',3,{ind:1,cap:1,r:[1,1,1]}),G('jper','Perelazovskij','SRO'),G('jabg','Abganerovo','SRO',2,{r:[0,0,1]}),G('jplo','Plodovitoe','SRO'),G('jsad','Sadovoe','SRO'),
  G('jves','Vešenskaja','SVA'),G('jser','Serafimovič','SVA',2,{vc:'Serafimovič',r:[0,0,1]}),G('jkle','Kletskaja','SVA',2,{r:[0,0,1]}),G('jsir','Sirotinskaja','SVA'),G('jfro','Frolovo','SVA',4,{ind:1,cap:1,vc:'Frolovo',r:[2,2,2]}),G('jilo','Ilovlja','SVA',2,{r:[0,1,1]}),G('jktl','Kotluban’','SVA'),
  G('jdub','Dubovka','SST'),G('jbal','Balyklej','SST'),G('jbyk','Bykovo','SST'),G('jsre','Srednjaja Achtuba','SST',4,{ind:1,cap:1,vc:'Srednjaja Achtuba',r:[2,2,2]}),G('jlen','Leninsk','SST',2,{ind:1,r:[0,1,1]}),G('jkap','Kapustin Jar','SST'),G('jbek','Beketovka','SST',2,{r:[0,0,1]}),G('jsve','Svetlyj Jar','SST'),G('jsar','Laghi di Sarpa','SST'),G('jcrn','Čërnyj Jar','SST')]);
export const S={},DEAD=[],STRAITS=[],DAMS=[],CONVOYS=[],GRID=[[],[]],RELIEF=[];
