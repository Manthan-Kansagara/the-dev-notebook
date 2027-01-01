---
title: "Namespaces"
description: "Folders in one computer: each team has its own, and two files can have the same name in different folders."
head: [{"tag":"title","content":"Namespaces | Kubernetes notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"12. Namespaces","order":12}
---

<nav class="doc-tabs" aria-label="Kubernetes documents" data-pagefind-ignore><a href="/kubernetes/handbook/" aria-current="true">Handbook</a><a href="/kubernetes/interview/">Interview</a><a href="/kubernetes/visual/">Visual guide</a><a href="/kubernetes/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Kubernetes 1.37 and Helm 4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kubernetes_Learning_Handbook.pdf">Handbook PDF</a></p>

:::tip[In simple words]
Folders in one computer: each team has its own, and two files can have the same name in different folders.
:::

:::note[Technical definition]
A **namespace** is a scope for object names inside a cluster, and the unit for access rules and resource quotas.
:::

| Built-in namespace | Holds |
|---|---|
| `default` | Your objects, if you name no namespace |
| `kube-system` | Cluster components. Leave it alone |
| `kube-public` | Data readable by everyone, such as cluster info |
| `kube-node-lease` | Node heartbeats |

| Use a namespace to | Example |
|---|---|
| Group related things | `database`, `monitoring`, `logging` |
| Separate teams | So one team cannot overwrite another's `my-app` |
| Share a cluster between stages | `staging` and `dev` using one ingress controller |
| Run blue/green | Two production versions beside shared services |
| Limit access and resources | RBAC and `ResourceQuota` per team |

| Rule | Detail |
|---|---|
| ConfigMaps and Secrets | Cannot be used across namespaces; copy them |
| Services | Can be called across namespaces: `name.namespace` |
| Not namespaced | Nodes, PersistentVolumes, StorageClasses, Namespaces |

```bash
kubectl create namespace team-a
kubectl get pods -n team-a
kubectl apply -f app.yaml -n team-a
kubectl config set-context --current --namespace=team-a   # change the default
kubectl api-resources --namespaced=false
```

The video changes the active namespace with `kubens`, from the [kubectx](https://github.com/ahmetb/kubectx) project. In files, prefer `metadata.namespace`, so the file says where it goes.

A quota in action (`team.yaml`, limit 5 Pods, asking for 8):

```text
NAME   READY   UP-TO-DATE   AVAILABLE
big    5/8     5            5
Error creating: pods "big-658b6fc888-ctq6t" is forbidden: exceeded quota:
team-a-quota, requested: pods=1, used: pods=5, limited: pods=5
```

:::caution[Good to know]{icon="add-document"}
A namespace is **not** a security wall by itself. Pods in different namespaces can still talk to each other until a NetworkPolicy says otherwise (section 18).
:::

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Kubernetes Tutorial for Beginners](https://youtu.be/X48VuDVv0do) by TechWorld with Nana and [Kubernetes Crash Course](https://youtu.be/XuSQU5Grv1g) by KodeKloud, with corrections and additions.

</div>
