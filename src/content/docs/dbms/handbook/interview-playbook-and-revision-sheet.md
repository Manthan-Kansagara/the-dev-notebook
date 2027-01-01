---
title: "Interview Playbook and Revision Sheet"
description: "Interview Playbook and Revision Sheet: a chapter of the DBMS handbook."
head: [{"tag":"title","content":"Interview Playbook and Revision Sheet | DBMS notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"14. Interview Playbook and Revision Sheet","order":14}
---

<nav class="doc-tabs" aria-label="DBMS documents" data-pagefind-ignore><a href="/dbms/handbook/" aria-current="true">Handbook</a><a href="/dbms/interview/">Interview</a><a href="/dbms/visual/">Visual guide</a><a href="/dbms/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, MySQL 8.4 and Oracle PL/SQL</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/DBMS_Learning_Handbook.pdf">Handbook PDF</a></p>

## 14.1 How to answer any DBMS question

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 14.1 How to answer any DBMS question" style="--w:651px"><svg id="d02b4474632f4" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 650.6875px;" viewBox="0 0 650.6875 88" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d02b4474632f4{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d02b4474632f4 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d02b4474632f4 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d02b4474632f4 .error-icon{fill:var(--d-fill-3);}#d02b4474632f4 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d02b4474632f4 .edge-thickness-normal{stroke-width:1px;}#d02b4474632f4 .edge-thickness-thick{stroke-width:3.5px;}#d02b4474632f4 .edge-pattern-solid{stroke-dasharray:0;}#d02b4474632f4 .edge-thickness-invisible{stroke-width:0;fill:none;}#d02b4474632f4 .edge-pattern-dashed{stroke-dasharray:3;}#d02b4474632f4 .edge-pattern-dotted{stroke-dasharray:2;}#d02b4474632f4 .marker{fill:var(--d-line);stroke:var(--d-line);}#d02b4474632f4 .marker.cross{stroke:var(--d-line);}#d02b4474632f4 svg{font-family:Inter Variable;font-size:14px;}#d02b4474632f4 p{margin:0;}#d02b4474632f4 .label{font-family:Inter Variable;color:var(--d-text);}#d02b4474632f4 .cluster-label text{fill:var(--d-text);}#d02b4474632f4 .cluster-label span{color:var(--d-text);}#d02b4474632f4 .cluster-label span p{background-color:transparent;}#d02b4474632f4 .label text,#d02b4474632f4 span{fill:var(--d-text);color:var(--d-text);}#d02b4474632f4 .node rect,#d02b4474632f4 .node circle,#d02b4474632f4 .node ellipse,#d02b4474632f4 .node polygon,#d02b4474632f4 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d02b4474632f4 .rough-node .label text,#d02b4474632f4 .node .label text,#d02b4474632f4 .image-shape .label,#d02b4474632f4 .icon-shape .label{text-anchor:middle;}#d02b4474632f4 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d02b4474632f4 .rough-node .label,#d02b4474632f4 .node .label,#d02b4474632f4 .image-shape .label,#d02b4474632f4 .icon-shape .label{text-align:center;}#d02b4474632f4 .node.clickable{cursor:pointer;}#d02b4474632f4 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d02b4474632f4 .arrowheadPath{fill:#0b0b0b;}#d02b4474632f4 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d02b4474632f4 .flowchart-link{stroke:var(--d-line);fill:none;}#d02b4474632f4 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d02b4474632f4 .edgeLabel p{background-color:var(--d-fill-3);}#d02b4474632f4 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d02b4474632f4 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d02b4474632f4 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d02b4474632f4 .cluster text{fill:var(--d-text);}#d02b4474632f4 .cluster span{color:var(--d-text);}#d02b4474632f4 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d02b4474632f4 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d02b4474632f4 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d02b4474632f4 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d02b4474632f4 rect.text{fill:none;stroke-width:0;}#d02b4474632f4 .icon-shape,#d02b4474632f4 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d02b4474632f4 .icon-shape p,#d02b4474632f4 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d02b4474632f4 .icon-shape .label rect,#d02b4474632f4 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d02b4474632f4 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d02b4474632f4 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d02b4474632f4 .node .neo-node{stroke:var(--d-border);}#d02b4474632f4 [data-look="neo"].node rect,#d02b4474632f4 [data-look="neo"].cluster rect,#d02b4474632f4 [data-look="neo"].node polygon{stroke:url(#d02b4474632f4-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d02b4474632f4 [data-look="neo"].swimlane.cluster rect{filter:none;}#d02b4474632f4 [data-look="neo"].node path{stroke:url(#d02b4474632f4-gradient);stroke-width:1px;}#d02b4474632f4 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d02b4474632f4 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d02b4474632f4 [data-look="neo"].node circle{stroke:url(#d02b4474632f4-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d02b4474632f4 [data-look="neo"].node circle .state-start{fill:#000000;}#d02b4474632f4 [data-look="neo"].icon-shape .icon{fill:url(#d02b4474632f4-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d02b4474632f4 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d02b4474632f4-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d02b4474632f4 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d02b4474632f4_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d02b4474632f4_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d02b4474632f4_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d02b4474632f4_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d02b4474632f4_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d02b4474632f4_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d02b4474632f4_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d02b4474632f4_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d02b4474632f4_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d02b4474632f4_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d02b4474632f4_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d02b4474632f4_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M119.984,44L124.151,44C128.318,44,136.651,44,144.318,44C151.984,44,158.984,44,162.484,44L165.984,44" id="d02b4474632f4-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTE5Ljk4NDM3NSwieSI6NDR9LHsieCI6MTQ0Ljk4NDM3NSwieSI6NDR9LHsieCI6MTY5Ljk4NDM3NSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d02b4474632f4_flowchart-v2-pointEnd)"></path><path d="M286.297,44L290.464,44C294.63,44,302.964,44,310.63,44C318.297,44,325.297,44,328.797,44L332.297,44" id="d02b4474632f4-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6Mjg2LjI5Njg3NSwieSI6NDR9LHsieCI6MzExLjI5Njg3NSwieSI6NDR9LHsieCI6MzM2LjI5Njg3NSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d02b4474632f4_flowchart-v2-pointEnd)"></path><path d="M459.063,44L463.229,44C467.396,44,475.729,44,483.396,44C491.063,44,498.063,44,501.563,44L505.063,44" id="d02b4474632f4-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6NDU5LjA2MjUsInkiOjQ0fSx7IngiOjQ4NC4wNjI1LCJ5Ijo0NH0seyJ4Ijo1MDkuMDYyNSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d02b4474632f4_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d02b4474632f4-flowchart-A-0" data-look="classic" transform="translate(63.9921875, 44)"><rect class="basic label-container" style="" x="-55.9921875" y="-36" width="111.984375" height="72"></rect><g class="label" style="" transform="translate(-25.9921875, -21)"><rect></rect><foreignObject width="51.984375" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Define<br>one line</p></span></div></foreignObject></g></g><g class="node default" id="d02b4474632f4-flowchart-B-1" data-look="classic" transform="translate(228.140625, 44)"><rect class="basic label-container" style="" x="-58.15625" y="-36" width="116.3125" height="72"></rect><g class="label" style="" transform="translate(-28.15625, -21)"><rect></rect><foreignObject width="56.3125" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Example<br>real life</p></span></div></foreignObject></g></g><g class="node default" id="d02b4474632f4-flowchart-C-2" data-look="classic" transform="translate(397.6796875, 44)"><rect class="basic label-container" style="" x="-61.3828125" y="-36" width="122.765625" height="72"></rect><g class="label" style="" transform="translate(-31.3828125, -21)"><rect></rect><foreignObject width="62.765625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Trade-off<br>or trap</p></span></div></foreignObject></g></g><g class="node default" id="d02b4474632f4-flowchart-D-3" data-look="classic" transform="translate(575.875, 44)"><rect class="basic label-container" style="" x="-66.8125" y="-36" width="133.625" height="72"></rect><g class="label" style="" transform="translate(-36.8125, -21)"><rect></rect><foreignObject width="73.625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Your<br>experience</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d02b4474632f4-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d02b4474632f4-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d02b4474632f4-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

### Sample: "What is an index?"

- Define: "A separate sorted structure, usually a B+ tree, that finds rows without scanning the table."
- Example: "Like a book index."
- Trade-off: "Faster reads, slower writes, more space."
- Experience: say what you actually did. If you have not used it in a project, say "In a project I would check `EXPLAIN` first."

Never invent project numbers; interviewers follow up.

**If you do not know:** say what you do know, then reason aloud: "I have not used 5NF in practice; I know it deals with join dependencies."

## 14.2 Scenario questions

| Question | Strong answer outline |
|---|---|
| A query is slow | Measure with `EXPLAIN ANALYZE`, check indexes and row estimates, avoid `SELECT *`, fix N+1, then cache or denormalize |
| Two users buy the last item | Atomic `UPDATE ... WHERE qty > 0`, or `SELECT ... FOR UPDATE`; check affected rows |
| Payment request retried twice | Idempotency key with a `UNIQUE` constraint |
| Design a library system | Entities, keys, cardinality, junction tables, constraints, indexes |
| Delete a user with orders | Restrict or soft delete; keep financial history |
| API makes 101 queries for 100 rows | N+1 problem; join or batch load |
| Database CPU is high | Find top queries, missing indexes, connection count, then replicas |
| Accidental data deletion | Restore from backup with point-in-time recovery; replicas copy the delete too |

## 14.3 Project story template

"We stored **[entities]** in **[database]**. The main relationships were **[1:N / M:N]**. I normalized to **3NF** and denormalized **[field]** because **[reason]**. We indexed **[columns]** for **[query]**. For consistency we used **[constraint / transaction]**."

Fill it only with things that are true for your project.

## 14.4 One-page revision

| Topic | Remember |
|---|---|
| DBMS vs file | querying, constraints, ACID, concurrency |
| Three levels | external, conceptual, internal |
| Keys | super ⊇ candidate ⊇ primary |
| 1:N / M:N | FK on many side / junction table |
| Normal forms | atomic; no partial; no transitive; determinant is key |
| Lossless | common columns are a key of one side |
| Joins | inner, left, right, full, cross, self |
| Query order | FROM WHERE GROUP HAVING SELECT ORDER LIMIT |
| NULL | use `IS NULL`; `NOT IN` trap |
| ACID | atomic, consistent, isolated, durable |
| Anomalies | dirty, unrepeatable, phantom, lost update |
| Serializability | precedence graph without cycle |
| 2PL | grow then shrink |
| Recovery | WAL, undo and redo, checkpoint |
| Index | B+ tree, left-prefix, write cost |
| Scaling | optimise, cache, scale up, replicas, shard |
| CAP | under partition pick C or A |

## 14.5 Rapid-fire questions

1. Difference between super key and candidate key? — minimality.
2. Can a table have no primary key? — yes in SQL, but it is poor design.
3. `WHERE` vs `HAVING`? — rows vs groups.
4. `TRUNCATE` vs `DELETE`? — all rows fast vs chosen rows logged.
5. 3NF vs BCNF? — BCNF allows no prime-attribute exception.
6. Clustered index count? — one.
7. Why B+ over binary tree? — fewer disk reads through high fan-out.
8. Default isolation in PostgreSQL and MySQL? — read committed; repeatable read.
9. Deadlock prevention in code? — consistent lock order.
10. View vs materialized view? — query vs stored result.
11. Is RAID a backup? — no.
12. Sharding vs replication? — different data on each node vs same data.

## 14.6 Suggested study order

| Day | Chapters |
|---|---|
| 1 | 1, 2 |
| 2 | 3 |
| 3 | 4, 5 |
| 4 | 6 |
| 5 | 7, 8 |
| 6 | 10, 11 |
| 7 | 12, 13, then this sheet |

Chapter 9 (PL/SQL) matters mainly if the job lists Oracle.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [DBMS playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y) by Gate Smashers, with corrections and additions.

</div>
