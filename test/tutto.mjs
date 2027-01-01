// Le prove senza browser vogliono tutte le guerre già caricate: questa riga va prima delle altre importazioni del gioco.
// GUERRA=<teatro> carica solo quella, come fa il gioco: serve a vedere se le manca qualcosa (test/pigra.test.mjs).
import {carica,caricaTutto} from '../www/js/carica.js';
if(process.env.GUERRA)for(const k of process.env.GUERRA.split(','))await carica(k);else await caricaTutto();
