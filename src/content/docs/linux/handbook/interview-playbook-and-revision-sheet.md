---
title: "Interview Playbook and Revision Sheet"
description: "Interview Playbook and Revision Sheet: a chapter of the Linux handbook."
head: [{"tag":"title","content":"Interview Playbook and Revision Sheet | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"16. Interview Playbook and Revision Sheet","order":16}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

## 16.1 How to answer any Linux question

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 16.1 How to answer any Linux question" style="--w:656px"><svg id="dd11bb380bdff" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 655.859375px;" viewBox="0 0 655.859375 88" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dd11bb380bdff{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dd11bb380bdff .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dd11bb380bdff .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dd11bb380bdff .error-icon{fill:var(--d-fill-3);}#dd11bb380bdff .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dd11bb380bdff .edge-thickness-normal{stroke-width:1px;}#dd11bb380bdff .edge-thickness-thick{stroke-width:3.5px;}#dd11bb380bdff .edge-pattern-solid{stroke-dasharray:0;}#dd11bb380bdff .edge-thickness-invisible{stroke-width:0;fill:none;}#dd11bb380bdff .edge-pattern-dashed{stroke-dasharray:3;}#dd11bb380bdff .edge-pattern-dotted{stroke-dasharray:2;}#dd11bb380bdff .marker{fill:var(--d-line);stroke:var(--d-line);}#dd11bb380bdff .marker.cross{stroke:var(--d-line);}#dd11bb380bdff svg{font-family:Inter Variable;font-size:14px;}#dd11bb380bdff p{margin:0;}#dd11bb380bdff .label{font-family:Inter Variable;color:var(--d-text);}#dd11bb380bdff .cluster-label text{fill:var(--d-text);}#dd11bb380bdff .cluster-label span{color:var(--d-text);}#dd11bb380bdff .cluster-label span p{background-color:transparent;}#dd11bb380bdff .label text,#dd11bb380bdff span{fill:var(--d-text);color:var(--d-text);}#dd11bb380bdff .node rect,#dd11bb380bdff .node circle,#dd11bb380bdff .node ellipse,#dd11bb380bdff .node polygon,#dd11bb380bdff .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dd11bb380bdff .rough-node .label text,#dd11bb380bdff .node .label text,#dd11bb380bdff .image-shape .label,#dd11bb380bdff .icon-shape .label{text-anchor:middle;}#dd11bb380bdff .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dd11bb380bdff .rough-node .label,#dd11bb380bdff .node .label,#dd11bb380bdff .image-shape .label,#dd11bb380bdff .icon-shape .label{text-align:center;}#dd11bb380bdff .node.clickable{cursor:pointer;}#dd11bb380bdff .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dd11bb380bdff .arrowheadPath{fill:#0b0b0b;}#dd11bb380bdff .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dd11bb380bdff .flowchart-link{stroke:var(--d-line);fill:none;}#dd11bb380bdff .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dd11bb380bdff .edgeLabel p{background-color:var(--d-fill-3);}#dd11bb380bdff .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd11bb380bdff .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dd11bb380bdff .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dd11bb380bdff .cluster text{fill:var(--d-text);}#dd11bb380bdff .cluster span{color:var(--d-text);}#dd11bb380bdff .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dd11bb380bdff .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dd11bb380bdff div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dd11bb380bdff .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dd11bb380bdff rect.text{fill:none;stroke-width:0;}#dd11bb380bdff .icon-shape,#dd11bb380bdff .image-shape{background-color:var(--d-fill-3);text-align:center;}#dd11bb380bdff .icon-shape p,#dd11bb380bdff .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dd11bb380bdff .icon-shape .label rect,#dd11bb380bdff .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dd11bb380bdff .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dd11bb380bdff .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dd11bb380bdff .node .neo-node{stroke:var(--d-border);}#dd11bb380bdff [data-look="neo"].node rect,#dd11bb380bdff [data-look="neo"].cluster rect,#dd11bb380bdff [data-look="neo"].node polygon{stroke:url(#dd11bb380bdff-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd11bb380bdff [data-look="neo"].swimlane.cluster rect{filter:none;}#dd11bb380bdff [data-look="neo"].node path{stroke:url(#dd11bb380bdff-gradient);stroke-width:1px;}#dd11bb380bdff [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd11bb380bdff [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dd11bb380bdff [data-look="neo"].node circle{stroke:url(#dd11bb380bdff-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd11bb380bdff [data-look="neo"].node circle .state-start{fill:#000000;}#dd11bb380bdff [data-look="neo"].icon-shape .icon{fill:url(#dd11bb380bdff-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd11bb380bdff [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dd11bb380bdff-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dd11bb380bdff :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dd11bb380bdff_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd11bb380bdff_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dd11bb380bdff_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dd11bb380bdff_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dd11bb380bdff_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd11bb380bdff_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd11bb380bdff_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd11bb380bdff_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dd11bb380bdff_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd11bb380bdff_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dd11bb380bdff_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dd11bb380bdff_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M119.984,44L124.151,44C128.318,44,136.651,44,144.318,44C151.984,44,158.984,44,162.484,44L165.984,44" id="dd11bb380bdff-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTE5Ljk4NDM3NSwieSI6NDR9LHsieCI6MTQ0Ljk4NDM3NSwieSI6NDR9LHsieCI6MTY5Ljk4NDM3NSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#dd11bb380bdff_flowchart-v2-pointEnd)"></path><path d="M311.609,44L315.776,44C319.943,44,328.276,44,335.943,44C343.609,44,350.609,44,354.109,44L357.609,44" id="dd11bb380bdff-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MzExLjYwOTM3NSwieSI6NDR9LHsieCI6MzM2LjYwOTM3NSwieSI6NDR9LHsieCI6MzYxLjYwOTM3NSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#dd11bb380bdff_flowchart-v2-pointEnd)"></path><path d="M479.344,44L483.51,44C487.677,44,496.01,44,503.677,44C511.344,44,518.344,44,521.844,44L525.344,44" id="dd11bb380bdff-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6NDc5LjM0Mzc1LCJ5Ijo0NH0seyJ4Ijo1MDQuMzQzNzUsInkiOjQ0fSx7IngiOjUyOS4zNDM3NSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#dd11bb380bdff_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dd11bb380bdff-flowchart-A-0" data-look="classic" transform="translate(63.9921875, 44)"><rect class="basic label-container" style="" x="-55.9921875" y="-36" width="111.984375" height="72"></rect><g class="label" style="" transform="translate(-25.9921875, -21)"><rect></rect><foreignObject width="51.984375" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Say it<br>one line</p></span></div></foreignObject></g></g><g class="node default" id="dd11bb380bdff-flowchart-B-1" data-look="classic" transform="translate(240.796875, 44)"><rect class="basic label-container" style="" x="-70.8125" y="-36" width="141.625" height="72"></rect><g class="label" style="" transform="translate(-40.8125, -21)"><rect></rect><foreignObject width="81.625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Command<br>with the flag</p></span></div></foreignObject></g></g><g class="node default" id="dd11bb380bdff-flowchart-C-2" data-look="classic" transform="translate(420.4765625, 44)"><rect class="basic label-container" style="" x="-58.8671875" y="-36" width="117.734375" height="72"></rect><g class="label" style="" transform="translate(-28.8671875, -21)"><rect></rect><foreignObject width="57.734375" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Situation<br>at work</p></span></div></foreignObject></g></g><g class="node default" id="dd11bb380bdff-flowchart-D-3" data-look="classic" transform="translate(588.6015625, 44)"><rect class="basic label-container" style="" x="-59.2578125" y="-36" width="118.515625" height="72"></rect><g class="label" style="" transform="translate(-29.2578125, -21)"><rect></rect><foreignObject width="58.515625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Trap<br>or safety</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dd11bb380bdff-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dd11bb380bdff-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dd11bb380bdff-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

### Sample: "How do you find what fills the disk?"

- One line: "First which filesystem, then which folder."
- Command: "`df -h`, then `du -xh --max-depth=1 / | sort -h`."
- Situation: "Often it is `/var/log` without rotation."
- Trap: "If du is smaller than df, a deleted file is still open: `lsof +L1`."

**If you do not know a flag:** "I would check it in `man`; the idea is ..." That is a good answer.

**If you have no work experience:** say "in my practice VM I ..." The ShopKart stories in these notes are invented examples. Do not present them as your own.

## 16.2 Scenario questions

| Question | Strong answer outline |
|---|---|
| Website is down | DNS, port, HTTP code, Nginx, app, database, resources; roll back if a release caused it |
| Disk is 100% full | `df -h`, `df -i`, `du`, `lsof +L1`; rotate; alert |
| High load, low CPU | Tasks in state D: disk or NFS; `vmstat`, `iostat` |
| Cannot SSH | Timeout: network. Refused: service. Permission denied: key, user, modes |
| Works by hand, not in cron | PATH, environment, working directory, log both streams |
| App killed at night | `journalctl -k`: OOM; leak or limit |
| Give one person read access to one file | Group first; ACL for an exception |
| New joiner / leaver | Own account and key / expire account, kill sessions, check cron |
| Port already in use | `ss -ltnp`, find the owner, stop it properly |
| Root disk must grow online | Volume, `growpart`, `resize2fs` or `xfs_growfs`; or `lvextend -r` |
| Run a four-hour job over SSH | `tmux` or `nohup`; permanent ones as a systemd service |
| You ran a wrong command in production | Say it at once, stop, restore, write it down, prevent it |

## 16.3 Differences they like to ask

| Pair | Short answer |
|---|---|
| Hard link / soft link | Same inode / path to a name |
| `>` / `>>` | Replace / append |
| `&&` / `;` | Only after success / always |
| `su` / `sudo` | Become the user / one command, logged |
| `kill` / `kill -9` | Ask / force |
| `restart` / `reload` | Stop and start / read config again |
| `start` / `enable` | Now / at boot |
| `apt update` / `upgrade` | List / software |
| `df` / `du` | Filesystem / files |
| `find` / `locate` | Live / index |
| `scp` / `rsync` | All / only changes |
| `curl` / `wget` | Talk to APIs / download |
| grep / sed / awk | Find / change / columns and totals |
| Cron / systemd service | On a schedule / always running |
| Process / thread | Own memory / shares memory |

## 16.4 Project story template

"We ran **[app]** on **[distribution]** in **[cloud or VM]**. I set up **[users, SSH keys, firewall]**, ran it as a **systemd service** behind **Nginx**, and wrote a script for **[deploy, backup]**. One problem was **[problem]**; I found it with **[command]** and fixed it by **[action]**. Now **[alert, test]** prevents it."

Fill it only with things you really did.

## 16.5 Rapid-fire questions

1. Which signal does `kill` send by default? — SIGTERM, 15.
2. Port of SSH, HTTPS, PostgreSQL? — 22, 443, 5432.
3. File with password hashes? — `/etc/shadow`.
4. 755 in letters? — `rwxr-xr-x`.
5. PID 1? — init, systemd.
6. Exit code 127? — Command not found.
7. Show listening ports? — `ss -ltnp`.
8. Last 50 lines, then follow? — `tail -n 50 -F file`.
9. Cron for every day at 02:30? — `30 2 * * *`.
10. What removes default permissions? — umask.
11. Which files mount at boot? — Those in `/etc/fstab`.
12. How to see hidden files? — `ls -A`.
13. Is a zombie using memory? — No, only a process table entry.
14. Where do service logs go? — The journal: `journalctl -u name`.
15. 502 or 504? — No valid answer from the app; the app was too slow.

## 16.6 Practice project (two weekends)

1. Start a VM, create your own user with a key, disable root and password login.
2. Install Nginx, run a small app as a systemd service under its own user.
3. Put Nginx in front, open only 22, 80 and 443.
4. Write `deploy.sh` with a health check and rollback.
5. Add a backup with rotation in cron. **Restore it once.**
6. Add a disk, put it on LVM and grow it.
7. Break things on purpose: fill the disk, stop the app, use a wrong mode on the key. Write down how you found each problem.

After this you have true stories to tell.

## 16.7 Suggested study order

| Day | Chapters |
|---|---|
| 1 | 1, 2 |
| 2 | 3, 4 |
| 3 | 5, 6 |
| 4 | 7 |
| 5 | 8, 9 |
| 6 | 10, 11 |
| 7 | 12, 13 |
| 8 | 14 |
| 9 | 15, then this sheet and the cheatsheet |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
