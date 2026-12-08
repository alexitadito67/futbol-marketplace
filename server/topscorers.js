function errorDeProveedor(status, errors) {
  const detalle = JSON.stringify(errors ?? '').toLowerCase();
  const codigo = `HTTP ${status}`;
  if (status === 429 || /rate.limit|too many requests|requests per minute|quota|request limit|daily limit|requests limit/.test(detalle)) {
    return `API-Football: límite de solicitudes alcanzado (${codigo}). Revisa la cuota y evita reintentar repetidamente. Vercel puede compartir IP con otros usuarios.`;
  }
  if (/suspend|blocked|firewall|multi.account|forbidden|ip address|access denied/.test(detalle) || status === 403) {
    return `API-Football: acceso bloqueado o no autorizado (${codigo}). Revisa el estado de tu cuenta y consulta al soporte del proveedor.`;
  }
  if (status === 401 || /token|api.key|apikey|authentication|invalid key|missing key/.test(detalle)) {
    return `API-Football: clave rechazada (${codigo}). Usa la clave del panel directo de API-Sports, no una clave de RapidAPI.`;
  }
  if (/season|plan|subscription|temporada/.test(detalle)) {
    return `API-Football: consulta no disponible para tu plan o temporada (${codigo}). La solicitud usa Champions League, temporada 2024.`;
  }
  return `API-Football: respuesta rechazada (${codigo}). Revisa la consulta en el panel de API-Football.`;
}

export async function consultarGoleadores(key) {
  if (!key?.trim()) return { status: 503, body: { message: 'Falta configurar API_FOOTBALL_KEY en el servidor.' } };
  try {
    const res = await fetch('https://v3.football.api-sports.io/players/topscorers?league=2&season=2024', { headers: { 'x-apisports-key': key.trim() }, signal: AbortSignal.timeout(15000) });
    let data;
    try { data = await res.json(); } catch {
      return { status: 502, body: { message: errorDeProveedor(res.status, null) } };
    }
    if (!res.ok || Object.keys(data.errors || {}).length || !Array.isArray(data.response)) {
      return { status: 502, body: { message: errorDeProveedor(res.status, data.errors) } };
    }
    return { status: 200, body: { response: data.response } };
  } catch {
    return { status: 502, body: { message: 'No se pudo conectar con API-Football. Intenta nuevamente más tarde.' } };
  }
}
