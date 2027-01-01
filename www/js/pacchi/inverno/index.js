// Guerra d’inverno, 30 novembre 1939 – 13 marzo 1940: l’Unione Sovietica contro la Finlandia. Contratto in docs/PACCHI.md.
import mappa from '../../mappe/inverno.js';
import nazioni from './nazioni.js';import guerra from './guerra.js';import comandanti from './comandanti.js';import carte from './carte.js';import scene from './scene.js';import regole from './regole.js';
export default {id:'inverno',epoca:'ww',data:1939.9,mappa,...nazioni,...guerra,...comandanti,carte,scene,regole};
