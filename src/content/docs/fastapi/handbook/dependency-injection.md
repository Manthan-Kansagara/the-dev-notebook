---
title: "Dependency Injection"
description: "Dependency Injection: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Dependency Injection | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"6. Dependency Injection","order":7}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. Verified with Python 3.11.9, FastAPI 0.168.4. The course slides do not cover this topic, although the course repository depends on it from Project 3 onwards.

## 6.1 Learning objectives

- Explain dependency injection and why FastAPI uses it.
- Write reusable dependencies and chains of sub-dependencies.
- Manage resources with `yield` and choose a scope.
- Protect routes and routers.
- Replace dependencies in tests, and decide when not to use one.

## 6.2 Concepts

### 6.2.1 The idea

**Dependency injection** means a function states what it needs, and something else supplies it. The function does not build its own database session or read the token itself.

**Analogy.** A surgeon asks for a scalpel; they do not make one. In a test, you can hand over a safe training tool instead.

**Problems it solves:** repeated setup code, resources that are not released, and code that cannot be tested without a real database or mail server.

### 6.2.2 Depends

`Depends(f)` tells FastAPI: before calling the endpoint, call `f`, filling **its** parameters from the request the same way, and pass in the result.

```python
Paging = Annotated[dict, Depends(paging)]

def users(page: Paging): ...
```

> **Not run:** syntax illustration only.

| Argument | Meaning |
|---|---|
| `dependency` | A function, class or other callable. Omitted: use the annotated class |
| `use_cache` | Default `True`: one call per request, result shared |
| `scope` | For `yield` dependencies: when the cleanup runs |

A dependency can declare query parameters, headers and other dependencies, and all of them appear in OpenAPI.

### 6.2.3 Sub-dependencies and caching

Dependencies form a graph, resolved from the leaves up:

```text
get_db ---------------> current_user <---- Authorization header
   |                        |
   |                        v
   |                  require_role("admin")
   v                        |
endpoint <------------------'
```

If two parts of the graph need `get_db`, it runs **once** per request and both receive the same session. That is what you want for a transaction. With `use_cache=False` it runs again.

### 6.2.4 Classes as dependencies

With `service: Annotated[Signup, Depends()]`, FastAPI constructs `Signup`, resolving the parameters of `__init__`. Use a class when the dependency has several related operations.

### 6.2.5 Resources with yield

```python
def get_db():
    db = SessionLocal()
    try:
        yield db          # the endpoint uses it
    except Exception:
        db.rollback()
        raise             # must re-raise
    finally:
        db.close()        # always runs
```

> **Not run:** pattern illustration only.

Code before `yield` is setup; code after is cleanup. An exception raised in the endpoint, including `HTTPException`, appears at the `yield`. If you catch it and do **not** re-raise, the client gets 500 and, according to the documentation, nothing is logged.

### 6.2.6 Scopes and lifetimes

| Scope | Cleanup runs | Use for |
|---|---|---|
| `"request"` (default) | After the response has been sent and background tasks have run | Resources needed while streaming |
| `"function"` | After the endpoint returns, **before** the response is sent | Releasing a connection early; committing before the client sees success |
| `"lifespan"` | At application shutdown; created once | Shared clients and pools |

The order recorded by running the example below:

```text
request-scope: open -> function-scope: open -> endpoint -> function-scope: close
  -> response sending -> background task -> request-scope: close
```

Two consequences. First, if a commit happens in **request-scoped** cleanup, the client may already hold a success response when the commit fails. Commit in the service, or use `scope="function"`. Second, a background task should open its **own** session, not borrow the request's.

The behaviour changed twice (releases 0.106.0 and 0.118.0), and `scope` arrived in 0.121.0, so check old advice against your version.

### 6.2.7 Where dependencies can be attached

| Place | Runs for | Return value |
|---|---|---|
| Parameter | That endpoint | Given to you |
| `dependencies=[...]` on a decorator | That endpoint | Discarded |
| `APIRouter(dependencies=[...])` or `include_router(...)` | All routes in the router | Discarded |
| `FastAPI(dependencies=[...])` | Every route | Discarded |

Router dependencies run before decorator dependencies, which run before parameter dependencies.

### 6.2.8 Dependencies or middleware

| | Dependency | Middleware |
|---|---|---|
| Runs | For routes that declare it | For every request |
| Sees parameters and types | Yes | No, only the raw request and response |
| In OpenAPI | Yes | No |
| Best for | Auth, sessions, paging, services | Logging, CORS, compression, request IDs |

## 6.3 Syntax and basic examples

*Newly created teaching example* · Executed and verified

```python title="level1_depends.py"
from typing import Annotated

from fastapi import Depends, FastAPI, Query

app = FastAPI()

def paging(limit: Annotated[int, Query(ge=1, le=100)] = 10,
           offset: Annotated[int, Query(ge=0)] = 0) -> dict:
    return {"limit": limit, "offset": offset}

Paging = Annotated[dict, Depends(paging)]

@app.get("/users")
def users(page: Paging):
    return page

@app.get("/orders")
def orders(page: Paging):
    return page
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /users?limit=5  ->  200
    {"limit":5,"offset":0}
GET /orders?limit=500  ->  422
    {"detail":[{"type":"less_than_equal","loc":["query","limit"],"msg":"Input should be less than or equal to 100","input":"500","ctx":{"le":100}}]}
```

Both routes get the same parameters, validation and documentation from one function.

*Newly created teaching example* · Executed and verified: the ordering and caching experiment.

```python title="level1_order.py"
"""When does each part run? Records the order of events."""
from typing import Annotated

from fastapi import BackgroundTasks, Depends, FastAPI
from fastapi.responses import JSONResponse

events: list[str] = []
app = FastAPI()

class Recorded(JSONResponse):
    async def __call__(self, scope, receive, send):
        events.append("response sending")
        await super().__call__(scope, receive, send)

def resource(label: str):
    def dependency():
        events.append(f"{label}: open")
        try:
            yield label
        finally:
            events.append(f"{label}: close")
    return dependency

@app.get("/demo", response_class=Recorded)
def demo(tasks: BackgroundTasks,
         a: Annotated[str, Depends(resource("request-scope"))],
         b: Annotated[str, Depends(resource("function-scope"), scope="function")]):
    events.append("endpoint")
    tasks.add_task(events.append, "background task")
    return {}

@app.get("/cache")
def cache(x: Annotated[str, Depends(resource("shared"))],
          y: Annotated[str, Depends(resource("shared"))]):
    return {}

def shared():
    events.append("shared called")
    return 1

@app.get("/cached")
def cached(a: Annotated[int, Depends(shared)], b: Annotated[int, Depends(shared)],
           c: Annotated[int, Depends(shared, use_cache=False)]):
    return {}
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /demo  ->  200
    {}
GET /cached  ->  200
    {}
```

In `/cached`, three dependencies on `shared` produced **two** calls: the first two share a cached value and the third opts out.

## 6.4 Repository code walkthrough

*Original repository implementation* · `Project 4/TodoApp/routers/todos.py`

[See the course code: Project 5/TodoApp/routers/todos.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%205/TodoApp/routers/todos.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

*Original repository implementation* · `Project 4/TodoApp/routers/auth.py`

[See the course code: Project 4/TodoApp/routers/auth.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%204/TodoApp/routers/auth.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

**How they connect.** `OAuth2PasswordBearer` reads the `Authorization: Bearer` header and answers 401 if it is missing. `get_current_user` decodes the token and returns a dict. `get_db` supplies a session and closes it.

### What to improve.

| Observation | Why it matters |
|---|---|
| `get_db` is written four times | Four different functions: overriding one in a test does not override the others |
| `user_dependency` returns a plain `dict` | No autocompletion; a typo in a key fails at run time |
| `if user is None` in routes | Unreachable: the dependency raises instead |
| No rollback in `get_db` | `close()` discards the transaction, but an explicit rollback makes intent clear |
| Role check repeated in `admin.py` | Belongs in one dependency, attached to the router |

This is why your tests override `get_db` separately in several test files.

*Corrected repository implementation* · Executed and verified. I moved the dependency into one module on a copy of Project 4 and removed the four duplicates. All **27 tests still passed**.

[See the course code: Project 5/TodoApp/routers/todos.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%205/TodoApp/routers/todos.py)

> **Not run:** proposed shared dependency file for the repository; it is not imported by any test here.

## 6.5 Practical implementation

### 6.5.1 Level 2: session, user and role chain

*Newly created teaching example* · Executed and verified. The token lookup is a stand-in, not authentication.

```python title="level2_chain.py"
"""Session per request -> current user -> role check, as sub-dependencies."""
from typing import Annotated

from fastapi import APIRouter, Depends, FastAPI, Header, HTTPException

log: list[str] = []

class Session:                                   # stands in for a DB session
    def commit(self): log.append("commit")
    def rollback(self): log.append("rollback")
    def close(self): log.append("close")

def get_db():
    db = Session()
    try:
        yield db
    except Exception:
        db.rollback()
        raise                                    # always re-raise
    finally:
        db.close()

DB = Annotated[Session, Depends(get_db)]
USERS = {"token-asha": {"id": 1, "role": "user"}, "token-ben": {"id": 2, "role": "admin"}}

def current_user(db: DB, authorization: Annotated[str | None, Header()] = None) -> dict:
    token = (authorization or "").removeprefix("Bearer ")
    if token not in USERS:                       # NOT real authentication
        raise HTTPException(401, "Not authenticated", {"WWW-Authenticate": "Bearer"})
    return USERS[token]

User = Annotated[dict, Depends(current_user)]

def require_role(role: str):
    def check(user: User) -> dict:
        if user["role"] != role:
            raise HTTPException(403, "Not allowed")
        return user
    return check

admin = APIRouter(prefix="/admin", dependencies=[Depends(require_role("admin"))])

@admin.get("/stats")
def stats():
    return {"users": len(USERS)}

app = FastAPI()
app.include_router(admin)

@app.get("/me")
def me(user: User, db: DB):
    return user

@app.post("/fail")
def fail(db: DB):
    raise HTTPException(409, "conflict")
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /me  ->  401
    {"detail":"Not authenticated"}
GET /admin/stats  ->  403
    {"detail":"Not allowed"}
GET /admin/stats  ->  200
    {"users":2}
POST /fail  ->  409
    {"detail":"conflict"}
```

`require_role("admin")` is a **factory**: a function returning a dependency. A failed request produced `rollback` then `close`.

### 6.5.2 Level 3: lifespan resources, services and test seams

*Production-oriented example* · Executed and verified

```python title="level3_service.py"
"""Lifespan resources, a service built by dependencies, and clean test seams."""
from contextlib import asynccontextmanager
from typing import Annotated, Protocol

from fastapi import Depends, FastAPI, HTTPException, Request

class Mailer(Protocol):
    def send(self, to: str, subject: str) -> None: ...

class SmtpMailer:
    """Placeholder: a real one would hold connection settings."""
    def send(self, to: str, subject: str) -> None:
        raise RuntimeError("no mail server configured")

    def close(self) -> None: ...

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.mailer = SmtpMailer()       # created once
    yield
    app.state.mailer.close()              # released once

def get_mailer(request: Request) -> Mailer:
    return request.app.state.mailer

class Signup:
    def __init__(self, mailer: Annotated[Mailer, Depends(get_mailer)]):
        self.mailer = mailer
        self.emails: set[str] = registered

    def register(self, email: str) -> None:
        if email in self.emails:
            raise ValueError("already registered")
        self.emails.add(email)
        self.mailer.send(email, "Welcome")

registered: set[str] = set()
app = FastAPI(lifespan=lifespan)

@app.post("/signups/{email}", status_code=201)
def signup(email: str, service: Annotated[Signup, Depends()]):
    try:
        service.register(email)
    except ValueError as exc:
        raise HTTPException(409, str(exc))
    return {"email": email}
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /signups/a@x.io  ->  201
    {"email":"a@x.io"}
POST /signups/a@x.io  ->  409
    {"detail":"already registered"}
```

- The mailer is created once in `lifespan`.
- `Mailer` is a `Protocol`: any object with `send` fits, so a fake needs no inheritance.
- `get_mailer` is the **seam** that tests override.
- `Signup` knows nothing about HTTP; the route translates its error.

The in-memory set is for illustration and is not safe across processes. Sending mail inside the request is also slow; chapter 18 moves it to a queue.

### Tests, including the override

```python title="test_chapter.py"
from fastapi.testclient import TestClient

import level1_depends
import level1_order as order
import level2_chain as chain
import level3_service as svc

def test_shared_paging():
    c = TestClient(level1_depends.app)
    assert c.get("/users?limit=5").json() == {"limit": 5, "offset": 0}
    assert c.get("/orders?limit=500").status_code == 422

def test_order():
    order.events.clear()
    TestClient(order.app).get("/demo")
    print(order.events)
    assert order.events.index("function-scope: close") < order.events.index("response sending")
    assert order.events.index("request-scope: close") > order.events.index("background task")

def test_cache():
    order.events.clear()
    TestClient(order.app).get("/cached")
    assert order.events.count("shared called") == 2

def test_chain():
    c = TestClient(chain.app)
    assert c.get("/me").status_code == 401
    user, boss = {"Authorization": "Bearer token-asha"}, {"Authorization": "Bearer token-ben"}
    assert c.get("/admin/stats", headers=user).status_code == 403
    assert c.get("/admin/stats", headers=boss).status_code == 200
    chain.log.clear()
    assert c.post("/fail").status_code == 409
    assert chain.log == ["rollback", "close"]

class FakeMailer:
    def __init__(self): self.sent = []
    def send(self, to, subject): self.sent.append(to)

def test_override():
    fake = FakeMailer()
    svc.registered.clear()
    svc.app.dependency_overrides[svc.get_mailer] = lambda: fake
    try:
        with TestClient(svc.app) as c:
            assert c.post("/signups/a@x.io").status_code == 201
            assert c.post("/signups/a@x.io").status_code == 409
        assert fake.sent == ["a@x.io"]
    finally:
        svc.app.dependency_overrides.clear()
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 5 passed in 0.37s)

```text
test_chapter.py::test_shared_paging PASSED
test_chapter.py::test_order PASSED
test_chapter.py::test_cache PASSED
test_chapter.py::test_chain PASSED
test_chapter.py::test_override PASSED
```

`dependency_overrides` maps the **original function object** to a replacement. Clear it after each test; the course repository sets overrides when a test module is imported and never removes them, so one file's overrides affect the others.

**When not to use a dependency:** pure helpers (formatting, calculations) should be ordinary functions. A dependency is worth it when it needs request data, manages a resource, enforces a rule or must be replaceable.

## 6.6 Inside FastAPI

At startup FastAPI inspects each signature and builds a tree of dependencies. Per request it walks the tree depth first, runs `def` dependencies in threads and `async def` ones on the loop, stores results in a per-request cache, registers each `yield` generator on a stack, calls the endpoint, and later unwinds the stack in reverse order.

## 6.7 Common mistakes and best practices

| Mistake | Problem | Better |
|---|---|---|
| `Depends(get_db())` | Passes a result, not a function | `Depends(get_db)` |
| A global session | Shared across requests: corrupt state | One per request |
| New HTTP client per request | No connection reuse | Lifespan resource |
| Swallowing errors after `yield` | Silent 500 | Re-raise |
| Using the request's session in a background task | Lifetime and concurrency bugs | New session |
| Deep chains nobody can follow | Hard to debug | Keep them shallow |
| Overrides never cleared | Tests pass or fail by order | A fixture that clears them |

## 6.8 Tools and alternatives

| Option | What it is | Install | When |
|---|---|---|---|
| `Depends` | Built in | none | Almost always |
| `lifespan` state | Application resources | none | Clients, pools |
| dependency-injector | A container library | `pip install dependency-injector` | Large applications shared with non-web workers |
| Dishka | Scoped container with FastAPI integration | `pip install dishka` | Same; a newer, smaller community |

The third-party commands were not run. Do not add a container until plain `Depends` actually hurts.

## 6.9 Real-world engineering

- **Layering.** Dependencies assemble services; services hold rules; repositories talk to the database (chapter 7).
- **Security.** Put authentication at router level so a new route is protected by default. Object-level checks still belong in the query or service.
- **Reliability.** Every acquired resource must be released; `yield` with `finally` guarantees it.
- **Performance.** A request-scoped session held during a long stream keeps a pool connection busy.
- **Debugging.** Log in setup and cleanup to see the order.
- **GenAI link.** Inject the LLM client, vector store and settings. Tests then use a fake model and cost nothing.

## 6.10 Interview questions

### Beginner

**Interview question 6.I1.** What is dependency injection?

*Answer:* Supplying what a function needs from outside.

**Interview question 6.I2.** What does Depends do in FastAPI?

*Answer:* Declares a callable FastAPI runs first and whose result it passes in.

**Interview question 6.I3.** Can you give an example of something you would provide through a dependency?

*Answer:* A database session per request.

### Intermediate

**Interview question 6.I4.** If the same dependency is used twice in one request, does it run twice?

*Answer:* No, it is cached per request unless `use_cache=False`. *Output:* two calls for three uses when one opts out.

**Interview question 6.I5.** What does using yield in a dependency add?

*Answer:* Cleanup.

**Interview question 6.I6.** How do you protect every route of a router with one dependency?

*Answer:* `APIRouter(dependencies=[Depends(...)])`.

**Interview question 6.I7.** How do you test an endpoint without a real database?

*Answer:* `app.dependency_overrides`.

### Advanced

**Interview question 6.I8.** When does the cleanup code of a yield dependency run?

*Answer:* See section 6.2.6.

**Follow-up question to 6.I8.** Why does the cleanup time matter when a dependency commits a transaction?

*Answer:* A failure that happens after the response has been sent cannot change the status code.

**Interview question 6.I9.** What is the difference between scope="function" and the default scope of a yield dependency?

*Answer:* Before versus after sending the response.

**Interview question 6.I10.** What is the difference between a dependency and middleware?

*Answer:* See section 6.2.8.

### Scenario and confusing

**Interview question 6.I11.** The database connection pool is exhausted when many responses are being streamed. Why?

*Answer:* The session is held until the stream ends.

**Interview question 6.I12.** A dependency override in a test has no effect. Why might that be?

*Answer:* You overrode a different function object, for example another copy of `get_db`.

**Interview question 6.I13.** Is state created in the lifespan function shared between worker processes?

*Answer:* No, each process has its own.

**Interview question 6.I14.** In the course repository, why does the admin test have to override get_db from routers.admin?

*Answer:* Each router defines its own.

## 6.11 FAQs

**FAQ 6.F1.** Can a dependency be an async function?

*Answer:* Yes, mixed freely.

**FAQ 6.F2.** Can a dependency return nothing?

*Answer:* Yes, when it only checks something.

**FAQ 6.F3.** Can a dependency take its own arguments?

*Answer:* Use a factory or a class with `__call__`.

## 6.12 Practice exercises

**Practice question 6.P1 (Basic).** Write a dependency that reads an X-Client-Version request header.

**Practice question 6.P2 (Basic).** Why is Depends(paging()) wrong?

**Practice question 6.P3 (Debugging).** A yield dependency wraps its yield in "except Exception: pass". What do clients see when the endpoint fails?

**Practice question 6.P4 (Code correction).** Replace the role check that is repeated in every route of the repository's admin.py with a single definition.

**Practice question 6.P5 (Implementation).** Write a dependency factory require_any_role(*roles) that allows users who have any of the listed roles.

**Practice question 6.P6 (Realistic task).** Test the Level 3 signup service with a mailer that fails. Which status code should the client receive?

## 6.13 Solutions

**Solution to practice question 6.P1.** `def client_version(x_client_version: Annotated[str | None, Header()] = None): return x_client_version`.

**Solution to practice question 6.P2.** It calls the function at definition time.

**Solution to practice question 6.P3.** A 500. *Verified* by running such a dependency.

**Solution to practice question 6.P4.** `router = APIRouter(prefix="/admin", dependencies=[Depends(require_role("admin"))])`, as in Level 2.

**Solution to practice question 6.P5.** Like `require_role`, testing `user["role"] not in roles`. *Not run.*

**Solution to practice question 6.P6.** The signup is stored but the request fails. Better: store first, queue the mail, and return 201; retry the mail separately. *Design answer, not run.*

## 6.14 Chapter summary

- Dependencies declare needs; FastAPI resolves a cached graph.
- `yield` gives setup and guaranteed cleanup; re-raise.
- Choose the scope; request cleanup happens after the response.
- Attach to routers for protection; override for tests.

**Syntax to remember:** `Depends`, `Annotated`, `yield`, `scope=`, `use_cache=`, `lifespan`, `dependency_overrides`.

## 6.15 Verification report

| Item | Status |
|---|---|
| Levels 1 to 3 | Executed; 5 tests passed |
| Swallowed exception gives 500 | Executed |
| Shared-dependency refactor of Project 4 | 27 tests passed on a copy |
| "Nothing is logged" after swallowing | From documentation, not checked |
| `lifespan` scope on `Depends`, third-party containers | Not run |

**Repository used:** Project 4 routers and tests.

## 6.16 References

- [FastAPI: dependencies with yield](https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/)
- [FastAPI: advanced dependencies](https://fastapi.tiangolo.com/advanced/advanced-dependencies/)
- [FastAPI: bigger applications](https://fastapi.tiangolo.com/tutorial/bigger-applications/)
- [FastAPI release notes](https://fastapi.tiangolo.com/release-notes/)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
