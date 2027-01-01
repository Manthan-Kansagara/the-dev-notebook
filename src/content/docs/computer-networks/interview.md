---
title: "Computer Networks interview questions"
description: "Computer Networks interview questions: Layers, IP addressing, routing, TCP, DNS and network security."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:165}"}]
---

<nav class="doc-tabs" aria-label="Computer Networks documents" data-pagefind-ignore><a href="/computer-networks/handbook/">Handbook</a><a href="/computer-networks/interview/" aria-current="true">Interview</a><a href="/computer-networks/visual/">Visual guide</a><a href="/computer-networks/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>TCP/IP, OSI and GATE topics</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Computer_Networks_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

Questions with short spoken answers, real-life examples and traps.

Say every answer out loud. Each chapter ends with its own list too; this set is the one to practise before an interview. Numbers in brackets are chapters.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: Computer Networks interview questions" style="--w:931px"><svg id="dd13a9d232433" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 930.578125px;" viewBox="0 0 930.578125 67" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dd13a9d232433{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dd13a9d232433 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dd13a9d232433 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dd13a9d232433 .error-icon{fill:var(--d-fill-3);}#dd13a9d232433 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dd13a9d232433 .edge-thickness-normal{stroke-width:1px;}#dd13a9d232433 .edge-thickness-thick{stroke-width:3.5px;}#dd13a9d232433 .edge-pattern-solid{stroke-dasharray:0;}#dd13a9d232433 .edge-thickness-invisible{stroke-width:0;fill:none;}#dd13a9d232433 .edge-pattern-dashed{stroke-dasharray:3;}#dd13a9d232433 .edge-pattern-dotted{stroke-dasharray:2;}#dd13a9d232433 .marker{fill:var(--d-line);stroke:var(--d-line);}#dd13a9d232433 .marker.cross{stroke:var(--d-line);}#dd13a9d232433 svg{font-family:Inter Variable;font-size:14px;}#dd13a9d232433 p{margin:0;}#dd13a9d232433 .label{font-family:Inter Variable;color:var(--d-text);}#dd13a9d232433 .cluster-label text{fill:var(--d-text);}#dd13a9d232433 .cluster-label span{color:var(--d-text);}#dd13a9d232433 .cluster-label span p{background-color:transparent;}#dd13a9d232433 .label text,#dd13a9d232433 span{fill:var(--d-text);color:var(--d-text);}#dd13a9d232433 .node rect,#dd13a9d232433 .node circle,#dd13a9d232433 .node ellipse,#dd13a9d232433 .node polygon,#dd13a9d232433 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dd13a9d232433 .rough-node .label text,#dd13a9d232433 .node .label text,#dd13a9d232433 .image-shape .label,#dd13a9d232433 .icon-shape .label{text-anchor:middle;}#dd13a9d232433 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dd13a9d232433 .rough-node .label,#dd13a9d232433 .node .label,#dd13a9d232433 .image-shape .label,#dd13a9d232433 .icon-shape .label{text-align:center;}#dd13a9d232433 .node.clickable{cursor:pointer;}#dd13a9d232433 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dd13a9d232433 .arrowheadPath{fill:#0b0b0b;}#dd13a9d232433 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dd13a9d232433 .flowchart-link{stroke:var(--d-line);fill:none;}#dd13a9d232433 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dd13a9d232433 .edgeLabel p{background-color:var(--d-fill-3);}#dd13a9d232433 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd13a9d232433 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dd13a9d232433 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dd13a9d232433 .cluster text{fill:var(--d-text);}#dd13a9d232433 .cluster span{color:var(--d-text);}#dd13a9d232433 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dd13a9d232433 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dd13a9d232433 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dd13a9d232433 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dd13a9d232433 rect.text{fill:none;stroke-width:0;}#dd13a9d232433 .icon-shape,#dd13a9d232433 .image-shape{background-color:var(--d-fill-3);text-align:center;}#dd13a9d232433 .icon-shape p,#dd13a9d232433 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dd13a9d232433 .icon-shape .label rect,#dd13a9d232433 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd13a9d232433 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dd13a9d232433 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dd13a9d232433 .node .neo-node{stroke:var(--d-border);}#dd13a9d232433 [data-look="neo"].node rect,#dd13a9d232433 [data-look="neo"].cluster rect,#dd13a9d232433 [data-look="neo"].node polygon{stroke:url(#dd13a9d232433-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 [data-look="neo"].swimlane.cluster rect{filter:none;}#dd13a9d232433 [data-look="neo"].node path{stroke:url(#dd13a9d232433-gradient);stroke-width:1px;}#dd13a9d232433 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dd13a9d232433 [data-look="neo"].node circle{stroke:url(#dd13a9d232433-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 [data-look="neo"].node circle .state-start{fill:#000000;}#dd13a9d232433 [data-look="neo"].icon-shape .icon{fill:url(#dd13a9d232433-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dd13a9d232433-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd13a9d232433 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dd13a9d232433_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dd13a9d232433_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd13a9d232433_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd13a9d232433_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd13a9d232433_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd13a9d232433_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd13a9d232433_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dd13a9d232433_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M183.141,33.5L187.307,33.5C191.474,33.5,199.807,33.5,207.474,33.5C215.141,33.5,222.141,33.5,225.641,33.5L229.141,33.5" id="dd13a9d232433-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTgzLjE0MDYyNSwieSI6MzMuNX0seyJ4IjoyMDguMTQwNjI1LCJ5IjozMy41fSx7IngiOjIzMy4xNDA2MjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#dd13a9d232433_flowchart-v2-pointEnd)"></path><path d="M436.453,33.5L440.62,33.5C444.786,33.5,453.12,33.5,460.786,33.5C468.453,33.5,475.453,33.5,478.953,33.5L482.453,33.5" id="dd13a9d232433-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6NDM2LjQ1MzEyNSwieSI6MzMuNX0seyJ4Ijo0NjEuNDUzMTI1LCJ5IjozMy41fSx7IngiOjQ4Ni40NTMxMjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#dd13a9d232433_flowchart-v2-pointEnd)"></path><path d="M657.047,33.5L661.214,33.5C665.38,33.5,673.714,33.5,681.38,33.5C689.047,33.5,696.047,33.5,699.547,33.5L703.047,33.5" id="dd13a9d232433-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6NjU3LjA0Njg3NSwieSI6MzMuNX0seyJ4Ijo2ODIuMDQ2ODc1LCJ5IjozMy41fSx7IngiOjcwNy4wNDY4NzUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#dd13a9d232433_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dd13a9d232433-flowchart-A-0" data-look="classic" transform="translate(95.5703125, 33.5)"><rect class="basic label-container" style="" x="-87.5703125" y="-25.5" width="175.140625" height="51"></rect><g class="label" style="" transform="translate(-57.5703125, -10.5)"><rect></rect><foreignObject width="115.140625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Define it: one line</p></span></div></foreignObject></g></g><g class="node default" id="dd13a9d232433-flowchart-B-1" data-look="classic" transform="translate(334.796875, 33.5)"><rect class="basic label-container" style="" x="-101.65625" y="-25.5" width="203.3125" height="51"></rect><g class="label" style="" transform="translate(-71.65625, -10.5)"><rect></rect><foreignObject width="143.3125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Example from real life</p></span></div></foreignObject></g></g><g class="node default" id="dd13a9d232433-flowchart-C-2" data-look="classic" transform="translate(571.75, 33.5)"><rect class="basic label-container" style="" x="-85.296875" y="-25.5" width="170.59375" height="51"></rect><g class="label" style="" transform="translate(-55.296875, -10.5)"><rect></rect><foreignObject width="110.59375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Trade-off or trap</p></span></div></foreignObject></g></g><g class="node default" id="dd13a9d232433-flowchart-D-3" data-look="classic" transform="translate(814.8125, 33.5)"><rect class="basic label-container" style="" x="-107.765625" y="-25.5" width="215.53125" height="51"></rect><g class="label" style="" transform="translate(-77.765625, -10.5)"><rect></rect><foreignObject width="155.53125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Where you have used it</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dd13a9d232433-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dd13a9d232433-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dd13a9d232433-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

> **Two rules:** Never invent project experience; the next question will be about it. If you do not know, say what you do know and reason aloud.

## The top 15 to practise

### 1. What happens when you type a URL and press Enter?

**Say:** "The browser checks its cache, DNS turns the name into an IP, then TCP and TLS handshakes set up a secure connection. The browser sends an HTTP GET, a load balancer passes it to the app, the HTML comes back, and the browser fetches CSS, JavaScript and images and renders the page." (16)

**Real-life example:** look up a restaurant's number, call, check that it is the right place, order, wait for the kitchen, eat.

### 2. Explain the OSI model.

**Say:** "Seven layers: physical, data link, network, transport, session, presentation, application. Each offers a service to the one above and hides the details below. In practice we use the four-layer TCP/IP model." (3)

**Real-life example:** a letter passes from the writer to the mail room to the post van, and in reverse order on the other side.

### 3. TCP or UDP?

**Say:** "TCP is connection-oriented, reliable and ordered. UDP is connectionless with an 8-byte header and no guarantees. I use TCP for payments and files, UDP for calls and games where a late packet is useless." (15)

**Real-life example:** a registered letter against a live radio commentary.

### 4. Explain the three-way handshake. Why not two?

**Say:** "SYN, SYN-ACK, ACK. Both sides exchange sequence numbers and confirm them. With two steps the server would not know that the client got its number, and an old delayed SYN could open a useless connection." (15)

**Real-life example:** "Can you hear me?" "Yes, can you hear me?" "Yes."

### 5. What is the difference between a MAC and an IP address?

**Say:** "MAC is a 48-bit address of the interface, used on the local link. IP is a logical address, used across networks. The IP stays end to end; the MAC changes at every hop." (3)

**Real-life example:** your name against your current home address.

### 6. Hub, switch and router?

**Say:** "A hub repeats bits to all ports. A switch forwards frames by MAC to one port. A router forwards packets by IP between networks." (2)

**Real-life example:** a loudspeaker, a receptionist, and the post office.

### 7. How does DNS work?

**Say:** "Cache first, then the resolver asks root, TLD and the authoritative server, and caches the answer for its TTL. Mostly UDP port 53." (16)

**Real-life example:** asking main reception, then the department, then the right desk.

### 8. What is a subnet mask, and why do we subnet?

**Say:** "The mask separates network and host bits. We subnet to limit broadcasts, isolate systems and use addresses well. A /26 has 64 addresses, 62 usable." (12)

**Real-life example:** dividing a school into classrooms.

### 9. How does HTTPS keep data safe?

**Say:** "The server proves its identity with a CA-signed certificate. Both sides agree on session keys, and the data is encrypted symmetrically. It gives confidentiality, integrity and server authentication." (17)

**Real-life example:** check the officer's ID card, then talk in private.

### 10. Flow control versus congestion control?

**Say:** "Flow control protects the receiver with the advertised window. Congestion control protects the network with the congestion window. The sender uses the smaller one." (15)

**Real-life example:** a full plate against a traffic jam on the way to the restaurant.

### 11. What is NAT?

**Say:** "It translates private addresses and ports to a public address, so many devices share one IP. The router keeps a table to return the replies." (13)

**Real-life example:** one office number with many extensions.

### 12. What does ARP do?

**Say:** "It finds the MAC for an IP in the local network: broadcast request, unicast reply, then cached. For a remote host, it finds the gateway's MAC." (13)

**Real-life example:** calling a name in a waiting room.

### 13. What does DHCP do?

**Say:** "It gives IP, mask, gateway and DNS with a lease. The steps are Discover, Offer, Request, Acknowledge." (13)

**Real-life example:** checking in at a hotel and receiving a room key until checkout.

### 14. HTTP/1.1, HTTP/2 and HTTP/3?

**Say:** "1.1 keeps the connection alive. 2 sends many streams over one TCP connection. 3 runs on QUIC over UDP, so a lost packet blocks only its own stream." (16)

**Real-life example:** one checkout lane, several lanes through one door, and several lanes with their own doors.

### 15. Symmetric versus asymmetric encryption?

**Say:** "Symmetric uses one shared key and is fast. Asymmetric uses a key pair and is slow, but solves key sharing. TLS uses asymmetric crypto to agree on a key and symmetric for the data." (17)

**Real-life example:** a shared house key against a letterbox with a slot.

## Topic by topic

One question for each remaining topic, so that nothing from the chapters surprises you.

### 16. Foundations and physical layer

**16. LAN, MAN and WAN?**

**Say:** "LAN covers a building and one organisation owns it. MAN covers a city, WAN connects countries through providers. As the area grows, delay grows."

**Real-life example:** home Wi-Fi, a bank's branches in one city, the internet. (1)

**17. Which topology would you choose for an office?**

**Say:** "Star around a switch: one bad cable affects one machine. For core links I add partial mesh for redundancy."

**Real-life example:** a hub airport, plus a few direct flights. (2)

**18. How do TCP/IP and OSI match?**

**Say:** "Application covers layers 5 to 7, transport is 4, internet is 3, network access is 1 and 2."

**Real-life example:** the architect's plan and the house that was built. (3)

**19. Why Manchester encoding instead of NRZ?**

**Say:** "NRZ loses the clock in a long run of equal bits. Manchester changes in every bit, at twice the baud rate."

**Real-life example:** a drummer who keeps the rowers in time. (4)

**20. Copper, coaxial or fibre?**

**Say:** "Twisted pair for up to 100 metres, fibre for distance and speed because light ignores electrical noise. Coaxial survives in cable TV and cable internet."

**Real-life example:** a street, an old main road, and a motorway. (4)

**21. Nyquist versus Shannon?**

**Say:** "Nyquist is the limit without noise, 2B log2 L. Shannon is the limit with noise, B log2 (1 + S/N)."

**Real-life example:** how fast you can talk in a quiet room and in a noisy café. (4)

**22. Circuit versus packet switching?**

**Say:** "Circuit reserves a path, so delay is constant but idle capacity is wasted. Packets share links, so use is efficient but delay varies."

**Real-life example:** a reserved table against a self-service counter. (4)

**23. What is modulation, and why does Wi-Fi slow down with distance?**

**Say:** "Modulation changes a wave's amplitude, frequency or phase to carry bits. QAM packs many bits into a symbol but needs a clean signal, so a weak signal falls back to a simpler scheme."

**Real-life example:** subtle gestures work near a friend, only big ones across a field. (4)

**24. What makes up network delay?**

**Say:** "Processing, queuing, transmission (L / B) and propagation (d / v). More bandwidth reduces only transmission; for distant users I use a CDN."

**Real-life example:** paying at the toll booth is transmission, driving to the next one is propagation. (5)

### 17. Data link layer

**25. What is framing, and what is bit stuffing?**

**Say:** "Framing marks where a message starts and ends. HDLC uses the flag 01111110, so the sender inserts a 0 after five 1s in the data."

**Real-life example:** escaping a quote inside a string. (6)

**26. CRC versus Hamming code?**

**Say:** "CRC detects errors, then the frame is dropped and resent. Hamming has enough parity bits to locate and correct one wrong bit."

**Real-life example:** asking someone to repeat, against guessing the word from the sentence. (7)

**27. Compare Stop-and-Wait, Go-Back-N and Selective Repeat.**

**Say:** "Stop-and-Wait sends one frame per round trip. Go-Back-N keeps a window and resends everything from the lost frame. Selective Repeat resends only the lost one but needs a receiver buffer."

**Real-life example:** one missing page: reprint from that page, or print only that page. (8)

**28. Pure versus slotted ALOHA?**

**Say:** "Slots halve the vulnerable time, so the maximum efficiency rises from 18.4 to 36.8 percent."

**Real-life example:** a revolving door with fixed openings. (9)

**29. CSMA/CD versus CSMA/CA?**

**Say:** "CD detects a collision while sending and stops; used in half-duplex Ethernet. CA avoids it with backoff, ACK and optional RTS/CTS; used in Wi-Fi."

**Real-life example:** two people talk at once and stop, against raising a hand first. (9)

**30. What does STP do?**

**Say:** "It blocks redundant switch links so frames do not loop forever. The lowest bridge ID becomes root, and a blocked link opens if another fails."

**Real-life example:** a second bridge that stays closed until the first one breaks. (10)

**31. What is a piconet?**

**Say:** "A Bluetooth network of one primary and up to seven active secondaries. It hops frequency to avoid interference."

**Real-life example:** a phone with a watch, earbuds and a car. (10)

### 18. Network layer

**32. IP classes, and why CIDR replaced them?**

**Say:** "A, B and C had fixed sizes, so 300 hosts needed a class B with 65,534 places. CIDR allows any prefix length and lets routers aggregate routes."

**Real-life example:** clothes in three sizes against made to measure. (11, 12)

**33. FLSM versus VLSM?**

**Say:** "FLSM gives equal subnets. VLSM fits each subnet to its need; I allocate the largest first."

**Real-life example:** packing the suitcases before the small bags. (12)

**34. What is supernetting?**

**Say:** "Joining contiguous blocks into a shorter prefix, such as four /24 into one /22, to shrink routing tables. The first address must be divisible by the total size."

**Real-life example:** a signpost that says "Mumbai" instead of every street. (12)

**35. Why does BGP exist if we have OSPF?**

**Say:** "OSPF finds the best path inside one organisation. BGP connects organisations and follows policy, not only distance."

**Real-life example:** city roads against agreements on which airline may fly where. (14)

### 19. Transport and application layer

**36. How does TCP choose its timeout?**

**Say:** "Smoothed RTT plus four times its deviation. By Karn's rule, resent segments give no samples, and each timeout doubles the timer."

**Real-life example:** you call about a late pizza after the usual time plus a margin. (15)

**37. Leaky bucket versus token bucket?**

**Say:** "Leaky gives a constant output. Token bucket limits the average but allows bursts, so it suits API rate limiting."

**Real-life example:** a dripping tap against saved pocket money. (15)

**38. Which DNS records do you know?**

**Say:** "A for IPv4, AAAA for IPv6, CNAME for an alias, MX for mail, NS for name servers and TXT for verification."

**Real-life example:** one contact card with mobile, office and email fields. (16)

**39. 401 or 403? 502 or 504?**

**Say:** "401: I do not know who you are. 403: I know you, but no. 502: the upstream gave a bad answer. 504: it gave none in time."

**Real-life example:** no ticket against the wrong ticket; a cook who sends the wrong dish against one who never answers. (16)

**40. Is PUT idempotent? Is POST?**

**Say:** "PUT is: repeating it leaves the same state. POST is not, so I use an idempotency key for payments."

**Real-life example:** pressing a lift button twice against ordering a pizza twice. (16)

**41. Cookie, session or token?**

**Say:** "A cookie is browser storage sent with each request. A session keeps data on the server and puts its ID in the cookie. A signed token carries the data itself, so it is harder to revoke early."

**Real-life example:** a cloakroom number against a printed ticket with your name on it. (16)

**42. SMTP, POP3 and IMAP?**

**Say:** "SMTP sends mail. POP3 downloads it to one device. IMAP keeps it on the server and synchronizes all devices."

**Real-life example:** the postman, taking letters home, and reading them at the post office. (16)

**43. Why is FTP rarely used now?**

**Say:** "Commands and data use separate ports and everything is plain text. I use SFTP, which runs over SSH."

**Real-life example:** sending a postcard instead of a sealed letter. (16)

### 20. Security

**44. Explain RSA in short.**

**Say:** "Two primes give n and phi. The public key is e and n, the private key is d and n, with e times d equal to 1 modulo phi. Its safety rests on factoring n being hard."

**Real-life example:** mixing two paints is easy, separating them is not. (17)

**45. What does Diffie-Hellman solve?**

**Say:** "Two people create a shared secret over an open channel. Alone it does not prove who the other side is, so TLS adds a certificate and signature."

**Real-life example:** both add a secret colour to a public one and reach the same mix. (17)

**46. What does a digital signature prove?**

**Say:** "Origin and integrity, and it gives non-repudiation. I hash the document and sign the hash with my private key; anybody checks it with my public key."

**Real-life example:** a wax seal that everybody knows and only the king can make. (17)

**47. IPsec versus TLS?**

**Say:** "IPsec works at the network layer and protects all IP traffic, as in a site-to-site VPN. TLS protects one application connection."

**Real-life example:** a private road against one armoured car. (17)

**48. Name three network attacks and defences.**

**Say:** "ARP spoofing: dynamic ARP inspection and TLS. SYN flood: SYN cookies. DDoS: CDN, rate limits and scrubbing."

**Real-life example:** fake callers who block a pizza shop's phone. (17)

**49. Substitution versus transposition cipher?**

**Say:** "Substitution replaces letters, as in Caesar. Transposition reorders them, as in rail fence. AES combines both ideas."

**Real-life example:** code names against shuffled pages. (17)

## Quick questions

**1. PDU of each layer?**

Data, segment, packet, frame, bits.

**2. Private IP ranges?**

10/8, 172.16/12, 192.168/16.

**3. What is the MTU of Ethernet?**

1500 bytes.

**4. What is a socket?**

An endpoint: IP, port and protocol.

**5. What is a default gateway?**

The router address for traffic that leaves my network.

**6. Ping uses which protocol?**

ICMP, no port.

**7. Why does Wi-Fi use CSMA/CA?**

It cannot detect collisions while sending.

**8. What is a VLAN?**

A logical broadcast domain on a switch.

**9. What is the TTL?**

A hop limit in IP; a cache time in DNS. Two different things.

**10. What is a CDN?**

Servers near users that keep copies of content.

**11. What is a VPN?**

An encrypted tunnel over a public network.

**12. What is a load balancer?**

It spreads requests over servers. Layer 4 uses IP and port, layer 7 uses HTTP content.

**13. RIP versus OSPF?**

Hop count and Bellman-Ford, versus bandwidth cost and Dijkstra.

**14. Why IPv6?**

2¹²⁸ addresses, simpler header, automatic configuration.

**15. What is jitter?**

Variation in delay.

## Scenarios

### 21. The site works by IP but not by name.

**Say:** "DNS problem. I run `dig` with my resolver, then `dig @8.8.8.8`. If the second one works, my resolver or its cache is at fault." (17)

### 22. Connection refused, or connection timed out?

**Say:** "Refused: the host answered with a reset, so nothing listens on that port. I check with `ss -tulpn`. Timeout: no answer, so I look at the firewall, security group, route or a wrong address." (15, 17)

### 23. The app runs in Docker but cannot be opened from the host.

**Say:** "I check whether it binds to 127.0.0.1 inside the container instead of 0.0.0.0, and whether the port is published." (11)

### 24. An API is slow only for users far away.

**Say:** "RTT. I count round trips: DNS, TCP, TLS, request. Then I reuse connections, put a CDN in front, or deploy in a nearer region." (5, 16)

### 25. The server has thousands of CLOSE_WAIT sockets.

**Say:** "The other side closed, but our code did not. I look for a response or connection that is never closed." (15)

### 26. Many clients retry at once after an outage.

**Say:** "Exponential backoff with jitter, a retry limit and a circuit breaker, the same idea as in Ethernet." (9)

### 27. A user pays twice after a timeout.

**Say:** "A timeout does not mean failure; only the reply may be lost. I make the request idempotent with a key that the server remembers." (16)

### 28. Small requests work, large uploads hang on the VPN.

**Say:** "MTU problem: the tunnel headers make packets too large, and the ICMP message about it is blocked. I lower the MTU or clamp the MSS." (13)

### 29. Design a chat app: which protocols?

**Say:** "HTTPS for login and history, WebSocket for messages, WebRTC over UDP for calls, and push notifications when the app is closed." (16)

## Numericals

```text
1. 1500-byte packet, 100 Mbps, 2000 km, 2 x 10^8 m/s. Total delay?
   Tt = 12,000 / 10^8 = 0.12 ms   Tp = 10 ms   -> 10.12 ms

2. Host 192.168.5.130/26. Network, broadcast, hosts?
   Block 64 -> network .128, broadcast .191, hosts .129 to .190

3. 1 Mbps link, 1000-bit frames, one-way delay 9.5 ms. Window for 100 %?
   Tt = 1 ms, a = 9.5 -> 1 + 2a = 20

4. Window 64 KB (65,536 B), RTT 100 ms. Best throughput?
   65,536 x 8 / 0.1 = 5.24 Mbps, even on a 1 Gbps link

5. Datagram 1420 bytes (20 header), MTU 620. Fragments?
   600 data each: 600, 600, 200 -> 3 fragments, offsets 0, 75, 150

6. ssthresh 8 MSS, cwnd starts at 1. cwnd in the 6th RTT?
   1, 2, 4, 8, 9, 10 -> 10 MSS

7. Full mesh of 12 routers: links?
   12 x 11 / 2 = 66
```

```text
8. 3000 Hz channel, S/N = 30 dB. Capacity?
   Ratio 1000 -> 3000 x log2(1001) = about 29.9 kbps

9. Token bucket 1 MB, 10 MB/s tokens, 20 MB/s output. Time for 12 MB?
   0.1 s burst sends 2 MB, then 10 MB at 10 MB/s -> 1.1 s

10. SRTT 100, RTTVAR 10, sample 140 (ms). New RTO?
    RTTVAR 17.5, SRTT 105 -> 105 + 70 = 175 ms
```

## Common mistakes

| Do not say | Say |
|---|---|
| "The internet is the web" | The web is one service on the internet |
| "UDP is useless because it loses data" | Good when late data has no value |
| "HTTPS means that the site is honest" | The connection is encrypted and the domain verified |
| "Private IPs are secure" | They are not routed publicly; you still need rules |
| "Bandwidth is speed" | Capacity; latency is another thing |
| "NAT is a firewall" | It hides hosts but is not a policy |
| "Slow start is slow" | It grows exponentially |
| "Base64 encrypts" | It only encodes |

## The last evening

1. Draw the OSI table and the TCP handshake from memory.
2. Say the URL answer aloud in two minutes.
3. Solve one subnet, one CRC and one window question.
4. Repeat the port table.
5. Prepare one real networking bug you fixed, using *situation, action, result*.

## More questions: Introduction to Computer Networks

### 30. What is a computer network?

**Say:** Nodes connected by links, exchanging data by following protocols.

### 31. Internet versus World Wide Web?

**Say:** The internet is the global network; the web is one service on it, using HTTP and URLs.

### 32. Internet, intranet and extranet?

**Say:** Public global network; private network of one organisation; part of an intranet opened to partners.

### 33. What are the elements of a protocol?

**Say:** Syntax, semantics and timing.

### 34. Is a switch a node?

**Say:** Yes. A node is any device that sends, receives or forwards data.

### 35. LAN versus WAN?

**Say:** A LAN covers a small area and is owned by one organisation. A WAN covers large distances through providers, with more delay.

### 36. Is Wi-Fi half duplex or full duplex?

**Say:** Half duplex on one channel: a radio normally cannot hear others while it transmits.

### 37. Why is a video call given priority over email?

**Say:** It is real-time. Email can wait two seconds; a voice cannot. That is QoS.

### 38. Can one computer be both client and server?

**Say:** Yes. A backend server is a server to the browser and a client to the database.

### 39. What is an RFC?

**Say:** Request for Comments: the document series in which internet standards are published.

## More questions: Topologies and Network Devices

### 40. Which topology is most common in LANs, and why?

**Say:** Star with a switch. A cable fault affects one node, and adding a node is easy.

### 41. Links needed for a full mesh of 8 nodes?

**Say:** 8 × 7 / 2 = 28.

### 42. Hub versus switch versus router?

**Say:** Layer 1, repeats bits to all. Layer 2, forwards frames by MAC. Layer 3, forwards packets by IP between networks.

### 43. How does a switch fill its MAC table?

**Say:** From the *source* MAC address of incoming frames. Entries expire when unused.

### 44. What does a switch do with an unknown destination?

**Say:** Floods the frame to all ports except the one it came from.

### 45. What is a layer 3 switch?

**Say:** A switch that can also route between VLANs in hardware.

### 46. Repeater versus amplifier?

**Say:** A repeater rebuilds the digital signal; an amplifier also boosts the noise.

### 47. You can ping 8.8.8.8 but cannot open google.com. Why?

**Say:** Name resolution is probably failing. Check the DNS server setting.

### 48. What does a router do with a broadcast?

**Say:** It does not forward it by default.

### 49. Two PCs with 10.0.0.2/24 and 192.168.1.2/24 are on one switch. Can they talk?

**Say:** Not directly. They are in different IP networks, so they need a router.

## More questions: Layering, the OSI Model and TCP/IP

### 50. Name the seven layers, bottom to top.

**Say:** Physical, data link, network, transport, session, presentation, application.

### 51. Which layers does a router use? A switch?

**Say:** Router: 1 to 3. Switch: 1 and 2.

### 52. Where does encryption belong in OSI?

**Say:** Presentation. In practice TLS works between the application and TCP.

### 53. Transport versus network layer?

**Say:** Process to process using ports, versus host to host using IP.

### 54. Which layer adds a trailer?

**Say:** Data link: the frame check sequence (CRC).

### 55. Does the MAC address of a website's server reach your PC?

**Say:** No. You only see the MAC of your gateway, unless the server is in your LAN.

### 56. Can two applications use the same port?

**Say:** Not for listening on the same IP and protocol. TCP 53 and UDP 53 can be used at once.

### 57. At which layer does ARP work?

**Say:** Between 2 and 3. It helps IP but travels directly in a frame.

### 58. What does "layer 7 load balancer" mean?

**Say:** It reads HTTP content, such as path or headers. A layer 4 one uses only IP and port.

### 59. A site does not open. How do layers help?

**Say:** Go up: link light, IP address, ping gateway, ping server, test the port, then check the HTTP response.

## More questions: Physical Layer, Media and Switching

### 60. Why are wires in a cable twisted?

**Say:** To reduce crosstalk and external interference.

### 61. What does 100Base-TX mean?

**Say:** 100 Mbps, baseband signalling, twisted pair.

### 62. Bit rate and baud rate?

**Say:** Bits per second against signal changes per second. In Manchester, baud is twice the bit rate.

### 63. Why is fibre used under the sea?

**Say:** High capacity, low loss over long distance, and no electromagnetic interference.

### 64. Which switching does the internet use?

**Say:** Packet switching, datagram approach.

### 65. When is circuit switching better?

**Say:** For constant, continuous traffic that needs fixed delay.

### 66. Why can datagrams arrive out of order?

**Say:** Each may take a different path or wait in a different queue.

### 67. What is a virtual circuit identifier?

**Say:** A short number, valid on one link, that tells the switch which path to use.

## More questions: Network Performance

### 68. Bandwidth versus latency?

**Say:** How much per second, against how long it takes to arrive.

### 69. Does doubling bandwidth halve latency?

**Say:** No. It halves only the transmission delay.

### 70. Which delay changes most from moment to moment?

**Say:** Queuing delay, because it depends on traffic.

### 71. An API is slow only for users in another continent. What do you check?

**Say:** RTT and number of round trips. Reuse connections, use a CDN or a nearer region.

### 72. What is packet loss caused by?

**Say:** Mostly full router queues; also bit errors, especially on wireless.

### 73. Why can a truck of hard disks beat the internet?

**Say:** Huge bandwidth, terrible latency.

### 74. Low bandwidth or high latency: which hurts online games?

**Say:** High latency and jitter. Games send little data.

## More questions: Data Link Layer and Framing

### 75. Name the five data link services.

**Say:** Framing, addressing, flow control, error control, access control.

### 76. Why is error control needed at both layer 2 and layer 4?

**Say:** Layer 2 checks each link quickly; layer 4 checks end to end, including damage inside routers.

### 77. What is the maximum overhead of bit stuffing?

**Say:** One bit per five data bits, that is 20%, for data of all 1s.

### 78. What is the drawback of character count?

**Say:** One damaged count loses synchronization for the following frames.

### 79. Difference between LLC and MAC?

**Say:** LLC serves the network layer; MAC controls the medium and builds the frame.

### 80. Where is PPP used today?

**Say:** Mainly as PPPoE between home routers and providers.

## More questions: Error Detection and Correction

### 81. Difference between detection and correction?

**Say:** Detection only finds an error and asks for a resend. Correction repairs it.

### 82. Which errors does single parity miss?

**Say:** Any even number of flipped bits.

### 83. Why is CRC better than a checksum?

**Say:** It detects all bursts up to its degree, and reordered words too.

### 84. How many zeros are appended in CRC?

**Say:** The degree of the generator: divisor length minus one.

### 85. How many parity bits for 4, 8 and 11 data bits?

**Say:** 3, 4 and 4, from 2^r ≥ m + r + 1.

### 86. Does CRC protect against a hacker?

**Say:** No. An attacker can recompute it. Use a MAC or digital signature.

### 87. Where are checksum and CRC used?

**Say:** Checksum in IP, TCP, UDP. CRC in Ethernet, Wi-Fi, disks and ZIP files.

## More questions: Flow Control and ARQ

### 88. Flow control versus congestion control?

**Say:** Protects the receiver, versus protects the network.

### 89. Why does Stop-and-Wait need sequence numbers?

**Say:** If an ACK is lost, the retransmitted frame would be taken as new data.

### 90. What is a cumulative ACK?

**Say:** ACK n means everything before n arrived.

### 91. Why is the Selective Repeat window at most 2^(m−1)?

**Say:** Old and new windows must not overlap, or a duplicate looks like a new frame.

### 92. What is piggybacking?

**Say:** Sending an ACK inside a data frame going the other way.

### 93. Which is better on a noisy link?

**Say:** Selective Repeat, because fewer frames are sent again.

### 94. Is TCP Go-Back-N or Selective Repeat?

**Say:** A hybrid: cumulative ACKs, receiver buffering and optional SACK.

### 95. What if the timeout is too short? Too long?

**Say:** Too short: useless duplicates. Too long: slow recovery. TCP measures the RTT to choose it.

## More questions: Multiple Access Protocols

### 96. Why does CSMA still have collisions?

**Say:** Propagation delay: a station may sense idle while a signal is on its way.

### 97. Why does Ethernet have a minimum frame size?

**Say:** So that the sender is still transmitting when a collision signal returns.

### 98. Why can Wi-Fi not use CSMA/CD?

**Say:** A radio cannot listen well while it transmits, and hidden terminals exist.

### 99. Maximum efficiency of pure and slotted ALOHA?

**Say:** 18.4% and 36.8%.

### 100. Is CSMA/CD used in your office network?

**Say:** Practically no. Switches with full-duplex links have no collisions.

### 101. What does the jam signal do?

**Say:** Makes sure every station notices the collision.

### 102. Which method gives a guaranteed maximum waiting time?

**Say:** Token passing or polling. Random access gives no guarantee.

### 103. Where is exponential backoff used outside networks?

**Say:** API retries, message queue consumers and database reconnects.

## More questions: Ethernet, Wi-Fi, Bluetooth, VLAN and STP

### 104. Minimum and maximum Ethernet frame sizes?

**Say:** 64 and 1518 bytes (1522 with a VLAN tag).

### 105. What is the MTU?

**Say:** The largest packet a link carries; 1500 bytes on Ethernet.

### 106. What happens to a frame with a wrong CRC?

**Say:** It is dropped silently. A higher layer such as TCP recovers.

### 107. Hidden versus exposed terminal?

**Say:** Hidden causes collisions; exposed causes unnecessary silence.

### 108. How do two VLANs communicate?

**Say:** Through a router ("router on a stick") or a layer 3 switch.

### 109. Access port versus trunk port?

**Say:** One VLAN untagged, versus many VLANs tagged.

### 110. What is a broadcast storm?

**Say:** Broadcast frames looping and multiplying until the network is unusable.

### 111. How is the root bridge chosen?

**Say:** Lowest priority; if equal, lowest MAC address.

### 112. Why is real Wi-Fi speed lower than on the box?

**Say:** Shared half-duplex medium, overhead, distance, walls and interference.

## More questions: IPv4 Addressing

### 113. How many IPv4 addresses exist?

**Say:** 2³², about 4.3 billion.

### 114. Why subtract 2 for hosts?

**Say:** Network ID and broadcast address cannot be assigned to hosts.

### 115. Is 172.40.1.1 private?

**Say:** No. Private is 172.16 to 172.31.

### 116. What is 127.0.0.1?

**Say:** Loopback: the machine talks to itself, without using the network card.

### 117. 0.0.0.0 versus 127.0.0.1 for a server?

**Say:** All interfaces, versus reachable only from the same machine.

### 118. Can two devices have the same IP?

**Say:** In different private networks yes, in the same network no (IP conflict).

### 119. What does a 169.254.x.x address tell you?

**Say:** The device did not get an address from DHCP.

### 120. Which class is 224.0.0.5?

**Say:** D, multicast. OSPF routers use it.

## More questions: Subnetting, CIDR and VLSM

### 121. What is CIDR?

**Say:** Classless addressing with any prefix length, which also allows route aggregation.

### 122. How many usable hosts in a /29?

**Say:** 6.

### 123. Subnet mask of /20?

**Say:** 255.255.240.0.

### 124. FLSM versus VLSM?

**Say:** Same mask everywhere, versus a suitable mask for each subnet.

### 125. Subnetting versus supernetting?

**Say:** Splitting (longer prefix) versus joining (shorter prefix).

### 126. Which prefix for a router-to-router link?

**Say:** /30, or /31 where supported.

### 127. Kubernetes or VPC design: what do you watch?

**Say:** Ranges must not overlap with other networks you will connect, and need room for growth.

### 128. A /16 VPC: how many /24 subnets?

**Say:** 2⁸ = 256.

## More questions: IP, Fragmentation, ARP, DHCP, NAT and IPv6

### 129. Is IP reliable?

**Say:** No. It may lose, duplicate or reorder packets. TCP adds reliability.

### 130. Why does the IPv4 checksum change at each router?

**Say:** Because the TTL changes.

### 131. Where are fragments reassembled?

**Say:** Only at the destination host.

### 132. Is ARP request broadcast or unicast?

**Say:** Request broadcast, reply unicast.

### 133. Which transport and ports does DHCP use?

**Say:** UDP 67 (server), 68 (client).

### 134. What happens if there is no DHCP server?

**Say:** The client takes a 169.254.x.x address and works only locally.

### 135. How does NAT know where a reply belongs?

**Say:** By the port number in its translation table.

### 136. Why no checksum in IPv6?

**Say:** Links and transport already check, so routers work faster.

### 137. What is a VPN tunnel's typical MTU problem?

**Say:** Extra headers make packets too big; small requests work and large ones hang.

## More questions: Routing

### 138. Routing versus forwarding?

**Say:** Building the table, versus using it for each packet.

### 139. What is longest prefix match?

**Say:** The most specific matching route is used.

### 140. Why does RIP limit hops to 15?

**Say:** To stop count to infinity quickly.

### 141. Which algorithm does each family use?

**Say:** Distance vector: Bellman-Ford. Link state: Dijkstra.

### 142. Why is BGP called path vector?

**Say:** It shares the complete list of ASes, so loops are seen: a router rejects a path containing its own AS.

### 143. What is convergence?

**Say:** The time until all routers agree after a change.

### 144. What are OSPF areas for?

**Say:** To limit flooding and calculation; all areas connect to area 0.

### 145. Can the way back be different from the way there?

**Say:** Yes. This asymmetric routing is common.

## More questions: Transport Layer, TCP and UDP

### 146. Why is TCP called connection-oriented if no physical line exists?

**Say:** Both ends keep state (sequence numbers, windows, buffers). The network knows nothing about it.

### 147. How does TCP guarantee order?

**Say:** Sequence numbers and a receive buffer.

### 148. Can the handshake carry data?

**Say:** The third message can. TCP Fast Open allows data in the SYN.

### 149. What is the MSS?

**Say:** The largest data part of a segment: normally 1500 − 20 − 20 = 1460 bytes.

### 150. What is head-of-line blocking?

**Say:** A lost segment holds back all later data in the stream. QUIC avoids it between streams.

### 151. "Connection refused" versus "connection timed out"?

**Say:** Refused: the host answered with RST, nothing listens on that port. Timed out: no answer, often a firewall or a wrong address.

### 152. Flow control versus congestion control?

**Say:** rwnd protects the receiver, cwnd protects the network.

### 153. Why does DNS use UDP?

**Say:** Small question, small answer, no handshake. It uses TCP for large answers and zone transfers.

### 154. What is a connection pool?

**Say:** A set of open connections that are reused, saving handshakes.

### 155. How do you make UDP reliable?

**Say:** Add sequence numbers, ACKs and timers in the application, or use QUIC.

## More questions: Application Layer

### 156. Is HTTP stateless? How do logins work then?

**Say:** Yes. A cookie or token is sent with every request.

### 157. GET versus POST?

**Say:** GET reads, with parameters in the URL, and can be cached. POST sends a body and changes state.

### 158. PUT versus PATCH?

**Say:** Replace the entire resource, versus change a part.

### 159. 301 versus 302?

**Say:** Permanent (browsers and search engines remember it), versus temporary.

### 160. Recursive versus iterative DNS query?

**Say:** Final answer demanded, versus a referral to the next server.

### 161. Why can a DNS change take hours?

**Say:** Resolvers keep the old record until its TTL ends.

### 162. What does a CDN do?

**Say:** Keeps copies near users, lowering RTT and load on the origin.

### 163. Forward proxy versus reverse proxy?

**Say:** Acts for clients, versus acts for servers (Nginx, load balancer).

### 164. What is CORS?

**Say:** A browser rule: a page from one origin needs permission in headers to read responses from another origin. It does not protect the server from other clients.

### 165. Can a socket serve many clients?

**Say:** The listening socket accepts them; each client gets its own connected socket.

## More questions: Network Security and Tools

### 166. Encryption, hashing and encoding?

**Say:** Reversible with a key; one-way; reversible by anyone (Base64 is not security).

### 167. Why is TLS hybrid?

**Say:** Asymmetric crypto for identity and key agreement, symmetric for speed.

### 168. What exactly does a CA do?

**Say:** Checks control over a domain and signs the certificate that binds name and public key.

### 169. What happens when a certificate expires?

**Say:** Browsers show a warning and API clients fail, so automate renewal.

### 170. Transport mode versus tunnel mode?

**Say:** Payload only, versus the entire packet with a new header.

### 171. Stateful versus stateless firewall?

**Say:** A stateful one allows replies automatically.

### 172. HTTPS: what can your provider still see?

**Say:** IP addresses, traffic size and time, and usually the host name (SNI). Not the path or content.

### 173. How do you handle a DDoS attack?

**Say:** CDN or scrubbing service, rate limiting, autoscaling, and blocking patterns at the edge.

### 174. How would you store passwords?

**Say:** Salted with Argon2 or bcrypt.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Computer Networks](https://www.youtube.com/playlist?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx) by Neso Academy, [Computer Networking course](https://youtu.be/IPvYjXCsTg8) by Kunal Kushwaha, and [Computer Networks](https://www.youtube.com/playlist?list=PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_) by Gate Smashers, with corrections and additions.

</div>
