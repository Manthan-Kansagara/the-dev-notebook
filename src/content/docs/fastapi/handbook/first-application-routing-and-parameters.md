---
title: "First Application, Routing and Parameters"
description: "First Application, Routing and Parameters: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"First Application, Routing and Parameters | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"3. First Application, Routing and Parameters","order":4}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

*Part II: Building with FastAPI starts with this chapter.*

> Research date: 24 December 2026. Verified with Python 3.11.9, FastAPI 0.168.4, Starlette 1.11.2, Pydantic 2.14.4, Uvicorn 0.58.0.

## 3.1 Learning objectives

- Set up an isolated project and run a FastAPI application.
- Explain what ASGI, Uvicorn and the application object do.
- Design routes and avoid route-order mistakes.
- Receive data from the path, query string, headers, cookies and body.
- Constrain input and read the generated documentation.
- Split routes with `APIRouter`.

## 3.2 Concepts

### 3.2.1 Project setup

A **virtual environment** is a private folder of installed packages for one project (slides 11 to 14). Without it, two projects needing different versions of a library overwrite each other. **pip** installs packages. **uv** is a newer, faster tool that manages environments, dependencies and Python versions together; the FastAPI documentation now shows `uv` commands.

```bash
# classic
python -m venv .venv
.venv\Scripts\activate            # Linux, macOS: source .venv/bin/activate
pip install "fastapi[standard]"

# with uv
uv init my-api
cd my-api
uv add "fastapi[standard]"
uv run fastapi dev main.py
```

> **Not run:** setup commands; they need a new virtual environment.

The `standard` extra adds the `fastapi` command, Uvicorn and common companions. These setup commands are documentation-based, except that installing the extra and serving an app with `fastapi run` were executed here.

Slide 2 says FastAPI needs Python 3.7. The current release needs **3.11 or later**. The course's `requirements.txt` pins only `bcrypt`, so two installs on different days can give different versions; pin versions for real projects (chapter 20).

### 3.2.2 ASGI, Uvicorn and the application

**ASGI** is the agreement between a server and a Python web application. The application is a callable taking three things: `scope` (facts about the connection), `receive` (read incoming messages) and `send` (write outgoing ones). **Uvicorn** is a server that speaks HTTP on one side and ASGI on the other. **`app = FastAPI()`** creates an object that is such a callable.

Seeing the raw form removes the mystery.

*Newly created teaching example* · Executed and verified

```python title="level1_asgi.py"
"""What FastAPI is underneath: a raw ASGI application, no framework."""

async def app(scope, receive, send):
    assert scope["type"] == "http"
    body = f"{scope['method']} {scope['path']}".encode()
    await send({"type": "http.response.start", "status": 200,
                "headers": [(b"content-type", b"text/plain")]})
    await send({"type": "http.response.body", "body": body})
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /x  ->  200
    GET /x
```

FastAPI does this plumbing for you, plus routing, validation, serialisation and documentation.

| Command | Use |
|---|---|
| `uvicorn main:app --reload` | Development, directly with Uvicorn (slide 33) |
| `fastapi dev main.py` | Development: reload on, listens on 127.0.0.1 |
| `fastapi run main.py` | Production mode: reload off, listens on 0.0.0.0 |

`0.0.0.0` means "all network interfaces", so other machines can reach it. Do not use `--reload` in production.

### 3.2.3 Path operations

A **path operation** is a method plus a path plus the function that handles it. The decorator registers it.

```python
@app.get("/books/{book_id}", tags=["books"], summary="Read one book")
def read_book(book_id: int): ...
```

> **Not run:** syntax illustration only.

| Argument | Purpose |
|---|---|
| first argument | The path template |
| `status_code` | Success status (default 200) |
| `response_model` | Output schema (chapter 5) |
| `tags`, `summary`, `description` | Documentation |
| `dependencies` | Checks to run first (chapter 6) |
| `deprecated`, `include_in_schema` | Lifecycle and visibility in docs |

### 3.2.4 How a parameter's location is decided

FastAPI reads your function signature:

| The parameter | Is read from |
|---|---|
| Name appears in the path template | Path |
| Simple type (`str`, `int`, `bool`, ...) otherwise | Query string |
| Pydantic model | Request body |
| Marked `Header()`, `Cookie()`, `Body()`, `Form()`, `File()` | That place |

A parameter **without a default is required**. One with a default is optional. `str | None` alone does not make it optional; `= None` does.

### 3.2.5 Route order

Routes are tried in the order they were declared, and the first match wins. Put fixed paths before parameterised ones (slide 39).

```text
GET /books/mybook
   /books/{book_id}   declared first  ->  matches, book_id="mybook"   (wrong)
   /books/mybook      declared first  ->  matches                      (right)
```

Matching looks at the path and method. Type validation happens **after** a route is chosen, so `/books/abc` against `{book_id}` with `int` gives 422, not "try the next route".

### 3.2.6 Annotated

`Annotated[type, extra]` attaches information to a type without changing it. It is the style FastAPI's documentation prefers:

```python
q: Annotated[str | None, Query(max_length=30)] = None     # preferred
q: str | None = Query(default=None, max_length=30)        # older, still works
```

> **Not run:** syntax illustration only.

With `Annotated`, the default is written normally after `=`, the function stays callable in plain Python, and the type can be reused (`Slug = Annotated[str, Path(...)]`). The course repository uses the older style for `Path` and `Query`; it is not broken.

### 3.2.7 Constraints

| Constraint | Applies to |
|---|---|
| `gt`, `ge`, `lt`, `le` | Numbers |
| `min_length`, `max_length`, `pattern` | Strings |
| `alias` | A wire name that differs from the Python name |
| `description`, `examples`, `deprecated` | Documentation |

### 3.2.8 Automatic documentation

FastAPI serves `/openapi.json`, **Swagger UI** at `/docs` (try requests) and **ReDoc** at `/redoc` (reading). All three returned 200 when the Level 2 app was served with `fastapi run`. They are generated from the signatures, so clear types give good docs.

## 3.3 Syntax and basic examples

*Newly created teaching example* · Executed and verified

```python title="level2_parameters.py"
from enum import Enum
from typing import Annotated

from fastapi import Body, Cookie, FastAPI, Header, Path, Query

app = FastAPI(title="Parameter tour", version="1.0.0")

class Category(str, Enum):
    science = "science"
    history = "history"
    math = "math"

@app.get("/books/mybook")                 # fixed path first
def favourite():
    return {"book": "favourite"}

@app.get("/books/{book_id}")              # then the parameterised one
def read_book(book_id: Annotated[int, Path(gt=0)]):
    return {"book_id": book_id}

@app.get("/books")
def search(
    category: Category | None = None,
    q: Annotated[str | None, Query(min_length=2, max_length=30)] = None,
    tag: Annotated[list[str] | None, Query()] = None,
    in_stock: bool = False,
    limit: Annotated[int, Query(ge=1, le=100)] = 20,
):
    return {"category": category, "q": q, "tag": tag,
            "in_stock": in_stock, "limit": limit}

@app.get("/files/{file_path:path}")
def show_path(file_path: str):
    return {"file_path": file_path}       # do NOT open it without checking

@app.get("/whoami")
def whoami(
    user_agent: Annotated[str | None, Header()] = None,
    session_id: Annotated[str | None, Cookie()] = None,
):
    return {"user_agent": user_agent, "session_id": session_id}

@app.post("/notes", status_code=201)
def add_note(
    text: Annotated[str, Body(min_length=1)],
    priority: Annotated[int, Body(ge=1, le=5)] = 3,
):
    return {"text": text, "priority": priority}
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /books/mybook  ->  200
    {"book":"favourite"}
GET /books/7  ->  200
    {"book_id":7}
GET /books/0  ->  422
    {"detail":[{"type":"greater_than","loc":["path","book_id"],"msg":"Input should be greater than 0","input":"0","ctx":{"gt":0}}]}
GET /books/abc  ->  422
    {"detail":[{"type":"int_parsing","loc":["path","book_id"],"msg":"Input should be a valid integer, unable to parse string as an integer","input":"abc"} ...
GET /books?in_stock=1  ->  200
    {"category":null,"q":null,"tag":null,"in_stock":true,"limit":20}
GET /books?in_stock=true  ->  200
    {"category":null,"q":null,"tag":null,"in_stock":true,"limit":20}
GET /books?in_stock=on  ->  200
    {"category":null,"q":null,"tag":null,"in_stock":true,"limit":20}
GET /books?in_stock=yes  ->  200
    {"category":null,"q":null,"tag":null,"in_stock":true,"limit":20}
```

| Line | Explanation |
|---|---|
| `class Category(str, Enum)` | Only the three listed values are accepted and documented |
| `Path(gt=0)` | Rejects 0 and negatives with 422 |
| `list[str]` with `Query()` | Collects `?tag=a&tag=b` |
| `in_stock: bool` | Accepts `1, true, on, yes` and `0, false, off, no` |
| `{file_path:path}` | Allows slashes inside the value |
| `Header()` for `user_agent` | Underscores become hyphens: `User-Agent` |
| two `Body()` parameters | Expects `{"text": ..., "priority": ...}` |

Captured responses:

```http
GET /books?category=math&tag=a&tag=b&in_stock=yes   -> 200
{"category":"math","q":null,"tag":["a","b"],"in_stock":true,"limit":20}

GET /books/abc   -> 422
{"detail":[{"type":"int_parsing","loc":["path","book_id"],
  "msg":"Input should be a valid integer, unable to parse string as an integer","input":"abc"}]}
```

`loc` tells the client exactly which input failed.

**Security note on `:path`.** A value such as `../../etc/passwd` must never be joined to a folder and opened without checking. The example only echoes it.

## 3.4 Repository code walkthrough

*Original repository implementation* · `Project 1/books.py` (slides 27 to 52)

[See the course code: Project 1/books.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%201/books.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

Run against the original file:

| Request | Result |
|---|---|
| `/books/title%20four` | The matching book |
| `/books/?category=science` | Two books |
| `/books/author%20two/?category=math` | Title Six |
| `/books/byauthor/?author=Author%20Two` | Two books |
| `/books/mybook` | `200 null` (matched as a title) |
| `/books/?Category=science` | 422: query names are case-sensitive |
| `/books/?` | 422: `category` is required |

### Observations.

- `/books/byauthor/` works only because it is declared **before** `/books/{book_author}/`. Swap them and `byauthor` would be taken as an author.
- `/books` and `/books/` are different routes here, which is easy to get wrong. Prefer one style and filter with optional query parameters on `/books`.
- The comment says "path or query parameters" but the function reads only a query parameter.
- Looking through a list is fine for six books. A database does this with indexes (chapter 8).

**Slide notes.** Slide 39 gives two functions the same name, `read_all_books`; it runs, but it confuses readers and produces duplicate operation names. Slide 44 names the function `read_category_by_query`, while the repository calls it `read_author_category_by_query`.

**Request flow** for `/books/author%20two/?category=math`: Uvicorn decodes the URL; the router skips `/books` and `/books/{book_title}` (different shape) and matches `/books/{book_author}/`; FastAPI takes `book_author` from the path and `category` from the query; the function filters the list; the list is serialised to JSON.

## 3.5 Production-oriented example

*Production-oriented example* · Executed and verified

```python title="level3_library_api.py"
"""A small versioned API split with APIRouter, with consistent list responses."""
from typing import Annotated

from fastapi import APIRouter, FastAPI, HTTPException, Path, Query
from pydantic import BaseModel

class Book(BaseModel):
    id: int
    title: str
    author: str
    category: str

class Page(BaseModel):
    total: int
    items: list[Book]

BOOKS = {
    1: Book(id=1, title="Title One", author="Author One", category="science"),
    2: Book(id=2, title="Title Two", author="Author Two", category="science"),
    3: Book(id=3, title="Title Six", author="Author Two", category="math"),
}

books = APIRouter(prefix="/books", tags=["books"])

@books.get("", summary="List books")
def list_books(
    author: str | None = None,
    category: str | None = None,
    limit: Annotated[int, Query(ge=1, le=50)] = 10,
    offset: Annotated[int, Query(ge=0)] = 0,
) -> Page:
    found = [b for b in BOOKS.values()
             if (author is None or b.author.casefold() == author.casefold())
             and (category is None or b.category.casefold() == category.casefold())]
    return Page(total=len(found), items=found[offset:offset + limit])

@books.get("/{book_id}", responses={404: {"description": "No such book"}})
def read_book(book_id: Annotated[int, Path(gt=0)]) -> Book:
    if book_id not in BOOKS:
        raise HTTPException(404, detail="Book not found")
    return BOOKS[book_id]

app = FastAPI(title="Library", version="1.0.0")
app.include_router(books, prefix="/v1")
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /v1/books?author=author%20two&limit=1  ->  200
    {"total":2,"items":[{"id":2,"title":"Title Two","author":"Author Two","category":"science"}]}
GET /v1/books/99  ->  404
    {"detail":"Book not found"}
GET /openapi.json  ->  200
    {"openapi":"3.1.0","info":{"title":"Library","version":"1.0.0"},"paths":{"/v1/books":{"get":{"tags":["books"],"summary":"List books","operationId":"li ...
```

What changed compared with Project 1:

- One collection route with optional filters instead of three similar routes.
- `limit` and `offset` with bounds, and a `total`, so a client can page.
- `APIRouter` groups book routes; `prefix="/v1"` versions them at inclusion time.
- A 404 is declared in `responses`, so it appears in the documentation.

The tests for all examples of this chapter:

```python title="test_chapter.py"
import pytest
from fastapi.testclient import TestClient

import level1_asgi
import level2_parameters
import level3_library_api
import solution_slug

tour = TestClient(level2_parameters.app)
library = TestClient(level3_library_api.app)

def test_raw_asgi():
    assert TestClient(level1_asgi.app).get("/x").text == "GET /x"

def test_route_order_and_types():
    assert tour.get("/books/mybook").json() == {"book": "favourite"}
    assert tour.get("/books/7").json() == {"book_id": 7}
    assert tour.get("/books/0").status_code == 422
    assert tour.get("/books/abc").status_code == 422

@pytest.mark.parametrize("raw,expected", [
    ("1", True), ("true", True), ("on", True), ("yes", True),
    ("0", False), ("off", False), ("no", False)])
def test_bool_query(raw, expected):
    assert tour.get(f"/books?in_stock={raw}").json()["in_stock"] is expected

def test_list_enum_and_limits():
    assert tour.get("/books?tag=a&tag=b").json()["tag"] == ["a", "b"]
    assert tour.get("/books?category=cooking").status_code == 422
    assert tour.get("/books?limit=101").status_code == 422

def test_path_header_cookie_body():
    assert tour.get("/files/a/b.txt").json() == {"file_path": "a/b.txt"}
    client = TestClient(level2_parameters.app, cookies={"session_id": "abc"})
    assert client.get("/whoami").json()["session_id"] == "abc"
    assert tour.post("/notes", json={"text": "hi"}).status_code == 201
    assert tour.post("/notes", json={"text": ""}).status_code == 422

def test_library():
    r = library.get("/v1/books?author=author%20two&limit=1")
    assert r.json()["total"] == 2 and len(r.json()["items"]) == 1
    assert library.get("/v1/books/99").status_code == 404
    paths = library.get("/openapi.json").json()["paths"]
    assert set(paths) == {"/v1/books", "/v1/books/{book_id}"}

def test_exercise_slug():
    c = TestClient(solution_slug.app)
    assert c.get("/posts/latest").json() == {"post": "newest"}
    assert c.get("/posts/my-first-post").status_code == 200
    assert c.get("/posts/Bad_Slug").status_code == 422
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 13 passed in 0.45s)

```text
test_chapter.py::test_raw_asgi PASSED
test_chapter.py::test_route_order_and_types PASSED
test_chapter.py::test_bool_query[1-True] PASSED
test_chapter.py::test_bool_query[true-True] PASSED
test_chapter.py::test_bool_query[on-True] PASSED
test_chapter.py::test_bool_query[yes-True] PASSED
test_chapter.py::test_bool_query[0-False] PASSED
test_chapter.py::test_bool_query[off-False] PASSED
test_chapter.py::test_bool_query[no-False] PASSED
test_chapter.py::test_list_enum_and_limits PASSED
test_chapter.py::test_path_header_cookie_body PASSED
test_chapter.py::test_library PASSED
test_chapter.py::test_exercise_slug PASSED
```

Still missing: a database (chapter 9), configuration (chapter 7) and authentication (chapter 12). `casefold` filtering over a list is for teaching only.

**When to evolve.** A single file is right for a few routes. Introduce a router per resource when the file stops fitting in your head.

## 3.6 Inside FastAPI

At **startup**, each decorator inspects the signature once and records what to read from where and which types to apply. Per **request**:

```text
Uvicorn builds scope
  -> middleware stack
  -> router: compare path patterns in declaration order
  -> read path, query, header, cookie, body values
  -> validate all of them; collect every error
  -> errors? respond 422 and do not call the function
  -> call the function (thread for def, loop for async def)
  -> serialise, send
```

All validation errors are reported together, so a client can fix them in one go.

## 3.7 Common mistakes and best practices

| Mistake | Problem | Better |
|---|---|---|
| `/{id}` declared before `/me` | `/me` is captured | Fixed paths first |
| Two functions with one name | Confusing, duplicate operation IDs | Unique names |
| `q: str \| None` with no default | Still required | Add `= None` |
| Required filters everywhere | Many near-identical routes | Optional query parameters |
| No upper bound on `limit` | A client can request everything | `le=100` |
| `0.0.0.0` with `--reload` on a public machine | Exposes a development server | `fastapi run` or a proxy |
| Disabling docs as "security" | Endpoints still exist | Protect endpoints; hide docs if you wish |

## 3.8 Tools and alternatives

| Tool | Solves | Install and use | Trade-off | Learn it? |
|---|---|---|---|---|
| uv | Slow, separate environment tools | `pip install uv`, then `uv add fastapi` | Newer; team must adopt it | Yes |
| pip and venv | Baseline, everywhere | built in | No lock file by default | Yes, first |
| Poetry | Dependency locking and packaging | `pipx install poetry` | Its own workflow | Optional |
| Ruff | Linting and formatting | `pip install ruff`; `ruff check .` | Rules need tuning | Yes |
| mypy or Pyright | Finds type errors before running | `pip install mypy`; `mypy app` | Annotation effort | Yes |
| Granian, Hypercorn | Other ASGI servers | `pip install granian` | Smaller ecosystem | Know they exist |

The commands in this table were not run.

## 3.9 Real-world engineering

- **Layout.** Route modules hold HTTP concerns only; business rules go in services (chapter 7).
- **Compatibility.** Paths and parameter names are your public contract. Adding an optional parameter is safe; renaming one breaks clients.
- **Reliability.** Bound every list and string. Unbounded input is a denial-of-service risk.
- **Debugging.** A 404 means no route matched: check the prefix, the method and the trailing slash. A 422 means a route matched and input failed: read `loc`.
- **Testing.** Test each constraint with a value just inside and just outside it.
- **GenAI link.** The same tools shape AI endpoints: `POST /v1/conversations/{id}/messages`, with `Query` limits for history length and a `Header` for an idempotency key.

## 3.10 Interview questions

### Beginner

**Interview question 3.I1.** What is FastAPI?

*Answer:* A Python framework for building APIs from type hints, built on Starlette and Pydantic.

**Follow-up question to 3.I1.** What do Starlette and Pydantic each contribute to FastAPI?

*Answer:* Starlette handles the web layer; Pydantic validates data.

**Interview question 3.I2.** What is Uvicorn, and how is it related to FastAPI?

*Answer:* An ASGI server. FastAPI is the application it runs.

**Follow-up question to 3.I2.** Can FastAPI serve HTTP requests by itself?

*Answer:* No, it needs an ASGI server.

**Interview question 3.I3.** What is the difference between a path parameter and a query parameter in FastAPI?

*Answer:* Path identifies; query filters or modifies. *Example:* `/users/5` and `/users?active=true`.

### Intermediate

**Interview question 3.I4.** Why does the order in which routes are declared matter?

*Answer:* The first matching route wins. *Example and output:* `/books/mybook` returned `null` in Project 1.

**Interview question 3.I5.** How does FastAPI decide where the value of a function parameter comes from?

*Answer:* From the path template, the type and any explicit marker (section 3.2.4).

**Interview question 3.I6.** Why should parameters be declared with Annotated?

*Answer:* It keeps the type and default honest and reusable.

**Follow-up question to 3.I6.** Is the older parameter style without Annotated deprecated?

*Answer:* The documentation calls it the older alternative; this handbook found no statement that it is deprecated.

**Interview question 3.I7.** How do you accept several values for the same query parameter name?

*Answer:* `list[str]` with `Query()`. *Output:* `["a","b"]`.

### Advanced

**Interview question 3.I8.** What is ASGI, and why does FastAPI not use WSGI?

*Answer:* An asynchronous interface that also handles long-lived connections.

**Follow-up question to 3.I8.** What are the three arguments of an ASGI application?

*Answer:* scope, receive and send.

**Interview question 3.I9.** What happens between the arrival of a request and the call of your function?

*Answer:* See section 3.6.

**Interview question 3.I10.** How would you version an API?

*Answer:* A path prefix such as `/v1` is simple and visible; a header is cleaner but harder to test by hand. Version only for breaking changes.

### Scenario and confusing

**Interview question 3.I11.** A route returns 404 although its function exists in the code. What are the likely reasons?

*Answer:* The router was never included, the prefix differs, or the server is running old code.

**Interview question 3.I12.** A newly added route /books/export returns a 422 error that mentions book_id. Why?

*Answer:* `/books/{book_id}` is declared first.

**Interview question 3.I13.** Is a parameter typed str | None automatically optional?

*Answer:* Only if it has a default.

**Interview question 3.I14.** In Project 1 of the course repository, why does the route /books/byauthor/ work at all?

*Answer:* Because of declaration order.

## 3.11 FAQs

**FAQ 3.F1.** Why do I see a 307 redirect when I call my route?

*Answer:* You added or omitted a trailing slash and FastAPI redirected.

**FAQ 3.F2.** Can two different HTTP methods share the same path?

*Answer:* Yes, and that is normal design.

**FAQ 3.F3.** Can a GET route take a Pydantic model as input?

*Answer:* Query parameters can be grouped in a model with `Annotated[Filters, Query()]`. A request **body** on GET is a bad idea (chapter 1).

**FAQ 3.F4.** Where does the /docs page get its content from?

*Answer:* It is a web page that reads `/openapi.json`.

## 3.12 Practice exercises

**Practice question 3.P1 (Basic).** Add an endpoint GET /health that returns {"status": "ok"}.

**Practice question 3.P2 (Basic).** Why is a parameter declared as limit: int required, and how do you give it a default value of 10?

**Practice question 3.P3 (Debugging).** A route /posts/{slug} is declared before the route /posts/latest. What happens when a client requests /posts/latest?

**Practice question 3.P4 (Code correction).** Rewrite rating: int = Query(gt=0, lt=6) in the Annotated style.

**Practice question 3.P5 (Implementation).** Write a path parameter that accepts only lowercase hyphenated slugs of at most 60 characters.

**Practice question 3.P6 (Realistic task).** Replace the three filtering routes of Project 1 with a single route.

## 3.13 Solutions

**Solution to practice question 3.P1.** `@app.get("/health")` on a function returning the dictionary.

**Solution to practice question 3.P2.** It has no default. Write `limit: int = 10`.

**Solution to practice question 3.P3.** `latest` is treated as a slug and the second route never runs.

**Solution to practice question 3.P4.** `rating: Annotated[int, Query(gt=0, lt=6)]` (add `= 3` for a default).

**Solution to practice question 3.P5.** *Executed and verified*

```python title="solution_slug.py"
from typing import Annotated

from fastapi import FastAPI, Path

app = FastAPI()
Slug = Annotated[str, Path(pattern=r"^[a-z0-9]+(-[a-z0-9]+)*$", max_length=60)]

@app.get("/posts/latest")
def latest():
    return {"post": "newest"}

@app.get("/posts/{slug}")
def read_post(slug: Slug):
    return {"slug": slug}
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /posts/latest  ->  200
    {"post":"newest"}
GET /posts/my-first-post  ->  200
    {"slug":"my-first-post"}
GET /posts/Bad_Slug  ->  422
    {"detail":[{"type":"string_pattern_mismatch","loc":["path","slug"],"msg":"String should match pattern '^[a-z0-9]+(-[a-z0-9]+)*$'","input":"Bad_Slug"," ...
```

**Solution to practice question 3.P6.** See `list_books` in the Level 3 example.

## 3.14 Chapter summary

- ASGI connects a server (Uvicorn) to an application (FastAPI).
- A path operation is method, path and function.
- Location is inferred from the signature; a missing default means required.
- First matching route wins.
- Prefer `Annotated`; bound your inputs.
- `APIRouter` splits an application.

**Syntax to remember:** `FastAPI`, `@app.get`, `Path`, `Query`, `Header`, `Cookie`, `Body`, `Annotated`, `Enum`, `{p:path}`, `APIRouter`, `include_router`, `fastapi dev`.

**You should now be able to** build a documented, validated, routed API.

## 3.15 Verification report

| Item | Status |
|---|---|
| Levels 1 to 3 and the slug solution | 13 tests passed |
| Project 1 behaviour table | Executed against the original file |
| `fastapi run`, `/docs`, `/redoc` | Executed |
| `fastapi dev`, uv and tools table commands | Documentation-based, not run |
| Exercise solutions 1, 2, 4 | Reviewed, not run |

**Slides used:** 2, 11 to 14, 27 to 52. **Repository used:** `Project 1/books.py`, `requirements.txt`.

## 3.16 References

- [FastAPI: query parameters and validations](https://fastapi.tiangolo.com/tutorial/query-params-str-validations/)
- [FastAPI: the CLI](https://fastapi.tiangolo.com/fastapi-cli/)
- [FastAPI: bigger applications](https://fastapi.tiangolo.com/tutorial/bigger-applications/)
- [ASGI specification](https://asgi.readthedocs.io/)
- [Uvicorn](https://www.uvicorn.org/)
- [uv](https://docs.astral.sh/uv/)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
