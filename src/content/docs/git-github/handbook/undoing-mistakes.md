---
title: "Undoing Mistakes"
description: "Git's private diary of where HEAD has been, even after a hard reset or a deleted branch."
head: [{"tag":"title","content":"Undoing Mistakes | Git and GitHub notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"5. Undoing Mistakes","order":5}
---

<nav class="doc-tabs" aria-label="Git and GitHub documents" data-pagefind-ignore><a href="/git-github/handbook/" aria-current="true">Handbook</a><a href="/git-github/interview/">Interview</a><a href="/git-github/visual/">Visual guide</a><a href="/git-github/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Git 2.56 and GitHub</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Git_and_GitHub_Learning_Handbook.pdf">Handbook PDF</a></p>

## 5.1 Which undo do I need?

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 5.1 Which undo do I need?" style="--w:1103px"><svg id="d0058606596ee" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 1102.546875px;" viewBox="0 0 1102.546875 355.296875" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d0058606596ee{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d0058606596ee .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d0058606596ee .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d0058606596ee .error-icon{fill:var(--d-fill-3);}#d0058606596ee .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d0058606596ee .edge-thickness-normal{stroke-width:1px;}#d0058606596ee .edge-thickness-thick{stroke-width:3.5px;}#d0058606596ee .edge-pattern-solid{stroke-dasharray:0;}#d0058606596ee .edge-thickness-invisible{stroke-width:0;fill:none;}#d0058606596ee .edge-pattern-dashed{stroke-dasharray:3;}#d0058606596ee .edge-pattern-dotted{stroke-dasharray:2;}#d0058606596ee .marker{fill:var(--d-line);stroke:var(--d-line);}#d0058606596ee .marker.cross{stroke:var(--d-line);}#d0058606596ee svg{font-family:Inter Variable;font-size:14px;}#d0058606596ee p{margin:0;}#d0058606596ee .label{font-family:Inter Variable;color:var(--d-text);}#d0058606596ee .cluster-label text{fill:var(--d-text);}#d0058606596ee .cluster-label span{color:var(--d-text);}#d0058606596ee .cluster-label span p{background-color:transparent;}#d0058606596ee .label text,#d0058606596ee span{fill:var(--d-text);color:var(--d-text);}#d0058606596ee .node rect,#d0058606596ee .node circle,#d0058606596ee .node ellipse,#d0058606596ee .node polygon,#d0058606596ee .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d0058606596ee .rough-node .label text,#d0058606596ee .node .label text,#d0058606596ee .image-shape .label,#d0058606596ee .icon-shape .label{text-anchor:middle;}#d0058606596ee .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d0058606596ee .rough-node .label,#d0058606596ee .node .label,#d0058606596ee .image-shape .label,#d0058606596ee .icon-shape .label{text-align:center;}#d0058606596ee .node.clickable{cursor:pointer;}#d0058606596ee .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d0058606596ee .arrowheadPath{fill:#0b0b0b;}#d0058606596ee .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d0058606596ee .flowchart-link{stroke:var(--d-line);fill:none;}#d0058606596ee .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d0058606596ee .edgeLabel p{background-color:var(--d-fill-3);}#d0058606596ee .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d0058606596ee .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d0058606596ee .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d0058606596ee .cluster text{fill:var(--d-text);}#d0058606596ee .cluster span{color:var(--d-text);}#d0058606596ee .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d0058606596ee .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d0058606596ee div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d0058606596ee .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d0058606596ee rect.text{fill:none;stroke-width:0;}#d0058606596ee .icon-shape,#d0058606596ee .image-shape{background-color:var(--d-fill-3);text-align:center;}#d0058606596ee .icon-shape p,#d0058606596ee .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d0058606596ee .icon-shape .label rect,#d0058606596ee .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d0058606596ee .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d0058606596ee .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d0058606596ee .node .neo-node{stroke:var(--d-border);}#d0058606596ee [data-look="neo"].node rect,#d0058606596ee [data-look="neo"].cluster rect,#d0058606596ee [data-look="neo"].node polygon{stroke:url(#d0058606596ee-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d0058606596ee [data-look="neo"].swimlane.cluster rect{filter:none;}#d0058606596ee [data-look="neo"].node path{stroke:url(#d0058606596ee-gradient);stroke-width:1px;}#d0058606596ee [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d0058606596ee [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d0058606596ee [data-look="neo"].node circle{stroke:url(#d0058606596ee-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d0058606596ee [data-look="neo"].node circle .state-start{fill:#000000;}#d0058606596ee [data-look="neo"].icon-shape .icon{fill:url(#d0058606596ee-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d0058606596ee [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d0058606596ee-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d0058606596ee :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d0058606596ee_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d0058606596ee_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d0058606596ee_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d0058606596ee_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d0058606596ee_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d0058606596ee_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d0058606596ee_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d0058606596ee_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d0058606596ee_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d0058606596ee_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d0058606596ee_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d0058606596ee_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M510.236,126.713L439.129,145.56C368.022,164.407,225.808,202.102,154.701,227.95C83.594,253.797,83.594,267.797,83.594,274.797L83.594,281.797" id="d0058606596ee-L_Q_A_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_A_0" data-points="W3sieCI6NTEwLjIzNjA2OTEwNTMzNjMsInkiOjEyNi43MTI2MzE2MDUzMzYzM30seyJ4Ijo4My41OTM3NSwieSI6MjM5Ljc5Njg3NX0seyJ4Ijo4My41OTM3NSwieSI6Mjg1Ljc5Njg3NX1d" data-look="classic" marker-end="url(#d0058606596ee_flowchart-v2-pointEnd)"></path><path d="M522.007,138.484L487.64,155.369C453.273,172.255,384.539,206.026,350.172,229.911C315.805,253.797,315.805,267.797,315.805,274.797L315.805,281.797" id="d0058606596ee-L_Q_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_B_0" data-points="W3sieCI6NTIyLjAwNzQ2MTMzMjQ1MDcsInkiOjEzOC40ODQwMjM4MzI0NTA2NX0seyJ4IjozMTUuODA0Njg3NSwieSI6MjM5Ljc5Njg3NX0seyJ4IjozMTUuODA0Njg3NSwieSI6Mjg1Ljc5Njg3NX1d" data-look="classic" marker-end="url(#d0058606596ee_flowchart-v2-pointEnd)"></path><path d="M587.82,204.297L587.82,210.214C587.82,216.13,587.82,227.964,587.82,239.13C587.82,250.297,587.82,260.797,587.82,266.047L587.82,271.297" id="d0058606596ee-L_Q_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_C_0" data-points="W3sieCI6NTg3LjgyMDMxMjUsInkiOjIwNC4yOTY4NzV9LHsieCI6NTg3LjgyMDMxMjUsInkiOjIzOS43OTY4NzV9LHsieCI6NTg3LjgyMDMxMjUsInkiOjI3NS4yOTY4NzV9XQ==" data-look="classic" marker-end="url(#d0058606596ee_flowchart-v2-pointEnd)"></path><path d="M651.905,140.212L683.131,156.809C714.356,173.407,776.807,206.602,808.032,230.199C839.258,253.797,839.258,267.797,839.258,274.797L839.258,281.797" id="d0058606596ee-L_Q_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_D_0" data-points="W3sieCI6NjUxLjkwNTIyMjc3NzczODMsInkiOjE0MC4yMTE5NjQ3MjIyNjE2OH0seyJ4Ijo4MzkuMjU3ODEyNSwieSI6MjM5Ljc5Njg3NX0seyJ4Ijo4MzkuMjU3ODEyNSwieSI6Mjg1Ljc5Njg3NX1d" data-look="classic" marker-end="url(#d0058606596ee_flowchart-v2-pointEnd)"></path><path d="M663.382,128.735L725.305,147.246C787.228,165.756,911.075,202.776,972.999,228.287C1034.922,253.797,1034.922,267.797,1034.922,274.797L1034.922,281.797" id="d0058606596ee-L_Q_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_E_0" data-points="W3sieCI6NjYzLjM4MTc3NTcxNjg0NjUsInkiOjEyOC43MzU0MTE3ODMxNTM1Mn0seyJ4IjoxMDM0LjkyMTg3NSwieSI6MjM5Ljc5Njg3NX0seyJ4IjoxMDM0LjkyMTg3NSwieSI6Mjg1Ljc5Njg3NX1d" data-look="classic" marker-end="url(#d0058606596ee_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(83.59375, 239.796875)"><g class="label" data-id="L_Q_A_0" transform="translate(-59.84375, -10.5)"><foreignObject width="119.6875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>edited, not staged</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(315.8046875, 239.796875)"><g class="label" data-id="L_Q_B_0" transform="translate(-22.6171875, -10.5)"><foreignObject width="45.234375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>staged</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(587.8203125, 239.796875)"><g class="label" data-id="L_Q_C_0" transform="translate(-79.234375, -10.5)"><foreignObject width="158.46875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>last commit, not pushed</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(839.2578125, 239.796875)"><g class="label" data-id="L_Q_D_0" transform="translate(-88.6328125, -10.5)"><foreignObject width="177.265625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>pushed to a shared branch</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(1034.921875, 239.796875)"><g class="label" data-id="L_Q_E_0" transform="translate(-48.046875, -10.5)"><foreignObject width="96.09375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>I lost a commit</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d0058606596ee-flowchart-Q-0" data-look="classic" transform="translate(587.8203125, 106.1484375)"><polygon points="98.1484375,0 196.296875,-98.1484375 98.1484375,-196.296875 0,-98.1484375" class="label-container" transform="translate(-97.6484375, 98.1484375)"></polygon><g class="label" style="" transform="translate(-72.6484375, -10.5)"><rect></rect><foreignObject width="145.296875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Where is the mistake?</p></span></div></foreignObject></g></g><g class="node default" id="d0058606596ee-flowchart-A-1" data-look="classic" transform="translate(83.59375, 311.296875)"><rect class="basic label-container" style="" x="-75.59375" y="-25.5" width="151.1875" height="51"></rect><g class="label" style="" transform="translate(-45.59375, -10.5)"><rect></rect><foreignObject width="91.1875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>git restore file</p></span></div></foreignObject></g></g><g class="node default" id="d0058606596ee-flowchart-B-3" data-look="classic" transform="translate(315.8046875, 311.296875)"><rect class="basic label-container" style="" x="-106.6171875" y="-25.5" width="213.234375" height="51"></rect><g class="label" style="" transform="translate(-76.6171875, -10.5)"><rect></rect><foreignObject width="153.234375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>git restore --staged file</p></span></div></foreignObject></g></g><g class="node default" id="d0058606596ee-flowchart-C-5" data-look="classic" transform="translate(587.8203125, 311.296875)"><rect class="basic label-container" style="" x="-115.3984375" y="-36" width="230.796875" height="72"></rect><g class="label" style="" transform="translate(-85.3984375, -21)"><rect></rect><foreignObject width="170.796875" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>git commit --amend<br>or git reset --soft HEAD~1</p></span></div></foreignObject></g></g><g class="node default" id="d0058606596ee-flowchart-D-7" data-look="classic" transform="translate(839.2578125, 311.296875)"><rect class="basic label-container" style="" x="-86.0390625" y="-25.5" width="172.078125" height="51"></rect><g class="label" style="" transform="translate(-56.0390625, -10.5)"><rect></rect><foreignObject width="112.078125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>git revert commit</p></span></div></foreignObject></g></g><g class="node default" id="d0058606596ee-flowchart-E-9" data-look="classic" transform="translate(1034.921875, 311.296875)"><rect class="basic label-container" style="" x="-59.625" y="-25.5" width="119.25" height="51"></rect><g class="label" style="" transform="translate(-29.625, -10.5)"><rect></rect><foreignObject width="59.25" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>git reflog</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d0058606596ee-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d0058606596ee-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d0058606596ee-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

**Rule:** Private commits may be rewritten. Shared commits are corrected with a **new** commit.

> **At work: panic after a mistake**
> 
> **Situation.** Something looks wrong and Asha is about to try commands found online.
> 
> **Do this:** Stop. Run `git status` and `git log --oneline -5`. Then make a safety copy: `git branch backup`. Uncommitted edits are not in that branch, so commit or stash them too.
> 
> **Not that:** Trying `git reset --hard` as a first step. It destroys uncommitted edits, and Git has no copy of edits it was never given.

**Say:** "I first ask whether the change is unstaged, staged, committed or pushed. The answers are restore, restore --staged, amend or reset, and revert."

**Real-life example:** pencil notes can be erased; a printed newspaper needs a correction notice in the next issue.

## 5.2 git restore

```bash
git restore price.js                    # throw away unstaged edits
git restore --staged price.js           # unstage, keep the edits
git restore --source=HEAD~3 price.js    # bring back an older version
git restore .                           # all tracked files in this folder and below
```

**Trap (2026 course):** Plain `git restore file` copies from the **staging area**, not from the last commit. If you staged a version, you get that one. For the last commit use `git restore --staged --worktree file`.

It does not touch untracked files.

> **At work: an experiment that failed**
> 
> **Situation.** Asha changed 12 files to try a new cart design. It does not work, and nothing is committed.
> 
> **Do this:** `git diff` to be sure nothing is worth keeping, then `git restore .` from the root folder. If unsure, use `git stash` instead: it can be undone.
> 
> **Not that:** Undoing by hand in 12 files. You will miss a line.

**Say:** "restore works on files: it discards edits, or unstages them with `--staged`. Discarded unstaged edits cannot be recovered through Git, so I check the diff first."

**Real-life example:** closing a document without saving.

## 5.3 git reset

Moves the current branch pointer to another commit.

| Mode | Branch pointer | Staging area | Your files |
|---|---|---|---|
| `--soft` | moves | kept | kept |
| `--mixed` (default) | moves | reset | kept |
| `--hard` | moves | reset | **reset, edits lost** |

After `git reset <mode> HEAD~1`, the undone commit's changes are: **soft** staged, **mixed** unstaged, **hard** gone from your files.

```bash
git reset --soft HEAD~1      # undo the commit, keep changes staged
git reset HEAD~1             # undo the commit, keep changes unstaged
git reset --hard HEAD~1      # undo the commit and its changes
git reset price.js           # only unstage one file
```

> **At work: five messy commits before review**
> 
> **Situation.** On a private branch Asha has "wip", "wip2", "try", "fix", "ok".
> 
> **Do this:** `git reset --soft HEAD~5`, then one good commit.
> 
> **Not that:** Doing this on a branch that Ravi has already pulled. Your histories no longer match.

> **At work: commits made on main by mistake**
> 
> **Situation.** Two commits are on local `main`. They are not pushed and the working directory is clean.
> 
> **Do this:** `git switch -c feature/x` (the new branch keeps the commits), then `git branch -f main origin/main` puts `main` back.
> 
> **Not that:** `git reset --hard` before creating the branch.

**Say:** "Reset moves the branch pointer. Soft keeps changes staged, mixed keeps them unstaged, hard discards them. I use it on local commits only; for pushed commits I use revert."

**Real-life example:** un-sending a parcel that is still at home. Soft: still packed. Mixed: unpacked on the table. Hard: thrown away.

## 5.4 git revert

Creates a **new** commit that applies the opposite of an old one. History stays.

```bash
git revert a1b2c3d              # undo one commit
git revert --no-edit HEAD       # undo the latest, default message
git revert -m 1 <merge-commit>  # undo a merge, keep parent 1 (main)
```

| | reset | revert |
|---|---|---|
| History | Moves the branch back | Adds a commit |
| Safe on a shared branch | No | Yes |
| Which commits | Everything after a point | Any single commit |
| Needs force push | If already pushed | Never |

> **At work: Friday release breaks payments**
> 
> **Situation.** The coupon change was merged at 5 p.m. Payments fail at 5:20.
> 
> **Do this:** Revert first: `git revert <commit>` through a quick pull request (GitHub has a **Revert** button on merged pull requests). Service returns; find the cause calmly later.
> 
> **Not that:** `git reset --hard` and force push on `main`. Everyone's copy breaks, and commits merged after yours disappear from the branch.

**Trap:** After reverting a **merge**, merging the same branch again brings nothing back: Git considers it already merged. Revert the revert, then add the fix.

**Say:** "Reset moves the branch backwards and rewrites history; revert adds an opposite commit. On shared branches I always revert, because teammates already have the old commit."

**Real-life example:** a wrong ledger entry is fixed by a reversing entry, not by tearing out the page.

## 5.5 git reflog: the safety net

:::tip[In simple words]
Git's private diary of where HEAD has been, even after a hard reset or a deleted branch.
:::

```bash
git reflog
# 4c3e392 HEAD@{0}: reset: moving to HEAD~1
# fcb6fb7 HEAD@{1}: commit: keep
git branch rescue fcb6fb7     # bring the commit back on a branch
```

- It exists only in **your** clone; it is not pushed.
- By default, entries for commits no branch can reach expire after about 30 days, others after 90.
- It saves **commits**, not edits that were never committed.

> **At work: deleted the wrong branch**
> 
> **Situation.** Asha runs `git branch -D feature/report`. A week of commits seems gone.
> 
> **Do this:** `git reflog`, find the last commit of that work, `git branch feature/report <id>`.
> 
> **Not that:** Re-cloning the repository. The new clone has no reflog, so you lose the easiest way back.

**Say:** "reflog records where HEAD and branches pointed locally. After a wrong hard reset or a deleted branch I find the old commit there and create a branch on it."

**Real-life example:** the recycle bin: things stay for a while, not forever.

## 5.6 git clean

Removes **untracked** files.

```bash
git clean -n      # preview only
git clean -fd     # delete untracked files and folders
git clean -fdx    # also ignored files, such as .env and node_modules
```

> **At work: strange build errors**
> 
> **Situation.** Old generated files confuse the build.
> 
> **Do this:** `git clean -n` first, read the list, then `git clean -fd`.
> 
> **Not that:** `git clean -fdx` straight away. It deletes your local `.env`, and Git cannot bring it back.

**Say:** "clean deletes untracked files permanently, so I always run it with `-n` first."

**Real-life example:** checking the bag before throwing out the rubbish.

## 5.7 Reset, revert, restore, checkout

| Command | Works on | Main use |
|---|---|---|
| `restore` | Files | Discard or unstage edits |
| `reset` | Branch pointer | Undo local commits |
| `revert` | A commit | Undo shared commits safely |
| `switch` | HEAD | Change branch |
| `checkout` | HEAD or files | Older command for both jobs |

> **At work: the reviewer says "undo your change in config.js"**
> 
> **Situation.** The pull request has 6 commits and only `config.js` must go back.
> 
> **Do this:** `git restore --source=origin/main --staged --worktree config.js`, commit, push. Run `git fetch` first. If `main` changed the file after you branched, use `$(git merge-base origin/main HEAD)` as the source.
> 
> **Not that:** Resetting the whole branch. You would lose the other five good changes.

**Say:** "Restore is for files, reset is for my local branch, revert is for shared history."

**Real-life example:** erase a word, go back a page, or print a correction.

## 5.8 A secret was pushed

### Order matters

1. **Revoke or rotate the key now.** Treat it as stolen; bots scan public repositories.
2. Check the provider's logs for misuse and tell the lead or security team.
3. Remove it from the code, load it from an environment variable or secret manager, ignore `.env`.
4. If needed, rewrite history with `git filter-repo --sensitive-data-removal`, force push together with the team, and have everyone clone again.
5. Prevent it: GitHub push protection and a pre-commit secret scanner.

> **At work: AWS key on GitHub**
> 
> **Situation.** Asha pushed `.env` with a cloud key ten minutes ago.
> 
> **Do this:** Tell Meera immediately and disable the key. Clean the history afterwards.
> 
> **Not that:** Deleting the file in a new commit and staying silent. The key is still in the old commit, and also in clones, forks and cached pages.

**Say:** "First I rotate the secret, because removing it from Git does not make it secret again. Then I clean the code, consider a history rewrite with the team, and add secret scanning."

**Real-life example:** you lost your house key in the street. Change the lock; do not just search for the key.

## 5.9 Test yourself

1. Which reset mode keeps changes staged? — `--soft`.
2. A bad commit is on shared `main`. Reset or revert? — Revert.
3. You ran `reset --hard` with uncommitted, never-staged edits. Can the reflog help? — No, it tracks commits only.
4. What is the first step after pushing a password? — Change the password.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Complete Git and GitHub Tutorial](https://youtu.be/apGV9Kg7ics) by Kunal Kushwaha, [Git and GitHub for Beginners](https://youtu.be/RGOj5yH7evk) by Gwen Faraday, freeCodeCamp.org, [Git & GitHub Crash Course](https://youtu.be/mAFoROnOfHs) by Sumit Saha, freeCodeCamp.org, and [Git Click Forever](https://www.youtube.com/watch?v=PlG2avF6nK8) by Zachary Huang, with corrections and additions.

</div>
