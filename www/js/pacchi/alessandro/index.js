// Alessandro Magno, 334 a.C.: lo sbarco in Asia. Un file per tema, solo dati e piccole funzioni. Contratto in docs/PACCHI.md.
import mappa from '../../mappe/alessandro.js';
import nazioni from './nazioni.js';import guerra from './guerra.js';import comandanti from './comandanti.js';import carte from './carte.js';import scene from './scene.js';import regole from './regole.js';
export default {id:'alessandro',era:'antica',epoca:'antichita',data:-334,mappa,...nazioni,...guerra,...comandanti,carte,scene,regole};
