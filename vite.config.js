import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { consultarGoleadores } from './server/topscorers.js';
function middleware(server) {
  server.middlewares.use('/api/topscorers', async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    if (req.method !== 'GET') { res.statusCode = 405; res.end(JSON.stringify({ message: 'Método no permitido.' })); return; }
    const { status, body } = await consultarGoleadores();
    res.statusCode = status;
    res.end(JSON.stringify(body));
  });
}
export default defineConfig({ plugins: [react(), { name: 'futmarket-api', configureServer: middleware, configurePreviewServer: middleware }] });
