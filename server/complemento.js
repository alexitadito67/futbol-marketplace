import { normalizarNombre } from './fotos.js';

const titulos = {
  lionelmessi: 'Lionel Messi', cristianoronaldo: 'Cristiano Ronaldo', kylianmbappe: 'Kylian Mbappé',
  erlinghaaland: 'Erling Haaland', viniciusjunior: 'Vinícius Júnior', judebellingham: 'Jude Bellingham',
  mohamedsalah: 'Mohamed Salah', harrykane: 'Harry Kane', kevindebruyne: 'Kevin De Bruyne',
  robertlewandowski: 'Robert Lewandowski', lukamodric: 'Luka Modrić', neymar: 'Neymar',
  virgilvandijk: 'Virgil van Dijk', thibautcourtois: 'Thibaut Courtois', rodri: 'Rodri (footballer, born 1996)'
};
function valor(entidad, propiedad) {
  const claims = (entidad.claims?.[propiedad] || []).filter(c => c.rank !== 'deprecated' && c.mainsnak?.snaktype === 'value');
  const preferred = claims.filter(c => c.rank === 'preferred');
  return (preferred.length ? preferred : claims)[0]?.mainsnak?.datavalue?.value;
}
function cantidad(v, tipo) {
  const n = Number(v?.amount);
  if (!Number.isFinite(n) || n <= 0) return null;
  const unidad = v?.unit?.split('/').pop();
  if (tipo === 'altura') {
    const cm = unidad === 'Q11573' ? n * 100 : unidad === 'Q174728' ? n : null;
    return cm && cm > 100 && cm < 250 ? `${Math.round(cm)} cm` : null;
  }
  return unidad === 'Q11570' && n > 30 && n < 200 ? `${Math.round(n)} kg` : null;
}
function fecha(v) {
  const f = /^\+(\d{4}-\d{2}-\d{2})T/.exec(v?.time || '')?.[1];
  return v?.precision >= 11 && f ? f : null;
}
export async function complementarPerfiles(response, fetcher = globalThis.fetch, calcularEdad) {
  const faltantes = response.filter(({player:p}) => p.photoCredit?.nombre && (!p.birthDate || !p.height || !p.weight || !p.birthLocation || !p.nationality));
  const buscados = [...new Set(faltantes.map(({player:p}) => titulos[normalizarNombre(p.photoCredit.nombre)]).filter(Boolean))];
  if (!buscados.length) return;
  const base = 'https://www.wikidata.org/w/api.php';
  const cargar = async params => {
    const url = `${base}?${new URLSearchParams({ action: 'wbgetentities', format: 'json', ...params })}`;
    const r = await fetcher(url, { signal: AbortSignal.timeout(5000), headers: { Accept:'application/json', 'User-Agent':'FutMarketSchoolProject/1.0 (educational demo)' } });
    if (!r.ok) throw new Error('Wikidata no disponible');
    const data = await r.json();
    return Object.values(data.entities || {}).filter(e => e.id && !('missing' in e));
  };
  try {
    const entidades = await cargar({ sites:'enwiki', titles:buscados.join('|'), props:'claims|sitelinks|labels', sitefilter:'enwiki', languages:'en|es', redirects:'yes' });
    const pendientes = [];
    for (const {player:p} of faltantes) {
      const titulo = titulos[normalizarNombre(p.photoCredit.nombre)];
      const key = normalizarNombre(p.photoCredit.nombre);
      const entidad = entidades.find(e => e.sitelinks?.enwiki?.title === titulo || [e.labels?.en?.value,e.labels?.es?.value].some(v => normalizarNombre(v) === key));
      if (!entidad) continue;
      const cambios = [];
      const guardar = (campo, dato) => { if (!p[campo] && dato) { p[campo]=dato; cambios.push(campo); } };
      const f = fecha(valor(entidad,'P569'));
      if (!p.birthDate && calcularEdad(f) !== null) { guardar('birthDate', f); p.age = calcularEdad(f); cambios.push('age'); }
      guardar('height', cantidad(valor(entidad,'P2048'),'altura'));
      guardar('weight', cantidad(valor(entidad,'P2067'),'peso'));
      const lugar = !p.birthLocation ? valor(entidad,'P19')?.id : null;
      const pais = !p.nationality ? (valor(entidad,'P1532') || valor(entidad,'P27'))?.id : null;
      if (cambios.length) p.complemento = { url:`https://www.wikidata.org/wiki/${entidad.id}`, campos:cambios };
      if (lugar || pais) pendientes.push({p, lugar, pais, entidad, cambios, guardar});
    }
    const ids = [...new Set(pendientes.flatMap(x => [x.lugar,x.pais]).filter(x => /^Q\d+$/.test(x || '')))];
    if (ids.length) {
      const lugares = await cargar({ ids:ids.join('|'), props:'labels', languages:'es|en' });
      const etiqueta = id => { const e=lugares.find(x=>x.id===id); return e?.labels?.es?.value || e?.labels?.en?.value; };
      for (const {p,lugar,pais,entidad,cambios,guardar} of pendientes) {
        guardar('birthLocation',etiqueta(lugar)); guardar('nationality',etiqueta(pais));
        if (cambios.length) p.complemento = {url:`https://www.wikidata.org/wiki/${entidad.id}`, campos:cambios};
      }
    }
  } catch { /* Si falla la fuente complementaria, conservar el catálogo real recibido. */ }
}
