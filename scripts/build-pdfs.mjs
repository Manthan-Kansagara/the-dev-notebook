// Rebuilds the PDFs from the cleaned notes with each subject's own PDF design. Run: npm run pdf [-- subject ...]
// The result goes to public/pdf (not in Git): for the local preview, and to upload as a GitHub release.
import { cpSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { PDFDocument } from 'pdf-lib';
import { ROOT, config, DOCS, cleaned, findPrivate } from './lib.mjs';

const only = process.argv.slice(2);
mkdirSync(join(ROOT, 'public/pdf'), { recursive: true });
for (const s of config.subjects.filter(s => !only.length || only.includes(s.slug))) {
  const notes = join(ROOT, '.pdf-work', s.slug, 'notes'), from = join(s.source, 'notes');
  mkdirSync(join(notes, 'pdf-design'), { recursive: true });
  for (const d of DOCS) writeFileSync(join(notes, `${d}.md`), cleaned(s, d));
  for (const f of ['build.mjs', 'style.css']) cpSync(join(from, 'pdf-design', f), join(notes, 'pdf-design', f));
  for (const f of ['tools/mermaid.min.js', 'figures', 'images']) if (existsSync(join(from, f))) cpSync(join(from, f), join(notes, f), { recursive: true });
  execFileSync(process.execPath, ['build.mjs'], { cwd: join(notes, 'pdf-design'), stdio: 'inherit' });
  for (const name of Object.values(s.pdfs)) {
    const bytes = readFileSync(join(notes, `${name}.pdf`));
    const pdf = await PDFDocument.load(bytes, { updateMetadata: false });
    const info = [pdf.getTitle(), pdf.getAuthor(), pdf.getSubject(), pdf.getCreator(), pdf.getProducer()].join(' | ');
    if (findPrivate(info).length || pdf.getAuthor()) throw new Error(`${name}: private metadata: ${info}`);
    writeFileSync(join(ROOT, 'public/pdf', `${name}.pdf`), bytes);
    console.log(`${name}: ${pdf.getPageCount()} pages, ${Math.round(bytes.length / 1024)} KB, ${info}`);
  }
}
