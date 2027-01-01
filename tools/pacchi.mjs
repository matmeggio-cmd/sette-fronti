// Genera www/js/pacchi.js dalle guerre in www/js/pacchi/<id>/index.js. Uso: npm run sw
// PACCHI: ciò che serve al menu, caricato all'avvio. PESI: il resto (mappa, carte, scene, comandanti, regole), caricato quando la guerra si apre.
import fs from 'node:fs';
const D=new URL('../www/js/pacchi/',import.meta.url).pathname,PESANTI=['mappa','carta','comandanti','carte','scene','regole'];
export const elenco=()=>fs.existsSync(D)?fs.readdirSync(D).filter(d=>fs.existsSync(D+d+'/index.js')).sort():[];
function leggi(d){const s=fs.readFileSync(D+d+'/index.js','utf8'),V={};for(const [,a,f] of s.matchAll(/^.*$/gm).flatMap(([r])=>r.startsWith('import')?[...r.matchAll(/import (.+?) from '(.+?)';/g)]:[])){const p=f.startsWith('../../')?'./'+f.slice(6):`./pacchi/${d}/`+f.slice(2);if(a[0]==='{')for(const n of a.slice(1,-1).split(','))V[n.trim()]=[p,n.trim()];else V[a]=[p,'default']}
  const m=s.match(/^export default \{(.+)\};$/m);if(!m)throw Error(`${d}/index.js: «export default {…};» deve stare su una riga`);return{V,voci:m[1].split(',').map(x=>x.trim())}}
export function make(){const imp=[],P=[],Q=[];elenco().forEach((d,k)=>{const {V,voci}=leggi(d),L=[],F=[],pes=[];for(const v of voci){const n=v.replace('...',''),sp=v.startsWith('...');if(!V[n]){L.push(v);continue}const [f,x]=V[n];
    if(PESANTI.includes(n)){pes.push(sp?`...m[${F.length}].default`:`${n}:m[${F.length}].default`);F.push(`import('${f}')`)}else{const w=n+k;imp.push(`import ${x==='default'?w:`{${x} as ${w}}`} from '${f}';`);L.push(sp?'...'+w:`${n}:${w}`)}}
    P.push(` ${d}:{${L.join(',')}}`);Q.push(` ${d}:()=>Promise.all([${F.join(',')}]).then(m=>({${pes.join(',')}}))`)});
  return`// Generato da tools/pacchi.mjs: non modificare a mano\n${imp.join('\n')}\nexport const PACCHI={\n${P.join(',\n')}};\nexport const PESI={\n${Q.join(',\n')}};\n`}
if(process.argv[1]===new URL(import.meta.url).pathname){fs.writeFileSync(new URL('../www/js/pacchi.js',import.meta.url),make());console.log('www/js/pacchi.js aggiornato')}
