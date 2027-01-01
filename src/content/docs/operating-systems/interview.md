---
title: "Operating Systems interview questions"
description: "Operating Systems interview questions: Processes, threads, scheduling, deadlocks, memory and files."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:165}"}]
---

<nav class="doc-tabs" aria-label="Operating Systems documents" data-pagefind-ignore><a href="/operating-systems/handbook/">Handbook</a><a href="/operating-systems/interview/" aria-current="true">Interview</a><a href="/operating-systems/visual/">Visual guide</a><a href="/operating-systems/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Concepts, Linux and GATE topics</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Operating_Systems_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

Questions with short spoken answers, real-life examples and traps.

**Sources:** Gate Smashers 81 and 91, plus questions added from all chapters

Say every answer out loud. Each chapter ends with its own question list too; this set is the one to practise before an interview. Chapter numbers point to the full explanation.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: Operating Systems interview questions" style="--w:931px"><svg id="dd13a9d232433" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 930.578125px;" viewBox="0 0 930.578125 67" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dd13a9d232433{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dd13a9d232433 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dd13a9d232433 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dd13a9d232433 .error-icon{fill:var(--d-fill-3);}#dd13a9d232433 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dd13a9d232433 .edge-thickness-normal{stroke-width:1px;}#dd13a9d232433 .edge-thickness-thick{stroke-width:3.5px;}#dd13a9d232433 .edge-pattern-solid{stroke-dasharray:0;}#dd13a9d232433 .edge-thickness-invisible{stroke-width:0;fill:none;}#dd13a9d232433 .edge-pattern-dashed{stroke-dasharray:3;}#dd13a9d232433 .edge-pattern-dotted{stroke-dasharray:2;}#dd13a9d232433 .marker{fill:var(--d-line);stroke:var(--d-line);}#dd13a9d232433 .marker.cross{stroke:var(--d-line);}#dd13a9d232433 svg{font-family:Inter Variable;font-size:14px;}#dd13a9d232433 p{margin:0;}#dd13a9d232433 .label{font-family:Inter Variable;color:var(--d-text);}#dd13a9d232433 .cluster-label text{fill:var(--d-text);}#dd13a9d232433 .cluster-label span{color:var(--d-text);}#dd13a9d232433 .cluster-label span p{background-color:transparent;}#dd13a9d232433 .label text,#dd13a9d232433 span{fill:var(--d-text);color:var(--d-text);}#dd13a9d232433 .node rect,#dd13a9d232433 .node circle,#dd13a9d232433 .node ellipse,#dd13a9d232433 .node polygon,#dd13a9d232433 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dd13a9d232433 .rough-node .label text,#dd13a9d232433 .node .label text,#dd13a9d232433 .image-shape .label,#dd13a9d232433 .icon-shape .label{text-anchor:middle;}#dd13a9d232433 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dd13a9d232433 .rough-node .label,#dd13a9d232433 .node .label,#dd13a9d232433 .image-shape .label,#dd13a9d232433 .icon-shape .label{text-align:center;}#dd13a9d232433 .node.clickable{cursor:pointer;}#dd13a9d232433 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dd13a9d232433 .arrowheadPath{fill:#0b0b0b;}#dd13a9d232433 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dd13a9d232433 .flowchart-link{stroke:var(--d-line);fill:none;}#dd13a9d232433 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dd13a9d232433 .edgeLabel p{background-color:var(--d-fill-3);}#dd13a9d232433 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd13a9d232433 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dd13a9d232433 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dd13a9d232433 .cluster text{fill:var(--d-text);}#dd13a9d232433 .cluster span{color:var(--d-text);}#dd13a9d232433 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dd13a9d232433 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dd13a9d232433 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dd13a9d232433 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dd13a9d232433 rect.text{fill:none;stroke-width:0;}#dd13a9d232433 .icon-shape,#dd13a9d232433 .image-shape{background-color:var(--d-fill-3);text-align:center;}#dd13a9d232433 .icon-shape p,#dd13a9d232433 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dd13a9d232433 .icon-shape .label rect,#dd13a9d232433 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd13a9d232433 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dd13a9d232433 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dd13a9d232433 .node .neo-node{stroke:var(--d-border);}#dd13a9d232433 [data-look="neo"].node rect,#dd13a9d232433 [data-look="neo"].cluster rect,#dd13a9d232433 [data-look="neo"].node polygon{stroke:url(#dd13a9d232433-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 [data-look="neo"].swimlane.cluster rect{filter:none;}#dd13a9d232433 [data-look="neo"].node path{stroke:url(#dd13a9d232433-gradient);stroke-width:1px;}#dd13a9d232433 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dd13a9d232433 [data-look="neo"].node circle{stroke:url(#dd13a9d232433-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 [data-look="neo"].node circle .state-start{fill:#000000;}#dd13a9d232433 [data-look="neo"].icon-shape .icon{fill:url(#dd13a9d232433-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dd13a9d232433-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dd13a9d232433_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dd13a9d232433_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd13a9d232433_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd13a9d232433_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd13a9d232433_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd13a9d232433_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dd13a9d232433_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M183.141,33.5L187.307,33.5C191.474,33.5,199.807,33.5,207.474,33.5C215.141,33.5,222.141,33.5,225.641,33.5L229.141,33.5" id="dd13a9d232433-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTgzLjE0MDYyNSwieSI6MzMuNX0seyJ4IjoyMDguMTQwNjI1LCJ5IjozMy41fSx7IngiOjIzMy4xNDA2MjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#dd13a9d232433_flowchart-v2-pointEnd)"></path><path d="M436.453,33.5L440.62,33.5C444.786,33.5,453.12,33.5,460.786,33.5C468.453,33.5,475.453,33.5,478.953,33.5L482.453,33.5" id="dd13a9d232433-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6NDM2LjQ1MzEyNSwieSI6MzMuNX0seyJ4Ijo0NjEuNDUzMTI1LCJ5IjozMy41fSx7IngiOjQ4Ni40NTMxMjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#dd13a9d232433_flowchart-v2-pointEnd)"></path><path d="M657.047,33.5L661.214,33.5C665.38,33.5,673.714,33.5,681.38,33.5C689.047,33.5,696.047,33.5,699.547,33.5L703.047,33.5" id="dd13a9d232433-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6NjU3LjA0Njg3NSwieSI6MzMuNX0seyJ4Ijo2ODIuMDQ2ODc1LCJ5IjozMy41fSx7IngiOjcwNy4wNDY4NzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#dd13a9d232433_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dd13a9d232433-flowchart-A-0" data-look="classic" transform="translate(95.5703125, 33.5)"><rect class="basic label-container" style="" x="-87.5703125" y="-25.5" width="175.140625" height="51"></rect><g class="label" style="" transform="translate(-57.5703125, -10.5)"><rect></rect><foreignObject width="115.140625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Define it: one line</p></span></div></foreignObject></g></g><g class="node default" id="dd13a9d232433-flowchart-B-1" data-look="classic" transform="translate(334.796875, 33.5)"><rect class="basic label-container" style="" x="-101.65625" y="-25.5" width="203.3125" height="51"></rect><g class="label" style="" transform="translate(-71.65625, -10.5)"><rect></rect><foreignObject width="143.3125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Example from real life</p></span></div></foreignObject></g></g><g class="node default" id="dd13a9d232433-flowchart-C-2" data-look="classic" transform="translate(571.75, 33.5)"><rect class="basic label-container" style="" x="-85.296875" y="-25.5" width="170.59375" height="51"></rect><g class="label" style="" transform="translate(-55.296875, -10.5)"><rect></rect><foreignObject width="110.59375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Trade-off or trap</p></span></div></foreignObject></g></g><g class="node default" id="dd13a9d232433-flowchart-D-3" data-look="classic" transform="translate(814.8125, 33.5)"><rect class="basic label-container" style="" x="-107.765625" y="-25.5" width="215.53125" height="51"></rect><g class="label" style="" transform="translate(-77.765625, -10.5)"><rect></rect><foreignObject width="155.53125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Where you have used it</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dd13a9d232433-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dd13a9d232433-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dd13a9d232433-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

> **Two rules:** Never invent project experience; the next question will be about it. If you do not know, say what you do know and reason aloud.

## The top 15 to practise

### 1. What is an operating system?

**Say:** "System software that sits between programs and hardware. It manages CPU, memory, files and devices, and keeps programs from harming each other." (1)

**Real-life example:** a hotel manager who assigns rooms, staff and keys, so guests never deal with the plumbing.

### 2. What is the difference between a process and a thread?

**Say:** "A process has its own memory. Threads live inside a process and share its code, data, heap and files, but each has its own stack and registers. Threads are cheaper; processes are safer." (3, 5)

**Real-life example:** separate houses, against people sharing one house.

### 3. What happens in a context switch?

**Say:** "The kernel saves the running task's registers in its PCB and loads another's. No user work is done meanwhile, and the caches become less useful, so too many switches hurt." (3)

**Real-life example:** leaving maths homework for history: you must note where you stopped and find your place again.

### 4. Explain the process states.

**Say:** "New, ready, running, waiting, terminated. Ready means it only lacks the CPU. Waiting means it needs an event, and afterwards it returns to ready." (3)

**Real-life example:** a patient: registered, in the waiting room, with the doctor, sent for a test, discharged.

### 5. What is a system call?

**Say:** "A controlled request from a program to the kernel, such as `read` or `fork`. It traps into kernel mode, the kernel checks and does the work, then returns." (2)

**Real-life example:** filling a slip at the bank; only the cashier opens the safe.

### 6. Compare the scheduling algorithms.

**Say:** "FCFS is simple but has the convoy effect. SJF and SRTF give low waiting time but need the burst length and can starve long jobs. Round robin is fair and responsive. Priority needs aging. MLFQ adapts to behaviour." (6, 7)

**Real-life example:** a normal queue, an express counter, and taking turns on a swing.

### 7. What is a race condition?

**Say:** "The result depends on the timing of threads that share data, with at least one writing. `count++` is a read, an add and a write, so two threads can lose an update." (8)

**Real-life example:** two agents see one free seat and both sell it.

### 8. What is the difference between a mutex and a semaphore?

**Say:** "A mutex is a lock with an owner. A semaphore is a counter that any thread can signal. I use a mutex to protect data, and a semaphore to count resources or signal an event." (9)

**Real-life example:** the only key to a room, against the free-space counter of a car park.

### 9. What is a deadlock, and what conditions cause it?

**Say:** "A set of processes waiting for each other forever. It needs mutual exclusion, hold and wait, no preemption and circular wait together." (11)

**Real-life example:** two cars meet on a one-lane bridge and neither reverses.

### 10. How do you prevent deadlock in code?

**Say:** "I take locks in one global order, hold them briefly, and use a timeout where order is impossible. That breaks circular wait." (11)

**Real-life example:** in a money transfer, always lock the lower account number first.

### 11. What is virtual memory?

**Say:** "Each process gets its own large address space, and only the pages in use are kept in RAM. The rest stay on disk until needed." (14)

**Real-life example:** a small desk with the current books, and a big cupboard for the others.

### 12. What is paging, and why use it?

**Say:** "Memory is cut into fixed-size pages and frames, and a page table maps one to the other. A process need not be contiguous, so external fragmentation disappears." (13)

**Real-life example:** a group that sits in any free cinema seats, with a list of who sits where.

### 13. What is a page fault?

**Say:** "The program uses a page that is not in RAM. The kernel finds a frame, loads the page, updates the table and restarts the instruction. If the address is invalid, the process gets a segmentation fault." (14)

**Real-life example:** the shop fetches an item from the warehouse because the shelf is empty.

### 14. What is thrashing?

**Say:** "The system spends more time paging than working, because processes do not have enough frames for their working sets. Run fewer processes or add memory." (14)

**Real-life example:** a tiny kitchen counter where you keep putting things away to make space.

### 15. Internal or external fragmentation?

**Say:** "Internal is unused space inside an allocated block. External is enough free space in total, but in scattered pieces." (12)

**Real-life example:** a half-empty box, against a car park with single gaps when a bus arrives.

## Follow-up questions

### 16. Why is a thread switch cheaper than a process switch?

**Say:** "The address space does not change, so the page tables and TLB entries stay valid."

### 17. Can threads of one process read each other's stacks?

**Say:** "Each has its own stack, but they share one address space, so with a pointer it is technically possible. It is unsafe."

### 18. What does copy-on-write do for `fork`?

**Say:** "Parent and child share pages until one of them writes, and only that page is copied. So `fork` followed by `exec` is cheap."

### 19. Zombie or orphan?

**Say:** "A zombie has finished but its parent has not collected its status. An orphan is still running after its parent ended, and init adopts it."

### 20. What is the difference between concurrency and parallelism?

**Say:** "Concurrency is several tasks in progress. Parallelism is several running at the same instant, which needs more than one core."

### 21. When would you use a spinlock?

**Say:** "When the wait is shorter than the cost of sleeping and waking, on a multicore machine. Mostly inside kernels."

### 22. Why wait on a condition variable in a loop?

**Say:** "Spurious wakeups happen, and another thread may have changed the state before I run again."

### 23. What is priority inversion?

**Say:** "A high priority task waits for a lock held by a low one, while a medium one keeps the low one off the CPU. Priority inheritance fixes it."

### 24. Is an unsafe state a deadlock?

**Say:** "No. It means that a deadlock is possible, because no safe order is guaranteed."

### 25. Why don't operating systems use Banker's algorithm?

**Say:** "Processes do not know their maximum need in advance, and checking every request is costly."

### 26. What does the TLB do?

**Say:** "It caches recent page-to-frame translations, so most accesses do not need an extra read of the page table."

### 27. Why use multilevel page tables?

**Say:** "A flat table for a 32-bit space with 4 KB pages has about a million entries per process. With levels, unused regions need no inner table."

### 28. What is Belady's anomaly?

**Say:** "With FIFO, more frames can cause more page faults. LRU and Optimal never do this."

### 29. How would you implement an LRU cache?

**Say:** "A hash map for finding the node and a doubly linked list for the order. Both `get` and `put` are O(1)." (14)

### 30. What is stored in an inode?

**Say:** "Size, owner, permissions, times and block pointers. Not the name; that is in the directory."

### 31. Hard link or symbolic link?

**Say:** "A hard link is another name for the same inode, so data survives if the first name is deleted. A symbolic link stores a path and breaks if the target goes."

### 32. Why is SCAN called the elevator algorithm?

**Say:** "The head serves requests in one direction, then turns back, like a lift."

### 33. Paging or segmentation?

**Say:** "Paging uses fixed sizes and is invisible to the programmer. Segmentation uses logical parts of different sizes, such as code and stack."

### 34. Monolithic or microkernel?

**Say:** "Monolithic is faster because services call each other directly in the kernel. A microkernel is more robust because drivers run outside it, but it passes more messages."

### 35. Virtual machine or container?

**Say:** "A VM runs its own kernel on virtual hardware. A container is a group of isolated processes on the host's kernel: lighter, with weaker isolation."

## The Gate Smashers list

:::note[From the lectures]{icon="open-book"}
**Gate Smashers 91** is a last-minute list of the 15 most likely topics. Before those, it says, know what an OS is, what it is responsible for, and the basics of Windows, Linux and Android.
:::

| Topic | The point made in the lecture |
|---|---|
| Process states, PCB | Five states plus two suspended ones; a thread has three |
| Mutex, binary semaphore | Mutex locks, semaphore signals |
| Process, thread | A thread is a lightweight process |
| Monolithic, microkernel | All services in the kernel, or drivers moved to user space |
| System calls | Know some names: `fork`, `read`, `write`, `open` |
| Demand paging | Bring in only the pages that are needed |
| Virtual memory | The user feels that main memory is very large |
| `chmod` | Read, write, execute for user, group, others |
| Paging, segmentation | Fixed pieces, or pieces based on the code |
| Fragmentation | 8 KB in a 10 KB block wastes 2 KB inside |
| Preemptive or not | Can a running process go back to ready? |
| Deadlock | P1 holds R1 and wants R2; P2 holds R2 and wants R1 |
| Multiprogramming, multitasking | Many in RAM, then many sharing the CPU |
| Spatial, temporal locality | Neighbours next, or the same one again |
| Virus, worm, trojan, spyware | Four kinds of malware |

### 36. Spatial or temporal locality?

**Say:** "Temporal: what I used just now, I will probably use again, like a loop counter. Spatial: what lies next to it comes next, like the next array element. Caches and paging work because of both."

**Real-life example:** you reread the same recipe line (temporal), then read the line below it (spatial).

### 37. What is demand paging?

**Say:** "A page is loaded only when the program first touches it. It saves memory and start-up time, at the cost of a page fault on the first use." (14)

**Real-life example:** a waiter brings each dish when you order it, not the entire menu.

### 38. Virus, worm, trojan or spyware?

**Say:** "All are malware. A virus attaches to files and spreads when they run. A worm copies itself over the network. A trojan looks like a genuine program and does not copy itself. Spyware secretly collects data such as passwords." (17)

**Real-life example:** a trojan is a gift box with a thief inside.

## Find the mistake

Interviewers like to say something wrong and watch you.

| Claim | Correct answer |
|---|---|
| "`exec` creates a process" | It replaces the program in the same process |
| "A cycle in the graph always means deadlock" | Only when every resource has one instance |
| "More threads are always faster" | Switching and lock contention can make it slower |
| "`kill -9` removes a zombie" | It is already dead; the parent must reap it |
| "An in-process lock protects all my servers" | Each server has its own memory; use the database or a distributed lock |
| "`write` returned, so the data is on disk" | It may still be in the page cache; use `fsync` |
| "RAID is a backup" | A deleted file is deleted on every disk |
| "Best fit is the best" | It searches longer and leaves tiny holes |

## Scenario questions

### 39. The server is slow. What do you check?

**Say:** "I measure first: CPU and load with `top`, memory with `free -h`, disk with `iostat` and `df -h`, connections with `ss`. Then I look at the logs and the resource that is full."

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 39. The server is slow. What do you check?" style="--w:1166px"><svg id="d47511380d171" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 1166.46875px;" viewBox="0 0 1166.46875 210" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d47511380d171{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d47511380d171 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d47511380d171 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d47511380d171 .error-icon{fill:var(--d-fill-3);}#d47511380d171 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d47511380d171 .edge-thickness-normal{stroke-width:1px;}#d47511380d171 .edge-thickness-thick{stroke-width:3.5px;}#d47511380d171 .edge-pattern-solid{stroke-dasharray:0;}#d47511380d171 .edge-thickness-invisible{stroke-width:0;fill:none;}#d47511380d171 .edge-pattern-dashed{stroke-dasharray:3;}#d47511380d171 .edge-pattern-dotted{stroke-dasharray:2;}#d47511380d171 .marker{fill:var(--d-line);stroke:var(--d-line);}#d47511380d171 .marker.cross{stroke:var(--d-line);}#d47511380d171 svg{font-family:Inter Variable;font-size:14px;}#d47511380d171 p{margin:0;}#d47511380d171 .label{font-family:Inter Variable;color:var(--d-text);}#d47511380d171 .cluster-label text{fill:var(--d-text);}#d47511380d171 .cluster-label span{color:var(--d-text);}#d47511380d171 .cluster-label span p{background-color:transparent;}#d47511380d171 .label text,#d47511380d171 span{fill:var(--d-text);color:var(--d-text);}#d47511380d171 .node rect,#d47511380d171 .node circle,#d47511380d171 .node ellipse,#d47511380d171 .node polygon,#d47511380d171 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d47511380d171 .rough-node .label text,#d47511380d171 .node .label text,#d47511380d171 .image-shape .label,#d47511380d171 .icon-shape .label{text-anchor:middle;}#d47511380d171 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d47511380d171 .rough-node .label,#d47511380d171 .node .label,#d47511380d171 .image-shape .label,#d47511380d171 .icon-shape .label{text-align:center;}#d47511380d171 .node.clickable{cursor:pointer;}#d47511380d171 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d47511380d171 .arrowheadPath{fill:#0b0b0b;}#d47511380d171 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d47511380d171 .flowchart-link{stroke:var(--d-line);fill:none;}#d47511380d171 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d47511380d171 .edgeLabel p{background-color:var(--d-fill-3);}#d47511380d171 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d47511380d171 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d47511380d171 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d47511380d171 .cluster text{fill:var(--d-text);}#d47511380d171 .cluster span{color:var(--d-text);}#d47511380d171 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d47511380d171 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d47511380d171 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d47511380d171 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d47511380d171 rect.text{fill:none;stroke-width:0;}#d47511380d171 .icon-shape,#d47511380d171 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d47511380d171 .icon-shape p,#d47511380d171 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d47511380d171 .icon-shape .label rect,#d47511380d171 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d47511380d171 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d47511380d171 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d47511380d171 .node .neo-node{stroke:var(--d-border);}#d47511380d171 [data-look="neo"].node rect,#d47511380d171 [data-look="neo"].cluster rect,#d47511380d171 [data-look="neo"].node polygon{stroke:url(#d47511380d171-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d47511380d171 [data-look="neo"].swimlane.cluster rect{filter:none;}#d47511380d171 [data-look="neo"].node path{stroke:url(#d47511380d171-gradient);stroke-width:1px;}#d47511380d171 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d47511380d171 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d47511380d171 [data-look="neo"].node circle{stroke:url(#d47511380d171-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d47511380d171 [data-look="neo"].node circle .state-start{fill:#000000;}#d47511380d171 [data-look="neo"].icon-shape .icon{fill:url(#d47511380d171-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d47511380d171 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d47511380d171-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d47511380d171 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d47511380d171_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d47511380d171_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d47511380d171_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d47511380d171_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d47511380d171_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d47511380d171_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d47511380d171_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d47511380d171_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d47511380d171_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d47511380d171_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d47511380d171_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d47511380d171_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M496.152,43.195L434.157,51.746C372.161,60.297,248.171,77.398,186.175,92.949C124.18,108.5,124.18,122.5,124.18,129.5L124.18,136.5" id="d47511380d171-L_S_C1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S_C1_0" data-points="W3sieCI6NDk2LjE1MjM0Mzc1LCJ5Ijo0My4xOTQ3ODYyMTA3OTUwMX0seyJ4IjoxMjQuMTc5Njg3NSwieSI6OTQuNX0seyJ4IjoxMjQuMTc5Njg3NSwieSI6MTQwLjV9XQ==" data-look="classic" marker-end="url(#d47511380d171_flowchart-v2-pointEnd)"></path><path d="M502.889,59L488.143,64.917C473.397,70.833,443.906,82.667,429.16,95.583C414.414,108.5,414.414,122.5,414.414,129.5L414.414,136.5" id="d47511380d171-L_S_M1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S_M1_0" data-points="W3sieCI6NTAyLjg4ODk5MjA1OTQyNjI0LCJ5Ijo1OX0seyJ4Ijo0MTQuNDE0MDYyNSwieSI6OTQuNX0seyJ4Ijo0MTQuNDE0MDYyNSwieSI6MTQwLjV9XQ==" data-look="classic" marker-end="url(#d47511380d171_flowchart-v2-pointEnd)"></path><path d="M629.994,59L644.74,64.917C659.485,70.833,688.977,82.667,703.723,93.833C718.469,105,718.469,115.5,718.469,120.75L718.469,126" id="d47511380d171-L_S_D1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S_D1_0" data-points="W3sieCI6NjI5Ljk5MzgyMDQ0MDU3MzgsInkiOjU5fSx7IngiOjcxOC40Njg3NSwieSI6OTQuNX0seyJ4Ijo3MTguNDY4NzUsInkiOjEzMH1d" data-look="classic" marker-end="url(#d47511380d171_flowchart-v2-pointEnd)"></path><path d="M636.73,42.78L702.02,51.4C767.31,60.02,897.889,77.26,963.179,91.13C1028.469,105,1028.469,115.5,1028.469,120.75L1028.469,126" id="d47511380d171-L_S_L_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S_L_0" data-points="W3sieCI6NjM2LjczMDQ2ODc1LCJ5Ijo0Mi43ODAwNDEyNTgzODA2MX0seyJ4IjoxMDI4LjQ2ODc1LCJ5Ijo5NC41fSx7IngiOjEwMjguNDY4NzUsInkiOjEzMH1d" data-look="classic" marker-end="url(#d47511380d171_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(124.1796875, 94.5)"><g class="label" data-id="L_S_C1_0" transform="translate(-14.796875, -10.5)"><foreignObject width="29.59375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>CPU</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(414.4140625, 94.5)"><g class="label" data-id="L_S_M1_0" transform="translate(-27.2265625, -10.5)"><foreignObject width="54.453125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>memory</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(718.46875, 94.5)"><g class="label" data-id="L_S_D1_0" transform="translate(-13.5234375, -10.5)"><foreignObject width="27.046875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>disk</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(1028.46875, 94.5)"><g class="label" data-id="L_S_L_0" transform="translate(-16.5546875, -10.5)"><foreignObject width="33.109375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>none</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d47511380d171-flowchart-S-0" data-look="classic" transform="translate(566.44140625, 33.5)"><rect class="basic label-container" style="" x="-70.2890625" y="-25.5" width="140.578125" height="51"></rect><g class="label" style="" transform="translate(-40.2890625, -10.5)"><rect></rect><foreignObject width="80.578125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>What is full?</p></span></div></foreignObject></g></g><g class="node default" id="d47511380d171-flowchart-C1-2" data-look="classic" transform="translate(124.1796875, 166)"><rect class="basic label-container" style="" x="-116.1796875" y="-25.5" width="232.359375" height="51"></rect><g class="label" style="" transform="translate(-86.1796875, -10.5)"><rect></rect><foreignObject width="172.359375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Find the process, profile it</p></span></div></foreignObject></g></g><g class="node default" id="d47511380d171-flowchart-M1-4" data-look="classic" transform="translate(414.4140625, 166)"><rect class="basic label-container" style="" x="-124.0546875" y="-25.5" width="248.109375" height="51"></rect><g class="label" style="" transform="translate(-94.0546875, -10.5)"><rect></rect><foreignObject width="188.109375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Leak, big cache or thrashing</p></span></div></foreignObject></g></g><g class="node default" id="d47511380d171-flowchart-D1-6" data-look="classic" transform="translate(718.46875, 166)"><rect class="basic label-container" style="" x="-130" y="-36" width="260" height="72"></rect><g class="label" style="" transform="translate(-100, -21)"><rect></rect><foreignObject width="200" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;"><span class="nodeLabel"><p>Slow queries, logs, random I/O</p></span></div></foreignObject></g></g><g class="node default" id="d47511380d171-flowchart-L-8" data-look="classic" transform="translate(1028.46875, 166)"><rect class="basic label-container" style="" x="-130" y="-36" width="260" height="72"></rect><g class="label" style="" transform="translate(-100, -21)"><rect></rect><foreignObject width="200" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;"><span class="nodeLabel"><p>Locks, or a slow network service</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d47511380d171-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d47511380d171-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d47511380d171-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

### 40. The program hangs and CPU is near zero.

**Say:** "Every thread is waiting, so I suspect a deadlock or blocked I/O. I take a thread dump and look for two threads that each hold a lock the other wants."

### 41. The program hangs and CPU is at 100%.

**Say:** "That points to an endless loop, a busy wait or a livelock. A profiler or a few stack samples show where."

### 42. Memory grows until the process is killed.

**Say:** "I check for a leak: a cache without a limit, listeners never removed, or objects still referenced. I compare two heap snapshots. On Linux, the OOM killer leaves a message in the kernel log."

### 43. Two users buy the last item at the same time.

**Say:** "It is a race. I make the check and the update one atomic step, for example an SQL `UPDATE` with `WHERE stock > 0`, and look at the affected row count."

### 44. You must call 1,000 slow web services.

**Say:** "This is I/O-bound, so async code or a limited thread pool. More processes would not help, because the CPU is idle anyway."

### 45. You must resize 1,000 images.

**Say:** "This is CPU-bound, so about one worker per core. In standard Python, I use processes because of the GIL."

### 46. You see "too many open files".

**Say:** "The process has used all its file descriptors. I look for files or sockets that are never closed, and only then raise the limit."

### 47. How do you stop a service safely?

**Say:** "On SIGTERM it stops taking new work, finishes current requests, closes connections and exits. SIGKILL gives it no chance to do so."

### 48. What happens when you type `ls`?

**Say:** "The shell forks. The child calls `exec` to become `ls`, whose pages load on demand. It reads the directory with system calls and writes the names. It exits, and the shell collects it with `wait`."

## Quick numericals

Solve each one before reading the answer.

| No. | Question |
|---|---|
| 1 | How many processes exist after `fork(); fork(); fork();`? |
| 2 | Bursts 24, 3, 3 arrive at 0 in that order. FCFS average waiting time? |
| 3 | The same jobs with SJF? |
| 4 | A semaphore starts at 7; 20 waits and 15 signals complete. Final value? |
| 5 | 3 processes each need up to 4 units. Units needed to rule out deadlock? |
| 6 | 32-bit address, 4 KB pages, 4-byte entries. Size of a flat page table? |
| 7 | TLB 20 ns, memory 100 ns, hit ratio 80%. Average access time? |
| 8 | A disk turns at 7200 RPM. Average rotational latency? |
| 9 | 4 KB blocks and 4-byte pointers. How much data does one single indirect block reach? |
| 10 | String 1 2 3 4 1 2 5 1 2 3 4 5 with FIFO. Faults with 3 and with 4 frames? |
| 11 | SRTF: arrivals 0, 2, 6 and bursts 10, 20, 30. Context switches, not counting the start and the end? (Gate Smashers 81) |

### 49. Answers

| No. | Answer | Working |
|---|---|---|
| 1 | 8 | 2^3, including the original |
| 2 | 17 | (0 + 24 + 27) / 3 |
| 3 | 3 | (0 + 3 + 6) / 3 |
| 4 | 2 | 7 − 20 + 15 |
| 5 | 10 | 3 × (4 − 1) + 1 |
| 6 | 4 MB | 2^20 entries × 4 bytes |
| 7 | 140 ns | 0.8 × 120 + 0.2 × 220 |
| 8 | 4.17 ms | Half of 60 / 7200 seconds |
| 9 | 4 MB | 1024 pointers × 4 KB |
| 10 | 9 and 10 | Belady's anomaly |
| 11 | 2 | P1 0-10, P2 10-30, P3 30-60; no arrival is shorter than what remains |

## Question bank: every chapter

These are the question lists from the end of each chapter, collected so that no topic is missed. Some overlap with the questions above.

### 50. Chapter 1: Introduction and types of operating systems

**1. What is an operating system?**

System software that manages hardware resources and gives applications a convenient, safe environment. It is the interface between user programs and hardware.

**2. What goes wrong without one?**

One app can take all resources, each app must include its own hardware code, and there is no isolation or memory protection.

**3. Is the kernel the same as the OS?**

No. The kernel is the privileged core. The OS also includes the shell, libraries and system programs.

**4. Multiprogramming versus multitasking?**

Both keep several jobs in memory. Multiprogramming switches when a job blocks or ends. Multitasking also switches when a time slice ends, which improves response time.

**5. Multitasking versus multiprocessing?**

Multitasking can run on one CPU by switching quickly. Multiprocessing needs two or more CPUs or cores and gives true parallelism.

**6. What happens on an interrupt?**

The CPU saves the current state, jumps to the interrupt service routine, runs it, restores the state and resumes.

**7. Why use DMA?**

It moves a full block between device and memory without passing each byte through the CPU. There is one interrupt per block, not one per byte.

**8. Device controller versus device driver?**

The controller is hardware attached to the bus. The driver is OS software that talks to it and offers a uniform interface.

**9. Why have both RAM and disk?**

RAM is fast but small, costly and volatile. Disk is slow but large, cheap and permanent. Programs are stored on disk and loaded into RAM to run.

**10. What is a context switch?**

Saving the state of the running process in its PCB and restoring the state of another, so each can continue later from the same point.

**11. Symmetric versus asymmetric multiprocessing?**

In symmetric, all processors are peers and run any task. In asymmetric, a master processor assigns work to the others.

**12. Hard versus soft real time?**

In hard real time a missed deadline is a system failure. In soft real time it only lowers quality.

### 51. Chapter 2: OS structure, system calls and booting

**1. What is a system call?**

A controlled way for a user program to request a service from the kernel. It causes a trap, and the CPU enters kernel mode.

**2. Is `printf` a system call?**

No. It is a C library function. It formats and buffers the text and uses the `write` system call.

**3. Why do we need two modes?**

So that a faulty or malicious program cannot control hardware or damage the OS and other programs.

**4. Mode switch versus context switch?**

A mode switch changes the privilege level within one process. A context switch changes the running process and must save and restore its state.

**5. Name the types of system calls.**

Process control, file, device, information and communication. Protection is often added as a sixth.

**6. Monolithic versus microkernel?**

Monolithic keeps all services in kernel space: fast but less isolated. A microkernel keeps only the essentials: more reliable, but with message-passing overhead.

**7. Which kind of kernel does Linux have?**

Monolithic, with loadable modules.

**8. What is policy versus mechanism?**

Policy is what to do, mechanism is how to do it. The length of a time slice is policy, the timer is mechanism.

**9. What happens when you press the power button?**

Firmware starts, runs POST, finds the bootloader through the MBR or EFI partition, the bootloader loads the kernel, and the kernel starts the first user process.

**10. BIOS versus UEFI?**

UEFI is the newer firmware. BIOS reads the bootloader from the MBR. UEFI reads it from the EFI system partition.

**11. Why can a 32-bit system use only 4 GB of RAM?**

A 32-bit address can name 2^32 different bytes, which is 4 GB.

**12. Virtual machine versus container?**

A VM has its own kernel on virtual hardware. A container shares the host's kernel, so it is lighter but less isolated.

**13. Linker versus loader?**

The linker creates the executable from object files. The loader places the executable in memory to run.

**14. Is the shell part of the kernel?**

Usually not. In UNIX and Windows it is a user program that reads commands and uses system calls.

### 52. Chapter 3: Processes

**1. What is the difference between a program and a process?**

A program is a passive file on disk. A process is a program in execution with its own memory, registers and resources.

**2. Name the process states.**

New, ready, running, waiting and terminated. Swapping adds suspend ready and suspend wait.

**3. Can a process move from waiting to running directly?**

No. It becomes ready first, and the short-term scheduler then chooses it.

**4. What is in a PCB?**

PID, state, program counter, registers, scheduling, memory, accounting and I/O information.

**5. Which scheduler controls the degree of multiprogramming?**

The long-term scheduler. The medium-term scheduler can reduce it by swapping.

**6. Why is a context switch overhead?**

The CPU only saves and restores state. No user process makes progress. Cold caches add an indirect cost.

**7. What does fork return?**

0 in the child, the child's PID in the parent, and a negative value on failure.

**8. How does exec differ from fork?**

exec replaces the program inside the same process and keeps the PID. fork makes a new process with the same program.

**9. How many processes exist after four consecutive forks?**

2^4 = 16 in total, 15 of them new.

**10. Zombie or orphan: which one is harmful?**

Zombies, if they pile up, because they fill the process table. Orphans are adopted by init.

**11. Can you kill a zombie with `kill -9`?**

No, it is already dead. Make the parent call `wait`, or end the parent.

**12. What happens if a program recurses without a base case?**

Each call adds a stack frame until the stack limit is passed and the process crashes with a stack overflow.

### 53. Chapter 4: Inter-Process Communication, Sockets and RPC

**1. Why do processes need IPC?**

Their address spaces are isolated. Cooperating processes need a controlled way to share data.

**2. Shared memory or message passing: which is faster and why?**

Shared memory. After setup, data is read and written directly without a system call or a copy through the kernel.

**3. Who synchronizes access to shared memory?**

The processes themselves, for example with semaphores or mutexes. The OS does not do it.

**4. In a bounded buffer, when does each side wait?**

The producer when it is full, the consumer when it is empty.

**5. What is the difference between direct and indirect communication?**

Direct names the process. Indirect names a mailbox that the processes share.

**6. What happens to a process-owned mailbox when the process ends?**

It disappears. An OS-owned mailbox continues to exist.

**7. What is a rendezvous?**

Both send and receive are blocking, so sender and receiver meet. (In RPC, the *rendezvous daemon* is a different thing: the matchmaker.)

**8. What identifies a socket, and what identifies a TCP connection?**

A socket: IP address and port. A connection: the pair of sockets at both ends.

**9. What does a stub do?**

It stands in for the remote procedure on the client: finds the port, marshals parameters, sends the message and returns the result.

**10. Why is XDR needed?**

Client and server may represent data differently, for example in byte order.

**11. An RPC timed out. Did it run?**

Unknown. The request, the reply or the server may have failed. Retry safely with a request ID.

**12. What is a matchmaker?**

A daemon on a fixed port that returns the port number of the RPC the client asks for.

### 54. Chapter 5: Threads and Concurrency

**1. What does each thread own, and what does it share?**

It owns a thread ID, program counter, registers and stack. It shares code, data, heap and open files.

**2. Why is a thread called a lightweight process?**

It is created inside an existing process and shares its memory, so creating and switching it is cheap.

**3. Why is a thread context switch faster than a process switch?**

The address space stays the same. Only the registers, program counter and stack change, and the cache remains useful.

**4. Concurrency or parallelism: what is the difference?**

Concurrency is several tasks in progress. Parallelism is several tasks executing at the same instant, which needs several cores.

**5. Is multithreading useful on one core?**

Not for pure calculation. Yes for responsiveness and for I/O-bound work.

**6. A user-level thread makes a blocking call. What happens?**

The kernel sees only one process, so the entire process blocks.

**7. Which model do Linux and Windows use?**

One-to-one. Each user thread has its own kernel thread.

**8. Do kernel-level threads share the code segment?**

Yes. Both user-level and kernel-level threads share code and data.

**9. How many threads should a pool have?**

For CPU-bound work, about the number of cores. For I/O-bound work more, estimated by cores × (1 + wait / CPU time), and then measured.

**10. What happens when one of five threads calls `exec`?**

The entire process, with all five threads, is replaced by the new program.

**11. What does `fork` copy in a multithreaded Linux program?**

Only the calling thread. The memory is copied, including locks that other threads held.

**12. Asynchronous or deferred cancellation?**

Deferred. The thread stops at a safe point and releases its resources.

**13. Why does a C++ program abort if you forget `join`?**

Destroying a joinable `std::thread` calls `std::terminate`.

**14. When would you choose processes over threads?**

When you need isolation, security or crash protection, or for CPU-bound work in standard Python.

### 55. Chapter 6: CPU Scheduling Basics, FCFS, SJF and SRTF

1. **Why do we need CPU scheduling?** Processes often wait for I/O. Giving the CPU to another ready process keeps it busy, which raises utilisation and throughput.

2. **What is the difference between the scheduler and the dispatcher?** The scheduler chooses the next process. The dispatcher performs the switch. The time it takes is the dispatch latency.

3. **When is scheduling called non-preemptive?** When decisions happen only as a process moves from running to waiting, or terminates.

4. **What is the convoy effect?** Short processes wait behind one long process that holds the CPU. It is typical of FCFS and raises the average waiting time.

5. **What is the difference between waiting time and response time?** Waiting time is all the time spent in the ready queue. Response time is only the wait before the first CPU turn. They are equal in non-preemptive scheduling without I/O.

6. **Why is SJF called optimal?** For jobs that are all available together, it gives the lowest possible average waiting time. With arrivals over time, SRTF is optimal.

7. **Then why is SJF not used directly?** The next burst length is not known. It can only be predicted, for example with exponential averaging.

8. **How are ties broken in SJF?** By arrival time (FCFS), and then by the smaller process ID.

9. **Can FCFS cause starvation?** Not if every process finishes. A process may wait long, but its turn comes. If the running process never ends or never waits, the others are stuck.

10. **What problem does preemption bring for shared data?** A process may be stopped in the middle of an update, and another may read inconsistent data. Synchronisation is needed (chapter 8).

11. **Is a high CPU utilisation always good?** A real system runs at about 40 to 90%. Very close to 100%, queues grow and response becomes slow. *(The second part is added.)*

### 56. Chapter 7: Priority, Round Robin and Multilevel Queues

1. **What is priority scheduling, and what is its main problem?** The highest priority ready process gets the CPU. Low priority processes can starve.

2. **What is aging?** Slowly raising the priority of waiting processes, so that every process runs in the end.

3. **How is SJF related to priority scheduling?** SJF is priority scheduling where the priority is the inverse of the next CPU burst.

4. **How does round robin work?** Each process in the FIFO ready queue runs for at most one quantum. If it is not finished, it goes to the tail.

5. **What happens if the quantum is very large or very small?** Very large becomes FCFS. Very small wastes time in context switches.

6. **Why is RR good for interactive systems?** Every process gets the CPU soon and regularly, so response time is low.

7. **Can round robin cause starvation?** No. With n processes, the next turn comes within (n − 1) quanta. *(The bound is added.)*

8. **What is the difference between MLQ and MLFQ?** In MLQ a process stays in one queue. In MLFQ it can move, based on its behaviour and waiting time.

9. **Why does MLFQ demote a process that uses its whole quantum?** That behaviour suggests it is CPU-bound. Moving it down keeps the top queues quick for interactive work.

10. **Why is the context saved at a switch?** So that the process resumes where it stopped and does not restart.

11. **In RR, a new process arrives exactly when another is preempted. Who joins the queue first?** The new arrival, by the usual convention. The preempted process goes last.

12. **What is priority inversion?** A high priority process waits for a lock held by a low one, which is kept off the CPU by medium ones. Priority inheritance fixes it. *(Added.)*

13. **Which algorithm needs no burst time: SJF, SRTF or RR?** RR. It uses only arrival order and the quantum.

### 57. Chapter 8: Race Conditions and the Critical Section

**1. What is a race condition? Give an example.**

The result depends on the order of concurrent accesses to shared data. Example: `count++` in two threads. Both load 5, both store 6, and one update is lost.

**2. Why is `count++` not atomic?**

It is a load, an add and a store. A switch can happen between any two of them.

**3. Do two threads that only read the same variable race?**

No. A race needs at least one writer.

**4. Name the conditions for a critical section solution.**

Mutual exclusion, progress, bounded waiting. Gate Smashers adds portability: no assumption about hardware or speed.

**5. What is the difference between progress and bounded waiting?**

Progress: an empty section is given to someone who wants it. Bounded waiting: every waiter gets in after a limited number of turns.

**6. Why does a lock variable fail?**

Test and set are separate instructions. Two processes can both pass the test before either sets the lock.

**7. How does the test and set instruction fix it?**

It reads the old value and writes true in one atomic step, so only one process can see "false".

**8. Which condition does strict alternation break?**

Progress. A process is blocked by the other one's turn even when the section is empty.

**9. Why does Peterson's solution need both `flag` and `turn`?**

Flags alone can deadlock: both raise their flags and both wait. Turn alone breaks progress. Together, the flag shows interest and the turn breaks the tie.

**10. Is Peterson's solution used today?**

Not directly. It handles two processes, and memory reordering can break it without barriers. Real locks use atomic instructions.

**11. When is a spinlock a good choice?**

When the wait is very short and there are several cores. For longer waits, a blocking lock lets the CPU do other work.

### 58. Chapter 9: Semaphores, Condition Variables and Monitors

**1. What is a semaphore?**

A shared integer accessed only through atomic wait and signal operations, used for mutual exclusion, ordering and counting permits.

**2. What do P and V stand for?**

Dutch words: *proberen* (to test) for wait, and *verhogen* (to increment) for signal.

**3. Binary or counting semaphore: when do you use which?**

Binary for one critical section or one event. Counting for N identical resources, starting at N.

**4. What does a value of -4 mean in the blocking version?**

Four processes are blocked in the semaphore's queue.

**5. Why must wait and signal be atomic?**

They change a shared integer. If two processes changed it at once, the semaphore itself would have a race.

**6. What is busy waiting, and how is it avoided?**

Looping while waiting, which wastes CPU. Block the process in a queue and wake it with signal.

**7. What happens if a process swaps wait and signal?**

It enters without permission and creates extra permits, so mutual exclusion is lost.

**8. How can two semaphores cause a deadlock?**

Two processes take them in opposite order; each holds one and waits for the other.

**9. How does a mutex differ from a binary semaphore?**

Ownership. A mutex is released by its owner, while any thread may signal a semaphore.

**10. Why must a condition variable be waited on in a loop?**

Because of spurious wakeups, and because another thread may change the state first.

**11. What is a monitor, and what does it improve?**

A data type holding shared data and its procedures, with one active process at a time. Mutual exclusion no longer depends on each programmer.

**12. How does `signal` differ between a monitor and a semaphore?**

A condition signal with no waiter is lost. A semaphore signal increases the count and is remembered.

### 59. Chapter 10: Classic Synchronization Problems

**1. Explain the producer-consumer problem and its solution.**

A bounded buffer is shared. The semaphore `empty` starts at n, `full` at 0 and a mutex at 1. The producer waits on empty, the consumer on full, and both use the mutex around the buffer.

**2. What happens if the producer takes the mutex before waiting on `empty`?**

With a full buffer it sleeps while holding the mutex. The consumer cannot enter to free a slot: deadlock.

**3. Why do we need two counting semaphores and not one?**

There are two different waits: the producer waits for space, and the consumer waits for items.

**4. In readers-writers, why does only the first reader wait on `wrt`?**

`wrt` keeps writers out while any reader is inside. Once the first reader holds it, the others only need to raise the count.

**5. Why is `readcount` protected by a mutex?**

`readcount++` is a load, add and store. Two readers could lose an update, and both or neither would act as "first".

**6. Who can starve in the simple readers-writers solution?**

Writers, if readers keep arriving.

**7. When does the dining philosophers solution deadlock?**

When all pick up the left fork before anyone picks up the right one.

**8. Name three ways to avoid that deadlock.**

Seat at most four, pick up both forks in one critical section, or reverse the order for at least one philosopher (ordered resources).

**9. Is the monitor solution free from starvation?**

No. It is free from deadlock, but two neighbours can keep a philosopher waiting without limit.

**10. How would you build a semaphore from a mutex and a condition variable?**

Keep a count. `wait` sleeps while the count is 0 and then decrements it. `signal` increments it and notifies one waiter.

**11. How do you make threads print in a fixed order?**

A turn variable with a condition variable, or one semaphore per step.

**12. Why not use `sleep()` to control the order?**

Sleep does not guarantee anything about scheduling. It only makes the wrong order less likely.

### 60. Chapter 11: Deadlocks

**1. What is a deadlock?**

A set of processes in which each waits for a resource held by another process of the set, so none can proceed.

**2. Name the four necessary conditions.**

Mutual exclusion, hold and wait, no preemption and circular wait, all at the same time.

**3. Does a cycle in a RAG always mean deadlock?**

Only if every resource has a single instance. With several instances, a process outside the cycle may finish and release a unit.

**4. How do prevention and avoidance differ?**

Prevention uses fixed rules that make one condition impossible. Avoidance allows all four, but checks every request and keeps the system in a safe state.

**5. Is an unsafe state a deadlock?**

No. Every deadlock state is unsafe, but an unsafe state may never become a deadlock.

**6. Why is Banker's algorithm rarely used in practice?**

Processes seldom know their maximum need, the number of processes changes, and the check costs time at every request.

**7. How do you prevent deadlock in your own code?**

Take locks in one global order, hold them for a short time, avoid calling unknown code while holding a lock, and use try-lock with timeout where order is not possible.

**8. Why do Windows and Linux mostly ignore deadlock between user programs?**

It is rare, and constant checking would slow every operation. The user can end the program or restart.

**9. What is a wait-for graph?**

A RAG with the resource nodes removed. An edge from Pi to Pj means that Pi waits for Pj. With single instances, a cycle is a deadlock.

**10. What is the difference between livelock and deadlock?**

Deadlocked processes are blocked. Livelocked ones keep running and retrying but make no progress. A random delay usually cures a livelock.

**11. Can a single process deadlock?**

Yes: a thread that locks a non-recursive mutex twice waits for itself.

**12. How do you choose a victim for recovery?**

By cost: low priority, little work done, few resources held. Limit how often the same process is chosen.

### 61. Chapter 12: Memory Management and Contiguous Allocation

**1. Why must a program be loaded into RAM?**

The CPU fetches instructions from main memory (through the cache). It does not execute directly from disk, which is far too slow.

**2. What is the degree of multiprogramming, and what limits it?**

The number of processes in RAM at one time. It is limited by the size of RAM and, with fixed partitions, by their number.

**3. Four processes each spend 70% of the time on I/O. What is the CPU utilisation?**

1 − 0.7⁴ = about 76%.

**4. What is the difference between a logical and a physical address?**

The CPU generates the logical address, starting from 0 for each process. The physical one is the real place in RAM. The MMU translates between them.

**5. What do the base and limit registers do?**

The limit check stops a process from leaving its area. The base is added to give the physical address. The OS loads both at each context switch.

**6. What is the difference between internal and external fragmentation?**

Internal is unused space inside an allocated block. External is free space in pieces that are too small or scattered.

**7. Which fragmentation does variable partitioning have, and how is it cured?**

External. It is cured by compaction, or avoided by paging.

**8. Why is compaction costly?**

It stops processes and copies large amounts of memory. It also needs run-time address binding.

**9. Does compaction break a running program?**

No. The program uses logical addresses. The OS copies the memory and updates the base register.

**10. Compare first fit and best fit.**

First fit stops at the first suitable hole and is fast. Best fit scans all of them for the smallest leftover, and tends to leave many tiny holes.

**11. Is best fit always better than first fit?**

No. With holes 150 and 350 and requests 300, 25, 125 and 50, first fit serves all four and best fit fails on the last.

**12. What are overlays, and what replaced them?**

Parts of a program, split by the programmer, that take turns in one memory area. Virtual memory replaced them on general computers.

### 62. Chapter 13: Paging, Segmentation and the TLB

1. **What is paging?** A non-contiguous scheme that divides a process into fixed-size pages and RAM into frames of the same size. A page table maps pages to frames.

2. **Why must page size equal frame size?** So that one page fits exactly into any frame, and the offset can stay the same.

3. **Does paging remove all fragmentation?** It removes external fragmentation. Internal fragmentation remains in the last page.

4. **Why does each process have its own page table?** Each has its own logical address space, and its pages sit in different frames.

5. **What changes in paging at a context switch?** The PTBR gets the address of the new page table, taken from the PCB. The TLB is flushed, or its entries carry ASIDs.

6. **Why is paging slow, and what is the cure?** Each access needs extra memory reads for the page table. The TLB caches recent translations.

7. **What is the dirty bit for?** It marks a page changed in RAM. Only such a page must be written to disk before removal.

8. **Why use multilevel paging?** A single table may be megabytes in size. Multilevel tables need not be contiguous, and skip unused regions. *(Added.)*

9. **Inverted or normal page table?** The inverted table saves memory with one entry per frame, but the lookup is a search. The normal table is direct but large.

10. **What is an ASID?** A tag in a TLB entry naming the process. It lets entries of many processes stay together safely.

11. **Paging or segmentation: which has external fragmentation?** Segmentation, because segment sizes vary.

12. **What happens if the offset is larger than the limit?** The hardware traps to the OS. The program is usually ended with a segmentation fault.

13. **Can the logical address space be larger than physical memory?** Yes. Gate Smashers 56 has 128 words of logical space and 64 words of RAM. Virtual memory makes it work.

### 63. Chapter 14: Virtual Memory, Page Replacement and Thrashing

1. **What is virtual memory?** A technique that runs processes that are only partly in RAM. The rest is in swap space on disk.

2. **What are its advantages?** Programs can be larger than RAM, more processes fit, and unused pages are never loaded.

3. **What are its disadvantages?** Swapping makes the system slower, and thrashing may occur.

4. **What is demand paging?** Loading a page only when it is accessed. In pure demand paging, the process starts with no pages in RAM.

5. **What is the difference between a swapper and a pager?** A swapper moves whole processes. A pager moves single pages.

6. **Explain the steps of a page fault.** Trap, check the address, find a free frame, read the page, update the page table, restart the instruction.

7. **Is a page fault an error?** No, it is a normal event. Only an illegal address leads to an error.

8. **Which replacement algorithm is best?** Optimal in theory. In practice, LRU or an approximation of it.

9. **What is Belady's anomaly?** More frames give more faults. FIFO on 1 2 3 4 1 2 5 1 2 3 4 5 gives 9 faults with 3 frames and 10 with 4.

10. **How do you implement LRU?** A counter per page, or a stack made with a doubly linked list. With a hash map, both get and put take O(1).

11. **Why do kernels not use exact LRU?** It needs an update on every memory access. The clock algorithm with a reference bit is much cheaper. *(Added.)*

12. **What is thrashing, and how do you detect it?** More time is spent on paging than on work. The signs are low CPU utilisation, a busy disk and a high fault rate.

13. **How do you handle thrashing?** Working set model, page fault frequency control, fewer processes, or more RAM.

14. **What is the role of the dirty bit in replacement?** A clean victim can simply be dropped. A dirty one must be written to disk first. *(Added.)*

### 64. Chapter 15: Disks and Disk Scheduling

1. **Describe the structure of a hard disk.** Platters on a spindle, two surfaces per platter, tracks on each surface, sectors on each track, and one head per surface on a moving arm.

2. **What makes up disk access time?** Seek time, rotational latency and transfer time. Add controller and queue time if they are given.

3. **What is the difference between seek time and rotational latency?** Seek time is moving the head to the track. Rotational latency is waiting for the sector to come under the head.

4. **Why is rotational latency half a rotation?** It is the average of the best case (0) and the worst case (one full turn).

5. **What is the goal of disk scheduling?** To minimise head movement, and so the seek time.

6. **Which algorithm can cause starvation?** SSTF, because near requests can keep arriving.

7. **What is the difference between SCAN and LOOK?** SCAN goes to the end of the disk. LOOK turns at the last request.

8. **Why is SCAN called the elevator algorithm?** It serves everything in one direction before it reverses, like a lift.

9. **Why use C-SCAN if its total movement is higher?** It gives more uniform waiting times.

10. **Do you count the return trip in C-SCAN and C-LOOK?** Yes, unless the question says otherwise. The head really moves.

11. **Is SSTF optimal?** No. It is greedy. It is usually good, but another order can be shorter. *(Added.)*

12. **Does disk scheduling matter on SSDs?** Hardly for seek time. Fairness and parallel requests matter more. *(Added.)*

13. **Is RAID a backup?** No. It protects against disk failure, not against deletion or ransomware. *(Added.)*

### 65. Chapter 16: File Systems

1. **What is a file system?** The part of the OS that maps files to disk blocks and manages storing, finding and protecting data.

2. **Is a file system hardware or software?** Software. It is a module of the operating system.

3. **What is metadata?** Data about a file, such as name, size, type, dates and permissions.

4. **What is the difference between delete and truncate?** Delete removes the data and the attributes. Truncate removes the data and keeps the file.

5. **What are the goals of an allocation method?** Efficient use of disk space and fast access.

6. **Why is contiguous allocation fast?** One seek is enough, because all blocks are together. Any block is found by start + i.

7. **What is the main problem of contiguous allocation?** External fragmentation. Files also cannot grow easily.

8. **Why is random access poor in linked allocation?** You must follow the pointers from the first block.

9. **What does the directory store in each method?** Contiguous: start and length. Linked: start. Indexed: address of the index block.

10. **Do all files share one index block?** No. Every file has its own.

11. **What does an inode contain, and what is missing?** Metadata and block pointers. The file name is missing, because it is in the directory. *(Added.)*

12. **Why does an inode have direct and indirect pointers?** Small files stay fast and cheap, and large files are still possible. *(Added.)*

13. **What is the difference between a hard link and a symbolic link?** Same inode, or a file that contains a path. *(Added.)*

14. **A file was deleted, but the disk space is not free. Why?** A process still has it open, or another hard link exists. *(Added.)*

15. **What does journaling protect?** The consistency of the file system after a crash. *(Added.)*

### 66. Chapter 17: Protection, Security and Linux Commands

1. **What is the difference between protection and security?** Protection controls access to resources inside the system. Security defends the system against threats.

2. **What does CIA mean?** Confidentiality, integrity and availability.

3. **What is the principle of least privilege?** Give only the rights that a task needs, so that the damage is limited.

4. **What is an access matrix?** A table with domains as rows, objects as columns and rights in the cells.

5. **What is the difference between an ACL and a capability list?** An ACL is stored with the object and lists the users. A capability list is stored with the user and lists the objects.

6. **What is the difference between a threat and an attack?** A threat is a possible violation. An attack is an attempt.

7. **What is the difference between a virus, a worm and a Trojan?** A virus needs a host file, a worm spreads alone, and a Trojan pretends to be useful and does not copy itself.

8. **What is a denial-of-service attack?** Overloading a system so that legitimate users cannot use it.

9. **What is the difference between symmetric and asymmetric encryption?** One shared key, or a pair of a public and a private key.

10. **What is the difference between authentication and authorisation?** Who you are, and what you may do. *(Added.)*

11. **What does `chmod 640 file` do?** The owner can read and write, the group can read, and others have no access.

12. **What is the difference between `+` and `=` in chmod?** `+` adds rights, and `=` sets exactly these rights.

13. **What does `lseek` do?** It moves the read/write position of an open file.

14. **How should passwords be stored?** As salted hashes made with a slow algorithm such as Argon2 or bcrypt. *(Added.)*

15. **What is the difference between `kill` and `kill -9`?** SIGTERM asks the process to stop. SIGKILL ends it at once, with no cleanup. *(Added.)*

## Practice plan

| Day | Do this |
|---|---|
| 1 | Chapters 1 to 3, then questions 1 to 5 aloud |
| 2 | Chapters 4 to 7, with two scheduling problems on paper |
| 3 | Chapters 8 to 11; write producer-consumer from memory |
| 4 | Chapters 12 to 14, with one page replacement trace |
| 5 | Chapters 15 to 17, then the scenarios |
| 6 | Ten diagrams from memory, then the cheat sheet and the top 15 aloud |

## More questions: Introduction and types of operating systems

### 67. What is an operating system?

**Say:** System software that manages hardware resources and gives applications a convenient, safe environment. It is the interface between user programs and hardware.

### 68. What goes wrong without one?

**Say:** One app can take all resources, each app must include its own hardware code, and there is no isolation or memory protection.

### 69. Is the kernel the same as the OS?

**Say:** No. The kernel is the privileged core. The OS also includes the shell, libraries and system programs.

### 70. Multiprogramming versus multitasking?

**Say:** Both keep several jobs in memory. Multiprogramming switches when a job blocks or ends. Multitasking also switches when a time slice ends, which improves response time.

### 71. Multitasking versus multiprocessing?

**Say:** Multitasking can run on one CPU by switching quickly. Multiprocessing needs two or more CPUs or cores and gives true parallelism.

### 72. What happens on an interrupt?

**Say:** The CPU saves the current state, jumps to the interrupt service routine, runs it, restores the state and resumes.

### 73. Why use DMA?

**Say:** It moves a full block between device and memory without passing each byte through the CPU. There is one interrupt per block, not one per byte.

### 74. Device controller versus device driver?

**Say:** The controller is hardware attached to the bus. The driver is OS software that talks to it and offers a uniform interface.

### 75. Why have both RAM and disk?

**Say:** RAM is fast but small, costly and volatile. Disk is slow but large, cheap and permanent. Programs are stored on disk and loaded into RAM to run.

### 76. What is a context switch?

**Say:** Saving the state of the running process in its PCB and restoring the state of another, so each can continue later from the same point.

### 77. Symmetric versus asymmetric multiprocessing?

**Say:** In symmetric, all processors are peers and run any task. In asymmetric, a master processor assigns work to the others.

### 78. Hard versus soft real time?

**Say:** In hard real time a missed deadline is a system failure. In soft real time it only lowers quality.

## More questions: OS structure, system calls and booting

### 79. What is a system call?

**Say:** A controlled way for a user program to request a service from the kernel. It causes a trap, and the CPU enters kernel mode.

### 80. Is `printf` a system call?

**Say:** No. It is a C library function. It formats and buffers the text and uses the `write` system call.

### 81. Why do we need two modes?

**Say:** So that a faulty or malicious program cannot control hardware or damage the OS and other programs.

### 82. Mode switch versus context switch?

**Say:** A mode switch changes the privilege level within one process. A context switch changes the running process and must save and restore its state.

### 83. Name the types of system calls.

**Say:** Process control, file, device, information and communication. Protection is often added as a sixth.

### 84. Monolithic versus microkernel?

**Say:** Monolithic keeps all services in kernel space: fast but less isolated. A microkernel keeps only the essentials: more reliable, but with message-passing overhead.

### 85. Which kind of kernel does Linux have?

**Say:** Monolithic, with loadable modules.

### 86. What is policy versus mechanism?

**Say:** Policy is what to do, mechanism is how to do it. The length of a time slice is policy, the timer is mechanism.

### 87. What happens when you press the power button?

**Say:** Firmware starts, runs POST, finds the bootloader through the MBR or EFI partition, the bootloader loads the kernel, and the kernel starts the first user process.

### 88. BIOS versus UEFI?

**Say:** UEFI is the newer firmware. BIOS reads the bootloader from the MBR. UEFI reads it from the EFI system partition.

### 89. Why can a 32-bit system use only 4 GB of RAM?

**Say:** A 32-bit address can name 2^32 different bytes, which is 4 GB.

### 90. Virtual machine versus container?

**Say:** A VM has its own kernel on virtual hardware. A container shares the host's kernel, so it is lighter but less isolated.

### 91. Linker versus loader?

**Say:** The linker creates the executable from object files. The loader places the executable in memory to run.

### 92. Is the shell part of the kernel?

**Say:** Usually not. In UNIX and Windows it is a user program that reads commands and uses system calls.

## More questions: Processes

### 93. What is the difference between a program and a process?

**Say:** A program is a passive file on disk. A process is a program in execution with its own memory, registers and resources.

### 94. Name the process states.

**Say:** New, ready, running, waiting and terminated. Swapping adds suspend ready and suspend wait.

### 95. Can a process move from waiting to running directly?

**Say:** No. It becomes ready first, and the short-term scheduler then chooses it.

### 96. What is in a PCB?

**Say:** PID, state, program counter, registers, scheduling, memory, accounting and I/O information.

### 97. Which scheduler controls the degree of multiprogramming?

**Say:** The long-term scheduler. The medium-term scheduler can reduce it by swapping.

### 98. Why is a context switch overhead?

**Say:** The CPU only saves and restores state. No user process makes progress. Cold caches add an indirect cost.

### 99. What does fork return?

**Say:** 0 in the child, the child's PID in the parent, and a negative value on failure.

### 100. How does exec differ from fork?

**Say:** exec replaces the program inside the same process and keeps the PID. fork makes a new process with the same program.

### 101. How many processes exist after four consecutive forks?

**Say:** 2^4 = 16 in total, 15 of them new.

### 102. Zombie or orphan: which one is harmful?

**Say:** Zombies, if they pile up, because they fill the process table. Orphans are adopted by init.

### 103. Can you kill a zombie with `kill -9`?

**Say:** No, it is already dead. Make the parent call `wait`, or end the parent.

### 104. What happens if a program recurses without a base case?

**Say:** Each call adds a stack frame until the stack limit is passed and the process crashes with a stack overflow.

## More questions: Inter-Process Communication, Sockets and RPC

### 105. Why do processes need IPC?

**Say:** Their address spaces are isolated. Cooperating processes need a controlled way to share data.

### 106. Shared memory or message passing: which is faster and why?

**Say:** Shared memory. After setup, data is read and written directly without a system call or a copy through the kernel.

### 107. Who synchronizes access to shared memory?

**Say:** The processes themselves, for example with semaphores or mutexes. The OS does not do it.

### 108. In a bounded buffer, when does each side wait?

**Say:** The producer when it is full, the consumer when it is empty.

### 109. What is the difference between direct and indirect communication?

**Say:** Direct names the process. Indirect names a mailbox that the processes share.

### 110. What happens to a process-owned mailbox when the process ends?

**Say:** It disappears. An OS-owned mailbox continues to exist.

### 111. What is a rendezvous?

**Say:** Both send and receive are blocking, so sender and receiver meet. (In RPC, the *rendezvous daemon* is a different thing: the matchmaker.)

### 112. What identifies a socket, and what identifies a TCP connection?

**Say:** A socket: IP address and port. A connection: the pair of sockets at both ends.

### 113. What does a stub do?

**Say:** It stands in for the remote procedure on the client: finds the port, marshals parameters, sends the message and returns the result.

### 114. Why is XDR needed?

**Say:** Client and server may represent data differently, for example in byte order.

### 115. An RPC timed out. Did it run?

**Say:** Unknown. The request, the reply or the server may have failed. Retry safely with a request ID.

### 116. What is a matchmaker?

**Say:** A daemon on a fixed port that returns the port number of the RPC the client asks for.

## More questions: Threads and Concurrency

### 117. What does each thread own, and what does it share?

**Say:** It owns a thread ID, program counter, registers and stack. It shares code, data, heap and open files.

### 118. Why is a thread called a lightweight process?

**Say:** It is created inside an existing process and shares its memory, so creating and switching it is cheap.

### 119. Why is a thread context switch faster than a process switch?

**Say:** The address space stays the same. Only the registers, program counter and stack change, and the cache remains useful.

### 120. Concurrency or parallelism: what is the difference?

**Say:** Concurrency is several tasks in progress. Parallelism is several tasks executing at the same instant, which needs several cores.

### 121. Is multithreading useful on one core?

**Say:** Not for pure calculation. Yes for responsiveness and for I/O-bound work.

### 122. A user-level thread makes a blocking call. What happens?

**Say:** The kernel sees only one process, so the entire process blocks.

### 123. Which model do Linux and Windows use?

**Say:** One-to-one. Each user thread has its own kernel thread.

### 124. Do kernel-level threads share the code segment?

**Say:** Yes. Both user-level and kernel-level threads share code and data.

### 125. How many threads should a pool have?

**Say:** For CPU-bound work, about the number of cores. For I/O-bound work more, estimated by cores × (1 + wait / CPU time), and then measured.

### 126. What happens when one of five threads calls `exec`?

**Say:** The entire process, with all five threads, is replaced by the new program.

### 127. What does `fork` copy in a multithreaded Linux program?

**Say:** Only the calling thread. The memory is copied, including locks that other threads held.

### 128. Asynchronous or deferred cancellation?

**Say:** Deferred. The thread stops at a safe point and releases its resources.

### 129. Why does a C++ program abort if you forget `join`?

**Say:** Destroying a joinable `std::thread` calls `std::terminate`.

### 130. When would you choose processes over threads?

**Say:** When you need isolation, security or crash protection, or for CPU-bound work in standard Python.

## More questions: CPU Scheduling Basics, FCFS, SJF and SRTF

### 131. Why do we need CPU scheduling?

**Say:** Processes often wait for I/O. Giving the CPU to another ready process keeps it busy, which raises utilisation and throughput.

### 132. What is the difference between the scheduler and the dispatcher?

**Say:** The scheduler chooses the next process. The dispatcher performs the switch. The time it takes is the dispatch latency.

### 133. When is scheduling called non-preemptive?

**Say:** When decisions happen only as a process moves from running to waiting, or terminates.

### 134. What is the convoy effect?

**Say:** Short processes wait behind one long process that holds the CPU. It is typical of FCFS and raises the average waiting time.

### 135. What is the difference between waiting time and response time?

**Say:** Waiting time is all the time spent in the ready queue. Response time is only the wait before the first CPU turn. They are equal in non-preemptive scheduling without I/O.

### 136. Why is SJF called optimal?

**Say:** For jobs that are all available together, it gives the lowest possible average waiting time. With arrivals over time, SRTF is optimal.

### 137. Then why is SJF not used directly?

**Say:** The next burst length is not known. It can only be predicted, for example with exponential averaging.

### 138. How are ties broken in SJF?

**Say:** By arrival time (FCFS), and then by the smaller process ID.

### 139. Can FCFS cause starvation?

**Say:** Not if every process finishes. A process may wait long, but its turn comes. If the running process never ends or never waits, the others are stuck.

### 140. What problem does preemption bring for shared data?

**Say:** A process may be stopped in the middle of an update, and another may read inconsistent data. Synchronisation is needed (chapter 8).

### 141. Is a high CPU utilisation always good?

**Say:** A real system runs at about 40 to 90%. Very close to 100%, queues grow and response becomes slow. *(The second part is added.)*

## More questions: Priority, Round Robin and Multilevel Queues

### 142. What is priority scheduling, and what is its main problem?

**Say:** The highest priority ready process gets the CPU. Low priority processes can starve.

### 143. What is aging?

**Say:** Slowly raising the priority of waiting processes, so that every process runs in the end.

### 144. How is SJF related to priority scheduling?

**Say:** SJF is priority scheduling where the priority is the inverse of the next CPU burst.

### 145. How does round robin work?

**Say:** Each process in the FIFO ready queue runs for at most one quantum. If it is not finished, it goes to the tail.

### 146. What happens if the quantum is very large or very small?

**Say:** Very large becomes FCFS. Very small wastes time in context switches.

### 147. Why is RR good for interactive systems?

**Say:** Every process gets the CPU soon and regularly, so response time is low.

### 148. Can round robin cause starvation?

**Say:** No. With n processes, the next turn comes within (n − 1) quanta. *(The bound is added.)*

### 149. What is the difference between MLQ and MLFQ?

**Say:** In MLQ a process stays in one queue. In MLFQ it can move, based on its behaviour and waiting time.

### 150. Why does MLFQ demote a process that uses its whole quantum?

**Say:** That behaviour suggests it is CPU-bound. Moving it down keeps the top queues quick for interactive work.

### 151. Why is the context saved at a switch?

**Say:** So that the process resumes where it stopped and does not restart.

### 152. In RR, a new process arrives exactly when another is preempted. Who joins the queue first?

**Say:** The new arrival, by the usual convention. The preempted process goes last.

### 153. What is priority inversion?

**Say:** A high priority process waits for a lock held by a low one, which is kept off the CPU by medium ones. Priority inheritance fixes it. *(Added.)*

### 154. Which algorithm needs no burst time: SJF, SRTF or RR?

**Say:** RR. It uses only arrival order and the quantum.

## More questions: Race Conditions and the Critical Section

### 155. What is a race condition? Give an example.

**Say:** The result depends on the order of concurrent accesses to shared data. Example: `count++` in two threads. Both load 5, both store 6, and one update is lost.

### 156. Why is `count++` not atomic?

**Say:** It is a load, an add and a store. A switch can happen between any two of them.

### 157. Do two threads that only read the same variable race?

**Say:** No. A race needs at least one writer.

### 158. Name the conditions for a critical section solution.

**Say:** Mutual exclusion, progress, bounded waiting. Gate Smashers adds portability: no assumption about hardware or speed.

### 159. What is the difference between progress and bounded waiting?

**Say:** Progress: an empty section is given to someone who wants it. Bounded waiting: every waiter gets in after a limited number of turns.

### 160. Why does a lock variable fail?

**Say:** Test and set are separate instructions. Two processes can both pass the test before either sets the lock.

### 161. How does the test and set instruction fix it?

**Say:** It reads the old value and writes true in one atomic step, so only one process can see "false".

### 162. Which condition does strict alternation break?

**Say:** Progress. A process is blocked by the other one's turn even when the section is empty.

### 163. Why does Peterson's solution need both `flag` and `turn`?

**Say:** Flags alone can deadlock: both raise their flags and both wait. Turn alone breaks progress. Together, the flag shows interest and the turn breaks the tie.

### 164. Is Peterson's solution used today?

**Say:** Not directly. It handles two processes, and memory reordering can break it without barriers. Real locks use atomic instructions.

### 165. When is a spinlock a good choice?

**Say:** When the wait is very short and there are several cores. For longer waits, a blocking lock lets the CPU do other work.

## More questions: Semaphores, Condition Variables and Monitors

### 166. What is a semaphore?

**Say:** A shared integer accessed only through atomic wait and signal operations, used for mutual exclusion, ordering and counting permits.

### 167. What do P and V stand for?

**Say:** Dutch words: *proberen* (to test) for wait, and *verhogen* (to increment) for signal.

### 168. Binary or counting semaphore: when do you use which?

**Say:** Binary for one critical section or one event. Counting for N identical resources, starting at N.

### 169. What does a value of -4 mean in the blocking version?

**Say:** Four processes are blocked in the semaphore's queue.

### 170. Why must wait and signal be atomic?

**Say:** They change a shared integer. If two processes changed it at once, the semaphore itself would have a race.

### 171. What is busy waiting, and how is it avoided?

**Say:** Looping while waiting, which wastes CPU. Block the process in a queue and wake it with signal.

### 172. What happens if a process swaps wait and signal?

**Say:** It enters without permission and creates extra permits, so mutual exclusion is lost.

### 173. How can two semaphores cause a deadlock?

**Say:** Two processes take them in opposite order; each holds one and waits for the other.

### 174. How does a mutex differ from a binary semaphore?

**Say:** Ownership. A mutex is released by its owner, while any thread may signal a semaphore.

### 175. Why must a condition variable be waited on in a loop?

**Say:** Because of spurious wakeups, and because another thread may change the state first.

### 176. What is a monitor, and what does it improve?

**Say:** A data type holding shared data and its procedures, with one active process at a time. Mutual exclusion no longer depends on each programmer.

### 177. How does `signal` differ between a monitor and a semaphore?

**Say:** A condition signal with no waiter is lost. A semaphore signal increases the count and is remembered.

## More questions: Classic Synchronization Problems

### 178. Explain the producer-consumer problem and its solution.

**Say:** A bounded buffer is shared. The semaphore `empty` starts at n, `full` at 0 and a mutex at 1. The producer waits on empty, the consumer on full, and both use the mutex around the buffer.

### 179. What happens if the producer takes the mutex before waiting on `empty`?

**Say:** With a full buffer it sleeps while holding the mutex. The consumer cannot enter to free a slot: deadlock.

### 180. Why do we need two counting semaphores and not one?

**Say:** There are two different waits: the producer waits for space, and the consumer waits for items.

### 181. In readers-writers, why does only the first reader wait on `wrt`?

`wrt` keeps writers out while any reader is inside. Once the first reader holds it, the others only need to raise the count.

### 182. Why is `readcount` protected by a mutex?

`readcount++` is a load, add and store. Two readers could lose an update, and both or neither would act as "first".

### 183. Who can starve in the simple readers-writers solution?

**Say:** Writers, if readers keep arriving.

### 184. When does the dining philosophers solution deadlock?

**Say:** When all pick up the left fork before anyone picks up the right one.

### 185. Name three ways to avoid that deadlock.

**Say:** Seat at most four, pick up both forks in one critical section, or reverse the order for at least one philosopher (ordered resources).

### 186. Is the monitor solution free from starvation?

**Say:** No. It is free from deadlock, but two neighbours can keep a philosopher waiting without limit.

### 187. How would you build a semaphore from a mutex and a condition variable?

**Say:** Keep a count. `wait` sleeps while the count is 0 and then decrements it. `signal` increments it and notifies one waiter.

### 188. How do you make threads print in a fixed order?

**Say:** A turn variable with a condition variable, or one semaphore per step.

### 189. Why not use `sleep()` to control the order?

**Say:** Sleep does not guarantee anything about scheduling. It only makes the wrong order less likely.

## More questions: Deadlocks

### 190. What is a deadlock?

**Say:** A set of processes in which each waits for a resource held by another process of the set, so none can proceed.

### 191. Name the four necessary conditions.

**Say:** Mutual exclusion, hold and wait, no preemption and circular wait, all at the same time.

### 192. Does a cycle in a RAG always mean deadlock?

**Say:** Only if every resource has a single instance. With several instances, a process outside the cycle may finish and release a unit.

### 193. How do prevention and avoidance differ?

**Say:** Prevention uses fixed rules that make one condition impossible. Avoidance allows all four, but checks every request and keeps the system in a safe state.

### 194. Is an unsafe state a deadlock?

**Say:** No. Every deadlock state is unsafe, but an unsafe state may never become a deadlock.

### 195. Why is Banker's algorithm rarely used in practice?

**Say:** Processes seldom know their maximum need, the number of processes changes, and the check costs time at every request.

### 196. How do you prevent deadlock in your own code?

**Say:** Take locks in one global order, hold them for a short time, avoid calling unknown code while holding a lock, and use try-lock with timeout where order is not possible.

### 197. Why do Windows and Linux mostly ignore deadlock between user programs?

**Say:** It is rare, and constant checking would slow every operation. The user can end the program or restart.

### 198. What is a wait-for graph?

**Say:** A RAG with the resource nodes removed. An edge from Pi to Pj means that Pi waits for Pj. With single instances, a cycle is a deadlock.

### 199. What is the difference between livelock and deadlock?

**Say:** Deadlocked processes are blocked. Livelocked ones keep running and retrying but make no progress. A random delay usually cures a livelock.

### 200. Can a single process deadlock?

**Say:** Yes: a thread that locks a non-recursive mutex twice waits for itself.

### 201. How do you choose a victim for recovery?

**Say:** By cost: low priority, little work done, few resources held. Limit how often the same process is chosen.

## More questions: Memory Management and Contiguous Allocation

### 202. Why must a program be loaded into RAM?

**Say:** The CPU fetches instructions from main memory (through the cache). It does not execute directly from disk, which is far too slow.

### 203. What is the degree of multiprogramming, and what limits it?

**Say:** The number of processes in RAM at one time. It is limited by the size of RAM and, with fixed partitions, by their number.

### 204. Four processes each spend 70% of the time on I/O. What is the CPU utilisation?

**Say:** 1 − 0.7⁴ = about 76%.

### 205. What is the difference between a logical and a physical address?

**Say:** The CPU generates the logical address, starting from 0 for each process. The physical one is the real place in RAM. The MMU translates between them.

### 206. What do the base and limit registers do?

**Say:** The limit check stops a process from leaving its area. The base is added to give the physical address. The OS loads both at each context switch.

### 207. What is the difference between internal and external fragmentation?

**Say:** Internal is unused space inside an allocated block. External is free space in pieces that are too small or scattered.

### 208. Which fragmentation does variable partitioning have, and how is it cured?

**Say:** External. It is cured by compaction, or avoided by paging.

### 209. Why is compaction costly?

**Say:** It stops processes and copies large amounts of memory. It also needs run-time address binding.

### 210. Does compaction break a running program?

**Say:** No. The program uses logical addresses. The OS copies the memory and updates the base register.

### 211. Compare first fit and best fit.

**Say:** First fit stops at the first suitable hole and is fast. Best fit scans all of them for the smallest leftover, and tends to leave many tiny holes.

### 212. Is best fit always better than first fit?

**Say:** No. With holes 150 and 350 and requests 300, 25, 125 and 50, first fit serves all four and best fit fails on the last.

### 213. What are overlays, and what replaced them?

**Say:** Parts of a program, split by the programmer, that take turns in one memory area. Virtual memory replaced them on general computers.

## More questions: Paging, Segmentation and the TLB

### 214. What is paging?

**Say:** A non-contiguous scheme that divides a process into fixed-size pages and RAM into frames of the same size. A page table maps pages to frames.

### 215. Why must page size equal frame size?

**Say:** So that one page fits exactly into any frame, and the offset can stay the same.

### 216. Does paging remove all fragmentation?

**Say:** It removes external fragmentation. Internal fragmentation remains in the last page.

### 217. Why does each process have its own page table?

**Say:** Each has its own logical address space, and its pages sit in different frames.

### 218. What changes in paging at a context switch?

**Say:** The PTBR gets the address of the new page table, taken from the PCB. The TLB is flushed, or its entries carry ASIDs.

### 219. Why is paging slow, and what is the cure?

**Say:** Each access needs extra memory reads for the page table. The TLB caches recent translations.

### 220. What is the dirty bit for?

**Say:** It marks a page changed in RAM. Only such a page must be written to disk before removal.

### 221. Why use multilevel paging?

**Say:** A single table may be megabytes in size. Multilevel tables need not be contiguous, and skip unused regions. *(Added.)*

### 222. Inverted or normal page table?

**Say:** The inverted table saves memory with one entry per frame, but the lookup is a search. The normal table is direct but large.

### 223. What is an ASID?

**Say:** A tag in a TLB entry naming the process. It lets entries of many processes stay together safely.

### 224. Paging or segmentation: which has external fragmentation?

**Say:** Segmentation, because segment sizes vary.

### 225. What happens if the offset is larger than the limit?

**Say:** The hardware traps to the OS. The program is usually ended with a segmentation fault.

### 226. Can the logical address space be larger than physical memory?

**Say:** Yes. Gate Smashers 56 has 128 words of logical space and 64 words of RAM. Virtual memory makes it work.

## More questions: Virtual Memory, Page Replacement and Thrashing

### 227. What is virtual memory?

**Say:** A technique that runs processes that are only partly in RAM. The rest is in swap space on disk.

### 228. What are its advantages?

**Say:** Programs can be larger than RAM, more processes fit, and unused pages are never loaded.

### 229. What are its disadvantages?

**Say:** Swapping makes the system slower, and thrashing may occur.

### 230. What is demand paging?

**Say:** Loading a page only when it is accessed. In pure demand paging, the process starts with no pages in RAM.

### 231. What is the difference between a swapper and a pager?

**Say:** A swapper moves whole processes. A pager moves single pages.

### 232. Explain the steps of a page fault.

**Say:** Trap, check the address, find a free frame, read the page, update the page table, restart the instruction.

### 233. Is a page fault an error?

**Say:** No, it is a normal event. Only an illegal address leads to an error.

### 234. Which replacement algorithm is best?

**Say:** Optimal in theory. In practice, LRU or an approximation of it.

### 235. What is Belady's anomaly?

**Say:** More frames give more faults. FIFO on 1 2 3 4 1 2 5 1 2 3 4 5 gives 9 faults with 3 frames and 10 with 4.

### 236. How do you implement LRU?

**Say:** A counter per page, or a stack made with a doubly linked list. With a hash map, both get and put take O(1).

### 237. Why do kernels not use exact LRU?

**Say:** It needs an update on every memory access. The clock algorithm with a reference bit is much cheaper. *(Added.)*

### 238. What is thrashing, and how do you detect it?

**Say:** More time is spent on paging than on work. The signs are low CPU utilisation, a busy disk and a high fault rate.

### 239. How do you handle thrashing?

**Say:** Working set model, page fault frequency control, fewer processes, or more RAM.

### 240. What is the role of the dirty bit in replacement?

**Say:** A clean victim can simply be dropped. A dirty one must be written to disk first. *(Added.)*

## More questions: Disks and Disk Scheduling

### 241. Describe the structure of a hard disk.

**Say:** Platters on a spindle, two surfaces per platter, tracks on each surface, sectors on each track, and one head per surface on a moving arm.

### 242. What makes up disk access time?

**Say:** Seek time, rotational latency and transfer time. Add controller and queue time if they are given.

### 243. What is the difference between seek time and rotational latency?

**Say:** Seek time is moving the head to the track. Rotational latency is waiting for the sector to come under the head.

### 244. Why is rotational latency half a rotation?

**Say:** It is the average of the best case (0) and the worst case (one full turn).

### 245. What is the goal of disk scheduling?

**Say:** To minimise head movement, and so the seek time.

### 246. Which algorithm can cause starvation?

**Say:** SSTF, because near requests can keep arriving.

### 247. What is the difference between SCAN and LOOK?

**Say:** SCAN goes to the end of the disk. LOOK turns at the last request.

### 248. Why is SCAN called the elevator algorithm?

**Say:** It serves everything in one direction before it reverses, like a lift.

### 249. Why use C-SCAN if its total movement is higher?

**Say:** It gives more uniform waiting times.

### 250. Do you count the return trip in C-SCAN and C-LOOK?

**Say:** Yes, unless the question says otherwise. The head really moves.

### 251. Is SSTF optimal?

**Say:** No. It is greedy. It is usually good, but another order can be shorter. *(Added.)*

### 252. Does disk scheduling matter on SSDs?

**Say:** Hardly for seek time. Fairness and parallel requests matter more. *(Added.)*

### 253. Is RAID a backup?

**Say:** No. It protects against disk failure, not against deletion or ransomware. *(Added.)*

## More questions: File Systems

### 254. What is a file system?

**Say:** The part of the OS that maps files to disk blocks and manages storing, finding and protecting data.

### 255. Is a file system hardware or software?

**Say:** Software. It is a module of the operating system.

### 256. What is metadata?

**Say:** Data about a file, such as name, size, type, dates and permissions.

### 257. What is the difference between delete and truncate?

**Say:** Delete removes the data and the attributes. Truncate removes the data and keeps the file.

### 258. What are the goals of an allocation method?

**Say:** Efficient use of disk space and fast access.

### 259. Why is contiguous allocation fast?

**Say:** One seek is enough, because all blocks are together. Any block is found by start + i.

### 260. What is the main problem of contiguous allocation?

**Say:** External fragmentation. Files also cannot grow easily.

### 261. Why is random access poor in linked allocation?

**Say:** You must follow the pointers from the first block.

### 262. What does the directory store in each method?

**Say:** Contiguous: start and length. Linked: start. Indexed: address of the index block.

### 263. Do all files share one index block?

**Say:** No. Every file has its own.

### 264. What does an inode contain, and what is missing?

**Say:** Metadata and block pointers. The file name is missing, because it is in the directory. *(Added.)*

### 265. Why does an inode have direct and indirect pointers?

**Say:** Small files stay fast and cheap, and large files are still possible. *(Added.)*

### 266. What is the difference between a hard link and a symbolic link?

**Say:** Same inode, or a file that contains a path. *(Added.)*

### 267. A file was deleted, but the disk space is not free. Why?

**Say:** A process still has it open, or another hard link exists. *(Added.)*

### 268. What does journaling protect?

**Say:** The consistency of the file system after a crash. *(Added.)*

## More questions: Protection, Security and Linux Commands

### 269. What is the difference between protection and security?

**Say:** Protection controls access to resources inside the system. Security defends the system against threats.

### 270. What does CIA mean?

**Say:** Confidentiality, integrity and availability.

### 271. What is the principle of least privilege?

**Say:** Give only the rights that a task needs, so that the damage is limited.

### 272. What is an access matrix?

**Say:** A table with domains as rows, objects as columns and rights in the cells.

### 273. What is the difference between an ACL and a capability list?

**Say:** An ACL is stored with the object and lists the users. A capability list is stored with the user and lists the objects.

### 274. What is the difference between a threat and an attack?

**Say:** A threat is a possible violation. An attack is an attempt.

### 275. What is the difference between a virus, a worm and a Trojan?

**Say:** A virus needs a host file, a worm spreads alone, and a Trojan pretends to be useful and does not copy itself.

### 276. What is a denial-of-service attack?

**Say:** Overloading a system so that legitimate users cannot use it.

### 277. What is the difference between symmetric and asymmetric encryption?

**Say:** One shared key, or a pair of a public and a private key.

### 278. What is the difference between authentication and authorisation?

**Say:** Who you are, and what you may do. *(Added.)*

### 279. What does `chmod 640 file` do?

**Say:** The owner can read and write, the group can read, and others have no access.

### 280. What is the difference between `+` and `=` in chmod?

`+` adds rights, and `=` sets exactly these rights.

### 281. What does `lseek` do?

**Say:** It moves the read/write position of an open file.

### 282. How should passwords be stored?

**Say:** As salted hashes made with a slow algorithm such as Argon2 or bcrypt. *(Added.)*

### 283. What is the difference between `kill` and `kill -9`?

**Say:** SIGTERM asks the process to stop. SIGKILL ends it at once, with no cleanup. *(Added.)*

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Operating System](https://www.youtube.com/playlist?list=PLBlnK6fEyqRiVhbXDGLXDk_OQAeuVcp2O) by Neso Academy, [Operating System](https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p) by Gate Smashers, and [Operating System](https://www.youtube.com/playlist?list=PLDzeHZWIZsTr3nwuTegHLa2qlI81QweYG) by CodeHelp, with corrections and additions.

</div>
