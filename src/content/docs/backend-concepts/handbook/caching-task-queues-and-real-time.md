---
title: "Caching, task queues and real time"
description: "Keep your most used spices on the kitchen counter instead of walking to the store each time."
head: [{"tag":"title","content":"Caching, task queues and real time | Backend Concepts notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"7. Caching, task queues and real time","order":7}
---

<nav class="doc-tabs" aria-label="Backend Concepts documents" data-pagefind-ignore><a href="/backend-concepts/handbook/" aria-current="true">Handbook</a><a href="/backend-concepts/interview/">Interview</a><a href="/backend-concepts/visual/">Visual guide</a><a href="/backend-concepts/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python, SQL and Go examples</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Backend_Concepts_Learning_Handbook.pdf">Handbook PDF</a></p>

Three ways to feel fast: keep answers ready (caching), move slow work out of the request (queues), and let the server speak first (real time).

## 7.1 What caching is

:::tip[In simple words]
Keep your most used spices on the kitchen counter instead of walking to the store each time.
:::

:::note[Technical definition]
**Caching** keeps a **subset** of the primary data in a place that is faster to access, to reduce the time and effort of getting a result.
:::

A **cache hit** means the data was found. A **cache miss** means it was not, so the slow path runs and the result is usually saved for next time. The **hit ratio** is hits / (hits + misses); a low ratio means the cache is not earning its cost.

Cache when you would otherwise repeat **heavy computation** or **heavy data transfer**:

| Example | Work avoided | Where the copy lives |
|---|---|---|
| Google Search | Ranking the same query again | Distributed in-memory cache |
| Netflix | Sending video across the world | CDN edge servers |
| X (Twitter) trending | Analysing all posts again | In-memory key-value store |

Trends change slowly, so a slightly old answer is safe. Netflix encodes each film in several qualities (1080p, 720p, 480p) and stores in each region only what people there are likely to watch.

You meet caches at three levels: **network** (CDN, DNS), **hardware** (CPU caches, RAM) and **software** (Redis, Memcached).

## 7.2 Network caches: CDN and DNS

:::tip[In simple words]
A CDN is a chain of local warehouses. DNS is the internet's phone book, and everyone remembers recent numbers.
:::

:::note[Technical definition]
A **CDN** serves cached copies from **edge servers** grouped in **PoPs** (Points of Presence) near users. The **origin** holds everything. **DNS** turns a domain name into an IP address and caches the answer at several layers.
:::

On a CDN hit the edge server replies. On a miss it fetches from the origin, keeps a copy and then replies. **TTL (Time To Live)** says how long a copy may be used before a fresh one is fetched. The headers that set it are in chapter 2; CDNs as a scaling tool are in chapter 9.

A full DNS lookup goes: browser cache, operating system cache, **recursive resolver** (from your ISP, Google or Cloudflare), **root** server, **TLD** server (`.com`), then the domain's **authoritative name server**, which knows the IP. Any cache hit ends the search early.

:::caution[Good to know]{icon="add-document"}
There are 13 named root server identities (A to M), each copied to many machines. DNS records have a TTL too, so a changed record takes time to be seen everywhere.
:::

## 7.3 Hardware caches

:::tip[In simple words]
RAM is your work desk: quick, small, cleared when power goes. A disk is the filing cabinet: bigger, slower, permanent.
:::

:::note[Technical definition]
**L1, L2 and L3** are small, fast memories close to the CPU; L3 is usually shared between cores. Behind them come **RAM** (volatile) and **secondary storage** (persistent).
:::

| Where | Rough access time | Rough size |
|---|---|---|
| L1 / L2 / L3 | 1 ns / a few ns / tens of ns | KB to MB |
| RAM | about 100 ns | GBs |
| SSD | about 100 microseconds | hundreds of GB and more |
| Hard disk | about 10 ms | TBs |

Reading an array in order is fast because memory arrives in **cache lines** (commonly 64 bytes) and the CPU **prefetches** the next ones.

## 7.4 Redis and Memcached

:::tip[In simple words]
A very fast box where you put a value under a name and get it back by that name.
:::

:::note[Technical definition]
**Redis** and **Memcached** are **in-memory, key-value, NoSQL** stores: data lives in RAM, there are no tables or joins, and no strict schema. AWS ElastiCache is a managed version.
:::

Values can be strings, numbers, lists, JSON and more, depending on the product. Redis can also **persist** data to disk and load it at startup: **RDB** snapshots, an **AOF** (append-only file) of writes, both, or neither. A crash can still lose the newest writes.

**Trap:** Memcached is a pure cache. It does not save data for durability.

:::caution[Good to know]{icon="add-document"}
**Valkey** is an open source fork of Redis 7.2.4, created after Redis changed its licence in 2024. Redis 8 added an open source option (AGPLv3) again. To learn, install either and cache one slow query.
:::

## 7.5 Caching strategies

:::tip[In simple words]
Cache-aside fills the shelf when someone asks. Write-through updates the shelf every time the original changes.
:::

:::note[Technical definition]
**Cache-aside** (lazy caching) reads the cache first and, on a miss, reads the database and stores the result. **Write-through** writes the database and the cache in the same flow.
:::

```python
def get_product(product_id, cache, db):
    key = f"product:{product_id}"
    cached = cache.get(key)
    if cached is not None:
        return cached, "hit"
    product = db[product_id]                  # the slow read
    cache.set(key, product, ttl=60)
    return product, "miss"
```

| | Cache-aside | Write-through |
|---|---|---|
| Filled | On first read | On every write |
| First read | Slow | Already cached after a write |
| Write cost | Normal | Higher |
| Staleness | Possible until TTL or delete | Fresh, if both writes succeed |
| Stores unused data | No | Possibly |

With cache-aside, a common rule is: update the database, then **delete** the cached key. This is **event-based invalidation**; letting a TTL run out is **time-based invalidation**. Always keep a TTL as a safety net, because another tool may change the database.

:::caution[Good to know]{icon="add-document"}
In **read-through** the cache itself loads missing data. In **write-behind** you write to the cache now and the database later: this suits frequent small writes such as view counters, but data is lost if the cache fails before the database write. A **cache stampede** is many requests rebuilding one expired popular key together. Fix it by letting one request rebuild, or by adding random jitter to TTLs.
:::

## 7.6 Eviction

:::tip[In simple words]
The shelf is small. To add something new, something old must go.
:::

:::note[Technical definition]
An **eviction policy** decides which key to remove when memory is full. **Expiry** is different: a key is removed because its TTL ended, even if memory is free.
:::

| Policy | Removes | Redis name |
|---|---|---|
| No eviction | Nothing; new writes fail | `noeviction` (default) |
| LRU | Key used longest ago | `allkeys-lru`, `volatile-lru` |
| LFU | Key used least often | `allkeys-lfu`, `volatile-lfu` |
| TTL | Key that expires soonest | `volatile-ttl` |
| Random | Any key | `allkeys-random`, `volatile-random` |

`allkeys-*` considers every key; `volatile-*` only keys with a TTL. You set `maxmemory` and `maxmemory-policy`. Redis samples a few keys, so its LRU and LFU are approximate. `allkeys-lru` is a sensible start. Redis 8.6 also added LRM (least recently **modified**) policies.

## 7.7 Where a backend uses a cache

| Use | How | Watch out for |
|---|---|---|
| Heavy query results | Cache a dashboard query for an hour | Update or delete the entry when data changes |
| Read-heavy data | Product pages, user profiles | Check price and stock in the database at checkout |
| Sessions | Look up the token in Redis on each call | Lost store means users are logged out |
| External APIs | One weather answer shared for an hour | Saves money and the provider's rate limit |
| Rate limiting | Count requests per client | See below |

**Rate limiting** is usually middleware. It identifies the client, adds 1 to a counter that expires with the window, and returns **429 Too Many Requests** above the limit. Redis fits because a counter in the main database would add latency and load to every request.

**Trap:** `X-Forwarded-For` can be faked by the client. Trust only the address added by your own proxy, or limit by user ID. A fixed window also allows a double burst at its boundary; **sliding window** and **token bucket** smooth that out.

## 7.8 Background jobs: why

:::tip[In simple words]
At a coffee shop you pay, get a token and step aside. The cashier does not make the coffee while the line waits.
:::

:::note[Technical definition]
A **background job** is code that runs **outside the request-response cycle**.
:::

Take signup. The server saves the user and calls an email provider (Resend, Brevo, Mailgun) to send a verification link. If the provider is down during the request, either signup fails, or it succeeds and the screen wrongly says "email sent".

The fix: serialize the task to JSON, push it to a queue and reply at once with `201`. A worker sends the email.

:::caution[Good to know]{icon="add-document"}
Use **202 Accepted** when queuing the work is the main job of the endpoint.
:::

Good candidates: **emails**, **image and video processing** (heavy CPU), **reports** (scheduled), and **push notifications** (your backend sends the phone's **device token** to Google's or Apple's push service). Keep work in the request if the user needs its result now.

## 7.9 Inside a task queue

:::tip[In simple words]
The waiter clips an order slip on the rail, the rail holds it, and a cook takes the next one.
:::

:::note[Technical definition]
A **task queue** manages and distributes background jobs through a **producer**, a **broker** and a **consumer** (worker).
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 7.9 Inside a task queue" style="--w:916px"><svg id="d88392bbf321e" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 916.15625px;" viewBox="0 0.087310791015625 916.15625 77.82537841796875" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d88392bbf321e{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d88392bbf321e .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d88392bbf321e .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d88392bbf321e .error-icon{fill:var(--d-fill-3);}#d88392bbf321e .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d88392bbf321e .edge-thickness-normal{stroke-width:1px;}#d88392bbf321e .edge-thickness-thick{stroke-width:3.5px;}#d88392bbf321e .edge-pattern-solid{stroke-dasharray:0;}#d88392bbf321e .edge-thickness-invisible{stroke-width:0;fill:none;}#d88392bbf321e .edge-pattern-dashed{stroke-dasharray:3;}#d88392bbf321e .edge-pattern-dotted{stroke-dasharray:2;}#d88392bbf321e .marker{fill:var(--d-line);stroke:var(--d-line);}#d88392bbf321e .marker.cross{stroke:var(--d-line);}#d88392bbf321e svg{font-family:Inter Variable;font-size:14px;}#d88392bbf321e p{margin:0;}#d88392bbf321e .label{font-family:Inter Variable;color:var(--d-text);}#d88392bbf321e .cluster-label text{fill:var(--d-text);}#d88392bbf321e .cluster-label span{color:var(--d-text);}#d88392bbf321e .cluster-label span p{background-color:transparent;}#d88392bbf321e .label text,#d88392bbf321e span{fill:var(--d-text);color:var(--d-text);}#d88392bbf321e .node rect,#d88392bbf321e .node circle,#d88392bbf321e .node ellipse,#d88392bbf321e .node polygon,#d88392bbf321e .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d88392bbf321e .rough-node .label text,#d88392bbf321e .node .label text,#d88392bbf321e .image-shape .label,#d88392bbf321e .icon-shape .label{text-anchor:middle;}#d88392bbf321e .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d88392bbf321e .rough-node .label,#d88392bbf321e .node .label,#d88392bbf321e .image-shape .label,#d88392bbf321e .icon-shape .label{text-align:center;}#d88392bbf321e .node.clickable{cursor:pointer;}#d88392bbf321e .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d88392bbf321e .arrowheadPath{fill:#0b0b0b;}#d88392bbf321e .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d88392bbf321e .flowchart-link{stroke:var(--d-line);fill:none;}#d88392bbf321e .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d88392bbf321e .edgeLabel p{background-color:var(--d-fill-3);}#d88392bbf321e .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d88392bbf321e .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d88392bbf321e .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d88392bbf321e .cluster text{fill:var(--d-text);}#d88392bbf321e .cluster span{color:var(--d-text);}#d88392bbf321e .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d88392bbf321e .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d88392bbf321e div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d88392bbf321e .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d88392bbf321e rect.text{fill:none;stroke-width:0;}#d88392bbf321e .icon-shape,#d88392bbf321e .image-shape{background-color:var(--d-fill-3);text-align:center;}#d88392bbf321e .icon-shape p,#d88392bbf321e .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d88392bbf321e .icon-shape .label rect,#d88392bbf321e .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d88392bbf321e .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d88392bbf321e .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d88392bbf321e .node .neo-node{stroke:var(--d-border);}#d88392bbf321e [data-look="neo"].node rect,#d88392bbf321e [data-look="neo"].cluster rect,#d88392bbf321e [data-look="neo"].node polygon{stroke:url(#d88392bbf321e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d88392bbf321e [data-look="neo"].swimlane.cluster rect{filter:none;}#d88392bbf321e [data-look="neo"].node path{stroke:url(#d88392bbf321e-gradient);stroke-width:1px;}#d88392bbf321e [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d88392bbf321e [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d88392bbf321e [data-look="neo"].node circle{stroke:url(#d88392bbf321e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d88392bbf321e [data-look="neo"].node circle .state-start{fill:#000000;}#d88392bbf321e [data-look="neo"].icon-shape .icon{fill:url(#d88392bbf321e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d88392bbf321e [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d88392bbf321e-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d88392bbf321e :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d88392bbf321e_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d88392bbf321e_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d88392bbf321e_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d88392bbf321e_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d88392bbf321e_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d88392bbf321e_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d88392bbf321e_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d88392bbf321e_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d88392bbf321e_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d88392bbf321e_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d88392bbf321e_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d88392bbf321e_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M192.469,39L204.974,39C217.479,39,242.49,39,266.833,39C291.177,39,314.854,39,326.693,39L338.531,39" id="d88392bbf321e-L_P_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_P_B_0" data-points="W3sieCI6MTkyLjQ2ODc1LCJ5IjozOX0seyJ4IjoyNjcuNSwieSI6Mzl9LHsieCI6MzQyLjUzMTI1LCJ5IjozOX1d" data-look="classic" marker-end="url(#d88392bbf321e_flowchart-v2-pointEnd)"></path><path d="M400.938,32.913L412.462,30.511C423.987,28.109,447.036,23.304,469.425,22.372C491.814,21.441,513.542,24.381,524.406,25.851L535.271,27.322" id="d88392bbf321e-L_B_W_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_W_0" data-points="W3sieCI6NDAwLjkzNzUsInkiOjMyLjkxMzAxOTMwMjU2NTczfSx7IngiOjQ3MC4wODU5Mzc1LCJ5IjoxOC41fSx7IngiOjUzOS4yMzQzNzUsInkiOjI3Ljg1ODE2NzAwMTkwODN9XQ==" data-look="classic" marker-end="url(#d88392bbf321e_flowchart-v2-pointEnd)"></path><path d="M539.234,50.142L527.71,51.702C516.185,53.261,493.135,56.381,470.739,55.674C448.342,54.968,426.598,50.435,415.725,48.169L404.853,45.903" id="d88392bbf321e-L_W_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_W_B_0" data-points="W3sieCI6NTM5LjIzNDM3NSwieSI6NTAuMTQxODMyOTk4MDkxN30seyJ4Ijo0NzAuMDg1OTM3NSwieSI6NTkuNX0seyJ4Ijo0MDAuOTM3NSwieSI6NDUuMDg2OTgwNjk3NDM0Mjd9XQ==" data-look="classic" marker-end="url(#d88392bbf321e_flowchart-v2-pointEnd)"></path><path d="M703.891,39L708.057,39C712.224,39,720.557,39,728.224,39C735.891,39,742.891,39,746.391,39L749.891,39" id="d88392bbf321e-L_W_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_W_E_0" data-points="W3sieCI6NzAzLjg5MDYyNSwieSI6Mzl9LHsieCI6NzI4Ljg5MDYyNSwieSI6Mzl9LHsieCI6NzUzLjg5MDYyNSwieSI6Mzl9XQ==" data-look="classic" marker-end="url(#d88392bbf321e_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(267.5, 39)"><g class="label" data-id="L_P_B_0" transform="translate(-50.03125, -10.5)"><foreignObject width="100.0625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>enqueue JSON</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(469.66706, 18.58731)"><g class="label" data-id="L_B_W_0" transform="translate(-29.09375, -10.5)"><foreignObject width="58.1875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>dequeue</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(469.66706, 59.41269)"><g class="label" data-id="L_W_B_0" transform="translate(-44.1484375, -10.5)"><foreignObject width="88.296875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>acknowledge</p></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_W_E_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d88392bbf321e-flowchart-P-0" data-look="classic" transform="translate(100.234375, 39)"><rect class="basic label-container" style="" x="-92.234375" y="-25.5" width="184.46875" height="51"></rect><g class="label" style="" transform="translate(-62.234375, -10.5)"><rect></rect><foreignObject width="124.46875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Producer: your API</p></span></div></foreignObject></g></g><g class="node default" id="d88392bbf321e-flowchart-B-1" data-look="classic" transform="translate(371.734375, 39)"><path d="M0,7.961322201397172 a29.203125,7.961322201397172 0,0,0 58.40625,0 a29.203125,7.961322201397172 0,0,0 -58.40625,0 l0,43.961322201397174 a29.203125,7.961322201397172 0,0,0 58.40625,0 l0,-43.961322201397174" class="basic label-container outer-path" style="" transform="translate(-29.203125, -29.941983302095757)"></path><g class="label" style="" transform="translate(-21.703125, -0.5)"><rect></rect><foreignObject width="43.40625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Broker</p></span></div></foreignObject></g></g><g class="node default" id="d88392bbf321e-flowchart-W-3" data-look="classic" transform="translate(621.5625, 39)"><rect class="basic label-container" style="" x="-82.328125" y="-25.5" width="164.65625" height="51"></rect><g class="label" style="" transform="translate(-52.328125, -10.5)"><rect></rect><foreignObject width="104.65625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Worker process</p></span></div></foreignObject></g></g><g class="node default" id="d88392bbf321e-flowchart-E-7" data-look="classic" transform="translate(831.0234375, 39)"><rect class="basic label-container" style="" x="-77.1328125" y="-25.5" width="154.265625" height="51"></rect><g class="label" style="" transform="translate(-47.1328125, -10.5)"><rect></rect><foreignObject width="94.265625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Email provider</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d88392bbf321e-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d88392bbf321e-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d88392bbf321e-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

| Part | Job |
|---|---|
| Producer | Collects the data, serializes it, **enqueues** the task |
| Broker | Stores tasks until a worker is free: RabbitMQ, Redis, Amazon SQS |
| Consumer | Separate process: **dequeues**, deserializes, runs the registered **handler** |

Libraries: **Celery** (Python), **BullMQ** (Node.js), **Asynq** (Go). BullMQ and Asynq need Redis; Celery works with RabbitMQ, Redis or SQS. Emails and push can each have their own queue and workers.

Keep payloads small: send an ID or a file location, not the image. Never put passwords in a payload.

**Trap:** Redis **Pub/Sub** is not a durable task queue. A message published while nobody listens is lost. Queue libraries use other Redis structures; for your own queue use **Redis Streams**. Also, one SQS queue lives in one AWS region.

## 7.10 Acknowledgements, visibility timeout and retries

:::tip[In simple words]
A library lends you a book for two weeks. If it does not come back, it is offered to someone else.
:::

:::note[Technical definition]
An **acknowledgement** tells the queue a task is done and can be removed. The **visibility timeout** is how long a taken task stays hidden; without an acknowledgement in that time it goes to another worker.
:::

A run of `cache_and_queue.py`, where the first worker crashes after sending the email:

```text
QUEUE
  t= 0: try 1, email sent, crash before ack
  t=10: nothing visible, task-7 is hidden
  t=30: try 2, duplicate, skipped, acknowledged
  emails sent: 1, tasks left: 0
```

Acknowledge **before** running and a crash loses the task. Acknowledge **after** and it may run twice. If the timeout is shorter than the job, a healthy worker's task is also given out twice. SQS hides a message for 30 seconds by default (12 hours at most); Celery on Redis uses 1 hour; RabbitMQ redelivers when the connection closes; BullMQ uses a lock that the worker renews. Celery acknowledges before running unless you set `task_acks_late`.

A failed task is retried with **exponential backoff**: wait 1, 2, 4, 8, then 16 minutes, so retry 5 comes 31 minutes after the first failure. Stop at a maximum.

:::caution[Good to know]{icon="add-document"}
Add **jitter** so thousands of tasks do not retry together. Move exhausted tasks to a **dead-letter queue** for a person to inspect. Do not retry errors that can never succeed, such as an invalid address. Check that late retries do not outlive a 15-minute link.
:::

## 7.11 Types of background tasks

| Type | Trigger | Example |
|---|---|---|
| **One-off** | An event | Welcome email, password reset |
| **Recurring** | Time (cron) | Nightly report, deleting old sessions |
| **Chain** | A parent task succeeds | Encode video, then thumbnails and transcript in parallel, then resize thumbnails |
| **Batch** | One action creates many tasks | Weekly report for every user; deleting an account and all its data |

If a parent fails, its children do not start. In the video case the browser uploads straight to storage with a pre-signed URL (chapter 10). In cron, `0 0 * * *` is every midnight and `0 12 * * 0` is Sunday noon.

:::caution[Good to know]{icon="add-document"}
Run only one scheduler, or use a lock, or the same job is queued twice. For a deletion grace period, mark the account "pending deletion" and check that flag later.
:::

## 7.12 Designing tasks for scale

:::tip[In simple words]
Pressing the lift button twice does not call two lifts. A task should be just as safe to repeat.
:::

:::note[Technical definition]
A task is **idempotent** if running it several times has the same effect as running it once.
:::

| Concern | What to do |
|---|---|
| Idempotency | Do database work in one transaction, so a failed try rolls back fully |
| Error handling | Log the task ID, input and cause; re-raise so the queue knows it failed |
| Monitoring | Queue length, successes, failures and reasons, duration; Prometheus and Grafana |
| Scaling | Add workers without code changes; check database connections too |
| Ordering | Parallel workers and retries break order; use a FIFO queue if it matters |
| Rate limiting | Cap calls to external services, for example 10 per second |

**Trap:** A transaction cannot un-send an email or refund a charge. Record what was done, or send the provider an **idempotency key**.

:::caution[Good to know]{icon="add-document"}
Saving a user and then queuing a task are two steps, and either can fail. The **transactional outbox** writes the task into a database table in the same transaction; a relay then moves it to the queue.
:::

Best practices: **small tasks** with one job each, so only the failed step repeats; **short tasks**, for example 100,000 rows as 100 tasks of 1,000; good logs; and **alerts** on queue length and worker health.

## 7.13 Real time: polling and long polling

:::tip[In simple words]
Polling is a child asking "are we there yet?" every few seconds.
:::

:::note[Technical definition]
In HTTP the client always starts. **Polling** repeats a request at a fixed interval. **Long polling** holds the request open until there is news or a timeout, then the client asks again.
:::

Two people view the same task board. One moves a card and the other should see it live, but the server cannot start a conversation.

| Polling interval | Average delay | Load with 10,000 open boards |
|---|---|---|
| 3 s | 1.5 s | about 3,333 requests per second |
| 1 s | 0.5 s | 10,000 requests per second |

Average delay is half the interval. Cost follows the number of **users**, not events, and each poll passes the load balancer, auth, logging and database. On phones it also wakes the radio and drains the battery. It is still fine for a small internal tool.

Long polling (RFC 6202) reduces waste, but has a **gap** between one response and the next request. Average latency is near one network transit, the worst case more than three. The gap means delay; data is lost only if the server does not keep events from that window.

## 7.14 Server-Sent Events

:::tip[In simple words]
A radio broadcast. You tune in once and the station keeps talking, but you cannot talk back.
:::

:::note[Technical definition]
**SSE** is a normal HTTP GET whose response stays open, with `Content-Type: text/event-stream`. The server writes text messages when it has news.
:::

```text
retry: 3000

id: 58
event: task_moved
data: {"task": 7, "to": "in_progress"}
```

A blank line ends a message. The browser's `EventSource` **reconnects by itself** and sends `Last-Event-ID`, so the server can replay what was missed. The server must keep recent events for this to work, and a page reload forgets the ID unless you save it.

SSE is one-way: the client sends its own changes in normal requests. That is enough for notifications, feeds and **LLM answers streamed token by token**. LinkedIn used it for messaging; Uber started on it and later moved to gRPC.

:::caution[Good to know]{icon="add-document"}
On HTTP/1.1 browsers allow about 6 connections per domain across tabs; HTTP/2 raises this. `EventSource` cannot set an `Authorization` header, so use cookies or read the stream with `fetch`. Turn off proxy buffering for this route.
:::

## 7.15 WebSockets

:::tip[In simple words]
A phone call. Once connected, both sides can talk at any time.
:::

:::note[Technical definition]
A **WebSocket** is a two-way connection that starts as an HTTP GET with `Upgrade: websocket` and, after **101 Switching Protocols**, carries **frames** instead of HTTP messages.
:::

| | Polling | Long polling | SSE | WebSocket |
|---|---|---|---|---|
| Server speaks first | No | Partly | Yes | Yes |
| Direction | Client asks | Client asks | Server to client | Both |
| Browser reconnects itself | n/a | No | Yes | No |

**Handshake.** The server joins `Sec-WebSocket-Key` with a fixed string, takes SHA-1, Base64-encodes it and returns `Sec-WebSocket-Accept`. This proves it understood the upgrade. It is **not** authentication, so also check the `Origin` header and log the user in.

**Frames.** Each has a FIN bit, an **opcode** (0 continuation, 1 text, 2 binary, 8 close, 9 ping, 10 pong), a MASK bit, a length and the payload. A small server frame has a 2-byte header. A client frame has 6, because of a 4-byte mask.

**Masking.** Browser frames are XORed with a new random key, sent in clear text. It stops a malicious page from choosing the exact bytes on the wire and poisoning caching proxies. It is not encryption; use `wss://` for privacy.

**Heartbeat.** An idle connection and a dead one look the same to TCP. Send **ping**, expect **pong**, and close if nothing returns, commonly within 30 seconds. Ping more often than the load balancer's idle timeout.

## 7.16 How many connections can one server hold?

:::tip[In simple words]
Keep adding phone calls until something breaks, fix it, and try again.
:::

:::note[Technical definition]
Idle connections are limited first by **file descriptors**, then (in a load test) by the client's **ephemeral ports**, then by **memory**.
:::

1. **File descriptors.** Every socket uses one. With the limit (`ulimit -n`, soft and hard) at 1,024 the test server accepted 1,017 connections, because 7 were in use. Health checks still passed while new clients timed out. Raise the limit and alert on it. The default depends on the runtime: Go raises its own soft limit up to the hard limit, Python does not.
2. **Client ports.** A TCP connection is identified by source IP, source port, destination IP and destination port. One client address had 28,232 ports (32,768 to 60,999), 42 in use, so it stopped at 28,190. Three client addresses held 75,000.
3. **Memory.** In that Go test each idle connection cost about 10 KB of heap, so a million needs roughly 10 GB plus kernel memory. Very large servers avoid one goroutine per socket and use **epoll** directly.

**Trap:** "A server can hold only 65,000 connections" is false. The server uses one port for all of them.

## 7.17 Real time on several servers

:::tip[In simple words]
A phone call is on one phone. A colleague in another room cannot speak into it, so the offices need a shared announcement channel.
:::

:::note[Technical definition]
An open connection is **state in one process**. Instances share events through **publish/subscribe**: each publishes to a topic, and every subscribed instance writes to its own connections.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 7.17 Real time on several servers" style="--w:1064px"><svg id="da5f16b7ad9f9" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 1063.828125px;" viewBox="0 0 1063.828125 67" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#da5f16b7ad9f9{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#da5f16b7ad9f9 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#da5f16b7ad9f9 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#da5f16b7ad9f9 .error-icon{fill:var(--d-fill-3);}#da5f16b7ad9f9 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#da5f16b7ad9f9 .edge-thickness-normal{stroke-width:1px;}#da5f16b7ad9f9 .edge-thickness-thick{stroke-width:3.5px;}#da5f16b7ad9f9 .edge-pattern-solid{stroke-dasharray:0;}#da5f16b7ad9f9 .edge-thickness-invisible{stroke-width:0;fill:none;}#da5f16b7ad9f9 .edge-pattern-dashed{stroke-dasharray:3;}#da5f16b7ad9f9 .edge-pattern-dotted{stroke-dasharray:2;}#da5f16b7ad9f9 .marker{fill:var(--d-line);stroke:var(--d-line);}#da5f16b7ad9f9 .marker.cross{stroke:var(--d-line);}#da5f16b7ad9f9 svg{font-family:Inter Variable;font-size:14px;}#da5f16b7ad9f9 p{margin:0;}#da5f16b7ad9f9 .label{font-family:Inter Variable;color:var(--d-text);}#da5f16b7ad9f9 .cluster-label text{fill:var(--d-text);}#da5f16b7ad9f9 .cluster-label span{color:var(--d-text);}#da5f16b7ad9f9 .cluster-label span p{background-color:transparent;}#da5f16b7ad9f9 .label text,#da5f16b7ad9f9 span{fill:var(--d-text);color:var(--d-text);}#da5f16b7ad9f9 .node rect,#da5f16b7ad9f9 .node circle,#da5f16b7ad9f9 .node ellipse,#da5f16b7ad9f9 .node polygon,#da5f16b7ad9f9 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#da5f16b7ad9f9 .rough-node .label text,#da5f16b7ad9f9 .node .label text,#da5f16b7ad9f9 .image-shape .label,#da5f16b7ad9f9 .icon-shape .label{text-anchor:middle;}#da5f16b7ad9f9 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#da5f16b7ad9f9 .rough-node .label,#da5f16b7ad9f9 .node .label,#da5f16b7ad9f9 .image-shape .label,#da5f16b7ad9f9 .icon-shape .label{text-align:center;}#da5f16b7ad9f9 .node.clickable{cursor:pointer;}#da5f16b7ad9f9 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#da5f16b7ad9f9 .arrowheadPath{fill:#0b0b0b;}#da5f16b7ad9f9 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#da5f16b7ad9f9 .flowchart-link{stroke:var(--d-line);fill:none;}#da5f16b7ad9f9 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#da5f16b7ad9f9 .edgeLabel p{background-color:var(--d-fill-3);}#da5f16b7ad9f9 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#da5f16b7ad9f9 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#da5f16b7ad9f9 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#da5f16b7ad9f9 .cluster text{fill:var(--d-text);}#da5f16b7ad9f9 .cluster span{color:var(--d-text);}#da5f16b7ad9f9 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#da5f16b7ad9f9 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#da5f16b7ad9f9 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#da5f16b7ad9f9 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#da5f16b7ad9f9 rect.text{fill:none;stroke-width:0;}#da5f16b7ad9f9 .icon-shape,#da5f16b7ad9f9 .image-shape{background-color:var(--d-fill-3);text-align:center;}#da5f16b7ad9f9 .icon-shape p,#da5f16b7ad9f9 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#da5f16b7ad9f9 .icon-shape .label rect,#da5f16b7ad9f9 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#da5f16b7ad9f9 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#da5f16b7ad9f9 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#da5f16b7ad9f9 .node .neo-node{stroke:var(--d-border);}#da5f16b7ad9f9 [data-look="neo"].node rect,#da5f16b7ad9f9 [data-look="neo"].cluster rect,#da5f16b7ad9f9 [data-look="neo"].node polygon{stroke:url(#da5f16b7ad9f9-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#da5f16b7ad9f9 [data-look="neo"].swimlane.cluster rect{filter:none;}#da5f16b7ad9f9 [data-look="neo"].node path{stroke:url(#da5f16b7ad9f9-gradient);stroke-width:1px;}#da5f16b7ad9f9 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#da5f16b7ad9f9 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#da5f16b7ad9f9 [data-look="neo"].node circle{stroke:url(#da5f16b7ad9f9-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#da5f16b7ad9f9 [data-look="neo"].node circle .state-start{fill:#000000;}#da5f16b7ad9f9 [data-look="neo"].icon-shape .icon{fill:url(#da5f16b7ad9f9-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#da5f16b7ad9f9 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#da5f16b7ad9f9-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#da5f16b7ad9f9 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="da5f16b7ad9f9_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="da5f16b7ad9f9_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="da5f16b7ad9f9_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="da5f16b7ad9f9_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="da5f16b7ad9f9_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="da5f16b7ad9f9_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="da5f16b7ad9f9_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="da5f16b7ad9f9_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="da5f16b7ad9f9_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="da5f16b7ad9f9_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="da5f16b7ad9f9_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="da5f16b7ad9f9_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M136.219,33.5L146.641,33.5C157.063,33.5,177.906,33.5,198.083,33.5C218.26,33.5,237.771,33.5,247.526,33.5L257.281,33.5" id="da5f16b7ad9f9-L_A_I1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_I1_0" data-points="W3sieCI6MTM2LjIxODc1LCJ5IjozMy41fSx7IngiOjE5OC43NSwieSI6MzMuNX0seyJ4IjoyNjEuMjgxMjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#da5f16b7ad9f9_flowchart-v2-pointEnd)"></path><path d="M387.281,33.5L401.434,33.5C415.586,33.5,443.891,33.5,471.529,33.5C499.167,33.5,526.138,33.5,539.624,33.5L553.109,33.5" id="da5f16b7ad9f9-L_I1_T_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_I1_T_0" data-points="W3sieCI6Mzg3LjI4MTI1LCJ5IjozMy41fSx7IngiOjQ3Mi4xOTUzMTI1LCJ5IjozMy41fSx7IngiOjU1Ny4xMDkzNzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#da5f16b7ad9f9_flowchart-v2-pointEnd)"></path><path d="M660.516,33.5L664.682,33.5C668.849,33.5,677.182,33.5,684.849,33.5C692.516,33.5,699.516,33.5,703.016,33.5L706.516,33.5" id="da5f16b7ad9f9-L_T_I2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_T_I2_0" data-points="W3sieCI6NjYwLjUxNTYyNSwieSI6MzMuNX0seyJ4Ijo2ODUuNTE1NjI1LCJ5IjozMy41fSx7IngiOjcxMC41MTU2MjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#da5f16b7ad9f9_flowchart-v2-pointEnd)"></path><path d="M839.359,33.5L846.755,33.5C854.151,33.5,868.943,33.5,883.068,33.5C897.193,33.5,910.651,33.5,917.38,33.5L924.109,33.5" id="da5f16b7ad9f9-L_I2_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_I2_B_0" data-points="W3sieCI6ODM5LjM1OTM3NSwieSI6MzMuNX0seyJ4Ijo4ODMuNzM0Mzc1LCJ5IjozMy41fSx7IngiOjkyOC4xMDkzNzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#da5f16b7ad9f9_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(198.75, 33.5)"><g class="label" data-id="L_A_I1_0" transform="translate(-37.53125, -10.5)"><foreignObject width="75.0625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>moves task</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(472.1953125, 33.5)"><g class="label" data-id="L_I1_T_0" transform="translate(-59.9140625, -10.5)"><foreignObject width="119.828125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>publish board-412</p></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_T_I2_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(883.734375, 33.5)"><g class="label" data-id="L_I2_B_0" transform="translate(-19.375, -10.5)"><foreignObject width="38.75" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>frame</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="da5f16b7ad9f9-flowchart-A-0" data-look="classic" transform="translate(72.109375, 33.5)"><rect class="basic label-container" style="" x="-64.109375" y="-25.5" width="128.21875" height="51"></rect><g class="label" style="" transform="translate(-34.109375, -10.5)"><rect></rect><foreignObject width="68.21875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Browser A</p></span></div></foreignObject></g></g><g class="node default" id="da5f16b7ad9f9-flowchart-I1-1" data-look="classic" transform="translate(324.28125, 33.5)"><rect class="basic label-container" style="" x="-63" y="-25.5" width="126" height="51"></rect><g class="label" style="" transform="translate(-33, -10.5)"><rect></rect><foreignObject width="66" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Instance 1</p></span></div></foreignObject></g></g><g class="node default" id="da5f16b7ad9f9-flowchart-T-3" data-look="classic" transform="translate(608.8125, 33.5)"><rect class="basic label-container" style="" x="-51.703125" y="-25.5" width="103.40625" height="51"></rect><g class="label" style="" transform="translate(-21.703125, -10.5)"><rect></rect><foreignObject width="43.40625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Broker</p></span></div></foreignObject></g></g><g class="node default" id="da5f16b7ad9f9-flowchart-I2-5" data-look="classic" transform="translate(774.9375, 33.5)"><rect class="basic label-container" style="" x="-64.421875" y="-25.5" width="128.84375" height="51"></rect><g class="label" style="" transform="translate(-34.421875, -10.5)"><rect></rect><foreignObject width="68.84375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Instance 2</p></span></div></foreignObject></g></g><g class="node default" id="da5f16b7ad9f9-flowchart-B-7" data-look="classic" transform="translate(991.96875, 33.5)"><rect class="basic label-container" style="" x="-63.859375" y="-25.5" width="127.71875" height="51"></rect><g class="label" style="" transform="translate(-33.859375, -10.5)"><rect></rect><foreignObject width="67.71875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Browser B</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="da5f16b7ad9f9-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="da5f16b7ad9f9-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="da5f16b7ad9f9-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

**Sticky sessions** do not solve this. They keep one client on one instance, but A and B are still on different ones.

| Guarantee | Example | If the receiver is away |
|---|---|---|
| At most once | Redis pub/sub | The message is lost |
| At least once | Task queues | Kept until acknowledged; may arrive twice |
| At least once, with replay | Redis Streams, Kafka | Kept until trimmed or the retention time ends, read or not |

- **Catch-up:** number every event. On reconnect the client sends its last number and the server replays the rest. Clients ignore IDs they already applied.
- **Fan-out:** work is events × subscribers. Discord reported 900 ms to 2.1 s to publish one event to a 30,000-person community, and spread the work across the machines holding the recipients.
- **Reconnect storm:** an instance with 50,000 connections dies and all return at once. Make connecting cheap (Slack uses an edge cache for start-up data) and reconnect with backoff and jitter.

Next topics: **presence** (who is online) and **collaborative editing** with **CRDTs**, data structures whose separate copies merge to the same result. Also: **WebTransport**, **WebRTC**.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Backend from First Principles](https://www.youtube.com/watch?v=0Rwb4Xmlcwc) by Sriniously and [API Design and Architecture](https://www.youtube.com/watch?v=XvFmUE-36Kc) by Caleb Curry, with corrections and additions.

</div>
