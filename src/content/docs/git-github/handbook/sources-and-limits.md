---
title: "Sources and limits"
description: "Sources and limits: a chapter of the Git and GitHub handbook."
head: [{"tag":"title","content":"Sources and limits | Git and GitHub notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"12. Sources and limits","order":12}
---

<nav class="doc-tabs" aria-label="Git and GitHub documents" data-pagefind-ignore><a href="/git-github/handbook/" aria-current="true">Handbook</a><a href="/git-github/interview/">Interview</a><a href="/git-github/visual/">Visual guide</a><a href="/git-github/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Git 2.56 and GitHub</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Git_and_GitHub_Learning_Handbook.pdf">Handbook PDF</a></p>

Built from three video courses, one shorter video and the official GitHub cheat sheet:

- [Complete Git and GitHub Tutorial](https://youtu.be/apGV9Kg7ics), Kunal Kushwaha
- [Git and GitHub for Beginners](https://youtu.be/RGOj5yH7evk), freeCodeCamp, taught by Gwen Faraday ("the 2020 course")
- [Git & GitHub Crash Course [2026]](https://youtu.be/mAFoROnOfHs), freeCodeCamp, taught by Sumit Saha ("the 2026 course")
- [Git cheat sheet](https://education.github.com/git-cheat-sheet-education.pdf), GitHub Education
- [Give Me 35 Minutes, I'll Make Git Click Forever](https://www.youtube.com/watch?v=PlG2avF6nK8), Zachary Huang ("the to-do app video"), added on 30 December 2026

Facts and numbers that were checked for the 2026 addition:

- [A Short History of Git](https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git), [Git turns 20](https://github.blog/open-source/git/git-turns-20-a-qa-with-linus-torvalds/) and [the first commit](https://github.com/git/git/commit/e83c5163316f89bfbde7d9ab23ca2e25604af290)
- [Beyond Git](https://stackoverflow.blog/2023/01/09/beyond-git-the-other-version-control-systems-developers-use), Stack Overflow, for the 93%. The video says "almost 94%"; that more exact figure was not found on a page we could read.
- [Octoverse 2025](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/), GitHub
- [About pull request merges](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/about-pull-request-merges) and [Inviting collaborators](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-access-to-your-personal-repositories/inviting-collaborators-to-a-personal-repository), GitHub Docs
- Install commands: [macOS](https://git-scm.com/install/mac) and [Linux](https://git-scm.com/install/linux)

### How the notes are written

- Each topic has simple words, commands and traps, then **At work** (a situation, **Do this**, **Not that**) and **Say** (a spoken answer with a real-life example). ShopKart, Asha, Ravi and Meera are invented for these notes.
- The captions of the Kunal Kushwaha video are hard to read, so its chapter list was used for coverage.
- "Trap (2026 course)" marks a place where that video is wrong or oversimplified.
- Topics such as reflog, bisect, worktree, hooks, branching strategies, hotfixes and Actions go beyond the videos, because teams and interviews need them.
- The main commands, the listed Git error messages about pushing, pulling, switching and merging, the whole practice lab and the to-do app example were tried on Git 2.56 for Windows in throwaway repositories. GitHub website features and the Actions workflow were not run.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Complete Git and GitHub Tutorial](https://youtu.be/apGV9Kg7ics) by Kunal Kushwaha, [Git and GitHub for Beginners](https://youtu.be/RGOj5yH7evk) by Gwen Faraday, freeCodeCamp.org, [Git & GitHub Crash Course](https://youtu.be/mAFoROnOfHs) by Sumit Saha, freeCodeCamp.org, and [Git Click Forever](https://www.youtube.com/watch?v=PlG2avF6nK8) by Zachary Huang, with corrections and additions.

</div>
