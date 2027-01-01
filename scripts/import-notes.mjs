// Turns the cleaned notes into website pages. Run: npm run import
// Needs Google Chrome, which draws the Mermaid diagrams. The results are saved, so the site build does not need it.
import { mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { basename, join } from 'node:path';
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { ROOT, config, DOCS, cleaned, slugify, read } from './lib.mjs';

const OUT = join(ROOT, 'src/content/docs');
const SVG = join(ROOT, 'src/diagrams');
mkdirSync(SVG, { recursive: true });

// Mermaid draws with these colours; they become CSS variables so one drawing fits both themes.
const COLOURS = { '#e1e2e3': '--d-fill', '#717273': '--d-border', '#111213': '--d-text', '#818283': '--d-line', '#d1d2d3': '--d-fill-2', '#f1f2f3': '--d-fill-3' };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const diagrams = new Map();
const key = code => createHash('sha1').update(code).digest('hex').slice(0, 12);

const TITLES = { handbook: 'Handbook', interview: 'Interview questions', visual: 'Visual guide', cheatsheet: 'Cheat sheet' };
const ASIDES = { 'In simple words': 'tip[In simple words]', 'Technical definition': 'note[Technical definition]', Added: 'caution[Good to know]{icon="add-document"}', Sources: 'note[Sources]{icon="open-book"}' };

// Same rule as the PDF builder: one paragraph on each line.
function oneParagraphPerLine(md) {
  const out = [];
  let fenced = false, prev = '';
  for (let line of md.split('\n')) {
    if (fenced) { out.push(line); fenced = !line.startsWith('```'); prev = 'code'; continue; }
    if (line.startsWith('```')) { out.push('', line); fenced = true; continue; }
    const kind = !line.trim() ? '' : line.startsWith('|') ? 'table' : line.startsWith('- ') ? 'bullet'
      : /^\d+\. /.test(line) ? 'number' : /^#+ /.test(line) ? 'head' : line.startsWith('>') ? 'quote' : 'text';
    if (kind === 'text') line = line.trimStart();
    if (kind && (kind === 'text' || kind !== prev)) out.push('');
    else if (kind === 'quote') out.push('>');
    out.push(line);
    prev = kind;
  }
  return out.join('\n');
}

// Outside code, < and ~ and __name__ are plain text in these notes.
const plainText = line => line.replace(/(?<!!)\[([^\]]+)\]\((?!https?:)[^)]*\)/g, '$1').split(/(`+[^`]*`+)/).map((part, i) => i % 2 ? part
  : part.replace(/<(?=[a-zA-Z/!])/g, '&lt;').replace(/~/g, '\\~').replace(/__/g, '\\_\\_')).join('');

const images = new Map();

function toWeb(md, shift, where, s) {
  const out = [];
  const lines = oneParagraphPerLine(md).split('\n');
  let heading = where;
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if (line.startsWith('```')) {
      const block = [];
      while (!lines[++i].startsWith('```')) block.push(lines[i]);
      const lang = line.slice(3).trim();
      const code = block.join('\n');
      if (lang === 'mermaid') {
        diagrams.set(key(code), code);
        out.push(`@@DIAGRAM ${key(code)} ${heading}@@`);
      } else if (lang.startsWith('split')) {
        const [left, right = ''] = code.split(/^=====$/m);
        out.push('```python', left.trimEnd(), '```', '', 'Output:', '', '```text', right.replace(/^\n/, ''), '```');
      } else {
        const [name, ...file] = lang.split(' ');
        out.push('```' + (name || 'text') + (file.length ? ` title=${JSON.stringify(file.join(' '))}` : ''), code, '```');
      }
      continue;
    }
    if (line.startsWith('>')) {
      const quote = [];
      while (i < lines.length && lines[i].startsWith('>')) quote.push(lines[i++].replace(/^> ?/, ''));
      i--;
      let open = false;
      for (const q of quote) {
        const m = /^\*\*(In simple words|Technical definition|Added|Sources):\*\*\s*(.*)$/.exec(q);
        if (m) { if (open) out.push(':::', ''); out.push(`:::${ASIDES[m[1]]}`, plainText(m[2])); open = true; }
        else out.push(open ? plainText(q) : '> ' + plainText(q));
      }
      if (open) out.push(':::');
      continue;
    }
    const pic = /^!\[([^\]]*)\]\(([^)]+)\)\s*$/.exec(line);
    if (pic) {
      const name = `${s.slug}/${basename(pic[2], '.png')}.webp`;
      images.set(name, join(s.source, 'notes/figures', basename(pic[2])));
      out.push(`@@IMAGE ${name} ${pic[1].length > 12 ? pic[1] : `Diagram: ${heading}`}@@`);
      continue;
    }
    const h = /^(#+) (.*)$/.exec(line);
    if (h) { heading = h[2].replace(/[`*]/g, ''); line = '#'.repeat(h[1].length - shift) + ' ' + h[2]; }
    out.push(plainText(line));
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

const strip = s => s.replace(/[`*]/g, '').trim();
const pages = [];
const page = (path, front, body) => pages.push({ path, front, body });
const pdfUrl = (s, doc) => `${config.pdfBase}/${s.pdfs[doc]}.pdf`;
const meta = (s, doc) => `<p class="doc-meta" data-pagefind-ignore><span>Checked ${s.checked}</span><span>${s.versions}</span><a href="${pdfUrl(s, doc)}">${TITLES[doc]} PDF</a></p>\n\n`;
const credits = s => `\n<div class="credits" data-pagefind-ignore>\n\n**Sources:** my own summary, based on ${s.credits.map(c => `[${c.title}](${c.url}) by ${c.by}`).join(' and ')}, with corrections and additions.\n\n</div>\n`;

for (const s of config.subjects) {
  rmSync(join(OUT, s.slug), { recursive: true, force: true });
  for (const doc of DOCS) {
    const md = cleaned(s, doc).replace(/^# .*\n/, '').replace(/^\*\*Contents\*\*[\s\S]*?^---$/m, '')
      .replace(/^```[\s\S]*?^```$|^(?:---|<!--pagebreak-->)$/gm, m => m.startsWith('```') ? m : '');
    const title = `${s.title} ${TITLES[doc].toLowerCase()}`;
    if (doc !== 'handbook') {
      page(`${s.slug}/${doc}`, { title, description: `${title}: ${s.about}`, sidebar: { label: TITLES[doc], order: DOCS.indexOf(doc) + 1 } },
        meta(s, doc) + toWeb(md, 0, title, s) + credits(s));
      continue;
    }
    // Split before "## ", but not inside a code block.
    const parts = [[]];
    let fenced = false;
    for (const line of md.split('\n')) {
      if (line.startsWith('```')) fenced = !fenced;
      if (!fenced && line.startsWith('## ')) parts.push([]);
      parts.at(-1).push(line);
    }
    const [intro, ...chapters] = parts.map(p => p.join('\n'));
    const list = chapters.map((text, i) => {
      const name = strip(/^## (.*)/.exec(text)[1]);
      const short = name.replace(/^\d+\.\s*/, '');
      const simple = /^> \*\*In simple words:\*\* (.*)$/m.exec(text)?.[1];
      const path = `${s.slug}/handbook/${slugify(short)}`;
      page(path, { title: short, description: strip(simple ?? `${short}: a chapter of the ${s.title} handbook.`).slice(0, 200),
        head: [{ tag: 'title', content: `${short} | ${s.title} notes` }], sidebar: { label: name, order: i + 1 } },
        meta(s, doc) + toWeb(text.replace(/^## .*\n/, ''), 1, name, s) + credits(s));
      return `<li><a href="/${path}/">${name.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</a></li>`;
    });
    page(`${s.slug}/handbook/index`, { title, description: `${title}: ${s.about}`, sidebar: { label: 'Overview', order: 0 } },
      meta(s, doc) + toWeb(intro, 0, title, s) + `\n## Chapters\n\n<ul class="chapters">\n${list.join('\n')}\n</ul>\n`);
  }
  const card = (doc, text) => `<a class="card" href="/${s.slug}/${doc}/"><strong>${TITLES[doc]}</strong><span>${text}</span></a>`;
  page(`${s.slug}/index`, { title: `${s.title} notes`, description: s.about, sidebar: { label: 'Start here', order: 0 } },
    `${s.about}\n\n<div class="cards">\n${card('handbook', 'Learn the topic from the start')}\n${card('visual', 'Diagrams in the same order')}\n${card('interview', 'Questions with short spoken answers')}\n${card('cheatsheet', 'Quick revision')}\n</div>\n${credits(s)}`);
}

// One question at a time on the home page, taken from the interview guides
const questions = config.subjects.flatMap(s => [...cleaned(s, 'interview').matchAll(/^### (?:[\d.]+\.? )?(.+\?)\n(?:(?!^#)[^\n]*\n){0,4}?\*\*(?:Say|Spoken):\*\* (.+)$/gm)]
  .map(m => [s.title, `/${s.slug}/interview/`, strip(m[1]), strip(m[2])]));
writeFileSync(join(ROOT, 'public/questions.json'), JSON.stringify(questions));

// Home page
const areas = [...new Set(config.subjects.map(s => s.area))];
page('index', { title: 'Backend Concepts at a Glance', description: 'Handbooks, interview questions, diagrams and cheat sheets for backend and AI development.', template: 'splash',
  head: [{ tag: 'title', content: 'Backend Concepts at a Glance: handbooks, interview questions and cheat sheets' }] },
  `<p class="lead">Handbooks, interview questions, diagrams and cheat sheets for backend and AI development.</p>\n\n` +
  `## Test yourself\n\n<div class="quiz" id="quiz" data-pagefind-ignore>\n<p class="quiz-subject">${questions.length} interview questions</p>\n<p class="quiz-question">Answer aloud, then compare.</p>\n<div class="quiz-answer" aria-live="polite" hidden></div>\n<div class="quiz-buttons"><button type="button" data-quiz="show" hidden>Show the answer</button><button type="button" data-quiz="next">Give me a question</button></div>\n</div>\n\n` +
  areas.map(a => `## ${a}\n\n<div class="cards">\n${config.subjects.filter(s => s.area === a).map(s => `<a class="card" href="/${s.slug}/"><strong>${s.title}</strong><span>${s.about}</span></a>`).join('\n')}\n</div>\n`).join('\n') +
  `\n## Revise quickly\n\n<div class="chips">\n${config.subjects.map(s => `<a href="/${s.slug}/cheatsheet/">${s.title} cheat sheet</a>`).join('\n')}\n</div>\n\n<p class="built-by"><a href="${config.portfolio}">Built by the author of this portfolio →</a></p>\n`);

// Draw only the diagrams that are new or changed.
const missing = [...diagrams].filter(([k]) => !existsSync(join(SVG, `${k}.svg`)));
if (missing.length) {
  const browser = await chromium.launch({ channel: 'chrome' });
  const tab = await browser.newPage();
  const woff = readFileSync(join(ROOT, 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')).toString('base64');
  await tab.setContent(`<style>@font-face{font-family:'Inter Variable';font-weight:100 900;src:url(data:font/woff2;base64,${woff})}body{font:14px 'Inter Variable'}</style><p>Font <b>test</b></p>`);
  await tab.evaluate(() => document.fonts.ready);
  await tab.addScriptTag({ path: join(config.subjects[0].source, 'notes/tools/mermaid.min.js') });
  const C = Object.fromEntries(Object.entries(COLOURS).map(([h, v]) => [v, h]));
  await tab.evaluate(C => mermaid.initialize({ startOnLoad: false, theme: 'base', themeVariables: {
    primaryColor: C['--d-fill'], primaryBorderColor: C['--d-border'], primaryTextColor: C['--d-text'], lineColor: C['--d-line'],
    secondaryColor: C['--d-fill-2'], tertiaryColor: C['--d-fill-3'], textColor: C['--d-text'], mainBkg: C['--d-fill'], nodeBorder: C['--d-border'],
    clusterBkg: C['--d-fill-3'], clusterBorder: C['--d-border'], edgeLabelBackground: C['--d-fill-3'], titleColor: C['--d-text'],
    actorBkg: C['--d-fill'], actorBorder: C['--d-border'], actorTextColor: C['--d-text'], actorLineColor: C['--d-line'], signalColor: C['--d-text'], signalTextColor: C['--d-text'],
    noteBkgColor: C['--d-fill-2'], noteBorderColor: C['--d-border'], noteTextColor: C['--d-text'], labelBoxBkgColor: C['--d-fill-2'], labelTextColor: C['--d-text'], loopTextColor: C['--d-text'],
    ...Object.fromEntries(Array.from({ length: 12 }, (_, i) => [['cScale' + i, i % 2 ? C['--d-fill-2'] : C['--d-fill']], ['cScaleLabel' + i, C['--d-text']], ['cScaleInv' + i, C['--d-border']]]).flat()),
    git0: C['--d-fill-2'], gitBranchLabel0: C['--d-text'], fontFamily: 'Inter Variable', fontSize: '14px' } }), C);
  for (const [k, code] of missing) {
    let svg = await tab.evaluate(async ([k, code]) => (await mermaid.render('d' + k, code)).svg, [k, code]);
    for (const [hex, v] of Object.entries(COLOURS)) {
      const [r, g, b] = rgb(hex);
      svg = svg.replaceAll(hex, `var(${v})`).replace(new RegExp(`rgb\\(${r}, ?${g}, ?${b}\\)`, 'g'), `var(${v})`);
    }
    writeFileSync(join(SVG, `${k}.svg`), svg.replace(/\n\s*/g, ' '));
  }
  await browser.close();
}

for (const [name, file] of images) {
  const out = join(ROOT, 'public/img', name);
  mkdirSync(join(out, '..'), { recursive: true });
  const info = existsSync(out) ? await sharp(out).metadata() : await sharp(file).resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 88 }).toFile(out);
  images.set(name, [info.width, info.height]);
}

const yaml = o => Object.entries(o).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join('\n');
for (const { path, front, body } of pages) {
  const file = join(OUT, `${path}.md`);
  mkdirSync(join(file, '..'), { recursive: true });
  const text = body.replace(/^@@DIAGRAM (\w+) (.*)@@$/gm, (_, k, name) => {
    const svg = read(join(SVG, `${k}.svg`));
    const width = Math.round(Number(/viewBox="[-\d.]+ [-\d.]+ ([\d.]+)/.exec(svg)[1]));
    const label = `Diagram: ${name}`.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    return `<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="${label}" style="--w:${width}px">${svg}</div>`;
  });
  const page = text.replace(/^@@IMAGE (\S+) (.*)@@$/gm, (_, name, alt) => {
    const [w, h] = images.get(name);
    return `<div class="figure-wrap"><img class="figure" src="/img/${name}" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${alt.replace(/[`*]/g, '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')}"></div>`;
  });
  writeFileSync(file, `---\n${yaml(front)}\n---\n\n${page}`);
}
console.log(`${pages.length} pages, ${diagrams.size} diagrams (${missing.length} drawn now), ${images.size} images, ${questions.length} questions`);
