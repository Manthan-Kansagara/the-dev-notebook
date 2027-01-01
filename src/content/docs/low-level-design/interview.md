---
title: "Low Level Design interview questions"
description: "Low Level Design interview questions: OOP, UML, SOLID, design patterns and 12 complete projects."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:15}"}]
---

<nav class="doc-tabs" aria-label="Low Level Design documents" data-pagefind-ignore><a href="/low-level-design/handbook/">Handbook</a><a href="/low-level-design/interview/" aria-current="true">Interview</a><a href="/low-level-design/visual/">Visual guide</a><a href="/low-level-design/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.11</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Low_Level_Design_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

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

## OOP and UML foundations

### 1. You are asked to design a ride-booking app at class level. Where do you start?

*Depth 3*

**Say:** Not with the algorithm. I first confirm the requirements: book a ride, find a rider, notify, pay. Then I list the objects: user, rider, location, ride, payment, notification. Then I decide how they relate and who is responsible for what. After that I draw a class diagram and one main flow. Only then I add the algorithm, for example a min-heap for the nearest rider, behind an interface so I can replace it later.

**If they go deeper:** DSA solves one isolated problem, LLD decides where that solution lives, and HLD decides the services, databases and servers around it. A good LLD aims for scalability, maintainability and reusability.

### 2. What is the difference between abstraction and encapsulation?

*Depth 2*

**Say:** Abstraction is about hiding complexity. The user of a car sees accelerate and brake, not the engine. I do it with interfaces and abstract classes. Encapsulation is about protecting state. I keep data and methods in one class, make the data private, and allow changes only through methods that keep it valid. So abstraction says "you need not know", and encapsulation says "you must not touch it directly".

**Trap:** Data hiding normally means encapsulation, although some courses use the word for abstraction.

### 3. Why use private fields with setters? Should every field have one?

*Depth 2*

**Say:** A setter gives me control. I can validate the value, reject it, or change the internal representation later without breaking callers. But I do not add a setter for every field. A car's speed should change only through accelerate and brake, so it gets a getter and no setter. If everything has a setter, the fields are public again in practice.

### 4. What is the difference between overloading and overriding?

*Depth 2*

**Say:** Overloading is the same method name with different parameters, and the compiler picks one from the arguments. Overriding is a child class replacing a parent's method with the same signature, and the actual object decides at run time. Changing only the return type is not overloading. In Python there is no overloading by signature, so I use default arguments.

**If they go deeper:** In Java, instance methods can be overridden unless they are final, static or private. In C++ the parent's method must be `virtual`.

### 5. When do you use an interface and when an abstract class?

*Depth 2*

**Say:** I use an interface when I want to describe a capability that unrelated classes can have, like "payable". I use an abstract class when the children are closely related and share fields and code. In Java this also matters because a class can implement many interfaces but extend only one class. Neither can be instantiated directly. I create a concrete class and refer to it by the parent type.

### 6. Why does a C++ base class need a virtual destructor?

*Depth 2*

**Say:** Because I may delete a child object through a parent pointer. If the parent's destructor is not virtual, the behaviour is undefined, and in practice the child's destructor usually does not run, so its resources leak. With a virtual destructor, the child's runs first and then the parent's. Java and Python do not have this problem because the garbage collector or runtime frees the object.

### 7. What is the difference between association, aggregation and composition?

*Depth 3*

**Say:** All three mean one object has or knows another. Association is a plain link: a person lives in a house. Aggregation is whole and part, but the part can live alone: a sofa exists without the room. Composition is ownership: the seat is created with the chair and goes with it. In code they are all fields, so I look at who creates the part and who controls its lifetime. In UML, aggregation is a hollow diamond and composition is a filled diamond, always on the side of the whole.

**If they go deeper:** Dependency is weaker than all of them. The class only uses the other for a moment, for example as a parameter, and it is drawn as a dashed arrow.

### 8. Why do people say "prefer composition over inheritance"?

*Depth 3*

**Say:** Inheritance is an is-a relationship and it is very tight. A child depends on the parent's details, and I cannot change the parent of an object at run time. Composition is has-a. I hold an object behind an interface and I can swap it or fake it in a test. So I inherit only when the child really can stand in for the parent, and I compose when I just want to reuse behaviour.

### 9. Walk me through a sequence diagram for an ATM withdrawal.

*Depth 3*

**Say:** The user asks the ATM for an amount. The ATM creates a transaction object. The transaction asks the account to debit if there is enough money, and gets true or false. If true, the ATM asks the dispenser for cash and gives it to the user. If false, it shows an error. I draw that as an alt block. The solid lines with filled heads are synchronous calls, and the dashed lines are replies. An open head would mean asynchronous. The lifeline shows that the object exists, and the activation bar shows when it is working.

**Trap:** Check and debit must be one atomic step, otherwise two ATMs can both pass the check. If the dispenser fails after the debit, reverse the debit.

## SOLID principles

### 10. What is SOLID and why do you use it?

*Depth 2*

**Say:** It is five class design principles. Single responsibility, open/closed, Liskov substitution, interface segregation and dependency inversion. The common goal is that a change stays in one place. Without them, one new feature breaks four old ones, and new people need weeks to understand the code. I use them as guidance and not as laws.

### 11. Explain single responsibility. Does it mean one method per class?

*Depth 2*

**Say:** No. It means one reason to change. A shopping cart that calculates the total, prints the invoice and saves to the database has three reasons. So I keep the cart logic in the cart, and I move printing and storage to their own classes. Each of them can still have many methods, as long as they serve the same job.

**If they go deeper:** I ask who would request the change. If finance and the design team can both ask for changes in one class, I split it.

### 12. How do you achieve open/closed in practice? Must you always follow it?

*Depth 3*

**Say:** I find the part that varies and put it behind an interface. For cart storage I define a `Persistence` interface with one `save` method. SQL, Mongo and file are separate classes. A new storage is a new class, and the tested code is not touched. Only the place that creates the objects changes. I do not follow it everywhere. If there are two stable cases, a simple `if` is easier to read, and I add the interface when a real new variant appears.

### 13. Give an example of a Liskov violation and fix it.

*Depth 3*

**Say:** Suppose `Account` has deposit and withdraw, and a fixed deposit account inherits it but throws in withdraw. Any code that loops over accounts and withdraws will now fail. The wrong fix is a type check in the client, because then the client knows concrete classes and I break open/closed. The right fix is in the hierarchy. The base type offers only deposit, a withdrawable type extends it, and fixed deposit stays under the base type.

**If they go deeper:** Another classic is a mutable square that inherits from a rectangle. Setting the width also changes the height, so code that expects a rectangle gets the wrong area.

### 14. A subclass compiles. Can it still break Liskov substitution?

*Depth 3*

**Say:** Yes. The compiler checks signatures, not behaviour. A child must keep the parent's invariants, for example "balance is never negative". It can weaken a precondition but not strengthen it, and it can strengthen a postcondition but not weaken it. I remember it as: require no more, promise no less. A covariant return type, where the child returns a subtype, is fine.

**Trap:** People often swap the two. Preconditions may only become weaker, postconditions only stronger.

### 15. What is interface segregation, and how is it related to Liskov?

*Depth 2*

**Say:** A client should not depend on methods it does not use. If `Shape` has both area and volume, a square must write a fake volume that throws. So I split it into two interfaces. The link to Liskov is direct. A fat interface forces fake methods, and an object with fake methods cannot safely replace its parent type.

### 16. Dependency inversion, dependency injection: are they the same?

*Depth 3*

**Say:** No. Dependency inversion is the principle: business code depends on an abstraction and not on a concrete database. Dependency injection is a technique: the object is passed in from outside, usually through the constructor. They work well together. A user service takes a `Database` interface, and at start-up I pass MySQL, or a fake one in a test.

**Trap:** Having an interface is not enough. If the service creates the MySQL object itself, it still depends on MySQL.

### 17. When can following SOLID too strictly hurt?

*Depth 3*

**Say:** When the structure costs more than the change it protects against. Too many tiny classes make one flow hard to follow. An interface with one implementation, and no second one coming, is only extra reading. So in a small script I keep it simple. I use interfaces at the borders, like the database and payment provider, and in code that changes often. If I bend a principle, I say what I gained.

## Creational patterns

### 18. What is the difference between Simple Factory, Factory Method and Abstract Factory?

*Depth 3*

**Say:** In a Simple Factory, one class decides which object to create. It is a useful idiom, but not a Gang of Four pattern. In Factory Method, the factory is abstract and each subclass decides which product to create. In Abstract Factory, one factory creates a whole family of related products, so they always match. For example, a King Burger factory gives a wheat burger and also wheat garlic bread.

**If they go deeper:** A new family is easy in Abstract Factory: one new class. A new product, such as fries, is hard, because every factory must change. The SOLID links are DIP, because the client depends on interfaces, SRP, because creation is separate, and OCP, because a new factory needs no change in the client.

### 19. Your factory has a long if-else. How do you improve it?

*Depth 2*

**Say:** I replace it with a map from type name to a creator function or class. New types register themselves in the map, so I do not edit the factory. For an unknown type I throw a clear exception instead of returning null. I have seen this need in notification channels and payment gateway selection.

**If they go deeper:** *Factory or Strategy for notifications?* Both can work. A factory builds the object; a strategy is an algorithm object I already hold and call. Often the factory builds the strategy.

### 20. Write a thread-safe Singleton. Why double-checked locking, and why volatile?

*Depth 3*

**Say:** The constructor is private, the instance is a private static field, and `getInstance` is static because I need it before any object exists. The first null check skips the lock once the object exists. The second check, inside the lock, stops a waiting thread from creating another object. In Java the field must be `volatile`; otherwise another thread may see a reference to an object that is not fully visible yet. In real Java code I prefer the static holder class or an enum, because they are shorter and hard to get wrong.

**If they go deeper:** In C++11 and later, a function-local static is initialised once even with many threads. Hand-written double-checked locking there needs an atomic pointer.

### 21. How can a Java singleton be broken?

*Depth 2*

**Say:** In three ways. Reflection can call the private constructor. Serialisation can create a second object when I read it back, unless I add `readResolve`. Cloning can copy it, if the class is cloneable. An enum with one constant protects against all three.

### 22. How do you write a singleton in Python? Does the GIL make it thread safe?

*Depth 3*

**Say:** Normally I create the object at module level and import it. Python runs a module once and caches it, and the import has a lock, so all threads get the same object. The GIL does not make a lazy "if none, create" safe, because a thread can be switched out between the check and the assignment. I tested this: eight threads got several objects without a lock, and one object with a lock. So a lazy version needs `threading.Lock`.

**Trap:** `lru_cache` on a function is not a safe singleton either. Threads that miss at the same time each run the function.

### 23. Why do many developers call Singleton an anti-pattern?

*Depth 2*

**Say:** Because it is global state. Classes use it secretly, so dependencies are hidden. Tests affect each other, because the state survives. And when classes call `getInstance()` themselves, a mock is hard to put in. My usual choice is to create one object at start-up and inject it. I still have one instance, but the dependency is visible. Spring singleton beans work like this, one per container and bean definition.

### 24. What problem does Builder solve, and how is it different from Factory?

*Depth 3*

**Say:** Builder helps when an object has many optional fields. Without it I get long overloaded constructors, or setters that make the object mutable and leave it half built. With a builder I set fields by name, each method returns the builder itself so calls can be chained, and `build` validates everything in one place. A factory chooses which class to create, usually in one call. A builder assembles one complex object over several calls. Java's `HttpRequest.newBuilder` and Lombok's `@Builder` are real examples.

**If they go deeper:** *How do you force required fields?* I take them in the builder's constructor, or I use a step builder, where each step returns an interface with only the next method. *Is the result immutable?* Only if it has no setters and `build` does not hand out an object or collection that the builder can still change.

### 25. What is the Prototype pattern? Explain shallow and deep copy.

*Depth 3*

**Say:** Prototype creates a new object by cloning an existing one. It helps when construction is expensive, such as database calls, and I need many similar objects. If I called the constructor again, I would repeat that work and need all the arguments. A shallow copy creates a new outer object but shares the inner objects, so changing a list in one is seen in the other. A deep copy also copies the inner objects. In Python that is `copy.copy` and `copy.deepcopy`; neither runs `__init__` again for a normal class.

**Trap:** Saying that a shallow copy shares everything. Assigning a new value to a field of the clone does not touch the original; only changes inside a shared object are visible in both. Also, if the objects have little in common, cloning gains nothing.

## Structural patterns

### 26. Decorator, Proxy and Adapter all wrap an object. How do you tell them apart?

*Depth 3*

**Say:** I look at the intent. An adapter changes the interface, so that something incompatible fits. A decorator keeps the same interface and adds behaviour, and I can stack several. A proxy also keeps the same interface, but it controls access: it may create the object late, check permission or hide a network call. A proxy often creates and owns the real object, while a decorator usually receives the object from the client.

**Trap:** Answering from the class diagram. Decorator and Proxy have the same diagram; only the purpose separates them.

### 27. Why is a decorator better than inheritance here, and why does it need both is-a and has-a?

*Depth 2*

**Say:** With inheritance I need one class per combination: 7 subclasses for 3 optional features, and 15 for 4. With decorators I need one class per feature and combine them at run time. Is-a gives the same interface, so a wrapper can be used and wrapped anywhere. Has-a lets it call the wrapped object and add to the result. In Java, `BufferedReader` around another `Reader` is the standard example.

**If they go deeper:** *Decorator or Strategy?* A decorator adds around the object from outside. A strategy replaces one step inside it.

### 28. Your payment vendor may change next year. How do you design for that?

*Depth 2*

**Say:** I define my own interface, for example `PaymentGateway` with a `pay` method, and write one adapter per vendor. The adapter translates method names, units and errors. My business code sees only my interface. For a new vendor I write another adapter and inject it. I prefer an object adapter, which holds the vendor object, over a class adapter, which inherits from it.

### 29. Facade versus Adapter versus Mediator?

*Depth 2*

**Say:** A facade gives a new, simple entry point to a complex subsystem. An adapter converts one interface into the one my client already expects. A mediator coordinates objects that know the mediator and talk through it, while subsystem classes do not know their facade. A facade does not block direct access to the subsystem, and I can have several facades for different clients.

**If they go deeper:** *Which principle is behind it?* The Law of Demeter: talk only to yourself, your parameters, objects you create and your own fields. The danger is a facade that grows into a god class.

### 30. Design a file system with files and folders. Which pattern, and what can go wrong?

*Depth 3*

**Say:** Composite. File and folder share one interface, for example `size`. A folder holds a list of that interface, so `size` just adds up its children, at any depth, with no type checks. The main danger is a cycle: if a folder is put inside its own child, the recursion continues until the stack overflows, so `add` must reject it.

**If they go deeper:** I keep `add` only on the folder for type safety. Putting it on the interface is more uniform, but a file cannot support it. For `cd` on a file I throw an error or leave the method out of the file, because returning null is easy to forget. To make `size` fast, I cache totals and update the parents on each change. Unlike a decorator, which wraps one object, a composite holds many.

### 31. What kinds of proxy are there? Is lazy loading thread safe?

*Depth 3*

**Say:** A virtual proxy creates an expensive object on first use. A protection proxy checks permission, for example for a premium feature. A remote proxy stands for an object on another server, such as a gRPC stub. Lazy loading is not thread safe by itself: two threads can both see null and both create the object, so I put the check and the creation under a lock.

**If they go deeper:** Spring uses proxies for `@Transactional`. In the default mode, a call from one method to another in the same object skips the proxy, so the annotation on the inner method is ignored. *And Proxy versus Facade?* A proxy stands for one object with the same interface; a facade gives a new interface over many classes.

### 32. What does Bridge solve, and how is it different from Strategy and Adapter?

*Depth 3*

**Say:** Bridge solves class explosion when a thing varies in two independent ways. With 3 car types and 3 engines, inheritance needs 9 classes. With a bridge, the car holds a reference to an engine, and I need 6. It is composition over inheritance. Strategy has nearly the same diagram, but its goal is to swap one algorithm; Bridge lets two hierarchies grow. Adapter is added later to fix a mismatch; Bridge is planned from the start.

**If they go deeper:** For a third dimension, such as transmission, I add another reference. Classes then grow by addition, not by multiplication.

### 33. Explain Flyweight with intrinsic and extrinsic state.

*Depth 3*

**Say:** Flyweight saves memory when there are very many similar objects. Intrinsic state is the same for many objects, like the texture of a tree in a game. I store it once in a shared flyweight. Extrinsic state differs per object, like position, and stays outside. A factory with a map returns the existing flyweight for a key, so there is one per distinct combination. Flyweights must be immutable, because everybody shares them.

**If they go deeper:** The key must contain every intrinsic field, or different objects would be merged. A singleton is one instance per class; here it is one per key. Java's `Integer.valueOf` cache from -128 to 127 is a real example.

**Trap:** Promising a saving without measuring. In Java and Python, equal strings may already be shared, so the gain can be small.

## Behavioural patterns, part 1

### 34. Explain the Strategy pattern with an example from backend work.

*Depth 2*

**Say:** I have one job with several ways to do it, and I choose one at run time. For example, a checkout can pay by UPI, card or net banking. Each one is a class with the same `pay` method, and the checkout only calls that method. To add a wallet I write one new class and do not touch the checkout. It is composition instead of a tree of subclasses, so behaviours combine freely.

**If they go deeper:** It supports Open/Closed and Dependency Inversion. The choice itself still lives somewhere, usually in a factory or a map from name to strategy.

### 35. Strategy or Template Method?

*Depth 2*

**Say:** Template Method uses inheritance: the base class fixes the order of the steps, and subclasses fill in some of them. Strategy uses composition: I swap the whole algorithm, even at run time. If the order must never change, such as load, train, evaluate, save, I take Template Method. If the caller should choose, I take Strategy.

**If they go deeper:** I make the template method `final` in Java so nobody breaks the order, and the steps protected so that code outside the package and the subclasses cannot call them alone. A hook is an optional step with a default body. Factory Method is often one of the steps.

### 36. How does Observer work, and what is the difference between push and pull?

*Depth 2*

**Say:** The subject keeps a list of observers and calls `update` on each one when it changes. So nobody has to poll. With push, the data is a parameter of the call, and the observer does not need to know the subject. With pull, the call is only a signal, and each observer reads what it needs from the subject.

**If they go deeper:** In pub-sub a broker stands in the middle, so the two sides do not know each other. In plain Observer the subject calls its observers directly, usually in the same process. The subject also has two jobs, managing the list and its own logic. I can move the list to a base class, but many people accept that small SRP violation.

### 37. An observer unsubscribes inside its own update. What happens?

*Depth 3*

**Say:** The list changes while I loop over it. In Java, `ArrayList` will usually throw a `ConcurrentModificationException`. In Python there is no error, but the next observer is silently skipped, which is worse. I loop over a copy of the list. I also decide the rule: an observer removed in this round is not called, and a new one starts with the next event.

**Trap:** The Java exception is not only about threads. One thread is enough, and it is only a best-effort check.

### 38. What else can go wrong with Observer in production?

*Depth 3*

**Say:** Three things. First, a memory leak: if a closed screen never unsubscribes, the subject keeps it alive. I unsubscribe on close, and weak references are a safety net. Second, one failing observer can stop the loop, so I catch and log the error for each observer. Third, a slow observer delays everyone, so I move heavy work to a queue.

**If they go deeper:** If an event must not be lost, an in-memory observer is not enough. I need a durable queue with retries.

### 39. How would you design multi-level undo and redo?

*Depth 3*

**Say:** With the Command pattern. The roles are client, invoker, command and receiver. Each action is an object with `execute` and `undo`, and it remembers the old value before it changes anything. I keep two stacks. Undo pops from the first, calls `undo` and pushes to the second. Redo does the reverse. A new action clears the redo stack.

**If they go deeper:** Every press needs a new command object, otherwise the second press overwrites the saved value. A macro command runs a list in order and undoes it in reverse.

### 40. Command or Strategy? Both wrap behaviour in an object.

*Depth 2*

**Say:** Strategy is how to do one job, for example how to sort. Command is what to do, together with its receiver, for example "set the hall fan to 3". Because a command is a complete request, I can queue it, log it, run it later or undo it.

### 41. Where have you seen Chain of Responsibility, and how is it different from Decorator?

*Depth 2*

**Say:** Web middleware is the best example. Authentication, rate limiting and logging are handlers in a row, and each one either passes the request on or stops it. A decorator has the same shape, but it normally always calls the inner object and only adds behaviour. The right to stop the request is the difference.

**If they go deeper:** The next link lives in the abstract handler, not in the concrete classes, so I can reorder the chain without editing them. I always decide what happens when nobody handles the request.

### 42. Design the cash dispenser of an ATM.

*Depth 4*

**Say:** I use a chain: one handler per note value, from large to small. Each gives as many notes as it can and passes the rest on. The important part is all or nothing. A handler reduces its stock only after the rest of the chain says it can pay. So a request for 150 with only 100, 200 and 500 notes is refused and nothing is lost.

**If they go deeper:** Greedy can fail. With one 500, three 200 and no 100 notes, 600 is possible only as three 200s. So a handler tries one note fewer when the rest cannot be paid. Two withdrawals must not interleave, so I hold a lock around the whole call.

## Behavioural patterns, part 2, and anti-patterns

### 43. Iterator and Iterable: what is the difference, and why not a simple loop?

*Depth 2*

**Say:** The iterable is the collection, and it creates iterators. The iterator is one traversal in progress and remembers the position. An index loop depends on the storage, so if I move from an array to a tree, every loop changes. With an iterator the caller only asks for the next element.

**If they go deeper:** A tree iterator keeps an explicit stack, because recursion cannot pause between elements in most languages. `next` is amortised O(1), and the space is O(h), the height of the tree.

### 44. What is ConcurrentModificationException?

*Depth 3*

**Say:** Java's normal collections count their structural changes. If the count changes while an iterator is running, the next call to `next()` fails fast with this exception. It can happen with a single thread, for example when I call `list.remove` inside a for-each loop. I use `iterator.remove()` or `removeIf`, or I loop over a copy.

**Trap:** It is a best-effort check, not a thread-safety guarantee. For threads I choose a concurrent collection. `CopyOnWriteArrayList` walks a snapshot, and `ConcurrentHashMap` is weakly consistent.

### 45. State and Strategy have the same class diagram. What is the difference?

*Depth 2*

**Say:** Who makes the change. In Strategy the caller picks an algorithm and it usually stays. In State the object moves itself to another state after an operation. Strategies do not know each other, while a state often returns the next state.

### 46. Design a vending machine.

*Depth 4*

**Say:** I first draw the state machine: no coin, has coin, dispensing, sold out. The operations are insert, select, dispense, cancel and refill. Each state is a class with these methods, and each method returns the next state. The machine only delegates. Cancel in "has coin" gives a full refund. After the last bottle the machine goes to "sold out" and returns every coin until a refill.

**If they go deeper:** I settle the money only after the bottle has dropped, so a jam gives a full refund. The state objects hold no data, so I create each one once and pass the machine to them. I handle one event at a time. For more features I add products with their own price and stock, and a payment state for card or UPI.

**Trap:** Refilling with zero items must not move a sold-out machine to "no coin".

### 47. Mediator or Observer? And how is a Facade different?

*Depth 2*

**Say:** Observer is one to many: a subject tells others that something changed. Mediator is many to many: colleagues work together through a hub that has rules, like a chat room with mute. A facade is one direction only. It gives a simple entry to a subsystem, and the subsystem does not know about it.

**If they go deeper:** The mute rule belongs in the mediator, because it is about the interaction, not about a user. If the mediator grows too big, I split it, for example into routing and moderation.

### 48. What is double dispatch, and why does Visitor need it?

*Depth 3*

**Say:** The code to run depends on two runtime types: the element and the visitor. Java and C++ choose a method by one object only. So I chain two calls. `file.accept(visitor)` picks the file type, and inside it `visitor.visit(this)` picks the visitor. The overload is chosen at compile time from the type of `this`, so every class needs its own `accept`.

**If they go deeper:** Visitor fits when types are stable and operations grow, like passes over a syntax tree. If types grow, every visitor must change. Since Java 21, a sealed interface with a pattern `switch` is often simpler and still checked by the compiler.

### 49. Would you build undo with Command or with Memento?

*Depth 3*

**Say:** Command stores the operation, plus the small part of the old state that its undo needs. It uses little memory. Memento stores the state before the change, so it is always exact but costs memory. For typing I use commands. For something without an inverse, such as a filter or upper case, I store a snapshot. Many editors mix both.

**If they go deeper:** In Memento, the originator creates the snapshot and the caretaker only keeps it, so private data stays private. If the caretaker copied the fields itself, it would also break whenever the originator's fields change. The snapshot must be a deep copy when the state is nested. A memento in memory is not a database transaction, because it does not survive a crash.

### 50. What is the Null Object pattern, and when is it dangerous?

*Depth 2*

**Say:** Instead of `null` I give the caller a real object that does nothing, like a no-op logger. Then the code has no null checks. It is stateless, so one shared instance is enough. It is dangerous when the missing object is an error. A payment gateway that does nothing would hide a serious bug, so there I fail loudly. `Optional` is the opposite choice: it forces the caller to think.

### 51. Which anti-patterns do you look for in a code review?

*Depth 2*

**Say:** First a god object, a class that does everything. Then copied logic, hard-coded values and deep inheritance. I also look for the other side: gold plating, where every small thing has a pattern, and optimisation without a measurement. For each one I suggest a small step, for example to extract one responsibility.

## Projects: apps and services

### 52. You have 45 minutes for a low level design question. How do you use them?

*Depth 2*

**Say:** First five minutes: requirements, and what is out of scope, such as the payment company. Then I say the happy flow in one line. Next I list the entities and draw a class diagram, about seventeen minutes for both. Then I code the one method that is really hard, with stubs around it. I keep the last minutes for repeats, threads, failures, and how a new feature plugs in. For apps I usually go bottom-up, small objects first. For games I start from the game object.

**Trap:** Starting with "I will use Strategy and Factory". Let a requirement ask for the pattern.

### 53. Design a document editor. Does your DocumentEditor class have a single responsibility?

*Depth 3*

**Say:** Each element, text or image, knows how to render itself. The document keeps one ordered list and asks each element to render. Saving is behind a persistence interface, so file or database is a constructor argument. The editor only delegates. To be honest, it still knows about adding, rendering and saving. I could move rendering to its own class, but then that class reaches into the document's elements, which breaks the Law of Demeter. I would keep it simple and explain the trade-off.

**If they go deeper:** To add tables, I write one new element class. That is why the editor has one general add method and not add-text, add-image and so on.

### 54. In a food delivery app, the user taps Checkout twice. What happens in your design?

*Depth 3*

**Say:** Without care, two orders are created, and both can be paid, because a paid flag protects only one order. So the checkout screen gets a request ID. The server stores the order under that ID. The check and the insert are one step, with a lock, or with a unique column in the database. The second tap gets the same order back, not an error. The order also copies the items and prices, so later menu changes do not touch it.

**If they go deeper:** A new payment method is a new strategy class. Dine-in is a new order type and one factory branch. The managers are singletons, so their creation must be thread safe.

### 55. Design a notification system. How do you add WhatsApp, and what if email is down?

*Depth 3*

**Say:** Three patterns, three jobs. Decorator builds the message, for example with a timestamp and signature. Observer announces it to the logger and to the engine. Strategy delivers it, one class per channel, and the engine holds a list because one message can go to several channels. So WhatsApp is one new class. If email is down, SMS must still go out. In code I catch the error per channel. In production each channel has its own queue with retries, and a message ID so that a retry is not sent twice.

### 56. How do you implement "previous" for shuffle in a music player?

*Depth 2*

**Say:** Play order is a strategy, so shuffle has its own class. It keeps the songs not yet played, and a history stack where the top is the current song. Previous moves the current song to a second stack, called replay, and returns the one below. Next first looks at replay, then picks a random song that is left. For repeat mode I refill the list, and playback needs its own thread so that the user can stop it.

**Trap:** Sharing one strategy object between two players. It holds state, so they would change each other's order.

### 57. Your payment call timed out. Do you retry?

*Depth 4*

**Say:** A timeout is not a failure. It means unknown: the money may already be taken. So I retry, but every attempt carries the same idempotency key, and the provider charges at most once for that key. The retry sits in a proxy around the gateway, with exponential backoff and some jitter. A declined card or a wrong amount is a final answer, so I do not retry that. If all attempts are unknown, the order stays pending, and a webhook or a status check closes it. I save the pending order before the first call, so a crash cannot lose it.

**If they go deeper:** The order of validate, initiate and confirm is a template method, so nobody can skip a step. A new provider needs a gateway subclass, a banking class, an enum value and a factory branch.

**Trap:** Telling the user "payment failed" when only the confirm step failed. They pay again.

### 58. Design a coupon engine. A coupon has four uses and fifty users arrive together.

*Depth 3*

**Say:** Coupons form a chain. Each one checks if it applies, takes its discount and passes the cart on, or stops the chain if it is exclusive. How much it takes is a separate strategy: flat, percent, or percent with a cap. For the limit, checking the count and taking a use must be one step: a lock, or an update with "where used is less than four". The use belongs to an order ID, so a retry keeps its place. If the payment is declined, I give the use back.

**If they go deeper:** Order changes the result. On a thousand rupees, ten percent and then a hundred off gives 800; the other way gives 810. So coupons need a priority. And I calculate in paise, not floats.

### 59. Design Zepto. What if the nearest dark store does not have everything?

*Depth 3*

**Say:** First I look for one nearby store that has the full order, because that needs one rider. If there is none, I go from near to far, take what each store has, and add one rider per store that supplies something. This is greedy, so it is simple but not always the fewest riders. Taking stock is atomic inside each store. If something is still missing, I ask the customer or put the items back. The stock is held as a reservation with an expiry, so a crash between two stores does not lose it.

**If they go deeper:** The inventory manager is not a singleton, because each store has its own stock. Refill rules are a strategy, and file storage is another implementation of the store interface.

### 60. In a dating app, two users swipe right on each other at the same moment. How do you create exactly one match?

*Depth 3*

**Say:** Saving my swipe, checking theirs and creating the room must be one atomic step per pair. The key is the pair of IDs without an order, so both sides find the same room. In one process I use a lock. With a database I lock one row for the pair. A unique key alone is not enough, because the two transactions might not see each other, and then nobody gets a match. If the request repeats, I return the existing room.

**If they go deeper:** The match score is built in stages. Basic preferences, checked both ways, can stop with zero. Then interests and distance add to it. That is a modified chain of responsibility, not a strategy, because I need all the rules together.

### 61. In Splitwise, how do you simplify debts, and is your answer the minimum number of payments?

*Depth 4*

**Say:** I calculate the net amount of each person. Then I match the largest receiver with the largest payer, move the smaller amount, and repeat. Every payment clears at least one person, and the last one clears two, so it needs at most n minus one payments. It is not always the minimum. For example, plus three, plus two, minus two, minus two, minus one: greedy makes four payments, but three are enough. The true minimum needs a search for groups that add up to zero, and that is NP-hard.

**If they go deeper:** I store whole paise. A hundred rupees by three is 33.34, 33.33 and 33.33, so the sum is exact. A member can leave only when all their balances are zero.

## Projects: games

### 62. Design tic tac toe for an N by N board. Where does the win check go?

*Depth 2*

**Say:** Not in the board. The board only stores marks. The rules are a strategy with valid move, win and draw, so "no diagonals" or "four in a row" is a new class. The game object runs the loop. Players sit in a deque: the front one moves and then goes to the back, so three players work without a change. Free cells hold a shared empty symbol, so I need no null checks. Observers show the messages.

**Trap:** Checking for a draw before a win. The last cell can complete a line.

### 63. Can you make the win check faster than scanning the board?

*Depth 3*

**Say:** Yes. A scan is N squared per move. Instead I keep a counter per player for each row, each column and the two diagonals. One move changes at most four counters. If one of them reaches N, that player wins. So each move is constant time.

**If they go deeper:** This works only when a full line is needed. For K in a row, I start from the last move and count equal marks in both directions on the four axes. For undo, I keep a stack of moves and reduce the counters again.

### 64. Design snake and ladder. How do you store the board?

*Depth 2*

**Say:** I do not need a grid. Cells are just numbers from one to a hundred, and the square picture is for the screen. A map from start cell to end cell holds the snakes and ladders, and each player has a position. Snake and ladder share one parent class, because both move a player from start to end. Board setup is a strategy: standard, random or custom. I would not make board subclasses, because only the filling is different.

### 65. A user creates a custom snake and ladder board. What do you validate?

*Depth 3*

**Say:** Snakes go down, ladders go up, both ends are on the board, one entity per start cell, and nothing starts on the last cell. No end may be another start, so one jump per move is always enough and there is no loop. Then one check that people forget: can every player still finish? Six snakes in a row are a wall, because one die moves at most six. A ladder may jump over it, but a player who misses the ladder is stuck. So the last cell must be reachable from every cell that a player can reach. A breadth-first search checks that.

**If they go deeper:** The die takes its random generator from outside, so tests can use a fixed seed. In an online game the server rolls.

### 66. In chess, how do you decide if a move is legal?

*Depth 3*

**Say:** Two steps. Each piece gives its possible moves. Sliding pieces stop at the edge, at their own piece, or after a capture. Then I make the move on a copy and ask: is my own king attacked? If yes, it is not legal. That handles pinned pieces without special code. Checkmate means no legal move and the king is in check. Stalemate means no legal move and no check, and it is a draw.

**If they go deeper:** I test the generator by counting move sequences. From the start position there are 20, then 400, then 8,902.

### 67. What do castling, en passant and promotion change in your chess design?

*Depth 4*

**Say:** They show that a board picture is not enough. The state also needs the castling rights and the square a pawn has just jumped over. For castling, the king may not be in check, cross an attacked square or land on one. The rook may cross an attacked square. So I need a function "is this square attacked", separate from possible moves, because a pawn attacks diagonally but moves forward. En passant removes a pawn that is not on the target square. Promotion adds the chosen piece to the move.

**Trap:** Claiming "all chess rules". I would say clearly that repetition, the fifty-move rule, insufficient material and clocks are not covered yet.

### 68. How do you match players and run thousands of chess games at once?

*Depth 3*

**Say:** A game manager holds the lobby and a map of matches. Matching is a strategy: the closest score within a range, for example a hundred points. Finding an opponent and removing them from the lobby is one step under a lock, or two requests can take the same person. A user who already waits or plays is refused. Each match then has its own lock, so games do not block each other. Moves carry a number, so a repeated request does not play twice.

**If they go deeper:** Chat uses the mediator pattern, and the match itself is the mediator, because it knows exactly its two players. The range should grow with waiting time.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Low Level Design course](https://www.youtube.com/playlist?list=PLQEaRBV9gAFvzp6XhcNFpk1WdOcyVo9qT) by Aditya Tandon, with corrections and additions.

</div>
