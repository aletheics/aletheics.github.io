import { buildSearchIndex } from '../lib/search';

export async function GET() {
  const items = await buildSearchIndex('zh');

  return new Response(JSON.stringify({ items }), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}
