---
title: "Object-Oriented Programming interview questions"
description: "Object-Oriented Programming interview questions: Classes, inheritance, polymorphism, interfaces, exceptions and collections."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:165}"}]
---

<nav class="doc-tabs" aria-label="Object-Oriented Programming documents" data-pagefind-ignore><a href="/oop/handbook/">Handbook</a><a href="/oop/interview/" aria-current="true">Interview</a><a href="/oop/visual/">Visual guide</a><a href="/oop/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Java 25, with Python and C++</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Object_Oriented_Programming_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

Questions with short spoken answers, real-life examples and traps.

Say every answer out loud. Each chapter ends with its own question list too; this set is the one to practise before an interview. Chapter numbers point to the full explanation.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: Object-Oriented Programming interview questions" style="--w:931px"><svg id="dd13a9d232433" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 930.578125px;" viewBox="0 0 930.578125 67" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dd13a9d232433{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dd13a9d232433 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dd13a9d232433 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dd13a9d232433 .error-icon{fill:var(--d-fill-3);}#dd13a9d232433 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dd13a9d232433 .edge-thickness-normal{stroke-width:1px;}#dd13a9d232433 .edge-thickness-thick{stroke-width:3.5px;}#dd13a9d232433 .edge-pattern-solid{stroke-dasharray:0;}#dd13a9d232433 .edge-thickness-invisible{stroke-width:0;fill:none;}#dd13a9d232433 .edge-pattern-dashed{stroke-dasharray:3;}#dd13a9d232433 .edge-pattern-dotted{stroke-dasharray:2;}#dd13a9d232433 .marker{fill:var(--d-line);stroke:var(--d-line);}#dd13a9d232433 .marker.cross{stroke:var(--d-line);}#dd13a9d232433 svg{font-family:Inter Variable;font-size:14px;}#dd13a9d232433 p{margin:0;}#dd13a9d232433 .label{font-family:Inter Variable;color:var(--d-text);}#dd13a9d232433 .cluster-label text{fill:var(--d-text);}#dd13a9d232433 .cluster-label span{color:var(--d-text);}#dd13a9d232433 .cluster-label span p{background-color:transparent;}#dd13a9d232433 .label text,#dd13a9d232433 span{fill:var(--d-text);color:var(--d-text);}#dd13a9d232433 .node rect,#dd13a9d232433 .node circle,#dd13a9d232433 .node ellipse,#dd13a9d232433 .node polygon,#dd13a9d232433 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dd13a9d232433 .rough-node .label text,#dd13a9d232433 .node .label text,#dd13a9d232433 .image-shape .label,#dd13a9d232433 .icon-shape .label{text-anchor:middle;}#dd13a9d232433 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dd13a9d232433 .rough-node .label,#dd13a9d232433 .node .label,#dd13a9d232433 .image-shape .label,#dd13a9d232433 .icon-shape .label{text-align:center;}#dd13a9d232433 .node.clickable{cursor:pointer;}#dd13a9d232433 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dd13a9d232433 .arrowheadPath{fill:#0b0b0b;}#dd13a9d232433 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dd13a9d232433 .flowchart-link{stroke:var(--d-line);fill:none;}#dd13a9d232433 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dd13a9d232433 .edgeLabel p{background-color:var(--d-fill-3);}#dd13a9d232433 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd13a9d232433 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dd13a9d232433 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dd13a9d232433 .cluster text{fill:var(--d-text);}#dd13a9d232433 .cluster span{color:var(--d-text);}#dd13a9d232433 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dd13a9d232433 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dd13a9d232433 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dd13a9d232433 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dd13a9d232433 rect.text{fill:none;stroke-width:0;}#dd13a9d232433 .icon-shape,#dd13a9d232433 .image-shape{background-color:var(--d-fill-3);text-align:center;}#dd13a9d232433 .icon-shape p,#dd13a9d232433 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dd13a9d232433 .icon-shape .label rect,#dd13a9d232433 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd13a9d232433 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dd13a9d232433 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dd13a9d232433 .node .neo-node{stroke:var(--d-border);}#dd13a9d232433 [data-look="neo"].node rect,#dd13a9d232433 [data-look="neo"].cluster rect,#dd13a9d232433 [data-look="neo"].node polygon{stroke:url(#dd13a9d232433-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 [data-look="neo"].swimlane.cluster rect{filter:none;}#dd13a9d232433 [data-look="neo"].node path{stroke:url(#dd13a9d232433-gradient);stroke-width:1px;}#dd13a9d232433 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dd13a9d232433 [data-look="neo"].node circle{stroke:url(#dd13a9d232433-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 [data-look="neo"].node circle .state-start{fill:#000000;}#dd13a9d232433 [data-look="neo"].icon-shape .icon{fill:url(#dd13a9d232433-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dd13a9d232433-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dd13a9d232433_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dd13a9d232433_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd13a9d232433_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd13a9d232433_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd13a9d232433_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd13a9d232433_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dd13a9d232433_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M183.141,33.5L187.307,33.5C191.474,33.5,199.807,33.5,207.474,33.5C215.141,33.5,222.141,33.5,225.641,33.5L229.141,33.5" id="dd13a9d232433-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTgzLjE0MDYyNSwieSI6MzMuNX0seyJ4IjoyMDguMTQwNjI1LCJ5IjozMy41fSx7IngiOjIzMy4xNDA2MjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#dd13a9d232433_flowchart-v2-pointEnd)"></path><path d="M436.453,33.5L440.62,33.5C444.786,33.5,453.12,33.5,460.786,33.5C468.453,33.5,475.453,33.5,478.953,33.5L482.453,33.5" id="dd13a9d232433-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6NDM2LjQ1MzEyNSwieSI6MzMuNX0seyJ4Ijo0NjEuNDUzMTI1LCJ5IjozMy41fSx7IngiOjQ4Ni40NTMxMjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#dd13a9d232433_flowchart-v2-pointEnd)"></path><path d="M657.047,33.5L661.214,33.5C665.38,33.5,673.714,33.5,681.38,33.5C689.047,33.5,696.047,33.5,699.547,33.5L703.047,33.5" id="dd13a9d232433-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6NjU3LjA0Njg3NSwieSI6MzMuNX0seyJ4Ijo2ODIuMDQ2ODc1LCJ5IjozMy41fSx7IngiOjcwNy4wNDY4NzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#dd13a9d232433_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dd13a9d232433-flowchart-A-0" data-look="classic" transform="translate(95.5703125, 33.5)"><rect class="basic label-container" style="" x="-87.5703125" y="-25.5" width="175.140625" height="51"></rect><g class="label" style="" transform="translate(-57.5703125, -10.5)"><rect></rect><foreignObject width="115.140625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Define it: one line</p></span></div></foreignObject></g></g><g class="node default" id="dd13a9d232433-flowchart-B-1" data-look="classic" transform="translate(334.796875, 33.5)"><rect class="basic label-container" style="" x="-101.65625" y="-25.5" width="203.3125" height="51"></rect><g class="label" style="" transform="translate(-71.65625, -10.5)"><rect></rect><foreignObject width="143.3125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Example from real life</p></span></div></foreignObject></g></g><g class="node default" id="dd13a9d232433-flowchart-C-2" data-look="classic" transform="translate(571.75, 33.5)"><rect class="basic label-container" style="" x="-85.296875" y="-25.5" width="170.59375" height="51"></rect><g class="label" style="" transform="translate(-55.296875, -10.5)"><rect></rect><foreignObject width="110.59375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Trade-off or trap</p></span></div></foreignObject></g></g><g class="node default" id="dd13a9d232433-flowchart-D-3" data-look="classic" transform="translate(814.8125, 33.5)"><rect class="basic label-container" style="" x="-107.765625" y="-25.5" width="215.53125" height="51"></rect><g class="label" style="" transform="translate(-77.765625, -10.5)"><rect></rect><foreignObject width="155.53125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Where you have used it</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dd13a9d232433-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dd13a9d232433-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dd13a9d232433-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

> **Two rules:** Never invent project experience; the next question will be about it. If you do not know, say what you do know and reason aloud.

## The top 15 to practise

### 1. What is object-oriented programming?

**Say:** "A way to structure programs around objects that combine data and behaviour. Its four pillars are encapsulation, inheritance, polymorphism and abstraction. The main benefit is that large programs become easier to change." (1)

**Real-life example:** a company with departments. Each has its own data and duties, and they cooperate by requests.

### 2. What is the difference between a class and an object?

**Say:** "A class is a blueprint that defines fields and methods. An object is an instance of it, with its own state in the heap." (2)

**Real-life example:** the drawing of a house, and the houses built from it.

### 3. Explain the four pillars.

**Say:** "Encapsulation protects data behind methods. Inheritance builds a specialised class from a general one. Polymorphism lets one call behave differently for different objects. Abstraction shows what an object does and hides how." (5 to 9)

**Real-life example:** an ATM. The cash is locked inside (encapsulation), it is a kind of bank machine (inheritance), "withdraw" works for every card type (polymorphism), and you see only the buttons (abstraction).

### 4. Encapsulation or abstraction: what is the difference?

**Say:** "Abstraction is a design decision about what to show. Encapsulation is how I protect the inside, with private fields and controlled methods. Abstraction hides complexity, encapsulation hides and protects data." (5, 8)

**Real-life example:** the steering wheel is abstraction; the locked bonnet is encapsulation.

### 5. Overloading or overriding?

**Say:** "Overloading: same name, different parameters, chosen by the compiler. Overriding: a subclass gives a new body to an inherited method with the same signature, chosen at run time by the object." (7)

**Real-life example:** "open" for a door, a file or an account (overloading). A son cooks the family recipe in his own way (overriding).

### 6. Abstract class or interface?

**Say:** "An abstract class is for closely related classes that share state and code, and a class can extend only one. An interface is a contract for a capability, and a class can implement many. Since Java 8 interfaces may have default methods, but they still have no instance fields." (8, 9)

**Real-life example:** "Vehicle" is a half-built car body. "Insurable" is a certificate that a car, a house or a phone can have.

### 7. Why does Java not support multiple inheritance with classes?

**Say:** "Because of the diamond problem: if two parents have the same method or state, it is unclear which one the child gets. With interfaces the compiler forces the class to resolve a conflict between default methods." (6, 9)

**Real-life example:** two managers give you opposite orders for the same task.

### 8. What are constructors, and can they be overridden?

**Say:** "A constructor initialises a new object. It has the class name and no return type. It can be overloaded, but it is not inherited, so it cannot be overridden." (3)

**Real-life example:** filling in the admission form when a student joins.

### 9. Explain `static`.

**Say:** "Static members belong to the class and not to an object. They are shared and can be used without an instance. A static method has no `this`, so it cannot use instance members directly." (4)

**Real-life example:** one notice board for the whole class, and a notebook for each student.

### 10. `final`, `finally`, `finalize`?

**Say:** "`final` prevents reassigning, overriding or extending. `finally` is the clean-up block after try. `finalize` was called before garbage collection; it is deprecated, and I use try-with-resources." (4, 13)

**Real-life example:** a decision that cannot be changed, a duty done in every case, and an unreliable last goodbye.

### 11. `==` or `equals`? And why `hashCode`?

**Say:** "`==` compares references, `equals` compares meaning if it is overridden. Equal objects must have the same hash code, because HashMap finds the bucket by hash and then the key by equals." (10)

**Real-life example:** two identical notes of 100 rupees: not the same paper, but the same value.

### 12. Is Java pass by value or pass by reference?

**Say:** "Always pass by value. For objects the value is a copy of the reference. So a method can change the object, but it cannot make my variable point to another one." (2)

**Real-life example:** I give you a copy of my house key. You can paint my walls, but if you exchange your key, mine still opens my house.

### 13. Checked or unchecked exceptions?

**Say:** "Checked exceptions must be caught or declared, for example IOException. Unchecked ones extend RuntimeException and usually mean a bug, for example NullPointerException. Both happen at run time." (13)

**Real-life example:** your mother asks for the admit card before the exam (checked). Nobody asks about an accident near the hall (unchecked). This is Learn Coding's example.

### 14. How do you make a singleton?

**Say:** "Private constructor, a static field for the single instance, and a static access method. For threads I use an enum or a holder class. I use singletons carefully, because they are global state and make tests harder." (4)

**Real-life example:** a country has one president's office, and everyone is sent to the same one.

### 15. Explain SOLID.

**Say:** "Single responsibility, open/closed, Liskov substitution, interface segregation and dependency inversion. Together they give small classes that depend on interfaces, so I can add behaviour without breaking existing code." (17)

**Real-life example:** a kitchen with separate stations, standard plugs, and a menu that can grow without rebuilding the kitchen.

## One question for every topic

The answers are short on purpose: say them, then add your own example. The full spoken answer and a real-life example for each topic are in its chapter.

### 16. Why OOP and how Java runs (1)

1. **Is Java fully object-oriented?** No: it has primitives and static members.
2. **Procedural or object-oriented: what is the difference?** Functions working on shared data, or objects that own their data. OOP pays off when a program grows.
3. **What are the four pillars?** Encapsulation, inheritance, polymorphism, abstraction.
4. **JDK, JRE, JVM?** Tools to develop, parts to run, the machine that executes bytecode.
5. **Why is Java platform independent?** The bytecode is the same everywhere. The JVM is made for each platform.

### 17. Classes, objects and memory (2)

1. **What are state, identity and behaviour?** The values, which object it is, and its methods.
2. **How do parameters and return values differ?** A parameter goes into the method, a return value comes out.
3. **What does `new` do?** It reserves heap memory, sets default values, runs the constructor and gives back a reference.
4. **Stack or heap?** Local variables and calls on the stack, one for each thread. Objects in the shared heap.
5. **What is the default value of a local variable?** None. The compiler demands that you initialise it.
6. **What is an anonymous object?** An object without a variable, such as `new Pen().write()`. You can use it only once.
7. **Can you force garbage collection?** No. `System.gc()` is only a request, and `finalize()` is deprecated.
8. **What are the naming conventions?** `BankAccount` for types, `getTotal` for methods, `MAX_SPEED` for constants, lower case for packages.

### 18. Constructors (3)

1. **What makes a constructor special?** Class name, no return type, called automatically at creation.
2. **When does the compiler add a default constructor?** Only when the class has none.
3. **Can two constructors differ only in the access modifier?** No. The number, types or order of the parameters must differ.
4. **Why a copy constructor?** To copy the values of one object into a new one. It is clearer than `clone()`.
5. **Can a constructor be private?** Yes: singletons, factories, utility classes.
6. **What is `this`, and what is `this()`?** The current object, and a call to another constructor of the same class.
7. **Must `this()` or `super()` be the first statement?** Yes up to Java 24. Java 25 allows statements before it that do not use the new object.
8. **When does a static block run? And an instance block?** Once, when the class is initialised. Before the constructor body, for each object.
9. **What is the full order?** Static parts parent first, then parent fields, blocks and constructor, then the same for the child.

### 19. static, final, singleton (4)

1. **Static or instance variable?** One copy for the class, or one for each object.
2. **Can a static method use an instance variable?** Not directly: it has no `this`. Pass it an object.
3. **Why is `main` static?** So that the JVM can call it without an object. Java 25 also allows an instance `main`.
4. **Can we overload `main`?** Yes, but the JVM starts only the standard one.
5. **Why make a nested class static?** It does not need an outer object and does not keep one alive.
6. **Can a `final` list change?** Its content can. The variable cannot point to another list.
7. **`final`, `finally`, `finalize`?** A modifier, a clean-up block, a deprecated method.
8. **How do you make a singleton thread safe?** An enum, a holder class, or double-checked locking with `volatile`.

### 20. Encapsulation and packages (5)

1. **Are getters and setters encapsulation?** Only if they protect something. A blind setter is a public field with more typing.
2. **Why do we need packages?** No name clashes, better order, and access control.
3. **Does `import java.util.*` include sub-packages?** No. It also does not slow the program down.
4. **What are the four access levels?** private, default, protected, public, from closed to open.
5. **What is special about `protected`?** It includes the package. In another package, a subclass can use it only through its own type.

### 21. Inheritance (6)

1. **is-a or has-a?** A laptop is a computer: `extends`. A desktop has a hard drive: a field.
2. **Which types of inheritance does Java support?** Single, multilevel, hierarchical. Multiple and hybrid only with interfaces.
3. **What is not inherited?** Constructors. Private members exist in the object but are not accessible.
4. **`Parent p = new Child();`: what can I call?** Only what Parent declares, but the child's version runs.
5. **What does `super` do?** Reaches the parent's constructor, method or field.
6. **Why does a child fail to compile when the parent has only `Parent(int)`?** The hidden `super()` finds no constructor. Write `super(value)`.
7. **When is inheritance wrong?** When the child cannot keep every promise of the parent. Use composition.

### 22. Polymorphism (7)

1. **Can methods be overloaded by return type only?** No. The parameters must differ.
2. **`f(5)` with `f(long)` and `f(Integer)`: which one?** `f(long)`: widening comes before boxing.
3. **What are the rules for varargs?** Only one, and it must be last. Inside it is an array.
4. **Can a private method be overridden?** No, it is not visible to the subclass.
5. **Can an overriding method reduce visibility?** No.
6. **What is dynamic method dispatch?** The JVM chooses the overridden method by the object, at run time.
7. **Are static methods and fields polymorphic?** No. The reference type decides.
8. **Is `@Override` needed?** No, but the compiler then finds a wrong name or parameter for you.
9. **What is a covariant return type?** The overriding method returns a subtype.
10. **When does a downcast fail?** When the object is not of that type: ClassCastException. Check with `instanceof`.

### 23. Abstraction and abstract classes (8)

1. **Can an abstract class have no abstract method?** Yes.
2. **Why does it have a constructor if I cannot create it?** The subclass calls it through `super()` to set up the shared fields.
3. **When do you make a method abstract?** When the parent cannot know the answer: how many wheels does "a vehicle" have?
4. **Can an abstract class or method be final?** No: one demands extending, the other forbids it.
5. **What is the template method pattern?** The parent fixes the steps, and the children write the open ones.

### 24. Interfaces (9)

1. **Why do we need interfaces?** So that my code depends on what is done and not on who does it. The worker can be replaced.
2. **Why are interface variables `public static final`?** The contract is visible, has no object, and must not change.
3. **Two interfaces have the same abstract method: a problem?** No. One implementation serves both.
4. **And the same default method?** Compile error until the class overrides it. `A.super.hi()` picks one.
5. **Can an interface extend another?** Yes, even several.
6. **Why were default methods added?** To add methods to old interfaces without breaking the classes.
7. **Are static interface methods inherited?** No. Call them on the interface name.
8. **Why private methods in an interface?** To share code between default methods without making it public. Since Java 9.
9. **Which types of interface are there?** Normal, functional, marker, and also nested and sealed.

### 25. Object class and copies (10)

1. **Which methods come from `Object`?** `toString`, `equals`, `hashCode`, `getClass`, `clone`, `wait`, `notify`, `finalize`.
2. **What if I override `equals` but not `hashCode`?** Equal objects land in different buckets, and HashSet keeps both.
3. **Why does `clone()` need `Cloneable`?** It is a marker for the JVM; without it you get CloneNotSupportedException.
4. **Shallow or deep copy?** Shared inner objects, or copied inner objects.
5. **How do you make a class immutable?** Final class, private final fields, no setters, defensive copies.
6. **`Integer a = 127, b = 127`: is `a == b`? And with 128?** True, because of the cache. With 128 normally false. Use `equals`.

### 26. Inner classes, enums, annotations, lambdas (11)

1. **Which nested classes exist?** Static nested, member inner, local, anonymous.
2. **Can you create an object of an abstract class with `new A() { }`?** No. That creates an object of an unnamed subclass.
3. **Why an enum instead of int constants?** Only valid values are possible, and it can have data and methods.
4. **How do you compare enums?** With `==`. In a `switch` write `case RED`.
5. **Can an enum have a constructor?** Yes, always private. It runs once for each constant.
6. **What is an annotation?** Metadata. It has no effect unless a compiler or framework reads it.
7. **What is a functional interface?** An interface with exactly one abstract method.
8. **When does a lambda need `return`?** When the body is in braces and gives a value.
9. **Lambda or anonymous class?** A lambda for one method. An anonymous class for state, several methods or an abstract class.
10. **What is a method reference?** A lambda that only calls an existing method, such as `String::length`.

### 27. Arrays and strings (12)

1. **What are the drawbacks of arrays?** Fixed size, one type, and costly insert and delete.
2. **What is a jagged array?** A 2D array whose rows have different lengths.
3. **What does `new Student[5]` create?** Five empty places, all null.
4. **What is the string pool?** A store where equal literals share one object.
5. **Why is String immutable?** Pool, security, thread safety, cached hash.
6. **StringBuilder or StringBuffer?** Unsynchronized and fast, or synchronized.

### 28. Exceptions (13)

1. **What is an exception?** An unexpected event that breaks the normal flow of the program.
2. **Exception or Error?** Usually recoverable, or a lack of system resources such as memory.
3. **In which order do you write catch blocks?** Special types first, `Exception` last.
4. **Does `finally` always run?** Yes, except when the JVM stops, for example with `System.exit()`.
5. **What is try-with-resources?** It closes every `AutoCloseable` automatically, in reverse order.
6. **When do you nest a try?** When one step inside a larger risky task needs its own handling.
7. **`throw` or `throws`?** The action, or the declaration.
8. **What is exception propagation?** The exception climbs from caller to caller until someone catches it.
9. **How do you write a custom exception?** Extend `Exception` or `RuntimeException` and pass the message to `super`.

### 29. Generics and collections (14)

1. **Why generics?** The compiler finds wrong types, and you need no casts.
2. **Why is `new T[10]` not allowed?** T is unknown at run time.
3. **What is type erasure?** Generic types are removed after compilation.
4. **Is `List<Integer>` a `List<Number>`?** No. Use `List<? extends Number>` to read from it.
5. **Is Map a Collection?** No. It is a separate interface.
6. **ArrayList or LinkedList?** Fast index access, or cheap changes at the ends.
7. **Why not Vector?** Every method is synchronized, which is slow and often not enough.
8. **How does HashMap handle collisions?** A list in the bucket, a tree when it is long.
9. **Comparable or Comparator?** Natural order inside the class, or other orders outside.
10. **Why does removing in a for-each fail?** Fail-fast iterator: ConcurrentModificationException. Use `removeIf`.

### 30. Files (15)

1. **Does `new File("a.txt")` create a file?** No, only a path. `createNewFile()` creates it.
2. **How do you read file information?** `exists()`, `length()`, `canRead()`, `getAbsolutePath()`.
3. **Byte stream or character stream?** Any file such as an image, or text with an encoding.
4. **How does a copy loop end?** `read()` returns -1.
5. **What is the modern way?** `Path` and `Files`, for example `Files.readString(path)`.
6. **What does `transient` do?** It keeps a field out of serialization.

### 31. Threads (16)

1. **Multitasking or multithreading?** Several programs at once, or several paths in one program with shared memory.
2. **Why Runnable instead of Thread?** The class can still extend another, and the work is separate from the worker.
3. **`start()` or `run()`?** New thread, or ordinary call.
4. **Can a thread be started twice?** No: IllegalThreadStateException.
5. **What are the thread states?** New, Runnable, Blocked, Waiting, Timed waiting, Terminated.
6. **`sleep()` or `join()`?** Wait for a time, or wait for another thread to end.
7. **`sleep()` or `wait()`?** Keeps the lock, or releases it.
8. **How do you stop a thread?** With `interrupt()` or a volatile flag. `stop()` is removed in the newest JDK.
9. **Does high priority mean first?** No, it is only a hint. The default is 5.
10. **What is a daemon thread?** A background thread that does not keep the JVM alive.
11. **What is a race condition?** The result depends on which thread is faster.
12. **Synchronized method or block?** The block locks only the critical lines, so others wait less.
13. **Why `static synchronized`?** Two objects have two locks. The class has one.
14. **What is a deadlock?** Threads waiting for each other's locks in a circle. Take locks in a fixed order.
15. **What do you use in real code?** ExecutorService, atomic classes, concurrent collections, virtual threads.

### 32. Design (17)

1. **Association, aggregation, composition?** Uses, has a part that survives, owns a part that does not.
2. **Why composition over inheritance?** Looser, and the part can be exchanged at run time.
3. **What do low coupling and high cohesion mean?** Classes know little of each other, and each has one clear job.
4. **Give an example of open/closed.** A new payment type is a new class, and the old code stays as it is.
5. **How is Liskov broken?** A Penguin that throws an exception in `fly()`.
6. **What is interface segregation?** Several small interfaces, so nobody writes empty methods.
7. **What is dependency inversion?** The service depends on an interface and receives the implementation.
8. **Factory, Strategy, Observer?** Creates the right class, exchanges an algorithm, informs listeners.

### 33. Python and C++ (18)

1. **What is `self`?** The current object, passed as the first parameter.
2. **Is `__x` private in Python?** Not really: its name is changed to `_Class__x`.
3. **How does Python solve the diamond?** With a fixed search order, the MRO.
4. **What is duck typing?** If the object has the method, it can be used. Its class does not matter.
5. **What are dunder methods?** Special methods such as `__add__` and `__eq__`, called by operators.
6. **Why `virtual` in C++?** Without it the pointer type decides which method runs.
7. **Why a virtual destructor?** So that deleting through a base pointer also cleans up the derived part.
8. **What is a friend?** A function or class that may use private members.
9. **What is virtual inheritance?** The diamond keeps one shared copy of the base class.
10. **Templates or generics?** C++ makes code for each type at compile time. Java erases the type.

## What does it print?

Cover the output and answer first.

### 34. Puzzle 1: fields and methods

```java
class Parent {
    String name = "parent";
    String who() { return "Parent.who"; }
    static String kind() { return "Parent.kind"; }
}
class Child extends Parent {
    String name = "child";
    @Override String who() { return "Child.who"; }
    static String kind() { return "Child.kind"; }

    public static void main(String[] args) {
        Parent p = new Child();
        System.out.println(p.name);
        System.out.println(p.who());
        System.out.println(p.kind());
    }
}
```

```text
parent
Child.who
Parent.kind
```

Only the instance method depends on the object. Fields and static methods depend on the reference type. (7)

### 35. Puzzle 2: the constructor calls an overridden method

```java
class Base {
    Base() { show(); }
    void show() { System.out.println("base"); }
}
class Derived extends Base {
    int x = 10;
    @Override void show() { System.out.println("x = " + x); }

    public static void main(String[] args) {
        new Derived().show();
    }
}
```

```text
x = 0
x = 10
```

The parent's constructor runs before the child's fields are set. Never call an overridable method in a constructor. (3, 7)

### 36. Puzzle 3: overloading with null

```java
class NullCall {
    static void f(Object o) { System.out.println("Object"); }
    static void f(String s) { System.out.println("String"); }

    public static void main(String[] args) {
        f(null);
        Object o = "text";
        f(o);
    }
}
```

```text
String
Object
```

`null` goes to the most specific type. For `o` the **declared** type counts. (7)

### 37. Puzzle 4: finally and return

```java
class FinallyValue {
    static int f() {
        int x = 1;
        try { return x; }
        finally { x = 2; }
    }
    public static void main(String[] args) { System.out.println(f()); }
}
```

```text
1
```

The return value was already saved before `finally` changed `x`. (13)

### 38. Puzzle 5: pass by value

```java
class Swap {
    int v; Swap(int v) { this.v = v; }
    static void change(Swap s) { s.v = 5; s = new Swap(9); }
    public static void main(String[] args) {
        Swap a = new Swap(1);
        change(a);
        System.out.println(a.v);
    }
}
```

```text
5
```

The object was changed; the new reference stayed inside the method. (2)

## Scenario questions

### 39. Your class has a long if-else on the payment type. What do you do?

**Say:** "I introduce a `Payment` interface with a `pay` method and one class for each type. New types then need no changes in the old code. That is open/closed with the Strategy pattern." (17)

### 40. Two objects with the same id appear twice in a HashSet. Why?

**Say:** "Probably `equals` was overridden without `hashCode`, or neither was. Another cause is a mutable field in the hash that changed after insertion." (10)

### 41. A shared counter shows too small a value under load.

**Say:** "`count++` is not atomic, so updates are lost. I use AtomicInteger or synchronize the update." (16)

### 42. A subclass throws an exception in a method that it cannot support.

**Say:** "That breaks Liskov substitution. I would split the interface, or move the method to a more specific type." (17)

### 43. Design a parking lot.

**Say:** "I first clarify floors, vehicle types and payment. Then: `ParkingLot` is composed of floors, floors of spots; `Vehicle` has subclasses; the fee is a strategy. Then I walk through a car entering, parking and paying." (17)

### 44. A method in your parent class is empty, and one child forgot to override it. How do you prevent that?

**Say:** "I make the method abstract, or move it into an interface. Then the compiler refuses a class that does not supply it." (8, 9)

### 45. Two users withdraw the last 5000 from one account at the same time.

**Say:** "Checking and withdrawing must be one step under one lock. If both threads use different account objects for the same data, an object lock does not help; I need one shared lock, and in a real system a database transaction." (16)

### 46. Your program must stop cleanly although a file is missing.

**Say:** "I catch the specific exception where I can decide what to do, tell the user, and let try-with-resources close whatever was open." (13, 15)

## Statements that lose points

| Do not say | Say |
|---|---|
| "Objects are passed by reference" | "The reference is passed by value" |
| "Abstraction is hiding data" | "Hiding implementation; data hiding is encapsulation" |
| "Interfaces have only abstract methods" | "Also default, static and private methods" |
| "Encapsulation is getters and setters" | "Controlled access that keeps the object valid" |
| "The JVM adds a default constructor" | "The compiler does, only if there is none" |
| "Unchecked exceptions happen at run time, checked at compile time" | "Both at run time; the compiler only checks the handling" |
| "Always use inheritance to reuse code" | "Composition first; inheritance for is-a" |

## The night before

1. Say the top 15 aloud, with the examples.
2. Cover the answers of the topic questions, and mark the ones you miss.
3. Do the five puzzles without looking.
4. Draw stack and heap, the exception tree and the thread states.
5. Prepare one real class from your own project, and explain why it is designed that way.
6. Read the ten traps in the cheat sheet.

## More questions: Why OOP, and how Java runs

### 47. What is OOP, and why use it?

**Say:** It models software as objects that keep data and behaviour together. The gains are clearer structure, reuse, and changes that stay local.

### 48. What are the four pillars?

**Say:** Encapsulation, inheritance, polymorphism and abstraction. Be ready with one example for each.

### 49. Is Java 100% object-oriented?

**Say:** No. It has eight primitive types that are not objects, and static members that belong to no object.

### 50. How is OOP different from procedural programming?

**Say:** Procedural code is built from functions on data. OOP is built from objects that own their data.

### 51. What is the difference between JDK, JRE and JVM?

**Say:** The JVM runs bytecode, the JRE adds the libraries, and the JDK adds the compiler and tools.

### 52. Is the JVM platform independent?

**Say:** No. The bytecode is. There is a different JVM for each operating system and processor.

### 53. What does the JIT compiler do?

**Say:** It turns frequently executed bytecode into machine code while the program runs.

### 54. When would you not use OOP?

**Say:** In small scripts, or simple data transformations, where functions are shorter and clearer.

## More questions: Classes, Objects and Memory

### 55. What is the difference between a class and an object?

**Say:** A class is a template and a type. An object is an instance with its own state in the heap.

### 56. What are the ways to create an object?

`new`, `clone()`, deserialisation, and reflection with `Constructor.newInstance()`. Factory methods use one of these inside.

### 57. How many objects are created by `Student s2 = s1;`?

**Say:** None. Only the reference is copied.

### 58. Is Java pass by value or pass by reference?

**Say:** Always by value. For objects, the reference itself is copied.

### 59. What is stored on the stack and in the heap?

**Say:** Frames with local variables and references on the stack; objects and arrays in the heap.

### 60. Why is a local variable not given a default value?

**Say:** The language requires you to assign it, so that a forgotten value is found at compile time.

### 61. Can you force garbage collection?

**Say:** No. `System.gc()` is a hint.

### 62. What causes StackOverflowError?

**Say:** Usually recursion without a base case: frames are pushed until the stack is full.

### 63. What is a memory leak in Java, if there is a GC?

**Say:** Objects you no longer need but still reference, for example in a static list that only grows.

## More questions: Constructors, this and Initialisation Blocks

### 64. Can a constructor be inherited or overridden?

**Say:** No. A child calls it with `super(...)`, but does not receive it as a member.

### 65. Can a constructor be private?

**Say:** Yes: singletons, utility classes and factory methods.

### 66. What if I write `void Student() { }`?

**Say:** It is an ordinary method that happens to share the class name. The compiler still adds a default constructor.

### 67. Can a constructor be static, final or abstract?

**Say:** No. It belongs to object creation, is not inherited, and must have a body.

### 68. Can a constructor throw an exception?

**Say:** Yes. The object is then not returned to the caller.

### 69. Difference between `this` and `this()`?

`this` is a reference to the current object. `this()` is a call to another constructor.

### 70. Why can `this` not be used in a static method?

**Say:** No object is involved, so there is nothing to refer to.

### 71. Default constructor or no-argument constructor?

**Say:** The first is generated by the compiler, the second is written by you.

### 72. Which runs first: static block or `main`?

**Say:** The static block of the class that contains `main`.

### 73. What is recursive constructor invocation?

**Say:** Constructors calling each other in a circle through `this(...)`. It is a compile error.

## More questions: static, final and the Singleton

### 74. Can a static method access instance variables?

**Say:** Not directly. It can through an object reference.

### 75. Can we override a static method?

**Say:** No. Declaring it again in the child hides it.

### 76. Can a top-level class be static?

**Say:** No. Only nested classes can.

### 77. Does `final` make an object immutable?

**Say:** No. It fixes the reference. Immutability needs private final fields, no setters and defensive copies.

### 78. What is a blank final variable?

**Say:** A final field without a value at its declaration, assigned once in the constructor.

### 79. Why is `String` final?

**Say:** For security, for safe sharing in the string pool, and so that a subclass cannot break its immutability.

### 80. How can a singleton be broken?

**Say:** By threads (lazy version), reflection, serialisation and cloning. An enum resists all of them.

### 81. When is a static variable created and removed?

**Say:** At class initialisation, and when the class is unloaded, which is usually at the end of the program.

### 82. Can a constructor be final?

**Say:** No. Constructors are not inherited, so there is nothing to prevent.

## More questions: Encapsulation, Packages and Access Modifiers

### 83. What is encapsulation, in one line?

**Say:** Data and methods in one unit, with direct access to the data restricted.

### 84. How do you achieve it in Java?

**Say:** Private fields, and public methods that validate.

### 85. How do you make a class read-only?

**Say:** Private final fields, a constructor, getters, no setters.

### 86. Data hiding and encapsulation: the same thing?

**Say:** Data hiding is the restriction (`private`). Encapsulation is the wider idea that includes the bundling.

### 87. What is the default access level?

**Say:** Package-private.

### 88. Can a top-level class be private or protected?

**Say:** No. Nested classes can.

### 89. Can you reduce visibility when overriding?

**Say:** No. It must stay the same or become wider.

### 90. Is `java.util.*` slower than importing one class?

**Say:** Not at run time. It affects only name lookup during compilation.

### 91. Can private members be accessed at all from outside?

**Say:** Reflection can, if it is permitted. That is for frameworks, not for normal code.

## More questions: Inheritance and super

### 92. Which class is the parent of all classes in Java?

`java.lang.Object`.

### 93. Can a class extend itself, or two classes?

**Say:** Neither. Cyclic inheritance and multiple class inheritance are compile errors.

### 94. How do you prevent inheritance?

**Say:** Declare the class `final`, use `sealed` to allow only named children (Java 17), or give it only private constructors.

### 95. Can a child access the parent's private field?

**Say:** Not directly. Through an accessible method it can.

### 96. Is `super.super.method()` allowed?

**Say:** No. You can go up only one level.

### 97. What does `Parent p = new Child()` allow?

**Say:** Only the members declared in Parent, with the child's overriding versions.

### 98. What happens if both have a field with the same name?

**Say:** The field is hidden, not overridden. The reference type decides which one you get.

### 99. Can `this()` and `super()` be used together?

**Say:** No, only one of them in a constructor.

### 100. Why is composition often preferred?

**Say:** Looser coupling, easier testing, and behaviour that can be replaced at run time.

## More questions: Polymorphism

### 101. Can we overload `main`?

**Say:** Yes. The JVM still starts with `main(String[])`.

### 102. Can we override a static or private method?

**Say:** No. Static methods are hidden, and private ones are not visible to the child.

### 103. Can constructors be overloaded or overridden?

**Say:** Overloaded yes, overridden no.

### 104. Can an overriding method throw a new checked exception?

**Say:** No. Unchecked exceptions are allowed.

### 105. What is early and late binding?

**Say:** Early: resolved by the compiler (static, final, private, overloaded). Late: resolved by the JVM (overridden).

### 106. What if the child's method is less accessible?

**Say:** Compile error: attempting to assign weaker access privileges.

### 107. Is operator overloading possible in Java?

**Say:** Not for programmers. Only `+` is built in with two meanings: addition and string concatenation.

### 108. What happens if a parent constructor calls an overridden method?

**Say:** The child's version runs before the child's fields are set, so it may see 0 or null. Avoid it.

### 109. Why is polymorphism useful?

**Say:** Calling code depends on the general type, so new behaviour is added with new classes instead of edits.

## More questions: Abstraction and Abstract Classes

### 110. Can an abstract class have a constructor? Why?

**Say:** Yes. It initialises the parent part when a subclass object is created with `super(...)`.

### 111. Can an abstract class have no abstract methods?

**Say:** Yes. This only prevents creating objects of it.

### 112. Can an abstract class have `main`?

**Say:** Yes, and it can be run, because `main` is static.

### 113. Can an abstract class implement an interface without writing its methods?

**Say:** Yes. The first concrete subclass must then implement them.

### 114. Can an abstract class extend a concrete class?

**Say:** Yes. Every abstract class already extends `Object`.

### 115. What does `new Animal() { ... }` do, then?

**Say:** It creates an object of an **anonymous subclass** (chapter 11), not of `Animal` itself.

### 116. Can you have a reference of an abstract class?

**Say:** Yes. That is how polymorphism uses it.

### 117. Abstraction in daily work: an example?

`List` in Java: code works with `List`, and the object may be an `ArrayList` or a `LinkedList`.

## More questions: Interfaces

### 118. Can an interface have a constructor?

**Say:** No. It has no instance state to initialise.

### 119. Can we create an object of an interface?

**Say:** No. `new Runnable() { ... }` creates an anonymous class that implements it.

### 120. Can an interface extend a class?

**Say:** No. Only other interfaces.

### 121. Why must implementing methods be public?

**Say:** They are public in the interface, and overriding may not reduce access.

### 122. Why were default methods added?

**Say:** To let interfaces grow without breaking existing classes.

### 123. Is a class with two identical default methods an error?

**Say:** Yes, until it overrides the method.

### 124. Can an interface be final?

**Say:** No. It exists to be implemented.

### 125. Is `Comparator` functional although it also declares `equals`?

**Say:** Yes. Methods that match public methods of `Object` do not count.

### 126. What is loose coupling, and how do interfaces help?

**Say:** Classes know each other only through a small contract, so either side can change.

## More questions: The Object Class, equals, hashCode and Cloning

### 127. Why override `hashCode` when you override `equals`?

**Say:** Hash-based collections look at the hash first. Equal objects with different hashes would not find each other.

### 128. Can two unequal objects have the same hash code?

**Say:** Yes, that is a collision. `equals` then separates them.

### 129. What does the default `toString()` print?

**Say:** The class name, `@`, and the hash code in hexadecimal.

### 130. `getClass()` or `instanceof` in `equals`?

`getClass()` demands the exact class. `instanceof` also accepts subclasses, which can break symmetry if a subclass adds fields to the comparison.

### 131. Is `Cloneable`'s `clone` method in the interface?

**Say:** No. `Cloneable` is empty; `clone` is in `Object`.

### 132. How do you deep copy a large object graph?

**Say:** Copy constructors for each class, or serialise and deserialise (for example through JSON), which is slower.

### 133. Is a `record` immutable?

**Say:** Its fields are final, but if a component is a mutable list, the list can still change. Copy it in the constructor.

### 134. Why are wrapper objects bad for heavy arithmetic?

**Say:** Every result may create a new object, which costs memory and time.

## More questions: Inner Classes, Enums, Annotations and Lambdas

### 135. Difference between static nested and inner class?

**Say:** The inner class holds a reference to an outer object; the static nested one does not.

### 136. Can an enum extend a class or be extended?

**Say:** It cannot extend a class, because it already extends `Enum`. Other code cannot extend it.

### 137. Can an enum implement an interface?

**Say:** Yes.

### 138. `==` or `equals` for enums?

**Say:** Both work. `==` is safe against null and checked by the compiler.

### 139. Can a lambda replace every anonymous class?

**Say:** No, only those for functional interfaces.

### 140. What does `this` mean in a lambda?

**Say:** The enclosing object. In an anonymous class it is the anonymous object.

### 141. Why must captured variables be effectively final?

**Say:** The lambda keeps a copy of the value. A later change would make the two differ.

### 142. What does `@FunctionalInterface` add?

**Say:** A compile-time check that the interface has exactly one abstract method.

### 143. Can an enum constructor be public?

**Say:** No. It is implicitly private.

## More questions: Arrays and Strings

### 144. Is an array an object in Java?

**Say:** Yes. It lives in the heap and has a `length` field.

### 145. `length`, `length()`, `size()`?

**Say:** Array field, String method, collection method.

### 146. How many objects does `new String("abc")` create?

**Say:** One or two: the new object, and the pooled literal if it was not there yet.

### 147. Why is `char[]` preferred for passwords?

**Say:** It can be overwritten after use. A String stays in memory until it is collected.

### 148. How do you compare two arrays?

`Arrays.equals(a, b)`, or `Arrays.deepEquals` for nested arrays.

### 149. Can array size be negative or changed?

**Say:** A negative size throws `NegativeArraySizeException`. The size never changes.

### 150. Does the enhanced for loop change the array?

**Say:** Assigning to the loop variable does not. Changing the state of an object element does.

### 151. When is StringBuffer the right choice?

**Say:** When several threads append to one buffer, which is rare.

## More questions: Exception Handling

### 152. Can `try` exist without `catch`?

**Say:** Yes, with `finally`, or as try-with-resources.

### 153. When does `finally` not run?

`System.exit()`, a JVM crash, or a thread that never leaves the `try` block.

### 154. What if both `try` and `finally` return a value?

**Say:** The one in `finally` wins. That is bad practice.

### 155. Difference between `final`, `finally` and `finalize`?

**Say:** Modifier, block, and deprecated method. See chapter 4.

### 156. Can an overriding method throw a broader checked exception?

**Say:** No. The same, narrower or none.

### 157. `ClassNotFoundException` or `NoClassDefFoundError`?

**Say:** The first is a checked exception from loading a class by name. The second is an error: the class was present at compile time but is missing at run time.

### 158. What is exception chaining?

**Say:** Wrapping one exception in another as its cause, so that the original trace is kept.

### 159. Is it right to catch `Exception`?

**Say:** Only at the outer edge of a program, to log and return a clean message. Elsewhere it hides bugs.

### 160. What is a suppressed exception?

**Say:** One thrown by `close()` in try-with-resources while another exception is already on its way.

## More questions: Generics and Collections

### 161. Can generics be used with primitives?

**Say:** No. Use the wrapper classes.

### 162. What is type erasure?

**Say:** The compiler removes type arguments after checking, so they do not exist at run time.

### 163. Why does `List<Object> x = new ArrayList<String>()` not compile?

**Say:** Generics are invariant. Otherwise you could add an Integer to a list of strings.

### 164. How does HashSet work?

**Say:** It is a HashMap in which the elements are the keys.

### 165. `Collection` or `Collections`?

**Say:** An interface, and a utility class with static methods.

### 166. `HashMap`, `LinkedHashMap`, `TreeMap`?

**Say:** No order, insertion order, sorted by key.

### 167. Why should map keys be immutable?

**Say:** If a key's hash changes after insertion, the entry can no longer be found.

### 168. `Iterator` or `ListIterator`?

**Say:** ListIterator also goes backwards, adds and replaces. It is only for lists.

### 169. How do you make a list read-only?

`List.of`, `List.copyOf`, or `Collections.unmodifiableList`, which is a view of the original.

## More questions: File Handling

### 170. Does `new File("a.txt")` create a file?

**Say:** No, only a path object.

### 171. How do you append to a file?

`new FileWriter(file, true)`, or `StandardOpenOption.APPEND`.

### 172. Byte stream or character stream for an image?

**Say:** Byte stream.

### 173. Why use a buffer?

**Say:** Fewer system calls: many small reads become a few large ones.

### 174. What does `flush()` do?

**Say:** Pushes buffered data out without closing the stream.

### 175. What happens with a static field in serialization?

**Say:** It is not saved, because it belongs to the class.

### 176. What if the parent class is not Serializable?

**Say:** Its no-argument constructor runs at deserialization, and its fields are reset.

### 177. How do you read a 10 GB file?

**Say:** Line by line or in chunks, never all at once.

## More questions: Multithreading

### 178. Difference between `start()` and `run()`?

`start()` creates a new thread, which calls `run()`. Calling `run()` directly stays in the current thread.

### 179. Can a thread be started twice?

**Say:** No: `IllegalThreadStateException`.

### 180. `Runnable` or `Callable`?

`Runnable.run()` returns nothing. `Callable.call()` returns a value and may throw checked exceptions.

### 181. Why are `wait` and `notify` in `Object`?

**Say:** Because every object can be a lock, and waiting belongs to the lock.

### 182. `sleep` or `wait`?

`sleep` keeps the lock and ends with time. `wait` releases the lock and needs a `notify`; it must be called inside `synchronized`.

### 183. What does `volatile` guarantee?

**Say:** Every thread sees the latest write. It does not make `count++` atomic.

### 184. Can two threads run two different synchronized methods of the same object together?

**Say:** No, both need the same lock. A non-synchronized method can run at the same time.

### 185. How do you stop a thread?

**Say:** With `interrupt()` or a volatile flag.

### 186. What is thread safety?

**Say:** A class behaves correctly when several threads use it, without extra coordination by the callers.

## More questions: Object Relationships, Coupling and SOLID

### 187. Aggregation or composition: department and professor?

**Say:** Usually aggregation: if the department closes, the professor still exists.

### 188. Is composition always better than inheritance?

**Say:** No. For a true is-a relation with a stable parent, inheritance is simple and clear.

### 189. Dependency inversion or dependency injection?

**Say:** Inversion is the principle, injection is a technique to achieve it.

### 190. Which SOLID principle does a large `switch` on type break?

**Say:** Open/closed, because each new type means editing it.

### 191. Which principle does `UnsupportedOperationException` in an override point to?

**Say:** Liskov substitution, and often interface segregation.

### 192. Factory or Builder?

**Say:** Factory decides **which** object to create. Builder decides **how** a complex one is put together.

### 193. What are the drawbacks of Singleton?

**Say:** Hidden global state, harder tests, and tight coupling.

### 194. What is the Law of Demeter?

**Say:** Talk only to your direct friends: avoid `a.getB().getC().doIt()`.

### 195. DRY, KISS, YAGNI?

**Say:** Do not repeat yourself, keep it simple, and do not build what is not needed yet.

## More questions: OOP in Python and C++

### 196. Is `__init__` the constructor?

**Say:** Strictly it is the initialiser. `__new__` creates the object.

### 197. `is` or `==` in Python?

**Say:** Identity, and equality.

### 198. Can Python have truly private members?

**Say:** No. Name mangling only makes accidental access less likely.

### 199. What is a vtable?

**Say:** A table of function pointers for each polymorphic class. The object holds a pointer to it. It is the usual implementation, not a requirement of the standard.

### 200. Why does a C++ base class need a virtual destructor?

**Say:** So that deleting through a base pointer also runs the derived destructor.

### 201. What is object slicing?

**Say:** Copying a derived object into a base **object** loses the derived part. Use references or pointers.

### 202. `struct` or `class` in C++?

**Say:** Only the default access and default inheritance mode differ.

### 203. Does Java have destructors?

**Say:** No. Use `AutoCloseable` with try-with-resources.

### 204. `unique_ptr` or `shared_ptr`?

**Say:** One owner, or several with a reference count.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [OOP in Java (Hindi)](https://www.youtube.com/playlist?list=PLqleLpAMfxGCbdaJ6SoExDfHrTfRDeWeG) by Learn Coding, [Object Oriented Programming](https://www.youtube.com/playlist?list=PL9gnSGHSqcno1G3XjUbwzXHL8_EttOuKk) by Kunal Kushwaha, and [Java tutorial](https://www.youtube.com/playlist?list=PLsyeobzWxl7oa1WO9n4cP3OY9nOtUcZIg) by Telusko, with corrections and additions.

</div>
