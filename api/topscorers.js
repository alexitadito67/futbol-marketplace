import { consultarGoleadores } from '../server/topscorers.js';
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ message: 'Método no permitido.' });
  const { status, body } = await consultarGoleadores(process.env.API_FOOTBALL_KEY);
  if (status === 200) res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  return res.status(status).json(body);
}
