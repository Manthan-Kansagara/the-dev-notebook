---
title: "Errors, configuration, observability and shutdown"
description: "A driver wears a seat belt before any crash. A backend engineer prepares for failure before it happens."
head: [{"tag":"title","content":"Errors, configuration, observability and shutdown | Backend Concepts notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"8. Errors, configuration, observability and shutdown","order":8}
---

<nav class="doc-tabs" aria-label="Backend Concepts documents" data-pagefind-ignore><a href="/backend-concepts/handbook/" aria-current="true">Handbook</a><a href="/backend-concepts/interview/">Interview</a><a href="/backend-concepts/visual/">Visual guide</a><a href="/backend-concepts/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python, SQL and Go examples</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Backend_Concepts_Learning_Handbook.pdf">Handbook PDF</a></p>

## 8.1 The fault-tolerant mindset

:::tip[In simple words]
A driver wears a seat belt before any crash. A backend engineer prepares for failure before it happens.
:::

:::note[Technical definition]
A **fault-tolerant** system expects errors, **detects** them, **fixes or contains** them, and keeps doing its main job.
:::

The question is not whether errors will happen, but how you handle them.

| Error type | What happens | Typical answer |
|---|---|---|
| **Logic** | Runs without crashing, gives wrong results | Tests, business rules checked in code |
| **Database** | Connection, constraint, query or deadlock error | See 8.2 |
| **External service** | Network, authentication, rate limit or outage | Timeout, retry, fallback |
| **Input validation** | Data breaks a format, range or required-field rule | 400 at the entry point (see chapter 3) |
| **Configuration** | A setting is missing or wrong | Check at startup and refuse to start |

**Logic errors** are called the most dangerous, because they can stay hidden for weeks. The video's example is a discount applied twice, giving a negative shipping cost: nothing crashes, but every order loses money. They come from misread requirements, wrong algorithms and missed edge cases, and hurt most around payments and security.

**Validation errors** are the easiest to handle, because you already know the rules of your own data.

## 8.2 Database errors

:::tip[In simple words]
The storeroom door is jammed, the clerk rejects your form, your question makes no sense, or two people block each other in a corridor.
:::

:::note[Technical definition]
Database errors fall into four groups: **connection** errors, **constraint violations**, **query** errors and **deadlocks**.
:::

| Kind | Cause | What to do |
|---|---|---|
| Connection | Network down, server overloaded, or **connection pool** empty | Return 503, retry briefly, fix pool size (chapter 9) |
| Constraint | Duplicate email (unique), order for an unknown customer (foreign key) | Turn it into a clear message |
| Query | Malformed SQL, missing table, or a query so slow it times out | Integration tests, query timeout |
| Deadlock | Transactions wait for each other in a circle | Retry the whole transaction; lock rows in the same order everywhere |

Validation prevents many violations, but not all: only the database knows whether an email is **already taken**.

:::caution[Good to know]{icon="add-document"}
Test the error **code**, not the message text. In PostgreSQL: unique violation `23505`, foreign key violation `23503`, deadlock `40P01`, undefined table `42P01`, too many connections `53300`.
:::

## 8.3 External service errors, retries and backoff

:::tip[In simple words]
A shop says "one question at a time". If you keep shouting, they stop serving you. Wait, and wait longer each time you are refused.
:::

:::note[Technical definition]
**Rate limiting** caps requests per time window; over the limit you get **429 Too Many Requests**. **Exponential backoff** retries after a delay that **doubles** each time.
:::

Payment, email, storage, Redis and auth providers are points of failure you do not control.

| Failure | Response |
|---|---|
| **Network**: timeout, DNS failure, partition | Set a timeout on every outgoing call |
| **Authentication**: bad credentials, expired token, missing permission | 401 = I do not know you; 403 = I know you, but no |
| **Rate limit**: 429 | Backoff: 1 minute, 2 minutes, 4 minutes; obey `Retry-After` |
| **Outage** | Fallback: second Redis node, in-memory cache, or switch the feature off |

A managed provider such as Clerk or Auth0 does not make you secure by itself. Your own code can still leak user data, for example into logs.

:::caution[Good to know]{icon="add-document"}
Four rules make retries safe. **Cap** the delay and the number of tries. Add **jitter** (randomness), so thousands of clients do not retry together. Retry only **idempotent** calls, or you may charge a card twice. After many failures, let a **circuit breaker** stop the calls for a while and use the fallback.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 8.3 External service errors, retries and backoff" style="--w:274px"><svg id="d7d6cca7f9c91" width="100%" xmlns="http://www.w3.org/2000/svg" class="statediagram" style="max-width: 274.078125px;" viewBox="0 0 274.078125 333" role="graphics-document document" aria-roledescription="stateDiagram"><style>#d7d6cca7f9c91{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d7d6cca7f9c91 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d7d6cca7f9c91 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d7d6cca7f9c91 .error-icon{fill:var(--d-fill-3);}#d7d6cca7f9c91 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d7d6cca7f9c91 .edge-thickness-normal{stroke-width:1px;}#d7d6cca7f9c91 .edge-thickness-thick{stroke-width:3.5px;}#d7d6cca7f9c91 .edge-pattern-solid{stroke-dasharray:0;}#d7d6cca7f9c91 .edge-thickness-invisible{stroke-width:0;fill:none;}#d7d6cca7f9c91 .edge-pattern-dashed{stroke-dasharray:3;}#d7d6cca7f9c91 .edge-pattern-dotted{stroke-dasharray:2;}#d7d6cca7f9c91 .marker{fill:var(--d-line);stroke:var(--d-line);}#d7d6cca7f9c91 .marker.cross{stroke:var(--d-line);}#d7d6cca7f9c91 svg{font-family:Inter Variable;font-size:14px;}#d7d6cca7f9c91 p{margin:0;}#d7d6cca7f9c91 defs [id$="-barbEnd"]{fill:var(--d-line);stroke:var(--d-line);}#d7d6cca7f9c91 g.stateGroup text{fill:var(--d-border);stroke:none;font-size:10px;}#d7d6cca7f9c91 g.stateGroup text{fill:var(--d-text);stroke:none;font-size:10px;}#d7d6cca7f9c91 g.stateGroup .state-title{font-weight:bolder;fill:var(--d-text);}#d7d6cca7f9c91 g.stateGroup rect{fill:var(--d-fill);stroke:var(--d-border);}#d7d6cca7f9c91 g.stateGroup line{stroke:var(--d-line);stroke-width:1;}#d7d6cca7f9c91 .transition{stroke:var(--d-line);stroke-width:1;fill:none;}#d7d6cca7f9c91 .stateGroup .composit{fill:#f4f4f4;border-bottom:1px;}#d7d6cca7f9c91 .stateGroup .alt-composit{fill:#e0e0e0;border-bottom:1px;}#d7d6cca7f9c91 .state-note{stroke:var(--d-border);fill:var(--d-fill-2);}#d7d6cca7f9c91 .state-note text{fill:var(--d-text);stroke:none;font-size:10px;}#d7d6cca7f9c91 .stateLabel .box{stroke:none;stroke-width:0;fill:var(--d-fill);opacity:0.5;}#d7d6cca7f9c91 .edgeLabel .label rect{fill:var(--d-fill);opacity:0.5;}#d7d6cca7f9c91 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d7d6cca7f9c91 .edgeLabel p{background-color:var(--d-fill-3);}#d7d6cca7f9c91 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d7d6cca7f9c91 .edgeLabel .label text{fill:var(--d-text);}#d7d6cca7f9c91 .label div .edgeLabel{color:var(--d-text);}#d7d6cca7f9c91 .stateLabel text{fill:var(--d-text);font-size:10px;font-weight:bold;}#d7d6cca7f9c91 .node circle.state-start{fill:var(--d-line);stroke:var(--d-line);}#d7d6cca7f9c91 .node .fork-join{fill:var(--d-line);stroke:var(--d-line);}#d7d6cca7f9c91 .node circle.state-end{fill:var(--d-border);stroke:#f4f4f4;stroke-width:1.5;}#d7d6cca7f9c91 .end-state-inner{fill:#f4f4f4;stroke-width:1.5;}#d7d6cca7f9c91 .node rect{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d7d6cca7f9c91 .node polygon{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d7d6cca7f9c91 [id$="-barbEnd"]{fill:var(--d-line);}#d7d6cca7f9c91 .statediagram-cluster rect{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d7d6cca7f9c91 .cluster-label,#d7d6cca7f9c91 .nodeLabel{color:var(--d-text);}#d7d6cca7f9c91 .statediagram-cluster rect.outer{rx:5px;ry:5px;}#d7d6cca7f9c91 .statediagram-state .divider{stroke:var(--d-border);}#d7d6cca7f9c91 .statediagram-state .title-state{rx:5px;ry:5px;}#d7d6cca7f9c91 .statediagram-cluster.statediagram-cluster .inner{fill:#f4f4f4;}#d7d6cca7f9c91 .statediagram-cluster.statediagram-cluster-alt .inner{fill:var(--d-fill-3);}#d7d6cca7f9c91 .statediagram-cluster .inner{rx:0;ry:0;}#d7d6cca7f9c91 .statediagram-state rect.basic{rx:5px;ry:5px;}#d7d6cca7f9c91 .statediagram-state rect.divider{stroke-dasharray:10,10;fill:var(--d-fill-3);}#d7d6cca7f9c91 .note-edge{stroke-dasharray:5;}#d7d6cca7f9c91 .statediagram-note rect{fill:var(--d-fill-2);stroke:var(--d-border);stroke-width:1px;rx:0;ry:0;}#d7d6cca7f9c91 .statediagram-note rect{fill:var(--d-fill-2);stroke:var(--d-border);stroke-width:1px;rx:0;ry:0;}#d7d6cca7f9c91 .statediagram-note text{fill:var(--d-text);}#d7d6cca7f9c91 .statediagram-note .nodeLabel{color:var(--d-text);}#d7d6cca7f9c91 .statediagram .edgeLabel{color:red;}#d7d6cca7f9c91 [id$="-dependencyStart"],#d7d6cca7f9c91 [id$="-dependencyEnd"]{fill:var(--d-line);stroke:var(--d-line);stroke-width:1;}#d7d6cca7f9c91 .statediagramTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d7d6cca7f9c91 [data-look="neo"].statediagram-cluster rect{fill:var(--d-fill);stroke:url(#d7d6cca7f9c91-gradient);stroke-width:1;}#d7d6cca7f9c91 [data-look="neo"].statediagram-cluster rect.outer{rx:5px;ry:5px;filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7d6cca7f9c91 .node .neo-node{stroke:var(--d-border);}#d7d6cca7f9c91 [data-look="neo"].node rect,#d7d6cca7f9c91 [data-look="neo"].cluster rect,#d7d6cca7f9c91 [data-look="neo"].node polygon{stroke:url(#d7d6cca7f9c91-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7d6cca7f9c91 [data-look="neo"].swimlane.cluster rect{filter:none;}#d7d6cca7f9c91 [data-look="neo"].node path{stroke:url(#d7d6cca7f9c91-gradient);stroke-width:1px;}#d7d6cca7f9c91 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7d6cca7f9c91 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d7d6cca7f9c91 [data-look="neo"].node circle{stroke:url(#d7d6cca7f9c91-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7d6cca7f9c91 [data-look="neo"].node circle .state-start{fill:#000000;}#d7d6cca7f9c91 [data-look="neo"].icon-shape .icon{fill:url(#d7d6cca7f9c91-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7d6cca7f9c91 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d7d6cca7f9c91-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7d6cca7f9c91 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><defs><marker id="d7d6cca7f9c91_stateDiagram-barbEnd" refX="19" refY="7" markerWidth="20" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M 19,7 L9,13 L14,7 L9,1 Z"></path></marker></defs><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M150.387,22L150.387,26.167C150.387,30.333,150.387,38.667,150.387,47C150.387,55.333,150.387,63.667,150.387,67.833L150.387,72" id="d7d6cca7f9c91-edge0" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge0" data-points="W3sieCI6MTUwLjM4NjcxODc1LCJ5IjoyMn0seyJ4IjoxNTAuMzg2NzE4NzUsInkiOjQ3fSx7IngiOjE1MC4zODY3MTg3NSwieSI6NzJ9XQ==" data-look="classic" marker-end="url(#d7d6cca7f9c91_stateDiagram-barbEnd)"></path><path d="M132.037,109L126.168,114.917C120.299,120.833,108.562,132.667,102.693,144.5C96.824,156.333,96.824,168.167,96.824,174.083L96.824,180" id="d7d6cca7f9c91-edge1" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge1" data-points="W3sieCI6MTMyLjAzNjYwMzAwOTI1OTI3LCJ5IjoxMDl9LHsieCI6OTYuODI0MjE4NzUsInkiOjE0NC41fSx7IngiOjk2LjgyNDIxODc1LCJ5IjoxODB9XQ==" data-look="classic" marker-end="url(#d7d6cca7f9c91_stateDiagram-barbEnd)"></path><path d="M81.224,217L76.235,222.917C71.246,228.833,61.267,240.667,66.257,252.5C71.246,264.333,91.203,276.167,101.181,282.083L111.159,288" id="d7d6cca7f9c91-edge2" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge2" data-points="W3sieCI6ODEuMjI0MjExNTE2MjAzNzEsInkiOjIxN30seyJ4Ijo1MS4yODkwNjI1LCJ5IjoyNTIuNX0seyJ4IjoxMTEuMTU5MzYwNTMyNDA3NCwieSI6Mjg4fV0=" data-look="classic" marker-end="url(#d7d6cca7f9c91_stateDiagram-barbEnd)"></path><path d="M168.894,288L177.381,282.083C185.867,276.167,202.84,264.333,211.326,249.417C219.813,234.5,219.813,216.5,219.813,198.5C219.813,180.5,219.813,162.5,212.206,147.583C204.599,132.667,189.385,120.833,181.778,114.917L174.171,109" id="d7d6cca7f9c91-edge3" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge3" data-points="W3sieCI6MTY4Ljg5NDI0MTg5ODE0ODE1LCJ5IjoyODh9LHsieCI6MjE5LjgxMjUsInkiOjI1Mi41fSx7IngiOjIxOS44MTI1LCJ5IjoxOTguNX0seyJ4IjoyMTkuODEyNSwieSI6MTQ0LjV9LHsieCI6MTc0LjE3MTQ3NzE0MTIwMzcsInkiOjEwOX1d" data-look="classic" marker-end="url(#d7d6cca7f9c91_stateDiagram-barbEnd)"></path><path d="M142.359,288L142.359,282.083C142.359,276.167,142.359,264.333,137.37,252.5C132.381,240.667,122.403,228.833,117.413,222.917L112.424,217" id="d7d6cca7f9c91-edge4" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge4" data-points="W3sieCI6MTQyLjM1OTM3NSwieSI6Mjg4fSx7IngiOjE0Mi4zNTkzNzUsInkiOjI1Mi41fSx7IngiOjExMi40MjQyMjU5ODM3OTYyOSwieSI6MjE3fV0=" data-look="classic" marker-end="url(#d7d6cca7f9c91_stateDiagram-barbEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="edge0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(96.82421875, 144.5)"><g class="label" data-id="edge1" transform="translate(-44.2421875, -10.5)"><foreignObject width="88.484375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>many failures</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(51.2890625, 252.5)"><g class="label" data-id="edge2" transform="translate(-43.2890625, -10.5)"><foreignObject width="86.578125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>after a pause</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(219.8125, 198.5)"><g class="label" data-id="edge3" transform="translate(-46.265625, -10.5)"><foreignObject width="92.53125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>trial succeeds</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(142.359375, 252.5)"><g class="label" data-id="edge4" transform="translate(-27.78125, -10.5)"><foreignObject width="55.5625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>trial fails</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d7d6cca7f9c91-state-root_start-0" data-look="classic" transform="translate(150.38671875, 15)"><circle class="state-start" r="7" width="14" height="14"></circle></g><g class="node  statediagram-state" id="d7d6cca7f9c91-state-Closed-3" data-look="classic" transform="translate(150.38671875, 90.5)"><rect class="basic label-container" style="" rx="5" ry="5" x="-31.0703125" y="-18.5" width="62.140625" height="37"></rect><g class="label" style="" transform="translate(-23.0703125, -10.5)"><rect></rect><foreignObject width="46.140625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Closed</p></span></div></foreignObject></g></g><g class="node  statediagram-state" id="d7d6cca7f9c91-state-Open-4" data-look="classic" transform="translate(96.82421875, 198.5)"><rect class="basic label-container" style="" rx="5" ry="5" x="-25.859375" y="-18.5" width="51.71875" height="37"></rect><g class="label" style="" transform="translate(-17.859375, -10.5)"><rect></rect><foreignObject width="35.71875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Open</p></span></div></foreignObject></g></g><g class="node  statediagram-state" id="d7d6cca7f9c91-state-HalfOpen-4" data-look="classic" transform="translate(142.359375, 306.5)"><rect class="basic label-container" style="" rx="5" ry="5" x="-39.28125" y="-18.5" width="78.5625" height="37"></rect><g class="label" style="" transform="translate(-31.28125, -10.5)"><rect></rect><foreignObject width="62.5625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>HalfOpen</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d7d6cca7f9c91-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d7d6cca7f9c91-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d7d6cca7f9c91-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

## 8.4 Detecting errors early

:::tip[In simple words]
Visit the doctor for a check-up, not only when you collapse.
:::

:::note[Technical definition]
**Proactive detection** finds faults before they spread, using health checks, core functionality checks and monitoring.
:::

| Check | What it proves |
|---|---|
| `/health` endpoint | The process is running. The **status code** matters, not the body |
| Database | It connects, and a representative query returns the right data in normal time. 500 ms becoming 5 s is a warning |
| External services | Test payment, email to an internal address, test token against the auth provider |
| Core functionality | Config is loaded, required caches are filled, internal data is consistent |

A 200 from `/health` only says the server is **running**, not that it is **doing its job**.

:::caution[Good to know]{icon="add-document"}
Use the provider's sandbox for test payments. Kubernetes splits health into **liveness** (restart me) and **readiness** (send me traffic). Keep the database check out of liveness, or one slow database restarts every server.
:::

## 8.5 Responding and recovering

:::tip[In simple words]
A flat tyre: change it and drive on. A broken engine: stop safely and call a taxi, so the passengers still arrive.
:::

:::note[Technical definition]
**Recoverable** errors can succeed if retried. **Non-recoverable** errors must be **contained**, and the system must **degrade gracefully**.
:::

| | Recoverable | Non-recoverable |
|---|---|---|
| Example | Email send fails, pool is briefly empty | A dependency is down for hours |
| Action | Retry with backoff | Cached data, fewer features, a backup path |

**Trap:** immediate, unlimited retries add load to a system that is already stressed. This loop is called a **retry storm**.

| Recovery | How |
|---|---|
| **Automatic** | Restart the process, clear a corrupt cache, switch to a backup. Test it: a bad automatic fix makes things worse |
| **Manual** | Written and practised steps (a **runbook**), so anybody can act under stress |
| **Data** | Restore the last backup, then replay the transaction logs. Code can be redeployed; user data cannot be recreated |

**Propagation control.** Do not handle every error where it occurs. Catch the low-level error, **wrap** it with context, and pass it up to a layer that knows more. In Python, `raise BookCreationError(...) from err` keeps the original cause.

**Error boundaries.** Stop a failure from crossing services: run separate processes, set timeouts at the boundary, and put a message queue between services. If the email service is down, orders continue and the jobs wait (queues: chapter 7).

## 8.6 The global error handler

:::tip[In simple words]
Every complaint goes to one help desk, which knows how to answer each kind.
:::

:::note[Technical definition]
One piece of **middleware** receives errors from **every layer**, checks the error **type**, and returns one consistent response. It is the final safety net.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 8.6 The global error handler" style="--w:736px"><svg id="d6b748238d124" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 735.640625px;" viewBox="0 0 735.640625 269" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d6b748238d124{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d6b748238d124 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d6b748238d124 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d6b748238d124 .error-icon{fill:var(--d-fill-3);}#d6b748238d124 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d6b748238d124 .edge-thickness-normal{stroke-width:1px;}#d6b748238d124 .edge-thickness-thick{stroke-width:3.5px;}#d6b748238d124 .edge-pattern-solid{stroke-dasharray:0;}#d6b748238d124 .edge-thickness-invisible{stroke-width:0;fill:none;}#d6b748238d124 .edge-pattern-dashed{stroke-dasharray:3;}#d6b748238d124 .edge-pattern-dotted{stroke-dasharray:2;}#d6b748238d124 .marker{fill:var(--d-line);stroke:var(--d-line);}#d6b748238d124 .marker.cross{stroke:var(--d-line);}#d6b748238d124 svg{font-family:Inter Variable;font-size:14px;}#d6b748238d124 p{margin:0;}#d6b748238d124 .label{font-family:Inter Variable;color:var(--d-text);}#d6b748238d124 .cluster-label text{fill:var(--d-text);}#d6b748238d124 .cluster-label span{color:var(--d-text);}#d6b748238d124 .cluster-label span p{background-color:transparent;}#d6b748238d124 .label text,#d6b748238d124 span{fill:var(--d-text);color:var(--d-text);}#d6b748238d124 .node rect,#d6b748238d124 .node circle,#d6b748238d124 .node ellipse,#d6b748238d124 .node polygon,#d6b748238d124 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d6b748238d124 .rough-node .label text,#d6b748238d124 .node .label text,#d6b748238d124 .image-shape .label,#d6b748238d124 .icon-shape .label{text-anchor:middle;}#d6b748238d124 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d6b748238d124 .rough-node .label,#d6b748238d124 .node .label,#d6b748238d124 .image-shape .label,#d6b748238d124 .icon-shape .label{text-align:center;}#d6b748238d124 .node.clickable{cursor:pointer;}#d6b748238d124 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d6b748238d124 .arrowheadPath{fill:#0b0b0b;}#d6b748238d124 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d6b748238d124 .flowchart-link{stroke:var(--d-line);fill:none;}#d6b748238d124 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d6b748238d124 .edgeLabel p{background-color:var(--d-fill-3);}#d6b748238d124 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d6b748238d124 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d6b748238d124 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d6b748238d124 .cluster text{fill:var(--d-text);}#d6b748238d124 .cluster span{color:var(--d-text);}#d6b748238d124 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d6b748238d124 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d6b748238d124 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d6b748238d124 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d6b748238d124 rect.text{fill:none;stroke-width:0;}#d6b748238d124 .icon-shape,#d6b748238d124 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d6b748238d124 .icon-shape p,#d6b748238d124 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d6b748238d124 .icon-shape .label rect,#d6b748238d124 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d6b748238d124 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d6b748238d124 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d6b748238d124 .node .neo-node{stroke:var(--d-border);}#d6b748238d124 [data-look="neo"].node rect,#d6b748238d124 [data-look="neo"].cluster rect,#d6b748238d124 [data-look="neo"].node polygon{stroke:url(#d6b748238d124-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6b748238d124 [data-look="neo"].swimlane.cluster rect{filter:none;}#d6b748238d124 [data-look="neo"].node path{stroke:url(#d6b748238d124-gradient);stroke-width:1px;}#d6b748238d124 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6b748238d124 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d6b748238d124 [data-look="neo"].node circle{stroke:url(#d6b748238d124-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6b748238d124 [data-look="neo"].node circle .state-start{fill:#000000;}#d6b748238d124 [data-look="neo"].icon-shape .icon{fill:url(#d6b748238d124-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6b748238d124 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d6b748238d124-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6b748238d124 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d6b748238d124_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d6b748238d124_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d6b748238d124_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d6b748238d124_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d6b748238d124_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6b748238d124_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6b748238d124_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6b748238d124_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6b748238d124_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d6b748238d124_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d6b748238d124_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d6b748238d124_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M235.984,33.5L241.529,33.5C247.073,33.5,258.161,33.5,278.283,45.656C298.405,57.813,327.561,82.125,342.138,94.282L356.716,106.438" id="d6b748238d124-L_H_G_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_H_G_0" data-points="W3sieCI6MjM1Ljk4NDM3NSwieSI6MzMuNX0seyJ4IjoyNjkuMjUsInkiOjMzLjV9LHsieCI6MzU5Ljc4ODA5NTYwNjQzNTY2LCJ5IjoxMDl9XQ==" data-look="classic" marker-end="url(#d6b748238d124_flowchart-v2-pointEnd)"></path><path d="M227.93,134.5L234.816,134.5C241.703,134.5,255.477,134.5,265.863,134.5C276.25,134.5,283.25,134.5,286.75,134.5L290.25,134.5" id="d6b748238d124-L_S_G_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S_G_0" data-points="W3sieCI6MjI3LjkyOTY4NzUsInkiOjEzNC41fSx7IngiOjI2OS4yNSwieSI6MTM0LjV9LHsieCI6Mjk0LjI1LCJ5IjoxMzQuNX1d" data-look="classic" marker-end="url(#d6b748238d124_flowchart-v2-pointEnd)"></path><path d="M244.25,235.5L248.417,235.5C252.583,235.5,260.917,235.5,279.661,223.344C298.405,211.187,327.561,186.875,342.138,174.718L356.716,162.562" id="d6b748238d124-L_R_G_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_R_G_0" data-points="W3sieCI6MjQ0LjI1LCJ5IjoyMzUuNX0seyJ4IjoyNjkuMjUsInkiOjIzNS41fSx7IngiOjM1OS43ODgwOTU2MDY0MzU2NiwieSI6MTYwfV0=" data-look="classic" marker-end="url(#d6b748238d124_flowchart-v2-pointEnd)"></path><path d="M451.525,109L461.519,104.833C471.512,100.667,491.498,92.333,504.991,88.167C518.484,84,525.484,84,528.984,84L532.484,84" id="d6b748238d124-L_G_U_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_G_U_0" data-points="W3sieCI6NDUxLjUyNTM3MTI4NzEyODczLCJ5IjoxMDl9LHsieCI6NTExLjQ4NDM3NSwieSI6ODR9LHsieCI6NTM2LjQ4NDM3NSwieSI6ODR9XQ==" data-look="classic" marker-end="url(#d6b748238d124_flowchart-v2-pointEnd)"></path><path d="M451.525,160L461.519,164.167C471.512,168.333,491.498,176.667,508.164,180.833C524.831,185,538.177,185,544.85,185L551.523,185" id="d6b748238d124-L_G_L_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_G_L_0" data-points="W3sieCI6NDUxLjUyNTM3MTI4NzEyODczLCJ5IjoxNjB9LHsieCI6NTExLjQ4NDM3NSwieSI6MTg1fSx7IngiOjU1NS41MjM0Mzc1LCJ5IjoxODV9XQ==" data-look="classic" marker-end="url(#d6b748238d124_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_H_G_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_S_G_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_R_G_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_G_U_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_G_L_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d6b748238d124-flowchart-H-0" data-look="classic" transform="translate(126.125, 33.5)"><rect class="basic label-container" style="" x="-109.859375" y="-25.5" width="219.71875" height="51"></rect><g class="label" style="" transform="translate(-79.859375, -10.5)"><rect></rect><foreignObject width="159.71875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Handler: validation error</p></span></div></foreignObject></g></g><g class="node default" id="d6b748238d124-flowchart-G-1" data-look="classic" transform="translate(390.3671875, 134.5)"><rect class="basic label-container" style="" x="-96.1171875" y="-25.5" width="192.234375" height="51"></rect><g class="label" style="" transform="translate(-66.1171875, -10.5)"><rect></rect><foreignObject width="132.234375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Global error handler</p></span></div></foreignObject></g></g><g class="node default" id="d6b748238d124-flowchart-S-2" data-look="classic" transform="translate(126.125, 134.5)"><rect class="basic label-container" style="" x="-101.8046875" y="-25.5" width="203.609375" height="51"></rect><g class="label" style="" transform="translate(-71.8046875, -10.5)"><rect></rect><foreignObject width="143.609375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Service: internal error</p></span></div></foreignObject></g></g><g class="node default" id="d6b748238d124-flowchart-R-4" data-look="classic" transform="translate(126.125, 235.5)"><rect class="basic label-container" style="" x="-118.125" y="-25.5" width="236.25" height="51"></rect><g class="label" style="" transform="translate(-88.125, -10.5)"><rect></rect><foreignObject width="176.25" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Repository: database error</p></span></div></foreignObject></g></g><g class="node default" id="d6b748238d124-flowchart-U-7" data-look="classic" transform="translate(632.0625, 84)"><rect class="basic label-container" style="" x="-95.578125" y="-25.5" width="191.15625" height="51"></rect><g class="label" style="" transform="translate(-65.578125, -10.5)"><rect></rect><foreignObject width="131.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>User: safe message</p></span></div></foreignObject></g></g><g class="node default" id="d6b748238d124-flowchart-L-9" data-look="classic" transform="translate(632.0625, 185)"><rect class="basic label-container" style="" x="-76.5390625" y="-25.5" width="153.078125" height="51"></rect><g class="label" style="" transform="translate(-46.5390625, -10.5)"><rect></rect><foreignObject width="93.078125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Log: full detail</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d6b748238d124-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d6b748238d124-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d6b748238d124-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

With exceptions (Python, JavaScript) you **throw** and the middleware catches. In Go each layer **returns** the error upwards. Custom error types let the handler tell them apart. (Layers and middleware: chapter 3.)

| Error | Video's status | More precise choice (added) |
|---|---|---|
| Validation failed | 400 | 400 or 422 |
| Unique violation | 400 | **409 Conflict** |
| No rows | 404 | 404 |
| Bad foreign key in the body | 404 | **422** or 400, naming the field |
| Anything unknown | 500 | 500 with a generic message |

This is the heart of `error_handler.py`:

```python
def translate(exc):
    if isinstance(exc, AppError):
        return exc.status, exc.message, exc.fields
    code = getattr(exc, "sqlite_errorname", "")  # the code, not the text
    if code == "SQLITE_CONSTRAINT_UNIQUE":
        return 409, "Book already exists", None
    if code == "SQLITE_CONSTRAINT_FOREIGNKEY":
        return 422, "Unknown author_id", None
    return 500, "Something went wrong", None
```

Without it, every repository method must repeat the same checks, and forgetting one gives the user a 500. With it, the checks are written once, so it is **more robust** and there is **less repeated code**.

:::caution[Good to know]{icon="add-document"}
An empty result is not an error inside PostgreSQL. Some drivers raise "no rows" (`ErrNoRows` in Go); others return nothing, and you raise your own "not found" error. A standard JSON shape for errors is **Problem Details** (RFC 9457).
:::

## 8.7 Safe messages and safe logs

:::tip[In simple words]
If a stranger rings the bell, do not show them the floor plan.
:::

:::note[Technical definition]
Responses must not expose internal details (tables, constraints, indexes), and logs must not hold secrets or personal data.
:::

| Leaky | Safe |
|---|---|
| `violates unique constraint "books_name_key"` | "Book already exists" |
| "No user with this email" or "Wrong password" | "Invalid email or password" for both |
| Log: email, password, API key, card number | Log: user ID and **correlation ID** |

Two different login messages allow **account enumeration**: the attacker first learns which emails exist, then guesses passwords only for those.

:::caution[Good to know]{icon="add-document"}
Keep the status code and response time alike in both login cases, and limit attempts. The OWASP Logging Cheat Sheet also excludes session IDs and connection strings. If you must log personal data, mask or hash it.
:::

Logs often pass through several outside services, and any of them can be breached.

## 8.8 What configuration covers

:::tip[In simple words]
Your app has many knobs: which database, which port, how much to log. Keep them in one organised place, not glued inside the code.
:::

:::note[Technical definition]
**Configuration management** is the systematic way to organise, store, access and maintain **all** settings of a backend, so the same code runs differently in each environment.
:::

Config is more than passwords. A distributed backend needs settings for every integration: how to connect, what to do on failure, how to perform and how to stay secure.

| Type | Examples |
|---|---|
| Application | Port, log level, timeouts, pool size |
| Database | Host, port, user, password, name (together a **connection URL**), query timeout |
| External services | API keys for Stripe, Resend, Clerk |
| **Feature flags** | New checkout on for the US, off for India (an A/B test) |
| Infrastructure | Deployment settings |
| Security | JWT secret, session secret, session timeout |
| Performance | Maximum CPUs of a Go service (`GOMAXPROCS`) |
| Business rules | Maximum order amount |

**Configuration chaos** is the opposite: hard-coded values scattered in the code, so environments differ, secrets leak and problems cannot be reproduced. A frontend mistake usually shows a wrong screen; a backend mistake can expose customer data, process payments wrongly or cause an outage.

**Timeout example.** The server timeout is 60 seconds, but generating an AI image takes 80. The client gets a 504.

:::caution[Good to know]{icon="add-document"}
Strictly, **504** comes from a gateway or proxy in front of the app. Check the timeout at every hop, and move long work to a background job. A flag can also be a **kill switch**; delete old flags after the rollout.
:::

## 8.9 Where configuration lives

:::tip[In simple words]
Notes handed to the program at start, a settings file, a shared dictionary, or a bank vault.
:::

:::note[Technical definition]
Common sources are **environment variables**, **files**, **key-value stores** and **secret managers**. A **hybrid** strategy merges several with a fixed priority.
:::

| Source | Good for | Remember |
|---|---|---|
| Environment variables | Almost everything; `.env` locally, set by the platform when deployed | Never commit `.env` |
| Files | Structured settings | YAML and TOML allow comments, JSON does not |
| Consul, etcd | Shared key-value settings for many servers | Can notify apps of changes |
| Vault, AWS Parameter Store, Azure Key Vault, Google Secret Manager | Secrets for many environments | Encrypted, access controlled; in Parameter Store use the `SecureString` type |

The video's priority is Parameter Store, then `config.yaml`, then environment variables. The order is your choice.

```python
env_vars    = {"port": 8000, "log_level": "debug"}
config_yaml = {"port": 8080, "pool_max": 10}
param_store = {"pool_max": 50}
settings = {**env_vars, **config_yaml, **param_store}  # last one wins
print(settings)
```

```text
{'port': 8080, 'log_level': 'debug', 'pool_max': 50}
```

:::caution[Good to know]{icon="add-document"}
Many tools do the opposite and let environment variables override files. Either works; write the order down.
:::

**Trap:** environment variables are always **strings**, so `"false"` counts as true in a careless `if`.

## 8.10 Environments, secrets and validation

:::tip[In simple words]
Check the list before take-off. If something is missing, stop on the runway, not in mid-air.
:::

:::note[Technical definition]
Load config at startup, check **every** value (mandatory, optional, default, type), and **fail fast** with a clear message.
:::

| Environment | Priority | Pool size in the video |
|---|---|---|
| Development | Productivity, debugging | 10 |
| Test | Automated checks, for example in CI | not given |
| Staging | A copy close to production, at low cost | 2 |
| Production | Reliability, security, performance | 50 |

:::caution[Good to know]{icon="add-document"}
A staging pool of 2 cannot show problems that appear at 50, so load-test with production-like values before a big release.
:::

Validation is the video's single most important config point. If a teammate forgets `OPENAI_API_KEY` in production, a startup check makes the **deployment** fail while the old version keeps serving. Without it, the first **user** of that feature gets a 500. Use Zod in TypeScript, `go-playground/validator` in Go or pydantic-settings in Python, and never print secret values.

**Rules for secrets**

1. Never hard-code them. Read them by name, for example `os.environ["STRIPE_KEY"]`.
2. Use a secret manager that encrypts **at rest** and **in transit**.
3. Give **least privilege**: each role gets only the access its job needs.
4. **Rotate** them, so a leaked value works only for a limited time.

:::caution[Good to know]{icon="add-document"}
During rotation let old and new values both work for a short time. Suddenly replacing a JWT secret logs everybody out. If a secret reached Git, rotate it at once; deleting the line is not enough. Kubernetes Secrets are base64, not encrypted, by default. Any key shipped to a browser is public.
:::

## 8.11 Logs, metrics and traces

:::tip[In simple words]
A diary, a scoreboard and a parcel tracker. Together they tell you what broke, how badly and where.
:::

:::note[Technical definition]
**Logging** records events with context. **Monitoring** watches health in near real time. A system is **observable** when you can work out its internal state from its outputs: **logs, metrics and traces**.
:::

| Pillar | Answers | Example |
|---|---|---|
| **Logs** | What happened? | "create to-do failed: timeout", with user ID and latency |
| **Metrics** | How much, how often? | Error rate, requests per second, open connections |
| **Traces** | Where did the request go? | Handler, service, repository, database |

Monitoring tells you **that** something is wrong; observability helps you find **why**. In monitoring, "real time" usually means a delay of 10 to 15 seconds. Watch performance and **business metrics** too: a sudden drop in successful payments is a technical problem even when the error rate looks normal.

**The debugging path**

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 8.11 Logs, metrics and traces" style="--w:1021px"><svg id="d9e606ac26203" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 1021.34375px;" viewBox="0 0 1021.34375 67" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d9e606ac26203{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d9e606ac26203 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d9e606ac26203 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d9e606ac26203 .error-icon{fill:var(--d-fill-3);}#d9e606ac26203 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d9e606ac26203 .edge-thickness-normal{stroke-width:1px;}#d9e606ac26203 .edge-thickness-thick{stroke-width:3.5px;}#d9e606ac26203 .edge-pattern-solid{stroke-dasharray:0;}#d9e606ac26203 .edge-thickness-invisible{stroke-width:0;fill:none;}#d9e606ac26203 .edge-pattern-dashed{stroke-dasharray:3;}#d9e606ac26203 .edge-pattern-dotted{stroke-dasharray:2;}#d9e606ac26203 .marker{fill:var(--d-line);stroke:var(--d-line);}#d9e606ac26203 .marker.cross{stroke:var(--d-line);}#d9e606ac26203 svg{font-family:Inter Variable;font-size:14px;}#d9e606ac26203 p{margin:0;}#d9e606ac26203 .label{font-family:Inter Variable;color:var(--d-text);}#d9e606ac26203 .cluster-label text{fill:var(--d-text);}#d9e606ac26203 .cluster-label span{color:var(--d-text);}#d9e606ac26203 .cluster-label span p{background-color:transparent;}#d9e606ac26203 .label text,#d9e606ac26203 span{fill:var(--d-text);color:var(--d-text);}#d9e606ac26203 .node rect,#d9e606ac26203 .node circle,#d9e606ac26203 .node ellipse,#d9e606ac26203 .node polygon,#d9e606ac26203 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d9e606ac26203 .rough-node .label text,#d9e606ac26203 .node .label text,#d9e606ac26203 .image-shape .label,#d9e606ac26203 .icon-shape .label{text-anchor:middle;}#d9e606ac26203 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d9e606ac26203 .rough-node .label,#d9e606ac26203 .node .label,#d9e606ac26203 .image-shape .label,#d9e606ac26203 .icon-shape .label{text-align:center;}#d9e606ac26203 .node.clickable{cursor:pointer;}#d9e606ac26203 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d9e606ac26203 .arrowheadPath{fill:#0b0b0b;}#d9e606ac26203 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d9e606ac26203 .flowchart-link{stroke:var(--d-line);fill:none;}#d9e606ac26203 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d9e606ac26203 .edgeLabel p{background-color:var(--d-fill-3);}#d9e606ac26203 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d9e606ac26203 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d9e606ac26203 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d9e606ac26203 .cluster text{fill:var(--d-text);}#d9e606ac26203 .cluster span{color:var(--d-text);}#d9e606ac26203 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d9e606ac26203 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d9e606ac26203 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d9e606ac26203 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d9e606ac26203 rect.text{fill:none;stroke-width:0;}#d9e606ac26203 .icon-shape,#d9e606ac26203 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d9e606ac26203 .icon-shape p,#d9e606ac26203 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d9e606ac26203 .icon-shape .label rect,#d9e606ac26203 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d9e606ac26203 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d9e606ac26203 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d9e606ac26203 .node .neo-node{stroke:var(--d-border);}#d9e606ac26203 [data-look="neo"].node rect,#d9e606ac26203 [data-look="neo"].cluster rect,#d9e606ac26203 [data-look="neo"].node polygon{stroke:url(#d9e606ac26203-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9e606ac26203 [data-look="neo"].swimlane.cluster rect{filter:none;}#d9e606ac26203 [data-look="neo"].node path{stroke:url(#d9e606ac26203-gradient);stroke-width:1px;}#d9e606ac26203 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9e606ac26203 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d9e606ac26203 [data-look="neo"].node circle{stroke:url(#d9e606ac26203-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9e606ac26203 [data-look="neo"].node circle .state-start{fill:#000000;}#d9e606ac26203 [data-look="neo"].icon-shape .icon{fill:url(#d9e606ac26203-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9e606ac26203 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d9e606ac26203-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9e606ac26203 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d9e606ac26203_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d9e606ac26203_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d9e606ac26203_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d9e606ac26203_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d9e606ac26203_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9e606ac26203_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9e606ac26203_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9e606ac26203_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9e606ac26203_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d9e606ac26203_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d9e606ac26203_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d9e606ac26203_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M154.734,33.5L158.901,33.5C163.068,33.5,171.401,33.5,179.068,33.5C186.734,33.5,193.734,33.5,197.234,33.5L200.734,33.5" id="d9e606ac26203-L_A_M_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_M_0" data-points="W3sieCI6MTU0LjczNDM3NSwieSI6MzMuNX0seyJ4IjoxNzkuNzM0Mzc1LCJ5IjozMy41fSx7IngiOjIwNC43MzQzNzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d9e606ac26203_flowchart-v2-pointEnd)"></path><path d="M405.109,33.5L409.276,33.5C413.443,33.5,421.776,33.5,429.443,33.5C437.109,33.5,444.109,33.5,447.609,33.5L451.109,33.5" id="d9e606ac26203-L_M_L_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_M_L_0" data-points="W3sieCI6NDA1LjEwOTM3NSwieSI6MzMuNX0seyJ4Ijo0MzAuMTA5Mzc1LCJ5IjozMy41fSx7IngiOjQ1NS4xMDkzNzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d9e606ac26203_flowchart-v2-pointEnd)"></path><path d="M656.156,33.5L660.323,33.5C664.49,33.5,672.823,33.5,680.49,33.5C688.156,33.5,695.156,33.5,698.656,33.5L702.156,33.5" id="d9e606ac26203-L_L_T_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_L_T_0" data-points="W3sieCI6NjU2LjE1NjI1LCJ5IjozMy41fSx7IngiOjY4MS4xNTYyNSwieSI6MzMuNX0seyJ4Ijo3MDYuMTU2MjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d9e606ac26203_flowchart-v2-pointEnd)"></path><path d="M884.031,33.5L888.198,33.5C892.365,33.5,900.698,33.5,908.365,33.5C916.031,33.5,923.031,33.5,926.531,33.5L930.031,33.5" id="d9e606ac26203-L_T_F_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_T_F_0" data-points="W3sieCI6ODg0LjAzMTI1LCJ5IjozMy41fSx7IngiOjkwOS4wMzEyNSwieSI6MzMuNX0seyJ4Ijo5MzQuMDMxMjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d9e606ac26203_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_M_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_M_L_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_L_T_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_T_F_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d9e606ac26203-flowchart-A-0" data-look="classic" transform="translate(81.3671875, 33.5)"><rect class="basic label-container" style="" x="-73.3671875" y="-25.5" width="146.734375" height="51"></rect><g class="label" style="" transform="translate(-43.3671875, -10.5)"><rect></rect><foreignObject width="86.734375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Alert in Slack</p></span></div></foreignObject></g></g><g class="node default" id="d9e606ac26203-flowchart-M-1" data-look="classic" transform="translate(304.921875, 33.5)"><rect class="basic label-container" style="" x="-100.1875" y="-25.5" width="200.375" height="51"></rect><g class="label" style="" transform="translate(-70.1875, -10.5)"><rect></rect><foreignObject width="140.375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Metrics: error rate up</p></span></div></foreignObject></g></g><g class="node default" id="d9e606ac26203-flowchart-L-2" data-look="classic" transform="translate(555.6328125, 33.5)"><rect class="basic label-container" style="" x="-100.5234375" y="-25.5" width="201.046875" height="51"></rect><g class="label" style="" transform="translate(-70.5234375, -10.5)"><rect></rect><foreignObject width="141.046875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Logs: which requests</p></span></div></foreignObject></g></g><g class="node default" id="d9e606ac26203-flowchart-T-3" data-look="classic" transform="translate(795.09375, 33.5)"><rect class="basic label-container" style="" x="-88.9375" y="-25.5" width="177.875" height="51"></rect><g class="label" style="" transform="translate(-58.9375, -10.5)"><rect></rect><foreignObject width="117.875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Trace: failing step</p></span></div></foreignObject></g></g><g class="node default" id="d9e606ac26203-flowchart-F-4" data-look="classic" transform="translate(973.6875, 33.5)"><rect class="basic label-container" style="" x="-39.65625" y="-25.5" width="79.3125" height="51"></rect><g class="label" style="" transform="translate(-9.65625, -10.5)"><rect></rect><foreignObject width="19.3125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Fix</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d9e606ac26203-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d9e606ac26203-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d9e606ac26203-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

:::caution[Good to know]{icon="add-document"}
Metric types are **counter** (only goes up), **gauge** (up and down) and **histogram** (values in ranges). Google's four golden signals are latency, traffic, errors and saturation. The video alerts at an 80% error rate; real teams alert at a few percent, and only when a person must act, to avoid **alert fatigue**.
:::

**Trap:** not every status above 200 is a failure. 201 and 204 are successes, 3xx are redirects, 4xx are client errors and 5xx are server errors.

## 8.12 Logging in practice

:::tip[In simple words]
A handwritten note is easy for you. A filled-in form is easy for a computer to search.
:::

:::note[Technical definition]
A **log level** is the severity of an entry; the configured minimum drops everything below it. **Structured logs** store each event as named fields, usually JSON.
:::

| Level | Use it for |
|---|---|
| **debug** | Detail for development; usually off in production |
| **info** | Normal and business events |
| **warn** | Not a success, but not our failure, such as a wrong password |
| **error** | An operation failed |
| **fatal** | The app cannot continue and exits |

| | Development | Production |
|---|---|---|
| Level | debug | info |
| Format | Coloured console text | JSON |
| Reader | A person | A tool such as ELK or Loki |

Create the logger at startup and choose its level and format from configuration.

```json
{"level": "error", "msg": "payment failed", "request_id": "a1f9",
 "user_id": 42, "status": 502, "duration_ms": 3010}
```

## 8.13 Instrumentation and tools

:::tip[In simple words]
Fit sensors into the machine so it can report what it is doing.
:::

:::note[Technical definition]
**Instrumentation** adds measurement to code. **OpenTelemetry** is the open standard for it: instrument once, then send the data to any tool.
:::

1. A middleware starts a **transaction** and adds request ID, user ID, route and environment.
2. It stores the transaction in the **request context**, so later layers add to the same trace.
3. The service times the function, adds attributes, logs at the right level and records errors on the trace.

:::caution[Good to know]{icon="add-document"}
One timed step is a **span**. All spans of a request share a **trace ID**. A log line links to its trace only if it carries that ID.
:::

In the video's New Relic demo, calls without a token show up as an error rate, then as 401 logs, then as a trace.

| Job | Open source | Managed |
|---|---|---|
| Logs | Loki or ELK | New Relic, Datadog |
| Metrics | Prometheus | New Relic, Datadog |
| Traces | Jaeger | New Relic, Datadog |
| Dashboards, alerts | Grafana | New Relic, Datadog |

Open source needs people to run it; managed costs money but starts quickly. Observability is a **spectrum** and a shared job: developers instrument the code, DevOps runs collection and alerts.

:::caution[Good to know]{icon="add-document"}
Promtail, Loki's old agent, reached end of life in March 2026; use Grafana Alloy. Use Jaeger v2, because v1 ended in December 2025.
:::

## 8.14 Graceful shutdown: signals

:::tip[In simple words]
At closing time a restaurant stops letting people in, lets the diners finish, tidies up and locks the door.
:::

:::note[Technical definition]
**Graceful shutdown** means a process stops taking new work, finishes work in progress, releases its resources, and only then exits.
:::

Every deployment stops an old server. If it dies in the middle of a payment, the customer may lose the order or pay twice. A process **starts, runs and stops**, and the operating system asks it to stop with a **signal**: a small numbered message that runs the **handler** you registered.

| Signal | Sent by | Can you catch it? |
|---|---|---|
| **SIGTERM** (15) | Kubernetes, systemd, Docker | Yes: polite request |
| **SIGINT** (2) | Ctrl + C; PM2 by default | Yes: treat it like SIGTERM |
| **SIGKILL** (9) | The platform, when you are too slow | **No**: no cleanup at all |

:::caution[Good to know]{icon="add-document"}
Exit code is 128 + signal number: **143** is SIGTERM, **137** is SIGKILL (too slow, or out of memory).
:::

## 8.15 Graceful shutdown: drain and clean up

:::tip[In simple words]
Socks, then shoes. Taking them off, shoes come first.
:::

:::note[Technical definition]
**Connection draining** refuses new requests and lets **in-flight** ones finish within a **timeout**. **Cleanup** then releases resources in the **reverse order** of opening.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 8.15 Graceful shutdown: drain and clean up" style="--w:490px"><svg id="d37a8c1244a59" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 490.484375px;" viewBox="0 0 490.484375 614" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d37a8c1244a59{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d37a8c1244a59 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d37a8c1244a59 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d37a8c1244a59 .error-icon{fill:var(--d-fill-3);}#d37a8c1244a59 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d37a8c1244a59 .edge-thickness-normal{stroke-width:1px;}#d37a8c1244a59 .edge-thickness-thick{stroke-width:3.5px;}#d37a8c1244a59 .edge-pattern-solid{stroke-dasharray:0;}#d37a8c1244a59 .edge-thickness-invisible{stroke-width:0;fill:none;}#d37a8c1244a59 .edge-pattern-dashed{stroke-dasharray:3;}#d37a8c1244a59 .edge-pattern-dotted{stroke-dasharray:2;}#d37a8c1244a59 .marker{fill:var(--d-line);stroke:var(--d-line);}#d37a8c1244a59 .marker.cross{stroke:var(--d-line);}#d37a8c1244a59 svg{font-family:Inter Variable;font-size:14px;}#d37a8c1244a59 p{margin:0;}#d37a8c1244a59 .label{font-family:Inter Variable;color:var(--d-text);}#d37a8c1244a59 .cluster-label text{fill:var(--d-text);}#d37a8c1244a59 .cluster-label span{color:var(--d-text);}#d37a8c1244a59 .cluster-label span p{background-color:transparent;}#d37a8c1244a59 .label text,#d37a8c1244a59 span{fill:var(--d-text);color:var(--d-text);}#d37a8c1244a59 .node rect,#d37a8c1244a59 .node circle,#d37a8c1244a59 .node ellipse,#d37a8c1244a59 .node polygon,#d37a8c1244a59 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d37a8c1244a59 .rough-node .label text,#d37a8c1244a59 .node .label text,#d37a8c1244a59 .image-shape .label,#d37a8c1244a59 .icon-shape .label{text-anchor:middle;}#d37a8c1244a59 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d37a8c1244a59 .rough-node .label,#d37a8c1244a59 .node .label,#d37a8c1244a59 .image-shape .label,#d37a8c1244a59 .icon-shape .label{text-align:center;}#d37a8c1244a59 .node.clickable{cursor:pointer;}#d37a8c1244a59 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d37a8c1244a59 .arrowheadPath{fill:#0b0b0b;}#d37a8c1244a59 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d37a8c1244a59 .flowchart-link{stroke:var(--d-line);fill:none;}#d37a8c1244a59 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d37a8c1244a59 .edgeLabel p{background-color:var(--d-fill-3);}#d37a8c1244a59 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d37a8c1244a59 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d37a8c1244a59 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d37a8c1244a59 .cluster text{fill:var(--d-text);}#d37a8c1244a59 .cluster span{color:var(--d-text);}#d37a8c1244a59 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d37a8c1244a59 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d37a8c1244a59 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d37a8c1244a59 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d37a8c1244a59 rect.text{fill:none;stroke-width:0;}#d37a8c1244a59 .icon-shape,#d37a8c1244a59 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d37a8c1244a59 .icon-shape p,#d37a8c1244a59 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d37a8c1244a59 .icon-shape .label rect,#d37a8c1244a59 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d37a8c1244a59 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d37a8c1244a59 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d37a8c1244a59 .node .neo-node{stroke:var(--d-border);}#d37a8c1244a59 [data-look="neo"].node rect,#d37a8c1244a59 [data-look="neo"].cluster rect,#d37a8c1244a59 [data-look="neo"].node polygon{stroke:url(#d37a8c1244a59-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d37a8c1244a59 [data-look="neo"].swimlane.cluster rect{filter:none;}#d37a8c1244a59 [data-look="neo"].node path{stroke:url(#d37a8c1244a59-gradient);stroke-width:1px;}#d37a8c1244a59 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d37a8c1244a59 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d37a8c1244a59 [data-look="neo"].node circle{stroke:url(#d37a8c1244a59-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d37a8c1244a59 [data-look="neo"].node circle .state-start{fill:#000000;}#d37a8c1244a59 [data-look="neo"].icon-shape .icon{fill:url(#d37a8c1244a59-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d37a8c1244a59 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d37a8c1244a59-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d37a8c1244a59 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d37a8c1244a59_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d37a8c1244a59_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d37a8c1244a59_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d37a8c1244a59_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d37a8c1244a59_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d37a8c1244a59_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d37a8c1244a59_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d37a8c1244a59_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d37a8c1244a59_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d37a8c1244a59_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d37a8c1244a59_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d37a8c1244a59_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M254.75,59L254.75,63.167C254.75,67.333,254.75,75.667,254.75,83.333C254.75,91,254.75,98,254.75,101.5L254.75,105" id="d37a8c1244a59-L_S_N_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S_N_0" data-points="W3sieCI6MjU0Ljc1LCJ5Ijo1OX0seyJ4IjoyNTQuNzUsInkiOjg0fSx7IngiOjI1NC43NSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#d37a8c1244a59_flowchart-v2-pointEnd)"></path><path d="M254.75,160L254.75,164.167C254.75,168.333,254.75,176.667,254.75,184.333C254.75,192,254.75,199,254.75,202.5L254.75,206" id="d37a8c1244a59-L_N_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_N_D_0" data-points="W3sieCI6MjU0Ljc1LCJ5IjoxNjB9LHsieCI6MjU0Ljc1LCJ5IjoxODV9LHsieCI6MjU0Ljc1LCJ5IjoyMTB9XQ==" data-look="classic" marker-end="url(#d37a8c1244a59_flowchart-v2-pointEnd)"></path><path d="M188.784,282L177.942,287.917C167.101,293.833,145.418,305.667,134.576,316.833C123.734,328,123.734,338.5,123.734,343.75L123.734,349" id="d37a8c1244a59-L_D_W_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_W_0" data-points="W3sieCI6MTg4Ljc4NDA5MDkwOTA5MDksInkiOjI4Mn0seyJ4IjoxMjMuNzM0Mzc1LCJ5IjozMTcuNX0seyJ4IjoxMjMuNzM0Mzc1LCJ5IjozNTN9XQ==" data-look="classic" marker-end="url(#d37a8c1244a59_flowchart-v2-pointEnd)"></path><path d="M123.734,404L123.734,408.167C123.734,412.333,123.734,420.667,123.734,428.333C123.734,436,123.734,443,123.734,446.5L123.734,450" id="d37a8c1244a59-L_W_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_W_C_0" data-points="W3sieCI6MTIzLjczNDM3NSwieSI6NDA0fSx7IngiOjEyMy43MzQzNzUsInkiOjQyOX0seyJ4IjoxMjMuNzM0Mzc1LCJ5Ijo0NTR9XQ==" data-look="classic" marker-end="url(#d37a8c1244a59_flowchart-v2-pointEnd)"></path><path d="M123.734,505L123.734,509.167C123.734,513.333,123.734,521.667,123.734,529.333C123.734,537,123.734,544,123.734,547.5L123.734,551" id="d37a8c1244a59-L_C_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_E_0" data-points="W3sieCI6MTIzLjczNDM3NSwieSI6NTA1fSx7IngiOjEyMy43MzQzNzUsInkiOjUzMH0seyJ4IjoxMjMuNzM0Mzc1LCJ5Ijo1NTV9XQ==" data-look="classic" marker-end="url(#d37a8c1244a59_flowchart-v2-pointEnd)"></path><path d="M320.716,282L331.558,287.917C342.399,293.833,364.082,305.667,374.924,316.833C385.766,328,385.766,338.5,385.766,343.75L385.766,349" id="d37a8c1244a59-L_D_K_0" class="edge-thickness-normal edge-pattern-dotted edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_K_0" data-points="W3sieCI6MzIwLjcxNTkwOTA5MDkwOTEsInkiOjI4Mn0seyJ4IjozODUuNzY1NjI1LCJ5IjozMTcuNX0seyJ4IjozODUuNzY1NjI1LCJ5IjozNTN9XQ==" data-look="classic" marker-end="url(#d37a8c1244a59_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_S_N_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_N_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_D_W_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_W_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_E_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(385.765625, 317.5)"><g class="label" data-id="L_D_K_0" transform="translate(-27.78125, -10.5)"><foreignObject width="55.5625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>too slow</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d37a8c1244a59-flowchart-S-0" data-look="classic" transform="translate(254.75, 33.5)"><rect class="basic label-container" style="" x="-94.9765625" y="-25.5" width="189.953125" height="51"></rect><g class="label" style="" transform="translate(-64.9765625, -10.5)"><rect></rect><foreignObject width="129.953125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>SIGTERM or SIGINT</p></span></div></foreignObject></g></g><g class="node default" id="d37a8c1244a59-flowchart-N-1" data-look="classic" transform="translate(254.75, 134.5)"><rect class="basic label-container" style="" x="-114.0234375" y="-25.5" width="228.046875" height="51"></rect><g class="label" style="" transform="translate(-84.0234375, -10.5)"><rect></rect><foreignObject width="168.046875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Stop accepting new work</p></span></div></foreignObject></g></g><g class="node default" id="d37a8c1244a59-flowchart-D-3" data-look="classic" transform="translate(254.75, 246)"><rect class="basic label-container" style="" x="-130" y="-36" width="260" height="72"></rect><g class="label" style="" transform="translate(-100, -21)"><rect></rect><foreignObject width="200" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;"><span class="nodeLabel"><p>Finish in-flight work, with a timeout</p></span></div></foreignObject></g></g><g class="node default" id="d37a8c1244a59-flowchart-W-5" data-look="classic" transform="translate(123.734375, 378.5)"><rect class="basic label-container" style="" x="-115.3125" y="-25.5" width="230.625" height="51"></rect><g class="label" style="" transform="translate(-85.3125, -10.5)"><rect></rect><foreignObject width="170.625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Stop background workers</p></span></div></foreignObject></g></g><g class="node default" id="d37a8c1244a59-flowchart-C-7" data-look="classic" transform="translate(123.734375, 479.5)"><rect class="basic label-container" style="" x="-115.734375" y="-25.5" width="231.46875" height="51"></rect><g class="label" style="" transform="translate(-85.734375, -10.5)"><rect></rect><foreignObject width="171.46875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Close database and Redis</p></span></div></foreignObject></g></g><g class="node default" id="d37a8c1244a59-flowchart-E-9" data-look="classic" transform="translate(123.734375, 580.5)"><rect class="basic label-container" style="" x="-42.015625" y="-25.5" width="84.03125" height="51"></rect><g class="label" style="" transform="translate(-12.015625, -10.5)"><rect></rect><foreignObject width="24.03125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Exit</p></span></div></foreignObject></g></g><g class="node default" id="d37a8c1244a59-flowchart-K-11" data-look="classic" transform="translate(385.765625, 378.5)"><rect class="basic label-container" style="" x="-96.71875" y="-25.5" width="193.4375" height="51"></rect><g class="label" style="" transform="translate(-66.71875, -10.5)"><rect></rect><foreignObject width="133.4375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>SIGKILL: no cleanup</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d37a8c1244a59-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d37a8c1244a59-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d37a8c1244a59-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

| System | Drain means |
|---|---|
| HTTP server | Complete current requests, close idle connections |
| Database | Complete running queries and transactions |
| WebSocket server | **Notify** clients (close code 1001), then close; clients reconnect elsewhere |

**Timeout.** 30 seconds is common. Too short cuts real work; too long makes deployments slow. Choose it from your normal request duration.

:::caution[Good to know]{icon="add-document"}
Your limit must fit **inside** the platform's: Kubernetes 30 s, Docker `stop` 10 s, PM2 1.6 s, systemd usually 90 s.
:::

**Load balancer.** Fail the readiness check first, so new traffic goes to other servers.

:::caution[Good to know]{icon="add-document"}
Kubernetes removes a Pod from its Service at the same time as it stops it, so a few late requests may still arrive. A short `preStop` sleep closes this gap. The sleep counts against the same 30 s, so sleep, drain and cleanup must fit in it together.
:::

**What to release:** file handles, network and database connections, temporary files and caches. The operating system limits how many handles a process may hold, so leaks also hurt a running app. Every open transaction must be **committed or rolled back**.

The example sends SIGTERM during a one-second payment:

```text
open:  database
open:  HTTP server
server: got SIGTERM
server: no new requests, in flight = 1
client: 200 payment done
client: refused, URLError
server: drained = True
close: HTTP server
close: database
server: exited properly
```

:::caution[Good to know]{icon="add-document"}
The video's Go demo closes the database before its job workers. Stop the workers first, because a running job may still need the database. If a server dies after charging but before replying, an **idempotency key** makes the retry safe.
:::

**Common mistakes (added)**

| Mistake | Fix |
|---|---|
| Handling only SIGINT | Handle SIGTERM too |
| Shell-form `CMD` in Docker, so the app never gets the signal | Exec form: `CMD ["node", "server.js"]` |
| No drain timeout | Set a limit |
| Exiting before the drain ends | Wait for the server's close to complete |
| Never testing it | Send SIGTERM during a slow request |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Backend from First Principles](https://www.youtube.com/watch?v=0Rwb4Xmlcwc) by Sriniously and [API Design and Architecture](https://www.youtube.com/watch?v=XvFmUE-36Kc) by Caleb Curry, with corrections and additions.

</div>
