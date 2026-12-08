import { Link } from 'react-router-dom';
export default function NotFound() {
  return <main className="page-panel not-found"><div className="error-number">404</div><h1>Página no encontrada</h1><p>La página solicitada no existe. Regresa al catálogo para seguir explorando.</p><Link to="/" className="primary-button">Volver al inicio</Link></main>;
}
