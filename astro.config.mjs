import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

// The admin (Keystatic) is switched on for `npm run dev` and for the admin deploy
// (KEYSTATIC_ADMIN=true). The public GitHub Pages build leaves it off, so it stays 100% static.
const admin =
  process.env.KEYSTATIC_ADMIN === 'true' || process.argv.includes('dev');

// On Vercel the admin needs a server adapter (it handles the GitHub login).
let adapter;
if (admin && process.env.VERCEL) {
  adapter = (await import('@astrojs/vercel')).default();
}

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  integrations: admin ? [react(), keystatic()] : [],
  adapter,
});
