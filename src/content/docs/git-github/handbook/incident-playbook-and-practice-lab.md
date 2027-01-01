---
title: "Incident Playbook and Practice Lab"
description: "Incident Playbook and Practice Lab: a chapter of the Git and GitHub handbook."
head: [{"tag":"title","content":"Incident Playbook and Practice Lab | Git and GitHub notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"10. Incident Playbook and Practice Lab","order":10}
---

<nav class="doc-tabs" aria-label="Git and GitHub documents" data-pagefind-ignore><a href="/git-github/handbook/" aria-current="true">Handbook</a><a href="/git-github/interview/">Interview</a><a href="/git-github/visual/">Visual guide</a><a href="/git-github/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Git 2.56 and GitHub</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Git_and_GitHub_Learning_Handbook.pdf">Handbook PDF</a></p>

**How to use it.** Cover the right side, read the situation, say your commands aloud, then check.

## 10.1 Local accidents

| Situation | Do this | Not that |
|---|---|---|
| Wrong commit message, not pushed | `git commit --amend -m "..."` | A new commit called "correct message" |
| Forgot a file, not pushed | `git add f`, `git commit --amend --no-edit` | "forgot file" commit |
| Staged a wrong file | `git restore --staged f` | Deleting the file |
| Edited on `main`, nothing committed | `git switch -c feature/x` | Copying files by hand |
| Committed on `main`, not pushed | `git switch -c feature/x`, then `git branch -f main origin/main` | Pushing it quickly |
| Hard reset removed a commit | `git reflog`, `git branch rescue <id>` | Cloning again |
| Deleted a file, not committed | `git restore f` (after `git rm`: add `--staged --worktree`) | Rewriting it |
| Deleted a file many commits ago | `git log -- f`, then `git restore --source=<deleting-commit>~1 f` | Asking for an email copy |
| Dropped a stash by mistake | Its ID was printed when dropped: `git stash apply <id>` | Closing the terminal |

## 10.2 Team accidents

| Situation | Do this | Not that |
|---|---|---|
| Push rejected | `git pull --rebase`, test, push | `--force` |
| Broken commit on shared `main` | `git revert <id>` through a PR | `reset --hard` and force |
| Merged the wrong PR | Revert button, or `git revert -m 1 <merge>` | Editing by hand |
| Someone force pushed over your commits | Your clone still has them: reflog, `git switch -c rescue <id>`, push that, talk | Force pushing back in anger |
| Password pushed | Rotate, report, clean, prevent | Only deleting the file |
| Merge went badly, not finished | `git merge --abort` | Deleting random markers |
| Rebase went badly, not finished | `git rebase --abort` | Continuing with guesses |
| Rebase finished but is wrong | Reflog, then `git reset --hard <id before>` (clean directory) | Fixing on top |
| Bug appeared "sometime" | `git bisect` | Reading every diff |
| Teammate on leave, their PR is urgent | `git fetch`, `git switch their-branch`, continue with their knowledge | Copying their code into your PR without credit |

## 10.3 Error messages in plain words

| Git says | It means | Next step |
|---|---|---|
| `not a git repository` | Wrong folder | `cd` into the project |
| `Please tell me who you are` | Name and email not set | `git config --global user.name ...` |
| `src refspec main does not match any` | No branch `main` here, or no commits yet | `git branch`, then commit |
| `remote origin already exists` | Remote is already set | `git remote set-url origin <url>` |
| `has no upstream branch` | First push of this branch | `git push -u origin <branch>` |
| `rejected (fetch first)` | Remote is ahead | `git pull --rebase` |
| `Need to specify how to reconcile divergent branches` | Both sides moved | `git pull --rebase` or `--no-rebase` |
| `refusing to merge unrelated histories` | The two repositories share no commit | Check the URL first |
| `Your local changes would be overwritten` | Uncommitted edits are in the way | Commit or stash |
| `You are in 'detached HEAD' state` | You are on a commit, not a branch | `git switch -c name` to keep work |
| `Permission denied (publickey)` | SSH key missing or not added | Add the public key |
| `is a merge but no -m option was given` | Reverting a merge | `git revert -m 1 <id>` |

## 10.4 Practice lab: a team on one laptop

A bare repository plays GitHub, and two clones play Asha and Ravi. Run it in Git Bash, in an empty folder.

```bash
git init --bare -b main hub.git
git clone hub.git asha
cd asha
git config user.name Asha
git config user.email asha@example.com
git switch -c main 2>/dev/null
echo "delivery = 50" > price.txt
git add . && git commit -m "Add price file"
git push -u origin main
cd ..
git clone hub.git ravi
cd ravi
git config user.name Ravi
git config user.email ravi@example.com
```

### Exercise 1: rejected push and conflict

```bash
echo "delivery = 40" > price.txt
git commit -am "Members pay 40" && git push
cd ../asha
echo "delivery = 60" > price.txt
git commit -am "Raise delivery to 60"
git push                       # rejected: Ravi was first
git pull --rebase              # conflict: read both sides
echo "delivery = 60, members 40" > price.txt
git add price.txt
GIT_EDITOR=true git rebase --continue
git push
```

### Exercise 2: lose a commit and find it

```bash
echo "idea" > idea.txt && git add . && git commit -m "Good idea"
git reset --hard HEAD~1        # gone?
git reflog -3                  # still there
git branch rescue "HEAD@{1}"
git log --oneline -1 rescue
```

### Exercise 3: revert a bad release

```bash
echo "delivery = 6000" > price.txt
git commit -am "Update price" && git push
git revert --no-edit HEAD && git push
cat price.txt                  # correct again, history kept
```

### Exercise 4: stash with a new file

```bash
echo "draft" > draft.txt
git stash                      # says: No local changes to save
git stash push -u -m "draft"   # now it works
git stash pop
```

## 10.5 Commands to respect

| Command | Danger | Safer habit |
|---|---|---|
| `git reset --hard` | Destroys uncommitted edits | `git stash` first |
| `git clean -fdx` | Deletes `.env` and other ignored files | `git clean -n` first |
| `git push --force` | Destroys others' commits on the remote | `--force-with-lease --force-if-includes`, own branch only |
| `git restore .` | Discards unstaged edits | `git diff` first |
| `git branch -D` | Removes unmerged work | Try `-d` first |
| `git stash drop` / `clear` | Removes saved work | `git stash show -p` first |

## 10.6 Test yourself

1. Undo a merge that is still in conflict? — `git merge --abort`.
2. A colleague's force push removed your pushed commits. Where are they? — In your own clone and its reflog.
3. `src refspec main does not match any`: two causes? — No commit yet, or the branch has another name.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Complete Git and GitHub Tutorial](https://youtu.be/apGV9Kg7ics) by Kunal Kushwaha, [Git and GitHub for Beginners](https://youtu.be/RGOj5yH7evk) by Gwen Faraday, freeCodeCamp.org, [Git & GitHub Crash Course](https://youtu.be/mAFoROnOfHs) by Sumit Saha, freeCodeCamp.org, and [Git Click Forever](https://www.youtube.com/watch?v=PlG2avF6nK8) by Zachary Huang, with corrections and additions.

</div>
