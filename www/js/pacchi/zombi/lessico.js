// Nomi delle unità: devono valere per gli infetti e per i vivi, perché sono gli stessi per tutti. Le figure cambiano per nazione (nazioni.js).
const V=(n,s,p,h='',f)=>[n,s,p,h,...(f?[f]:[])];
export const vesti={
 inf:V('Gruppi','gruppo','gruppi','','inf'),
 art:V('Tiratori','tiratore','tiratori','rumorosi: attirano gli infetti','art'),
 mec:V('Staffette','staffetta','staffette','percorrono 2 territori, se il primo è amico','furgone'),
 arm:V('Colossi','colosso','colossi','rumorosi: attirano gli infetti','carro'),
 htk:V('Bruti','bruto','bruti','lenti, ma quasi inarrestabili','bruto'),
 mar:V('Nuotatori','nuotatore','nuotatori','2 dadi in più quando sbarcano','inf'),
 par:V('Squadre di elisoccorso','squadra di elisoccorso','squadre di elisoccorso','volano fino a 2 regioni di distanza e attaccano con 1 dado in più','eli'),
 bun:V('Barricate','barricata','barricate','non si muovono, ma sono molto forti in difesa','barricata'),
 ftr:V('Squadre volanti','squadra volante','squadre volanti','rumorose: attirano gli infetti','jet'),cf:V('Squadre volanti imbarcate','squadra volante imbarcata','squadre volanti imbarcate','','jet'),
 tac:V('Elicotteri pesanti','elicottero pesante','elicotteri pesanti','i più efficaci contro terra e navi','cobra'),bmb:V('Aerocisterne','aerocisterna','aerocisterne','','b52'),
 tra:V('Traghetti','traghetto','traghetti','ognuno porta 2 gruppi, oppure 1 gruppo e 1 mezzo pesante','tra'),
 dd:V('Motovedette','motovedetta','motovedette','veloci e a buon prezzo','dd'),cr:V('Mercantili armati','mercantile armato','mercantili armati','','cr'),
 ss:V('Batiscafi','batiscafo','batiscafi','','ss'),cv:V('Navi piattaforma','nave piattaforma','navi piattaforma','','cv'),bb:V('Rompighiaccio','rompighiaccio','rompighiaccio','','bb')};
export const lessico={it:{petrolio:'benzina',ferrovia:'strada',ferrovie:'strade'},en:{oil:'fuel',railway:'road',railways:'roads',railroad:'road',railroads:'roads'},es:{'petróleo':'gasolina',ferrocarril:'carretera',ferrocarriles:'carreteras'}};
