import { getIdeas, getNiches, isIndexable, ideaPath } from '../lib/posts';
import { SITE } from '../lib/site';

export const prerender = true;

export async function GET() {
  const ideas = await getIdeas();
  const niches = await getNiches();
  const newest = ideas[0]?.date;
  const urls: { loc: string; lastmod?: string }[] = [
    { loc: `${SITE}/`, lastmod: newest },
    { loc: `${SITE}/ideas/`, lastmod: newest },
    // trade pages only once they have enough of their own ideas
    ...niches.filter((n) => isIndexable(ideas, n.slug)).map((n) => ({ loc: `${SITE}/${n.slug}/`, lastmod: newest })),
    ...ideas.map((i) => ({ loc: `${SITE}/${ideaPath(i)}`, lastmod: i.date })),
  ];
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n') +
    `\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
