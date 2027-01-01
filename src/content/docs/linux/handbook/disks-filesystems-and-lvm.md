---
title: "Disks, Filesystems and LVM"
description: "LVM puts several disks into one pool and lets you cut and grow volumes from it."
head: [{"tag":"title","content":"Disks, Filesystems and LVM | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"13. Disks, Filesystems and LVM","order":13}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

**Practise on a VM only.** A wrong device name in this chapter destroys data.

## 13.1 From disk to folder

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 13.1 From disk to folder" style="--w:875px"><svg id="d59eea2576a81" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 875.265625px;" viewBox="0 0 875.265625 88" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d59eea2576a81{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d59eea2576a81 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d59eea2576a81 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d59eea2576a81 .error-icon{fill:var(--d-fill-3);}#d59eea2576a81 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d59eea2576a81 .edge-thickness-normal{stroke-width:1px;}#d59eea2576a81 .edge-thickness-thick{stroke-width:3.5px;}#d59eea2576a81 .edge-pattern-solid{stroke-dasharray:0;}#d59eea2576a81 .edge-thickness-invisible{stroke-width:0;fill:none;}#d59eea2576a81 .edge-pattern-dashed{stroke-dasharray:3;}#d59eea2576a81 .edge-pattern-dotted{stroke-dasharray:2;}#d59eea2576a81 .marker{fill:var(--d-line);stroke:var(--d-line);}#d59eea2576a81 .marker.cross{stroke:var(--d-line);}#d59eea2576a81 svg{font-family:Inter Variable;font-size:14px;}#d59eea2576a81 p{margin:0;}#d59eea2576a81 .label{font-family:Inter Variable;color:var(--d-text);}#d59eea2576a81 .cluster-label text{fill:var(--d-text);}#d59eea2576a81 .cluster-label span{color:var(--d-text);}#d59eea2576a81 .cluster-label span p{background-color:transparent;}#d59eea2576a81 .label text,#d59eea2576a81 span{fill:var(--d-text);color:var(--d-text);}#d59eea2576a81 .node rect,#d59eea2576a81 .node circle,#d59eea2576a81 .node ellipse,#d59eea2576a81 .node polygon,#d59eea2576a81 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d59eea2576a81 .rough-node .label text,#d59eea2576a81 .node .label text,#d59eea2576a81 .image-shape .label,#d59eea2576a81 .icon-shape .label{text-anchor:middle;}#d59eea2576a81 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d59eea2576a81 .rough-node .label,#d59eea2576a81 .node .label,#d59eea2576a81 .image-shape .label,#d59eea2576a81 .icon-shape .label{text-align:center;}#d59eea2576a81 .node.clickable{cursor:pointer;}#d59eea2576a81 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d59eea2576a81 .arrowheadPath{fill:#0b0b0b;}#d59eea2576a81 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d59eea2576a81 .flowchart-link{stroke:var(--d-line);fill:none;}#d59eea2576a81 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d59eea2576a81 .edgeLabel p{background-color:var(--d-fill-3);}#d59eea2576a81 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d59eea2576a81 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d59eea2576a81 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d59eea2576a81 .cluster text{fill:var(--d-text);}#d59eea2576a81 .cluster span{color:var(--d-text);}#d59eea2576a81 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d59eea2576a81 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d59eea2576a81 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d59eea2576a81 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d59eea2576a81 rect.text{fill:none;stroke-width:0;}#d59eea2576a81 .icon-shape,#d59eea2576a81 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d59eea2576a81 .icon-shape p,#d59eea2576a81 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d59eea2576a81 .icon-shape .label rect,#d59eea2576a81 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d59eea2576a81 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d59eea2576a81 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d59eea2576a81 .node .neo-node{stroke:var(--d-border);}#d59eea2576a81 [data-look="neo"].node rect,#d59eea2576a81 [data-look="neo"].cluster rect,#d59eea2576a81 [data-look="neo"].node polygon{stroke:url(#d59eea2576a81-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d59eea2576a81 [data-look="neo"].swimlane.cluster rect{filter:none;}#d59eea2576a81 [data-look="neo"].node path{stroke:url(#d59eea2576a81-gradient);stroke-width:1px;}#d59eea2576a81 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d59eea2576a81 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d59eea2576a81 [data-look="neo"].node circle{stroke:url(#d59eea2576a81-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d59eea2576a81 [data-look="neo"].node circle .state-start{fill:#000000;}#d59eea2576a81 [data-look="neo"].icon-shape .icon{fill:url(#d59eea2576a81-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d59eea2576a81 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d59eea2576a81-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d59eea2576a81 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d59eea2576a81_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d59eea2576a81_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d59eea2576a81_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d59eea2576a81_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d59eea2576a81_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d59eea2576a81_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d59eea2576a81_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d59eea2576a81_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d59eea2576a81_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d59eea2576a81_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d59eea2576a81_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d59eea2576a81_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M156.625,44L160.792,44C164.958,44,173.292,44,180.958,44C188.625,44,195.625,44,199.125,44L202.625,44" id="d59eea2576a81-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTU2LjYyNSwieSI6NDR9LHsieCI6MTgxLjYyNSwieSI6NDR9LHsieCI6MjA2LjYyNSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d59eea2576a81_flowchart-v2-pointEnd)"></path><path d="M321.531,44L325.698,44C329.865,44,338.198,44,345.865,44C353.531,44,360.531,44,364.031,44L367.531,44" id="d59eea2576a81-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MzIxLjUzMTI1LCJ5Ijo0NH0seyJ4IjozNDYuNTMxMjUsInkiOjQ0fSx7IngiOjM3MS41MzEyNSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d59eea2576a81_flowchart-v2-pointEnd)"></path><path d="M502.438,44L506.604,44C510.771,44,519.104,44,526.771,44C534.438,44,541.438,44,544.938,44L548.438,44" id="d59eea2576a81-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6NTAyLjQzNzUsInkiOjQ0fSx7IngiOjUyNy40Mzc1LCJ5Ijo0NH0seyJ4Ijo1NTIuNDM3NSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d59eea2576a81_flowchart-v2-pointEnd)"></path><path d="M654.609,44L658.776,44C662.943,44,671.276,44,678.943,44C686.609,44,693.609,44,697.109,44L700.609,44" id="d59eea2576a81-L_D_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D_E_0" data-points="W3sieCI6NjU0LjYwOTM3NSwieSI6NDR9LHsieCI6Njc5LjYwOTM3NSwieSI6NDR9LHsieCI6NzA0LjYwOTM3NSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d59eea2576a81_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_D_E_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d59eea2576a81-flowchart-A-0" data-look="classic" transform="translate(82.3125, 44)"><rect class="basic label-container" style="" x="-74.3125" y="-36" width="148.625" height="72"></rect><g class="label" style="" transform="translate(-44.3125, -21)"><rect></rect><foreignObject width="88.625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Disk<br>/dev/nvme1n1</p></span></div></foreignObject></g></g><g class="node default" id="d59eea2576a81-flowchart-B-1" data-look="classic" transform="translate(264.078125, 44)"><rect class="basic label-container" style="" x="-57.453125" y="-36" width="114.90625" height="72"></rect><g class="label" style="" transform="translate(-27.453125, -21)"><rect></rect><foreignObject width="54.90625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Partition<br>optional</p></span></div></foreignObject></g></g><g class="node default" id="d59eea2576a81-flowchart-C-2" data-look="classic" transform="translate(436.984375, 44)"><rect class="basic label-container" style="" x="-65.453125" y="-36" width="130.90625" height="72"></rect><g class="label" style="" transform="translate(-35.453125, -21)"><rect></rect><foreignObject width="70.90625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Filesystem<br>ext4 or xfs</p></span></div></foreignObject></g></g><g class="node default" id="d59eea2576a81-flowchart-D-3" data-look="classic" transform="translate(603.5234375, 44)"><rect class="basic label-container" style="" x="-51.0859375" y="-36" width="102.171875" height="72"></rect><g class="label" style="" transform="translate(-21.0859375, -21)"><rect></rect><foreignObject width="42.171875" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Mount<br>/data</p></span></div></foreignObject></g></g><g class="node default" id="d59eea2576a81-flowchart-E-4" data-look="classic" transform="translate(785.9375, 44)"><rect class="basic label-container" style="" x="-81.328125" y="-36" width="162.65625" height="72"></rect><g class="label" style="" transform="translate(-51.328125, -21)"><rect></rect><foreignObject width="102.65625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>/etc/fstab<br>survives reboot</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d59eea2576a81-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d59eea2576a81-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d59eea2576a81-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

```bash
lsblk -f                              # 1. which disk is new and empty?
sudo mkfs.ext4 /dev/nvme1n1           # 2. ERASES the disk
sudo mkdir -p /data
sudo mount /dev/nvme1n1 /data         # 3. until the next reboot
sudo blkid /dev/nvme1n1               # 4. UUID for fstab
```

| Command | When your team needs it |
|---|---|
| `lsblk -f` | Disks, filesystems, where mounted |
| `sudo fdisk -l`, `parted -l` | Partition tables |
| `findmnt /data` | What is mounted here, with which options? |
| `df -hT` | Space and type |
| `sudo umount /data` | Before detaching the disk |

| | ext4 | XFS |
|---|---|---|
| Default on | Ubuntu, Debian | RHEL family |
| Grow while mounted | Yes, `resize2fs` | Yes, `xfs_growfs` |
| Shrink | Yes, unmounted | No |

**From the video (AWS).** The volume must be in the same **availability zone** as the instance. The name you choose when attaching (`/dev/sdf`) appears inside as `/dev/xvdf`, or as `/dev/nvme1n1` on newer instance types. So identify a disk by `lsblk`, not by the name in the console.

> **At work:** You attached a cloud disk, but `df -h` does not show it.
> 
> **Do:** `lsblk -f`. A new disk has no filesystem and no mount point: create, mount, add to `fstab`.
> 
> **Not this:** `mkfs` on the first disk you see. If `lsblk -f` shows a filesystem on it, it has **data**.

> **At work:** `umount: target is busy`.
> 
> **Do:** `sudo fuser -vm /data` or `lsof /data`, stop that program, or leave the folder yourself (`cd /`).
> 
> **Not this:** detach the volume in the cloud console anyway.

**Say:** "Attach, check with `lsblk`, create a filesystem, mount, and add it to `/etc/fstab` by UUID, because device names can change after a reboot."

**Real-life example:** a new cupboard: you build shelves (filesystem), give it a place (mount), and write it in the floor plan (fstab).

## 13.2 /etc/fstab: the file that can stop a boot

```text
# device                                  mount   type  options          dump pass
UUID=0a1b2c3d-1111-2222-3333-444455556666 /data   ext4  defaults,nofail  0    2
```

```bash
sudo cp /etc/fstab /etc/fstab.bak
sudo findmnt --verify        # check the syntax
sudo systemctl daemon-reload
sudo mount -a                # mount everything now; errors appear here, not at boot
```

`nofail` lets the server start even when this disk is missing.

> **At work:** You add a data disk to 20 servers.
> 
> **Do:** UUID, `nofail`, `findmnt --verify`, `mount -a`, then a test reboot of one server.
> 
> **Not this:** edit `fstab` and wait for the next reboot, perhaps in the middle of an incident.

**Say:** "A wrong fstab line can drop the server into emergency mode. I use UUIDs, `nofail` for data disks, and test with `mount -a` before any reboot."

**Real-life example:** you check the parachute on the ground.

## 13.3 LVM: flexible disks

:::tip[In simple words]
LVM puts several disks into one pool and lets you cut and grow volumes from it.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 13.3 LVM: flexible disks" style="--w:367px"><svg id="de68d31193969" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 366.6328125px;" viewBox="0 0 366.6328125 492" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#de68d31193969{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#de68d31193969 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#de68d31193969 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#de68d31193969 .error-icon{fill:var(--d-fill-3);}#de68d31193969 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#de68d31193969 .edge-thickness-normal{stroke-width:1px;}#de68d31193969 .edge-thickness-thick{stroke-width:3.5px;}#de68d31193969 .edge-pattern-solid{stroke-dasharray:0;}#de68d31193969 .edge-thickness-invisible{stroke-width:0;fill:none;}#de68d31193969 .edge-pattern-dashed{stroke-dasharray:3;}#de68d31193969 .edge-pattern-dotted{stroke-dasharray:2;}#de68d31193969 .marker{fill:var(--d-line);stroke:var(--d-line);}#de68d31193969 .marker.cross{stroke:var(--d-line);}#de68d31193969 svg{font-family:Inter Variable;font-size:14px;}#de68d31193969 p{margin:0;}#de68d31193969 .label{font-family:Inter Variable;color:var(--d-text);}#de68d31193969 .cluster-label text{fill:var(--d-text);}#de68d31193969 .cluster-label span{color:var(--d-text);}#de68d31193969 .cluster-label span p{background-color:transparent;}#de68d31193969 .label text,#de68d31193969 span{fill:var(--d-text);color:var(--d-text);}#de68d31193969 .node rect,#de68d31193969 .node circle,#de68d31193969 .node ellipse,#de68d31193969 .node polygon,#de68d31193969 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#de68d31193969 .rough-node .label text,#de68d31193969 .node .label text,#de68d31193969 .image-shape .label,#de68d31193969 .icon-shape .label{text-anchor:middle;}#de68d31193969 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#de68d31193969 .rough-node .label,#de68d31193969 .node .label,#de68d31193969 .image-shape .label,#de68d31193969 .icon-shape .label{text-align:center;}#de68d31193969 .node.clickable{cursor:pointer;}#de68d31193969 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#de68d31193969 .arrowheadPath{fill:#0b0b0b;}#de68d31193969 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#de68d31193969 .flowchart-link{stroke:var(--d-line);fill:none;}#de68d31193969 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#de68d31193969 .edgeLabel p{background-color:var(--d-fill-3);}#de68d31193969 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#de68d31193969 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#de68d31193969 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#de68d31193969 .cluster text{fill:var(--d-text);}#de68d31193969 .cluster span{color:var(--d-text);}#de68d31193969 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#de68d31193969 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#de68d31193969 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#de68d31193969 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#de68d31193969 rect.text{fill:none;stroke-width:0;}#de68d31193969 .icon-shape,#de68d31193969 .image-shape{background-color:var(--d-fill-3);text-align:center;}#de68d31193969 .icon-shape p,#de68d31193969 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#de68d31193969 .icon-shape .label rect,#de68d31193969 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#de68d31193969 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#de68d31193969 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#de68d31193969 .node .neo-node{stroke:var(--d-border);}#de68d31193969 [data-look="neo"].node rect,#de68d31193969 [data-look="neo"].cluster rect,#de68d31193969 [data-look="neo"].node polygon{stroke:url(#de68d31193969-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de68d31193969 [data-look="neo"].swimlane.cluster rect{filter:none;}#de68d31193969 [data-look="neo"].node path{stroke:url(#de68d31193969-gradient);stroke-width:1px;}#de68d31193969 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de68d31193969 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#de68d31193969 [data-look="neo"].node circle{stroke:url(#de68d31193969-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de68d31193969 [data-look="neo"].node circle .state-start{fill:#000000;}#de68d31193969 [data-look="neo"].icon-shape .icon{fill:url(#de68d31193969-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de68d31193969 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#de68d31193969-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de68d31193969 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="de68d31193969_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="de68d31193969_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="de68d31193969_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="de68d31193969_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="de68d31193969_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="de68d31193969_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="de68d31193969_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="de68d31193969_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="de68d31193969_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="de68d31193969_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="de68d31193969_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="de68d31193969_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M121.586,59L121.586,63.167C121.586,67.333,121.586,75.667,121.586,83.333C121.586,91,121.586,98,121.586,101.5L121.586,105" id="de68d31193969-L_D1_P1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D1_P1_0" data-points="W3sieCI6MTIxLjU4NTkzNzUsInkiOjU5fSx7IngiOjEyMS41ODU5Mzc1LCJ5Ijo4NH0seyJ4IjoxMjEuNTg1OTM3NSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#de68d31193969_flowchart-v2-pointEnd)"></path><path d="M271.211,59L271.211,63.167C271.211,67.333,271.211,75.667,271.211,83.333C271.211,91,271.211,98,271.211,101.5L271.211,105" id="de68d31193969-L_D2_P2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_D2_P2_0" data-points="W3sieCI6MjcxLjIxMDkzNzUsInkiOjU5fSx7IngiOjI3MS4yMTA5Mzc1LCJ5Ijo4NH0seyJ4IjoyNzEuMjEwOTM3NSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#de68d31193969_flowchart-v2-pointEnd)"></path><path d="M121.586,160L121.586,164.167C121.586,168.333,121.586,176.667,126.179,184.579C130.773,192.491,139.96,199.982,144.553,203.727L149.147,207.472" id="de68d31193969-L_P1_V_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_P1_V_0" data-points="W3sieCI6MTIxLjU4NTkzNzUsInkiOjE2MH0seyJ4IjoxMjEuNTg1OTM3NSwieSI6MTg1fSx7IngiOjE1Mi4yNDY3OTgxNTU3Mzc3LCJ5IjoyMTB9XQ==" data-look="classic" marker-end="url(#de68d31193969_flowchart-v2-pointEnd)"></path><path d="M271.211,160L271.211,164.167C271.211,168.333,271.211,176.667,266.617,184.579C262.024,192.491,252.837,199.982,248.244,203.727L243.65,207.472" id="de68d31193969-L_P2_V_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_P2_V_0" data-points="W3sieCI6MjcxLjIxMDkzNzUsInkiOjE2MH0seyJ4IjoyNzEuMjEwOTM3NSwieSI6MTg1fSx7IngiOjI0MC41NTAwNzY4NDQyNjIzLCJ5IjoyMTB9XQ==" data-look="classic" marker-end="url(#de68d31193969_flowchart-v2-pointEnd)"></path><path d="M138.59,282L131.899,286.167C125.208,290.333,111.827,298.667,105.136,306.333C98.445,314,98.445,321,98.445,324.5L98.445,328" id="de68d31193969-L_V_L1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_V_L1_0" data-points="W3sieCI6MTM4LjU5MDAzNTg2MDY1NTc1LCJ5IjoyODJ9LHsieCI6OTguNDQ1MzEyNSwieSI6MzA3fSx7IngiOjk4LjQ0NTMxMjUsInkiOjMzMn1d" data-look="classic" marker-end="url(#de68d31193969_flowchart-v2-pointEnd)"></path><path d="M98.445,383L98.445,387.167C98.445,391.333,98.445,399.667,98.445,407.333C98.445,415,98.445,422,98.445,425.5L98.445,429" id="de68d31193969-L_L1_M1_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_L1_M1_0" data-points="W3sieCI6OTguNDQ1MzEyNSwieSI6MzgzfSx7IngiOjk4LjQ0NTMxMjUsInkiOjQwOH0seyJ4Ijo5OC40NDUzMTI1LCJ5Ijo0MzN9XQ==" data-look="classic" marker-end="url(#de68d31193969_flowchart-v2-pointEnd)"></path><path d="M254.207,282L260.898,286.167C267.588,290.333,280.97,298.667,287.661,306.333C294.352,314,294.352,321,294.352,324.5L294.352,328" id="de68d31193969-L_V_L2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_V_L2_0" data-points="W3sieCI6MjU0LjIwNjgzOTEzOTM0NDI1LCJ5IjoyODJ9LHsieCI6Mjk0LjM1MTU2MjUsInkiOjMwN30seyJ4IjoyOTQuMzUxNTYyNSwieSI6MzMyfV0=" data-look="classic" marker-end="url(#de68d31193969_flowchart-v2-pointEnd)"></path><path d="M294.352,383L294.352,387.167C294.352,391.333,294.352,399.667,294.352,407.333C294.352,415,294.352,422,294.352,425.5L294.352,429" id="de68d31193969-L_L2_M2_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_L2_M2_0" data-points="W3sieCI6Mjk0LjM1MTU2MjUsInkiOjM4M30seyJ4IjoyOTQuMzUxNTYyNSwieSI6NDA4fSx7IngiOjI5NC4zNTE1NjI1LCJ5Ijo0MzN9XQ==" data-look="classic" marker-end="url(#de68d31193969_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_D1_P1_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_D2_P2_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_P1_V_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_P2_V_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_V_L1_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_L1_M1_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_V_L2_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_L2_M2_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="de68d31193969-flowchart-D1-0" data-look="classic" transform="translate(121.5859375, 33.5)"><rect class="basic label-container" style="" x="-49.1015625" y="-25.5" width="98.203125" height="51"></rect><g class="label" style="" transform="translate(-19.1015625, -10.5)"><rect></rect><foreignObject width="38.203125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Disk 1</p></span></div></foreignObject></g></g><g class="node default" id="de68d31193969-flowchart-P1-1" data-look="classic" transform="translate(121.5859375, 134.5)"><rect class="basic label-container" style="" x="-39.3046875" y="-25.5" width="78.609375" height="51"></rect><g class="label" style="" transform="translate(-9.3046875, -10.5)"><rect></rect><foreignObject width="18.609375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>PV</p></span></div></foreignObject></g></g><g class="node default" id="de68d31193969-flowchart-D2-2" data-look="classic" transform="translate(271.2109375, 33.5)"><rect class="basic label-container" style="" x="-50.5234375" y="-25.5" width="101.046875" height="51"></rect><g class="label" style="" transform="translate(-20.5234375, -10.5)"><rect></rect><foreignObject width="41.046875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Disk 2</p></span></div></foreignObject></g></g><g class="node default" id="de68d31193969-flowchart-P2-3" data-look="classic" transform="translate(271.2109375, 134.5)"><rect class="basic label-container" style="" x="-39.3046875" y="-25.5" width="78.609375" height="51"></rect><g class="label" style="" transform="translate(-9.3046875, -10.5)"><rect></rect><foreignObject width="18.609375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>PV</p></span></div></foreignObject></g></g><g class="node default" id="de68d31193969-flowchart-V-5" data-look="classic" transform="translate(196.3984375, 246)"><rect class="basic label-container" style="" x="-69.5625" y="-36" width="139.125" height="72"></rect><g class="label" style="" transform="translate(-39.5625, -21)"><rect></rect><foreignObject width="79.125" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>VG: vg_data<br>the pool</p></span></div></foreignObject></g></g><g class="node default" id="de68d31193969-flowchart-L1-9" data-look="classic" transform="translate(98.4453125, 357.5)"><rect class="basic label-container" style="" x="-58.7421875" y="-25.5" width="117.484375" height="51"></rect><g class="label" style="" transform="translate(-28.7421875, -10.5)"><rect></rect><foreignObject width="57.484375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>LV: lv_db</p></span></div></foreignObject></g></g><g class="node default" id="de68d31193969-flowchart-M1-10" data-look="classic" transform="translate(98.4453125, 458.5)"><rect class="basic label-container" style="" x="-90.4453125" y="-25.5" width="180.890625" height="51"></rect><g class="label" style="" transform="translate(-60.4453125, -10.5)"><rect></rect><foreignObject width="120.890625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>/var/lib/postgresql</p></span></div></foreignObject></g></g><g class="node default" id="de68d31193969-flowchart-L2-12" data-look="classic" transform="translate(294.3515625, 357.5)"><rect class="basic label-container" style="" x="-64.28125" y="-25.5" width="128.5625" height="51"></rect><g class="label" style="" transform="translate(-34.28125, -10.5)"><rect></rect><foreignObject width="68.5625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>LV: lv_logs</p></span></div></foreignObject></g></g><g class="node default" id="de68d31193969-flowchart-M2-13" data-look="classic" transform="translate(294.3515625, 458.5)"><rect class="basic label-container" style="" x="-55.4609375" y="-25.5" width="110.921875" height="51"></rect><g class="label" style="" transform="translate(-25.4609375, -10.5)"><rect></rect><foreignObject width="50.921875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>/var/log</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="de68d31193969-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="de68d31193969-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="de68d31193969-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

| Layer | Create | Show |
|---|---|---|
| PV, physical volume | `pvcreate /dev/sdb /dev/sdc` | `pvs` |
| VG, volume group | `vgcreate vg_data /dev/sdb /dev/sdc` | `vgs` |
| LV, logical volume | `lvcreate -n lv_logs -L 20G vg_data` | `lvs` |

```bash
sudo pvcreate /dev/sdb /dev/sdc
sudo vgcreate vg_data /dev/sdb /dev/sdc
sudo lvcreate -n lv_logs -L 20G vg_data
sudo mkfs.ext4 /dev/vg_data/lv_logs
sudo mkdir -p /mnt/logs && sudo mount /dev/vg_data/lv_logs /mnt/logs
```

### Grow a volume while it is in use

```bash
sudo vgs                                          # free space in the group?
sudo lvextend -r -L +10G /dev/vg_data/lv_logs     # -r also grows the filesystem
df -h /mnt/logs
```

If the group is full: add a disk, `pvcreate /dev/sdd`, `vgextend vg_data /dev/sdd`, then `lvextend`.

**Trap:** Without `-r`, the volume grows but `df` shows the old size. Then run `resize2fs` (ext4) or `xfs_growfs` (XFS).

> **At work:** `/var/log` is 92% full on `db-01` in business hours.
> 
> **Do:** if it is on LVM: `lvextend -r`. No downtime. Then find out why the logs grow.
> 
> **Not this:** shrink another volume in a hurry. Shrinking needs an unmount (XFS cannot shrink), and a wrong order destroys data. Always have a backup.

**Say:** "Physical volumes form a volume group, and logical volumes are cut from it. The benefit is online growth across disks. The sequence is pvcreate, vgcreate, lvcreate, mkfs, mount; to grow, vgextend if needed and `lvextend -r`."

**Real-life example:** several water tanks connected to one system. You add a tank without changing the taps.

## 13.4 Grow a cloud disk

Three layers must grow: **volume → partition → filesystem**.

```bash
# 1. In the cloud console: change the volume from 20 to 50 GB
lsblk                               # disk 50G, partition still 20G
sudo growpart /dev/nvme0n1 1        # 2. partition (note the space)
sudo resize2fs /dev/nvme0n1p1       # 3. ext4;  for XFS: sudo xfs_growfs /
df -h /
```

> **At work:** "I increased the EBS volume to 50 GB and the disk is still full."
> 
> **Do:** run steps 2 and 3. Take a snapshot first.
> 
> **Not this:** reboot and hope, or create a new server.

**Say:** "Resizing the cloud volume only changes the block device. I still extend the partition with growpart and the filesystem with resize2fs or xfs_growfs, all online."

**Real-life example:** you bought the land next door. You still have to move the fence and plant the garden.

## 13.5 Swap

| Command | When your team needs it |
|---|---|
| `swapon --show`, `free -h` | Is there swap, is it used? |
| `fallocate -l 2G /swapfile`, `chmod 600`, `mkswap`, `swapon` | Small VM without swap |

> **At work:** A build on a VM with 1 GB of memory is killed at 90%.
> 
> **Do:** a 2 GB swap file helps this rare peak; or build in CI instead of on the server.
> 
> **Not this:** use swap as a replacement for memory on a busy database. It gets very slow.

**Say:** "Swap is a safety net on disk. Constant swapping means there is too little memory or a leak. Kubernetes nodes traditionally run without swap."

**Real-life example:** a storage room in the basement: fine for things you rarely need, bad for the cooking spoon.

## 13.6 Which storage for what

| Type | In the cloud | Use |
|---|---|---|
| Block | EBS | System disk, database |
| File, shared | EFS, NFS | Several servers need the same files |
| Object | S3 | Uploads, backups, static files |

> **At work:** Customers upload photos to `web-01`; half of the requests go to `web-02`, which does not have them.
> 
> **Do:** object storage (S3), or a shared filesystem.
> 
> **Not this:** copy files between servers with cron.

**Say:** "Block storage belongs to one machine and is fast, file storage is shared, and object storage is accessed over HTTP and scales best for uploads and backups. App servers should keep no state on local disk."

**Real-life example:** your own drawer, the shared office cupboard, and a parcel warehouse with numbered boxes.

## 13.7 Filesystem types, and what a mount hides

| Type | Where |
|---|---|
| ext4 | Default on Debian and Ubuntu |
| XFS | Default on Red Hat systems, large files |
| Btrfs | Default on Fedora desktops and openSUSE; snapshots inside |
| vfat, exFAT | USB sticks, EFI partition; no Linux owners or modes |
| NTFS | Windows disks |
| tmpfs | In memory: `/run`, often `/tmp`. Empty after a reboot |
| squashfs | Read-only and compressed: snaps, live systems |
| overlay | Container images |
| proc, sysfs | Kernel data, no disk at all |

**Partition or filesystem?** A partition is a section of a disk. A filesystem is the structure inside that stores files. **Attach or mount?** Attaching gives the machine a disk; mounting makes its files reachable in a folder.

**Trap:** If you mount on a folder that is **not empty**, its old content is hidden, not deleted. After `umount` it is back:

```text
$ ls /mnt/old          important.txt
$ sudo mount /dev/sdb1 /mnt/old
$ ls /mnt/old          lost+found
$ sudo umount /mnt/old
$ ls /mnt/old          important.txt
```

### Video corrections (TrainWithShubham, last part).

- After `lvextend` the video looks at `df -h`, sees the old size and expects it to change by itself. It does not. The filesystem must grow too: use `lvextend -r`, or run `resize2fs` or `xfs_growfs` afterwards.
- `mkfs` warned that the disk contains `LVM2_member`, and the video continued. That message means the disk **is already used** by LVM. In real work this is the moment to stop and check.
- LVM is not made by Canonical. It is an old part of Linux, developed mainly by Red Hat, and works on all distributions.

> **At work:** `df` shows `/` nearly full, but `du` finds nothing. The backup disk is mounted on `/backup`.
> 
> **Do:** once, the disk was **not** mounted, and the backup wrote into the folder on the root disk. Look below the mount: `sudo mount --bind / /mnt/root` and `du -sh /mnt/root/backup`.
> 
> **Not this:** delete random files. To prevent it, let the backup script check first: `mountpoint -q /backup || exit 1`.

**Say:** "I use ext4 or XFS for normal servers. XFS cannot shrink. A mount over a non-empty folder hides the old files, which explains some full disks that du cannot find, so scripts should test with `mountpoint`."

**Real-life example:** a carpet over a floor hatch. The cellar still exists, you just do not see it.

## 13.8 Shared folders over the network: NFS and Samba

| | NFS | Samba (SMB, CIFS) |
|---|---|---|
| Best between | Linux machines | Windows and Linux |
| Server file | `/etc/exports` | `/etc/samba/smb.conf` |
| In the cloud | AWS EFS | FSx, Azure Files |

```bash
# server: 10.0.1.5   (package nfs-kernel-server; Red Hat: nfs-utils)
echo '/srv/share 10.0.1.0/24(rw,sync,no_subtree_check)' | sudo tee -a /etc/exports
sudo exportfs -ra && sudo exportfs -v
# client             (package nfs-common; Red Hat: nfs-utils)
sudo mkdir -p /mnt/share
sudo mount -t nfs 10.0.1.5:/srv/share /mnt/share
```

Permanent, in `/etc/fstab` on the client:

```text
10.0.1.5:/srv/share  /mnt/share  nfs  defaults,_netdev,nofail  0 0
```

Two things to know: NFS compares **UID numbers**, not names. And **root squash** is on by default: root on the client becomes `nobody` on the server.

**Trap:** There must be no space between the network and the brackets in `/etc/exports`. `10.0.1.0/24 (rw)` gives write access to **everybody**.

> **At work:** On the client, `asha` creates a file, and on the server it belongs to `ravi`.
> 
> **Do:** compare `id asha` on both. The UID is 1001 here and 1002 there. Use the same UIDs everywhere, through Ansible or a central directory (LDAP).
> 
> **Not this:** `chmod 777` on the share.

> **At work:** The NFS server is down, and on all app servers even `df` and `ls` hang.
> 
> **Do:** bring the server back; processes in state `D` continue by themselves. To get a client free: `sudo umount -l /mnt/share`.
> 
> **Not this:** reboot all app servers. They will hang again on the same mount. And think twice before putting something critical on one NFS server.

**Say:** "NFS shares a folder between Linux machines; the client mounts it like a disk. I restrict exports to the subnet, keep root squash on, use `_netdev` and `nofail` in fstab, and keep the UIDs the same. For uploads of a web application I prefer object storage."

**Real-life example:** a shared cupboard in the corridor. Everybody uses it, and if it is locked, everybody waits.

## 13.9 dd: copy raw data

`dd` copies blocks, not files. It does not know what a file is and never asks.

```console
$ dd if=/dev/zero of=test.img bs=1M count=5 status=none
$ stat -c %s test.img
5242880
$ dd if=test.img of=first.img bs=512 count=1 status=none
$ stat -c %s first.img
512
```

`if` input, `of` output, `bs` block size, `count` how many blocks, `status=progress` shows progress.

| Command | When your team needs it |
|---|---|
| `sudo dd if=ubuntu.iso of=/dev/sdX bs=4M status=progress conv=fsync` | Write a USB installation stick |
| `sudo dd if=/dev/sdX of=mbr.bak bs=512 count=1` | Save the first sector (boot code and MBR table) |
| `dd if=/dev/zero of=t bs=1M count=1024 oflag=direct` | Quick writing test; for real numbers use `fio` |

> **At work:** You write an ISO to a USB stick on your laptop.
> 
> **Do:** run `lsblk` **before and after** plugging it in. The new name is the stick. Read `of=` aloud, then press Enter.
> 
> **Not this:** type `/dev/sda` from memory. That is often your own disk, and it is overwritten in seconds.

> **At work:** The team needs a copy of a whole cloud disk.
> 
> **Do:** a snapshot in the cloud console: faster, and possible while the server runs.
> 
> **Not this:** `dd` of a mounted, busy disk. The copy is inconsistent.

**Say:** "dd makes a bit-for-bit copy: USB sticks, disk images, boot sectors. There is no confirmation, so I verify the target with lsblk. For backups of files I use rsync or snapshots."

**Real-life example:** a photocopier that also copies the empty pages, and prints on whatever paper lies in the tray, even your contract.

## 13.10 Test yourself

1. Order of LVM commands? — `pvcreate`, `vgcreate`, `lvcreate`.
2. Grow volume and filesystem together? — `lvextend -r`.
3. Test fstab without a reboot? — `findmnt --verify`, `mount -a`.
4. Why UUID? — Device names can change.
5. Which filesystem cannot shrink? — XFS.
6. Files disappeared after a mount? — They are hidden below it; `umount` shows them again.
7. Who is root of an NFS client on the server? — `nobody` (root squash).

*Sources: TrainWithShubham 5:03-5:45 · freeCodeCamp ch. 3, 10*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
