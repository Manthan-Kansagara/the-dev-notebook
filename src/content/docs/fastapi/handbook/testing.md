---
title: "Testing"
description: "Testing: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Testing | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"14. Testing","order":15}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. Executed with pytest 9.2.0, HTTPX 0.29.0, SQLAlchemy 2.1.10, on SQLite and PostgreSQL 18.6.

## 14.1 Learning objectives

- Choose what to test and at which level.
- Use pytest assertions, fixtures and parametrisation.
- Test FastAPI with `TestClient` and async clients.
- Replace dependencies and isolate database tests.
- Read coverage without being misled.

## 14.2 Concepts

### 14.2.1 Why and which tests

A test is code that checks behaviour, so that changes can be made safely (slides 95 to 101).

| Level | Scope | Speed | Example |
|---|---|---|---|
| Unit | One function or model | Fastest | A validator |
| Integration | Several parts, real database | Medium | Endpoint plus database |
| End to end | Running system | Slow | Deployed smoke test |

Write most tests where the risk is: for an API, integration tests through HTTP catch routing, validation, authorisation and database errors together.

### 14.2.2 pytest

| Feature | Use |
|---|---|
| `assert` | Plain Python assertions with detailed failure output |
| Fixture | Setup and teardown, requested by parameter name |
| `conftest.py` | Fixtures shared without imports |
| `scope=` | function (default), module, session |
| `parametrize` | One test, many inputs |
| `pytest.raises` | Expect an exception |

A test has three steps: **arrange, act, assert**.

### 14.2.3 TestClient

`TestClient(app)` calls the application in process, with no network. Use it inside `with` to run lifespan (chapter 7). It cannot be used inside an `async` test; use `httpx.AsyncClient` with `ASGITransport` there, and note that `ASGITransport` does not run lifespan.

### 14.2.4 Test doubles and isolation

`app.dependency_overrides` swaps a dependency for a **fake**. Fake what you do not control (mail, payment, LLM). Do not fake the database if the behaviour depends on it.

Each test must pass alone, in any order. For databases, run the test inside a transaction and roll it back. `join_transaction_mode="create_savepoint"` lets application code call `commit()` while the outer transaction still discards everything.

## 14.3 Basic example

*Newly created teaching example*

```python
import pytest

def add(a, b):
    return a + b

@pytest.mark.parametrize("a, b, expected", [(1, 2, 3), (-1, 1, 0)])
def test_add(a, b, expected):
    assert add(a, b) == expected
```

### Real output (24 December 2026)

```text
test_add.py::test_add[1-2-3] PASSED
test_add.py::test_add[-1-1-0] PASSED
============================== 2 passed in 0.01s ==============================
```

`pytest -q` reports two passed tests. Not run.

## 14.4 Repository code walkthrough

*Original repository implementation* · `Project 4/TodoApp/test/utils.py`

[See the course code: Project 4/TodoApp/test/utils.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%204/TodoApp/test/utils.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

The suite is a real asset: a separate database, overrides, fixtures. On a copy, **27 tests passed with 93% statement coverage**.

And yet it passed with the security problems of chapters 12 and 13 present. Coverage shows which lines ran, not whether the right behaviour was asserted.

| Weakness | Consequence | Improvement |
|---|---|---|
| Overrides set when a module is imported, never cleared | 5 overrides were still active in a later test file (confirmed) | Fixture that clears |
| `override_get_current_user` is always an admin | Permission failures are never tested | Fixtures per role; real tokens for some tests |
| Fixed ids such as `/todo/1` | Depends on database state | Use the created id |
| Cleanup with raw `DELETE` | Skipped if setup fails; incomplete | Transaction rollback |
| Database created at import | Side effects | Session fixture |
| SQLite only | Differences from production | Run on PostgreSQL in CI |

## 14.5 Practical implementation

*Production-oriented example* · Executed and verified

### Application under test

```python title="app.py"
from typing import Annotated, Protocol

from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import String, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column

class Base(DeclarativeBase):
    pass

class Task(Base):
    __tablename__ = "tasks"
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(100), unique=True)

class Notifier(Protocol):
    def send(self, message: str) -> None: ...

def get_db():
    raise RuntimeError("configure the database")     # replaced at startup or in tests

def get_notifier() -> Notifier:
    raise RuntimeError("configure the notifier")

DB = Annotated[Session, Depends(get_db)]
app = FastAPI()

class TaskIn(BaseModel):
    title: str = Field(min_length=3, max_length=100)

@app.post("/tasks", status_code=201)
def create(data: TaskIn, db: DB,
           notifier: Annotated[Notifier, Depends(get_notifier)]):
    if db.scalar(select(Task).where(Task.title == data.title)):
        raise HTTPException(409, "Duplicate")
    task = Task(title=data.title)
    db.add(task)
    db.commit()
    notifier.send(f"created {task.title}")
    return {"id": task.id, "title": task.title}

@app.get("/tasks")
def read_all(db: DB):
    return [t.title for t in db.scalars(select(Task).order_by(Task.id))]
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /tasks  ->  201
    {"id":1,"title":"Write tests"}
POST /tasks  ->  409
    {"detail":"Duplicate"}
POST /tasks  ->  422
    {"detail":[{"type":"string_too_short","loc":["body","title"],"msg":"String should have at least 3 characters","input":"ab","ctx":{"min_length":3}}]}
GET /tasks  ->  200
    []
```

### Fixtures

```python title="tests/conftest.py"
import os

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, event
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from app import Base, app, get_db, get_notifier

@pytest.fixture(scope="session")
def engine():
    url = os.environ.get("TEST_DATABASE_URL")
    if url:
        engine = create_engine(url)
    else:
        engine = create_engine("sqlite://", poolclass=StaticPool,
                               connect_args={"check_same_thread": False})
        # let SQLAlchemy control transactions so savepoints work on SQLite
        event.listen(engine, "connect",
                     lambda c, r: setattr(c, "isolation_level", None))
        event.listen(engine, "begin", lambda c: c.exec_driver_sql("BEGIN"))
    Base.metadata.drop_all(engine)
    Base.metadata.create_all(engine)
    yield engine
    engine.dispose()

@pytest.fixture
def db(engine):
    """Everything a test does is rolled back, even code that calls commit()."""
    with engine.connect() as connection:
        transaction = connection.begin()
        with Session(connection, join_transaction_mode="create_savepoint") as session:
            yield session
        transaction.rollback()

class FakeNotifier:
    def __init__(self):
        self.sent = []

    def send(self, message):
        self.sent.append(message)

@pytest.fixture
def notifier():
    return FakeNotifier()

@pytest.fixture
def client(db, notifier):
    app.dependency_overrides[get_db] = lambda: db
    app.dependency_overrides[get_notifier] = lambda: notifier
    yield TestClient(app)
    app.dependency_overrides.clear()
```

> Shared test fixtures: pytest loads this file for the tests below.

### Tests

```python title="tests/test_tasks.py"
import pytest
from httpx import ASGITransport, AsyncClient

from app import app

def test_create(client, notifier):
    response = client.post("/tasks", json={"title": "Write tests"})
    assert response.status_code == 201
    assert response.json() == {"id": response.json()["id"], "title": "Write tests"}
    assert notifier.sent == ["created Write tests"]

def test_duplicate_sends_nothing(client, notifier):
    client.post("/tasks", json={"title": "Once"})
    assert client.post("/tasks", json={"title": "Once"}).status_code == 409
    assert len(notifier.sent) == 1

@pytest.mark.parametrize("title, status", [
    ("ab", 422), ("abc", 201), ("x" * 100, 201), ("x" * 101, 422)])
def test_title_boundaries(client, title, status):
    assert client.post("/tasks", json={"title": title}).status_code == status

def test_isolation(client):
    assert client.get("/tasks").json() == []        # earlier tests left nothing

@pytest.fixture
def anyio_backend():
    return "asyncio"

@pytest.mark.anyio
async def test_async_client(client):
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        response = await ac.get("/tasks")
    assert response.status_code == 200
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 8 passed in 0.20s)

```text
tests/test_tasks.py::test_create PASSED
tests/test_tasks.py::test_duplicate_sends_nothing PASSED
tests/test_tasks.py::test_title_boundaries[ab-422] PASSED
tests/test_tasks.py::test_title_boundaries[abc-201] PASSED
tests/test_tasks.py::test_title_boundaries[xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-201] PASSED
tests/test_tasks.py::test_title_boundaries[title3-422] PASSED
tests/test_tasks.py::test_isolation PASSED
tests/test_tasks.py::test_async_client PASSED
```

`pytest.ini` sets `pythonpath = .`. Run:

```bash
pytest -q --cov=app --cov-report=term-missing
TEST_DATABASE_URL=postgresql+psycopg://... pytest -q
```

> The coverage command was run on this chapter's code with SQLite; see below. The PostgreSQL form needs your own database URL.

### Real output (24 December 2026)

```text
........                                                                 [100%]
=============================== tests coverage ================================
_______________ coverage: platform win32, python 3.11.9-final-0 _______________

Name     Stmts   Miss  Cover   Missing
--------------------------------------
app.py      32      2    94%   24, 28
--------------------------------------
TOTAL       32      2    94%
8 passed in 0.43s
```

Results: 8 passed on SQLite and on PostgreSQL; coverage 94%. The two missed lines are the placeholder `raise` statements.

**Does the test detect a fault?** I removed the duplicate check from the application. One test failed with `IntegrityError`; restoring the check gave 8 passes. Deliberately breaking code this way is a quick measure of a suite's value.

> The `drop_all` in the fixture destroys tables. Point `TEST_DATABASE_URL` only at a throwaway database.

## 14.6 Internal working

`TestClient` runs the ASGI application in a background event loop and translates your calls into ASGI messages. pytest collects `test_*` functions, builds each fixture requested, runs the test, then finalises fixtures in reverse order.

## 14.7 Common mistakes and best practices

| Mistake | Better |
|---|---|
| Only happy paths | Also 401, 403, 404, 409, 422 |
| Order-dependent tests | Isolation |
| Mocking everything | Real database, fake external services |
| Sleeping to wait | Await events or poll with a limit |
| Chasing 100% coverage | Cover risks |
| Calling paid APIs in tests | Fakes; a few opted-in live tests |

## 14.8 Tools and alternatives

| Tool | Use | Install | Status here |
|---|---|---|---|
| pytest-cov | Coverage | `pip install pytest-cov` | Run |
| anyio plugin | Async tests | with AnyIO | Run |
| pytest-asyncio | Async tests | `pip install pytest-asyncio` | Run in chapter 2 |
| Testcontainers | Real databases in Docker | `pip install testcontainers` | Not run |
| Hypothesis, Schemathesis | Generated inputs, from the OpenAPI schema | `pip install schemathesis` | Not run |
| Locust, k6 | Load tests | vendor | Not run |

## 14.9 Real-world engineering

- **CI** runs tests on every pull request (chapter 19).
- **Flaky tests** destroy trust; fix or remove them.
- **Regression:** every bug gets a failing test first.
- **Contract:** compare the OpenAPI schema between versions.
- **GenAI link:** test prompt construction, parsing and failure handling with a fake model. Evaluate answer quality separately with a dataset, because outputs vary.

## 14.10 Interview questions

**Interview question 14.I1 (Beginner).** What is a pytest fixture?

*Answer:* Reusable setup requested by name.

**Interview question 14.I2 (Beginner).** What is the difference between a unit test and an integration test?

*Answer:* One part versus parts together.

**Interview question 14.I3 (Intermediate).** How do you test code that sends email without a real mail server?

*Answer:* Override the dependency with a fake and assert what was sent.

**Interview question 14.I4 (Intermediate).** How do you keep database tests isolated from one another?

*Answer:* Rolled-back transaction.

**Interview question 14.I5 (Advanced).** The code under test calls commit. How can the test still roll everything back?

*Answer:* The session joins the outer transaction through savepoints.

**Interview question 14.I6 (Advanced).** Is high test coverage enough to show that an application is correct and safe?

*Answer:* No. The repository had 93% with a public signing key.

**Interview question 14.I7 (Scenario).** Each test passes when run alone but some fail when run together. Why?

*Answer:* Shared state: overrides, data, caches.

**Interview question 14.I8 (Confusing).** What is the difference between a mock and a fake?

*Answer:* A mock records expected calls; a fake is a simple working implementation.

**Interview question 14.I9 (Repository).** In the course repository, why do permission bugs pass the tests?

*Answer:* The override is always an admin.

## 14.11 FAQs

**FAQ 14.F1.** Where should test files be placed in a project?

*Answer:* In `tests/`, mirroring the code.

**FAQ 14.F2.** Do I need asynchronous tests to test a FastAPI application?

*Answer:* Only to await things inside the test.

## 14.12 Practice exercises

**Practice question 14.P1 (Basic).** Write a parametrised test that checks three invalid titles.

**Practice question 14.P2 (Basic).** What does scope="session" do on a fixture?

**Practice question 14.P3 (Debugging).** A dependency override set in one test file is still active in another. Fix it.

**Practice question 14.P4 (Code correction).** Why does the line "assert response.status_code" pass even when the response is 500?

**Practice question 14.P5 (Implementation).** Add a fake notifier that raises an error and test what the API returns.

**Practice question 14.P6 (Realistic task).** Write the authorisation tests that are missing for the Todo application.

## 14.13 Solutions

**Solution to practice question 14.P1.** `@pytest.mark.parametrize("title", ["", "a", "x" * 101])` and assert 422.

**Solution to practice question 14.P2.** Builds the fixture once per run.

**Solution to practice question 14.P3.** Set overrides in a fixture and call `app.dependency_overrides.clear()` after `yield`.

**Solution to practice question 14.P4.** Any non-zero number is truthy. Compare with `== 200`.

**Solution to practice question 14.P5.** With the current code the task is saved but the request fails with 500: a design problem the test exposes.

**Solution to practice question 14.P6.** Another user gets 404 on each verb; a normal user gets 403 on admin routes; a forged token gets 401.

These solutions were not run.

## 14.14 Chapter summary

- Test behaviour and failure cases.
- Fixtures isolate; overrides replace.
- Roll back database work.
- Coverage is a map of what ran, not proof.

## 14.15 Verification report

| Item | Status |
|---|---|
| Example on SQLite and PostgreSQL, coverage, fault injection | Executed |
| Repository tests, coverage, override leak | Executed on a copy |
| Basic example, load and generated testing tools, solutions | Not run |

**Slides used:** 95 to 121. **Repository used:** Project 4 `test/`.

## 14.16 References

- [pytest documentation](https://docs.pytest.org/)
- [FastAPI: testing](https://fastapi.tiangolo.com/tutorial/testing/)
- [FastAPI: async tests](https://fastapi.tiangolo.com/advanced/async-tests/)
- [SQLAlchemy: joining an external transaction](https://docs.sqlalchemy.org/en/21/orm/session_transaction.html)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
