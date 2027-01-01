---
title: "Shell, Redirection and Environment"
description: "A pipe | gives the output of one program to the next. Small tools, joined."
head: [{"tag":"title","content":"Shell, Redirection and Environment | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"4. Shell, Redirection and Environment","order":4}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

## 4.1 Redirection: stdin, stdout, stderr

Every program starts with three streams:

| Number | Name | Default |
|---|---|---|
| 0 | stdin | Keyboard |
| 1 | stdout | Screen (results) |
| 2 | stderr | Screen (errors) |

```console
$ echo "deploy started" > deploy.log
$ echo "deploy finished" >> deploy.log
$ cat deploy.log
deploy started
deploy finished
$ ls /nope 2> errors.txt || echo "failed, see errors.txt"
failed, see errors.txt
$ wc -l < deploy.log
2
```

| Syntax | Meaning | When your team needs it |
|---|---|---|
| `>` | Write, **replace** the file | Create a report |
| `>>` | Append | Logs |
| `2>` | Errors only | Keep errors apart |
| `> all.log 2>&1` | Both into one file | Cron jobs |
| `> /dev/null` | Throw away | Quiet health checks |
| `<` | Read from a file | `psql shop < schema.sql` |

**Trap:** Order matters: `cmd > f 2>&1` sends both to `f`; `cmd 2>&1 > f` still shows errors on the screen. And `sort f > f` empties `f` before `sort` reads it.

> **At work:** The nightly backup "ran" but there is no backup and no message.
> 
> **Do:** log both streams: `/usr/local/bin/backup.sh >> /var/log/backup.log 2>&1`, and alert when it fails.
> 
> **Not this:** `> /dev/null 2>&1` on a job that matters. You deleted the only evidence.

**Say:** "`>` overwrites, `>>` appends, `2>` redirects errors, and `2>&1` sends stderr to wherever stdout points at that moment."

**Real-life example:** two pipes leave a kitchen: food and waste. You can send them to different places, or by mistake to the same one.

## 4.2 Pipes and tee

:::tip[In simple words]
A pipe `|` gives the output of one program to the next. Small tools, joined.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 4.2 Pipes and tee" style="--w:929px"><svg id="d371f6896a1ba" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 929.46875px;" viewBox="0 0 929.46875 88" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d371f6896a1ba{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d371f6896a1ba .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d371f6896a1ba .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d371f6896a1ba .error-icon{fill:var(--d-fill-3);}#d371f6896a1ba .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d371f6896a1ba .edge-thickness-normal{stroke-width:1px;}#d371f6896a1ba .edge-thickness-thick{stroke-width:3.5px;}#d371f6896a1ba .edge-pattern-solid{stroke-dasharray:0;}#d371f6896a1ba .edge-thickness-invisible{stroke-width:0;fill:none;}#d371f6896a1ba .edge-pattern-dashed{stroke-dasharray:3;}#d371f6896a1ba .edge-pattern-dotted{stroke-dasharray:2;}#d371f6896a1ba .marker{fill:var(--d-line);stroke:var(--d-line);}#d371f6896a1ba .marker.cross{stroke:var(--d-line);}#d371f6896a1ba svg{font-family:Inter Variable;font-size:14px;}#d371f6896a1ba p{margin:0;}#d371f6896a1ba .label{font-family:Inter Variable;color:var(--d-text);}#d371f6896a1ba .cluster-label text{fill:var(--d-text);}#d371f6896a1ba .cluster-label span{color:var(--d-text);}#d371f6896a1ba .cluster-label span p{background-color:transparent;}#d371f6896a1ba .label text,#d371f6896a1ba span{fill:var(--d-text);color:var(--d-text);}#d371f6896a1ba .node rect,#d371f6896a1ba .node circle,#d371f6896a1ba .node ellipse,#d371f6896a1ba .node polygon,#d371f6896a1ba .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d371f6896a1ba .rough-node .label text,#d371f6896a1ba .node .label text,#d371f6896a1ba .image-shape .label,#d371f6896a1ba .icon-shape .label{text-anchor:middle;}#d371f6896a1ba .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d371f6896a1ba .rough-node .label,#d371f6896a1ba .node .label,#d371f6896a1ba .image-shape .label,#d371f6896a1ba .icon-shape .label{text-align:center;}#d371f6896a1ba .node.clickable{cursor:pointer;}#d371f6896a1ba .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d371f6896a1ba .arrowheadPath{fill:#0b0b0b;}#d371f6896a1ba .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d371f6896a1ba .flowchart-link{stroke:var(--d-line);fill:none;}#d371f6896a1ba .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d371f6896a1ba .edgeLabel p{background-color:var(--d-fill-3);}#d371f6896a1ba .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d371f6896a1ba .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d371f6896a1ba .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d371f6896a1ba .cluster text{fill:var(--d-text);}#d371f6896a1ba .cluster span{color:var(--d-text);}#d371f6896a1ba .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d371f6896a1ba .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d371f6896a1ba div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d371f6896a1ba .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d371f6896a1ba rect.text{fill:none;stroke-width:0;}#d371f6896a1ba .icon-shape,#d371f6896a1ba .image-shape{background-color:var(--d-fill-3);text-align:center;}#d371f6896a1ba .icon-shape p,#d371f6896a1ba .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d371f6896a1ba .icon-shape .label rect,#d371f6896a1ba .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d371f6896a1ba .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d371f6896a1ba .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d371f6896a1ba .node .neo-node{stroke:var(--d-border);}#d371f6896a1ba [data-look="neo"].node rect,#d371f6896a1ba [data-look="neo"].cluster rect,#d371f6896a1ba [data-look="neo"].node polygon{stroke:url(#d371f6896a1ba-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d371f6896a1ba [data-look="neo"].swimlane.cluster rect{filter:none;}#d371f6896a1ba [data-look="neo"].node path{stroke:url(#d371f6896a1ba-gradient);stroke-width:1px;}#d371f6896a1ba [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d371f6896a1ba [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d371f6896a1ba [data-look="neo"].node circle{stroke:url(#d371f6896a1ba-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d371f6896a1ba [data-look="neo"].node circle .state-start{fill:#000000;}#d371f6896a1ba [data-look="neo"].icon-shape .icon{fill:url(#d371f6896a1ba-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d371f6896a1ba [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d371f6896a1ba-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d371f6896a1ba :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d371f6896a1ba_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d371f6896a1ba_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d371f6896a1ba_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d371f6896a1ba_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d371f6896a1ba_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d371f6896a1ba_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d371f6896a1ba_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d371f6896a1ba_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d371f6896a1ba_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d371f6896a1ba_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d371f6896a1ba_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d371f6896a1ba_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M139.203,44L143.37,44C147.536,44,155.87,44,163.536,44C171.203,44,178.203,44,181.703,44L185.203,44" id="d371f6896a1ba-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTM5LjIwMzEyNSwieSI6NDR9LHsieCI6MTY0LjIwMzEyNSwieSI6NDR9LHsieCI6MTg5LjIwMzEyNSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d371f6896a1ba_flowchart-v2-pointEnd)"></path><path d="M318.844,44L323.01,44C327.177,44,335.51,44,343.177,44C350.844,44,357.844,44,361.344,44L364.844,44" id="d371f6896a1ba-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MzE4Ljg0Mzc1LCJ5Ijo0NH0seyJ4IjozNDMuODQzNzUsInkiOjQ0fSx7IngiOjM2OC44NDM3NSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d371f6896a1ba_flowchart-v2-pointEnd)"></path><path d="M454.703,44L458.87,44C463.036,44,471.37,44,479.036,44C486.703,44,493.703,44,497.203,44L500.703,44" id="d371f6896a1ba-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6NDU0LjcwMzEyNSwieSI6NDR9LHsieCI6NDc5LjcwMzEyNSwieSI6NDR9LHsieCI6NTA0LjcwMzEyNSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d371f6896a1ba_flowchart-v2-pointEnd)"></path><path d="M611.594,44L615.76,44C619.927,44,628.26,44,635.927,44C643.594,44,650.594,44,654.094,44L657.594,44" id="d371f6896a1ba-L_D_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_E_0" data-points="W3sieCI6NjExLjU5Mzc1LCJ5Ijo0NH0seyJ4Ijo2MzYuNTkzNzUsInkiOjQ0fSx7IngiOjY2MS41OTM3NSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d371f6896a1ba_flowchart-v2-pointEnd)"></path><path d="M771.594,44L775.76,44C779.927,44,788.26,44,795.927,44C803.594,44,810.594,44,814.094,44L817.594,44" id="d371f6896a1ba-L_E_F_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_E_F_0" data-points="W3sieCI6NzcxLjU5Mzc1LCJ5Ijo0NH0seyJ4Ijo3OTYuNTkzNzUsInkiOjQ0fSx7IngiOjgyMS41OTM3NSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d371f6896a1ba_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_D_E_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_E_F_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d371f6896a1ba-flowchart-A-0" data-look="classic" transform="translate(73.6015625, 44)"><rect class="basic label-container" style="" x="-65.6015625" y="-25.5" width="131.203125" height="51"></rect><g class="label" style="" transform="translate(-35.6015625, -10.5)"><rect></rect><foreignObject width="71.203125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>access.log</p></span></div></foreignObject></g></g><g class="node default" id="d371f6896a1ba-flowchart-B-1" data-look="classic" transform="translate(254.0234375, 44)"><rect class="basic label-container" style="" x="-64.8203125" y="-36" width="129.640625" height="72"></rect><g class="label" style="" transform="translate(-34.8203125, -21)"><rect></rect><foreignObject width="69.640625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>awk<br>take the IP</p></span></div></foreignObject></g></g><g class="node default" id="d371f6896a1ba-flowchart-C-2" data-look="classic" transform="translate(411.7734375, 44)"><rect class="basic label-container" style="" x="-42.9296875" y="-25.5" width="85.859375" height="51"></rect><g class="label" style="" transform="translate(-12.9296875, -10.5)"><rect></rect><foreignObject width="25.859375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>sort</p></span></div></foreignObject></g></g><g class="node default" id="d371f6896a1ba-flowchart-D-3" data-look="classic" transform="translate(558.1484375, 44)"><rect class="basic label-container" style="" x="-53.4453125" y="-36" width="106.890625" height="72"></rect><g class="label" style="" transform="translate(-23.4453125, -21)"><rect></rect><foreignObject width="46.890625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>uniq -c<br>count</p></span></div></foreignObject></g></g><g class="node default" id="d371f6896a1ba-flowchart-E-4" data-look="classic" transform="translate(716.59375, 44)"><rect class="basic label-container" style="" x="-55" y="-25.5" width="110" height="51"></rect><g class="label" style="" transform="translate(-25, -10.5)"><rect></rect><foreignObject width="50" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>sort -rn</p></span></div></foreignObject></g></g><g class="node default" id="d371f6896a1ba-flowchart-F-5" data-look="classic" transform="translate(871.53125, 44)"><rect class="basic label-container" style="" x="-49.9375" y="-36" width="99.875" height="72"></rect><g class="label" style="" transform="translate(-19.9375, -21)"><rect></rect><foreignObject width="39.875" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>head<br>top 10</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d371f6896a1ba-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d371f6896a1ba-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d371f6896a1ba-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

```console
$ printf '10.0.0.5\n10.0.0.9\n10.0.0.5\n' | sort | uniq -c | sort -rn | awk '{print $1, $2}'
2 10.0.0.5
1 10.0.0.9
$ echo "v42 deployed" | tee -a deploy.log
v42 deployed
$ tail -n 1 deploy.log
v42 deployed
```

`tee` shows the output **and** saves it. `tee -a` appends.

**Trap:** `sudo echo "x" > /etc/file` fails: the redirection is done by your shell, without root. Use `echo "x" | sudo tee /etc/file`.

> **At work:** You run a database migration during a release and the manager wants proof.
> 
> **Do:** `./migrate.sh 2>&1 | tee migrate-$(date +%F).log`. You see it live and have a record.
> 
> **Not this:** screenshots of the terminal.

**Say:** "A pipe connects stdout of one process to stdin of the next; they run at the same time. By default the exit code is the last command's, so in scripts I set `pipefail`."

**Real-life example:** an assembly line: each person does one small job and passes it on.

## 4.3 Joining commands: ; && || &

| Operator | The next command runs | Example at work |
|---|---|---|
| `;` | Always | `date; uptime` |
| `&&` | Only after success | `npm test && ./deploy.sh` |
| `\|\|` | Only after failure | `curl -f localhost/health \|\| ./rollback.sh` |
| `&` | Immediately, first one in background | `./report.sh &` |

```console
$ true && echo "deploy"
deploy
$ false || echo "roll back"
roll back
$ false; echo "exit code was $?"
exit code was 1
```

`$?` is the exit code of the last command: `0` is success, anything else is failure.

> **At work:** A release script has `npm test; ./deploy.sh`. Tests failed and the broken version went live.
> 
> **Do:** `npm test && ./deploy.sh`.
> 
> **Not this:** `;` between steps that depend on each other.

**Say:** "CI pipelines work on exit codes: zero passes, non-zero fails. `&&` continues only on success, `||` handles failure."

**Real-life example:** "if the exam is passed, then print the certificate" is very different from "do the exam; print the certificate".

## 4.4 Environment variables

:::note[Technical definition]
Name-value pairs that a process passes to its children. `export` makes a shell variable part of the environment.
:::

```console
$ APP_ENV=staging
$ bash -c 'echo "child sees: [$APP_ENV]"'
child sees: []
$ export APP_ENV
$ bash -c 'echo "child sees: [$APP_ENV]"'
child sees: [staging]
$ APP_ENV=test bash -c 'echo "one command only: $APP_ENV"'
one command only: test
```

| Command | When your team needs it |
|---|---|
| `printenv`, `echo "$HOME"` | Check what the app will see |
| `export VAR=x` / `unset VAR` | Set for this session / remove |
| `sudo cat /proc/PID/environ \| tr '\0' '\n'` | What a running process really received |

> **At work:** The same code must use the staging database on staging and the production database in production.
> 
> **Do:** read `DATABASE_URL` from the environment. Keep secrets in a secret manager, or in an `EnvironmentFile` readable only by root.
> 
> **Not this:** hard-code passwords or commit `.env` to Git. If it was pushed, **change the password**; deleting the commit is not enough.

**Say:** "Environment variables let one build run in every environment. They are inherited only by child processes and only when exported. I treat them as visible to anyone who can read the process, so real secrets belong in a secret manager."

**Real-life example:** one uniform for all staff; only the name badge changes per branch.

## 4.5 PATH: "command not found"

The shell looks through the directories in `PATH`, left to right, and runs the first match.

```console
$ mkdir -p ~/bin && printf '#!/bin/sh\necho hello from my tool\n' > ~/bin/mytool && chmod +x ~/bin/mytool
$ mytool || echo "exit code $?"
...
exit code 127
$ export PATH="$HOME/bin:$PATH"
$ mytool
hello from my tool
```

> **At work:** `node` works for you, but cron or the service says `node: command not found`. Cron has a very short `PATH`.
> 
> **Do:** use the full path (`command -v node`) or set `PATH` at the top of the crontab.
> 
> **Not this:** `PATH=/new/dir` without `:$PATH`. Every command, even `ls`, disappears.

**Say:** "PATH is an ordered list of directories. Exit code 127 means not found, 126 means found but not executable. If the wrong version runs, `type -a python3` shows all matches in order."

**Real-life example:** looking for keys in the same three places in the same order.

## 4.6 Startup files and aliases

| File | Read when |
|---|---|
| `/etc/profile`, `~/.profile` or `~/.bash_profile` | Login shell (SSH) |
| `~/.bashrc` | Interactive non-login shell (new terminal) |
| `/etc/environment` | At login, for all users |

```bash
alias ll='ls -lah'
alias k='kubectl'
alias gs='git status'
source ~/.bashrc      # load changes without a new login
```

Cron, services and scripts read none of your aliases and usually not `.bashrc`.

> **At work:** You add `export API_URL=...` to your `.bashrc`, but the `shop` service does not see it.
> 
> **Do:** put it in the service: `systemctl edit shop`, then `Environment=API_URL=...`.
> 
> **Not this:** expect a service to read a person's login files.

**Say:** "Login shells read the profile files, interactive non-login shells read `.bashrc`. Services read neither, so I configure them in the systemd unit."

**Real-life example:** your desk notes help you, not the night-shift guard.

## 4.7 History and shortcuts

| Key | Action | Key | Action |
|---|---|---|---|
| `Tab` | Complete | `Ctrl+R` | Search history |
| `Ctrl+C` | Stop the program | `Ctrl+Z` | Pause it (`fg`, `bg`) |
| `Ctrl+A` / `Ctrl+E` | Start / end of line | `Ctrl+U` / `Ctrl+K` | Delete to start / end |
| `Ctrl+L` | Clear | `Ctrl+D` | Log out |
| `!!` | Last command (`sudo !!`) | `!$` | Last argument |

> **At work:** Something broke at 14:10 and you want to know what was typed.
> 
> **Do:** set `HISTTIMEFORMAT='%F %T '` for times, and compare with `/var/log/auth.log`, which records `sudo` use.
> 
> **Not this:** type passwords on the command line (`mysql -pSecret`). They stay in history and show in `ps`.

**Say:** "I use `Ctrl+R` and completion to avoid typing errors. History is useful but not an audit log, because users can edit it; for audits I use sudo logs or auditd."

**Real-life example:** your own diary versus the CCTV recording.

## 4.8 Quoting

| Form | Variables expanded? | Use for |
|---|---|---|
| `"text $VAR"` | Yes, kept as one word | Almost everything |
| `'text $VAR'` | No | Patterns for `awk`, `sed`, `grep` |
| No quotes | Yes, then **split at spaces** | Avoid with variables |
| `$(command)` | Output of the command | `now=$(date +%F)` |

```console
$ f="my report.txt"
$ touch "$f"
$ ls "$f"
my report.txt
$ echo 'cost: $5'
cost: $5
```

> **At work:** A cleanup script runs `rm $file`, and one file is called `old data`. It tries to delete `old` and `data`.
> 
> **Do:** always write `"$file"`. Let `shellcheck script.sh` find the places you forgot.
> 
> **Not this:** "our file names never have spaces". A customer upload will.

**Say:** "Double quotes expand variables but prevent word splitting; single quotes are literal. I quote every variable by default."

**Real-life example:** putting papers in an envelope so they arrive as one packet.

## 4.9 The prompt, history settings and zsh

`PS1` holds the text of your prompt.

| Code | Shows | Code | Shows |
|---|---|---|---|
| `\u` | User | `\w` | Full current folder |
| `\h` | Host name | `\W` | Last folder only |
| `\t` | Time | `\$` | `$` for users, `#` for root |

```bash
# in /etc/profile.d/prompt.sh on production servers: a red warning
PS1='\[\e[41m\] PROD \[\e[0m\] \u@\h:\w\$ '
```

| History setting | Effect |
|---|---|
| `HISTSIZE`, `HISTFILESIZE` | Commands kept in memory; lines kept in the file |
| `HISTFILE` | Usually `~/.bash_history`, written when the shell ends |
| `HISTCONTROL=ignoreboth` | Skip duplicates and lines that start with a space |
| `HISTIGNORE='ls:pwd'` | Never store these |
| `!42`, `!find` | Run entry 42; run the last command that began with `find` |

**bash and zsh.** macOS uses **zsh** by default, most Linux servers use bash.

| | bash | zsh |
|---|---|---|
| Interactive file | `~/.bashrc` | `~/.zshrc` |
| Login file | `~/.bash_profile` or `~/.profile` | `~/.zprofile` |
| `$var` without quotes | Split at spaces | Not split |
| First array element | `${a[0]}` | `${a[1]}` |
| Themes | By hand in `PS1` | `ZSH_THEME` with the add-on Oh My Zsh |

**PDF correction (repository, handwritten notes).** They call `.zprofile` system-wide. The system-wide file is `/etc/zprofile`; `~/.zprofile` belongs to one user.

> **At work:** Imran wants to restart staging and types the command in the production window.
> 
> **Do:** give production servers a red prompt with the word PROD, set for everybody by automation.
> 
> **Not this:** "just be more careful". It works until 2 a.m.

> **At work:** Asha's script works on a MacBook and fails on the server.
> 
> **Do:** start it with `#!/usr/bin/env bash`, test it in a Linux container, and quote variables. Interactive zsh hid the missing quotes.
> 
> **Not this:** paste zsh commands into a server script without a test.

**Say:** "PS1 controls the prompt; I show user, host and folder, and mark production clearly. I like zsh for interactive work, but write scripts for bash with an explicit shebang, because that is what the servers have."

**Real-life example:** the red floor in a factory. Nobody has to read a sign to know that this area is dangerous.

## 4.10 Grouping commands: ( ), { }, \ and !

| Form | Effect |
|---|---|
| `( a; b )` | Runs in a **subshell**: `cd` and variables do not leak out |
| `{ a; b; }` | Runs in **this** shell as one group. Needs the spaces and the last `;` |
| `\` at the end of a line | The command continues on the next line |
| `! command` | Turns success into failure and the reverse |

```console
$ color=blue
$ ( color=red ); echo $color
blue
$ { color=red; }; echo $color
red
$ echo one && { echo two; echo three; }
one
two
three
$ if ! grep -q error /etc/hostname; then echo clean; fi
clean
$ echo deploy \
>   shop
deploy shop
```

**Trap:** After the final `\` there must be **no space**. With a space the command ends there and the next line runs on its own.

> **At work:** A health check should log a message **and** roll back when it fails.
> 
> **Do:** `curl -fsS localhost/health || { echo "failed" >> deploy.log; ./rollback.sh; }`.
> 
> **Not this:** `curl ... || echo failed; ./rollback.sh`. The `;` ends the condition, so the rollback **always** runs.

**Say:** "Round brackets start a subshell, so changes stay inside. Curly brackets group in the current shell, for example to run two steps after `||`."

**Real-life example:** a rehearsal room (subshell): you may move the furniture, the real stage does not change.

## 4.11 Test yourself

1. Append both output and errors to a log? — `cmd >> log 2>&1`.
2. `sudo echo x > /etc/f` fails, why? — Your own shell opens the file; use `sudo tee`.
3. Exit code 127? — Command not found.
4. A child process does not see your variable? — You did not `export` it.
5. Tests must pass before deploy: which operator? — `&&`.
6. Does `( cd /tmp )` change your folder? — No, it is a subshell.
7. Which variable holds the prompt? — `PS1`.

*Sources: freeCodeCamp ch. 7, 12 · TrainWithShubham 1:06-1:35 · Kunal Kushwaha 0:14-0:27, 1:20-1:30, 1:48-1:54*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
