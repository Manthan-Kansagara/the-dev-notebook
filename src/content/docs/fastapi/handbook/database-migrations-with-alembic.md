---
title: "Database Migrations with Alembic"
description: "Database Migrations with Alembic: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Database Migrations with Alembic | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"11. Database Migrations with Alembic","order":12}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. Executed with Alembic 1.20.1, SQLAlchemy 2.1.10 and PostgreSQL 18.6.

## 11.1 Learning objectives

- Explain why `create_all` is not enough.
- Set up Alembic and create, review, apply and reverse migrations.
- Know what autogenerate cannot detect.
- Change a table that already has data, and deploy safely.

## 11.2 Concepts

### 11.2.1 The problem

`Base.metadata.create_all()` creates **missing tables only** (slide 76). It never adds a column to an existing table. A **migration** is a versioned script that moves a schema from one state to the next, kept in Git with the code.

```text
<base> --> 8ec6 create users --> 47fb rename column --> 7542 add column (head)
                  database remembers where it is: table alembic_version
```

| Term | Meaning |
|---|---|
| Revision | One migration with an id and a parent (`down_revision`) |
| Head | The latest revision |
| `upgrade` / `downgrade` | Move forwards / backwards |
| Autogenerate | Draft a migration by comparing models with the database |

### 11.2.2 Commands (slides 82 to 90)

```bash
pip install alembic
alembic init migrations
alembic revision -m "add phone number"          # empty script
alembic revision --autogenerate -m "..."        # draft from models
alembic upgrade head
alembic downgrade -1
alembic current
alembic history
alembic check                                   # fail if models and DB differ
alembic upgrade head --sql                      # print SQL, do not run
```

> Command summary. Most of these are run in the recorded walk-through under models.py; `alembic revision -m` with an empty script was not.

### 11.2.3 What autogenerate misses

| Situation | What happens |
|---|---|
| Table or column **rename** | Seen as drop plus add: **data is lost** |
| Unnamed constraints | Not reliably handled |
| Named `CHECK` constraints | Not detected by default |
| Server default changes | Only with `compare_server_default=True` |
| Data changes | Never; write them yourself |

The draft is a suggestion. **Read every migration before running it.**

## 11.3 Basic setup

*Newly created teaching example* · Executed and verified

```python title="models.py"
from sqlalchemy import MetaData, String
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

convention = {
    "ix": "ix_%(column_0_label)s",
    "uq": "uq_%(table_name)s_%(column_0_name)s",
    "ck": "ck_%(table_name)s_%(constraint_name)s",
    "fk": "fk_%(table_name)s_%(column_0_name)s_%(referred_table_name)s",
    "pk": "pk_%(table_name)s",
}

class Base(DeclarativeBase):
    metadata = MetaData(naming_convention=convention)

class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(String(45), unique=True)
    display_name: Mapped[str] = mapped_column(String(90))
    email_domain: Mapped[str] = mapped_column(String(100))
```

### Real output of the migration walk-through (PostgreSQL, 24 December 2026). It covers sections 11.3 and 11.5

```text
$ alembic revision --autogenerate -m "create users"
INFO  [alembic.autogenerate.compare.tables] Detected added table 'users'
$ alembic upgrade head
INFO  [alembic.runtime.migration] Running upgrade  -> 11709f92f283, create users
$ alembic revision --autogenerate -m "rename column"   # after renaming in the model
INFO  [alembic.ddl.postgresql] Detected sequence named 'users_id_seq' as owned by integer column 'users(id)', assuming SERIAL and omitting
INFO  [alembic.autogenerate.compare.tables] Detected added column 'users.display_name'
INFO  [alembic.autogenerate.compare.tables] Detected removed column 'users.full_name'
generated upgrade():
    op.add_column('users', sa.Column('display_name', sa.String(length=90), nullable=False))
    op.drop_column('users', 'full_name')
$ alembic upgrade head   # with the hand-written rename
INFO  [alembic.runtime.migration] Running upgrade 11709f92f283 -> 3092600124b5, rename column
$ alembic upgrade head   # required column: add nullable, fill, tighten
INFO  [alembic.runtime.migration] Running upgrade 3092600124b5 -> 7542158f730f, add email domain
$ alembic check
INFO  [alembic.ddl.postgresql] Detected sequence named 'users_id_seq' as owned by integer column 'users(id)', assuming SERIAL and omitting
No new upgrade operations detected.
$ alembic history
3092600124b5 -> 7542158f730f (head), add email domain
11709f92f283 -> 3092600124b5, rename column
<base> -> 11709f92f283, create users
 username | display_name | email_domain 
----------+--------------+--------------
 asha     | Asha R       | example.com
 ben      | Ben K        | example.com
(2 rows)

$ alembic downgrade -1
INFO  [alembic.runtime.migration] Running downgrade 7542158f730f -> 3092600124b5, add email domain
$ alembic current
3092600124b5
```

The **naming convention** gives constraints predictable names, so later migrations can drop or alter them. Add these lines to the generated `migrations/env.py`, replacing `target_metadata = None`:

```python title="env_additions.py"
import os
from models import Base
target_metadata = Base.metadata
config.set_main_option("sqlalchemy.url", os.environ["DATABASE_URL"])
```

> Output: see the migration walk-through recorded under models.py above.

The URL comes from the environment, so no password is stored in `alembic.ini`.

```powershell
$Env:DATABASE_URL = "postgresql+psycopg://user@localhost:5432/app"
alembic revision --autogenerate -m "create users"
alembic upgrade head
```

> **Not run:** as written; it needs your own database URL.

## 11.4 Repository code walkthrough

*Original repository implementation* · `Project 3.5/TodoApp/alembic/versions/aeff25f89db0_create_phone_number_for_user_col.py`

[See the course code: Project 3.5/TodoApp/alembic/versions/aeff25f89db0_create_phone_number_for_user_col.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%203.5/TodoApp/alembic/versions/aeff25f89db0_create_phone_number_for_user_col.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

This is a clean, small migration: a nullable column is safe to add to a populated table.

| Observation | Effect |
|---|---|
| It is the **first** revision, but assumes `users` exists | On an empty database: `no such table: users` (confirmed) |
| The application also calls `create_all` | Two tools manage one schema |
| `sqlalchemy.url` fixed in `alembic.ini` | Same database for every environment |
| `String()` without length | Allowed by SQLite and PostgreSQL; MySQL requires a length |

**Improvement.** Create a first "baseline" revision that builds the tables, remove `create_all`, and run `alembic upgrade head` as a deployment step. For a database that already has the tables, mark it with `alembic stamp <baseline>` instead of running the baseline. *Not run.*

## 11.5 Practical implementation

### 11.5.1 Level 2: a rename

After renaming `full_name` to `display_name` in the model, autogenerate produced:

```python
op.add_column('users', sa.Column('display_name', sa.String(length=90), nullable=False))
op.drop_column('users', 'full_name')
```

> Generated by Alembic in the recorded walk-through above.

Running that on real data would fail or destroy names. The correct migration was written by hand:

```python
op.alter_column("users", "full_name", new_column_name="display_name")
```

> Used in the recorded walk-through above.

*Executed and verified.*

### 11.5.2 Level 3: a required column on a populated table

Adding it directly as `nullable=False` failed with `NotNullViolation`. The working version adds it as nullable, fills it, then tightens it.

*Production-oriented example* · Executed and verified

[See the course code: Project 3.5/TodoApp/alembic/versions/aeff25f89db0_create_phone_number_for_user_col.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%203.5/TodoApp/alembic/versions/aeff25f89db0_create_phone_number_for_user_col.py)

> Output: see the migration walk-through recorded under models.py above.

The two existing rows received `example.com`, `alembic check` reported no differences, and the downgrade worked. A downgrade that drops a column **loses that data**.

### 11.5.3 Zero-downtime changes: expand and contract

While deploying, old and new code run together. Rename safely in steps:

```text
1. expand:   add new column (nullable)
2. deploy:   code writes both, reads old
3. backfill: copy old to new in batches
4. deploy:   code reads and writes new
5. contract: drop the old column
```

On large PostgreSQL tables, build indexes with `CREATE INDEX CONCURRENTLY` outside a transaction (`op.get_context().autocommit_block()`), and set a `lock_timeout` so a migration does not block all traffic. *Not run.*

## 11.6 Internal working

`env.py` connects and reads `alembic_version`. Alembic walks `down_revision` links from that id to the target and calls each `upgrade`. On PostgreSQL the DDL is transactional, so a failed migration rolls back; other databases, such as MySQL, can be left half done. Autogenerate reflects the database and compares it with `target_metadata`.

## 11.7 Common mistakes and best practices

| Mistake | Problem | Better |
|---|---|---|
| Trusting autogenerate | Data loss | Review |
| Editing an applied migration | Environments diverge | New revision |
| Two heads after merging branches | `upgrade head` is ambiguous | `alembic merge` |
| Running migrations in every app replica at startup | Races | One release step |
| Importing application models inside old migrations | Old scripts break later | Plain SQL or local table definitions |
| No backup | No way back | Back up first |

## 11.8 Tools and alternatives

| Tool | Note |
|---|---|
| Alembic | The standard with SQLAlchemy |
| Django migrations | Built into Django |
| Flyway, Liquibase | SQL-first tools used across languages |
| Atlas | Declarative schema management |
| Squawk | Lints PostgreSQL migrations for risky operations |

Only Alembic was run.

## 11.9 Real-world engineering

- **CI:** apply all migrations to an empty database, then run `alembic check`.
- **Rollback:** often safer to roll **forward** with a fix than to downgrade.
- **Monitoring:** watch locks while migrating.
- **GenAI link:** changing an embedding model can change the vector dimension. That is a migration plus a long backfill.

## 11.10 Interview questions

**Interview question 11.I1 (Beginner).** Why do applications use database migrations?

*Answer:* Repeatable, versioned schema change that keeps data.

**Interview question 11.I2 (Beginner).** What does "head" mean in Alembic?

*Answer:* The newest revision.

**Interview question 11.I3 (Intermediate).** Does Alembic's autogenerate detect that a column was renamed?

*Answer:* No. *Output:* add and drop.

**Interview question 11.I4 (Intermediate).** How do you add a NOT NULL column to a table that already contains rows?

*Answer:* Nullable, backfill, constrain.

**Interview question 11.I5 (Advanced).** How do you rename a column without downtime?

*Answer:* Expand and contract.

**Interview question 11.I6 (Advanced).** Two developers created Alembic revisions from the same parent revision. What happens, and how do you resolve it?

*Answer:* Two heads; merge them.

**Interview question 11.I7 (Scenario).** A migration hangs on the production database. Why, and what do you do?

*Answer:* It waits for or holds a lock. Use a lock timeout, smaller steps and concurrent index creation.

**Interview question 11.I8 (Confusing).** What is the difference between "alembic stamp" and "alembic upgrade"?

*Answer:* `stamp` records a revision without running it.

**Interview question 11.I9 (Repository).** In the course repository, why does the phone number migration fail on a new machine?

*Answer:* No revision creates `users`.

## 11.11 FAQs

**FAQ 11.F1.** Should migration files be committed to Git?

*Answer:* Yes.

**FAQ 11.F2.** Can a migration also move or transform data?

*Answer:* Yes, but long backfills belong in a separate batched job.

## 11.12 Practice exercises

**Practice question 11.P1 (Basic).** Which Alembic command shows the current revision of a database?

**Practice question 11.P2 (Basic).** Write the upgrade function of a migration that adds a nullable bio column.

**Practice question 11.P3 (Debugging).** Alembic reports "Multiple head revisions". What do you do?

**Practice question 11.P4 (Code correction).** Write a migration that adds the column is_verified boolean NOT NULL to a table that already has rows.

**Practice question 11.P5 (Implementation).** Write a migration that adds an index on display_name, including its downgrade.

**Practice question 11.P6 (Realistic task).** Create a baseline migration for Project 3.5 of the course repository.

## 11.13 Solutions

**Solution to practice question 11.P1.** `alembic current`

**Solution to practice question 11.P2.** `op.add_column("users", sa.Column("bio", sa.Text(), nullable=True))`

**Solution to practice question 11.P3.** `alembic merge -m "merge heads" heads`

**Solution to practice question 11.P4.** `op.add_column("users", sa.Column("is_verified", sa.Boolean(), nullable=False, server_default=sa.false()))`

**Solution to practice question 11.P5.** `op.create_index("ix_users_display_name", "users", ["display_name"])` and `op.drop_index("ix_users_display_name", table_name="users")`

**Solution to practice question 11.P6.** Autogenerate against an empty database from the old models, set the phone number revision's `down_revision` to it, and stamp existing databases.

These solutions were not run.

## 11.14 Chapter summary

- `create_all` creates; migrations change.
- Autogenerate drafts; people decide.
- Backfill before constraining.
- Migrate once per release, in compatible steps.

## 11.15 Verification report

| Item | Status |
|---|---|
| Init, autogenerate, rename, backfill, check, downgrade, offline SQL | Executed |
| Repository migration on an empty database | Executed; failed as described |
| `stamp`, concurrent index, other tools, solutions | Not run |

**Slides used:** 75 to 94. **Repository used:** Project 3.5 `alembic`.

## 11.16 References

- [Alembic tutorial](https://alembic.sqlalchemy.org/en/latest/tutorial.html)
- [Alembic autogenerate](https://alembic.sqlalchemy.org/en/latest/autogenerate.html)
- [Alembic cookbook](https://alembic.sqlalchemy.org/en/latest/cookbook.html)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
