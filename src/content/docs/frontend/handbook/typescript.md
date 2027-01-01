---
title: "TypeScript"
description: "JavaScript is writing with a pen: mistakes show up when someone reads the page. TypeScript is a spell checker that underlines them while you type."
head: [{"tag":"title","content":"TypeScript | Frontend notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"3. TypeScript","order":3}
---

<nav class="doc-tabs" aria-label="Frontend documents" data-pagefind-ignore><a href="/frontend/handbook/" aria-current="true">Handbook</a><a href="/frontend/interview/">Interview</a><a href="/frontend/visual/">Visual guide</a><a href="/frontend/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>React 19, TypeScript 7 and Vite 8</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Frontend_Learning_Handbook.pdf">Handbook PDF</a></p>

Code and error numbers were checked with TypeScript 7.1.2, React 19.3 types and `strict` on. A comment such as `// TS2322` marks a line that the compiler rejects; all other lines compile.

## 3.1 What TypeScript is

:::tip[In simple words]
JavaScript is writing with a pen: mistakes show up when someone reads the page. TypeScript is a spell checker that underlines them while you type.
:::

:::note[Technical definition]
TypeScript is a **statically typed superset of JavaScript**. A checker analyses the code before it runs. Then the types are **erased**, and plain JavaScript runs.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 3.1 What TypeScript is" style="--w:497px"><svg id="d84f037cf15a5" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 497.03125px;" viewBox="0 0 497.03125 391" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d84f037cf15a5{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d84f037cf15a5 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d84f037cf15a5 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d84f037cf15a5 .error-icon{fill:var(--d-fill-3);}#d84f037cf15a5 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d84f037cf15a5 .edge-thickness-normal{stroke-width:1px;}#d84f037cf15a5 .edge-thickness-thick{stroke-width:3.5px;}#d84f037cf15a5 .edge-pattern-solid{stroke-dasharray:0;}#d84f037cf15a5 .edge-thickness-invisible{stroke-width:0;fill:none;}#d84f037cf15a5 .edge-pattern-dashed{stroke-dasharray:3;}#d84f037cf15a5 .edge-pattern-dotted{stroke-dasharray:2;}#d84f037cf15a5 .marker{fill:var(--d-line);stroke:var(--d-line);}#d84f037cf15a5 .marker.cross{stroke:var(--d-line);}#d84f037cf15a5 svg{font-family:Inter Variable;font-size:14px;}#d84f037cf15a5 p{margin:0;}#d84f037cf15a5 .label{font-family:Inter Variable;color:var(--d-text);}#d84f037cf15a5 .cluster-label text{fill:var(--d-text);}#d84f037cf15a5 .cluster-label span{color:var(--d-text);}#d84f037cf15a5 .cluster-label span p{background-color:transparent;}#d84f037cf15a5 .label text,#d84f037cf15a5 span{fill:var(--d-text);color:var(--d-text);}#d84f037cf15a5 .node rect,#d84f037cf15a5 .node circle,#d84f037cf15a5 .node ellipse,#d84f037cf15a5 .node polygon,#d84f037cf15a5 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d84f037cf15a5 .rough-node .label text,#d84f037cf15a5 .node .label text,#d84f037cf15a5 .image-shape .label,#d84f037cf15a5 .icon-shape .label{text-anchor:middle;}#d84f037cf15a5 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d84f037cf15a5 .rough-node .label,#d84f037cf15a5 .node .label,#d84f037cf15a5 .image-shape .label,#d84f037cf15a5 .icon-shape .label{text-align:center;}#d84f037cf15a5 .node.clickable{cursor:pointer;}#d84f037cf15a5 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d84f037cf15a5 .arrowheadPath{fill:#0b0b0b;}#d84f037cf15a5 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d84f037cf15a5 .flowchart-link{stroke:var(--d-line);fill:none;}#d84f037cf15a5 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d84f037cf15a5 .edgeLabel p{background-color:var(--d-fill-3);}#d84f037cf15a5 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d84f037cf15a5 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d84f037cf15a5 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d84f037cf15a5 .cluster text{fill:var(--d-text);}#d84f037cf15a5 .cluster span{color:var(--d-text);}#d84f037cf15a5 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d84f037cf15a5 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d84f037cf15a5 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d84f037cf15a5 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d84f037cf15a5 rect.text{fill:none;stroke-width:0;}#d84f037cf15a5 .icon-shape,#d84f037cf15a5 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d84f037cf15a5 .icon-shape p,#d84f037cf15a5 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d84f037cf15a5 .icon-shape .label rect,#d84f037cf15a5 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d84f037cf15a5 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d84f037cf15a5 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d84f037cf15a5 .node .neo-node{stroke:var(--d-border);}#d84f037cf15a5 [data-look="neo"].node rect,#d84f037cf15a5 [data-look="neo"].cluster rect,#d84f037cf15a5 [data-look="neo"].node polygon{stroke:url(#d84f037cf15a5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d84f037cf15a5 [data-look="neo"].swimlane.cluster rect{filter:none;}#d84f037cf15a5 [data-look="neo"].node path{stroke:url(#d84f037cf15a5-gradient);stroke-width:1px;}#d84f037cf15a5 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d84f037cf15a5 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d84f037cf15a5 [data-look="neo"].node circle{stroke:url(#d84f037cf15a5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d84f037cf15a5 [data-look="neo"].node circle .state-start{fill:#000000;}#d84f037cf15a5 [data-look="neo"].icon-shape .icon{fill:url(#d84f037cf15a5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d84f037cf15a5 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d84f037cf15a5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d84f037cf15a5 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d84f037cf15a5_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d84f037cf15a5_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d84f037cf15a5_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d84f037cf15a5_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d84f037cf15a5_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d84f037cf15a5_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d84f037cf15a5_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d84f037cf15a5_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d84f037cf15a5_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d84f037cf15a5_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d84f037cf15a5_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d84f037cf15a5_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M105.836,59L105.836,63.167C105.836,67.333,105.836,75.667,105.836,83.333C105.836,91,105.836,98,105.836,101.5L105.836,105" id="d84f037cf15a5-L_S_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S_C_0" data-points="W3sieCI6MTA1LjgzNTkzNzUsInkiOjU5fSx7IngiOjEwNS44MzU5Mzc1LCJ5Ijo4NH0seyJ4IjoxMDUuODM1OTM3NSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#d84f037cf15a5_flowchart-v2-pointEnd)"></path><path d="M105.836,160L105.836,164.167C105.836,168.333,105.836,176.667,105.836,184.333C105.836,192,105.836,199,105.836,202.5L105.836,206" id="d84f037cf15a5-L_C_J_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_J_0" data-points="W3sieCI6MTA1LjgzNTkzNzUsInkiOjE2MH0seyJ4IjoxMDUuODM1OTM3NSwieSI6MTg1fSx7IngiOjEwNS44MzU5Mzc1LCJ5IjoyMTB9XQ==" data-look="classic" marker-end="url(#d84f037cf15a5_flowchart-v2-pointEnd)"></path><path d="M105.836,261L105.836,266.917C105.836,272.833,105.836,284.667,118.107,296.222C130.378,307.777,154.92,319.053,167.191,324.692L179.462,330.33" id="d84f037cf15a5-L_J_R_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_J_R_0" data-points="W3sieCI6MTA1LjgzNTkzNzUsInkiOjI2MX0seyJ4IjoxMDUuODM1OTM3NSwieSI6Mjk2LjV9LHsieCI6MTgzLjA5NjYzMTY1OTgzNjA4LCJ5IjozMzJ9XQ==" data-look="classic" marker-end="url(#d84f037cf15a5_flowchart-v2-pointEnd)"></path><path d="M371.352,261L371.352,266.917C371.352,272.833,371.352,284.667,359.081,296.222C346.81,307.777,322.268,319.053,309.997,324.692L297.726,330.33" id="d84f037cf15a5-L_D_R_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_R_0" data-points="W3sieCI6MzcxLjM1MTU2MjUsInkiOjI2MX0seyJ4IjozNzEuMzUxNTYyNSwieSI6Mjk2LjV9LHsieCI6Mjk0LjA5MDg2ODM0MDE2MzksInkiOjMzMn1d" data-look="classic" marker-end="url(#d84f037cf15a5_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_S_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_J_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_J_R_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(371.3515625, 296.5)"><g class="label" data-id="L_D_R_0" transform="translate(-96.703125, -10.5)"><foreignObject width="193.40625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>never checked by TypeScript</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d84f037cf15a5-flowchart-S-0" data-look="classic" transform="translate(105.8359375, 33.5)"><rect class="basic label-container" style="" x="-50.4375" y="-25.5" width="100.875" height="51"></rect><g class="label" style="" transform="translate(-20.4375, -10.5)"><rect></rect><foreignObject width="40.875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>app.ts</p></span></div></foreignObject></g></g><g class="node default" id="d84f037cf15a5-flowchart-C-1" data-look="classic" transform="translate(105.8359375, 134.5)"><rect class="basic label-container" style="" x="-68.4140625" y="-25.5" width="136.828125" height="51"></rect><g class="label" style="" transform="translate(-38.4140625, -10.5)"><rect></rect><foreignObject width="76.828125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Type check</p></span></div></foreignObject></g></g><g class="node default" id="d84f037cf15a5-flowchart-J-2" data-look="classic" transform="translate(105.8359375, 235.5)"><rect class="basic label-container" style="" x="-97.8359375" y="-25.5" width="195.671875" height="51"></rect><g class="label" style="" transform="translate(-67.8359375, -10.5)"><rect></rect><foreignObject width="135.671875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>JavaScript, no types</p></span></div></foreignObject></g></g><g class="node default" id="d84f037cf15a5-flowchart-R-3" data-look="classic" transform="translate(238.59375, 357.5)"><rect class="basic label-container" style="" x="-85.625" y="-25.5" width="171.25" height="51"></rect><g class="label" style="" transform="translate(-55.625, -10.5)"><rect></rect><foreignObject width="111.25" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Node or browser</p></span></div></foreignObject></g></g><g class="node default" id="d84f037cf15a5-flowchart-D-4" data-look="classic" transform="translate(371.3515625, 235.5)"><rect class="basic label-container" style="" x="-117.6796875" y="-25.5" width="235.359375" height="51"></rect><g class="label" style="" transform="translate(-87.6796875, -10.5)"><rect></rect><foreignObject width="175.359375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>JSON, forms, localStorage</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d84f037cf15a5-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d84f037cf15a5-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d84f037cf15a5-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

```ts
const user = { name: "Asha", age: 30 };
user.email;                         // TS2339: Property 'email' does not exist
```

JavaScript gives `undefined` here. TypeScript also gives better autocomplete and safe renaming. **Superset** means that JavaScript syntax stays valid, although the checker may still report type errors in it. Types do not make the program faster.

## 3.2 The compiler and TypeScript 7

:::tip[In simple words]
`tsc` is a translator who also proofreads.
:::

:::note[Technical definition]
`tsc` does two separate jobs: **type checking**, and **emit** (`.js` files, optional `.d.ts` declaration files and source maps).
:::

```bash
npm install -D typescript
npx tsc --init          # create tsconfig.json
npx tsc                 # check and write JavaScript
npx tsc --noEmit        # check only
```

**A type error does not stop the output by default.** `noEmitOnError` stops it. If a `tsconfig.json` exists, `tsc file.ts` fails with TS5112; run `npx tsc`, or add `--ignoreConfig`.

TypeScript 7.0 (July 2026) is a port of the compiler to Go. Full builds are typically 8 to 12 times faster. The type system is that of 6.0, and options deprecated in 6.0 are now errors.

| Setting | TypeScript 7 default |
|---|---|
| `strict` | `true` (since 6.0) |
| `module`, `target` | `esnext`, latest stable ECMAScript |
| `types` | `[]`: add `"node"` yourself |
| `rootDir` | `./` |
| Removed | `target: es5`, `baseUrl`, `moduleResolution: node`, `module: amd`, `umd`, `systemjs` |

### `strict` is a family of checks

| Flag | Stops |
|---|---|
| `noImplicitAny` | A parameter silently becoming `any` (TS7006) |
| `strictNullChecks` | Using a possible `null` or `undefined` |
| `useUnknownInCatchVariables` | Trusting a caught error |
| `strictFunctionTypes` | Callbacks with incompatible parameters |
| `strictPropertyInitialization` | Class fields never assigned (TS2564); `id!: string` silences it |

## 3.3 Tools that only strip types

:::tip[In simple words]
Some tools peel off the labels and run the code. They are fast because they do not proofread.
:::

:::note[Technical definition]
**Transpile-only** tools (Vite, esbuild, Node) remove type syntax file by file **without type checking**.
:::

So "it runs in dev but CI fails on types" is normal. The build script should be `tsc --noEmit && vite build`, as in your `ai-ops-copilot`, or `tsc -b && vite build` with project references. Vite itself is chapter 6.

Node runs `.ts` files without a flag from 22.18; 22.6 to 22.17 need `--experimental-strip-types`. The feature is stable since 24.12 and 25.2. Its limits:

- Only **erasable** syntax: `enum`, parameter properties and `namespace` with run-time code fail. The option `erasableSyntaxOnly` makes `tsc` report them (TS1294).
- Imports need the file extension, and types need `import type`.
- `tsconfig.json` is ignored, and `.tsx` files are not supported.

## 3.4 Annotations and inference

:::tip[In simple words]
Pour milk into a jar and TypeScript writes "milk" on it. You label only what it cannot see.
:::

:::note[Technical definition]
An **annotation** (`: Type`) states a type. **Inference** derives it from the value, the `return` statements or the context.
:::

The primitive types are `string`, `number`, `boolean`, `bigint`, `symbol`, `null` and `undefined`. Use lowercase names; `String` is a wrapper object type.

Annotate function parameters, return types of exported functions, and empty values such as `[]`. Let inference do the rest. In `heroes.map((h) => ...)` the type of `h` comes from the array: this is **contextual typing**. `let hero;` without a value takes the type of what you assign later, so write `let hero: string`.

**Widening:** `const` keeps the exact value (a **literal type**); `let` and object properties become `string`, because they can change.

```ts
declare function send(m: "GET" | "POST"): void;

const a = { method: "GET" };              // method: string
send(a.method);                           // TS2345
const b = { method: "GET" } as const;     // readonly method: "GET"
send(b.method);
const c = { method: "GET" } satisfies { method: "GET" | "POST" };
send(c.method);
```

`as const` keeps literals and makes everything in the expression `readonly`. `satisfies` checks a value but keeps its precise inferred type. Annotating the object is the third fix.

## 3.5 any, unknown, never, void

:::tip[In simple words]
`any` is a "do not inspect" sticker. `unknown` is a sealed parcel: open it before use. `never` is a road without an end. `void` is ringing a doorbell: you do it for the effect.
:::

:::note[Technical definition]
`any` disables checking. `unknown` is the **top type**: it accepts every value but allows nothing until narrowed. `never` is the **bottom type**, with no values. `void` marks a return value that should not be used.
:::

| Type | Accepts | Use directly | Typical use |
|---|---|---|---|
| `any` | Anything | Everything, unsafe | Migration only |
| `unknown` | Anything | Nothing until checked | External data, caught errors |
| `never` | Nothing | Not possible | Functions that always throw, exhaustiveness |
| `void` | `undefined` | Do not use it | Side effects |

`any` **spreads**: everything you read from it is `any` too. `JSON.parse` and `response.json()` give `any`.

```ts
const n: number = JSON.parse('"5"');      // compiles, but n is a string
console.log(n + 1);                       // 51

function show(v: unknown): string {
  v.toString();                           // TS18046: 'v' is of type 'unknown'
  return typeof v === "string" ? v.toUpperCase() : "unsupported";
}
try { show(5); } catch (err) {            // err is unknown under strict
  console.log(err instanceof Error ? err.message : "Unknown error");
}
```

- A **function declaration** that only throws is inferred as `void`; write `: never` yourself.
- The function type `() => void` accepts a callback that returns something. A function declared `: void` may not return a value (TS2322).

:::caution[Good to know]{icon="add-document"}
`any` can be assigned to every type except `never`. That is why the check in 3.11 also catches `any`.
:::

## 3.6 Functions

:::tip[In simple words]
A vending machine: the slot says which coins it takes, the label says what drops out.
:::

:::note[Technical definition]
A **signature** states the parameter types and the return type. Every call and every `return` is checked against it.
:::

```ts
function greet(name: string, title?: string, mark = "!") {   // optional, default
  return `${title?.toUpperCase() ?? "Dear"} ${name}${mark}`;
}
greet("Asha");                            // Dear Asha!
greet();                                  // TS2554: Expected 1-3 arguments

const sum = (...nums: number[]) => nums.reduce((t, n) => t + n, 0);   // rest

type MathOp = (a: number, b: number) => number;    // function type
const add: MathOp = (a, b) => a + b;
const first: MathOp = (a) => a;           // fewer parameters are fine
```

An optional parameter has type `T | undefined`, so `title.toUpperCase()` alone is TS18048. A return annotation catches a wrong result inside the function, not at a caller. **Overloads** are several signatures above one wider implementation; use them only when the return type depends on the input.

## 3.7 Objects, aliases and structural typing

:::tip[In simple words]
A form with named boxes. TypeScript looks at the boxes, not at the title of the form.
:::

:::note[Technical definition]
TypeScript is **structural**: a value fits a type if it has the required members with compatible types, whatever its declared name. Java is mostly **nominal**: names must be related.
:::

```ts
type User = { readonly id: string; name: string; phone?: number; tags: string[] };

const u: User = { id: "1", name: "Asha", tags: [] };
u.id = "2";                               // TS2540: read-only property
u.tags.push("ts");                        // allowed: readonly is shallow
u.phone?.toFixed();                       // number | undefined

type P = { name: string };
const p1: P = { name: "a", age: 1 };      // TS2353: excess property
const tmp = { name: "a", age: 1 };
const p2: P = tmp;                        // ok: only the shape is checked
```

- **Excess property check:** only a **fresh object literal** may not have unknown properties. It catches typos. It is not a security filter: extra data still exists at run time.
- **Type alias:** `type Name = ...` names any type. It creates no new type and no run-time value, so two aliases of `string` are interchangeable.
- **Typed destructuring:** `({ name }: { name: string })`. Writing `{ name: string }` as a pattern renames the variable.
- **`const` or `readonly`?** `const` stops reassigning the variable; `readonly` stops changing a property or element through that type. It is compile time only. `Object.freeze` works at run time, but is shallow too.

`{ title?: string }` still allows `title: undefined`, unless you use `exactOptionalPropertyTypes` (written by `tsc --init`, not part of `strict`).

**When names should matter**, use a **brand**: `type UserId = string & { readonly __brand: "UserId" }`. Then an `OrderId` cannot be passed as a `UserId`.

## 3.8 Arrays and tuples

:::tip[In simple words]
An array is a box of similar items. A tuple is a form with numbered boxes.
:::

:::note[Technical definition]
`T[]` and `Array<T>` are the same type. A **tuple** has a known length and one type for each position.
:::

```ts
const grid: number[][] = [[255, 0], []];
const tags: readonly string[] = ["ts"];
tags.push("js");                          // TS2339: no push on a readonly array
const nums: number[] = [1, 2];
const x: number = nums[10];               // compiles, x is undefined

type Row = [id: number, name?: string, ...tags: string[]];
const row: Row = [1, "a", "b"];
const pair: [number, string] = [1, "a"];
pair.push("z");                           // allowed! the length is now 3
pair[2];                                  // TS2493: no element at index '2'
```

- `noUncheckedIndexedAccess` types `nums[10]` as `number | undefined`. It is **not** part of `strict`.
- `(string | number)[]` is one mixed list. `string[] | number[]` is all strings or all numbers.
- A function that only reads should accept `readonly T[]`, which takes both kinds. The reverse assignment is TS4104. To sort, use `toSorted`.
- A `readonly` tuple has no `push`. For more than three values, use an object.

## 3.9 Unions and intersections

:::tip[In simple words]
A union is "tea **or** coffee". An intersection is "a phone **and** a camera".
:::

:::note[Technical definition]
`A | B` holds values of at least one member. `A & B` holds values that satisfy every member.
:::

| | `A \| B` | `A & B` |
|---|---|---|
| Allowed values | More | Fewer |
| Readable without a check | Shared members only | All members |
| Use | Choices such as `"open" \| "closed"` | Combining shapes |

**Trap:** `{ id: string } & { id: number }` gives no error at the declaration, but `id` is `never`, so nothing can be assigned. `interface C extends A, B` reports the conflict at once (TS2320).

## 3.10 Narrowing

:::tip[In simple words]
A parcel holds a book or a shoe. Look first, then use it.
:::

:::note[Technical definition]
**Narrowing** refines a type inside a branch, from a run-time check. The compiler follows `if`, `switch`, `return` and `throw` (**control flow analysis**). The check is a **type guard**.
:::

| Guard | For | Watch out |
|---|---|---|
| `typeof x === "string"` | Primitives | `typeof null` and arrays give `"object"` |
| `if (x)` | Removing `null`, `undefined` | Also drops `0`, `""`, `NaN` |
| `x != null` | Removing exactly `null` and `undefined` | |
| `x === "open"` | Literals | |
| `"swim" in pet` | Objects with different members | Also sees inherited names |
| `x instanceof Date` | Classes | Not for interfaces: they are erased (TS2693) |
| `Array.isArray(x)` | Arrays | |
| Your own `x is T` | Everything else | The compiler trusts you |

A **type predicate** is a function that returns `x is T`:

```ts
interface Todo { id: number; title: string }

function isTodo(x: unknown): x is Todo {
  return typeof x === "object" && x !== null
    && "id" in x && typeof x.id === "number"
    && "title" in x && typeof x.title === "string";
}
const raw: unknown = JSON.parse('{"id":1,"title":"Learn TS"}');
if (isTodo(raw)) console.log(raw.title);  // Learn TS
```

A weak body gives wrong types without an error. An **assertion function** (`asserts x is Todo`) throws instead of returning `false`. Since 5.5 simple guards are inferred: `.filter((x) => x !== null)` removes `null` from the type, but `.filter(Boolean)` does not.

## 3.11 Discriminated unions and exhaustiveness

:::tip[In simple words]
Every box carries a label. Read the label and you know what is inside.
:::

:::note[Technical definition]
A **discriminated union** is a union of object types that share a property (the **discriminant**) with a different literal in each. Checking it narrows to one member.
:::

```ts
type State<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function assertNever(x: never): never {
  throw new Error(`Unhandled: ${JSON.stringify(x)}`);
}
function view(s: State<string[]>): string {
  switch (s.status) {
    case "idle": return "Press search";
    case "loading": return "Loading...";
    case "success": return `${s.data.length} results`;
    case "error": return s.message;
    default: return assertNever(s);       // red when a new status is added
  }
}
```

Separate flags allow "loading and failed at once"; this union does not. After all cases, only `never` remains, so a forgotten case fails to compile. For lookup tables, `Record<Status, string>` gives the same safety: a missing key is TS2741. TanStack Query types its result this way (chapter 7).

## 3.12 Enums and their alternatives

:::tip[In simple words]
An enum is a named list of choices, like the buttons in a lift.
:::

:::note[Technical definition]
An `enum` creates **both a type and a real JavaScript object**.
:::

In `enum Seat { AISLE = "aisle", MIDDLE = 3, WINDOW }`, `WINDOW` is 4. Without values, members count from 0. Numeric members also get a **reverse mapping** (`Seat[3]` is `"MIDDLE"`), string members do not. A string enum refuses the plain string `"aisle"`. `const enum` puts the values into the code and emits no object; avoid it in libraries.

A union of literals is enough when you need only the type. If you also need the values at run time:

```ts
const Role = { Admin: "admin", User: "user" } as const;
type Role = (typeof Role)[keyof typeof Role];      // "admin" | "user"
const options = Object.values(Role);               // for a dropdown
const r: Role = "admin";
```

Enums are not deprecated. But they are not erasable, so Node's type stripping rejects them. In a codebase that uses them, stay consistent.

## 3.13 interface or type

:::tip[In simple words]
Two ways to name a shape. For ordinary objects they are nearly the same.
:::

:::note[Technical definition]
An **interface** declares an object type and supports `extends` and **declaration merging**. A **type alias** names any type expression.
:::

| | `interface` | `type` |
|---|---|---|
| Objects, functions, `implements` | Yes | Yes (`implements`: object types) |
| Unions, tuples, primitives, mapped types | No | Yes |
| Combine | `extends` | `&` |
| Declared twice | Merges | TS2300 |

Merging lets you add a field to a library type, for example to `Window` inside `declare global` (in a file with an `import` or `export`). A common rule, used in your `ai-ops-copilot`: interfaces for API objects, types for unions.

:::caution[Good to know]{icon="add-document"}
In an interface, `save(x: string): void` (method form) is checked loosely, even in strict mode. The property form `save: (x: string) => void` is checked fully by `strictFunctionTypes`.
:::

## 3.14 Classes

:::tip[In simple words]
A class is a form template; each object is one filled-in form. How prototypes work is in chapter 2.
:::

:::note[Technical definition]
TypeScript adds declared fields, access modifiers, `abstract` and `implements` to JavaScript classes.
:::

| Modifier | Access |
|---|---|
| `public` (default) | Everywhere |
| `protected` | This class and subclasses |
| `private` | This class only, checked at compile time |
| `#name` | This class only, enforced by JavaScript |

```ts
class Learner {
  static created = 0;                     // belongs to the class
  private soft = "visible in JSON";
  #count = 1;                             // really private
  email: string;
  constructor(email: string) {
    this.email = email;
    Learner.created++;
  }
  get count(): number { return this.#count; }
  set count(v: number) {
    if (v < 1) throw new Error("Need at least 1");
    this.#count = v;
  }
}
const l = new Learner("a@x.in");
l.count = 3;                              // calls the setter
console.log(JSON.stringify(l));  // {"soft":"visible in JSON","email":"a@x.in"}
```

- **Neither kind hides a secret** in the browser: the user can read all shipped code.
- A getter without a setter is read-only. A getter `count` that returns `this.count` calls itself until the stack overflows; use another name for the stored field.
- **Parameter properties**, `constructor(public email: string) {}`, declare and assign a field. They are not erasable, so avoid them with Vite templates and Node.
- **Inheritance:** call `super(...)` before `this`. The method of the real object runs, whatever the variable type is (**polymorphism**). With `noImplicitOverride`, `override` is compulsory and catches renamed parent methods.
- `u.greet` passed as a callback loses `this`; wrap it in an arrow function.

## 3.15 implements and abstract classes

:::tip[In simple words]
An interface is a job description. An abstract class is a half-built house: some rooms are ready, others you must build.
:::

:::note[Technical definition]
`implements` only checks the shape of the class and adds no code. An **abstract class** cannot be instantiated (TS2511) and may contain both finished and `abstract` members.
:::

```ts
abstract class Exporter {
  protected readonly name: string;
  constructor(name: string) { this.name = name; }
  abstract toText(rows: string[]): string;             // no body
  fileName(): string { return `${this.name}.txt`; }    // shared code
}
class CsvExporter extends Exporter {
  toText(rows: string[]) { return rows.join(","); }
}
```

| | `interface` | `abstract class` |
|---|---|---|
| Exists at run time, `instanceof` | No | Yes |
| Shared code, constructor | No | Yes |
| How many per class | Many | One |

## 3.16 Generics

:::tip[In simple words]
One lunch box design with a label slot. The label says what is inside.
:::

:::note[Technical definition]
A **generic** has **type parameters**, supplied or inferred at each use. They keep the link between input and output types, which `any` loses.
:::

```ts
function first<T>(items: T[]): T | undefined { return items[0]; }
const n = first([10, 20]);                // number | undefined

function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
longest(10, 20);                          // TS2345: number has no length

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }
getProp({ id: 1, name: "Asha" }, "name").toUpperCase();     // a string
getProp({ id: 1 }, "age");                // TS2345

interface Page<T = unknown> { items: T[]; total: number }   // with a default
class Cart<T> { items: T[] = []; add(item: T) { this.items.push(item); } }
```

- A **constraint** (`T extends C`) lets the function use the members of `C`, while the caller keeps the full type.
- `T` does not exist at run time, so `new T()` is an error. Pass a constructor or a guard function.
- Avoid a type parameter that is used only once, and a wide return type such as `object`.
- In `.tsx` files write `<T,>(x: T) => x`, because `<T>` looks like a tag.

## 3.17 Types from types

:::tip[In simple words]
Write the `User` once, and compute the form, the patch and the public version from it.
:::

:::note[Technical definition]
`keyof T` is the union of property names. `typeof v` in a type position is the type of a value. `T[K]` is the type of a property, and `T[number]` the element type of an array. **Utility types** are built-in generics based on these.
:::

```ts
interface User { id: number; name: string; password: string }
type Patch = Partial<Omit<User, "id">>;            // PATCH body
type PublicUser = Omit<User, "password">;

const ROLES = ["user", "admin"] as const;
type AppRole = (typeof ROLES)[number];             // "user" | "admin"

async function load(id: number) { return { id, tags: ["a"] }; }
type Loaded = Awaited<ReturnType<typeof load>>;    // { id: number; tags: string[] }

const colours = { open: "green", closed: "grey" };
function bad(k: string) { return colours[k]; }     // TS7053: implicit any
const isKey = (k: string): k is keyof typeof colours => Object.hasOwn(colours, k);
const good = (k: string) => (isKey(k) ? colours[k] : "black");
```

| Utility | Gives |
|---|---|
| `Partial`, `Required`, `Readonly` | All optional, all required, all read-only (one level) |
| `Pick<T, K>`, `Omit<T, K>` | Only these properties, all but these |
| `Record<K, V>` | Lookup object; a literal union as `K` makes every key required |
| `Exclude<U, X>`, `Extract<U, X>` | **Union members** without `X`, only `X` |
| `NonNullable<T>` | No `null`, no `undefined` |
| `ReturnType<F>`, `Parameters<F>` | Result type, argument tuple |
| `Awaited<P>` | Value inside a promise |

**Trap:** `Omit<User, "pasword">` is accepted and removes nothing; `Pick` reports the typo. And `Omit` removes no data: the server must leave out the password, for example with a FastAPI `response_model`.

## 3.18 Mapped and conditional types

:::tip[In simple words]
A mapped type is a `for` loop over field names. A conditional type is an `if` for types.
:::

:::note[Technical definition]
`{ [K in Keys]: ... }` creates one property for each key; it can add or remove (`-?`) modifiers, and rename keys with `as`. `T extends U ? X : Y` chooses a type, and `infer` captures a part of it.
:::

```ts
type FormErrors<T> = { [K in keyof T]?: string };      // one message per field
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};
type ElementOf<T> = T extends (infer E)[] ? E : T;     // string[] gives string
type ToArray<T> = T extends unknown ? T[] : never;
const list: ToArray<string | number> = ["a", 1];       // TS2322
```

The last line fails because a bare type parameter **distributes** over a union: the result is `string[] | number[]`. Writing `[T] extends [unknown]` prevents it. `Exclude` is just `T extends U ? never : T`, because `never` disappears from a union.

## 3.19 tsconfig.json

:::tip[In simple words]
The settings page of the compiler: which files, how strict, what output.
:::

:::note[Technical definition]
`tsconfig.json` marks the project root. `compilerOptions` control checking and emit, `include` and `exclude` choose files, `extends` inherits another config.
:::

```json
{
  "compilerOptions": {
    "target": "es2023",
    "lib": ["ES2023", "DOM"],
    "module": "esnext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "types": ["vite/client"],
    "strict": true,
    "noEmit": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true
  },
  "include": ["src"]
}
```

This fits a Vite and React app. For code that `tsc` builds for Node, use `module: nodenext`, `rootDir`, `outDir` and `types: ["node"]`. `target` is the JavaScript version of the output, `lib` the known built-in APIs. `skipLibCheck` skips `.d.ts` files. `verbatimModuleSyntax` demands `import type` for types.

## 3.20 React: props and children

:::tip[In simple words]
Props are the parameters of a component. Their type is its instruction manual.
:::

:::note[Technical definition]
A component is a function with one **props object**. Annotating it lets the compiler check every JSX use. The types come from `@types/react`; what components are is in chapter 4.
:::

```tsx
import type { ComponentProps, ReactNode } from "react";

interface ButtonProps {
  label: string;
  variant?: "primary" | "danger";
  onPress: (id: number) => void;
}
function Button({ label, variant = "primary", onPress }: ButtonProps) {
  return <button className={variant} onClick={() => onPress(1)}>{label}</button>;
}
<Button onPress={() => {}} />;            // TS2741: 'label' is missing

function Card({ title, children }: { title: string; children: ReactNode }) {
  return <section><h2>{title}</h2>{children}</section>;
}

type FieldProps = ComponentProps<"input"> & { label: string };
function TextField({ label, ...rest }: FieldProps) {
  return <label>{label}<input {...rest} /></label>;
}

type ActionProps =
  | { kind: "link"; href: string }
  | { kind: "button"; onClick: () => void };
function Action(p: ActionProps) {
  if (p.kind === "link") return <a href={p.href}>Open</a>;
  return <button onClick={p.onClick}>Run</button>;
}
<Action kind="link" onClick={() => {}} />;    // TS2322
```

- **Children:** `ReactNode` is everything React can render, including text and `null`. `ReactElement` is only a JSX element. `PropsWithChildren` adds optional `children`.
- **Native elements:** `ComponentProps<"input">` gives all input props. To change one, remove it first: `Omit<ComponentProps<"input">, "onChange"> & {...}`.
- **Props that depend on each other:** a discriminated union.
- **`React.FC`** works, but has not added `children` since the React 18 types and cannot express generic components. Annotate the parameter instead. React 19 ignores `defaultProps` on function components, so set defaults in the destructuring.

## 3.21 React: events and hooks

:::tip[In simple words]
Inline handlers know their event. A separate handler needs a label. A hook needs help when it starts empty.
:::

:::note[Technical definition]
Handlers receive a **SyntheticEvent**, generic over the element. `useState<S>` infers `S` from the initial value or takes it explicitly.
:::

```tsx
import { useReducer, useRef, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";

type Action = { type: "add"; by: number } | { type: "reset" };
function reducer(s: { count: number }, a: Action) {
  return a.type === "add" ? { count: s.count + a.by } : { count: 0 };
}

function Search({ onSearch }: { onSearch: (q: string) => void }) {
  const [q, setQ] = useState("");                               // inferred
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [state, dispatch] = useReducer(reducer, { count: 0 });  // inferred
  const input = useRef<HTMLInputElement>(null);

  function change(e: ChangeEvent<HTMLInputElement>) {
    setQ(e.currentTarget.value);
  }
  function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    onSearch(q);
    dispatch({ type: "add", by: 1 });
    input.current?.focus();                                     // may be null
  }
  return <form onSubmit={submit}>
    <input ref={input} value={q} onChange={change} />{state.count}{user?.name}
  </form>;
}
```

| Hook | Remember |
|---|---|
| `useState(null)`, `useState([])` | Types become `null` and `never[]`: pass a generic |
| `useState("all")` | Becomes `string`; pass the literal union |
| `useReducer` | Type state and actions in the reducer. The old `useReducer<Reducer<S, A>>` fails with React 19 types |
| `useRef` | The argument is required in React 19. DOM: `null`; own value: `useRef<number \| undefined>(undefined)` |

- `FormEvent` and `MutableRefObject` are deprecated in the current types. Use `SubmitEvent`, `ChangeEvent` or `InputEvent`, and `RefObject`.
- Prefer `currentTarget`, the element that owns the handler. For mouse and keyboard events `target` is only an `EventTarget`. `ChangeEventHandler<HTMLInputElement>` types a whole handler.
- A callback ref may return only a cleanup function, so use braces: `ref={(el) => { node = el; }}`.

## 3.22 React: context, custom hooks, generic components

:::tip[In simple words]
Context is a radio broadcast. The type says what is being sent, and the hook complains if the radio is off.
:::

:::note[Technical definition]
`createContext<T | null>(null)` plus a hook that throws on `null` gives callers a non-null `T`. A **generic component** links the types of its props through a type parameter.
:::

```tsx
import { createContext, use, useState } from "react";
import type { Key, ReactNode } from "react";

const ThemeContext = createContext<{ theme: string } | null>(null);
function useTheme() {
  const ctx = use(ThemeContext);          // or useContext
  if (!ctx) throw new Error("useTheme needs a ThemeProvider");
  return ctx;                             // never null here
}

function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  return [on, () => setOn((v) => !v)] as const;    // a tuple
}

function List<T>({ items, getKey, render }: {
  items: T[]; getKey: (item: T) => Key; render: (item: T) => ReactNode;
}) {
  return <ul>{items.map((i) => <li key={getKey(i)}>{render(i)}</li>)}</ul>;
}
<List items={[{ id: 1 }]} getKey={(u) => u.id} render={(u) => u.age} />; // TS2339
```

Without `as const`, the hook returns an array of "boolean or function", and `onClick={toggle}` fails. In React 19, `ref` is a normal prop (`ref?: Ref<HTMLInputElement>`) and `forwardRef` is no longer needed. `<ThemeContext value={...}>` can replace `<ThemeContext.Provider>`. When to use context is in chapter 5.

## 3.23 Typing API data

:::tip[In simple words]
Describe the data as it looks after it became JSON, not as Python sees it.
:::

:::note[Technical definition]
A type for a response must describe the **wire format**: only objects, arrays, strings, numbers, booleans and `null`.
:::

| Pydantic | TypeScript |
|---|---|
| `int`, `float` | `number` |
| `str`, `UUID`, `datetime`, `date`, `Decimal` (v2) | `string` |
| `X \| None` | `X \| null` |
| `list[X]`, `dict[str, X]` | `X[]`, `Record<string, X>` |
| `Enum`, `Literal` | Union of literals |

`nickname?: string` means the key may be **absent**. `nickname: string | null` means the key is there and may be `null`. A field with a default is optional in a request, but FastAPI normally includes it in the response.

```ts
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, init);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);   // 404 does not reject
  return (await res.json()) as T;         // a promise to the compiler, no check
}
```

Real clients, such as the one in your `ai-ops-copilot`, throw their own `ApiError extends Error` with `status` and `details`. In `catch`, narrow with `err instanceof ApiError` before you read `status`.

## 3.24 Run-time checks at the edge

:::tip[In simple words]
A label "apples" on a box does not check what is in the box.
:::

:::note[Technical definition]
Data that crosses a boundary (network, `localStorage`, URL, form) is `unknown` until run-time code has checked it. A **schema** is a run-time value that validates and also gives the static type.
:::

`as T` and `value!` change only what the compiler believes. If the backend renames a field, `request<User>` still compiles and the page crashes later.

```ts
import * as z from "zod";

const UserSchema = z.object({
  id: z.uuid(),
  nickname: z.string().nullable(),
  created_at: z.iso.datetime({ offset: true, local: true }),
  role: z.enum(["user", "admin"]),
});
type User = z.infer<typeof UserSchema>;            // one source of truth

const toUser = (json: unknown): User => UserSchema.parse(json);   // or throws
```

`parse` throws a `ZodError`; `safeParse` returns a union on `success`. `z.object` drops unknown keys. By default `z.iso.datetime()` rejects offsets such as `+05:30` and times without a zone, and Python can send both; hence the two options (checked with Zod 4.6). Offsets need the colon: `+0530` is still rejected.

| Approach | Finds a changed backend | Checks real data |
|---|---|---|
| Types by hand | No | No |
| Types generated from FastAPI's `/openapi.json` (for example Hey API) | When you regenerate, best in CI | No |
| Type guard or Zod | When the data arrives | Yes |

The full path in a component: fetch, validate, store a discriminated union, narrow, render. Cancel old requests with `AbortController`; TanStack Query does this work for you (chapter 7). The backend must still validate every request.

## 3.25 Moving a project to TypeScript

:::tip[In simple words]
Renovate room by room while people still live in the house.
:::

:::note[Technical definition]
`allowJs` lets `.js` and `.ts` files live in one project. A **declaration file** (`.d.ts`) describes code that has no types.
:::

1. Add TypeScript with `allowJs` and run the check in CI.
2. Set `strict: false` at first, because it is on by default.
3. Rename files one by one, starting with shared utilities and API types.
4. Turn the strict checks on, and replace `any` with `unknown`.

**A library without types?** Look for its own types or an `@types` package. Otherwise write a small `.d.ts` inside `include`, without a top-level `import` or `export`: `declare module "old-lib" { export function slugify(t: string): string }`. A bare `declare module "old-lib"` makes everything `any`.

**Trap:** `any` or `as` to silence an error does not remove the bug. It moves it to run time.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [JavaScript](https://github.com/hiteshchoudhary/js-hindi-youtube) by Hitesh Choudhary, [TypeScript](https://github.com/hiteshchoudhary/typescript-youtube-22) by Hitesh Choudhary, and [React](https://github.com/hiteshchoudhary/chai-aur-react) by Hitesh Choudhary, with corrections and additions.

</div>
