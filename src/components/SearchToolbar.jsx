export default function SearchToolbar({ busqueda, setBusqueda, posicion, setPosicion, cantidad, setCantidad, posiciones }) {
  return <div className="search-toolbar">
    <div className="search-input-wrapper">
      <span className="search-icon" aria-hidden="true">🔍</span>
      <input aria-label="Buscar jugador, club o país" className="search-input" placeholder="Buscar jugador, club o país..." value={busqueda} onChange={e => setBusqueda(e.target.value)} />
    </div>
    <select aria-label="Filtrar por posición" className="filter-select" value={posicion} onChange={e => setPosicion(e.target.value)}>
      <option value="Todas">Todas las posiciones</option>
      {posiciones.map(p => <option key={p} value={p}>{({ Attacker:'Delanteros', Midfielder:'Mediocampistas', Defender:'Defensas', Goalkeeper:'Porteros' })[p] || p}</option>)}
    </select>
    <select aria-label="Cantidad de jugadores" className="filter-select" value={cantidad} onChange={e => setCantidad(e.target.value)}>
      <option value="6">Mostrar 6</option><option value="12">Mostrar 12</option><option value="20">Mostrar 20</option><option value="Todos">Mostrar todos</option>
    </select>
  </div>;
}
