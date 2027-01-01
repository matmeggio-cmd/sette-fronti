// Imperi e rivoluzioni: dai granatieri di Napoleone ai fucili prussiani.
import {MONETE} from './monete.js';
import disegni from './imperi-figure.js';
const V=(n,s,p,h,f)=>[n,s,p,h,f];
export default {
 vesti:{art:V('Cannoni','cannone','cannoni','','cannone'),inf:V('Fanteria di linea','battaglione di linea','battaglioni di linea','','fuciliere'),
  mec:V('Cavalleria leggera','squadrone di cavalleria leggera','squadroni di cavalleria leggera','percorre 2 territori, se il primo è amico','ussaro'),
  arm:V('Cavalleria pesante','squadrone di cavalleria pesante','squadroni di cavalleria pesante','','corazziere'),
  htk:V('Guardia','battaglione della Guardia','battaglioni della Guardia','lenti, ma quasi inarrestabili','guardia'),
  mar:V('Fanti di marina','battaglione di marina','battaglioni di marina','2 dadi in più quando sbarcano','fuciliere'),
  bun:V('Ridotte','ridotta','ridotte','non si muovono, ma sono molto forti in difesa','ridotta'),
  tra:V('Brigantini','brigantino','brigantini','ognuno porta 2 fanterie, oppure 1 fanteria e 1 mezzo pesante','brigantino'),
  dd:V('Fregate','fregata','fregate','veloci da costruire, buone in ogni flotta','fregata'),
  cr:V('Vascelli','vascello','vascelli','','vascello'),
  bb:V('Navi a tre ponti','nave a tre ponti','navi a tre ponti','','treponti')},
 base:{fuciliere:'inf',giubba:'inf',bianco:'inf',pavlov:'inf',moschettiere:'inf',kepi:'inf',prussiano:'inf',bavaro:'inf',krupp:'art',cannone:'art',cannone6:'art',mitragliera:'art',ussaro:'mec',cavkepi:'mec',ulano:'mec',corazziere:'arm',batteria:'arm',guardia:'htk',ridotta:'bun',brigantino:'tra',fregata:'dd',vascello:'cr',treponti:'bb',piroscafo:'dd',monitor:'cr',corazzata6:'bb',vaporetto:'tra'},
 // Napoleone non ha ferrovie; le altre due guerre sì, e nel pacco usano un lessico proprio
 lessico:{it:{...MONETE.it,petrolio:'denaro',ferrovia:'strada',ferrovie:'strade',treno:'convoglio',treni:'convogli',binari:'percorsi'},
  en:{...MONETE.en,oil:'gold',railway:'road',railways:'roads',railroad:'road',railroads:'roads',rail:'road',train:'column',trains:'columns'},
  es:{...MONETE.es,'petróleo':'dinero',ferrocarril:'camino',ferrocarriles:'caminos','vía férrea':'calzada','vías férreas':'calzadas',tren:'convoy',trenes:'convoyes'}},
 epoche:{imperi:{n:'Imperi e rivoluzioni',y:'1805–1871',d:'Cannoni, baionette e vascelli.',c:'#33507a'}},
 ...disegni};
