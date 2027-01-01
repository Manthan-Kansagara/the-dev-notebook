---
title: "Load balancing with Docker Compose"
description: "A supermarket opens three tills. Someone at the front sends each customer to one of them, so no till has the whole queue."
head: [{"tag":"title","content":"Load balancing with Docker Compose | Nginx notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"3. Load balancing with Docker Compose","order":3}
---

<nav class="doc-tabs" aria-label="Nginx documents" data-pagefind-ignore><a href="/nginx/handbook/" aria-current="true">Handbook</a><a href="/nginx/interview/">Interview</a><a href="/nginx/visual/">Visual guide</a><a href="/nginx/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Nginx 1.30</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Nginx_Learning_Handbook.pdf">Handbook PDF</a></p>

## 3.1 Why a load balancer

:::tip[In simple words]
A supermarket opens three tills. Someone at the front sends each customer to one of them, so no till has the whole queue.
:::

:::note[Technical definition]
A **load balancer** receives client requests and distributes them across several copies (**replicas**) of the same service. Nginx does this as a reverse proxy (chapter 2) with more than one backend.
:::

The video starts with three replicas of a Spring Boot app and one database. Nginx is placed between the users and the replicas.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 3.1 Why a load balancer" style="--w:632px"><svg id="dd64909f9c1c9" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 631.546875px;" viewBox="0 0 631.546875 269" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dd64909f9c1c9{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dd64909f9c1c9 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dd64909f9c1c9 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dd64909f9c1c9 .error-icon{fill:var(--d-fill-3);}#dd64909f9c1c9 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dd64909f9c1c9 .edge-thickness-normal{stroke-width:1px;}#dd64909f9c1c9 .edge-thickness-thick{stroke-width:3.5px;}#dd64909f9c1c9 .edge-pattern-solid{stroke-dasharray:0;}#dd64909f9c1c9 .edge-thickness-invisible{stroke-width:0;fill:none;}#dd64909f9c1c9 .edge-pattern-dashed{stroke-dasharray:3;}#dd64909f9c1c9 .edge-pattern-dotted{stroke-dasharray:2;}#dd64909f9c1c9 .marker{fill:var(--d-line);stroke:var(--d-line);}#dd64909f9c1c9 .marker.cross{stroke:var(--d-line);}#dd64909f9c1c9 svg{font-family:Inter Variable;font-size:14px;}#dd64909f9c1c9 p{margin:0;}#dd64909f9c1c9 .label{font-family:Inter Variable;color:var(--d-text);}#dd64909f9c1c9 .cluster-label text{fill:var(--d-text);}#dd64909f9c1c9 .cluster-label span{color:var(--d-text);}#dd64909f9c1c9 .cluster-label span p{background-color:transparent;}#dd64909f9c1c9 .label text,#dd64909f9c1c9 span{fill:var(--d-text);color:var(--d-text);}#dd64909f9c1c9 .node rect,#dd64909f9c1c9 .node circle,#dd64909f9c1c9 .node ellipse,#dd64909f9c1c9 .node polygon,#dd64909f9c1c9 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dd64909f9c1c9 .rough-node .label text,#dd64909f9c1c9 .node .label text,#dd64909f9c1c9 .image-shape .label,#dd64909f9c1c9 .icon-shape .label{text-anchor:middle;}#dd64909f9c1c9 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dd64909f9c1c9 .rough-node .label,#dd64909f9c1c9 .node .label,#dd64909f9c1c9 .image-shape .label,#dd64909f9c1c9 .icon-shape .label{text-align:center;}#dd64909f9c1c9 .node.clickable{cursor:pointer;}#dd64909f9c1c9 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dd64909f9c1c9 .arrowheadPath{fill:#0b0b0b;}#dd64909f9c1c9 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dd64909f9c1c9 .flowchart-link{stroke:var(--d-line);fill:none;}#dd64909f9c1c9 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dd64909f9c1c9 .edgeLabel p{background-color:var(--d-fill-3);}#dd64909f9c1c9 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd64909f9c1c9 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dd64909f9c1c9 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dd64909f9c1c9 .cluster text{fill:var(--d-text);}#dd64909f9c1c9 .cluster span{color:var(--d-text);}#dd64909f9c1c9 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dd64909f9c1c9 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dd64909f9c1c9 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dd64909f9c1c9 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dd64909f9c1c9 rect.text{fill:none;stroke-width:0;}#dd64909f9c1c9 .icon-shape,#dd64909f9c1c9 .image-shape{background-color:var(--d-fill-3);text-align:center;}#dd64909f9c1c9 .icon-shape p,#dd64909f9c1c9 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dd64909f9c1c9 .icon-shape .label rect,#dd64909f9c1c9 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd64909f9c1c9 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dd64909f9c1c9 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dd64909f9c1c9 .node .neo-node{stroke:var(--d-border);}#dd64909f9c1c9 [data-look="neo"].node rect,#dd64909f9c1c9 [data-look="neo"].cluster rect,#dd64909f9c1c9 [data-look="neo"].node polygon{stroke:url(#dd64909f9c1c9-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd64909f9c1c9 [data-look="neo"].swimlane.cluster rect{filter:none;}#dd64909f9c1c9 [data-look="neo"].node path{stroke:url(#dd64909f9c1c9-gradient);stroke-width:1px;}#dd64909f9c1c9 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd64909f9c1c9 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dd64909f9c1c9 [data-look="neo"].node circle{stroke:url(#dd64909f9c1c9-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd64909f9c1c9 [data-look="neo"].node circle .state-start{fill:#000000;}#dd64909f9c1c9 [data-look="neo"].icon-shape .icon{fill:url(#dd64909f9c1c9-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd64909f9c1c9 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dd64909f9c1c9-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd64909f9c1c9 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dd64909f9c1c9_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd64909f9c1c9_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd64909f9c1c9_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dd64909f9c1c9_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dd64909f9c1c9_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd64909f9c1c9_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd64909f9c1c9_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd64909f9c1c9_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd64909f9c1c9_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd64909f9c1c9_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd64909f9c1c9_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dd64909f9c1c9_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M106.641,134.5L110.807,134.5C114.974,134.5,123.307,134.5,130.974,134.5C138.641,134.5,145.641,134.5,149.141,134.5L152.641,134.5" id="dd64909f9c1c9-L_U_N_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_U_N_0" data-points="W3sieCI6MTA2LjY0MDYyNSwieSI6MTM0LjV9LHsieCI6MTMxLjY0MDYyNSwieSI6MTM0LjV9LHsieCI6MTU2LjY0MDYyNSwieSI6MTM0LjV9XQ==" data-look="classic" marker-end="url(#dd64909f9c1c9_flowchart-v2-pointEnd)"></path><path d="M224.608,109L233.855,96.417C243.103,83.833,261.598,58.667,274.592,46.083C287.586,33.5,295.078,33.5,298.824,33.5L302.57,33.5" id="dd64909f9c1c9-L_N_A1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_N_A1_0" data-points="W3sieCI6MjI0LjYwNzU1NzI0MDA5OSwieSI6MTA5fSx7IngiOjI4MC4wOTM3NSwieSI6MzMuNX0seyJ4IjozMDYuNTcwMzEyNSwieSI6MzMuNX1d" data-look="classic" marker-end="url(#dd64909f9c1c9_flowchart-v2-pointEnd)"></path><path d="M255.094,134.5L259.26,134.5C263.427,134.5,271.76,134.5,279.436,134.5C287.112,134.5,294.13,134.5,297.639,134.5L301.148,134.5" id="dd64909f9c1c9-L_N_A2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_N_A2_0" data-points="W3sieCI6MjU1LjA5Mzc1LCJ5IjoxMzQuNX0seyJ4IjoyODAuMDkzNzUsInkiOjEzNC41fSx7IngiOjMwNS4xNDg0Mzc1LCJ5IjoxMzQuNX1d" data-look="classic" marker-end="url(#dd64909f9c1c9_flowchart-v2-pointEnd)"></path><path d="M224.608,160L233.855,172.583C243.103,185.167,261.598,210.333,274.346,222.917C287.094,235.5,294.094,235.5,297.594,235.5L301.094,235.5" id="dd64909f9c1c9-L_N_A3_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_N_A3_0" data-points="W3sieCI6MjI0LjYwNzU1NzI0MDA5OSwieSI6MTYwfSx7IngiOjI4MC4wOTM3NSwieSI6MjM1LjV9LHsieCI6MzA1LjA5Mzc1LCJ5IjoyMzUuNX1d" data-look="classic" marker-end="url(#dd64909f9c1c9_flowchart-v2-pointEnd)"></path><path d="M494.461,33.5L498.874,33.5C503.286,33.5,512.112,33.5,523.4,44.612C534.689,55.724,548.44,77.947,555.316,89.059L562.192,100.171" id="dd64909f9c1c9-L_A1_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A1_D_0" data-points="W3sieCI6NDk0LjQ2MDkzNzUsInkiOjMzLjV9LHsieCI6NTIwLjkzNzUsInkiOjMzLjV9LHsieCI6NTY0LjI5NjY3MDY5NDE2MjMsInkiOjEwMy41NzI2Nzg4MDEwMzA4OH1d" data-look="classic" marker-end="url(#dd64909f9c1c9_flowchart-v2-pointEnd)"></path><path d="M495.883,134.5L500.059,134.5C504.234,134.5,512.586,134.5,520.262,134.5C527.938,134.5,534.938,134.5,538.438,134.5L541.938,134.5" id="dd64909f9c1c9-L_A2_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A2_D_0" data-points="W3sieCI6NDk1Ljg4MjgxMjUsInkiOjEzNC41fSx7IngiOjUyMC45Mzc1LCJ5IjoxMzQuNX0seyJ4Ijo1NDUuOTM3NSwieSI6MTM0LjV9XQ==" data-look="classic" marker-end="url(#dd64909f9c1c9_flowchart-v2-pointEnd)"></path><path d="M495.938,235.5L500.104,235.5C504.271,235.5,512.604,235.5,523.647,224.388C534.689,213.276,548.44,191.053,555.316,179.941L562.192,168.829" id="dd64909f9c1c9-L_A3_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A3_D_0" data-points="W3sieCI6NDk1LjkzNzUsInkiOjIzNS41fSx7IngiOjUyMC45Mzc1LCJ5IjoyMzUuNX0seyJ4Ijo1NjQuMjk2NjcwNjk0MTYyMywieSI6MTY1LjQyNzMyMTE5ODk2OTE0fV0=" data-look="classic" marker-end="url(#dd64909f9c1c9_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_U_N_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_N_A1_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_N_A2_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_N_A3_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_A1_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_A2_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_A3_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dd64909f9c1c9-flowchart-U-0" data-look="classic" transform="translate(57.3203125, 134.5)"><rect class="basic label-container" style="" x="-49.3203125" y="-25.5" width="98.640625" height="51"></rect><g class="label" style="" transform="translate(-19.3203125, -10.5)"><rect></rect><foreignObject width="38.640625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Users</p></span></div></foreignObject></g></g><g class="node default" id="dd64909f9c1c9-flowchart-N-1" data-look="classic" transform="translate(205.8671875, 134.5)"><rect class="basic label-container" style="" x="-49.2265625" y="-25.5" width="98.453125" height="51"></rect><g class="label" style="" transform="translate(-19.2265625, -10.5)"><rect></rect><foreignObject width="38.453125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Nginx</p></span></div></foreignObject></g></g><g class="node default" id="dd64909f9c1c9-flowchart-A1-3" data-look="classic" transform="translate(400.515625, 33.5)"><rect class="basic label-container" style="" x="-93.9453125" y="-25.5" width="187.890625" height="51"></rect><g class="label" style="" transform="translate(-63.9453125, -10.5)"><rect></rect><foreignObject width="127.890625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>App replica 1 :8080</p></span></div></foreignObject></g></g><g class="node default" id="dd64909f9c1c9-flowchart-A2-5" data-look="classic" transform="translate(400.515625, 134.5)"><rect class="basic label-container" style="" x="-95.3671875" y="-25.5" width="190.734375" height="51"></rect><g class="label" style="" transform="translate(-65.3671875, -10.5)"><rect></rect><foreignObject width="130.734375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>App replica 2 :8080</p></span></div></foreignObject></g></g><g class="node default" id="dd64909f9c1c9-flowchart-A3-7" data-look="classic" transform="translate(400.515625, 235.5)"><rect class="basic label-container" style="" x="-95.421875" y="-25.5" width="190.84375" height="51"></rect><g class="label" style="" transform="translate(-65.421875, -10.5)"><rect></rect><foreignObject width="130.84375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>App replica 3 :8080</p></span></div></foreignObject></g></g><g class="node default" id="dd64909f9c1c9-flowchart-D-9" data-look="classic" transform="translate(584.7421875, 134.5)"><path d="M0,9.576231973471117 a38.8046875,9.576231973471117 0,0,0 77.609375,0 a38.8046875,9.576231973471117 0,0,0 -77.609375,0 l0,45.57623197347112 a38.8046875,9.576231973471117 0,0,0 77.609375,0 l0,-45.57623197347112" class="basic label-container outer-path" style="" transform="translate(-38.8046875, -32.36434796020667)"></path><g class="label" style="" transform="translate(-31.3046875, -0.5)"><rect></rect><foreignObject width="62.609375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Database</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dd64909f9c1c9-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dd64909f9c1c9-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dd64909f9c1c9-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

:::caution[Good to know]{icon="add-document"}
Replicas must be **stateless**: keep sessions and uploaded files in a shared store, because the next request may reach another replica. Nginx and the database are still single points of failure here.
:::

## 3.2 The Compose changes

| Change in the video | Why |
|---|---|
| No separate host port per replica | All replicas use the same port, and Nginx shares out the requests |
| Add an `nginx` service from the official image | It becomes the entry point |
| Map ports for HTTP and HTTPS | Users reach Nginx only |
| `depends_on` the app | The app is started before Nginx |
| Mount the config file with a volume | It lands where the image expects it: `/etc/nginx/conf.d/default.conf` |

Our example uses a tiny Python app that replies with its hostname, no database, and only HTTP on host port 18083.

```yaml
services:
  app:
    image: python:3.12-slim
    command: python -u /app/app.py
    volumes:
      - ./app:/app:ro
    expose:
      - "8080"          # inside the network only, no host port
    deploy:
      replicas: 3

  nginx:
    image: nginx:1.30-alpine
    ports:
      - "18083:80"      # the only door from outside
    volumes:
      - ./nginx/${CONF:-basic.conf}:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      - app
```

The config has the two parts the video describes: the port and server name, then the service name and port to forward to.

```nginx
server {
    listen 80;
    server_name localhost;

    location / {
        proxy_pass http://app:8080;
    }
}
```

`app` is the Compose service name. Docker's DNS returns one IP address per replica, and Nginx rotates over all of them.

```bash
docker compose up -d
for i in $(seq 30); do curl -s http://localhost:18083/; done | sort | uniq -c
```

**Output**

```text
     20 0701f40b3b2c
      5 2cb4742b2a57
      5 b875e55cc9f0
```

:::caution[Good to know]{icon="add-document"}
Why not 10 each? Each Nginx worker keeps its own rotation, and this machine had 16 workers. Over many requests it evens out. A `zone` in an `upstream` block shares the state between workers, and the same test then gave exactly 10, 10, 10.
:::

## 3.3 Upstream and balancing methods

:::tip[In simple words]
An upstream is a named team of servers. The method is the rule for who gets the next job.
:::

:::note[Technical definition]
An **`upstream`** block defines a group of servers that `proxy_pass` can use by name, plus the balancing method and failure settings.
:::

:::caution[Good to know]{icon="add-document"}
The video uses only the default method. The rest of this chapter goes beyond it, except where the video is named.
:::

```nginx
upstream weighted {
    zone wt 64k;
    server nginx-ch3-app-1:8080 weight=3;
    server nginx-ch3-app-2:8080;
    server nginx-ch3-app-3:8080;
}
```

| Method | Rule | Use when | Our 30 requests |
|---|---|---|---|
| Round robin (default) | Each server in turn | Requests cost about the same | 10 / 10 / 10 |
| `weight=3` | Three times the share | Servers differ in size | 18 / 6 / 6 |
| `least_conn` | Fewest active connections | Some requests are slow | 15 / 15 / 0 with the third replica busy |
| `ip_hash` | Same client address, same server | You need sticky clients | 30 / 0 / 0 |

**Trap:** `ip_hash` uses only the first three parts of an IPv4 address. If all users arrive through one office network or another proxy, one replica gets everything.

## 3.4 When a replica dies

:::tip[In simple words]
Nginx does not phone the replicas to ask how they are. It notices a problem only when a real request fails.
:::

:::note[Technical definition]
**Passive health checks** mark a server unavailable after `max_fails` failed attempts within `fail_timeout`, and skip it for the next `fail_timeout`. The defaults are 1 failure and 10 seconds. **`proxy_next_upstream`** decides which failures are retried on another server.
:::

```nginx
resolver 127.0.0.11 valid=5s;       # Docker's internal DNS

upstream backend {
    zone backend 64k;               # memory shared by all workers
    server app:8080 resolve max_fails=1 fail_timeout=10s;
}

server {
    listen 80;
    server_name localhost;

    location / {
        proxy_pass http://backend;
        proxy_connect_timeout 1s;
        proxy_read_timeout 5s;
        proxy_next_upstream error timeout;
        proxy_next_upstream_tries 2;
    }
}
```

We stopped one replica and sent requests at once, printing status and time:

**Output**

```text
200 1.011652s
200 0.009208s
200 0.006223s
```

The first request waited one second for the dead address, then succeeded on another replica. With the basic config, some requests waited 3 seconds and one gave no answer within 20. Nginx itself allows 60 seconds, the default of `proxy_connect_timeout`.

A `POST` is different. If it was already sent, Nginx does not retry it, because the order or payment might be created twice. We made one replica drop the connection without replying: six `GET` requests all returned 200, but one of six `POST` requests returned **502**.

**Trap:** Do not add `non_idempotent` to `proxy_next_upstream` unless repeating the request is safe, for example with an idempotency key.

## 3.5 Two startup traps

**Trap: new replicas are not seen.** With the basic config, Nginx looks up `app` only when it starts or reloads. We scaled from three replicas to five:

```bash
docker compose up -d --scale app=5 --no-recreate
```

**Output**

```text
      9 5993628889ef
     10 709ec2501042
     11 c14617b0a081
```

Only three replicas got traffic. After `docker compose exec nginx nginx -s reload`, all five did. Recreated replicas work only if they happen to get the old addresses. When we forced new ones, every request returned 502 until a reload.

The fix is `resolve` with a `resolver` and a `zone`, as in 3.4. The same scaling then gave 6 requests to each of the five replicas, with no reload. Open source Nginx has `resolve` since 1.27.3.

**Trap: started is not ready.** The video says the app has to be running before Nginx. The short `depends_on` waits only for the container to start, not for the app inside it. Our app needs 4 seconds, so the first request returned 502. A healthcheck fixes it:

```yaml
services:
  app:
    healthcheck:
      test: ["CMD", "python", "-c", "import urllib.request as u; u.urlopen('http://localhost:8080')"]
      interval: 2s
      timeout: 2s
      retries: 15
  nginx:
    depends_on:
      app:
        condition: service_healthy
```

With this, the first request returned 200.

## 3.6 Further settings

The video ends by naming more things Nginx can configure: the number of workers, blocking requests or servers, and proxy settings.

:::caution[Good to know]{icon="add-document"}
The details, the rate limit and the test below are not in the video.
:::

| Setting | What it does |
|---|---|
| `worker_processes auto;` | One worker per CPU core. Already set in the official image |
| `deny all;` | Refuses clients with 403. Use `deny <address>;` for one address |
| `return 403;` | Always answers with that status |
| `limit_req` | Limits the request rate per key, usually the client address |
| `proxy_connect_timeout` | Maximum wait to connect to a replica, then 504 |
| `proxy_read_timeout` | Maximum silence between two reads of the reply, then 504 |

```nginx
limit_req_zone $binary_remote_addr zone=per_ip:10m rate=1r/s;

server {
    listen 80;
    server_name localhost;

    location / {
        limit_req zone=per_ip burst=2 nodelay;
        limit_req_status 429;       # the default is 503
        proxy_pass http://app:8080;
    }
}
```

Five quick requests, status codes only:

**Output**

```text
200
200
200
429
429
```

One request fits the rate, two use the burst, and the rest are refused.

**Trap:** A read timeout is also retried for `GET`. With a 5 second timeout and two tries, our slow `GET` failed with 504 after 10 seconds, and two replicas had received the same work.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [NGINX Explained in 100 Seconds](https://www.youtube.com/watch?v=JKxlsvZXG7c) by Fireship, [Master Nginx with Docker](https://www.youtube.com/watch?v=Cg5yC2VFJJ0) by Geekific, and [Nginx Explained in Hindi](https://www.youtube.com/watch?v=cn17PIgdMqk) by Code Step By Step, with corrections and additions.

</div>
