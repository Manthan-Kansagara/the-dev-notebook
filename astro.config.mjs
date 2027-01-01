import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';

const { site, portfolio, subjects } = JSON.parse(readFileSync(new URL('./subjects.json', import.meta.url), 'utf8'));

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [starlight({
    title: 'Backend Concepts at a Glance',
    customCss: ['@fontsource-variable/inter', '@fontsource/ibm-plex-mono', './src/styles/site.css'],
    head: [{ tag: 'script', attrs: { src: '/quiz.js', defer: true } }],
    credits: false,
    lastUpdated: false,
    expressiveCode: { themes: ['github-dark-default', 'github-light-default'], styleOverrides: { borderRadius: '10px' } },
    sidebar: [
      ...subjects.map(s => ({ label: s.title, collapsed: subjects.length > 1, items: [
        { label: 'Start here', link: `/${s.slug}/` },
        { label: 'Handbook', items: [{ autogenerate: { directory: `${s.slug}/handbook` } }] },
        { label: 'Visual guide', link: `/${s.slug}/visual/` },
        { label: 'Interview questions', link: `/${s.slug}/interview/` },
        { label: 'Cheat sheet', link: `/${s.slug}/cheatsheet/` },
      ] })),
      { label: 'Author’s portfolio ↗', link: portfolio },
    ],
  })],
});
