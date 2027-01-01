---
title: "Git, GitHub and Continuous Integration"
description: "Git, GitHub and Continuous Integration: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Git, GitHub and Continuous Integration | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"19. Git, GitHub and Continuous Integration","order":20}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

*Part VI: Delivery starts with this chapter.*

> Research date: 24 December 2026. Git 2.56 and Ruff were run locally. The GitHub Actions workflow was checked for valid YAML only; it was **not** run on GitHub.

## 19.1 Learning objectives

- Record history with Git and work on branches.
- Resolve a merge conflict.
- Collaborate with pull requests.
- Automate lint and tests.
- Handle secrets correctly.

## 19.2 Concepts

### 19.2.1 Git and GitHub

**Git** (slides 195 to 214) records snapshots of a project. It is distributed: each clone has the full history. **GitHub** (slides 223 to 226) is a hosting service that adds pull requests, issues and automation. Git works without it.

```text
working tree --git add--> staging area --git commit--> local repository --git push--> remote
```

A **commit** is a snapshot with a message and parents. A **branch** is a movable pointer to a commit.

### 19.2.2 Commands

| Command | Purpose |
|---|---|
| `git init`, `git clone URL` | Start |
| `git status`, `git diff` | See changes |
| `git add file`, `git commit -m "..."` | Record |
| `git log --oneline --graph` | History |
| `git switch -c name`, `git switch main` | Branches |
| `git merge name`, `git rebase main` | Combine |
| `git fetch`, `git pull`, `git push` | Sync |
| `git restore file`, `git revert SHA` | Undo |
| `git stash` | Set work aside |

`revert` adds a commit that undoes another and is safe on shared branches. `reset --hard` and force-push destroy work; avoid them on shared history. Rebase rewrites commits, so rebase only your own unpushed ones.

**Slide corrections.** Slide 218 shows `git checkout branch <name>`. That fails (`pathspec 'branch' did not match`); use `git switch <name>` or `git checkout <name>`. Slides 212 to 213 label changes "un-stashed" and "stashed" where Git's terms are **unstaged** and **staged**; `git stash` is something else.

### 19.2.3 A team workflow

```text
main (protected) -> short branch -> commits -> push -> pull request
    -> CI checks + review -> merge -> deploy
```

Keep pull requests small. Write messages that say **why**.

### 19.2.4 Continuous integration

**CI** runs the same checks on every change: format, lint, types, tests. A failing check blocks the merge. **CD** delivers the passing build to an environment.

## 19.3 Basic example: conflict

*Executed and verified* in a throwaway repository. Two branches changed the same line:

```text
def op(a, b):
<<<<<<< HEAD
    return a - b
=======
    return a * b
>>>>>>> feature/multiply
```

Edit the file to the intended result, remove the markers, `git add` it, then commit. Here both functions were wanted, under better names.

## 19.4 Repository code walkthrough

| Observation | Note |
|---|---|
| History is a series of commits named `init` | Messages do not explain changes |
| A compiled `.pyc` file is tracked | Ignored patterns do not remove already tracked files |
| No `.github/workflows` | Nothing runs the tests automatically |
| `requirements.txt` pins only `bcrypt` | Builds are not repeatable |
| The signing key is committed | Rotate it; history keeps it |

Lint with Ruff's default rules on a copy of Project 4 found 30 issues, mostly import order. Its security rule `S105` flagged `SECRET_KEY` in `auth.py`.

**Removing a secret does not erase it.** Verified: after committing a `.env` file and then removing it, `git show HEAD~1:.env` still printed the value. Revoke the secret first.

## 19.5 Practical implementation

*Production-oriented example* · Reviewed but not executed on GitHub

```yaml title="ci.yml"
# .github/workflows/ci.yml
name: CI
on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read            # least privilege

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:18
        env:
          POSTGRES_PASSWORD: ci-only-password
          POSTGRES_DB: test
        ports: ["5432:5432"]
        options: >-
          --health-cmd pg_isready --health-interval 5s
          --health-timeout 5s --health-retries 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: "3.13"
          cache: pip
      - run: pip install -r requirements.txt
      - run: ruff check .
      - run: ruff format --check .
      - run: pytest -q --cov=app
        env:
          TEST_DATABASE_URL: postgresql+psycopg://postgres:ci-only-password@localhost:5432/test
```

> **Not run:** this workflow needs GitHub Actions. It was only checked to be valid YAML.

```toml title="pyproject.toml"
[tool.ruff]
line-length = 100
target-version = "py311"

[tool.ruff.lint]
select = ["E", "F", "I", "B", "S", "UP"]   # errors, imports, bugs, security, upgrades

[tool.ruff.lint.per-file-ignores]
"tests/*" = ["S101", "S105", "S106"]       # assert and dummy secrets are fine in tests

[tool.pytest.ini_options]
testpaths = ["tests"]
pythonpath = ["."]
```

### Real output (ruff check, default rules, on a copy of Project 4, 24 December 2026)

```text
15	I001   	[*] unsorted-imports
 5	PLR0133	[ ] comparison-of-constant
 3	UP007  	[*] non-pep604-annotation-union
 3	F401   	[*] unused-import
 2	F632   	[*] is-literal
 1	UP017  	[*] datetime-timezone-utc
 1	UP035  	[*] deprecated-import
Found 30 errors.
[*] 25 fixable with `--fix`.
```

| Part | Why |
|---|---|
| `permissions: contents: read` | A compromised step can do less |
| PostgreSQL service with health check | Tests on the real database |
| Version tags on actions | Readable; pinning to a commit SHA is stricter |
| `cache: pip` | Faster installs |

The workflow expects your project to have `requirements.txt` including `ruff`, `pytest` and `pytest-cov`, and an `app` package.

Running Ruff with these chapters' code reported small findings (import order, `datetime.UTC`, one broad `except`). The broad `except` in the job worker is deliberate: add `# noqa: BLE001` with a reason when you keep such a rule.

## 19.6 Internal working

Git stores **blobs** (file contents), **trees** (folders) and **commits**, each named by a hash of its content. A branch is a file holding one hash; `HEAD` says which branch you are on. Actions starts a fresh runner per job, checks out the code and runs steps in order, stopping at the first failure.

## 19.7 Common mistakes and best practices

| Mistake | Better |
|---|---|
| Committing `.env`, databases, `venv` | `.gitignore` from the start |
| Huge pull requests | Small ones |
| Force-push to shared branch | `revert` |
| Ignoring red CI | Fix first |
| Using `pull_request_target` with untrusted code | Use `pull_request` |
| Secrets in workflow files | Repository or environment secrets |

## 19.8 Tools and alternatives

| Tool | Use |
|---|---|
| Ruff | Lint and format |
| mypy, Pyright | Type checking |
| pre-commit | Checks before each commit |
| Dependabot, Renovate | Dependency updates |
| gitleaks, GitHub secret scanning | Find committed secrets |
| GitLab CI, Jenkins | Other CI systems |

Only Ruff was run.

## 19.9 Real-world engineering

- Protect `main`: require review and passing checks.
- Tag releases, so you can deploy and roll back an exact version.
- Keep CI fast; slow feedback gets skipped.
- **GenAI link:** version prompts and evaluation datasets in Git; run evaluations in CI with spending limits.

## 19.10 Interview questions

**Interview question 19.I1 (Beginner).** What is the difference between Git and GitHub?

*Answer:* Tool versus hosting service.

**Interview question 19.I2 (Beginner).** What is the staging area in Git?

*Answer:* What the next commit will contain.

**Interview question 19.I3 (Intermediate).** What is the difference between merge and rebase?

*Answer:* Keeps both histories with a merge commit versus replays commits.

**Interview question 19.I4 (Intermediate).** What is the difference between git reset and git revert?

*Answer:* Moves the branch versus adds an undoing commit.

**Interview question 19.I5 (Advanced).** How is a Git commit identified?

*Answer:* By a hash of its content, parents and metadata.

**Interview question 19.I6 (Scenario).** You have pushed a password to a remote repository. What do you do?

*Answer:* Revoke, rotate, then clean history and audit.

**Interview question 19.I7 (Scenario).** The CI checks pass on your machine but fail on the server. What could differ?

*Answer:* Versions, environment variables, file name case, order.

**Interview question 19.I8 (Confusing).** What is the difference between git fetch and git pull?

*Answer:* Download versus download and integrate.

**Interview question 19.I9 (Repository).** In the course repository, why is a compiled .pyc file tracked?

*Answer:* It was added before being ignored.

## 19.11 FAQs

**FAQ 19.F1.** Should lock files be committed to the repository?

*Answer:* For applications, yes.

**FAQ 19.F2.** Should the default branch be called main or master?

*Answer:* A name; `main` is the common default now.

## 19.12 Practice exercises

**Practice question 19.P1 (Basic).** Create a new branch and switch to it with one command.

**Practice question 19.P2 (Basic).** How do you stop Git from tracking a file while keeping it on your disk?

**Practice question 19.P3 (Debugging).** git push is rejected as "non-fast-forward". What do you do?

**Practice question 19.P4 (Code correction).** Correct the command git checkout branch dev.

**Practice question 19.P5 (Implementation).** Add a type checking step to the CI workflow.

**Practice question 19.P6 (Realistic task).** Set up continuous integration for the Todo application.

## 19.13 Solutions

**Solution to practice question 19.P1.** `git switch -c name`

**Solution to practice question 19.P2.** `git rm --cached file` and ignore it.

**Solution to practice question 19.P3.** Fetch, integrate the remote commits, push again.

**Solution to practice question 19.P4.** `git switch dev`

**Solution to practice question 19.P5.** `- run: mypy app`

**Solution to practice question 19.P6.** Add requirements, a `.github/workflows/ci.yml` from section 19.5 with the test folder `TodoApp/test`, and protect `main`.

Solutions 1 to 4 follow standard Git behaviour; 5 and 6 were not run.

## 19.14 Chapter summary

- Commit small, meaningful changes on branches.
- Review through pull requests.
- Let CI enforce checks.
- A committed secret is a leaked secret.

## 19.15 Verification report

| Item | Status |
|---|---|
| Commits, branch, conflict, secret in history, slide 218 command | Executed |
| Ruff findings | Executed |
| Workflow | YAML parsed; not run |

**Slides used:** 194 to 226. **Repository used:** `.gitignore`, history, requirements.

## 19.16 References

- [Pro Git book](https://git-scm.com/book)
- [GitHub Actions: Python](https://docs.github.com/en/actions/tutorials/build-and-test-code/python)
- [actions/checkout releases](https://github.com/actions/checkout/releases)
- [actions/setup-python releases](https://github.com/actions/setup-python/releases)
- [Ruff](https://docs.astral.sh/ruff/)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
