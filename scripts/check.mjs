// Fails the build when something from the notes is missing on the site, a link is broken or private text is found.
import { readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { ROOT, config, docsOf, cleaned, findPrivate, read } from './lib.mjs';

const DIST = join(ROOT, 'dist');
const files = readdirSync(DIST, { recursive: true }).map(f => join(DIST, f)).filter(f => /\.(html|js|xml|txt|json|css)$/.test(f));
const problems = [];
const decode = s => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(d))
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const letters = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
const html = {};
for (const f of files) {
  const text = read(f), name = relative(DIST, f).replaceAll('\\', '/');
  if (f.endsWith('.html')) html[name] = text;
  const shown = f.endsWith('.html') ? decode(text.replace(/<svg[\s\S]*?<\/svg>/g, m => m.replace(/<[^>]+>/g, ' ')).replace(/<(script|style)[\s\S]*?<\/\1>/g, '')) : /^(_astro|pagefind)\//.test(name) ? '' : text; // library code, not ours
  for (const p of new Set(findPrivate(shown))) problems.push(`${name}: ${p}`);
}
for (const [name, text] of Object.entries(html)) {
  const shown = text.replace(/<(pre|code|script|style|svg)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '\n');
  for (const [raw] of shown.matchAll(/^\s*(?:#{2,6} \S|:::|@@|```).{0,60}/gm)) problems.push(`${name}: raw Markdown on the page: ${raw.trim()}`);
  for (const [, href] of text.replace(/<pre[\s\S]*?<\/pre>/g, '').matchAll(/href="(\/[^"#?]*)/g)) {
    if (href.startsWith(config.pdfBase + '/')) { if (!existsSync(join(ROOT, 'public', href))) problems.push(`${name}: PDF is missing: ${href}`); continue; }
    if (!existsSync(join(DIST, href, href.endsWith('/') ? 'index.html' : ''))) problems.push(`${name}: broken link ${href}`);
  }
}
const count = (s, re) => (s.match(re) ?? []).length;
for (const s of config.subjects) for (const doc of docsOf(s)) {
  const md = cleaned(s, doc);
  const mains = Object.entries(html).filter(([n]) => n.startsWith(`${s.slug}/${doc}/`))
    .map(([, t]) => t.slice(t.indexOf('<main'), t.indexOf('</main>')));
  const web = mains.join('\n');
  const text = letters(decode(web.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '')));
  const blocks = [...md.matchAll(/^```(.*)\n([\s\S]*?)^```$/gm)];
  const diagrams = blocks.filter(b => b[1].trim() === 'mermaid').length;
  const splits = blocks.filter(b => b[1].startsWith('split')).length;
  const prose = md.replace(/^# .*\n/, '').replace(/^```[\s\S]*?^```$/gm, '').replace(/^\*\*Contents\*\*[\s\S]*?^---$/m, '').replace(/^<!--.*-->$/gm, '');
  const pairs = {
    diagrams: [diagrams, count(web, /class="diagram"/g)],
    'code blocks': [blocks.length - diagrams + splits, count(web, /<pre/g)],
    images: [count(prose, /^!\[/gm), count(web, /class="figure"/g)],
    tables: [count(prose, /^\|[ :|-]+\|$/gm), count(web, /<table/g)],
  };
  for (const [what, [a, b]] of Object.entries(pairs)) if (a !== b) problems.push(`${s.slug}/${doc}: ${a} ${what} in the notes, ${b} on the site`);
  let lines = 0;
  const wanted = [...prose.replace(/\]\(([^)]*)\)/g, ']').split('\n'), ...blocks.filter(b => b[1].trim() !== 'mermaid').flatMap(b => b[2].split('\n').filter(l => l !== '====='))];
  for (const line of wanted.filter(l => !l.startsWith('![')))
    for (const part of line.startsWith('|') ? line.replace(/\\\|/g, ' ').split('|') : [line]) {
    const plain = letters(part.replace(/^#+ (\d+\.(?= ))?/, '').replace(/^> \*\*Added:\*\*/, '').replace(/^((?:> ?)?\s*)\d+\. /, '').replace(/^(?:# )?file: /, ''));
    if (!plain) continue;
    lines++;
    if (!text.includes(plain)) problems.push(`${s.slug}/${doc}: text not on the site: ${part.trim().slice(0, 90)}`);
  }
  console.log(`${s.slug}/${doc}: ${lines} lines, ${Object.entries(pairs).map(([k, v]) => `${v[1]} ${k}`).join(', ')}`);
}
if (process.argv.includes('--release') && !config.pdfBase.startsWith('https://')) problems.push('pdfBase in subjects.json must be the public download address');
console.log(problems.length ? `${problems.length} problem(s):\n  ${problems.slice(0, process.argv.includes("--all") ? undefined : 40).join('\n  ')}` : `All checks passed: ${Object.keys(html).length} pages`);
process.exit(problems.length ? 1 : 0);
