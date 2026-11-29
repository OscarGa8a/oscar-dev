// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';
import { cpSync, rmSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { routePairs } from './src/config/routes.ts';

const SITE = 'https://oscardev.co';
// hreflang alternates per URL pair (ES and EN slugs differ, so the built-in i18n option can't pair them).
/** @param {string} url */
const pairFor = (url) => {
  const path = new URL(url).pathname;
  return routePairs.find((r) => r.es === path || r.en === path);
};

if (!process.env.PUBLIC_CLOUDINARY_CLOUD_NAME) {
  process.env.PUBLIC_CLOUDINARY_CLOUD_NAME = 'dsd6blpz0';
}

// Astro emits src/pages/en/404.astro as en/404/index.html, but Cloudflare Pages only treats a file named
// 404.html as a custom not-found page (it serves the closest one up the tree). Move it to en/404.html.
const nested404 = {
  name: 'nested-404-html',
  hooks: {
    /** @param {{ dir: URL }} ctx */
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      const from = `${root}en/404/index.html`;
      if (!existsSync(from)) return;
      cpSync(from, `${root}en/404.html`);
      rmSync(`${root}en/404`, { recursive: true, force: true });
    },
  },
};

export default defineConfig({
  site: 'https://oscardev.co',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    icon(),
    nested404,
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const pair = pairFor(item.url);
        if (pair) {
          item.links = [
            { lang: 'es', url: SITE + pair.es },
            { lang: 'en', url: SITE + pair.en },
            { lang: 'x-default', url: SITE + pair.es },
          ];
        }
        return item;
      },
    }),
  ],
  image: {
    remotePatterns: [{ protocol: 'https', hostname: 'res.cloudinary.com' }],
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
