// Regole speciali dei teatri: vantaggi nazionali descritti in teatri.js e regole proprie di ogni scenario. Le chiama il motore.
import {R,IDS,NAT,RES,U,na,rg,uq,Up,SIDE,ORDER,TH,MAP} from './data.js';import * as E from './engine.js';import {SCEN,has} from './modes.js';import {DOTI} from './teatri.js';import {PACCHI} from './pacchi.js';
// Regole dei pacchi: la guerra in corso fornisce solo i ganci che le servono (elenco e significato in docs/PACCHI.md)
const RP={};export const pk=()=>{const q=PACCHI[MAP.th];return q?RP[MAP.th]??=q.regole({R,IDS,NAT,RES,U,ORDER,MAP,SIDE,E,na,rg,uq,Up,has,al,calma,nemici,scen:S,lontano:(mete,i)=>lontanoDa(mete,i)}):null};
const LD={};const lontanoDa=(mete,i)=>{const h=MAP.th+mete.join();if(!LD[h]){const d=LD[h]={},c=[...mete];for(const x of c)d[x]=0;while(c.length){const x=c.shift();for(const j of R[x].adj)if(!R[j].sea&&d[j]==null){d[j]=d[x]+1;c.push(j)}}}return LD[h][i]??9};
const S=g=>SCEN[g.cfg.scen],al=(g,n)=>!!g.nat[n]?.alive;
export const SENT=['lpan','lbol','cstu','ccon'],BATT=['zche','zdea','zhav'];
// ordini in meno nel primo round per chi viene sorpreso
// ordini in più nei primi 3 round per chi si ritira da Caporetto (negativi: si sottraggono)
const RITIRATA={PIT:-2,PTE:-2};
const COLTI={OGE:5,SGE:5,SRO:6};export const sorpresa=(g,n)=>g.round===1&&COLTI[n]||(g.round<4&&RITIRATA[n]||0)||pk()?.ordini?.(g,n)||0;
// ---------- Stalingrado: la sacca ----------
// Basi da cui arrivano i rifornimenti dell'Asse e aeroporti del ponte aereo (dentro la sacca, fuori)
export const BASI=['jtat','jmor','jkot'],PISTE=[['jpit','jgum'],['jtat','jmor']],MAXG=3;
const memoS=new Map();
const collegati=f=>{const s=new Set(BASI.filter(f)),q=[...s];while(q.length)for(const j of R[q.pop()].adj)if(!s.has(j)&&f(j)){s.add(j);q.push(j)}return s};
const asse=g=>IDS.map(i=>g.reg[i].own!=='NEU'&&E.side(g.reg[i].own)==='AX'?1:0).join('');
const stacco=k=>{let v=memoS.get(k);if(!v){if(memoS.size>4000)memoS.clear();const p=new Map(IDS.map((i,j)=>[i,k[j]==='1'])),c=collegati(i=>p.get(i));memoS.set(k,v=new Set(IDS.filter(i=>p.get(i)&&!c.has(i))))}return v};
// territori dell'Asse senza collegamento via terra con una base
export const sacca=g=>MAP.th==='st'?stacco(asse(g)):null;
export const chiuso=(g,i)=>MAP.th==='st'?stacco(asse(g)).has(i):!!pk()?.chiuso?.(g,i);
export const ponteAereo=g=>{const s=sacca(g);return!!s?.size&&al(g,'SGE')&&PISTE[0].some(i=>s.has(i))&&PISTE[1].some(i=>calma(g,i,'AX')&&!s.has(i))};
// dadi in meno per chi difende un territorio chiuso: 1 per ogni round di accerchiamento, uno solo se il ponte aereo funziona
export const fame=(g,i)=>chiuso(g,i)?Math.min(ponteAereo(g)?1:MAXG,g.sp?.sac?.[i]||0):0;
// città che la Germania non deve svuotare: quota della forza nemica vicina che l'IA trattiene
// unità che l'IA lascia comunque in un territorio lontano dal fronte
export const guarnigione=(g,n,i)=>pk()?.guarnigione?.(g,n,i)||0;
// flotta dei pacchetti: da dove imbarcare, che cosa raggiungere e quanto rischiare in mare. Senza questo campo l'IA aspetta il mare libero
export const sbarchi=(g,n)=>pk()?.sbarchi?.(g,n)||null;
export const presidio=(n,i)=>pk()?.presidio?.(n,i)||MAP.th==='st'&&(n==='SGE'?{jcen:.85,jfab:.85,jkal:.5}[i]:0)||0;
// quanto cambia la sacca se un territorio passa di mano: aiuta l'IA a chiudere e a riaprire l'accerchiamento
export const pregio=(g,i)=>{if(pk())return pk().pregio?.(g,i)||0;if(MAP.th==='al'||MAP.th==='si')return strada(g,i);if(MAP.th!=='st')return 0;const k=asse(g),j=IDS.indexOf(i),h=k.slice(0,j)+(k[j]==='1'?'0':'1')+k.slice(j+1);return Math.min(40,Math.abs(stacco(h).size-stacco(k).size)*5)};
// ---------- Caporetto e il Piave ----------
// zone lungo il Piave (ovest, est) e tutte le terre della riva ovest
const RIVA={O:['dgra','dmtb','dtre','dsdo'],E:['dvit','dcon','dmot','dgru']},OVEST=new Set([...RIVA.O,'dfel','dasi','dbas','dcas','dvic','dven','dpad']),VARCO=['dcap','dbai','dgem'];
export const FIUME=3;
export const riva=i=>MAP.th==='cp'&&(RIVA.O.includes(i)||RIVA.E.includes(i));
// chi attacca passa il fiume se il suo schieramento non ha già un territorio confinante sulla stessa riva
export const guado=(g,i,q)=>riva(i)&&!g.landed?.[i]&&!R[i].adj.some(j=>!R[j].sea&&OVEST.has(j)===OVEST.has(i)&&g.reg[j].own!=='NEU'&&E.side(g.reg[j].own)===q);
const varco=(g,i)=>MAP.th==='cp'&&g.round===1&&VARCO.includes(i);
// quanto pesa la regola nella stima dell'IA, in forza del difensore
export const peso=(g,n,i)=>pk()?pk().peso?.(g,n,i)||0:MAP.th==='si'?(aspro(i)?4:0):MAP.th==='al'?(minato(i)&&genio(g,i,E.side(n))<2?4:0):MAP.th!=='cp'?0:(guado(g,i,E.side(n))?4:0)-(n==='PGE'&&varco(g,i)?4:0);
const calma=(g,i,q)=>g.reg[i].own!=='NEU'&&E.side(g.reg[i].own)===q&&!E.embattled(g,i);
// ---------- Falkland/Malvine ----------
// basi lontane dalle isole: nessuno può sbarcarci né bombardarle
export const RETRO=['wcom','wsju','wgal','wgra','wasc'],MISSILI=4;
export const LONTANE=['qtun','qmlt','qvil','qreg']; // Sicilia: retrovie che nessuno può attaccare
export const fuoriTiro=(g,n,i)=>pk()?!!pk().fuoriTiro?.(g,n,i):(MAP.th==='fa'&&RETRO.includes(i)||MAP.th==='si'&&LONTANE.includes(i))&&g.reg[i].own!=='NEU'&&E.side(g.reg[i].own)!==E.side(n);
// blocco navale: navi britanniche davanti a Stanley e nessuna nave argentina
export const blocco=g=>{if(MAP.th!=='fa')return false;const c=q=>ORDER.reduce((s,n)=>s+(E.side(n)===q?E.cnt(E.units(g,'rest',n),'N'):0),0);return c('AL')>0&&!c('AX')};
// i jet dell'aviazione tornano sempre sulla costa: le piste delle isole sono troppo corte
export const pista=(n,i)=>pk()?pk().pista?.(n,i)??true:MAP.th!=='fa'||n!=='FAV'||RETRO.includes(i);
// rifornimento in volo: gli aerei delle basi lontane arrivano una regione più in là
export const serbatoi=n=>pk()?pk().volo?.(n)||0:MAP.th==='fa'&&(n==='FAV'||n==='FFL')?1:0;
export const missili=g=>MAP.th==='fa'?g.sp?.mis||0:0;
const lanciatori=(b,n)=>b.B.AX.some(x=>x.n===n&&(x.t==='ftr'||x.t==='tac')),nemici=(b,q,k)=>b.B[q].filter(x=>U[x.t].k===k).length;
// ---------- El Alamein ----------
// zone minate davanti alle due linee; l'Asse riceve metà petrolio nei round pari
export const MINE=['omit','oshe','oqtr','okal','otel','oruw','onay','omun','ohim'],MINATO=3;
export const minato=i=>MAP.th==='al'&&MINE.includes(i);
export const magra=(g,n)=>pk()?!!pk().magra?.(g,n):MAP.th==='al'&&g.round%2===0&&NAT[n].s==='AX';
export const asciutti=(g,n)=>MAP.th==='al'&&NAT[n].s==='AX'&&al(g,n)&&g.nat[n].oil<1;
// con gli obiettivi l'IA segue la strada verso Alessandria, oppure verso El Daba e Fuka
const TAPPE={al:{AX:['oale'],AL:['odab','ofuk']},si:{AX:[],AL:['qmes']}},passi={};
const lontano=(q,i)=>{const h=MAP.th+q;if(!passi[h]){const d=passi[h]={},c=[...TAPPE[MAP.th][q]];for(const x of c)d[x]=0;while(c.length){const x=c.shift();for(const j of R[x].adj)if(!R[j].sea&&d[j]==null){d[j]=d[x]+1;c.push(j)}}}return passi[h][i]??9};
const strada=(g,i)=>{if(g.cfg.victory!=='cap'||R[i].sea||g.reg[i].own==='NEU')return 0;const q=E.foe(E.side(g.reg[i].own)),d=lontano(q,i);return d?Math.max(0,PESO[MAP.th][q]*(7-d)):PESO[MAP.th][q]*10};
const PESO={al:{AX:3,AL:1},si:{AX:0,AL:2}};
// rinforzi verso la zona più vicina all'obiettivo; chi perde a tempo scaduto rischia di più quando il tempo stringe
export const verso=(g,n,i)=>pk()?pk().verso?.(g,n,i)||0:(MAP.th==='al'||MAP.th==='si'&&E.side(n)==='AL')&&g.cfg.victory==='cap'?Math.max(0,7-lontano(E.side(n),i))*VERSO:0;
// neutrali che l’IA può invadere: di solito nessuno
export const preda=(g,n,i)=>!!pk()?.preda?.(g,n,i);
export const foga=(g,n,i)=>pk()?pk().foga?.(g,n,i)||1:MAP.th==='si'?(g.cfg.victory==='cap'&&E.side(n)==='AL'&&g.round>4&&lontano('AL',i)<2?FOGA:1):MAP.th==='al'&&g.cfg.victory==='cap'&&E.side(n)==='AX'&&lontano('AX',i)<4?(g.round>5?FOGA:.9):1;
const VERSO=2,FOGA=.6;
// artiglierie con cui uno schieramento può aprire la strada: nella zona e in quelle accanto
const genio=(g,i,q)=>[i,...R[i].adj].reduce((s,j)=>s+ORDER.reduce((a,n)=>a+(E.side(n)===q?g.reg[j].u[n]?.art||0:0),0),0);
// ---------- Sicilia ----------
// due posizioni difficili da attaccare; porte di Messina per la corsa tra americani e inglesi
const ASPRE={qetn:'pendici dell’Etna',qpri:'ponte di Primosole'},SALITA=3;export const PORTE=['qmil','qtao'];
export const aspro=i=>MAP.th==='si'&&ASPRE[i]||null;
// traghetti da Messina alla Calabria: posti per nazione a round, primo round, unità salvate che accorciano la battaglia di un round
export const POSTI=3,DAL=5,QUOTA=6;
export const salvi=g=>MAP.th==='si'?g.sp?.sal||0:0;
export const sconto=g=>Math.min(2,Math.floor(salvi(g)/QUOTA));
const naviIn=(g,i,q)=>ORDER.reduce((s,n)=>s+(E.side(n)===q?E.cnt(E.units(g,i,n),'N'):0),0);
export const strettoChiuso=g=>naviIn(g,'qstr','AL')>0&&!naviIn(g,'qstr','AX');
export const traghetto=(g,n,i,j)=>MAP.th==='si'&&i==='qmes'&&j==='qvil'&&NAT[n].s==='AX'&&g.round>=DAL&&!strettoChiuso(g);
// posti ancora liberi per una nazione, contando gli ordini già dati
export const posti=(g,n)=>POSTI-(g.nat[n].orders||[]).reduce((s,o)=>s+(o.from==='qmes'&&o.to==='qvil'&&o.k==='L'?E.cnt(o.u):0),0);
// chi sbarca in Calabria è in salvo: esce dalla battaglia
export function inSalvo(g,n,u){let k=0;for(const t in u){E.add(g,'qvil',n,t,-u[t]);k+=u[t]}const a=sconto(g);g.sp.sal=salvi(g)+k;E.log(g,`Unità dell’Asse in salvo oltre lo stretto: ${g.sp.sal}.`,'qvil');if(sconto(g)>a)E.log(g,`Gli Alleati hanno meno tempo: la battaglia finisce al round ${S(g).max-sconto(g)}.`,'qmes')}
function corsa(g,i,n){const p=g.sp;if(PORTE.includes(i)&&!p.por){p.por=n;E.add(g,i,n,'arm',2);E.log(g,`Corsa a Messina: in testa ${na(n)}. 2 corazzati ${rg(i,'a')}.`,i)}
  if(i==='qmes'&&!p.mes){p.mes=n;for(const r of RES)g.nat[n][r]+=4;g.nat[n].medals+=3;E.log(g,`Corsa a Messina: vince ${na(n)}. 4 risorse di ogni tipo e 3 medaglie.`,i)}}
// ---------- inverno ----------
export const freddo=i=>{if(pk()?.freddo)return !!pk().freddo(i);const v=TH().inv;return!!v&&!R[i].sea&&(!v.w||v.w.includes(R[i].w))&&(!v.nor||R[i].cl==='nor')&&!(v.not||[]).includes(i)};
export const gelo=g=>{const v=TH().inv;return v&&v.who.some(n=>al(g,n))?E.side(v.who[0]):null}; // schieramento a suo agio nel gelo
// ---------- inizio partita e inizio round ----------
export function start(g){const q=pk();if(q){g.sp={cr:{},...q.inizio?.(g)};return}if(MAP.th==='st')g.sp={cr:{jfab:[5,1],jcen:[5,1]},sac:{}};else if(MAP.th==='cp')g.sp={cr:{dgor:[4,1],dbai:[4,1],dmon:[4,1]}};else if(MAP.th==='fa')g.sp={cr:{wsta:[2,1],wgoo:[2,1]},mis:MISSILI};else if(MAP.th==='al')g.sp={cr:{oshe:[4,1],oruw:[4,1],otel:[3,1]}};else if(MAP.th==='si')g.sp={cr:{},sal:0};else if(MAP.th==='no')g.sp={cr:{zsme:[2,1],zpeg:[2,1]}};else if(MAP.th==='gf')g.sp={def:{v:5,AX:0,AL:0,c:0}};else if(MAP.th!=='ww')g.sp={}}
export const oltremare=(g,n)=>{const x=S(g).inc?.[n],z=pk()?.oltremare?.(g,n);if(z!==undefined&&z!==null)return z;if(!x||!x.r.some(i=>calma(g,i,E.side(n))))return null;return n==='FAR'&&blocco(g)?x.v.map(v=>v>>1):x.v};
export function round(g){const s=S(g),k=MAP.th;pk()?.round?.(g);
  if(has(g,'adv'))for(const n of ORDER)if(al(g,n)&&!E.atPeace(g,n))for(const x of DOTI[n]||[]){if(x.k==='res')RES.forEach((r,j)=>g.nat[n][r]+=x.v[j]);if(x.k==='inf'&&g.round%2===0&&g.reg[x.r].own===n)E.add(g,x.r,n,'inf',x.m)}
  if(k==='vn'){if(al(g,'VNC'))g.nat.VNC.mat+=SENT.filter(i=>calma(g,i,'AX')).length;
    if(al(g,'VNC')&&g.round>1){const L=IDS.filter(i=>!R[i].sea&&i!=='vsai'&&R[i].w==='VNS'&&g.reg[i].own!=='NEU'&&E.side(g.reg[i].own)==='AL').map(i=>[i,E.mates(g,i,'VNS','L')+E.rnd(g)]).sort((a,b)=>a[1]-b[1])[0];if(L){E.add(g,L[0],'VNC','inf',1);E.log(g,`Guerriglia ${rg(L[0],'in')}: nasce 1 fanteria dei Viet Cong.`,L[0])}}
    if(al(g,'VNA')&&g.round>=5){const x=g.round>=8?2:1;g.nat.VNA.stress+=x;E.log(g,`Proteste contro la guerra: +${x} stress per gli Stati Uniti.`)}}
  if(k==='no'){if(g.round>1&&g.round<5&&al(g,'OGE')){const i=['zber','zarg'].find(i=>calma(g,i,'AX'));if(i){E.add(g,i,'OGE','arm',2);E.add(g,i,'OGE','inf',1);E.log(g,`Riserve corazzate: 2 corazzati e 1 fanteria ${rg(i,'a')}.`,i)}}
    if(g.round>2&&['zoma','zgol'].every(i=>calma(g,i,'AL')))for(const n of['OUK','OUS'])if(al(g,n)){g.nat[n].iron+=1;g.nat[n].mat+=2}}
  if(k==='st'){const s=sacca(g),v=g.sp.sac||{},n=g.sp.sac={};for(const i of s)n[i]=Math.min(9,(v[i]||0)+1);
    if(s.size&&!Object.keys(v).length)E.log(g,`Accerchiamento: ${s.size===1?'1 territorio':s.size+' territori'} dell’Asse senza rifornimenti.`,['jpit','jgum','jcen'].find(i=>s.has(i))||[...s][0]);else if(!s.size&&Object.keys(v).length)E.log(g,'L’accerchiamento è rotto: i rifornimenti dell’Asse passano di nuovo.','jkal');
    if(ponteAereo(g)){g.nat.SGE.oil+=1;g.nat.SGE.mat+=1;E.log(g,'Ponte aereo: 1 petrolio e 1 provvista per la Germania.',PISTE[0].find(i=>s.has(i)))}
    if((g.round===4||g.round===5)&&al(g,'SGE')){const i=['jkot','jmor'].find(i=>calma(g,i,'AX'));if(i){E.add(g,i,'SGE','arm',2);E.add(g,i,'SGE','inf',1);E.log(g,`Colonna di soccorso: 2 corazzati e 1 fanteria ${rg(i,'a')}.`,i)}}}
  if(k==='cp'&&(g.round===4||g.round===5)&&al(g,'PIT'))for(const i of['dpad','dvic'])if(calma(g,i,'AL')){E.add(g,i,'PIT','inf',2);E.add(g,i,'PIT','art',1);E.log(g,`Rinforzi alleati: 2 fanterie e 1 artiglieria ${rg(i,'a')}.`,i)}
  if(k==='al'&&(g.round===3||g.round===4)&&al(g,'HUK')){const i=['obur','oham','oale'].find(i=>calma(g,i,'AL'));if(i){E.add(g,i,'HUK','arm',2);E.log(g,`Carri Sherman: 2 corazzati ${rg(i,'a')}.`,i)}}
  if(k==='gg'&&g.round>=6)for(const n of['WFR','WUK'])if(al(g,n))[1,1,2].forEach((v,j)=>g.nat[n][RES[j]]+=v)}
// ---------- battaglie ----------
export function bonus(g,b,give,h){const i=b.reg;pk()?.bonus?.(g,b,give,h);
  if(has(g,'adv'))for(const q of['AX','AL'])for(const n of ORDER)if(h(q,n))for(const x of DOTI[n]||[]){const t=()=>x.t[0].toLowerCase()+x.t.split(':')[0].slice(1),def=!b.sea&&b.att!==q,here=(!x.r||x.r.includes(i))&&(!x.w||R[i].w===n);
    if(x.k==='def'&&def&&here&&(!x.u||b.B[q].filter(y=>y.n===n&&y.t===x.u).length>=x.m)||x.k==='sea'&&b.sea&&here||x.k==='lan'&&!b.sea&&b.att===q&&g.landed[i]||x.k==='atk'&&!b.sea&&b.att===q&&b.B[q].filter(y=>y.n===n&&y.t===x.u).length>=x.m)give(q,x.d,t())}
  if(MAP.th==='gg'&&!b.sea&&trincee(g,i)&&b.B[b.att].filter(x=>x.t==='arm').length<2)give(E.foe(b.att),2,'trincee');
  if(MAP.th==='no'&&BATT.includes(i)&&b.att==='AL'&&g.landed[i])give('AL',-4,'batterie costiere');
  if(MAP.th==='st'&&b.att==='AL'&&fame(g,i))give('AX',-fame(g,i),'accerchiati');
  if(MAP.th==='cp'&&!b.sea&&b.att){if(b.att==='AX'&&varco(g,i)&&h('AX','PGE'))give('AX',3,'sfondamento');if(guado(g,i,b.att))give(b.att,-FIUME,'attraversa il Piave')}
  if(MAP.th==='fa'){if(b.sea&&g.sp.mis>0&&h('AX','FAV')&&lanciatori(b,'FAV')&&nemici(b,'AL','N'))give('AX',4,'missili contro le navi');
    if(!b.sea&&h('AX','FAV'))give('AX',-2,'aerei al limite');
    if(!b.sea&&b.att==='AL'&&g.landed[i]&&!g.sp.tds&&nemici(b,'AX','L')<3)give('AL',4,'testa di sbarco')}
  if(MAP.th==='al'&&!b.sea&&b.att){if(minato(i)&&!(g.sp.sm===g.round&&b.att==='AL')&&b.B[b.att].filter(x=>x.t==='art').length<2)give(b.att,-MINATO,'campi minati');
    if(b.att==='AX'&&b.B.AX.some(x=>x.t==='arm'&&asciutti(g,x.n)))give('AX',-2,'senza petrolio')}
  if(!b.sea&&b.att&&aspro(i)&&!(b.att==='AL'&&g.sp.via===g.round))give(b.att,-SALITA,aspro(i));
  if(MAP.th==='kr'&&!b.sea&&b.att==='AL'&&g.round>=3&&g.landed[i]&&!g.sp.inc)give('AL',4,'colpo di Inchon')}
export const trincee=(g,i)=>MAP.th==='gg'&&!R[i].sea&&g.reg[i].own!=='NEU'&&g.round-(g.sp?.da?.[i]||1)>=2;
export const doppi=n=>(DOTI[n]||[]).some(x=>x.k==='conv');
// cr: quante battaglie in ogni territorio e quando è stata l’ultima; serve a disegnare crateri e fumo
export function dopo(g,b){pk()?.dopo?.(g,b);if(g.sp?.cr&&!b.sea)g.sp.cr[b.reg]=[Math.min(6,(g.sp.cr[b.reg]?.[0]||0)+2),g.round];if(MAP.th==='kr'&&b.notes.some(t=>/colpo di Inchon/.test(t)))g.sp.inc=1;if(MAP.th==='fa'){if(b.notes.some(t=>/missili contro le navi/.test(t))){g.sp.mis--;E.log(g,g.sp.mis?`Missili contro le navi: all’Aviazione argentina ne restano ${g.sp.mis}.`:'Missili contro le navi: l’Aviazione argentina li ha finiti.',b.reg)}if(b.notes.some(t=>/testa di sbarco/.test(t)))g.sp.tds=1}}
const patria=i=>NAT[R[i].w]?.s; // schieramento a cui una regione apparteneva a inizio guerra
// ---------- conquiste ----------
export function preso(g,i,n,old){const s=S(g),q=E.side(n);if(!g.sp)return;(g.sp.da=g.sp.da||{})[i]=g.round;pk()?.preso?.(g,i,n,old);if(MAP.th==='si'&&q==='AL')corsa(g,i,n);
  for(const m in s.tri||{})if(q!==E.side(m)&&s.tri[m].includes(i)&&E.atPeace(g,m)){delete g.peace[m];E.log(g,`${Up(na(m))} entra in guerra: il nemico è troppo vicino al confine.`,i)}
  if(MAP.th==='vn'&&q==='AL'&&R[i].w==='VNN'&&!g.sp.cina&&g.reg.vhan.own==='VNN'){g.sp.cina=1;E.add(g,'vhan','VNN','inf',3);E.add(g,'vhan','VNN','art',1);E.log(g,'Aiuti cinesi: 3 fanterie e 1 artiglieria ad Hanoi.','vhan')}
  if(g.sp.def&&R[i].vc&&patria(i)&&patria(i)!==q){g.sp.def[q]++;g.sp.def.c=1;g.sp.def.u=q}}
// allarme atomico a fine round; restituisce chi vince se scoppia la guerra atomica
export function fine(g){if(pk())return pk().fine?.(g)||null;const d=g.sp?.def;if(!d)return null;if(d.c){d.v--;E.log(g,`Allarme atomico: sale la tensione, livello ${d.v}.`)}else if(d.v<5){d.v++;E.log(g,`Allarme atomico: la tensione cala, livello ${d.v}.`)}d.c=0;
  if(d.v>1)return null;const c=d.AX===d.AL?d.u:d.AX>d.AL?'AX':'AL';return{w:E.foe(c),why:'guerra atomica, provocata dal nemico'}}
// prudenza dell'IA: con l'allarme a 2 chi ha più colpe non tocca le città chiave
export const cauto=(g,n,i)=>{if(pk())return !!pk().cauto?.(g,n,i);const d=g.sp?.def;if(!d||!R[i].vc)return false;const q=E.side(n),o=E.foe(q);return patria(i)===o&&d.v<=3&&d[q]+1>d[o]};
// valore in più di una zona di mare per la flotta dell'IA; note della scheda di un territorio; stato della guerra mostrato in «Situazione»
// passaggi segreti: da un territorio amico le truppe di terra possono sbucare anche in questi, lontani
export const gallerie=(g,n,i)=>{const q=pk();return q?.gallerie&&!R[i].sea&&E.friendlyTerr(g,n,i)?q.gallerie(g,n,i)||[]:[]},largaGalleria=()=>pk()?.largaGalleria||4;
export const rotta=(g,n,j)=>pk()?.rotta?.(g,n,j)||0,noteDi=(g,i)=>pk()?.note?.(g,i)||[],statoDi=g=>pk()?.stato?.(g)||[];
