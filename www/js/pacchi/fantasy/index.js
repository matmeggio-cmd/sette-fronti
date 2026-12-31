// Le Terre di Aurenda: un mondo inventato, due alleanze, cinque popoli e un drago che dorme nel mezzo.
// Pacchetto modello: un file per tema, solo dati e piccole funzioni, niente importato dal motore. Contratto in docs/PACCHI.md.
import mappa from '../../mappe/fantasy.js';import carta from '../../mappe/fantasy-terra.js';
import nazioni from './nazioni.js';import guerra from './guerra.js';import comandanti from './comandanti.js';import carte from './carte.js';import scene from './scene.js';import regole from './regole.js';
export default {id:'fantasy',era:'fantasy',epoca:'fantasy',data:1,mappa,carta,...nazioni,...guerra,...comandanti,carte,scene,regole};
