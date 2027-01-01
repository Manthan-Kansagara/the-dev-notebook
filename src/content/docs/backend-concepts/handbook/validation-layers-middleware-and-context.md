---
title: "Validation, layers, middleware and context"
description: "A restaurant order passes from waiter to chef to storekeeper, and the plate comes back the same way."
head: [{"tag":"title","content":"Validation, layers, middleware and context | Backend Concepts notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"3. Validation, layers, middleware and context","order":3}
---

<nav class="doc-tabs" aria-label="Backend Concepts documents" data-pagefind-ignore><a href="/backend-concepts/handbook/" aria-current="true">Handbook</a><a href="/backend-concepts/interview/">Interview</a><a href="/backend-concepts/visual/">Visual guide</a><a href="/backend-concepts/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python, SQL and Go examples</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Backend_Concepts_Learning_Handbook.pdf">Handbook PDF</a></p>

## 3.1 One request inside the server

:::tip[In simple words]
A restaurant order passes from waiter to chef to storekeeper, and the plate comes back the same way.
:::

:::note[Technical definition]
The **request life cycle** is everything from the moment a request reaches the server's entry point until the response is sent: middleware, routing, the handler and the layers below it.
:::

The operating system passes the request to the port your server listens on. Routing (chapter 2) picks the handler. This chapter covers what happens around and after that choice.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 3.1 One request inside the server" style="--w:370px"><svg id="d1acee20640a5" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 369.765625px;" viewBox="0 0 369.765625 729.825927734375" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d1acee20640a5{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d1acee20640a5 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d1acee20640a5 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d1acee20640a5 .error-icon{fill:var(--d-fill-3);}#d1acee20640a5 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d1acee20640a5 .edge-thickness-normal{stroke-width:1px;}#d1acee20640a5 .edge-thickness-thick{stroke-width:3.5px;}#d1acee20640a5 .edge-pattern-solid{stroke-dasharray:0;}#d1acee20640a5 .edge-thickness-invisible{stroke-width:0;fill:none;}#d1acee20640a5 .edge-pattern-dashed{stroke-dasharray:3;}#d1acee20640a5 .edge-pattern-dotted{stroke-dasharray:2;}#d1acee20640a5 .marker{fill:var(--d-line);stroke:var(--d-line);}#d1acee20640a5 .marker.cross{stroke:var(--d-line);}#d1acee20640a5 svg{font-family:Inter Variable;font-size:14px;}#d1acee20640a5 p{margin:0;}#d1acee20640a5 .label{font-family:Inter Variable;color:var(--d-text);}#d1acee20640a5 .cluster-label text{fill:var(--d-text);}#d1acee20640a5 .cluster-label span{color:var(--d-text);}#d1acee20640a5 .cluster-label span p{background-color:transparent;}#d1acee20640a5 .label text,#d1acee20640a5 span{fill:var(--d-text);color:var(--d-text);}#d1acee20640a5 .node rect,#d1acee20640a5 .node circle,#d1acee20640a5 .node ellipse,#d1acee20640a5 .node polygon,#d1acee20640a5 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d1acee20640a5 .rough-node .label text,#d1acee20640a5 .node .label text,#d1acee20640a5 .image-shape .label,#d1acee20640a5 .icon-shape .label{text-anchor:middle;}#d1acee20640a5 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d1acee20640a5 .rough-node .label,#d1acee20640a5 .node .label,#d1acee20640a5 .image-shape .label,#d1acee20640a5 .icon-shape .label{text-align:center;}#d1acee20640a5 .node.clickable{cursor:pointer;}#d1acee20640a5 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d1acee20640a5 .arrowheadPath{fill:#0b0b0b;}#d1acee20640a5 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d1acee20640a5 .flowchart-link{stroke:var(--d-line);fill:none;}#d1acee20640a5 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d1acee20640a5 .edgeLabel p{background-color:var(--d-fill-3);}#d1acee20640a5 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d1acee20640a5 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d1acee20640a5 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d1acee20640a5 .cluster text{fill:var(--d-text);}#d1acee20640a5 .cluster span{color:var(--d-text);}#d1acee20640a5 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d1acee20640a5 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d1acee20640a5 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d1acee20640a5 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d1acee20640a5 rect.text{fill:none;stroke-width:0;}#d1acee20640a5 .icon-shape,#d1acee20640a5 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d1acee20640a5 .icon-shape p,#d1acee20640a5 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d1acee20640a5 .icon-shape .label rect,#d1acee20640a5 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d1acee20640a5 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d1acee20640a5 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d1acee20640a5 .node .neo-node{stroke:var(--d-border);}#d1acee20640a5 [data-look="neo"].node rect,#d1acee20640a5 [data-look="neo"].cluster rect,#d1acee20640a5 [data-look="neo"].node polygon{stroke:url(#d1acee20640a5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d1acee20640a5 [data-look="neo"].swimlane.cluster rect{filter:none;}#d1acee20640a5 [data-look="neo"].node path{stroke:url(#d1acee20640a5-gradient);stroke-width:1px;}#d1acee20640a5 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d1acee20640a5 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d1acee20640a5 [data-look="neo"].node circle{stroke:url(#d1acee20640a5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d1acee20640a5 [data-look="neo"].node circle .state-start{fill:#000000;}#d1acee20640a5 [data-look="neo"].icon-shape .icon{fill:url(#d1acee20640a5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d1acee20640a5 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d1acee20640a5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d1acee20640a5 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d1acee20640a5_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d1acee20640a5_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d1acee20640a5_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d1acee20640a5_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d1acee20640a5_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d1acee20640a5_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d1acee20640a5_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d1acee20640a5_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d1acee20640a5_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d1acee20640a5_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d1acee20640a5_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d1acee20640a5_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M128,70.049L128,76.057C128,82.065,128,94.081,128.575,103.598C129.15,113.115,130.301,120.132,130.876,123.641L131.451,127.15" id="d1acee20640a5-L_C_M_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_M_0" data-points="W3sieCI6MTI4LCJ5Ijo3MC4wNDg2NDEyMDQ4MzM5OH0seyJ4IjoxMjgsInkiOjEwNi4wOTcyODI0MDk2Njc5N30seyJ4IjoxMzIuMDk4MzYwNjU1NzM3NywieSI6MTMxLjA5NzI4MjQwOTY2Nzk3fV0=" data-look="classic" marker-end="url(#d1acee20640a5_flowchart-v2-pointEnd)"></path><path d="M138,203.097L138,207.264C138,211.431,138,219.764,138,227.431C138,235.097,138,242.097,138,245.597L138,249.097" id="d1acee20640a5-L_M_R_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_M_R_0" data-points="W3sieCI6MTM4LCJ5IjoyMDMuMDk3MjgyNDA5NjY3OTd9LHsieCI6MTM4LCJ5IjoyMjguMDk3MjgyNDA5NjY3OTd9LHsieCI6MTM4LCJ5IjoyNTMuMDk3MjgyNDA5NjY3OTd9XQ==" data-look="classic" marker-end="url(#d1acee20640a5_flowchart-v2-pointEnd)"></path><path d="M138,304.097L138,308.264C138,312.431,138,320.764,144.238,328.749C150.477,336.735,162.953,344.372,169.192,348.19L175.43,352.009" id="d1acee20640a5-L_R_H_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_R_H_0" data-points="W3sieCI6MTM4LCJ5IjozMDQuMDk3MjgyNDA5NjY3OTd9LHsieCI6MTM4LCJ5IjozMjkuMDk3MjgyNDA5NjY3OTd9LHsieCI6MTc4Ljg0MTU4NDE1ODQxNTg2LCJ5IjozNTQuMDk3MjgyNDA5NjY3OTd9XQ==" data-look="classic" marker-end="url(#d1acee20640a5_flowchart-v2-pointEnd)"></path><path d="M220.5,405.097L220.5,409.264C220.5,413.431,220.5,421.764,220.5,429.431C220.5,437.097,220.5,444.097,220.5,447.597L220.5,451.097" id="d1acee20640a5-L_H_S_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_H_S_0" data-points="W3sieCI6MjIwLjUsInkiOjQwNS4wOTcyODI0MDk2Njc5N30seyJ4IjoyMjAuNSwieSI6NDMwLjA5NzI4MjQwOTY2Nzk3fSx7IngiOjIyMC41LCJ5Ijo0NTUuMDk3MjgyNDA5NjY3OTd9XQ==" data-look="classic" marker-end="url(#d1acee20640a5_flowchart-v2-pointEnd)"></path><path d="M220.5,506.097L220.5,510.264C220.5,514.431,220.5,522.764,220.5,530.431C220.5,538.097,220.5,545.097,220.5,548.597L220.5,552.097" id="d1acee20640a5-L_S_P_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S_P_0" data-points="W3sieCI6MjIwLjUsInkiOjUwNi4wOTcyODI0MDk2Njc5N30seyJ4IjoyMjAuNSwieSI6NTMxLjA5NzI4MjQwOTY2OH0seyJ4IjoyMjAuNSwieSI6NTU2LjA5NzI4MjQwOTY2OH1d" data-look="classic" marker-end="url(#d1acee20640a5_flowchart-v2-pointEnd)"></path><path d="M220.5,607.097L220.5,611.264C220.5,615.431,220.5,623.764,220.5,631.431C220.5,639.097,220.5,646.097,220.5,649.597L220.5,653.097" id="d1acee20640a5-L_P_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_P_D_0" data-points="W3sieCI6MjIwLjUsInkiOjYwNy4wOTcyODI0MDk2Njh9LHsieCI6MjIwLjUsInkiOjYzMi4wOTcyODI0MDk2Njh9LHsieCI6MjIwLjUsInkiOjY1Ny4wOTcyODI0MDk2Njh9XQ==" data-look="classic" marker-end="url(#d1acee20640a5_flowchart-v2-pointEnd)"></path><path d="M251.604,76.137L246.019,81.13C240.434,86.124,229.264,96.11,218.208,105.271C207.152,114.431,196.21,122.764,190.739,126.931L185.268,131.097" id="d1acee20640a5-L_X_M_0" class="edge-thickness-normal edge-pattern-dotted edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_X_M_0" data-points="W3sieCI6MjUxLjYwMzgzMTc3NjM5NTI4LCJ5Ijo3Ni4xMzY4Mjg1NTk4NDI1N30seyJ4IjoyMTguMDkzNzUsInkiOjEwNi4wOTcyODI0MDk2Njc5N30seyJ4IjoxODUuMjY4NDQyNjIyOTUwODMsInkiOjEzMS4wOTcyODI0MDk2Njc5N31d" data-look="classic"></path><path d="M306.532,81.039L307.209,85.215C307.886,89.392,309.24,97.744,309.917,112.088C310.594,126.431,310.594,146.764,310.594,167.097C310.594,187.431,310.594,207.764,310.594,226.347C310.594,244.931,310.594,261.764,310.594,278.597C310.594,295.431,310.594,312.264,303.16,324.847C295.727,337.431,280.86,345.764,273.426,349.931L265.993,354.097" id="d1acee20640a5-L_X_H_0" class="edge-thickness-normal edge-pattern-dotted edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_X_H_0" data-points="W3sieCI6MzA2LjUzMTkyMTkwNTg5MTQ3LCJ5Ijo4MS4wMzg4ODE1MDY4MzA4OH0seyJ4IjozMTAuNTkzNzUsInkiOjEwNi4wOTcyODI0MDk2Njc5N30seyJ4IjozMTAuNTkzNzUsInkiOjE2Ny4wOTcyODI0MDk2Njc5N30seyJ4IjozMTAuNTkzNzUsInkiOjIyOC4wOTcyODI0MDk2Njc5N30seyJ4IjozMTAuNTkzNzUsInkiOjI3OC41OTcyODI0MDk2Njc5N30seyJ4IjozMTAuNTkzNzUsInkiOjMyOS4wOTcyODI0MDk2Njc5N30seyJ4IjoyNjUuOTkyODgzNjYzMzY2MzQsInkiOjM1NC4wOTcyODI0MDk2Njc5N31d" data-look="classic"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_C_M_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_M_R_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_R_H_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_H_S_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_S_P_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_P_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_X_M_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_X_H_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d1acee20640a5-flowchart-C-0" data-look="classic" transform="translate(128, 44.548641204833984)"><rect class="basic label-container" style="" x="-49.015625" y="-25.5" width="98.03125" height="51"></rect><g class="label" style="" transform="translate(-19.015625, -10.5)"><rect></rect><foreignObject width="38.03125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Client</p></span></div></foreignObject></g></g><g class="node default" id="d1acee20640a5-flowchart-M-1" data-look="classic" transform="translate(138, 167.09728240966797)"><rect class="basic label-container" style="" x="-130" y="-36" width="260" height="72"></rect><g class="label" style="" transform="translate(-100, -21)"><rect></rect><foreignObject width="200" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;"><span class="nodeLabel"><p>Middleware: logging, auth, parsing</p></span></div></foreignObject></g></g><g class="node default" id="d1acee20640a5-flowchart-R-3" data-look="classic" transform="translate(138, 278.59728240966797)"><rect class="basic label-container" style="" x="-55.15625" y="-25.5" width="110.3125" height="51"></rect><g class="label" style="" transform="translate(-25.15625, -10.5)"><rect></rect><foreignObject width="50.3125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Routing</p></span></div></foreignObject></g></g><g class="node default" id="d1acee20640a5-flowchart-H-5" data-look="classic" transform="translate(220.5, 379.59728240966797)"><rect class="basic label-container" style="" x="-128.421875" y="-25.5" width="256.84375" height="51"></rect><g class="label" style="" transform="translate(-98.421875, -10.5)"><rect></rect><foreignObject width="196.84375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Controller: validate, transform</p></span></div></foreignObject></g></g><g class="node default" id="d1acee20640a5-flowchart-S-7" data-look="classic" transform="translate(220.5, 480.59728240966797)"><rect class="basic label-container" style="" x="-106.2890625" y="-25.5" width="212.578125" height="51"></rect><g class="label" style="" transform="translate(-76.2890625, -10.5)"><rect></rect><foreignObject width="152.578125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Service: business logic</p></span></div></foreignObject></g></g><g class="node default" id="d1acee20640a5-flowchart-P-9" data-look="classic" transform="translate(220.5, 581.597282409668)"><rect class="basic label-container" style="" x="-94.125" y="-25.5" width="188.25" height="51"></rect><g class="label" style="" transform="translate(-64.125, -10.5)"><rect></rect><foreignObject width="128.25" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Repository: queries</p></span></div></foreignObject></g></g><g class="node default" id="d1acee20640a5-flowchart-D-11" data-look="classic" transform="translate(220.5, 689.4616317749023)"><path d="M0,9.576231973471117 a38.8046875,9.576231973471117 0,0,0 77.609375,0 a38.8046875,9.576231973471117 0,0,0 -77.609375,0 l0,45.57623197347112 a38.8046875,9.576231973471117 0,0,0 77.609375,0 l0,-45.57623197347112" class="basic label-container outer-path" style="" transform="translate(-38.8046875, -32.36434796020667)"></path><g class="label" style="" transform="translate(-31.3046875, -0.5)"><rect></rect><foreignObject width="62.609375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Database</p></span></div></foreignObject></g></g><g class="node default" id="d1acee20640a5-flowchart-X-12" data-look="classic" transform="translate(300.59375, 44.548641204833984)"><path d="M0,12.365761212886923 a61.171875,12.365761212886923 0,0,0 122.34375,0 a61.171875,12.365761212886923 0,0,0 -122.34375,0 l0,48.36576121288692 a61.171875,12.365761212886923 0,0,0 122.34375,0 l0,-48.36576121288692" class="basic label-container outer-path" style="" transform="translate(-61.171875, -36.548641819330385)"></path><g class="label" style="" transform="translate(-53.671875, -0.5)"><rect></rect><foreignObject width="107.34375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Request context</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d1acee20640a5-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d1acee20640a5-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d1acee20640a5-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

## 3.2 The three layers

:::tip[In simple words]
The waiter talks to the guest, the chef cooks, the storekeeper fetches from the pantry. Each has one job.
:::

:::note[Technical definition]
The **controller** (or handler) deals with HTTP, the **service** holds business logic, and the **repository** talks to storage.
:::

| Question | Controller | Service | Repository |
|---|---|---|---|
| Main job | Input and output | Business rules | Queries |
| Knows about HTTP | Yes | No | No |
| Knows about SQL | No | No | Yes |
| Calls | Service | Repositories, email, other APIs | Database, Redis |

The names behind this split: **MVC** (model, view, controller) is an older way to separate concerns. **Single responsibility** gives each layer one reason to change. **Open/closed** means you extend behaviour without editing working code. **Dependency inversion** means the service depends on a repository interface, not on one database.

The split is a design pattern, not a requirement. You could put everything in one handler. Layers make the code easier to change, test, debug and grow, because each layer talks only to the one below it.

## 3.3 The controller, step by step

:::tip[In simple words]
Open the letter, translate it, check it, tidy it, give it to the expert, post the reply.
:::

:::note[Technical definition]
The controller controls the data flow: extract, **bind** (deserialize), validate, transform, call the service, and send a response with a suitable status code.
:::

The framework gives the handler a **request** object (method, path, headers, body) and a **response** object (status, headers, body). Express passes both as parameters, and so does Go. FastAPI and Spring Boot usually pass parsed values and build the response from what you return.

1. **Extract.** Take query parameters for `GET`, the body for `POST`, `PUT` and `PATCH`, and the ID from the path.
2. **Bind.** Convert JSON to native types: a struct in Go or Rust, a dict or class in Python. In Node.js a body-parser middleware has often done it already. If it fails, answer 400 and stop.
3. **Validate.** See 3.4.
4. **Transform.** Set defaults and tidy values. With `sort` optional and defaulting to `date`, no lower layer needs an "if sort is missing" branch.
5. **Call the service** with clean data plus identity (user ID, permissions).
6. **Respond.** 200 for data, 201 for created, 204 for no body, 4xx for the client's mistake, 5xx for yours.

:::caution[Good to know]{icon="add-document"}
Do not rely on a body in `DELETE`. It has no defined meaning (RFC 9110), and some proxies reject it. Put the ID in the path.
:::

## 3.4 Validation

:::tip[In simple words]
The guard stands at the door, not in the middle of the building.
:::

:::note[Technical definition]
**Validation** checks that data has the expected **presence, type, format and meaning** before any business logic uses it. It runs after routing and before the service is called.
:::

Validate **everything** from the client: JSON body, query parameters, path parameters and headers. Check in this order: is the field present, is the type right, does the value satisfy the constraints? Each API supplies its own **schema**; a shared pipeline runs it.

| Kind | Question | Fails |
|---|---|---|
| **Type** | Is it a number? Are the items inside the array strings? | `"ten"` |
| **Syntactic** | Is it shaped like an email, a phone number, a date? | `test.com` |
| **Semantic** | Can it be true? | A birth date in the future, age 430 |
| **Complex** (cross-field) | Do the fields agree? | Two different passwords |

A cross-field rule can also be conditional: `partner` is required only when `married` is true.

```javascript
// Zod 4: one schema validates and transforms
const Signup = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  dateOfBirth: z.iso.date().refine(
    (d) => new Date(d) <= new Date(), "cannot be in the future"),
  password: z.string().min(8),
  passwordConfirmation: z.string(),
}).refine((d) => d.password === d.passwordConfirmation, {
  path: ["passwordConfirmation"],
  message: "passwords don't match",
});
```

With three wrong fields, `safeParse` reports three errors:

```text
[
  'email: Invalid email address',
  'dateOfBirth: cannot be in the future',
  "passwordConfirmation: passwords don't match"
]
```

:::caution[Good to know]{icon="add-document"}
The same tools exist elsewhere: Pydantic in Python, Bean Validation in Java, go-playground/validator in Go. For phone numbers use a library such as libphonenumber. A well-formed email may still not exist; only a confirmation mail proves it.
:::

**Why at the entry point.** Without validation, bad data travels to the database. There it either fails deep inside with a useless **500**, or is stored silently. With validation the client gets a **400** that names the field, and no work is wasted.

:::caution[Good to know]{icon="add-document"}
The video says a number sent for a `text` column makes PostgreSQL fail. A plain `INSERT ... VALUES (0)` into a `text` column in fact succeeds and stores `'0'`. So the risk is worse than an error: junk is saved quietly. Only text that is not a number, such as `'abc'`, fails in an `integer` column; `'12'` is converted.
:::

Database constraints are still worth having. API validation is the first line of defence, and constraints are the last.

**Good error replies.** Return all field errors at once, so the client fixes them in one go. (Zod runs a cross-field `.refine` only when the fields themselves are valid, so that error can arrive one try later.) Clear messages even act as documentation. Never include stack traces, SQL or secrets. For login failures stay vague ("invalid credentials").

:::caution[Good to know]{icon="add-document"}
Many APIs use **422** for data that parses but breaks a rule, and FastAPI does so by default. 400 is equally fine if you are consistent.
:::

## 3.5 Transformation

:::tip[In simple words]
Washing and cutting vegetables before cooking. The food is the same, now in the form the recipe needs.
:::

:::note[Technical definition]
**Transformation** converts client data into the form the service expects: **type casting**, defaults, **normalisation** (one standard format) and **sanitisation** (neutralising dangerous content).
:::

| Input | Transformation | Result |
|---|---|---|
| `?page=2` arrives as `"2"` | Cast | `2` |
| `sort` missing | Default | `"date"` |
| `" Asha@Mail.com "` | Trim, lowercase | `"asha@mail.com"` |
| `915550100199` | Add prefix | `+915550100199` |

Query and path values are always strings. A plain "must be a number" rule rejects `?page=2`, and that is not the client's fault. So the order is usually **cast, validate, reshape**, all in one pipeline.

```javascript
const Paging = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});
Paging.parse({ page: "2" });   // { page: 2, limit: 20 }
```

After the pipeline, pass on only the cleaned result, never the raw input.

**Trap:** In JavaScript `Number("")` is `0`, and `Boolean("false")` is `true`, because any non-empty string is true.

:::caution[Good to know]{icon="add-document"}
Sanitising input does not replace parameterised queries (SQL injection) or output encoding (XSS). See chapter 5.
:::

## 3.6 Frontend and backend validation

:::tip[In simple words]
A "staff only" sign is polite. A locked door is security. The front end is the sign, the back end is the lock.
:::

:::note[Technical definition]
Frontend validation gives instant feedback and serves **user experience**. Backend validation protects **security and data integrity** and is mandatory.
:::

| | Frontend | Backend |
|---|---|---|
| Feedback | Immediate, no request sent | After a round trip |
| Can be bypassed | Yes | No |
| Needed | For good UX | Always |

Postman, scripts, old app versions and attackers never pass through your form. Design server rules as if no client checks anything.

## 3.7 The service layer

:::tip[In simple words]
The chef cooks. The chef does not care whether the order came from a waiter, a phone call or an app.
:::

:::note[Technical definition]
The service does the actual processing. It takes data and returns data, with no status codes and no request parsing. Looking at it, you should not be able to tell that an API calls it.
:::

A service **orchestrates**: it calls several repositories or external services, merges the results and returns one answer. Some services never touch the database, for example one that only sends an email.

:::caution[Good to know]{icon="add-document"}
Because a service knows nothing about HTTP, a scheduled job, a queue worker or a unit test can call the same function. When several writes must succeed together (create the order, reduce the stock), the service is the usual place to start and commit the transaction.
:::

## 3.8 The repository layer

:::tip[In simple words]
The storekeeper fetches or stores exactly what you ask for, and nothing else.
:::

:::note[Technical definition]
A repository method takes values such as filters and sorting, builds one query, runs it and returns the result.
:::

**One method, one job.** Do not write `getBooks(optionalId)` that returns either one book or a list. Write `findAllBooks()` and `findBookById(id)`.

```javascript
// Fragment: values are parameters, column names come from a fixed list
const SORT_COLUMNS = { name: "name", date: "created_at" };
const findAllBooks = (sort) =>
  db.query(`SELECT * FROM books ORDER BY ${SORT_COLUMNS[sort]}`);
const findBookById = (id) =>
  db.query("SELECT * FROM books WHERE id = $1", [id]);
```

A column name cannot be a query parameter, so map it through an allow-list. Never paste client input into SQL.

## 3.9 Middleware

:::tip[In simple words]
One security desk at the building entrance, instead of a guard in every office.
:::

:::note[Technical definition]
**Middleware** is a function that runs between the entry point and the response. It receives the request, the response and **`next`**. It can read or change them, pass control on with `next()`, or send a response and stop the chain.
:::

Good candidates run for many or all requests and work with the request or response. Middleware removes duplicate code and rejects bad requests early, before they cost anything. All middleware is optional.

| Middleware | What it does | Can stop with |
|---|---|---|
| **CORS** | Adds allow headers for known origins (chapter 2) | The browser blocks |
| **Security headers** | Adds CSP, HSTS and others to each response | |
| **Rate limit** | Counts requests per client, for example 30 in 2 seconds | 429 |
| **Logging, monitoring** | Records method, path, status, duration | |
| **Authentication** | Verifies the token, saves the user in the context | 401 |
| **Permission check** | Compares the role with the route | 403 |
| **Body parsing** | JSON to native types | 400 |
| **Compression** | gzip or Brotli for large replies | |
| **Error handler** | Turns any error into one structured reply | 4xx or 5xx |

:::caution[Good to know]{icon="add-document"}
With several server instances, keep rate-limit counters in a shared store such as Redis, and send `Retry-After` with a 429. Many users can share one IP address. Never log passwords, tokens or card numbers.
:::

**The global error handler** receives errors from every layer and decides whose fault it was. A client error gets 4xx with a message and a code. Anything else gets a 500 with a safe, general message, and the details go to the log.

```javascript
// Express: four parameters, registered last
app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);   // full detail, for the log only
  res.status(status).json({
    code: err.code ?? "INTERNAL_ERROR",
    message: status < 500 ? err.message : "Something went wrong",
  });
});
```

## 3.10 Middleware order

:::tip[In simple words]
Socks before shoes. The same steps in another order give another result.
:::

:::note[Technical definition]
Middleware runs in the sequence in which `next()` passes control, so the order decides what each step can see, stop or change.
:::

The video's order: CORS, logging, authentication, routing, route-specific checks, handler, and error handling last. Permission checks need the user, so they come after authentication. Rate limiting goes before expensive work.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 3.10 Middleware order" style="--w:855px"><svg id="d356416a8f09e" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width: 855px;" viewBox="-50 -10 855 471" role="graphics-document document" aria-roledescription="sequence"><g><rect x="605" y="385" fill="#eaeaea" stroke="#666" width="150" height="65" name="H" rx="3" ry="3" class="actor actor-bottom"></rect><text x="680" y="417.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="680" dy="0">Handler</tspan></text></g><g><rect x="404" y="385" fill="#eaeaea" stroke="#666" width="151" height="65" name="B" rx="3" ry="3" class="actor actor-bottom"></rect><text x="479.5" y="417.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="479.5" dy="0">Inner middleware</tspan></text></g><g><rect x="200" y="385" fill="#eaeaea" stroke="#666" width="154" height="65" name="A" rx="3" ry="3" class="actor actor-bottom"></rect><text x="277" y="417.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="277" dy="0">Outer middleware</tspan></text></g><g><rect x="0" y="385" fill="#eaeaea" stroke="#666" width="150" height="65" name="C" rx="3" ry="3" class="actor actor-bottom"></rect><text x="75" y="417.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Client</tspan></text></g><g><line id="actor11" x1="680" y1="65" x2="680" y2="385" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="H" data-et="life-line" data-id="H"></line><g id="root-11" data-et="participant" data-type="participant" data-id="H"><rect x="605" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="H" rx="3" ry="3" class="actor actor-top"></rect><text x="680" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="680" dy="0">Handler</tspan></text></g></g><g><line id="actor10" x1="479.5" y1="65" x2="479.5" y2="385" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="B" data-et="life-line" data-id="B"></line><g id="root-10" data-et="participant" data-type="participant" data-id="B"><rect x="404" y="0" fill="#eaeaea" stroke="#666" width="151" height="65" name="B" rx="3" ry="3" class="actor actor-top"></rect><text x="479.5" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="479.5" dy="0">Inner middleware</tspan></text></g></g><g><line id="actor9" x1="277" y1="65" x2="277" y2="385" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="A" data-et="life-line" data-id="A"></line><g id="root-9" data-et="participant" data-type="participant" data-id="A"><rect x="200" y="0" fill="#eaeaea" stroke="#666" width="154" height="65" name="A" rx="3" ry="3" class="actor actor-top"></rect><text x="277" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="277" dy="0">Outer middleware</tspan></text></g></g><g><line id="actor8" x1="75" y1="65" x2="75" y2="385" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="C" data-et="life-line" data-id="C"></line><g id="root-8" data-et="participant" data-type="participant" data-id="C"><rect x="0" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="C" rx="3" ry="3" class="actor actor-top"></rect><text x="75" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Client</tspan></text></g></g><style>#d356416a8f09e{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d356416a8f09e .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d356416a8f09e .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d356416a8f09e .error-icon{fill:var(--d-fill-3);}#d356416a8f09e .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d356416a8f09e .edge-thickness-normal{stroke-width:1px;}#d356416a8f09e .edge-thickness-thick{stroke-width:3.5px;}#d356416a8f09e .edge-pattern-solid{stroke-dasharray:0;}#d356416a8f09e .edge-thickness-invisible{stroke-width:0;fill:none;}#d356416a8f09e .edge-pattern-dashed{stroke-dasharray:3;}#d356416a8f09e .edge-pattern-dotted{stroke-dasharray:2;}#d356416a8f09e .marker{fill:var(--d-line);stroke:var(--d-line);}#d356416a8f09e .marker.cross{stroke:var(--d-line);}#d356416a8f09e svg{font-family:Inter Variable;font-size:14px;}#d356416a8f09e p{margin:0;}#d356416a8f09e .actor{stroke:var(--d-border);fill:var(--d-fill);stroke-width:1;}#d356416a8f09e rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d356416a8f09e rect.note[data-look="neo"]{stroke:var(--d-border);fill:var(--d-fill-2);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d356416a8f09e text.actor&gt;tspan{fill:var(--d-text);stroke:none;}#d356416a8f09e .actor-line{stroke:var(--d-line);}#d356416a8f09e .innerArc{stroke-width:1.5;stroke-dasharray:none;}#d356416a8f09e .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:var(--d-text);}#d356416a8f09e .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:var(--d-text);}#d356416a8f09e [id$="-arrowhead"] path{fill:var(--d-text);stroke:var(--d-text);}#d356416a8f09e .sequenceNumber{fill:#7e7d7c;}#d356416a8f09e [id$="-sequencenumber"]{fill:var(--d-text);}#d356416a8f09e [id$="-crosshead"] path{fill:var(--d-text);stroke:var(--d-text);}#d356416a8f09e .messageText{fill:var(--d-text);stroke:none;}#d356416a8f09e .labelBox{stroke:var(--d-border);fill:var(--d-fill-2);filter:none;}#d356416a8f09e .labelText,#d356416a8f09e .labelText&gt;tspan{fill:var(--d-text);stroke:none;}#d356416a8f09e .loopText,#d356416a8f09e .loopText&gt;tspan{fill:var(--d-text);stroke:none;}#d356416a8f09e .sectionTitle,#d356416a8f09e .sectionTitle&gt;tspan{fill:var(--d-text);stroke:none;}#d356416a8f09e .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:var(--d-border);fill:var(--d-border);}#d356416a8f09e .note{stroke:var(--d-border);fill:var(--d-fill-2);}#d356416a8f09e .noteText,#d356416a8f09e .noteText&gt;tspan{fill:var(--d-text);stroke:none;font-weight:normal;}#d356416a8f09e .activation0{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d356416a8f09e .activation1{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d356416a8f09e .activation2{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d356416a8f09e .actorPopupMenu{position:absolute;}#d356416a8f09e .actorPopupMenuPanel{position:absolute;fill:var(--d-fill);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#d356416a8f09e .actor-man circle,#d356416a8f09e line{fill:var(--d-fill);stroke-width:2px;}#d356416a8f09e g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:var(--d-border);}#d356416a8f09e .node .neo-node{stroke:var(--d-border);}#d356416a8f09e [data-look="neo"].node rect,#d356416a8f09e [data-look="neo"].cluster rect,#d356416a8f09e [data-look="neo"].node polygon{stroke:url(#d356416a8f09e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d356416a8f09e [data-look="neo"].swimlane.cluster rect{filter:none;}#d356416a8f09e [data-look="neo"].node path{stroke:url(#d356416a8f09e-gradient);stroke-width:1px;}#d356416a8f09e [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d356416a8f09e [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d356416a8f09e [data-look="neo"].node circle{stroke:url(#d356416a8f09e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d356416a8f09e [data-look="neo"].node circle .state-start{fill:#000000;}#d356416a8f09e [data-look="neo"].icon-shape .icon{fill:url(#d356416a8f09e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d356416a8f09e [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d356416a8f09e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d356416a8f09e :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g></g><defs><symbol id="d356416a8f09e-computer" width="24" height="24"><path transform="scale(.5)" d="M2 2v13h20v-13h-20zm18 11h-16v-9h16v9zm-10.228 6l.466-1h3.524l.467 1h-4.457zm14.228 3h-24l2-6h2.104l-1.33 4h18.45l-1.297-4h2.073l2 6zm-5-10h-14v-7h14v7z"></path></symbol></defs><defs><symbol id="d356416a8f09e-database" fill-rule="evenodd" clip-rule="evenodd"><path transform="scale(.5)" d="M12.258.001l.256.004.255.005.253.008.251.01.249.012.247.015.246.016.242.019.241.02.239.023.236.024.233.027.231.028.229.031.225.032.223.034.22.036.217.038.214.04.211.041.208.043.205.045.201.046.198.048.194.05.191.051.187.053.183.054.18.056.175.057.172.059.168.06.163.061.16.063.155.064.15.066.074.033.073.033.071.034.07.034.069.035.068.035.067.035.066.035.064.036.064.036.062.036.06.036.06.037.058.037.058.037.055.038.055.038.053.038.052.038.051.039.05.039.048.039.047.039.045.04.044.04.043.04.041.04.04.041.039.041.037.041.036.041.034.041.033.042.032.042.03.042.029.042.027.042.026.043.024.043.023.043.021.043.02.043.018.044.017.043.015.044.013.044.012.044.011.045.009.044.007.045.006.045.004.045.002.045.001.045v17l-.001.045-.002.045-.004.045-.006.045-.007.045-.009.044-.011.045-.012.044-.013.044-.015.044-.017.043-.018.044-.02.043-.021.043-.023.043-.024.043-.026.043-.027.042-.029.042-.03.042-.032.042-.033.042-.034.041-.036.041-.037.041-.039.041-.04.041-.041.04-.043.04-.044.04-.045.04-.047.039-.048.039-.05.039-.051.039-.052.038-.053.038-.055.038-.055.038-.058.037-.058.037-.06.037-.06.036-.062.036-.064.036-.064.036-.066.035-.067.035-.068.035-.069.035-.07.034-.071.034-.073.033-.074.033-.15.066-.155.064-.16.063-.163.061-.168.06-.172.059-.175.057-.18.056-.183.054-.187.053-.191.051-.194.05-.198.048-.201.046-.205.045-.208.043-.211.041-.214.04-.217.038-.22.036-.223.034-.225.032-.229.031-.231.028-.233.027-.236.024-.239.023-.241.02-.242.019-.246.016-.247.015-.249.012-.251.01-.253.008-.255.005-.256.004-.258.001-.258-.001-.256-.004-.255-.005-.253-.008-.251-.01-.249-.012-.247-.015-.245-.016-.243-.019-.241-.02-.238-.023-.236-.024-.234-.027-.231-.028-.228-.031-.226-.032-.223-.034-.22-.036-.217-.038-.214-.04-.211-.041-.208-.043-.204-.045-.201-.046-.198-.048-.195-.05-.19-.051-.187-.053-.184-.054-.179-.056-.176-.057-.172-.059-.167-.06-.164-.061-.159-.063-.155-.064-.151-.066-.074-.033-.072-.033-.072-.034-.07-.034-.069-.035-.068-.035-.067-.035-.066-.035-.064-.036-.063-.036-.062-.036-.061-.036-.06-.037-.058-.037-.057-.037-.056-.038-.055-.038-.053-.038-.052-.038-.051-.039-.049-.039-.049-.039-.046-.039-.046-.04-.044-.04-.043-.04-.041-.04-.04-.041-.039-.041-.037-.041-.036-.041-.034-.041-.033-.042-.032-.042-.03-.042-.029-.042-.027-.042-.026-.043-.024-.043-.023-.043-.021-.043-.02-.043-.018-.044-.017-.043-.015-.044-.013-.044-.012-.044-.011-.045-.009-.044-.007-.045-.006-.045-.004-.045-.002-.045-.001-.045v-17l.001-.045.002-.045.004-.045.006-.045.007-.045.009-.044.011-.045.012-.044.013-.044.015-.044.017-.043.018-.044.02-.043.021-.043.023-.043.024-.043.026-.043.027-.042.029-.042.03-.042.032-.042.033-.042.034-.041.036-.041.037-.041.039-.041.04-.041.041-.04.043-.04.044-.04.046-.04.046-.039.049-.039.049-.039.051-.039.052-.038.053-.038.055-.038.056-.038.057-.037.058-.037.06-.037.061-.036.062-.036.063-.036.064-.036.066-.035.067-.035.068-.035.069-.035.07-.034.072-.034.072-.033.074-.033.151-.066.155-.064.159-.063.164-.061.167-.06.172-.059.176-.057.179-.056.184-.054.187-.053.19-.051.195-.05.198-.048.201-.046.204-.045.208-.043.211-.041.214-.04.217-.038.22-.036.223-.034.226-.032.228-.031.231-.028.234-.027.236-.024.238-.023.241-.02.243-.019.245-.016.247-.015.249-.012.251-.01.253-.008.255-.005.256-.004.258-.001.258.001zm-9.258 20.499v.01l.001.021.003.021.004.022.005.021.006.022.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.023.018.024.019.024.021.024.022.025.023.024.024.025.052.049.056.05.061.051.066.051.07.051.075.051.079.052.084.052.088.052.092.052.097.052.102.051.105.052.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.048.144.049.147.047.152.047.155.047.16.045.163.045.167.043.171.043.176.041.178.041.183.039.187.039.19.037.194.035.197.035.202.033.204.031.209.03.212.029.216.027.219.025.222.024.226.021.23.02.233.018.236.016.24.015.243.012.246.01.249.008.253.005.256.004.259.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.021.224-.024.22-.026.216-.027.212-.028.21-.031.205-.031.202-.034.198-.034.194-.036.191-.037.187-.039.183-.04.179-.04.175-.042.172-.043.168-.044.163-.045.16-.046.155-.046.152-.047.148-.048.143-.049.139-.049.136-.05.131-.05.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.053.083-.051.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.05.023-.024.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.023.01-.022.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.127l-.077.055-.08.053-.083.054-.085.053-.087.052-.09.052-.093.051-.095.05-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.045-.118.044-.12.043-.122.042-.124.042-.126.041-.128.04-.13.04-.132.038-.134.038-.135.037-.138.037-.139.035-.142.035-.143.034-.144.033-.147.032-.148.031-.15.03-.151.03-.153.029-.154.027-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.01-.179.008-.179.008-.181.006-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.006-.179-.008-.179-.008-.178-.01-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.027-.153-.029-.151-.03-.15-.03-.148-.031-.146-.032-.145-.033-.143-.034-.141-.035-.14-.035-.137-.037-.136-.037-.134-.038-.132-.038-.13-.04-.128-.04-.126-.041-.124-.042-.122-.042-.12-.044-.117-.043-.116-.045-.113-.045-.112-.046-.109-.047-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.05-.093-.052-.09-.051-.087-.052-.085-.053-.083-.054-.08-.054-.077-.054v4.127zm0-5.654v.011l.001.021.003.021.004.021.005.022.006.022.007.022.009.022.01.022.011.023.012.023.013.023.015.024.016.023.017.024.018.024.019.024.021.024.022.024.023.025.024.024.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.052.11.051.114.051.119.052.123.05.127.051.131.05.135.049.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.044.171.042.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.022.23.02.233.018.236.016.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.012.241-.015.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.048.139-.05.136-.049.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.051.051-.049.023-.025.023-.024.021-.025.02-.024.019-.024.018-.024.017-.024.015-.023.014-.023.013-.024.012-.022.01-.023.01-.023.008-.022.006-.022.006-.022.004-.021.004-.022.001-.021.001-.021v-4.139l-.077.054-.08.054-.083.054-.085.052-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.044-.118.044-.12.044-.122.042-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.035-.143.033-.144.033-.147.033-.148.031-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.009-.179.009-.179.007-.181.007-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.007-.179-.007-.179-.009-.178-.009-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.031-.146-.033-.145-.033-.143-.033-.141-.035-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.04-.126-.041-.124-.042-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.051-.093-.051-.09-.051-.087-.053-.085-.052-.083-.054-.08-.054-.077-.054v4.139zm0-5.666v.011l.001.02.003.022.004.021.005.022.006.021.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.024.018.023.019.024.021.025.022.024.023.024.024.025.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.051.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.043.171.043.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.021.23.02.233.018.236.017.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.013.241-.014.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.049.139-.049.136-.049.131-.051.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.049.023-.025.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.022.01-.023.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.153l-.077.054-.08.054-.083.053-.085.053-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.048-.105.048-.106.048-.109.046-.111.046-.114.046-.115.044-.118.044-.12.043-.122.043-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.034-.143.034-.144.033-.147.032-.148.032-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.024-.161.024-.162.023-.163.023-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.01-.178.01-.179.009-.179.007-.181.006-.182.006-.182.004-.184.003-.184.001-.185.001-.185-.001-.184-.001-.184-.003-.182-.004-.182-.006-.181-.006-.179-.007-.179-.009-.178-.01-.176-.01-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.023-.162-.023-.161-.024-.159-.024-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.032-.146-.032-.145-.033-.143-.034-.141-.034-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.041-.126-.041-.124-.041-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.048-.105-.048-.102-.048-.1-.05-.097-.049-.095-.051-.093-.051-.09-.052-.087-.052-.085-.053-.083-.053-.08-.054-.077-.054v4.153zm8.74-8.179l-.257.004-.254.005-.25.008-.247.011-.244.012-.241.014-.237.016-.233.018-.231.021-.226.022-.224.023-.22.026-.216.027-.212.028-.21.031-.205.032-.202.033-.198.034-.194.036-.191.038-.187.038-.183.04-.179.041-.175.042-.172.043-.168.043-.163.045-.16.046-.155.046-.152.048-.148.048-.143.048-.139.049-.136.05-.131.05-.126.051-.123.051-.118.051-.114.052-.11.052-.106.052-.101.052-.096.052-.092.052-.088.052-.083.052-.079.052-.074.051-.07.052-.065.051-.06.05-.056.05-.051.05-.023.025-.023.024-.021.024-.02.025-.019.024-.018.024-.017.023-.015.024-.014.023-.013.023-.012.023-.01.023-.01.022-.008.022-.006.023-.006.021-.004.022-.004.021-.001.021-.001.021.001.021.001.021.004.021.004.022.006.021.006.023.008.022.01.022.01.023.012.023.013.023.014.023.015.024.017.023.018.024.019.024.02.025.021.024.023.024.023.025.051.05.056.05.06.05.065.051.07.052.074.051.079.052.083.052.088.052.092.052.096.052.101.052.106.052.11.052.114.052.118.051.123.051.126.051.131.05.136.05.139.049.143.048.148.048.152.048.155.046.16.046.163.045.168.043.172.043.175.042.179.041.183.04.187.038.191.038.194.036.198.034.202.033.205.032.21.031.212.028.216.027.22.026.224.023.226.022.231.021.233.018.237.016.241.014.244.012.247.011.25.008.254.005.257.004.26.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.022.224-.023.22-.026.216-.027.212-.028.21-.031.205-.032.202-.033.198-.034.194-.036.191-.038.187-.038.183-.04.179-.041.175-.042.172-.043.168-.043.163-.045.16-.046.155-.046.152-.048.148-.048.143-.048.139-.049.136-.05.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.05.051-.05.023-.025.023-.024.021-.024.02-.025.019-.024.018-.024.017-.023.015-.024.014-.023.013-.023.012-.023.01-.023.01-.022.008-.022.006-.023.006-.021.004-.022.004-.021.001-.021.001-.021-.001-.021-.001-.021-.004-.021-.004-.022-.006-.021-.006-.023-.008-.022-.01-.022-.01-.023-.012-.023-.013-.023-.014-.023-.015-.024-.017-.023-.018-.024-.019-.024-.02-.025-.021-.024-.023-.024-.023-.025-.051-.05-.056-.05-.06-.05-.065-.051-.07-.052-.074-.051-.079-.052-.083-.052-.088-.052-.092-.052-.096-.052-.101-.052-.106-.052-.11-.052-.114-.052-.118-.051-.123-.051-.126-.051-.131-.05-.136-.05-.139-.049-.143-.048-.148-.048-.152-.048-.155-.046-.16-.046-.163-.045-.168-.043-.172-.043-.175-.042-.179-.041-.183-.04-.187-.038-.191-.038-.194-.036-.198-.034-.202-.033-.205-.032-.21-.031-.212-.028-.216-.027-.22-.026-.224-.023-.226-.022-.231-.021-.233-.018-.237-.016-.241-.014-.244-.012-.247-.011-.25-.008-.254-.005-.257-.004-.26-.001-.26.001z"></path></symbol></defs><defs><symbol id="d356416a8f09e-clock" width="24" height="24"><path transform="scale(.5)" d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10-10-4.486-10-10 4.486-10 10-10zm0-2c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.848 12.459c.202.038.202.333.001.372-1.907.361-6.045 1.111-6.547 1.111-.719 0-1.301-.582-1.301-1.301 0-.512.77-5.447 1.125-7.445.034-.192.312-.181.343.014l.985 6.238 5.394 1.011z"></path></symbol></defs><defs><marker id="d356416a8f09e-arrowhead" refX="7.9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M -1 0 L 10 5 L 0 10 z"></path></marker></defs><defs><marker id="d356416a8f09e-crosshead" markerWidth="15" markerHeight="8" orient="auto" refX="4" refY="4.5"><path fill="none" stroke="#000000" stroke-width="1pt" d="M 1,2 L 6,7 M 6,2 L 1,7" style="stroke-dasharray: 0, 0;"></path></marker></defs><defs><marker id="d356416a8f09e-filled-head" refX="15.5" refY="7" markerWidth="20" markerHeight="28" orient="auto"><path d="M 18,7 L9,13 L14,7 L9,1 Z"></path></marker></defs><defs><marker id="d356416a8f09e-sequencenumber" refX="15" refY="15" markerWidth="60" markerHeight="40" orient="auto"><circle cx="15" cy="15" r="6"></circle></marker></defs><defs><marker id="d356416a8f09e-solidTopArrowHead" refX="7.9" refY="7.25" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 8 L 0 8 z"></path></marker></defs><defs><marker id="d356416a8f09e-solidBottomArrowHead" refX="7.9" refY="0.75" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 0 L 0 8 z"></path></marker></defs><defs><marker id="d356416a8f09e-stickTopArrowHead" refX="7.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 7 7" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><defs><marker id="d356416a8f09e-stickBottomArrowHead" refX="7.5" refY="0" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 7 L 7 0" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><text x="175" y="80" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">request</text><line x1="76" y1="115" x2="273" y2="115" class="messageLine0" data-et="message" data-id="i0" data-from="C" data-to="A" stroke-width="2" stroke="none" marker-end="url(#d356416a8f09e-arrowhead)" style="fill: none;"></line><text x="377" y="130" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">next</text><line x1="278" y1="165" x2="475.5" y2="165" class="messageLine0" data-et="message" data-id="i1" data-from="A" data-to="B" stroke-width="2" stroke="none" marker-end="url(#d356416a8f09e-arrowhead)" style="fill: none;"></line><text x="578" y="180" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">next</text><line x1="480.5" y1="215" x2="676" y2="215" class="messageLine0" data-et="message" data-id="i2" data-from="B" data-to="H" stroke-width="2" stroke="none" marker-end="url(#d356416a8f09e-arrowhead)" style="fill: none;"></line><text x="581" y="230" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">response</text><line x1="679" y1="265" x2="483.5" y2="265" class="messageLine1" data-et="message" data-id="i3" data-from="H" data-to="B" stroke-width="2" stroke="none" marker-end="url(#d356416a8f09e-arrowhead)" style="stroke-dasharray: 3, 3; fill: none;"></line><text x="380" y="280" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">return</text><line x1="478.5" y1="315" x2="281" y2="315" class="messageLine1" data-et="message" data-id="i4" data-from="B" data-to="A" stroke-width="2" stroke="none" marker-end="url(#d356416a8f09e-arrowhead)" style="stroke-dasharray: 3, 3; fill: none;"></line><text x="178" y="330" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">response</text><line x1="276" y1="365" x2="79" y2="365" class="messageLine1" data-et="message" data-id="i5" data-from="A" data-to="C" stroke-width="2" stroke="none" marker-end="url(#d356416a8f09e-arrowhead)" style="stroke-dasharray: 3, 3; fill: none;"></line></svg></div>

:::caution[Good to know]{icon="add-document"}
"Error handler last" is true for **Express**, where an error travels forward to a handler registered after the routes. In **onion-style** stacks (Go, Koa, FastAPI) the response returns through each layer, so the error wrapper must be **outermost**. That means registered first in Koa and most Go routers, but **added last in FastAPI**, where the last middleware added is the outermost. The real rule: place it where errors from all other layers reach it. A common onion order is recovery, request ID, logging, security headers, CORS, rate limit, authentication, body parsing, authorization, handler.
:::

## 3.11 Request context

:::tip[In simple words]
A hospital file that follows one patient from desk to desk. The next patient gets a new, empty file.
:::

:::note[Technical definition]
**Request context** is key-value state scoped to **one request**, readable and writable by the middleware and handlers that process it.
:::

It keeps parts **loosely coupled**: authentication writes the user, and the handler reads it. Neither calls the other.

| Stack | Where it lives |
|---|---|
| Go | `context.Context` from `r.Context()` |
| Express | `res.locals` or `AsyncLocalStorage` |
| FastAPI | `request.state`, `contextvars` |
| Spring | Request attributes, `SecurityContextHolder` |

**Use 1: identity.** The authentication middleware verifies the token and saves the user ID, role and permissions. Handlers take the identity from the context, **never from the request body**. Otherwise a malicious client could send another user's ID.

**Use 2: request ID.** An early middleware creates a unique ID, adds it to every log line and sends it to other services in a header such as `X-Request-ID`. You can then follow one request through many services.

:::caution[Good to know]{icon="add-document"}
For full distributed tracing the standard is the W3C `traceparent` header, used by OpenTelemetry (chapter 8).
:::

**Use 3: deadlines and cancellation.** The context carries a time limit to slow external calls, so your server does not hang forever.

```go
// Fragment: Go
ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
defer cancel()
req, err := http.NewRequestWithContext(ctx, "GET", url, nil)
```

```javascript
// Fragment: JavaScript
await fetch(url, { signal: AbortSignal.timeout(5000) });
```

## 3.12 Everything together

The example server uses these ideas in plain Node: a middleware chain, a context, a validation pipeline and three layers. Part of its output:

```text
wrong type, future date
  log req-3 user=7 POST 400
  400 {"code":"VALIDATION_FAILED"}
    - title: expected string, got number
    - publishedOn: cannot be in the future
valid, tries to send userId 999
  log req-5 user=7 POST 201
  201 {"id":1,"title":"Clean Code","publishedOn":"2008-08-01","addedBy":7}
bug inside the service
  log req-8 user=7 POST 500
  500 {"code":"INTERNAL_ERROR"}
```

The client tried to send user 999, but the row says 7, because the ID came from the context. The last error hides its real message.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Backend from First Principles](https://www.youtube.com/watch?v=0Rwb4Xmlcwc) by Sriniously and [API Design and Architecture](https://www.youtube.com/watch?v=XvFmUE-36Kc) by Caleb Curry, with corrections and additions.

</div>
