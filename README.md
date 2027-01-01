# The Dev Notebook

Study notes as a website: handbooks, interview questions, visual guides and cheat sheets. Built with Astro Starlight.

## Update the notes

1. `npm install`
2. `npm run import` reads the master notes listed in `subjects.json`, applies the wording changes in `cleanup/`, draws diagrams and writes `src/content/docs`. Needs Google Chrome.
3. `npm run pdf` rebuilds the PDFs into `public/pdf` (not in this branch). They are published on the `pdfs` branch, which `pdfBase` in `subjects.json` points to.
4. `npm run build` builds the site. It fails on missing content, broken links or private text.

Do not edit `src/content/docs` by hand; the import overwrites it.

To add a subject, add it to `subjects.json` and create `cleanup/<subject>.json`.

Vercel runs `npm run build:site`, because the content check needs the master notes, which are not in this repository. Run `npm run build` before you push.
