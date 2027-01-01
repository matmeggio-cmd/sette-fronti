// le scelte di «Nuova partita»: si salvano a ogni tocco, mappa per mappa, e un file estraneo non le può rompere
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';
import {pulite,segna,riporta,vale} from '../www/js/scelte.js';import {SCEN} from '../www/js/modes.js';import * as SV from '../www/js/salva.js';
const base={human:['GER'],combat:'d6',dv:1,victory:'vc',hot:false,speed:1,scen:'1942',mods:{cmd:1,pat:1},lv:'norm'};
test('scelte: ogni mappa ricorda le sue nazioni e il suo obiettivo',()=>{let x=segna(null,{...base,scen:'alamein',lv:'hard',victory:'cap'},new Set(['HUK','HAN']));x=segna(x,{...base,scen:'1942',lv:'hard'},['UK']);
  let c=riporta(base,x);assert.equal(c.scen,'1942');assert.deepEqual(c.human,['UK']);assert.equal(c.lv,'hard');assert.equal(c.victory,'vc');
  c=riporta(base,{...x,scen:'alamein'});assert.deepEqual(c.human,['HUK','HAN']);assert.equal(c.victory,'cap')});
test('scelte: senza nulla di salvato restano quelle di partenza',()=>{assert.equal(riporta(base,null),base);assert.equal(pulite([]),null)});
test('scelte: i valori che il gioco non conosce si scartano',()=>{const x=pulite({scen:'luna',ul:'ardenne',lv:'dio',combat:'d20',tm:9,mods:{cmd:1,falso:1},m:{alamein:{n:['HUK','GER',7],v:'lim'},'1942':{n:'UK',v:'lim'},luna:{n:['UK']}}});
  assert.equal(x.scen,undefined);assert.equal(x.ul,'ardenne');assert.equal(x.lv,undefined);assert.equal(x.combat,undefined);assert.deepEqual(x.mods,{cmd:1});assert.deepEqual(x.m,{alamein:{n:['HUK']},'1942':{v:'lim'}});for(const s in SCEN)assert.ok(vale(s,'cap'))});
test('scelte: entrano nella copia di sicurezza e ne escono uguali',()=>{const x=segna(null,{...base,scen:'east',lv:'easy'},['USSR']),L={'settefronti.scelte':JSON.stringify(x),'settefronti.ardenne.1.lv':'2'},r=SV.leggi(SV.esporta({getItem:k=>L[k]??null}));assert.equal(r.err,undefined);assert.deepEqual(r.dati.scelte,x);assert.equal(r.dati['ardenne.1.lv'],2)});
