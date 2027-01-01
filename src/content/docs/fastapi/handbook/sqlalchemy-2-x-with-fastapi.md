---
title: "SQLAlchemy 2.x with FastAPI"
description: "SQLAlchemy 2.x with FastAPI: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"SQLAlchemy 2.x with FastAPI | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"9. SQLAlchemy 2.x with FastAPI","order":10}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. Verified with Python 3.11.9, SQLAlchemy 2.1.10, FastAPI 0.168.4; async example on PostgreSQL 18.6 with asyncpg.

## 9.1 Learning objectives

- Explain engine, connection pool, session and unit of work.
- Declare typed models and relationships.
- Query, insert, update and delete in the 2.x style.
- Avoid the N+1 problem.
- Use sessions correctly in FastAPI, sync and async.

## 9.2 Concepts

### 9.2.1 What an ORM does

An **object-relational mapper** (slides 67 to 69) lets you work with Python objects while it writes the SQL. It removes repetitive code and passes values as parameters. It does not remove the need to know SQL (chapter 8): you must still know what is sent.

SQLAlchemy has two levels: **Core** (tables and SQL expressions) and the **ORM** (classes and sessions) on top.

### 9.2.2 The moving parts

| Object | Role | How many |
|---|---|---|
| `Engine` | Knows the database URL and owns the pool | One per process |
| Connection pool | Reuses open connections | Inside the engine |
| `Session` | A workspace of objects and one transaction at a time | One per request or task |
| Model | A class mapped to a table | One per table |

```text
request -> Session -> (borrows) connection from pool -> database
                 commit or rollback -> connection returned
```

A session is **not** thread-safe and must not be shared between concurrent tasks.

### 9.2.3 Unit of work

The session tracks the objects you add, change and delete. On **flush** it sends the SQL; on **commit** it flushes and ends the transaction. In 2.1, autoflush happens before every statement the session executes. After commit, objects are **expired** by default, so the next attribute access reloads them.

| Call | Effect |
|---|---|
| `add` | Track a new object |
| `flush` | Send SQL, keep the transaction open (ids become available) |
| `commit` | Make permanent |
| `rollback` | Undo; required after a failed statement |
| `refresh` | Reload from the database |

### 9.2.4 Typed models

`Mapped[int]` with `mapped_column()` declares both the column and the Python type. `Mapped[str]` means `NOT NULL`; `Mapped[str | None]` means nullable. A `relationship` describes navigation between objects; the **foreign key column** is what the database enforces.

### 9.2.5 Changes in SQLAlchemy 2.1

| Change | What to do |
|---|---|
| `postgresql://` now means the **psycopg** (3) driver | Install `psycopg[binary]`, or write `postgresql+psycopg2://` |
| `greenlet` is no longer installed by default | Async users install `sqlalchemy[asyncio]` |
| Python 3.11 or later | Upgrade |

The first was confirmed here: `create_engine("postgresql://...")` reports the driver `psycopg`. The course's `requirements.txt` pins none of this, so a fresh install could change driver behaviour.

## 9.3 Syntax and basic examples

*Newly created teaching example* · Executed and verified

```python title="models.py"
from datetime import datetime

from sqlalchemy import CheckConstraint, ForeignKey, String, func
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship

class Base(DeclarativeBase):
    pass

class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(String(45), unique=True)
    todos: Mapped[list["Todo"]] = relationship(
        back_populates="owner", cascade="all, delete-orphan", passive_deletes=True)

class Todo(Base):
    __tablename__ = "todos"
    __table_args__ = (CheckConstraint("priority BETWEEN 1 AND 5", name="ck_priority"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    owner_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), index=True)
    title: Mapped[str] = mapped_column(String(200))
    description: Mapped[str | None]                 # nullable: the type says so
    priority: Mapped[int] = mapped_column(default=3)
    complete: Mapped[bool] = mapped_column(default=False)
    created_at: Mapped[datetime] = mapped_column(server_default=func.now())
    owner: Mapped[User] = relationship(back_populates="todos")
```

> No output of its own: this file is used by other files in this chapter and is exercised by their tests.

```python title="level1_basics.py"
"""Insert, query, update, delete with SQLAlchemy 2.x."""
from sqlalchemy import create_engine, func, select
from sqlalchemy.orm import Session

from models import Base, Todo, User

engine = create_engine("sqlite://", echo=False)
Base.metadata.create_all(engine)

with Session(engine) as db:
    asha = User(username="asha")
    asha.todos = [Todo(title="Buy eggs", priority=4), Todo(title="Feed dog", priority=5)]
    db.add(asha)                       # todos are added through the relationship
    db.commit()

    query = select(Todo).where(Todo.priority >= 4).order_by(Todo.priority.desc())
    print([t.title for t in db.scalars(query)])

    todo = db.get(Todo, 1)             # by primary key
    todo.complete = True               # tracked; no explicit "update"
    db.commit()

    print(db.scalar(select(func.count()).select_from(Todo).where(Todo.complete)))

    db.delete(todo)
    db.commit()
    print(db.get(Todo, 1))
```

### Real output (run on 24 December 2026)

```text
['Feed dog', 'Buy eggs']
1
None
```

Output:

```text
['Feed dog', 'Buy eggs']
1
None
```

| Query form | Returns |
|---|---|
| `db.get(Model, pk)` | One object or `None` |
| `db.scalars(select(...))` | Objects |
| `db.scalar(select(...))` | First value or `None` |
| `db.execute(select(a, b))` | Rows of several columns |

The older `db.query(Model).filter(...)` style still works and is what the course repository uses. New code should use `select()`.

## 9.4 Repository code walkthrough

*Original repository implementation* · `Project 4/TodoApp/database.py`

[See the course code: Project 3/TodoApp/database.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%203/TodoApp/database.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

*Original repository implementation* · `Project 4/TodoApp/models.py`

[See the course code: Project 4/TodoApp/models.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%204/TodoApp/models.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

| Observation | Effect | Better |
|---|---|---|
| URL written in code | Cannot differ by environment | Settings (chapter 7) |
| `autocommit=False` | Legacy argument with no effect worth keeping | Remove |
| `declarative_base` from `sqlalchemy.ext.declarative` | Old import location | `class Base(DeclarativeBase)` |
| `Column(...)` without `nullable=False` | Most columns allow `NULL` | `Mapped` types |
| `ForeignKey` without index or `ondelete` | Slow lookups; orphan handling undefined | As in `models.py` above |
| No `relationship` | Fine, but you join by hand | Add when you navigate |
| SQLite foreign keys not enabled | A todo may point to a missing user | `PRAGMA foreign_keys=ON` |

In `todos.py` the routes use `.filter(Todos.id == todo_id).filter(Todos.owner_id == user.get('id'))`. **This is correct and important**: ownership is part of the query, so another user's todo looks absent.

**Slide note.** Slides 67 to 69 introduce the ORM; slide 176 filters on a column called `owner`, while the model's column is `owner_id`.

## 9.5 Practical implementation

### 9.5.1 Level 2: relationship loading

By default a relationship is loaded **lazily**: on first access. Looping over 10 users then costs 1 query for the users plus 10 for their todos. This is the **N+1 problem**.

*Newly created teaching example* · Executed and verified

```python title="level2_loading.py"
"""Count the SQL statements: the N+1 problem and two fixes."""
from sqlalchemy import create_engine, event, select
from sqlalchemy.orm import Session, joinedload, raiseload, selectinload

from models import Base, Todo, User

engine = create_engine("sqlite://")
Base.metadata.create_all(engine)
with Session(engine) as db:
    db.add_all(User(username=f"u{n}", todos=[Todo(title=f"task {n}")]) for n in range(10))
    db.commit()

statements: list[str] = []
event.listen(engine, "before_cursor_execute",
             lambda conn, cur, sql, *a: statements.append(sql))

def count(label, query, unique=False):
    statements.clear()
    with Session(engine) as db:
        rows = db.scalars(query)
        for user in (rows.unique() if unique else rows):
            len(user.todos)
    print(f"{label:14} {len(statements)} statements")
    return len(statements)

if __name__ == "__main__":
    count("lazy (N+1)", select(User))
    count("selectinload", select(User).options(selectinload(User.todos)))
    count("joinedload", select(User).options(joinedload(User.todos)), unique=True)
    try:
        count("raiseload", select(User).options(raiseload("*")))
    except Exception as error:
        print("raiseload ->", type(error).__name__)
```

### Real output (run on 24 December 2026)

```text
lazy (N+1)     11 statements
selectinload   2 statements
joinedload     1 statements
raiseload -> InvalidRequestError
```

```text
lazy (N+1)     11 statements
selectinload   2 statements
joinedload     1 statements
raiseload -> InvalidRequestError
```

| Strategy | SQL | Use for |
|---|---|---|
| `selectinload` | Second query with `IN (...)` | Collections |
| `joinedload` | One query with a join; call `.unique()` for collections | Many-to-one |
| `raiseload` | Raises on lazy access | Catching mistakes in tests |

### 9.5.2 Level 3: a Todo API

*Production-oriented example* · Executed and verified

```python title="level3_api.py"
"""Todo API: session per request, owner filtering, pagination."""
from typing import Annotated

from fastapi import Depends, FastAPI, Header, HTTPException, Query, Request
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import create_engine, event, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session, sessionmaker

from models import Base, Todo, User

def build_engine(url: str):
    sqlite = url.startswith("sqlite")
    engine = create_engine(url, pool_pre_ping=True,
                           connect_args={"check_same_thread": False} if sqlite else {})
    if sqlite:                                   # SQLite ignores FKs by default
        event.listen(engine, "connect",
                     lambda conn, record: conn.execute("PRAGMA foreign_keys=ON"))
    return engine

class TodoIn(BaseModel):
    model_config = ConfigDict(extra="forbid")

    title: str = Field(min_length=3, max_length=200)
    description: str | None = Field(default=None, max_length=200)
    priority: int = Field(default=3, ge=1, le=5)

class TodoOut(TodoIn):
    model_config = ConfigDict(from_attributes=True)

    id: int
    complete: bool

def create_app(url: str) -> FastAPI:
    engine = build_engine(url)
    Base.metadata.create_all(engine)             # teaching only: chapter 11
    factory = sessionmaker(engine)
    app = FastAPI()
    app.state.engine = engine

    def get_db():
        with factory() as db:                    # closes (and rolls back) on exit
            yield db

    DB = Annotated[Session, Depends(get_db, scope="function")]

    def user_id(x_user_id: Annotated[int, Header()]) -> int:
        return x_user_id                         # NOT authentication (chapter 12)

    Owner = Annotated[int, Depends(user_id)]

    def own_todo(todo_id: int, owner: Owner, db: DB) -> Todo:
        todo = db.scalar(select(Todo).where(Todo.id == todo_id, Todo.owner_id == owner))
        if todo is None:
            raise HTTPException(404, "Todo not found")
        return todo

    @app.post("/users/{username}", status_code=201)
    def add_user(username: str, db: DB):
        user = User(username=username)
        db.add(user)
        try:
            db.commit()
        except IntegrityError:
            db.rollback()
            raise HTTPException(409, "Username taken")
        return {"id": user.id}

    @app.post("/todos", status_code=201, response_model=TodoOut)
    def create(data: TodoIn, owner: Owner, db: DB):
        todo = Todo(owner_id=owner, **data.model_dump())
        db.add(todo)
        try:
            db.commit()
        except IntegrityError:
            db.rollback()
            raise HTTPException(409, "Unknown user")
        return todo

    @app.get("/todos", response_model=list[TodoOut])
    def list_todos(owner: Owner, db: DB, after: int = 0,
                   limit: Annotated[int, Query(ge=1, le=100)] = 20):
        query = (select(Todo).where(Todo.owner_id == owner, Todo.id > after)
                 .order_by(Todo.id).limit(limit))
        return db.scalars(query).all()

    @app.put("/todos/{todo_id}/complete", response_model=TodoOut)
    def complete(todo: Annotated[Todo, Depends(own_todo)], db: DB):
        todo.complete = True
        db.commit()
        db.refresh(todo)
        return todo

    return app
```

> No output of its own: this file is used by other files in this chapter and is exercised by their tests.

| Decision | Reason |
|---|---|
| Engine per application, session per request | Pooling and isolation |
| `scope="function"` | Session closes before the response is sent |
| Owner in the `WHERE` clause | Object-level authorisation |
| Catch `IntegrityError`, roll back | Constraints decide; races are safe |
| Keyset pagination with a bounded limit | Predictable cost |

The `X-User-Id` header is a stand-in so ownership can be shown; any client can forge it. Chapter 12 replaces it.

### Tests

```python title="test_chapter.py"
import pytest
from fastapi.testclient import TestClient

from level2_loading import count
from level3_api import create_app
from models import User
from sqlalchemy import select
from sqlalchemy.orm import selectinload

def test_loading():
    assert count("lazy", select(User)) == 11
    assert count("selectin", select(User).options(selectinload(User.todos))) == 2

@pytest.fixture
def client(tmp_path):
    app = create_app(f"sqlite:///{tmp_path / 't.db'}")
    with TestClient(app) as c:
        yield c
    app.state.engine.dispose()

def test_todo_flow_and_isolation(client):
    a = {"X-User-Id": str(client.post("/users/asha").json()["id"])}
    b = {"X-User-Id": str(client.post("/users/ben").json()["id"])}
    assert client.post("/users/asha").status_code == 409
    todo = client.post("/todos", json={"title": "Buy eggs"}, headers=a)
    assert todo.status_code == 201
    assert client.put("/todos/1/complete", headers=b).status_code == 404
    assert client.put("/todos/1/complete", headers=a).json()["complete"] is True
    assert client.get("/todos", headers=b).json() == []
    assert client.post("/todos", json={"title": "xyz"},
                       headers={"X-User-Id": "99"}).status_code == 409
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 2 passed in 0.68s)

```text
test_chapter.py::test_loading PASSED
test_chapter.py::test_todo_flow_and_isolation PASSED
```

### 9.5.3 Async SQLAlchemy

*Newly created teaching example* · Executed and verified on PostgreSQL

```python title="async_demo.py"
"""Async SQLAlchemy against PostgreSQL (asyncpg)."""
import asyncio
import sys

from sqlalchemy import select
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine
from sqlalchemy.orm import selectinload

from models import Base, Todo, User

async def main(url: str):
    engine = create_async_engine(url)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)
    factory = async_sessionmaker(engine, expire_on_commit=False)

    async with factory() as db:
        db.add(User(username="asha", todos=[Todo(title="Buy eggs")]))
        await db.commit()

    async with factory() as db:                       # lazy load: fails
        user = (await db.scalars(select(User))).one()
        try:
            len(user.todos)
        except Exception as error:
            print("lazy load ->", type(error).__name__)

    async with factory() as db:                       # load explicitly: works
        query = select(User).options(selectinload(User.todos))
        user = (await db.scalars(query)).one()
        print("selectinload ->", [t.title for t in user.todos])

    await engine.dispose()

asyncio.run(main(sys.argv[1]))
```

### Real output (run on 24 December 2026)

```text
lazy load -> MissingGreenlet
selectinload -> ['Buy eggs']
```

```text
lazy load -> MissingGreenlet
selectinload -> ['Buy eggs']
```

Under asyncio a lazy load cannot happen silently, so it fails. Load what you need explicitly, set `expire_on_commit=False`, and use one `AsyncSession` per task, never one shared across `asyncio.gather`.

**Sync or async?** Sync sessions in `def` routes are simple and perform well for most services. Choose async when the service already waits on many slow things at once, and then use an async driver everywhere. Never call a sync session inside `async def` (chapter 2).

## 9.6 Internal working

The session keeps an **identity map**: one object per primary key, so two queries for todo 1 return the same object. A flush orders statements by dependency (parents before children). The pool defaults for server databases are 5 connections plus 10 overflow; a request waits, then fails, when all are busy.

Size pools against the server: PostgreSQL typically allows 100 connections, so 4 workers with `pool_size=10, max_overflow=10` can already ask for 80.

## 9.7 Common mistakes and best practices

| Mistake | Problem | Better |
|---|---|---|
| Global session | Corrupt, shared state | One per request |
| New engine per request | No pooling | One engine |
| Forgetting rollback after an error | Session unusable | `rollback()` or `with` |
| Lazy loading in loops | N+1 | `selectinload` |
| Returning ORM objects without a response model | Leaks | Response model |
| Loading all rows to count | Memory | `func.count` |
| Committing in a repository helper | Half-done operations | Commit in the service |

## 9.8 Tools and alternatives

| Tool | What it is | Install | Note |
|---|---|---|---|
| SQLModel | Pydantic and SQLAlchemy in one model | `pip install sqlmodel` | Used by the FastAPI tutorial; separate schemas are still often needed |
| Tortoise ORM | Async-first ORM | `pip install tortoise-orm` | Smaller ecosystem |
| Django ORM | Part of Django | with Django | Use if you use Django |
| SQL with psycopg | No ORM | `pip install "psycopg[binary]"` | Full control, more code |

The alternatives were not run.

## 9.9 Real-world engineering

- **Monitoring:** log slow statements; `echo=True` only while debugging.
- **Failures:** `pool_pre_ping=True` discards dead connections after a database restart.
- **Timeouts:** set statement and pool timeouts so one slow query cannot exhaust the service.
- **Bulk work:** use bulk inserts rather than adding objects one by one.
- **Testing:** run integration tests on the production DBMS.
- **GenAI link:** save the user message, **commit**, then call the model. Do not hold a transaction or connection during a 30 second model call.

## 9.10 Interview questions

### Beginner

**Interview question 9.I1.** What is a SQLAlchemy session?

*Answer:* A unit-of-work object holding tracked objects and a transaction.

**Interview question 9.I2.** What is the difference between the engine and a session?

*Answer:* Engine: connections, one per process. Session: one per request.

**Interview question 9.I3.** What does session.commit() do?

*Answer:* Flushes and ends the transaction.

### Intermediate

**Interview question 9.I4.** What is the N+1 query problem?

*Answer:* One query for parents, one per parent for children. *Output:* 11 versus 2.

**Interview question 9.I5.** What is the difference between flush and commit?

*Answer:* Flush sends SQL but can still be rolled back.

**Interview question 9.I6.** What is the difference between joinedload and selectinload?

*Answer:* Join for single objects; a second `IN` query for collections.

**Interview question 9.I7.** Why is expire_on_commit=False commonly used with async sessions?

*Answer:* Reloading an expired attribute would need implicit I/O.

### Advanced and scenario

**Interview question 9.I8.** The connection pool is exhausted. What are the likely causes?

*Answer:* Sessions not closed, long transactions, external calls while holding a connection, or too many concurrent requests.

**Interview question 9.I9.** Two requests try to create the same username at the same moment. What happens, and how do you handle it?

*Answer:* The unique constraint rejects one; catch `IntegrityError`.

**Interview question 9.I10.** Is it safe to use one session from two concurrent tasks?

*Answer:* No.

### Confusing and repository

**Interview question 9.I11.** What is the difference between a relationship and a ForeignKey in SQLAlchemy?

*Answer:* Python navigation versus a database rule.

**Interview question 9.I12.** In the course repository, why are todos filtered by both the todo id and the owner id?

*Answer:* So users cannot touch others' rows.

**Interview question 9.I13.** In the course repository, why can the SQLite database hold a todo that belongs to a non-existent user 99?

*Answer:* Foreign keys are off.

## 9.11 FAQs

**FAQ 9.F1.** Do I have to call session.add to save a change to an object I loaded?

*Answer:* No, loaded objects are tracked.

**FAQ 9.F2.** Why do I get a DetachedInstanceError?

*Answer:* Access to an unloaded attribute after the session closed.

**FAQ 9.F3.** Does create_all update existing tables?

*Answer:* No, it only creates missing ones.

## 9.12 Practice exercises

**Practice question 9.P1 (Basic).** Write a SQLAlchemy query that selects the incomplete todos ordered by priority.

**Practice question 9.P2 (Basic).** What does the type annotation Mapped[str | None] on a model attribute mean?

**Practice question 9.P3 (Debugging).** After an IntegrityError, every later statement on the same session fails. Why?

**Practice question 9.P4 (Code correction).** Rewrite db.query(Todos).filter(Todos.id == 1).first() in the SQLAlchemy 2.x style.

**Practice question 9.P5 (Implementation).** Write a single query that counts the todos of each user.

**Practice question 9.P6 (Realistic task).** Add an endpoint DELETE /todos/{id} that only lets users delete their own todos.

## 9.13 Solutions

**Solution to practice question 9.P1.** `select(Todo).where(Todo.complete.is_(False)).order_by(Todo.priority.desc())`

**Solution to practice question 9.P2.** A nullable column.

**Solution to practice question 9.P3.** The transaction is failed until `rollback()`.

**Solution to practice question 9.P4.** `db.scalar(select(Todos).where(Todos.id == 1))`

**Solution to practice question 9.P5.** `select(User.username, func.count(Todo.id)).outerjoin(Todo).group_by(User.id)`

**Solution to practice question 9.P6.** Depend on `own_todo`, call `db.delete(todo)`, `db.commit()`, return 204.

These solutions were reviewed, not run.

## 9.14 Chapter summary

- Engine once, session per request.
- Typed models state nullability; relationships navigate; constraints enforce.
- Watch the SQL; load relationships deliberately.
- Commit at the business boundary.

**Syntax to remember:** `create_engine`, `Session`, `Mapped`, `mapped_column`, `relationship`, `select`, `scalars`, `selectinload`, `AsyncSession`.

## 9.15 Verification report

| Item | Status |
|---|---|
| Levels 1 to 3 | Executed; 2 tests passed on SQLite |
| Async example | Executed on PostgreSQL 18.6 |
| Default driver in section 9.2.1 | Executed |
| Level 3 on PostgreSQL, alternatives, solutions | Not run |
| Pool defaults | From SQLAlchemy documentation knowledge, not measured |

**Slides used:** 67 to 69, 165 to 177. **Repository used:** Project 4 `database.py`, `models.py`, `routers/todos.py`.

## 9.16 References

- [SQLAlchemy 2.1 migration guide](https://docs.sqlalchemy.org/en/21/changelog/migration_21.html)
- [SQLAlchemy asyncio](https://docs.sqlalchemy.org/en/21/orm/extensions/asyncio.html)
- [FastAPI: SQL databases](https://fastapi.tiangolo.com/tutorial/sql-databases/)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
