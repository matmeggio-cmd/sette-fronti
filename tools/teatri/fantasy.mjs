// Fantasy: le Terre di Aurenda, un mondo inventato. Coste, monti e zone nascono da fantasy-terreno.json (python3 tools/teatri/terreno.py fantasy, quote di libera.py): qui nomi, valori e padroni.
import fs from 'node:fs';
const leggi=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url)));
export const id='fantasy',W=2100,H=1300,MIN=30,proj=(x,y)=>[x,y],{pv,centri:C}=leggi('./fantasy-zone.json'),PV={FY:pv};
const G=(k,n,o,sv=1,x={})=>['fy'+k,{n,o,sv,r:[0,0,0],c:[],pv:{FY:['fy'+k]},s:[C['fy'+k]],at:C['fy'+k],...x}];
export const T=Object.fromEntries([
  G('fog','Fogliachiara','FEL',4,{ind:1,cap:1,vc:'Fogliachiara',r:[2,1,2]}),G('sel','Selvalta','FEL',2,{r:[1,0,1]}),G('bos','Boscolume','FEL',2,{r:[1,0,1]}),G('cer','Radura dei Cervi','FEL',2,{r:[1,0,1]}),
  G('fel','Felcebruna','FEL',3,{vc:'Felcebruna',r:[1,0,1]}),G('sal','Riva dei Salici','FEL',2,{r:[0,0,2]}),G('rug','Colle Rugiada','FEL',1),
  G('mar','Martelfondo','FNA',5,{ind:1,cap:1,vc:'Martelfondo',r:[1,3,1]}),G('pic','Picco Tonante','FNA',2,{r:[0,2,0]}),G('ram','Porta di Rame','FNA',3,{vc:'Porta di Rame',r:[0,2,1]}),
  G('ven','Vena Rossa','FNA',2,{r:[1,2,0]}),G('cor','Passo del Corno','FNA',2,{r:[0,1,0]}),G('sec','Fiordo di Selce','FNA',2,{ind:1,r:[0,1,1]}),
  G('alt','Altamarea','FUO',5,{ind:1,cap:1,vc:'Altamarea',r:[2,1,3]}),G('dor','Campidoro','FUO',2,{r:[0,0,3]}),G('pon','Ponte Reale','FUO',3,{ind:1,vc:'Ponte Reale',r:[1,1,1]}),G('tor','Torrechiara','FUO',2,{r:[0,1,1]}),
  G('vel','Porto Vela','FUO',2,{r:[1,0,1]}),G('gua','Guado Vecchio','FUO',2,{r:[0,0,1]}),G('cav','Cave di Sale','FUO',2,{r:[0,2,0]}),G('far','Isola dei Fari','FUO',2,{r:[1,0,1]}),
  G('sop','Monte Sopito','NEU',3,{r:[1,0,0]}),G('mez','Mezzaluna','NEU',3,{vc:'Mezzaluna',r:[1,1,2]}),
  G('kar','Karguz','FOR',5,{ind:1,cap:1,vc:'Karguz',r:[1,2,3]}),G('zan','Zanna Rossa','FOR',3,{vc:'Zanna Rossa',r:[0,1,1]}),G('lup','Steppa dei Lupi','FOR',2,{r:[0,0,2]}),G('ten','Tende Nere','FOR',2,{ind:1,r:[0,1,1]}),
  G('oss','Ossa Bianche','FOR',2,{r:[1,0,1]}),G('poz','Pozzo Secco','FOR',2,{r:[1,1,0]}),G('dmk','Dormak','FOR',2,{r:[1,0,1]}),G('urg','Urgrul','FOR',3,{vc:'Urgrul',r:[0,2,1]}),G('sco','Scoglio Rotto','FOR',1,{r:[1,0,0]}),
  G('tsp','Torre Spenta','FOM',5,{ind:1,cap:1,vc:'Torre Spenta',r:[3,1,1]}),G('bra','Bocca di Brace','FOM',3,{ind:1,vc:'Bocca di Brace',r:[2,2,0]}),G('pal','Palude dei Sospiri','FOM',2,{r:[1,0,1]}),G('cri','Cripta dei Re','FOM',2,{r:[1,1,0]}),
  G('min','Miniera Vuota','FOM',2,{r:[0,2,0]}),G('not','Piana della Notte','FOM',2,{r:[0,1,2]}),G('mut','Costa Muta','FOM',2,{r:[1,0,1]}),G('neb','Nebbiascura','FOM',2,{r:[1,0,0]})]);
export const S={fyamb:['Mare d’Ambra',[[15,820],[20,200]]],fyghi:['Mare dei Ghiacci',[[560,30],[1160,20]]],fycen:['Mare di Cenere',[[2060,300],[1700,60]]],
  fyvle:['Mare delle Vele',[[620,1260],[200,1270]]],fymel:['Golfo di Mezzaluna',[[930,950],[1050,1060]]],fyzne:['Golfo delle Zanne',[[1400,1260],[2050,1150]]]},DEAD=[],STRAITS=[],DAMS=[],CONVOYS=[],GRID=[[],[]],RELIEF=[];
