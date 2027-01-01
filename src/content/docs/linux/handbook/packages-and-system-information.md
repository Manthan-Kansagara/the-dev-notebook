---
title: "Packages and System Information"
description: "An app store for the terminal: it downloads, checks signatures, installs dependencies and can remove everything again."
head: [{"tag":"title","content":"Packages and System Information | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"10. Packages and System Information","order":10}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

## 10.1 Package managers

:::tip[In simple words]
An app store for the terminal: it downloads, checks signatures, installs dependencies and can remove everything again.
:::

| Task | Debian, Ubuntu | RHEL, Rocky, Fedora |
|---|---|---|
| Refresh the list | `apt update` | automatic (`dnf makecache`) |
| Upgrade | `apt upgrade` | `dnf upgrade` |
| Install / remove | `apt install nginx` / `apt remove nginx` | `dnf install nginx` / `dnf remove nginx` |
| Remove with config | `apt purge nginx` | — |
| Search / details | `apt search x` / `apt show x` | `dnf search x` / `dnf info x` |
| Installed list | `dpkg -l` | `rpm -qa` |
| Which package owns this file? | `dpkg -S /usr/sbin/nginx` | `rpm -qf /usr/sbin/nginx` |
| Files of a package | `dpkg -L nginx` | `rpm -ql nginx` |
| Undo | install the old version | `dnf history undo ID` |

Low level tools (`dpkg`, `rpm`) install one file without solving dependencies. For a local file use `apt install ./tool.deb`. `yum` on current Red Hat systems is `dnf` under the old name. Others: `pacman` (Arch), `apk` (Alpine), `zypper` (SUSE), `emerge` from Portage (Gentoo).

**Trap:** `apt update` changes only the **list**. `apt upgrade` changes the **software**.

> **At work:** `apt install docker.io` says `Unable to locate package` on a new server.
> 
> **Do:** `sudo apt update` first; the list is empty or old.
> 
> **Not this:** download a `.deb` from a random website.

> **At work:** A security notice says: patch OpenSSL today.
> 
> **Do:** upgrade staging first (`sudo apt install --only-upgrade openssl libssl3t64`), test, then roll through production one server at a time, and restart the services that still use the old library (`needrestart`).
> 
> **Not this:** `apt upgrade -y` on all servers at 5 p.m. on Friday.

> **At work:** An automatic upgrade moved the database to a new version and the app broke.
> 
> **Do:** pin what matters: `sudo apt-mark hold postgresql-18`, and plan that upgrade.

**Say:** "apt and dnf resolve dependencies and verify signatures; dpkg and rpm work on single packages. In production I pin important versions, patch in stages and rebuild images instead of changing servers by hand."

**Real-life example:** ordering a cupboard with all screws included, versus receiving only the doors.

## 10.2 Which system is this: uname, os-release, uptime, hostnamectl

| Command | When your team needs it |
|---|---|
| `cat /etc/os-release` | Distribution and version for a support ticket |
| `uname -r` / `uname -m` | Kernel; architecture (`x86_64`, `aarch64`) |
| `hostnamectl` | Name, OS, virtual machine or not |
| `uptime` | How long up, load |
| `lscpu`, `nproc` | CPU model, number of cores |
| `lsblk` | Disks |
| `timedatectl` | Time, time zone, clock in sync? |
| `date -u +%FT%TZ` | A clean UTC timestamp |

```console
$ date -u -d @0 +%FT%TZ
1970-01-01T00:00:00Z
```

> **At work:** A program fails with `cannot execute binary file: Exec format error`.
> 
> **Do:** `uname -m` says `aarch64` (an ARM server such as AWS Graviton) and `file tool` says `x86-64`. Download the ARM build.
> 
> **Not this:** `chmod 777`. It is not a permission problem.

> **At work:** Logins by token fail on one server only.
> 
> **Do:** `timedatectl`. If the clock is wrong by minutes, tokens and TLS certificates look invalid. Repair time sync (`chrony` or `systemd-timesyncd`).

**Say:** "On an unknown server I run os-release, uname, uptime, `free -h`, `df -h` and `systemctl --failed`. In one minute I know the version, the size and whether something is already broken."

**Real-life example:** a doctor checks age, pulse and temperature before asking questions.

## 10.3 Memory: free, vmstat

| Command | Shows |
|---|---|
| `free -h` | Total, used, **available**, swap |
| `vmstat 1 5` | Every second, 5 times: run queue `r`, swap `si`/`so`, `wa` |
| `cat /proc/meminfo` | All details |

The first line of `vmstat` is the average since boot. Read from the second line.

> **At work:** The site gets slow every afternoon.
> 
> **Do:** look at history first (`sar -r`, Grafana), then at `vmstat 1` while it is slow. If `si` and `so` are active, memory is too small or something leaks.
> 
> **Not this:** order a bigger server before you know which resource is short.

**Say:** "Low 'free' memory is normal, because Linux caches files. I look at available memory and at swap activity over time."

**Real-life example:** an empty desk is wasted space; papers you can clear away quickly are no problem.

## 10.4 Disk space: df and du

| Command | Answers |
|---|---|
| `df -hT` | How full is each **filesystem**, and its type |
| `df -i` | How many **inodes** are left |
| `du -sh /var/*  2>/dev/null \| sort -h` | Which **folder** is big |
| `du -xh --max-depth=1 / \| sort -h` | The same, staying on one disk |

```console
$ mkdir -p big small && head -c 3000000 /dev/zero > big/f && echo x > small/f
$ du -s big small | sort -rn | head -n 1 | cut -f2
big
```

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 10.4 Disk space: df and du" style="--w:599px"><svg id="dd836b4363480" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 599.46875px;" viewBox="0 0 599.46875 475" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dd836b4363480{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dd836b4363480 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dd836b4363480 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dd836b4363480 .error-icon{fill:var(--d-fill-3);}#dd836b4363480 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dd836b4363480 .edge-thickness-normal{stroke-width:1px;}#dd836b4363480 .edge-thickness-thick{stroke-width:3.5px;}#dd836b4363480 .edge-pattern-solid{stroke-dasharray:0;}#dd836b4363480 .edge-thickness-invisible{stroke-width:0;fill:none;}#dd836b4363480 .edge-pattern-dashed{stroke-dasharray:3;}#dd836b4363480 .edge-pattern-dotted{stroke-dasharray:2;}#dd836b4363480 .marker{fill:var(--d-line);stroke:var(--d-line);}#dd836b4363480 .marker.cross{stroke:var(--d-line);}#dd836b4363480 svg{font-family:Inter Variable;font-size:14px;}#dd836b4363480 p{margin:0;}#dd836b4363480 .label{font-family:Inter Variable;color:var(--d-text);}#dd836b4363480 .cluster-label text{fill:var(--d-text);}#dd836b4363480 .cluster-label span{color:var(--d-text);}#dd836b4363480 .cluster-label span p{background-color:transparent;}#dd836b4363480 .label text,#dd836b4363480 span{fill:var(--d-text);color:var(--d-text);}#dd836b4363480 .node rect,#dd836b4363480 .node circle,#dd836b4363480 .node ellipse,#dd836b4363480 .node polygon,#dd836b4363480 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dd836b4363480 .rough-node .label text,#dd836b4363480 .node .label text,#dd836b4363480 .image-shape .label,#dd836b4363480 .icon-shape .label{text-anchor:middle;}#dd836b4363480 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dd836b4363480 .rough-node .label,#dd836b4363480 .node .label,#dd836b4363480 .image-shape .label,#dd836b4363480 .icon-shape .label{text-align:center;}#dd836b4363480 .node.clickable{cursor:pointer;}#dd836b4363480 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dd836b4363480 .arrowheadPath{fill:#0b0b0b;}#dd836b4363480 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dd836b4363480 .flowchart-link{stroke:var(--d-line);fill:none;}#dd836b4363480 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dd836b4363480 .edgeLabel p{background-color:var(--d-fill-3);}#dd836b4363480 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd836b4363480 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dd836b4363480 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dd836b4363480 .cluster text{fill:var(--d-text);}#dd836b4363480 .cluster span{color:var(--d-text);}#dd836b4363480 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dd836b4363480 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dd836b4363480 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dd836b4363480 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dd836b4363480 rect.text{fill:none;stroke-width:0;}#dd836b4363480 .icon-shape,#dd836b4363480 .image-shape{background-color:var(--d-fill-3);text-align:center;}#dd836b4363480 .icon-shape p,#dd836b4363480 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dd836b4363480 .icon-shape .label rect,#dd836b4363480 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd836b4363480 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dd836b4363480 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dd836b4363480 .node .neo-node{stroke:var(--d-border);}#dd836b4363480 [data-look="neo"].node rect,#dd836b4363480 [data-look="neo"].cluster rect,#dd836b4363480 [data-look="neo"].node polygon{stroke:url(#dd836b4363480-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd836b4363480 [data-look="neo"].swimlane.cluster rect{filter:none;}#dd836b4363480 [data-look="neo"].node path{stroke:url(#dd836b4363480-gradient);stroke-width:1px;}#dd836b4363480 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd836b4363480 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dd836b4363480 [data-look="neo"].node circle{stroke:url(#dd836b4363480-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd836b4363480 [data-look="neo"].node circle .state-start{fill:#000000;}#dd836b4363480 [data-look="neo"].icon-shape .icon{fill:url(#dd836b4363480-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd836b4363480 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dd836b4363480-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd836b4363480 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dd836b4363480_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd836b4363480_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd836b4363480_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dd836b4363480_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dd836b4363480_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd836b4363480_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd836b4363480_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd836b4363480_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd836b4363480_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd836b4363480_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd836b4363480_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dd836b4363480_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M362.656,59L362.656,63.167C362.656,67.333,362.656,75.667,362.656,83.333C362.656,91,362.656,98,362.656,101.5L362.656,105" id="dd836b4363480-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MzYyLjY1NjI1LCJ5Ijo1OX0seyJ4IjozNjIuNjU2MjUsInkiOjg0fSx7IngiOjM2Mi42NTYyNSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#dd836b4363480_flowchart-v2-pointEnd)"></path><path d="M316.445,156.139L302.436,162.699C288.427,169.26,260.409,182.38,246.4,195.94C232.391,209.5,232.391,223.5,232.391,230.5L232.391,237.5" id="dd836b4363480-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MzE2LjQ0NTMxMjUsInkiOjE1Ni4xMzkzNzg2NzMzODM3fSx7IngiOjIzMi4zOTA2MjUsInkiOjE5NS41fSx7IngiOjIzMi4zOTA2MjUsInkiOjI0MS41fV0=" data-look="classic" marker-end="url(#dd836b4363480_flowchart-v2-pointEnd)"></path><path d="M408.867,156.139L422.876,162.699C436.885,169.26,464.904,182.38,478.913,194.19C492.922,206,492.922,216.5,492.922,221.75L492.922,227" id="dd836b4363480-L_B_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_D_0" data-points="W3sieCI6NDA4Ljg2NzE4NzUsInkiOjE1Ni4xMzkzNzg2NzMzODM3fSx7IngiOjQ5Mi45MjE4NzUsInkiOjE5NS41fSx7IngiOjQ5Mi45MjE4NzUsInkiOjIzMX1d" data-look="classic" marker-end="url(#dd836b4363480_flowchart-v2-pointEnd)"></path><path d="M176.954,313.5L165.147,321.167C153.341,328.833,129.729,344.167,117.923,357.083C106.117,370,106.117,380.5,106.117,385.75L106.117,391" id="dd836b4363480-L_C_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_E_0" data-points="W3sieCI6MTc2Ljk1MzUwNjA5NzU2MSwieSI6MzEzLjV9LHsieCI6MTA2LjExNzE4NzUsInkiOjM1OS41fSx7IngiOjEwNi4xMTcxODc1LCJ5IjozOTV9XQ==" data-look="classic" marker-end="url(#dd836b4363480_flowchart-v2-pointEnd)"></path><path d="M287.828,313.5L299.634,321.167C311.44,328.833,335.052,344.167,346.858,357.083C358.664,370,358.664,380.5,358.664,385.75L358.664,391" id="dd836b4363480-L_C_F_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_F_0" data-points="W3sieCI6Mjg3LjgyNzc0MzkwMjQzOSwieSI6MzEzLjV9LHsieCI6MzU4LjY2NDA2MjUsInkiOjM1OS41fSx7IngiOjM1OC42NjQwNjI1LCJ5IjozOTV9XQ==" data-look="classic" marker-end="url(#dd836b4363480_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(232.390625, 195.5)"><g class="label" data-id="L_B_C_0" transform="translate(-36.7265625, -10.5)"><foreignObject width="73.453125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>100% used</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(492.921875, 195.5)"><g class="label" data-id="L_B_D_0" transform="translate(-42.6640625, -10.5)"><foreignObject width="85.328125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>space is free</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(106.1171875, 359.5)"><g class="label" data-id="L_C_E_0" transform="translate(-87.3125, -10.5)"><foreignObject width="174.625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>du is much smaller than df</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(358.6640625, 359.5)"><g class="label" data-id="L_C_F_0" transform="translate(-52.640625, -10.5)"><foreignObject width="105.28125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>big folder found</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dd836b4363480-flowchart-A-0" data-look="classic" transform="translate(362.65625, 33.5)"><rect class="basic label-container" style="" x="-108.1015625" y="-25.5" width="216.203125" height="51"></rect><g class="label" style="" transform="translate(-78.1015625, -10.5)"><rect></rect><foreignObject width="156.203125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>No space left on device</p></span></div></foreignObject></g></g><g class="node default" id="dd836b4363480-flowchart-B-1" data-look="classic" transform="translate(362.65625, 134.5)"><rect class="basic label-container" style="" x="-46.2109375" y="-25.5" width="92.421875" height="51"></rect><g class="label" style="" transform="translate(-16.2109375, -10.5)"><rect></rect><foreignObject width="32.421875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>df -h</p></span></div></foreignObject></g></g><g class="node default" id="dd836b4363480-flowchart-C-3" data-look="classic" transform="translate(232.390625, 277.5)"><rect class="basic label-container" style="" x="-111.984375" y="-36" width="223.96875" height="72"></rect><g class="label" style="" transform="translate(-81.984375, -21)"><rect></rect><foreignObject width="163.96875" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>du -xh --max-depth=1<br>go down into the biggest</p></span></div></foreignObject></g></g><g class="node default" id="dd836b4363480-flowchart-D-5" data-look="classic" transform="translate(492.921875, 277.5)"><rect class="basic label-container" style="" x="-98.546875" y="-46.5" width="197.09375" height="93"></rect><g class="label" style="" transform="translate(-68.546875, -31.5)"><rect></rect><foreignObject width="137.09375" height="63"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>df -i<br>inodes 100%?<br>millions of small files</p></span></div></foreignObject></g></g><g class="node default" id="dd836b4363480-flowchart-E-7" data-look="classic" transform="translate(106.1171875, 431)"><rect class="basic label-container" style="" x="-98.1171875" y="-36" width="196.234375" height="72"></rect><g class="label" style="" transform="translate(-68.1171875, -21)"><rect></rect><foreignObject width="136.234375" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>lsof +L1<br>deleted but open file</p></span></div></foreignObject></g></g><g class="node default" id="dd836b4363480-flowchart-F-9" data-look="classic" transform="translate(358.6640625, 431)"><rect class="basic label-container" style="" x="-104.4296875" y="-36" width="208.859375" height="72"></rect><g class="label" style="" transform="translate(-74.4296875, -21)"><rect></rect><foreignObject width="148.859375" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Rotate, move or delete<br>then fix the cause</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dd836b4363480-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dd836b4363480-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dd836b4363480-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

> **At work:** You deleted a 30 GB log, but `df` still says 100%.
> 
> **Do:** `sudo lsof +L1` shows that the app keeps the deleted file open. Restart or reload the app and the space returns. Next time, empty it: `truncate -s 0 app.log`.
> 
> **Not this:** delete more files at random.

**Say:** "df reads the filesystem, du adds up the files it can see. They differ when a deleted file is still open. If df shows free space but writes fail, I check inodes with `df -i`."

**Real-life example:** df is the hotel's register, du is counting guests in the corridors. A guest who "left" but still holds the room key keeps the room occupied.

## 10.5 Hardware and open files: lsblk, lsof, dmesg

| Command | When your team needs it |
|---|---|
| `sudo lsof -i :8080` | "Port already in use": by whom? |
| `sudo lsof /mnt/backup`, `fuser -vm /mnt/backup` | Cannot unmount: who is using it? |
| `sudo dmesg -T \| tail` | New disk found? I/O errors? |
| `lspci`, `lsusb` | Physical servers |

> **At work:** The app does not start: `EADDRINUSE :8080`.
> 
> **Do:** `sudo ss -ltnp 'sport = :8080'`, find the PID, see what it is, then stop it properly (often an old copy of the app).
> 
> **Not this:** change the app's port and forget Nginx, the firewall and monitoring.

**Say:** "In Linux sockets and devices are handled like files, so `lsof` answers both 'who holds this file' and 'who holds this port'."

**Real-life example:** the library card shows who has the book right now.

## 10.6 Time: UTC, time zones and NTP

:::tip[In simple words]
Linux counts seconds in **UTC**. The time zone only changes how the time is shown. **NTP** (Network Time Protocol) keeps the clock correct with time servers on the internet.
:::

| Command | When your team needs it |
|---|---|
| `timedatectl` | Time zone, "System clock synchronized: yes"? |
| `sudo timedatectl set-timezone Asia/Kolkata` | Change the display zone |
| `sudo timedatectl set-ntp true` | Switch synchronisation on |
| `chronyc tracking`, `chronyc sources` | Details when `chrony` is used |
| `date -d @1767225600`, `date +%s` | Unix time to a date; now as Unix time |
| `TZ=Asia/Kolkata date` | Another zone for one command |

```console
$ TZ=Asia/Kolkata date -d @0 +%H:%M
05:30
$ date -u -d 'TZ="Asia/Kolkata" 2026-01-01 09:00' +%H:%M
03:30
```

> **At work:** The report should run at 09:00 in India, but arrives at 14:30.
> 
> **Do:** the server runs on UTC, and 09:00 UTC is 14:30 IST. Schedule `30 3 * * *`, or use a systemd timer with `OnCalendar=*-*-* 09:00 Asia/Kolkata`.
> 
> **Not this:** change the time zone of one server. Its logs would no longer line up with the others.

> **At work:** You compare logs of three servers, and the events seem to happen before their cause.
> 
> **Do:** check `timedatectl` on all three. Without synchronised clocks, a timeline is worthless.
> 
> **Not this:** correct the times in your head.

**Say:** "All servers run on UTC and synchronise with NTP, usually chrony or systemd-timesyncd. People see local time in the application. Wrong clocks break TLS, tokens, clusters and every incident timeline."

**Real-life example:** an airline plans in one world time and prints local time on your ticket.

## 10.7 Drivers: kernel modules and udev

:::tip[In simple words]
Most drivers are **modules**: pieces of the kernel that load only when needed. **udev** notices new hardware, loads the module and creates the file in `/dev`.
:::

| Command | When your team needs it |
|---|---|
| `lsmod` | Which modules are loaded? |
| `modinfo nvme` | What is this module, which version? |
| `sudo modprobe br_netfilter` | Load now, with what it depends on |
| `/etc/modules-load.d/k8s.conf` | Load at every boot, one name per line |
| `/etc/modprobe.d/block.conf`: `blacklist nouveau` | Do not load automatically |
| `sudo dmesg -T \| tail`, `udevadm monitor` | What happens when I plug it in? |

> **At work:** Installing Kubernetes stops with an error about `br_netfilter`.
> 
> **Do:** `sudo modprobe br_netfilter`, and write the name into `/etc/modules-load.d/k8s.conf`.
> 
> **Not this:** only `modprobe`. It works until the first reboot, and then the node is broken.

> **At work:** After a kernel update a server has no network card.
> 
> **Do:** boot the previous kernel from the GRUB menu, then install the driver for the new kernel (`dkms status` shows drivers that were not rebuilt).
> 
> **Not this:** replace the network card.

**Say:** "Modules extend the kernel without a reboot. modprobe loads one with its dependencies; for a permanent setting I use modules-load.d. udev reacts to hardware events and creates device nodes with stable names."

**Real-life example:** a workshop takes a special tool out of the cupboard only when a customer needs it.

## 10.8 How packages depend on each other, and zypper

| Level | Debian family | Red Hat family | SUSE |
|---|---|---|---|
| Low: one file, no dependencies | `dpkg -i x.deb` | `rpm -ivh x.rpm` | `rpm` |
| High: repositories, dependencies | `apt` | `dnf` | `zypper` |
| Graphical | App Center, Synaptic | GNOME Software | YaST |

| Question | apt / dpkg | dnf / rpm | zypper |
|---|---|---|---|
| Search | `apt search x` | `dnf search x` | `zypper search x` |
| Install, remove | `apt install`, `apt remove` | `dnf install`, `dnf remove` | `zypper install`, `zypper remove` |
| What does it need? | `apt depends x` | `dnf repoquery --requires x` | `zypper info --requires x` |
| Who needs it? | `apt rdepends --installed x` | `rpm -q --whatrequires x` | same `rpm` command |
| Try without doing | `apt -s remove x` | `rpm -e --test x` | `zypper --dry-run remove x` |
| Not needed any more | `apt autoremove` | `dnf autoremove` | `zypper packages --unneeded` |
| Repositories | `/etc/apt/sources.list.d/` | `/etc/yum.repos.d/` | `zypper repos` |

A package ending in `-dev` or `-devel` holds the headers that you need only for **compiling** against a library.

> **At work:** You remove an unused library, and apt wants to remove 40 other packages, including Nginx.
> 
> **Do:** read the list, answer **no**, and look with `apt rdepends --installed` who needs it.
> 
> **Not this:** `apt remove -y` in a habit, or `dpkg --force-depends`. Both can leave a broken server.

> **At work:** A tool is only in the vendor's own repository.
> 
> **Do:** add the repository with its **own signing key** (`signed-by=` in the source entry), and pin the version.
> 
> **Not this:** `curl https://... | sudo bash` without reading the script. You give root rights to a web page.

**Say:** "dpkg and rpm install a single file and stop when a dependency is missing; apt, dnf and zypper resolve dependencies from signed repositories. Before I remove something I simulate it and check the reverse dependencies."

**Real-life example:** you take one brick out of a wall only after checking what rests on it.

## 10.9 Everyday programs on a Linux desktop

Useful when your work laptop runs Linux. On servers you will rarely meet them.

| Need | Programs |
|---|---|
| Browser, e-mail | Firefox, Chromium; Thunderbird, Evolution; in the terminal `mutt` |
| Office | LibreOffice: Writer, Calc, Impress, Draw. Opens Microsoft files, complex ones not perfectly |
| Development | `gcc`, `clang`, `gdb`, `make`, VS Code, Eclipse. On Ubuntu: `apt install build-essential` |
| Audio, video | VLC, Audacity, `ffmpeg`, Blender |
| Pictures | GIMP, Inkscape, ImageMagick (`magick`, older `convert`) |
| Files, chat | Files (Nautilus), FileZilla, Pidgin, HexChat |
| Settings that GNOME hides | GNOME Tweaks, Extensions |
| Printing | CUPS: `lpstat -p`, `lp file.pdf`, `cancel JOB`; web page `http://localhost:631` |

Deleted in the file manager is not gone: it is in `~/.local/share/Trash`. Deleted with `rm` **is** gone.

> **At work:** The shop must create small preview pictures for 5,000 products.
> 
> **Do:** a command-line tool in a script: ImageMagick (`magick in.jpg -resize 400x out.jpg`) in a loop, tested on ten files first.
> 
> **Not this:** open GIMP 5,000 times.

> **At work:** A developer's laptop reports a full disk although "everything was deleted".
> 
> **Do:** `du -sh ~/.local/share/Trash ~/.cache`, then empty the trash.
> 
> **Not this:** reinstall.

**Say:** "I can work on a Linux desktop: Firefox, LibreOffice, VS Code, GIMP. More important for servers: many of these tasks have a command-line tool such as ffmpeg or ImageMagick, and that can be automated."

**Real-life example:** a sewing machine at home and a machine in a factory: same job, but only one runs without you.

## 10.10 Test yourself

1. `apt update` or `apt upgrade`: which one installs? — `upgrade`.
2. `df` full, `du` small? — A deleted file is still open: `lsof +L1`.
3. Space free, but "No space left on device"? — No inodes: `df -i`.
4. Exec format error? — Wrong CPU architecture.
5. Which column of `free` matters? — `available`.
6. Load a driver at every boot? — `/etc/modules-load.d/`.
7. Which time zone for servers? — UTC.

*Sources: TrainWithShubham 0:35, 1:47, 2:17-2:25 · freeCodeCamp ch. 3, 5, 6, 7 · Kunal Kushwaha 0:51-0:54, 1:35-1:43*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
