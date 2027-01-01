// Fantasy: un mondo nostro, con elfi, orchi, nani, uomini e draghi.
import disegni from './fantasy-figure.js';import antica from './antica.js';
const V=(n,s,p,h,f)=>[n,s,p,h,f],L=Object.fromEntries(Object.entries(antica.lessico).map(([l,o])=>[l,Object.fromEntries(Object.entries(o).filter(x=>!/^\d/.test(x[0])))])); // qui il petrolio è mana: niente monete
export default {
 vesti:{inf:V('Fanteria','reparto di fanteria','reparti di fanteria','','umano'),
  art:V('Baliste','balista','baliste','','balista'),
  mec:V('Cavalcature veloci','branco da sella','branchi da sella','percorrono 2 territori, se il primo è amico','cavfan'),
  arm:V('Bestie corazzate','bestia corazzata','bestie corazzate','','cinghiale'),
  htk:V('Giganti','gigante','giganti','lenti, ma quasi inarrestabili','troll'),
  mar:V('Corsari','ciurma di corsari','ciurme di corsari','2 dadi in più quando sbarcano','umano'),
  bun:V('Torri incantate','torre incantata','torri incantate','non si muovono, ma sono molto forti in difesa','torre'),
  ftr:V('Grifoni','grifone','grifoni','','grifone'),tac:V('Viverne','viverna','viverne','le più efficaci contro terra e navi','viverna'),bmb:V('Draghi','drago','draghi','','drago'),
  tra:V('Barconi','barcone','barconi','ognuno porta 2 fanterie, oppure 1 fanteria e 1 mezzo pesante','barcone'),
  ss:V('Serpenti marini','serpente marino','serpenti marini','','serpente'),dd:V('Velieri','veliero','velieri','impediscono ai serpenti marini di immergersi','veliero'),
  cr:V('Galeoni','galeone','galeoni','','galeone')},
 base:{umano:'inf',elfo:'inf',nano:'inf',orco:'inf',scheletro:'inf',balista:'art',balistanano:'art',cavfan:'mec',cervo:'mec',lupo:'mec',cinghiale:'arm',troll:'htk',golem:'htk',torre:'bun',grifone:'ftr',viverna:'tac',drago:'bmb',barcone:'tra',serpente:'ss',veliero:'dd',galeone:'cr'},
 lessico:{it:{...L.it,petrolio:'mana'},en:{...L.en,oil:'mana'},es:{...L.es,'petróleo':'maná'}},
 epoche:{fantasy:{n:'Fantasy',y:'Terre immaginarie',d:'Elfi, orchi, nani e draghi.',c:'#6b3f7a'}},
 ...disegni};
