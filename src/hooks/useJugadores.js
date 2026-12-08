import { useEffect, useState } from 'react';

export default function useJugadores() {
  const [estado, setEstado] = useState({ jugadores: [], cargando: true, error: '' });
  const [intento, setIntento] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function cargar() {
      try {
        const res = await fetch('/api/topscorers', { signal: controller.signal });
        const data = await res.json();
        if (!res.ok || !Array.isArray(data.response)) throw new Error(data.message || 'No se pudo consultar la API.');
        setEstado({ jugadores: data.response.filter(x => x?.player && x.statistics?.[0]?.games && x.statistics[0].team && x.statistics[0].goals), cargando: false, error: '' });
      } catch (err) {
        if (err.name !== 'AbortError') setEstado({ jugadores: [], cargando: false, error: err.message });
      }
    }
    cargar();
    return () => controller.abort();
  }, [intento]);
  function reintentar() {
    setEstado({ jugadores: [], cargando: true, error: '' });
    setIntento(i => i + 1);
  }
  return { ...estado, reintentar };
}
