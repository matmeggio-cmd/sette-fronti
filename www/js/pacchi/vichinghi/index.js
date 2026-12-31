// Vichinghi, 865: la Grande Armata e i popoli del Nord contro i regni degli Angli, del Wessex e dei Franchi. Contratto in docs/PACCHI.md.
import mappa from '../../mappe/vichinghi.js';
import nazioni from './nazioni.js';import guerra from './guerra.js';import comandanti from './comandanti.js';import carte from './carte.js';import scene from './scene.js';import regole from './regole.js';
export default {id:'vichinghi',era:'medio',epoca:'medioevo',data:865,mappa,...nazioni,...guerra,...comandanti,carte,scene,regole};
