import { Link, useParams } from 'react-router-dom';

export default function DetalleJugador({ jugadores }) {
  const { id } = useParams();
  const item = jugadores.find(x => String(x.player.id) === id);
  if (!item) return <main className="page-panel"><h1>Jugador no encontrado</h1><p>Este perfil no pertenece al catálogo disponible.</p><Link className="primary-button" to="/">Regresar al listado</Link></main>;
  const { player: info, statistics: [stats] } = item;
  return <main className="page-panel detail-panel">
    <Link className="text-button" to="/">← Regresar al listado</Link>
    <div className="detail-header"><img className="player-avatar detail-avatar" src={info.photo || '/avatar.svg'} alt={info.name} /><div><p className="eyebrow">PERFIL DE JUGADOR</p><h1>{info.name}</h1><p>{stats.team.name} · {info.nationality} · {stats.games.position}</p></div></div>
    <h2>Información personal</h2><div className="detail-grid">
      {[[ 'Nombre completo', [info.firstname,info.lastname].filter(Boolean).join(' ') || info.name], ['Edad reportada',info.age], ['Nacionalidad',info.nationality], ['Altura',info.height], ['Peso',info.weight], ['Competición',stats.league?.name || 'Champions League'], ['Temporada',stats.league?.season || 2024]].map(([k,v]) => <div className="detail-stat" key={k}><small>{k}</small><strong>{v ?? 'N/D'}</strong></div>)}
    </div><h2>Rendimiento</h2><div className="detail-grid">
      {[[ 'Goles',stats.goals.total], ['Asistencias',stats.goals.assists], ['Partidos',stats.games.appearences], ['Minutos',stats.games.minutes], ['Rating',stats.games.rating ? Number(stats.games.rating).toFixed(2) : null], ['Tiros',stats.shots?.total]].map(([k,v]) => <div className="detail-stat" key={k}><small>{k}</small><strong>{v ?? 'N/D'}</strong></div>)}
    </div>
  </main>;
}
