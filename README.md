# Backend Concepts at a Glance

Study notes as a website: handbooks, interview questions, visual guides and cheat sheets. Built with Astro Starlight.

## Update the notes

1. `npm install`
2. `npm run import` reads the master notes listed in `subjects.json`, applies the wording changes in `cleanup/`, draws diagrams and writes `src/content/docs`. Needs Google Chrome.
3. `npm run pdf` rebuilds the PDFs into `public/pdf` (not in Git). Upload them as a GitHub release and set `pdfBase` in `subjects.json` to its download address.
4. `npm run build` builds the site. It fails on missing content, broken links or private text.

Do not edit `src/content/docs` by hand; the import overwrites it.

To add a subject, add it to `subjects.json` and create `cleanup/<subject>.json`.
