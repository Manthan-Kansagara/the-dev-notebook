---
title: "Indexing, B-Trees, B+ Trees and RAID"
description: "The index of a book: find the page without reading every page."
head: [{"tag":"title","content":"Indexing, B-Trees, B+ Trees and RAID | DBMS notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"12. Indexing, B-Trees, B+ Trees and RAID","order":12}
---

<nav class="doc-tabs" aria-label="DBMS documents" data-pagefind-ignore><a href="/dbms/handbook/" aria-current="true">Handbook</a><a href="/dbms/interview/">Interview</a><a href="/dbms/visual/">Visual guide</a><a href="/dbms/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, MySQL 8.4 and Oracle PL/SQL</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/DBMS_Learning_Handbook.pdf">Handbook PDF</a></p>

## 12.1 Why indexing

:::tip[In simple words]
The index of a book: find the page without reading every page.
:::

Data lives on disk in **blocks (pages)**. The cost of a query is mostly the number of blocks read.

:::note[Technical definition]
An index is a separate, ordered data structure mapping search-key values to record locations.
:::

Each entry has a **search key** (a copy of the column value) and a **data reference** (a pointer to the disk block). An index is optional: queries work without it, only slower.

| Benefit | Cost |
|---|---|
| Faster reads, joins, sorting | Extra storage |
| Enforces uniqueness | Slower insert, update, delete |

```sql
CREATE INDEX idx_emp_dept ON emp(dept_id);
```

**Say:** "An index trades write speed and space for faster reads. I add them for frequent filters, joins and sorts, and check with EXPLAIN that they are used."

**Real-life example:** finding a contact by scrolling versus jumping to the letter.

## 12.2 I/O cost: worked numbers (lectures 108, 109)

**Given:** 30,000 records, record 100 bytes, block 1024 bytes, unspanned, index entry = key 9 + pointer 6 = 15 bytes.

```text
records per block  = floor(1024/100) = 10
data blocks        = 30000/10        = 3000
index entries/block= floor(1024/15)  = 68
```

| Method | Calculation | Block reads |
|---|---|---|
| No index, unsorted file (worst) | scan all | 3000 |
| No index, sorted file | ceil(log2 3000) | 12 |
| Dense index | ceil(30000/68)=442 blocks; ceil(log2 442)=9, +1 data | 10 |
| Sparse index | ceil(3000/68)=45 blocks; ceil(log2 45)=6, +1 data | 7 |

**Lecture numbers.** 10,000 records of 250 bytes, blocks of 1000 bytes, 50 index entries per block:

| Method | Calculation | Block reads |
|---|---|---|
| No index, unsorted | 10000/4 = 2500 blocks, half on average | 1250 |
| No index, sorted | ceil(log2 2500) | 12 |
| Dense index | 10000/50 = 200 blocks; ceil(log2 200)=8, +1 | 9 |
| Sparse index | 2500/50 = 50 blocks; ceil(log2 50)=6, +1 | 7 |

**Say:** "Binary search on an index is cheaper than on the data file, because index entries are small, so fewer blocks."

**Real-life example:** searching a thin catalogue instead of walking through the whole warehouse.

## 12.3 Dense and sparse

| Dense | Sparse |
|---|---|
| Entry for every record (or key value) | Entry per data block |
| Works on unsorted data | Needs data sorted on the key |
| Bigger, finds existence without reading data | Smaller |

**Say:** "Sparse indexes need the file to be physically ordered; dense ones do not."

**Real-life example:** dictionary guide words at the top of each page (sparse) versus a book index listing every mention (dense).

## 12.4 Types of index

| File ordered on the field? | Field is a key | Field is not a key |
|---|---|---|
| **Yes** | Primary index (sparse) | Clustering index |
| **No** | Secondary index (dense) | Secondary index |

At most one primary **or** clustering index (the file has one physical order); many secondary indexes.

**Naming trap.** The course PDF uses "primary index" and "clustering index" for the same thing: any index on the column the file is sorted by. Many exam books, and the table above, call it primary only when that column is a key. Say which meaning you use.

### Primary index

Ordered file, ordered on a key. One entry per block: the block's first key.

### Clustering index

File ordered on a non-key (say `dept_id`). One entry per distinct value, pointing to the first block containing it.

### Secondary index

File not ordered on this field. Dense: every record (key) or every value with a list of pointers (non-key).

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: Secondary index" style="--w:474px"><svg id="dd6fde9c75987" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 473.59375px;" viewBox="0 0 473.59375 189" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dd6fde9c75987{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dd6fde9c75987 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dd6fde9c75987 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dd6fde9c75987 .error-icon{fill:var(--d-fill-3);}#dd6fde9c75987 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dd6fde9c75987 .edge-thickness-normal{stroke-width:1px;}#dd6fde9c75987 .edge-thickness-thick{stroke-width:3.5px;}#dd6fde9c75987 .edge-pattern-solid{stroke-dasharray:0;}#dd6fde9c75987 .edge-thickness-invisible{stroke-width:0;fill:none;}#dd6fde9c75987 .edge-pattern-dashed{stroke-dasharray:3;}#dd6fde9c75987 .edge-pattern-dotted{stroke-dasharray:2;}#dd6fde9c75987 .marker{fill:var(--d-line);stroke:var(--d-line);}#dd6fde9c75987 .marker.cross{stroke:var(--d-line);}#dd6fde9c75987 svg{font-family:Inter Variable;font-size:14px;}#dd6fde9c75987 p{margin:0;}#dd6fde9c75987 .label{font-family:Inter Variable;color:var(--d-text);}#dd6fde9c75987 .cluster-label text{fill:var(--d-text);}#dd6fde9c75987 .cluster-label span{color:var(--d-text);}#dd6fde9c75987 .cluster-label span p{background-color:transparent;}#dd6fde9c75987 .label text,#dd6fde9c75987 span{fill:var(--d-text);color:var(--d-text);}#dd6fde9c75987 .node rect,#dd6fde9c75987 .node circle,#dd6fde9c75987 .node ellipse,#dd6fde9c75987 .node polygon,#dd6fde9c75987 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dd6fde9c75987 .rough-node .label text,#dd6fde9c75987 .node .label text,#dd6fde9c75987 .image-shape .label,#dd6fde9c75987 .icon-shape .label{text-anchor:middle;}#dd6fde9c75987 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dd6fde9c75987 .rough-node .label,#dd6fde9c75987 .node .label,#dd6fde9c75987 .image-shape .label,#dd6fde9c75987 .icon-shape .label{text-align:center;}#dd6fde9c75987 .node.clickable{cursor:pointer;}#dd6fde9c75987 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dd6fde9c75987 .arrowheadPath{fill:#0b0b0b;}#dd6fde9c75987 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dd6fde9c75987 .flowchart-link{stroke:var(--d-line);fill:none;}#dd6fde9c75987 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dd6fde9c75987 .edgeLabel p{background-color:var(--d-fill-3);}#dd6fde9c75987 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd6fde9c75987 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dd6fde9c75987 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dd6fde9c75987 .cluster text{fill:var(--d-text);}#dd6fde9c75987 .cluster span{color:var(--d-text);}#dd6fde9c75987 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dd6fde9c75987 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dd6fde9c75987 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dd6fde9c75987 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dd6fde9c75987 rect.text{fill:none;stroke-width:0;}#dd6fde9c75987 .icon-shape,#dd6fde9c75987 .image-shape{background-color:var(--d-fill-3);text-align:center;}#dd6fde9c75987 .icon-shape p,#dd6fde9c75987 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dd6fde9c75987 .icon-shape .label rect,#dd6fde9c75987 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd6fde9c75987 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dd6fde9c75987 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dd6fde9c75987 .node .neo-node{stroke:var(--d-border);}#dd6fde9c75987 [data-look="neo"].node rect,#dd6fde9c75987 [data-look="neo"].cluster rect,#dd6fde9c75987 [data-look="neo"].node polygon{stroke:url(#dd6fde9c75987-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd6fde9c75987 [data-look="neo"].swimlane.cluster rect{filter:none;}#dd6fde9c75987 [data-look="neo"].node path{stroke:url(#dd6fde9c75987-gradient);stroke-width:1px;}#dd6fde9c75987 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd6fde9c75987 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dd6fde9c75987 [data-look="neo"].node circle{stroke:url(#dd6fde9c75987-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd6fde9c75987 [data-look="neo"].node circle .state-start{fill:#000000;}#dd6fde9c75987 [data-look="neo"].icon-shape .icon{fill:url(#dd6fde9c75987-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd6fde9c75987 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dd6fde9c75987-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd6fde9c75987 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dd6fde9c75987_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd6fde9c75987_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd6fde9c75987_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dd6fde9c75987_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dd6fde9c75987_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd6fde9c75987_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd6fde9c75987_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd6fde9c75987_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd6fde9c75987_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd6fde9c75987_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd6fde9c75987_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dd6fde9c75987_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M131.069,80L119.716,84.167C108.364,88.333,85.658,96.667,74.306,104.333C62.953,112,62.953,119,62.953,122.5L62.953,126" id="dd6fde9c75987-L_I_B1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_I_B1_0" data-points="W3sieCI6MTMxLjA2OTE1OTgzNjA2NTU4LCJ5Ijo4MH0seyJ4Ijo2Mi45NTMxMjUsInkiOjEwNX0seyJ4Ijo2Mi45NTMxMjUsInkiOjEzMH1d" data-look="classic" marker-end="url(#dd6fde9c75987_flowchart-v2-pointEnd)"></path><path d="M229.156,80L229.156,84.167C229.156,88.333,229.156,96.667,229.156,104.333C229.156,112,229.156,119,229.156,122.5L229.156,126" id="dd6fde9c75987-L_I_B2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_I_B2_0" data-points="W3sieCI6MjI5LjE1NjI1LCJ5Ijo4MH0seyJ4IjoyMjkuMTU2MjUsInkiOjEwNX0seyJ4IjoyMjkuMTU2MjUsInkiOjEzMH1d" data-look="classic" marker-end="url(#dd6fde9c75987_flowchart-v2-pointEnd)"></path><path d="M328.969,79.023L341.307,83.353C353.646,87.682,378.323,96.341,390.661,104.171C403,112,403,119,403,122.5L403,126" id="dd6fde9c75987-L_I_B3_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_I_B3_0" data-points="W3sieCI6MzI4Ljk2ODc1LCJ5Ijo3OS4wMjMxODg5MjY4MzgwM30seyJ4Ijo0MDMsInkiOjEwNX0seyJ4Ijo0MDMsInkiOjEzMH1d" data-look="classic" marker-end="url(#dd6fde9c75987_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_I_B1_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_I_B2_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_I_B3_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dd6fde9c75987-flowchart-I-0" data-look="classic" transform="translate(229.15625, 44)"><rect class="basic label-container" style="" x="-99.8125" y="-36" width="199.625" height="72"></rect><g class="label" style="" transform="translate(-69.8125, -21)"><rect></rect><foreignObject width="139.625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Primary index<br>1→B1, 11→B2, 21→B3</p></span></div></foreignObject></g></g><g class="node default" id="dd6fde9c75987-flowchart-B1-1" data-look="classic" transform="translate(62.953125, 155.5)"><rect class="basic label-container" style="" x="-54.953125" y="-25.5" width="109.90625" height="51"></rect><g class="label" style="" transform="translate(-24.953125, -10.5)"><rect></rect><foreignObject width="49.90625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>B1: 1..10</p></span></div></foreignObject></g></g><g class="node default" id="dd6fde9c75987-flowchart-B2-3" data-look="classic" transform="translate(229.15625, 155.5)"><rect class="basic label-container" style="" x="-61.25" y="-25.5" width="122.5" height="51"></rect><g class="label" style="" transform="translate(-31.25, -10.5)"><rect></rect><foreignObject width="62.5" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>B2: 11..20</p></span></div></foreignObject></g></g><g class="node default" id="dd6fde9c75987-flowchart-B3-5" data-look="classic" transform="translate(403, 155.5)"><rect class="basic label-container" style="" x="-62.59375" y="-25.5" width="125.1875" height="51"></rect><g class="label" style="" transform="translate(-32.59375, -10.5)"><rect></rect><foreignObject width="65.1875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>B3: 21..30</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dd6fde9c75987-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dd6fde9c75987-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dd6fde9c75987-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

**In real products:** SQL Server and MySQL InnoDB have a **clustered index**: the table rows themselves live in the leaf pages (InnoDB uses the primary key). Secondary index leaves store the primary key, so a lookup is two steps. PostgreSQL tables are heaps; all its indexes are secondary.

**Say:** "A clustered index decides the physical order of rows, so there is only one. Non-clustered indexes are separate and point back to the row."

**Real-life example:** a phone book is clustered by surname. An index at the back by street is non-clustered.

## 12.5 Multilevel indexing

If the index is too big to search cheaply, index the index, until the top level fits in one block. A B+ tree is a dynamic multilevel index.

**Say:** "Multilevel indexing keeps lookups logarithmic with a large base, the fan-out."

**Real-life example:** library: floor sign → shelf sign → book label.

## 12.6 B-tree

**Definition** (order `p` = maximum children):

- every node has at most `p` children and `p−1` keys,
- internal nodes except the root have at least `ceil(p/2)` children,
- the root has at least 2 children unless it is a leaf,
- all leaves are at the same depth,
- keys inside a node are sorted.

A node holds **block pointers** (to children), **keys** and **record pointers** (to data).

| Order 4 | Min | Max |
|---|---|---|
| Children (internal) | 2 | 4 |
| Keys | 1 | 3 |

**Say:** "A B-tree is a balanced multiway search tree. High fan-out keeps it shallow, so a lookup needs only a few disk reads."

**Real-life example:** with a fan-out of several hundred, three or four levels cover tens of millions of rows.

## 12.7 Insertion in a B-tree

**Rule:** insert into a leaf. If it overflows, split it and push the **median** key up (it moves; it does not stay below).

Insert 10, 20, 30, 40, 50, 60 with order 4 (max 3 keys). With 4 keys the median may be the 2nd or 3rd; here the 3rd.

```text
10, 20, 30            [10 20 30]

insert 40 (overflow)        [30]
                          /      \
                    [10 20]      [40]

insert 50                   [30]
                          /      \
                    [10 20]      [40 50]

insert 60                   [30]
                          /      \
                    [10 20]      [40 50 60]
```

The tree grows **upwards**: a new level appears only when the root splits.

**Lecture question.** Insert 1 to 10 with order 4, pushing up the 2nd key at each split:

```text
                     [4]
                  /       \
              [2]           [6 8]
             /   \        /   |   \
           [1]   [3]   [5]   [7]   [9 10]
```

In the exam, say which median you use. Both choices give a valid tree, but not the same one.

**Say:** "Insert at the leaf, split on overflow, promote the median; splits can travel to the root, which keeps all leaves at one level."

**Real-life example:** a full drawer is split in two and a divider label is added to the cabinet front.

## 12.8 Order of a B-tree (lecture 116)

Let block `B`, block pointer `Bp`, key `K`, record pointer `Rp`:

```text
p·Bp + (p−1)·(K + Rp) ≤ B
```

**Example:** B = 512, Bp = 5, K = 10, Rp = 8: `5p + 18(p−1) ≤ 512` → `23p ≤ 530` → **p = 23**.

**Say:** "The order is chosen so that one node fills one disk block."

**Real-life example:** pack as many labels on one page as fit, so one page turn gives many choices.

## 12.9 B-tree vs B+ tree

| | B-tree | B+ tree |
|---|---|---|
| Record pointers | In all nodes | Only in leaves |
| Keys repeated | No | Internal keys also appear in leaves |
| Leaf links | No | Leaves linked in order |
| Fan-out | Lower | Higher, so shallower |
| Search time | Varies (may stop early) | Same for every key |
| Range query | Tree traversal | Walk the leaf list |

```text
                 [ 30 ]                    internal: keys only
               /        \
      [10 | 20]  ──next──▶  [30 | 40]      leaves: keys + record pointers
```

**Say:** "Databases prefer B+ trees: internal nodes hold only keys so fan-out is higher, and linked leaves make range scans and ORDER BY cheap."

**Real-life example:** `WHERE order_date BETWEEN '2026-01-01' AND '2026-01-31'` finds the first leaf and reads sideways.

## 12.10 Order of a B+ tree (lecture 118)

```text
internal node:  p·Bp + (p−1)·K ≤ B
leaf node:      n·(K + Rp) + Bp ≤ B        (Bp = next-leaf pointer)
```

With the numbers above: internal `15p ≤ 522` → **p = 34**; leaf `18n ≤ 507` → **n = 28**.

**Say:** "Internal and leaf nodes have different capacities because only leaves carry record pointers."

**Real-life example:** signboards hold more entries than pages that also carry full addresses.

## 12.11 Insertion in a B+ tree (lecture 141)

| Split of | Middle key |
|---|---|
| Leaf | **Copied** up (stays in the right leaf) |
| Internal node | **Moved** up |

Order 4 (max 3 keys), insert 1 to 7:

```text
1,2,3            [1 2 3]

4 overflows           [3]
                    /     \
                [1 2] → [3 4]

5                     [3]
                [1 2] → [3 4 5]

6 overflows          [3 5]
                [1 2] → [3 4] → [5 6]

7                    [3 5]
                [1 2] → [3 4] → [5 6 7]
```

**Say:** "Leaf splits copy the key up because the data must remain in the leaf; internal splits move it up."

**Real-life example:** a chapter title appears on the contents page and still at the start of the chapter.

## 12.12 Practical indexing (added; asked in backend interviews)

```sql
CREATE INDEX idx_ab ON orders(customer_id, created_at);
```

| Query filter | Uses the index well? |
|---|---|
| `customer_id = 5` | yes |
| `customer_id = 5 AND created_at > ...` | yes |
| `created_at > ...` only | generally no (left-prefix rule) |

**New in PostgreSQL 18:** B-tree **skip scan** can use this index even without a condition on the first column, mainly when that column has few different values. The left-prefix rule is still the right default answer.

- **Covering index:** holds all needed columns, so the table is not read.
- Low-selectivity columns (a boolean) rarely help alone.
- `LIKE '%x'` and `LOWER(col)=...` defeat a plain B-tree.
- **Hash index:** equality only, no ranges.

```sql
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 5;
```

**Say:** "For a slow query I read the plan, look for a sequential scan on a large table or a bad row estimate, then add or adjust a composite index: equality columns first, then the range column."

**Real-life example:** an order history API drops from seconds to milliseconds after indexing `(customer_id, created_at)`. Say you would measure to confirm.

## 12.13 RAID

:::note[Technical definition]
Redundant Array of Independent Disks: several disks working as one for speed, safety or both.
:::

| Level | Method | Min disks | Survives | Usable space | Use |
|---|---|---|---|---|---|
| 0 | Striping | 2 | nothing | 100% | scratch data |
| 1 | Mirroring | 2 | 1 per mirror pair | 50% | logs, OS |
| 3 | Byte-level striping + one parity disk | 3 | 1 disk | (n−1)/n | obsolete |
| 4 | Block-level striping + one parity disk | 3 | 1 disk | (n−1)/n | rare, parity disk bottleneck |
| 5 | Striping + distributed parity | 3 | 1 disk | (n−1)/n | read-heavy |
| 6 | Two parities | 4 | 2 disks | (n−2)/n | large arrays |
| 10 | Mirrors, then stripe | 4 | 1 per pair | 50% | databases |

Parity is XOR: with `D1=1010`, `D2=0110`, `P = 1100`. Lose `D1`: `D2 XOR P = 1010`.

**Say:** "RAID 0 is speed with no safety, 1 mirrors, 5 and 6 use parity, 10 combines mirroring and striping and is common for write-heavy databases. RAID is not a backup."

**Real-life example:** RAID copies an accidental `DELETE` to every disk instantly; only a backup brings the data back.

## 12.14 Test yourself

1. How many clustered indexes per table? — One.
2. Which needs sorted data, dense or sparse? — Sparse.
3. Index on `(a,b,c)`, filter on `b` only. Used well? — Generally no.
4. In a B+ tree leaf split, is the key removed from the leaf? — No.
5. RAID 5 with 4 disks of 1 TB: usable? — 3 TB.

*Sources: 107-118, 126, 141 · **PDF:** LEC-14*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [DBMS playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y) by Gate Smashers, with corrections and additions.

</div>
