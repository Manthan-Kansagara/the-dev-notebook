---
title: "Architecture, queues and processes"
description: "A house can be one open room, floors with a job each, or a row of separate cottages. The floor plan decides what is easy to change later."
head: [{"tag":"title","content":"Architecture, queues and processes | High Level Design notes"},{"tag":"style","content":"html:root{--hue:15}"}]
sidebar: {"label":"6. Architecture, queues and processes","order":6}
---

<nav class="doc-tabs" aria-label="High Level Design documents" data-pagefind-ignore><a href="/high-level-design/handbook/" aria-current="true">Handbook</a><a href="/high-level-design/interview/">Interview</a><a href="/high-level-design/visual/">Visual guide</a><a href="/high-level-design/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>27 system designs</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/High_Level_Design_Learning_Handbook.pdf">Handbook PDF</a></p>

## 6.1 Architecture patterns: the map

:::tip[In simple words]
A house can be one open room, floors with a job each, or a row of separate cottages. The floor plan decides what is easy to change later.
:::

:::note[Technical definition]
An **architecture pattern** is a proven way to divide a system into parts and to fix how those parts depend on and talk to each other.
:::

Without a structure, every part calls every other part, and a small change breaks things far away. Each pattern answers two questions: **where are the boundaries**, and **how do the parts communicate**?

| Pattern | Main strength | Main cost | Good fit |
|---|---|---|---|
| Layered | Clear separation, familiar | Pass-through code; changes cross layers | Typical business applications |
| Event-driven | Loose coupling, absorbs bursts | Hard to trace, eventual consistency | Many reactions to one fact |
| CQRS | Reads and writes scaled apart | Two models, often stale reads | Very different read and write needs |
| Microkernel | Extensible by plug-ins | The plug-in interface is hard to change | IDEs, browsers, products with add-ons |
| Monolith | Simplest to build and run | Scales and deploys as one | New products, small teams |
| Modular monolith | Simple operations, real boundaries | Needs discipline | Growing products |
| Microservices | Independent deploy and scale | Operational and data complexity | Large organisations, uneven load |

They combine: a microservice is often layered inside, and services often talk through events. No pattern is best. Choose from the requirements, the team size and the context, and start as simple as they allow.

## 6.2 Layered, microkernel and CQRS

:::tip[In simple words]
Layers are floors in a building. A microkernel is a phone with apps. CQRS is one counter for orders and another for questions.
:::

**Layered architecture** splits code into **presentation**, **business logic** and **data access**. A layer uses only the layer below, through an interface, so changing the database does not rewrite the screens. The cost: simple requests pass through layers that add nothing, and one feature often touches every layer.

**Model-View-Presenter (MVP)** uses the same idea for user interfaces. The Model holds data and logic, the View displays, and the Presenter sits between them. It is a UI pattern, usually inside the presentation layer.

**Microkernel (plug-in) architecture** keeps a small **core** and adds everything else as **plug-ins** through a defined interface. In a microkernel operating system, the kernel does the basics, such as inter-process communication, and other functions run outside it. The Eclipse IDE is an application example: plug-ins bring Java tools and Git support.

**Trap:** plug-ins do not always isolate failures. A service in its own process can crash alone. A plug-in loaded into the core's process, as in Eclipse, can hang or crash everything.

:::note[Technical definition]
**CQRS** (Command Query Responsibility Segregation) separates **commands**, which change data, from **queries**, which read it. Each side can have its own model and store.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 6.2 Layered, microkernel and CQRS" style="--w:745px"><svg id="d9388f2f978c1" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 745.125px;" viewBox="0 0 745.125 284.7978515625" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d9388f2f978c1{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d9388f2f978c1 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d9388f2f978c1 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d9388f2f978c1 .error-icon{fill:var(--d-fill-3);}#d9388f2f978c1 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d9388f2f978c1 .edge-thickness-normal{stroke-width:1px;}#d9388f2f978c1 .edge-thickness-thick{stroke-width:3.5px;}#d9388f2f978c1 .edge-pattern-solid{stroke-dasharray:0;}#d9388f2f978c1 .edge-thickness-invisible{stroke-width:0;fill:none;}#d9388f2f978c1 .edge-pattern-dashed{stroke-dasharray:3;}#d9388f2f978c1 .edge-pattern-dotted{stroke-dasharray:2;}#d9388f2f978c1 .marker{fill:var(--d-line);stroke:var(--d-line);}#d9388f2f978c1 .marker.cross{stroke:var(--d-line);}#d9388f2f978c1 svg{font-family:Inter Variable;font-size:14px;}#d9388f2f978c1 p{margin:0;}#d9388f2f978c1 .label{font-family:Inter Variable;color:var(--d-text);}#d9388f2f978c1 .cluster-label text{fill:var(--d-text);}#d9388f2f978c1 .cluster-label span{color:var(--d-text);}#d9388f2f978c1 .cluster-label span p{background-color:transparent;}#d9388f2f978c1 .label text,#d9388f2f978c1 span{fill:var(--d-text);color:var(--d-text);}#d9388f2f978c1 .node rect,#d9388f2f978c1 .node circle,#d9388f2f978c1 .node ellipse,#d9388f2f978c1 .node polygon,#d9388f2f978c1 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d9388f2f978c1 .rough-node .label text,#d9388f2f978c1 .node .label text,#d9388f2f978c1 .image-shape .label,#d9388f2f978c1 .icon-shape .label{text-anchor:middle;}#d9388f2f978c1 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d9388f2f978c1 .rough-node .label,#d9388f2f978c1 .node .label,#d9388f2f978c1 .image-shape .label,#d9388f2f978c1 .icon-shape .label{text-align:center;}#d9388f2f978c1 .node.clickable{cursor:pointer;}#d9388f2f978c1 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d9388f2f978c1 .arrowheadPath{fill:#0b0b0b;}#d9388f2f978c1 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d9388f2f978c1 .flowchart-link{stroke:var(--d-line);fill:none;}#d9388f2f978c1 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d9388f2f978c1 .edgeLabel p{background-color:var(--d-fill-3);}#d9388f2f978c1 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d9388f2f978c1 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d9388f2f978c1 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d9388f2f978c1 .cluster text{fill:var(--d-text);}#d9388f2f978c1 .cluster span{color:var(--d-text);}#d9388f2f978c1 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d9388f2f978c1 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d9388f2f978c1 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d9388f2f978c1 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d9388f2f978c1 rect.text{fill:none;stroke-width:0;}#d9388f2f978c1 .icon-shape,#d9388f2f978c1 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d9388f2f978c1 .icon-shape p,#d9388f2f978c1 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d9388f2f978c1 .icon-shape .label rect,#d9388f2f978c1 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d9388f2f978c1 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d9388f2f978c1 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d9388f2f978c1 .node .neo-node{stroke:var(--d-border);}#d9388f2f978c1 [data-look="neo"].node rect,#d9388f2f978c1 [data-look="neo"].cluster rect,#d9388f2f978c1 [data-look="neo"].node polygon{stroke:url(#d9388f2f978c1-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9388f2f978c1 [data-look="neo"].swimlane.cluster rect{filter:none;}#d9388f2f978c1 [data-look="neo"].node path{stroke:url(#d9388f2f978c1-gradient);stroke-width:1px;}#d9388f2f978c1 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9388f2f978c1 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d9388f2f978c1 [data-look="neo"].node circle{stroke:url(#d9388f2f978c1-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9388f2f978c1 [data-look="neo"].node circle .state-start{fill:#000000;}#d9388f2f978c1 [data-look="neo"].icon-shape .icon{fill:url(#d9388f2f978c1-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9388f2f978c1 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d9388f2f978c1-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9388f2f978c1 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d9388f2f978c1_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d9388f2f978c1_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d9388f2f978c1_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d9388f2f978c1_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d9388f2f978c1_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9388f2f978c1_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9388f2f978c1_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9388f2f978c1_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9388f2f978c1_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d9388f2f978c1_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d9388f2f978c1_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d9388f2f978c1_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M106.031,123.178L115.667,118.623C125.302,114.068,144.573,104.958,163.177,100.403C181.781,95.848,199.719,95.848,208.688,95.848L217.656,95.848" id="d9388f2f978c1-L_C_W_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_W_0" data-points="W3sieCI6MTA2LjAzMTI1LCJ5IjoxMjMuMTc3NjI2NjQxNzQ0ODJ9LHsieCI6MTYzLjg0Mzc1LCJ5Ijo5NS44NDgzODg2NzE4NzV9LHsieCI6MjIxLjY1NjI1LCJ5Ijo5NS44NDgzODg2NzE4NzV9XQ==" data-look="classic" marker-end="url(#d9388f2f978c1_flowchart-v2-pointEnd)"></path><path d="M349.925,70.348L360.276,65.523C370.627,60.699,391.329,51.049,413.125,46.224C434.922,41.399,457.813,41.399,469.258,41.399L480.703,41.399" id="d9388f2f978c1-L_W_WDB_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_W_WDB_0" data-points="W3sieCI6MzQ5LjkyNDg2ODE0ODE4OTY2LCJ5Ijo3MC4zNDgzODg2NzE4NzV9LHsieCI6NDEyLjAzMTI1LCJ5Ijo0MS4zOTg5MjU3ODEyNX0seyJ4Ijo0ODQuNzAzMTI1LCJ5Ijo0MS4zOTg5MjU3ODEyNX1d" data-look="classic" marker-end="url(#d9388f2f978c1_flowchart-v2-pointEnd)"></path><path d="M349.925,121.348L360.276,126.173C370.627,130.998,391.329,140.648,410.379,145.473C429.43,150.298,446.828,150.298,455.527,150.298L464.227,150.298" id="d9388f2f978c1-L_W_U_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_W_U_0" data-points="W3sieCI6MzQ5LjkyNDg2ODE0ODE4OTY2LCJ5IjoxMjEuMzQ4Mzg4NjcxODc1fSx7IngiOjQxMi4wMzEyNSwieSI6MTUwLjI5Nzg1MTU2MjV9LHsieCI6NDY4LjIyNjU2MjUsInkiOjE1MC4yOTc4NTE1NjI1fV0=" data-look="classic" marker-end="url(#d9388f2f978c1_flowchart-v2-pointEnd)"></path><path d="M588.273,150.298L594.598,150.298C600.922,150.298,613.57,150.298,623.624,154.588C633.677,158.879,641.136,167.46,644.865,171.75L648.595,176.041" id="d9388f2f978c1-L_U_RDB_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_U_RDB_0" data-points="W3sieCI6NTg4LjI3MzQzNzUsInkiOjE1MC4yOTc4NTE1NjI1fSx7IngiOjYyNi4yMTg3NSwieSI6MTUwLjI5Nzg1MTU2MjV9LHsieCI6NjUxLjIxODc1LCJ5IjoxNzkuMDU5ODI1MzA5NTExMjd9XQ==" data-look="classic" marker-end="url(#d9388f2f978c1_flowchart-v2-pointEnd)"></path><path d="M601.219,251.298L605.385,251.298C609.552,251.298,617.885,251.298,625.781,247.007C633.677,242.717,641.136,234.136,644.865,229.845L648.595,225.555" id="d9388f2f978c1-L_R_RDB_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_R_RDB_0" data-points="W3sieCI6NjAxLjIxODc1LCJ5IjoyNTEuMjk3ODUxNTYyNX0seyJ4Ijo2MjYuMjE4NzUsInkiOjI1MS4yOTc4NTE1NjI1fSx7IngiOjY1MS4yMTg3NSwieSI6MjIyLjUzNTg3NzgxNTQ4ODczfV0=" data-look="classic" marker-end="url(#d9388f2f978c1_flowchart-v2-pointEnd)"></path><path d="M82.972,171.848L96.451,185.09C109.929,198.332,136.887,224.815,172.261,238.056C207.635,251.298,251.427,251.298,292.792,251.298C334.156,251.298,373.094,251.298,399.104,251.298C425.115,251.298,438.198,251.298,444.74,251.298L451.281,251.298" id="d9388f2f978c1-L_C_R_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_R_0" data-points="W3sieCI6ODIuOTcyMDkxMjEyMTEzODEsInkiOjE3MS44NDgzODg2NzE4NzV9LHsieCI6MTYzLjg0Mzc1LCJ5IjoyNTEuMjk3ODUxNTYyNX0seyJ4IjoyOTUuMjE4NzUsInkiOjI1MS4yOTc4NTE1NjI1fSx7IngiOjQxMi4wMzEyNSwieSI6MjUxLjI5Nzg1MTU2MjV9LHsieCI6NDU1LjI4MTI1LCJ5IjoyNTEuMjk3ODUxNTYyNX1d" data-look="classic" marker-end="url(#d9388f2f978c1_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(163.84375, 95.848388671875)"><g class="label" data-id="L_C_W_0" transform="translate(-32.8125, -10.5)"><foreignObject width="65.625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>command</p></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_W_WDB_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(412.03125, 150.2978515625)"><g class="label" data-id="L_W_U_0" transform="translate(-18.25, -10.5)"><foreignObject width="36.5" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>event</p></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_U_RDB_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_R_RDB_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(295.21875, 251.2978515625)"><g class="label" data-id="L_C_R_0" transform="translate(-19.1875, -10.5)"><foreignObject width="38.375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>query</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d9388f2f978c1-flowchart-C-0" data-look="classic" transform="translate(57.015625, 146.348388671875)"><rect class="basic label-container" style="" x="-49.015625" y="-25.5" width="98.03125" height="51"></rect><g class="label" style="" transform="translate(-19.015625, -10.5)"><rect></rect><foreignObject width="38.03125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Client</p></span></div></foreignObject></g></g><g class="node default" id="d9388f2f978c1-flowchart-W-1" data-look="classic" transform="translate(295.21875, 95.848388671875)"><rect class="basic label-container" style="" x="-73.5625" y="-25.5" width="147.125" height="51"></rect><g class="label" style="" transform="translate(-43.5625, -10.5)"><rect></rect><foreignObject width="87.125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Write service</p></span></div></foreignObject></g></g><g class="node default" id="d9388f2f978c1-flowchart-WDB-3" data-look="classic" transform="translate(528.25, 41.39892578125)"><path d="M0,10.265949609547665 a43.546875,10.265949609547665 0,0,0 87.09375,0 a43.546875,10.265949609547665 0,0,0 -87.09375,0 l0,46.26594960954766 a43.546875,10.265949609547665 0,0,0 87.09375,0 l0,-46.26594960954766" class="basic label-container outer-path" style="" transform="translate(-43.546875, -33.3989244143215)"></path><g class="label" style="" transform="translate(-36.046875, -0.5)"><rect></rect><foreignObject width="72.09375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Write store</p></span></div></foreignObject></g></g><g class="node default" id="d9388f2f978c1-flowchart-U-5" data-look="classic" transform="translate(528.25, 150.2978515625)"><rect class="basic label-container" style="" x="-60.0234375" y="-25.5" width="120.046875" height="51"></rect><g class="label" style="" transform="translate(-30.0234375, -10.5)"><rect></rect><foreignObject width="60.046875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Projector</p></span></div></foreignObject></g></g><g class="node default" id="d9388f2f978c1-flowchart-RDB-7" data-look="classic" transform="translate(694.171875, 200.7978515625)"><path d="M0,10.18299007260335 a42.953125,10.18299007260335 0,0,0 85.90625,0 a42.953125,10.18299007260335 0,0,0 -85.90625,0 l0,46.182990072603346 a42.953125,10.18299007260335 0,0,0 85.90625,0 l0,-46.182990072603346" class="basic label-container outer-path" style="" transform="translate(-42.953125, -33.274485108905026)"></path><g class="label" style="" transform="translate(-35.453125, -0.5)"><rect></rect><foreignObject width="70.90625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Read store</p></span></div></foreignObject></g></g><g class="node default" id="d9388f2f978c1-flowchart-R-8" data-look="classic" transform="translate(528.25, 251.2978515625)"><rect class="basic label-container" style="" x="-72.96875" y="-25.5" width="145.9375" height="51"></rect><g class="label" style="" transform="translate(-42.96875, -10.5)"><rect></rect><foreignObject width="85.9375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Read service</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d9388f2f978c1-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d9388f2f978c1-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d9388f2f978c1-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

CQRS does not require events. The split can live in one program over one database. Events appear when the two sides have separate stores, and then reads lag behind writes (**eventual consistency**). Use it when read and write loads or shapes differ a lot, and some staleness is acceptable.

## 6.3 Monolith, modular monolith, microservices

:::tip[In simple words]
A monolith is one big kitchen where everyone cooks everything. Microservices are separate counters for pizza, drinks and billing.
:::

:::note[Technical definition]
A **monolith** is deployed as **one unit**. A **modular monolith** is also one unit, but its modules call each other only through public interfaces and each owns its data. **Microservices** are independently deployable services, each built around a business capability and owning its data.
:::

Two common mistakes:

- A monolith is **not** one machine. You can run many copies behind a load balancer.
- A microservice is **not** tiny. It is one business unit with its functions and data. A whole system may have only three.

| Point | Monolith | Microservices |
|---|---|---|
| Team | Small and cohesive | Many teams in parallel |
| Moving parts | Few | Many; needs automation and monitoring |
| Shared setup code | Written once | Repeated, or made into libraries |
| Calls | In-process, fast | Over the network |
| New developer | Must learn a large codebase | Can start with one service |
| Deployment | Any change redeploys all | Only the changed service |
| Testing | Everything touches everything | Smaller units, harder end to end |
| Failure | One crash can take down all features in that copy | Partial failure is possible |
| Scaling | The whole application | Only the busy service |
| Design | Easier | Harder: boundaries are difficult |

**Choosing boundaries.** Split by business capability and data ownership. If service 1 only ever talks to service 2, they probably belong together. Two services should not share a database: a schema change then ties their deployments, and nobody owns the data.

Clients usually reach the services through a **gateway** (chapter 2). Netflix runs separate services for concerns such as recommendations and billing. The lecture names Stack Overflow as a successful monolith.

**Which first?** For a new product, start with a modular monolith, because the boundaries are still unclear. Split when a team or a scaling need justifies it. In interviews the system is usually large, so microservices are a common choice, but be ready to defend it.

## 6.4 Strangler Fig: leaving a monolith

:::tip[In simple words]
A strangler fig grows around a tree and slowly replaces it.
:::

:::note[Technical definition]
The **Strangler Fig** pattern puts a routing layer in front of the old system and moves one capability at a time to a new service, while everything keeps running.
:::

1. Pick a capability with a clear boundary.
2. Build the new service with its own data, and sync from the old database during the move.
3. Send it a small share of traffic, compare results, increase the share, and keep a way back.
4. Delete the old code. Repeat.

A full rewrite delivers nothing until the end. This delivers value at every step, at the price of running two systems for a while.

## 6.5 Why queues: do not make the caller wait

:::tip[In simple words]
A pizza shop takes your order, gives you a token, and cooks while you do something else. The order slips on the counter are the queue.
:::

:::note[Technical definition]
A **message queue** is a durable buffer between the service that creates work and the service that does it, so the two can run at different speeds and fail independently. Working this way is **asynchronous processing**.
:::

The customer gets an immediate reply: not the pizza, but a confirmation. New orders keep arriving, and the shop can reorder work by priority, so a glass of cola need not wait behind a large pizza.

Now the shop is a chain, and one kitchen loses power. What is needed?

| Need | Answer |
|---|---|
| The order list survives a power cut | **Persistence**: a store with order ID, contents and a done flag |
| Someone notices the failure | A monitor sends **heartbeats**, say every 15 seconds; no answer means presumed dead |
| Orders move to another kitchen | Reassign the dead server's unfinished work |
| No pizza is made twice | Know which server **owns** which order |

**Trap:** if the monitor hands out *all* unfinished orders again, an order that a healthy server is already cooking is made twice. Consistent hashing (chapter 3) fixes ownership: when a server dies, only its buckets move.

Assignment, load balancing, failure detection and persistence in one box is a **task queue**. A worker takes a task, does it and sends an **acknowledgement (ack)**. No ack in time means someone else gets the task. RabbitMQ is an example. ZeroMQ is a messaging library, not a broker, and JMS is the Java messaging API.

## 6.6 Queue and publish/subscribe

:::tip[In simple words]
A queue is one ticket, served by one clerk. Pub/sub is a newspaper: every subscriber gets a copy.
:::

| | Queue (point to point) | Publish/subscribe |
|---|---|---|
| Who gets a message | One of the competing consumers | Every subscribing group |
| Typical use | Jobs: resize an image, send an email | Events: "order placed" for billing, analytics, search |
| Adding a consumer | Shares the load | Gets its own copy; the producer does not change |

**Why a broker instead of direct calls?** S1 calls S2, which calls S3 and S4. If S4 is down, the timeout travels back to the client, although S1 did its work. The retry then makes S1 and S2 change their data a second time. With a broker, S1 publishes and is done.

| Advantages | Disadvantages |
|---|---|
| **Decoupling:** a new service just subscribes | No atomicity across services |
| **Resilience:** the broker keeps messages for a service that is down | Duplicates |
| **One interface:** each consumer takes the fields it needs | No immediate answer |
| **Eventual completion**, if the broker is replicated and keeps messages long enough | Harder to trace |

Run the broker as a replicated cluster, so it is not a single point of failure.

**Why this is dangerous for money.** Account A holds 1000, and each transfer costs a fee of 50. A fee service and a transfer service work separately. The transfer service is down for a while:

| Event | Balance |
|---|---|
| Request 1 (move 950): fee taken | 950 |
| Request 2 (move 800): fee taken | 900 |
| Transfer service returns: move 950 **fails** | 900 |
| Move 800 **succeeds** | 100 |

The correct result was that request 1 succeeds, leaves 0, and request 2 is rejected. Keep such steps in one database transaction. If they live in different services, a saga (6.10) at least refunds the fee of a failed transfer, but it does not stop the two requests from mixing. Queues are fine for analytics, game events or a social feed. Do not use one when the caller needs the result now, or when the steps must succeed or fail together.

## 6.7 Delivery guarantees and idempotency

:::tip[In simple words]
Pressing a lift button twice does not bring two lifts. Make your consumers like that button.
:::

:::note[Technical definition]
An operation is **idempotent** if repeating it has the same effect as doing it once.
:::

| Guarantee | How it happens | Risk |
|---|---|---|
| At most once | Ack or commit **before** the work | Loss |
| At least once | Ack **after** the work | Duplicates |
| Exactly once | Kafka transactions, for Kafka-to-Kafka flows. Elsewhere: at least once plus idempotency | Cost and complexity |

A welcome email may be lost, so at most once is enough. An invoice must arrive, so use at least once.

"Debit 50" applied twice takes 100. Send a unique ID with the message, and record processed IDs **in the same transaction** as the change:

```text
begin
  insert into processed(message_id)   -- unique; on a duplicate, roll back and ack
  update account set balance = balance - 50
commit
then ack the message
```

The broker does not do this for you. `mini_log.py` runs three debits of 50 from 1000, with one crash in the middle. The correct answer is 850:

```text
at most once:              900
at least once:             800
at least once, idempotent: 850
```

## 6.8 Kafka: a log, not just a queue

:::tip[In simple words]
A queue is a to-do list where finished items are crossed out. Kafka is a diary: entries stay, and each reader has a bookmark.
:::

:::note[Technical definition]
**Apache Kafka** appends messages to a replicated log and keeps them for a configured time or size, whether or not anyone has read them. A classic queue deletes a message after its ack.
:::

| Term | Meaning |
|---|---|
| Broker | One Kafka server |
| Topic | A named stream, for example `orders` |
| **Partition** | An ordered, append-only slice of a topic |
| **Offset** | Position of a message in a partition |
| **Consumer group** | Consumers that share a topic; each partition goes to one member |
| Replica | A copy of a partition: one leader, some followers |

- **Ordering** holds only inside one partition. Messages with the same key go to the same partition, so use the order ID or user ID as the key.
- **Parallelism** in a group is limited by the number of partitions. Extra consumers sit idle.
- **Replay:** move a group's offset back and read again.
- **Durability:** use `acks=all`, a replication factor of 3 and a minimum in-sync replica setting (commonly 2). An acknowledged write then survives a broker failure.
- A **hot key** overloads one partition while the others are idle.

:::caution[Good to know]{icon="add-document"}
Adding partitions changes which partition a key goes to, so the order of a key's old and new messages is no longer guaranteed. Choose the partition count with room to grow. Kafka 4.2 and later also offer **share groups**, where several consumers can read one partition like a queue, without its ordering.
:::

## 6.9 When things fail, and which broker

:::tip[In simple words]
Try again politely, put the broken parcel aside, and watch the pile.
:::

| Problem | Tool |
|---|---|
| Temporary error | **Retry with backoff** |
| A message that always fails | **Dead-letter queue**, so it does not block the rest |
| Consumers too slow | Watch queue depth and **consumer lag**; if needed, slow the producers (**backpressure**) |
| Database saved, but publish failed | **Outbox pattern** |

A queue absorbs a spike. It cannot fix consumers that are always slower than producers. If lag keeps growing: add consumers up to the partition count, speed up the processing, add partitions, or slow the producers.

**Outbox.** Writing to the database and publishing are two actions, and either can fail alone. Write the event to an outbox table in the same transaction as the data. A relay then publishes it. The relay can poll the table, or use **change data capture** (CDC): a tool such as Debezium reads the database's own log and sends each new row to Kafka.

:::caution[Good to know]{icon="add-document"}
The relay can crash after publishing and before marking the row, so it may publish twice. Consumers must still be idempotent.
:::

| Need | Reasonable choice |
|---|---|
| Task queue, flexible routing, priorities | RabbitMQ |
| High-throughput stream, several readers, replay | Kafka |
| Managed queue, no servers to run | Cloud service such as Amazon SQS |

## 6.10 SAGA: transactions across services

:::tip[In simple words]
You booked a flight and a hotel, and the hotel is full. You cannot go back in time, so you cancel the flight.
:::

:::note[Technical definition]
A **saga** is a chain of local transactions, one per service. If a step fails, **compensating actions** undo the earlier steps. **Two-phase commit (2PC)** gives an atomic commit across databases, but it holds locks and blocks if the coordinator fails.
:::

| Step | Action | Compensation |
|---|---|---|
| 1 | Create order | Cancel order |
| 2 | Charge payment | Refund payment |
| 3 | Reserve stock | Release stock |
| 4 | Arrange delivery | Cancel delivery |

From `saga_and_memory.py`, when the item is out of stock:

```text
create order (PENDING): ok
charge payment: ok
reserve stock: FAILED, out of stock
compensate: refund payment
compensate: cancel order
order is CANCELLED
```

| | Choreography | Orchestration |
|---|---|---|
| How | Each service reacts to the previous event | A coordinator tells each service what to do |
| Good for | Few steps | Many steps, branches, timeouts |
| Weakness | The flow is hidden; cycles are possible | The coordinator can grow too clever and must save its state |

- Compensation is a **new** action, not a rollback. The customer may see both the charge and the refund.
- Every step and compensation must be idempotent, because they are retried.
- There is no isolation: others can see half-finished work. Use a status such as `PENDING`.
- Put steps that cannot be undone, such as shipping or sending an email, as late as possible.

## 6.11 Event-driven architecture

:::tip[In simple words]
Each counter rings a bell when something is ready. Whoever cares, listens.
:::

:::note[Technical definition]
In request/response, a service **asks** another for something. In **event-driven architecture**, a service **announces** on an **event bus** that something happened, and interested services react. The producer does not know the consumers.
:::

It uses publish/subscribe. The extra idea is that each consumer usually **stores** what it needs from the events in its own database, so it can work while the producer is down. When the event log is the source of truth and state is rebuilt from it, that is **event sourcing**, an option and not a requirement.

The lecture's examples: Git (a history of commits), React and Node.js (reacting to events), and shooter games. You fire at an opponent at position 9, but the message arrives when they are at 10. A server with timestamped events can rewind to the moment of the shot (**lag compensation**).

| Advantages | Disadvantages |
|---|---|
| Works from a local copy while the producer is down | Local copies lag behind the source |
| Replay to time T for history and debugging | Replay must not resend emails, and outside answers must be recorded |
| A new service replays events, catches up and takes over | Hard to set a deadline or choose who handles it |
| You choose the delivery guarantee per event | Hard to say who may consume what; internal state can leak |
| Intent is kept: why data changed, not only what | The code ends at "publish", so the flow is hard to read |
| | Hard to turn back into request/response |
| | Events can arrive twice or out of order |

### Rebuilding state from a long log

| Technique | Idea |
|---|---|
| Replay from the start | Simple, too slow for long histories |
| **Snapshot** plus later events | Save the state sometimes, apply only what came after |
| Undo | Walk backwards; works only for reversible operations |
| **Compaction** | Every day or two, squash old events into a summary |

:::caution[Good to know]{icon="add-document"}
Kafka's own "log compaction" is different: it keeps at least the latest message for each key.
:::

## 6.12 Process, thread and coroutine

:::tip[In simple words]
A process is a separate flat with its own kitchen. Threads are flatmates who share it: they cooperate easily, but one of them can set the kitchen on fire.
:::

:::note[Technical definition]
A **program** is an executable file on disk. A **process** is that program running, with its own memory address space, open files and sockets. A **thread** is the unit the CPU runs inside a process. Every process has at least one, the **main thread**.
:::

| Shared by all threads | Private to each thread |
|---|---|
| Code, heap, globals, open files | Stack, registers, program counter, thread-local storage |

In `saga_and_memory.py`, a thread and a process each add 1 to the same global variable, which starts at 0. The process changed only its own copy:

```text
after a thread adds 1:  1
after a process adds 1: 0
```

**Processes isolate.** One process cannot normally touch another's memory, so a crash stays inside. Chrome puts sites in separate processes for this reason. Processes talk through **inter-process communication (IPC)**: pipes, sockets, message queues or shared memory. **Threads share**, which is cheap, but access without synchronisation causes **race conditions**, and a fatal fault in one thread can end the whole process.

**Context switching** saves the state of what runs and restores something else. A switch between threads of one process is usually cheaper, because the address space stays the same. A process switch changes the memory mappings, which can cost cached address translations (the TLB) and leaves CPU caches cold.

**Fibers and coroutines** are scheduled by the program itself, inside a thread. They are usually **cooperative**: a task runs until it yields, for example at `await` in Python. Switching is very cheap.

**Trap:** a coroutine that computes for long or makes a blocking call stops every other coroutine on that thread. Use an async version, or hand the call to a thread or process pool.

| | Process | Thread | Coroutine |
|---|---|---|---|
| Memory | Own | Shared, own stack | Shared, very small state |
| Scheduled by | Operating system | Operating system | The application or its runtime |
| Switch cost | Highest | Lower | Lowest |
| A failure affects | That process | Usually the whole process | Its thread, if it blocks or crashes it |
| Communication | IPC | Shared memory with locks | Shared memory; no switch between yields |
| Several cores | Yes | Yes, in most runtimes | Only over several threads or processes |

:::caution[Good to know]{icon="add-document"}
In the standard CPython build, the **GIL** lets only one thread run Python code at a time. Threads help with I/O, not with CPU-heavy Python code; use processes for that. Free-threaded builds, optional from Python 3.13, remove the lock.
:::

## 6.13 Processes in system design

:::tip[In simple words]
Before you rent a second shop, open a second counter in the first one.
:::

| Situation | Usual choice |
|---|---|
| Untrusted or crash-prone work | Separate processes (browser tabs, plug-in hosts) |
| All cores from a CPython web service | Several worker processes |
| Request handling with blocking calls | A thread pool |
| Very many mostly idle connections | Coroutines on an event loop; Nginx uses an event loop in a few worker processes |

Too many threads make a server slower: each needs stack memory, and time goes into switching and waiting for locks. Use a bounded pool.

Several processes on one machine are the first step of running several copies of a service. Containers are processes with stronger isolation. An in-process cache or counter is **not** shared between them, so put shared state in Redis or a database. That is also what lets you add machines (chapter 3).

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [System Design Playlist](https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX) by Gaurav Sen, [System Design Interview Question](https://www.youtube.com/playlist?list=PLPtUyMfD0mNJDZg50fg2CptjLBavHot47) by InterviewWithBunny, and [System Design Interview](https://www.youtube.com/playlist?list=PLCRMIe5FDPseVvwzRiCQBmNOVUIZSSkP8) by ByteByteGo, with corrections and additions.

</div>
