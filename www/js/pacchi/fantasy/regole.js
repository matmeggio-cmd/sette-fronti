// Le quattro regole di Aurenda: il drago antico, la notte lunga, le foreste, le vie sotto la montagna.
export default ({R,IDS,NAT,U,ORDER,E,na,rg,Up,nv})=>{
 const MONTE='fysop',SVEGLIA=4,NOTTI=[3,6,9],BOSCHI=['fyfog','fysel','fybos','fycer','fyfel'],MINIERE=['fyven','fycav','fymin','fypoz'],DADI={notte:2,bosco:3},BRACI=2;
 const lato=i=>g=>g.reg[i].own==='NEU'?null:NAT[g.reg[i].own].s,padrone=lato(MONTE);
 const notte=g=>NOTTI.includes(g.round)||g.sp.ecl===g.round,bosco=(g,i)=>BOSCHI.includes(i)&&!g.sp.arse?.[i],draghi=l=>l.some(x=>x.t==='bmb');
 const vicini=(()=>{let L;return()=>L||=(IDS.filter(i=>i!==MONTE&&!R[i].sea&&(R[MONTE].adj.includes(i)||R[i].adj.some(j=>!R[j].sea&&R[MONTE].adj.includes(j)))))})();
 // il drago colpisce il territorio nemico con più truppe; restituisce il bersaglio, o niente
 const vittima=g=>{const s=padrone(g);if(!s||g.round<SVEGLIA)return null;const n=ORDER.find(n=>NAT[n].s===s),k=i=>E.foes(g,i,n,'L');return vicini().filter(i=>k(i)>0).sort((a,b)=>k(b)-k(a)||a.localeCompare(b))[0]||null};
 const brucia=(g,i,s)=>{let k=0;while(k<BRACI){const L=ORDER.filter(m=>NAT[m].s!==s).flatMap(m=>Object.entries(E.units(g,i,m)).filter(([t,c])=>c>0&&U[t].k==='L').map(([t,c])=>[m,t,c]));if(!L.length)break;const [m,t]=L.sort((a,b)=>b[2]-a[2]||U[a[1]].v-U[b[1]].v)[0];E.add(g,i,m,t,-1);E.casual(g,m,t);k++}return k};
 return{
  inizio:()=>({arse:{}}),
  round(g){
   if(notte(g))E.log(g,'La notte lunga: per questo round non sorge il sole, e la Corona di Cenere attacca con 2 dadi in più.');
   const s=padrone(g),i=vittima(g);if(g.round>=SVEGLIA&&s&&!g.sp.sve){g.sp.sve=1;E.log(g,`Il drago antico si sveglia ${rg(MONTE,'in')}.`,MONTE)}
   if(i){const k=brucia(g,i,s);if(k){g.sp.cr[i]=[Math.min(6,(g.sp.cr[i]?.[0]||0)+1),g.round];E.log(g,`Il drago antico vola ${rg(i,'su')}: ${k===1?'1 unità distrutta':k+' unità distrutte'}.`,i)}}},
  bonus(g,b,give){if(b.sea||b.att!=='AX')return;if(notte(g))give('AX',DADI.notte,'notte lunga');if(bosco(g,b.reg)&&!draghi(b.B.AX))give('AL',DADI.bosco,'foresta antica')},
  // se il vantaggio non c’era, un drago ha attaccato: la foresta è persa
  dopo(g,b){if(b.att==='AX'&&bosco(g,b.reg)&&!b.notes.some(t=>/foresta antica/.test(t))){(g.sp.arse=g.sp.arse||{})[b.reg]=1;E.log(g,`La foresta brucia ${rg(b.reg,'in')}: il vantaggio di chi la difende finisce per sempre.`,b.reg)}},
  largaGalleria:4,
  gallerie:(g,n,i)=>n==='FNA'&&MINIERE.includes(i)?MINIERE.filter(j=>j!==i):[],
  // IA
  pregio:(g,i)=>i===MONTE?(g.round>=SVEGLIA-2?12:6):0,
  peso:(g,n,i)=>NAT[n].s==='AX'&&bosco(g,i)?4:0,
  preda:(g,n,i)=>i===MONTE||i==='fymez',
  presidio:(n,i)=>i===MONTE?.6:MINIERE.includes(i)&&NAT[n].s==='AX'?.4:0,
  foga:(g,n,i)=>NAT[n].s==='AX'&&notte(g)?.9:1,
  verso:(g,n,i)=>R[MONTE].adj.includes(i)&&padrone(g)!==NAT[n].s?3:0,
  // schermo
  note(g,i){const o=[];
   if(i===MONTE)o.push(['Il drago antico',g.round<SVEGLIA?'dorme ancora. Dal round 4 combatte per chi controlla il monte.':padrone(g)?'è sveglio e a ogni round brucia 2 unità nemiche qui intorno.':'è sveglio, ma nessuno lo comanda.']);
   else if(vittima(g)===i)o.push(['Ombra del drago','se nulla cambia, al prossimo round il drago brucia qui 2 unità.']);
   if(BOSCHI.includes(i))o.push(bosco(g,i)?['Foresta antica','chi la difende per il Patto dell’Alba lancia 3 dadi in più. Un drago può bruciarla.']:['Foresta bruciata','non protegge più nessuno.']);
   if(MINIERE.includes(i))o.push(['Miniera','da qui i nani raggiungono le altre miniere passando sotto terra.']);return o},
  stato(g){const s=padrone(g),q=NOTTI.find(r=>r>=g.round);return[
   ['Il drago antico',g.round<SVEGLIA?'dorme fino al round 4.':s?(s==='AX'?'combatte per la Corona di Cenere.':'combatte per il Patto dell’Alba.'):'è sveglio, ma nessuno controlla il Monte Sopito.'],
   ['La notte lunga',notte(g)?'è adesso: la Corona di Cenere attacca con 2 dadi in più.':q?`arriva nel round ${q}.`:'non tornerà più.']]}}};
