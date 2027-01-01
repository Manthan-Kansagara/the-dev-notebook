---
title: "Reverse proxy"
description: "A forward proxy is a friend who goes to the shop for you, so the shop does not see you. A reverse proxy is the receptionist of a company: you talk to the desk, and the desk passes your question to the"
head: [{"tag":"title","content":"Reverse proxy | Nginx notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"2. Reverse proxy","order":2}
---

<nav class="doc-tabs" aria-label="Nginx documents" data-pagefind-ignore><a href="/nginx/handbook/" aria-current="true">Handbook</a><a href="/nginx/interview/">Interview</a><a href="/nginx/visual/">Visual guide</a><a href="/nginx/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Nginx 1.30</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Nginx_Learning_Handbook.pdf">Handbook PDF</a></p>

Code and output come from a real run with Nginx 1.30.9. `$S` means `https://shop.localhost:18443`.

## 2.1 Forward proxy and reverse proxy

:::tip[In simple words]
A forward proxy is a friend who goes to the shop for you, so the shop does not see you. A reverse proxy is the receptionist of a company: you talk to the desk, and the desk passes your question to the right room.
:::

:::note[Technical definition]
A **forward proxy** sends requests to servers on behalf of clients. A **reverse proxy** receives requests on behalf of servers and forwards them to a backend.
:::

The Hindi video explains a proxy with a VPN: a website is blocked in your country, so your request first goes to an IP in another country, and that machine gets the page for you. A reverse proxy sits on the server side.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 2.1 Forward proxy and reverse proxy" style="--w:609px"><svg id="d718e6a18b0ba" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 608.640625px;" viewBox="0 0 608.640625 168" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d718e6a18b0ba{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d718e6a18b0ba .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d718e6a18b0ba .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d718e6a18b0ba .error-icon{fill:var(--d-fill-3);}#d718e6a18b0ba .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d718e6a18b0ba .edge-thickness-normal{stroke-width:1px;}#d718e6a18b0ba .edge-thickness-thick{stroke-width:3.5px;}#d718e6a18b0ba .edge-pattern-solid{stroke-dasharray:0;}#d718e6a18b0ba .edge-thickness-invisible{stroke-width:0;fill:none;}#d718e6a18b0ba .edge-pattern-dashed{stroke-dasharray:3;}#d718e6a18b0ba .edge-pattern-dotted{stroke-dasharray:2;}#d718e6a18b0ba .marker{fill:var(--d-line);stroke:var(--d-line);}#d718e6a18b0ba .marker.cross{stroke:var(--d-line);}#d718e6a18b0ba svg{font-family:Inter Variable;font-size:14px;}#d718e6a18b0ba p{margin:0;}#d718e6a18b0ba .label{font-family:Inter Variable;color:var(--d-text);}#d718e6a18b0ba .cluster-label text{fill:var(--d-text);}#d718e6a18b0ba .cluster-label span{color:var(--d-text);}#d718e6a18b0ba .cluster-label span p{background-color:transparent;}#d718e6a18b0ba .label text,#d718e6a18b0ba span{fill:var(--d-text);color:var(--d-text);}#d718e6a18b0ba .node rect,#d718e6a18b0ba .node circle,#d718e6a18b0ba .node ellipse,#d718e6a18b0ba .node polygon,#d718e6a18b0ba .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d718e6a18b0ba .rough-node .label text,#d718e6a18b0ba .node .label text,#d718e6a18b0ba .image-shape .label,#d718e6a18b0ba .icon-shape .label{text-anchor:middle;}#d718e6a18b0ba .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d718e6a18b0ba .rough-node .label,#d718e6a18b0ba .node .label,#d718e6a18b0ba .image-shape .label,#d718e6a18b0ba .icon-shape .label{text-align:center;}#d718e6a18b0ba .node.clickable{cursor:pointer;}#d718e6a18b0ba .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d718e6a18b0ba .arrowheadPath{fill:#0b0b0b;}#d718e6a18b0ba .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d718e6a18b0ba .flowchart-link{stroke:var(--d-line);fill:none;}#d718e6a18b0ba .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d718e6a18b0ba .edgeLabel p{background-color:var(--d-fill-3);}#d718e6a18b0ba .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d718e6a18b0ba .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d718e6a18b0ba .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d718e6a18b0ba .cluster text{fill:var(--d-text);}#d718e6a18b0ba .cluster span{color:var(--d-text);}#d718e6a18b0ba .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d718e6a18b0ba .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d718e6a18b0ba div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d718e6a18b0ba .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d718e6a18b0ba rect.text{fill:none;stroke-width:0;}#d718e6a18b0ba .icon-shape,#d718e6a18b0ba .image-shape{background-color:var(--d-fill-3);text-align:center;}#d718e6a18b0ba .icon-shape p,#d718e6a18b0ba .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d718e6a18b0ba .icon-shape .label rect,#d718e6a18b0ba .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d718e6a18b0ba .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d718e6a18b0ba .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d718e6a18b0ba .node .neo-node{stroke:var(--d-border);}#d718e6a18b0ba [data-look="neo"].node rect,#d718e6a18b0ba [data-look="neo"].cluster rect,#d718e6a18b0ba [data-look="neo"].node polygon{stroke:url(#d718e6a18b0ba-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d718e6a18b0ba [data-look="neo"].swimlane.cluster rect{filter:none;}#d718e6a18b0ba [data-look="neo"].node path{stroke:url(#d718e6a18b0ba-gradient);stroke-width:1px;}#d718e6a18b0ba [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d718e6a18b0ba [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d718e6a18b0ba [data-look="neo"].node circle{stroke:url(#d718e6a18b0ba-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d718e6a18b0ba [data-look="neo"].node circle .state-start{fill:#000000;}#d718e6a18b0ba [data-look="neo"].icon-shape .icon{fill:url(#d718e6a18b0ba-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d718e6a18b0ba [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d718e6a18b0ba-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d718e6a18b0ba :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d718e6a18b0ba_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d718e6a18b0ba_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d718e6a18b0ba_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d718e6a18b0ba_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d718e6a18b0ba_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d718e6a18b0ba_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d718e6a18b0ba_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d718e6a18b0ba_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d718e6a18b0ba_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d718e6a18b0ba_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d718e6a18b0ba_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d718e6a18b0ba_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M156.344,33.5L160.51,33.5C164.677,33.5,173.01,33.5,183.799,33.5C194.589,33.5,207.833,33.5,214.456,33.5L221.078,33.5" id="d718e6a18b0ba-L_C_F_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_F_0" data-points="W3sieCI6MTU2LjM0Mzc1LCJ5IjozMy41fSx7IngiOjE4MS4zNDM3NSwieSI6MzMuNX0seyJ4IjoyMjUuMDc4MTI1LCJ5IjozMy41fV0=" data-look="classic" marker-end="url(#d718e6a18b0ba_flowchart-v2-pointEnd)"></path><path d="M380.641,33.5L387.93,33.5C395.219,33.5,409.797,33.5,421.453,33.5C433.109,33.5,441.844,33.5,446.211,33.5L450.578,33.5" id="d718e6a18b0ba-L_F_W_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_F_W_0" data-points="W3sieCI6MzgwLjY0MDYyNSwieSI6MzMuNX0seyJ4Ijo0MjQuMzc1LCJ5IjozMy41fSx7IngiOjQ1NC41NzgxMjUsInkiOjMzLjV9XQ==" data-look="classic" marker-end="url(#d718e6a18b0ba_flowchart-v2-pointEnd)"></path><path d="M153.953,134.5L158.518,134.5C163.083,134.5,172.214,134.5,180.279,134.5C188.344,134.5,195.344,134.5,198.844,134.5L202.344,134.5" id="d718e6a18b0ba-L_U_N_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_U_N_0" data-points="W3sieCI6MTUzLjk1MzEyNSwieSI6MTM0LjV9LHsieCI6MTgxLjM0Mzc1LCJ5IjoxMzQuNX0seyJ4IjoyMDYuMzQzNzUsInkiOjEzNC41fV0=" data-look="classic" marker-end="url(#d718e6a18b0ba_flowchart-v2-pointEnd)"></path><path d="M399.375,134.5L403.542,134.5C407.708,134.5,416.042,134.5,423.708,134.5C431.375,134.5,438.375,134.5,441.875,134.5L445.375,134.5" id="d718e6a18b0ba-L_N_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_N_B_0" data-points="W3sieCI6Mzk5LjM3NSwieSI6MTM0LjV9LHsieCI6NDI0LjM3NSwieSI6MTM0LjV9LHsieCI6NDQ5LjM3NSwieSI6MTM0LjV9XQ==" data-look="classic" marker-end="url(#d718e6a18b0ba_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_C_F_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_F_W_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_U_N_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_N_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d718e6a18b0ba-flowchart-C-0" data-look="classic" transform="translate(82.171875, 33.5)"><rect class="basic label-container" style="" x="-74.171875" y="-25.5" width="148.34375" height="51"></rect><g class="label" style="" transform="translate(-44.171875, -10.5)"><rect></rect><foreignObject width="88.34375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Your browser</p></span></div></foreignObject></g></g><g class="node default" id="d718e6a18b0ba-flowchart-F-1" data-look="classic" transform="translate(302.859375, 33.5)"><rect class="basic label-container" style="" x="-77.78125" y="-25.5" width="155.5625" height="51"></rect><g class="label" style="" transform="translate(-47.78125, -10.5)"><rect></rect><foreignObject width="95.5625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Forward proxy</p></span></div></foreignObject></g></g><g class="node default" id="d718e6a18b0ba-flowchart-W-2" data-look="classic" transform="translate(525.0078125, 33.5)"><rect class="basic label-container" style="" x="-70.4296875" y="-25.5" width="140.859375" height="51"></rect><g class="label" style="" transform="translate(-40.4296875, -10.5)"><rect></rect><foreignObject width="80.859375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Any website</p></span></div></foreignObject></g></g><g class="node default" id="d718e6a18b0ba-flowchart-U-3" data-look="classic" transform="translate(82.171875, 134.5)"><rect class="basic label-container" style="" x="-71.78125" y="-25.5" width="143.5625" height="51"></rect><g class="label" style="" transform="translate(-41.78125, -10.5)"><rect></rect><foreignObject width="83.5625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Any browser</p></span></div></foreignObject></g></g><g class="node default" id="d718e6a18b0ba-flowchart-N-4" data-look="classic" transform="translate(302.859375, 134.5)"><rect class="basic label-container" style="" x="-96.515625" y="-25.5" width="193.03125" height="51"></rect><g class="label" style="" transform="translate(-66.515625, -10.5)"><rect></rect><foreignObject width="133.03125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Nginx reverse proxy</p></span></div></foreignObject></g></g><g class="node default" id="d718e6a18b0ba-flowchart-B-5" data-look="classic" transform="translate(525.0078125, 134.5)"><rect class="basic label-container" style="" x="-75.6328125" y="-25.5" width="151.265625" height="51"></rect><g class="label" style="" transform="translate(-45.6328125, -10.5)"><rect></rect><foreignObject width="91.265625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Your backend</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d718e6a18b0ba-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d718e6a18b0ba-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d718e6a18b0ba-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

| | Forward proxy | Reverse proxy |
|---|---|---|
| Works for | The client | The server owner |
| Hides | The client's address | The backend's address |

:::caution[Good to know]{icon="add-document"}
A VPN is a helpful comparison, not the same thing. A VPN usually tunnels all traffic of a device. A forward proxy handles only the apps set to use it.
:::

## 2.2 proxy_pass: public and private route

:::tip[In simple words]
The browser knows only the front door. Nginx knows which room is behind it.
:::

:::note[Technical definition]
`proxy_pass` sends a matching request to another server and returns that server's response to the client.
:::

```nginx
server {
    listen 80;
    server_name blog.localhost;

    location / {
        proxy_pass http://backend:8080;
    }
}
```

The browser calls the **public route**, `blog.localhost`. Nginx calls the **private route**, `backend:8080`. The Hindi video calls this the main benefit: the app runs on port 8080, but users see only Nginx.

**Trap:** Hiding the port in the URL is not enough. If the backend port is also published, anyone can skip Nginx. In Compose, give `ports` only to Nginx:

```bash
docker compose ps --format 'table {{.Service}}\t{{.Ports}}'
```

**Output**

```text
SERVICE   PORTS
backend   
nginx     0.0.0.0:18082->80/tcp, [::]:18082->80/tcp, 0.0.0.0:18443->443/tcp, [::]:18443->443/tcp
```

:::caution[Good to know]{icon="add-document"}
Hiding an address is not security by itself. Nginx still forwards a bad request to the backend, so you still need login checks and input validation.
:::

:::caution[Good to know]{icon="add-document"}
The Hindi video says the extra hop does not slow the app. There is a small cost. In our local test the median request took 1.00 to 2.14 ms directly and 1.65 to 2.69 ms through Nginx, so 0.3 to 0.65 ms more. Caching and compression can save much more than this.
:::

## 2.3 Headers and the trailing slash

:::tip[In simple words]
The backend sees Nginx as its visitor. Headers are the note that says who really came.
:::

:::note[Technical definition]
`proxy_set_header` sets a request header that Nginx sends to the backend.
:::

:::caution[Good to know]{icon="add-document"}
The videos do not explain these headers or the slash rule.
:::

```nginx
proxy_set_header Host              $host;
proxy_set_header X-Real-IP         $remote_addr;
proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
```

| Header | Tells the backend | Without it |
|---|---|---|
| `Host` | The site name the user asked for | It gets `backend:8080`, so generated links can be wrong |
| `X-Real-IP` | The address that connected to Nginx | Logs show only the Nginx address |
| `X-Forwarded-For` | The chain of addresses | Same problem |
| `X-Forwarded-Proto` | `http` or `https` | The app may build `http` links or redirect forever |

`curl -sk $S/keep/users` shows what arrived:

**Output**

```text
{
  "path": "/keep/users",
  "generated_at": 1798191494.894,
  "headers": {
    "Host": "shop.localhost",
    "X-Real-IP": "172.24.0.1",
    "X-Forwarded-For": "172.24.0.1",
    "X-Forwarded-Proto": "https",
    "User-Agent": "curl/8.22.0",
    "Accept": "*/*"
  }
}
```

Here `172.24.0.1` is the Docker gateway, because the test ran on the same machine.

**Trap:** One `proxy_set_header` inside a `location` cancels all the inherited ones. In the example, `/bare/` sets only `X-Demo`, and the backend receives `"Host": "backend:8080"` and no `X-` address headers.

**Trap:** A client can send its own `X-Forwarded-For`. Sending `1.2.3.4` gave the backend `1.2.3.4, 172.24.0.1`. Do not trust the first value. If Nginx is the first server users reach, set the header to `$remote_addr` instead.

**The slash rule.** If `proxy_pass` has nothing after the port, the path passes unchanged. If it has a path, even just `/`, that path replaces the part matched by `location`.

| `location` | `proxy_pass` | Request | Backend gets |
|---|---|---|---|
| `/keep/` | `http://backend:8080` | `/keep/users` | `/keep/users` |
| `/api/` | `http://backend:8080/` | `/api/users` | `/users` |
| `/oops` | `http://backend:8080/` | `/oops/users` | `//users` |

**Trap:** The last row has a slash on one side only. Use both or neither.

## 2.4 One Nginx for several sites

:::tip[In simple words]
Many companies share one building. The receptionist reads the name on the envelope.
:::

:::note[Technical definition]
Nginx first matches the address and port, then compares the `Host` header with each `server_name`. If no name matches, the **default server** for that port answers.
:::

The Hindi video mentions binding a domain name to an IP and port. Each site gets its own `server` block on the same port.

:::caution[Good to know]{icon="add-document"}
The default server is not in the videos.
:::

```nginx
server {
    listen 80 default_server;
    server_name _;
    return 404;
}
```

In the test, `blog.localhost` reached the backend, `shop.localhost` got its redirect, and the unknown `other.localhost` got `404`.

**Trap:** Without `default_server`, the first block for that port becomes the default, so unknown names open your first site.

## 2.5 HTTPS, redirects and rewrites

:::tip[In simple words]
Nginx opens the sealed envelope at the front desk and passes the letter inside.
:::

:::note[Technical definition]
**TLS termination** (also called SSL termination) means Nginx holds the certificate and decrypts HTTPS. It then usually calls the backend over plain HTTP.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 2.5 HTTPS, redirects and rewrites" style="--w:703px"><svg id="dc744f4eb7806" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 702.9375px;" viewBox="0 0 702.9375 173.5" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dc744f4eb7806{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dc744f4eb7806 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dc744f4eb7806 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dc744f4eb7806 .error-icon{fill:var(--d-fill-3);}#dc744f4eb7806 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dc744f4eb7806 .edge-thickness-normal{stroke-width:1px;}#dc744f4eb7806 .edge-thickness-thick{stroke-width:3.5px;}#dc744f4eb7806 .edge-pattern-solid{stroke-dasharray:0;}#dc744f4eb7806 .edge-thickness-invisible{stroke-width:0;fill:none;}#dc744f4eb7806 .edge-pattern-dashed{stroke-dasharray:3;}#dc744f4eb7806 .edge-pattern-dotted{stroke-dasharray:2;}#dc744f4eb7806 .marker{fill:var(--d-line);stroke:var(--d-line);}#dc744f4eb7806 .marker.cross{stroke:var(--d-line);}#dc744f4eb7806 svg{font-family:Inter Variable;font-size:14px;}#dc744f4eb7806 p{margin:0;}#dc744f4eb7806 .label{font-family:Inter Variable;color:var(--d-text);}#dc744f4eb7806 .cluster-label text{fill:var(--d-text);}#dc744f4eb7806 .cluster-label span{color:var(--d-text);}#dc744f4eb7806 .cluster-label span p{background-color:transparent;}#dc744f4eb7806 .label text,#dc744f4eb7806 span{fill:var(--d-text);color:var(--d-text);}#dc744f4eb7806 .node rect,#dc744f4eb7806 .node circle,#dc744f4eb7806 .node ellipse,#dc744f4eb7806 .node polygon,#dc744f4eb7806 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dc744f4eb7806 .rough-node .label text,#dc744f4eb7806 .node .label text,#dc744f4eb7806 .image-shape .label,#dc744f4eb7806 .icon-shape .label{text-anchor:middle;}#dc744f4eb7806 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dc744f4eb7806 .rough-node .label,#dc744f4eb7806 .node .label,#dc744f4eb7806 .image-shape .label,#dc744f4eb7806 .icon-shape .label{text-align:center;}#dc744f4eb7806 .node.clickable{cursor:pointer;}#dc744f4eb7806 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dc744f4eb7806 .arrowheadPath{fill:#0b0b0b;}#dc744f4eb7806 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dc744f4eb7806 .flowchart-link{stroke:var(--d-line);fill:none;}#dc744f4eb7806 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dc744f4eb7806 .edgeLabel p{background-color:var(--d-fill-3);}#dc744f4eb7806 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dc744f4eb7806 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dc744f4eb7806 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dc744f4eb7806 .cluster text{fill:var(--d-text);}#dc744f4eb7806 .cluster span{color:var(--d-text);}#dc744f4eb7806 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dc744f4eb7806 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dc744f4eb7806 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dc744f4eb7806 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dc744f4eb7806 rect.text{fill:none;stroke-width:0;}#dc744f4eb7806 .icon-shape,#dc744f4eb7806 .image-shape{background-color:var(--d-fill-3);text-align:center;}#dc744f4eb7806 .icon-shape p,#dc744f4eb7806 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dc744f4eb7806 .icon-shape .label rect,#dc744f4eb7806 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dc744f4eb7806 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dc744f4eb7806 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dc744f4eb7806 .node .neo-node{stroke:var(--d-border);}#dc744f4eb7806 [data-look="neo"].node rect,#dc744f4eb7806 [data-look="neo"].cluster rect,#dc744f4eb7806 [data-look="neo"].node polygon{stroke:url(#dc744f4eb7806-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc744f4eb7806 [data-look="neo"].swimlane.cluster rect{filter:none;}#dc744f4eb7806 [data-look="neo"].node path{stroke:url(#dc744f4eb7806-gradient);stroke-width:1px;}#dc744f4eb7806 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc744f4eb7806 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dc744f4eb7806 [data-look="neo"].node circle{stroke:url(#dc744f4eb7806-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc744f4eb7806 [data-look="neo"].node circle .state-start{fill:#000000;}#dc744f4eb7806 [data-look="neo"].icon-shape .icon{fill:url(#dc744f4eb7806-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc744f4eb7806 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dc744f4eb7806-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc744f4eb7806 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dc744f4eb7806_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dc744f4eb7806_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dc744f4eb7806_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dc744f4eb7806_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dc744f4eb7806_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc744f4eb7806_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc744f4eb7806_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc744f4eb7806_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc744f4eb7806_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dc744f4eb7806_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dc744f4eb7806_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dc744f4eb7806_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M118.593,43.5L127.299,39.333C136.004,35.167,153.416,26.833,170.269,23.969C187.121,21.104,203.414,23.709,211.56,25.011L219.706,26.313" id="dc744f4eb7806-L_B_R_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_R_0" data-points="W3sieCI6MTE4LjU5MjY2NzA3OTIwNzkzLCJ5Ijo0My41fSx7IngiOjE3MC44MjgxMjUsInkiOjE4LjV9LHsieCI6MjIzLjY1NjI1LCJ5IjoyNi45NDQyNjE2OTU5MDY0MzR9XQ==" data-look="classic" marker-end="url(#dc744f4eb7806_flowchart-v2-pointEnd)"></path><path d="M223.656,56.643L214.852,58.702C206.047,60.762,188.438,64.881,172.266,66.94C156.094,69,141.359,69,133.992,69L126.625,69" id="dc744f4eb7806-L_R_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_R_B_0" data-points="W3sieCI6MjIzLjY1NjI1LCJ5Ijo1Ni42NDI1NDM4NTk2NDkxMn0seyJ4IjoxNzAuODI4MTI1LCJ5Ijo2OX0seyJ4IjoxMjIuNjI1LCJ5Ijo2OX1d" data-look="classic" marker-end="url(#dc744f4eb7806_flowchart-v2-pointEnd)"></path><path d="M103.209,94.5L114.479,102.083C125.749,109.667,148.288,124.833,166.925,132.417C185.563,140,200.297,140,207.664,140L215.031,140" id="dc744f4eb7806-L_B_N_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_N_0" data-points="W3sieCI6MTAzLjIwODk1Njg2NjE5NzE4LCJ5Ijo5NC41fSx7IngiOjE3MC44MjgxMjUsInkiOjE0MH0seyJ4IjoyMTkuMDMxMjUsInkiOjE0MH1d" data-look="classic" marker-end="url(#dc744f4eb7806_flowchart-v2-pointEnd)"></path><path d="M379.125,140L395.659,140C412.193,140,445.26,140,477.661,140C510.063,140,541.797,140,557.664,140L573.531,140" id="dc744f4eb7806-L_N_A_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_N_A_0" data-points="W3sieCI6Mzc5LjEyNSwieSI6MTQwfSx7IngiOjQ3OC4zMjgxMjUsInkiOjE0MH0seyJ4Ijo1NzcuNTMxMjUsInkiOjE0MH1d" data-look="classic" marker-end="url(#dc744f4eb7806_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(170.828125, 18.5)"><g class="label" data-id="L_B_R_0" transform="translate(-18.7109375, -10.5)"><foreignObject width="37.421875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>HTTP</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(170.828125, 69)"><g class="label" data-id="L_R_B_0" transform="translate(-11.59375, -10.5)"><foreignObject width="23.1875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>301</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(170.828125, 140)"><g class="label" data-id="L_B_N_0" transform="translate(-23.203125, -10.5)"><foreignObject width="46.40625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>HTTPS</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(478.328125, 140)"><g class="label" data-id="L_N_A_0" transform="translate(-74.203125, -10.5)"><foreignObject width="148.40625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>HTTP, private network</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dc744f4eb7806-flowchart-B-0" data-look="classic" transform="translate(65.3125, 69)"><rect class="basic label-container" style="" x="-57.3125" y="-25.5" width="114.625" height="51"></rect><g class="label" style="" transform="translate(-27.3125, -10.5)"><rect></rect><foreignObject width="54.625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Browser</p></span></div></foreignObject></g></g><g class="node default" id="dc744f4eb7806-flowchart-R-1" data-look="classic" transform="translate(299.078125, 39)"><rect class="basic label-container" style="" x="-75.421875" y="-25.5" width="150.84375" height="51"></rect><g class="label" style="" transform="translate(-45.421875, -10.5)"><rect></rect><foreignObject width="90.84375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Nginx port 80</p></span></div></foreignObject></g></g><g class="node default" id="dc744f4eb7806-flowchart-N-4" data-look="classic" transform="translate(299.078125, 140)"><rect class="basic label-container" style="" x="-80.046875" y="-25.5" width="160.09375" height="51"></rect><g class="label" style="" transform="translate(-50.046875, -10.5)"><rect></rect><foreignObject width="100.09375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Nginx port 443</p></span></div></foreignObject></g></g><g class="node default" id="dc744f4eb7806-flowchart-A-5" data-look="classic" transform="translate(636.234375, 140)"><rect class="basic label-container" style="" x="-58.703125" y="-25.5" width="117.40625" height="51"></rect><g class="label" style="" transform="translate(-28.703125, -10.5)"><rect></rect><foreignObject width="57.40625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Backend</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dc744f4eb7806-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dc744f4eb7806-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dc744f4eb7806-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

:::caution[Good to know]{icon="add-document"}
The videos only name SSL and rewrites. The configuration and the comparison below are added.
:::

```nginx
server {
    listen 80;
    server_name shop.localhost;
    return 301 https://$host:18443$request_uri;   # real server on 443: drop :18443
}

server {
    listen 443 ssl;
    server_name shop.localhost;

    ssl_certificate     /etc/nginx/certs/shop.crt;
    ssl_certificate_key /etc/nginx/certs/shop.key;
    # locations go here
}
```

```bash
curl -sI "http://shop.localhost:18082/api/users?page=2" | grep -E 'HTTP|Location'
```

**Output**

```text
HTTP/1.1 301 Moved Permanently
Location: https://shop.localhost:18443/api/users?page=2
```

| Directive | What happens | Browser sees a new URL? |
|---|---|---|
| `return 301 ...` | Nginx answers at once with a redirect | Yes |
| `rewrite ... last` | Nginx changes the path and picks a `location` again | No |

```nginx
rewrite ^/p/(\d+)$ /api/products/$1 last;
```

With this line, `/p/42` returned `200` directly, and the backend received `/products/42`.

:::caution[Good to know]{icon="add-document"}
The example uses a self-signed certificate, which browsers do not trust. For a real domain, use a free one from Let's Encrypt.
:::

## 2.6 Caching and compression

:::tip[In simple words]
Caching keeps a ready answer at the desk. Compression folds the letter so it travels in a smaller envelope.
:::

:::note[Technical definition]
`proxy_cache` stores backend responses and reuses them until they expire. `gzip` compresses responses for clients that send `Accept-Encoding: gzip`.
:::

The Hindi video names both features without explaining the setup.

:::caution[Good to know]{icon="add-document"}
The configuration and tests in this section are not from the videos.
:::

```nginx
proxy_cache_path /var/cache/nginx/shop levels=1:2 keys_zone=shop:10m max_size=100m inactive=10m;

location /catalog/ {   # inside the shop server
    proxy_cache        shop;
    proxy_cache_key    $scheme$host$request_uri;
    proxy_cache_valid  200 30s;
    proxy_cache_bypass $http_authorization;   # do not answer from the cache
    proxy_no_cache     $http_authorization;   # do not store the reply
    add_header         X-Cache-Status $upstream_cache_status always;
    proxy_pass         http://backend:8080;
}
```

Run `curl -ski $S/catalog/books | grep -E 'Cache|generated'` twice:

**Output**

```text
X-Cache-Status: MISS
  "generated_at": 1798191495.603,
X-Cache-Status: HIT
  "generated_at": 1798191495.603,
```

The time is the same, so the second request did not reach the backend. After 30 seconds the status was `EXPIRED`.

**Trap:** Never cache personal data under a shared key. When we removed the two `$http_authorization` lines, Bob got a `HIT` with Alice's response. With them, a request that has an `Authorization` header shows `BYPASS`. If your login uses cookies, add the session cookie to both lines.

```nginx
gzip            on;
gzip_types      application/json text/css application/javascript;
gzip_min_length 1000;
gzip_vary       on;
```

| `/catalog/products` | Bytes |
|---|---|
| Without gzip | 11670 |
| With gzip | 1254 |

**Trap:** `gzip on` alone compresses only `text/html`. Add JSON to `gzip_types`. Skip images and video, which are already compressed.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [NGINX Explained in 100 Seconds](https://www.youtube.com/watch?v=JKxlsvZXG7c) by Fireship, [Master Nginx with Docker](https://www.youtube.com/watch?v=Cg5yC2VFJJ0) by Geekific, and [Nginx Explained in Hindi](https://www.youtube.com/watch?v=cn17PIgdMqk) by Code Step By Step, with corrections and additions.

</div>
