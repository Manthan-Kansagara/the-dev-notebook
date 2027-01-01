---
title: "ConfigMaps and Secrets"
description: "Settings written on a noticeboard (ConfigMap) and keys kept in a drawer (Secret), outside the application."
head: [{"tag":"title","content":"ConfigMaps and Secrets | Kubernetes notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"9. ConfigMaps and Secrets","order":9}
---

<nav class="doc-tabs" aria-label="Kubernetes documents" data-pagefind-ignore><a href="/kubernetes/handbook/" aria-current="true">Handbook</a><a href="/kubernetes/interview/">Interview</a><a href="/kubernetes/visual/">Visual guide</a><a href="/kubernetes/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Kubernetes 1.37 and Helm 4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kubernetes_Learning_Handbook.pdf">Handbook PDF</a></p>

:::tip[In simple words]
Settings written on a noticeboard (ConfigMap) and keys kept in a drawer (Secret), outside the application.
:::

:::note[Technical definition]
A **ConfigMap** holds non-secret key/value data. A **Secret** holds sensitive data, stored base64 encoded. Pods read either as environment variables or as files.
:::

Without them, changing a database URL means rebuilding the image, pushing it and redeploying.

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: mongodb-configmap
data:
  database_url: mongodb-service
---
apiVersion: v1
kind: Secret
metadata:
  name: mongodb-secret
type: Opaque
data:
  mongo-root-username: dXNlcm5hbWU=    # echo -n 'username' | base64
  mongo-root-password: cGFzc3dvcmQ=
```

```yaml
# inside a container spec
env:
  - name: ME_CONFIG_MONGODB_SERVER
    valueFrom:
      configMapKeyRef: { name: mongodb-configmap, key: database_url }
  - name: ME_CONFIG_MONGODB_ADMINPASSWORD
    valueFrom:
      secretKeyRef: { name: mongodb-secret, key: mongo-root-password }
envFrom:                      # or take every key at once
  - configMapRef: { name: mongodb-configmap }
```

| Point | Detail |
|---|---|
| Order | Create them **before** the Pods that reference them |
| `echo -n` | Without `-n` a newline is encoded into the value |
| `stringData` | Lets you write plain text in a Secret; Kubernetes encodes it |
| Updates | Mounted files refresh after a while; **environment variables do not**. Restart the Pods |
| Scope | Usable only in the same namespace |

:::caution[Good to know]{icon="add-document"}
**Base64 is not encryption.** Anyone who can read the Secret can decode it. Do not commit real Secrets to git. In production, restrict access with RBAC, turn on encryption at rest, or keep secrets in an external manager (Vault, a cloud secret manager) synced by a tool such as External Secrets Operator.
:::

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Kubernetes Tutorial for Beginners](https://youtu.be/X48VuDVv0do) by TechWorld with Nana and [Kubernetes Crash Course](https://youtu.be/XuSQU5Grv1g) by KodeKloud, with corrections and additions.

</div>
