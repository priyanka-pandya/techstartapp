import type { VercelRequest, VercelResponse } from '@vercel/node';
import { fetchTechNews } from '../server/newsService.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { status, body } = await fetchTechNews(
    typeof req.query.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(req.query.date) ? req.query.date : undefined,
    undefined // ignore ?refresh=1 in production so nobody can bypass the cache
  );
  if (status === 200) res.setHeader('Cache-Control', 'public, s-maxage=1500, stale-while-revalidate=300');
  res.status(status).json(body);
}
