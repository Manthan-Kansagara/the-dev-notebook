---
title: "Backend Concepts interview questions"
description: "Backend Concepts interview questions: HTTP, APIs, databases, caching, scaling, security and DevOps."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:210}"}]
---

<nav class="doc-tabs" aria-label="Backend Concepts documents" data-pagefind-ignore><a href="/backend-concepts/handbook/">Handbook</a><a href="/backend-concepts/interview/" aria-current="true">Interview</a><a href="/backend-concepts/visual/">Visual guide</a><a href="/backend-concepts/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python, SQL and Go examples</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Backend_Concepts_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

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
| Depth 4 | 2 to 5 minutes, as a conversation | design, incidents and debugging |

### For a backend design question

1. **What it does**: the main actions and who calls them.
2. **Data**: what is stored, how it is related, which queries are frequent.
3. **API**: endpoints, status codes, pagination, idempotency.
4. **Trust**: login, permissions, validation.
5. **Slow or heavy work**: cache it, queue it, or move files to object storage.
6. **Failure**: timeouts, retries, duplicates, a dead dependency.
7. **Observe**: logs, metrics, alerts.

### Be honest about experience

**Say:** I have built this in my own projects. I have not run it at large scale, but this is how I would approach it.

Use that only if it is true for the topic. If you have only read about it, say so.

## The big picture: what a backend is

### 1. What is a backend, and why do we need one?

*Depth 2*

**Say:** A backend is a server that listens on a port for requests, does some work and sends back a response. We need it because one central place must hold the data of all users. If I like a friend's post, something has to check who I am, save the like, find the owner and notify them. So in one word it is about data: fetching it, receiving it, storing it and acting on it.

**If they go deeper:** A good backend is also reliable, scalable, fault tolerant and maintainable. CRUD is only the starting point.

### 2. What happens between typing a URL and your backend code running?

*Depth 3*

**Say:** First the browser asks DNS for the IP address of the domain, unless it is cached. Then it connects to that IP, and for HTTPS it sets up TLS. The request has to pass the firewall, which on AWS is the security group, so port 443 must be open. Usually a reverse proxy like Nginx receives it, ends the TLS connection, looks at the host name and forwards it to my application on a localhost port. My router then picks a handler, and the response goes back the same way.

**If they go deeper:** DNS is only a lookup. The request itself never passes through the DNS server.

### 3. What is a reverse proxy, and how is it different from a forward proxy?

*Depth 2*

**Say:** A reverse proxy sits in front of servers. Clients talk to it, and it forwards the request to the right application. That gives me one place for TLS certificates, redirects, routing by domain and load balancing. A forward proxy sits in front of clients instead, for example a company proxy that controls which sites employees can open.

**Trap:** If Nginx returns 502, Nginx itself is working. It could not get a valid reply from the app behind it, so check the app first.

### 4. Why can't the browser connect directly to the database?

*Depth 3*

**Say:** There are a few reasons. Security comes first: anything in the browser can be read by the user, so database credentials would leak, and the user could change the rules. Second, web pages cannot open the raw sockets that database drivers need. Third, connections: a backend shares a small pool, maybe twenty, across thousands of users, but direct access would mean one connection per user. And business rules such as prices and permissions must run where the user cannot change them.

**If they go deeper:** Firebase and Supabase look like direct access, but the browser is calling their backend, which checks access rules.

### 5. Your API works on the server with curl, but not from the internet. How do you debug it?

*Depth 3*

**Say:** I test one hop at a time, from the inside out. If localhost with the app port works, the app is fine. Next I send the request through Nginx on the same machine, which tests the proxy config. Then I use the public IP from outside, which tests the security group. Last I use the domain name, which tests DNS. The first step that fails tells me where the problem is.

**If they go deeper:** A timeout usually suggests a firewall dropping packets. "Connection refused" suggests nothing is listening on that port. A 502 suggests the proxy is fine but the app is down.

### 6. What is the difference between how front-end and back-end code runs?

*Depth 2*

**Say:** With a backend, the code runs on my server and only the result travels to the client. With a front end, the server sends the code itself, and the browser runs it on the user's machine inside a sandbox. That sandbox has no free access to files and no direct database connection. With Next.js one project contains both, so I always ask where a given piece of code runs.

### 7. What is hydration?

*Depth 2*

**Say:** When a page is rendered on the server, the browser gets ready HTML and can show it quickly. But the buttons don't do anything until the JavaScript has loaded and attached its event listeners. That step is hydration. It explains why a user can sometimes see a button for a moment before it responds.

### 8. You know Node.js and our stack is Go. How would you get productive?

*Depth 3*

**Say:** I would not start from zero, because the concepts are the same: routing, middleware, validation, authentication, a service layer, database access, logging. I would first trace one request through your codebase from the route to the query. Then for each part I would learn the Go way of doing something I already know. The parts that are really new, like goroutines, channels and explicit error handling, are where I would spend my study time.

**Trap:** Do not promise to be fully productive in two days. Say what transfers and what you would need to learn.

## HTTP, routing and serialization

### 9. What does it mean that HTTP is stateless? How do logins work then?

*Depth 2*

**Say:** The server does not remember previous requests, so each request must carry everything needed to handle it. That makes scaling easy, because any server behind the load balancer can answer. For logins we add state on top: the client sends a session cookie or a token with every request. With a session, the cookie has only an ID, and the data is in a store like Redis that all servers share.

### 10. What is the difference between PUT, PATCH and POST? Which are idempotent?

*Depth 2*

**Say:** POST creates something or triggers an action, and repeating it may create a second one. PUT replaces the whole resource, so sending it twice gives the same result. PATCH changes only some fields. So PUT is idempotent, POST is not, and PATCH is not guaranteed to be, for example if it means "add one to the count". This matters for retries: after a timeout I can safely repeat a PUT, but for a POST I need something like an idempotency key.

**Trap:** Idempotent does not mean "same response". The second DELETE can return 404 and it is still idempotent.

### 11. Explain CORS. Why does the request work in Postman but fail in the browser?

*Depth 3*

**Say:** Browsers follow the same-origin policy, so a page cannot read a response from another origin. Origin means scheme, host and port together. CORS is how the server gives permission, with the Access-Control-Allow-Origin header. Postman is not a browser, so it never checks this. For requests with JSON or an Authorization header, or methods like PUT, the browser first sends an OPTIONS preflight, and sends the real request only if the server allows it. So I fix it on the server, by allowing my front end's origin, methods and headers.

**If they go deeper:** With cookies the origin cannot be a star; it must be named. And CORS is not access control, because any non-browser client ignores it.

### 12. When do you return 401, 403, 400, 409 and 422?

*Depth 2*

**Say:** 401 means I don't know who you are: the token is missing, invalid or expired. 403 means I know you, but you are not allowed. 400 is for bad input. 409 is a conflict with existing data, like a username that is already taken. Some APIs use 422 when the JSON is valid but the values break a rule. I am fine with 400 or 422 for that, as long as the whole API is consistent.

### 13. Users report 502 and 504 errors. What do they tell you?

*Depth 3*

**Say:** Both usually come from the proxy or load balancer, not from my code. 502 means it got an invalid response from the app, so often the app crashed or is not listening. 504 means the app did not answer in time, so I would look for a slow query, a slow external call or an exhausted connection pool. For a 500, in contrast, my application ran and hit an unhandled error, so I go straight to the application logs.

### 14. How does an ETag work?

*Depth 2*

**Say:** The server sends the response with an ETag, which identifies that version of the content, often a hash. When the browser's copy goes stale, it sends the ETag back in If-None-Match. If the content is the same, the server replies 304 with no body and the browser reuses its copy. If it changed, it gets a 200 with the new data and a new ETag.

**If they go deeper:** During max-age the browser does not ask at all. A 304 saves bandwidth, but the server may still do the work to compute the ETag.

### 15. What improved from HTTP/1.1 to HTTP/2 to HTTP/3?

*Depth 3*

**Say:** HTTP/1.1 keeps the connection open, but requests on it go one after another, so browsers open several connections. HTTP/2 multiplexes many streams over one TCP connection and compresses headers. The weakness is that one lost TCP packet stalls all the streams. HTTP/3 runs on QUIC over UDP, where streams are independent, so a loss affects only one of them, and connection setup is faster.

### 16. Path parameter or query parameter: how do you choose?

*Depth 2*

**Say:** If the value identifies a resource, it goes in the path, like /users/123. If it changes how I want the result, like page, sort, filter or a search term, it goes in the query, and it is usually optional. Both arrive as strings, so I convert and validate them. And I never put secrets in either, because URLs are logged.

### 17. Why use JSON when Protobuf is smaller and faster?

*Depth 3*

**Say:** JSON is readable, every language and every browser supports it, and I can debug it with curl. That is why I use it for public APIs. Protobuf is compact because it sends field numbers instead of names, but both sides need the schema and I cannot read it by eye. So it fits service-to-service calls, usually with gRPC, where traffic is heavy and we control both ends.

**If they go deeper:** One JSON trap is large integers. JavaScript is exact only up to 2 to the power 53 minus 1, so I send big IDs as strings.

## Validation, layers, middleware and context

### 18. Why do you split a backend into controller, service and repository?

*Depth 2*

**Say:** Each layer has one job. The controller handles HTTP: it reads the input, validates it and chooses the status code. The service holds the business rules and knows nothing about HTTP. The repository only builds and runs queries. So I can test the business logic without a web server, reuse it from a queue worker, and change a query without touching the API code. For a very small app one handler is fine; the split pays off as the code grows.

**If they go deeper:** If several writes must succeed together, I start the transaction in the service, because it knows the whole operation.

### 19. Where does validation happen, and what exactly do you validate?

*Depth 2*

**Say:** At the entry point, after routing and before any business logic. I validate everything the client controls: body, query, path parameters and headers. First presence and type, then format, then meaning, for example a birth date cannot be in the future, and then rules across fields, like matching passwords. I return all errors together with a 400, so the client can fix them in one go.

**Trap:** Don't say the database constraints are enough. They are the last line of defence, and their errors usually become a 500.

### 20. The frontend already validates the form. Why validate again on the backend?

*Depth 1*

**Say:** Because the frontend can be bypassed. Anyone can call the API with Postman or a script. Frontend validation is for user experience, and backend validation is for security and data integrity, so the backend one is never optional.

### 21. What is middleware? Give examples and explain why the order matters.

*Depth 3*

**Say:** Middleware is a function that runs around the handler for many routes. It can change the request or response, pass control to the next step, or end the request itself. Typical examples are logging, CORS, rate limiting, authentication, body parsing and error handling. Order matters because each step sees only what came before it. A permission check needs the user, so it runs after authentication. Rate limiting should run early, so abusive traffic is dropped cheaply.

**If they go deeper:** In Express the error handler goes last, because errors travel forward. In onion-style frameworks such as Koa or Go middleware, it must be the outermost wrapper. In FastAPI the last middleware added is the outermost one.

### 22. What is request context, and what do you store in it?

*Depth 2*

**Say:** It is a small store that belongs to one request. Middleware writes to it and later layers read from it, so they stay loosely coupled. I keep the authenticated user and role there, a request ID for logs and tracing, and a deadline or cancellation signal for calls to other services. It should not become a dumping ground for ordinary function arguments.

### 23. A POST /books body contains a userId. Do you use it?

*Depth 2*

**Say:** No. The client can put any ID there, so a user could create data in someone else's name. I take the user ID from the request context, where the authentication middleware put it after verifying the token. My schema also passes on only the fields I expect, so extra fields like userId or role are dropped.

**If they go deeper:** Accepting unexpected fields is called mass assignment. The dangerous version is a client sending `role: admin` in a profile update.

### 24. `GET /bookmarks?page=2` fails validation with "expected number, received string". What is wrong?

*Depth 2*

**Say:** Query parameters always arrive as strings, so the client did nothing wrong. The server must cast first and then check the range. I also set defaults for page and limit, and a maximum limit such as 100, so nobody can request a million rows.

**Trap:** Casting has surprises in JavaScript. `Number("")` is 0, and `Boolean("false")` is true.

### 25. How do you handle errors across the whole application?

*Depth 3*

**Say:** I use one global error handler. Services throw meaningful errors, for example "not found" or "conflict", without knowing about HTTP. The handler maps known errors to a 4xx with a code and a clear message. Anything unknown becomes a 500 with a general message, and the full error with the request ID goes to the logs. So the client gets a consistent format, and no stack trace or SQL ever leaks.

## API design, OpenAPI and webhooks

### 26. What makes an API RESTful?

*Depth 2*

**Say:** REST is an architectural style, not a protocol. Resources have URLs, clients act on them with standard HTTP methods, and the server sends representations, usually JSON. The key constraint in daily work is statelessness: each request carries everything needed, so any server behind the load balancer can answer.

**If they go deeper:** The other constraints are client-server, uniform interface, layered system, cacheable, and optional code on demand. Most real APIs skip HATEOAS, the part where responses contain links to next actions.

### 27. Which HTTP methods are idempotent, and why does it matter?

*Depth 2*

**Say:** GET, PUT and DELETE are idempotent: repeating them leaves the server in the same state. POST is not. It matters for retries. If the network drops, a client can safely resend a PUT, but resending a POST may create a second order. For that I accept an idempotency key and return the first result again.

**Trap:** Saying PATCH is always idempotent. "Set name to B" is, "add one" is not, and the standard gives no guarantee.

### 28. How would you design a list endpoint?

*Depth 3*

**Say:** I filter first, then sort, then paginate. I give defaults: page one, twenty items, newest first, and I cap the limit. The response has the data, the total after filtering, the page and total pages. An empty result is 200 with an empty array, not 404. Sort fields come from an allow-list, with the ID as a tie-breaker.

**If they go deeper:** For big or fast-changing tables I use cursor pagination, because offset gets slow on deep pages and can skip or repeat rows.

### 29. How do you model an action like "archive" that is not CRUD?

*Depth 2*

**Say:** I use POST on a sub-path, such as `/organizations/{id}/archive`. It is more than a field change, because it may delete tasks and notify users. It returns 200, since nothing new was created. Clone also uses POST but returns 201, because it creates a resource.

### 30. Code first or design first with OpenAPI?

*Depth 3*

**Say:** For an existing server, code first is practical: I generate the file from the code. For a new project I prefer design first. We agree on the contract, then frontend works against a mock while backend builds the real thing, and types are generated for both sides.

**Trap:** Saying the file guarantees correctness. It enforces nothing alone. You need generated types, and a tool like Schemathesis testing the running server.

### 31. How do you verify a webhook?

*Depth 3*

**Say:** I read the raw body, compute an HMAC with the shared secret and compare it in constant time. Then I check that the signed timestamp is recent, to stop replays, and that I have not seen the delivery ID. Only then do I parse and store it. HTTPS alone is not enough: it protects the data but does not prove who sent it.

**Trap:** Verifying after the framework has parsed the JSON. Re-encoding changes the bytes, so the signature fails.

### 32. You receive the same payment webhook twice. What happens?

*Depth 3*

**Say:** Nothing bad, because the handler is idempotent. I insert the event ID into a table with a unique constraint, in the same transaction as the plan upgrade. The second time the insert finds a duplicate, so I skip the work and still return 200.

**If they go deeper:** Order is not guaranteed either, so I often fetch the object's current state from the provider instead of trusting the event content.

### 33. Design a system that sends webhooks to customers.

*Depth 4*

**Say:** The request handler saves the change and an outbox row in one transaction, then replies. A dispatcher picks up the row, checks that the address is public, signs the body and posts it with a timeout. If it fails, I retry with exponential backoff and jitter, and record every attempt. Each endpoint has its own queue, so one dead customer cannot block others.

**If they go deeper:** Delivery is at least once, so I send an event ID for deduplication. I check the resolved IP on every send and never follow redirects, because of SSRF.

## Authentication, authorization and security

### 34. What is the difference between authentication and authorization?

*Depth 1*

**Say:** Authentication is who you are; authorization is what you may do. If I do not know who you are, I return 401. If I know you but you lack permission, I return 403, or 404 when I do not want to reveal that the object exists.

### 35. How do you store passwords?

*Depth 2*

**Say:** Never in plain text, and never with a fast hash like SHA-256. I use Argon2id through a library, which adds a unique salt for each user and is slow on purpose. The salt defeats precomputed tables. The slowness makes brute force very expensive, because every guess needs heavy work. Weak passwords can still be guessed, so I also block known leaked ones.

**If they go deeper:** OWASP's minimum for Argon2id is 19 MiB, 2 iterations, parallelism 1. bcrypt is fine for older systems but reads only 72 bytes.

### 36. Sessions or JWT: which would you choose?

*Depth 3*

**Say:** For a normal web app I choose sessions. The browser holds a random ID in an HttpOnly cookie and the data stays in Redis, so I can log someone out at once. I use JWTs when servers must verify users without a shared store, such as between services. Then I keep access tokens short and add refresh tokens that I can revoke.

**Trap:** Calling a JWT encrypted. It is only signed; anyone holding it can read the payload.

### 37. Explain "Sign in with Google".

*Depth 3*

**Say:** My app redirects the user to Google. They log in there and approve, and Google returns a short-lived authorization code. My backend exchanges it for tokens. The ID token tells me who the user is; that part is OpenID Connect. The access token lets me call Google APIs within the approved scopes; that part is OAuth. I never see the password.

**If they go deeper:** I add PKCE, so a stolen code is useless, and I check the ID token's signature, issuer, audience and expiry.

### 38. How do you prevent SQL injection?

*Depth 2*

**Say:** With parameterized queries. The SQL text and the values travel separately, so input can never change the structure of the query. Column names and sort direction cannot be parameters, so I pick those from a fixed allow-list. I also give the app's database user only the rights it needs.

**Trap:** Answering "I validate or escape the input". Validation helps, but parameters are the real fix.

### 39. A logged-in user changes the ID in the URL and sees another user's invoice. What is wrong?

*Depth 3*

**Say:** That is broken object level authorization, also called IDOR. The code checks that the user may read invoices, but not that this invoice is theirs. I add the owner to the query, `WHERE id = $1 AND user_id = $2`, with the user ID from the session, and return 404 if there is no row. I apply it to updates and deletes too, and add a test for it.

**Trap:** Saying "use UUIDs". They stop guessing, but they are not a permission check.

### 40. What is the difference between XSS and CSRF?

*Depth 3*

**Say:** In XSS the attacker's script runs inside my page, because I showed user content as code. I escape output, sanitize any HTML and add a content security policy as backup. In CSRF no script runs on my site; another site makes the browser send a request, and the cookie goes along automatically. I use SameSite cookies and CSRF tokens.

**If they go deeper:** CORS does not prevent CSRF. It mainly controls whether the other site can read the response.

### 41. How would you protect a login endpoint?

*Depth 4*

**Say:** I use HTTPS, a slow password hash and one generic error for every failure. I run a dummy hash when the user does not exist, so timing gives nothing away. Then I rate limit in layers: per IP, per account, and a global limit with an alert. I create a new session ID at login, offer MFA and log failed attempts.

**If they go deeper:** Per-account limits miss password spraying, where one common password is tried on many accounts. A long hard lock can also be abused to lock out real users.

## Databases and full text search

### 42. SQL or NoSQL: how do you choose?

*Depth 3*

**Say:** I look at the data. If it is structured, critical and has relationships, like orders and customers, I choose a relational database, because the schema and constraints protect it. If documents have very different shapes, a document store fits. My default is PostgreSQL, since a JSONB column covers the flexible part without a second database.

**Trap:** Saying NoSQL is simply faster or "scales better". Explain the access pattern instead.

### 43. Which data type do you use for money, and why?

*Depth 1*

**Say:** `numeric`, because it is exact. Floating point is approximate: 0.1 plus 0.2 gives 0.30000000000000004.

### 44. How do you model a many-to-many relationship?

*Depth 2*

**Say:** With a linking table. For users and projects I create `project_members` with a foreign key to each side, and both columns together are the primary key, so a pair appears only once. Data about the pair, such as the member's role, also lives there.

### 45. What is an index, and when would you not add one?

*Depth 3*

**Say:** It is a separate sorted structure, a B-tree by default, that lets the database jump to rows instead of scanning the table. I add one for columns I often filter, join or sort by, and check with EXPLAIN ANALYZE. I avoid it on small tables, on rarely queried columns, or where a unique constraint already made one, because each index slows down writes and uses space.

**If they go deeper:** In a composite index the column order matters. An index on project and user helps queries by project, but does little for queries by user alone. PostgreSQL does not index foreign keys automatically.

### 46. What happens to child rows when a parent is deleted?

*Depth 2*

**Say:** It depends on the foreign key's ON DELETE rule. RESTRICT blocks the delete, CASCADE deletes the children, and SET NULL keeps them without a parent. I choose by meaning: tasks go with their project, but when a user leaves, their tasks stay unassigned.

### 47. Why use migrations?

*Depth 2*

**Say:** They are versioned SQL files kept in Git and applied in order by a tool. Every environment gets the same schema, we can see who changed what, and there is a down script to revert the structure. A down migration does not bring back deleted data, so I still need backups.

### 48. A product search with `ILIKE '%word%'` has become slow. What do you do?

*Depth 4*

**Say:** The leading wildcard means a normal index cannot help, so every row is scanned, and there is no ranking. First I would try PostgreSQL full text search: a tsvector column with a GIN index, weighting the name above the description. It needs no new system. If we need strong typo tolerance, type-ahead or very heavy search traffic, I would add Elasticsearch and sync it from the main database.

**If they go deeper:** The trigram extension can speed up substring search and handle misspellings. With Elasticsearch, the database stays the source of truth and the index may lag a little.

### 49. What is an inverted index, and how are results ranked?

*Depth 3*

**Say:** It maps each word to the documents that contain it, like the index of a book, so a search jumps straight to the matches. Elasticsearch then ranks with BM25: more occurrences help, rare words count more, and a match in a short text counts more than in a long one. I can also boost fields, such as title over description.

**Trap:** Mixing up `text` and `keyword` fields. `text` is split into words; `keyword` is matched exactly.

## Caching, task queues and real time

### 50. What is cache-aside, and how do you keep the cache correct?

*Depth 3*

**Say:** The application checks the cache first. On a miss it reads the database, saves the result with a TTL and returns it. When data changes, I update the database and then delete the cached key, so the next read loads fresh data. The TTL is my safety net if that delete fails or another tool changes the database.

**If they go deeper:** Write-through updates both on every write, so reads are fresh, but writes cost more and we may cache data nobody reads.

### 51. LRU or LFU: what is the difference?

*Depth 2*

**Say:** LRU removes the key that was used longest ago. LFU removes the key that is used least often. If a key was read ninety times but not since yesterday, LRU may drop it and pure LFU would keep it. Redis lowers the LFU count over time, so old popularity fades. In Redis I would normally start with allkeys-lru for a pure cache.

**Trap:** Eviction is not expiry. Expiry happens when the TTL ends; eviction happens when memory is full.

### 52. A popular cache key expires and the database gets overloaded. What happened?

*Depth 3*

**Say:** That is a cache stampede. Many requests missed at the same moment and all ran the same heavy query. I would let only one request rebuild the value while others wait or get the old copy, and add some random jitter to TTLs so keys do not expire together.

### 53. Why send email through a queue and not inside the signup request?

*Depth 2*

**Say:** The email provider is somebody else's server. If it is slow or down, my signup becomes slow or fails. So I save the user, push a small task to a queue and reply. A worker sends the email and retries with exponential backoff if the provider fails.

**If they go deeper:** Saving the user and queuing the task are two steps. The outbox pattern stores the task in the same database transaction so it is never lost.

### 54. A worker crashes in the middle of a task. What happens?

*Depth 3*

**Say:** The task was hidden, not deleted. No acknowledgement arrives, so after the visibility timeout the queue gives it to another worker. That means it can run twice, so the task must be idempotent. I use one database transaction, and an idempotency key for external calls such as payments.

**Trap:** If the visibility timeout is shorter than the job, even a healthy worker's task runs twice.

### 55. Polling, SSE or WebSocket: how do you choose?

*Depth 3*

**Say:** For a few users and rare updates, polling is simple and fine. If only the server needs to push, like notifications or a streamed LLM answer, I choose SSE: it is plain HTTP and the browser reconnects by itself. If both sides send often, like chat or a game, I use WebSocket and write the heartbeat and reconnect logic.

### 56. Two users are on different WebSocket servers. How does one see the other's change?

*Depth 3*

**Say:** The socket lives in one process, so the servers must share events. The server that gets the change publishes it to a broker topic. Every server subscribes and writes to its own connections. Sticky sessions do not help, because the two users are still on different servers.

**If they go deeper:** Redis pub/sub is at most once. I number events and keep a log, so a client that reconnects can send its last number and catch up.

### 57. Can a server hold only 65,000 connections?

*Depth 2*

**Say:** No. A TCP connection is identified by four values: source address and port, destination address and port. The server uses one port for all clients. The real limits are file descriptors and memory. The port limit appears on the client side, which is why a load test needs several client addresses.

## Errors, configuration, observability and shutdown

### 58. How do you handle errors in a backend application?

*Depth 2*

**Say:** I keep error handling in one place. Each layer raises or returns a typed error and adds context, and a global error handler middleware maps it to a response. A validation error becomes 400, a duplicate becomes 409, a missing row becomes 404, and anything unknown becomes 500 with a generic message. The full detail goes only to the logs, with a request ID. This way I write the mapping once, and nobody can forget it in one method.

**Trap:** Returning the raw database message. It shows table and constraint names to an attacker.

### 59. An external API you depend on is failing. What does your code do?

*Depth 3*

**Say:** First, every outgoing call has a timeout, so a slow service cannot hold my requests. If the error is temporary, like a 429 or a network error, I retry with exponential backoff, a maximum number of tries and some jitter. I retry only idempotent calls. If the service stays down, I use a fallback, like cached data, or I switch off that feature so the main flow still works.

**If they go deeper:** A circuit breaker opens after many failures and stops calling the service for a while. Then it lets one trial request through. This avoids a retry storm on a system that is already struggling.

### 60. Why should an application crash when a config value is missing?

*Depth 2*

**Say:** Because it is the safest time to fail. If I validate all config at startup and one key is missing, the deployment fails and the old version keeps serving users. If I skip the check, the app starts normally and the first real user of that feature gets a 500. So I use a schema, like Zod or pydantic-settings, and fail fast with a clear message that never prints the secret.

### 61. How do you manage secrets?

*Depth 2*

**Say:** Never in the code or in Git. Locally I use a `.env` file that is ignored by Git, and I commit only an example file with names. In production the values come from a secret manager, which encrypts them at rest and in transit. Access follows least privilege, and we rotate the secrets. If one leaks, I rotate it immediately, because removing it from Git does not remove it from history.

### 62. What is the difference between monitoring and observability?

*Depth 2*

**Say:** Monitoring tells me that something is wrong, for example the error rate crossed a limit. Observability helps me find out why, from the outputs of the system. It needs three things: metrics for how much, logs for what happened, and traces for where the request went. In practice I start from an alert, open the metrics, go to the logs of the failed requests, and follow one trace to the failing step.

**Trap:** Saying they are competitors. Monitoring is one part of an observable system.

### 63. What do you log, and what do you never log?

*Depth 2*

**Say:** I log events with a level and context: request ID, user ID, route, status and duration. In production it is JSON at info level, so tools can search the fields. I never log passwords, tokens, API keys or card numbers, and I log a user ID instead of an email. Logs travel to many services, so I assume they can leak.

### 64. What happens to in-flight requests when you deploy a new version?

*Depth 3*

**Say:** The platform sends SIGTERM to the old process. My handler stops accepting new requests, waits for the current ones to finish within a timeout, stops the background workers, and closes the database and Redis in reverse order of opening. Then it exits. If I take too long, the platform sends SIGKILL, which cannot be caught, and the remaining work is lost.

**If they go deeper:** My timeout must be shorter than the platform's grace period, which is 30 seconds by default in Kubernetes. Kubernetes also removes the Pod from the Service in parallel, so I add a short preStop sleep. That sleep uses up part of the same 30 seconds.

### 65. Your container keeps exiting with code 137. What do you check?

*Depth 3*

**Say:** 137 is 128 plus 9, so the process got SIGKILL. There are two common reasons. Either it used more memory than its limit and was killed, or it did not stop within the grace period after SIGTERM. I check the container's last state for an out-of-memory reason. If it is not memory, I check that the app really receives SIGTERM, because a shell-form CMD in Docker can hide the signal.

## Concurrency, performance and scaling

### 66. What is the difference between concurrency and parallelism?

*Depth 1*

**Say:** Concurrency means many tasks are in progress and take turns, so it works even on one core. Parallelism means tasks really run at the same instant, so it needs more than one core. A web server mostly waits for the database, so concurrency gives the big win. For CPU-heavy work, like resizing images, I need parallelism.

### 67. Node.js is single-threaded. How does it handle thousands of requests?

*Depth 2*

**Say:** My JavaScript runs on one thread, but it does not wait for I/O. It starts the database call, registers what to do next and moves on. The operating system tells the event loop when a socket is ready, and the loop continues that request. This works well because most requests are waiting. The danger is heavy CPU work: it blocks the loop and every other user waits, so I move it to a worker thread or a queue.

**Trap:** Saying Node has only one thread. libuv also has a small pool for files, DNS lookup and some crypto.

### 68. Can a race condition happen in single-threaded JavaScript?

*Depth 3*

**Say:** Yes. Other code can run at every await. If I check the balance, await a payment call and then subtract, a second request can pass the same check in between, and the balance goes negative. In memory I would use a lock. In a real system with many servers, I do the check and the update in one SQL statement and look at how many rows changed.

### 69. Your API is slow. How do you find out why?

*Depth 2*

**Say:** I measure first. I look at P95 and P99 for that endpoint, not only the average, and open a trace of a slow request to see which step takes the time. If it is a query, I run EXPLAIN ANALYZE and check for a missing index or N+1. If it is CPU, I use a profiler. Then I fix that one thing and measure again.

**Trap:** Answering "add Redis" at once. If the slow part is a synchronous logging call, a cache changes nothing.

### 70. Why does latency jump when a server is at 90% utilization?

*Depth 3*

**Say:** Because requests start to queue. In the simple queueing model, response time is the work time divided by one minus utilization. So 100 ms of work takes 200 ms at 50% and one second at 90%. Traffic also comes in bursts, so we keep headroom and usually run around 60 to 80%.

### 71. What must change in an application before you scale it horizontally?

*Depth 2*

**Say:** It must be stateless. Any instance should be able to serve any request. So sessions and cache go to Redis, uploaded files go to object storage, and data stays in a central database. Then I put a load balancer with health checks in front. I also check the total number of database connections, because each new instance brings its own pool.

**If they go deeper:** An external pooler like PgBouncer caps the total. Three instances with a pool of 150 can open 450 connections.

### 72. A user updates their profile and still sees the old name. What happened?

*Depth 3*

**Say:** Probably the write went to the primary and the next read went to a replica that was a little behind. That is replication lag. I would send that user's reads to the primary for a short time after a write, which gives read-your-own-writes consistency. I would also check the cache, because an entry that was not invalidated looks exactly the same.

### 73. When would you shard a database, and how do you choose the key?

*Depth 4*

**Say:** Late, only when indexes, a bigger server, caching and replicas are not enough, usually because of write volume or data size. I choose the key from the most common query. If most queries are "orders of this user", I shard by a hash of user ID, so one query touches one shard. A date key would send all new writes to one hot shard.

**If they go deeper:** Queries without the key must ask every shard, and joins or transactions across shards become hard. Changing the key later is expensive.

### 74. Would you start a new product with microservices?

*Depth 2*

**Say:** No, I would start with a monolith with clean module boundaries. Microservices mainly solve team problems: independent releases and independent scaling. They add network failures, distributed tracing and data consistency work. I would split out a service when there is a clear need, like a module with very different scaling needs.

## Object storage

### 75. Why not store user uploads on the application server's disk?

*Depth 2*

**Say:** Because in production the server is temporary and there are several of them. A new deployment creates a new container, so the files are gone. With three instances behind a load balancer, a file saved on one is missing on the other two. One disk is also one copy, so a disk failure loses data. I keep the bytes in object storage and only the key and metadata in the database.

### 76. Compare block, file and object storage.

*Depth 2*

**Say:** Block storage gives raw numbered blocks. It is the fastest, and databases run on it. File storage adds folders, permissions, locks and editing in the middle of a file. Object storage has only put, get, delete and list over HTTP, and objects are replaced, not edited. Because it does so little, it scales almost without limit. So a database goes on block storage, and user files and backups go in object storage.

### 77. Design the upload flow for profile pictures and documents.

*Depth 4*

**Say:** The browser asks my API for permission. The API checks the user, generates a key with a UUID, saves a row with status pending and returns a presigned POST. Its policy limits the size and type. The browser uploads straight to the bucket, so the bytes never touch my server. Then it calls my complete endpoint with the upload ID. I check ownership, do a HeadObject to verify size and type, and mark the row ready. A background job expires old pending rows, and a lifecycle rule removes leftover objects.

**If they go deeper:** The content type is only what the client claims, so for sensitive cases a worker reads the first bytes or runs a virus scan before the file becomes visible.

### 78. What is a presigned URL, and what are its risks?

*Depth 3*

**Say:** It is a normal URL with an expiry time and a signature that my backend creates with its secret key. The storage service recomputes the signature, so changing the key, the method or the expiry gives a 403. It allows one operation on one object for a short time, and my credentials never leave the server. The risk is that it works like a bearer token: anyone who gets it can use it until it expires. So I keep it short and never log it. A plain PUT URL also has no size limit; for that I use a presigned POST with a policy.

### 79. How would you upload a 20 GB video reliably?

*Depth 4*

**Say:** With multipart upload, because one PUT is limited to 5 GB and can't resume. My API creates the upload and presigns part URLs in batches. The browser slices the file into parts, around 16 MB or more, sends four to six in parallel, and keeps each ETag. If one part fails, only that part is retried. After a refresh, the server lists the parts that arrived and signs only the missing ones. At the end the API completes the upload and verifies it.

**If they go deeper:** There is a cap of 10,000 parts, so I compute the part size as the larger of 16 MB and file size divided by 10,000. And every bucket needs a rule that aborts incomplete uploads, because hidden parts are billed.

### 80. S3 promises eleven nines of durability. Do you still need backups?

*Depth 2*

**Say:** Yes. Durability protects against hardware failure on their side. It does not protect against my own mistakes: a wrong delete, a bug that overwrites files, or stolen credentials. So I turn on versioning, and for important data I replicate to a bucket in another account.

### 81. How do you serve private files fast to many users?

*Depth 3*

**Say:** I don't stream them through my backend, because that ties up connections and bandwidth. For a few private files, the API checks access and returns a short presigned GET. At scale the problem is caching: each presigned URL is different, so a CDN never gets a hit. Then I use the CDN's own signed URLs or signed cookies, so the edge checks access and still caches the file. For video, a signed cookie is easier, because one viewing loads hundreds of segments.

### 82. Two services may write the same object at the same time. How do you avoid losing data?

*Depth 3*

**Say:** With conditional writes. Each writer reads the object with its ETag and sends the update with If-Match. If someone else changed it, the store returns 412, and the writer reads again and retries. It is optimistic locking. If only one writer may create the object, I use If-None-Match with a star, and exactly one wins.

**Trap:** Not every S3-compatible provider supports this, so I check before relying on it.

## Testing, twelve-factor and DevOps

### 83. How do you decide what to unit test and what to integration test?

*Depth 2*

**Say:** I keep business rules in pure functions and unit test those heavily, because they are fast and need no mocks. For the data layer I use a real Postgres in a container, since constraints, SQL and transactions are exactly what can go wrong there. I keep only a few end-to-end tests for the main user journeys.

### 84. What is the difference between a stub, a mock and a fake?

*Depth 2*

**Say:** A stub returns a fixed answer. A mock has expectations set beforehand, for example "save is called once", and fails if they are not met. A fake is a small working version, like a user store kept in a dictionary. I prefer fakes and checking the final state, because tests on exact calls break when I refactor.

**If they go deeper:** I do not mock a third-party client directly. I wrap it in my own interface, fake that, and test the wrapper against the provider's sandbox.

### 85. A test fails sometimes in CI but passes on your laptop. What do you do?

*Depth 3*

**Say:** I treat it as a real bug, not as something to re-run. The usual causes are a fixed sleep, a race, or a test that depends on another test's data. I replace the sleep with waiting for a signal, inject the clock, or isolate the state. If I cannot fix it today, I quarantine it with an owner, a date and a reason.

### 86. Is 100% code coverage a good goal?

*Depth 2*

**Say:** No. Coverage shows which lines ran, not what was checked. A suite with no assertions can reach 100%. I read the uncovered lines to find gaps, and for important logic I use mutation testing, which changes the code and checks that some test fails.

### 87. What are the twelve factors, and which matter most to you?

*Depth 3*

**Say:** They are a contract between an app and the platform that runs it. The ones I use daily are config outside the code, stateless processes, separate build, release and run, and logs to standard output. Together they let me run the same image everywhere, add instances freely and roll back quickly.

**Trap:** Do not only recite the list. Give one problem that a factor prevents, such as users being logged out because sessions were in process memory.

### 88. Continuous integration, delivery and deployment: what is the difference?

*Depth 2*

**Say:** Integration means everyone merges to the main branch at least daily and automated tests run. Delivery means every passing change is ready to release with one click. Deployment means that click is automatic too. Delivery is a technical ability; automatic deployment is a business choice.

### 89. Rolling, blue-green or canary: which would you choose?

*Depth 3*

**Say:** Rolling is my default, because it has no downtime and little extra cost. Blue-green gives an instant rollback, but needs about double the infrastructure for a while. For a risky change I choose canary: send ten percent of traffic, compare error rate and latency with the old version, then widen.

**If they go deeper:** In rolling and canary both versions run together, so database changes must be backward compatible: expand first, contract later.

### 90. Production is down after a release. What do you do?

*Depth 4*

**Say:** First I stop the damage: roll back to the previous release or turn the feature flag off. I do not search for the root cause while users are failing. One person coordinates, others fix, and someone updates the status page. After it is stable we find the cause and write a blameless postmortem with clear actions.

### 91. What is an error budget?

*Depth 2*

**Say:** If our objective is 99.9 percent over 30 days, we may fail for about 43 minutes. That is the budget. While some is left, we ship and take small risks. When it is finished, we stop feature releases and work on reliability. It turns "speed or stability" into a number that both sides accept.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Backend from First Principles](https://www.youtube.com/watch?v=0Rwb4Xmlcwc) by Sriniously and [API Design and Architecture](https://www.youtube.com/watch?v=XvFmUE-36Kc) by Caleb Curry, with corrections and additions.

</div>
