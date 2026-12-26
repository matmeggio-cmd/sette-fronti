// Trofei di fine partita: nascono da come ognuno ha giocato e da come ha trattato gli altri.
// Chi ospita tiene i conti in g.sta, che non esce mai verso gli altri schermi: si scopre tutto alla cerimonia.
import {NAT,R,U,RES} from './data.js';
export const conto=(g,n,k,v=1)=>{if(!g?.nat||!Object.hasOwn(g.nat,n)||!v)return;const S=g.sta=g.sta||{},q=S[n]=S[n]||{};q[k]=(q[k]||0)+v};
const S_=n=>NAT[n].s,altro=q=>q==='AX'?'AL':'AX';
// quota media di colpi per dado con i dadi colorati, misurata su partite simulate
const COL=.39;
// un lancio: q tira. Meriti e fortuna vanno a chi comanda quello schieramento
export function lancio(g,e,capo){const n=capo[e.q];if(e.type!=='roll'||!n)return;const L=e.roll;if(e.stage!=='gar'){conto(g,n,'dadi',L.length);
    conto(g,n,'colpi',e.d6?L.filter(r=>r.h).length:(e.hits||[]).length);conto(g,n,'attesi',e.d6?L.reduce((s,r)=>s+Math.min(6,Math.max(0,r.v??2))/6,0):L.length*COL)}
  for(const h of e.hits||[])if(h.k){conto(g,n,'elim');const k=U[h.t]?.k;if(k==='N')conto(g,n,'navi');if(k==='A')conto(g,n,'aerei')}}
// fine di una battaglia: conquiste, difese riuscite, alleati soccorsi. squadre: nazioni in campo per parte
export function battaglia(g,b,was,squadre,umana){const c=b.captured;if(b.type==='sea'||b.type==='land')for(const q of['AX','AL'])for(const n of squadre[q])if(umana(n)){conto(g,n,'scontri');if(squadre[q].some(m=>m!==n))conto(g,n,'fianco');
    if(q!==b.att&&b.type==='land'&&!c&&was!=='NEU'&&was&&S_(was)===q){conto(g,n,'difese');if(was!==n)conto(g,n,'scudo')}}
  if(c&&umana(c)){conto(g,c,'prese');if(R[b.reg].cap||R[b.reg].vc)conto(g,c,'citta')}}
export const vincitore=(b,resto)=>b.captured?b.att:b.type==='sea'?(resto('AX')&&resto('AL')?null:resto('AX')?'AX':resto('AL')?'AL':null):resto(altro(b.att))||!resto(b.att)?altro(b.att):null;
// ---------- premi ----------
// id: [nome, valore, minimo, motivo, colore]. Vince chi ha il valore più alto, da solo.
const m1=(v,a,b)=>v===1?a:b;
export const TRO={
  rullo:['Rullo compressore',s=>s.prese,3,s=>`Ha conquistato ${s.prese} territori.`,'#c42d22'],
  turista:['Turista di lusso',s=>s.citta,2,s=>`Ha visitato ${s.citta} grandi città, senza prenotare.`,'#1f7a8c'],
  muro:['Citofonare altrove',s=>s.difese,2,s=>`Ha respinto ${s.difese} attacchi.`,'#8a5a2b'],
  fortuna:['Dadi truccati',s=>s.colpi-s.attesi,4,s=>`Ha messo a segno ${Math.round(s.colpi-s.attesi)} colpi più del previsto. Controllate le maniche.`,'#2f8a4a'],
  nuvola:['Nuvoletta personale',s=>s.attesi-s.colpi,4,s=>`I dadi sono in debito di ${Math.round(s.attesi-s.colpi)} colpi.`,'#5b7a99'],
  calcolo:['Contabile distratto',s=>s.perse,15,s=>`Ha perso per strada ${s.perse} unità.`,'#7a5a86'],
  tirchio:['Braccino corto',s=>s.resti,15,s=>`Ha finito la guerra con ${s.resti} risorse sotto il materasso.`,'#b07a12'],
  catena:['Catena di montaggio',s=>s.fatte,20,s=>`Ha costruito ${s.fatte} unità.`,'#51645c'],
  lumaca:['Lumaca da combattimento',s=>s.scelte?s.tempo/s.scelte:0,40,s=>`In media ${Math.round(s.tempo/s.scelte)} secondi per ogni decisione.`,'#6d8a2f',1.35],
  razzo:['Prima agisco, poi penso',s=>s.scelte>3?1000/(2+s.tempo/s.scelte):0,12,s=>`In media ${Math.max(2,Math.round(s.tempo/s.scelte))} secondi per ogni decisione.`,'#d9772f',1.35],
  divano:['Generale da divano',s=>s.piani>1?20-s.ordini/s.piani:0,15.5,s=>`Meno ordini di tutti: ${s.ordini} in tutta la guerra.`,'#8c4a5e'],
  vulcano:['Vulcano di idee',s=>s.piani?s.ordini/s.piani:0,5,s=>`Più ordini di tutti: ${s.ordini} in tutta la guerra.`,'#b5482a'],
  treno:['Capostazione',s=>s.treni,4,s=>`${s.treni} tradotte partite in orario.`,'#3d5a80'],
  vasca:['Battaglia nella vasca',s=>s.navi,4,s=>`Ha affondato ${s.navi} navi.`,'#2b6c8f'],
  asso:['Asso dei cieli',s=>s.aerei,4,s=>`Ha abbattuto ${s.aerei} aerei.`,'#4a86b8'],
  genio:['Scienziato pazzo',s=>s.scoperte,2,s=>`${s.scoperte} scoperte, e il laboratorio è ancora in piedi.`,'#5a4a9c'],
  traditore:['Coltellino svizzero',s=>s.traditi,1,s=>`Ha tradito ${m1(s.traditi,'un patto','più di un patto')}. Sempre con il sorriso.`,'#9c1f3a'],
  schiena:['Schiena da pugnalare',s=>s.subiti,1,()=>'Si fidava. Ha imparato.','#7b6a58'],
  parola:['Parola d’onore',s=>s.fede,1,()=>'Ha stretto un patto segreto e lo ha rispettato fino in fondo.','#2f74c0'],
  corte:['Rubrica piena',s=>s.proposte,2,s=>`Ha proposto ${s.proposte} tregue segrete.`,'#a0527a'],
  radio:['Radio sempre accesa',s=>s.parole,5,s=>`${s.parole} messaggi agli alleati.`,'#a8743b'],
  angelo:['Angelo custode',s=>(s.scudo||0)*2+(s.fianco||0),3,s=>s.scudo?`Ha difeso la terra degli alleati ${m1(s.scudo,'una volta',s.scudo+' volte')}.`:`Ha combattuto ${s.fianco} volte accanto agli alleati.`,'#c9973a'],
  sfera:['Palla di vetro',s=>s.giusti,2,s=>`Ha indovinato ${s.giusti} pronostici su ${s.giusti+s.sbagliati}.`,'#6a4fa3'],
  meteo:['Previsioni del tempo',s=>s.sbagliati,2,s=>`Ha sbagliato ${s.sbagliati} pronostici su ${s.giusti+s.sbagliati}.`,'#7f95a8'],
  ortolano:['Ortolano scatenato',s=>s.r_pomodoro,3,s=>`Ha lanciato ${s.r_pomodoro} pomodori.`,'#c8402f'],
  insalata:['Insalata mista',s=>s.a_pomodoro,3,s=>`Ha ricevuto ${s.a_pomodoro} pomodori in faccia.`,'#4f8c3c'],
  idolo:['Idolo delle folle',s=>(s.a_applauso||0)+(s.a_rosa||0),3,s=>`${s.a_applauso+s.a_rosa} tra applausi e rose.`,'#d1577a'],
  cuore:['Cuore tenero',s=>s.r_rosa,2,s=>`Ha regalato ${s.r_rosa} rose. In guerra.`,'#c4486c'],
  mano:['Asso nella manica',s=>s.carte,3,s=>`Ha giocato ${s.carte} carte. Nessuno le ha viste arrivare.`,'#3f7f8c'],
  sveglia:['Sveglia umana',s=>s.r_clessidra,2,s=>`Ha messo fretta agli altri ${s.r_clessidra} volte.`,'#b8860b'],
  muto:['Pesce in barile',s=>s.voci?0:1,1,()=>'Non un messaggio, non un gesto. Cosa stava tramando?','#5a7684'],
  fondo:['Fino in fondo',()=>0,1,()=>'C’era all’inizio e c’era alla fine. Non è da tutti.','#6b7a75']};
const VOCI=['prese','citta','difese','scudo','fianco','scontri','colpi','dadi','attesi','elim','navi','aerei','fatte','tempo','scelte','ordini','piani','treni','carte','proposte','parole','giusti','sbagliati','r_pomodoro','a_pomodoro','r_rosa','a_rosa','r_applauso','a_applauso','r_clessidra','a_clessidra','r_altro'];
// conti di un giocatore: somma delle sue nazioni
export function riassunto(g,ns){const s={};for(const k of VOCI)s[k]=ns.reduce((a,n)=>a+(g.sta?.[n]?.[k]||0),0);const T=f=>ns.reduce((a,n)=>a+(f(n)||0),0);
  s.perse=T(n=>g.loss?.[n]);s.resti=T(n=>RES.reduce((a,r)=>a+(g.nat[n][r]||0),0));s.scoperte=T(n=>g.tech?.[n]?.length);s.traditi=(g.trad||[]).filter(t=>ns.includes(t.n)).length;s.subiti=(g.trad||[]).filter(t=>ns.includes(t.v)).length;s.fede=T(n=>g.dip?.fe?.[n]);
  s.voci=s.parole+s.r_pomodoro+s.r_rosa+s.r_applauso+s.r_clessidra+s.r_altro+s.proposte;return s}
// L: [{id,p:nome,ns:[nazioni]}]. A ognuno da 1 a 3 trofei; ogni trofeo ha un solo vincitore
export function assegna(g,L,max=3){const T=L.map(x=>({...x,s:riassunto(g,x.ns),v:[]})),C=[],chiasso=T.some(x=>x.s.voci>3);
  for(const id in TRO){const [,f,min,,,gap=1]=TRO[id];if(id==='fondo'||(id==='muto'&&!chiasso))continue;const l=T.map(x=>[x,+f(x.s)||0]).sort((a,b)=>b[1]-a[1]);if(l[0][1]<min||(l[1]&&l[0][1]<=l[1][1]*gap))continue;
    // più il distacco è netto e più il gesto è raro, più il trofeo pesa
    C.push({id,x:l[0][0],w:(l[0][1]-(l[1]?.[1]||0))/l[0][1]+Math.min(1,l[0][1]/min-1)*.5+(/^(traditore|schiena|insalata|ortolano|parola|idolo|cuore|sfera)$/.test(id)?.8:0)})}
  C.sort((a,b)=>b.w-a.w);for(let k=1;k<=max;k++)for(const x of T)if(x.v.length<k){const c=C.find(c=>c.x===x&&!x.v.some(v=>v.k===c.id));if(c)x.v.push({k:c.id,t:TRO[c.id][3](x.s)})}
  // chi resta a mani vuote: basta primeggiare in qualcosa, anche con numeri più piccoli
  for(const x of T)if(!x.v.length){const presi=T.flatMap(y=>y.v.map(v=>v.k));let m=null;for(const id in TRO){if(presi.includes(id)||id==='fondo'||id==='muto')continue;const [,f,min,,,gap=1]=TRO[id],a=+f(x.s)||0,z=Math.max(0,...T.filter(y=>y!==x).map(y=>+f(y.s)||0));if(a<Math.max(Math.min(2,min),min*.5)||a<=z*gap)continue;const w=(a-z)/a;if(!m||w>m.w)m={id,w}}if(m)x.v.push({k:m.id,t:TRO[m.id][3](x.s)})}
  for(const x of T)if(!x.v.length)x.v.push({k:'fondo',t:TRO.fondo[3]()});return T.map(({id,p,ns,v})=>({id,p,ns,v}))}
// ---------- disegni: una coppa smaltata, simbolo diverso per ogni trofeo ----------
const i='#13211f',o='#f4e9cf',P=(d,f=o,x='')=>`<path d="${d}" fill="${f}" stroke="${i}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round" ${x}/>`,L=(d,c=o,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,O=(x,y,r,f=o)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${i}" stroke-width="2.200"/>`,D=(x,y,r=1.8,f=i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const pom=(x,y,r)=>O(x,y,r,'#e0503a')+P(`M${x-6} ${y-r+2}L${x} ${y-r+5}L${x+6} ${y-r+2}L${x+2} ${y-r-1}L${x} ${y-r-5}L${x-2} ${y-r-1}Z`,'#5f9a43');
const SIM={
  rullo:P('M20 46H34V36H44L48 46V52H20Z')+O(26,54,8,'#e0b23c')+O(45,55,6,'#e0b23c'),turista:P('M20 34H46V58H20Z','#d9a066')+L('M27 34V28H39V34',i,2.6)+P('M25 41H33V47H25Z','#fff')+P('M35 48L42 46L43 52L36 54Z','#e0503a'),
  muro:P('M18 34H48V58H18Z','#c56a45')+L('M18 42H48M18 50H48M28 34V42M39 34V42M23 42V50M34 42V50M44 42V50M28 50V58M39 50V58',i,2),fortuna:P('M22 38L36 32L46 40L32 47Z','#fff')+P('M22 38L32 47V61L21 51Z')+P('M46 40L32 47V61L45 53Z','#e2d3ac')+D(34,39.500,2)+D(26,48)+D(28,54)+D(36,53)+D(41,47),
  nuvola:P('M22 46C15 46 16 36 23 37C24 28 37 27 39 35C48 33 51 45 43 46Z','#fff')+L('M24 51L22 57M33 51L31 57M42 51L40 57','#bfe0ef',3),calcolo:P('M21 30H45V60H21Z')+P('M25 34H41V40H25Z','#9fc3a4')+[26,33,40].map(x=>D(x,46,2)+D(x,53,2)).join('')+L('M47 28L18 62','#e0503a',3),
  tirchio:P('M27 36C15 46 17 61 33 61C49 61 51 46 39 36Z','#d9b45a')+P('M25 29H41L38 36H28Z','#d9b45a')+L('M27 36H39',i,2.600)+L('M37 45C31 42 28 46 33 48.500C38 51 35 55 29 52.500',i,2.400),catena:P('M18 58V42L27 47V42L36 47V31H45V58Z','#d8dfd9')+P('M23 51H28V58H23ZM33 51H38V58H33Z','#e0b23c'),
  lumaca:P('M16 58C16 50 24 54 28 56H44C49 56 48 47 45 44L49 38M45 44L43 37','#e7c98f')+O(30,46,11,'#b9743f')+L('M30 46C33 43 35 48 31 50C25 52 23 43 29 40',i,2.200),razzo:P('M33 26C42 33 42 45 38 52H28C24 45 24 33 33 26Z','#fff')+O(33,39,4,'#7fb6d6')+P('M28 45L20 54L28 53ZM38 45L46 54L38 53Z','#e0503a')+P('M29 53L33 63L37 53Z','#f3c23c'),
  divano:P('M22 46V36Q22 32 26 32H40Q44 32 44 36V46Z','#e39a8a')+P('M16 43Q22 40 23 47H43Q44 40 50 43V57H16Z','#e39a8a')+L('M20 57V61M46 57V61',i,3),vulcano:P('M17 60L28 38H38L49 60Z','#9c7a5c')+P('M28 38H38L41 46L36 43L33 50L30 44L26 46Z','#f08a3c')+L('M33 32V25M26 33L21 28M40 33L45 28','#f3c23c',3),
  treno:P('M19 36H34V30H46V52H19Z','#d9574a')+P('M37 34H43V40H37Z','#fff')+P('M23 28H29V36H23Z')+O(26,55,5)+O(40,55,5),vasca:P('M17 45H49Q49 60 40 60H26Q17 60 17 45Z','#fff')+P('M24 45L27 38H39L42 45Z','#8795a0')+L('M33 38V31H39',i,2.600)+L('M46 45V32Q46 28 42 30',i,2.400),
  asso:P('M33 27L37 41L51 48V52L37 49L36 56L40 60H26L30 56L29 49L15 52V48L29 41Z','#fff'),genio:P('M28 29H38V40L47 57Q48 61 44 61H22Q18 61 19 57L28 40Z','#fff')+P('M25 49H41L46 58Q46 60 43 60H23Q20 60 20 58Z','#8fcf5a')+D(29,54,2.200,'#fff')+D(37,56,1.800,'#fff')+L('M26 29H40',i,3),
  traditore:P('M31 25H35L38 47H28Z','#dfe6ea')+P('M23 46H43V51H23Z','#e0b23c')+P('M30 51H36V62H30Z','#8a4a2f'),schiena:P('M33 35C20 24 11 41 33 59C55 41 46 24 33 35Z','#e0607a')+P('M44 23L48 27L36 42L33 39Z','#dfe6ea')+L('M40 25L47 32',i,3.200),
  parola:P('M15 41L25 36L33 40L41 36L51 41V52L42 56L33 52L24 56L15 52Z','#eec39a')+L('M28 44L37 51M33 40L40 46',i,2.400),corte:P('M17 34H49V56H17Z','#fff')+L('M17 34L33 47L49 34',i,2.600)+P('M33 45C29 41 25 47 33 53C41 47 37 41 33 45Z','#e0607a'),
  radio:P('M17 39H49V60H17Z','#c58a4a')+O(27,50,6.500)+P('M37 44H45V48H37Z','#f3c23c')+D(39,54)+D(44,54)+L('M42 39L48 26',i,2.600),angelo:P('M27 43C15 35 12 45 18 50C21 54 26 52 28 50ZM39 43C51 35 54 45 48 50C45 54 40 52 38 50Z','#fff')+P('M25 38H41V48Q40 57 33 61Q26 57 25 48Z','#f3c23c')+'<ellipse cx="33" cy="30" rx="8" ry="3" fill="none" stroke="#f3c23c" stroke-width="3"/>',
  sfera:O(33,42,13,'#c9b8f2')+P('M22 56H44L47 62H19Z','#8a5a2b')+L('M26 40Q28 34 33 33','#fff',3)+D(37,46,2.200,'#fff'),meteo:O(26,37,8,'#f3c23c')+P('M25 53C18 53 19 44 26 45C28 37 40 38 40 45C48 44 49 53 43 53Z','#fff')+P('M34 52L28 61H33L31 66L39 57H34L37 52Z','#f3c23c'),
  ortolano:pom(27,48,9)+pom(41,48,8)+pom(34,38,8),insalata:P('M16 45H50Q49 61 33 61Q17 61 16 45Z','#fff')+P('M18 45Q18 35 26 38Q30 29 36 37Q46 33 48 45Z','#7fb84f')+O(28,41,4,'#e0503a')+O(39,41,4,'#e0503a'),
  idolo:P('M33 26L38 38L51 39L41 47L44 60L33 53L22 60L25 47L15 39L28 38Z','#f3c23c'),cuore:P('M33 60C10 43 21 27 33 38C45 27 56 43 33 60Z','#ef7f9a')+L('M23 42Q23 37 27 36','#fff',2.600),
  mano:P('M20 36L33 31L42 55L29 60Z','#e2d3ac')+P('M30 30H46V56H30Z','#fff')+P('M38 36C33 42 32 45 35 47C36 48 37 47 38 46C39 47 40 48 41 47C44 45 43 42 38 36ZM36.500 51H39.500L38 45Z','#e0503a'),
  sveglia:O(33,46,13,'#fff')+L('M33 38V46L39 50',i,2.800)+P('M19 36L27 29L30 32L21 40ZM47 36L39 29L36 32L45 40Z','#e0503a'),muto:P('M17 46Q28 33 42 44L50 37V56L42 49Q28 60 17 46Z','#8fc3d6')+D(25,45,2.200)+L('M20 49L24 51M20 51L24 49',i,1.800),
  fondo:L('M23 27V62',i,3.200)+P('M23 29L47 33L42 40L47 47L23 45Z','#f4e9cf')};
export const coppa=k=>{const c=TRO[k]?.[4]||'#51645c';return`<svg class="trf" viewBox="0 0 66 92" aria-hidden="true"><path d="M10 26H4V38Q4 50 16 52M56 26H62V38Q62 50 50 52" fill="none" stroke="${i}" stroke-width="7.500"/><path d="M10 26H4V38Q4 50 16 52M56 26H62V38Q62 50 50 52" fill="none" stroke="#e0b23c" stroke-width="3.600"/><path d="M27 66H39V77H27Z" fill="#c4942a" stroke="${i}" stroke-width="2.400"/><path d="M17 76H49V88H17Z" fill="#5b3a22" stroke="${i}" stroke-width="2.400"/><path d="M25 80H41V84H25Z" fill="#e0b23c"/><path d="M8 18H58V42Q58 69 33 69Q8 69 8 42Z" fill="${c}" stroke="${i}" stroke-width="2.600"/><path d="M6 12H60V21H6Z" fill="#e0b23c" stroke="${i}" stroke-width="2.400"/><path d="M13 26V42Q14 56 23 62" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>${SIM[k]||''}</svg>`};
// una scheda per trofeo; f: disegna il ritratto di una nazione, pulito: ripulisce un nome
export const carta=v=>TRO[v.k]?`<div class="tro">${coppa(v.k)}<div><b>${TRO[v.k][0]}</b><span>${v.t}</span></div></div>`:'';
export const palco=(x,f)=>`<section class="plc"><header>${x.ns.slice(0,3).map(f).join('')}<h2 translate="no">${x.p}</h2></header><div class="trs">${x.v.map(carta).join('')}</div></section>`;
// dai messaggi di un altro dispositivo si accettano solo trofei e nazioni conosciuti
export const puliti=L=>(Array.isArray(L)?L:[]).slice(0,12).map(x=>({id:x?.id,p:String(x?.p??'').slice(0,40),ns:(Array.isArray(x?.ns)?x.ns:[]).filter(n=>NAT[n]),v:(Array.isArray(x?.v)?x.v:[]).filter(v=>Object.hasOwn(TRO,v?.k)).slice(0,3).map(v=>({k:v.k,t:String(v.t).slice(0,160)}))})).filter(x=>x.ns.length&&x.v.length);
