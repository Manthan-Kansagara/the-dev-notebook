---
title: "Stash, Rebase, Squash and Cherry-pick"
description: "Put unfinished work in a drawer, do something else, take it out again."
head: [{"tag":"title","content":"Stash, Rebase, Squash and Cherry-pick | Git and GitHub notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"7. Stash, Rebase, Squash and Cherry-pick","order":7}
---

<nav class="doc-tabs" aria-label="Git and GitHub documents" data-pagefind-ignore><a href="/git-github/handbook/" aria-current="true">Handbook</a><a href="/git-github/interview/">Interview</a><a href="/git-github/visual/">Visual guide</a><a href="/git-github/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Git 2.56 and GitHub</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Git_and_GitHub_Learning_Handbook.pdf">Handbook PDF</a></p>

## 7.1 git stash

:::tip[In simple words]
Put unfinished work in a drawer, do something else, take it out again.
:::

```bash
git stash push -u -m "wishlist half done"
git stash list
git stash show -p stash@{0}
git stash pop                 # bring back and remove from the list
git stash apply stash@{1}     # bring back and keep in the list
git stash drop stash@{0}
```

| `pop` | `apply` |
|---|---|
| Restores and deletes the entry | Restores and keeps the entry |
| If there is a conflict, the entry is **kept** | Always kept |

**Trap:** Plain `git stash` leaves **untracked** (new) files behind. Add `-u`.

If the stash no longer fits the code: `git stash branch rescue` creates a branch at the commit where you stashed and applies it there.

> **At work: "can you check this bug right now?"**
> 
> **Situation.** Asha is halfway through a form and the code does not even compile. Meera needs a quick check on `main`.
> 
> **Do this:** `git stash push -u -m "address form"`, switch, help, come back, `git stash pop`.
> 
> **Not that:** Leaving stashes for weeks. They have no branch, are not pushed and are easy to forget. For longer breaks, make a "wip" commit on your own branch and push it.

**Say:** "Stash shelves uncommitted work so I can switch context. pop restores and removes it, apply keeps it. It is local and temporary, so for more than a few hours I prefer a WIP commit."

**Real-life example:** clearing your study table into a drawer when guests arrive.

## 7.2 git rebase

:::tip[In simple words]
Lift your commits off the old starting point and put them down on the newest one.
:::

:::note[Technical definition]
Rebase re-applies the commits of the current branch one by one on top of another commit. The results are **new commits** with new IDs.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 7.2 git rebase" style="--w:819px"><svg id="d9ccbeec73a48" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 819.453125px;" viewBox="0 0 819.453125 409" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d9ccbeec73a48{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d9ccbeec73a48 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d9ccbeec73a48 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d9ccbeec73a48 .error-icon{fill:var(--d-fill-3);}#d9ccbeec73a48 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d9ccbeec73a48 .edge-thickness-normal{stroke-width:1px;}#d9ccbeec73a48 .edge-thickness-thick{stroke-width:3.5px;}#d9ccbeec73a48 .edge-pattern-solid{stroke-dasharray:0;}#d9ccbeec73a48 .edge-thickness-invisible{stroke-width:0;fill:none;}#d9ccbeec73a48 .edge-pattern-dashed{stroke-dasharray:3;}#d9ccbeec73a48 .edge-pattern-dotted{stroke-dasharray:2;}#d9ccbeec73a48 .marker{fill:var(--d-line);stroke:var(--d-line);}#d9ccbeec73a48 .marker.cross{stroke:var(--d-line);}#d9ccbeec73a48 svg{font-family:Inter Variable;font-size:14px;}#d9ccbeec73a48 p{margin:0;}#d9ccbeec73a48 .label{font-family:Inter Variable;color:var(--d-text);}#d9ccbeec73a48 .cluster-label text{fill:var(--d-text);}#d9ccbeec73a48 .cluster-label span{color:var(--d-text);}#d9ccbeec73a48 .cluster-label span p{background-color:transparent;}#d9ccbeec73a48 .label text,#d9ccbeec73a48 span{fill:var(--d-text);color:var(--d-text);}#d9ccbeec73a48 .node rect,#d9ccbeec73a48 .node circle,#d9ccbeec73a48 .node ellipse,#d9ccbeec73a48 .node polygon,#d9ccbeec73a48 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d9ccbeec73a48 .rough-node .label text,#d9ccbeec73a48 .node .label text,#d9ccbeec73a48 .image-shape .label,#d9ccbeec73a48 .icon-shape .label{text-anchor:middle;}#d9ccbeec73a48 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d9ccbeec73a48 .rough-node .label,#d9ccbeec73a48 .node .label,#d9ccbeec73a48 .image-shape .label,#d9ccbeec73a48 .icon-shape .label{text-align:center;}#d9ccbeec73a48 .node.clickable{cursor:pointer;}#d9ccbeec73a48 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d9ccbeec73a48 .arrowheadPath{fill:#0b0b0b;}#d9ccbeec73a48 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d9ccbeec73a48 .flowchart-link{stroke:var(--d-line);fill:none;}#d9ccbeec73a48 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d9ccbeec73a48 .edgeLabel p{background-color:var(--d-fill-3);}#d9ccbeec73a48 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d9ccbeec73a48 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d9ccbeec73a48 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d9ccbeec73a48 .cluster text{fill:var(--d-text);}#d9ccbeec73a48 .cluster span{color:var(--d-text);}#d9ccbeec73a48 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d9ccbeec73a48 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d9ccbeec73a48 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d9ccbeec73a48 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d9ccbeec73a48 rect.text{fill:none;stroke-width:0;}#d9ccbeec73a48 .icon-shape,#d9ccbeec73a48 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d9ccbeec73a48 .icon-shape p,#d9ccbeec73a48 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d9ccbeec73a48 .icon-shape .label rect,#d9ccbeec73a48 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d9ccbeec73a48 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d9ccbeec73a48 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d9ccbeec73a48 .node .neo-node{stroke:var(--d-border);}#d9ccbeec73a48 [data-look="neo"].node rect,#d9ccbeec73a48 [data-look="neo"].cluster rect,#d9ccbeec73a48 [data-look="neo"].node polygon{stroke:url(#d9ccbeec73a48-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9ccbeec73a48 [data-look="neo"].swimlane.cluster rect{filter:none;}#d9ccbeec73a48 [data-look="neo"].node path{stroke:url(#d9ccbeec73a48-gradient);stroke-width:1px;}#d9ccbeec73a48 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9ccbeec73a48 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d9ccbeec73a48 [data-look="neo"].node circle{stroke:url(#d9ccbeec73a48-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9ccbeec73a48 [data-look="neo"].node circle .state-start{fill:#000000;}#d9ccbeec73a48 [data-look="neo"].icon-shape .icon{fill:url(#d9ccbeec73a48-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9ccbeec73a48 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d9ccbeec73a48-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9ccbeec73a48 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d9ccbeec73a48_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d9ccbeec73a48_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d9ccbeec73a48_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d9ccbeec73a48_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d9ccbeec73a48_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9ccbeec73a48_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9ccbeec73a48_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9ccbeec73a48_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9ccbeec73a48_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d9ccbeec73a48_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d9ccbeec73a48_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d9ccbeec73a48_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M409.727,230L409.727,234.167C409.727,238.333,409.727,246.667,409.727,254.333C409.727,262,409.727,269,409.727,272.5L409.727,276" id="d9ccbeec73a48-L_Before_After_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Before_After_0" data-points="W3sieCI6NDA5LjcyNjU2MjUsInkiOjIzMH0seyJ4Ijo0MDkuNzI2NTYyNSwieSI6MjU1fSx7IngiOjQwOS43MjY1NjI1LCJ5IjoyODB9XQ==" data-look="classic" marker-end="url(#d9ccbeec73a48_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_Before_After_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="root" transform="translate(0, 272)"><g class="clusters"><g class="cluster" id="d9ccbeec73a48-After" data-look="classic"><rect style="" x="8" y="8" width="803.453125" height="121"></rect><g class="cluster-label" transform="translate(393.6015625, 8)"><foreignObject width="32.25" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5;"><span class="nodeLabel"><p>After</p></span></div></foreignObject></g></g></g><g class="edgePaths"><path d="M121.422,68.5L127.672,68.5C133.922,68.5,146.422,68.5,158.255,68.5C170.089,68.5,181.255,68.5,186.839,68.5L192.422,68.5" id="d9ccbeec73a48-L_B1_B2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B1_B2_0" data-points="W3sieCI6MTIxLjQyMTg3NSwieSI6NjguNX0seyJ4IjoxNTguOTIxODc1LCJ5Ijo2OC41fSx7IngiOjE5Ni40MjE4NzUsInkiOjY4LjV9XQ==" data-look="classic" marker-end="url(#d9ccbeec73a48_flowchart-v2-pointEnd)"></path><path d="M275.188,68.5L281.438,68.5C287.688,68.5,300.188,68.5,312.021,68.5C323.854,68.5,335.021,68.5,340.604,68.5L346.188,68.5" id="d9ccbeec73a48-L_B2_B3_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B2_B3_0" data-points="W3sieCI6Mjc1LjE4NzUsInkiOjY4LjV9LHsieCI6MzEyLjY4NzUsInkiOjY4LjV9LHsieCI6MzUwLjE4NzUsInkiOjY4LjV9XQ==" data-look="classic" marker-end="url(#d9ccbeec73a48_flowchart-v2-pointEnd)"></path><path d="M464.797,68.5L471.047,68.5C477.297,68.5,489.797,68.5,501.63,68.5C513.464,68.5,524.63,68.5,530.214,68.5L535.797,68.5" id="d9ccbeec73a48-L_B3_G1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B3_G1_0" data-points="W3sieCI6NDY0Ljc5Njg3NSwieSI6NjguNX0seyJ4Ijo1MDIuMjk2ODc1LCJ5Ijo2OC41fSx7IngiOjUzOS43OTY4NzUsInkiOjY4LjV9XQ==" data-look="classic" marker-end="url(#d9ccbeec73a48_flowchart-v2-pointEnd)"></path><path d="M617.953,68.5L624.203,68.5C630.453,68.5,642.953,68.5,654.786,68.5C666.62,68.5,677.786,68.5,683.37,68.5L688.953,68.5" id="d9ccbeec73a48-L_G1_G2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_G1_G2_0" data-points="W3sieCI6NjE3Ljk1MzEyNSwieSI6NjguNX0seyJ4Ijo2NTUuNDUzMTI1LCJ5Ijo2OC41fSx7IngiOjY5Mi45NTMxMjUsInkiOjY4LjV9XQ==" data-look="classic" marker-end="url(#d9ccbeec73a48_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_B1_B2_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B2_B3_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B3_G1_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_G1_G2_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d9ccbeec73a48-flowchart-B1-6" data-look="classic" transform="translate(83.4609375, 68.5)"><rect class="basic label-container" style="" x="-37.9609375" y="-25.5" width="75.921875" height="51"></rect><g class="label" style="" transform="translate(-7.9609375, -10.5)"><rect></rect><foreignObject width="15.921875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>C1</p></span></div></foreignObject></g></g><g class="node default" id="d9ccbeec73a48-flowchart-B2-7" data-look="classic" transform="translate(235.8046875, 68.5)"><rect class="basic label-container" style="" x="-39.3828125" y="-25.5" width="78.765625" height="51"></rect><g class="label" style="" transform="translate(-9.3828125, -10.5)"><rect></rect><foreignObject width="18.765625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>C2</p></span></div></foreignObject></g></g><g class="node default" id="d9ccbeec73a48-flowchart-B3-8" data-look="classic" transform="translate(407.4921875, 68.5)"><rect class="basic label-container" style="" x="-57.3046875" y="-25.5" width="114.609375" height="51"></rect><g class="label" style="" transform="translate(-27.3046875, -10.5)"><rect></rect><foreignObject width="54.609375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>C3 main</p></span></div></foreignObject></g></g><g class="node default" id="d9ccbeec73a48-flowchart-G1-9" data-look="classic" transform="translate(578.875, 68.5)"><rect class="basic label-container" style="" x="-39.078125" y="-25.5" width="78.15625" height="51"></rect><g class="label" style="" transform="translate(-9.078125, -10.5)"><rect></rect><foreignObject width="18.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>F1'</p></span></div></foreignObject></g></g><g class="node default" id="d9ccbeec73a48-flowchart-G2-10" data-look="classic" transform="translate(733.453125, 68.5)"><rect class="basic label-container" style="" x="-40.5" y="-25.5" width="81" height="51"></rect><g class="label" style="" transform="translate(-10.5, -10.5)"><rect></rect><foreignObject width="21" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>F2'</p></span></div></foreignObject></g></g></g></g><g class="root" transform="translate(148.015625, 0)"><g class="clusters"><g class="cluster" id="d9ccbeec73a48-Before" data-look="classic"><rect style="" x="8" y="8" width="507.421875" height="222"></rect><g class="cluster-label" transform="translate(239.859375, 8)"><foreignObject width="43.703125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5;"><span class="nodeLabel"><p>Before</p></span></div></foreignObject></g></g></g><g class="edgePaths"><path d="M121.422,93.596L127.672,89.413C133.922,85.231,146.422,76.865,158.255,72.683C170.089,68.5,181.255,68.5,186.839,68.5L192.422,68.5" id="d9ccbeec73a48-L_A1_A2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A1_A2_0" data-points="W3sieCI6MTIxLjQyMTg3NSwieSI6OTMuNTk1NzY1NjA3MjA1NzJ9LHsieCI6MTU4LjkyMTg3NSwieSI6NjguNX0seyJ4IjoxOTYuNDIxODc1LCJ5Ijo2OC41fV0=" data-look="classic" marker-end="url(#d9ccbeec73a48_flowchart-v2-pointEnd)"></path><path d="M275.188,68.5L281.438,68.5C287.688,68.5,300.188,68.5,313.115,68.5C326.042,68.5,339.396,68.5,346.073,68.5L352.75,68.5" id="d9ccbeec73a48-L_A2_A3_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A2_A3_0" data-points="W3sieCI6Mjc1LjE4NzUsInkiOjY4LjV9LHsieCI6MzEyLjY4NzUsInkiOjY4LjV9LHsieCI6MzU2Ljc1LCJ5Ijo2OC41fV0=" data-look="classic" marker-end="url(#d9ccbeec73a48_flowchart-v2-pointEnd)"></path><path d="M121.422,144.404L127.672,148.587C133.922,152.769,146.422,161.135,158.655,165.317C170.888,169.5,182.854,169.5,188.837,169.5L194.82,169.5" id="d9ccbeec73a48-L_A1_F1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A1_F1_0" data-points="W3sieCI6MTIxLjQyMTg3NSwieSI6MTQ0LjQwNDIzNDM5Mjc5NDI4fSx7IngiOjE1OC45MjE4NzUsInkiOjE2OS41fSx7IngiOjE5OC44MjAzMTI1LCJ5IjoxNjkuNX1d" data-look="classic" marker-end="url(#d9ccbeec73a48_flowchart-v2-pointEnd)"></path><path d="M272.789,169.5L279.439,169.5C286.089,169.5,299.388,169.5,311.621,169.5C323.854,169.5,335.021,169.5,340.604,169.5L346.188,169.5" id="d9ccbeec73a48-L_F1_F2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_F1_F2_0" data-points="W3sieCI6MjcyLjc4OTA2MjUsInkiOjE2OS41fSx7IngiOjMxMi42ODc1LCJ5IjoxNjkuNX0seyJ4IjozNTAuMTg3NSwieSI6MTY5LjV9XQ==" data-look="classic" marker-end="url(#d9ccbeec73a48_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A1_A2_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_A2_A3_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_A1_F1_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_F1_F2_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d9ccbeec73a48-flowchart-A1-0" data-look="classic" transform="translate(83.4609375, 119)"><rect class="basic label-container" style="" x="-37.9609375" y="-25.5" width="75.921875" height="51"></rect><g class="label" style="" transform="translate(-7.9609375, -10.5)"><rect></rect><foreignObject width="15.921875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>C1</p></span></div></foreignObject></g></g><g class="node default" id="d9ccbeec73a48-flowchart-A2-1" data-look="classic" transform="translate(235.8046875, 68.5)"><rect class="basic label-container" style="" x="-39.3828125" y="-25.5" width="78.765625" height="51"></rect><g class="label" style="" transform="translate(-9.3828125, -10.5)"><rect></rect><foreignObject width="18.765625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>C2</p></span></div></foreignObject></g></g><g class="node default" id="d9ccbeec73a48-flowchart-A3-2" data-look="classic" transform="translate(414.0546875, 68.5)"><rect class="basic label-container" style="" x="-57.3046875" y="-25.5" width="114.609375" height="51"></rect><g class="label" style="" transform="translate(-27.3046875, -10.5)"><rect></rect><foreignObject width="54.609375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>C3 main</p></span></div></foreignObject></g></g><g class="node default" id="d9ccbeec73a48-flowchart-F1-4" data-look="classic" transform="translate(235.8046875, 169.5)"><rect class="basic label-container" style="" x="-36.984375" y="-25.5" width="73.96875" height="51"></rect><g class="label" style="" transform="translate(-6.984375, -10.5)"><rect></rect><foreignObject width="13.96875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>F1</p></span></div></foreignObject></g></g><g class="node default" id="d9ccbeec73a48-flowchart-F2-5" data-look="classic" transform="translate(414.0546875, 169.5)"><rect class="basic label-container" style="" x="-63.8671875" y="-25.5" width="127.734375" height="51"></rect><g class="label" style="" transform="translate(-33.8671875, -10.5)"><rect></rect><foreignObject width="67.734375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>F2 feature</p></span></div></foreignObject></g></g></g></g></g></g></g><defs><filter id="d9ccbeec73a48-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d9ccbeec73a48-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d9ccbeec73a48-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

```bash
git switch feature
git fetch origin
git rebase origin/main
# on a conflict: fix, git add <file>, then
git rebase --continue     # or --skip, or --abort
```

> **At work: main moved while you worked**
> 
> **Situation.** `feature/cart` is yours alone; `main` gained 10 commits.
> 
> **Do this:** `git rebase origin/main`, run the tests, then force push with lease.
> 
> **Not that:** Rebasing while a colleague also commits to the branch. Merge `main` in instead.

**Say:** "Rebase replays my commits on top of the latest main, giving a straight history without an extra merge commit. The commits get new hashes, so I do it on branches only I use."

**Real-life example:** you wrote chapter 3 using an old chapter 2. When chapter 2 is updated, you rewrite chapter 3 to follow the new one.

## 7.3 Merge or rebase

| | Merge | Rebase |
|---|---|---|
| History | True record, with forks | Straight line, easier to read |
| Existing commits | Unchanged | Rewritten |
| Conflicts | Solved once | Possibly once per commit |
| Shared branch | Safe | Dangerous |

**Rule: the golden rule of rebasing.** Do not rebase commits that other people have based work on.

> **At work: somebody rebased a shared branch**
> 
> **Situation.** Ravi rebased and force pushed `feature/checkout`, which Asha also uses. Asha's pull shows duplicate commits and odd conflicts.
> 
> **Do this:** Stop and talk. If Asha has no unpushed work: `git fetch`, then `git reset --hard origin/feature/checkout`. If there are own commits, make a backup branch, reset, then cherry-pick them.
> 
> **Not that:** Asha pulls, merges and pushes. All the old commits return as duplicates.

**Say:** "Merge preserves history and is safe for shared branches. Rebase gives a clean line but rewrites commits. I rebase my private branch and merge into shared ones, and I follow the team's policy."

**Real-life example:** merge is the raw meeting recording; rebase is the edited minutes.

## 7.4 Interactive rebase and squash

```bash
git rebase -i HEAD~4
```

```text
pick   a1b2c3d Add coupon field
squash b2c3d4e wip
fixup  c3d4e5f typo
reword d4e5f6a Validate coupon
```

| Word | Does |
|---|---|
| `pick` | Keep |
| `reword` | Keep, change the message |
| `squash` | Join to the commit above, combine messages |
| `fixup` | Join to the commit above, drop this message |
| `edit` | Stop here so you can change it |
| `drop` | Remove |

The list is **oldest first**, the reverse of `git log`. Move lines to reorder commits.

Shortcut: `git commit --fixup <id>`, later `git rebase -i --autosquash main`.

> **At work: clean up before review**
> 
> **Situation.** The branch has "wip", "typo", "typo again" around two real changes.
> 
> **Do this:** Interactive rebase into two clear commits, then open the pull request.
> 
> **Not that:** Rewriting commits while a reviewer is in the middle of reading them. During review add new commits, and squash at merge time.

**Say:** "Interactive rebase lets me squash, reorder and reword local commits before sharing. Squash keeps both messages, fixup throws the second away."

**Real-life example:** writing the fair copy of an assignment from rough pages.

## 7.5 git cherry-pick

Copies one commit onto the current branch as a new commit.

```bash
git switch release/1.4
git cherry-pick -x a1b2c3d     # -x notes the original ID in the message
```

> **At work: one fix for an old release**
> 
> **Situation.** The bank client runs release 1.4. The security fix is on `main` together with 50 new features the client did not order.
> 
> **Do this:** Cherry-pick only the fix to `release/1.4`, test, tag `v1.4.1`.
> 
> **Not that:** Merging `main` into the release branch. That ships all 50 features.

> **At work: committed on the wrong branch**
> 
> **Situation.** Asha's commit went to Ravi's local branch and is not pushed.
> 
> **Do this:** Switch to the right branch, `git cherry-pick <id>`, then on the wrong branch, with a clean working directory, `git reset --hard HEAD~1`.
> 
> **Not that:** Cherry-picking a whole feature commit by commit. Merge it, or you will have duplicates.

**Say:** "Cherry-pick copies a specific commit to another branch with a new hash. I use it to backport fixes to release branches, not as a replacement for merging."

**Real-life example:** photocopying one page from a friend's notebook, not the whole book.

## 7.6 git worktree

A second working folder from the same repository, on another branch.

```bash
git worktree add -b hotfix/login ../web-hotfix main
git worktree list
git worktree remove ../web-hotfix
```

The same branch cannot be open in two worktrees.

> **At work: urgent fix while tests run**
> 
> **Situation.** A 30-minute test run is using your folder and a hotfix is needed.
> 
> **Do this:** Add a worktree and fix it in the second folder.
> 
> **Not that:** Switching branches under the running tests, which changes the files they are reading.

**Say:** "A worktree gives me two branches checked out at the same time in two folders that share one repository. It replaces stash when the interruption is long."

**Real-life example:** a second desk in the same office, using the same filing cabinet.

## 7.7 Test yourself

1. Does `git stash` save new files? — Only with `-u`.
2. Why do rebased commits have new IDs? — Their parent changed, and the ID covers the parent.
3. Squash or fixup when the message is useless? — Fixup.
4. Fix one bug in an old release without new features? — Cherry-pick.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Complete Git and GitHub Tutorial](https://youtu.be/apGV9Kg7ics) by Kunal Kushwaha, [Git and GitHub for Beginners](https://youtu.be/RGOj5yH7evk) by Gwen Faraday, freeCodeCamp.org, [Git & GitHub Crash Course](https://youtu.be/mAFoROnOfHs) by Sumit Saha, freeCodeCamp.org, and [Git Click Forever](https://www.youtube.com/watch?v=PlG2avF6nK8) by Zachary Huang, with corrections and additions.

</div>
