// Regole di Napoleone: l’imperatore sul campo, il blocco continentale, la guerriglia in Spagna.
export default ({R,IDS,NAT,U,E,rg,Up,al})=>{
 const PORTI=['npola','nphan','npdan','npkon','nppie','nppor','npand','npnap','npven','npcos'],IBERIA=['npmad','npcat','npand','nppor'],
  IMPERATORE=3,RIVOLTA=2,DAL=3,PRESIDIO=3;
 const fr=(g,i)=>g.reg[i].own==='ZFR',chiusoAlMare=(g,i)=>fr(g,i),aperti=g=>PORTI.filter(i=>!chiusoAlMare(g,i));
 const truppe=(g,i)=>E.cnt(E.units(g,i,'ZFR'),'L'),insorge=(g,i)=>g.round>=DAL&&IBERIA.includes(i)&&fr(g,i)&&truppe(g,i)<PRESIDIO;
 // battaglie che l’imperatore può ancora guidare in questo round: una, due con la carta delle aquile
 const guida=g=>(g.sp.aqu===g.round?2:1)-(g.sp.imp?.[0]===g.round?g.sp.imp[1]:0);
 const guardia=(g,i)=>(E.units(g,i,'ZFR').htk||0)>0;
 return{
  inizio:()=>({}),
  round(g){if(g.round===DAL)E.log(g,'La penisola iberica insorge: la Francia deve presidiare ogni territorio con almeno 3 unità di terra.');
   for(const i of IBERIA)if(insorge(g,i))E.log(g,`Guerriglia ${rg(i,'in')}: il territorio non rende nulla.`,i)},
  bonus(g,b,give){if(b.sea)return;
   if(b.B.AX.some(x=>x.n==='ZFR'&&x.t==='htk')&&guida(g)>0)give('AX',IMPERATORE,'l’imperatore è sul campo');
   if(b.att==='AL'&&insorge(g,b.reg))give('AL',RIVOLTA,'guerriglia')},
  dopo(g,b){if(b.sea||!b.notes.some(t=>/imperatore/.test(t)))return;const k=g.sp.imp?.[0]===g.round?g.sp.imp[1]:0;g.sp.imp=[g.round,k+1];
   if(!truppe(g,b.reg)&&E.foes(g,b.reg,'ZFR','L')>0){g.nat.ZFR.stress+=2;E.log(g,`L’imperatore è sconfitto ${rg(b.reg,'in')}: la Francia riceve 2 punti di stress.`,b.reg)}},
  chiuso:insorge,
  oltremare(g,n){if(n!=='ZUK')return null;const k=aperti(g).length;return[Math.ceil(k/2),0,k>>1]},
  // IA: a chi interessano i neutrali
  preda:(g,n,i)=>!!{npdan:'ZFR ZUK',npval:'ZRU ZAU',npcos:'ZRU',npser:'ZAU ZRU'}[i]?.includes(n),
  pregio:(g,i)=>PORTI.includes(i)?3:0,
  peso:(g,n,i)=>n!=='ZFR'&&guardia(g,i)&&guida(g)>0?3:NAT[n].s==='AL'&&insorge(g,i)?-3:0,
  presidio:(n,i)=>n==='ZFR'&&IBERIA.includes(i)?.5:0,
  // schermo
  note(g,i){const o=[];
   if(guardia(g,i)&&guida(g)>0)o.push(['L’imperatore','se la Guardia combatte qui la prima battaglia del round, la Francia lancia 3 dadi in più.']);
   if(PORTI.includes(i))o.push(['Blocco continentale',chiusoAlMare(g,i)?'porto chiuso, il Regno Unito non ci guadagna nulla.':'porto aperto, rende 1 risorsa a round al Regno Unito.']);
   if(IBERIA.includes(i)&&fr(g,i))o.push(['Guerriglia',insorge(g,i)?'il territorio è in rivolta. Non rende nulla, non riceve truppe nuove, e chi lo attacca lancia 2 dadi in più. Servono 3 unità di terra francesi.':g.round<DAL?'dal round 3 la Francia dovrà tenere qui almeno 3 unità di terra.':'la Francia presidia bene. Con meno di 3 unità di terra il territorio insorge.']);
   return o},
  stato(g){const k=aperti(g).length,r=IBERIA.filter(i=>insorge(g,i)).length;return[
   ['L’imperatore',guida(g)>0?guida(g)>1?'può ancora guidare 2 battaglie in questo round.':'può ancora guidare una battaglia in questo round.':'ha già combattuto in questo round.'],
   ['Blocco continentale',`${k} ${k===1?'porto aperto':'porti aperti'} su ${PORTI.length}: il Regno Unito riceve ${k} ${k===1?'risorsa':'risorse'} a round.`],
   ['Guerriglia',g.round<DAL?'la penisola iberica insorge dal round 3.':r?`${r===1?'1 territorio in rivolta':r+' territori in rivolta'}.`:'nessun territorio in rivolta.']]}}};
