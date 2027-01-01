---
title: "LLD Interview Problems interview questions"
description: "LLD Interview Problems interview questions: 30 machine coding problems, from a parking lot to a rate limiter."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:15}"}]
---

<nav class="doc-tabs" aria-label="LLD Interview Problems documents" data-pagefind-ignore><a href="/lld-problems/handbook/">Handbook</a><a href="/lld-problems/interview/" aria-current="true">Interview</a><a href="/lld-problems/visual/">Visual guide</a><a href="/lld-problems/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.11</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/LLD_Interview_Problems_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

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

### For a low level design question

1. **Ask**: who uses it, the 4 to 6 main actions, and what is out of scope.
2. **Name the entities** and give each one a single job.
3. **Relations**: who owns whom, and what is an interface.
4. **Draw** a small class diagram and walk one main flow through it.
5. **Pick patterns only where something varies**, and say what varies.
6. **Code** the one or two methods that matter.
7. **Break it**: two users at the same moment, bad input, one new requirement.

### Be honest about experience

**Say:** I have built this as a practice project, not in production. This is what I would check before real users depend on it.

## Pattern-first problems

### 1. Design a "Notify me when back in stock" button. How do you make sure nobody is missed or told twice?

*Depth 3*

**Say:** The product keeps a waiting list, and that is Observer. How we reach the person, email or SMS, is a strategy. When stock goes from zero to more than zero, I take the whole list, put one alert per user into an outbox and clear the list, all in one step under a lock. A worker sends later, outside the lock, and removes an alert only after it was sent. So a slow gateway does not freeze the product, and a failed send is tried again. If somebody presses the button twice, the answer is still "you are on the list".

**If they go deeper:** With a database, the stock change and the outbox rows are one transaction. The worker can crash after sending, so delivery is at least once. That is why every alert has an ID and the sender skips IDs it knows.

### 2. Ten million people wait for one phone. What breaks in your notify-me design?

*Depth 3*

**Say:** The list in memory breaks first. I move subscriptions to a table indexed by product, read them in pages, and give each page to a queue with many workers. The second problem is business: ten million messages for a few hundred phones make people angry. So I alert in groups, in the order they joined. And I store the channel type, not the object, so if a user changed from SMS to email, the new choice is used.

### 3. For a pizza bill, why Decorator and not a list of toppings?

*Depth 3*

**Say:** Honestly, if a topping is only a name and a price, I would use a list. It is simpler, and removing a topping is easy. Subclasses are the wrong answer: eight toppings already give 256 combinations. Decorator is worth it when an extra changes behaviour, for example a premium crust that adds twenty percent to everything under it. Then each wrapper asks the inner pizza for its cost and changes the result.

**If they go deeper:** With percentage wrappers the order matters. Crust and then cheese gives 420 rupees, cheese and then crust gives 432. So I would fix the order in the code that builds the pizza. "Buy one, get one" is not a wrapper at all: it needs the whole order, so it goes to the discount strategy.

### 4. How do you handle money and rounding in a billing system?

*Depth 2*

**Say:** Never a float or a double, because 0.1 has no exact binary form. I store whole paise as integers, or use a decimal type. Then I agree on two rules: tax after discount, and where we round. Rounding tax on each line or once on the total can differ by a paisa, so I pick one rule and use it everywhere. The finished bill is stored under the order ID, so a reprint returns the same bill and not a new number.

### 5. In a logging system, the queue is full. What do you do?

*Depth 3*

**Say:** First, the queue must have a limit, because an endless queue only turns a slow disk into an out-of-memory crash. When it is full there are two choices. Waiting loses nothing but slows the application. Dropping keeps the application fast but loses logs. I would mix them: drop the levels below error, count what I dropped, and let errors wait. I would tell the interviewer that this is a product decision.

**If they go deeper:** On shutdown I refuse new records, let the worker empty the queue and then join it. This is still not durable. If the process dies, the queue is gone, so a real agent writes to a local file first.

### 6. Why do you use a chain for the steps but observers for the destinations?

*Depth 3*

**Say:** Because they answer different questions. A cleaning step may stop the record: invalid, or already seen. Order matters there, so it is a chain, and each step is small and easy to test. Destinations do not stop each other. The same error should go to the file, to search and to the alert, so the logger tells all of them. I catch errors per destination, so one full disk does not hide the record from the others.

**Trap:** Alerting before removing duplicates. A client that repeats its upload then raises a false alarm. And the repeat should be answered with "duplicate, we have it", not with an error.

### 7. Why do logging systems keep data in three storage tiers?

*Depth 2*

**Say:** Cost. A search index is fast but expensive, and most searches are about the last few days. So recent logs, for example fourteen days, stay in the search index. Up to forty-five days are in a cheaper log database. Older logs are in archive storage, which is slow but almost free. The search looks at the age and picks the tier.

### 8. What is the Interpreter pattern, and when would you use it?

*Depth 3*

**Say:** It is for a small language. Every grammar rule becomes a class with an interpret method. Numbers and variables are the leaves, called terminals. Operators like plus, greater and AND are non-terminals and hold child expressions. A parser builds the tree once, and then I run it for each order with different values. I would use it for discount rules or search filters that business people change often. For a big language I would take a parser generator or an existing library.

**If they go deeper:** The tree is a Composite. If I need more operations on it, like a type check, I add a Visitor. A new operator is one new class, but the parser also needs a small change.

### 9. Users can type their own pricing rules. How do you keep that safe?

*Depth 3*

**Say:** Never with eval, because that runs any code. I parse the text with my own small grammar and allow only known variable names. I limit the length and the bracket depth, so nobody can send a huge nested rule. All of this happens when the rule is saved, so a typo is an error for the person who writes it and not for a customer at checkout. Then I replace the old tree in one step. The tree does not change while it runs, so many threads can share it.

## Machines and controllers

### 10. Design a parking lot. Two cars arrive at two gates and one spot is free. What happens?

*Depth 3*

**Say:** The lot has spots, tickets and a fee strategy. The important method is enter. Finding a free spot and marking it as taken happen in one step under one lock, so the second gate already sees it as taken and says "full". I keep the free spots of each type in a heap ordered by distance, so I get the nearest one quickly. If the same plate asks again, it gets the same ticket and not a second spot.

**If they go deeper:** A thread-safe map alone does not help, because it protects one call and not "look, then take". On several servers I would do it in the database, with a conditional update on the spot row. After a restart I rebuild the free spots from the open tickets.

### 11. In the parking lot, when exactly do you free the spot, and what if the driver pays and then stays?

*Depth 3*

**Say:** Only after payment, when the car leaves. First I quote the fee, then the driver pays, then the exit checks that nothing is due. The payment has an ID, so the same message twice counts once. After paying, the driver has some minutes to reach the exit. If they are too slow, I calculate the whole fee again and ask only for the difference. For example, 90 rupees paid, 120 needed now, so 30 are due.

**Trap:** Opening the barrier for a repeated exit call. That could be a second car with a used ticket.

### 12. Which scheduling rule does your elevator use, and why?

*Depth 3*

**Say:** LOOK. The car goes in one direction, serves the calls on its way, and turns when there is no call further on. Nearest first sounds clever, but new calls close to the car can win for ever and a far floor starves. I tested that: with two busy low floors, nearest first had not served floor nine after 500 ticks, and LOOK served it at tick nine. SCAN is similar to LOOK, but it always goes to the end of the building.

**If they go deeper:** Car calls and hall calls are separate. A car call is served in both directions. An "up" hall call is served when the car goes up, or when it turns there. To test it, I drive the ticks from the test and compare the order of stops, with no sleeping.

### 13. How does your controller choose which elevator answers a call?

*Depth 2*

**Say:** That is a strategy that gives each car a cost. A free car, or a car that already comes my way in my direction, costs the distance. Any other car gets a big penalty. The lowest cost wins. Before that, I check if some car already has this call, so pressing a lit button does not send a second car. One lock in the controller is enough, because there are few cars and a step is very short.

### 14. The ATM debits the account and then the dispenser jams. What do you do?

*Depth 4*

**Say:** The order is: plan the notes, debit, then dispense, and I write each step to a journal first. If the dispenser says that no note went out, I send a reversal to the bank with the same transaction ID. The bank applies it only once, so I can repeat it until I get an answer. If the bank did not answer the debit at all, I do not know the result, so I pay nothing and also send the reversal. I debit first because a debit can be reversed, but notes in the user's hand cannot.

**If they go deeper:** The difficult case is a power cut while dispensing. The journal says "dispensing", but maybe the user has the money. I do not reverse automatically. The transaction is marked, staff count the notes, and then it is settled.

### 15. Why the State pattern for an ATM, and where does the balance check live?

*Depth 3*

**Say:** The allowed actions depend on the state: with no card, withdraw makes no sense. With an enum, every method gets a switch over all states. With state classes, each state has its own behaviour, and the default answer is "rejected". The balance check is not in the ATM at all. It is in the bank, in one step with the debit, because many machines use the same account. If the ATM checks first and debits later, two machines can both pass the check.

**Trap:** Making the ATM a singleton. There are many machines, and tests need several too.

### 16. Design a traffic light controller. How do you guarantee that two roads are never green?

*Depth 3*

**Say:** I do not give every lamp its own state. The junction has one stage, green, yellow or all-red, and one active road. The colour of every road is calculated from these two: the active road shows the stage colour, all others are red. So two greens cannot exist in the data. After yellow there is a short all-red, which lets late cars leave the junction. In real hardware there is also an independent monitor that cuts the signals if it sees a conflict.

**If they go deeper:** For tests I call tick myself, so there is no waiting. In production one thread calls tick once per second with a monotonic clock.

### 17. An ambulance needs a green light. How do you handle it, and what can go wrong?

*Depth 3*

**Say:** The request goes into a queue, once per road, even if four sensors report it. If another road is green, I end that green early, but yellow and all-red still run. Then the ambulance road gets green and keeps it until the request is cleared. Two things can go wrong. A broken sensor could hold the road for ever, so there is a maximum time, and after it I ignore that sensor until it clears. And after the ambulance I continue the normal cycle where it stopped. Otherwise one road can lose its turn again and again.

## Booking and reservation

### 18. Two users press "book" on the same cinema seat at the same moment. How does your code stop a double booking?

*Depth 3*

**Say:** The danger is check, then act: both threads read "free", then both write. So the check and the change happen under one lock, and I use one lock per show, so other shows do not wait. For several seats I check all of them before I change any. The winner gets a hold for ten minutes, and the other user gets a clean "not available". Payment comes after that, without the lock. In memory this protects one process. With several servers I would let the database decide, with a conditional update or a unique constraint on show and seat.

**If they go deeper:** Optimistic locking fits when conflicts are rare; the loser gets zero rows changed and retries. Pessimistic row locks fit when many people fight for the same seats, but only in a short transaction, never while the user pays. If I lock single seats, I always lock them in the same order, or two bookings can deadlock.

### 19. The payment call times out during confirm. What do you do with the seats?

*Depth 3*

**Say:** A timeout does not mean the payment failed. The money may be gone and only the reply was lost. So I mark the hold as unknown and I keep the seats. Then I ask again with the same idempotency key, which is the hold ID and is unique in the whole system, so the provider cannot charge twice. When I know the result, I confirm or release. The hold was saved as "paying" before the call, so after a crash a background job can find it and finish it.

**Trap:** Setting the hold back to active. It can expire, and the seat is sold to somebody else while the first user has already paid.

### 20. Why does a car in your rental design have no isAvailable flag?

*Depth 2*

**Say:** Because availability depends on the dates. A car can be free this week and taken next week, and one flag cannot say that. I keep reservations with a start day and an end day, where the end day is not included. Two ranges overlap when each one starts before the other ends. In the book method I test this and insert the reservation under one lock. Search uses the same test, but it is only a hint, because somebody can book a second later.

**If they go deeper:** If customers book a category instead of a car, I compare the reservations per day with the number of cars in that category, and I choose the plate at pickup.

### 21. Two riders request a cab at the same spot. How do you avoid giving both the same driver?

*Depth 3*

**Say:** I claim the driver before I send the offer. Claiming means checking and setting the busy flag in one atomic step, for example compare-and-set. The rider who loses the claim moves on to the next driver. If the driver declines or does not answer in ten seconds, I release the claim. I ask at most five drivers, because the whole match should end within a minute. While the driver thinks, I hold no lock on the service.

**If they go deeper:** The rider can cancel during the offer. So when the driver accepts, I check again that the ride is still matching. Across several servers the claim needs an expiry, because the server that made it can die.

### 22. Why does the ride app book with a quote ID and not with the fare?

*Depth 2*

**Say:** The server must charge what it showed, and a client could send any number. So the server saves the quote with fare and surge, and the client sends only its ID. A later surge does not change this ride. It also makes a double tap harmless, because one quote gives one ride. At the end I store the actual fare beside the estimate, so I can explain a difference or work out a refund. The fare rules are a strategy, and surge is a separate class, because both change often.

### 23. A hotel guest pays, but the message arrives after the five-minute hold ended. What happens?

*Depth 3*

**Say:** I handle it in three steps, under one lock. First, if I have already seen this payment ID, I return the earlier result, because providers send messages more than once. Second, I check who holds those nights now. If nobody took them, I give them to this guest and confirm. If somebody else holds even one night, I save a refund, and a worker sends it. The refund is saved before it is sent, so a crash cannot lose it.

**Trap:** Answering "failed" to a repeated message for a booking that is already confirmed.

### 24. How would you store room availability in the classes, and what changes for a real hotel?

*Depth 2*

**Say:** Simplest is one entry per room and night. The checkout day is not a night, so another guest can arrive that day. It is easy to check and works as a unique constraint, but a hotel with 300 rooms has about 110,000 rows a year. Date ranges need fewer rows, but I must test overlaps and split ranges. Real hotels usually sell a room type. Then I count bookings per type and night, and give the room number at check-in. Prices can differ per date, so I add them up night by night and fix the amount at the hold.

### 25. How do you book two connecting flights so that the passenger gets both seats or none?

*Depth 4*

**Say:** Each dated flight has its own seat map and its own lock. For a trip I need both locks at once. I check every seat on both legs, and only then mark them. The danger is a deadlock: one request locks flight two then three, and another locks three then two. So I always lock in the order of the flight ID. If the two flights live in different systems, there is no common lock. Then I hold the first leg, try the second, and release the first if that fails.

**If they go deeper:** The seat map belongs to the flight on one date, not to the flight number. The fare is fixed at the hold, even if the demand price rises later. A cancel returns 80 or 50 percent, depending on the time, and a repeated cancel returns the same amount.

## Management systems

### 26. Design a library management system. Which classes do you start with?

*Depth 4*

**Say:** I separate the title from the copy. The title has the ISBN and the author. A copy is one physical book with a barcode and a state: available, loaned or on hold. A loan connects a copy, a member and a due day. A member reserves a title but borrows a copy, so each title has a waiting queue. A library class is the single entry point for all rules, and the fine rule is a strategy, because it changes for students or staff. Finding a free copy and marking it loaned happen under one lock, so the last copy goes to one person.

**If they go deeper:** A returned copy is held three days for the first person in the queue, then it goes to the next one. I also block members with an overdue book, not only with an unpaid fine, because the fine is created only on return. For the daily overdue list, I query open loans with a due date before today, with an index on that date.

**Trap:** A quantity counter on the book. It cannot tell you who has which copy.

### 27. How do you test whether two meetings overlap?

*Depth 2*

**Say:** I store times as half-open intervals: the start is included, the end is not. Then two meetings overlap when each one starts before the other ends. That is one line: a start less than b end, and b start less than a end. It covers partial overlap, one inside the other, and equal times. A meeting that ends at ten and one that starts at ten do not clash.

**Trap:** Checking only whether the new start or end is inside the old meeting. A long meeting around a short one passes that check.

### 28. Two people book the last meeting room at the same moment. What happens?

*Depth 3*

**Say:** The check and the insert must be one step. In memory, one lock covers the room and all attendees, so the second request sees the first meeting and is refused. In PostgreSQL, I would add an exclusion constraint on room and time range, so the database refuses an overlap even if my code has a bug. Each request also has an ID. If the client retries, it gets the same meeting back. Without that, the retry would say "Asha is busy", because of the meeting that it just booked.

**If they go deeper:** To check quickly, I keep the slots of a room sorted by start and look only at the one before and the one after. Notifications go into a queue under the lock and are sent outside it, in order.

### 29. How do you find a free slot for five people?

*Depth 2*

**Say:** I collect the busy intervals of all five and sort them by start. Then I move a cursor from the beginning of the window. If the gap before the next interval is long enough, I return the cursor. If not, I move the cursor to the end of that interval, but never backwards, because a long meeting can contain a short one. Sorting dominates, so it is n log n. The result is only a suggestion; booking must check again.

### 30. How do you store a meeting that repeats every week for ever?

*Depth 3*

**Say:** I store the rule, not the occurrences: first start, length, and repeat every seven days. When someone opens a week, I compute the occurrences for that window. If one occurrence is moved or cancelled, I save an exception under its original start time, because that key stays the same if it moves again. When I build the agenda, I look up exceptions by their new time too, or I would miss a meeting that was moved into this week.

**If they go deeper:** I keep the time zone name with the event and expand in that zone. Adding seven days in UTC shifts a New York meeting by one hour when the clocks change.

### 31. Two people edit the same calendar event. How do you prevent a lost update?

*Depth 2*

**Say:** With optimistic locking. The event has a version number. The edit sends the version it read, and the update succeeds only if that version is still current; then it goes up by one. The second person gets a conflict and reloads. I prefer this to a lock, because people keep an edit screen open for minutes and conflicts are rare. Every type of edit must check the version, also moving one occurrence.

### 32. A student paid for a course but cannot open it. How do you design against that?

*Depth 3*

**Say:** Payment and access are two writes, and a crash can happen in between. So in one transaction I save the payment and an outbox row. A separate relay reads the outbox and grants access, and it retries until it works. It may deliver twice, so granting access is written so that a repeat changes nothing. If the payment gateway does not answer, I keep the purchase as pending and ask again with the same key. I never tell the student "failed" when I do not know.

**If they go deeper:** Access is checked before I return the video link, and the link is signed and expires soon. Ten clicks at once create one charge, because the first click claims the purchase under a lock.

**Trap:** Holding the lock during the payment call. One slow gateway call then blocks every student.

### 33. In a restaurant system, why does each item have a state and not the whole order?

*Depth 3*

**Say:** Because items move separately. The soup is on the table while the main course still cooks. An item goes from placed to preparing, ready and served, and it can be cancelled only while it is placed. The cook and the waiter change that state under the same lock, so a dish cannot be cancelled and started at once. When the cancel succeeds, the portion goes back to stock exactly once. The bill waits until every item is served or cancelled.

**If they go deeper:** Extra charges and discounts are strategies, so a festival discount is one new class. Money is an integer in the smallest unit. The payment sends the amount that the guest saw, and I compare it with the current total.

## Social, content and live data

### 34. Design the backend of a live cricket score app. How do you store the score?

*Depth 4*

**Say:** I do not store the score as the truth. I store the balls. Each ball has an ID, a type such as run, wide or wicket, and the runs. One replay function computes runs, wickets, overs and each batter from that list. So a correction is easy: I replace one ball, even from three overs ago, and replay, and the strike of all later balls is right again. The match has a small state machine and a list of observers, such as scoreboard and commentary. A text message alert is one more observer.

**If they go deeper:** After each ball I build a new score object that never changes, and swap one reference. So millions of reads need no lock on the match. Each score has a version number, and displays ignore older versions, because messages can overtake each other.

**Trap:** Sending "plus four" to the displays. One lost message makes the screen wrong for the rest of the match.

### 35. Design Truecaller. Which data structures do you use?

*Depth 3*

**Say:** There are two questions, so two structures. "Who is this number?" is a hash map from number to record. "Which names start with r a?" is a trie, because a scan over all names on each key press is too slow. Spam reports are a set of people, so ten reports from one person count once. For a call, I run a short chain of rules: first my own block list, then the spam limit. The first rule that has an opinion wins.

**If they go deeper:** All name changes go through one method, which updates the record and the trie under the same lock. To make search faster, I keep the best few results in each trie node.

### 36. What is the privacy problem in a caller directory, and what do you do?

*Depth 3*

**Say:** The people in an uploaded contact list never agreed to it. So I show a crowd name only when several different people saved the same one. Otherwise, one person's private nickname becomes public. I never show who saved or reported a number, and I store that person as a keyed hash. Anyone can unlist their number, and later uploads do not bring the name back. I also limit searches, so nobody can copy the directory.

**Trap:** A plain hash of a phone number. There are so few phone numbers that an attacker can hash them all.

### 37. Design an online voting system. How do you keep it secret and still allow only one vote?

*Depth 4*

**Say:** I treat secrecy, one vote per person and the count as three requirements. For one vote, the check "has this person voted" and the mark are one atomic step, or a unique key in the database. For secrecy, I keep two records: the list says who voted, the box says what was voted, with a random receipt and no voter ID. For the count, the number of ballots must equal the number of voters, results are sealed until close, and the counting rule is a strategy chosen before the election.

**If they go deeper:** I would say honestly what this does not solve. An administrator with the database log could match the two writes. A hacked phone could change the vote. The receipt shows that a ballot is in the box, not that it holds my choice. Real elections need cryptography, audits and secure devices.

### 38. The voter's app gets a timeout after sending the vote. What now?

*Depth 3*

**Say:** Normally I would save the first answer under an idempotency key and return it again. Here that would store which voter got which receipt, and secrecy is lost. So the app creates the random receipt itself, before it sends the vote. If the answer is lost and it tries again, the server only says "a vote is recorded". Then the voter checks after close that the receipt is in the public list.

**Trap:** Answering "error, already voted". A correct retry then looks like fraud to the voter.

### 39. How do you compute "2nd degree connection", and how do you handle two people who invite each other at once?

*Depth 3*

**Say:** Members are nodes and connections are edges, so the degree is the shortest path. I run a breadth first search and stop at three levels, because the number of people grows very fast. For the crossing invitations, check and insert are under one lock. The second request finds the first one still pending and accepts it. So there is one connection and no open request. In a database, I store the pair once, smaller ID first, with a unique key.

**If they go deeper:** For search by skill, I run one breadth first search for the viewer and look up all hits in it. And I split the system into connection, feed and job services, so no class does everything.

### 40. How do you build votes so that a user counts only once?

*Depth 2*

**Say:** I store who voted what, one row per user and item, and the score is only a cached sum. The client sends the state it wants, for example "up", not "toggle", so a repeat changes nothing. If the vote changes from up to down, the score moves by two. The update of the vote, the score and the author's karma is one transaction. If clicks can arrive late, each click has a sequence number, and older ones are ignored.

### 41. A moderator removes a comment that has twenty replies. What happens in your model?

*Depth 2*

**Say:** I hide it, I do not delete it. The item stays in the tree with a removed flag, and the screen shows "removed" in place of the text, so the replies keep their parent. The permission check is in the service, not only in the user interface. It finds the community from the comment itself, so a moderator of another community cannot remove it. The author may also remove their own comment.

### 42. How would you sort a large community by "hot" without sorting all posts on each read?

*Depth 3*

**Say:** The simple formula is score times ten minus age in hours. The current time is the same for all posts, so I can use score times ten plus the creation hour. The order is the same, but the key changes only when somebody votes. I keep the posts in a sorted set per community and update one entry per vote. Reading the first page is then cheap. The formula is a strategy, so "new" and "top" are other keys.

## Commerce and trading

### 43. Four phones are left and twenty people check out at once. How do you avoid overselling?

*Depth 3*

**Say:** The inventory class is the only one that changes stock. Its reserve method checks all lines of the order and subtracts them in one step, under one lock. So exactly four buyers get a reservation, and the others get "out of stock" before anyone is charged. The stock goes down only once, at the reservation. If the payment fails, I release it. The reservation belongs to the order ID, so a second release adds nothing. In a database the same idea is a conditional update: subtract where the quantity is still enough.

**Trap:** A lock key that contains the user ID. Every buyer then has a different lock, and nobody waits.

### 44. Why does the cart have no price, and why does the order have one?

*Depth 2*

**Say:** The cart is only a wish. The product can cost less or more next week, so I calculate the total from the catalog each time I show it. The order is a record of what we agreed, so it keeps the price that was paid, also per line. Then a later price change does not touch old orders, and I can refund one line exactly. I also do not reserve stock in the cart, because many carts are never bought.

### 45. The user taps Pay twice, or the reply is lost and the app sends the request again. What happens?

*Depth 3*

**Say:** The app creates an idempotency key for each checkout. I store the order under user and key, in the same locked step in which I check for it. So the second request finds the first order and returns it, with no second reservation and no second charge. It may still say "pending" if the first request is running. If the payment provider does not answer, I do not treat it as a failure. The order stays pending, the stock stays reserved, and a background job asks again with the same key.

**If they go deeper:** If payment worked but we crash before the order is updated, the order was already saved as pending, so the job finds it and finishes it. For the follow-up work I publish one event through an outbox and make each consumer safe to repeat.

### 46. You give 100 rupees off an order with three equal items. How do you split it?

*Depth 2*

**Say:** I work in whole paise, never in floats, because a float cannot store 0.1 exactly. 10,000 paise by three is 3,333 for each, and one paisa is left. I give the missing paise to the lines with the largest remainder, so I get 3,334, 3,333 and 3,333, and the sum is exact. I save the result on the order lines. Then a return refunds what the customer really paid for that item.

### 47. Design a stock exchange. How does matching work?

*Depth 4*

**Say:** First I ask if you mean the broker or the exchange, because a broker only checks and forwards orders. For the exchange I keep one order book per symbol, with buys and sells sorted by price and then by time. A new buy looks at the cheapest sell. If the prices cross, they trade at the price of the waiting order, for the smaller of the two quantities. I repeat until the new order is full or the prices no longer cross. The rest of a limit order waits in the book. The rest of a market order is cancelled. One symbol is matched by one thread at a time.

**If they go deeper:** In Java I would use two TreeMaps, from price to a queue. A partly filled order keeps its place in the queue. I test it with random orders against a slow, simple version, and I check that total shares and total cash never change.

### 48. How does the broker make sure a user does not spend the same money twice?

*Depth 3*

**Say:** I block the money before the order goes to the exchange. Checking the free balance and blocking quantity times limit price is one step under a lock. For a sale I block the shares in the same way. Each fill frees its part of the block and takes only the real trade price, so a better price leaves money over. When the user cancels, a fill can happen at the same moment. So the order book tells me how many shares were really still open, and I unblock only those.

**Trap:** Unblocking the full order on cancel, although a part was already filled.

### 49. Why are Order and Trade two classes?

*Depth 2*

**Say:** An order is what the user wants. A trade is what really happened. One order for 20 shares can give a trade of 5 now and 15 later, or no trade at all, if it is rejected or cancelled. The order history shows orders, and the portfolio is built from trades. After the market closes, we compare our trades with the exchange's list. A market order trades now at the prices that are there. A limit order trades only at its price or better, so it may wait or never run.

## Algorithms and infrastructure

### 50. Design an in-memory file system. What are the classes, and what is hard about move?

*Depth 3*

**Say:** Files and directories share one node type with a name and a size, so this is a composite. A directory holds a map from name to node, which makes lookup fast. A file system class takes paths and hides the tree. Search rules are small functions that I can combine. A move links only one node again, so a huge folder costs the same as an empty one. The hard part is to check everything first: the source exists, the target name is free, and the target is not inside the source. Only then do I change the tree.

**If they go deeper:** I compare path parts, because slash a-b is not inside slash a. I start with one lock. With a lock per directory, a move takes two locks in a fixed order, and there must also be one rename lock. Otherwise two opposite moves can create a loop. If finding files by extension must be fast, I keep an index and pay for it on every write.

### 51. Greedy settles a group's debts. When is it not the minimum, and how do you get the minimum?

*Depth 4*

**Say:** First I reduce everything to one net amount per person. For n people with a non-zero net, greedy needs at most n minus one payments. But if some people form a group that adds up to zero by itself, that group can settle alone and saves a payment. So the minimum is n minus the largest number of such groups. Greedy does not look for them. For a small group I use a bitmask over all subsets, and for each subset I keep the largest number of zero-sum groups. That takes n times two to the power n, so about twenty people is the limit.

**If they go deeper:** The problem is NP-hard, because it contains subset sum. Both methods sit behind one strategy interface. I run the search on a copy without the lock. The plan is only a snapshot, so a new expense means a new plan. Each expense has an ID, so a retry counts once.

### 52. Implement an LRU cache. Why a hash map and a doubly linked list?

*Depth 3*

**Say:** The map finds an entry in constant time but has no order. The list keeps the order but is slow to search. So the map points to the list node. On a read I unlink the node and put it at the front. When the cache is full I remove the node at the back. The list is doubly linked, so a node can unlink itself. The node also stores its key, because I need it to delete the map entry. In Python an ordered dict does this, and in Java a linked hash map in access order.

**If they go deeper:** A read changes the order, so it needs the lock too. A concurrent hash map alone is not enough, because the map and the list must change together. For more speed I split the cache into segments, each with its own lock.

**Trap:** Evicting something when an existing key is only updated.

### 53. How do you make LFU constant time, and when is it better than LRU?

*Depth 3*

**Say:** I keep one ordered bucket per use count, and I remember the lowest count. A read moves the key to the next bucket. If the old bucket was the lowest and is now empty, the lowest goes up by one. A new key starts with count one, so the lowest is one again. To evict, I take the oldest key in the lowest bucket, so ties are decided by recency. LFU is better when some keys stay popular for long. LRU is better when the interest changes quickly, but one big scan can empty it.

**If they go deeper:** If I add remove or expiry, the lowest count can point to a missing bucket, so I repair it at the next eviction. Old favourites never leave by themselves, so I halve the counts from time to time.

### 54. Design a bowling alley scoring system. Why not store the score of each frame?

*Depth 3*

**Say:** Because the score of a strike or spare depends on later rolls. The rolls are the facts, so I store them and calculate the score each time. There are at most twenty-one rolls per player, so that costs nothing. A strike adds the next two rolls and a spare adds the next one. The tenth frame is just the sum of its own two or three rolls. The frame knows how many pins stand, the game knows whose turn it is, and the scoring rule is a strategy.

**If they go deeper:** Every roll has an event ID, so a sensor that sends twice is counted once. To correct a roll I remove it and replay the rest. For lanes, I find and mark under one lock, and I release by booking ID. Then a late repeat cannot free another group's lane. With many servers, a database constraint makes sure that one lane is not booked twice.

### 55. Token bucket or leaky bucket?

*Depth 2*

**Say:** Token bucket for most APIs. An idle client saves tokens and may send a short burst, and the average stays at the refill rate. A leaky bucket puts requests in a small queue and starts them at a steady rate, so the service behind sees no burst, but some requests wait. With the same limit both accept the same requests. The difference is when the work starts.

**Trap:** Saying that a token bucket of five per ten seconds never lets more than five through. A full bucket plus the refill lets nine through.

### 56. Code a rate limiter for one process. What must be thread safe?

*Depth 4*

**Say:** The limiter finds the rule for the tier and the state for the client. The state is a strategy object with one method, allow. It returns allowed or not, what is left, and when to retry. A small factory builds it from the rule, so a new algorithm is one class and one line. Reading the count and adding one must be a single step, so each client's state has its own lock. The map of clients has another lock that I hold only for the lookup. The clock is passed in, so tests need no sleeping, and in production it is monotonic.

**If they go deeper:** A fixed window lets twice the limit pass at the border. A sliding log is exact but keeps every time stamp. Clients that were idle for two windows are dropped, or the map grows forever. With many servers I keep the state in a shared store with an atomic update, or I give each server a part of the limit.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [System Design Interview Question](https://www.youtube.com/playlist?list=PLPtUyMfD0mNJDZg50fg2CptjLBavHot47) by InterviewWithBunny, with corrections and additions.

</div>
