// Napoleone, 1805-1815: la Francia e i suoi satelliti contro quattro imperi. Contratto in docs/PACCHI.md.
import mappa from '../../mappe/napoleone.js';
import nazioni from './nazioni.js';import guerra from './guerra.js';import comandanti from './comandanti.js';import carte from './carte.js';import scene from './scene.js';import regole from './regole.js';
export default {id:'napoleone',era:'imperi',epoca:'imperi',data:1805,mappa,...nazioni,...guerra,...comandanti,carte,scene,regole};
