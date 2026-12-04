import { config, collection, fields } from '@keystatic/core';
import { CATS, CAT_KEYS, COST, NICHES } from './src/lib/taxonomy';

const tradeOptions = NICHES.map((n) => ({ label: n.name, value: n.slug }));

// Local mode while you work on your computer. On the deployed admin (production)
// or when PUBLIC_KEYSTATIC_STORAGE=github, edits are saved to GitHub as commits.
const useGithub =
  import.meta.env?.PROD || import.meta.env?.PUBLIC_KEYSTATIC_STORAGE === 'github';

export default config({
  storage: useGithub
    ? { kind: 'github', repo: 'abhijayvillodi751-HVAC/Contractormarketingideas' }
    : { kind: 'local' },
  ui: { brand: { name: 'Contractor Marketing Ideas' } },
  collections: {
    posts: collection({
      label: 'Ideas',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: 'json',
      columns: ['status', 'category', 'applicability', 'publishDate'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        status: fields.select({
          label: 'Status',
          description: 'Only "Published" ideas show on the website.',
          options: [
            { label: 'Draft', value: 'draft' },
            { label: 'Published', value: 'published' },
          ],
          defaultValue: 'draft',
        }),
        publishDate: fields.date({ label: 'Publish date' }),
        description: fields.text({
          label: 'Short description',
          description: 'One or two sentences shown on the ideas list and in Google.',
          multiline: true,
        }),
        category: fields.select({
          label: 'Category',
          description: 'Decides the color, the icon and which filter the idea shows under on the website.',
          options: CAT_KEYS.map((k) => ({ label: CATS[k].name, value: k })),
          defaultValue: 'content',
        }),
        hours: fields.integer({
          label: 'Time to set up (hours)',
          description: 'Leave empty to read it from the post text.',
          validation: { min: 1 },
        }),
        cost: fields.select({
          label: 'Cost',
          description: '"Not set" reads the cost from the post text.',
          options: [
            { label: 'Not set (read from the post)', value: 'auto' },
            ...(Object.keys(COST) as (keyof typeof COST)[]).map((k) => ({ label: COST[k].label, value: k })),
          ],
          defaultValue: 'auto',
        }),
        applicability: fields.integer({
          label: 'How well it fits ALL contractors (1 to 10)',
          description: '10 = works for every trade (ask for a review). 1 = only one trade. Mostly for sorting and your own reference.',
          validation: { min: 1, max: 10 },
        }),
        trades: fields.multiselect({
          label: 'Only for these trades (leave empty = all contractors)',
          description: 'Pick trades only when the idea does not make sense for the others. Empty means it is shown on every trade page.',
          options: tradeOptions,
        }),
        bestTrade: fields.select({
          label: 'Most applicable trade',
          description: 'The trade this idea fits best. For trade-only ideas this decides which trade page its address sits under.',
          options: [{ label: 'None in particular', value: 'none' }, ...tradeOptions],
          defaultValue: 'none',
        }),
        tradeNotes: fields.array(
          fields.object({
            trade: fields.select({ label: 'Trade', options: tradeOptions, defaultValue: 'hvac' }),
            headline: fields.text({
              label: 'Headline on this trade\'s page',
              description: 'A different headline for this trade, so the same idea does not look identical on every trade page.',
            }),
            blurb: fields.text({ label: 'Short blurb on this trade\'s page', multiline: true }),
            howItLooks: fields.text({
              label: 'How this looks in this trade (shown on the idea page)',
              description: '60 to 120 words with an example from this trade.',
              multiline: true,
            }),
          }),
          {
            label: 'How this looks in each trade',
            itemLabel: (props) => props.fields.trade.value,
          }
        ),
        sourceName: fields.text({ label: 'Source name' }),
        sourceUrl: fields.url({ label: 'Source link' }),
        html: fields.text({
          label: 'Post HTML (text and diagram)',
          description:
            'The full post as Claude wrote it, including the SVG picture. Keep the <svg> block when you edit the words.',
          multiline: true,
        }),
      },
    }),
    niches: collection({
      label: 'Trades',
      slugField: 'name',
      path: 'src/content/niches/*',
      format: 'json',
      columns: ['status'],
      schema: {
        name: fields.slug({
          name: { label: 'Trade name', description: 'The address is made from this: HVAC becomes /hvac/. It must match a trade listed in src/lib/taxonomy.ts.' },
        }),
        status: fields.select({
          label: 'Status',
          description: 'Only "Published" trades get a page.',
          options: [
            { label: 'Draft', value: 'draft' },
            { label: 'Published', value: 'published' },
          ],
          defaultValue: 'draft',
        }),
        metaDescription: fields.text({
          label: 'Google description',
          description: 'One sentence, about 150 characters. Make it different for every trade.',
          multiline: true,
        }),
        intro: fields.text({
          label: 'Intro on the trade page',
          description: 'Unique for this trade. Two or three short paragraphs: separate them with a blank line.',
          multiline: true,
        }),
        faqs: fields.array(
          fields.object({
            q: fields.text({ label: 'Question' }),
            a: fields.text({ label: 'Answer', multiline: true }),
          }),
          { label: 'Questions and answers', itemLabel: (props) => props.fields.q.value }
        ),
        seasons: fields.array(
          fields.object({
            name: fields.text({ label: 'Season' }),
            text: fields.text({ label: 'What to do' }),
          }),
          { label: 'Seasonal playbook (optional)', itemLabel: (props) => props.fields.name.value }
        ),
      },
    }),
  },
});
