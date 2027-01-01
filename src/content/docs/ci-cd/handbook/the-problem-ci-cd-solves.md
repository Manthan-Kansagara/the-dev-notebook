---
title: "The problem CI/CD solves"
description: "A baker who sends every cake out without tasting it will one day send out a bad one. CI/CD is a taster at the door who never goes home."
head: [{"tag":"title","content":"The problem CI/CD solves | CI/CD notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"1. The problem CI/CD solves","order":1}
---

<nav class="doc-tabs" aria-label="CI/CD documents" data-pagefind-ignore><a href="/ci-cd/handbook/" aria-current="true">Handbook</a><a href="/ci-cd/interview/">Interview</a><a href="/ci-cd/visual/">Visual guide</a><a href="/ci-cd/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>GitHub Actions and Node.js 22</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/CI_CD_Learning_Handbook.pdf">Handbook PDF</a></p>

## 1.1 One line, one broken site

:::tip[In simple words]
A baker who sends every cake out without tasting it will one day send out a bad one. CI/CD is a taster at the door who never goes home.
:::

:::note[Technical definition]
**CI/CD** stands for **continuous integration** and **continuous deployment** (or delivery). A computer tests every change that is pushed, and only changes that pass go live.
:::

Sam is a developer who is late every day, so he builds a small site, *Excuse-o-matic 3000*: one click, one fresh excuse. One night he tidies a single line and pushes it. The next morning the button tells his boss, Amy, "No excuse found".

The site was published by **GitHub Pages**, which takes the HTML, CSS and JavaScript files in a repository and serves them as a website. Sam had chosen the simplest setting: publish straight from `main`.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 1.1 One line, one broken site" style="--w:803px"><svg id="d7364267f9782" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 802.828125px;" viewBox="0 0 802.828125 67" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d7364267f9782{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d7364267f9782 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d7364267f9782 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d7364267f9782 .error-icon{fill:var(--d-fill-3);}#d7364267f9782 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d7364267f9782 .edge-thickness-normal{stroke-width:1px;}#d7364267f9782 .edge-thickness-thick{stroke-width:3.5px;}#d7364267f9782 .edge-pattern-solid{stroke-dasharray:0;}#d7364267f9782 .edge-thickness-invisible{stroke-width:0;fill:none;}#d7364267f9782 .edge-pattern-dashed{stroke-dasharray:3;}#d7364267f9782 .edge-pattern-dotted{stroke-dasharray:2;}#d7364267f9782 .marker{fill:var(--d-line);stroke:var(--d-line);}#d7364267f9782 .marker.cross{stroke:var(--d-line);}#d7364267f9782 svg{font-family:Inter Variable;font-size:14px;}#d7364267f9782 p{margin:0;}#d7364267f9782 .label{font-family:Inter Variable;color:var(--d-text);}#d7364267f9782 .cluster-label text{fill:var(--d-text);}#d7364267f9782 .cluster-label span{color:var(--d-text);}#d7364267f9782 .cluster-label span p{background-color:transparent;}#d7364267f9782 .label text,#d7364267f9782 span{fill:var(--d-text);color:var(--d-text);}#d7364267f9782 .node rect,#d7364267f9782 .node circle,#d7364267f9782 .node ellipse,#d7364267f9782 .node polygon,#d7364267f9782 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d7364267f9782 .rough-node .label text,#d7364267f9782 .node .label text,#d7364267f9782 .image-shape .label,#d7364267f9782 .icon-shape .label{text-anchor:middle;}#d7364267f9782 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d7364267f9782 .rough-node .label,#d7364267f9782 .node .label,#d7364267f9782 .image-shape .label,#d7364267f9782 .icon-shape .label{text-align:center;}#d7364267f9782 .node.clickable{cursor:pointer;}#d7364267f9782 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d7364267f9782 .arrowheadPath{fill:#0b0b0b;}#d7364267f9782 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d7364267f9782 .flowchart-link{stroke:var(--d-line);fill:none;}#d7364267f9782 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d7364267f9782 .edgeLabel p{background-color:var(--d-fill-3);}#d7364267f9782 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d7364267f9782 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d7364267f9782 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d7364267f9782 .cluster text{fill:var(--d-text);}#d7364267f9782 .cluster span{color:var(--d-text);}#d7364267f9782 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d7364267f9782 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d7364267f9782 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d7364267f9782 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d7364267f9782 rect.text{fill:none;stroke-width:0;}#d7364267f9782 .icon-shape,#d7364267f9782 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d7364267f9782 .icon-shape p,#d7364267f9782 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d7364267f9782 .icon-shape .label rect,#d7364267f9782 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d7364267f9782 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d7364267f9782 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d7364267f9782 .node .neo-node{stroke:var(--d-border);}#d7364267f9782 [data-look="neo"].node rect,#d7364267f9782 [data-look="neo"].cluster rect,#d7364267f9782 [data-look="neo"].node polygon{stroke:url(#d7364267f9782-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7364267f9782 [data-look="neo"].swimlane.cluster rect{filter:none;}#d7364267f9782 [data-look="neo"].node path{stroke:url(#d7364267f9782-gradient);stroke-width:1px;}#d7364267f9782 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7364267f9782 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d7364267f9782 [data-look="neo"].node circle{stroke:url(#d7364267f9782-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7364267f9782 [data-look="neo"].node circle .state-start{fill:#000000;}#d7364267f9782 [data-look="neo"].icon-shape .icon{fill:url(#d7364267f9782-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7364267f9782 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d7364267f9782-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7364267f9782 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d7364267f9782_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d7364267f9782_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d7364267f9782_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d7364267f9782_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d7364267f9782_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7364267f9782_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7364267f9782_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7364267f9782_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7364267f9782_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d7364267f9782_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d7364267f9782_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d7364267f9782_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M201.625,33.5L205.792,33.5C209.958,33.5,218.292,33.5,225.958,33.5C233.625,33.5,240.625,33.5,244.125,33.5L247.625,33.5" id="d7364267f9782-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MjAxLjYyNSwieSI6MzMuNX0seyJ4IjoyMjYuNjI1LCJ5IjozMy41fSx7IngiOjI1MS42MjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d7364267f9782_flowchart-v2-pointEnd)"></path><path d="M505.266,33.5L509.432,33.5C513.599,33.5,521.932,33.5,529.599,33.5C537.266,33.5,544.266,33.5,547.766,33.5L551.266,33.5" id="d7364267f9782-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6NTA1LjI2NTYyNSwieSI6MzMuNX0seyJ4Ijo1MzAuMjY1NjI1LCJ5IjozMy41fSx7IngiOjU1NS4yNjU2MjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d7364267f9782_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d7364267f9782-flowchart-A-0" data-look="classic" transform="translate(104.8125, 33.5)"><rect class="basic label-container" style="" x="-96.8125" y="-25.5" width="193.625" height="51"></rect><g class="label" style="" transform="translate(-66.8125, -10.5)"><rect></rect><foreignObject width="133.625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Sam pushes to main</p></span></div></foreignObject></g></g><g class="node default" id="d7364267f9782-flowchart-B-1" data-look="classic" transform="translate(378.4453125, 33.5)"><rect class="basic label-container" style="" x="-126.8203125" y="-25.5" width="253.640625" height="51"></rect><g class="label" style="" transform="translate(-96.8203125, -10.5)"><rect></rect><foreignObject width="193.640625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>GitHub Pages publishes main</p></span></div></foreignObject></g></g><g class="node default" id="d7364267f9782-flowchart-C-2" data-look="classic" transform="translate(675.046875, 33.5)"><rect class="basic label-container" style="" x="-119.78125" y="-25.5" width="239.5625" height="51"></rect><g class="label" style="" transform="translate(-89.78125, -10.5)"><rect></rect><foreignObject width="179.5625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Users see it, bugs included</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d7364267f9782-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d7364267f9782-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d7364267f9782-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

Nothing stands between the push and the users. The rest of this handbook adds the missing pieces one at a time.

| Problem | Piece that fixes it | Chapter |
|---|---|---|
| Clicking around misses bugs | Unit test | 2 |
| People forget to run the tests | CI: a server runs them on every push | 3 |
| A failed test does not stop the release | A deploy job that `needs` the test job | 4 |
| A broken change blocks the whole team | Pull request and required check | 5 |
| A bug passes the tests anyway | Rollback | 6 |

## 1.2 The app

The whole app is two files. `index.html` has a place for the excuse and a button that calls `generateExcuse()`:

```html
<p id="excuse">Click for an excuse</p>
<button onclick="generateExcuse()">Give me an excuse</button>
<script src="excuse.js"></script>
```

`excuse.js` holds the list and two functions:

```javascript
const excuses = [
  "My cat ate my internet",
  "My keyboard is on strike",
  "I was debugging my coffee",
];

function getExcuse(index) {
  return excuses[index] || "No excuse found";
}

function generateExcuse() {
  const index = Math.floor(Math.random() * excuses.length);
  document.getElementById("excuse").textContent = getExcuse(index);
}
```

Reading past the end of a JavaScript array does not crash. It gives `undefined`, and `||` then returns the message on its right.

## 1.3 The bug

Sam thought the list counted from one, so he wrote `excuses[index + 1]`. Arrays count from **zero**.

| Random index | Reads position | User sees |
|---|---|---|
| 0 | 1 | My keyboard is on strike |
| 1 | 2 | I was debugging my coffee |
| 2 | 3 (does not exist) | **No excuse found** |

About one click in three fails. Sam clicked once, saw an excuse and pushed. **A manual check covers only the cases you run into.**

:::caution[Good to know]{icon="add-document"}
This is called an **off-by-one error**. The bug has a second, quieter effect: the first excuse can never appear.
:::

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [CI/CD Click Forever](https://www.youtube.com/watch?v=ySw7u7Zn_P4) by Zachary Huang, with corrections and additions.

</div>
