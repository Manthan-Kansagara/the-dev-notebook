---
title: "Concurrency and Async"
description: "Concurrency and Async: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Concurrency and Async | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"2. Concurrency and Async","order":3}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. Measurements: Windows 11, 16 logical CPUs, Python 3.11.9, FastAPI 0.168.4, Starlette 1.11.2, Uvicorn 0.58.0, HTTPX 0.29.0, SQLAlchemy 2.1.10. Your timings will differ a little; the ratios are the lesson.

The course slides write `async def` in every endpoint from slide 31 onwards and never explain it. The course repository does the same, and in Project 3 to 5 it makes the application slower. This chapter explains why and how to fix it.

## 2.1 Learning objectives

After this chapter you should be able to:

- Explain concurrency, parallelism, coroutines and the event loop.
- Choose correctly between `def` and `async def`.
- Recognise blocking code and measure its effect.
- Call several services concurrently with timeouts, limits and error handling.
- Handle race conditions in async code.

## 2.2 Concepts

### 2.2.1 The problem

A web request spends most of its life **waiting**: for a database, another service, a disk or an LLM. If the server does nothing else while it waits, ten users each needing one second take ten seconds.

| Term | Meaning | Analogy |
|---|---|---|
| **Concurrency** | Several tasks in progress, taking turns | One waiter serving many tables |
| **Parallelism** | Several tasks executing at the same instant | Several cooks |
| **I/O-bound** | Time goes on waiting | Waiting for the oven |
| **CPU-bound** | Time goes on computing | Chopping vegetables |

Concurrency helps I/O-bound work. CPU-bound work needs parallelism.

### 2.2.2 Three ways to run things at once

| Model | Who switches | Cost per task | Good for | Weakness |
|---|---|---|---|---|
| Processes | Operating system | High (own memory) | CPU work | Data must be copied between them |
| Threads | Operating system, at any moment | Medium | Blocking I/O libraries | Races; the GIL limits CPU work |
| Coroutines | Your code, only at `await` | Very low | Large numbers of waiting tasks | One blocking call stops them all |

The **GIL** (global interpreter lock) lets one thread at a time run Python bytecode in a standard CPython process. Threads still help with I/O because the lock is released while waiting. CPython has offered an optional **free-threaded** build without the GIL since 3.13. It is not the default, and this handbook does not assume it.

### 2.2.3 Coroutines, await and the event loop

A function declared with `async def` is a **coroutine function**. Calling it does not run it; it returns a **coroutine object** that runs when awaited. The **event loop** is a scheduler in one thread. It runs a coroutine until that coroutine reaches an `await` that has to wait, then runs another.

```text
event loop thread:  [A runs][B runs][C runs]      [A resumes][C resumes][B resumes]
waiting on I/O:             A ~~~~~~~~~~~~~~~~~~~~^
                                    B ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^
                                            C ~~~~~~~~~~~~~~~~^
```

This is **cooperative** scheduling. `await` is the only place the loop can switch. `time.sleep(1)` has no `await`, so nothing else runs for that second.

| Syntax | Meaning | Returns |
|---|---|---|
| `await x` | Wait for `x`, letting others run | The result of `x` |
| `asyncio.run(main())` | Start a loop and run one coroutine | Its result |
| `asyncio.create_task(c)` | Schedule `c` to run now | A `Task` |
| `asyncio.gather(a, b)` | Run together, collect results | A list, in argument order |
| `asyncio.TaskGroup()` | Run together as one unit | Results through each task |
| `asyncio.timeout(s)` | Cancel the block after `s` seconds | Raises `TimeoutError` |
| `asyncio.to_thread(f, x)` | Run blocking `f(x)` in a thread | An awaitable |

`TaskGroup` and `asyncio.timeout` need Python 3.11; `to_thread` needs 3.9. Do not call `asyncio.run` inside an endpoint: a loop is already running there.

### 2.2.4 How FastAPI runs your code

FastAPI follows one rule for endpoints **and** dependencies:

| You write | FastAPI runs it | Use it when |
|---|---|---|
| `async def` | Directly on the event loop | Everything slow inside is awaited |
| `def` | In a worker thread, and awaits the thread | It calls blocking libraries |

The FastAPI documentation's advice is: if you do not know, use `def`. A plain helper function that you call yourself gets no special treatment; calling a blocking helper from `async def` still blocks.

```text
                        request
                           |
             is the path operation async def?
              /                              \
            yes                               no
   runs on the event loop            borrows a worker thread
   (must never block)                (40 by default per process)
```

## 2.3 Syntax and basic examples

### 2.3.1 Level 1: three kinds of endpoint

*Newly created teaching example* · Executed and verified

```python title="level1_three_endpoints.py"
import asyncio
import time

from fastapi import FastAPI

app = FastAPI()

@app.get("/blocking")
async def blocking():
    time.sleep(1)              # WRONG: freezes the event loop
    return {"ok": True}

@app.get("/threadpool")
def threadpool():
    time.sleep(1)              # fine: FastAPI runs this in a worker thread
    return {"ok": True}

@app.get("/awaiting")
async def awaiting():
    await asyncio.sleep(1)     # fine: gives the loop back while waiting
    return {"ok": True}

@app.get("/ping")
async def ping():
    return {"pong": True}
```

### Real output: measured with measure.py against this server (24 December 2026)

```text
 10 x /blocking     10.1 s
 10 x /threadpool    1.0 s
 10 x /awaiting      1.0 s
 80 x /threadpool    2.1 s
 80 x /awaiting      1.8 s
/ping while /blocking runs: 0.81 s
/ping while /threadpool runs: 0.00 s
```

Run it with `uvicorn level1_three_endpoints:app --port 8766`, then run this measuring script in a second terminal:

```python title="measure.py"
"""Run while the Level 1 server is listening on port 8766."""
import asyncio
import time

import httpx

BASE = "http://127.0.0.1:8766"

async def burst(client, path, count):
    start = time.perf_counter()
    await asyncio.gather(*(client.get(path) for _ in range(count)))
    print(f"{count:>3} x {path:<12} {time.perf_counter() - start:5.1f} s")

async def ping_during(client, path):
    slow = asyncio.create_task(client.get(path))
    await asyncio.sleep(0.2)            # let the slow request start
    start = time.perf_counter()
    await client.get("/ping")
    print(f"/ping while {path} runs: {time.perf_counter() - start:4.2f} s")
    await slow

async def main():
    limits = httpx.Limits(max_connections=200)
    async with httpx.AsyncClient(base_url=BASE, timeout=60, limits=limits) as client:
        for path in ("/blocking", "/threadpool", "/awaiting"):
            await burst(client, path, 10)
        for path in ("/threadpool", "/awaiting"):
            await burst(client, path, 80)
        for path in ("/blocking", "/threadpool"):
            await ping_during(client, path)

asyncio.run(main())
```

### Real output (run on 24 December 2026)

```text
 10 x /blocking     10.1 s
 10 x /threadpool    1.0 s
 10 x /awaiting      1.0 s
 80 x /threadpool    2.1 s
 80 x /awaiting      1.8 s
/ping while /blocking runs: 0.81 s
/ping while /threadpool runs: 0.00 s
```

Measured output:

```text
 10 x /blocking     10.1 s
 10 x /threadpool    1.0 s
 10 x /awaiting      1.1 s
 80 x /threadpool    2.2 s
 80 x /awaiting      2.2 s
/ping while /blocking runs: 0.79 s
/ping while /threadpool runs: 0.01 s
```

Read the results:

- **Blocking in `async def` serialises everything.** Ten one-second requests took ten seconds.
- It also delays **unrelated** endpoints: `/ping` had to wait for the rest of the slow request.
- `def` and a true `await` both finished ten requests in about one second.
- The 80-request lines cannot compare the two, because `/awaiting` was just as slow. The client and connection set-up over a real socket probably dominate. The next experiment isolates the thread limit.

### 2.3.2 The thread pool limit

*Newly created teaching example* · Executed and verified

```python title="pool_limit.py"
"""How many sync endpoints can run at once? Measured inside one process."""
import asyncio
import threading
import time
from contextlib import asynccontextmanager

import anyio.to_thread
import httpx
from fastapi import FastAPI

def build(tokens: int | None):
    @asynccontextmanager
    async def lifespan(app):
        if tokens:
            anyio.to_thread.current_default_thread_limiter().total_tokens = tokens
        yield

    app = FastAPI(lifespan=lifespan)
    lock, state = threading.Lock(), {"now": 0, "peak": 0}

    @app.get("/work")
    def work():
        with lock:
            state["now"] += 1
            state["peak"] = max(state["peak"], state["now"])
        time.sleep(0.5)
        with lock:
            state["now"] -= 1

    return app, state

async def run(tokens):
    app, state = build(tokens)
    async with app.router.lifespan_context(app):
        limit = anyio.to_thread.current_default_thread_limiter().total_tokens
        transport = httpx.ASGITransport(app=app)
        async with httpx.AsyncClient(transport=transport, base_url="http://t") as c:
            start = time.perf_counter()
            await asyncio.gather(*(c.get("/work") for _ in range(80)))
            print(f"limit={limit:>3.0f}  peak running={state['peak']:>3}  "
                  f"80 requests of 0.5 s: {time.perf_counter() - start:.1f} s")

if __name__ == "__main__":
    asyncio.run(run(None))
    asyncio.run(run(100))
```

### Real output (run on 24 December 2026)

```text
limit= 40  peak running= 40  80 requests of 0.5 s: 1.0 s
limit=100  peak running= 80  80 requests of 0.5 s: 0.5 s
```

```text
limit= 40  peak running= 40  80 requests of 0.5 s: 1.1 s
limit=100  peak running= 80  80 requests of 0.5 s: 0.6 s
```

With default settings at most 40 synchronous calls ran at once; the other 40 waited. The limit belongs to AnyIO, which Starlette uses, and applies per process. Sync dependencies share it.

Raising the number is not a free speed-up. If each thread needs a database connection and the pool has fewer, threads just queue for connections instead (chapter 10).

### 2.3.3 CPU-bound work

*Newly created teaching example* · Executed and verified

```python title="cpu_demo.py"
import time
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor

def count_primes(limit: int = 400_000) -> int:
    return sum(all(n % d for d in range(2, int(n**0.5) + 1)) for n in range(2, limit))

def timed(label, executor=None, jobs=4):
    start = time.perf_counter()
    if executor is None:
        [count_primes() for _ in range(jobs)]
    else:
        with executor(max_workers=jobs) as pool:
            list(pool.map(count_primes, [400_000] * jobs))
    print(f"{label:<10} {time.perf_counter() - start:4.2f} s")

if __name__ == "__main__":
    import os
    print("CPUs:", os.cpu_count())
    timed("one by one")
    timed("threads", ThreadPoolExecutor)
    timed("processes", ProcessPoolExecutor)
```

### Real output (run on 24 December 2026)

```text
CPUs: 16
one by one 3.53 s
threads    3.37 s
processes  1.42 s
```

```text
CPUs: 16
one by one 4.82 s
threads    4.82 s
processes  1.95 s
```

Four threads gave **no** improvement. Four processes were about 2.5 times faster, less than four because starting processes and passing data has a cost. The `if __name__ == "__main__"` guard is required for process pools on Windows.

In a web service, do not run long CPU work inside a request. Send it to a worker process or a task queue (chapter 18).

## 2.4 Repository code walkthrough

*Original repository implementation* · `Project 4/TodoApp/routers/todos.py`

[See the course code: Project 5/TodoApp/routers/todos.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%205/TodoApp/routers/todos.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

**What happens.** The endpoint is `async def`, but `db.query(...).all()` is a **synchronous** SQLAlchemy call with no `await`. It runs on the event loop, and every other request waits until the database answers. With a small local SQLite file this is hard to notice. With a database across a network it is not.

**Request flow as written:** request → event loop → `get_db` (a sync generator, run in a thread) → `get_current_user` (async, on the loop) → `read_all` **on the loop**, where the query blocks → response.

### 2.4.1 Measuring it on your code

*Newly created teaching example* · Executed and verified. The script copies Project 4, adds an artificial 0.2 second delay to each SQL statement to imitate a slow database, replaces the logged-in user, and sends 10 requests together. It runs `read_all` first as written, then changed to `def`.

```python
@event.listens_for(engine, "before_cursor_execute")
def slow(*args):
    time.sleep(0.2)
```

> Excerpt of repo_blocking_demo.py, which was run; its output follows below.

### Real output (24 December 2026)

```text
async read_all   10 requests:  2.1 s  statuses [200]
def read_all     10 requests:  0.3 s  statuses [200]
```

```text
async read_all   10 requests:  2.1 s  statuses [200]
def read_all     10 requests:  0.3 s  statuses [200]
```

The full script is `code/repo_blocking_demo.py`; its arguments are the mode (`async` or `def`), the path to `Project 4/TodoApp` and a scratch folder. The delay is simulated: the result shows the mechanism, not your production numbers.

### 2.4.2 The other places

| Location | Blocking work inside `async def` |
|---|---|
| All `todos.py`, `admin.py`, `users.py` routes | Synchronous queries and commits |
| `auth.py` `create_user` | Password hashing and a commit |
| `auth.py` `login_for_access_token` | Query and password verification |
| `users.py` `change_password` | One verification and one new hash |
| Project 5 page routes | Synchronous queries |

Password hashing is slow **on purpose**. One bcrypt verification with the course repository's library took **0.19 s** on the test machine. Inside `async def`, each login attempt freezes the whole process for that long, so a burst of logins stalls every user.

### 2.4.3 The fix

*Corrected repository implementation* · Executed and verified

```python
@router.get("/", status_code=status.HTTP_200_OK)
def read_all(user: user_dependency, db: db_dependency):    # was: async def
    return db.query(Todos).filter(Todos.owner_id == user.get('id')).all()
```

> This change was applied to a copy of the project and measured (def read_all).

The snippet also drops the `if user is None` check, which can never run because `get_current_user` already raises 401. Separately, on a copy of Project 4, I changed only the `async def` keyword to `def` in all 12 router functions other than `get_current_user`, and its **27 tests still passed**.

Project 5's page routes call `await get_current_user(...)` themselves, so they need that call restructured before they can become `def`.

The other valid fix is to stay `async def` and use an async database driver with `AsyncSession` (chapter 9). Do not mix the two halfway.

### 2.4.4 What is already right

- `get_db` is a plain generator, so FastAPI runs it in a thread.
- `health_check` in `main.py` is `def`.
- `test_auth.py` tests the async `get_current_user` with `@pytest.mark.asyncio`.

## 2.5 Practical implementation

### 2.5.1 Level 2: a dashboard that calls three services

*Newly created teaching example* · Executed and verified. The downstream services are simulated with 0.3 s delays.

```python title="level2_dashboard.py"
"""Call three downstream services: one after another, then concurrently."""
import asyncio
from contextlib import asynccontextmanager
from typing import Annotated

import httpx
from fastapi import Depends, FastAPI, Request

async def fake_upstream(request: httpx.Request) -> httpx.Response:
    await asyncio.sleep(0.3)                       # simulated network delay
    return httpx.Response(200, json={"source": request.url.path.strip("/")})

@asynccontextmanager
async def lifespan(app: FastAPI):
    # One client for the whole application, so connections are reused.
    async with httpx.AsyncClient(base_url="http://upstream",
                                 transport=httpx.MockTransport(fake_upstream)) as client:
        app.state.client = client
        yield

app = FastAPI(lifespan=lifespan)

def get_client(request: Request) -> httpx.AsyncClient:
    return request.app.state.client

Client = Annotated[httpx.AsyncClient, Depends(get_client)]
PATHS = ("/user", "/orders", "/offers")

@app.get("/dashboard/sequential")
async def sequential(client: Client):
    return [(await client.get(path)).json() for path in PATHS]

@app.get("/dashboard/concurrent")
async def concurrent(client: Client):
    responses = await asyncio.gather(*(client.get(path) for path in PATHS))
    return [r.json() for r in responses]
```

### Real output (run on 24 December 2026)

```text
GET /dashboard/sequential -> 200 in 0.9 s
    [{"source":"user"},{"source":"orders"},{"source":"offers"}]
GET /dashboard/concurrent -> 200 in 0.3 s
    [{"source":"user"},{"source":"orders"},{"source":"offers"}]
```

```text
sequential  200 0.9 s
concurrent  200 0.3 s
```

`await` alone does not make work concurrent: awaiting inside a loop runs one call after another. `gather` starts all three, so the total is the slowest one, not the sum. Only do this when the calls do not depend on each other.

The `lifespan` function runs setup before the application starts and cleanup after it stops. It is the right home for a shared client, which reuses connections; a new client per request does not.

### 2.5.2 Level 3: timeouts, limits and partial failure

*Production-oriented example* · Executed and verified against a fake upstream

```python title="level3_dashboard.py"
"""Concurrent fan-out with limits, timeouts and partial failure."""
import asyncio
import logging
from contextlib import asynccontextmanager
from typing import Annotated

import httpx
from fastapi import Depends, FastAPI, HTTPException, Request

log = logging.getLogger("dashboard")
TOTAL_TIMEOUT = 2.0          # seconds for the whole endpoint
MAX_IN_FLIGHT = 20           # upstream calls at once, per process

class Upstream:
    """One shared HTTP client plus a cap on concurrent calls."""

    def __init__(self, client: httpx.AsyncClient):
        self.client = client
        self.slots = asyncio.Semaphore(MAX_IN_FLIGHT)

    async def get_json(self, path: str):
        async with self.slots:
            response = await self.client.get(path)
        response.raise_for_status()
        return response.json()

@asynccontextmanager
async def lifespan(app: FastAPI):
    async with httpx.AsyncClient(base_url="http://upstream.internal",
                                 timeout=httpx.Timeout(1.0, connect=0.5)) as client:
        app.state.upstream = Upstream(client)
        yield

app = FastAPI(lifespan=lifespan)

def get_upstream(request: Request) -> Upstream:
    return request.app.state.upstream

async def optional(upstream: Upstream, path: str):
    """A failure here must not fail the page, so it is handled here."""
    try:
        return await upstream.get_json(path)
    except (httpx.HTTPError, ValueError):
        log.warning("optional upstream %s failed", path, exc_info=True)
        return None

@app.get("/dashboard/{user_id}")
async def dashboard(user_id: int,
                    upstream: Annotated[Upstream, Depends(get_upstream)]):
    try:
        async with asyncio.timeout(TOTAL_TIMEOUT):
            async with asyncio.TaskGroup() as group:
                user = group.create_task(upstream.get_json(f"/users/{user_id}"))
                orders = group.create_task(upstream.get_json(f"/orders/{user_id}"))
                offers = group.create_task(optional(upstream, f"/offers/{user_id}"))
    except* (httpx.TimeoutException, TimeoutError):
        raise HTTPException(504, "An upstream service timed out")
    except* httpx.HTTPError:
        raise HTTPException(502, "An upstream service failed")

    return {"user": user.result(), "orders": orders.result(),
            "offers": offers.result() or [], "degraded": offers.result() is None}
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /dashboard/1  ->  200
    {"user":["users"],"orders":["orders"],"offers":["offers"],"degraded":false}
GET /dashboard/1  ->  502
    {"detail":"An upstream service failed"}
GET /dashboard/1  ->  504
    {"detail":"An upstream service timed out"}
```

| Part | Reason |
|---|---|
| Client timeout 1 s | Bounds each network operation (HTTPX's default is 5 s of inactivity) |
| `asyncio.timeout(2.0)` | Bounds the whole endpoint |
| `Semaphore(20)` | Stops one busy service from flooding the upstream |
| `TaskGroup` | If a required call fails, its siblings are cancelled |
| `optional()` | Catches its own errors, so it never cancels the required calls |
| `except*` | Handles the exception group a `TaskGroup` raises |
| 502 and 504 | Tell the client the fault is upstream |

The difference from `gather` matters. With default settings, when one awaitable in `gather` fails, the error is raised at once but **the others keep running**. A `TaskGroup` cancels them.

**Tests** replace the network with a fake, so they are fast and repeatable:

```python title="test_level3_dashboard.py"
import asyncio

import httpx
import pytest
from fastapi.testclient import TestClient

import level3_dashboard as api

def call(behaviour):
    """Run one request against a fake upstream that follows `behaviour`."""
    async def handler(request):
        kind = request.url.path.split("/")[1]
        action = behaviour.get(kind, "ok")
        if action == "slow":
            await asyncio.sleep(5)
        if action == "error":
            return httpx.Response(500)
        if action == "refused":
            raise httpx.ConnectError("refused", request=request)
        return httpx.Response(200, json=[kind])

    client = httpx.AsyncClient(transport=httpx.MockTransport(handler),
                               base_url="http://upstream.internal")
    api.app.dependency_overrides[api.get_upstream] = lambda: api.Upstream(client)
    return TestClient(api.app).get("/dashboard/1")

@pytest.fixture(autouse=True)
def reset():
    yield
    api.app.dependency_overrides.clear()

def test_all_good():
    r = call({})
    assert r.status_code == 200 and r.json()["degraded"] is False

def test_optional_failure_degrades():
    r = call({"offers": "error"})
    assert r.status_code == 200
    assert r.json()["offers"] == [] and r.json()["degraded"] is True

@pytest.mark.parametrize("action", ["error", "refused"])
def test_required_failure_is_502(action):
    assert call({"orders": action}).status_code == 502

def test_total_timeout_is_504(monkeypatch):
    monkeypatch.setattr(api, "TOTAL_TIMEOUT", 0.2)
    assert call({"users": "slow"}).status_code == 504
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 7 passed in 1.06s)

```text
test_level3_dashboard.py::test_all_good PASSED
test_level3_dashboard.py::test_optional_failure_degrades PASSED
test_level3_dashboard.py::test_required_failure_is_502[error] PASSED
test_level3_dashboard.py::test_required_failure_is_502[refused] PASSED
test_level3_dashboard.py::test_total_timeout_is_504 PASSED
```

**Not included:** retries, a circuit breaker, caching, authentication and metrics. Retry only idempotent calls (chapter 1), with backoff and a small limit.

**When to evolve.** One downstream call: plain `await`. Several independent calls: `gather`. Production calls where failure and latency matter: the Level 3 shape.

## 2.6 Inside: one request, step by step

For an `async def` endpoint with a sync `get_db` dependency:

1. Uvicorn's event loop reads the request and calls the application.
2. The router matches the path.
3. FastAPI resolves dependencies. A `def` dependency is sent to a worker thread; an `async def` one is awaited on the loop.
4. Your endpoint coroutine runs until its first real `await`.
5. While it waits, the loop serves other requests.
6. It resumes, returns, and the response is validated and serialised.
7. Cleanup code after `yield` in dependencies runs (chapter 6).

Several Uvicorn **workers** are separate processes, each with its own event loop and thread pool. They give parallelism and they do **not** share memory: the in-memory `BOOKS` list of Project 1 would differ between workers (chapter 20).

## 2.7 Common mistakes and best practices

| Mistake | What goes wrong | Do instead |
|---|---|---|
| `time.sleep`, `requests.get` or a sync driver in `async def` | The whole process stalls | `await` an async library, or use `def` |
| Believing `async def` makes code faster | It only helps when you await | Measure |
| Awaiting in a loop for independent calls | Latency adds up | `gather` or `TaskGroup` |
| Unlimited `gather` over 10,000 items | Exhausts sockets and upstream limits | Semaphore or batches |
| `create_task` without keeping a reference | The task can be garbage-collected mid-run | Keep it in a set, or use a `TaskGroup` |
| Forgetting `await` | You get a coroutine object, and a "never awaited" warning | Turn on warnings in tests |
| `except BaseException` around awaits | Swallows cancellation, breaking timeouts | Catch specific errors |
| No timeout on outgoing calls | Requests pile up | Timeouts everywhere |
| One `AsyncSession` shared by concurrent tasks | It is not safe for that | One session per task |

### 2.7.1 Race conditions

Code between two `await`s is not interrupted by other coroutines. Code **across** an `await` can be.

*Newly created teaching example* · Executed and verified

```python title="exercise_race.py"
import asyncio

stock = 1
sold = []

async def buy(name):
    global stock
    if stock > 0:
        await asyncio.sleep(0.01)     # for example, calling a payment service
        stock -= 1
        sold.append(name)

async def main():
    await asyncio.gather(buy("asha"), buy("ben"))
    print("sold to", sold, "stock", stock)

if __name__ == "__main__":
    asyncio.run(main())
```

### Real output (run on 24 December 2026)

```text
sold to ['asha', 'ben'] stock -1
```

Output: `sold to ['asha', 'ben'] stock -1`. Both buyers passed the check before either reduced the stock.

An `asyncio.Lock` fixes it inside **one** process. With several workers or servers, the database must enforce it, for example with `UPDATE ... SET stock = stock - 1 WHERE id = ? AND stock > 0` (chapter 8). Threads have the same problem, which is why chapter 1's order API used `threading.Lock`.

## 2.8 Tools and alternatives

| Tool | What it solves | Install and use | Trade-off | Learn it? |
|---|---|---|---|---|
| asyncio | The standard async runtime | built in | Low-level in places | Essential |
| AnyIO | One API over asyncio and Trio; FastAPI uses it | installed with Starlette | Another layer | Know it exists |
| HTTPX `AsyncClient` | Non-blocking HTTP calls | `pip install httpx` | Must manage its lifetime | Yes |
| aiohttp | Alternative HTTP client and server | `pip install aiohttp` | Different API | Optional |
| asyncpg, psycopg 3 | Async PostgreSQL drivers | `pip install asyncpg` | Lazy loading must be handled | Yes (chapter 10) |
| uvloop | A faster event loop on Linux and macOS | `pip install uvloop` | Not for Windows | Optional |
| Celery and others | Work outside the request | chapter 18 | Needs a broker | Yes |

**Legacy to recognise.** WSGI-only servers, `requests` inside async code, `asyncio.get_event_loop()` with `run_until_complete` in new application code, and `@app.on_event("startup")`, which `lifespan` replaces.

The install commands for tools not used above are documentation-based and were not run.

## 2.9 Real-world engineering

- **Where it belongs.** Clients and pools are created in `lifespan`; concurrency decisions live in the service layer.
- **Choosing a style.** An all-`def` service with a sync database is simple and perfectly respectable. Go async when you hold many slow connections: LLM streaming, many upstream calls, WebSockets.
- **What fails in production.** Latency rises on every endpoint at once (a blocked loop); requests queue (thread or connection pool exhausted); memory grows (unbounded tasks).
- **Finding a blocked loop.** Run with `PYTHONASYNCIODEBUG=1`, which logs callbacks that run for too long, or sample a live process with `py-spy dump`. A health check that becomes slow under load is a strong hint. Both tools are documentation-based here.
- **Testing.** Test behaviour with fakes, as above. Load-test before trusting any concurrency claim.
- **GenAI link.** LLM calls take seconds and are almost all waiting, which is where async pays off. Use an async SDK client, set timeouts, cap concurrency to respect provider rate limits, and cancel work when the client disconnects (chapter 21).

## 2.10 Interview questions

### Beginner

**Interview question 2.I1.** What is the difference between concurrency and parallelism?

*Answer:* Concurrency is making progress on several tasks by interleaving; parallelism is executing them at the same instant.

**Follow-up question to 2.I1.** Which of the two does asyncio provide?

*Answer:* Concurrency, in a single thread.

**Interview question 2.I2.** What is a coroutine in Python?

*Answer:* A function that can pause at `await` and resume. Calling it only creates an object. *Example:* `x = fetch()` runs nothing until `await x`.

**Follow-up question to 2.I2.** What happens if a coroutine is never awaited?

*Answer:* It does not run, and Python warns "coroutine was never awaited".

**Interview question 2.I3.** What is the event loop?

*Answer:* A scheduler that runs ready coroutines one at a time and resumes them when their I/O completes.

### Intermediate

**Interview question 2.I4.** What is the difference between a FastAPI endpoint declared with def and one declared with async def?

*Answer:* `def` runs in a worker thread; `async def` runs on the event loop.

**Follow-up question to 2.I4.** Is it wrong to use def in FastAPI, and how many worker threads are available?

*Answer:* It is not wrong. By default there are 40 threads per process.

**Interview question 2.I5.** What happens when blocking code runs inside an async def endpoint?

*Answer:* It blocks the loop, so all requests in that process wait. *Example and output:* Level 1, ten requests in 10.1 s instead of about 1 s.

**Interview question 2.I6.** What is the difference between asyncio.gather and asyncio.TaskGroup?

*Answer:* Both run awaitables concurrently. On failure, `gather` propagates the first error and leaves the others running; `TaskGroup` cancels the rest and raises an exception group.

**Follow-up question to 2.I6.** What does return_exceptions=True do in asyncio.gather?

*Answer:* It returns exceptions as results, which you must then check yourself.

**Interview question 2.I7.** Do threads speed up CPU-bound Python code?

*Answer:* Not in the standard build, because of the GIL. Use processes, native libraries that release the lock, or a free-threaded build after checking your dependencies.

### Advanced

**Interview question 2.I8.** How does task cancellation work in asyncio?

*Answer:* The task receives `CancelledError` at its current `await`. Clean up in `finally` and let it propagate. `asyncio.timeout` is built on this and turns it into `TimeoutError` outside the block.

**Follow-up question to 2.I8.** Can you cancel a function that is running in a thread?

*Answer:* Not this way; the function keeps running.

**Interview question 2.I9.** How would you limit calls to a provider that enforces a rate limit?

*Answer:* A semaphore bounds calls **in flight**; it does not bound calls **per minute**. For that you need a rate limiter, shared in Redis if there are several processes.

**Interview question 2.I10.** How do you use a blocking library from async code?

*Answer:* `await asyncio.to_thread(fn, arg)` or Starlette's `run_in_threadpool`.

**Follow-up question to 2.I10.** What is the cost of moving a blocking call to a thread?

*Answer:* A thread is occupied for the whole duration of the call.

### Scenario-based

**Interview question 2.I11.** All endpoints of a service, including /health, become slow at the same moment. Why might that happen?

*Answer:* Likely a blocked event loop or exhausted pool. Look for sync calls in `async def`, check connection-pool waits, and sample the process.

**Interview question 2.I12.** A page calls five downstream services and takes 2.5 seconds. How would you make it faster?

*Answer:* Run independent calls concurrently, set timeouts, make non-essential ones optional, then cache.

**Interview question 2.I13.** The stock of a product became negative. Why can this happen, and how do you fix it?

*Answer:* Check-then-act across an `await` or across processes. Make the database do the check and update atomically.

### Commonly confused

**Interview question 2.I14.** Does writing await make operations run in parallel?

*Answer:* No. It waits; concurrency comes from having several tasks.

**Interview question 2.I15.** Does using async code remove the need to run more than one worker process?

*Answer:* No. One loop uses about one CPU core for Python code.

### Questions about the course repository

**Interview question 2.I16.** In the course repository, why is it a problem that read_all is async def and calls db.query?

*Answer:* The query is synchronous and runs on the event loop.

**Interview question 2.I17.** In the course repository, why is login_for_access_token the most important function to move off the event loop?

*Answer:* It verifies a password, which is deliberately slow, on the loop.

## 2.11 FAQs

**FAQ 2.F1.** Should every FastAPI endpoint be declared async def?

*Answer:* No.

**FAQ 2.F2.** Can one application mix def and async def endpoints?

*Answer:* Yes. FastAPI handles each one according to how it is declared.

**FAQ 2.F3.** Is a def endpoint slow in FastAPI?

*Answer:* There is a small cost to using a thread. For database work it is usually unimportant.

**FAQ 2.F4.** Why did my test not reveal that the event loop was being blocked?

*Answer:* Tests normally send one request at a time.

## 2.12 Practice exercises

**Practice question 2.P1 (Basic).** For each endpoint choose def or async def: (a) it returns a constant; (b) it calls requests.get; (c) it awaits AsyncClient.get; (d) it runs a synchronous SQLAlchemy query.

**Practice question 2.P2 (Basic).** Three awaited operations in a row each take 1 second. How long do they take in total, and how long do they take with asyncio.gather?

**Practice question 2.P3 (Debugging).** Run the race condition example in section 2.7.1, explain its output and fix it.

**Practice question 2.P4 (Code correction).** An async def endpoint calls a blocking function legacy_report(user_id) that you cannot change. Make the endpoint non-blocking while keeping it async def.

**Practice question 2.P5 (Realistic task).** Extend the Level 3 dashboard with a fourth, optional call to /notices, and write a test for the case where that call fails.

**Practice question 2.P6 (Measurement).** In the Level 3 dashboard, change MAX_IN_FLIGHT to 1. Predict the effect on a single request when each upstream call takes 0.3 seconds.

## 2.13 Solutions

**Solution to practice question 2.P1.** (a) either; (b) `def`, or switch to an async client; (c) `async def`; (d) `def`.

**Solution to practice question 2.P2.** 3 s; about 1 s.

**Solution to practice question 2.P3.** *Executed and verified*

```python title="solution_race.py"
import asyncio

stock = 1
sold = []
lock = asyncio.Lock()

async def buy(name):
    global stock
    async with lock:                  # check and update as one step
        if stock > 0:
            await asyncio.sleep(0.01)
            stock -= 1
            sold.append(name)

async def main():
    await asyncio.gather(buy("asha"), buy("ben"))
    print("sold to", sold, "stock", stock)

if __name__ == "__main__":
    asyncio.run(main())
```

### Real output (run on 24 December 2026)

```text
sold to ['asha'] stock 0
```

**Solution to practice question 2.P4.** *Executed and verified:* five concurrent requests of 0.3 s each finished in under 1 s.

```python title="solution_to_thread.py"
import asyncio
import time

from fastapi import FastAPI

app = FastAPI()

def legacy_report(user_id: int) -> str:     # a blocking library you cannot change
    time.sleep(0.3)
    return f"report-{user_id}"

@app.get("/reports/{user_id}")
async def report(user_id: int):
    return {"report": await asyncio.to_thread(legacy_report, user_id)}
```

> No output of its own: this file is used by other files in this chapter and is exercised by their tests.

**Solution to practice question 2.P5.** Add `notices = group.create_task(optional(upstream, f"/notices/{user_id}"))`, return `notices.result() or []`, include it in the `degraded` expression, and add `call({"notices": "error"})` asserting 200. *Not run.*

**Solution to practice question 2.P6.** The three calls run one at a time, about 0.9 s. With several simultaneous users they would queue behind each other too. *Reasoned, not run.*

### Tests for solutions 3 and 4

```python title="test_solutions.py"
import asyncio
import time

import httpx

import exercise_race
import solution_race
import solution_to_thread

def test_race_oversells_and_lock_fixes_it():
    asyncio.run(exercise_race.main())
    asyncio.run(solution_race.main())
    assert exercise_race.stock == -1 and solution_race.stock == 0

def test_to_thread_does_not_block():
    async def run():
        transport = httpx.ASGITransport(app=solution_to_thread.app)
        async with httpx.AsyncClient(transport=transport, base_url="http://t") as c:
            start = time.perf_counter()
            await asyncio.gather(*(c.get(f"/reports/{n}") for n in range(5)))
            return time.perf_counter() - start

    assert asyncio.run(run()) < 1.0
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 7 passed in 1.06s)

```text
test_solutions.py::test_race_oversells_and_lock_fixes_it PASSED
test_solutions.py::test_to_thread_does_not_block PASSED
```

## 2.14 Chapter summary

- Async is about waiting efficiently, not computing faster.
- The event loop switches only at `await`.
- `async def` runs on the loop; `def` runs in a thread (40 by default).
- One blocking call in `async def` delays every request in the process.
- Concurrency needs `gather` or `TaskGroup`; production needs timeouts and limits.
- CPU work needs processes or a task queue.

**Syntax to remember:** `await`, `asyncio.gather`, `asyncio.TaskGroup`, `except*`, `asyncio.timeout`, `asyncio.Semaphore`, `asyncio.Lock`, `asyncio.to_thread`, `lifespan`.

**You should now be able to** pick the right endpoint style, find blocking code, and fan out to several services safely.

## 2.15 Verification report

| Item | Status |
|---|---|
| Level 1 and measuring script | Executed against a live Uvicorn server |
| Thread limit, CPU demo | Executed |
| Level 2 | Executed through TestClient |
| Level 3 | 5 tests passed against a fake upstream; not run against real services or load-tested |
| Exercise solutions 3 and 4 | 2 tests passed |
| Repository blocking demo | Executed on a copy, with a simulated database delay |
| Repository `def` conversion | 27 Project 4 tests passed on the copy |
| Password verification time | Measured, 0.19 s average of 5 |
| Exercises 5 and 6, debugging tools, tool install commands | Not run |
| Starlette thread pool documentation | Page could not be fetched; the limit was verified by measurement |

**Slides used:** 31 to 52 for the `async def` usage; no slide explains concurrency. **Repository used:** Projects 3 to 5 routers, `main.py`, `test_auth.py`.

## 2.16 References

- [FastAPI: Concurrency and async / await](https://fastapi.tiangolo.com/async/)
- [Python: Coroutines and Tasks](https://docs.python.org/3/library/asyncio-task.html)
- [Python: Free-threading HOWTO](https://docs.python.org/3/howto/free-threading-python.html)
- [SQLAlchemy: asyncio extension](https://docs.sqlalchemy.org/en/21/orm/extensions/asyncio.html)
- [HTTPX: Async support](https://www.python-httpx.org/async/)
- [HTTPX: Timeouts](https://www.python-httpx.org/advanced/timeouts/)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
