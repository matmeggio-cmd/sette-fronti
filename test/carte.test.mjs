import './tutto.mjs';
import {PACCHI} from '../www/js/pacchi.js';import test from 'node:test';import assert from 'node:assert/strict';
import * as E from '../www/js/engine.js';import * as A from '../www/js/ai.js';import * as C from '../www/js/carte.js';import {viewFor,applyPlan} from '../www/js/view.js';import {TEATRI} from '../www/js/teatri.js';import {SCEN,MODS,EVENTS} from '../www/js/modes.js';import {R,IDS,NAT,ORDER} from '../www/js/data.js';import {playRound,check} from './sim.mjs';
const G=(o={})=>{const g=E.newGame({human:[],combat:'d6',victory:'vc',seed:5,...o,mods:{crt:1,units:1,...o.mods}});E.phaseEconomy(g);return g};
const dai=(g,n,k,t)=>{const N=g.nat[n];if(!N.mano.includes(k))N.mano.push(k);const e=C.scegli(g,n,k,t??null);assert.equal(e,null,k+': '+e)};
const vuota=(g,...l)=>{for(const i of l)g.reg[i].u={}};
const note=(g,i)=>E.createBattle(g,i).notes.join(' | ');
test('carte: sei per nazione, tutte complete e senza doppioni',()=>{const N=Object.values(TEATRI).flatMap(t=>t.ord);assert.equal(N.length,53+Object.values(PACCHI).flatMap(p=>Object.keys(p.naz)).length);for(const n of N)assert.equal(C.MAZZI[n]?.length,n==='USSR'?7:6,n);const t=Object.values(C.CARTE).map(c=>c.t);assert.equal(new Set(t).size,319+6*Object.values(PACCHI).flatMap(p=>Object.keys(p.naz)).length);for(const c of Object.values(C.CARTE))assert.ok(/\.$/.test(c.d),c.t);
  for(const th in TEATRI){const v={};for(const n of TEATRI[th].ord)for(const k of C.MAZZI[n]){const c=C.CARTE[k];assert.ok(!v[c.d],`${th}: «${c.t}» è uguale a «${v[c.d]}»`);v[c.d]=c.t}}});
test('carte: senza la regola la partita è identica a prima',()=>{const g=E.newGame({human:[],seed:9,mods:{ev:1,adv:1}});assert.equal(g.car,undefined);for(const n in g.nat)assert.equal(g.nat[n].mano,undefined);const v=[];for(let k=0;k<5;k++){playRound(g);assert.equal(g.car,undefined);v.push(g.ev)}for(const e of['inverno','partigiani','fervore'])assert.ok(e in EVENTS)});
test('carte: due all’inizio, una nuova ogni due round, mai la stessa due volte',()=>{for(let s=1;s<6;s++){const g=E.newGame({human:[],combat:'dcol',victory:'vc',seed:s,mods:{crt:1}});for(const n of g.order)assert.equal(g.nat[n].mano.length,2);const usate={};for(let k=0,w;!w&&k<14;k++){w=playRound(g);for(const n in g.car){const x=n+g.car[n].k;assert.ok(!usate[x]||g.car[n].k==='trattato',x);if(g.car[n].k!=='trattato'||g.car[n].u||g.tra)usate[x]=1}for(const n of g.order)if(g.nat[n].alive){const N=g.nat[n],u=Object.keys(usate).filter(x=>x.startsWith(n)).length;const tot=n==='USSR'?7:6,fuori=g.car[n]?.k==='trattato'&&!g.car[n].u&&!g.tra?1:0;assert.equal(N.mano.length+N.mz.length+u+fuori,tot,n);assert.equal(N.mano.length+u+fuori,Math.min(tot,2+Math.floor(k/2)),n+' round '+(k+1))}}}});
test('carte: con le carte attive tre eventi lasciano il mazzo comune',()=>{for(let s=1;s<9;s++){const g=E.newGame({human:[],seed:s,mods:{crt:1,ev:1},victory:'vc'});for(let k=0;k<6&&!g.over;k++){playRound(g);assert.ok(!['inverno','partigiani','fervore'].includes(g.ev));assert.ok(!['inverno','partigiani','fervore'].includes(g.nx))}}});
test('carte: ogni scenario ha le sue, e solo quelle utili',()=>{for(const id in SCEN){const g=E.newGame({scen:id,human:[],mods:{crt:1}});assert.ok(g.cfg.mods.crt,id);for(const n of g.order){const L=[...g.nat[n].mano,...g.nat[n].mz];assert.ok(L.length>=(SCEN[id].th?6:3),id+n+L);if(id==='east')assert.ok(!L.some(k=>['vallo','agguato'].includes(k)));if(id==='pac')assert.ok(!L.some(k=>['golfo','maquis'].includes(k)))}}});
test('segreto: mano, mazzo e carta scelta li vede solo chi comanda la nazione; l’ordine del mazzo nessuno',()=>{const g=G({human:['UK','GER']});dai(g,'UK','golfo');for(const ns of[[],['GER'],['GER','USA']]){const v=viewFor(g,ns),t=JSON.stringify(v);assert.equal(v.nat.UK.mano,undefined);assert.equal(v.nat.UK.card,undefined);assert.ok(!t.includes('golfo'));assert.ok(!t.includes('"mz"'))}
  const v=viewFor(g,['UK']);assert.deepEqual(v.nat.UK.card,{k:'golfo'});assert.equal(v.nat.UK.mz,undefined);assert.equal(v.nat.UK.mzk,g.nat.UK.mz.length);assert.deepEqual(v.nat.UK.mano,g.nat.UK.mano);assert.equal(v.nat.GER.mano,undefined);
  g.nat.USSR.mano=['parti'];g.nat.USSR.mz=['organi'];g.nat.USSR.card={k:'parti',t:'ucr'};const w=JSON.stringify(viewFor(g,['UK']));assert.ok(!w.includes('parti"')&&!w.includes('organi'));E.turnOrder(g);const p=viewFor(g,[]);assert.equal(p.car.UK.k,'golfo');assert.equal(p.car.USSR.t,'ucr')});
test('da un altro dispositivo: solo carte in mano e bersagli validi',()=>{const g=G({human:['UK']});g.nat.UK.mano=['maquis','golfo'];const prova=card=>{applyPlan(E,g,'UK',{o:[],card});return g.nat.UK.card};for(const c of[null,1,'golfo',{},{k:'officine'},{k:'__proto__'},{k:'constructor',t:'ger'},{k:'maquis'},{k:'maquis',t:'gbr'},{k:'maquis',t:['fra']},{k:'maquis',t:'zzz'},{k:'arsenale',t:'egi'},{k:{}}])assert.equal(prova(c),undefined,JSON.stringify(c));assert.deepEqual(prova({k:'golfo',t:'xx'}),{k:'golfo'});assert.deepEqual(prova({k:'maquis',t:'fra',z:9}),{k:'maquis',t:'fra'});assert.equal(prova(undefined),undefined)});
test('effetti: dadi in battaglia, per ogni carta che ne dà',()=>{
  const prova=(n,k,at,su,f,vuole)=>{const g=G();vuota(g,at,su);f(g);dai(g,n,k,vuole);E.turnOrder(g);assert.equal(g.car[n]?.k,k,k);g.landed=g.finto||{};return note(g,at)};
  const a=(g,i,n,t,c)=>E.add(g,i,n,t,c),own=(g,i,n)=>{g.reg[i].own=n};
  assert.match(prova('USSR','inverno','ucr','ucr',g=>{own(g,'ucr','GER');a(g,'ucr','GER','inf',3);a(g,'ucr','USSR','inf',3)}),/Asse -2 dadi: generale Inverno/);
  assert.match(prova('USSR','organi','ucr','ucr',g=>{own(g,'ucr','GER');a(g,'ucr','GER','inf',3);a(g,'ucr','USSR','art',3)}),/Alleati \+3 dadi: pioggia di fuoco/);
  assert.match(prova('USSR','parti','ucr','ucr',g=>{own(g,'ucr','GER');a(g,'ucr','GER','inf',3);a(g,'ucr','USSR','inf',3)},'ucr'),/Asse -2 dadi: partigiani/);
  assert.match(prova('GER','vallo','fra','fra',g=>{own(g,'fra','GER');a(g,'fra','GER','inf',3);a(g,'fra','UK','inf',3);g.finto={fra:{sman:1}}}),/Asse \+4 dadi: spiagge minate/);
  assert.match(prova('GER','cannoni','fra','fra',g=>{own(g,'fra','GER');a(g,'fra','GER','art',1);a(g,'fra','UK','inf',3)}),/\+3 dadi: casematte/);
  assert.match(prova('GER','agguato','soce','soce',g=>{a(g,'soce','GER','ss',1);a(g,'soce','UK','cr',1)}),/Asse \+3 dadi: agguato/);
  assert.match(prova('UK','occhi','egi','egi',g=>{own(g,'egi','UK');a(g,'egi','UK','inf',2);a(g,'egi','GER','inf',2);a(g,'egi','GER','ftr',1)}),/occhi nel cielo/);
  assert.match(prova('UK','insieme','lib','lib',g=>{own(g,'lib','ITA');a(g,'lib','ITA','inf',2);a(g,'lib','UK','inf',2);a(g,'lib','USA','inf',1)}),/stesso obiettivo/);
  assert.match(prova('ITA','colpo','egi','egi',g=>{own(g,'egi','UK');a(g,'egi','UK','inf',3);a(g,'egi','ITA','inf',2)}),/colpo di mano/);
  assert.match(prova('ITA','alpini','ita','ita',g=>{own(g,'ita','ITA');a(g,'ita','ITA','inf',2);a(g,'ita','USA','inf',2)}),/linea di montagna/);
  assert.match(prova('JAP','gallerie','iwo','iwo',g=>{own(g,'iwo','JAP');a(g,'iwo','JAP','inf',2);a(g,'iwo','USA','inf',2)}),/gallerie/);
  const alba=x=>g=>{own(g,'cis','CHN');a(g,'cis','CHN','inf',2);a(g,'cis','JAP','inf',2);if(x)a(g,'cis','JAP','arm',1)};assert.match(prova('JAP','alba','cis','cis',alba(0)),/carica all’alba/);assert.doesNotMatch(prova('JAP','alba','cis','cis',alba(1)),/carica/);
  assert.match(prova('CHN','imboscata','cin','cin',g=>{a(g,'cin','CHN','inf',3);a(g,'cin','JAP','inf',2)}),/imboscata/)});
test('effetti: rinforzi, risorse e colpi immediati',()=>{const g=G();const n0=E.cnt(E.units(g,'ura','USSR'));dai(g,'USSR','siberia','ura');dai(g,'USA','aiuti','CHN');dai(g,'ITA','fede');dai(g,'JAP','corsa','iwo');dai(g,'UK','arsenale','egi');const c=[g.nat.CHN.oil,g.nat.CHN.iron,g.nat.CHN.mat],i=g.nat.ITA.iron,gi=E.units(g,'gia','JAP').inf,iw=E.units(g,'iwo','JAP').inf||0;
  dai(g,'GER','picchiata',C.mete(g,'GER','picchiata')[0]);const P=g.nat.GER.card.t;E.turnOrder(g);assert.equal(E.cnt(E.units(g,'ura','USSR')),n0+2);assert.deepEqual([g.nat.CHN.oil,g.nat.CHN.iron,g.nat.CHN.mat],[c[0],c[1]+2,c[2]+1],'niente petrolio alla Cina');assert.equal(g.nat.ITA.iron,i+3);assert.equal(E.units(g,'iwo','JAP').inf,iw+Math.min(3,gi));assert.ok(E.ind(g,'egi'));assert.equal(E.canBuild({...g,phase:7},'UK','egi','inf'),null);assert.equal(g.reg[P].bomb,1);check(g);
  const h=G();const k=C.mete(h,'USSR','treni')[0],[a,b]=k.split('>');dai(h,'USSR','treni',k);E.turnOrder(h);assert.ok(!E.ind(h,a)&&E.ind(h,b));assert.ok(!C.mete(h,'USSR','treni').includes('mos'));const z=JSON.parse(JSON.stringify(h));assert.ok(E.ind(E.migrate(z),b));assert.ok(R[a].ind,'la mappa di partenza non cambia')});
test('effetti: aerei e portaerei più lontano, e ordini annullati se la carta torna in mano',()=>{const g=G();vuota(g,'gbr');E.add(g,'gbr','UK','ftr',2);const d0=E.dests(g,'UK','gbr','A',{ftr:1});dai(g,'UK','golfo');const d1=E.dests(g,'UK','gbr','A',{ftr:1}),far=Object.keys(d1).find(i=>!d0[i]);assert.ok(far);assert.equal(E.addOrder(g,'UK','gbr',far,{ftr:1}),null);assert.equal(C.togli(g,'UK'),1);assert.equal(g.nat.UK.orders.length,0);
  const h=G();for(const i of IDS)if(R[i].sea)h.reg[i].u={};E.add(h,'shaw','USA','cv',1);E.add(h,'shaw','USA','cr',1);dai(h,'USA','flotta');const D=E.dests(h,'USA','shaw','N',{cv:1,cr:1}),t=Object.keys(D).find(i=>D[i]==='mare 3');assert.ok(t);assert.equal(E.dests(h,'USA','shaw','N',{cr:1})[t],undefined,'senza portaerei due mari');assert.equal(E.addOrder(h,'USA','shaw',t,{cv:1,cr:1}),null);E.turnOrder(h);const r=E.execOrder(h,'USA',h.nat.USA.orders[0]);assert.ok(r.ok,r.msg);assert.equal(r.path.length,4);assert.equal(E.units(h,t,'USA').cv,1)});
test('una carta che toglie unità non annulla l’ordine: partono quelle rimaste',()=>{const g=G();for(const i of['smeo','smee'])g.reg[i].u={};E.add(g,'smee','UK','dd',1);E.add(g,'smee','UK','cr',2);const t=Object.keys(E.dests(g,'UK','smee','N',{cr:2,dd:1}))[0];assert.equal(E.addOrder(g,'UK','smee',t,{cr:2,dd:1}),null);dai(g,'ITA','incursori','smee');E.turnOrder(g);const o=g.nat.UK.orders[0];assert.equal(E.cnt(o.u),2);assert.ok(E.execOrder(g,'UK',o).ok);check(g);const h=G();for(let k=0;k<4;k++)playRound(h)});
test('effetti: riserve, sfondamento, officine e terra bruciata',()=>{let g=G();vuota(g,'egi','meo','sud');E.add(g,'egi','UK','inf',1);E.add(g,'meo','UK','inf',4);dai(g,'UK','cifra','egi');E.turnOrder(g);E.add(g,'egi','GER','inf',2);E.launchCarriers(g);assert.equal(E.units(g,'egi','UK').inf,4);assert.equal(E.units(g,'meo','UK').inf,1);
  g=G();vuota(g,'ucr','sta','bie','mos','kaz');for(const i of['sta','mos','kaz'])g.reg[i].own='USSR';E.add(g,'sta','GER','arm',6);E.add(g,'sta','USSR','inf',1);dai(g,'GER','sfonda');E.turnOrder(g);E.launchCarriers(g);const b=E.createBattle(g,'sta');for(const _ of E.runBattle(g,b));assert.equal(g.reg.sta.own,'GER');const w=['mos','kaz','ura'].find(i=>E.units(g,i,'GER').arm);assert.ok(w,'corazzati avanti');assert.ok(E.hotspots(g).some(x=>x.reg===w&&x.type==='garrison'));assert.ok(E.units(g,'sta','GER').arm>=1);check(g);
  g=G();vuota(g,'sta');g.reg.sta.own='USSR';E.add(g,'sta','USSR','art',12);E.add(g,'sta','GER','arm',1);dai(g,'USSR','recupero');E.turnOrder(g);E.launchCarriers(g);for(const _ of E.runBattle(g,E.createBattle(g,'sta')));assert.equal(E.units(g,'sta','USSR').arm,1);
  g=G();vuota(g,'cis');E.add(g,'cis','JAP','inf',3);dai(g,'CHN','bruciata');E.turnOrder(g);E.capture(g,'cis','JAP');const y=()=>[0,1,2].reduce((s,k)=>s+E.yieldOf(g,'cis',k),0);assert.equal(y(),0);g.round+=2;assert.equal(y(),0);g.round++;assert.ok(y()>0)});
test('la previsione dell’attacco non svela le carte degli altri',()=>{const g=G({human:['GER']});vuota(g,'ucr','sta');g.reg.sta.own='USSR';E.add(g,'ucr','GER','arm',4);E.add(g,'sta','USSR','inf',4);const p=()=>E.odds(g,'GER','sta',[{from:'ucr',u:{arm:4}}],60),a=JSON.stringify(p());dai(g,'USSR','inverno');assert.equal(JSON.stringify(p()),a);E.add(g,'ucr','GER','art',1);dai(g,'GER','sfonda');assert.equal(JSON.stringify(p()),a);assert.equal(C.vale(g,'USSR','inverno'),false)});
test('IA: gioca carte valide a ogni livello, anche con tutte le regole',()=>{const mods=Object.fromEntries(Object.keys(MODS).map(m=>[m,1]));for(const lv of['easy','norm','hard'])for(const scen of['1942','1939','pac','1946','east','viet','corea','1914','fredda','normandia','stalingrado','caporetto','falkland','alamein','sicilia',...Object.keys(PACCHI)]){const g=E.newGame({human:['UK'],scen,combat:'dcol',victory:'vc',seed:77,lv,mods});for(const n in g.nat)g.nat[n].ai=n!=='UK';let c=0;for(let k=0;k<(lv==='hard'?2:6)&&!g.over;k++){playRound(g);c+=Object.keys(g.car).length}assert.ok(lv==='easy'||c>1,lv+scen+c);const z=E.migrate(JSON.parse(JSON.stringify(g)));if(!z.over)playRound(z)}});
test('IA: suggerire gli ordini non cambia la carta già scelta',()=>{const g=G({human:['UK']});dai(g,'UK','maquis','fra');A.plan(g,'UK');assert.deepEqual(g.nat.UK.card,{k:'maquis',t:'fra'})});
test('carte: testi, diario ed etichette esistono in ogni lingua',async()=>{const {setLang,T}=await import('../www/js/i18n.js');const L=new Set();for(const [k,c] of Object.entries(C.CARTE)){L.add(c.t);L.add(c.d);L.add(c.t[0].toLowerCase()+c.t.slice(1))}
  for(const [s,scen] of['1942','1943','pac','1939','east','viet','corea','1914','fredda','normandia','stalingrado','caporetto','falkland','alamein','sicilia',...Object.keys(PACCHI)].entries())for(const combat of['d6','dcol']){const g=E.newGame({human:[],scen,combat,victory:'vc',seed:31*s+5,mods:{crt:1,units:1,adv:1}});for(let k=0;k<9&&!g.over;k++){playRound(g);for(const l of g.log)L.add(l.t);for(const n in g.car){if(g.car[n].x)L.add(g.car[n].x);if(g.car[n].t)L.add(`Obiettivo: ${C.nomeMeta(g.car[n].t)}`)}}}
  for(const l of['en','es']){const M=new Set();globalThis.SFmiss=(t,w)=>w&&M.add(t);await setLang(l,false);for(const t of L)T(t);assert.deepEqual([...M].slice(0,+process.env.TUTTI||12),[],l)}delete globalThis.SFmiss;await setLang('it',false)});
const F=scen=>{const g=G({scen});g.peace={};return g},svuota=g=>{for(const i of IDS)g.reg[i].u={}};
test('altri teatri: dadi, ferrovie e neve',()=>{
  const prova=(scen,n,k,at,own,L,vuole)=>{const g=F(scen);g.round=5;svuota(g);if(own)g.reg[at].own=own;for(const [m,t,c] of L)E.add(g,at,m,t,c);dai(g,n,k,vuole);E.turnOrder(g);assert.equal(g.car[n]?.k,k,k);g.landed={};return note(g,at)};
  assert.match(prova('1914','WGE','aladestra','gbel','WFR',[['WGE','inf',3],['WFR','inf',2]]),/\+3 dadi: ala destra/);
  assert.match(prova('1914','WAU','danubio','gser','WRU',[['WAU','inf',3],['WRU','inf',2]]),/\+4 dadi: barche sul Danubio/);
  assert.match(prova('1914','WOT','scogliere','gcos','WOT',[['WOT','inf',2],['WUK','inf',3]]),/\+4 dadi: scogliere e trincee/);
  assert.match(prova('1914','WFR','settantacinque','gpic','WFR',[['WFR','art',1],['WGE','inf',3]]),/\+3 dadi: cannoni da 75/);
  assert.match(prova('1914','WUK','stanza','qner',null,[['WUK','cr',1],['WOT','cr',1]]),/\+3 dadi: stanza dei codici/);
  assert.match(prova('1914','WRU','rullo','ggal','WAU',[['WRU','inf',5],['WAU','inf',3]]),/\+4 dadi: rullo compressore/);
  assert.match(prova('1914','WRU','fango','gcau','WRU',[['WRU','inf',2],['WOT','inf',3]]),/-2 dadi: fango e neve/);
  assert.match(prova('1914','WIT','ghiacciai','gtir','WIT',[['WIT','inf',2],['WAU','inf',3]]),/\+4 dadi: guerra sui ghiacciai/);
  assert.match(prova('corea','KRC','trombe','kseo','KRS',[['KRC','inf',4],['KRS','inf',2]]),/\+4 dadi: trombe nella notte/);
  assert.match(prova('corea','KRA','ali','kseo','KRA',[['KRA','ftr',1],['KRN','inf',2]]),/\+3 dadi: ali a freccia/);
  for(const [scen,m] of[['1914','WGE'],['corea','KRC'],['viet','VNN'],['fredda','CSU']]){const g=F(scen);assert.ok(g.nat[m],scen)}});
test('altri teatri: ogni carta si può giocare senza guai, con un bersaglio valido',()=>{let n=0;for(const scen of['1914','corea','viet','fredda','normandia','stalingrado','caporetto','falkland','alamein','sicilia',...Object.keys(PACCHI)]){for(const [k,c] of Object.entries(C.CARTE).filter(([,c])=>TEATRI[SCEN[scen].th].ord.includes(c.n))){const g=F(scen);g.round=6;g.nat[c.n].mano=[k];g.alarm=g.alarm&&3;let t=null;if(c.mete){t=C.mete(g,c.n,k)[0]??null;if(t==null)continue}if(C.scegli(g,c.n,k,t))continue;const u0=JSON.stringify(g.reg);E.turnOrder(g);assert.equal(g.car[c.n]?.k,k);check(g);n++;if(/arriva|arrivano|nasce/.test(c.d))assert.notEqual(JSON.stringify(g.reg),u0,k);const v=viewFor(g,[]);assert.equal(v.car[c.n].k,k)}}assert.ok(n>185,`giocate ${n} di 228`)});
test('altri teatri: risorse, stress, medaglie e allarme',()=>{
  let g=F('viet');let a=g.nat.VNS;const o=[a.oil,a.iron,a.mat];dai(g,'VNS','porti');g.nat.VNA.stress=5;dai(g,'VNA','spettacolo');E.turnOrder(g);assert.deepEqual([a.oil,a.iron,a.mat],[o[0]+2,o[1]+2,o[2]+2]);assert.equal(g.nat.VNA.stress,1);
  g=F('1914');a=g.nat.WGE;a.iron=1;a.mat=5;const s=g.nat.WAU.stress;dai(g,'WUK','blocco','WGE');dai(g,'WIT','volantini','WAU');E.turnOrder(g);assert.equal(a.iron,0);assert.equal(a.mat,3);assert.equal(g.nat.WAU.stress,s+2);
  g=F('1914');svuota(g);E.add(g,'gpic','WGE','inf',1);E.add(g,'gpar','WFR','inf',2);g.reg.gver.own='WFR';dai(g,'WFR','taxi','gver');E.turnOrder(g);assert.equal(E.units(g,'gver','WFR').inf,2);assert.ok(!E.units(g,'gpar','WFR').inf);check(g);
  g=F('1914');g.reg.gmos.own='WRU';dai(g,'WRU','ritirata');E.turnOrder(g);E.capture(g,'gmos','WGE');assert.equal([0,1,2].reduce((x,k)=>x+E.yieldOf(g,'gmos',k),0),0)});

test('carte vicine al libro: resistenza, siluri, doppio sbarco e trattato',()=>{
  let g=G();vuota(g,'fra');assert.ok(!g.lib);assert.ok(C.mete(g,'UK','maquis')||1);E.add(g,'fra','USA','inf',1);E.capture(g,'fra','USA');assert.ok(g.lib.fra);dai(g,'UK','maquis','fra');E.turnOrder(g);assert.equal(E.units(g,'fra','UK').inf,3);assert.equal(C.sabotato(g,'fra'),false,'niente ferrovie ferme in casa propria');E.capture(g,'fra','GER');assert.ok(!g.lib.fra);
  g=G();g.reg.fra.own='GER';dai(g,'UK','maquis','fra');E.turnOrder(g);assert.ok(C.sabotato(g,'fra'));
  g=G();vuota(g,'scie');for(const [n,t,c] of[['JAP','ss',2],['USA','cr',1],['USA','cv',1],['USA','bb',1]])E.add(g,'scie',n,t,c);for(const i of IDS)if(R[i].sea&&i!=='scie'&&g.reg[i].u.JAP)delete g.reg[i].u.JAP;dai(g,'JAP','siluri');E.turnOrder(g);E.launchCarriers(g);assert.equal(E.units(g,'scie','JAP').ss,1);assert.deepEqual(E.units(g,'scie','USA'),{cr:1,bb:1});check(g);
  g=G();const z=IDS.find(z=>R[z].sea&&R[z].adj.filter(i=>!R[i].sea&&g.reg[i].own!=='NEU'&&NAT[g.reg[i].own].s==='AL'&&E.allowed(g,'JAP',i,'L')).length>1),[a,b]=R[z].adj.filter(i=>!R[i].sea&&g.reg[i].own!=='NEU'&&NAT[g.reg[i].own].s==='AL'&&E.allowed(g,'JAP',i,'L'));vuota(g,...R[z].adj,z);E.add(g,z,'JAP','inf',4);dai(g,'JAP','sbarchi');E.addOrder(g,'JAP',z,a,{inf:4});E.turnOrder(g);const o=g.nat.JAP.orders.find(o=>o.to===a);assert.ok(E.execOrder(g,'JAP',o).ok);E.launchCarriers(g);for(const _ of E.runBattle(g,E.createBattle(g,a)));const h=E.hotspots(g).filter(h=>h.reg!==a);assert.ok(h.length,'secondo sbarco');for(const _ of E.runBattle(g,E.createBattle(g,h[0].reg)));assert.equal(NAT[g.reg[h[0].reg].own].s,'AX');assert.ok(E.units(g,a,'JAP').inf>=1);check(g);
  const T=()=>{const g=G();g.pact=false;g.peace={};g.reg.est.own='USSR';vuota(g,'est');E.add(g,'est','USSR','inf',1);dai(g,'USSR','trattato');E.turnOrder(g);return g};
  g=T();E.add(g,'est','JAP','inf',2);E.launchCarriers(g);assert.equal(E.units(g,'est','USSR').inf,5);E.phaseEconomy(g);assert.ok(!g.nat.USSR.mano.includes('trattato'),'usata');
  g=T();E.launchCarriers(g);assert.equal(E.units(g,'est','USSR').inf,1);E.phaseEconomy(g);assert.ok(g.nat.USSR.mano.includes('trattato'),'torna in mano');
  C.viola(g,'USSR',IDS.find(i=>g.reg[i].own==='JAP'));assert.equal(C.err(g,'USSR','trattato'),'Ora non avrebbe effetto');
  for(const scen of['east'])assert.ok(!JSON.stringify(E.newGame({scen,human:[],mods:{crt:1}}).nat.USSR).includes('trattato'))});
test('carte rifatte negli altri teatri',()=>{
  const prova=(scen,n,k,at,own,L)=>{const g=F(scen);g.round=5;svuota(g);g.reg[at].own=own;for(const [m,t,c] of L)E.add(g,at,m,t,c);dai(g,n,k);E.turnOrder(g);g.landed={};return note(g,at)};
  const si=(...a)=>assert.match(prova(...a),/[+-]\d dadi: [^|]*/,a[2]),no=(...a)=>assert.doesNotMatch(prova(...a),new RegExp(C.CARTE[a[2]].t.slice(1)),a[2]);
  si('1914','WIT','arditi','gtir','WAU',[['WIT','inf',2],['WAU','inf',3]]);no('1914','WIT','arditi','gtir','WAU',[['WIT','inf',3],['WAU','inf',3]]);
  si('1914','WIT','muli','gven','WIT',[['WIT','art',1],['WAU','inf',3]]);no('1914','WIT','muli','gmil','WIT',[['WIT','art',1],['WAU','inf',3]]);
  assert.match(prova('viet','VNK','pattuglia','vqui','VNK',[['VNK','inf',2],['VNN','inf',3]]),/-2 dadi: pattuglia/);
  si('viet','VNS','guardie','vsai','VNS',[['VNS','inf',2],['VNN','inf',3]]);no('viet','VNS','guardie','vsai','VNS',[['VNS','inf',2],['VNS','art',1],['VNN','inf',3]]);
  si('corea','KRC','vicolo','kseo','KRC',[['KRC','ftr',1],['KRA','ftr',1],['KRA','inf',1],['KRC','inf',1]]);
  si('fredda','CUK','verticale','fita','CPW',[['CUK','ftr',1],['CUK','inf',1],['CPW','inf',1]]);
  si('fredda','CCN','milizia','fcin','CCN',[['CCN','inf',4],['CUS','inf',2]]);
  let g=F('fredda');const s=['CUS','CUK','CFR'].map(n=>g.nat[n].stress),m=g.nat.CSU.medals;dai(g,'CSU','cosmo');E.turnOrder(g);assert.deepEqual(['CUS','CUK','CFR'].map(n=>g.nat[n].stress),s.map(x=>x+1));assert.equal(g.nat.CSU.medals,m+1);
  g=F('fredda');g.nat.CSU.stress=5;g.nat.CPW.stress=2;g.nat.CCN.stress=0;dai(g,'CSU','vertice');E.turnOrder(g);assert.deepEqual(['CSU','CPW','CCN'].map(n=>g.nat[n].stress),[2,1,0])});
test('Normandia: i dadi delle carte',()=>{
  const prova=(n,k,at,own,L,sb)=>{const g=F('normandia');g.round=5;svuota(g);g.reg[at].own=own;for(const [m,t,c] of L)E.add(g,at,m,t,c);dai(g,n,k);E.turnOrder(g);assert.equal(g.car[n]?.k,k,k);g.landed=sb?{[at]:{yut:1}}:{};return note(g,at)};
  assert.match(prova('OGE','siepi','zcau','OGE',[['OGE','inf',3],['OUS','inf',2]]),/\+3 dadi: dietro ogni siepe/);
  assert.match(prova('OGE','allagati','zcar','OGE',[['OGE','inf',2],['OUS','inf',3]]),/-3 dadi: campi allagati/);
  assert.match(prova('OGE','pali','zoma','OGE',[['OGE','inf',2],['OUS','inf',3]],1),/\+4 dadi: pali nei campi/);
  assert.match(prova('OUK','bizzarri','zswo','OGE',[['OUK','arm',2],['OGE','inf',2]]),/\+4 dadi: carri bizzarri/);
  assert.match(prova('OUS','corde','zoma','OGE',[['OUS','inf',3],['OGE','inf',2]],1),/\+3 dadi: corde sulla scogliera/);
  assert.match(prova('OUS','grilli','zsme','OGE',[['OUS','par',2],['OGE','inf',2]]),/\+3 dadi: grilli di latta/)});
test('carte: nessuna sigla usata due volte',async()=>{const {readFileSync:f}=await import('node:fs'),r=x=>f(new URL('../www/js/'+x,import.meta.url),'utf8');for(const [a,re] of[[['carte.js','carte2.js'],/^  ([a-z]\w*):\{t:/gm],[['mazzo.js','mazzo2.js'],/^  ([a-z]\w*):n=>/gm]]){const k=a.flatMap(x=>[...r(x).matchAll(re)].map(m=>m[1]));assert.deepEqual(k.filter((x,i)=>k.indexOf(x)!==i),[])}});
test('Stalingrado: i dadi delle carte',()=>{
  const prova=(n,k,at,own,L)=>{const g=F('stalingrado');g.round=5;svuota(g);g.reg[at].own=own;for(const [m,t,c] of L)E.add(g,at,m,t,c);dai(g,n,k);E.turnOrder(g);assert.equal(g.car[n]?.k,k,k);return note(g,at)};
  assert.match(prova('SGE','cantine','jcen','SGE',[['SGE','inf',3],['SST','inf',2]]),/\+4 dadi: cantina per cantina/);
  assert.match(prova('SGE','sirene','jbek','SST',[['SGE','inf',3],['SGE','ftr',1],['SST','inf',2]]),/\+3 dadi: sirene in picchiata/);
  assert.match(prova('SRO','rifugi','jbok','SRO',[['SRO','inf',2],['SVA','inf',3]]),/\+4 dadi: rifugi sotto la neve/);
  assert.match(prova('SVA','urano','jper','SRO',[['SVA','arm',2],['SRO','inf',2]]),/\+4 dadi: operazione urano/i);
  assert.match(prova('SST','cecchini','jfab','SGE',[['SST','inf',3],['SGE','inf',2]]),/\+4 dadi: occhi tra le rovine/);
  assert.match(prova('SST','angolo','jbek','SST',[['SST','inf',3],['SGE','inf',2]]),/\+4 dadi: la casa sull’angolo/)});
test('Caporetto: i dadi delle carte',()=>{
  const prova=(n,k,at,own,L)=>{const g=F('caporetto');g.round=5;svuota(g);g.reg[at].own=own;for(const [m,t,c] of L)E.add(g,at,m,t,c);dai(g,n,k);E.turnOrder(g);assert.equal(g.car[n]?.k,k,k);return note(g,at)};
  assert.match(prova('PGE','cresta','dciv','PIT',[['PGE','inf',3],['PIT','inf',2]]),/\+4 dadi: di cresta in cresta/);
  assert.match(prova('PAU','doline','didr','PAU',[['PAU','inf',2],['PTE','inf',3]]),/\+4 dadi: doline e caverne/);
  assert.match(prova('PAU','barconi','dtre','PTE',[['PAU','inf',4],['PTE','inf',2]]),/\+4 dadi: ponte di barche/);
  assert.match(prova('PIT','cpalpini','dgra','PIT',[['PIT','inf',2],['PGE','inf',3]]),/\+4 dadi: alpini sul Grappa/i);
  assert.match(prova('PTE','lancieri','dpal','PAU',[['PTE','mec',1],['PTE','inf',2],['PAU','inf',2]]),/\+3 dadi: la carica dei lancieri/);
  assert.match(prova('PTE','canneto','dsdo','PTE',[['PTE','inf',2],['PAU','inf',3]]),/\+4 dadi: marinai nel canneto/)});
test('El Alamein: i dadi delle carte',()=>{
  const prova=(n,k,at,own,L)=>{const g=F('alamein');g.round=5;svuota(g);if(own)g.reg[at].own=own;for(const [m,t,c] of L)E.add(g,at,m,t,c);dai(g,n,k);E.turnOrder(g);assert.equal(g.car[n]?.k,k,k);return note(g,at)};
  assert.match(prova('HGE','ottantotto','odab','HGE',[['HGE','art',2],['HUK','inf',3]]),/\+4 dadi: canne lunghe nella sabbia/);
  assert.match(prova('HIT','buche','okal','HIT',[['HIT','par',1],['HIT','inf',1],['HUK','inf',3]]),/\+4 dadi: buche profonde/);
  assert.match(prova('HUK','crestafort','ohal','HUK',[['HUK','inf',3],['HGE','inf',3]]),/\+4 dadi: la cresta non si lascia/);
  assert.match(prova('HAN','lunapiena','omit','HGE',[['HAN','inf',3],['HGE','inf',2]]),/\+4 dadi: baionette sotto la luna/);
  assert.doesNotMatch(prova('HAN','sminatori','omit','HGE',[['HAN','inf',3],['HGE','inf',2]]),/minati/)});
test('Sicilia: i dadi delle carte',()=>{
  const prova=(n,k,at,own,L)=>{const g=F('sicilia');g.round=4;svuota(g);if(own)g.reg[at].own=own;for(const [m,t,c] of L)E.add(g,at,m,t,c);dai(g,n,k);E.turnOrder(g);assert.equal(g.car[n]?.k,k,k);return note(g,at)};
  assert.match(prova('IGE','crinali','qtro','IGE',[['IGE','inf',2],['IUS','inf',3]]),/\+4 dadi/);assert.doesNotMatch(prova('IGE','crinali','qenn','IGE',[['IGE','inf',2],['IUS','inf',3]]),/\+4 dadi/);
  assert.match(prova('IIT','contrattaccogela','qgel','IUS',[['IIT','inf',3],['IUS','inf',3]]),/\+4 dadi/);
  assert.match(prova('IUS','palermo','qpal','IIT',[['IUS','inf',3],['IIT','inf',3]]),/\+4 dadi/);
  assert.match(prova('IUK','aliantiluna','qpri','IGE',[['IUK','inf',3],['IGE','inf',3]]),/-3 dadi: ponte di Primosole/);
  assert.doesNotMatch(prova('IUS','mulisalita','qetn','IGE',[['IUS','inf',3],['IGE','inf',2]]),/pendici/)});
test('Falkland: i dadi delle carte',()=>{
  const prova=(n,k,at,own,L)=>{const g=F('falkland');g.round=5;svuota(g);if(own)g.reg[at].own=own;for(const [m,t,c] of L)E.add(g,at,m,t,c);dai(g,n,k);E.turnOrder(g);assert.equal(g.car[n]?.k,k,k);return note(g,at)};
  assert.match(prova('FAR','roccia','wlon','FAR',[['FAR','inf',2],['FBR','inf',3]]),/\+4 dadi: buche tra le rocce/);
  assert.match(prova('FAV','pelodacqua','rsou',null,[['FAV','tac',2],['FFL','dd',2]]),/\+4 dadi: un metro sopra le onde/);
  assert.match(prova('FFL','trampolino','rnea',null,[['FFL','cv',1],['FAV','tac',2]]),/\+4 dadi: il ponte inclinato/);
  assert.match(prova('FBR','baionette','whar','FAR',[['FBR','inf',3],['FAR','inf',2]]),/\+4 dadi: colline di notte/);
  const g=F('falkland');dai(g,'FFL','stagnola');E.turnOrder(g);assert.equal(g.sp.mis,3);const h=F('falkland');dai(h,'FAV','ultimomissile');E.turnOrder(h);assert.equal(h.sp.mis,5)});
