# FutMarket — explorador de futbolistas

Aplicación escolar en React y React Router para explorar máximos goleadores de la Champions League, temporada 2024 (2024–2025), con API-Football. No es una plataforma de compraventa ni de apuestas.

## Ejecutar localmente
1. Instala Node.js compatible con Vite (22.12+ o 24 LTS).
2. Ejecuta `npm ci` desde la carpeta del proyecto.
3. Copia `.env.example` a `.env.local` y asigna `API_FOOTBALL_KEY` con una clave nueva de API-Football que tenga acceso a la temporada 2024. No uses el prefijo VITE_ ni subas el archivo a GitHub.
4. Ejecuta `npm run dev`. Abre la URL indicada por Vite.
5. `npm run build` y `npm run preview` permiten verificar el resultado local.

## Rutas
- `/`: catálogo, búsqueda por nombre, club y país; posición y cantidad de resultados.
- `/estadisticas`: tabla comparativa, mismos filtros.
- `/jugador/:id`: perfil individual, accesible también al recargar.
- `/equipo`: objetivo, justificación y tarjetas de integrantes.
- `*`: página 404.
- `/api/topscorers`: función de servidor que consulta API-Football.

## Completar equipo
En `src/equipo.js` agrega un objeto por integrante: `{ nombre: 'Nombre completo', bio: 'Biografía breve', foto: '/equipo/foto.jpg' }`. Guarda fotografías autorizadas en `public/equipo/`. No publiques datos o imágenes sin permiso. Los nombres y el grupo ya están incorporados; faltan fotografías autorizadas y biografías personales.

## GitHub y Vercel
El ZIP original tenía como remoto `https://github.com/alexitadito67/futbol-marketplace.git`; verifica que sea el repositorio correcto y que tengas permiso. **Revoca la clave anterior antes de publicar:** estaba en el código original y posiblemente en el historial de Git. No la reutilices. Si el repositorio ya fue publicado, eliminarla del código no elimina las copias históricas. Cada integrante debe realizar commits reales de sus aportaciones.

En Vercel, importa el repositorio, selecciona Vite, Node 22/24, `npm run build`, salida `dist`, y agrega `API_FOOTBALL_KEY` como variable de entorno del servidor. Despliega. `vercel.json` conserva las rutas del cliente y excluye `/api/` de la reescritura. Comprueba la API y las rutas directas desde la URL publicada. Si el plan de API-Football no incluye 2024, revisa la cobertura antes de la revisión escolar.

## Evidencias y verificación
`tests/fixture.json` contiene datos ficticios para pruebas; NO se usa como reemplazo de la API en la aplicación. `npm run test` verifica la función de servidor con fetch simulado. El renderizado de componentes se realizó con React en Node usando el fixture; faltan pruebas interactivas y del despliegue real porque este entorno no permitió instalar las dependencias nativas ni abrir el navegador. Las vistas renderizadas del documento no son capturas de producción.

Documentación: https://react.dev/ · https://reactrouter.com/ · https://www.api-football.com/documentation-v3 · https://vercel.com/docs/frameworks/frontend/vite
