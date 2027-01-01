---
title: "Kafka interview questions"
description: "Kafka interview questions: Topics, partitions, consumer groups, reliability and speed."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Kafka documents" data-pagefind-ignore><a href="/kafka/handbook/">Handbook</a><a href="/kafka/interview/" aria-current="true">Interview</a><a href="/kafka/visual/">Visual guide</a><a href="/kafka/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Apache Kafka 4.4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kafka_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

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

### For a Kafka design question

1. **What are the events** and who needs them?
2. **Volume**: messages per second and size.
3. **Ordering**: of what? That is your key.
4. **Loss and duplicates**: which can the business accept?
5. **Retention and replay**: how far back?
6. **Failure**: consumer crash, bad record, broker down. Then how you monitor it.

## Part 2: Basics

### 1. What is Apache Kafka?

*Depth 2*

**Say:** Kafka is a distributed event streaming platform. Producers append records to topics, brokers store them on disk in an append-only log, and consumers read them at their own pace. Records stay for a retention period even after being read.

**Add if asked:** I use it to decouple services, to feed many systems from one stream, and to replay history.

### 2. What is publish/subscribe?

*Depth 1*

**Say:** A pattern where the sender does not address a receiver. It publishes to a category, and whoever subscribes to that category gets the message, through a broker.

### 3. What are topics, partitions and offsets?

*Depth 2*

**Say:** A topic is a named stream. It is split into partitions, each an independent ordered log, which gives parallelism across brokers and consumers. An offset is a record's position inside one partition.

**Follow-up:** *Is an offset unique in a topic?* No, only within a partition.

### 4. What is in a Kafka message?

*Depth 1*

**Say:** A value and an optional key, both byte arrays, plus a timestamp and headers. The broker does not interpret them.

### 5. What is the message key for?

*Depth 2*

**Say:** It chooses the partition. The same key goes to the same partition, so events for one order or user stay in order.

**Add if asked:** Without a key the producer spreads records using sticky batching. Changing the partition count changes the mapping.

### 6. How does Kafka guarantee ordering?

*Depth 2*

**Say:** Only within a partition. For order per entity I key by the entity id. For total order I would need one partition, which gives up parallelism.

**Follow-up:** *Can retries reorder records?* Not with the idempotent producer, which keeps order with up to five requests in flight.

### 7. What is a broker and a cluster?

*Depth 1*

**Say:** A broker is one Kafka server that stores partitions and serves clients. A cluster is several brokers, usually at least three for redundancy.

### 8. What happened to ZooKeeper?

*Depth 2*

**Say:** It used to hold cluster metadata. Kafka 4.0 removed it. Metadata is now managed by KRaft controllers, using Raft inside Kafka, so there is one system to run instead of two.

## Part 3: Producers and consumers

### 9. What is a consumer group?

*Depth 2*

**Say:** Consumers sharing a group id split the partitions, and each partition goes to one member. Separate groups each get every record. So I add members to scale and add groups for new applications.

### 10. Six consumers and four partitions. What happens?

*Depth 1*

**Say:** Four work and two are idle, waiting to take over if one fails. To use six I need at least six partitions, or a share group if order does not matter.

### 11. What is a rebalance and why can it hurt?

*Depth 3*

**Say:** Partitions are reassigned when members join, leave or time out. Processing of moved partitions pauses, and records processed but not committed are read again.

**Add if asked:** I keep processing inside `max.poll.interval.ms`, close consumers cleanly, use static membership or the newer `group.protocol=consumer` from KIP-848.

### 12. How are offsets managed?

*Depth 2*

**Say:** The group commits the next offset to read into the internal topic `__consumer_offsets`. I usually disable auto commit and commit after the work is done, which gives at-least-once.

**Follow-up:** *What does `auto.offset.reset` do?* It applies only when there is no committed offset: start at the earliest or the latest.

### 13. Explain acks.

*Depth 2*

**Say:** `0` does not wait, `1` waits for the leader, `all` waits for all in-sync replicas. For important data I use `all` with `min.insync.replicas=2` and replication factor 3.

**Add if asked:** `acks=all` alone is weak if the ISR shrinks to one, which is why the minimum matters.

### 14. What is an idempotent producer?

*Depth 2*

**Say:** It attaches a producer id and sequence numbers, so the broker drops duplicates caused by retries. It does not protect against my application sending the same event twice.

### 15. Why does Kafka batch messages?

*Depth 2*

**Say:** One request for many records costs much less than one each, and compression works better on a batch. `batch.size` and `linger.ms` trade a little latency for throughput.

## Part 4: Reliability

### 16. What are leaders, followers and ISR?

*Depth 2*

**Say:** Each partition has a leader that takes writes and followers that copy it. The in-sync replicas are the ones caught up. If the leader dies, a new one is chosen from the ISR.

### 17. When is a message "committed"?

*Depth 2*

**Say:** When all in-sync replicas have it. Consumers can only read committed records, and they survive while one in-sync replica lives and retention keeps them.

### 18. At-most-once, at-least-once, exactly-once?

*Depth 3*

**Say:** At-most-once commits before processing and can lose. At-least-once commits after and can duplicate. Exactly-once uses idempotence and transactions, for consume, process and produce inside Kafka. For external effects I use at-least-once with idempotent processing.

**Follow-up:** *Does Kafka support exactly-once?* Yes, since 0.11, within Kafka. Older material says it does not.

### 19. How do you handle duplicates?

*Depth 3*

**Say:** Give every event an id. In the same database transaction as the change, insert the id into a processed table with a unique constraint. If the insert conflicts, skip.

### 20. How long does Kafka keep data?

*Depth 1*

**Say:** Seven days by default, configurable per topic by time or per-partition size. Deletion happens a segment at a time.

### 21. What is log compaction?

*Depth 2*

**Say:** Instead of deleting by age, Kafka keeps at least the latest value for each key. It suits state such as profiles or configuration. A null value deletes a key.

## Part 5: Performance and design choices

### 22. Why is Kafka fast?

*Depth 3*

**Say:** It is built for throughput. It writes an append-only log, so disk access is sequential. It sends data from the page cache to the network with `sendfile`, avoiding copies through the application. It also batches, compresses and partitions.

**Add if asked:** With TLS on, `sendfile` is not used. Caught-up consumers are served from memory anyway.

**Follow-up:** *Isn't disk slow?* Random access on a hard disk is. Sequential access is far faster.

### 23. Explain zero copy.

*Depth 3*

**Say:** Normally data goes disk, page cache, application, socket buffer, network card: four copies and two system calls. With `sendfile` the OS moves it from the page cache to the network card without entering the application.

### 24. Kafka or RabbitMQ?

*Depth 3*

**Say:** Kafka for high-volume event streams, many independent readers and replay. RabbitMQ for task queues that need flexible routing, priorities or per-message handling. Kafka keeps data and consumers pull; a classic queue removes messages and usually pushes.

**Add if asked:** The line is blurring: RabbitMQ has streams and Kafka has share groups.

### 25. Why do consumers pull?

*Depth 2*

**Say:** So each consumer reads at its own speed, can batch, and can rewind. A slow one just lags instead of being flooded.

### 26. When would you not use Kafka?

*Depth 2*

**Say:** A small app with a few background jobs, request and reply calls, very low latency needs, or a team that cannot operate a cluster.

## Part 6: Scenarios and debugging

### 27. Consumer lag keeps growing. What do you do?

*Depth 4*

**Say:** First I check whether all partitions lag or one. One means a hot key or a stuck record. All means the consumers are too slow or traffic rose.

**Add if asked:** Then I look at processing time, errors and rebalances. Fixes in order: speed up the slow call, process in batches, add consumers up to the partition count, then add partitions, knowing it changes key mapping.

```bash
kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group billing
```

### 28. One bad message keeps crashing the consumer.

*Depth 3*

**Say:** It is a poison message. I retry a few times, then write it to a dead letter topic with the error and commit, so the partition moves on. I alert on that topic.

### 29. Messages for one user arrive out of order.

*Depth 4*

**Say:** I check that they share a key and topic, that the partition count did not change, and that all producers use the same partitioner. Then whether my consumer processes one partition on several threads.

**Add if asked:** Different client libraries can hash the same key differently. librdkafka's default differs from Java's.

### 30. Design order processing with Kafka.

*Depth 4*

**Say:** The order service writes the order and an outbox row in one transaction. A relay publishes to `orders`, keyed by order id. Payment, stock and email are separate consumer groups, each idempotent, each with a dead letter topic. RF 3, `min.insync.replicas=2`, `acks=all`. I monitor lag.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 30. Design order processing with Kafka." style="--w:580px"><svg id="d7e5b4c43af74" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 579.5625px;" viewBox="0 0 579.5625 370" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d7e5b4c43af74{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d7e5b4c43af74 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d7e5b4c43af74 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d7e5b4c43af74 .error-icon{fill:var(--d-fill-3);}#d7e5b4c43af74 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d7e5b4c43af74 .edge-thickness-normal{stroke-width:1px;}#d7e5b4c43af74 .edge-thickness-thick{stroke-width:3.5px;}#d7e5b4c43af74 .edge-pattern-solid{stroke-dasharray:0;}#d7e5b4c43af74 .edge-thickness-invisible{stroke-width:0;fill:none;}#d7e5b4c43af74 .edge-pattern-dashed{stroke-dasharray:3;}#d7e5b4c43af74 .edge-pattern-dotted{stroke-dasharray:2;}#d7e5b4c43af74 .marker{fill:var(--d-line);stroke:var(--d-line);}#d7e5b4c43af74 .marker.cross{stroke:var(--d-line);}#d7e5b4c43af74 svg{font-family:Inter Variable;font-size:14px;}#d7e5b4c43af74 p{margin:0;}#d7e5b4c43af74 .label{font-family:Inter Variable;color:var(--d-text);}#d7e5b4c43af74 .cluster-label text{fill:var(--d-text);}#d7e5b4c43af74 .cluster-label span{color:var(--d-text);}#d7e5b4c43af74 .cluster-label span p{background-color:transparent;}#d7e5b4c43af74 .label text,#d7e5b4c43af74 span{fill:var(--d-text);color:var(--d-text);}#d7e5b4c43af74 .node rect,#d7e5b4c43af74 .node circle,#d7e5b4c43af74 .node ellipse,#d7e5b4c43af74 .node polygon,#d7e5b4c43af74 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d7e5b4c43af74 .rough-node .label text,#d7e5b4c43af74 .node .label text,#d7e5b4c43af74 .image-shape .label,#d7e5b4c43af74 .icon-shape .label{text-anchor:middle;}#d7e5b4c43af74 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d7e5b4c43af74 .rough-node .label,#d7e5b4c43af74 .node .label,#d7e5b4c43af74 .image-shape .label,#d7e5b4c43af74 .icon-shape .label{text-align:center;}#d7e5b4c43af74 .node.clickable{cursor:pointer;}#d7e5b4c43af74 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d7e5b4c43af74 .arrowheadPath{fill:#0b0b0b;}#d7e5b4c43af74 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d7e5b4c43af74 .flowchart-link{stroke:var(--d-line);fill:none;}#d7e5b4c43af74 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d7e5b4c43af74 .edgeLabel p{background-color:var(--d-fill-3);}#d7e5b4c43af74 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d7e5b4c43af74 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d7e5b4c43af74 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d7e5b4c43af74 .cluster text{fill:var(--d-text);}#d7e5b4c43af74 .cluster span{color:var(--d-text);}#d7e5b4c43af74 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d7e5b4c43af74 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d7e5b4c43af74 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d7e5b4c43af74 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d7e5b4c43af74 rect.text{fill:none;stroke-width:0;}#d7e5b4c43af74 .icon-shape,#d7e5b4c43af74 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d7e5b4c43af74 .icon-shape p,#d7e5b4c43af74 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d7e5b4c43af74 .icon-shape .label rect,#d7e5b4c43af74 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d7e5b4c43af74 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d7e5b4c43af74 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d7e5b4c43af74 .node .neo-node{stroke:var(--d-border);}#d7e5b4c43af74 [data-look="neo"].node rect,#d7e5b4c43af74 [data-look="neo"].cluster rect,#d7e5b4c43af74 [data-look="neo"].node polygon{stroke:url(#d7e5b4c43af74-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7e5b4c43af74 [data-look="neo"].swimlane.cluster rect{filter:none;}#d7e5b4c43af74 [data-look="neo"].node path{stroke:url(#d7e5b4c43af74-gradient);stroke-width:1px;}#d7e5b4c43af74 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7e5b4c43af74 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d7e5b4c43af74 [data-look="neo"].node circle{stroke:url(#d7e5b4c43af74-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7e5b4c43af74 [data-look="neo"].node circle .state-start{fill:#000000;}#d7e5b4c43af74 [data-look="neo"].icon-shape .icon{fill:url(#d7e5b4c43af74-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7e5b4c43af74 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d7e5b4c43af74-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d7e5b4c43af74 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d7e5b4c43af74_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d7e5b4c43af74_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d7e5b4c43af74_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d7e5b4c43af74_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d7e5b4c43af74_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7e5b4c43af74_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7e5b4c43af74_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7e5b4c43af74_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d7e5b4c43af74_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d7e5b4c43af74_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d7e5b4c43af74_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d7e5b4c43af74_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M300.992,59L300.992,63.167C300.992,67.333,300.992,75.667,300.992,83.333C300.992,91,300.992,98,300.992,101.5L300.992,105" id="d7e5b4c43af74-L_O_DB_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_O_DB_0" data-points="W3sieCI6MzAwLjk5MjE4NzUsInkiOjU5fSx7IngiOjMwMC45OTIxODc1LCJ5Ijo4NH0seyJ4IjozMDAuOTkyMTg3NSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#d7e5b4c43af74_flowchart-v2-pointEnd)"></path><path d="M300.992,160L300.992,164.167C300.992,168.333,300.992,176.667,300.992,184.333C300.992,192,300.992,199,300.992,202.5L300.992,206" id="d7e5b4c43af74-L_DB_K_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_DB_K_0" data-points="W3sieCI6MzAwLjk5MjE4NzUsInkiOjE2MH0seyJ4IjozMDAuOTkyMTg3NSwieSI6MTg1fSx7IngiOjMwMC45OTIxODc1LCJ5IjoyMTB9XQ==" data-look="classic" marker-end="url(#d7e5b4c43af74_flowchart-v2-pointEnd)"></path><path d="M193.584,261L176.033,265.167C158.483,269.333,123.382,277.667,105.832,285.333C88.281,293,88.281,300,88.281,303.5L88.281,307" id="d7e5b4c43af74-L_K_P_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_K_P_0" data-points="W3sieCI6MTkzLjU4MzY5NDMwNjkzMDY4LCJ5IjoyNjF9LHsieCI6ODguMjgxMjUsInkiOjI4Nn0seyJ4Ijo4OC4yODEyNSwieSI6MzExfV0=" data-look="classic" marker-end="url(#d7e5b4c43af74_flowchart-v2-pointEnd)"></path><path d="M300.992,261L300.992,265.167C300.992,269.333,300.992,277.667,300.992,285.333C300.992,293,300.992,300,300.992,303.5L300.992,307" id="d7e5b4c43af74-L_K_I_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_K_I_0" data-points="W3sieCI6MzAwLjk5MjE4NzUsInkiOjI2MX0seyJ4IjozMDAuOTkyMTg3NSwieSI6Mjg2fSx7IngiOjMwMC45OTIxODc1LCJ5IjozMTF9XQ==" data-look="classic" marker-end="url(#d7e5b4c43af74_flowchart-v2-pointEnd)"></path><path d="M402.74,261L419.365,265.167C435.991,269.333,469.241,277.667,485.867,285.333C502.492,293,502.492,300,502.492,303.5L502.492,307" id="d7e5b4c43af74-L_K_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_K_E_0" data-points="W3sieCI6NDAyLjczOTcxMjI1MjQ3NTIsInkiOjI2MX0seyJ4Ijo1MDIuNDkyMTg3NSwieSI6Mjg2fSx7IngiOjUwMi40OTIxODc1LCJ5IjozMTF9XQ==" data-look="classic" marker-end="url(#d7e5b4c43af74_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_O_DB_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_DB_K_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_K_P_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_K_I_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_K_E_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d7e5b4c43af74-flowchart-O-0" data-look="classic" transform="translate(300.9921875, 33.5)"><rect class="basic label-container" style="" x="-75.078125" y="-25.5" width="150.15625" height="51"></rect><g class="label" style="" transform="translate(-45.078125, -10.5)"><rect></rect><foreignObject width="90.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Order service</p></span></div></foreignObject></g></g><g class="node default" id="d7e5b4c43af74-flowchart-DB-1" data-look="classic" transform="translate(300.9921875, 134.5)"><rect class="basic label-container" style="" x="-90.484375" y="-25.5" width="180.96875" height="51"></rect><g class="label" style="" transform="translate(-60.484375, -10.5)"><rect></rect><foreignObject width="120.96875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>orders and outbox</p></span></div></foreignObject></g></g><g class="node default" id="d7e5b4c43af74-flowchart-K-3" data-look="classic" transform="translate(300.9921875, 235.5)"><rect class="basic label-container" style="" x="-121.3203125" y="-25.5" width="242.640625" height="51"></rect><g class="label" style="" transform="translate(-91.3203125, -10.5)"><rect></rect><foreignObject width="182.640625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Topic orders, key = order id</p></span></div></foreignObject></g></g><g class="node default" id="d7e5b4c43af74-flowchart-P-5" data-look="classic" transform="translate(88.28125, 336.5)"><rect class="basic label-container" style="" x="-80.28125" y="-25.5" width="160.5625" height="51"></rect><g class="label" style="" transform="translate(-50.28125, -10.5)"><rect></rect><foreignObject width="100.5625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Payment group</p></span></div></foreignObject></g></g><g class="node default" id="d7e5b4c43af74-flowchart-I-7" data-look="classic" transform="translate(300.9921875, 336.5)"><rect class="basic label-container" style="" x="-82.4296875" y="-25.5" width="164.859375" height="51"></rect><g class="label" style="" transform="translate(-52.4296875, -10.5)"><rect></rect><foreignObject width="104.859375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Inventory group</p></span></div></foreignObject></g></g><g class="node default" id="d7e5b4c43af74-flowchart-E-9" data-look="classic" transform="translate(502.4921875, 336.5)"><rect class="basic label-container" style="" x="-69.0703125" y="-25.5" width="138.140625" height="51"></rect><g class="label" style="" transform="translate(-39.0703125, -10.5)"><rect></rect><foreignObject width="78.140625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Email group</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d7e5b4c43af74-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d7e5b4c43af74-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d7e5b4c43af74-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

### 31. A producer gets "not enough replicas".

*Depth 3*

**Say:** The ISR is below `min.insync.replicas`. I check which brokers are down or slow and restore them. Lowering the setting would accept writes but risk losing them.

### 32. How do you replay yesterday's data?

*Depth 3*

**Say:** Stop the group and reset its offsets to a timestamp, or start a new group. First I confirm retention still holds the data and that reprocessing is safe.

```bash
kafka-consumer-groups.sh --bootstrap-server localhost:9092 --group billing --topic orders --reset-offsets --to-datetime 2026-12-24T00:00:00.000 --dry-run
```

## Part 7: Traps

| Claim | Truth |
|---|---|
| "Kafka keeps global order" | Only per partition |
| "A message is deleted once read" | It stays until retention |
| "More consumers always means faster" | Capped by partitions in a consumer group |
| "Kafka cannot do exactly-once" | It can, within Kafka, with transactions |
| "Kafka needs ZooKeeper" | Not since 4.0 |
| "Zero copy always applies" | Not with TLS |

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Apache Kafka Explained](https://youtu.be/JalUUBKdcA0) by Finematics and [Why is Kafka fast?](https://youtu.be/UNUz1-msbOM) by ByteByteGo, with corrections and additions.

</div>
