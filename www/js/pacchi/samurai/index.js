// Giappone, 1600: l'Esercito dell'Ovest di Ishida Mitsunari contro l'Esercito dell'Est di Tokugawa Ieyasu. Contratto in docs/PACCHI.md.
import mappa from '../../mappe/samurai.js';
import nazioni from './nazioni.js';import guerra from './guerra.js';import comandanti from './comandanti.js';import carte from './carte.js';import scene from './scene.js';import regole from './regole.js';
export default {id:'samurai',era:'medio',epoca:'medioevo',data:1600,mappa,...nazioni,...guerra,...comandanti,carte,scene,regole};
