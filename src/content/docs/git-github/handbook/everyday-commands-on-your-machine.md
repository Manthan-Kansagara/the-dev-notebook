---
title: "Everyday Commands on Your Machine"
description: "Everyday Commands on Your Machine: a chapter of the Git and GitHub handbook."
head: [{"tag":"title","content":"Everyday Commands on Your Machine | Git and GitHub notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"2. Everyday Commands on Your Machine","order":2}
---

<nav class="doc-tabs" aria-label="Git and GitHub documents" data-pagefind-ignore><a href="/git-github/handbook/" aria-current="true">Handbook</a><a href="/git-github/interview/">Interview</a><a href="/git-github/visual/">Visual guide</a><a href="/git-github/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Git 2.56 and GitHub</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Git_and_GitHub_Learning_Handbook.pdf">Handbook PDF</a></p>

## 2.1 git init and git clone

| `git init` | `git clone <url>` |
|---|---|
| Turns this folder into a repository | Copies an existing repository |
| Empty history, no remote | Full history, remote named `origin` is set |
| Starting something new | Joining something that exists |

```bash
git init shopkart
git clone https://github.com/shopkart/web.git
git clone --depth 1 <url>       # newest commit only: fast, but little history
```

> **At work: first day at a company**
> 
> **Situation.** Meera gives Asha the repository link.
> 
> **Do this:** `git clone`, read the README, create a branch, then start.
> 
> **Not that:** "Download ZIP" and `git init`. The ZIP has no history and no link to the team's repository, so you cannot open a normal pull request from it.

> **At work: slow build server**
> 
> **Situation.** CI spends minutes cloning ten years of history just to run tests.
> 
> **Do this:** Use a shallow clone (`--depth 1`) in CI. GitHub's checkout action already does this by default.
> 
> **Not that:** A shallow clone for daily work: log, blame and merges will miss history.

**Say:** "init starts a new history in a folder. clone copies an existing repository with its history and sets origin. In a job you mostly clone."

**Real-life example:** starting a new diary versus photocopying a complete one.

## 2.2 git status

```bash
git status        # full explanation, with hints
git status -sb    # short, with branch and ahead/behind
```

**Rule:** When confused, run `git status` first. During a merge or rebase it also tells you the next command.

> **At work: before every commit**
> 
> **Situation.** Asha is about to commit at the end of the day.
> 
> **Do this:** `git status`: right branch? Any surprise file such as `.env` or `debug.log`? Then commit.
> 
> **Not that:** `git add .` and commit without looking. This is how passwords and 200 MB log files get into a repository.

**Say:** "Status shows my branch, what is staged, what is modified, and what is untracked. I check it before each commit."

**Real-life example:** checking your pockets for phone, keys and wallet before leaving home.

## 2.3 git add

| Command | Stages |
|---|---|
| `git add price.js` | One file |
| `git add .` | New, changed and deleted files in **this folder and below** |
| `git add -A` (`--all`) | The same, for the **whole repository** |
| `git add -u` | Changed and deleted tracked files only, no new files |
| `git add -p` | Chosen pieces inside files, asking one by one |

In the root folder `git add .` and `git add -A` do the same thing.

**Trap (2026 course):** `git add *.txt` misses deleted files and subfolders because the **shell** expands the star before Git sees it. With quotes, `git add '*.txt'`, Git does the matching, and both are included.

> **At work: debug lines inside a good change**
> 
> **Situation.** `cart.js` has a real fix and five `console.log` lines used for testing.
> 
> **Do this:** `git add -p cart.js`. Answer `y` for the fix and `n` for the debug lines.
> 
> **Not that:** Committing everything and promising to remove the logs later.

**Say:** "add puts the current version of a change into the staging area. I prefer naming files or using `add -p`, so each commit contains one logical change."

**Real-life example (from the Kunal Kushwaha course):** wedding photos. People come on stage (add), the photo is taken (commit), and only those on stage are in it.

## 2.4 git commit

```bash
git commit -m "Fix wrong total when coupon is applied"
git commit                      # opens the editor for a longer message
git commit -am "Fix typo"       # stage tracked files and commit
```

**Trap:** `-am` skips **new** files. Only files Git already tracks are included.

### Read the output

```text
[main (root-commit) 5214ca9] Add task list
 1 file changed, 2 insertions(+)
 create mode 100644 index.html
```

| Part | Meaning |
|---|---|
| `main` | The branch that received the commit. Check it every time |
| `root-commit` | The first commit of the repository; it has no parent |
| `5214ca9` | Short form of the commit ID, normally at least seven characters. Yours will differ |
| `create mode` | A new file is now tracked |

**Good message rule.** Finish the sentence: "If applied, this commit will ... **fix wrong total when coupon is applied**." Keep the first line near 50 characters, leave a blank line, then explain **why**.

| Weak | Strong |
|---|---|
| `update` | `Retry payment call after timeout` |
| `fixed bug` | `Fix crash when cart is empty` |
| `changes as told` | `Hide COD option above ₹50,000` |

Many teams use **Conventional Commits**: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`. Tools can then build release notes from the messages.

> **At work: production bug at 2 a.m.**
> 
> **Situation.** The on-call engineer reads the log to find what changed in payments today.
> 
> **Do this:** Small commits such as `fix: retry payment call after timeout (SHOP-214)`. The ticket number leads to the full story.
> 
> **Not that:** Eleven commits called "final" and "final 2". The engineer must open every one.

**Say:** "A commit is one logical change that leaves the project working. The message says what and why, because the code already shows how."

**Real-life example:** medicine labels. A strip marked "tablet" helps nobody; "paracetamol 500 mg, for fever" does.

## 2.5 git commit --amend

Replaces the **last** commit with a corrected one.

```bash
git add forgotten.js
git commit --amend --no-edit          # add a file, keep the message
git commit --amend -m "Better text"   # fix the message
```

The commit gets a **new ID**. Before pushing, that harms nobody. After pushing, your branch and the remote differ.

> **At work: forgot one file**
> 
> **Situation.** Asha commits and one minute later sees that the test file is missing. Nothing is pushed.
> 
> **Do this:** `git add price.test.js && git commit --amend --no-edit`.
> 
> **Not that:** Amending a commit that is already on shared `main`. There, make a new commit.

**Say:** "Amend replaces the last commit, so its hash changes. I use it only for commits that nobody else has."

**Real-life example:** correcting a letter before posting it. Once posted, you send a second letter.

## 2.6 git diff

| Command | Compares |
|---|---|
| `git diff` | Working directory with staging |
| `git diff --staged` | Staging with the last commit |
| `git diff HEAD` | Working directory with the last commit |
| `git diff old new` | Two commits: how to get from old to new |
| `git diff main...feature` | What `feature` added since it left `main` |

Green `+` lines were added, red `-` lines removed. Press `q` to leave the viewer.

**Trap (2026 course):** Put the **older** commit first. If the newer one comes first, additions appear as deletions.

> **At work: a last look before asking for review**
> 
> **Situation.** Asha is about to open a pull request.
> 
> **Do this:** `git diff main...HEAD` shows what reviewers will see. Remove leftovers first.
> 
> **Not that:** `git diff main..HEAD` when `main` has moved on. It also shows teammates' new work as if you had removed it.

**Say:** "Plain diff shows unstaged changes, `--staged` shows what I am about to commit, and three dots show what my branch added since it split from main."

**Real-life example:** a tailor comparing old and new measurements and stitching only the difference.

## 2.7 .gitignore

A file listing what Git should not start tracking.

```text
node_modules/
.env
*.log
dist/
!important.log
```

| Commit | Ignore |
|---|---|
| Source code, tests, docs | `node_modules/`, `venv/` |
| `package-lock.json` | Build output |
| `.env.example` with empty values | `.env` with real secrets |

```bash
git rm --cached .env          # stop tracking, keep the file on disk
git check-ignore -v app.log   # which rule ignores this file?
```

**Trap:** `.gitignore` has no effect on files that are **already tracked**. Untrack them first with `git rm --cached`.

Git does not track empty folders. Teams add an empty file, usually named `.gitkeep`, when a folder must exist.

> **At work: .env was committed long ago**
> 
> **Situation.** Asha adds `.env` to `.gitignore`, but it still shows as modified.
> 
> **Do this:** `git rm --cached .env`, commit, and **replace the secrets**, because they remain in history (Chapter 5, topic 8).
> 
> **Not that:** Believing that ignoring the file removed the password from old commits. And tell the team: when they pull this commit, Git deletes their tracked `.env`, so they should back it up.

**Say:** "gitignore stops untracked files from being added. It does not affect tracked ones; for those I use `git rm --cached`. If the file had secrets, I also rotate them."

**Real-life example:** a "do not enter" sign at the gate. It does not remove people who are already inside.

## 2.8 git rm and git mv

| Command | On disk | In Git |
|---|---|---|
| `git rm old.js` | Deleted | Deletion staged |
| `git rm --cached old.js` | **Kept** | Tracking stops with the next commit |
| `git rm -r old/` | Folder deleted | Deletions staged |
| `git rm -f old.js` | Deleted even with uncommitted edits | Those edits are lost |
| `git mv a.js b.js` | Renamed | Rename staged |

**Trap (2026 course):** `git rm folder` without `-r` does not remove "only the folder". It refuses with an error.

Git stores no "rename" record. It detects one by comparing contents, so rename in one commit and make large edits in another. `git log --follow b.js` then shows history across the rename.

> **At work: renaming a file during a big rewrite**
> 
> **Situation.** Asha wants to rename `util.js` to `price.js` and rewrite half of it.
> 
> **Do this:** Commit the rename alone, then commit the rewrite.
> 
> **Not that:** Both in one commit. Reviewers see one file deleted and a new one added, and history is hard to follow.

**Say:** "`git rm` deletes and stages in one step; `--cached` only stops tracking. Renames are detected by similarity, so I keep them in their own commit."

**Real-life example:** leaving a WhatsApp group (`--cached`) versus deleting your account (`rm`).

## 2.9 Test yourself

1. You are in `src/`. Does `git add .` stage a change in `README.md` one level up? — No.
2. A new file was not included by `git commit -am`. Why? — It was untracked.
3. How do you see what is about to be committed? — `git diff --staged`.
4. `.env` is ignored but still tracked. Fix? — `git rm --cached .env`, commit, rotate secrets.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Complete Git and GitHub Tutorial](https://youtu.be/apGV9Kg7ics) by Kunal Kushwaha, [Git and GitHub for Beginners](https://youtu.be/RGOj5yH7evk) by Gwen Faraday, freeCodeCamp.org, [Git & GitHub Crash Course](https://youtu.be/mAFoROnOfHs) by Sumit Saha, freeCodeCamp.org, and [Git Click Forever](https://www.youtube.com/watch?v=PlG2avF6nK8) by Zachary Huang, with corrections and additions.

</div>
