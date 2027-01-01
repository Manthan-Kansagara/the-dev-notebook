---
title: "Networking Commands"
description: "Networking Commands: a chapter of the Linux handbook."
head: [{"tag":"title","content":"Networking Commands | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"11. Networking Commands","order":11}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

## 11.1 The minimum theory

| Word | One line |
|---|---|
| IP address | Address of a machine: `10.0.1.20` |
| Port | Door for one service on that machine |
| DNS | Name to IP |
| Subnet `/24` | The first 24 bits are the network: 256 addresses |
| Gateway | Router that leads out of the network |
| `127.0.0.1` | This machine itself (loopback) |
| `0.0.0.0:8080` | Listening on **all** interfaces |
| Private ranges | `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` |
| TCP / UDP | Connection with confirmation / fast, no confirmation |

| Port | Service | Port | Service |
|---|---|---|---|
| 22 | SSH | 443 | HTTPS |
| 53 | DNS | 3306 | MySQL |
| 80 | HTTP | 5432 | PostgreSQL |
| 25 | SMTP | 6379 | Redis |

> **At work:** Ravi's app answers on the server with `curl localhost:3000`, but not from outside, although the firewall is open.
> 
> **Do:** `ss -ltn` shows `127.0.0.1:3000`. It listens only for the machine itself. Put Nginx in front (best), or bind to `0.0.0.0`.
> 
> **Not this:** open more firewall ports.

**Say:** "The IP finds the machine, the port finds the service. 127.0.0.1 is reachable only locally; 0.0.0.0 means all interfaces."

**Real-life example:** IP is the building address, the port is the flat number.

## 11.2 My own address: ip (old: ifconfig, route, arp)

| New | Old (net-tools) | When your team needs it |
|---|---|---|
| `ip -br a` | `ifconfig` | Which IP has this server? |
| `ip r` | `route -n` | Which gateway? |
| `ip neigh` | `arp -n` | IP to MAC in the local network |
| `ip link set eth0 up` | `ifconfig eth0 up` | Switch an interface on |
| `ss -ltnp` | `netstat -ltnp` | Which ports are listening? |
| `hostname -I` | — | Just the IPs, for scripts |

```console
$ ip -br a show lo | awk '{print $1, $3}'
lo 127.0.0.1/8
```

**Changed since the videos.** `net-tools` (`ifconfig`, `netstat`, `route`, `arp`) is old and usually not installed. Learn `ip` and `ss`; know the old names for interviews.

**Video corrections.** ARP is the **Address Resolution Protocol**: it finds the MAC address for a known IP in the local network. The router does not assign MAC addresses; they belong to the network card (or are set by the hypervisor). NIC means Network Interface **Card**.

> **At work:** A new VM cannot reach anything.
> 
> **Do:** from inside to outside: `ip -br a` (IP present?), `ip r` (gateway present?), `ping` the gateway, then `ping 1.1.1.1`, then a name.
> 
> **Not this:** reinstall the VM first.

**Say:** "I use `ip` and `ss` from iproute2 instead of ifconfig and netstat, which are deprecated. Changes with `ip` are lost at reboot; permanent ones go into netplan or NetworkManager."

**Real-life example:** changing the sign on your door with chalk versus with the building office.

## 11.3 Can I reach it: ping, traceroute, tracepath, mtr

| Command | When your team needs it |
|---|---|
| `ping -c 4 web-01` | Host up? Latency? Packet loss? |
| `tracepath host`, `traceroute host` | Which routers are on the way? |
| `mtr -rwc 50 host` | Loss per hop, as a report for the provider |

**Trap:** Many hosts and firewalls block ICMP. **No ping reply does not mean the server is down.** `* * *` or `no reply` in a trace means that router does not answer, not that the way is broken. AWS security groups block ping unless you allow it.

> **At work:** Customers in one city say the site is slow. You see no problem.
> 
> **Do:** ask one of them for `mtr` output. Loss that starts at one hop and **continues to the end** is a real problem; loss at one middle hop only is normal.
> 
> **Not this:** resize the server.

**Say:** "ping tests reachability and latency with ICMP. traceroute raises the TTL step by step, so each router on the path reveals itself. mtr combines both continuously."

**Real-life example:** parcel tracking: you see each station and where it waited.

## 11.4 Names: dig, nslookup, host, /etc/hosts

| Command | When your team needs it |
|---|---|
| `dig +short shopkart.example` | Only the IP |
| `dig shopkart.example MX` | Mail servers (`A`, `AAAA`, `CNAME`, `TXT`, `NS`) |
| `dig @1.1.1.1 name` | Ask another resolver: is ours outdated? |
| `dig +trace name` | From the root servers down |
| `getent hosts name` | What **this server's** programs see, with `/etc/hosts` |
| `whois domain` | Owner, registrar, expiry date |
| `resolvectl status` | Which DNS server is used here |

```console
$ echo "10.0.2.15 db-01.internal" | sudo tee -a /etc/hosts
10.0.2.15 db-01.internal
$ getent hosts db-01.internal | awk '{print $1}'
10.0.2.15
```

> **At work:** You will move the website to a new IP on Saturday.
> 
> **Do:** lower the TTL to 300 seconds at least one old TTL **before** (say on Thursday), switch, keep the old server running until its traffic ends.
> 
> **Not this:** change DNS and switch off the old server at once. Caches still send customers there.

**Trap:** `dig` does not read `/etc/hosts`; `ping`, `curl` and `getent` do. That is why "dig is correct, but the app goes to the old server".

**Say:** "dig shows the DNS answer with TTL and the server that gave it. If DNS is right but the app connects elsewhere, I check `/etc/hosts` with `getent`, and caches."

**Real-life example:** your friend moved, but your old contact list still has the previous address.

## 11.5 Is the port open: ss, nc, telnet, nmap

| Command | When your team needs it |
|---|---|
| `sudo ss -ltnp` | On the server: what listens, which program (`-l` listen, `-t` TCP, `-n` numbers, `-p` process) |
| `ss -s` | Totals: how many connections? |
| `nc -zv -w 3 db-01 5432` | From the client: can I reach the port? |
| `telnet db-01 5432` | The same, on old systems |
| `nmap -p 22,80,443 web-01` | Which doors are open from outside? |

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 11.5 Is the port open: ss, nc, telnet, nmap" style="--w:868px"><svg id="d92c80685ec76" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 867.828125px;" viewBox="0 0 867.828125 231" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d92c80685ec76{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d92c80685ec76 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d92c80685ec76 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d92c80685ec76 .error-icon{fill:var(--d-fill-3);}#d92c80685ec76 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d92c80685ec76 .edge-thickness-normal{stroke-width:1px;}#d92c80685ec76 .edge-thickness-thick{stroke-width:3.5px;}#d92c80685ec76 .edge-pattern-solid{stroke-dasharray:0;}#d92c80685ec76 .edge-thickness-invisible{stroke-width:0;fill:none;}#d92c80685ec76 .edge-pattern-dashed{stroke-dasharray:3;}#d92c80685ec76 .edge-pattern-dotted{stroke-dasharray:2;}#d92c80685ec76 .marker{fill:var(--d-line);stroke:var(--d-line);}#d92c80685ec76 .marker.cross{stroke:var(--d-line);}#d92c80685ec76 svg{font-family:Inter Variable;font-size:14px;}#d92c80685ec76 p{margin:0;}#d92c80685ec76 .label{font-family:Inter Variable;color:var(--d-text);}#d92c80685ec76 .cluster-label text{fill:var(--d-text);}#d92c80685ec76 .cluster-label span{color:var(--d-text);}#d92c80685ec76 .cluster-label span p{background-color:transparent;}#d92c80685ec76 .label text,#d92c80685ec76 span{fill:var(--d-text);color:var(--d-text);}#d92c80685ec76 .node rect,#d92c80685ec76 .node circle,#d92c80685ec76 .node ellipse,#d92c80685ec76 .node polygon,#d92c80685ec76 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d92c80685ec76 .rough-node .label text,#d92c80685ec76 .node .label text,#d92c80685ec76 .image-shape .label,#d92c80685ec76 .icon-shape .label{text-anchor:middle;}#d92c80685ec76 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d92c80685ec76 .rough-node .label,#d92c80685ec76 .node .label,#d92c80685ec76 .image-shape .label,#d92c80685ec76 .icon-shape .label{text-align:center;}#d92c80685ec76 .node.clickable{cursor:pointer;}#d92c80685ec76 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d92c80685ec76 .arrowheadPath{fill:#0b0b0b;}#d92c80685ec76 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d92c80685ec76 .flowchart-link{stroke:var(--d-line);fill:none;}#d92c80685ec76 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d92c80685ec76 .edgeLabel p{background-color:var(--d-fill-3);}#d92c80685ec76 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d92c80685ec76 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d92c80685ec76 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d92c80685ec76 .cluster text{fill:var(--d-text);}#d92c80685ec76 .cluster span{color:var(--d-text);}#d92c80685ec76 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d92c80685ec76 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d92c80685ec76 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d92c80685ec76 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d92c80685ec76 rect.text{fill:none;stroke-width:0;}#d92c80685ec76 .icon-shape,#d92c80685ec76 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d92c80685ec76 .icon-shape p,#d92c80685ec76 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d92c80685ec76 .icon-shape .label rect,#d92c80685ec76 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d92c80685ec76 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d92c80685ec76 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d92c80685ec76 .node .neo-node{stroke:var(--d-border);}#d92c80685ec76 [data-look="neo"].node rect,#d92c80685ec76 [data-look="neo"].cluster rect,#d92c80685ec76 [data-look="neo"].node polygon{stroke:url(#d92c80685ec76-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d92c80685ec76 [data-look="neo"].swimlane.cluster rect{filter:none;}#d92c80685ec76 [data-look="neo"].node path{stroke:url(#d92c80685ec76-gradient);stroke-width:1px;}#d92c80685ec76 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d92c80685ec76 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d92c80685ec76 [data-look="neo"].node circle{stroke:url(#d92c80685ec76-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d92c80685ec76 [data-look="neo"].node circle .state-start{fill:#000000;}#d92c80685ec76 [data-look="neo"].icon-shape .icon{fill:url(#d92c80685ec76-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d92c80685ec76 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d92c80685ec76-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d92c80685ec76 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d92c80685ec76_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d92c80685ec76_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d92c80685ec76_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d92c80685ec76_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d92c80685ec76_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d92c80685ec76_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d92c80685ec76_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d92c80685ec76_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d92c80685ec76_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d92c80685ec76_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d92c80685ec76_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d92c80685ec76_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M317.203,55.662L285.486,62.135C253.768,68.608,190.333,81.554,158.616,95.027C126.898,108.5,126.898,122.5,126.898,129.5L126.898,136.5" id="d92c80685ec76-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MzE3LjIwMzEyNSwieSI6NTUuNjYyMTA1NjQ4MzQ0MTh9LHsieCI6MTI2Ljg5ODQzNzUsInkiOjk0LjV9LHsieCI6MTI2Ljg5ODQzNzUsInkiOjE0MC41fV0=" data-look="classic" marker-end="url(#d92c80685ec76_flowchart-v2-pointEnd)"></path><path d="M425.797,59L425.797,64.917C425.797,70.833,425.797,82.667,425.797,93.833C425.797,105,425.797,115.5,425.797,120.75L425.797,126" id="d92c80685ec76-L_A_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_C_0" data-points="W3sieCI6NDI1Ljc5Njg3NSwieSI6NTl9LHsieCI6NDI1Ljc5Njg3NSwieSI6OTQuNX0seyJ4Ijo0MjUuNzk2ODc1LCJ5IjoxMzB9XQ==" data-look="classic" marker-end="url(#d92c80685ec76_flowchart-v2-pointEnd)"></path><path d="M534.391,55.076L567.461,61.647C600.531,68.217,666.672,81.359,699.742,94.929C732.813,108.5,732.813,122.5,732.813,129.5L732.813,136.5" id="d92c80685ec76-L_A_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_D_0" data-points="W3sieCI6NTM0LjM5MDYyNSwieSI6NTUuMDc2MTYxNjM2NzI0NTE0fSx7IngiOjczMi44MTI1LCJ5Ijo5NC41fSx7IngiOjczMi44MTI1LCJ5IjoxNDAuNX1d" data-look="classic" marker-end="url(#d92c80685ec76_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(126.8984375, 94.5)"><g class="label" data-id="L_A_B_0" transform="translate(-36.6484375, -10.5)"><foreignObject width="73.296875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>succeeded</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(425.796875, 94.5)"><g class="label" data-id="L_A_C_0" transform="translate(-25.3984375, -10.5)"><foreignObject width="50.796875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>refused</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(732.8125, 94.5)"><g class="label" data-id="L_A_D_0" transform="translate(-31.0859375, -10.5)"><foreignObject width="62.171875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>timed out</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d92c80685ec76-flowchart-A-0" data-look="classic" transform="translate(425.796875, 33.5)"><rect class="basic label-container" style="" x="-108.59375" y="-25.5" width="217.1875" height="51"></rect><g class="label" style="" transform="translate(-78.59375, -10.5)"><rect></rect><foreignObject width="157.1875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>nc -zv -w 3 db-01 5432</p></span></div></foreignObject></g></g><g class="node default" id="d92c80685ec76-flowchart-B-1" data-look="classic" transform="translate(126.8984375, 176.5)"><rect class="basic label-container" style="" x="-118.8984375" y="-36" width="237.796875" height="72"></rect><g class="label" style="" transform="translate(-88.8984375, -21)"><rect></rect><foreignObject width="177.796875" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Network is fine<br>check user, password, app</p></span></div></foreignObject></g></g><g class="node default" id="d92c80685ec76-flowchart-C-3" data-look="classic" transform="translate(425.796875, 176.5)"><rect class="basic label-container" style="" x="-130" y="-46.5" width="260" height="93"></rect><g class="label" style="" transform="translate(-100, -31.5)"><rect></rect><foreignObject width="200" height="63"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;"><span class="nodeLabel"><p>Host reached, nobody listens<br>service down or wrong port or address</p></span></div></foreignObject></g></g><g class="node default" id="d92c80685ec76-flowchart-D-5" data-look="classic" transform="translate(732.8125, 176.5)"><rect class="basic label-container" style="" x="-127.015625" y="-36" width="254.03125" height="72"></rect><g class="label" style="" transform="translate(-97.015625, -21)"><rect></rect><foreignObject width="194.03125" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Packets dropped<br>firewall, security group, route</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d92c80685ec76-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d92c80685ec76-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d92c80685ec76-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

```console
$ nc -zv -w 3 127.0.0.1 5999 2>&1 | grep -o refused
refused
```

> **At work:** The app says "cannot connect to database".
> 
> **Do:** run `nc` **from the app server**. **Refused**: look at the database service. **Timeout**: look at the firewall or security group. You now know which team to call.
> 
> **Not this:** test from your laptop, which uses another path.

**Warning:** Run `nmap` only on systems you own or have written permission to test.

**Correction (Video):** `telnet host 80` or `443` tests whether a **TCP port** accepts connections. It does not check the domain, and it is not where IPv4 or IPv6 comes from: both address types can serve both ports. Never use telnet to log in; it is not encrypted.

**Say:** "`ss -ltnp` on the server shows what listens; `nc -zv` from the client shows whether the port is reachable. Refused means no listener, timeout means something is dropping packets."

**Real-life example:** refused: someone opens and says "nobody by that name". Timeout: you ring and nothing happens, because the gate is locked.

## 11.6 HTTP: curl

```console
$ curl -s -o /dev/null -w '%{http_code}\n' http://localhost/
200
$ curl -sI http://localhost/missing | head -n 1 | tr -d '\r'
HTTP/1.1 404 Not Found
```

| Command | When your team needs it |
|---|---|
| `curl -i URL` | Headers and body |
| `curl -v URL` | TLS, redirects, every detail |
| `curl -X POST -H 'Content-Type: application/json' -d '{"id":1}' URL` | Test an API without the frontend |
| `curl -H "Authorization: Bearer $TOKEN" URL` | With login |
| `curl -s URL \| jq .` | Readable JSON |
| `curl --resolve shopkart.example:443:203.0.113.20 https://shopkart.example/` | Test the **new** server before changing DNS |
| `curl -o /dev/null -s -w 'dns %{time_namelookup} connect %{time_connect} total %{time_total}\n' URL` | Where is the time lost? |

| Code | Meaning | Look at |
|---|---|---|
| 301, 302 | Redirect | Location header |
| 400, 401, 403, 404 | Client: bad request, not logged in, forbidden, not found | Request, token, permissions, path |
| 429 | Too many requests | Rate limit |
| 500 | Error in the application | App log |
| 502 | Proxy got no valid answer | Is the app running? |
| 503 | Unavailable | Overload, maintenance, no healthy server |
| 504 | Proxy waited too long | Slow app or database |

> **At work:** Customers see `502 Bad Gateway` from Nginx.
> 
> **Do:** `curl -i localhost:3000/health` on the server, then `systemctl status shop`, then `/var/log/nginx/error.log`. Nginx is fine; the app behind it is not answering.
> 
> **Not this:** restart Nginx again and again.

**Say:** "curl is my first tool for APIs: status, headers, timing. I test layer by layer: the app directly, then through Nginx, then through the load balancer. The first one that fails is the place to look."

**Real-life example:** with no water in the kitchen you check the tap, then the pipe, then the main valve.

## 11.7 Firewall: ufw, firewalld, iptables, security groups

```bash
sudo ufw allow OpenSSH        # FIRST, or you lock yourself out
sudo ufw allow 'Nginx Full'   # 80 and 443
sudo ufw allow from 10.0.1.0/24 to any port 5432 proto tcp
sudo ufw enable
sudo ufw status numbered
```

| Tool | Where |
|---|---|
| `ufw` | Ubuntu, simple |
| `firewall-cmd` | Red Hat family; `--permanent`, then `--reload` |
| `iptables -L -n -v`, `nft list ruleset` | Lower level; `nftables` is the successor |
| Security group | In the cloud, **outside** the VM |

**Correction (Video):** `iptables` is not a routing table. It **filters** packets (accept, drop) and rewrites addresses (NAT). Routes are shown by `ip r`.

> **At work:** You enable the firewall on a remote server and your SSH session freezes. Nobody can log in.
> 
> **Do:** allow SSH first, keep a second session open, and plan an automatic undo: `echo "ufw disable" | sudo at now + 5 minutes`.
> 
> **Not this:** `ufw enable` first, rules later.

> **At work:** The database port is open to `0.0.0.0/0` "for testing".
> 
> **Do:** allow only the app servers' network. Admins connect through a VPN or bastion.
> 
> **Not this:** depend on a strong password alone. Bots find an open 5432 or 6379 within hours.

**Trap:** Docker publishes ports with its own iptables rules, so `docker run -p 5432:5432` can be reachable although `ufw` denies it. Use `-p 127.0.0.1:5432:5432`.

**Say:** "I deny by default, open only what is needed and restrict the source. In the cloud I check both the security group and the host firewall, because a packet must pass both."

**Real-life example:** the gate guard (security group) and the lock on your own door (host firewall).

## 11.8 Watch and capture: watch, tcpdump, ethtool

| Command | When your team needs it |
|---|---|
| `watch -n 2 'ss -s'` | Repeat a command every 2 seconds |
| `watch -d kubectl get pods` | Highlight changes during a rollout |
| `sudo tcpdump -ni any port 5432 -c 20` | Do packets arrive at all? |
| `sudo ethtool eth0` | Cable and speed, physical servers |

> **At work:** Two teams argue: "we send it" and "we do not receive it".
> 
> **Do:** run `tcpdump` on both servers at the same time. The packet decides.
> 
> **Not this:** a longer email discussion.

**Say:** "When logs are not enough I capture with tcpdump, filtered by host and port and with a packet limit, because a capture can be huge and may contain private data."

**Real-life example:** the camera at the door ends the discussion about whether the parcel came.

## 11.9 Addresses in depth: classes, CIDR, IPv6, NAT, DHCP

| Old class | First number | Default mask | Hosts per network |
|---|---|---|---|
| A | 1-126 | `/8` | 16.7 million |
| B | 128-191 | `/16` | 65,534 |
| C | 192-223 | `/24` | 254 |
| D | 224-239 | — | Multicast |
| E | 240-255 | — | Reserved |

**Changed since the classes.** The internet has used **CIDR** since 1993: any prefix length is allowed. Interviewers still ask about classes; real networks are planned with prefixes.

| Prefix | Mask | Addresses | Usable hosts |
|---|---|---|---|
| `/16` | 255.255.0.0 | 65,536 | 65,534 |
| `/24` | 255.255.255.0 | 256 | 254 |
| `/26` | 255.255.255.192 | 64 | 62 |
| `/32` | 255.255.255.255 | 1 | One single machine, used in firewall rules |

Rule: addresses = 2^(32 − prefix). Two are not usable: network and broadcast. AWS keeps **five** in each subnet.

```console
$ python3 -c "import ipaddress as i; n=i.ip_network('10.0.1.0/26'); print(n.netmask, n.num_addresses, n.broadcast_address)"
255.255.255.192 64 10.0.1.63
```

| Word | One line |
|---|---|
| IPv6 | 128 bits, `2001:db8::1`. Loopback `::1`, link-local `fe80::` |
| NAT | Many private addresses share one public address |
| DHCP | Gives a machine address, mask, gateway and DNS automatically, for a limited time |
| Static address | Set by hand or reserved; for servers, DNS and gateways |
| MAC address | Number of the network card, used inside the local network |

> **At work:** Your new cloud network uses `10.0.0.0/16`. Later it must be connected to the office, which uses the same range.
> 
> **Do:** plan ranges in one shared table **before** building: for example office `10.0.0.0/16`, production `10.10.0.0/16`, staging `10.20.0.0/16`.
> 
> **Not this:** accept the default everywhere. Two equal ranges cannot be connected without a rebuild or complicated NAT.

> **At work:** The site opens for most customers, but some mobile users get a timeout.
> 
> **Do:** `dig AAAA shop.example.com`. If an IPv6 address is published, test it: `curl -6 -I https://shop.example.com`. Often Nginx or the firewall was set up for IPv4 only.
> 
> **Not this:** "works for me". Your office may have only IPv4.

**Say:** "Classes are history; today we use CIDR. A /24 has 256 addresses and 254 usable hosts, a /26 has 62. DHCP hands out addresses, NAT lets private machines reach the internet through one public address, and IPv6 removes the shortage with 128 bits."

**Real-life example:** NAT is a company with one phone number: the switchboard remembers who made the call and passes the answer back.

## 11.10 Set an address permanently: nmcli, nmtui, netplan

| System | Tool | Files |
|---|---|---|
| RHEL, Rocky, Fedora, desktops | NetworkManager: `nmcli`, `nmtui` (menus) | `/etc/NetworkManager/system-connections/` |
| Ubuntu Server | netplan | `/etc/netplan/*.yaml` |
| Debian, older | ifupdown | `/etc/network/interfaces` |
| Old Red Hat | — | `/etc/sysconfig/network-scripts/` |

```bash
nmcli dev status                      # cards
nmcli con show --active               # active connections
sudo nmcli con add type ethernet con-name office ifname ens33 \
  ipv4.method manual ipv4.addresses 192.168.0.2/24 \
  ipv4.gateway 192.168.0.1 ipv4.dns 192.168.0.1
sudo nmcli con mod office +ipv4.dns 1.1.1.1     # + adds, without + replaces
sudo nmcli con up office              # changes work only after this
```

The same on Ubuntu Server, in `/etc/netplan/60-shop.yaml` (mode 600):

```text
network:
  version: 2
  ethernets:
    ens33:
      addresses: [10.0.1.20/24]
      routes:
        - to: default
          via: 10.0.1.1
      nameservers:
        addresses: [10.0.1.2, 1.1.1.1]
```

`sudo netplan try` applies it and **goes back after 120 seconds** if you do not confirm.

**Correction (PDF):** We ran the commands of the PDF. `ip4.dns` is an error; the setting is `ipv4.dns`. `ipv4.add 192.168.0.100` is accepted but becomes `/32`, so the gateway is out of reach; write `192.168.0.100/24`. And `con show—active` needs a space and two dashes: `con show --active`.

| Also useful | For |
|---|---|
| `sudo hostnamectl set-hostname web-01` | Permanent host name |
| `nmcli dev wifi list` (old: `iwconfig`, `iwlist`) | Wi-Fi networks, laptops only |
| `ip -s link` | Errors and dropped packets of a card |
| `sudo ip route add 10.20.0.0/16 via 10.0.1.5` | Extra route, until reboot |

> **At work:** You must change the address of a server that you reach **only** over this network.
> 
> **Do:** `netplan try`, or on Red Hat plan a way back with `at` (Chapter 9), and have the serial console open.
> 
> **Not this:** `nmcli con down office` in an SSH session. The connection you are using is gone before you can type the next command.

**Say:** "`ip addr add` lasts until the reboot. For permanent settings I use nmcli on Red Hat systems and netplan on Ubuntu, where `netplan try` rolls back by itself. In the cloud the address comes by DHCP from the provider, so I change it there, not in the server."

**Real-life example:** you change the lock with the door open, not from outside with the only key inside.

## 11.11 Test yourself

1. Refused or timeout: which one suggests a firewall? — Timeout (usually).
2. No ping reply. Is the server down? — Not necessarily; ICMP may be blocked.
3. Modern `netstat -ltnp`? — `ss -ltnp`.
4. 502 from Nginx? — The app behind it does not answer correctly.
5. First rule before `ufw enable`? — Allow SSH.
6. Usable hosts in a `/26`? — 62.
7. Change a remote address safely on Ubuntu? — `netplan try`.

*Sources: TrainWithShubham 3:37-4:30 · freeCodeCamp ch. 14 · Kunal Kushwaha 1:30, 1:37, 1:44 · **PDF:** nmcli, IP configuration*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
