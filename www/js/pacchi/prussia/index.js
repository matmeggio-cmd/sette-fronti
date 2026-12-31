// Guerra franco-prussiana, 1870-1871: gli stati tedeschi contro l’Impero e poi la Repubblica francese. Contratto in docs/PACCHI.md.
import mappa from '../../mappe/prussia.js';
import nazioni from './nazioni.js';import guerra from './guerra.js';import comandanti from './comandanti.js';import carte from './carte.js';import scene from './scene.js';import regole from './regole.js';
export default {id:'prussia',era:'imperi',epoca:'imperi',data:1870,mappa,...nazioni,...guerra,...comandanti,carte,scene,regole};
