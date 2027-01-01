---
title: "PL/SQL: Blocks, Loops, Procedures, Cursors"
description: "SQL plus programming: variables, IF, loops and error handling, running inside the database."
head: [{"tag":"title","content":"PL/SQL: Blocks, Loops, Procedures, Cursors | DBMS notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"9. PL/SQL: Blocks, Loops, Procedures, Cursors","order":9}
---

<nav class="doc-tabs" aria-label="DBMS documents" data-pagefind-ignore><a href="/dbms/handbook/" aria-current="true">Handbook</a><a href="/dbms/interview/">Interview</a><a href="/dbms/visual/">Visual guide</a><a href="/dbms/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, MySQL 8.4 and Oracle PL/SQL</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/DBMS_Learning_Handbook.pdf">Handbook PDF</a></p>

PL/SQL is Oracle's syntax. PostgreSQL uses PL/pgSQL (similar) and MySQL has its own stored-program syntax. The examples below are Oracle and were run on Oracle Database Free in Docker. To try them yourself, use Oracle Live SQL or SQL*Plus with `SET SERVEROUTPUT ON`.

## 9.1 What PL/SQL is

:::tip[In simple words]
SQL plus programming: variables, `IF`, loops and error handling, running inside the database.
:::

| SQL | PL/SQL |
|---|---|
| Declarative, one statement | Procedural blocks |
| What to get | How to do it |

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 9.1 What PL/SQL is" style="--w:222px"><svg id="ddad7ea54a837" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 221.96875px;" viewBox="0 0 221.96875 433" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#ddad7ea54a837{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#ddad7ea54a837 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#ddad7ea54a837 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#ddad7ea54a837 .error-icon{fill:var(--d-fill-3);}#ddad7ea54a837 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#ddad7ea54a837 .edge-thickness-normal{stroke-width:1px;}#ddad7ea54a837 .edge-thickness-thick{stroke-width:3.5px;}#ddad7ea54a837 .edge-pattern-solid{stroke-dasharray:0;}#ddad7ea54a837 .edge-thickness-invisible{stroke-width:0;fill:none;}#ddad7ea54a837 .edge-pattern-dashed{stroke-dasharray:3;}#ddad7ea54a837 .edge-pattern-dotted{stroke-dasharray:2;}#ddad7ea54a837 .marker{fill:var(--d-line);stroke:var(--d-line);}#ddad7ea54a837 .marker.cross{stroke:var(--d-line);}#ddad7ea54a837 svg{font-family:Inter Variable;font-size:14px;}#ddad7ea54a837 p{margin:0;}#ddad7ea54a837 .label{font-family:Inter Variable;color:var(--d-text);}#ddad7ea54a837 .cluster-label text{fill:var(--d-text);}#ddad7ea54a837 .cluster-label span{color:var(--d-text);}#ddad7ea54a837 .cluster-label span p{background-color:transparent;}#ddad7ea54a837 .label text,#ddad7ea54a837 span{fill:var(--d-text);color:var(--d-text);}#ddad7ea54a837 .node rect,#ddad7ea54a837 .node circle,#ddad7ea54a837 .node ellipse,#ddad7ea54a837 .node polygon,#ddad7ea54a837 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#ddad7ea54a837 .rough-node .label text,#ddad7ea54a837 .node .label text,#ddad7ea54a837 .image-shape .label,#ddad7ea54a837 .icon-shape .label{text-anchor:middle;}#ddad7ea54a837 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#ddad7ea54a837 .rough-node .label,#ddad7ea54a837 .node .label,#ddad7ea54a837 .image-shape .label,#ddad7ea54a837 .icon-shape .label{text-align:center;}#ddad7ea54a837 .node.clickable{cursor:pointer;}#ddad7ea54a837 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#ddad7ea54a837 .arrowheadPath{fill:#0b0b0b;}#ddad7ea54a837 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#ddad7ea54a837 .flowchart-link{stroke:var(--d-line);fill:none;}#ddad7ea54a837 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#ddad7ea54a837 .edgeLabel p{background-color:var(--d-fill-3);}#ddad7ea54a837 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#ddad7ea54a837 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#ddad7ea54a837 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#ddad7ea54a837 .cluster text{fill:var(--d-text);}#ddad7ea54a837 .cluster span{color:var(--d-text);}#ddad7ea54a837 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#ddad7ea54a837 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#ddad7ea54a837 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#ddad7ea54a837 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#ddad7ea54a837 rect.text{fill:none;stroke-width:0;}#ddad7ea54a837 .icon-shape,#ddad7ea54a837 .image-shape{background-color:var(--d-fill-3);text-align:center;}#ddad7ea54a837 .icon-shape p,#ddad7ea54a837 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#ddad7ea54a837 .icon-shape .label rect,#ddad7ea54a837 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#ddad7ea54a837 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#ddad7ea54a837 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#ddad7ea54a837 .node .neo-node{stroke:var(--d-border);}#ddad7ea54a837 [data-look="neo"].node rect,#ddad7ea54a837 [data-look="neo"].cluster rect,#ddad7ea54a837 [data-look="neo"].node polygon{stroke:url(#ddad7ea54a837-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#ddad7ea54a837 [data-look="neo"].swimlane.cluster rect{filter:none;}#ddad7ea54a837 [data-look="neo"].node path{stroke:url(#ddad7ea54a837-gradient);stroke-width:1px;}#ddad7ea54a837 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#ddad7ea54a837 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#ddad7ea54a837 [data-look="neo"].node circle{stroke:url(#ddad7ea54a837-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#ddad7ea54a837 [data-look="neo"].node circle .state-start{fill:#000000;}#ddad7ea54a837 [data-look="neo"].icon-shape .icon{fill:url(#ddad7ea54a837-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#ddad7ea54a837 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#ddad7ea54a837-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#ddad7ea54a837 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="ddad7ea54a837_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="ddad7ea54a837_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="ddad7ea54a837_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="ddad7ea54a837_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="ddad7ea54a837_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="ddad7ea54a837_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="ddad7ea54a837_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="ddad7ea54a837_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="ddad7ea54a837_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="ddad7ea54a837_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="ddad7ea54a837_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="ddad7ea54a837_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M110.984,80L110.984,84.167C110.984,88.333,110.984,96.667,110.984,104.333C110.984,112,110.984,119,110.984,122.5L110.984,126" id="ddad7ea54a837-L_D_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_B_0" data-points="W3sieCI6MTEwLjk4NDM3NSwieSI6ODB9LHsieCI6MTEwLjk4NDM3NSwieSI6MTA1fSx7IngiOjExMC45ODQzNzUsInkiOjEzMH1d" data-look="classic" marker-end="url(#ddad7ea54a837_flowchart-v2-pointEnd)"></path><path d="M110.984,202L110.984,206.167C110.984,210.333,110.984,218.667,110.984,226.333C110.984,234,110.984,241,110.984,244.5L110.984,248" id="ddad7ea54a837-L_B_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_E_0" data-points="W3sieCI6MTEwLjk4NDM3NSwieSI6MjAyfSx7IngiOjExMC45ODQzNzUsInkiOjIyN30seyJ4IjoxMTAuOTg0Mzc1LCJ5IjoyNTJ9XQ==" data-look="classic" marker-end="url(#ddad7ea54a837_flowchart-v2-pointEnd)"></path><path d="M110.984,324L110.984,328.167C110.984,332.333,110.984,340.667,110.984,348.333C110.984,356,110.984,363,110.984,366.5L110.984,370" id="ddad7ea54a837-L_E_F_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_E_F_0" data-points="W3sieCI6MTEwLjk4NDM3NSwieSI6MzI0fSx7IngiOjExMC45ODQzNzUsInkiOjM0OX0seyJ4IjoxMTAuOTg0Mzc1LCJ5IjozNzR9XQ==" data-look="classic" marker-end="url(#ddad7ea54a837_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_D_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_E_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_E_F_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="ddad7ea54a837-flowchart-D-0" data-look="classic" transform="translate(110.984375, 44)"><rect class="basic label-container" style="" x="-95.296875" y="-36" width="190.59375" height="72"></rect><g class="label" style="" transform="translate(-65.296875, -21)"><rect></rect><foreignObject width="130.59375" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>DECLARE (optional)<br>variables</p></span></div></foreignObject></g></g><g class="node default" id="ddad7ea54a837-flowchart-B-1" data-look="classic" transform="translate(110.984375, 166)"><rect class="basic label-container" style="" x="-66.5234375" y="-36" width="133.046875" height="72"></rect><g class="label" style="" transform="translate(-36.5234375, -21)"><rect></rect><foreignObject width="73.046875" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>BEGIN<br>statements</p></span></div></foreignObject></g></g><g class="node default" id="ddad7ea54a837-flowchart-E-2" data-look="classic" transform="translate(110.984375, 288)"><rect class="basic label-container" style="" x="-102.984375" y="-36" width="205.96875" height="72"></rect><g class="label" style="" transform="translate(-72.984375, -21)"><rect></rect><foreignObject width="145.96875" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>EXCEPTION (optional)<br>error handling</p></span></div></foreignObject></g></g><g class="node default" id="ddad7ea54a837-flowchart-F-3" data-look="classic" transform="translate(110.984375, 399.5)"><rect class="basic label-container" style="" x="-46.6484375" y="-25.5" width="93.296875" height="51"></rect><g class="label" style="" transform="translate(-16.6484375, -10.5)"><rect></rect><foreignObject width="33.296875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>END;</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="ddad7ea54a837-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="ddad7ea54a837-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="ddad7ea54a837-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

**Say:** "PL/SQL adds procedural logic to SQL and runs in the server, which saves network round trips."

**Real-life example:** month-end interest calculation over lakhs of accounts runs inside the database instead of pulling rows to the app.

## 9.2 First block

```sql
DECLARE
  a NUMBER := 10;
  b NUMBER := 20;
BEGIN
  DBMS_OUTPUT.PUT_LINE('Sum = ' || (a + b));
END;
/
-- Sum = 30
```

`:=` assigns, `=` compares, `||` concatenates, `/` runs the block.

`&a` asks the user for a value in SQL*Plus and SQL Developer (a substitution variable). The lecturer found that it does not work in Oracle's online editor, so assign the value in the code there.

```sql
IF sal > 50000 THEN ...
ELSIF sal > 30000 THEN ...
ELSE ...
END IF;
```

**Say:** "A PL/SQL block has declare, begin, exception and end sections; only begin and end are required."

**Real-life example:** like a function body with local variables and try/except.

## 9.3 Loops

```sql
DECLARE i NUMBER := 1;
BEGIN
  WHILE i <= 3 LOOP
    DBMS_OUTPUT.PUT_LINE(i);
    i := i + 1;
  END LOOP;

  FOR j IN 1..3 LOOP
    DBMS_OUTPUT.PUT_LINE(j);
  END LOOP;

  FOR k IN REVERSE 1..3 LOOP     -- 3, 2, 1
    DBMS_OUTPUT.PUT_LINE(k);
  END LOOP;

  LOOP                            -- basic loop
    i := i - 1;
    EXIT WHEN i = 0;
  END LOOP;
END;
/
```

**Say:** "There are basic, WHILE and FOR loops. Where possible one set-based SQL statement beats a row-by-row loop."

**Real-life example:** `UPDATE emp SET salary = salary*1.1` instead of looping over each employee.

## 9.4 Procedures: local and stored

| Local (nested) procedure | Stored procedure |
|---|---|
| Declared inside a block | Saved as a database object |
| Exists only for that block | Callable by anyone with permission |

```sql
CREATE OR REPLACE PROCEDURE raise_salary (
  p_id  IN  emp.id%TYPE,
  p_pct IN  NUMBER,
  p_new OUT emp.salary%TYPE
) AS
BEGIN
  UPDATE emp SET salary = salary * (1 + p_pct/100)
  WHERE id = p_id
  RETURNING salary INTO p_new;
END;
/

DECLARE v NUMBER;
BEGIN
  raise_salary(1, 10, v);
  DBMS_OUTPUT.PUT_LINE(v);
END;
/
```

| Parameter mode | Direction |
|---|---|
| `IN` (default) | into the procedure |
| `OUT` | back to the caller |
| `IN OUT` | both |

| Procedure | Function |
|---|---|
| Performs an action | Returns a value |
| Called as a statement | Usable inside SQL |
| Results through `OUT` | `RETURN` |

**Say:** "A stored procedure is named, precompiled logic kept in the database. It reduces round trips and centralises rules, but it is harder to version and test than application code."

**Real-life example:** `transfer_money(from, to, amount)` used by both the web app and the branch software.

## 9.5 Fetching data with a procedure

```sql
CREATE OR REPLACE PROCEDURE show_emp (p_id IN emp.id%TYPE) AS
  v_name emp.name%TYPE;
  v_sal  emp.salary%TYPE;
BEGIN
  SELECT name, salary INTO v_name, v_sal FROM emp WHERE id = p_id;
  DBMS_OUTPUT.PUT_LINE(v_name || ' ' || v_sal);
EXCEPTION
  WHEN NO_DATA_FOUND THEN DBMS_OUTPUT.PUT_LINE('no such employee');
END;
/
```

`SELECT INTO` must return exactly one row: zero raises `NO_DATA_FOUND`, more raises `TOO_MANY_ROWS`.

**Lecture example: read, calculate, save.** Add travel and dearness allowance into a total:

```sql
CREATE TABLE pay (id NUMBER PRIMARY KEY, ta NUMBER, da NUMBER, total NUMBER);
INSERT INTO pay VALUES (1, 200, 300, NULL);

CREATE OR REPLACE PROCEDURE set_total (p_id IN pay.id%TYPE) AS
  a pay.ta%TYPE;
  b pay.da%TYPE;
BEGIN
  SELECT ta, da INTO a, b FROM pay WHERE id = p_id;
  UPDATE pay SET total = a + b WHERE id = p_id;
END;
/
BEGIN set_total(1); END;
/
SELECT total FROM pay;
-- 500
```

In real code one statement is enough: `UPDATE pay SET total = ta + da WHERE id = 1;`

**Say:** "SELECT INTO is for exactly one row; for many rows I use a cursor."

**Real-life example:** looking up one account by account number.

## 9.6 %TYPE and %ROWTYPE

```sql
DECLARE
  v_name emp.name%TYPE;    -- same type as that column
  v_emp  emp%ROWTYPE;      -- one whole row
BEGIN
  SELECT * INTO v_emp FROM emp WHERE id = 1;
  DBMS_OUTPUT.PUT_LINE(v_emp.name || ' ' || v_emp.salary);
END;
/
```

**Say:** "%TYPE anchors a variable to a column's type and %ROWTYPE to a row, so code survives schema changes."

**Real-life example:** the name column grows from 20 to 100 characters and no procedure needs editing.

## 9.7 Cursor

:::tip[In simple words]
A bookmark that walks through query results one row at a time.
:::

| Implicit cursor | Explicit cursor |
|---|---|
| Created automatically for DML and `SELECT INTO` | Declared by you |
| `SQL%ROWCOUNT`, `SQL%FOUND` | `c%ROWCOUNT`, `c%FOUND`, `c%NOTFOUND`, `c%ISOPEN` |

| Attribute | Tells you |
|---|---|
| `%FOUND` / `%NOTFOUND` | did the last fetch return a row? |
| `%ROWCOUNT` | rows fetched or changed so far |
| `%ISOPEN` | is the cursor open? |

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 9.7 Cursor" style="--w:168px"><svg id="d58d25b683da7" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 167.828125px;" viewBox="0.5 0 167.828125 613.828125" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d58d25b683da7{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d58d25b683da7 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d58d25b683da7 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d58d25b683da7 .error-icon{fill:var(--d-fill-3);}#d58d25b683da7 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d58d25b683da7 .edge-thickness-normal{stroke-width:1px;}#d58d25b683da7 .edge-thickness-thick{stroke-width:3.5px;}#d58d25b683da7 .edge-pattern-solid{stroke-dasharray:0;}#d58d25b683da7 .edge-thickness-invisible{stroke-width:0;fill:none;}#d58d25b683da7 .edge-pattern-dashed{stroke-dasharray:3;}#d58d25b683da7 .edge-pattern-dotted{stroke-dasharray:2;}#d58d25b683da7 .marker{fill:var(--d-line);stroke:var(--d-line);}#d58d25b683da7 .marker.cross{stroke:var(--d-line);}#d58d25b683da7 svg{font-family:Inter Variable;font-size:14px;}#d58d25b683da7 p{margin:0;}#d58d25b683da7 .label{font-family:Inter Variable;color:var(--d-text);}#d58d25b683da7 .cluster-label text{fill:var(--d-text);}#d58d25b683da7 .cluster-label span{color:var(--d-text);}#d58d25b683da7 .cluster-label span p{background-color:transparent;}#d58d25b683da7 .label text,#d58d25b683da7 span{fill:var(--d-text);color:var(--d-text);}#d58d25b683da7 .node rect,#d58d25b683da7 .node circle,#d58d25b683da7 .node ellipse,#d58d25b683da7 .node polygon,#d58d25b683da7 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d58d25b683da7 .rough-node .label text,#d58d25b683da7 .node .label text,#d58d25b683da7 .image-shape .label,#d58d25b683da7 .icon-shape .label{text-anchor:middle;}#d58d25b683da7 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d58d25b683da7 .rough-node .label,#d58d25b683da7 .node .label,#d58d25b683da7 .image-shape .label,#d58d25b683da7 .icon-shape .label{text-align:center;}#d58d25b683da7 .node.clickable{cursor:pointer;}#d58d25b683da7 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d58d25b683da7 .arrowheadPath{fill:#0b0b0b;}#d58d25b683da7 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d58d25b683da7 .flowchart-link{stroke:var(--d-line);fill:none;}#d58d25b683da7 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d58d25b683da7 .edgeLabel p{background-color:var(--d-fill-3);}#d58d25b683da7 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d58d25b683da7 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d58d25b683da7 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d58d25b683da7 .cluster text{fill:var(--d-text);}#d58d25b683da7 .cluster span{color:var(--d-text);}#d58d25b683da7 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d58d25b683da7 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d58d25b683da7 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d58d25b683da7 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d58d25b683da7 rect.text{fill:none;stroke-width:0;}#d58d25b683da7 .icon-shape,#d58d25b683da7 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d58d25b683da7 .icon-shape p,#d58d25b683da7 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d58d25b683da7 .icon-shape .label rect,#d58d25b683da7 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d58d25b683da7 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d58d25b683da7 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d58d25b683da7 .node .neo-node{stroke:var(--d-border);}#d58d25b683da7 [data-look="neo"].node rect,#d58d25b683da7 [data-look="neo"].cluster rect,#d58d25b683da7 [data-look="neo"].node polygon{stroke:url(#d58d25b683da7-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d58d25b683da7 [data-look="neo"].swimlane.cluster rect{filter:none;}#d58d25b683da7 [data-look="neo"].node path{stroke:url(#d58d25b683da7-gradient);stroke-width:1px;}#d58d25b683da7 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d58d25b683da7 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d58d25b683da7 [data-look="neo"].node circle{stroke:url(#d58d25b683da7-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d58d25b683da7 [data-look="neo"].node circle .state-start{fill:#000000;}#d58d25b683da7 [data-look="neo"].icon-shape .icon{fill:url(#d58d25b683da7-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d58d25b683da7 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d58d25b683da7-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d58d25b683da7 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d58d25b683da7_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d58d25b683da7_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d58d25b683da7_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d58d25b683da7_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d58d25b683da7_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d58d25b683da7_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d58d25b683da7_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d58d25b683da7_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d58d25b683da7_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d58d25b683da7_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d58d25b683da7_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d58d25b683da7_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M83.914,59L83.914,63.167C83.914,67.333,83.914,75.667,83.914,83.333C83.914,91,83.914,98,83.914,101.5L83.914,105" id="d58d25b683da7-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6ODMuOTE0MDYyNSwieSI6NTl9LHsieCI6ODMuOTE0MDYyNSwieSI6ODR9LHsieCI6ODMuOTE0MDYyNSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#d58d25b683da7_flowchart-v2-pointEnd)"></path><path d="M83.914,160L83.914,164.167C83.914,168.333,83.914,176.667,83.914,184.333C83.914,192,83.914,199,83.914,202.5L83.914,206" id="d58d25b683da7-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6ODMuOTE0MDYyNSwieSI6MTYwfSx7IngiOjgzLjkxNDA2MjUsInkiOjE4NX0seyJ4Ijo4My45MTQwNjI1LCJ5IjoyMTB9XQ==" data-look="classic" marker-end="url(#d58d25b683da7_flowchart-v2-pointEnd)"></path><path d="M77.991,261L76.617,266.917C75.243,272.833,72.495,284.667,71.97,297.266C71.446,309.865,73.145,323.231,73.995,329.914L74.845,336.596" id="d58d25b683da7-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6NzcuOTkxMzg3MDM4OTM0NDIsInkiOjI2MX0seyJ4Ijo2OS43NDYwOTM3NSwieSI6Mjk2LjV9LHsieCI6NzUuMzQ5NTU2NDU5NzY1NDcsInkiOjM0MC41NjQ1MDYwNDAyMzQ1fV0=" data-look="classic" marker-end="url(#d58d25b683da7_flowchart-v2-pointEnd)"></path><path d="M92.479,340.565L93.412,333.22C94.346,325.876,96.214,311.188,95.925,298.577C95.635,285.965,93.188,275.431,91.965,270.164L90.742,264.896" id="d58d25b683da7-L_D_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_C_0" data-points="W3sieCI6OTIuNDc4NTY4NTQwMjM0NTMsInkiOjM0MC41NjQ1MDYwNDAyMzQ1fSx7IngiOjk4LjA4MjAzMTI1LCJ5IjoyOTYuNX0seyJ4Ijo4OS44MzY3Mzc5NjEwNjU1OCwieSI6MjYxfV0=" data-look="classic" marker-end="url(#d58d25b683da7_flowchart-v2-pointEnd)"></path><path d="M83.914,483.828L83.914,489.745C83.914,495.661,83.914,507.495,83.914,518.661C83.914,529.828,83.914,540.328,83.914,545.578L83.914,550.828" id="d58d25b683da7-L_D_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_E_0" data-points="W3sieCI6ODMuOTE0MDYyNSwieSI6NDgzLjgyODEyNX0seyJ4Ijo4My45MTQwNjI1LCJ5Ijo1MTkuMzI4MTI1fSx7IngiOjgzLjkxNDA2MjUsInkiOjU1NC44MjgxMjV9XQ==" data-look="classic" marker-end="url(#d58d25b683da7_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(97.57905, 300.45535)"><g class="label" data-id="L_D_C_0" transform="translate(-8.3359375, -10.5)"><foreignObject width="16.671875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>no</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(83.9140625, 519.328125)"><g class="label" data-id="L_D_E_0" transform="translate(-11.578125, -10.5)"><foreignObject width="23.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>yes</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d58d25b683da7-flowchart-A-0" data-look="classic" transform="translate(83.9140625, 33.5)"><rect class="basic label-container" style="" x="-61.875" y="-25.5" width="123.75" height="51"></rect><g class="label" style="" transform="translate(-31.875, -10.5)"><rect></rect><foreignObject width="63.75" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>DECLARE</p></span></div></foreignObject></g></g><g class="node default" id="d58d25b683da7-flowchart-B-1" data-look="classic" transform="translate(83.9140625, 134.5)"><rect class="basic label-container" style="" x="-49.3046875" y="-25.5" width="98.609375" height="51"></rect><g class="label" style="" transform="translate(-19.3046875, -10.5)"><rect></rect><foreignObject width="38.609375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>OPEN</p></span></div></foreignObject></g></g><g class="node default" id="d58d25b683da7-flowchart-C-2" data-look="classic" transform="translate(83.9140625, 235.5)"><rect class="basic label-container" style="" x="-52.96875" y="-25.5" width="105.9375" height="51"></rect><g class="label" style="" transform="translate(-22.96875, -10.5)"><rect></rect><foreignObject width="45.9375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>FETCH</p></span></div></foreignObject></g></g><g class="node default" id="d58d25b683da7-flowchart-D-3" data-look="classic" transform="translate(83.9140625, 407.9140625)"><polygon points="75.9140625,0 151.828125,-75.9140625 75.9140625,-151.828125 0,-75.9140625" class="label-container" transform="translate(-75.4140625, 75.9140625)"></polygon><g class="label" style="" transform="translate(-50.4140625, -10.5)"><rect></rect><foreignObject width="100.828125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>%NOTFOUND?</p></span></div></foreignObject></g></g><g class="node default" id="d58d25b683da7-flowchart-E-7" data-look="classic" transform="translate(83.9140625, 580.328125)"><rect class="basic label-container" style="" x="-52.9296875" y="-25.5" width="105.859375" height="51"></rect><g class="label" style="" transform="translate(-22.9296875, -10.5)"><rect></rect><foreignObject width="45.859375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>CLOSE</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d58d25b683da7-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d58d25b683da7-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d58d25b683da7-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

```sql
DECLARE
  CURSOR c IS SELECT name, salary FROM emp;
  r c%ROWTYPE;
BEGIN
  OPEN c;
  LOOP
    FETCH c INTO r;
    EXIT WHEN c%NOTFOUND;
    DBMS_OUTPUT.PUT_LINE(r.name);
  END LOOP;
  CLOSE c;
END;
/

-- shorter: cursor FOR loop opens, fetches and closes for you
BEGIN
  FOR r IN (SELECT name FROM emp) LOOP
    DBMS_OUTPUT.PUT_LINE(r.name);
  END LOOP;
END;
/
```

**Say:** "A cursor processes a result set row by row: declare, open, fetch, close. It is slower than set-based SQL, so I use it only when each row needs separate logic."

**Real-life example:** generating a personalised statement for each customer.

**Trap:** `EXIT WHEN c%NOTFOUND` must come right after `FETCH`, otherwise the last row is processed twice.

## 9.8 Test yourself

1. Assignment operator? — `:=`.
2. Which sections are mandatory? — `BEGIN ... END`.
3. `SELECT INTO` returns 3 rows. — `TOO_MANY_ROWS`.
4. Procedure or function in a `SELECT` list? — Function.

*Sources: 86, 121, 122, 136-139 (sequence, lecture 77, is in Chapter 7)*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [DBMS playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y) by Gate Smashers, with corrections and additions.

</div>
