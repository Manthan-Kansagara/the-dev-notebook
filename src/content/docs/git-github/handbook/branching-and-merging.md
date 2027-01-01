---
title: "Branching and Merging"
description: "A separate line of work. You can break things there while main stays safe."
head: [{"tag":"title","content":"Branching and Merging | Git and GitHub notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"4. Branching and Merging","order":4}
---

<nav class="doc-tabs" aria-label="Git and GitHub documents" data-pagefind-ignore><a href="/git-github/handbook/" aria-current="true">Handbook</a><a href="/git-github/interview/">Interview</a><a href="/git-github/visual/">Visual guide</a><a href="/git-github/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Git 2.56 and GitHub</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Git_and_GitHub_Learning_Handbook.pdf">Handbook PDF</a></p>

## 4.1 What a branch is

:::tip[In simple words]
A separate line of work. You can break things there while `main` stays safe.
:::

:::note[Technical definition]
A branch is a movable pointer to a commit. Creating one copies no files.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 4.1 What a branch is" style="--w:417px"><svg id="d40f373923e4e" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width: 417px;" viewBox="-109 -20.5 417 150.03627014160156" role="graphics-document document" aria-roledescription="gitGraph"><style>#d40f373923e4e{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d40f373923e4e .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d40f373923e4e .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d40f373923e4e .error-icon{fill:var(--d-fill-3);}#d40f373923e4e .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d40f373923e4e .edge-thickness-normal{stroke-width:1px;}#d40f373923e4e .edge-thickness-thick{stroke-width:3.5px;}#d40f373923e4e .edge-pattern-solid{stroke-dasharray:0;}#d40f373923e4e .edge-thickness-invisible{stroke-width:0;fill:none;}#d40f373923e4e .edge-pattern-dashed{stroke-dasharray:3;}#d40f373923e4e .edge-pattern-dotted{stroke-dasharray:2;}#d40f373923e4e .marker{fill:var(--d-line);stroke:var(--d-line);}#d40f373923e4e .marker.cross{stroke:var(--d-line);}#d40f373923e4e svg{font-family:Inter Variable;font-size:14px;}#d40f373923e4e p{margin:0;}#d40f373923e4e .commit-id,#d40f373923e4e .commit-msg,#d40f373923e4e .branch-label{fill:lightgrey;color:lightgrey;font-family:'trebuchet ms',verdana,arial,sans-serif;font-family:var(--mermaid-font-family);}#d40f373923e4e .branch-label0{fill:var(--d-text);}#d40f373923e4e .commit0{stroke:var(--d-fill-2);fill:var(--d-fill-2);}#d40f373923e4e .commit-highlight0{stroke:rgb(111.1666666666, 108.7499999999, 106.3333333333);fill:rgb(111.1666666666, 108.7499999999, 106.3333333333);}#d40f373923e4e .label0{fill:var(--d-fill-2);}#d40f373923e4e .arrow0{stroke:var(--d-fill-2);}#d40f373923e4e .branch-label1{fill:var(--d-text);}#d40f373923e4e .commit1{stroke:hsl(210, 2.2222222222%, 57.3529411765%);fill:hsl(210, 2.2222222222%, 57.3529411765%);}#d40f373923e4e .commit-highlight1{stroke:rgb(111.1666666666, 108.7499999999, 106.3333333333);fill:rgb(111.1666666666, 108.7499999999, 106.3333333333);}#d40f373923e4e .label1{fill:hsl(210, 2.2222222222%, 57.3529411765%);}#d40f373923e4e .arrow1{stroke:hsl(210, 2.2222222222%, 57.3529411765%);}#d40f373923e4e .branch-label2{fill:var(--d-text);}#d40f373923e4e .commit2{stroke:hsl(210, 7.6923076923%, 69.9019607843%);fill:hsl(210, 7.6923076923%, 69.9019607843%);}#d40f373923e4e .commit-highlight2{stroke:rgb(82.6538461539, 76.75, 70.8461538462);fill:rgb(82.6538461539, 76.75, 70.8461538462);}#d40f373923e4e .label2{fill:hsl(210, 7.6923076923%, 69.9019607843%);}#d40f373923e4e .arrow2{stroke:hsl(210, 7.6923076923%, 69.9019607843%);}#d40f373923e4e .branch-label3{fill:var(--d-text);}#d40f373923e4e .commit3{stroke:hsl(180, 3.4482758621%, 63.6274509804%);fill:hsl(180, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .commit-highlight3{stroke:rgb(95.9482758621, 89.5517241379, 89.5517241379);fill:rgb(95.9482758621, 89.5517241379, 89.5517241379);}#d40f373923e4e .label3{fill:hsl(180, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .arrow3{stroke:hsl(180, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .branch-label4{fill:var(--d-text);}#d40f373923e4e .commit4{stroke:hsl(150, 3.4482758621%, 63.6274509804%);fill:hsl(150, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .commit-highlight4{stroke:rgb(95.9482758621, 89.5517241379, 92.75);fill:rgb(95.9482758621, 89.5517241379, 92.75);}#d40f373923e4e .label4{fill:hsl(150, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .arrow4{stroke:hsl(150, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .branch-label5{fill:var(--d-text);}#d40f373923e4e .commit5{stroke:hsl(120, 3.4482758621%, 63.6274509804%);fill:hsl(120, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .commit-highlight5{stroke:rgb(95.9482758621, 89.5517241379, 95.9482758621);fill:rgb(95.9482758621, 89.5517241379, 95.9482758621);}#d40f373923e4e .label5{fill:hsl(120, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .arrow5{stroke:hsl(120, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .branch-label6{fill:var(--d-text);}#d40f373923e4e .commit6{stroke:hsl(270, 3.4482758621%, 63.6274509804%);fill:hsl(270, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .commit-highlight6{stroke:rgb(92.75, 95.9482758621, 89.5517241379);fill:rgb(92.75, 95.9482758621, 89.5517241379);}#d40f373923e4e .label6{fill:hsl(270, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .arrow6{stroke:hsl(270, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .branch-label7{fill:var(--d-text);}#d40f373923e4e .commit7{stroke:hsl(330, 3.4482758621%, 63.6274509804%);fill:hsl(330, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .commit-highlight7{stroke:rgb(89.5517241379, 95.9482758621, 92.75);fill:rgb(89.5517241379, 95.9482758621, 92.75);}#d40f373923e4e .label7{fill:hsl(330, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .arrow7{stroke:hsl(330, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .branch-label8{fill:var(--d-text);}#d40f373923e4e .commit8{stroke:var(--d-fill-2);fill:var(--d-fill-2);}#d40f373923e4e .commit-highlight8{stroke:rgb(111.1666666666, 108.7499999999, 106.3333333333);fill:rgb(111.1666666666, 108.7499999999, 106.3333333333);}#d40f373923e4e .label8{fill:var(--d-fill-2);}#d40f373923e4e .arrow8{stroke:var(--d-fill-2);}#d40f373923e4e .branch-label9{fill:var(--d-text);}#d40f373923e4e .commit9{stroke:hsl(210, 2.2222222222%, 57.3529411765%);fill:hsl(210, 2.2222222222%, 57.3529411765%);}#d40f373923e4e .commit-highlight9{stroke:rgb(111.1666666666, 108.7499999999, 106.3333333333);fill:rgb(111.1666666666, 108.7499999999, 106.3333333333);}#d40f373923e4e .label9{fill:hsl(210, 2.2222222222%, 57.3529411765%);}#d40f373923e4e .arrow9{stroke:hsl(210, 2.2222222222%, 57.3529411765%);}#d40f373923e4e .branch-label10{fill:var(--d-text);}#d40f373923e4e .commit10{stroke:hsl(210, 7.6923076923%, 69.9019607843%);fill:hsl(210, 7.6923076923%, 69.9019607843%);}#d40f373923e4e .commit-highlight10{stroke:rgb(82.6538461539, 76.75, 70.8461538462);fill:rgb(82.6538461539, 76.75, 70.8461538462);}#d40f373923e4e .label10{fill:hsl(210, 7.6923076923%, 69.9019607843%);}#d40f373923e4e .arrow10{stroke:hsl(210, 7.6923076923%, 69.9019607843%);}#d40f373923e4e .branch-label11{fill:var(--d-text);}#d40f373923e4e .commit11{stroke:hsl(180, 3.4482758621%, 63.6274509804%);fill:hsl(180, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .commit-highlight11{stroke:rgb(95.9482758621, 89.5517241379, 89.5517241379);fill:rgb(95.9482758621, 89.5517241379, 89.5517241379);}#d40f373923e4e .label11{fill:hsl(180, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .arrow11{stroke:hsl(180, 3.4482758621%, 63.6274509804%);}#d40f373923e4e .branch{stroke-width:1;stroke:var(--d-line);stroke-dasharray:2;}#d40f373923e4e .commit-label{font-size:10px;fill:#2e2d2c;}#d40f373923e4e .commit-label-bkg{font-size:10px;fill:var(--d-fill-2);opacity:0.5;}#d40f373923e4e .tag-label{font-size:10px;fill:var(--d-text);}#d40f373923e4e .tag-label-bkg{fill:var(--d-fill);stroke:var(--d-border);}#d40f373923e4e .tag-hole{fill:var(--d-text);}#d40f373923e4e .commit-merge{stroke:var(--d-fill);fill:var(--d-fill);}#d40f373923e4e .commit-reverse{stroke:var(--d-fill);fill:var(--d-fill);stroke-width:3;}#d40f373923e4e .commit-highlight-inner{stroke:var(--d-fill);fill:var(--d-fill);}#d40f373923e4e .arrow{stroke-width:8;stroke-linecap:round;fill:none;}#d40f373923e4e .gitTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d40f373923e4e .node .neo-node{stroke:var(--d-border);}#d40f373923e4e [data-look="neo"].node rect,#d40f373923e4e [data-look="neo"].cluster rect,#d40f373923e4e [data-look="neo"].node polygon{stroke:url(#d40f373923e4e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d40f373923e4e [data-look="neo"].swimlane.cluster rect{filter:none;}#d40f373923e4e [data-look="neo"].node path{stroke:url(#d40f373923e4e-gradient);stroke-width:1px;}#d40f373923e4e [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d40f373923e4e [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d40f373923e4e [data-look="neo"].node circle{stroke:url(#d40f373923e4e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d40f373923e4e [data-look="neo"].node circle .state-start{fill:#000000;}#d40f373923e4e [data-look="neo"].icon-shape .icon{fill:url(#d40f373923e4e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d40f373923e4e [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d40f373923e4e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d40f373923e4e :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g></g><defs><linearGradient id="d40f373923e4e-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></defs><g class="commit-bullets"></g><g class="commit-labels"></g><g><line x1="0" y1="-2" x2="300" y2="-2" class="branch branch0"></line><rect class="branchLabelBkg label0" style="" rx="4" ry="4" x="-65.796875" y="1.5" width="49.796875" height="21" transform="translate(-19, -14)"></rect><g class="branchLabel"><g class="label branch-label0" transform="translate(-75.796875, -12.5)"><text><tspan xml:space="preserve" dy="1em" x="0" class="row">main</tspan></text></g></g><line x1="0" y1="88" x2="300" y2="88" class="branch branch1"></line><rect class="branchLabelBkg label1" style="" rx="4" ry="4" x="-82" y="1.5" width="66" height="21" transform="translate(-19, 76)"></rect><g class="branchLabel"><g class="label branch-label1" transform="translate(-92, 77.5)"><text><tspan xml:space="preserve" dy="1em" x="0" class="row">feature</tspan></text></g></g></g><g class="commit-arrows"><path d="M 10 -2 L 60 -2" class="arrow arrow0"></path><path d="M 60 -2 L 60 68 A 20 20, 0, 0, 0, 80 88 L 110 88" class="arrow arrow1"></path><path d="M 110 88 L 160 88" class="arrow arrow1"></path><path d="M 60 -2 L 210 -2" class="arrow arrow0"></path><path d="M 210 -2 L 260 -2" class="arrow arrow0"></path><path d="M 160 88 L 240 88 A 20 20, 0, 0, 0, 260 68 L 260 -2" class="arrow arrow1"></path></g><g class="commit-bullets"><circle cx="10" cy="-2" r="10" class="commit C1 commit0"></circle><circle cx="60" cy="-2" r="10" class="commit C2 commit0"></circle><circle cx="110" cy="88" r="10" class="commit F1 commit1"></circle><circle cx="160" cy="88" r="10" class="commit F2 commit1"></circle><circle cx="210" cy="-2" r="10" class="commit C3 commit0"></circle><circle cx="260" cy="-2" r="10" class="commit 5-3f3f345 commit0"></circle><circle cx="260" cy="-2" r="6" class="commit commit-merge 5-3f3f345 commit0"></circle></g><g class="commit-labels"><g transform="translate(-15.6225, 13.8675) rotate(-45, 0, -2)"><rect class="commit-label-bkg" x="2.3125" y="11.5" width="15.375" height="16"></rect><text x="4.3125" y="23" class="commit-label">C1</text></g><g transform="translate(-16.394375, 14.558125) rotate(-45, 50, -2)"><rect class="commit-label-bkg" x="51.296875" y="11.5" width="17.40625" height="16"></rect><text x="53.296875" y="23" class="commit-label">C2</text></g><g transform="translate(-15.0940625, 13.3946875) rotate(-45, 100, 88)"><rect class="commit-label-bkg" x="103.0078125" y="101.5" width="13.984375" height="16"></rect><text x="105.0078125" y="113" class="commit-label">F1</text></g><g transform="translate(-15.8659375, 14.0853125) rotate(-45, 150, 88)"><rect class="commit-label-bkg" x="151.9921875" y="101.5" width="16.015625" height="16"></rect><text x="153.9921875" y="113" class="commit-label">F2</text></g><g transform="translate(-16.424062499999998, 14.584687500000001) rotate(-45, 200, -2)"><rect class="commit-label-bkg" x="201.2578125" y="11.5" width="17.484375" height="16"></rect><text x="203.2578125" y="23" class="commit-label">C3</text></g></g></svg></div>

> **At work: half-finished feature, urgent bug**
> 
> **Situation.** Asha is two days into "wishlist" when the login page breaks in production.
> 
> **Do this:** Wishlist lives on `feature/wishlist`. Create `hotfix/login` from `main`, fix, review, merge, and return to the wishlist.
> 
> **Not that:** Working on wishlist directly in `main`. The urgent fix could not be released without shipping a half-built feature.

**Say:** "A branch is a lightweight pointer to a commit. It isolates unfinished work, so main stays releasable while several people work in parallel."

**Real-life example (from the 2026 course):** a restaurant tries a new recipe in a test kitchen, not in the main kitchen during dinner.

## 4.2 Branch commands

| Task | Command | Older form |
|---|---|---|
| List local / all | `git branch` / `git branch -a` | |
| Create and switch | `git switch -c feature/cart` | `git checkout -b feature/cart` |
| Switch | `git switch main` | `git checkout main` |
| Previous branch | `git switch -` | `git checkout -` |
| Rename current | `git branch -m new-name` | |
| Delete merged | `git branch -d feature/cart` | |
| Delete anyway | `git branch -D feature/cart` | |

`checkout` does two jobs: switching branches and restoring files. Git 2.23 (2019) split them into `switch` and `restore`. The old command still works and appears in most tutorials.

### Switching changes the files in your folder

```text
$ git switch -q -c feature/login
$ ls                              # after committing login.html here
index.html
login.html
style.css
$ git switch -q main
$ ls
index.html
style.css
```

`login.html` is not lost. It is saved in a commit on `feature/login`, and `main` does not have it yet. Switch back and it returns. Untracked and ignored files, such as `.env`, normally stay in the folder on every branch.

**Trap:** If the other branch has a **tracked** `.env`, switching to it replaces your ignored `.env` without a warning. Keep a copy of the secrets somewhere safe.

**Names teams use:** `feature/SHOP-120-wishlist`, `fix/cart-total`, `hotfix/login`, `chore/update-deps`.

**Trap:** Git blocks a switch only when it would **overwrite** your uncommitted edits. Otherwise the edits travel with you to the other branch. Check `git status` after switching.

> **At work: started on the wrong branch**
> 
> **Situation.** Asha edited three files and notices the branch is `main`. Nothing is committed.
> 
> **Do this:** `git switch -c feature/cart`. The edits come along and `main` stays clean.
> 
> **Not that:** Copying files to the desktop and pasting them back.

> **At work: branching from a stale main**
> 
> **Situation.** Asha starts a new task after a week of leave.
> 
> **Do this:** `git switch main`, `git pull`, then `git switch -c feature/x`.
> 
> **Not that:** Branching from last week's `main`, or from another unfinished feature. Your pull request would then conflict or carry someone else's commits.

**Say:** "I update main, create a branch with `git switch -c`, and delete it after the merge. `-d` refuses to delete unmerged work, `-D` forces it."

**Real-life example:** take a fresh photocopy of the form before filling it, not last year's version.

## 4.3 Fast-forward and three-way merge

| | Fast-forward | Three-way merge |
|---|---|---|
| When | `main` has no new commits since the branch started | Both sides have new commits |
| What happens | The pointer slides forward | A **merge commit** with two parents |
| History | Straight line | Shows a fork and a join |

```bash
git switch main
git merge feature            # fast-forward if possible
git merge --no-ff feature    # always create a merge commit
git merge --ff-only feature  # stop if a fast-forward is impossible
```

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 4.3 Fast-forward and three-way merge" style="--w:447px"><svg id="df6d3f1eab360" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 446.84375px;" viewBox="0 0 446.84375 394.328125" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#df6d3f1eab360{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#df6d3f1eab360 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#df6d3f1eab360 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#df6d3f1eab360 .error-icon{fill:var(--d-fill-3);}#df6d3f1eab360 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#df6d3f1eab360 .edge-thickness-normal{stroke-width:1px;}#df6d3f1eab360 .edge-thickness-thick{stroke-width:3.5px;}#df6d3f1eab360 .edge-pattern-solid{stroke-dasharray:0;}#df6d3f1eab360 .edge-thickness-invisible{stroke-width:0;fill:none;}#df6d3f1eab360 .edge-pattern-dashed{stroke-dasharray:3;}#df6d3f1eab360 .edge-pattern-dotted{stroke-dasharray:2;}#df6d3f1eab360 .marker{fill:var(--d-line);stroke:var(--d-line);}#df6d3f1eab360 .marker.cross{stroke:var(--d-line);}#df6d3f1eab360 svg{font-family:Inter Variable;font-size:14px;}#df6d3f1eab360 p{margin:0;}#df6d3f1eab360 .label{font-family:Inter Variable;color:var(--d-text);}#df6d3f1eab360 .cluster-label text{fill:var(--d-text);}#df6d3f1eab360 .cluster-label span{color:var(--d-text);}#df6d3f1eab360 .cluster-label span p{background-color:transparent;}#df6d3f1eab360 .label text,#df6d3f1eab360 span{fill:var(--d-text);color:var(--d-text);}#df6d3f1eab360 .node rect,#df6d3f1eab360 .node circle,#df6d3f1eab360 .node ellipse,#df6d3f1eab360 .node polygon,#df6d3f1eab360 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#df6d3f1eab360 .rough-node .label text,#df6d3f1eab360 .node .label text,#df6d3f1eab360 .image-shape .label,#df6d3f1eab360 .icon-shape .label{text-anchor:middle;}#df6d3f1eab360 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#df6d3f1eab360 .rough-node .label,#df6d3f1eab360 .node .label,#df6d3f1eab360 .image-shape .label,#df6d3f1eab360 .icon-shape .label{text-align:center;}#df6d3f1eab360 .node.clickable{cursor:pointer;}#df6d3f1eab360 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#df6d3f1eab360 .arrowheadPath{fill:#0b0b0b;}#df6d3f1eab360 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#df6d3f1eab360 .flowchart-link{stroke:var(--d-line);fill:none;}#df6d3f1eab360 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#df6d3f1eab360 .edgeLabel p{background-color:var(--d-fill-3);}#df6d3f1eab360 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#df6d3f1eab360 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#df6d3f1eab360 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#df6d3f1eab360 .cluster text{fill:var(--d-text);}#df6d3f1eab360 .cluster span{color:var(--d-text);}#df6d3f1eab360 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#df6d3f1eab360 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#df6d3f1eab360 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#df6d3f1eab360 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#df6d3f1eab360 rect.text{fill:none;stroke-width:0;}#df6d3f1eab360 .icon-shape,#df6d3f1eab360 .image-shape{background-color:var(--d-fill-3);text-align:center;}#df6d3f1eab360 .icon-shape p,#df6d3f1eab360 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#df6d3f1eab360 .icon-shape .label rect,#df6d3f1eab360 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#df6d3f1eab360 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#df6d3f1eab360 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#df6d3f1eab360 .node .neo-node{stroke:var(--d-border);}#df6d3f1eab360 [data-look="neo"].node rect,#df6d3f1eab360 [data-look="neo"].cluster rect,#df6d3f1eab360 [data-look="neo"].node polygon{stroke:url(#df6d3f1eab360-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#df6d3f1eab360 [data-look="neo"].swimlane.cluster rect{filter:none;}#df6d3f1eab360 [data-look="neo"].node path{stroke:url(#df6d3f1eab360-gradient);stroke-width:1px;}#df6d3f1eab360 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#df6d3f1eab360 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#df6d3f1eab360 [data-look="neo"].node circle{stroke:url(#df6d3f1eab360-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#df6d3f1eab360 [data-look="neo"].node circle .state-start{fill:#000000;}#df6d3f1eab360 [data-look="neo"].icon-shape .icon{fill:url(#df6d3f1eab360-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#df6d3f1eab360 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#df6d3f1eab360-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#df6d3f1eab360 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="df6d3f1eab360_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="df6d3f1eab360_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="df6d3f1eab360_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="df6d3f1eab360_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="df6d3f1eab360_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="df6d3f1eab360_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="df6d3f1eab360_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="df6d3f1eab360_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="df6d3f1eab360_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="df6d3f1eab360_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="df6d3f1eab360_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="df6d3f1eab360_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M164.299,191.588L152.887,206.128C141.475,220.668,118.652,249.748,107.24,269.538C95.828,289.328,95.828,299.828,95.828,305.078L95.828,310.328" id="df6d3f1eab360-L_Q_F_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_F_0" data-points="W3sieCI6MTY0LjI5ODc1MjQzODA1NzI4LCJ5IjoxOTEuNTg3ODE0OTM4MDU3Mjh9LHsieCI6OTUuODI4MTI1LCJ5IjoyNzguODI4MTI1fSx7IngiOjk1LjgyODEyNSwieSI6MzE0LjMyODEyNX1d" data-look="classic" marker-end="url(#df6d3f1eab360_flowchart-v2-pointEnd)"></path><path d="M267.779,191.588L279.191,206.128C290.603,220.668,313.426,249.748,324.838,269.538C336.25,289.328,336.25,299.828,336.25,305.078L336.25,310.328" id="df6d3f1eab360-L_Q_T_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_T_0" data-points="W3sieCI6MjY3Ljc3OTM3MjU2MTk0Mjc1LCJ5IjoxOTEuNTg3ODE0OTM4MDU3Mjh9LHsieCI6MzM2LjI1LCJ5IjoyNzguODI4MTI1fSx7IngiOjMzNi4yNSwieSI6MzE0LjMyODEyNX1d" data-look="classic" marker-end="url(#df6d3f1eab360_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(95.828125, 278.828125)"><g class="label" data-id="L_Q_F_0" transform="translate(-8.3359375, -10.5)"><foreignObject width="16.671875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>no</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(336.25, 278.828125)"><g class="label" data-id="L_Q_T_0" transform="translate(-11.578125, -10.5)"><foreignObject width="23.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>yes</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="df6d3f1eab360-flowchart-Q-0" data-look="classic" transform="translate(216.0390625, 125.6640625)"><polygon points="117.6640625,0 235.328125,-117.6640625 117.6640625,-235.328125 0,-117.6640625" class="label-container" transform="translate(-117.1640625, 117.6640625)"></polygon><g class="label" style="" transform="translate(-81.6640625, -21)"><rect></rect><foreignObject width="163.328125" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Did main move after<br>the branch was created?</p></span></div></foreignObject></g></g><g class="node default" id="df6d3f1eab360-flowchart-F-1" data-look="classic" transform="translate(95.828125, 350.328125)"><rect class="basic label-container" style="" x="-87.828125" y="-36" width="175.65625" height="72"></rect><g class="label" style="" transform="translate(-57.828125, -21)"><rect></rect><foreignObject width="115.65625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Fast-forward<br>no merge commit</p></span></div></foreignObject></g></g><g class="node default" id="df6d3f1eab360-flowchart-T-3" data-look="classic" transform="translate(336.25, 350.328125)"><rect class="basic label-container" style="" x="-102.59375" y="-36" width="205.1875" height="72"></rect><g class="label" style="" transform="translate(-72.59375, -21)"><rect></rect><foreignObject width="145.1875" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Three-way merge<br>base + main + feature</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="df6d3f1eab360-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="df6d3f1eab360-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="df6d3f1eab360-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

"Three-way" means Git compares three versions: the common ancestor (merge base) and the two branch tips.

> **At work: keeping a feature visible in history**
> 
> **Situation.** Meera wants to be able to undo the whole "coupons" feature with one command.
> 
> **Do this:** Merge with a merge commit (`--no-ff`) or squash it into one commit.
> 
> **Not that:** Fast-forwarding 14 small commits. They melt into `main`, and you must find and revert each one.

**Say:** "If main has not moved, Git just moves the pointer forward: fast-forward. If both moved, it does a three-way merge using the common ancestor and records a commit with two parents."

**Real-life example:** if nobody edited the shared document while you were away, your copy simply replaces it. If someone did, the two must be combined.

## 4.4 Merge conflicts

:::tip[In simple words]
Two people changed the same lines differently. Git refuses to guess.
:::

```text
<<<<<<< HEAD
const delivery = 40;
=======
const delivery = 60;
>>>>>>> feature/delivery
```

Top part: the branch you are on. Bottom part: the branch coming in.

1. `git status` lists files marked "both modified".
2. Open each file, understand **both** changes, write the correct result.
3. Delete all three marker lines.
4. `git add <file>`
5. Run the tests.
6. `git merge --continue` (or `git commit`).

To give up safely: `git merge --abort`.

### One merge, two results

Asha renamed the heading in `index.html` and changed a colour in `style.css`. Ravi renamed the same heading.

```text
$ git merge feature/title
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
$ git status -s
UU index.html
M  style.css
```

`style.css` was changed on one side only, so Git merged and staged it. Only `index.html` (`UU`) needs you.

| Also a conflict | Example |
|---|---|
| Edit against delete | Ravi deleted a file that Asha edited |
| Both added | Two new files with the same name, different content |

**Trap:** No conflict does not mean the result is correct. Git compares lines, not meaning. If one side adds a dark background and the other side a teal heading in a separate part of the file, they merge cleanly, and the heading is hard to read. (Changes on the same or neighbouring lines do conflict.) Test after every merge.

**Trap:** During a **rebase** the sides are swapped: `HEAD` (and "ours") is the branch you are rebasing onto, and "theirs" is your own commit.

> **At work: two prices for delivery**
> 
> **Situation.** Ravi set the delivery charge to 40, Asha to 60. The merge stops.
> 
> **Do this:** Ask Ravi or check the tickets. Maybe the answer is 40 for members and 60 for others. Then edit, test, commit.
> 
> **Not that:** Clicking "Accept current change" to make the error go away. That silently deletes a colleague's work, and the bug appears days later.

> **At work: how teams get fewer conflicts**
> 
> **Situation.** Every big pull request ends in an hour of conflicts.
> 
> **Do this:** Small pull requests, merge `main` into your branch often, one shared formatter, and tell others before a large refactor.
> 
> **Not that:** A three-week branch, or reformatting whole files along with a logic change.

**Say:** "A conflict means both branches changed the same lines, or one edited what the other deleted. I read both sides, talk to the author if the intent is unclear, write the correct version, remove the markers, run tests, then add and commit."

**Real-life example:** two family members write different dinner times on the same calendar day. The calendar cannot decide; they must talk.

## 4.5 Keeping a branch up to date

```bash
git fetch origin
git merge origin/main      # option 1: adds a merge commit
git rebase origin/main     # option 2: straight line, new commit IDs
```

> **At work: your branch is 40 commits behind**
> 
> **Situation.** The feature takes a week and `main` changes every day.
> 
> **Do this:** Bring `main` in daily and fix small conflicts while they are fresh. Follow the team's choice of merge or rebase.
> 
> **Not that:** Waiting for the last day, then facing every conflict at once.

**Say:** "I regularly bring main into my feature branch, by merge if the branch is shared, or by rebase if only I use it. Small, frequent updates are easier than one big one."

**Real-life example:** washing plates after each meal instead of once a week.

## 4.6 Deleting branches

```bash
git branch -d feature/cart               # local
git push origin --delete feature/cart    # on GitHub
git fetch --prune                        # remove stale origin/... names
```

**Trap:** After a **squash merge**, `git branch -d` may say "not fully merged", because `main` has a new commit instead of your original ones. Confirm that the pull request was merged, then use `-D`.

> **At work: 300 dead branches**
> 
> **Situation.** Nobody knows which branches are alive.
> 
> **Do this:** Turn on "Automatically delete head branches" in the GitHub settings and run `git fetch --prune` now and then.
> 
> **Not that:** Reusing an old merged branch for the next task. After a squash merge this brings old commits and conflicts back.

**Say:** "Feature branches are temporary. After merging I delete them locally and on the remote. The commits stay in main's history."

**Real-life example:** taking down the scaffolding when the building is finished.

## 4.7 Test yourself

1. Does creating a branch copy the project? — No, it creates a pointer.
2. `main` did not move. Which merge happens? — Fast-forward.
3. How do you leave a conflicted merge? — `git merge --abort`.
4. `git branch -d` refuses after a squash merge. Is work lost? — Not if the pull request was merged; the original commits simply are not in main.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Complete Git and GitHub Tutorial](https://youtu.be/apGV9Kg7ics) by Kunal Kushwaha, [Git and GitHub for Beginners](https://youtu.be/RGOj5yH7evk) by Gwen Faraday, freeCodeCamp.org, [Git & GitHub Crash Course](https://youtu.be/mAFoROnOfHs) by Sumit Saha, freeCodeCamp.org, and [Git Click Forever](https://www.youtube.com/watch?v=PlG2avF6nK8) by Zachary Huang, with corrections and additions.

</div>
