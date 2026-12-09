import { useState } from 'react';
import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
import Estadisticas from './pages/Estadisticas';
import Jugadores from './pages/Jugadores';
import DetalleJugador from './pages/DetalleJugador';
import Equipo from './pages/Equipo';
import NotFound from './pages/NotFound';
import SearchToolbar from './components/SearchToolbar';
import useJugadores from './hooks/useJugadores';
import './App.css';

const normalizar = valor => String(valor ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function App() {
  const { jugadores, cargando, error, aviso, reintentar } = useJugadores();
  const [busqueda, setBusqueda] = useState('');
  const [posicion, setPosicion] = useState('Todas');
  const [cantidad, setCantidad] = useState('Todos');
  const { pathname } = useLocation();
  const mostrarFiltros = pathname === '/' || pathname === '/estadisticas';
  const posiciones = [...new Set(jugadores.map(x => x.statistics[0].games.position).filter(Boolean))].sort();
  const jugadoresFiltrados = jugadores.filter(({ player, statistics: [stats] }) => {
    const texto = normalizar(busqueda.trim());
    return [player.name, stats.team.name, player.nationality].some(v => normalizar(v).includes(texto)) &&
      (posicion === 'Todas' || stats.games.position === posicion);
  });
  const visibles = cantidad === 'Todos' ? jugadoresFiltrados : jugadoresFiltrados.slice(0, Number(cantidad));
  function limpiar() { setBusqueda(''); setPosicion('Todas'); setCantidad('Todos'); }
  function vista(elemento) {
    if (cargando) return <main className="page-panel" role="status">Cargando catálogo de jugadores...</main>;
    if (error) return <main className="page-panel" role="alert"><h2>No se pudo cargar el catálogo</h2><p>{error}</p><button className="primary-button" onClick={reintentar}>Reintentar</button></main>;
    return elemento;
  }
  return <div>
    <nav className="navbar"><NavLink to="/" className="navbar-brand">⚽ Fut<span>Market</span></NavLink><div className="navbar-links">
      <NavLink to="/" end className="nav-link">Explorar Jugadores</NavLink>
      <NavLink to="/estadisticas" className="nav-link">Comparar Jugadores</NavLink>
      <NavLink to="/equipo" className="nav-link">¿Quiénes somos?</NavLink>
    </div></nav>
    {mostrarFiltros && <header className="hero-section"><p className="hero-kicker">CATÁLOGO INTERNACIONAL DE FUTBOLISTAS</p><h1>Marketplace &amp; Scouting de Élite</h1><p>Explora y compara perfiles, equipos y posiciones de futbolistas.</p><SearchToolbar {...{busqueda,setBusqueda,posicion,setPosicion,cantidad,setCantidad,posiciones}} /></header>}
    {aviso && mostrarFiltros && <div className="main-container" role="status"><p className="results-info">{aviso}</p></div>}
    <Routes>
      <Route path="/" element={vista(<Jugadores jugadores={visibles} total={jugadores.length} limpiar={limpiar} hayFiltros={!!busqueda || posicion !== 'Todas' || cantidad !== 'Todos'} />)} />
      <Route path="/estadisticas" element={vista(<Estadisticas jugadores={visibles} />)} />
      <Route path="/jugador/:id" element={vista(<DetalleJugador jugadores={jugadores} />)} />
      <Route path="/equipo" element={<Equipo />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <footer className="footer">FutMarket · Proyecto escolar · Fuentes: TheSportsDB y Wikidata · Fotografías: Wikimedia Commons (créditos en cada perfil) · Datos de perfiles, no estadísticas en vivo</footer>
  </div>;
}
