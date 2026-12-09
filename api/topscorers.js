import { consultarGoleadores } from '../server/topscorers.js';

export const maxDuration = 30;
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ message: 'Método no permitido.' });
  const { status, body } = await consultarGoleadores();
  if (status === 200) res.setHeader('Cache-Control', body.partial ? 's-maxage=60' : 's-maxage=3600, stale-while-revalidate=86400');
  else res.setHeader('Cache-Control', 'no-store');
  return res.status(status).json(body);
}
