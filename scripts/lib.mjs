import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const config = JSON.parse(readFileSync(join(ROOT, 'subjects.json'), 'utf8'));
// The master notes live next to this folder; set NOTES_ROOT if they are somewhere else.
const MASTER = process.env.NOTES_ROOT ?? join(ROOT, '..', 'study-notes');
for (const s of config.subjects) s.source = join(MASTER, s.source);
export const DOCS = ['handbook', 'interview', 'visual', 'cheatsheet'];
export const read = f => readFileSync(f, 'utf8').replace(/\r/g, '').replace(/^\uFEFF/, '');
export const slugify = s => s.toLowerCase().replace(/`/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Text that must never reach the public site or its PDFs.
const PRIVATE = [
  [/\b[A-Z]:[\\/](?![\\/])[\w.-]+/g, 'local path'],
  [/[\w.+-]+@(?:gmail|outlook|yahoo|hotmail|proton(?:mail)?|icloud)\.\w+/gi, 'personal email'],
  [/(?<![\d.])(?:\+91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}(?!\d)/g, 'phone number'],
  [/\b(?:AKIA[0-9A-Z]{16}|gh[pousr]_\w{30,}|github_pat_\w{30,}|sk-(?:proj-|ant-)?[\w-]{24,}|AIza[\w-]{35})/g, 'key'],
  [/CONTENT\d?\.md|task\.txt|your own repository|Your Project \d/g, 'private reference'],
];
export function findPrivate(text) {
  return PRIVATE.flatMap(([re, what]) => [...text.matchAll(re)].map(m => `${what}: ${m[0]}`));
}

// The cleaned copy of a note. Every edit must match exactly once, so a changed master is noticed.
export function cleaned(subject, doc) {
  let md = read(join(subject.source, 'notes', `${doc}.md`));
  const edits = JSON.parse(read(join(ROOT, 'cleanup', `${subject.slug}.json`)))[`${doc}.md`] ?? [];
  for (const [from, to] of edits) {
    const n = md.split(from).length - 1;
    if (n !== 1) throw new Error(`${subject.slug}/${doc}.md: an edit matches ${n} times: ${from.slice(0, 80)}`);
    md = md.replace(from, () => to);
  }
  const bad = findPrivate(md);
  if (bad.length) throw new Error(`${subject.slug}/${doc}.md has private text:\n  ${[...new Set(bad)].join('\n  ')}`);
  return md;
}
