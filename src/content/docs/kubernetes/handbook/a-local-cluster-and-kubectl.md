---
title: "A local cluster and kubectl"
description: "A toy cluster on your laptop, and a remote control for it."
head: [{"tag":"title","content":"A local cluster and kubectl | Kubernetes notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"3. A local cluster and kubectl","order":3}
---

<nav class="doc-tabs" aria-label="Kubernetes documents" data-pagefind-ignore><a href="/kubernetes/handbook/" aria-current="true">Handbook</a><a href="/kubernetes/interview/">Interview</a><a href="/kubernetes/visual/">Visual guide</a><a href="/kubernetes/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Kubernetes 1.37 and Helm 4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kubernetes_Learning_Handbook.pdf">Handbook PDF</a></p>

:::tip[In simple words]
A toy cluster on your laptop, and a remote control for it.
:::

:::note[Technical definition]
**minikube** and **kind** create local clusters. **kubectl** is the command line client of the API server, and works with any cluster, local or cloud.
:::

| Tool | What it is | Good for |
|---|---|---|
| **minikube** | Local cluster in a container or VM, with addons | Learning; used by both videos |
| **kind** | Cluster whose nodes are Docker containers | Testing, CI, several nodes |
| **Docker Desktop** | Built-in Kubernetes switch | Quickest if you already use it |
| **kubeadm** | Installs a real cluster on your own machines | Production, self-managed |
| **EKS, GKE, AKS** | Cloud-managed control plane | Production |

```bash
# minikube
minikube start                 # uses Docker if it is installed
minikube status
minikube service <name> --url  # reach a Service from your laptop
minikube delete

# kind
kind create cluster --name notes --config kind.yaml
kind delete cluster --name notes
```

```bash
kubectl version                # client and server versions
kubectl cluster-info
kubectl get nodes -o wide
kubectl config get-contexts    # which clusters you can talk to
kubectl config use-context kind-notes
```

A **context** is a saved pair of cluster and user. Check it before you delete anything.

:::caution[Good to know]{icon="add-document"}
The videos start minikube with `--vm-driver=hyperkit` or VirtualBox. Today the flag is `--driver`, and the Docker driver is the usual default, so no VM is needed. Keep `kubectl` within one minor version of the cluster.
:::

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Kubernetes Tutorial for Beginners](https://youtu.be/X48VuDVv0do) by TechWorld with Nana and [Kubernetes Crash Course](https://youtu.be/XuSQU5Grv1g) by KodeKloud, with corrections and additions.

</div>
