---
title: "Shell Scripting for Real Work"
description: "Shell Scripting for Real Work: a chapter of the Linux handbook."
head: [{"tag":"title","content":"Shell Scripting for Real Work | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"14. Shell Scripting for Real Work","order":14}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

:::caution[Good to know]{icon="add-document"}
The videos mention scripting only briefly, but DevOps interviews ask for it.
:::

## 14.1 A script that fails safely

```bash
#!/usr/bin/env bash
set -euo pipefail
```

| Option | Effect | Without it |
|---|---|---|
| `-e` | Stop at the first failing command | `cd` fails, and `rm` runs in the wrong folder |
| `-u` | A variable that is not set is an error | A typing mistake becomes an empty path |
| `-o pipefail` | A pipe fails if any part fails | `pg_dump \| gzip` "succeeds" with an empty backup |

```console
$ bash -c 'false | true; echo "without pipefail: $?"'
without pipefail: 0
$ bash -c 'set -o pipefail; false | true; echo "with pipefail: $?"'
with pipefail: 1
```

**Trap:** `set -e` does not stop inside `if` conditions, or before `&&` and `||`. It helps, but still check important steps yourself.

> **At work:** A cleanup script has `cd /srv/shop/tmp` and then `rm -rf *`. One day the folder does not exist, so `cd` fails.
> 
> **Do:** `set -euo pipefail`, or `cd /srv/shop/tmp || exit 1`.
> 
> **Not this:** assume that `cd` always works. The `rm` then runs wherever you are.

**Say:** "I start with a bash shebang and `set -euo pipefail`, quote variables, and run shellcheck in CI. If a script grows over about a hundred lines, I consider Python."

**Real-life example:** a machine with an emergency stop: at the first fault it stops, instead of damaging the next hundred pieces.

## 14.2 Arguments, conditions, loops, functions

```console
$ cat > check.sh <<'EOF'
> #!/usr/bin/env bash
> set -euo pipefail
> usage() { echo "usage: $0 <env>" >&2; exit 2; }
> [[ $# -eq 1 ]] || usage
> env=$1
> case "$env" in
>   staging|production) echo "checking $env" ;;
>   *) echo "unknown environment: $env" >&2; exit 2 ;;
> esac
> for host in web-01 web-02; do
>   echo "- $host"
> done
> EOF
$ chmod +x check.sh && ./check.sh staging
checking staging
- web-01
- web-02
$ ./check.sh test || echo "exit code $?"
unknown environment: test
exit code 2
```

| Syntax | Meaning |
|---|---|
| `$1`, `$#`, `"$@"` | First argument, how many, all of them |
| `$?`, `$$` | Last exit code, own PID |
| `${VAR:-default}` | Default if empty |
| `${VAR:?message}` | Stop if empty |
| `[[ -f f ]]`, `-d`, `-z`, `-n` | File, directory, empty text, not empty |
| `-eq -lt -gt` / `== !=` | Numbers / text |
| `while IFS= read -r line; do ...; done < file` | Read a file line by line |

> **At work:** A deploy script without an argument uses production by default. Imran runs it to "see what it does".
> 
> **Do:** require the environment, print what will happen, ask before production.
> 
> **Not this:** a dangerous default.

**Say:** "Scripts for a team validate their input, print a usage line to stderr and return a clear exit code, because CI and cron only see the exit code."

**Real-life example:** a cash machine asks for the amount and confirms. It does not guess.

## 14.3 Real script: disk alert

```bash
#!/usr/bin/env bash
set -euo pipefail
limit=${1:-80}

df -P -x tmpfs -x devtmpfs | awk -v limit="$limit" '
  NR > 1 && $5+0 >= limit { print $6 " is " $5 " full"; found = 1 }
  END { exit found }
' || {
  # here you would call your alert tool, for example with curl
  echo "ALERT on $(hostname): disk above ${limit}%" >&2
  exit 1
}
```

> **At work:** The disk filled up on Sunday and the shop stopped.
> 
> **Do:** warn at 80% and call at 90%. In a team, prefer monitoring (Prometheus with node_exporter, CloudWatch) to many private scripts.
> 
> **Not this:** look at disks by hand every morning.

**Say:** "I can write this check as a script run by cron, and it is good practice. For production I would choose a monitoring system with alert rules, because it also keeps history and notices when a server is silent."

**Real-life example:** a fuel light at a quarter of the tank, not when the car stops.

## 14.4 Real script: backup with rotation

```bash
#!/usr/bin/env bash
set -euo pipefail
src=/srv/shop
dest=/backup
keep_days=14
file="$dest/shop-$(date +%F-%H%M%S).tar.gz"
tmp="$file.partial"
trap 'rm -f "$tmp"' EXIT                    # clean up, also after an error

mkdir -p "$dest"
tar -czf "$tmp" -C "$(dirname "$src")" "$(basename "$src")"
tar -tzf "$tmp" > /dev/null                 # readable?
mv "$tmp" "$file"                           # only complete files get the final name
find "$dest" -name 'shop-*.tar.gz' -mtime +"$keep_days" -delete
echo "backup ok: $file"
```

> **At work:** A restore is needed. The newest backup is 0 bytes, because the disk was full that night.
> 
> **Do:** write to a temporary name, test, rename; copy off the machine; practise a restore every month.
> 
> **Not this:** delete old backups **before** the new one has succeeded.

**Say:** "My backup script checks the archive, renames it only when complete and removes old ones last. I follow 3-2-1: three copies, two media, one in another place, and I test restores."

**Real-life example:** you keep the old passport until the new one is in your hand.

## 14.5 Real script: deploy with health check and rollback

```bash
#!/usr/bin/env bash
set -euo pipefail
version=${1:?usage: deploy.sh <version>}
base=/srv/shop
previous=""
if [[ -L "$base/current" ]]; then previous=$(readlink -f "$base/current"); fi   # empty on the first deploy

[[ -d "$base/releases/$version" ]] || { echo "no such release: $version" >&2; exit 2; }

ln -sfn "$base/releases/$version" "$base/current"
sudo systemctl restart shop || true         # a failed start must reach the rollback below

for i in {1..10}; do
  if curl -fsS --max-time 2 http://localhost:3000/health > /dev/null; then
    echo "deployed $version"
    exit 0
  fi
  sleep 2
done

[[ -n "$previous" ]] || { echo "health check failed, nothing to go back to" >&2; exit 1; }
echo "health check failed, rolling back to $previous" >&2
ln -sfn "$previous" "$base/current"
sudo systemctl restart shop
exit 1
```

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 14.5 Real script: deploy with health check and rollback" style="--w:729px"><svg id="d437facd36d2b" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 729.28125px;" viewBox="0 0 729.28125 189" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d437facd36d2b{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d437facd36d2b .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d437facd36d2b .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d437facd36d2b .error-icon{fill:var(--d-fill-3);}#d437facd36d2b .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d437facd36d2b .edge-thickness-normal{stroke-width:1px;}#d437facd36d2b .edge-thickness-thick{stroke-width:3.5px;}#d437facd36d2b .edge-pattern-solid{stroke-dasharray:0;}#d437facd36d2b .edge-thickness-invisible{stroke-width:0;fill:none;}#d437facd36d2b .edge-pattern-dashed{stroke-dasharray:3;}#d437facd36d2b .edge-pattern-dotted{stroke-dasharray:2;}#d437facd36d2b .marker{fill:var(--d-line);stroke:var(--d-line);}#d437facd36d2b .marker.cross{stroke:var(--d-line);}#d437facd36d2b svg{font-family:Inter Variable;font-size:14px;}#d437facd36d2b p{margin:0;}#d437facd36d2b .label{font-family:Inter Variable;color:var(--d-text);}#d437facd36d2b .cluster-label text{fill:var(--d-text);}#d437facd36d2b .cluster-label span{color:var(--d-text);}#d437facd36d2b .cluster-label span p{background-color:transparent;}#d437facd36d2b .label text,#d437facd36d2b span{fill:var(--d-text);color:var(--d-text);}#d437facd36d2b .node rect,#d437facd36d2b .node circle,#d437facd36d2b .node ellipse,#d437facd36d2b .node polygon,#d437facd36d2b .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d437facd36d2b .rough-node .label text,#d437facd36d2b .node .label text,#d437facd36d2b .image-shape .label,#d437facd36d2b .icon-shape .label{text-anchor:middle;}#d437facd36d2b .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d437facd36d2b .rough-node .label,#d437facd36d2b .node .label,#d437facd36d2b .image-shape .label,#d437facd36d2b .icon-shape .label{text-align:center;}#d437facd36d2b .node.clickable{cursor:pointer;}#d437facd36d2b .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d437facd36d2b .arrowheadPath{fill:#0b0b0b;}#d437facd36d2b .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d437facd36d2b .flowchart-link{stroke:var(--d-line);fill:none;}#d437facd36d2b .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d437facd36d2b .edgeLabel p{background-color:var(--d-fill-3);}#d437facd36d2b .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d437facd36d2b .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d437facd36d2b .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d437facd36d2b .cluster text{fill:var(--d-text);}#d437facd36d2b .cluster span{color:var(--d-text);}#d437facd36d2b .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d437facd36d2b .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d437facd36d2b div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d437facd36d2b .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d437facd36d2b rect.text{fill:none;stroke-width:0;}#d437facd36d2b .icon-shape,#d437facd36d2b .image-shape{background-color:var(--d-fill-3);text-align:center;}#d437facd36d2b .icon-shape p,#d437facd36d2b .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d437facd36d2b .icon-shape .label rect,#d437facd36d2b .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d437facd36d2b .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d437facd36d2b .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d437facd36d2b .node .neo-node{stroke:var(--d-border);}#d437facd36d2b [data-look="neo"].node rect,#d437facd36d2b [data-look="neo"].cluster rect,#d437facd36d2b [data-look="neo"].node polygon{stroke:url(#d437facd36d2b-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d437facd36d2b [data-look="neo"].swimlane.cluster rect{filter:none;}#d437facd36d2b [data-look="neo"].node path{stroke:url(#d437facd36d2b-gradient);stroke-width:1px;}#d437facd36d2b [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d437facd36d2b [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d437facd36d2b [data-look="neo"].node circle{stroke:url(#d437facd36d2b-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d437facd36d2b [data-look="neo"].node circle .state-start{fill:#000000;}#d437facd36d2b [data-look="neo"].icon-shape .icon{fill:url(#d437facd36d2b-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d437facd36d2b [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d437facd36d2b-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d437facd36d2b :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d437facd36d2b_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d437facd36d2b_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d437facd36d2b_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d437facd36d2b_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d437facd36d2b_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d437facd36d2b_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d437facd36d2b_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d437facd36d2b_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d437facd36d2b_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d437facd36d2b_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d437facd36d2b_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d437facd36d2b_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M139.234,89.25L143.401,89.25C147.568,89.25,155.901,89.25,163.568,89.25C171.234,89.25,178.234,89.25,181.734,89.25L185.234,89.25" id="d437facd36d2b-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTM5LjIzNDM3NSwieSI6ODkuMjV9LHsieCI6MTY0LjIzNDM3NSwieSI6ODkuMjV9LHsieCI6MTg5LjIzNDM3NSwieSI6ODkuMjV9XQ==" data-look="classic" marker-end="url(#d437facd36d2b_flowchart-v2-pointEnd)"></path><path d="M296.172,89.25L300.339,89.25C304.505,89.25,312.839,89.25,320.505,89.25C328.172,89.25,335.172,89.25,338.672,89.25L342.172,89.25" id="d437facd36d2b-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6Mjk2LjE3MTg3NSwieSI6ODkuMjV9LHsieCI6MzIxLjE3MTg3NSwieSI6ODkuMjV9LHsieCI6MzQ2LjE3MTg3NSwieSI6ODkuMjV9XQ==" data-look="classic" marker-end="url(#d437facd36d2b_flowchart-v2-pointEnd)"></path><path d="M437.292,71.527L450.415,65.189C463.539,58.851,489.785,46.176,516.519,39.838C543.253,33.5,570.474,33.5,584.085,33.5L597.695,33.5" id="d437facd36d2b-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6NDM3LjI5MjI1NDI0NDI0OTcsInkiOjcxLjUyNjYyOTI0NDI0OTczfSx7IngiOjUxNi4wMzEyNSwieSI6MzMuNX0seyJ4Ijo2MDEuNjk1MzEyNSwieSI6MzMuNX1d" data-look="classic" marker-end="url(#d437facd36d2b_flowchart-v2-pointEnd)"></path><path d="M437.292,106.973L450.415,113.311C463.539,119.649,489.785,132.324,512.411,138.662C535.036,145,554.042,145,563.544,145L573.047,145" id="d437facd36d2b-L_C_E_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_E_0" data-points="W3sieCI6NDM3LjI5MjI1NDI0NDI0OTcsInkiOjEwNi45NzMzNzA3NTU3NTAyN30seyJ4Ijo1MTYuMDMxMjUsInkiOjE0NX0seyJ4Ijo1NzcuMDQ2ODc1LCJ5IjoxNDV9XQ==" data-look="classic" marker-end="url(#d437facd36d2b_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(516.03125, 33.5)"><g class="label" data-id="L_C_D_0" transform="translate(-11.578125, -10.5)"><foreignObject width="23.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>yes</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(516.03125, 145)"><g class="label" data-id="L_C_E_0" transform="translate(-36.015625, -10.5)"><foreignObject width="72.03125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>no, 10 tries</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d437facd36d2b-flowchart-A-0" data-look="classic" transform="translate(73.6171875, 89.25)"><rect class="basic label-container" style="" x="-65.6171875" y="-25.5" width="131.234375" height="51"></rect><g class="label" style="" transform="translate(-35.6171875, -10.5)"><rect></rect><foreignObject width="71.234375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Switch link</p></span></div></foreignObject></g></g><g class="node default" id="d437facd36d2b-flowchart-B-1" data-look="classic" transform="translate(242.703125, 89.25)"><rect class="basic label-container" style="" x="-53.46875" y="-25.5" width="106.9375" height="51"></rect><g class="label" style="" transform="translate(-23.46875, -10.5)"><rect></rect><foreignObject width="46.9375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Restart</p></span></div></foreignObject></g></g><g class="node default" id="d437facd36d2b-flowchart-C-2" data-look="classic" transform="translate(400.59375, 89.25)"><polygon points="54.421875,0 108.84375,-54.421875 54.421875,-108.84375 0,-54.421875" class="label-container" transform="translate(-53.921875, 54.421875)"></polygon><g class="label" style="" transform="translate(-28.921875, -10.5)"><rect></rect><foreignObject width="57.84375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Healthy?</p></span></div></foreignObject></g></g><g class="node default" id="d437facd36d2b-flowchart-D-4" data-look="classic" transform="translate(649.1640625, 33.5)"><rect class="basic label-container" style="" x="-47.46875" y="-25.5" width="94.9375" height="51"></rect><g class="label" style="" transform="translate(-17.46875, -10.5)"><rect></rect><foreignObject width="34.9375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Done</p></span></div></foreignObject></g></g><g class="node default" id="d437facd36d2b-flowchart-E-6" data-look="classic" transform="translate(649.1640625, 145)"><rect class="basic label-container" style="" x="-72.1171875" y="-36" width="144.234375" height="72"></rect><g class="label" style="" transform="translate(-42.1171875, -21)"><rect></rect><foreignObject width="84.234375" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Link back<br>restart, exit 1</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d437facd36d2b-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d437facd36d2b-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d437facd36d2b-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

> **At work:** Friday, a release is broken.
> 
> **Do:** roll back first (seconds), then look for the reason calmly.
> 
> **Not this:** fix the code on the server while customers see errors.

**Say:** "A deployment is finished when the health check passes, not when the files are copied. If it fails, the script returns to the previous release by itself and exits non-zero so the pipeline turns red."

**Real-life example:** when a new recipe goes wrong, the restaurant serves the old dish and tests in the kitchen.

## 14.6 Test yourself

1. What does `pipefail` do? — The pipe fails if any command in it fails.
2. `"$@"` or `$*`? — `"$@"`; it keeps arguments with spaces.
3. Clean up temporary files even after errors? — `trap '...' EXIT`.
4. Which tool finds script mistakes? — `shellcheck`.
5. A deploy script fails. What exit code? — Anything except 0.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
