---
title: "Views"
description: "Views: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Views | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"19. Views","order":19}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

A view is a saved query with a name. It stores **no data**; every read runs the query again, so it is always current.

```sql
CREATE VIEW v_order_totals AS
SELECT order_id, SUM(quantity * unit_price) AS total
FROM order_items
GROUP BY order_id;

SELECT * FROM v_order_totals WHERE total > 200;

CREATE OR REPLACE VIEW v_public_customers AS     -- hides email and phone
SELECT customer_id, first_name, city FROM customers;

CREATE VIEW v_employee_manager AS
SELECT e.first_name AS employee, m.first_name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.employee_id;
```

Use views to hide complex joins, expose only safe columns and define a rule once.

## 19.1 Managing views

| Task | PostgreSQL | MySQL |
|---|---|---|
| list | `\dv` | `SHOW FULL TABLES WHERE Table_type='VIEW';` |
| show definition | `\d+ v_name` | `SHOW CREATE VIEW v_name;` |
| replace | `CREATE OR REPLACE VIEW` (may only add columns at the end) | `CREATE OR REPLACE VIEW` or `ALTER VIEW` |
| delete | `DROP VIEW v_name;` | `DROP VIEW v_name;` |

## 19.2 When can you write through a view?

A view is updatable when each of its rows maps to exactly one row of **one** table: no `DISTINCT`, `GROUP BY`, `HAVING`, `LIMIT`/`OFFSET`, set operation, aggregate or window function, and in PostgreSQL no join. So `v_public_customers` accepts `UPDATE`; `v_order_totals` does not. (MySQL also allows some updates through joins.) Add `WITH CHECK OPTION` to stop writes that would make a row vanish from the view.

A **materialised view** (`CREATE MATERIALIZED VIEW`, PostgreSQL) stores the result and needs `REFRESH MATERIALIZED VIEW`.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
