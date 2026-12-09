# FutMarket — explorador de futbolistas

Proyecto escolar de React y React Router. Consulta perfiles internacionales con TheSportsDB (clave pública 123, sin registro). La lista contiene una selección de nombres que se consultan en la API; no se inventan perfiles ni estadísticas. Las fotografías de referencia proceden de Wikimedia Commons, con créditos y licencia enlazados en cada perfil; si no cargan, aparece el avatar local. El plan gratuito es para desarrollo y pruebas; la demo escolar no es un servicio comercial. Límite documentado: 30 consultas por minuto, con caché para reducir solicitudes repetidas.

## Ejecutar
1. Node.js 22.12+ o 24 LTS.
2. `npm ci` (o `npm install`).
3. `npm run dev` y abrir la URL indicada por Vite.
4. `npm test` ejecuta pruebas simuladas de la API; `npm run build` compila y `npm run preview` sirve el resultado local.

## Rutas
- `/`: catálogo, búsqueda por nombre, club y país; posición y cantidad de resultados.
- `/estadisticas`: tabla comparativa de perfiles.
- `/jugador/:id`: perfil individual.
- `/equipo`: equipo, objetivo y justificación.
- `*`: página 404.
- `/api/topscorers`: función de servidor que consulta TheSportsDB (nombre de ruta conservado por compatibilidad).

## Vercel
Subir código actualizado, sin `node_modules`, `dist`, `.env.local` ni claves. Seleccionar Vite, Node 22/24, comando `npm run build`, directorio de salida `dist`. No se requiere ninguna variable de entorno; quitar `API_FOOTBALL_KEY` de Vercel y revocar la clave anterior si sigue activa. `vercel.json` conserva las rutas directas de React Router. Tras el despliegue, visitar `/api/topscorers` y comprobar que devuelve `response` con perfiles reales, y luego verificar las rutas de la app.

## Alcance y pruebas
El plan gratuito no proporciona las estadísticas de goles, asistencias y rating de la API anterior. Las tarjetas, la tabla y el detalle muestran edad, altura, peso, equipo, posición y dorsal cuando el proveedor los devuelve; los campos ausentes se indican con N/D. Cuando faltan fecha de nacimiento, altura, peso, lugar de nacimiento o nacionalidad, se intenta completar esos datos con Wikidata (API pública, sin clave); cada perfil enlaza a la fuente complementaria cuando se utiliza. No se usa Wikidata para inferir rendimiento o clubes actuales. Las consultas son concurrentes con un límite y tiempo de espera, y los resultados parciales se identifican en pantalla. No se incluyen datos ficticios en producción. Las pruebas automatizadas simulan el servicio externo; la conexión real debe comprobarse en el despliegue. Actualizar el documento técnico previo para reflejar el cambio de proveedor y las nuevas evidencias.

Documentación: https://react.dev/ · https://reactrouter.com/ · https://api.thesportsdb.com/docs/api · https://vercel.com/docs/frameworks/frontend/vite
