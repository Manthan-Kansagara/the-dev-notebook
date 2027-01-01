---
title: "Aggregates, GROUP BY, HAVING"
description: "Aggregates, GROUP BY, HAVING: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Aggregates, GROUP BY, HAVING | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"8. Aggregates, GROUP BY, HAVING","order":8}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

Aggregates turn many rows into one value: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`. All except `COUNT(*)` ignore NULLs.

```sql
SELECT COUNT(*)                AS customers,   -- 20
       COUNT(phone)            AS with_phone,  -- 10
       COUNT(DISTINCT country) AS countries    -- 6
FROM customers;

SELECT COUNT(*), ROUND(AVG(price),2), MIN(price), MAX(price), SUM(stock_quantity)
FROM products;                                 -- 30, 55.26, 12.99, 249.99, 1943
```

### Revenue depends on the definition

| Definition | Value |
|---|---|
| All order lines | 4132.46 |
| Lines of `completed` orders | 3411.53 |
| Successful payments | 3424.52 |

`notes.sql` uses all lines, which includes cancelled and pending orders.

## 8.1 GROUP BY

One output row per group. Every selected column must be grouped or aggregated (PostgreSQL also allows other columns of a table whose primary key is grouped).

```sql
SELECT c.category_name, COUNT(*) AS products
FROM products p
JOIN categories c ON c.category_id = p.category_id
GROUP BY c.category_name;               -- 6 rows, 5 each

SELECT category_id, is_active, COUNT(*) FROM products GROUP BY category_id, is_active;
```

**NULL forms one group.** All rows with NULL in the grouped column land in a single group. Add `WHERE col IS NOT NULL` if you do not want it.

```sql
SELECT employee_id, COUNT(*) FROM orders GROUP BY employee_id;   -- 4 rows, one is NULL (15 web orders)
```

**Find duplicates:** group by the columns that should be unique and keep groups larger than 1.

```sql
SELECT city, COUNT(*) AS times
FROM customers
WHERE city IS NOT NULL
GROUP BY city
HAVING COUNT(*) > 1;
```

## 8.2 WHERE vs HAVING

`WHERE` filters rows **before** grouping; `HAVING` filters groups **after**.

```sql
SELECT department_id, COUNT(*), SUM(salary) AS total
FROM employees
WHERE manager_id IS NOT NULL                  -- rows
GROUP BY department_id
HAVING COUNT(*) > 1 AND SUM(salary) > 200000; -- groups: only department 1 (238000)
```

`notes.sql` omits the `SUM` condition its comment asks for, so it also returns department 2 (94000).

`HAVING COUNT(*) > 5` on products by category returns **no rows** on the clean seed. It returns rows only after you run the extra inserts in `notes.sql`.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
