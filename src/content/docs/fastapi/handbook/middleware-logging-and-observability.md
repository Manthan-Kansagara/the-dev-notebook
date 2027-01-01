---
title: "Middleware, Logging and Observability"
description: "Middleware, Logging and Observability: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Middleware, Logging and Observability | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"15. Middleware, Logging and Observability","order":16}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. Executed with FastAPI 0.168.4, prometheus-client and OpenTelemetry SDK 1.46.2. The course slides and repository do not cover this topic.

## 15.1 Learning objectives

- Write and order middleware.
- Produce structured logs with request IDs.
- Expose health checks and metrics.
- Trace a request with OpenTelemetry.
- Diagnose a production problem.

## 15.2 Concepts

### 15.2.1 Middleware

Middleware wraps the whole application: it sees each request before routing and each response after it. Use it for concerns that apply to **every** request. Rules about particular routes belong in dependencies (chapter 6).

The **last added middleware is outermost**.

```text
request -> second-added -> first-added -> router -> endpoint
response <- second-added <- first-added <-
```

| Kind | Form | Note |
|---|---|---|
| Function | `@app.middleware("http")` with `call_next` | Easy; some context and streaming limitations |
| Pure ASGI | class with `__call__(scope, receive, send)` | More code, most control |
| Built in | `GZipMiddleware`, `TrustedHostMiddleware`, `HTTPSRedirectMiddleware`, `CORSMiddleware` | Use before writing your own |

### 15.2.2 The three signals

| Signal | Answers | Example |
|---|---|---|
| Logs | What happened in this request? | An error with a stack trace |
| Metrics | How much, how often, how slow? | Error rate, 95th percentile latency |
| Traces | Where did the time go? | 20 ms database, 3 s model call |

**Observability** means being able to ask new questions about a running system from these signals.

### 15.2.3 Structured logging

Write one JSON object per event, so tools can filter by field. Attach a **request ID** to every line of a request and return it to the client. A `ContextVar` carries it without passing it through every function; each request has its own value.

Never log passwords, tokens, cookies, `Authorization` headers or full bodies. Log to standard output and let the platform collect it.

### 15.2.4 Health checks

| Check | Question | On failure |
|---|---|---|
| Liveness | Is the process alive? | Restart it |
| Readiness | Can it serve now? | Stop sending traffic |

Do not put the database in **liveness**: a database outage would restart every instance and make things worse.

### 15.2.5 Metrics

A **counter** only increases; a **histogram** records a distribution. Watch rate, errors and duration for each route. Labels must have few values: use the route **template** `/items/{item_id}`, never the actual path or a user id.

### 15.2.6 OpenTelemetry

OpenTelemetry is the vendor-neutral standard for traces, metrics and logs. FastAPI now has support built in: with `fastapi[standard]` installed, set these to export:

```bash
export FASTAPI_OTEL_AUTO_CONFIGURE=true
export OTEL_SERVICE_NAME=my-api
export OTEL_EXPORTER_OTLP_ENDPOINT=http://collector:4318
```

> **Not run:** needs an OpenTelemetry collector.

The export settings are from the documentation and were not run. `FastAPI(telemetry={...})` configures it in code. The older `opentelemetry-instrumentation-fastapi` package appears in many tutorials; you do not need it for the spans below.

## 15.3 Syntax: middleware order

*Newly created teaching example* · Executed and verified

```python title="order.py"
"""In which order does middleware run?"""
from fastapi import FastAPI, Request

events: list[str] = []
app = FastAPI()

def layer(name: str):
    async def middleware(request: Request, call_next):
        events.append(f"{name} in")
        response = await call_next(request)
        events.append(f"{name} out")
        return response
    return middleware

app.middleware("http")(layer("first-added"))
app.middleware("http")(layer("second-added"))

@app.get("/")
def home():
    events.append("endpoint")
    return {}
```

### Real output (run on 24 December 2026)

```text
second-added in
first-added in
endpoint
first-added out
second-added out
```

The test confirms `second-added in` happens first and its `out` happens last.

## 15.4 Repository code walkthrough

The course's Project 4 adds a health route:

[See the course code: Project 4/TodoApp/main.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%204/TodoApp/main.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

| Observation | Improvement |
|---|---|
| `/healthy` is a liveness check only | Add readiness that checks the database |
| No logging anywhere | Request and error logs |
| `except:` in Project 5 page routes swallows errors | Log with `log.exception` and catch narrowly |
| No request ID or metrics | Middleware as below |

## 15.5 Practical implementation

*Production-oriented example* · Executed and verified

```python title="app.py"
"""Request IDs, structured logs, metrics, health checks and tracing."""
import json
import logging
import time
from contextvars import ContextVar
from uuid import uuid4

from fastapi import FastAPI, Request, Response
from prometheus_client import CONTENT_TYPE_LATEST, Counter, Histogram, generate_latest
from starlette.datastructures import Headers, MutableHeaders

request_id: ContextVar[str] = ContextVar("request_id", default="-")

class JsonFormatter(logging.Formatter):
    def format(self, record):
        data = {"level": record.levelname, "logger": record.name,
                "message": record.getMessage(), "request_id": request_id.get(),
                **getattr(record, "fields", {})}
        if record.exc_info:
            data["exception"] = self.formatException(record.exc_info)
        return json.dumps(data)

log = logging.getLogger("api")
handler = logging.StreamHandler()
handler.setFormatter(JsonFormatter())
log.addHandler(handler)
log.setLevel(logging.INFO)

REQUESTS = Counter("http_requests_total", "Requests", ["method", "route", "status"])
LATENCY = Histogram("http_request_seconds", "Latency", ["method", "route"])

class Observe:
    """Pure ASGI middleware: works with streaming and keeps context variables."""

    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http":
            return await self.app(scope, receive, send)
        incoming = Headers(scope=scope).get("x-request-id", "")
        rid = incoming if incoming.isalnum() and len(incoming) <= 64 else uuid4().hex
        token = request_id.set(rid)
        status = 500                                  # if nothing gets sent
        started = time.perf_counter()

        async def wrapped(message):
            nonlocal status
            if message["type"] == "http.response.start":
                status = message["status"]
                MutableHeaders(scope=message)["X-Request-ID"] = rid
            await send(message)

        try:
            await self.app(scope, receive, wrapped)
        except Exception:
            log.exception("unhandled error")
            raise
        finally:
            seconds = time.perf_counter() - started
            route = getattr(scope.get("route"), "path", "unmatched")
            REQUESTS.labels(scope["method"], route, status).inc()
            LATENCY.labels(scope["method"], route).observe(seconds)
            log.info("request", extra={"fields": {
                "method": scope["method"], "route": route, "status": status,
                "ms": round(seconds * 1000, 1)}})
            request_id.reset(token)

app = FastAPI()
app.add_middleware(Observe)
ready = {"database": True}

@app.get("/items/{item_id}")
def item(item_id: int):
    log.info("loading item")                          # carries the request id
    return {"id": item_id}

@app.get("/boom")
def boom():
    raise RuntimeError("database exploded")

@app.get("/health/live")
def live():
    return {"status": "alive"}

@app.get("/health/ready")
def readiness(response: Response):
    if not all(ready.values()):
        response.status_code = 503
    return ready

@app.get("/metrics", include_in_schema=False)
def metrics():
    return Response(generate_latest(), media_type=CONTENT_TYPE_LATEST)
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /items/5  ->  200
    {"id":5}
GET /boom  ->  500
    Internal Server Error
GET /health/ready  ->  503
    {"database":false}
GET /health/live  ->  200
    {"status":"alive"}
GET /metrics  ->  200
    # HELP python_gc_objects_collected_total Objects collected during gc \n # TYPE python_gc_objects_collected_total counter \n python_gc_objects_collecte ...
```

```python title="test_chapter.py"
from fastapi.testclient import TestClient

import app as obs
import order

def test_observability():
    c = TestClient(obs.app, raise_server_exceptions=False)
    r = c.get("/items/5", headers={"X-Request-ID": "abc123"})
    assert r.headers["x-request-id"] == "abc123"
    assert c.get("/items/5", headers={"X-Request-ID": "bad id!"}).headers["x-request-id"] != "bad id!"
    boom = c.get("/boom")
    assert boom.status_code == 500 and "x-request-id" not in boom.headers
    obs.ready["database"] = False
    assert c.get("/health/ready").status_code == 503
    assert c.get("/health/live").status_code == 200
    text = c.get("/metrics").text
    assert 'route="/items/{item_id}",status="200"' in text
    assert 'route="/boom",status="500"' in text

def test_order():
    order.events.clear()
    TestClient(order.app).get("/")
    assert order.events == ["second-added in", "first-added in", "endpoint",
                            "first-added out", "second-added out"]
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 2 passed in 0.43s)

```text
test_chapter.py::test_observability PASSED
test_chapter.py::test_order PASSED
```

A request log line, as captured:

```json
{"level": "INFO", "logger": "api", "message": "request", "request_id": "abc123",
 "method": "GET", "route": "/items/{item_id}", "status": 200, "ms": 4.3}
```

**An important detail.** For `/boom`, the log shows the traceback and status 500, but the client's 500 response has **no** `X-Request-ID`: it is produced by Starlette's outermost error handler, outside this middleware. To include the id, register an `Exception` handler that adds it (chapter 5).

An incoming ID is accepted only if short and alphanumeric, so a client cannot inject text into logs. Protect `/metrics` or expose it only internally. With several worker processes each has its own counters; use the client library's multiprocess mode or scrape each instance.

## 15.6 Traces

*Newly created teaching example* · Executed and verified

```python title="tracing.py"
"""FastAPI's built-in OpenTelemetry spans, printed to the console."""
from fastapi import FastAPI
from fastapi.testclient import TestClient
from opentelemetry import trace
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import ConsoleSpanExporter, SimpleSpanProcessor

provider = TracerProvider()
provider.add_span_processor(SimpleSpanProcessor(ConsoleSpanExporter(
    formatter=lambda span: f"span: {span.name} ({span.kind.name})\n")))
trace.set_tracer_provider(provider)
tracer = trace.get_tracer("demo")

app = FastAPI()

@app.get("/answer")
def answer():
    with tracer.start_as_current_span("retrieve documents"):
        pass
    return {}

if __name__ == "__main__":
    TestClient(app).get("/answer")
```

### Real output (run on 24 December 2026)

```text
span: fastapi.dependencies (INTERNAL)
span: retrieve documents (INTERNAL)
span: fastapi.endpoint (INTERNAL)
span: fastapi.serialization (INTERNAL)
span: GET /answer (SERVER)
```

Output:

```text
span: fastapi.dependencies (INTERNAL)
span: retrieve documents (INTERNAL)
span: fastapi.endpoint (INTERNAL)
span: fastapi.serialization (INTERNAL)
span: GET /answer (SERVER)
```

Only `retrieve documents` was written by hand. In a tracing tool these appear as a timeline nested under the request.

## 15.7 Common mistakes and best practices

| Mistake | Better |
|---|---|
| `print` debugging in production | Logging with levels |
| Raw paths as metric labels | Route templates |
| Logging secrets | Allow-list the fields |
| Alerting on every error | Alert on user impact |
| Averages only | Percentiles |
| Reading the body in middleware | Avoid; it affects streaming and memory |

## 15.8 Tools and alternatives

| Tool | Use | Note |
|---|---|---|
| structlog, loguru | Friendlier logging | Optional |
| Prometheus and Grafana | Metrics and dashboards | Very worth learning |
| OpenTelemetry Collector | Receive and forward telemetry | |
| Sentry | Error tracking | Scrub personal data |
| Jaeger, Tempo | Trace storage | |

These servers were not run.

## 15.9 Real-world engineering

**A debugging routine:** check the metrics to see which route and when; find traces for slow requests; read logs for one request ID; compare with the last deployment.

Define a **service level objective**, for example 99.9% of requests succeed, and alert when the budget burns quickly.

**GenAI link:** record model name, token counts, latency, cost and tool calls on spans. Store prompts and answers only with consent and a retention rule.

## 15.10 Interview questions

**Interview question 15.I1 (Beginner).** What is middleware?

*Answer:* Code that runs around every request.

**Interview question 15.I2 (Beginner).** What is the difference between logs and metrics?

*Answer:* Events versus numbers over time.

**Interview question 15.I3 (Intermediate).** When several middlewares are added to an application, which one runs first?

*Answer:* The last added.

**Interview question 15.I4 (Intermediate).** What is the difference between a liveness check and a readiness check?

*Answer:* Restart versus stop traffic.

**Interview question 15.I5 (Advanced).** Why would you write pure ASGI middleware instead of using BaseHTTPMiddleware?

*Answer:* It handles streaming and context without wrapping the response.

**Interview question 15.I6 (Advanced).** What is high cardinality in metrics, and why is it a problem?

*Answer:* Too many label values, which multiplies stored series.

**Interview question 15.I7 (Scenario).** The 99th percentile latency has doubled but the median is unchanged. What does that tell you?

*Answer:* A slow path for few requests: look at traces for one dependency, pool waits or cold caches.

**Interview question 15.I8 (Confusing).** What is the difference between middleware and a dependency?

*Answer:* All requests versus declared routes.

**Interview question 15.I9 (Repository).** In the course repository, why could a bug in Project 5 go unnoticed?

*Answer:* Bare `except` and no logs.

## 15.11 FAQs

**FAQ 15.F1.** Does BaseHTTPMiddleware still work in current FastAPI?

*Answer:* Yes, `@app.middleware` uses it.

**FAQ 15.F2.** Is a request ID the same thing as a trace ID?

*Answer:* No; you can log both.

## 15.12 Practice exercises

**Practice question 15.P1 (Basic).** Write middleware that adds a response header with the processing time.

**Practice question 15.P2 (Basic).** Which kind of observability signal shows an error rate?

**Practice question 15.P3 (Debugging).** Your metrics system reports thousands of separate time series for one API. Why?

**Practice question 15.P4 (Code correction).** What is wrong with log.info(f"login {username} {password}"), and how do you correct it?

**Practice question 15.P5 (Implementation).** Add a readiness endpoint that runs SELECT 1 against the database.

**Practice question 15.P6 (Realistic task).** Write three alerts that you would set up for the Todo API.

## 15.13 Solutions

**Solution to practice question 15.P1.** In the wrapper, add `X-Process-Time` when the response starts.

**Solution to practice question 15.P2.** Metrics.

**Solution to practice question 15.P3.** A label such as the raw path or user id.

**Solution to practice question 15.P4.** `log.info("login", extra={"fields": {"user": username}})`

**Solution to practice question 15.P5.** Execute `text("SELECT 1")` with a short timeout; return 503 on failure.

**Solution to practice question 15.P6.** 5xx ratio above a limit for 5 minutes; p95 latency; readiness failing.

These solutions were not run.

## 15.14 Chapter summary

- Middleware for global concerns; order matters.
- JSON logs with request IDs and no secrets.
- Separate liveness and readiness.
- Low-cardinality metrics; traces for time.

## 15.15 Verification report

| Item | Status |
|---|---|
| Observability app, order, built-in tracing | Executed |
| OTLP export, external tools, solutions | Not run |

## 15.16 References

- [FastAPI: middleware](https://fastapi.tiangolo.com/tutorial/middleware/)
- [FastAPI: advanced middleware](https://fastapi.tiangolo.com/advanced/middleware/)
- [FastAPI: OpenTelemetry](https://fastapi.tiangolo.com/advanced/opentelemetry/)
- [OpenTelemetry Python](https://opentelemetry.io/docs/languages/python/)
- [Prometheus Python client](https://prometheus.github.io/client_python/)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
