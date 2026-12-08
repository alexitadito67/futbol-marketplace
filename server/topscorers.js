export async function consultarGoleadores(key) {
  if (!key) return { status: 503, body: { message: 'Falta configurar API_FOOTBALL_KEY en el servidor.' } };
  try {
    const res = await fetch('https://v3.football.api-sports.io/players/topscorers?league=2&season=2024', { headers: { 'x-apisports-key': key }, signal: AbortSignal.timeout(15000) });
    const data = await res.json();
    if (!res.ok || Object.keys(data.errors || {}).length || !Array.isArray(data.response)) return { status: 502, body: { message: 'API-Football rechazó la consulta. Verifica la clave, el plan y la temporada disponible.' } };
    return { status: 200, body: { response: data.response } };
  } catch {
    return { status: 502, body: { message: 'No se pudo conectar con API-Football. Intenta nuevamente.' } };
  }
}
