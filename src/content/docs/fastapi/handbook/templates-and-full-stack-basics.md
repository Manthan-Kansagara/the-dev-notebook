---
title: "Templates and Full-Stack Basics"
description: "Templates and Full-Stack Basics: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Templates and Full-Stack Basics | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"17. Templates and Full-Stack Basics","order":18}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. Executed with FastAPI 0.168.4, Starlette 1.11.2 and Jinja2 3.1.6.

## 17.1 Learning objectives

- Render HTML with Jinja2 and serve static files.
- Handle forms safely.
- Protect cookie sessions against XSS and CSRF.
- Call your API from JavaScript.
- Decide between server rendering and a separate frontend.

## 17.2 Concepts

### 17.2.1 Two architectures

```text
server rendering:   browser <- HTML            <- FastAPI + templates
single-page app:    browser <- JavaScript app  <- static host
                    browser <-> JSON           <-> FastAPI
```

| | Server rendering | Single-page app |
|---|---|---|
| Effort | Low | Two projects |
| Rich interaction | Limited | Strong |
| Good for | Admin tools, content, small products | Complex interfaces |

### 17.2.2 Jinja2 (slides 189 to 193)

| Syntax | Meaning |
|---|---|
| `{{ value }}` | Output, escaped |
| `{% for x in xs %}` `{% endfor %}` | Loop |
| `{% if %}` | Condition |
| `{% extends "base.html" %}`, `{% block %}` | Reuse a layout |
| `url_for('static', path='...')` | Build a URL |

```python
templates.TemplateResponse(request=request, name="notes.html", context={...})
```

> **Not run:** syntax illustration only.

`request` comes first as its own argument. The older form `TemplateResponse("page.html", {"request": request})` appears in many tutorials and in the course repository; it **fails** with the Starlette version tested.

### 17.2.3 The two classic attacks

**XSS:** attacker text is executed as script. Jinja escapes `{{ }}` in HTML templates; do not use `|safe` on user data, and in JavaScript use `textContent`, not `innerHTML`.

**CSRF:** another site makes the browser submit a request, and the cookie travels with it. Defences: `SameSite` cookies and a secret token in each form.

### 17.2.4 Forms

HTML forms send `application/x-www-form-urlencoded`; read them with `Form()`. After a successful POST, redirect with **303** so a refresh does not submit again.

## 17.3 Syntax and templates

*Newly created teaching example* · Executed and verified

```text title="templates/base.html"
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>{% block title %}Notes{% endblock %}</title></head>
<body>{% block content %}{% endblock %}</body>
</html>
```

> A template: it is rendered by app.py, whose real responses are shown above.

```text title="templates/notes.html"
{% extends "base.html" %}
{% block content %}
<h1>Notes of {{ user }}</h1>
<form method="post" action="/notes">
  <input type="hidden" name="csrf_token" value="{{ csrf_token }}">
  <label for="text">New note</label>
  <input id="text" name="text" required maxlength="200">
  <button>Add</button>
</form>
<ul>
{% for note in notes %}<li>{{ note }}</li>
{% else %}<li>No notes yet.</li>
{% endfor %}
</ul>
{% endblock %}
```

> A template: it is rendered by app.py, whose real responses are shown above.

## 17.4 Repository code walkthrough

*Original repository implementation* · `Project 5/TodoApp/routers/todos.py`

[See the course code: Project 5/TodoApp/routers/todos.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%205/TodoApp/routers/todos.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

| Finding | Effect | Fix |
|---|---|---|
| Old `TemplateResponse` signature | Login page returns 500 (confirmed) | `request=request, name=..., context=...` |
| Bare `except:` around the page | The same crash on protected pages looks like "log in" | Catch authentication errors only |
| Edit page loads a todo by id only | Another user's todo is shown (confirmed) | Filter by `owner_id` |
| Token cookie set by JavaScript in `base.js` | Any XSS can read it | Server sets `HttpOnly; Secure; SameSite` |
| `directory="TodoApp/templates"` | Depends on current folder | `Path(__file__)` |
| Two functions named `render_todo_page` | Confusing | Distinct names |

*Corrected repository implementation* · Reviewed but not executed

```python
todo = db.query(Todos).filter(Todos.id == todo_id,
                              Todos.owner_id == user.get('id')).first()
if todo is None:
    raise HTTPException(status_code=404, detail='Todo not found.')
return templates.TemplateResponse(
    request=request, name='edit-todo.html',
    context={'todo': todo, 'user': user})
```

> **Not run:** proposed fix for the repository; not applied to it.

If the JavaScript keeps calling the API with a header it cannot read an `HttpOnly` cookie. Either let the API authenticate from the cookie and add CSRF protection, or accept and reduce the XSS risk. This is a design change, not a one-line fix.

## 17.5 Practical implementation

*Production-oriented example* · Executed and verified

```python title="app.py"
"""Server-rendered page with a cookie session and CSRF protection."""
import secrets
from pathlib import Path
from typing import Annotated

from fastapi import Cookie, FastAPI, Form, HTTPException, Request
from fastapi.responses import RedirectResponse
from fastapi.templating import Jinja2Templates

templates = Jinja2Templates(directory=Path(__file__).parent / "templates")
app = FastAPI()
sessions: dict[str, dict] = {}

@app.post("/login")
def login(username: Annotated[str, Form(min_length=1, max_length=30)]):
    sid = secrets.token_urlsafe(32)          # demo: no password check (chapter 12)
    sessions[sid] = {"user": username, "csrf": secrets.token_urlsafe(32), "notes": []}
    response = RedirectResponse("/notes", status_code=303)
    response.set_cookie("sid", sid, httponly=True, secure=True, samesite="lax")
    return response

def session_of(sid: str | None) -> dict:
    if sid not in sessions:
        raise HTTPException(401, "Please log in")
    return sessions[sid]

@app.get("/notes")
def page(request: Request, sid: Annotated[str | None, Cookie()] = None):
    s = session_of(sid)
    return templates.TemplateResponse(
        request=request, name="notes.html",
        context={"user": s["user"], "notes": s["notes"], "csrf_token": s["csrf"]})

@app.post("/notes")
def add(text: Annotated[str, Form(min_length=1, max_length=200)],
        csrf_token: Annotated[str, Form()],
        sid: Annotated[str | None, Cookie()] = None):
    s = session_of(sid)
    if not secrets.compare_digest(csrf_token.encode(), s["csrf"].encode()):
        raise HTTPException(403, "Bad CSRF token")
    s["notes"].append(text)
    return RedirectResponse("/notes", status_code=303)      # post, redirect, get
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
GET /notes  ->  401
    {"detail":"Please log in"}
POST /login  ->  303
GET /notes  ->  200
    <!doctype html> \n <html lang="en"> \n <head><meta charset="utf-8"><title>Notes</title></head> \n <body> \n <h1>Notes of &lt;b&gt;asha&lt;/b&gt;</h1>  ...
POST /notes  ->  403
    {"detail":"Bad CSRF token"}
POST /notes  ->  200
    <!doctype html> \n <html lang="en"> \n <head><meta charset="utf-8"><title>Notes</title></head> \n <body> \n <h1>Notes of &lt;b&gt;asha&lt;/b&gt;</h1>  ...
```

```python title="test_chapter.py"
from fastapi.testclient import TestClient

import app as web

def test_pages():
    c = TestClient(web.app, base_url="https://testserver")
    assert c.get("/notes").status_code == 401
    r = c.post("/login", data={"username": "<b>asha</b>"}, follow_redirects=False)
    assert r.status_code == 303 and "HttpOnly" in r.headers["set-cookie"]
    page = c.get("/notes").text
    assert "&lt;b&gt;asha&lt;/b&gt;" in page and "<b>asha" not in page
    token = web.sessions[c.cookies["sid"]]["csrf"]
    assert c.post("/notes", data={"text": "x", "csrf_token": "no"}).status_code == 403
    done = c.post("/notes", data={"text": "<script>alert(1)</script>", "csrf_token": token})
    assert "&lt;script&gt;" in done.text and "<script>alert" not in done.text
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 1 passed in 0.47s)

```text
test_chapter.py::test_pages PASSED
```

The username `<b>asha</b>` and a script note appear as text, not markup. A wrong CSRF token gets 403.

The sessions are in memory and login has no password: both are teaching shortcuts. A real application stores sessions in Redis or a database, expires them, checks a password, and changes the session id at login.

The `Secure` cookie is sent only over HTTPS, which is why the test uses an `https` base URL. In local development over HTTP the browser may refuse it, depending on the browser.

## 17.6 Internal working

`TemplateResponse` loads and compiles the template once, renders it with your context plus `request`, and returns HTML. `StaticFiles` is a mounted sub-application: requests under `/static` never reach your routes or their dependencies, so **static files are public**.

## 17.7 Common mistakes and best practices

| Mistake | Better |
|---|---|
| `\|safe` on user input | Escape |
| State changes on GET | POST with CSRF token |
| Token in `localStorage` | `HttpOnly` cookie |
| Business logic in templates | Prepare data in Python |
| Secrets in static JavaScript | Keep on the server |

Add a `Content-Security-Policy` header as a second layer against XSS.

## 17.8 Tools and alternatives

| Tool | Use | Note |
|---|---|---|
| HTMX | Partial page updates without much JavaScript | Fits server rendering well |
| React, Vue, Svelte | Single-page apps | Learn one if you do frontend work |
| Next.js | Full React framework | A separate server |
| Bootstrap, Tailwind | Styling | The course repository uses Bootstrap |

None was run.

## 17.9 Real-world engineering

- Cache static files with versioned names.
- Keep the HTML accessible: labels, headings, keyboard use.
- With a separate frontend, configure CORS for its exact origin (chapter 13).
- **GenAI link:** render model output as text; if you render Markdown, sanitise the HTML.

## 17.10 Interview questions

**Interview question 17.I1 (Beginner).** What is a template engine?

*Answer:* It fills data into HTML.

**Interview question 17.I2 (Beginner).** What is cross-site scripting (XSS)?

*Answer:* Injected script running in users' browsers.

**Interview question 17.I3 (Intermediate).** What is cross-site request forgery (CSRF), and how do you defend against it?

*Answer:* Forged requests using ambient cookies; `SameSite` and tokens.

**Interview question 17.I4 (Intermediate).** Why should a successful form submission be answered with a redirect?

*Answer:* To avoid resubmission.

**Interview question 17.I5 (Advanced).** Should a browser application keep its token in a cookie or in localStorage?

*Answer:* `HttpOnly` cookie resists theft by script but needs CSRF protection.

**Interview question 17.I6 (Scenario).** After a framework upgrade, every HTML page returns a 500 error. What do you check first?

*Answer:* Check the `TemplateResponse` signature.

**Interview question 17.I7 (Confusing).** Does a CORS policy stop CSRF attacks?

*Answer:* No; a form post is sent anyway.

**Interview question 17.I8 (Repository).** In the course repository, why does a broken page redirect to the login page?

*Answer:* Bare `except`.

## 17.11 FAQs

**FAQ 17.F1.** Can one FastAPI application serve both HTML pages and JSON?

*Answer:* Yes, keep routers separate.

**FAQ 17.F2.** How do I stop page routes from appearing in /docs?

*Answer:* Set `include_in_schema=False` for page routes.

## 17.12 Practice exercises

**Practice question 17.P1 (Basic).** Show the number of notes on the notes page.

**Practice question 17.P2 (Basic).** Which status code should follow a successful form POST?

**Practice question 17.P3 (Debugging).** A cookie is not sent back when the site is opened over http://. Why?

**Practice question 17.P4 (Code correction).** What is wrong with element.innerHTML = note, and how do you correct it?

**Practice question 17.P5 (Implementation).** Add a delete button for notes that is protected against CSRF.

**Practice question 17.P6 (Realistic task).** Write the test that would have caught the data leak in the repository's edit page.

## 17.13 Solutions

**Solution to practice question 17.P1.** `{{ notes|length }}`

**Solution to practice question 17.P2.** 303.

**Solution to practice question 17.P3.** It is marked `Secure`.

**Solution to practice question 17.P4.** `element.textContent = note`

**Solution to practice question 17.P5.** A POST form with the hidden token and the note's index; verify both on the server.

**Solution to practice question 17.P6.** Log in as user B, request the edit page of user A's todo, expect 404.

These solutions were not run.

## 17.14 Chapter summary

- Keep the new `TemplateResponse` form.
- Escape output; protect state changes from CSRF.
- Set cookies from the server with safe flags.
- Static files are public.

## 17.15 Verification report

| Item | Status |
|---|---|
| Template app and tests | 1 test passed |
| Login page 500 and edit page leak | Executed in earlier analysis on a copy |
| Cookie readable by script | From code review of `base.js` |
| Corrected snippet, tools, solutions | Not run |

**Slides used:** 189 to 193. **Repository used:** Project 5.

## 17.16 References

- [FastAPI: templates](https://fastapi.tiangolo.com/advanced/templates/)
- [Jinja documentation](https://jinja.palletsprojects.com/)
- [OWASP CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
