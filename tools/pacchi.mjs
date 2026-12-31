// Genera www/js/pacchi.js: l'elenco delle guerre in www/js/pacchi/<id>/index.js. Uso: npm run sw
import fs from 'node:fs';
const D=new URL('../www/js/pacchi/',import.meta.url).pathname;
export function make(){const L=fs.existsSync(D)?fs.readdirSync(D).filter(d=>fs.existsSync(D+d+'/index.js')).sort():[];
  return`// Generato da tools/pacchi.mjs: non modificare a mano\n${L.map((d,k)=>`import p${k} from './pacchi/${d}/index.js';`).join('\n')}\nexport const PACCHI=Object.fromEntries([${L.map((_,k)=>'p'+k).join(',')}].map(p=>[p.id,p]));\n`}
if(process.argv[1]===new URL(import.meta.url).pathname){fs.writeFileSync(new URL('../www/js/pacchi.js',import.meta.url),make());console.log('www/js/pacchi.js aggiornato')}
