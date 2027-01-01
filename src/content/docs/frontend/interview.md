---
title: "Frontend interview questions"
description: "Frontend interview questions: JavaScript, TypeScript, React, Vite and TanStack Query."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:210}"}]
---

<nav class="doc-tabs" aria-label="Frontend documents" data-pagefind-ignore><a href="/frontend/handbook/">Handbook</a><a href="/frontend/interview/" aria-current="true">Interview</a><a href="/frontend/visual/">Visual guide</a><a href="/frontend/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>React 19, TypeScript 7 and Vite 8</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Frontend_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

How to approach a question, how deep to go, and a spoken answer for each one.

## The method

### The one rule

Answer the question that was asked, first and briefly. Then offer more.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: The one rule" style="--w:1078px"><svg id="d5ffc15be061f" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 1078.34375px;" viewBox="0 0 1078.34375 67" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d5ffc15be061f{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d5ffc15be061f .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d5ffc15be061f .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d5ffc15be061f .error-icon{fill:var(--d-fill-3);}#d5ffc15be061f .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d5ffc15be061f .edge-thickness-normal{stroke-width:1px;}#d5ffc15be061f .edge-thickness-thick{stroke-width:3.5px;}#d5ffc15be061f .edge-pattern-solid{stroke-dasharray:0;}#d5ffc15be061f .edge-thickness-invisible{stroke-width:0;fill:none;}#d5ffc15be061f .edge-pattern-dashed{stroke-dasharray:3;}#d5ffc15be061f .edge-pattern-dotted{stroke-dasharray:2;}#d5ffc15be061f .marker{fill:var(--d-line);stroke:var(--d-line);}#d5ffc15be061f .marker.cross{stroke:var(--d-line);}#d5ffc15be061f svg{font-family:Inter Variable;font-size:14px;}#d5ffc15be061f p{margin:0;}#d5ffc15be061f .label{font-family:Inter Variable;color:var(--d-text);}#d5ffc15be061f .cluster-label text{fill:var(--d-text);}#d5ffc15be061f .cluster-label span{color:var(--d-text);}#d5ffc15be061f .cluster-label span p{background-color:transparent;}#d5ffc15be061f .label text,#d5ffc15be061f span{fill:var(--d-text);color:var(--d-text);}#d5ffc15be061f .node rect,#d5ffc15be061f .node circle,#d5ffc15be061f .node ellipse,#d5ffc15be061f .node polygon,#d5ffc15be061f .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d5ffc15be061f .rough-node .label text,#d5ffc15be061f .node .label text,#d5ffc15be061f .image-shape .label,#d5ffc15be061f .icon-shape .label{text-anchor:middle;}#d5ffc15be061f .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d5ffc15be061f .rough-node .label,#d5ffc15be061f .node .label,#d5ffc15be061f .image-shape .label,#d5ffc15be061f .icon-shape .label{text-align:center;}#d5ffc15be061f .node.clickable{cursor:pointer;}#d5ffc15be061f .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d5ffc15be061f .arrowheadPath{fill:#0b0b0b;}#d5ffc15be061f .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d5ffc15be061f .flowchart-link{stroke:var(--d-line);fill:none;}#d5ffc15be061f .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d5ffc15be061f .edgeLabel p{background-color:var(--d-fill-3);}#d5ffc15be061f .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d5ffc15be061f .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d5ffc15be061f .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d5ffc15be061f .cluster text{fill:var(--d-text);}#d5ffc15be061f .cluster span{color:var(--d-text);}#d5ffc15be061f .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d5ffc15be061f .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d5ffc15be061f div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d5ffc15be061f .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d5ffc15be061f rect.text{fill:none;stroke-width:0;}#d5ffc15be061f .icon-shape,#d5ffc15be061f .image-shape{background-color:var(--d-fill-3);text-align:center;}#d5ffc15be061f .icon-shape p,#d5ffc15be061f .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d5ffc15be061f .icon-shape .label rect,#d5ffc15be061f .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d5ffc15be061f .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d5ffc15be061f .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d5ffc15be061f .node .neo-node{stroke:var(--d-border);}#d5ffc15be061f [data-look="neo"].node rect,#d5ffc15be061f [data-look="neo"].cluster rect,#d5ffc15be061f [data-look="neo"].node polygon{stroke:url(#d5ffc15be061f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5ffc15be061f [data-look="neo"].swimlane.cluster rect{filter:none;}#d5ffc15be061f [data-look="neo"].node path{stroke:url(#d5ffc15be061f-gradient);stroke-width:1px;}#d5ffc15be061f [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5ffc15be061f [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d5ffc15be061f [data-look="neo"].node circle{stroke:url(#d5ffc15be061f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5ffc15be061f [data-look="neo"].node circle .state-start{fill:#000000;}#d5ffc15be061f [data-look="neo"].icon-shape .icon{fill:url(#d5ffc15be061f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5ffc15be061f [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d5ffc15be061f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d5ffc15be061f :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d5ffc15be061f_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d5ffc15be061f_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d5ffc15be061f_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d5ffc15be061f_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d5ffc15be061f_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d5ffc15be061f_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d5ffc15be061f_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d5ffc15be061f_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d5ffc15be061f_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d5ffc15be061f_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d5ffc15be061f_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d5ffc15be061f_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M212.047,33.5L216.214,33.5C220.38,33.5,228.714,33.5,236.38,33.5C244.047,33.5,251.047,33.5,254.547,33.5L258.047,33.5" id="d5ffc15be061f-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MjEyLjA0Njg3NSwieSI6MzMuNX0seyJ4IjoyMzcuMDQ2ODc1LCJ5IjozMy41fSx7IngiOjI2Mi4wNDY4NzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d5ffc15be061f_flowchart-v2-pointEnd)"></path><path d="M512.672,33.5L516.839,33.5C521.005,33.5,529.339,33.5,537.005,33.5C544.672,33.5,551.672,33.5,555.172,33.5L558.672,33.5" id="d5ffc15be061f-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6NTEyLjY3MTg3NSwieSI6MzMuNX0seyJ4Ijo1MzcuNjcxODc1LCJ5IjozMy41fSx7IngiOjU2Mi42NzE4NzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d5ffc15be061f_flowchart-v2-pointEnd)"></path><path d="M817.141,33.5L821.307,33.5C825.474,33.5,833.807,33.5,841.474,33.5C849.141,33.5,856.141,33.5,859.641,33.5L863.141,33.5" id="d5ffc15be061f-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6ODE3LjE0MDYyNSwieSI6MzMuNX0seyJ4Ijo4NDIuMTQwNjI1LCJ5IjozMy41fSx7IngiOjg2Ny4xNDA2MjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d5ffc15be061f_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d5ffc15be061f-flowchart-A-0" data-look="classic" transform="translate(110.0234375, 33.5)"><rect class="basic label-container" style="" x="-102.0234375" y="-25.5" width="204.046875" height="51"></rect><g class="label" style="" transform="translate(-72.0234375, -10.5)"><rect></rect><foreignObject width="144.046875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Layer 1: direct answer</p></span></div></foreignObject></g></g><g class="node default" id="d5ffc15be061f-flowchart-B-1" data-look="classic" transform="translate(387.359375, 33.5)"><rect class="basic label-container" style="" x="-125.3125" y="-25.5" width="250.625" height="51"></rect><g class="label" style="" transform="translate(-95.3125, -10.5)"><rect></rect><foreignObject width="190.625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Layer 2: reason and example</p></span></div></foreignObject></g></g><g class="node default" id="d5ffc15be061f-flowchart-C-2" data-look="classic" transform="translate(689.90625, 33.5)"><rect class="basic label-container" style="" x="-127.234375" y="-25.5" width="254.46875" height="51"></rect><g class="label" style="" transform="translate(-97.234375, -10.5)"><rect></rect><foreignObject width="194.46875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Layer 3: trade-off or internals</p></span></div></foreignObject></g></g><g class="node default" id="d5ffc15be061f-flowchart-D-3" data-look="classic" transform="translate(968.7421875, 33.5)"><rect class="basic label-container" style="" x="-101.6015625" y="-25.5" width="203.203125" height="51"></rect><g class="label" style="" transform="translate(-71.6015625, -10.5)"><rect></rect><foreignObject width="143.203125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Stop and let them ask</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d5ffc15be061f-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d5ffc15be061f-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d5ffc15be061f-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

### Depth levels

| Level | Time | Use it for |
|---|---|---|
| Depth 1 | 10 to 20 seconds | yes or no, a single fact |
| Depth 2 | 30 to 60 seconds | "what", "why", "how" |
| Depth 3 | 1 to 2 minutes | comparisons, design choices |
| Depth 4 | 2 to 5 minutes, as a conversation | a whole design or a deep dive |

### For a frontend question

1. **Say what the browser or library does**, in one sentence.
2. **Give a small example** from a screen: a search box, a cart, a list.
3. **"What does this print?"**: speak the order aloud. First the normal code, then promises, then timers.
4. **"Why does it render again?"**: name the state that changed and who reads it.
5. **"How would you build this screen?"**: components, where the state lives, loading, error and empty states, then keyboard use.
6. **End with the trade-off**: what you would not add yet, and when you would.

### Be honest about experience

**Say:** I have built this as a practice project, not in production. This is what I would check before real users depend on it.

## JavaScript: values, data and functions

### 1. Is JavaScript interpreted or compiled, and what is the difference between engine and runtime?

*Depth 2*

**Say:** Both. The engine, for example V8, turns the source into bytecode and interprets it, and functions that run often are compiled to machine code while the program runs. That is just-in-time compilation. The runtime is the engine plus what the host adds: timers, network calls and an event loop. That is why `document` exists in a browser but not in Node.

**If they go deeper:** JavaScript is dynamically typed: values have types, variables do not. It is garbage-collected, and one thread runs one piece of code at a time.

### 2. What is the difference between `var`, `let` and `const`, and what is the temporal dead zone?

*Depth 2*

**Say:** `var` belongs to the whole function and reads as `undefined` before its line. `let` and `const` belong to the block and throw a ReferenceError before their line. All three are hoisted, which means the name is registered when the scope is entered. For `let` and `const`, the time until the declaration runs is the temporal dead zone. I use `const` by default and `let` when the value changes.

**Trap:** `const` stops reassignment, not mutation. I can still push into a `const` array. `Object.freeze` stops changes, but only on the first level.

### 3. What data types does JavaScript have, and how do `null` and `undefined` differ?

*Depth 2*

**Say:** There are seven primitives: string, number, bigint, boolean, undefined, null and symbol. Everything else is an object, including arrays and functions. `undefined` means no value was given; `null` means empty on purpose. It matters when I call an API: JSON drops an `undefined` field but sends a `null` one.

**Trap:** `typeof null` is `"object"`, an old bug. For arrays I use `Array.isArray`.

### 4. What does `==` do that `===` does not?

*Depth 2*

**Say:** `===` compares without converting. `==` converts first when the types differ, so `0 == ""` is true. That automatic conversion is called coercion, and operators do it too: `"5" + 1` is `"51"` because plus joins strings, but `"5" - 1` is 4. I use `===`, except `value == null`, which checks `null` and `undefined` together.

**If they go deeper:** `null >= 0` is true, because `>=` turns `null` into 0, but `null == 0` is false, because `==` does not convert `null`. `NaN` is not equal to itself. `[] == false` is true, although `[]` is truthy.

### 5. When do you use `||`, `??` and `?.`?

*Depth 2*

**Say:** `||` falls back for any falsy value: false, zero, minus zero, zero bigint, empty string, null, undefined and NaN. `??` falls back only for null or undefined. So if a page size of 0 is allowed, `size || 20` is a bug and `size ?? 20` is right. `?.` returns undefined instead of crashing when the left side is missing.

**Trap:** In JSX, `items.length && <List />` shows a 0 for an empty list, because `&&` returns the 0. I write `items.length > 0 && ...`.

### 6. What is the difference between a shallow and a deep copy, and why does it matter in React?

*Depth 3*

**Say:** A shallow copy, like spread, makes a new first level but shares the nested objects. A deep copy duplicates everything, and `structuredClone` is the built-in way. In React I rarely need a deep copy. I make new objects along the path that changed and reuse the rest, because React compares state by reference. If I push into the old array and set it again, the reference is the same, so nothing renders.

**If they go deeper:** `structuredClone` keeps dates and maps but throws on functions and loses the class. A JSON round trip turns dates into strings and drops undefined. Arguments are also passed by value, and for an object that value is a reference, so a function can change my object but not replace it.

### 7. What is a closure, and where have you used one?

*Depth 3*

**Say:** A closure is a function together with the variables of the place where it was created. It keeps access to them after the outer function has returned. I use it for private state, for debounce, which remembers a timer ID, and in event handlers that remember which row they belong to.

**If they go deeper:** The classic question is a `var` loop with `setTimeout`. It prints 3, 3, 3, because all callbacks share one variable. With `let` each turn gets a new one, so it prints 0, 1, 2.

**Trap:** A closure can be stale. An interval created in the first React render keeps seeing the first state value, so I use the updater form, `setCount(c => c + 1)`.

### 8. How do a function declaration, an expression and an arrow function differ?

*Depth 2*

**Say:** A declaration is hoisted with its body, so I can call it before its line. An expression is a value and works only after the assignment. An arrow is a short expression without its own `this`, `arguments` or `prototype`, so it cannot be used with `new`. I use arrows for callbacks and method syntax when an object method needs `this`.

**Trap:** An arrow with braces needs `return`. A `filter` callback without it always gives an empty array.

### 9. Can you write debounce, and say how `once` and `memoize` are similar?

*Depth 3*

**Say:** Debounce returns a function that holds a timer ID in a closure. Each call clears the old timer and starts a new one, so the real function runs only after the calls stop. I pass on `this` and the arguments with `fn.apply(this, args)`. `once` has the same shape but remembers a flag and the first result. `memoize` remembers a Map of answers.

**If they go deeper:** Edge cases: a cancel method, and a first call that runs at once. If the function inside `once` throws, should it retry? A memoize cache with no limit grows for ever and compares object keys by reference.

**Trap:** Create the debounced function once. If I create it inside the event handler, every key press gets its own timer and nothing is cancelled.

### 10. Compare `map`, `filter`, `reduce` and `forEach`. Which array methods change the original?

*Depth 2*

**Say:** `map` returns a new array of the same length, `filter` returns the items that pass, `reduce` builds one result of any type, and `forEach` returns undefined. The methods that mutate are push, pop, shift, unshift, splice, sort, reverse and fill. For React state I use spread, `filter`, `map` or `toSorted`.

**Trap:** `sort` without a function compares strings, so `[10, 1, 5]` becomes `[1, 10, 5]`. And `reduce` on an empty array throws if there is no initial value.

### 11. What is the difference between `for...of` and `for...in`, and what makes something iterable?

*Depth 2*

**Say:** `for...of` gives the values of an iterable, such as an array, string, Map or Set. `for...in` gives the keys of an object as strings, including inherited ones, so I do not use it on arrays. An object is iterable when it has a `Symbol.iterator` method. Plain objects do not, so I loop over `Object.entries`.

**If they go deeper:** A generator function is the easy way to make an iterable, and its values are lazy. I pick a Map over an object when keys change a lot or are not strings.

### 12. Why is `0.1 + 0.2` not `0.3`, and what is wrong with `Date`?

*Depth 2*

**Say:** Numbers are 64-bit floating point, and 0.1 has no exact binary form, so I compare with a tolerance and keep money in paise. `Date` has other problems: it is mutable, months start at zero, parsing other formats is unreliable, and it knows only local time and UTC. Temporal fixes these with immutable types and real time zones, but Node 22 does not have it, so I check for it or use a polyfill.

**Trap:** `new Date("2026-03-01")` is read as UTC midnight. In America that is still 28 February in local time.

## JavaScript: DOM, async and prototypes

### 13. Explain the event loop. In which order do a promise and `setTimeout(fn, 0)` run?

*Depth 3*

**Say:** JavaScript runs one task at a time on one call stack. The browser or Node does the waiting and queues the callbacks. After each task, the loop empties the whole microtask queue, then the browser may paint, then it takes the next task. Promise callbacks and code after `await` are microtasks; timers and clicks are tasks. So first the normal code runs, then the promise, then the timer, even with a delay of 0.

**If they go deeper:** A microtask added during this step still runs before the timer. If microtasks keep adding more, the page never paints. In Node, `process.nextTick` runs before promise callbacks in CommonJS files.

**Trap:** `setTimeout` gives a minimum delay, not an exact one.

### 14. What is a promise, and how do `all`, `allSettled`, `race` and `any` differ?

*Depth 3*

**Say:** A promise is an object for a future result. It is pending, then fulfilled or rejected, and it settles only once. `then`, `catch` and `finally` return new promises, so they chain. `all` needs every success and rejects on the first failure. `allSettled` waits for all and reports each one. `race` takes the first to settle, good or bad, and `any` takes the first success. For a dashboard with four widgets I use `allSettled`, so one failed API does not hide the other three.

**If they go deeper:** To write `Promise.all` myself, I store each value by its index and count down. The three edge cases are the order, an empty list, which must resolve at once, and plain values, which I wrap in `Promise.resolve`.

### 15. What does `await` really do, and how do you run several calls faster?

*Depth 3*

**Say:** An async function always returns a promise. `await` pauses only that function and frees the thread, and the function continues in a microtask. Two awaits in a row add up their times. If the calls are independent, I start them together and await `Promise.all`. For a thousand items I limit it to a few workers, so I do not hit a rate limit.

**Trap:** `forEach` with an async callback does not wait. And inside `try` I write `return await`, because without `await` the function leaves the `try` before the promise rejects.

### 16. Does `fetch` reject on a 404? How do you cancel it or set a timeout?

*Depth 2*

**Say:** No. It rejects only when there is no usable response, for example a network failure, a CORS block or an abort. So I check `res.ok` and throw myself. To cancel, I pass the signal of an `AbortController`. For a timeout I pass `AbortSignal.timeout`, and `AbortSignal.any` joins both.

**Trap:** Aborting stops the client from waiting. It does not undo a write that the server already received.

### 17. A search box sometimes shows results for an older query. Why, and what do you do?

*Depth 3*

**Say:** It is a race condition: the older request finished last and overwrote the newer result. I abort the previous request when the query changes, in React in the effect cleanup, or I use TanStack Query with the search text in the key. I also debounce the input, so fewer requests are sent, but debounce alone does not fix the race.

**If they go deeper:** Debounce runs after the calls stop, good for typing. Throttle runs at most once per interval while events continue, good for scrolling.

### 18. What is CORS, and how do you fix a CORS error?

*Depth 3*

**Say:** The browser does not let a page read responses from another origin, and an origin is scheme, host and port. CORS headers let the server allow it. Requests with JSON or an Authorization header first send a preflight OPTIONS request. I fix it on the server by listing the exact origin, methods and headers, or I put a proxy in front, so there is only one origin.

**Trap:** `no-cors` does not fix it, because I cannot read the response. It works in Postman because only browsers enforce CORS. With cookies the allowed origin cannot be `*`.

### 19. Explain bubbling, capturing and event delegation.

*Depth 2*

**Say:** An event travels down from the window to the target, which is capturing, and then back up, which is bubbling. Delegation uses the way up: I put one listener on the list and find the row with `event.target.closest`. It also works for rows that are added later. For a list with 1,000 rows that means one listener. React already delegates to the root, so there the real cost is rendering, and I paginate or virtualise.

**If they go deeper:** `preventDefault` cancels the browser's own action, such as a form reload. `stopPropagation` stops the event from going further. They are independent. `target` is where the event started, `currentTarget` is the element whose listener runs.

### 20. What is XSS, and where do you store a login token?

*Depth 3*

**Say:** XSS is untrusted data that runs as code in someone else's browser. I insert text with `textContent`, sanitise when HTML is really needed, check link schemes and add a Content-Security-Policy. React escapes values, but not `dangerouslySetInnerHTML`. For tokens, any script on the page can read `localStorage`, so I keep a short-lived access token in memory and the refresh token in an HttpOnly cookie. That limits token theft, but an XSS script can still send requests as the user, so preventing XSS comes first.

**If they go deeper:** `localStorage` stays until it is cleared, `sessionStorage` lives as long as the tab, and both hold only strings. Cookies are sent automatically, so then I also need CSRF protection.

### 21. How is `this` decided, and what do `call`, `apply` and `bind` do?

*Depth 3*

**Say:** By how the function is called. First `new`, which gives the new object. Then `call`, `apply` or `bind`, which give what I pass. Then the object before the dot. Otherwise it is undefined in strict mode. Arrow functions take `this` from the surrounding code. `call` runs the function now with listed arguments, `apply` runs it now with an array, and `bind` returns a new function for later.

**Trap:** `setInterval(this.tick, 1000)` loses `this`, because only the function is passed. I write `() => this.tick()`. Also, each `bind` returns a new function, so I save it if I want to remove the listener.

### 22. Explain prototypal inheritance. What does `new` do, and is `class` something different?

*Depth 3*

**Say:** Every object has a hidden link to a prototype. A property that is missing on the object is looked up along that chain until null. Methods live once on the prototype and all instances share them. `new` creates an object, links it to the constructor's prototype, runs the constructor with `this`, and returns the object. A class is syntax on top of this, with stricter rules and real private fields.

**If they go deeper:** The chain is instance, `Class.prototype`, `Object.prototype`, null. If the constructor returns another object, `new` gives that one. Static members sit on the class, so an instance cannot call them. I prefer composition and use `extends` only for a real "is a".

### 23. The page freezes on a large file, or its memory keeps growing. How do you investigate?

*Depth 3*

**Say:** A freeze means that long synchronous code blocks the main thread. I confirm it in the Performance panel, then move the work to a Web Worker, split it into chunks or do it on the server. Making the function async does not help. Growing memory means that something is still referenced: intervals, listeners, detached DOM nodes or a cache without a limit. I compare heap snapshots and add the missing clean-up.

### 24. Ten requests get a 401 at the same time. How do you avoid ten token refreshes?

*Depth 3*

**Say:** I keep the running refresh promise in a module variable. The first request starts the refresh and the others await the same promise. I clear the variable in `finally`, and then each request retries once with the new token.

**If they go deeper:** This is safe because JavaScript does not interrupt running code: checking the variable and setting it happen without an `await` between them. If a late 401 arrives after the refresh, I first compare the token it used with the current one and only retry. A second 401 after the retry means logging out, not another refresh.

## TypeScript

### 25. What is TypeScript, and do types exist at run time?

*Depth 2*

**Say:** TypeScript is a statically typed superset of JavaScript. It checks my code before it runs, so wrong property names, wrong arguments and missing null checks show up in the editor. Then the types are erased and plain JavaScript runs. So it cannot check JSON from an API, form input or `localStorage`, and I cannot use `instanceof` with an interface. For outside data I validate at run time.

**If they go deeper:** An `enum` and constructor parameter properties are exceptions: they create real code. TypeScript does not make the program faster.

### 26. What does strict mode do, and what changed in TypeScript 7?

*Depth 2*

**Say:** `strict` is a group of checks. The two I feel most are `noImplicitAny` and `strictNullChecks`. It also makes caught errors `unknown` and checks that class fields are assigned. It is on by default since version 6. Version 7 is a port of the compiler to Go, so full builds are typically 8 to 12 times faster. Old options such as `baseUrl` and `target: es5` are removed, and `types` is empty by default since 6.

**Trap:** Indexing an array beyond its end is not covered by `strict`. That needs `noUncheckedIndexedAccess`.

### 27. What is the difference between any, unknown, never and void?

*Depth 2*

**Say:** `any` switches checking off, and it spreads to everything I read from it. `unknown` also accepts every value, but I must narrow it before I use it, so it is right for external data and caught errors. `never` has no values: the function always throws or never ends. `void` means the function returns, but I should not use the result.

**If they go deeper:** `never` also proves that a `switch` is complete. And a callback of type `() => void` may return something; it is ignored.

### 28. interface or type? And what is structural typing?

*Depth 2*

**Say:** For object shapes they are almost the same. An interface can be declared twice and merges, and it uses `extends`. A type alias can name anything: unions, tuples, primitives and mapped types. I follow the team style, often interfaces for objects and types for unions. In both cases TypeScript compares shapes, not names: an object with the right members fits, even if it was never declared as that type.

**Trap:** A fresh object literal with an extra property is an error, but the same object from a variable passes. The check catches typos; it does not remove extra data.

### 29. What is the difference between a union and an intersection?

*Depth 1*

**Say:** A union means A or B, so before narrowing I can use only the shared members. An intersection means A and B at once, so it has all members. If two parts give the same property different types, such as string and number, that property becomes `never`.

### 30. What is narrowing, and which type guards do you know?

*Depth 2*

**Say:** Narrowing means that TypeScript refines a type inside a branch, based on a run-time check. The guards are `typeof`, truthiness, equality, `in`, `instanceof`, `Array.isArray` and my own type predicates, which return `x is T`. The compiler trusts a predicate, so a weak body gives wrong types.

**Trap:** `typeof null` is `"object"`, and `if (count)` also drops `0` and the empty string. I write `count != null` when zero is valid.

### 31. A new ticket status is added. How do you make sure every screen handles it?

*Depth 3*

**Say:** I define the status once, as a union of literals. When each state carries different data, I make a discriminated union: every member has a literal `status` field, and checking it narrows to that member. In a `switch` I pass the rest to a function that takes `never`, so a missing case fails to compile. For lookups such as labels and colours I use `Record<Status, string>`, where a missing key is an error.

**If they go deeper:** The union also makes impossible states impossible. I cannot have data and an error message together, which is easy with separate flags.

### 32. Enum or union of literals?

*Depth 2*

**Say:** I prefer a union of literals. If I need the values at run time, for example for a dropdown, I use an `as const` object or array and derive the type from it. An enum generates JavaScript, so tools that only strip types, including Node, cannot run it, and `erasableSyntaxOnly` rejects it. Enums are not deprecated, so in a codebase that uses them I stay consistent.

### 33. The value is clearly "GET", but the error says string is not assignable to "GET" | "POST". Why?

*Depth 2*

**Say:** The value sits in an object property. A property can change later, so TypeScript widened its type to `string`. I annotate the object, add `as const`, or use `satisfies`. `as const` keeps the literals and makes everything readonly. `satisfies` checks the value against a type but keeps the precise inferred type. I do not cast the argument.

### 34. What are generics, and what is a constraint?

*Depth 2*

**Say:** Generics are type parameters. They link the input type to the output type, so one function works for many types without losing information, which `any` would. A constraint, `T extends C`, limits what `T` can be, so I may use the members of `C`. A common one is `K extends keyof T`: the key must exist on the object, and the return type is `T[K]`.

**Trap:** `T` does not exist at run time. `request<User>` checks nothing, and `new T()` is an error.

### 35. Which utility types do you use? How are they built?

*Depth 2*

**Say:** `Partial` for a PATCH body, `Pick` and `Omit` for smaller shapes, `Record` for lookup tables, and `Awaited` with `ReturnType` for the result of an async function. `Omit` removes properties of an object; `Exclude` removes members of a union. `Partial` is a mapped type: it loops over `keyof T` and adds a question mark. `Exclude` is a conditional type, an if-else for types, and `infer` can capture a part of the matched type.

**Trap:** `Omit` does not report a misspelled key, and it never removes real data.

### 36. private or #private? Abstract class or interface?

*Depth 2*

**Say:** `private` is checked only by the compiler. At run time it is a normal property and appears in `JSON.stringify`. `#name` is enforced by JavaScript. Neither hides a secret in the browser. An interface is only a shape and disappears. An abstract class exists at run time and can hold shared code, fields and a constructor. A class can implement many interfaces but extend only one class.

### 37. How do you type props, events, hooks and context in React?

*Depth 3*

**Say:** Props are an interface on the parameter, with `ReactNode` for children and `ComponentProps<"input">` when I wrap a native element. Inline handlers are inferred; a separate one needs `ChangeEvent<HTMLInputElement>` or `SubmitEvent<HTMLFormElement>`. `useState` infers, but for `null`, an empty array or a literal union I pass the type. A DOM ref is `useRef<HTMLInputElement>(null)`. For context I use `T | null` and a hook that throws without a provider. A custom hook that returns a pair uses `as const`.

**If they go deeper:** For `useReducer` the actions are a discriminated union. `FormEvent` is deprecated in the current React types. I skip `React.FC`, because it cannot express generic components.

### 38. The type check passed, but the UI crashed after a backend change. Why, and what do you do?

*Depth 3*

**Say:** `response.json()` returns `any`, and `as User` only told the compiler what to believe. Nothing compared the type with the real answer. I would validate at the edge with a type guard or Zod, which gives the check and the type from one schema. I would also generate types from FastAPI's OpenAPI schema in CI, so a renamed field fails the build. My types describe the JSON: a `datetime` is a string, and `str | None` is `string | null`, not an optional key.

**If they go deeper:** It is similar when the Vite app runs but CI fails: Vite strips types and never checks them, so the build script needs `tsc --noEmit`.

## React: components, state and hooks

### 39. What is React, and what does declarative mean?

*Depth 2*

**Say:** React is a JavaScript library for building user interfaces out of components. Declarative means that I describe the result, not the steps. In plain JavaScript I find each element and update it. In React I change the state, and every place that reads it follows. People write this as UI is a function of state.

**If they go deeper:** It is a library, not a framework. Routing, data caching and the build tool come from other packages, or from a framework such as Next.js.

### 40. What is JSX, and what is the difference between an element and a component?

*Depth 2*

**Say:** JSX is a syntax that looks like HTML. The compiler turns each tag into a function call that returns a React element, a plain object with `type`, `props` and `key`. The element is only a description. A component is my function that takes props and returns elements. So `<Card />` is an element whose type is the `Card` function.

**Trap:** Component names need a capital letter. A lowercase tag is treated as a DOM element.

### 41. What happens when state changes, and what makes a component re-render?

*Depth 3*

**Say:** Three steps. The set function triggers an update. In the render phase React calls my components and compares the new tree with the old one. In the commit phase it applies only the differences to the DOM, and then the browser paints. A component re-renders when its state changes, when a context it reads changes, or when its parent re-renders. A re-render does not mean that the DOM changed.

**If they go deeper:** This comparison is reconciliation: same type and key keeps the instance and its state, anything else is remounted. Fiber splits the render phase into units of work, so a transition can be paused. The commit cannot be interrupted.

### 42. Is the virtual DOM faster than the real DOM?

*Depth 2*

**Say:** Not by itself. It is an in-memory tree of elements, and comparing trees is extra work. Careful manual DOM code can be faster. The benefit is that I write declarative code and still get updates that are efficient enough.

### 43. `n` is 0 and a click runs `setN(n + 1)` twice, then logs `n`. What do you see?

*Depth 2*

**Say:** It logs 0 and the screen shows 1. State is a snapshot for that render, so both calls mean "replace with 1". React also batches them into one render. If I write `setN(p => p + 1)` twice, the screen shows 2, because each updater gets the previous result.

**If they go deeper:** Since React 18 with `createRoot`, batching also covers promises and timeouts.

### 44. Why must state be immutable?

*Depth 2*

**Say:** React compares the old and the new state with `Object.is`, so it looks at the reference. If I push into an array and set the same array, React sees no change and skips the render. I create a new array or object, and copy every level on the path that I change.

### 45. Why do lists need keys, and why not the index?

*Depth 2*

**Say:** A key tells React which item is which between renders. With an index, inserting at the top makes React reuse the first row for a different item, so typed text stays on the wrong row. I use a stable id. An index is fine only when the list never reorders, filters or inserts and the rows hold no state.

**If they go deeper:** I also use a key on purpose to reset state, such as `key={userId}` on a profile form.

### 46. What are the rules of Hooks, and why do they exist?

*Depth 2*

**Say:** Call Hooks only at the top level, and only from components or custom Hooks. React finds the data of each Hook by its call order, not by its name. If one call is skipped, all later calls read the wrong slot. The exception is `use` in React 19, which may be called in a condition.

**If they go deeper:** A custom Hook shares logic, not state. Each call has its own state.

### 47. Explain `useEffect`: dependencies, cleanup and StrictMode.

*Depth 3*

**Say:** An effect synchronizes a component with something outside React, such as a timer, a socket or a request. No array means after every commit, an empty array means on mount only, and a list means on mount and when a value changes. Cleanup runs before the next setup, with the old values, and once on unmount. In development, StrictMode runs setup, cleanup, setup on mount, to show missing cleanup. Production does not.

**Trap:** I do not use an effect to compute a value from state, or to react to a click. That belongs in the render body or the handler.

### 48. A search box shows results for an older query, and another page sends requests forever. What is wrong?

*Depth 3*

**Say:** The first is a race condition: a slow old response arrived last. In the cleanup I abort the old request or ignore its result. The second is usually a request in the render body, or an effect that depends on an object created on every render and then sets state. I move the object inside the effect and depend on primitive values. TanStack Query solves both.

**If they go deeper:** The timer version of an old value is a stale closure. An interval started once keeps the first `count`. I fix it with an updater function, the right dependency, or `useEffectEvent` from React 19.2.

### 49. When do you use `useRef`, `useMemo`, `useCallback` and `memo`?

*Depth 3*

**Say:** `useRef` keeps a DOM node, a timer id or a socket, and changing it does not re-render. `useMemo` caches a value and `useCallback` caches a function. `memo` skips a child's render when its props are equal. They work together, because a memo child needs stable props. I profile first and do not memoize everything. The React Compiler can do most of it at build time if the project enables it.

### 50. A page with 10,000 rows makes typing slow, and one input loses focus after each key. What do you do?

*Depth 3*

**Say:** For the slow list I profile first. Then I keep the input state close to the input, pass the query through `useDeferredValue` to a memoized list, and render only the visible rows with virtualization, or paginate on the server. The lost focus is a different bug: usually a component is declared inside another one, so each render creates a new type and React remounts it. A random key does the same. I move the component to the top level.

**If they go deeper:** Controlled inputs re-render on every key. For a big form that needs values only on submit, I use uncontrolled inputs with `FormData`, or a React 19 form action with `useActionState`.

## React: router, context, Redux and a full app

### 51. What is client-side routing, and why does a refresh sometimes give 404?

*Depth 2*

**Say:** The router changes the URL with the History API and renders the matching components, without loading a new document. When I refresh `/about`, the browser asks the server for that path, and no such file exists. So the server must return `index.html` for paths that are not files or API routes. Then the router takes over.

**If they go deeper:** `Link` renders a real anchor but stops the reload, `NavLink` also knows if it is active, and `Outlet` is the place where a layout shows the matched child.

### 52. Path param, search param or `useState`?

*Depth 1*

**Say:** A path param says which resource, such as `/orders/7`. A search param is for filters and pages that people should be able to share. `useState` is for temporary UI. Params are always strings, so I convert and validate them.

### 53. How do you build a protected route, and is it secure?

*Depth 3*

**Say:** A guard reads the auth status, and I use three values: checking, in and out. While checking I show a loader, otherwise a refresh flashes the login page. If the user is out, I render `Navigate` to login with the original path, and if they are in, I render the `Outlet`. It is not security, only user experience. The API must check every request.

**Trap:** In React Router 7 data mode, loaders run in parallel, so a redirect in the parent loader does not stop the child loader. Middleware does; in version 7 I also set the `v8_middleware` flag.

### 54. Loader or fetching in `useEffect`?

*Depth 2*

**Say:** An effect starts fetching after the component has rendered. A loader starts at navigation time, so the component renders with its data, and errors go to the error boundary. Loaders need data or framework mode. TanStack Query adds caching, and a loader can call `ensureQueryData` to combine both.

### 55. Going from `/user/1` to `/user/2` keeps the old draft. Why?

*Depth 2*

**Say:** The route is the same, so React keeps the same component instance and its state. I give the form a key with the user id, which resets it. I also put the id in the effect dependencies or in the query key, otherwise the old user's data stays.

### 56. How does Context work, and what does it cost?

*Depth 3*

**Say:** A provider supplies a value to its subtree, and `useContext` reads the closest provider above. It solves prop drilling, but I try plain props and `children` first. The cost is that every consumer re-renders when the value changes by `Object.is`, even a memoized one and even if it uses another field. So I memoize the value, split contexts, and keep fast-changing data out of it.

**If they go deeper:** I wrap each context in a custom hook that throws when the provider is missing.

### 57. Context, Redux Toolkit, Zustand or TanStack Query?

*Depth 3*

**Say:** First I ask who owns the data. Server data goes into TanStack Query, or RTK Query in a Redux app, because it is a cached copy that can go stale. For client data I use Context for things that change rarely, such as theme or the current user, Zustand for a light shared store, and Redux Toolkit when the rules are complex or the team wants an action history. Filters belong in the URL.

### 58. Explain the Redux Toolkit data flow. How can a reducer mutate state?

*Depth 3*

**Say:** A component dispatches an action. It passes through middleware to the slice reducer, which computes the next state, and `useSelector` re-renders only components whose selected value changed. The reducer does not really mutate. Immer gives it a draft and builds a new immutable state from the changes, so `state.items.push(x)` is safe inside a slice.

**Trap:** A selector that returns a new array each time re-renders on every state change. I memoize it with `createSelector`.

### 59. How do you do async work in Redux?

*Depth 2*

**Say:** Not in reducers, they must be pure. A thunk is a function that I dispatch; it calls the API and then dispatches normal actions. `createAsyncThunk` gives me pending, fulfilled and rejected. For API data I prefer RTK Query, which adds caching and generated hooks: a query provides tags, and a mutation invalidates them so the list refetches.

**If they go deeper:** The promise from dispatching a thunk always resolves. I call `unwrap()` if I want it to throw.

### 60. Users can post rich text. What can go wrong?

*Depth 3*

**Say:** Stored XSS. React escapes normal text, but HTML that I parse or inject is not escaped, and `html-react-parser` is not a sanitizer. An attacker can skip my editor and post directly to the API. I sanitize on the server and again before rendering, for example with DOMPurify, and I add a Content Security Policy. I also keep the session in an HttpOnly cookie and protect against CSRF.

### 61. A form uploads an image and then creates a post. What about failures and double clicks?

*Depth 3*

**Say:** These are two writes without one transaction. If the create is rejected, I delete the uploaded file; that is a compensating action. After a timeout I first check whether the post exists. A crash can still leave an orphan file, so a clean-up job removes old ones. For double clicks I disable the button while the request is pending, but the server also needs a unique key or an idempotency key.

### 62. How would you structure a React app with your own backend?

*Depth 4*

**Say:** Folders by feature, and one typed API layer that sends credentials and throws when the response is not ok. Server data lives in TanStack Query, auth and theme in Context, filters in the URL. Route guards are for experience, and the ownership checks are in the backend. Every screen has a loading and an error state, with an error boundary around the pages. Secrets stay on the server, because every `VITE_` variable is public in the bundle.

## Vite

### 63. What is Vite, and why is its dev server fast?

*Depth 2*

**Say:** Vite is a build tool with two parts: a dev server and a production build. The dev server is fast because it does less work at the start. It does not bundle my source first. The browser asks for ES modules, and Vite transforms only the files it asks for. Libraries are prepared once and then cached by the browser. After a save, only the changed module is sent again. Since Vite 8 the tools inside are also written in Rust.

**Trap:** Vite is not a framework and not a type checker.

### 64. How does Vite compare with webpack and Create React App? What changed in Vite 8?

*Depth 3*

**Say:** A webpack dev server normally builds a bundle before it can serve the page, so it gets slower as the app grows. Vite lets the browser load native modules. webpack is still a good, very configurable tool in many large apps. Create React App is deprecated since 2025, so for a new single-page app I use Vite, or a framework. In Vite 8, Rolldown and Oxc replaced esbuild and Rollup, so development and production use the same engine family.

**If they go deeper:** The old answer "esbuild in dev, Rollup in production" was right up to Vite 7. In the config, `rollupOptions` became `rolldownOptions`, and Node must be 20.19 or newer, or 22.12 or newer.

### 65. If native modules are so good, why bundle for production?

*Depth 2*

**Say:** Because loading hundreds of nested modules over a real network costs many round trips. Bundling gives a few files. It also allows tree shaking, which removes exports that nobody imports, plus minifying and hashed names for long caching. Tree shaking needs static `import` and `export`; CommonJS and side effects make it harder.

### 66. What are dependency pre-bundling and HMR?

*Depth 2*

**Say:** Pre-bundling prepares my packages once for the dev server. It converts CommonJS to ES modules and merges many small files into one. It is not the production build. If it looks stale I run Vite with `--force`. HMR means that when I save a file, the server sends a message over a WebSocket and the browser swaps only that module. React Fast Refresh also keeps the hook state, so a half-filled form stays filled.

**If they go deeper:** If state is lost on every save, the file probably also exports an object or a helper function. I move it to another file.

### 67. How do environment variables work in Vite? Can I put an API key there?

*Depth 3*

**Say:** Only variables that start with `VITE_` reach the browser code. They are written into the bundle as text during the build, so they are public. A key must never go there. The browser calls my backend, and the backend holds the key, checks the user and limits usage. Also, every value is a string, so the text "false" is truthy, and a changed value needs a new build.

**If they go deeper:** Files for the mode win over the general ones, and shell variables win over all files. Inside the config file I use `loadEnv`, because `.env` values are not in `process.env` there.

**Trap:** `docker run -e VITE_API_URL=...` changes nothing in a bundle that is already built.

### 68. How do you connect the frontend to FastAPI in development and in production?

*Depth 3*

**Say:** In development I proxy `/api` through the Vite server, so the browser sees one origin and there is no CORS problem. That proxy does not exist in production. There I prefer one origin: Nginx, host rewrites, or FastAPI serving the built files. If the API has its own domain, I set its URL at build time and allow exactly that frontend origin in the CORS middleware.

**If they go deeper:** CORS is a browser rule about which pages may read a response. It does not log anyone in, and `curl` ignores it. The API still needs authentication and authorisation.

### 69. How do you make the bundle smaller?

*Depth 2*

**Say:** First I measure the build output. Then I lazy load routes and heavy widgets such as charts, import only what I use, and check images. A vendor chunk helps the cache after a release, because library code rarely changes, but it does not make the first download smaller. Raising the 500 kB warning limit only hides the problem.

### 70. How does caching work after a deploy, and what can break for a user with an old tab?

*Depth 3*

**Say:** Asset names contain a hash of their content, so I cache them for a year as immutable. `index.html` is sent with `no-cache`, so the browser always checks it and finds the new names. An old tab can still ask for a chunk that I removed. Vite then fires `vite:preloadError`. I reload once, with a guard against a loop, and I keep old assets on the host for some time.

**Trap:** `no-cache` means "ask before using", not "do not store".

### 71. It works in development but fails after the deploy. What do you check?

*Depth 3*

**Say:** I look at the Network tab first. A blank page with 404 for script files means a wrong `base`. A 404 only when I refresh a route means that the host has no fallback to `index.html`. Failing API calls mean that I relied on the dev proxy. An `undefined` setting means that the variable was missing during the build. If only CI fails, I check the case of file names, because Linux is case sensitive, then the Node version and type errors.

**If they go deeper:** Type errors do not stop `vite build` by itself. That is why the build script runs `tsc` first.

### 72. How is Vite set up in your projects?

*Depth 2*

**Say:** In AI Ops Copilot I use Vite 8 with the React and Tailwind plugins, an `@` alias and a dev proxy for `/api` and `/mcp` to FastAPI. The type check runs before the build, and Vercel rewrites keep production on one origin. News Digest Agent uses Vite 5; there the proxy strips the `/api` prefix, and Vercel does the same in production.

**If they go deeper:** The login page of AI Ops Copilot reads `VITE_DEMO_ADMIN_PASSWORD`. Anyone can read that value in the bundle, so it is fine only for a public demo account with few rights.

**Trap:** Open both config files before the interview, and say only what you can explain line by line.

## TanStack Query

### 73. What is TanStack Query, and why not just fetch in `useEffect`?

*Depth 2*

**Say:** It manages server state: data that lives on the server, is shared with other users and can become old. It caches results by key, shares one request between components, retries, and refreshes in the background. It does not send requests itself; it calls my function. With `useEffect` I would write loading, errors, caching and race conditions by hand in every component.

**If they go deeper:** It replaces the server data part of a Redux store. Client state, such as an open dialog, stays in React state or a small store. If the app already uses Redux heavily, RTK Query is a good choice too.

### 74. What is the difference between `staleTime` and `gcTime`? What do the defaults do?

*Depth 3*

**Say:** `staleTime` is about trust: how long data counts as fresh, so it is not refetched automatically. The default is 0. `gcTime` is about memory: how long an entry stays after the last component stops using it. The default is five minutes. So by default my data is shown from the cache but refetched on mount, on window focus and on reconnect. In the browser, failed queries are retried three times with growing delays. Mutations are not retried.

**If they go deeper:** In version 4, `gcTime` was called `cacheTime`. Stale data is not deleted; it is shown while the refetch runs.

### 75. What goes into a query key, and how does the key prevent race conditions?

*Depth 3*

**Say:** Every variable that the query function uses. The key is a serialisable array that names one cache entry. The order of object properties does not matter, but the order of the array does. A late answer is stored under its own key, so it cannot appear on a screen that now reads another key. If I pass the signal to `fetch`, the old request is also aborted. Keys are hierarchical, so I can invalidate by prefix, and I keep them in a key factory.

**Trap:** A variable that is missing from the key shows wrong data. A value such as `Date.now()` in the key fetches forever.

### 76. What is the difference between `isPending`, `isLoading` and `isFetching`?

*Depth 2*

**Say:** `isPending` means there is no data yet. `isFetching` means a request is running, first or background. `isLoading` is both together, so the real first load. A disabled query is pending but not loading. I use `isPending` for the first spinner, because `isFetching` would hide the list on every refresh.

**Trap:** When a background refetch fails, `isError` is true but the old data is still there. I keep showing it, with a small warning.

### 77. How do you update the screen after a mutation?

*Depth 3*

**Say:** By default I invalidate the related keys in the mutation's `onSuccess`. That marks every match as stale and refetches those on screen; the others refetch when they are used. I return the promise, so the button stays busy until the list is fresh. If the response already contains the new item and its place is clear, I write it with `setQueryData`, always as a new object.

**If they go deeper:** Callbacks on `useMutation` always run. Callbacks passed to `mutate` run after them, are skipped if the component is gone, and run only for the latest call. So cache work goes on the hook. `mutateAsync` returns a promise that I must catch.

### 78. Explain an optimistic update with rollback.

*Depth 3*

**Say:** I show the result before the server answers. In `onMutate` I cancel running refetches, take a snapshot, write the new value and return the snapshot. In `onError` I restore it. In `onSettled` I invalidate, so the server has the last word. The cancel is important, because an older refetch could finish late and put the old value back. I use this for likes and toggles, not for payments.

**If they go deeper:** If only one place shows the change, I render `mutation.variables` as a pending row, and no rollback is needed. With several updates at once, restoring a full snapshot can also remove another change until the refetch, so I undo only the failed item.

### 79. The API is called too many times. Or a new item does not appear in the list. How do you debug it?

*Depth 3*

**Say:** I open the Devtools and look at the key. For too many calls, I check remounts and window focus with `staleTime` 0, then a key that changes on each render, polling, retries, and typing without debounce. Usually I raise `staleTime`. For a list that does not update, I check that invalidate was called, that the key is a real prefix, that it is the same client, that nobody changed cached data in place, and that the backend had already committed.

### 80. How do you build a search box, a paged table and an endless feed?

*Depth 3*

**Say:** For search I debounce the text, put it in the key, pass the signal, skip very short text and keep the previous results while loading. For a table I put the page in the key and in the URL, with `keepPreviousData`, so there is no flicker. For a feed I use `useInfiniteQuery` with a cursor from the backend; when the next cursor is null, there are no more pages.

**If they go deeper:** A refetch of an infinite query loads all its pages again, one by one. Offset pages can repeat or skip rows when new rows are inserted; a cursor avoids that.

### 81. How do you handle login, expired tokens and logout?

*Depth 4*

**Say:** One API helper adds the Bearer token. On a 401 it refreshes and repeats the request once. If five requests fail together, they share one refresh promise. The access token stays in memory and the refresh token in an HttpOnly cookie. TanStack Query only caches the user and the data. On logout I call the backend to end the session, make sure that a request still running cannot store its result, and clear the query cache. So the next user cannot see old data.

**If they go deeper:** In AI Ops Copilot, queries wait with `enabled` until the session is restored, documents are polled every 2.5 seconds only while one is processing, and approving a run invalidates several related keys. I would improve three things: pass `signal` through the API helper, stop retrying 4xx errors, and add a key factory.

### 82. How do you handle errors globally, limit re-renders and test it?

*Depth 3*

**Say:** For errors I use `onError` on the query cache and the mutation cache; it runs once per failure, not once per component. For a full-page failure I use `throwOnError` with an error boundary. Re-renders are limited in three ways: unchanged data keeps its reference, a component re-renders only for the fields it reads, and `select` narrows the data. In tests I create a new client each time with retries off, fake the network with MSW and wait with `findBy`.

**Trap:** `fetch` does not reject on 404 or 500. If my function does not throw, the library sees a success.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [JavaScript](https://github.com/hiteshchoudhary/js-hindi-youtube) by Hitesh Choudhary, [TypeScript](https://github.com/hiteshchoudhary/typescript-youtube-22) by Hitesh Choudhary, and [React](https://github.com/hiteshchoudhary/chai-aur-react) by Hitesh Choudhary, with corrections and additions.

</div>
