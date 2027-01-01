---
title: "Redis interview questions"
description: "Redis interview questions: Data types, expiry, caching patterns and production topics."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Redis documents" data-pagefind-ignore><a href="/redis/handbook/">Handbook</a><a href="/redis/interview/" aria-current="true">Interview</a><a href="/redis/visual/">Visual guide</a><a href="/redis/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Redis 7.4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Redis_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

How to approach a question, how deep to go and where to stop, followed by spoken answers for a backend developer (Python with FastAPI, Node.js).

## Part 1: The method

### The one rule

Answer the question that was asked, first and briefly. Then offer more.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: The one rule" style="--w:270px"><svg id="dc5dd41e602d5" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 270.46875px;" viewBox="0 0 270.46875 370" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dc5dd41e602d5{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dc5dd41e602d5 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dc5dd41e602d5 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dc5dd41e602d5 .error-icon{fill:var(--d-fill-3);}#dc5dd41e602d5 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dc5dd41e602d5 .edge-thickness-normal{stroke-width:1px;}#dc5dd41e602d5 .edge-thickness-thick{stroke-width:3.5px;}#dc5dd41e602d5 .edge-pattern-solid{stroke-dasharray:0;}#dc5dd41e602d5 .edge-thickness-invisible{stroke-width:0;fill:none;}#dc5dd41e602d5 .edge-pattern-dashed{stroke-dasharray:3;}#dc5dd41e602d5 .edge-pattern-dotted{stroke-dasharray:2;}#dc5dd41e602d5 .marker{fill:var(--d-line);stroke:var(--d-line);}#dc5dd41e602d5 .marker.cross{stroke:var(--d-line);}#dc5dd41e602d5 svg{font-family:Inter Variable;font-size:14px;}#dc5dd41e602d5 p{margin:0;}#dc5dd41e602d5 .label{font-family:Inter Variable;color:var(--d-text);}#dc5dd41e602d5 .cluster-label text{fill:var(--d-text);}#dc5dd41e602d5 .cluster-label span{color:var(--d-text);}#dc5dd41e602d5 .cluster-label span p{background-color:transparent;}#dc5dd41e602d5 .label text,#dc5dd41e602d5 span{fill:var(--d-text);color:var(--d-text);}#dc5dd41e602d5 .node rect,#dc5dd41e602d5 .node circle,#dc5dd41e602d5 .node ellipse,#dc5dd41e602d5 .node polygon,#dc5dd41e602d5 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dc5dd41e602d5 .rough-node .label text,#dc5dd41e602d5 .node .label text,#dc5dd41e602d5 .image-shape .label,#dc5dd41e602d5 .icon-shape .label{text-anchor:middle;}#dc5dd41e602d5 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dc5dd41e602d5 .rough-node .label,#dc5dd41e602d5 .node .label,#dc5dd41e602d5 .image-shape .label,#dc5dd41e602d5 .icon-shape .label{text-align:center;}#dc5dd41e602d5 .node.clickable{cursor:pointer;}#dc5dd41e602d5 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dc5dd41e602d5 .arrowheadPath{fill:#0b0b0b;}#dc5dd41e602d5 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dc5dd41e602d5 .flowchart-link{stroke:var(--d-line);fill:none;}#dc5dd41e602d5 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dc5dd41e602d5 .edgeLabel p{background-color:var(--d-fill-3);}#dc5dd41e602d5 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dc5dd41e602d5 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dc5dd41e602d5 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dc5dd41e602d5 .cluster text{fill:var(--d-text);}#dc5dd41e602d5 .cluster span{color:var(--d-text);}#dc5dd41e602d5 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dc5dd41e602d5 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dc5dd41e602d5 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dc5dd41e602d5 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dc5dd41e602d5 rect.text{fill:none;stroke-width:0;}#dc5dd41e602d5 .icon-shape,#dc5dd41e602d5 .image-shape{background-color:var(--d-fill-3);text-align:center;}#dc5dd41e602d5 .icon-shape p,#dc5dd41e602d5 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dc5dd41e602d5 .icon-shape .label rect,#dc5dd41e602d5 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dc5dd41e602d5 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dc5dd41e602d5 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dc5dd41e602d5 .node .neo-node{stroke:var(--d-border);}#dc5dd41e602d5 [data-look="neo"].node rect,#dc5dd41e602d5 [data-look="neo"].cluster rect,#dc5dd41e602d5 [data-look="neo"].node polygon{stroke:url(#dc5dd41e602d5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc5dd41e602d5 [data-look="neo"].swimlane.cluster rect{filter:none;}#dc5dd41e602d5 [data-look="neo"].node path{stroke:url(#dc5dd41e602d5-gradient);stroke-width:1px;}#dc5dd41e602d5 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc5dd41e602d5 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dc5dd41e602d5 [data-look="neo"].node circle{stroke:url(#dc5dd41e602d5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc5dd41e602d5 [data-look="neo"].node circle .state-start{fill:#000000;}#dc5dd41e602d5 [data-look="neo"].icon-shape .icon{fill:url(#dc5dd41e602d5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc5dd41e602d5 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dc5dd41e602d5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc5dd41e602d5 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dc5dd41e602d5_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dc5dd41e602d5_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dc5dd41e602d5_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dc5dd41e602d5_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dc5dd41e602d5_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc5dd41e602d5_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc5dd41e602d5_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc5dd41e602d5_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc5dd41e602d5_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dc5dd41e602d5_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dc5dd41e602d5_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dc5dd41e602d5_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M135.234,59L135.234,63.167C135.234,67.333,135.234,75.667,135.234,83.333C135.234,91,135.234,98,135.234,101.5L135.234,105" id="dc5dd41e602d5-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTM1LjIzNDM3NSwieSI6NTl9LHsieCI6MTM1LjIzNDM3NSwieSI6ODR9LHsieCI6MTM1LjIzNDM3NSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#dc5dd41e602d5_flowchart-v2-pointEnd)"></path><path d="M135.234,160L135.234,164.167C135.234,168.333,135.234,176.667,135.234,184.333C135.234,192,135.234,199,135.234,202.5L135.234,206" id="dc5dd41e602d5-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MTM1LjIzNDM3NSwieSI6MTYwfSx7IngiOjEzNS4yMzQzNzUsInkiOjE4NX0seyJ4IjoxMzUuMjM0Mzc1LCJ5IjoyMTB9XQ==" data-look="classic" marker-end="url(#dc5dd41e602d5_flowchart-v2-pointEnd)"></path><path d="M135.234,261L135.234,265.167C135.234,269.333,135.234,277.667,135.234,285.333C135.234,293,135.234,300,135.234,303.5L135.234,307" id="dc5dd41e602d5-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6MTM1LjIzNDM3NSwieSI6MjYxfSx7IngiOjEzNS4yMzQzNzUsInkiOjI4Nn0seyJ4IjoxMzUuMjM0Mzc1LCJ5IjozMTF9XQ==" data-look="classic" marker-end="url(#dc5dd41e602d5_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dc5dd41e602d5-flowchart-A-0" data-look="classic" transform="translate(135.234375, 33.5)"><rect class="basic label-container" style="" x="-102.0234375" y="-25.5" width="204.046875" height="51"></rect><g class="label" style="" transform="translate(-72.0234375, -10.5)"><rect></rect><foreignObject width="144.046875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Layer 1: direct answer</p></span></div></foreignObject></g></g><g class="node default" id="dc5dd41e602d5-flowchart-B-1" data-look="classic" transform="translate(135.234375, 134.5)"><rect class="basic label-container" style="" x="-125.3125" y="-25.5" width="250.625" height="51"></rect><g class="label" style="" transform="translate(-95.3125, -10.5)"><rect></rect><foreignObject width="190.625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Layer 2: reason and example</p></span></div></foreignObject></g></g><g class="node default" id="dc5dd41e602d5-flowchart-C-2" data-look="classic" transform="translate(135.234375, 235.5)"><rect class="basic label-container" style="" x="-127.234375" y="-25.5" width="254.46875" height="51"></rect><g class="label" style="" transform="translate(-97.234375, -10.5)"><rect></rect><foreignObject width="194.46875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Layer 3: trade-off or internals</p></span></div></foreignObject></g></g><g class="node default" id="dc5dd41e602d5-flowchart-D-3" data-look="classic" transform="translate(135.234375, 336.5)"><rect class="basic label-container" style="" x="-101.6015625" y="-25.5" width="203.203125" height="51"></rect><g class="label" style="" transform="translate(-71.6015625, -10.5)"><rect></rect><foreignObject width="143.203125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Stop and let them ask</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dc5dd41e602d5-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dc5dd41e602d5-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dc5dd41e602d5-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

### Depth levels

| Level | Time | Use it for |
|---|---|---|
| Depth 1 | 10 to 20 seconds | yes or no, a single fact |
| Depth 2 | 30 to 60 seconds | "what", "why", "how" |
| Depth 3 | 1 to 2 minutes | comparisons, design choices |
| Depth 4 | 2 to 5 minutes, as a conversation | design, incidents and debugging |

Stop when you have answered, given one reason and one example. If a question is debugging, say what you would **check first**, then the next step.

### For a caching design question

Do not start with commands. Walk through these in order, and ask about the first two.

1. **What is slow or expensive**, and have we measured it?
2. **How stale may the data be?**
3. **Key:** every input that changes the result.
4. **Value and type:** a JSON string, a hash, a sorted set.
5. **TTL and invalidation:** when does the cached copy stop being true?
6. **Failure and proof:** a burst of misses or Redis down; then hit ratio, latency and database load.

## Part 2: Basics

### 1. What is Redis?

*Depth 2*

**Say:** Redis is an in-memory data store used as a cache, database and message broker. It is a key-value store where the value can be a string, list, hash, set, sorted set, stream and more. Because data is in RAM, typical operations take well under a millisecond on the server.

**Add if asked:** It usually sits next to a primary database such as PostgreSQL or MongoDB, holding data that is read often or costly to compute.

### 2. Why use Redis if you already have a database?

*Depth 2*

**Say:** To avoid doing the same expensive work again. A page that joins five tables, or counts unread messages, can be computed once and served from memory afterwards. Users get faster responses and the database gets fewer reads.

**Add if asked:** The price is a second copy of the data that can become stale, so I cache only where that is worth it. A missing index is often the first thing to fix.

### 3. Why is Redis fast?

*Depth 3*

**Say:** The data is in memory, the data structures are efficient, and commands are executed by one main thread, so there is no locking between commands. It handles many connections with non-blocking I/O.

**Add if asked:** The network round trip is often the largest cost, which is why pipelining and multi-key commands help.

### 4. Is Redis single-threaded?

*Depth 2*

**Say:** Command execution is on one main thread. Redis also uses other threads and processes, for example optional I/O threads for reading and writing sockets, background threads for freeing memory and syncing the AOF, and a forked child for snapshots.

**Follow-up:** *What is the consequence?* One slow command delays every client. So I avoid KEYS, huge ranges, deleting very large keys with DEL, and long Lua scripts.

### 5. Is every command atomic?

*Depth 2*

**Say:** A single command is atomic: no other client runs in the middle of it. A sequence of commands is not. For that I use a transaction, a Lua script or a single command that does the whole job.

**Add if asked:** `GET`, add one, `SET` loses updates under concurrency; `INCR` does not.

### 6. Redis or Memcached?

*Depth 3*

**Say:** Memcached is a simple, multithreaded cache of strings. Redis has rich data types, persistence, replication, clustering, scripting, Pub/Sub and streams. For a plain look-aside cache either works; I choose Redis when I need more than get and set.

### 7. Is Redis a database? Can it lose data?

*Depth 3*

**Say:** It can be used as one, because it has persistence and replication. But by default it is not as safe as a relational database: recent writes can be lost on a crash or failover. So I keep the source of truth in a database unless I have configured and accepted Redis durability.

### 8. Is Redis open source?

*Depth 1*

**Say:** Since Redis 8 it is offered under AGPLv3, as one of three licence choices. Versions 7.4 to 7.x were source-available only, which is why the Valkey fork exists.

## Part 3: Keys and data types

### 9. How do you name keys?

*Depth 2*

**Say:** A consistent colon-separated pattern, such as `user:42` or `shop:product:42:reviews`. It is readable, groups related keys and lets me scan by prefix. I add a version such as `v2` when the stored shape changes.

**Add if asked:** Colons are only a convention; Redis has no folders. The key must include everything that changes the result, such as filters, page and tenant.

### 10. `KEYS` or `SCAN`?

*Depth 2*

**Say:** `KEYS` walks the whole keyspace in one blocking command, so I do not use it in production. `SCAN` returns results in small batches with a cursor.

**Add if asked:** `SCAN` can return a key twice, and keys added or removed during the scan may or may not appear. I repeat until the cursor is 0.

### 11. Which data types do you use, and for what?

*Depth 3*

**Say:** Strings for cached JSON and counters. Hashes for objects whose fields I update separately. Lists for simple queues. Sets for unique members. Sorted sets for leaderboards and time-ordered data. Streams for event logs with consumers.

| Need | Type | Commands |
|---|---|---|
| Cache a response, count hits | String | `SET`, `GET`, `INCR` |
| User profile fields | Hash | `HSET`, `HGET`, `HINCRBY` |
| Latest 10 items, job queue | List | `LPUSH`, `LTRIM`, `BRPOP` |
| Unique visitors, tags | Set | `SADD`, `SISMEMBER`, `SINTER` |
| Leaderboard, scheduled jobs | Sorted set | `ZADD`, `ZRANGE`, `ZRANK` |
| Events with acknowledgement | Stream | `XADD`, `XREADGROUP`, `XACK` |
| Nearby places | Geospatial | `GEOADD`, `GEOSEARCH` |
| Approximate unique count | HyperLogLog | `PFADD`, `PFCOUNT` |

### 12. A JSON string or a hash for an object?

*Depth 3*

**Say:** A JSON string if I always read and write the whole object, or if it is nested. A hash if I read or change single fields, because I avoid rewriting everything and can use `HINCRBY`.

**Add if asked:** Hash values are flat strings. Since Redis 7.4, single hash fields can have their own TTL. Redis 8 also includes a JSON type for partial updates of nested documents.

### 13. How is a set different from a list and a sorted set?

*Depth 2*

**Say:** A list keeps insertion order and allows duplicates. A set has no order and only unique members. A sorted set has unique members, each with a score, and stays ordered by score.

**Follow-up:** *`ZRANK` or `ZSCORE`?* `ZRANK` gives the position, starting at 0 for the lowest score. `ZSCORE` gives the score.

### 14. How do you build a leaderboard?

*Depth 2*

**Say:** A sorted set. `ZINCRBY` on each result, `ZRANGE board 0 9 REV WITHSCORES` for the top ten, and `ZREVRANK` for one player's position.

**Add if asked:** `ZREVRANGE` is deprecated in favour of `ZRANGE ... REV`.

### 15. How do you make a queue or a stack with a list?

*Depth 2*

**Say:** Push and pop from opposite ends for a queue, and from the same end for a stack. `BLPOP` or `BRPOP` let a worker wait for work instead of polling.

**Add if asked:** A popped job is lost if the worker crashes. `BLMOVE` to a processing list, or a stream with a consumer group, fixes that.

### 16. What does `SET key value NX EX 60` do?

*Depth 1*

**Say:** It sets the key only if it does not exist, with a 60 second expiry, in one atomic step.

**Add if asked:** `XX` means only if it does exist.

### 17. How would you count unique visitors?

*Depth 3*

**Say:** A set gives an exact answer but grows with the number of visitors. HyperLogLog uses at most about 12 KB per key with a standard error around 0.81 percent, if an estimate is enough. A bitmap works well when users have dense integer IDs.

## Part 4: Expiry, memory and persistence

### 18. How does expiry work?

*Depth 3*

**Say:** A key can have a TTL. Redis removes it lazily when someone accesses it after expiry, and also actively by sampling keys with a TTL in the background. So an expired key is never returned, but its memory may be freed a little later.

**Add if asked:** `TTL` returns -1 for no expiry and -2 for a missing key.

**Follow-up:** *Does `SET` keep the TTL?* No, a new `SET` removes it unless I pass `KEEPTTL` or a new expiry. `INCR` or `HSET` on an existing key keeps it.

### 19. Why is `SET` followed by `EXPIRE` a problem?

*Depth 2*

**Say:** They are two commands. If the process dies between them, the key lives for ever. I use `SET key value EX 60`.

### 20. What happens when Redis runs out of memory?

*Depth 3*

**Say:** It depends on `maxmemory` and `maxmemory-policy`. With the default, `noeviction`, writes that need memory fail with an error while reads still work. For a cache I set a memory limit and usually `allkeys-lru` or `allkeys-lfu`.

| Policy | Evicts |
|---|---|
| `noeviction` | nothing, writes fail |
| `allkeys-lru` / `allkeys-lfu` | least recently / least frequently used |
| `volatile-lru` / `volatile-lfu` | the same, only keys with a TTL |
| `volatile-ttl` | shortest remaining TTL |
| `allkeys-random` / `volatile-random` | random keys |

**Add if asked:** LRU and LFU are approximations based on sampling. Redis 8.6 added least-recently-modified variants (`allkeys-lrm`, `volatile-lrm`).

### 21. Expiry or eviction: what is the difference?

*Depth 1*

**Say:** Expiry removes a key because its time is over. Eviction removes keys because memory is full.

### 22. RDB or AOF?

*Depth 3*

**Say:** RDB saves point-in-time snapshots: compact and quick to restore, but writes since the last snapshot can be lost. AOF logs every write and replays it: more durable, with larger files. With the default `everysec` sync I can lose about one second. Both can be used together.

**Add if asked:** With both on, Redis loads the AOF at restart. Snapshots and AOF rewrites fork the process, so I leave spare memory. For a pure cache I may turn persistence off.

**Follow-up:** *Is replication a backup?* No. A bad delete is replicated too. Backups are copies kept elsewhere and tested by restoring.

## Part 5: Caching design

### 23. Explain cache-aside.

*Depth 2*

**Say:** The application checks Redis first. On a hit it returns the value. On a miss it reads the database, stores the result with a TTL and returns it. On a write it updates the database and deletes the cached key.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 23. Explain cache-aside." style="--w:421px"><svg id="d7aaaf309d2a5" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 420.515625px;" viewBox="0 0 420.515625 551.453125" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d7aaaf309d2a5{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d7aaaf309d2a5 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d7aaaf309d2a5 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d7aaaf309d2a5 .error-icon{fill:var(--d-fill-3);}#d7aaaf309d2a5 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d7aaaf309d2a5 .edge-thickness-normal{stroke-width:1px;}#d7aaaf309d2a5 .edge-thickness-thick{stroke-width:3.5px;}#d7aaaf309d2a5 .edge-pattern-solid{stroke-dasharray:0;}#d7aaaf309d2a5 .edge-thickness-invisible{stroke-width:0;fill:none;}#d7aaaf309d2a5 .edge-pattern-dashed{stroke-dasharray:3;}#d7aaaf309d2a5 .edge-pattern-dotted{stroke-dasharray:2;}#d7aaaf309d2a5 .marker{fill:var(--d-line);stroke:var(--d-line);}#d7aaaf309d2a5 .marker.cross{stroke:var(--d-line);}#d7aaaf309d2a5 svg{font-family:Inter Variable;font-size:14px;}#d7aaaf309d2a5 p{margin:0;}#d7aaaf309d2a5 .label{font-family:Inter Variable;color:var(--d-text);}#d7aaaf309d2a5 .cluster-label text{fill:var(--d-text);}#d7aaaf309d2a5 .cluster-label span{color:var(--d-text);}#d7aaaf309d2a5 .cluster-label span p{background-color:transparent;}#d7aaaf309d2a5 .label text,#d7aaaf309d2a5 span{fill:var(--d-text);color:var(--d-text);}#d7aaaf309d2a5 .node rect,#d7aaaf309d2a5 .node circle,#d7aaaf309d2a5 .node ellipse,#d7aaaf309d2a5 .node polygon,#d7aaaf309d2a5 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d7aaaf309d2a5 .rough-node .label text,#d7aaaf309d2a5 .node .label text,#d7aaaf309d2a5 .image-shape .label,#d7aaaf309d2a5 .icon-shape .label{text-anchor:middle;}#d7aaaf309d2a5 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d7aaaf309d2a5 .rough-node .label,#d7aaaf309d2a5 .node .label,#d7aaaf309d2a5 .image-shape .label,#d7aaaf309d2a5 .icon-shape .label{text-align:center;}#d7aaaf309d2a5 .node.clickable{cursor:pointer;}#d7aaaf309d2a5 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d7aaaf309d2a5 .arrowheadPath{fill:#0b0b0b;}#d7aaaf309d2a5 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d7aaaf309d2a5 .flowchart-link{stroke:var(--d-line);fill:none;}#d7aaaf309d2a5 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d7aaaf309d2a5 .edgeLabel p{background-color:var(--d-fill-3);}#d7aaaf309d2a5 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d7aaaf309d2a5 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d7aaaf309d2a5 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d7aaaf309d2a5 .cluster text{fill:var(--d-text);}#d7aaaf309d2a5 .cluster span{color:var(--d-text);}#d7aaaf309d2a5 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d7aaaf309d2a5 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d7aaaf309d2a5 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d7aaaf309d2a5 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d7aaaf309d2a5 rect.text{fill:none;stroke-width:0;}#d7aaaf309d2a5 .icon-shape,#d7aaaf309d2a5 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d7aaaf309d2a5 .icon-shape p,#d7aaaf309d2a5 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d7aaaf309d2a5 .icon-shape .label rect,#d7aaaf309d2a5 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d7aaaf309d2a5 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d7aaaf309d2a5 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d7aaaf309d2a5 .node .neo-node{stroke:var(--d-border);}#d7aaaf309d2a5 [data-look="neo"].node rect,#d7aaaf309d2a5 [data-look="neo"].cluster rect,#d7aaaf309d2a5 [data-look="neo"].node polygon{stroke:url(#d7aaaf309d2a5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7aaaf309d2a5 [data-look="neo"].swimlane.cluster rect{filter:none;}#d7aaaf309d2a5 [data-look="neo"].node path{stroke:url(#d7aaaf309d2a5-gradient);stroke-width:1px;}#d7aaaf309d2a5 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7aaaf309d2a5 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d7aaaf309d2a5 [data-look="neo"].node circle{stroke:url(#d7aaaf309d2a5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7aaaf309d2a5 [data-look="neo"].node circle .state-start{fill:#000000;}#d7aaaf309d2a5 [data-look="neo"].icon-shape .icon{fill:url(#d7aaaf309d2a5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7aaaf309d2a5 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d7aaaf309d2a5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7aaaf309d2a5 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d7aaaf309d2a5_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d7aaaf309d2a5_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d7aaaf309d2a5_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d7aaaf309d2a5_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d7aaaf309d2a5_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7aaaf309d2a5_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7aaaf309d2a5_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7aaaf309d2a5_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7aaaf309d2a5_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d7aaaf309d2a5_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d7aaaf309d2a5_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d7aaaf309d2a5_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M219.613,59L219.613,63.167C219.613,67.333,219.613,75.667,219.613,83.333C219.613,91,219.613,98,219.613,101.5L219.613,105" id="d7aaaf309d2a5-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MjE5LjYxMzI4MTI1LCJ5Ijo1OX0seyJ4IjoyMTkuNjEzMjgxMjUsInkiOjg0fSx7IngiOjIxOS42MTMyODEyNSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#d7aaaf309d2a5_flowchart-v2-pointEnd)"></path><path d="M188.905,188.745L175.085,199.78C161.265,210.815,133.625,232.884,119.805,249.168C105.984,265.453,105.984,275.953,105.984,281.203L105.984,286.453" id="d7aaaf309d2a5-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MTg4LjkwNTM0ODk4MjcyNDgzLCJ5IjoxODguNzQ1MTkyNzMyNzI0ODN9LHsieCI6MTA1Ljk4NDM3NSwieSI6MjU0Ljk1MzEyNX0seyJ4IjoxMDUuOTg0Mzc1LCJ5IjoyOTAuNDUzMTI1fV0=" data-look="classic" marker-end="url(#d7aaaf309d2a5_flowchart-v2-pointEnd)"></path><path d="M250.321,188.745L264.141,199.78C277.962,210.815,305.602,232.884,319.422,249.168C333.242,265.453,333.242,275.953,333.242,281.203L333.242,286.453" id="d7aaaf309d2a5-L_B_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_D_0" data-points="W3sieCI6MjUwLjMyMTIxMzUxNzI3NTE3LCJ5IjoxODguNzQ1MTkyNzMyNzI0ODN9LHsieCI6MzMzLjI0MjE4NzUsInkiOjI1NC45NTMxMjV9LHsieCI6MzMzLjI0MjE4NzUsInkiOjI5MC40NTMxMjV9XQ==" data-look="classic" marker-end="url(#d7aaaf309d2a5_flowchart-v2-pointEnd)"></path><path d="M333.242,341.453L333.242,345.62C333.242,349.786,333.242,358.12,333.242,365.786C333.242,373.453,333.242,380.453,333.242,383.953L333.242,387.453" id="d7aaaf309d2a5-L_D_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_E_0" data-points="W3sieCI6MzMzLjI0MjE4NzUsInkiOjM0MS40NTMxMjV9LHsieCI6MzMzLjI0MjE4NzUsInkiOjM2Ni40NTMxMjV9LHsieCI6MzMzLjI0MjE4NzUsInkiOjM5MS40NTMxMjV9XQ==" data-look="classic" marker-end="url(#d7aaaf309d2a5_flowchart-v2-pointEnd)"></path><path d="M333.242,442.453L333.242,446.62C333.242,450.786,333.242,459.12,333.242,466.786C333.242,474.453,333.242,481.453,333.242,484.953L333.242,488.453" id="d7aaaf309d2a5-L_E_F_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_E_F_0" data-points="W3sieCI6MzMzLjI0MjE4NzUsInkiOjQ0Mi40NTMxMjV9LHsieCI6MzMzLjI0MjE4NzUsInkiOjQ2Ny40NTMxMjV9LHsieCI6MzMzLjI0MjE4NzUsInkiOjQ5Mi40NTMxMjV9XQ==" data-look="classic" marker-end="url(#d7aaaf309d2a5_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(105.984375, 254.953125)"><g class="label" data-id="L_B_C_0" transform="translate(-8.125, -10.5)"><foreignObject width="16.25" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>hit</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(333.2421875, 254.953125)"><g class="label" data-id="L_B_D_0" transform="translate(-15.21875, -10.5)"><foreignObject width="30.4375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>miss</p></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_D_E_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_E_F_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d7aaaf309d2a5-flowchart-A-0" data-look="classic" transform="translate(219.61328125, 33.5)"><rect class="basic label-container" style="" x="-56.9765625" y="-25.5" width="113.953125" height="51"></rect><g class="label" style="" transform="translate(-26.9765625, -10.5)"><rect></rect><foreignObject width="53.953125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Request</p></span></div></foreignObject></g></g><g class="node default" id="d7aaaf309d2a5-flowchart-B-1" data-look="classic" transform="translate(219.61328125, 164.2265625)"><polygon points="55.2265625,0 110.453125,-55.2265625 55.2265625,-110.453125 0,-55.2265625" class="label-container" transform="translate(-54.7265625, 55.2265625)"></polygon><g class="label" style="" transform="translate(-29.7265625, -10.5)"><rect></rect><foreignObject width="59.453125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>In Redis?</p></span></div></foreignObject></g></g><g class="node default" id="d7aaaf309d2a5-flowchart-C-3" data-look="classic" transform="translate(105.984375, 315.953125)"><rect class="basic label-container" style="" x="-97.984375" y="-25.5" width="195.96875" height="51"></rect><g class="label" style="" transform="translate(-67.984375, -10.5)"><rect></rect><foreignObject width="135.96875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Return cached value</p></span></div></foreignObject></g></g><g class="node default" id="d7aaaf309d2a5-flowchart-D-5" data-look="classic" transform="translate(333.2421875, 315.953125)"><rect class="basic label-container" style="" x="-79.2734375" y="-25.5" width="158.546875" height="51"></rect><g class="label" style="" transform="translate(-49.2734375, -10.5)"><rect></rect><foreignObject width="98.546875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Read database</p></span></div></foreignObject></g></g><g class="node default" id="d7aaaf309d2a5-flowchart-E-6" data-look="classic" transform="translate(333.2421875, 416.953125)"><rect class="basic label-container" style="" x="-74.0078125" y="-25.5" width="148.015625" height="51"></rect><g class="label" style="" transform="translate(-44.0078125, -10.5)"><rect></rect><foreignObject width="88.015625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>SET with TTL</p></span></div></foreignObject></g></g><g class="node default" id="d7aaaf309d2a5-flowchart-F-7" data-look="classic" transform="translate(333.2421875, 517.953125)"><rect class="basic label-container" style="" x="-71.5078125" y="-25.5" width="143.015625" height="51"></rect><g class="label" style="" transform="translate(-41.5078125, -10.5)"><rect></rect><foreignObject width="83.015625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Return value</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d7aaaf309d2a5-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d7aaaf309d2a5-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d7aaaf309d2a5-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

### 24. What other caching patterns are there?

*Depth 3*

**Say:** Read-through, where the cache layer loads misses itself. Write-through, where each write goes to the cache and the database together. Write-behind, where writes go to the cache and reach the database later, which is fast but can lose data. Cache-aside is my default because it is simple and survives a cache failure.

### 25. How do you invalidate the cache?

*Depth 3*

**Say:** I delete the affected keys after the database commit, and keep a TTL as a safety net. For many related keys, such as every page of a list, I put a version number in the key and increment it.

**Add if asked:** Deleting is safer than updating the cached value, because two concurrent writers can update the cache in the wrong order.

**Follow-up:** *Can it still be stale?* Yes. A reader that missed can load the old row, a writer then commits and deletes, and the reader stores the old value afterwards. The TTL limits the damage. If that is not enough, I use versioned values, or drive invalidation from the database change log so failed deletes are retried. Cache-aside does not give strong consistency.

### 26. How do you choose a TTL?

*Depth 2*

**Say:** From how stale the data may be, how often it changes and how costly it is to rebuild. A product list might get minutes, a country list a day. I add a little randomness so keys do not expire together.

### 27. What is a cache stampede and how do you prevent it?

*Depth 3*

**Say:** A popular key expires and many requests miss at once, all running the same heavy query. I let one request rebuild it, using a short lock with `SET NX EX`, while the others wait briefly or get the old value. Other options are refreshing before expiry and jittered TTLs.

### 28. Stampede, avalanche and penetration?

*Depth 3*

**Say:**

- **Stampede:** one hot key expires. Fix with a lock or early refresh.
- **Avalanche:** many keys expire together, or Redis goes down. Fix with TTL jitter, high availability and limits on database calls.
- **Penetration:** requests for data that does not exist always reach the database. Fix by caching "not found" briefly, validating input or using a Bloom filter.

### 29. What should you not cache?

*Depth 2*

**Say:** Data that must be exactly current, such as a balance at the moment of payment, data that is rarely read, and data that changes more often than it is read. Sensitive data only with care: the right key scope, a TTL and access control.

### 30. Design caching for a product API.

*Depth 4*

**Say:** First I ask how stale a product may be and what the traffic looks like. Then: key `product:v1:{id}`, the JSON as the value, TTL of a few minutes with jitter. Reads use cache-aside. An update commits to the database and deletes the key. Missing products are cached for some seconds. Hot products get a rebuild lock. Redis calls have short timeouts and fall back to the database. I watch hit ratio, latency and database load.

**Follow-up:** *And the list endpoint with filters?* The key includes all filters and the page, in a fixed order. A version number in the key lets one increment retire all lists, and the old ones expire by TTL.

**Follow-up:** *Prices differ per user?* Then the user or price group is part of the key, or I cache the shared data and apply the price afterwards. Forgetting this leaks one user's data to another.

## Part 6: Messaging, transactions and coordination

### 31. What is Pub/Sub?

*Depth 2*

**Say:** Publishers send messages to a channel and every subscriber connected at that moment receives them. Nothing is stored, so delivery is at most once. A typical use is passing WebSocket messages between several server instances.

**Add if asked:** A subscriber needs its own connection in most clients. In a cluster, sharded Pub/Sub (`SPUBLISH`, `SSUBSCRIBE`) scales better.

### 32. Pub/Sub, list or stream?

*Depth 3*

**Say:** Pub/Sub broadcasts to whoever is listening and keeps nothing. A list is a simple queue where each item goes to one worker. A stream is a stored log: entries stay, consumer groups share the work, and unacknowledged entries can be claimed again.

### 33. How do consumer groups work?

*Depth 3*

**Say:** A group reads a stream so that each new entry goes to one consumer in it. The consumer processes it and calls `XACK`. Until then it is pending, and if the consumer dies another can take it with `XAUTOCLAIM`. So delivery is at least once and processing must be idempotent.

**Add if asked:** I trim the stream, for example with `MAXLEN`, or it grows without limit.

### 34. Redis Streams or Kafka?

*Depth 3*

**Say:** Streams are simple and fast when I already run Redis and the volume fits in memory. Kafka is built for large, durable, disk-based logs with long retention, partitions and replay by many teams.

### 35. How do transactions work?

*Depth 3*

**Say:** Commands after `MULTI` are queued and `EXEC` runs them together, with no other client in between. There is no rollback: if one command fails at run time, the others still apply. `WATCH` adds optimistic locking: if a watched key changes, `EXEC` does nothing and I retry.

### 36. Pipeline, transaction or Lua script?

*Depth 3*

**Say:** A pipeline sends many commands in one round trip and is not atomic. `MULTI`/`EXEC` is atomic but cannot use one result to decide the next step. A Lua script or function runs atomically on the server with logic in it, and must be short because it blocks others.

### 37. How do you implement a distributed lock?

*Depth 3*

**Say:** `SET lock:x <random-token> NX PX 30000`. The TTL frees the lock if the holder dies. To release, I delete only if the value is still my token, atomically, with a Lua script or `DELEX key IFEQ token` from Redis 8.4.

```lua
if redis.call("get", KEYS[1]) == ARGV[1] then
  return redis.call("del", KEYS[1])
end
return 0
```

**Add if asked:** The lock can expire while I am still working, and a failover can lose it because replication is asynchronous. Redlock, using several independent masters, reduces the failover risk but is debated. Where correctness matters I also use fencing tokens or a database constraint.

### 38. How do you do rate limiting?

*Depth 3*

**Say:** The simplest is a fixed window: `INCR` a key per user and minute, and set the expiry once, both inside a transaction or script. It allows bursts at the window edge. A sliding window with a sorted set, or a token bucket in Lua, is smoother.

**Add if asked:** `EXPIRE key 60 NX` sets the TTL only if there is none. The limited response is HTTP 429.

### 39. How do you store sessions?

*Depth 2*

**Say:** A random session ID in a secure, HTTP-only cookie, and the data in Redis under `session:{id}` with a TTL. Every app instance can read it and logout is just deleting the key.

**Follow-up:** *Why not JWT?* A JWT needs no lookup but is hard to revoke before it expires. Redis is often used for a JWT deny list or for refresh tokens.

## Part 7: Scaling and operations

### 40. How does replication work?

*Depth 2*

**Say:** A primary sends its writes to replicas asynchronously. Replicas serve reads and can be promoted. Because it is asynchronous, a replica may lag and an acknowledged write can be lost on failover.

**Add if asked:** `WAIT` makes a client wait for replica acknowledgements, which lowers the risk but does not give strong consistency.

### 41. Sentinel or Cluster?

*Depth 3*

**Say:** Sentinel gives high availability for one primary: it monitors, fails over and tells clients the new address. Cluster splits data over several primaries, each with replicas, so it scales memory and writes and also fails over. If the data fits on one machine, Sentinel or a managed service is enough.

### 42. How does Redis Cluster split data?

*Depth 3*

**Say:** There are 16384 hash slots. A key's CRC16 hash picks the slot, and each primary owns some slots. Clients follow `MOVED` and `ASK` redirects.

**Add if asked:** Multi-key operations, transactions and scripts need their keys in one slot. A hash tag such as `{user:42}:cart` and `{user:42}:profile` forces that, but overusing one tag makes a hot slot.

### 43. How do you secure Redis?

*Depth 2*

**Say:** Never expose it to the internet. Private network, ACL users with strong passwords and only the commands and keys they need, and TLS. In Docker I avoid publishing the port unless needed.

### 44. What do you monitor?

*Depth 3*

**Say:** Hit ratio from `keyspace_hits` and `keyspace_misses`, used memory, evicted and expired keys, latency, slow log, connected clients, operations per second, replication lag and persistence errors. Most of this is in `INFO`.

## Part 8: Redis in Node.js and Python

### 45. Which client do you use?

*Depth 1*

**Say:** In Node, node-redis, which Redis recommends for new projects, or ioredis, which many codebases and BullMQ use. In Python, redis-py, with `redis.asyncio` for FastAPI.

### 46. How do you manage the connection?

*Depth 2*

**Say:** One shared client per process, created at startup and closed at shutdown, not one per request. I set connect and command timeouts and handle error events. Blocking commands and subscribers get their own connections.

### 47. Show cache-aside in FastAPI.

*Depth 3*

```python
import json
from contextlib import asynccontextmanager

import redis.asyncio as redis
from fastapi import FastAPI, HTTPException, Request

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.redis = redis.from_url(
        "redis://localhost:6379", decode_responses=True,
        socket_connect_timeout=0.2, socket_timeout=0.2,
    )
    yield
    await app.state.redis.aclose()

app = FastAPI(lifespan=lifespan)

@app.get("/products/{product_id}")
async def get_product(product_id: int, request: Request):
    r = request.app.state.redis
    key = f"product:v1:{product_id}"
    try:
        if (cached := await r.get(key)) is not None:
            return json.loads(cached)
    except redis.RedisError:
        pass  # cache problem: use the database

    product = await load_product(product_id)  # your database query
    if product is None:
        raise HTTPException(404)
    try:
        await r.set(key, json.dumps(product), ex=300)
    except redis.RedisError:
        pass
    return product
```

**Say:** One pooled client for the app, a key per product, a TTL, and the database as the fallback. In real code I log the Redis errors.

**Follow-up:** *Why not the sync client in an `async def`?* It blocks the event loop, so every other request waits.

### 48. And in Node with node-redis?

*Depth 2*

```js
import { createClient } from "redis";

const client = createClient({ url: process.env.REDIS_URL });
client.on("error", (err) => console.error("redis", err));
await client.connect();

async function getOrSet(key, ttl, load) {
  const cached = await client.get(key);
  if (cached !== null) return JSON.parse(cached);
  const fresh = await load();
  await client.set(key, JSON.stringify(fresh), { EX: ttl });
  return fresh;
}
```

**Say:** A small helper that takes the key, TTL and loader. Values are strings, so I serialise to JSON.

**Add if asked:** In production I catch Redis errors and fall back to `load()`. node-redis queues commands while disconnected by default, so for a cache I consider `disableOfflineQueue: true` to fail fast. Newer versions also accept `expiration: { type: "EX", value: ttl }`.

### 49. How do you run background jobs?

*Depth 2*

**Say:** A library on top of Redis: BullMQ in Node; Celery, RQ or arq in Python. They handle retries, delays and acknowledgement. I still make jobs idempotent.

**Add if asked:** A queue needs `noeviction`, so I do not share that instance with an LRU cache.

## Part 9: Debugging and scenarios

### 50. Redis latency suddenly went up. What do you do?

*Depth 4*

**Say:** First I check whether it is Redis or the path to it: application timings against `redis-cli --latency`. Then `SLOWLOG GET` for slow commands, and `INFO` for memory, evictions, clients and persistence. Common causes are a `KEYS` or a huge range, a big key, many keys expiring together, fork for snapshots, swapping or a busy network.

**Add if asked:** `LATENCY DOCTOR` helps once latency monitoring is enabled.

### 51. Memory keeps growing.

*Depth 4*

**Say:** I look at `INFO memory`, then find what is large with `redis-cli --bigkeys` or `--memkeys` and `MEMORY USAGE`, and check for keys without a TTL using `SCAN`. Then I add TTLs, trim lists and streams, and set `maxmemory` with a suitable policy.

**Add if asked:** High fragmentation can make the process larger than the data.

### 52. The hit ratio is very low.

*Depth 4*

**Say:** I check the keys first: something unique such as a timestamp or request ID in the key, or parameters in random order. Then the TTL, and `evicted_keys` to see if memory is too small. It may also be that the traffic rarely repeats, so this should not be cached.

### 53. Users see old data after an update.

*Depth 4*

**Say:** I find every key built from that record and check that each write path deletes it, including admin tools and scripts. I check the delete happens after the commit, that it did not fail, the TTL, and whether reads come from a lagging replica. A browser or CDN cache is also possible.

### 54. Users see another user's data.

*Depth 4*

**Say:** This is urgent: I disable that cache or flush the affected keys first. The likely cause is a key without the user or tenant ID. I fix the key, add a test with two users and review the other cached endpoints.

### 55. Redis goes down. What happens to your application?

*Depth 4*

**Say:** For a cache, it should get slower, not fail. That needs short timeouts, a fallback to the database and protection so the database is not flooded, such as a circuit breaker or a concurrency limit. If sessions, locks or queues are there, it is a real dependency and needs replication and failover.

**Add if asked:** For rate limiting I decide in advance whether to allow or block requests when Redis is down.

### 56. The database is overloaded right after a Redis restart.

*Depth 4*

**Say:** The cache is cold, so every request misses. I limit concurrent rebuilds, warm the most used keys, let traffic return gradually, and consider persistence or a replica so the next restart is warm.

### 57. One key gets most of the traffic.

*Depth 4*

**Say:** That is a hot key, and Cluster does not help because a key lives on one node. I cache it for a few seconds inside the application, use client-side caching, read from replicas, or keep several copies under different keys.

**Add if asked:** `redis-cli --hotkeys` needs an LFU policy.

### 58. You must delete millions of keys with one prefix.

*Depth 3*

**Say:** `SCAN` with `MATCH` in batches, then `UNLINK`, which frees memory in the background. Not `KEYS` and not `FLUSHALL`. In a cluster I repeat this on every primary. If this is a regular need, a version number in the key is better.

### 59. Writes fail with "OOM command not allowed".

*Depth 3*

**Say:** Memory reached `maxmemory` and Redis could not evict: the policy is `noeviction`, or it is `volatile-*` and no keys have a TTL. I free or add memory, then fix the policy or the missing TTLs.

### 60. You get "WRONGTYPE Operation against a key".

*Depth 2*

**Say:** The command does not match the type stored at the key, for example `GET` on a list. I check with `TYPE` and look for two features using the same key name.

### 61. A counter or stock value is wrong under load.

*Depth 3*

**Say:** Probably a read-modify-write in application code. I use `INCR` or `DECR`, or a Lua script that checks stock and decrements in one step. For money or real stock, the database stays the authority.

### 62. A job was processed twice.

*Depth 3*

**Say:** That is expected with at-least-once delivery: the worker finished but did not acknowledge in time. I make the job idempotent, for example with a unique constraint or `SET done:{job-id} 1 NX EX 86400` as a guard.

**Add if asked:** A guard set before the work can skip a job that then fails. A database constraint in the same transaction as the work is stronger.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Redis Crash Course](https://www.youtube.com/watch?v=jgpVdJB2sKQ) by Web Dev Simplified and [Redis Crash Course (Hindi)](https://www.youtube.com/watch?v=Vx2zPMPvmug) by Piyush Garg, with corrections and additions.

</div>
