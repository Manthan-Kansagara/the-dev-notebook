---
title: "Kubernetes cheat sheet"
description: "Kubernetes cheat sheet: Pods, Deployments, Services, storage, Ingress, Helm and scaling."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Kubernetes documents" data-pagefind-ignore><a href="/kubernetes/handbook/">Handbook</a><a href="/kubernetes/interview/">Interview</a><a href="/kubernetes/visual/">Visual guide</a><a href="/kubernetes/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Kubernetes 1.37 and Helm 4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kubernetes_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## Architecture

| Part | One line |
|---|---|
| API server | Only entry point; checks every request |
| etcd | Stores cluster state, not app data |
| Scheduler | Picks a node for each Pod |
| Controller manager | Makes actual state match desired state |
| kubelet | Starts and watches containers on its node |
| kube-proxy | Network rules for Services |
| Runtime | containerd or CRI-O |

## Objects

| Object | One line |
|---|---|
| Pod | Containers sharing IP and volumes; ephemeral |
| ReplicaSet / Deployment | Keep N Pods / plus rolling update and rollback |
| StatefulSet | Stable names, one volume each, ordered |
| DaemonSet / Job / CronJob | One per node / run once / on a schedule |
| Service | Stable IP and DNS in front of Pods |
| Ingress / Gateway + HTTPRoute | HTTP routing from outside |
| ConfigMap / Secret | Settings / sensitive settings (base64 only) |
| PV / PVC / StorageClass | Storage / request / creates on demand |
| Namespace | Scope for names, access, quotas |

## Numbers and defaults

| Item | Value |
|---|---|
| NodePort range | 30000 to 32767 |
| Default Service type | ClusterIP |
| Rolling update `maxSurge` / `maxUnavailable` | 25% / 25% |
| Termination grace period | 30 seconds |
| Probe period / failure threshold | 10 s / 3 |
| CPU `1000m` | 1 core |
| Service DNS | `name.namespace.svc.cluster.local` |
| Built-in namespaces | default, kube-system, kube-public, kube-node-lease |

## Commands

| Task | Command |
|---|---|
| List | `kubectl get pods -o wide` |
| Details, events | `kubectl describe pod NAME` |
| Logs | `kubectl logs NAME -f --previous` |
| Shell | `kubectl exec -it NAME -- sh` |
| Apply / delete | `kubectl apply -f DIR` / `kubectl delete -f DIR` |
| Scale | `kubectl scale deploy/web --replicas=3` |
| New image | `kubectl set image deploy/web web=img:2` |
| Watch, undo, restart | `kubectl rollout status\|undo\|restart deploy/web` |
| Local access | `kubectl port-forward svc/web 8080:80` |
| Permissions | `kubectl auth can-i delete pods -n team-a` |
| Field help | `kubectl explain pod.spec.containers` |
| Starter YAML | `kubectl create deploy web --image=x --dry-run=client -o yaml` |
| Context | `kubectl config use-context NAME` |

## Helm

| Task | Command |
|---|---|
| Add repo | `helm repo add NAME URL` |
| Install | `helm install RELEASE CHART -f values.yaml` |
| Render only | `helm template RELEASE CHART` |
| Upgrade or install | `helm upgrade --install RELEASE CHART` |
| History, rollback | `helm history RELEASE` / `helm rollback RELEASE 1` |
| Remove | `helm uninstall RELEASE` |

## Deployment skeleton

```yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: api }
spec:
  replicas: 2
  selector: { matchLabels: { app: api } }
  template:
    metadata: { labels: { app: api } }
    spec:
      containers:
        - name: api
          image: my-api:1.0
          ports: [{ containerPort: 8000 }]
          envFrom: [{ configMapRef: { name: api-config } }]
          resources:
            requests: { cpu: 50m, memory: 64Mi }
            limits: { memory: 256Mi }
          readinessProbe:
            httpGet: { path: /ready, port: 8000 }
---
apiVersion: v1
kind: Service
metadata: { name: api }
spec:
  selector: { app: api }
  ports: [{ port: 80, targetPort: 8000 }]
```

## Debug by symptom

| Symptom | Look at |
|---|---|
| Pending | Events: resources, PVC, taints |
| ImagePullBackOff | Image name, tag, registry secret |
| CrashLoopBackOff | `logs --previous`, config, probes |
| OOMKilled | Memory limit |
| CreateContainerConfigError | Missing ConfigMap, Secret, key |
| Service silent | Endpoints, labels, `targetPort`, readiness |
| Fewer Pods than replicas | `get events`: quota |

## Remember

| Rule | Detail |
|---|---|
| Never rely on a Pod IP | Use the Service name |
| Secret is not encryption | RBAC and encryption at rest |
| Liveness restarts, readiness removes | Keep dependencies out of liveness |
| Ingress needs a controller | ingress-nginx is retired |
| Env vars do not refresh | Restart the Pods |
| A StatefulSet does not replicate data | Use an operator or managed database |

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Kubernetes Tutorial for Beginners](https://youtu.be/X48VuDVv0do) by TechWorld with Nana and [Kubernetes Crash Course](https://youtu.be/XuSQU5Grv1g) by KodeKloud, with corrections and additions.

</div>
