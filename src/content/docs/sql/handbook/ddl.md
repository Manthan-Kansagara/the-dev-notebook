---
title: "DDL"
description: "DDL: a chapter of the SQL handbook."
head: [{"tag":"title","content":"DDL | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"3. DDL","order":3}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

**Why it exists.** Before storing data you must **define** its structure. DDL (Data Definition Language) creates and changes the structure, not the rows.

## 3.1 CREATE

```sql
CREATE DATABASE chaicode_ecom_db;

CREATE TABLE departments (
    department_id   SERIAL PRIMARY KEY,
    department_name VARCHAR(50) NOT NULL
);
```

## 3.2 Data types

| Type | Use | Note |
|---|---|---|
| `SERIAL` | auto-numbered IDs | integer backed by a sequence |
| `INT` | counts, whole numbers | |
| `NUMERIC(10,2)` | money | exact. Never use `FLOAT` for money |
| `VARCHAR(n)` | bounded text | longer values raise an error |
| `TEXT` | unbounded text | bios, descriptions |
| `BOOLEAN` | true/false | |
| `DATE` | calendar date | |
| `TIMESTAMP` | date and time | `TIMESTAMPTZ` is usually better for real apps |

Phone numbers are text: you never do arithmetic on them.

## 3.3 Constraints

| Constraint | Guarantees |
|---|---|
| `PRIMARY KEY` | unique and not NULL; one per table |
| `FOREIGN KEY` / `REFERENCES` | value exists in the parent table |
| `NOT NULL` | a value is required |
| `UNIQUE` | no duplicates (multiple NULLs are allowed) |
| `CHECK` | a condition holds (NULL passes a CHECK) |
| `DEFAULT` | value used when the column is omitted |
| `ON DELETE CASCADE` | deleting the parent deletes the children |

The full `employees` table shows nearly all of them:

```sql
CREATE TABLE employees (
    employee_id     SERIAL PRIMARY KEY,
    first_name      VARCHAR(50)  NOT NULL,
    last_name       VARCHAR(50)  NOT NULL,
    email           VARCHAR(150) NOT NULL UNIQUE,
    phone           VARCHAR(20),
    bio             TEXT,
    job_title       VARCHAR(50)  NOT NULL,
    salary          INT NOT NULL CHECK (salary > 0),
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    hire_date       DATE NOT NULL,
    last_login      TIMESTAMP,
    employee_status VARCHAR(20) NOT NULL DEFAULT 'active'
                    CHECK (employee_status IN ('active','on_leave','terminated')),
    created_at      TIMESTAMP NOT NULL DEFAULT now(),
    department_id   INT REFERENCES departments(department_id),
    manager_id      INT REFERENCES employees(employee_id)   -- self-referencing
);
```

**Self-referencing FK:** a manager is also an employee, so `manager_id` points back into the same table. The top of the chain normally has `NULL`.

## 3.4 ALTER

```sql
ALTER TABLE employees ADD COLUMN internal_note VARCHAR(100) NOT NULL DEFAULT 'N/A';
ALTER TABLE employees RENAME COLUMN internal_note TO hr_note;
ALTER TABLE employees DROP COLUMN hr_note;
```

**Pitfall:** adding a `NOT NULL` column to a table with rows fails unless you give a `DEFAULT`.

**MySQL:** same `ADD`/`DROP`, but adding a `NOT NULL` column without a `DEFAULT` succeeds and fills old rows with an implicit value such as `0` or `''`. `RENAME COLUMN` needs 8.0+. MySQL ignored `CHECK` before 8.0.16.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
