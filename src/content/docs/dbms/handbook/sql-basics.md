---
title: "SQL Basics"
description: "SQL Basics: a chapter of the DBMS handbook."
head: [{"tag":"title","content":"SQL Basics | DBMS notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"7. SQL Basics","order":7}
---

<nav class="doc-tabs" aria-label="DBMS documents" data-pagefind-ignore><a href="/dbms/handbook/" aria-current="true">Handbook</a><a href="/dbms/interview/">Interview</a><a href="/dbms/visual/">Visual guide</a><a href="/dbms/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, MySQL 8.4 and Oracle PL/SQL</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/DBMS_Learning_Handbook.pdf">Handbook PDF</a></p>

## 7.1 What SQL is

:::note[Technical definition]
Structured Query Language: the declarative language to define, query and control data in a relational DBMS. Keywords are not case sensitive.
:::

SQL is the language; MySQL, PostgreSQL, Oracle and SQL Server are products that implement it, each with its own extensions.

**History in one line.** E. F. Codd published the relational model in 1970; IBM built SEQUEL on it, later renamed SQL.

**Say:** "SQL is declarative: I state the result I want and the optimizer chooses how to get it."

**Real-life example:** ordering a dish rather than giving the chef the steps.

## 7.2 Command categories

| Type | Commands |
|---|---|
| DDL | `CREATE ALTER DROP TRUNCATE RENAME` |
| DML | `INSERT UPDATE DELETE MERGE` |
| DQL | `SELECT` |
| DCL | `GRANT REVOKE` |
| TCL | `COMMIT ROLLBACK SAVEPOINT` |

```sql
GRANT SELECT, INSERT ON employee TO report_user;
REVOKE INSERT ON employee FROM report_user;
```

**Say:** "DDL changes structure and in Oracle and MySQL auto-commits; DML changes rows and can be rolled back. PostgreSQL also lets most DDL roll back."

**Real-life example:** an analytics account gets `SELECT` only, so a bad query cannot change data.

## 7.3 Data types

| Need | Type | Note |
|---|---|---|
| Whole number | `SMALLINT`, `INT`, `BIGINT` | use `BIGINT` for ids that may pass 2.1 billion |
| Money | `DECIMAL(p,s)` / `NUMERIC` | never `FLOAT` |
| Approximate | `REAL`, `DOUBLE PRECISION` | science, not money |
| Text | `CHAR(n)` fixed, `VARCHAR(n)` variable, `TEXT` | |
| Date/time | `DATE`, `TIME`, `TIMESTAMP` | store in UTC |
| Boolean | `BOOLEAN` | MySQL maps it to `TINYINT(1)`; Oracle has it in SQL from 23ai |

### MySQL types from the course PDF

| Type | Holds |
|---|---|
| `TINYINT` / `SMALLINT` / `MEDIUMINT` | -128 to 127 / about ±32 thousand / about ±8.3 million |
| `INT` / `BIGINT` | about ±2.1 billion / about ±9.2 × 10^18 |
| `INT UNSIGNED` | no negatives, so the maximum doubles |
| `TINYTEXT` / `TEXT` / `MEDIUMTEXT` / `LONGTEXT` | up to 255 bytes / 64 KB / 16 MB / 4 GB |
| `BLOB` family | the same sizes, for binary data |
| `ENUM` / `SET` | one value / several values from a fixed list |
| `BIT(n)` | n bits, up to 64 |
| `DATETIME` | date and time, no time zone conversion |
| `TIMESTAMP` | converted to UTC for storage, and ends in 2038 |

**Correction (PDF):** MySQL `CHAR` is up to 255 characters, but `VARCHAR` goes up to 65,535 bytes per row, not 255.

**Say:** "CHAR is fixed length and padded, VARCHAR stores only what is used. For money I use DECIMAL because floating point cannot represent 0.1 exactly."

**Real-life example:** with floats `0.1 + 0.2 = 0.30000000000000004`, which is unacceptable on a bill.

## 7.4 CREATE

```sql
CREATE TABLE department (
  id   INT PRIMARY KEY,
  name VARCHAR(30) NOT NULL UNIQUE
);

CREATE TABLE employee (
  id        INT PRIMARY KEY,
  name      VARCHAR(50) NOT NULL,
  salary    DECIMAL(10,2) CHECK (salary > 0),
  dept_id   INT REFERENCES department(id),
  joined_on DATE DEFAULT (CURRENT_DATE)   -- MySQL needs the brackets
);

CREATE TABLE it_staff AS SELECT * FROM employee WHERE dept_id = 1;
```

`CREATE TABLE ... AS SELECT` copies data and column types, but **not** primary keys or foreign keys.

### Managing databases (MySQL)

```sql
CREATE DATABASE IF NOT EXISTS shop;
USE shop;                       -- later commands run in shop
SHOW DATABASES;
SHOW TABLES;
DROP DATABASE IF EXISTS shop;
```

Table data can be moved as CSV files: `LOAD DATA INFILE` in MySQL, `COPY` in PostgreSQL.

**Say:** "CREATE TABLE defines columns, types and constraints. CTAS copies the result of a query but not the constraints or indexes."

**Real-life example:** a quick backup table before a risky data fix.

## 7.5 ALTER

```sql
ALTER TABLE employee ADD email VARCHAR(100);
ALTER TABLE employee RENAME COLUMN email TO work_email;
ALTER TABLE employee DROP COLUMN work_email;
ALTER TABLE employee RENAME TO staff;
```

Changing a type differs by product:

| MySQL | PostgreSQL | Oracle |
|---|---|---|
| `MODIFY name VARCHAR(80)` | `ALTER COLUMN name TYPE VARCHAR(80)` | `MODIFY name VARCHAR2(80)` |

MySQL's `CHANGE COLUMN` renames and sets the type in one step: `ALTER TABLE customer CHANGE COLUMN name full_name VARCHAR(100);`

**Say:** "ALTER changes the structure. On large production tables I check whether it rewrites the table or takes a long lock."

**Real-life example:** adding a nullable column is cheap; changing a column type on 100 million rows can block the app.

## 7.6 ALTER vs UPDATE

| | ALTER | UPDATE |
|---|---|---|
| Category | DDL | DML |
| Changes | Structure | Row values |
| `WHERE` | No | Yes |

```sql
ALTER TABLE employee ADD bonus INT;
UPDATE employee SET bonus = 1000 WHERE dept_id = 1;
```

**Say:** "ALTER changes the shape of the table, UPDATE changes the data inside it."

**Real-life example:** adding a "nickname" field to a form versus filling it in.

## 7.7 INSERT, UPDATE, DELETE

```sql
INSERT INTO department (id, name) VALUES (1,'IT'), (2,'HR');
UPDATE employee SET salary = salary * 1.10 WHERE dept_id = 1;
DELETE FROM employee WHERE id = 7;
```

**Upsert** (insert or update):

```sql
-- PostgreSQL
INSERT INTO department VALUES (1,'IT')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;
-- MySQL
INSERT INTO department VALUES (1,'IT') AS new
ON DUPLICATE KEY UPDATE name = new.name;
```

MySQL's `REPLACE` **deletes** the old row and inserts a new one, which can fire cascades.

**Say:** "I always run the WHERE clause as a SELECT first, because UPDATE or DELETE without WHERE hits every row."

**Real-life example:** forgetting `WHERE` gives every employee the same salary.

## 7.8 DELETE vs TRUNCATE vs DROP

| | DELETE | TRUNCATE | DROP |
|---|---|---|---|
| Type | DML | DDL | DDL |
| Removes | Chosen rows | All rows | Table and data |
| `WHERE` | Yes | No | No |
| Rollback | Yes | PostgreSQL, SQL Server: yes. Oracle, MySQL: no | Same as TRUNCATE |
| Row triggers | Fire | Do not fire | Do not fire |
| Speed | Slower, logs each row | Fast | Fast |
| Identity counter | Kept | MySQL resets; PostgreSQL only with `RESTART IDENTITY` | Gone |

**Remember:** `CREATE` makes the courier box, `INSERT` fills it. `DELETE` takes items out, `TRUNCATE` empties the box, `DROP` throws the box away.

**Say:** "DELETE removes selected rows and is fully logged, TRUNCATE empties the table quickly, DROP removes the table itself. Rollback of TRUNCATE depends on the database."

**Real-life example:** removing some books from a shelf, emptying the shelf, or removing the shelf.

## 7.9 Constraints

See Chapter 2. Adding them later:

```sql
ALTER TABLE employee ADD CONSTRAINT uq_emp_name UNIQUE (name);
ALTER TABLE employee ADD CONSTRAINT fk_dept FOREIGN KEY (dept_id) REFERENCES department(id);
ALTER TABLE employee DROP CONSTRAINT uq_emp_name;
```

**Say:** "I name constraints so that errors are readable and I can drop them by name."

**Real-life example:** the error says `uq_user_email`, so the API can answer "email already registered".

## 7.10 SELECT basics and LIKE

```sql
SELECT DISTINCT dept_id FROM employee;
SELECT name, salary FROM employee
WHERE salary BETWEEN 50000 AND 90000        -- both ends included
  AND dept_id IN (1, 2)
  AND email IS NOT NULL
ORDER BY salary DESC, name
LIMIT 5;
```

| Pattern | Matches |
|---|---|
| `'A%'` | starts with A |
| `'%an'` | ends with an |
| `'%ma%'` | contains ma |
| `'_i%'` | second letter i |
| `'____'` | exactly 4 characters |
| `'100\%'` with `ESCAPE '\'` | a literal % |

PostgreSQL `LIKE` is case sensitive (`ILIKE` is not); MySQL depends on collation.

**SELECT without FROM.** `SELECT 55 + 11;` works in MySQL and PostgreSQL. Older Oracle versions need the one-row table `DUAL`: `SELECT 55 + 11 FROM dual;`. Oracle 23ai no longer needs it.

**Say:** "`%` is any number of characters, `_` is exactly one. A leading wildcard cannot use a normal B-tree index, so large text search needs a full-text or trigram index."

**Real-life example:** a search box with `LIKE '%phone%'` on millions of products scans every row.

## 7.11 Order of execution of a query

| Step | Clause | What happens |
|---|---|---|
| 1 | `FROM` / `JOIN` | pick and combine tables |
| 2 | `WHERE` | filter rows |
| 3 | `GROUP BY` | make groups |
| 4 | `HAVING` | filter groups |
| 5 | `SELECT` | compute columns and window functions |
| 6 | `DISTINCT` | remove duplicates |
| 7 | `ORDER BY` | sort |
| 8 | `LIMIT` / `OFFSET` | cut the result |

So a `SELECT` alias cannot be used in `WHERE`, but can in `ORDER BY`.

```sql
SELECT salary*12 AS yearly FROM employee WHERE yearly > 1000000;  -- error
SELECT salary*12 AS yearly FROM employee WHERE salary*12 > 1000000; -- ok
```

**Correction (PDF):** execution is **not** "right to left". This is the logical order; the optimizer may physically reorder work.

**Say:** "FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT. That explains why aggregates are not allowed in WHERE."

**Real-life example:** in a kitchen: collect ingredients, discard bad ones, sort into bowls, reject small bowls, plate, arrange.

## 7.12 Aggregate functions and NULL

| salary |
|---|
| 10 |
| 20 |
| NULL |

| Function | Result |
|---|---|
| `COUNT(*)` | 3 |
| `COUNT(salary)` | 2 |
| `SUM(salary)` | 30 |
| `AVG(salary)` | 15 (30/2, not 30/3) |
| `AVG(COALESCE(salary,0))` | 10 |
| `MIN`, `MAX` | 10, 20 |

On zero rows `COUNT` gives 0 and `SUM`, `AVG`, `MIN`, `MAX` give NULL.

**NULL logic:** `NULL = NULL` is unknown, not true. Use `IS NULL`. `5 + NULL` is NULL.

**Trap (lecture 79):** If two people share the top salary, `SELECT MAX(salary)` still returns **one** row. To list both people, filter with `WHERE salary = (SELECT MAX(salary) ...)`.

**Trap (lecture 79):** `SUM(DISTINCT salary)` adds each different salary once. `SELECT DISTINCT SUM(salary)` adds everything and then removes duplicate **result** rows, which changes nothing here.

**Say:** "Aggregates ignore NULLs, except COUNT(*), which counts rows. That changes averages."

**Real-life example:** product rating average: unrated reviews stored as NULL are ignored; stored as 0 they drag the score down.

## 7.13 Single-row and multi-row functions

**Single-row** functions give one result per row (`UPPER`, `ROUND`). **Multi-row** (aggregate) functions give one result per group.

| Group | Examples |
|---|---|
| Character | `UPPER LOWER LENGTH TRIM SUBSTR REPLACE LPAD CONCAT INSTR` |
| Number | `ROUND TRUNC CEIL FLOOR MOD ABS` |
| Date | `CURRENT_DATE`, `EXTRACT(YEAR FROM d)`, `ADD_MONTHS` (Oracle), `+ INTERVAL` |
| Conversion | `CAST(x AS INT)`, `TO_CHAR`, `TO_DATE` |
| NULL | `COALESCE`, `NULLIF`, `NVL` and `NVL2` (Oracle) |
| Conditional | `CASE WHEN ... THEN ... ELSE ... END`, `DECODE` (Oracle) |

```sql
SELECT UPPER('riya'), LENGTH('riya'), SUBSTR('database', 1, 4),
       REPLACE('a-b', '-', '+'), ROUND(12.456, 1), COALESCE(NULL, 'n/a');
-- RIYA | 4 | data | a+b | 12.5 | n/a
```

**Say:** "Single-row functions work row by row; aggregate functions collapse many rows. Wrapping an indexed column in a function stops a plain index from being used."

**Real-life example:** `WHERE LOWER(email) = 'a@x.com'` needs an expression index on `LOWER(email)`.

## 7.14 Data cleaning with SQL functions

```sql
SELECT
  TRIM(name)                                   AS name,
  LOWER(TRIM(email))                           AS email,
  COALESCE(NULLIF(TRIM(city), ''), 'Unknown')  AS city,
  REPLACE(REPLACE(phone, '-', ''), ' ', '')    AS phone
FROM raw_users;
```

**Remove duplicates, keep the latest row** (PostgreSQL):

```sql
DELETE FROM raw_users
WHERE id IN (
  SELECT id FROM (
    SELECT id, ROW_NUMBER() OVER (PARTITION BY LOWER(email) ORDER BY id DESC) AS rn
    FROM raw_users
  ) t WHERE rn > 1);
```

**Say:** "I trim and standardise case, turn blanks into NULL, deduplicate with ROW_NUMBER, then add a constraint so bad data cannot come back."

**Real-life example:** `" Riya@X.com "` and `"riya@x.com"` are the same customer.

## 7.15 Sequence

:::note[Technical definition]
A database object that generates unique numbers, independent of any table.
:::

```sql
CREATE SEQUENCE order_seq START WITH 100 INCREMENT BY 1;
-- Oracle
INSERT INTO orders (id) VALUES (order_seq.NEXTVAL);
-- PostgreSQL
INSERT INTO orders (id) VALUES (nextval('order_seq'));
```

MySQL uses `AUTO_INCREMENT` instead. Sequences can leave **gaps** (rollback does not return a number).

**Say:** "A sequence hands out unique numbers safely under concurrency. It does not promise gapless numbering."

**Real-life example:** token machine at a bank: if someone leaves, token 42 is simply skipped. Legal invoice numbers that must be gapless need a different design.

## 7.16 Test yourself

1. `COUNT(column)` counts NULLs? — No.
2. Which is faster to empty a table, DELETE or TRUNCATE? — TRUNCATE.
3. **What is returned:** `SELECT 1 WHERE NULL = NULL;` — no rows.
4. **Find the bug:** `WHERE COUNT(*) > 3` — aggregates go in `HAVING`.

*Sources: 59-66, 76-80, 123, 124, 140 · **PDF:** LEC-9*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [DBMS playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y) by Gate Smashers, with corrections and additions.

</div>
