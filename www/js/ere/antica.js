// Antichità: opliti, legioni, elefanti e triremi.
import {MONETE} from './monete.js';
import disegni from './antica-figure.js';
const V=(n,s,p,h,f)=>[n,s,p,h,f];
export default {
 // [nome, singolare, plurale, suggerimento, figura]
 vesti:{inf:V('Fanteria pesante','reparto di fanteria pesante','reparti di fanteria pesante','','oplita'),
  art:V('Catapulte','catapulta','catapulte','','catapulta'),
  mec:V('Cavalleria leggera','squadrone di cavalleria leggera','squadroni di cavalleria leggera','percorre 2 territori, se il primo è amico','cavleg'),
  arm:V('Cavalleria pesante','squadrone di cavalleria pesante','squadroni di cavalleria pesante','','cavpes'),
  htk:V('Elefanti da guerra','elefante da guerra','elefanti da guerra','lenti, ma quasi inarrestabili','elefante'),
  mar:V('Fanti di marina','reparto di fanti di marina','reparti di fanti di marina','2 dadi in più quando sbarcano','marinaio'),
  bun:V('Mura','cinta di mura','cinte di mura','non si muovono, ma sono molto forti in difesa','mura'),
  tra:V('Navi da carico','nave da carico','navi da carico','ognuna porta 2 fanterie, oppure 1 fanteria e 1 mezzo pesante','oneraria'),
  dd:V('Triremi','trireme','triremi','veloci da costruire, buone in ogni flotta','trireme'),
  cr:V('Quinqueremi','quinquereme','quinqueremi','','quinquereme'),
  bb:V('Navi ammiraglie','nave ammiraglia','navi ammiraglie','','ammiraglia')},
 base:{oplita:'inf',legionario:'inf',falangita:'inf',persiano:'inf',gallo:'inf',catapulta:'art',cavleg:'mec',cavpes:'arm',carrofal:'arm',elefante:'htk',marinaio:'mar',spartano:'htk',peltasta:'mar',trirpes:'cr',mura:'bun',oneraria:'tra',trireme:'dd',quinquereme:'cr',ammiraglia:'bb'},
 // parole che a schermo cambiano: stesso genere, stesso numero e stesso articolo dell'originale
 lessico:{it:{...MONETE.it,petrolio:'denaro',ferrovia:'strada',ferrovie:'strade',treno:'convoglio',treni:'convogli',fabbrica:'fucina',fabbriche:'fucine',binari:'percorsi'},
  en:{...MONETE.en,oil:'silver',railway:'road',railways:'roads',railroad:'road',railroads:'roads',rail:'road',train:'column',trains:'columns',factory:'forge',factories:'forges'},
  es:{...MONETE.es,'petróleo':'dinero',ferrocarril:'camino',ferrocarriles:'caminos','vía férrea':'calzada','vías férreas':'calzadas',tren:'convoy',trenes:'convoyes','fábrica':'fragua','fábricas':'fraguas'}},
 epoche:{antichita:{n:'Antichità',y:'431–202 a.C.',d:'Falangi, legioni ed elefanti.',c:'#a8553f'}},
 ...disegni};
