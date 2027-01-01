---
title: "JavaScript: values, data and functions"
description: "The engine is the motor. The runtime is the whole car: motor plus the tools that the browser or Node adds."
head: [{"tag":"title","content":"JavaScript: values, data and functions | Frontend notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"1. JavaScript: values, data and functions","order":1}
---

<nav class="doc-tabs" aria-label="Frontend documents" data-pagefind-ignore><a href="/frontend/handbook/" aria-current="true">Handbook</a><a href="/frontend/interview/">Interview</a><a href="/frontend/visual/">Visual guide</a><a href="/frontend/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>React 19, TypeScript 7 and Vite 8</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Frontend_Learning_Handbook.pdf">Handbook PDF</a></p>

Outputs come from Node.js 22, with files saved as `.mjs` (ES modules, always in strict mode).

## 1.1 How JavaScript runs

:::tip[In simple words]
The engine is the motor. The runtime is the whole car: motor plus the tools that the browser or Node adds.
:::

:::note[Technical definition]
JavaScript is a **high-level, dynamically typed, garbage-collected** language with first-class functions and prototype-based objects, standardised as **ECMAScript**. An **engine** such as V8 executes it. A **runtime** adds host APIs and an **event loop** (see 2.8).
:::

`console`, `setTimeout` and `fetch` come from the runtime, not the language. `document` and `alert` exist only in browsers, `process` only in Node.

Engines use **just-in-time (JIT) compilation**: source becomes bytecode that is interpreted, and hot functions become machine code. A **syntax error** is found while parsing, so nothing in the file runs. A **runtime error** appears only when its line runs.

**Strict mode** turns silent mistakes into errors: assigning to an undeclared name throws `ReferenceError` instead of creating a global. ES modules and class bodies are always strict; old scripts need `"use strict"`.

:::caution[Good to know]{icon="add-document"}
Java and JavaScript are unrelated.
:::

## 1.2 Variables

:::tip[In simple words]
A variable is a name tag on a value. A `const` tag cannot be moved; a `let` tag can.
:::

:::note[Technical definition]
A declaration creates a **binding** between a name and a value. `const` forbids **reassignment**; it does not make the value immutable.
:::

| | `const` | `let` | `var` |
|---|---|---|---|
| Scope | Block | Block | Function |
| Reassign | No | Yes | Yes |
| Redeclare | No | No | Yes |
| Read before its line | Error | Error | `undefined` |
| Use it? | Default | When it changes | Avoid |

Names are case-sensitive and cannot start with a digit. Use `camelCase` for variables, `PascalCase` for classes, `UPPER_SNAKE` for fixed settings.

## 1.3 Data types

:::tip[In simple words]
A value is either one simple thing, such as a number, or a container, which is an object.
:::

:::note[Technical definition]
There are **seven primitive types** (string, number, bigint, boolean, undefined, null, symbol) plus **object**. Primitives are immutable. Arrays, functions and dates are objects.
:::

`typeof x` returns a string such as `"number"`. Two surprises: `typeof null` is `"object"` (an old bug kept for compatibility) and `typeof []` is `"object"`. Use `x === null`, `Array.isArray(x)` and `x instanceof Date` instead. Functions report `"function"`.

- **`undefined`** means no value was given. **`null`** means empty on purpose. JSON drops an `undefined` field but sends a `null` one.
- **Symbol** is a unique key. Two `Symbol("id")` values are never equal. `Object.keys` and JSON skip symbol keys, but they are not private.
- **BigInt** (`10n`) holds integers of any size. Mixing it with a number in arithmetic throws `TypeError`.

**Trap:** Integers are safe only up to 2^53 - 1 (9007199254740991). `JSON.parse` silently changes larger IDs, so send them as strings.

## 1.4 References and copies

:::tip[In simple words]
Copying a number is photocopying a note. Copying an object variable is giving a friend a second key to the same house.
:::

:::note[Technical definition]
Assignment and argument passing copy the **value** of a binding. For an object that value is a **reference**, so both names reach the same object (**call by sharing**).
:::

```js
function paint(c) {
  c.color = "red";        // changes the shared object
  c = { color: "blue" };  // moves only the local name
}
const car = { color: "white" };
paint(car);
console.log(car.color, {} === {});

const user = { name: "Asha", address: { city: "Jaipur" } };
const shallow = { ...user };
const deep = structuredClone(user);
user.address.city = "Pune";
console.log(shallow.address.city, deep.address.city);
```

```text
red false
Pune Jaipur
```

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 1.4 References and copies" style="--w:370px"><svg id="d04e49e4c1e9b" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 370.0625px;" viewBox="0 0 370.0625 269" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d04e49e4c1e9b{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d04e49e4c1e9b .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d04e49e4c1e9b .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d04e49e4c1e9b .error-icon{fill:var(--d-fill-3);}#d04e49e4c1e9b .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d04e49e4c1e9b .edge-thickness-normal{stroke-width:1px;}#d04e49e4c1e9b .edge-thickness-thick{stroke-width:3.5px;}#d04e49e4c1e9b .edge-pattern-solid{stroke-dasharray:0;}#d04e49e4c1e9b .edge-thickness-invisible{stroke-width:0;fill:none;}#d04e49e4c1e9b .edge-pattern-dashed{stroke-dasharray:3;}#d04e49e4c1e9b .edge-pattern-dotted{stroke-dasharray:2;}#d04e49e4c1e9b .marker{fill:var(--d-line);stroke:var(--d-line);}#d04e49e4c1e9b .marker.cross{stroke:var(--d-line);}#d04e49e4c1e9b svg{font-family:Inter Variable;font-size:14px;}#d04e49e4c1e9b p{margin:0;}#d04e49e4c1e9b .label{font-family:Inter Variable;color:var(--d-text);}#d04e49e4c1e9b .cluster-label text{fill:var(--d-text);}#d04e49e4c1e9b .cluster-label span{color:var(--d-text);}#d04e49e4c1e9b .cluster-label span p{background-color:transparent;}#d04e49e4c1e9b .label text,#d04e49e4c1e9b span{fill:var(--d-text);color:var(--d-text);}#d04e49e4c1e9b .node rect,#d04e49e4c1e9b .node circle,#d04e49e4c1e9b .node ellipse,#d04e49e4c1e9b .node polygon,#d04e49e4c1e9b .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d04e49e4c1e9b .rough-node .label text,#d04e49e4c1e9b .node .label text,#d04e49e4c1e9b .image-shape .label,#d04e49e4c1e9b .icon-shape .label{text-anchor:middle;}#d04e49e4c1e9b .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d04e49e4c1e9b .rough-node .label,#d04e49e4c1e9b .node .label,#d04e49e4c1e9b .image-shape .label,#d04e49e4c1e9b .icon-shape .label{text-align:center;}#d04e49e4c1e9b .node.clickable{cursor:pointer;}#d04e49e4c1e9b .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d04e49e4c1e9b .arrowheadPath{fill:#0b0b0b;}#d04e49e4c1e9b .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d04e49e4c1e9b .flowchart-link{stroke:var(--d-line);fill:none;}#d04e49e4c1e9b .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d04e49e4c1e9b .edgeLabel p{background-color:var(--d-fill-3);}#d04e49e4c1e9b .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d04e49e4c1e9b .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d04e49e4c1e9b .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d04e49e4c1e9b .cluster text{fill:var(--d-text);}#d04e49e4c1e9b .cluster span{color:var(--d-text);}#d04e49e4c1e9b .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d04e49e4c1e9b .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d04e49e4c1e9b div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d04e49e4c1e9b .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d04e49e4c1e9b rect.text{fill:none;stroke-width:0;}#d04e49e4c1e9b .icon-shape,#d04e49e4c1e9b .image-shape{background-color:var(--d-fill-3);text-align:center;}#d04e49e4c1e9b .icon-shape p,#d04e49e4c1e9b .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d04e49e4c1e9b .icon-shape .label rect,#d04e49e4c1e9b .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d04e49e4c1e9b .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d04e49e4c1e9b .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d04e49e4c1e9b .node .neo-node{stroke:var(--d-border);}#d04e49e4c1e9b [data-look="neo"].node rect,#d04e49e4c1e9b [data-look="neo"].cluster rect,#d04e49e4c1e9b [data-look="neo"].node polygon{stroke:url(#d04e49e4c1e9b-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d04e49e4c1e9b [data-look="neo"].swimlane.cluster rect{filter:none;}#d04e49e4c1e9b [data-look="neo"].node path{stroke:url(#d04e49e4c1e9b-gradient);stroke-width:1px;}#d04e49e4c1e9b [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d04e49e4c1e9b [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d04e49e4c1e9b [data-look="neo"].node circle{stroke:url(#d04e49e4c1e9b-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d04e49e4c1e9b [data-look="neo"].node circle .state-start{fill:#000000;}#d04e49e4c1e9b [data-look="neo"].icon-shape .icon{fill:url(#d04e49e4c1e9b-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d04e49e4c1e9b [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d04e49e4c1e9b-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d04e49e4c1e9b :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d04e49e4c1e9b_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d04e49e4c1e9b_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d04e49e4c1e9b_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d04e49e4c1e9b_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d04e49e4c1e9b_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d04e49e4c1e9b_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d04e49e4c1e9b_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d04e49e4c1e9b_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d04e49e4c1e9b_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d04e49e4c1e9b_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d04e49e4c1e9b_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d04e49e4c1e9b_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M107.516,33.5L113.417,33.5C119.318,33.5,131.12,33.5,146.477,37.412C161.833,41.324,180.745,49.147,190.201,53.059L199.657,56.971" id="d04e49e4c1e9b-L_U_A_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_U_A_0" data-points="W3sieCI6MTA3LjUxNTYyNSwieSI6MzMuNX0seyJ4IjoxNDIuOTIxODc1LCJ5IjozMy41fSx7IngiOjIwMy4zNTI3MjI3NzIyNzcyMiwieSI6NTguNX1d" data-look="classic" marker-end="url(#d04e49e4c1e9b_flowchart-v2-pointEnd)"></path><path d="M117.922,134.5L122.089,134.5C126.255,134.5,134.589,134.5,148.211,130.588C161.833,126.676,180.745,118.853,190.201,114.941L199.657,111.029" id="d04e49e4c1e9b-L_S_A_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S_A_0" data-points="W3sieCI6MTE3LjkyMTg3NSwieSI6MTM0LjV9LHsieCI6MTQyLjkyMTg3NSwieSI6MTM0LjV9LHsieCI6MjAzLjM1MjcyMjc3MjI3NzIyLCJ5IjoxMDkuNX1d" data-look="classic" marker-end="url(#d04e49e4c1e9b_flowchart-v2-pointEnd)"></path><path d="M109.695,235.5L115.233,235.5C120.771,235.5,131.846,235.5,140.884,235.5C149.922,235.5,156.922,235.5,160.422,235.5L163.922,235.5" id="d04e49e4c1e9b-L_D_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_B_0" data-points="W3sieCI6MTA5LjY5NTMxMjUsInkiOjIzNS41fSx7IngiOjE0Mi45MjE4NzUsInkiOjIzNS41fSx7IngiOjE2Ny45MjE4NzUsInkiOjIzNS41fV0=" data-look="classic" marker-end="url(#d04e49e4c1e9b_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_U_A_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_S_A_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_D_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d04e49e4c1e9b-flowchart-U-0" data-look="classic" transform="translate(62.9609375, 33.5)"><rect class="basic label-container" style="" x="-44.5546875" y="-25.5" width="89.109375" height="51"></rect><g class="label" style="" transform="translate(-14.5546875, -10.5)"><rect></rect><foreignObject width="29.109375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>user</p></span></div></foreignObject></g></g><g class="node default" id="d04e49e4c1e9b-flowchart-A-1" data-look="classic" transform="translate(264.9921875, 84)"><rect class="basic label-container" style="" x="-77.3046875" y="-25.5" width="154.609375" height="51"></rect><g class="label" style="" transform="translate(-47.3046875, -10.5)"><rect></rect><foreignObject width="94.609375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>address: Pune</p></span></div></foreignObject></g></g><g class="node default" id="d04e49e4c1e9b-flowchart-S-2" data-look="classic" transform="translate(62.9609375, 134.5)"><rect class="basic label-container" style="" x="-54.9609375" y="-25.5" width="109.921875" height="51"></rect><g class="label" style="" transform="translate(-24.9609375, -10.5)"><rect></rect><foreignObject width="49.921875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>shallow</p></span></div></foreignObject></g></g><g class="node default" id="d04e49e4c1e9b-flowchart-D-4" data-look="classic" transform="translate(62.9609375, 235.5)"><rect class="basic label-container" style="" x="-46.734375" y="-25.5" width="93.46875" height="51"></rect><g class="label" style="" transform="translate(-16.734375, -10.5)"><rect></rect><foreignObject width="33.46875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>deep</p></span></div></foreignObject></g></g><g class="node default" id="d04e49e4c1e9b-flowchart-B-5" data-look="classic" transform="translate(264.9921875, 235.5)"><rect class="basic label-container" style="" x="-97.0703125" y="-25.5" width="194.140625" height="51"></rect><g class="label" style="" transform="translate(-67.0703125, -10.5)"><rect></rect><foreignObject width="134.140625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>own address: Jaipur</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d04e49e4c1e9b-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d04e49e4c1e9b-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d04e49e4c1e9b-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

| Copy | Depth | Functions | Date, Map, Set | Circular data |
|---|---|---|---|---|
| Spread | One level | Shared | Shared | Fine |
| JSON round trip | Deep | Dropped | Damaged | Throws |
| `structuredClone` | Deep | Throws | Kept | Fine |

`structuredClone` also loses the class of an instance.

**Immutable update.** React compares state by reference. Make a new object for every level on the path to the change and reuse the rest:

```js
const state = { user: { tags: ["x"] }, other: {} };
const next = { ...state, user: { ...state.user, tags: [...state.user.tags, "y"] } };
console.log(state.user.tags, next.user.tags, next.other === state.other);
```

```text
[ 'x' ] [ 'x', 'y' ] true
```

**Memory.** The usual picture, a teaching model, is primitives on the stack and objects on the heap. The garbage collector frees objects that can no longer be reached. A **memory leak** is an object you no longer need but still reference: a forgotten timer, a listener, a growing cache.

## 1.5 Conversion, operators and comparison

:::tip[In simple words]
Sometimes you translate a value yourself. Sometimes JavaScript does it behind your back.
:::

:::note[Technical definition]
**Explicit conversion** uses `Number()`, `String()` or `Boolean()`. **Coercion** is the implicit conversion done by operators.
:::

| Input | `Number(input)` |
|---|---|
| `" 33 "` | `33` |
| `"33abc"`, `undefined`, `{}` | `NaN` |
| `""`, `null`, `false`, `[]` | `0` |

`parseInt("33abc", 10)` gives `33`. Test the result with `Number.isNaN(x)`. The old global `isNaN("abc")` is `true`, because it converts first. `String(x)` works for every primitive, also `null` and `undefined`; `x.toString()` throws on those two.

**Falsy values:** `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Everything else is **truthy**, even `[]`, `{}` and `"0"`, apart from the browser relic `document.all`. For emptiness test `arr.length === 0` or `Object.keys(obj).length === 0`.

```js
console.log(1 + 2 + "3" + 4, "5" - 2, true + 1, [] + {});
console.log(0 || 10, 0 ?? 10, "a" && "b");
console.log(-7 % 3, 2 ** 3 ** 2, 0.1 + 0.2);
console.log(0 == "", "" == "0", null == undefined, [] == false);
console.log(null >= 0, null == 0, undefined < 0, NaN === NaN);
console.log("2" > "12", "2" > 12, Object.is(NaN, NaN));
```

```text
334 3 2 [object Object]
10 0 b
-1 512 0.30000000000000004
true false true true
true false false false
true false true
```

- **`+`** first turns objects into primitives, then joins text if either side is a string, from left to right. Other arithmetic operators convert to numbers.
- **`x++`** returns the old value, **`++x`** the new one.
- **`||`** and **`&&`** return one operand and skip the other when the answer is known. `&&` binds before `||`.
- **`??`** falls back only for `null` or `undefined`, so `0` and `""` survive. Mixing it with `||` needs brackets.
- **`?.`** gives `undefined` when the left side is nullish. `??=`, `||=` and `&&=` test and assign.
- **`===`** never converts. `==` converts first. Its one accepted use is `value == null`, which covers `null` and `undefined`.
- Two strings compare by character code. Objects compare by **identity**. React uses `Object.is`.

**Form input** is always text: trim it, reject `""`, convert, then check `Number.isFinite`. The server must validate again.

## 1.6 Strings, numbers and Math

:::tip[In simple words]
You cannot rub out one letter of a string; you write a new word. Decimal numbers are only nearly right.
:::

:::note[Technical definition]
A **string** is an immutable sequence of **UTF-16 code units**. A **number** is an **IEEE 754** 64-bit floating-point value.
:::

The engine briefly wraps a primitive in an object so that it has methods. Never write `new String()` yourself.

| Task | Method |
|---|---|
| Insert values | `` `Hi ${name}` `` |
| Find | `includes`, `indexOf` (-1 if missing), `endsWith` |
| Cut | `slice(start, end)`; negative counts from the end, unlike `substring` |
| Change | `trim`, `toLowerCase`, `replace` (first match), `replaceAll`, `padStart` |
| Text to list and back | `split`, `join` |
| URLs | `decodeURIComponent`, `URLSearchParams` |

```js
console.log("😀".length, [..."😀"].length, "hitesh".slice(-2));
console.log((123.8966).toFixed(1), (1000000).toLocaleString("en-IN"));
const roll = Math.floor(Math.random() * (20 - 10 + 1)) + 10;
console.log(roll >= 10 && roll <= 20, Math.round(-4.5), Math.trunc(-4.9));
console.log(Math.max(...[4, 9, 3]), Math.max());
```

```text
2 1 sh
123.9 10,00,000
true -4 -4
9 -Infinity
```

`toFixed` and `Intl.NumberFormat` return **strings**. Compare floats with a tolerance, and keep money in paise.

**Trap:** `Math.random()` is not secure. For tokens use `crypto.randomUUID()` or `crypto.getRandomValues()`.

## 1.7 Dates and Temporal

:::tip[In simple words]
Inside, a date is one number: milliseconds since 1 January 1970 in UTC.
:::

:::note[Technical definition]
A `Date` holds an **epoch timestamp** and no time zone. Local getters apply the zone of the computer.
:::

```js
// run with TZ=Asia/Kolkata
console.log(new Date("2023-01-14").toISOString());
console.log(new Date("2023-01-14T00:00").toISOString());
const d = new Date(2026, 0, 31);
console.log(d.getMonth(), d.getDate(), d.getDay());
d.setMonth(d.getMonth() + 1);
console.log(d.toDateString());
```

```text
2023-01-14T00:00:00.000Z
2023-01-13T18:30:00.000Z
0 31 6
Tue Mar 03 2026
```

A date-only ISO string is read as **UTC**; a date-time without a zone as **local**. `getDate()` is the day of the month, `getDay()` the weekday (0 is Sunday). Other formats depend on the engine, so exchange ISO 8601 text with a zone; display with `Intl.DateTimeFormat`.

`Date` is mutable, counts months from 0, overflows them silently and knows only local time and UTC. **Temporal** replaces it with immutable types (`Instant`, `ZonedDateTime`, `PlainDate`, `PlainTime`, `Duration`) and months from 1.

:::caution[Good to know]{icon="add-document"}
Temporal reached Stage 4 in March 2026. The source notes list Chrome 144, Firefox 139, Safari 27.3 and Node 26 as first versions. Node 22 does not have it, so test `typeof Temporal` or load a polyfill.
:::

## 1.8 Arrays

:::tip[In simple words]
A numbered row of lockers, starting at 0.
:::

:::note[Technical definition]
An **array** is an ordered, resizable object with integer keys and a writable `length`. A missing index gives `undefined`.
:::

| Need | Changes the array | Gives a new value |
|---|---|---|
| Add | `push` (end), `unshift` (start) | `[...a, x]`, `[x, ...a]` |
| Remove | `pop` (end), `shift` (start), `splice` | `filter`, `slice`, `toSpliced` |
| Replace | `a[i] = x`, `fill` | `with(i, x)`, `map` |
| Order | `sort`, `reverse` | `toSorted`, `toReversed` |
| Merge, flatten | | `concat`, spread, `flat(depth)` |

`push` and `unshift` return the new length; `pop` and `shift` return the item. Work at the start is O(n). `toSorted`, `toReversed`, `toSpliced` and `with` need Node 20 or later.

```js
const a = [0, 1, 2, 3, 4, 5];
console.log(a.slice(1, 3), a.splice(1, 3), a);
console.log([10, 1, 5].sort(), [10, 1, 5].sort((x, y) => x - y));
console.log([NaN].includes(NaN), [NaN].indexOf(NaN), [1, [2, [3]]].flat());
console.log(Array.from({ length: 3 }, (_, i) => i * i), Array.of(3));
```

```text
[ 1, 2 ] [ 1, 2, 3 ] [ 0, 4, 5 ]
[ 1, 10, 5 ] [ 1, 5, 10 ]
true -1 [ 1, 2, [ 3 ] ]
[ 0, 1, 4 ] [ 3 ]
```

- **`slice(1, 3)`** copies up to, not including, index 3. **`splice(1, 3)`** removes three items from the original.
- **`sort`** compares **strings** by default, sorts in place and is stable. Its function returns a negative number, zero or a positive number. For names use `localeCompare`.

**Trap:** `new Array(3)` makes three empty slots. `new Array(3).fill([])` puts the **same** inner array in all three; use `Array.from({ length: 3 }, () => [])`.

## 1.9 Objects, destructuring and spread

:::tip[In simple words]
An object is a contact card: you look things up by label. Destructuring unpacks it, spread tips it out, rest sweeps up the leftovers.
:::

:::note[Technical definition]
An **object** is a collection of **properties** with string or symbol keys; a function property is a **method**. **Destructuring** binds variables by key (objects) or position (arrays).
:::

Use `obj[key]` when the key is in a variable or has spaces. Remove with `delete`. `Object.hasOwn(obj, key)` checks only the object itself; `key in obj` also checks its prototypes.

```js
const course = { name: "js", price: null };
const { price: cost = 100, level = "easy" } = course;
console.log(cost, level);
const [p, , q = 5, ...rest] = [1, 2, undefined, 4, 5];
console.log(p, q, rest, { size: 10, ...{ size: 12 } });
const upper = Object.entries({ a: "x" }).map(([k, v]) => [k, v.toUpperCase()]);
console.log(Object.fromEntries(upper));
const items = [{ n: "apple", t: "fruit" }, { n: "okra", t: "veg" }];
console.log(Object.keys(Object.groupBy(items, (i) => i.t)));
```

```text
null easy
1 5 [ 4, 5 ] { size: 12 }
{ a: 'X' }
[ 'fruit', 'veg' ]
```

A default applies only to `undefined`, never to `null`. In spread the later key wins. The older `Object.assign(target, src)` changes its first argument. `Object.groupBy` needs Node 21 or later. Integer-like keys are listed first, then the others in creation order. `Object.freeze` makes an object read-only, but only on the first level (see 2.16).

:::caution[Good to know]{icon="add-document"}
A **singleton** is one shared instance. No object syntax makes one: create it once in a module and export it.
:::

## 1.10 JSON, Map and Set

:::tip[In simple words]
JSON is data as plain text. A Map is a dictionary whose labels can be anything. A Set refuses duplicates.
:::

:::note[Technical definition]
`JSON.stringify` serialises a value and `JSON.parse` reads it back. **Map** and **Set** keep insertion order and compare like `===`, except that `NaN` matches `NaN`.
:::

| Value | In JSON |
|---|---|
| `undefined`, function, symbol | Key removed; `null` in an array |
| `NaN`, `Infinity` | `null` |
| `Date` | ISO string; stays a string after parsing |
| `Map`, `Set` | `{}` |
| BigInt, circular reference | Throws `TypeError` |

JSON needs double quotes and allows no comments. `JSON.parse` throws on bad text and checks only syntax, not the shape. API answers are often `{ total, results: [...] }`, so look at the shape before you call `map`.

Use an **object** for records with known fields. Use a **Map** for changing keys, keys that are not strings, or when you need `size`.

```js
const A = new Set([1, 2, 2, 3]), B = new Set([3, 4]);
console.log([...A], A.union(B).size, A.intersection(B), A.difference(B));
const users = [{ id: 1, e: "a" }, { id: 2, e: "b" }, { id: 1, e: "c" }];
console.log([...new Map(users.map((u) => [u.id, u])).values()]);
```

```text
[ 1, 2, 3 ] 4 Set(1) { 3 } Set(2) { 1, 2 }
[ { id: 1, e: 'c' }, { id: 2, e: 'b' } ]
```

The last line removes duplicates by ID; the last one wins. Set methods are ES2025 and work in Node 22. **WeakMap** and **WeakSet** do not keep their keys alive, which suits caches tied to an object. They have no `size` and cannot be looped.

## 1.11 Functions

:::tip[In simple words]
A recipe. Write it once and cook it with different ingredients.
:::

:::note[Technical definition]
A function is a **callable object**. **Parameters** are names in the definition, **arguments** are values in the call. Without `return` the result is `undefined`.
:::

| Form | Example | Notes |
|---|---|---|
| Declaration | `function f() {}` | Callable before its line |
| Expression | `const f = function () {}` | Usable after the assignment |
| Arrow | `(x) => x * 2` | No own `this`; not for `new` |
| Method | `{ f() {} }` | Use it when you need `this` (see 2.13) |

```js
const add = (a, b) => a + b;
console.log(add(3), add(1, 2, 3));
const greet = (name = "guest", ...others) => [name, others];
console.log(greet(), greet(null, 1, 2));
console.log((() => { x: 1; })(), (() => ({ x: 1 }))());
```

```text
NaN 3
[ 'guest', [] ] [ null, [ 1, 2 ] ]
undefined { x: 1 }
```

- Missing arguments are `undefined`; extra ones are ignored. **Rest parameters** replace the old `arguments` object.
- An arrow with `{ }` needs `return`. To return an object, write `({ ... })`.
- A line break after `return` ends the statement.
- A **higher-order function** takes or returns a function. The one passed in is a **callback**: pass `save`, not `save()`.
- A **pure function** gives the same output for the same input and changes nothing outside.
- An **IIFE**, `(() => { ... })()`, runs at once and hides its variables. Modules replaced most uses. End the line before it with a semicolon.

## 1.12 Scope, hoisting and the call stack

:::tip[In simple words]
From an inner room you can see the outer rooms, but nobody outside sees in.
:::

:::note[Technical definition]
**Scope** is where a name is visible: global, module, function or block. **Lexical scope** means that names are looked up from where the code is **written**, outward along the **scope chain**.
:::

An inner variable with the same name **shadows** the outer one. **Hoisting** means that declarations are registered when a scope is entered, before its lines run.

| Declaration | Before its line |
|---|---|
| `function f() {}`, `import` | Ready |
| `var x` | `undefined` |
| `let`, `const`, `class` | **Temporal dead zone (TDZ)**: throws `ReferenceError` |

```js
console.log(typeof a, typeof b);
var a = 1;
function b() {}
let v = "global";
try {
  console.log(v);
  let v = "local";
} catch (e) {
  console.log(e.message);
}
```

```text
undefined function
Cannot access 'v' before initialization
```

The inner `v` is hoisted, so it hides the global one, but it is not initialised yet.

Every call creates an **execution context**: local bindings, a link to the outer scope and `this`. Contexts sit on the **call stack**, last in, first out. Endless recursion ends in `RangeError: Maximum call stack size exceeded`.

## 1.13 Closures

:::tip[In simple words]
A function leaves home with a backpack that holds the variables from the place where it was born.
:::

:::note[Technical definition]
A **closure** is a function together with references to its surrounding lexical environment. It keeps access after the outer function has returned, and it holds the **variable**, not a copy.
:::

```js
function counter() {
  let c = 0;
  return { inc: () => ++c, get: () => c };
}
const x = counter(), y = counter();
x.inc(); x.inc(); y.inc();
console.log(x.get(), y.get(), x.c);

const withVar = [], withLet = [];
for (var i = 0; i < 3; i++) withVar.push(() => i);
for (let j = 0; j < 3; j++) withLet.push(() => j);
console.log(withVar.map((f) => f()), withLet.map((f) => f()));
```

```text
2 1 undefined
[ 3, 3, 3 ] [ 0, 1, 2 ]
```

`var` makes one shared variable; `let` in a `for` header makes a new one per turn. The result is the same with `setTimeout`.

Closures give you private state, event handlers that remember an ID, `once` (remembers a flag), `memoize` (a cache) and **debounce** (a timer ID), which waits until calls stop:

```js
function debounce(fn, ms) {
  let id;
  return function (...args) {
    clearTimeout(id);
    id = setTimeout(() => fn.apply(this, args), ms);
  };
}
const search = debounce((q) => console.log("search", q), 20);
search("r"); search("re"); search("react");
```

```text
search react
```

**Trap:** A **stale closure** reads old variables. In React each render has its own state constants, so a timer made in the first render keeps the first value. Use `setCount(c => c + 1)`.

## 1.14 Modules

:::tip[In simple words]
Separate drawers with labels. You take out only what you need.
:::

:::note[Technical definition]
A **module** is a file with its own scope and declared exports and imports. It is evaluated **once**, however many files import it.
:::

```js
// math.js
export const PI = 3.14;
export default function area(r) { return PI * r * r; }
// main.js
import area, { PI } from "./math.js";
```

| | ES modules | CommonJS |
|---|---|---|
| Syntax | `import`, `export` | `require`, `module.exports` |
| Loading | Analysed before running | When the line runs |
| Top-level `await` | Yes | No |
| In Node | `.mjs` or `"type": "module"` | `.cjs` or `"type": "commonjs"` |

A file can have many **named exports** (exact name) and one **default export** (any name). Imports are **read-only live bindings**: they show later changes. `await import("./chart.js")` loads code on demand. Browsers need `<script type="module">` over HTTP.

:::caution[Good to know]{icon="add-document"}
Since Node 22.12, `require()` can load an ES module, unless it uses top-level `await`.
:::

## 1.15 Decisions and loops

:::tip[In simple words]
A fork in the road, and a path you walk again and again.
:::

:::note[Technical definition]
`if` runs the first true branch. `switch` compares with `===` and continues into the next case until `break` or `return`. The **ternary** `c ? a : b` is an expression and gives back a value.
:::

Handle bad cases first and return early (**guard clauses**). A missing `break` causes **fall-through**. Cases share one block, so add braces when a case declares variables.

| Loop | Use it for |
|---|---|
| `for` | A counter |
| `while` | An unknown number of rounds, maybe zero |
| `do...while` | At least one round |
| `for...of` | **Values** of an array, string, Map or Set |
| `for...in` | **Keys** of an object, inherited ones too; not for arrays |

`break` leaves the loop, `continue` skips to the next round, and a **label** targets an outer loop.

An object is **iterable** if it has a `Symbol.iterator` method that returns an iterator with `next()`. Plain objects are not, so loop over `Object.entries(obj)`. A **generator** (`function*`) makes an iterable easily: it pauses at each `yield`.

```js
function* naturals() { let n = 1; while (true) yield n++; }
console.log(naturals().filter((n) => n % 2 === 0).take(3).toArray());
```

```text
[ 2, 4, 6 ]
```

These **iterator helpers** are ES2025 and work in Node 22. They are **lazy**, so an endless sequence is fine.

## 1.16 Array methods

:::tip[In simple words]
You say what to do with one item. The method does the walking.
:::

:::note[Technical definition]
These higher-order functions call your callback with `(element, index, array)`; `reduce` puts the accumulator first: `(acc, element, index, array)`.
:::

| Method | Returns | Empty array or no match |
|---|---|---|
| `forEach` | `undefined` | `undefined` |
| `map` | New array, same length | `[]` |
| `filter` | New array of items that pass | `[]` |
| `find`, `findLast` | First, last match | `undefined` |
| `findIndex` | Its position | `-1` |
| `some` | Does one pass? | `false` |
| `every` | Do all pass? | `true` if empty |
| `reduce` | One result of any type | Initial value; throws without one |
| `flatMap` | `map`, then `flat(1)` | `[]` |

```js
const orders = [{ paid: true, sum: 500 }, { paid: false, sum: 900 }];
console.log(orders.filter((o) => o.paid).reduce((acc, o) => acc + o.sum, 0));
console.log(["1", "2", "3"].map(parseInt), ["1", "2", "3"].map(Number));
console.log([1, 2].map((n) => { n * 2; }), ["a b", "c"].flatMap((s) => s.split(" ")));
```

```text
500
[ 1, NaN, NaN ] [ 1, 2, 3 ]
[ undefined, undefined ] [ 'a', 'b', 'c' ]
```

`parseInt` receives the index as its number base. Braces without `return` give `undefined`.

- **`forEach`** cannot `break` and does not wait for async callbacks (see 2.10).
- **Chaining:** filter first, so later steps handle less.
- **Change one item:** `items.map(t => t.id === id ? { ...t, done: true } : t)`.
- **Cost:** `map`, `filter`, `find` and `reduce` are O(n), `sort` about O(n log n). A `find` inside a `map` is O(n * m); build a `Map` by ID first.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [JavaScript](https://github.com/hiteshchoudhary/js-hindi-youtube) by Hitesh Choudhary, [TypeScript](https://github.com/hiteshchoudhary/typescript-youtube-22) by Hitesh Choudhary, and [React](https://github.com/hiteshchoudhary/chai-aur-react) by Hitesh Choudhary, with corrections and additions.

</div>
