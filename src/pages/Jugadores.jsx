import PlayerCard from '../components/PlayerCard';

export default function Jugadores({ jugadores, total, limpiar, hayFiltros }) {
  return <main className="main-container">
    <div className="results-info"><span>Mostrando {jugadores.length} de {total} jugadores</span>
      {hayFiltros && <button className="text-button" onClick={limpiar}>Limpiar filtros ✕</button>}
    </div>
    {jugadores.length ? <div className="players-grid">
      {jugadores.map(item => <PlayerCard key={item.player.id} item={item} />)}
    </div> : <div className="empty-state"><h3>No encontramos jugadores</h3><p>Prueba otro nombre, club, país o posición.</p></div>}
  </main>;
}
