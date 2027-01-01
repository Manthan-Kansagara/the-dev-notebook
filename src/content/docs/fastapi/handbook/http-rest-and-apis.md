---
title: "HTTP, REST and APIs"
description: "HTTP, REST and APIs: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"HTTP, REST and APIs | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"1. HTTP, REST and APIs","order":2}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

*Part I: Foundations of web APIs starts with this chapter.*

> Research date: 24 December 2026. Versions used for every run: Python 3.11.9, FastAPI 0.168.4, Starlette 1.11.2, Pydantic 2.14.4, Uvicorn 0.58.0, pytest 9.2.0.

**Labels used in this handbook.** *Original repository implementation* is the original course code, linked and not copied. *Corrected repository implementation* is the course repository code with fixes. *Newly created teaching example* and *Production-oriented example* were written for this chapter. Slide numbers refer to the course slides, which are not included here.

## 1.1 Learning objectives

After this chapter you should be able to:

- Read a raw HTTP request and response and name every part.
- Choose the right method, URL, status code and headers for an operation.
- Explain *safe* and *idempotent*, and why they decide what a client may retry.
- Design a small REST-style resource API and say where it departs from strict REST.
- Explain how OpenAPI documents relate to your code.
- Build an endpoint that is safe to retry, with a consistent error format.

## 1.2 Concepts

### 1.2.1 What an API is

An **API** (Application Programming Interface) is a contract that lets one program use another without knowing how it works inside. A **web API** offers that contract over HTTP. The caller is the **client** (browser, mobile app, another service, an AI agent). The program that answers is the **server**.

**Why it exists.** Without a contract, a web page, a phone app and a partner system would each need direct database access and would each copy the business rules. With an API, the rules live in one place.

**Analogy.** A restaurant menu. You order by name and get a predictable dish; you never enter the kitchen. The menu is the contract, the waiter is HTTP, the kitchen is your business logic and database.

Slide 23 shows this as a web page exchanging requests with a FastAPI server that "handles all business logic". That is right for a small application. In larger systems the business logic is usually a separate layer that the web framework calls (chapter 7).

### 1.2.2 Why a framework, and why FastAPI

Slide 25 asks "Can't I just write everything myself?". You could: parse bytes from a socket, match paths, convert strings to numbers, validate, serialise, document. A framework does that repetitive and security-sensitive work.

FastAPI (slides 21 and 22) is a Python framework for building APIs from **type hints**. It stands on two libraries: **Starlette** for the web layer (routing, requests, responses, middleware) and **Pydantic** for validation and serialisation. It also generates an OpenAPI description of your API.

| | FastAPI | Flask | Django with Django REST framework |
|---|---|---|---|
| Main idea | Typed APIs | Small core, add what you need | Full web platform |
| Validation | Built in (Pydantic) | You choose a library | Serializers |
| API docs | Generated | Extension | Extension |
| ORM and admin site | Not included | Not included | Included |
| Good fit | APIs and ML or LLM backends | Small services, full control | Database-heavy products needing admin screens |

Slide 21 lists "fewer bugs" and "robust". Treat these as goals, not guarantees: chapters 12 onwards show serious bugs in FastAPI code whose tests all pass.

### 1.2.3 HTTP: the request and the response

**HTTP** is a request/response protocol. The client sends one request and the server sends one response. HTTP itself is **stateless**: the server is not required to remember earlier requests, so each request carries what is needed (for example a token).

Anatomy of a URL:

```text
https://api.example.com:443/books/42?format=short&lang=en#notes
\___/   \_____________/ \_/\_______/ \__________________/ \___/
scheme       host      port   path          query        fragment
                                                     (never sent to server)
```

A request has a **method**, a **target**, **headers** and optional **content** (the body). A response has a **status code**, headers and optional content.

```text
POST /books HTTP/1.1                     <- method, target, version
Host: api.example.com                    <- headers
Content-Type: application/json
Accept: application/json
                                         <- blank line
{"title":"Dune","author":"Herbert","rating":5}     <- content
```

**Versions.** HTTP/1.1, HTTP/2 and HTTP/3 carry the same methods, status codes and headers; they differ in how bytes travel. Your FastAPI code does not change between them. **HTTPS** is HTTP inside TLS encryption. Use it for every production API.

### What happens to one request

```text
Client
  |  1. DNS lookup, TCP (or QUIC) connection, TLS handshake
  v
Reverse proxy / load balancer      (production only)
  |  2. forwards the request
  v
ASGI server (Uvicorn)              3. turns bytes into a Python "scope"
  v
FastAPI application -> middleware  4. cross-cutting work
  v
Router                             5. matches path and method
  v
Dependencies and validation        6. builds the function arguments
  v
Your function -> database          7. business logic
  v
Response model -> serialisation    8. Python objects become JSON
  v
Client receives status + headers + content
```

**ASGI** and **WSGI** are the standard interfaces between a Python server and a Python application. WSGI is synchronous, one call per request. ASGI is asynchronous and also supports long-lived connections such as WebSockets. FastAPI is an ASGI application. Chapter 2 covers the concurrency model and chapter 3 the server.

### 1.2.4 Methods

The method states what the client wants done to the **resource** named by the URL. Slide 29 maps CRUD to methods, a useful first approximation:

| CRUD | Method | Typical URL | Safe | Idempotent |
|---|---|---|---|---|
| Read | GET | /books, /books/42 | Yes | Yes |
| Create | POST | /books | No | No |
| Replace | PUT | /books/42 | No | Yes |
| Partial update | PATCH | /books/42 | No | No (can be designed to be) |
| Delete | DELETE | /books/42 | No | Yes |
| Read headers only | HEAD | /books/42 | Yes | Yes |
| Ask what is allowed | OPTIONS | /books | Yes | Yes |
| Read with a query in the content | QUERY | /books | Yes | Yes |

**Safe** means the client is not asking for any change (RFC 9110, section 9.2.1). **Idempotent** means sending the same request several times has the same intended effect as sending it once (section 1.9.2.2). It does not mean the responses are identical: the first DELETE may return 204 and the second 404, yet the server state is the same.

**Why it matters.** Networks fail after the server has done the work but before the client hears about it. A client, proxy or job queue can safely repeat an idempotent request. Repeating a POST may create two orders. Level 3 below solves this.

### Corrections to the slides.

- Slide 46 says POST is "used to create data". POST means "process this content according to the resource's own rules". Creating is the most common case, not the only one (login, "send email" and "run report" are POSTs too).
- Slide 49 says PUT "is used to update data". PUT **replaces** the target resource with what you send. Changing only some fields is PATCH (RFC 5789), which the course slides and repository do not cover.
- Slides 46 and 49 contrast request bodies with GET. RFC 9110 says content in a GET request has no generally defined meaning and clients should not send it. Use query parameters.

**QUERY** became a standard in June 2026 (RFC 10008) for reads whose query is too large or too structured for a URL. It is new: check that your proxies, clients and framework support it before using it. This handbook does not use it.

### 1.2.5 Status codes

The status code is the machine-readable result. Its first digit gives the class (slide 63): 1xx interim, 2xx success, 3xx redirection, 4xx the client's request is at fault, 5xx the server failed.

| Code | Name | Use it when |
|---|---|---|
| 200 | OK | Success with content |
| 201 | Created | A resource was created; put its URL in `Location` |
| 202 | Accepted | Accepted for later processing; it may still fail |
| 204 | No Content | Success, nothing to return (after DELETE, or PUT/PATCH) |
| 301 / 308 | Moved Permanently / Permanent Redirect | New permanent URL; 308 keeps the method |
| 302 / 307 | Found / Temporary Redirect | Temporary; 307 keeps the method |
| 303 | See Other | "Go and GET this other URL", typical after a form POST |
| 304 | Not Modified | The client's cached copy is still valid |
| 400 | Bad Request | The request is malformed |
| 401 | Unauthorized | Not authenticated; must include `WWW-Authenticate` |
| 403 | Forbidden | Authenticated or known, but not allowed |
| 404 | Not Found | No such resource (or you will not reveal it) |
| 405 | Method Not Allowed | Wrong method for this URL; include `Allow` |
| 409 | Conflict | Clashes with current state, such as a duplicate username |
| 415 | Unsupported Media Type | The `Content-Type` is not accepted |
| 422 | Unprocessable Content | Well-formed but fails validation |
| 429 | Too Many Requests | Rate limit hit (RFC 6585); may include `Retry-After` |
| 500 | Internal Server Error | Unexpected bug on the server |
| 502 / 504 | Bad Gateway / Gateway Timeout | A proxy got a bad answer, or none in time |
| 503 | Service Unavailable | Temporarily overloaded or down; may send `Retry-After` |

### Corrections to slides 64 and 65.

- Slide 64 ties 204 to PUT. It is equally standard for DELETE.
- Slide 65 says 400 is "commonly used for invalid request methods". A wrong method is **405**.
- Slide 65 omits **403**. The difference from 401 is the most asked status question: 401 means "I do not know who you are", 403 means "I know, and the answer is no".
- "Unprocessable Entity" is the older name of 422. The current standard says "Unprocessable Content". Uvicorn still prints the old phrase on the wire, as you will see below. Clients must rely on the number.

### 1.2.6 Headers, parameters and content

**Headers** are name/value metadata; names are case-insensitive.

| Header | Direction | Meaning |
|---|---|---|
| `Content-Type` | both | Format of the content sent |
| `Accept` | request | Formats the client can read |
| `Authorization` | request | Credentials, for example `Bearer <token>` |
| `Location` | response | URL of a new or moved resource |
| `Cache-Control`, `ETag` | response | Caching rules and version tag |
| `If-None-Match` | request | "Only send it if it changed" |
| `Set-Cookie` / `Cookie` | response / request | Browser state |

Where should a value go?

| Place | Use for | Example |
|---|---|---|
| Path | Identity of the resource | `/users/7/orders/3` |
| Query | Filtering, sorting, paging | `?status=paid&limit=20` |
| Header | Metadata about the request | `Authorization`, `Idempotency-Key` |
| Content | The data being submitted | the new order as JSON |

Never put passwords or tokens in the path or query: URLs are recorded in server logs and browser history.

### 1.2.7 JSON and serialisation

**JSON** is a text format with objects, arrays, strings, numbers, `true`, `false` and `null`. **Serialisation** turns Python objects into bytes; **deserialisation** reads them back. JSON has no date, decimal or UUID type, so these travel as strings (or numbers) and both sides must agree. For money, do not use floating point: send a decimal string or an integer number of the smallest unit.

### 1.2.8 REST

**REST** is an architectural style, not a protocol or a library. Its constraints are: client and server are separate; requests are stateless; responses say whether they may be cached; there is a uniform interface (resources identified by URLs, manipulated through representations, self-describing messages, and links that tell the client what it can do next); and the system may be layered. An optional sixth constraint is code on demand.

Most "REST APIs" skip the link-driven part (HATEOAS). The honest term is **HTTP API** or "REST-style API". Practical design rules:

- Name resources with plural nouns: `/books`, not `/getBooks`.
- Let the method be the verb: `DELETE /books/42`, not `POST /books/delete_book/42`.
- Nest only to show ownership, and keep it shallow: `/users/7/orders`.
- Use one casing style and one error format everywhere.
- Page every collection that can grow (chapter 5).
- Plan for change: add fields freely, but version (for example `/v1`) before removing or renaming them.

### Alternatives.

| Style | Idea | Good for | Cost |
|---|---|---|---|
| REST-style HTTP | Resources and methods | Public and web APIs | Over- or under-fetching |
| GraphQL | Client selects fields from one endpoint | Many different UIs | Caching and query-cost control are harder |
| gRPC | Typed remote calls over HTTP/2 | Service-to-service | Not directly callable from browsers |
| WebSockets / SSE | Server pushes data | Chat, live progress, LLM token streams | Long-lived connections to manage |

Learn REST-style HTTP first; it is what backend roles assume.

### 1.2.9 Synchronous and asynchronous APIs

This can mean two different things, and interviews like the confusion.

- **API behaviour.** A synchronous API returns the result in the response. An asynchronous API returns **202 Accepted** and a status URL, and finishes the work later (chapter 18).
- **Python code.** `def` versus `async def` changes how the server runs your function, not what the client sees (chapter 2).

### 1.2.10 OpenAPI

**OpenAPI** is a standard, machine-readable description of an HTTP API: paths, methods, parameters, schemas and responses. From it you get interactive docs, client code generation and contract tests. FastAPI builds the document from your code and serves it at `/openapi.json`, with Swagger UI at `/docs` and ReDoc at `/redoc`.

FastAPI 0.168.4 emits OpenAPI **3.1.0** by default (confirmed by running it). The latest published specification is 3.2.1. That gap is normal and needs no action.

## 1.3 Syntax and basic examples

### 1.3.1 Level 1: your first endpoint

*Newly created teaching example* · Executed and verified

```python title="level1_hello.py"
from fastapi import FastAPI

app = FastAPI()

@app.get("/greetings/{name}")
def greet(name: str, excited: bool = False):
    mark = "!" if excited else "."
    return {"message": f"Hello {name}{mark}"}
```

### Real output (run on 24 December 2026)

```text
GET /greetings/Asha?excited=true -> 200 {"message":"Hello Asha!"}
GET /greetings/Asha?excited=maybe -> 422 {"detail":[{"type":"bool_parsing","loc":["query","excited"],"msg":"Input should be a valid boolean, unable to interpret input","input":"maybe"}]}
```

| Line | Meaning |
|---|---|
| `app = FastAPI()` | Creates the ASGI application object |
| `@app.get("/greetings/{name}")` | A **path operation decorator**: run the function below for GET on this path |
| `name: str` | Appears in the path template, so it is a **path parameter** |
| `excited: bool = False` | Not in the path, so it is a **query parameter** with a default |
| `return {...}` | A dict is serialised to JSON with status 200 |

`@app.get` also has siblings `post`, `put`, `patch`, `delete`, `head` and `options`. Its most used arguments are `path`, `status_code`, `response_model`, `tags` and `responses`. The decorator returns your function unchanged after registering it.

Run it:

```bash
python -m venv .venv
.venv\Scripts\activate          # Windows;  source .venv/bin/activate on Linux or macOS
pip install "fastapi[standard]"
uvicorn level1_hello:app --reload
```

> **Not run:** setup commands; they need a new virtual environment and a running server.

`level1_hello:app` means "module `level1_hello`, object `app`". `--reload` restarts on code changes and is for development only. The install commands are documentation-based; the runs in this chapter used an isolated environment with the versions listed at the top.

The exchange captured from a live Uvicorn server:

```http
$ curl -i "http://127.0.0.1:8765/greetings/Asha?excited=true"
HTTP/1.1 200 OK
date: Thu, 24 Dec 2026 04:35:14 GMT
server: uvicorn
content-length: 25
content-type: application/json

{"message":"Hello Asha!"}
```

## 1.4 Repository code walkthrough

### 1.4.1 Project 1: CRUD with verbs in the URL

*Original repository implementation* · `Project 1/books.py` (slides 47, 50, 52)

[See the course code: Project 1/books.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%201/books.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

[See the course code: Project 1/books.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%201/books.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

**What it does.** A Python list stands in for a database. `casefold()` makes title matching case-insensitive. `Body()` accepts any JSON value.

**Request flow** for `DELETE /books/delete_book/Title%20One`: Uvicorn receives the request; the router matches the path and method; `book_title` is taken from the path and percent-decoded; the loop removes the first match; FastAPI sends `200` with `null`.

**Problems**, the first two confirmed by running the file:

| Behaviour | Why it is a problem | Better |
|---|---|---|
| Unknown title returns `200` and `null` | The client cannot tell "not found" from success | Raise 404 |
| `POST` accepts `[1]`; a later search crashes with `AttributeError` | One bad request breaks other requests | A Pydantic model |
| `/books/create_book`, `/books/delete_book/{title}` | The verb is repeated in the URL | `POST /books`, `DELETE /books/{id}` |
| Create, update and delete return `200 null` | No confirmation, no new ID | 201 with the resource, 204 |
| Books are identified by title | Titles change and repeat | A stable ID |

A related trap: `GET /books/byauthor` without the trailing slash matches `/books/{book_title}` with the title "byauthor" and returns `200 null`. Route matching is covered in chapter 3.

These are reasonable simplifications in a first lesson. They are not acceptable in a real service.

### 1.4.2 Project 2: status codes arrive

*Original repository implementation* · `Project 2/books2.py`

[See the course code: Project 2/books2.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%202/books2.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

[See the course code: Project 2/books2.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%202/books2.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

**Good.** Explicit status codes through `starlette.status`, a 404 for a missing book, numeric IDs, and a `BookRequest` model for input.

**Still to fix.** `/create-book` and `/books/update_book` keep verbs in the URL. `POST` returns `null`, so the client never learns the new ID. `update_book` stores a `BookRequest` object in a list of `Book` objects, mixing two types. `find_book_id` assigns IDs from the last element, which is not safe with concurrent requests.

### 1.4.3 Level 2: the corrected resource API

*Corrected repository implementation* of Project 2 · Executed and verified

```python title="level2_books.py"
from itertools import count

from fastapi import FastAPI, HTTPException, Response, status
from pydantic import BaseModel, Field, field_validator

app = FastAPI()

class BookIn(BaseModel):
    title: str = Field(min_length=3)
    author: str = Field(min_length=1)
    rating: int = Field(ge=1, le=5)

class BookPatch(BaseModel):
    title: str | None = Field(default=None, min_length=3)
    author: str | None = Field(default=None, min_length=1)
    rating: int | None = Field(default=None, ge=1, le=5)

    # "may be omitted" is not the same as "may be null"
    @field_validator("title", "author", "rating")
    @classmethod
    def reject_null(cls, value):
        if value is None:
            raise ValueError("may be omitted, but not null")
        return value

class BookOut(BookIn):
    id: int

books: dict[int, BookOut] = {}
next_id = count(1)

def find(book_id: int) -> BookOut:
    if book_id not in books:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Book not found")
    return books[book_id]

@app.get("/books")
def list_books(rating: int | None = None) -> list[BookOut]:
    return [b for b in books.values() if rating is None or b.rating == rating]

@app.post("/books", status_code=status.HTTP_201_CREATED)
def create_book(data: BookIn, response: Response) -> BookOut:
    book = BookOut(id=next(next_id), **data.model_dump())
    books[book.id] = book
    response.headers["Location"] = f"/books/{book.id}"
    return book

@app.get("/books/{book_id}")
def read_book(book_id: int) -> BookOut:
    return find(book_id)

@app.put("/books/{book_id}")
def replace_book(book_id: int, data: BookIn) -> BookOut:
    find(book_id)
    books[book_id] = BookOut(id=book_id, **data.model_dump())
    return books[book_id]

@app.patch("/books/{book_id}")
def update_book(book_id: int, data: BookPatch) -> BookOut:
    changes = data.model_dump(exclude_unset=True)
    merged = find(book_id).model_dump() | changes
    books[book_id] = BookOut.model_validate(merged)
    return books[book_id]

@app.delete("/books/{book_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_book(book_id: int) -> None:
    find(book_id)
    del books[book_id]
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /books  ->  201
    {"title":"Dune","author":"Herbert","rating":5,"id":1}
PATCH /books/1  ->  200
    {"title":"Dune","author":"Herbert","rating":4,"id":1}
PATCH /books/1  ->  422
    {"detail":[{"type":"value_error","loc":["body","rating"],"msg":"Value error, may be omitted, but not null","input":null,"ctx":{"error":{}}}]}
PUT /books/1  ->  422
    {"detail":[{"type":"missing","loc":["body","title"],"msg":"Field required","input":{"rating":3}},{"type":"missing","loc":["body","author"],"msg":"Fiel ...
DELETE /books/1  ->  204
GET /books/1  ->  404
    {"detail":"Book not found"}
DELETE /books/1  ->  404
    {"detail":"Book not found"}
```

Points to notice:

- `BookIn` is what the client sends; `BookOut` is what the server returns. The client cannot choose the `id`.
- The return type `-> BookOut` is also the **response model**: output is validated and documented.
- `response.headers["Location"]` adds a header while FastAPI still serialises the return value.
- `PUT` needs a complete book. `PATCH` uses `exclude_unset=True` to change only the fields actually sent.

**A bug found while testing this chapter.** The first version of `BookPatch` had no validator. `PATCH` with `{"rating": null}` passed input validation, then failed when building `BookOut`, and returned **500**. `int | None = None` allows an explicit `null` as well as omission. The `reject_null` validator separates the two, and the request now returns 422.

Captured from the running server:

```http
HTTP/1.1 201 Created
content-length: 53
content-type: application/json
location: /books/1

{"title":"Dune","author":"Herbert","rating":5,"id":1}
```

Invalid input (`"title":"Du","rating":9`):

```http
HTTP/1.1 422 Unprocessable Entity
content-type: application/json

{"detail":[{"type":"string_too_short","loc":["body","title"],
  "msg":"String should have at least 3 characters","input":"Du","ctx":{"min_length":3}},
 {"type":"less_than_equal","loc":["body","rating"],
  "msg":"Input should be less than or equal to 5","input":9,"ctx":{"le":5}}]}
```

(Line breaks added for reading; `date` and `server` headers omitted.)

## 1.5 Production-oriented example: an order that is safe to retry

*Production-oriented example* · Executed and verified

**Scenario.** A mobile app submits an order, the network drops, and the app retries. Without protection the customer is charged twice. A common solution is for the client to send a unique **Idempotency-Key** header per intended operation and for the server to remember it. The header is a widespread industry convention, not part of RFC 9110.

The example also returns errors as **Problem Details** (RFC 9457): media type `application/problem+json` with the members `type`, `title`, `status`, `detail` and `instance`, plus extensions such as `errors`. FastAPI does not do this by default.

```python title="level3_orders.py"
"""Order API: Problem Details errors and a safe-to-retry POST.

Storage is in memory, so it works for ONE process only. No authentication yet.
"""
import hashlib
from threading import Lock
from typing import Annotated
from uuid import UUID, uuid4

from fastapi import FastAPI, Header, Request, Response, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field
from starlette.exceptions import HTTPException

app = FastAPI(title="Orders API", version="1.0.0")

class OrderIn(BaseModel):
    model_config = ConfigDict(extra="forbid")

    sku: str = Field(min_length=3, max_length=20)
    quantity: int = Field(ge=1, le=100)

class Order(OrderIn):
    id: UUID

orders: dict[UUID, Order] = {}
seen_keys: dict[str, tuple[str, UUID]] = {}   # key -> (body hash, order id)
lock = Lock()

def problem(code: int, title: str, detail: str, request: Request,
            headers: dict[str, str] | None = None, **extra) -> JSONResponse:
    body = {"type": "about:blank", "title": title, "status": code,
            "detail": detail, "instance": request.url.path, **extra}
    return JSONResponse(body, status_code=code, headers=headers,
                        media_type="application/problem+json")

@app.exception_handler(HTTPException)
def http_error(request: Request, exc: HTTPException):
    return problem(exc.status_code, "Request failed", str(exc.detail), request,
                   headers=exc.headers)

@app.exception_handler(RequestValidationError)
def validation_error(request: Request, exc: RequestValidationError):
    errors = [{"loc": list(e["loc"]), "msg": e["msg"]} for e in exc.errors()]
    return problem(422, "Validation failed", "One or more fields are invalid.",
                   request, errors=errors)

@app.post("/orders", status_code=status.HTTP_201_CREATED, response_model=Order)
def create_order(
    data: OrderIn,
    request: Request,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=100)],
):
    fingerprint = hashlib.sha256(data.model_dump_json().encode()).hexdigest()
    with lock:
        if idempotency_key in seen_keys:
            old_fingerprint, order_id = seen_keys[idempotency_key]
            if old_fingerprint != fingerprint:
                return problem(409, "Key reused",
                               "This key was used with a different body.", request)
            order = orders[order_id]
        else:
            order = Order(id=uuid4(), **data.model_dump())
            orders[order.id] = order
            seen_keys[idempotency_key] = (fingerprint, order.id)
    response.headers["Location"] = f"/orders/{order.id}"
    return order

@app.get("/orders/{order_id}")
def read_order(order_id: UUID) -> Order:
    if order_id not in orders:
        raise HTTPException(404, detail="Order not found")
    return orders[order_id]
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /orders  ->  201
    {"sku":"BOOK-1","quantity":2,"id":"2cb1ce36-79c9-46f4-85d5-fc9e032667e3"}
GET /orders/2cb1ce36-79c9-46f4-85d5-fc9e032667e3  ->  200
    {"sku":"BOOK-1","quantity":2,"id":"2cb1ce36-79c9-46f4-85d5-fc9e032667e3"}
POST /orders  ->  409
    {"type":"about:blank","title":"Key reused","status":409,"detail":"This key was used with a different body.","instance":"/orders"}
POST /orders  ->  422
    {"type":"about:blank","title":"Validation failed","status":422,"detail":"One or more fields are invalid.","instance":"/orders","errors":[{"loc":["body ...
GET /orders/00000000-0000-0000-0000-000000000000  ->  404
    {"type":"about:blank","title":"Request failed","status":404,"detail":"Order not found","instance":"/orders/00000000-0000-0000-0000-000000000000"}
DELETE /orders  ->  405
    {"type":"about:blank","title":"Request failed","status":405,"detail":"Method Not Allowed","instance":"/orders"}
```

Why each part is there:

| Part | Reason |
|---|---|
| `extra="forbid"` | A client that sends `price` is told, instead of being silently ignored |
| `UUID` ids | Hard to guess. This does **not** replace authorisation |
| Body fingerprint | Detects the same key reused for a different order (409) |
| `lock` | Plain `def` endpoints run in a thread pool, so two retries can arrive at once |
| Handler for Starlette's `HTTPException` | Also formats the router's own 404 and 405; passing `exc.headers` keeps `Allow` |

**What it still lacks**, so do not deploy it: a database (memory is lost on restart and not shared between processes), a unique constraint in place of the lock, key expiry, keys scoped to a user, authentication, and logging. Chapters 8 to 15 add these.

**Tests** for it:

```python title="test_level3_orders.py"
import pytest
from fastapi.testclient import TestClient

import level3_orders as api

client = TestClient(api.app)
BODY = {"sku": "BOOK-1", "quantity": 2}
KEY = {"Idempotency-Key": "order-key-0001"}

@pytest.fixture(autouse=True)
def clean_state():
    api.orders.clear()
    api.seen_keys.clear()

def test_create_returns_201_and_location():
    r = client.post("/orders", json=BODY, headers=KEY)
    assert r.status_code == 201
    assert client.get(r.headers["location"]).json() == r.json()

def test_retry_does_not_create_a_second_order():
    first = client.post("/orders", json=BODY, headers=KEY)
    second = client.post("/orders", json=BODY, headers=KEY)
    assert first.json() == second.json()
    assert len(api.orders) == 1

def test_key_reuse_with_other_body_is_409():
    client.post("/orders", json=BODY, headers=KEY)
    r = client.post("/orders", json={**BODY, "quantity": 3}, headers=KEY)
    assert r.status_code == 409

@pytest.mark.parametrize("body", [
    {"sku": "BOOK-1", "quantity": 0},
    {"sku": "BOOK-1", "quantity": 1, "price": 0},
])
def test_invalid_body_is_problem_details(body):
    r = client.post("/orders", json=body, headers=KEY)
    assert r.status_code == 422
    assert r.headers["content-type"] == "application/problem+json"

def test_unknown_order_is_404():
    r = client.get("/orders/00000000-0000-0000-0000-000000000000")
    assert r.status_code == 404
    assert r.json()["detail"] == "Order not found"

def test_wrong_method_keeps_allow_header():
    r = client.delete("/orders")
    assert r.status_code == 405
    assert r.headers["allow"] == "POST"
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 11 passed in 0.49s)

```text
test_level3_orders.py::test_create_returns_201_and_location PASSED
test_level3_orders.py::test_retry_does_not_create_a_second_order PASSED
test_level3_orders.py::test_key_reuse_with_other_body_is_409 PASSED
test_level3_orders.py::test_invalid_body_is_problem_details[body0] PASSED
test_level3_orders.py::test_invalid_body_is_problem_details[body1] PASSED
test_level3_orders.py::test_unknown_order_is_404 PASSED
test_level3_orders.py::test_wrong_method_keeps_allow_header PASSED
```

**When to evolve.** Level 1 is for learning. Level 2 is a fair shape for an internal CRUD resource. Add the Level 3 techniques when a repeated or failed request costs money, sends a message or changes something that cannot be undone.

## 1.6 Inside FastAPI: what the framework does for you

These results come from running requests against the Level 2 app.

| Request | Result | What to learn |
|---|---|---|
| `GET /books/` | 307, `Location: /books` | Trailing-slash redirects keep the method |
| `HEAD /books` | 405, `Allow: GET` | A GET route does not automatically answer HEAD |
| `OPTIONS /books` | 405 | CORS middleware is what answers browser preflights (chapter 13) |
| `DELETE /books` | 405, `Allow: GET` | `Allow` omits POST although POST exists on this path |
| `GET /nope` | 404 `{"detail":"Not Found"}` | No route matched |
| JSON with no `Content-Type`, or `text/plain` | 422 | Current FastAPI does not parse it as JSON |
| Body `{` | 422, `json_invalid` | Broken JSON is reported as 422, not 400 |

The `Allow` result matters if a client relies on that header: RFC 9110 says it should list the methods the resource supports, and here FastAPI reports only the methods of the first route registered for the path.

The order of work for `POST /books` is: match the route, read the content, check the `Content-Type`, parse JSON, validate with Pydantic (on failure respond 422 and **never call your function**), call the function, validate and serialise the return value, send.

## 1.7 Common mistakes and best practices

| Mistake | Why it hurts | Do instead |
|---|---|---|
| Always returning 200 with `{"success": false}` | Clients, proxies and monitoring think it worked | Use real status codes |
| GET that changes data | Crawlers, prefetch and caches may call it | POST, PUT, PATCH or DELETE |
| Secrets in the URL | Logged and cached | Header or content |
| Returning stack traces or SQL errors | Tells attackers about internals | Generic 500; log the detail |
| 500 for a client mistake | Causes false alerts and pointless retries | A 4xx with a clear message |
| Retrying every failed request | Duplicates work, amplifies overload | Retry idempotent requests, with backoff |
| Returning a bare list | No room for paging information later | An object such as `{"items": [...], "total": 50}` |
| Returning database objects directly | Can leak fields such as password hashes | A separate response model |

The last row is real in the course repository: `GET /user/` in Project 3 onwards returns `hashed_password`. Chapter 13 fixes it.

## 1.8 Tools and alternatives

| Tool | Problem it solves | Install and use | Trade-off | Learn it? |
|---|---|---|---|---|
| curl | See the exact HTTP exchange | built in; `curl -i URL` | Verbose for complex calls | Yes |
| Swagger UI | Try endpoints in a browser | open `/docs` | Manual, not a test | Yes |
| HTTPie | Friendlier command line | `pip install httpie`; `http POST :8000/books title=Dune` | Extra install | Optional |
| Bruno or Postman | Saved request collections | desktop apps | Collections drift from code | Useful |
| HTTPX | HTTP client in Python, sync and async | `pip install httpx`; `httpx.get(url, timeout=5)` | Set timeouts deliberately | Yes (chapter 2) |
| pytest with TestClient | Repeatable checks without a server | `pip install pytest httpx` | Does not exercise the real network | Essential |

**A version note.** With Starlette 1.11.2, running tests with `httpx` installed prints a warning that this use is deprecated and suggests `httpx2`. The tests pass. Chapter 14 covers the choice.

Curl, HTTPie, Bruno and Postman commands here are documentation-based. Only curl was run.

## 1.9 Real-world engineering

- **Where it lives.** Method, path and status decisions belong in route handlers. Business rules (may this order be created?) belong in a service layer, which should not import HTTP concepts.
- **Who else reads your status codes.** Load balancers, retry policies, caches and dashboards. A 5xx rate is a standard alert; reporting client errors as 5xx pages someone for nothing.
- **Reliability.** Every outgoing call needs a timeout. Retry only what is idempotent, with exponential backoff and jitter.
- **Performance.** Use `Cache-Control` and `ETag` for data that rarely changes; page large collections; enable compression at the proxy.
- **Security.** HTTPS only, limit request sizes, validate all input, never trust headers a client can set.
- **Debugging.** Reproduce with `curl -i`, then read the server log line: method, path, status. Give each request an ID (chapter 15).
- **GenAI link.** LLM calls are slow and cost money. So the same ideas return: 202 plus a status URL for long jobs, streaming for partial output, 429 with `Retry-After` for limits, and idempotency keys so a retry does not bill twice.

## 1.10 Interview questions

### Beginner

**Interview question 1.I1.** What is an API, and what makes an API a web API?

*Answer:* A contract that lets programs use each other; a web API provides it over HTTP. *Reasoning:* the point is that the client depends on the contract, not the implementation.

**Follow-up question to 1.I1.** What is included in an API contract?

*Answer:* The paths, methods, inputs, outputs and errors.

**Interview question 1.I2.** When should a value be a path parameter and when should it be a query parameter?

*Answer:* Path identifies a resource; query modifies how a collection or resource is returned. *Example:* `/books/42` versus `/books?rating=5`.

**Follow-up question to 1.I2.** Can a path parameter be optional?

*Answer:* Not usefully, because the URL would no longer match the route. Make it a query parameter instead.

**Interview question 1.I3.** What does each class of HTTP status code (1xx to 5xx) mean?

*Answer:* 2xx success, 3xx redirect, 4xx client error, 5xx server error, 1xx interim.

**Follow-up question to 1.I3.** Which status code class should alert the on-call engineer?

*Answer:* Mainly a rising rate of 5xx responses.

**Interview question 1.I4.** What is JSON serialisation, and where does it happen in a FastAPI application?

*Answer:* Turning objects into JSON text for transport. *Example:* FastAPI turns a returned dict or Pydantic model into JSON.

**Follow-up question to 1.I4.** How are dates carried in JSON?

*Answer:* As strings, normally in ISO 8601 format.

### Intermediate

**Interview question 1.I5.** What is the difference between the HTTP methods PUT, PATCH and POST?

*Answer:* PUT replaces the resource at a known URL and is idempotent. PATCH changes part of it and is not necessarily idempotent. POST asks the resource to process content, often creating a child. *Example:* see the Level 2 code.

**Follow-up question to 1.I5.** Can you give an example of a PATCH request that is not idempotent?

*Answer:* "Add 1 to the quantity": every repeat changes the result again.

**Interview question 1.I6.** What is the difference between the status codes 401 and 403?

*Answer:* 401: authentication is missing or invalid, and the response names the scheme in `WWW-Authenticate`. 403: identity is established or irrelevant, and access is refused.

**Follow-up question to 1.I6.** Why might an API return 404 instead of 403 for another user's resource?

*Answer:* To avoid revealing that a private resource exists.

**Interview question 1.I7.** What is the difference between the status codes 400 and 422, and which does FastAPI use for validation errors?

*Answer:* 400: the request is malformed. 422: it was understood but its content is not acceptable. FastAPI uses 422 for validation errors, including broken JSON.

**Follow-up question to 1.I7.** Can you change the 422 response that FastAPI sends for invalid input?

*Answer:* Yes, by registering a handler for RequestValidationError.

**Interview question 1.I8.** What does it mean that HTTP is stateless, and if the server is stateless, where is the login kept?

*Answer:* The server does not need memory of earlier requests to understand this one. The client sends credentials each time; server data such as users or revoked tokens can still be stored.

**Follow-up question to 1.I8.** Why does statelessness help an application to scale?

*Answer:* Any instance can serve any request.

**Interview question 1.I9.** What is OpenAPI, and how does FastAPI use it?

*Answer:* A machine-readable API description. FastAPI generates it from routes and type hints and renders `/docs` and `/redoc` from it.

**Follow-up question to 1.I9.** Should a production service expose the /docs page?

*Answer:* It is a deliberate decision. You can disable it with FastAPI(docs_url=None, redoc_url=None, openapi_url=None).

### Advanced

**Interview question 1.I10.** How do you make a POST request safe for a client to retry?

*Answer:* Require an idempotency key, store it with a fingerprint of the request and the result, and return the stored result on repeats. Enforce uniqueness in the database. *Example:* Level 3.

**Follow-up question to 1.I10.** What should happen if a retry arrives while the first request is still running?

*Answer:* Record the key as in progress and answer 409. Keep keys for longer than the client's retry window.

**Interview question 1.I11.** Is your API really RESTful? How would you justify your answer?

*Answer:* Usually it follows resources, methods and statelessness but not hypermedia links, so "REST-style HTTP API" is accurate.

**Follow-up question to 1.I11.** What are the REST architectural constraints?

*Answer:* See section 1.2.8.

**Interview question 1.I12.** How do you change a published API without breaking existing clients?

*Answer:* Add optional fields; never change the meaning of existing ones; introduce a new version for breaking changes; publish a deprecation date and measure who still calls the old one.

### Scenario-based

**Interview question 1.I13.** A report takes three minutes to generate. How would you design the endpoints for it?

*Answer:* `POST /reports` returns 202 with `Location: /reports/{id}`; `GET` on that URL returns `pending`, `done` or `failed`. A worker does the job.

**Follow-up question to 1.I13.** Apart from polling, how could the client learn that the report is finished?

*Answer:* Through a webhook or server-sent events.

**Interview question 1.I14.** Customers report that their orders are being created twice. What do you check?

*Answer:* Server logs for repeated POSTs, client retry settings, double clicks, proxy retries, and whether an idempotency key or unique constraint exists.

**Interview question 1.I15.** A browser application fails on an OPTIONS request although the same call works with curl. Why?

*Answer:* The browser sends a CORS preflight and the server does not answer it correctly. curl does not enforce CORS. Configure CORS middleware (chapter 13).

### Commonly confused

**Interview question 1.I16.** Is DELETE still idempotent if a second identical request returns 404?

*Answer:* Yes. Idempotency is about the effect on the server, not about identical responses.

**Interview question 1.I17.** Are FastAPI endpoints declared with async def the same thing as "asynchronous APIs"?

*Answer:* No. See section 1.2.9.

**Interview question 1.I18.** Does HTTPS hide the URL of a request, and who can still see it?

*Answer:* In transit the path and query are encrypted, but the server, proxies that terminate TLS, logs and browser history still see them.

### Questions about the course repository

**Interview question 1.I19.** In the course repository, what is wrong with the route POST /books/create_book?

*Answer:* The verb in the URL repeats the method, it returns `200 null` instead of 201 with the new resource, and `Body()` performs no validation.

**Interview question 1.I20.** In the course repository, why is it wrong for Project 3's admin routes to answer 401 to a normal logged-in user?

*Answer:* The user is authenticated, so 403 is correct. A client might treat 401 as "log in again" and loop.

## 1.11 FAQs

**FAQ 1.F1.** Do I have to use REST to build a web API?

*Answer:* No. It is the most common default for web APIs.

**FAQ 1.F2.** Does every error response have to use the Problem Details format?

*Answer:* It is a good standard. What matters most is one consistent format.

**FAQ 1.F3.** Can I return status 200 instead of 201 when a request creates something?

*Answer:* Clients will work, but 201 with `Location` says more.

**FAQ 1.F4.** Why did my JSON request get a 422 response although the JSON looks correct?

*Answer:* Check `Content-Type: application/json`. With `curl -d` you must set it yourself.

**FAQ 1.F5.** Do I need to write HEAD and OPTIONS routes myself?

*Answer:* Rarely. Add CORS middleware for preflights, and declare HEAD where a client needs it.

## 1.12 Practice exercises

Try these before reading the answers in the next section.

**Practice question 1.P1 (Basic).** Give the HTTP method, path and success status code for each operation: list users; create a user; change one user's email address; remove a user; list one user's orders.

**Practice question 1.P2 (Basic).** For each of the following, say whether it belongs in the path, the query string, a header or the request content: an order ID; a page size; an access token; a new product's description.

**Practice question 1.P3 (Intermediate).** Write a FastAPI endpoint GET /items that accepts limit (1 to 20, default 10) and offset (0 or more) and returns both the items and the total count.

**Practice question 1.P4 (Debugging).** In Project 1 of the course repository, read_book returns 200 with null for an unknown title. Explain why this happens and fix it.

**Practice question 1.P5 (Code correction).** The route @app.post("/books/delete_book/{id}") deletes a book. Redesign it so that it follows HTTP semantics.

**Practice question 1.P6 (Realistic task).** Add ETag support to GET /profile so that a request for an unchanged profile returns 304 with no content.

**Practice question 1.P7 (Design).** A client uploads a video that takes ten minutes to process. List the endpoints you would offer and the status codes each returns.

## 1.13 Solutions

**Solution to practice question 1.P1.** `GET /users` 200; `POST /users` 201; `PATCH /users/{id}` 200 (or 204); `DELETE /users/{id}` 204; `GET /users/{id}/orders` 200.

**Solution to practice question 1.P2.** Path; query; header; content.

**Solution to practice question 1.P3.** *Executed and verified*

```python title="solution_pagination.py"
from typing import Annotated

from fastapi import FastAPI, Query

app = FastAPI()
ITEMS = [f"item-{n}" for n in range(1, 51)]

@app.get("/items")
def list_items(limit: Annotated[int, Query(ge=1, le=20)] = 10,
               offset: Annotated[int, Query(ge=0)] = 0):
    return {"total": len(ITEMS), "items": ITEMS[offset:offset + limit]}
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /items?limit=2&offset=1  ->  200
    {"total":50,"items":["item-2","item-3"]}
GET /items?limit=1000  ->  422
    {"detail":[{"type":"less_than_equal","loc":["query","limit"],"msg":"Input should be less than or equal to 20","input":"1000","ctx":{"le":20}}]}
```

The bounds stop a client asking for millions of rows.

**Solution to practice question 1.P4.** The loop ends without a `return`, so Python returns `None`, which becomes `null` with status 200. *Executed and verified:*

```python title="solution_missing.py"
from fastapi import FastAPI, HTTPException

app = FastAPI()
BOOKS = [{"title": "Title One"}]

@app.get("/books/{book_title}")
def read_book(book_title: str):
    for book in BOOKS:
        if book["title"].casefold() == book_title.casefold():
            return book
    raise HTTPException(status_code=404, detail="Book not found")
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /books/nope  ->  404
    {"detail":"Book not found"}
```

**Solution to practice question 1.P5.** Use `@app.delete("/books/{book_id}", status_code=204)`, raise 404 if absent, and return nothing. See `delete_book` in Level 2.

**Solution to practice question 1.P6.** *Executed and verified*

```python title="solution_etag.py"
import hashlib
import json
from typing import Annotated

from fastapi import FastAPI, Header, Response

app = FastAPI()
PROFILE = {"id": 1, "name": "Asha"}

@app.get("/profile")
def read_profile(if_none_match: Annotated[str | None, Header()] = None):
    body = json.dumps(PROFILE, sort_keys=True)
    etag = '"' + hashlib.sha256(body.encode()).hexdigest()[:16] + '"'
    if if_none_match == etag:
        return Response(status_code=304, headers={"ETag": etag})
    return Response(body, media_type="application/json", headers={"ETag": etag})
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /profile  ->  200
    {"id": 1, "name": "Asha"}
GET /profile  ->  304
```

The tag changes when the content changes. This saves bandwidth, not the work of building the body. This simple comparison does not handle a list of tags or `*`.

**Solution to practice question 1.P7.** `POST /videos` returns 201 and an upload URL (or accepts the upload); after upload, processing is 202 with `Location: /videos/{id}/status`; `GET` on the status returns 200 with `pending`, `ready` or `failed`; a failure of the job is data in that 200 response, not a 500.

## 1.14 Chapter summary

- A web API is a contract served over HTTP.
- A request is method, URL, headers and content; a response is status, headers and content.
- A **safe** method asks for no change; repeating an **idempotent** one has the same effect as sending it once. This decides what may be retried.
- 201 with `Location`, 204, 401 versus 403, 404, 405, 409, 422 and 429 are the codes to know by heart.
- REST is a style; most APIs are REST-style HTTP APIs.
- FastAPI turns typed functions into routes, validation and an OpenAPI document.

**Syntax to remember:** `@app.get/post/put/patch/delete`, `status_code=`, `HTTPException`, `Response.headers`, `Query`, `Header`, `model_dump(exclude_unset=True)`, `exception_handler`.

**You should now be able to** design and build a small resource API with correct methods and status codes, and explain each choice.

**Revise before chapter 2:** the method table, 401 versus 403, idempotency.

## 1.15 Verification report

| Item | Status |
|---|---|
| Level 1 app | Executed with Uvicorn; live request captured |
| Level 2 app | Executed; life-cycle test passed; 201 and 422 captured live |
| Level 3 app | Executed through TestClient; 7 tests passed. Not load-tested; single process only |
| Exercise solutions 3, 4, 6 | Executed; 3 tests passed |
| Total | 11 tests passed |
| Framework behaviour table (section 1.6) | Executed |
| Repository snippets | Copied from the files; the Project 1 faults listed as confirmed were run |
| Install commands and other client tools | Documentation-based, not run |
| RFC 9110 sections on 4xx and 5xx codes | The research fetch was cut off before them. Code meanings come from established knowledge and partial cross-references in RFCs 5789, 9457 and 10008 |

**Slides used:** 20 to 25, 28, 29, 46, 47, 49, 50, 52 and 62 to 66. Slide 24 names companies as FastAPI users; that was not checked and is not repeated here. **Added from research:** PATCH, safe and idempotent definitions, QUERY, Problem Details, idempotency keys, REST constraints, OpenAPI versions.

## 1.16 References

- [RFC 9110, HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110)
- [RFC 5789, PATCH](https://www.rfc-editor.org/rfc/rfc5789)
- [RFC 6585, Additional Status Codes (429)](https://www.rfc-editor.org/rfc/rfc6585)
- [RFC 9457, Problem Details](https://www.rfc-editor.org/rfc/rfc9457)
- [RFC 10008, The HTTP QUERY Method](https://datatracker.ietf.org/doc/rfc10008/)
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
- [FastAPI documentation](https://fastapi.tiangolo.com/)
- [FastAPI reference: the FastAPI class](https://fastapi.tiangolo.com/reference/fastapi/)
- [Starlette documentation](https://www.starlette.io/)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
