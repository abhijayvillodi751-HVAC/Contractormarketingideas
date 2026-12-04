import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';
import { CATS, COST, NICHES, isCat, isCost, isNiche, nicheInfo, MIN_SPECIFIC_FOR_INDEX, type CatKey, type CostKey, type NicheSlug } from './taxonomy';

export const reader = createReader(process.cwd(), keystaticConfig);

export const AUTHOR = 'Honest HVAC Marketing Agency';

export async function getPublishedPosts() {
  const all = await reader.collections.posts.all();
  return all
    .filter((p) => p.entry.status === 'published')
    .sort((a, b) =>
      String(b.entry.publishDate ?? '').localeCompare(String(a.entry.publishDate ?? ''))
    );
}

// Claude writes a whole HTML page. We keep only what is inside <article>,
// swap in the author name, and drop the first <h1> (the page header shows the title).
export function articleInner(html: string): string {
  const m = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
  const inner = m ? m[1] : html;
  return inner.replace(/\[AUTHOR_NAME\]/g, AUTHOR).replace(/<h1[^>]*>[\s\S]*?<\/h1>\s*/i, '');
}

const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const humanize = (slug: string) => slug.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase());

export type TradeNote = { trade: NicheSlug; headline: string; blurb: string; howItLooks: string };

export type Idea = {
  slug: string;
  title: string;
  desc: string;
  cat: CatKey;
  group: string;
  hrs: number | null;
  cost: CostKey | null;
  date: string;
  html: string;
  trades: NicheSlug[]; // empty = applies to all contractors
  bestTrade: NicheSlug | null;
  applicability: number | null;
  notes: TradeNote[];
  home: NicheSlug | null; // the trade page this idea's address sits under (null = shared /ideas/)
};

// Turn a Keystatic entry into the simple shape the pages use. Time and cost come from the
// editor fields; if those are empty we read them from the "at a glance" boxes in the post.
export function toIdea(p: { slug: string; entry: any }): Idea {
  const e = p.entry;
  const html: string = e.html ?? '';
  const rawTitle = typeof e.title === 'string' ? e.title : e.title?.name;
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const title = (rawTitle && rawTitle.trim()) || (h1 && strip(h1[1])) || humanize(p.slug);

  const cat: CatKey = isCat(e.category) ? e.category : 'content';

  let hrs: number | null = typeof e.hours === 'number' ? e.hours : null;
  if (hrs == null) {
    const m = html.match(/Time to set up<\/b>\s*(?:About\s*)?(\d+)/i);
    hrs = m ? Number(m[1]) : null;
  }

  let cost: CostKey | null = isCost(e.cost) ? e.cost : null;
  if (!cost) {
    const m = html.match(/<b>\s*Cost\s*<\/b>\s*([^<]+)/i);
    const t = m ? m[1].trim().toLowerCase() : '';
    if (t) {
      if (t.startsWith('free')) cost = 'free';
      else if (t.startsWith('under')) cost = 'u100';
      else if (t.startsWith('over')) cost = 'p500';
      else if (t.includes('to')) cost = 'm500';
    }
  }

  const trades: NicheSlug[] = Array.isArray(e.trades) ? e.trades.filter(isNiche) : [];
  const bestTrade: NicheSlug | null = isNiche(e.bestTrade) ? e.bestTrade : null;
  const notes: TradeNote[] = (Array.isArray(e.tradeNotes) ? e.tradeNotes : [])
    .filter((n: any) => isNiche(n?.trade))
    .map((n: any) => ({
      trade: n.trade,
      headline: (n.headline ?? '').trim(),
      blurb: (n.blurb ?? '').trim(),
      howItLooks: (n.howItLooks ?? '').trim(),
    }));
  const home: NicheSlug | null = trades.length
    ? bestTrade && trades.includes(bestTrade)
      ? bestTrade
      : trades[0]
    : null;

  return {
    slug: p.slug,
    title,
    desc: e.description ?? '',
    cat,
    group: CATS[cat].group,
    hrs,
    cost,
    date: String(e.publishDate ?? ''),
    html,
    trades,
    bestTrade,
    applicability: typeof e.applicability === 'number' ? e.applicability : null,
    notes,
    home,
  };
}

export async function getIdeas(): Promise<Idea[]> {
  return (await getPublishedPosts()).map(toIdea);
}

// ---- trades ----
export type Niche = {
  slug: NicheSlug;
  name: string;
  field: string;
  who: string;
  description: string;
  intro: string[];
  faqs: { q: string; a: string }[];
  seasons: { name: string; text: string }[];
};

export async function getNiches(): Promise<Niche[]> {
  const all = await reader.collections.niches.all();
  const out: Niche[] = [];
  for (const p of all) {
    if (p.entry.status !== 'published' || !isNiche(p.slug)) continue;
    const info = nicheInfo(p.slug)!;
    out.push({
      slug: p.slug,
      name: info.name,
      field: info.field,
      who: info.who,
      description: p.entry.metaDescription ?? '',
      intro: String(p.entry.intro ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean),
      faqs: (p.entry.faqs ?? []).map((f: any) => ({ q: f.q, a: f.a })),
      seasons: (p.entry.seasons ?? []).map((x: any) => ({ name: x.name, text: x.text })),
    });
  }
  // keep the order defined in taxonomy.ts
  return out.sort((a, b) => NICHES.findIndex((n) => n.slug === a.slug) - NICHES.findIndex((n) => n.slug === b.slug));
}

export const appliesTo = (idea: Idea, trade: string) => idea.trades.length === 0 || idea.trades.includes(trade as NicheSlug);
export const ideasForTrade = (ideas: Idea[], trade: string) => ideas.filter((i) => appliesTo(i, trade));
export const specificFor = (ideas: Idea[], trade: string) => ideas.filter((i) => i.trades.includes(trade as NicheSlug));
export const isIndexable = (ideas: Idea[], trade: string) => specificFor(ideas, trade).length >= MIN_SPECIFIC_FOR_INDEX;

// The one address each idea lives at.
export const ideaPath = (i: Idea) => (i.home ? `${i.home}/${i.slug}/` : `ideas/${i.slug}/`);
export const ideaHref = (i: Idea) => url(ideaPath(i));

// Headline and blurb to show on a given trade's page (falls back to the main ones).
export function shownOn(i: Idea, trade?: string) {
  const n = trade ? i.notes.find((x) => x.trade === trade) : undefined;
  return { title: n?.headline || i.title, desc: n?.blurb || i.desc };
}

export const costLabel = (c: CostKey | null) => (c ? COST[c].label : '');

export const url = (path: string) =>
  (import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '')).replace(/\/+$/, '/') ;
