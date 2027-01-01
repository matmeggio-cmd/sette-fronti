// Chi ospita non si prende i risultati degli invitati: ogni dispositivo registra solo le proprie nazioni.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {registra} from '../www/js/carriera.js';
const ui=readFileSync(new URL('../www/js/ui.js',import.meta.url),'utf8');
test('le nazioni del dispositivo si scelgono in un punto solo, invitati esclusi',()=>{assert.match(ui,/const mie=n=>!!g\.nat\[n\]&&!g\.nat\[n\]\.ai&&\(mine\?mine\.includes\(n\):!hub\.seat\[n\]\)/);assert.match(ui,/io:ORDER\.filter\(mie\)/);assert.match(ui,/const m=ORDER\.some\(n=>mie\(n\)/)});
test('conti ricevuti da chi ospita: valgono solo quelli scritti nel messaggio',()=>{const g={cfg:{scen:'1942',lv:'norm',pid:'zz9911'},round:9,trad:[],log:[{t:'Patto con l’Italia rispettato fino in fondo: +1 medaglia.'}],nat:{UK:{ai:false},GER:{ai:false}},loss:{UK:1,GER:4}};const x=registra(null,{t:'fine',g,won:true,io:['UK'],altri:1,remoto:true,sta:{navi:2,aerei:1,difese:3}});assert.deepEqual(x.c.k,{na:2,ae:1,di:3,mp:1});assert.equal(x.c.parola,1);assert.equal(x.c.l['1942'],1);assert.equal(registra(null,{t:'fine',g,won:true,io:['UK'],altri:1,sta:{}}).c.parola,undefined)});
