---
title: "Concurrency Control Protocols"
description: "Many people may read together; only one may write, alone."
head: [{"tag":"title","content":"Concurrency Control Protocols | DBMS notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"11. Concurrency Control Protocols","order":11}
---

<nav class="doc-tabs" aria-label="DBMS documents" data-pagefind-ignore><a href="/dbms/handbook/" aria-current="true">Handbook</a><a href="/dbms/interview/">Interview</a><a href="/dbms/visual/">Visual guide</a><a href="/dbms/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, MySQL 8.4 and Oracle PL/SQL</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/DBMS_Learning_Handbook.pdf">Handbook PDF</a></p>

## 11.1 Shared and exclusive locks

:::tip[In simple words]
Many people may read together; only one may write, alone.
:::

| Lock | Symbol | Allows |
|---|---|---|
| Shared | S | read |
| Exclusive | X | read and write |

| Held \ Requested | S | X |
|---|---|---|
| **S** | grant | wait |
| **X** | wait | wait |

```text
S(A); R(A); U(A)
X(B); R(B); W(B); U(B)
```

**Say:** "Shared locks are compatible with each other; an exclusive lock is compatible with nothing."

**Real-life example:** a shared document: many viewers, one editor.

## 11.2 Problems with simple S/X locking

Locking and unlocking freely is **not enough**:

| Problem | Why |
|---|---|
| Not serializable | Unlocking early lets another transaction slip in between |
| Irrecoverable | Uncommitted data becomes visible after unlock |
| Deadlock | T1 holds A wants B; T2 holds B wants A |
| Starvation | A stream of readers keeps a writer waiting forever |

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 11.2 Problems with simple S/X locking" style="--w:289px"><svg id="d6ee5befdabb4" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 288.828125px;" viewBox="0 0 288.828125 77.99618530273438" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d6ee5befdabb4{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d6ee5befdabb4 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d6ee5befdabb4 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d6ee5befdabb4 .error-icon{fill:var(--d-fill-3);}#d6ee5befdabb4 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d6ee5befdabb4 .edge-thickness-normal{stroke-width:1px;}#d6ee5befdabb4 .edge-thickness-thick{stroke-width:3.5px;}#d6ee5befdabb4 .edge-pattern-solid{stroke-dasharray:0;}#d6ee5befdabb4 .edge-thickness-invisible{stroke-width:0;fill:none;}#d6ee5befdabb4 .edge-pattern-dashed{stroke-dasharray:3;}#d6ee5befdabb4 .edge-pattern-dotted{stroke-dasharray:2;}#d6ee5befdabb4 .marker{fill:var(--d-line);stroke:var(--d-line);}#d6ee5befdabb4 .marker.cross{stroke:var(--d-line);}#d6ee5befdabb4 svg{font-family:Inter Variable;font-size:14px;}#d6ee5befdabb4 p{margin:0;}#d6ee5befdabb4 .label{font-family:Inter Variable;color:var(--d-text);}#d6ee5befdabb4 .cluster-label text{fill:var(--d-text);}#d6ee5befdabb4 .cluster-label span{color:var(--d-text);}#d6ee5befdabb4 .cluster-label span p{background-color:transparent;}#d6ee5befdabb4 .label text,#d6ee5befdabb4 span{fill:var(--d-text);color:var(--d-text);}#d6ee5befdabb4 .node rect,#d6ee5befdabb4 .node circle,#d6ee5befdabb4 .node ellipse,#d6ee5befdabb4 .node polygon,#d6ee5befdabb4 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d6ee5befdabb4 .rough-node .label text,#d6ee5befdabb4 .node .label text,#d6ee5befdabb4 .image-shape .label,#d6ee5befdabb4 .icon-shape .label{text-anchor:middle;}#d6ee5befdabb4 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d6ee5befdabb4 .rough-node .label,#d6ee5befdabb4 .node .label,#d6ee5befdabb4 .image-shape .label,#d6ee5befdabb4 .icon-shape .label{text-align:center;}#d6ee5befdabb4 .node.clickable{cursor:pointer;}#d6ee5befdabb4 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d6ee5befdabb4 .arrowheadPath{fill:#0b0b0b;}#d6ee5befdabb4 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d6ee5befdabb4 .flowchart-link{stroke:var(--d-line);fill:none;}#d6ee5befdabb4 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d6ee5befdabb4 .edgeLabel p{background-color:var(--d-fill-3);}#d6ee5befdabb4 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d6ee5befdabb4 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d6ee5befdabb4 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d6ee5befdabb4 .cluster text{fill:var(--d-text);}#d6ee5befdabb4 .cluster span{color:var(--d-text);}#d6ee5befdabb4 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d6ee5befdabb4 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d6ee5befdabb4 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d6ee5befdabb4 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d6ee5befdabb4 rect.text{fill:none;stroke-width:0;}#d6ee5befdabb4 .icon-shape,#d6ee5befdabb4 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d6ee5befdabb4 .icon-shape p,#d6ee5befdabb4 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d6ee5befdabb4 .icon-shape .label rect,#d6ee5befdabb4 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d6ee5befdabb4 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d6ee5befdabb4 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d6ee5befdabb4 .node .neo-node{stroke:var(--d-border);}#d6ee5befdabb4 [data-look="neo"].node rect,#d6ee5befdabb4 [data-look="neo"].cluster rect,#d6ee5befdabb4 [data-look="neo"].node polygon{stroke:url(#d6ee5befdabb4-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6ee5befdabb4 [data-look="neo"].swimlane.cluster rect{filter:none;}#d6ee5befdabb4 [data-look="neo"].node path{stroke:url(#d6ee5befdabb4-gradient);stroke-width:1px;}#d6ee5befdabb4 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6ee5befdabb4 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d6ee5befdabb4 [data-look="neo"].node circle{stroke:url(#d6ee5befdabb4-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6ee5befdabb4 [data-look="neo"].node circle .state-start{fill:#000000;}#d6ee5befdabb4 [data-look="neo"].icon-shape .icon{fill:url(#d6ee5befdabb4-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6ee5befdabb4 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d6ee5befdabb4-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6ee5befdabb4 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d6ee5befdabb4_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d6ee5befdabb4_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d6ee5befdabb4_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d6ee5befdabb4_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d6ee5befdabb4_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6ee5befdabb4_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6ee5befdabb4_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6ee5befdabb4_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6ee5befdabb4_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d6ee5befdabb4_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d6ee5befdabb4_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d6ee5befdabb4_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M82.734,31.153L92.777,29.044C102.82,26.936,122.906,22.718,142.339,22.552C161.772,22.387,180.553,26.274,189.943,28.218L199.333,30.161" id="d6ee5befdabb4-L_T1_T2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_T1_T2_0" data-points="W3sieCI6ODIuNzM0Mzc1LCJ5IjozMS4xNTMzNjkwNzgxMDQ5OTR9LHsieCI6MTQyLjk5MjE4NzUsInkiOjE4LjV9LHsieCI6MjAzLjI1LCJ5IjozMC45NzE3MjI2NjkxOTA3MjZ9XQ==" data-look="classic" marker-end="url(#d6ee5befdabb4_flowchart-v2-pointEnd)"></path><path d="M203.25,47.028L193.207,49.107C183.164,51.186,163.078,55.343,143.645,55.449C124.211,55.556,105.43,51.612,96.04,49.641L86.649,47.669" id="d6ee5befdabb4-L_T2_T1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_T2_T1_0" data-points="W3sieCI6MjAzLjI1LCJ5Ijo0Ny4wMjgyNzczMzA4MDkyNzR9LHsieCI6MTQyLjk5MjE4NzUsInkiOjU5LjV9LHsieCI6ODIuNzM0Mzc1LCJ5Ijo0Ni44NDY2MzA5MjE4OTUwMDZ9XQ==" data-look="classic" marker-end="url(#d6ee5befdabb4_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(142.9921875, 18.5)"><g class="label" data-id="L_T1_T2_0" transform="translate(-35.0078125, -10.5)"><foreignObject width="70.015625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>waits for B</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(142.97405, 59.49619)"><g class="label" data-id="L_T2_T1_0" transform="translate(-35.2578125, -10.5)"><foreignObject width="70.515625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>waits for A</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d6ee5befdabb4-flowchart-T1-0" data-look="classic" transform="translate(45.3671875, 39)"><rect class="basic label-container" style="" x="-37.3671875" y="-25.5" width="74.734375" height="51"></rect><g class="label" style="" transform="translate(-7.3671875, -10.5)"><rect></rect><foreignObject width="14.734375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>T1</p></span></div></foreignObject></g></g><g class="node default" id="d6ee5befdabb4-flowchart-T2-1" data-look="classic" transform="translate(242.0390625, 39)"><rect class="basic label-container" style="" x="-38.7890625" y="-25.5" width="77.578125" height="51"></rect><g class="label" style="" transform="translate(-8.7890625, -10.5)"><rect></rect><foreignObject width="17.578125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>T2</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d6ee5befdabb4-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d6ee5befdabb4-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d6ee5befdabb4-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

**Say:** "Locks alone do not give serializability; the protocol for when to release them matters."

**Real-life example:** you put the account book down between reading and writing, and a colleague changes it meanwhile.

## 11.3 Two-phase locking (2PL)

**Rule:** A transaction has a **growing phase** (only acquires, may upgrade S → X) and a **shrinking phase** (only releases, may downgrade). After the first release, no new lock.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 11.3 Two-phase locking (2PL)" style="--w:269px"><svg id="d473c41d47112" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 268.9375px;" viewBox="0 0 268.9375 290" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d473c41d47112{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d473c41d47112 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d473c41d47112 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d473c41d47112 .error-icon{fill:var(--d-fill-3);}#d473c41d47112 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d473c41d47112 .edge-thickness-normal{stroke-width:1px;}#d473c41d47112 .edge-thickness-thick{stroke-width:3.5px;}#d473c41d47112 .edge-pattern-solid{stroke-dasharray:0;}#d473c41d47112 .edge-thickness-invisible{stroke-width:0;fill:none;}#d473c41d47112 .edge-pattern-dashed{stroke-dasharray:3;}#d473c41d47112 .edge-pattern-dotted{stroke-dasharray:2;}#d473c41d47112 .marker{fill:var(--d-line);stroke:var(--d-line);}#d473c41d47112 .marker.cross{stroke:var(--d-line);}#d473c41d47112 svg{font-family:Inter Variable;font-size:14px;}#d473c41d47112 p{margin:0;}#d473c41d47112 .label{font-family:Inter Variable;color:var(--d-text);}#d473c41d47112 .cluster-label text{fill:var(--d-text);}#d473c41d47112 .cluster-label span{color:var(--d-text);}#d473c41d47112 .cluster-label span p{background-color:transparent;}#d473c41d47112 .label text,#d473c41d47112 span{fill:var(--d-text);color:var(--d-text);}#d473c41d47112 .node rect,#d473c41d47112 .node circle,#d473c41d47112 .node ellipse,#d473c41d47112 .node polygon,#d473c41d47112 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d473c41d47112 .rough-node .label text,#d473c41d47112 .node .label text,#d473c41d47112 .image-shape .label,#d473c41d47112 .icon-shape .label{text-anchor:middle;}#d473c41d47112 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d473c41d47112 .rough-node .label,#d473c41d47112 .node .label,#d473c41d47112 .image-shape .label,#d473c41d47112 .icon-shape .label{text-align:center;}#d473c41d47112 .node.clickable{cursor:pointer;}#d473c41d47112 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d473c41d47112 .arrowheadPath{fill:#0b0b0b;}#d473c41d47112 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d473c41d47112 .flowchart-link{stroke:var(--d-line);fill:none;}#d473c41d47112 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d473c41d47112 .edgeLabel p{background-color:var(--d-fill-3);}#d473c41d47112 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d473c41d47112 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d473c41d47112 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d473c41d47112 .cluster text{fill:var(--d-text);}#d473c41d47112 .cluster span{color:var(--d-text);}#d473c41d47112 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d473c41d47112 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d473c41d47112 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d473c41d47112 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d473c41d47112 rect.text{fill:none;stroke-width:0;}#d473c41d47112 .icon-shape,#d473c41d47112 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d473c41d47112 .icon-shape p,#d473c41d47112 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d473c41d47112 .icon-shape .label rect,#d473c41d47112 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d473c41d47112 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d473c41d47112 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d473c41d47112 .node .neo-node{stroke:var(--d-border);}#d473c41d47112 [data-look="neo"].node rect,#d473c41d47112 [data-look="neo"].cluster rect,#d473c41d47112 [data-look="neo"].node polygon{stroke:url(#d473c41d47112-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d473c41d47112 [data-look="neo"].swimlane.cluster rect{filter:none;}#d473c41d47112 [data-look="neo"].node path{stroke:url(#d473c41d47112-gradient);stroke-width:1px;}#d473c41d47112 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d473c41d47112 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d473c41d47112 [data-look="neo"].node circle{stroke:url(#d473c41d47112-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d473c41d47112 [data-look="neo"].node circle .state-start{fill:#000000;}#d473c41d47112 [data-look="neo"].icon-shape .icon{fill:url(#d473c41d47112-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d473c41d47112 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d473c41d47112-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d473c41d47112 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d473c41d47112_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d473c41d47112_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d473c41d47112_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d473c41d47112_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d473c41d47112_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d473c41d47112_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d473c41d47112_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d473c41d47112_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d473c41d47112_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d473c41d47112_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d473c41d47112_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d473c41d47112_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M134.469,59L134.469,63.167C134.469,67.333,134.469,75.667,134.469,83.333C134.469,91,134.469,98,134.469,101.5L134.469,105" id="d473c41d47112-L_G_L_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_G_L_0" data-points="W3sieCI6MTM0LjQ2ODc1LCJ5Ijo1OX0seyJ4IjoxMzQuNDY4NzUsInkiOjg0fSx7IngiOjEzNC40Njg3NSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#d473c41d47112_flowchart-v2-pointEnd)"></path><path d="M134.469,181L134.469,185.167C134.469,189.333,134.469,197.667,134.469,205.333C134.469,213,134.469,220,134.469,223.5L134.469,227" id="d473c41d47112-L_L_S_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_L_S_0" data-points="W3sieCI6MTM0LjQ2ODc1LCJ5IjoxODF9LHsieCI6MTM0LjQ2ODc1LCJ5IjoyMDZ9LHsieCI6MTM0LjQ2ODc1LCJ5IjoyMzF9XQ==" data-look="classic" marker-end="url(#d473c41d47112_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_G_L_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_L_S_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d473c41d47112-flowchart-G-0" data-look="classic" transform="translate(134.46875, 33.5)"><rect class="basic label-container" style="" x="-106.453125" y="-25.5" width="212.90625" height="51"></rect><g class="label" style="" transform="translate(-76.453125, -10.5)"><rect></rect><foreignObject width="152.90625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Growing: lock A, lock B</p></span></div></foreignObject></g></g><g class="node default" id="d473c41d47112-flowchart-L-1" data-look="classic" transform="translate(134.46875, 145)"><rect class="basic label-container" style="" x="-82.546875" y="-36" width="165.09375" height="72"></rect><g class="label" style="" transform="translate(-52.546875, -21)"><rect></rect><foreignObject width="105.09375" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Lock point<br>(last lock taken)</p></span></div></foreignObject></g></g><g class="node default" id="d473c41d47112-flowchart-S-2" data-look="classic" transform="translate(134.46875, 256.5)"><rect class="basic label-container" style="" x="-126.46875" y="-25.5" width="252.9375" height="51"></rect><g class="label" style="" transform="translate(-96.46875, -10.5)"><rect></rect><foreignObject width="192.9375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Shrinking: unlock A, unlock B</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d473c41d47112-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d473c41d47112-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d473c41d47112-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

**Result:** always conflict serializable, in order of lock points.

**Say:** "2PL has a growing and a shrinking phase; no lock is taken after the first unlock. It guarantees conflict serializability."

**Real-life example:** a chef gathers all ingredients before putting any back.

## 11.4 Drawbacks of basic 2PL

- cascading rollback possible,
- irrecoverable schedules possible,
- deadlock possible,
- starvation possible,
- less concurrency.

**Say:** "Basic 2PL gives serializability but not recoverability or freedom from deadlock."

**Real-life example:** two clerks each hold one file the other needs and both wait.

## 11.5 Strict, rigorous and conservative 2PL

| Variant | Rule | Cascadeless | Deadlock-free |
|---|---|---|---|
| Basic | two phases | no | no |
| **Strict** | keep **X** locks until commit/abort | yes | no |
| **Rigorous** | keep **all** locks until commit/abort | yes | no |
| **Conservative (static)** | take **all** locks before starting | no | **yes** |

Conservative 2PL is rarely practical: you must know every item in advance.

**Say:** "Strict 2PL holds write locks to commit, which is what gives recoverable, cascadeless behaviour. Conservative 2PL avoids deadlock by locking everything up front."

**Real-life example:** reserving every meeting room you might need before the day starts: no deadlock, much waste.

## 11.6 Deadlock handling (added; asked very often)

| Method | How |
|---|---|
| Prevention | Order resources; Wait-Die or Wound-Wait using timestamps |
| Avoidance | Grant only if the system stays safe |
| Detection | Build a wait-for graph, find a cycle, abort a victim |
| Timeout | Abort after waiting too long |

| Older requests an item held by younger | Younger requests from older |
|---|---|
| Wait-Die: **waits** | Wait-Die: younger **dies** |
| Wound-Wait: older **wounds** (aborts) the younger | Wound-Wait: younger **waits** |

PostgreSQL and MySQL detect deadlocks and abort one transaction.

**Say:** "In applications I lock rows in a consistent order, keep transactions short, and retry the one that is chosen as deadlock victim."

**Real-life example:** in transfers, always lock the smaller account id first: A→B and B→A can no longer deadlock.

## 11.7 Basic timestamp ordering

:::tip[In simple words]
Everyone gets a token number; the database behaves as if they ran in token order. Whoever arrives "too late" restarts.
:::

Each transaction `T` has `TS(T)`. Each item `A` keeps `RTS(A)` (youngest reader) and `WTS(A)` (youngest writer).

### Read(A) by T

- if `TS(T) < WTS(A)`: **rollback** T (a younger one already overwrote),
- else read, `RTS(A) = max(RTS(A), TS(T))`.

### Write(A) by T

- if `TS(T) < RTS(A)` or `TS(T) < WTS(A)`: **rollback** T,
- else write, `WTS(A) = TS(T)`.

**Thomas write rule:** if `TS(T) < WTS(A)` but not less than `RTS(A)`, just **ignore** that obsolete write.

| Property | Timestamp ordering |
|---|---|
| Serializable | yes, in timestamp order |
| Deadlock | none (no waiting) |
| Starvation | possible (repeated restarts) |
| Recoverable | not guaranteed |

**Say:** "Timestamp ordering fixes the serial order in advance. A conflicting operation that arrives too late aborts its transaction. It is deadlock-free but can starve."

**Real-life example:** an online form that says "this record changed since you opened it, reload".

## 11.8 Solving timestamp questions (lecture 106)

`TS(T1)=10, TS(T2)=20, TS(T3)=30`, all `RTS, WTS` start at 0. Schedule: `R1(A) R2(A) W3(A) W2(A) R1(A)`

| Step | Check | Result | RTS | WTS |
|---|---|---|---|---|
| R1(A) | 10 ≥ WTS 0 | ok | 10 | 0 |
| R2(A) | 20 ≥ 0 | ok | 20 | 0 |
| W3(A) | 30 ≥ RTS 20, ≥ WTS 0 | ok | 20 | 30 |
| W2(A) | 20 < WTS 30 | **rollback T2** (Thomas: ignore) | 20 | 30 |
| R1(A) | 10 < WTS 30 | **rollback T1** | 20 | 30 |

**Say:** "I make a table of RTS and WTS per item and apply the two rules to each operation."

**Real-life example:** a late answer sheet submitted after results are declared is rejected.

## 11.9 Optimistic vs pessimistic control (added)

| Pessimistic | Optimistic |
|---|---|
| Lock first | Work freely, validate at commit |
| Good when conflicts are frequent | Good when conflicts are rare |
| `SELECT ... FOR UPDATE` | version column |

```sql
UPDATE product SET price = 120, version = version + 1
WHERE id = 7 AND version = 3;   -- 0 rows updated means someone else won
```

**Say:** "For a web form edited by humans I use optimistic locking with a version column, because holding a database lock while a user thinks is not acceptable."

**Real-life example:** two admins editing the same product: the second is told to reload.

## 11.10 Quick revision

| Protocol | Serializable | Deadlock-free | Cascadeless |
|---|---|---|---|
| S/X only | no | no | no |
| 2PL | yes | no | no |
| Strict / rigorous 2PL | yes | no | yes |
| Conservative 2PL | yes | yes | no |
| Timestamp ordering | yes | yes | no |

## 11.11 Test yourself

1. Can S lock be granted while another holds S? — Yes.
2. A transaction unlocks A then locks B. Is it 2PL? — No.
3. Which protocol is deadlock-free but may starve? — Timestamp ordering.
4. Wait-Die: older wants a lock held by younger. — Older waits.

*Sources: 100-106*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [DBMS playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y) by Gate Smashers, with corrections and additions.

</div>
