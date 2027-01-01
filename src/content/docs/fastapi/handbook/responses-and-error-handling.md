---
title: "Responses and Error Handling"
description: "Responses and Error Handling: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Responses and Error Handling | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"5. Responses and Error Handling","order":6}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. Verified with Python 3.11.9, FastAPI 0.168.4, Starlette 1.11.2, Pydantic 2.14.4. Status code meanings are in chapter 1.

## 5.1 Learning objectives

- Control what an endpoint returns with response models.
- Use the right response class, headers and cookies.
- Raise, translate and format errors consistently.
- Avoid leaking data through responses and errors.
- Page a collection.

## 5.2 Concepts

### 5.2.1 What happens to a return value

You return Python objects; the client receives bytes. In between, FastAPI can **validate and filter** the value against a **response model**, then serialise it.

The response model comes from the return type annotation, or from `response_model=` on the decorator. If both are given, `response_model` wins.

| You want | Write |
|---|---|
| Filter and document output | `def f() -> UserOut` |
| Return an ORM object but publish `UserOut` | `response_model=UserOut` |
| No response model | `response_model=None` |
| Leave out fields that were never set | `response_model_exclude_unset=True` |

Filtering is a **security feature**: fields not in the output model are not sent. `response_model_include` and `response_model_exclude` exist, but separate classes are clearer and keep the documentation correct.

If your function returns data that does not fit the model, the fault is yours, not the client's: FastAPI raises `ResponseValidationError` and the client gets **500**.

### 5.2.2 Response classes

| Class | Use |
|---|---|
| `JSONResponse` | JSON built by hand, such as in exception handlers |
| `Response` | Any bytes with a chosen media type |
| `PlainTextResponse`, `HTMLResponse` | Text and HTML |
| `RedirectResponse` | Send the client elsewhere (default 307) |
| `StreamingResponse` | Produce the body piece by piece (chapter 16) |
| `FileResponse` | Send a file from disk (chapter 16) |

If you **return a Response object yourself**, FastAPI sends it as it is: no filtering and no response-model validation. `ORJSONResponse` and `UJSONResponse`, seen in older tutorials, are deprecated according to the release notes (0.131.0).

### 5.2.3 Errors

There are three kinds, and they need different treatment.

| Kind | Example | Response |
|---|---|---|
| Invalid request | Missing field | 422, raised by FastAPI |
| Expected business failure | Out of stock, not found | A 4xx you choose |
| Bug or outage | `None` access, database down | 500 or 503, details only in logs |

`raise HTTPException(status_code, detail, headers)` stops the endpoint and produces `{"detail": ...}`. **Raise** it; returning it would send it as data with status 200.

An **exception handler** converts an exception type into a response. Register handlers for:

- your own base exception, so services need not know HTTP;
- Starlette's `HTTPException`, which also covers the router's own 404 and 405;
- `RequestValidationError`, to change the 422 format;
- `Exception`, as a last safety net.

### 5.2.4 One error format

Clients should parse one shape. Either adopt **Problem Details** (RFC 9457, shown in chapter 1) or define your own, with a stable machine-readable `code`:

```json
{"error": {"code": "out_of_stock", "message": "Not enough stock"}}
```

Never change a `code` once clients depend on it; messages may be reworded.

### 5.2.5 Pagination

| Style | Request | Strength | Weakness |
|---|---|---|---|
| Offset | `?limit=20&offset=40` | Simple, jump to any page | Slow for large offsets; rows shift when data changes |
| Cursor (keyset) | `?after=1042&limit=20` | Stable and fast with an index | No random page access |

## 5.3 Syntax and basic examples

*Newly created teaching example* · Executed and verified

```python title="level1_responses.py"
from fastapi import FastAPI, HTTPException, Response
from fastapi.responses import (PlainTextResponse, RedirectResponse,
                               StreamingResponse)
from pydantic import BaseModel

app = FastAPI()

class Item(BaseModel):
    name: str
    price: float

class StoredItem(Item):
    cost: float                      # internal, must not be returned

DB = {1: StoredItem(name="Pen", price=2.0, cost=0.5)}

@app.get("/items/{item_id}")
def read_item(item_id: int) -> Item:          # filters to Item's fields
    if item_id not in DB:
        raise HTTPException(404, detail="Item not found")
    return DB[item_id]

@app.get("/old-items", include_in_schema=False)
def moved():
    return RedirectResponse("/items/1", status_code=308)

@app.get("/version", response_class=PlainTextResponse)
def version():
    return "1.0"

@app.get("/export.csv")
def export():
    rows = (f"{i},{item.name}\n" for i, item in DB.items())
    return StreamingResponse(rows, media_type="text/csv")

@app.get("/seen")
def seen(response: Response):
    response.set_cookie("seen", "1", httponly=True, secure=True, samesite="lax")
    return {"ok": True}
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /items/1  ->  200
    {"name":"Pen","price":2.0}
GET /items/9  ->  404
    {"detail":"Item not found"}
GET /old-items  ->  308
GET /version  ->  200
    1.0
GET /export.csv  ->  200
    1,Pen
GET /seen  ->  200
    {"ok":true}
```

| Line | Explanation |
|---|---|
| `-> Item` | `cost` is removed from the output |
| `include_in_schema=False` | Hidden from the docs |
| `status_code=308` | Permanent redirect that keeps the method |
| `response_class=PlainTextResponse` | The string is sent as text, not JSON |
| A generator to `StreamingResponse` | Rows are sent as produced |
| `set_cookie(httponly=True, secure=True, samesite="lax")` | Hidden from JavaScript, HTTPS only, limited cross-site sending |

## 5.4 Repository code walkthrough

*Original repository implementation* · `Project 2/books2.py`

[See the course code: Project 2/books2.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%202/books2.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

This is a good pattern: an explicit 204, and a 404 when nothing was deleted. The `book_changed` flag can be replaced by deleting and returning inside the loop.

*Original repository implementation* · `Project 4/TodoApp/routers/users.py`

[See the course code: Project 3.5/TodoApp/routers/users.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%203.5/TodoApp/routers/users.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

**Problem, confirmed by running it:** with no response model, the database object is serialised with every column, including `hashed_password`.

*Corrected repository implementation* · Reviewed but not executed

```python
class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    username: str
    email: str
    first_name: str
    last_name: str
    role: str
    phone_number: str | None = None

@router.get('/', response_model=UserOut)
def get_user(user: user_dependency, db: db_dependency):
    return db.query(Users).filter(Users.id == user.get('id')).first()
```

> **Not run:** proposed model for the repository; not executed as written.

Other response problems found in the repository:

| Location | Behaviour | Fix |
|---|---|---|
| `auth.py` `create_user` | Duplicate username gives **500** (confirmed) | Catch the integrity error, answer 409 |
| `admin.py` | A non-admin gets 401 | 403 |
| `todos.py` `create_todo` | Returns `null` | Return the created todo |
| Project 5 page routes | Bare `except:` turns bugs into redirects | Catch the authentication error only |
| Project 5 `base.js` | Reads `errorData.message`, but errors have `detail` | Read `detail` |

The bare `except:` is why the broken template call in Project 5 is hard to see: on `todo-page`, the crash looks like "please log in".

## 5.5 Practical implementation

### 5.5.1 Level 2: cursor pagination

*Newly created teaching example* · Executed and verified

```python title="level2_pagination.py"
from typing import Annotated, Generic, TypeVar

from fastapi import FastAPI, Query
from pydantic import BaseModel

T = TypeVar("T")

class Page(BaseModel, Generic[T]):
    items: list[T]
    next_cursor: int | None

class Book(BaseModel):
    id: int
    title: str

BOOKS = [Book(id=n, title=f"Book {n}") for n in range(1, 8)]
app = FastAPI()

@app.get("/books")
def list_books(after: int = 0,
               limit: Annotated[int, Query(ge=1, le=50)] = 3) -> Page[Book]:
    rows = [b for b in BOOKS if b.id > after][:limit + 1]   # one extra row
    items = rows[:limit]
    return Page[Book](items=items,
                      next_cursor=items[-1].id if len(rows) > limit else None)
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /books?after=0  ->  200
    {"items":[{"id":1,"title":"Book 1"},{"id":2,"title":"Book 2"},{"id":3,"title":"Book 3"}],"next_cursor":3}
GET /books?after=3  ->  200
    {"items":[{"id":4,"title":"Book 4"},{"id":5,"title":"Book 5"},{"id":6,"title":"Book 6"}],"next_cursor":6}
GET /books?after=6  ->  200
    {"items":[{"id":7,"title":"Book 7"}],"next_cursor":null}
```

Asking for `limit + 1` rows tells whether another page exists without a separate count. `Page[Book]` is a generic model, so the same envelope works for every resource. With a real database the filter becomes `WHERE id > :after ORDER BY id LIMIT :n`.

### 5.5.2 Level 3: a central error layer

*Production-oriented example* · Executed and verified

```python title="level3_errors.py"
"""One error format for the whole application, with no leaked internals."""
import logging
from uuid import uuid4

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field
from starlette.exceptions import HTTPException

log = logging.getLogger("api")

class AppError(Exception):
    """Base class for business errors. Knows nothing about HTTP routing."""
    status, code = 400, "app_error"

    def __init__(self, message: str):
        super().__init__(message)
        self.message = message

class NotFound(AppError):
    status, code = 404, "not_found"

class OutOfStock(AppError):
    status, code = 409, "out_of_stock"

def error(status: int, code: str, message: str, headers=None, **extra):
    return JSONResponse({"error": {"code": code, "message": message, **extra}},
                        status_code=status, headers=headers)

app = FastAPI()

@app.exception_handler(AppError)
def on_app_error(request: Request, exc: AppError):
    return error(exc.status, exc.code, exc.message)

@app.exception_handler(HTTPException)
def on_http_error(request: Request, exc: HTTPException):
    return error(exc.status_code, "http_error", str(exc.detail), exc.headers)

@app.exception_handler(RequestValidationError)
def on_invalid(request: Request, exc: RequestValidationError):
    fields = [{"field": ".".join(map(str, e["loc"])), "message": e["msg"]}
              for e in exc.errors()]               # "input" is deliberately dropped
    return error(422, "validation_failed", "Invalid request", fields=fields)

@app.exception_handler(Exception)
def on_crash(request: Request, exc: Exception):
    ref = uuid4().hex
    log.error("unhandled error ref=%s", ref, exc_info=exc)
    return error(500, "internal_error", "Something went wrong", reference=ref)

STOCK = {"pen": 1}

class Purchase(BaseModel):
    sku: str
    quantity: int = Field(gt=0)
    card_token: str = Field(min_length=10)

def buy(sku: str, quantity: int) -> int:          # service: no HTTP here
    if sku not in STOCK:
        raise NotFound("Unknown product")
    if STOCK[sku] < quantity:
        raise OutOfStock("Not enough stock")
    STOCK[sku] -= quantity
    return STOCK[sku]

@app.post("/purchases", status_code=201)
def purchase(data: Purchase):
    return {"remaining": buy(data.sku, data.quantity)}

@app.get("/crash")
def crash():
    return 1 / 0
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /purchases  ->  201
    {"remaining":0}
POST /purchases  ->  409
    {"error":{"code":"out_of_stock","message":"Not enough stock"}}
POST /purchases  ->  404
    {"error":{"code":"not_found","message":"Unknown product"}}
POST /purchases  ->  422
    {"error":{"code":"validation_failed","message":"Invalid request","fields":[{"field":"body.card_token","message":"String should have at least 10 charac ...
GET /nope  ->  404
    {"error":{"code":"http_error","message":"Not Found"}}
GET /crash  ->  500
    {"error":{"code":"internal_error","message":"Something went wrong","reference":"8a4201228d9741b9a8eb9b700d636db3"}}
```

| Choice | Reason |
|---|---|
| `AppError` subclasses | The service raises meaningful errors, not HTTP ones |
| Handler drops `input` | The default 422 echoes rejected values, including passwords (chapter 4) |
| `exc.headers` passed on | Keeps `Allow` and `WWW-Authenticate` |
| `reference` in 500 | A user can quote it; you find it in the log |
| No exception text in 500 | No internals leak |

The error handlers cover exceptions raised inside the application. Do not log request bodies blindly: they contain the same secrets you removed from the response. Also avoid exception messages that include user data.

### Tests

```python title="test_chapter.py"
from fastapi.testclient import TestClient

import level1_responses as l1
import level2_pagination as l2
import level3_errors as l3
import solution_duplicate

def test_responses():
    c = TestClient(l1.app)
    assert c.get("/items/1").json() == {"name": "Pen", "price": 2.0}
    assert c.get("/items/9").json() == {"detail": "Item not found"}
    assert c.get("/old-items", follow_redirects=False).status_code == 308
    assert c.get("/version").text == "1.0"
    assert c.get("/export.csv").text == "1,Pen\n"
    assert "HttpOnly" in c.get("/seen").headers["set-cookie"]

def test_pagination():
    c = TestClient(l2.app)
    seen, cursor = [], 0
    while cursor is not None:
        page = c.get(f"/books?after={cursor}").json()
        seen += [b["id"] for b in page["items"]]
        cursor = page["next_cursor"]
    assert seen == list(range(1, 8))

def test_errors():
    l3.STOCK["pen"] = 1
    c = TestClient(l3.app, raise_server_exceptions=False)
    token = "tok_secret_12345"
    ok = {"sku": "pen", "quantity": 1, "card_token": token}
    assert c.post("/purchases", json=ok).status_code == 201
    assert c.post("/purchases", json=ok).json()["error"]["code"] == "out_of_stock"
    assert c.post("/purchases", json={**ok, "sku": "x"}).status_code == 404
    bad = c.post("/purchases", json={**ok, "card_token": "short"})
    assert bad.status_code == 422 and "short\"" not in bad.text
    assert c.get("/nope").json()["error"]["code"] == "http_error"
    crash = c.get("/crash")
    assert crash.status_code == 500 and "division" not in crash.text

def test_duplicate():
    c = TestClient(solution_duplicate.app)
    assert c.post("/users", json={"username": "Asha"}).status_code == 201
    assert c.post("/users", json={"username": "asha"}).status_code == 409
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 4 passed in 0.55s)

```text
test_chapter.py::test_responses PASSED
test_chapter.py::test_pagination PASSED
test_chapter.py::test_errors PASSED
test_chapter.py::test_duplicate PASSED
```

`raise_server_exceptions=False` is needed to test the 500 handler; by default the test client re-raises the error.

**Still missing:** request IDs on every log line and a handler for database errors (chapters 9 and 15).

## 5.6 Inside FastAPI

```text
your function
  |-- returns a Response ----------------------------> sent unchanged
  |-- returns data -> response model validate/filter -> serialise -> send
  |                        |-- does not fit -> ResponseValidationError -> 500
  `-- raises
        HTTPException ........... its handler
        RequestValidationError .. its handler (before your function)
        your AppError ........... your handler
        anything else ........... 500
```

Starlette handles the handler for `Exception` in its outermost error middleware, so that response does not pass back through your other middleware. Headers added by middleware, including CORS headers, can be missing on such 500s.

## 5.7 Common mistakes and best practices

| Mistake | Problem | Better |
|---|---|---|
| `return HTTPException(...)` | Status 200 | `raise` |
| `200` with an error body | Monitoring and clients are misled | A real status |
| `detail=str(e)` | Leaks SQL, paths, secrets | A written message |
| Returning ORM objects without a model | Leaks columns | Response model |
| Business code raising `HTTPException` | Logic tied to the web | Domain exceptions |
| Catching `Exception` in every route | Duplication, lost tracebacks | One handler |
| Unbounded lists | Memory and latency | Paginate |

## 5.8 Tools and alternatives

| Tool | Solves | Install | Note |
|---|---|---|---|
| Problem Details | A standard error shape | none; chapter 1 shows it | Recommended for public APIs |
| fastapi-pagination | Ready-made pagination | `pip install fastapi-pagination` | Learn the manual way first |
| Sentry | Error collection and alerts | `pip install sentry-sdk` | Configure it to scrub sensitive data |
| structlog | Structured logs | `pip install structlog` | Chapter 15 |

The commands in this table were not run.

## 5.9 Real-world engineering

- **Contract.** Error codes are part of the API; document them with `responses=`.
- **Reliability.** Map database outages to 503 so clients know a retry may help.
- **Security.** Login errors should not say whether the username or the password was wrong.
- **Operations.** Alert on the 5xx rate; track 4xx to find broken clients.
- **Testing.** Assert the **absence** of secret fields, not only the presence of others.
- **GenAI link.** Translate provider errors: rate limit to 429 with `Retry-After`, provider timeout to 504, provider failure to 502. When streaming, the status is already sent, so report later errors inside the stream (chapter 21).

## 5.10 Interview questions

### Beginner

**Interview question 5.I1.** How do you return a 404 Not Found response in FastAPI?

*Answer:* `raise HTTPException(404, detail="...")`.

**Interview question 5.I2.** What is a response model used for?

*Answer:* To filter, validate and document output.

**Interview question 5.I3.** What is the default success status code, and how do you change it for a create operation?

*Answer:* 200; set `status_code=201` for creation.

### Intermediate

**Interview question 5.I4.** When should you use response_model instead of a return type annotation?

*Answer:* Use `response_model` when what you return differs from what you publish. It takes priority.

**Interview question 5.I5.** How do you handle errors for the whole application in one place?

*Answer:* Exception handlers. *Example:* Level 3.

**Interview question 5.I6.** Why should an exception handler be registered for Starlette's HTTPException and not only for FastAPI's?

*Answer:* FastAPI's class is a subclass; the router's 404 and 405 raise Starlette's.

**Interview question 5.I7.** What is the difference between offset pagination and cursor pagination?

*Answer:* See section 5.2.5.

**Follow-up question to 5.I7.** What properties must a column have to be used as a pagination cursor?

*Answer:* It must be unique, ordered and indexed.

### Advanced and scenario

**Interview question 5.I8.** A response fails validation in production. What does the client see, and what do you do?

*Answer:* A 500. Find the logged error; usually a `NULL` in a column declared non-optional.

**Interview question 5.I9.** A user's password appeared in your application logs. How could that have happened?

*Answer:* The default 422 includes the rejected `input`, or request bodies are logged.

**Interview question 5.I10.** How would you design the error responses of a payment API?

*Answer:* Stable codes, correct statuses, idempotency (chapter 1), no card data in messages, a reference ID.

### Confusing and repository

**Interview question 5.I11.** What is the difference between the status codes 500 and 502?

*Answer:* 500: my code failed. 502: an upstream gave a bad response.

**Interview question 5.I12.** In the course repository, why does GET /user/ return the password hash?

*Answer:* No response model, so all columns are serialised.

**Interview question 5.I13.** In the course repository, why does a template error show the login page?

*Answer:* The bare `except:` redirects on any error.

## 5.11 FAQs

**FAQ 5.F1.** Can the detail of an HTTPException be a dictionary?

*Answer:* Yes, any JSON-serialisable value.

**FAQ 5.F2.** Do exception handlers also run for errors raised inside dependencies?

*Answer:* Yes.

**FAQ 5.F3.** Should a 204 response contain a body?

*Answer:* No.

**FAQ 5.F4.** How do I document an error response in the OpenAPI schema?

*Answer:* `responses={404: {"description": "..."}}`.

## 5.12 Practice exercises

**Practice question 5.P1 (Basic).** A stored item has a cost field that clients must not see. Add a response model that hides it.

**Practice question 5.P2 (Basic).** What is wrong with writing return HTTPException(404) in an endpoint?

**Practice question 5.P3 (Debugging).** An endpoint annotated to return int returns the string "ten". What happens?

**Practice question 5.P4 (Code correction).** Make the create user endpoint return 409 for a duplicate username, ignoring upper and lower case.

**Practice question 5.P5 (Implementation).** Add a previous_cursor field to the Level 2 pagination example. What difficulty appears?

**Practice question 5.P6 (Realistic task).** Add a PaymentDeclined error with status 402 to the Level 3 error handling example.

## 5.13 Solutions

**Solution to practice question 5.P1.** Annotate `-> Item`, where `Item` has no `cost`.

**Solution to practice question 5.P2.** It must be raised.

**Solution to practice question 5.P3.** `ResponseValidationError`, status 500. *Verified* with an equivalent model.

**Solution to practice question 5.P4.** *Executed and verified*

```python title="solution_duplicate.py"
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()
USERNAMES: set[str] = set()

class User(BaseModel):
    username: str

@app.post("/users", status_code=201)
def create_user(user: User) -> User:
    name = user.username.casefold()
    if name in USERNAMES:
        raise HTTPException(409, detail="Username already taken")
    USERNAMES.add(name)
    return user
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /users  ->  201
    {"username":"Asha"}
POST /users  ->  409
    {"detail":"Username already taken"}
```

With a database, also add a unique constraint: two requests can pass this check together.

**Solution to practice question 5.P5.** Keyset pagination needs a second query in the reverse order, or the client keeps earlier cursors. *Reasoned, not run.*

**Solution to practice question 5.P6.** Subclass `AppError` with `status, code = 402, "payment_declined"` and raise it in the service; the existing handler formats it. *Not run.*

## 5.14 Chapter summary

- Response models filter and document; returning a `Response` skips them.
- Raise errors; translate them in handlers; keep one format.
- Sanitise 422 and 500 responses.
- Page every growing collection.

**Syntax to remember:** `response_model`, `HTTPException`, `exception_handler`, `RequestValidationError`, `JSONResponse`, `RedirectResponse`, `set_cookie`, `Page[T]`.

## 5.15 Verification report

| Item | Status |
|---|---|
| Levels 1 to 3, duplicate solution | Executed; 4 tests passed |
| Invalid response gives 500 | Executed |
| `GET /user/` leak, duplicate 500 | Executed on a copy of the repository |
| `UserOut` correction | Reviewed, not executed |
| Exercises 5 and 6, tools table | Not run |

**Slides used:** 61 to 66. **Repository used:** `Project 2/books2.py`, Project 4 routers, Project 5 `base.js`.

## 5.16 References

- [FastAPI: response model](https://fastapi.tiangolo.com/tutorial/response-model/)
- [FastAPI: handling errors](https://fastapi.tiangolo.com/tutorial/handling-errors/)
- [FastAPI release notes](https://fastapi.tiangolo.com/release-notes/)
- [RFC 9457, Problem Details](https://www.rfc-editor.org/rfc/rfc9457)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
