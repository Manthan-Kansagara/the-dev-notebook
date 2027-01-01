---
title: "Set operations"
description: "Set operations: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Set operations | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"12. Set operations","order":12}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

Stack results **vertically**. Both sides need the same number of columns with compatible types. Columns are matched **by position, not by name**, and names come from the first query, so swapped columns of the same type merge without an error.

```sql
SELECT first_name, last_name, 'employee' AS role FROM employees
UNION
SELECT first_name, last_name, 'customer' AS role FROM customers;
```

| Operator | Result |
|---|---|
| `UNION` | combined, duplicates removed (needs extra work) |
| `UNION ALL` | combined, everything kept (faster) |
| `INTERSECT` | rows in both |
| `EXCEPT` | rows in the first but not the second |

Because `role` differs, the query above can never treat an employee and a customer as duplicates. Drop the `role` column to see the difference. After `union_setup.sql` (5 more employees, 4 of them also customers):

| Query on `first_name, last_name` | Rows |
|---|---|
| `UNION ALL` | 33 (13 employees + 20 customers) |
| `UNION` | 29 |
| `INTERSECT` | 4 |

**MySQL:** `INTERSECT`/`EXCEPT` need 8.0.31+.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
