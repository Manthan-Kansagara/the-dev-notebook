---
title: "Summary and sources"
description: "Summary and sources: a chapter of the CI/CD handbook."
head: [{"tag":"title","content":"Summary and sources | CI/CD notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"8. Summary and sources","order":8}
---

<nav class="doc-tabs" aria-label="CI/CD documents" data-pagefind-ignore><a href="/ci-cd/handbook/" aria-current="true">Handbook</a><a href="/ci-cd/interview/">Interview</a><a href="/ci-cd/visual/">Visual guide</a><a href="/ci-cd/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>GitHub Actions and Node.js 22</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/CI_CD_Learning_Handbook.pdf">Handbook PDF</a></p>

## 8.1 Summary

| Idea | One line |
|---|---|
| Unit test | A name, code to run, an assertion |
| CI | A server verifies every change; people merge at least daily |
| Workflow | Event → jobs → steps, each job on a fresh runner |
| `needs: test` | Connects the check to the release |
| Continuous delivery / deployment | Ready to go live / goes live by itself |
| Pull request + required check | Tests a change before it reaches `main` |
| Rollback | First restore the working version, then find the cause |
| Build once | Test and release the same artifact |

## 8.2 Links

| Topic | Link |
|---|---|
| Video | [Give Me 27 Minutes, I'll Make CI/CD Click Forever](https://www.youtube.com/watch?v=ySw7u7Zn_P4) |
| Martin Fowler | [Continuous integration](https://martinfowler.com/articles/continuousIntegration.html), [continuous delivery](https://martinfowler.com/bliki/ContinuousDelivery.html), [blue-green](https://martinfowler.com/bliki/BlueGreenDeployment.html), [canary](https://martinfowler.com/bliki/CanaryRelease.html), [parallel change](https://martinfowler.com/bliki/ParallelChange.html) |
| Workflow syntax | [docs.github.com](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) |
| Pages with a custom workflow | [docs.github.com](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) |
| Required status checks | [docs.github.com](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/troubleshooting-required-status-checks) |
| Reverting a pull request | [docs.github.com](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/reverting-a-pull-request) |
| Security | [Secure use](https://docs.github.com/en/actions/reference/security/secure-use), [OpenID Connect](https://docs.github.com/en/actions/concepts/security/openid-connect), [lockfiles](https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles) |
| Failed runs | [Re-run](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs), [debug logging](https://docs.github.com/en/actions/how-tos/monitor-workflows/enable-debug-logging) |
| Branch protection | [docs.github.com](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) |
| Caching | [docs.github.com](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching) |
| Environments | [docs.github.com](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments) |
| Publishing Docker images | [docs.github.com](https://docs.github.com/en/actions/tutorials/publish-packages/publish-docker-images) |
| Node test runner, `git revert` | [nodejs.org](https://nodejs.org/docs/latest-v22.x/api/test.html), [git-scm.com](https://git-scm.com/docs/git-revert) |
| GitLab and Jenkins compared | [docs.gitlab.com](https://docs.gitlab.com/ci/migration/jenkins/), [jenkins.io](https://www.jenkins.io/doc/book/pipeline/) |
| DORA metrics | [dora.dev](https://dora.dev/guides/dora-metrics/) |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [CI/CD Click Forever](https://www.youtube.com/watch?v=ySw7u7Zn_P4) by Zachary Huang, with corrections and additions.

</div>
