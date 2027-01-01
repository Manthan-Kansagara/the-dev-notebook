---
title: "Common Table Expressions"
description: "Common Table Expressions: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Common Table Expressions | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"10. Common Table Expressions","order":10}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

A CTE names a query so you can read top to bottom.

```sql
WITH customer_total AS (
    SELECT o.customer_id, SUM(oi.quantity * oi.unit_price) AS customer_spend
    FROM orders o
    JOIN order_items oi ON oi.order_id = o.order_id
    WHERE o.status = 'completed'
    GROUP BY o.customer_id
)
SELECT customer_id,
       customer_spend,
       ROUND((SELECT AVG(customer_spend) FROM customer_total), 2) AS avg_spend,
       customer_spend > (SELECT AVG(customer_spend) FROM customer_total) AS is_above_avg
FROM customer_total
ORDER BY customer_spend DESC;
```

17 customers; average 200.68; 9 above it; customer 7 leads with 426.98.

The subquery version in `notes.sql` writes the same grouping **three times**. The CTE writes it once.

**Chaining:** later CTEs can use earlier ones.

```sql
WITH category_stats AS (
    SELECT p.category_id, SUM(oi.quantity*oi.unit_price) AS sales
    FROM order_items oi JOIN products p USING (product_id)
    GROUP BY p.category_id
),
top_one AS (SELECT * FROM category_stats ORDER BY sales DESC LIMIT 1)
SELECT c.category_name, t.sales
FROM top_one t JOIN categories c USING (category_id);   -- Electronics, 1350.90
```

**One figure on every row:** `CROSS JOIN` a CTE that returns exactly one row. It is safe because one row cannot multiply the others.

```sql
WITH overall AS (SELECT AVG(price) AS avg_price FROM products)
SELECT p.product_name, p.price, ROUND(p.price - o.avg_price, 2) AS above_average
FROM products p CROSS JOIN overall o
ORDER BY p.product_id;                         -- 30 rows
```

A CTE lives for one statement only. It is mainly for readability, not speed. PostgreSQL may inline it; `MATERIALIZED` forces it to be computed once. MySQL supports CTEs from 8.0.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
