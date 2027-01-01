---
title: "Summary"
description: "Summary: a chapter of the Kubernetes handbook."
head: [{"tag":"title","content":"Summary | Kubernetes notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"22. Summary","order":22}
---

<nav class="doc-tabs" aria-label="Kubernetes documents" data-pagefind-ignore><a href="/kubernetes/handbook/" aria-current="true">Handbook</a><a href="/kubernetes/interview/">Interview</a><a href="/kubernetes/visual/">Visual guide</a><a href="/kubernetes/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Kubernetes 1.37 and Helm 4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kubernetes_Learning_Handbook.pdf">Handbook PDF</a></p>

| Object | One line |
|---|---|
| Pod | Smallest unit: containers sharing an IP |
| Deployment | Stateless replicas with rolling updates |
| StatefulSet | Ordered Pods with their own storage |
| Service | Stable address and load balancing |
| Ingress / Gateway | HTTP routing from outside |
| ConfigMap / Secret | Configuration outside the image |
| PV / PVC / StorageClass | Storage that outlives Pods |
| Namespace | Scope for names, access and quotas |
| Helm chart | Packaged, templated YAML |

Next steps from the crash course: **CKAD** (developers), **CKA** (administrators), **CKS** (security). Then monitoring (Prometheus, Grafana), GitOps (Argo CD), autoscaling and service meshes.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Kubernetes Tutorial for Beginners](https://youtu.be/X48VuDVv0do) by TechWorld with Nana and [Kubernetes Crash Course](https://youtu.be/XuSQU5Grv1g) by KodeKloud, with corrections and additions.

</div>
