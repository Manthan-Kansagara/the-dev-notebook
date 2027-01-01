---
title: "kubectl commands"
description: "Imperative is giving orders one by one. Declarative is handing over the plan and saying \"make it so\"."
head: [{"tag":"title","content":"kubectl commands | Kubernetes notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"4. kubectl commands","order":4}
---

<nav class="doc-tabs" aria-label="Kubernetes documents" data-pagefind-ignore><a href="/kubernetes/handbook/" aria-current="true">Handbook</a><a href="/kubernetes/interview/">Interview</a><a href="/kubernetes/visual/">Visual guide</a><a href="/kubernetes/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Kubernetes 1.37 and Helm 4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kubernetes_Learning_Handbook.pdf">Handbook PDF</a></p>

## 4.1 Imperative and declarative

:::tip[In simple words]
Imperative is giving orders one by one. Declarative is handing over the plan and saying "make it so".
:::

:::note[Technical definition]
**Imperative** commands change objects directly (`kubectl create`, `scale`, `set image`). **Declarative** management keeps YAML files in version control and uses `kubectl apply`.
:::

Use imperative commands to learn and to debug. Use files for anything you want to keep.

## 4.2 The daily set

| Command | Does |
|---|---|
| `kubectl get pods -o wide` | List Pods with node and IP |
| `kubectl get all` | Common workload objects (not ConfigMaps or Secrets) |
| `kubectl describe pod <name>` | Details and **events** |
| `kubectl logs <pod> -f` | Follow the output; `--previous` shows the crashed run |
| `kubectl exec -it <pod> -- sh` | Shell inside the container |
| `kubectl apply -f file.yaml` | Create or update from a file or folder |
| `kubectl delete -f file.yaml` | Delete what the file describes |
| `kubectl port-forward svc/web 8080:80` | Reach a Service from your laptop |
| `kubectl edit deployment web` | Edit the live object |
| `kubectl get pod <name> -o yaml` | The full object, including status |
| `kubectl explain deployment.spec.strategy` | Built-in documentation for a field |
| `kubectl get events --sort-by=.lastTimestamp` | What happened recently |

```bash
kubectl run nginx --image=nginx                      # one bare Pod
kubectl create deployment web --image=nginx:1.29-alpine
kubectl create deployment web --image=nginx --dry-run=client -o yaml  # a starter file
```

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Kubernetes Tutorial for Beginners](https://youtu.be/X48VuDVv0do) by TechWorld with Nana and [Kubernetes Crash Course](https://youtu.be/XuSQU5Grv1g) by KodeKloud, with corrections and additions.

</div>
