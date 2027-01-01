---
title: "Transactions and query optimisation"
description: "Transactions and query optimisation: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Transactions and query optimisation | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"22. Transactions and query optimisation","order":22}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

## 22.1 Transactions

A transaction makes several statements succeed or fail **together**.

```sql
BEGIN;
UPDATE products SET stock_quantity = stock_quantity - 1 WHERE product_id = 1;
SAVEPOINT before_points;
UPDATE customers SET loyalty_points = loyalty_points + 10 WHERE customer_id = 1;
ROLLBACK TO SAVEPOINT before_points;    -- undo only the second update
COMMIT;
```

| ACID | Meaning |
|---|---|
| Atomicity | all or nothing |
| Consistency | constraints hold before and after |
| Isolation | concurrent transactions do not see each other's half-done work |
| Durability | committed data survives a crash |

After an error inside a transaction, PostgreSQL rejects further commands until you `ROLLBACK` (or roll back to a savepoint).

## 22.2 Speeding up a slow query

1. Run `EXPLAIN ANALYZE` and find the slow step.
2. Index the columns used to filter, join and sort.
3. Select only the columns you need.
4. Filter early; aggregate before joining one-to-many tables.
5. Keep indexed columns bare in `WHERE` (no functions around them).
6. Use keyset pagination instead of large `OFFSET`s.
7. Measure again.

## 22.3 What to learn next

Database design and normalisation · B-tree, GIN and composite index internals · `VACUUM` and table statistics · isolation levels and concurrency control (MVCC) · backups and replication · partitioning.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
