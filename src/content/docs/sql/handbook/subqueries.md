---
title: "Subqueries"
description: "Subqueries: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Subqueries | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"9. Subqueries","order":9}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

A query inside a query. Read the inner one first.

| Shape | Returns | Used with |
|---|---|---|
| Scalar | one value | `=`, `>`, in `SELECT` |
| Multi-row | one column | `IN`, `ANY`, `ALL` |
| Derived table | a table | `FROM` |
| Correlated | depends on the outer row | `EXISTS`, comparisons |

```sql
-- Scalar: 10 products cost more than the average 55.26
SELECT * FROM products WHERE price > (SELECT AVG(price) FROM products);

-- Multi-row: customers with a cancelled order (3)
SELECT * FROM customers
WHERE customer_id IN (SELECT customer_id FROM orders WHERE status = 'cancelled');

-- Derived table (give it an alias)
SELECT c.category_name, s.category_sales
FROM (SELECT p.category_id, SUM(oi.quantity*oi.unit_price) AS category_sales
      FROM order_items oi
      JOIN products p ON p.product_id = oi.product_id
      GROUP BY p.category_id) AS s
JOIN categories c ON c.category_id = s.category_id
WHERE s.category_sales > 500;

-- Correlated: products above their own category's average
SELECT p.product_name, p.price
FROM products p
WHERE p.price > (SELECT AVG(x.price) FROM products x
                 WHERE x.category_id = p.category_id);
```

**`=` needs one value.** `WHERE customer_id = (SELECT customer_id FROM orders)` fails with "more than one row returned by a subquery". Use `IN`.

**Cost.** A correlated subquery behaves as if it runs once per outer row, which is slow on large tables. Compute each group once and join, or use a window (section 11):

```sql
SELECT p.product_name, p.price
FROM products p
JOIN (SELECT category_id, AVG(price) AS avg_price
      FROM products GROUP BY category_id) a USING (category_id)
WHERE p.price > a.avg_price;
```

`EXISTS` stops at the first match and is safe with NULLs. It only checks whether a row exists and ignores the selected columns, so `SELECT 1` is the usual form. PostgreSQL 16+ allows an unaliased derived table, but alias it anyway; MySQL requires it.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
