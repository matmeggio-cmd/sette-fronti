// Prepara la cartella da mettere online: copia www/ e completa gli indirizzi che servono all'anteprima dei link. Uso: node tools/sito.mjs <cartella> [https://indirizzo] [https://pagina-del-progetto]
import fs from 'node:fs';
const [,,D,base='',prj='']=process.argv,W=new URL('../www',import.meta.url).pathname;if(!D){console.error('Indica la cartella di destinazione');process.exit(1)}
if(fs.existsSync(D)&&fs.readdirSync(D).length){console.error(`${D} esiste già e non è vuota`);process.exit(1)}
const url=s=>!s||/^https?:\/\/[\w.:/~-]+$/.test(s);if(!url(base)||!url(prj)){console.error('Indirizzo non valido');process.exit(1)}
fs.cpSync(W,D,{recursive:true});fs.writeFileSync(D+'/.nojekyll','');const b=base.replace(/\/+$/,'').replace(/^http:\/\/(?!localhost)/,'https://');
if(b){const f=D+'/index.html',s=fs.readFileSync(f,'utf8'),t=s.replace('content="icons/anteprima.jpg"',`content="${b}/icons/anteprima.jpg"><meta property="og:url" content="${b}/"`);if(s===t)throw Error('anteprima non trovata');fs.writeFileSync(f,t)}
if(prj){const f=D+'/privacy.html',s=fs.readFileSync(f,'utf8');fs.writeFileSync(f,s.replace('<!--contatto-->',`<section><p>Contatti · Contact · Contacto: <a href="${prj}/issues">${prj.replace(/^https?:\/\//,'')}</a></p></section>`))}
console.log(`${D}: pronto`);
