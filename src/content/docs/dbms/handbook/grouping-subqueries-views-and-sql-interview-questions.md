---
title: "Grouping, Subqueries, Views and SQL Interview Questions"
description: "Make piles, then summarise each pile."
head: [{"tag":"title","content":"Grouping, Subqueries, Views and SQL Interview Questions | DBMS notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"8. Grouping, Subqueries, Views and SQL Interview Questions","order":8}
---

<nav class="doc-tabs" aria-label="DBMS documents" data-pagefind-ignore><a href="/dbms/handbook/" aria-current="true">Handbook</a><a href="/dbms/interview/">Interview</a><a href="/dbms/visual/">Visual guide</a><a href="/dbms/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, MySQL 8.4 and Oracle PL/SQL</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/DBMS_Learning_Handbook.pdf">Handbook PDF</a></p>

Run this setup first; all outputs below come from it.

```sql
CREATE TABLE dept (id INT PRIMARY KEY, name VARCHAR(20));
CREATE TABLE emp (id INT PRIMARY KEY, name VARCHAR(20), salary INT, dept_id INT);
INSERT INTO dept VALUES (1,'IT'),(2,'HR'),(3,'Sales');
INSERT INTO emp VALUES
 (1,'Aman',90000,1),(2,'Riya',80000,1),(3,'Sam',60000,2),
 (4,'Neha',90000,2),(5,'John',50000,NULL);
```

## 8.1 GROUP BY

:::tip[In simple words]
Make piles, then summarise each pile.
:::

```sql
SELECT dept_id, COUNT(*) AS n, AVG(salary) AS avg_sal
FROM emp GROUP BY dept_id;
```

| dept_id | n | avg_sal |
|---|---|---|
| 1 | 2 | 85000 |
| 2 | 2 | 75000 |
| NULL | 1 | 50000 |

Every selected column must be in `GROUP BY` or inside an aggregate. NULLs form one group.

With no aggregate, `GROUP BY` behaves like `DISTINCT`: `SELECT dept_id FROM emp GROUP BY dept_id` returns the same rows as `SELECT DISTINCT dept_id FROM emp`.

**Say:** "GROUP BY collapses rows with the same key into one row so aggregates apply per group."

**Real-life example:** total sales per city per month.

## 8.2 HAVING vs WHERE

```sql
SELECT dept_id, AVG(salary) FROM emp
WHERE dept_id IS NOT NULL       -- filters rows
GROUP BY dept_id
HAVING AVG(salary) > 80000;     -- filters groups
-- 1 | 85000
```

| WHERE | HAVING |
|---|---|
| Before grouping | After grouping |
| No aggregates | Aggregates allowed |
| Works with SELECT, UPDATE, DELETE | SELECT only |

`HAVING` without `GROUP BY` is legal (the whole table is one group). The PDF says otherwise.

**Say:** "WHERE filters rows before grouping, HAVING filters groups after aggregation. Filter in WHERE whenever possible so fewer rows are grouped."

**Real-life example:** "among this year's orders (WHERE), customers who spent over 10,000 (HAVING)".

## 8.3 Subqueries

:::note[Technical definition]
A query nested inside another query.
:::

| Kind | Returns | Used with |
|---|---|---|
| Scalar | one value | `=`, `>` |
| Column | one column, many rows | `IN`, `ANY`, `ALL` |
| Table | rows and columns | `FROM` (derived table) |

```sql
SELECT name FROM emp WHERE salary > (SELECT AVG(salary) FROM emp);
-- Aman, Riya, Neha   (average is 74000)

SELECT dept_id, avg_sal FROM
  (SELECT dept_id, AVG(salary) AS avg_sal FROM emp GROUP BY dept_id) t
WHERE avg_sal > 70000;
```

**Say:** "A subquery is a query inside another, in WHERE, FROM or SELECT. Scalar subqueries must return at most one value."

**Real-life example:** "products priced above the average price".

## 8.4 Non-correlated vs correlated subquery

| | Non-correlated | Correlated |
|---|---|---|
| Refers to outer row | No | Yes |
| Logically runs | Once | Once per outer row |
| Runs on its own | Yes | No |

```sql
-- correlated: highest paid in each department
SELECT name, salary, dept_id FROM emp e
WHERE salary = (SELECT MAX(salary) FROM emp x WHERE x.dept_id = e.dept_id);
-- Aman (1), Neha (2)
```

**Trap (lecture 72):** `WHERE salary IN (SELECT MAX(salary) FROM emp GROUP BY dept_id)` looks right but is not: it also accepts someone whose pay equals **another** department's maximum. Match on both columns:

```sql
SELECT name FROM emp
WHERE (dept_id, salary) IN (SELECT dept_id, MAX(salary) FROM emp GROUP BY dept_id);
-- Aman, Neha
```

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 8.4 Non-correlated vs correlated subquery" style="--w:322px"><svg id="dd14ad08440ed" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 322.328125px;" viewBox="0 0 322.328125 510.65625" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dd14ad08440ed{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dd14ad08440ed .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dd14ad08440ed .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dd14ad08440ed .error-icon{fill:var(--d-fill-3);}#dd14ad08440ed .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dd14ad08440ed .edge-thickness-normal{stroke-width:1px;}#dd14ad08440ed .edge-thickness-thick{stroke-width:3.5px;}#dd14ad08440ed .edge-pattern-solid{stroke-dasharray:0;}#dd14ad08440ed .edge-thickness-invisible{stroke-width:0;fill:none;}#dd14ad08440ed .edge-pattern-dashed{stroke-dasharray:3;}#dd14ad08440ed .edge-pattern-dotted{stroke-dasharray:2;}#dd14ad08440ed .marker{fill:var(--d-line);stroke:var(--d-line);}#dd14ad08440ed .marker.cross{stroke:var(--d-line);}#dd14ad08440ed svg{font-family:Inter Variable;font-size:14px;}#dd14ad08440ed p{margin:0;}#dd14ad08440ed .label{font-family:Inter Variable;color:var(--d-text);}#dd14ad08440ed .cluster-label text{fill:var(--d-text);}#dd14ad08440ed .cluster-label span{color:var(--d-text);}#dd14ad08440ed .cluster-label span p{background-color:transparent;}#dd14ad08440ed .label text,#dd14ad08440ed span{fill:var(--d-text);color:var(--d-text);}#dd14ad08440ed .node rect,#dd14ad08440ed .node circle,#dd14ad08440ed .node ellipse,#dd14ad08440ed .node polygon,#dd14ad08440ed .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dd14ad08440ed .rough-node .label text,#dd14ad08440ed .node .label text,#dd14ad08440ed .image-shape .label,#dd14ad08440ed .icon-shape .label{text-anchor:middle;}#dd14ad08440ed .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dd14ad08440ed .rough-node .label,#dd14ad08440ed .node .label,#dd14ad08440ed .image-shape .label,#dd14ad08440ed .icon-shape .label{text-align:center;}#dd14ad08440ed .node.clickable{cursor:pointer;}#dd14ad08440ed .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dd14ad08440ed .arrowheadPath{fill:#0b0b0b;}#dd14ad08440ed .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dd14ad08440ed .flowchart-link{stroke:var(--d-line);fill:none;}#dd14ad08440ed .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dd14ad08440ed .edgeLabel p{background-color:var(--d-fill-3);}#dd14ad08440ed .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd14ad08440ed .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dd14ad08440ed .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dd14ad08440ed .cluster text{fill:var(--d-text);}#dd14ad08440ed .cluster span{color:var(--d-text);}#dd14ad08440ed .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dd14ad08440ed .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dd14ad08440ed div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dd14ad08440ed .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dd14ad08440ed rect.text{fill:none;stroke-width:0;}#dd14ad08440ed .icon-shape,#dd14ad08440ed .image-shape{background-color:var(--d-fill-3);text-align:center;}#dd14ad08440ed .icon-shape p,#dd14ad08440ed .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dd14ad08440ed .icon-shape .label rect,#dd14ad08440ed .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd14ad08440ed .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dd14ad08440ed .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dd14ad08440ed .node .neo-node{stroke:var(--d-border);}#dd14ad08440ed [data-look="neo"].node rect,#dd14ad08440ed [data-look="neo"].cluster rect,#dd14ad08440ed [data-look="neo"].node polygon{stroke:url(#dd14ad08440ed-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd14ad08440ed [data-look="neo"].swimlane.cluster rect{filter:none;}#dd14ad08440ed [data-look="neo"].node path{stroke:url(#dd14ad08440ed-gradient);stroke-width:1px;}#dd14ad08440ed [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd14ad08440ed [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dd14ad08440ed [data-look="neo"].node circle{stroke:url(#dd14ad08440ed-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd14ad08440ed [data-look="neo"].node circle .state-start{fill:#000000;}#dd14ad08440ed [data-look="neo"].icon-shape .icon{fill:url(#dd14ad08440ed-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd14ad08440ed [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dd14ad08440ed-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd14ad08440ed :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dd14ad08440ed_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd14ad08440ed_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd14ad08440ed_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dd14ad08440ed_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dd14ad08440ed_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd14ad08440ed_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd14ad08440ed_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd14ad08440ed_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd14ad08440ed_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd14ad08440ed_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd14ad08440ed_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dd14ad08440ed_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M178.842,59L172.035,63.167C165.228,67.333,151.614,75.667,144.807,83.333C138,91,138,98,138,101.5L138,105" id="dd14ad08440ed-L_O_I_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_O_I_0" data-points="W3sieCI6MTc4Ljg0MTU4NDE1ODQxNTg2LCJ5Ijo1OX0seyJ4IjoxMzgsInkiOjg0fSx7IngiOjEzOCwieSI6MTA5fV0=" data-look="classic" marker-end="url(#dd14ad08440ed_flowchart-v2-pointEnd)"></path><path d="M138,181L138,185.167C138,189.333,138,197.667,145.682,211.129C153.365,224.592,168.729,243.183,176.411,252.479L184.094,261.775" id="dd14ad08440ed-L_I_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_I_C_0" data-points="W3sieCI6MTM4LCJ5IjoxODF9LHsieCI6MTM4LCJ5IjoyMDZ9LHsieCI6MTg2LjY0MTcwMDIzMTM4MjMsInkiOjI2NC44NTgyOTk3Njg2MTc3fV0=" data-look="classic" marker-end="url(#dd14ad08440ed_flowchart-v2-pointEnd)"></path><path d="M220.5,380.656L220.5,386.573C220.5,392.49,220.5,404.323,220.5,415.49C220.5,426.656,220.5,437.156,220.5,442.406L220.5,447.656" id="dd14ad08440ed-L_C_K_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_K_0" data-points="W3sieCI6MjIwLjUsInkiOjM4MC42NTYyNX0seyJ4IjoyMjAuNSwieSI6NDE2LjE1NjI1fSx7IngiOjIyMC41LCJ5Ijo0NTEuNjU2MjV9XQ==" data-look="classic" marker-end="url(#dd14ad08440ed_flowchart-v2-pointEnd)"></path><path d="M254.358,264.858L262.465,255.049C270.572,245.239,286.786,225.619,294.893,205.643C303,185.667,303,165.333,303,145C303,124.667,303,104.333,296.762,90.348C290.523,76.363,278.047,68.726,271.808,64.907L265.57,61.088" id="dd14ad08440ed-L_C_O_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_O_0" data-points="W3sieCI6MjU0LjM1ODI5OTc2ODYxNzcsInkiOjI2NC44NTgyOTk3Njg2MTc3fSx7IngiOjMwMywieSI6MjA2fSx7IngiOjMwMywieSI6MTQ1fSx7IngiOjMwMywieSI6ODR9LHsieCI6MjYyLjE1ODQxNTg0MTU4NDE0LCJ5Ijo1OX1d" data-look="classic" marker-end="url(#dd14ad08440ed_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_O_I_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_I_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(220.5, 416.15625)"><g class="label" data-id="L_C_K_0" transform="translate(-11.578125, -10.5)"><foreignObject width="23.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>yes</p></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_O_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dd14ad08440ed-flowchart-O-0" data-look="classic" transform="translate(220.5, 33.5)"><rect class="basic label-container" style="" x="-93.828125" y="-25.5" width="187.65625" height="51"></rect><g class="label" style="" transform="translate(-63.828125, -10.5)"><rect></rect><foreignObject width="127.65625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>take next outer row</p></span></div></foreignObject></g></g><g class="node default" id="dd14ad08440ed-flowchart-I-1" data-look="classic" transform="translate(138, 145)"><rect class="basic label-container" style="" x="-130" y="-36" width="260" height="72"></rect><g class="label" style="" transform="translate(-100, -21)"><rect></rect><foreignObject width="200" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;"><span class="nodeLabel"><p>run inner query with its dept_id</p></span></div></foreignObject></g></g><g class="node default" id="dd14ad08440ed-flowchart-C-3" data-look="classic" transform="translate(220.5, 305.828125)"><polygon points="74.828125,0 149.65625,-74.828125 74.828125,-149.65625 0,-74.828125" class="label-container" transform="translate(-74.328125, 74.828125)"></polygon><g class="label" style="" transform="translate(-49.328125, -10.5)"><rect></rect><foreignObject width="98.65625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>condition true?</p></span></div></foreignObject></g></g><g class="node default" id="dd14ad08440ed-flowchart-K-5" data-look="classic" transform="translate(220.5, 477.15625)"><rect class="basic label-container" style="" x="-60.421875" y="-25.5" width="120.84375" height="51"></rect><g class="label" style="" transform="translate(-30.421875, -10.5)"><rect></rect><foreignObject width="60.84375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>keep row</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dd14ad08440ed-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dd14ad08440ed-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dd14ad08440ed-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

Modern optimizers often rewrite correlated subqueries into joins, so "once per row" is the logical model, not a promise of speed.

**Say:** "A correlated subquery references columns of the outer query, so logically it is evaluated per row. A non-correlated one is independent and evaluated once."

**Real-life example:** "students scoring above their **own class** average" (correlated) versus above the school average (non-correlated).

## 8.5 Joins vs nested vs correlated

| | Join | Nested subquery | Correlated |
|---|---|---|---|
| Columns from both tables | Yes | Only outer | Only outer |
| Duplicates from 1:N | Possible | No with `IN`/`EXISTS` | No |
| Best for | Combining data | Filtering by a set | Per-row checks |

The lecture rule "joins are faster" is only a tendency; check `EXPLAIN`.

**Say:** "If I need columns from both tables I join. If I only need to test existence I use EXISTS. For performance I look at the execution plan rather than guess."

**Real-life example:** "customers who ordered" with a join repeats a customer per order; `EXISTS` lists each once.

## 8.6 IN and NOT IN

```sql
SELECT name FROM emp
WHERE dept_id IN (SELECT id FROM dept WHERE name IN ('IT','HR'));
-- Aman, Riya, Sam, Neha

SELECT name FROM dept
WHERE id NOT IN (SELECT dept_id FROM emp);
-- returns NOTHING
```

**The NOT IN trap.** John's `dept_id` is NULL. `3 NOT IN (1, 2, NULL)` means `3<>1 AND 3<>2 AND 3<>NULL`, which is unknown. Fix:

```sql
SELECT name FROM dept d
WHERE NOT EXISTS (SELECT 1 FROM emp e WHERE e.dept_id = d.id);
-- Sales
```

**Say:** "NOT IN returns nothing if the subquery yields a NULL. I use NOT EXISTS, which is NULL-safe."

**Real-life example:** an "unused coupons" report comes back empty because one order has no coupon.

## 8.7 EXISTS and NOT EXISTS

`EXISTS` is true as soon as the subquery finds one row; the selected columns do not matter.

**Trap:** `WHERE id EXISTS (...)` is a syntax error. `EXISTS` takes no column on its left; the link to the outer row goes inside the subquery.

```sql
SELECT name FROM dept d
WHERE EXISTS (SELECT 1 FROM emp e WHERE e.dept_id = d.id);
-- IT, HR
```

**Say:** "EXISTS checks for presence and can stop at the first match; IN compares a value with a list."

**Real-life example:** "does this user have any unpaid bill?" You stop at the first one.

## 8.8 ANY and ALL

```sql
-- higher than every HR salary (HR: 60000, 90000)
SELECT name FROM emp WHERE salary > ALL (SELECT salary FROM emp WHERE dept_id = 2);
-- (none)
-- higher than at least one HR salary
SELECT name FROM emp WHERE salary > ANY (SELECT salary FROM emp WHERE dept_id = 2);
-- Aman, Riya, Neha
```

**Say:** "> ANY means greater than the minimum, > ALL greater than the maximum, when the list has no NULLs."

**Real-life example:** "price lower than all competitors".

## 8.9 WITH clause (CTE)

```sql
WITH dept_avg AS (
  SELECT dept_id, AVG(salary) AS a FROM emp GROUP BY dept_id
)
SELECT e.name FROM emp e JOIN dept_avg d ON e.dept_id = d.dept_id
WHERE e.salary > d.a;
-- Aman, Neha
```

**Recursive CTE** (walk a hierarchy):

```sql
WITH RECURSIVE nums AS (
  SELECT 1 AS n
  UNION ALL
  SELECT n + 1 FROM nums WHERE n < 5
)
SELECT n FROM nums;   -- 1..5
```

**Say:** "A CTE is a named temporary result for one statement. It improves readability and can be recursive for trees."

**Real-life example:** all reportees under a manager at any depth.

## 8.10 Nth highest salary (very common)

```sql
-- A. second highest, subquery
SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp);  -- 80000

-- B. Nth with DENSE_RANK (N = 2)
SELECT DISTINCT salary FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM emp
) t WHERE rnk = 2;                                                          -- 80000

-- C. correlated (N-1 distinct salaries are higher)
SELECT DISTINCT salary FROM emp e
WHERE (SELECT COUNT(DISTINCT salary) FROM emp x WHERE x.salary > e.salary) = 1;

-- D. LIMIT / OFFSET
SELECT DISTINCT salary FROM emp ORDER BY salary DESC LIMIT 1 OFFSET 1;
```

| Function on 90, 90, 80 | Values |
|---|---|
| `ROW_NUMBER` | 1, 2, 3 |
| `RANK` | 1, 1, 3 |
| `DENSE_RANK` | 1, 1, 2 |

Per department: add `PARTITION BY dept_id`.

**Say:** "First I ask whether ties count once. If they do, DENSE_RANK; I mention RANK would skip numbers and ROW_NUMBER would split ties."

**Real-life example:** exam ranks: two students tie for first, is the next one second or third?

## 8.11 Three basic concept questions (lecture 85)

| Question | Answer |
|---|---|
| Can `PRIMARY KEY` be NULL, can `UNIQUE`? | No; yes |
| `COUNT(*)` vs `COUNT(1)` vs `COUNT(col)` | first two count rows (same speed in practice); third skips NULL |
| `UNION` vs `UNION ALL` | removes duplicates (extra work) vs keeps all |

**Say:** "A primary key is never NULL, a unique column can be. COUNT(*) counts rows, COUNT(column) skips NULLs. UNION removes duplicates, so I use UNION ALL when duplicates are impossible or wanted."

**Real-life example:** merging this year's and last year's orders: the ids never overlap, so UNION ALL skips the needless duplicate check.

## 8.12 Views

:::tip[In simple words]
A saved query that you can use like a table.
:::

```sql
CREATE VIEW emp_public AS
SELECT e.id, e.name, d.name AS dept FROM emp e JOIN dept d ON d.id = e.dept_id;

SELECT * FROM emp_public;          -- no salary visible
DROP VIEW emp_public;
```

To change a view, use `ALTER VIEW` in MySQL or `CREATE OR REPLACE VIEW` in MySQL, PostgreSQL and Oracle.

| Type | Stores data | Fresh | Updatable |
|---|---|---|---|
| Simple view (one table, no aggregate) | No | Always | Usually yes |
| Complex view (joins, groups) | No | Always | Usually no directly |
| Materialized view | **Yes** | Until refreshed | No (mostly) |

```sql
-- PostgreSQL / Oracle style
CREATE MATERIALIZED VIEW sales_by_day AS
SELECT order_date, SUM(total) FROM orders GROUP BY order_date;
REFRESH MATERIALIZED VIEW sales_by_day;
```

`WITH CHECK OPTION` stops inserts or updates through a view that would fall outside its `WHERE`. MySQL has no materialized views.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 8.12 Views" style="--w:859px"><svg id="d7c5ba638a21f" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 858.859375px;" viewBox="0 0 858.859375 184.61605834960938" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d7c5ba638a21f{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d7c5ba638a21f .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d7c5ba638a21f .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d7c5ba638a21f .error-icon{fill:var(--d-fill-3);}#d7c5ba638a21f .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d7c5ba638a21f .edge-thickness-normal{stroke-width:1px;}#d7c5ba638a21f .edge-thickness-thick{stroke-width:3.5px;}#d7c5ba638a21f .edge-pattern-solid{stroke-dasharray:0;}#d7c5ba638a21f .edge-thickness-invisible{stroke-width:0;fill:none;}#d7c5ba638a21f .edge-pattern-dashed{stroke-dasharray:3;}#d7c5ba638a21f .edge-pattern-dotted{stroke-dasharray:2;}#d7c5ba638a21f .marker{fill:var(--d-line);stroke:var(--d-line);}#d7c5ba638a21f .marker.cross{stroke:var(--d-line);}#d7c5ba638a21f svg{font-family:Inter Variable;font-size:14px;}#d7c5ba638a21f p{margin:0;}#d7c5ba638a21f .label{font-family:Inter Variable;color:var(--d-text);}#d7c5ba638a21f .cluster-label text{fill:var(--d-text);}#d7c5ba638a21f .cluster-label span{color:var(--d-text);}#d7c5ba638a21f .cluster-label span p{background-color:transparent;}#d7c5ba638a21f .label text,#d7c5ba638a21f span{fill:var(--d-text);color:var(--d-text);}#d7c5ba638a21f .node rect,#d7c5ba638a21f .node circle,#d7c5ba638a21f .node ellipse,#d7c5ba638a21f .node polygon,#d7c5ba638a21f .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d7c5ba638a21f .rough-node .label text,#d7c5ba638a21f .node .label text,#d7c5ba638a21f .image-shape .label,#d7c5ba638a21f .icon-shape .label{text-anchor:middle;}#d7c5ba638a21f .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d7c5ba638a21f .rough-node .label,#d7c5ba638a21f .node .label,#d7c5ba638a21f .image-shape .label,#d7c5ba638a21f .icon-shape .label{text-align:center;}#d7c5ba638a21f .node.clickable{cursor:pointer;}#d7c5ba638a21f .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d7c5ba638a21f .arrowheadPath{fill:#0b0b0b;}#d7c5ba638a21f .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d7c5ba638a21f .flowchart-link{stroke:var(--d-line);fill:none;}#d7c5ba638a21f .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d7c5ba638a21f .edgeLabel p{background-color:var(--d-fill-3);}#d7c5ba638a21f .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d7c5ba638a21f .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d7c5ba638a21f .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d7c5ba638a21f .cluster text{fill:var(--d-text);}#d7c5ba638a21f .cluster span{color:var(--d-text);}#d7c5ba638a21f .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d7c5ba638a21f .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d7c5ba638a21f div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d7c5ba638a21f .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d7c5ba638a21f rect.text{fill:none;stroke-width:0;}#d7c5ba638a21f .icon-shape,#d7c5ba638a21f .image-shape{background-color:var(--d-fill-3);text-align:center;}#d7c5ba638a21f .icon-shape p,#d7c5ba638a21f .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d7c5ba638a21f .icon-shape .label rect,#d7c5ba638a21f .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d7c5ba638a21f .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d7c5ba638a21f .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d7c5ba638a21f .node .neo-node{stroke:var(--d-border);}#d7c5ba638a21f [data-look="neo"].node rect,#d7c5ba638a21f [data-look="neo"].cluster rect,#d7c5ba638a21f [data-look="neo"].node polygon{stroke:url(#d7c5ba638a21f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7c5ba638a21f [data-look="neo"].swimlane.cluster rect{filter:none;}#d7c5ba638a21f [data-look="neo"].node path{stroke:url(#d7c5ba638a21f-gradient);stroke-width:1px;}#d7c5ba638a21f [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7c5ba638a21f [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d7c5ba638a21f [data-look="neo"].node circle{stroke:url(#d7c5ba638a21f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7c5ba638a21f [data-look="neo"].node circle .state-start{fill:#000000;}#d7c5ba638a21f [data-look="neo"].icon-shape .icon{fill:url(#d7c5ba638a21f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7c5ba638a21f [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d7c5ba638a21f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7c5ba638a21f :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d7c5ba638a21f_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d7c5ba638a21f_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d7c5ba638a21f_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d7c5ba638a21f_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d7c5ba638a21f_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7c5ba638a21f_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7c5ba638a21f_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7c5ba638a21f_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7c5ba638a21f_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d7c5ba638a21f_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d7c5ba638a21f_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d7c5ba638a21f_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M161.547,142.808L165.714,142.808C169.88,142.808,178.214,142.808,185.88,142.808C193.547,142.808,200.547,142.808,204.047,142.808L207.547,142.808" id="d7c5ba638a21f-L_Q_V_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_V_0" data-points="W3sieCI6MTYxLjU0Njg3NSwieSI6MTQyLjgwODAyNTM2MDEwNzQyfSx7IngiOjE4Ni41NDY4NzUsInkiOjE0Mi44MDgwMjUzNjAxMDc0Mn0seyJ4IjoyMTEuNTQ2ODc1LCJ5IjoxNDIuODA4MDI1MzYwMTA3NDJ9XQ==" data-look="classic" marker-end="url(#d7c5ba638a21f_flowchart-v2-pointEnd)"></path><path d="M367.719,142.808L371.885,142.808C376.052,142.808,384.385,142.808,404.286,142.808C424.188,142.808,455.656,142.808,471.391,142.808L487.125,142.808" id="d7c5ba638a21f-L_V_T_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_V_T_0" data-points="W3sieCI6MzY3LjcxODc1LCJ5IjoxNDIuODA4MDI1MzYwMTA3NDJ9LHsieCI6MzkyLjcxODc1LCJ5IjoxNDIuODA4MDI1MzYwMTA3NDJ9LHsieCI6NDkxLjEyNSwieSI6MTQyLjgwODAyNTM2MDEwNzQyfV0=" data-look="classic" marker-end="url(#d7c5ba638a21f_flowchart-v2-pointEnd)"></path><path d="M655.625,33.5L663.729,33.5C671.833,33.5,688.042,33.5,703.726,39.456C719.41,45.413,734.57,57.326,742.15,63.282L749.73,69.238" id="d7c5ba638a21f-L_Q2_M_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q2_M_0" data-points="W3sieCI6NjU1LjYyNSwieSI6MzMuNX0seyJ4Ijo3MDQuMjUsInkiOjMzLjV9LHsieCI6NzUyLjg3NSwieSI6NzEuNzA5NzgwODEyMDEwMzd9XQ==" data-look="classic" marker-end="url(#d7c5ba638a21f_flowchart-v2-pointEnd)"></path><path d="M582.219,142.808L602.557,142.808C622.896,142.808,663.573,142.808,691.491,136.852C719.41,130.895,734.57,118.982,742.15,113.026L749.73,107.07" id="d7c5ba638a21f-L_T_M_0" class="edge-thickness-normal edge-pattern-dotted edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_T_M_0" data-points="W3sieCI6NTgyLjIxODc1LCJ5IjoxNDIuODA4MDI1MzYwMTA3NDJ9LHsieCI6NzA0LjI1LCJ5IjoxNDIuODA4MDI1MzYwMTA3NDJ9LHsieCI6NzUyLjg3NSwieSI6MTA0LjU5ODI0NDU0ODA5NzA2fV0=" data-look="classic" marker-end="url(#d7c5ba638a21f_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_Q_V_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_V_T_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_Q2_M_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(704.25, 142.80802536010742)"><g class="label" data-id="L_T_M_0" transform="translate(-23.625, -10.5)"><foreignObject width="47.25" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>refresh</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d7c5ba638a21f-flowchart-Q-0" data-look="classic" transform="translate(84.7734375, 142.80802536010742)"><rect class="basic label-container" style="" x="-76.7734375" y="-25.5" width="153.546875" height="51"></rect><g class="label" style="" transform="translate(-46.7734375, -10.5)"><rect></rect><foreignObject width="93.546875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>query on view</p></span></div></foreignObject></g></g><g class="node default" id="d7c5ba638a21f-flowchart-V-1" data-look="classic" transform="translate(289.6328125, 142.80802536010742)"><rect class="basic label-container" style="" x="-78.0859375" y="-25.5" width="156.171875" height="51"></rect><g class="label" style="" transform="translate(-48.0859375, -10.5)"><rect></rect><foreignObject width="96.171875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>view definition</p></span></div></foreignObject></g></g><g class="node default" id="d7c5ba638a21f-flowchart-T-2" data-look="classic" transform="translate(536.671875, 142.80802536010742)"><path d="M0,10.538684020245842 a45.546875,10.538684020245842 0,0,0 91.09375,0 a45.546875,10.538684020245842 0,0,0 -91.09375,0 l0,46.53868402024584 a45.546875,10.538684020245842 0,0,0 91.09375,0 l0,-46.53868402024584" class="basic label-container outer-path" style="" transform="translate(-45.546875, -33.808026030368765)"></path><g class="label" style="" transform="translate(-38.046875, -0.5)"><rect></rect><foreignObject width="76.09375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>base tables</p></span></div></foreignObject></g></g><g class="node default" id="d7c5ba638a21f-flowchart-Q2-3" data-look="classic" transform="translate(536.671875, 33.5)"><rect class="basic label-container" style="" x="-118.953125" y="-25.5" width="237.90625" height="51"></rect><g class="label" style="" transform="translate(-88.953125, -10.5)"><rect></rect><foreignObject width="177.90625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>query on materialized view</p></span></div></foreignObject></g></g><g class="node default" id="d7c5ba638a21f-flowchart-M-4" data-look="classic" transform="translate(801.8671875, 88.15401268005371)"><path d="M0,10.985565132086048 a48.9921875,10.985565132086048 0,0,0 97.984375,0 a48.9921875,10.985565132086048 0,0,0 -97.984375,0 l0,46.98556513208605 a48.9921875,10.985565132086048 0,0,0 97.984375,0 l0,-46.98556513208605" class="basic label-container outer-path" style="" transform="translate(-48.9921875, -34.47834769812907)"></path><g class="label" style="" transform="translate(-41.4921875, -0.5)"><rect></rect><foreignObject width="82.984375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>stored result</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d7c5ba638a21f-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d7c5ba638a21f-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d7c5ba638a21f-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

**Say:** "A view stores only the query and gives security and simplicity. A materialized view stores the result for fast reads at the cost of staleness and refresh work."

**Real-life example:** an HR view hides salaries from team leads; a dashboard uses a materialized view refreshed every night.

## 8.13 Database objects (lecture 127)

| Object | Purpose |
|---|---|
| Table | Stores rows |
| View | Saved query |
| Index | Faster lookup |
| Sequence | Number generator |
| Synonym | Alias for an object (Oracle, SQL Server) |
| Procedure / function | Stored logic |
| Trigger | Runs automatically on an event |

**Trigger example** (PostgreSQL, audit salary changes):

```sql
CREATE TABLE salary_audit (emp_id INT, old_sal INT, new_sal INT, at TIMESTAMP DEFAULT now());

CREATE FUNCTION log_salary() RETURNS trigger AS $$
BEGIN
  INSERT INTO salary_audit(emp_id, old_sal, new_sal) VALUES (OLD.id, OLD.salary, NEW.salary);
  RETURN NEW;
END $$ LANGUAGE plpgsql;

CREATE TRIGGER trg_salary AFTER UPDATE OF salary ON emp
FOR EACH ROW EXECUTE FUNCTION log_salary();
```

**Say:** "A trigger runs automatically before or after an insert, update or delete, inside the same transaction. Good for auditing; risky for business logic because it is hidden."

**Real-life example:** a bank logs every balance change no matter which program made it.

## 8.14 Top SQL interview questions (lecture 132)

| # | Question | Short answer |
|---|---|---|
| 1 | Primary vs unique key | one and not null vs many and nullable |
| 2 | DELETE, TRUNCATE, DROP | rows, all rows, the table |
| 3 | WHERE vs HAVING | rows vs groups |
| 4 | Join types | inner, left, right, full, cross, self |
| 5 | UNION vs UNION ALL | distinct vs all |
| 6 | CHAR vs VARCHAR | fixed vs variable |
| 7 | Index | faster reads, slower writes, extra space |
| 8 | Clustered vs non-clustered | table stored in key order vs separate structure |
| 9 | View vs materialized view | query vs stored result |
| 10 | Procedure vs function | called, may control transactions vs returns a value usable in SQL |
| 11 | ACID | atomicity, consistency, isolation, durability |
| 12 | Normalization | remove redundancy and anomalies |
| 13 | Find duplicates | `GROUP BY col HAVING COUNT(*) > 1` |
| 14 | Employees earning more than their manager | self join on `manager_id` |
| 15 | Department with no employee | `NOT EXISTS` |

```sql
-- duplicates
SELECT salary, COUNT(*) FROM emp GROUP BY salary HAVING COUNT(*) > 1;  -- 90000 | 2
-- highest salary per department with the name
SELECT name, dept_id, salary FROM (
  SELECT e.*, RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) r FROM emp e
) t WHERE r = 1 AND dept_id IS NOT NULL;
-- running total
SELECT name, salary, SUM(salary) OVER (ORDER BY id) AS running FROM emp;
```

(live query rounds)

**Say:** "Let me confirm the columns, ties and NULL handling first." Then write the simplest correct query and test it on two or three rows aloud.

**Real-life example:** "highest salary per department" must say what happens with ties and with employees who have no department.

*Sources: 67-75, 81-85, 125, 127, 132, 135*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [DBMS playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y) by Gate Smashers, with corrections and additions.

</div>
