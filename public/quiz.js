// "Test yourself" on the home page: one random interview question at a time.
addEventListener('DOMContentLoaded', () => {
  const box = document.getElementById('quiz');
  if (!box) return;
  const [subject, question, answer] = ['.quiz-subject', '.quiz-question', '.quiz-answer'].map(s => box.querySelector(s));
  const show = box.querySelector('[data-quiz="show"]');
  const next = box.querySelector('[data-quiz="next"]');
  let list, now;
  next.addEventListener('click', async () => {
    try { list ??= await (await fetch('/questions.json')).json(); }
    catch { question.textContent = 'The questions did not load. Please try again.'; return; }
    let pick = now;
    while (pick === now) pick = list[Math.floor(Math.random() * list.length)];
    now = pick;
    const link = Object.assign(document.createElement('a'), { href: now[1], textContent: now[0] });
    subject.replaceChildren(link);
    question.textContent = now[2];
    answer.hidden = true;
    show.hidden = false;
    next.textContent = 'Next question';
  });
  show.addEventListener('click', () => {
    answer.textContent = now[3];
    answer.hidden = false;
    show.hidden = true;
    next.focus();
  });
});
