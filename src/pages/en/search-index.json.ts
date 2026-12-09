import { buildSearchIndex } from '../../lib/search';

export async function GET() {
  const items = await buildSearchIndex('en');

  return new Response(JSON.stringify({ items }), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}
