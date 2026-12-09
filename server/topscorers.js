import { buscarFoto } from './fotos.js';
import { complementarPerfiles } from './complemento.js';
const BASE = 'https://www.thesportsdb.com/api/v1/json/123/searchplayers.php';
const nombres = [
  'Lionel Messi', 'Cristiano Ronaldo', 'Kylian Mbappe', 'Erling Haaland',
  'Vinicius Junior', 'Jude Bellingham', 'Mohamed Salah', 'Harry Kane',
  'Kevin De Bruyne', 'Robert Lewandowski', 'Luka Modric', 'Neymar',
  'Virgil van Dijk', 'Thibaut Courtois', 'Rodri'
];

const texto = valor => typeof valor === 'string' && valor.trim() ? valor.trim() : null;
function edad(fecha) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha || '')) return null;
  const nacimiento = new Date(fecha + 'T00:00:00Z');
  const hoy = new Date();
  if (!Number.isFinite(nacimiento.getTime()) || nacimiento.toISOString().slice(0, 10) !== fecha || nacimiento > hoy) return null;
  let anos = hoy.getUTCFullYear() - nacimiento.getUTCFullYear();
  if (hoy.toISOString().slice(5, 10) < fecha.slice(5)) anos--;
  return anos;
}
function posicion(valor) {
  const original = texto(valor);
  if (!original) return 'N/D';
  const p = original.toLowerCase();
  if (/goalkeeper|goal keeper/.test(p)) return 'Portero';
  if (/back|defen[cs]/.test(p)) return 'Defensa';
  if (/midfield/.test(p)) return 'Mediocampista';
  if (/forward|striker|winger|attack/.test(p)) return 'Delantero';
  return original;
}
function adaptar(p) {
  const fecha = texto(p.dateBorn);
  const foto = buscarFoto(p.strPlayer, p.strPlayerAlternate);
  return {
    player: {
      id: String(p.idPlayer), name: texto(p.strPlayer), nationality: texto(p.strNationality),
      photo: foto?.url || '/avatar.svg', photoCredit: foto, age: edad(fecha), birthDate: edad(fecha) === null ? null : fecha,
      alternateName: texto(p.strPlayerAlternate), status: texto(p.strStatus), signedDate: texto(p.dateSigned),
      formerTeam: texto(p.strFormerTeam), secondaryTeam: texto(p.strTeam2),
      birthLocation: texto(p.strBirthLocation), height: texto(p.strHeight), weight: texto(p.strWeight),
      number: texto(p.strNumber), positionDetail: texto(p.strPosition)
    },
    statistics: [{
      team: { name: texto(p.strTeam) || 'N/D' },
      games: { position: posicion(p.strPosition) }
    }]
  };
}

// Cache de perfiles reales; evita repetir todas las búsquedas en cada navegación.
let cache = null;
let pendiente = null;
async function cargarCatalogo(fetcher, complemento) {
  const resultados = new Array(nombres.length);
  let indice = 0;
  let fallos = 0;
  let limitado = false;
  const limite = AbortSignal.timeout(12000);
  async function trabajador() {
    while (indice < nombres.length && !limitado && !limite.aborted) {
      const i = indice++;
      try {
        const url = `${BASE}?p=${encodeURIComponent(nombres[i])}`;
        const res = await fetcher(url, { signal: AbortSignal.any([limite, AbortSignal.timeout(4500)]), headers: { Accept: 'application/json' } });
        if (res.status === 429) limitado = true;
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const jugador = Array.isArray(data.player) && data.player.find(p => p && p.strSport === 'Soccer' && p.idPlayer && texto(p.strPlayer));
        if (jugador) resultados[i] = adaptar(jugador);
        else fallos++;
      } catch { fallos++; }
    }
  }
  await Promise.all(Array.from({ length: 4 }, trabajador));
  fallos += nombres.length - indice;
  const response = [...new Map(resultados.filter(Boolean).map(j => [j.player.id, j])).values()];
  if (!response.length) return { status: limitado ? 429 : 502, body: { message: limitado ? 'TheSportsDB alcanzó su límite de consultas. Espera un minuto antes de reintentar.' : 'TheSportsDB no devolvió perfiles disponibles. Revisa tu conexión o intenta más tarde.' } };
  if (complemento) await complementarPerfiles(response, complemento, edad);
  return { status: 200, body: { response, source: 'TheSportsDB', partial: fallos > 0, message: fallos > 0 ? 'El proveedor no devolvió todos los perfiles. Se muestran únicamente los datos recibidos.' : '' } };
}

export async function consultarGoleadores({ fetcher = globalThis.fetch, usarCache = true, complemento = fetcher === globalThis.fetch ? globalThis.fetch : null } = {}) {
  if (!usarCache) return cargarCatalogo(fetcher, complemento);
  if (cache && Date.now() < cache.hasta) return cache.resultado;
  if (!pendiente) {
    pendiente = cargarCatalogo(fetcher, complemento).then(resultado => {
      if (resultado.status === 200) cache = { resultado, hasta: Date.now() + (resultado.body.partial ? 60000 : 3600000) };
      else if (cache) return { status: 200, body: { ...cache.resultado.body, partial: true, message: 'No se pudo actualizar el catálogo; se muestran los últimos perfiles recibidos de TheSportsDB.' } };
      return resultado;
    }).finally(() => { pendiente = null; });
  }
  return pendiente;
}
