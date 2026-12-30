// La battaglia di questa pagina: tattica.html è Berlino, tattica.html#ardenne sono le Ardenne
import * as BERLINO from './berlino.js';import * as ARDENNE from './ardenne.js';import * as GALLIPOLI from './gallipoli.js';import * as MIDWAY from './midway.js';import {motore} from './regole.js';import {pensatore} from './ia.js';
export const BATTAGLIE={berlino:BERLINO,ardenne:ARDENNE,gallipoli:GALLIPOLI,midway:MIDWAY};
export const [id,extra]=(k=>[BATTAGLIE[k[0]]?k[0]:'berlino',k.at(-1)])((globalThis.location?.hash||'').slice(1).split(':'));
export const B=BATTAGLIE[id],E=motore(B),IA=pensatore(E);
export const {G,T,TERRA,ACQUA,STRADE,PUNTI,TORRI,FIUMI,PERCORSI,LUOGHI,lato,P,COSTA}=B,{su,TIPI}=E;
