---
title: "More query techniques"
description: "More query techniques: a chapter of the SQL handbook."
head: [{"tag":"title","content":"More query techniques | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"16. More query techniques","order":16}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

## 16.1 COUNT(*), COUNT(1), COUNT(column)

`COUNT(*)` and `COUNT(1)` both count rows and perform the same. `COUNT(column)` counts non-NULL values only.

## 16.2 ANY and ALL

```sql
-- Dearer than EVERY book (all products above the top book price)
SELECT product_name, price FROM products
WHERE price > ALL (SELECT price FROM products WHERE category_id = 3);

-- Dearer than AT LEAST ONE book
SELECT product_name, price FROM products
WHERE price > ANY (SELECT price FROM products WHERE category_id = 3);
```

`> ALL` of an empty set is **true**; `> MAX()` of an empty set is unknown. `= ANY` is the same as `IN`.

## 16.3 IN, EXISTS or JOIN?

| You need | Use |
|---|---|
| columns from both tables | `JOIN` |
| to filter by a list of values | `IN` |
| to test that a related row exists | `EXISTS` |
| to test that none exists | `NOT EXISTS` |

A join can repeat a row once per match; `IN` and `EXISTS` never do. Modern planners often run `IN` and `EXISTS` the same way, so choose for meaning and NULL safety.

## 16.4 Rolling windows

```sql
WITH daily AS (                                   -- 1. one row per day
    SELECT order_date, COUNT(*) AS orders
    FROM orders GROUP BY order_date
)
SELECT order_date, orders,
       SUM(orders) OVER (ORDER BY order_date
                         ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)  AS last_7_rows,
       SUM(orders) OVER (ORDER BY order_date
                         RANGE BETWEEN INTERVAL '6 days' PRECEDING
                                   AND CURRENT ROW)                 AS last_7_days
FROM daily;
```

`ROWS` counts rows; `RANGE` with an interval counts calendar time. They differ as soon as days are missing. MySQL writes the interval as `INTERVAL 6 DAY`.

## 16.5 Pivot and unpivot

```sql
-- Pivot: one column per status
SELECT customer_id,
       COUNT(*) FILTER (WHERE status = 'completed') AS completed,
       COUNT(*) FILTER (WHERE status = 'cancelled') AS cancelled,
       COUNT(*) FILTER (WHERE status = 'pending')   AS pending
FROM orders
GROUP BY customer_id
ORDER BY customer_id;

-- Unpivot: columns back into rows
SELECT p.product_id, v.measure, v.value
FROM products p
CROSS JOIN LATERAL (VALUES ('price', p.price),
                           ('stock', p.stock_quantity::numeric)) AS v(measure, value)
ORDER BY p.product_id, v.measure;
```

MySQL unpivots with one `SELECT` per column joined by `UNION ALL`.

## 16.6 Median

```sql
SELECT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY price) AS median_price
FROM products;
```

MySQL has no median function: number the rows and average the middle one or two.

```sql
SELECT AVG(price) AS median_price
FROM (SELECT price,
             ROW_NUMBER() OVER (ORDER BY price) AS rn,
             COUNT(*) OVER ()                   AS total
      FROM products) t
WHERE rn IN ((total + 1) / 2, (total + 2) / 2);
```

In MySQL use `FLOOR((total + 1) / 2)`, because `/` gives a decimal there.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
