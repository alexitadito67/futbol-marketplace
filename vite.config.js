import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { consultarGoleadores } from './server/topscorers.js';
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  function middleware(server) {
    server.middlewares.use('/api/topscorers', async (req, res) => {
      res.setHeader('Content-Type', 'application/json');
      if (req.method !== 'GET') { res.statusCode = 405; res.end(JSON.stringify({ message: 'Método no permitido.' })); return; }
      const { status, body } = await consultarGoleadores(process.env.API_FOOTBALL_KEY || env.API_FOOTBALL_KEY);
      res.statusCode = status;
      res.end(JSON.stringify(body));
    });
  }
  return { plugins: [react(), { name: 'futmarket-api', configureServer: middleware, configurePreviewServer: middleware }] };
});
