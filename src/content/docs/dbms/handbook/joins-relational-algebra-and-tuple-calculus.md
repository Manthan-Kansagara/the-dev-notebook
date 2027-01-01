---
title: "Joins, Relational Algebra and Tuple Calculus"
description: "Normalization splits data; a join puts it back together."
head: [{"tag":"title","content":"Joins, Relational Algebra and Tuple Calculus | DBMS notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"6. Joins, Relational Algebra and Tuple Calculus","order":6}
---

<nav class="doc-tabs" aria-label="DBMS documents" data-pagefind-ignore><a href="/dbms/handbook/" aria-current="true">Handbook</a><a href="/dbms/interview/">Interview</a><a href="/dbms/visual/">Visual guide</a><a href="/dbms/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, MySQL 8.4 and Oracle PL/SQL</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/DBMS_Learning_Handbook.pdf">Handbook PDF</a></p>

### emp

| id | name | dept_id |
|---|---|---|
| 1 | Aman | 10 |
| 2 | Riya | 20 |
| 3 | Sam | NULL |

### dept

| dept_id | dname |
|---|---|
| 10 | IT |
| 20 | HR |
| 30 | Sales |

## 6.1 Why joins, and the join family

:::tip[In simple words]
Normalization splits data; a join puts it back together.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 6.1 Why joins, and the join family" style="--w:894px"><svg id="d87231f812cc4" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 893.5px;" viewBox="0 0 893.5 168" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d87231f812cc4{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d87231f812cc4 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d87231f812cc4 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d87231f812cc4 .error-icon{fill:var(--d-fill-3);}#d87231f812cc4 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d87231f812cc4 .edge-thickness-normal{stroke-width:1px;}#d87231f812cc4 .edge-thickness-thick{stroke-width:3.5px;}#d87231f812cc4 .edge-pattern-solid{stroke-dasharray:0;}#d87231f812cc4 .edge-thickness-invisible{stroke-width:0;fill:none;}#d87231f812cc4 .edge-pattern-dashed{stroke-dasharray:3;}#d87231f812cc4 .edge-pattern-dotted{stroke-dasharray:2;}#d87231f812cc4 .marker{fill:var(--d-line);stroke:var(--d-line);}#d87231f812cc4 .marker.cross{stroke:var(--d-line);}#d87231f812cc4 svg{font-family:Inter Variable;font-size:14px;}#d87231f812cc4 p{margin:0;}#d87231f812cc4 .label{font-family:Inter Variable;color:var(--d-text);}#d87231f812cc4 .cluster-label text{fill:var(--d-text);}#d87231f812cc4 .cluster-label span{color:var(--d-text);}#d87231f812cc4 .cluster-label span p{background-color:transparent;}#d87231f812cc4 .label text,#d87231f812cc4 span{fill:var(--d-text);color:var(--d-text);}#d87231f812cc4 .node rect,#d87231f812cc4 .node circle,#d87231f812cc4 .node ellipse,#d87231f812cc4 .node polygon,#d87231f812cc4 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d87231f812cc4 .rough-node .label text,#d87231f812cc4 .node .label text,#d87231f812cc4 .image-shape .label,#d87231f812cc4 .icon-shape .label{text-anchor:middle;}#d87231f812cc4 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d87231f812cc4 .rough-node .label,#d87231f812cc4 .node .label,#d87231f812cc4 .image-shape .label,#d87231f812cc4 .icon-shape .label{text-align:center;}#d87231f812cc4 .node.clickable{cursor:pointer;}#d87231f812cc4 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d87231f812cc4 .arrowheadPath{fill:#0b0b0b;}#d87231f812cc4 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d87231f812cc4 .flowchart-link{stroke:var(--d-line);fill:none;}#d87231f812cc4 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d87231f812cc4 .edgeLabel p{background-color:var(--d-fill-3);}#d87231f812cc4 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d87231f812cc4 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d87231f812cc4 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d87231f812cc4 .cluster text{fill:var(--d-text);}#d87231f812cc4 .cluster span{color:var(--d-text);}#d87231f812cc4 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d87231f812cc4 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d87231f812cc4 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d87231f812cc4 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d87231f812cc4 rect.text{fill:none;stroke-width:0;}#d87231f812cc4 .icon-shape,#d87231f812cc4 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d87231f812cc4 .icon-shape p,#d87231f812cc4 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d87231f812cc4 .icon-shape .label rect,#d87231f812cc4 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d87231f812cc4 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d87231f812cc4 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d87231f812cc4 .node .neo-node{stroke:var(--d-border);}#d87231f812cc4 [data-look="neo"].node rect,#d87231f812cc4 [data-look="neo"].cluster rect,#d87231f812cc4 [data-look="neo"].node polygon{stroke:url(#d87231f812cc4-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d87231f812cc4 [data-look="neo"].swimlane.cluster rect{filter:none;}#d87231f812cc4 [data-look="neo"].node path{stroke:url(#d87231f812cc4-gradient);stroke-width:1px;}#d87231f812cc4 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d87231f812cc4 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d87231f812cc4 [data-look="neo"].node circle{stroke:url(#d87231f812cc4-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d87231f812cc4 [data-look="neo"].node circle .state-start{fill:#000000;}#d87231f812cc4 [data-look="neo"].icon-shape .icon{fill:url(#d87231f812cc4-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d87231f812cc4 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d87231f812cc4-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d87231f812cc4 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d87231f812cc4_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d87231f812cc4_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d87231f812cc4_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d87231f812cc4_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d87231f812cc4_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d87231f812cc4_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d87231f812cc4_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d87231f812cc4_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d87231f812cc4_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d87231f812cc4_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d87231f812cc4_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d87231f812cc4_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M432.762,39.742L380.727,47.118C328.693,54.495,224.624,69.247,172.589,80.124C120.555,91,120.555,98,120.555,101.5L120.555,105" id="d87231f812cc4-L_J_I_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_J_I_0" data-points="W3sieCI6NDMyLjc2MTcxODc1LCJ5IjozOS43NDE4MjgxMzAzMTEzMDV9LHsieCI6MTIwLjU1NDY4NzUsInkiOjg0fSx7IngiOjEyMC41NTQ2ODc1LCJ5IjoxMDl9XQ==" data-look="classic" marker-end="url(#d87231f812cc4_flowchart-v2-pointEnd)"></path><path d="M432.762,56.274L423.827,60.895C414.893,65.516,397.025,74.758,388.09,82.879C379.156,91,379.156,98,379.156,101.5L379.156,105" id="d87231f812cc4-L_J_O_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_J_O_0" data-points="W3sieCI6NDMyLjc2MTcxODc1LCJ5Ijo1Ni4yNzM5OTQ3OTg5NTk3OX0seyJ4IjozNzkuMTU2MjUsInkiOjg0fSx7IngiOjM3OS4xNTYyNSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#d87231f812cc4_flowchart-v2-pointEnd)"></path><path d="M520.824,56.274L529.758,60.895C538.693,65.516,556.561,74.758,565.495,82.879C574.43,91,574.43,98,574.43,101.5L574.43,105" id="d87231f812cc4-L_J_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_J_C_0" data-points="W3sieCI6NTIwLjgyNDIxODc1LCJ5Ijo1Ni4yNzM5OTQ3OTg5NTk3OX0seyJ4Ijo1NzQuNDI5Njg3NSwieSI6ODR9LHsieCI6NTc0LjQyOTY4NzUsInkiOjEwOX1d" data-look="classic" marker-end="url(#d87231f812cc4_flowchart-v2-pointEnd)"></path><path d="M520.824,40.844L563.95,48.036C607.076,55.229,693.327,69.615,736.452,80.307C779.578,91,779.578,98,779.578,101.5L779.578,105" id="d87231f812cc4-L_J_S_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_J_S_0" data-points="W3sieCI6NTIwLjgyNDIxODc1LCJ5Ijo0MC44NDM3NDg3OTA1MjU0Nn0seyJ4Ijo3NzkuNTc4MTI1LCJ5Ijo4NH0seyJ4Ijo3NzkuNTc4MTI1LCJ5IjoxMDl9XQ==" data-look="classic" marker-end="url(#d87231f812cc4_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_J_I_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_J_O_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_J_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_J_S_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d87231f812cc4-flowchart-J-0" data-look="classic" transform="translate(476.79296875, 33.5)"><rect class="basic label-container" style="" x="-44.03125" y="-25.5" width="88.0625" height="51"></rect><g class="label" style="" transform="translate(-14.03125, -10.5)"><rect></rect><foreignObject width="28.0625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Join</p></span></div></foreignObject></g></g><g class="node default" id="d87231f812cc4-flowchart-I-1" data-look="classic" transform="translate(120.5546875, 134.5)"><rect class="basic label-container" style="" x="-112.5546875" y="-25.5" width="225.109375" height="51"></rect><g class="label" style="" transform="translate(-82.5546875, -10.5)"><rect></rect><foreignObject width="165.109375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Inner: theta, equi, natural</p></span></div></foreignObject></g></g><g class="node default" id="d87231f812cc4-flowchart-O-3" data-look="classic" transform="translate(379.15625, 134.5)"><rect class="basic label-container" style="" x="-96.046875" y="-25.5" width="192.09375" height="51"></rect><g class="label" style="" transform="translate(-66.046875, -10.5)"><rect></rect><foreignObject width="132.09375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Outer: left, right, full</p></span></div></foreignObject></g></g><g class="node default" id="d87231f812cc4-flowchart-C-5" data-look="classic" transform="translate(574.4296875, 134.5)"><rect class="basic label-container" style="" x="-49.2265625" y="-25.5" width="98.453125" height="51"></rect><g class="label" style="" transform="translate(-19.2265625, -10.5)"><rect></rect><foreignObject width="38.453125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Cross</p></span></div></foreignObject></g></g><g class="node default" id="d87231f812cc4-flowchart-S-7" data-look="classic" transform="translate(779.578125, 134.5)"><rect class="basic label-container" style="" x="-105.921875" y="-25.5" width="211.84375" height="51"></rect><g class="label" style="" transform="translate(-75.921875, -10.5)"><rect></rect><foreignObject width="151.84375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Self (a table with itself)</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d87231f812cc4-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d87231f812cc4-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d87231f812cc4-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

A join is conceptually a Cartesian product followed by a filter. The engine does not actually build the full product: it uses nested loop, hash or merge join algorithms.

**Say:** "A join combines rows from tables based on a condition. Inner keeps matches only; outer joins also keep unmatched rows with NULLs."

**Real-life example:** an invoice screen joins orders, customers and products.

## 6.2 Cross join

Every row with every row: 3 × 3 = **9 rows**.

```sql
SELECT * FROM emp CROSS JOIN dept;
```

**Say:** "Cross join is the Cartesian product, m × n rows. It is useful to generate combinations, and a bug when it comes from a missing join condition."

**Real-life example:** all sizes × all colours to create product variants.

## 6.3 Inner, equi, theta and natural join

```sql
SELECT e.name, d.dname
FROM emp e JOIN dept d ON e.dept_id = d.dept_id;
```

| name | dname |
|---|---|
| Aman | IT |
| Riya | HR |

**Old style, without the word JOIN.** It gives the same rows, but if you forget the `WHERE` you get a cross join:

```sql
SELECT e.name, d.dname FROM emp e, dept d WHERE e.dept_id = d.dept_id;
```

| Join | Condition |
|---|---|
| Theta | Any comparison: `ON a.price > b.price` |
| Equi | Only `=` |
| Natural | Automatic equality on **all** same-named columns, shown once |

```sql
SELECT * FROM emp NATURAL JOIN dept;   -- joins on dept_id
```

**Trap:** Natural join matches on column **names**, not on foreign keys. If the columns are called `dept_id` and `id`, it does not join them.

**Say:** "Equi join is a theta join using equality. Natural join is an equi join on all common column names with duplicates removed. I avoid natural join in production because adding a column like `created_at` to both tables silently changes the result."

**Real-life example:** matching payments to invoices by invoice number is an equi join; matching a salary to a salary band with `BETWEEN` is a theta join.

## 6.4 Self join

```sql
CREATE TABLE staff (id INT, name VARCHAR(20), manager_id INT);
INSERT INTO staff VALUES (1,'Neha',NULL),(2,'Aman',1),(3,'Riya',1);

SELECT e.name AS employee, m.name AS manager
FROM staff e LEFT JOIN staff m ON e.manager_id = m.id;
```

| employee | manager |
|---|---|
| Neha | NULL |
| Aman | Neha |
| Riya | Neha |

Lecture-style question: *students enrolled in at least two courses*:

```sql
SELECT DISTINCT a.roll
FROM enrollment a JOIN enrollment b
  ON a.roll = b.roll AND a.course_id <> b.course_id;
```

**Say:** "A self join joins a table to itself using two aliases, for rows related to other rows of the same table."

**Real-life example:** employee-manager hierarchy, or comments and their parent comments.

## 6.5 Outer joins

```sql
SELECT e.name, d.dname FROM emp e LEFT  JOIN dept d ON e.dept_id = d.dept_id;
SELECT e.name, d.dname FROM emp e RIGHT JOIN dept d ON e.dept_id = d.dept_id;
SELECT e.name, d.dname FROM emp e FULL  JOIN dept d ON e.dept_id = d.dept_id;
```

| Join | Result |
|---|---|
| Left (3 rows) | Aman-IT, Riya-HR, Sam-NULL |
| Right (3 rows) | Aman-IT, Riya-HR, NULL-Sales |
| Full (4 rows) | Aman-IT, Riya-HR, Sam-NULL, NULL-Sales |

MySQL has no `FULL JOIN`:

```sql
SELECT e.name, d.dname FROM emp e LEFT JOIN dept d ON e.dept_id = d.dept_id
UNION ALL
SELECT e.name, d.dname FROM emp e RIGHT JOIN dept d ON e.dept_id = d.dept_id
WHERE e.id IS NULL;
```

(The PDF's plain `UNION` version also works but removes genuine duplicate rows; `UNION ALL` without the `WHERE` would double the matches.)

**Anti-join** (departments with no employee):

```sql
SELECT d.dname FROM dept d LEFT JOIN emp e ON e.dept_id = d.dept_id
WHERE e.id IS NULL;   -- Sales
```

**The `ON` vs `WHERE` trap.** A filter on the right table in `WHERE` turns a left join into an inner join:

```sql
-- keeps every employee
... LEFT JOIN dept d ON e.dept_id = d.dept_id AND d.dname = 'IT'
-- keeps only IT employees
... LEFT JOIN dept d ON e.dept_id = d.dept_id WHERE d.dname = 'IT'
```

**Say:** "Left join keeps all left rows, filling NULL when there is no match; right is the mirror, full keeps both. To find rows without a match I left join and filter `IS NULL`."

**Real-life example:** "customers who never ordered" for a win-back email campaign.

## 6.6 Relational algebra basics

:::tip[In simple words]
The math behind SQL: operators take tables and return tables.
:::

:::note[Technical definition]
A **procedural** query language (you say how, step by step).
:::

| Operator | Symbol | SQL idea | Basic? |
|---|---|---|---|
| Selection | σ | `WHERE` | yes |
| Projection | π | `SELECT DISTINCT columns` | yes |
| Cross product | × | `CROSS JOIN` | yes |
| Union | ∪ | `UNION` | yes |
| Set difference | − | `EXCEPT` / `MINUS` | yes |
| Rename | ρ | `AS` | yes |
| Join | ⋈ | `JOIN` | derived |
| Intersection | ∩ | `INTERSECT` | derived: `A − (A − B)` |
| Division | ÷ | "for all" | derived |

**Say:** "Relational algebra is procedural and is what a query optimizer works with: it rewrites the expression, for instance pushing selections down before joins."

**Real-life example:** filter to today's orders first, then join with customers, instead of joining everything and filtering at the end.

## 6.7 Selection and projection

```text
σ dept_id=10 (emp)            -- rows
π name, dept_id (emp)         -- columns, duplicates removed
π name (σ dept_id=10 (emp))   -- SELECT DISTINCT name FROM emp WHERE dept_id = 10
```

| | Selection σ | Projection π |
|---|---|---|
| Picks | Rows (horizontal) | Columns (vertical) |
| Duplicates | None created | Removed |
| Commutative | `σa(σb(R)) = σb(σa(R))` | No |

Projection usually goes last. If you project `name` first, `dept_id` is gone and you can no longer select on it.

**Say:** "Selection filters rows, projection picks columns. In SQL the confusing part is that the `SELECT` clause is projection and `WHERE` is selection."

**Real-life example:** contacts app: filter to "Mumbai" (selection), show only name and number (projection).

## 6.8 Union, difference, intersection

Both inputs need the same number of columns with compatible types (**union compatible**).

```sql
SELECT name FROM students UNION     SELECT name FROM alumni;  -- in either
SELECT name FROM students INTERSECT SELECT name FROM alumni;  -- in both
SELECT name FROM students EXCEPT    SELECT name FROM alumni;  -- first only (MINUS in Oracle)
```

MySQL supports `INTERSECT` and `EXCEPT` from 8.0.31.

On older MySQL versions, write them with joins:

```sql
-- INTERSECT
SELECT DISTINCT s.name FROM students s JOIN alumni a ON a.name = s.name;
-- EXCEPT / MINUS
SELECT DISTINCT s.name FROM students s LEFT JOIN alumni a ON a.name = s.name
WHERE a.name IS NULL;
```

| Join | Set operation |
|---|---|
| Adds columns, side by side | Adds rows, one below the other |
| Needs a matching condition | Needs the same number of columns and compatible types |
| May repeat rows | Removes duplicates, unless you add `ALL` |

**Say:** "Set operators combine rows vertically and need union-compatible inputs. Union and intersection are commutative; difference is not."

**Real-life example:** users who got the email minus users who opened it = the reminder list.

## 6.9 Rename

```text
ρ s(emp)                  -- new relation name
ρ (id, ename, d)(emp)     -- new column names
```

Needed for self joins and for making columns compatible.

**Say:** "Rename gives a relation or attribute a new name; it is what table aliases do in a self join."

**Real-life example:** reading the same staff table once as "employee" and once as "manager".

## 6.10 Division

:::tip[In simple words]
Answers "who has **all** of them?"
:::

`A(student, course) ÷ B(course)` returns students linked to **every** course in B.

```text
R ÷ S = π student(R) − π student( (π student(R) × S) − R )
```

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 6.10 Division" style="--w:276px"><svg id="d9efb3aaeee12" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 276px;" viewBox="0 0 276 454" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d9efb3aaeee12{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d9efb3aaeee12 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d9efb3aaeee12 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d9efb3aaeee12 .error-icon{fill:var(--d-fill-3);}#d9efb3aaeee12 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d9efb3aaeee12 .edge-thickness-normal{stroke-width:1px;}#d9efb3aaeee12 .edge-thickness-thick{stroke-width:3.5px;}#d9efb3aaeee12 .edge-pattern-solid{stroke-dasharray:0;}#d9efb3aaeee12 .edge-thickness-invisible{stroke-width:0;fill:none;}#d9efb3aaeee12 .edge-pattern-dashed{stroke-dasharray:3;}#d9efb3aaeee12 .edge-pattern-dotted{stroke-dasharray:2;}#d9efb3aaeee12 .marker{fill:var(--d-line);stroke:var(--d-line);}#d9efb3aaeee12 .marker.cross{stroke:var(--d-line);}#d9efb3aaeee12 svg{font-family:Inter Variable;font-size:14px;}#d9efb3aaeee12 p{margin:0;}#d9efb3aaeee12 .label{font-family:Inter Variable;color:var(--d-text);}#d9efb3aaeee12 .cluster-label text{fill:var(--d-text);}#d9efb3aaeee12 .cluster-label span{color:var(--d-text);}#d9efb3aaeee12 .cluster-label span p{background-color:transparent;}#d9efb3aaeee12 .label text,#d9efb3aaeee12 span{fill:var(--d-text);color:var(--d-text);}#d9efb3aaeee12 .node rect,#d9efb3aaeee12 .node circle,#d9efb3aaeee12 .node ellipse,#d9efb3aaeee12 .node polygon,#d9efb3aaeee12 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d9efb3aaeee12 .rough-node .label text,#d9efb3aaeee12 .node .label text,#d9efb3aaeee12 .image-shape .label,#d9efb3aaeee12 .icon-shape .label{text-anchor:middle;}#d9efb3aaeee12 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d9efb3aaeee12 .rough-node .label,#d9efb3aaeee12 .node .label,#d9efb3aaeee12 .image-shape .label,#d9efb3aaeee12 .icon-shape .label{text-align:center;}#d9efb3aaeee12 .node.clickable{cursor:pointer;}#d9efb3aaeee12 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d9efb3aaeee12 .arrowheadPath{fill:#0b0b0b;}#d9efb3aaeee12 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d9efb3aaeee12 .flowchart-link{stroke:var(--d-line);fill:none;}#d9efb3aaeee12 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d9efb3aaeee12 .edgeLabel p{background-color:var(--d-fill-3);}#d9efb3aaeee12 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d9efb3aaeee12 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d9efb3aaeee12 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d9efb3aaeee12 .cluster text{fill:var(--d-text);}#d9efb3aaeee12 .cluster span{color:var(--d-text);}#d9efb3aaeee12 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d9efb3aaeee12 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d9efb3aaeee12 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d9efb3aaeee12 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d9efb3aaeee12 rect.text{fill:none;stroke-width:0;}#d9efb3aaeee12 .icon-shape,#d9efb3aaeee12 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d9efb3aaeee12 .icon-shape p,#d9efb3aaeee12 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d9efb3aaeee12 .icon-shape .label rect,#d9efb3aaeee12 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d9efb3aaeee12 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d9efb3aaeee12 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d9efb3aaeee12 .node .neo-node{stroke:var(--d-border);}#d9efb3aaeee12 [data-look="neo"].node rect,#d9efb3aaeee12 [data-look="neo"].cluster rect,#d9efb3aaeee12 [data-look="neo"].node polygon{stroke:url(#d9efb3aaeee12-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9efb3aaeee12 [data-look="neo"].swimlane.cluster rect{filter:none;}#d9efb3aaeee12 [data-look="neo"].node path{stroke:url(#d9efb3aaeee12-gradient);stroke-width:1px;}#d9efb3aaeee12 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9efb3aaeee12 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d9efb3aaeee12 [data-look="neo"].node circle{stroke:url(#d9efb3aaeee12-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9efb3aaeee12 [data-look="neo"].node circle .state-start{fill:#000000;}#d9efb3aaeee12 [data-look="neo"].icon-shape .icon{fill:url(#d9efb3aaeee12-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9efb3aaeee12 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d9efb3aaeee12-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d9efb3aaeee12 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d9efb3aaeee12_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d9efb3aaeee12_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d9efb3aaeee12_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d9efb3aaeee12_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d9efb3aaeee12_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9efb3aaeee12_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9efb3aaeee12_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9efb3aaeee12_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d9efb3aaeee12_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d9efb3aaeee12_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d9efb3aaeee12_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d9efb3aaeee12_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M138,80L138,84.167C138,88.333,138,96.667,138,104.333C138,112,138,119,138,122.5L138,126" id="d9efb3aaeee12-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTM4LCJ5Ijo4MH0seyJ4IjoxMzgsInkiOjEwNX0seyJ4IjoxMzgsInkiOjEzMH1d" data-look="classic" marker-end="url(#d9efb3aaeee12_flowchart-v2-pointEnd)"></path><path d="M138,202L138,206.167C138,210.333,138,218.667,138,226.333C138,234,138,241,138,244.5L138,248" id="d9efb3aaeee12-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MTM4LCJ5IjoyMDJ9LHsieCI6MTM4LCJ5IjoyMjd9LHsieCI6MTM4LCJ5IjoyNTJ9XQ==" data-look="classic" marker-end="url(#d9efb3aaeee12_flowchart-v2-pointEnd)"></path><path d="M138,324L138,328.167C138,332.333,138,340.667,138,348.333C138,356,138,363,138,366.5L138,370" id="d9efb3aaeee12-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6MTM4LCJ5IjozMjR9LHsieCI6MTM4LCJ5IjozNDl9LHsieCI6MTM4LCJ5IjozNzR9XQ==" data-look="classic" marker-end="url(#d9efb3aaeee12_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d9efb3aaeee12-flowchart-A-0" data-look="classic" transform="translate(138, 44)"><rect class="basic label-container" style="" x="-112.140625" y="-36" width="224.28125" height="72"></rect><g class="label" style="" transform="translate(-82.140625, -21)"><rect></rect><foreignObject width="164.28125" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>all students × all courses<br>(what should exist)</p></span></div></foreignObject></g></g><g class="node default" id="d9efb3aaeee12-flowchart-B-1" data-look="classic" transform="translate(138, 166)"><rect class="basic label-container" style="" x="-112.3125" y="-36" width="224.625" height="72"></rect><g class="label" style="" transform="translate(-82.3125, -21)"><rect></rect><foreignObject width="164.625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>minus actual enrollments<br>= missing pairs</p></span></div></foreignObject></g></g><g class="node default" id="d9efb3aaeee12-flowchart-C-3" data-look="classic" transform="translate(138, 288)"><rect class="basic label-container" style="" x="-130" y="-36" width="260" height="72"></rect><g class="label" style="" transform="translate(-100, -21)"><rect></rect><foreignObject width="200" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;"><span class="nodeLabel"><p>students with something missing</p></span></div></foreignObject></g></g><g class="node default" id="d9efb3aaeee12-flowchart-D-5" data-look="classic" transform="translate(138, 410)"><rect class="basic label-container" style="" x="-130" y="-36" width="260" height="72"></rect><g class="label" style="" transform="translate(-100, -21)"><rect></rect><foreignObject width="200" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;"><span class="nodeLabel"><p>all students minus those = answer</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d9efb3aaeee12-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d9efb3aaeee12-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d9efb3aaeee12-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

```sql
SELECT roll FROM enrollment
GROUP BY roll
HAVING COUNT(DISTINCT course_id) = (SELECT COUNT(*) FROM course);
```

or with double `NOT EXISTS`:

```sql
SELECT s.roll FROM student s
WHERE NOT EXISTS (
  SELECT 1 FROM course c
  WHERE NOT EXISTS (
    SELECT 1 FROM enrollment e WHERE e.roll = s.roll AND e.course_id = c.course_id));
```

The `COUNT` version assumes `enrollment.course_id` has a foreign key to `course`.

**Say:** "Division handles 'for all' queries. SQL has no divide operator, so I use GROUP BY with a count comparison, or double NOT EXISTS."

**Real-life example:** "candidates who have all the required skills for this job".

## 6.11 Tuple relational calculus

:::tip[In simple words]
Describe **what** rows you want, not how to get them.
:::

```text
{ t | P(t) }                                  tuples t satisfying P
{ t | emp(t) ∧ t.dept_id = 10 }               IT employees
{ t.name | emp(t) ∧ ∃d (dept(d) ∧ d.dept_id = t.dept_id ∧ d.dname='HR') }
```

Symbols: `∃` there exists, `∀` for all, `∧` and, `∨` or, `¬` not.

**Free and bound variables.** A variable under `∃` or `∀` is **bound** (`d` above). The variable before the bar is **free** (`t`), and it is what you get back.

**Unsafe expression:** `{ t | ¬emp(t) }` asks for everything that is not an employee, which is infinite.

| Relational algebra | Tuple / domain calculus |
|---|---|
| Procedural | Declarative (non-procedural) |
| Basis of execution plans | Basis of SQL's style |

**Safe** expressions return a finite result. Safe calculus and relational algebra have equal expressive power.

**Say:** "Algebra is procedural, calculus is declarative, and safe calculus is equivalent in power to algebra. SQL is mostly declarative."

**Real-life example:** "a taxi to the airport" (calculus) versus turn-by-turn directions (algebra).

## 6.12 Important questions (lecture 130)

**Result sizes** for `R` with `m` rows and `S` with `n` rows:

| Operation | Minimum | Maximum |
|---|---|---|
| `R × S` | m·n | m·n |
| `R ⋈ S` (natural) | 0 | m·n |
| `R ∪ S` | max(m,n) | m+n |
| `R ∩ S` | 0 | min(m,n) |
| `R − S` | max(0, m−n) | m |
| `R ⟕ S` (left outer) | m | m·n (when n ≥ 1) |

If the join column of `R` is a foreign key to the primary key of `S` and is `NOT NULL`, `R ⋈ S` has exactly `m` rows.

**GATE 2018 (lecture 49).** Inner, left, right and full join run on the same two tables with the same condition. Which result contains all the others? The **full outer join**: it is the inner join plus the unmatched rows of both sides.

**Say:** "A join can return anything from zero to m × n rows; with a not-null foreign key to a primary key it returns exactly the referencing table's row count."

**Real-life example:** if a report's total suddenly doubles, a join has probably matched one row to two (fan-out).

## 6.13 Test yourself

1. `emp LEFT JOIN dept` here: how many rows? — 3.
2. `NATURAL JOIN` with no common column behaves like? — Cross join.
3. Is difference commutative? — No.
4. **Find the bug:** `LEFT JOIN orders o ON ... WHERE o.status='paid'` to list all customers. — `WHERE` drops customers without orders; move the condition into `ON`.

*Sources: 43-58, 130 · **PDF:** LEC-9 (joins)*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [DBMS playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y) by Gate Smashers, with corrections and additions.

</div>
