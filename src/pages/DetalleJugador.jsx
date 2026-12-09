import PlayerPhoto from '../components/PlayerPhoto';
import PhotoCredit from '../components/PhotoCredit';
import { Link, useParams } from 'react-router-dom';

export default function DetalleJugador({ jugadores }) {
  const { id } = useParams();
  const item = jugadores.find(x => String(x.player.id) === id);
  if (!item) return <main className="page-panel"><h1>Jugador no encontrado</h1><p>Este perfil no pertenece al catálogo disponible.</p><Link className="primary-button" to="/">Regresar al listado</Link></main>;
  const { player: info, statistics: [stats] } = item;
  return <main className="page-panel detail-panel">
    <Link className="text-button" to="/">← Regresar al listado</Link>
    <div className="detail-header"><PlayerPhoto key={info.id} info={info} className="player-avatar detail-avatar" /><div><p className="eyebrow">PERFIL DE JUGADOR</p><h1>{info.name}</h1><p>{stats.team.name} · {info.nationality ?? 'N/D'} · {stats.games.position}</p><PhotoCredit info={info} /></div></div>
    <h2>Información personal</h2><div className="detail-grid">
      {[[ 'Nombre', info.name], ['Edad', info.age], ['Nacimiento', info.birthDate], ['Lugar de nacimiento', info.birthLocation], ['Nacionalidad', info.nationality], ['Altura', info.height], ['Peso', info.weight], ['Nombre alternativo', info.alternateName]].filter(([,v]) => v !== null && v !== undefined && v !== '' && v !== 'N/D').map(([k,v]) => <div className="detail-stat" key={k}><small>{k}</small><strong>{v ?? 'N/D'}</strong></div>)}
    </div><h2>Perfil deportivo</h2><div className="detail-grid">
      {[[ 'Equipo reportado', stats.team.name], ['Posición', stats.games.position], ['Posición original', info.positionDetail], ['Dorsal reportado', info.number], ['Estado', info.status], ['Fecha de fichaje', info.signedDate], ['Equipo anterior', info.formerTeam], ['Segundo equipo reportado', info.secondaryTeam]].filter(([,v]) => v !== null && v !== undefined && v !== '' && v !== 'N/D').map(([k,v]) => <div className="detail-stat" key={k}><small>{k}</small><strong>{v ?? 'N/D'}</strong></div>)}
    </div><p>Se muestran los campos disponibles del proveedor; los datos ausentes no se inventan. Fuente: TheSportsDB. {info.complemento && <>Datos complementarios: <a className="text-button" href={info.complemento.url} target="_blank" rel="noreferrer">Wikidata</a>. </>}Los datos pueden no estar actualizados; el acceso gratuito no incluye estadísticas de rendimiento por temporada.</p>
  </main>;
}
