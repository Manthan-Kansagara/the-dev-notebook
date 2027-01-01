---
title: "DML"
description: "DML: a chapter of the SQL handbook."
head: [{"tag":"title","content":"DML | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"4. DML","order":4}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

**Why it exists.** DML (Data Manipulation Language) changes the **rows** inside the structure.

## 4.1 INSERT

```sql
INSERT INTO categories (category_name, description)
VALUES ('Dairy', 'Dairy products'),
       ('Gym',   'Gym products');
```

Omit the `SERIAL` column and let the database number it. Add `RETURNING *` to see what was created (PostgreSQL).

**Sequence pitfall:** inserting an explicit ID does **not** advance the sequence.

```sql
-- The seed inserted ID 4 ('Tech') by hand, so the sequence still thinks 4 is free
INSERT INTO departments (department_name) VALUES ('Finance');   -- error: duplicate key (4)
SELECT setval(pg_get_serial_sequence('departments','department_id'),
              (SELECT MAX(department_id) FROM departments));
```

Failed inserts also consume sequence numbers, so gaps in IDs are normal.

## 4.2 UPDATE

```sql
UPDATE products SET stock_quantity = 50 WHERE product_id = 1;
UPDATE products SET price = price + 200 WHERE product_id = 3;
```

**Danger:** without `WHERE`, every row changes. `notes.sql` does this on purpose (`SET is_active = FALSE`, `SET price = price + 100`). Practise inside a transaction:

```sql
BEGIN;
UPDATE products SET is_active = FALSE;   -- all rows
ROLLBACK;                                -- undone
```

Habit: run the `WHERE` as a `SELECT` first, then change it to `UPDATE`.

## 4.3 DELETE

```sql
DELETE FROM orders WHERE order_id = 1;
```

Because of `ON DELETE CASCADE`, this also removes order 1's rows in `order_items` **and** `payments`, silently.

| | `DELETE` | `TRUNCATE` | `DROP` |
|---|---|---|---|
| Removes | chosen rows | all rows | the table itself |
| `WHERE` | yes | no | no |
| Resets sequence | no | only with `RESTART IDENTITY` | gone with table |
| Rollback in PostgreSQL | yes | yes | yes |
| Category | DML | DDL | DDL |

**Foreign keys and `TRUNCATE`:** PostgreSQL refuses to truncate a table that another table references, even if the child table is empty. `TRUNCATE orders CASCADE;` works, but it also empties `order_items` and `payments` completely.

**MySQL:** `TRUNCATE` is blocked in the same way (no `CASCADE` option). `TRUNCATE` and `DROP` auto-commit and cannot be rolled back; `TRUNCATE` resets `AUTO_INCREMENT`.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
