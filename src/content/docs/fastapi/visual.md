---
title: "FastAPI visual guide"
description: "FastAPI visual guide: HTTP, async, validation, databases, login, testing and deployment."
sidebar: {"label":"Visual guide","order":3}
head: [{"tag":"style","content":"html:root{--hue:210}"}]
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/" aria-current="true">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Visual_Learning_Guide.pdf">Visual guide PDF</a></p>

Diagrams, how to read them, code and real output, in the handbook's order.

## Legend and learning roadmap

The guide follows the handbook's topic order, and its headings carry the handbook's section numbers. Each chapter starts with a mind map. Each topic has a diagram, a short "How to read it", a code example and the real output of that example, run by the build script. Colours mean the same thing everywhere.

### Legend

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d001.webp" width="1379" height="317" loading="lazy" decoding="async" alt="Diagram: Legend"></div>

**How to read it:** Follow solid arrows from top to bottom. A side arrow is the path taken when the answer on its label applies. In sequence diagrams, time runs downward, a solid arrow is a request or call, and a dashed arrow is the reply. In mind maps, read from the dark box outward.

### Learning roadmap

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d002.webp" width="1379" height="769" loading="lazy" decoding="async" alt="Diagram: Learning roadmap"></div>

**How to read it:** Each part depends on the ones above it. If you are short of time for an interview, chapters 1 to 6, 8, 9, 12 and 14 are the core.

## Chapter 1: HTTP, REST and APIs

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d003.webp" width="1379" height="1164" loading="lazy" decoding="async" alt="Diagram: Chapter 1: HTTP, REST and APIs"></div>

### 1.2.3 HTTP: the request and the response

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d004.webp" width="1379" height="423" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** The client always starts. One request gets exactly one response, and the server needs nothing from earlier requests to understand it.

```python
from fastapi import FastAPI, Request
from fastapi.testclient import TestClient

app = FastAPI()

@app.post("/books", status_code=201)
async def create(request: Request):
    return {"method": request.method, "type": request.headers["content-type"],
            "content": await request.json()}

r = TestClient(app).post("/books", json={"title": "Dune"})
print(r.status_code, r.headers["content-type"])
print(r.text)
```

```text
201 application/json
{"method":"POST","type":"application/json","content":{"title":"Dune"}}
```

### 1.2.4 Methods and idempotency

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d005.webp" width="1379" height="376" loading="lazy" decoding="async" alt="Diagram: 1.2.4 Methods and idempotency"></div>

**How to read it:** Compare the two columns. Idempotency is about the effect on the server, not about getting an identical response.

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient

app, orders, profile = FastAPI(), [], {}

@app.post("/orders")
def create():
    orders.append(len(orders) + 1)
    return {"orders": len(orders)}

@app.put("/profile/{name}")
def replace(name: str):
    profile["name"] = name
    return profile

c = TestClient(app)
print("POST twice:", c.post("/orders").json(), c.post("/orders").json())
print("PUT twice: ", c.put("/profile/asha").json(), c.put("/profile/asha").json())
```

```text
POST twice: {'orders': 1} {'orders': 2}
PUT twice:  {'name': 'asha'} {'name': 'asha'}
```

### 1.2.5 Status codes

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d006.webp" width="1379" height="463" loading="lazy" decoding="async" alt="Diagram: 1.2.5 Status codes"></div>

**How to read it:** This chooses a success code. When the request fails, use a 4xx code if the client must change something (400, 401, 403, 404, 409, 422) and a 5xx code if the server or an upstream failed (500, 502, 503, 504).

```python
from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient

app, books = FastAPI(), {}

@app.put("/books/{n}", status_code=201)
def create(n: int):
    if n in books:
        raise HTTPException(409, "Already exists")
    books[n] = "Dune"
    return {"id": n}

@app.delete("/books/{n}", status_code=204)
def delete(n: int):
    if books.pop(n, None) is None:
        raise HTTPException(404, "Not found")

c = TestClient(app)
for method, url in [("put", "/books/1"), ("put", "/books/1"), ("delete", "/books/1"),
                    ("delete", "/books/1"), ("put", "/books/x")]:
    print(method.upper(), url, "->", getattr(c, method)(url).status_code)
```

```text
PUT /books/1 -> 201
PUT /books/1 -> 409
DELETE /books/1 -> 204
DELETE /books/1 -> 404
PUT /books/x -> 422
```

## Chapter 2: Concurrency and Async

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d007.webp" width="1379" height="1031" loading="lazy" decoding="async" alt="Diagram: Chapter 2: Concurrency and Async"></div>

### 2.2.3 Coroutines, await and the event loop

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d008.webp" width="1379" height="690" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** Only one task runs at a time. A task hands control back only at an await, which is when another task gets its turn.

```python
import asyncio

async def task(name, delay):
    print(name, "starts")
    await asyncio.sleep(delay)
    print(name, "resumes after", delay, "s")

async def main():
    await asyncio.gather(task("A", 0.2), task("B", 0.1))

asyncio.run(main())
```

```text
A starts
B starts
B resumes after 0.1 s
A resumes after 0.2 s
```

### 2.2.4 How FastAPI runs your code (async versus sync)

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d009.webp" width="1379" height="496" loading="lazy" decoding="async" alt="Diagram: 2.2.4 How FastAPI runs your code (async versus sync)"></div>

**How to read it:** The dangerous path is async def combined with blocking code such as time.sleep or a synchronous database call.

```python
import asyncio, time, threading
from fastapi import FastAPI
import httpx

app = FastAPI()

@app.get("/blocking")
async def blocking():
    time.sleep(0.3)

@app.get("/sync")
def in_thread():
    time.sleep(0.3)

async def main():
    async with httpx.AsyncClient(transport=httpx.ASGITransport(app), base_url="http://t") as c:
        for path in ("/blocking", "/sync"):
            start = time.perf_counter()
            await asyncio.gather(*(c.get(path) for _ in range(5)))
            print(f"5 x {path:<10} {time.perf_counter() - start:.1f} s")

asyncio.run(main())
```

```text
5 x /blocking  1.5 s
5 x /sync      0.3 s
```

### 2.7.1 Race conditions

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d010.webp" width="1379" height="579" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** Both requests read before either writes. Make the check and the update one atomic step, with a lock inside one process or in the database across processes.

```python
import asyncio

async def sell(state, lock=None):
    async with lock or asyncio.Semaphore(1):
        if state["stock"] > 0:
            await asyncio.sleep(0.01)
            state["stock"] -= 1

async def main():
    a, b, lock = {"stock": 1}, {"stock": 1}, asyncio.Lock()
    await asyncio.gather(sell(a), sell(a))
    await asyncio.gather(sell(b, lock), sell(b, lock))
    print("no shared lock:", a, "  shared lock:", b)

asyncio.run(main())
```

```text
no shared lock: {'stock': -1}   shared lock: {'stock': 0}
```

## Chapter 3: First Application, Routing and Parameters

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d011.webp" width="1379" height="1031" loading="lazy" decoding="async" alt="Diagram: Chapter 3: First Application, Routing and Parameters"></div>

### 3.2.2 ASGI, Uvicorn and the request lifecycle

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d012.webp" width="1379" height="883" loading="lazy" decoding="async" alt="Diagram: 3.2.2 ASGI, Uvicorn and the request lifecycle"></div>

**How to read it:** This is the whole journey of one request. Your function is only one step; everything above it can reject the request first.

```python
from fastapi import FastAPI, Request
from fastapi.testclient import TestClient

app = FastAPI()

@app.middleware("http")
async def trace(request: Request, call_next):
    print("middleware: request in ", request.url.path)
    response = await call_next(request)
    print("middleware: response out", response.status_code)
    return response

@app.get("/items/{n}")
def item(n: int):
    print("function runs with n =", n)
    return {"n": n}

c = TestClient(app)
for url in ("/items/7", "/items/abc", "/nothing"):
    c.get(url)
```

```text
middleware: request in  /items/7
function runs with n = 7
middleware: response out 200
middleware: request in  /items/abc
middleware: response out 422
middleware: request in  /nothing
middleware: response out 404
```

### 3.2.4 How a parameter's location is decided

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d013.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 3.2.4 How a parameter's location is decided"></div>

**How to read it:** Ask the questions from the top and stop at the first "yes".

```python
from typing import Annotated
from fastapi import FastAPI, Header
from fastapi.testclient import TestClient
from pydantic import BaseModel

app = FastAPI()

class Note(BaseModel):
    text: str

@app.post("/users/{user_id}/notes")
def add(user_id: int, note: Note, draft: bool = False,
        x_client: Annotated[str, Header()] = "web"):
    return {"path": user_id, "body": note.text, "query": draft, "header": x_client}

r = TestClient(app).post("/users/5/notes?draft=true", json={"text": "hi"},
                         headers={"X-Client": "phone"})
print(r.json())
```

```text
{'path': 5, 'body': 'hi', 'query': True, 'header': 'phone'}
```

### 3.2.5 Route order

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d014.webp" width="1379" height="430" loading="lazy" decoding="async" alt="Diagram: 3.2.5 Route order"></div>

**How to read it:** Routes are tried in declaration order and the first match wins. Declare fixed paths before parameterised ones.

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient

for first in ("/books/{book_id}", "/books/mybook"):
    app = FastAPI()
    second = "/books/mybook" if first != "/books/mybook" else "/books/{book_id}"
    for path in (first, second):
        app.get(path)(lambda path=path: {"matched": path})
    print(f"declared first: {first:<18}", TestClient(app).get("/books/mybook").json())
```

```text
declared first: /books/{book_id}   {'matched': '/books/{book_id}'}
declared first: /books/mybook      {'matched': '/books/mybook'}
```

## Chapter 4: Pydantic v2 and Data Validation

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d015.webp" width="1379" height="1031" loading="lazy" decoding="async" alt="Diagram: Chapter 4: Pydantic v2 and Data Validation"></div>

### 4.2.5 Validation pipeline

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d016.webp" width="1379" height="769" loading="lazy" decoding="async" alt="Diagram: 4.2.5 Validation pipeline"></div>

**How to read it:** Data gets stricter as it moves down. "Before" validators see raw input of any type; "after" validators see converted values.

```python
from pydantic import BaseModel, ValidationError, field_validator, model_validator

class Range(BaseModel):
    low: int
    high: int

    @field_validator("low", mode="before")
    @classmethod
    def blank_is_zero(cls, v):
        return 0 if v == "" else v

    @model_validator(mode="after")
    def ordered(self):
        if self.low > self.high:
            raise ValueError("low is above high")
        return self

print(Range(low="", high="5"))
for data in ({"low": 9, "high": 1}, {"low": "a"}):
    try:
        Range(**data)
    except ValidationError as e:
        print([(err["loc"], err["type"]) for err in e.errors()])
```

```text
low=0 high=5
[((), 'value_error')]
[(('low',), 'int_parsing'), (('high',), 'missing')]
```

### 4.5.2 Separate input and output models

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d017.webp" width="1379" height="186" loading="lazy" decoding="async" alt="Diagram: 4.5.2 Separate input and output models"></div>

**How to read it:** Three shapes for one thing. The client cannot set role or id because the input model has no such field, and cannot see the hash because the output model has no such field.

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel, ConfigDict

class UserCreate(BaseModel):
    model_config = ConfigDict(extra="forbid")
    username: str
    password: str

class UserOut(BaseModel):
    id: int
    username: str

app = FastAPI()

@app.post("/users", response_model=UserOut)
def create(data: UserCreate):
    return {"id": 1, "username": data.username, "password_hash": "xyz", "role": "user"}

c = TestClient(app)
print(c.post("/users", json={"username": "asha", "password": "pw"}).json())
r = c.post("/users", json={"username": "asha", "password": "pw", "role": "admin"})
print(r.status_code, r.json()["detail"][0]["msg"])
```

```text
{'id': 1, 'username': 'asha'}
422 Extra inputs are not permitted
```

## Chapter 5: Responses and Error Handling

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d018.webp" width="1379" height="767" loading="lazy" decoding="async" alt="Diagram: Chapter 5: Responses and Error Handling"></div>

### 5.2.1 What happens to a return value

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d019.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 5.2.1 What happens to a return value"></div>

**How to read it:** Filtering happens only on the lower path. Returning a JSONResponse yourself skips the response model.

```python
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.testclient import TestClient
from pydantic import BaseModel

class Out(BaseModel):
    name: str

app = FastAPI()
data = {"name": "Pen", "cost": 0.5}
app.get("/filtered", response_model=Out)(lambda: data)
app.get("/raw", response_model=Out)(lambda: JSONResponse(data))
app.get("/misfit", response_model=Out)(lambda: {"cost": 1})

c = TestClient(app, raise_server_exceptions=False)
for url in ("/filtered", "/raw", "/misfit"):
    r = c.get(url)
    print(url, r.status_code, r.text)
```

```text
/filtered 200 {"name":"Pen"}
/raw 200 {"name":"Pen","cost":0.5}
/misfit 500 Internal Server Error
```

### 5.2.4 One error format

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d020.webp" width="1379" height="408" loading="lazy" decoding="async" alt="Diagram: 5.2.4 One error format"></div>

**How to read it:** Each column is one kind of failure with its own handler. All four produce the same JSON shape, so clients parse errors one way.

```python
from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.testclient import TestClient

class OutOfStock(Exception):
    pass

app = FastAPI()

def error(status, code):
    return JSONResponse({"error": {"code": code}}, status_code=status)

@app.exception_handler(OutOfStock)
def stock(request: Request, exc: OutOfStock):
    return error(409, "out_of_stock")

@app.exception_handler(Exception)
def crash(request: Request, exc: Exception):
    return error(500, "internal_error")

@app.get("/{kind}")
def act(kind: str):
    raise OutOfStock if kind == "stock" else RuntimeError("password=hunter2")

c = TestClient(app, raise_server_exceptions=False)
for url in ("/stock", "/bug"):
    print(url, c.get(url).status_code, c.get(url).text)
```

```text
/stock 409 {"error":{"code":"out_of_stock"}}
/bug 500 {"error":{"code":"internal_error"}}
```

### 5.2.5 Pagination

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d021.webp" width="1379" height="376" loading="lazy" decoding="async" alt="Diagram: 5.2.5 Pagination"></div>

**How to read it:** Offset counts rows; a cursor remembers a position. A cursor column must be unique, ordered and indexed.

```python
rows = list(range(1, 8))
page1 = rows[0:3]
rows.insert(0, 0)                      # a new row arrives at the front
print("offset page 2:", rows[3:6], " (3 is shown again)")
print("cursor page 2:", [r for r in rows if r > page1[-1]][:3])
```

```text
offset page 2: [3, 4, 5]  (3 is shown again)
cursor page 2: [4, 5, 6]
```

## Chapter 6: Dependency Injection

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d022.webp" width="1379" height="836" loading="lazy" decoding="async" alt="Diagram: Chapter 6: Dependency Injection"></div>

### 6.2.3 Sub-dependencies and the dependency graph

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d023.webp" width="1379" height="463" loading="lazy" decoding="async" alt="Diagram: 6.2.3 Sub-dependencies and the dependency graph"></div>

**How to read it:** FastAPI solves the graph from the top down. A dependency used in two places runs once per request.

```python
from typing import Annotated
from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.testclient import TestClient

app, calls = FastAPI(), []

def get_db():
    calls.append("get_db")
    return {"t1": "user", "t2": "admin"}

def current_user(db: Annotated[dict, Depends(get_db)], token: Annotated[str, Header()] = ""):
    if token not in db:
        raise HTTPException(401)
    return db[token]

def admin(role: Annotated[str, Depends(current_user)]):
    if role != "admin":
        raise HTTPException(403)

@app.get("/admin", dependencies=[Depends(admin)])
def page(db: Annotated[dict, Depends(get_db)]):
    return "ok"

c = TestClient(app)
for token in ("", "t1", "t2"):
    calls.clear()
    print(repr(token), c.get("/admin", headers={"token": token}).status_code, calls)
```

```text
'' 401 ['get_db']
't1' 403 ['get_db']
't2' 200 ['get_db']
```

### 6.2.5 Database session lifecycle with yield

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d024.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 6.2.5 Database session lifecycle with yield"></div>

**How to read it:** Everything before yield is setup and everything after it is cleanup, which runs even when the endpoint fails.

```python
from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException
from fastapi.testclient import TestClient

app = FastAPI()

def get_db():
    print("  open")
    try:
        yield "session"
    except Exception:
        print("  rollback")
        raise
    finally:
        print("  close")

@app.get("/{ok}")
def use(ok: int, db: Annotated[str, Depends(get_db)]):
    print("  endpoint uses", db)
    if not ok:
        raise HTTPException(400)

c = TestClient(app)
for url in ("/1", "/0"):
    print("GET", url)
    print("  status", c.get(url).status_code)
```

```text
GET /1
  open
  endpoint uses session
  close
  status 200
GET /0
  open
  endpoint uses session
  rollback
  close
  status 400
```

### 6.2.8 Dependencies or middleware: execution order

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d025.webp" width="1379" height="769" loading="lazy" decoding="async" alt="Diagram: 6.2.8 Dependencies or middleware: execution order"></div>

**How to read it:** Middleware wraps every request. A dependency applies only where it is declared, and its default cleanup runs after the response has been sent.

```python
from fastapi import BackgroundTasks, Depends, FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.testclient import TestClient

app = FastAPI()

class Sent(JSONResponse):
    async def __call__(self, scope, receive, send):
        await super().__call__(scope, receive, send)
        print("response sent")

def resource():
    print("dependency setup")
    yield
    print("dependency cleanup (request scope)")

@app.get("/", response_class=Sent, dependencies=[Depends(resource)])
def home(tasks: BackgroundTasks):
    print("endpoint")
    tasks.add_task(print, "background task")

TestClient(app).get("/")
```

```text
dependency setup
endpoint
background task
response sent
dependency cleanup (request scope)
```

## Chapter 7: Project Architecture and Configuration

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d026.webp" width="1379" height="899" loading="lazy" decoding="async" alt="Diagram: Chapter 7: Project Architecture and Configuration"></div>

### 7.2.3 Layers

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d027.webp" width="1379" height="430" loading="lazy" decoding="async" alt="Diagram: 7.2.3 Layers"></div>

**How to read it:** Calls go downward only. A lower layer never imports an upper one, so a service can be tested without HTTP.

```python
class Repo:
    def __init__(self):
        self.names = []
    def exists(self, name):
        return name in self.names
    def add(self, name):
        self.names.append(name)

class Duplicate(Exception):
    pass

def create_product(repo, name):          # service: rules, no HTTP
    if repo.exists(name):
        raise Duplicate(name)
    repo.add(name)

def route(repo, name):                   # API layer: translates to status codes
    try:
        create_product(repo, name)
        return 201
    except Duplicate:
        return 409

repo = Repo()
print(route(repo, "Pen"), route(repo, "Pen"), repo.names)
```

```text
201 409 ['Pen']
```

### 7.2.4 Configuration precedence

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d028.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 7.2.4 Configuration precedence"></div>

**How to read it:** The highest source that has a value wins. A required setting with no value stops the application at start-up, which is what you want.

```python
import os
from pydantic import ValidationError
from pydantic_settings import BaseSettings, SettingsConfigDict

open(".env", "w").write("APP_NAME=from-file\nAPP_PORT=1111\n")

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_prefix="APP_")
    name: str
    port: int = 8000
    secret: str

os.environ["APP_PORT"] = "2222"
try:
    Settings()
except ValidationError as e:
    print("missing:", e.errors()[0]["loc"])
os.environ["APP_SECRET"] = "s"
s = Settings()
print(s.name, s.port)
```

```text
missing: ('secret',)
from-file 2222
```

### 7.2.5 Lifespan and the application factory

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d029.webp" width="1379" height="619" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** The pool is created once per process at start-up and closed at shutdown; requests only borrow from it.

```python
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.testclient import TestClient

def create_app(name):
    @asynccontextmanager
    async def lifespan(app):
        print("startup", name)
        app.state.pool = f"pool for {name}"
        yield
        print("shutdown", name)
    app = FastAPI(lifespan=lifespan)

    @app.get("/")
    def home(request: Request):
        return request.app.state.pool
    return app

with TestClient(create_app("test")) as c:
    print(c.get("/").json())
```

```text
startup test
pool for test
shutdown test
```

## Chapter 8: SQL and Relational Database Design

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d030.webp" width="1379" height="833" loading="lazy" decoding="async" alt="Diagram: Chapter 8: SQL and Relational Database Design"></div>

### 8.2.2 Tables, keys and relationships

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d031.webp" width="1379" height="463" loading="lazy" decoding="async" alt="Diagram: 8.2.2 Tables, keys and relationships"></div>

**How to read it:** The foreign key lives on the "many" side and points at the "one" side. The database enforces it.

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT UNIQUE NOT NULL);
CREATE TABLE todos (id INTEGER PRIMARY KEY, title TEXT, owner_id INTEGER REFERENCES users(id));
INSERT INTO users VALUES (1, 'asha'), (2, 'ben');
INSERT INTO todos (title, owner_id) VALUES ('Feed dog', 1), ('Buy eggs', 1);
""")
for row in db.execute("SELECT u.username, count(t.id) FROM users u "
                      "LEFT JOIN todos t ON t.owner_id = u.id GROUP BY u.id"):
    print(row)
try:
    db.execute("INSERT INTO todos (title, owner_id) VALUES ('x', 99)")
except sqlite3.IntegrityError as e:
    print(e)
```

```text
('asha', 2)
('ben', 0)
FOREIGN KEY constraint failed
```

### 8.2.6 Indexes

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d032.webp" width="1379" height="472" loading="lazy" decoding="async" alt="Diagram: 8.2.6 Indexes"></div>

**How to read it:** An index is a sorted copy of some columns that points to rows.

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE todos (id INTEGER PRIMARY KEY, owner_id INTEGER)")
query = "EXPLAIN QUERY PLAN SELECT * FROM todos WHERE owner_id = 42"
print(db.execute(query).fetchall()[0][-1])
db.execute("CREATE INDEX ix_owner ON todos (owner_id)")
print(db.execute(query).fetchall()[0][-1])
```

```text
SCAN todos
SEARCH todos USING COVERING INDEX ix_owner (owner_id=?)
```

### 8.2.7 Transactions

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d033.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 8.2.7 Transactions"></div>

**How to read it:** All or nothing. Other transactions never see only one half.

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE acc (name TEXT, bal INTEGER CHECK (bal >= 0))")
db.execute("INSERT INTO acc VALUES ('a', 50), ('b', 0)")
db.commit()
for amount in (30, 40):
    try:
        with db:                                   # commits or rolls back
            db.execute("UPDATE acc SET bal = bal + ? WHERE name = 'b'", (amount,))
            db.execute("UPDATE acc SET bal = bal - ? WHERE name = 'a'", (amount,))
    except sqlite3.IntegrityError:
        print("transfer of", amount, "rolled back")
    print(dict(db.execute("SELECT * FROM acc")))
```

```text
{'a': 20, 'b': 30}
transfer of 40 rolled back
{'a': 20, 'b': 30}
```

## Chapter 9: SQLAlchemy 2.x with FastAPI

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d034.webp" width="1379" height="1098" loading="lazy" decoding="async" alt="Diagram: Chapter 9: SQLAlchemy 2.x with FastAPI"></div>

### 9.2.2 The database session per request

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d035.webp" width="1379" height="760" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** One engine and pool per process; one session per request. The connection is borrowed only while a transaction is open.

```python
from sqlalchemy import create_engine, text
from sqlalchemy.orm import Session
from sqlalchemy.pool import QueuePool

engine = create_engine("sqlite:///x.db", poolclass=QueuePool)
with Session(engine) as session:
    print("opened:        ", engine.pool.checkedout(), "connections in use")
    session.execute(text("SELECT 1"))
    print("after a query: ", engine.pool.checkedout())
    session.commit()
    print("after commit:  ", engine.pool.checkedout())
```

```text
opened:         0 connections in use
after a query:  1
after commit:   0
```

### 9.5.1 Relationship loading and the N+1 problem

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d036.webp" width="1379" height="376" loading="lazy" decoding="async" alt="Diagram: 9.5.1 Relationship loading and the N+1 problem"></div>

**How to read it:** Count the queries, not the lines of Python.

```python
from sqlalchemy import ForeignKey, create_engine, event, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, relationship, selectinload

class Base(DeclarativeBase): pass
class Todo(Base):
    __tablename__ = "todos"
    id: Mapped[int] = mapped_column(primary_key=True)
    owner_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    todos: Mapped[list[Todo]] = relationship()

engine = create_engine("sqlite://")
Base.metadata.create_all(engine)
with Session(engine) as s:
    s.add_all(User(todos=[Todo()]) for _ in range(3))
    s.commit()
count = []
event.listen(engine, "before_cursor_execute", lambda *a: count.append(1))
for name, query in (("lazy", select(User)), ("selectinload", select(User).options(selectinload(User.todos)))):
    count.clear()
    with Session(engine) as s:
        for user in s.scalars(query):
            len(user.todos)
    print(f"{name:<13} {len(count)} statements")
```

```text
lazy          4 statements
selectinload  2 statements
```

## Chapter 10: PostgreSQL in Practice

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d037.webp" width="1379" height="805" loading="lazy" decoding="async" alt="Diagram: Chapter 10: PostgreSQL in Practice"></div>

### 10.2.5 Connection pooling

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d038.webp" width="1379" height="430" loading="lazy" decoding="async" alt="Diagram: 10.2.5 Connection pooling"></div>

**How to read it:** Multiply instances by workers by pool size. Each PostgreSQL connection is a server process.

```python
from sqlalchemy import create_engine
from sqlalchemy.exc import TimeoutError

engine = create_engine("postgresql+psycopg://postgres@127.0.0.1:5499/postgres",
                       pool_size=1, max_overflow=0, pool_timeout=1)
with engine.connect():
    try:
        engine.connect()
    except TimeoutError:
        print("second request: no connection within 1 s")
with engine.connect():
    print("after release: connected")
```

```text
second request: no connection within 1 s
after release: connected
```

### 10.5.2 Job claiming with SKIP LOCKED

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d039.webp" width="1379" height="607" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** A locked row is passed over instead of waited for, so workers never take the same job.

```python
import psycopg
url = "postgresql://postgres@127.0.0.1:5499/postgres"
with psycopg.connect(url, autocommit=True) as c:
    c.execute("DROP TABLE IF EXISTS vis_jobs")
    c.execute("CREATE TABLE vis_jobs (id int)")
    c.execute("INSERT INTO vis_jobs VALUES (1), (2)")
claim = "SELECT id FROM vis_jobs ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED"
with psycopg.connect(url) as a, psycopg.connect(url) as b:
    print("worker A claims", a.execute(claim).fetchone()[0])
    print("worker B claims", b.execute(claim).fetchone()[0])
```

```text
worker A claims 1
worker B claims 2
```

## Chapter 11: Database Migrations with Alembic

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d040.webp" width="1379" height="805" loading="lazy" decoding="async" alt="Diagram: Chapter 11: Database Migrations with Alembic"></div>

### 11.2.1 The revision chain

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d041.webp" width="1379" height="430" loading="lazy" decoding="async" alt="Diagram: 11.2.1 The revision chain"></div>

**How to read it:** upgrade moves down the picture and downgrade moves up. The table alembic_version records where a database is.

```python
from alembic import command
from alembic.config import Config
from alembic.script import ScriptDirectory

cfg = Config()
cfg.set_main_option("script_location", "mig")
import pathlib
pathlib.Path("mig/versions").mkdir(parents=True, exist_ok=True)
for f in pathlib.Path("mig/versions").glob("*.py"):
    f.unlink()
for rev, down, name in (("r1", None, "create users"), ("r2", "r1", "add phone")):
    pathlib.Path(f"mig/versions/{rev}.py").write_text(
        f'"""{name}"""\nrevision = "{rev}"\ndown_revision = {down!r}\n')
for script in ScriptDirectory.from_config(cfg).walk_revisions():
    print(script.down_revision, "->", script.revision, script.doc)
```

```text
r1 -> r2 add phone
None -> r1 create users
```

### 11.5.3 Zero-downtime changes: expand and contract

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d042.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 11.5.3 Zero-downtime changes: expand and contract"></div>

**How to read it:** At every step, the code already running and the code being deployed both work with the schema.

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE u (full_name TEXT)")
db.execute("INSERT INTO u VALUES ('Asha R'), ('Ben K')")
db.execute("ALTER TABLE u ADD COLUMN display_name TEXT")
db.execute("UPDATE u SET display_name = full_name WHERE display_name IS NULL")
print("backfilled:", db.execute("SELECT * FROM u").fetchall())
db.execute("ALTER TABLE u DROP COLUMN full_name")
print("contracted:", db.execute("SELECT * FROM u").fetchall())
```

```text
backfilled: [('Asha R', 'Asha R'), ('Ben K', 'Ben K')]
contracted: [('Asha R',), ('Ben K',)]
```

## Chapter 12: Authentication

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d043.webp" width="1379" height="1031" loading="lazy" decoding="async" alt="Diagram: Chapter 12: Authentication"></div>

### 12.2.4 Authentication flow with access and refresh tokens

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d044.webp" width="1379" height="830" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** The access token is short-lived and checked by signature. The refresh token is stored by the server so it can be revoked, and works once.

```python
import secrets
store = {}

def issue(user):
    token = secrets.token_urlsafe(8)
    store[token] = user
    return token

def refresh(token):
    user = store.pop(token, None)           # single use
    return None if user is None else issue(user)

first = issue("asha")
second = refresh(first)
print("rotated:", second is not None and second != first)
print("old token again:", refresh(first))
store.clear()                                # logout
print("after logout:", refresh(second))
```

```text
rotated: True
old token again: None
after logout: None
```

### 12.2.3 How a token is verified

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d045.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 12.2.3 How a token is verified"></div>

**How to read it:** A JWT is signed, not encrypted: anyone can read it, but only the holder of the key can create a valid one.

```python
import time, jwt
key = "k" * 32
good = jwt.encode({"sub": "1", "exp": time.time() + 60}, key, "HS256")
old = jwt.encode({"sub": "1", "exp": time.time() - 1}, key, "HS256")
forged = jwt.encode({"sub": "1", "exp": time.time() + 60}, "x" * 32, "HS256")
for name, token in (("good", good), ("expired", old), ("wrong key", forged)):
    try:
        print(name, "->", jwt.decode(token, key, algorithms=["HS256"])["sub"])
    except jwt.InvalidTokenError as e:
        print(name, "->", type(e).__name__)
```

```text
good -> 1
expired -> ExpiredSignatureError
wrong key -> InvalidSignatureError
```

### 12.2.2 Password hashing

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d046.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 12.2.2 Password hashing"></div>

**How to read it:** Hashing is one way: the password is never recovered, only checked.

```python
from pwdlib import PasswordHash
h = PasswordHash.recommended()
a, b = h.hash("secret-pass"), h.hash("secret-pass")
print(a.split("$")[1], "| same input, same hash?", a == b)
print(h.verify("secret-pass", a), h.verify("wrong", a))
```

```text
argon2id | same input, same hash? False
True False
```

## Chapter 13: Authorization and API Security

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d047.webp" width="1379" height="899" loading="lazy" decoding="async" alt="Diagram: Chapter 13: Authorization and API Security"></div>

### 13.2.1 Authorization flow: three checks

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d048.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 13.2.1 Authorization flow: three checks"></div>

**How to read it:** Authentication says who you are. These three checks say what you may do, and passing one does not skip the others.

```python
from typing import Annotated
from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.testclient import TestClient

app = FastAPI()
DOCS = {1: {"owner": "asha", "title": "Plan"}}

def user(x_user: Annotated[str, Header()]):
    return x_user

@app.get("/docs-api/{n}")
def read(n: int, me: Annotated[str, Depends(user)]):
    doc = DOCS.get(n)
    if doc is None or doc["owner"] != me:
        raise HTTPException(404)
    return {"title": doc["title"]}

c = TestClient(app)
for who in ("asha", "ben"):
    r = c.get("/docs-api/1", headers={"X-User": who})
    print(who, r.status_code, r.json())
```

```text
asha 200 {'title': 'Plan'}
ben 404 {'detail': 'Not Found'}
```

### 13.2.4 CORS preflight

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d049.webp" width="1379" height="524" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** CORS is enforced by the browser. curl and servers ignore it, so it is not access control.

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.testclient import TestClient

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["https://app.example"], allow_methods=["GET"])
app.get("/")(lambda: "data")

c = TestClient(app)
for origin in ("https://app.example", "https://evil.example"):
    r = c.get("/", headers={"Origin": origin})
    print(origin, r.status_code, r.headers.get("access-control-allow-origin"))
```

```text
https://app.example 200 https://app.example
https://evil.example 200 None
```

## Chapter 14: Testing

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d050.webp" width="1379" height="833" loading="lazy" decoding="async" alt="Diagram: Chapter 14: Testing"></div>

### 14.2.3 Testing flow with TestClient

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d051.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 14.2.3 Testing flow with TestClient"></div>

**How to read it:** The test exercises your application for real; only the dependencies you override are replaced.

```python
from typing import Annotated
from fastapi import Depends, FastAPI
from fastapi.testclient import TestClient

app, sent = FastAPI(), []

def mailer():
    raise RuntimeError("real mail server")

@app.post("/invite/{email}", status_code=201)
def invite(email: str, send: Annotated[object, Depends(mailer)]):
    send(email)

app.dependency_overrides[mailer] = lambda: sent.append
r = TestClient(app).post("/invite/a@b.co")
print(r.status_code, sent)
app.dependency_overrides.clear()
```

```text
201 ['a@b.co']
```

### 14.2.4 Database test isolation

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d052.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 14.2.4 Database test isolation"></div>

**How to read it:** The application believes it committed; the test still leaves the database empty.

```python
from sqlalchemy import create_engine, event, text
from sqlalchemy.orm import Session

engine = create_engine("sqlite://")
event.listen(engine, "connect", lambda c, r: setattr(c, "isolation_level", None))
event.listen(engine, "begin", lambda c: c.exec_driver_sql("BEGIN"))
with engine.begin() as c:
    c.execute(text("CREATE TABLE t (n int)"))
with engine.connect() as conn:
    outer = conn.begin()
    with Session(bind=conn, join_transaction_mode="create_savepoint") as s:
        s.execute(text("INSERT INTO t VALUES (1)"))
        s.commit()
        print("inside the test:", s.scalar(text("SELECT count(*) FROM t")))
    outer.rollback()
with engine.connect() as conn:
    print("after the test: ", conn.scalar(text("SELECT count(*) FROM t")))
```

```text
inside the test: 1
after the test:  0
```

## Chapter 15: Middleware, Logging and Observability

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d053.webp" width="1379" height="767" loading="lazy" decoding="async" alt="Diagram: Chapter 15: Middleware, Logging and Observability"></div>

### 15.3 Middleware order

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d054.webp" width="1379" height="549" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** The last middleware added is the outermost: first to see the request and last to see the response.

```python
from fastapi import FastAPI, Request
from fastapi.testclient import TestClient

app = FastAPI()

def layer(name):
    async def middleware(request: Request, call_next):
        print(name, "in")
        response = await call_next(request)
        print(name, "out")
        return response
    return middleware

app.middleware("http")(layer("added first"))
app.middleware("http")(layer("added second"))
app.get("/")(lambda: print("endpoint"))
TestClient(app).get("/")
```

```text
added second in
added first in
endpoint
added first out
added second out
```

### 15.2.2 The three signals

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d055.webp" width="1379" height="376" loading="lazy" decoding="async" alt="Diagram: 15.2.2 The three signals"></div>

**How to read it:** Metrics tell you that something is wrong, traces where, and logs why.

```python
import json, time, uuid
from collections import Counter

requests = Counter()
start = time.perf_counter()
time.sleep(0.02)                                   # the work
rid, ms = uuid.uuid4().hex[:8], (time.perf_counter() - start) * 1000
requests[("GET", "/items/{id}", 200)] += 1
print("log:   ", json.dumps({"request_id": rid, "route": "/items/{id}", "status": 200}))
print("metric:", dict(requests))
print(f"trace:  span GET /items/{{id}} took {ms:.0f} ms")
```

```text
log:    {"request_id": "fec0680e", "route": "/items/{id}", "status": 200}
metric: {('GET', '/items/{id}', 200): 1}
trace:  span GET /items/{id} took 21 ms
```

## Chapter 16: Files, Streaming, Server-Sent Events and WebSockets

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d056.webp" width="1379" height="673" loading="lazy" decoding="async" alt="Diagram: Chapter 16: Files, Streaming, Server-Sent Events and WebSockets"></div>

### 16.2.1 Safe file upload

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d057.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 16.2.1 Safe file upload"></div>

**How to read it:** Never trust the client's file name or content type.

```python
from fastapi import FastAPI, HTTPException, UploadFile
from fastapi.testclient import TestClient

app = FastAPI()

@app.post("/upload", status_code=201)
def upload(file: UploadFile):
    data = file.file.read(1001)
    if len(data) > 1000:
        raise HTTPException(413, "Too large")
    if not data.startswith(b"\x89PNG"):
        raise HTTPException(415, "Not a PNG")
    return {"bytes": len(data)}

c = TestClient(app)
for name, data in (("ok.png", b"\x89PNG..."), ("fake.png", b"<script>"), ("big.png", b"x" * 2000)):
    r = c.post("/upload", files={"file": (name, data, "image/png")})
    print(name, r.status_code, r.json())
```

```text
ok.png 201 {'bytes': 7}
fake.png 415 {'detail': 'Not a PNG'}
big.png 413 {'detail': 'Too large'}
```

### 16.2.3 Which real-time technique?

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d058.webp" width="1379" height="430" loading="lazy" decoding="async" alt="Diagram: 16.2.3 Which real-time technique?"></div>

**How to read it:** Choose the simplest one that fits. SSE is ordinary HTTP and reconnects by itself in browsers.

```python
from fastapi import FastAPI, WebSocket
from fastapi.responses import StreamingResponse
from fastapi.testclient import TestClient

app = FastAPI()

@app.get("/events")
def events():
    return StreamingResponse((f"data: {n}\n\n" for n in (1, 2)), media_type="text/event-stream")

@app.websocket("/ws")
async def ws(socket: WebSocket):
    await socket.accept()
    await socket.send_text("echo " + await socket.receive_text())

c = TestClient(app)
print(repr(c.get("/events").text))
with c.websocket_connect("/ws") as s:
    s.send_text("hi")
    print(s.receive_text())
```

```text
'data: 1\n\ndata: 2\n\n'
echo hi
```

## Chapter 17: Templates and Full-Stack Basics

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d059.webp" width="1379" height="767" loading="lazy" decoding="async" alt="Diagram: Chapter 17: Templates and Full-Stack Basics"></div>

### 17.2.4 Form submission: POST, redirect, GET

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d060.webp" width="1379" height="634" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** The redirect means that refreshing the page repeats a harmless GET, not the POST.

```python
from typing import Annotated
from fastapi import FastAPI, Form
from fastapi.responses import RedirectResponse
from fastapi.testclient import TestClient

app, notes = FastAPI(), []

@app.post("/notes")
def add(text: Annotated[str, Form()]):
    notes.append(text)
    return RedirectResponse("/notes", status_code=303)

app.get("/notes")(lambda: notes)

r = TestClient(app).post("/notes", data={"text": "milk"})
print("first:", r.history[0].status_code, "then:", r.status_code, r.json())
```

```text
first: 303 then: 200 ['milk']
```

### 17.2.3 XSS and escaping

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d061.webp" width="1379" height="317" loading="lazy" decoding="async" alt="Diagram: 17.2.3 XSS and escaping"></div>

**How to read it:** Jinja2 escapes values in HTML templates. Marking a value "safe" switches that protection off.

```python
from jinja2 import Environment
env = Environment(autoescape=True)
note = "<script>steal()</script>"
print(env.from_string("<li>{{ n }}</li>").render(n=note))
print(env.from_string("<li>{{ n | safe }}</li>").render(n=note))
```

```text
<li>&lt;script&gt;steal()&lt;/script&gt;</li>
<li><script>steal()</script></li>
```

## Chapter 18: Background Jobs, Caching and Scaling

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d062.webp" width="1379" height="965" loading="lazy" decoding="async" alt="Diagram: Chapter 18: Background Jobs, Caching and Scaling"></div>

### 18.2.1 Background tasks

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d063.webp" width="1379" height="494" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** BackgroundTasks is fine for small, losable work. Use a durable queue when the work must happen.

```python
from fastapi import BackgroundTasks, FastAPI
from fastapi.testclient import TestClient

app, log = FastAPI(), []

@app.post("/signup", status_code=202)
def signup(tasks: BackgroundTasks):
    tasks.add_task(log.append, "email sent")
    log.append("endpoint returns")

r = TestClient(app).post("/signup")
print(r.status_code, log)
```

```text
202 ['endpoint returns', 'email sent']
```

### 18.5.2 A durable job queue

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d064.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 18.5.2 A durable job queue"></div>

**How to read it:** A job row moves between states, so a crash loses nothing. Jobs can run twice, so make them idempotent.

```python
job = {"state": "pending", "attempts": 0}

def work(job, results):
    while job["state"] == "pending":
        job["state"], job["attempts"] = "running", job["attempts"] + 1
        if results.pop(0):
            job["state"] = "done"
        else:
            job["state"] = "pending" if job["attempts"] < 3 else "failed"
    return job

print(work(dict(job), [False, True]))
print(work(dict(job), [False, False, False]))
```

```text
{'state': 'done', 'attempts': 2}
{'state': 'failed', 'attempts': 3}
```

### 18.2.3 Cache-aside

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d065.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 18.2.3 Cache-aside"></div>

**How to read it:** On a write, update the database and then delete the cached key. The key must include everything that changes the answer, such as the user.

```python
import fakeredis
r, loads = fakeredis.FakeRedis(decode_responses=True), []

def get_todos(user):
    key = f"todos:{user}"
    if (hit := r.get(key)) is not None:
        return hit
    loads.append(user)
    r.set(key, f"list of {user}", ex=60)
    return r.get(key)

get_todos(1); get_todos(1); get_todos(2)
print("database loads:", loads)
r.delete("todos:1")                      # after a write
get_todos(1)
print("database loads:", loads)
```

```text
database loads: [1, 2]
database loads: [1, 2, 1]
```

## Chapter 19: Git, GitHub and Continuous Integration

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d066.webp" width="1379" height="1031" loading="lazy" decoding="async" alt="Diagram: Chapter 19: Git, GitHub and Continuous Integration"></div>

### 19.2.2 Git areas and commands

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d067.webp" width="1379" height="430" loading="lazy" decoding="async" alt="Diagram: 19.2.2 Git areas and commands"></div>

**How to read it:** Changes move downward one command at a time. git fetch brings remote history back; git pull also merges it.

```python
import subprocess, pathlib, shutil, stat, os

def remove(func, path, _):
    os.chmod(path, stat.S_IWRITE)
    func(path)

shutil.rmtree("repo", onerror=remove) if os.path.exists("repo") else None
pathlib.Path("repo").mkdir()

def git(*args):
    return subprocess.run(["git", "-C", "repo", *args], capture_output=True, text=True).stdout.strip()

git("init", "-q")
pathlib.Path("repo/app.py").write_text("x = 1\n")
print(git("status", "--short"))
git("add", "app.py")
print(git("status", "--short"))
git("-c", "user.name=demo", "-c", "user.email=demo@example.com", "commit", "-qm", "first")
print(git("log", "--format=%s"))
```

```text
?? app.py
A  app.py
first
```

### 19.2.4 Continuous integration pipeline

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d068.webp" width="1379" height="543" loading="lazy" decoding="async" alt="Diagram: 19.2.4 Continuous integration pipeline"></div>

**How to read it:** Each step runs only if the one above passed.

```python
import subprocess, sys, pathlib

pathlib.Path("test_a.py").write_text("def test_add():\n    assert 1 + 1 == 2\n")
for step in (["ruff", "check", "--isolated", "test_a.py"], ["pytest", "-q", "-p", "no:cacheprovider", "test_a.py"]):
    r = subprocess.run([sys.executable, "-m", *step], capture_output=True, text=True)
    print(step[0], "->", "pass" if r.returncode == 0 else "fail")
```

```text
ruff -> pass
pytest -> pass
```

## Chapter 20: Docker and Deployment

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d069.webp" width="1379" height="938" loading="lazy" decoding="async" alt="Diagram: Chapter 20: Docker and Deployment"></div>

### 20.2.1 From Dockerfile to running container

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d070.webp" width="1379" height="430" loading="lazy" decoding="async" alt="Diagram: 20.2.1 From Dockerfile to running container"></div>

**How to read it:** An image is the package; a container is one running copy of it.

> **Not run:** it needs Docker. The recorded Compose run is in handbook section 20.5.

```bash
docker build -t my-api .
docker run -p 8000:8000 -e SHOP_SECRET_KEY=... my-api
```

### 20.2.2 Deployment flow

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d071.webp" width="1379" height="579" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** Migrate once, then replace instances one by one, sending traffic only to ready ones.

```python
import os
os.environ.pop("DATABASE_URL", None)

def start(env):
    missing = [k for k in ("DATABASE_URL", "SECRET_KEY") if not env.get(k)]
    return f"refuse to start, missing {missing}" if missing else "ready"

print(start(os.environ))
print(start({"DATABASE_URL": "postgresql://db/app", "SECRET_KEY": "from-secret-store"}))
```

```text
refuse to start, missing ['DATABASE_URL', 'SECRET_KEY']
ready
```

## Chapter 21: LLM APIs with FastAPI

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d072.webp" width="1379" height="899" loading="lazy" decoding="async" alt="Diagram: Chapter 21: LLM APIs with FastAPI"></div>

### 21.5.2 Streaming an answer

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d073.webp" width="1379" height="690" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** The status code is sent before the answer is complete, so later failures must be reported as an event.

```python
from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from fastapi.testclient import TestClient

app = FastAPI()

def fake_model():
    yield "Hel"
    yield "lo"
    raise ConnectionError

def events():
    try:
        for piece in fake_model():
            yield f"event: token\ndata: {piece}\n\n"
        yield "event: done\ndata: \n\n"
    except ConnectionError:
        yield "event: error\ndata: model_unreachable\n\n"

app.get("/chat")(lambda: StreamingResponse(events(), media_type="text/event-stream"))
r = TestClient(app).get("/chat")
print(r.status_code)
print(r.text.strip())
```

```text
200
event: token
data: Hel

event: token
data: lo

event: error
data: model_unreachable
```

### 21.2.4 The tool loop

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d074.webp" width="1379" height="576" loading="lazy" decoding="async" alt="Diagram: 21.2.4 The tool loop"></div>

**How to read it:** The model only proposes. Authorisation and execution stay in your code.

```python
replies = [{"stop_reason": "tool_use", "tool": "list_todos", "args": {}},
           {"stop_reason": "end_turn", "text": "You need eggs."}]
TOOLS = {"list_todos": lambda user: {1: ["Buy eggs"]}.get(user, [])}

def ask(user, max_turns=3):
    for turn in range(max_turns):
        reply = replies.pop(0)                       # stands in for the model
        if reply["stop_reason"] == "end_turn":
            return reply["text"]
        print("turn", turn, "tool result:", TOOLS[reply["tool"]](user))
    raise RuntimeError("too many turns")

print(ask(user=1))
```

```text
turn 0 tool result: ['Buy eggs']
You need eggs.
```

## Chapter 22: RAG and Agent Backends

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d075.webp" width="1379" height="1031" loading="lazy" decoding="async" alt="Diagram: Chapter 22: RAG and Agent Backends"></div>

### 22.2.1 The RAG pipeline

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d076.webp" width="1379" height="634" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** Retrieval happens in your code before the model is called, so access control is applied there.

```python
import math, re
CHUNKS = [(1, "a", "annual leave is 24 days"), (2, "a", "laptop password needs 14 characters"),
          (3, "b", "annual leave for directors")]
words = sorted({w for _, _, t in CHUNKS for w in t.split()})

def embed(text):                                  # word counts, not a real embedding
    v = [re.findall(r"\w+", text.lower()).count(w) for w in words]
    n = math.sqrt(sum(x * x for x in v)) or 1
    return [x / n for x in v]

def search(tenant, question):
    q = embed(question)
    scored = [(round(sum(x * y for x, y in zip(q, embed(t))), 2), i) for i, ten, t in CHUNKS if ten == tenant]
    return sorted(scored, reverse=True)

print("tenant a:", search("a", "how much annual leave"))
```

```text
tenant a: [(0.63, 1), (0.0, 2)]
```

### 22.5.2 Human approval for actions

<div class="figure-wrap"><img class="figure" src="/img/fastapi/d077.webp" width="1379" height="509" loading="lazy" decoding="async" alt="Sequence diagram"></div>

**How to read it:** The model cannot reach the confirm step, because confirming is a separate request made by the user.

```python
pending, files = {}, {"old.md"}

def propose(name):
    pending["t1"] = ("asha", name)
    return "t1"

def confirm(user, token):
    owner, name = pending.get(token, (None, None))
    if owner != user:
        return "refused"
    del pending[token]
    files.discard(name)
    return "deleted"

token = propose("old.md")
print("after proposing:", files)
print(confirm("ben", token), confirm("asha", token), confirm("asha", token), files)
```

```text
after proposing: {'old.md'}
refused deleted refused set()
```

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
