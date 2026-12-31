// Roma contro Cartagine, 218 a.C.: Annibale è sulle Alpi. Un file per tema, solo dati e piccole funzioni. Contratto in docs/PACCHI.md.
import mappa from '../../mappe/roma.js';
import nazioni from './nazioni.js';import guerra from './guerra.js';import comandanti from './comandanti.js';import carte from './carte.js';import scene from './scene.js';import regole from './regole.js';
export default {id:'roma',era:'antica',epoca:'antichita',data:-218,mappa,...nazioni,...guerra,...comandanti,carte,scene,regole};
