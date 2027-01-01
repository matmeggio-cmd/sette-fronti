// Frasi di un pacchetto ancora senza traduzione, giocando 10 partite. Uso: node tools/frasi-mancanti.mjs <id> [en|es] [parola]: con una parola mostra anche le traduzioni che la contengono
const [id,lg='en',cerca]=process.argv.slice(2),I=f=>import('../www/js/'+f);
process.env.GUERRA=id; // solo questa guerra, come sul telefono: così non si appoggia ai testi delle altre
const E=await I('engine.js'),{playRound}=await import('../test/sim.mjs'),{PACCHI}=await I('pacchi.js'),{SCEN,OBJ,MODS,setScenario,ADV1,EPOCHE}=await I('modes.js'),d=await I('data.js'),{CHI,CAR}=await I('comandanti.js'),{CARTE,MAZZI}=await I('carte.js'),{setLang,T}=await I('i18n.js'),R=await I('regole.js'),{ERE}=await I('ere.js'),{VESTI}=await I('teatri.js');
setScenario(id);const p=PACCHI[id],s=SCEN[id],S=new Set(),tutto=x=>{if(typeof x==='string')S.add(x);else if(x&&typeof x==='object')Object.values(x).forEach(tutto)};
for(const i of d.IDS)S.add(d.R[i].n);for(const z of d.MAP.straits||[])S.add(`${z[3]}: per passare serve il controllo ${z[2].map(t=>d.rg(t,'di')).join(' e ')}`);
for(const n of d.ORDER){S.add(d.NAT[n].n);S.add(`${CHI[n][1]}, ${d.NAT[n].n}`);tutto(CHI[n]);const c=CAR[n];tutto(Object.fromEntries(Object.entries(c)));MAZZI[n].forEach(k=>{S.add(CARTE[k].t);S.add(CARTE[k].d)});OBJ[n].forEach(o=>S.add(o[0]));p.doti?.[n]?.forEach(o=>S.add(o.t))}
tutto([s.n,s.d,s.t,s.capT,s.sp,p.teatro.n,p.teatro.ev,p.teatro.tech]);const V=VESTI[id]||{}; // solo le figure che questa guerra usa davvero
for(const t in V){S.add(V[t][0]);if(V[t][3])S.add(V[t][3])}tutto(Object.values(ERE[p.era]?.epoche||{}).map(e=>[e.n,e.y,e.d]));
for(let q=0;q<10;q++){const g=E.newGame({scen:id,combat:q%2?'d6':'dcol',victory:'vc',human:[],seed:q*31+7,mods:q%5?Object.fromEntries(Object.keys(MODS).map(m=>[m,1])):{}});for(let v=null,k=0;!v&&k++<12;){v=playRound(g);for(const i of d.IDS)tutto(R.noteDi(g,i));tutto(R.statoDi(g))}g.log.forEach(l=>S.add(l.t));if(g.over)S.add(g.over.why)}
// titoli del giornale: chi conquista cosa
const {head}=await I('paper.js');for(const i of d.IDS)if(!d.R[i].sea)for(const t of d.ORDER)for(const f of d.ORDER)if(f!==t)S.add(head({i,f,t}));
for(const l of[lg]){await setLang(l,false);const M=new Set();globalThis.SFmiss=(t,w)=>w&&M.add(t);const c=[...S].filter(x=>/\p{L}{2}/u.test(x));c.forEach(T);globalThis.SFmiss=null;console.log('== '+l,M.size,'su',c.length);if(M.size)console.log([...M].join('\n'));if(cerca)for(const x of c.filter(x=>new RegExp(cerca,'i').test(x)).slice(0,60))console.log('·',T(x))}
