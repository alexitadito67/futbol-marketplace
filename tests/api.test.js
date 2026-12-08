import test from 'node:test';
import assert from 'node:assert/strict';
import { consultarGoleadores } from '../server/topscorers.js';
import { readFileSync } from 'node:fs';
const fixture = JSON.parse(readFileSync(new URL('./fixture.json', import.meta.url)));
test('sin clave: error controlado', async () => assert.equal((await consultarGoleadores('')).status, 503));
test('respuesta válida y endpoint correcto', async t => {
  t.mock.method(globalThis,'fetch',async (url,options)=>{assert.match(url,/league=2&season=2024/);assert.equal(options.headers['x-apisports-key'],'clave-de-prueba');return new Response(JSON.stringify(fixture));});
  const r=await consultarGoleadores('clave-de-prueba');assert.equal(r.status,200);assert.equal(r.body.response.length,8);
});
test('error de API',async t=>{t.mock.method(globalThis,'fetch',async()=>new Response(JSON.stringify({errors:{plan:'denegado'},response:[]})));assert.equal((await consultarGoleadores('clave-de-prueba')).status,502);});
test('error de red',async t=>{t.mock.method(globalThis,'fetch',async()=>{throw Error('red');});assert.equal((await consultarGoleadores('clave-de-prueba')).status,502);});
