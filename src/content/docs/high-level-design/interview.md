---
title: "High Level Design interview questions"
description: "High Level Design interview questions: The building blocks of large systems, then 27 complete designs."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:15}"}]
---

<nav class="doc-tabs" aria-label="High Level Design documents" data-pagefind-ignore><a href="/high-level-design/handbook/">Handbook</a><a href="/high-level-design/interview/" aria-current="true">Interview</a><a href="/high-level-design/visual/">Visual guide</a><a href="/high-level-design/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>27 system designs</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/High_Level_Design_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

How to approach a question, how deep to go, and a spoken answer for each one.

## The method

### The one rule

Answer the question that was asked, first and briefly. Then offer more.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: The one rule" style="--w:1078px"><svg id="d5ffc15be061f" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 1078.34375px;" viewBox="0 0 1078.34375 67" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d5ffc15be061f{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d5ffc15be061f .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d5ffc15be061f .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d5ffc15be061f .error-icon{fill:var(--d-fill-3);}#d5ffc15be061f .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d5ffc15be061f .edge-thickness-normal{stroke-width:1px;}#d5ffc15be061f .edge-thickness-thick{stroke-width:3.5px;}#d5ffc15be061f .edge-pattern-solid{stroke-dasharray:0;}#d5ffc15be061f .edge-thickness-invisible{stroke-width:0;fill:none;}#d5ffc15be061f .edge-pattern-dashed{stroke-dasharray:3;}#d5ffc15be061f .edge-pattern-dotted{stroke-dasharray:2;}#d5ffc15be061f .marker{fill:var(--d-line);stroke:var(--d-line);}#d5ffc15be061f .marker.cross{stroke:var(--d-line);}#d5ffc15be061f svg{font-family:Inter Variable;font-size:14px;}#d5ffc15be061f p{margin:0;}#d5ffc15be061f .label{font-family:Inter Variable;color:var(--d-text);}#d5ffc15be061f .cluster-label text{fill:var(--d-text);}#d5ffc15be061f .cluster-label span{color:var(--d-text);}#d5ffc15be061f .cluster-label span p{background-color:transparent;}#d5ffc15be061f .label text,#d5ffc15be061f span{fill:var(--d-text);color:var(--d-text);}#d5ffc15be061f .node rect,#d5ffc15be061f .node circle,#d5ffc15be061f .node ellipse,#d5ffc15be061f .node polygon,#d5ffc15be061f .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d5ffc15be061f .rough-node .label text,#d5ffc15be061f .node .label text,#d5ffc15be061f .image-shape .label,#d5ffc15be061f .icon-shape .label{text-anchor:middle;}#d5ffc15be061f .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d5ffc15be061f .rough-node .label,#d5ffc15be061f .node .label,#d5ffc15be061f .image-shape .label,#d5ffc15be061f .icon-shape .label{text-align:center;}#d5ffc15be061f .node.clickable{cursor:pointer;}#d5ffc15be061f .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d5ffc15be061f .arrowheadPath{fill:#0b0b0b;}#d5ffc15be061f .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d5ffc15be061f .flowchart-link{stroke:var(--d-line);fill:none;}#d5ffc15be061f .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d5ffc15be061f .edgeLabel p{background-color:var(--d-fill-3);}#d5ffc15be061f .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d5ffc15be061f .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d5ffc15be061f .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d5ffc15be061f .cluster text{fill:var(--d-text);}#d5ffc15be061f .cluster span{color:var(--d-text);}#d5ffc15be061f .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d5ffc15be061f .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d5ffc15be061f div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d5ffc15be061f .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d5ffc15be061f rect.text{fill:none;stroke-width:0;}#d5ffc15be061f .icon-shape,#d5ffc15be061f .image-shape{background-color:var(--d-fill-3);text-align:center;}#d5ffc15be061f .icon-shape p,#d5ffc15be061f .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d5ffc15be061f .icon-shape .label rect,#d5ffc15be061f .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d5ffc15be061f .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d5ffc15be061f .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d5ffc15be061f .node .neo-node{stroke:var(--d-border);}#d5ffc15be061f [data-look="neo"].node rect,#d5ffc15be061f [data-look="neo"].cluster rect,#d5ffc15be061f [data-look="neo"].node polygon{stroke:url(#d5ffc15be061f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5ffc15be061f [data-look="neo"].swimlane.cluster rect{filter:none;}#d5ffc15be061f [data-look="neo"].node path{stroke:url(#d5ffc15be061f-gradient);stroke-width:1px;}#d5ffc15be061f [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5ffc15be061f [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d5ffc15be061f [data-look="neo"].node circle{stroke:url(#d5ffc15be061f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5ffc15be061f [data-look="neo"].node circle .state-start{fill:#000000;}#d5ffc15be061f [data-look="neo"].icon-shape .icon{fill:url(#d5ffc15be061f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5ffc15be061f [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d5ffc15be061f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5ffc15be061f :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d5ffc15be061f_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d5ffc15be061f_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d5ffc15be061f_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d5ffc15be061f_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d5ffc15be061f_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d5ffc15be061f_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d5ffc15be061f_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d5ffc15be061f_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d5ffc15be061f_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d5ffc15be061f_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d5ffc15be061f_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d5ffc15be061f_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M212.047,33.5L216.214,33.5C220.38,33.5,228.714,33.5,236.38,33.5C244.047,33.5,251.047,33.5,254.547,33.5L258.047,33.5" id="d5ffc15be061f-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MjEyLjA0Njg3NSwieSI6MzMuNX0seyJ4IjoyMzcuMDQ2ODc1LCJ5IjozMy41fSx7IngiOjI2Mi4wNDY4NzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d5ffc15be061f_flowchart-v2-pointEnd)"></path><path d="M512.672,33.5L516.839,33.5C521.005,33.5,529.339,33.5,537.005,33.5C544.672,33.5,551.672,33.5,555.172,33.5L558.672,33.5" id="d5ffc15be061f-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6NTEyLjY3MTg3NSwieSI6MzMuNX0seyJ4Ijo1MzcuNjcxODc1LCJ5IjozMy41fSx7IngiOjU2Mi42NzE4NzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d5ffc15be061f_flowchart-v2-pointEnd)"></path><path d="M817.141,33.5L821.307,33.5C825.474,33.5,833.807,33.5,841.474,33.5C849.141,33.5,856.141,33.5,859.641,33.5L863.141,33.5" id="d5ffc15be061f-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6ODE3LjE0MDYyNSwieSI6MzMuNX0seyJ4Ijo4NDIuMTQwNjI1LCJ5IjozMy41fSx7IngiOjg2Ny4xNDA2MjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d5ffc15be061f_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d5ffc15be061f-flowchart-A-0" data-look="classic" transform="translate(110.0234375, 33.5)"><rect class="basic label-container" style="" x="-102.0234375" y="-25.5" width="204.046875" height="51"></rect><g class="label" style="" transform="translate(-72.0234375, -10.5)"><rect></rect><foreignObject width="144.046875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Layer 1: direct answer</p></span></div></foreignObject></g></g><g class="node default" id="d5ffc15be061f-flowchart-B-1" data-look="classic" transform="translate(387.359375, 33.5)"><rect class="basic label-container" style="" x="-125.3125" y="-25.5" width="250.625" height="51"></rect><g class="label" style="" transform="translate(-95.3125, -10.5)"><rect></rect><foreignObject width="190.625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Layer 2: reason and example</p></span></div></foreignObject></g></g><g class="node default" id="d5ffc15be061f-flowchart-C-2" data-look="classic" transform="translate(689.90625, 33.5)"><rect class="basic label-container" style="" x="-127.234375" y="-25.5" width="254.46875" height="51"></rect><g class="label" style="" transform="translate(-97.234375, -10.5)"><rect></rect><foreignObject width="194.46875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Layer 3: trade-off or internals</p></span></div></foreignObject></g></g><g class="node default" id="d5ffc15be061f-flowchart-D-3" data-look="classic" transform="translate(968.7421875, 33.5)"><rect class="basic label-container" style="" x="-101.6015625" y="-25.5" width="203.203125" height="51"></rect><g class="label" style="" transform="translate(-71.6015625, -10.5)"><rect></rect><foreignObject width="143.203125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Stop and let them ask</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d5ffc15be061f-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d5ffc15be061f-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d5ffc15be061f-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

### Depth levels

| Level | Time | Use it for |
|---|---|---|
| Depth 1 | 10 to 20 seconds | yes or no, a single fact |
| Depth 2 | 30 to 60 seconds | "what", "why", "how" |
| Depth 3 | 1 to 2 minutes | comparisons, design choices |
| Depth 4 | 2 to 5 minutes, as a conversation | a whole design or a deep dive |

### For a system design question

1. **Ask**: users, main actions, what is out of scope.
2. **Estimate**: requests per second, storage, read to write ratio.
3. **API and data**: the few endpoints and tables that matter.
4. **Draw** the simple version that works, and say why each box is there.
5. **Go deep** on the one hard part of this problem.
6. **Break it**: what happens when a part fails or traffic grows ten times?
7. **Close** with the trade-offs you chose.

### Be honest about experience

**Say:** I have not run a system of this size. This is how I would reason about it, and I would measure before adding parts.

## Method and estimation

### 1. How do you approach a system design question?

*Depth 2*

**Say:** I go in steps and say which step I am on. First I clarify the requirements: three or four features, plus scale, latency, availability and consistency. Then I do a quick estimate, define the API and the data model, and draw a simple architecture that covers every feature. After that I go deep on the two hardest parts, and I finish with bottlenecks and trade-offs.

**Trap:** The question is often vague on purpose. Do not draw anything before you understand the problem.

### 2. What is the difference between functional and non-functional requirements?

*Depth 1*

**Say:** Functional requirements say what the system does. For a URL shortener: shorten a link, and redirect. Non-functional requirements say how well it does it: latency, availability, consistency, durability and scale. The second group usually decides the architecture.

### 3. What is the difference between high-level and low-level design?

*Depth 1*

**Say:** High-level design is about services, data stores, how they talk, and what happens under load or failure. Low-level design goes inside one service: classes, interfaces and methods. In the first I draw an architecture diagram. In the second I draw a class diagram and write code.

### 4. The interviewer changes a requirement in the middle. What do you do?

*Depth 2*

**Say:** I first say which parts of the design it affects and which parts still hold. Then I change only the affected parts. For example, if links must now expire, the redirect path stays the same, but I add an expiry time to the record and a cleanup job. I treat it as normal, because real requirements change too.

### 5. Estimate the traffic and storage of a photo sharing app.

*Depth 4*

**Say:** Let me assume 10 million daily users, each viewing 50 photos and uploading 0.2. That is 500 million views a day, about 5,800 per second, and with a peak factor of three about 17,400. Uploads are 2 million a day, only 23 per second. At 550 kilobytes each, we store 1.1 terabytes a day, so about 2 petabytes in five years, or 6 with three copies. So the system is very read heavy. I want a cache, object storage for the photos and a CDN in front.

**If they go deeper:** Outgoing traffic is 50 TB a day, about 4.6 Gbit/s on average and 14 at peak. That is the number that justifies the CDN.

### 6. What does Little's law give you?

*Depth 2*

**Say:** The number of requests in progress at one moment. It is arrival rate multiplied by latency. If I get 17,500 requests per second and each takes 200 milliseconds, 3,500 are in flight. I use it to size thread pools and connection pools. It also shows that if latency doubles, I need double the concurrency for the same traffic.

### 7. Three services each have 99.9% availability. What does the user get?

*Depth 3*

**Say:** If a request needs all three, I multiply them, so about 99.7%. That is roughly a day of downtime a year instead of about nine hours. To improve it, I add redundancy, where I multiply the failure chances: two copies at 99% give 99.99%. That is only true if they fail independently.

**If they go deeper:** Shared power, the same network or one bad deployment breaks independence, so I put copies in different zones and roll out gradually.

### 8. Your estimate is wrong by a factor of two. Is that a problem?

*Depth 1*

**Say:** Usually not. I want the order of magnitude, because that is what changes the design. A factor of two means a few more servers. A factor of a hundred can mean sharding instead of one database.

## Networking and APIs

### 9. What happens when you type a URL and press Enter?

*Depth 3*

**Say:** First the domain becomes an IP address through DNS, usually from a cache in the browser or the operating system. Then the browser opens a TCP connection, and for HTTPS it does a TLS handshake to agree on a session key. Then it sends the HTTP request and gets the HTML. While rendering, it fetches scripts and images, and it reuses the open connection where it can.

**If they go deeper:** Connection setup is the expensive part. Keep-alive, TLS 1.3, HTTP/3 and ending TLS at a CDN all reduce it.

### 10. Why does a video call use UDP, but Netflix-style video uses TCP or QUIC?

*Depth 2*

**Say:** In a call, a late frame is useless, so it is better to skip it than to wait for a retransmission. On-demand video buffers several seconds ahead, so it has time to resend lost data. It is also sent as normal HTTP segments, which a CDN can cache.

### 11. What problem does HTTP/3 solve?

*Depth 2*

**Say:** Head-of-line blocking in the transport. HTTP/2 puts many streams on one TCP connection, so one lost segment stalls all of them. HTTP/3 runs on QUIC over UDP, where each stream has its own order, so a loss stalls only that stream. Setup is also faster, and the connection survives a change of IP address, like moving from Wi-Fi to mobile.

### 12. How do you choose between polling, SSE and WebSocket?

*Depth 3*

**Say:** I look at direction and frequency. If updates are rare and some delay is fine, polling is enough. If only the server sends, like live scores or progress, I use Server-Sent Events, because it is plain HTTP. If both sides send often, like chat, I use WebSocket. The cost is that WebSocket servers are stateful.

**If they go deeper:** With several gateway servers I need a registry of who is connected where, a message bus between servers, heartbeats, and reconnection with backoff.

### 13. How do you make a payment API safe to retry?

*Depth 3*

**Say:** The client creates an idempotency key and sends the same key on every retry. My server stores the key with a unique constraint, together with the result. If the key already exists, I return the saved result and do not charge again. The unique constraint matters because two retries can arrive at the same moment.

**Trap:** Checking for the key first and inserting later is a race. Let the database reject the duplicate.

### 14. Why do you prefer cursor pagination for a feed?

*Depth 2*

**Say:** With offset, a new post shifts every row, so page two can repeat an item from page one. Deep pages are also slow, because the database reads and throws away all the earlier rows. A cursor says "give me items after this one", so it is stable and uses the index. What I lose is jumping straight to page 50.

### 15. What is the difference between a forward proxy, a reverse proxy and an API gateway?

*Depth 2*

**Say:** A forward proxy stands in for clients, for example a company proxy that filters traffic. A reverse proxy stands in for servers: it ends TLS, caches, balances and hides them. An API gateway is a reverse proxy with API features, such as authentication, quotas, versioning and combining calls to several services.

### 16. Would you build WhatsApp as peer-to-peer?

*Depth 2*

**Say:** Not for messages. The other person is often offline, so a server must store and forward. Push notifications and multiple devices need servers too. For one-to-one calls, a direct connection makes sense, with a relay as a fallback. For group calls I would use a media server, because in a full mesh of ten people everybody uploads nine streams.

### 17. A small failure in one service became a big outage. How can retries cause that?

*Depth 3*

**Say:** Retries multiply across layers. If the gateway, the sidecar and the code each try three times, one request can become 27 calls to a service that is already struggling. I would retry in only one layer, with backoff, and only for idempotent requests. I would also make timeouts shorter as we go deeper, so inner work does not continue after the caller has given up.

## Scaling, load balancing and caching

### 18. How would you scale an application from one server to millions of users?

*Depth 3*

**Say:** I go step by step and remove one bottleneck at a time. First I separate the database from the application. Then I make the app servers stateless and put several behind a load balancer. If database reads are the problem, I add indexes, replicas and a cache. Static files go to a CDN, and slow work goes to a queue. I shard only when writes or data size no longer fit one database, because sharding is hard to undo. At each step I measure first.

**Trap:** Drawing the final architecture at once. Every box needs a symptom that justifies it.

### 19. Vertical or horizontal scaling?

*Depth 2*

**Say:** Vertical means a bigger machine. It is simple and keeps one copy of the data, but there is a ceiling and it is still a single point of failure. Horizontal means more machines. It survives failures and grows further, but I need load balancing, and sharing state becomes hard. In practice I use both: several machines of a sensible size.

### 20. Layer 4 or layer 7 load balancer, and which algorithm?

*Depth 2*

**Say:** For normal HTTP traffic I pick layer 7, because it can route by path or header, end TLS and retry. For raw throughput or non-HTTP protocols I pick layer 4. If requests are similar, round robin is fine. If some requests are much longer, I use least connections. Mixed hardware needs weights.

**If they go deeper:** The balancer also needs health checks, connection draining for deployments, and a standby that takes over a virtual IP.

### 21. Why is `hash mod N` a problem for a cache cluster, and how does consistent hashing help?

*Depth 3*

**Say:** When N changes, the result changes for most keys. Going from four to five servers moves about 80 percent, so the caches go cold and the database gets a flood of misses. With consistent hashing, servers and keys sit on a ring and a key belongs to the next server clockwise. Adding a fifth server then moves only about one fifth of the keys on average.

**If they go deeper:** The ring is a sorted list and a lookup is a binary search, so it is O(log of the number of points).

**Trap:** Saying it solves hot keys. One very popular key still lives on one server; I replicate it or cache it locally.

### 22. What do virtual nodes solve?

*Depth 2*

**Say:** With one point per server the arcs are uneven, so one server may hold almost half of the keys. And when a server dies, all of its load goes to one neighbour. Virtual nodes give each server many points, for example 200. The load becomes almost even, a dead server's keys spread over the others, and a stronger machine can get more points. The cost is a bigger ring table.

### 23. Which caching strategy do you use, and how do you keep the cache correct?

*Depth 3*

**Say:** My default is cache-aside. I read the cache first, and on a miss I read the database and fill the cache with a TTL. On a write I update the database and then delete the key. I delete instead of updating because two writers could arrive out of order and leave the old value. The TTL is a safety net if a delete is lost. For money I read from the database.

**If they go deeper:** A slow reader can still store an old row after the delete. A version check before filling prevents that.

### 24. A hot key expires and the database falls over. What happened?

*Depth 3*

**Say:** That is a cache stampede. Many requests missed at the same moment and all went to the database. I let only one request refill the key, with a lock or single flight, and the others wait or get the old value. I can also refresh hot keys before they expire. If many keys expired together, that is an avalanche, and I add random jitter to the TTLs.

### 25. How does a CDN work, and how do you update a file that is cached for a year?

*Depth 2*

**Say:** DNS or anycast sends the user to a nearby edge server. If the edge has the file, it answers directly. If not, it fetches from the origin and keeps a copy. To update a file, I publish it under a new name, usually with a hash in it, and change the page that links to it. Purging is for mistakes. Private files get signed URLs that expire.

### 26. How do you find and remove single points of failure?

*Depth 2*

**Say:** I walk along the request path, and for every box and link I ask what stops if it disappears. That includes DNS, the load balancer, the coordinator and the whole region. The fix is redundancy: several stateless servers, a database replica, a second load balancer, a second region. Two independent 99 percent databases give 99.99 percent, but real failures are often related, so I expect less.

## Data: databases, replication and consistency

### 27. SQL or NoSQL: how do you choose?

*Depth 2*

**Say:** I look at the access pattern and the consistency need, not at the size of the company. If the data has many relations, needs joins, ad hoc queries or transactions, like orders and payments, I use SQL. If I read whole objects by a known key and write at a very high rate, like messages or events, I consider NoSQL. Many systems use both.

**Trap:** Saying NoSQL is always more scalable. Relational databases can be replicated and sharded too. NoSQL mainly makes partitioning built in, and pays with joins and often transactions.

### 28. Your database is slow. In which order do you scale it?

*Depth 3*

**Say:** First I tune the queries and add the right indexes, because that is cheap. Then a bigger machine. Then a cache for repeated reads, and read replicas for read volume. If a table is huge, I partition it. Sharding comes last, when writes or data size do not fit one machine, because it makes joins, transactions and operations hard.

**If they go deeper:** Replicas do not increase write capacity, because every replica applies every write.

### 29. How do you choose a shard key?

*Depth 3*

**Say:** It should have many different values, spread the load evenly and appear in the most frequent queries, so that a query goes to one shard. For chat I would take the conversation id, because messages of one chat are read together. A very large group can still be hot, so I may need to split it. I avoid a plain sequential range, because all new rows go to the last shard.

**If they go deeper:** A query without the key goes to all shards and is as slow as the slowest one.

### 30. Synchronous or asynchronous replication for a payments database?

*Depth 3*

**Say:** At least one synchronous replica. If I tell the customer that the payment succeeded, that record must survive the death of the leader. The cost is a slower write. The other replicas can be asynchronous and serve reports. For a feed or comments, asynchronous is fine, because losing the last second is acceptable.

### 31. What is split brain and how do you prevent it?

*Depth 3*

**Say:** The network between two nodes breaks, each thinks the other is dead, and both accept writes. With a balance of 120, one can pay 100 and the other 50. I prevent it with a majority: a leader needs votes from more than half of the nodes, and a write commits only on a majority. Two sides cannot both have one. An old leader that comes back is stopped by a fencing token.

**Trap:** Using two nodes. The majority of two is two, so one failure stops you. Three nodes survive one failure, and four also survive only one.

### 32. Explain the CAP theorem.

*Depth 2*

**Say:** When the network between replicas breaks, I must choose. Either some requests are refused, so nobody sees wrong data, or every node answers and some answers may be stale. It is not "pick two of three", because partitions happen anyway. I choose per feature: a bank transfer needs consistency, a like counter needs availability.

**If they go deeper:** PACELC adds that without a partition I still trade latency against consistency. A CA system is only possible without a network, such as one node.

### 33. How does two-phase commit work, and what is its weakness?

*Depth 3*

**Say:** The coordinator asks every participant to prepare. Each one does the work, locks its rows and votes. If all say ready, the coordinator logs the decision and sends commit, and it retries until everyone confirms. The weakness is blocking: if the coordinator dies after the votes, participants hold their locks until it returns. Between services I usually prefer a saga with compensating actions.

### 34. What does R + W > N give you?

*Depth 3*

**Say:** N is the number of replicas, W how many must confirm a write, and R how many I ask on a read. If R plus W is more than N, the two groups share at least one replica, so the read finds the newest confirmed write. With three replicas, two and two is the common choice, and it survives one dead node.

**Trap:** Calling this full strong consistency. Concurrent writes and partly failed writes can still give surprises.

### 35. A user posts a comment, refreshes, and it is gone. Why?

*Depth 2*

**Say:** The write went to the leader, but the refresh read from a follower that was behind. That is replication lag. I give the user read-your-writes: for a short time after a write, that user's reads go to the leader. I also keep the user on one replica, so data does not jump back in time.

## Storage internals

### 36. Where would you store user photos and videos?

*Depth 2*

**Say:** The bytes go to object storage such as S3, and the metadata, like owner, size and key, goes to a database. The client uploads directly with a short-lived pre-signed URL, so the large file never passes through my servers. A storage event tells me the upload is finished. A CDN delivers the files to users. I would not keep them as blobs in the database.

**If they go deeper:** Block storage is for a database disk, file storage is for many machines that share folders, and object storage is for large amounts of whole files.

### 37. RAID 5 or RAID 10 for a write-heavy database?

*Depth 2*

**Say:** RAID 10. A small write on RAID 5 needs four disk operations, because it reads the old data and parity and writes both again. RAID 10 needs two. It also rebuilds faster, by copying the mirror. The price is that only half of the disk space is usable.

**Trap:** Treating RAID as a backup. A wrong delete or ransomware reaches all disks at once.

### 38. How does HDFS store a very large file, and what happens when a DataNode dies?

*Depth 3*

**Say:** The file is split into blocks of 128 MB by default, and each block has three copies in at least two racks. The NameNode keeps only the metadata in memory. The client asks it for locations and then talks directly to the DataNodes. If a DataNode dies, its heartbeats stop, the NameNode marks it dead, and its blocks are copied from the other replicas until there are three again.

**Trap:** Calling the Secondary NameNode a standby. It only merges the edit log into a checkpoint.

### 39. Why are small files a problem in HDFS?

*Depth 2*

**Say:** Every file and block needs metadata in the NameNode's memory, roughly 150 bytes each. One petabyte in 128 MB blocks is about eight million objects, around one gigabyte of memory. The same data in 100 KB files is about twenty billion objects, around three terabytes. The disk space is not the problem. I would pack small files into larger ones.

### 40. Why are writes fast in Cassandra or RocksDB?

*Depth 3*

**Say:** They use an LSM tree. A write is appended to a log on disk and put into a sorted table in memory, and that is all before the reply. Cassandra by default does not even wait for the log to be forced to disk, so a power cut on all replicas can lose the last moments. When the memory table is full, it is written to disk in one sequential pass as an immutable sorted file. Nothing is changed in place. The cost comes later: background compaction merges the files, and a read may have to check several of them.

**If they go deeper:** After a crash the memory table is rebuilt from the log. Deletes are tombstones that compaction removes later.

### 41. LSM tree or B+ tree: when do you use which?

*Depth 3*

**Say:** For very many inserts, such as messages, events or metrics, I choose an LSM store. For read-heavy transactional data with many updates and joins, I choose a B+ tree database such as PostgreSQL. An LSM tree pays with reads over several files and with compaction work. A B+ tree pays with scattered page writes.

### 42. What is a Bloom filter and where would you use it?

*Depth 2*

**Say:** It is a small bit array with a few hash functions. It answers "is this item in the set?" with either "definitely no" or "maybe yes". I use it to avoid expensive lookups for things that do not exist, for example to skip files in an LSM database, or to stop requests for missing keys before they reach the database. About ten bits per item give a one percent error rate.

**If they go deeper:** I cannot delete from a plain filter, because items share bits. A counting filter or a cuckoo filter allows it.

**Trap:** Using it where a false positive does harm and nothing checks the real store afterwards.

### 43. Two replicas hold a billion rows. How do you find the few that differ?

*Depth 3*

**Say:** With a Merkle tree. Both sides hash fixed key ranges as leaves and hash the pairs upwards to one root. They compare the roots, and only where hashes differ do they go down. With a million ranges and one difference, that is about forty hashes. Then they exchange only the records of that range.

**Trap:** Building leaves from record positions. One insert shifts everything, so leaves must be fixed hash ranges.

### 44. How do nodes know who is alive without a central monitor?

*Depth 3*

**Say:** With gossip. Each node keeps a table with a heartbeat counter for every member. About every second it swaps this table with a few random peers and keeps the newer values, so news reaches the whole cluster in roughly log n rounds. If a counter stops rising, the node is suspected and later marked down. Gossip is only eventually consistent, so for leader election I still use consensus.

## Architecture, queues and processes

### 45. Would you start a new product with microservices?

*Depth 2*

**Say:** Usually not. At the start, the boundaries are still unclear and distribution is expensive. I would build a modular monolith: one deployment, but strict modules that own their data and talk through public interfaces. When one team or one module needs to release or scale alone, there is already a clean line to cut along.

**Trap:** A monolith is not one machine. You can run many copies behind a load balancer.

### 46. Why should two microservices not share a database?

*Depth 2*

**Say:** Because then they are not independent. If one team changes a table, the other service can break, so they must deploy together. Also, nobody really owns the data. Each service should own its data and give access through an API or events. If two services need each other's tables all the time, maybe they should be one service.

### 47. What is the difference between a queue and pub/sub?

*Depth 1*

**Say:** In a queue, each message goes to one of the competing consumers, so adding consumers shares the work. It fits jobs, like resizing images. In pub/sub, every subscribing group gets its own copy, so it fits events like "order placed", which billing, analytics and search all need.

### 48. Your consumer gets the same message twice. How do you handle it?

*Depth 3*

**Say:** I expect it, because at-least-once delivery means duplicates. I make the consumer idempotent. Each message has a unique ID, and I insert that ID into a processed table in the same transaction as the business change. If the insert fails because the ID exists, I skip the work and just acknowledge the message.

**If they go deeper:** If I acknowledge before the work, I get at-most-once and can lose messages. Kafka's exactly-once transactions cover Kafka-to-Kafka flows, not my external database.

### 49. How do you keep the events of one order in the right order in Kafka?

*Depth 2*

**Say:** Kafka keeps order only inside one partition. So I use the order ID as the message key, and all events of that order go to the same partition. Different orders spread over partitions, so I still get parallelism. The number of partitions limits how many consumers in one group can work at the same time.

**Trap:** Adding partitions later changes the key mapping, so ordering can break around that change.

### 50. Consumer lag keeps growing. What do you do?

*Depth 3*

**Say:** First I check whether it is a spike or permanent. A queue absorbs a spike, but it cannot help if consumers are always slower. Then I look at one hot partition or one message that keeps failing. I can add consumers up to the partition count, make processing faster, for example with batch writes, or add partitions. A message that always fails goes to a dead-letter queue.

### 51. How do you handle a transaction across several services?

*Depth 4*

**Say:** I use a saga. Each service does its own local transaction, and if a later step fails, compensating actions undo the earlier ones. For an order: create order, charge, reserve stock. If stock fails, I refund and cancel the order. For many steps I prefer an orchestrator, because the flow is in one place. Every step must be idempotent, because it can be retried.

**If they go deeper:** Two-phase commit gives atomic commit, but it holds locks and blocks if the coordinator fails. A saga stays available, but others can see half-finished work, so I use a status like PENDING, and I put steps like shipping last.

### 52. You save an order and then publish an event. What can go wrong?

*Depth 3*

**Say:** The service can crash between the two, so the order exists but nobody hears about it. I use the outbox pattern. I write the event to an outbox table in the same database transaction as the order, and a separate relay reads the table and publishes. The relay may publish twice, so consumers must be idempotent.

### 53. What is the difference between a process, a thread and a coroutine?

*Depth 2*

**Say:** A process has its own memory, so it is isolated: if it crashes, others continue. Threads live inside a process and share its memory, but each has its own stack and registers. They are cheaper, but they need locks. A coroutine is scheduled by the program itself and gives up control at an await, so it is the cheapest, and good for many waiting connections.

**If they go deeper:** A blocking call inside a coroutine stops the whole event loop. And in standard Python, the GIL means threads do not speed up CPU-heavy code, so I use processes.

## Designs: core building blocks

### 54. Design a URL shortener. How do you generate the short code?

*Depth 4*

**Say:** It is a read-heavy key-value lookup, about 100 redirects for every new link. I would not hash the URL and cut it, because cut hashes collide and every insert then needs a check. I give each server a block of numbers, say one million, from a coordinator like ZooKeeper. The server counts in memory and converts each number to Base62. Seven characters give 3.5 trillion codes, there are no collisions, and there is no network call per request. For the redirect I use Redis in front of the database.

**If they go deeper:** A crash wastes the rest of a block, which is fine. Sequential codes can be guessed, so I scatter them, but private pages still need a login. Custom aliases get their own space, for example 8 or more characters, so they never meet a generated code. The same long URL normally gets a new code each time, because users want separate expiry and statistics.

### 55. Would you use a 301 or a 302 redirect?

*Depth 2*

**Say:** It depends on whether we need to see the clicks. A 301 is permanent, so the browser may cache it. That cuts load, but I miss later clicks. A 302 is temporary, so clicks keep reaching my server, and I can count them and expire links. If analytics or expiry matter, I choose 302 and send the click event to a queue.

### 56. In a key-value store, what does R + W > N give you?

*Depth 3*

**Say:** N is the number of copies, W is how many must confirm a write, and R is how many I ask on a read. If R plus W is more than N, the two groups share at least one node, so a read meets the latest completed write. With three copies I use two and two, which survives one node being down.

**Trap:** Do not call it strong consistency. Concurrent writes, half-failed writes and sloppy quorums can still give surprising results.

### 57. Two clients update the same key at the same time on different nodes. What happens?

*Depth 3*

**Say:** With last write wins, the larger timestamp stays and the other update is silently lost. With vector clocks, the store sees that neither version knew about the other. It keeps both as siblings and the client merges them. For a cart I would take the union of the items, and I would also record removals, otherwise a deleted item comes back.

### 58. Which rate limiting algorithm would you choose, and why?

*Depth 3*

**Say:** Token bucket for most APIs. It stores only two values per client, allows a short burst up to the capacity, and holds the long-run rate at the refill rate. A fixed window is simpler, but it allows a double burst at the window edge. A sliding log is exact but stores every timestamp. A leaky bucket gives smooth output for a fragile backend.

**If they go deeper:** With a limit of 100 a minute, 100 requests at second 50 and 100 at second 70: the fixed window accepts all 200, and a full token bucket accepts 133.

### 59. Your limiter runs on 20 gateways. How do you keep the count correct?

*Depth 3*

**Say:** The counters live in Redis, not in the gateways, and each client key maps to one shard. Reading, deciding and writing must be one atomic step, so I run it as a Lua script. Otherwise two gateways can both read three and both write four. If Redis is down, I allow normal traffic but reject for sensitive endpoints like login.

### 60. How does autocomplete answer in a few milliseconds?

*Depth 3*

**Say:** The work is done before the user types. An offline job counts searches, reduces old counts, and builds a trie where every node already stores its top ten phrases. A request only walks the prefix and returns that list. New versions are loaded beside the old one and swapped. Short prefixes are cached at the edge, and the browser waits for a small pause before it calls us.

### 61. How do you make sure an accepted notification is not lost, and an OTP is not delayed by a campaign?

*Depth 4*

**Say:** I save the notification and an outbox row in one database transaction, and only then answer 202. A relay publishes the outbox row to Kafka, so there is no dual write. Workers retry temporary errors with backoff and jitter, then move the message to a dead letter queue. For OTPs I use separate critical topics and also separate workers, because separate topics alone do not help if the same workers are busy.

**Trap:** Do not promise exactly once. A worker can crash after sending and before recording, so a duplicate is possible.

### 62. How is Pastebin different from a URL shortener?

*Depth 2*

**Say:** A shortener stores a tiny string and redirects. Pastebin stores and serves the content itself, so I keep metadata in a database and text in object storage. I write the content first and the metadata second, so a crash never leaves a broken link. Keys are random, because sequential keys let anyone walk through all pastes. I check expiry on every read, even on a cache hit. Burn-after-read pastes are never cached.

## Designs: social, chat and media

### 63. Design WhatsApp. How does a message go from A to B?

*Depth 4*

**Say:** Both phones keep a WebSocket to some chat server. A sends the message with its own message id. The server stores it first and only then acknowledges, which is the first tick. Next it looks in a session registry to find B's server and forwards the message. When B's phone confirms, A gets the second tick. If B is offline, the message waits in B's inbox and we send a push notification. When B reconnects, the inbox is delivered.

**If they go deeper:** The inbox entry is removed only after the device acknowledges it. A resend with the same client id is recognised, and the server gives the order inside each chat.

### 64. Why can you not trust an open WebSocket for online status?

*Depth 2*

**Say:** A phone can lose signal or go to sleep without closing the connection, so the server still sees it as open. I use heartbeats: the phone pings about every 30 seconds, and after about 60 seconds of silence I mark the user offline. Presence is not critical, so I keep it in memory.

### 65. How do you build a Twitter home timeline when some users have 100 million followers?

*Depth 4*

**Say:** I use a hybrid. For ordinary accounts I push the tweet id into each follower's cached timeline when they post, so reads are very fast. For celebrities I do not push, because one tweet would need 100 million writes. When a reader opens the app, I merge the recent tweets of the few celebrities they follow. Timelines hold only ids, and I load the tweets in one batch.

**Trap:** Do not give one fixed follower limit. Say it is a setting that you tune by measuring fan-out delay against read cost.

### 66. A user scrolls past the prepared Instagram feed. What happens?

*Depth 3*

**Say:** We prepare only 50 to 100 post ids per user. When the app is nearly at the end, a backfill service reads two caches: the accounts this user interacts with most, and the latest posts of each author. It merges them, removes posts already seen, ranks them and adds the next batch. Paging uses a cursor. I also check privacy and deletions at read time.

### 67. How does a video play smoothly when the network keeps changing?

*Depth 3*

**Say:** With adaptive bitrate streaming. We cut every video into segments of a few seconds and encode each one in several qualities. The player downloads a manifest that lists them. It measures its own download speed and buffer, and picks the quality for the next segment. So the player decides, not the server. The segments come from a CDN close to the user.

**If they go deeper:** Live streams use the same segments, but standard HLS is usually 10 to 30 seconds behind. Partial segments reduce that to a few seconds, and WebRTC to under one second.

### 68. A video worker crashes in the middle of processing. What do you lose?

*Depth 2*

**Say:** Only one small task. Each chunk in each quality is its own task in a queue, and the steps form a DAG. When the worker dies, its task goes back to the queue and another worker repeats it. Writes are idempotent, so repeating is safe. The publish step waits until all its inputs exist, so users never see an incomplete video. Low qualities can be published first, each when its own chunks are ready.

### 69. In Google Drive, how do you avoid uploading a whole file after a small edit?

*Depth 3*

**Say:** The client splits the file into chunks and hashes each one. It asks which hashes the server does not have and uploads only those, straight to object storage with signed URLs. The new version is just a new list of hashes. With fixed-size chunks, one byte inserted at the start moves every boundary, so everything looks new. Content-defined chunking solves that by choosing the cuts from the data itself. Small chunks save more traffic but need more metadata and requests; large chunks are the opposite.

### 70. How does a web crawler stay polite and still crawl fast?

*Depth 3*

**Say:** The frontier has two layers of queues. The front queues decide priority. The back queues hold one website each, and a heap says when each website may be called again. So I crawl many hosts in parallel, but each host only slowly. I assign hosts to machines by hashing the host name, so one machine controls the delay and the robots rules for that site.

### 71. Two Tinder users like each other at the same instant. How do you create exactly one match?

*Depth 3*

**Say:** Each request commits its own like first and then checks for the other like. With consistent reads, at least one request sees both. If I read first and write second, both can see nothing, and the match is lost. The match id is the sorted pair of user ids with a unique constraint, so even if both requests try, only one row is created. The client retries a failed swipe, so a crash between the two steps does not lose the match.

## Designs: booking, commerce and location

### 72. Design BookMyShow. How do you make sure a seat is never sold twice?

*Depth 4*

**Say:** I split booking into two steps, reserve and confirm. On reserve, I put a hold in Redis for each seat with set-if-not-exists and a ten-minute expiry, all seats or none. So only one user can go to payment, and if they leave, the seat becomes free by itself. On confirm, I first check that this booking is not already confirmed and that nobody else holds the seat now. Then I run a conditional update in the SQL database: mark the seats sold only where they are still available, and check the row count. If it does not match, I roll back and refund. Redis is the gate, and the database is the judge.

**If they go deeper:** Search and view can be eventually consistent; they read Elasticsearch, which is fed by change data capture. For a big concert I add a virtual waiting room that admits users at a safe rate.

**Trap:** Holding a database lock while the user types a card number. That keeps a connection busy for minutes.

### 73. How would you find restaurants within two kilometres of a user?

*Depth 3*

**Say:** Separate indexes on latitude and longitude do not help much, because each one returns a long strip. So I store a geohash, which turns the two numbers into one string, and nearby places usually share a prefix. For two kilometres I use length five, where a cell is about five kilometres wide. I search the user's cell and its eight neighbours, because a close place can be just across a border. Then I filter by the real distance and sort.

**If they go deeper:** A quadtree adapts better when density varies a lot, but I have to run it myself. PostGIS or Elasticsearch give this built in. The index is only a few gigabytes, so I would replicate it, not shard it.

### 74. How would you build "nearby friends", where everyone is moving?

*Depth 3*

**Say:** I would push, not search. Each phone keeps a WebSocket open and sends its position about every thirty seconds. The server saves it in Redis with an expiry and publishes it on that user's channel. Friends who are online are subscribed, and their server checks the distance before sending it on. With ten million active users that is about 330,000 updates per second, so I spread the channels over many nodes. Sharing must be opt-in.

### 75. There is one iPhone left and ten people press Buy. What happens?

*Depth 3*

**Say:** If the code first reads the stock and then reduces it, all ten can read one, and I sell ten phones. So I do it in one statement: reduce the quantity where the quantity is still at least one. The database lets exactly one buyer succeed, and the others see "out of stock" before they pay. The reservation has an expiry, so if payment fails, I put the stock back.

**If they go deeper:** In a flash sale that row becomes hot. I would queue the buyers, or use a Redis counter for fast admission and reconcile it with the database.

**Trap:** Using a lock key that contains the user ID. Every user gets a different lock, so it protects nothing.

### 76. Why publish an event after payment instead of calling the other services directly?

*Depth 2*

**Say:** After payment I must mark the order paid, turn the stock reservation into a sale and notify the user. With three direct calls, any one can fail halfway, and then money is taken but there is no order update. With one event in Kafka, each consumer does its own part and catches up if it was down. An event can arrive twice, so consumers must be idempotent. And I write the event to an outbox table in the same transaction as the payment record, so it cannot be lost.

### 77. How do you store room availability for a hotel site, and stop overlapping bookings?

*Depth 3*

**Say:** The simple form is one row per room per night. It is easy to query, but with fifty million rooms it is about eighteen billion rows a year, so I partition by hotel. Guests usually book a room type, so I prefer one row per hotel, room type and night, with total and booked. To hold a room, I increase booked for every night, only where booked is less than total, in one transaction. If one night fails, all of them roll back. The hold has an expiry, so if the guest does not pay in time, a job gives the nights back. The checkout day is not a night.

**If they go deeper:** For search I use two phases. Elasticsearch finds about a hundred hotels by name and place, and only for those I check dates and prices in Redis.

### 78. In a food delivery app, how do you handle the riders' live locations?

*Depth 3*

**Say:** With a hundred thousand riders sending every ten seconds, that is ten thousand writes per second, and each value is old within seconds. So I send them through Kafka into Redis, not into SQL. Each rider has a key with a thirty-second expiry, which is three missed updates, so a rider who loses network disappears from matching. After pickup, the customer gets the position over a WebSocket.

**Trap:** Setting the expiry equal to the update interval. One late packet then removes a healthy rider.

### 79. Two riders request a cab at the same spot. How do you avoid giving both the same driver?

*Depth 3*

**Say:** Each matching server gets the nearest five free drivers. Before it sends an offer, it locks that driver in Redis for ten seconds. The second server fails to get the lock and moves to the next driver. If the driver accepts, I create the ride with a conditional update: only if the driver is still free and the offer is still open. The lock avoids double offers, and the database guarantees no double booking, even if Redis loses the lock.

**If they go deeper:** An alternative is a ZooKeeper ephemeral node. It is stronger, but slower for writes and has no simple ten-second expiry.

## Designs: platforms and infrastructure

### 80. Design a job scheduler. How do jobs start on time without scanning the whole table?

*Depth 4*

**Say:** I keep a job table with an index on the next run time, and a separate table for each run. A watcher reads the jobs due in the next five minutes, every twenty seconds, and puts them in a queue that holds them until they are due. A job due within a minute skips the watcher and goes straight to the queue. Workers take jobs, send heartbeats and report the status. If heartbeats stop, the run is queued again, and after a few retries it goes to a dead letter topic.

**If they go deeper:** Plain Kafka has no order by due time. I would use a Redis sorted set with the due time as score, or SQS with a message delay, which allows up to fifteen minutes.

**Trap:** Promising exactly once. A worker can finish and die before it reports, so jobs run at least once and must be idempotent.

### 81. Two people type in the same document at the same time. How do both see the same text?

*Depth 3*

**Say:** Each client sends small operations over a WebSocket, like "insert D at position two". If someone else inserted text before that position, the number is now wrong. With operational transformation, the server puts operations in one order and adjusts the position, so two becomes three. Every document has one server that decides the order. A CRDT is the other way: every character has a permanent ID between its neighbours, so all copies sort to the same text without a central server.

**If they go deeper:** I choose OT for a normal online editor, and a CRDT for offline-first or peer-to-peer editing. A CRDT costs more memory for IDs and deleted markers.

### 82. Your broker app sends an order to the exchange and gets no answer. What do you do?

*Depth 3*

**Say:** I do not resend it blindly, because the first order may have been executed. The result is unknown, so I ask the exchange for the status using the order ID. The user's money was blocked before the order left, so it cannot be spent twice while we wait. When the answer comes, I save the trades and settle the wallet, or release the money. At the end of the day I reconcile everything with the exchange.

**If they go deeper:** Orders and trades are separate tables, because one order can be filled in parts.

### 83. A million users watch live prices. How do you handle the slow phones?

*Depth 2*

**Say:** Prices come in at about ten thousand per second, but with twenty symbols per user up to twenty million go out. If I queue every tick for a slow phone, it falls further behind and shows old prices. So I keep only the newest unsent price for each symbol, which is called conflation. I would never do that for order updates, because each of them matters.

### 84. How do you build a top 100 list for the last 30 days?

*Depth 3*

**Say:** For live lists I use a Redis sorted set, because an update and a rank lookup are logarithmic. A thirty-day window needs care: a TTL removes the whole key, not the old events. So I keep one bucket per day, merge the last thirty on a schedule and cache the result. Events come through Kafka, and also go to a database, which serves old periods and rebuilds Redis after a failure.

**If they go deeper:** For a global list, I shard by item, take the top hundred from every shard and merge. That is exact only when all counts of one item are on one shard. If a small error is fine, a Count-Min Sketch with a heap uses fixed memory.

### 85. Design a logging platform. How do you make sure no log line is lost?

*Depth 3*

**Say:** The application writes to standard output, and an agent on the node ships the lines. The agent moves its offset only after it gets an acknowledgement, and the ingestion service acknowledges only after Kafka has replicated the batch. Flink cleans the data and restarts from a checkpoint. So every line arrives at least once. It can arrive twice, so each event has a stable ID, and the repeat is dropped.

**If they go deeper:** I keep fourteen days in Elasticsearch for text search, forty-five days in Cassandra for reads by service, level or trace ID, and a cheap archive in object storage.

**Trap:** Saying Cassandra can search any word. It answers only the queries its tables were built for.

### 86. How do you make sure a customer is charged only once?

*Depth 4*

**Say:** Every payment request carries an idempotency key, with a unique constraint in the database. A double click finds the first transaction and returns its result. I save the transaction as "sent" before I call the processor. If the call times out, I mark it unknown, not failed, and ask the processor for the status. I never charge again with a new key. The final safety net is reconciliation with the processor's report, about a day later.

**If they go deeper:** Card data stays in a small PCI zone. The page is hosted by us, the card number is encrypted with keys from a hardware module, and the rest of the system sees only a token.

### 87. A student paid for a course but has no access. How does your design prevent this?

*Depth 3*

**Say:** The payment and the enrolment are in different databases, so writing both directly can fail in the middle. I save the payment as "sent" before the charge, so a crash is found later by the webhook or a status check. When it succeeds, I save the result and an outbox row in one local transaction. Change data capture reads the outbox and publishes to Kafka, and a consumer creates the enrolment. If Kafka is down, the row waits. The event can come twice, so the enrolment is unique on user and course. If the event is late, playback can check the payment record.

### 88. What happens between pressing Send and the mail reaching another provider?

*Depth 4*

**Say:** The send service does light checks, writes the mail to an outbox table and returns at once. The event goes through Kafka to an orchestrator, which runs the spam, malware and policy checks in parallel. For another domain, a relay worker looks up the MX records, connects on port 25 and speaks SMTP. A 250 reply means their server accepted it. A 4xx is temporary, so I retry later. A 5xx is permanent, so the sender gets a bounce message.

**If they go deeper:** Attachments are scanned at upload, so Send is fast. To be trusted, I publish SPF and DMARC and sign with DKIM.

**Trap:** Saying 250 means the person received it. It may still go to spam.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [System Design Playlist](https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX) by Gaurav Sen, [System Design Interview Question](https://www.youtube.com/playlist?list=PLPtUyMfD0mNJDZg50fg2CptjLBavHot47) by InterviewWithBunny, and [System Design Interview](https://www.youtube.com/playlist?list=PLCRMIe5FDPseVvwzRiCQBmNOVUIZSSkP8) by ByteByteGo, with corrections and additions.

</div>
