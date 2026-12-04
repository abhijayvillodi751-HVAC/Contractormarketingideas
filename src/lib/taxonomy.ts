// One place that defines the categories, colors, icons and cost bands used by the
// website AND by the Keystatic editor. To add a category, add one line to CATS
// (and an icon to ICONS). It then appears in the editor and in the website filters.

export const ICONS: Record<string, string> = {
  seo: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/>',
  ads: '<path d="M4 10v4h3l7 4V6L7 10H4z"/><path d="M17.5 9a4 4 0 010 6"/>',
  content: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
  website: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  sales: '<path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
  retention: '<path d="M20 12a8 8 0 01-14 5.3M4 12a8 8 0 0114-5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
  referral: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16.5 5.2a3 3 0 010 5.6M18 14.3c2 .7 3.5 2.7 3.5 5"/>',
  brand: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/>',
};

export const GROUPS = [
  { id: 'acq', name: 'Acquisition' },
  { id: 'conv', name: 'Conversion' },
  { id: 'keep', name: 'Retention & Brand' },
] as const;

export const CATS = {
  seo: { name: 'SEO', group: 'acq', color: '#2F7DF6' },
  ads: { name: 'Ads', group: 'acq', color: '#F2503C' },
  content: { name: 'Content', group: 'acq', color: '#F2B600' },
  mail: { name: 'Direct mail', group: 'acq', color: '#E8479B' },
  website: { name: 'Website', group: 'conv', color: '#7B5CF0' },
  sales: { name: 'Sales', group: 'conv', color: '#17A673' },
  retention: { name: 'Retention', group: 'keep', color: '#10B7D4' },
  referral: { name: 'Referrals', group: 'keep', color: '#82B91F' },
  brand: { name: 'Brand', group: 'keep', color: '#FF8A1F' },
} as const;

export type CatKey = keyof typeof CATS;
export const CAT_KEYS = Object.keys(CATS) as CatKey[];
export const isCat = (k: unknown): k is CatKey => typeof k === 'string' && k in CATS;

export const COST = {
  free: { label: 'Free', rank: 0 },
  u100: { label: 'Under $100', rank: 1 },
  m500: { label: '$100 to $500', rank: 2 },
  p500: { label: 'Over $500', rank: 3 },
} as const;
export type CostKey = keyof typeof COST;
export const isCost = (k: unknown): k is CostKey => typeof k === 'string' && k in COST;

export const SEASONS = [
  { name: 'Spring', text: 'AC tune-up promos before the first heat wave.', color: '#17A673' },
  { name: 'Summer', text: 'Emergency-repair ads and same-day service messaging.', color: '#F2503C' },
  { name: 'Fall', text: 'Furnace checks and indoor air quality upsells.', color: '#FF8A1F' },
  { name: 'Winter', text: 'No-heat emergency campaigns and plan renewals.', color: '#2F7DF6' },
];

export const icon = (k: string) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] ?? ICONS.content}</svg>`;

export const CLOCK =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
export const COIN =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.4 0-2.4.7-2.4 1.8 0 2.6 5 1.2 5 4 0 1.1-1.1 1.9-2.6 1.9-1.2 0-2.2-.5-2.8-1.4M12 6.5V8m0 8v1.5"/></svg>';

export const hrsLabel = (h: number) => `${h} hr${h === 1 ? '' : 's'}`;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function fmtDate(d: string): string {
  const p = String(d || '').split('-');
  if (p.length < 3) return '';
  return `${MONTHS[+p[1] - 1] ?? ''} ${+p[2]}`;
}

// ---- Trades (the contractor types that each get their own page, like /hvac/) ----
// To add a trade: add one line here, then add a matching entry under "Trades" in the editor
// (its address must be the same as `slug`). `field` is used in labels like "Plumbing specific".
export const NICHES = [
  { slug: 'hvac', name: 'HVAC', field: 'HVAC', who: 'HVAC contractors' },
  { slug: 'plumbers', name: 'Plumbers', field: 'Plumbing', who: 'plumbers' },
  { slug: 'electricians', name: 'Electricians', field: 'Electrical', who: 'electricians' },
  { slug: 'landscapers', name: 'Landscapers', field: 'Landscaping', who: 'landscapers' },
  { slug: 'roofers', name: 'Roofers', field: 'Roofing', who: 'roofing contractors' },
  { slug: 'pest-control', name: 'Pest control', field: 'Pest control', who: 'pest control companies' },
  { slug: 'cleaners', name: 'House cleaners', field: 'Cleaning', who: 'cleaning companies' },
  { slug: 'painters', name: 'Painters', field: 'Painting', who: 'painting contractors' },
] as const;

export type NicheSlug = (typeof NICHES)[number]['slug'];
export const NICHE_SLUGS = NICHES.map((n) => n.slug) as NicheSlug[];
export const isNiche = (k: unknown): k is NicheSlug => typeof k === 'string' && NICHE_SLUGS.includes(k as NicheSlug);
export const nicheInfo = (slug: string) => NICHES.find((n) => n.slug === slug);

// A trade page is only offered to Google (indexed + in the sitemap) once it has at least this
// many ideas that are specific to that trade. Until then it shows but is marked noindex.
export const MIN_SPECIFIC_FOR_INDEX = 1;
