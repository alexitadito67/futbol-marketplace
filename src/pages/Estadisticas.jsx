import PlayerPhoto from '../components/PlayerPhoto';
import PhotoCredit from '../components/PhotoCredit';
import { Link } from 'react-router-dom';

export default function Estadisticas({ jugadores }) {
  return (
    <div className="main-container" style={{ marginTop: '24px' }}>
      <div className="results-info">
        <span><strong>Tabla Comparativa de Futbolistas</strong></span>
        <span>Mostrando {jugadores.length} futbolistas</span>
      </div>

      {jugadores.length === 0 ? (
        <div className="empty-state">
          <h3>No se encontraron jugadores</h3>
          <p>Intenta buscar con otro nombre, equipo o nacionalidad.</p>
        </div>
      ) : (
        <div className="table-card">
          <table className="stats-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Jugador</th>
                <th>Equipo</th>
                <th>Posición</th>
                <th>Edad</th>
                <th>Altura</th>
                <th>Peso</th>
                <th>Dorsal</th>
              </tr>
            </thead>
            <tbody>
              {jugadores.map((item, index) => {
                const info = item.player;
                const stats = item.statistics[0];
                return (
                  <tr key={info.id}>
                    <td><strong>{index + 1}</strong></td>
                    <td>
                      <div className="table-player-cell">
                        <PlayerPhoto key={info.id} info={info} className="table-avatar" />
                        <div>
                          <div><Link className="text-button" to={`/jugador/${info.id}`}>{info.name}</Link></div>
                          <small style={{ color: '#64748b', fontWeight: 'normal' }}>{info.nationality ?? 'N/D'}</small><PhotoCredit info={info} />
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {stats.team.logo && <img src={stats.team.logo} alt={stats.team.name} className="team-logo" />}
                        <span>{stats.team.name}</span>
                      </div>
                    </td>
                    <td>{stats.games.position}</td>
                    <td>{info.age ?? 'N/D'}</td>
                    <td><strong>{info.height ?? 'N/D'}</strong></td>
                    <td>{info.weight ?? 'N/D'}</td>
                    <td>
                      <span className="rating-badge">
                        {info.number ?? 'N/D'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}