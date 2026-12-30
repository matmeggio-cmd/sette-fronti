import test from 'node:test';import assert from 'node:assert/strict';import {manca} from '../www/js/fondo.js';
const c={casa:true,sw:414,sh:896,w:414,h:848};
test('striscia in fondo: misura solo quando iOS accorcia davvero la pagina',()=>{
  assert.equal(manca(c),48);assert.equal(manca({...c,h:896}),0);assert.equal(manca({...c,casa:false}),0,'nel browser le barre sono normali');
  assert.equal(manca({...c,w:896,h:414}),0,'in orizzontale');assert.equal(manca({...c,h:500}),0,'tastiera o finestra piccola')});
