// L'isola del Brusio: Tramonda, un'isola inventata dove chi sente il Brusio non dorme più e va verso ogni rumore.
import mappa from '../../mappe/zombi.js';import carta from '../../mappe/zombi-terra.js';
import nazioni from './nazioni.js';import guerra from './guerra.js';import comandanti from './comandanti.js';import carte from './carte.js';import scene from './scene.js';import regole from './regole.js';import {vesti,lessico} from './lessico.js';
export default {id:'zombi',era:'futuro',epoca:'futuro',data:2040,mappa,carta,vesti,lessico,...nazioni,...guerra,...comandanti,carte,scene,regole};
