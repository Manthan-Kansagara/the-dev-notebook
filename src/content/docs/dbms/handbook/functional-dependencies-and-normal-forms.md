---
title: "Functional Dependencies and Normal Forms"
description: "When one fact is written in many places, it goes wrong."
head: [{"tag":"title","content":"Functional Dependencies and Normal Forms | DBMS notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"4. Functional Dependencies and Normal Forms","order":4}
---

<nav class="doc-tabs" aria-label="DBMS documents" data-pagefind-ignore><a href="/dbms/handbook/" aria-current="true">Handbook</a><a href="/dbms/interview/">Interview</a><a href="/dbms/visual/">Visual guide</a><a href="/dbms/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, MySQL 8.4 and Oracle PL/SQL</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/DBMS_Learning_Handbook.pdf">Handbook PDF</a></p>

## 4.1 Why normalize: the three anomalies

:::tip[In simple words]
When one fact is written in many places, it goes wrong.
:::

| roll | name | course | teacher | teacher_phone |
|---|---|---|---|---|
| 1 | Aman | DBMS | Mehta | 555 |
| 2 | Riya | DBMS | Mehta | 555 |
| 3 | Sam | OS | Rao | 777 |

| Anomaly | What happens here |
|---|---|
| **Insertion** | Cannot add a new course until a student joins it |
| **Update** | Mehta's phone changes: several rows to edit, miss one and data disagrees |
| **Deletion** | Sam leaves: we lose that OS is taught by Rao |

:::note[Technical definition]
**Normalization** is the process of decomposing relations, guided by dependencies, to reduce redundancy and remove these anomalies, without losing information.
:::

**Say:** "Redundancy causes insertion, update and deletion anomalies. Normalization splits tables so each fact is stored once."

**Real-life example:** a shop writes the supplier's address on every product row. The supplier moves, half the rows get updated, and deliveries go to the old address.

## 4.2 Functional dependency (FD)

:::tip[In simple words]
`X → Y` means: if you know X, there is only one possible Y.
:::

:::note[Technical definition]
`X → Y` holds if any two rows that agree on `X` also agree on `Y`. `X` is the determinant.
:::

`roll → name` holds. `name → roll` does not (two Amans).

**Checking an FD against rows.** Only one case breaks `X → Y`: the **same X with a different Y**.

| Two rows have | `X → Y` |
|---|---|
| same X, same Y | fine |
| different X, same Y | fine |
| different X, different Y | fine |
| **same X, different Y** | **broken** |

| Type | Meaning | Example |
|---|---|---|
| Trivial | `Y` is part of `X` | `{roll,name} → name` |
| Non-trivial | `Y` is not part of `X` | `roll → name` |

**Armstrong's axioms** (they derive every implied FD):

| Rule | Statement |
|---|---|
| Reflexivity | If `Y ⊆ X` then `X → Y` |
| Augmentation | If `X → Y` then `XZ → YZ` |
| Transitivity | If `X → Y` and `Y → Z` then `X → Z` |
| Union (derived) | `X → Y`, `X → Z` gives `X → YZ` |
| Decomposition (derived) | `X → YZ` gives `X → Y`, `X → Z` |
| Pseudo-transitivity (derived) | `X → Y`, `WY → Z` gives `WX → Z` |

**Trap:** You may split the right side, never the left. `AB → C` does not give `A → C`.

**Say:** "A functional dependency X → Y means X uniquely determines Y. It comes from business rules, not from whatever data happens to be in the table today."

**Real-life example:** PAN → person's name. Knowing the name does not give you the PAN.

## 4.3 Attribute closure and finding candidate keys

:::tip[In simple words]
The closure `X+` is everything you can work out starting from `X`.
:::

**Method.** Start with `X`. Repeatedly, if the left side of an FD is inside the set, add its right side. Stop when nothing changes.

**Example:** `R(A,B,C,D,E)`, FDs: `A → B`, `B → C`, `C → D`, `D → E`. `A+ = {A,B,C,D,E}` → `A` is a candidate key.

### Finding all candidate keys quickly

1. Attributes that never appear on any right side **must** be in every key.
2. Take their closure. If it is everything, that is the only key.
3. Otherwise add other attributes one at a time and test.

**Example:** `R(A,B,C,D)`, FDs: `AB → CD`, `D → A`. `B` is never on a right side, so every key contains `B`. `B+ = {B}` (not enough). `AB+ = {A,B,C,D}` ✓. `DB+ = {D,B,A,C}` ✓. `CB+ = {C,B}` ✗. Candidate keys: **AB, BD**.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: Finding all candidate keys quickly" style="--w:575px"><svg id="d84634b0a7bbc" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 574.609375px;" viewBox="0 0 574.609375 269" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d84634b0a7bbc{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d84634b0a7bbc .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d84634b0a7bbc .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d84634b0a7bbc .error-icon{fill:var(--d-fill-3);}#d84634b0a7bbc .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d84634b0a7bbc .edge-thickness-normal{stroke-width:1px;}#d84634b0a7bbc .edge-thickness-thick{stroke-width:3.5px;}#d84634b0a7bbc .edge-pattern-solid{stroke-dasharray:0;}#d84634b0a7bbc .edge-thickness-invisible{stroke-width:0;fill:none;}#d84634b0a7bbc .edge-pattern-dashed{stroke-dasharray:3;}#d84634b0a7bbc .edge-pattern-dotted{stroke-dasharray:2;}#d84634b0a7bbc .marker{fill:var(--d-line);stroke:var(--d-line);}#d84634b0a7bbc .marker.cross{stroke:var(--d-line);}#d84634b0a7bbc svg{font-family:Inter Variable;font-size:14px;}#d84634b0a7bbc p{margin:0;}#d84634b0a7bbc .label{font-family:Inter Variable;color:var(--d-text);}#d84634b0a7bbc .cluster-label text{fill:var(--d-text);}#d84634b0a7bbc .cluster-label span{color:var(--d-text);}#d84634b0a7bbc .cluster-label span p{background-color:transparent;}#d84634b0a7bbc .label text,#d84634b0a7bbc span{fill:var(--d-text);color:var(--d-text);}#d84634b0a7bbc .node rect,#d84634b0a7bbc .node circle,#d84634b0a7bbc .node ellipse,#d84634b0a7bbc .node polygon,#d84634b0a7bbc .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d84634b0a7bbc .rough-node .label text,#d84634b0a7bbc .node .label text,#d84634b0a7bbc .image-shape .label,#d84634b0a7bbc .icon-shape .label{text-anchor:middle;}#d84634b0a7bbc .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d84634b0a7bbc .rough-node .label,#d84634b0a7bbc .node .label,#d84634b0a7bbc .image-shape .label,#d84634b0a7bbc .icon-shape .label{text-align:center;}#d84634b0a7bbc .node.clickable{cursor:pointer;}#d84634b0a7bbc .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d84634b0a7bbc .arrowheadPath{fill:#0b0b0b;}#d84634b0a7bbc .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d84634b0a7bbc .flowchart-link{stroke:var(--d-line);fill:none;}#d84634b0a7bbc .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d84634b0a7bbc .edgeLabel p{background-color:var(--d-fill-3);}#d84634b0a7bbc .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d84634b0a7bbc .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d84634b0a7bbc .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d84634b0a7bbc .cluster text{fill:var(--d-text);}#d84634b0a7bbc .cluster span{color:var(--d-text);}#d84634b0a7bbc .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d84634b0a7bbc .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d84634b0a7bbc div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d84634b0a7bbc .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d84634b0a7bbc rect.text{fill:none;stroke-width:0;}#d84634b0a7bbc .icon-shape,#d84634b0a7bbc .image-shape{background-color:var(--d-fill-3);text-align:center;}#d84634b0a7bbc .icon-shape p,#d84634b0a7bbc .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d84634b0a7bbc .icon-shape .label rect,#d84634b0a7bbc .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d84634b0a7bbc .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d84634b0a7bbc .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d84634b0a7bbc .node .neo-node{stroke:var(--d-border);}#d84634b0a7bbc [data-look="neo"].node rect,#d84634b0a7bbc [data-look="neo"].cluster rect,#d84634b0a7bbc [data-look="neo"].node polygon{stroke:url(#d84634b0a7bbc-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d84634b0a7bbc [data-look="neo"].swimlane.cluster rect{filter:none;}#d84634b0a7bbc [data-look="neo"].node path{stroke:url(#d84634b0a7bbc-gradient);stroke-width:1px;}#d84634b0a7bbc [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d84634b0a7bbc [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d84634b0a7bbc [data-look="neo"].node circle{stroke:url(#d84634b0a7bbc-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d84634b0a7bbc [data-look="neo"].node circle .state-start{fill:#000000;}#d84634b0a7bbc [data-look="neo"].icon-shape .icon{fill:url(#d84634b0a7bbc-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d84634b0a7bbc [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d84634b0a7bbc-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d84634b0a7bbc :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d84634b0a7bbc_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d84634b0a7bbc_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d84634b0a7bbc_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d84634b0a7bbc_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d84634b0a7bbc_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d84634b0a7bbc_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d84634b0a7bbc_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d84634b0a7bbc_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d84634b0a7bbc_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d84634b0a7bbc_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d84634b0a7bbc_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d84634b0a7bbc_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M296.422,59L296.422,63.167C296.422,67.333,296.422,75.667,296.422,83.333C296.422,91,296.422,98,296.422,101.5L296.422,105" id="d84634b0a7bbc-L_S_T_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S_T_0" data-points="W3sieCI6Mjk2LjQyMTg3NSwieSI6NTl9LHsieCI6Mjk2LjQyMTg3NSwieSI6ODR9LHsieCI6Mjk2LjQyMTg3NSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#d84634b0a7bbc_flowchart-v2-pointEnd)"></path><path d="M238.094,148.592L212.978,154.66C187.862,160.728,137.63,172.864,112.514,182.432C87.398,192,87.398,199,87.398,202.5L87.398,206" id="d84634b0a7bbc-L_T_A_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_T_A_0" data-points="W3sieCI6MjM4LjA5Mzc1LCJ5IjoxNDguNTkyMDU3NTU5MzM0N30seyJ4Ijo4Ny4zOTg0Mzc1LCJ5IjoxODV9LHsieCI6ODcuMzk4NDM3NSwieSI6MjEwfV0=" data-look="classic" marker-end="url(#d84634b0a7bbc_flowchart-v2-pointEnd)"></path><path d="M296.422,160L296.422,164.167C296.422,168.333,296.422,176.667,296.422,184.333C296.422,192,296.422,199,296.422,202.5L296.422,206" id="d84634b0a7bbc-L_T_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_T_D_0" data-points="W3sieCI6Mjk2LjQyMTg3NSwieSI6MTYwfSx7IngiOjI5Ni40MjE4NzUsInkiOjE4NX0seyJ4IjoyOTYuNDIxODc1LCJ5IjoyMTB9XQ==" data-look="classic" marker-end="url(#d84634b0a7bbc_flowchart-v2-pointEnd)"></path><path d="M354.75,149.235L378.346,155.196C401.943,161.157,449.135,173.078,472.732,182.539C496.328,192,496.328,199,496.328,202.5L496.328,206" id="d84634b0a7bbc-L_T_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_T_C_0" data-points="W3sieCI6MzU0Ljc1LCJ5IjoxNDkuMjM0NzU4NDgwNTM3NzV9LHsieCI6NDk2LjMyODEyNSwieSI6MTg1fSx7IngiOjQ5Ni4zMjgxMjUsInkiOjIxMH1d" data-look="classic" marker-end="url(#d84634b0a7bbc_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_S_T_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_T_A_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_T_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_T_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d84634b0a7bbc-flowchart-S-0" data-look="classic" transform="translate(296.421875, 33.5)"><rect class="basic label-container" style="" x="-104.9453125" y="-25.5" width="209.890625" height="51"></rect><g class="label" style="" transform="translate(-74.9453125, -10.5)"><rect></rect><foreignObject width="149.890625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>B must be in every key</p></span></div></foreignObject></g></g><g class="node default" id="d84634b0a7bbc-flowchart-T-1" data-look="classic" transform="translate(296.421875, 134.5)"><rect class="basic label-container" style="" x="-58.328125" y="-25.5" width="116.65625" height="51"></rect><g class="label" style="" transform="translate(-28.328125, -10.5)"><rect></rect><foreignObject width="56.65625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>B+ = {B}</p></span></div></foreignObject></g></g><g class="node default" id="d84634b0a7bbc-flowchart-A-3" data-look="classic" transform="translate(87.3984375, 235.5)"><rect class="basic label-container" style="" x="-79.3984375" y="-25.5" width="158.796875" height="51"></rect><g class="label" style="" transform="translate(-49.3984375, -10.5)"><rect></rect><foreignObject width="98.796875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>AB+ = ABCD ✓</p></span></div></foreignObject></g></g><g class="node default" id="d84634b0a7bbc-flowchart-D-5" data-look="classic" transform="translate(296.421875, 235.5)"><rect class="basic label-container" style="" x="-79.625" y="-25.5" width="159.25" height="51"></rect><g class="label" style="" transform="translate(-49.625, -10.5)"><rect></rect><foreignObject width="99.25" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>BD+ = ABCD ✓</p></span></div></foreignObject></g></g><g class="node default" id="d84634b0a7bbc-flowchart-C-7" data-look="classic" transform="translate(496.328125, 235.5)"><rect class="basic label-container" style="" x="-70.28125" y="-25.5" width="140.5625" height="51"></rect><g class="label" style="" transform="translate(-40.28125, -10.5)"><rect></rect><foreignObject width="80.5625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>BC+ = BC ✗</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d84634b0a7bbc-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d84634b0a7bbc-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d84634b0a7bbc-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

**Prime attribute:** part of at least one candidate key (here A, B, D). **Non-prime:** the rest (C).

**One more.** `R(A,B,C,D,E)`, FDs: `A → B`, `BC → D`, `E → C`, `D → A`. `E` is never on a right side, so every key contains `E`. `E+ = {E,C}`. `AE+`, `BE+` and `DE+` all give ABCDE, `CE+` does not. Keys: **AE, BE, DE**. `C` is the only non-prime attribute.

**Say:** "I compute attribute closure. A set whose closure is all attributes is a super key; if no subset of it does that, it is a candidate key. Attributes that never appear on a right-hand side must be in every key."

**Real-life example:** from a booking number you can derive passenger, flight, seat and price, so booking number is a key. From flight number alone you cannot derive the passenger.

## 4.4 First normal form (1NF)

**Rule:** Every cell holds one atomic value; no repeating groups.

Bad:

| roll | name | courses |
|---|---|---|
| 1 | Aman | DBMS, OS |

Good (key `(roll, course)`):

| roll | name | course |
|---|---|---|
| 1 | Aman | DBMS |
| 1 | Aman | OS |

Better still: `student(roll, name)` and `enrollment(roll, course)`.

| Way to reach 1NF | Result |
|---|---|
| Repeat the row for each value | Works, but `name` is repeated |
| Columns `course1`, `course2`, ... | NULLs, and a limit on how many. This is itself a repeating group |
| **Two tables** | Clean: the best choice |

**Say:** "1NF means atomic values: one value per cell and no repeating columns like phone1, phone2, phone3."

**Real-life example:** storing `"9001,9002"` in one column makes "find who owns 9002" a string search that no normal index helps with.

## 4.5 Second normal form (2NF)

**Rule:** 1NF, and **no partial dependency**: no non-prime attribute depends on only part of a candidate key.

`enrollment(roll, course_id, course_name, grade)`, key `(roll, course_id)`. `course_id → course_name` uses only part of the key → violates 2NF.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 4.5 Second normal form (2NF)" style="--w:440px"><svg id="d7cf514e7bfa8" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 439.984375px;" viewBox="0 0 439.984375 168" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d7cf514e7bfa8{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d7cf514e7bfa8 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d7cf514e7bfa8 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d7cf514e7bfa8 .error-icon{fill:var(--d-fill-3);}#d7cf514e7bfa8 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d7cf514e7bfa8 .edge-thickness-normal{stroke-width:1px;}#d7cf514e7bfa8 .edge-thickness-thick{stroke-width:3.5px;}#d7cf514e7bfa8 .edge-pattern-solid{stroke-dasharray:0;}#d7cf514e7bfa8 .edge-thickness-invisible{stroke-width:0;fill:none;}#d7cf514e7bfa8 .edge-pattern-dashed{stroke-dasharray:3;}#d7cf514e7bfa8 .edge-pattern-dotted{stroke-dasharray:2;}#d7cf514e7bfa8 .marker{fill:var(--d-line);stroke:var(--d-line);}#d7cf514e7bfa8 .marker.cross{stroke:var(--d-line);}#d7cf514e7bfa8 svg{font-family:Inter Variable;font-size:14px;}#d7cf514e7bfa8 p{margin:0;}#d7cf514e7bfa8 .label{font-family:Inter Variable;color:var(--d-text);}#d7cf514e7bfa8 .cluster-label text{fill:var(--d-text);}#d7cf514e7bfa8 .cluster-label span{color:var(--d-text);}#d7cf514e7bfa8 .cluster-label span p{background-color:transparent;}#d7cf514e7bfa8 .label text,#d7cf514e7bfa8 span{fill:var(--d-text);color:var(--d-text);}#d7cf514e7bfa8 .node rect,#d7cf514e7bfa8 .node circle,#d7cf514e7bfa8 .node ellipse,#d7cf514e7bfa8 .node polygon,#d7cf514e7bfa8 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d7cf514e7bfa8 .rough-node .label text,#d7cf514e7bfa8 .node .label text,#d7cf514e7bfa8 .image-shape .label,#d7cf514e7bfa8 .icon-shape .label{text-anchor:middle;}#d7cf514e7bfa8 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d7cf514e7bfa8 .rough-node .label,#d7cf514e7bfa8 .node .label,#d7cf514e7bfa8 .image-shape .label,#d7cf514e7bfa8 .icon-shape .label{text-align:center;}#d7cf514e7bfa8 .node.clickable{cursor:pointer;}#d7cf514e7bfa8 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d7cf514e7bfa8 .arrowheadPath{fill:#0b0b0b;}#d7cf514e7bfa8 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d7cf514e7bfa8 .flowchart-link{stroke:var(--d-line);fill:none;}#d7cf514e7bfa8 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d7cf514e7bfa8 .edgeLabel p{background-color:var(--d-fill-3);}#d7cf514e7bfa8 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d7cf514e7bfa8 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d7cf514e7bfa8 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d7cf514e7bfa8 .cluster text{fill:var(--d-text);}#d7cf514e7bfa8 .cluster span{color:var(--d-text);}#d7cf514e7bfa8 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d7cf514e7bfa8 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d7cf514e7bfa8 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d7cf514e7bfa8 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d7cf514e7bfa8 rect.text{fill:none;stroke-width:0;}#d7cf514e7bfa8 .icon-shape,#d7cf514e7bfa8 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d7cf514e7bfa8 .icon-shape p,#d7cf514e7bfa8 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d7cf514e7bfa8 .icon-shape .label rect,#d7cf514e7bfa8 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d7cf514e7bfa8 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d7cf514e7bfa8 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d7cf514e7bfa8 .node .neo-node{stroke:var(--d-border);}#d7cf514e7bfa8 [data-look="neo"].node rect,#d7cf514e7bfa8 [data-look="neo"].cluster rect,#d7cf514e7bfa8 [data-look="neo"].node polygon{stroke:url(#d7cf514e7bfa8-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7cf514e7bfa8 [data-look="neo"].swimlane.cluster rect{filter:none;}#d7cf514e7bfa8 [data-look="neo"].node path{stroke:url(#d7cf514e7bfa8-gradient);stroke-width:1px;}#d7cf514e7bfa8 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7cf514e7bfa8 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d7cf514e7bfa8 [data-look="neo"].node circle{stroke:url(#d7cf514e7bfa8-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7cf514e7bfa8 [data-look="neo"].node circle .state-start{fill:#000000;}#d7cf514e7bfa8 [data-look="neo"].icon-shape .icon{fill:url(#d7cf514e7bfa8-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7cf514e7bfa8 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d7cf514e7bfa8-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7cf514e7bfa8 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d7cf514e7bfa8_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d7cf514e7bfa8_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d7cf514e7bfa8_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d7cf514e7bfa8_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d7cf514e7bfa8_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7cf514e7bfa8_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7cf514e7bfa8_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7cf514e7bfa8_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7cf514e7bfa8_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d7cf514e7bfa8_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d7cf514e7bfa8_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d7cf514e7bfa8_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M194.203,33.5L202.284,33.5C210.365,33.5,226.526,33.5,242.391,33.5C258.255,33.5,273.823,33.5,281.607,33.5L289.391,33.5" id="d7cf514e7bfa8-L_K_G_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_K_G_0" data-points="W3sieCI6MTk0LjIwMzEyNSwieSI6MzMuNX0seyJ4IjoyNDIuNjg3NSwieSI6MzMuNX0seyJ4IjoyOTMuMzkwNjI1LCJ5IjozMy41fV0=" data-look="classic" marker-end="url(#d7cf514e7bfa8_flowchart-v2-pointEnd)"></path><path d="M217.688,134.5L221.854,134.5C226.021,134.5,234.354,134.5,242.021,134.5C249.688,134.5,256.688,134.5,260.188,134.5L263.688,134.5" id="d7cf514e7bfa8-L_C_N_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_N_0" data-points="W3sieCI6MjE3LjY4NzUsInkiOjEzNC41fSx7IngiOjI0Mi42ODc1LCJ5IjoxMzQuNX0seyJ4IjoyNjcuNjg3NSwieSI6MTM0LjV9XQ==" data-look="classic" marker-end="url(#d7cf514e7bfa8_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_K_G_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_N_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d7cf514e7bfa8-flowchart-K-0" data-look="classic" transform="translate(112.84375, 33.5)"><rect class="basic label-container" style="" x="-81.359375" y="-25.5" width="162.71875" height="51"></rect><g class="label" style="" transform="translate(-51.359375, -10.5)"><rect></rect><foreignObject width="102.71875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>(roll, course_id)</p></span></div></foreignObject></g></g><g class="node default" id="d7cf514e7bfa8-flowchart-G-1" data-look="classic" transform="translate(349.8359375, 33.5)"><rect class="basic label-container" style="" x="-56.4453125" y="-25.5" width="112.890625" height="51"></rect><g class="label" style="" transform="translate(-26.4453125, -10.5)"><rect></rect><foreignObject width="52.890625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>grade ✓</p></span></div></foreignObject></g></g><g class="node default" id="d7cf514e7bfa8-flowchart-C-2" data-look="classic" transform="translate(112.84375, 134.5)"><rect class="basic label-container" style="" x="-104.84375" y="-25.5" width="209.6875" height="51"></rect><g class="label" style="" transform="translate(-74.84375, -10.5)"><rect></rect><foreignObject width="149.6875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>course_id (part of key)</p></span></div></foreignObject></g></g><g class="node default" id="d7cf514e7bfa8-flowchart-N-3" data-look="classic" transform="translate(349.8359375, 134.5)"><rect class="basic label-container" style="" x="-82.1484375" y="-25.5" width="164.296875" height="51"></rect><g class="label" style="" transform="translate(-52.1484375, -10.5)"><rect></rect><foreignObject width="104.296875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>course_name ✗</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d7cf514e7bfa8-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d7cf514e7bfa8-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d7cf514e7bfa8-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

**Fix:** `course(course_id, course_name)` and `enrollment(roll, course_id, grade)`.

A table whose candidate keys are all single columns is automatically in 2NF.

**Remember:** Two founders own a company together (the key is both of them). If one founder alone decides something for the company, that is a partial dependency.

**Say:** "2NF removes partial dependencies, where a non-key column depends on only part of a composite key."

**Real-life example:** in order lines keyed by (order, product), the product name depends only on the product, so it belongs in the products table.

## 4.6 Third normal form (3NF)

**Rule:** 2NF, and no **transitive dependency** of a non-prime attribute on a key.

**Precise test:** for every non-trivial `X → A`, either `X` is a super key **or** `A` is prime.

`employee(emp_id, name, dept_id, dept_name)`: `emp_id → dept_id → dept_name`. `dept_id` is not a key and `dept_name` is not prime → violates 3NF.

**Fix:** `employee(emp_id, name, dept_id)` and `department(dept_id, dept_name)`.

**Remember:** You learn from the topper directly, not from a friend of the topper. Non-key columns should hear from the key directly.

**Say:** "3NF removes transitive dependencies: non-key columns must depend on the key, the whole key and nothing but the key."

**Real-life example:** storing city and state next to PIN code on every customer: PIN determines city and state, so they repeat.

## 4.7 Boyce-Codd normal form (BCNF)

**Rule:** For every non-trivial `X → Y`, `X` is a super key. No exception for prime attributes.

**Example:** `R(student, course, teacher)`:

- `(student, course) → teacher`
- `teacher → course` (each teacher teaches one course)

Keys: `(student, course)` and `(student, teacher)`. All attributes are prime, so it is in 3NF. But `teacher` is not a super key → **not** BCNF.

**Decompose:** `R1(teacher, course)`, `R2(student, teacher)`. Lossless, but the FD `(student, course) → teacher` can no longer be checked inside one table (**not dependency preserving**).

| | 3NF | BCNF |
|---|---|---|
| Allows `X → prime` with X not a key | yes | no |
| Redundancy from FDs | a little possible | none |
| Lossless decomposition | always achievable | always achievable |
| Dependency preserving | always achievable | **not always** |

**Say:** "BCNF is stricter than 3NF: every determinant must be a super key. BCNF can force you to lose dependency preservation, so 3NF is often where real designs stop."

**Real-life example:** each coach trains only one sport; a table (player, sport, coach) repeats the coach-sport fact for every player.

## 4.8 Fourth normal form (4NF)

:::tip[In simple words]
Do not put two unrelated lists in one table.
:::

**Rule:** BCNF, and no non-trivial **multivalued dependency** `X →→ Y` unless `X` is a super key.

| emp | skill | language |
|---|---|---|
| Aman | Java | Hindi |
| Aman | Java | English |
| Aman | SQL | Hindi |
| Aman | SQL | English |

Skills and languages are independent, so every combination is needed.

**How it grows.** One person with 3 phone numbers and 3 email addresses in one table needs 3 × 3 = 9 rows. Two tables need 3 + 3 = 6.

**Fix:** `emp_skill(emp, skill)` and `emp_language(emp, language)`.

**Say:** "4NF removes multivalued dependencies: two independent one-to-many facts must not share a table."

**Real-life example:** a restaurant's menu items and delivery areas: one table would need every item repeated for every area.

## 4.9 Fifth normal form (5NF, project-join)

**Rule:** 4NF, and every non-trivial **join dependency** is implied by the candidate keys. In short: the table cannot be split further into smaller tables and rejoined without creating extra rows or losing meaning.

**Example:** `(agent, company, product)` with the business rule: *if an agent works for a company, that company makes a product, and the agent sells that product, then the agent sells that product for that company.* Then it splits into three tables: agent-company, company-product, agent-product.

It is rare in practice.

**Say:** "5NF handles join dependencies, where a table can be losslessly split into three or more parts. It is mostly theoretical; I normally design to 3NF or BCNF."

**Real-life example:** the agent, company, product rule above.

## 4.10 All normal forms at a glance

| Step | What you remove to get there |
|---|---|
| Unnormalized → 1NF | non-atomic values |
| 1NF → 2NF | partial dependencies |
| 2NF → 3NF | transitive dependencies |
| 3NF → BCNF | determinants that are not super keys |
| BCNF → 4NF | multivalued dependencies |
| 4NF → 5NF | join dependencies |

**Denormalization** is deliberately adding redundancy to make reads faster (a stored `order_total`, a reporting table). Do it after measuring, and decide who keeps the copy correct.

**Say:** "I normalize the write model to 3NF or BCNF, then denormalize specific read paths if measurements show joins are the bottleneck."

**Real-life example:** an Instagram-style `likes_count` column, updated on each like, instead of counting millions of rows on every view.

**Note on the course PDF.** It states 2NF and 3NF only in terms of the primary key. The correct definitions use **all candidate keys**.

## 4.11 Test yourself

1. `R(A,B,C)`, key `AB`, FD `B → C`. Highest normal form? — 1NF.
2. `R(A,B,C)`, FDs `A → B`, `B → C`. — 2NF (transitive).
3. A two-column relation is always in? — BCNF.
4. **Find the flaw:** "there is no FD `name → roll` because today's data has duplicates, but there is `city → pin` because today's data happens to fit." — FDs come from business rules, not current rows.
5. Which normal form may lose dependency preservation? — BCNF (and higher).

*Sources: 24-30, 33 · **PDF:** LEC-11*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [DBMS playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y) by Gate Smashers, with corrections and additions.

</div>
