// Scenari e moduli opzionali.
import {R,IDS,NAT,SIDE,U,SETUP,ORDER,MAP,teatro,teatroDi,TH} from './data.js';import {DOTI,TEATRI} from './teatri.js';import guerre from './guerre.js';import {PACCHI} from './pacchi.js';import {carica,pronta} from './carica.js';import {ERE} from './ere.js';
const p=s=>Object.fromEntries(s.split(' ').map(x=>{const [,n,t]=x.match(/^(\d+)(\w+)$/);return [t,+n]}));
const setup=o=>{const r={};for(const n in o){r[n]={};for(const i in o[n])r[n][i]=p(o[n][i])}return r};
const own=(o)=>{const r={};for(const n in o)for(const i of o[n].split(' '))r[i]=n;return r};
const pick=(ns,play)=>{const r={};for(const n of ns){r[n]={};for(const i in SETUP[n])if(play.includes(i))r[n][i]={...SETUP[n][i]}}return r};
const EAST='ger pol blc nor fin ucr bie mos len sta ura kaz sbal sner sbar'.split(' ');
const PAC='usw ala haw gia cor man pec sha for ics bir mal ido fil iwo car mar sal gui aue auo nzl ind cin cno cis stok smgi scie sfil sokh scis sgia sben sine scrl scor stas ssud swak sgil sfij spno smid sale sgal shaw scal spol'.split(' ');
const east=pick(['GER','USSR'],EAST);Object.assign(east.GER,{ger:p('4inf 2art 2arm 2ftr 1bmb')});Object.assign(east.USSR,{mos:p('8inf 3art 4arm 2ftr'),len:p('6inf 2art 1ftr'),sta:p('8inf 2art 3arm 1ftr'),ura:p('4inf 1art 2arm 1bmb')});
const pac=pick(['JAP','USA','UK','CHN'],PAC);Object.assign(pac.USA,{usw:p('5inf 2art 2arm 2ftr 1bmb'),haw:p('3inf 1art 2ftr'),ala:p('2inf'),shaw:p('1bb 2cv 2cr 2ss')});Object.assign(pac.UK,{aue:p('4inf 1art 2ftr'),ind:p('6inf 2art 2ftr')});
const S1={AX:'Asse',AL:'Alleati'},H1={GER:'AX',ITA:'AX',JAP:'AX',USSR:'AL',UK:'AL',USA:'AL',CHN:'AL'};
const all=(g,s,l)=>l.every(i=>held(g,s,i)),some=(g,s,l,k=1)=>l.filter(i=>held(g,s,i)).length>=k;
const held=(g,s,i)=>{const o=g.reg[i].own;return o!=='NEU'&&NAT[o].s===s};
const NU=m=>!m.units,AD=m=>m.adv,YU=m=>m.units;
export const SCEN={
  '1942':{n:'Primavera 1942',d:'La guerra al culmine: si combatte in tutto il mondo.',t:'Partita completa',nat:TEATRI.ww.ord,sides:H1,names:S1,pact:1,vc:{AX:9,AL:9},bid:{dcol:[['GER','ucr',{inf:3},m=>m.crt],['GER','ucr',{inf:3}],['GER','ucr',{arm:1},m=>!m.units||m.alc],['GER','ucr',{arm:1},m=>m.alc&&!m.units],['ITA','ita',{inf:2},m=>!(m.units&&m.alc)],['JAP','sha',{inf:2}],['JAP','sha',{inf:1},m=>!(m.units&&m.alc)]],d6:[['ITA','ita',{inf:2}],['JAP','sha',{inf:1}],['GER','ucr',{inf:4,arm:2},NU],['JAP','sha',{inf:2},NU],['GER','bie',{inf:2},m=>m.alc&&!m.units],['ITA','ita',{inf:1},m=>m.alc&&!m.units]]},focus:'ger',
    cap:{AX:g=>some(g,'AX',['gbr','mos','use'],2),AL:g=>all(g,'AL',['ger','gia'])},capT:'Asse: due tra Londra, Mosca e Washington. Alleati: Berlino e Tokyo.'},
  '1939':{n:'Settembre 1939',d:'La Polonia è sola. URSS e Stati Uniti restano in pace fino al round 5, o finché l’Asse non li attacca.',t:'Partita completa',nat:TEATRI.ww.ord,sides:H1,names:S1,pact:1,peace:{USSR:5,USA:5},tre:{GER:[4,8,10]},vc:{AX:8,AL:12},max:10,goal:4,bid:{dcol:[['USSR','mos',{inf:2},m=>!(m.units&&m.alc)],['UK','fra',{inf:1},m=>!(m.units&&m.alc)],['USA','fil',{inf:2},m=>m.alc&&!m.units],['UK','ind',{inf:2},m=>m.alc&&!m.units],['USA','fil',{inf:1}]],d6:[['USSR','mos',{inf:3}],['UK','fra',{inf:2}],['USA','fil',{inf:3},m=>m.alc&&!m.units],['UK','ind',{inf:3},m=>m.alc&&!m.units],['USA','fil',{inf:1}]]},focus:'ger',
    cap:{AX:g=>some(g,'AX',['gbr','mos','use'],2),AL:g=>all(g,'AL',['ger','gia'])},capT:'Asse: due tra Londra, Mosca e Washington. Alleati: Berlino e Tokyo.',
    own:own({UK:'fra pol nor alg ics mal ido bir sal gui',NEU:'blc fin',ITA:'ita gre lib',USSR:'ucr bie',USA:'fil',CHN:'pec',JAP:'sha man cor for iwo car mar'}),neu:{blc:{inf:4,art:1},fin:{inf:3}},
    set:setup({GER:{ger:'8inf 4art 7arm 5ftr 3bmb',snrv:'3ss',soce:'2ss',sbal:'1bb 2cr 2ss'},ITA:{ita:'5inf 2art 2arm 2ftr',gre:'2inf',lib:'3inf 1art 1arm',smee:'1bb 1cr 1ss'},
      JAP:{gia:'6inf 2art 2arm 3ftr 2bmb',man:'5inf 2art 1arm 1ftr',sha:'5inf 2art 2ftr',cor:'2inf',for:'1inf 1ftr',car:'1inf',mar:'1inf',iwo:'1inf',stok:'1bb 2cv 1cr',sfil:'1cv 1cr 1ss'},
      UK:{gbr:'3inf 1art 1arm 3ftr 1bmb',fra:'4inf 1art 1arm 1ftr',pol:'4inf 1art',nor:'1inf',alg:'2inf',egi:'2inf 1arm',can:'1inf',ind:'3inf 1art',saf:'1inf',aue:'2inf',ics:'1inf',mal:'2inf',ido:'2inf',bir:'1inf',snrd:'1bb 2cr 1cv',smeo:'1bb 1cr',slab:'1cr',srab:'1cr',scis:'1cr'},
      USSR:{mos:'5inf 1art 1arm 1ftr',len:'4inf 1art',sta:'3inf 1arm',ucr:'5inf 1art 1arm',bie:'4inf 1art',ura:'1inf',est:'4inf 1art',sbar:'1ss 1cr',sbal:'1ss'},
      USA:{use:'2inf 1art 1arm 1ftr',usc:'1inf 1bmb',usw:'2inf 1ftr',haw:'2inf 1ftr',fil:'2inf',sesu:'2cr 1ss',shaw:'1bb 1cv 1cr',scal:'1cv 1cr'},CHN:{cin:'6inf 1art',cis:'4inf',cno:'2inf',pec:'5inf 1art'}})},
  '1943':{n:'Inizio 1943',d:'La svolta: si combatte dentro Stalingrado, gli americani sono in Algeria, il Giappone difende il suo perimetro.',t:'Partita completa',nat:TEATRI.ww.ord,sides:H1,names:S1,pact:1,vc:{AX:9,AL:9},bid:{dcol:[['GER','ucr',{inf:3,arm:1},NU],['ITA','ita',{inf:1},NU],['JAP','sha',{inf:2},NU],['USSR','mos',{inf:1},YU],['USSR','mos',{inf:1},m=>m.units&&m.alc&&!m.ev]],d6:[['GER','ucr',{inf:4,arm:2},NU],['ITA','ita',{inf:2},NU],['JAP','sha',{inf:3},NU]]},focus:'sta',
    cap:{AX:g=>some(g,'AX',['gbr','mos','use'],2),AL:g=>all(g,'AL',['ger','gia'])},capT:'Asse: due tra Londra, Mosca e Washington. Alleati: Berlino e Tokyo.',own:own({GER:'len',USSR:'sta',USA:'alg'}),
    set:setup({GER:{ger:'4inf 2art 2arm 2ftr 1bmb',fra:'4inf 1art 1arm 1ftr',pol:'1inf 1art 1arm',blc:'2inf 1art',nor:'2inf',fin:'3inf',len:'3inf 1art 1arm',bie:'4inf 1art 2arm 1ftr',ucr:'4inf 2art 4arm 2ftr',sta:'4inf 2art 2arm',lib:'1inf 1arm',sbal:'1bb 1cr 1ss',soce:'2ss',sisl:'1ss'},
      ITA:{ita:'4inf 1art 1arm 1ftr',gre:'2inf',lib:'2inf 1art',smeo:'1cr 1ss'},
      JAP:{gia:'3inf 1art 1arm 2ftr 1bmb',cor:'1inf',man:'3inf 1art 1arm',pec:'2inf 1art',sha:'4inf 2art 2ftr',for:'1inf',ics:'2inf 1art 1ftr',bir:'3inf 1art',mal:'1inf',ido:'2inf 1art',fil:'2inf 1art 1ftr',iwo:'2inf',car:'3inf 1ftr',mar:'1inf 1art',sal:'1inf 1art',stok:'1cv 1cr 1ss',sfil:'1bb 1cr',scrl:'1bb 1cv 1cr',scis:'1cr 1ss'},
      USSR:{mos:'9inf 3art 4arm 2ftr',sta:'5inf 2art 2arm 1ftr',ura:'3inf 2arm 1bmb',kaz:'3inf 1arm',sib:'1inf',est:'3inf',sbar:'1ss'},
      UK:{gbr:'3inf 1art 2arm 3ftr 1bmb',can:'1inf 1arm',egi:'3inf 2art 2arm 1ftr',meo:'1inf',ira:'1inf',ind:'6inf 2art 1arm 2ftr',saf:'1inf 1arm',auo:'1inf',aue:'3inf 1art 1ftr',nzl:'1inf',gui:'2inf',snrd:'1bb 1cv 2cr',smee:'1bb 1cr',slab:'1cr',srab:'1cr 1cv',ssud:'1cr'},
      USA:{use:'3inf 1art 2arm 1ftr 1bmb',usc:'1inf 1arm',usw:'3inf 1art 1arm 1ftr 1bmb',alg:'3inf 1art 2arm 1ftr',gbr:'1inf 1bmb',ala:'2inf 1art',haw:'2inf 1art 2ftr',mes:'1inf',bra:'1inf',sesu:'1bb 1cv 2cr',shaw:'2cv 1bb 2cr 1ss',scal:'1cv 1cr',scor:'1cv 1cr 1ss'},
      CHN:{cin:'6inf 1art',cis:'4inf',cno:'3inf'}})},
  east:{n:'Fronte orientale',d:'Germania contro Unione Sovietica. Quindici regioni, dieci round.',t:'Duello rapido',nat:['USSR','GER'],sides:H1,names:S1,play:EAST,max:10,bid:{dcol:[['GER','ucr',{inf:4,arm:2}],['GER','bie',{inf:3,art:1},NU],['GER','bie',{inf:1,arm:1},AD]],d6:[['GER','ucr',{inf:1},m=>m.crt&&!m.units],['GER','ucr',{inf:4,art:1},NU],['GER','ucr',{inf:1},YU],['USSR','mos',{inf:2},m=>m.adv&&!m.units]]},focus:'ucr',set:east,
    cap:{AX:g=>all(g,'AX',['mos','len','sta']),AL:g=>held(g,'AL','ger')},capT:'Germania: Mosca, Leningrado e Stalingrado. URSS: Berlino. Altrimenti vince chi ha guadagnato più valore strategico dopo 10 round.'},
  pac:{n:'Guerra nel Pacifico',d:'Portaerei, isole e giungla: il Giappone contro tre avversari.',t:'Partita media',nat:['UK','JAP','CHN','USA'],sides:H1,names:S1,play:PAC,uran:['usw'],max:12,bid:{dcol:[['JAP','sha',{inf:4},m=>m.crt],['JAP','sha',{inf:4,art:1}],['JAP','gia',{ftr:1}],['JAP','sha',{inf:1,art:1},YU],['JAP','sha',{inf:1},m=>m.units&&m.alc],['JAP','sha',{inf:1},m=>m.adv&&!m.units],['JAP','sha',{inf:2},m=>m.adv&&m.cmd&&!m.units],['JAP','sha',{inf:1},m=>m.adv&&m.units]],d6:[['JAP','sha',{inf:2}],['JAP','sha',{inf:2,art:1},m=>m.adv&&!m.units],['JAP','sha',{inf:1},m=>m.adv&&m.units],['JAP','sha',{inf:1},m=>!m.alc||m.units],['JAP','sha',{inf:1,art:1},m=>m.units&&!m.alc]]},focus:'gia',set:pac,
    cap:{AX:g=>some(g,'AX',['aue','ind'])&&some(g,'AX',['haw','ala','usw']),AL:g=>held(g,'AL','gia')},capT:'Giappone: Australia orientale o India, più Hawaii, Alaska o la costa americana. Alleati: Tokyo. Altrimenti vince chi ha guadagnato più valore strategico dopo 12 round.'},
  '1946':{n:'Guerra fredda 1946',d:'E se la pace non reggesse? Occidente contro blocco orientale.',t:'Storia alternativa',nat:['USSR','UK','CHN','USA'],sides:{...H1,USSR:'AX',CHN:'AX'},names:{AX:'Blocco orientale',AL:'Occidente'},vc:{AX:8,AL:12},max:8,goal:7,bid:{dcol:[['USSR','pol',{inf:3,arm:1}],['USSR','pol',{inf:1},NU],['USSR','pol',{inf:1},m=>m.units&&m.ev],['CHN','pec',{inf:2},m=>!m.units&&!m.alc]],d6:[['USA','fra',{inf:3},YU],['UK','ger',{inf:1},YU]]},focus:'pol',
    cap:{AX:g=>some(g,'AX',['ger','gbr','gia'],2),AL:g=>some(g,'AL',['mos','cin'])},capT:'Est: due tra Berlino, Londra e Tokyo. Ovest: Mosca o Chongqing.',
    own:own({USSR:'pol blc ucr bie cor',CHN:'man pec sha',UK:'ger gre lib alg bir mal ics',USA:'fra ita nor gia for fil iwo car mar sal ido'}),neu:{fin:{inf:3}},
    set:setup({USSR:{mos:'5inf 2art 3arm 2ftr 1bmb',len:'3inf 1art 1ftr',pol:'6inf 3art 5arm 2ftr',blc:'4inf 1art 2arm 1ftr',ucr:'3inf 1arm 1ftr',bie:'2inf 1art',sta:'3inf 1art 1arm',ura:'2inf 1bmb',est:'3inf 1art 1arm 1ftr',cor:'3inf 1art 1arm',sbar:'3ss 1cr',sbal:'2ss 1cr',stok:'1ss'},
      CHN:{cin:'5inf 2art',cis:'4inf',man:'5inf 1art',pec:'4inf 1art',sha:'5inf 1art',cno:'2inf'},
      UK:{gbr:'3inf 1art 1arm 3ftr 1bmb',ger:'4inf 2art 2arm 2ftr',gre:'2inf',egi:'2inf 1arm 1ftr',meo:'2inf',ira:'1inf',ind:'4inf 1art 1ftr',ics:'2inf',mal:'1inf',bir:'2inf',aue:'2inf 1ftr',can:'1inf 1arm',saf:'1inf',snrd:'1bb 1cv 2cr',smee:'1cr',sben:'1cr 1cv'},
      USA:{use:'3inf 1art 2arm 1ftr 1bmb',usc:'2inf 1arm 1bmb',usw:'2inf 1art 1ftr',fra:'4inf 1art 2arm 2ftr',ita:'3inf 1art 1arm 1ftr',nor:'2inf',gia:'5inf 1art 1arm 2ftr 1bmb',ala:'1inf 1ftr',fil:'2inf',haw:'1inf 1ftr',ido:'1inf',for:'1inf',sesu:'1bb 1cv 2cr',scie:'2cv 1bb 2cr',shaw:'1cv 1cr 1ss',smee:'1cr'}})},
};
export const MODS={
  units:['Unità speciali','Marines, paracadutisti, meccanizzati, carri pesanti, tattici, cacciatorpediniere, bunker.'],
  alc:['Alto comando','Quartieri generali, truppe scelte, super corazzate, fabbriche sotterranee, coscrizione e cantieri del Pacifico.'],
  adv:['Vantaggi nazionali','Ogni nazione ha punti di forza propri: U-Boot, kamikaze, coscrizione, insurrezioni.'],
  obj:['Obiettivi nazionali','Risorse in più per chi raggiunge i propri traguardi storici.'],
  ev:['Eventi e meteo','A ogni round accade qualcosa, annunciato con un round di anticipo.'],
  nuc:['Programma atomico','Uranio, acqua pesante, reattori e B-29: la corsa alla bomba.'],
  cmd:['Carattere dei comandanti','Ogni comandante ha un’abilità, un modo di giocare e le sue battute.'],
  pat:['Patti segreti','Tregue private tra nemici. Romperle conviene, ma ha un prezzo.'],
  crt:['Carte nazionali','Ogni nazione ha un mazzo segreto: gioca una carta coperta insieme agli ordini.'],
  tech:['Ricerca','Scegli un progetto e tenta la sorte: ogni tentativo costa 5 risorse.']};
export const ADV={
  GER:['Petrolio sintetico: 2 petrolio gratuiti nell’offerta per l’ordine di turno.','Branchi di U-Boot: ogni sommergibile lancia due dadi contro i convogli.'],
  ITA:['Mare Nostrum: +2 dadi nelle battaglie navali del Mediterraneo.'],
  JAP:['Kamikaze: +3 dadi nelle battaglie navali attorno al Giappone e alle Filippine.'],
  USSR:['Non un passo indietro: +2 dadi quando difende i propri territori originari.','Coscrizione: nei round pari, 1 fanteria gratuita a Mosca.'],
  UK:['Decifratori: durante la pianificazione vedi tre ordini nemici.'],
  USA:['Affitti e prestiti: se il Mare di Barents è libero da nemici, l’URSS riceve 1 petrolio, 1 ferro e 1 provvista.'],
  CHN:['Insurrezione: 1 fanteria nasce in ogni territorio cinese occupato e senza presidio.']};
const noShips=(g,s,l)=>l.every(i=>!Object.entries(g.reg[i].u).some(([n,u])=>n!=='NEU'&&NAT[n].s!==s&&Object.keys(u).some(t=>U[t].k==='N')));
export const OBJ={
  GER:[['Fortezza Europa: Francia, Norvegia e Balcani',g=>all(g,'AX',['fra','nor','blc'])],['Oriente: due tra Leningrado, Mosca e Stalingrado',g=>some(g,'AX',['len','mos','sta'],2)],['Londra o Egitto all’Asse',g=>some(g,'AX',['gbr','egi'])]],
  ITA:[['Mediterraneo senza navi nemiche',g=>noShips(g,'AX',['smeo','smee'])],['Impero: Libia, Grecia ed Egitto',g=>all(g,'AX',['lib','gre','egi'])]],
  JAP:[['Area di risorse: Indie, Malesia e Filippine',g=>all(g,'AX',['ido','mal','fil'])],['Perimetro: Nuova Guinea, Salomone, Caroline, Marshall',g=>all(g,'AX',['gui','sal','car','mar'])]],
  USSR:[['Patria intatta: Leningrado, Mosca, Stalingrado',g=>all(g,'AL',['len','mos','sta'])],['Avanzata: Polonia, Balcani o Finlandia',g=>['pol','blc','fin'].some(i=>g.reg[i].own==='USSR')]],
  UK:[['Atlantico libero da navi nemiche',g=>noShips(g,'AL',['soce','sisl','slab','sibe'])],['Impero: Egitto, India e Malesia',g=>all(g,'AL',['egi','ind','mal'])]],
  USA:[['Ritorno in Europa: Francia o Italia',g=>some(g,'AL',['fra','ita'])],['Isole del Pacifico: due tra Caroline, Marshall, Iwo Jima, Salomone',g=>some(g,'AL',['car','mar','iwo','sal'],2)]],
  CHN:[['Strada della Birmania aperta: India e Birmania',g=>all(g,'AL',['ind','bir'])],['Grandi città: Pechino o Shanghai',g=>some(g,'AL',['pec','sha'])]]};
// dove la mappa è più piccola o la storia è diversa, obiettivi e vantaggi sono altri
const OBJ1={east:{GER:[['Baltico: Leningrado',g=>held(g,'AX','len')],OBJ.GER[1],['Marcia sul Volga: Ucraina e Stalingrado',g=>all(g,'AX',['ucr','sta'])]]},
  pac:{UK:[['Impero d’Oriente: India e Malesia',g=>all(g,'AL',['ind','mal'])],['Australia al sicuro: Australia orientale e Nuova Guinea',g=>all(g,'AL',['aue','gui'])]],USA:[['Ritorno nelle Filippine',g=>held(g,'AL','fil')],OBJ.USA[1]]},
  '1939':{USA:[['Francia libera',g=>held(g,'AL','fra')],OBJ.USA[1]]}};
const ADV1={pac:{USA:['Isola dopo isola: +2 dadi negli sbarchi.']},'1946':{USA:['Aiuti all’Europa: se l’Atlantico del Nord è libero da nemici, l’Inghilterra riceve 1 petrolio, 1 ferro e 1 provvista.']}};
export const goals=(s,n)=>OBJ1[s]?.[n]||OBJ[n]||[], perks=(s,n)=>ADV1[s]?.[n]||ADV[n]||[];
const G=guerre({p,setup,own,all,some,held,noShips});for(const k in G.SCEN)SCEN[k]=G.SCEN[k];Object.assign(OBJ,G.OBJ);
for(const k in PACCHI){const q=PACCHI[k],x=q.scen({p,setup,own,all,some,held,noShips,quante:m=>['crt','cmd','ev','adv'].filter(k=>m[k]).length});SCEN[k]={th:k,...x.scen,du:x.scen.du??2};Object.assign(OBJ,x.obj)}
for(const n in DOTI)ADV[n]=DOTI[n].map(x=>x.t);
export const TECH={jet:['Caccia a reazione','+1 dado ai caccia',['ftr','cf']],sub:['Sommergibili elettrici','+1 dado ai sommergibili',['ss']],raz:['Artiglieria a razzo','+1 dado all’artiglieria',['art','tdk']],hvb:['Bombardieri pesanti','+1 dado ai bombardieri',['bmb','tac','b29']],pan:['Corazze inclinate','+1 dado ai corazzati',['arm','htk']],ind:['Produzione in serie','1 unità in più per ogni fabbrica',[]],syn:['Carburante sintetico','+2 petrolio a round',[]]};
export const EVENTS={
  calmo:['Fronte tranquillo','Nessun effetto particolare.'],inverno:['Generale Inverno','Chi combatte contro i sovietici nei loro territori lancia 3 dadi in meno.'],tempesta:['Tempeste oceaniche','Nessuna incursione sui convogli in questo round.'],
  nebbia:['Nebbia fitta','Gli aerei possono muoversi di una sola regione.'],oro:['Nuovi pozzi','Ogni nazione riceve 2 petrolio, tranne la Cina.'],partigiani:['Partigiani','Le ferrovie di un territorio occupato sono fuori uso per questo round.'],fervore:['Discorso alla radio','La nazione più provata riceve 2 medaglie.'],sciopero:['Mercato nero','Ogni nazione perde 1 provvista.']};
// Puntata iniziale: rinforzi che pareggiano lo scenario, tarati con partite simulate per tipo di dadi e regole attive
export const bids=(scen,combat,m={})=>(SCEN[scen].bid?.[combat]||[]).filter(b=>!b[3]||b[3](m));
export const uranium=g=>[...NUC.uran.filter(i=>inPlay(g,i)),...(SCEN[g.cfg.scen].uran||[])];
// Alto comando: limiti, produzione e regole aggiuntive.
export const ALC={lim:{GER:{sce:10,gen:3,shb:1,tdk:9,esc:9},USSR:{sce:6,gen:3,tdk:9,esc:9},UK:{sce:6,gen:1,tdk:9,esc:9},USA:{sce:6,gen:2,shb:2,tdk:9,esc:9},JAP:{sce:4,shb:2,tdk:9,esc:9},ITA:{sce:2,tdk:9,esc:9}},
  apc:{GER:[2,2,2],UK:[0,1,0],JAP:[1,1,1],USA:[0,1,1],ITA:[0,1,1],USSR:[0,1,0]},cost:{ug:2,hi:2},from:{'1942':2,'1939':6,pac:2,'1943':0},ships:[{cr:1,ss:1},{cv:1},{bb:1},{cr:2}],con:6,apcS:{'1939':m=>m.units?{GER:[1,1,1],ITA:[0,1,0],JAP:[1,0,0]}:{GER:[0,1,1],ITA:[0,0,0],JAP:[0,0,0]}},tot:{inf:8,A:3,L:5},wolf:3,home:5,
  eco:{'1942':{AX:62,AL:80},'1943':{AX:62,AL:80}}};
// Serata breve: pochi round e un punteggio. v: territorio (il suo valore) + città chiave + capitale. h: vantaggio di partenza
// del secondo schieramento e correzione per ogni regola aggiuntiva, da 28.000 partite IA contro IA (tools/serata.py)
export const SERA={round:4,vc:3,cap:5,h:{'1942':{d6:[16,{units:-7,adv:5,crt:-4,alc:-4,cmd:-5}],dcol:[7,{alc:-2,cmd:-2}]},'1939':{d6:[21,{units:2,alc:-2,cmd:-2}],dcol:[14]},'1943':{d6:[7,{units:-13,adv:8,crt:-4,ev:-3,nuc:2,cmd:2,pat:-2}],dcol:[8,{units:-12,adv:3,nuc:2}]},
  east:{d6:[3,{units:-6,adv:4}],dcol:[3,{units:2}]},pac:{d6:[7,{units:-1,crt:-3}],dcol:[6,{crt:-3}]},'1946':{d6:[38,{units:-3,ev:-2,nuc:-2,cmd:-8}],dcol:[30,{units:-4,tech:-2,alc:-3,nuc:-2}]},
  '1914':{d6:[5,{adv:-2,crt:13,obj:7,tech:-2}],dcol:[7]},viet:{d6:[3,{obj:3,crt:-1}],dcol:[8,{crt:-3,cmd:-2}]},corea:{d6:[-7,{crt:7,ev:2,tech:-2}],dcol:[2]},fredda:{d6:[1],dcol:[-2]},normandia:{d6:[-14,{obj:2}],dcol:[-14]},sicilia:{d6:[-31,{crt:2,obj:-2}],dcol:[-29,{obj:-4,cmd:-3}]},alamein:{d6:[15,{ev:-1}],dcol:[12]},falkland:{d6:[-14],dcol:[-9,{crt:2,ev:-3}]},caporetto:{d6:[48],dcol:[45,{cmd:2,obj:2}]},stalingrado:{d6:[-16,{obj:3}],dcol:[-15,{obj:3}]}}};
for(const k in PACCHI)if(PACCHI[k].sera)SERA.h[k]=PACCHI[k].sera;
export const seraH=(scen,combat,m={})=>{const [b=0,c={}]=SERA.h[scen]?.[combat]||[],k=Object.keys(c).reduce((a,x)=>a+(m[x]?c[x]:0),b);return[Math.max(0,-k),Math.max(0,k)]};
// Programma atomico: +4 stress al bersaglio, intercettazione navale 1–4 su d12.
export const NUC={stages:4,tries:4,cost:{lab:7,res:1,rea:6,hw:4,bomb:2},wait:{rea:2,hw:1},need:3,uran:['usc','cao','con','ger','kaz'],hw:['nor','ucr'],lab:['GER','USSR','USA'],
  home:{GER:['ger'],ITA:['ita'],JAP:['gia'],USSR:['mos','len','sta','ura','kaz','sib','est'],CHN:['cin','cis','cno']},free:['Teoria','Reazione','Progetto','Collaudo']};
// da chiamare (e aspettare) prima di aprire uno scenario, di crearne o leggerne una partita
export const teatroDelloScenario=id=>(Object.hasOwn(SCEN,id)&&SCEN[id].th)||'ww',apri=id=>carica(teatroDelloScenario(id)),aperto=id=>pronta(teatroDelloScenario(id));
// teatro di un messaggio in rete (stato, domanda o sala d'attesa)
export const teatroDelMessaggio=m=>m.g?.cfg?teatroDelloScenario(m.g.cfg.scen):m.t==='lobby'&&m.seats?.[0]?teatroDi(m.seats[0].n):null;
// testi di eventi e ricerche del teatro in uso
const EV0={...EVENTS},TE0={...TECH};
export let attuale='1942';
export function setScenario(id){if(!SCEN[id])id='1942';attuale=id;const s=SCEN[id],k=s.th||'ww';if(MAP.th!==k){teatro(k);const t=TH();for(const [o,b,x] of[[EVENTS,EV0,t.ev||{}],[TECH,TE0,t.tech||{}]]){for(const e in o)delete o[e];for(const e in b)if(x[e]!==null)o[e]=x[e]?[...x[e],...b[e].slice(2)]:b[e]}}
  for(const n of ORDER)NAT[n].s=s.sides[n];Object.assign(SIDE,s.names);for(const f of alCambio)f();return s}
export const alCambio=[];
// durata indicativa tra persone, stimata con test/durata.mjs: mediana e partite lunghe
const DU=['Di solito da 1 a 2 ore; una guerra combattuta può durarne 4.','Di solito da 1 a 2 ore; una guerra combattuta può durarne 3.','Di solito da 1 a 2 ore.','Di solito meno di un’ora, a volte fino a 2 ore.','Di solito meno di un’ora, a volte un’ora e mezza.','Di solito tra 20 minuti e un’ora.','Partita molto lunga: anche più di 3 ore.'];
export const durata=(scen,v)=>DU[v==='sera'?5:v==='cap'&&!SCEN[scen].max?6:{'1942':0,'1943':1,'1914':3,east:4}[scen]??SCEN[scen].du??2];
// regole aggiuntive valide per lo scenario: alcune non esistono in certi teatri, altre sono sempre attive
export const mods4=(id,m={})=>{const t=TEATRI[SCEN[id]?.th||'ww'],o={...m};for(const k of t.via||[])delete o[k];for(const k of t.on||[])o[k]=1;return o};
export const has=(g,m)=>!!g.cfg.mods?.[m];
export const inPlay=(g,i)=>{if(g.reg&&!(i in g.reg))return false;const p=SCEN[g.cfg.scen]?.play;return !p||p.includes(i)};
// le epoche del menu: ogni scenario sta in una sola, in ordine di data. v: due comandanti rivali, m: mappa di sfondo
const EP={
  gg:{n:'Grande Guerra',y:'1914–1920',d:'Trincee, gas e cavalleria.',c:'#7a5a3a',v:['WGE','WFR'],m:'1914',s:['1914','caporetto'],t:['gallipoli','jutland']},
  ww:{n:'Seconda guerra mondiale',y:'1939–1945',d:'Dalla Polonia alle isole del Pacifico.',c:'#9c3226',v:['GER','UK'],m:'1942',s:['1939','east','1942','pac','alamein','stalingrado','1943','sicilia','normandia'],t:['midway','arnhem','ardenne','iwojima','berlino']},
  gf:{n:'Guerra fredda',y:'1946–1982',d:'Corea, Cuba, Vietnam, Falkland. E l’allarme atomico.',c:'#2c6b8a',v:['CSU','CUS'],m:'fredda',s:['1946','corea','fredda','viet','falkland'],t:['kippur']}};
// le guerre dei pacchi entrano nella loro epoca in ordine di data (campo data); le epoche nuove appaiono quando hanno almeno una guerra
export const EPOCHE={};{const N=['antichita','medioevo','imperi','gg','ww','gf','futuro','fantasy'],Q=Object.values(PACCHI);for(const e of N){const l=Q.filter(q=>q.epoca===e).sort((a,b)=>a.data-b.data),b=EP[e]||Object.values(ERE).flatMap(x=>Object.entries(x.epoche||{})).find(([k])=>k===e)?.[1];if(!b||!EP[e]&&!l.length)continue;const D={1914:1914,caporetto:1917,1939:1939,east:1941.4,1942:1942,pac:1942.1,alamein:1942.6,stalingrado:1942.8,1943:1943,sicilia:1943.5,normandia:1944,1946:1946,corea:1950,fredda:1962,viet:1965,falkland:1982},w=k=>PACCHI[k]?.data??D[k];
  EPOCHE[e]={...b,s:[...(b.s||[]),...l.map(q=>q.id)].sort((x,y)=>w(x)-w(y))};if(!EPOCHE[e].s.includes(b.m))EPOCHE[e].m=EPOCHE[e].s[0];if(!NAT[b.v?.[0]]||!NAT[b.v?.[1]]){const S=SCEN[EPOCHE[e].s[0]];EPOCHE[e].v=['AX','AL'].map(q=>S.nat.find(n=>S.sides[n]===q))}}}
// battaglie tattiche: stesso menu e stessa carriera, regole a esagoni in js/tattica
export const TATTICHE={jutland:{n:'Jutland 1916',d:'Corazzate nella foschia, poi la notte. Chi taglia la strada a chi?',t:'Battaglia tattica a esagoni',pag:'tattica.html#jutland',key:'settefronti.jutland.1',f:{R:'SCH',D:'JEL'}},
 iwojima:{n:'Iwo Jima 1945',d:'Cenere nera, gallerie e colpi contati. Ogni ingresso va chiuso.',t:'Battaglia tattica a esagoni',pag:'tattica.html#iwojima',key:'settefronti.iwojima.1',f:{R:'SMD',D:'KUB'}},
 kippur:{n:'Kippur 1973',d:'Due fronti lontani, una sola riserva da dividere.',t:'Battaglia tattica a esagoni',pag:'tattica.html#kippur',key:'settefronti.kippur.1',f:{R:'KAM',D:'HRD'}},
 midway:{n:'Midway 1942',d:'Due flotte si cercano nell’oceano. Chi trova l’altra, colpisce.',t:'Battaglia tattica a esagoni',pag:'tattica.html#midway',key:'settefronti.midway.1',f:{R:'JAP',D:'NIM'}},
 gallipoli:{n:'Gallipoli 1915',d:'Uno sbarco su spiagge strette, sotto alture ben difese.',t:'Battaglia tattica a esagoni',pag:'tattica.html#gallipoli',key:'settefronti.gallipoli.1',f:{R:'HAM',D:'WOT'}},
 arnhem:{n:'Arnhem 1944',d:'Paracadute, ponti e una strada sola fino al Reno.',t:'Battaglia tattica a esagoni',pag:'tattica.html#arnhem',key:'settefronti.arnhem.1',f:{R:'HOR',D:'MOD'}},
 ardenne:{n:'Ardenne 1944',d:'Neve, nebbia e una corsa verso la Mosa.',t:'Battaglia tattica a esagoni',pag:'tattica.html#ardenne',key:'settefronti.ardenne.1',f:{R:'GER',D:'USA'}},
 berlino:{n:'Berlino 1945',d:'Dieci giorni, una città, casa per casa.',t:'Battaglia tattica a esagoni',pag:'tattica.html',key:'settefronti.berlino.1',f:{R:'USSR',D:'GER'}}};
export const epoca=k=>Object.keys(EPOCHE).find(e=>EPOCHE[e].s.includes(k));
