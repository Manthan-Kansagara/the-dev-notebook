// Small helpers for the notes: quiz, reading progress, hidden answers and large diagrams. Nothing leaves the browser.
addEventListener('DOMContentLoaded', () => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const make = (tag, props, ...children) => { const e = Object.assign(document.createElement(tag), props); e.append(...children); return e; };
  const load = (key, empty) => { try { return JSON.parse(localStorage.getItem(key)) ?? empty; } catch { return empty; } };
  const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode: not remembered */ } };
  const here = location.pathname;

  // Search button on the home page
  $('[data-find]')?.addEventListener('click', e => {
    e.stopPropagation(); // a click outside the search box would close it again
    $('button[data-open-modal]')?.click();
  });

  // Reading progress
  const read = new Set(load('read', []));
  for (const a of $$('a[data-chapter]')) a.toggleAttribute('data-read', read.has(a.getAttribute('href')));
  for (const card of $$('a[data-subject]')) {
    const done = [...read].filter(p => p.startsWith(`/${card.dataset.subject}/`)).length, total = +card.dataset.total;
    if (!done) continue;
    $('small', card).textContent = `${Math.min(done, total)} of ${total} chapters read`;
    card.style.setProperty('--done', Math.min(1, done / total));
  }
  const mark = $('[data-mark-read]');
  if (mark) {
    const label = () => { const on = read.has(here); mark.textContent = on ? 'Read. Undo?' : 'Mark this chapter as read'; mark.toggleAttribute('data-on', on); };
    mark.addEventListener('click', () => { read.has(here) ? read.delete(here) : read.add(here); save('read', [...read]); label(); });
    label();
    mark.hidden = false;
    save('last', [here, document.title.replace(' | ', ', ').replace(/ notes$/, '')]);
  }
  const resume = $('[data-resume]'), last = load('last', null);
  if (resume && Array.isArray(last) && /^\/[\w-]/.test(last[0])) {
    resume.append('Continue: ', make('a', { href: last[0], textContent: last[1] }));
    resume.hidden = false;
  }

  // Interview pages: hide the answers and open them one by one
  const content = $('.sl-markdown-content');
  if (content && /\/interview\/$/.test(here)) {
    const level = e => /^H[2-6]$/.test(e.tagName) || e.matches('.sl-heading-wrapper');
    const groups = [];
    let now = null;
    for (const e of [...content.children]) {
      if (level(e)) { now = { head: e, body: [] }; groups.push(now); } else now?.body.push(e);
    }
    const qa = groups.filter(g => g.body.some(e => /^(Say|Spoken|Short answer):/.test(e.textContent.trim())));
    if (qa.length) {
      for (const g of qa) {
        g.button = make('button', { type: 'button', className: 'reveal', textContent: 'Show the answer', hidden: true });
        g.head.after(g.button);
        g.button.addEventListener('click', () => { for (const e of g.body) e.hidden = false; g.button.hidden = true; });
      }
      const toggle = make('button', { type: 'button', className: 'practice', textContent: 'Hide the answers and test yourself' });
      toggle.setAttribute('aria-pressed', 'false');
      toggle.addEventListener('click', () => {
        const hide = toggle.getAttribute('aria-pressed') === 'false';
        toggle.setAttribute('aria-pressed', hide);
        toggle.textContent = hide ? 'Show all answers' : 'Hide the answers and test yourself';
        for (const g of qa) { for (const e of g.body) e.hidden = hide; g.button.hidden = !hide; }
      });
      $('.doc-meta')?.after(toggle);
    }
  }

  // Diagrams open large
  let box;
  for (const d of $$('.diagram, .figure-wrap')) {
    const frame = make('div', { className: 'zoomable' });
    d.replaceWith(frame);
    const button = make('button', { type: 'button', className: 'zoom', textContent: 'Enlarge' });
    button.setAttribute('aria-label', `Enlarge ${d.getAttribute('aria-label') ?? $('img', d)?.alt ?? 'diagram'}`);
    frame.append(d, button);
    button.addEventListener('click', () => {
      if (!box) {
        const close = make('button', { type: 'button', textContent: 'Close' });
        box = make('dialog', { className: 'zoom-box' }, close, make('div', { tabIndex: 0 }));
        box.setAttribute('aria-label', 'Large diagram');
        close.addEventListener('click', () => box.close());
        box.addEventListener('click', e => { if (e.target === box) box.close(); });
        document.body.append(box);
      }
      const big = d.firstElementChild.cloneNode(true);
      const w = big.viewBox?.baseVal?.width || +big.getAttribute('width');
      const h = big.viewBox?.baseVal?.height || +big.getAttribute('height');
      big.removeAttribute('style');
      big.style.width = `${Math.round(Math.max(Math.min(innerWidth * .92 - 48, (innerHeight * .88 - 90) * w / h, w * 2.4), Math.min(w, 1400)))}px`;
      $('div', box).replaceChildren(big);
      box.showModal();
    });
  }

  // "Test yourself" on the home page: one random interview question at a time
  const quiz = $('#quiz');
  if (!quiz) return;
  const [subject, question, answer, show, next, pick] = ['.quiz-subject', '.quiz-question', '.quiz-answer', '[data-quiz=show]', '[data-quiz=next]', '[data-quiz=subject]'].map(s => $(s, quiz));
  let list, item;
  const ask = async () => {
    try { list ??= await (await fetch('/questions.json')).json(); }
    catch { question.textContent = 'The questions did not load. Please try again.'; return; }
    const pool = pick.value ? list.filter(q => q[0] === pick.value) : list;
    let other = item;
    while (other === item) other = pool[Math.floor(Math.random() * pool.length)];
    item = other;
    subject.replaceChildren(make('a', { href: item[1], textContent: item[0] }));
    question.textContent = item[2];
    answer.hidden = true;
    show.hidden = false;
    next.textContent = 'Next question';
  };
  next.addEventListener('click', ask);
  pick.addEventListener('change', ask);
  show.addEventListener('click', () => { answer.textContent = item[3]; answer.hidden = false; show.hidden = true; next.focus(); });
});
