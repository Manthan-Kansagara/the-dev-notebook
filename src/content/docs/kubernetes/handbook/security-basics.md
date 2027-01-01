---
title: "Security basics"
description: "A job description (Role) and the letter giving it to a person (RoleBinding)."
head: [{"tag":"title","content":"Security basics | Kubernetes notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"18. Security basics","order":18}
---

<nav class="doc-tabs" aria-label="Kubernetes documents" data-pagefind-ignore><a href="/kubernetes/handbook/" aria-current="true">Handbook</a><a href="/kubernetes/interview/">Interview</a><a href="/kubernetes/visual/">Visual guide</a><a href="/kubernetes/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Kubernetes 1.37 and Helm 4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kubernetes_Learning_Handbook.pdf">Handbook PDF</a></p>

## 18.1 RBAC

:::tip[In simple words]
A job description (Role) and the letter giving it to a person (RoleBinding).
:::

:::note[Technical definition]
**Role-based access control** grants verbs on resources. `Role` and `RoleBinding` work in one namespace; `ClusterRole` and `ClusterRoleBinding` across the cluster. Pods act as a **ServiceAccount**.
:::

```bash
kubectl apply -f team.yaml
kubectl auth can-i list pods -n team-a \
  --as=system:serviceaccount:team-a:viewer      # yes
kubectl auth can-i delete pods -n team-a \
  --as=system:serviceaccount:team-a:viewer      # no
```

## 18.2 NetworkPolicy

By default every Pod can reach every Pod. A **NetworkPolicy** limits this, if the network plugin enforces it.

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: mongodb-allow-express
spec:
  podSelector:
    matchLabels: { app: mongodb }        # protect these
  policyTypes: [Ingress]
  ingress:
    - from:
        - podSelector:
            matchLabels: { app: mongo-express }   # allow only these
      ports:
        - port: 27017
```

On the test cluster, mongo-express still connected and a test Pod was blocked.

## 18.3 Hardening checklist

| Do | Why |
|---|---|
| Run as a non-root user, drop capabilities | Limits damage from a break-in |
| Read-only root filesystem | Attackers cannot write files |
| Pin image tags or digests, never `latest` | Repeatable and reviewable |
| Scan images | Find known flaws |
| Enforce Pod Security Standards on namespaces | Blocks privileged Pods |
| Give each app its own ServiceAccount with little access | Least privilege |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Kubernetes Tutorial for Beginners](https://youtu.be/X48VuDVv0do) by TechWorld with Nana and [Kubernetes Crash Course](https://youtu.be/XuSQU5Grv1g) by KodeKloud, with corrections and additions.

</div>
