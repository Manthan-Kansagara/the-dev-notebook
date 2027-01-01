---
title: "Summary"
description: "Summary: a chapter of the Frontend handbook."
head: [{"tag":"title","content":"Summary | Frontend notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"8. Summary","order":8}
---

<nav class="doc-tabs" aria-label="Frontend documents" data-pagefind-ignore><a href="/frontend/handbook/" aria-current="true">Handbook</a><a href="/frontend/interview/">Interview</a><a href="/frontend/visual/">Visual guide</a><a href="/frontend/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>React 19, TypeScript 7 and Vite 8</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Frontend_Learning_Handbook.pdf">Handbook PDF</a></p>

| Topic | The one idea to keep |
|---|---|
| JavaScript values | Objects are shared by reference, so copy before you change |
| Functions | A closure keeps the variables of the place where it was created |
| Async | One thread; promises run before timers, and waiting work never blocks it |
| TypeScript | Types disappear at build time, so check data from outside at run time |
| React | The screen is a function of state; never change state in place |
| Effects | Only for syncing with something outside React, always with a clean-up |
| Global state | Local first, then context, then a store |
| Vite | Native modules in development, one optimised bundle for production |
| Server state | Data from an API is a cache with an age, not your own state |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [JavaScript](https://github.com/hiteshchoudhary/js-hindi-youtube) by Hitesh Choudhary, [TypeScript](https://github.com/hiteshchoudhary/typescript-youtube-22) by Hitesh Choudhary, and [React](https://github.com/hiteshchoudhary/chai-aur-react) by Hitesh Choudhary, with corrections and additions.

</div>
