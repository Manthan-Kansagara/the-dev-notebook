import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';

const { name, site, portfolio, subjects } = JSON.parse(readFileSync(new URL('./subjects.json', import.meta.url), 'utf8'));

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [starlight({
    title: name,
    logo: { src: './src/logo.svg', alt: '' },
    routeMiddleware: './src/route.ts',
    customCss: ['@fontsource-variable/inter', '@fontsource/ibm-plex-mono', './src/styles/site.css'],
    head: [{ tag: 'script', attrs: { src: '/site.js', defer: true } }],
    credits: false,
    lastUpdated: false,
    expressiveCode: { themes: ['github-dark-default', 'github-light-default'], styleOverrides: { borderRadius: '10px' } },
    sidebar: [
      ...subjects.map(s => ({ label: s.title, items: [
        { label: 'Start here', link: `/${s.slug}/` },
        { label: 'Handbook', items: [{ autogenerate: { directory: `${s.slug}/handbook` } }] },
        { label: 'Visual guide', link: `/${s.slug}/visual/` },
        { label: 'Interview questions', link: `/${s.slug}/interview/` },
        { label: 'Cheat sheet', link: `/${s.slug}/cheatsheet/` },
        ...(s.pdfs.practice ? [{ label: 'Practice workbook', link: `/${s.slug}/practice/` }] : []),
      ] })),
      { label: 'Author’s portfolio ↗', link: portfolio },
    ],
  })],
});
