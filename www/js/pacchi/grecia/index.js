// Atene contro Sparta, 431 a.C.: la guerra del mare contro la terra. Un file per tema, solo dati e piccole funzioni. Contratto in docs/PACCHI.md.
import mappa from '../../mappe/grecia.js';
import nazioni from './nazioni.js';import guerra from './guerra.js';import comandanti from './comandanti.js';import carte from './carte.js';import scene from './scene.js';import regole from './regole.js';
export default {id:'grecia',era:'antica',epoca:'antichita',data:-431,mappa,...nazioni,...guerra,...comandanti,carte,scene,regole};
