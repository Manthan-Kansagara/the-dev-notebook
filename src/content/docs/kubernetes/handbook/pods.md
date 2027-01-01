---
title: "Pods"
description: "A pod of peas: usually one pea inside, sometimes a helper, and they share everything."
head: [{"tag":"title","content":"Pods | Kubernetes notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"6. Pods","order":6}
---

<nav class="doc-tabs" aria-label="Kubernetes documents" data-pagefind-ignore><a href="/kubernetes/handbook/" aria-current="true">Handbook</a><a href="/kubernetes/interview/">Interview</a><a href="/kubernetes/visual/">Visual guide</a><a href="/kubernetes/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Kubernetes 1.37 and Helm 4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kubernetes_Learning_Handbook.pdf">Handbook PDF</a></p>

:::tip[In simple words]
A pod of peas: usually one pea inside, sometimes a helper, and they share everything.
:::

:::note[Technical definition]
A **Pod** is the smallest object you can create. It wraps one or more containers that share one IP address and can share volumes, and are always scheduled together on one node.
:::

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: nginx
  labels:
    app: nginx
spec:
  containers:
    - name: nginx
      image: nginx:1.29-alpine
      ports:
        - containerPort: 80
```

| Fact | Why it matters |
|---|---|
| Kubernetes scales Pods, not containers | More load means more Pods |
| Each Pod gets its own IP | Pods reach each other directly |
| Pods are **ephemeral** | A replacement has a new name and IP |
| A bare Pod is not replaced if deleted | Use a Deployment |

## 6.1 More than one container

| Pattern | Use |
|---|---|
| **Sidecar** | A helper that runs beside the app: log shipper, proxy, metrics exporter |
| **Init container** | Runs to completion before the app starts: wait, migrate, prepare files |

:::caution[Good to know]{icon="add-document"}
Native sidecars (stable in **1.33**) are init containers with `restartPolicy: Always`.
:::

## 6.2 Pod states

| Status | Meaning |
|---|---|
| Pending | Not yet running: waiting for a node, a volume or the image |
| Running | At least one container is running (not necessarily ready) |
| Succeeded / Failed | All containers finished |
| CrashLoopBackOff | The container keeps exiting, and restarts are being delayed |
| ImagePullBackOff | The image cannot be downloaded |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Kubernetes Tutorial for Beginners](https://youtu.be/X48VuDVv0do) by TechWorld with Nana and [Kubernetes Crash Course](https://youtu.be/XuSQU5Grv1g) by KodeKloud, with corrections and additions.

</div>
