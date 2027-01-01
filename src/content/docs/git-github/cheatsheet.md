---
title: "Git and GitHub cheat sheet"
description: "Git and GitHub cheat sheet: Commits, branches, merging, undoing mistakes and pull requests."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Git and GitHub documents" data-pagefind-ignore><a href="/git-github/handbook/">Handbook</a><a href="/git-github/interview/">Interview</a><a href="/git-github/visual/">Visual guide</a><a href="/git-github/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Git 2.56 and GitHub</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Git_and_GitHub_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## Set up and start

| Command | Use |
|---|---|
| `git config --global user.name "Name"` | Name on commits (same for `user.email`) |
| `git init` / `git clone <url>` | New repository / copy an existing one |
| `git remote add origin <url>` | Connect to GitHub |

## Daily work

| Command | Use |
|---|---|
| `git status -sb` | Where am I, what changed |
| `git add <file>` / `git add -p` | Stage a file / chosen pieces |
| `git diff` / `git diff --staged` | Not staged / about to be committed |
| `git commit -m "Fix ..."` | Save a snapshot |
| `git commit --amend` | Correct the last unpushed commit |
| `git push -u origin <branch>` | First push; later `git push` |
| `git fetch` / `git pull` | Download / download and integrate |

## Branches

| Command | Use |
|---|---|
| `git switch -c name` / `git switch main` | Create and switch / switch |
| `git merge feature` | Join feature into the current branch |
| `git merge --abort` | Leave a conflicted merge |
| `git rebase origin/main` | Replay my commits on the newest main |
| `git rebase -i HEAD~3` | Squash, reorder, reword |
| `git cherry-pick -x <id>` | Copy one commit here |
| `git branch -d name` | Delete a merged branch |
| `git push origin --delete name` | Delete it on GitHub |

## History

| Command | Use |
|---|---|
| `git log --oneline --graph --all` | Picture of history |
| `git log main..feature` | On feature, not on main |
| `git log --follow <file>` | One file, across renames |
| `git log -S "text"` | When text appeared or vanished |
| `git show <id>` / `git blame -L 40,60 <file>` | One commit / who last changed these lines |
| `git bisect start` | Find the commit that broke it |

## Undo

| Situation | Command |
|---|---|
| Edited, not staged | `git restore <file>` |
| Staged | `git restore --staged <file>` |
| Committed, not pushed | `git reset --soft HEAD~1` |
| Pushed and shared | `git revert <id>` |
| Merge was pushed | `git revert -m 1 <merge-id>` |
| Lost a commit | `git reflog`, `git branch rescue <id>` |

**Reset:** soft keeps changes staged, mixed keeps them unstaged, hard deletes them.

## Stash, files and tags

| Command | Use |
|---|---|
| `git stash push -u -m "note"` | Shelve work, new files too |
| `git stash pop` / `apply` | Restore and remove / restore and keep |
| `git rm --cached <file>` | Stop tracking, keep the file |
| `git clean -n` then `-fd` | Preview, then delete untracked files |
| `git tag -a v1.0.0 -m "..."`, `git push origin v1.0.0` | Mark a release; tags need their own push |

## Read what Git prints

| Output | Meaning |
|---|---|
| `[main (root-commit) 5214ca9]` | Branch, first commit, short ID |
| `* [new branch] main -> main` | First push of this branch |
| `b72e726..9c55f72 main -> main` | Remote branch moved from old to new |
| `(HEAD -> main, origin/main)` | You are on `main`; it was in sync at the last contact |
| `UU` / `M` before a file in a merge | You must fix it / Git merged it for you |
| `divergent branches` | Both sides moved: `git pull --rebase` or `--no-rebase` |

**Every day:** `status` → `add` → `commit` → `pull` → `push`. **Only look:** `status`, `log`, `branch`.

## Fork workflow

`git remote add upstream <original>` → `git fetch upstream` → `git switch main` → `git merge --ff-only upstream/main` → `git push origin main`

## Do this, not that

| Do | Not |
|---|---|
| Branch for each task | Commit on `main` |
| Revert on shared branches | Reset and force push |
| Rebase only your own branch | Rebase a shared branch |
| `--force-with-lease --force-if-includes` | `--force` |
| Rotate a leaked secret first | Only delete the file |
| Small PR with a reason | 60 files called "changes" |
| `git clean -n` first | `git clean -fdx` blindly |
| Test after every merge | Trust "no conflicts" |
| Hotfix from the release tag, then merge back | Fix production and forget `main` |

**PR merge buttons:** merge commit keeps everything, squash makes one commit, rebase copies each commit in a straight line.

**Versions:** MAJOR breaking, MINOR feature, PATCH fix.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Complete Git and GitHub Tutorial](https://youtu.be/apGV9Kg7ics) by Kunal Kushwaha, [Git and GitHub for Beginners](https://youtu.be/RGOj5yH7evk) by Gwen Faraday, freeCodeCamp.org, [Git & GitHub Crash Course](https://youtu.be/mAFoROnOfHs) by Sumit Saha, freeCodeCamp.org, and [Git Click Forever](https://www.youtube.com/watch?v=PlG2avF6nK8) by Zachary Huang, with corrections and additions.

</div>
