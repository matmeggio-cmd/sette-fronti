// Medioevo e samurai: cavalieri, castelli, navi lunghe e archibugi giapponesi.
import disegni from './medio-figure.js';import antica from './antica.js';
const V=(n,s,p,h,f)=>[n,s,p,h,f];
export default {
 vesti:{inf:V('Fanteria','reparto di fanteria','reparti di fanteria','','picchiere'),
  art:V('Trabucchi','trabucco','trabucchi','','trabucco'),
  mec:V('Cavalleria leggera','squadrone di cavalleria leggera','squadroni di cavalleria leggera','percorre 2 territori, se il primo è amico','cavmed'),
  arm:V('Cavalieri','squadrone di cavalieri','squadroni di cavalieri','','cavaliere'),
  htk:V('Cavalieri corazzati','squadrone di cavalieri corazzati','squadroni di cavalieri corazzati','lenti, ma quasi inarrestabili','cavcor'),
  mar:V('Truppe da sbarco','reparto da sbarco','reparti da sbarco','2 dadi in più quando sbarcano','armigero'),
  bun:V('Castelli','castello','castelli','non si muovono, ma sono molto forti in difesa','castello'),
  tra:V('Cocche','cocca','cocche','ognuna porta 2 fanterie, oppure 1 fanteria e 1 mezzo pesante','cocca'),
  dd:V('Galee','galea','galee','veloci da costruire, buone in ogni flotta','galea'),
  cr:V('Caravelle armate','caravella armata','caravelle armate','','caravella')},
 base:{picchiere:'inf',armigero:'inf',arcolungo:'art',arciere:'art',bombarda:'art',trabucco:'art',ariete:'art',cavmed:'mec',cavaliere:'arm',cavcor:'htk',castello:'bun',palizzata:'bun',cocca:'tra',galea:'dd',caravella:'cr',
  vichingo:'inf',huscarl:'htk',sassone:'inf',cavnor:'mec',drakkar:'cr',snekkja:'dd',knarr:'tra',
  ashigaru:'inf',archibugiere:'art',cannonejp:'art',cavjap:'mec',samurai:'arm',guardiajp:'htk',castellojp:'bun',kobaya:'tra',sekibune:'dd',atakebune:'cr'},
 lessico:antica.lessico,
 epoche:{medioevo:{n:'Medioevo e samurai',y:'865–1600',d:'Navi lunghe, castelli e cavalieri.',c:'#5d6b3a'}},
 ...disegni};
