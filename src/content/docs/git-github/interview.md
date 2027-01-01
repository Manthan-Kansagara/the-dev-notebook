---
title: "Git and GitHub interview questions"
description: "Git and GitHub interview questions: Commits, branches, merging, undoing mistakes and pull requests."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Git and GitHub documents" data-pagefind-ignore><a href="/git-github/handbook/">Handbook</a><a href="/git-github/interview/" aria-current="true">Interview</a><a href="/git-github/visual/">Visual guide</a><a href="/git-github/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Git 2.56 and GitHub</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Git_and_GitHub_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

Questions with short spoken answers, real-life examples and traps.

Say each answer aloud before you read it.

## Part A: Foundations

### 1. What is version control and why do we need it?

**Say:** "Version control records every change with its author, time and reason. It lets many people work in parallel, compare versions and undo a mistake without losing other work."

**Real-life example:** a bank passbook. You do not only see today's balance; you see every entry that led to it.

### 2. How is Git different from SVN?

**Say:** "Git is distributed: a normal clone holds the full history, so I can commit, branch and read logs offline. The server is only the agreed meeting point."

**Real-life example:** everyone in a study group owns a full photocopy of the notes, instead of sharing one notebook locked in a cupboard.

### 3. What is the difference between Git and GitHub?

**Say:** "Git is the version control tool on my machine. GitHub hosts the repository and adds collaboration: pull requests, reviews, issues and automation."

**Real-life example (from the 2026 course):** Git is the coffee, GitHub is the coffee shop that serves it.

### 4. How do you configure Git, and which setting wins?

**Say:** "Git reads system, then global, then local config, and the most specific value wins. I keep my personal identity global and set the work email inside work repositories."

**Real-life example:** a company dress code, a department rule and a rule for one meeting: the most specific one applies.

### 5. Explain the working directory, staging area and repository.

**Say:** "Changes move from the working directory to the staging area with add, and into the local repository with commit. Staging exists so that I decide exactly what goes into each commit. Push is a separate step."

**Real-life example (from the 2026 course):** before a party you check yourself in the mirror. Staging is the mirror; commit is walking out of the door.

### 6. What states can a file have?

**Say:** "A file is untracked, unmodified, modified or staged. Commit takes only what is staged, so a new file I forgot to add never reaches the team."

**Real-life example:** a guest not on the guest list (untracked) is not counted for dinner, even if they are standing in the hall.

### 7. What is inside a commit?

**Say:** "A commit is an immutable snapshot pointing to a tree and its parent. Its hash covers the content and the parent, so changing anything creates a new commit. All of it lives in the `.git` folder."

**Real-life example:** a numbered, sealed court record. You can add a correction as a new record, but you cannot quietly change an old one.

### 8. What are HEAD and a branch?

**Say:** "A branch is just a pointer to a commit. HEAD tells Git which branch I am on. When I commit, the branch pointer moves forward and HEAD follows it."

**Real-life example:** a bookmark (branch) in a book, and your finger (HEAD) on the bookmark you are using.

## Part B: Everyday commands

### 9. When do you use git init and when git clone?

**Say:** "init starts a new history in a folder. clone copies an existing repository with its history and sets origin. In a job you mostly clone."

**Real-life example:** starting a new diary versus photocopying a complete one.

### 10. What does git status tell you?

**Say:** "Status shows my branch, what is staged, what is modified, and what is untracked. I check it before each commit."

**Real-life example:** checking your pockets for phone, keys and wallet before leaving home.

### 11. What is the difference between git add . and git add -A?

**Say:** "add puts the current version of a change into the staging area. I prefer naming files or using `add -p`, so each commit contains one logical change."

**Real-life example (from the Kunal Kushwaha course):** wedding photos. People come on stage (add), the photo is taken (commit), and only those on stage are in it.

### 12. What makes a good commit?

**Say:** "A commit is one logical change that leaves the project working. The message says what and why, because the code already shows how."

**Real-life example:** medicine labels. A strip marked "tablet" helps nobody; "paracetamol 500 mg, for fever" does.

### 13. How do you change the last commit?

**Say:** "Amend replaces the last commit, so its hash changes. I use it only for commits that nobody else has."

**Real-life example:** correcting a letter before posting it. Once posted, you send a second letter.

### 14. How do you compare changes?

**Say:** "Plain diff shows unstaged changes, `--staged` shows what I am about to commit, and three dots show what my branch added since it split from main."

**Real-life example:** a tailor comparing old and new measurements and stitching only the difference.

### 15. How does .gitignore work, and what if the file is already tracked?

**Say:** "gitignore stops untracked files from being added. It does not affect tracked ones; for those I use `git rm --cached`. If the file had secrets, I also rotate them."

**Real-life example:** a "do not enter" sign at the gate. It does not remove people who are already inside.

### 16. How do you stop tracking a file without deleting it?

**Say:** "`git rm` deletes and stages in one step; `--cached` only stops tracking. Renames are detected by similarity, so I keep them in their own commit."

**Real-life example:** leaving a WhatsApp group (`--cached`) versus deleting your account (`rm`).

## Part C: Reading history

### 17. How do you search the commit history?

**Say:** "I read history with `log --oneline --graph`, narrow it by path, author or date, and use `-S` to find when a piece of code appeared or disappeared."

**Real-life example:** a bank statement filtered by date, shop or amount.

### 18. How do you see an old version of a file without switching?

**Say:** "show displays one object, usually a commit with its diff. With `commit:path` it prints an old version of a file without changing my working directory."

**Real-life example:** viewing an old photo without going back to that day.

### 19. How do you find out why a line of code exists?

**Say:** "blame shows the last commit for each line. I use it to find the reason behind code, then read that commit or pull request."

**Real-life example:** the initials beside a correction in a register tell you whom to ask.

### 20. How would you find the commit that introduced a bug?

**Say:** "bisect does a binary search between a good and a bad commit. 1000 commits need about 10 tests, and it can run a test script by itself."

**Real-life example:** finding a burnt bulb in a serial light chain by testing half of the chain each time.

### 21. What is a detached HEAD?

**Say:** "Detached HEAD is not an error. I am on a commit, not on a branch. It is fine for looking; if I commit there, I create a branch to keep the work."

**Real-life example:** reading a book without a bookmark. Close it and you must search for the page.

### 22. What is the difference between a tag and a branch?

**Say:** "A tag is a fixed name for a commit, normally a release. A branch moves with new commits; a tag does not. I use annotated tags and push them explicitly."

**Real-life example:** a milestone stone on a road: the car (branch) moves on, the stone stays.

## Part D: Branching and merging

### 23. What is a branch in Git?

**Say:** "A branch is a lightweight pointer to a commit. It isolates unfinished work, so main stays releasable while several people work in parallel."

**Real-life example (from the 2026 course):** a restaurant tries a new recipe in a test kitchen, not in the main kitchen during dinner.

### 24. Which branch commands do you use daily?

**Say:** "I update main, create a branch with `git switch -c`, and delete it after the merge. `-d` refuses to delete unmerged work, `-D` forces it."

**Real-life example:** take a fresh photocopy of the form before filling it, not last year's version.

### 25. What is the difference between a fast-forward and a three-way merge?

**Say:** "If main has not moved, Git just moves the pointer forward: fast-forward. If both moved, it does a three-way merge using the common ancestor and records a commit with two parents."

**Real-life example:** if nobody edited the shared document while you were away, your copy simply replaces it. If someone did, the two must be combined.

### 26. How do you resolve a merge conflict?

**Say:** "A conflict means both branches changed the same lines, or one edited what the other deleted. I read both sides, talk to the author if the intent is unclear, write the correct version, remove the markers, run tests, then add and commit."

**Real-life example:** two family members write different dinner times on the same calendar day. The calendar cannot decide; they must talk.

### 27. How do you keep a feature branch up to date?

**Say:** "I regularly bring main into my feature branch, by merge if the branch is shared, or by rebase if only I use it. Small, frequent updates are easier than one big one."

**Real-life example:** washing plates after each meal instead of once a week.

### 28. What do you do with a branch after merging?

**Say:** "Feature branches are temporary. After merging I delete them locally and on the remote. The commits stay in main's history."

**Real-life example:** taking down the scaffolding when the building is finished.

## Part E: Undoing mistakes

### 29. You made a mistake. How do you choose the right undo command?

**Say:** "I first ask whether the change is unstaged, staged, committed or pushed. The answers are restore, restore --staged, amend or reset, and revert."

**Real-life example:** pencil notes can be erased; a printed newspaper needs a correction notice in the next issue.

### 30. What does git restore do?

**Say:** "restore works on files: it discards edits, or unstages them with `--staged`. Discarded unstaged edits cannot be recovered through Git, so I check the diff first."

**Real-life example:** closing a document without saving.

### 31. Explain reset --soft, --mixed and --hard.

**Say:** "Reset moves the branch pointer. Soft keeps changes staged, mixed keeps them unstaged, hard discards them. I use it on local commits only; for pushed commits I use revert."

**Real-life example:** un-sending a parcel that is still at home. Soft: still packed. Mixed: unpacked on the table. Hard: thrown away.

### 32. What is the difference between reset and revert?

**Say:** "Reset moves the branch backwards and rewrites history; revert adds an opposite commit. On shared branches I always revert, because teammates already have the old commit."

**Real-life example:** a wrong ledger entry is fixed by a reversing entry, not by tearing out the page.

### 33. How do you recover a lost commit?

**Say:** "reflog records where HEAD and branches pointed locally. After a wrong hard reset or a deleted branch I find the old commit there and create a branch on it."

**Real-life example:** the recycle bin: things stay for a while, not forever.

### 34. What does git clean do?

**Say:** "clean deletes untracked files permanently, so I always run it with `-n` first."

**Real-life example:** checking the bag before throwing out the rubbish.

### 35. Restore, reset or revert: when do you use each?

**Say:** "Restore is for files, reset is for my local branch, revert is for shared history."

**Real-life example:** erase a word, go back a page, or print a correction.

### 36. You pushed a password to GitHub. What do you do?

**Say:** "First I rotate the secret, because removing it from Git does not make it secret again. Then I clean the code, consider a history rewrite with the team, and add secret scanning."

**Real-life example:** you lost your house key in the street. Change the lock; do not just search for the key.

## Part F: Remotes

### 37. What is a remote? What is origin?

**Say:** "A remote is a named link to another repository. origin is a convention, not a keyword, and I can have several, such as origin and upstream."

**Real-life example:** a saved contact name in your phone in place of the full number.

### 38. What does git push -u do?

**Say:** "Push sends my local commits to a remote branch. The first time I use `-u` so that Git remembers which remote branch mine follows."

**Real-life example:** handing your chapter to the editor. Until then it is only on your desk.

### 39. What is the difference between fetch and pull?

**Say:** "Fetch downloads and lets me look; pull is fetch plus merge or rebase into my current branch. When I want to review incoming changes first, I fetch."

**Real-life example:** fetch is collecting the post from the letterbox; pull is collecting it and also acting on every letter.

### 40. Your push is rejected. What now?

**Say:** "A non-fast-forward rejection means the remote is ahead of me. I integrate the remote changes, test and push again; I do not force."

**Real-life example:** the register has new entries since you copied it. Add yours below them; do not replace the page.

### 41. Is force push ever acceptable?

**Say:** "I force push only my own feature branch after a rebase, with `--force-with-lease`, so that I do not overwrite commits I have not seen. Shared branches are protected."

**Real-life example:** before repainting a shared wall, check that nobody has hung a new picture there since you last looked.

### 42. SSH or HTTPS: how does authentication work?

**Say:** "With SSH, GitHub holds my public key and my machine proves it has the private one. With HTTPS I use a credential manager or a token, not my password."

**Real-life example:** you give the bank your specimen signature (public key), but nobody gets your hand (private key).

### 43. What do ahead and behind mean?

**Say:** "origin/main is my local memory of the remote at the last fetch. Ahead means unpushed commits, behind means commits I have not integrated."

**Real-life example:** a cricket score on your phone is only as fresh as the last refresh.

## Part G: Stash, rebase and cherry-pick

### 44. What is git stash? How do pop and apply differ?

**Say:** "Stash shelves uncommitted work so I can switch context. pop restores and removes it, apply keeps it. It is local and temporary, so for more than a few hours I prefer a WIP commit."

**Real-life example:** clearing your study table into a drawer when guests arrive.

### 45. What does git rebase do?

**Say:** "Rebase replays my commits on top of the latest main, giving a straight history without an extra merge commit. The commits get new hashes, so I do it on branches only I use."

**Real-life example:** you wrote chapter 3 using an old chapter 2. When chapter 2 is updated, you rewrite chapter 3 to follow the new one.

### 46. Merge or rebase: which do you prefer?

**Say:** "Merge preserves history and is safe for shared branches. Rebase gives a clean line but rewrites commits. I rebase my private branch and merge into shared ones, and I follow the team's policy."

**Real-life example:** merge is the raw meeting recording; rebase is the edited minutes.

### 47. How do you squash commits?

**Say:** "Interactive rebase lets me squash, reorder and reword local commits before sharing. Squash keeps both messages, fixup throws the second away."

**Real-life example:** writing the fair copy of an assignment from rough pages.

### 48. When do you use cherry-pick?

**Say:** "Cherry-pick copies a specific commit to another branch with a new hash. I use it to backport fixes to release branches, not as a replacement for merging."

**Real-life example:** photocopying one page from a friend's notebook, not the whole book.

### 49. How can you work on two branches at the same time?

**Say:** "A worktree gives me two branches checked out at the same time in two folders that share one repository. It replaces stash when the interruption is long."

**Real-life example:** a second desk in the same office, using the same filing cabinet.

## Part H: GitHub

### 50. What is a pull request?

**Say:** "A pull request asks the team to review and merge my branch. It shows the diff, runs CI and records the discussion. I keep it small, explain why, and say how to test it."

**Real-life example:** submitting a leave form that a manager checks before it becomes official.

### 51. How do you give and receive a code review?

**Say:** "Review catches bugs, spreads knowledge and keeps the code consistent. I comment on the code, separate must-fix from nice-to-have, and as an author I answer every point."

**Real-life example:** a second pharmacist checking a prescription before it is handed over.

### 52. What are the three ways to merge a pull request?

**Say:** "Merge commit keeps everything, squash turns the PR into one commit, rebase keeps separate commits in a straight line. Many teams use squash for a readable main and easy reverts."

**Real-life example:** send the whole chat, a one-line summary, or the cleaned key points.

### 53. What is the difference between a fork and a branch?

**Say:** "A fork is my own server-side copy, used when I have no write access. origin is my fork, upstream is the original. I branch in the fork and open a PR to upstream."

**Real-life example:** you cannot write in a library book, so you photocopy it, mark your corrections and send them to the author.

### 54. How do you connect issues with code?

**Say:** "Issues track the why, pull requests track the how. I link them, so from any line of code I can reach the commit, the PR and the original problem."

**Real-life example:** a complaint number at a service centre that joins the complaint, the visit and the repair.

### 55. How do you protect the main branch?

**Say:** "main is protected: no direct or force pushes, at least one approval, and green checks. CODEOWNERS automatically asks the right team for sensitive folders."

**Real-life example:** a bank locker needs two keys, whoever you are.

### 56. What is GitHub Actions?

**Say:** "Actions runs workflows on events. On each PR ours would install, lint and test, and branch protection blocks the merge until it passes. Secrets stay in GitHub's secret store."

**Real-life example:** airport security: every bag goes through the same scanner, no matter who owns it.

### 57. What belongs in a README?

**Say:** "A good README lets a stranger run the project without asking me: purpose, setup, environment variables, commands and a screenshot."

**Real-life example:** the instruction sheet inside a furniture box.

## Part I: Team workflows

### 58. Walk me through your Git workflow for one task.

**Say:** "I pull main, branch from it with the ticket number, make small commits, sync with main, push, open a PR, handle review and CI, then squash merge and delete the branch."

**Real-life example:** an order slip in a restaurant kitchen: taken, cooked, checked at the counter, served, slip removed.

### 59. Compare GitHub Flow, Git Flow and trunk-based development.

**Say:** "GitHub Flow has one main branch and short feature branches. Git Flow adds develop, release and hotfix branches for planned versions. Trunk-based merges tiny changes daily behind flags. I choose by release frequency and test quality."

**Real-life example:** a tea stall serves each cup when ready (GitHub Flow); a wedding caterer plans one big serving (Git Flow).

### 60. How does code move from development to production?

**Say:** "Code moves in one direction: PR to main, automatic deploy to staging, then the same build is approved for production. Only configuration differs."

**Real-life example:** rehearsal in full costume before the actual show, with the same actors.

### 61. How do you make a release?

**Say:** "A release is an annotated, versioned tag that CI builds and deploys. Because tags are fixed, rolling back means redeploying the previous one."

**Real-life example:** a printed edition of a book: errors go into the next edition, not into copies already sold.

### 62. How do you handle a production hotfix?

**Say:** "I branch from the production tag, not from main, make the smallest fix, release a patch version, and merge it back so that the bug does not return."

**Real-life example:** a plumber closes the leak tonight and also corrects the building's plan.

### 63. What are Git hooks?

**Say:** "Hooks run scripts on Git events. I keep client hooks fast, for formatting and secret scans, and enforce the real rules in CI because local hooks can be skipped."

**Real-life example:** spell check before sending an email; the editor still reads it.

### 64. How do you handle large files in Git?

**Say:** "Git is made for text. Large binaries go to LFS or object storage. Deleting a big file in a new commit does not shrink the repository, because history keeps it."

**Real-life example:** keep the furniture in a warehouse and only the receipt in your file.

### 65. Why does a whole file show as changed when only one line was edited?

**Say:** "Line-ending noise is solved in the repository with `.gitattributes`, not on each laptop."

**Real-life example:** the exam paper says "write in blue ink", so nobody has to guess.

## Part J: Scenario round

### 66. It is Friday evening and your merge broke payments. What do you do?

**Say:** "I restore service first: revert the merge through a fast PR, or redeploy the previous tag. I tell the team, then find the cause on a branch, add a test that would have caught it, and merge the fix again."

**Real-life example:** switch off the main supply first, then look for the faulty wire.

### 67. Two developers edited the same function. How do you handle the conflict?

**Say:** "I read both changes and their tickets, and speak to the other developer if the intent is unclear. I write a version that satisfies both, remove the markers, run the tests and mention it in the PR."

**Real-life example:** two doctors prescribe for one patient; they talk before the patient takes both.

### 68. Main moved 50 commits ahead of your branch. What do you do?

**Say:** "Fetch, then rebase my branch on origin/main if only I use it, or merge main into it if it is shared. I solve conflicts, run the tests, and push, with lease if I rebased."

**Real-life example:** you return from leave and read the new rules before continuing the old work.

### 69. A teammate force pushed and your commits disappeared from the branch.

**Say:** "They are still in my clone. I find them in the reflog, put them on a rescue branch and push it. We combine the work together, then block force pushes on that branch."

**Real-life example:** the shared notice was torn down, but you still have your own copy.

### 70. You committed to main by mistake. Fix it before and after pushing.

**Say:** "Not pushed: create a feature branch at this point, then move local main back to origin/main. Already pushed: revert on main, tell the team, and use branch protection so it cannot happen again."

**Real-life example:** a letter still on the desk can be taken back; a posted one needs a second letter.

### 71. The client wants only one of ten finished features released.

**Say:** "If the feature is already isolated, I release it from its branch or cherry-pick its squashed commit to a release branch and test there. For the future I suggest feature flags, so release is separate from merge."

**Real-life example:** serving one dish from the kitchen while the others wait.

### 72. A bug exists now but not in last month's release. How do you find it?

**Say:** "git bisect between the good tag and the current commit, with an automated test if possible. For 500 commits that is about nine tests. Then I read that commit and its PR."

**Real-life example:** finding a page in a dictionary by opening it in the middle.

### 73. The repository is 4 GB and cloning takes 20 minutes.

**Say:** "I look for large files in history. Short term, use shallow or partial clones, especially in CI. Long term, move binaries to LFS and, with everyone's agreement, rewrite history with git filter-repo and clone again."

**Real-life example:** emptying a store room needs the whole family's agreement, not one person with a bin.

### 74. How would you set up Git for a new team of six?

**Say:** "One protected main, short feature branches, PRs with one approval, CI running lint and tests, squash merge, automatic branch deletion, a PR template, .gitignore, .gitattributes and tagged releases."

**Real-life example:** agree on the house rules on the first day, not after the first fight.

### 75. Your reviewer asks for a change you think is wrong.

**Say:** "I explain my reason with evidence, such as a test or a measurement, and ask for theirs. If we still differ, we have a short call or ask the lead, and I write the decision in the PR."

**Real-life example:** two cooks settle the salt question by tasting, not by shouting.

## Part K: Command round

### 76. Undo the last commit but keep the changes staged.

```bash
git reset --soft HEAD~1
```

### 77. List commits that are on feature but not on main.

```bash
git log --oneline main..feature
```

### 78. Bring a deleted file back from history.

```bash
git log --oneline -- path/file.js        # newest entry is the deletion
git restore --source=<that-id>~1 path/file.js
```

### 79. Combine the last three commits into one.

```bash
git reset --soft HEAD~3
git commit -m "Add coupon support"
# or: git rebase -i HEAD~3, then use squash or fixup
```

### 80. Move your last commit to a new branch and clean main. Nothing is pushed.

```bash
git switch -c feature/x
git branch -f main HEAD~1
```

### 81. Delete a branch locally and on the remote.

```bash
git branch -d feature/x
git push origin --delete feature/x
```

### 82. Show which files a branch changed since it left main.

```bash
git diff --name-only main...feature
```

### 83. Update your fork from the original project.

```bash
git fetch upstream
git switch main
git merge --ff-only upstream/main
git push origin main
```

### 84. Stop tracking a committed .env file but keep it on disk.

```bash
git rm --cached .env
echo ".env" >> .gitignore
git add .gitignore
git commit -m "Stop tracking .env"
```

### 85. Revert a merge commit on main.

```bash
git log --oneline --merges -3
git revert -m 1 <merge-id>
```

## Part L: Reading what Git tells you

### 86. A merge finished without conflicts. Is the code safe to release?

**Say:** "Not yet. Git stops for textual clashes, such as edits to the same or neighbouring lines, or an edit against a delete. Two changes in separate places can still break each other, so I run the tests and look at the result after the merge."

**Real-life example:** two people decorate one room. One paints the wall dark, the other hangs a dark picture. Nobody touched the other's work, but the picture cannot be seen.

### 87. What does `b72e726..9c55f72  main -> main` mean after a push?

**Say:** "The branch on the server moved from the first commit to the second. The left name is my branch, the right name is the remote one. In a fetch the direction is reversed: the left is the server's branch and the right is my origin/main."

**Real-life example:** a courier receipt: from whom, to whom, and which parcels.

### 88. You switch to main and your new file disappears. Is it lost?

**Say:** "No. If I committed it on the feature branch, it is saved there. Switching replaces the tracked files with the snapshot of the other branch. I switch back and the file returns."

**Real-life example:** changing the TV channel does not delete the film on the first channel.

### 89. git pull stops with "Need to specify how to reconcile divergent branches". Why?

**Say:** "My branch and the remote branch both have new commits, and Git does not know whether I want a merge or a rebase. I choose for this pull with `--no-rebase` or `--rebase`, or set `pull.rebase` once."

**Real-life example:** two people continued the same story from page 10. Someone must decide how the two versions become one.

### 90. How do you read git log --graph?

**Say:** "From the bottom up. Each star is a commit. Where one line becomes two, a branch started; where two lines join, there is a merge commit with two parents."

**Real-life example:** a railway map: one track splits into two and later joins again.

### 91. main has not moved. Why does GitHub still create a merge commit for your PR?

**Say:** "The merge commit option uses `--no-ff`, so every pull request stays visible as one join and can be undone with one `git revert -m 1`. Locally, a plain `git merge` would fast-forward."

**Real-life example:** a visitor signs the register even when nobody else is waiting at the door.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Complete Git and GitHub Tutorial](https://youtu.be/apGV9Kg7ics) by Kunal Kushwaha, [Git and GitHub for Beginners](https://youtu.be/RGOj5yH7evk) by Gwen Faraday, freeCodeCamp.org, [Git & GitHub Crash Course](https://youtu.be/mAFoROnOfHs) by Sumit Saha, freeCodeCamp.org, and [Git Click Forever](https://www.youtube.com/watch?v=PlG2avF6nK8) by Zachary Huang, with corrections and additions.

</div>
