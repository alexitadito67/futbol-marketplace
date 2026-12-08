import { Link } from 'react-router-dom';

export default function PlayerCard({ item }) {
  const info = item.player;
  const stats = item.statistics[0];
  return (
    <article className="player-card">
      <div className="card-banner">
        <span className="position-badge">{stats.games.position}</span>
        <span className="rating-badge">★ {stats.games.rating ? Number(stats.games.rating).toFixed(1) : 'N/A'}</span>
      </div>
      <div className="avatar-wrapper"><img src={info.photo || '/avatar.svg'} alt={info.name} className="player-avatar" /></div>
      <div className="card-body">
        <h3 className="player-name">{info.name}</h3>
        <div className="player-team">
          {stats.team.logo && <img src={stats.team.logo} alt="" className="team-logo" />}
          <span>{stats.team.name} • {info.nationality}</span>
        </div>
        <div className="stats-row">
          {[[stats.goals.total, 'Goles'], [stats.goals.assists, 'Asist.'], [stats.games.appearences, 'Partidos']].map(([valor, etiqueta]) => (
            <div className="stat-box" key={etiqueta}><span className="stat-value">{valor ?? 'N/D'}</span><span className="stat-label">{etiqueta}</span></div>
          ))}
        </div>
        <Link className="primary-button" to={`/jugador/${info.id}`}>Ver perfil →</Link>
      </div>
    </article>
  );
}
