---
title: "Indexes"
description: "Indexes: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Indexes | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"13. Indexes","order":13}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

An index is a separate sorted structure (usually a B-tree) that lets the database find rows without reading the whole table.

```sql
CREATE INDEX idx_customer_email ON customers(email);
```

- Faster reads for `WHERE`, `JOIN`, `ORDER BY` on that column.
- Costs disk space and slows `INSERT`/`UPDATE`/`DELETE`.
- `PRIMARY KEY` and `UNIQUE` **already create indexes**. So this example duplicates the one behind `customers.email`'s `UNIQUE` constraint: fine to learn the syntax, wasteful in production.
- PostgreSQL does **not** automatically index foreign-key columns. `orders(customer_id)` is a good candidate.
- On tables this small the planner will usually scan the table anyway.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
