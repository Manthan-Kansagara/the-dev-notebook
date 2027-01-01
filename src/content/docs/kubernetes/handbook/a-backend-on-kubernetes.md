---
title: "A backend on Kubernetes"
description: "A backend on Kubernetes: a chapter of the Kubernetes handbook."
head: [{"tag":"title","content":"A backend on Kubernetes | Kubernetes notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"21. A backend on Kubernetes","order":21}
---

<nav class="doc-tabs" aria-label="Kubernetes documents" data-pagefind-ignore><a href="/kubernetes/handbook/" aria-current="true">Handbook</a><a href="/kubernetes/interview/">Interview</a><a href="/kubernetes/visual/">Visual guide</a><a href="/kubernetes/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Kubernetes 1.37 and Helm 4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kubernetes_Learning_Handbook.pdf">Handbook PDF</a></p>

This example puts the ideas together: a small FastAPI app with a ConfigMap, two replicas, three probes, resource settings, a locked-down security context, a Service and an HPA.

```python
@app.get("/healthz")          # liveness: no dependencies here
def healthz():
    return {"ok": True}

@app.get("/ready")            # readiness: can this Pod serve now?
def ready(response: Response):
    if os.getenv("NOT_READY"):
        response.status_code = 503
    return {"ready": not os.getenv("NOT_READY")}
```

```bash
cd fastapi-app
docker build -t notes-api:1.0 .
kind load docker-image notes-api:1.0 --name notes   # or: minikube image load
kubectl apply -f k8s.yaml
kubectl port-forward svc/api 8000:80
curl http://localhost:8000
```

```text
{"message":"hello from Kubernetes","pod":"api-6768fbb97c-pgpnj"}
```

Try `kubectl set env deploy/api NOT_READY=1`: the new Pod never becomes ready, so the rollout stops and the old Pods keep serving. Undo with `kubectl set env deploy/api NOT_READY-`.

| Before going live | Check |
|---|---|
| Image | Small, pinned tag, non-root |
| Config | ConfigMap and Secret, nothing baked in |
| Probes | Readiness and liveness with different jobs |
| Resources | Requests set, memory limit set |
| Availability | 2 or more replicas, spread across nodes |
| Shutdown | Handles SIGTERM |
| Data | Migrations run as a Job; database backed up |
| Observability | Logs to stdout, metrics, alerts |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Kubernetes Tutorial for Beginners](https://youtu.be/X48VuDVv0do) by TechWorld with Nana and [Kubernetes Crash Course](https://youtu.be/XuSQU5Grv1g) by KodeKloud, with corrections and additions.

</div>
