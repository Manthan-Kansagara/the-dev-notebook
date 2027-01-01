---
title: "Window functions"
description: "Window functions: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Window functions | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"11. Window functions","order":11}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

`GROUP BY` **collapses** rows. `OVER (...)` calculates across rows and **keeps** them.

| Clause | Window |
|---|---|
| `OVER ()` | whole result |
| `OVER (PARTITION BY x)` | rows with the same `x` |
| `OVER (ORDER BY y)` | running, from the start to the current row's peers |

```sql
SELECT product_name, category_id, price,
       SUM(price) OVER (PARTITION BY category_id) AS category_total,
       AVG(price) OVER ()                         AS overall_avg
FROM products;                                     -- still 30 rows
```

## 11.1 Compare each row with its group

```sql
SELECT product_name, price, ROUND(category_avg, 2) AS category_avg
FROM (SELECT *, AVG(price) OVER (PARTITION BY category_id) AS category_avg
      FROM products) t
WHERE price > category_avg;
```

This returns the same products as the correlated subquery in section 9, but reads the table once.

**Window first, then aggregate.** You cannot group by a window result in the same `SELECT`. Compute it in a CTE, then group outside:

```sql
WITH ranked AS (
  SELECT category_id, DENSE_RANK() OVER (PARTITION BY category_id ORDER BY price DESC) AS rnk
  FROM products
)
SELECT category_id, rnk, COUNT(*) AS products
FROM ranked
GROUP BY category_id, rnk
HAVING COUNT(*) > 1;                           -- prices shared inside a category
```

## 11.2 Ranking

| Prices | `ROW_NUMBER` | `RANK` | `DENSE_RANK` |
|---|---|---|---|
| 100 | 1 | 1 | 1 |
| 100 | 2 | 1 | 1 |
| 80 | 3 | 3 | 2 |
| 60 | 4 | 4 | 3 |

`ROW_NUMBER` breaks ties arbitrarily unless you add a tie-breaker. In TechBazaar, ties are at 49.99 and 39.99.

```sql
WITH r AS (
  SELECT category_id, product_name, price,
         DENSE_RANK() OVER (PARTITION BY category_id ORDER BY price DESC) AS rnk
  FROM products
)
SELECT * FROM r WHERE rnk <= 2;    -- top 2 per category
```

Window functions are not allowed in `WHERE`, hence the CTE.

## 11.3 LAG, LEAD, running totals, NTILE

```sql
WITH m AS (
  SELECT date_trunc('month', o.order_date)::date AS month,
         SUM(oi.quantity*oi.unit_price) AS revenue
  FROM orders o JOIN order_items oi USING (order_id)
  WHERE o.status = 'completed'
  GROUP BY 1
)
SELECT month, revenue,
       LAG(revenue) OVER (ORDER BY month) AS previous,
       SUM(revenue) OVER (ORDER BY month) AS running_total
FROM m ORDER BY month;
```

Monthly revenue Jan–Jun 2024: 673.42, 674.91, 567.91, 542.42, 514.44, 438.43.

`LEAD` looks forward. `NTILE(4)` splits rows into 4 near-equal buckets.

**Frames:** with `ORDER BY`, the default frame is `RANGE UNBOUNDED PRECEDING`, so tied rows share one running total. Use `ROWS UNBOUNDED PRECEDING` for row-by-row. `LAST_VALUE` needs `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
