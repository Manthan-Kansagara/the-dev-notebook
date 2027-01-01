// Rebuilds the PDFs from the cleaned notes with each subject's own PDF design. Run: npm run pdf [-- subject ...]
// The result goes to public/pdf (not in Git): for the local preview, and to upload as a GitHub release.
import { cpSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { join } from 'node:path';
import { PDFDocument } from 'pdf-lib';
import { ROOT, config, docsOf, cleaned, findPrivate, read } from './lib.mjs';

const only = process.argv.slice(2);
mkdirSync(join(ROOT, 'public/pdf'), { recursive: true });
const queue = config.subjects.filter(s => !only.length || only.includes(s.slug));
async function build(s) {
  const notes = join(ROOT, '.pdf-work', s.slug, 'notes'), from = join(s.source, 'notes');
  mkdirSync(join(notes, 'pdf-design'), { recursive: true });
  for (const d of docsOf(s)) writeFileSync(join(notes, `${d}.md`), cleaned(s, d));
  for (const f of ['build.mjs', 'style.css']) cpSync(join(from, 'pdf-design', f), join(notes, 'pdf-design', f));
  for (const f of ['tools/mermaid.min.js', 'figures', 'images']) if (existsSync(join(from, f))) cpSync(join(from, f), join(notes, f), { recursive: true });
  // Titles and cover texts of the newer design.
  if (existsSync(join(from, 'notes.json'))) {
    const note = JSON.parse(read(join(from, 'notes.json')));
    note.blurbs.handbook = s.about;
    if (findPrivate(JSON.stringify(note)).length) throw new Error(`${s.slug}: private text in notes.json`);
    writeFileSync(join(notes, 'notes.json'), JSON.stringify(note));
  }
  const { stderr } = await promisify(execFile)(process.execPath, ['build.mjs'], { cwd: join(notes, 'pdf-design'), maxBuffer: 1e8 });
  if (stderr) console.error(stderr);
  for (const name of Object.values(s.pdfs)) {
    const bytes = readFileSync(join(notes, `${name}.pdf`));
    const pdf = await PDFDocument.load(bytes, { updateMetadata: false });
    const info = [pdf.getTitle(), pdf.getAuthor(), pdf.getSubject(), pdf.getCreator(), pdf.getProducer()].join(' | ');
    if (findPrivate(info).length || pdf.getAuthor()) throw new Error(`${name}: private metadata: ${info}`);
    writeFileSync(join(ROOT, 'public/pdf', `${name}.pdf`), bytes);
    console.log(`${name}: ${pdf.getPageCount()} pages, ${Math.round(bytes.length / 1024)} KB, ${info}`);
  }
}
// Two subjects at a time: each one already prints its documents in parallel.
await Promise.all([0, 1].map(async () => { for (let s; (s = queue.shift());) await build(s); }));
