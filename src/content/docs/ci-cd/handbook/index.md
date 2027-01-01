---
title: "CI/CD handbook"
description: "CI/CD handbook: Automated tests, GitHub Actions, safe releases and rollbacks."
sidebar: {"label":"Overview","order":0}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="CI/CD documents" data-pagefind-ignore><a href="/ci-cd/handbook/" aria-current="true">Handbook</a><a href="/ci-cd/interview/">Interview</a><a href="/ci-cd/visual/">Visual guide</a><a href="/ci-cd/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>GitHub Actions and Node.js 22</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/CI_CD_Learning_Handbook.pdf">Handbook PDF</a></p>

From one line pushed straight to a live site, to a pipeline that tests every change, ships only what passed and can undo a mistake. Every topic has a simple explanation, the technical definition, diagrams, code and commands.

:::note[Sources]{icon="open-book"}
My own summary of one video: [Give Me 27 Minutes, I'll Make CI/CD Click Forever](https://www.youtube.com/watch?v=ySw7u7Zn_P4) (Zachary Huang). Chapters 1 to 6 follow it. The code was rebuilt, so small details may differ from the video.
:::

:::caution[Good to know]{icon="add-document"}
Boxes marked like this, the **Trap** notes and all of chapter 7 are not from the video. They come from official documentation (chapter 8), checked in December 2026. The app, tests, Git commands and Docker image were run with Node **22.14** and Git **2.56**. The workflow was run locally with **act 0.2.99**. Publishing to GitHub Pages, branch rules and the Revert button need a real GitHub repository and were **not** run for these notes.
:::

## Chapters

<ol class="chapters">
<li><a href="/ci-cd/handbook/the-problem-ci-cd-solves/" data-chapter><span>1</span>The problem CI/CD solves</a></li>
<li><a href="/ci-cd/handbook/unit-tests/" data-chapter><span>2</span>Unit tests</a></li>
<li><a href="/ci-cd/handbook/continuous-integration/" data-chapter><span>3</span>Continuous integration</a></li>
<li><a href="/ci-cd/handbook/continuous-deployment/" data-chapter><span>4</span>Continuous deployment</a></li>
<li><a href="/ci-cd/handbook/pull-requests-and-required-checks/" data-chapter><span>5</span>Pull requests and required checks</a></li>
<li><a href="/ci-cd/handbook/rollbacks-and-the-whole-pipeline/" data-chapter><span>6</span>Rollbacks and the whole pipeline</a></li>
<li><a href="/ci-cd/handbook/beyond-the-video/" data-chapter><span>7</span>Beyond the video</a></li>
<li><a href="/ci-cd/handbook/summary-and-sources/" data-chapter><span>8</span>Summary and sources</a></li>
</ol>
