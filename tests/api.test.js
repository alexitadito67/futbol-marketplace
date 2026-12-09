import test from 'node:test';
import assert from 'node:assert/strict';
import { consultarGoleadores } from '../server/topscorers.js';
const perfil = (id, nombre) => ({ idPlayer: id, strPlayer: nombre, strSport: 'Soccer', strTeam: 'Club de prueba', strNationality: 'País de prueba', strPosition: 'Centre-Forward', dateBorn: '2000-01-01', strHeight: '180 cm', strWeight: '75 kg', strNumber: '9' });
const json = (data, status = 200) => new Response(JSON.stringify(data), { status });
const consultar = fetcher => consultarGoleadores({ fetcher, usarCache: false });
test('consulta pública HTTPS, 15 búsquedas y adaptación de perfiles', async () => {
  let llamadas = 0;
  const r = await consultar(async (url, opts) => {
    const u = new URL(url);
    assert.equal(u.origin, 'https://www.thesportsdb.com');
    assert.equal(u.pathname, '/api/v1/json/123/searchplayers.php');
    assert.ok(opts.signal);
    const nombre = u.searchParams.get('p');
    assert.ok(nombre);
    return json({ player: [perfil(++llamadas, nombre)] });
  });
  assert.equal(r.status, 200); assert.equal(llamadas, 15);
  assert.equal(r.body.response.length, 15); assert.equal(r.body.partial, false);
  const j = r.body.response[0];
  assert.equal(j.statistics[0].games.position, 'Delantero');
  assert.equal(j.player.height, '180 cm'); assert.match(j.player.photo, /commons\.wikimedia\.org/); assert.ok(j.player.photoCredit.licenciaUrl);
  assert.equal(j.player.name, 'Lionel Messi'); assert.equal(j.statistics[0].goals, undefined);
});
test('campos faltantes y fechas inválidas no inventan valores', async () => {
  const r = await consultar(async () => json({ player: [{ idPlayer: '1', strPlayer: 'Prueba', strSport: 'Soccer', dateBorn: '2000-02-31' }] }));
  assert.equal(r.body.response.length, 1); assert.equal(r.body.response[0].player.age, null); assert.equal(r.body.response[0].player.height, null);
});
test('respuesta parcial cuando faltan perfiles', async () => {
  const r = await consultar(async url => json({ player: url.includes('Lionel') ? [perfil(1, 'Prueba')] : null }));
  assert.equal(r.status, 200); assert.equal(r.body.partial, true); assert.ok(r.body.message);
});
test('sin perfiles: no muestra datos ficticios', async () => {
  const r = await consultar(async () => json({ player: null }));
  assert.equal(r.status, 502); assert.equal(r.body.response, undefined);
});
test('límite 429: detiene nuevas búsquedas', async () => {
  let n = 0; const r = await consultar(async () => { n++; return json({}, 429); });
  assert.equal(r.status, 429); assert.ok(n <= 4);
});
test('error de red: mensaje controlado', async () => {
  const r = await consultar(async () => { throw new Error('red'); }); assert.equal(r.status, 502);
});
test('caché y solicitudes simultáneas evitan duplicar consultas', async () => {
  let n = 0; const fetcher = async url => json({ player: [perfil(++n, new URL(url).searchParams.get('p'))] });
  const [a,b] = await Promise.all([consultarGoleadores({fetcher}), consultarGoleadores({fetcher})]);
  assert.deepEqual(a,b); assert.equal(n,15); await consultarGoleadores({fetcher}); assert.equal(n,15);
});
test('fotografías con crédito para los 15 perfiles; nombre ajeno conserva avatar', async () => {
  const r = await consultar(async url => json({player:[perfil(new URL(url).searchParams.get('p'), new URL(url).searchParams.get('p'))]}));
  assert.equal(r.body.response.length, 15);
  for (const {player:p} of r.body.response) { assert.match(p.photo,/^https:\/\/commons\.wikimedia\.org/); assert.ok(p.photoCredit.autor); assert.match(p.photoCredit.licenciaUrl,/creativecommons\.org/); }
  const otro = await consultar(async () => json({player:[perfil('otro','Jugador ajeno')]}));
  assert.equal(otro.body.response[0].player.photo, '/avatar.svg');
});
test('Wikidata completa campos ausentes sin sobrescribir datos del proveedor', async () => {
  const dato = value => [{rank:'normal',mainsnak:{snaktype:'value',datavalue:{value}}}];
  const r = await consultarGoleadores({usarCache:false, fetcher:async url=>json({player:url.includes('Lionel')?[{idPlayer:'1',strSport:'Soccer',strPlayer:'Lionel Messi',strHeight:'170 cm',strNationality:'Argentina'}]:null}), complemento:async ()=>json({entities:{Q615:{id:'Q615',sitelinks:{enwiki:{title:'Lionel Messi'}},claims:{P569:dato({time:'+1987-06-24T00:00:00Z',precision:11}),P2048:dato({amount:'+1.69',unit:'http://www.wikidata.org/entity/Q11573'}),P2067:dato({amount:'+72',unit:'http://www.wikidata.org/entity/Q11570'})}}}})});
  const p=r.body.response[0].player;
  assert.equal(p.height,'170 cm'); assert.equal(p.weight,'72 kg'); assert.equal(p.birthDate,'1987-06-24'); assert.equal(p.complemento.url,'https://www.wikidata.org/wiki/Q615');
});
