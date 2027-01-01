---
title: "JavaScript: DOM, async and prototypes"
description: "The browser reads your HTML and builds a family tree of objects. JavaScript changes the tree, and the browser redraws the screen."
head: [{"tag":"title","content":"JavaScript: DOM, async and prototypes | Frontend notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"2. JavaScript: DOM, async and prototypes","order":2}
---

<nav class="doc-tabs" aria-label="Frontend documents" data-pagefind-ignore><a href="/frontend/handbook/" aria-current="true">Handbook</a><a href="/frontend/interview/">Interview</a><a href="/frontend/visual/">Visual guide</a><a href="/frontend/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>React 19, TypeScript 7 and Vite 8</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Frontend_Learning_Handbook.pdf">Handbook PDF</a></p>

Snippets marked "browser" need a page. The others run in Node.js 22 as `.mjs` files, and their output is real.

## 2.1 The DOM

:::tip[In simple words]
The browser reads your HTML and builds a family tree of objects. JavaScript changes the tree, and the browser redraws the screen.
:::

:::note[Technical definition]
The **Document Object Model (DOM)** is a browser API that represents a page as a tree of **nodes**. `document` is the entry point; `window` is the global object of the tab.
:::

Load scripts with `defer` or `type="module"`. They run after the HTML is parsed. A plain script in the `<head>` runs too early and finds `null`. `DOMContentLoaded` means the tree is ready; `load` means images and styles are ready too.

| Need | Use | Note |
|---|---|---|
| One element | `getElementById`, `querySelector` | `null` if missing |
| All matches | `querySelectorAll` | Static `NodeList`: `forEach`, but no `map` |
| Live list | `getElementsByClassName`, `children` | Changes with the page |
| Nearest ancestor | `el.closest(".row")` | Starts with the element itself |
| Neighbours | `parentElement`, `nextElementSibling` | Elements only |

`childNodes` also contains text and comments; the line breaks between tags are text nodes. Convert a `NodeList` with `[...list]`.

`textContent` gives all text, `innerText` only the visible text (slower, needs layout) and `innerHTML` the markup.

## 2.2 Changing the page

:::tip[In simple words]
Make a new piece, prepare it in your hand, then put it on the page.
:::

:::note[Technical definition]
`document.createElement(tag)` returns an element that is **not yet in the document**. It appears when you insert it.
:::

```js
// browser
const li = document.createElement("li");
li.textContent = "Milk";
li.classList.add("item");
li.dataset.id = "7";                       // data-id="7", always a string
document.querySelector("#todos").append(li);
```

- **Insert:** `append` and `prepend` go inside, `before` and `after` go beside. `append` takes several nodes and strings; `appendChild` takes one node.
- **Replace and remove:** `replaceWith`, `remove`. After `el.outerHTML = ...` the variable still points to the old element.
- **Attribute or property:** the attribute is what the HTML says; the property is the live value. After typing, `input.value` changes but `getAttribute("value")` does not.
- **Style:** switch CSS classes with `classList.toggle` instead of setting many styles.
- **Many elements:** collect them in a `DocumentFragment` and append once. Do not mix writes with reads such as `offsetHeight` in a loop: each read forces a new layout (**layout thrashing**).

## 2.3 XSS: the danger of innerHTML

:::tip[In simple words]
If you paste a stranger's note into your page as HTML, your page may obey instructions hidden in it.
:::

:::note[Technical definition]
**Cross-site scripting (XSS)** is untrusted data that runs as code in another user's browser. **DOM-based XSS** passes it to a dangerous **sink** such as `innerHTML`, `document.write` or `eval`.
:::

A `<script>` inserted with `innerHTML` does not run, but `<img src="x" onerror="...">` does. So blocking script tags is no protection.

| Defence | How |
|---|---|
| Insert text | `textContent`, `append(string)` |
| HTML is really needed | Sanitise with a library such as DOMPurify |
| Links from users | Allow only `http:` and `https:`; `javascript:` is code |
| Second wall | A Content-Security-Policy |

:::caution[Good to know]{icon="add-document"}
React escapes `{value}`, but not `dangerouslySetInnerHTML`. Newer defences are Trusted Types and `element.setHTML()`; check browser support first.
:::

## 2.4 Events

:::tip[In simple words]
An event is a doorbell. A click travels down from the top of the page to the thing you clicked, then back up.
:::

:::note[Technical definition]
An **event** signals that something happened on an **EventTarget**. It has three phases: **capture** (from `window` down), **target**, and **bubbling** (back up). Listeners run while bubbling, unless you set `capture: true`.
:::

Use `addEventListener(type, fn, options)`. The old `onclick =` keeps only one handler. Pass `save`, not `save()`. To remove a listener you need the **same function reference**, or pass `signal` and call `abort()`. Other options: `once`, and `passive`, a promise not to call `preventDefault`, so scrolling stays smooth (several browsers assume it for touch and wheel listeners on the page).

| Property or call | Meaning |
|---|---|
| `event.target` | Where the event started |
| `event.currentTarget` | Element whose listener runs now; `null` after an `await` |
| `event.key`, `event.code` | Character typed, physical key (`keyCode` is deprecated) |
| `preventDefault()` | Cancels the browser's action: following a link, sending a form |
| `stopPropagation()` | The event goes no further; capture listeners above have already run |
| `stopImmediatePropagation()` | Also skips later listeners on the same element |

`input` fires on every change, `change` when the value is committed. `focus`, `blur` and `mouseenter` do not bubble; use `focusin` and `focusout`.

**Event delegation** puts one listener on an ancestor. It needs fewer listeners and also covers elements added later.

```js
// browser: <li data-id="7">Milk <button data-action="delete">x</button></li>
todos.addEventListener("click", (e) => {
  const button = e.target.closest("button[data-action='delete']");
  if (!button || !todos.contains(button)) return;
  button.closest("li").remove();
});
```

React delegates for you: since version 17 it listens on the root container.

**Trap:** `stopPropagation` silently breaks delegation, analytics and "click outside to close".

## 2.5 Forms

:::tip[In simple words]
A form normally sends itself and reloads the page. You stop that, read the values and decide.
:::

:::note[Technical definition]
The **`submit`** event fires on the `<form>` for the button and for the Enter key. `new FormData(form)` collects controls that have a `name`.
:::

```js
// browser
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const age = Number(data.age);            // text values are strings; for repeated names use getAll(name)
});
```

Read values inside the handler, not when the page loads. `form.requestSubmit()` runs validation and fires `submit`; `form.submit()` does neither. Built-in checks (`required`, `min`, `pattern`) help the user. Only the server check protects the data.

## 2.6 Timers, debounce and throttle

:::tip[In simple words]
`setTimeout` means "not before this time", never "exactly at".
:::

:::note[Technical definition]
`setTimeout` and `setInterval` are host APIs that queue a callback after **at least** the delay. `clearTimeout` and `clearInterval` cancel it.
:::

Timers run late when the thread is busy. Browsers also raise deeply nested timers to 4 ms and slow down background tabs. For a clock, compute from `Date.now()` instead of counting ticks. For animation use `requestAnimationFrame`. For polling, start the next `setTimeout` after the answer arrives, so slow requests do not pile up.

| | Debounce (see 1.13) | Throttle |
|---|---|---|
| Runs | After calls stop | At most once per interval |
| Good for | Search box, auto-save | Scroll, mouse move |
| Constant activity | May never run | Runs every interval |

```js
function throttle(fn, interval) {
  let last = -Infinity;
  return function (...args) {
    const now = Date.now();
    if (now - last < interval) return;   // drop this call
    last = now;
    fn.apply(this, args);
  };
}
const log = throttle((x) => console.log("ran", x), 1000);
log(1); log(2);
```

```text
ran 1
```

This simple version drops the last call; libraries can add a trailing one.

## 2.7 Browser storage

:::tip[In simple words]
A small notebook that the browser keeps for one website.
:::

:::note[Technical definition]
**Web Storage** is a synchronous store of **strings**, scoped to an **origin** (scheme, host and port).
:::

| | `localStorage` | `sessionStorage` | Cookie |
|---|---|---|---|
| Lifetime | Until cleared | Until the tab closes | Set by expiry |
| Sent to the server | No | No | Yes, automatically |
| Readable by JavaScript | Yes | Yes | Not if `HttpOnly` |
| Size | About 5 MiB | About 5 MiB | About 4 KB |

Use `JSON.stringify` and `JSON.parse` for objects. Storage can be full, blocked or broken, so read it inside `try/catch` with a fallback. The `storage` event tells other tabs about a change.

**Trap:** Any script on the page can read `localStorage`, so one XSS bug steals a token kept there. A common design keeps a short-lived access token in memory and the refresh token in an `HttpOnly`, `Secure`, `SameSite` cookie. Your `ai-ops-copilot` stores only a "has session" flag. With cookies, think about CSRF too. This design limits token theft, but an XSS script can still send requests as the user, so preventing XSS comes first.

## 2.8 The event loop

:::tip[In simple words]
One cook works alone. Timers and deliveries wait outside. When the hands are free, the VIP line (promises) is served completely before the next person in the normal line (timers, clicks).
:::

:::note[Technical definition]
JavaScript runs on **one thread** with **one call stack**, and running code is never interrupted (**run to completion**). The **event loop** takes one **task**, then empties the whole **microtask** queue, then the browser may render, then it takes the next task.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 2.8 The event loop" style="--w:544px"><svg id="df44f803fc7cc" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 544px;" viewBox="0 0 544 102" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#df44f803fc7cc{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#df44f803fc7cc .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#df44f803fc7cc .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#df44f803fc7cc .error-icon{fill:var(--d-fill-3);}#df44f803fc7cc .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#df44f803fc7cc .edge-thickness-normal{stroke-width:1px;}#df44f803fc7cc .edge-thickness-thick{stroke-width:3.5px;}#df44f803fc7cc .edge-pattern-solid{stroke-dasharray:0;}#df44f803fc7cc .edge-thickness-invisible{stroke-width:0;fill:none;}#df44f803fc7cc .edge-pattern-dashed{stroke-dasharray:3;}#df44f803fc7cc .edge-pattern-dotted{stroke-dasharray:2;}#df44f803fc7cc .marker{fill:var(--d-line);stroke:var(--d-line);}#df44f803fc7cc .marker.cross{stroke:var(--d-line);}#df44f803fc7cc svg{font-family:Inter Variable;font-size:14px;}#df44f803fc7cc p{margin:0;}#df44f803fc7cc .label{font-family:Inter Variable;color:var(--d-text);}#df44f803fc7cc .cluster-label text{fill:var(--d-text);}#df44f803fc7cc .cluster-label span{color:var(--d-text);}#df44f803fc7cc .cluster-label span p{background-color:transparent;}#df44f803fc7cc .label text,#df44f803fc7cc span{fill:var(--d-text);color:var(--d-text);}#df44f803fc7cc .node rect,#df44f803fc7cc .node circle,#df44f803fc7cc .node ellipse,#df44f803fc7cc .node polygon,#df44f803fc7cc .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#df44f803fc7cc .rough-node .label text,#df44f803fc7cc .node .label text,#df44f803fc7cc .image-shape .label,#df44f803fc7cc .icon-shape .label{text-anchor:middle;}#df44f803fc7cc .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#df44f803fc7cc .rough-node .label,#df44f803fc7cc .node .label,#df44f803fc7cc .image-shape .label,#df44f803fc7cc .icon-shape .label{text-align:center;}#df44f803fc7cc .node.clickable{cursor:pointer;}#df44f803fc7cc .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#df44f803fc7cc .arrowheadPath{fill:#0b0b0b;}#df44f803fc7cc .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#df44f803fc7cc .flowchart-link{stroke:var(--d-line);fill:none;}#df44f803fc7cc .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#df44f803fc7cc .edgeLabel p{background-color:var(--d-fill-3);}#df44f803fc7cc .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#df44f803fc7cc .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#df44f803fc7cc .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#df44f803fc7cc .cluster text{fill:var(--d-text);}#df44f803fc7cc .cluster span{color:var(--d-text);}#df44f803fc7cc .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#df44f803fc7cc .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#df44f803fc7cc div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#df44f803fc7cc .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#df44f803fc7cc rect.text{fill:none;stroke-width:0;}#df44f803fc7cc .icon-shape,#df44f803fc7cc .image-shape{background-color:var(--d-fill-3);text-align:center;}#df44f803fc7cc .icon-shape p,#df44f803fc7cc .image-shape p{background-color:var(--d-fill-3);padding:2px;}#df44f803fc7cc .icon-shape .label rect,#df44f803fc7cc .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#df44f803fc7cc .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#df44f803fc7cc .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#df44f803fc7cc .node .neo-node{stroke:var(--d-border);}#df44f803fc7cc [data-look="neo"].node rect,#df44f803fc7cc [data-look="neo"].cluster rect,#df44f803fc7cc [data-look="neo"].node polygon{stroke:url(#df44f803fc7cc-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#df44f803fc7cc [data-look="neo"].swimlane.cluster rect{filter:none;}#df44f803fc7cc [data-look="neo"].node path{stroke:url(#df44f803fc7cc-gradient);stroke-width:1px;}#df44f803fc7cc [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#df44f803fc7cc [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#df44f803fc7cc [data-look="neo"].node circle{stroke:url(#df44f803fc7cc-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#df44f803fc7cc [data-look="neo"].node circle .state-start{fill:#000000;}#df44f803fc7cc [data-look="neo"].icon-shape .icon{fill:url(#df44f803fc7cc-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#df44f803fc7cc [data-look="neo"].icon-shape .icon-neo path{stroke:url(#df44f803fc7cc-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#df44f803fc7cc :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="df44f803fc7cc_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="df44f803fc7cc_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="df44f803fc7cc_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="df44f803fc7cc_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="df44f803fc7cc_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="df44f803fc7cc_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="df44f803fc7cc_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="df44f803fc7cc_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="df44f803fc7cc_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="df44f803fc7cc_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="df44f803fc7cc_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="df44f803fc7cc_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M124.359,42.592L128.526,41.076C132.693,39.561,141.026,36.531,148.693,35.015C156.359,33.5,163.359,33.5,166.859,33.5L170.359,33.5" id="df44f803fc7cc-L_T_M_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_T_M_0" data-points="W3sieCI6MTI0LjM1OTM3NSwieSI6NDIuNTkxNzYyOTM3OTE2Nzh9LHsieCI6MTQ5LjM1OTM3NSwieSI6MzMuNX0seyJ4IjoxNzQuMzU5Mzc1LCJ5IjozMy41fV0=" data-look="classic" marker-end="url(#df44f803fc7cc_flowchart-v2-pointEnd)"></path><path d="M325,33.5L329.167,33.5C333.333,33.5,341.667,33.5,349.359,34.511C357.052,35.522,364.103,37.544,367.629,38.555L371.155,39.566" id="df44f803fc7cc-L_M_R_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_M_R_0" data-points="W3sieCI6MzI1LCJ5IjozMy41fSx7IngiOjM1MCwieSI6MzMuNX0seyJ4IjozNzUsInkiOjQwLjY2ODI0NjQ0NTQ5NzYzfV0=" data-look="classic" marker-end="url(#df44f803fc7cc_flowchart-v2-pointEnd)"></path><path d="M375,86.832L370.833,88.026C366.667,89.221,358.333,91.611,337.447,92.805C316.56,94,283.12,94,249.68,94C216.24,94,182.799,94,162.539,92.713C142.279,91.425,135.199,88.85,131.659,87.563L128.119,86.275" id="df44f803fc7cc-L_R_T_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_R_T_0" data-points="W3sieCI6Mzc1LCJ5Ijo4Ni44MzE3NTM1NTQ1MDIzN30seyJ4IjozNTAsInkiOjk0fSx7IngiOjI0OS42Nzk2ODc1LCJ5Ijo5NH0seyJ4IjoxNDkuMzU5Mzc1LCJ5Ijo5NH0seyJ4IjoxMjQuMzU5Mzc1LCJ5Ijo4NC45MDgyMzcwNjIwODMyMn1d" data-look="classic" marker-end="url(#df44f803fc7cc_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_T_M_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_M_R_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_R_T_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="df44f803fc7cc-flowchart-T-0" data-look="classic" transform="translate(66.1796875, 63.75)"><rect class="basic label-container" style="" x="-58.1796875" y="-25.5" width="116.359375" height="51"></rect><g class="label" style="" transform="translate(-28.1796875, -10.5)"><rect></rect><foreignObject width="56.359375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>one task</p></span></div></foreignObject></g></g><g class="node default" id="df44f803fc7cc-flowchart-M-1" data-look="classic" transform="translate(249.6796875, 33.5)"><rect class="basic label-container" style="" x="-75.3203125" y="-25.5" width="150.640625" height="51"></rect><g class="label" style="" transform="translate(-45.3203125, -10.5)"><rect></rect><foreignObject width="90.640625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>all microtasks</p></span></div></foreignObject></g></g><g class="node default" id="df44f803fc7cc-flowchart-R-2" data-look="classic" transform="translate(455.5, 63.75)"><rect class="basic label-container" style="" x="-80.5" y="-25.5" width="161" height="51"></rect><g class="label" style="" transform="translate(-50.5, -10.5)"><rect></rect><foreignObject width="101" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>paint (browser)</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="df44f803fc7cc-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="df44f803fc7cc-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="df44f803fc7cc-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

| Queue | Holds |
|---|---|
| Microtask | `then`, `catch`, `finally`, code after `await`, `queueMicrotask` |
| Task ("macrotask") | Timers, clicks, network events, the script itself |

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
(async () => {
  console.log("D");
  await null;
  console.log("E");
})();
console.log("F");
```

```text
A
D
F
C
E
B
```

An async function runs normally until its first `await`. `C` was queued before `E`. The timer is last, even with 0 ms.

**The host does the waiting.** The browser, or **libuv** in Node, handles timers and the network. JavaScript only runs the callbacks.

**Blocking.** A long loop stops clicks, timers and painting; browsers call a task over 50 ms a **long task**. `async` does not help, because it does not move work off the thread. Use a **Web Worker** (browser) or **worker thread** (Node), or split the work. A microtask that always queues another one also freezes the page.

**Browser and Node differ.** A browser paints between tasks, and `requestAnimationFrame` runs just before a paint. Node has phases (timers, poll, check) and `setImmediate`. In CommonJS files `process.nextTick` runs before promise callbacks; at the top level of an ES module the order can be the other way round. If you change the DOM and then do heavy work in the same task, the change is not painted first; use `requestAnimationFrame(() => setTimeout(work, 0))`.

## 2.9 Callbacks and promises

:::tip[In simple words]
A promise is a food-court token. You will get the food or an apology, exactly once.
:::

:::note[Technical definition]
A **Promise** is an object for a future result. It is **pending**, then **fulfilled** with a value or **rejected** with a reason. Once **settled** it never changes.
:::

A **callback** is a function that another function calls, now (`map`) or later (timers). Node's old style is error-first: `callback(error, data)`. Nested callbacks repeat the error handling and drift to the right (**callback hell**). `XMLHttpRequest` is the old event-based way to call a server; today it is mainly useful for upload progress.

The function given to `new Promise` (the **executor**) runs at once. Handlers always run later. `then`, `catch` and `finally` each return a **new promise**, so they chain:

```js
Promise.resolve({ name: "asha" })
  .then((user) => { throw new Error(`no access for ${user.name}`); })
  .then(() => console.log("skipped"))
  .catch((e) => { console.log(e.message); return "recovered"; })
  .finally(() => console.log("cleanup"))
  .then((v) => console.log(v));
```

```text
no access for asha
cleanup
recovered
```

- A returned value goes to the next `then`; a returned promise is followed; a throw rejects.
- Forgetting `return` passes `undefined` and does not wait.
- `then(ok, fail)` does not catch an error thrown in `ok`; a later `catch` does.
- Reject with an `Error` object, not a string.
- An **unhandled rejection** is logged by browsers and ends a Node process by default.

| Method | Fulfils | Rejects |
|---|---|---|
| `Promise.all` | All succeed; values in input order | On the first failure |
| `Promise.allSettled` | Always, with a report for each | Never |
| `Promise.race` | If the first to settle succeeds | If the first to settle fails |
| `Promise.any` | First success | All fail: `AggregateError` |

They do not cancel the other operations. `Promise.all([])` gives `[]`; `Promise.race([])` never settles. `Promise.withResolvers()` hands you `resolve` and `reject` and works in Node 22. `Promise.try(fn)` is not in Node 22; it arrived in Node 23, so use Node 24 LTS or later.

**Trap:** `try/catch` around `setTimeout(fn)` or `addEventListener(...)` cannot catch an error that `fn` throws later. Put the `try` inside the callback.

## 2.10 async and await

:::tip[In simple words]
`await` is a bookmark. The function puts the book down and continues at that line when the answer arrives.
:::

:::note[Technical definition]
An **async function** always returns a promise. `await` suspends **that function only** and resumes it in a microtask. A rejection is thrown at the `await` line.
:::

```js
const fail = () => Promise.reject(new Error("nope"));
async function noAwait() {
  try { return fail(); } catch { return "caught"; }
}
async function withAwait() {
  try { return await fail(); } catch { return "caught"; }
}
console.log(await noAwait().catch((e) => `escaped: ${e.message}`));
console.log(await withAwait());

const double = async (n) => n * 2;
const seen = [];
[1, 2].forEach(async (n) => seen.push(await double(n)));
console.log(seen.length, await Promise.all([1, 2].map(double)));
```

```text
escaped: nope
caught
0 [ 2, 4 ]
```

Without `await`, the function leaves `try` before the promise rejects. Catch errors where you can act, and keep the original with `new Error("...", { cause: error })`.

| Loop | Behaviour | Use |
|---|---|---|
| `for...of` with `await` | One by one; times add up | Order matters, rate limits |
| `Promise.all(list.map(fn))` | Together; about the longest time | Small independent lists |
| A few workers on one list | Limited number at once | Large lists |
| `forEach(async ...)` | Does not wait; an error becomes an unhandled rejection | Never |

**Trap:** Do not start two promises and await them one after the other. If the second fails early, its rejection is unhandled. Use `Promise.all`.

An **async generator** (`async function*`) gives values over time, and `for await...of` reads them. Streamed chat answers work like this: `res.body.getReader()` returns byte chunks. A chunk may end in the middle of a line, so buffer it.

## 2.11 fetch

:::tip[In simple words]
First the envelope arrives (status and headers). Reading the letter inside is a second wait.
:::

:::note[Technical definition]
`fetch` returns a promise that fulfils with a **Response** when the headers arrive. It rejects only when there is no usable response: network failure, CORS block, abort. A 404 or 500 **fulfils** with `ok === false`.
:::

```js
async function getJson(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.status === 204 ? null : res.json();   // 204 has no body
}
```

**Send JSON** with `method`, the header `Content-Type: application/json` and `body: JSON.stringify(data)`. For a file, pass `FormData` and do **not** set `Content-Type`; the browser adds the boundary.

**Cancel and time out.** `fetch` has no timeout option. Pass `signal` from an `AbortController`, or `AbortSignal.timeout(5000)`, or join several with `AbortSignal.any([...])`. By default an abort rejects with `AbortError` (or with the reason that you pass to `abort(reason)`), a timeout with `TimeoutError`. The server may still finish a write it already received.

**Old answers.** You search "re", then "react", and the answer for "re" arrives last. This is a **race condition**. Abort the previous request, or ignore its answer. Debouncing only reduces the number of requests. TanStack Query (chapter 7) keeps one cache entry per search.

**Retry** network errors, 429 and temporary 5xx answers, with growing waits and some randomness (**exponential backoff** with **jitter**). Retry a write only if it is idempotent.

**One refresh for many 401s.** Keep the running refresh promise in a module variable. The first caller starts it, the others await the same promise, and `finally` clears it. Then each request retries once. Your `ai-ops-copilot` client does this, but it passes no `signal`, so its requests cannot be cancelled.

## 2.12 CORS

:::tip[In simple words]
A page may send a letter to another website, but it may read the reply only if that website allows it.
:::

:::note[Technical definition]
An **origin** is scheme, host and port. The **same-origin policy** stops a page from reading responses of another origin. **CORS** headers let the server relax this. The **browser** enforces it, so curl and server code are not affected.
:::

`http://localhost:5173` and `http://localhost:8000` are different origins, and so is `127.0.0.1`. A request with JSON, an `Authorization` header, PUT, PATCH or DELETE first sends a **preflight** `OPTIONS` request.

Fix CORS on the server, or use a proxy. With cookies, the client sets `credentials: "include"`, and the server sends `Access-Control-Allow-Credentials: true` and the exact origin, not `*`.

**Trap:** `mode: "no-cors"` is not a fix; you cannot read the response. CORS is also not CSRF protection: a simple request still reaches the server.

## 2.13 this, call, apply and bind

:::tip[In simple words]
`this` is like the word "my". Its meaning depends on who is speaking now.
:::

:::note[Technical definition]
In a normal function `this` is set by **how the function is called**. An arrow function has no own `this` and takes it from the surrounding scope.
:::

| Priority | Call | `this` |
|---|---|---|
| 1 | `new Fn()` | The new object |
| 2 | `fn.call(x)`, `fn.apply(x)`, `fn.bind(x)()` | `x` |
| 3 | `obj.fn()` | `obj` |
| 4 | `fn()` | `undefined` in strict mode, else the global object |

```js
const user = {
  name: "Asha",
  hi() { return this?.name; },
  later() { return [1].map(() => this.name); },
  arrow: () => this?.name,
};
const hi = user.hi;
console.log(user.hi(), hi(), user.later(), user.arrow());
console.log(hi.call({ name: "Ravi" }), hi.bind(user)());
```

```text
Asha undefined [ 'Asha' ] undefined
Ravi Asha
```

A method loses `this` when you pass it as a callback. Fix it with `() => user.hi()` or `user.hi.bind(user)`. An object literal is not a scope, so never write its methods as arrows. In a DOM listener, a normal function gets `this` equal to `currentTarget`.

- **`call`** runs now, with arguments separated by **c**ommas. **`apply`** runs now, with an **a**rray. Both allow method borrowing.
- **`bind`** returns a **new function** with `this` and maybe some arguments fixed (**partial application**). Binding again does not change `this`. Save the bound function if you want to remove the listener later.

## 2.14 new and prototypes

:::tip[In simple words]
If you do not know an answer, you ask your parent, who asks theirs, until someone knows or nobody is left.
:::

:::note[Technical definition]
Every object has a hidden link, `[[Prototype]]`, to another object or `null`. A property that is missing on the object is looked up along this **prototype chain**. This is **prototypal inheritance**.
:::

`new F()` does four things: create an object, link it to `F.prototype`, run `F` with `this` set to the object, and return it, unless `F` returns another object. Calling a constructor function without `new` leaks globals in sloppy mode and throws in strict mode if it uses `this`.

```js
function User(name) { this.name = name; }
User.prototype.hi = function () { return `hi ${this.name}`; };
const a = new User("Asha"), b = new User("Ravi");
console.log(a.hi(), a.hi === b.hi, Object.hasOwn(a, "hi"), "hi" in a);

const base = { colour: "red" };
const child = Object.create(base);
child.colour = "blue";
console.log(child.colour, base.colour);
console.log(Object.getPrototypeOf(Object.prototype));
```

```text
hi Asha true false true
blue red
null
```

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 2.14 new and prototypes" style="--w:712px"><svg id="de66b00206dd8" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 711.828125px;" viewBox="0 0 711.828125 67" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#de66b00206dd8{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#de66b00206dd8 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#de66b00206dd8 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#de66b00206dd8 .error-icon{fill:var(--d-fill-3);}#de66b00206dd8 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#de66b00206dd8 .edge-thickness-normal{stroke-width:1px;}#de66b00206dd8 .edge-thickness-thick{stroke-width:3.5px;}#de66b00206dd8 .edge-pattern-solid{stroke-dasharray:0;}#de66b00206dd8 .edge-thickness-invisible{stroke-width:0;fill:none;}#de66b00206dd8 .edge-pattern-dashed{stroke-dasharray:3;}#de66b00206dd8 .edge-pattern-dotted{stroke-dasharray:2;}#de66b00206dd8 .marker{fill:var(--d-line);stroke:var(--d-line);}#de66b00206dd8 .marker.cross{stroke:var(--d-line);}#de66b00206dd8 svg{font-family:Inter Variable;font-size:14px;}#de66b00206dd8 p{margin:0;}#de66b00206dd8 .label{font-family:Inter Variable;color:var(--d-text);}#de66b00206dd8 .cluster-label text{fill:var(--d-text);}#de66b00206dd8 .cluster-label span{color:var(--d-text);}#de66b00206dd8 .cluster-label span p{background-color:transparent;}#de66b00206dd8 .label text,#de66b00206dd8 span{fill:var(--d-text);color:var(--d-text);}#de66b00206dd8 .node rect,#de66b00206dd8 .node circle,#de66b00206dd8 .node ellipse,#de66b00206dd8 .node polygon,#de66b00206dd8 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#de66b00206dd8 .rough-node .label text,#de66b00206dd8 .node .label text,#de66b00206dd8 .image-shape .label,#de66b00206dd8 .icon-shape .label{text-anchor:middle;}#de66b00206dd8 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#de66b00206dd8 .rough-node .label,#de66b00206dd8 .node .label,#de66b00206dd8 .image-shape .label,#de66b00206dd8 .icon-shape .label{text-align:center;}#de66b00206dd8 .node.clickable{cursor:pointer;}#de66b00206dd8 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#de66b00206dd8 .arrowheadPath{fill:#0b0b0b;}#de66b00206dd8 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#de66b00206dd8 .flowchart-link{stroke:var(--d-line);fill:none;}#de66b00206dd8 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#de66b00206dd8 .edgeLabel p{background-color:var(--d-fill-3);}#de66b00206dd8 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#de66b00206dd8 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#de66b00206dd8 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#de66b00206dd8 .cluster text{fill:var(--d-text);}#de66b00206dd8 .cluster span{color:var(--d-text);}#de66b00206dd8 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#de66b00206dd8 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#de66b00206dd8 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#de66b00206dd8 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#de66b00206dd8 rect.text{fill:none;stroke-width:0;}#de66b00206dd8 .icon-shape,#de66b00206dd8 .image-shape{background-color:var(--d-fill-3);text-align:center;}#de66b00206dd8 .icon-shape p,#de66b00206dd8 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#de66b00206dd8 .icon-shape .label rect,#de66b00206dd8 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#de66b00206dd8 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#de66b00206dd8 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#de66b00206dd8 .node .neo-node{stroke:var(--d-border);}#de66b00206dd8 [data-look="neo"].node rect,#de66b00206dd8 [data-look="neo"].cluster rect,#de66b00206dd8 [data-look="neo"].node polygon{stroke:url(#de66b00206dd8-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de66b00206dd8 [data-look="neo"].swimlane.cluster rect{filter:none;}#de66b00206dd8 [data-look="neo"].node path{stroke:url(#de66b00206dd8-gradient);stroke-width:1px;}#de66b00206dd8 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de66b00206dd8 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#de66b00206dd8 [data-look="neo"].node circle{stroke:url(#de66b00206dd8-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de66b00206dd8 [data-look="neo"].node circle .state-start{fill:#000000;}#de66b00206dd8 [data-look="neo"].icon-shape .icon{fill:url(#de66b00206dd8-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de66b00206dd8 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#de66b00206dd8-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de66b00206dd8 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="de66b00206dd8_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="de66b00206dd8_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="de66b00206dd8_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="de66b00206dd8_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="de66b00206dd8_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="de66b00206dd8_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="de66b00206dd8_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="de66b00206dd8_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="de66b00206dd8_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="de66b00206dd8_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="de66b00206dd8_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="de66b00206dd8_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M120.391,33.5L124.557,33.5C128.724,33.5,137.057,33.5,144.724,33.5C152.391,33.5,159.391,33.5,162.891,33.5L166.391,33.5" id="de66b00206dd8-L_A_P_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_P_0" data-points="W3sieCI6MTIwLjM5MDYyNSwieSI6MzMuNX0seyJ4IjoxNDUuMzkwNjI1LCJ5IjozMy41fSx7IngiOjE3MC4zOTA2MjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#de66b00206dd8_flowchart-v2-pointEnd)"></path><path d="M348.734,33.5L352.901,33.5C357.068,33.5,365.401,33.5,373.068,33.5C380.734,33.5,387.734,33.5,391.234,33.5L394.734,33.5" id="de66b00206dd8-L_P_O_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_P_O_0" data-points="W3sieCI6MzQ4LjczNDM3NSwieSI6MzMuNX0seyJ4IjozNzMuNzM0Mzc1LCJ5IjozMy41fSx7IngiOjM5OC43MzQzNzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#de66b00206dd8_flowchart-v2-pointEnd)"></path><path d="M570.484,33.5L574.651,33.5C578.818,33.5,587.151,33.5,594.818,33.5C602.484,33.5,609.484,33.5,612.984,33.5L616.484,33.5" id="de66b00206dd8-L_O_N_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_O_N_0" data-points="W3sieCI6NTcwLjQ4NDM3NSwieSI6MzMuNX0seyJ4Ijo1OTUuNDg0Mzc1LCJ5IjozMy41fSx7IngiOjYyMC40ODQzNzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#de66b00206dd8_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_P_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_P_O_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_O_N_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="de66b00206dd8-flowchart-A-0" data-look="classic" transform="translate(64.1953125, 33.5)"><rect class="basic label-container" style="" x="-56.1953125" y="-25.5" width="112.390625" height="51"></rect><g class="label" style="" transform="translate(-26.1953125, -10.5)"><rect></rect><foreignObject width="52.390625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>a: name</p></span></div></foreignObject></g></g><g class="node default" id="de66b00206dd8-flowchart-P-1" data-look="classic" transform="translate(259.5625, 33.5)"><rect class="basic label-container" style="" x="-89.171875" y="-25.5" width="178.34375" height="51"></rect><g class="label" style="" transform="translate(-59.171875, -10.5)"><rect></rect><foreignObject width="118.34375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>User.prototype: hi</p></span></div></foreignObject></g></g><g class="node default" id="de66b00206dd8-flowchart-O-2" data-look="classic" transform="translate(484.609375, 33.5)"><rect class="basic label-container" style="" x="-85.875" y="-25.5" width="171.75" height="51"></rect><g class="label" style="" transform="translate(-55.875, -10.5)"><rect></rect><foreignObject width="111.75" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Object.prototype</p></span></div></foreignObject></g></g><g class="node default" id="de66b00206dd8-flowchart-N-3" data-look="classic" transform="translate(662.15625, 33.5)"><rect class="basic label-container" style="" x="-41.671875" y="-25.5" width="83.34375" height="51"></rect><g class="label" style="" transform="translate(-11.671875, -10.5)"><rect></rect><foreignObject width="23.34375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>null</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="de66b00206dd8-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="de66b00206dd8-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="de66b00206dd8-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

Data lives on each instance; methods live once on the prototype. Reading climbs the chain, but writing normally creates an own property that **shadows** the inherited one (an inherited setter or read-only property is the exception). `F.prototype` is a property of the constructor function; `[[Prototype]]` is the link on every object, read with `Object.getPrototypeOf`. `__proto__` is the legacy way.

Functions are objects too, so they can have properties. `Object.setPrototypeOf` works but is slow; prefer `Object.create` or classes. Do not extend built-in prototypes: every object that inherits from it sees the change. When attackers do it through unsafe merging of JSON, it is named **prototype pollution**; block the keys `__proto__`, `constructor` and `prototype`.

## 2.15 Classes

:::tip[In simple words]
A tidier way to write the constructor and its shared methods in one place.
:::

:::note[Technical definition]
A **class** is syntax over constructor functions and prototypes, with stricter rules: always strict mode, `new` is required, methods are not enumerable, and the name is in the TDZ before its line.
:::

```js
class Account {
  static count = 0;                 // on the class, not on instances
  #balance = 0;                     // private, enforced by the engine
  constructor(owner) { this.owner = owner; Account.count++; }
  deposit(n) { this.#balance += n; return this; }
  get balance() { return this.#balance; }
  label() { return `${this.owner}: ${this.#balance}`; }
}
class Savings extends Account {
  constructor(owner, rate) { super(owner); this.rate = rate; }
  label() { return `${super.label()} at ${this.rate}%`; }
}
const s = new Savings("Asha", 5).deposit(100).deposit(50);
console.log(s.label(), s.balance, Account.count, s.count);
console.log(s instanceof Account, JSON.stringify(s));
```

```text
Asha: 150 at 5% 150 1 undefined
true {"owner":"Asha","rate":5}
```

| Feature | Remember |
|---|---|
| `super(...)` | Must run before `this` in a derived constructor |
| `#x` or `_x` | Real privacy or only a habit; TypeScript `private` disappears after the build |
| Getter, setter | A setter that assigns to its own name calls itself for ever |
| Arrow field `inc = () => ...` | Keeps `this`, but one function per instance |
| `static` | Inherited by subclasses; not reachable from an instance |
| `instanceof` | Is `B.prototype` in the chain? |

**The four pillars:** **abstraction** hides steps, **encapsulation** protects data (`#`, closures), **inheritance** reuses behaviour (`extends`), **polymorphism** lets different objects answer the same call. Prefer **composition** (an object holds parts) and use `extends` only for a real "is a", such as `class ApiError extends Error`.

A subclass cannot read the `#` fields of its parent; it must use the parent's methods.

## 2.16 Property descriptors and freezing

:::tip[In simple words]
Every property has switches: may it be changed, listed, removed?
:::

:::note[Technical definition]
A **property descriptor** holds `value`, `writable`, `enumerable` and `configurable`, or `get` and `set` in place of the first two.
:::

A normal assignment sets all switches to true. `Object.defineProperty` on a new key sets the missing ones to false. `Math.PI` is not writable, so nobody can change it. `Object.keys`, JSON and spread skip non-enumerable properties.

| Lock | Add | Delete | Change |
|---|---|---|---|
| `preventExtensions` | No | Yes | Yes |
| `seal` | No | No | Yes |
| `freeze` | No | No | No |

All three are **shallow**. In strict mode a forbidden change throws `TypeError`; in sloppy mode it is ignored.

## 2.17 Six small projects

| Project | Lesson |
|---|---|
| Colour changer | One delegated listener and `data-color` instead of four `if` blocks |
| BMI calculator | Read values inside `submit`; `Number`, not `parseInt`, which drops decimals |
| Digital clock | Draw once at the start, then every second |
| Guess the number | Keep state (`secret`, `tries`, `over`); check the answer before the limit |
| Keyboard viewer | `key` for meaning, `code` for position |
| Random background | Save the interval ID; ignore a second Start, or Stop cannot stop the first |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [JavaScript](https://github.com/hiteshchoudhary/js-hindi-youtube) by Hitesh Choudhary, [TypeScript](https://github.com/hiteshchoudhary/typescript-youtube-22) by Hitesh Choudhary, and [React](https://github.com/hiteshchoudhary/chai-aur-react) by Hitesh Choudhary, with corrections and additions.

</div>
