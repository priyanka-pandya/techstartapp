import type { VercelRequest, VercelResponse } from '@vercel/node';
import { fetchGeminiTechNews } from '../../server/newsService.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { status, body } = await fetchGeminiTechNews(req.query.lang);
  if (status === 200) res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=300');
  res.status(status).json(body);
}
