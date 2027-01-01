---
title: "Decomposition, Covers and Solving Normalization Questions"
description: "After splitting a table, joining the pieces must give back exactly the original rows. \"Lossy\" joins give extra fake rows, so you lose information about which combinations were real."
head: [{"tag":"title","content":"Decomposition, Covers and Solving Normalization Questions | DBMS notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"5. Decomposition, Covers and Solving Normalization Questions","order":5}
---

<nav class="doc-tabs" aria-label="DBMS documents" data-pagefind-ignore><a href="/dbms/handbook/" aria-current="true">Handbook</a><a href="/dbms/interview/">Interview</a><a href="/dbms/visual/">Visual guide</a><a href="/dbms/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, MySQL 8.4 and Oracle PL/SQL</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/DBMS_Learning_Handbook.pdf">Handbook PDF</a></p>

## 5.1 Lossless and lossy decomposition

:::tip[In simple words]
After splitting a table, joining the pieces must give back exactly the original rows. "Lossy" joins give **extra fake rows**, so you lose information about which combinations were real.
:::

`R(emp, dept, project)`:

| emp | dept | project |
|---|---|---|
| Aman | IT | P1 |
| Riya | IT | P2 |

Split on `dept`: `R1(emp, dept)`, `R2(dept, project)`. Join gives 4 rows, including (Aman, IT, P2) which was never true. **Lossy.**

**Trap:** "Lossy" does not mean rows go missing. You get **more** rows, called spurious tuples, and can no longer tell which ones are real.

**Test for two relations** `R1`, `R2`:

1. `R1 ∪ R2 = R`,
2. `R1 ∩ R2 ≠ ∅`,
3. the common attributes are a super key of `R1` **or** of `R2`.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 5.1 Lossless and lossy decomposition" style="--w:411px"><svg id="dde114fda9d18" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 410.8125px;" viewBox="0 0 410.8125 368.609375" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dde114fda9d18{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dde114fda9d18 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dde114fda9d18 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dde114fda9d18 .error-icon{fill:var(--d-fill-3);}#dde114fda9d18 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dde114fda9d18 .edge-thickness-normal{stroke-width:1px;}#dde114fda9d18 .edge-thickness-thick{stroke-width:3.5px;}#dde114fda9d18 .edge-pattern-solid{stroke-dasharray:0;}#dde114fda9d18 .edge-thickness-invisible{stroke-width:0;fill:none;}#dde114fda9d18 .edge-pattern-dashed{stroke-dasharray:3;}#dde114fda9d18 .edge-pattern-dotted{stroke-dasharray:2;}#dde114fda9d18 .marker{fill:var(--d-line);stroke:var(--d-line);}#dde114fda9d18 .marker.cross{stroke:var(--d-line);}#dde114fda9d18 svg{font-family:Inter Variable;font-size:14px;}#dde114fda9d18 p{margin:0;}#dde114fda9d18 .label{font-family:Inter Variable;color:var(--d-text);}#dde114fda9d18 .cluster-label text{fill:var(--d-text);}#dde114fda9d18 .cluster-label span{color:var(--d-text);}#dde114fda9d18 .cluster-label span p{background-color:transparent;}#dde114fda9d18 .label text,#dde114fda9d18 span{fill:var(--d-text);color:var(--d-text);}#dde114fda9d18 .node rect,#dde114fda9d18 .node circle,#dde114fda9d18 .node ellipse,#dde114fda9d18 .node polygon,#dde114fda9d18 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dde114fda9d18 .rough-node .label text,#dde114fda9d18 .node .label text,#dde114fda9d18 .image-shape .label,#dde114fda9d18 .icon-shape .label{text-anchor:middle;}#dde114fda9d18 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dde114fda9d18 .rough-node .label,#dde114fda9d18 .node .label,#dde114fda9d18 .image-shape .label,#dde114fda9d18 .icon-shape .label{text-align:center;}#dde114fda9d18 .node.clickable{cursor:pointer;}#dde114fda9d18 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dde114fda9d18 .arrowheadPath{fill:#0b0b0b;}#dde114fda9d18 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dde114fda9d18 .flowchart-link{stroke:var(--d-line);fill:none;}#dde114fda9d18 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dde114fda9d18 .edgeLabel p{background-color:var(--d-fill-3);}#dde114fda9d18 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dde114fda9d18 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dde114fda9d18 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dde114fda9d18 .cluster text{fill:var(--d-text);}#dde114fda9d18 .cluster span{color:var(--d-text);}#dde114fda9d18 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dde114fda9d18 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dde114fda9d18 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dde114fda9d18 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dde114fda9d18 rect.text{fill:none;stroke-width:0;}#dde114fda9d18 .icon-shape,#dde114fda9d18 .image-shape{background-color:var(--d-fill-3);text-align:center;}#dde114fda9d18 .icon-shape p,#dde114fda9d18 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dde114fda9d18 .icon-shape .label rect,#dde114fda9d18 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dde114fda9d18 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dde114fda9d18 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dde114fda9d18 .node .neo-node{stroke:var(--d-border);}#dde114fda9d18 [data-look="neo"].node rect,#dde114fda9d18 [data-look="neo"].cluster rect,#dde114fda9d18 [data-look="neo"].node polygon{stroke:url(#dde114fda9d18-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dde114fda9d18 [data-look="neo"].swimlane.cluster rect{filter:none;}#dde114fda9d18 [data-look="neo"].node path{stroke:url(#dde114fda9d18-gradient);stroke-width:1px;}#dde114fda9d18 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dde114fda9d18 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dde114fda9d18 [data-look="neo"].node circle{stroke:url(#dde114fda9d18-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dde114fda9d18 [data-look="neo"].node circle .state-start{fill:#000000;}#dde114fda9d18 [data-look="neo"].icon-shape .icon{fill:url(#dde114fda9d18-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dde114fda9d18 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dde114fda9d18-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dde114fda9d18 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dde114fda9d18_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dde114fda9d18_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dde114fda9d18_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dde114fda9d18_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dde114fda9d18_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dde114fda9d18_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dde114fda9d18_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dde114fda9d18_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dde114fda9d18_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dde114fda9d18_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dde114fda9d18_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dde114fda9d18_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M142.671,189.671L132.294,203.744C121.916,217.817,101.161,245.963,90.784,265.286C80.406,284.609,80.406,295.109,80.406,300.359L80.406,305.609" id="dde114fda9d18-L_Q_L_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_L_0" data-points="W3sieCI6MTQyLjY3MDk4MDkzMTUwODUsInkiOjE4OS42NzA5ODA5MzE1MDg1fSx7IngiOjgwLjQwNjI1LCJ5IjoyNzQuMTA5Mzc1fSx7IngiOjgwLjQwNjI1LCJ5IjozMDkuNjA5Mzc1fV0=" data-look="classic" marker-end="url(#dde114fda9d18_flowchart-v2-pointEnd)"></path><path d="M240.548,189.671L250.925,203.744C261.303,217.817,282.058,245.963,292.435,265.286C302.813,284.609,302.813,295.109,302.813,300.359L302.813,305.609" id="dde114fda9d18-L_Q_X_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_X_0" data-points="W3sieCI6MjQwLjU0Nzc2OTA2ODQ5MTUsInkiOjE4OS42NzA5ODA5MzE1MDg1fSx7IngiOjMwMi44MTI1LCJ5IjoyNzQuMTA5Mzc1fSx7IngiOjMwMi44MTI1LCJ5IjozMDkuNjA5Mzc1fV0=" data-look="classic" marker-end="url(#dde114fda9d18_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(80.40625, 274.109375)"><g class="label" data-id="L_Q_L_0" transform="translate(-11.578125, -10.5)"><foreignObject width="23.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>yes</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(302.8125, 274.109375)"><g class="label" data-id="L_Q_X_0" transform="translate(-8.3359375, -10.5)"><foreignObject width="16.671875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>no</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dde114fda9d18-flowchart-Q-0" data-look="classic" transform="translate(191.609375, 123.3046875)"><polygon points="115.3046875,0 230.609375,-115.3046875 115.3046875,-230.609375 0,-115.3046875" class="label-container" transform="translate(-114.8046875, 115.3046875)"></polygon><g class="label" style="" transform="translate(-79.3046875, -21)"><rect></rect><foreignObject width="158.609375" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Common columns a key<br>of either part?</p></span></div></foreignObject></g></g><g class="node default" id="dde114fda9d18-flowchart-L-2" data-look="classic" transform="translate(80.40625, 335.109375)"><rect class="basic label-container" style="" x="-72.40625" y="-25.5" width="144.8125" height="51"></rect><g class="label" style="" transform="translate(-42.40625, -10.5)"><rect></rect><foreignObject width="84.8125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Lossless join</p></span></div></foreignObject></g></g><g class="node default" id="dde114fda9d18-flowchart-X-4" data-look="classic" transform="translate(302.8125, 335.109375)"><rect class="basic label-container" style="" x="-100" y="-25.5" width="200" height="51"></rect><g class="label" style="" transform="translate(-70, -10.5)"><rect></rect><foreignObject width="140" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Lossy: spurious rows</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dde114fda9d18-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dde114fda9d18-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dde114fda9d18-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

**Say:** "A decomposition is lossless if the natural join of the parts returns exactly the original relation. For two tables, the shared columns must be a key in at least one of them. This property is mandatory."

**Real-life example:** splitting orders and customers on `customer_name` mixes up two people with the same name. Splitting on `customer_id` does not.

## 5.2 Dependency preservation

:::tip[In simple words]
Can every business rule still be checked inside a single table?
:::

:::note[Technical definition]
A decomposition of `R` with FD set `F` preserves dependencies if `(F1 ∪ F2 ∪ ... )+ = F+`, where `Fi` are the FDs of `F+` that use only attributes of `Ri`.
:::

**Example 1.** `R(A,B,C)`, `A → B`, `B → C`. Split `R1(A,B)`, `R2(B,C)`: both FDs live in a table. **Preserved** and lossless (B is a key of R2).

**Example 2.** Same `R`, split `R1(A,B)`, `R2(A,C)`: lossless (A is a key of R1), but `B → C` cannot be checked without a join. **Not preserved.**

**Example 3 (hidden preservation).** `R(A,B,C,D)`, `A → B`, `B → C`, `C → D`, `D → A`, split into `AB`, `BC`, `CD`. Is `D → A` lost? No. `F+` also contains `B → A` (from AB), `C → B` (from BC), `D → C` (from CD), and together `D → C → B → A`. **Preserved.**

**Method:** for each FD `X → Y` you suspect is lost, start with `Z = X` and repeat for each part `Ri`: `Z = Z ∪ ((Z ∩ Ri)+ ∩ Ri)`, using closure under the full `F`. If `Y ⊆ Z` at the end, it is preserved.

**Say:** "Lossless is compulsory; dependency preservation is desirable. Without it, enforcing a rule needs a join, usually via triggers or application code."

**Real-life example:** the rule "one teacher teaches one course" survives a split only if teacher and course stay together in some table.

## 5.3 Why BCNF does not always preserve dependencies (lecture 31)

`R(A,B,C)`, `AB → C`, `C → B`. Keys: `AB`, `AC`. `C → B` breaks BCNF. Decompose into `CB` and `AC`. Now `AB → C` has `A`, `B`, `C` spread over two tables: lost.

**Lecture example:** `R(A,B,C,D)`, `AB → CD`, `D → A`. Keys: `AB`, `BD`. `D → A` breaks BCNF but not 3NF, because `A` is prime. Split into `(D,A)` and `(B,C,D)`: lossless, since `D` is a key of the first table, but `AB → CD` is lost.

**Say:** "3NF can always be reached with both lossless join and dependency preservation. BCNF guarantees lossless join only."

**Real-life example:** (city, street) → zip and zip → city: BCNF splits city and street apart, and the first rule becomes unenforceable by a key.

## 5.4 Cover and equivalence of FD sets (lecture 40)

`F` **covers** `G` if every FD in `G` follows from `F`. They are **equivalent** if each covers the other.

**Method:** for every `X → Y` in `G`, compute `X+` using `F` and check `Y ⊆ X+`. Then swap.

**Example:** `F = {A → B, B → C}`, `G = {A → B, B → C, A → C}`. `G` from `F`: `A+ = ABC` covers `A → C`. ✓ `F` from `G`: all of F is inside G. ✓ **Equivalent.**

**Say:** "Two FD sets are equivalent when their closures are equal; I check by computing attribute closures in both directions."

**Real-life example:** two analysts write different rule lists; this test tells whether they describe the same business.

## 5.5 Minimal (canonical) cover (lecture 34)

:::tip[In simple words]
The smallest rule list that means the same thing.
:::

### Steps

1. Split right sides: `X → YZ` becomes `X → Y`, `X → Z`.
2. Remove extra attributes on left sides (`AB → C`: if `A+` already contains `C`, drop `B`).
3. Remove redundant FDs (delete one, check whether its closure still gives it).

**Example:** `F = {A → BC, B → C, A → B, AB → C}`

1. `A → B`, `A → C`, `B → C`, `A → B`, `AB → C`
2. `AB → C`: `A+` contains C, so it reduces to `A → C`. Duplicates removed: `A → B`, `A → C`, `B → C`
3. `A → C` follows from `A → B → C`: remove.

### Minimal cover: `{A → B, B → C}`

**Lecture example:** `{A → B, C → B, D → ABC, AC → D}`. Split `D → A`, `D → B`, `D → C`. `D → B` already follows from `D → A → B`, so drop it. Result: `{A → B, C → B, D → AC, AC → D}`.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: Minimal cover: {A → B, B → C}" style="--w:208px"><svg id="d6ed046f90814" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 207.828125px;" viewBox="0 0 207.828125 269" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d6ed046f90814{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d6ed046f90814 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d6ed046f90814 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d6ed046f90814 .error-icon{fill:var(--d-fill-3);}#d6ed046f90814 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d6ed046f90814 .edge-thickness-normal{stroke-width:1px;}#d6ed046f90814 .edge-thickness-thick{stroke-width:3.5px;}#d6ed046f90814 .edge-pattern-solid{stroke-dasharray:0;}#d6ed046f90814 .edge-thickness-invisible{stroke-width:0;fill:none;}#d6ed046f90814 .edge-pattern-dashed{stroke-dasharray:3;}#d6ed046f90814 .edge-pattern-dotted{stroke-dasharray:2;}#d6ed046f90814 .marker{fill:var(--d-line);stroke:var(--d-line);}#d6ed046f90814 .marker.cross{stroke:var(--d-line);}#d6ed046f90814 svg{font-family:Inter Variable;font-size:14px;}#d6ed046f90814 p{margin:0;}#d6ed046f90814 .label{font-family:Inter Variable;color:var(--d-text);}#d6ed046f90814 .cluster-label text{fill:var(--d-text);}#d6ed046f90814 .cluster-label span{color:var(--d-text);}#d6ed046f90814 .cluster-label span p{background-color:transparent;}#d6ed046f90814 .label text,#d6ed046f90814 span{fill:var(--d-text);color:var(--d-text);}#d6ed046f90814 .node rect,#d6ed046f90814 .node circle,#d6ed046f90814 .node ellipse,#d6ed046f90814 .node polygon,#d6ed046f90814 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d6ed046f90814 .rough-node .label text,#d6ed046f90814 .node .label text,#d6ed046f90814 .image-shape .label,#d6ed046f90814 .icon-shape .label{text-anchor:middle;}#d6ed046f90814 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d6ed046f90814 .rough-node .label,#d6ed046f90814 .node .label,#d6ed046f90814 .image-shape .label,#d6ed046f90814 .icon-shape .label{text-align:center;}#d6ed046f90814 .node.clickable{cursor:pointer;}#d6ed046f90814 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d6ed046f90814 .arrowheadPath{fill:#0b0b0b;}#d6ed046f90814 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d6ed046f90814 .flowchart-link{stroke:var(--d-line);fill:none;}#d6ed046f90814 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d6ed046f90814 .edgeLabel p{background-color:var(--d-fill-3);}#d6ed046f90814 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d6ed046f90814 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d6ed046f90814 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d6ed046f90814 .cluster text{fill:var(--d-text);}#d6ed046f90814 .cluster span{color:var(--d-text);}#d6ed046f90814 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d6ed046f90814 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d6ed046f90814 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d6ed046f90814 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d6ed046f90814 rect.text{fill:none;stroke-width:0;}#d6ed046f90814 .icon-shape,#d6ed046f90814 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d6ed046f90814 .icon-shape p,#d6ed046f90814 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d6ed046f90814 .icon-shape .label rect,#d6ed046f90814 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d6ed046f90814 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d6ed046f90814 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d6ed046f90814 .node .neo-node{stroke:var(--d-border);}#d6ed046f90814 [data-look="neo"].node rect,#d6ed046f90814 [data-look="neo"].cluster rect,#d6ed046f90814 [data-look="neo"].node polygon{stroke:url(#d6ed046f90814-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6ed046f90814 [data-look="neo"].swimlane.cluster rect{filter:none;}#d6ed046f90814 [data-look="neo"].node path{stroke:url(#d6ed046f90814-gradient);stroke-width:1px;}#d6ed046f90814 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6ed046f90814 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d6ed046f90814 [data-look="neo"].node circle{stroke:url(#d6ed046f90814-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6ed046f90814 [data-look="neo"].node circle .state-start{fill:#000000;}#d6ed046f90814 [data-look="neo"].icon-shape .icon{fill:url(#d6ed046f90814-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6ed046f90814 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d6ed046f90814-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6ed046f90814 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d6ed046f90814_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d6ed046f90814_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d6ed046f90814_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d6ed046f90814_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d6ed046f90814_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6ed046f90814_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6ed046f90814_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6ed046f90814_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6ed046f90814_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d6ed046f90814_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d6ed046f90814_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d6ed046f90814_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M103.914,59L103.914,63.167C103.914,67.333,103.914,75.667,103.914,83.333C103.914,91,103.914,98,103.914,101.5L103.914,105" id="d6ed046f90814-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTAzLjkxNDA2MjUsInkiOjU5fSx7IngiOjEwMy45MTQwNjI1LCJ5Ijo4NH0seyJ4IjoxMDMuOTE0MDYyNSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#d6ed046f90814_flowchart-v2-pointEnd)"></path><path d="M103.914,160L103.914,164.167C103.914,168.333,103.914,176.667,103.914,184.333C103.914,192,103.914,199,103.914,202.5L103.914,206" id="d6ed046f90814-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MTAzLjkxNDA2MjUsInkiOjE2MH0seyJ4IjoxMDMuOTE0MDYyNSwieSI6MTg1fSx7IngiOjEwMy45MTQwNjI1LCJ5IjoyMTB9XQ==" data-look="classic" marker-end="url(#d6ed046f90814_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d6ed046f90814-flowchart-A-0" data-look="classic" transform="translate(103.9140625, 33.5)"><rect class="basic label-container" style="" x="-76.484375" y="-25.5" width="152.96875" height="51"></rect><g class="label" style="" transform="translate(-46.484375, -10.5)"><rect></rect><foreignObject width="92.96875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>split right side</p></span></div></foreignObject></g></g><g class="node default" id="d6ed046f90814-flowchart-B-1" data-look="classic" transform="translate(103.9140625, 134.5)"><rect class="basic label-container" style="" x="-70.9375" y="-25.5" width="141.875" height="51"></rect><g class="label" style="" transform="translate(-40.9375, -10.5)"><rect></rect><foreignObject width="81.875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>trim left side</p></span></div></foreignObject></g></g><g class="node default" id="d6ed046f90814-flowchart-C-2" data-look="classic" transform="translate(103.9140625, 235.5)"><rect class="basic label-container" style="" x="-95.9140625" y="-25.5" width="191.828125" height="51"></rect><g class="label" style="" transform="translate(-65.9140625, -10.5)"><rect></rect><foreignObject width="131.828125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>drop redundant FDs</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d6ed046f90814-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d6ed046f90814-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d6ed046f90814-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

A minimal cover is not always unique. The order of steps 2 and 3 matters: trim first.

**Say:** "A minimal cover has single attributes on the right, no extra attributes on the left and no redundant FD. It is the starting point of 3NF synthesis."

**Real-life example:** removing duplicate validation rules before turning them into constraints.

## 5.6 3NF synthesis and BCNF decomposition

### 3NF synthesis (lossless and dependency preserving)

1. Find a minimal cover.
2. Make one table per left side (merge FDs with the same left side).
3. If no table contains a candidate key, add one that does.
4. Drop tables contained in others.

**BCNF decomposition:** while some table has `X → Y` violating BCNF, replace it with `(X ∪ Y)` and `(R − Y)`.

**Example:** `R(A,B,C,D,E)`, `A → B`, `B → C`, `D → E`. Key: `AD`. 3NF synthesis: `AB`, `BC`, `DE`, plus `AD` for the key.

**Say:** "For 3NF I build one table per determinant from the minimal cover and keep a key table. For BCNF I split on each violating dependency."

**Real-life example:** student-course data becomes `student`, `course` and a small `enrollment` table; `enrollment` is the "key table".

## 5.7 How to find the highest normal form (lectures 36-39)

```text
1. Find all candidate keys
2. Mark the prime attributes
3. BCNF?  every left side is a super key                 yes → BCNF
4. 3NF?   left side is a super key, or right side prime  yes → 3NF
5. 2NF?   no part of a key determines a non-prime        yes → 2NF
6. Otherwise → 1NF
```

Check **from BCNF downwards**; it is faster.

**Worked example 1.** `R(A,B,C,D,E,F)`, `AB → C`, `C → D`, `C → E`, `E → F`, `F → A`.

- `B` is on no right side. `B+ = B`.
- `AB+ = ABCDEF` ✓, `CB+ = ABCDEF` ✓, `EB+ = EBFACD` ✓, `FB+ = FBACDE` ✓. `DB+ = DB` ✗.
- Keys: `AB, BC, BE, BF`. Prime: A, B, C, E, F. Non-prime: D.
- `C → D`: `C` is not a super key, D is not prime → not 3NF. `C` is part of key `BC` and D is non-prime → partial dependency → not 2NF.
- **Highest: 1NF.**

**Worked example 2.** `R(A,B,C,D)`, `AB → C`, `C → D`. Key `AB`. `C → D` is not partial (C is not part of a key) but is transitive → **2NF**.

**Worked example 3.** `R(A,B,C)`, `AB → C`, `C → A`. Keys `AB`, `BC`. All prime → **3NF**, not BCNF.

(when given a schema on a whiteboard)

**Say:** "First the candidate keys, then prime attributes, then I test each dependency against BCNF, 3NF and 2NF in that order." Speak each step: interviewers grade the method.

**Real-life example:** reviewing a teammate's migration: ask "what determines this column?" for every column.

## 5.8 Practice (lecture 35)

**Q1.** `R(A,B,C,D)`, `A → B`, `B → C`, `C → D`. Key? Normal form? Decompose to 3NF.

**A.** Key `A`. 2NF. `AB`, `BC`, `CD`.

**Q2.** `R(A,B,C,D)`, `AB → C`, `BC → D`.

**A.** Key `AB`. `BC → D` is transitive → 2NF. `ABC`, `BCD`.

**Q3.** Is `R1(A,B)`, `R2(C,D)` lossless for `R(A,B,C,D)`?

**A.** No, no common attribute.

**Q4.** `R(A,B,C,D,E)`, `A → BC`, `CD → E`, `B → D`, `E → A`. Candidate keys?

**A.** `A`, `E`, `BC`, `CD`.

## 5.9 Quick revision

| Property | Question it answers | Mandatory? |
|---|---|---|
| Lossless join | Can I rebuild the data exactly? | Yes |
| Dependency preservation | Can I check rules without joins? | Desirable |
| Minimal cover | What is the smallest equal rule set? | Tool |

*Sources: 31, 32, 34-42*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [DBMS playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y) by Gate Smashers, with corrections and additions.

</div>
