---
title: "Rollbacks and the whole pipeline"
description: "When the new recipe makes people ill, serve the old one first and study the new one later."
head: [{"tag":"title","content":"Rollbacks and the whole pipeline | CI/CD notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"6. Rollbacks and the whole pipeline","order":6}
---

<nav class="doc-tabs" aria-label="CI/CD documents" data-pagefind-ignore><a href="/ci-cd/handbook/" aria-current="true">Handbook</a><a href="/ci-cd/interview/">Interview</a><a href="/ci-cd/visual/">Visual guide</a><a href="/ci-cd/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>GitHub Actions and Node.js 22</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/CI_CD_Learning_Handbook.pdf">Handbook PDF</a></p>

## 6.1 A bug that passes the tests

Sam renames `generateExcuse` to `showExcuse`, a clearer name, but forgets the button in `index.html`, which still calls the old one. The PR is green, it merges, it deploys, and **every visitor's button is dead**. The browser console says `generateExcuse is not defined`.

Why was the test green? It only calls `getExcuse`. Nothing in it clicks the button.

:::note[Technical definition]
An **end-to-end (E2E) test** uses the real system the way a user does: it opens the real page in a browser and clicks the real button.
:::

| | Unit test | End-to-end test |
|---|---|---|
| Checks | One function | The whole path a user takes |
| Speed | Milliseconds | About a second or more |
| When it fails | Points at the function | Tells you something is broken, not always where |
| How many | Many | A few, for the most important paths |

:::caution[Good to know]{icon="add-document"}
The table is not from the video. I wrote such a test with Playwright. Against the correct app it passes. Against the renamed function it fails, while the unit test stays green:
:::

```text
not ok 1 - clicking the button shows an excuse
    +   'generateExcuse is not defined'
# pass 0
# fail 1
```

Sam should add this test. But the next bug may be one nobody thought to test, so he also needs a way back.

## 6.2 Rolling back

:::tip[In simple words]
When the new recipe makes people ill, serve the old one first and study the new one later.
:::

:::note[Technical definition]
A **rollback** returns the running system to an earlier version that worked.
:::

Here the fix is one word. In a real app you often do not know which line broke, and users suffer while you look. **Going back to the last good version is faster than finding the bug.**

| Where | How |
|---|---|
| GitHub | The **Revert** button on the merged PR opens a new PR that undoes it |
| Command line | `git revert` makes a **new commit** that undoes an old one |

The revert goes through the same tests, merge and deploy. **With a pipeline, rolling back is just another change.**

**Trap:** A PR merged with a merge commit needs `-m 1`, which tells Git to keep the `main` side. This is the real output from `rollback.sh`:

```text
after the merge:  function showExcuse()
--- git revert HEAD
error: commit a2cc7748144bd575271604a728eced0cbdf42ddf is a merge but no -m option was given.
fatal: revert failed
--- git revert -m 1 HEAD
after the revert: function generateExcuse()
--- history
Revert "Merge rename"
Merge rename
Working site
```

:::caution[Good to know]{icon="add-document"}
A PR merged with *Squash and merge* is one normal commit, so plain `git revert` works. A revert undoes **code**, not **data**. If the release changed the database or sent emails, those effects remain (section 7.7). Do not use `git reset` with a force push on a shared branch: it removes history that others already have.
:::

## 6.3 The whole file

This is Sam's complete workflow, stored in `.github/workflows/cicd.yaml`:

```yaml
name: CI/CD

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Get the code
        uses: actions/checkout@v7
      - name: Set up Node
        uses: actions/setup-node@v7
        with:
          node-version: 22
      - name: Run the tests
        run: node --test

  deploy:
    needs: test
    if: github.event_name == 'push'
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Get the code
        uses: actions/checkout@v7
      - name: Keep only the website
        run: |
          mkdir public
          cp index.html excuse.js public/
      - name: Upload the website
        uses: actions/upload-pages-artifact@v5
        with:
          path: public
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v5
```

Read it aloud: *on* a push to `main` or a pull request into `main`, run `test`. If it passed **and** this was a push, take only the website files and deploy them.

## 6.4 Every old bug, replayed

`bugs.sh` puts each bug back and runs the unit test:

```text
GREEN  original code
RED    index + 1
RED    missing comma
GREEN  function renamed, button forgotten
```

| Bug or mistake | What happens now |
|---|---|
| `index + 1` | Red, cannot merge |
| Missing comma | Red, cannot merge |
| Push straight to `main` | Refused by the rule (unless you may bypass it, section 5.3) |
| Renamed function | Passes the unit test, undone with one revert |

Real pipelines are much bigger, but the shape stays the same: **a change goes in, tests decide whether it may leave, and every release can be undone.**

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [CI/CD Click Forever](https://www.youtube.com/watch?v=ySw7u7Zn_P4) by Zachary Huang, with corrections and additions.

</div>
