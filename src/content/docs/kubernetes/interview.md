---
title: "Kubernetes interview questions"
description: "Kubernetes interview questions: Pods, Deployments, Services, storage, Ingress, Helm and scaling."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Kubernetes documents" data-pagefind-ignore><a href="/kubernetes/handbook/">Handbook</a><a href="/kubernetes/interview/" aria-current="true">Interview</a><a href="/kubernetes/visual/">Visual guide</a><a href="/kubernetes/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Kubernetes 1.37 and Helm 4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kubernetes_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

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

### For a deployment design question

1. **What runs**: stateless API, worker, database, scheduled job.
2. **Traffic**: who calls what, from inside or outside.
3. **Configuration** and secrets.
4. **State**: what must survive, and is a managed database better?
5. **Failure**: a Pod, a node, a bad release.
6. **Scale and cost**: requests, limits, autoscaling.
7. **Observe**: logs, metrics, alerts.

### Be honest about experience

**Say:** I have run these on a local cluster; in production I would confirm the details with the platform team.

## Part 2: Basics

### 1. What is Kubernetes and why use it?

*Depth 2*

**Say:** It is a container orchestration system. I declare the state I want, such as three copies of my API, and controllers keep making reality match it. That gives self-healing, scaling, rolling updates and service discovery across many machines.

**Add if asked:** For one small app it is often more than needed; Docker Compose or a managed platform is simpler.

### 2. Docker versus Kubernetes?

*Depth 2*

**Say:** Docker builds images and runs containers on one machine. Kubernetes runs containers across a cluster and manages them. They work together.

**Follow-up:** *Did Kubernetes drop Docker?* It removed dockershim in 1.24 and uses runtimes such as containerd. Images built with Docker still run.

### 3. Explain the architecture.

*Depth 3*

**Say:** The control plane has the API server, etcd, the scheduler and the controller manager. Each worker node has a kubelet, a container runtime and usually kube-proxy. Everything goes through the API server, and only it talks to etcd.

### 4. What happens when you run `kubectl apply` on a Deployment?

*Depth 3*

**Say:** The API server authenticates and validates it and stores it in etcd. The Deployment controller creates a ReplicaSet, which creates Pods. The scheduler assigns each Pod to a node. That node's kubelet pulls the image, starts the containers and reports status.

### 5. What is a Pod? Why not just containers?

*Depth 2*

**Say:** The smallest unit I can create. Its containers share one IP, can share volumes and are scheduled together. That lets a helper such as a proxy or log shipper sit beside the app. Usually there is one app container per Pod.

### 6. Declarative or imperative?

*Depth 1*

**Say:** Declarative: YAML in git with `kubectl apply`, so changes are reviewed and repeatable. Imperative commands are for learning and debugging.

## Part 3: Workloads

### 7. Deployment, ReplicaSet and Pod?

*Depth 2*

**Say:** A ReplicaSet keeps N Pods running. A Deployment manages ReplicaSets to add rolling updates and rollback. I create Deployments and rarely touch the other two.

### 8. How does a rolling update work?

*Depth 3*

**Say:** A new ReplicaSet is scaled up while the old one is scaled down, within `maxSurge` and `maxUnavailable`. A new Pod counts only when its readiness probe passes, so a broken release stalls instead of replacing healthy Pods. `kubectl rollout undo` returns to the previous ReplicaSet.

**Follow-up:** *What must be true of the app?* Old and new versions must work side by side, including with the database schema.

### 9. Deployment versus StatefulSet?

*Depth 3*

**Say:** Deployment Pods are interchangeable. StatefulSet Pods have stable names, their own volume each, per-Pod DNS through a headless Service, and ordered start and stop. It does not replicate data; the database or an operator does.

### 10. DaemonSet, Job, CronJob?

*Depth 2*

**Say:** DaemonSet puts one Pod on every node, for log or metric agents. A Job runs to completion, for a migration. A CronJob creates Jobs on a schedule.

## Part 4: Networking

### 11. What is a Service and why is it needed?

*Depth 2*

**Say:** Pod IPs change whenever Pods are replaced. A Service gives a stable IP and DNS name, chooses Pods by label and balances across the ready ones.

### 12. Explain the Service types.

*Depth 3*

**Say:** ClusterIP is internal only and the default. NodePort also opens a port from 30000 to 32767 on every node. LoadBalancer also asks the cloud for a load balancer. Headless, with `clusterIP: None`, returns Pod IPs in DNS, which StatefulSets use.

### 13. `port`, `targetPort`, `nodePort`?

*Depth 2*

**Say:** `port` is where the Service listens, `targetPort` is where the container listens, and `nodePort` is the port opened on the nodes.

### 14. What is Ingress?

*Depth 2*

**Say:** HTTP routing rules by host and path, with TLS, in front of many Services through one entry point. It needs an Ingress controller to do anything.

**Add if asked:** The community ingress-nginx controller was retired in March 2026, and Gateway API is the successor to Ingress, with a Gateway and HTTPRoutes.

### 15. How do two services talk to each other?

*Depth 1*

**Say:** By Service DNS name: `redis` in the same namespace, `redis.database` from another.

## Part 5: Configuration and storage

### 16. ConfigMap versus Secret?

*Depth 2*

**Say:** Both keep configuration outside the image. Secrets are for sensitive values, but they are only base64 encoded, so I restrict them with RBAC, enable encryption at rest or use an external secret manager.

### 17. You changed a ConfigMap and nothing happened. Why?

*Depth 2*

**Say:** Environment variables are read only when the container starts. I restart the Deployment. Mounted files update after a delay, but the app must re-read them.

### 18. Explain PV, PVC and StorageClass.

*Depth 3*

**Say:** A PV is real storage, a PVC is a request for it, and a StorageClass creates PVs on demand. The Pod refers only to the claim, so the app does not care which storage is underneath.

### 19. Would you run your database in Kubernetes?

*Depth 3*

**Say:** It depends on the team. A managed database is usually less work: backups, failover and upgrades are handled. If it must be in the cluster, I would use a StatefulSet through a mature operator, with tested backups.

## Part 6: Operating it

### 20. Liveness, readiness and startup probes?

*Depth 3*

**Say:** Startup covers slow boots. Liveness failing restarts the container. Readiness failing only removes the Pod from the Service. I never put a database check in liveness, or an outage would restart every Pod.

### 21. Requests versus limits?

*Depth 2*

**Say:** The request is what the scheduler reserves; the limit is the ceiling. Too much CPU is throttled; too much memory gets the container OOM-killed.

### 22. How does autoscaling work?

*Depth 3*

**Say:** The HPA compares a metric, often CPU as a share of the request, with a target and changes the replica count. It needs metrics-server. If Pods cannot be placed, a node autoscaler adds nodes. For queue workers I would scale on queue length with KEDA.

### 23. How do you deploy with zero downtime?

*Depth 3*

**Say:** At least two replicas, a rolling update with `maxUnavailable: 0`, a correct readiness probe, handling SIGTERM to finish in-flight requests, sometimes a short preStop delay, and database changes compatible with both versions.

### 24. What is Helm?

*Depth 2*

**Say:** A package manager and templating tool. A chart plus values becomes a release, which I can upgrade and roll back as one unit. Helm 2's Tiller was removed in Helm 3; Helm 4 is current.

### 25. How do you secure a cluster?

*Depth 3*

**Say:** Least-privilege RBAC and a ServiceAccount per app, NetworkPolicies, non-root read-only containers, Pod Security Standards, scanned and pinned images, and protected Secrets.

### 26. What are namespaces for?

*Depth 2*

**Say:** Grouping, separating teams or stages, and applying access rules and quotas. They do not block network traffic by themselves.

## Part 7: Scenarios and debugging

### 27. A Pod is in CrashLoopBackOff.

*Depth 4*

**Say:** The container starts and exits repeatedly. I run `kubectl describe pod` for the exit reason and events, then `kubectl logs --previous`. Common causes are missing configuration, a failing dependency at start-up, a wrong command, an OOM kill or a too-strict liveness probe.

```bash
kubectl describe pod api-xyz
kubectl logs api-xyz --previous
```

### 28. A Pod is Pending.

*Depth 3*

**Say:** It has not started. `describe` shows why: not enough CPU or memory for the requests, an unbound PVC, a taint or affinity rule. A full quota shows up on the ReplicaSet instead, because the Pod is never created.

### 29. The Service does not respond.

*Depth 4*

**Say:** I check that Pods are Ready, then the EndpointSlices. If empty, the selector does not match the labels or readiness fails. If filled, I check `targetPort`, that the app listens on `0.0.0.0` and not only localhost, then NetworkPolicies and DNS.

### 30. ImagePullBackOff.

*Depth 2*

**Say:** The image cannot be pulled: wrong name or tag, a private registry without `imagePullSecrets`, or a network or rate limit problem.

### 31. A release is bad. What do you do?

*Depth 3*

**Say:** Roll back first with `kubectl rollout undo` or `helm rollback`, then fix the files in git so the next deploy does not repeat it, then investigate.

### 32. A node dies. What happens?

*Depth 3*

**Say:** It is marked NotReady. After a timeout, five minutes by default, its Pods are evicted and controllers create replacements elsewhere. Services stop sending traffic to them sooner. Spreading replicas across nodes avoids an outage.

### 33. Design the deployment of a web API with a worker and a database.

*Depth 4*

**Say:** API as a Deployment with probes, requests and an HPA, behind a ClusterIP Service and a Gateway or Ingress with TLS. Worker as a separate Deployment scaled on queue length, with no Service. Migrations as a Job. Database managed outside the cluster. ConfigMap and Secrets for settings, CI building pinned images, and logs and metrics collected.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 33. Design the deployment of a web API with a worker and a database." style="--w:234px"><svg id="d8191bb434e2d" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 234.28125px;" viewBox="0 0 234.28125 673" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d8191bb434e2d{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d8191bb434e2d .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d8191bb434e2d .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d8191bb434e2d .error-icon{fill:var(--d-fill-3);}#d8191bb434e2d .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d8191bb434e2d .edge-thickness-normal{stroke-width:1px;}#d8191bb434e2d .edge-thickness-thick{stroke-width:3.5px;}#d8191bb434e2d .edge-pattern-solid{stroke-dasharray:0;}#d8191bb434e2d .edge-thickness-invisible{stroke-width:0;fill:none;}#d8191bb434e2d .edge-pattern-dashed{stroke-dasharray:3;}#d8191bb434e2d .edge-pattern-dotted{stroke-dasharray:2;}#d8191bb434e2d .marker{fill:var(--d-line);stroke:var(--d-line);}#d8191bb434e2d .marker.cross{stroke:var(--d-line);}#d8191bb434e2d svg{font-family:Inter Variable;font-size:14px;}#d8191bb434e2d p{margin:0;}#d8191bb434e2d .label{font-family:Inter Variable;color:var(--d-text);}#d8191bb434e2d .cluster-label text{fill:var(--d-text);}#d8191bb434e2d .cluster-label span{color:var(--d-text);}#d8191bb434e2d .cluster-label span p{background-color:transparent;}#d8191bb434e2d .label text,#d8191bb434e2d span{fill:var(--d-text);color:var(--d-text);}#d8191bb434e2d .node rect,#d8191bb434e2d .node circle,#d8191bb434e2d .node ellipse,#d8191bb434e2d .node polygon,#d8191bb434e2d .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d8191bb434e2d .rough-node .label text,#d8191bb434e2d .node .label text,#d8191bb434e2d .image-shape .label,#d8191bb434e2d .icon-shape .label{text-anchor:middle;}#d8191bb434e2d .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d8191bb434e2d .rough-node .label,#d8191bb434e2d .node .label,#d8191bb434e2d .image-shape .label,#d8191bb434e2d .icon-shape .label{text-align:center;}#d8191bb434e2d .node.clickable{cursor:pointer;}#d8191bb434e2d .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d8191bb434e2d .arrowheadPath{fill:#0b0b0b;}#d8191bb434e2d .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d8191bb434e2d .flowchart-link{stroke:var(--d-line);fill:none;}#d8191bb434e2d .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d8191bb434e2d .edgeLabel p{background-color:var(--d-fill-3);}#d8191bb434e2d .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d8191bb434e2d .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d8191bb434e2d .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d8191bb434e2d .cluster text{fill:var(--d-text);}#d8191bb434e2d .cluster span{color:var(--d-text);}#d8191bb434e2d .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d8191bb434e2d .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d8191bb434e2d div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d8191bb434e2d .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d8191bb434e2d rect.text{fill:none;stroke-width:0;}#d8191bb434e2d .icon-shape,#d8191bb434e2d .image-shape{background-color:var(--d-fill-3);text-align:center;}#d8191bb434e2d .icon-shape p,#d8191bb434e2d .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d8191bb434e2d .icon-shape .label rect,#d8191bb434e2d .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d8191bb434e2d .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d8191bb434e2d .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d8191bb434e2d .node .neo-node{stroke:var(--d-border);}#d8191bb434e2d [data-look="neo"].node rect,#d8191bb434e2d [data-look="neo"].cluster rect,#d8191bb434e2d [data-look="neo"].node polygon{stroke:url(#d8191bb434e2d-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d8191bb434e2d [data-look="neo"].swimlane.cluster rect{filter:none;}#d8191bb434e2d [data-look="neo"].node path{stroke:url(#d8191bb434e2d-gradient);stroke-width:1px;}#d8191bb434e2d [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d8191bb434e2d [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d8191bb434e2d [data-look="neo"].node circle{stroke:url(#d8191bb434e2d-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d8191bb434e2d [data-look="neo"].node circle .state-start{fill:#000000;}#d8191bb434e2d [data-look="neo"].icon-shape .icon{fill:url(#d8191bb434e2d-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d8191bb434e2d [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d8191bb434e2d-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d8191bb434e2d :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d8191bb434e2d_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d8191bb434e2d_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d8191bb434e2d_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d8191bb434e2d_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d8191bb434e2d_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d8191bb434e2d_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d8191bb434e2d_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d8191bb434e2d_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d8191bb434e2d_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d8191bb434e2d_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d8191bb434e2d_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d8191bb434e2d_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M101.484,59L101.484,63.167C101.484,67.333,101.484,75.667,101.484,83.333C101.484,91,101.484,98,101.484,101.5L101.484,105" id="d8191bb434e2d-L_U_G_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_U_G_0" data-points="W3sieCI6MTAxLjQ4NDM3NSwieSI6NTl9LHsieCI6MTAxLjQ4NDM3NSwieSI6ODR9LHsieCI6MTAxLjQ4NDM3NSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#d8191bb434e2d_flowchart-v2-pointEnd)"></path><path d="M101.484,160L101.484,164.167C101.484,168.333,101.484,176.667,101.484,184.333C101.484,192,101.484,199,101.484,202.5L101.484,206" id="d8191bb434e2d-L_G_S_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_G_S_0" data-points="W3sieCI6MTAxLjQ4NDM3NSwieSI6MTYwfSx7IngiOjEwMS40ODQzNzUsInkiOjE4NX0seyJ4IjoxMDEuNDg0Mzc1LCJ5IjoyMTB9XQ==" data-look="classic" marker-end="url(#d8191bb434e2d_flowchart-v2-pointEnd)"></path><path d="M101.484,261L101.484,265.167C101.484,269.333,101.484,277.667,101.484,285.333C101.484,293,101.484,300,101.484,303.5L101.484,307" id="d8191bb434e2d-L_S_A_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S_A_0" data-points="W3sieCI6MTAxLjQ4NDM3NSwieSI6MjYxfSx7IngiOjEwMS40ODQzNzUsInkiOjI4Nn0seyJ4IjoxMDEuNDg0Mzc1LCJ5IjozMTF9XQ==" data-look="classic" marker-end="url(#d8191bb434e2d_flowchart-v2-pointEnd)"></path><path d="M128.381,362L132.776,366.167C137.171,370.333,145.96,378.667,150.355,386.333C154.75,394,154.75,401,154.75,404.5L154.75,408" id="d8191bb434e2d-L_A_Q_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_Q_0" data-points="W3sieCI6MTI4LjM4MDg3ODcxMjg3MTMsInkiOjM2Mn0seyJ4IjoxNTQuNzUsInkiOjM4N30seyJ4IjoxNTQuNzUsInkiOjQxMn1d" data-look="classic" marker-end="url(#d8191bb434e2d_flowchart-v2-pointEnd)"></path><path d="M154.75,463L154.75,467.167C154.75,471.333,154.75,479.667,154.75,487.333C154.75,495,154.75,502,154.75,505.5L154.75,509" id="d8191bb434e2d-L_Q_W_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_W_0" data-points="W3sieCI6MTU0Ljc1LCJ5Ijo0NjN9LHsieCI6MTU0Ljc1LCJ5Ijo0ODh9LHsieCI6MTU0Ljc1LCJ5Ijo1MTN9XQ==" data-look="classic" marker-end="url(#d8191bb434e2d_flowchart-v2-pointEnd)"></path><path d="M74.588,362L70.193,366.167C65.798,370.333,57.008,378.667,52.614,391.25C48.219,403.833,48.219,420.667,48.219,437.5C48.219,454.333,48.219,471.167,48.219,488C48.219,504.833,48.219,521.667,48.219,538.5C48.219,555.333,48.219,572.167,52.13,584.291C56.041,596.416,63.863,603.832,67.774,607.54L71.685,611.248" id="d8191bb434e2d-L_A_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_D_0" data-points="W3sieCI6NzQuNTg3ODcxMjg3MTI4NywieSI6MzYyfSx7IngiOjQ4LjIxODc1LCJ5IjozODd9LHsieCI6NDguMjE4NzUsInkiOjQzNy41fSx7IngiOjQ4LjIxODc1LCJ5Ijo0ODh9LHsieCI6NDguMjE4NzUsInkiOjUzOC41fSx7IngiOjQ4LjIxODc1LCJ5Ijo1ODl9LHsieCI6NzQuNTg3ODcxMjg3MTI4NywieSI6NjE0fV0=" data-look="classic" marker-end="url(#d8191bb434e2d_flowchart-v2-pointEnd)"></path><path d="M154.75,564L154.75,568.167C154.75,572.333,154.75,580.667,150.839,588.541C146.928,596.416,139.106,603.832,135.195,607.54L131.284,611.248" id="d8191bb434e2d-L_W_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_W_D_0" data-points="W3sieCI6MTU0Ljc1LCJ5Ijo1NjR9LHsieCI6MTU0Ljc1LCJ5Ijo1ODl9LHsieCI6MTI4LjM4MDg3ODcxMjg3MTMsInkiOjYxNH1d" data-look="classic" marker-end="url(#d8191bb434e2d_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_U_G_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_G_S_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_S_A_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_A_Q_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_Q_W_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_A_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_W_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d8191bb434e2d-flowchart-U-0" data-look="classic" transform="translate(101.484375, 33.5)"><rect class="basic label-container" style="" x="-49.3203125" y="-25.5" width="98.640625" height="51"></rect><g class="label" style="" transform="translate(-19.3203125, -10.5)"><rect></rect><foreignObject width="38.640625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Users</p></span></div></foreignObject></g></g><g class="node default" id="d8191bb434e2d-flowchart-G-1" data-look="classic" transform="translate(101.484375, 134.5)"><rect class="basic label-container" style="" x="-75.46875" y="-25.5" width="150.9375" height="51"></rect><g class="label" style="" transform="translate(-45.46875, -10.5)"><rect></rect><foreignObject width="90.9375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Gateway, TLS</p></span></div></foreignObject></g></g><g class="node default" id="d8191bb434e2d-flowchart-S-2" data-look="classic" transform="translate(101.484375, 235.5)"><rect class="basic label-container" style="" x="-66.9140625" y="-25.5" width="133.828125" height="51"></rect><g class="label" style="" transform="translate(-36.9140625, -10.5)"><rect></rect><foreignObject width="73.828125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>api Service</p></span></div></foreignObject></g></g><g class="node default" id="d8191bb434e2d-flowchart-A-3" data-look="classic" transform="translate(101.484375, 336.5)"><rect class="basic label-container" style="" x="-76.46875" y="-25.5" width="152.9375" height="51"></rect><g class="label" style="" transform="translate(-46.46875, -10.5)"><rect></rect><foreignObject width="92.9375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>api Pods, HPA</p></span></div></foreignObject></g></g><g class="node default" id="d8191bb434e2d-flowchart-Q-5" data-look="classic" transform="translate(154.75, 437.5)"><rect class="basic label-container" style="" x="-51.796875" y="-25.5" width="103.59375" height="51"></rect><g class="label" style="" transform="translate(-21.796875, -10.5)"><rect></rect><foreignObject width="43.59375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Queue</p></span></div></foreignObject></g></g><g class="node default" id="d8191bb434e2d-flowchart-W-6" data-look="classic" transform="translate(154.75, 538.5)"><rect class="basic label-container" style="" x="-71.53125" y="-25.5" width="143.0625" height="51"></rect><g class="label" style="" transform="translate(-41.53125, -10.5)"><rect></rect><foreignObject width="83.0625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>worker Pods</p></span></div></foreignObject></g></g><g class="node default" id="d8191bb434e2d-flowchart-D-8" data-look="classic" transform="translate(101.484375, 639.5)"><rect class="basic label-container" style="" x="-93.484375" y="-25.5" width="186.96875" height="51"></rect><g class="label" style="" transform="translate(-63.484375, -10.5)"><rect></rect><foreignObject width="126.96875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Managed database</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d8191bb434e2d-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d8191bb434e2d-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d8191bb434e2d-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

## Part 8: Traps

| Claim | Truth |
|---|---|
| "Secrets are encrypted" | Base64 encoded; encryption at rest must be enabled |
| "Namespaces isolate the network" | Not without a NetworkPolicy |
| "A StatefulSet replicates my data" | The database or an operator does |
| "A Service sends to the least busy Pod" | It spreads connections; it does not measure load |
| "Liveness and readiness are the same" | One restarts, one stops traffic |
| "An Ingress object exposes my app" | Only with a controller |
| "Rollback reverts the database" | It only reverts the Pod template |
| "`kubectl get all` shows everything" | Not ConfigMaps, Secrets, PVCs or Ingresses |

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Kubernetes Tutorial for Beginners](https://youtu.be/X48VuDVv0do) by TechWorld with Nana and [Kubernetes Crash Course](https://youtu.be/XuSQU5Grv1g) by KodeKloud, with corrections and additions.

</div>
