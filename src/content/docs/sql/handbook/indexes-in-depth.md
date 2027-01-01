---
title: "Indexes in depth"
description: "Indexes in depth: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Indexes in depth | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"18. Indexes in depth","order":18}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

| Type | Syntax | Use |
|---|---|---|
| single column | `CREATE INDEX i ON t(a);` | lookups on `a` |
| composite | `CREATE INDEX i ON t(a, b);` | `a`, or `a` with `b` |
| unique | `CREATE UNIQUE INDEX i ON t(a);` | lookups and no duplicates |
| expression | `CREATE INDEX i ON t(LOWER(a));` | `WHERE LOWER(a) = ...` |
| partial (PostgreSQL) | `CREATE INDEX i ON t(a) WHERE status = 'pending';` | a small, hot subset |
| prefix (MySQL) | `CREATE INDEX i ON t(a(5));` | long text, first 5 characters |

```sql
CREATE INDEX idx_orders_customer_date ON orders (customer_id, order_date);
CREATE UNIQUE INDEX idx_categories_name_lower ON categories (LOWER(category_name));
CREATE INDEX idx_orders_pending ON orders (order_date) WHERE status = 'pending';
DROP INDEX idx_orders_customer_date;      -- MySQL: DROP INDEX name ON table;
```

## 18.1 Column order (left-prefix rule)

An index on `(a, b)` is sorted by `a`, then by `b` inside each `a`.

| Filter | Uses the index well? |
|---|---|
| `a = 1` | yes |
| `a = 1 AND b > 5` | yes, both columns |
| `b = 5` | usually not |

Put columns you test with `=` before columns you test with a range. PostgreSQL 18 can sometimes **skip scan** and use `(a, b)` for a filter on `b` alone, mainly when `a` has very few distinct values. Do not design around it.

A MySQL prefix index stores only the first characters, so a short prefix that many rows share filters poorly. In PostgreSQL the nearest equivalent is an expression index on `LEFT(a, 5)`.

## 18.2 Ranges and prefixes

A B-tree keeps its entries sorted, so it finds the first match and walks along. That serves `=`, `<`, `>`, `BETWEEN`, `ORDER BY` and a fixed prefix, `LIKE 'abc%'`. It cannot serve `LIKE '%abc'`, which has no starting point. In PostgreSQL, `LIKE 'abc%'` needs the `C` collation or an index with `text_pattern_ops`.

## 18.3 When not to index

Rarely queried columns, tiny tables, columns with very few distinct values, and write-heavy tables where upkeep costs more than the reads save.

## 18.4 Reading a plan

```sql
EXPLAIN SELECT * FROM orders WHERE customer_id = 7;          -- plan only
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 7;  -- runs the query
```

| You see | Meaning |
|---|---|
| `Seq Scan` (MySQL `type = ALL`) | whole table read |
| `Index Scan` / `Index Only Scan` | index used |
| `Bitmap Heap Scan` | index finds many rows, then reads pages in order |
| `rows=` far from `actual rows=` | stale statistics: run `ANALYZE` |

MySQL's `EXPLAIN` prints columns instead of a tree:

| Column | Read it as |
|---|---|
| `type` | `ALL` whole table, `range` part of an index, `ref` rows equal to one value, `const` one row |
| `key` | the index chosen; NULL means none |
| `rows` | estimated rows to read |

`SHOW INDEXES FROM t;` lists indexes in MySQL: `Key_name` is the index, `Non_unique` is 0 for a unique index, `Seq_in_index` is the column's position in a composite index. In `psql` use `\d t`.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
