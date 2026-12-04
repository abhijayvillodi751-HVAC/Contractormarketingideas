# Editing ideas with Keystatic

Ideas live in `src/content/posts/*.json`. Keystatic is the screen for editing them.

## On your computer
1. `npm install` (first time only)
2. `npm run dev`
3. Open http://localhost:4321/keystatic. Edits save straight into the files. Commit and push when you are happy.

## Public site (GitHub Pages)
GitHub Pages serves the public site only (no editor). In the GitHub repo, go to
Settings > Pages and set Source to "GitHub Actions". Every push to `main` rebuilds the site.
If the address is username.github.io/Contractor-Marketing-Ideas, add a repository variable
`BASE_PATH` = `/Contractor-Marketing-Ideas` (Settings > Secrets and variables > Actions > Variables).

## Live editor (Vercel)
GitHub Pages cannot run the editor, so deploy this same repo on Vercel (free) just for editing:
- Build command: `npm run build:admin`
- Environment variables: KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET,
  KEYSTATIC_SECRET, PUBLIC_KEYSTATIC_GITHUB_APP_SLUG
- Get those four values by running `PUBLIC_KEYSTATIC_STORAGE=github npm run dev` once and following
  the "Set up GitHub app" screen at /keystatic. It writes them to a `.env` file.
- Then open https://YOUR-VERCEL-URL/keystatic and sign in with GitHub. Saving an idea commits to the repo,
  and GitHub Pages republishes the public site.

## Posts from Make
Each post is one JSON file: title, status (draft/published), publishDate, description, category,
hours, cost, sourceName, sourceUrl, and html (the full post Claude wrote, with its diagram).

`category` must be one of: seo, ads, content, mail, website, sales, retention, referral, brand.
`cost` is one of: free, u100, m500, p500 (or leave it out). `hours` is a whole number (or leave it out).
If `hours` or `cost` are missing, the site reads them from the post's "at a glance" boxes.
Categories, colors and icons are defined in `src/lib/taxonomy.ts`.

## Trades (HVAC, plumbers, electricians...)
The site covers several trades. Each trade has its own page (for example /hvac/) with a unique intro,
questions and answers, and the ideas that fit it. Edit them in the editor under "Trades".

- To add a trade: add one line to `NICHES` in `src/lib/taxonomy.ts`, then create a matching entry under
  "Trades" in the editor (the address must match, e.g. `roofers`).
- On each idea: "Only for these trades" empty = shown on every trade page. Pick trades to limit it.
- Ideas for all contractors live once at /ideas/<name>/. Trade-only ideas live at /<trade>/<name>/.
- "How this looks in each trade" gives each trade its own headline and short blurb on its page, and a
  short section on the idea page. This keeps the same idea from looking identical on every trade page.
- A trade page is only offered to Google (sitemap, indexable) once it has at least
  `MIN_SPECIFIC_FOR_INDEX` ideas of its own (set in `src/lib/taxonomy.ts`). Until then it is marked noindex.
- The site address and name are set once in `src/lib/site.ts` (`SITE`, `SITE_NAME`).
