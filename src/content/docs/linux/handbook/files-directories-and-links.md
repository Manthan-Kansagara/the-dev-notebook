---
title: "Files, Directories and Links"
description: "One tree, starting at /. No C: or D:. Extra disks appear as folders inside the tree."
head: [{"tag":"title","content":"Files, Directories and Links | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"2. Files, Directories and Links","order":2}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

## 2.1 The directory tree

:::tip[In simple words]
One tree, starting at `/`. No `C:` or `D:`. Extra disks appear as folders inside the tree.
:::

| Directory | Holds | When your team goes there |
|---|---|---|
| `/etc` | Configuration | Change Nginx: `/etc/nginx/nginx.conf` |
| `/var` | Data that grows: logs, databases | Disk alert: look at `/var/log` first |
| `/home`, `/root` | Users' files; root's own home | A colleague's SSH key: `/home/asha/.ssh` |
| `/usr/bin`, `/usr/sbin` | Programs; admin programs | "Which python runs?" |
| `/opt`, `/srv` | Third-party software; data served by this host | Your app: `/srv/shop` |
| `/tmp`, `/var/tmp` | Temporary; `/var/tmp` survives a reboot | Scratch files only |
| `/proc`, `/sys` | Live kernel information, not real files | `cat /proc/meminfo` |
| `/dev` | Devices as files | Disks: `/dev/sda`, `/dev/nvme0n1` |
| `/boot` | Kernel and boot loader | Full `/boot` blocks kernel updates |
| `/mnt`, `/media` | Mount points: manual; removable | Attach a backup disk |

On modern systems `/bin` and `/sbin` are links to `/usr/bin` and `/usr/sbin`.

> **At work:** Ravi's app saves customer invoices in `/tmp`. After a reboot they are gone.
> 
> **Do:** keep data in `/srv/shop` or `/var/lib/shop`, and only throwaway files in `/tmp`.
> 
> **Not this:** treat `/tmp` as storage. Many systems empty it at boot or after some days.

**Say:** "Linux has a single tree from root. Configuration is in `/etc`, variable data and logs in `/var`, programs in `/usr`, home folders in `/home`, and `/proc` shows live kernel data. On an unknown server I look in `/etc` and `/var/log` first."

**Real-life example:** every branch of a bank has the same layout, so a transferred employee finds the cash counter at once.

## 2.2 Where am I and what is here: pwd, cd, ls

```console
$ mkdir -p ~/demo/logs && cd ~/demo
$ pwd
/home/ubuntu/demo
$ touch app.py .env logs/app.log
$ ls
app.py
logs
$ ls -A
.env
app.py
logs
$ cd logs && cd ..
$ pwd
/home/ubuntu/demo
```

| Path | Meaning |
|---|---|
| `/etc/nginx` | Absolute: starts at `/`, works from anywhere |
| `logs/app.log` | Relative: starts where you are |
| `.` `..` `~` `-` | Here, parent, home, previous directory (`cd -`) |

| Command | When your team needs it |
|---|---|
| `ls -lah` | Sizes, owners and hidden files such as `.env` |
| `ls -lt \| head` | "What changed last?" after a deployment |
| `ls -lhS` | Largest file first |
| `ls -ld dir` | Permissions of the directory itself |
| `cd -` | Jump between the config and log folders |

> **At work:** You have two SSH windows open: staging and production. You are about to delete old builds.
> 
> **Do:** run `hostname; pwd; ls` first, then delete.
> 
> **Not this:** trust the window title. Many real outages started with the right command in the wrong window.

**Say:** "In scripts and cron jobs I use absolute paths, because the working directory there is not what you expect. Relative paths are fine when I work by hand."

**Real-life example:** "Flat 12, MG Road, Pune" works from anywhere (absolute). "Second left" depends on where you stand (relative).

## 2.3 Create: mkdir and touch

```console
$ mkdir -p release/{bin,config,logs}
$ ls release
bin
config
logs
$ touch report-{1..3}.txt
$ ls report-*
report-1.txt
report-2.txt
report-3.txt
```

`-p` creates missing parents and does not complain if the folder exists. `touch` creates an empty file or updates the time of an existing one.

**Correction (PDF):** The PDF practises with `mkdir -p /dev/qa/test/devops`. Do not create folders in `/dev`: it belongs to devices, lives in memory and is empty again after a reboot. Practise in your home folder.

> **At work:** A deployment script creates a release folder. The second run fails: `File exists`.
> 
> **Do:** `mkdir -p`. The script can run twice with the same result (**idempotent**).
> 
> **Not this:** plain `mkdir` in automation.

**Say:** "`mkdir -p` makes scripts idempotent. `touch` is handy to create a marker file or test whether I can write to a directory."

**Real-life example:** "make sure the light is on" can be repeated safely; "press the switch" cannot.

## 2.4 Copy, move, rename: cp and mv

```console
$ echo "port=8080" > app.conf
$ cp app.conf app.conf.bak
$ mv app.conf shop.conf
$ ls *.conf*
app.conf.bak
shop.conf
```

| Command | When your team needs it |
|---|---|
| `cp nginx.conf nginx.conf.$(date +%F)` | Before editing any config on a server |
| `cp -a src/ dst/` | Copy a folder and keep owner, permissions, times |
| `cp -i`, `mv -i` | Ask before overwriting |
| `mv -n a b` | Never overwrite |
| `mv app.new app` | Swap a finished file into place in one step |

**Why `mv` is safe for swapping.** In the same filesystem, `mv` only changes a name, so readers see the old file or the new one, never half of it. Between filesystems it is copy and delete.

> **At work:** You must change the Nginx config on a live server.
> 
> **Do:** back up, edit, **test** with `nginx -t`, then `systemctl reload nginx`. If it is wrong, `mv` the backup back.
> 
> **Not this:** edit without a copy and restart. One missing `;` and the site is down with nothing to return to.

**Say:** "`cp` duplicates, `mv` renames or moves. I use `cp -a` to keep ownership and permissions, and write to a temporary file then `mv` it into place, because a rename in one filesystem is atomic."

**Real-life example:** the new menu is printed completely, then swapped on the wall. Customers never see a half-written one.

## 2.5 Delete safely: rm and rmdir

There is no recycle bin.

| Command | When your team needs it |
|---|---|
| `rm -i file` | Interactive, asks each time |
| `rmdir dir` | Delete only if empty, a safe check |
| `rm -r dir` | A folder and everything in it |
| `rm -rf dir` | No questions, no errors. Scripts only, with care |
| `rm -- -file` | Name starts with a dash |

```bash
# Dangerous: if BUILD_DIR is empty this becomes  rm -rf /*
rm -rf $BUILD_DIR/*

# Safe: stops with an error if the variable is empty or not set
rm -rf "${BUILD_DIR:?BUILD_DIR is not set}"/*
```

> **At work:** Disk is 95% full and you want to remove old releases.
> 
> **Do:** run `ls -d /srv/shop/releases/2025-*` first. If the list is right, repeat the line with `rm -r`.
> 
> **Not this:** type `rm -rf` with a wildcard you have not listed. `rm -rf /srv/shop /releases` (one extra space) deletes the app.

**Say:** "Deletion is permanent, so I list with the same pattern first, quote variables and guard empty ones with `${VAR:?}`. If a needed file is gone, the answer is the backup, not a recovery tool."

**Real-life example:** a paper shredder. You check the pile before switching it on, not after.

## 2.6 Wildcards

| Pattern | Matches |
|---|---|
| `*` | Any characters, also none (not hidden files) |
| `?` | Exactly one character |
| `[abc]`, `[0-9]`, `[!0-9]` | One from the set; one not in the set |
| `{jpg,png}` | Brace expansion: creates both words, matching or not |

The **shell** expands the pattern before the command starts. `rm *.log` receives a list of names.

```console
$ touch a1.log a2.log b1.log notes.md
$ ls a?.log
a1.log
a2.log
$ echo [!a]*.log
b1.log
```

> **At work:** `rm *.tmp` fails with `Argument list too long`: the folder has 400,000 files.
> 
> **Do:** `find . -maxdepth 1 -name '*.tmp' -delete`.
> 
> **Not this:** open the folder in a graphical file manager on the server.

**Say:** "Globbing is done by the shell, not by the command. That is why I quote patterns for `find` and `grep`, so they receive the pattern itself."

**Real-life example:** an assistant replaces "all invoices" with the actual pile before handing it to you.

## 2.7 Hard links, soft links and inodes

:::note[Technical definition]
An **inode** stores a file's metadata (owner, permissions, size, where the data is). A file **name** is only an entry pointing to an inode.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 2.7 Hard links, soft links and inodes" style="--w:723px"><svg id="da8e14a850ff5" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 723.296875px;" viewBox="0 0 723.296875 199.5" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#da8e14a850ff5{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#da8e14a850ff5 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#da8e14a850ff5 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#da8e14a850ff5 .error-icon{fill:var(--d-fill-3);}#da8e14a850ff5 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#da8e14a850ff5 .edge-thickness-normal{stroke-width:1px;}#da8e14a850ff5 .edge-thickness-thick{stroke-width:3.5px;}#da8e14a850ff5 .edge-pattern-solid{stroke-dasharray:0;}#da8e14a850ff5 .edge-thickness-invisible{stroke-width:0;fill:none;}#da8e14a850ff5 .edge-pattern-dashed{stroke-dasharray:3;}#da8e14a850ff5 .edge-pattern-dotted{stroke-dasharray:2;}#da8e14a850ff5 .marker{fill:var(--d-line);stroke:var(--d-line);}#da8e14a850ff5 .marker.cross{stroke:var(--d-line);}#da8e14a850ff5 svg{font-family:Inter Variable;font-size:14px;}#da8e14a850ff5 p{margin:0;}#da8e14a850ff5 .label{font-family:Inter Variable;color:var(--d-text);}#da8e14a850ff5 .cluster-label text{fill:var(--d-text);}#da8e14a850ff5 .cluster-label span{color:var(--d-text);}#da8e14a850ff5 .cluster-label span p{background-color:transparent;}#da8e14a850ff5 .label text,#da8e14a850ff5 span{fill:var(--d-text);color:var(--d-text);}#da8e14a850ff5 .node rect,#da8e14a850ff5 .node circle,#da8e14a850ff5 .node ellipse,#da8e14a850ff5 .node polygon,#da8e14a850ff5 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#da8e14a850ff5 .rough-node .label text,#da8e14a850ff5 .node .label text,#da8e14a850ff5 .image-shape .label,#da8e14a850ff5 .icon-shape .label{text-anchor:middle;}#da8e14a850ff5 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#da8e14a850ff5 .rough-node .label,#da8e14a850ff5 .node .label,#da8e14a850ff5 .image-shape .label,#da8e14a850ff5 .icon-shape .label{text-align:center;}#da8e14a850ff5 .node.clickable{cursor:pointer;}#da8e14a850ff5 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#da8e14a850ff5 .arrowheadPath{fill:#0b0b0b;}#da8e14a850ff5 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#da8e14a850ff5 .flowchart-link{stroke:var(--d-line);fill:none;}#da8e14a850ff5 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#da8e14a850ff5 .edgeLabel p{background-color:var(--d-fill-3);}#da8e14a850ff5 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#da8e14a850ff5 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#da8e14a850ff5 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#da8e14a850ff5 .cluster text{fill:var(--d-text);}#da8e14a850ff5 .cluster span{color:var(--d-text);}#da8e14a850ff5 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#da8e14a850ff5 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#da8e14a850ff5 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#da8e14a850ff5 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#da8e14a850ff5 rect.text{fill:none;stroke-width:0;}#da8e14a850ff5 .icon-shape,#da8e14a850ff5 .image-shape{background-color:var(--d-fill-3);text-align:center;}#da8e14a850ff5 .icon-shape p,#da8e14a850ff5 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#da8e14a850ff5 .icon-shape .label rect,#da8e14a850ff5 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#da8e14a850ff5 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#da8e14a850ff5 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#da8e14a850ff5 .node .neo-node{stroke:var(--d-border);}#da8e14a850ff5 [data-look="neo"].node rect,#da8e14a850ff5 [data-look="neo"].cluster rect,#da8e14a850ff5 [data-look="neo"].node polygon{stroke:url(#da8e14a850ff5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#da8e14a850ff5 [data-look="neo"].swimlane.cluster rect{filter:none;}#da8e14a850ff5 [data-look="neo"].node path{stroke:url(#da8e14a850ff5-gradient);stroke-width:1px;}#da8e14a850ff5 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#da8e14a850ff5 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#da8e14a850ff5 [data-look="neo"].node circle{stroke:url(#da8e14a850ff5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#da8e14a850ff5 [data-look="neo"].node circle .state-start{fill:#000000;}#da8e14a850ff5 [data-look="neo"].icon-shape .icon{fill:url(#da8e14a850ff5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#da8e14a850ff5 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#da8e14a850ff5-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#da8e14a850ff5 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="da8e14a850ff5_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="da8e14a850ff5_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="da8e14a850ff5_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="da8e14a850ff5_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="da8e14a850ff5_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="da8e14a850ff5_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="da8e14a850ff5_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="da8e14a850ff5_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="da8e14a850ff5_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="da8e14a850ff5_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="da8e14a850ff5_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="da8e14a850ff5_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M390.266,44L394.432,44C398.599,44,406.932,44,416.373,48.372C425.814,52.744,436.362,61.488,441.636,65.861L446.91,70.233" id="da8e14a850ff5-L_N1_I_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_N1_I_0" data-points="W3sieCI6MzkwLjI2NTYyNSwieSI6NDR9LHsieCI6NDE1LjI2NTYyNSwieSI6NDR9LHsieCI6NDQ5Ljk4OTAwNDIxNjkxMzU0LCJ5Ijo3Mi43ODU1NTIyODc2MjcyfV0=" data-look="classic" marker-end="url(#da8e14a850ff5_flowchart-v2-pointEnd)"></path><path d="M387.805,155.5L392.382,155.5C396.958,155.5,406.112,155.5,415.963,151.128C425.814,146.756,436.362,138.012,441.636,133.639L446.91,129.267" id="da8e14a850ff5-L_N2_I_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_N2_I_0" data-points="W3sieCI6Mzg3LjgwNDY4NzUsInkiOjE1NS41fSx7IngiOjQxNS4yNjU2MjUsInkiOjE1NS41fSx7IngiOjQ0OS45ODkwMDQyMTY5MTM1NCwieSI6MTI2LjcxNDQ0NzcxMjM3Mjh9XQ==" data-look="classic" marker-end="url(#da8e14a850ff5_flowchart-v2-pointEnd)"></path><path d="M524.766,99.75L528.932,99.75C533.099,99.75,541.432,99.75,549.099,99.75C556.766,99.75,563.766,99.75,567.266,99.75L570.766,99.75" id="da8e14a850ff5-L_I_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_I_D_0" data-points="W3sieCI6NTI0Ljc2NTYyNSwieSI6OTkuNzV9LHsieCI6NTQ5Ljc2NTYyNSwieSI6OTkuNzV9LHsieCI6NTc0Ljc2NTYyNSwieSI6OTkuNzV9XQ==" data-look="classic" marker-end="url(#da8e14a850ff5_flowchart-v2-pointEnd)"></path><path d="M119.75,44L132.18,44C144.609,44,169.469,44,193.661,44C217.854,44,241.38,44,253.143,44L264.906,44" id="da8e14a850ff5-L_S_N1_0" class="edge-thickness-normal edge-pattern-dotted edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S_N1_0" data-points="W3sieCI6MTE5Ljc1LCJ5Ijo0NH0seyJ4IjoxOTQuMzI4MTI1LCJ5Ijo0NH0seyJ4IjoyNjguOTA2MjUsInkiOjQ0fV0=" data-look="classic" marker-end="url(#da8e14a850ff5_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_N1_I_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_N2_I_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_I_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(194.328125, 44)"><g class="label" data-id="L_S_N1_0" transform="translate(-49.578125, -10.5)"><foreignObject width="99.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>stores the path</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="da8e14a850ff5-flowchart-N1-0" data-look="classic" transform="translate(329.5859375, 44)"><rect class="basic label-container" style="" x="-60.6796875" y="-25.5" width="121.359375" height="51"></rect><g class="label" style="" transform="translate(-30.6796875, -10.5)"><rect></rect><foreignObject width="61.359375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>report.txt</p></span></div></foreignObject></g></g><g class="node default" id="da8e14a850ff5-flowchart-I-1" data-look="classic" transform="translate(482.515625, 99.75)"><circle class="basic label-container" style="" r="42.25" cx="0" cy="0"></circle><g class="label" style="" transform="translate(-34.75, -10.5)"><rect></rect><foreignObject width="69.5" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>inode 1201</p></span></div></foreignObject></g></g><g class="node default" id="da8e14a850ff5-flowchart-N2-2" data-look="classic" transform="translate(329.5859375, 155.5)"><rect class="basic label-container" style="" x="-58.21875" y="-36" width="116.4375" height="72"></rect><g class="label" style="" transform="translate(-28.21875, -21)"><rect></rect><foreignObject width="56.4375" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>hard.txt<br>hard link</p></span></div></foreignObject></g></g><g class="node default" id="da8e14a850ff5-flowchart-D-5" data-look="classic" transform="translate(645.03125, 99.75)"><rect class="basic label-container" style="" x="-70.265625" y="-25.5" width="140.53125" height="51"></rect><g class="label" style="" transform="translate(-40.265625, -10.5)"><rect></rect><foreignObject width="80.53125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>data on disk</p></span></div></foreignObject></g></g><g class="node default" id="da8e14a850ff5-flowchart-S-6" data-look="classic" transform="translate(63.875, 44)"><rect class="basic label-container" style="" x="-55.875" y="-36" width="111.75" height="72"></rect><g class="label" style="" transform="translate(-25.875, -21)"><rect></rect><foreignObject width="51.75" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>soft.txt<br>soft link</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="da8e14a850ff5-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="da8e14a850ff5-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="da8e14a850ff5-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

```console
$ echo "Q4 numbers" > report.txt
$ ln report.txt hard.txt
$ ln -s report.txt soft.txt
$ stat -c '%h links' report.txt
2 links
$ rm report.txt
$ cat hard.txt
Q4 numbers
$ cat soft.txt || echo "broken link"
...
broken link
```

| | Hard link | Soft (symbolic) link |
|---|---|---|
| Points to | The inode | A path |
| Original deleted | Data still there | Broken (dangling) |
| Across filesystems | No | Yes |
| To directories | No | Yes |
| Command | `ln a b` | `ln -s a b` |

**Correction (Video):** The video says the soft link "is also deleted" with the original. It stays, but points to nothing. If a new file appears at that path, it works again. And a hard link is not a shortcut: it is a second, equal name.

> **At work:** ShopKart deploys each version to `/srv/shop/releases/<version>`, and `/srv/shop/current` is a soft link used by the service.
> 
> **Do:** deploy with `ln -sfn /srv/shop/releases/v42 /srv/shop/current` and restart the service. Roll back by pointing it to `v41`.
> 
> **Not this:** copy new files over the running version. You cannot go back in seconds.

**Say:** "A hard link is another name for the same inode, so data lives until the last name is removed. A soft link stores a path and breaks if the target goes. I would use soft links for release switching because rollback is one command."

**Real-life example:** hard link: one person with two names in the phone book. Soft link: a note saying "see page 12".

## 2.8 What kind of file is it: file, stat, type

| Command | When your team needs it |
|---|---|
| `file backup.dat` | An unknown file: is it gzip, text or a program? |
| `stat app.conf` | Exact change time during an incident |
| `type ll` / `which python3` | Alias, built-in or which program will run |
| `du -sh dir` | Size of a folder |

First character of `ls -l`: `-` file, `d` directory, `l` soft link, `b`/`c` device, `s` socket, `p` pipe.

> **At work:** A script from a Windows laptop fails: `/usr/bin/env: 'bash\r': No such file or directory`.
> 
> **Do:** `file deploy.sh` shows `CRLF line terminators`. Fix with `sed -i 's/\r$//' deploy.sh` and add `*.sh text eol=lf` to `.gitattributes`.
> 
> **Not this:** reinstall bash.

**Say:** "Linux does not rely on extensions. `file` looks at the content, `stat` shows metadata, and the first character in `ls -l` shows the type."

**Real-life example:** a customs officer opens the box; the label alone is not trusted.

## 2.9 Special directories: /proc, /sys, /dev, /boot, /lib

| Look at | You learn |
|---|---|
| `/proc/cpuinfo`, `/proc/meminfo` | CPU and memory, the source of `lscpu` and `free` |
| `/proc/PID/` | One folder per process: `environ`, `limits`, `fd`, `cwd` |
| `/proc/sys/` | Kernel settings, changed with `sysctl` |
| `/sys/class/net/` | Network cards |
| `/dev/null` | Swallows everything you write |
| `/dev/zero`, `/dev/urandom` | Endless zeros; endless random bytes |
| `/boot` | `vmlinuz-*` kernel, `initrd.img-*` or `initramfs-*`, `config-*`, `System.map-*`, GRUB |
| `/lib/modules/$(uname -r)` | Drivers (kernel modules) for the running kernel |
| `/usr/lib` | Shared libraries, `*.so`, used by many programs |

`/proc` and `/sys` are **pseudo filesystems**: they exist only in memory, so their files show size 0 and still have content.

```console
$ stat -c %s /proc/meminfo
0
$ head -n 1 /proc/meminfo | cut -d: -f1
MemTotal
$ ls -l /dev/null | cut -c1
c
$ sleep 60 & tr '\0' ' ' < /proc/$!/cmdline; echo
sleep 60
```

A **device node** has a `c` (character: terminal, null) or `b` (block: disk) as first letter. **udev** creates it when the kernel finds the hardware.

> **At work:** The `shop` service uses the old database address although you changed the configuration.
> 
> **Do:** look at what the process really has: `sudo cat /proc/PID/environ | tr '\0' '\n' | grep DB_`. If it shows the old value, the service was not restarted.
> 
> **Not this:** edit the file again and again. The file was right, the process is old.

> **At work:** `/boot` is 100% full and `apt upgrade` stops halfway.
> 
> **Do:** `uname -r` to see the running kernel, then `sudo apt autoremove --purge`, which removes old kernels.
> 
> **Not this:** `rm /boot/vmlinuz-*`. The next reboot would find no kernel.

**Say:** "/proc and /sys are windows into the kernel, not files on disk. During an incident I read `/proc/PID/environ`, `limits` and `fd`, because they show what the process really uses, not what the configuration says."

**Real-life example:** the speedometer of a car. It is not a stored number; it shows the value at the moment you look.

## 2.10 Move faster: pushd, popd, tree, extended patterns

```console
$ mkdir -p ~/nav/conf ~/nav/logs && cd ~/nav
$ pushd conf
~/nav/conf ~/nav
$ pushd ../logs
~/nav/logs ~/nav/conf ~/nav
$ popd
~/nav/conf ~/nav
$ popd
~/nav
```

| Command | When your team needs it |
|---|---|
| `pushd dir`, `popd`, `dirs -v` | Visit several folders and return in order |
| `cd -` | Only the last folder |
| `tree -L 2`, `tree -d` | Show the structure in a README; folders only |
| `ls -R` | The same without installing `tree` |
| `touch -d '40 days ago' f`, `touch -t 202601151030 f` | A file with an old date, to test a cleanup script |

**"Everything except".** Bash can do this after `shopt -s extglob`:

```console
$ mkdir -p ~/keep && cd ~/keep && touch a.txt b.txt names.txt
$ shopt -s extglob
$ ls !(names.txt)
a.txt
b.txt
```

**Trap:** `shopt -s extglob` must be on an **earlier line** than the pattern. On the same line you get a syntax error. In the Kunal Kushwaha video the pattern also fails, for another reason: the video uses zsh. There, write `setopt extended_glob` and then `ls ^names.txt`.

> **At work:** A deploy script changes into a folder, fails there, and the next commands run in the wrong place.
> 
> **Do:** `pushd build > /dev/null || exit 1`, work, `popd > /dev/null`. Or put the part in `( cd build && make )`: the brackets keep the change inside.
> 
> **Not this:** `cd build; rm -rf *`. If `build` does not exist, `rm` empties the folder you are in.

> **At work:** Delete all old releases except the current one.
> 
> **Do:** list first with `ls -d !(v42)`, read it, then use `rm -r` on the same pattern.
> 
> **Not this:** run the delete first. `!( )` with a spelling mistake selects **everything**.

**Say:** "`cd -` returns to the last directory; pushd and popd keep a stack. In scripts I check that the directory change worked, or use a subshell, because a failed `cd` followed by `rm` is a classic disaster."

**Real-life example:** putting a bookmark in each book before you open the next, then going back one by one.

## 2.11 Test yourself

1. Where are logs? — `/var/log`.
2. `mkdir a/b/c` fails. Fix? — `mkdir -p a/b/c`.
3. The original is deleted; which link still works? — The hard link.
4. Who expands `*.log`? — The shell.
5. How to roll back a symlink deployment? — `ln -sfn` to the previous release, restart the service.
6. Return to three folders in reverse order? — `pushd`, `popd`.
7. What does a running process really have as environment? — `/proc/PID/environ`.

*Sources: freeCodeCamp ch. 7, 10 · TrainWithShubham 0:52-1:30 · Kunal Kushwaha 0:09-0:50 · **PDF:** File System Hierarchy, Basic Commands*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
