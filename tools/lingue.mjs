// Dai testi in tools/lingue/*.txt (italiano ¦ inglese ¦ spagnolo) genera www/js/lang/{en,es}.js e, per ogni guerra a pacchetto, www/js/lang/{en,es}-<id>.js. Uso: npm run lingue
import fs from 'node:fs';
const D=new URL('./lingue/',import.meta.url).pathname,W=new URL('../www/js/lang/',import.meta.url).pathname;
// da: per ogni testo, i file da cui viene
export function rows(da=new Map()){const m=new Map(),viene=(k,f)=>da.has(k)?da.get(k).add(f):da.set(k,new Set([f]));for(const f of fs.readdirSync(D).filter(f=>/^testi.*\.txt$/.test(f)).sort())fs.readFileSync(D+f,'utf8').split('\n').forEach((l,i)=>{if(!l.trim()||l[0]==='#')return;const c=l.split('¦').map(x=>x.trim());if(c.length!==3||c.some(x=>!x))throw Error(`${f}:${i+1} riga incompleta: ${l}`);if(m.has(c[0])&&m.get(c[0]).join()!==c.slice(1).join())throw Error(`${f}:${i+1} doppione: ${c[0]}`);const ph=s=>[...new Set([...s.matchAll(/\{(\d)/g)].map(x=>x[1]))].sort().join();if(ph(c[1])!==ph(c[2]))throw Error(`${f}:${i+1} segnaposto diversi`);for(const t of c.slice(1))for(const p of ph(t).split(','))if(p&&!ph(c[0]).includes(p))throw Error(`${f}:${i+1} segnaposto ${p} ignoto`);m.set(c[0],c.slice(1));viene(c[0],f)});
  // le regole dei pacchi («Titolo: spiegazione») a schermo sono due pezzi: qui si dividono da sole
  for(const f of fs.readdirSync(D).filter(f=>/^testi-.*\.txt$/.test(f)))for(const l of fs.readFileSync(D+f,'utf8').split('\n')){const c=l[0]==='#'?[]:l.split('¦').map(x=>x.trim().match(/^([^:.{]{3,40}): (.{40,})$/));if(c.length===3&&c.every(Boolean))for(const j of[1,2]){const k=c[0][j];if(!m.has(k))m.set(k,[c[1][j],c[2][j]]);else if(![...da.get(k)].some(x=>/^testi-/.test(x)))continue;viene(k,f)}}
  return m}
// nomi di nazioni, territori e unità portati dai pacchi (tools/lingue/pacchi/<id>.mjs) e dalle epoche (tools/lingue/ere/<era>.mjs)
const leggi=async d=>{const o={};for(const f of fs.existsSync(D+d)?fs.readdirSync(D+d).filter(f=>f.endsWith('.mjs')).sort():[])o[f.slice(0,-4)]=(await import(new URL('./lingue/'+d+'/'+f,import.meta.url))).default;return o};
const NOMI=await leggi('pacchi'),EREL=await leggi('ere'),{PACCHI}=await import('../www/js/pacchi.js'),{VESTI}=await import('../www/js/teatri.js');
// ---------- a chi serve ogni testo ----------
// Nel file comune: i testi generali, le frasi con segnaposto e quelli che il menu mostra prima di aprire la guerra. Gli altri vanno con la loro guerra, e con ogni altra che usa le stesse parole.
const JS=new URL('../www/js/',import.meta.url).pathname,sorgenti=(d,no)=>fs.readdirSync(JS+d,{withFileTypes:true}).flatMap(e=>no(d+e.name)?[]:e.isDirectory()?sorgenti(d+e.name+'/',no):e.name.endsWith('.js')?[fs.readFileSync(JS+d+e.name,'utf8')]:[]).join('\n');
const visti=o=>typeof o==='string'?[o]:o&&typeof o==='object'?Object.values(o).flatMap(visti):[];
async function destini(){const {SCEN,EPOCHE}=await import('../www/js/modes.js'),{TEATRI}=await import('../www/js/teatri.js'),menu=[...Object.values(SCEN).flatMap(s=>[s.n,s.d,s.t,...Object.values(s.names)]),...Object.values(EPOCHE).flatMap(e=>[e.n,e.y,e.d]),...Object.values(TEATRI).map(t=>t.n),...Object.values(PACCHI).flatMap(q=>visti(q.naz).filter(x=>/^\p{Lu}/u.test(x)))].join('\n');
  const gen=sorgenti('',f=>/^(pacchi|mappe|lang|pacchi\.js)$/.test(f)),suoi=Object.fromEntries(Object.keys(PACCHI).map(k=>[k,sorgenti(`pacchi/${k}/`,()=>false)+fs.readFileSync(`${JS}mappe/${k}.js`,'utf8')]));
  const da=new Map(),R=rows(da),dove=new Map();for(const k of R.keys()){const f=[...da.get(k)].map(x=>x.match(/^testi-(.+)\.txt$/)?.[1]);
    if(f.some(x=>!PACCHI[x])||/[{[]/.test(k)||menu.includes(k)||gen.includes(k)){dove.set(k,null);continue}dove.set(k,new Set([...f,...Object.keys(suoi).filter(x=>suoi[x].includes(k))]))}return{R,dove}}
const DOVE=await destini();
// nomi del file comune: nazioni e schieramenti di tutte; luoghi e unità stanno con la loro guerra
const nomi=k=>{const o={nat:{},side:{}};for(const id in PACCHI)for(const x in o)Object.assign(o[x],NOMI[id]?.[k]?.[x]);return o};
const J=k=>k==='en'?0:1,base=k=>fs.readFileSync(`${D}${k}.js`,'utf8'),TESTA='// Generato da tools/lingue.mjs: non modificare a mano\n';
export function make(k){const o={};for(const [it,t] of DOVE.R)if(!DOVE.dove.get(it))o[it]=t[J(k)];return TESTA+base(k).replace('s:{}',()=>'s:'+JSON.stringify(o,null,1)).replace('export default {','const D={').trimEnd()+`\nconst P=${JSON.stringify(nomi(k))};for(const x in P)Object.assign(D[x],P[x]);\nexport default D;\n`}
const VES={};for(const k of['en','es'])VES[k]=(await import(new URL(`./lingue/${k}.js`,import.meta.url))).default.veste;
export function makeGuerra(k,id){const q=PACCHI[id],n=NOMI[id]?.[k]||{},o={};for(const [it,t] of DOVE.R)if(DOVE.dove.get(it)?.has(id))o[it]=t[J(k)];
  return`${TESTA}export default ${JSON.stringify({reg:n.reg||{},vc:n.vc||{},veste:{[id]:{...(q.vesteDi?VES[k][q.vesteDi]:{}),...EREL[q.era]?.[k]?.veste,...n.veste}},s:o},null,1)};\n`}
if(process.argv[1]===new URL(import.meta.url).pathname){fs.mkdirSync(W,{recursive:true});for(const f of fs.readdirSync(W))if(/^(en|es)-/.test(f))fs.unlinkSync(W+f);for(const k of['en','es']){fs.writeFileSync(W+k+'.js',make(k));for(const id in PACCHI)fs.writeFileSync(`${W}${k}-${id}.js`,makeGuerra(k,id))}console.log(DOVE.R.size+' testi in due lingue')}
