---
title: "Method and estimation"
description: "You are asked to plan a restaurant, not to cook one dish. First you find out who will eat there, then you draw the floor plan, and only then do you argue about the oven."
head: [{"tag":"title","content":"Method and estimation | High Level Design notes"},{"tag":"style","content":"html:root{--hue:15}"}]
sidebar: {"label":"1. Method and estimation","order":1}
---

<nav class="doc-tabs" aria-label="High Level Design documents" data-pagefind-ignore><a href="/high-level-design/handbook/" aria-current="true">Handbook</a><a href="/high-level-design/interview/">Interview</a><a href="/high-level-design/visual/">Visual guide</a><a href="/high-level-design/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>27 system designs</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/High_Level_Design_Learning_Handbook.pdf">Handbook PDF</a></p>

## 1.1 What high-level design means

:::tip[In simple words]
You are asked to plan a restaurant, not to cook one dish. First you find out who will eat there, then you draw the floor plan, and only then do you argue about the oven.
:::

:::note[Technical definition]
**High-level design (HLD)** decides which services and data stores exist, how they talk, and how the system behaves under load and failure. A system design interview is a guided conversation that turns a vague request into requirements, estimates, an architecture and defended trade-offs.
:::

Start with a pizza shop that has one chef, and let the business grow. Every problem has a technical twin.

| In the pizza shop | Technical idea |
|---|---|
| Ask the one chef to do more, pay more | **Vertical scaling**, better throughput from the same resource |
| Make pizza bases at 4 a.m. | **Pre-processing** in off-peak hours (batch jobs) |
| Keep a backup chef | No **single point of failure**: primary and replica |
| Hire many chefs | **Horizontal scaling** |
| Garlic bread to the bread expert, pizza to the pizza experts | **Microservices**, each scaled alone |
| Open a second shop | **Distributed system**: survives a power cut, closer to customers |
| A desk sends each order to the best shop | **Load balancer** |
| Delivery agents and kitchens do not know each other's details | **Decoupling** |
| Record when an oven slowed down, then summarise | **Logging** and **metrics** |
| The agent can carry burgers tomorrow | **Extensibility** |

A good router decides on the metric the customer cares about, using live information. Shop 1 is popular: 60 minutes of queue, 5 to cook and 10 to deliver, 75 in total. Shop 2 has a short queue and totals 65. The order goes to shop 2.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 1.1 What high-level design means" style="--w:803px"><svg id="d5fcb263622b9" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 802.5625px;" viewBox="0 0 802.5625 168" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d5fcb263622b9{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d5fcb263622b9 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d5fcb263622b9 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d5fcb263622b9 .error-icon{fill:var(--d-fill-3);}#d5fcb263622b9 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d5fcb263622b9 .edge-thickness-normal{stroke-width:1px;}#d5fcb263622b9 .edge-thickness-thick{stroke-width:3.5px;}#d5fcb263622b9 .edge-pattern-solid{stroke-dasharray:0;}#d5fcb263622b9 .edge-thickness-invisible{stroke-width:0;fill:none;}#d5fcb263622b9 .edge-pattern-dashed{stroke-dasharray:3;}#d5fcb263622b9 .edge-pattern-dotted{stroke-dasharray:2;}#d5fcb263622b9 .marker{fill:var(--d-line);stroke:var(--d-line);}#d5fcb263622b9 .marker.cross{stroke:var(--d-line);}#d5fcb263622b9 svg{font-family:Inter Variable;font-size:14px;}#d5fcb263622b9 p{margin:0;}#d5fcb263622b9 .label{font-family:Inter Variable;color:var(--d-text);}#d5fcb263622b9 .cluster-label text{fill:var(--d-text);}#d5fcb263622b9 .cluster-label span{color:var(--d-text);}#d5fcb263622b9 .cluster-label span p{background-color:transparent;}#d5fcb263622b9 .label text,#d5fcb263622b9 span{fill:var(--d-text);color:var(--d-text);}#d5fcb263622b9 .node rect,#d5fcb263622b9 .node circle,#d5fcb263622b9 .node ellipse,#d5fcb263622b9 .node polygon,#d5fcb263622b9 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d5fcb263622b9 .rough-node .label text,#d5fcb263622b9 .node .label text,#d5fcb263622b9 .image-shape .label,#d5fcb263622b9 .icon-shape .label{text-anchor:middle;}#d5fcb263622b9 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d5fcb263622b9 .rough-node .label,#d5fcb263622b9 .node .label,#d5fcb263622b9 .image-shape .label,#d5fcb263622b9 .icon-shape .label{text-align:center;}#d5fcb263622b9 .node.clickable{cursor:pointer;}#d5fcb263622b9 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d5fcb263622b9 .arrowheadPath{fill:#0b0b0b;}#d5fcb263622b9 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d5fcb263622b9 .flowchart-link{stroke:var(--d-line);fill:none;}#d5fcb263622b9 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d5fcb263622b9 .edgeLabel p{background-color:var(--d-fill-3);}#d5fcb263622b9 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d5fcb263622b9 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d5fcb263622b9 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d5fcb263622b9 .cluster text{fill:var(--d-text);}#d5fcb263622b9 .cluster span{color:var(--d-text);}#d5fcb263622b9 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d5fcb263622b9 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d5fcb263622b9 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d5fcb263622b9 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d5fcb263622b9 rect.text{fill:none;stroke-width:0;}#d5fcb263622b9 .icon-shape,#d5fcb263622b9 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d5fcb263622b9 .icon-shape p,#d5fcb263622b9 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d5fcb263622b9 .icon-shape .label rect,#d5fcb263622b9 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d5fcb263622b9 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d5fcb263622b9 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d5fcb263622b9 .node .neo-node{stroke:var(--d-border);}#d5fcb263622b9 [data-look="neo"].node rect,#d5fcb263622b9 [data-look="neo"].cluster rect,#d5fcb263622b9 [data-look="neo"].node polygon{stroke:url(#d5fcb263622b9-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5fcb263622b9 [data-look="neo"].swimlane.cluster rect{filter:none;}#d5fcb263622b9 [data-look="neo"].node path{stroke:url(#d5fcb263622b9-gradient);stroke-width:1px;}#d5fcb263622b9 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5fcb263622b9 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d5fcb263622b9 [data-look="neo"].node circle{stroke:url(#d5fcb263622b9-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5fcb263622b9 [data-look="neo"].node circle .state-start{fill:#000000;}#d5fcb263622b9 [data-look="neo"].icon-shape .icon{fill:url(#d5fcb263622b9-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5fcb263622b9 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d5fcb263622b9-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5fcb263622b9 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d5fcb263622b9_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d5fcb263622b9_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d5fcb263622b9_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d5fcb263622b9_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d5fcb263622b9_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d5fcb263622b9_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d5fcb263622b9_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d5fcb263622b9_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d5fcb263622b9_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d5fcb263622b9_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d5fcb263622b9_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d5fcb263622b9_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M132.438,84L136.604,84C140.771,84,149.104,84,156.771,84C164.438,84,171.438,84,174.938,84L178.438,84" id="d5fcb263622b9-L_C_R_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_R_0" data-points="W3sieCI6MTMyLjQzNzUsInkiOjg0fSx7IngiOjE1Ny40Mzc1LCJ5Ijo4NH0seyJ4IjoxODIuNDM3NSwieSI6ODR9XQ==" data-look="classic" marker-end="url(#d5fcb263622b9_flowchart-v2-pointEnd)"></path><path d="M323.719,59.617L336.329,55.264C348.94,50.911,374.161,42.206,398.953,37.853C423.745,33.5,448.107,33.5,460.288,33.5L472.469,33.5" id="d5fcb263622b9-L_R_S1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_R_S1_0" data-points="W3sieCI6MzIzLjcxODc1LCJ5Ijo1OS42MTY5NzAxNTAwNTA3M30seyJ4IjozOTkuMzgyODEyNSwieSI6MzMuNX0seyJ4Ijo0NzYuNDY4NzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d5fcb263622b9_flowchart-v2-pointEnd)"></path><path d="M323.719,108.383L336.329,112.736C348.94,117.089,374.161,125.794,398.716,130.147C423.271,134.5,447.159,134.5,459.103,134.5L471.047,134.5" id="d5fcb263622b9-L_R_S2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_R_S2_0" data-points="W3sieCI6MzIzLjcxODc1LCJ5IjoxMDguMzgzMDI5ODQ5OTQ5Mjd9LHsieCI6Mzk5LjM4MjgxMjUsInkiOjEzNC41fSx7IngiOjQ3NS4wNDY4NzUsInkiOjEzNC41fV0=" data-look="classic" marker-end="url(#d5fcb263622b9_flowchart-v2-pointEnd)"></path><path d="M580.328,33.5L584.732,33.5C589.135,33.5,597.943,33.5,610.523,37.381C623.104,41.262,639.458,49.023,647.636,52.904L655.813,56.785" id="d5fcb263622b9-L_S1_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S1_D_0" data-points="W3sieCI6NTgwLjMyODEyNSwieSI6MzMuNX0seyJ4Ijo2MDYuNzUsInkiOjMzLjV9LHsieCI6NjU5LjQyNjM2MTM4NjEzODYsInkiOjU4LjV9XQ==" data-look="classic" marker-end="url(#d5fcb263622b9_flowchart-v2-pointEnd)"></path><path d="M581.75,134.5L585.917,134.5C590.083,134.5,598.417,134.5,610.76,130.619C623.104,126.738,639.458,118.977,647.636,115.096L655.813,111.215" id="d5fcb263622b9-L_S2_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S2_D_0" data-points="W3sieCI6NTgxLjc1LCJ5IjoxMzQuNX0seyJ4Ijo2MDYuNzUsInkiOjEzNC41fSx7IngiOjY1OS40MjYzNjEzODYxMzg2LCJ5IjoxMDkuNX1d" data-look="classic" marker-end="url(#d5fcb263622b9_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_C_R_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(399.3828125, 33.5)"><g class="label" data-id="L_R_S1_0" transform="translate(-21.984375, -10.5)"><foreignObject width="43.96875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>75 min</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(399.3828125, 134.5)"><g class="label" data-id="L_R_S2_0" transform="translate(-50.6640625, -10.5)"><foreignObject width="101.328125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>65 min, chosen</p></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_S1_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_S2_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d5fcb263622b9-flowchart-C-0" data-look="classic" transform="translate(70.21875, 84)"><rect class="basic label-container" style="" x="-62.21875" y="-25.5" width="124.4375" height="51"></rect><g class="label" style="" transform="translate(-32.21875, -10.5)"><rect></rect><foreignObject width="64.4375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Customer</p></span></div></foreignObject></g></g><g class="node default" id="d5fcb263622b9-flowchart-R-1" data-look="classic" transform="translate(253.078125, 84)"><rect class="basic label-container" style="" x="-70.640625" y="-25.5" width="141.28125" height="51"></rect><g class="label" style="" transform="translate(-40.640625, -10.5)"><rect></rect><foreignObject width="81.28125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Order router</p></span></div></foreignObject></g></g><g class="node default" id="d5fcb263622b9-flowchart-S1-3" data-look="classic" transform="translate(528.3984375, 33.5)"><rect class="basic label-container" style="" x="-51.9296875" y="-25.5" width="103.859375" height="51"></rect><g class="label" style="" transform="translate(-21.9296875, -10.5)"><rect></rect><foreignObject width="43.859375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Shop 1</p></span></div></foreignObject></g></g><g class="node default" id="d5fcb263622b9-flowchart-S2-5" data-look="classic" transform="translate(528.3984375, 134.5)"><rect class="basic label-container" style="" x="-53.3515625" y="-25.5" width="106.703125" height="51"></rect><g class="label" style="" transform="translate(-23.3515625, -10.5)"><rect></rect><foreignObject width="46.703125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Shop 2</p></span></div></foreignObject></g></g><g class="node default" id="d5fcb263622b9-flowchart-D-7" data-look="classic" transform="translate(713.15625, 84)"><rect class="basic label-container" style="" x="-81.40625" y="-25.5" width="162.8125" height="51"></rect><g class="label" style="" transform="translate(-51.40625, -10.5)"><rect></rect><foreignObject width="102.8125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Delivery agents</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d5fcb263622b9-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d5fcb263622b9-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d5fcb263622b9-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

| | High-level design | Low-level design (LLD) |
|---|---|---|
| Question | Which services and stores, and how do they talk? | Which classes, objects and methods build one of them? |
| Concerns | Deployment, scale, failure, data flow | Clean, extensible code |
| You draw | Architecture and sequence diagrams | Class diagrams, then code |

## 1.2 What the interviewer looks for

:::tip[In simple words]
There is no answer key. The interviewer wants evidence that they would enjoy building something with you.
:::

Software is expensive to build, so companies want people who are likely to build it right the first time. The round weighs more for senior roles, and it can decide your level and pay. The signals are:

- Can you turn an unclear problem into concrete technical requirements?
- Can you design something that meets them, and justify the trade-offs?
- Can you explain and defend your decisions clearly?
- Would you work well with the team?

Three pillars support all of this. **Clarity of thought** means others can follow your reasoning. **Flexibility** means you do not cling to one design when the situation changes. **Knowledge** means you know how real systems are built.

## 1.3 The framework: seven steps

:::tip[In simple words]
Say aloud which step you are on, like a pilot reading a checklist.
:::

The interviewer gives one sentence, such as "design a URL shortener". These timings are for a 45 minute interview.

| Step | Time | What you do |
|---|---|---|
| 1. Requirements | 5 min | **Functional:** 3 or 4 features. **Non-functional:** scale, latency, availability, consistency, durability. Say what is out of scope |
| 2. Estimates | 5 min | Only numbers that change the design: requests per second, read to write ratio, storage growth |
| 3. API | 5 min | A few endpoints with inputs and outputs (chapter 2) |
| 4. Data model | 5 min | Entities, keys and access patterns; then a store that fits |
| 5. Architecture | 10 min | Boxes and arrows for every functional requirement; simple version first |
| 6. Deep dive | 12 min | The two parts that are really hard: hot keys, fan-out, ordering |
| 7. Wrap up | 3 min | Bottlenecks, single points of failure, what you would do with more time |

If a requirement changes in the middle, go back to step 1 for that part, keep what still holds and alter the rest.

## 1.4 The same framework in four steps

:::tip[In simple words]
The same journey with fewer stations.
:::

This shorter version comes from ByteByteGo. The steps below add up to 45 minutes of design. With about 5 minutes of introductions and 5 minutes for your questions, that fits a slot of about 55 minutes; in a 45 minute slot, shorten steps 2 and 3. The timings are a guideline and differ a little from the seven-step ones.

| Step | Covers | Time | You leave with |
|---|---|---|---|
| 1. Understand and scope | 1, 2 | about 5 min | A short, prioritised feature list and the key non-functional requirements, both agreed |
| 2. High-level design and buy-in | 3, 4, 5 | about 20 min | APIs, diagram and data model the interviewer accepts |
| 3. Deep dive | 6 | about 15 min | 2 or 3 hard problems solved, with trade-offs |
| 4. Wrap up | 7 | about 5 min | A summary of what is special here |

**While scoping,** ask why the system is built, who uses it and which features matter most. "A chat app" may mean small groups (WhatsApp), office chat (Slack) or large communities (Discord). Scale makes a question hard: a Twitter clone for a few hundred users is easy, but one for hundreds of millions, some with millions of followers, is not.

### While drawing

- Work top down and start with the APIs, the contract between clients and backend. Follow REST unless told otherwise. Add no API that serves no agreed feature.
- If the server must push to clients, WebSocket is the common answer. It makes the service **stateful**, so be ready to discuss that.
- Walk each feature through the diagram from end to end.
- Do not name the exact database product yet. Settle the schema, the access patterns and the read to write ratio first. If the data model decides whether you meet the requirements, move it to the deep dive.
- Keep a **parking list** of points to revisit.

**In the deep dive,** choose the topics with the interviewer, and ask if something seems to bother them. For each problem:

1. State it with a number: "1 million location writes per second is too much for one database".
2. Offer at least two solutions: send updates less often, or use a store built for that write rate.
3. Compare the trade-offs, using numbers.
4. Pick one, and check that the interviewer is satisfied.

**In the wrap-up,** summarise briefly and leave time for your own questions.

## 1.5 A good conversation

:::tip[In simple words]
It should feel like two colleagues at a whiteboard, not like a speech.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 1.5 A good conversation" style="--w:681px"><svg id="d295368d3e4f8" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width: 681px;" viewBox="-50 -10 681 621" role="graphics-document document" aria-roledescription="sequence"><g><rect x="431" y="535" fill="#eaeaea" stroke="#666" width="150" height="65" name="C" rx="3" ry="3" class="actor actor-bottom"></rect><text x="506" y="567.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="506" dy="0">Candidate</tspan></text></g><g><rect x="0" y="535" fill="#eaeaea" stroke="#666" width="150" height="65" name="I" rx="3" ry="3" class="actor actor-bottom"></rect><text x="75" y="567.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Interviewer</tspan></text></g><g><line id="actor11" x1="506" y1="65" x2="506" y2="535" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="C" data-et="life-line" data-id="C"></line><g id="root-11" data-et="participant" data-type="participant" data-id="C"><rect x="431" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="C" rx="3" ry="3" class="actor actor-top"></rect><text x="506" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="506" dy="0">Candidate</tspan></text></g></g><g><line id="actor10" x1="75" y1="65" x2="75" y2="535" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="I" data-et="life-line" data-id="I"></line><g id="root-10" data-et="participant" data-type="participant" data-id="I"><rect x="0" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="I" rx="3" ry="3" class="actor actor-top"></rect><text x="75" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Interviewer</tspan></text></g></g><style>#d295368d3e4f8{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d295368d3e4f8 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d295368d3e4f8 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d295368d3e4f8 .error-icon{fill:var(--d-fill-3);}#d295368d3e4f8 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d295368d3e4f8 .edge-thickness-normal{stroke-width:1px;}#d295368d3e4f8 .edge-thickness-thick{stroke-width:3.5px;}#d295368d3e4f8 .edge-pattern-solid{stroke-dasharray:0;}#d295368d3e4f8 .edge-thickness-invisible{stroke-width:0;fill:none;}#d295368d3e4f8 .edge-pattern-dashed{stroke-dasharray:3;}#d295368d3e4f8 .edge-pattern-dotted{stroke-dasharray:2;}#d295368d3e4f8 .marker{fill:var(--d-line);stroke:var(--d-line);}#d295368d3e4f8 .marker.cross{stroke:var(--d-line);}#d295368d3e4f8 svg{font-family:Inter Variable;font-size:14px;}#d295368d3e4f8 p{margin:0;}#d295368d3e4f8 .actor{stroke:var(--d-border);fill:var(--d-fill);stroke-width:1;}#d295368d3e4f8 rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d295368d3e4f8 rect.note[data-look="neo"]{stroke:var(--d-border);fill:var(--d-fill-2);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d295368d3e4f8 text.actor&gt;tspan{fill:var(--d-text);stroke:none;}#d295368d3e4f8 .actor-line{stroke:var(--d-line);}#d295368d3e4f8 .innerArc{stroke-width:1.5;stroke-dasharray:none;}#d295368d3e4f8 .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:var(--d-text);}#d295368d3e4f8 .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:var(--d-text);}#d295368d3e4f8 [id$="-arrowhead"] path{fill:var(--d-text);stroke:var(--d-text);}#d295368d3e4f8 .sequenceNumber{fill:#7e7d7c;}#d295368d3e4f8 [id$="-sequencenumber"]{fill:var(--d-text);}#d295368d3e4f8 [id$="-crosshead"] path{fill:var(--d-text);stroke:var(--d-text);}#d295368d3e4f8 .messageText{fill:var(--d-text);stroke:none;}#d295368d3e4f8 .labelBox{stroke:var(--d-border);fill:var(--d-fill-2);filter:none;}#d295368d3e4f8 .labelText,#d295368d3e4f8 .labelText&gt;tspan{fill:var(--d-text);stroke:none;}#d295368d3e4f8 .loopText,#d295368d3e4f8 .loopText&gt;tspan{fill:var(--d-text);stroke:none;}#d295368d3e4f8 .sectionTitle,#d295368d3e4f8 .sectionTitle&gt;tspan{fill:var(--d-text);stroke:none;}#d295368d3e4f8 .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:var(--d-border);fill:var(--d-border);}#d295368d3e4f8 .note{stroke:var(--d-border);fill:var(--d-fill-2);}#d295368d3e4f8 .noteText,#d295368d3e4f8 .noteText&gt;tspan{fill:var(--d-text);stroke:none;font-weight:normal;}#d295368d3e4f8 .activation0{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d295368d3e4f8 .activation1{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d295368d3e4f8 .activation2{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d295368d3e4f8 .actorPopupMenu{position:absolute;}#d295368d3e4f8 .actorPopupMenuPanel{position:absolute;fill:var(--d-fill);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#d295368d3e4f8 .actor-man circle,#d295368d3e4f8 line{fill:var(--d-fill);stroke-width:2px;}#d295368d3e4f8 g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:var(--d-border);}#d295368d3e4f8 .node .neo-node{stroke:var(--d-border);}#d295368d3e4f8 [data-look="neo"].node rect,#d295368d3e4f8 [data-look="neo"].cluster rect,#d295368d3e4f8 [data-look="neo"].node polygon{stroke:url(#d295368d3e4f8-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d295368d3e4f8 [data-look="neo"].swimlane.cluster rect{filter:none;}#d295368d3e4f8 [data-look="neo"].node path{stroke:url(#d295368d3e4f8-gradient);stroke-width:1px;}#d295368d3e4f8 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d295368d3e4f8 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d295368d3e4f8 [data-look="neo"].node circle{stroke:url(#d295368d3e4f8-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d295368d3e4f8 [data-look="neo"].node circle .state-start{fill:#000000;}#d295368d3e4f8 [data-look="neo"].icon-shape .icon{fill:url(#d295368d3e4f8-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d295368d3e4f8 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d295368d3e4f8-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d295368d3e4f8 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g></g><defs><symbol id="d295368d3e4f8-computer" width="24" height="24"><path transform="scale(.5)" d="M2 2v13h20v-13h-20zm18 11h-16v-9h16v9zm-10.228 6l.466-1h3.524l.467 1h-4.457zm14.228 3h-24l2-6h2.104l-1.33 4h18.45l-1.297-4h2.073l2 6zm-5-10h-14v-7h14v7z"></path></symbol></defs><defs><symbol id="d295368d3e4f8-database" fill-rule="evenodd" clip-rule="evenodd"><path transform="scale(.5)" d="M12.258.001l.256.004.255.005.253.008.251.01.249.012.247.015.246.016.242.019.241.02.239.023.236.024.233.027.231.028.229.031.225.032.223.034.22.036.217.038.214.04.211.041.208.043.205.045.201.046.198.048.194.05.191.051.187.053.183.054.18.056.175.057.172.059.168.06.163.061.16.063.155.064.15.066.074.033.073.033.071.034.07.034.069.035.068.035.067.035.066.035.064.036.064.036.062.036.06.036.06.037.058.037.058.037.055.038.055.038.053.038.052.038.051.039.05.039.048.039.047.039.045.04.044.04.043.04.041.04.04.041.039.041.037.041.036.041.034.041.033.042.032.042.03.042.029.042.027.042.026.043.024.043.023.043.021.043.02.043.018.044.017.043.015.044.013.044.012.044.011.045.009.044.007.045.006.045.004.045.002.045.001.045v17l-.001.045-.002.045-.004.045-.006.045-.007.045-.009.044-.011.045-.012.044-.013.044-.015.044-.017.043-.018.044-.02.043-.021.043-.023.043-.024.043-.026.043-.027.042-.029.042-.03.042-.032.042-.033.042-.034.041-.036.041-.037.041-.039.041-.04.041-.041.04-.043.04-.044.04-.045.04-.047.039-.048.039-.05.039-.051.039-.052.038-.053.038-.055.038-.055.038-.058.037-.058.037-.06.037-.06.036-.062.036-.064.036-.064.036-.066.035-.067.035-.068.035-.069.035-.07.034-.071.034-.073.033-.074.033-.15.066-.155.064-.16.063-.163.061-.168.06-.172.059-.175.057-.18.056-.183.054-.187.053-.191.051-.194.05-.198.048-.201.046-.205.045-.208.043-.211.041-.214.04-.217.038-.22.036-.223.034-.225.032-.229.031-.231.028-.233.027-.236.024-.239.023-.241.02-.242.019-.246.016-.247.015-.249.012-.251.01-.253.008-.255.005-.256.004-.258.001-.258-.001-.256-.004-.255-.005-.253-.008-.251-.01-.249-.012-.247-.015-.245-.016-.243-.019-.241-.02-.238-.023-.236-.024-.234-.027-.231-.028-.228-.031-.226-.032-.223-.034-.22-.036-.217-.038-.214-.04-.211-.041-.208-.043-.204-.045-.201-.046-.198-.048-.195-.05-.19-.051-.187-.053-.184-.054-.179-.056-.176-.057-.172-.059-.167-.06-.164-.061-.159-.063-.155-.064-.151-.066-.074-.033-.072-.033-.072-.034-.07-.034-.069-.035-.068-.035-.067-.035-.066-.035-.064-.036-.063-.036-.062-.036-.061-.036-.06-.037-.058-.037-.057-.037-.056-.038-.055-.038-.053-.038-.052-.038-.051-.039-.049-.039-.049-.039-.046-.039-.046-.04-.044-.04-.043-.04-.041-.04-.04-.041-.039-.041-.037-.041-.036-.041-.034-.041-.033-.042-.032-.042-.03-.042-.029-.042-.027-.042-.026-.043-.024-.043-.023-.043-.021-.043-.02-.043-.018-.044-.017-.043-.015-.044-.013-.044-.012-.044-.011-.045-.009-.044-.007-.045-.006-.045-.004-.045-.002-.045-.001-.045v-17l.001-.045.002-.045.004-.045.006-.045.007-.045.009-.044.011-.045.012-.044.013-.044.015-.044.017-.043.018-.044.02-.043.021-.043.023-.043.024-.043.026-.043.027-.042.029-.042.03-.042.032-.042.033-.042.034-.041.036-.041.037-.041.039-.041.04-.041.041-.04.043-.04.044-.04.046-.04.046-.039.049-.039.049-.039.051-.039.052-.038.053-.038.055-.038.056-.038.057-.037.058-.037.06-.037.061-.036.062-.036.063-.036.064-.036.066-.035.067-.035.068-.035.069-.035.07-.034.072-.034.072-.033.074-.033.151-.066.155-.064.159-.063.164-.061.167-.06.172-.059.176-.057.179-.056.184-.054.187-.053.19-.051.195-.05.198-.048.201-.046.204-.045.208-.043.211-.041.214-.04.217-.038.22-.036.223-.034.226-.032.228-.031.231-.028.234-.027.236-.024.238-.023.241-.02.243-.019.245-.016.247-.015.249-.012.251-.01.253-.008.255-.005.256-.004.258-.001.258.001zm-9.258 20.499v.01l.001.021.003.021.004.022.005.021.006.022.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.023.018.024.019.024.021.024.022.025.023.024.024.025.052.049.056.05.061.051.066.051.07.051.075.051.079.052.084.052.088.052.092.052.097.052.102.051.105.052.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.048.144.049.147.047.152.047.155.047.16.045.163.045.167.043.171.043.176.041.178.041.183.039.187.039.19.037.194.035.197.035.202.033.204.031.209.03.212.029.216.027.219.025.222.024.226.021.23.02.233.018.236.016.24.015.243.012.246.01.249.008.253.005.256.004.259.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.021.224-.024.22-.026.216-.027.212-.028.21-.031.205-.031.202-.034.198-.034.194-.036.191-.037.187-.039.183-.04.179-.04.175-.042.172-.043.168-.044.163-.045.16-.046.155-.046.152-.047.148-.048.143-.049.139-.049.136-.05.131-.05.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.053.083-.051.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.05.023-.024.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.023.01-.022.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.127l-.077.055-.08.053-.083.054-.085.053-.087.052-.09.052-.093.051-.095.05-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.045-.118.044-.12.043-.122.042-.124.042-.126.041-.128.04-.13.04-.132.038-.134.038-.135.037-.138.037-.139.035-.142.035-.143.034-.144.033-.147.032-.148.031-.15.03-.151.03-.153.029-.154.027-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.01-.179.008-.179.008-.181.006-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.006-.179-.008-.179-.008-.178-.01-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.027-.153-.029-.151-.03-.15-.03-.148-.031-.146-.032-.145-.033-.143-.034-.141-.035-.14-.035-.137-.037-.136-.037-.134-.038-.132-.038-.13-.04-.128-.04-.126-.041-.124-.042-.122-.042-.12-.044-.117-.043-.116-.045-.113-.045-.112-.046-.109-.047-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.05-.093-.052-.09-.051-.087-.052-.085-.053-.083-.054-.08-.054-.077-.054v4.127zm0-5.654v.011l.001.021.003.021.004.021.005.022.006.022.007.022.009.022.01.022.011.023.012.023.013.023.015.024.016.023.017.024.018.024.019.024.021.024.022.024.023.025.024.024.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.052.11.051.114.051.119.052.123.05.127.051.131.05.135.049.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.044.171.042.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.022.23.02.233.018.236.016.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.012.241-.015.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.048.139-.05.136-.049.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.051.051-.049.023-.025.023-.024.021-.025.02-.024.019-.024.018-.024.017-.024.015-.023.014-.023.013-.024.012-.022.01-.023.01-.023.008-.022.006-.022.006-.022.004-.021.004-.022.001-.021.001-.021v-4.139l-.077.054-.08.054-.083.054-.085.052-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.044-.118.044-.12.044-.122.042-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.035-.143.033-.144.033-.147.033-.148.031-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.009-.179.009-.179.007-.181.007-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.007-.179-.007-.179-.009-.178-.009-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.031-.146-.033-.145-.033-.143-.033-.141-.035-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.04-.126-.041-.124-.042-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.051-.093-.051-.09-.051-.087-.053-.085-.052-.083-.054-.08-.054-.077-.054v4.139zm0-5.666v.011l.001.02.003.022.004.021.005.022.006.021.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.024.018.023.019.024.021.025.022.024.023.024.024.025.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.051.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.043.171.043.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.021.23.02.233.018.236.017.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.013.241-.014.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.049.139-.049.136-.049.131-.051.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.049.023-.025.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.022.01-.023.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.153l-.077.054-.08.054-.083.053-.085.053-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.048-.105.048-.106.048-.109.046-.111.046-.114.046-.115.044-.118.044-.12.043-.122.043-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.034-.143.034-.144.033-.147.032-.148.032-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.024-.161.024-.162.023-.163.023-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.01-.178.01-.179.009-.179.007-.181.006-.182.006-.182.004-.184.003-.184.001-.185.001-.185-.001-.184-.001-.184-.003-.182-.004-.182-.006-.181-.006-.179-.007-.179-.009-.178-.01-.176-.01-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.023-.162-.023-.161-.024-.159-.024-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.032-.146-.032-.145-.033-.143-.034-.141-.034-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.041-.126-.041-.124-.041-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.048-.105-.048-.102-.048-.1-.05-.097-.049-.095-.051-.093-.051-.09-.052-.087-.052-.085-.053-.083-.053-.08-.054-.077-.054v4.153zm8.74-8.179l-.257.004-.254.005-.25.008-.247.011-.244.012-.241.014-.237.016-.233.018-.231.021-.226.022-.224.023-.22.026-.216.027-.212.028-.21.031-.205.032-.202.033-.198.034-.194.036-.191.038-.187.038-.183.04-.179.041-.175.042-.172.043-.168.043-.163.045-.16.046-.155.046-.152.048-.148.048-.143.048-.139.049-.136.05-.131.05-.126.051-.123.051-.118.051-.114.052-.11.052-.106.052-.101.052-.096.052-.092.052-.088.052-.083.052-.079.052-.074.051-.07.052-.065.051-.06.05-.056.05-.051.05-.023.025-.023.024-.021.024-.02.025-.019.024-.018.024-.017.023-.015.024-.014.023-.013.023-.012.023-.01.023-.01.022-.008.022-.006.023-.006.021-.004.022-.004.021-.001.021-.001.021.001.021.001.021.004.021.004.022.006.021.006.023.008.022.01.022.01.023.012.023.013.023.014.023.015.024.017.023.018.024.019.024.02.025.021.024.023.024.023.025.051.05.056.05.06.05.065.051.07.052.074.051.079.052.083.052.088.052.092.052.096.052.101.052.106.052.11.052.114.052.118.051.123.051.126.051.131.05.136.05.139.049.143.048.148.048.152.048.155.046.16.046.163.045.168.043.172.043.175.042.179.041.183.04.187.038.191.038.194.036.198.034.202.033.205.032.21.031.212.028.216.027.22.026.224.023.226.022.231.021.233.018.237.016.241.014.244.012.247.011.25.008.254.005.257.004.26.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.022.224-.023.22-.026.216-.027.212-.028.21-.031.205-.032.202-.033.198-.034.194-.036.191-.038.187-.038.183-.04.179-.041.175-.042.172-.043.168-.043.163-.045.16-.046.155-.046.152-.048.148-.048.143-.048.139-.049.136-.05.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.05.051-.05.023-.025.023-.024.021-.024.02-.025.019-.024.018-.024.017-.023.015-.024.014-.023.013-.023.012-.023.01-.023.01-.022.008-.022.006-.023.006-.021.004-.022.004-.021.001-.021.001-.021-.001-.021-.001-.021-.004-.021-.004-.022-.006-.021-.006-.023-.008-.022-.01-.022-.01-.023-.012-.023-.013-.023-.014-.023-.015-.024-.017-.023-.018-.024-.019-.024-.02-.025-.021-.024-.023-.024-.023-.025-.051-.05-.056-.05-.06-.05-.065-.051-.07-.052-.074-.051-.079-.052-.083-.052-.088-.052-.092-.052-.096-.052-.101-.052-.106-.052-.11-.052-.114-.052-.118-.051-.123-.051-.126-.051-.131-.05-.136-.05-.139-.049-.143-.048-.148-.048-.152-.048-.155-.046-.16-.046-.163-.045-.168-.043-.172-.043-.175-.042-.179-.041-.183-.04-.187-.038-.191-.038-.194-.036-.198-.034-.202-.033-.205-.032-.21-.031-.212-.028-.216-.027-.22-.026-.224-.023-.226-.022-.231-.021-.233-.018-.237-.016-.241-.014-.244-.012-.247-.011-.25-.008-.254-.005-.257-.004-.26-.001-.26.001z"></path></symbol></defs><defs><symbol id="d295368d3e4f8-clock" width="24" height="24"><path transform="scale(.5)" d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10-10-4.486-10-10 4.486-10 10-10zm0-2c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.848 12.459c.202.038.202.333.001.372-1.907.361-6.045 1.111-6.547 1.111-.719 0-1.301-.582-1.301-1.301 0-.512.77-5.447 1.125-7.445.034-.192.312-.181.343.014l.985 6.238 5.394 1.011z"></path></symbol></defs><defs><marker id="d295368d3e4f8-arrowhead" refX="7.9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M -1 0 L 10 5 L 0 10 z"></path></marker></defs><defs><marker id="d295368d3e4f8-crosshead" markerWidth="15" markerHeight="8" orient="auto" refX="4" refY="4.5"><path fill="none" stroke="#000000" stroke-width="1pt" d="M 1,2 L 6,7 M 6,2 L 1,7" style="stroke-dasharray: 0, 0;"></path></marker></defs><defs><marker id="d295368d3e4f8-filled-head" refX="15.5" refY="7" markerWidth="20" markerHeight="28" orient="auto"><path d="M 18,7 L9,13 L14,7 L9,1 Z"></path></marker></defs><defs><marker id="d295368d3e4f8-sequencenumber" refX="15" refY="15" markerWidth="60" markerHeight="40" orient="auto"><circle cx="15" cy="15" r="6"></circle></marker></defs><defs><marker id="d295368d3e4f8-solidTopArrowHead" refX="7.9" refY="7.25" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 8 L 0 8 z"></path></marker></defs><defs><marker id="d295368d3e4f8-solidBottomArrowHead" refX="7.9" refY="0.75" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 0 L 0 8 z"></path></marker></defs><defs><marker id="d295368d3e4f8-stickTopArrowHead" refX="7.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 7 7" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><defs><marker id="d295368d3e4f8-stickBottomArrowHead" refX="7.5" refY="0" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 7 L 7 0" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><text x="289" y="80" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">Design a URL shortener</text><line x1="76" y1="115" x2="502" y2="115" class="messageLine0" data-et="message" data-id="i0" data-from="I" data-to="C" stroke-width="2" stroke="none" marker-end="url(#d295368d3e4f8-arrowhead)" style="fill: none;"></line><text x="292" y="130" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">Who uses it, and at what scale?</text><line x1="505" y1="165" x2="79" y2="165" class="messageLine0" data-et="message" data-id="i1" data-from="C" data-to="I" stroke-width="2" stroke="none" marker-end="url(#d295368d3e4f8-arrowhead)" style="fill: none;"></line><text x="289" y="180" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">Read heavy, links expire</text><line x1="76" y1="215" x2="502" y2="215" class="messageLine0" data-et="message" data-id="i2" data-from="I" data-to="C" stroke-width="2" stroke="none" marker-end="url(#d295368d3e4f8-arrowhead)" style="fill: none;"></line><text x="292" y="230" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">I will cover these requirements</text><line x1="505" y1="265" x2="79" y2="265" class="messageLine0" data-et="message" data-id="i3" data-from="C" data-to="I" stroke-width="2" stroke="none" marker-end="url(#d295368d3e4f8-arrowhead)" style="fill: none;"></line><text x="292" y="280" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">Services sit behind a gateway. Is that level fine?</text><line x1="505" y1="315" x2="79" y2="315" class="messageLine0" data-et="message" data-id="i4" data-from="C" data-to="I" stroke-width="2" stroke="none" marker-end="url(#d295368d3e4f8-arrowhead)" style="fill: none;"></line><text x="289" y="330" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">Yes. How do you generate short codes?</text><line x1="76" y1="365" x2="502" y2="365" class="messageLine0" data-et="message" data-id="i5" data-from="I" data-to="C" stroke-width="2" stroke="none" marker-end="url(#d295368d3e4f8-arrowhead)" style="fill: none;"></line><text x="292" y="380" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">Two options. I pick this one for the write rate</text><line x1="505" y1="415" x2="79" y2="415" class="messageLine0" data-et="message" data-id="i6" data-from="C" data-to="I" stroke-width="2" stroke="none" marker-end="url(#d295368d3e4f8-arrowhead)" style="fill: none;"></line><text x="289" y="430" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">Now one data centre fails</text><line x1="76" y1="465" x2="502" y2="465" class="messageLine0" data-et="message" data-id="i7" data-from="I" data-to="C" stroke-width="2" stroke="none" marker-end="url(#d295368d3e4f8-arrowhead)" style="fill: none;"></line><text x="292" y="480" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">This breaks, and I would change this</text><line x1="505" y1="515" x2="79" y2="515" class="messageLine0" data-et="message" data-id="i8" data-from="C" data-to="I" stroke-width="2" stroke="none" marker-end="url(#d295368d3e4f8-arrowhead)" style="fill: none;"></line></svg></div>

## 1.6 Five things to get right

:::tip[In simple words]
Most candidates do not fail on knowledge. They talk too long, too early, about the wrong part.
:::

1. **Do not go into detail too early.** Say "clients reach the services through a gateway", then pause. If you run on into protocols and headers, the interviewer may let you walk down the wrong path.
2. **Do not arrive with a fixed architecture.** If you force every problem into publish/subscribe, one changed requirement breaks your design. WhatsApp and Uber look very different.
3. **Keep it simple (KISS).** Do not pile detail onto one corner. If one part is huge and the rest is thin, simplify it, or check whether that part (heartbeats, analytics) should serve the whole system.
4. **Do not say what you cannot justify.** "I will use Cassandra" invites "why?". A silence is better than a weak claim.
5. **Know the current tools.** Ready-made parts mean less code to write and test.

| Need | Examples |
|---|---|
| Relational database | MySQL, PostgreSQL |
| NoSQL database | Cassandra, Amazon DynamoDB |
| Load balancing | AWS Elastic Load Balancing, NGINX, HAProxy |
| Coordination, heartbeats | ZooKeeper, etcd |
| Message queue | RabbitMQ, Kafka |

If the interviewer names a tool you do not know, say so. Then describe the property you need from that component and reason from there.

**Trap:** a more complex design is not a better one. Add a component only when a requirement or a number asks for it.

## 1.7 How to prepare

:::tip[In simple words]
You learn to drive by driving, not by reading about roads.
:::

1. **Design real products on paper,** from scratch. For a photo feed: clients, app servers, caches, databases for posts and comments, object storage for photos, then the upload flow, the feed order, and when the cache answers instead of the database.
2. **Study the building blocks** (load balancing, sharding, CDN, caching) with their pros and cons.
3. **Rehearse the "why" questions.** Why Redis and not Memcached? Redis has richer data structures and optional persistence.
4. **Get fluent with a whiteboard or diagram tool.**
5. **Do mock interviews,** and ask for feedback on communication and time as well.

On the day, say your assumptions aloud and keep the key points written where both can see them. If you are stuck, ask a clarifying question and take one step at a time.

You rarely code these algorithms in the interview, but you must know what each is for.

| Algorithm | Solves | Chapter |
|---|---|---|
| Consistent hashing | Spreading keys over servers that come and go | 3 |
| Quadtree, R-tree, k-d tree | Finding points near a location | 9 |
| Leaky bucket, token bucket, sliding window | Rate limiting | 7 |
| Trie | Fast prefix lookup for autocomplete; costs memory | 7 |
| Bloom filter | Cheap "definitely not present" checks | 5 |
| Consensus (Raft, Paxos) | Agreeing on a leader and a log despite failures | 4 |

## 1.8 Why and how to estimate

:::tip[In simple words]
Before cooking for a wedding, you work out the rice from the guest count. You need to know "one sack or a truckload", not the number of grains.
:::

:::note[Technical definition]
**Back-of-the-envelope estimation** uses rounded numbers and simple arithmetic to find the order of magnitude of traffic, storage, bandwidth and machines.
:::

An estimate answers design questions. Does the data fit on one machine? Do we need a cache? Is it read heavy? Do the videos need a CDN? A figure that changes no decision is not worth computing.

The method: state your assumptions and agree them; traffic; storage; bandwidth; memory; machines; and then the **conclusion**, which is what the numbers force in the design.

| Quantity | Formula |
|---|---|
| Average QPS (queries per second) | requests per day / 86,400 |
| Peak QPS | average × peak factor (assume 2 to 5) |
| Storage | items per day × size × days kept × copies |
| Bandwidth | QPS × response size (× 8 for bits) |
| Cache | hot fraction × data read per day |
| Servers | peak QPS / (QPS per server × target utilisation) |
| Requests in flight | QPS × latency (**Little's law**) |

Little's law is useful for sizing thread pools and connection pools.

## 1.9 Numbers to memorise

:::tip[In simple words]
Like multiplication tables: learn a few, and the rest is quick.
:::

| Power of ten | Count | Bytes |
|---|---|---|
| 10^3 | thousand | KB |
| 10^6 | million | MB |
| 10^9 | billion | GB |
| 10^12 | trillion | TB |
| 10^15 | quadrillion | PB |

A day is 86,400 seconds, so 1 million requests a day is about **12 per second**. For mental arithmetic, round the day to **100,000** seconds; you then get 10, which is close enough.

| Operation | Rough time |
|---|---|
| Main memory reference | 100 ns |
| Read 1 MB in sequence from memory | about 50 to 100 microseconds |
| SSD random read | 100 microseconds |
| Round trip inside a data centre | 0.5 ms |
| Spinning disk seek | 10 ms |
| Round trip between continents | 150 ms |

Memory beats SSD, SSD beats spinning disk, sequential beats random, and calls between regions dominate everything.

:::caution[Good to know]{icon="add-document"}
The source note says 10 microseconds or less for 1 MB from memory. That needs 100 GB/s or more, which one CPU core normally does not reach.
:::

Rough sizes (assumptions): an ID is 8 bytes, a text record with metadata 1 KB, a compressed photo a few hundred KB, a minute of HD video some tens of MB.

## 1.10 Worked example: a URL shortener

:::tip[In simple words]
Four small calculations, and the shape of the design is already visible.
:::

Assume 100 million new links a month, 100 reads per write, 500 bytes per record, 5 years, and a 30-day month.

| Quantity | Arithmetic | Result |
|---|---|---|
| Writes | 100,000,000 / 2,592,000 s | about 39 per second |
| Reads | 39 × 100 | about 3,900 per second |
| Records | 100 million × 60 months | 6 billion |
| Storage | 6 billion × 500 B | 3 TB |

**Conclusion:** the system is read heavy, so caching is central. 3 TB with room to grow means you should plan for partitioning. The full design is in chapter 7.

## 1.11 Worked example: a photo sharing app

:::tip[In simple words]
One guess about users gives traffic, storage, bandwidth, cache and servers.
:::

Assumptions: 10 million daily users; 0.2 uploads and 50 views per user per day; 550 KB stored per upload (500 KB original and 50 KB thumbnail); 100 KB served per view; 1 KB of metadata per photo; 5 years; 3 copies; peak factor 3.

| Quantity | Arithmetic | Result |
|---|---|---|
| Uploads | 10M × 0.2 = 2M per day | 23 per second, peak about 70 |
| Views | 10M × 50 = 500M per day | 5,800 per second, peak about 17,400 |
| Read to write | 500M / 2M | 250 : 1 |
| Photos | 2M × 550 KB | 1.1 TB per day |
| Photos, 5 years | 1.1 TB × 1,825 days | 2 PB, or 6 PB with 3 copies |
| Metadata, 5 years | 2 GB × 1,825 days | 3.65 TB before copies |
| Traffic in | 2M × 500 KB = 1 TB per day | 12 MB/s |
| Traffic out | 500M × 100 KB = 50 TB per day | 580 MB/s = 4.6 Gbit/s, peak 14 |
| Metadata cache | 20% of 500M × 1 KB | 100 GB |
| Servers | 17,500 / (1,000 × 0.6) | about 30 |
| In flight | 17,500 × 0.2 s | 3,500 |

17,500 is the peak of views plus uploads, rounded up. The server line assumes 1,000 requests per second per server at 60% load. The cache line is generous, because many views repeat the same photo.

| The number says | So the design has |
|---|---|
| 250 reads per write | Cache and read replicas |
| Petabytes of photos | Object storage, not the database |
| Many gigabits out | A CDN |
| A few TB of metadata | One large database for a while, with a planned shard key |
| 70 writes per second | No write scaling problem |

Two quick readings: 1 million requests per second on servers that handle 10,000 each needs about 100 servers behind a load balancer. A database with a peak of 10 queries per second needs no sharding and, for load alone, no cache.

## 1.12 Worked example: tweets

:::tip[In simple words]
Reuse one result to get the next one, instead of starting again.
:::

These numbers are made up for practice. Start from daily active users (DAU). If you only have monthly users (MAU), take a share of them. Then estimate use per DAU, and choose a peak factor that suits the product: for example 5 for maps at commute time, 2 for ride sharing on weekend nights.

Assume 300 million MAU, 50% active daily, 25% of those tweet twice a day, and a peak factor of 2.

- DAU is 150 million. Tweets per DAU are 0.25 × 2 = 0.5, so **75 million tweets a day**.
- Peak is 150M × 0.5 × 2 / 100,000 = **1,500 per second**. In scientific notation: (1.5 × 0.5 × 2) × (10^8 / 10^5) = 1.5 × 10^3.

For media, assume 10% of tweets have a 100 KB picture and 1% a 100 MB video, 3 copies, 5 years, and 400 days in a year.

- Pictures: 75M × 0.1 × 100 KB × 400 × 5 × 3 = **4.5 PB**.
- Videos: 1,000 times larger and 10 times rarer, so 100 times the pictures: **450 PB**.

**Trap:** do not mix up users and tweets. The lecture used 150 million (its DAU) as tweets per day and got 9 PB and 900 PB, double the correct values. The design conclusion, object storage and a CDN, is the same.

## 1.13 Availability arithmetic

:::tip[In simple words]
A chain is weaker than its weakest link. Two ropes are safer than one.
:::

| Availability | Downtime per year |
|---|---|
| 99% | about 3.65 days |
| 99.9% | about 8.8 hours |
| 99.99% | about 53 minutes |
| 99.999% | about 5 minutes |

- **In series** (all parts needed): multiply the availabilities. Three parts at 99.9% give about 99.7%.
- **Redundant** (any one is enough): multiply the failure chances. Two parts at 99% give 1 − 0.01 × 0.01 = 99.99%.

**Trap:** the second rule assumes independent failures. Shared power, a shared network or one bad deployment breaks that.

## 1.14 Estimation tips

:::tip[In simple words]
Round boldly, write the units, and say what the number means.
:::

- 86,400 becomes 100,000, and 5,787 becomes 6,000. Use 1 KB = 1,000 bytes.
- Use powers of ten: 50 TB = 5 × 10^13 bytes. Multiplying becomes adding exponents.
- Do not mix **bits** (network) and **bytes** (storage).
- Remember copies, indexes and peak load. Size for the peak, with headroom, not for the average.
- Label guesses as assumptions, and invite corrections.

Three to try: 100 million requests a day is about 1,160 per second. 1,000 writes per second of 1 KB for a year is about 31.5 TB, or 95 TB with three copies. Sending 1 TB over 1 Gbit/s takes 8,000 s, a little over 2 hours.

Being wrong by a factor of two rarely matters. Being wrong by a factor of a hundred usually changes the architecture. Change the assumptions and calculate again.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [System Design Playlist](https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX) by Gaurav Sen, [System Design Interview Question](https://www.youtube.com/playlist?list=PLPtUyMfD0mNJDZg50fg2CptjLBavHot47) by InterviewWithBunny, and [System Design Interview](https://www.youtube.com/playlist?list=PLCRMIe5FDPseVvwzRiCQBmNOVUIZSSkP8) by ByteByteGo, with corrections and additions.

</div>
