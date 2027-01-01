// Turns the cleaned notes into website pages. Run: npm run import
// Needs Google Chrome, which draws the Mermaid diagrams. The results are saved, so the site build does not need it.
import { mkdirSync, rmSync, writeFileSync, readFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { basename, join } from 'node:path';
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { ROOT, config, docsOf, cleaned, slugify, read } from './lib.mjs';

const OUT = join(ROOT, 'src/content/docs');
const SVG = join(ROOT, 'src/diagrams');
mkdirSync(SVG, { recursive: true });

// Mermaid draws with these colours; they become CSS variables so one drawing fits both themes.
const COLOURS = { '#e1e2e3': '--d-fill', '#717273': '--d-border', '#111213': '--d-text', '#818283': '--d-line', '#d1d2d3': '--d-fill-2', '#f1f2f3': '--d-fill-3' };
// Light fills chosen in the notes, each with a strong colour that is mixed into the page's own diagram background.
const TINTS = { '#dcfce7': '#16a34a', '#ffe4e6': '#e11d48', '#fde68a': '#d9a006', '#fef3c7': '#d97706', '#fee2e2': '#dc2626', '#dbeafe': '#2563eb', '#ccfbf1': '#0f9f92', '#ffedd5': '#ea7a1a', '#fce7f3': '#be185d', '#f3e8ff': '#8b3fc4', '#e2e8f0': '#64748b' };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const diagrams = new Map();
const key = code => createHash('sha1').update(code).digest('hex').slice(0, 12);

const TITLES = { handbook: 'Handbook', interview: 'Interview questions', visual: 'Visual guide', cheatsheet: 'Cheat sheet', practice: 'Practice workbook' };
const ASIDES = { 'In simple words': 'tip[In simple words]', 'Technical definition': 'note[Technical definition]', 'From the lectures': 'note[From the lectures]{icon="open-book"}', Added: 'caution[Good to know]{icon="add-document"}', Sources: 'note[Sources]{icon="open-book"}' };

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
      const lang = line.slice(3).replace('-norun', '').trim();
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
        const m = /^\*\*(In simple words|Technical definition|From the lectures|Added|Sources):\*\*\s*(.*)$/.exec(q);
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
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Every subject page takes the colour of its area.
const hue = s => ({ tag: 'style', content: `html:root{--hue:${config.areas.find(a => a.name === s.area).hue}}` });
const tabs = (s, doc) => `<nav class="doc-tabs" aria-label="${esc(s.title)} documents" data-pagefind-ignore>${docsOf(s).map(d =>
  `<a href="/${s.slug}/${d}/"${d === doc ? ' aria-current="true"' : ''}>${TITLES[d].replace(' questions', '').replace(' workbook', '')}</a>`).join('')}</nav>\n\n`;
const pdfUrl = (s, doc) => `${config.pdfBase}/${s.pdfs[doc]}.pdf`;
const meta = (s, doc) => tabs(s, doc) + `<p class="doc-meta" data-pagefind-ignore><span>Checked ${s.checked}</span><span>${s.versions}</span><a href="${pdfUrl(s, doc)}">${TITLES[doc]} PDF</a></p>\n\n`;
const credits = s => `\n<div class="credits" data-pagefind-ignore>\n\n**Sources:** ${s.own ?? `my own summary, based on ${new Intl.ListFormat('en').format(s.credits.map(c => `[${c.title}](${c.url}) by ${c.by}`))}, with corrections and additions.`}\n\n</div>\n`;

for (const s of config.subjects) {
  rmSync(join(OUT, s.slug), { recursive: true, force: true });
  const chaptersOf = [];
  for (const doc of docsOf(s)) {
    const md = cleaned(s, doc).replace(/^# .*\n/, '').replace(/^\*\*Contents\*\*[\s\S]*?^---$/m, '')
      .replace(/^```[\s\S]*?^```$|^(?:---|<!--pagebreak-->)$/gm, m => m.startsWith('```') ? m : '');
    const title = `${s.title} ${TITLES[doc].toLowerCase()}`;
    if (doc !== 'handbook') {
      page(`${s.slug}/${doc}`, { title, description: `${title}: ${s.about}`, sidebar: { label: TITLES[doc], order: docsOf(s).indexOf(doc) + 1 }, head: [hue(s)] },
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
        head: [{ tag: 'title', content: `${short} | ${s.title} notes` }, hue(s)], sidebar: { label: name, order: i + 1 } },
        meta(s, doc) + toWeb(text.replace(/^## .*\n/, ''), 1, name, s) + `\n<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>\n` + credits(s));
      return `<li><a href="/${path}/" data-chapter><span>${/^(\d+)\./.exec(name)?.[1] ?? ''}</span>${esc(short)}</a></li>`;
    });
    page(`${s.slug}/handbook/index`, { title, description: `${title}: ${s.about}`, sidebar: { label: 'Overview', order: 0 }, head: [hue(s)] },
      meta(s, doc) + toWeb(intro, 0, title, s) + `\n## Chapters\n\n<ol class="chapters">\n${list.join('\n')}\n</ol>\n`);
    chaptersOf.push(...list);
  }
  s.chapters = chaptersOf.filter(c => /<span>\d/.test(c)).length || chaptersOf.length;
  const USE = { handbook: 'Learn the topic from the start', visual: 'The same topics as pictures', interview: 'Questions with short spoken answers', cheatsheet: 'The night before', practice: 'Exercises with tested solutions' };
  page(`${s.slug}/index`, { title: s.title, description: s.about, sidebar: { label: 'Start here', order: 0 }, head: [{ tag: 'title', content: `${s.title} notes | ${config.name}` }, hue(s)] },
    `<p class="lead">${esc(s.about)}</p>\n<p class="doc-meta" data-pagefind-ignore><span>Checked ${s.checked}</span><span>${esc(s.versions)}</span></p>\n\n<div class="docs">\n${docsOf(s).map(d =>
      `<a class="doc" href="/${s.slug}/${d}/"><strong>${TITLES[d]}</strong><span>${USE[d]}</span></a>`).join('\n')}\n</div>\n\n## Handbook chapters\n\n<ol class="chapters">\n${chaptersOf.join('\n')}\n</ol>\n${credits(s)}`);
}

// One question at a time on the home page, taken from the interview guides
const questions = config.subjects.flatMap(s => [...cleaned(s, 'interview').matchAll(/^### (?:[\d.]+\.? )?(.+\?)\n(?:(?!^#)[^\n]*\n){0,4}?\*\*(?:Say|Spoken):\*\* (.+)$/gm)]
  .map(m => [s.title, `/${s.slug}/interview/`, strip(m[1]), strip(m[2])]));
writeFileSync(join(ROOT, 'public/questions.json'), JSON.stringify(questions));

// Home page
const asked = s => questions.filter(q => q[0] === s.title).length;
page('index', { title: config.name, description: 'Notes on programming, AI, CS fundamentals, DevOps and system design: handbooks, diagrams, interview questions and cheat sheets.', template: 'splash',
  head: [{ tag: 'title', content: `${config.name}: programming, AI, CS, DevOps and system design notes` }] },
  `<div class="hero-grid">
<div>
<p class="lead">Notes on programming, AI, CS fundamentals, DevOps and system design. Read a topic, see it as a picture, then test yourself.</p>
<button type="button" class="find" data-find><span>Search ${config.subjects.length} subjects</span><kbd>Ctrl K</kbd></button>
<p class="resume" data-resume hidden></p>
<nav class="jump" aria-label="Areas">${config.areas.map(a => `<a href="#${slugify(a.name)}" style="--hue:${a.hue}">${a.name}</a>`).join('')}</nav>
</div>
<section class="quiz" id="quiz" aria-label="Test yourself" data-pagefind-ignore>
<div class="quiz-top"><p class="quiz-subject">${questions.length.toLocaleString('en')} interview questions</p><label><span class="sr-only">Subject</span><select data-quiz="subject"><option value="">All subjects</option>${config.subjects.filter(asked).map(s => `<option>${s.title}</option>`).join('')}</select></label></div>
<p class="quiz-question">Answer aloud, then compare.</p>
<div class="quiz-answer" aria-live="polite" hidden></div>
<div class="quiz-buttons"><button type="button" data-quiz="show" hidden>Show the answer</button><button type="button" data-quiz="next">Give me a question</button></div>
</section>
</div>

` + config.areas.map(a => `<section class="area" style="--hue:${a.hue}">\n\n## ${a.name}\n\n<div class="cards">\n${config.subjects.filter(s => s.area === a.name).map(s =>
    `<a class="card" href="/${s.slug}/" data-subject="${s.slug}" data-total="${s.chapters}"><strong>${s.title}</strong><span>${esc(s.about)}</span><small>${s.chapters} chapters, ${asked(s)} questions</small></a>`).join('\n')}\n</div>\n\n</section>\n`).join('\n') +
  `\n## Cheat sheets\n\n<div class="chips">\n${config.areas.flatMap(a => config.subjects.filter(s => s.area === a.name).map(s => `<a href="/${s.slug}/cheatsheet/" style="--hue:${a.hue}">${s.title}</a>`)).join('\n')}\n</div>\n\n<p class="built-by"><a href="${config.portfolio}">Built by the author of this portfolio →</a></p>\n`);

// Remove drawings that no page uses any more.
for (const f of readdirSync(SVG)) if (!diagrams.has(f.replace('.svg', ''))) rmSync(join(SVG, f));

// Draw only the diagrams that are new or changed.
const missing = [...diagrams].filter(([k]) => !existsSync(join(SVG, `${k}.svg`)));
if (missing.length) {
  const browser = await chromium.launch({ channel: 'chrome' });
  const tab = await browser.newPage();
  const woff = readFileSync(join(ROOT, 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')).toString('base64');
  await tab.setContent(`<style>@font-face{font-family:'Inter Variable';font-weight:100 900;src:url(data:font/woff2;base64,${woff})}body{font:14px 'Inter Variable'}</style><p>Font <b>test</b></p>`);
  await tab.evaluate(() => document.fonts.ready);
  await tab.addScriptTag({ path: join(config.subjects.find(s => s.slug === 'fastapi').source, 'notes/tools/mermaid.min.js') });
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
    for (const [hex, strong] of Object.entries(TINTS)) {
      const mix = `color-mix(in srgb, ${strong} 24%, var(--d-fill-3))`, [r, g, b] = rgb(hex);
      svg = svg.replaceAll(hex, mix).replace(new RegExp(`rgb\\(${r}, ?${g}, ?${b}\\)`, 'g'), mix);
    }
    svg = svg.replace(/(?<![-\w])color:\s*(?:#111(?:111)?|rgb\(17, ?17, ?17\))/g, 'color:var(--d-text)').replace(/fill:\s*#111(?:111)?(?=[;! ])/g, 'fill:var(--d-text)');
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
