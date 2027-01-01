import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const config = JSON.parse(readFileSync(join(ROOT, 'subjects.json'), 'utf8'));
// The master notes live next to this folder; set NOTES_ROOT if they are somewhere else.
const MASTER = process.env.NOTES_ROOT ?? join(ROOT, '..', 'study-notes');
for (const s of config.subjects) s.source = join(MASTER, s.source);
const DOCS = ['handbook', 'interview', 'visual', 'cheatsheet', 'practice'];
export const docsOf = s => DOCS.filter(d => s.pdfs[d]);
const COMMON = JSON.parse(readFileSync(join(ROOT, 'cleanup/common.json'), 'utf8'));
export const read = f => readFileSync(f, 'utf8').replace(/\r/g, '').replace(/^\uFEFF/, '');
export const slugify = s => s.toLowerCase().replace(/`/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Text that must never reach the public site or its PDFs.
const PRIVATE = [
  [/\b[A-Z]:[\\/](?![\\/]|Windows\b|Users[\\/]me\b)[\w.-]+/g, 'local path'],
  [/[\w.+-]+@(?:gmail|outlook|yahoo|hotmail|proton(?:mail)?|icloud)\.\w+/gi, 'personal email'],
  [/(?<![\w.])(?!87180 74700)(?:\+91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}(?!\w)/g, 'phone number'],
  [/\b(?:AKIA[0-9A-Z]{16}|gh[pousr]_\w{30,}|github_pat_\w{30,}|sk-(?:proj-|ant-)?[\w-]{24,}|AIza[\w-]{35})/g, 'key'],
  [/(?<![\w/-])examples\/|older-notes|\bEraser(?!\w)|\bsd\/notes|`source\/\d/g, 'file that readers do not have'],
  [/CONTENT\d?\.md|content\.md|task\.txt|[Yy]our (?:own )?(?:repository|repo|slides|Eraser|Project \d)\b(?!'s `requirements)/g, 'private reference'],
];
export function findPrivate(text) {
  return PRIVATE.flatMap(([re, what]) => [...text.matchAll(re)].map(m => `${what}: ${m[0]}`));
}

// The cleaned copy of a note. Every edit must match exactly once, so a changed master is noticed.
export function cleaned(subject, doc) {
  const name = `${doc}.md`;
  const where = `${subject.slug}/${name}`;
  const c = JSON.parse(read(join(ROOT, 'cleanup', `${subject.slug}.json`)));
  let md = read(join(subject.source, 'notes', name));

  // Course code without a licence is linked, not copied.
  md = md.replace(/^```([^\n]*)\n([\s\S]*?)^```$/gm, (all, lang, code) => {
    const link = c.links?.find(l => l.id === createHash('sha1').update(code).digest('hex').slice(0, 12));
    return link ? `[See the course code: ${link.file}](${c.linkBase}${link.file.split('/').map(encodeURIComponent).join('/')})` : all;
  });

  // Whole sections that stay out: from the heading to the next one of the same or a higher level.
  for (const heading of c.cut?.[name] ?? []) {
    const lines = md.split('\n');
    const from = lines.indexOf(heading);
    if (from < 0) throw new Error(`${where}: section not found: ${heading}`);
    const level = heading.indexOf(' ');
    let to = from + 1, fenced = false;
    for (; to < lines.length; to++) {
      if (lines[to].startsWith('```')) fenced = !fenced;
      const h = !fenced && /^(#+) /.exec(lines[to]);
      if (h && h[1].length <= level) break;
    }
    md = [...lines.slice(0, from), ...lines.slice(to)].join('\n');
  }
  for (const [from, to] of c[name] ?? []) {
    const n = md.split(from).length - 1;
    if (n !== 1) throw new Error(`${where}: an edit matches ${n} times: ${from.slice(0, 80)}`);
    md = md.replace(from, () => to);
  }
  for (const [re, flags, to] of [...(c.rules ?? []), ...COMMON]) md = md.replace(new RegExp(re, 'g' + flags), to);
  const bad = findPrivate(md);
  if (bad.length) throw new Error(`${where} has private text:\n  ${[...new Set(bad)].join('\n  ')}`);
  return md;
}
