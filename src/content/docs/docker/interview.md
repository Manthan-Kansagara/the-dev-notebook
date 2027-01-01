---
title: "Docker interview questions"
description: "Docker interview questions: Images, containers, networks, volumes, Compose and registries."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Docker documents" data-pagefind-ignore><a href="/docker/handbook/">Handbook</a><a href="/docker/interview/" aria-current="true">Interview</a><a href="/docker/visual/">Visual guide</a><a href="/docker/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Docker Engine 29 and Compose v5</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Docker_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

How to approach a question, how deep to go and where to stop, followed by spoken answers.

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
| Depth 4 | 2 to 5 minutes, as a conversation | incidents and debugging |

Stop when you have answered, given one reason and one example. If a question is debugging, say what you would **check first**, then the next step.

## Part 2: Basics

### 1. What is Docker?

*Depth 2*

**Say:** Docker is a platform to package an application with its dependencies and configuration into an image, and run it as an isolated container. It behaves the same on a laptop and a server.

**Add if asked:** It removes version conflicts and long setup guides.

### 2. Image or container: what is the difference?

*Depth 1*

**Say:** An image is the read-only package; a container is a running instance of it with its own writable layer. One image can start many containers.

### 3. Container or virtual machine?

*Depth 3*

**Say:** A VM has its own kernel and full OS on a hypervisor. A container shares the host kernel and isolates only the processes. So containers are smaller and start faster, but isolation is weaker.

**Add:** In production containers often run on VMs.

**Follow-up:** *Can a Linux container run on Windows?* Not on the Windows kernel; Docker Desktop runs it in a Linux VM.

### 4. What are image layers?

*Depth 2*

**Say:** Read-only, stacked changes. Instructions such as RUN and COPY create them. They are cached and shared, which makes builds and pulls faster.

### 5. What happens on `docker run nginx`?

*Depth 3*

**Say:** The CLI calls the daemon. If the image is missing, it is pulled from Docker Hub. A container is created with a writable layer and network, then the main process starts. Without -d I stay attached to its output.

### 6. `run`, `start` and `exec`?

*Depth 2*

**Say:** run creates and starts a new container. start restarts a stopped one with the same settings. exec runs an extra command in a running one.

### 7. What does `-p 8080:80` mean?

*Depth 1*

**Say:** Host port 8080 forwards to container port 80.

### 8. Why does `docker run ubuntu` exit immediately?

*Depth 2*

**Say:** A container lives only as long as its main process. Ubuntu's default is bash, which exits with no terminal. I would use -it, or give it a long-running command.

## Part 3: Dockerfile and images

### 9. `CMD` or `ENTRYPOINT`?

*Depth 3*

**Say:** ENTRYPOINT is the executable; CMD gives default arguments. Command-line arguments replace CMD but are appended to ENTRYPOINT. With ENTRYPOINT sleep and CMD 5, running the image sleeps 5, and adding 10 sleeps 10.

**Add:** Use exec (JSON) form so they combine and signals reach the app.

### 10. `RUN` or `CMD`?

*Depth 1*

**Say:** RUN executes while building and becomes part of the image. CMD is what runs when the container starts.

### 11. How does the build cache work?

*Depth 2*

**Say:** Docker reuses a layer while the instruction and its files are unchanged; after the first change everything below is rebuilt. So I copy package.json and install before copying the code.

### 12. How would you make an image smaller?

*Depth 3*

**Say:** A small base image, a multi-stage build so compilers stay out of the final image, a .dockerignore file, and only production dependencies.

**Add:** Deleting a file in a later layer does not shrink earlier layers.

### 13. `COPY` or `ADD`?

*Depth 1*

**Say:** COPY by default. ADD also unpacks local archives and can fetch URLs, so I use it only when I need that.

### 14. Does `EXPOSE` publish a port?

*Depth 1*

**Say:** No. It documents the port. Publishing needs -p or ports in Compose.

### 15. How do you pass secrets?

*Depth 3*

**Say:** Never in the Dockerfile or image. At run time through a secrets manager or mounted secret files; BuildKit secret mounts for build-time credentials.

## Part 4: Networking and storage

### 16. Which networks does Docker have?

*Depth 2*

**Say:** bridge, the default private network; host, which uses the host's network stack; and none. I usually create a user-defined bridge per application.

### 17. How do two containers talk?

*Depth 2*

**Say:** On the same user-defined network they use each other's names, resolved by Docker's DNS. I do not use IPs because they change, and the default bridge has no name lookup.

### 18. Where does data go when a container is removed?

*Depth 1*

**Say:** The writable layer is deleted. Data survives only if it is in a volume or bind mount.

### 19. Volume or bind mount?

*Depth 2*

**Say:** A volume is managed by Docker and is my choice for database data. A bind mount maps a path I choose, which suits live code during development.

### 20. What is copy-on-write?

*Depth 2*

**Say:** Image layers are read-only. When a container changes a file from the image, it is first copied to the writable layer and the copy is changed.

## Part 5: Compose, registry, internals

### 21. Why Docker Compose?

*Depth 2*

**Say:** It puts several containers and their settings in one version-controlled file, so one command starts the whole stack on one host, with a shared network.

### 22. Does `depends_on` wait until the database is ready?

*Depth 2*

**Say:** Not by itself; it only orders startup. I add a healthcheck and condition service_healthy, and the app also retries.

### 23. How do you push to a private registry?

*Depth 2*

**Say:** Log in, tag the image with the registry address, then push. For ECR I get a token with aws ecr get-login-password and pipe it to docker login.

### 24. Why not deploy `latest`?

*Depth 2*

**Say:** The tag moves, so I cannot tell what is running or roll back reliably. I tag with a version or commit hash, or pin a digest.

### 25. What makes isolation work?

*Depth 3*

**Say:** Linux namespaces limit what a process can see, such as processes, network and mounts. cgroups limit what it can use, such as CPU and memory. A layered file system provides its files.

### 26. What are the parts of Docker Engine?

*Depth 2*

**Say:** The CLI, the REST API and the daemon. The daemon uses containerd and runc to run containers.

### 27. Swarm or Kubernetes?

*Depth 3*

**Say:** Both run containers across many machines. Swarm is built into Docker and simple. Kubernetes has more features and a much larger ecosystem, at the cost of complexity. For one small server I would stay with Compose.

### 28. Does Kubernetes need Docker?

*Depth 2*

**Say:** No. It typically uses containerd or CRI-O. Images built with Docker follow the OCI standard, so they still run.

## Part 6: Debugging and scenarios

### 29. A container keeps restarting. What do you do?

*Depth 4*

**Say:** First docker ps -a for the status and exit code, then docker logs. I check inspect for the command, environment and whether it was killed for memory. If it dies too fast to exec into, I run the image with a shell as entrypoint.

**Exit codes:** 137 means it was killed (often out of memory), 127 command not found, 1 an application error.

### 30. The app cannot reach the database in Compose.

*Depth 4*

**Say:** I check that the connection string uses the service name, not localhost, that both services share a network, that the database is healthy, and the credentials.

**Why localhost fails:** Inside a container, localhost is that container.

### 31. The site is not reachable from the browser.

*Depth 4*

**Say:** Is the container running? Is the port published, and to the right container port? Is the app listening on 0.0.0.0 and not only 127.0.0.1? Then logs and firewall.

### 32. Your database lost its data after a deploy.

*Depth 4*

**Say:** Probably no volume, the wrong mount path, or down -v. I would check the mounts with inspect and existing volumes, restore from backup, then mount a named volume at the correct path.

### 33. The build is very slow.

*Depth 3*

**Say:** Check the instruction order for cache reuse, the size of the build context and the .dockerignore file, then use cache mounts or a CI cache.

### 34. The disk on the build server is full.

*Depth 3*

**Say:** docker system df to see what uses space, then prune stopped containers, unused images and build cache. I would be careful with volumes because they hold data.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Docker Tutorial for Beginners](https://www.youtube.com/watch?v=3c-iBn73dDE) by TechWorld with Nana and [Docker Tutorial for Beginners](https://www.youtube.com/watch?v=fqMOX6JJhGo) by KodeKloud, on freeCodeCamp.org, with corrections and additions.

</div>
