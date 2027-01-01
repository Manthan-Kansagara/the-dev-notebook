---
title: "Production Incidents, Step by Step"
description: "Production Incidents, Step by Step: a chapter of the Linux handbook."
head: [{"tag":"title","content":"Production Incidents, Step by Step | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"15. Production Incidents, Step by Step","order":15}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

:::caution[Good to know]{icon="add-document"}
This chapter joins all commands into the situations you will meet at work, and in scenario interviews.
:::

## 15.1 The method

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 15.1 The method" style="--w:905px"><svg id="d27bd92110bea" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 905.15625px;" viewBox="0 0 905.15625 67" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d27bd92110bea{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d27bd92110bea .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d27bd92110bea .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d27bd92110bea .error-icon{fill:var(--d-fill-3);}#d27bd92110bea .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d27bd92110bea .edge-thickness-normal{stroke-width:1px;}#d27bd92110bea .edge-thickness-thick{stroke-width:3.5px;}#d27bd92110bea .edge-pattern-solid{stroke-dasharray:0;}#d27bd92110bea .edge-thickness-invisible{stroke-width:0;fill:none;}#d27bd92110bea .edge-pattern-dashed{stroke-dasharray:3;}#d27bd92110bea .edge-pattern-dotted{stroke-dasharray:2;}#d27bd92110bea .marker{fill:var(--d-line);stroke:var(--d-line);}#d27bd92110bea .marker.cross{stroke:var(--d-line);}#d27bd92110bea svg{font-family:Inter Variable;font-size:14px;}#d27bd92110bea p{margin:0;}#d27bd92110bea .label{font-family:Inter Variable;color:var(--d-text);}#d27bd92110bea .cluster-label text{fill:var(--d-text);}#d27bd92110bea .cluster-label span{color:var(--d-text);}#d27bd92110bea .cluster-label span p{background-color:transparent;}#d27bd92110bea .label text,#d27bd92110bea span{fill:var(--d-text);color:var(--d-text);}#d27bd92110bea .node rect,#d27bd92110bea .node circle,#d27bd92110bea .node ellipse,#d27bd92110bea .node polygon,#d27bd92110bea .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d27bd92110bea .rough-node .label text,#d27bd92110bea .node .label text,#d27bd92110bea .image-shape .label,#d27bd92110bea .icon-shape .label{text-anchor:middle;}#d27bd92110bea .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d27bd92110bea .rough-node .label,#d27bd92110bea .node .label,#d27bd92110bea .image-shape .label,#d27bd92110bea .icon-shape .label{text-align:center;}#d27bd92110bea .node.clickable{cursor:pointer;}#d27bd92110bea .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d27bd92110bea .arrowheadPath{fill:#0b0b0b;}#d27bd92110bea .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d27bd92110bea .flowchart-link{stroke:var(--d-line);fill:none;}#d27bd92110bea .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d27bd92110bea .edgeLabel p{background-color:var(--d-fill-3);}#d27bd92110bea .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d27bd92110bea .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d27bd92110bea .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d27bd92110bea .cluster text{fill:var(--d-text);}#d27bd92110bea .cluster span{color:var(--d-text);}#d27bd92110bea .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d27bd92110bea .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d27bd92110bea div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d27bd92110bea .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d27bd92110bea rect.text{fill:none;stroke-width:0;}#d27bd92110bea .icon-shape,#d27bd92110bea .image-shape{background-color:var(--d-fill-3);text-align:center;}#d27bd92110bea .icon-shape p,#d27bd92110bea .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d27bd92110bea .icon-shape .label rect,#d27bd92110bea .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d27bd92110bea .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d27bd92110bea .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d27bd92110bea .node .neo-node{stroke:var(--d-border);}#d27bd92110bea [data-look="neo"].node rect,#d27bd92110bea [data-look="neo"].cluster rect,#d27bd92110bea [data-look="neo"].node polygon{stroke:url(#d27bd92110bea-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d27bd92110bea [data-look="neo"].swimlane.cluster rect{filter:none;}#d27bd92110bea [data-look="neo"].node path{stroke:url(#d27bd92110bea-gradient);stroke-width:1px;}#d27bd92110bea [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d27bd92110bea [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d27bd92110bea [data-look="neo"].node circle{stroke:url(#d27bd92110bea-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d27bd92110bea [data-look="neo"].node circle .state-start{fill:#000000;}#d27bd92110bea [data-look="neo"].icon-shape .icon{fill:url(#d27bd92110bea-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d27bd92110bea [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d27bd92110bea-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d27bd92110bea :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d27bd92110bea_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d27bd92110bea_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d27bd92110bea_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d27bd92110bea_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d27bd92110bea_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d27bd92110bea_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d27bd92110bea_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d27bd92110bea_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d27bd92110bea_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d27bd92110bea_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d27bd92110bea_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d27bd92110bea_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M113.172,33.5L117.339,33.5C121.505,33.5,129.839,33.5,137.505,33.5C145.172,33.5,152.172,33.5,155.672,33.5L159.172,33.5" id="d27bd92110bea-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTEzLjE3MTg3NSwieSI6MzMuNX0seyJ4IjoxMzguMTcxODc1LCJ5IjozMy41fSx7IngiOjE2My4xNzE4NzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d27bd92110bea_flowchart-v2-pointEnd)"></path><path d="M281.953,33.5L286.12,33.5C290.286,33.5,298.62,33.5,306.286,33.5C313.953,33.5,320.953,33.5,324.453,33.5L327.953,33.5" id="d27bd92110bea-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MjgxLjk1MzEyNSwieSI6MzMuNX0seyJ4IjozMDYuOTUzMTI1LCJ5IjozMy41fSx7IngiOjMzMS45NTMxMjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d27bd92110bea_flowchart-v2-pointEnd)"></path><path d="M424.344,33.5L428.51,33.5C432.677,33.5,441.01,33.5,448.677,33.5C456.344,33.5,463.344,33.5,466.844,33.5L470.344,33.5" id="d27bd92110bea-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6NDI0LjM0Mzc1LCJ5IjozMy41fSx7IngiOjQ0OS4zNDM3NSwieSI6MzMuNX0seyJ4Ijo0NzQuMzQzNzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d27bd92110bea_flowchart-v2-pointEnd)"></path><path d="M584.75,33.5L588.917,33.5C593.083,33.5,601.417,33.5,609.083,33.5C616.75,33.5,623.75,33.5,627.25,33.5L630.75,33.5" id="d27bd92110bea-L_D_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_E_0" data-points="W3sieCI6NTg0Ljc1LCJ5IjozMy41fSx7IngiOjYwOS43NSwieSI6MzMuNX0seyJ4Ijo2MzQuNzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d27bd92110bea_flowchart-v2-pointEnd)"></path><path d="M736.672,33.5L740.839,33.5C745.005,33.5,753.339,33.5,761.005,33.5C768.672,33.5,775.672,33.5,779.172,33.5L782.672,33.5" id="d27bd92110bea-L_E_F_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_E_F_0" data-points="W3sieCI6NzM2LjY3MTg3NSwieSI6MzMuNX0seyJ4Ijo3NjEuNjcxODc1LCJ5IjozMy41fSx7IngiOjc4Ni42NzE4NzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d27bd92110bea_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_D_E_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_E_F_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d27bd92110bea-flowchart-A-0" data-look="classic" transform="translate(60.5859375, 33.5)"><rect class="basic label-container" style="" x="-52.5859375" y="-25.5" width="105.171875" height="51"></rect><g class="label" style="" transform="translate(-22.5859375, -10.5)"><rect></rect><foreignObject width="45.171875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Impact</p></span></div></foreignObject></g></g><g class="node default" id="d27bd92110bea-flowchart-B-1" data-look="classic" transform="translate(222.5625, 33.5)"><rect class="basic label-container" style="" x="-59.390625" y="-25.5" width="118.78125" height="51"></rect><g class="label" style="" transform="translate(-29.390625, -10.5)"><rect></rect><foreignObject width="58.78125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Changes</p></span></div></foreignObject></g></g><g class="node default" id="d27bd92110bea-flowchart-C-2" data-look="classic" transform="translate(378.1484375, 33.5)"><rect class="basic label-container" style="" x="-46.1953125" y="-25.5" width="92.390625" height="51"></rect><g class="label" style="" transform="translate(-16.1953125, -10.5)"><rect></rect><foreignObject width="32.390625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Look</p></span></div></foreignObject></g></g><g class="node default" id="d27bd92110bea-flowchart-D-3" data-look="classic" transform="translate(529.546875, 33.5)"><rect class="basic label-container" style="" x="-55.203125" y="-25.5" width="110.40625" height="51"></rect><g class="label" style="" transform="translate(-25.203125, -10.5)"><rect></rect><foreignObject width="50.40625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Restore</p></span></div></foreignObject></g></g><g class="node default" id="d27bd92110bea-flowchart-E-4" data-look="classic" transform="translate(685.7109375, 33.5)"><rect class="basic label-container" style="" x="-50.9609375" y="-25.5" width="101.921875" height="51"></rect><g class="label" style="" transform="translate(-20.9609375, -10.5)"><rect></rect><foreignObject width="41.921875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Cause</p></span></div></foreignObject></g></g><g class="node default" id="d27bd92110bea-flowchart-F-5" data-look="classic" transform="translate(841.9140625, 33.5)"><rect class="basic label-container" style="" x="-55.2421875" y="-25.5" width="110.484375" height="51"></rect><g class="label" style="" transform="translate(-25.2421875, -10.5)"><rect></rect><foreignObject width="50.484375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Prevent</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d27bd92110bea-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d27bd92110bea-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d27bd92110bea-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

**Impact:** who, since when? **Changes:** what was released or edited? **Look:** read-only commands. **Restore:** roll back or restart. **Cause:** when customers are served again. **Prevent:** alert, test, notes.

**The first 60 seconds on a server** (nothing here changes anything):

```bash
hostname; uptime                 # right server? load? rebooted?
systemctl --failed               # broken services
df -h; df -i                     # space, inodes
free -h                          # available memory
top -b -n 1 | head -n 15         # who uses the CPU
sudo ss -ltnp                    # expected ports listening?
journalctl -p err -b -n 30 --no-pager
sudo dmesg -T | tail -n 20       # kernel: disk, OOM
```

| Do | Not this |
|---|---|
| Tell the team channel: "I am looking at it" | Work silently for 40 minutes |
| Save evidence before a restart | Restart first and lose the logs |
| One change at a time, written down | Five changes, and nobody knows which helped |
| Roll back when a release caused it | Debug live while customers wait |
| Blame the process | Blame the person |

**Say:** "First impact and recent changes, then read-only checks from the network inward. I restore service first, usually by rollback, and look for the root cause after. Then I add an alert or a test so it does not repeat."

**Real-life example:** a doctor stops the bleeding first and discusses the cause later.

## 15.2 "The website is down"

| Step | Command | If it fails |
|---|---|---|
| 1. DNS | `dig +short shopkart.example` | Record, expiry (`whois`) |
| 2. Port | `nc -zv -w 3 shopkart.example 443` | Timeout: firewall. Refused: Nginx |
| 3. HTTP | `curl -I https://shopkart.example` | 5xx: go on inside |
| 4. Nginx | `systemctl status nginx`, `nginx -t` | Config, certificate |
| 5. App | `curl -i localhost:3000/health` | `journalctl -u shop -n 100` |
| 6. Database | `nc -zv -w 3 db-01 5432` | Service, connections, disk |
| 7. Resources | `df -h`, `free -h`, `top` | Topics 3 to 5 |

> **At work:** The check in step 3 says `certificate has expired`.
> 
> **Do:** renew (`sudo certbot renew`), reload Nginx, and add an alert 14 days before expiry:
> 
> `echo | openssl s_client -connect shopkart.example:443 -servername shopkart.example 2>/dev/null | openssl x509 -noout -enddate`
> 
> **Not this:** tell customers to click "continue anyway".

**Say:** "I follow the request: DNS, port, HTTP status, web server, application, database, and stop at the first layer that fails. That is faster than guessing."

**Real-life example:** the light is off: bulb, switch, fuse, street. In this order.

## 15.3 "No space left on device"

1. `df -h`: which filesystem? `df -i`: or inodes?
2. `sudo du -xh --max-depth=1 /var | sort -h | tail`: go down into the biggest folder.
3. `sudo lsof +L1`: deleted files still open?
4. Free space **safely**: `journalctl --vacuum-size=500M`, `apt clean`, `docker system df` and then `docker image prune`, `truncate -s 0` on a huge debug log.
5. Fix the cause: logrotate, log level, larger volume, alert at 80%.

> **At work:** `/var/lib/docker` uses 60 GB.
> 
> **Do:** look with `docker system df`, then remove unused images.
> 
> **Not this:** `docker system prune -a --volumes`. It can delete a stopped database's data. And never delete files in `/var/lib/docker` or `/var/lib/postgresql` by hand.

**Say:** "df for the filesystem, du to go down, lsof for deleted open files, `df -i` for inodes. Then rotation and an alert, so it is not the same incident next month."

**Real-life example:** emptying one bin helps today; a weekly collection solves it.

## 15.4 "The server is slow"

| Finding | Likely cause | Next step |
|---|---|---|
| `us` high, one process | App or a runaway job | Profile, roll back, more servers |
| `wa` high, load high | Slow or overloaded disk | `iostat -xz 1`: `%util`, `await` |
| `si`/`so` active | Too little memory | Largest process, leak, limits |
| `st` high | Noisy neighbour, CPU credits used up | Other instance type |
| Everything idle, still slow | Waiting for something else | Database, external API, DNS: `curl -w` |

> **At work:** CPU is 20%, but checkout takes 8 seconds.
> 
> **Do:** measure with `curl -w`, then look at slow queries. The app waits; it does not calculate.
> 
> **Not this:** double the CPU. You pay more and it still takes 8 seconds.

**Say:** "I check the four resources: CPU, memory, disk, network. If none is busy, the process is waiting on a dependency, so I look at the database and external calls."

**Real-life example:** a cook who stands still is not slow. The vegetables have not arrived.

## 15.5 "It gets killed" (out of memory)

```bash
journalctl -k --since "1 hour ago" | grep -iE 'out of memory|oom'
systemctl status shop              # may say: Result: oom-kill
ps aux --sort=-%mem | head -n 5
systemd-cgtop -m                   # memory per service
```

Exit code **137** = 128 + 9: ended by SIGKILL, often (not always) the OOM killer. In Kubernetes you see `OOMKilled`.

> **At work:** The app restarts every six hours.
> 
> **Do:** draw its memory over time. A saw-tooth line is a leak: restart as first aid, set `MemoryMax=`, give the developers the graph and the time.
> 
> **Not this:** only add memory. The leak then needs twelve hours instead of six.

**Say:** "When memory runs out the kernel kills a process with a high score, usually the largest. I confirm it in the kernel log, then decide whether it is a leak, a wrong limit or real growth."

**Real-life example:** a lift with too many people: someone must get out, normally the one with the biggest luggage.

## 15.6 "Someone may have broken in"

| Look | Command |
|---|---|
| Logins | `last -a`, `sudo lastb \| head`, `/var/log/auth.log` |
| Unknown processes, network | `ps aux --sort=-%cpu`, `sudo ss -tnp` |
| Ways to stay | All crontabs, `systemctl list-timers`, `~/.ssh/authorized_keys` |
| Changed files | `sudo find /etc /usr/bin -mtime -2 -type f` |

> **At work:** An unknown process uses 400% CPU and talks to a foreign IP: a crypto miner.
> 
> **Do:** inform the security team, isolate the server (security group), take a snapshot, change **all** secrets it had, and build a **new** server from a clean image.
> 
> **Not this:** kill the process, delete the file and continue. You do not know what else was changed. And do not reboot first; evidence in memory is lost.

**Say:** "Isolate, preserve evidence, inform, rotate credentials, rebuild from a trusted image, and close the entry point. I do not trust a compromised machine after cleaning it."

**Real-life example:** after a burglary you call the police before tidying up, and you change the locks.

## 15.7 More situations in one table

| Situation | First command | Usual cause, right action |
|---|---|---|
| Works by hand, not in cron | `env -i PATH=/usr/bin:/bin /bin/sh -c '...'` | `PATH`; absolute paths |
| Service does not start | `systemctl status x`, `journalctl -u x` | Config, port in use, permissions |
| `Permission denied` as root | `lsattr`, `findmnt`, `journalctl \| grep -i denied` | Immutable flag, read-only mount, SELinux or AppArmor |
| Read-only filesystem suddenly | `dmesg -T` | Disk error: back up, replace the disk |
| `Too many open files` | `cat /proc/PID/limits` | Leak, or `LimitNOFILE` |
| Token or TLS errors on one host | `timedatectl` | Clock is wrong |
| `apt` lock is held | `ps aux \| grep -i apt` | Automatic update is running: wait; do not delete the lock |
| Config change without effect | `systemctl show x -p FragmentPath` | Wrong file, or no reload |
| Different result on two servers | `diff <(ssh a cmd) <(ssh b cmd)` | Drift; automate the config |
| Deleted a file by mistake | Backup, snapshot | Restore; if a process has it open: `/proc/PID/fd/N` |

> **At work:** A process still has the file open that somebody just deleted.
> 
> **Do:** do **not** stop the process. `sudo ls -l /proc/PID/fd | grep deleted`, then `sudo cp /proc/PID/fd/N /safe/place`.
> 
> **Not this:** restart the service. The last copy disappears.

**Say:** "The error message, the service log and one comparison with a healthy server solve most cases. I say what I would check first and why, even if I do not know the answer."

**Real-life example:** an experienced mechanic listens to the engine before opening it.

## 15.8 After the incident

A short **blameless post-mortem**: time line, impact, root cause, what helped, what to change, who does it until when.

> **At work:** An engineer deleted the wrong folder in production.
> 
> **Do:** ask why the system allowed it: shared root shell, same prompt colour as staging, no confirmation, no tested backup. Fix those.
> 
> **Not this:** "be more careful next time".

**Say:** "For a story I use: situation, what I checked, what I did, result, what I changed so it cannot repeat. And I say honestly what I would do differently."

**Real-life example:** aviation became safe because every accident changed a rule, not only a pilot.

## 15.9 Test yourself

1. First two questions in an incident? — What is the impact, what changed?
2. Exit code 137? — SIGKILL, often out of memory.
3. Everything idle but slow? — Waiting for a dependency.
4. Hacked server: clean or rebuild? — Rebuild.
5. Before restarting a broken service? — Save the evidence.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
