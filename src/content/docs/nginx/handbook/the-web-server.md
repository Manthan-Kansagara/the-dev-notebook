---
title: "The web server"
description: "The browser asks for something and a server answers. Nginx is the receptionist who takes the question first."
head: [{"tag":"title","content":"The web server | Nginx notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"1. The web server","order":1}
---

<nav class="doc-tabs" aria-label="Nginx documents" data-pagefind-ignore><a href="/nginx/handbook/" aria-current="true">Handbook</a><a href="/nginx/interview/">Interview</a><a href="/nginx/visual/">Visual guide</a><a href="/nginx/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Nginx 1.30</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Nginx_Learning_Handbook.pdf">Handbook PDF</a></p>

## 1.1 Request and response

:::tip[In simple words]
The browser asks for something and a server answers. Nginx is the receptionist who takes the question first.
:::

:::note[Technical definition]
An HTTP **request** names a method and a path, such as `GET /logo.svg`. The **response** carries a status code, headers and usually a body. A **web server** receives the request, finds the resource and sends the response.
:::

To see this, open the browser's developer tools, choose the **Network** tab and reload a page. Click any row and look for the `Server` response header, which often says `nginx`. With curl:

```bash
curl -I http://localhost:18081/
```

**Output** (first lines)

```text
HTTP/1.1 200 OK
Server: nginx/1.30.9
```

:::caution[Good to know]{icon="add-document"}
The header is only a hint. A site can change or remove it, or a CDN may answer in front of the real server. `server_tokens off;` makes Nginx send `Server: nginx` without the version.
:::

## 1.2 What Nginx is

:::tip[In simple words]
Nginx stands at the door of your system. It hands over files itself, or passes the request to the right application.
:::

:::note[Technical definition]
**Nginx** (say "engine x") is web server software that receives HTTP requests and returns either files or the response of another server.
:::

| Job | What Nginx does | Chapter |
|---|---|---|
| **Web server** | Sends files from disk: HTML, CSS, images, a React build | 1 |
| **Reverse proxy** | Passes requests to a backend application | 2 |
| **Load balancer** | Shares requests between several copies of a backend | 3 |

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 1.2 What Nginx is" style="--w:633px"><svg id="d162014ba6c37" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 632.96875px;" viewBox="0 0 632.96875 168" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d162014ba6c37{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d162014ba6c37 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d162014ba6c37 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d162014ba6c37 .error-icon{fill:var(--d-fill-3);}#d162014ba6c37 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d162014ba6c37 .edge-thickness-normal{stroke-width:1px;}#d162014ba6c37 .edge-thickness-thick{stroke-width:3.5px;}#d162014ba6c37 .edge-pattern-solid{stroke-dasharray:0;}#d162014ba6c37 .edge-thickness-invisible{stroke-width:0;fill:none;}#d162014ba6c37 .edge-pattern-dashed{stroke-dasharray:3;}#d162014ba6c37 .edge-pattern-dotted{stroke-dasharray:2;}#d162014ba6c37 .marker{fill:var(--d-line);stroke:var(--d-line);}#d162014ba6c37 .marker.cross{stroke:var(--d-line);}#d162014ba6c37 svg{font-family:Inter Variable;font-size:14px;}#d162014ba6c37 p{margin:0;}#d162014ba6c37 .label{font-family:Inter Variable;color:var(--d-text);}#d162014ba6c37 .cluster-label text{fill:var(--d-text);}#d162014ba6c37 .cluster-label span{color:var(--d-text);}#d162014ba6c37 .cluster-label span p{background-color:transparent;}#d162014ba6c37 .label text,#d162014ba6c37 span{fill:var(--d-text);color:var(--d-text);}#d162014ba6c37 .node rect,#d162014ba6c37 .node circle,#d162014ba6c37 .node ellipse,#d162014ba6c37 .node polygon,#d162014ba6c37 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d162014ba6c37 .rough-node .label text,#d162014ba6c37 .node .label text,#d162014ba6c37 .image-shape .label,#d162014ba6c37 .icon-shape .label{text-anchor:middle;}#d162014ba6c37 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d162014ba6c37 .rough-node .label,#d162014ba6c37 .node .label,#d162014ba6c37 .image-shape .label,#d162014ba6c37 .icon-shape .label{text-align:center;}#d162014ba6c37 .node.clickable{cursor:pointer;}#d162014ba6c37 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d162014ba6c37 .arrowheadPath{fill:#0b0b0b;}#d162014ba6c37 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d162014ba6c37 .flowchart-link{stroke:var(--d-line);fill:none;}#d162014ba6c37 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d162014ba6c37 .edgeLabel p{background-color:var(--d-fill-3);}#d162014ba6c37 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d162014ba6c37 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d162014ba6c37 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d162014ba6c37 .cluster text{fill:var(--d-text);}#d162014ba6c37 .cluster span{color:var(--d-text);}#d162014ba6c37 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d162014ba6c37 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d162014ba6c37 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d162014ba6c37 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d162014ba6c37 rect.text{fill:none;stroke-width:0;}#d162014ba6c37 .icon-shape,#d162014ba6c37 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d162014ba6c37 .icon-shape p,#d162014ba6c37 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d162014ba6c37 .icon-shape .label rect,#d162014ba6c37 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d162014ba6c37 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d162014ba6c37 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d162014ba6c37 .node .neo-node{stroke:var(--d-border);}#d162014ba6c37 [data-look="neo"].node rect,#d162014ba6c37 [data-look="neo"].cluster rect,#d162014ba6c37 [data-look="neo"].node polygon{stroke:url(#d162014ba6c37-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d162014ba6c37 [data-look="neo"].swimlane.cluster rect{filter:none;}#d162014ba6c37 [data-look="neo"].node path{stroke:url(#d162014ba6c37-gradient);stroke-width:1px;}#d162014ba6c37 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d162014ba6c37 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d162014ba6c37 [data-look="neo"].node circle{stroke:url(#d162014ba6c37-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d162014ba6c37 [data-look="neo"].node circle .state-start{fill:#000000;}#d162014ba6c37 [data-look="neo"].icon-shape .icon{fill:url(#d162014ba6c37-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d162014ba6c37 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d162014ba6c37-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d162014ba6c37 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d162014ba6c37_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d162014ba6c37_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d162014ba6c37_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d162014ba6c37_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d162014ba6c37_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d162014ba6c37_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d162014ba6c37_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d162014ba6c37_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d162014ba6c37_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d162014ba6c37_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d162014ba6c37_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d162014ba6c37_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M122.625,84L130.974,84C139.323,84,156.021,84,172.052,84C188.083,84,203.448,84,211.13,84L218.813,84" id="d162014ba6c37-L_B_N_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_N_0" data-points="W3sieCI6MTIyLjYyNSwieSI6ODR9LHsieCI6MTcyLjcxODc1LCJ5Ijo4NH0seyJ4IjoyMjIuODEyNSwieSI6ODR9XQ==" data-look="classic" marker-end="url(#d162014ba6c37_flowchart-v2-pointEnd)"></path><path d="M321.266,60.142L330.427,55.701C339.589,51.261,357.911,42.381,379.866,37.94C401.82,33.5,427.406,33.5,440.199,33.5L452.992,33.5" id="d162014ba6c37-L_N_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_N_D_0" data-points="W3sieCI6MzIxLjI2NTYyNSwieSI6NjAuMTQxNTIzNTgxMDE1MjJ9LHsieCI6Mzc2LjIzNDM3NSwieSI6MzMuNX0seyJ4Ijo0NTYuOTkyMTg3NSwieSI6MzMuNX1d" data-look="classic" marker-end="url(#d162014ba6c37_flowchart-v2-pointEnd)"></path><path d="M321.266,107.858L330.427,112.299C339.589,116.739,357.911,125.619,375.568,130.06C393.224,134.5,410.214,134.5,418.708,134.5L427.203,134.5" id="d162014ba6c37-L_N_A_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_N_A_0" data-points="W3sieCI6MzIxLjI2NTYyNSwieSI6MTA3Ljg1ODQ3NjQxODk4NDc4fSx7IngiOjM3Ni4yMzQzNzUsInkiOjEzNC41fSx7IngiOjQzMS4yMDMxMjUsInkiOjEzNC41fV0=" data-look="classic" marker-end="url(#d162014ba6c37_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(172.71875, 84)"><g class="label" data-id="L_B_N_0" transform="translate(-25.09375, -10.5)"><foreignObject width="50.1875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>request</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(376.234375, 33.5)"><g class="label" data-id="L_N_D_0" transform="translate(-29.96875, -10.5)"><foreignObject width="59.9375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>static file</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(376.234375, 134.5)"><g class="label" data-id="L_N_A_0" transform="translate(-24.5390625, -10.5)"><foreignObject width="49.078125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>API call</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d162014ba6c37-flowchart-B-0" data-look="classic" transform="translate(65.3125, 84)"><rect class="basic label-container" style="" x="-57.3125" y="-25.5" width="114.625" height="51"></rect><g class="label" style="" transform="translate(-27.3125, -10.5)"><rect></rect><foreignObject width="54.625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Browser</p></span></div></foreignObject></g></g><g class="node default" id="d162014ba6c37-flowchart-N-1" data-look="classic" transform="translate(272.0390625, 84)"><rect class="basic label-container" style="" x="-49.2265625" y="-25.5" width="98.453125" height="51"></rect><g class="label" style="" transform="translate(-19.2265625, -10.5)"><rect></rect><foreignObject width="38.453125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Nginx</p></span></div></foreignObject></g></g><g class="node default" id="d162014ba6c37-flowchart-D-3" data-look="classic" transform="translate(528.0859375, 33.5)"><rect class="basic label-container" style="" x="-71.09375" y="-25.5" width="142.1875" height="51"></rect><g class="label" style="" transform="translate(-41.09375, -10.5)"><rect></rect><foreignObject width="82.1875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Files on disk</p></span></div></foreignObject></g></g><g class="node default" id="d162014ba6c37-flowchart-A-5" data-look="classic" transform="translate(528.0859375, 134.5)"><rect class="basic label-container" style="" x="-96.8828125" y="-25.5" width="193.765625" height="51"></rect><g class="label" style="" transform="translate(-66.8828125, -10.5)"><rect></rect><foreignObject width="133.765625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Backend application</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d162014ba6c37-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d162014ba6c37-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d162014ba6c37-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

## 1.3 Why it handles 10,000+ connections

:::tip[In simple words]
One waiter serves many tables. While the kitchen cooks for table 1, the waiter goes to table 2 instead of standing still.
:::

:::note[Technical definition]
Nginx is **event-driven**. Each **worker process** watches many connections at once and acts only on those that are ready to read or write.
:::

The first video gives the figure of more than 10,000 simultaneous connections and credits the event-driven design.

:::caution[Good to know]{icon="add-document"}
The videos do not explain how. A server that uses one process or thread per connection spends memory on every waiting client. Most connections are waiting most of the time, so a few Nginx workers can hold thousands. A **master process** reads the configuration and manages the workers.
:::

:::caution[Good to know]{icon="add-document"}
The two settings behind this, and the calculation, are not in the videos.
:::

| Directive | Meaning | In our example |
|---|---|---|
| `worker_processes` | Number of workers. `auto` means one per CPU core | `auto`, which started 16 workers on a 16-core Docker machine |
| `worker_connections` | Maximum open connections for **each** worker | `1024` |

The upper limit is workers × connections: 16 × 1024 = 16,384.

**Trap:** That is not the number of users. A browser may open several connections, connections to a backend also count, and the operating system limits open files.

## 1.4 The configuration file

:::tip[In simple words]
The file is a set of boxes inside boxes. Each line is one setting, and its box decides where it applies.
:::

:::note[Technical definition]
A **directive** is a name with one or more values, ending in `;`. A directive followed by `{ }` is a **context** (or block) and holds more directives.
:::

On Linux the main file is normally `/etc/nginx/nginx.conf`. This is the complete, tested file:

```nginx
# main (global) context
user nginx;                                  # worker processes run as this user
worker_processes auto;                       # one worker per CPU core
error_log /var/log/nginx/error.log warn;
pid /run/nginx.pid;

events {
    worker_connections 1024;                 # limit for each worker
}

http {
    include /etc/nginx/mime.types;           # maps .css to text/css, and so on
    default_type application/octet-stream;
    access_log /var/log/nginx/access.log;    # one line per request

    server {
        listen 80;
        root /data/html;

        location / {
            try_files $uri $uri/ /index.html;    # fallback for a React build
        }

        location ~* \.(png|jpe?g|gif|svg)$ {     # any image, any letter case
            root /data/images;
        }
    }
}
```

| Context | Holds |
|---|---|
| **main** (global) | Everything outside braces: `user`, `worker_processes`, `error_log` |
| `events` | Connection settings |
| `http` | All web settings, and one or more servers |
| `server` | One site: its port and its locations |
| `location` | Rules for matching URL paths |

- `user` is the Linux user the workers run as. It needs permission to read your files.
- `error_log` records problems. `warn` is the lowest level kept.
- `access_log` records every request.

:::caution[Good to know]{icon="add-document"}
The first video says servers are distinguished by port. They can also share a port and be chosen by domain name with `server_name` (chapter 2). In the official Docker image both log files point to the container's output, so `docker logs` shows them.
:::

**Trap:** A missing `;` is often reported on the **next** line. Here it was missing after `listen 80` on line 17:

**Output**

```text
nginx: [emerg] invalid parameter "root" in /etc/nginx/nginx.conf:18
nginx: configuration file /etc/nginx/nginx.conf test failed
```

## 1.5 Serving static files

:::tip[In simple words]
`listen` is the door, `root` is the cupboard, and `location` decides which cupboard to open.
:::

:::note[Technical definition]
Nginx builds the file path as `root` + the request path. A `location` block applies its directives only to matching paths.
:::

| Request | Result | Why |
|---|---|---|
| `/style.css` | 200 | `/data/html/style.css` exists |
| `/logo.svg` | 200 | The image location reads `/data/images/logo.svg` |
| `/profile/42` | 200, `index.html` | No such file, so `try_files` falls back |
| `/missing.png` | 404 | The image location has no fallback |

The third video says you can put a React or Angular build in a folder and let Nginx serve it. The first video adds a second location that sends every image pattern to an images folder.

:::caution[Good to know]{icon="add-document"}
In a React app, `/profile/42` exists only in the browser's router, not on disk. `try_files $uri $uri/ /index.html;` tries the file, then the folder, then sends `index.html` so React can show the page. Without it, refreshing that page gives 404.
:::

**Trap:** The fallback also hides mistakes. In our example `/missing.css` returned 200 with HTML, not 404.

**Trap:** `root` keeps the whole request path. `/images/logo.svg` gave 404 because Nginx looked for `/data/images/images/logo.svg`.

### Which location wins

:::caution[Good to know]{icon="add-document"}
The order in the file matters only for regex locations. Nginx checks in this order:
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: Which location wins" style="--w:533px"><svg id="d980f39c391ab" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 532.6640625px;" viewBox="0 0 532.6640625 943.71875" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d980f39c391ab{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d980f39c391ab .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d980f39c391ab .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d980f39c391ab .error-icon{fill:var(--d-fill-3);}#d980f39c391ab .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d980f39c391ab .edge-thickness-normal{stroke-width:1px;}#d980f39c391ab .edge-thickness-thick{stroke-width:3.5px;}#d980f39c391ab .edge-pattern-solid{stroke-dasharray:0;}#d980f39c391ab .edge-thickness-invisible{stroke-width:0;fill:none;}#d980f39c391ab .edge-pattern-dashed{stroke-dasharray:3;}#d980f39c391ab .edge-pattern-dotted{stroke-dasharray:2;}#d980f39c391ab .marker{fill:var(--d-line);stroke:var(--d-line);}#d980f39c391ab .marker.cross{stroke:var(--d-line);}#d980f39c391ab svg{font-family:Inter Variable;font-size:14px;}#d980f39c391ab p{margin:0;}#d980f39c391ab .label{font-family:Inter Variable;color:var(--d-text);}#d980f39c391ab .cluster-label text{fill:var(--d-text);}#d980f39c391ab .cluster-label span{color:var(--d-text);}#d980f39c391ab .cluster-label span p{background-color:transparent;}#d980f39c391ab .label text,#d980f39c391ab span{fill:var(--d-text);color:var(--d-text);}#d980f39c391ab .node rect,#d980f39c391ab .node circle,#d980f39c391ab .node ellipse,#d980f39c391ab .node polygon,#d980f39c391ab .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d980f39c391ab .rough-node .label text,#d980f39c391ab .node .label text,#d980f39c391ab .image-shape .label,#d980f39c391ab .icon-shape .label{text-anchor:middle;}#d980f39c391ab .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d980f39c391ab .rough-node .label,#d980f39c391ab .node .label,#d980f39c391ab .image-shape .label,#d980f39c391ab .icon-shape .label{text-align:center;}#d980f39c391ab .node.clickable{cursor:pointer;}#d980f39c391ab .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d980f39c391ab .arrowheadPath{fill:#0b0b0b;}#d980f39c391ab .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d980f39c391ab .flowchart-link{stroke:var(--d-line);fill:none;}#d980f39c391ab .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d980f39c391ab .edgeLabel p{background-color:var(--d-fill-3);}#d980f39c391ab .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d980f39c391ab .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d980f39c391ab .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d980f39c391ab .cluster text{fill:var(--d-text);}#d980f39c391ab .cluster span{color:var(--d-text);}#d980f39c391ab .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d980f39c391ab .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d980f39c391ab div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d980f39c391ab .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d980f39c391ab rect.text{fill:none;stroke-width:0;}#d980f39c391ab .icon-shape,#d980f39c391ab .image-shape{background-color:var(--d-fill-3);text-align:center;}#d980f39c391ab .icon-shape p,#d980f39c391ab .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d980f39c391ab .icon-shape .label rect,#d980f39c391ab .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d980f39c391ab .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d980f39c391ab .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d980f39c391ab .node .neo-node{stroke:var(--d-border);}#d980f39c391ab [data-look="neo"].node rect,#d980f39c391ab [data-look="neo"].cluster rect,#d980f39c391ab [data-look="neo"].node polygon{stroke:url(#d980f39c391ab-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d980f39c391ab [data-look="neo"].swimlane.cluster rect{filter:none;}#d980f39c391ab [data-look="neo"].node path{stroke:url(#d980f39c391ab-gradient);stroke-width:1px;}#d980f39c391ab [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d980f39c391ab [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d980f39c391ab [data-look="neo"].node circle{stroke:url(#d980f39c391ab-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d980f39c391ab [data-look="neo"].node circle .state-start{fill:#000000;}#d980f39c391ab [data-look="neo"].icon-shape .icon{fill:url(#d980f39c391ab-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d980f39c391ab [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d980f39c391ab-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d980f39c391ab :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d980f39c391ab_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d980f39c391ab_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d980f39c391ab_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d980f39c391ab_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d980f39c391ab_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d980f39c391ab_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d980f39c391ab_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d980f39c391ab_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d980f39c391ab_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d980f39c391ab_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d980f39c391ab_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d980f39c391ab_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M127.281,152.082L115.559,165.355C103.836,178.628,80.391,205.173,68.668,225.446C56.945,245.719,56.945,259.719,56.945,266.719L56.945,273.719" id="d980f39c391ab-L_A_W1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_W1_0" data-points="W3sieCI6MTI3LjI4MTM3MjIxNjgzMjA0LCJ5IjoxNTIuMDgyMTUzNDY2ODMyMDR9LHsieCI6NTYuOTQ1MzEyNSwieSI6MjMxLjcxODc1fSx7IngiOjU2Ljk0NTMxMjUsInkiOjI3Ny43MTg3NX1d" data-look="classic" marker-end="url(#d980f39c391ab_flowchart-v2-pointEnd)"></path><path d="M215.555,152.082L227.277,165.355C239,178.628,262.445,205.173,274.168,223.696C285.891,242.219,285.891,252.719,285.891,257.969L285.891,263.219" id="d980f39c391ab-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MjE1LjU1NDU2NTI4MzE2Nzk2LCJ5IjoxNTIuMDgyMTUzNDY2ODMyMDR9LHsieCI6Mjg1Ljg5MDYyNSwieSI6MjMxLjcxODc1fSx7IngiOjI4NS44OTA2MjUsInkiOjI2Ny4yMTg3NX1d" data-look="classic" marker-end="url(#d980f39c391ab_flowchart-v2-pointEnd)"></path><path d="M285.891,339.219L285.891,343.385C285.891,347.552,285.891,355.885,285.891,363.552C285.891,371.219,285.891,378.219,285.891,381.719L285.891,385.219" id="d980f39c391ab-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6Mjg1Ljg5MDYyNSwieSI6MzM5LjIxODc1fSx7IngiOjI4NS44OTA2MjUsInkiOjM2NC4yMTg3NX0seyJ4IjoyODUuODkwNjI1LCJ5IjozODkuMjE4NzV9XQ==" data-look="classic" marker-end="url(#d980f39c391ab_flowchart-v2-pointEnd)"></path><path d="M242.007,508.819L226.67,522.05C211.334,535.281,180.661,561.742,165.325,596.724C149.988,631.706,149.988,675.208,149.988,718.711C149.988,762.214,149.988,805.716,151.212,832.735C152.435,859.753,154.882,870.288,156.105,875.555L157.329,880.822" id="d980f39c391ab-L_C_W2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_W2_0" data-points="W3sieCI6MjQyLjAwNjc4MjAwNDY2Nzg1LCJ5Ijo1MDguODE5MjgyMDA0NjY3ODV9LHsieCI6MTQ5Ljk4ODI4MTI1LCJ5Ijo1ODguMjAzMTI1fSx7IngiOjE0OS45ODgyODEyNSwieSI6NzE4LjcxMDkzNzV9LHsieCI6MTQ5Ljk4ODI4MTI1LCJ5Ijo4NDkuMjE4NzV9LHsieCI6MTU4LjIzMzU3NDUzODkzNDQyLCJ5Ijo4ODQuNzE4NzV9XQ==" data-look="classic" marker-end="url(#d980f39c391ab_flowchart-v2-pointEnd)"></path><path d="M323.876,514.718L334.508,526.965C345.14,539.213,366.404,563.708,377.036,581.206C387.668,598.703,387.668,609.203,387.668,614.453L387.668,619.703" id="d980f39c391ab-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6MzIzLjg3NTgzNDIxMjA4NjksInkiOjUxNC43MTc5MTU3ODc5MTMxfSx7IngiOjM4Ny42Njc5Njg3NSwieSI6NTg4LjIwMzEyNX0seyJ4IjozODcuNjY3OTY4NzUsInkiOjYyMy43MDMxMjV9XQ==" data-look="classic" marker-end="url(#d980f39c391ab_flowchart-v2-pointEnd)"></path><path d="M400.269,801.117L401.495,809.134C402.721,817.151,405.173,833.185,406.399,846.452C407.625,859.719,407.625,870.219,407.625,875.469L407.625,880.719" id="d980f39c391ab-L_D_W3_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_W3_0" data-points="W3sieCI6NDAwLjI2OTQwOTk2MjQ1MzYsInkiOjgwMS4xMTczMDg3ODc1NDY0fSx7IngiOjQwNy42MjUsInkiOjg0OS4yMTg3NX0seyJ4Ijo0MDcuNjI1LCJ5Ijo4ODQuNzE4NzV9XQ==" data-look="classic" marker-end="url(#d980f39c391ab_flowchart-v2-pointEnd)"></path><path d="M341.816,767.867L329.169,781.426C316.522,794.984,291.228,822.102,269.281,841.234C247.334,860.367,228.734,871.515,219.433,877.088L210.133,882.662" id="d980f39c391ab-L_D_W2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_W2_0" data-points="W3sieCI6MzQxLjgxNjMzMzkwMDgzNDcsInkiOjc2Ny44NjcxMTUxNTA4MzQ3fSx7IngiOjI2NS45MzM1OTM3NSwieSI6ODQ5LjIxODc1fSx7IngiOjIwNi43MDI1MTY2NDk1OTAxNywieSI6ODg0LjcxODc1fV0=" data-look="classic" marker-end="url(#d980f39c391ab_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(56.9453125, 231.71875)"><g class="label" data-id="L_A_W1_0" transform="translate(-11.578125, -10.5)"><foreignObject width="23.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>yes</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(285.890625, 231.71875)"><g class="label" data-id="L_A_B_0" transform="translate(-8.3359375, -10.5)"><foreignObject width="16.671875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>no</p></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(149.98828125, 718.7109375)"><g class="label" data-id="L_C_W2_0" transform="translate(-11.578125, -10.5)"><foreignObject width="23.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>yes</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(387.66796875, 588.203125)"><g class="label" data-id="L_C_D_0" transform="translate(-8.3359375, -10.5)"><foreignObject width="16.671875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>no</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(407.625, 849.21875)"><g class="label" data-id="L_D_W3_0" transform="translate(-11.578125, -10.5)"><foreignObject width="23.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>yes</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(280.32382, 833.79142)"><g class="label" data-id="L_D_W2_0" transform="translate(-8.3359375, -10.5)"><foreignObject width="16.671875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>no</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d980f39c391ab-flowchart-A-0" data-look="classic" transform="translate(171.41796875, 102.109375)"><polygon points="94.109375,0 188.21875,-94.109375 94.109375,-188.21875 0,-94.109375" class="label-container" transform="translate(-93.609375, 94.109375)"></polygon><g class="label" style="" transform="translate(-68.609375, -10.5)"><rect></rect><foreignObject width="137.21875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Exact match with = ?</p></span></div></foreignObject></g></g><g class="node default" id="d980f39c391ab-flowchart-W1-1" data-look="classic" transform="translate(56.9453125, 303.21875)"><rect class="basic label-container" style="" x="-48.9453125" y="-25.5" width="97.890625" height="51"></rect><g class="label" style="" transform="translate(-18.9453125, -10.5)"><rect></rect><foreignObject width="37.890625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Use it</p></span></div></foreignObject></g></g><g class="node default" id="d980f39c391ab-flowchart-B-3" data-look="classic" transform="translate(285.890625, 303.21875)"><rect class="basic label-container" style="" x="-130" y="-36" width="260" height="72"></rect><g class="label" style="" transform="translate(-100, -21)"><rect></rect><foreignObject width="200" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;"><span class="nodeLabel"><p>Remember the longest matching prefix</p></span></div></foreignObject></g></g><g class="node default" id="d980f39c391ab-flowchart-C-5" data-look="classic" transform="translate(285.890625, 470.9609375)"><polygon points="81.7421875,0 163.484375,-81.7421875 81.7421875,-163.484375 0,-81.7421875" class="label-container" transform="translate(-81.2421875, 81.7421875)"></polygon><g class="label" style="" transform="translate(-56.2421875, -10.5)"><rect></rect><foreignObject width="112.484375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Does it have ^~ ?</p></span></div></foreignObject></g></g><g class="node default" id="d980f39c391ab-flowchart-W2-7" data-look="classic" transform="translate(164.15625, 910.21875)"><rect class="basic label-container" style="" x="-76.4296875" y="-25.5" width="152.859375" height="51"></rect><g class="label" style="" transform="translate(-46.4296875, -10.5)"><rect></rect><foreignObject width="92.859375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Use the prefix</p></span></div></foreignObject></g></g><g class="node default" id="d980f39c391ab-flowchart-D-9" data-look="classic" transform="translate(387.66796875, 718.7109375)"><polygon points="95.0078125,0 190.015625,-95.0078125 95.0078125,-190.015625 0,-95.0078125" class="label-container" transform="translate(-94.5078125, 95.0078125)"></polygon><g class="label" style="" transform="translate(-69.5078125, -10.5)"><rect></rect><foreignObject width="139.015625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Does a regex match?</p></span></div></foreignObject></g></g><g class="node default" id="d980f39c391ab-flowchart-W3-11" data-look="classic" transform="translate(407.625, 910.21875)"><rect class="basic label-container" style="" x="-117.0390625" y="-25.5" width="234.078125" height="51"></rect><g class="label" style="" transform="translate(-87.0390625, -10.5)"><rect></rect><foreignObject width="174.078125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Use the first one in the file</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d980f39c391ab-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d980f39c391ab-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d980f39c391ab-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

In a regex location, `~` respects letter case and `~*` ignores it. `locations.conf` tests all the rules:

```nginx
location /               { return 200 "prefix /\n"; }
location /docs/          { return 200 "prefix /docs/\n"; }
location ^~ /assets/     { return 200 "prefix ^~ /assets/\n"; }
location = /logo.png     { return 200 "exact = /logo.png\n"; }
location ~* \.png$       { return 200 "regex 1: .png\n"; }
location ~* \.(png|jpg)$ { return 200 "regex 2: .png or .jpg\n"; }
```

**Output**

```text
/logo.png -> exact = /logo.png
/assets/a.png -> prefix ^~ /assets/
/docs/a.png -> regex 1: .png
/a.jpg -> regex 2: .png or .jpg
/docs/readme.txt -> prefix /docs/
/hello -> prefix /
```

**Trap:** `/docs/a.png` went to the regex, although `/docs/` also matches. Add `^~` when a folder must win.

### Test, then reload

:::caution[Good to know]{icon="add-document"}
Nginx does not notice edits to its configuration. Test the file, then reload:
:::

```bash
docker exec nginx-ch1-site nginx -t && docker exec nginx-ch1-site nginx -s reload
```

**Output**

```text
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
2026/12/25 09:36:31 [notice] 52#52: signal process started
```

A reload starts new workers and lets the old ones finish their current requests. In our test, reloading a broken file failed and the site kept answering with the old configuration.

**Trap:** `nginx -t` checks syntax and that needed files open. It does not check that your `root` folder is the right one.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [NGINX Explained in 100 Seconds](https://www.youtube.com/watch?v=JKxlsvZXG7c) by Fireship, [Master Nginx with Docker](https://www.youtube.com/watch?v=Cg5yC2VFJJ0) by Geekific, and [Nginx Explained in Hindi](https://www.youtube.com/watch?v=cn17PIgdMqk) by Code Step By Step, with corrections and additions.

</div>
