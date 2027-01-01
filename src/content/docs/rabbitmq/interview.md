---
title: "RabbitMQ interview questions"
description: "RabbitMQ interview questions: Exchanges, queues, routing, reliability and the Kafka comparison."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="RabbitMQ documents" data-pagefind-ignore><a href="/rabbitmq/handbook/">Handbook</a><a href="/rabbitmq/interview/" aria-current="true">Interview</a><a href="/rabbitmq/visual/">Visual guide</a><a href="/rabbitmq/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>RabbitMQ 4.4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/RabbitMQ_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

How to approach a question, how deep to go and where to stop, followed by spoken answers for a backend developer.

## Part 1: The method

### The one rule

Answer the question that was asked, first and briefly. Then offer more.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: The one rule" style="--w:270px"><svg id="dc5dd41e602d5" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 270.46875px;" viewBox="0 0 270.46875 370" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dc5dd41e602d5{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dc5dd41e602d5 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dc5dd41e602d5 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dc5dd41e602d5 .error-icon{fill:var(--d-fill-3);}#dc5dd41e602d5 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dc5dd41e602d5 .edge-thickness-normal{stroke-width:1px;}#dc5dd41e602d5 .edge-thickness-thick{stroke-width:3.5px;}#dc5dd41e602d5 .edge-pattern-solid{stroke-dasharray:0;}#dc5dd41e602d5 .edge-thickness-invisible{stroke-width:0;fill:none;}#dc5dd41e602d5 .edge-pattern-dashed{stroke-dasharray:3;}#dc5dd41e602d5 .edge-pattern-dotted{stroke-dasharray:2;}#dc5dd41e602d5 .marker{fill:var(--d-line);stroke:var(--d-line);}#dc5dd41e602d5 .marker.cross{stroke:var(--d-line);}#dc5dd41e602d5 svg{font-family:Inter Variable;font-size:14px;}#dc5dd41e602d5 p{margin:0;}#dc5dd41e602d5 .label{font-family:Inter Variable;color:var(--d-text);}#dc5dd41e602d5 .cluster-label text{fill:var(--d-text);}#dc5dd41e602d5 .cluster-label span{color:var(--d-text);}#dc5dd41e602d5 .cluster-label span p{background-color:transparent;}#dc5dd41e602d5 .label text,#dc5dd41e602d5 span{fill:var(--d-text);color:var(--d-text);}#dc5dd41e602d5 .node rect,#dc5dd41e602d5 .node circle,#dc5dd41e602d5 .node ellipse,#dc5dd41e602d5 .node polygon,#dc5dd41e602d5 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dc5dd41e602d5 .rough-node .label text,#dc5dd41e602d5 .node .label text,#dc5dd41e602d5 .image-shape .label,#dc5dd41e602d5 .icon-shape .label{text-anchor:middle;}#dc5dd41e602d5 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dc5dd41e602d5 .rough-node .label,#dc5dd41e602d5 .node .label,#dc5dd41e602d5 .image-shape .label,#dc5dd41e602d5 .icon-shape .label{text-align:center;}#dc5dd41e602d5 .node.clickable{cursor:pointer;}#dc5dd41e602d5 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dc5dd41e602d5 .arrowheadPath{fill:#0b0b0b;}#dc5dd41e602d5 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dc5dd41e602d5 .flowchart-link{stroke:var(--d-line);fill:none;}#dc5dd41e602d5 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dc5dd41e602d5 .edgeLabel p{background-color:var(--d-fill-3);}#dc5dd41e602d5 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dc5dd41e602d5 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dc5dd41e602d5 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dc5dd41e602d5 .cluster text{fill:var(--d-text);}#dc5dd41e602d5 .cluster span{color:var(--d-text);}#dc5dd41e602d5 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dc5dd41e602d5 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dc5dd41e602d5 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dc5dd41e602d5 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dc5dd41e602d5 rect.text{fill:none;stroke-width:0;}#dc5dd41e602d5 .icon-shape,#dc5dd41e602d5 .image-shape{background-color:var(--d-fill-3);text-align:center;}#dc5dd41e602d5 .icon-shape p,#dc5dd41e602d5 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dc5dd41e602d5 .icon-shape .label rect,#dc5dd41e602d5 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dc5dd41e602d5 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dc5dd41e602d5 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dc5dd41e602d5 .node .neo-node{stroke:var(--d-border);}#dc5dd41e602d5 [data-look="neo"].node rect,#dc5dd41e602d5 [data-look="neo"].cluster rect,#dc5dd41e602d5 [data-look="neo"].node polygon{stroke:url(#dc5dd41e602d5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc5dd41e602d5 [data-look="neo"].swimlane.cluster rect{filter:none;}#dc5dd41e602d5 [data-look="neo"].node path{stroke:url(#dc5dd41e602d5-gradient);stroke-width:1px;}#dc5dd41e602d5 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc5dd41e602d5 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dc5dd41e602d5 [data-look="neo"].node circle{stroke:url(#dc5dd41e602d5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc5dd41e602d5 [data-look="neo"].node circle .state-start{fill:#000000;}#dc5dd41e602d5 [data-look="neo"].icon-shape .icon{fill:url(#dc5dd41e602d5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc5dd41e602d5 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dc5dd41e602d5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc5dd41e602d5 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dc5dd41e602d5_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dc5dd41e602d5_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dc5dd41e602d5_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dc5dd41e602d5_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dc5dd41e602d5_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc5dd41e602d5_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc5dd41e602d5_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc5dd41e602d5_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc5dd41e602d5_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dc5dd41e602d5_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dc5dd41e602d5_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dc5dd41e602d5_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M135.234,59L135.234,63.167C135.234,67.333,135.234,75.667,135.234,83.333C135.234,91,135.234,98,135.234,101.5L135.234,105" id="dc5dd41e602d5-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTM1LjIzNDM3NSwieSI6NTl9LHsieCI6MTM1LjIzNDM3NSwieSI6ODR9LHsieCI6MTM1LjIzNDM3NSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#dc5dd41e602d5_flowchart-v2-pointEnd)"></path><path d="M135.234,160L135.234,164.167C135.234,168.333,135.234,176.667,135.234,184.333C135.234,192,135.234,199,135.234,202.5L135.234,206" id="dc5dd41e602d5-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MTM1LjIzNDM3NSwieSI6MTYwfSx7IngiOjEzNS4yMzQzNzUsInkiOjE4NX0seyJ4IjoxMzUuMjM0Mzc1LCJ5IjoyMTB9XQ==" data-look="classic" marker-end="url(#dc5dd41e602d5_flowchart-v2-pointEnd)"></path><path d="M135.234,261L135.234,265.167C135.234,269.333,135.234,277.667,135.234,285.333C135.234,293,135.234,300,135.234,303.5L135.234,307" id="dc5dd41e602d5-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6MTM1LjIzNDM3NSwieSI6MjYxfSx7IngiOjEzNS4yMzQzNzUsInkiOjI4Nn0seyJ4IjoxMzUuMjM0Mzc1LCJ5IjozMTF9XQ==" data-look="classic" marker-end="url(#dc5dd41e602d5_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dc5dd41e602d5-flowchart-A-0" data-look="classic" transform="translate(135.234375, 33.5)"><rect class="basic label-container" style="" x="-102.0234375" y="-25.5" width="204.046875" height="51"></rect><g class="label" style="" transform="translate(-72.0234375, -10.5)"><rect></rect><foreignObject width="144.046875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Layer 1: direct answer</p></span></div></foreignObject></g></g><g class="node default" id="dc5dd41e602d5-flowchart-B-1" data-look="classic" transform="translate(135.234375, 134.5)"><rect class="basic label-container" style="" x="-125.3125" y="-25.5" width="250.625" height="51"></rect><g class="label" style="" transform="translate(-95.3125, -10.5)"><rect></rect><foreignObject width="190.625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Layer 2: reason and example</p></span></div></foreignObject></g></g><g class="node default" id="dc5dd41e602d5-flowchart-C-2" data-look="classic" transform="translate(135.234375, 235.5)"><rect class="basic label-container" style="" x="-127.234375" y="-25.5" width="254.46875" height="51"></rect><g class="label" style="" transform="translate(-97.234375, -10.5)"><rect></rect><foreignObject width="194.46875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Layer 3: trade-off or internals</p></span></div></foreignObject></g></g><g class="node default" id="dc5dd41e602d5-flowchart-D-3" data-look="classic" transform="translate(135.234375, 336.5)"><rect class="basic label-container" style="" x="-101.6015625" y="-25.5" width="203.203125" height="51"></rect><g class="label" style="" transform="translate(-71.6015625, -10.5)"><rect></rect><foreignObject width="143.203125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Stop and let them ask</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dc5dd41e602d5-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dc5dd41e602d5-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dc5dd41e602d5-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

### Depth levels

| Level | Time | Use it for |
|---|---|---|
| Depth 1 | 10 to 20 seconds | yes or no, a single fact |
| Depth 2 | 30 to 60 seconds | "what", "why", "how" |
| Depth 3 | 1 to 2 minutes | comparisons, design choices |
| Depth 4 | 2 to 5 minutes, as a conversation | design, incidents and debugging |

### For a "which broker" question

Never start with a product name. Ask about these first.

1. **Is it a task to do once, or an event to keep?**
2. **Is replay needed**, and how far back?
3. **How many independent readers?**
4. **Volume and latency**, with numbers.
5. **Ordering, retries and routing** needs.
6. **What does the team already run?**

## Part 2: Basics

### 1. What is a message broker?

*Depth 2*

**Say:** A middleman server between programs. Producers send messages to it, it stores and routes them, and consumers receive them. It decouples the two sides, absorbs traffic spikes and lets me add consumers without touching the producer.

**Add if asked:** The cost is another system to operate, eventual rather than immediate results, and possible duplicate delivery.

### 2. What is RabbitMQ?

*Depth 2*

**Say:** An open source message broker. Its classic model is AMQP 0-9-1: producers publish to exchanges, exchanges route to queues through bindings, and consumers read from queues. It also speaks AMQP 1.0, MQTT and STOMP, and has streams.

### 3. Explain exchange, queue, binding and routing key.

*Depth 2*

**Say:** The producer publishes to an exchange with a routing key. A binding connects the exchange to a queue, usually with a binding key. The exchange compares the two and puts a copy in each matching queue. The exchange stores nothing; the queue does.

### 4. What exchange types are there?

*Depth 2*

**Say:** Four. Fanout sends to every bound queue. Direct needs an exact key match. Topic matches patterns, where `*` is one word and `#` is zero or more. Headers matches on message headers, with `x-match` all or any.

**Follow-up:** **Which would you use for order events?** Topic, with keys such as `order.created.eu`, so each service subscribes to what it needs.

### 5. What is the default exchange?

*Depth 1*

**Say:** A nameless direct exchange that every queue is automatically bound to by its own name. Publishing to it with the queue name as routing key looks like sending to the queue directly.

### 6. What happens to a message that matches no binding?

*Depth 2*

**Say:** It is dropped silently. To catch it I publish with `mandatory` so it is returned, or set an alternate exchange.

### 7. Connection versus channel?

*Depth 2*

**Say:** A connection is a TCP connection. A channel is a lightweight session inside it. I keep one long-lived connection per process and use separate channels for publishing and consuming, not shared across threads.

## Part 3: Reliability

### 8. How do you make sure a message is not lost?

*Depth 3*

**Say:** Guard all three hops. Publishing: publisher confirms plus `mandatory`. In the broker: durable exchange, a quorum queue and persistent messages on a three node cluster. Consuming: manual ack after the work is committed. And a dead letter queue for what fails.

**Add if asked:** If the publisher also writes to a database, I use an outbox table so the two cannot disagree.

**Follow-up:** **Does durable mean safe?** No. A durable queue with transient messages still loses them on restart, and one node can lose its disk.

### 9. What are consumer acknowledgements?

*Depth 2*

**Say:** The consumer tells the broker it has finished. Until then the message is unacknowledged, and if the consumer dies it is redelivered. Automatic ack removes it as soon as it is sent, which is faster but can lose work.

### 10. What are publisher confirms, and how do they differ from acks?

*Depth 2*

**Say:** A confirm goes from broker to publisher and means the broker has taken responsibility for the message. An ack goes from consumer to broker and means it was processed. They are independent.

### 11. Can RabbitMQ deliver exactly once?

*Depth 3*

**Say:** No, I design for at-least-once. A consumer can finish and crash before acking, and a publisher can resend after a lost confirm. So consumers are idempotent: a unique message id stored with the business change in one transaction, or an operation that is naturally repeatable.

### 12. What is prefetch?

*Depth 2*

**Say:** The limit of unacknowledged messages a consumer can hold. Without it one consumer can take the whole backlog. Low values are fair, higher values give more throughput; I start around 10 to 50 and measure.

### 13. What is a dead letter exchange?

*Depth 2*

**Say:** An exchange that receives messages a queue gives up on: rejected without requeue, expired, over the length limit, or over the delivery limit. I bind a dead letter queue to it, alert on it, and replay after fixing the bug.

### 14. How do you handle a poison message?

*Depth 3*

**Say:** Never requeue for ever. A quorum queue has a delivery limit, 20 by default, after which the message is dead-lettered if a DLX is set, or dropped. So I always set a DLX. Temporary errors get retries with a delay; permanent errors like bad data are rejected at once.

**Add if asked:** From 4.3 only real failures count: `reject` with requeue counts, `nack` with requeue does not.

### 15. How do you keep messages in order?

*Depth 3*

**Say:** A single queue with a single consumer keeps order. More consumers or requeues can break it. When order matters per entity, I use a consistent hash exchange or super stream to send one customer to one partition, each with a single active consumer.

## Part 4: Queues, streams and scaling

### 16. Classic versus quorum queue?

*Depth 2*

**Say:** A classic queue is a single copy on one node. A quorum queue is replicated with Raft and needs a majority to work. I use quorum queues for anything that matters and classic for temporary queues.

**Add if asked:** Mirrored classic queues were removed in 4.0.

### 17. What are RabbitMQ Streams?

*Depth 2*

**Say:** An append-only, replicated log. Consumers read from an offset without removing messages, so they can replay, and retention is by age or size. It covers Kafka-like cases inside RabbitMQ.

### 18. How do you scale consumers?

*Depth 2*

**Say:** Add consumers to the same queue; they compete for messages. If one queue becomes the bottleneck, I split the load over several queues or use a super stream, since a queue has one leader on one node.

### 19. What happens when a node in the cluster fails?

*Depth 3*

**Say:** Exchanges and bindings exist on all nodes. A quorum queue elects a new leader as long as a majority survives, and clients reconnect. A classic queue on the failed node is unavailable until it returns. So three nodes tolerate one failure, five tolerate two.

## Part 5: RabbitMQ and Kafka

### 20. RabbitMQ versus Kafka?

*Depth 3*

**Say:** RabbitMQ is a smart broker: it routes, pushes to consumers and deletes messages once acknowledged. It suits tasks and workflows. Kafka is a partitioned log: consumers pull by offset and messages stay until retention, so many groups can read and replay. It suits high-volume event streams.

**Add if asked:** The line is blurring: RabbitMQ has streams, and Kafka has share groups for queue-like consumption.

### 21. Kafka is the industry standard. Why not always use it?

*Depth 3*

**Say:** Popular is not the same as fitting. For background jobs with per-message retry, delay, priority and routing, RabbitMQ does it out of the box and is lighter to run. Kafka earns its cost when I need replay, very high volume or many independent readers.

### 22. What is destructive consumption?

*Depth 1*

**Say:** Reading and acknowledging removes the message. RabbitMQ queues do this; Kafka topics and RabbitMQ streams do not.

### 23. Push versus pull?

*Depth 2*

**Say:** RabbitMQ pushes to subscribed consumers, limited by prefetch, which gives low latency. Kafka consumers pull batches at their own pace, which gives natural back-pressure and high throughput.

### 24. What is an offset?

*Depth 1*

**Say:** A record's position in a partition. Each consumer group commits its own, so groups progress independently and can rewind.

### 25. What replaced ZooKeeper in Kafka?

*Depth 2*

**Say:** KRaft, a Raft-based metadata quorum built into Kafka. ZooKeeper was removed in Kafka 4.0, released in March 2025.

### 26. Hotel booking or ride sharing: which broker for each?

*Depth 3*

**Say:** Booking is a transaction with a clear end, needs retries and routing, and has no need for months of replay, so RabbitMQ. Ride sharing sends location updates from millions of drivers, read by maps, pricing, analytics and fraud, with replay, so Kafka.

**Add if asked:** The availability check while the user waits should be a direct API call, not a queue.

## Part 6: Design and debugging

### 27. Design: send confirmation email, PDF invoice and WhatsApp after an order.

*Depth 4*

**Say:** The order service saves the order and an outbox row in one transaction. A relay publishes `order.paid` to a topic exchange with confirms. Three durable quorum queues are bound to it, one per task, each with its own workers, manual ack, prefetch and a dead letter queue. Workers are idempotent by order id, so a redelivery does not send a second message.

**Add if asked:** Monitor queue depth and dead letter count. A WhatsApp outage fills only its own queue.

### 28. A queue keeps growing. What do you do?

*Depth 4*

**Say:** First check `consumers`: is anyone connected? Then ready against unacknowledged. Many unacked with few acks means slow or stuck processing: look at the downstream database or API and the consumer logs. Many ready means not enough consumers or too little prefetch. Then add consumers, fix the slow call, and check redeliveries for a failing message looping.

### 29. Publishers suddenly hang. Why?

*Depth 3*

**Say:** Likely a memory or disk alarm: the broker blocks publishing connections until it clears. I check the alarms, drain or cap the large queues and free disk. Publishing and consuming on separate connections keeps consumers working meanwhile.

### 30. Messages are published but the consumer gets nothing.

*Depth 3*

**Say:** Check in order: same vhost, the exchange name, the binding exists, the routing key matches, and no other consumer is taking them. The UI shows whether the publish was routed.

### 31. How do you do request and reply over RabbitMQ?

*Depth 2*

**Say:** The request carries `reply_to` and `correlation_id`. The server publishes the answer to the `reply_to` queue with the same id, and RabbitMQ has a direct reply-to feature for this. I add a timeout, and if a plain HTTP call would do, I use that.

## Part 7: Traps

| Trap statement | Better answer |
|---|---|
| "The producer sends to a queue" | It publishes to an exchange |
| "RabbitMQ is exactly once" | At-least-once with idempotent consumers |
| "Durable queue means no loss" | Also persistent messages, confirms, acks, replication |
| "Kafka needs ZooKeeper" | Not since 4.0; KRaft |
| "Use mirrored queues for HA" | Removed; use quorum queues |
| "One queue, one consumer" | Many consumers can compete on one queue |
| "RabbitMQ cannot replay" | Queues cannot; streams can |

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [RabbitMQ vs Kafka Explained](https://youtu.be/tnYP7_gWSSg) by IT k Funde and [RabbitMQ in 5 Minutes](https://youtu.be/deG25y_r6OY) by Bernhard Wenzel, with corrections and additions.

</div>
