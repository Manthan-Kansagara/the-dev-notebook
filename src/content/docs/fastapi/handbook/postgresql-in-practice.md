---
title: "PostgreSQL in Practice"
description: "PostgreSQL in Practice: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"PostgreSQL in Practice | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"10. PostgreSQL in Practice","order":11}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. All examples were run on PostgreSQL 18.6. The current major release is 19; behaviour on 19 was not tested. Install commands for operating systems were not run.

## 10.1 Learning objectives

- Install PostgreSQL and connect an application.
- Use roles with least privilege.
- Use UUID, JSONB, upsert, partial indexes and window functions.
- Manage connections, timeouts and backups.

## 10.2 Concepts

### 10.2.1 Why PostgreSQL

A server database (slides 181 to 184) handles many writers, enforces rules strictly, offers rich types and indexes, and can replicate. You pay with something to install, secure, back up and monitor.

```text
application(s) --TCP 5432--> postgres server
                               |-- databases --> schemas --> tables
                               `-- roles (users and groups)
```

### 10.2.2 Install and connect

| Way | Command |
|---|---|
| Windows | Installer from postgresql.org |
| macOS | `brew install postgresql` |
| Docker | `docker run -e POSTGRES_PASSWORD=change-me -p 5432:5432 postgres` |

```bash
pip install "psycopg[binary]"
psql -h localhost -U postgres
```

> **Not run:** setup commands; they need your own PostgreSQL server.

Connection URL:

```text
postgresql+psycopg://app_user:password@host:5432/dbname
```

Put it in settings (chapter 7). Characters such as `@` in a password must be percent-encoded. Across a network require TLS with `?sslmode=verify-full` and a trusted certificate.

| psql command | Shows |
|---|---|
| `\l`, `\c name` | Databases; connect |
| `\dt`, `\d table` | Tables; structure and indexes |
| `\du` | Roles |
| `\timing` | Query times |

### 10.2.3 Roles and privileges

Use at least two roles: an **owner** that runs migrations, and an **application role** that only reads and writes data. A SQL injection bug then cannot drop tables.

### 10.2.4 Useful features

| Feature | Use | Caution |
|---|---|---|
| `uuid` | Public identifiers that are hard to guess | Not a replacement for authorisation |
| `jsonb` | Flexible attributes, provider responses | Do not hide core relational data in it |
| GIN index | Searching inside `jsonb`, arrays, text | Larger and slower to write |
| `ON CONFLICT` | Atomic insert-or-update | Needs a unique constraint |
| Partial index | Index only hot rows | Query must match the condition |
| Window function | Ranking, running totals | |
| `FOR UPDATE SKIP LOCKED` | Several workers take different jobs | For simple queues |
| `timestamptz` | An instant in time | Displayed in the session's time zone |

### 10.2.5 Connections

Each connection is a server process using memory. The default limit is typically 100. Count: **instances x workers x (pool_size + max_overflow)**, and keep it below the limit with room for administration. A pooler such as **PgBouncer** lets many application connections share few server connections; in transaction mode some session features do not work.

### 10.2.6 Timeouts and maintenance

| Setting | Protects against |
|---|---|
| `statement_timeout` | Runaway queries |
| `lock_timeout` | Waiting forever for a lock |
| `idle_in_transaction_session_timeout` | Forgotten open transactions |

Updates leave old row versions; **autovacuum** removes them. Long transactions stop it and tables bloat.

## 10.3 Syntax and examples

*Newly created teaching example* · Executed and verified

```sql title="features.sql"
-- PostgreSQL features useful to an API
DROP TABLE IF EXISTS documents;
CREATE TABLE documents (
    id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    public_id  uuid NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    slug       text NOT NULL UNIQUE,
    meta       jsonb NOT NULL DEFAULT '{}',
    views      integer NOT NULL DEFAULT 0,
    created_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO documents (slug, meta) VALUES
    ('intro', '{"lang": "en", "tags": ["api", "sql"]}'),
    ('guide', '{"lang": "hi", "tags": ["api"]}');

-- upsert: insert, or update the existing row, atomically
INSERT INTO documents (slug) VALUES ('intro')
ON CONFLICT (slug) DO UPDATE SET views = documents.views + 1
RETURNING slug, views;

-- JSONB containment, with an index that supports it
CREATE INDEX ix_documents_meta ON documents USING gin (meta);
SELECT slug, meta ->> 'lang' AS lang FROM documents WHERE meta @> '{"tags": ["sql"]}';

-- partial index: only the rows a query cares about
CREATE INDEX ix_documents_unread ON documents (created_at) WHERE views = 0;

-- window function: rank without collapsing rows
SELECT slug, views, rank() OVER (ORDER BY views DESC) AS position FROM documents;
```

### Real output (psql, PostgreSQL 18.6, 24 December 2026)

```text
NOTICE:  table "documents" does not exist, skipping
DROP TABLE
CREATE TABLE
INSERT 0 2
 slug  | views
-------+-------
 intro |     1
(1 row)
INSERT 0 1
CREATE INDEX
 slug  | lang
-------+------
 intro | en
(1 row)
CREATE INDEX
 slug  | views | position
-------+-------+----------
 intro |     1 |        1
 guide |     0 |        2
(2 rows)
```

Results: the upsert returned `intro | 1` (it existed, so the counter went up); the containment query returned `intro | en`.

## 10.4 Repository code walkthrough

The course repository contains `Database Scripts/PostgreSQLScript.sql` (examined in chapter 8) and a `database.py` for each project. Moving a project from SQLite to PostgreSQL needs:

| Change | Why |
|---|---|
| URL from settings | No password in code |
| Remove `check_same_thread` | SQLite only; psycopg rejects it |
| Add `psycopg[binary]` to requirements | The 2.1 default driver |
| Constraints and indexes | Chapter 8 |
| Alembic instead of the script | One source of truth (chapter 11) |

*Corrected repository implementation* · Reviewed but not executed

```python
settings = get_settings()
engine = create_engine(
    settings.database_url.get_secret_value(),
    pool_size=5, max_overflow=5, pool_pre_ping=True,
    connect_args={"options": "-c statement_timeout=5000"},
)
```

> **Not run:** configuration excerpt; needs application settings and a server.

SQLite to PostgreSQL differences that surface as bugs: foreign keys are now enforced; text lengths in `varchar(n)` are enforced; comparing a boolean with `0` fails; a failed statement aborts the whole transaction until rollback.

## 10.5 Practical implementation

### 10.5.1 Least privilege

*Production-oriented example* · Executed and verified

```sql title="roles.sql"
-- Least privilege: the application role can use data but not change the schema
DROP TABLE IF EXISTS notes;
CREATE TABLE notes (id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY, body text NOT NULL);
DROP ROLE IF EXISTS app_user;
CREATE ROLE app_user LOGIN;
GRANT USAGE ON SCHEMA public TO app_user;
GRANT SELECT, INSERT, UPDATE, DELETE ON notes TO app_user;
SET ROLE app_user;
INSERT INTO notes (body) VALUES ('allowed');
DROP TABLE notes;          -- fails
RESET ROLE;
```

### Real output (psql, PostgreSQL 18.6, 24 December 2026)

```text
NOTICE:  table "notes" does not exist, skipping
DROP TABLE
CREATE TABLE
NOTICE:  role "app_user" does not exist, skipping
DROP ROLE
CREATE ROLE
GRANT
GRANT
SET
INSERT 0 1
ERROR:  must be owner of table notes
RESET
```

The insert succeeded and the drop failed with `must be owner of table notes`. In production give the role a password or other authentication; this test server trusts local connections.

### 10.5.2 Pool, timeout and job claiming

*Production-oriented example* · Executed and verified

```python title="pool_and_timeouts.py"
"""Pool exhaustion, statement timeout and skip-locked job claiming."""
import sys

from sqlalchemy import create_engine, text
from sqlalchemy.exc import OperationalError, TimeoutError

URL = sys.argv[1]

small = create_engine(URL, pool_size=1, max_overflow=0, pool_timeout=1)
with small.connect():
    try:
        small.connect()
    except TimeoutError:
        print("pool exhausted: no connection within 1 s")

slow = create_engine(URL, connect_args={"options": "-c statement_timeout=200"})
try:
    with slow.connect() as conn:
        conn.execute(text("SELECT pg_sleep(1)"))
except OperationalError as error:
    print("statement timeout:", type(error.orig).__name__)

engine = create_engine(URL)
with engine.begin() as conn:
    conn.execute(text("DROP TABLE IF EXISTS jobs"))
    conn.execute(text("CREATE TABLE jobs (id int PRIMARY KEY, status text NOT NULL)"))
    conn.execute(text("INSERT INTO jobs VALUES (1,'new'), (2,'new')"))

claim = text("SELECT id FROM jobs WHERE status='new' ORDER BY id "
             "FOR UPDATE SKIP LOCKED LIMIT 1")
with engine.connect() as first, engine.connect() as second:
    print("worker A claims", first.execute(claim).scalar())
    print("worker B claims", second.execute(claim).scalar())
```

### Real output (run on 24 December 2026)

```text
pool exhausted: no connection within 1 s
statement timeout: QueryCanceled
worker A claims 1
worker B claims 2
```

```text
pool exhausted: no connection within 1 s
statement timeout: QueryCanceled
worker A claims 1
worker B claims 2
```

### 10.5.3 Backup and restore

*Executed and verified* on the test server: a custom-format dump was restored into a new database, and it held all 3 rows.

```bash
pg_dump -Fc -f app.dump -d appdb
createdb appdb_restore
pg_restore -d appdb_restore app.dump
```

> Run against a temporary PostgreSQL server: see the output below.

### Real output (24 December 2026)

```text
exit status 0 for all three commands
select count(*) in the restored table: 3
```

A dump is a point-in-time copy. To lose less than the interval between dumps, use continuous archiving with point-in-time recovery, which managed services usually provide.

## 10.6 Internal working

A client connects and a backend process serves it. The planner picks a plan from table statistics (`ANALYZE`). Changes go to the write-ahead log first. MVCC keeps old row versions so readers and writers do not block each other. Replicas replay the same log; they can lag, so a read just after a write may miss it.

## 10.7 Common mistakes and best practices

| Mistake | Problem | Better |
|---|---|---|
| Application connects as `postgres` | Full damage on compromise | Restricted role |
| Port open to the internet | Attacks | Private network, TLS |
| No statement timeout | Pile-up | Set one |
| Ignoring the connection count | "too many clients" | Calculate; pool |
| Untested backups | No recovery | Restore regularly |
| Everything in `jsonb` | No constraints | Columns for known data |

## 10.8 Tools and alternatives

| Tool | Use | Note |
|---|---|---|
| pgAdmin, DBeaver | Graphical administration | Optional |
| PgBouncer | Connection pooling | Learn for scale |
| `pg_stat_statements` | Which queries cost most | Very worth learning |
| Managed services (RDS, Cloud SQL, Neon, Supabase) | Hosting, backups | Cost; check limits |
| `pgvector` | Vector search | Chapter 22 |

None of these was run.

## 10.9 Real-world engineering

- **Monitor:** connections, slow queries, locks, disk, replication lag, age of the oldest transaction.
- **Failover:** applications must reconnect; `pool_pre_ping` helps.
- **Security:** encrypt in transit, rotate passwords, audit privileged access.
- **Testing:** start a real PostgreSQL in CI (chapter 19).
- **GenAI link:** `jsonb` for model request metadata, a job table with `SKIP LOCKED` for document processing.

## 10.10 Interview questions

**Interview question 10.I1 (Beginner).** What is a role in PostgreSQL?

*Answer:* A user or group that holds privileges.

**Interview question 10.I2 (Beginner).** Should you use timestamp or timestamptz to record when an event happened?

*Answer:* `timestamptz` for events.

**Interview question 10.I3 (Intermediate).** What is an upsert?

*Answer:* Insert or update in one atomic statement. *Syntax:* `ON CONFLICT`.

**Interview question 10.I4 (Intermediate).** Why do applications pool database connections?

*Answer:* Opening them is expensive and the server limits them.

**Interview question 10.I5 (Advanced).** What does SKIP LOCKED do?

*Answer:* Skips rows locked by others. *Output:* workers claimed 1 and 2.

**Interview question 10.I6 (Advanced).** What causes table bloat in PostgreSQL?

*Answer:* Dead row versions not reclaimed, often due to long transactions.

**Interview question 10.I7 (Scenario).** After adding more application instances you see the error "too many clients already". How do you fix it?

*Answer:* Reduce pool sizes, add a pooler, check for leaks. Raising the limit alone costs memory.

**Interview question 10.I8 (Scenario).** A user does not see a record that they have just created. What could cause this?

*Answer:* Read from a lagging replica; read from the primary after writes.

**Interview question 10.I9 (Confusing).** What is the difference between the json and jsonb column types?

*Answer:* `jsonb` is stored parsed and can be indexed.

**Interview question 10.I10 (Repository).** In the course repository, what breaks if you change only the database URL from SQLite to PostgreSQL?

*Answer:* `check_same_thread`, missing driver, and data that SQLite tolerated.

## 10.11 FAQs

**FAQ 10.F1.** Which PostgreSQL driver should I use from Python?

*Answer:* psycopg 3 for new work; asyncpg is a common async choice.

**FAQ 10.F2.** Is SQLite good enough for my application?

*Answer:* For local tools and small single-server applications, often yes.

## 10.12 Practice exercises

**Practice question 10.P1 (Basic).** Write an upsert that replaces the meta value of the row with a given slug.

**Practice question 10.P2 (Basic).** Which psql command shows the indexes of a table?

**Practice question 10.P3 (Debugging).** Every statement fails with "current transaction is aborted". Why?

**Practice question 10.P4 (Code correction).** A database role has been given GRANT ALL on everything. Reduce its privileges to what an application needs.

**Practice question 10.P5 (Implementation).** Claim one waiting job and mark it as running in a single SQL statement.

**Practice question 10.P6 (Realistic task).** You run 3 instances with 4 workers each, and the server allows 100 connections. Choose the connection pool settings.

## 10.13 Solutions

**Solution to practice question 10.P1.** `INSERT ... ON CONFLICT (slug) DO UPDATE SET meta = EXCLUDED.meta;`

**Solution to practice question 10.P2.** `\d table_name`

**Solution to practice question 10.P3.** An earlier statement failed; roll back.

**Solution to practice question 10.P4.** Revoke, then grant `SELECT, INSERT, UPDATE, DELETE` on the needed tables.

**Solution to practice question 10.P5.** `UPDATE jobs SET status='running' WHERE id = (SELECT id FROM jobs WHERE status='new' ORDER BY id FOR UPDATE SKIP LOCKED LIMIT 1) RETURNING id;`

**Solution to practice question 10.P6.** 12 processes; `pool_size=5, max_overflow=2` gives at most 84, leaving room for administration.

These solutions were not run.

## 10.14 Chapter summary

- Restricted roles, TLS, settings for the URL.
- Use constraints and the right types.
- Count connections; set timeouts.
- Restore backups to prove them.

**Syntax to remember:** `ON CONFLICT`, `jsonb @>`, `USING gin`, `FOR UPDATE SKIP LOCKED`, `pg_dump`, `pg_restore`.

## 10.15 Verification report

| Item | Status |
|---|---|
| Features, roles, pool, timeout, job claim | Executed on 18.6 |
| Dump and restore | Executed |
| Installation commands, TLS, tools, solutions | Not run |
| Corrected engine snippet | Reviewed only |

**Slides used:** 179 to 184. **Repository used:** `Database Scripts`, `database.py`.

## 10.16 References

- [PostgreSQL documentation](https://www.postgresql.org/docs/current/)
- [Connection settings](https://www.postgresql.org/docs/current/runtime-config-connection.html)
- [SQLAlchemy PostgreSQL dialect](https://docs.sqlalchemy.org/en/21/dialects/postgresql.html)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
