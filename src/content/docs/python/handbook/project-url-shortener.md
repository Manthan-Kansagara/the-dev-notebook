---
title: "Project: URL Shortener"
description: "Project: URL Shortener: a chapter of the Python handbook."
head: [{"tag":"title","content":"Project: URL Shortener | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"20. Project: URL Shortener","order":21}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `challenges/06_url_shortner/` (2 Python files, 2 templates, requirements and a database), and the course board

**Outputs checked with:** Python 3.13 and Flask 3.1 on Windows, with Flask's test client

**Research date:** 2026-12-24 (latest Flask then: 3.1.3)

## 20.1 What the project does

A URL shortener stores a long address under a short code. Opening the short address **redirects** to the long one and counts the visit.

```text
browser --POST / (url)-->  Flask (app.py)  --insert_url-->  SQLite (database.db)
browser --GET /aB3xY9 -->  get_url -> increment_visit_count -> 302 redirect
browser --POST /delete/aB3xY9 --> delete_url_by_code -> back to /
```

| File | Role |
|---|---|
| `app.py` | routes (the web layer) |
| `models.py` | database functions |
| `templates/index.html` | form and table |
| `templates/404.html` | unknown code |
| `database.db` | SQLite data |
| `requirements.txt` | pinned packages |

This chapter combines functions (Chapter 5), modules (6), comprehensions (7), decorators (9), error handling (11) and SQLite (17).

### Run it

```bash
cd challenges/06_url_shortner
python -m venv .venv
.venv\Scripts\activate          # Windows
pip install -r requirements.txt
python app.py                   # then open http://localhost:8000
```

## 20.2 Web basics used here

| Term | Meaning |
|---|---|
| Route | a URL pattern connected to a function |
| `GET` | read a page |
| `POST` | send data that changes something |
| 302 | redirect: "go to this other address" |
| 404 | not found |
| Template | HTML with placeholders, filled by Jinja |

### Syntax

```python
from flask import Flask

app = Flask(__name__)

@app.route("/hello/<name>")
def hello(name):
    return f"Hello {name}"

response = app.test_client().get("/hello/Asha")
print(response.status_code, response.text)
```

```text
200 Hello Asha
```

`@app.route` is a decorator that registers the function. `<name>` in the path becomes a parameter. The **test client** sends requests without starting a server.

## 20.3 The database layer (`models.py`)

The course board lists the functions: `init_db()` with the columns `id`, `orginal_url`, `short_code`, `visit_count`, then `insert_url`, `get_url`, `increment_visit_count`, `get_all_urls` and `delete_url` (named `delete_url_by_code` in the code).

**Course code:** [`challenges/06_url_shortner/models.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/06_url_shortner/models.py)

### Explanation

- `CREATE TABLE IF NOT EXISTS` makes start-up safe to repeat.
- `short_code TEXT UNIQUE` lets the database itself refuse a duplicate code.
- Every value goes through a `?` placeholder, which prevents SQL injection.
- `with sqlite3.connect(...)` commits when the block succeeds and rolls back on an error.
- `visit_count = visit_count + 1` is done inside the database, so two visits at once are both counted.

**⚠️ `with` does not close a SQLite connection.** It only ends the transaction:

```python
import sqlite3

with sqlite3.connect(":memory:") as conn:
    conn.execute("CREATE TABLE t (x)")
print(conn.execute("SELECT count(*) FROM t").fetchone())
conn.close()
```

```text
(0,)
```

**Fix:** wrap it, `with contextlib.closing(sqlite3.connect(DB_NAME)) as conn, conn:`.

## 20.4 The web layer (`app.py`)

**Course code:** [`challenges/06_url_shortner/app.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/06_url_shortner/app.py)

### Explanation

- `generate_short_code` picks 6 characters from 62, about 56.8 billion possibilities.
- `/` shows the list on `GET` and creates a link on `POST`, then redirects, so refreshing the page does not submit the form again (the Post/Redirect/Get pattern).
- `/<short_code>` looks up the code, counts the visit and redirects; `url_data[1]` is the second column, the original URL.
- Deleting uses `POST`, not `GET`, so a link preview cannot delete data.

**What the board shows:** `index.html`, `GET "/"` for the page and `POST` to the server.

## 20.5 The templates (`index.html`, `404.html`)

### The Jinja parts of `index.html`

```text
{% if all_urls %}            show the table only when there are links
  {% for url in all_urls %}  one row per link
    {{ url[0] }}             original URL
    {{ url[1] }}             short code
    {{ url[2] }}             visit count
  {% endfor %}
{% else %}                   "No Urls have been shorten"
{% endif %}
```

`404.html` is a small "Page not found" page. Jinja **escapes** values automatically, so a URL containing HTML is shown as text, not run:

```python
from flask import Flask, render_template_string

with Flask(__name__).app_context():
    print(render_template_string("<td>{{ u }}</td>", u="<script>alert(1)</script>"))
```

```text
<td>&lt;script&gt;alert(1)&lt;/script&gt;</td>
```

## 20.6 Trying the application

This drives your real `app.py` with the test client. It runs in a temporary folder, so your `database.db` is not touched (run it from another folder than the project's).

```python
import sys

sys.path.insert(0, r"06_url_shortner")
import models
from app import app

client = app.test_client()
print(client.post("/", data={"url": "https://example.com"}).status_code)
code = models.get_all_urls()[0][1]
reply = client.get("/" + code)
print(reply.status_code, reply.headers["Location"])
print("visits:", models.get_all_urls()[0][2])
print(client.get("/nope").status_code)
print(client.get("/about").text)
client.post("/", data={"url": "example.com"})
print("without scheme:", client.get("/" + models.get_all_urls()[0][1]).headers["Location"])
print(client.post("/", data={}).status_code)
```

```text
302
302 https://example.com
visits: 1
404
this is an amazing course on python - Udemy
without scheme: example.com
400
```

## 20.7 Problems found and how to fix them

| Problem | Effect | Fix |
|---|---|---|
| ⚠️ `debug=True` with `host='0.0.0.0'` | The interactive debugger is reachable from the network and can run code | Debug off; use a real server |
| ⚠️ No URL validation | `example.com` redirects to a page on your own site (404); any scheme is accepted | Allow only `http` and `https` with a host |
| ⚠️ No login or CSRF protection | Anyone can see and delete every link | Authentication and CSRF tokens |
| `random` for codes | Codes can be predicted | `secrets` |
| No collision handling | A repeated code raises `IntegrityError` (error 500) | Retry with a new code |
| Template says `localhost:5000`, app runs on port 8000 | The links shown are wrong (clicking works because `href` is relative) | `url_for(..., _external=True)` |
| Connections are not closed | Resources are released late | `contextlib.closing` |
| Open shortener | Can hide phishing links | Rate limits, blocklist, reporting |
| Tailwind from a CDN script | Meant for development | Build the CSS file |

### Validating a URL

```python
from urllib.parse import urlsplit

def valid_url(url):
    parts = urlsplit(url.strip())
    return parts.scheme in ("http", "https") and bool(parts.netloc)

for url in ("https://example.com/a", "example.com", "javascript:alert(1)", "ftp://x.org"):
    print(valid_url(url), url)
```

```text
True https://example.com/a
False example.com
False javascript:alert(1)
False ftp://x.org
```

## 20.8 Modern tools and alternatives

| Need | Used here | Alternatives |
|---|---|---|
| Web framework | Flask 3.1 | FastAPI (typed APIs), Django (batteries included) |
| Database | `sqlite3` | PostgreSQL with SQLAlchemy 2.1 |
| Cache for hot links | none | Redis |
| Production server | development server | Waitress (Windows or Linux), Gunicorn (Linux) |
| Forms and CSRF | none | Flask-WTF |

The repository does not include deployment, so containers and hosting are not covered in depth. Versions are the latest on the research date.

```bash
pip install waitress
waitress-serve --listen=127.0.0.1:8000 app:app
```

## 20.9 Real-world industry implementation

### A. Basic: short codes from the row number

Instead of random codes, some services encode the database id in base 62. It never collides, but the codes are easy to guess.

```python
import string

ALPHABET = string.digits + string.ascii_letters

def base62(number):
    code = ""
    while True:
        number, rest = divmod(number, 62)
        code = ALPHABET[rest] + code
        if not number:
            return code

print(base62(0), base62(61), base62(62), base62(1_000_000))
```

```text
0 Z 10 4c92
```

### B. Practical: retry on collision

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE urls (short_code TEXT UNIQUE)")
codes = iter(["aaa", "aaa", "bbb"])

def insert():
    for _ in range(5):
        code = next(codes)
        try:
            conn.execute("INSERT INTO urls VALUES (?)", (code,))
            return code
        except sqlite3.IntegrityError:
            continue
    raise RuntimeError("could not create a unique code")

print(insert(), insert())
conn.close()
```

```text
aaa bbb
```

### C. Production style: layers, an app factory and tests

```python
# file: shortener/src/shortener/__init__.py
```

```python
# file: shortener/src/shortener/store.py
import secrets
import sqlite3
from contextlib import closing

class Store:
    def __init__(self, path):
        self.path = path
        self._run("CREATE TABLE IF NOT EXISTS urls (code TEXT PRIMARY KEY, url TEXT NOT NULL,"
                  " visits INTEGER NOT NULL DEFAULT 0)")

    def _run(self, sql, values=()):
        with closing(sqlite3.connect(self.path)) as conn, conn:
            return conn.execute(sql, values).fetchall()

    def add(self, url, new_code=lambda: secrets.token_urlsafe(6)):
        for _ in range(5):
            code = new_code()
            try:
                self._run("INSERT INTO urls (code, url) VALUES (?, ?)", (code, url))
                return code
            except sqlite3.IntegrityError:
                continue
        raise RuntimeError("no free code")

    def visit(self, code):
        rows = self._run("UPDATE urls SET visits = visits + 1 WHERE code = ? RETURNING url", (code,))
        return rows[0][0] if rows else None
```

```python
# file: shortener/src/shortener/web.py
from urllib.parse import urlsplit

from flask import Flask, abort, redirect, request

from .store import Store

def create_app(database):
    app = Flask(__name__)
    store = Store(database)

    @app.post("/links")
    def create():
        url = (request.get_json(silent=True) or {}).get("url", "")
        parts = urlsplit(url) if isinstance(url, str) else None
        if not parts or parts.scheme not in ("http", "https") or not parts.netloc:
            return {"error": "a full http or https URL is required"}, 422
        return {"code": store.add(url)}, 201

    @app.get("/<code>")
    def follow(code):
        url = store.visit(code)
        return redirect(url) if url else abort(404)

    return app
```

```python
# file: shortener/tests/test_web.py
import pytest

from shortener.store import Store
from shortener.web import create_app

@pytest.fixture
def client(tmp_path):
    return create_app(tmp_path / "test.db").test_client()

def test_create_and_follow(client):
    code = client.post("/links", json={"url": "https://example.com"}).get_json()["code"]
    assert client.get("/" + code).headers["Location"] == "https://example.com"

def test_bad_url_and_unknown_code(client):
    assert client.post("/links", json={"url": "example.com"}).status_code == 422
    assert client.get("/missing").status_code == 404

def test_collision_is_retried(tmp_path):
    store = Store(tmp_path / "x.db")
    codes = iter(["a", "a", "b"])
    assert [store.add("https://a.com", lambda: next(codes)) for _ in range(2)] == ["a", "b"]
```

**The same service in FastAPI** (illustrative, not run here):

```python
from fastapi import FastAPI, HTTPException
from fastapi.responses import RedirectResponse
from pydantic import BaseModel, HttpUrl

from shortener.store import Store

app = FastAPI()
store = Store("urls.db")

class Link(BaseModel):
    url: HttpUrl

@app.post("/links", status_code=201)
def create(link: Link):
    return {"code": store.add(str(link.url))}

@app.get("/{code}")
def follow(code: str):
    url = store.visit(code)
    if url is None:
        raise HTTPException(404, "unknown code")
    return RedirectResponse(url, status_code=302)
```

### D. Why it is written this way

| Choice | Reason |
|---|---|
| App factory | Each test gets its own database |
| Store separate from routes | The database can change without touching the web layer |
| Validation at the edge | Bad data never reaches the database |
| Count and read in one statement | No gap between the two (`RETURNING` needs SQLite 3.35 or newer) |
| 302, not 301 | Browsers cache a 301, so visits would not be counted |

**At larger scale:** PostgreSQL for storage, Redis for popular codes, a queue for visit statistics, and rate limiting at the gateway.

**In GenAI services** the same structure appears as: route, validate, service, store. Short codes can identify shared chats or reports; if the content is private, require a login, since a random code is not access control.

**Real project to study:** [YOURLS/YOURLS](https://github.com/YOURLS/YOURLS), a long-running open-source URL shortener (written in PHP; useful for its features rather than its code).

## 20.10 Exercises to extend the project

1. Let the user choose a custom code, and reject reserved ones such as `about` and `delete`.
2. Add an expiry date and return 410 for expired links.
3. Reuse the code when the same URL is submitted again.

## 20.11 Practice questions with solutions

**Practice question 20.1:** Reject reserved or badly formed custom codes.

### Solution

```python
import re

RESERVED = {"about", "delete", "links"}

def valid_code(code):
    return bool(re.fullmatch(r"[A-Za-z0-9_-]{3,20}", code)) and code.lower() not in RESERVED

print([valid_code(c) for c in ("my-link", "About", "a b", "ok1")])
```

```text
[True, False, False, True]
```

**Practice question 20.2:** Decide whether a link has expired.

### Solution

```python
from datetime import datetime, timedelta, timezone

def expired(created, days, now):
    return now >= created + timedelta(days=days)

start = datetime(2026, 12, 1, tzinfo=timezone.utc)
print(expired(start, 30, datetime(2026, 12, 24, tzinfo=timezone.utc)), expired(start, 7, datetime(2026, 12, 24, tzinfo=timezone.utc)))
```

```text
False True
```

**Practice question 20.3:** Return the same code for the same URL using a unique constraint.

### Solution

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE urls (url TEXT UNIQUE, code TEXT UNIQUE)")

def code_for(url, new_code):
    conn.execute("INSERT OR IGNORE INTO urls VALUES (?, ?)", (url, new_code))
    return conn.execute("SELECT code FROM urls WHERE url = ?", (url,)).fetchone()[0]

print(code_for("https://a.com", "x1"), code_for("https://a.com", "x2"))
conn.close()
```

```text
x1 x1
```

## 20.12 Interview preparation and FAQs

### Beginner

**Interview question 20.1:** What is the difference between `GET` and `POST`?

### Answer

`GET` reads and should change nothing; `POST` sends data that changes state.

**Interview question 20.2:** What does a redirect response contain?

### Answer

A 3xx status and a `Location` header.

**Follow-up question:** Which status does `redirect()` in Flask use by default?

**Follow-up answer:** 302.

### Intermediate

**Interview question 20.3:** Why redirect after a form is submitted?

### Answer

So a page refresh does not submit the form again.

**Interview question 20.4:** How do `?` placeholders prevent SQL injection?

### Answer

The value is sent separately from the SQL text, so it is never read as SQL.

**Follow-up question:** Is an f-string with quotes around the value safe?

**Follow-up answer:** No. A quote in the input ends the string and the rest becomes SQL.

### Advanced

**Interview question 20.5:** Design a URL shortener for very many reads.

### Answer

Reads far outnumber writes, so cache codes in memory or Redis, use an indexed key lookup, run several stateless application servers, and record visits asynchronously.

**Follow-up question:** How do you create unique codes across servers?

**Follow-up answer:** A unique constraint with retry, or ids from a central sequence or reserved ranges encoded in base 62.

**Interview question 20.6:** 301 or 302?

### Answer

301 is permanent and cached by browsers, which reduces load but hides visits; 302 is temporary and every visit reaches the server.

### Scenario-based

**Interview question 20.7:** Visit counts are lower than expected after switching to 301. Why?

### Answer

Browsers go straight to the target from their cache.

**Interview question 20.8:** Your shortener is being used to spread phishing links. What do you do?

### Answer

Disable the links, add rate limits and accounts, check targets against blocklists, and provide a way to report abuse.

### Tricky

**Interview question 20.9:** What does the following code print, and why?

```python
from urllib.parse import urlsplit

parts = urlsplit("example.com/path")
print(repr(parts.netloc), repr(parts.path))
```

### Answer

It prints the line below. Without `//` there is no host part, so the whole text is treated as a path.

```text
'' 'example.com/path'
```

**FAQ 20.1:** Can two identical URLs get different codes here?

**Answer:** Yes. Only `short_code` is unique in your table.

**FAQ 20.2:** Is SQLite enough for this project?

**Answer:** For learning and light use, yes. It allows one writer at a time.

## 20.13 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| Running the debug server in public | A production server with debug off |
| Trusting submitted URLs | Validate scheme and host |
| Unhandled duplicate key | Retry |
| SQL and HTML mixed into routes | Separate layers |
| No tests | Test client with a temporary database |

**Revision:** validate, store, redirect, count, protect.

## 20.14 Where to go next

You have now covered every folder of the repository. A good next project is this shortener rebuilt with FastAPI, Pydantic (Chapter 14), tests, user accounts and PostgreSQL.

## 20.15 Course revision map

| Part | Chapters |
|---|---|
| Language basics | 1 to 7 |
| Program structure | 8 to 11 |
| Concurrency and validation | 12 to 14 |
| Challenges and project | 15 to 20 |

## References

- [Flask documentation](https://flask.palletsprojects.com/), including [deploying to production](https://flask.palletsprojects.com/en/stable/deploying/) and [security considerations](https://flask.palletsprojects.com/en/stable/web-security/)
- [`sqlite3`](https://docs.python.org/3/library/sqlite3.html), [`secrets`](https://docs.python.org/3/library/secrets.html), [`urllib.parse`](https://docs.python.org/3/library/urllib.parse.html)
- [FastAPI documentation](https://fastapi.tiangolo.com/)

These links were not re-opened for this chapter; library versions come from the package index on the research date.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
