---
title: "Beyond the video"
description: "Never write the house key's shape on the front door. Keep it in a safe and lend it only for the job."
head: [{"tag":"title","content":"Beyond the video | CI/CD notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"7. Beyond the video","order":7}
---

<nav class="doc-tabs" aria-label="CI/CD documents" data-pagefind-ignore><a href="/ci-cd/handbook/" aria-current="true">Handbook</a><a href="/ci-cd/interview/">Interview</a><a href="/ci-cd/visual/">Visual guide</a><a href="/ci-cd/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>GitHub Actions and Node.js 22</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/CI_CD_Learning_Handbook.pdf">Handbook PDF</a></p>

:::caution[Good to know]{icon="add-document"}
The video does not cover anything in this chapter. It is based mainly on the GitHub, Jenkins, GitLab, DORA and Martin Fowler pages listed in chapter 8. The workflow files in this chapter pass the **actionlint** checker but were not run on GitHub.
:::

## 7.1 Secrets and safe workflows

:::tip[In simple words]
Never write the house key's shape on the front door. Keep it in a safe and lend it only for the job.
:::

:::note[Technical definition]
A **secret** is an encrypted value stored in GitHub's settings and read in a workflow as `${{ secrets.NAME }}`. A **variable** (`${{ vars.NAME }}`) is for settings that are not sensitive.
:::

| Rule | Why |
|---|---|
| Never write a password in the YAML file | Everyone with read access sees it, and Git remembers it |
| Set `permissions: contents: read` at the top, add more per job | Every job gets a `GITHUB_TOKEN`; give it the least it needs |
| Prefer **OIDC** to stored cloud keys | The cloud trusts your workflow and issues a short-lived token for one job |
| Lock the actions you use | A tag such as `@v7` can be moved to harmful code, and a bad action may reach **all** of the repository's secrets |
| Do not paste user text into `run` | A PR title inside `${{ }}` can become a command |

`id-token: write` in the Pages job is OIDC at work: Pages checks the token instead of a password.

To lock an action, use a workflow lockfile, which GitHub now recommends most, or replace the tag with the full 40-character commit SHA and a comment:

```yaml
      - uses: actions/checkout@FULL_40_CHARACTER_COMMIT_SHA   # v7.0.1
```

For text that other people control, go through an environment variable:

```yaml
      - run: echo "$TITLE"
        env:
          TITLE: ${{ github.event.pull_request.title }}
```

**Trap:** GitHub replaces secrets with `***` in logs, but this is **not guaranteed** when the value has been changed, for example by encoding. If a secret reaches a log, delete the log and **rotate** the secret.

**Trap:** By default, pull requests from **forks** do not receive your secrets, only a read-only token. Do not "fix" this with `pull_request_target` plus a checkout of the fork's code: that runs a stranger's code with your permissions.

## 7.2 Faster and tidier pipelines

`matrix-cache.yaml` shows the usual improvements in one file:

```yaml
concurrency:
  group: tests-${{ github.ref }}
  cancel-in-progress: true          # a newer push cancels the older run

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10             # the default is 360
    strategy:
      fail-fast: false              # let every version finish
      matrix:
        node: [22, 24, 26]
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: ${{ matrix.node }}
          cache: npm                # needs a package-lock.json
      - run: npm ci
      - run: npm test
```

| Tool | What it does | Remember |
|---|---|---|
| **Matrix** | Runs the same job once per value, here three jobs | At most 256 jobs per run; by default one failure cancels the rest |
| **Cache** | Keeps downloaded packages between runs | Removed after 7 days without use; 10 GB per repository by default |
| **Artifact** | Saves files from a run, to download or to pass to another job | Set `retention-days` for large ones |
| **Concurrency** | One run at a time per group | Cancel old test runs, but let a deploy finish. Only one run waits; a newer one replaces it |
| **Timeout** | Stops a stuck job | The default is 360 minutes |
| **Reusable workflow** | One workflow called by others, using `on: workflow_call` | Avoids copying the same YAML into ten repositories |

**Trap:** A cache is an optimisation and may be empty at any time. An artifact is a result. Never pass a build to the deploy job through a cache.

## 7.3 Building a Docker image

Backend applications usually ship as an image. The pipeline builds it once and pushes it to a registry:

```yaml
      - uses: docker/login-action@v4
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
      - uses: docker/build-push-action@v7
        with:
          context: .
          push: true
          tags: ghcr.io/${{ github.repository }}:${{ github.sha }}
```

- The job needs `packages: write`.
- The tag is the **commit SHA**, so you can always tell which code is running, and a rollback means deploying the previous tag.

**Trap:** Do not deploy `latest`. It changes under you, and "go back to the previous latest" has no meaning. Image names must also be lower case.

## 7.4 Staging, production and approvals

:::tip[In simple words]
Staging is the dress rehearsal. Production is opening night. Use the same costumes for both.
:::

:::note[Technical definition]
An **environment** is a place where the software runs, such as **staging** (a production-like copy for checking) and **production** (real users). In GitHub an environment can have its own secrets and protection rules.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 7.4 Staging, production and approvals" style="--w:1318px"><svg id="d871b1df29066" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 1317.78125px;" viewBox="0 0 1317.78125 199.90625" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d871b1df29066{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d871b1df29066 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d871b1df29066 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d871b1df29066 .error-icon{fill:var(--d-fill-3);}#d871b1df29066 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d871b1df29066 .edge-thickness-normal{stroke-width:1px;}#d871b1df29066 .edge-thickness-thick{stroke-width:3.5px;}#d871b1df29066 .edge-pattern-solid{stroke-dasharray:0;}#d871b1df29066 .edge-thickness-invisible{stroke-width:0;fill:none;}#d871b1df29066 .edge-pattern-dashed{stroke-dasharray:3;}#d871b1df29066 .edge-pattern-dotted{stroke-dasharray:2;}#d871b1df29066 .marker{fill:var(--d-line);stroke:var(--d-line);}#d871b1df29066 .marker.cross{stroke:var(--d-line);}#d871b1df29066 svg{font-family:Inter Variable;font-size:14px;}#d871b1df29066 p{margin:0;}#d871b1df29066 .label{font-family:Inter Variable;color:var(--d-text);}#d871b1df29066 .cluster-label text{fill:var(--d-text);}#d871b1df29066 .cluster-label span{color:var(--d-text);}#d871b1df29066 .cluster-label span p{background-color:transparent;}#d871b1df29066 .label text,#d871b1df29066 span{fill:var(--d-text);color:var(--d-text);}#d871b1df29066 .node rect,#d871b1df29066 .node circle,#d871b1df29066 .node ellipse,#d871b1df29066 .node polygon,#d871b1df29066 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d871b1df29066 .rough-node .label text,#d871b1df29066 .node .label text,#d871b1df29066 .image-shape .label,#d871b1df29066 .icon-shape .label{text-anchor:middle;}#d871b1df29066 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d871b1df29066 .rough-node .label,#d871b1df29066 .node .label,#d871b1df29066 .image-shape .label,#d871b1df29066 .icon-shape .label{text-align:center;}#d871b1df29066 .node.clickable{cursor:pointer;}#d871b1df29066 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d871b1df29066 .arrowheadPath{fill:#0b0b0b;}#d871b1df29066 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d871b1df29066 .flowchart-link{stroke:var(--d-line);fill:none;}#d871b1df29066 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d871b1df29066 .edgeLabel p{background-color:var(--d-fill-3);}#d871b1df29066 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d871b1df29066 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d871b1df29066 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d871b1df29066 .cluster text{fill:var(--d-text);}#d871b1df29066 .cluster span{color:var(--d-text);}#d871b1df29066 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d871b1df29066 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d871b1df29066 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d871b1df29066 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d871b1df29066 rect.text{fill:none;stroke-width:0;}#d871b1df29066 .icon-shape,#d871b1df29066 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d871b1df29066 .icon-shape p,#d871b1df29066 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d871b1df29066 .icon-shape .label rect,#d871b1df29066 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d871b1df29066 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d871b1df29066 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d871b1df29066 .node .neo-node{stroke:var(--d-border);}#d871b1df29066 [data-look="neo"].node rect,#d871b1df29066 [data-look="neo"].cluster rect,#d871b1df29066 [data-look="neo"].node polygon{stroke:url(#d871b1df29066-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d871b1df29066 [data-look="neo"].swimlane.cluster rect{filter:none;}#d871b1df29066 [data-look="neo"].node path{stroke:url(#d871b1df29066-gradient);stroke-width:1px;}#d871b1df29066 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d871b1df29066 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d871b1df29066 [data-look="neo"].node circle{stroke:url(#d871b1df29066-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d871b1df29066 [data-look="neo"].node circle .state-start{fill:#000000;}#d871b1df29066 [data-look="neo"].icon-shape .icon{fill:url(#d871b1df29066-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d871b1df29066 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d871b1df29066-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d871b1df29066 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d871b1df29066_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d871b1df29066_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d871b1df29066_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d871b1df29066_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d871b1df29066_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d871b1df29066_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d871b1df29066_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d871b1df29066_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d871b1df29066_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d871b1df29066_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d871b1df29066_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d871b1df29066_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M136.969,99.953L141.135,99.953C145.302,99.953,153.635,99.953,161.302,99.953C168.969,99.953,175.969,99.953,179.469,99.953L182.969,99.953" id="d871b1df29066-L_B_A_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_A_0" data-points="W3sieCI6MTM2Ljk2ODc1LCJ5Ijo5OS45NTMxMjV9LHsieCI6MTYxLjk2ODc1LCJ5Ijo5OS45NTMxMjV9LHsieCI6MTg2Ljk2ODc1LCJ5Ijo5OS45NTMxMjV9XQ==" data-look="classic" marker-end="url(#d871b1df29066_flowchart-v2-pointEnd)"></path><path d="M357.297,99.953L361.464,99.953C365.63,99.953,373.964,99.953,381.63,99.953C389.297,99.953,396.297,99.953,399.797,99.953L403.297,99.953" id="d871b1df29066-L_A_S_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_S_0" data-points="W3sieCI6MzU3LjI5Njg3NSwieSI6OTkuOTUzMTI1fSx7IngiOjM4Mi4yOTY4NzUsInkiOjk5Ljk1MzEyNX0seyJ4Ijo0MDcuMjk2ODc1LCJ5Ijo5OS45NTMxMjV9XQ==" data-look="classic" marker-end="url(#d871b1df29066_flowchart-v2-pointEnd)"></path><path d="M582.969,99.953L587.135,99.953C591.302,99.953,599.635,99.953,607.302,99.953C614.969,99.953,621.969,99.953,625.469,99.953L628.969,99.953" id="d871b1df29066-L_S_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_S_C_0" data-points="W3sieCI6NTgyLjk2ODc1LCJ5Ijo5OS45NTMxMjV9LHsieCI6NjA3Ljk2ODc1LCJ5Ijo5OS45NTMxMjV9LHsieCI6NjMyLjk2ODc1LCJ5Ijo5OS45NTMxMjV9XQ==" data-look="classic" marker-end="url(#d871b1df29066_flowchart-v2-pointEnd)"></path><path d="M742.719,99.953L746.885,99.953C751.052,99.953,759.385,99.953,767.052,99.953C774.719,99.953,781.719,99.953,785.219,99.953L788.719,99.953" id="d871b1df29066-L_C_R_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_R_0" data-points="W3sieCI6NzQyLjcxODc1LCJ5Ijo5OS45NTMxMjV9LHsieCI6NzY3LjcxODc1LCJ5Ijo5OS45NTMxMjV9LHsieCI6NzkyLjcxODc1LCJ5Ijo5OS45NTMxMjV9XQ==" data-look="classic" marker-end="url(#d871b1df29066_flowchart-v2-pointEnd)"></path><path d="M948.807,72.135L959.539,67.48C970.272,62.824,991.738,53.514,1007.9,48.858C1024.063,44.203,1034.922,44.203,1040.352,44.203L1045.781,44.203" id="d871b1df29066-L_R_P_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_R_P_0" data-points="W3sieCI6OTQ4LjgwNjcyMzc1Nzg0MywieSI6NzIuMTM0ODQ4NzU3ODQyOTd9LHsieCI6MTAxMy4yMDMxMjUsInkiOjQ0LjIwMzEyNX0seyJ4IjoxMDQ5Ljc4MTI1LCJ5Ijo0NC4yMDMxMjV9XQ==" data-look="classic" marker-end="url(#d871b1df29066_flowchart-v2-pointEnd)"></path><path d="M948.807,127.771L959.539,132.427C970.272,137.082,991.738,146.393,1022.033,151.048C1052.328,155.703,1091.453,155.703,1111.016,155.703L1130.578,155.703" id="d871b1df29066-L_R_X_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_R_X_0" data-points="W3sieCI6OTQ4LjgwNjcyMzc1Nzg0MywieSI6MTI3Ljc3MTQwMTI0MjE1NzAzfSx7IngiOjEwMTMuMjAzMTI1LCJ5IjoxNTUuNzAzMTI1fSx7IngiOjExMzQuNTc4MTI1LCJ5IjoxNTUuNzAzMTI1fV0=" data-look="classic" marker-end="url(#d871b1df29066_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_B_A_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_A_S_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_S_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_R_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(1013.203125, 44.203125)"><g class="label" data-id="L_R_P_0" transform="translate(-11.578125, -10.5)"><foreignObject width="23.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>yes</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(1013.203125, 155.703125)"><g class="label" data-id="L_R_X_0" transform="translate(-8.3359375, -10.5)"><foreignObject width="16.671875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>no</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d871b1df29066-flowchart-B-0" data-look="classic" transform="translate(72.484375, 99.953125)"><rect class="basic label-container" style="" x="-64.484375" y="-25.5" width="128.96875" height="51"></rect><g class="label" style="" transform="translate(-34.484375, -10.5)"><rect></rect><foreignObject width="68.96875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>build once</p></span></div></foreignObject></g></g><g class="node default" id="d871b1df29066-flowchart-A-1" data-look="classic" transform="translate(272.1328125, 99.953125)"><rect class="basic label-container" style="" x="-85.1640625" y="-25.5" width="170.328125" height="51"></rect><g class="label" style="" transform="translate(-55.1640625, -10.5)"><rect></rect><foreignObject width="110.328125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Artifact or image</p></span></div></foreignObject></g></g><g class="node default" id="d871b1df29066-flowchart-S-3" data-look="classic" transform="translate(495.1328125, 99.953125)"><rect class="basic label-container" style="" x="-87.8359375" y="-25.5" width="175.671875" height="51"></rect><g class="label" style="" transform="translate(-57.8359375, -10.5)"><rect></rect><foreignObject width="115.671875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Deploy to staging</p></span></div></foreignObject></g></g><g class="node default" id="d871b1df29066-flowchart-C-4" data-look="classic" transform="translate(687.84375, 99.953125)"><rect class="basic label-container" style="" x="-54.875" y="-25.5" width="109.75" height="51"></rect><g class="label" style="" transform="translate(-24.875, -10.5)"><rect></rect><foreignObject width="49.75" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Checks</p></span></div></foreignObject></g></g><g class="node default" id="d871b1df29066-flowchart-R-5" data-look="classic" transform="translate(884.671875, 99.953125)"><polygon points="91.953125,0 183.90625,-91.953125 91.953125,-183.90625 0,-91.953125" class="label-container" transform="translate(-91.453125, 91.953125)"></polygon><g class="label" style="" transform="translate(-66.453125, -10.5)"><rect></rect><foreignObject width="132.90625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Reviewer approves?</p></span></div></foreignObject></g></g><g class="node default" id="d871b1df29066-flowchart-P-7" data-look="classic" transform="translate(1179.78125, 44.203125)"><rect class="basic label-container" style="" x="-130" y="-36" width="260" height="72"></rect><g class="label" style="" transform="translate(-100, -21)"><rect></rect><foreignObject width="200" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;"><span class="nodeLabel"><p>Deploy the same artifact to production</p></span></div></foreignObject></g></g><g class="node default" id="d871b1df29066-flowchart-X-9" data-look="classic" transform="translate(1179.78125, 155.703125)"><rect class="basic label-container" style="" x="-45.203125" y="-25.5" width="90.40625" height="51"></rect><g class="label" style="" transform="translate(-15.203125, -10.5)"><rect></rect><foreignObject width="30.40625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Stop</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d871b1df29066-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d871b1df29066-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d871b1df29066-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

- **Build once, deploy many.** Rebuilding for production could give you something you never tested.
- Add **Required reviewers** to the `production` environment. The job then waits, and gets that environment's secrets only after approval.
- This manual gate turns continuous deployment into continuous **delivery**.

On the Free, Pro and Team plans, required reviewers work only in public repositories. On the Free plan the same is true of environment secrets.

## 7.5 Release strategies

| Strategy | How it works | Good | Cost |
|---|---|---|---|
| **Recreate** | Stop the old version, start the new one | Simple | Downtime |
| **Rolling** | Replace instances a few at a time | No extra environment | Both versions run together for a while |
| **Blue-green** | Two equal environments; switch all traffic at once | Rollback is a switch back | Double the resources during a release |
| **Canary** | Send a small share of users first, then more | Few users meet a bug | Needs good monitoring and traffic control |

A **feature flag** is a switch in the code that turns a feature on or off without a deployment. It separates **deploying** (the code is on the server) from **releasing** (users can see it). Remove old flags, or the code fills with dead branches.

## 7.6 Three ways back

| Way | Speed | Note |
|---|---|---|
| Turn off a feature flag | Seconds | Only if the change has a flag |
| Deploy the previous image or switch back to blue | Fast, no rebuild | `main` still contains the bug, so revert it too |
| `git revert` through the pipeline | As long as the pipeline takes | Code and live version match again |

**Roll forward** means shipping a fix instead of going back. Choose it when the cause is known and small, or when going back is impossible.

## 7.7 Database changes

Old and new code run together during a release, and a rollback brings the old code back. So the database must work with **both**. The pattern is **expand and contract** (parallel change). To rename a column `name` to `full_name`:

1. **Expand:** add `full_name`. The code writes both columns.
2. **Migrate:** copy the old rows, then read from `full_name`.
3. **Contract:** when no running version uses `name`, drop it in a later release.

**Trap:** Dropping or renaming a column in the same release as the code change means that `git revert` brings back code that asks for a column which no longer exists.

## 7.8 When a run fails

1. Open the failed step and read the **first** error, not the last.
2. Reproduce it locally with the same command and the same version.
3. Look at what differs: a file not committed, a missing secret, another version, or upper and lower case in file names (Linux cares, Windows does not).
4. Re-run with **Enable debug logging**, or set `ACTIONS_STEP_DEBUG` to `true`.
5. Only then change something. A run can be repeated for up to 30 days, at most 50 times, always on the same commit.

A **flaky test** passes and fails on the same code. Fix it or take it out of the required checks quickly: once people learn to press "re-run", a red result stops meaning anything.

## 7.9 Other tools

| | GitHub Actions | GitLab CI/CD | Jenkins |
|---|---|---|---|
| File | `.github/workflows/*.yaml` | `.gitlab-ci.yml` | `Jenkinsfile` |
| Runs on | Runner (fresh each time when GitHub hosts it; your own may keep old files) | Runner | Agent, directed by a controller |
| Order | Jobs in parallel, `needs` to wait | `stages` in order, `needs` to skip ahead | `stages` in order |
| Conditions | `if` | `rules` | `when` |
| Hosting | GitHub, or your own runners | GitLab, or your own | You run it yourself |
| Reuse | Actions, reusable workflows | `include`, components | Plugins, shared libraries |

The ideas carry over: an event, a chain of checks, an artifact, a gated deployment.

## 7.10 Measuring delivery

**DORA** is a research programme on software delivery. Its five metrics:

| Metric | Question |
|---|---|
| **Change lead time** | How long from commit to production? |
| **Deployment frequency** | How often do we deploy? |
| **Failed deployment recovery time** | How long to recover from a bad deployment? |
| **Change fail rate** | What share of deployments needs immediate repair? |
| **Deployment rework rate** | What share of deployments is unplanned, caused by an incident? |

Example: 40 deployments in a month, 2 of which needed a fix at once: the change fail rate is 2 ÷ 40 = **5%**.

**Trap:** Use them to see whether one team improves over time, not to rank teams. A target on deployment frequency alone produces many empty deployments.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [CI/CD Click Forever](https://www.youtube.com/watch?v=ySw7u7Zn_P4) by Zachary Huang, with corrections and additions.

</div>
