---
title: "CI/CD interview questions"
description: "CI/CD interview questions: Automated tests, GitHub Actions, safe releases and rollbacks."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="CI/CD documents" data-pagefind-ignore><a href="/ci-cd/handbook/">Handbook</a><a href="/ci-cd/interview/" aria-current="true">Interview</a><a href="/ci-cd/visual/">Visual guide</a><a href="/ci-cd/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>GitHub Actions and Node.js 22</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/CI_CD_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

How deep to go and where to stop, followed by spoken answers for a backend developer. The answers use the handbook, including chapter 7, which is not from the video.

## Part 1: The method

Answer the question first, in one or two sentences. Then offer a reason, an example or a trade-off, and stop.

| Level | Time | Use it for |
|---|---|---|
| Depth 1 | 10 to 20 seconds | a single fact |
| Depth 2 | 30 to 60 seconds | "what", "why", "how" |
| Depth 3 | 1 to 2 minutes | comparisons, debugging, design |

For "design a pipeline" questions, walk through it in order: **trigger → checks → build once → staging → approval → production → verify → way back**.

Be honest about experience. **Say:** I have built this for a small project; in a large company I would first learn the existing pipeline.

## Part 2: Basics

### 1. What is CI/CD?

*Depth 2*

**Say:** Continuous integration means everyone merges small changes often, and a server builds and tests each one. The CD part takes what passed and makes it ready to release, or releases it. The aim is to find mistakes in minutes and make releases routine.

### 2. Continuous delivery versus continuous deployment?

*Depth 2*

**Say:** In both, every change that passes is ready for production. With delivery, a person may decide when it goes out. With deployment, it goes out by itself. I would choose deployment when tests and monitoring are good, and delivery when a release needs approval.

### 3. We have a Jenkins server. Are we doing CI?

*Depth 2*

**Say:** Not necessarily. CI is the practice of integrating at least daily, with an automated build verifying it. If branches live for weeks, we only have automated tests on isolated branches.

### 4. What makes a good unit test?

*Depth 2*

**Say:** It checks one behaviour, has a clear name, runs fast and gives the same result every time. It has code to run and an assertion with the expected value. It should fail when the behaviour breaks, and I like to see it fail once.

### 5. Unit test versus end-to-end test?

*Depth 2*

**Say:** A unit test checks one function in milliseconds and points at the fault. An end-to-end test drives the real system like a user, so it catches wiring mistakes, but it is slower and less stable. I want many unit tests and a few end-to-end tests for the key paths.

**Example:** A renamed function passed the unit test, but the button still called the old name. Only a test that clicks the button finds that.

## Part 3: GitHub Actions

### 6. Explain workflow, event, job, step, action and runner.

*Depth 2*

**Say:** A workflow is a YAML file in `.github/workflows`. An event such as a push starts it. It contains jobs, and each job runs on its own fresh machine, the runner. A job is a list of steps, and each step runs a command or a reusable action.

### 7. Do jobs run in parallel or in order?

*Depth 1*

**Say:** In parallel by default. `needs` makes a job wait for another one and run only if it succeeded. Steps inside a job always run in order.

### 8. Why does the deploy job check out the code again?

*Depth 1*

**Say:** Because each job gets a new, empty runner. If I want to deploy exactly the files another job built, I pass them as an artifact instead.

### 9. How do you stop a failing build from being deployed?

*Depth 2*

**Say:** The deploy job must depend on the test job, with `needs: test`. I also check that nothing else publishes by itself. If the host deploys `main` directly, a red test only informs us and the bug still goes live.

### 10. How do you run tests on a pull request without deploying it?

*Depth 2*

**Say:** I trigger the workflow on both `pull_request` and `push` to `main`, and give the deploy job the condition `github.event_name == 'push'`. The PR runs only the tests; the merge is a push, so it tests again and deploys.

### 11. What is the difference between a cache and an artifact?

*Depth 2*

**Say:** A cache speeds things up, for example downloaded packages, and the job must work without it. An artifact is an output of the run, such as a build or a report, that I keep or pass to another job.

### 12. What is a matrix build?

*Depth 1*

**Say:** One job definition run once for each value, for example Node 22, 24 and 26. By default one failure cancels the others, so I set `fail-fast: false` when I want every result.

## Part 4: Working in a team

### 13. How do you protect the main branch?

*Depth 2*

**Say:** With a rule on `main`: changes only through a pull request, the test job as a required check, and usually one approval. I also make sure administrators are not silently exempt and keep the bypass list short.

**Follow-up:** *Which check would you require?* The test job, not the deploy job. Deploy is skipped on pull requests, and GitHub treats a job skipped by a condition as successful.

### 14. Both pull requests were green, but main is broken. Why?

*Depth 3*

**Say:** Each was tested against an older `main`, not against the other. For example, one renames a function and the other adds a new call to the old name. There is no text conflict, so Git merges both. Requiring branches to be up to date, or using a merge queue, tests the combination first.

### 15. The tests pass on your laptop and fail in CI. What do you do?

*Depth 3*

**Say:** I read the first error in the log and run the same command with the same versions locally. Then I look for differences: a file I did not commit, a missing secret, upper and lower case in file names on Linux, the time zone, or test order. If it still hides, I re-run with debug logging.

### 16. How do you handle flaky tests?

*Depth 2*

**Say:** I treat them as bugs. I find the cause, often timing, shared data or a network call, and fix it. If that takes time, I move the test out of the required checks with a ticket and an owner. Re-running until green teaches the team to ignore red.

## Part 5: Security

### 17. How do you manage secrets in a pipeline?

*Depth 2*

**Say:** They stay in the platform's secret store, never in the repository, and each environment has its own. For cloud access I prefer OIDC, where the job gets a short-lived token and there is no stored key. If a secret reaches a log, I rotate it.

### 18. What is OIDC and why is it better than a stored key?

*Depth 2*

**Say:** GitHub issues a signed token that states which repository and branch or environment the job belongs to. The cloud checks it against a trust rule and returns credentials for a short time. Nothing long-lived can leak.

### 19. How can a third-party action be a risk?

*Depth 2*

**Say:** It runs inside my job and can reach the job's token, and possibly the repository's other secrets, not only the ones I pass to it. A tag can be moved to new code, so I lock actions with a lockfile or a full commit SHA, use few of them, and keep token permissions minimal.

## Part 6: Releases

### 20. A release broke production. What do you do?

*Depth 3*

**Say:** First restore service: turn off the feature flag, or deploy the previous version. Then revert the change on `main`, so the next deployment does not bring the bug back. Only then do I look for the cause, add a test that would have caught it, and write down what we learned.

### 21. Rollback or roll forward?

*Depth 2*

**Say:** Rollback is my default, because the old version is known to work. I roll forward when the cause is clear and the fix is tiny, or when going back is impossible, for example after a database change the old code cannot read.

### 22. git revert versus git reset?

*Depth 2*

**Say:** `git revert` adds a new commit that undoes an old one, so it is safe on a shared branch and goes through the pipeline. `git reset` moves the branch and, with a force push, removes history that others have. For a merge commit, revert needs `-m 1` to keep the main side.

### 23. Compare rolling, blue-green and canary.

*Depth 3*

**Say:** Rolling replaces instances a few at a time and needs no second environment. Blue-green keeps two full environments and switches all traffic, so going back is quick but costs double during the release. Canary sends a small share of users to the new version first, which limits damage but needs good monitoring.

### 24. How do you deploy a database change without downtime?

*Depth 3*

**Say:** With expand and contract. I first add the new column and write to both, then copy the old rows and switch reads, and drop the old column in a later release, once nothing reads or writes it. Until that final drop the old and new code both work, so I can still roll back.

### 25. What does "build once, deploy many" mean?

*Depth 2*

**Say:** The pipeline builds one image or package, tagged with the commit, and the same one goes to staging and then production. Only configuration differs. If I rebuilt for production, I could ship something that was never tested.

### 26. Design a pipeline for a backend API.

*Depth 3*

**Say:** On a pull request: lint, unit tests, integration tests against a real database in a container, and a dependency scan. After the merge: build one image tagged with the commit and push it. Deploy to staging, run smoke tests, then wait for approval if we need one. Then a canary or rolling release to production, watching errors and latency, and going back automatically if they rise.

### 27. Your pipeline takes 40 minutes. How do you speed it up?

*Depth 3*

**Say:** I measure which steps take the time. Usual gains are caching dependencies, running independent jobs in parallel, splitting the slow test suite, cancelling outdated runs and running the quickest checks first. I would not remove tests just to save time.

### 28. How do you measure whether your delivery is good?

*Depth 2*

**Say:** With the DORA metrics: change lead time, deployment frequency, change fail rate, failed deployment recovery time and deployment rework rate. I compare a team with its own past, not with other teams.

## Part 7: Quick checks

| Question | Answer |
|---|---|
| Where do workflow files live? | `.github/workflows/` |
| Which exit code means success? | 0 |
| Does a merge count as a push? | Yes, to the target branch |
| What happens to a job whose `needs` failed? | It is skipped |
| What do unlisted permissions become? | `none` |
| Do pull requests from forks get secrets? | Not by default |
| What does `${{ }}` mean? | An expression that GitHub fills in |
| What tag should an image have? | The commit SHA or a version, not `latest` |

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [CI/CD Click Forever](https://www.youtube.com/watch?v=ySw7u7Zn_P4) by Zachary Huang, with corrections and additions.

</div>
