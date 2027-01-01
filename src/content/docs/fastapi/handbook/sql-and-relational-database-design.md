---
title: "SQL and Relational Database Design"
description: "SQL and Relational Database Design: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"SQL and Relational Database Design | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"8. SQL and Relational Database Design","order":9}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

*Part III: Data and persistence starts with this chapter.*

> Research date: 24 December 2026. SQL executed on PostgreSQL 18.6; the online "current" documentation is now for PostgreSQL 19. SQLite behaviour executed through Python 3.11.9. MySQL statements were not run.

## 8.1 Learning objectives

- Explain tables, rows, keys and relationships.
- Read and write `SELECT`, `INSERT`, `UPDATE`, `DELETE`, joins and aggregates.
- Enforce rules with constraints.
- Choose indexes and read a basic query plan.
- Use transactions and avoid lost updates.
- Prevent SQL injection.

## 8.2 Concepts

### 8.2.1 Database, DBMS, SQL

A **database** is an organised collection of data (slides 71 to 73). A **database management system** (DBMS) stores it, answers queries, handles many users and survives crashes. **SQL** is the language for relational databases (slide 74).

A variable in your program disappears on restart and is not shared between processes; a database solves both.

### 8.2.2 Tables, keys and relationships

| Term | Meaning |
|---|---|
| Table | A set of rows with the same columns |
| Primary key | Identifies one row; unique and not null |
| Foreign key | A column referring to a key in another table |
| One-to-many | One user, many todos (slides 165 to 177) |
| Many-to-many | Needs a third, linking table |
| One-to-one | A foreign key that is also unique |

```text
users                         todos
-----                         -----
id (PK)  <---------------+    id (PK)
username (unique)        +--- owner_id (FK)
email                         title, priority, complete
```

### 8.2.3 Normalisation

Store each fact **once**. If every todo row repeated the owner's e-mail, changing it would mean updating many rows, and they could disagree. Put it in `users` and refer to it by id. Denormalise (copy data deliberately) only for a measured reason, such as keeping the price as it was on an order.

### 8.2.4 Constraints

The application can have bugs and several programs may write to one database. Constraints are the last line of defence.

| Constraint | Guarantees | Note |
|---|---|---|
| `NOT NULL` | A value exists | |
| `UNIQUE` | No duplicates | By default several `NULL`s are allowed |
| `PRIMARY KEY` | Unique and not null | Indexed automatically |
| `FOREIGN KEY` | The referenced row exists | A `NULL` value is not checked |
| `CHECK` | A condition | Passes when the result is `NULL`; add `NOT NULL` |
| `DEFAULT` | A value when omitted | Not a restriction |

On deleting a referenced row: `NO ACTION` (default) and `RESTRICT` refuse; `CASCADE` deletes the children; `SET NULL` detaches them. Use `CASCADE` only when a child has no meaning alone.

### 8.2.5 NULL

`NULL` means "unknown or absent". `x = NULL` is never true; write `x IS NULL`. `count(column)` skips nulls, while `count(*)` counts rows.

### 8.2.6 Indexes

An **index** is a sorted structure that finds rows without reading the whole table. It costs disk space and slows writes.

- Primary key and unique constraints create indexes.
- PostgreSQL does **not** index foreign key columns automatically.
- In a multicolumn index, order matters: it works best when the query restricts the **leading** columns. `(owner_id, priority)` serves "this owner" and "this owner and priority", and is much less useful for priority alone.

### 8.2.7 Transactions

A **transaction** groups statements so that all happen or none. **ACID**: atomic, consistent, isolated, durable.

| Isolation level | Dirty read | Non-repeatable read | Phantom | Serialisation anomaly |
|---|---|---|---|---|
| Read committed (PostgreSQL default) | No | Possible | Possible | Possible |
| Repeatable read | No | No | No in PostgreSQL | Possible |
| Serializable | No | No | No | No |

`REPEATABLE READ` and `SERIALIZABLE` can abort a transaction; the application must retry it.

**Lost update.** Two requests read stock 10, both write 9, and one sale vanishes. Fixes: update in one statement, lock the row with `SELECT ... FOR UPDATE`, or use a version column (optimistic locking).

### 8.2.8 SQLite, MySQL, PostgreSQL

| | SQLite | PostgreSQL | MySQL |
|---|---|---|---|
| Form | Library, one file | Server | Server |
| Writers | One at a time | Many | Many |
| Foreign keys | **Off** unless `PRAGMA foreign_keys = ON` per connection | Enforced | Enforced by InnoDB |
| Good for | Local apps, tests, small sites | General production | General production |

**Slide corrections.** Slide 136 says SQLite "runs in-memory". It normally stores data in a **file**; an in-memory database is an option (`:memory:`). Production use of SQLite is possible for suitable workloads; its limit is mainly concurrent writing and multiple servers.

## 8.3 Syntax and basic examples

*Newly created teaching example* · Executed and verified on PostgreSQL

```sql title="basics.sql"
-- Basic SQL, matching slides 142 to 164
DROP TABLE IF EXISTS todos;
CREATE TABLE todos (
    id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title       varchar(200) NOT NULL,
    description varchar(200) NOT NULL,
    priority    integer      NOT NULL,
    complete    boolean      NOT NULL DEFAULT false
);

INSERT INTO todos (title, description, priority) VALUES
    ('Go to store', 'To pick up eggs', 4),
    ('Haircut', 'Need to get length 1mm', 3),
    ('Feed dog', 'Make sure to use new food brand', 5),
    ('Water plant', 'Inside and Outside plants', 4),
    ('Learn something new', 'Learn to program', 5);

SELECT title, priority FROM todos WHERE priority >= 4 ORDER BY priority DESC, id LIMIT 3;

UPDATE todos SET complete = true WHERE id = 5 RETURNING id, title, complete;

DELETE FROM todos WHERE complete = false AND priority = 3 RETURNING id, title;

SELECT complete, count(*) AS total, max(priority) AS top
FROM todos GROUP BY complete ORDER BY complete;
```

### Real output (psql, PostgreSQL 18.6, 24 December 2026)

```text
NOTICE:  table "todos" does not exist, skipping
DROP TABLE
CREATE TABLE
INSERT 0 5
        title        | priority
---------------------+----------
 Feed dog            |        5
 Learn something new |        5
 Go to store         |        4
(3 rows)
 id |        title        | complete
----+---------------------+----------
  5 | Learn something new | t
(1 row)
UPDATE 1
 id |  title
----+---------
  2 | Haircut
(1 row)
DELETE 1
 complete | total | top
----------+-------+-----
 f        |     3 |   5
 t        |     1 |   5
(2 rows)
```

| Clause | Purpose |
|---|---|
| `WHERE` | Which rows |
| `ORDER BY` | Order; without it, order is **not** guaranteed |
| `LIMIT` | At most n rows |
| `RETURNING` | Return the affected rows (PostgreSQL, SQLite; not MySQL) |
| `GROUP BY` with `count`, `max` | Summaries |
| `GENERATED ALWAYS AS IDENTITY` | Server-assigned id, the standard form of `SERIAL` |

Output of the first query:

```text
        title        | priority
---------------------+----------
 Feed dog            |        5
 Learn something new |        5
 Go to store         |        4
```

> An `UPDATE` or `DELETE` without `WHERE` changes every row. Run the matching `SELECT` first, inside a transaction.

### Slide corrections

| Slide | Text | Correction |
|---|---|---|
| 140 | Title "DELET THIS IS THE USERS TABLE" | A leftover note |
| 141 | Readable passwords in `hashed_password` | Store only hashes (chapter 12) |
| 142, 143 | `'To pick up eggs' 4` | A comma is missing; curly quotes must be straight quotes |
| 160 | Headed "WHERE", shows `UPDATE ... WHERE title=`, captioned `id = 5` | Caption should name the title |
| 160, 161 | "Update ALL rows & columns" | Only matching rows, only the listed column |
| 161 | `1 == True` | SQLite stores booleans as 1 and 0; PostgreSQL has a real boolean, so `complete = 0` (slide 164) is an error there |
| 163 | "Delete ALL rows and columns where id = 5" | Deletes the matching row |
| 177 | Query says `owner=2`, caption says 1 | Caption should say 2 |

## 8.4 Repository code walkthrough

*Original repository implementation* · `Database Scripts/PostgreSQLScript.sql`

[See the course code: Database Scripts/PostgreSQLScript.sql](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Database%20Scripts/PostgreSQLScript.sql)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

The script creates the two tables. `SERIAL` numbers the ids and `FOREIGN KEY` links a todo to a user. It ran without errors. Then this was accepted:

| Attempt | Result | Cause |
|---|---|---|
| Two users named `a` | Accepted | No `UNIQUE` |
| A user with every column empty | Accepted | No `NOT NULL` or defaults |
| A todo with no title and no owner | Accepted | Same |
| Indexes present | Only the two primary keys | `owner_id` not indexed |

**Model and script disagree.** `models.py` declares `username` and `email` unique, but these scripts do not. Which rules your database has depends on who created the tables. There is also no `phone_number` column, which Project 3.5 expects. The MySQL script uses the `latin1` character set, which cannot store many languages or emoji; use `utf8mb4`. (MySQL not run.)

`DROP TABLE IF EXISTS` destroys data. Never run such a script against a real database. Because `todos` refers to `users`, dropping `users` first also fails on a second run; drop `todos` first. *The second run was not tested.*

## 8.5 Practical implementation

### 8.5.1 Level 2: a corrected schema

*Corrected repository implementation* · Executed and verified on PostgreSQL

```sql title="schema.sql"
-- Corrected schema for the Todo application (PostgreSQL)
DROP TABLE IF EXISTS todos, users;

CREATE TABLE users (
    id              integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email           varchar(254) NOT NULL,
    username        varchar(45)  NOT NULL UNIQUE,
    first_name      varchar(45)  NOT NULL,
    last_name       varchar(45)  NOT NULL,
    hashed_password varchar(200) NOT NULL,
    is_active       boolean      NOT NULL DEFAULT true,
    role            varchar(20)  NOT NULL DEFAULT 'user'
                    CHECK (role IN ('user', 'admin')),
    phone_number    varchar(20)
);
-- e-mail is unique regardless of letter case
CREATE UNIQUE INDEX uq_users_email ON users (lower(email));

CREATE TABLE todos (
    id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    owner_id    integer      NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    title       varchar(200) NOT NULL CHECK (length(title) >= 3),
    description varchar(200) NOT NULL,
    priority    integer      NOT NULL CHECK (priority BETWEEN 1 AND 5),
    complete    boolean      NOT NULL DEFAULT false,
    created_at  timestamptz  NOT NULL DEFAULT now()
);
-- foreign key columns are not indexed automatically
CREATE INDEX ix_todos_owner_priority ON todos (owner_id, priority);
```

### Real output (psql, PostgreSQL 18.6, 24 December 2026)

```text
NOTICE:  table "todos" does not exist, skipping
NOTICE:  table "users" does not exist, skipping
DROP TABLE
CREATE TABLE
CREATE INDEX
CREATE TABLE
CREATE INDEX
```

*Newly created teaching example* · Executed and verified: constraints and joins.

```sql title="constraints_and_joins.sql"
-- Run after schema.sql. The statements marked "fails" are meant to fail.
INSERT INTO users (email, username, first_name, last_name, hashed_password)
VALUES ('asha@example.com', 'asha', 'Asha', 'Rao', 'x'),
       ('ben@example.com', 'ben', 'Ben', 'Lee', 'x');

INSERT INTO users (email, username, first_name, last_name, hashed_password)
VALUES ('ASHA@example.com', 'asha2', 'A', 'R', 'x');          -- fails

INSERT INTO todos (owner_id, title, description, priority)
VALUES (99, 'Orphan', 'no such user', 1);                     -- fails

INSERT INTO todos (owner_id, title, description, priority)
VALUES (1, 'Bad priority', 'too high', 9);                    -- fails

INSERT INTO todos (owner_id, title, description, priority)
VALUES (1, 'Buy eggs', 'At the store', 4), (1, 'Feed dog', 'New food', 5);

SELECT t.id, t.title, u.username
FROM todos t JOIN users u ON u.id = t.owner_id
ORDER BY t.id;

SELECT u.username, count(t.id) AS todos
FROM users u LEFT JOIN todos t ON t.owner_id = u.id
GROUP BY u.id ORDER BY u.id;

DELETE FROM users WHERE username = 'asha';
SELECT count(*) AS todos_left FROM todos;
```

### Real output (psql, PostgreSQL 18.6, 24 December 2026)

```text
INSERT 0 2
ERROR:  duplicate key value violates unique constraint "uq_users_email"
DETAIL:  Key (lower(email::text))=(asha@example.com) already exists.
ERROR:  insert or update on table "todos" violates foreign key constraint "todos_owner_id_fkey"
DETAIL:  Key (owner_id)=(99) is not present in table "users".
ERROR:  new row for relation "todos" violates check constraint "todos_priority_check"
DETAIL:  Failing row contains (2, 1, Bad priority, too high, 9, f, 2026-12-24 11:23:01.135365+05:30).
INSERT 0 2
 id |  title   | username
----+----------+----------
  3 | Buy eggs | asha
  4 | Feed dog | asha
(2 rows)
 username | todos
----------+-------
 asha     |     2
 ben      |     0
(2 rows)
DELETE 1
 todos_left
------------
          0
(1 row)
```

The first three marked statements failed with these constraints: `uq_users_email`, `todos_owner_id_fkey`, `todos_priority_check`. The `LEFT JOIN` keeps `ben` with 0 todos; an inner join would drop the row. Deleting `asha` removed the todos (`CASCADE`).

Before adding constraints to a database that already has data, find and repair the rows that break them.

### 8.5.2 Indexes and query plans

```sql title="index.sql"
-- Run after schema.sql: see what an index changes
INSERT INTO users (email, username, first_name, last_name, hashed_password)
SELECT 'u' || n || '@example.com', 'u' || n, 'F', 'L', 'x'
FROM generate_series(1, 1000) AS n;

INSERT INTO todos (owner_id, title, description, priority)
SELECT 1 + n % 1000, 'Task ' || n, 'demo', 1 + n % 5
FROM generate_series(1, 200000) AS n;
ANALYZE;

EXPLAIN (ANALYZE, COSTS OFF, BUFFERS OFF)
SELECT * FROM todos WHERE owner_id = 42;

DROP INDEX ix_todos_owner_priority;

EXPLAIN (ANALYZE, COSTS OFF, BUFFERS OFF)
SELECT * FROM todos WHERE owner_id = 42;
```

### Real output (psql, PostgreSQL 18.6, 24 December 2026)

```text
INSERT 0 1000
INSERT 0 200000
ANALYZE
                                            QUERY PLAN
---------------------------------------------------------------------------------------------------
 Bitmap Heap Scan on todos (actual time=0.043..0.162 rows=200.00 loops=1)
   Recheck Cond: (owner_id = 42)
   Heap Blocks: exact=200
   ->  Bitmap Index Scan on ix_todos_owner_priority (actual time=0.020..0.020 rows=200.00 loops=1)
         Index Cond: (owner_id = 42)
         Index Searches: 1
 Planning Time: 1.229 ms
 Execution Time: 0.183 ms
(8 rows)
DROP INDEX
                            QUERY PLAN
------------------------------------------------------------------
 Seq Scan on todos (actual time=0.010..6.880 rows=200.00 loops=1)
   Filter: (owner_id = 42)
   Rows Removed by Filter: 199800
 Planning Time: 0.477 ms
 Execution Time: 6.902 ms
(5 rows)
```

With 200,000 rows:

| | Plan | Time in one run |
|---|---|---|
| With the index | Bitmap index scan on `ix_todos_owner_priority` | 0.17 ms |
| Without | Sequential scan, 199,800 rows discarded | 7.4 ms |

Times vary by machine; the change of plan is the point. On a tiny table a sequential scan is normal and correct.

### 8.5.3 Level 3: concurrency

*Production-oriented example* · Executed and verified

```python title="lost_update.py"
"""Two transactions update one stock value (PostgreSQL, Read Committed)."""
import sys
import threading
import time

import psycopg

URL = sys.argv[1]

def reset():
    with psycopg.connect(URL, autocommit=True) as c:
        c.execute("DROP TABLE IF EXISTS stock")
        c.execute("CREATE TABLE stock (id int PRIMARY KEY, qty int NOT NULL CHECK (qty >= 0))")
        c.execute("INSERT INTO stock VALUES (1, 10)")

def read_then_write(barrier):
    with psycopg.connect(URL) as c:
        qty = c.execute("SELECT qty FROM stock WHERE id = 1").fetchone()[0]
        barrier.wait()                                  # both have read 10
        c.execute("UPDATE stock SET qty = %s WHERE id = 1", (qty - 1,))

def atomic(barrier):
    with psycopg.connect(URL) as c:
        barrier.wait()
        c.execute("UPDATE stock SET qty = qty - 1 WHERE id = 1 AND qty >= 1")

def locked(barrier):
    with psycopg.connect(URL) as c:
        barrier.wait()
        qty = c.execute("SELECT qty FROM stock WHERE id = 1 FOR UPDATE").fetchone()[0]
        time.sleep(0.1)
        c.execute("UPDATE stock SET qty = %s WHERE id = 1", (qty - 1,))

for work in (read_then_write, atomic, locked):
    reset()
    barrier = threading.Barrier(2)
    threads = [threading.Thread(target=work, args=(barrier,)) for _ in range(2)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    with psycopg.connect(URL) as c:
        print(f"{work.__name__:16} -> {c.execute('SELECT qty FROM stock').fetchone()[0]}")
```

### Real output (run on 24 December 2026)

```text
read_then_write  -> 9
atomic           -> 8
locked           -> 8
```

```text
read_then_write  -> 9     one update was lost
atomic           -> 8     correct
locked           -> 8     correct
```

Prefer the single statement and check how many rows it changed: 0 means "not enough stock". Use `FOR UPDATE` when a decision needs application logic, keep the transaction short, and lock rows in a consistent order to avoid deadlocks. Never call a slow external service while holding a lock.

### 8.5.4 SQL injection

*Newly created teaching example* · Executed and verified

```python title="injection.py"
"""SQL injection and the fix, using the standard library's sqlite3."""
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (username TEXT, secret TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?)", [("asha", "a-1"), ("ben", "b-2")])

attack = "nobody' OR '1'='1"

unsafe = f"SELECT * FROM users WHERE username = '{attack}'"      # never do this
print("unsafe:", db.execute(unsafe).fetchall())

safe = "SELECT * FROM users WHERE username = ?"                   # parameter
print("safe:  ", db.execute(safe, (attack,)).fetchall())

# Foreign keys are off by default in SQLite
db.executescript("""
CREATE TABLE p (id INTEGER PRIMARY KEY);
CREATE TABLE c (p_id INTEGER REFERENCES p(id));
INSERT INTO c VALUES (99);
""")
print("orphan accepted:", db.execute("SELECT * FROM c").fetchall())
db.execute("DELETE FROM c")
db.commit()
db.execute("PRAGMA foreign_keys = ON")
try:
    db.execute("INSERT INTO c VALUES (99)")
except sqlite3.IntegrityError as error:
    print("with the pragma:", error)
```

### Real output (run on 24 December 2026)

```text
unsafe: [('asha', 'a-1'), ('ben', 'b-2')]
safe:   []
orphan accepted: [(99,)]
with the pragma: FOREIGN KEY constraint failed
```

```text
unsafe: [('asha', 'a-1'), ('ben', 'b-2')]
safe:   []
orphan accepted: [(99,)]
with the pragma: FOREIGN KEY constraint failed
```

With a **parameter**, the database receives the statement and the value separately, so the value can never become SQL. Parameters cannot stand for table or column names; choose those from a fixed allow-list.

## 8.6 Internal working

```text
SQL text -> parse -> plan (choose scans and joins using statistics)
         -> execute -> write-ahead log -> commit -> data files later
```

The **write-ahead log** records changes durably before the data files are updated, which is how a crash loses no committed transaction. PostgreSQL keeps several row versions (MVCC), so readers do not block writers.

## 8.7 Common mistakes and best practices

| Mistake | Problem | Better |
|---|---|---|
| Building SQL with f-strings | Injection | Parameters |
| Uniqueness checked only in Python | Races | `UNIQUE` constraint |
| Everything nullable | Bad data | `NOT NULL` by default |
| No index on a foreign key | Slow joins and deletes | Index it |
| Index on every column | Slow writes | Index real queries |
| `SELECT *` in application code | Extra data, fragile | Name the columns you need |
| Money as floating point | Rounding errors | `numeric` |
| Local time without zone | Ambiguity | `timestamptz` |
| Long transactions | Locks and bloat | Keep them short |

## 8.8 Tools and alternatives

| Tool | Use | Get it | Note |
|---|---|---|---|
| psql | PostgreSQL command line | With PostgreSQL | Used here |
| pgAdmin, DBeaver | Graphical clients | Installers from their sites | Not run |
| sqlite3 | SQLite from Python or command line | With Python | Used here |
| Supabase, Neon | Hosted PostgreSQL | Web sign-up | Check cost and data location |
| MongoDB | Document database | `pip install pymongo` | A different model; not a way to avoid design |
| Redis | Key-value and cache | Chapter 18 | Not a replacement for the main store |

## 8.9 Real-world engineering

- **Migrations** change schemas safely (chapter 11).
- **Backups** are useless until you have restored one.
- **Least privilege:** the application should not connect as the superuser.
- **Failures:** timeouts, deadlocks, exhausted connections. Set statement timeouts and retry only safe operations.
- **Debugging:** `EXPLAIN (ANALYZE)` runs the statement, so be careful with writes. Use slow-query logging.
- **Testing:** test against the same DBMS as production; SQLite accepts things PostgreSQL refuses.
- **GenAI link:** store conversations, messages, token usage and job status relationally; PostgreSQL with `pgvector` can also hold embeddings (chapter 22).

## 8.10 Interview questions

### Beginner

**Interview question 8.I1.** What is the difference between a primary key and a foreign key?

*Answer:* One identifies a row; the other refers to one.

**Interview question 8.I2.** What is the difference between DELETE and DROP in SQL?

*Answer:* Rows versus the table itself.

**Interview question 8.I3.** What is the difference between WHERE and HAVING?

*Answer:* Filters rows before grouping; `HAVING` filters groups.

### Intermediate

**Interview question 8.I4.** What is the difference between an inner join and a left join?

*Answer:* Left keeps unmatched rows from the left side. *Example:* `ben` with 0.

**Interview question 8.I5.** In which situations does an index not help a query?

*Answer:* Small tables, queries returning most rows, or restrictions that do not use the leading column.

**Interview question 8.I6.** What does ACID stand for and mean?

*Answer:* See section 8.2.7.

**Interview question 8.I7.** What is SQL injection?

*Answer:* Input interpreted as SQL.

**Follow-up question to 8.I7.** Does using an ORM remove the risk of SQL injection?

*Answer:* Not if you pass it raw SQL strings built from user input.

### Advanced and scenario

**Interview question 8.I8.** Two users try to buy the last item at the same time. How do you handle it?

*Answer:* A conditional update or a row lock, plus a `CHECK`.

**Interview question 8.I9.** A query became slow as the data grew. How do you investigate and fix it?

*Answer:* Read the plan, look for sequential scans and row-estimate errors, add or change an index, measure again.

**Interview question 8.I10.** What is a database deadlock?

*Answer:* Two transactions each waiting for the other's lock. The database aborts one; retry it and lock in a consistent order.

### Confusing and repository

**Interview question 8.I11.** What is the result of the comparison NULL = NULL in SQL?

*Answer:* Unknown, not true.

**Interview question 8.I12.** Does creating a foreign key also create an index?

*Answer:* Not in PostgreSQL.

**Interview question 8.I13.** In the course repository, why can the database created by the SQL script hold two identical usernames?

*Answer:* It lacks the `UNIQUE` constraint that the model declares.

**Interview question 8.I14.** In the course repository, why does an INSERT with a non-existent owner_id succeed in the SQLite database?

*Answer:* Foreign keys are off unless enabled.

## 8.11 FAQs

**FAQ 8.F1.** Do I need to know SQL if I use an ORM?

*Answer:* Yes, to read plans and debug.

**FAQ 8.F2.** Should primary keys be integers or UUIDs?

*Answer:* Integers are compact; UUIDs can be generated anywhere and are hard to guess. Neither replaces authorisation.

**FAQ 8.F3.** Why are there gaps in the id values of my table?

*Answer:* Sequence values are not returned after a rollback.

## 8.12 Practice exercises

**Practice question 8.P1 (Basic).** Write an SQL statement that inserts a todo for the user ben.

**Practice question 8.P2 (Basic).** Write a query that lists the open todos with priority 4 or 5.

**Practice question 8.P3 (Debugging).** A query with WHERE phone_number = NULL returns no rows. Why?

**Practice question 8.P4 (Code correction).** Fix this statement: INSERT INTO todos (title, description, priority, complete) VALUES ('Go to store', 'To pick up eggs' 4, False);

**Practice question 8.P5 (Implementation).** Write a query that counts the open todos of every user, including users who have none.

**Practice question 8.P6 (Realistic task).** Write an update that guarantees a user can complete only their own todo.

## 8.13 Solutions

**1, 5, 6.** *Executed and verified*

```sql title="solution.sql"
-- Solutions, run after schema.sql and constraints_and_joins.sql (ben remains)
INSERT INTO todos (owner_id, title, description, priority)
VALUES (2, 'Water plants', 'balcony', 4);

SELECT u.username, count(t.id) FILTER (WHERE NOT t.complete) AS open_todos
FROM users u LEFT JOIN todos t ON t.owner_id = u.id
GROUP BY u.id ORDER BY open_todos DESC;

UPDATE todos SET complete = true WHERE id = 3 AND owner_id = 1;   -- not the owner
```

### Real output (psql, PostgreSQL 18.6, 24 December 2026)

```text
INSERT 0 1
 username | open_todos
----------+------------
 ben      |          1
(1 row)
UPDATE 0
```

The last statement changed no rows, because the owner did not match. An API should answer 404 in that case.

**Solution to practice question 8.P2.** `SELECT * FROM todos WHERE complete = false AND priority IN (4, 5) ORDER BY priority DESC, id;` *Not run.*

**Solution to practice question 8.P3.** Comparison with `NULL` is unknown. Use `IS NULL`.

**Solution to practice question 8.P4.** Add the comma: `'To pick up eggs', 4, false`. On this chapter's schema `owner_id` is also required.

## 8.14 Chapter summary

- Model facts once, link them with keys.
- Put rules in constraints, not only in code.
- Index the queries you actually run.
- Transactions give all-or-nothing; isolation does not remove every race.
- Always use parameters.

**Syntax to remember:** `SELECT ... WHERE ... ORDER BY ... LIMIT`, `JOIN ... ON`, `GROUP BY`, `INSERT ... RETURNING`, `CREATE INDEX`, `BEGIN`, `COMMIT`, `ROLLBACK`, `FOR UPDATE`, `EXPLAIN ANALYZE`.

## 8.15 Verification report

| Item | Status |
|---|---|
| Basic SQL, schema, constraints, joins, solutions 1, 5, 6 | Executed on PostgreSQL 18.6 |
| Query plans and timings | Executed once; timings indicative |
| Lost update | Executed |
| Injection and SQLite foreign keys | Executed |
| Repository PostgreSQL script | Executed; weaknesses confirmed |
| MySQL script, second script run, solution 2, graphical and hosted tools | Not run |
| Behaviour on PostgreSQL 19 | Not tested |

**Slides used:** 70 to 74 and 132 to 184. **Repository used:** `Database Scripts`, `Project 3/TodoApp/models.py`.

## 8.16 References

- [PostgreSQL: constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [PostgreSQL: transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
- [PostgreSQL: multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html)
- [PostgreSQL: identity columns](https://www.postgresql.org/docs/current/ddl-identity-columns.html)
- [SQLite: foreign key support](https://www.sqlite.org/foreignkeys.html)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
