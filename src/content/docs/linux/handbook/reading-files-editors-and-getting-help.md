---
title: "Reading Files, Editors and Getting Help"
description: "cat prints everything, less lets you scroll, head shows the start, tail the end."
head: [{"tag":"title","content":"Reading Files, Editors and Getting Help | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"3. Reading Files, Editors and Getting Help","order":3}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

## 3.1 cat, less, head, tail

:::tip[In simple words]
`cat` prints everything, `less` lets you scroll, `head` shows the start, `tail` the end.
:::

```console
$ seq 1 100 > numbers.txt
$ head -n 2 numbers.txt
1
2
$ tail -n 2 numbers.txt
99
100
$ sed -n '50,51p' numbers.txt
50
51
```

| Command | When your team needs it |
|---|---|
| `cat /etc/os-release` | Short files only |
| `less +G app.log` | Large log, open at the end |
| `head -n 5 orders.csv` | Check columns before an import |
| `tail -n 200 app.log` | The last events before a crash |
| `tail -F app.log` | Watch live, also after log rotation |
| `zcat`, `zless`, `zgrep` | Read rotated `.gz` logs without unpacking |

Inside `less`: `/word` search, `n` next, `G` end, `g` start, `q` quit.

**Trap:** `tail -f` follows the opened file. After rotation it can stay on the old file and show nothing new. `tail -F` follows the **name** and reopens it.

> **At work:** Meera is testing a payment that fails only sometimes.
> 
> **Do:** run `tail -F /var/log/shop/app.log | grep --line-buffered payment` while Meera clicks, and read the error at that moment.
> 
> **Not this:** `cat` a 6 GB log. Your terminal hangs and nobody learns anything.

**Say:** "For large logs I use `less` or `tail`, not `cat`. For live debugging I use `tail -F` because it survives log rotation."

**Real-life example:** watching the live scoreboard instead of reading every ball of the match.

## 3.2 Count and compare: wc and diff

```console
$ printf 'port=80\nhost=a\n' > staging.conf
$ printf 'port=443\nhost=a\n' > prod.conf
$ wc -l < staging.conf
2
$ diff staging.conf prod.conf
1c1
< port=80
---
> port=443
```

| Command | When your team needs it |
|---|---|
| `wc -l users.csv` | Did all 10,000 rows arrive? |
| `diff -u old new` | The format Git uses, easy to review |
| `diff -r dirA dirB` | Compare two release folders |
| `diff <(ssh web-01 cat /etc/nginx/nginx.conf) <(ssh web-02 cat /etc/nginx/nginx.conf)` | One of two "identical" servers misbehaves |
| `patch -p1 < fix.patch` | Apply a change sent as a diff |
| `sha256sum -c file.sha256` | Is the download complete and unchanged? |

> **At work:** `web-01` is fine, `web-02` returns errors, "but they are the same".
> 
> **Do:** diff the config of both. The difference is usually an old hand edit.
> 
> **Not this:** stare at both files side by side.

**Say:** "When one server differs, I diff configs and package versions instead of guessing. This drift is the reason teams use Ansible or Terraform."

**Real-life example:** spot-the-difference, solved by a machine in a second.

## 3.3 Vim: enough to survive

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 3.3 Vim: enough to survive" style="--w:222px"><svg id="d8d3a755a1667" width="100%" xmlns="http://www.w3.org/2000/svg" class="statediagram" style="max-width: 222.44140625px;" viewBox="0 0 222.44140625 310" role="graphics-document document" aria-roledescription="stateDiagram"><style>#d8d3a755a1667{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d8d3a755a1667 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d8d3a755a1667 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d8d3a755a1667 .error-icon{fill:var(--d-fill-3);}#d8d3a755a1667 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d8d3a755a1667 .edge-thickness-normal{stroke-width:1px;}#d8d3a755a1667 .edge-thickness-thick{stroke-width:3.5px;}#d8d3a755a1667 .edge-pattern-solid{stroke-dasharray:0;}#d8d3a755a1667 .edge-thickness-invisible{stroke-width:0;fill:none;}#d8d3a755a1667 .edge-pattern-dashed{stroke-dasharray:3;}#d8d3a755a1667 .edge-pattern-dotted{stroke-dasharray:2;}#d8d3a755a1667 .marker{fill:var(--d-line);stroke:var(--d-line);}#d8d3a755a1667 .marker.cross{stroke:var(--d-line);}#d8d3a755a1667 svg{font-family:Inter Variable;font-size:14px;}#d8d3a755a1667 p{margin:0;}#d8d3a755a1667 defs [id$="-barbEnd"]{fill:var(--d-line);stroke:var(--d-line);}#d8d3a755a1667 g.stateGroup text{fill:var(--d-border);stroke:none;font-size:10px;}#d8d3a755a1667 g.stateGroup text{fill:var(--d-text);stroke:none;font-size:10px;}#d8d3a755a1667 g.stateGroup .state-title{font-weight:bolder;fill:var(--d-text);}#d8d3a755a1667 g.stateGroup rect{fill:var(--d-fill);stroke:var(--d-border);}#d8d3a755a1667 g.stateGroup line{stroke:var(--d-line);stroke-width:1;}#d8d3a755a1667 .transition{stroke:var(--d-line);stroke-width:1;fill:none;}#d8d3a755a1667 .stateGroup .composit{fill:#f4f4f4;border-bottom:1px;}#d8d3a755a1667 .stateGroup .alt-composit{fill:#e0e0e0;border-bottom:1px;}#d8d3a755a1667 .state-note{stroke:var(--d-border);fill:var(--d-fill-2);}#d8d3a755a1667 .state-note text{fill:var(--d-text);stroke:none;font-size:10px;}#d8d3a755a1667 .stateLabel .box{stroke:none;stroke-width:0;fill:var(--d-fill);opacity:0.5;}#d8d3a755a1667 .edgeLabel .label rect{fill:var(--d-fill);opacity:0.5;}#d8d3a755a1667 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d8d3a755a1667 .edgeLabel p{background-color:var(--d-fill-3);}#d8d3a755a1667 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d8d3a755a1667 .edgeLabel .label text{fill:var(--d-text);}#d8d3a755a1667 .label div .edgeLabel{color:var(--d-text);}#d8d3a755a1667 .stateLabel text{fill:var(--d-text);font-size:10px;font-weight:bold;}#d8d3a755a1667 .node circle.state-start{fill:var(--d-line);stroke:var(--d-line);}#d8d3a755a1667 .node .fork-join{fill:var(--d-line);stroke:var(--d-line);}#d8d3a755a1667 .node circle.state-end{fill:var(--d-border);stroke:#f4f4f4;stroke-width:1.5;}#d8d3a755a1667 .end-state-inner{fill:#f4f4f4;stroke-width:1.5;}#d8d3a755a1667 .node rect{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d8d3a755a1667 .node polygon{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d8d3a755a1667 [id$="-barbEnd"]{fill:var(--d-line);}#d8d3a755a1667 .statediagram-cluster rect{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d8d3a755a1667 .cluster-label,#d8d3a755a1667 .nodeLabel{color:var(--d-text);}#d8d3a755a1667 .statediagram-cluster rect.outer{rx:5px;ry:5px;}#d8d3a755a1667 .statediagram-state .divider{stroke:var(--d-border);}#d8d3a755a1667 .statediagram-state .title-state{rx:5px;ry:5px;}#d8d3a755a1667 .statediagram-cluster.statediagram-cluster .inner{fill:#f4f4f4;}#d8d3a755a1667 .statediagram-cluster.statediagram-cluster-alt .inner{fill:var(--d-fill-3);}#d8d3a755a1667 .statediagram-cluster .inner{rx:0;ry:0;}#d8d3a755a1667 .statediagram-state rect.basic{rx:5px;ry:5px;}#d8d3a755a1667 .statediagram-state rect.divider{stroke-dasharray:10,10;fill:var(--d-fill-3);}#d8d3a755a1667 .note-edge{stroke-dasharray:5;}#d8d3a755a1667 .statediagram-note rect{fill:var(--d-fill-2);stroke:var(--d-border);stroke-width:1px;rx:0;ry:0;}#d8d3a755a1667 .statediagram-note rect{fill:var(--d-fill-2);stroke:var(--d-border);stroke-width:1px;rx:0;ry:0;}#d8d3a755a1667 .statediagram-note text{fill:var(--d-text);}#d8d3a755a1667 .statediagram-note .nodeLabel{color:var(--d-text);}#d8d3a755a1667 .statediagram .edgeLabel{color:red;}#d8d3a755a1667 [id$="-dependencyStart"],#d8d3a755a1667 [id$="-dependencyEnd"]{fill:var(--d-line);stroke:var(--d-line);stroke-width:1;}#d8d3a755a1667 .statediagramTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d8d3a755a1667 [data-look="neo"].statediagram-cluster rect{fill:var(--d-fill);stroke:url(#d8d3a755a1667-gradient);stroke-width:1;}#d8d3a755a1667 [data-look="neo"].statediagram-cluster rect.outer{rx:5px;ry:5px;filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d8d3a755a1667 .node .neo-node{stroke:var(--d-border);}#d8d3a755a1667 [data-look="neo"].node rect,#d8d3a755a1667 [data-look="neo"].cluster rect,#d8d3a755a1667 [data-look="neo"].node polygon{stroke:url(#d8d3a755a1667-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d8d3a755a1667 [data-look="neo"].swimlane.cluster rect{filter:none;}#d8d3a755a1667 [data-look="neo"].node path{stroke:url(#d8d3a755a1667-gradient);stroke-width:1px;}#d8d3a755a1667 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d8d3a755a1667 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d8d3a755a1667 [data-look="neo"].node circle{stroke:url(#d8d3a755a1667-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d8d3a755a1667 [data-look="neo"].node circle .state-start{fill:#000000;}#d8d3a755a1667 [data-look="neo"].icon-shape .icon{fill:url(#d8d3a755a1667-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d8d3a755a1667 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d8d3a755a1667-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d8d3a755a1667 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><defs><marker id="d8d3a755a1667_stateDiagram-barbEnd" refX="19" refY="7" markerWidth="20" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M 19,7 L9,13 L14,7 L9,1 Z"></path></marker></defs><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M110.027,22L110.027,26.167C110.027,30.333,110.027,38.667,110.027,47C110.027,55.333,110.027,63.667,110.027,67.833L110.027,72" id="d8d3a755a1667-edge0" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge0" data-points="W3sieCI6MTEwLjAyNzM0Mzc1LCJ5IjoyMn0seyJ4IjoxMTAuMDI3MzQzNzUsInkiOjQ3fSx7IngiOjExMC4wMjczNDM3NSwieSI6NzJ9XQ==" data-look="classic" marker-end="url(#d8d3a755a1667_stateDiagram-barbEnd)"></path><path d="M81.171,109L71.942,114.917C62.713,120.833,44.255,132.667,37.749,144.5C31.243,156.333,36.689,168.167,39.412,174.083L42.134,180" id="d8d3a755a1667-edge1" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge1" data-points="W3sieCI6ODEuMTcwNjA5MDg1NjQ4MTUsInkiOjEwOX0seyJ4IjoyNS43OTY4NzUsInkiOjE0NC41fSx7IngiOjQyLjEzNDQ3NjI3MzE0ODE1LCJ5IjoxODB9XQ==" data-look="classic" marker-end="url(#d8d3a755a1667_stateDiagram-barbEnd)"></path><path d="M62.404,180L66.163,174.083C69.923,168.167,77.442,156.333,83.948,144.5C90.454,132.667,95.947,120.833,98.693,114.917L101.44,109" id="d8d3a755a1667-edge2" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge2" data-points="W3sieCI6NjIuNDAzNjQ1ODMzMzMzMzM2LCJ5IjoxODB9LHsieCI6ODQuOTYwOTM3NSwieSI6MTQ0LjV9LHsieCI6MTAxLjQzOTc3ODY0NTgzMzMzLCJ5IjoxMDl9XQ==" data-look="classic" marker-end="url(#d8d3a755a1667_stateDiagram-barbEnd)"></path><path d="M118.615,109L121.361,114.917C124.108,120.833,129.601,132.667,136.107,144.5C142.613,156.333,150.132,168.167,153.891,174.083L157.651,180" id="d8d3a755a1667-edge3" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge3" data-points="W3sieCI6MTE4LjYxNDkwODg1NDE2NjY3LCJ5IjoxMDl9LHsieCI6MTM1LjA5Mzc1LCJ5IjoxNDQuNX0seyJ4IjoxNTcuNjUxMDQxNjY2NjY2NjYsInkiOjE4MH1d" data-look="classic" marker-end="url(#d8d3a755a1667_stateDiagram-barbEnd)"></path><path d="M178.915,180L181.955,174.083C184.996,168.167,191.078,156.333,184.572,144.5C178.066,132.667,158.972,120.833,149.425,114.917L139.878,109" id="d8d3a755a1667-edge4" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge4" data-points="W3sieCI6MTc4LjkxNDUzMjY5Njc1OTI3LCJ5IjoxODB9LHsieCI6MTk3LjE2MDE1NjI1LCJ5IjoxNDQuNX0seyJ4IjoxMzkuODc4Mzk5ODg0MjU5MjcsInkiOjEwOX1d" data-look="classic" marker-end="url(#d8d3a755a1667_stateDiagram-barbEnd)"></path><path d="M169.406,217L169.406,222.917C169.406,228.833,169.406,240.667,169.406,252.499C169.406,264.331,169.406,276.162,169.406,282.078L169.406,287.993" id="d8d3a755a1667-edge5" class="edge-thickness-normal edge-pattern-solid transition" style="fill:none;;;fill:none" data-edge="true" data-et="edge" data-id="edge5" data-points="W3sieCI6MTY5LjQwNjI1LCJ5IjoyMTd9LHsieCI6MTY5LjQwNjI1LCJ5IjoyNTIuNX0seyJ4IjoxNjkuNDA2MjUsInkiOjI4Ny45OTMzNTMzNjY4NTE4fV0=" data-look="classic" marker-end="url(#d8d3a755a1667_stateDiagram-barbEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="edge0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(25.796875, 144.5)"><g class="label" data-id="edge1" transform="translate(-17.796875, -10.5)"><foreignObject width="35.59375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>i, a, o</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(84.9609375, 144.5)"><g class="label" data-id="edge2" transform="translate(-11.90625, -10.5)"><foreignObject width="23.8125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>Esc</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(135.09375, 144.5)"><g class="label" data-id="edge3" transform="translate(-18.2265625, -10.5)"><foreignObject width="36.453125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>colon</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(197.16015625, 144.5)"><g class="label" data-id="edge4" transform="translate(-17.28125, -10.5)"><foreignObject width="34.5625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>Enter</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(169.40625, 252.5)"><g class="label" data-id="edge5" transform="translate(-28.9765625, -10.5)"><foreignObject width="57.953125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>wq, or q!</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d8d3a755a1667-state-root_start-0" data-look="classic" transform="translate(110.02734375, 15)"><circle class="state-start" r="7" width="14" height="14"></circle></g><g class="node  statediagram-state" id="d8d3a755a1667-state-Normal-4" data-look="classic" transform="translate(110.02734375, 90.5)"><rect class="basic label-container" style="" rx="5" ry="5" x="-31.9765625" y="-18.5" width="63.953125" height="37"></rect><g class="label" style="" transform="translate(-23.9765625, -10.5)"><rect></rect><foreignObject width="47.953125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Normal</p></span></div></foreignObject></g></g><g class="node  statediagram-state" id="d8d3a755a1667-state-Insert-2" data-look="classic" transform="translate(50.6484375, 198.5)"><rect class="basic label-container" style="" rx="5" ry="5" x="-26.828125" y="-18.5" width="53.65625" height="37"></rect><g class="label" style="" transform="translate(-18.828125, -10.5)"><rect></rect><foreignObject width="37.65625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Insert</p></span></div></foreignObject></g></g><g class="node  statediagram-state" id="d8d3a755a1667-state-Command-5" data-look="classic" transform="translate(169.40625, 198.5)"><rect class="basic label-container" style="" rx="5" ry="5" x="-41.9296875" y="-18.5" width="83.859375" height="37"></rect><g class="label" style="" transform="translate(-33.9296875, -10.5)"><rect></rect><foreignObject width="67.859375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Command</p></span></div></foreignObject></g></g><g class="node default" id="d8d3a755a1667-state-root_end-5" data-look="classic" transform="translate(169.40625, 295)"><g class="outer-path"><path d="M7 0 C7 0.40517908122283747, 6.964012880168563 0.816513743121899, 6.893654271085456 1.2155372436685123 C6.823295662002349 1.6145607442151257, 6.716427752933756 2.013397210557766, 6.5778483455013586 2.394141003279681 C6.439268938068961 2.7748847960015954, 6.26476736710249 3.149104622578984, 6.062177826491071 3.4999999999999996 C5.859588285879653 3.8508953774210153, 5.622755194947063 4.189128084166967, 5.362311101832846 4.499513267805774 C5.10186700871863 4.809898451444582, 4.809898451444583 5.10186700871863, 4.499513267805775 5.362311101832846 C4.189128084166968 5.622755194947063, 3.8508953774210166 5.859588285879652, 3.500000000000001 6.06217782649107 C3.149104622578985 6.264767367102489, 2.7748847960015963 6.439268938068961, 2.3941410032796817 6.5778483455013586 C2.013397210557767 6.716427752933756, 1.6145607442151264 6.823295662002349, 1.2155372436685128 6.893654271085456 C0.8165137431218992 6.964012880168563, 0.4051790812228379 7, 4.286263797015736e-16 7 C-0.405179081222837 7, -0.8165137431218985 6.964012880168563, -1.2155372436685121 6.893654271085456 C-1.6145607442151257 6.823295662002349, -2.0133972105577667 6.716427752933756, -2.394141003279681 6.5778483455013586 C-2.774884796001595 6.439268938068961, -3.149104622578983 6.26476736710249, -3.4999999999999982 6.062177826491071 C-3.8508953774210135 5.859588285879653, -4.189128084166966 5.6227551949470636, -4.499513267805773 5.362311101832848 C-4.809898451444581 5.101867008718632, -5.101867008718628 4.809898451444586, -5.3623111018328435 4.499513267805779 C-5.622755194947059 4.189128084166971, -5.859588285879649 3.8508953774210206, -6.062177826491068 3.5000000000000053 C-6.264767367102486 3.14910462257899, -6.439268938068958 2.774884796001602, -6.577848345501356 2.394141003279688 C-6.716427752933754 2.0133972105577738, -6.823295662002347 1.614560744215134, -6.893654271085454 1.215537243668521 C-6.9640128801685615 0.816513743121908, -6.999999999999999 0.4051790812228472, -7 1.0183126166254463e-14 C-7.000000000000001 -0.40517908122282686, -6.964012880168565 -0.8165137431218878, -6.893654271085459 -1.215537243668501 C-6.823295662002352 -1.6145607442151142, -6.716427752933759 -2.0133972105577542, -6.577848345501363 -2.394141003279669 C-6.439268938068967 -2.7748847960015834, -6.264767367102496 -3.149104622578972, -6.062177826491078 -3.4999999999999876 C-5.859588285879661 -3.8508953774210033, -5.6227551949470715 -4.1891280841669545, -5.362311101832856 -4.499513267805763 C-5.10186700871864 -4.809898451444571, -4.809898451444594 -5.10186700871862, -4.499513267805787 -5.362311101832836 C-4.189128084166979 -5.622755194947053, -3.850895377421028 -5.859588285879643, -3.5000000000000133 -6.062177826491062 C-3.1491046225789985 -6.264767367102482, -2.774884796001611 -6.439268938068954, -2.3941410032796973 -6.577848345501353 C-2.0133972105577835 -6.716427752933752, -1.6145607442151435 -6.823295662002345, -1.2155372436685306 -6.893654271085453 C-0.8165137431219176 -6.9640128801685615, -0.40517908122285695 -6.999999999999999, -1.9937625952807352e-14 -7 C0.4051790812228171 -7.000000000000001, 0.8165137431218781 -6.964012880168565, 1.2155372436684913 -6.89365427108546 C1.6145607442151044 -6.823295662002354, 2.013397210557745 -6.716427752933763, 2.3941410032796595 -6.5778483455013665 C2.774884796001574 -6.43926893806897, 3.149104622578963 -6.2647673671025, 3.499999999999979 -6.062177826491083 C3.8508953774209953 -5.859588285879665, 4.189128084166947 -5.622755194947077, 4.499513267805756 -5.362311101832862 C4.809898451444564 -5.1018670087186475, 5.101867008718613 -4.809898451444602, 5.362311101832829 -4.499513267805796 C5.622755194947046 -4.189128084166989, 5.859588285879637 -3.8508953774210393, 6.062177826491056 -3.500000000000025 C6.2647673671024755 -3.1491046225790105, 6.439268938068949 -2.774884796001623, 6.577848345501348 -2.3941410032797092 C6.716427752933747 -2.0133972105577955, 6.823295662002342 -1.6145607442151562, 6.893654271085451 -1.2155372436685434 C6.96401288016856 -0.8165137431219307, 6.982275711847575 -0.2025895406114567, 7 -3.2800750208310675e-14 C7.017724288152425 0.2025895406113911, 7.017724288152424 -0.2025895406114242, 7 0" stroke="none" stroke-width="0" fill="var(--d-fill)" style=""></path><path d="M7 0 C7 0.40517908122283747, 6.964012880168563 0.816513743121899, 6.893654271085456 1.2155372436685123 C6.823295662002349 1.6145607442151257, 6.716427752933756 2.013397210557766, 6.5778483455013586 2.394141003279681 C6.439268938068961 2.7748847960015954, 6.26476736710249 3.149104622578984, 6.062177826491071 3.4999999999999996 C5.859588285879653 3.8508953774210153, 5.622755194947063 4.189128084166967, 5.362311101832846 4.499513267805774 C5.10186700871863 4.809898451444582, 4.809898451444583 5.10186700871863, 4.499513267805775 5.362311101832846 C4.189128084166968 5.622755194947063, 3.8508953774210166 5.859588285879652, 3.500000000000001 6.06217782649107 C3.149104622578985 6.264767367102489, 2.7748847960015963 6.439268938068961, 2.3941410032796817 6.5778483455013586 C2.013397210557767 6.716427752933756, 1.6145607442151264 6.823295662002349, 1.2155372436685128 6.893654271085456 C0.8165137431218992 6.964012880168563, 0.4051790812228379 7, 4.286263797015736e-16 7 C-0.405179081222837 7, -0.8165137431218985 6.964012880168563, -1.2155372436685121 6.893654271085456 C-1.6145607442151257 6.823295662002349, -2.0133972105577667 6.716427752933756, -2.394141003279681 6.5778483455013586 C-2.774884796001595 6.439268938068961, -3.149104622578983 6.26476736710249, -3.4999999999999982 6.062177826491071 C-3.8508953774210135 5.859588285879653, -4.189128084166966 5.6227551949470636, -4.499513267805773 5.362311101832848 C-4.809898451444581 5.101867008718632, -5.101867008718628 4.809898451444586, -5.3623111018328435 4.499513267805779 C-5.622755194947059 4.189128084166971, -5.859588285879649 3.8508953774210206, -6.062177826491068 3.5000000000000053 C-6.264767367102486 3.14910462257899, -6.439268938068958 2.774884796001602, -6.577848345501356 2.394141003279688 C-6.716427752933754 2.0133972105577738, -6.823295662002347 1.614560744215134, -6.893654271085454 1.215537243668521 C-6.9640128801685615 0.816513743121908, -6.999999999999999 0.4051790812228472, -7 1.0183126166254463e-14 C-7.000000000000001 -0.40517908122282686, -6.964012880168565 -0.8165137431218878, -6.893654271085459 -1.215537243668501 C-6.823295662002352 -1.6145607442151142, -6.716427752933759 -2.0133972105577542, -6.577848345501363 -2.394141003279669 C-6.439268938068967 -2.7748847960015834, -6.264767367102496 -3.149104622578972, -6.062177826491078 -3.4999999999999876 C-5.859588285879661 -3.8508953774210033, -5.6227551949470715 -4.1891280841669545, -5.362311101832856 -4.499513267805763 C-5.10186700871864 -4.809898451444571, -4.809898451444594 -5.10186700871862, -4.499513267805787 -5.362311101832836 C-4.189128084166979 -5.622755194947053, -3.850895377421028 -5.859588285879643, -3.5000000000000133 -6.062177826491062 C-3.1491046225789985 -6.264767367102482, -2.774884796001611 -6.439268938068954, -2.3941410032796973 -6.577848345501353 C-2.0133972105577835 -6.716427752933752, -1.6145607442151435 -6.823295662002345, -1.2155372436685306 -6.893654271085453 C-0.8165137431219176 -6.9640128801685615, -0.40517908122285695 -6.999999999999999, -1.9937625952807352e-14 -7 C0.4051790812228171 -7.000000000000001, 0.8165137431218781 -6.964012880168565, 1.2155372436684913 -6.89365427108546 C1.6145607442151044 -6.823295662002354, 2.013397210557745 -6.716427752933763, 2.3941410032796595 -6.5778483455013665 C2.774884796001574 -6.43926893806897, 3.149104622578963 -6.2647673671025, 3.499999999999979 -6.062177826491083 C3.8508953774209953 -5.859588285879665, 4.189128084166947 -5.622755194947077, 4.499513267805756 -5.362311101832862 C4.809898451444564 -5.1018670087186475, 5.101867008718613 -4.809898451444602, 5.362311101832829 -4.499513267805796 C5.622755194947046 -4.189128084166989, 5.859588285879637 -3.8508953774210393, 6.062177826491056 -3.500000000000025 C6.2647673671024755 -3.1491046225790105, 6.439268938068949 -2.774884796001623, 6.577848345501348 -2.3941410032797092 C6.716427752933747 -2.0133972105577955, 6.823295662002342 -1.6145607442151562, 6.893654271085451 -1.2155372436685434 C6.96401288016856 -0.8165137431219307, 6.982275711847575 -0.2025895406114567, 7 -3.2800750208310675e-14 C7.017724288152425 0.2025895406113911, 7.017724288152424 -0.2025895406114242, 7 0" stroke="var(--d-line)" stroke-width="2" fill="none" stroke-dasharray="0 0" style=""></path><g><path d="M2.5 0 C2.5 0.14470681472244193, 2.487147457203058 0.29161205111496386, 2.46201938253052 0.4341204441673258 C2.436891307857982 0.5766288372196877, 2.3987241974763416 0.7190704323420595, 2.3492315519647713 0.8550503583141718 C2.299738906453201 0.991030284286284, 2.2374169168223177 1.124680222349637, 2.165063509461097 1.2499999999999998 C2.092710102099876 1.3753197776503625, 2.0081268553382365 1.496117172916774, 1.915111107797445 1.6069690242163481 C1.8220953602566536 1.7178208755159223, 1.7178208755159226 1.8220953602566536, 1.6069690242163484 1.915111107797445 C1.4961171729167742 2.0081268553382365, 1.375319777650363 2.0927101020998755, 1.2500000000000002 2.1650635094610964 C1.1246802223496375 2.2374169168223172, 0.9910302842862845 2.2997389064532, 0.8550503583141721 2.349231551964771 C0.7190704323420597 2.3987241974763416, 0.576628837219688 2.436891307857982, 0.43412044416732604 2.46201938253052 C0.291612051114964 2.487147457203058, 0.14470681472244212 2.5, 1.5308084989341916e-16 2.5 C-0.1447068147224418 2.5, -0.2916120511149638 2.487147457203058, -0.43412044416732576 2.46201938253052 C-0.5766288372196877 2.436891307857982, -0.7190704323420595 2.3987241974763416, -0.8550503583141718 2.3492315519647713 C-0.991030284286284 2.299738906453201, -1.124680222349637 2.2374169168223177, -1.2499999999999996 2.165063509461097 C-1.375319777650362 2.092710102099876, -1.4961171729167733 2.008126855338237, -1.6069690242163475 1.9151111077974459 C-1.7178208755159217 1.8220953602566548, -1.822095360256653 1.7178208755159234, -1.9151111077974443 1.6069690242163495 C-2.0081268553382357 1.4961171729167755, -2.0927101020998746 1.3753197776503645, -2.1650635094610955 1.250000000000002 C-2.2374169168223164 1.1246802223496395, -2.2997389064531992 0.9910302842862865, -2.34923155196477 0.8550503583141743 C-2.3987241974763407 0.7190704323420621, -2.436891307857981 0.5766288372196907, -2.4620193825305194 0.434120444167329 C-2.487147457203058 0.29161205111496724, -2.5 0.14470681472244545, -2.5 3.636830773662308e-15 C-2.5 -0.14470681472243818, -2.4871474572030587 -0.2916120511149599, -2.4620193825305208 -0.4341204441673218 C-2.436891307857983 -0.5766288372196837, -2.398724197476343 -0.7190704323420553, -2.3492315519647726 -0.8550503583141675 C-2.2997389064532023 -0.9910302842862798, -2.23741691682232 -1.1246802223496328, -2.165063509461099 -1.2499999999999956 C-2.092710102099878 -1.3753197776503583, -2.00812685533824 -1.4961171729167695, -1.9151111077974488 -1.606969024216344 C-1.8220953602566576 -1.7178208755159183, -1.7178208755159263 -1.82209536025665, -1.6069690242163523 -1.9151111077974416 C-1.4961171729167784 -2.0081268553382334, -1.3753197776503672 -2.0927101020998724, -1.2500000000000047 -2.1650635094610937 C-1.1246802223496422 -2.237416916822315, -0.9910302842862897 -2.299738906453198, -0.8550503583141776 -2.3492315519647686 C-0.7190704323420656 -2.3987241974763394, -0.5766288372196942 -2.4368913078579806, -0.43412044416733236 -2.462019382530519 C-0.29161205111497057 -2.4871474572030574, -0.1447068147224489 -2.4999999999999996, -7.120580697431198e-15 -2.5 C0.14470681472243463 -2.5000000000000004, 0.29161205111495647 -2.487147457203059, 0.4341204441673183 -2.4620193825305217 C0.5766288372196802 -2.436891307857984, 0.7190704323420518 -2.3987241974763442, 0.8550503583141642 -2.349231551964774 C0.9910302842862766 -2.2997389064532037, 1.1246802223496295 -2.2374169168223212, 1.2499999999999925 -2.165063509461101 C1.3753197776503554 -2.0927101020998804, 1.4961171729167668 -2.008126855338242, 1.6069690242163412 -1.915111107797451 C1.7178208755159157 -1.82209536025666, 1.8220953602566472 -1.7178208755159294, 1.915111107797439 -1.6069690242163557 C2.0081268553382308 -1.496117172916782, 2.09271010209987 -1.3753197776503712, 2.1650635094610915 -1.2500000000000089 C2.237416916822313 -1.1246802223496466, 2.299738906453196 -0.9910302842862939, 2.3492315519647673 -0.855050358314182 C2.3987241974763385 -0.71907043234207, 2.4368913078579792 -0.5766288372196986, 2.462019382530518 -0.4341204441673369 C2.487147457203057 -0.29161205111497523, 2.4936698970884197 -0.07235340736123454, 2.5 -1.1714553645825241e-14 C2.5063301029115803 0.07235340736121111, 2.50633010291158 -0.07235340736122292, 2.5 0" stroke="none" stroke-width="0" fill="var(--d-border)" style=""></path><path d="M2.5 0 C2.5 0.14470681472244193, 2.487147457203058 0.29161205111496386, 2.46201938253052 0.4341204441673258 C2.436891307857982 0.5766288372196877, 2.3987241974763416 0.7190704323420595, 2.3492315519647713 0.8550503583141718 C2.299738906453201 0.991030284286284, 2.2374169168223177 1.124680222349637, 2.165063509461097 1.2499999999999998 C2.092710102099876 1.3753197776503625, 2.0081268553382365 1.496117172916774, 1.915111107797445 1.6069690242163481 C1.8220953602566536 1.7178208755159223, 1.7178208755159226 1.8220953602566536, 1.6069690242163484 1.915111107797445 C1.4961171729167742 2.0081268553382365, 1.375319777650363 2.0927101020998755, 1.2500000000000002 2.1650635094610964 C1.1246802223496375 2.2374169168223172, 0.9910302842862845 2.2997389064532, 0.8550503583141721 2.349231551964771 C0.7190704323420597 2.3987241974763416, 0.576628837219688 2.436891307857982, 0.43412044416732604 2.46201938253052 C0.291612051114964 2.487147457203058, 0.14470681472244212 2.5, 1.5308084989341916e-16 2.5 C-0.1447068147224418 2.5, -0.2916120511149638 2.487147457203058, -0.43412044416732576 2.46201938253052 C-0.5766288372196877 2.436891307857982, -0.7190704323420595 2.3987241974763416, -0.8550503583141718 2.3492315519647713 C-0.991030284286284 2.299738906453201, -1.124680222349637 2.2374169168223177, -1.2499999999999996 2.165063509461097 C-1.375319777650362 2.092710102099876, -1.4961171729167733 2.008126855338237, -1.6069690242163475 1.9151111077974459 C-1.7178208755159217 1.8220953602566548, -1.822095360256653 1.7178208755159234, -1.9151111077974443 1.6069690242163495 C-2.0081268553382357 1.4961171729167755, -2.0927101020998746 1.3753197776503645, -2.1650635094610955 1.250000000000002 C-2.2374169168223164 1.1246802223496395, -2.2997389064531992 0.9910302842862865, -2.34923155196477 0.8550503583141743 C-2.3987241974763407 0.7190704323420621, -2.436891307857981 0.5766288372196907, -2.4620193825305194 0.434120444167329 C-2.487147457203058 0.29161205111496724, -2.5 0.14470681472244545, -2.5 3.636830773662308e-15 C-2.5 -0.14470681472243818, -2.4871474572030587 -0.2916120511149599, -2.4620193825305208 -0.4341204441673218 C-2.436891307857983 -0.5766288372196837, -2.398724197476343 -0.7190704323420553, -2.3492315519647726 -0.8550503583141675 C-2.2997389064532023 -0.9910302842862798, -2.23741691682232 -1.1246802223496328, -2.165063509461099 -1.2499999999999956 C-2.092710102099878 -1.3753197776503583, -2.00812685533824 -1.4961171729167695, -1.9151111077974488 -1.606969024216344 C-1.8220953602566576 -1.7178208755159183, -1.7178208755159263 -1.82209536025665, -1.6069690242163523 -1.9151111077974416 C-1.4961171729167784 -2.0081268553382334, -1.3753197776503672 -2.0927101020998724, -1.2500000000000047 -2.1650635094610937 C-1.1246802223496422 -2.237416916822315, -0.9910302842862897 -2.299738906453198, -0.8550503583141776 -2.3492315519647686 C-0.7190704323420656 -2.3987241974763394, -0.5766288372196942 -2.4368913078579806, -0.43412044416733236 -2.462019382530519 C-0.29161205111497057 -2.4871474572030574, -0.1447068147224489 -2.4999999999999996, -7.120580697431198e-15 -2.5 C0.14470681472243463 -2.5000000000000004, 0.29161205111495647 -2.487147457203059, 0.4341204441673183 -2.4620193825305217 C0.5766288372196802 -2.436891307857984, 0.7190704323420518 -2.3987241974763442, 0.8550503583141642 -2.349231551964774 C0.9910302842862766 -2.2997389064532037, 1.1246802223496295 -2.2374169168223212, 1.2499999999999925 -2.165063509461101 C1.3753197776503554 -2.0927101020998804, 1.4961171729167668 -2.008126855338242, 1.6069690242163412 -1.915111107797451 C1.7178208755159157 -1.82209536025666, 1.8220953602566472 -1.7178208755159294, 1.915111107797439 -1.6069690242163557 C2.0081268553382308 -1.496117172916782, 2.09271010209987 -1.3753197776503712, 2.1650635094610915 -1.2500000000000089 C2.237416916822313 -1.1246802223496466, 2.299738906453196 -0.9910302842862939, 2.3492315519647673 -0.855050358314182 C2.3987241974763385 -0.71907043234207, 2.4368913078579792 -0.5766288372196986, 2.462019382530518 -0.4341204441673369 C2.487147457203057 -0.29161205111497523, 2.4936698970884197 -0.07235340736123454, 2.5 -1.1714553645825241e-14 C2.5063301029115803 0.07235340736121111, 2.50633010291158 -0.07235340736122292, 2.5 0" stroke="var(--d-border)" stroke-width="2" fill="none" stroke-dasharray="0 0" style=""></path></g></g></g></g></g></g><defs><filter id="d8d3a755a1667-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d8d3a755a1667-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d8d3a755a1667-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

| Keys | Action | Keys | Action |
|---|---|---|---|
| `i` / `Esc` | Insert / back to normal | `dd`, `yy`, `p` | Cut, copy, paste a line |
| `:w` `:q` `:wq` | Save, quit, both | `u`, `Ctrl+r` | Undo, redo |
| `:q!` | Quit without saving | `/word`, `n` | Search, next |
| `gg`, `G`, `:42` | Top, end, line 42 | `:%s/old/new/g` | Replace everywhere |
| `:set number` | Line numbers | `:set paste` | Paste without extra indentation |

`nano` is easier: `Ctrl+O` saves, `Ctrl+X` exits.

> **At work:** You open a config in `vim` on production and press some keys by accident.
> 
> **Do:** `Esc`, `:q!` and start again. Nothing was saved.
> 
> **Not this:** `:wq` "to get out". You just saved random characters into a live config.

**Say:** "I know enough vi to edit safely, because it exists on almost every server. But permanent changes should go through Git and automation, not hand edits."

**Real-life example:** knowing how to change a tyre: rarely needed, but nobody else is on the road at 2 a.m.

## 3.4 Help: man, --help, info, tldr

| Command | When your team needs it |
|---|---|
| `man rsync` | Full manual; `/` searches, `q` quits |
| `man 5 crontab` | Section 5: file format, not the command |
| `rsync --help \| less` | Quick list of options |
| `help cd` | Shell built-ins have no separate program |
| `apropos partition` | You know the task, not the command |
| `whatis tar` | One line |

Sections: 1 commands, 2 system calls, 5 file formats, 8 admin commands.

> **At work:** An old script has `tar -xzvf - -C /srv --strip-components=1` and you must change it.
> 
> **Do:** look up each option in `man tar` and try it on a copy.
> 
> **Not this:** paste commands from the internet or an AI into production without knowing each flag.

**Say:** "I do not memorise every option. I know what the tool can do and confirm flags with `man` or `--help`, then test on something harmless."

**Real-life example:** a pharmacist checks the leaflet, even for a familiar medicine.

## 3.5 Other editors, and writing a file without an editor

| Editor | Where | Remember |
|---|---|---|
| `nano` | Terminal | `Ctrl+O` save, `Ctrl+X` exit, `Ctrl+W` search, `Ctrl+K` cut a line |
| `vim` | Terminal, nearly everywhere | Modes. `vimtutor` is a 30-minute lesson |
| `emacs` | Terminal and window | No modes. `Ctrl+X Ctrl+S` save, `Ctrl+X Ctrl+C` exit, `Ctrl+S` search, `Ctrl+G` cancel |
| GNOME Text Editor (older: `gedit`), Kate | Desktop | Like Notepad |
| VS Code with Remote-SSH | Your laptop, files on the server | Comfortable for a development server |

More vim, from the freeCodeCamp video: `w` next word, `0` and `$` start and end of line, `x` delete a character, `dw` delete a word, `:!wc -l %` run a command on this file, `:w newname` save as.

**Without an editor** (scripts, containers where no editor is installed):

```console
$ echo "line one" > notes.txt
$ echo "line two" >> notes.txt
$ cat > app.env <<'EOF'
> PORT=3000
> LOG_LEVEL=info
> EOF
$ cat notes.txt app.env
line one
line two
PORT=3000
LOG_LEVEL=info
```

If you type into plain `cat > file`, finish with **`Ctrl+D`** on an empty line.

**Correction (Video):** The Kunal Kushwaha video ends `cat > file` with `Ctrl+C`. That kills `cat`, and the line you were typing is lost, as the video itself shows. `Ctrl+D` means "end of input" and keeps everything.

**Which editor opens** for `crontab -e` or `git commit`? The one in the variable `EDITOR`: `export EDITOR=vim` in `~/.bashrc`.

> **At work:** You must see and change a setting in a running container, but `vi` and `nano` are missing.
> 
> **Do:** read it with `cat`. For a quick test copy it out and in with `docker cp`. The permanent change goes into the image or a mounted config.
> 
> **Not this:** install an editor in the production container and edit there. The next deployment removes your change, and nobody knows it existed.

> **At work:** Ravi edited a config in a word processor and now the service fails on a strange character.
> 
> **Do:** `cat -A file` shows curly quotes and hidden characters. Retype them in a real text editor.
> 
> **Not this:** edit configuration in Word or a chat window. They change quotes and dashes.

**Say:** "I use vim on servers and VS Code locally. In scripts I write files with a here-document. I avoid editing production files by hand; the change goes through Git, so it can be reviewed and rolled back."

**Real-life example:** a pocket knife, a kitchen knife and a food processor all cut. You choose by where you are standing.

## 3.6 Patches and three-way comparison: patch, diff3, cmp

:::tip[In simple words]
A **patch** is only the difference between two versions. You send ten lines, not the whole file.
:::

```console
$ printf 'port=80\nworkers=2\nlog=info\n' > base.conf
$ sed 's/80/8080/' base.conf > asha.conf
$ sed 's/info/debug/' base.conf > ravi.conf
$ diff3 -m asha.conf base.conf ravi.conf
port=8080
workers=2
log=debug
$ diff -u base.conf asha.conf > port.patch
$ patch base.conf < port.patch
patching file base.conf
$ head -n 1 base.conf
port=8080
$ patch -R base.conf < port.patch
patching file base.conf
$ head -n 1 base.conf
port=80
```

| Command | When your team needs it |
|---|---|
| `diff3 -m mine base yours` | Two people changed the same file: merge both. The original is in the **middle** |
| `diff -Naur old/ new/ > fix.patch` | Patch for a whole folder |
| `patch -p1 --dry-run < fix.patch` | Test first. `-p1` drops the first folder of each path |
| `patch -R` | Take the patch back |
| `cmp a.bin b.bin` | Are two **binary** files the same? Shows the first different byte |

Git does all of this for you: `git merge` is a three-way merge, `git diff` writes patches, `git apply` uses them.

> **At work:** A supplier sends `fix.patch` for a tool you run, and the official release comes next month.
> 
> **Do:** read the patch, `patch -p1 --dry-run`, apply it on staging, test, and note it so that you remove it after the next release.
> 
> **Not this:** apply it directly on production, or change the lines by hand and forget one.

**Say:** "A patch holds only the changed lines with some context. A three-way merge compares both versions with their common original, so it can combine changes and marks a conflict only where both sides changed the same lines. Git works like this."

**Real-life example:** the teacher returns a list of corrections, not a newly written essay.

## 3.7 Test yourself

1. Watch a log that rotates at midnight? — `tail -F`.
2. Leave vim without saving? — `Esc`, `:q!`.
3. Read `app.log.2.gz`? — `zless app.log.2.gz`.
4. Where is the crontab file format documented? — `man 5 crontab`.
5. Two servers behave differently. First check? — `diff` their configs.
6. End input after `cat > file`? — `Ctrl+D`.
7. Test a patch without changing anything? — `patch --dry-run`.

*Sources: freeCodeCamp ch. 8, 11, 13 · TrainWithShubham 1:05-1:38 · Kunal Kushwaha 0:33-0:57 · **PDF:** wc, head, tail*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
