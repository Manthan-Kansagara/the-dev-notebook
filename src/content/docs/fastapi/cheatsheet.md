---
title: "FastAPI cheat sheet"
description: "FastAPI cheat sheet: HTTP, async, validation, databases, login, testing and deployment."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:210}"}]
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Read this the day before an interview.

Read this the day before. Section numbers (1.2.5) are those of the handbook. In each split box the code is on the left and its real result on the right. These imports and two objects are assumed everywhere:

```python
from typing import Annotated
from fastapi import FastAPI, Depends, HTTPException, Query, Header, Body
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field, ValidationError
import asyncio, time, sqlite3
app = FastAPI(); c = TestClient(app)
```

## 1. HTTP, REST and APIs

| Method (1.2.4) | Use | Idempotent | Typical success |
|---|---|---|---|
| GET | Read | Yes (also safe) | 200 |
| POST | Create or process | No | 201, or 202 if accepted |
| PUT | Replace | Yes | 200 or 204 |
| PATCH | Change part | Not guaranteed | 200 |
| DELETE | Remove | Yes | 204 |

Status (1.2.5): **400** malformed, **401** not authenticated, **403** not allowed, **404** not found, **405** wrong method, **409** conflict, **422** invalid data, **429** too many requests, **500** our bug, **502** bad upstream, **503** unavailable.

- Path identifies a resource; query filters, sorts or pages; headers carry metadata such as the token (1.2.6).
- Stateless: every request carries what is needed. REST-style APIs rarely use hypermedia (1.2.8).

## 2. Concurrency and async (2.2)

```python
async def job(n):
    await asyncio.sleep(0.2); return n

async def main():
    t = time.perf_counter()
    a = [await job(1), await job(2)]
    print(a, round(time.perf_counter()-t, 1))
    t = time.perf_counter()
    b = await asyncio.gather(job(1), job(2))
    print(b, round(time.perf_counter()-t, 1))
asyncio.run(main())
```

Output:

```text
[1, 2] 0.4
[1, 2] 0.2
```

| Endpoint | Runs on | Put here |
|---|---|---|
| `def` | A worker thread | Blocking libraries |
| `async def` | The event loop | Only awaitable I/O |

- Trap: `time.sleep` or a synchronous query inside `async def` blocks every request.
- `await` alone does not overlap work. `gather` leaves siblings running on failure; `TaskGroup` cancels them.
- CPU-heavy work needs processes or a worker, not asyncio.

## 3. First application, routing and parameters

```python
@app.get("/books/mine")
def mine(): return "mine"

@app.get("/books/{book_id}")
def one(book_id: int, q: str | None = None,
        limit: Annotated[int, Query(le=50)] = 10):
    return [book_id, q, limit]

print(c.get("/books/mine").json())
print(c.get("/books/7?q=a").json())
print(c.get("/books/abc").status_code)
print(c.get("/books/7?limit=99").status_code)
```

Output:

```text
mine
[7, 'a', 10]
422
422
```

- Where a parameter comes from (3.2.4): in the path → path; `Header`/`Body` marker → that; Pydantic model → body; other simple type → query.
- Trap: routes match in declaration order, so fixed paths go first (3.2.5).
- Trap: `str | None` with no default is still required.

## 4. Pydantic v2 and validation

```python
class Book(BaseModel):
    title: str = Field(min_length=2)
    rating: int = Field(gt=0, le=5)
    note: str | None = None

b = Book(title="Dune", rating="4")
print(b.rating + 1)
print(b.model_dump(exclude_unset=True))
try: Book(title="D", rating=9)
except ValidationError as e:
    print([x["loc"][0] for x in e.errors()])
```

Output:

```text
5
{'title': 'Dune', 'rating': 4}
['title', 'rating']
```

| Declaration (4.2.2) | Must send? | May be null? |
|---|---|---|
| `x: str` | Yes | No |
| `x: str = "a"` | No | No |
| `x: str \| None` | Yes | Yes |
| `x: str \| None = None` | No | Yes |

- v1 → v2 (4.2.7): `dict` → `model_dump`, `parse_obj` → `model_validate`, `orm_mode` → `from_attributes`, `@validator` → `@field_validator`.
- Separate input, stored and output models stop mass assignment and leaks. PATCH: `exclude_unset=True`.
- Money: `Decimal`, not `float`.

## 5. Responses and error handling

```python
class UserOut(BaseModel):
    name: str

@app.post("/u", response_model=UserOut, status_code=201)
def make():
    return {"name": "asha", "password": "x"}

@app.get("/u/{i}")
def get(i: int):
    raise HTTPException(404, "User not found")

r = c.post("/u"); print(r.status_code, r.json())
r = c.get("/u/1"); print(r.status_code, r.json())
```

Output:

```text
201 {'name': 'asha'}
404 {'detail': 'User not found'}
```

- `response_model` filters; returning a `Response` object skips filtering (5.2.1).
- One error shape through exception handlers; register Starlette's `HTTPException` to catch router 404/405 (5.2.4).
- Offset pagination is simple; cursor pagination is stable and fast on large data (5.2.5).

## 6. Dependency injection

```python
def session():
    print("open")
    try: yield "db"
    finally: print("close")

DB = Annotated[str, Depends(session)]
def user(db: DB): return "asha"

@app.get("/me")
def me(u: Annotated[str, Depends(user)], db: DB):
    print("endpoint"); return u

print(c.get("/me").json())
app.dependency_overrides[user] = lambda: "test"
print(c.get("/me").json())
```

Output:

```text
open
endpoint
close
asha
open
endpoint
close
test
```

- One `open` per request although two places need it: the result is cached (6.2.3).
- Trap: overrides must use the exact function object; clear them after the test.
- Middleware wraps everything; dependencies apply where declared and can return values (6.2.8).

## 7. Architecture and configuration

| Layer (7.2.3) | Does | Must not |
|---|---|---|
| Route | HTTP in and out | Hold business rules |
| Service | Rules, transaction | Know about HTTP |
| Repository | Queries | Commit |

```python
from contextlib import asynccontextmanager
@asynccontextmanager
async def life(a):
    print("start"); yield; print("stop")

with TestClient(FastAPI(lifespan=life)):
    print("serving")
```

Output:

```text
start
serving
stop
```

- Setting priority (7.2.4): argument, then environment variable, then `.env`, then default.
- A leaked secret: revoke first, then clean history.
- `create_all` never alters an existing table.

## 8. SQL and database design

```python
db = sqlite3.connect(":memory:")
db.executescript("""create table u(id integer primary key, n);
create table t(o int);
insert into u values(1,'asha'),(2,'ben');
insert into t values(1),(1);""")
for row in db.execute("""select n, count(t.o) from u
  left join t on t.o=u.id group by u.id"""): print(row)
name = "' or '1'='1"
print(len(db.execute(f"select * from u where n='{name}'").fetchall()))
print(len(db.execute("select * from u where n=?",[name]).fetchall()))
```

Output:

```text
('asha', 2)
('ben', 0)
2
0
```

| Pair | Difference |
|---|---|
| WHERE / HAVING | Rows before grouping / groups after |
| Inner / left join | Matches only / all left rows |
| DELETE / DROP | Rows / the table |

- ACID (8.2.7): atomic, consistent, isolated, durable.
- Traps: `= NULL` is never true; PostgreSQL does not index foreign keys for you; SQLite ignores foreign keys unless enabled.

## 9. SQLAlchemy 2.x

```python
from sqlalchemy import create_engine, select, event, ForeignKey
from sqlalchemy.orm import (DeclarativeBase, Mapped,
    mapped_column as col, relationship, Session, selectinload)
class Base(DeclarativeBase): pass
class U(Base):
    __tablename__="u"; id: Mapped[int]=col(primary_key=True)
    ts: Mapped[list["T"]]=relationship()
class T(Base):
    __tablename__="t"; id: Mapped[int]=col(primary_key=True)
    owner: Mapped[int]=col(ForeignKey("u.id"))
e=create_engine("sqlite://"); Base.metadata.create_all(e)
with Session(e) as s: s.add_all([U(ts=[T()]) for _ in "abc"]); s.commit()
sql=[]; event.listen(e,"before_cursor_execute",lambda *a: sql.append(1))
for opts in ([], [selectinload(U.ts)]):
    sql.clear()
    with Session(e) as s:
        for u in s.scalars(select(U).options(*opts)): u.ts
    print(len(sql))
```

Output:

```text
4
2
```

- Engine: one per process. Session: one per request, never shared between tasks (9.2.2).
- `flush` sends SQL inside the transaction; `commit` makes it permanent.
- `joinedload` for one related object, `selectinload` for collections.
- Async: `expire_on_commit=False`, or attribute access raises `MissingGreenlet`.

## 10. PostgreSQL (10.2)

```python
import os, psycopg
with psycopg.connect(os.environ["DB"], autocommit=True) as db:
    db.execute("create temp table k(name text primary key, n int)")
    q = """insert into k values('a',1) on conflict(name)
           do update set n = k.n + 1 returning n"""
    print(db.execute(q).fetchone()[0], db.execute(q).fetchone()[0])
    print(db.execute("""select '{"a":{"b":5}}'::jsonb
                        #>> '{a,b}'""").fetchone()[0])
```

Output:

```text
1 2
5
```

- Use `timestamptz`, `numeric` for money, `jsonb` rather than `json`.
- The app connects as a role with only the rights it needs.
- Total connections = instances × workers × pool size.
- `for update skip locked` lets workers take different jobs. Long transactions stop vacuum.

## 11. Alembic (11.2)

```bash title="Not run here: needs a project and database"
alembic init migrations
alembic revision --autogenerate -m "add phone"
alembic upgrade head
alembic downgrade -1
alembic stamp head
```

- Read every autogenerated script. Trap: a rename appears as drop plus add, which loses data.
- New required column: add nullable, backfill, then NOT NULL. Zero downtime: expand, then contract.
- `stamp` only records a revision. Two heads: `alembic merge`.

## 12. Authentication

```python
import jwt, time
from pwdlib import PasswordHash
h = PasswordHash.recommended()
saved = h.hash("secret")
print(saved[:9], h.verify("secret", saved))
key = "k"*32
tok = jwt.encode({"sub":"1","exp":time.time()+60}, key, "HS256")
print(jwt.decode(tok, key, algorithms=["HS256"])["sub"])
old = jwt.encode({"exp": time.time()-1}, key, "HS256")
try: jwt.decode(old, key, algorithms=["HS256"])
except jwt.ExpiredSignatureError: print("expired")
```

Output:

```text
$argon2id True
1
expired
```

- A JWT is **signed, not encrypted**. Always pass `algorithms=[...]` (12.2.3).
- Short access token; refresh token stored server-side, rotated, single use (12.2.4).
- Same error for unknown user and wrong password.

## 13. Authorisation and API security

| Check (13.2.1) | Question | Fail with |
|---|---|---|
| Function | May this role call it? | 403 |
| Object | Is this row yours? | 404 |
| Property | May you read or set this field? | Filtered or 422 |

- Trap (IDOR/BOLA): fetching by id alone. Filter by owner in the query.
- CORS is a browser rule, not protection. CSRF matters with cookies.
- SSRF: never fetch a user's URL without an allow list.

## 14. Testing

```python
import pytest
@app.get("/sq/{n}")
def sq(n: int): return n*n

for n, code in [("3", 200), ("x", 422)]:
    print(c.get(f"/sq/{n}").status_code == code)
with pytest.raises(ZeroDivisionError): 1/0
print("raised")
```

Output:

```text
True
True
raised
```

- Fixtures give setup by name (`conftest.py`); `parametrize` runs one test with many inputs (14.2.2).
- Replace external services with `dependency_overrides`; isolate the database by rolling back.
- Trap: coverage shows lines run, not behaviour checked. Test with a second user.

## 15. Middleware and observability

```python
def make(name):
    async def mw(request, call_next):
        print("in", name); r = await call_next(request)
        print("out", name); return r
    return mw
app.middleware("http")(make("first"))
app.middleware("http")(make("second"))
app.get("/")(lambda: print("endpoint"))
c.get("/")
```

Output:

```text
in second
in first
endpoint
out first
out second
```

| Signal | Answers |
|---|---|
| Logs | What happened |
| Metrics | How much, how often: alert on these |
| Traces | Where the time went |

- Liveness: restart me? Readiness: send me traffic? Do not check the database in liveness.
- Never log secrets. No user ids in metric labels.

## 16. Files, streaming and WebSockets

```python
from fastapi import UploadFile, WebSocket
from fastapi.responses import StreamingResponse
@app.post("/up")
def up(f: UploadFile): return [f.filename, len(f.file.read())]
@app.get("/s")
def s():
    return StreamingResponse((f"data: {i}\n\n" for i in (1,2)),
                             media_type="text/event-stream")
@app.websocket("/ws")
async def ws(w: WebSocket):
    await w.accept(); await w.send_text("echo " + await w.receive_text())

print(c.post("/up", files={"f": ("a.txt", b"hello")}).json())
print(repr(c.get("/s").text))
with c.websocket_connect("/ws") as w:
    w.send_text("hi"); print(w.receive_text())
```

Output:

```text
['a.txt', 5]
'data: 1\n\ndata: 2\n\n'
echo hi
```

| Need (16.2.3) | Use |
|---|---|
| Server sends events | Server-Sent Events |
| Both sides send any time | WebSocket |
| One large file or export | Streaming response |

- Uploads: limit size, check content, choose the file name, store outside the public folder.
- After streaming starts the status cannot change: send an error event.

## 17. Templates and full stack

```python
from jinja2 import Environment
t = "<p>{{ x }}</p>"
print(Environment(autoescape=True).from_string(t).render(x="<b>"))
print(Environment(autoescape=False).from_string(t).render(x="<b>"))
```

Output:

```text
<p>&lt;b&gt;</p>
<p><b></p>
```

| Attack (17.2.3) | What happens | Defence |
|---|---|---|
| XSS | Attacker's script runs in the page | Escape output; no `safe` on user input |
| CSRF | Browser sends your cookie for them | SameSite cookie and CSRF token |

- After a form POST, redirect with **303**. Cookies: `HttpOnly`, `Secure`, `SameSite`.

## 18. Background jobs, caching and scaling

```python
from fastapi import BackgroundTasks
log = []
@app.post("/s", status_code=202)
def sign(t: BackgroundTasks):
    t.add_task(log.append, "mail"); log.append("endpoint")

print(c.post("/s").status_code, log)
```

Output:

```text
202 ['endpoint', 'mail']
```

| | BackgroundTasks | Job queue |
|---|---|---|
| Runs in | Same process | Separate workers |
| Survives a crash | No | Yes |
| Retries | None | Yes |

- Delivery is at least once, so make jobs idempotent (18.2.2).
- Cache-aside: read cache, else load and store with a TTL; delete the key on write. The key must include the user.
- Scale out only when the app keeps no local state.

## 19. Git and CI (19.2)

```bash title="Not run here: needs a remote repository"
git switch -c feature
git add -p && git commit -m "Add filter"
git fetch && git rebase origin/main
git push -u origin feature
git revert <commit>
```

- `merge` keeps both histories; `rebase` rewrites commits, so not on shared ones.
- `revert` is safe on shared branches; `reset` rewrites history.
- `.gitignore` does not affect tracked files. CI runs lint and tests on every push.

## 20. Docker and deployment (20.2)

```dockerfile title="Not run here: see handbook section 20.5"
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
USER nobody
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

- Image is the template, container the running copy. Data that must survive goes in a volume.
- Listen on `0.0.0.0`; `-p` publishes, `EXPOSE` only documents. In Compose use the service name, not localhost.
- Requirements are copied first so the install layer is cached.
- Release: migrate once, roll instances, send traffic only when ready, keep a rollback.

## 21. LLM APIs (21.2)

```python title="Not run: needs an API key and network"
from anthropic import Anthropic
with Anthropic().messages.stream(
        model="claude-opus-5-6", max_tokens=1000,
        messages=[{"role": "user", "content": "Hi"}]) as s:
    reply = s.get_final_message()
print(reply.stop_reason)
```

- Check `stop_reason` before trusting output; validate structured output with Pydantic.
- The model only *asks* for a tool. Your code validates, authorises and runs it, with a turn limit.
- 429: your rate limit, honour retry-after. 529: provider overloaded. Back off.
- Prompt injection cannot be filtered away: limit what the model can do.

## 22. RAG and agents (22.2)

```python
docs = {"leave": [1.0, 0.1], "laptop": [0.1, 1.0]}
q = [0.9, 0.2]
def cos(a, b):
    dot = sum(x*y for x, y in zip(a, b))
    return dot / (sum(x*x for x in a) * sum(y*y for y in b))**0.5
for k in sorted(docs, key=lambda k: -cos(q, docs[k])):
    print(k, round(cos(q, docs[k]), 2))
```

Output:

```text
leave 0.99
laptop 0.31
```

- Ingest: parse, chunk, embed, store. Query: embed, search **with the tenant filter**, answer with citations.
- RAG adds knowledge; fine-tuning changes behaviour.
- Evaluate retrieval and answers separately. Approvals for irreversible actions.

## Last-minute comparisons

| Compare | One line |
|---|---|
| 401 vs 403 | Who are you? vs you may not |
| 400 vs 422 | Malformed vs invalid content (FastAPI uses 422) |
| 500 vs 502 vs 504 | My bug vs bad upstream vs upstream too slow |
| PUT vs PATCH vs POST | Replace vs change part vs create |
| Safe vs idempotent | Changes nothing vs repeating adds no effect |
| Path vs query | Identifies vs filters |
| `def` vs `async def` | Thread vs event loop |
| Concurrency vs parallelism | Switching vs running at once |
| Required vs nullable | Must be sent vs may be None |
| Field vs model validator | One field vs several together |
| Return type vs `response_model` | Same type vs publish a different one |
| Dependency vs middleware | Per route with a value vs every request |
| Engine vs session | One per process vs one per request |
| Flush vs commit | Sent vs permanent |
| Lazy vs eager loading | Query on access vs loaded up front |
| Primary vs foreign key | Identifies a row vs points to one |
| `upgrade` vs `stamp` | Runs migrations vs only records |
| Hashing vs encryption vs signing | One way vs reversible with key vs proves origin |
| Authentication vs authorisation | Identity vs permission |
| CORS vs CSRF | Who may read vs forged requests with cookies |
| XSS vs SQL injection | Script in the page vs input as SQL |
| Unit vs integration test | One part vs parts together |
| Liveness vs readiness | Restart vs route traffic |
| SSE vs WebSocket | One way vs two way |
| BackgroundTasks vs queue | Can be lost vs durable |
| Image vs container | Template vs running instance |
| Merge vs rebase | Join histories vs replay commits |
| RAG vs fine-tuning | Supplies facts vs changes the model |

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
