---
title: "Reading History"
description: "Guess-the-number for bugs. Each test halves the suspects."
head: [{"tag":"title","content":"Reading History | Git and GitHub notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"3. Reading History","order":3}
---

<nav class="doc-tabs" aria-label="Git and GitHub documents" data-pagefind-ignore><a href="/git-github/handbook/" aria-current="true">Handbook</a><a href="/git-github/interview/">Interview</a><a href="/git-github/visual/">Visual guide</a><a href="/git-github/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Git 2.56 and GitHub</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Git_and_GitHub_Learning_Handbook.pdf">Handbook PDF</a></p>

## 3.1 git log

```bash
git log --oneline --graph --all           # picture of all branches
git log -5 --stat                         # last five, with changed files
git log --author="Ravi" --since="1 week ago"
git log -- src/price.js                   # commits that touched one path
git log --follow src/price.js             # one file, across renames
git log main..feature                     # commits on feature, not on main
git log -S "applyCoupon"                  # commits that added or removed this text
```

| Notation | With `log` | With `diff` |
|---|---|---|
| `A..B` | Commits in B but not in A | Difference between the two tips |
| `A...B` | Commits in either, not both | B compared with the common ancestor |

### Read the labels and the graph

```text
68383af (HEAD -> main, origin/main) one
```

`HEAD -> main` means you are on `main`. `origin/main` on the same line means that GitHub had this commit too when you last contacted it. If `origin/main` sits lower, the commits above it are not pushed.

```text
$ git log --graph --format=%s
*   Merge branch 'feature/title'
|\
| * Rename to My tasks
* | Rename to Team to-do
|/
* Add login page
* Add footer
```

Read it **from the bottom up**. Each `*` is one commit. After "Add login page" one line becomes two: `main` is the left line and `feature/title` the right one. Both end in a merge commit, which has two parents.

> **At work: writing the release note**
> 
> **Situation.** Meera asks what will go live after version 1.4.0.
> 
> **Do this:** `git log v1.4.0..main --oneline`.
> 
> **Not that:** Asking everyone in chat what they remember doing.

> **At work: a function has vanished**
> 
> **Situation.** `applyCoupon` is gone and nobody knows when.
> 
> **Do this:** `git log -S "applyCoupon" --oneline`. The newest result is normally the commit that removed it.
> 
> **Not that:** Opening old commits one by one.

**Say:** "I read history with `log --oneline --graph`, narrow it by path, author or date, and use `-S` to find when a piece of code appeared or disappeared."

**Real-life example:** a bank statement filtered by date, shop or amount.

## 3.2 git show

```bash
git show a1b2c3d              # message and changes of one commit
git show HEAD~2:src/price.js  # the file as it was two commits ago
```

> **At work: "what exactly did this commit do?"**
> 
> **Situation.** An alert names the deployed commit `a1b2c3d`.
> 
> **Do this:** `git show a1b2c3d`: read the message, author and changes.
> 
> **Not that:** Checking out the commit just to read it. `show` does not touch your files.

**Say:** "show displays one object, usually a commit with its diff. With `commit:path` it prints an old version of a file without changing my working directory."

**Real-life example:** viewing an old photo without going back to that day.

## 3.3 git blame

```bash
git blame -L 40,60 src/price.js   # who last changed lines 40 to 60
git blame -w src/price.js         # ignore whitespace-only changes
```

> **At work: a strange line of code**
> 
> **Situation.** Line 47 adds ₹1 to the total. It looks like a bug.
> 
> **Do this:** Blame the line, open that commit, read the message and the linked pull request. It may be a rule from the tax team.
> 
> **Not that:** Deleting it because it "looks wrong", or using blame to shame somebody. The last person to touch a line may only have reformatted it.

**Say:** "blame shows the last commit for each line. I use it to find the reason behind code, then read that commit or pull request."

**Real-life example:** the initials beside a correction in a register tell you whom to ask.

## 3.4 git bisect

:::tip[In simple words]
Guess-the-number for bugs. Each test halves the suspects.
:::

```bash
git bisect start
git bisect bad                  # the current commit is broken
git bisect good v1.4.0          # this one worked
# test, then answer: git bisect good   or   git bisect bad
git bisect reset                # always finish with this
```

Automatic: `git bisect run npm test`. Exit code 0 means good, 125 means skip, other codes from 1 to 127 mean bad.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 3.4 git bisect" style="--w:233px"><svg id="d4d73715f28ea" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 232.546875px;" viewBox="0 0 232.546875 471" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d4d73715f28ea{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d4d73715f28ea .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d4d73715f28ea .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d4d73715f28ea .error-icon{fill:var(--d-fill-3);}#d4d73715f28ea .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d4d73715f28ea .edge-thickness-normal{stroke-width:1px;}#d4d73715f28ea .edge-thickness-thick{stroke-width:3.5px;}#d4d73715f28ea .edge-pattern-solid{stroke-dasharray:0;}#d4d73715f28ea .edge-thickness-invisible{stroke-width:0;fill:none;}#d4d73715f28ea .edge-pattern-dashed{stroke-dasharray:3;}#d4d73715f28ea .edge-pattern-dotted{stroke-dasharray:2;}#d4d73715f28ea .marker{fill:var(--d-line);stroke:var(--d-line);}#d4d73715f28ea .marker.cross{stroke:var(--d-line);}#d4d73715f28ea svg{font-family:Inter Variable;font-size:14px;}#d4d73715f28ea p{margin:0;}#d4d73715f28ea .label{font-family:Inter Variable;color:var(--d-text);}#d4d73715f28ea .cluster-label text{fill:var(--d-text);}#d4d73715f28ea .cluster-label span{color:var(--d-text);}#d4d73715f28ea .cluster-label span p{background-color:transparent;}#d4d73715f28ea .label text,#d4d73715f28ea span{fill:var(--d-text);color:var(--d-text);}#d4d73715f28ea .node rect,#d4d73715f28ea .node circle,#d4d73715f28ea .node ellipse,#d4d73715f28ea .node polygon,#d4d73715f28ea .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d4d73715f28ea .rough-node .label text,#d4d73715f28ea .node .label text,#d4d73715f28ea .image-shape .label,#d4d73715f28ea .icon-shape .label{text-anchor:middle;}#d4d73715f28ea .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d4d73715f28ea .rough-node .label,#d4d73715f28ea .node .label,#d4d73715f28ea .image-shape .label,#d4d73715f28ea .icon-shape .label{text-align:center;}#d4d73715f28ea .node.clickable{cursor:pointer;}#d4d73715f28ea .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d4d73715f28ea .arrowheadPath{fill:#0b0b0b;}#d4d73715f28ea .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d4d73715f28ea .flowchart-link{stroke:var(--d-line);fill:none;}#d4d73715f28ea .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d4d73715f28ea .edgeLabel p{background-color:var(--d-fill-3);}#d4d73715f28ea .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d4d73715f28ea .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d4d73715f28ea .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d4d73715f28ea .cluster text{fill:var(--d-text);}#d4d73715f28ea .cluster span{color:var(--d-text);}#d4d73715f28ea .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d4d73715f28ea .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d4d73715f28ea div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d4d73715f28ea .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d4d73715f28ea rect.text{fill:none;stroke-width:0;}#d4d73715f28ea .icon-shape,#d4d73715f28ea .image-shape{background-color:var(--d-fill-3);text-align:center;}#d4d73715f28ea .icon-shape p,#d4d73715f28ea .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d4d73715f28ea .icon-shape .label rect,#d4d73715f28ea .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d4d73715f28ea .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d4d73715f28ea .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d4d73715f28ea .node .neo-node{stroke:var(--d-border);}#d4d73715f28ea [data-look="neo"].node rect,#d4d73715f28ea [data-look="neo"].cluster rect,#d4d73715f28ea [data-look="neo"].node polygon{stroke:url(#d4d73715f28ea-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d4d73715f28ea [data-look="neo"].swimlane.cluster rect{filter:none;}#d4d73715f28ea [data-look="neo"].node path{stroke:url(#d4d73715f28ea-gradient);stroke-width:1px;}#d4d73715f28ea [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d4d73715f28ea [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d4d73715f28ea [data-look="neo"].node circle{stroke:url(#d4d73715f28ea-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d4d73715f28ea [data-look="neo"].node circle .state-start{fill:#000000;}#d4d73715f28ea [data-look="neo"].icon-shape .icon{fill:url(#d4d73715f28ea-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d4d73715f28ea [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d4d73715f28ea-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d4d73715f28ea :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d4d73715f28ea_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d4d73715f28ea_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d4d73715f28ea_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d4d73715f28ea_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d4d73715f28ea_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d4d73715f28ea_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d4d73715f28ea_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d4d73715f28ea_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d4d73715f28ea_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d4d73715f28ea_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d4d73715f28ea_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d4d73715f28ea_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M116.273,59L116.273,63.167C116.273,67.333,116.273,75.667,116.273,83.333C116.273,91,116.273,98,116.273,101.5L116.273,105" id="d4d73715f28ea-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTE2LjI3MzQzNzUsInkiOjU5fSx7IngiOjExNi4yNzM0Mzc1LCJ5Ijo4NH0seyJ4IjoxMTYuMjczNDM3NSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#d4d73715f28ea_flowchart-v2-pointEnd)"></path><path d="M116.273,160L116.273,164.167C116.273,168.333,116.273,176.667,116.273,184.333C116.273,192,116.273,199,116.273,202.5L116.273,206" id="d4d73715f28ea-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MTE2LjI3MzQzNzUsInkiOjE2MH0seyJ4IjoxMTYuMjczNDM3NSwieSI6MTg1fSx7IngiOjExNi4yNzM0Mzc1LCJ5IjoyMTB9XQ==" data-look="classic" marker-end="url(#d4d73715f28ea_flowchart-v2-pointEnd)"></path><path d="M116.273,261L116.273,265.167C116.273,269.333,116.273,277.667,116.273,285.333C116.273,293,116.273,300,116.273,303.5L116.273,307" id="d4d73715f28ea-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6MTE2LjI3MzQzNzUsInkiOjI2MX0seyJ4IjoxMTYuMjczNDM3NSwieSI6Mjg2fSx7IngiOjExNi4yNzM0Mzc1LCJ5IjozMTF9XQ==" data-look="classic" marker-end="url(#d4d73715f28ea_flowchart-v2-pointEnd)"></path><path d="M116.273,362L116.273,366.167C116.273,370.333,116.273,378.667,116.273,386.333C116.273,394,116.273,401,116.273,404.5L116.273,408" id="d4d73715f28ea-L_D_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_E_0" data-points="W3sieCI6MTE2LjI3MzQzNzUsInkiOjM2Mn0seyJ4IjoxMTYuMjczNDM3NSwieSI6Mzg3fSx7IngiOjExNi4yNzM0Mzc1LCJ5Ijo0MTJ9XQ==" data-look="classic" marker-end="url(#d4d73715f28ea_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_D_E_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d4d73715f28ea-flowchart-A-0" data-look="classic" transform="translate(116.2734375, 33.5)"><rect class="basic label-container" style="" x="-104.296875" y="-25.5" width="208.59375" height="51"></rect><g class="label" style="" transform="translate(-74.296875, -10.5)"><rect></rect><foreignObject width="148.59375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>1000 suspect commits</p></span></div></foreignObject></g></g><g class="node default" id="d4d73715f28ea-flowchart-B-1" data-look="classic" transform="translate(116.2734375, 134.5)"><rect class="basic label-container" style="" x="-108.2734375" y="-25.5" width="216.546875" height="51"></rect><g class="label" style="" transform="translate(-78.2734375, -10.5)"><rect></rect><foreignObject width="156.546875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>test the middle: 500 left</p></span></div></foreignObject></g></g><g class="node default" id="d4d73715f28ea-flowchart-C-2" data-look="classic" transform="translate(116.2734375, 235.5)"><rect class="basic label-container" style="" x="-55.2265625" y="-25.5" width="110.453125" height="51"></rect><g class="label" style="" transform="translate(-25.2265625, -10.5)"><rect></rect><foreignObject width="50.453125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>250 left</p></span></div></foreignObject></g></g><g class="node default" id="d4d73715f28ea-flowchart-D-3" data-look="classic" transform="translate(116.2734375, 336.5)"><rect class="basic label-container" style="" x="-83.9765625" y="-25.5" width="167.953125" height="51"></rect><g class="label" style="" transform="translate(-53.9765625, -10.5)"><rect></rect><foreignObject width="107.953125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>... about 10 tests</p></span></div></foreignObject></g></g><g class="node default" id="d4d73715f28ea-flowchart-E-4" data-look="classic" transform="translate(116.2734375, 437.5)"><rect class="basic label-container" style="" x="-83.8671875" y="-25.5" width="167.734375" height="51"></rect><g class="label" style="" transform="translate(-53.8671875, -10.5)"><rect></rect><foreignObject width="107.734375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>first bad commit</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d4d73715f28ea-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d4d73715f28ea-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d4d73715f28ea-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

> **At work: search became slow sometime this month**
> 
> **Situation.** 200 commits have landed since the last good release.
> 
> **Do this:** Bisect: about 8 tests find the guilty commit. Small commits make the answer precise.
> 
> **Not that:** Reading 200 diffs, or reverting everything from the month.

**Say:** "bisect does a binary search between a good and a bad commit. 1000 commits need about 10 tests, and it can run a test script by itself."

**Real-life example:** finding a burnt bulb in a serial light chain by testing half of the chain each time.

## 3.5 Visiting an old commit: detached HEAD

```bash
git switch --detach a1b2c3d   # look around at an old version
git switch main               # come back
git switch -c old-fix         # or keep work done here as a branch
```

:::note[Technical definition]
Detached HEAD means HEAD points directly to a commit instead of a branch. New commits there belong to no branch.
:::

> **At work: a customer still runs last year's version**
> 
> **Situation.** Asha checks out tag `v1.0.0` to reproduce a bug, fixes it and commits.
> 
> **Do this:** `git switch -c fix/v1-login` before leaving, so a branch holds the commit.
> 
> **Not that:** Switching to `main` directly. Git warns that a commit is being left behind. It can be found through the reflog, but only for a limited time.

**Say:** "Detached HEAD is not an error. I am on a commit, not on a branch. It is fine for looking; if I commit there, I create a branch to keep the work."

**Real-life example:** reading a book without a bookmark. Close it and you must search for the page.

## 3.6 git tag

| Lightweight | Annotated |
|---|---|
| `git tag v1.0.0` | `git tag -a v1.0.0 -m "First release"` |
| Only a name | Has author, date and message |
| Private marks | Releases |

```bash
git push origin v1.0.0        # tags are not sent by a normal push
git push --follow-tags        # commits plus their annotated tags
```

**Semantic versioning:** `MAJOR.MINOR.PATCH`. Breaking change, new feature, bug fix. After `1.4.2`, a bug fix gives `1.4.3`, a feature `1.5.0` and a breaking change `2.0.0`.

> **At work: "which code is in production?"**
> 
> **Situation.** Customers report a bug in version 1.4.0 while `main` is 30 commits ahead.
> 
> **Do this:** Tag every release, then `git switch -c hotfix/1.4.1 v1.4.0` starts from the exact released code.
> 
> **Not that:** Moving an existing tag to a new commit. Others keep the old one, so one version name means two different things. Release a new version.

**Say:** "A tag is a fixed name for a commit, normally a release. A branch moves with new commits; a tag does not. I use annotated tags and push them explicitly."

**Real-life example:** a milestone stone on a road: the car (branch) moves on, the stone stays.

## 3.7 Test yourself

1. How many tests does bisect need for 1000 commits? — About 10.
2. You pushed, but the tag is not on GitHub. Why? — Tags need `git push origin <tag>` or `--follow-tags`.
3. Which command shows an old file without switching? — `git show <commit>:<path>`.
4. What does `git log main..feature` list? — Commits on feature that main does not have.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Complete Git and GitHub Tutorial](https://youtu.be/apGV9Kg7ics) by Kunal Kushwaha, [Git and GitHub for Beginners](https://youtu.be/RGOj5yH7evk) by Gwen Faraday, freeCodeCamp.org, [Git & GitHub Crash Course](https://youtu.be/mAFoROnOfHs) by Sumit Saha, freeCodeCamp.org, and [Git Click Forever](https://www.youtube.com/watch?v=PlG2avF6nK8) by Zachary Huang, with corrections and additions.

</div>
