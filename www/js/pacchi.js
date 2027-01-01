// Generato da tools/pacchi.mjs: non modificare a mano
import nazioni0 from './pacchi/alessandro/nazioni.js';
import guerra0 from './pacchi/alessandro/guerra.js';
import nazioni1 from './pacchi/asia48/nazioni.js';
import guerra1 from './pacchi/asia48/guerra.js';
import nazioni2 from './pacchi/fantasy/nazioni.js';
import guerra2 from './pacchi/fantasy/guerra.js';
import nazioni3 from './pacchi/grecia/nazioni.js';
import guerra3 from './pacchi/grecia/guerra.js';
import nazioni4 from './pacchi/inverno/nazioni.js';
import guerra4 from './pacchi/inverno/guerra.js';
import nazioni5 from './pacchi/napoleone/nazioni.js';
import guerra5 from './pacchi/napoleone/guerra.js';
import lessico6 from './pacchi/pianeti/lessico.js';
import nazioni6 from './pacchi/pianeti/nazioni.js';
import guerra6 from './pacchi/pianeti/guerra.js';
import nazioni7 from './pacchi/prussia/nazioni.js';
import guerra7 from './pacchi/prussia/guerra.js';
import nazioni8 from './pacchi/roma/nazioni.js';
import guerra8 from './pacchi/roma/guerra.js';
import nazioni9 from './pacchi/rose/nazioni.js';
import guerra9 from './pacchi/rose/guerra.js';
import nazioni10 from './pacchi/russia/nazioni.js';
import guerra10 from './pacchi/russia/guerra.js';
import nazioni11 from './pacchi/samurai/nazioni.js';
import guerra11 from './pacchi/samurai/guerra.js';
import nazioni12 from './pacchi/secessione/nazioni.js';
import guerra12 from './pacchi/secessione/guerra.js';
import nazioni13 from './pacchi/vichinghi/nazioni.js';
import guerra13 from './pacchi/vichinghi/guerra.js';
import {vesti as vesti14} from './pacchi/zombi/lessico.js';
import {lessico as lessico14} from './pacchi/zombi/lessico.js';
import nazioni14 from './pacchi/zombi/nazioni.js';
import guerra14 from './pacchi/zombi/guerra.js';
export const PACCHI={
 alessandro:{id:'alessandro',era:'antica',epoca:'antichita',data:-334,...nazioni0,...guerra0},
 asia48:{id:'asia48',epoca:'gf',data:1948,vesteDi:'ww',musica:'gf',...nazioni1,...guerra1},
 fantasy:{id:'fantasy',era:'fantasy',epoca:'fantasy',data:1,...nazioni2,...guerra2},
 grecia:{id:'grecia',era:'antica',epoca:'antichita',data:-431,...nazioni3,...guerra3},
 inverno:{id:'inverno',epoca:'ww',data:1939.9,...nazioni4,...guerra4},
 napoleone:{id:'napoleone',era:'imperi',epoca:'imperi',data:1805,...nazioni5,...guerra5},
 pianeti:{id:'pianeti',era:'futuro',epoca:'futuro',data:2300,lessico:lessico6,...nazioni6,...guerra6},
 prussia:{id:'prussia',era:'imperi',epoca:'imperi',data:1870,...nazioni7,...guerra7},
 roma:{id:'roma',era:'antica',epoca:'antichita',data:-218,...nazioni8,...guerra8},
 rose:{id:'rose',era:'medio',epoca:'medioevo',data:1455,...nazioni9,...guerra9},
 russia:{id:'russia',vesteDi:'gg',epoca:'gg',data:1919,musica:'gg',...nazioni10,...guerra10},
 samurai:{id:'samurai',era:'medio',epoca:'medioevo',data:1600,...nazioni11,...guerra11},
 secessione:{id:'secessione',era:'imperi',epoca:'imperi',data:1861,...nazioni12,...guerra12},
 vichinghi:{id:'vichinghi',era:'medio',epoca:'medioevo',data:865,...nazioni13,...guerra13},
 zombi:{id:'zombi',era:'futuro',epoca:'futuro',data:2040,vesti:vesti14,lessico:lessico14,...nazioni14,...guerra14}};
export const PESI={
 alessandro:()=>Promise.all([import('./mappe/alessandro.js'),import('./pacchi/alessandro/comandanti.js'),import('./pacchi/alessandro/carte.js'),import('./pacchi/alessandro/scene.js'),import('./pacchi/alessandro/regole.js')]).then(m=>({mappa:m[0].default,...m[1].default,carte:m[2].default,scene:m[3].default,regole:m[4].default})),
 asia48:()=>Promise.all([import('./mappe/asia48.js'),import('./pacchi/asia48/comandanti.js'),import('./pacchi/asia48/carte.js'),import('./pacchi/asia48/scene.js'),import('./pacchi/asia48/regole.js')]).then(m=>({mappa:m[0].default,...m[1].default,carte:m[2].default,scene:m[3].default,regole:m[4].default})),
 fantasy:()=>Promise.all([import('./mappe/fantasy.js'),import('./mappe/fantasy-terra.js'),import('./pacchi/fantasy/comandanti.js'),import('./pacchi/fantasy/carte.js'),import('./pacchi/fantasy/scene.js'),import('./pacchi/fantasy/regole.js')]).then(m=>({mappa:m[0].default,carta:m[1].default,...m[2].default,carte:m[3].default,scene:m[4].default,regole:m[5].default})),
 grecia:()=>Promise.all([import('./mappe/grecia.js'),import('./pacchi/grecia/comandanti.js'),import('./pacchi/grecia/carte.js'),import('./pacchi/grecia/scene.js'),import('./pacchi/grecia/regole.js')]).then(m=>({mappa:m[0].default,...m[1].default,carte:m[2].default,scene:m[3].default,regole:m[4].default})),
 inverno:()=>Promise.all([import('./mappe/inverno.js'),import('./pacchi/inverno/comandanti.js'),import('./pacchi/inverno/carte.js'),import('./pacchi/inverno/scene.js'),import('./pacchi/inverno/regole.js')]).then(m=>({mappa:m[0].default,...m[1].default,carte:m[2].default,scene:m[3].default,regole:m[4].default})),
 napoleone:()=>Promise.all([import('./mappe/napoleone.js'),import('./pacchi/napoleone/comandanti.js'),import('./pacchi/napoleone/carte.js'),import('./pacchi/napoleone/scene.js'),import('./pacchi/napoleone/regole.js')]).then(m=>({mappa:m[0].default,...m[1].default,carte:m[2].default,scene:m[3].default,regole:m[4].default})),
 pianeti:()=>Promise.all([import('./mappe/pianeti.js'),import('./mappe/pianeti-terra.js'),import('./pacchi/pianeti/comandanti.js'),import('./pacchi/pianeti/carte.js'),import('./pacchi/pianeti/scene.js'),import('./pacchi/pianeti/regole.js')]).then(m=>({mappa:m[0].default,carta:m[1].default,...m[2].default,carte:m[3].default,scene:m[4].default,regole:m[5].default})),
 prussia:()=>Promise.all([import('./mappe/prussia.js'),import('./pacchi/prussia/comandanti.js'),import('./pacchi/prussia/carte.js'),import('./pacchi/prussia/scene.js'),import('./pacchi/prussia/regole.js')]).then(m=>({mappa:m[0].default,...m[1].default,carte:m[2].default,scene:m[3].default,regole:m[4].default})),
 roma:()=>Promise.all([import('./mappe/roma.js'),import('./pacchi/roma/comandanti.js'),import('./pacchi/roma/carte.js'),import('./pacchi/roma/scene.js'),import('./pacchi/roma/regole.js')]).then(m=>({mappa:m[0].default,...m[1].default,carte:m[2].default,scene:m[3].default,regole:m[4].default})),
 rose:()=>Promise.all([import('./mappe/rose.js'),import('./pacchi/rose/comandanti.js'),import('./pacchi/rose/carte.js'),import('./pacchi/rose/scene.js'),import('./pacchi/rose/regole.js')]).then(m=>({mappa:m[0].default,...m[1].default,carte:m[2].default,scene:m[3].default,regole:m[4].default})),
 russia:()=>Promise.all([import('./mappe/russia.js'),import('./pacchi/russia/comandanti.js'),import('./pacchi/russia/carte.js'),import('./pacchi/russia/scene.js'),import('./pacchi/russia/regole.js')]).then(m=>({mappa:m[0].default,...m[1].default,carte:m[2].default,scene:m[3].default,regole:m[4].default})),
 samurai:()=>Promise.all([import('./mappe/samurai.js'),import('./pacchi/samurai/comandanti.js'),import('./pacchi/samurai/carte.js'),import('./pacchi/samurai/scene.js'),import('./pacchi/samurai/regole.js')]).then(m=>({mappa:m[0].default,...m[1].default,carte:m[2].default,scene:m[3].default,regole:m[4].default})),
 secessione:()=>Promise.all([import('./mappe/secessione.js'),import('./pacchi/secessione/comandanti.js'),import('./pacchi/secessione/carte.js'),import('./pacchi/secessione/scene.js'),import('./pacchi/secessione/regole.js')]).then(m=>({mappa:m[0].default,...m[1].default,carte:m[2].default,scene:m[3].default,regole:m[4].default})),
 vichinghi:()=>Promise.all([import('./mappe/vichinghi.js'),import('./pacchi/vichinghi/comandanti.js'),import('./pacchi/vichinghi/carte.js'),import('./pacchi/vichinghi/scene.js'),import('./pacchi/vichinghi/regole.js')]).then(m=>({mappa:m[0].default,...m[1].default,carte:m[2].default,scene:m[3].default,regole:m[4].default})),
 zombi:()=>Promise.all([import('./mappe/zombi.js'),import('./mappe/zombi-terra.js'),import('./pacchi/zombi/comandanti.js'),import('./pacchi/zombi/carte.js'),import('./pacchi/zombi/scene.js'),import('./pacchi/zombi/regole.js')]).then(m=>({mappa:m[0].default,carta:m[1].default,...m[2].default,carte:m[3].default,scene:m[4].default,regole:m[5].default}))};
