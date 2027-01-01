---
title: "Continuous integration"
description: "Do not ask people to remember to lock the door. Fit a door that locks itself."
head: [{"tag":"title","content":"Continuous integration | CI/CD notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"3. Continuous integration","order":3}
---

<nav class="doc-tabs" aria-label="CI/CD documents" data-pagefind-ignore><a href="/ci-cd/handbook/" aria-current="true">Handbook</a><a href="/ci-cd/interview/">Interview</a><a href="/ci-cd/visual/">Visual guide</a><a href="/ci-cd/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>GitHub Actions and Node.js 22</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/CI_CD_Learning_Handbook.pdf">Handbook PDF</a></p>

## 3.1 Why a server must run the tests

Sam's friend Ben has a simpler idea: run the test by hand each time. That works for a few weeks. Then late one night he adds an excuse, forgets a comma, skips the test and pushes. JavaScript cannot read the file at all, so the button does nothing.

The test would have caught it, because it loads `excuse.js` too:

```text
SyntaxError: Unexpected string
# pass 0
# fail 1
```

The test was fine. **Relying on a person to remember it was not.**

:::tip[In simple words]
Do not ask people to remember to lock the door. Fit a door that locks itself.
:::

:::note[Technical definition]
**Continuous integration (CI)** means that everyone in a team merges into the shared code every day or more often, and a build with tests checks each merge automatically (based on [Martin Fowler](https://martinfowler.com/articles/continuousIntegration.html)).
:::

So CI has two halves: **merge often** and **verify automatically**. Sam works alone for now, so only the second half matters to him. The first arrives with Ben in chapter 5.

**Trap:** Installing a CI server is not the same as doing CI. A team whose branches live for three weeks has automated tests, but it is not integrating continuously.

## 3.2 GitHub Actions words

**GitHub Actions** is the CI/CD service built into GitHub. You describe the work in a file next to your code, and GitHub's machines do it.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 3.2 GitHub Actions words" style="--w:757px"><svg id="d33c4e571011e" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 757.4375px;" viewBox="0 0 757.4375 269" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d33c4e571011e{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d33c4e571011e .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d33c4e571011e .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d33c4e571011e .error-icon{fill:var(--d-fill-3);}#d33c4e571011e .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d33c4e571011e .edge-thickness-normal{stroke-width:1px;}#d33c4e571011e .edge-thickness-thick{stroke-width:3.5px;}#d33c4e571011e .edge-pattern-solid{stroke-dasharray:0;}#d33c4e571011e .edge-thickness-invisible{stroke-width:0;fill:none;}#d33c4e571011e .edge-pattern-dashed{stroke-dasharray:3;}#d33c4e571011e .edge-pattern-dotted{stroke-dasharray:2;}#d33c4e571011e .marker{fill:var(--d-line);stroke:var(--d-line);}#d33c4e571011e .marker.cross{stroke:var(--d-line);}#d33c4e571011e svg{font-family:Inter Variable;font-size:14px;}#d33c4e571011e p{margin:0;}#d33c4e571011e .label{font-family:Inter Variable;color:var(--d-text);}#d33c4e571011e .cluster-label text{fill:var(--d-text);}#d33c4e571011e .cluster-label span{color:var(--d-text);}#d33c4e571011e .cluster-label span p{background-color:transparent;}#d33c4e571011e .label text,#d33c4e571011e span{fill:var(--d-text);color:var(--d-text);}#d33c4e571011e .node rect,#d33c4e571011e .node circle,#d33c4e571011e .node ellipse,#d33c4e571011e .node polygon,#d33c4e571011e .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d33c4e571011e .rough-node .label text,#d33c4e571011e .node .label text,#d33c4e571011e .image-shape .label,#d33c4e571011e .icon-shape .label{text-anchor:middle;}#d33c4e571011e .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d33c4e571011e .rough-node .label,#d33c4e571011e .node .label,#d33c4e571011e .image-shape .label,#d33c4e571011e .icon-shape .label{text-align:center;}#d33c4e571011e .node.clickable{cursor:pointer;}#d33c4e571011e .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d33c4e571011e .arrowheadPath{fill:#0b0b0b;}#d33c4e571011e .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d33c4e571011e .flowchart-link{stroke:var(--d-line);fill:none;}#d33c4e571011e .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d33c4e571011e .edgeLabel p{background-color:var(--d-fill-3);}#d33c4e571011e .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d33c4e571011e .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d33c4e571011e .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d33c4e571011e .cluster text{fill:var(--d-text);}#d33c4e571011e .cluster span{color:var(--d-text);}#d33c4e571011e .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d33c4e571011e .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d33c4e571011e div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d33c4e571011e .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d33c4e571011e rect.text{fill:none;stroke-width:0;}#d33c4e571011e .icon-shape,#d33c4e571011e .image-shape{background-color:var(--d-fill-3);text-align:center;}#d33c4e571011e .icon-shape p,#d33c4e571011e .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d33c4e571011e .icon-shape .label rect,#d33c4e571011e .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d33c4e571011e .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d33c4e571011e .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d33c4e571011e .node .neo-node{stroke:var(--d-border);}#d33c4e571011e [data-look="neo"].node rect,#d33c4e571011e [data-look="neo"].cluster rect,#d33c4e571011e [data-look="neo"].node polygon{stroke:url(#d33c4e571011e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d33c4e571011e [data-look="neo"].swimlane.cluster rect{filter:none;}#d33c4e571011e [data-look="neo"].node path{stroke:url(#d33c4e571011e-gradient);stroke-width:1px;}#d33c4e571011e [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d33c4e571011e [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d33c4e571011e [data-look="neo"].node circle{stroke:url(#d33c4e571011e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d33c4e571011e [data-look="neo"].node circle .state-start{fill:#000000;}#d33c4e571011e [data-look="neo"].icon-shape .icon{fill:url(#d33c4e571011e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d33c4e571011e [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d33c4e571011e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d33c4e571011e :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d33c4e571011e_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d33c4e571011e_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d33c4e571011e_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d33c4e571011e_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d33c4e571011e_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d33c4e571011e_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d33c4e571011e_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d33c4e571011e_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d33c4e571011e_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d33c4e571011e_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d33c4e571011e_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d33c4e571011e_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M145.516,134.5L149.682,134.5C153.849,134.5,162.182,134.5,169.849,134.5C177.516,134.5,184.516,134.5,188.016,134.5L191.516,134.5" id="d33c4e571011e-L_E_W_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_E_W_0" data-points="W3sieCI6MTQ1LjUxNTYyNSwieSI6MTM0LjV9LHsieCI6MTcwLjUxNTYyNSwieSI6MTM0LjV9LHsieCI6MTk1LjUxNTYyNSwieSI6MTM0LjV9XQ==" data-look="classic" marker-end="url(#d33c4e571011e_flowchart-v2-pointEnd)"></path><path d="M373.047,134.5L377.214,134.5C381.38,134.5,389.714,134.5,397.38,134.5C405.047,134.5,412.047,134.5,415.547,134.5L419.047,134.5" id="d33c4e571011e-L_W_J_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_W_J_0" data-points="W3sieCI6MzczLjA0Njg3NSwieSI6MTM0LjV9LHsieCI6Mzk4LjA0Njg3NSwieSI6MTM0LjV9LHsieCI6NDIzLjA0Njg3NSwieSI6MTM0LjV9XQ==" data-look="classic" marker-end="url(#d33c4e571011e_flowchart-v2-pointEnd)"></path><path d="M502.951,109L513.387,96.417C523.822,83.833,544.692,58.667,558.627,46.083C572.563,33.5,579.563,33.5,583.063,33.5L586.563,33.5" id="d33c4e571011e-L_J_S1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_J_S1_0" data-points="W3sieCI6NTAyLjk1MTQ2MTk0MzA2OTMsInkiOjEwOX0seyJ4Ijo1NjUuNTYyNSwieSI6MzMuNX0seyJ4Ijo1OTAuNTYyNSwieSI6MzMuNX1d" data-look="classic" marker-end="url(#d33c4e571011e_flowchart-v2-pointEnd)"></path><path d="M540.563,134.5L544.729,134.5C548.896,134.5,557.229,134.5,564.915,134.5C572.602,134.5,579.641,134.5,583.16,134.5L586.68,134.5" id="d33c4e571011e-L_J_S2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_J_S2_0" data-points="W3sieCI6NTQwLjU2MjUsInkiOjEzNC41fSx7IngiOjU2NS41NjI1LCJ5IjoxMzQuNX0seyJ4Ijo1OTAuNjc5Njg3NSwieSI6MTM0LjV9XQ==" data-look="classic" marker-end="url(#d33c4e571011e_flowchart-v2-pointEnd)"></path><path d="M502.951,160L513.387,172.583C523.822,185.167,544.692,210.333,559.274,222.917C573.857,235.5,582.151,235.5,586.298,235.5L590.445,235.5" id="d33c4e571011e-L_J_S3_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_J_S3_0" data-points="W3sieCI6NTAyLjk1MTQ2MTk0MzA2OTMsInkiOjE2MH0seyJ4Ijo1NjUuNTYyNSwieSI6MjM1LjV9LHsieCI6NTk0LjQ0NTMxMjUsInkiOjIzNS41fV0=" data-look="classic" marker-end="url(#d33c4e571011e_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_E_W_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_W_J_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_J_S1_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_J_S2_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_J_S3_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d33c4e571011e-flowchart-E-0" data-look="classic" transform="translate(76.7578125, 134.5)"><rect class="basic label-container" style="" x="-68.7578125" y="-25.5" width="137.515625" height="51"></rect><g class="label" style="" transform="translate(-38.7578125, -10.5)"><rect></rect><foreignObject width="77.515625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Event: push</p></span></div></foreignObject></g></g><g class="node default" id="d33c4e571011e-flowchart-W-1" data-look="classic" transform="translate(284.28125, 134.5)"><rect class="basic label-container" style="" x="-88.765625" y="-25.5" width="177.53125" height="51"></rect><g class="label" style="" transform="translate(-58.765625, -10.5)"><rect></rect><foreignObject width="117.53125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Workflow: ci.yaml</p></span></div></foreignObject></g></g><g class="node default" id="d33c4e571011e-flowchart-J-2" data-look="classic" transform="translate(481.8046875, 134.5)"><rect class="basic label-container" style="" x="-58.7578125" y="-25.5" width="117.515625" height="51"></rect><g class="label" style="" transform="translate(-28.7578125, -10.5)"><rect></rect><foreignObject width="57.515625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Job: test</p></span></div></foreignObject></g></g><g class="node default" id="d33c4e571011e-flowchart-S1-4" data-look="classic" transform="translate(670, 33.5)"><rect class="basic label-container" style="" x="-79.4375" y="-25.5" width="158.875" height="51"></rect><g class="label" style="" transform="translate(-49.4375, -10.5)"><rect></rect><foreignObject width="98.875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>1. Get the code</p></span></div></foreignObject></g></g><g class="node default" id="d33c4e571011e-flowchart-S2-6" data-look="classic" transform="translate(670, 134.5)"><rect class="basic label-container" style="" x="-79.3203125" y="-25.5" width="158.640625" height="51"></rect><g class="label" style="" transform="translate(-49.3203125, -10.5)"><rect></rect><foreignObject width="98.640625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>2. Set up Node</p></span></div></foreignObject></g></g><g class="node default" id="d33c4e571011e-flowchart-S3-8" data-look="classic" transform="translate(670, 235.5)"><rect class="basic label-container" style="" x="-75.5546875" y="-25.5" width="151.109375" height="51"></rect><g class="label" style="" transform="translate(-45.5546875, -10.5)"><rect></rect><foreignObject width="91.109375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>3. node --test</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d33c4e571011e-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d33c4e571011e-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d33c4e571011e-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

| Word | Meaning |
|---|---|
| **Workflow** | The whole YAML file, stored in `.github/workflows/` |
| **Event** | What starts it, such as a push |
| **Job** | A group of steps that run together on one computer. Several jobs run side by side unless you say otherwise |
| **Runner** | The computer. GitHub starts it fresh for each job and throws it away afterwards |
| **Step** | One item of the to-do list, run from top to bottom |
| **Action** | A ready-made, reusable piece of code that a step can use |

A fresh runner means that nothing left behind by one run can affect the next.

## 3.3 The first workflow

**YAML** is a format for settings written as `name: value`. **Indentation decides what belongs inside what.** This is `.github/workflows/ci.yaml`:

```yaml
name: CI

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Get the code
        uses: actions/checkout@v7
      - name: Set up Node
        uses: actions/setup-node@v7
        with:
          node-version: 22
      - name: Run the tests
        run: node --test
```

| Line | Question it answers |
|---|---|
| `name` | What should GitHub call this workflow? |
| `on` | When does it run? On a push to `main` |
| `jobs` | What is the work? One job, named `test` |
| `runs-on` | What kind of computer? A Linux machine |
| `steps` | What is the to-do list? |
| `uses` | Which ready-made action does this step run? |
| `with` | Which settings does the action get? |
| `run` | Which command does this step run? |

The first step is needed because **the runner starts without your code**. `actions/checkout` copies the repository onto it.

:::caution[Good to know]{icon="add-document"}
The spoken video does not give action versions. These notes use the latest major versions in December 2026. Node 22, the video's choice, gets security fixes until **30 April 2027**; for a new project choose 24 or 26.
:::

:::caution[Good to know]{icon="add-document"}
A step fails when its command returns an exit code other than 0. Later steps are then skipped and the job fails.
:::

## 3.4 What a run looks like

Sam puts the comma back, commits the workflow and pushes. The repository's **Actions** tab shows a new run with each step turning green. He never typed `node --test`; GitHub did.

- If the comma goes missing again, the run turns red, whether Sam remembered to test or not.
- For a **public** repository on GitHub's standard runners this is **free**.

:::caution[Good to know]{icon="add-document"}
Private repositories get a monthly allowance that depends on the plan. Use beyond it is billed.
:::

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [CI/CD Click Forever](https://www.youtube.com/watch?v=ySw7u7Zn_P4) by Zachary Huang, with corrections and additions.

</div>
