---
title: "Concurrency, performance and scaling"
description: "A cook puts rice on the stove and stands staring at the pot. The cook could have chopped vegetables."
head: [{"tag":"title","content":"Concurrency, performance and scaling | Backend Concepts notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"9. Concurrency, performance and scaling","order":9}
---

<nav class="doc-tabs" aria-label="Backend Concepts documents" data-pagefind-ignore><a href="/backend-concepts/handbook/" aria-current="true">Handbook</a><a href="/backend-concepts/interview/">Interview</a><a href="/backend-concepts/visual/">Visual guide</a><a href="/backend-concepts/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python, SQL and Go examples</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Backend_Concepts_Learning_Handbook.pdf">Handbook PDF</a></p>

## 9.1 Where a request spends its time

:::tip[In simple words]
A cook puts rice on the stove and stands staring at the pot. The cook could have chopped vegetables.
:::

:::note[Technical definition]
**I/O** is work where the CPU waits for something outside: network, database, files, logs. A server that handles one request at a time leaves its CPU **idle** during that wait.
:::

Take a request with 5 network calls of 50 ms and 10 ms of CPU work. It lasts 260 ms, and the CPU is busy for 10 / 260, about **4%**. One at a time, that server handles fewer than 4 requests per second. A query takes about 1 to 2 ms on a local database, 20 to 30 ms in another zone and 90 to 100 ms in a far region (the video's figures).

| | I/O bound | CPU bound |
|---|---|---|
| The task is mostly | Waiting | Computing |
| Examples | Database, external API, files | Image and video processing, password hashing, ML |
| It needs | **Concurrency** | **Parallelism** |

Most backend work is I/O bound.

:::caution[Good to know]{icon="add-document"}
The video calls JWT verification heavy, but one check normally takes under a millisecond. **Password hashing** is the step that is slow on purpose.
:::

## 9.2 Concurrency and parallelism

:::tip[In simple words]
Concurrency is one cook with three dishes in progress. Parallelism is two cooks working at the same moment.
:::

:::note[Technical definition]
**Concurrency** is a way of **structuring** a program so tasks can start, pause and resume; one core is enough. **Parallelism** is **executing** several tasks at the same instant; it needs two or more cores.
:::

On one core, request A parses its input and then waits for the database. The **scheduler** gives the CPU to request B. When A's reply arrives, A becomes ready, but it still waits for its turn. With a second core, B runs at once.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 9.2 Concurrency and parallelism" style="--w:327px"><svg id="dd78ded4d4418" width="100%" xmlns="http://www.w3.org/2000/svg" class="statediagram" style="max-width: 327.12298583984375px;" viewBox="0 0 327.12298583984375 333" role="graphics-document document" aria-roledescription="stateDiagram"><style>#dd78ded4d4418{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dd78ded4d4418 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dd78ded4d4418 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dd78ded4d4418 .error-icon{fill:var(--d-fill-3);}#dd78ded4d4418 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dd78ded4d4418 .edge-thickness-normal{stroke-width:1px;}#dd78ded4d4418 .edge-thickness-thick{stroke-width:3.5px;}#dd78ded4d4418 .edge-pattern-solid{stroke-dasharray:0;}#dd78ded4d4418 .edge-thickness-invisible{stroke-width:0;fill:none;}#dd78ded4d4418 .edge-pattern-dashed{stroke-dasharray:3;}#dd78ded4d4418 .edge-pattern-dotted{stroke-dasharray:2;}#dd78ded4d4418 .marker{fill:var(--d-line);stroke:var(--d-line);}#dd78ded4d4418 .marker.cross{stroke:var(--d-line);}#dd78ded4d4418 svg{font-family:Inter Variable;font-size:14px;}#dd78ded4d4418 p{margin:0;}#dd78ded4d4418 defs [id$="-barbEnd"]{fill:var(--d-line);stroke:var(--d-line);}#dd78ded4d4418 g.stateGroup text{fill:var(--d-border);stroke:none;font-size:10px;}#dd78ded4d4418 g.stateGroup text{fill:var(--d-text);stroke:none;font-size:10px;}#dd78ded4d4418 g.stateGroup .state-title{font-weight:bolder;fill:var(--d-text);}#dd78ded4d4418 g.stateGroup rect{fill:var(--d-fill);stroke:var(--d-border);}#dd78ded4d4418 g.stateGroup line{stroke:var(--d-line);stroke-width:1;}#dd78ded4d4418 .transition{stroke:var(--d-line);stroke-width:1;fill:none;}#dd78ded4d4418 .stateGroup .composit{fill:#f4f4f4;border-bottom:1px;}#dd78ded4d4418 .stateGroup .alt-composit{fill:#e0e0e0;border-bottom:1px;}#dd78ded4d4418 .state-note{stroke:var(--d-border);fill:var(--d-fill-2);}#dd78ded4d4418 .state-note text{fill:var(--d-text);stroke:none;font-size:10px;}#dd78ded4d4418 .stateLabel .box{stroke:none;stroke-width:0;fill:var(--d-fill);opacity:0.5;}#dd78ded4d4418 .edgeLabel .label rect{fill:var(--d-fill);opacity:0.5;}#dd78ded4d4418 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dd78ded4d4418 .edgeLabel p{background-color:var(--d-fill-3);}#dd78ded4d4418 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd78ded4d4418 .edgeLabel .label text{fill:var(--d-text);}#dd78ded4d4418 .label div .edgeLabel{color:var(--d-text);}#dd78ded4d4418 .stateLabel text{fill:var(--d-text);font-size:10px;font-weight:bold;}#dd78ded4d4418 .node circle.state-start{fill:var(--d-line);stroke:var(--d-line);}#dd78ded4d4418 .node .fork-join{fill:var(--d-line);stroke:var(--d-line);}#dd78ded4d4418 .node circle.state-end{fill:var(--d-border);stroke:#f4f4f4;stroke-width:1.5;}#dd78ded4d4418 .end-state-inner{fill:#f4f4f4;stroke-width:1.5;}#dd78ded4d4418 .node rect{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dd78ded4d4418 .node polygon{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dd78ded4d4418 [id$="-barbEnd"]{fill:var(--d-line);}#dd78ded4d4418 .statediagram-cluster rect{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dd78ded4d4418 .cluster-label,#dd78ded4d4418 .nodeLabel{color:var(--d-text);}#dd78ded4d4418 .statediagram-cluster rect.outer{rx:5px;ry:5px;}#dd78ded4d4418 .statediagram-state .divider{stroke:var(--d-border);}#dd78ded4d4418 .statediagram-state .title-state{rx:5px;ry:5px;}#dd78ded4d4418 .statediagram-cluster.statediagram-cluster .inner{fill:#f4f4f4;}#dd78ded4d4418 .statediagram-cluster.statediagram-cluster-alt .inner{fill:var(--d-fill-3);}#dd78ded4d4418 .statediagram-cluster .inner{rx:0;ry:0;}#dd78ded4d4418 .statediagram-state rect.basic{rx:5px;ry:5px;}#dd78ded4d4418 .statediagram-state rect.divider{stroke-dasharray:10,10;fill:var(--d-fill-3);}#dd78ded4d4418 .note-edge{stroke-dasharray:5;}#dd78ded4d4418 .statediagram-note rect{fill:var(--d-fill-2);stroke:var(--d-border);stroke-width:1px;rx:0;ry:0;}#dd78ded4d4418 .statediagram-note rect{fill:var(--d-fill-2);stroke:var(--d-border);stroke-width:1px;rx:0;ry:0;}#dd78ded4d4418 .statediagram-note text{fill:var(--d-text);}#dd78ded4d4418 .statediagram-note .nodeLabel{color:var(--d-text);}#dd78ded4d4418 .statediagram .edgeLabel{color:red;}#dd78ded4d4418 [id$="-dependencyStart"],#dd78ded4d4418 [id$="-dependencyEnd"]{fill:var(--d-line);stroke:var(--d-line);stroke-width:1;}#dd78ded4d4418 .statediagramTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dd78ded4d4418 [data-look="neo"].statediagram-cluster rect{fill:var(--d-fill);stroke:url(#dd78ded4d4418-gradient);stroke-width:1;}#dd78ded4d4418 [data-look="neo"].statediagram-cluster rect.outer{rx:5px;ry:5px;filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd78ded4d4418 .node .neo-node{stroke:var(--d-border);}#dd78ded4d4418 [data-look="neo"].node rect,#dd78ded4d4418 [data-look="neo"].cluster rect,#dd78ded4d4418 [data-look="neo"].node polygon{stroke:url(#dd78ded4d4418-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd78ded4d4418 [data-look="neo"].swimlane.cluster rect{filter:none;}#dd78ded4d4418 [data-look="neo"].node path{stroke:url(#dd78ded4d4418-gradient);stroke-width:1px;}#dd78ded4d4418 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd78ded4d4418 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dd78ded4d4418 [data-look="neo"].node circle{stroke:url(#dd78ded4d4418-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd78ded4d4418 [data-look="neo"].node circle .state-start{fill:#000000;}#dd78ded4d4418 [data-look="neo"].icon-shape .icon{fill:url(#dd78ded4d4418-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd78ded4d4418 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dd78ded4d4418-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd78ded4d4418 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><defs><marker id="dd78ded4d4418_stateDiagram-barbEnd" refX="19" refY="7" markerWidth="20" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M 19,7 L9,13 L14,7 L9,1 Z"></path></marker></defs><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M139.531,22L139.531,26.167C139.531,30.333,139.531,38.667,139.531,47C139.531,55.333,139.531,63.667,139.531,67.833L139.531,72" id="dd78ded4d4418-edge0" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge0" data-points="W3sieCI6MTM5LjUzMTI1LCJ5IjoyMn0seyJ4IjoxMzkuNTMxMjUsInkiOjQ3fSx7IngiOjEzOS41MzEyNSwieSI6NzJ9XQ==" data-look="classic" marker-end="url(#dd78ded4d4418_stateDiagram-barbEnd)"></path><path d="M168.273,101.703L186.574,108.835C204.875,115.968,241.477,130.234,252.187,143.284C262.898,156.333,247.718,168.167,240.127,174.083L232.537,180" id="dd78ded4d4418-edge1" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge1" data-points="W3sieCI6MTY4LjI3MzQzNzUsInkiOjEwMS43MDI1NDg3NzYzNjE4fSx7IngiOjI3OC4wNzgxMjUsInkiOjE0NC41fSx7IngiOjIzMi41MzcyNTQwNTA5MjU5MiwieSI6MTgwfV0=" data-look="classic" marker-end="url(#dd78ded4d4418_stateDiagram-barbEnd)"></path><path d="M181.789,217L173.149,222.917C164.509,228.833,147.229,240.667,132.496,252.5C117.763,264.333,105.577,276.167,99.484,282.083L93.391,288" id="dd78ded4d4418-edge2" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge2" data-points="W3sieCI6MTgxLjc4OTM4ODAyMDgzMzM0LCJ5IjoyMTd9LHsieCI6MTI5Ljk0OTIxODc1LCJ5IjoyNTIuNX0seyJ4Ijo5My4zOTEyMDM3MDM3MDM3LCJ5IjoyODh9XQ==" data-look="classic" marker-end="url(#dd78ded4d4418_stateDiagram-barbEnd)"></path><path d="M65.717,288L62.96,282.083C60.202,276.167,54.687,264.333,51.929,249.417C49.172,234.5,49.172,216.5,49.172,198.5C49.172,180.5,49.172,162.5,59.441,147.363C69.711,132.226,90.25,119.951,100.52,113.814L110.789,107.677" id="dd78ded4d4418-edge3" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge3" data-points="W3sieCI6NjUuNzE3NDg0MDg1NjQ4MTUsInkiOjI4OH0seyJ4Ijo0OS4xNzE4NzUsInkiOjI1Mi41fSx7IngiOjQ5LjE3MTg3NSwieSI6MTk4LjV9LHsieCI6NDkuMTcxODc1LCJ5IjoxNDQuNX0seyJ4IjoxMTAuNzg5MDYyNSwieSI6MTA3LjY3NjcyNDg4MzI3ODU4fV0=" data-look="classic" marker-end="url(#dd78ded4d4418_stateDiagram-barbEnd)"></path><path d="M185.072,180L177.482,174.083C169.892,168.167,154.712,156.333,147.121,144.5C139.531,132.667,139.531,120.833,139.531,114.917L139.531,109" id="dd78ded4d4418-edge4" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge4" data-points="W3sieCI6MTg1LjA3MjEyMDk0OTA3NDA4LCJ5IjoxODB9LHsieCI6MTM5LjUzMTI1LCJ5IjoxNDQuNX0seyJ4IjoxMzkuNTMxMjUsInkiOjEwOX1d" data-look="classic" marker-end="url(#dd78ded4d4418_stateDiagram-barbEnd)"></path><path d="M220.288,217L223.961,222.917C227.634,228.833,234.979,240.667,238.652,254.416C242.324,268.164,242.324,283.829,242.324,291.661L242.324,299.493" id="dd78ded4d4418-edge5" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge5" data-points="W3sieCI6MjIwLjI4ODIzMDYxMzQyNTkyLCJ5IjoyMTd9LHsieCI6MjQyLjMyNDIxODc1LCJ5IjoyNTIuNX0seyJ4IjoyNDIuMzI0MjE4NzUsInkiOjI5OS40OTMzNTMzNjY4NTE4fV0=" data-look="classic" marker-end="url(#dd78ded4d4418_stateDiagram-barbEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="edge0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(250.0761, 133.58594)"><g class="label" data-id="edge1" transform="translate(-69.046875, -10.5)"><foreignObject width="138.09375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>scheduler gives CPU</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(129.94921875, 252.5)"><g class="label" data-id="edge2" transform="translate(-30.3359375, -10.5)"><foreignObject width="60.671875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>starts I/O</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(49.171875, 198.5)"><g class="label" data-id="edge3" transform="translate(-41.171875, -10.5)"><foreignObject width="82.34375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>reply arrives</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(139.53125, 144.5)"><g class="label" data-id="edge4" transform="translate(-49.5, -10.5)"><foreignObject width="99" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>time slice ends</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(242.32421875, 252.5)"><g class="label" data-id="edge5" transform="translate(-16.703125, -10.5)"><foreignObject width="33.40625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>done</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dd78ded4d4418-state-root_start-0" data-look="classic" transform="translate(139.53125, 15)"><circle class="state-start" r="7" width="14" height="14"></circle></g><g class="node  statediagram-state" id="dd78ded4d4418-state-Ready-4" data-look="classic" transform="translate(139.53125, 90.5)"><rect class="basic label-container" style="" rx="5" ry="5" x="-28.7421875" y="-18.5" width="57.484375" height="37"></rect><g class="label" style="" transform="translate(-20.7421875, -10.5)"><rect></rect><foreignObject width="41.484375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Ready</p></span></div></foreignObject></g></g><g class="node  statediagram-state" id="dd78ded4d4418-state-Running-5" data-look="classic" transform="translate(208.8046875, 198.5)"><rect class="basic label-container" style="" rx="5" ry="5" x="-35.046875" y="-18.5" width="70.09375" height="37"></rect><g class="label" style="" transform="translate(-27.046875, -10.5)"><rect></rect><foreignObject width="54.09375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Running</p></span></div></foreignObject></g></g><g class="node  statediagram-state" id="dd78ded4d4418-state-Waiting-3" data-look="classic" transform="translate(74.33984375, 306.5)"><rect class="basic label-container" style="" rx="5" ry="5" x="-32.5859375" y="-18.5" width="65.171875" height="37"></rect><g class="label" style="" transform="translate(-24.5859375, -10.5)"><rect></rect><foreignObject width="49.171875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Waiting</p></span></div></foreignObject></g></g><g class="node default" id="dd78ded4d4418-state-root_end-5" data-look="classic" transform="translate(242.32421875, 306.5)"><g class="outer-path"><path d="M7 0 C7 0.40517908122283747, 6.964012880168563 0.816513743121899, 6.893654271085456 1.2155372436685123 C6.823295662002349 1.6145607442151257, 6.716427752933756 2.013397210557766, 6.5778483455013586 2.394141003279681 C6.439268938068961 2.7748847960015954, 6.26476736710249 3.149104622578984, 6.062177826491071 3.4999999999999996 C5.859588285879653 3.8508953774210153, 5.622755194947063 4.189128084166967, 5.362311101832846 4.499513267805774 C5.10186700871863 4.809898451444582, 4.809898451444583 5.10186700871863, 4.499513267805775 5.362311101832846 C4.189128084166968 5.622755194947063, 3.8508953774210166 5.859588285879652, 3.500000000000001 6.06217782649107 C3.149104622578985 6.264767367102489, 2.7748847960015963 6.439268938068961, 2.3941410032796817 6.5778483455013586 C2.013397210557767 6.716427752933756, 1.6145607442151264 6.823295662002349, 1.2155372436685128 6.893654271085456 C0.8165137431218992 6.964012880168563, 0.4051790812228379 7, 4.286263797015736e-16 7 C-0.405179081222837 7, -0.8165137431218985 6.964012880168563, -1.2155372436685121 6.893654271085456 C-1.6145607442151257 6.823295662002349, -2.0133972105577667 6.716427752933756, -2.394141003279681 6.5778483455013586 C-2.774884796001595 6.439268938068961, -3.149104622578983 6.26476736710249, -3.4999999999999982 6.062177826491071 C-3.8508953774210135 5.859588285879653, -4.189128084166966 5.6227551949470636, -4.499513267805773 5.362311101832848 C-4.809898451444581 5.101867008718632, -5.101867008718628 4.809898451444586, -5.3623111018328435 4.499513267805779 C-5.622755194947059 4.189128084166971, -5.859588285879649 3.8508953774210206, -6.062177826491068 3.5000000000000053 C-6.264767367102486 3.14910462257899, -6.439268938068958 2.774884796001602, -6.577848345501356 2.394141003279688 C-6.716427752933754 2.0133972105577738, -6.823295662002347 1.614560744215134, -6.893654271085454 1.215537243668521 C-6.9640128801685615 0.816513743121908, -6.999999999999999 0.4051790812228472, -7 1.0183126166254463e-14 C-7.000000000000001 -0.40517908122282686, -6.964012880168565 -0.8165137431218878, -6.893654271085459 -1.215537243668501 C-6.823295662002352 -1.6145607442151142, -6.716427752933759 -2.0133972105577542, -6.577848345501363 -2.394141003279669 C-6.439268938068967 -2.7748847960015834, -6.264767367102496 -3.149104622578972, -6.062177826491078 -3.4999999999999876 C-5.859588285879661 -3.8508953774210033, -5.6227551949470715 -4.1891280841669545, -5.362311101832856 -4.499513267805763 C-5.10186700871864 -4.809898451444571, -4.809898451444594 -5.10186700871862, -4.499513267805787 -5.362311101832836 C-4.189128084166979 -5.622755194947053, -3.850895377421028 -5.859588285879643, -3.5000000000000133 -6.062177826491062 C-3.1491046225789985 -6.264767367102482, -2.774884796001611 -6.439268938068954, -2.3941410032796973 -6.577848345501353 C-2.0133972105577835 -6.716427752933752, -1.6145607442151435 -6.823295662002345, -1.2155372436685306 -6.893654271085453 C-0.8165137431219176 -6.9640128801685615, -0.40517908122285695 -6.999999999999999, -1.9937625952807352e-14 -7 C0.4051790812228171 -7.000000000000001, 0.8165137431218781 -6.964012880168565, 1.2155372436684913 -6.89365427108546 C1.6145607442151044 -6.823295662002354, 2.013397210557745 -6.716427752933763, 2.3941410032796595 -6.5778483455013665 C2.774884796001574 -6.43926893806897, 3.149104622578963 -6.2647673671025, 3.499999999999979 -6.062177826491083 C3.8508953774209953 -5.859588285879665, 4.189128084166947 -5.622755194947077, 4.499513267805756 -5.362311101832862 C4.809898451444564 -5.1018670087186475, 5.101867008718613 -4.809898451444602, 5.362311101832829 -4.499513267805796 C5.622755194947046 -4.189128084166989, 5.859588285879637 -3.8508953774210393, 6.062177826491056 -3.500000000000025 C6.2647673671024755 -3.1491046225790105, 6.439268938068949 -2.774884796001623, 6.577848345501348 -2.3941410032797092 C6.716427752933747 -2.0133972105577955, 6.823295662002342 -1.6145607442151562, 6.893654271085451 -1.2155372436685434 C6.96401288016856 -0.8165137431219307, 6.982275711847575 -0.2025895406114567, 7 -3.2800750208310675e-14 C7.017724288152425 0.2025895406113911, 7.017724288152424 -0.2025895406114242, 7 0" stroke="none" stroke-width="0" fill="var(--d-fill)" style=""></path><path d="M7 0 C7 0.40517908122283747, 6.964012880168563 0.816513743121899, 6.893654271085456 1.2155372436685123 C6.823295662002349 1.6145607442151257, 6.716427752933756 2.013397210557766, 6.5778483455013586 2.394141003279681 C6.439268938068961 2.7748847960015954, 6.26476736710249 3.149104622578984, 6.062177826491071 3.4999999999999996 C5.859588285879653 3.8508953774210153, 5.622755194947063 4.189128084166967, 5.362311101832846 4.499513267805774 C5.10186700871863 4.809898451444582, 4.809898451444583 5.10186700871863, 4.499513267805775 5.362311101832846 C4.189128084166968 5.622755194947063, 3.8508953774210166 5.859588285879652, 3.500000000000001 6.06217782649107 C3.149104622578985 6.264767367102489, 2.7748847960015963 6.439268938068961, 2.3941410032796817 6.5778483455013586 C2.013397210557767 6.716427752933756, 1.6145607442151264 6.823295662002349, 1.2155372436685128 6.893654271085456 C0.8165137431218992 6.964012880168563, 0.4051790812228379 7, 4.286263797015736e-16 7 C-0.405179081222837 7, -0.8165137431218985 6.964012880168563, -1.2155372436685121 6.893654271085456 C-1.6145607442151257 6.823295662002349, -2.0133972105577667 6.716427752933756, -2.394141003279681 6.5778483455013586 C-2.774884796001595 6.439268938068961, -3.149104622578983 6.26476736710249, -3.4999999999999982 6.062177826491071 C-3.8508953774210135 5.859588285879653, -4.189128084166966 5.6227551949470636, -4.499513267805773 5.362311101832848 C-4.809898451444581 5.101867008718632, -5.101867008718628 4.809898451444586, -5.3623111018328435 4.499513267805779 C-5.622755194947059 4.189128084166971, -5.859588285879649 3.8508953774210206, -6.062177826491068 3.5000000000000053 C-6.264767367102486 3.14910462257899, -6.439268938068958 2.774884796001602, -6.577848345501356 2.394141003279688 C-6.716427752933754 2.0133972105577738, -6.823295662002347 1.614560744215134, -6.893654271085454 1.215537243668521 C-6.9640128801685615 0.816513743121908, -6.999999999999999 0.4051790812228472, -7 1.0183126166254463e-14 C-7.000000000000001 -0.40517908122282686, -6.964012880168565 -0.8165137431218878, -6.893654271085459 -1.215537243668501 C-6.823295662002352 -1.6145607442151142, -6.716427752933759 -2.0133972105577542, -6.577848345501363 -2.394141003279669 C-6.439268938068967 -2.7748847960015834, -6.264767367102496 -3.149104622578972, -6.062177826491078 -3.4999999999999876 C-5.859588285879661 -3.8508953774210033, -5.6227551949470715 -4.1891280841669545, -5.362311101832856 -4.499513267805763 C-5.10186700871864 -4.809898451444571, -4.809898451444594 -5.10186700871862, -4.499513267805787 -5.362311101832836 C-4.189128084166979 -5.622755194947053, -3.850895377421028 -5.859588285879643, -3.5000000000000133 -6.062177826491062 C-3.1491046225789985 -6.264767367102482, -2.774884796001611 -6.439268938068954, -2.3941410032796973 -6.577848345501353 C-2.0133972105577835 -6.716427752933752, -1.6145607442151435 -6.823295662002345, -1.2155372436685306 -6.893654271085453 C-0.8165137431219176 -6.9640128801685615, -0.40517908122285695 -6.999999999999999, -1.9937625952807352e-14 -7 C0.4051790812228171 -7.000000000000001, 0.8165137431218781 -6.964012880168565, 1.2155372436684913 -6.89365427108546 C1.6145607442151044 -6.823295662002354, 2.013397210557745 -6.716427752933763, 2.3941410032796595 -6.5778483455013665 C2.774884796001574 -6.43926893806897, 3.149104622578963 -6.2647673671025, 3.499999999999979 -6.062177826491083 C3.8508953774209953 -5.859588285879665, 4.189128084166947 -5.622755194947077, 4.499513267805756 -5.362311101832862 C4.809898451444564 -5.1018670087186475, 5.101867008718613 -4.809898451444602, 5.362311101832829 -4.499513267805796 C5.622755194947046 -4.189128084166989, 5.859588285879637 -3.8508953774210393, 6.062177826491056 -3.500000000000025 C6.2647673671024755 -3.1491046225790105, 6.439268938068949 -2.774884796001623, 6.577848345501348 -2.3941410032797092 C6.716427752933747 -2.0133972105577955, 6.823295662002342 -1.6145607442151562, 6.893654271085451 -1.2155372436685434 C6.96401288016856 -0.8165137431219307, 6.982275711847575 -0.2025895406114567, 7 -3.2800750208310675e-14 C7.017724288152425 0.2025895406113911, 7.017724288152424 -0.2025895406114242, 7 0" stroke="var(--d-line)" stroke-width="2" fill="none" stroke-dasharray="0 0" style=""></path><g><path d="M2.5 0 C2.5 0.14470681472244193, 2.487147457203058 0.29161205111496386, 2.46201938253052 0.4341204441673258 C2.436891307857982 0.5766288372196877, 2.3987241974763416 0.7190704323420595, 2.3492315519647713 0.8550503583141718 C2.299738906453201 0.991030284286284, 2.2374169168223177 1.124680222349637, 2.165063509461097 1.2499999999999998 C2.092710102099876 1.3753197776503625, 2.0081268553382365 1.496117172916774, 1.915111107797445 1.6069690242163481 C1.8220953602566536 1.7178208755159223, 1.7178208755159226 1.8220953602566536, 1.6069690242163484 1.915111107797445 C1.4961171729167742 2.0081268553382365, 1.375319777650363 2.0927101020998755, 1.2500000000000002 2.1650635094610964 C1.1246802223496375 2.2374169168223172, 0.9910302842862845 2.2997389064532, 0.8550503583141721 2.349231551964771 C0.7190704323420597 2.3987241974763416, 0.576628837219688 2.436891307857982, 0.43412044416732604 2.46201938253052 C0.291612051114964 2.487147457203058, 0.14470681472244212 2.5, 1.5308084989341916e-16 2.5 C-0.1447068147224418 2.5, -0.2916120511149638 2.487147457203058, -0.43412044416732576 2.46201938253052 C-0.5766288372196877 2.436891307857982, -0.7190704323420595 2.3987241974763416, -0.8550503583141718 2.3492315519647713 C-0.991030284286284 2.299738906453201, -1.124680222349637 2.2374169168223177, -1.2499999999999996 2.165063509461097 C-1.375319777650362 2.092710102099876, -1.4961171729167733 2.008126855338237, -1.6069690242163475 1.9151111077974459 C-1.7178208755159217 1.8220953602566548, -1.822095360256653 1.7178208755159234, -1.9151111077974443 1.6069690242163495 C-2.0081268553382357 1.4961171729167755, -2.0927101020998746 1.3753197776503645, -2.1650635094610955 1.250000000000002 C-2.2374169168223164 1.1246802223496395, -2.2997389064531992 0.9910302842862865, -2.34923155196477 0.8550503583141743 C-2.3987241974763407 0.7190704323420621, -2.436891307857981 0.5766288372196907, -2.4620193825305194 0.434120444167329 C-2.487147457203058 0.29161205111496724, -2.5 0.14470681472244545, -2.5 3.636830773662308e-15 C-2.5 -0.14470681472243818, -2.4871474572030587 -0.2916120511149599, -2.4620193825305208 -0.4341204441673218 C-2.436891307857983 -0.5766288372196837, -2.398724197476343 -0.7190704323420553, -2.3492315519647726 -0.8550503583141675 C-2.2997389064532023 -0.9910302842862798, -2.23741691682232 -1.1246802223496328, -2.165063509461099 -1.2499999999999956 C-2.092710102099878 -1.3753197776503583, -2.00812685533824 -1.4961171729167695, -1.9151111077974488 -1.606969024216344 C-1.8220953602566576 -1.7178208755159183, -1.7178208755159263 -1.82209536025665, -1.6069690242163523 -1.9151111077974416 C-1.4961171729167784 -2.0081268553382334, -1.3753197776503672 -2.0927101020998724, -1.2500000000000047 -2.1650635094610937 C-1.1246802223496422 -2.237416916822315, -0.9910302842862897 -2.299738906453198, -0.8550503583141776 -2.3492315519647686 C-0.7190704323420656 -2.3987241974763394, -0.5766288372196942 -2.4368913078579806, -0.43412044416733236 -2.462019382530519 C-0.29161205111497057 -2.4871474572030574, -0.1447068147224489 -2.4999999999999996, -7.120580697431198e-15 -2.5 C0.14470681472243463 -2.5000000000000004, 0.29161205111495647 -2.487147457203059, 0.4341204441673183 -2.4620193825305217 C0.5766288372196802 -2.436891307857984, 0.7190704323420518 -2.3987241974763442, 0.8550503583141642 -2.349231551964774 C0.9910302842862766 -2.2997389064532037, 1.1246802223496295 -2.2374169168223212, 1.2499999999999925 -2.165063509461101 C1.3753197776503554 -2.0927101020998804, 1.4961171729167668 -2.008126855338242, 1.6069690242163412 -1.915111107797451 C1.7178208755159157 -1.82209536025666, 1.8220953602566472 -1.7178208755159294, 1.915111107797439 -1.6069690242163557 C2.0081268553382308 -1.496117172916782, 2.09271010209987 -1.3753197776503712, 2.1650635094610915 -1.2500000000000089 C2.237416916822313 -1.1246802223496466, 2.299738906453196 -0.9910302842862939, 2.3492315519647673 -0.855050358314182 C2.3987241974763385 -0.71907043234207, 2.4368913078579792 -0.5766288372196986, 2.462019382530518 -0.4341204441673369 C2.487147457203057 -0.29161205111497523, 2.4936698970884197 -0.07235340736123454, 2.5 -1.1714553645825241e-14 C2.5063301029115803 0.07235340736121111, 2.50633010291158 -0.07235340736122292, 2.5 0" stroke="none" stroke-width="0" fill="var(--d-border)" style=""></path><path d="M2.5 0 C2.5 0.14470681472244193, 2.487147457203058 0.29161205111496386, 2.46201938253052 0.4341204441673258 C2.436891307857982 0.5766288372196877, 2.3987241974763416 0.7190704323420595, 2.3492315519647713 0.8550503583141718 C2.299738906453201 0.991030284286284, 2.2374169168223177 1.124680222349637, 2.165063509461097 1.2499999999999998 C2.092710102099876 1.3753197776503625, 2.0081268553382365 1.496117172916774, 1.915111107797445 1.6069690242163481 C1.8220953602566536 1.7178208755159223, 1.7178208755159226 1.8220953602566536, 1.6069690242163484 1.915111107797445 C1.4961171729167742 2.0081268553382365, 1.375319777650363 2.0927101020998755, 1.2500000000000002 2.1650635094610964 C1.1246802223496375 2.2374169168223172, 0.9910302842862845 2.2997389064532, 0.8550503583141721 2.349231551964771 C0.7190704323420597 2.3987241974763416, 0.576628837219688 2.436891307857982, 0.43412044416732604 2.46201938253052 C0.291612051114964 2.487147457203058, 0.14470681472244212 2.5, 1.5308084989341916e-16 2.5 C-0.1447068147224418 2.5, -0.2916120511149638 2.487147457203058, -0.43412044416732576 2.46201938253052 C-0.5766288372196877 2.436891307857982, -0.7190704323420595 2.3987241974763416, -0.8550503583141718 2.3492315519647713 C-0.991030284286284 2.299738906453201, -1.124680222349637 2.2374169168223177, -1.2499999999999996 2.165063509461097 C-1.375319777650362 2.092710102099876, -1.4961171729167733 2.008126855338237, -1.6069690242163475 1.9151111077974459 C-1.7178208755159217 1.8220953602566548, -1.822095360256653 1.7178208755159234, -1.9151111077974443 1.6069690242163495 C-2.0081268553382357 1.4961171729167755, -2.0927101020998746 1.3753197776503645, -2.1650635094610955 1.250000000000002 C-2.2374169168223164 1.1246802223496395, -2.2997389064531992 0.9910302842862865, -2.34923155196477 0.8550503583141743 C-2.3987241974763407 0.7190704323420621, -2.436891307857981 0.5766288372196907, -2.4620193825305194 0.434120444167329 C-2.487147457203058 0.29161205111496724, -2.5 0.14470681472244545, -2.5 3.636830773662308e-15 C-2.5 -0.14470681472243818, -2.4871474572030587 -0.2916120511149599, -2.4620193825305208 -0.4341204441673218 C-2.436891307857983 -0.5766288372196837, -2.398724197476343 -0.7190704323420553, -2.3492315519647726 -0.8550503583141675 C-2.2997389064532023 -0.9910302842862798, -2.23741691682232 -1.1246802223496328, -2.165063509461099 -1.2499999999999956 C-2.092710102099878 -1.3753197776503583, -2.00812685533824 -1.4961171729167695, -1.9151111077974488 -1.606969024216344 C-1.8220953602566576 -1.7178208755159183, -1.7178208755159263 -1.82209536025665, -1.6069690242163523 -1.9151111077974416 C-1.4961171729167784 -2.0081268553382334, -1.3753197776503672 -2.0927101020998724, -1.2500000000000047 -2.1650635094610937 C-1.1246802223496422 -2.237416916822315, -0.9910302842862897 -2.299738906453198, -0.8550503583141776 -2.3492315519647686 C-0.7190704323420656 -2.3987241974763394, -0.5766288372196942 -2.4368913078579806, -0.43412044416733236 -2.462019382530519 C-0.29161205111497057 -2.4871474572030574, -0.1447068147224489 -2.4999999999999996, -7.120580697431198e-15 -2.5 C0.14470681472243463 -2.5000000000000004, 0.29161205111495647 -2.487147457203059, 0.4341204441673183 -2.4620193825305217 C0.5766288372196802 -2.436891307857984, 0.7190704323420518 -2.3987241974763442, 0.8550503583141642 -2.349231551964774 C0.9910302842862766 -2.2997389064532037, 1.1246802223496295 -2.2374169168223212, 1.2499999999999925 -2.165063509461101 C1.3753197776503554 -2.0927101020998804, 1.4961171729167668 -2.008126855338242, 1.6069690242163412 -1.915111107797451 C1.7178208755159157 -1.82209536025666, 1.8220953602566472 -1.7178208755159294, 1.915111107797439 -1.6069690242163557 C2.0081268553382308 -1.496117172916782, 2.09271010209987 -1.3753197776503712, 2.1650635094610915 -1.2500000000000089 C2.237416916822313 -1.1246802223496466, 2.299738906453196 -0.9910302842862939, 2.3492315519647673 -0.855050358314182 C2.3987241974763385 -0.71907043234207, 2.4368913078579792 -0.5766288372196986, 2.462019382530518 -0.4341204441673369 C2.487147457203057 -0.29161205111497523, 2.4936698970884197 -0.07235340736123454, 2.5 -1.1714553645825241e-14 C2.5063301029115803 0.07235340736121111, 2.50633010291158 -0.07235340736122292, 2.5 0" stroke="var(--d-border)" stroke-width="2" fill="none" stroke-dasharray="0 0" style=""></path></g></g></g></g></g></g><defs><filter id="dd78ded4d4418-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dd78ded4d4418-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dd78ded4d4418-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

:::caution[Good to know]{icon="add-document"}
**Amdahl's law**: parallelism speeds up only the part that can be split. If 20% of a job must run in sequence, no number of cores makes it more than 5 times faster.
:::

## 9.3 Threads and their cost

:::tip[In simple words]
A thread is a worker with a notebook (what they are doing) and a bookmark (where they stopped).
:::

:::note[Technical definition]
A **thread** is an independent unit of execution managed by the operating system, with its own **stack** and **instruction pointer**. Threads in one **process** share the heap; separate processes cannot see each other's memory.
:::

The OS scheduler is **preemptive**: it gives each thread a short time slice, then pauses it. A thread that starts I/O is marked **blocked**, and another one runs. Threads on different cores run in parallel, and they communicate through shared memory, which is fast but dangerous (9.6).

| Cost | Detail |
|---|---|
| **Memory** | A stack each. Linux often reserves 8 MB, mostly virtual. At 0.5 to 1 MB of real use, 10,000 threads need 5 to 10 GB |
| **Creation** | A system call, from microseconds to milliseconds |
| **Context switch** | About 1 to 10 microseconds of pure overhead |

So servers use a fixed **thread pool** instead of unlimited threads.

:::caution[Good to know]{icon="add-document"}
In standard Python (CPython), the **GIL** lets only one thread run Python code at a time. Threads help with I/O; use processes for CPU work. From `concurrency_demo.py` (4 tasks each; your times will differ):
:::

```text
4 I/O tasks of 0.1 s
  one by one             0.40 s
  4 threads              0.10 s
4 CPU tasks
  one by one             1.54 s
  4 threads (GIL)        1.61 s
  4 processes            0.87 s
```

## 9.4 The event loop and async/await

:::tip[In simple words]
One waiter serves the whole restaurant. They take an order, move on, and come back when the kitchen bell rings.
:::

:::note[Technical definition]
An **event loop** is usually **one thread**. A task starts its I/O, leaves a **callback** and gives control back. The operating system (**epoll** on Linux, **kqueue** on macOS, IOCP on Windows) reports which sockets are ready.
:::

There are no thread switches and no stack per request, so one loop can hold thousands of connections. The price is one rule: **never block the event loop**. In the demo, a tiny request that normally takes 14 ms took 320 ms, because a 300 ms job was blocking the loop.

Nested callbacks became hard to read, so languages added `async`/`await`. An `await` pauses **that function**, not the program; the rest of the function acts as the callback. Think of a **state machine**: each `await` ends one state.

```javascript
// one after the other: waits add up
const user = await getUser(id);
const settings = await getSettings(id);
// together, when they are independent: waits overlap
const [u, s] = await Promise.all([getUser(id), getSettings(id)]);
```

:::caution[Good to know]{icon="add-document"}
Node.js runs your JavaScript on one thread, but libuv keeps a small worker pool (4 threads by default) for files, DNS lookup and some crypto. Move heavy CPU work to `worker_threads` or a queue. Run several instances to use all cores.
:::

## 9.5 Goroutines and virtual threads

:::tip[In simple words]
A few staff members (OS threads) each carry a stack of very cheap order slips (goroutines).
:::

:::note[Technical definition]
A **virtual thread** is scheduled by the **language runtime** instead of the OS. Go's version is the **goroutine**. Many goroutines share a few OS threads; when one waits for I/O, the runtime runs another on the same thread.
:::

Go's HTTP server starts a goroutine for each connection. `GOMAXPROCS`, by default the number of cores, sets how many threads run Go code at once.

:::caution[Good to know]{icon="add-document"}
A goroutine's stack starts at a few kilobytes. You do not write an event loop in Go, but the runtime has a network poller that uses epoll or kqueue. Java's virtual threads became final in JDK 21.
:::

| | OS threads | Event loop | Goroutines, virtual threads |
|---|---|---|---|
| Scheduled by | Operating system | The loop | Language runtime |
| Cost per task | High | Very low | Low |
| Uses many cores | Yes | One per loop | Yes |
| Good for | CPU bound work | I/O bound work | I/O bound and mixed |
| Main risk | Memory, switching, races | Blocking the loop | Races, leaked goroutines |

## 9.6 Race conditions

:::tip[In simple words]
Two people read "0" on a whiteboard, both add one on paper, and both write "1". One addition is lost.
:::

:::note[Technical definition]
In a **race condition** the result depends on the timing of operations on shared data. In a **lost update**, one change overwrites another.
:::

Adding one is three steps: **read, add, write**. Another thread can run between them. Single-threaded async code has the same problem, because other code runs at every `await`:

```python
if balance >= amount:          # check
    await asyncio.sleep(0.01)  # other tasks run here
    balance -= amount          # act on an old check
```

```text
50 threads each add 1
  without lock: 7
  with lock:    50
two withdrawals of 100 from 100
  without lock: -100
  with lock:    0
```

| Fix | Idea |
|---|---|
| **Lock (mutex)** | Only one task at a time in the critical section |
| **Channel** (Go) | Send messages to the one goroutine that owns the data |
| Atomic operation | Enough for a simple counter |
| Database | One statement that checks and changes; needed with several servers |

:::caution[Good to know]{icon="add-document"}
For money, let the database decide, then check how many rows changed: `UPDATE accounts SET balance = balance - 100 WHERE id = 7 AND balance >= 100`. Locks can cause **deadlock**; always take them in the same order.
:::

## 9.7 Measuring performance

:::tip[In simple words]
Latency is how long one customer waits. Throughput is how many customers the shop serves per hour.
:::

:::note[Technical definition]
**Latency** is the time for one request. **Throughput** is requests handled per unit of time. **Utilization** is the share of capacity in use.
:::

**Averages hide the slow requests.** Suppose 99% of requests take 50 ms and 1% take 5 seconds. The average is 99.5 ms, which looks healthy. At 1 million requests a day, 10,000 of them still take 5 seconds.

**Percentiles** show the tail. P99 = 2 s means 99% of requests finish within 2 s and about 1% take longer. Engineers watch **P95 and P99**, because the slowest requests often do the most valuable work, such as payments.

**Trap:** in the same example, P99 is still 50 ms, because exactly 99% are fast. Only P99.9 shows the 5 seconds.

Read latency **together** with throughput: a system may answer in 150 ms at 10 requests per second and in 2 s at 1,000.

**Why busy systems become slow.** Requests queue behind each other, and the waiting grows very steeply near 100%.

| Utilization | 100 ms of work takes (added, M/M/1 model) |
|---|---|
| 50% | 200 ms |
| 80% | 500 ms |
| 90% | 1,000 ms |
| 99% | 10,000 ms |

:::caution[Good to know]{icon="add-document"}
The formula is service time / (1 − utilization).
:::

Traffic comes in **bursts**, so production systems keep **headroom** and run at about 60 to 80%.

## 9.8 Finding the bottleneck

:::tip[In simple words]
A doctor runs tests before operating.
:::

:::note[Technical definition]
The **bottleneck** is the part that limits the whole system. **Never guess, always measure**: add timings, use a profiler or use traces.
:::

The video's example: a product API is slow, so a team spends a week adding Redis. It is still slow. Timings then show the query takes 10 ms, the cache 5 ms, and a **synchronous call to a remote logging service 500 ms**. Other hidden causes are JSON serialization, a huge payload, and an API called inside a loop.

| Tool | Shows | Best for |
|---|---|---|
| **Profiler** and **flame graph** | Time per function; wider means slower | CPU bound work |
| **Distributed tracing** | Time in each step of one request | I/O bound work |

:::caution[Good to know]{icon="add-document"}
CPU-only profilers miss waiting time. Wall-clock profilers include it, for example `py-spy record --idle`.
:::

## 9.9 Queries and indexes under load

:::tip[In simple words]
You need 20 things and drive to the shop 20 times. Write one list and go once.
:::

:::note[Technical definition]
The **N+1 problem** is one query for a list of N items, then one more query per item. Fix it with a **join** or one `IN` query.
:::

For 20 posts with authors, a loop makes 21 queries; a bulk fetch makes 2, and a join makes 1. At 5 ms each, 1,000 small queries cost 5 seconds. **ORMs** hide this, because a loop looks like normal code. Print the generated SQL, and use eager loading: `select_related` or `prefetch_related` in Django, `includes` in Rails.

Index basics are in chapter 6. For performance work, remember:

| Point | Detail |
|---|---|
| No index | **Sequential scan**: every row is read |
| Cost of an index | Storage, and slower `INSERT`, `UPDATE`, `DELETE` |
| What to index | Columns in filters and joins; add others after traces show a need |
| **Composite** `(user_id, created_at)` | Helps `user_id` alone or both; usually not `created_at` alone |
| **Covering** | Holds every column the query needs, so the table can be skipped |
| `EXPLAIN ANALYZE` | Shows the real plan, before and after the fix |

:::caution[Good to know]{icon="add-document"}
`EXPLAIN ANALYZE` really runs the statement; wrap an `UPDATE` in `BEGIN; ... ROLLBACK;`. PostgreSQL 18 has **skip scan**, which can sometimes use a composite index without its first column. A sequential scan is fine for a small table.
:::

## 9.10 Database connections

:::tip[In simple words]
Shared bicycles: borrow one, ride, return it. Nobody builds a new bicycle for each ride.
:::

:::note[Technical definition]
A **connection pool** keeps open connections that requests borrow and return. It avoids repeating the TCP handshake, encryption, login and session setup, and it limits the total.
:::

| | Internal pool | External pooler (**PgBouncer**) |
|---|---|---|
| Lives in | Each app instance | A separate service |
| Total connections | Grows with every instance | Capped in one place |
| Extra network hop | No | Yes |

**Trap:** every instance has its **own** pool. Three instances with 150 each can open 450 connections, while the database allows 300.

:::caution[Good to know]{icon="add-document"}
PostgreSQL's default `max_connections` is only **100**. PgBouncer's transaction mode shares connections best, but some session features break.
:::

## 9.11 Caching as a scaling step

:::tip[In simple words]
Do the hard work once, write the answer on a sticky note, and read the note next time.
:::

:::note[Technical definition]
A cache keeps the result of an expensive operation in a faster store. Use it **after** fixing queries, indexes and pooling.
:::

Chapter 7 covers the strategies (cache-aside, write-through, write-behind), TTL and event-based invalidation. For scaling, two choices matter:

| | Local (in-process) | Distributed (Redis, Valkey, Memcached) |
|---|---|---|
| Speed | Fastest | One network trip |
| Many servers | Copies can differ | One shared copy |

**Tiered caching** puts a small local cache in front of the shared one.

**Hit rate** is the share of requests served from the cache. It depends on TTL, cache size and access patterns. With a 50 ms hit and an 800 ms miss, a 90% hit rate averages 125 ms, but 20% averages 650 ms.

:::caution[Good to know]{icon="add-document"}
The video gives 2 to 3 ms for a local cache and at least 50 ms for Redis. Both are too high: a local read takes microseconds or less, and Redis in the same data centre usually about a millisecond or less.
:::

## 9.12 Vertical and horizontal scaling

:::tip[In simple words]
Buy a bigger truck, or buy more trucks.
:::

:::note[Technical definition]
**Vertical scaling** gives one server more CPU, memory or disk. **Horizontal scaling** adds more servers that share the traffic.
:::

| | Vertical | Horizontal |
|---|---|---|
| Code changes | None | Must be **stateless** |
| Limit | Largest machine available | Very high |
| One machine fails | Outage without a standby | Others take over |
| Geography | One place | Many regions |
| Complexity | Low | High: a distributed system |

Horizontal scaling brings new problems: sharing requests, keeping state in sync, and noticing dead servers.

:::caution[Good to know]{icon="add-document"}
Five servers give five times the capacity only if they share nothing. Usually they share one database, which becomes the next bottleneck.
:::

**Statelessness.** Any server must be able to answer any request. If a session is saved in server A's memory, server B returns 401.

| State | Wrong place | Right place |
|---|---|---|
| Sessions, cache | Server memory | Redis |
| Uploaded files | Server disk | Object storage (chapter 10) |
| Business data | SQLite file on the server | Central database |

## 9.13 Load balancers and health checks

:::tip[In simple words]
The host at a restaurant door sends each guest to a waiter who can serve them.
:::

:::note[Technical definition]
A **load balancer** receives every request, picks a server with an **algorithm**, and forwards the request. A **health check** is a small repeated request that removes failing servers until they answer again.
:::

| Algorithm | Decides by | Good when |
|---|---|---|
| Round robin | Turn order | Similar requests, equal servers |
| Weighted round robin | Turn order and size | Servers differ in size |
| Least connections | Requests in progress | Some requests are slow |
| Weighted least connections | Both | Slow requests, different sizes |
| Least response time | Measured speed | Some servers struggle |
| Resource-based | Live CPU and memory | Uneven resource use |

Round robin does not know the cost of a request, so heavy ones can pile up on one server. In `scaling_numbers.py` every third request is heavy, the worst case for three servers: the longest wait was 39,600 ms with round robin and 0 ms with least connections.

:::caution[Good to know]{icon="add-document"}
Layer 4 balancers route by IP and port; layer 7 can read the HTTP path and headers. **Sticky sessions** hide state instead of fixing it: if that server dies, its sessions die too.
:::

## 9.14 Scaling the database

:::tip[In simple words]
Hiring cashiers is easy. Keeping ten copies of one account book identical is hard.
:::

:::note[Technical definition]
**Read replicas** are copies that serve only reads, while one **primary** takes all writes. **Sharding** splits rows across several databases by a **sharding key**.
:::

| | Read replicas | Sharding |
|---|---|---|
| Each server holds | Everything | Part of the data |
| Scales | Reads only | Reads, writes and size |
| Main problem | Replication lag | Choosing the key, cross-shard queries |

Reads are often 70 to 90% of traffic, so replicas help a lot. Placed near distant users, they also cut latency.

**Replication lag.** A user saves a new name, the page reads from a replica 200 ms behind, and the old name appears. Fixes: read from the primary just after a write (**read-your-own-writes**), wait until the replica has caught up, or delay the refetch in the frontend.

**Sharding key.** A query is fast only if it contains the key.

:::caution[Good to know]{icon="add-document"}
Sharding `orders` by date sends all of today's writes to one **hot shard**, and "orders of user 5" must ask every shard. A hash of `user_id` suits that query better. **Partitioning** usually means splitting a table inside one server.
:::

**Managed databases** (RDS, Neon, PlanetScale, CockroachDB, YugabyteDB) run replication, backups and failover for you. Do not build this yourself, but understand it well enough to configure it.

:::caution[Good to know]{icon="add-document"}
SQLite has no built-in replication, although the video lists it; tools such as Litestream add it.
:::

## 9.15 CDN and edge computing

:::tip[In simple words]
Open a small shop in each neighbourhood instead of sending everyone to the central warehouse.
:::

:::note[Technical definition]
A **CDN** caches content on servers close to users, called edge locations or PoPs. **Edge computing** runs your own code there.
:::

Light in fibre covers about 200,000 km per second, so a 20,000 km round trip needs at least 100 ms. Only moving content closer helps.

- **Cache** JS, CSS, images, video, fonts and API responses that rarely change. Do not cache private data.
- **Purge** old copies when content changes, for example by tag. Files with a hash in the name can be cached for a year.
- **Protection:** a CDN absorbs **DDoS** traffic that would crash your servers or cause a huge autoscaling bill. Allow only the CDN to reach your origin.
- **Edge** suits session checks, redirects and language selection. Memory, CPU time and the runtime are limited, so business logic and databases stay in the main data centre.

:::caution[Good to know]{icon="add-document"}
An edge check is fast only if it does not call home, for example by verifying a signed JWT.
:::

## 9.16 Asynchronous processing

:::tip[In simple words]
At a café you pay and take a token. You do not stand at the counter while the coffee is made.
:::

:::note[Technical definition]
The server does the essential work, **responds**, and leaves the rest to a background **worker** through a **queue**. This lowers **perceived latency**.
:::

Ask: must the user see this result now? An invite is saved in the request (about 100 ms), and the email goes to a queue, instead of about 400 ms for both. Video encoding, thumbnails and account deletion also fit. For account deletion, first mark it deleted and end its sessions. See chapter 7.

## 9.17 Microservices

:::tip[In simple words]
Split one big shop into stalls, so each team opens and changes its own.
:::

:::note[Technical definition]
A **monolith** is one deployable unit. **Microservices** are independently deployable services that talk over the network.
:::

| Reason to split | Cost you accept |
|---|---|
| Teams release independently | Network calls can be slow or fail |
| Scale only the busy part | Debugging needs distributed tracing |
| Best language for each job | Data consistency across several databases |

A monolith is simple to build, test and deploy, and its modules call each other directly. It starts to hurt in three ways: one unfinished module blocks the release of all the others, scaling copies every module even when only payments is busy, and everyone is tied to one language.

The main benefit is scaling **teams**, roughly above 100 developers in the video's view. A small team should stay with a monolith.

:::caution[Good to know]{icon="add-document"}
A **modular monolith** (one deployment, strict module boundaries) is a good middle step.
:::

## 9.18 Autoscaling and serverless

:::tip[In simple words]
Renting a shop all month, or taking a taxi only when you need a ride.
:::

:::note[Technical definition]
**Autoscaling** adds or removes servers from a metric, between a minimum and a maximum. In **serverless**, you supply functions and triggers; the provider runs them on demand and bills for use.
:::

With traditional servers you do **capacity planning**: too little gives errors, too much wastes money. Autoscaling helps, but it reacts late and always bills the minimum.

| Serverless limit | Meaning |
|---|---|
| **Cold start** | Extra delay when no warm instance is ready |
| Time limit | Long jobs do not fit |
| No lasting state | Memory is lost when an instance goes |
| Connections | Hundreds of instances can exhaust a database; use a proxy |

It fits short, irregular, event-driven work, such as resizing an uploaded image. It suits WebSockets and steady heavy traffic poorly.

:::caution[Good to know]{icon="add-document"}
Go and Rust functions start quickly; slow cold starts come mainly from the JVM, .NET and large packages. The video gives 15 minutes as the Lambda limit; in November 2026 AWS announced 30 minutes for on-demand event functions.
:::

## 9.19 The order of work

:::tip[In simple words]
Do not buy a stadium for your first ten guests.
:::

:::note[Technical definition]
Scale the **measured** limit with the **simplest** fix, keep some headroom, then measure again.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 9.19 The order of work" style="--w:276px"><svg id="def890f286aa7" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 276px;" viewBox="0 0 276 593" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#def890f286aa7{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#def890f286aa7 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#def890f286aa7 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#def890f286aa7 .error-icon{fill:var(--d-fill-3);}#def890f286aa7 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#def890f286aa7 .edge-thickness-normal{stroke-width:1px;}#def890f286aa7 .edge-thickness-thick{stroke-width:3.5px;}#def890f286aa7 .edge-pattern-solid{stroke-dasharray:0;}#def890f286aa7 .edge-thickness-invisible{stroke-width:0;fill:none;}#def890f286aa7 .edge-pattern-dashed{stroke-dasharray:3;}#def890f286aa7 .edge-pattern-dotted{stroke-dasharray:2;}#def890f286aa7 .marker{fill:var(--d-line);stroke:var(--d-line);}#def890f286aa7 .marker.cross{stroke:var(--d-line);}#def890f286aa7 svg{font-family:Inter Variable;font-size:14px;}#def890f286aa7 p{margin:0;}#def890f286aa7 .label{font-family:Inter Variable;color:var(--d-text);}#def890f286aa7 .cluster-label text{fill:var(--d-text);}#def890f286aa7 .cluster-label span{color:var(--d-text);}#def890f286aa7 .cluster-label span p{background-color:transparent;}#def890f286aa7 .label text,#def890f286aa7 span{fill:var(--d-text);color:var(--d-text);}#def890f286aa7 .node rect,#def890f286aa7 .node circle,#def890f286aa7 .node ellipse,#def890f286aa7 .node polygon,#def890f286aa7 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#def890f286aa7 .rough-node .label text,#def890f286aa7 .node .label text,#def890f286aa7 .image-shape .label,#def890f286aa7 .icon-shape .label{text-anchor:middle;}#def890f286aa7 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#def890f286aa7 .rough-node .label,#def890f286aa7 .node .label,#def890f286aa7 .image-shape .label,#def890f286aa7 .icon-shape .label{text-align:center;}#def890f286aa7 .node.clickable{cursor:pointer;}#def890f286aa7 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#def890f286aa7 .arrowheadPath{fill:#0b0b0b;}#def890f286aa7 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#def890f286aa7 .flowchart-link{stroke:var(--d-line);fill:none;}#def890f286aa7 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#def890f286aa7 .edgeLabel p{background-color:var(--d-fill-3);}#def890f286aa7 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#def890f286aa7 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#def890f286aa7 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#def890f286aa7 .cluster text{fill:var(--d-text);}#def890f286aa7 .cluster span{color:var(--d-text);}#def890f286aa7 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#def890f286aa7 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#def890f286aa7 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#def890f286aa7 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#def890f286aa7 rect.text{fill:none;stroke-width:0;}#def890f286aa7 .icon-shape,#def890f286aa7 .image-shape{background-color:var(--d-fill-3);text-align:center;}#def890f286aa7 .icon-shape p,#def890f286aa7 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#def890f286aa7 .icon-shape .label rect,#def890f286aa7 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#def890f286aa7 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#def890f286aa7 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#def890f286aa7 .node .neo-node{stroke:var(--d-border);}#def890f286aa7 [data-look="neo"].node rect,#def890f286aa7 [data-look="neo"].cluster rect,#def890f286aa7 [data-look="neo"].node polygon{stroke:url(#def890f286aa7-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#def890f286aa7 [data-look="neo"].swimlane.cluster rect{filter:none;}#def890f286aa7 [data-look="neo"].node path{stroke:url(#def890f286aa7-gradient);stroke-width:1px;}#def890f286aa7 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#def890f286aa7 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#def890f286aa7 [data-look="neo"].node circle{stroke:url(#def890f286aa7-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#def890f286aa7 [data-look="neo"].node circle .state-start{fill:#000000;}#def890f286aa7 [data-look="neo"].icon-shape .icon{fill:url(#def890f286aa7-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#def890f286aa7 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#def890f286aa7-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#def890f286aa7 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="def890f286aa7_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="def890f286aa7_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="def890f286aa7_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="def890f286aa7_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="def890f286aa7_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="def890f286aa7_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="def890f286aa7_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="def890f286aa7_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="def890f286aa7_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="def890f286aa7_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="def890f286aa7_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="def890f286aa7_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M138,80L138,84.167C138,88.333,138,96.667,138,104.333C138,112,138,119,138,122.5L138,126" id="def890f286aa7-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTM4LCJ5Ijo4MH0seyJ4IjoxMzgsInkiOjEwNX0seyJ4IjoxMzgsInkiOjEzMH1d" data-look="classic" marker-end="url(#def890f286aa7_flowchart-v2-pointEnd)"></path><path d="M138,181L138,185.167C138,189.333,138,197.667,138,205.333C138,213,138,220,138,223.5L138,227" id="def890f286aa7-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MTM4LCJ5IjoxODF9LHsieCI6MTM4LCJ5IjoyMDZ9LHsieCI6MTM4LCJ5IjoyMzF9XQ==" data-look="classic" marker-end="url(#def890f286aa7_flowchart-v2-pointEnd)"></path><path d="M138,282L138,286.167C138,290.333,138,298.667,138,306.333C138,314,138,321,138,324.5L138,328" id="def890f286aa7-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6MTM4LCJ5IjoyODJ9LHsieCI6MTM4LCJ5IjozMDd9LHsieCI6MTM4LCJ5IjozMzJ9XQ==" data-look="classic" marker-end="url(#def890f286aa7_flowchart-v2-pointEnd)"></path><path d="M138,383L138,387.167C138,391.333,138,399.667,138,407.333C138,415,138,422,138,425.5L138,429" id="def890f286aa7-L_D_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_E_0" data-points="W3sieCI6MTM4LCJ5IjozODN9LHsieCI6MTM4LCJ5Ijo0MDh9LHsieCI6MTM4LCJ5Ijo0MzN9XQ==" data-look="classic" marker-end="url(#def890f286aa7_flowchart-v2-pointEnd)"></path><path d="M138,484L138,488.167C138,492.333,138,500.667,138,508.333C138,516,138,523,138,526.5L138,530" id="def890f286aa7-L_E_F_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_E_F_0" data-points="W3sieCI6MTM4LCJ5Ijo0ODR9LHsieCI6MTM4LCJ5Ijo1MDl9LHsieCI6MTM4LCJ5Ijo1MzR9XQ==" data-look="classic" marker-end="url(#def890f286aa7_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_D_E_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_E_F_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="def890f286aa7-flowchart-A-0" data-look="classic" transform="translate(138, 44)"><rect class="basic label-container" style="" x="-130" y="-36" width="260" height="72"></rect><g class="label" style="" transform="translate(-100, -21)"><rect></rect><foreignObject width="200" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;"><span class="nodeLabel"><p>Measure and find the bottleneck</p></span></div></foreignObject></g></g><g class="node default" id="def890f286aa7-flowchart-B-1" data-look="classic" transform="translate(138, 155.5)"><rect class="basic label-container" style="" x="-124.2578125" y="-25.5" width="248.515625" height="51"></rect><g class="label" style="" transform="translate(-94.2578125, -10.5)"><rect></rect><foreignObject width="188.515625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Fix queries, indexes, pooling</p></span></div></foreignObject></g></g><g class="node default" id="def890f286aa7-flowchart-C-3" data-look="classic" transform="translate(138, 256.5)"><rect class="basic label-container" style="" x="-74.5859375" y="-25.5" width="149.171875" height="51"></rect><g class="label" style="" transform="translate(-44.5859375, -10.5)"><rect></rect><foreignObject width="89.171875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Bigger server</p></span></div></foreignObject></g></g><g class="node default" id="def890f286aa7-flowchart-D-5" data-look="classic" transform="translate(138, 357.5)"><rect class="basic label-container" style="" x="-80.3046875" y="-25.5" width="160.609375" height="51"></rect><g class="label" style="" transform="translate(-50.3046875, -10.5)"><rect></rect><foreignObject width="100.609375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Cache hot data</p></span></div></foreignObject></g></g><g class="node default" id="def890f286aa7-flowchart-E-7" data-look="classic" transform="translate(138, 458.5)"><rect class="basic label-container" style="" x="-120.6328125" y="-25.5" width="241.265625" height="51"></rect><g class="label" style="" transform="translate(-90.6328125, -10.5)"><rect></rect><foreignObject width="181.265625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>More servers, read replicas</p></span></div></foreignObject></g></g><g class="node default" id="def890f286aa7-flowchart-F-9" data-look="classic" transform="translate(138, 559.5)"><rect class="basic label-container" style="" x="-109.9453125" y="-25.5" width="219.890625" height="51"></rect><g class="label" style="" transform="translate(-79.9453125, -10.5)"><rect></rect><foreignObject width="159.890625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Sharding, microservices</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="def890f286aa7-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="def890f286aa7-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="def890f286aa7-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

This order is a guide; your measurements decide. The one thing worth adding on day one is **observability** (chapter 8). Performance work never finishes: build, watch, diagnose, improve.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Backend from First Principles](https://www.youtube.com/watch?v=0Rwb4Xmlcwc) by Sriniously and [API Design and Architecture](https://www.youtube.com/watch?v=XvFmUE-36Kc) by Caleb Curry, with corrections and additions.

</div>
