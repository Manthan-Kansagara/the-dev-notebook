---
title: "Authorization and API Security"
description: "Authorization and API Security: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Authorization and API Security | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"13. Authorization and API Security","order":14}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. Executed with FastAPI 0.168.4 and Python 3.11.9. Risk names follow the OWASP API Security Top 10, 2023.

## 13.1 Learning objectives

- Enforce authorisation at function, object and property level.
- Understand roles, permissions and tenants.
- Limit resource use.
- Configure CORS correctly and know what it does not do.
- Recognise the common API risks.

## 13.2 Concepts

### 13.2.1 Three levels of authorisation

| Level | Question | Example failure | OWASP |
|---|---|---|---|
| Function | May this user call this operation? | A normal user calls `/admin` | API5 |
| Object | May they act on **this record**? | Change the id, read another's todo | API1 |
| Property | May they see or set **this field**? | Set `role` or see the password hash | API3 |

Object-level failure (also called **IDOR** or BOLA) is first on the list because it is easy to write and easy to exploit.

### 13.2.2 Models of permission

| Model | Rule | Fits |
|---|---|---|
| Ownership | `row.owner_id == user.id` | Personal data |
| RBAC | Role has permissions | Staff tools |
| ABAC | Rules on attributes (department, time) | Complex organisations |
| Relationship-based | "member of the project that contains the file" | Sharing |

Check **permissions** (`doc:write`), not role names, so roles can change without editing routes. In multi-tenant systems, every query filters by tenant; PostgreSQL row-level security can add a second layer.

**Deny by default:** a new route or role gets nothing until granted.

### 13.2.3 The OWASP API Top 10 (2023)

| Risk | Meaning | Main defence |
|---|---|---|
| API1 Broken object level authorisation | Others' records | Filter by owner or tenant |
| API2 Broken authentication | Weak login or tokens | Chapter 12 |
| API3 Broken object property level authorisation | Over-exposure, mass assignment | Separate schemas |
| API4 Unrestricted resource consumption | Exhaustion, cost | Limits, pagination, timeouts |
| API5 Broken function level authorisation | Admin functions open | Permission dependency |
| API6 Unrestricted access to sensitive business flows | Automated abuse | Limits, detection |
| API7 Server side request forgery | Server fetches attacker's URL | Allow-list |
| API8 Security misconfiguration | Debug, open CORS, defaults | Hardened configuration |
| API9 Improper inventory management | Forgotten old versions | Inventory, retire |
| API10 Unsafe consumption of APIs | Trusting third parties | Validate their responses |

### 13.2.4 CORS

A browser blocks a page on one origin from **reading** responses of another unless the server allows it. CORS is a **browser** rule. It is not authentication: `curl` ignores it, and the server still executes the request. List exact origins; never combine "any origin" with credentials.

### 13.2.5 CSRF

If the browser sends authentication automatically (cookies), another site can trigger requests. Use `SameSite` cookies and a CSRF token. A bearer token that your code adds to a header is not sent automatically.

## 13.3 Basic syntax

```python
def require(permission: str):
    def check(user: User):
        if permission not in PERMISSIONS[user["role"]]:
            raise HTTPException(403, "Not allowed")
    return Depends(check)

@app.get("/admin/users", dependencies=[require("user:manage")])
```

> **Not run:** pattern illustration only.

## 13.4 Repository code walkthrough

*Original repository implementation* · `Project 4/TodoApp/routers/admin.py`

[See the course code: Project 5/TodoApp/routers/admin.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%205/TodoApp/routers/admin.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

Results from running a copy:

| Test | Result | Verdict |
|---|---|---|
| Another user reads, changes, deletes a todo by id | 404, 404, 404 | **Good**: object level is enforced |
| Normal user calls an admin route | 401 | Should be 403 |
| 20 wrong passwords in a row | 401 every time, no throttling | Add rate limiting |

Other findings:

- The admin check is copied into each route; a new route can forget it. Attach it to the router.
- The role comes from the token, and users pick it at registration (chapter 12).
- `GET /user/` exposes `hashed_password` (API3, chapter 5).
- Project 5's edit page loads a todo by id **without** filtering by owner, so any logged-in user can view others' todos (API1). Fix: add `.filter(Todos.owner_id == user.get('id'))`.
- These `async def` routes call the database synchronously (chapter 2).

*Corrected repository implementation* · Reviewed but not executed

```python
def require_admin(user: user_dependency):
    if user.get('user_role') != 'admin':
        raise HTTPException(status_code=403, detail='Not allowed')

router = APIRouter(prefix='/admin', tags=['admin'],
                   dependencies=[Depends(require_admin)])
```

> **Not run:** proposed fix for the repository; not applied to it.

## 13.5 Practical implementation

*Production-oriented example* · Executed and verified, with stand-in identity

```python title="app.py"
"""Object, property and function level authorisation, rate limit, CORS, headers."""
import time
from collections import defaultdict, deque
from typing import Annotated

from fastapi import Depends, FastAPI, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict

# Stand-in identity. A real application verifies a token (chapter 12).
USERS = {"asha": {"id": 1, "role": "user"}, "ben": {"id": 2, "role": "user"},
         "root": {"id": 3, "role": "admin"}}
PERMISSIONS = {"user": {"doc:read", "doc:write"},
               "admin": {"doc:read", "doc:write", "user:manage"}}
DOCS = {10: {"id": 10, "owner_id": 1, "title": "Plan", "shared": False}}

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["https://app.example.com"],
                   allow_credentials=True, allow_methods=["GET", "PATCH"],
                   allow_headers=["Authorization", "Content-Type"])

@app.middleware("http")
async def security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["Cache-Control"] = "no-store"
    return response

def current_user(x_demo_user: Annotated[str, Header()]) -> dict:
    if x_demo_user not in USERS:
        raise HTTPException(401, "Not authenticated")
    return USERS[x_demo_user]

User = Annotated[dict, Depends(current_user)]

def require(permission: str):                         # function level
    def check(user: User):
        if permission not in PERMISSIONS[user["role"]]:
            raise HTTPException(403, "Not allowed")
    return Depends(check)

def own_document(doc_id: int, user: User) -> dict:    # object level
    doc = DOCS.get(doc_id)
    if doc is None or (doc["owner_id"] != user["id"] and user["role"] != "admin"):
        raise HTTPException(404, "Not found")         # do not reveal existence
    return doc

Doc = Annotated[dict, Depends(own_document)]

class DocPatch(BaseModel):                            # property level
    model_config = ConfigDict(extra="forbid")
    title: str

@app.get("/documents/{doc_id}", dependencies=[require("doc:read")])
def read(doc: Doc):
    return doc

@app.patch("/documents/{doc_id}", dependencies=[require("doc:write")])
def update(data: DocPatch, doc: Doc):
    doc["title"] = data.title
    return doc

@app.get("/admin/users", dependencies=[require("user:manage")])
def list_users():
    return list(USERS)

class RateLimiter:
    """Sliding window, in one process only. Use Redis when there are several."""

    def __init__(self, limit: int, seconds: float):
        self.limit, self.seconds = limit, seconds
        self.hits: dict[str, deque] = defaultdict(deque)

    def __call__(self, request: Request):
        now = time.monotonic()
        hits = self.hits[request.client.host]
        while hits and now - hits[0] > self.seconds:
            hits.popleft()
        if len(hits) >= self.limit:
            raise HTTPException(429, "Too many requests",
                                {"Retry-After": str(int(self.seconds))})
        hits.append(now)

login_limit = RateLimiter(limit=5, seconds=60)

@app.post("/login", dependencies=[Depends(login_limit)])
def login():
    return {"ok": True}
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /documents/10  ->  200
    {"id":10,"owner_id":1,"title":"Plan","shared":false}
GET /documents/10  ->  404
    {"detail":"Not found"}
PATCH /documents/10  ->  404
    {"detail":"Not found"}
GET /admin/users  ->  403
    {"detail":"Not allowed"}
GET /admin/users  ->  200
    ["asha","ben","root"]
PATCH /documents/10  ->  422
    {"detail":[{"type":"extra_forbidden","loc":["body","owner_id"],"msg":"Extra inputs are not permitted","input":2}]}
POST /login  ->  200
    {"ok":true}
POST /login  ->  429
    {"detail":"Too many requests"}
```

### Outbound requests

```python title="ssrf.py"
"""Check a user-supplied URL before the server fetches it."""
import ipaddress
import socket
from urllib.parse import urlsplit

ALLOWED_HOSTS = {"files.example.com"}

def is_public_ip(address: str) -> bool:
    return ipaddress.ip_address(address).is_global

def check_url(url: str) -> str:
    parts = urlsplit(url)
    if parts.scheme != "https" or parts.hostname not in ALLOWED_HOSTS:
        raise ValueError("URL not allowed")
    return url
```

> No output of its own: this file is used by other files in this chapter and is exercised by their tests.

`check_url` allows only listed HTTPS hosts. If users may supply arbitrary hosts, resolve the name, require `is_public_ip` for every address, connect to the checked address, and do not follow redirects blindly: DNS can change between check and use.

### Tests

```python title="test_chapter.py"
import pytest
from fastapi.testclient import TestClient

from app import app, login_limit
from ssrf import check_url, is_public_ip

c = TestClient(app)

def as_(name):
    return {"X-Demo-User": name}

def test_object_level():
    assert c.get("/documents/10", headers=as_("asha")).status_code == 200
    assert c.get("/documents/10", headers=as_("ben")).status_code == 404
    assert c.patch("/documents/10", json={"title": "x"}, headers=as_("ben")).status_code == 404
    assert c.get("/documents/10", headers=as_("root")).status_code == 200

def test_function_and_property_level():
    assert c.get("/admin/users", headers=as_("asha")).status_code == 403
    assert c.get("/admin/users", headers=as_("root")).status_code == 200
    bad = {"title": "t", "owner_id": 2}
    assert c.patch("/documents/10", json=bad, headers=as_("asha")).status_code == 422

def test_rate_limit():
    login_limit.hits.clear()
    codes = [c.post("/login").status_code for _ in range(7)]
    assert codes == [200] * 5 + [429, 429]

def test_cors_and_headers():
    ask = {"Origin": "https://evil.example", "Access-Control-Request-Method": "GET"}
    assert "access-control-allow-origin" not in c.options("/documents/10", headers=ask).headers
    ask["Origin"] = "https://app.example.com"
    assert c.options("/documents/10", headers=ask).headers["access-control-allow-origin"] == ask["Origin"]
    # CORS does not stop the server handling a request
    r = c.get("/documents/10", headers={**as_("asha"), "Origin": "https://evil.example"})
    assert r.status_code == 200 and r.headers["x-content-type-options"] == "nosniff"

def test_ssrf():
    assert check_url("https://files.example.com/a")
    for url in ["http://files.example.com/a", "https://169.254.169.254/latest",
                "https://files.example.com.evil.net/", "file:///etc/passwd"]:
        with pytest.raises(ValueError):
            check_url(url)
    assert not is_public_ip("127.0.0.1") and not is_public_ip("10.0.0.5")
    assert not is_public_ip("169.254.169.254") and is_public_ip("93.184.216.34")
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 5 passed in 0.40s)

```text
test_chapter.py::test_object_level PASSED
test_chapter.py::test_function_and_property_level PASSED
test_chapter.py::test_rate_limit PASSED
test_chapter.py::test_cors_and_headers PASSED
test_chapter.py::test_ssrf PASSED
```

The CORS test shows the important point: a request from a foreign origin still returned 200. Only the browser withholds the response.

**Limits of the rate limiter:** it is per process, grows with the number of clients, and behind a proxy `request.client.host` may be the proxy. Use a shared store (chapter 18) and configure trusted proxy headers.

## 13.6 Internal working

```text
request -> CORS middleware (preflight answered here)
        -> other middleware
        -> route: rate limit -> authenticate -> function permission
        -> object loaded with ownership rule -> body validated -> handler
        -> response model filters properties
```

## 13.7 Common mistakes and best practices

| Mistake | Better |
|---|---|
| Hiding a button instead of checking on the server | Server check |
| Load by id, then forget to compare owner | Query with the owner |
| Unguessable ids as the only protection | Still authorise |
| `allow_origins=["*"]` with cookies | Exact origins |
| No body size or page limit | Limit at proxy and application |
| Verbose errors and debug mode | Generic errors |
| Unpinned, unscanned dependencies | Pin and audit |

## 13.8 Tools and alternatives

| Tool | Use | Install |
|---|---|---|
| slowapi | Rate limiting | `pip install slowapi` |
| pip-audit | Known vulnerable packages | `pip install pip-audit` then `pip-audit` |
| Bandit, Ruff `S` rules | Static security checks | `pip install bandit` |
| Casbin, Oso, OpenFGA | Policy engines | vendor instructions |
| API gateway, WAF | Edge limits and filtering | platform |

None of these was run.

## 13.9 Real-world engineering

- **Test authorisation as a matrix:** every role against every operation, plus another user's id.
- **Audit log:** who did what to which record, without secrets.
- **Monitoring:** spikes of 401, 403, 404 and 429 reveal probing.
- **Response:** know how to revoke keys and notify.
- **GenAI link:** prompt injection makes model output hostile input. An agent's tools must check the **user's** permissions, not the agent's, and retrieval must filter documents by tenant.

## 13.10 Interview questions

**Interview question 13.I1 (Beginner).** What is an insecure direct object reference (IDOR)?

*Answer:* Accessing another object by changing an identifier.

**Interview question 13.I2 (Beginner).** Does CORS protect an API like a firewall?

*Answer:* No, a browser rule about reading responses.

**Interview question 13.I3 (Intermediate).** Should a request for another user's record get 403 or 404?

*Answer:* 404 hides existence; be consistent.

**Interview question 13.I4 (Intermediate).** What is the difference between role-based access control and ownership checks?

*Answer:* Role permissions versus relation to the row; most applications need both.

**Interview question 13.I5 (Advanced).** How do you prevent one tenant from seeing another tenant's data?

*Answer:* Scope all queries by tenant, row-level security, tests.

**Interview question 13.I6 (Advanced).** Why is server-side request forgery (SSRF) especially dangerous in the cloud?

*Answer:* Metadata services can hand out credentials.

**Interview question 13.I7 (Scenario).** The cost of your LLM endpoint tripled overnight. What protections would you check or add?

*Answer:* Authentication, per-user quotas, token limits, alerts.

**Interview question 13.I8 (Confusing).** Authentication middleware protects every route. Is the API therefore safe?

*Answer:* No; object checks remain.

**Interview question 13.I9 (Repository).** In the course repository, which page shows other users' data?

*Answer:* Project 5's edit page.

## 13.11 FAQs

**FAQ 13.F1.** Does HTTPS replace authorisation checks?

*Answer:* No, it protects data in transit.

**FAQ 13.F2.** Should the API documentation pages be disabled in production?

*Answer:* Optional; it is not a control.

## 13.12 Practice exercises

**Practice question 13.P1 (Basic).** Which level of authorisation is broken when users can set their own role?

**Practice question 13.P2 (Basic).** Which status code tells a client that it has sent too many requests?

**Practice question 13.P3 (Debugging).** The browser reports a CORS error although the server log shows a 200 response. Explain why.

**Practice question 13.P4 (Code correction).** A route for normal users runs db.query(Todos).filter(Todos.id == todo_id).first(). Correct the security problem.

**Practice question 13.P5 (Implementation).** Add a viewer role that may only read data.

**Practice question 13.P6 (Realistic task).** Write the authorisation matrix (which role may do what) for the Todo application.

## 13.13 Solutions

**Solution to practice question 13.P1.** Property level (and it leads to function level).

**Solution to practice question 13.P2.** 429 with `Retry-After`.

**Solution to practice question 13.P3.** The origin is not allowed, so the browser hides the response.

**Solution to practice question 13.P4.** Add `.filter(Todos.owner_id == user.get('id'))`.

**Solution to practice question 13.P5.** `PERMISSIONS["viewer"] = {"doc:read"}`; object rules may also need sharing.

**Solution to practice question 13.P6.** Rows: own todo, other's todo, admin list, admin delete, own profile. Columns: anonymous, user, admin. Turn each cell into a test.

These solutions were not run.

## 13.14 Chapter summary

- Check function, object and property.
- Deny by default.
- Limit everything that costs.
- CORS controls browsers, not clients.

## 13.15 Verification report

| Item | Status |
|---|---|
| Example and tests | 5 tests passed |
| Repository authorisation probes | Executed on a copy of Project 4 |
| Project 5 edit page leak | Executed in the earlier analysis |
| Corrected admin router, tools, solutions | Not run |

**Slides used:** 65. **Repository used:** `routers/admin.py`, `todos.py`, Project 5.

## 13.16 References

- [OWASP API Security Top 10, 2023](https://api-security.owasp.org/editions/2023/en/0x11-t10/)
- [FastAPI: CORS](https://fastapi.tiangolo.com/tutorial/cors/)
- [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
