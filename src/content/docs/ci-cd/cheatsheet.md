---
title: "CI/CD cheat sheet"
description: "CI/CD cheat sheet: Automated tests, GitHub Actions, safe releases and rollbacks."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="CI/CD documents" data-pagefind-ignore><a href="/ci-cd/handbook/">Handbook</a><a href="/ci-cd/interview/">Interview</a><a href="/ci-cd/visual/">Visual guide</a><a href="/ci-cd/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>GitHub Actions and Node.js 22</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/CI_CD_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before. It includes the handbook's added parts.

## Ideas in one line

| Term | One line |
|---|---|
| CI | Merge at least daily; a server builds and tests each change |
| Continuous delivery | Every passing change is ready to go live |
| Continuous deployment | Every passing change goes live by itself |
| Unit test | Name, code to run, assertion; one function |
| End-to-end test | Real page, real click |
| Pull request | A change waiting to be merged |
| Required check | The merge is blocked until it is green |
| Rollback | Return to the version that worked |

## GitHub Actions words

| Word | One line |
|---|---|
| Workflow | YAML file in `.github/workflows/` |
| Event (`on`) | What starts it |
| Job | Steps on one fresh runner; jobs run in parallel |
| Step | `uses` an action or `run`s a command |
| `needs` | Wait for a job, run only if it passed |
| `if` | Run only when the condition is true |
| `with` | Settings for an action |
| `${{ }}` | Expression that GitHub fills in |
| `permissions` | What the job's token may do; unlisted = `none` |
| `environment` | Where it deploys; can hold secrets and approvals |

## The pipeline skeleton

```yaml
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 22 }
      - run: node --test
  deploy:
    needs: test                              # only after a green test
    if: github.event_name == 'push'          # not on a pull request
    runs-on: ubuntu-latest
    steps:
      - run: echo "deploy here"
```

GitHub Pages also needs `pages: write`, `id-token: write`, the `github-pages` environment, and **Source: GitHub Actions** in the settings.

## Each problem and its fix

| Problem | Fix |
|---|---|
| Clicking misses bugs | Unit test |
| Forgot to run the test | CI on every push |
| Red test, bug still live | `needs: test`, and nothing else publishes |
| Broken `main` blocks the team | Pull request + required check |
| Test did not see the bug | Revert, then add an end-to-end test |

## Commands

| Task | Command |
|---|---|
| Run Node tests | `node --test` |
| Undo a normal or squashed commit | `git revert SHA` |
| Undo a merge commit | `git revert -m 1 SHA` |
| Check workflow files | `actionlint` |
| Run a workflow locally | `act pull_request` |
| Re-run failed jobs | `gh run rerun RUN_ID --failed` |

## Release strategies

| Strategy | Idea | Way back |
|---|---|---|
| Rolling | A few instances at a time | Roll the old version out again |
| Blue-green | Two environments, one switch | Switch back |
| Canary | Few users first | Send them back to the old version |
| Feature flag | Turn on inside the code | Turn off |

Database: **expand → migrate → contract**, with the drop in a later release.

## Numbers and defaults

| Item | Value |
|---|---|
| Job timeout | 360 minutes |
| Matrix | up to 256 jobs per run, `fail-fast` is on |
| Cache | removed after 7 days unused, 10 GB per repository |
| Re-run a run | up to 30 days, at most 50 times |
| Success exit code | 0 |
| Node 22 end of life | 30 April 2027 |

## DORA metrics

Change lead time, deployment frequency, failed deployment recovery time, change fail rate, deployment rework rate. Example: 2 bad of 40 deployments = 5% change fail rate.

## Traps

- A CI server alone is not continuous integration.
- A green test proves only what it checks, and `node --test` with no tests is also green.
- Administrators can bypass a classic branch rule by default.
- Require `test`, not `deploy`: a job skipped by `if` counts as successful.
- Each job starts empty: check out again or pass an artifact.
- A cache can be empty; an artifact is a result.
- Masking of secrets in logs is not guaranteed: rotate leaked ones.
- Fork pull requests get no secrets by default; do not solve it with `pull_request_target`.
- Revert undoes code, not data.
- Never deploy `latest`; tag with the commit.
- Restore service first, find the cause second.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [CI/CD Click Forever](https://www.youtube.com/watch?v=ySw7u7Zn_P4) by Zachary Huang, with corrections and additions.

</div>
