// La battaglia di questa pagina: tattica.html è Berlino, tattica.html#ardenne sono le Ardenne
import * as BERLINO from './berlino.js';import * as ARDENNE from './ardenne.js';import * as GALLIPOLI from './gallipoli.js';import * as MIDWAY from './midway.js';import * as KIPPUR from './kippur.js';import * as ARNHEM from './arnhem.js';import * as JUTLAND from './jutland.js';import {motore} from './regole.js';import {pensatore} from './ia.js';import {marina} from './mare.js';import {ammiraglio} from './iamare.js';import {geniere} from './iaponti.js';import {flotta} from './flotta.js';import {squadra} from './iaflotta.js';
import * as IWOJIMA from './iwojima.js';
export const BATTAGLIE={berlino:BERLINO,ardenne:ARDENNE,gallipoli:GALLIPOLI,midway:MIDWAY,kippur:KIPPUR,arnhem:ARNHEM,jutland:JUTLAND,iwojima:IWOJIMA};
export const [id,extra]=(k=>[BATTAGLIE[k[0]]?k[0]:'berlino',k.at(-1)])((globalThis.location?.hash||'').slice(1).split(':'));
export const B=BATTAGLIE[id],E=B.flotta?flotta(B):B.oceano?marina(B):motore(B),IA=B.flotta?squadra(E):B.oceano?ammiraglio(E):B.PONTI?geniere(E,B):pensatore(E);
export const {G,T,TERRA,ACQUA,STRADE,PUNTI,TORRI,FIUMI,PERCORSI,LUOGHI,lato,P,COSTA,ISOLA,SPIAGGE,GALLERIE,H}=B,{su,TIPI}=E;
