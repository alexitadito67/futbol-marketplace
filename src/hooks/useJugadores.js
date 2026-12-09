import { useEffect, useState } from 'react';

export default function useJugadores() {
  const [estado, setEstado] = useState({ jugadores: [], cargando: true, error: '', aviso: '' });
  const [intento, setIntento] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function cargar() {
      try {
        const res = await fetch('/api/topscorers', { signal: controller.signal });
        const data = await res.json();
        if (!res.ok || !Array.isArray(data.response)) throw new Error(data.message || 'No se pudo consultar la API.');
        setEstado({ jugadores: data.response.filter(x => x?.player && x.statistics?.[0]?.games && x.statistics[0].team), cargando: false, error: '', aviso: data.message || '' });
      } catch (err) {
        if (err.name !== 'AbortError') setEstado({ jugadores: [], cargando: false, error: err.message, aviso: '' });
      }
    }
    cargar();
    return () => controller.abort();
  }, [intento]);
  function reintentar() {
    setEstado({ jugadores: [], cargando: true, error: '', aviso: '' });
    setIntento(i => i + 1);
  }
  return { ...estado, reintentar };
}
