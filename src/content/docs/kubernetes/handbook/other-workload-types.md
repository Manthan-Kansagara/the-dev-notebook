---
title: "Other workload types"
description: "Other workload types: a chapter of the Kubernetes handbook."
head: [{"tag":"title","content":"Other workload types | Kubernetes notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"19. Other workload types","order":19}
---

<nav class="doc-tabs" aria-label="Kubernetes documents" data-pagefind-ignore><a href="/kubernetes/handbook/" aria-current="true">Handbook</a><a href="/kubernetes/interview/">Interview</a><a href="/kubernetes/visual/">Visual guide</a><a href="/kubernetes/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Kubernetes 1.37 and Helm 4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kubernetes_Learning_Handbook.pdf">Handbook PDF</a></p>

| Kind | Runs | Example |
|---|---|---|
| **DaemonSet** | One Pod on every node | Log collector, monitoring agent |
| **Job** | Until it succeeds, then stops | Database migration |
| **CronJob** | Jobs on a schedule | Nightly backup or report |

```yaml
apiVersion: batch/v1
kind: CronJob
metadata:
  name: report
spec:
  schedule: "0 2 * * *"            # 02:00 every day
  concurrencyPolicy: Forbid        # no overlapping runs
  jobTemplate:
    spec:
      template:
        spec:
          restartPolicy: Never
          containers:
            - name: report
              image: busybox:1.37
              command: ["sh", "-c", "date; echo report"]
```

A **Custom Resource Definition** (CRD) adds new object types, and an **operator** is a controller that acts on them. **GitOps** tools (Argo CD, Flux) apply what is in git to the cluster automatically.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Kubernetes Tutorial for Beginners](https://youtu.be/X48VuDVv0do) by TechWorld with Nana and [Kubernetes Crash Course](https://youtu.be/XuSQU5Grv1g) by KodeKloud, with corrections and additions.

</div>
