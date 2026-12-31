// I mondi del Faro: nove mondi attorno a una stella morta, quattro popoli, portali che cambiano strada a ogni round.
import mappa from '../../mappe/pianeti.js';import carta from '../../mappe/pianeti-terra.js';
import nazioni from './nazioni.js';import guerra from './guerra.js';import comandanti from './comandanti.js';import carte from './carte.js';import scene from './scene.js';import regole from './regole.js';import lessico from './lessico.js';
export default {id:'pianeti',era:'futuro',epoca:'futuro',data:2300,mappa,carta,lessico,...nazioni,...guerra,...comandanti,carte,scene,regole};
