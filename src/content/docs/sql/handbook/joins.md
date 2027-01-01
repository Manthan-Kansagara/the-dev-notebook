---
title: "Joins"
description: "Joins: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Joins | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"7. Joins","order":7}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

**Why it exists.** Data is split across tables to avoid repetition. A join puts it back together. Mental model: pair rows, keep pairs where `ON` is true, then decide what to do with unmatched rows.

| Join | Keeps |
|---|---|
| `INNER` | matched pairs only |
| `LEFT` | all left rows; NULLs where no match |
| `RIGHT` | all right rows |
| `FULL OUTER` | all rows from both |
| `CROSS` | every combination (no `ON`) |

```sql
-- Orders handled by an employee: 30 rows
SELECT o.order_id, o.status, e.first_name
FROM orders o
INNER JOIN employees e ON o.employee_id = e.employee_id;

-- All orders, employee blank for web orders: 45 rows
SELECT o.order_id, o.status, e.first_name
FROM orders o
LEFT JOIN employees e ON o.employee_id = e.employee_id;
```

`RIGHT JOIN` returns 35 rows here (30 matches + 5 employees without orders). `FULL OUTER` returns 50 (30 + 15 web orders + 5 employees). `departments CROSS JOIN categories` returns 4 × 6 = 24.

**MySQL:** no `FULL OUTER JOIN`; emulate with `LEFT JOIN` `UNION ALL` a `RIGHT JOIN` that keeps only rows with no match (`WHERE left_key IS NULL`). Plain `UNION` is shorter but also removes genuine duplicate rows.

## 7.1 Self-join

One table, two aliases, two roles.

```sql
SELECT e.first_name AS employee, m.first_name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.employee_id;

SELECT c.first_name AS customer, r.first_name AS referred_by
FROM customers c
JOIN customers r ON c.referred_by = r.customer_id;     -- 5 rows
```

The same join can **compare** the two rows, for example employees who earn more than their manager:

```sql
SELECT e.first_name, e.salary, m.first_name AS manager, m.salary AS manager_salary
FROM employees e
JOIN employees m ON m.employee_id = e.manager_id
WHERE e.salary > m.salary;                     -- 1 row
```

## 7.2 Anti-join (find what is missing)

```sql
SELECT c.first_name, c.email
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL;                               -- Sofia, Tomas
```

Test a column that cannot be NULL in a real match (the right table's primary key).

## 7.3 The LEFT JOIN filter trap

A `WHERE` condition on the right table removes the NULL rows and turns the join into an inner join. Put it in `ON` to keep every left row.

```sql
-- All 20 customers, with their completed-order count
SELECT c.customer_id, COUNT(o.order_id) AS completed_orders
FROM customers c
LEFT JOIN orders o
       ON o.customer_id = c.customer_id AND o.status = 'completed'
GROUP BY c.customer_id;
```

## 7.4 Multi-table chains and fan-out

```sql
SELECT o.order_id, cu.first_name, p.product_name, c.category_name,
       oi.quantity, oi.unit_price
FROM orders o
LEFT JOIN order_items oi ON oi.order_id   = o.order_id
LEFT JOIN products    p  ON p.product_id  = oi.product_id
LEFT JOIN categories  c  ON c.category_id = p.category_id
LEFT JOIN customers   cu ON cu.customer_id = o.customer_id;   -- 69 rows
```

The result has one row per **order item**, not per order. **Fan-out:** joining `order_items` and `payments` both to `orders` multiplies rows, so sums inflate. Aggregate each side first:

```sql
WITH items AS (SELECT order_id, SUM(quantity*unit_price) AS item_total
               FROM order_items GROUP BY order_id),
     paid  AS (SELECT order_id, SUM(amount) AS paid_total
               FROM payments GROUP BY order_id)
SELECT i.order_id, i.item_total, p.paid_total
FROM items i
JOIN paid p USING (order_id)
WHERE i.item_total <> p.paid_total;      -- orders 15, 16, 17, 18, 20
```

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
